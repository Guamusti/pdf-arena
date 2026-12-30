#!/usr/bin/env python3
"""Arena de TEXTO: pasa a cada lector las páginas de letras.py (veintitantos alfabetos, todos los estilos, todas las clases de fuente) y juzga
las letras de una en una, comparando cada casilla con su respuesta, que sale de los contornos de la fuente y no de ningún motor.

De cada letra se mide cuánto se separa su borde del que toca, de media y en píxeles, dejando que se corra uno entero. Está mal si:
- no está, o su color no es el suyo;
- le falta o le sobra un trozo que se ve (un acento, un punto, un hueco cegado), o el borde se va demasiado;
- se parece más a la letra con la que se confunde (la O al 0, el 己 al 已) que a la suya.
Y está mal el renglón entero si en conjunto sale borroso o engordado, o si se parece más al de otro estilo (la negrita, a la normal).

Las fuentes estándar, que no van en el PDF, no tienen un dibujo exacto: se mira que se reconozca cada letra en su sitio, que la negrita lleve más
tinta y que la cursiva se incline (`juzga_estandar`).

La página está `bien` si no fallan más de dos letras de cada cien y no falta ninguna. Los cortes dejan pasar lo que hacen los motores maduros (suavizado, pistas,
encajar la letra en el píxel) y cazan los fallos provocados: ver HISTORIAL.md.

  python3 letras.py [--semilla N]              # el corpus, en out/letras
  python3 medir/texto.py {medir|rejuzgar|tabla|web} [--lectores ...]
  python3 medir/texto.py medir --nuevas        # tras añadir páginas: solo esas, con el mismo programa y la misma semilla
"""
import argparse
import collections
import datetime
import json
import os
import sys
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor

import numpy as np

MEDIR = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(MEDIR)
sys.path.insert(0, MEDIR)
sys.path.insert(0, RAIZ)
import arena  # noqa: E402
import estabilidad  # noqa: E402
import letras  # noqa: E402

CORPUS = os.path.join(RAIZ, "out", "letras")
RESULTADOS = os.path.join(MEDIR, "texto.jsonl")
DOCS = os.path.join(RAIZ, "docs")
FALLOS = 12             # páginas con fallos que se enseñan en la web de cada lector
RECORTE = 480, 132      # y el trozo que se enseña de cada una, en píxeles
LIMITE = 30             # segundos por página: son pequeñas, sobra
MEMORIA_GB = 6
BORDE = 0.75            # píxeles que puede irse el borde de una letra, de media...
SUELTO = 1.5            # ... y lo que se perdona además en total, para las que son un punto
RENGLON = 0.55          # y el de todo un renglón
RENGLON_FINA = 0.7      # con astas de medio píxel, hay quien las pinta de uno, como las rayas finas
HUECO = 0.5             # tinta de más o de menos en un cuadro de 3x3
PARECIDA = 1.4          # cuántas veces más cerca de su letra parecida que de la suya
ESTILO = 3.0            # y el renglón, del de otro estilo
SE_NOTA = 0.35, 0.45, 3.0       # lo que se tiene que distinguir un fallo típico para juzgarlo: borde, cuadro de 3x3 y total
COLOR = 0.12
FALTA = 0.25            # con menos de esta parte de su tinta, la letra no está
PERDON = 0.02           # letras mal que se perdonan en una página; si falta alguna, ninguna


def suave3(x):
    p = np.pad(x, 1)
    h, w = x.shape
    return sum(p[i:i + h, j:j + w] for i in range(3) for j in range(3)) / 9


def suave(x):
    """Un suavizado mínimo: así no cuenta en qué parte del píxel cae la letra."""
    p = np.pad(x, 1)
    p = p[:-2] + 2 * p[1:-1] + p[2:]
    return (p[:, :-2] + 2 * p[:, 1:-1] + p[:, 2:]) / 16


PASOS = [(0, 0)] + [(y, x) for y in (-1, 0, 1) for x in (-1, 0, 1) if y or x]


def _corridas(b, h, w, medias=False):
    """La casilla `b`, con uno de margen, corrida un píxel a cada lado (y medio, si se pide)."""
    out = [b[1 + y:1 + y + h, 1 + x:1 + x + w] for y, x in PASOS]
    return np.stack(out + [(out[0] + o) / 2 for o in out[1:]] if medias else out)


class Hoja:
    """Lo que hay que ver en una página: la respuesta de cada letra y de sus fallos típicos."""

    def __init__(self, ruta):
        d = np.load(ruta)
        self.cajas, self.linea, self.fondo, self.tintas = d["cajas"], d["linea"], d["fondo"], d["tintas"]
        # los renglones de la misma cara y el mismo cuerpo (las columnas de un texto vertical, que son cortas) se juzgan juntos
        grupo = {}
        self.grupo = [grupo.setdefault(k, len(grupo)) for k in zip(d["caras"].tolist(), d["px"].tolist())]
        self.corte = [RENGLON_FINA if "fina" in c else RENGLON for c, _ in grupo]
        tam = [(int(f1 - f0), int(k1 - k0)) for f0, k0, f1, k1 in self.cajas]
        capas, malas, clases, p, q, n = d["capas"], d["malas"], d["clases"], 0, 0, 0
        self.letras = []
        for (h, w), cuantas in zip(tam, d["cuantas"]):
            a = capas[p:p + h * w].reshape(h, w) / np.float32(255)
            p += h * w
            borde = 0.8 * float(np.abs(np.diff(a, axis=0)).sum() + np.abs(np.diff(a, axis=1)).sum())
            m = []
            for _ in range(cuantas):
                b = malas[q:q + h * w].reshape(h, w) / np.float32(255)
                dif = float(np.abs(a - b).sum())
                m.append((int(clases[n]), suave(b), dif, float(np.abs(suave3(a - b)).max())))
                q += h * w
                n += 1
            self.letras.append((a, suave(a), borde, m))

    def juzga(self, img):
        """La clase de cada letra: "" si está bien, o por qué no."""
        img = img.astype(np.float32) / 255
        alto, ancho = img.shape[:2]
        out, renglones = [], {}
        for (f0, k0, f1, k1), n, (a, a2, borde, malas) in zip(self.cajas, self.linea, self.letras):
            h, w = a.shape
            v = self.tintas[n] - self.fondo
            z = np.tile(self.fondo, (h + 2, w + 2, 1)).astype(np.float32)
            y0, y1, x0, x1 = max(0, f0 - 1), min(alto, f1 + 1), max(0, k0 - 1), min(ancho, k1 + 1)
            z[y0 - f0 + 1:y1 - f0 + 1, x0 - k0 + 1:x1 - k0 + 1] = img[y0:y1, x0:x1]
            b = (z - self.fondo) @ v / float(v @ v)
            otro = np.abs(z - (self.fondo + b[..., None] * v)).max(2)[1:-1, 1:-1]
            b = np.clip(b, 0, 1)
            c = _corridas(b, h, w)
            e = np.abs(c - a).sum((1, 2))
            k = int(e.argmin())
            dif = float(e[k])
            c2 = _corridas(suave(b), h, w, True)
            suya = float(np.abs(c2 - a2).sum((1, 2)).min())
            r = renglones.setdefault(self.grupo[n], [0.0, 0.0, {}])
            r[0] += dif
            r[1] += borde
            clase = ""
            if a.sum() >= 8 and float((c[k] * a).sum()) < FALTA * float((a * a).sum()):
                clase = "falta"
            elif float((otro * a).sum() / a.sum()) > COLOR:
                clase = "color"
            elif dif > BORDE * borde + SUELTO:
                clase = "borde"
            elif float(np.abs(suave3(c[k] - a)).max()) > HUECO:
                clase = "trozo"
            cual = 0
            for t, m2, d, cuadro in malas:
                de_ella = float(np.abs(c2 - m2).sum((1, 2)).min())
                if t == letras.PARECIDA:
                    if (d > SE_NOTA[0] * borde or cuadro > SE_NOTA[1]) and d > SE_NOTA[2] and suya > PARECIDA * de_ella:
                        clase = clase or "parecida"
                else:
                    s = r[2].setdefault((t, cual), [0.0, 0.0, 0.0, 0.0])
                    for i, x in enumerate((d, suya, de_ella, borde)):
                        s[i] += x
                    cual += 1
            out.append(clase)
        malos = {}
        for n, (dif, borde, d) in renglones.items():
            if dif > self.corte[n] * borde:
                malos[n] = "borroso"
            elif any(s[0] > SE_NOTA[0] * s[3] and s[1] > ESTILO * s[2] for s in d.values()):
                malos[n] = "estilo"
        return [c or malos.get(self.grupo[n], "") for c, n in zip(out, self.linea)]


TONO = 0.2              # lo que puede desviarse el color por dentro de la letra, de su contraste


class Foto:
    """Una página en la que cambian el fondo o el color dentro de la misma letra: se compara el dibujo de cada casilla con el suyo, midiendo la diferencia
    en contrastes de la letra. Los cortes son los de `Hoja`."""

    def __init__(self, ruta):
        d = np.load(ruta)
        self.cajas, self.tira, self.contraste, self.fondo = d["cajas"], d["linea"], d["contraste"], d["fondo"]
        self.holgura, self.tono = d["holgura"], d["tono"] if "tono" in d else np.ones(len(d["holgura"]))
        capas, sin, masc, malas, p, q = d["capas"], d["sin"], d["mascaras"], d["malas"], 0, 0
        self.letras = []
        f = np.float32(255)
        for (f0, k0, f1, k1), n, c in zip(self.cajas, d["cuantas"], np.abs(self.contraste)):
            h, w = int(f1 - f0), int(k1 - k0)
            a, s, m = capas[3 * p:3 * (p + h * w)].reshape(h, w, 3) / f, sin[3 * p:3 * (p + h * w)].reshape(h, w, 3) / f, masc[p:p + h * w].reshape(h, w) / f
            p += h * w
            borde = 0.8 * float(np.abs(np.diff(a, axis=0)).max(2).sum() + np.abs(np.diff(a, axis=1)).max(2).sum()) / c
            # donde la letra se borra (la que no se tiene que ver), el borde es el de su mancha
            borde = max(borde, 0.8 * float(np.abs(np.diff(m, axis=0)).sum() + np.abs(np.diff(m, axis=1)).sum())) if self.contraste[len(self.letras)] < 0 else borde
            v = []
            for _ in range(n):
                b = malas[q:q + 3 * h * w].reshape(h, w, 3) / f
                q += 3 * h * w
                v.append((b, float(np.abs(a - b).max(2).sum()) / c, max(float(np.abs(suave3((a - b)[..., i])).max()) for i in range(3)) / c))
            self.letras.append((a, s, m, borde, v))

    def juzga(self, img):
        img = img.astype(np.float32) / 255
        img = np.pad(img, ((1, 1), (1, 1), (0, 0)), mode="edge")
        suaves = np.stack([suave(img[..., i]) for i in range(3)], 2)
        out, tiras = [], {}
        for (f0, k0, f1, k1), n, c0, holgura, tono, (a, s, m, borde, malas) in zip(self.cajas, self.tira, self.contraste, self.holgura, self.tono, self.letras):
            h, w, c = f1 - f0, k1 - k0, abs(float(c0))
            z, z2 = img[f0:f1 + 2, k0:k1 + 2], suaves[f0:f1 + 2, k0:k1 + 2]
            cs = [z[1 + y:1 + y + h, 1 + x:1 + x + w] for y, x in PASOS]
            e = [float(np.abs(q - a).max(2).sum()) / c for q in cs]
            k = int(np.argmin(e))
            b, dif = cs[k], e[k]
            s2 = [z2[1 + y:1 + y + h, 1 + x:1 + x + w] for y, x in PASOS]
            s2 += [(s2[0] + o) / 2 for o in s2[1:]]
            lejos = lambda r: min(float(np.abs(q - r).max(2).sum()) for q in s2) / c
            suavizada = lambda r: np.stack([suave(r[..., i]) for i in range(3)], 2)
            suya = lejos(suavizada(a))
            r = tiras.setdefault(int(n), [0.0, 0.0, {}])
            r[0] += dif
            r[1] += borde
            clase = ""
            v = a - s
            vv = (v * v).sum(2)
            if c0 > 0:
                peso = m * (vv > (0.5 * c) ** 2)
                t = np.divide(((b - s) * v).sum(2), vv, out=np.zeros_like(vv), where=vv > 1e-4)
                lisa = np.max([np.abs(suave3(a[..., i]) - a[..., i]) for i in range(3)], 0) < 0.04      # donde no cambia el color
                dentro = (suave3(m) > 0.97) & (vv > (0.5 * c) ** 2) & lisa
                if m.sum() >= 8 and peso.sum() >= 4 and float((t * peso).sum() / peso.sum()) < FALTA:
                    clase = "falta"
                elif dentro.sum() >= 6 and float(np.abs(np.median((b - a)[dentro], 0)).max()) > max(COLOR, TONO * c) * tono:
                    clase = "color"
            if clase:
                pass
            elif dif > BORDE * min(holgura, 1.5) * borde + SUELTO:
                clase = "borde"
            elif max(float(np.abs(suave3((b - a)[..., i])).max()) for i in range(3)) > HUECO * holgura * c:
                clase = "trozo"
            for j, (m2, d, cuadro) in enumerate(malas):
                de_ella = lejos(suavizada(m2))
                if (d > SE_NOTA[0] * borde or cuadro > SE_NOTA[1]) and d > SE_NOTA[2] and suya > PARECIDA * de_ella:
                    clase = clase or "trampa"
                x = r[2].setdefault(j, [0.0, 0.0, 0.0, 0.0])
                for i, u in enumerate((d, suya, de_ella, borde)):
                    x[i] += u
            out.append(clase)
        malos = {}
        for n, (dif, borde, d) in tiras.items():
            if dif > RENGLON_FINA * borde:      # como las finas: hay quien ajusta a la rejilla las rayas y los rectángulos
                malos[n] = "borroso"
            elif any(x[0] > SE_NOTA[0] * x[3] and x[1] > ESTILO * x[2] for x in d.values()):
                malos[n] = "trampa"
        return [c or malos.get(int(n), "") for c, n in zip(out, self.tira)]


CASILLA = 16            # lado al que se llevan las letras para compararlas
INCLINA = 6.0           # grados que tiene que inclinarse una cursiva, y que no puede pasar una redonda
MAS_TINTA = 1.15        # la negrita, frente a la normal
RECONOCE = 0.6          # letras que hay que reconocer en un renglón: las que tardan en parecerse a una Noto son pocas, y quien no pinta la letra no acierta ninguna


def _casilla(t):
    """Una letra recortada por su tinta y llevada a un cuadro fijo, sin media: (dibujo, alto, arriba) o None."""
    f, k = np.flatnonzero(t.max(1) > 0.25), np.flatnonzero(t.max(0) > 0.25)
    if not len(f):
        return None
    t = t[f[0]:f[-1] + 1, k[0]:k[-1] + 1]
    # a la medida, por áreas: cada casilla es la media del trozo que le toca
    def reduce(t, n):
        a = np.concatenate([np.zeros((1, t.shape[1])), np.cumsum(t, 0)])
        x = np.linspace(0, t.shape[0], n + 1)
        i = np.minimum(x.astype(int), t.shape[0] - 1)
        return np.diff(a[i] + (x - i)[:, None] * (a[i + 1] - a[i]), axis=0) * n / t.shape[0]
    m = suave(reduce(reduce(t, CASILLA).T, CASILLA).T)
    m -= m.mean()
    return m / (np.sqrt((m * m).sum()) + 1e-6), len(f), f[0], t.shape[1]


def _endereza(t, grados, base):
    """Deshace una inclinación: cada fila se corre lo que le toca, según lo que levante de la línea."""
    s, w = np.tan(np.radians(grados)), t.shape[1]
    x = np.arange(w)
    return np.stack([np.interp(x + s * (base - j - 0.5), x, f, left=0, right=0) for j, f in enumerate(t)])


def _plantillas(nombre, juego, px):
    """Cómo es cada letra en la Noto que más se parece, ya enderezada."""
    clave = nombre, juego, round(px)
    if clave not in _HECHAS:
        c, p, r = letras.cara(nombre), letras.Pagina.__new__(letras.Pagina), {}
        s, n = round(px) / c.upem, 2 * round(px)
        for u in juego:
            polis = [q * (s, -s) + (n / 4, n * 0.7) for q in c.polis(c.letras[u])]
            f, k, m = p.cobertura(polis, n, n)
            t = np.zeros((n, n), np.float32)
            t[f:f + m.shape[0], k:k + m.shape[1]] = m
            if nombre.endswith("i"):
                t = _endereza(t, 12, n * 0.7)
            m, alto, arriba, ancho = _casilla(t)
            r[u] = m, alto / px, (n * 0.7 - arriba) / px, ancho / px
        _HECHAS[clave] = r
    return _HECHAS[clave]


def _acento(nombre, u, otra):
    """Dónde va el acento de una letra y cuánta tinta tiene: (arriba o abajo, desde qué altura, tinta), en emes."""
    clave = nombre, u, otra
    if clave not in _HECHAS:
        c, p, n = letras.cara(nombre), letras.Pagina.__new__(letras.Pagina), 200
        t = []
        for x in (u, otra):
            f, k, m = p.cobertura([q * (100 / c.upem, -100 / c.upem) + (50, 140) for q in c.polis(c.letras[x])], n, n)
            t.append(np.zeros(n))
            t[-1][f:f + m.shape[0]] = m.sum(1)
        hay = np.flatnonzero(t[1] > 0.5)
        alto, bajo = (140 - hay[0]) / 100, (140 - hay[-1] - 1) / 100
        encima, debajo = t[0][:hay[0]].sum() / 1e4, t[0][hay[-1] + 1:].sum() / 1e4
        _HECHAS[clave] = (1, alto, encima) if encima > debajo else (-1, bajo, debajo)
    return _HECHAS[clave]


def _lo_lleva(t, base, px, lado, desde, tinta):
    """Si en su casilla hay tinta donde va el acento."""
    y = base - desde * px
    peso = np.clip(y - np.arange(t.shape[0]), 0, 1) if lado > 0 else np.clip(np.arange(1, t.shape[0] + 1) - y, 0, 1)
    return float((t.sum(1) * peso).sum()) / px ** 2 / tinta


def _derecha(t):
    """Qué parte de la tinta de la casilla cae en su último tercio: en «ﬁ» y «ﬂ», el asta de la i o de la l."""
    c, w = t.sum(0), t.shape[1]
    return float(c[round(w * 0.62):].sum() / max(c.sum(), 1e-6))


_HECHAS = {}
DETALLE = False
LIGADA = 0.2            # la que tiene que haber ahí (una f sola deja menos de la décima parte)
ACENTO = 0.2            # tinta que tiene que haber donde va el acento, frente a la de la Noto


def juzga_estandar(img, d):
    """La clase de cada letra de una página de fuentes sin incrustar."""
    img, fondo, out, tinta, renglones = img.astype(np.float32) / 255, d["fondo"], [], {}, json.loads(str(d["estandar"]))
    for l in renglones:
        v, px, n = np.array(l["tinta"], np.float32) - fondo, l["px"], len(l["txt"])
        f0, f1 = max(0, round(l["y"] - 1.0 * px)), min(img.shape[0], round(l["y"] + 0.3 * px))
        z = img[f0:f1] - fondo
        b = z @ v / float(v @ v)
        otro = np.abs(z - b[..., None] * v).max(2)
        b, base = np.clip(b, 0, 1), l["y"] - f0
        if b.sum() < 1 or float((otro * b).sum() / b.sum()) > COLOR:
            out += ["color" if b.sum() >= 1 else "falta"] * n
            continue
        # la inclinación: la que deja las astas más derechas
        angulos = np.arange(-6, 27, 1.5)
        difusa = suave(suave(b))                # si no, gana no moverla, que es lo único que no la emborrona
        nitidez = [float((_endereza(difusa, g, base).sum(0) ** 2).sum()) for g in angulos]
        grados = float(angulos[int(np.argmax(nitidez))])
        recta = _endereza(b, grados, base)
        cursiva = "Oblique" in l["fuente"] or "Italic" in l["fuente"]
        acentos = l["txt"][0] in letras.SIN_ACENTO
        juego = letras.ACENTUADAS + "aenucAEONUABo" if acentos else letras.LIGADAS_EST if "ﬁ" in l["txt"] else letras.LETRAS_EST if l["fuente"] != "Symbol" else "".join(letras.GRIEGAS_EST)
        # la Courier no se parece a ninguna Noto: tiene remates, como la de libro, y el ancho de la de máquina
        # y la Symbol vale también sin remates (con los anchos de la Symbol, eso sí: con otros, las letras se corren)
        caras = [l["cara"]] + ([l["cara"].replace("mono", "serif")] if l["cara"].startswith("mono") else ["sans"] if l["fuente"] == "Symbol" else [])
        plantillas = [_plantillas(k, juego, px) for k in caras]
        aire = letras.AIRE * px * 0.5
        # al enderezar, la letra se mueve un poco respecto a su casilla: se busca el corrimiento común del renglón
        mejor = None
        for corre in np.arange(-0.15, 0.16, 0.05) * px if cursiva else (0.0,):
            r = []
            for u, (a, z1) in zip(l["txt"], l["celdas"]):
                t = _casilla(recta[:, max(0, round(a - aire + corre)):max(1, round(z1 + aire + corre))])
                if t is None:
                    r.append("falta")
                    continue
                nota = {x: max(float((t[0] * p[x][0]).sum()) - 1.2 * abs(t[1] / px - p[x][1]) - 1.2 * abs((base - t[2]) / px - p[x][2])
                               - (0.5 * abs(t[3] / px - p[x][3]) if len(plantillas) == 1 else 0) for p in plantillas) for x in juego}
                orden = sorted(nota, key=nota.get, reverse=True)
                otra = letras.SIN_ACENTO.get(u) if acentos else None
                va = _acento(caras[0], u, otra) if otra and u != "ß" else (0, 0, 0)
                if va[2] > 0.003 and _lo_lleva(recta[:, max(0, round(a + corre)):max(1, round(z1 + corre))], base, px, *va) < ACENTO:
                    r.append("acento")
                    continue
                if u in "ﬁﬂ" and _derecha(recta[:, max(0, round(a + corre)):max(1, round(z1 + corre))]) < LIGADA:
                    r.append("sin ligar")
                    continue
                r.append("" if u in orden[:3] and nota[u] > 0.25 else "otra letra")
            if mejor is None or r.count("") > mejor.count(""):
                mejor = r
        suyas = mejor
        if suyas.count("") >= RECONOCE * n:
            suyas = [x if x in ("falta", "acento", "sin ligar") else "" for x in suyas]
        if (grados < INCLINA) if cursiva else (abs(grados) > INCLINA):
            suyas = [x or "estilo" for x in suyas]
        # la negrita, frente a la normal del mismo cuerpo, que va antes
        densa = float(b.sum()) / px ** 2
        if "Bold" in l["fuente"]:
            normal = tinta.get((l["fuente"].split("-")[0], "cursiva" if cursiva else "", l["txt"]))
            if normal is not None and densa < MAS_TINTA * normal:
                suyas = [x or "estilo" for x in suyas]
        else:
            tinta[l["fuente"].split("-")[0], "cursiva" if cursiva else "", l["txt"]] = densa
        if DETALLE:
            print(l["fuente"], round(px), "%.0f grados, %.3f de tinta, %d de %d" % (grados, densa, mejor.count(""), n))
        out += suyas
    return out


def ruta(corpus, i, fin):
    return os.path.join(corpus, "p%02d.%s" % (i, fin))


def dibujar(lector, i, corpus):
    """(estado o "", el dibujo o None, segundos)."""
    with tempfile.TemporaryDirectory(prefix="texto_") as tmp:
        cmd = arena.comando(lector, ruta(corpus, i, "pdf"), os.path.join(tmp, "c"), [1])
        estado, _, seg = estabilidad.con_gracia(cmd, LIMITE, MEMORIA_GB)[:3]
        if estado in ("cierre", "cuelgue", "memoria"):
            return estado, None, seg
        try:
            return "", arena.leer_ppm(os.path.join(tmp, "c_p1.ppm")), seg
        except Exception:  # no hay dibujo, o está a medias
            return "error", None, seg


def hoja(ruta, d):
    return (Foto if "foto" in d else Hoja)(ruta)


def juzgar(img, corpus, i):
    """(clase de la página, letras bien, letras, {fallo: cuántas})."""
    ref, d = arena.leer_ppm(ruta(corpus, i, "ppm")), np.load(ruta(corpus, i, "npz"))
    h = None if "estandar" in d else hoja(ruta(corpus, i, "npz"), d)
    n = len(h.letras) if h else sum(len(l["txt"]) for l in json.loads(str(d["estandar"])))
    if img is None:
        return "error", 0, n, {}
    img, ref = arena.encajar_como(img, ref)
    if img.shape != ref.shape:
        return "medidas", 0, n, {}
    if np.abs(img.astype(int) - img[0, 0]).max() < 8:
        return "blanco", 0, n, {}
    c = collections.Counter(h.juzga(img) if h else juzga_estandar(img, d))
    bien = c.pop("", 0)
    return "bien" if n - bien <= (max(1, PERDON * n) if h else 0) and "falta" not in c else "mal", bien, n, dict(c)


def cargar():
    if not os.path.exists(RESULTADOS):
        return {}
    with open(RESULTADOS) as f:
        regs = [json.loads(l) for l in f if l.strip()]
    return {r["lector"]: r for r in sorted(regs, key=lambda r: r["fecha"])}


def medir(args):
    from PIL import Image
    with open(os.path.join(args.corpus, "indice.json")) as f:
        indice = json.load(f)
    arena.LADO = indice["lado"]
    todas, datos = [p["n"] for p in indice["paginas"]], cargar()
    for l in args.lectores:
        t0, cmd = time.time(), arena.comando(l, "x.pdf", "x", [1])
        if cmd is None:
            print("%-16s no disponible" % l, file=sys.stderr)
            continue
        ctx, res, antes, cuales = arena.contexto(cmd), [], None, todas
        if args.paginas:                        # otra vez esas, con el programa y la semilla que ya tenía
            args.nuevas, cuales = True, args.paginas
        if args.nuevas:
            antes = datos.get(l)
            if not antes or antes["semilla"] != indice["semilla"] or antes.get("binario") != ctx.get("binario"):
                raise SystemExit("%s no se midió con este programa y esta semilla: hay que medirlo entero" % l)
            cuales = args.paginas or todas[antes["paginas"]:]
            if not cuales:
                continue
        carpeta = antes["carpeta"] if antes else arena.carpeta_nueva(l, indice["semilla"], ctx.get("binario"))
        suya = arena.ruta_medicion(l, carpeta)
        os.makedirs(suya, exist_ok=True)
        with ProcessPoolExecutor(2) as ex:      # se dibuja de una en una; solo se juzga mientras sale la siguiente
            for i in cuales:
                estado, img, _ = dibujar(l, i, args.corpus)
                if img is not None:
                    Image.fromarray(img).save(os.path.join(suya, "texto_p%02d.webp" % i), lossless=True, method=0)
                res.append((estado, ex.submit(juzgar, img, args.corpus, i)))
            res = [(e or r.result()[0], *r.result()[1:]) for e, r in res]
        nuevas, suyas = res, {str(i): arena.huella(os.path.join(suya, "texto_p%02d.webp" % i)) for i in cuales if os.path.exists(os.path.join(suya, "texto_p%02d.webp" % i))}
        if antes:
            viejas = {i: (c, *b, f) for i, (c, b, f) in enumerate(zip(antes["clases"], antes["por_pagina"], antes["fallos"]))}
            viejas.update(zip(cuales, res))
            res = [viejas[i] for i in range(len(viejas))]
            suyas = {**antes["dibujos"], **suyas}
        reg = {"fecha": datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(), "lector": l, "semilla": indice["semilla"], "lado": arena.LADO,
               **cuentas(res), "carpeta": carpeta, "dibujos": suyas, **ctx}
        if args.salida:
            with open(args.salida, "a") as f:
                f.write(json.dumps(reg, ensure_ascii=False) + "\n")
        print("%-16s %2d de %d páginas%s, %.1f %% de las letras  (%.0f s)" % (
            l, reg["bien"], len(res), " (%d de las %d nuevas)" % (sum(r[0] == "bien" for r in nuevas), len(nuevas)) if antes else "",
            100 * reg["letras_bien"] / reg["letras"], time.time() - t0), flush=True)
        if args.detalle:
            for i, (c, b, n, d) in zip(cuales, nuevas):
                if c != "bien" or b < n:
                    print("    %2d %-34s %-8s %d/%d %s" % (i, letras.PLAN[i][1], c, b, n, d))


def cuentas(res):
    return {"paginas": len(res), "bien": sum(r[0] == "bien" for r in res), "letras": sum(r[2] for r in res), "letras_bien": sum(r[1] for r in res),
            "clases": [r[0] for r in res], "por_pagina": [[r[1], r[2]] for r in res], "fallos": [r[3] for r in res]}


def _rejuzga(a):
    from PIL import Image
    l, carpeta, i, clase, corpus = a
    f = os.path.join(arena.ruta_medicion(l, carpeta), "texto_p%02d.webp" % i)
    if not os.path.exists(f):
        return clase, 0, juzgar(None, corpus, i)[2], {}
    return juzgar(np.asarray(Image.open(f).convert("RGB")), corpus, i)


def rejuzgar(args):
    """Tras cambiar el criterio: los dibujos guardados, otra vez, sin volver a medir. El corpus tiene que ser el mismo."""
    with open(os.path.join(args.corpus, "indice.json")) as f:
        semilla = json.load(f)["semilla"]
    datos = cargar()
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 3)) as ex:
        for l, r in datos.items():
            if r["semilla"] != semilla:
                raise SystemExit("%s se midió con la semilla %s, y el corpus es de la %s" % (l, r["semilla"], semilla))
            antes = r["bien"]
            r["dibujos"] = {str(i): arena.huella(f) for i in range(r["paginas"]) if os.path.exists(f := os.path.join(arena.ruta_medicion(l, r["carpeta"]), "texto_p%02d.webp" % i))}
            cuales = args.paginas or range(r["paginas"])
            nuevas = dict(zip(cuales, ex.map(_rejuzga, [(l, r["carpeta"], i, r["clases"][i], args.corpus) for i in cuales])))
            r.update(cuentas([nuevas.get(i) or (c, *n, f) for i, (c, n, f) in enumerate(zip(r["clases"], r["por_pagina"], r["fallos"]))]))
            print("%-16s %d -> %d" % (l, antes, r["bien"]), flush=True)
    with open(RESULTADOS, "w") as f:
        for l in sorted(datos):
            f.write(json.dumps(datos[l], ensure_ascii=False) + "\n")


def secciones():
    """{sección: sus páginas}, en el orden del plan."""
    out = {}
    for i, (s, *_) in enumerate(letras.PLAN):
        out.setdefault(s, []).append(i)
    return out


def tabla(_args):
    secs = secciones()
    print("%-16s %7s %7s  %s" % ("lector", "páginas", "letras", " ".join(s[:9].rjust(9) for s in secs)))
    for l, r in sorted(cargar().items(), key=lambda x: (-x[1]["bien"], x[0])):
        print("%-16s %3d/%3d %6.1f%%  %s" % (l, r["bien"], r["paginas"], 100 * r["letras_bien"] / r["letras"],
              " ".join(("%d/%d" % (sum(r["clases"][i] == "bien" for i in p), len(p))).rjust(9) for p in secs.values())))


def _peor(img, corpus, i):
    """La esquina del trozo de la página en el que más letras fallan."""
    d, (w, h) = np.load(ruta(corpus, i, "npz")), RECORTE
    alto, ancho = arena.leer_ppm(ruta(corpus, i, "ppm")).shape[:2]
    if "estandar" in d:
        clases = juzga_estandar(img, d) if img is not None else None
        sitios = [(l["y"] - 0.3 * l["px"], (a + b) / 2) for l in json.loads(str(d["estandar"])) for a, b in l["celdas"]]
    else:
        clases = hoja(ruta(corpus, i, "npz"), d).juzga(img) if img is not None else None
        sitios = [((a + c) / 2, (b + e) / 2) for a, b, c, e in d["cajas"].tolist()]
    malas = np.array([s for s, c in zip(sitios, clases or ["x"] * len(sitios)) if c] or sitios)
    # la que más junta; a igualdad, la de más arriba, que es la de letra más grande
    cuantas = [int(((abs(malas[:, 0] - y) < h * 0.4) & (abs(malas[:, 1] - x) < w * 0.45)).sum()) for y, x in malas]
    y, x = malas[max(range(len(malas)), key=lambda j: (min(cuantas[j], 12), -malas[j, 0]))]
    return max(0, min(round(y - h / 2), alto - h)), max(0, min(round(x - w / 2), ancho - w))


def _tira(a):
    """Los fallos de un lector, en una imagen: por fila, un trozo de su página y el mismo de la respuesta."""
    from PIL import Image
    l, r, malas, corpus, destino = a
    w, h = RECORTE
    im = Image.new("RGB", (2 * w + 8, len(malas) * (h + 8) - 8), "white")
    for k, i in enumerate(malas):
        ref = arena.leer_ppm(ruta(corpus, i, "ppm"))
        suyo = None
        if str(i) in r["dibujos"]:
            suyo = np.asarray(Image.open(arena.guardado(r, "texto_p%02d.webp" % i, r["dibujos"][str(i)])).convert("RGB"))
            suyo = arena.encajar_como(suyo, ref)[0]
            suyo = suyo if suyo.shape == ref.shape else None
        y, x = _peor(suyo, corpus, i)
        for j, q in enumerate((suyo, ref)):
            if q is None:       # no llegó a dibujar nada
                q = np.full(ref.shape, 235, np.uint8)
            z = Image.fromarray(q[y:y + h, x:x + w])
            im.paste(z, (j * (w + 8), k * (h + 8)))
    f = os.path.join(destino, l + ".webp")
    im.save(f, quality=82, method=6)
    nombre = "%s.%s.webp" % (l, arena.huella(f)[:8])        # con la huella, como todas (ver medir/miniaturas.py)
    os.replace(f, os.path.join(destino, nombre))
    return "img/texto/" + nombre


def web(args):
    datos = cargar()
    with open(os.path.join(args.corpus, "indice.json")) as f:
        semilla = json.load(f)["semilla"]
    ids, reg = [l for l in arena.LECTORES if l in datos], arena.ultimos()
    for l in ids:       # antes de tocar docs/
        if datos[l]["paginas"] != len(letras.PLAN):
            raise SystemExit("%s tiene %d páginas medidas de %d: python3 medir/texto.py medir --nuevas --lectores %s" % (l, datos[l]["paginas"], len(letras.PLAN), l))
    mal, secs = {l: [i for i, c in enumerate(datos[l]["clases"]) if c != "bien"] for l in ids}, secciones()
    if len(mal) and any(len(m) > FALLOS for m in mal.values()):       # de las que tienen muchas, unas cuantas de cada sección
        for l, m in mal.items():
            if len(m) > FALLOS:
                turnos = sorted((k, s, i) for s, p in enumerate(secs.values()) for k, i in enumerate(x for x in p if x in m))
                mal[l] = sorted(i for *_, i in turnos[:FALLOS])
    destino = os.path.join(DOCS, "img", "texto")
    viejas = {}
    ruta_antes = os.path.join(DOCS, "texto.js")
    if os.path.exists(ruta_antes):
        with open(ruta_antes) as f:
            viejas = json.loads(f.read().split("window.ARENA_TEXTO = ", 1)[1].rstrip(";\n"))["resultados"]
    otras = [l for l in ids if datos[l]["semilla"] != semilla]          # sus respuestas son de otro corpus: se quedan con su imagen
    for l in otras:
        if l not in viejas or viejas[l]["semilla"] != datos[l]["semilla"]:
            raise SystemExit("%s se midió con la semilla %s: hace falta su corpus (letras.py --semilla N --out DIR, y web --corpus DIR)" % (l, datos[l]["semilla"]))
    os.makedirs(destino, exist_ok=True)
    con = [l for l in ids if mal[l] and l not in otras]
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 3)) as ex:
        tiras = dict(zip(con, ex.map(_tira, [(l, datos[l], mal[l], args.corpus, destino) for l in con])))
    tiras.update({l: viejas[l]["imagen"] for l in otras})
    for f in os.listdir(destino):
        if "img/texto/" + f not in tiras.values():
            os.remove(os.path.join(destino, f))
    salida = {"generado": max(r["fecha"] for r in datos.values())[:10], "maquina": arena.maquina(), "paginas": len(letras.PLAN),
              "letras": max(r["letras"] for r in datos.values()), "recorte": RECORTE,
              "secciones": [{"id": s, "paginas": p} for s, p in secs.items()], "que": [q for _, q, _ in letras.PLAN],
              "lectores": [{"id": l, "nombre": arena.nombre_motor(reg, l) or l, "nota": arena.LECTORES.get(l), "autor": arena.AUTORES.get(l), "emoji": arena.EMOJI.get(l)} for l in ids],
              "resultados": {l: {"semilla": r["semilla"], "bien": r["bien"], "letras": [r["letras_bien"], r["letras"]],
                                 "mal": [i for i, c in enumerate(r["clases"]) if c != "bien"], "muestra": viejas[l]["muestra"] if l in otras else [
                                     [i, *r["por_pagina"][i], max(r["fallos"][i], key=r["fallos"][i].get) if r["fallos"][i] else r["clases"][i]] for i in mal[l]],
                                 "imagen": tiras.get(l)} for l in ids for r in [datos[l]]}}
    with open(ruta_antes, "w") as f:
        f.write("// Generado por medir/texto.py web: no editar a mano.\nwindow.ARENA_TEXTO = ")
        json.dump(salida, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")
    print("docs/texto.js: %d lectores, %d páginas, %.1f MB de imágenes" % (len(ids), len(letras.PLAN), sum(os.path.getsize(os.path.join(destino, f)) for f in os.listdir(destino)) / 1e6))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    m = sub.add_parser("medir")
    m.add_argument("--lectores", nargs="+", default=[l for l in arena.LECTORES if l not in arena.SIN_MEDIR])
    m.add_argument("--corpus", default=CORPUS)
    m.add_argument("--salida", default=RESULTADOS)
    m.add_argument("--detalle", action="store_true", help="enseña cada página con algo mal")
    m.add_argument("--nuevas", action="store_true", help="solo las páginas añadidas desde la última medición de cada lector")
    m.add_argument("--paginas", nargs="+", type=int, help="repite solo esas, que han cambiado")
    m.set_defaults(fn=medir)
    m = sub.add_parser("rejuzgar")
    m.add_argument("--paginas", nargs="+", type=int, help="solo esas")
    m.add_argument("--corpus", default=CORPUS)
    m.set_defaults(fn=rejuzgar)
    sub.add_parser("tabla").set_defaults(fn=tabla)
    m = sub.add_parser("web")
    m.add_argument("--corpus", default=CORPUS)
    m.set_defaults(fn=web)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
