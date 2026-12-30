"""Las páginas de Unicode de las pruebas de texto (letras.py), pedidas por el usuario el 30-12-2026.

Un PDF no guarda caracteres de Unicode, sino glifos: el que lo escribe ya ha juntado las piezas del emoji, le ha dado la vuelta al árabe y ha puesto cada
tilde en su sitio. Así que al lector le tocan dos cosas, y aquí se miran las dos: que llegue al glifo por donde diga la fuente, por raro que sea el código
(de uno a cuatro bytes, de los planos altos, sin pareja, prohibido...), y que no haga por su cuenta lo que ya viene hecho (dar la vuelta, juntar, normalizar
o saltarse lo que «no se ve»). Los contornos salen de fuentes/unicode.npz (fuentes/preparar.py)."""
import math

import numpy as np

import tipos_letra
from corrientes import nums, red
from letras_base import Fuente, L, MARGEN, cadena, cids_altos, cids_raros, cmap_unicode, letra
from letras_ligadas import cambios, polis_de
from letras_mas import N, Renglon, _bt, caja_, pagina_
from tipos_letra import cara

DIRECCION = "\u202e\u202d\u202b\u202a\u2067\u2066\u200f\u200e"      # los que dan la vuelta al texto, o eso dicen
FIN = {"\u2067": "\u2069", "\u2066": "\u2069", "\u200f": "\u200e", "\u200e": "\u200f"}
SIN_VER = "\u200b\u200c\u200d\u2060\ufeff\u00ad\u034f\u061c\u180e\u2028\u2029\u00a0\u2003\u3000\u2800\u115f\u3164\ufe0e\ufe0f\ufffc\ufffd\u0000\u0009\u000a\u000d\u001b\u007f\u0085"


def de_quien(c):
    return {g: u for u, g in c.letras.items()}


def dice(p, f, forma, texto):
    """El /ToUnicode de una fuente con códigos de Unicode, o de dos bytes: {glifo: texto}."""
    if forma:
        t = cmap_unicode(forma, "/Texto", {f._cod[g]: u for g, u in texto.items() if g in f._cod})
        p.e.rec["/Font"][f.res] = p.e.rec["/Font"][f.res][:-2] + f"/ToUnicode {p.e.flujo('', t)} 0 R >>"


def fuente(p, R, clase="cid2_mapa", forma=None, de=None, **kw):
    """La fuente del renglón. Con `forma`, cada letra se escribe con su código de Unicode en esa codificación; sin letra conocida, con uno de uso privado de los
    planos 15 y 16."""
    de = de or de_quien(R.c)
    f = Fuente(p.e, R.c.nombre, R.ls, clase, unicode=(forma, {**de, **{l.g: " " for l in R.ls if l.g < 0 and l.g not in de}}) if forma else None, **kw)
    dice(p, f, forma, {g: u for g, u in de.items()})
    return f


def pon(p, R, f, males=(), aire=4, tolera=1.0, tono=1.0, ops=None, extra="", tinta=None, M=None, alto=None):
    """El renglón, de un color. `males`: {fallo: {letra: [(glifo, x, y)]}}, lo que saldría en vez de cada una (si no se dice, la letra de al lado)."""
    males = dict(males)
    if not males:                               # el código mal leído: sale la letra de al lado
        gs = sorted({l.g for l in R.ls if l.g >= 0})
        otra = dict(zip(gs, gs[1:] + gs[:1]))
        males = {"la letra de al lado": {j: [(otra[l.g], *R.pos[j])] for j, l in enumerate(R.ls) if l.g >= 0}}
    h, y = p.baja(R, aire)
    M, js, tinta = M or (1, 0, 0, 1, p.x0(R), y), R.visibles(), tinta or p.tinta()
    o = f"{p.e.pon_color(tinta)} " + (ops(M) if ops else _bt(p, f, R, M, extra))

    def pinta(q, mal):
        for j in js:
            q.letra(polis_de(R, males[mal][j], M) if mal and j in males[mal] else R.contornos(j, M), tinta)
    p.tira(alto or h, [R.contornos(j, M) for j in js], pinta, lambda B: o, list(males), tolera=tolera, tono=tono)
    return M


def monta(c, px, trozos, tc=0.0):
    """Un renglón con esas letras, una detrás de otra."""
    s, pos, x = px / c.upem, [], 0.0
    for l in trozos:
        pos.append((x + l.dx * s, l.dy * s))
        x += l.av * s + tc
    return Renglon(c, trozos, pos, px, x)


def corta(R, ancho):
    """El renglón, sin lo que se salga."""
    n = len(R.ls)
    while n and R.pos[n - 1][0] + max(R.ls[n - 1].av, 0) * R.s > ancho:
        n -= 1
    return Renglon(R.c, R.ls[:n], R.pos[:n], R.px, ancho)


# --- los planos, uno por uno -------------------------------------------------------------------------------------------

def _filas(*filas, **kw):
    """Una página con un renglón de cada: (cara, cuerpo, clase de fuente, codificación)."""
    @pagina_
    def f(p, k):
        for nombre, px, clase, forma in filas:
            R = p.compone(nombre, px, alfabeto="con")
            pon(p, R, fuente(p, R, clase, forma), **kw)
    return f


antiguas = _filas(("u_jeroglifico", 40, "cid2_mapa", None), ("u_cuneiforme", 34, "cid0", None), ("u_lineal", 32, "tipo1c", None), ("u_gotico", 30, "cid2_mapa", None),
                  ("u_fenicio", 28, "tipo1", None), ("u_italico", 26, "cid0", None), ("u_deseret", 26, "tipo3", None), ("u_runas", 24, "tt_simbolica", None), ("u_ogam", 24, "cid2_mapa", None),
                  ("u_anatolio", 36, "cid0", None))
vivas = _filas(("u_adlam", 32, "cid2_mapa", None), ("u_tibetano", 32, "cid0", None), ("u_mongol", 30, "cid2_mapa", None), ("u_javanes", 26, "cid0", None), ("u_balines", 24, "otf", None),
               ("u_birmano", 26, "cid2_mapa", None), ("u_siriaco", 26, "tipo1c", None), ("u_thaana", 26, "cid2_mapa", None), ("u_nko", 26, "tipo1", None))
mas_vivas = _filas(("u_cheroqui", 32, "cid2_mapa", None), ("u_lanna", 28, "cid0", None), ("u_vai", 28, "cid0", None), ("u_yi", 30, "tipo1c", None), ("u_nushu", 32, "cid2_mapa", None),
                   ("u_silabico", 26, "tt_simbolica", None), ("u_osage", 26, "cid0", None), ("u_cheroqui", 20, "tipo1", None), ("u_vai", 20, "tipo3", None), ("u_osage", 18, "cid2_mapa", None))
signos = _filas(("u_mates", 34, "cid2_mapa", None), ("u_musica", 30, "cid0", None), ("u_signos", 34, "cid0", None), ("u_signos2", 38, "cid2_mapa", None), ("u_puntuacion", 30, "cid2_mapa", None),
                ("u_mates", 26, "tipo1c", None), ("u_signos", 26, "tipo3", None), ("u_signos2", 28, "tipo1", None), ("u_puntuacion", 20, "cid0", None), tolera=1.5)
chino = _filas(("u_chino", 40, "cid0", None), ("u_japones", 34, "cid2_mapa", None), ("u_compat", 32, "cid0", None), ("u_enormes", 34, "cid2_mapa", None), ("u_vertical", 28, "tipo1c", None),
               ("u_chino", 30, "cid2_mapa", None), ("u_japones", 26, "tipo1c", None), ("u_compat", 24, "cid0", None), ("u_enormes", 26, "tipo1", None), ("u_chino", 24, "cid0", None))


# --- lo que se junta -----------------------------------------------------------------------------------------------------

def _juntas(*filas, mal="sin juntar", **kw):
    """Lo mismo, con la trampa de ver cada pieza por su lado."""
    @pagina_
    def f(p, k):
        for nombre, px, clase, forma in filas:
            R = p.compone(nombre, px, alfabeto="con", parte=0.97)
            pon(p, R, fuente(p, R, clase, forma), {mal: cambios(R)} if "sin" in R.c.palabras else {}, aire=5, **{"tolera": 1.5, **kw})
    return f


marcas = _juntas(("u_zalgo", 30, "cid2_mapa", None), ("u_zalgo_serif", 28, "cid0", None), ("u_zalgo_hebreo", 32, "cid2_mapa", None), ("u_zalgo_arabe", 30, "cid0", None), ("u_zalgo", 24, "tipo1c", None),
                 ("u_zalgo_serif", 22, "tipo1", None), ("u_zalgo_hebreo", 26, "tipo1c", None), ("u_zalgo", 20, "tipo3", None), mal="cada marca por su lado")
dobles = _juntas(("u_dobles", 36, "cid2_mapa", None), ("u_encierra", 32, "cid0", None), ("u_dobles", 32, "tipo1c", None), ("u_encierra", 30, "tipo1", None), ("u_dobles", 28, "cid0", None),
                 ("u_encierra", 26, "cid2_mapa", None), ("u_dobles", 24, "tipo3", None), ("u_encierra", 22, "tt_simbolica", None), ("u_dobles", 20, "cid2_mapa", None), mal="cada marca por su lado")
emoji = _filas(("u_emoji", 46, "cid2_mapa", None), ("u_emoji_b", 42, "cid0", None), ("u_emoji", 38, "tipo1c", None), ("u_emoji_b", 36, "cid2_mapa", None), ("u_emoji", 34, "tipo3", None),
               ("u_emoji_b", 32, "tipo1", None), ("u_emoji", 30, "cid0", None), ("u_emoji_b", 26, "tt_simbolica", None), tolera=1.6, tono=1.5)
emoji_juntos = _juntas(("u_emoji_zwj", 46, "cid2_mapa", None), ("u_emoji_mas", 42, "cid0", None), ("u_emoji_zwj", 40, "tipo1c", None), ("u_emoji_mas", 36, "cid2_mapa", None), ("u_emoji_zwj", 36, "cid0", None),
                       ("u_emoji_mas", 32, "tipo1", None), ("u_emoji_zwj", 32, "tipo3", None), ("u_emoji_mas", 28, "tt_simbolica", None), tolera=1.6, tono=1.5)


@pagina_
def variantes(p, k):
    """El mismo carácter con otra forma, de las que se piden con un selector de variante: la fuente lleva las dos, y hay que pintar la que se dice."""
    r, c = p.r, cara("u_ivs")
    otras = {u: [x[0] for x in g] for u, g in c.palabras["otras"]}
    for nombre, px, clase, forma in (("u_ivs", 40, "cid2_mapa", None), ("u_ivs", 34, "cid0", None), ("u_ivs", 30, "tipo1c", None), ("u_ivs", 28, "cid2", None), ("u_ivs", 26, "otf", None), ("u_ivs", 24, "tipo1", None),
                                     ("u_ivs", 22, "cid0", None), ("u_ivs", 20, "cid2_mapa", None)):
        px, ls, cual = red(px * r.uniform(0.95, 1.05)), [], {}
        for u in r.sample(sorted(otras), len(otras)) * 3:
            g = r.choice([c.letras[u], *otras[u], *otras[u]])
            if g != c.letras[u]:
                cual[len(ls)] = c.letras[u]
            else:
                cual[len(ls)] = otras[u][0]
            ls.append(L(g, 1060, de=("letra", u)))
        R = corta(monta(c, px, ls), p.ancho - 2 * MARGEN - 4)
        f = Fuente(p.e, nombre, R.ls, clase, tabla={g: u for u in otras for g in (*otras[u], c.letras[u])} if clase == "cid2" else None)
        pon(p, R, f, {"la otra forma": {j: [(cual[j], *R.pos[j])] for j in range(len(R.ls))}})


# --- los emojis de colores -------------------------------------------------------------------------------------------------

def _emojis(p, px, aire=0.08):
    """Un renglón de emojis de colores: [(capas, x)], el cuerpo y la escala. Cada capa, (glifo, color)."""
    c, col = cara("u_color"), tipos_letra.indice()["u_color"]["colores"]
    px = red(px * p.r.uniform(0.95, 1.05))
    s, x, out = px / c.upem, 0.0, []
    quedan = p.r.sample(range(len(c.palabras["con"])), len(c.palabras["con"]))
    for i in quedan:
        v = c.palabras["con"][i][1]
        av = v[-1][3] * s
        if x + av > p.ancho - 2 * MARGEN - 4:
            break
        out.append(([(g, tuple(red(z / 255) for z in col[g])) for g, *_ in v], x, v[-1][3]))
        x += av + aire * px
    return c, px, s, out


def _pinta_emojis(c, s, es, x0, y, gris):
    pos = lambda g, x: [q * s + (x0 + x, y) for q in c.polis(g)]

    def pinta(q, mal):
        for capas, x, _ in es:
            for j, (g, color) in enumerate(capas):
                if mal == "sin sus colores":
                    color = gris
                elif mal == "solo la primera capa" and j:
                    break
                q.letra(pos(g, x), color)
    cel = [[q for g, _ in capas for q in pos(g, x)] for capas, x, _ in es]
    return pinta, cel


def _camino(c, g):
    return " ".join(N(*a) + " m " + " ".join(N(*(v for z in s[1:] for v in z)) + (" l" if s[0] == "l" else " c") for s in segs) + " h" for a, segs in c.cubicas(g))


def _tipo3(p, procs, avs, recursos="", matriz="0.001 0 0 0.001 0 0"):
    """Una Type 3 con esos procedimientos: (recurso, código de cada uno)."""
    cods = p.r.sample(range(35, 250), len(procs))
    por_cod = dict(zip(cods, avs))
    ini, fin = min(cods), max(cods)
    lista = " ".join(f"/e{k} {p.e.flujo('', o)} 0 R" for k, o in zip(cods, procs))
    res = p.e.recurso("/Font", f"<< /Type /Font /Subtype /Type3 /FontBBox [-200 -400 1600 1200] /FontMatrix [{matriz}] /CharProcs << {lista} >> /Encoding << /Type /Encoding /Differences ["
                      + " ".join(f"{v} /e{v}" for v in sorted(cods)) + f"] >> /FirstChar {ini} /LastChar {fin} /Widths [{' '.join(str(por_cod.get(v, 0)) for v in range(ini, fin + 1))}] /Resources << {recursos} >> >>")
    return res, cods


@pagina_
def color_tipo3(p, k):
    """Como los guarda un navegador: una Type 3 en la que cada emoji es un dibujo con sus colores."""
    for px in (62, 54, 48, 42, 36, 32, 28):
        c, px, s, es = _emojis(p, px)
        res, cods = _tipo3(p, [f"{av} 0 d0 " + " ".join(f"{nums(*col)} rg {_camino(c, g)} f" for g, col in capas) for capas, _, av in es], [av for *_, av in es])
        alto, x0, y = 1.24 * px + 6, MARGEN + p.r.random(), 0.27 * px + 3
        gris = p.tinta()
        o = f"{p.e.pon_color(gris)} BT {res} {N(px)} Tf " + " ".join(f"{N(1, 0, 0, 1, x0 + x, y)} Tm {cadena(bytes([q]), False)} Tj" for (_, x, _), q in zip(es, cods)) + " ET"
        pinta, cel = _pinta_emojis(c, s, es, x0, y, gris)
        p.tira(alto, cel, pinta, lambda B, o=o: o, ["sin sus colores", "solo la primera capa"], tolera=6.0, tono=1.5)


@pagina_
def color_capas(p, k):
    """Como los guarda otro: cada capa es una letra que no avanza, de un color, y todas caen en el mismo sitio."""
    for px, clase in ((60, "cid2_mapa"), (52, "cid0"), (46, "tipo1c"), (42, "cid2_mapa"), (36, "tipo1"), (32, "cid0"), (28, "tipo3")):
        c, px, s, es = _emojis(p, px)
        if clase.startswith("tipo"):            # en una simple solo caben unas doscientas letras
            while sum(len(v[0]) for v in es) > 190:
                es.pop()
        f = Fuente(p.e, "u_color", [L(g, c.av[g]) for capas, *_ in es for g, _ in capas], clase)
        alto, x0, y = 1.24 * px + 6, MARGEN + p.r.random(), 0.27 * px + 3
        o = [f"BT {f.res} {N(px)} Tf"]
        for capas, x, _ in es:
            o.append(f"{N(1, 0, 0, 1, x0 + x, y)} Tm")
            for g, col in capas:
                o.append(f"{nums(*col)} rg {cadena(f.cod(g), p.r.random() < 0.5)} Tj")
        o = " ".join(o) + " ET"
        pinta, cel = _pinta_emojis(c, s, es, x0, y, p.tinta())
        p.tira(alto, cel, pinta, lambda B, o=o: o, ["sin sus colores", "solo la primera capa"], tolera=6.0, tono=1.5)


@pagina_
def color_imagen(p, k):
    """Como los guarda un Mac: una Type 3 en la que cada emoji es una foto con su máscara."""
    import letras_mas
    for px, lado in ((62, 160), (54, 160), (48, 96), (42, 96), (36, 96), (32, 64), (28, 64)):
        c, px, s, es = _emojis(p, px)
        fotos, procs, xo = [], [], []
        for n, (capas, _, av) in enumerate(es):         # cada foto es un cuadrado de 1.280 unidades, desde (0, -270)
            z = lado / 1280
            hace = lambda fondo: letras_mas.Lapiz(lado, lado, 4, fondo)
            a, b = hace((0, 0, 0)), hace((1, 1, 1))
            for g, col in capas:
                for q in (a, b):
                    q.letra([t * z + (0, 270 * z) for t in c.polis(g)], col)
            a, b = a.img(), b.img()
            alfa = np.clip(1 - (b - a).mean(2), 0, 1)
            rgb = np.where(alfa[..., None] > 0.02, a / np.maximum(alfa, 0.02)[..., None], 1)
            rgb8, alfa8 = np.round(np.clip(rgb, 0, 1) * 255).astype(np.uint8), np.round(alfa * 255).astype(np.uint8)
            fotos.append((rgb8.astype(np.float32) / 255, alfa8.astype(np.float32) / 255))
            m = p.e.flujo(f"/Type /XObject /Subtype /Image /Width {lado} /Height {lado} /ColorSpace /DeviceGray /BitsPerComponent 8", alfa8.tobytes())
            im = p.e.flujo(f"/Type /XObject /Subtype /Image /Width {lado} /Height {lado} /ColorSpace /DeviceRGB /BitsPerComponent 8 /SMask {m} 0 R", rgb8.tobytes())
            xo.append(f"/F{n} {im} 0 R")
            procs.append(f"{av} 0 d0 q 1280 0 0 1280 0 -270 cm /F{n} Do Q")
        res, cods = _tipo3(p, procs, [av for *_, av in es], f"/XObject << {' '.join(xo)} >>")
        alto, x0, y = 1.28 * px + 6, MARGEN + p.r.random(), 0.27 * px + 3
        o = f"{p.e.pon_color(p.tinta())} BT {res} {N(px)} Tf " + " ".join(f"{N(1, 0, 0, 1, x0 + x, y)} Tm {cadena(bytes([q]), False)} Tj" for (_, x, _), q in zip(es, cods)) + " ET"
        _, cel = _pinta_emojis(c, s, es, x0, y, None)

        def pinta(q, mal, es=es, fotos=fotos, x0=x0, y=y, s=s, lado=lado):
            if q.sin:
                return
            for (_, x, _), (rgb, alfa) in zip(es, fotos):
                X0, Y1, t = x0 + x, y + 1010 * s, 1280 * s

                def color(u, v, rgb=rgb, alfa=alfa, X0=X0, Y1=Y1, t=t):
                    i = np.clip(((v / q.n - (q.h - Y1)) / t * lado).astype(int), 0, lado - 1)
                    j = np.clip(((u / q.n - X0) / t * lado).astype(int), 0, lado - 1)
                    return rgb[i, j], np.ones_like(alfa[i, j]) if mal else alfa[i, j]
                q.l.pinta(q.zona([caja_(X0, Y1 - t, X0 + t, Y1)]), color)
        p.tira(alto, cel, pinta, lambda B, o=o: o, ["sin máscara"], tolera=3.6)


# --- lo que Unicode dice y el PDF no --------------------------------------------------------------------------------------

LATINAS = "murciélago cigüeña reloj Quijote pingüino vuelta espejo derecha camino rápido fjord brown jumps Zürich noche letras".split()


@pagina_
def del_reves(p, k):
    """Texto con los caracteres que le dan la vuelta, tal cual en el fichero: son glifos vacíos, y las letras van donde van. Quien le pase el texto a un
    componedor, las gira."""
    r = p.r
    for n, (nombre, px, clase, forma) in enumerate((("sans", 34, "cid2_mapa", "utf-16-be"), ("serif_b", 31, "cid0", "utf-16-be"), ("hebreo", 32, "cid2_mapa", "utf-16-be"), ("sans_i", 28, "cid2_mapa", "utf-16-be"), ("sans_b", 27, "cid0", "utf-16-be"),
                                                    ("hebreo_serif", 28, "cid0", "utf-16-be"), ("serif", 24, "cid2_mapa", "utf-16-be"), ("sans", 20, "cid0", "utf-16-be"), ("serif_i", 18, "cid2_mapa", "utf-16-be"))):
        c, px = cara(nombre), red(px * r.uniform(0.95, 1.05))
        if nombre.startswith("hebreo"):
            t = [x for x, _ in c.palabras["hebreo"] if all(u in c.letras for u in x)]
        else:
            t = [x for x in LATINAS if all(u in c.letras for u in x)]
        ls, tramos, de, x, s, largo = [], [], {-(k + 1): u for k, u in enumerate(DIRECCION + "\u202c\u2069")}, 0.0, px / c.upem, p.ancho - 2 * MARGEN - 6
        for i, w in enumerate(r.sample(t, len(t)) * 2):
            v = [letra(c, u) for u in w]
            if x + sum(l.av for l in v) * s > largo:
                continue
            gira = i % 2 == 0
            if gira:
                abre = DIRECCION[(n + i // 2) % len(DIRECCION)]
                cierra = FIN.get(abre, "\u202c")
                num = {u: g for g, u in de.items()}
                v = [L(num[abre], -num[abre])] + v + [L(num[cierra], -num[cierra])]
                tramos.append((len(ls) + 1, len(ls) + len(v) - 1))
            ls += v + [L(-270, 270)]
            x += sum(l.av for l in v) * s + 270 * s
        R = monta(c, px, ls)
        otro = {}
        for a, b in tramos:                     # las mismas letras, en el orden contrario
            x = R.pos[a][0]
            for j in range(b - 1, a - 1, -1):
                otro[j] = [(R.ls[j].g, x, 0.0)]
                x += R.ls[j].av * R.s
        f = fuente(p, R, clase, forma, {**de_quien(c), **de})
        pon(p, R, f, {"del revés": otro}, ops=lambda M, f=f, R=R: f"BT {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in R.ls), r.random() < 0.5)} Tj ET")


@pagina_
def invisibles(p, k):
    """Los caracteres «que no se ven» (el espacio de ancho cero, el guion blando, la marca de orden, los saltos de línea...) como código de letras que sí se ven:
    manda la fuente. Y al revés, sin tinta pero con su ancho."""
    r = p.r
    for n, (nombre, px, clase, forma) in enumerate((("sans", 36, "cid2_mapa", "utf-16-be"), ("serif_b", 32, "cid0", "utf-16-be"), ("sans_i", 30, "cid2_mapa", "utf-16-be"), ("serif", 29, "cid0", "utf-16-be"), ("sans_b", 27, "cid2_mapa", "utf-16-be"),
                                                    ("serif_i", 26, "cid0", "utf-16-be"), ("sans", 22, "cid0", "utf-16-be"), ("serif_b", 20, "cid2_mapa", "utf-16-be"), ("sans_bi", 18, "cid2_mapa", "utf-16-be"))):
        c = cara(nombre)
        R = p.compone(nombre, px, "abcdeghkmnopqsuvwxyzABDEGHKMNPQRSTUXYZ23456789", "latin", parte=0.97)
        de, cods = de_quien(c), [SIN_VER[(11 * n + q) % len(SIN_VER)] for q in range(14)]      # entre los nueve renglones, todos
        if n % 3 < 2:                           # letras corrientes, con esos códigos
            gs = r.sample(sorted({l.g for l in R.ls if l.g >= 0}), min(14, len({l.g for l in R.ls if l.g >= 0})))
            de.update(zip(gs, cods))
            fuera = {j: [] for j, l in enumerate(R.ls) if l.g in gs}
            male = "sin pintar"
        else:                                   # huecos dentro de las palabras
            ls, i = [], 0
            for j, l in enumerate(R.ls):
                ls.append(l)
                if l.g >= 0 and j % 3 == 1:
                    ls.append(L(-(330 + 7 * (i % 14)), 330 + 7 * (i % 14)))
                    i += 1
            R = corta(monta(c, R.px, ls), p.ancho - 2 * MARGEN - 4)
            de.update({-(330 + 7 * q): cods[q] for q in range(14)})
            fuera, x = {}, 0.0
            for j, l in enumerate(R.ls):
                fuera[j] = [(l.g, x, 0.0)]
                x += 0 if l.g < 0 and l.g in de else l.av * R.s
            male = "sin el hueco"
        f = fuente(p, R, clase, forma, de)
        pon(p, R, f, {male: fuera}, ops=lambda M, f=f, R=R: f"BT {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in R.ls), r.random() < 0.5)} Tj ET")


GEMELOS = "\u212b\u00c5 \u2126\u03a9 \u212aK \u00b5\u03bc \u037e; \u0387\u00b7 \u1fef` \u2000\u2002 \uff21A \uff42b \uff17\u0037 \u24b6\u0041 \u00b2\u0032 \u2163\u0056 \u0391\u0041 \u0410\u0041 \u0435\u0065 \u03bf\u006f \u0456\u0069 \uf900\u8c48 \uf90a\u91d1 \u2f00\u4e00 \u01c5\u01c4 \u017f\u0073".split()


@pagina_
def gemelos(p, k):
    """Caracteres que Unicode da por iguales, o casi (el ångström y la Å, el ohmio y la omega, la A de ancho completo y la A): en la fuente cada uno tiene su propio
    glifo, y quien normaliza el código pinta el del otro."""
    r = p.r
    for n, (nombre, px, clase, forma) in enumerate((("sans", 36, "cid2_mapa", "utf-16-be"), ("serif_b", 32, "tt_nombres", None), ("sans_i", 30, "cid0", "utf-16-be"), ("serif", 28, "cid2_mapa", "utf-16-be"), ("sans_b", 27, "tt_nombres", None),
                                                    ("serif_i", 25, "cid0", "utf-16-be"), ("sans", 22, "cid2_mapa", "utf-16-be"), ("serif", 20, "tt_nombres", None), ("sans_bi", 18, "cid0", "utf-16-be"))):
        c, px = cara(nombre), red(px * r.uniform(0.95, 1.05))
        pares = [g for g in GEMELOS if len(g) == 2]
        if clase == "tt_nombres":               # las letras que se escriben con su nombre de siempre, fuera
            pares = [g for g in pares if not any(u.isascii() or u in "\u03a9\u03bc\u0391\u03bf\u0410\u0435" for u in g)]
        pares = r.sample(pares, len(pares))
        usados, libres = {}, iter(r.sample([c.letras[u] for u in "abcdefghkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"], 57 - 3))
        otro = {}
        for a, b in pares:
            for u in (a, b):
                if u not in usados and (g := next(libres, None)) is not None:
                    usados[u] = g
        otro = {u: v for a, b in pares for u, v in ((a, b), (b, a)) if a in usados and b in usados}
        ls = []
        for _ in range(12):
            for u in r.sample(sorted(otro), min(5, len(otro))):
                ls.append(L(usados[u], c.av[usados[u]], de=("letra", u)))
            if clase != "tt_nombres":
                ls.append(L(-280, 280))
        R = corta(monta(c, px, ls), p.ancho - 2 * MARGEN - 4)
        f = fuente(p, R, clase, forma, {usados[u]: u for u in otro}) if forma else Fuente(p.e, nombre, R.ls, clase)
        pon(p, R, f, {"el gemelo": {j: [(usados[otro[l.de[1]]], *R.pos[j])] for j, l in enumerate(R.ls) if l.de}})


@pagina_
def mentiras(p, k):
    """Lo que el PDF dice que pone (/ActualText, /Alt, /E, /ToUnicode) es para copiar y para leer en voz alta. Aquí dice emojis, órdenes de dar la vuelta y otras palabras."""
    r, e = p.r, p.e
    raras = ("\u202e", "\U0001f468\u200d\U0001f469\u200d\U0001f467", "", "\ufeff", "\U000e0041", "a\u0301\u0302\u0303", "\ud83d", "\u0000", "\ufdfd", "\u200b")
    for n, (nombre, px, clase) in enumerate((("sans", 36, "cid2_mapa"), ("serif_b", 32, "tipo1c"), ("sans_i", 30, "cid0"), ("serif", 28, "tt_simbolica"), ("sans_b", 26, "tipo1"), ("serif_i", 25, "cid2"), ("sans", 22, "cid0"), ("serif", 20, "tipo1c"),
                                            ("sans_bi", 18, "cid2_mapa"))):
        c = cara(nombre)
        R = p.compone(nombre, px, "ABDEGHKMNPQRSTUXYZabdeghkmnpqrstuyz23456789", "latin", parte=0.97)
        cambia = dict(zip(gs := sorted({l.g for l in R.ls if l.g >= 0}), gs[7:] + gs[:7]))
        f = Fuente(e, nombre, R.ls, clase)
        ancho = len(next(iter(f._cod.values())))
        filas = [f"<{f._cod[g].hex()}> <{(raras[i % len(raras)] if i % 2 else de_quien(c).get(cambia[g], 'x')).encode('utf-16-be', 'surrogatepass').hex() or '200b'}>" for i, g in enumerate(gs)]
        tu = e.flujo("", "/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /Miente def /CMapType 2 def 1 begincodespacerange "
                     f"<{'00' * ancho}> <{'ff' * ancho}> endcodespacerange {len(filas)} beginbfchar {' '.join(filas)} endbfchar endcmap CMapName currentdict /CMap defineresource pop end end")
        e.rec["/Font"][f.res] = e.rec["/Font"][f.res][:-2] + f"/ToUnicode {tu} 0 R >>"
        otra = "\ufeff\u202e" + "".join(de_quien(c).get(cambia[l.g], " ") if l.g >= 0 else " " for l in R.ls) + "\u202c\U0001f600"
        clave = ("ActualText", "Alt", "E", "ActualText")[n % 4]

        def ops(M, f=f, R=R, otra=otra, clave=clave):
            return f"/Span << /{clave} <{otra.encode('utf-16-be').hex()}> /Lang (ar) >> BDC {_bt(p, f, R, M)} EMC"
        pon(p, R, f, {"lo que dice": {j: [(cambia[l.g], *R.pos[j])] for j, l in enumerate(R.ls) if l.g >= 0}}, ops=ops)


# --- los códigos -----------------------------------------------------------------------------------------------------------

def codificacion(forma):
    """UTF-8, UTF-16 o UTF-32 de verdad, con un CMap que va en el fichero: códigos de uno a cuatro bytes en la misma cadena. El /Tw solo cuenta en el espacio
    que se escribe con un único byte (ISO 32000-1, 9.3.3), así que en UTF-8 sí y en las otras no."""
    @pagina_
    def f(p, k):
        r, cuenta = p.r, forma == "utf-8"
        for nombre, px, alf, clase in (("sans", 34, "latin", "cid2_mapa"), ("serif", 31, "cirilico", "cid0"), ("u_japones", 32, "con", "cid0"), ("sans_b", 28, "griego", "cid2_mapa"), ("u_emoji", 34, "con", "cid2_mapa"),
                                       ("u_adlam", 28, "con", "cid0"), ("serif_i", 24, "latin", "cid0"), ("u_chino", 26, "con", "cid2_mapa"), ("sans", 20, "cirilico", "cid2_mapa")):
            R = p.compone(nombre, px, alfabeto=alf, parte=0.72)
            tw, c = red(0.3 * R.px), R.c
            ls = [L(l.g, c.av[l.g] if l.g >= 0 else -l.g, de=l.de) for l in R.ls if not l.dx and not l.dy]      # lo que avanza la fuente, sin acercar nada
            sin, con = monta(c, R.px, ls), monta(c, R.px, ls)
            n = 0
            for j, l in enumerate(ls):
                con.pos[j] = (con.pos[j][0] + n * tw, 0.0)
                n += l.g < 0
            R, otro = (con, sin) if cuenta else (sin, con)
            g = fuente(p, R, clase, forma)

            def ops(M, g=g, R=R, tw=tw):
                return f"BT {g.res} {N(R.px)} Tf {N(tw)} Tw {N(*M)} Tm {cadena(b''.join(g.cod(l.g) for l in R.ls), r.random() < 0.5)} Tj ET"
            pon(p, R, g, {"con el otro espacio": {j: [(l.g, *otro.pos[j])] for j, l in enumerate(R.ls)}}, ops=ops)
    return f


@pagina_
def altos(p, k):
    """El chino de los planos 2 y 3 con los CMap de Adobe, que no van en el fichero: cada carácter son dos códigos de dos bytes, y un solo CID."""
    for nombre, px, cmap in (("u_japones", 40, "UniJIS-UTF16-H"), ("u_japones", 34, "UniCNS-UTF16-H"), ("u_japones", 32, "UniJIS-UTF16-H"), ("u_chino", 30, "UniCNS-UTF16-H"), ("u_japones", 27, "UniJIS-UTF16-H"),
                             ("u_japones", 24, "UniJIS-UTF16-H"), ("u_japones", 22, "UniJIS-UTF16-H"), ("u_japones", 20, "UniJIS-UTF16-H")):
        c, px = cara(nombre), red(px * p.r.uniform(0.95, 1.05))
        us = sorted(cids_altos()[cmap]["letras"][nombre])
        ls = [L(c.letras[u], 1060, de=("letra", u)) for _ in range(12) for u in p.r.sample(us, len(us))]
        R = corta(monta(c, px, ls), p.ancho - 2 * MARGEN - 4)
        pon(p, R, Fuente(p.e, nombre, R.ls, "alto:" + cmap))


MALDITOS = sorted({0x0A0A, 0x0A0D, 0x0D0A, 0x0D0D, 0x0008, 0x0009, 0x000A, 0x000D, 0x001B, 0x0028, 0x0029, 0x005C, 0x2829, 0x2928, 0x5C5C, 0x5C28, 0x295C, 0x5C6E, 0x5C30, 0x2028, 0x2029, 0x202E, 0x200B, 0x200D, 0xD800, 0xD83D,
                   0xDBFF, 0xDC00, 0xDE00, 0xDFFF, 0xE000, 0xF8FF, 0xFB01, 0xFDD0, 0xFE0F, 0xFEFF, 0xFFFC, 0xFFFD, 0xFFFE, 0xFFFF, 0x00FF, 0xFF00, 0x0100, 0x7F7F, 0x8080, 0x0020, 0x2000, 0x2020, 0x3000, 0x00AD, 0x00A0, 0x0041})

SIEMPRE = 0x0A0D, 0x2829, 0x5C5C, 0xD800, 0xDFFF, 0xFEFF, 0xFFFE, 0xFFFF


@pagina_
def malditos(p, k):
    """Códigos de dos bytes que en Unicode no son nada bueno: medias parejas, los prohibidos (U+FFFE, U+FFFF), la marca de orden, los controles, y los que en una cadena
    parecen un paréntesis o un salto de línea. Con Identity-H no son caracteres, sino números, y cada uno tiene su letra."""
    r = p.r
    for nombre, px, clase in (("sans", 36, "cid0"), ("serif_b", 32, "cid2_mapa"), ("sans_i", 30, "cid0"), ("serif", 28, "cid0"), ("sans_b", 27, "cid2_mapa"), ("serif_i", 25, "cid0"), ("sans", 22, "cid2_mapa"), ("serif", 20, "cid0"),
                              ("sans_bi", 18, "cid2_mapa")):
        R = p.compone(nombre, px, "abdeghkmnpqrtuvxyz" + "".join(r.sample("ABDEHKMNRTUXYZ23456789", 14)), "latin", parte=0.97)
        f = Fuente(p.e, nombre, R.ls, clase, los_cid=(SIEMPRE, MALDITOS))
        # la primera letra se cambia por la de U+FEFF: la cadena empieza como las de texto de fuera de la página
        bom = next(g for g, b in f._cod.items() if b == b"\xfe\xff")
        R = corta(monta(R.c, R.px, [L(bom, R.c.av[bom])] + R.ls[1:]), p.ancho - 2 * MARGEN - 4)
        literal = r.random() < 0.7

        def ops(M, f=f, R=R, literal=literal):
            return f"BT {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in R.ls), literal)} Tj ET"
        pon(p, R, f, ops=ops)


# --- cuadros -----------------------------------------------------------------------------------------------------------------

TABLAS = ("┌──┬──┐ ╔══╦══╗ ┏━━┳━━┓ ▛▀▀▜░░▒▒▓▓██", "│▒▓│░▒│ ║▖▗║▞▚║ ┃▁▂┃▃▄┃ ▌╱╲▐▏▎▍▌▋▊▉█", "├──┼──┤ ╠══╬══╣ ┣━━╋━━┫ ▙▄▄▟▁▂▃▄▅▆▇█", "│▀▄│█▌│ ║◆◇║●○║ ┃▅▆┃▇█┃ ╭──╮■□▲△◆◇○●", "└──┴──┘ ╚══╩══╝ ┗━━┻━━┛ ╰──╯▝▘▗▖▙▟▛▜")


@pagina_
def cuadros(p, k):
    """Tablas y dibujos con los caracteres de las consolas, que se tienen que tocar de una casilla a otra, a lo ancho y a lo alto."""
    c = cara("u_cuadros")
    for px, clase, forma in ((35, "cid2_mapa", "utf-16-be"), (30, "cid0", "utf-16-be"), (25, "tipo1c", None)):
        paso, sube = round(0.6 * px), int(1.213 * px)      # lo que mide la casilla de la fuente: así se tocan
        ls, pos = [], []
        for f_, t in enumerate(TABLAS):
            for k_, u in enumerate(t):
                if u in c.letras and (k_ + 1) * paso < p.ancho - 2 * MARGEN:
                    ls.append(L(c.letras[u], 600, de=("letra", u)))
                    pos.append((k_ * paso, (len(TABLAS) - 1 - f_) * sube))
        R = Renglon(c, ls, pos, px, len(TABLAS[0]) * paso)
        f = fuente(p, R, clase, forma)
        alto, y = R.sube + R.baja + 7, math.ceil(R.baja) + 3
        M = (1, 0, 0, 1, MARGEN, y)

        def ops(M, f=f, R=R):
            o, y0 = [f"BT {f.res} {N(R.px)} Tf"], None
            for l, (x, y) in zip(R.ls, R.pos):
                o.append(f"{N(1, 0, 0, 1, M[4] + x, M[5] + y)} Tm {cadena(f.cod(l.g), False)} Tj")
            return " ".join(o) + " ET"
        pon(p, R, f, M=M, alto=alto, ops=ops, tolera=1.3, tinta=p.oscura(0.5))


@pagina_
def mezclado(p, k):
    """Un renglón como los de un chat: letras latinas, árabes y chinas, y emojis de colores, uno detrás de otro."""
    r, e = p.r, p.e
    col = tipos_letra.indice()["u_color"]["colores"]
    for n, px in enumerate((38, 34, 31, 28, 26, 24, 21, 18)):
        px, x, o, partes, tinta = red(px * r.uniform(0.95, 1.05)), 0.0, [], [], p.tinta()
        s, largo, y = px / 1000, p.ancho - 2 * MARGEN - 4, 0.42 * px + 3
        alto, x0 = 1.62 * px + 6, MARGEN + r.random()
        turno = ["sans", "color", "naskh", "color", "u_japones", "u_emoji", "sans_b", "u_adlam", "color", "chino_s", "u_mates", "color"]
        turno = (turno[n:] + turno[:n]) * 2
        fuentes, vistas = {}, {}
        for q, nombre in enumerate(turno):
            c = cara("u_color" if nombre == "color" else nombre)
            alf = "con" if nombre.startswith(("u_", "color")) else next(iter(c.palabras))
            w = c.palabras[alf][r.randrange(len(c.palabras[alf]))][1]
            av = sum(z[3] for z in w) * s
            if x + av > largo:
                continue
            partes.append((nombre, c, w, x))
            vistas.setdefault(nombre, []).extend(L(z[0], z[3]) for z in w)
            x += av + 0.27 * px
        for nombre, ls in vistas.items():
            if nombre != "color":
                fuentes[nombre] = Fuente(e, nombre, ls, "cid0" if n % 2 else "cid2_mapa")
        procs = [(c, w) for nombre, c, w, _ in partes if nombre == "color"]
        res, cods = _tipo3(p, [f"{w[-1][3]} 0 d0 " + " ".join(f"{nums(*(red(v / 255) for v in col[z[0]]))} rg {_camino(c, z[0])} f" for z in w) for c, w in procs], [w[-1][3] for _, w in procs]) if procs else (None, [])
        cods, trozos, cel = iter(cods), [], []
        o = [f"{e.pon_color(tinta)} BT"]
        for nombre, c, w, x in partes:
            if nombre == "color":
                o.append(f"{res} {N(px)} Tf {N(1, 0, 0, 1, x0 + x, y)} Tm {cadena(bytes([next(cods)]), False)} Tj")
                v = [([q_ * s + (x0 + x, y) for q_ in c.polis(z[0])], tuple(red(b / 255) for b in col[z[0]])) for z in w]
                trozos.append(v)
                cel.append([t for a, _ in v for t in a])
                continue
            o.append(f"{fuentes[nombre].res} {N(px)} Tf")
            for g, dx, dy, av in w:
                o.append(f"{N(1, 0, 0, 1, x0 + x + dx * s, y + dy * s)} Tm {cadena(fuentes[nombre].cod(g), r.random() < 0.5)} Tj")
                v = [q_ * s + (x0 + x + dx * s, y + dy * s) for q_ in c.polis(g)]
                x += av * s
                if v:
                    trozos.append([(v, None)])
                    cel.append(v)
        o = " ".join(o) + " ET"

        def pinta(q, mal, trozos=trozos, tinta=tinta):
            for v in trozos:
                for z, color in v:
                    q.letra(z, tinta if mal or color is None else color)
        p.tira(alto, cel, pinta, lambda B, o=o: o, ["sin sus colores"], tolera=1.6)


# --- CMaps con mala leche -----------------------------------------------------------------------------------------------------

def _cmap(e, nombre, tramos, cuerpo, base=None, base_n=None, wmode=0):
    """Un CMap del fichero. `base`: el objeto del CMap al que llama; `base_n`, su nombre."""
    t = (f"/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n" + (f"/{base_n} usecmap\n" if base_n else "") + "/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> def\n"
         f"/CMapName /{nombre} def\n/CMapType 1 def\n/WMode {wmode} def\n" + (f"{len(tramos)} begincodespacerange\n" + "\n".join(tramos) + "\nendcodespacerange\n" if tramos else "") + cuerpo
         + "endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n")
    llama = f" /UseCMap {base}" if base else ""
    return e.flujo(f"/Type /CMap /CMapName /{nombre} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /WMode {wmode}{llama}", t)


def _bloques(que, filas):
    return "".join(f"{len(t)} begin{que}\n" + "\n".join(t) + f"\nend{que}\n" for t in (filas[k:k + 90] for k in range(0, len(filas), 90)))


DE_TODO = (("sans", 34, "latin", "cid2_mapa"), ("serif_b", 31, "cirilico", "cid0"), ("u_adlam", 30, "con", "cid2_mapa"), ("sans_i", 28, "griego", "cid0"), ("u_emoji", 32, "con", "cid2_mapa"), ("u_japones", 27, "con", "cid0"), ("serif", 23, "latin", "cid2_mapa"),
           ("u_runas", 22, "con", "cid0"), ("sans_b", 19, "cirilico", "cid2_mapa"))


@pagina_
def encadenados(p, k):
    """Un CMap que llama a otro del fichero (/UseCMap), y ese a un tercero: cada uno trae una parte de las letras."""
    r = p.r
    for n, (nombre, px, alf, clase) in enumerate(DE_TODO):
        R, pisos, suyo = p.compone(nombre, px, alfabeto=alf, parte=0.96), 2 + n % 2, {}

        def cmap(e, base, glifos, cids):
            cods = dict(zip(glifos[1:], r.sample(range(0x2121, 0x7E7E), len(glifos) - 1)))
            orden = [g for g in sorted({l.g for l in R.ls if l.g >= 0})] + [g for g in glifos[1:] if g not in {l.g for l in R.ls if l.g >= 0}]
            suyo.update({g: i % pisos for i, g in enumerate(orden)})        # de cada una, en qué piso está
            num, abajo, nombre_ = {g: i for i, g in enumerate(glifos)}, None, None
            for q in range(pisos):
                filas = [f"<{cods[g]:04x}> {cids[num[g]]}" for g in glifos[1:] if suyo[g] == q]
                este = base + ("-H" if q == pisos - 1 else "-Piso%d" % q)
                o = _cmap(e, este, ["<0000> <FFFF>"] if not q else [], _bloques("cidchar", filas), f"{abajo} 0 R" if q else None, nombre_)
                abajo, nombre_ = o, este
            return f"{abajo} 0 R", {g: cods[g].to_bytes(2, "big") for g in cods}
        f = Fuente(p.e, nombre, R.ls, clase, cmap_suyo=cmap)
        pon(p, R, f, {"solo el de arriba": {j: [(l.g, *R.pos[j])] if suyo[l.g] == pisos - 1 else [] for j, l in enumerate(R.ls) if l.g >= 0}})


@pagina_
def a_rangos(p, k):
    """Códigos de uno, dos y tres bytes en la misma cadena, y los CID por tramos (begincidrange)."""
    r = p.r
    for nombre, px, alf, clase in DE_TODO:
        R = p.compone(nombre, px, alfabeto=alf, parte=0.96)

        def cmap(e, base, glifos, cids):
            n = len(glifos) - 1
            a, b = n // 3, 2 * n // 3           # los glifos van por orden de CID, y los tramos son de los de seguido
            u1, u2, u3 = r.randrange(0x21, 0x30), 0x8100 + (r.randrange(0x20) << 8) + 0x41, 0xE0A141 + (r.randrange(0x10) << 16)
            cods = [(u1 + i).to_bytes(1, "big") if i < a else (u2 + i - a).to_bytes(2, "big") if i < b else (u3 + i - b).to_bytes(3, "big") for i in range(n)]
            filas, i = [], 0
            while i < n:
                j = i
                while j + 1 < n and j + 1 not in (a, b) and cids[j + 2] == cids[j + 1] + 1 and j - i < 6:
                    j += 1
                filas.append(f"<{cods[i].hex()}> <{cods[j].hex()}> {cids[i + 1]}")
                i = j + 1
            return "%d 0 R" % _cmap(e, base + "-H", ["<20> <7E>", "<8140> <A0FE>", "<E0A140> <EFFEFE>"], _bloques("cidrange", filas)), {g: cods[i] for i, g in enumerate(glifos[1:])}
        pon(p, R, Fuente(p.e, nombre, R.ls, {"cid2_mapa": "cid2", "cid0": "cid0_nombres"}[clase], cmap_suyo=cmap))


@pagina_
def sin_cid(p, k):
    """Códigos que están en el CMap, pero sin CID: la norma (ISO 32000-1, 9.7.6.2) manda buscarlos en su /notdefrange, que aquí da una letra que se ve."""
    r = p.r
    for nombre, px, alf, clase in DE_TODO:
        R = p.compone(nombre, px, alfabeto=alf, parte=0.72)
        c, vistas = R.c, sorted({l.g for l in R.ls if l.g >= 0 and R.c.av[l.g] > 250})
        comodin, ls, hay = r.choice(vistas), [], []
        for l in R.ls:
            ls.append(L(l.g, l.av, l.dx, l.dy, l.de))
            if l.g < 0:                         # tras cada espacio, el comodín, con un código sin CID
                hay.append(len(ls))
                ls += [L(comodin, c.av[comodin], de="sin"), L(l.g, -l.g)]
        R = corta(monta(c, R.px, ls), p.ancho - 2 * MARGEN - 4)
        libres = []

        def cmap(e, base, glifos, cids):
            cods = dict(zip(glifos[1:], r.sample(range(0x2121, 0x7E7E), len(glifos) - 1)))
            libres.extend(r.sample(range(0x8000, 0x8FFF), 40))
            filas = [f"<{cods[g]:04x}> {cids[i + 1]}" for i, g in enumerate(glifos[1:])]
            return "%d 0 R" % _cmap(e, base + "-H", ["<0000> <FFFF>"], _bloques("cidchar", filas) + f"1 beginnotdefrange\n<8000> <8fff> {cids[glifos.index(comodin)]}\nendnotdefrange\n"), {g: v.to_bytes(2, "big") for g, v in cods.items()}
        f = Fuente(p.e, nombre, R.ls, clase, cmap_suyo=cmap)
        cods = {j: libres[q % 40].to_bytes(2, "big") if l.de == "sin" else f.cod(l.g) for q, (j, l) in enumerate(enumerate(R.ls))}

        def ops(M, f=f, R=R, cods=cods):
            o = [f"BT {f.res} {N(R.px)} Tf"]    # cada palabra por su lado, que las hay con sus marcas
            for j, l in enumerate(R.ls):
                if l.g >= 0:
                    o.append(f"{N(1, 0, 0, 1, M[4] + R.pos[j][0], M[5] + R.pos[j][1])} Tm {cadena(cods[j], False)} Tj")
            return " ".join(o) + " ET"
        pon(p, R, f, {"sin el comodín": {j: [] if l.de == "sin" else [(l.g, *R.pos[j])] for j, l in enumerate(R.ls) if l.g >= 0}}, ops=ops)


@pagina_
def raros(p, k):
    """Los CMaps de Adobe que casi nadie prueba, cada uno con sus códigos: los de Mac, los del Shift JIS alargado, el JIS de siete bits, el EUC de Taiwán (de cuatro bytes), el de Hong Kong..."""
    for nombre, px, cmap in (("japones", 32, "90msp-RKSJ-H"), ("chino_s", 30, "GBK2K-H"), ("chino_t", 29, "CNS-EUC-H"), ("coreano", 28, "KSC-EUC-H"), ("japones", 26, "H"), ("chino_t", 25, "HKscs-B5-H"), ("coreano", 24, "UniKS-UCS2-H"),
                             ("japones", 23, "UniJIS-UCS2-HW-H"), ("chino_s", 22, "GBpc-EUC-H"), ("japones", 21, "83pv-RKSJ-H"), ("coreano", 20, "KSCpc-EUC-H"), ("chino_t", 20, "B5pc-H"), ("japones", 18, "Ext-RKSJ-H"), ("chino_s", 18, "GB-EUC-H")):
        c, px = cara(nombre), red(px * p.r.uniform(0.95, 1.05))
        us = sorted(cids_raros()[cmap]["letras"][nombre])
        ls = [L(c.letras[u], c.av[c.letras[u]], de=("letra", u)) for u in p.r.sample(us, 60)]
        R = corta(monta(c, px, ls), p.ancho - 2 * MARGEN - 4)
        pon(p, R, Fuente(p.e, nombre, R.ls, "raro:" + cmap), aire=3)


@pagina_
def en_vertical(p, k):
    """Texto de arriba abajo con un CMap del fichero: lo dice su /WMode, y los códigos son de UTF-16, con las parejas de los planos altos."""
    r, e = p.r, p.e
    for nombre, px, alto in (("u_japones", 34, 270), ("u_chino", 27, 220), ("u_emoji", 25, 180)):
        c, de = cara(nombre), None
        de = de_quien(c)
        s, us, cols, x = px / c.upem, sorted(c.letras.values()), [], p.ancho - MARGEN - px * 0.7
        while x > MARGEN + px * 0.6:
            col = [r.choice(us) for _ in range(int((alto - 6) / px))]
            cols.append([(g, x - c.av[g] * s / 2, alto - 3 - i * px - 880 * s) for i, g in enumerate(col)])
            x -= px * 1.4
        gs = sorted({q[0] for col in cols for q in col})

        def cmap(e, base, glifos, cids, de=de):
            cods = {g: de.get(g, chr(0xF0000 + g)).encode("utf-16-be") for g in glifos[1:]}
            return "%d 0 R" % _cmap(e, base + "-V", ["<0000> <D7FF>", "<D800DC00> <DBFFDFFF>", "<E000> <FFFF>"], _bloques("cidchar", [f"<{cods[g].hex()}> {cids[i + 1]}" for i, g in enumerate(glifos[1:])]), wmode=1), cods
        f = Fuente(e, nombre, [L(g, c.av[g]) for g in gs], "cid0" if nombre != "u_chino" else "cid2_mapa", cmap_suyo=cmap)
        tinta = p.tinta()
        o = f"{e.pon_color(tinta)} BT {f.res} {N(px)} Tf " + " ".join(f"{N(1, 0, 0, 1, col[0][1] + c.av[col[0][0]] * s / 2, alto - 3)} Tm {cadena(b''.join(f.cod(q[0]) for q in col), r.random() < 0.5)} Tj" for col in cols) + " ET"
        bien = [[z * s + (x_, y_) for z in c.polis(g)] for col in cols for g, x_, y_ in col]
        mal_ = []
        for col in cols:                        # tumbado: una detrás de otra, desde el mismo sitio
            x_ = col[0][1] + c.av[col[0][0]] * s / 2
            for g, *_ in col:
                mal_.append([z * s + (x_, alto - 3) for z in c.polis(g)])
                x_ += c.av[g] * s

        def pinta(q, mal, bien=bien, mal_=mal_, tinta=tinta):
            for z in mal_ if mal else bien:
                q.letra(z, tinta)
        p.tira(alto, bien, pinta, lambda B, o=o: o, ["en horizontal"], tolera=1.4)


# --- dibujos dentro de letras ----------------------------------------------------------------------------------------------------

@pagina_
def color_fundido(p, k):
    """Los emojis de colores como los guardan ahora los navegadores: una Type 3 en la que cada uno se recorta, se rellena con un degradado y lleva encima otro translúcido."""
    r, e = p.r, p.e
    c = cara("u_emoji_b")
    for px in (56, 50, 44, 40, 36, 32, 28):
        px = red(px * r.uniform(0.95, 1.05))
        s, x, gs = px / c.upem, 0.0, []
        while x + 1300 * s < p.ancho - 2 * MARGEN - 4:
            g = r.choice(sorted(c.letras.values()))
            gs.append((g, r.choice(sorted(c.letras.values())), x))
            x += 1360 * s
        procs, colores, sh, y0, y1 = [], [], [], -150, 900
        for n, (g, h, _) in enumerate(gs):
            a, b, z = p.tinta(), p.tinta(), p.tinta()
            while sum(abs(u - v) for u, v in zip(a, b)) < 0.8:
                b = p.tinta()
            colores.append((np.array(a), np.array(b), z))
            sh.append(f"/D{n} << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 {y0} 0 {y1}] /Extend [true true] /Function << /FunctionType 2 /Domain [0 1] /C0 [{nums(*a)}] /C1 [{nums(*b)}] /N 1 >> >>")
            procs.append(f"1360 0 d0 q {_camino(c, g)} W n /D{n} sh Q /T gs {nums(*z)} rg {_camino(c, h)} f")
        res, cods = _tipo3(p, procs, [1360] * len(gs), f"/Shading << {' '.join(sh)} >> /ExtGState << /T << /ca 0.4 >> >>")
        alto, x0, y = 1.24 * px + 6, MARGEN + r.random(), 0.27 * px + 3
        o = f"{e.pon_color(p.tinta())} BT {res} {N(px)} Tf {N(1, 0, 0, 1, x0, y)} Tm {cadena(bytes(cods), r.random() < 0.5)} Tj ET"      # de una vez: el translúcido no puede pasar a la siguiente

        def pinta(q, mal, gs=gs, colores=colores, s=s, x0=x0, y=y):
            for (g, h, x), (a, b, z) in zip(gs, colores):
                pos = lambda g_: [w * s + (x0 + x, y) for w in c.polis(g_)]
                t = lambda X, Y: np.clip(((Y - y) / s - y0) / (y1 - y0), 0, 1)
                q.letra(pos(g), tuple((a + b) / 2) if mal == "sin degradado" else lambda X, Y: a + (b - a) * t(X, Y)[..., None])
                q.letra(pos(h), z, 1.0 if mal == "opaco" else 0.4)
        p.tira(alto, [[w * s + (x0 + x, y) for v in (g, h) for w in c.polis(v)] for g, h, x in gs], pinta, lambda B, o=o: o, ["sin degradado", "opaco"], tolera=3.5, tono=1.5)


@pagina_
def letras_en_letras(p, k):
    """Teclas y carteles: cada letra de la Type 3 es una caja que lleva dentro letras de otra fuente (y esa, a veces, otra Type 3). La matriz de la fuente, torcida."""
    r, e = p.r, p.e
    for n, (nombre, px, clase) in enumerate((("sans_b", 52, "cid2_mapa"), ("japones_b", 48, "cid0"), ("serif_b", 44, "tipo1c"), ("coreano_b", 40, "cid0"), ("sans_b", 38, "tipo3"), ("hebreo_b", 36, "tipo1"), ("chino_s_b", 34, "cid2"), ("sans_b", 30, "tt_simbolica"))):
        c, px = cara(nombre), red(px * r.uniform(0.95, 1.05))
        us = [u for u in c.letras if not u.isspace() and 450 < c.av[c.letras[u]] <= 1000 and ord(u) > 47 and (z := np.concatenate(c.polis(c.letras[u])))[:, 1].max() < 900 and z[:, 1].min() > -200]
        ancho, sesgo = 1300, r.choice([-0.2, -0.12, 0.12, 0.2])
        cuantas = int((p.ancho - 2 * MARGEN - 0.4 * px) / (1.4 * px))
        cual = [c.letras[u] for u in (r.sample(us, cuantas) if len(us) >= cuantas else r.choices(us, k=cuantas))]
        f = Fuente(e, nombre, [L(g, c.av[g]) for g in cual], clase)
        dentro = e.rec["/Font"][f.res]
        caja, tinta = p.oscura(0.35), (1.0, 1.0, 1.0)
        marco = [(60, -170), (1240, -170), (1240, 880), (60, 880)]
        procs = [f"1400 0 d0 {nums(*caja)} rg " + " ".join(f"{a} {b} {'l' if i else 'm'}" for i, (a, b) in enumerate(marco)) + f" h f {nums(*tinta)} rg BT {f.res} {900000 // c.upem} Tf 1 0 0 1 {num_(650 - 0.45 * c.av[g] * 1000 / c.upem)} 30 Tm {cadena(f.cod(g), r.random() < 0.5)} Tj ET" for g in cual]
        res, cods = _tipo3(p, procs, [1400] * len(cual), f"/Font << {f.res} {dentro} >>", f"0.001 0 {sesgo * 0.001:.5f} 0.001 0 0")
        alto, x0, y = 1.16 * px + 6, MARGEN + 0.2 * px + r.random(), 0.19 * px + 3
        o = f"{e.pon_color(p.tinta())} BT {res} {N(px)} Tf {N(1, 0, 0, 1, x0, y)} Tm {cadena(bytes(cods), False)} Tj ET"
        s = px / 1000
        lleva = lambda z, i: np.stack([(z[:, 0] + sesgo * z[:, 1]) * s + x0 + 1400 * s * i, z[:, 1] * s + y], 1)
        k_ = 900 // 1 / c.upem
        cajas = [[lleva(np.array(marco, float), i)] for i in range(len(cual))]
        letras_ = [[lleva(z * k_ + (650 - 0.45 * c.av[g] * 1000 / c.upem, 30), i) for z in c.polis(g)] for i, g in enumerate(cual)]

        def pinta(q, mal, cajas=cajas, letras_=letras_, caja=caja, tinta=tinta):
            for a, b in zip(cajas, letras_):
                q.letra(a, caja)
                if not mal:
                    q.letra(b, tinta)
        p.tira(alto, cajas, pinta, lambda B, o=o: o, ["la caja vacía"], tolera=2.4)


def num_(v):
    return N(red(v))


PAGINAS = [("escrituras antiguas", antiguas), ("escrituras de hoy que nadie prueba", vivas), ("sílabas y signos de medio mundo", mas_vivas), ("matemáticas, música, naipes y alquimia", signos),
           ("chino de los planos 2 y 3", chino), ("la otra forma del mismo carácter", variantes), ("marcas amontonadas", marcas), ("marcas que unen, tachan y encierran", dobles), ("emojis", emoji), ("emojis juntados", emoji_juntos),
           ("emojis de colores", color_tipo3), ("emojis de colores, por capas", color_capas), ("emojis de colores, en foto", color_imagen), ("mezclado todo", mezclado), ("caracteres que dan la vuelta al texto", del_reves),
           ("caracteres que no se ven", invisibles), ("caracteres gemelos", gemelos), ("lo que dice y lo que pone", mentiras), ("UTF-8", codificacion("utf-8")), ("UTF-16", codificacion("utf-16-be")), ("UTF-32", codificacion("utf-32-be")), ("chino de los planos 2 y 3, con los CMaps de Adobe", altos), ("códigos malditos", malditos), ("cuadros de consola", cuadros)]
MAS = [("CMaps que llaman a otros", encadenados), ("códigos de uno, dos y tres bytes", a_rangos), ("códigos sin letra", sin_cid), ("los CMaps de Adobe que nadie prueba", raros), ("vertical con su propio CMap", en_vertical),
       ("emojis con degradado y transparencia", color_fundido), ("letras dentro de letras", letras_en_letras)]
