"""Las fuentes de las pruebas de texto (letras.py): lee los contornos de fuentes/letras.npz y escribe con ellos, desde cero, las clases
de fuente que caben en un PDF: TrueType, CFF (con nombres o con CIDs), OpenType, Type 1 y Type 3. Solo biblioteca estándar y numpy.

Cada página lleva sus propias fuentes, con las letras que usa y unas cuantas de más, en el orden que diga la semilla."""
import functools
import json
import math
import os
import struct

import numpy as np

import conforme
from conforme import _cff_index, _cff_num, _cff_off, _t1_cifra, _t1num

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "letras.npz")


@functools.lru_cache(1)
def _datos():
    d, ind = {}, {}
    for ruta in (RUTA, *(RUTA.replace("letras.npz", x) for x in ("ligaduras.npz", "unicode.npz"))):
        with np.load(ruta) as z:
            ind.update(json.loads(z["indice"].tobytes().decode()))
            d.update({k: z[k] for k in z.files if k != "indice"})
    return d, ind


def indice():
    return _datos()[1]


class Cara:
    """Una fuente Noto: sus letras y sus contornos, en unidades de la fuente."""

    def __init__(self, nombre):
        d, ind = _datos()
        i = ind[nombre]
        self.nombre, self.upem, self.sube, self.baja = nombre, i["upem"], i["sube"], i["baja"]
        self.letras, self.palabras, self.extra = i["letras"], i["palabras"], i["extra"]
        self.pts = np.cumsum(d[nombre + ":p"].astype(np.int32), 0)
        self.cl, self.av = d[nombre + ":c"], [int(x) for x in d[nombre + ":a"]]
        self.ini = np.concatenate([[0], np.cumsum(d[nombre + ":n"].astype(int))])
        self._seg, self._pol = {}, {}
        self.cubica = bool((self.cl & 2).any())

    def crudo(self, g):
        """[(puntos, clases)] de cada contorno."""
        a, b = self.ini[g], self.ini[g + 1]
        p, c, out, k = self.pts[a:b], self.cl[a:b], [], 0
        for f in np.flatnonzero(c & 4):
            out.append((p[k:f + 1], c[k:f + 1] & 3))
            k = f + 1
        return out

    def segmentos(self, g):
        """[(punto inicial, [("l", p) | ("q", c, p) | ("c", c1, c2, p)])] de cada contorno, cerrado."""
        if g not in self._seg:
            out = []
            for p, c in self.crudo(g):
                p, c = [tuple(map(float, x)) for x in p], list(c)
                if 1 in c:                      # las cuadráticas llevan puntos implícitos entre dos controles
                    q, k = [], []
                    for i, (x, t) in enumerate(zip(p, c)):
                        if t == 1 and c[i - 1] == 1:
                            q.append(((x[0] + p[i - 1][0]) / 2, (x[1] + p[i - 1][1]) / 2))
                            k.append(0)
                        q.append(x)
                        k.append(t)
                    p, c = q, k
                a = c.index(0)
                p, c = p[a:] + p[:a] + [p[a]], c[a:] + c[:a] + [0]
                s, i = [], 1
                while i < len(p):
                    if c[i] == 0:
                        if p[i] != p[i - 1]:
                            s.append(("l", p[i]))
                        i += 1
                    elif c[i] == 1:
                        s.append(("q", p[i], p[i + 1]))
                        i += 2
                    else:
                        s.append(("c", p[i], p[i + 1], p[i + 2]))
                        i += 3
                out.append((p[0], s))
            self._seg[g] = out
        return self._seg[g]

    def polis(self, g, n=10):
        """Los contornos como polígonos."""
        if g not in self._pol:
            t = (np.arange(1, n + 1) / n)[:, None]
            out = []
            for p0, segs in self.segmentos(g):
                v, a = [np.array([p0])], np.array(p0)
                for s in segs:
                    q = [np.array(x) for x in s[1:]]
                    if s[0] == "l":
                        v.append(q[0][None])
                    elif s[0] == "q":
                        v.append((1 - t) ** 2 * a + 2 * (1 - t) * t * q[0] + t ** 2 * q[1])
                    else:
                        v.append((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * q[0] + 3 * (1 - t) * t ** 2 * q[1] + t ** 3 * q[2])
                    a = q[-1]
                out.append(np.concatenate(v)[:-1])
            self._pol[g] = out
        return self._pol[g]

    def cubicas(self, g):
        """Los contornos con las cuadráticas pasadas a cúbicas (es la misma curva), en enteros."""
        out = []
        for p0, segs in self.segmentos(g):
            r = lambda p: (round(p[0]), round(p[1]))
            a, s = p0, []
            for x in segs:
                if x[0] == "q":
                    c, b = x[1:]
                    x = ("c", (a[0] + 2 * (c[0] - a[0]) / 3, a[1] + 2 * (c[1] - a[1]) / 3), (b[0] + 2 * (c[0] - b[0]) / 3, b[1] + 2 * (c[1] - b[1]) / 3), b)
                a = x[-1]
                s.append((x[0], *map(r, x[1:])))
            out.append((r(p0), s))
        return out

    def cuadraticas(self, g):
        """[(puntos, si está en la curva)] para una TrueType. Las cúbicas se parten en cuatro cuadráticas (menos de una unidad de error)."""
        out = []
        for p0, segs in self.segmentos(g):
            p, d, a = [p0], [1], np.array(p0)
            for s in segs:
                q = [np.array(x) for x in s[1:]]
                if s[0] == "l":
                    p.append(s[1]), d.append(1)
                elif s[0] == "q":
                    p += s[1:]
                    d += [0, 1]
                else:
                    f = lambda t: (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * q[0] + 3 * (1 - t) * t ** 2 * q[1] + t ** 3 * q[2]
                    df = lambda t: 3 * (1 - t) ** 2 * (q[0] - a) + 6 * (1 - t) * t * (q[1] - q[0]) + 3 * t ** 2 * (q[2] - q[1])
                    for k in range(4):
                        t0, t1 = k / 4, (k + 1) / 4
                        # el control que deja la cuadrática pegada a la cúbica en ese cuarto
                        c = (f(t0) + f(t1)) / 2 + (df(t0) - df(t1)) / 16
                        p += [tuple(c), tuple(f(t1))]
                        d += [0, 1]
                a = q[-1]
            if len(p) > 1 and max(abs(p[-1][0] - p[0][0]), abs(p[-1][1] - p[0][1])) < 0.01:
                p.pop(), d.pop()
            out.append((np.round(np.array(p)).astype(int), d))
        return out


@functools.lru_cache(None)
def cara(nombre):
    return Cara(nombre)


def _caja(c, glifos):
    t = [p for g in glifos if g >= 0 for p in c.polis(g)]
    t = np.concatenate(t) if t else np.zeros((1, 2))
    return [int(np.floor(v)) for v in t.min(0)] + [int(np.ceil(v)) for v in t.max(0)]


def _glifo_tt(conts):
    if not conts:
        return b""
    p = np.concatenate([q for q, _ in conts])
    d = [x for _, f in conts for x in f]
    dif = np.diff(p, axis=0, prepend=0)
    fin = np.cumsum([len(q) for q, _ in conts]) - 1
    b = (struct.pack(">5h", len(conts), *p.min(0), *p.max(0)) + struct.pack(">%dH" % len(fin), *fin) + b"\0\0" + bytes(d)
         + dif[:, 0].astype(">i2").tobytes() + dif[:, 1].astype(">i2").tobytes())
    return b + b"\0" * (-len(b) % 4)


def _cmap4(pares):
    """Una subtabla de formato 4 con esos (código, glifo)."""
    cod = sorted(pares) + [(0xFFFF, 0)]
    s, pot = len(cod), 1 << (len(cod).bit_length() - 1)
    h = lambda v: struct.pack(">%dH" % s, *v)
    return (struct.pack(">7H", 4, 16 + 8 * s, 0, 2 * s, 2 * pot, pot.bit_length() - 1, 2 * (s - pot)) + h([u for u, _ in cod]) + b"\0\0"
            + h([u for u, _ in cod]) + h([(g - u) % 65536 for u, g in cod]) + b"\0\0" * s)


def _cmap0(pares):
    """Una subtabla de formato 0, la de siempre en Mac: un byte por código."""
    t = bytearray(256)
    for u, g in pares:
        t[u] = g
    return struct.pack(">HHH", 0, 262, 0) + bytes(t)


def _tablas(c, glifos, sig=()):
    caja = _caja(c, glifos)
    av = [c.av[g] if g >= 0 else -g for g in glifos] + [0] * len(sig)
    izq = [int(min((q[:, 0].min() for q, _ in c.cuadraticas(g)), default=0)) if g >= 0 else 0 for g in glifos] + [0] * len(sig)
    n = len(av)
    return {b"head": struct.pack(">IIIIHHqqhhhhHHhhh", 0x10000, 0x10000, 0, 0x5F0F3CF5, 0x000B, c.upem, 0, 0, *caja, 0, 8, 2, 1, 0),
            b"hhea": struct.pack(">IhhhHhhhhhhhhhhhH", 0x10000, c.sube, c.baja, 0, max(av), caja[0], 0, caja[2], 1, 0, 0, 0, 0, 0, 0, 0, n),
            b"hmtx": b"".join(struct.pack(">Hh", a, i) for a, i in zip(av, izq)),
            b"name": struct.pack(">HHH", 0, 0, 6), b"post": struct.pack(">IIhhIIIII", 0x30000, 0, 0, 0, 0, 0, 0, 0, 0)}, n


def gsub(ligaduras):
    """La tabla con que una fuente dice qué letras seguidas se cambian por una ligadura: {(glifo, glifo...): ligadura}. En un PDF no pinta nada, porque
    ya va escrito el glifo que toca."""
    H = lambda *v: struct.pack(">%dH" % len(v), *v)
    primeras = sorted({k[0] for k in ligaduras})
    juegos = []
    for a in primeras:                          # la más larga, antes
        suyas = sorted(((k, g) for k, g in ligaduras.items() if k[0] == a), key=lambda x: -len(x[0]))
        cab, cuerpo = H(len(suyas)), b""
        for k, g in suyas:
            cab += H(2 + 2 * len(suyas) + len(cuerpo))
            cuerpo += H(g, len(k), *k[1:])
        juegos.append(cab + cuerpo)
    n = len(primeras)
    pos = 6 + 2 * n
    cobertura = H(1, n, *primeras)
    sub = H(1, pos, n) + b"".join(H(pos + len(cobertura) + sum(map(len, juegos[:i]))) for i in range(n)) + cobertura + b"".join(juegos)
    lookups = H(1, 4) + H(4, 0, 1, 8) + sub
    rasgos = H(1) + b"liga" + H(8) + H(0, 1, 0)
    idioma = H(4, 0) + H(0, 0xFFFF, 1, 0)
    escrituras = H(2) + b"DFLT" + H(14) + b"latn" + H(14 + len(idioma)) + idioma * 2
    return H(1, 0, 10, 10 + len(escrituras), 10 + len(escrituras) + len(rasgos)) + escrituras + rasgos + lookups


def truetype(c, glifos, cmaps=(), compuestos=False, mas=None):
    """Una TrueType con esos glifos, por orden (el 0 tiene que ser el .notdef; uno negativo es un espacio de ese ancho). `cmaps`: [((plataforma,
    codificación), [(código, glifo)])]. Con `compuestos`, los de varios contornos se montan con piezas, como las letras con acento."""
    cuerpos, piezas = [], []
    for g in glifos:
        q = c.cuadraticas(g) if g >= 0 else []
        if not compuestos or len(q) < 2:
            cuerpos.append(_glifo_tt(q))
            continue
        todo, b = np.concatenate([p for p, _ in q]), b""
        for k, (p, d) in enumerate(q):
            dx, dy = p.min(0)
            b += struct.pack(">HHhh", 0x0003 | (0x20 if k < len(q) - 1 else 0), len(glifos) + len(piezas), dx, dy)
            piezas.append(_glifo_tt([(p - (dx, dy), d)]))
        b = struct.pack(">5h", -1, *todo.min(0), *todo.max(0)) + b
        cuerpos.append(b + b"\0" * (-len(b) % 4))
    t, n = _tablas(c, glifos, piezas)
    todos = cuerpos + piezas
    m = max([sum(len(p) for p, _ in c.cuadraticas(g)) for g in glifos if g >= 0] + [1])
    k = max([len(c.cuadraticas(g)) for g in glifos if g >= 0] + [1])
    t.update({b"glyf": b"".join(todos) or b"\0\0\0\0", b"loca": struct.pack(">%dI" % (n + 1), *np.cumsum([0] + [len(b) for b in todos])),
              b"maxp": struct.pack(">I14H", 0x10000, n, m, k, m, k, 1, 0, 0, 0, 0, 0, 0, k, 1)})
    if cmaps:
        cab, cuerpo = struct.pack(">HH", 0, len(cmaps)), b""
        for (p, e), pares in sorted(cmaps):
            cab += struct.pack(">HHI", p, e, 4 + 8 * len(cmaps) + len(cuerpo))
            cuerpo += _cmap0(pares) if p == 1 else _cmap4(pares)
        t[b"cmap"] = cab + cuerpo
    t.update(mas or {})
    return conforme._sfnt(t)


def _curvas_cs(segs, a, num, tipo2):
    """Las órdenes de dibujo de un contorno, desde el punto `a`, con los atajos de siempre para rectas y curvas que salen derechas."""
    out = b""
    for s in segs:
        d, p = [], a
        for q in s[1:]:
            d += [q[0] - p[0], q[1] - p[1]]
            p = q
        a = p
        if s[0] == "l":
            if d == [0, 0]:
                continue
            out += num(d[0]) + b"\x06" if d[1] == 0 else num(d[1]) + b"\x07" if d[0] == 0 else num(d[0]) + num(d[1]) + b"\x05"
        elif d[1] == 0 and d[4] == 0:           # hvcurveto
            out += b"".join(map(num, (d[0], d[2], d[3], d[5]))) + b"\x1f"
        elif d[0] == 0 and d[5] == 0:           # vhcurveto
            out += b"".join(map(num, (d[1], d[2], d[3], d[4]))) + b"\x1e"
        else:
            out += b"".join(map(num, d)) + b"\x08"
    return out, a


def _charstring2(c, g, ancho, subrs, marcas):
    """El dibujo del glifo en Type 2. `ancho`: su avance menos el nominal, o None si es el de por defecto. `subrs`: (generales, propias), adonde
    van los contornos, o None. Con `marcas`, lleva también las pistas de grosor y su máscara, que hay que saber saltarse."""
    n = lambda v: _cff_num(int(v)) if abs(v) <= 32767 else None
    out, p = b"" if ancho is None else n(ancho), (0, 0)
    conts = c.cubicas(g) if g >= 0 else []
    if marcas and conts:
        t = np.concatenate(c.polis(g))
        (x0, y0), (x1, y1) = np.floor(t.min(0)).astype(int), np.ceil(t.max(0)).astype(int)
        out += n(y0) + n(y1 - y0) + b"\x12" + n(x0) + n(x1 - x0) + b"\x13\xc0"       # hstemhm; vstemhm, implícito en la máscara
    for k, (a, segs) in enumerate(conts):
        d, fin = _curvas_cs(segs, a, n, True)
        out += n(a[0] - p[0]) + n(a[1] - p[1]) + b"\x15"
        if subrs and len(d) > 12 and len(subrs[k % 2]) < 214:
            out += n(len(subrs[k % 2]) - 107) + (b"\x1d" if k % 2 == 0 else b"\x0a")
            subrs[k % 2].append(d + b"\x0b")
        else:
            out += d
        p = fin
    return out + b"\x0e"


def cff(c, glifos, nombre, cids=None, nombres=None, codigos=None, subrs=False, marcas=False, orden="Identity"):
    """Una CFF con esos glifos. Con `cids`, de las de CIDs (cids[i] es el del glifo i); si no, con `nombres` y, si se dan, los `codigos` de su
    codificación propia."""
    ss = ([], []) if subrs else None
    av = [c.av[g] if g >= 0 else -g for g in glifos]
    comun = max(set(av), key=av.count)
    nominal = 500
    cs = _cff_index([_charstring2(c, g, None if a == comun else a - nominal, ss, marcas) for g, a in zip(glifos, av)])
    gsubr, propias = _cff_index(ss[0]) if ss else _cff_index([]), _cff_index(ss[1]) if ss and ss[1] else b""
    priv = _cff_num(comun) + b"\x14" + _cff_num(nominal) + b"\x15"
    if propias:
        k = len(priv) + 6                       # /Subrs, en cinco bytes, para que no cambie de tamaño
        priv += _cff_off(k) + b"\x13"
    cab, nom, caja = bytes([1, 0, 4, 4]), _cff_index([nombre.encode()]), b"".join(map(_cff_num, _caja(c, glifos))) + b"\x05"
    n = len(glifos)
    matriz = b"" if c.upem == 1000 else None
    assert matriz is not None
    if cids is None:
        cad = _cff_index([x.encode() for x in nombres[1:]])
        juego = b"\0" + struct.pack(">%dH" % (n - 1), *range(391, 390 + n))
        cod = b"" if codigos is None else bytes([0, n - 1]) + bytes(codigos[1:])
        sel = fda = b""
    else:
        cad, cod = _cff_index([b"Adobe", orden.encode()]), b""
        juego = b"\0" + struct.pack(">%dH" % (n - 1), *cids[1:])
        sel = b"\3" + struct.pack(">HHBH", 1, 0, 0, n)
        fda = None

    def monta(v):
        top = b"" if cids is None else _cff_num(391) + _cff_num(392) + _cff_num(0) + b"\x0c\x1e" + _cff_num(max(cids) + 1) + b"\x0c\x22"
        top += caja + _cff_off(v["juego"]) + b"\x0f" + _cff_off(v["cs"]) + b"\x11"
        if cids is None:
            top += (_cff_off(v["cod"]) + b"\x10" if cod else b"") + _cff_off(len(priv)) + _cff_off(v["priv"]) + b"\x12"
            fd = b""
        else:
            top += _cff_off(v["fda"]) + b"\x0c\x24" + _cff_off(v["sel"]) + b"\x0c\x25"
            fd = _cff_index([_cff_off(len(priv)) + _cff_off(v["priv"]) + b"\x12"])
        out, pos = cab + nom + _cff_index([top]) + cad + gsubr, {}
        for k, d in (("juego", juego), ("cod", cod), ("sel", sel), ("cs", cs), ("fda", fd), ("priv", priv + propias)):
            pos[k] = len(out)
            out += d
        return out, pos

    _, pos = monta(dict.fromkeys(("juego", "cod", "sel", "cs", "fda", "priv"), 0))
    return monta(pos)[0]


def opentype(c, glifos, tabla_cff, cmaps=()):
    """La CFF metida en un fichero OpenType."""
    t, n = _tablas(c, glifos)
    t[b"CFF "] = tabla_cff
    t[b"maxp"] = struct.pack(">IH", 0x5000, n)
    cab, cuerpo = struct.pack(">HH", 0, len(cmaps)), b""
    for (p, e), pares in sorted(cmaps):
        cab += struct.pack(">HHI", p, e, 4 + 8 * len(cmaps) + len(cuerpo))
        cuerpo += _cmap4(pares)
    t[b"cmap"] = cab + cuerpo
    d = conforme._sfnt(t)
    return b"OTTO" + d[4:]          # la suma de control de la cabecera cambia, y nadie la mira


def type1(c, glifos, nombre, nombres, codigos):
    """Una Type 1 de las de antes (FontFile): (programa, longitud de cada parte)."""
    def cs(g):
        ancho = c.av[g] if g >= 0 else -g
        out, p = _t1num(0) + _t1num(ancho) + b"\x0d", (0, 0)
        for a, segs in (c.cubicas(g) if g >= 0 else []):
            d, fin = _curvas_cs(segs, a, _t1num, False)
            out += _t1num(a[0] - p[0]) + _t1num(a[1] - p[1]) + b"\x15" + d + b"\x09"
            p = fin
        return _t1_cifra(b"\0\0\0\0" + out + b"\x0e")
    letras = b"".join(b"/%s %d RD " % (m.encode(), len(d)) + d + b" ND\n" for m, d in ((m, cs(g)) for m, g in zip(nombres, glifos)))
    cuerpo = (b"dup /Private 15 dict dup begin\n/RD {string currentfile exch readstring pop} executeonly def\n/ND {noaccess def} executeonly def\n"
              b"/NP {noaccess put} executeonly def\n/BlueValues [] def\n/MinFeature {16 16} def\n/password 5839 def\n/lenIV 4 def\n/Subrs 0 array def\n"
              b"2 index /CharStrings %d dict dup begin\n" % len(glifos) + letras +
              b"end end\nreadonly put\nput\ndup /FontName get exch definefont pop\nmark currentfile closefile\n")
    eexec = _t1_cifra(b"\x80\0\0\0" + cuerpo, r=55665)
    claro = (b"%%!PS-AdobeFont-1.0: %s 001.000\n11 dict dup begin\n/FontInfo 3 dict dup begin /FullName (%s) def /FamilyName (%s) def /ItalicAngle 0 def end def\n"
             b"/FontName /%s def\n/PaintType 0 def\n/FontType 1 def\n/FontMatrix [0.001 0 0 0.001 0 0] readonly def\n/FontBBox {%d %d %d %d} readonly def\n"
             % (nombre.encode(), nombre.encode(), nombre.encode(), nombre.encode(), *_caja(c, glifos))
             + b"/Encoding 256 array\n0 1 255 {1 index exch /.notdef put} for\n"
             + b"".join(b"dup %d /%s put\n" % (k, m.encode()) for k, m in zip(codigos[1:], nombres[1:])) + b"readonly def\ncurrentfile eexec\n")
    cola = b"\n" + (b"0" * 64 + b"\n") * 8 + b"cleartomark\n"
    return claro + eexec + cola, (len(claro), len(eexec), len(cola))


def procedimiento(c, g, k=1.0):
    """El glifo como procedimiento de una Type 3."""
    n = lambda *v: " ".join("%d" % x if x == int(x) else "%.4f" % x for x in v)
    q = lambda p: (p[0] * k, p[1] * k)
    x0, y0, x1, y1 = _caja(c, [g]) if g >= 0 else (0, 0, 0, 0)
    out = ["%s 0 %s d1" % (n((c.av[g] if g >= 0 else -g) * k), n(x0 * k, y0 * k, x1 * k, y1 * k))]
    for a, segs in (c.cubicas(g) if g >= 0 else []):
        out.append(n(*q(a)) + " m")
        for s in segs:
            out.append(n(*(v for p in s[1:] for v in q(p))) + (" l" if s[0] == "l" else " c"))
        out.append("h")
    return " ".join(out + (["f"] if len(out) > 1 else []))


# --- las mismas letras, escritas de las maneras más enrevesadas que admite cada formato (segunda tanda de Texto, 30-12-2026) ----------------

def _macizos(c, g, cuantos=3, paso=10):
    """Puntos de dentro de la letra, lejos del borde: [(x, y, distancia, vueltas del contorno alrededor)]."""
    import corrientes
    x0, y0, x1, y1 = _caja(c, [g])
    w, h = (x1 - x0) // paso + 3, (y1 - y0) // paso + 3
    f, k, m = corrientes.zona([(p - (x0 - paso, y0 - paso)) / paso for p in c.polis(g)], w, h)
    t = np.zeros((h, w), bool)
    t[f:f + m.shape[0], k:k + m.shape[1]] = m
    d, z = np.zeros(t.shape, int), t
    while z.any():                              # cuántas veces se puede pelar
        d += z
        q = np.pad(z, 1)
        z = z & q[:-2, 1:-1] & q[2:, 1:-1] & q[1:-1, :-2] & q[1:-1, 2:] & q[:-2, :-2] & q[2:, 2:] & q[:-2, 2:] & q[2:, :-2]
    out = []
    for _ in range(cuantos):
        j, i = np.unravel_index(int(d.argmax()), d.shape)
        r = int(d[j, i])
        if r < 3:
            break
        x, y, v = x0 + (i - 0.5) * paso, y0 + (j - 0.5) * paso, 0
        for p in c.polis(g):                    # las vueltas, por los cruces con la semirrecta hacia la derecha
            a, b = p, np.roll(p, -1, 0)
            s = (a[:, 1] <= y) != (b[:, 1] <= y)
            xs = a[s, 0] + (y - a[s, 1]) * (b[s, 0] - a[s, 0]) / (b[s, 1] - a[s, 1])
            v += int(np.where(b[s, 1] > a[s, 1], 1, -1)[xs > x].sum())
        out.append((round(x), round(y), (r - 1) * paso, v))
        d[max(0, j - 2 * r):j + 2 * r + 1, max(0, i - 2 * r):i + 2 * r + 1] = 0
    return out


def _rombo(x, y, r, v):
    p = [(x + r, y), (x, y + r), (x - r, y), (x, y - r)]
    return p if v > 0 else p[::-1]


def _glifo_apretado(conts):
    """El glifo como lo guardan las fuentes de verdad: distancias de un byte, marcas repetidas, y contornos que empiezan fuera de la curva."""
    q = []
    for p, d in conts:
        i = next((k for k, x in enumerate(d) if not x), 0)
        q.append((np.roll(p, -i, 0), list(d[i:]) + list(d[:i])))
    p, d = np.concatenate([x for x, _ in q]), [v for _, x in q for v in x]
    dif = np.diff(p, axis=0, prepend=0)
    xs, ys, marcas = b"", b"", []
    for (dx, dy), en in zip(dif.tolist(), d):
        m = 1 if en else 0
        for v, corta, igual, eje in ((dx, 2, 16, 0), (dy, 4, 32, 1)):
            if v == 0:
                m, b = m | igual, b""
            elif abs(v) < 256:
                m, b = m | corta | (igual if v > 0 else 0), bytes([abs(v)])
            else:
                b = struct.pack(">h", v)
            if eje:
                ys += b
            else:
                xs += b
        marcas.append(m)
    f, i = b"", 0
    while i < len(marcas):
        j = i
        while j + 1 < len(marcas) and marcas[j + 1] == marcas[i] and j - i < 255:
            j += 1
        f += bytes([marcas[i] | 8, j - i]) if j > i else bytes([marcas[i]])
        i = j + 1
    b = struct.pack(">5h", len(q), *p.min(0), *p.max(0)) + struct.pack(">%dH" % len(q), *(np.cumsum([len(x) for x, _ in q]) - 1)) + b"\0\0" + f + xs + ys
    return b + b"\0" * (-len(b) % 4)


def truetype_retorcida(c, glifos, cmaps=()):
    """Las letras de varios contornos, montadas en dos pisos, con piezas giradas, en espejo o a doble tamaño que la matriz deja en su sitio; y dentro de
    los trazos, contornos de más, que con la regla no nula (la de TrueType) no se ven, y con la par-impar abren un agujero."""
    n0, piezas, cuerpos = len(glifos), [], []
    # (matriz con que se guarda la pieza, la inversa en 2.14, marca)
    formas = [((-1, 0, 0, -1), (-1,), 0x0008), ((-1, 0, 0, 1), (-1, 1), 0x0040), ((0, 1, -1, 0), (0, -1, 1, 0), 0x0080), ((2, 0, 0, 2), (0.5,), 0x0008)]

    def nueva(b, puntos, conts):
        piezas.append((b, puntos, conts))
        return n0 + len(piezas) - 1

    def monta(partes, todo):
        b = struct.pack(">5h", -1, *todo.min(0), *todo.max(0))
        for k, (num, marca, m, d) in enumerate(partes):
            b += struct.pack(">HHhh", 0x1003 | marca | (0x20 if k < len(partes) - 1 else 0), num, *d) + b"".join(struct.pack(">h", round(v * 16384)) for v in m)
        return b + b"\0" * (-len(b) % 4)

    for i, g in enumerate(glifos):
        q = c.cuadraticas(g) if g >= 0 else []
        if not q:
            cuerpos.append(b"")
            continue
        q = q + [(np.array(_rombo(x, y, r, v)), [1] * 4) for x, y, r, v in _macizos(c, g) if v]
        if len(q) < 2:
            cuerpos.append(_glifo_apretado(q))
            continue
        todo, partes = np.concatenate([p for p, _ in q]), []
        for k, (p, d) in enumerate(q):
            (a, b_, cc, dd), inv, marca = formas[(i + k) % 4]
            p2 = np.stack([a * p[:, 0] + cc * p[:, 1], b_ * p[:, 0] + dd * p[:, 1]], 1)
            partes.append((nueva(_glifo_apretado([(p2, d)]), len(p), 1), marca, inv, (0, 0)))
        if len(partes) > 2:                     # el segundo piso: todas menos la primera, corridas y vueltas a su sitio
            resto = np.concatenate([p for p, _ in q[1:]])
            dx, dy = 37, -53
            num = nueva(monta([(a, b_, m, (dx, dy)) for a, b_, m, _ in partes[1:]], resto + (dx, dy)), 0, 0)
            partes = [partes[0], (num, 0, (), (-dx, -dy))]
        cuerpos.append(monta(partes, todo))
    t, n = _tablas(c, glifos, piezas)
    # el margen izquierdo de cada pieza, el suyo: hay quien la coloca con él
    t[b"hmtx"] = t[b"hmtx"][:4 * n0] + b"".join(struct.pack(">H", 0) + b[2:4] for b, _, _ in piezas)
    todos = cuerpos + [b for b, _, _ in piezas]
    m = max([sum(len(p) for p, _ in c.cuadraticas(g)) + 12 for g in glifos if g >= 0] + [1])
    k = max([len(c.cuadraticas(g)) + 3 for g in glifos if g >= 0] + [1])
    # el /loca corto, que es el de casi todas
    corto = sum(map(len, todos)) < 131000
    pos = np.cumsum([0] + [len(b) for b in todos])
    h = t[b"head"]
    t.update({b"head": h[:50] + struct.pack(">h", 0 if corto else 1) + h[52:], b"glyf": b"".join(todos) or b"\0\0\0\0",
              b"loca": struct.pack(">%d%s" % (n + 1, "H" if corto else "I"), *(pos // 2 if corto else pos)),
              b"maxp": struct.pack(">I14H", 0x10000, n, m, k, m, k, 2, 0, 0, 0, 0, 0, 0, k, 2)})
    if cmaps:
        cab, cuerpo = struct.pack(">HH", 0, len(cmaps)), b""
        for (p, e), pares in sorted(cmaps):
            cab += struct.pack(">HHI", p, e, 4 + 8 * len(cmaps) + len(cuerpo))
            cuerpo += _cmap4(pares)
        t[b"cmap"] = cab + cuerpo
    return conforme._sfnt(t)


def _num_raro(v, k):
    """El mismo número en Type 2, de otras maneras: en 16.16 o como cuenta."""
    n = _cff_num
    v = int(v)
    if k == 0:
        return b"\xff" + struct.pack(">i", v * 65536)
    if k == 1:
        return n(v + 40) + n(40) + b"\x0c\x0b"          # sub
    if k == 2 and abs(v) < 9000:
        return n(3 * v) + n(3) + b"\x0c\x0c"            # div
    if k == 3:
        return n(-v) + b"\x0c\x0e"                      # neg
    return n(v)


def _charstring2_raro(c, g, ancho, subrs, vez, k=1, cuentas=False):
    """El dibujo con todo el surtido de órdenes de Type 2: curvas de cada familia, encadenadas, flex, y algún número hecho con cuentas. `k`: las
    unidades de la fuente, por cuánto van multiplicadas."""
    cuenta = [vez]

    def num(v):
        cuenta[0] += 1
        return _num_raro(v, cuenta[0] % 29) if cuenta[0] % 29 < (4 if cuentas else 1) else _cff_num(int(v))
    nn = lambda *vs: b"".join(map(num, vs))
    out, a = b"" if ancho is None else _cff_num(ancho), (0, 0)
    conts = c.cubicas(g) if g >= 0 else []
    conts = [((p[0] * k, p[1] * k), [(s[0], *((q[0] * k, q[1] * k) for q in s[1:])) for s in segs]) for p, segs in conts]
    if conts:
        t = [q for p, segs in conts for s in segs for q in s[1:]] + [p for p, _ in conts]
        y0, y1, x0, x1 = min(q[1] for q in t), max(q[1] for q in t), min(q[0] for q in t), max(q[0] for q in t)
        # tres pistas a lo alto y dos a lo ancho, y una máscara de un byte
        out += b"".join(map(_cff_num, (y0, 10, max(1, (y1 - y0) // 2 - 20), 10, max(1, (y1 - y0) // 3), 10))) + b"\x12" + b"".join(map(_cff_num, (x0, 10, max(1, (x1 - x0) // 2), 10))) + b"\x13\xf8"
    for j, (ini, segs) in enumerate(conts):
        dx, dy = ini[0] - a[0], ini[1] - a[1]
        out += nn(dx) + b"\x16" if dy == 0 else nn(dy) + b"\x04" if dx == 0 else nn(dx, dy) + b"\x15"
        d, a = [], ini
        for s in segs:                          # a distancias
            v, p = [], a
            for q in s[1:]:
                v += [q[0] - p[0], q[1] - p[1]]
                p = q
            a = p
            if any(v):
                d.append(v)
        cuerpo, i = b"", 0
        while i < len(d):
            v = d[i]
            if len(v) == 2:
                m = i
                while m < len(d) and len(d[m]) == 2 and m - i < 16:
                    m += 1
                tramo = d[i:m]
                alterna = [("h" if x[1] == 0 else "v" if x[0] == 0 else "") for x in tramo]
                z = 0
                while z < len(tramo) and alterna[z] and (z == 0 or alterna[z] != alterna[z - 1]):
                    z += 1
                if z:                           # hlineto o vlineto con toda la escalera
                    cuerpo += nn(*(x[0] + x[1] for x in tramo[:z])) + (b"\x06" if alterna[0] == "h" else b"\x07")
                    i += z
                    continue
                z = next((q for q, w in enumerate(alterna) if w), len(tramo))
                if i + z < len(d) and len(d[i + z]) == 6 and z == len(tramo):   # rectas y una curva: rlinecurve
                    cuerpo += nn(*(w for x in tramo[:z] for w in x), *d[i + z]) + b"\x19"
                    i += z + 1
                    continue
                cuerpo += nn(*(w for x in tramo[:z] for w in x)) + b"\x05"
                i += z
                continue
            m = i
            while m < len(d) and len(d[m]) == 6 and m - i < 6:
                m += 1
            tramo = d[i:m]
            # la alternancia de tangentes: hvcurveto y vhcurveto encadenadas
            z, modo = 0, "h" if v[1] == 0 else "v" if v[0] == 0 else ""
            if modo:
                q = modo
                while z < len(tramo) and tramo[z][1 if q == "h" else 0] == 0 and tramo[z][4 if q == "h" else 5] == 0:
                    z, q = z + 1, "v" if q == "h" else "h"
            if z:
                ar, q = [], modo
                for x in tramo[:z]:
                    ar += [x[0], x[2], x[3], x[5]] if q == "h" else [x[1], x[2], x[3], x[4]]
                    q = "v" if q == "h" else "h"
                cuerpo += nn(*ar) + (b"\x1f" if modo == "h" else b"\x1e")
                i += z
                continue
            if v[1] == 0 and v[0] != 0 and z == 0:              # empieza a lo ancho y no acaba derecha: con el argumento suelto
                cuerpo += nn(v[0], v[2], v[3], v[5], v[4]) + b"\x1f"
                i += 1
                continue
            if v[0] == 0:
                cuerpo += nn(v[1], v[2], v[3], v[4], v[5]) + b"\x1e"
                i += 1
                continue
            if v[5] == 0:                       # hhcurveto, con el arranque torcido
                cuerpo += nn(v[1], v[0], v[2], v[3], v[4]) + b"\x1b"
                i += 1
                continue
            if v[4] == 0:                       # vvcurveto
                cuerpo += nn(v[0], v[1], v[2], v[3], v[5]) + b"\x1a"
                i += 1
                continue
            if len(tramo) >= 2:                 # dos curvas en un flex
                cuerpo += nn(*tramo[0], *tramo[1], 50) + b"\x0c\x23"
                i += 2
                continue
            if m < len(d) and len(d[m]) == 2 and len(tramo) == m - i:           # curvas y una recta: rcurveline
                cuerpo += nn(*(w for x in tramo for w in x), *d[m]) + b"\x18"
                i = m + 1
                continue
            cuerpo += nn(*v) + b"\x08"
            i += 1
        if subrs is not None and len(cuerpo) > 12 and len(subrs) < 210:
            out += _cff_num(len(subrs) - 107) + b"\x0a"
            subrs.append(cuerpo + b"\x0b")
        else:
            out += cuerpo
    return out + b"\x0e"


def cff_partida(c, glifos, nombre, cids, cuentas=False):
    """Una CFF de las de CIDs hecha de tres, como las de verdad: cada parte con su matriz, su ancho nominal y sus subrutinas (la número 0 de cada una
    es otra), y las letras escritas con todas las curvas de Type 2. Con `cuentas`, algunos números van sin hacer: 14 - 4, 21 / 3."""
    n, escalas = len(glifos), (1, 2, 5)
    av = [c.av[g] if g >= 0 else -g for g in glifos]
    de = [i % 3 for i in range(n)]
    subrs, cs = [[], [], []], []
    for i, g in enumerate(glifos):
        f = de[i]
        cs.append(_charstring2_raro(c, g, av[i] * escalas[f] - 300 * (f + 1), subrs[f], 7 * i, escalas[f], cuentas))
    real = lambda t: b"\x1e" + bytes(int(a + b, 16) for a, b in zip(*[iter((lambda s: s + "f" * (2 - len(s) % 2))("".join({".": "a", "-": "e"}.get(x, x) for x in t)))] * 2))
    privs = []
    for f in range(3):
        p = _cff_num(1000) + b"\x14" + _cff_num(300 * (f + 1)) + b"\x15"
        if subrs[f]:
            p += _cff_off(len(p) + 6) + b"\x13"
            privs.append((len(p), p + _cff_index(subrs[f])))
        else:
            privs.append((len(p), p))
    cab, nom, caja = bytes([1, 0, 4, 4]), _cff_index([nombre.encode()]), b"".join(map(_cff_num, _caja(c, glifos))) + b"\x05"
    cad = _cff_index([b"Adobe", b"Identity"] + [b"Parte%d" % f for f in range(3)])
    # el juego, por tramos (formato 2) y el reparto, glifo a glifo (formato 0)
    juego, i = b"\2", 1
    while i < n:
        j = i
        while j + 1 < n and cids[j + 1] == cids[j] + 1:
            j += 1
        juego += struct.pack(">HH", cids[i], j - i)
        i = j + 1
    sel, csi = b"\0" + bytes(de), _cff_index(cs)

    def monta(v):
        top = _cff_num(391) + _cff_num(392) + _cff_num(0) + b"\x0c\x1e" + _cff_num(max(cids) + 1) + b"\x0c\x22" + caja
        # la matriz de la fuente, dicha, y la de cada parte, respecto a ella: si no se dice, no todos la dan por puesta
        top += real("0.001") + _cff_num(0) * 2 + real("0.001") + _cff_num(0) * 2 + b"\x0c\x07"
        top += _cff_off(v["juego"]) + b"\x0f" + _cff_off(v["cs"]) + b"\x11" + _cff_off(v["fda"]) + b"\x0c\x24" + _cff_off(v["sel"]) + b"\x0c\x25"
        fd = _cff_index([_cff_num(393 + f) + b"\x0c\x26" + real("%.6f" % (1 / e)) + _cff_num(0) + _cff_num(0) + real("%.6f" % (1 / e)) + _cff_num(0) + _cff_num(0) + b"\x0c\x07"
                         + _cff_off(privs[f][0]) + _cff_off(v["priv%d" % f]) + b"\x12" for f, e in enumerate(escalas)])
        out, pos = cab + nom + _cff_index([top]) + cad + _cff_index([]), {}
        for k, d in (("juego", juego), ("sel", sel), ("cs", csi), ("fda", fd), *(("priv%d" % f, privs[f][1]) for f in range(3))):
            pos[k] = len(out)
            out += d
        return out, pos
    _, pos = monta(dict.fromkeys(("juego", "cs", "fda", "sel", "priv0", "priv1", "priv2"), 0))
    return monta(pos)[0]


ACENTOS = {"\u0300": ("grave", 193), "\u0301": ("acute", 194), "\u0302": ("circumflex", 195), "\u0303": ("tilde", 196), "\u0308": ("dieresis", 200),
           "\u030a": ("ring", 202), "\u0327": ("cedilla", 203)}


def type1_montada(c, letras, nombre, cods):
    """Una Type 1 como las de antes: las letras con acento, montadas con `seac`; las curvas, con flex; pistas que cambian a mitad de letra; números con
    `div`, y subrutinas. `letras`: {letra: glifo}; `cods`: {letra: código}. Devuelve el programa, sus partes y el nombre de cada letra."""
    import unicodedata
    n, r = _t1num, lambda v: (round(v[0]), round(v[1]))
    subrs = [n(3) + n(0) + b"\x0c\x10\x0c\x11\x0c\x11\x0c\x21\x0b", n(0) + n(1) + b"\x0c\x10\x0b", n(0) + n(2) + b"\x0c\x10\x0b", b"\x0b",
             n(1) + n(3) + b"\x0c\x10\x0c\x11\x0a\x0b"]
    nom, cs, cuenta = {}, {}, [0]

    def num(v):
        cuenta[0] += 1
        return n(v * 7) + n(7) + b"\x0c\x0c" if cuenta[0] % 17 == 0 and abs(v) < 4000 else n(v)

    def dibuja(conts, ancho, corre=(0, 0)):
        conts = [((p[0] + corre[0], p[1] + corre[1]), [(s[0], *((q[0] + corre[0], q[1] + corre[1]) for q in s[1:])) for s in g]) for p, g in conts]
        sb = min([p[0] for p, _ in conts] + [0])
        ys = [p[1] for p, _ in conts] or [0]
        out, a = n(sb) + n(ancho) + b"\x0d" + n(min(ys)) + n(20) + b"\x01" + n(0) + n(30) + b"\x03", (sb, 0)
        for k, (p, segs) in enumerate(conts):
            if k:                               # otras pistas, por la subrutina 4
                subrs.append(n(min(ys)) + n(10 + k) + b"\x01\x0b")
                out += n(len(subrs) - 1) + n(4) + b"\x0a"
            dx, dy = p[0] - a[0], p[1] - a[1]
            out += num(dx) + b"\x16" if dy == 0 else num(dy) + b"\x04" if dx == 0 else num(dx) + num(dy) + b"\x15"
            a, i = p, 0
            while i < len(segs):
                s = segs[i]
                if s[0] == "c" and i + 1 < len(segs) and segs[i + 1][0] == "c" and cuenta[0] % 3 != 1:
                    q = [*s[1:], *segs[i + 1][1:]]
                    ref = (q[2][0], a[1])       # el punto de apoyo
                    v = [(ref[0] - a[0], ref[1] - a[1]), (q[0][0] - ref[0], q[0][1] - ref[1])] + [(q[j][0] - q[j - 1][0], q[j][1] - q[j - 1][1]) for j in range(1, 6)]
                    out += n(1) + b"\x0a" + b"".join(n(x) + n(y) + b"\x15" + n(2) + b"\x0a" for x, y in v) + n(50) + n(q[5][0]) + n(q[5][1]) + n(0) + b"\x0a"
                    a, i = q[5], i + 2
                    cuenta[0] += 1
                    continue
                d, a = _curvas_cs([s], a, num, False)
                out += d
                i += 1
            out += b"\x09"
        return out + b"\x0e", sb

    def base(u, g=None):
        """Una letra sin montar; devuelve su margen izquierdo."""
        m = nom.setdefault(u, u if u.isascii() and u.isalpha() else {" ": "space"}.get(u, "uni%04X" % ord(u)))
        if m not in cs:
            g = c.letras.get(u) if g is None else g
            cs[m] = dibuja(c.cubicas(g) if g >= 0 else [], c.av[g] if g >= 0 else -g)
        return cs[m][1]

    montadas = 0
    for u, g in letras.items():
        d = unicodedata.normalize("NFD", u)
        if len(d) == 2 and d[1] in ACENTOS and d[0] in c.letras:
            b, todo = c.cubicas(c.letras[d[0]]), c.cubicas(g)
            resto = [x for x in todo if x not in b]
            m, cod = ACENTOS[d[1]]
            if len(resto) == len(todo) - len(b) and resto:
                x0, y0 = resto[0][0]
                forma = [((p[0] - x0, p[1] - y0), [(s[0], *((q[0] - x0, q[1] - y0) for q in s[1:])) for s in e]) for p, e in resto]
                if m not in cs:                 # el acento, dibujado en otro sitio: lo coloca la letra que lo usa
                    cs[m] = (*dibuja(forma, 300, (90, 500)), forma)
                if cs[m][2] == forma:
                    sb = base(d[0])
                    nom[u] = "%sCon%s" % (d[0], m)
                    cs[nom[u]] = (n(sb) + n(c.av[g]) + b"\x0d" + n(cs[m][1]) + n(x0 - 90 - sb + cs[m][1]) + n(y0 - 500) + n(ord(d[0])) + n(cod) + b"\x0c\x06", sb)
                    montadas += 1
                    continue
        base(u, g)
    cs[".notdef"] = (n(0) + n(500) + b"\x0d\x0e", 0)
    cifra = lambda d: _t1_cifra(b"\0\0\0\0" + d)
    ls = b"".join(b"/%s %d -| " % (m.encode(), len(d)) + d + b" |-\n" for m, d in ((m, cifra(x[0])) for m, x in cs.items()))
    ss = b"".join(b"dup %d %d -| " % (i, len(d)) + d + b" |\n" for i, d in enumerate(map(cifra, subrs)))
    cuerpo = (b"dup /Private 16 dict dup begin\n/-| {string currentfile exch readstring pop} executeonly def\n/|- {noaccess def} executeonly def\n"
              b"/| {noaccess put} executeonly def\n/BlueValues [-15 0 700 715] def\n/StdHW [40] def\n/StdVW [80] def\n/MinFeature {16 16} def\n/password 5839 def\n"
              b"/OtherSubrs [{} {} {} {systemdict /internaldict known not {pop 3} {1183615869 systemdict /internaldict get exec dup /startlock known {/startlock get exec} "
              b"{dup /strtlck known {/strtlck get exec} {pop 3} ifelse} ifelse} ifelse} executeonly] noaccess def\n"
              b"/Subrs %d array\n" % len(subrs) + ss + b"|-\n2 index /CharStrings %d dict dup begin\n" % len(cs) + ls +
              b"end end\nreadonly put\nnoaccess put\ndup /FontName get exch definefont pop\nmark currentfile closefile\n")
    eexec = _t1_cifra(b"\x80\0\0\0" + cuerpo, r=55665)
    claro = (b"%%!PS-AdobeFont-1.0: %s 001.000\n%%%%CreationDate: 1994\n11 dict begin\n/FontInfo 3 dict dup begin /FullName (%s) readonly def /FamilyName (%s) readonly def /ItalicAngle 0 def end readonly def\n"
             b"/FontName /%s def\n/PaintType 0 def\n/FontType 1 def\n/FontMatrix [0.001 0 0 0.001 0 0] readonly def\n/FontBBox {%d %d %d %d} readonly def\n"
             % (nombre.encode(), nombre.encode(), nombre.encode(), nombre.encode(), *_caja(c, letras.values()))
             + b"/Encoding 256 array\n0 1 255 {1 index exch /.notdef put} for\n" + b"".join(b"dup %d /%s put\n" % (k, nom[u].encode()) for u, k in cods.items())
             + b"readonly def\ncurrentdict end\ncurrentfile eexec\n")
    cola = b"\n" + (b"0" * 64 + b"\n") * 8 + b"cleartomark\n"
    return claro + eexec + cola, (len(claro), len(eexec), len(cola)), nom, montadas


def mapa_de_bits(c, g, por_em):
    """El glifo de una Type 3 como los que hacía TeX: una máscara de un bit. (procedimiento, en milésimas)"""
    import corrientes
    an = c.av[g] if g >= 0 else -g
    if g < 0 or not c.polis(g):
        return b"%d 0 0 0 0 0 d1" % an
    e = por_em / c.upem
    x0, y0, x1, y1 = (math.floor(v * e) - 1 if i < 2 else math.ceil(v * e) + 1 for i, v in enumerate(_caja(c, [g])))
    w, h = x1 - x0, y1 - y0
    f, k, m = corrientes.zona([np.stack([p[:, 0] * e - x0, y1 - p[:, 1] * e], 1) for p in c.polis(g)], w, h)
    t = np.zeros((h, w), bool)
    t[f:f + m.shape[0], k:k + m.shape[1]] = m
    datos = np.packbits(~t, axis=1).tobytes()               # con /Decode [0 1], los ceros pintan
    u = 1 / e
    return (b"%d 0 %d %d %d %d d1 q %.4f 0 0 %.4f %.4f %.4f cm BI /W %d /H %d /IM true /BPC 1 /F /AHx ID " % (an, *_caja(c, [g]), w * u, h * u, x0 * u, y0 * u, w, h)
            + datos.hex().encode() + b"> EI Q")
