"""Lo común de las pruebas de texto (letras.py, letras_mas.py): la letra, la fuente dentro del PDF y la página, con su respuesta."""
import functools
import json
import math
import os
import random
import struct

import numpy as np

import corrientes
import tipos_letra
from corrientes import nums, por, red
from tipos_letra import cara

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
LIGADAS = dict(zip("ﬀﬁﬂﬃﬄ", ("ff", "fi", "fl", "ffi", "ffl")))
GRIEGAS = dict(zip("ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ", "Alpha Beta Gamma Delta Epsilon Zeta Eta Theta Iota Kappa Lambda Mu Nu Xi Omicron Pi Rho Sigma Tau Upsilon Phi Chi Psi Omega".split()))
GRIEGAS = {u: n for u, n in GRIEGAS.items() if u not in "ΔΩ"}      # esas dos, en la lista de Adobe, son otros signos
GRIEGAS.update(zip("αβγδεζηθικλνξοπρστυφχψως", "alpha beta gamma delta epsilon zeta eta theta iota kappa lambda nu xi omicron pi rho sigma tau upsilon phi chi psi omega sigma1".split()))


@functools.lru_cache(1)
def cids_de_adobe():
    """{colección: {cmaps, letras: {letra: [CID, código en cada CMap]}}}, de los CMap de Adobe (cmap-resources, BSD)."""
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "cids.json"), encoding="utf-8") as f:
        return json.load(f)


@functools.lru_cache(1)
def cids_altos():
    """Lo mismo, para los caracteres de los planos 2 y 3: {CMap: {orden, letras: {cara: {letra: [CID]}}}}."""
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "cids_altos.json"), encoding="utf-8") as f:
        return json.load(f)


@functools.lru_cache(1)
def cids_raros():
    """Y para los CMap de Adobe menos vistos: {CMap: {orden, letras: {cara: {letra: [CID, código]}}}}."""
    with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "cids_raros.json"), encoding="utf-8") as f:
        return json.load(f)


TRAMOS = {      # los códigos que hay en cada codificación, byte a byte
    "utf-8": ("<00> <7F>", "<C280> <DFBF>", "<E08080> <EFBFBF>", "<F0808080> <F4BFBFBF>"),
    "utf-16-be": ("<0000> <D7FF>", "<D800DC00> <DBFFDFFF>", "<E000> <FFFF>"),
    "utf-32-be": ("<00000000> <0010FFFF>",)}


def codigos_unicode(forma, de):
    return {g: u.encode(forma, "surrogatepass") for g, u in de.items()}


def cmap_unicode(forma, nombre, cids):
    """Un CMap que pasa de esa codificación a los CID: {código: CID}; o, si los valores son texto, un /ToUnicode."""
    texto = any(isinstance(v, str) for v in cids.values())
    que = "bfchar" if texto else "cidchar"
    filas = [f"<{b.hex()}> " + (f"<{v.encode('utf-16-be').hex()}>" if texto else str(v)) for b, v in cids.items()]
    trozos = [filas[k:k + 90] for k in range(0, len(filas), 90)]
    return (f"/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering ({'UCS' if texto else 'Identity'}) /Supplement 0 >> def\n"
            f"/CMapName {nombre} def\n/CMapType {2 if texto else 1} def\n" + ("" if texto else "/WMode 0 def\n") + f"{len(TRAMOS[forma])} begincodespacerange\n" + "\n".join(TRAMOS[forma])
            + "\nendcodespacerange\n" + "".join(f"{len(t)} begin{que}\n" + "\n".join(t) + f"\nend{que}\n" for t in trozos) + "endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n")


class Fuente:
    """Una fuente del PDF, de la clase que se diga, con esas letras. `cod(g)`: los bytes con que se escribe el glifo.

    Las raras: `base`, el nombre que lleve; `tabla`, lo que dice su tabla cmap, {glifo: letra}; `avances`, los anchos que da el PDF, {glifo: milésimas},
    si no son los de la fuente; `mas`, lo que se añade al diccionario; `metrica`, las medidas en vertical, de los CID; `tramos`, el /MissingWidth."""

    def __init__(self, e, nombre, ls, clase, vertical=False, base=None, tabla=None, avances=None, mas="", metrica=None, tramos=None, nombra=None, liga=None, unicode=None, los_cid=None, cmap_suyo=None):
        """`nombra`: el nombre de algunos glifos. `liga`: las ligaduras que la fuente dice que hay que hacer, {(glifo, glifo...): ligadura}.
        `unicode`: (codificación, {glifo: carácter}), para escribir con sus códigos a través de un CMap propio. `los_cid`: (los CID que tienen que ir, los que se pueden usar). `cmap_suyo(e, nombre, glifos, cids)`: da el /Encoding y los códigos."""
        r, c = e.r, cara(nombre)
        self.r = r
        adobe = None
        if clase.startswith("adobe:"):          # un CMap de los de Adobe, que no va en el fichero, y los CID de su colección
            clase, cmap = "adobe", clase[6:]
            orden, adobe = next((o, v["letras"]) for o, v in cids_de_adobe().items() if cmap in v["cmaps"])
            col = cids_de_adobe()[orden]["cmaps"].index(cmap)
        elif clase.startswith("alto:"):         # y los que se escriben con dos códigos, de los planos 2 y 3
            clase, cmap, col = "adobe", clase[5:], 0
            orden, adobe = cids_altos()[cmap]["orden"], cids_altos()[cmap]["letras"][nombre]
        elif clase.startswith("raro:"):         # y los menos vistos
            clase, cmap, col = "adobe", clase[5:], 1
            orden, adobe = cids_raros()[cmap]["orden"], cids_raros()[cmap]["letras"][nombre]
        usados = sorted({l.g for l in ls if l.g >= 0})
        otros = [g for g in range(1, len(c.av)) if g not in usados]
        usados += sorted(set((liga or {}).values()) - set(usados))
        glifos = usados + r.sample(otros, min(len(otros), 0 if los_cid else 12)) + sorted({l.g for l in ls if l.g < 0})
        r.shuffle(glifos)
        if adobe or clase == "tipo1_montada":   # solo las que tienen letra conocida
            self.de = {l.g: l.de[1] for l in ls if l.g >= 0}
            glifos = [g for g in glifos if g in self.de] + ([g for g in glifos if g < 0] if not adobe else [])
        if adobe:
            glifos.sort(key=lambda g: adobe[self.de[g]][0])
        glifos = [0] + glifos
        self.c, self.clase, self.dos = c, clase, True
        base = base or "".join(r.choice(MAYUS) for _ in range(6)) + "+Letra" + "".join(r.choice(MINUS) for _ in range(5))
        n, num = len(glifos), {g: i for i, g in enumerate(glifos)}
        an = (lambda g: c.av[g] if g >= 0 else -g) if avances is None else (lambda g: avances.get(g, c.av[g] if g >= 0 else -g))
        caja = tipos_letra._caja(c, glifos)
        cursiva = nombre.endswith("i") and "_" in nombre
        simbolica = clase not in ("tt_winansi", "tt_macroman", "tt_nombres")
        flags = (4 if simbolica else 32) + (2 if "serif" in nombre else 0) + (1 if nombre.startswith("mono") else 0) + (64 if cursiva else 0)

        def tabla_liga(num):
            return {b"GSUB": tipos_letra.gsub({tuple(num[g] for g in k): num[v] for k, v in liga.items() if all(g in num for g in k)})} if liga else None

        def descriptor(fichero):
            if tramos and not clase.startswith(("cid", "otf")):
                fichero += f" /MissingWidth {tramos}"
            return e.obj(f"<< /Type /FontDescriptor /FontName /{base} /Flags {flags} /FontBBox [{nums(*caja)}] /ItalicAngle {-12 if cursiva else 0} /Ascent {c.sube} "
                         f"/Descent {c.baja} /CapHeight 714 /StemV {120 if '_b' in nombre else 80} {fichero} >>")

        def fichero(prog, sub):
            return f"/FontFile3 {e.flujo('/Subtype /' + sub, prog)} 0 R" if sub else f"/FontFile2 {e.flujo('/Length1 %d' % len(prog), prog)} 0 R"

        if clase in ("cid2", "cid2_mapa", "cid2_pelada", "cmap", "compuestos", "cid0", "cid0_nombres", "otf", "otf_mapa", "subrutinas", "retorcida", "partida", "cuentas", "adobe"):
            tt = clase in ("cid2", "cid2_mapa", "cid2_pelada", "cmap", "compuestos", "retorcida") or adobe is not None and cmap in ("90ms-RKSJ-H", "ETen-B5-H", "UniGB-UTF16-H", "UniKS-UTF16-H")
            if adobe:
                cids = [0] + [adobe[self.de[g]][0] for g in glifos[1:]]
            elif clase in ("cid2_mapa", "cid0", "otf_mapa", "subrutinas", "cmap", "partida", "cuentas"):     # el CID no es el número del glifo
                cids = [0] + sorted(r.sample(range(300, 9000), n - 1)) if not los_cid else self._elige(glifos, num, *los_cid)
            else:
                cids = list(range(n))
            if tt:
                # la tabla cmap no hace falta aquí (ISO 32000-1, 9.9), pero hay quien no abre la fuente sin ella: eso, en su propia página
                dice = [] if clase == "cid2_pelada" else [((3, 1), [(ord(tabla[g]), k) for k, g in enumerate(glifos) if g in tabla] if tabla else [(0xE000 + k, k) for k in range(1, n)])]
                f = fichero(tipos_letra.truetype_retorcida(c, glifos, dice) if clase == "retorcida" else tipos_letra.truetype(c, glifos, dice, clase == "compuestos", tabla_liga(num)), "")
            elif clase == "cid0_nombres":
                f = fichero(tipos_letra.cff(c, glifos, base, nombres=[".notdef"] + ["g%d" % k for k in range(1, n)]), "CIDFontType0C")
            elif clase in ("partida", "cuentas"):
                f = fichero(tipos_letra.cff_partida(c, glifos, base, cids, clase == "cuentas"), "CIDFontType0C")
            else:
                f = tipos_letra.cff(c, glifos, base, cids=cids, subrs=clase == "subrutinas", marcas=clase == "subrutinas", orden=orden if adobe else "Identity")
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
            if tramos:                          # de otra manera: por tramos del mismo ancho, y sin /DW, que es mil
                anchos, k, comun = [], 1, 1000
                while k < n:
                    j = k
                    while j + 1 < n and cids[j + 1] == cids[j] + 1 and an(glifos[j + 1]) == an(glifos[k]):
                        j += 1
                    if an(glifos[k]) != 1000:
                        anchos.append(f"{cids[k]} {cids[j]} {an(glifos[k])}")
                    k = j + 1
            mapa = ""
            if tt:
                mapa = "/CIDToGIDMap /Identity"
                if cids[-1] != n - 1:
                    t = bytearray(2 * cids[-1] + 2)
                    for g, k in enumerate(cids):
                        t[2 * k:2 * k + 2] = struct.pack(">H", g)
                    mapa = f"/CIDToGIDMap {e.flujo('', bytes(t))} 0 R"
            cid = e.obj(f"<< /Type /Font /Subtype /CIDFontType{2 if tt else 0} /BaseFont /{base} /CIDSystemInfo << /Registry (Adobe) /Ordering ({orden if adobe else 'Identity'}) /Supplement {6 if adobe else 0} >> "
                        f"/FontDescriptor {descriptor(f)} 0 R {'' if tramos else f'/DW {comun} '}{'/W [' + ' '.join(anchos) + ']' if anchos else ''} {mapa}{metrica(dict(zip(glifos, cids))) if metrica else ''} >>")
            if unicode:
                forma, de = unicode
                cod = codigos_unicode(forma, {g: de.get(g) or chr((0xF0000 if g >= 0 else 0x100000) + abs(g)) for g in glifos[1:]})
                enc = "%d 0 R" % e.flujo(f"/Type /CMap /CMapName /{base[7:]}-H /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /WMode 0",
                                         cmap_unicode(forma, f"/{base[7:]}-H", {cod[g]: cids[num[g]] for g in glifos[1:]}))
                self._cod = cod
            elif cmap_suyo:
                enc, self._cod = cmap_suyo(e, base[7:], glifos, cids)
            elif clase == "cmap":               # las treinta primeras, con un byte; las demás, con dos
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
            elif adobe:
                enc = "/" + cmap
                self._cod = {g: self.de[g].encode("utf-16-be") if col == 0 else bytes.fromhex(adobe[self.de[g]][col]) for g in glifos[1:]}
            else:
                enc = "/Identity-" + ("V" if vertical else "H")
                self._cod = {g: struct.pack(">H", cids[k]) for g, k in num.items()}
            self.res = e.recurso("/Font", f"<< /Type /Font /Subtype /Type0 /BaseFont /{base} /Encoding {enc} /DescendantFonts [{cid} 0 R]{mas} >>")
            return
        # las simples, con códigos de un byte
        self.dos = False
        blanco = [g for g in glifos if g < 0]
        if clase in ("tt_winansi", "tt_macroman", "tt_nombres"):
            de = {l.g: l.de[1] for l in ls if l.g >= 0}
            glifos = [0] + [g for g in glifos[1:] if g in de or liga and g in liga.values()] + blanco
            num = {g: i for i, g in enumerate(glifos)}
            if clase == "tt_nombres":
                tabla = {**{u: "uni%04X" % ord(u) for u in de.values()}, **AFII, **GRIEGAS, **LIGADAS, **{u: u for u in MAYUS + MINUS}}
                libres = iter(r.sample(range(130, 250), len(de)))
                cod = {g: next(libres) for g in de}
                enc = "<< /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [" + " ".join(f"{k} /{tabla[de[g]]}" for g, k in cod.items()) + "] >>"
            else:
                cod = {g: u.encode("cp1252" if clase == "tt_winansi" else "mac_roman")[0] for g, u in de.items()}
                enc = "/WinAnsiEncoding" if clase == "tt_winansi" else "/MacRomanEncoding"
            cod.update({g: 32 for g in blanco})
            prog = tipos_letra.truetype(c, glifos, [((3, 1), [(ord(u), num[g]) for g, u in de.items()] + [(32, num[g]) for g in blanco])], mas=tabla_liga(num) or self._post(glifos, de))
        else:
            libres = r.sample([k for k in range(33, 255) if k not in (127, 160, 173)], n)
            cod = {g: 32 if g < 0 else libres[k] for k, g in enumerate(glifos)}
            enc = ""
        nombres = [".notdef"] + ["g%d" % k for k in r.sample(range(1, 900), len(glifos) - 1)]
        nombres = [(nombra or {}).get(g, m) for g, m in zip(glifos, nombres)]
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
        elif clase == "tipo1_montada":
            prog, (l1, l2, l3), _, self.montadas = tipos_letra.type1_montada(c, {**{u: g for g, u in self.de.items()}, **{" ": g for g in blanco}}, base,
                                                                             {**{u: cod[g] for g, u in self.de.items()}, **{" ": 32 for g in blanco}})
            f = "/FontFile %d 0 R" % e.flujo(f"/Length1 {l1} /Length2 {l2} /Length3 {l3}", prog)
        elif clase in ("tipo1", "tipo1_nombres"):
            prog, (l1, l2, l3) = tipos_letra.type1(c, glifos, base, nombres, [cod[g] for g in glifos])
            f = "/FontFile %d 0 R" % e.flujo(f"/Length1 {l1} /Length2 {l2} /Length3 {l3}", prog)
            extra = "" if clase == "tipo1" else dif()
        self._cod = {g: bytes([k]) for g, k in cod.items()}
        por_cod = {k: g for g, k in cod.items() if g}
        ini, fin = min(por_cod), max(por_cod)
        k3 = 1.0
        if tramos:                              # la lista empieza y acaba en letras de otro ancho
            otros_ = sorted(k for k, g in por_cod.items() if an(g) != tramos)
            ini, fin = otros_[0], otros_[-1]
        anchos = " ".join(str(an(por_cod[k])) if k in por_cod else "0" for k in range(ini, fin + 1))
        if clase in ("tipo3", "tipo3_mapa"):
            hace = (lambda g: tipos_letra.procedimiento(c, g, k3)) if clase == "tipo3" else lambda g: tipos_letra.mapa_de_bits(c, g, 90)
            procs = " ".join(f"/{m} {e.flujo('', hace(g))} 0 R" for m, g in zip(nombres[1:], glifos[1:]))
            self.res = e.recurso("/Font", f"<< /Type /Font /Subtype /Type3 /FontBBox [{nums(*caja)}] /FontMatrix [0.001 0 0 0.001 0 0] /CharProcs << {procs} >> {dif()} "
                                 f"/FirstChar {ini} /LastChar {fin} /Widths [{anchos}] /Resources << >> >>")
            return
        self.res = e.recurso("/Font", f"<< /Type /Font /Subtype /{sub} /BaseFont /{base} /FirstChar {ini} /LastChar {fin} /Widths [{anchos}] /FontDescriptor {descriptor(f)} 0 R {extra}{mas} >>")

    def _elige(self, glifos, num, fijos, otros):
        """Los CID, de los que se dan: los fijos, siempre, y en letras que se ven."""
        n = len(glifos) - 1
        cids = [0] + sorted([*fijos, *self.r.sample(sorted(set(otros) - set(fijos)), n - len(fijos))])
        libres = [i for i in range(1, n + 1) if glifos[i] >= 0 and cids[i] not in fijos]
        for i in range(1, n + 1):
            if glifos[i] < 0 and cids[i] in fijos:
                j = libres.pop()
                glifos[i], glifos[j] = glifos[j], glifos[i]
                num[glifos[i]], num[glifos[j]] = i, j
        return cids

    def _post(self, glifos, de):
        """Con nombres que no están en la lista de Adobe (uniXXXX), la norma manda buscarlos en la tabla post: ahí van."""
        sabidas = {**AFII, **GRIEGAS, **LIGADAS}
        if self.clase != "tt_nombres" or all(u in sabidas or u.isascii() for u in de.values()):
            return None
        nombres = [b".notdef"] + [b"uni%04X" % ord(de[g]) if g in de else b"space" for g in glifos[1:]]
        return {b"post": struct.pack(">IIhhIIIII", 0x20000, 0, 0, 0, 0, 0, 0, 0, 0) + struct.pack(">H%dH" % len(glifos), len(glifos), *range(258, 258 + len(glifos))) + b"".join(bytes([len(x)]) + x for x in nombres)}

    def cod(self, g):
        return self._cod[g]


# --- la página ---------------------------------------------------------------------------------------------------

def cadena(b, literal):
    if not literal:
        return "<" + b.hex().upper() + ">"
    return "(" + "".join("\\" + chr(x) if x in b"()\\" else chr(x) if 32 <= x < 127 else "\\%03o" % x for x in b) + ")"


class Pagina:
    def __init__(self, semilla, i, claro=False):
        self.r = random.Random(f"pdf-arena:{semilla}:letras:{i}")
        self.e = corrientes.Escena(self.r, 1, 1, (1, 0, 0, 1, 0, 0), 1)
        self.i, self.ancho, self.y, self.lineas = i, lado(semilla), MARGEN, []
        r = self.r
        self.fondo = tuple(red(r.uniform(0, 0.15) if claro else r.uniform(0.88, 1)) for _ in range(3))

    def tinta(self):
        """Un color que contraste mucho con el fondo."""
        while True:
            c = tuple(red(self.r.random()) for _ in range(3))
            lum = lambda v: 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]
            if abs(lum(c) - lum(self.fondo)) > 0.62:
                return c

    def oscura(self, tope):
        """Una tinta sin ningún canal por encima de `tope`."""
        while True:
            c = self.tinta()
            if max(c) < tope:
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
                if g.g < 0 and g.g not in f._cod:       # sin espacio en la fuente: se salta con un ajuste
                    continue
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
