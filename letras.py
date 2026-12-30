#!/usr/bin/env python3
"""Genera las pruebas de TEXTO: páginas con letras de veintitantos alfabetos, en todos los estilos y de todas las maneras en que un PDF puede
escribirlas, y la respuesta de cada letra, para juzgarlas de una en una (medir/letras.py).

- ALFABETOS: latín (y el de media Europa, y el vietnamita), cirílico, griego, hebreo con y sin puntos, árabe, urdu, devanagari, bengalí,
  tamil, telugu, cingalés, tailandés, georgiano, armenio, etíope, jemer, coreano, chino simplificado y tradicional, y japonés.
- ESTILOS: normal, negrita, cursiva, las dos, fina, negra, estrecha, con y sin remates, de ancho fijo; mayúsculas, minúsculas, versalitas,
  cifras, signos, superíndices, y la negrita y la cursiva que se inventa Word.
- PARECIDAS: letras que solo cambian en un punto o un trazo (O y 0, Ш y Щ, 己 y 已, シ y ツ). La otra es el fallo que se busca.
- ESCRITURA: cada clase de fuente (TrueType, CFF, OpenType, Type 1, Type 3, con CIDs, con CMap propio...) y cada operador de texto.
- SIN INCRUSTAR: las fuentes estándar, que cada motor trae las suyas: qué letra es, dónde cae, y que la negrita y la cursiva se noten.
- MENUDA: letra de 7 a 11 píxeles, la de cualquier página vista entera.

El reparto (`plan`) es fijo; la semilla cambia las palabras, el cuerpo, los colores, el sitio y el orden de las letras dentro de cada
fuente. Las fuentes las escribe tipos_letra.py con los contornos de las Noto, y la respuesta sale de esos mismos contornos, con numpy
y sin ningún motor.

  python3 letras.py [--semilla N] [--out DIR]
"""
import argparse
import json
import math
import os
import random
import struct
import sys
import zlib
from concurrent.futures import ProcessPoolExecutor

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import corrientes  # noqa: E402
import tipos_letra  # noqa: E402
from corrientes import nums, por, red  # noqa: E402
from tipos_letra import cara  # noqa: E402

RAIZ = os.path.dirname(os.path.abspath(__file__))
SALIDA = os.path.join(RAIZ, "out", "letras")
MUESTRAS = 8            # por píxel y eje
MARGEN = 14             # píxeles
PARECIDA, ESTILO, GORDA = range(3)      # las clases de fallo típico
MAYUS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
MINUS = MAYUS.lower()


def lado(semilla):
    return random.Random(f"pdf-arena:{semilla}:letras:lado").choice([784, 792, 800, 808])


# --- las letras: de dónde sale cada una, y cuáles serían sus fallos ------------------------------------------

class L:
    """Un glifo de una línea: `av`, lo que avanza; `dx` y `dy`, lo que se mueve; `de`, de dónde sale (para buscarlo en otra cara); `trampa`,
    la letra con que se confunde."""
    __slots__ = ("g", "dx", "dy", "av", "de", "trampa")

    def __init__(self, g, av, dx=0, dy=0, de=None, trampa=None):
        self.g, self.av, self.dx, self.dy, self.de, self.trampa = g, av, dx, dy, de, trampa


def letra(c, u, trampa=None):
    g = c.letras[u]
    return L(g, c.av[g], de=("letra", u), trampa=trampa)


def palabra(c, alfabeto, i, donde=None):
    p = (donde or c.palabras)[alfabeto][i][1]
    return [L(g, a, x, y, ("extra" if donde else "palabra", alfabeto, i, k, len(p))) for k, (g, x, y, a) in enumerate(p)]


HERMANAS = {"": ["_b"], "_b": [""], "_i": [""], "_bi": ["_b", "_i"], "_fina": [""], "_negra": ["_b"], "_estrecha": [""]}


def hermanas(nombre):
    """Las caras con que se quedaría quien pierda el estilo."""
    for fin in ("_estrecha", "_negra", "_fina", "_bi", "_b", "_i", ""):
        if nombre.endswith(fin):
            base = nombre[:len(nombre) - len(fin)]
            r = [base + x for x in HERMANAS[fin]]
            if "serif" in base:                 # y sin remates: quien dibuja con otra fuente
                r.append((base.replace("_serif", "") if "_serif" in base else "sans") + fin)
            return [x for x in r if x in tipos_letra.indice()]


def en_otra(l, c2):
    """El glifo de esa misma letra en otra cara, o None."""
    if l.de is None:
        return None
    if l.de[0] == "letra":
        return c2.letras.get(l.de[1])
    t = (c2.extra if l.de[0] == "extra" else c2.palabras).get(l.de[1])
    if t is None or l.de[2] >= len(t) or len(t[l.de[2]][1]) != l.de[4]:
        return None
    return t[l.de[2]][1][l.de[3]][0]


# --- las fuentes dentro del PDF --------------------------------------------------------------------------------

AFII = {**{chr(0x410 + i): "afii%05d" % (10017 + i + (i > 5)) for i in range(32)}, **{chr(0x430 + i): "afii%05d" % (10065 + i + (i > 5)) for i in range(32)},
        "Ё": "afii10023", "ё": "afii10071"}
GRIEGAS = dict(zip("ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ", "Alpha Beta Gamma Delta Epsilon Zeta Eta Theta Iota Kappa Lambda Mu Nu Xi Omicron Pi Rho Sigma Tau Upsilon Phi Chi Psi Omega".split()))
GRIEGAS = {u: n for u, n in GRIEGAS.items() if u not in "ΔΩ"}      # esas dos, en la lista de Adobe, son otros signos
GRIEGAS.update(zip("αβγδεζηθικλνξοπρστυφχψως", "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda nu xi omicron pi rho sigma tau upsilon phi chi psi omega sigma1".split()))


class Fuente:
    """Una fuente del PDF, de la clase que se diga, con esas letras. `cod(g)`: los bytes con que se escribe el glifo."""

    def __init__(self, e, nombre, ls, clase, vertical=False):
        r, c = e.r, cara(nombre)
        usados = sorted({l.g for l in ls if l.g >= 0})
        otros = [g for g in range(1, len(c.av)) if g not in usados]
        glifos = usados + r.sample(otros, min(len(otros), 12)) + sorted({l.g for l in ls if l.g < 0})
        r.shuffle(glifos)
        glifos = [0] + glifos
        self.c, self.clase, self.dos = c, clase, True
        base = "".join(r.choice(MAYUS) for _ in range(6)) + "+Letra" + "".join(r.choice(MINUS) for _ in range(5))
        n, num = len(glifos), {g: i for i, g in enumerate(glifos)}
        an = lambda g: c.av[g] if g >= 0 else -g
        caja = tipos_letra._caja(c, glifos)
        cursiva = nombre.endswith("i") and "_" in nombre
        simbolica = clase not in ("tt_winansi", "tt_macroman", "tt_nombres")
        flags = (4 if simbolica else 32) + (2 if "serif" in nombre else 0) + (1 if nombre.startswith("mono") else 0) + (64 if cursiva else 0)

        def descriptor(fichero):
            return e.obj(f"<< /Type /FontDescriptor /FontName /{base} /Flags {flags} /FontBBox [{nums(*caja)}] /ItalicAngle {-12 if cursiva else 0} /Ascent {c.sube} "
                         f"/Descent {c.baja} /CapHeight 714 /StemV {120 if '_b' in nombre else 80} {fichero} >>")

        def fichero(prog, sub):
            return f"/FontFile3 {e.flujo('/Subtype /' + sub, prog)} 0 R" if sub else f"/FontFile2 {e.flujo('/Length1 %d' % len(prog), prog)} 0 R"

        if clase in ("cid2", "cid2_mapa", "cid2_pelada", "cmap", "compuestos", "cid0", "cid0_nombres", "otf", "otf_mapa", "subrutinas"):
            tt = clase in ("cid2", "cid2_mapa", "cid2_pelada", "cmap", "compuestos")
            if clase in ("cid2_mapa", "cid0", "otf_mapa", "subrutinas", "cmap"):     # el CID no es el número del glifo
                cids = [0] + sorted(r.sample(range(300, 9000), n - 1))
            else:
                cids = list(range(n))
            if tt:
                # la tabla cmap no hace falta aquí (ISO 32000-1, 9.9), pero hay quien no abre la fuente sin ella: eso, en su propia página
                tabla = [] if clase == "cid2_pelada" else [((3, 1), [(0xE000 + k, k) for k in range(1, n)])]
                f = fichero(tipos_letra.truetype(c, glifos, tabla, clase == "compuestos"), "")
            elif clase == "cid0_nombres":
                f = fichero(tipos_letra.cff(c, glifos, base, nombres=[".notdef"] + ["g%d" % k for k in range(1, n)]), "CIDFontType0C")
            else:
                f = tipos_letra.cff(c, glifos, base, cids=cids, subrs=clase == "subrutinas", marcas=clase == "subrutinas")
                f = fichero(tipos_letra.opentype(c, glifos, f), "OpenType") if clase.startswith("otf") else fichero(f, "CIDFontType0C")
            comun = max({an(g) for g in glifos}, key=[an(g) for g in glifos].count)
            anchos, k = [], 0
            while k < n:                        # los de seguido, juntos
                j = k
                while j + 1 < n and cids[j + 1] == cids[j] + 1:
                    j += 1
                if any(an(g) != comun for g in glifos[k:j + 1]):
                    anchos.append(f"{cids[k]} [{' '.join(str(an(g)) for g in glifos[k:j + 1])}]")
                k = j + 1
            mapa = ""
            if tt:
                mapa = "/CIDToGIDMap /Identity"
                if cids[-1] != n - 1:
                    t = bytearray(2 * cids[-1] + 2)
                    for g, k in enumerate(cids):
                        t[2 * k:2 * k + 2] = struct.pack(">H", g)
                    mapa = f"/CIDToGIDMap {e.flujo('', bytes(t))} 0 R"
            cid = e.obj(f"<< /Type /Font /Subtype /CIDFontType{2 if tt else 0} /BaseFont /{base} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
                        f"/FontDescriptor {descriptor(f)} 0 R /DW {comun} {'/W [' + ' '.join(anchos) + ']' if anchos else ''} {mapa} >>")
            if clase == "cmap":                 # las treinta primeras, con un byte; las demás, con dos
                cod = {}
                for k, g in enumerate(glifos[1:]):
                    cod[g] = bytes([0x21 + k]) if k < 30 else bytes([0x81 + (k - 30) // 100, 0x40 + (k - 30) % 100])
                filas = [f"<{cod[g].hex()}> {cids[num[g]]}" for g in glifos[1:]]
                trozos = [filas[k:k + 90] for k in range(0, len(filas), 90)]
                texto = ("/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> def\n"
                         f"/CMapName /{base[7:]}-H def\n/CMapType 1 def\n/WMode 0 def\n2 begincodespacerange\n<00> <7F>\n<8140> <9FFC>\nendcodespacerange\n"
                         + "".join(f"{len(t)} begincidchar\n" + "\n".join(t) + "\nendcidchar\n" for t in trozos)
                         + "endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n")
                enc = "%d 0 R" % e.flujo(f"/Type /CMap /CMapName /{base[7:]}-H /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /WMode 0", texto)
                self._cod = cod
            else:
                enc = "/Identity-" + ("V" if vertical else "H")
                self._cod = {g: struct.pack(">H", cids[k]) for g, k in num.items()}
            self.res = e.recurso("/Font", f"<< /Type /Font /Subtype /Type0 /BaseFont /{base} /Encoding {enc} /DescendantFonts [{cid} 0 R] >>")
            return
        # las simples, con códigos de un byte
        self.dos = False
        blanco = [g for g in glifos if g < 0]
        if clase in ("tt_winansi", "tt_macroman", "tt_nombres"):
            de = {l.g: l.de[1] for l in ls if l.g >= 0}
            glifos = [0] + [g for g in glifos[1:] if g in de] + blanco
            num = {g: i for i, g in enumerate(glifos)}
            if clase == "tt_nombres":
                tabla = {**AFII, **GRIEGAS}
                libres = iter(r.sample(range(130, 250), len(de)))
                cod = {g: next(libres) for g in de}
                enc = "<< /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [" + " ".join(f"{k} /{tabla[de[g]]}" for g, k in cod.items()) + "] >>"
            else:
                cod = {g: u.encode("cp1252" if clase == "tt_winansi" else "mac_roman")[0] for g, u in de.items()}
                enc = "/WinAnsiEncoding" if clase == "tt_winansi" else "/MacRomanEncoding"
            cod.update({g: 32 for g in blanco})
            prog = tipos_letra.truetype(c, glifos, [((3, 1), [(ord(u), num[g]) for g, u in de.items()] + [(32, num[g]) for g in blanco])])
        else:
            libres = r.sample([k for k in range(33, 255) if k not in (127, 160, 173)], n)
            cod = {g: 32 if g < 0 else libres[k] for k, g in enumerate(glifos)}
            enc = ""
        nombres = [".notdef"] + ["g%d" % k for k in r.sample(range(1, 900), len(glifos) - 1)]
        if clase in ("tt_simbolica", "tt_mac"):
            # la tabla (3, 0) lleva los códigos en la zona privada; la (1, 0), tal cual
            pares = [(k + (0xF000 if clase == "tt_simbolica" else 0), num[g]) for g, k in cod.items() if g]
            prog = tipos_letra.truetype(c, glifos, [((3, 0) if clase == "tt_simbolica" else (1, 0), pares)])
        dif = lambda: "/Encoding << /Type /Encoding /Differences [" + " ".join(f"{cod[g]} /{m}" for g, m in zip(glifos[1:], nombres[1:])) + "] >>"
        sub, extra = "Type1", ""
        if clase.startswith("tt_"):
            sub, f = "TrueType", fichero(prog, "")
            extra = "/Encoding " + enc if enc else ""
        elif clase in ("tipo1c", "tipo1c_propia"):
            f = fichero(tipos_letra.cff(c, glifos, base, nombres=nombres, codigos=[cod[g] for g in glifos] if clase == "tipo1c_propia" else None, subrs=True), "Type1C")
            extra = "" if clase == "tipo1c_propia" else dif()
        elif clase in ("tipo1", "tipo1_nombres"):
            prog, (l1, l2, l3) = tipos_letra.type1(c, glifos, base, nombres, [cod[g] for g in glifos])
            f = "/FontFile %d 0 R" % e.flujo(f"/Length1 {l1} /Length2 {l2} /Length3 {l3}", prog)
            extra = "" if clase == "tipo1" else dif()
        self._cod = {g: bytes([k]) for g, k in cod.items()}
        por_cod = {k: g for g, k in cod.items() if g}
        ini, fin = min(por_cod), max(por_cod)
        k3 = 1.0
        anchos = " ".join(str(an(por_cod[k])) if k in por_cod else "0" for k in range(ini, fin + 1))
        if clase == "tipo3":
            procs = " ".join(f"/{m} {e.flujo('', tipos_letra.procedimiento(c, g, k3))} 0 R" for m, g in zip(nombres[1:], glifos[1:]))
            self.res = e.recurso("/Font", f"<< /Type /Font /Subtype /Type3 /FontBBox [{nums(*caja)}] /FontMatrix [0.001 0 0 0.001 0 0] /CharProcs << {procs} >> {dif()} "
                                 f"/FirstChar {ini} /LastChar {fin} /Widths [{anchos}] /Resources << >> >>")
            return
        self.res = e.recurso("/Font", f"<< /Type /Font /Subtype /{sub} /BaseFont /{base} /FirstChar {ini} /LastChar {fin} /Widths [{anchos}] /FontDescriptor {descriptor(f)} 0 R {extra} >>")

    def cod(self, g):
        return self._cod[g]


# --- la página ---------------------------------------------------------------------------------------------------

def cadena(b, literal):
    if not literal:
        return "<" + b.hex().upper() + ">"
    return "(" + "".join("\\" + chr(x) if x in b"()\\" else chr(x) if 32 <= x < 127 else "\\%03o" % x for x in b) + ")"


class Pagina:
    def __init__(self, semilla, i):
        self.r = random.Random(f"pdf-arena:{semilla}:letras:{i}")
        self.e = corrientes.Escena(self.r, 1, 1, (1, 0, 0, 1, 0, 0), 1)
        self.i, self.ancho, self.y, self.lineas = i, lado(semilla), MARGEN, []
        r = self.r
        claro = PLAN[i][1] in CLARAS
        self.fondo = tuple(red(r.uniform(0, 0.15) if claro else r.uniform(0.88, 1)) for _ in range(3))

    def tinta(self):
        """Un color que contraste mucho con el fondo."""
        while True:
            c = tuple(red(self.r.random()) for _ in range(3))
            lum = lambda v: 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]
            if abs(lum(c) - lum(self.fondo)) > 0.62:
                return c

    # -- qué se escribe
    def unidades(self, c, que, alfabeto):
        """Una función que da, cada vez, un grupo de letras al azar."""
        r = self.r
        if que == "palabras":
            quedan = []

            def una():
                if not quedan:
                    quedan.extend(r.sample(range(len(c.palabras[alfabeto])), len(c.palabras[alfabeto])))
                return palabra(c, alfabeto, quedan.pop())
            return una
        if que == "parecidas":
            pares = [p for p in tipos_letra.indice()["parecidas"][alfabeto] if len(p) == 2 and all(u in c.letras for u in p)]
            quedan = []

            def una():
                if not quedan:
                    quedan.extend(r.sample(pares, len(pares)))
                a, b = quedan.pop()
                p = [letra(c, a, b), letra(c, b, a)]
                return p if r.random() < 0.5 else p[::-1]
            return una
        if que in c.extra:
            return lambda: palabra(c, que, r.randrange(len(c.extra[que])), c.extra)
        juego = tipos_letra.indice()["sueltas"][alfabeto] if que == "sueltas" else que
        juego = [u for u in juego if u in c.letras]
        return lambda: [letra(c, u) for u in r.sample(juego, min(len(juego), r.randrange(3, 7)))]

    def linea(self, nombre, px, que="palabras", alfabeto=None, clase="cid2", forma="tf", modo=0, grosor=0.0, tc=0.0, tw=0.0, tz=1.0,
              mat=(1, 0, 0, 1), repite=None, parte=1.0, sube=0.0, trampa_gorda=False):
        """Una línea de texto a lo ancho de la página. `parte`: cuánto ocupa. `repite`: las letras de otra línea, en esta cara."""
        r, c = self.r, cara(nombre)
        px *= r.uniform(0.95, 1.05)
        alfabeto = alfabeto or next(iter(c.palabras))
        s = px / c.upem
        hueco = -round(c.upem * r.uniform(0.24, 0.3))
        largo = (self.ancho - 2 * MARGEN) * parte / tz / max(abs(mat[0]), abs(mat[2]), 0.05)
        if repite is not None:
            ls = [L(l.g, l.av, de=l.de) if l.g < 0 else L(g, c.av[g], de=l.de) for l in repite if l.g < 0 or (g := en_otra(l, c)) is not None]
        else:
            una, ls = self.unidades(c, que, alfabeto), []
            suma = lambda v: sum(l.av * s + tc + (tw if l.g < 0 else 0) for l in v)
            for _ in range(200):
                u = una()
                v = ls + ([L(hueco, -hueco)] if ls else []) + u
                if suma(v) > largo:
                    if ls:
                        break
                    continue
                ls = v
        pos, x = [], 0.0
        for l in ls:
            pos.append(((x + l.dx * s) * tz, l.dy * s))
            x += l.av * s + tc + (tw if l.g < 0 else 0)
        self._pon(c, ls, pos, s, tz, mat, dict(px=px, clase=clase, forma=forma, modo=modo, grosor=grosor * px, tc=tc, tw=tw, tz=tz, sube=sube, gorda=trampa_gorda))
        return ls

    def _pon(self, c, ls, pos, s, tz, mat, op):
        """Coloca la línea debajo de la anterior, por lo que ocupa su tinta."""
        a, b, cc, d = mat
        cajas = []
        for l, (x, y) in zip(ls, pos):
            for p in (c.polis(l.g) if l.g >= 0 else []):
                u, v = p[:, 0] * s * tz + x, p[:, 1] * s + y
                cajas.append((a * u + cc * v, b * u + d * v))
        u, v = np.concatenate([t[0] for t in cajas]), np.concatenate([t[1] for t in cajas])
        g = op["grosor"] / 2
        x0 = MARGEN + g - u.min() + self.r.random()
        base = self.y + g + v.max() + self.r.random()       # desde arriba
        self.y = base - v.min() + g + max(5, 0.16 * op["px"])
        self.lineas.append(dict(c=c, ls=ls, pos=pos, s=s, mat=mat, x=x0, y=base, tinta=self.tinta(), **op))

    def columnas(self, nombre, px, clase, alto, n):
        """Texto vertical, de derecha a izquierda."""
        c, r = cara(nombre), self.r
        px *= r.uniform(0.95, 1.05)
        s, x0 = px / c.upem, self.ancho - MARGEN - px / 2
        una = self.unidades(c, "vertical", None)
        for k in range(n):
            ls = []
            while (sum(1 if l.g >= 0 else 0.5 for l in ls) + 6) * px < alto:
                ls += ([L(-500, 500)] if ls else []) + una()
            pos, y = [], 0.0
            for l in ls:
                pos.append((-c.av[l.g] * s / 2 if l.g >= 0 else -250 * s, y - 880 * s))
                y -= (l.av if l.g < 0 else 1000) * s
            self.lineas.append(dict(c=c, ls=ls, pos=pos, s=s, mat=(1, 0, 0, 1), x=x0 - k * 1.5 * px, y=self.y + 0.5, tinta=self.tinta(), px=px, clase=clase, forma="vertical",
                                    modo=0, grosor=0, tc=0, tw=0, tz=1, sube=0, gorda=False))
        self.y += alto

    # -- cómo se escribe
    def escribe(self, l, D, k):
        """Los operadores de una línea. `D`: de los píxeles de la página (hacia arriba) a sus puntos; `k`, los puntos por píxel."""
        e, r = self.e, self.r
        f = Fuente(e, l["c"].nombre, l["ls"], l["clase"], l["forma"] == "vertical")
        M = por((*l["mat"], l["x"], self.alto - l["y"]), D)         # del espacio de la línea, en píxeles, a los puntos
        forma, px, tz = l["forma"], l["px"], l["tz"]
        N = lambda *v: " ".join(corrientes.num(x) if abs(x) >= 1 or x == 0 else f"{x:.6f}".rstrip("0").rstrip(".") for x in v)
        out = ["q", e.pon_color(l["tinta"])]
        if l["modo"] in (1, 2):
            out.append(e.pon_color(l["tinta"], True))
        # `u`: cuánto mide un píxel en el espacio del texto; `T`, la matriz del texto
        if forma in ("cm", "vertical"):
            out.append(N(*M) + " cm")
            u, T = 1.0, (1, 0, 0, 1, 0, 0)
        elif forma == "vuelta":                 # la página del revés, y la letra del revés otra vez: como escribe medio mundo
            out.append(N(k, 0, 0, -k, 0, 0) + " cm")
            u, T = 1.0, por(M, corrientes.inversa((k, 0, 0, -k, 0, 0)))
        elif forma == "diminuta":               # la unidad, de una centésima de punto
            out.append("0.01 0 0 0.01 0 0 cm")
            u, T = k * 100, por((1 / (k * 100), 0, 0, 1 / (k * 100), 0, 0), por(M, (100, 0, 0, 100, 0, 0)))
        else:
            u = k
            T = por((1 / k, 0, 0, 1 / k, 0, 0), M)
        cuerpo = red(px * u)
        if forma == "tm":                       # el cuerpo, en la matriz
            T = por((cuerpo, 0, 0, cuerpo, 0, 0), T)
            u, cuerpo = u / cuerpo, 1
        if l["modo"] in (1, 2):
            out.append(f"1 j {N(l['grosor'] * (u if forma != 'tm' else u * red(px * k)))} w")
        out.append("BT")
        if l["modo"]:
            out.append(f"{l['modo']} Tr")
        out.append(f"{f.res} {N(cuerpo)} Tf")
        for v, op in ((l["tc"] * u, "Tc"), (l["tw"] * u if not f.dos else 0, "Tw"), (100 * (tz - 1) and 100 * tz, "Tz")):
            if v:
                out.append(f"{N(v)} {op}")
        esc = px * u / 1000 if forma != "tm" else 0.001
        sube = l["sube"]
        if sube:                                # la línea se baja y el texto se sube otro tanto: queda donde estaba
            T = por((1, 0, 0, 1, 0, -sube * px * u), T)
        literal = r.random() < 0.5
        if forma == "glifo":                    # cada letra, con su matriz
            for x, (px_, py_) in zip(l["ls"], l["pos"]):
                if x.g >= 0:
                    out.append(f"{N(*por((1, 0, 0, 1, px_ * u, py_ * u), T))} Tm {cadena(f.cod(x.g), literal)} Tj")
        elif forma == "vertical":
            arr, y = [], 0.0
            out.append(N(*T) + " Tm")
            for x in l["ls"]:
                if x.g >= 0:
                    arr.append(cadena(f.cod(x.g), literal))
                else:
                    arr.append(N(-x.g))
            out.append("[" + " ".join(arr) + "] TJ")
        else:
            out.append(N(*T) + " Tm")
            arr, junto, x, alza = [], b"", 0.0, 0.0
            tw = l["tw"] * u

            def suelta():
                nonlocal junto, arr
                if junto:
                    arr.append(cadena(junto, literal))
                    junto = b""
                if arr:
                    if len(arr) == 1 and arr[0][0] in "(<":
                        out.append(arr[0] + " Tj")
                    else:
                        out.append("[" + "".join(arr) + "] TJ")
                    arr = []
            for g, (px_, py_) in zip(l["ls"], l["pos"]):
                if abs(py_ * u + sube * px * u - alza) > 1e-9:
                    suelta()
                    alza = py_ * u + sube * px * u
                    out.append(N(alza) + " Ts")
                falta = px_ / tz * u - x
                if abs(falta) > 0.004 * esc * 1000 / 10:
                    if junto:
                        arr.append(cadena(junto, literal))
                        junto = b""
                    v = -falta / esc
                    arr.append(" " + corrientes.num(v) + " ")
                    x += falta
                junto += f.cod(g.g)
                x += (l["c"].av[g.g] if g.g >= 0 else -g.g) * esc * 1000 / l["c"].upem + l["tc"] * u + (tw if g.g < 0 and not f.dos else 0)
            suelta()
        out.append("ET")
        if l["modo"] == 7:                      # la letra es el recorte: se pinta con un rectángulo
            out.append(f"{N(-9999, -9999, 29999, 29999)} re f")
        e.ops.append(" ".join(out + ["Q"]))

    # -- el PDF y la respuesta
    def acaba(self, env):
        r, e = self.r, self.e
        self.alto = min(self.ancho, math.ceil(self.y + MARGEN))
        assert self.y <= self.ancho, "la página %d no cabe: %.0f" % (self.i, self.y)
        k, giro = r.choice([0.75, 0.8, 1.0, 1.25]), 90 if env == "girada" else 0
        W, H = self.ancho * k, self.alto * k
        x0, y0 = (red(r.uniform(-200, 200)), red(r.uniform(-200, 200))) if env == "caja" else (0, 0)
        wp, hp = (H, W) if giro else (W, H)
        D = (0, k, -k, 0, x0 + H, y0) if giro else (k, 0, 0, k, x0, y0)
        e.ops.append(f"{e.pon_color(self.fondo)} {nums(x0 - 5, y0 - 5, wp + 10, hp + 10)} re f")
        for l in self.lineas:
            self.escribe(l, D, k)
        pdf = corrientes.escribir(e, env, (x0, y0, x0 + wp, y0 + hp), giro)
        return pdf, *self.respuesta()

    def cobertura(self, polis, w, h):
        """(fila, columna, tapado de 0 a 1) de unos polígonos en píxeles."""
        n = MUESTRAS
        t = np.concatenate(polis)
        c0, f0 = max(0, math.floor(t[:, 0].min())), max(0, math.floor(t[:, 1].min()))
        c1, f1 = min(w, math.ceil(t[:, 0].max())), min(h, math.ceil(t[:, 1].max()))
        if c1 <= c0 or f1 <= f0:
            return f0, c0, np.zeros((0, 0), np.float32)
        f, c, m = corrientes.zona([(p - (c0, f0)) * n for p in polis], (c1 - c0) * n, (f1 - f0) * n)
        z = np.zeros(((f1 - f0) * n, (c1 - c0) * n), np.float32)
        z[f:f + m.shape[0], c:c + m.shape[1]] = m
        return f0, c0, z.reshape(f1 - f0, n, c1 - c0, n).mean((1, 3))

    def glifo(self, l, c, g, pos, grosor=None):
        """Los polígonos de un glifo de la línea, en píxeles de la página."""
        a, b, cc, d = l["mat"]
        polis, s = c.polis(g), l["px"] / c.upem
        gr = l["grosor"] if grosor is None else grosor
        out = []
        for p in polis:
            q = p * (s * l["tz"], s) + pos
            v = [q] if l["modo"] != 1 else []
            if l["modo"] in (1, 2):             # el borde repasado, con las uniones redondas
                v += corrientes.contorno_trazo(list(q), gr, 0, 1, cerrado=True)
            out += v
        return [np.stack([a * q[:, 0] + cc * q[:, 1] + l["x"], l["y"] - b * q[:, 0] - d * q[:, 1]], 1) for q in out]

    def tapa(self, l, c, g, pos, w, h, grosor=None):
        if l["modo"] != 2:
            return self.cobertura(self.glifo(l, c, g, pos, grosor), w, h)
        # relleno y borde son dos pinturas del mismo color: la unión, en cada muestra
        lisa, borde = dict(l, modo=0), dict(l, modo=1)
        f0, c0, z = self.cobertura(self.glifo(borde, c, g, pos, grosor), w, h)
        f1, c1, y = self.cobertura(self.glifo(lisa, c, g, pos), w, h)
        z[f1 - f0:f1 - f0 + y.shape[0], c1 - c0:c1 - c0 + y.shape[1]] = np.maximum(z[f1 - f0:f1 - f0 + y.shape[0], c1 - c0:c1 - c0 + y.shape[1]], y)
        return f0, c0, z

    def respuesta(self):
        """El dibujo, y de cada letra: su casilla, su línea, lo tapado y lo tapado con cada fallo típico."""
        w, h = self.ancho, self.alto
        img = np.ones((h, w, 3), np.float32) * self.fondo
        cajas, linea, capas, malas, clases = [], [], [], [], []
        for n, l in enumerate(self.lineas):
            c = l["c"]
            todas = [self.tapa(l, c, x.g, p, w, h) if x.g >= 0 and c.polis(x.g) else None for x, p in zip(l["ls"], l["pos"])]
            for z in todas:
                if z is not None and z[2].size:
                    f, k, m = z
                    s = (slice(f, f + m.shape[0]), slice(k, k + m.shape[1]))
                    img[s] = img[s] * (1 - m[..., None]) + np.array(l["tinta"], np.float32) * m[..., None]
            for j, (x, p, z) in enumerate(zip(l["ls"], l["pos"], todas)):
                if z is None or z[2].sum() < 1.5:
                    continue
                variantes = []
                if x.trampa:
                    variantes.append((PARECIDA, self.tapa(l, c, c.letras[x.trampa], p, w, h)))
                for o in hermanas(c.nombre):
                    c2 = cara(o)
                    g2 = en_otra(x, c2)
                    if g2:
                        variantes.append((ESTILO, self.tapa(l, c2, g2, p, w, h)))
                if l["gorda"]:
                    variantes.append((GORDA, self.tapa(l, c, x.g, p, w, h, 1.0)))
                clases.append([k for k, v in variantes if v[2].size])
                variantes = [v for _, v in variantes if v[2].size]
                f0, k0 = max(0, min(v[0] for v in [z] + variantes) - 1), max(0, min(v[1] for v in [z] + variantes) - 1)
                f1 = min(h, max(v[0] + v[2].shape[0] for v in [z] + variantes) + 1)
                k1 = min(w, max(v[1] + v[2].shape[1] for v in [z] + variantes) + 1)

                def caja(z, sobre=None):
                    t = np.zeros((f1 - f0, k1 - k0), np.float32) if sobre is None else sobre.copy()
                    f, k, m = z
                    a, b = max(f, f0), max(k, k0)
                    if a < min(f1, f + m.shape[0]) and b < min(k1, k + m.shape[1]):
                        m = m[a - f:f1 - f, b - k:k1 - k]
                        v = t[a - f0:a - f0 + m.shape[0], b - k0:b - k0 + m.shape[1]]
                        v[:] = 1 - (1 - v) * (1 - m)
                    return t
                resto = np.zeros((f1 - f0, k1 - k0), np.float32)        # las vecinas que se meten en la casilla
                for q in range(max(0, j - 12), min(len(todas), j + 13)):
                    if q != j and todas[q] is not None and todas[q][2].size:
                        resto = caja(todas[q], resto)
                cajas.append((f0, k0, f1, k1))
                linea.append(n)
                capas.append(caja(z, resto))
                malas.append([caja(v, resto) for v in variantes])
        return img, dict(cajas=cajas, linea=linea, capas=capas, malas=malas, clases=clases, tintas=[l["tinta"] for l in self.lineas], fondo=self.fondo,
                         px=[l["px"] for l in self.lineas], caras=[l["c"].nombre for l in self.lineas])


# --- las fuentes estándar, sin incrustar -------------------------------------------------------------------------
# Cada motor trae las suyas, así que no hay un dibujo exacto con el que comparar. Lo que sí se sabe: dónde cae cada letra (los anchos son los
# de Adobe), qué letra es, que la negrita lleva más tinta que la normal y que la cursiva se inclina. Las letras que se confunden no salen.

LETRAS_EST = "ABDEGHKMNPQRSTUXYabdefghkmnpqrtuy23456789"
_a = lambda t: dict(zip(LETRAS_EST, map(int, t.split())))
GRIEGAS_EST = dict(zip("ΑΒΓΔΕΘΛΞΠΣΦΨΩαβγδεζηθλμξπρστφχψω", zip("ABGDEQLXPSFYWabgdezhqlmxprstfcyw", (
    722, 667, 603, 612, 611, 741, 686, 645, 768, 592, 763, 795, 768, 631, 549, 411, 494, 439, 494, 603, 521, 549, 576, 493, 549, 549, 603, 439, 521, 549, 686, 686))))
ANCHOS = {      # de los ficheros AFM de Adobe
    "Helvetica": _a("667 667 722 667 778 722 667 833 722 667 778 722 667 611 722 667 667 556 556 556 556 278 556 556 500 833 556 556 556 333 278 556 500" + " 556" * 8),
    "Helvetica-Bold": _a("722 722 722 667 778 722 722 833 722 667 778 722 667 611 722 667 667 556 611 611 556 333 611 611 556 889 611 611 611 389 333 611 556" + " 556" * 8),
    "Times-Roman": _a("722 667 722 611 722 722 722 889 722 556 722 667 556 611 722 722 722 444 500 500 444 333 500 500 500 778 500 500 500 333 278 500 500" + " 500" * 8),
    "Times-Bold": _a("722 667 722 667 778 778 778 944 722 611 778 722 556 667 722 722 722 500 556 556 444 333 500 556 556 833 556 556 556 444 333 556 500" + " 500" * 8),
    "Times-Italic": _a("611 611 722 611 722 722 667 833 667 611 722 611 500 556 722 611 556 500 500 500 444 278 500 500 444 722 500 500 500 389 278 500 444" + " 500" * 8),
    "Times-BoldItalic": _a("667 667 722 667 722 778 667 889 722 611 722 667 556 611 722 667 611 500 500 500 444 333 500 556 500 778 556 500 500 389 278 556 444" + " 500" * 8),
    "Symbol": {u: w for u, (_, w) in GRIEGAS_EST.items()},
}
ANCHOS.update({"Helvetica-Oblique": ANCHOS["Helvetica"], "Helvetica-BoldOblique": ANCHOS["Helvetica-Bold"],
               **{"Courier" + x: dict.fromkeys(LETRAS_EST, 600) for x in ("", "-Bold", "-Oblique", "-BoldOblique")}})
AIRE = 0.22             # entre letra y letra, para que no se toquen


class PaginaEstandar(Pagina):
    """El mismo texto en las cuatro variantes de una fuente estándar, a tres cuerpos."""

    def lineas_de(self, fuentes, juego):
        r = self.r
        for px in (34, 26, 20):
            px *= r.uniform(0.95, 1.05)
            n = int((self.ancho - 2 * MARGEN) / px / (0.7 + AIRE))
            txt = [u for _ in range(-(-n // len(juego))) for u in r.sample(juego, len(juego))][:n]
            for nombre, cara_ in fuentes:
                x, celdas = float(MARGEN + 2), []
                for u in txt:
                    a = ANCHOS[nombre][u] / 1000 * px
                    celdas.append((x, x + a))
                    x += a + AIRE * px
                self.y += px * 1.02
                self.lineas.append(dict(fuente=nombre, cara=cara_, txt=txt, celdas=celdas, y=self.y, px=px, tinta=self.tinta()))
                self.y += px * 0.3

    def acaba(self, env):
        r, e = self.r, self.e
        self.alto = min(self.ancho, math.ceil(self.y + MARGEN))
        assert self.y <= self.ancho, "la página %d no cabe" % self.i
        k = r.choice([0.75, 0.8, 1.0, 1.25])
        e.ops.append(f"{e.pon_color(self.fondo)} 0 0 {nums(self.ancho * k, self.alto * k)} re f")
        res = {}
        for l in self.lineas:
            f = l["fuente"]
            if f not in res:
                res[f] = e.recurso("/Font", f"<< /Type /Font /Subtype /Type1 /BaseFont /{f}{'' if f == 'Symbol' else ' /Encoding /WinAnsiEncoding'} >>")
            t = "".join(GRIEGAS_EST[u][0] if f == "Symbol" else u for u in l["txt"])
            e.ops.append(f"BT {e.pon_color(l['tinta'])} {res[f]} {corrientes.num(l['px'] * k)} Tf {corrientes.num(AIRE * l['px'] * k)} Tc "
                         f"{nums(l['celdas'][0][0] * k, (self.alto - l['y']) * k)} Td ({t}) Tj ET")
        pdf = corrientes.escribir(e, env, (0, 0, self.ancho * k, self.alto * k), 0)
        # un dibujo de muestra, con las Noto estiradas a la anchura de cada letra
        w, h = self.ancho, self.alto
        img = np.ones((h, w, 3), np.float32) * self.fondo
        for l in self.lineas:
            c = cara(l["cara"])
            for u, (a, b) in zip(l["txt"], l["celdas"]):
                g = c.letras[u]
                q12 = 0.21 if "Oblique" in l["fuente"] and l["cara"].startswith("mono") else 0        # no hay Noto Mono cursiva
                polis = [np.stack([q[:, 0] + q12 * q[:, 1], q[:, 1]], 1) * ((b - a) / c.av[g], -l["px"] / c.upem) + (a, l["y"]) for q in c.polis(g)]
                f0, c0, m = self.cobertura(polis, w, h)
                s = (slice(f0, f0 + m.shape[0]), slice(c0, c0 + m.shape[1]))
                img[s] = img[s] * (1 - m[..., None]) + np.array(l["tinta"], np.float32) * m[..., None]
        return pdf, img, dict(estandar=[dict(fuente=l["fuente"], cara=l["cara"], txt="".join(l["txt"]), celdas=l["celdas"], y=l["y"], px=l["px"], tinta=l["tinta"]) for l in self.lineas],
                              fondo=self.fondo, cajas=[u for l in self.lineas for u in l["txt"]])


def _estandar(*fuentes, juego=LETRAS_EST):
    return lambda p, k: p.lineas_de(fuentes, juego)


# --- el reparto ---------------------------------------------------------------------------------------------------

def _alfabeto(alf, *caras, sueltas=True, vestidos=("cid2", "cid2_mapa", "cid0", "compuestos", "otf", "subrutinas")):
    """Un alfabeto: sus caras a varios cuerpos, con palabras, letras sueltas y las que se confunden."""
    def f(p, k):
        v = lambda j: vestidos[(k + j) % len(vestidos)]
        caras_ = [caras[j % len(caras)] for j in range(7)]
        parecidas = alf in tipos_letra.indice()["parecidas"]
        for j, (px, que) in enumerate(((44, "palabras"), (32, "palabras"), (26, "parecidas" if parecidas else "palabras"), (22, "sueltas" if sueltas else "palabras"),
                                       (18, "palabras"), (15, "palabras"), (13, "palabras"))):
            p.linea(caras_[j], px, que, alf, v(j), ("tf", "cm", "tm", "glifo", "vuelta")[(k + j) % 5])
    return f


def _estilos(alf, *caras, px=(32, 23), que="palabras"):
    """La misma línea en cada cara, a dos cuerpos."""
    def f(p, k):
        for t, x in enumerate(px):
            ls = None
            for j, c in enumerate(caras):
                clase = ("cid2", "tipo1c", "cid0", "tipo1", "cid0_nombres", "tt_simbolica")[(k + j + t) % 6]
                if ls is None:                  # la más ancha va delante: así caben las demás
                    ls = p.linea(c, x, que, alf, clase, "tf", parte=0.92)
                else:
                    p.linea(c, x, que, alf, clase, ("cm", "tm", "tf")[j % 3], repite=ls)
    return f


def _juegos(cs, *juegos, px=(30, 20, 14)):
    """Líneas de letras sacadas de cada juego (mayúsculas, cifras, signos...)."""
    def f(p, k):
        for x in px:
            for j, q in enumerate(juegos):
                p.linea(cs[(j + k) % len(cs)], x, q, "latin", ("cid2", "tipo1c", "cid0")[(j + k) % 3], ("tf", "tm", "vuelta")[j % 3])
    return f


def _parecidas(alf, *caras, px=(34, 26, 20, 17)):
    def f(p, k):
        for j, x in enumerate(px):
            for t, c in enumerate(caras):
                p.linea(c, x, "parecidas", alf, ("cid2", "cid0", "compuestos", "subrutinas")[(k + j + t) % 4], ("tf", "tm", "cm")[(j + t) % 3])
    return f


def _clase(clase, *caras, que="palabras", alf="latin", **kw):
    """Una clase de fuente, con todos los operadores."""
    def f(p, k):
        for j, (x, forma) in enumerate(((36, "tf"), (28, "tm"), (22, "cm"), (18, "vuelta"), (15, "glifo"), (13, "diminuta"))):
            p.linea(caras[j % len(caras)], x, que, alf, clase, forma, **kw)
    return f


def _operador(*lineas):
    """Líneas sueltas: (cara, cuerpo, opciones)."""
    def f(p, k):
        for c, x, kw in lineas:
            p.linea(c, x, **kw)
    return f


def _vertical(*caras):
    def f(p, k):
        for c in caras:
            p.columnas(c, 26, "cid0", 26 * 10, 17)
            p.y += 14
        p.columnas(caras[0], 15, "cid2", 15 * 11, 29)
    return f


def _menuda(alf, *caras, px=(11, 10, 9, 8, 7), **kw):
    def f(p, k):
        for t in range(2):
            for j, x in enumerate(px):
                p.linea(caras[(j + t) % len(caras)], x, "palabras", alf, ("cid2", "cid0")[(j + t) % 2], ("tf", "cm", "tm")[(j + t) % 3], **kw)
    return f


def _gira(g):
    g = math.radians(g)
    return (math.cos(g), math.sin(g), -math.sin(g), math.cos(g))


LATINAS = ("sans", "serif", "sans_b", "serif_b")
WIN = MAYUS + MINUS + "áéíóúñçüßøåæœŒ€ÀÊÎÕ«»¿¡“”‘’–—…©®°±½"
MAC = MAYUS + MINUS + "áéíóúñçüßøåæœŒÀÕ«»¿¡“”‘’–—…©®°±ÄÖÉ"
CIR = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдежзийклмнопрстуфхцчшщъыьэюяЁё"

PLAN = [
    # (sección, qué es, lo que se escribe)
    ("alfabetos", "latín", _alfabeto("latin", *LATINAS)),
    ("alfabetos", "latín de media Europa", _alfabeto("latin2", *LATINAS)),
    ("alfabetos", "vietnamita", _alfabeto("vietnam", *LATINAS)),
    ("alfabetos", "cirílico", _alfabeto("cirilico", *LATINAS)),
    ("alfabetos", "griego", _alfabeto("griego", *LATINAS)),
    ("alfabetos", "hebreo", _alfabeto("hebreo", "hebreo", "hebreo_serif", "hebreo_b", "hebreo_serif_b")),
    ("alfabetos", "hebreo con puntos", _alfabeto("niqqud", "hebreo", "hebreo_serif", "hebreo_b", "hebreo_serif_b", sueltas=False)),
    ("alfabetos", "árabe", _alfabeto("arabe", "arabe", "arabe_b", sueltas=False)),
    ("alfabetos", "árabe naskh", _alfabeto("arabe", "naskh", "naskh_b", sueltas=False)),
    ("alfabetos", "urdu", _operador(*[("urdu" + b, x, dict(clase=v, forma=f)) for b, x, v, f in (
        ("", 38, "cid2", "tf"), ("_b", 28, "cid2_mapa", "tm"), ("", 22, "cid0", "cm"), ("_b", 18, "otf", "glifo"), ("", 16, "compuestos", "vuelta"))])),
    ("alfabetos", "devanagari", _alfabeto("devanagari", "devanagari", "devanagari_b", sueltas=False)),
    ("alfabetos", "devanagari con remates", _alfabeto("devanagari", "devanagari_serif", "devanagari_serif_b", sueltas=False)),
    ("alfabetos", "bengalí", _alfabeto("bengali", "bengali", "bengali_b", sueltas=False)),
    ("alfabetos", "tamil", _alfabeto("tamil", "tamil", "tamil_b", sueltas=False)),
    ("alfabetos", "telugu", _alfabeto("telugu", "telugu", "telugu_b", sueltas=False)),
    ("alfabetos", "cingalés", _alfabeto("cingales", "cingales", "cingales_b", sueltas=False)),
    ("alfabetos", "tailandés", _alfabeto("tailandes", "tailandes", "tailandes_serif", "tailandes_b", "tailandes_serif_b", sueltas=False)),
    ("alfabetos", "georgiano", _alfabeto("georgiano", "georgiano", "georgiano_serif", "georgiano_b", "georgiano_serif_b")),
    ("alfabetos", "armenio", _alfabeto("armenio", "armenio", "armenio_serif", "armenio_b", "armenio_serif_b")),
    ("alfabetos", "etíope", _alfabeto("etiope", "etiope", "etiope_b")),
    ("alfabetos", "jemer", _alfabeto("jemer", "jemer", "jemer_b", sueltas=False)),
    ("alfabetos", "coreano", _alfabeto("coreano", "coreano", "coreano_b")),
    ("alfabetos", "coreano con remates", _alfabeto("coreano", "coreano_serif", "coreano_serif_b")),
    ("alfabetos", "chino simplificado", _alfabeto("chino_s", "chino_s", "chino_s_b")),
    ("alfabetos", "chino simplificado con remates", _alfabeto("chino_s", "chino_s_serif", "chino_s_serif_b")),
    ("alfabetos", "chino tradicional", _alfabeto("chino_t", "chino_t", "chino_t_b")),
    ("alfabetos", "chino tradicional con remates", _alfabeto("chino_t", "chino_t_serif", "chino_t_serif_b")),
    ("alfabetos", "japonés", _alfabeto("japones", "japones", "japones_b")),
    ("alfabetos", "japonés con remates", _alfabeto("japones", "japones_serif", "japones_serif_b")),
    ("alfabetos", "japonés en vertical", _vertical("japones", "japones_serif")),
    ("alfabetos", "chino en vertical", _vertical("chino_t_serif_b", "chino_t")),
    ("alfabetos", "todos juntos", _operador(*[(c, 21, dict(clase=v)) for c, v in (
        ("sans", "cid2"), ("arabe", "cid0"), ("chino_s", "cid0"), ("devanagari", "cid2"), ("sans_b", "tipo1c"), ("japones", "cid0"), ("hebreo", "cid2_mapa"), ("coreano", "otf"),
        ("tailandes", "cid2"), ("georgiano", "tipo1"), ("jemer", "cid2"), ("etiope", "tt_simbolica"), ("tamil", "cid2"), ("armenio", "tipo1c"), ("chino_t_serif", "cid0"))])),
    ("estilos", "redonda, negrita y cursiva", _estilos("latin", "sans_negra", "sans_bi", "sans_b", "sans", "sans_i", "sans_fina", "sans_estrecha")),
    ("estilos", "con remates", _estilos("latin", "serif_b", "serif_bi", "serif", "serif_i", px=(32, 22, 15))),
    ("estilos", "cirílico", _estilos("cirilico", "sans_negra", "sans_bi", "sans_b", "sans", "sans_i", "sans_fina", "sans_estrecha")),
    ("estilos", "cirílico con remates", _estilos("cirilico", "serif_b", "serif_bi", "serif", "serif_i", px=(32, 22, 15))),
    ("estilos", "griego", _estilos("griego", "sans_negra", "sans_bi", "sans_b", "sans", "sans_i", "sans_fina", "sans_estrecha")),
    ("estilos", "griego con remates", _estilos("griego", "serif_b", "serif_bi", "serif", "serif_i", px=(32, 22, 15))),
    ("estilos", "ancho fijo", _estilos("latin", "mono_b", "mono", "sans", px=(28, 20, 14))),
    ("estilos", "asiáticas, normal y negrita", _operador(*[(c + b, x, {"clase": "cid0"}) for x in (28, 16) for c in ("chino_s", "japones_serif", "coreano", "chino_t") for b in ("", "_b")])),
    ("estilos", "semíticas e indias, normal y negrita", _operador(*[(c + b, x, {}) for x in (26, 16) for c in ("arabe", "hebreo_serif", "devanagari", "tailandes") for b in ("", "_b")])),
    ("letras", "mayúsculas", _juegos(("sans", "serif_b", "sans_i", "serif"), MAYUS, "ÁÉÑÜÇØÅÆŒ" + MAYUS, "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ", "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ")),
    ("letras", "minúsculas", _juegos(("serif", "sans_b", "serif_i", "sans"), MINUS, "áéíñüçøåæœß" + MINUS, "абвгдежзийклмнопрстуфхцчшщъыьэюя", "αβγδεζηθικλμνξοπρστυφχψως")),
    ("letras", "cifras", _juegos(("sans", "serif", "sans_b", "serif_i"), "0123456789", "0123456789%$€£+=", "onum", "½¼¹²³ªº°0123456789")),
    ("letras", "signos", _juegos(("serif", "sans", "serif_b", "sans_i"), ".,;:!?¿¡'\"-–—…", "()[]{}/\\|«»‹›“”‘’", "@#&*§¶†‡•©®^~_<>", "€£$%°±×÷½¼µ")),
    ("letras", "versalitas y fracciones", _operador(*[(c, x, dict(que=q, clase=v)) for x in (30, 20, 14) for c, q, v in (
        ("sans", "smcp", "cid2"), ("serif_b", "smcp", "cid0"), ("serif", "frac", "cid2"), ("sans_b", "sups", "tipo1c"), ("serif_i", "smcp", "tipo1"))])),
    ("letras", "chino de muchos trazos", _operador(*[(c, x, dict(que="齉爨鹰魔囊罐警繁藏" if c[6] == "s" else "齉爨鷹魔囊罐鍾繁藏籍", clase="cid0")) for x in (36, 24, 19) for c in ("chino_s", "chino_s_serif_b", "chino_t_serif", "chino_t_b")])),
    ("parecidas", "latinas", _parecidas("latin", "sans", "serif", "serif_i")),
    ("parecidas", "cirílicas", _parecidas("cirilico", "sans", "serif_b", "sans_i")),
    ("parecidas", "griegas", _parecidas("griego", "sans", "serif_b", "serif_i")),
    ("parecidas", "hebreas", _parecidas("hebreo", "hebreo", "hebreo_serif", "hebreo_b")),
    ("parecidas", "árabes", _parecidas("arabe", "arabe", "naskh", "arabe_b")),
    ("parecidas", "devanagari", _parecidas("devanagari", "devanagari", "devanagari_serif_b")),
    ("parecidas", "tailandesas", _parecidas("tailandes", "tailandes", "tailandes_serif", "tailandes_b")),
    ("parecidas", "etíopes y armenias", lambda p, k: (_parecidas("etiope", "etiope", "etiope_b", px=(32, 24, 18))(p, k), _parecidas("armenio", "armenio", "armenio_serif", px=(28, 20))(p, k))),
    ("parecidas", "coreanas", _parecidas("coreano", "coreano", "coreano_serif", "coreano_b")),
    ("parecidas", "chinas simplificadas", _parecidas("chino_s", "chino_s", "chino_s_serif", "chino_s_b")),
    ("parecidas", "chinas tradicionales", _parecidas("chino_t", "chino_t", "chino_t_serif", "chino_t_b")),
    ("parecidas", "japonesas", _parecidas("japones", "japones", "japones_serif", "japones_b")),
    ("escritura", "TrueType con WinAnsi", _clase("tt_winansi", "sans", "serif_b", "serif_i", que=WIN)),
    ("escritura", "TrueType con MacRoman", _clase("tt_macroman", "serif", "sans_bi", "mono", que=MAC)),
    ("escritura", "TrueType con nombres de letra", _clase("tt_nombres", "sans", "serif_i", "serif_b", que=CIR)),
    ("escritura", "TrueType con nombres griegos", _clase("tt_nombres", "serif", "sans_b", "serif_i", que="".join(sorted(GRIEGAS)))),
    ("escritura", "TrueType simbólica", _clase("tt_simbolica", "serif", "sans_i", "hebreo", alf="latin", que="ABDEGHKMNPQRSTabdefghknpqrstאבדהוחטלמ")),
    ("escritura", "TrueType con la tabla de Mac", _clase("tt_mac", "sans_b", "serif_i", "sans", que="palabras", alf="griego")),
    ("escritura", "TrueType con letras compuestas", _clase("compuestos", "sans", "serif_b", alf="vietnam")),
    ("escritura", "TrueType con CIDs cambiados", _operador(*[(c, x, dict(clase="cid2_mapa", forma=f)) for c, x, f in (("japones", 34, "tf"), ("coreano_b", 26, "tm"), ("chino_t_serif", 22, "cm"), ("serif_i", 18, "vuelta"), ("naskh", 18, "glifo"))])),
    ("escritura", "TrueType con lo justo", _operador(*[(c, x, dict(clase="cid2_pelada", forma=f)) for c, x, f in (
        ("serif", 34, "tf"), ("chino_s", 28, "tm"), ("tamil_b", 24, "cm"), ("sans_i", 20, "vuelta"), ("coreano_b", 17, "glifo"))])),
    ("escritura", "CMap propio de uno y dos bytes", _operador(*[(c, x, dict(clase="cmap", forma=f)) for c, x, f in (
        ("japones", 32, "tf"), ("chino_s_serif", 26, "tm"), ("sans", 22, "cm"), ("coreano", 20, "vuelta"), ("serif_b", 16, "glifo"), ("naskh", 18, "tf"))])),
    ("escritura", "CFF con CIDs", _operador(*[(c, x, dict(clase="cid0", forma=f)) for c, x, f in (
        ("chino_s_serif", 34, "tf"), ("sans_bi", 28, "tm"), ("telugu", 24, "cm"), ("serif_i", 20, "vuelta"), ("japones_b", 17, "glifo"), ("arabe", 16, "diminuta"))])),
    ("escritura", "CFF con nombres usada con CIDs", _operador(*[(c, x, dict(clase="cid0_nombres", forma=f)) for c, x, f in (
        ("serif", 34, "tf"), ("chino_t", 28, "tm"), ("armenio_serif", 24, "cm"), ("sans_i", 20, "vuelta"), ("coreano_serif", 18, "glifo"))])),
    ("escritura", "CFF con subrutinas y pistas", _operador(*[(c, x, dict(clase="subrutinas", forma=f)) for c, x, f in (
        ("japones_serif", 34, "tf"), ("serif_bi", 28, "tm"), ("bengali", 24, "cm"), ("chino_t_b", 20, "vuelta"), ("sans", 17, "glifo"))])),
    ("escritura", "OpenType", _operador(*[(c, x, dict(clase="otf", forma=f)) for c, x, f in (
        ("japones", 34, "tf"), ("serif", 28, "tm"), ("jemer", 24, "cm"), ("coreano_serif_b", 20, "vuelta"), ("sans_bi", 17, "glifo"))])),
    ("escritura", "OpenType con CIDs cambiados", _operador(*[(c, x, dict(clase="otf_mapa", forma=f)) for c, x, f in (
        ("chino_s_serif", 34, "tf"), ("sans_b", 28, "tm"), ("naskh_b", 26, "cm"), ("japones_b", 20, "vuelta"), ("serif_i", 17, "glifo"))])),
    ("escritura", "Type 1C con nombres", _clase("tipo1c", "serif", "sans_b", "serif_bi")),
    ("escritura", "Type 1C con su codificación", _operador(*[(c, x, dict(clase="tipo1c_propia", forma=f, alfabeto=a)) for c, x, f, a in (("sans", 34, "tf", "cirilico"), ("serif_i", 28, "tm", "griego"), ("georgiano", 24, "cm", None), ("serif_b", 20, "vuelta", "latin"), ("etiope", 17, "glifo", None))])),
    ("escritura", "Type 1", _clase("tipo1", "serif", "sans_i", "serif_b")),
    ("escritura", "Type 1 con nombres", _clase("tipo1_nombres", "sans_b", "serif_i", "sans", alf="cirilico")),
    ("escritura", "Type 3", _operador(*[(c, x, dict(clase="tipo3", forma=f, alfabeto=a)) for c, x, f, a in (
        ("serif", 34, "tf", "latin"), ("sans_b", 28, "tm", "cirilico"), ("hebreo_serif", 24, "cm", "hebreo"), ("serif_i", 20, "vuelta", "griego"), ("sans", 16, "glifo", "latin"))])),
    ("escritura", "letras separadas y apretadas", _operador(
        ("sans", 28, dict(tc=4.0, clase="tipo1c")), ("serif", 28, dict(tc=-1.2, clase="cid2")), ("sans_b", 24, dict(tw=14.0, clase="tt_winansi", que=WIN)), ("serif_i", 20, dict(tc=2.5, tw=9.0, clase="tipo1")),
        ("japones", 24, dict(tc=6.0, clase="cid0")), ("naskh", 28, dict(clase="cid2", forma="tm")), ("sans", 16, dict(tc=1.5, tw=-1.5, clase="tt_simbolica")))),
    ("escritura", "letras estiradas y encogidas", _operador(
        ("sans", 28, dict(tz=1.5, clase="tipo1c")), ("serif", 32, dict(tz=0.6, clase="cid2")), ("chino_s", 26, dict(tz=0.7, clase="cid0")), ("sans_b", 20, dict(tz=2.0, tc=2.0, clase="tipo1")),
        ("serif_i", 24, dict(tz=0.8, tc=1.0, tw=6.0, clase="tt_simbolica")), ("arabe", 24, dict(tz=1.3)))),
    ("escritura", "texto subido y bajado", _operador(
        ("sans", 28, dict(sube=0.4, clase="cid2")), ("serif", 24, dict(sube=-0.5, clase="tipo1c")), ("japones_serif", 26, dict(sube=0.3, clase="cid0", forma="tm")), ("hebreo", 28, dict(alfabeto="niqqud", sube=0.2)),
        ("serif_b", 16, dict(sube=1.0, clase="tipo1", forma="cm")))),
    ("escritura", "la cursiva que inventa Word", _operador(*[(c, x, dict(mat=(1, 0, round(math.tan(math.radians(g)), 4), 1), clase=v)) for c, x, g, v in (
        ("sans", 32, 12, "cid2"), ("chino_s", 28, 15, "cid0"), ("serif_b", 24, 20, "tipo1c"), ("coreano", 22, 12, "cid0"), ("arabe", 26, -12, "cid2"), ("sans", 16, 12, "tipo1"))])),
    ("escritura", "la negrita que inventa Word", _operador(*[(c, x, dict(modo=2, grosor=0.026, clase=v, trampa_gorda=True)) for c, x, v in (
        ("chino_t", 24, "cid0"), ("japones", 20, "cid2"), ("sans", 20, "tipo1c"), ("coreano_serif", 18, "cid0"), ("chino_s", 16, "cid0"), ("serif", 16, "cid2"), ("chino_s_serif", 15, "cid0"), ("japones", 14, "cid0"))])),
    ("escritura", "solo el borde", _operador(*[(c, x, dict(modo=1, grosor=0.034 if c[0] == "c" else 0.05, clase=v)) for c, x, v in (
        ("sans_b", 56, "cid2"), ("serif_b", 50, "tipo1c"), ("chino_s", 64, "cid0"), ("hebreo_b", 50, "tipo1"), ("serif_bi", 44, "cid0"))])),
    ("escritura", "la letra como recorte", _operador(*[(c, x, dict(modo=7, clase=v)) for c, x, v in (
        ("sans_negra", 44, "cid2"), ("japones_b", 34, "cid0"), ("serif", 28, "tipo1c"), ("naskh_b", 30, "cid2"), ("sans", 18, "tipo1"), ("devanagari", 24, "cid0"))])),
    ("escritura", "renglones inclinados", _operador(*[(c, x, dict(mat=_gira(g), parte=0.9, clase=v)) for c, x, g, v in (
        ("sans", 26, 7, "cid2"), ("chino_t", 24, 7, "cid0"), ("serif_i", 20, 7, "tipo1c"), ("arabe", 22, 7, "cid2"), ("serif_b", 16, -7, "tipo1"), ("sans", 13, -7, "cid0"))])),
    ("escritura", "del revés y en espejo", _operador(
        ("sans", 28, dict(mat=(-1, 0, 0, -1))), ("serif", 26, dict(mat=(-1, 0, 0, 1), clase="tipo1c")), ("japones", 26, dict(mat=(1, 0, 0, -1), clase="cid0")),
        ("serif_i", 20, dict(mat=(-1, 0, 0, -1), clase="tipo1")), ("sans_b", 16, dict(mat=(-1, 0, 0, 1), clase="cid2")), ("coreano", 18, dict(mat=(1, 0, 0, -1), clase="cid0")))),
    ("sin incrustar", "Helvetica", _estandar(("Helvetica", "sans"), ("Helvetica-Bold", "sans_b"), ("Helvetica-Oblique", "sans_i"), ("Helvetica-BoldOblique", "sans_bi"))),
    ("sin incrustar", "Times", _estandar(("Times-Roman", "serif"), ("Times-Bold", "serif_b"), ("Times-Italic", "serif_i"), ("Times-BoldItalic", "serif_bi"))),
    ("sin incrustar", "Courier", _estandar(("Courier", "mono"), ("Courier-Bold", "mono_b"), ("Courier-Oblique", "mono"), ("Courier-BoldOblique", "mono_b"))),
    ("sin incrustar", "Symbol", _estandar(("Symbol", "serif"), juego="".join(GRIEGAS_EST))),
    ("menuda", "latín", _menuda("latin", "sans", "serif", "sans_b", "serif_i")),
    ("menuda", "cirílico", _menuda("cirilico", "serif", "sans", "sans_b", "serif_b")),
    ("menuda", "árabe y hebreo", lambda p, k: (_menuda("arabe", "naskh", "arabe", px=(14, 12, 10))(p, k), _menuda("hebreo", "hebreo", "hebreo_serif", px=(11, 9, 8))(p, k))),
    ("menuda", "chino", _menuda("chino_s", "chino_s", "chino_s_serif", "chino_s_b", px=(14, 13, 12, 11, 10))),
    ("menuda", "japonés", _menuda("japones", "japones", "japones_serif", "japones_b", px=(14, 13, 12, 11, 10))),
    ("menuda", "coreano e indias", lambda p, k: (_menuda("coreano", "coreano", "coreano_serif", px=(14, 12, 10))(p, k), _menuda("devanagari", "devanagari", "devanagari_b", px=(14, 12, 10))(p, k))),
]
PAGINAS = len(PLAN)
# Las de letra clara sobre fondo oscuro. Siempre las mismas, y sin caracteres de muchos trazos: hay motores maduros que ahí engordan la letra.
CLARAS = {"latín", "hebreo", "telugu", "etíope", "armenio", "signos", "cirílicas", "griegas", "Type 1C con nombres", "Type 3", "TrueType con WinAnsi"}
ENVOLTORIOS = ("normal", "stream", "partido", "heredada", "girada", "caja")


def pagina(semilla, i):
    """(el PDF, el dibujo y las letras) de la página i."""
    p = (PaginaEstandar if PLAN[i][0] == "sin incrustar" else Pagina)(semilla, i)
    PLAN[i][2](p, i)
    return p.acaba(ENVOLTORIOS[i % len(ENVOLTORIOS)])


def guarda(ruta, d):
    """Las casillas, en un .npz: lo tapado, en bytes, todo seguido."""
    if "estandar" in d:
        np.savez_compressed(ruta, estandar=np.array(json.dumps(d["estandar"])), fondo=np.array(d["fondo"], np.float32))
        return
    b = lambda v: np.concatenate([np.round(x * 255).astype(np.uint8).ravel() for x in v]) if v else np.zeros(0, np.uint8)
    np.savez_compressed(ruta, cajas=np.array(d["cajas"], np.int32), linea=np.array(d["linea"], np.int32), capas=b(d["capas"]),
                        malas=b([x for m in d["malas"] for x in m]), cuantas=np.array([len(m) for m in d["malas"]], np.int32), clases=np.array([k for m in d["clases"] for k in m], np.int32),
                        tintas=np.array(d["tintas"], np.float32), fondo=np.array(d["fondo"], np.float32), px=np.array(d["px"], np.float32), caras=np.array(d["caras"]))


def _una(a):
    semilla, i, out = a
    pdf, img, d = pagina(semilla, i)
    ruta = os.path.join(out, "p%02d" % i)
    with open(ruta + ".pdf", "wb") as f:
        f.write(pdf)
    img = np.clip(np.round(img * 255), 0, 255).astype(np.uint8)
    with open(ruta + ".ppm", "wb") as f:
        f.write(b"P6\n%d %d\n255\n" % (img.shape[1], img.shape[0]) + img.tobytes())
    guarda(ruta + ".npz", d)
    return len(pdf), len(d["cajas"])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--semilla", type=int, help="por defecto, al azar")
    ap.add_argument("--out", default=SALIDA)
    ap.add_argument("--paginas", type=int, nargs="+", help="solo esas")
    a = ap.parse_args()
    semilla = random.SystemRandom().randrange(10 ** 8, 10 ** 9) if a.semilla is None else a.semilla
    os.makedirs(a.out, exist_ok=True)
    cuales = a.paginas or range(PAGINAS)
    with ProcessPoolExecutor(max(1, (os.cpu_count() or 2) - 2)) as ex:
        res = list(ex.map(_una, [(semilla, i, a.out) for i in cuales]))
    with open(os.path.join(a.out, "indice.json"), "w") as f:
        json.dump({"semilla": semilla, "lado": lado(semilla), "paginas": [{"n": i, "seccion": PLAN[i][0], "que": PLAN[i][1], "letras": x[1]} for i, x in zip(cuales, res)]},
                  f, ensure_ascii=False, indent=1)
    print("%d páginas de texto en %s (%.1f MB), %d letras, semilla %d, a %d px" % (len(res), os.path.relpath(a.out, RAIZ), sum(x[0] for x in res) / 2 ** 20, sum(x[1] for x in res), semilla, lado(semilla)))


if __name__ == "__main__":
    main()
