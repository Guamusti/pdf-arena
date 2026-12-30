"""Las páginas de ligaduras de las pruebas de texto (letras.py), pedidas por el usuario el 30-12-2026.

En un PDF la ligadura ya viene hecha: el fichero dice qué glifo va, y el lector solo tiene que pintarlo. Así que lo que se mira es que la encuentre por
cualquiera de sus nombres, que no la parta (tampoco al separar las letras, estirarla o ponerle una raya) y que no junte por su cuenta las que van sueltas,
aunque la fuente traiga la tabla para hacerlo. El fallo típico de cada línea es la misma palabra, sin ligar (o ligada)."""
import math

from corrientes import por, red
from letras_base import Fuente, L, LIGADAS, MARGEN, cadena, letra, palabra
from letras_mas import N, Renglon, _borde, _bt, caja_, pagina_
from tipos_letra import cara

SUELTA = {u: n for u, n in LIGADAS.items()}
PALABRAS = ("oﬁcina aﬂuente caﬀè waﬄe ﬂuﬀy diﬃcult sﬁnge ﬂauta aﬁnar souﬄé baﬄing oﬀside oﬃce ﬁordo eﬃcient shuﬄe ﬁgura Pﬁﬀerling Schiﬀahrt inﬂar reﬂejo ﬁn ﬂor "
            "traﬃc oﬀ ﬁlm ﬂecha graﬃti riﬀ ﬁjo riﬂe eﬀet eﬃcace suﬃsant Giraﬀe Griﬀ aﬃche").split()
DOS = [t for t in PALABRAS if not set(t) & set("ﬀﬃﬄ") and t.isalpha()]
ASCII_ = [t for t in PALABRAS if all(u in SUELTA or u.isascii() for u in t)]


def texto_(p, nombre, px, palabras=PALABRAS, tc=0.0, largo=None):
    """Un renglón de esas palabras, con sus ligaduras."""
    r, c = p.r, cara(nombre)
    px = round(px * r.uniform(0.95, 1.05), 2)
    s, hueco = px / c.upem, -round(c.upem * r.uniform(0.24, 0.3))
    largo, ls, x, quedan = largo or p.ancho - 2 * MARGEN - 4, [], 0.0, r.sample(palabras, len(palabras))
    ancho = lambda v: sum(l.av * s + tc for l in v)
    for t in quedan * 3:
        v = ([L(hueco, -hueco)] if ls else []) + [letra(c, u) for u in t]
        if ancho(ls + v) <= largo:
            ls += v
    pos = []
    for l in ls:
        pos.append((x, 0.0))
        x += l.av * s + tc
    return Renglon(c, ls, pos, px, x)


def compuesto(p, nombre, px, como="con"):
    """Un renglón de las palabras ya compuestas de esa cara."""
    r, c = p.r, cara(nombre)
    px = round(px * r.uniform(0.95, 1.05), 2)
    s, hueco, largo = px / c.upem, round(c.upem * r.uniform(0.3, 0.4)), p.ancho - 2 * MARGEN - 4
    ls, pos, x = [], [], 0.0
    n = len(c.palabras[como])
    for i in r.sample(range(n), n) * 3:
        v = ([L(-hueco, hueco)] if ls else []) + palabra(c, como, i)
        if x + sum(l.av for l in v) * s <= largo:
            for l in v:
                pos.append((x + l.dx * s, l.dy * s))
                x += l.av * s
            ls += v
    return Renglon(c, ls, pos, px, x)


def cambios(R, tc=0.0):
    """Lo que saldría si las ligaduras fueran letras sueltas: {glifo del renglón: [(glifo, x, y)]}, en píxeles desde el principio."""
    c, s, out = R.c, R.s, {}
    for j, (l, (x, y)) in enumerate(zip(R.ls, R.pos)):
        if l.de is None:
            continue
        if l.de[0] == "letra":
            if l.de[1] in SUELTA:
                out[j] = []
                for u in SUELTA[l.de[1]]:
                    g = c.letras[u]
                    out[j].append((g, x, y))
                    x += c.av[g] * s + tc
        elif l.de[1] == "con" and l.de[3] == 0:  # la palabra entera
            x -= l.dx * s
            suyos = []
            for g, dx, dy, av in c.palabras["sin"][l.de[2]][1]:
                suyos.append((g, x + dx * s, dy * s))
                x += av * s
            con = [(R.ls[j + k].g, R.pos[j + k]) for k in range(l.de[4])]
            if [(g, round(a, 1), round(b, 1)) for g, a, b in suyos] != [(g, round(a, 1), round(b, 1)) for g, (a, b) in con]:
                out.update({j + k: [] for k in range(l.de[4])})
                out[j] = suyos
    return out


def polis_de(R, v, M):
    """Los contornos de esos glifos sueltos."""
    r = []
    for g, x, y in v:
        a, b, c, d, e, f = por((R.s, 0, 0, R.s, x, y), M)
        r += [q @ [[a, b], [c, d]] + (e, f) for q in R.c.polis(g)]
    return r


def tounicode(p, f, dice):
    """Le pone a la fuente su /ToUnicode: {glifo: texto}."""
    n = len(next(iter(f._cod.values())))
    filas = [f"<{f._cod[g].hex()}> <{u.encode('utf-16-be').hex()}>" for g, u in dice.items()]
    tu = p.e.flujo("", "/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /Texto def /CMapType 2 def 1 begincodespacerange "
                   f"<{'00' * n}> <{'ff' * n}> endcodespacerange " + " ".join(f"{len(filas[a:a + 90])} beginbfchar " + " ".join(filas[a:a + 90]) + " endbfchar" for a in range(0, len(filas), 90))
                   + " endcmap CMapName currentdict /CMap defineresource pop end end")
    p.e.rec["/Font"][f.res] = p.e.rec["/Font"][f.res][:-2] + f"/ToUnicode {tu} 0 R >>"


def dicen(R):
    """Qué texto es cada glifo: la ligadura, sus letras."""
    return {l.g: SUELTA.get(l.de[1], l.de[1]) for l in R.ls if l.de and l.de[0] == "letra"}


def renglon(p, R, f, mal="sin ligar", extra="", aire=4):
    """La tira de siempre: el renglón de un color, y la trampa de verlo sin ligar."""
    alto, y = p.baja(R, aire)
    M, js, tinta, otro = (1, 0, 0, 1, p.x0(R), y), R.visibles(), p.tinta(), cambios(R)
    o = f"{p.e.pon_color(tinta)} {_bt(p, f, R, M, extra)}"

    def pinta(q, m):
        for j in js:
            q.letra(polis_de(R, otro[j], M) if m and j in otro else R.contornos(j, M), tinta)
    p.tira(alto, [R.contornos(j, M) for j in js], pinta, lambda B: o, [mal])


@pagina_
def estilos(p, k):
    for nombre, px, clase in (("lig_sans", 36, "cid2"), ("lig_serif_b", 34, "cid0"), ("lig_sans_i", 32, "tipo1c"), ("lig_serif_bi", 30, "tipo1"), ("lig_sans_b", 28, "tt_simbolica"), ("lig_serif", 27, "cid2_mapa"),
                              ("lig_sans_negra", 25, "otf"), ("lig_serif_i", 24, "cid0"), ("lig_sans_bi", 22, "cid2"), ("lig_sans", 18, "tipo3"), ("lig_serif", 16, "tipo1c"), ("lig_serif_i", 14, "cid2")):
        R = texto_(p, nombre, px)
        f = Fuente(p.e, nombre, R.ls, clase)
        tounicode(p, f, dicen(R))
        renglon(p, R, f)


@pagina_
def por_nombre(p, k):
    """La misma ligadura se llama de cinco maneras, y en las TrueType hay que pasar del nombre a la letra (U+FB01...)."""
    puntos = {u: "uni%04X" % ord(u) for u in SUELTA}
    partes = {u: "_".join(n) for u, n in SUELTA.items()}
    liga = {u: n + ".liga" for u, n in partes.items()}
    for nombre, px, clase, nombres, pal in (("lig_sans", 34, "tipo1_nombres", SUELTA, PALABRAS), ("lig_serif_b", 32, "tipo1c", partes, PALABRAS), ("lig_serif", 30, "tt_nombres", None, ASCII_), ("lig_serif_i", 28, "tipo1_nombres", puntos, PALABRAS),
                                            ("lig_sans_i", 28, "tt_macroman", None, DOS), ("lig_sans_b", 25, "tipo1c", liga, PALABRAS), ("lig_sans_bi", 24, "tt_nombres", None, ASCII_), ("lig_serif_bi", 22, "tipo1_nombres", partes, PALABRAS),
                                            ("lig_serif", 20, "tt_macroman", None, DOS), ("lig_sans", 17, "tipo1c", puntos, PALABRAS)):
        R = texto_(p, nombre, px, pal)
        renglon(p, R, Fuente(p.e, nombre, R.ls, clase, nombra={cara(nombre).letras[u]: n for u, n in nombres.items()} if nombres else None))


@pagina_
def sueltas(p, k):
    """Al revés: aquí las letras van sueltas, y la fuente trae su tabla de ligaduras. Quien le pase el texto a un componedor las junta."""
    for nombre, px, clase in (("lig_sans", 36, "cid2"), ("lig_serif", 34, "tt_winansi"), ("lig_serif_b", 31, "cid2_mapa"), ("lig_sans_i", 30, "tt_winansi"), ("lig_serif_i", 28, "cid2"), ("lig_sans_b", 26, "tt_winansi"),
                              ("lig_serif_bi", 24, "cid2"), ("lig_sans", 21, "tt_winansi"), ("lig_serif", 18, "cid2_mapa"), ("lig_serif_b", 16, "tt_winansi")):
        c = cara(nombre)
        junto = texto_(p, nombre, px, tc=0)
        ls, pos, liga, x = [], [], {}, 0.0
        for l in junto.ls:
            t = l.de[1] if l.de else ""
            v = [letra(c, u) for u in SUELTA[t]] if t in SUELTA else [l]
            if t in SUELTA:
                liga[len(ls)] = l.g, x
            for m in v:
                ls.append(m)
                pos.append((x, 0.0))
                x += m.av * junto.s
        while x > p.ancho - 2 * MARGEN - 2:     # sueltas ocupan un poco más
            x -= ls.pop().av * junto.s
            pos.pop()
        liga = {j: v for j, v in liga.items() if j + 2 < len(ls)}
        R = Renglon(c, ls, pos, junto.px, x)
        f = Fuente(p.e, nombre, ls, clase, tabla={g: u for u, g in c.letras.items()} if clase != "tt_winansi" else None, liga={tuple(c.letras[x] for x in n): c.letras[u] for u, n in SUELTA.items()})
        tounicode(p, f, dicen(R))
        alto, y = p.baja(R)
        M, js, tinta = (1, 0, 0, 1, p.x0(R), y), R.visibles(), p.tinta()
        otro = {}
        for j, (g, x0) in liga.items():
            n = len(SUELTA[next(u for u in SUELTA if c.letras[u] == g)])
            otro.update({j + i: [] for i in range(n)})
            otro[j] = [(g, x0, 0.0)]
        o = f"{p.e.pon_color(tinta)} BT {f.res} {N(R.px)} Tf {N(*M)} Tm {cadena(b''.join(f.cod(l.g) for l in ls), p.r.random() < 0.5)} Tj ET"

        def pinta(q, mal, R=R, M=M, js=js, tinta=tinta, otro=otro):
            for j in js:
                q.letra(polis_de(R, otro[j], M) if mal and j in otro else R.contornos(j, M), tinta)
        p.tira(alto, [R.contornos(j, M) for j in js], pinta, lambda B, o=o: o, ["ligadas"])


@pagina_
def codigo(p, k):
    """Las de programar: el dibujo de «=>» es un glifo que se sale hacia atrás, por encima de otros vacíos."""
    for nombre, px, clase in (("lig_codigo", 34, "cid2"), ("lig_codigo_b", 32, "cid0"), ("lig_codigo", 30, "tipo1c"), ("lig_codigo_b", 28, "tt_simbolica"), ("lig_codigo", 26, "tipo1"), ("lig_codigo", 24, "otf"),
                              ("lig_codigo_b", 22, "cid2_mapa"), ("lig_codigo", 20, "tipo3"), ("lig_codigo", 18, "cid0"), ("lig_codigo_b", 16, "tipo1c")):
        R = compuesto(p, nombre, px)
        renglon(p, R, Fuente(p.e, nombre, R.ls, clase))


@pagina_
def otras(p, k):
    """El lam-alef y el nombre de Dios en árabe, y las armenias."""
    for nombre, px, clase in (("lig_naskh", 40, "cid2"), ("lig_armenio", 34, "tipo1c"), ("lig_naskh_b", 36, "cid0"), ("lig_armenio_serif", 32, "cid2"), ("lig_naskh", 30, "tipo1"), ("lig_armenio_b", 28, "tt_simbolica"), ("lig_naskh_b", 26, "otf"),
                              ("lig_armenio_serif", 22, "cid0"), ("lig_naskh", 22, "cid2_mapa"), ("lig_armenio", 18, "cid2")):
        R = compuesto(p, nombre, px)
        renglon(p, R, Fuente(p.e, nombre, R.ls, clase))


@pagina_
def vestidas(p, k):
    """Subrayadas, tachadas, de otro color, separadas, estiradas, con la negrita y la cursiva inventadas, y marcadas hasta la mitad."""
    e, r = p.e, p.r
    for j, (nombre, px, clase, que) in enumerate((("lig_sans", 34, "cid2", "raya"), ("lig_serif_b", 32, "tipo1c", "tacha"), ("lig_serif_i", 31, "cid0", "color"), ("lig_sans_b", 28, "tipo1", "separa"), ("lig_serif", 26, "tt_simbolica", "estira"),
                                                  ("lig_sans", 32, "cid2", "word"), ("lig_serif_bi", 28, "cid0", "marca"), ("lig_sans_i", 26, "tipo1c", "raya"), ("lig_sans_bi", 25, "cid2", "tacha"), ("lig_serif", 24, "tipo1", "separa"))):
        tc, tz = (0.16 * px if que == "separa" else 0.0), (1.5 if que == "estira" else 1.0)
        R = texto_(p, nombre, px, tc=tc, largo=(p.ancho - 2 * MARGEN - 8) / tz)
        f, js, otro = Fuente(e, nombre, R.ls, clase), R.visibles(), cambios(R, tc)
        alto, y = p.baja(R, 0.2 * R.px + 3 if que == "raya" else 5)
        x, tinta, dos = p.x0(R), p.tinta(), p.tinta()
        M = Tm = (1, 0, 0, 1, x, y)
        g, extra = max(2, round(0.08 * R.px)), ""
        cajas = {i: (x + R.pos[i][0] + 0.03 * R.px, x + R.pos[i][0] + R.ls[i].av * R.s - 0.03 * R.px) for i in otro}
        v = y + (0.27 if que == "tacha" else -0.17) * R.px
        encima, males, tolera, grosor = "", ["sin ligar"], 1.0, 0.0
        if que in ("raya", "tacha"):
            encima = f"{e.pon_color(dos)} " + " ".join(f"{N(a, v - g / 2, b - a, g)} re" for a, b in cajas.values()) + " f"
            males, tolera = males + ["sin raya"], 1.5
        elif que == "separa":
            extra = N(tc) + " Tc"
        elif que == "estira":
            extra, M = N(100 * tz) + " Tz", (tz, 0, 0, 1, x, y)
        elif que == "word":
            grosor = red(0.034 * R.px)
            extra = f"{e.pon_color(tinta, True)} {N(grosor)} w 0 j 10 M 2 Tr"
            M = Tm = (1, 0, round(math.tan(math.radians(12)), 4), 1, x, y)
        elif que == "marca":                    # la selección acaba en mitad de la ligadura
            gs, dos = e.recurso("/ExtGState", "<< /ca 0.4 >>"), (0.1, 0.35, 0.9)
            cajas = {i: (a, (a + b) / 2) for i, (a, b) in cajas.items()}
            encima = f"q {gs} gs {e.pon_color(dos)} " + " ".join(f"{N(a, 2, b - a, alto - 4)} re" for a, b in cajas.values()) + " f Q"
        if que == "color":
            o, antes = [f"BT {f.res} {N(R.px)} Tf {N(*M)} Tm"], 0.0
            for i, l in enumerate(R.ls):
                if i in js:
                    o.append(e.pon_color(dos if i in otro else tinta))
                o.append(p.muestra(f, R, [i], x=antes))
                antes = R.pos[i][0] + l.av * R.s
            o = " ".join(o) + " ET"
            males.append("de un color")
        else:
            o = f"{e.pon_color(tinta)} {_bt(p, f, R, Tm, extra, tc=tc)} {encima}"

        def pinta(q, mal, R=R, M=M, js=js, tinta=tinta, dos=dos, otro=otro, que=que, cajas=cajas, v=v, g=g, grosor=grosor):
            for i in js:
                t = polis_de(R, otro[i], M) if mal == "sin ligar" and i in otro else R.contornos(i, M)
                q.letra(t, dos if que == "color" and i in otro and mal != "de un color" else tinta)
                if que == "word" and t:
                    q.letra(_borde(t, grosor), tinta)
            if que in ("raya", "tacha") and mal != "sin raya":
                q.mascara(q.tapa(*([caja_(a, v - g / 2, b, v + g / 2)] for a, b in cajas.values())), dos)
            elif que == "marca":
                q.mascara(q.tapa(*([caja_(a, 2, b, q.h - 2)] for a, b in cajas.values())), dos, 0.4)
        cel = [(R.contornos(i, M), [caja_(cajas[i][0], v - g, cajas[i][1], v + g)] if que in ("raya", "tacha") and i in otro else []) for i in js]
        p.tira(alto, cel, pinta, lambda B, o=o: o, males, tolera=tolera)
