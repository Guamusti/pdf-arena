"""La segunda tanda de las pruebas de texto (letras.py): la letra vestida (subrayada, resaltada, de colores, translúcida, de máscara...), la escrita con
truco (del revés, en círculo, a trozos, con otra letra escondida al lado) y la de fuentes retorcidas.

Aquí el fondo y el color cambian dentro de una misma letra, así que la respuesta no es lo tapado, sino el dibujo: `PaginaFoto` pinta cada tira de la
página con numpy, a varias muestras por píxel, y la vuelve a pintar sin las letras y con cada fallo típico (`males`)."""
import math

import numpy as np

import corrientes
from corrientes import nums, por, red
from letras_base import Fuente, L, MARGEN, Pagina, cadena, letra
from tipos_letra import cara, indice


def N(*v):
    """Números para el PDF, sin perder los pequeños."""
    return " ".join(corrientes.num(x) if abs(x) >= 1 or x == 0 else f"{x:.6f}".rstrip("0").rstrip(".") for x in v)


def caja_(x0, y0, x1, y1):
    return [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def giro_(g):
    g = math.radians(g)
    return (math.cos(g), math.sin(g), -math.sin(g), math.cos(g), 0, 0)


class Renglon:
    """Unas letras seguidas: la cara, los glifos y dónde cae cada una, en píxeles desde el principio de la línea base (hacia arriba)."""

    def __init__(self, c, ls, pos, px, ancho):
        self.c, self.ls, self.pos, self.px, self.s, self.ancho = c, ls, pos, px, px / c.upem, ancho
        v = np.concatenate([q[:, 1] * self.s + p[1] for l, p in zip(ls, pos) if l.g >= 0 for q in c.polis(l.g)] or [np.zeros(1)])
        self.sube, self.baja = float(v.max()), float(-v.min())

    def matriz(self, j, M=(1, 0, 0, 1, 0, 0)):
        """De las unidades de la fuente a la tira."""
        return por((self.s, 0, 0, self.s, *self.pos[j]), M)

    def contornos(self, j, M=(1, 0, 0, 1, 0, 0), c=None, g=None):
        a, b, cc, d, e, f = self.matriz(j, M)
        return [np.stack([a * p[:, 0] + cc * p[:, 1] + e, b * p[:, 0] + d * p[:, 1] + f], 1) for p in (c or self.c).polis(self.ls[j].g if g is None else g)]

    def visibles(self):
        return [j for j, l in enumerate(self.ls) if l.g >= 0 and self.c.polis(l.g)]


class Lapiz:
    """Una tira de la página, a `n` muestras por píxel. Las coordenadas, en píxeles, hacia arriba desde su esquina de abajo."""

    def __init__(self, w, h, n, fondo, sin=False):
        self.w, self.h, self.n, self.sin = w, h, n, sin
        self.l = corrientes.Lienzo(w * n, h * n, fondo)

    def zona(self, polis, par=False):
        return corrientes.zona([(np.asarray(p, float) * (1, -1) + (0, self.h)) * self.n for p in polis], self.w * self.n, self.h * self.n, par)

    def tapa(self, *listas):
        """Una máscara de toda la tira: la unión de varias formas."""
        t = np.zeros((self.h * self.n, self.w * self.n), np.float32)
        for polis in listas:
            f, k, m = self.zona(polis)
            v = t[f:f + m.shape[0], k:k + m.shape[1]]
            np.maximum(v, m, out=v)
        return t

    def color(self, f):
        """Un color que depende del sitio: `f(x, y)`, en píxeles de la tira, da rgb."""
        return lambda x, y: (np.asarray(f(x / self.n, self.h - y / self.n), np.float32), np.float32(1))

    def pinta(self, polis, color, alfa=1.0, modo="Normal", recorte=None):
        self.l.pinta(self.zona(polis), self.color(color) if callable(color) else color, alfa, modo, recorte)

    def letra(self, polis, color, alfa=1.0, modo="Normal", recorte=None):
        if not self.sin and len(polis):
            self.pinta(polis, color, alfa, modo, recorte)

    def mascara(self, t, color, alfa=1.0, modo="Normal"):
        self.l.pinta((0, 0, t), self.color(color) if callable(color) else color, alfa, modo)

    def img(self):
        return self.l.p.reshape(self.h, self.n, self.w, self.n, 3).mean((1, 3))


class PaginaFoto(Pagina):
    def __init__(self, semilla, i, claro=False):
        super().__init__(semilla, i, claro)
        self.tiras = []

    # -- qué se escribe
    def compone(self, nombre, px, que="palabras", alfabeto=None, parte=1.0, tc=0.0, tw=0.0, largo=None, cuantas=None, espacio=None):
        r, c = self.r, cara(nombre)
        px = round(px * r.uniform(0.95, 1.05), 2)
        alfabeto = alfabeto or next(iter(c.palabras))
        s, hueco = px / c.upem, -round(c.upem * r.uniform(0.24, 0.3))
        if espacio:                             # los trozos que comparten fuente, el mismo: en una sencilla el espacio solo tiene un ancho
            hueco = -round(c.upem * espacio)
        largo = largo or (self.ancho - 2 * MARGEN - 4) * parte
        una, ls = self.unidades(c, que, alfabeto), []
        suma = lambda v: sum(l.av * s + tc + (tw if l.g < 0 else 0) for l in v)
        for _ in range(400):
            u = una()
            v = ls + ([L(hueco, -hueco)] if ls else []) + u
            if suma(v) > largo:
                if ls:
                    break
                continue
            ls = v
            if cuantas and len(ls) >= cuantas:
                break
        pos, x = [], 0.0
        for l in ls:
            pos.append((x + l.dx * s, l.dy * s))
            x += l.av * s + tc + (tw if l.g < 0 else 0)
        return Renglon(c, ls, pos, px, x)

    def fuente(self, R, clase="cid2", ls=None, **kw):
        return Fuente(self.e, R.c.nombre, ls or R.ls, clase, **kw)

    def muestra(self, f, R, js=None, tc=0.0, cuerpo=None, x=0.0):
        """Los operadores que enseñan esas letras, con el cuerpo en píxeles y la matriz puesta al principio de la línea."""
        cuerpo = cuerpo or R.px
        out, arr, junto, alza = [], [], b"", 0.0
        literal = self.r.random() < 0.5

        def suelta():
            nonlocal arr, junto
            if junto:
                arr.append(cadena(junto, literal))
                junto = b""
            if arr:
                out.append(arr[0] + " Tj" if len(arr) == 1 and arr[0][0] in "(<" else "[" + "".join(arr) + "] TJ")
                arr = []
        for j in range(len(R.ls)) if js is None else js:
            l, (px_, py_) = R.ls[j], R.pos[j]
            if abs(py_ - alza) > 1e-6:
                suelta()
                alza = py_
                out.append(N(alza) + " Ts")
            if abs(px_ - x) > 0.0004 * abs(cuerpo):
                if junto:
                    arr.append(cadena(junto, literal))
                    junto = b""
                arr.append(" " + corrientes.num((x - px_) / cuerpo * 1000) + " ")
                x = px_
            junto += f.cod(l.g)
            x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s * cuerpo / R.px + tc
        suelta()
        return " ".join(out)

    # -- las tiras
    def tira(self, alto, celdas, pinta, ops, males=(), fino=False, tolera=1.0, tono=1.0):
        """Una franja a lo ancho de la página. `celdas`: los polígonos de cada letra que se juzga (o (polígonos, además), con lo que tiene que caber en
        su casilla). `tolera`: cuánto más de lo normal se perdona en un trozo pequeño; `tono`, en el color. `pinta(lapiz, mal)`: la dibuja, bien o con el fallo que se diga. `ops(B)`: sus operadores; `B`, de la tira a los puntos."""
        alto = math.ceil(alto)
        self.tiras.append(dict(y=round(self.y), alto=alto, celdas=celdas, pinta=pinta, ops=ops, males=males, tolera=tolera, tono=tono))
        self.y = round(self.y) + alto + 3

    def acaba(self, env):
        r, e = self.r, self.e
        self.alto = min(self.ancho, math.ceil(self.y + MARGEN - 3))
        assert self.y <= self.ancho + 3, "la página %d no cabe: %.0f" % (self.i, self.y)
        k, giro = r.choice([0.75, 0.8, 1.0, 1.25]), 90 if env == "girada" else 0
        W, H = self.ancho * k, self.alto * k
        x0, y0 = (red(r.uniform(-200, 200)), red(r.uniform(-200, 200))) if env == "caja" else (0, 0)
        wp, hp = (H, W) if giro else (W, H)
        D = (0, k, -k, 0, x0 + H, y0) if giro else (k, 0, 0, k, x0, y0)
        e.ops.append(f"{e.pon_color(self.fondo)} {nums(x0 - 5, y0 - 5, wp + 10, hp + 10)} re f")
        for t in self.tiras:
            B = por((1, 0, 0, 1, 0, self.alto - t["y"] - t["alto"]), D)
            e.ops.append(f"q {N(*B)} cm {t['ops'](B)} Q")
        pdf = corrientes.escribir(e, env, (x0, y0, x0 + wp, y0 + hp), giro)
        return pdf, *self.respuesta()

    def respuesta(self):
        w, h = self.ancho, self.alto
        img = np.ones((h, w, 3), np.float32) * self.fondo
        cajas, tira, fotos, sin, mascaras, males, clases, contraste, holgura, tono = [], [], [], [], [], [], [], [], [], []
        for n, t in enumerate(self.tiras):
            y, a = t["y"], t["alto"]
            m = 8 if a * w < 160000 else 5

            def hace(mal=None, sin=False):
                q = Lapiz(w, a, m, self.fondo, sin)
                t["pinta"](q, mal)
                return q.img()
            bien, nada = hace(), hace(sin=True)
            malas = [hace(x) for x in t["males"]]
            a1 = min(a, h - y)
            img[y:y + a1] = bien[:a1]
            for polis in t["celdas"]:
                polis, ademas = polis if isinstance(polis, tuple) else (polis, [])
                v = np.concatenate([np.asarray(p, float) for p in [*polis, *ademas]])
                k0, k1 = max(0, math.floor(v[:, 0].min()) - 2), min(w, math.ceil(v[:, 0].max()) + 2)
                f0, f1 = max(0, math.floor(a - v[:, 1].max()) - 2), min(a, math.ceil(a - v[:, 1].min()) + 2)
                if k1 - k0 < 5 or f1 - f0 < 5:
                    continue
                f, k, z = self.cobertura([np.asarray(p, float) * (1, -1) + (0, a) for p in polis], w, a)
                tapado = np.zeros((a, w), np.float32)
                tapado[f:f + z.shape[0], k:k + z.shape[1]] = z
                s = (slice(f0, f1), slice(k0, k1))
                tapado, A, S = tapado[s], bien[s], nada[s]
                if tapado.sum() < 1.5:
                    continue
                c = float((np.abs(A - S).max(2) * tapado).sum() / (tapado ** 2).sum())
                if c < 0.12:                    # una letra que no se tiene que ver: la medida, la del fallo que la enseña
                    c = max([float((np.abs(b[s] - S).max(2) * tapado).sum() / (tapado ** 2).sum()) for b in malas] + [0])
                    assert c > 0.2, "una letra que no se nota (página %d)" % self.i
                    c = -c
                cajas.append((y + f0, k0, y + f1, k1))
                tira.append(n)
                contraste.append(c)
                holgura.append(t["tolera"])
                tono.append(t["tono"])
                fotos.append(A)
                sin.append(S)
                mascaras.append(tapado)
                clases.append(len(malas))
                males.append([b[s] for b in malas])
        return img, dict(foto=1, cajas=cajas, linea=tira, capas=fotos, sin=sin, mascaras=mascaras, malas=males, contraste=contraste, holgura=holgura, tono=tono, fondo=self.fondo,
                         males=[list(t["males"]) for t in self.tiras])

    # -- lo que se repite
    def baja(self, R, aire=4):
        """(alto de la tira, dónde va la línea base) para un renglón con ese aire alrededor."""
        return R.sube + R.baja + 2 * aire + 1, R.baja + aire + self.r.random()

    def x0(self, R):
        return MARGEN + self.r.random()


def pagina_(f):
    f.clase = PaginaFoto
    return f


def _bt(p, f, R, M, extra="", **kw):
    return f"BT {extra} {f.res} {N(R.px)} Tf {N(*M)} Tm {p.muestra(f, R, **kw)} ET"


# --- vestidas -------------------------------------------------------------------------------------------------------

VESTIDAS = (("sans", 34, "latin", "cid2"), ("serif_i", 28, "cirilico", "tipo1c"), ("chino_s", 28, None, "cid0"), ("naskh_b", 28, None, "cid2"), ("serif_b", 22, "griego", "tipo1"),
            ("coreano", 22, None, "cid0"), ("sans_b", 19, "latin", "tt_simbolica"), ("devanagari", 20, None, "cid2"), ("serif", 16, "vietnam", "cid2"), ("japones", 17, None, "cid0"))


def lineas(p, k, cuales=VESTIDAS, aire=4, **kw):
    """(índice, renglón, fuente, alto, x, y) de cada línea de siempre."""
    for j, (nombre, px, alf, clase) in enumerate(cuales):
        R = p.compone(nombre, px, alfabeto=alf, **kw)
        alto, y = p.baja(R, aire if not callable(aire) else aire(R))
        yield j, R, p.fuente(R, clase), alto, p.x0(R), y


@pagina_
def subrayado(p, k):
    e, r = p.e, p.r
    for j, R, f, alto, x, y in lineas(p, k, aire=lambda R: 0.2 * R.px + 3):
        M, tinta, raya = (1, 0, 0, 1, x, y), p.tinta(), p.tinta()
        g, x1 = max(2, round(0.07 * R.px)), x + R.ancho       # en píxeles enteros: hay quien ajusta las rayas a la rejilla
        abajo, medio, arriba = y - 0.16 * R.px, y + 0.3 * R.px, y + 0.92 * R.px
        donde = ((abajo,), (medio,), (abajo, abajo - 2 * g), (arriba,), (abajo, medio))[j % 5]
        if j == 6:                              # la de la falta de ortografía
            n, paso = int(R.ancho / (0.16 * R.px)), 0.16 * R.px
            pts = [(x + i * paso, abajo + (0.07 * R.px if i % 2 else -0.07 * R.px)) for i in range(n + 1)]
            rayas = corrientes.contorno_trazo(pts, g, 1, 1)
            o = f"{e.pon_color(raya, True)} 1 J 1 j {N(g)} w {N(*pts[0])} m " + " ".join(N(*q) + " l" for q in pts[1:]) + " S"
            rayas = [[q] for q in rayas]
        elif j % 2:
            rayas = [[caja_(x, v - g / 2, x1, v + g / 2)] for v in donde]
            o = f"{e.pon_color(raya, True)} {N(g)} w " + " ".join(f"{N(x, v)} m {N(x1, v)} l S" for v in donde)
        else:
            rayas = [[caja_(x, v - g / 2, x1, v + g / 2)] for v in donde]
            o = f"{e.pon_color(raya)} " + " ".join(f"{N(x, v - g / 2, x1 - x, g)} re" for v in donde) + " f"
        js, detras = R.visibles(), j % 3 == 0
        cel = []
        for i in js:
            q = R.contornos(i, M)
            t = np.concatenate(q)
            cel.append((q, [caja_(t[:, 0].min(), min(donde) - g, t[:, 0].max(), max(donde) + g)]))

        def pinta(q, mal, R=R, M=M, tinta=tinta, raya=raya, rayas=rayas, js=js, detras=detras):
            ry = lambda: None if mal == "sin raya" else q.mascara(q.tapa(*rayas), raya)
            if detras:
                ry()
            for i in js:
                q.letra(R.contornos(i, M), tinta)
            if not detras:
                ry()
        t = f"{e.pon_color(tinta)} {_bt(p, f, R, M)}"
        p.tira(alto, cel, pinta, lambda B, t=t, o=o, d=detras: o + " " + t if d else t + " " + o, ["sin raya"])


@pagina_
def resaltado(p, k):
    e, r = p.e, p.r
    for j, R, f, alto, x, y in lineas(p, k, VESTIDAS[:9], aire=5):
        M, js = (1, 0, 0, 1, x, y), R.visibles()
        tinta = tuple(red(v * 0.35) for v in p.tinta()) if j % 5 != 4 else p.tinta()
        # lo que se marca, del primer cuarto al último, y a veces acaba en mitad de una letra
        a, b = x + R.ancho * r.uniform(0.1, 0.25), x + R.ancho * r.uniform(0.7, 0.9)
        marca = [caja_(a, 1.5, b, alto - 1.5)]
        amarillo, azul = r.choice([(1, 0.95, 0.2), (0.6, 1, 0.4), (1, 0.7, 0.85)]), (0.1, 0.35, 0.9)
        modo = j % 5        # rotulador encima, selección translúcida encima, fondo debajo, vídeo inverso, y letra en blanco sobre lo seleccionado
        re_ = f"{N(a, 1.5, b - a, alto - 3)} re f"
        tx = f"{e.pon_color(tinta)} {_bt(p, f, R, M)}"
        gs = lambda d: e.recurso("/ExtGState", f"<< /Type /ExtGState {d} >>")
        if modo == 0:
            o = f"{tx} q {gs('/BM /Multiply')} gs {e.pon_color(amarillo)} {re_} Q"
        elif modo == 1:
            o = f"{tx} q {gs('/ca 0.4')} gs {e.pon_color(azul)} {re_} Q"
        elif modo == 2:
            o = f"{e.pon_color(amarillo)} {re_} {tx}"
        elif modo == 3:
            o = f"{tx} q {gs('/BM /Difference')} gs 1 1 1 rg {re_} Q"
        else:
            o = (f"{e.pon_color(azul)} {re_} {tx} q {N(a, 1.5, b - a, alto - 3)} re W n 1 1 1 rg {_bt(p, f, R, M)} Q")

        def pinta(q, mal, R=R, M=M, modo=modo, marca=marca, tinta=tinta, js=js, amarillo=amarillo, azul=azul):
            color = amarillo if modo in (0, 2) else azul if modo != 3 else (1, 1, 1)
            if modo in (2, 4) and mal != "sin marca":
                q.pinta(marca, color)
            for i in js:
                q.letra(R.contornos(i, M), tinta)
            if modo == 4:
                t = q.tapa(marca)
                for i in js:
                    q.letra(R.contornos(i, M), (1, 1, 1), recorte=t)
            if mal == "marca opaca" and modo != 2:
                q.pinta(marca, color)
            elif mal != "sin marca" and modo in (0, 1, 3):
                q.pinta(marca, color, 0.4 if modo == 1 else 1.0, ("Multiply", "Normal", "", "Difference")[modo])
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["sin marca", "marca opaca"])


@pagina_
def colores(p, k):
    e, r = p.e, p.r
    for j, R, f, alto, x, y in lineas(p, k):
        M, js = (1, 0, 0, 1, x, y), R.visibles()
        tintas = {i: p.tinta() for i in js}
        o, antes = ["BT", f"{f.res} {N(R.px)} Tf {N(*M)} Tm"], 0.0
        for i in range(len(R.ls)):              # cada letra, su color y su TJ, todo en el mismo objeto de texto
            if i in tintas:
                o.append(e.pon_color(tintas[i]))
            o.append(p.muestra(f, R, [i], x=antes) + (" 0 Ts" if R.pos[i][1] else ""))
            antes = R.pos[i][0] + (R.c.av[R.ls[i].g] if R.ls[i].g >= 0 else -R.ls[i].g) * R.s

        def pinta(q, mal, R=R, M=M, tintas=tintas, js=js):
            for i in js:
                q.letra(R.contornos(i, M), tintas[js[0]] if mal else tintas[i])
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=" ".join(o) + " ET": o, ["un solo color"])


@pagina_
def degradado(p, k):
    e, r = p.e, p.r
    for j, R, f, alto, x, y in lineas(p, k, [(a, b * 1.25, c, d) for a, b, c, d in VESTIDAS[:8]]):
        M, js = (1, 0, 0, 1, x, y), R.visibles()
        c0, c1 = p.tinta(), p.tinta()
        while sum(abs(a - b) for a, b in zip(c0, c1)) < 1.0:
            c1 = p.tinta()
        mitad = tuple((a + b) / 2 for a, b in zip(c0, c1))
        fn = f"/Function << /FunctionType 2 /Domain [0 1] /C0 [{nums(*c0)}] /C1 [{nums(*c1)}] /N 1 >>"
        A, B_ = np.array(c0), np.array(c1)
        if j % 3 == 0:                          # a lo largo del renglón
            xa, xb = red(x), red(x + R.ancho)
            sh = f"/ShadingType 2 /Coords [{N(xa, 0, xb, 0)}]"
            t = lambda X, Y, xa=xa, xb=xb: np.clip((X - xa) / (xb - xa), 0, 1)
        elif j % 3 == 1:                        # de arriba abajo de cada letra
            xa, xb = red(y - R.baja), red(y + R.sube)
            sh = f"/ShadingType 2 /Coords [{N(0, xa, 0, xb)}]"
            t = lambda X, Y, xa=xa, xb=xb: np.clip((Y - xa) / (xb - xa), 0, 1)
        else:                                   # un círculo desde el centro
            xa, xb, rr = red(x + R.ancho / 2), red(y), red(R.ancho * 0.5)
            sh = f"/ShadingType 3 /Coords [{N(xa, xb, 0, xa, xb, rr)}]"
            t = lambda X, Y, xa=xa, xb=xb, rr=rr: np.clip(np.hypot(X - xa, Y - xb) / rr, 0, 1)
        borde = j in (3, 6)

        def ops(B, sh=sh, fn=fn, f=f, R=R, M=M):
            n = e.recurso("/Pattern", f"<< /Type /Pattern /PatternType 2 /Matrix [{N(*B)}] /Shading << {sh} /ColorSpace /DeviceRGB /Extend [true true] {fn} >> >>")
            return f"/Pattern cs {n} scn {_bt(p, f, R, M)}"

        def pinta(q, mal, R=R, M=M, js=js, t=t, A=A, B_=B_, mitad=mitad):
            col = mitad if mal == "liso" else (lambda X, Y: A + (B_ - A) * (1 - t(X, Y) if mal == "al revés" else t(X, Y))[..., None])
            for i in js:
                q.letra(R.contornos(i, M), col)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, ops, ["liso", "al revés"])


def _borde(polis, g):
    return [q for t in polis for q in corrientes.contorno_trazo(list(t), g, 0, 1, cerrado=True)]


@pagina_
def dos_colores(p, k):
    """Relleno de un color y borde de otro."""
    e = p.e
    for j, R, f, alto, x, y in lineas(p, k, (("sans_b", 62, "latin", "cid2"), ("serif_b", 54, "cirilico", "tipo1c"), ("japones_b", 56, None, "cid0"), ("hebreo_b", 50, None, "cid2"), ("sans_negra", 44, "griego", "tipo1"),
                                               ("coreano_b", 48, None, "cid0"), ("sans_b", 36, "latin", "tt_simbolica")), aire=5):
        M, js, g = (1, 0, 0, 1, x, y), R.visibles(), red(max(2.0, 0.05 * R.px))
        a, b = p.tinta(), tuple(red(v) for v in p.r.choice([(0.95, 0.55, 0.1), (0.2, 0.75, 0.3), (0.95, 0.45, 0.7), (0.3, 0.65, 0.95)]))
        o = f"{e.pon_color(a)} {e.pon_color(b, True)} 1 j {N(g)} w {_bt(p, f, R, M, '2 Tr')}"

        def pinta(q, mal, R=R, M=M, js=js, a=a, b=b, g=g):
            for i in js:
                c = R.contornos(i, M)
                if mal != "solo el borde":
                    q.letra(c, a)
                if mal != "solo el relleno":
                    q.letra(_borde(c, g), a if mal == "de un color" else b)
        p.tira(alto, [(c, [np.concatenate(c) + (g, g), np.concatenate(c) - (g, g)]) for c in (R.contornos(i, M) for i in js)], pinta, lambda B, o=o: o, ["solo el relleno", "solo el borde", "de un color"])


@pagina_
def sombra(p, k):
    """La sombra, y la negrita a golpes: la misma letra dos o tres veces, casi en el mismo sitio."""
    e = p.e
    for j, R, f, alto, x, y in lineas(p, k, aire=6, parte=0.98):
        js, tinta = R.visibles(), p.tinta()
        gris = tuple(red((a + 1.5 * b) / 2.5) for a, b in zip(tinta, p.fondo))
        d = max(1.6, 0.07 * R.px)
        golpes = [((d, -d), gris), ((0, 0), tinta)] if j % 2 == 0 else [((v * 0.045 * R.px, 0), tinta) for v in ((0, 1) if j % 4 == 1 else (0, 0.7, 1.4))]
        o = " ".join(f"{e.pon_color(t)} {_bt(p, f, R, (1, 0, 0, 1, x + a, y + b))}" for (a, b), t in golpes)

        def pinta(q, mal, R=R, js=js, golpes=golpes, x=x, y=y):
            if golpes[0][1] == golpes[1][1]:    # del mismo color: se funden
                q.sin or q.mascara(q.tapa(*(R.contornos(i, (1, 0, 0, 1, x + a, y + b)) for (a, b), _ in (golpes[:1] if mal else golpes) for i in js)), golpes[0][1])
                return
            for (a, b), t in golpes[1:] if mal else golpes:
                for i in js:
                    q.letra(R.contornos(i, (1, 0, 0, 1, x + a, y + b)), t)
        ult = (1, 0, 0, 1, x + golpes[-1][0][0], y + golpes[-1][0][1])
        p.tira(alto, [(R.contornos(i, ult), R.contornos(i, (1, 0, 0, 1, x + golpes[0][0][0], y + golpes[0][0][1]))) for i in js], pinta, lambda B, o=o: o, ["sin repetir"])


def _rayas(p, alto, ancho=None):
    """Un fondo a franjas de dos colores claros: (polígonos, color, operadores)."""
    r, w = p.r, ancho or p.ancho
    c, paso = tuple(red(r.uniform(0.55, 0.8)) if i == r.randrange(3) else red(r.uniform(0.85, 1)) for i in range(3)), r.uniform(26, 40)
    xs = [i * paso for i in range(int(w / paso) + 1)][::2]
    return [caja_(x, 0, min(x + paso, w), alto) for x in xs], c, f"{p.e.pon_color(c)} " + " ".join(f"{N(x, 0, min(paso, w - x), alto)} re" for x in xs) + " f"


@pagina_
def translucidas(p, k):
    """Sobre un fondo a franjas: con alfa de relleno, de trazo, y el renglón entero como grupo."""
    e = p.e
    for j, R, f, alto, x, y in lineas(p, k):
        M, js, al = (1, 0, 0, 1, x, y), R.visibles(), red(p.r.uniform(0.5, 0.65))
        tinta = tuple(red(v * 0.4) for v in p.tinta())
        polis, c, fondo = _rayas(p, math.ceil(alto))
        if j % 3 == 2:                          # como grupo: dentro, opaco
            letras_ = f"{e.pon_color(tinta)} {_bt(p, f, R, M)}"
            gs = e.recurso("/ExtGState", f"<< /ca {al} >>")
            fm = e.flujo(f"/Type /XObject /Subtype /Form /BBox [0 0 {p.ancho} {math.ceil(alto)}] /Group << /S /Transparency /I true >> /Resources << {e.dicc_recursos(e.rec)} >>", letras_)
            o = f"{fondo} {gs} gs {e.recurso('/XObject', '%d 0 R' % fm)} Do"
        else:
            gs = e.recurso("/ExtGState", f"<< /ca {al} /CA 1 >>" if j % 3 == 0 else f"<< /CA 1 /ca {al} /BM /Normal >>")
            o = f"{fondo} {gs} gs {e.pon_color(tinta)} {_bt(p, f, R, M)}"

        def pinta(q, mal, R=R, M=M, js=js, polis=polis, c=c, tinta=tinta, al=al):
            q.mascara(q.tapa(*([z] for z in polis)), c)
            for i in js:
                q.letra(R.contornos(i, M), tinta, 1.0 if mal else al)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["opacas"])


def pisadas(tk):
    @pagina_
    def f_(p, k):
        """Translúcidas y apretadas, que se montan unas en otras. Con /TK true, el objeto de texto se pinta de una vez (ISO 32000-1, 9.3.8); con false, cada
        letra sobre la anterior, y donde se pisan sale más oscuro."""
        e = p.e
        for j, (nombre, px, alf, clase) in enumerate((("sans_b", 52, "latin", "cid2"), ("serif_b", 46, "cirilico", "tipo1c"), ("japones_b", 44, None, "cid0"), ("sans_negra", 38, "griego", "tipo1"),
                                                      ("sans_b", 32, "latin", "tt_simbolica"), ("coreano_b", 34, None, "cid0"), ("serif_negra" if "serif_negra" in indice() else "serif_bi", 30, "latin", "cid2"))):
            R = p.compone(nombre, px, alfabeto=alf, tc=-0.22 * px)
            alto, y = p.baja(R)
            x, f = p.x0(R), p.fuente(R, clase)
            M, js, al = (1, 0, 0, 1, x, y), R.visibles(), 0.5
            tinta = tuple(red(v * 0.3) for v in p.tinta())
            gs = e.recurso("/ExtGState", f"<< /ca {al} /TK {'true' if tk else 'false'} >>")
            o = f"{gs} gs {e.pon_color(tinta)} {_bt(p, f, R, M, N(-0.22 * R.px) + ' Tc', tc=-0.22 * R.px)}"

            def pinta(q, mal, R=R, M=M, js=js, tinta=tinta):
                if q.sin:
                    return
                junta = tk != (mal == "al contrario")
                if mal == "opacas" or junta:
                    q.mascara(q.tapa(*(R.contornos(i, M) for i in js)), tinta, 1.0 if mal == "opacas" else 0.5)
                else:
                    for i in js:
                        q.letra(R.contornos(i, M), tinta, 0.5)
            p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["opacas", "al contrario"], tolera=1.5)
    return f_


@pagina_
def de_mascara(p, k):
    """La letra es la máscara: se ve un degradado a través de ella, o al revés, un agujero en una placa."""
    e = p.e
    for j, R, f, alto, x, y in lineas(p, k, [(a, b * 1.3, c, d) for a, b, c, d in VESTIDAS[:8]]):
        M, js, H = (1, 0, 0, 1, x, y), R.visibles(), math.ceil(alto)
        c0, c1 = p.tinta(), p.tinta()
        modo, w = j % 3, p.ancho                # luminosidad, alfa, y luminosidad con la letra en negro
        dentro = f"{'1 g 0 0 %d %d re f 0 g' % (w, H) if modo == 2 else '1 g'} {_bt(p, f, R, M)}"
        fm = e.flujo(f"/Type /XObject /Subtype /Form /BBox [0 0 {w} {H}] /Group << /S /Transparency /CS /DeviceGray >> /Resources << {e.dicc_recursos(e.rec)} >>", dentro)
        gs = e.recurso("/ExtGState", f"<< /SMask << /Type /Mask /S /{'Alpha' if modo == 1 else 'Luminosity'} /G {fm} 0 R >> >>")
        sh = e.recurso("/Shading", f"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 {w} 0] /Function << /FunctionType 2 /Domain [0 1] /C0 [{nums(*c0)}] /C1 [{nums(*c1)}] /N 1 >> >>")
        o = f"{gs} gs {sh} sh"
        A, B_ = np.array(c0), np.array(c1)

        def pinta(q, mal, R=R, M=M, js=js, A=A, B_=B_, modo=modo):
            col = lambda X, Y: A + (B_ - A) * (X / p.ancho)[..., None]
            if modo == 2 or mal:
                q.pinta([caja_(0, 0, q.w, q.h)], col)
            if modo == 2 and not mal:
                for i in js:
                    q.letra(R.contornos(i, M), p.fondo)
            elif not mal:
                q.sin or q.mascara(q.tapa(*(R.contornos(i, M) for i in js)), col)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["sin máscara"])


@pagina_
def estampada(p, k):
    """Una palabra en la celda de un mosaico, y otra dentro de formularios metidos en formularios, donde el mismo nombre es otra fuente."""
    e, r = p.e, p.r
    for j, (nombre, px, clase) in enumerate((("sans_b", 26, "cid2"), ("japones", 24, "cid0"), ("serif_i", 20, "tipo1c"))):
        while True:
            R = p.compone(nombre, px, "sueltas", largo=px * 6, cuantas=5)
            if len(R.visibles()) >= 3:
                break
        f, tinta = p.fuente(R, clase), p.tinta()
        dx, dy = math.ceil(R.ancho + 8), math.ceil(R.sube + R.baja + 5)
        rec = f"<< /Font << {f.res} {e.rec['/Font'][f.res]} >> >>"
        filas, cols = 3, (p.ancho - 2 * MARGEN) // dx
        x, H = MARGEN, filas * dy + 2
        celda = f"{nums(*tinta)} rg {_bt(p, f, R, (1, 0, 0, 1, 4, R.baja + 2.5))}"

        def ops(B, celda=celda, dx=dx, dy=dy, rec=rec, cols=cols):
            o = e.flujo(f"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 2 /BBox [0 0 {dx} {dy}] /XStep {dx} /YStep {dy} /Matrix [{N(*por((1, 0, 0, 1, MARGEN, 1), B))}] /Resources {rec}", celda)
            return f"/Pattern cs {e.recurso('/Pattern', '%d 0 R' % o)} scn {MARGEN} 1 {cols * dx} {filas * dy} re f"
        sitios = [(1, 0, 0, 1, x + 4 + a * dx, 1 + b * dy + R.baja + 2.5) for a in range(cols) for b in range(filas)]

        def pinta(q, mal, R=R, sitios=sitios, tinta=tinta, x=x, dx=dx, dy=dy):
            for M in sitios[:1] if mal else sitios:
                for i in R.visibles():
                    q.letra(R.contornos(i, M), tinta)
        p.tira(H, [R.contornos(i, M) for M in sitios for i in R.visibles()], pinta, ops, ["una sola vez"])
    for j, (caras_, px) in enumerate(((("serif", "sans_b", "serif_i"), 30), (("chino_s", "chino_s_serif_b", "chino_s"), 26), (("sans", "serif_b", "sans_i"), 20))):
        Rs = [p.compone(c, px, parte=0.3) for c in caras_]
        fs = [p.fuente(R, c) for R, c in zip(Rs, ("cid2", "cid0", "cid2"))]
        alto = max(R.sube + R.baja for R in Rs) + 9
        y, tintas = max(R.baja for R in Rs) + 4, [p.tinta() for _ in Rs]
        xs = [MARGEN + i * (p.ancho - 2 * MARGEN) / 3 for i in range(3)]
        dentro, o = None, None
        for i in (2, 1, 0):                     # cada nivel, a otra escala, y todos llaman /F1 a su fuente
            esc = (1.0, 0.5, 4.0)[i]
            t = f"{e.pon_color(tintas[i], rec=(rc := {}))} BT /F1 {N(Rs[i].px / esc)} Tf {N(1, 0, 0, 1, xs[i] / esc, y / esc)} Tm " + p.muestra(fs[i], Rs[i], cuerpo=Rs[i].px) + " ET"
            rc.setdefault("/Font", {})["/F1"] = e.rec["/Font"][fs[i].res]
            if dentro:
                sig = (1.0, 0.5, 4.0)[i + 1]
                rc["/XObject"] = {"/Dentro": "%d 0 R" % dentro}
                t = f"q {N(sig / esc, 0, 0, sig / esc, 0, 0)} cm /Dentro Do Q " + t
            # los ajustes de TJ van en milésimas del cuerpo: no dependen de la escala
            dentro = e.flujo(f"/Type /XObject /Subtype /Form /BBox [0 0 {N(p.ancho / esc, alto / esc + 9)}] /Resources << {e.dicc_recursos(rc)} >>", t)
        o = e.recurso("/XObject", "%d 0 R" % dentro) + " Do"

        def pinta(q, mal, Rs=Rs, xs=xs, y=y, tintas=tintas):
            for n, (R, x, t) in enumerate(zip(Rs, xs, tintas)):
                for i in R.visibles():
                    g = R.ls[i].g
                    if mal and n:               # con la fuente de fuera: otra letra
                        g = 1 + (g * 7) % (len(R.c.av) - 1)
                    q.letra(R.contornos(i, (1, 0, 0, 1, x, y), g=g), t)
        p.tira(alto, [R.contornos(i, (1, 0, 0, 1, x, y)) for R, x in zip(Rs, xs) for i in R.visibles()], pinta, lambda B, o=o: o, ["con la fuente de otro"])


@pagina_
def recorte_acumulado(p, k):
    """Los modos 4 a 7: varias cadenas en varios sitios del mismo objeto de texto recortan juntas, y lo que se pinta después solo se ve por ellas."""
    e = p.e
    for j, (nombre, px, alf, clase) in enumerate((("sans_negra", 44, "latin", "cid2"), ("japones_b", 38, None, "cid0"), ("serif_b", 40, "cirilico", "tipo1c"), ("arabe_b", 40, None, "cid2"),
                                                  ("sans_b", 32, "griego", "tipo1"), ("coreano_b", 30, None, "cid0"), ("sans_b", 26, "latin", "tt_simbolica"), ("serif_b", 26, "latin", "cid2"))):
        Rs = [p.compone(nombre, px, alfabeto=alf, parte=0.47, espacio=0.27) for _ in range(2)]
        alto = max(R.sube + R.baja for R in Rs) + 9
        y, xs = max(R.baja for R in Rs) + 4, (MARGEN + p.r.random(), p.ancho / 2 + 4)
        junta = Rs[0].ls + Rs[1].ls
        f = Fuente(e, nombre, junta, clase)
        modo, H, w = (7, 4, 7, 5)[j % 4], math.ceil(alto), p.ancho
        tinta, a, b, g = p.oscura(0.2), p.oscura(0.2), p.oscura(0.5), red(0.05 * px)
        paso = 10
        # a un cuarto, a medio píxel...: quien las lleva a la rejilla no pierde por eso (`tolera`). SumatraPDF 3.6 oscurece además esos bordes; eso
        # lo mira `rayas_en_texto`, en Conformidad, y aquí las tintas son oscuras para que no dependa de la semilla
        ys = [v + n % 4 / 4 for n, v in enumerate(range(0, H, paso))]
        tiras_ = [caja_(0, v, w, v + paso / 2) for v in ys]
        o = [f"{e.pon_color(tinta)} {e.pon_color(tinta, True)} 1 j {N(g)} w BT {modo} Tr"]
        for R, x in zip(Rs, xs):
            o.append(f"{f.res} {N(R.px)} Tf {N(1, 0, 0, 1, x, y)} Tm {p.muestra(f, R)}")
        o.append("ET")
        if modo != 4:
            o.append(f"{e.pon_color(a)} 0 0 {w} {H} re f")
        o.append(f"{e.pon_color(b)} " + " ".join(f"{N(0, v, w, paso / 2)} re" for v in ys) + " f")
        cel = [(R, i, (1, 0, 0, 1, x, y)) for R, x in zip(Rs, xs) for i in R.visibles()]

        def pinta(q, mal, cel=cel, modo=modo, tinta=tinta, a=a, b=b, g=g, tiras_=tiras_, Rs=Rs):
            if q.sin:
                return
            t = None if mal == "sin recorte" else q.tapa(*(R.contornos(i, M) for R, i, M in cel if mal != "solo la última" or R is Rs[1]))
            for R, i, M in cel:
                if modo == 4:
                    q.letra(R.contornos(i, M), tinta)
                if modo == 5:
                    q.letra(_borde(R.contornos(i, M), g), tinta)
            if modo != 4:
                q.pinta([caja_(0, 0, q.w, q.h)], a, recorte=t)
            for z in tiras_:
                q.pinta([z], b, recorte=t)
        p.tira(alto, [R.contornos(i, M) for R, i, M in cel], pinta, lambda B, o=" ".join(o): o, ["sin recorte", "solo la última"], tolera=1.6)


@pagina_
def cortadas(p, k):
    """Las celdas de una tabla: lo que no cabe se corta por donde toca, a veces a media letra."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate(VESTIDAS):
        xs = [MARGEN]
        while xs[-1] < p.ancho - MARGEN - 60:
            xs.append(min(p.ancho - MARGEN, xs[-1] + r.uniform(90, 170)))
        Rs = [p.compone(nombre, px, alfabeto=alf, largo=(b - a) * 1.6, espacio=0.27) for a, b in zip(xs, xs[1:])]
        f = Fuente(e, nombre, [l for R in Rs for l in R.ls], clase)
        alto = max(R.sube + R.baja for R in Rs) + 6
        y0 = max(R.baja for R in Rs) + 3
        o, cel, datos = [], [], []
        for a, b, R in zip(xs, xs[1:], Rs):
            x, y, c, t = a - r.uniform(0, 0.4) * px, y0 + r.uniform(-0.3, 0.3) * px, caja_(a + 2, 1, b - 2, alto - 1), p.tinta()
            M = (1, 0, 0, 1, x, y)
            o.append(f"q {N(a + 2, 1, b - a - 4, alto - 2)} re W n {e.pon_color(t)} {_bt(p, f, R, M)} Q")
            datos.append((R, M, c, t))
            for i in R.visibles():
                q = [_corta(z, a + 2, 1, b - 2, alto - 1) for z in R.contornos(i, M)]
                q = [z for z in q if len(z) > 2]
                if q and np.ptp(np.concatenate(q), 0).min() > 2.5:
                    cel.append(q)

        def pinta(q, mal, datos=datos):
            for R, M, c, t in datos:
                m = None if mal == "sin cortar" else q.tapa([c])
                for i in R.visibles():
                    z = R.contornos(i, M)
                    if mal == "sin las partidas":
                        v = np.concatenate(z)
                        if v[:, 0].min() < c[0][0] or v[:, 0].max() > c[2][0] or v[:, 1].min() < c[0][1] or v[:, 1].max() > c[2][1]:
                            continue
                    q.letra(z, t, recorte=m)
        p.tira(alto, cel, pinta, lambda B, o=" ".join(o): o, ["sin cortar", "sin las partidas"])


def _corta(p, x0, y0, x1, y1):
    """Un polígono recortado por un rectángulo."""
    p = np.asarray(p, float)
    for eje, v, s in ((0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)):
        if len(p) < 3:
            return []
        d = (p[:, eje] - v) * s
        out = []
        for i in range(len(p)):
            a, b, da, db = p[i - 1], p[i], d[i - 1], d[i]
            if (da >= 0) != (db >= 0):
                out.append(a + (b - a) * da / (da - db))
            if db >= 0:
                out.append(b)
        p = np.array(out)
    return p


# --- con truco ---------------------------------------------------------------------------------------------------------

@pagina_
def bailonas(p, k):
    """Cada letra, con su giro, su espejo, su inclinación y su tamaño."""
    e, r = p.e, p.r
    for j, (nombre, px, clase) in enumerate((("sans_b", 46, "cid2"), ("japones", 44, "cid0"), ("serif", 40, "tipo1c"), ("naskh_b", 40, "cid2"), ("serif_i", 34, "tipo1"), ("coreano_b", 34, "cid0"),
                                             ("sans", 28, "tt_simbolica"), ("chino_t", 28, "cid0"), ("serif_b", 24, "cid2"))):
        paso, tinta = px * 1.12, p.tinta()
        n = int((p.ancho - 2 * MARGEN) / paso)
        R = p.compone(nombre, px, largo=9999, cuantas=n * 3)
        js = [i for i in R.visibles() if 4 < np.ptp(np.concatenate(R.contornos(i)), 0).min()][:n]
        f = p.fuente(R, clase, [R.ls[i] for i in js])
        alto, o, ms, der = paso + 6, [], [], []
        for n_, i in enumerate(js):
            q = np.concatenate(R.c.polis(R.ls[i].g)) * R.s
            cx, cy = (q.max(0) + q.min(0)) / 2
            esc = min(1.1, 0.95 * px / np.hypot(*np.ptp(q, 0)) * 1.12)
            G = por((r.choice([1, 1, -1]) * esc * r.uniform(0.8, 1), 0, esc * r.uniform(-0.3, 0.3), esc, 0, 0), giro_(r.uniform(25, 335)))
            sitio = (1, 0, 0, 1, MARGEN + paso * (n_ + 0.5), alto / 2)
            M = por(por((1, 0, 0, 1, -cx, -cy), G), sitio)
            ms.append(por((R.s, 0, 0, R.s, 0, 0), M))
            der.append(por((R.s, 0, 0, R.s, 0, 0), por((1, 0, 0, 1, -cx, -cy), por((esc, 0, 0, esc, 0, 0), sitio))))
            o.append(f"{N(*M)} Tm {cadena(f.cod(R.ls[i].g), False)} Tj")

        def pone(ms, R=R, js=js):
            return [[np.stack([a * z[:, 0] + c * z[:, 1] + x, b * z[:, 0] + d * z[:, 1] + y], 1) for z in R.c.polis(R.ls[i].g)] for i, (a, b, c, d, x, y) in zip(js, ms)]
        bien, mal_ = pone(ms), pone(der)

        def pinta(q, mal, bien=bien, mal_=mal_, tinta=tinta):
            for z in mal_ if mal else bien:
                q.letra(z, tinta)
        p.tira(alto, bien, pinta, lambda B, t=f"{e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {' '.join(o)} ET": t, ["derechas"])


@pagina_
def en_circulo(p, k):
    e, r = p.e, p.r
    lado_ = p.ancho - 2 * MARGEN
    cx, cy, H = p.ancho / 2, lado_ / 2 + 1, lado_ + 2
    todo, o = [], []
    for j, (rad, nombre, px, clase, dentro) in enumerate(((0.46, "sans_b", 30, "cid2", False), (0.41, "japones", 27, "cid0", True), (0.355, "serif_i", 26, "tipo1c", False), (0.31, "coreano", 24, "cid0", True),
                                                          (0.265, "sans", 22, "tipo1", False), (0.22, "chino_s_b", 21, "cid0", True), (0.18, "serif", 19, "cid2", False), (0.14, "sans_b", 17, "tt_simbolica", True), (0.095, "serif_b", 16, "cid2", False))):
        rad *= lado_
        R = p.compone(nombre, px, largo=2 * math.pi * rad - px)
        f, t, a0 = p.fuente(R, clase), p.tinta(), r.uniform(0, 360)
        o.append(f"{e.pon_color(t)} BT {f.res} {N(R.px)} Tf")
        for i in R.visibles():
            an = R.c.av[R.ls[i].g] * R.s
            g = a0 + (1 if dentro else -1) * math.degrees((R.pos[i][0] + an / 2) / rad)
            # la letra se centra en su avance, y se pone de pie sobre el círculo (o colgada por dentro)
            M = por(por((1, 0, 0, 1, -an / 2, R.pos[i][1]), (1, 0, 0, 1, 0, rad if not dentro else -rad)), por(giro_(g if not dentro else g + 180), (1, 0, 0, 1, cx, cy)))
            o.append(f"{N(*M)} Tm {cadena(f.cod(R.ls[i].g), i % 2 == 0)} Tj")
            a, b, c, d, x, y = por((R.s, 0, 0, R.s, 0, 0), M)
            todo.append(([np.stack([a * z[:, 0] + c * z[:, 1] + x, b * z[:, 0] + d * z[:, 1] + y], 1) for z in R.c.polis(R.ls[i].g)], t))
        o.append("ET")

    def pinta(q, mal):
        for z, t in todo:
            q.letra(z, t)
    p.tira(H, [z for z, _ in todo], pinta, lambda B: " ".join(o))


@pagina_
def gigantes(p, k):
    """Letras más grandes que la página, que se salen por los bordes, con otras normales encima."""
    e, r = p.e, p.r
    H = p.ancho - 2 * MARGEN
    todo, o = [], []
    for nombre, px, clase, x, y, juego in (("serif", 900, "cid2", -0.12, 0.12, "BRSQ&8"), ("japones_serif_b", 520, "cid0", 0.45, 0.42, "鷹龍響轟"), ("sans_negra", 420, "tipo1c", 0.02, -0.08, "agkæß5")):
        c = cara(nombre)
        l = letra(c, r.choice([u for u in juego if u in c.letras]))
        R = Renglon(c, [l], [(0, 0)], px * r.uniform(0.95, 1.05), 0)
        claro = tuple(red(0.62 * a + 0.38 * b) for a, b in zip(p.fondo, p.tinta()))
        M, f = (1, 0, 0, 1, x * p.ancho, y * H), p.fuente(R, clase)
        todo.append((R.contornos(0, M), claro, 0.45, M))
        o.append(f"q {e.recurso('/ExtGState', '<< /ca 0.45 >>')} gs {e.pon_color(claro)} {_bt(p, f, R, M)} Q")
    normales = []
    for j, (nombre, px, clase) in enumerate((("sans_b", 90, "cid2"), ("serif", 60, "tipo1"), ("chino_s", 44, "cid0"), ("sans", 24, "cid2"), ("serif_b", 16, "tipo1c"))):
        R = p.compone(nombre, px)
        M, f, t = (1, 0, 0, 1, p.x0(R), H * (0.86 - 0.19 * j)), p.fuente(R, clase), p.tinta()
        normales += [(R.contornos(i, M), t) for i in R.visibles()]
        o.append(f"{e.pon_color(t)} {_bt(p, f, R, M)}")

    def pinta(q, mal):
        if mal != "sin las gigantes":
            for z, c, a, _ in todo:
                q.pinta(z, c, a)
        for z, t in normales:
            q.letra(z, t)
    p.tira(H, [z for z, _ in normales], pinta, lambda B: " ".join(o), ["sin las gigantes"])


@pagina_
def negativos(p, k):
    """El cuerpo negativo (la letra sale del revés y avanza hacia el otro lado) y el estirado negativo (en espejo), solos y compensados con la matriz."""
    e = p.e
    for j, (nombre, px, alf, clase) in enumerate(VESTIDAS[:9]):
        R = p.compone(nombre, px * 1.1, alfabeto=alf)
        sc, sz = ((-1, 1), (-1, -1), (1, -1))[j % 3]           # el cuerpo y el estirado
        derecha = j % 2 == 0                    # la matriz lo deshace, y se lee bien
        a, d = sc * sz, sc
        T = (a, 0, 0, d, 0, 0) if derecha else (1, 0, 0, 1, 0, 0)
        # del renglón a la tira: (x, y) -> (x·cuerpo·estirado, y·cuerpo), por la matriz
        V = por((a, 0, 0, d, 0, 0), T)
        q = np.concatenate([z for i in R.visibles() for z in R.contornos(i, V)])
        dx, dy = MARGEN + p.r.random() - q[:, 0].min(), 4 + p.r.random() - q[:, 1].min()
        V, T = por(V, (1, 0, 0, 1, dx, dy)), por(T, (1, 0, 0, 1, dx, dy))
        f, tinta, js = p.fuente(R, clase), p.tinta(), R.visibles()
        o = f"{e.pon_color(tinta)} BT {f.res} {N(sc * R.px)} Tf {N(100 * sz)} Tz {N(*T)} Tm "
        partes, junto, x, alza = [], b"", 0.0, 0.0
        for l, (px_, py_) in zip(R.ls, R.pos):  # Ts no lleva el signo del cuerpo: hacia arriba es hacia arriba
            if abs(py_ - alza) > 1e-6 or abs(px_ - x) > 0.0004 * R.px:
                if junto:
                    partes.append(cadena(junto, False) + " Tj")
                    junto = b""
                if abs(py_ - alza) > 1e-6:
                    alza = py_
                    partes.append(N(sc * alza) + " Ts")
                if abs(px_ - x) > 0.0004 * R.px:
                    partes.append(f"[{corrientes.num((x - px_) / R.px * 1000)}] TJ")
                    x = px_
            junto += f.cod(l.g)
            x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s
        partes.append(cadena(junto, False) + " Tj ET")

        def pinta(q, mal, R=R, V=V, js=js, tinta=tinta):
            for i in js:
                q.letra(R.contornos(i, V), tinta)
        p.tira(np.ptp(q[:, 1]) + 9, [R.contornos(i, V) for i in js], pinta, lambda B, t=o + " ".join(partes): t)


@pagina_
def oculto(p, k):
    """Entre las letras que se ven hay otras que no: en modo 3, en una capa apagada, transparentes o fuera del recorte. No se pintan, pero ocupan."""
    e, r = p.e, p.r
    ocg = e.obj("<< /Type /OCG /Name (Apagada) >>")
    e.catalogo = b" /OCProperties << /OCGs [%d 0 R] /D << /Order [%d 0 R] /OFF [%d 0 R] >> >>" % (ocg, ocg, ocg)
    capa = e.recurso("/Properties", f"{ocg} 0 R")
    for j, R, f, alto, x, y in lineas(p, k):
        M, js, tinta = (1, 0, 0, 1, x, y), R.visibles(), p.tinta()
        cortes, i = [], 0                       # tramos: se ve, no se ve...
        while i < len(R.ls):
            n = r.randrange(3, 8)
            cortes.append(list(range(i, min(len(R.ls), i + n))))
            i += n
        no = {i for t in cortes[1::2] for i in t}
        gs, normal = e.recurso("/ExtGState", "<< /ca 0 >>"), e.recurso("/ExtGState", "<< /ca 1 >>")
        abre, cierra = (("3 Tr", "0 Tr"), (f"/OC {capa} BDC", "EMC"), (f"{gs} gs", f"{normal} gs"))[j % 3]
        o, antes = [f"{e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {N(*M)} Tm"], 0.0
        for n, t in enumerate(cortes):
            m = p.muestra(f, R, t, x=antes)
            z = t[-1]
            antes = R.pos[z][0] + (R.c.av[R.ls[z].g] if R.ls[z].g >= 0 else -R.ls[z].g) * R.s
            o.append((f"{abre} {m} {cierra}" if n % 2 else m) + " 0 Ts")

        def pinta(q, mal, R=R, M=M, js=js, no=no, tinta=tinta):
            for i in js:
                if i not in no or mal:
                    q.letra(R.contornos(i, M), tinta)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=" ".join(o) + " ET": o, ["se ve todo"])


@pagina_
def heredado(p, k):
    """La fuente y el estado de texto se ponen fuera del objeto de texto, o en un /ExtGState, siguen de uno a otro, y vuelven con Q; y los renglones se
    escriben con ', \\", T* y TD."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate((("sans", 27, "latin", "tt_winansi"), ("serif_b", 24, "cirilico", "tipo1c"), ("serif_i", 21, "griego", "tipo1"), ("sans_b", 18, "latin", "tipo3"))):
        tc, tw = red(0.05 * px), red(0.25 * px)
        Rs = [p.compone(nombre, px, "sueltas" if clase == "tt_winansi" else "palabras", alf, tc=tc, tw=tw, parte=0.95) for _ in range(4)]
        for R in Rs[1:]:                        # el mismo cuerpo
            z = Rs[0].px / R.px
            R.pos, R.s, R.px = [(a * z, b * z) for a, b in R.pos], Rs[0].s, Rs[0].px
            x = 0.0
            for i, l in enumerate(R.ls):
                R.pos[i] = (x, 0.0)
                x += l.av * R.s + tc + (tw if l.g < 0 else 0)
        # sin posiciones finas: aquí manda el avance
        for R in Rs:
            x = 0.0
            R.ls = [l for l in R.ls if l.dy == 0 and l.dx == 0]
            for i, l in enumerate(R.ls):
                R.pos[i] = (x, 0.0)
                x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s + tc + (tw if l.g < 0 else 0)
            R.pos = R.pos[:len(R.ls)]
        blanco = next((l.g for R in Rs for l in R.ls if l.g < 0), -250)
        for R in Rs:                            # un solo espacio, el mismo en todas: es el código 32
            x = 0.0
            for i, l in enumerate(R.ls):
                if l.g < 0:
                    l.g = blanco
                R.pos[i] = (x, 0.0)
                x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s + tc + (tw if l.g < 0 else 0)
        f = Fuente(e, nombre, [l for R in Rs for l in R.ls], clase)
        tl = red(max(R.sube for R in Rs) + max(R.baja for R in Rs) + 4)
        alto = 4 * tl + 4
        y0, x0, tinta, tinta2 = alto - max(R.sube for R in Rs) - 3, MARGEN + r.random(), p.tinta(), p.tinta()
        s = [cadena(b"".join(f.cod(l.g) for l in R.ls), r.random() < 0.5) for R in Rs]
        letra_ = f"{f.res} {N(Rs[0].px)} Tf"
        if j % 2 == 0 and clase != "tipo3":     # la fuente, por el /ExtGState: hace falta que sea un objeto aparte
            o = e.obj(e.rec["/Font"][f.res])
            letra_ = f"{e.recurso('/ExtGState', f'<< /Type /ExtGState /Font [{o} 0 R {N(Rs[0].px)}] >>')} gs"
        otra = Fuente(e, "mono", [letra(cara("mono"), u) for u in "abc"], "tipo1c")
        estropea = f"q {otra.res} 5 Tf 9 Tc 50 Tz 7 Ts 1 Tr 3 TL Q"
        o = (f"{e.pon_color(tinta)} {letra_} {N(tc)} Tc {N(tw)} Tw {N(tl)} TL {estropea} BT {N(x0, y0)} Td {s[0]} Tj T* {s[1]} Tj ET {estropea} {e.pon_color(tinta2)} "
             + (f"BT {N(x0, y0 - tl)} Td {s[2]} ' {N(tw, tc)} {s[3]} \" ET" if j % 2 else f"BT {N(x0, y0 - tl)} Td 0 {N(-tl)} TD {s[2]} Tj T* {s[3]} Tj ET"))
        Ms = [(1, 0, 0, 1, x0, y0 - n * tl) for n in range(4)]

        def pinta(q, mal, Rs=Rs, Ms=Ms, tinta=tinta, tinta2=tinta2, tc=tc, tw=tw):
            for n, (R, M) in enumerate(zip(Rs, Ms)):
                b = 0
                for i, l in enumerate(R.ls):
                    if l.g >= 0:                # quien olvida el estado al empezar cada objeto de texto junta las letras
                        q.letra(R.contornos(i, por((1, 0, 0, 1, -(i * tc + b * tw) if mal and n else 0, 0), M)), tinta if n < 2 else tinta2)
                    else:
                        b += 1
        p.tira(alto, [R.contornos(i, M) for R, M in zip(Rs, Ms) for i in R.visibles()], pinta, lambda B, o=o: o, ["sin separar"])


@pagina_
def mienten(p, k):
    """Fuentes que dicen ser otra cosa: el /ToUnicode, la tabla cmap y el nombre hablan de otras letras, y los anchos del PDF no son los de la fuente (mandan los del
    PDF). Lo que se dibuja es el glifo que toca, y punto."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate((("sans", 34, "latin", "cid2"), ("japones", 28, None, "cid0"), ("serif_b", 28, "cirilico", "tipo1c"), ("coreano_b", 24, None, "cid2_mapa"), ("serif", 24, "latin", "tt_simbolica"),
                                                  ("chino_s", 22, None, "cid2"), ("sans_i", 20, "griego", "tipo1"), ("sans_b", 18, "latin", "cid2"))):
        R = p.compone(nombre, px, "sueltas", alf, parte=0.9)
        gs = sorted({l.g for l in R.ls if l.g >= 0})
        otras = r.sample("ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnopqrstuvwxyz0123456789", 57)
        dice = {g: otras[i % 57] for i, g in enumerate(gs)}
        avances = {g: R.c.av[g] + r.choice([-60, 50, 90, 130]) for g in gs}
        x = 0.0
        for i, l in enumerate(R.ls):
            R.pos[i] = (x, 0.0)
            x += (avances[l.g] if l.g >= 0 else -l.g) * R.s
        # siempre la misma en cada línea: hay quien no usa la fuente incrustada si es una Type 1 que se llama como una de las estándar
        fam = ("Helvetica", "ArialMT", "TimesNewRomanPSMT", "ZapfDingbats", "ArialMT", "Symbol", "Symbol", "Helvetica")[j]
        f = Fuente(e, nombre, R.ls, clase, base="".join(r.choice("ABCDEFGHIJ") for _ in range(6)) + "+" + fam, tabla=dice if clase == "cid2" else None, avances=avances)
        n = len(next(iter(f._cod.values())))
        filas = [f"<{f._cod[g].hex()}> <{ord(u):04x}>" for g, u in dice.items()]
        tu = e.flujo("", "/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /Miente def /CMapType 2 def 1 begincodespacerange "
                     f"<{'00' * n}> <{'ff' * n}> endcodespacerange " + " ".join(f"{len(filas[a:a + 90])} beginbfchar " + " ".join(filas[a:a + 90]) + " endbfchar" for a in range(0, len(filas), 90))
                     + " endcmap CMapName currentdict /CMap defineresource pop end end")
        e.rec["/Font"][f.res] = e.rec["/Font"][f.res][:-2] + f"/ToUnicode {tu} 0 R >>"
        alto, y = p.baja(R)
        M, js, tinta = (1, 0, 0, 1, p.x0(R), y), R.visibles(), p.tinta()
        o = f"{e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in R.ls), False)} Tj ET"

        def pinta(q, mal, R=R, M=M, js=js, tinta=tinta):
            x = 0.0
            for i, l in enumerate(R.ls):
                if i in js:
                    q.letra(R.contornos(i, por((1, 0, 0, 1, x - R.pos[i][0], 0), M) if mal else M), tinta)
                x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["con los anchos de la fuente"])


@pagina_
def desorden(p, k):
    """El renglón, escrito a saltos: las letras salen en cualquier orden, con TJ que van y vienen."""
    e, r = p.e, p.r
    for j, R, f, alto, x, y in lineas(p, k):
        M, js, tinta, cx = (1, 0, 0, 1, x, y), R.visibles(), p.tinta(), 0.0
        arr = []
        for i in r.sample([i for i in js], len(js)):
            dx, dy = R.pos[i]
            if dy:
                arr.append(None)
                arr.append((dy, i))
                continue
            arr.append(f"{corrientes.num((cx - dx) / R.px * 1000)} {cadena(f.cod(R.ls[i].g), r.random() < 0.5)}")
            cx = dx + R.c.av[R.ls[i].g] * R.s
        plano = " ".join(a for a in arr if isinstance(a, str))
        o = f"{e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {N(*M)} Tm [{plano}] TJ "
        for a in arr:
            if isinstance(a, tuple):
                dy, i = a
                o += f"{N(*por((1, 0, 0, 1, *R.pos[i]), M))} Tm {cadena(f.cod(R.ls[i].g), False)} Tj "

        def pinta(q, mal, R=R, M=M, js=js, tinta=tinta):
            for i in js:
                q.letra(R.contornos(i, M), tinta)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o + "ET": o)


@pagina_
def tocayas(p, k):
    """Fuentes distintas que se llaman igual, con los mismos códigos para otras letras: como cuando se juntan varios documentos. Quien las guarda por el
    nombre las confunde."""
    e, r = p.e, p.r
    for j, (caras_, px, clase) in enumerate(((("sans", "sans", "sans"), 32, "cid2"), (("japones", "japones", "japones"), 28, "cid0"), (("serif", "serif_b", "serif_i"), 28, "tipo1c"),
                                             (("sans", "sans_b", "sans"), 24, "tipo1"), (("serif", "serif", "serif"), 22, "tt_simbolica"), (("coreano", "coreano_b", "coreano"), 22, "cid0"),
                                             (("serif", "sans", "serif_b"), 20, "tipo3"), (("sans", "sans", "sans_b"), 18, "cid2"))):
        nombre = "".join(r.choice("KLMNOPQRST") for _ in range(6)) + "+Tocaya"
        Rs = [p.compone(c, px, "sueltas", parte=0.31) for c in caras_]
        fs = [Fuente(e, c, R.ls, clase, base=nombre) for c, R in zip(caras_, Rs)]
        alto = max(R.sube + R.baja for R in Rs) + 9
        y, xs = max(R.baja for R in Rs) + 4, [MARGEN + 1 + i * (p.ancho - 2 * MARGEN) / 3 for i in range(3)]
        tinta = p.tinta()
        o = f"{e.pon_color(tinta)} " + " ".join(_bt(p, f, R, (1, 0, 0, 1, x, y)) for f, R, x in zip(fs, Rs, xs))

        def pinta(q, mal, Rs=Rs, xs=xs, y=y, tinta=tinta):
            for n, (R, x) in enumerate(zip(Rs, xs)):
                for i in R.visibles():
                    g = R.ls[i].g
                    q.letra(R.contornos(i, (1, 0, 0, 1, x, y), g=1 + (g * 5 + n) % (len(R.c.av) - 1) if mal and n else g), tinta)
        p.tira(alto, [R.contornos(i, (1, 0, 0, 1, x, y)) for R, x in zip(Rs, xs) for i in R.visibles()], pinta, lambda B, o=o: o, ["la fuente de otra"])


@pagina_
def espacio_palabras(p, k):
    """Tw solo se suma al código 32 de un byte (ISO 32000-1, 9.3.3): ni al 0x0020 de dos bytes, ni a otro espacio."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate((("sans", 30, "latin", "tipo1c"), ("japones", 28, None, "cid0"), ("serif_i", 26, "cirilico", "tipo1"), ("serif", 26, "latin", "cid2"), ("sans_b", 22, "griego", "tt_simbolica"),
                                                  ("coreano", 22, None, "cid0"), ("serif_b", 20, "latin", "tipo3"), ("sans", 18, "vietnam", "cid2"))):
        tw, un = red(px * r.choice([0.5, 0.7, -0.15])), clase in ("tipo1c", "tipo1", "tt_simbolica", "tipo3")
        R = p.compone(nombre, px, "sueltas", alf, parte=0.8, tw=tw if un else 0)
        f, b = p.fuente(R, clase), next((l.g for l in R.ls if l.g < 0), None)
        x = 0.0
        for i, l in enumerate(R.ls):
            R.pos[i] = (x, 0.0)
            x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s + (tw if un and l.g < 0 else 0)
        if not un:                              # el espacio, en el código 0x0020: se cambia con el que lo tuviera
            pass
        alto, y = p.baja(R)
        M, js, tinta = (1, 0, 0, 1, p.x0(R), y), R.visibles(), p.tinta()
        o = f"{e.pon_color(tinta)} BT {N(tw)} Tw {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in R.ls), r.random() < 0.5)} Tj ET"

        def pinta(q, mal, R=R, M=M, js=js, tinta=tinta, tw=tw, un=un):
            b = 0
            for i, l in enumerate(R.ls):
                if l.g < 0:
                    b += 1
                elif i in js:
                    q.letra(R.contornos(i, por((1, 0, 0, 1, (-1 if un else 1) * b * tw if mal else 0, 0), M)), tinta)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["al contrario"])


@pagina_
def todo_a_la_vez(p, k):
    """Como un documento de verdad: negrita y cursiva inventadas, subrayadas, resaltadas, con sombra y de colores, en la misma línea."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate((("sans", 36, "latin", "cid2"), ("chino_s", 32, None, "cid0"), ("serif", 30, "cirilico", "tipo1c"), ("japones", 28, None, "cid0"), ("serif", 26, "griego", "tipo1"),
                                                  ("coreano", 24, None, "cid2_mapa"), ("sans", 22, "latin", "tt_simbolica"))):
        R = p.compone(nombre, px, alfabeto=alf, parte=0.95)
        alto, y = p.baja(R, 0.16 * px + 4)
        S = (1, 0, 0.2126, 1, p.x0(R) + 0.3 * R.baja, y)
        f, js, tinta, g = p.fuente(R, clase), R.visibles(), tuple(red(v * 0.6) for v in p.tinta()), red(0.03 * R.px)
        amarillo, raya, u = (1, 0.92, 0.3), p.tinta(), max(1.6, 0.06 * R.px)
        x0, x1, ry = S[4], S[4] + R.ancho, y - 0.15 * R.px
        gs = e.recurso("/ExtGState", "<< /BM /Multiply >>")
        o = (f"{e.pon_color(tinta)} {e.pon_color(tinta, True)} 1 j {N(g)} w {_bt(p, f, R, S, '2 Tr')} {e.pon_color(raya)} {N(x0, ry - u / 2, x1 - x0, u)} re f "
             f"q {gs} gs {e.pon_color(amarillo)} {N(x0, 1.5, R.ancho * 0.6, alto - 3)} re f Q")

        def pinta(q, mal, R=R, S=S, js=js, tinta=tinta, g=g, raya=raya, u=u, x0=x0, x1=x1, ry=ry, amarillo=amarillo, alto=alto):
            M = (1, 0, 0, 1, S[4], S[5]) if mal == "sin inclinar" else S
            if not q.sin:
                q.mascara(q.tapa(*(z for i in js for z in (R.contornos(i, M), _borde(R.contornos(i, M), g)))), tinta)
            if mal != "sin raya":
                q.pinta([caja_(x0, ry - u / 2, x1, ry + u / 2)], raya)
            if mal != "sin marca":
                q.pinta([caja_(x0, 1.5, x0 + R.ancho * 0.6, alto - 1.5)], amarillo, modo="Multiply")
        cel = [(R.contornos(i, S), [[(np.concatenate(R.contornos(i, S))[:, 0].mean(), ry - u)]]) for i in js]
        p.tira(alto, cel, pinta, lambda B, o=o: o, ["sin inclinar", "sin raya", "sin marca"])


# --- fuentes ----------------------------------------------------------------------------------------------------------------

@pagina_
def tipo3_color(p, k):
    """Letras de una Type 3 que traen sus colores: con su placa, escritas a su vez con otra fuente, o partidas en dos colores, y con la matriz al revés."""
    e, r = p.e, p.r
    for j, (nombre, px, alf) in enumerate((("sans_b", 44, "latin"), ("japones_b", 40, None), ("serif_b", 38, "cirilico"), ("coreano_b", 34, None), ("serif_b", 32, "griego"), ("sans_b", 28, "latin"),
                                           ("chino_t_b", 28, None), ("serif_bi", 24, "latin"), ("sans_b", 20, "cirilico"))):
        R = p.compone(nombre, px, "sueltas", alf, tc=0.12 * px, parte=0.96)
        gs, col, modo = sorted({l.g for l in R.ls if l.g >= 0}), {}, j % 3
        for g in gs:
            a = p.tinta()
            b = tuple(red(r.uniform(0.75, 1)) for _ in range(3)) if sum(p.fondo) > 1.5 else tuple(red(r.uniform(0, 0.25)) for _ in range(3))
            col[g] = (a, b, p.tinta())
        dentro = Fuente(e, nombre, R.ls, "cid2") if modo == 1 else None
        caja, procs, cods = None, [], dict(zip(gs, r.sample(range(35, 250), len(gs))))
        y0, y1 = R.c.baja, R.c.sube
        y0, y1 = max(y0, -250), min(y1, 950)
        signo = -1 if modo == 2 else 1
        for g in gs:
            a, b, d = col[g]
            av = R.c.av[g]
            path = []
            for q in R.c.cubicas(g):
                path.append(N(q[0][0], signo * q[0][1]) + " m " + " ".join(N(*(v * (signo if n % 2 else 1) for z in s[1:] for n, v in enumerate(z))) + (" l" if s[0] == "l" else " c") for s in q[1]) + " h")
            path = " ".join(path)
            placa = f"{nums(*b)} rg {N(-20, min(signo * y0, signo * y1), av + 40, y1 - y0)} re f"
            if modo == 0:
                o = f"{placa} {nums(*a)} rg {path} f"
            elif modo == 1:
                o = f"{placa} {nums(*a)} rg BT /Otra 1000 Tf {cadena(dentro.cod(g), True)} Tj ET"
            else:
                o = f"q {N(-500, -2000, 500 + av / 2, 4000)} re W n {nums(*a)} rg {path} f Q q {N(av / 2, -2000, 3000, 4000)} re W n {nums(*d)} rg {path} f Q"
            procs.append(f"/c{cods[g]} {e.flujo('', f'{av} 0 d0 ' + o)} 0 R")
        ini, fin = min(cods.values()), max(cods.values())
        por_cod = {v: g for g, v in cods.items()}
        rec = f"/Font << /Otra {e.rec['/Font'][dentro.res]} >>" if dentro else ""
        f3 = e.recurso("/Font", f"<< /Type /Font /Subtype /Type3 /FontBBox [-600 -1400 2400 1400] /FontMatrix [0.001 0 0 {N(0.001 * signo)} 0 0] /CharProcs << {' '.join(procs)} >> /Encoding << /Type /Encoding /Differences ["
                       + " ".join(f"{v} /c{v}" for v in sorted(por_cod)) + f"] >> /FirstChar {ini} /LastChar {fin} /Widths [{' '.join(str(R.c.av[por_cod[v]]) if v in por_cod else '0' for v in range(ini, fin + 1))}] /Resources << {rec} >> >>")
        alto = (y1 - y0) * R.s + 5
        M, js = (1, 0, 0, 1, p.x0(R) + 3, 2 - y0 * R.s), R.visibles()
        o = f"{e.pon_color(p.tinta())} BT {f3} {N(R.px)} Tf " + " ".join(f"{N(*por((1, 0, 0, 1, *R.pos[i]), M))} Tm {cadena(bytes([cods[R.ls[i].g]]), False)} Tj" for i in js) + " ET"
        negra = p.tinta()

        def pinta(q, mal, R=R, M=M, js=js, col=col, modo=modo, y0=y0, y1=y1, negra=negra):
            for i in js:
                a, b, d = col[R.ls[i].g]
                _, _, _, s, x, y = R.matriz(i, M)
                an, z = R.c.av[R.ls[i].g] * s, R.contornos(i, M)
                if modo < 2:
                    if not mal:
                        q.pinta([caja_(x - 20 * s, y + y0 * s, x + an + 20 * s, y + y1 * s)], b)
                    q.letra(z, negra if mal else a)
                else:
                    q.letra(z, a)
                    if not mal and not q.sin:
                        q.letra(z, d, recorte=q.tapa([caja_(x + an / 2, -99, 9999, 9999)]))
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["sin sus colores"])


@pagina_
def vertical_medidas(p, k):
    """Texto vertical con sus propias medidas (/DW2 y /W2): cuánto baja cada letra y por dónde se cuelga."""
    e, r = p.e, p.r
    for nombre, px, alto in (("japones", 28, 330), ("chino_t_serif", 22, 250)):
        c, cols, n = cara(nombre), [], 0
        juego = sorted(set(indice()["sueltas"]["japones" if nombre == "japones" else "chino_t"]) & set(c.letras))
        vy0, w0 = r.choice([820, 850, 900]), -r.choice([1100, 1150])
        med = {}
        for u in juego:
            z = r.randrange(3)
            med[c.letras[u]] = (w0, None, vy0) if z == 0 else (-r.choice([950, 1250, 1300]), r.choice([400, 500, 560]), r.choice([800, 880, 930]))
        x = p.ancho - MARGEN - px
        while x > MARGEN + px * 0.6:
            y, col = alto - 2.0, []
            while True:
                u = r.choice(juego)
                g = c.letras[u]
                w1, vx, vy = med[g]
                if y + (w1 - 150) * px / 1000 < 2:
                    break
                col.append((L(g, c.av[g], de=("letra", u)), x - (c.av[g] / 2 if vx is None else vx) * px / 1000, y - vy * px / 1000, y))
                y += w1 * px / 1000
            cols.append(col)
            x -= px * 1.35

        def metrica(cid, med=med, vy0=vy0, w0=w0):
            o = []
            for g, n in cid.items():
                if g in med and med[g][1] is not None:
                    w1, vx, vy = med[g]
                    o.append(f"{n} [{w1} {vx} {vy}]" if n % 2 else f"{n} {n} {w1} {vx} {vy}")
            return f" /DW2 [{vy0} {w0}] /W2 [{' '.join(o)}]"
        f = Fuente(e, nombre, [q[0] for col in cols for q in col], "cid0", vertical=True, metrica=metrica)
        tinta, s = p.tinta(), px / c.upem
        o = f"{e.pon_color(tinta)} BT {f.res} {N(px)} Tf " + " ".join(f"{N(1, 0, 0, 1, x_, col[0][3])} Tm {cadena(b''.join(f.cod(q[0].g) for q in col), False)} Tj"
                                                                     for col, x_ in ((col, col[0][1] + (c.av[col[0][0].g] / 2 if med[col[0][0].g][1] is None else med[col[0][0].g][1]) * s) for col in cols)) + " ET"
        bien = [[z * s + (q[1], q[2]) for z in c.polis(q[0].g)] for col in cols for q in col]
        mal_ = []
        for col in cols:                        # quien no lee /W2 ni /DW2
            y, x_ = col[0][3], col[0][1] + (c.av[col[0][0].g] / 2 if med[col[0][0].g][1] is None else med[col[0][0].g][1]) * s
            for q in col:
                mal_.append([z * s + (x_ - c.av[q[0].g] * s / 2, y - 880 * s) for z in c.polis(q[0].g)])
                y -= px

        def pinta(q, mal, bien=bien, mal_=mal_, tinta=tinta):
            for z in mal_ if mal else bien:
                q.letra(z, tinta)
        p.tira(alto, bien, pinta, lambda B, o=o: o, ["con las medidas de siempre"])


@pagina_
def anchos_a_tramos(p, k):
    """Los anchos, dichos de todas las maneras: por tramos, por defecto (mil, si no se dice) y, en las sencillas, con /MissingWidth para lo que queda fuera de la lista."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate((("sans", 32, "latin", "cid2"), ("japones", 28, None, "cid0"), ("serif_b", 28, "cirilico", "tipo1c"), ("coreano_b", 24, None, "cid0"), ("serif", 24, "latin", "tt_simbolica"),
                                                  ("chino_s", 22, None, "cid2_mapa"), ("sans_i", 20, "griego", "tipo1"), ("serif_b", 20, "latin", "cid0"), ("sans_b", 17, "latin", "cid2"))):
        R = p.compone(nombre, px * 0.9, "sueltas", alf, parte=0.62)
        gs = sorted({l.g for l in R.ls if l.g >= 0})
        dos = clase.startswith("cid")
        ancho = max(R.c.av[g] for g in gs)
        falta = r.randrange(ancho // 10, ancho // 10 + 15) * 10
        avances = {g: r.choice([1000, 1000, 760, 760, 900]) if dos else r.choice([falta, falta, ancho + 90]) for g in gs}
        f = Fuente(e, nombre, R.ls, clase, avances=avances, tramos=falta)
        x = 0.0
        for i, l in enumerate(R.ls):
            R.pos[i] = (x, 0.0)
            x += (avances[l.g] if l.g >= 0 else -l.g) * R.s
        alto, y = p.baja(R)
        M, js, tinta = (1, 0, 0, 1, p.x0(R), y), R.visibles(), p.tinta()
        o = f"{e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in R.ls), False)} Tj ET"

        def pinta(q, mal, R=R, M=M, js=js, tinta=tinta, avances=avances):
            x = 0.0
            for i, l in enumerate(R.ls):
                if i in js:
                    q.letra(R.contornos(i, por((1, 0, 0, 1, x - R.pos[i][0], 0), M) if mal else M), tinta)
                x += (R.c.av[l.g] if l.g >= 0 else -l.g) * R.s
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["con los anchos de la fuente"])


def alternas(donde):
    @pagina_
    def f_(p, k):
        """Una letra con raya y otra sin ella. La raya va de lado a lado de su letra, y a la vecina no la puede tocar."""
        e, r = p.e, p.r
        for j, (nombre, px, alf, clase) in enumerate((("sans", 38, "latin", "cid2"), ("serif_b", 25, "cirilico", "tipo1c"), ("chino_s", 34, None, "cid0"), ("sans_i", 30, "griego", "tipo1"),
                                                      ("hebreo", 32, None, "cid2"), ("serif", 24, "latin", "tt_simbolica"), ("japones_b", 26, None, "cid0"), ("sans_b", 22, "latin", "cid2"), ("coreano", 22, None, "cid0"))):
            R = p.compone(nombre, px, alfabeto=alf, tc=0.05 * px)
            alto, y = p.baja(R, 0.22 * R.px + 3)
            x, f, js = p.x0(R), p.fuente(R, clase), R.visibles()
            M, tinta, raya = (1, 0, 0, 1, x, y), p.tinta(), p.tinta()
            if j % 3 == 0:                      # la de siempre, del color de la letra
                raya = tinta
            g = max(2, round(0.08 * R.px))
            v = y + (0.27 if donde == "tachada" else -0.17) * R.px
            av = lambda i: R.c.av[R.ls[i].g] * R.s
            cajas = {i: (x + R.pos[i][0] + 0.03 * R.px, x + R.pos[i][0] + av(i) - 0.03 * R.px) for i in js}
            toca = js[(j // 2) % 2::2]
            re_ = lambda i: f"{N(cajas[i][0], v - g / 2, cajas[i][1] - cajas[i][0], g)} re"
            modo, tc = j % 4, 0.05 * R.px
            todo = f"{e.pon_color(tinta)} {_bt(p, f, R, M, N(tc) + ' Tc', tc=tc)}"
            if modo == 0:                       # el renglón, y encima las rayas, todas en un path
                o = f"{todo} {e.pon_color(raya)} " + " ".join(re_(i) for i in toca) + " f"
            elif modo == 1:                     # líneas con guiones, cada uno del ancho de su letra
                o = todo
                for n in range(0, len(toca), 8):        # de ocho en ocho: el array más largo es otra prueba (Conformidad, `guiones_largos`)
                    t, tramos = toca[n:n + 8], []
                    for a, b in zip(t, t[1:] + [None]):
                        tramos += [cajas[a][1] - cajas[a][0], cajas[b][0] - cajas[a][1] if b is not None else 9999]
                    o += f" q {e.pon_color(raya, True)} {N(g)} w 0 J [{N(*tramos)}] 0 d {N(cajas[t[0]][0], v)} m {N(cajas[t[-1]][1], v)} l S Q"
            elif modo == 2:                     # letra a letra, con su raya detrás
                o = " ".join(f"{e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {N(1, 0, 0, 1, x + R.pos[i][0], y + R.pos[i][1])} Tm {cadena(f.cod(R.ls[i].g), False)} Tj ET"
                             + (f" {e.pon_color(raya)} {re_(i)} f" if i in toca else "") for i in js)
            else:                               # las rayas primero, trazadas de una en una
                o = f"{e.pon_color(raya, True)} {N(g)} w " + " ".join(f"{N(cajas[i][0], v)} m {N(cajas[i][1], v)} l S" for i in toca) + " " + todo
            cel = [(R.contornos(i, M), [caja_(cajas[i][0], v - g, cajas[i][1], v + g)]) for i in js]

            def pinta(q, mal, R=R, M=M, js=js, toca=toca, cajas=cajas, v=v, g=g, tinta=tinta, raya=raya, modo=modo):
                cuales = {"sin raya": [], "todas": js, "las otras": [i for i in js if i not in toca]}.get(mal, toca)
                rayas = lambda: cuales and q.mascara(q.tapa(*([caja_(cajas[i][0], v - g / 2, cajas[i][1], v + g / 2)] for i in cuales)), raya)
                if modo == 3:
                    rayas()
                for i in js:
                    q.letra(R.contornos(i, M), tinta)
                if modo != 3:
                    rayas()
            p.tira(alto, cel, pinta, lambda B, o=o: o, ["sin raya", "todas", "las otras"], tolera=2.0)      # hay quien lleva las puntas al píxel entero
    return f_


@pagina_
def acordeon(p, k):
    """El hueco entre letra y letra crece y mengua: cada una lleva el suyo."""
    e, r = p.e, p.r
    for j, (nombre, px, alf, clase) in enumerate((("sans", 36, "latin", "cid2"), ("serif", 34, "cirilico", "tipo1c"), ("japones", 32, None, "cid0"), ("sans_b", 30, "griego", "tipo1"), ("serif_i", 32, "latin", "tt_simbolica"),
                                                  ("chino_t_serif", 26, None, "cid0"), ("sans", 24, "cirilico", "cid2"), ("hebreo_b", 26, None, "cid0"), ("serif_b", 22, "latin", "tipo1c"), ("coreano", 20, None, "cid0"))):
        modo = j % 5
        tz = (0.7, 1.4)[j // 5] if modo == 3 else 1.0
        largo = (p.ancho - 2 * MARGEN - 4) / tz
        R = p.compone(nombre, px, alfabeto=alf, largo=0.8 * largo)
        n, fase = len(R.ls), r.uniform(0, 7)
        # de quedarse casi pegadas (o montarse un poco) a separarse media letra
        onda = [R.px * (0.2 + 0.28 * math.sin(fase + i * 2 * math.pi / (5 + j % 4))) for i in range(n)]
        pos, x_ = [], 0.0
        for i, l in enumerate(R.ls):
            if x_ + l.av * R.s > largo:
                break
            pos.append((x_ + l.dx * R.s, l.dy * R.s))
            x_ += l.av * R.s + onda[i]
        R = Renglon(R.c, R.ls[:len(pos)], pos, R.px, x_)
        alto, y = p.baja(R)
        x, js, c = p.x0(R), R.visibles(), p.tinta()
        f = p.fuente(R, clase)
        M, Tm = (tz, 0, 0, 1, x, y), (1, 0, 0, 1, x, y)
        av = lambda i: R.c.av[R.ls[i].g] * R.s
        cod = lambda i: cadena(f.cod(R.ls[i].g), i % 2 == 0)
        salto = lambda a, b: R.pos[b][0] - R.pos[a][0] - av(a)       # lo que hay que añadir entre dos letras que se ven
        pares = list(zip(js, js[1:] + [None]))
        if modo == 0:                           # un Tc para cada letra
            dentro = f"{f.res} {N(R.px)} Tf {N(*Tm)} Tm " + " ".join((f"{N(salto(a, b))} Tc " if b is not None else "") + cod(a) + " Tj" for a, b in pares)
        elif modo == 1:                         # todo en un TJ
            dentro = f"{f.res} {N(R.px)} Tf {N(*Tm)} Tm [" + " ".join(cod(a) + (" " + N(-1000 * salto(a, b) / R.px) if b is not None else "") for a, b in pares) + "] TJ"
        elif modo == 2:                         # la mitad con Tc y la otra mitad con TJ, con el cuerpo a 1 y la matriz haciendo el resto
            fijo = 0.31
            dentro = f"{f.res} 1 Tf {N(R.px, 0, 0, R.px, x, y)} Tm {N(fijo)} Tc [" + " ".join(cod(a) + (" " + N(1000 * (fijo - salto(a, b) / R.px)) if b is not None else "") for a, b in pares) + "] TJ"
        elif modo == 3:                         # con Tz, que estira también el hueco
            dentro = f"{f.res} {N(R.px)} Tf {N(100 * tz)} Tz {N(*Tm)} Tm " + " ".join((f"{N(salto(a, b))} Tc " if b is not None else "") + cod(a) + " Tj" for a, b in pares)
        else:                                   # de la última a la primera: un Tc tan negativo que la escritura va hacia atrás
            al = js[::-1]
            dentro = f"{f.res} {N(R.px)} Tf {N(1, 0, 0, 1, x + R.pos[al[0]][0], y)} Tm " + " ".join(
                (f"{N(R.pos[b][0] - R.pos[a][0] - av(a))} Tc " if b is not None else "") + cod(a) + " Tj" for a, b in zip(al, al[1:] + [None]))
        o = f"{e.pon_color(c)} BT {dentro} ET"
        # sin huecos, y con todos iguales
        media = sum(salto(a, b) for a, b in pares[:-1]) / max(1, len(pares) - 1)
        otras = {}
        for mal, h in (("pegadas", 0.0), ("parejas", media)):
            u, otras[mal] = R.pos[js[0]][0], {}
            for i in js:
                otras[mal][i] = u - R.pos[i][0]
                u += av(i) + h

        def pinta(q, mal, R=R, M=M, js=js, c=c, otras=otras, tz=tz):
            for i in js:
                q.letra(R.contornos(i, por(M, (1, 0, 0, 1, otras[mal][i] * tz, 0)) if mal else M), c)
        p.tira(alto, [R.contornos(i, M) for i in js], pinta, lambda B, o=o: o, ["pegadas", "parejas"])
