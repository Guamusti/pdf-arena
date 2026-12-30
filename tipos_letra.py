"""Las fuentes de las pruebas de texto (letras.py): lee los contornos de fuentes/letras.npz y escribe con ellos, desde cero, las clases
de fuente que caben en un PDF: TrueType, CFF (con nombres o con CIDs), OpenType, Type 1 y Type 3. Solo biblioteca estándar y numpy.

Cada página lleva sus propias fuentes, con las letras que usa y unas cuantas de más, en el orden que diga la semilla."""
import functools
import json
import os
import struct

import numpy as np

import conforme
from conforme import _cff_index, _cff_num, _cff_off, _t1_cifra, _t1num

RUTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "letras.npz")


@functools.lru_cache(1)
def _datos():
    d = np.load(RUTA)
    return d, json.loads(d["indice"].tobytes().decode())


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


def truetype(c, glifos, cmaps=(), compuestos=False):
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


def cff(c, glifos, nombre, cids=None, nombres=None, codigos=None, subrs=False, marcas=False):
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
        cad, cod = _cff_index([b"Adobe", b"Identity"]), b""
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
