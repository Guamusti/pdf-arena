"""Las pruebas de CONFORMIDAD que nacen de un fallo visto en un lector (29-12-2026): al revisar un PR, todo fallo de dibujo que
sale en un PDF válido acaba aquí, y se le pasa a todos. Entre paréntesis, en quién se vio y con qué versión.

Las usa conforme.py; no se ejecuta solo. Cada prueba es una función que recibe su azar y sus colores (el primero, el fondo) y
devuelve (objetivo, lo que sale con cada fallo, función que escribe el PDF y, si los hay, otros objetivos que valen). Los colores se sortean hasta que el objetivo queda
lejos del blanco, del negro, del gris y de los fallos típicos (`lejos`). Sin semilla, el azar es siempre el mismo.

Casi todas se juzgan como las demás, por el color medio del centro de la página. Las que necesitan mirar más de cerca dicen en
qué cajas (ZONAS, en puntos), y las que necesitan dibujar otra página antes, cuáles (PAGINAS): se juzga la última.
"""
import base64
import math
import random
import struct
import zlib

C = None            # el módulo conforme, que se apunta aquí al importarnos
LISTA = {}          # nombre: (categoría, descripción, función, número de colores, lejos)
ZONAS = {}          # nombre: [(x0, y0, x1, y1), ...]
PAGINAS = {}        # nombre: (páginas que se piden)
TAMBIEN = {}        # nombre: otros objetivos que también valen, porque la norma deja pintar entero todo píxel que se toca (§10.6.5)
_ELEGIDAS = {}      # nombre: (objetivo, función que escribe el PDF)


def prueba(categoria, desc, colores=2, lejos=25, zonas=None, paginas=None):
    def pon(f):
        LISTA[f.__name__] = (categoria, desc, f, colores, lejos)
        if zonas:
            ZONAS[f.__name__] = zonas
        if paginas:
            PAGINAS[f.__name__] = paginas
        return f
    return pon


def _dist(a, b):
    return sum(abs(x - y) for x, y in zip(a, b)) / 3


def _elige(nombre, semilla):
    _, _, f, n, lejos = LISTA[nombre]
    for intento in range(200000):
        r = random.Random("fallos:%s:%s:%d" % (semilla, nombre, intento))
        cs = [tuple(r.randrange(10, 246) for _ in range(3)) for _ in range(n)]
        if any(_dist(a, b) < 70 for i, a in enumerate(cs) for b in cs[i + 1:]):
            continue
        obj, malos, hacer, *otros = f(r, *cs)
        obj = tuple(round(v) for v in obj)
        TAMBIEN[nombre] = [[round(v) for v in o] for o in otros]
        if min(_dist(obj, (255,) * 3), _dist(obj, (0,) * 3)) >= 45 and _dist(obj, (128,) * 3) >= 30 and all(
                _dist(o, m) >= lejos for o in [obj, *TAMBIEN[nombre]] for m in malos):
            estado = r.getstate()
            return obj, lambda: (r.setstate(estado), hacer())[1]        # siempre el mismo PDF, por muchas veces que se pida
    raise SystemExit("sin colores válidos para %s" % nombre)


def aplicar(semilla):
    for n in LISTA:
        _ELEGIDAS[n] = _elige(n, semilla)


def pruebas():
    if not _ELEGIDAS:
        aplicar(None)
    return {n: (v[0], v[1], *_ELEGIDAS[n]) for n, v in LISTA.items()}


# ------------------------------------------------------------------------------------------------- piezas

def _b(x):
    return x if isinstance(x, bytes) else x.encode("latin-1")


def rgb(c):
    return " ".join("%.5g" % (v / 255) for v in c)


def R(c, x=0, y=0, w=200, h=200):
    """Rellena un rectángulo; por defecto, la página entera."""
    return "%s rg %.6g %.6g %.6g %.6g re f\n" % (rgb(c), x, y, w, h)


def mez(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def med(*cs):
    return tuple(sum(v) / len(cs) for v in zip(*cs))


def mul(a, b):
    return tuple(x * y / 255 for x, y in zip(a, b))


def parte(f, n=250):
    """Qué parte del centro de la página, de 50 a 150, cumple f(x, y)."""
    v = [50 + (i + 0.5) * 100 / n for i in range(n)]
    return sum(bool(f(x, y)) for x in v for y in v) / n / n


G = "/Group << /S /Transparency >> "
GI = "/Group << /S /Transparency /I true >> "
GK = "/Group << /S /Transparency /K true >> "


def st(datos, dic="", z=False):
    """Un stream; con `z`, comprimido."""
    datos = _b(datos)
    if z:
        datos, dic = zlib.compress(datos, 9), _b(dic) + b" /Filter /FlateDecode "
    return C._stream(datos, _b(dic))


def F(cont, dic="", res="", caja="0 0 200 200", z=False):
    return st(cont, "/Type /XObject /Subtype /Form /BBox [%s] /Resources << %s >> %s" % (caja, res, dic), z)


def T(cont, bbox, xs, ys, res="", dic="", tipo=1):
    """Una celda de mosaico."""
    return st(cont, "/Type /Pattern /PatternType 1 /PaintType %d /TilingType 1 /BBox [%s] /XStep %s /YStep %s /Resources << %s >> %s"
              % (tipo, bbox, xs, ys, res, dic))


def I(datos, w, h, espacio="/DeviceRGB", dic="", bits=8, filtro="/Filter /FlateDecode"):
    return st(datos, "/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent %d /ColorSpace %s %s %s" % (w, h, bits, espacio, filtro, dic))


def pag(cont, res="", objs=(), z=False, extra=None):
    """La página, con `objs` numerados desde el 5."""
    cont = _b(cont)
    return C.pagina(zlib.compress(cont, 9) if z else cont, _b(res), {**{5 + i: _b(o) for i, o in enumerate(objs)}, **(extra or {})},
                    b"/Filter /FlateDecode " if z else b"")


def gs(**kw):
    """/ExtGState con un estado por argumento: gs(A='/ca .5')."""
    return "/ExtGState << %s >> " % " ".join("/%s << %s >>" % kv for kv in kw.items())


def exp(c0, c1):
    return "<< /FunctionType 2 /Domain [0 1] /C0 [%s] /C1 [%s] /N 1 >>" % (rgb(c0), rgb(c1))


def tinta(c, nombre="T"):
    return "[/Separation /%s /DeviceRGB %s]" % (nombre, exp((255,) * 3, c))


def paleta(*cs):
    return "[/Indexed /DeviceRGB %d <%s>]" % (len(cs) - 1, bytes(v for c in cs for v in c).hex())


HELV = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica%s /Encoding /WinAnsiEncoding >>"
PAT = "/Pattern cs /P scn "


def _caja_ttf(n):
    """La fuente de un solo glifo de conforme.py, una caja que se sale del cuadro, con sus tres objetos desde el `n`."""
    return list(C._fuente_truetype_objs(n).values())


# ------------------------------------------------------------------------------------------------- recortes y rellenos

@prueba("estructura", "Recorte de varios rectángulos separados: se pinta en todos.")
def recorte_separado(r, a, b):
    """(Azahar 0.2.0: no pinta nada.)"""
    return mez(a, b, 0.7), [a, b], lambda: pag(R(a) + "0 55 200 25 re 0 90 200 25 re 0 125 200 20 re W n " + R(b))


@prueba("estructura", "Recorte de más de 60.000 cajitas.")
def recorte_cajitas(r, a, b):
    """(TartesoPDF 0.1.0: con más de 250.000 segmentos, el recorte sale vacío.)"""
    return med(a, b), [a, b], lambda: pag(R(a) + "".join(
        "%.6g %.6g .4 .8 re " % (x * 0.4, y * 0.8) for y in range(250) for x in range(500) if (x // 25 + y * 2 // 25) % 2 == 0) + "W n " + R(b), z=True)


@prueba("estructura", "Relleno opaco que tapa un recorte entero: tapa lo de antes y no lo de después.", 4, zonas=[(62, 62, 98, 98)])
def recorte_tapado(r, a, b, c, d):
    """(Solstice 0.9.0 y 0.10.0: lo pintado antes reaparece encima, si el recorte cae en píxeles enteros.)"""
    return d, [b, a, c], lambda: pag(R(a) + "q 12.5 12.5 175 175 re W n " + R(b, 60, 60, 40, 40) + R(d, 12.5, 12.5, 175, 175) + R(c, 120, 120, 40, 40) + "Q")


@prueba("estructura", "Polígono sin área: no llena la caja que lo encierra.", 3)
def poligono_plano(r, a, b, c):
    """(Azahar 0.2.0: pinta la caja entera.)"""
    return med(a, c), [med(b, c), a, b], lambda: pag(R(a) + "%s rg 0 0 m 200 0 l 0 0 l 0 200 l f " % rgb(b) + R(c, 100))


@prueba("estructura", "Después de `h`, el punto actual es el principio del subpath.")
def cierre_y_sigue(r, a, b):
    """(Azahar 0.1.0: sigue desde el último punto.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + "%s rg 0 0 m 200 0 l 200 200 l h 0 200 l 200 200 l f" % rgb(b))


@prueba("estructura", "`B` no cierra el path: el lado que falta no se traza.", 3)
def borde_abierto(r, a, b, c):
    """(Tinta 0.5.0.)"""
    p = parte(lambda x, y: abs(x - y) < 30 * math.sqrt(2))
    return med(a, b), [mez(med(a, b), c, p)], lambda: pag(R(a) + "%s rg %s RG 60 w -60 -60 m 260 -60 l 260 260 l B" % (rgb(b), rgb(c)))


@prueba("estructura", "El mismo rectángulo 65.536 veces en un path: con la regla de no-cero, está dentro.")
def vueltas_65536(r, a, b):
    """(Lince 0.4.0: la cuenta de vueltas en 16 bits vuelve a cero.)"""
    return b, [a], lambda: pag(R(a) + rgb(b) + " rg " + "20 20 160 160 re " * 65536 + "f", z=True)


@prueba("estructura", "Setenta mil `q` seguidos y su `Q`: el color vuelve.", 3)
def q_setenta_mil(r, a, b, c):
    """(Lince 0.4.0 y Fiuu-Boom 0.5.0, que cuentan los `q` en 16 bits.)"""
    return b, [a, c], lambda: pag(R(a) + rgb(b) + " rg " + "q " * 70000 + rgb(c) + " rg Q 0 0 200 200 re f " + "Q " * 69999, z=True)


@prueba("estructura", "Veinte mil rellenos de la página entera: manda el último.", 3)
def rellenos_miles(r, a, b, c):
    """(pdfcer 0.204.0: a partir de cierta área deja de pintar.)"""
    return c, [a, b, med(a, b)], lambda: pag((R(a) + R(b)) * 10000 + R(c), z=True)


@prueba("estructura", "Cuatro mil triángulos que encajan en un solo path: no quedan rendijas.")
def triangulos_pegados(r, a, b):
    """(Anacleto 0.6.0: los deja al 63 %. Solstice 0.10.0: costuras entre piezas que giran al revés.)"""
    t = "".join("%.6g 30 m %.6g 30 l %.6g 170 l h " % (x - 0.045, x + 0.045, x) if i % 2 == 0 else "%.6g 170 m %.6g 30 l %.6g 170 l h " % (x - 0.045, x, x + 0.045)
                for i in range(4000) for x in (10 + i * 0.045,))
    return b, [a, mez(a, b, 0.63)], lambda: pag(R(a) + rgb(b) + " rg " + t + "f", z=True)


@prueba("estructura", "Tiras finísimas pegadas, cada una dibujada al revés que la anterior.")
def tiras_opuestas(r, a, b):
    """(Corchete 0.21 y PDFium: no pintan nada.)"""
    t = "".join(("%.6g 0 m %.6g 0 l %.6g 200 l %.6g 200 l h " if i % 2 == 0 else "%.6g 200 m %.6g 200 l %.6g 0 l %.6g 0 l h ")
                % (x, x + 0.1, x + 0.1, x) for i in range(2000) for x in (i * 0.1,))
    return b, [a], lambda: pag(R(a) + rgb(b) + " rg " + t + "f", z=True)


@prueba("estructura", "Un peine de tres mil dientes inclinados, treinta por píxel, en un solo contorno.", lejos=17, zonas=[(92, 60, 108, 140)])
def peine_inclinado(r, a, b):
    """(GraimitoPDF 0.1.6 y Tizona: los dejan a la mitad o al doble.)"""
    c = "90 50 m\n"
    for i in range(3200):
        x = 90 + i / 160
        c += "%.7f 50 l %.7f 150 l %.7f 150 l %.7f 50 l\n" % (x, x + 0.002, x + 0.002 + 1 / 640, x + 1 / 640)
    return mez(a, b, 0.25), [a, mez(a, b, 0.125), mez(a, b, 0.5)], lambda: pag(R(a) + rgb(b) + " rg " + c + "h f", z=True), b


@prueba("estructura", "Tinta en motas de un octavo de píxel, pegadas unas a otras: 160.000 rellenos.",
        zonas=[(92, 92, 98, 98)])
def tinta_diminuta(r, a, b):
    """(ZigZagPdf 0.2.0: desaparece.) §10.6.5: todo píxel que toca una figura se pinta; poca tinta, muchas veces, es mucha tinta."""
    t = "".join("%.6g %.6g .025 .025 re f " % (90 + i * 0.025, 90 + j * 0.025) for i in range(400) for j in range(400))
    # con poco contraste en un canal, el redondeo a 8 bits de cada uno decidiría el aprobado
    return b, [a] + [b] * (min(abs(x - y) for x, y in zip(a, b)) < 90), lambda: pag(R(a) + rgb(b) + " rg " + t, z=True)


# ------------------------------------------------------------------------------------------------- trazos

@prueba("estructura", "Ochenta mil guiones en un solo trazo.")
def guiones_ochenta_mil(r, a, b):
    """(Azahar 0.2.0: se para en 50.000.)"""
    y = [i * 0.4 for i in range(100)] + [40 + i * 0.4 for i in range(300)]
    return med(a, b), [a, b], lambda: pag(R(a) + rgb(b) + " RG .4 w [.5 .5] 0 d " + "".join("0 %.6g m 200 %.6g l " % (v + 0.2, v + 0.2) for v in y) + "S", z=True)


@prueba("estructura", "Un trazo con guiones que pasa once mil veces por el mismo sitio.", zonas=[(x + 0.21, 99.7, x + 0.79, 100.3) for x in range(60, 118, 2)])
def guiones_repetidos(r, a, b):
    """(TartesoPDF 0.1.0: a partir de cierto número de guiones, los deja en gris.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + rgb(b) + " RG 1.6 w [1 1] 0 d " + "20 100 m 120 100 l " * 11000 + "S", z=True)


@prueba("estructura", "Guiones de un píxel y huecos de un píxel.")
def guiones_de_pixel(r, a, b):
    """(LeyendaPDF 0.10.2, en el testigo de los guiones.)"""
    p = 200 / C.lado_px()
    return med(a, b), [a, b, mez(a, b, 0.25), mez(a, b, 0.75)], lambda: pag(
        R(a) + rgb(b) + " RG 10 w [%.6f] 0 d " % p + "".join("0 %d m 200 %d l S " % (y, y) for y in range(5, 200, 10)))


@prueba("estructura", "Doscientas cincuenta líneas de guiones que empiezan a cinco mil puntos de la página: la fase se cuenta entera.",
        zonas=[(x + 0.21, y + 0.2, x + 0.79, y + 0.6) for x in range(60, 140, 4) for y in range(60, 140, 4)])
def guiones_fase(r, a, b):
    """(Lince 0.4.0: a partir de cierto número, da la línea por lisa y a medio tono. PDFium pierde la fase.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + rgb(b) + " RG .6 w [1 1] 0 d " + "".join("-5000 %g m 5000 %g l " % (y, y) for y in (0.4 + i * 0.8 for i in range(250))) + "S")


@prueba("estructura", "Líneas de cinco centésimas, cada una repetida sesenta veces en el mismo path.")
def lineas_repetidas(r, a, b):
    """(TartesoPDF 0.1.0: la línea repetida desaparece.)"""
    c = "".join("0 %.6g m 200 %.6g l " % (v, v) + "0 %.6g l 200 %.6g l " % (v, v) * 30 for v in (45.025 + i * 0.05 for i in range(2200)))
    return b, [a, med(a, b)], lambda: pag(R(a) + rgb(b) + " RG .05 w " + c + "S", z=True)


@prueba("estructura", "Trazar 160.000 cajitas de una vez, dentro de un grupo.")
def cajitas_trazadas(r, a, b):
    """(Corchete 0.21: solo pinta el final del trazo, y nada si va en un Form.)"""
    c = rgb(b) + " RG .42 w " + "".join("%.6g %.6g .4 .4 re " % (x * 0.5, y * 0.5) for y in range(400) for x in range(400)) + "S"
    return b, [a, med(a, b)], lambda: pag(R(a) + "/F Do", "/XObject << /F 5 0 R >>", [F(c, GI, z=True)])


@prueba("estructura", "Miles de cajas con unión redonda en un solo path: las esquinas no salen en inglete.")
def uniones_redondas(r, a, b):
    """(Centollo 2.0.0: con más de 4.096 rectángulos, en inglete.)"""
    c = "%s rg %s RG 1 j 2.7 w " % (rgb(b), rgb(b)) + "".join("%.6g %.6g .1 .1 re " % (1.35 + x * 2.8, 1.35 + y * 2.8) for y in range(72) for x in range(72)) + "B"
    p = (2.8 ** 2 - (4 - math.pi) * 1.35 ** 2) / 2.8 ** 2
    return mez(a, b, p), [a, b], lambda: pag(R(a) + c, z=True)


@prueba("estructura", "Un punto suelto sin línea (`m S`) con remate redondo: no pinta nada.")
def punto_sin_linea(r, a, b):
    """(Azahar 0.2.0: pinta el disco.)"""
    return a, [b], lambda: pag(R(a) + rgb(b) + " RG 160 w 1 J 100 100 m S")


_CORONA = [(100 + 78.4 * math.cos(t) - 0.5, 100 + 78.4 * math.sin(t) - 0.5, 100 + 78.4 * math.cos(t) + 0.5, 100 + 78.4 * math.sin(t) + 0.5)
           for t in (math.radians(11.25 + 360 * k / 32) for k in range(32))]


@prueba("estructura", "Un punto redondo enorme, dibujado a escala: el borde es un círculo, no un polígono.", zonas=_CORONA)
def remate_redondo(r, a, b):
    """(Azahar 0.2.0: un octógono.)"""
    return b, [mez(b, a, 0.5)], lambda: pag(R(a) + rgb(b) + " RG 100 0 0 100 0 0 cm 1.6 w 1 J 1 1 m 1 1 l S")


@prueba("transparencia", "Rellenar y trazar a la vez (`B`) con guiones finísimos y el trazo translúcido.", 3)
def borde_guion_fino(r, a, b, c):
    """(pdfcer 0.206.0: el trazo se mezcla con el fondo y no deja ver el relleno.)"""
    # el borde de arriba, solo, tapa el centro de la página; los otros tres quedan lejos
    return med(b, med(a, c)), [mez(a, c, 0.25), a, b], lambda: pag(
        R(a) + "/A gs %s rg %s RG 400 w [.02 .02] 0 d -160 -160 m -160 160 l 360 160 l 360 -160 l h B" % (rgb(b), rgb(c)), gs(A="/CA .5")), med(a, c)


# ------------------------------------------------------------------------------------------------- texto

@prueba("fuente", "Contorno de letra con guiones.")
def guiones_en_letra(r, a, b):
    """(Solstice 0.8.0 y goPDF.)"""
    c = R(a) + "%s RG 1 Tr 400 w [5 5] 0 d BT /F1 1000 Tf 220 -400 Td (A) Tj ET" % rgb(b)
    return med(a, b), [a, b], lambda: pag(c, "/Font << /F1 5 0 R >>", _caja_ttf(5))


@prueba("fuente", "Contorno de letra con guiones finísimos: queda a medio tono.")
def guiones_finos_letra(r, a, b):
    """(pdfcer 0.206.0: no pinta nada.)"""
    c = R(a) + "%s RG 1 Tr 400 w [.001 .001] 0 d BT /F1 1000 Tf 220 -400 Td (A) Tj ET" % rgb(b)
    return med(a, b), [a], lambda: pag(c, "/Font << /F1 5 0 R >>", _caja_ttf(5)), b


def _t3(proc, caja="0 0 1000 1000", matriz=".001 0 0 .001 0 0", ancho=1000, res=""):
    return ["<< /Type /Font /Subtype /Type3 /FontBBox [%s] /FontMatrix [%s] /FirstChar 65 /LastChar 65 /Widths [%g] /Encoding << /Type /Encoding "
            "/Differences [65 /a] >> /CharProcs << /a 6 0 R >> /Resources << %s >> >>" % (caja, matriz, ancho, res), st(proc)]


@prueba("fuente", "La misma letra Type3 a dos tamaños: cada uno, con el suyo.")
def type3_tamanos(r, a, b):
    """(Solstice 0.8.0: usa la imagen del primer tamaño.)"""
    c = R(a) + rgb(b) + " rg BT /F1 1.6 Tf 0 2 Td (%s) Tj 0 10 Td /F1 2.8 Tf " % ("A" * 125) + "0 2.8 Td (%s) Tj " % ("A" * 72) * 65 + "ET"
    return b, [a, mez(a, b, 0.33)], lambda: pag(c, "/Font << /F1 5 0 R >>", _t3("1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f"))


@prueba("fuente", "Texto Type3 en modo invisible (`3 Tr`): los modos no valen para Type3, así que se ve.")
def type3_modo(r, a, b):
    """(Lince 0.4.0.) §9.3.6."""
    return b, [a], lambda: pag(R(a) + rgb(b) + " rg BT 3 Tr /F1 200 Tf (A) Tj ET", "/Font << /F1 5 0 R >>", _t3("1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f"))


@prueba("fuente", "Letra Type3 dentro de un grupo no aislado y translúcido.")
def type3_en_grupo(r, a, b):
    """(Azahar 0.2.0: desaparece.)"""
    f = _t3("1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f")
    return med(a, b), [a, b], lambda: pag(R(a) + "/A gs /F Do", gs(A="/ca .5 /CA .5") + "/XObject << /F 7 0 R >>",
                                          [*f, F(rgb(b) + " rg BT /T 200 Tf (A) Tj ET", G, "/Font << /T 5 0 R >>")])


@prueba("fuente", "Una letra en negrita estándar, sin incrustar y translúcida: es una sola figura.", zonas=[(95, 70, 105, 130)])
def negrita_translucida(r, a, b):
    """(Anacleto 0.6.0 y 0.7.0: engorda la letra pintándola dos veces, y sale más opaca.)"""
    return med(a, b), [a, b, mez(a, b, 0.75)], lambda: pag(R(a) + "/A gs %s rg BT /F1 160 Tf 77.76 50 Td (I) Tj ET" % rgb(b),
                                                           gs(A="/ca .5") + "/Font << /F1 %s >>" % (HELV % "-Bold"))


@prueba("fuente", "Un mosaico de celda diminuta con una letra dentro.")
def mosaico_letra(r, a, b):
    """(Corchete 0.21: con un área grande, en blanco.)"""
    t = T(rgb(b) + " rg BT /F1 100 Tf -14 -30 Td (I) Tj ET", "0 0 2 2", 2, 2, "/Font << /F1 %s >>" % (HELV % "-Bold"))
    return b, [a], lambda: pag(R(a) + PAT + "5 5 190 190 re f", "/Pattern << /P 5 0 R >>", [t])


_PREDEFINIDOS = [
    ("GBK-EUC-H", "GB1", [("d6d0", 4559), ("cec4", 3795), ("d7d6", 4659), ("cce5", 3640), ("d2b3", 4154), ("c3e6", 2795), ("cdbc", 3693)]),
    ("ETen-B5-H", "CNS1", [("a4a4", 661), ("a4e5", 726), ("a672", 959), ("c5e9", 5911), ("adb6", 2091), ("adb1", 2086), ("b9cf", 4001)]),
    ("KSC-EUC-H", "Korea1", [("b0a1", 1086), ("b3aa", 1377), ("b4d9", 1518), ("b6f3", 1732), ("c7d1", 3296), ("b1db", 1238), ("b9ae", 1945)]),
    ("90ms-RKSJ-H", "Japan1", [("93fa", 3284), ("967b", 3722), ("8cea", 1952), ("95b6", 3592), ("8f91", 2427), ("88f3", 1209), ("8dfc", 2158)]),
]


def _cid(n, codif, orden, cid):
    """Una Type0 con la caja en el CID `cid` y vacía en todos los demás: seis objetos desde el `n`."""
    ttf = C.fuente_ttf_caja()
    return [
        "<< /Type /Font /Subtype /Type0 /BaseFont /Caja /Encoding %s /DescendantFonts [%d 0 R] >>" % (codif, n + 1),
        "<< /Type /Font /Subtype /CIDFontType2 /BaseFont /Caja /CIDSystemInfo << /Registry (Adobe) /Ordering (%s) /Supplement 0 >> "
        "/FontDescriptor %d 0 R /CIDToGIDMap %d 0 R /DW 1000 >>" % (orden, n + 2, n + 3),
        "<< /Type /FontDescriptor /FontName /Caja /Flags 4 /FontBBox [-200 -300 1200 1200] /ItalicAngle 0 /Ascent 1200 /Descent -300 "
        "/CapHeight 1000 /StemV 80 /FontFile2 %d 0 R >>" % (n + 4),
        st(bytes(2 * cid) + b"\0\1" + bytes(200), z=True), st(ttf, "/Length1 %d" % len(ttf))]


@prueba("fuente", "CMaps de chino, coreano y japonés que no van en el fichero (GBK, Big5, KSC y Shift JIS).", lejos=17)
def cmap_predefinidos(r, a, b):
    """(Solstice 0.9.0: pone otras sílabas. ZigZagPdf 0.1.11.) §9.7.5.2: con fuentes incrustadas, el CID decide."""
    objs, c = [], R(a)
    for i, (nombre, orden, cods) in enumerate(_PREDEFINIDOS):
        cod, cid = r.choice(cods)
        objs += _cid(5 + 5 * i, "/" + nombre, orden, cid)
        c += "q 0 %d 200 25 re W n %s rg BT /F%d 200 Tf <%s> Tj ET Q " % (50 + 25 * i, rgb(b), i, cod)
    res = "/Font << %s >>" % " ".join("/F%d %d 0 R" % (i, 5 + 5 * i) for i in range(4))
    return b, [mez(b, a, k / 4) for k in range(1, 5)], lambda: pag(c, res, objs)


@prueba("fuente", "Un CMap incrustado que hereda de otro con /UseCMap.", 3)
def cmap_heredado(r, a, b, c):
    """(OrwinkPDF 0.1.1 y Solstice 0.6.0.) La mitad izquierda usa un código del padre y la derecha, uno del hijo."""
    cab = ("/CIDInit /ProcSet findresource begin 12 dict begin begincmap %s /CIDSystemInfo 3 dict dup begin /Registry (Adobe) def /Ordering (Identity) def "
           "/Supplement 0 def end def /CMapName /%s def /CMapType 1 def 1 begincodespacerange <0000> <FFFF> endcodespacerange 1 begincidrange <%s> <%s> 7 "
           "endcidrange endcmap CMapName currentdict /CMap defineresource pop end end")
    dic = "/Type /CMap /CMapName /%s /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
    p, h = "%04X" % r.randrange(0x3000, 0x5000), "%04X" % r.randrange(0x6000, 0x8000)
    objs = _cid(5, "10 0 R", "Identity", 7) + [st(cab % ("/Padre usecmap", "Hijo", h, h), dic % "Hijo" + "/UseCMap 11 0 R "), st(cab % ("", "Padre", p, p), dic % "Padre")]
    cont = R(a) + "".join("q %d 0 100 200 re W n %s rg BT /F1 200 Tf <%s> Tj ET Q " % (x, rgb(col), cod) for x, col, cod in ((0, b, p), (100, c, h)))
    # la caja mide de -40 a 240: tapa las dos mitades
    return med(b, c), [med(a, b), med(a, c), a], lambda: pag(cont, "/Font << /F1 5 0 R >>", objs)


@prueba("fuente", "TrueType simbólica que trae /Encoding: manda la tabla cmap de la fuente.")
def simbolica_encoding(r, a, b):
    """(Solstice 0.8.1: cuadraditos.) §9.6.6.4: con (3,0), los códigos van en 0xF000."""
    ttf = C._ttf_dos(0, {0xF041: 1, 0xF042: 2})
    objs = ["<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] /FontDescriptor 6 0 R /Encoding /WinAnsiEncoding >>",
            "<< /Type /FontDescriptor /FontName /Caja /Flags 4 /FontBBox [-200 -300 1200 1200] /ItalicAngle 0 /Ascent 1200 /Descent -300 /CapHeight 1000 "
            "/StemV 80 /FontFile2 7 0 R >>", st(ttf, "/Length1 %d" % len(ttf))]
    return b, [a], lambda: pag(R(a) + rgb(b) + " rg BT /F1 200 Tf (A) Tj ET", "/Font << /F1 5 0 R >>", objs)


# ------------------------------------------------------------------------------------------------- mosaicos

@prueba("estructura", "Mosaico de cuarenta mil celdas de un punto.")
def mosaico_celdas(r, a, b):
    """(Azahar 0.1.0: con más de 16.384 celdas, en blanco.)"""
    return mez(a, b, 0.6), [a, b], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [T(R(b, 0, 0, 0.6, 1), "0 0 1 1", 1, 1)])


@prueba("estructura", "Mosaico dentro de un grupo no aislado y translúcido, con un paso que no es entero.")
def mosaico_en_grupo(r, a, b):
    """(Azahar 0.2.0: desaparece.)"""
    return mez(a, b, 0.5 * (10 / 10.3) ** 2), [a, b], lambda: pag(R(a) + "/A gs /F Do", gs(A="/ca .5 /CA .5") + "/XObject << /F 5 0 R >>", [
        F(PAT + "0 0 200 200 re f", G, "/Pattern << /P 6 0 R >>"), T(R(b, 0, 0, 12, 12), "0 0 10 10", 10.3, 10.3)])


@prueba("estructura", "Mosaico con un mosaico dentro de un grupo, y Multiply al lado.", 3)
def mosaico_grupo_mosaico(r, a, b, c):
    """(ZigZagPdf 0.2.0: el de dentro desaparece.)"""
    return med(b, c), [med(a, c), med(a, b), a], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T("/G Do", "0 0 50 50", 50, 50, "/XObject << /G 6 0 R >>"),
        F("q /M gs " + R(c, 0, 0, 50, 25) + "Q /Pattern cs /Q scn 0 25 50 25 re f", GI, gs(M="/BM /Multiply") + "/Pattern << /Q 7 0 R >>", "0 0 50 50"),
        T(R(b, 0, 0, 12.5, 12.5) + R(b, 0, 0, 6.25, 12.5), "0 0 12.5 12.5", 12.5, 12.5)])


@prueba("estructura", "Veinticinco mosaicos, cada uno relleno con el siguiente.")
def mosaicos_encadenados(r, a, b):
    """(TartesoPDF 0.1.0: con más de 16, en blanco. pdfcer 0.206.0: con más de 6.)"""
    n = 25
    objs = [T(PAT + "0 0 200 200 re f", "0 0 200 200", 200, 200, "/Pattern << /P %d 0 R >>" % (6 + i)) for i in range(n - 1)]
    return b, [a], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", objs + [T(R(b), "0 0 200 200", 200, 200)])


@prueba("estructura", "Mosaico con un círculo que lleva dentro otro al revés: con la regla de no-cero, un agujero.")
def mosaico_agujero(r, a, b):
    """(Anacleto 0.6.0: macizo.)"""
    k = 0.5523 * 20
    circ = "45 25 m 45 %g %g 5 25 5 c %g 5 5 %g 5 25 c 5 %g %g 45 25 45 c %g 45 45 %g 45 25 c h " % (25 - k, 25 + k, 25 - k, 25 - k, 25 + k, 25 - k, 25 + k, 25 + k)
    p = 1 - math.pi * 400 / 2500
    return mez(a, b, p), [a, b], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T(rgb(b) + " rg 0 0 m 50 0 l 50 50 l 0 50 l h " + circ + "f", "0 0 50 50", 50, 50)])


@prueba("estructura", "Mosaico con un triángulo de trazo gordo: las puntas, en inglete.", zonas=[(x + 27.6, y + 9.7, x + 29.4, y + 10.3) for x in (30, 60, 90) for y in (60, 90, 120)])
def mosaico_inglete(r, a, b):
    """(Anacleto 0.6.0 y 0.7.0: romas.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T(rgb(b) + " RG 0 j 4 w 5 5 m 25 10 l 5 15 l s", "0 0 30 30", 30, 30)])


@prueba("estructura", "Mosaico de celda grande con un triángulo, una estrella y un marco de un píxel.", lejos=20, zonas=[(100, 81.6, 140, 82.4)])
def mosaico_lineas(r, a, b):
    """(Anacleto 0.6.0 y 0.7.0: con celdas de cientos de píxeles, el marco se pierde y los bordes salen a escalones.)"""
    est = " ".join("%.2f %.2f %s" % (40 + q * math.cos(i * math.pi / 5), 50 + q * math.sin(i * math.pi / 5), "l" if i else "m") for i in range(10) for q in (12 if i % 2 else 30,))
    return mez(a, b, 1 / 3), [a], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T("%s rg %s RG 4 4 m 76 12 l 40 22 l h f %s h f .2 w 2 2 76 76 re S" % (rgb(b), rgb(b), est), "0 0 80 80", 80, 80)]), mez(a, b, 2 / 3)


@prueba("estructura", "Mosaico de celda muy baja y muy ancha: las marcas, en su sitio.")
def mosaico_bajo(r, a, b):
    """(Solstice 0.8.0: marcas movidas. Tinta 0.5.0, con la celda alta y estrecha.)"""
    huecos = rgb(b) + " rg " + "".join("%d 0 25 200 re " % x for x in range(25, 200, 50)) + "f "
    return b, [a, mez(b, a, 0.5), mez(b, a, 0.25)], lambda: pag(R(a) + PAT + "0 0 200 200 re f " + huecos, "/Pattern << /P 5 0 R >>", [
        T(R(b, 0, 0, 25, 0.2), "0 0 50 .2", 50, 0.2)])


@prueba("estructura", "Mosaico de celda más pequeña que el píxel cuyo motivo se pisa con el de la vecina.")
def mosaico_subpixel(r, a, b):
    """(Azahar 0.2.0, MuPDF y PDFium: se queda claro.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T(R(b, 0, 0, 5, 5), "0 0 10 10", 5, 5, dic="/Matrix [.018 0 0 .018 0 0]")])


@prueba("estructura", "Un mosaico de celda más pequeña que el píxel, relleno a medias con otro.", 3)
def mosaicos_diminutos(r, a, b, c):
    """(Lince 0.4.0: calcula la media de los dos por separado.) La mitad de cada celda que se pinta cae siempre en el color `b`."""
    return med(a, b), [mez(med(a, b), med(a, c), 0.5), a], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T("/Pattern cs /Q scn 0 0 .5 1 re f", "0 0 1 1", 1, 1, "/Pattern << /Q 6 0 R >>", "/Matrix [.04 0 0 .04 0 0]"),
        T(R(b, 0, 0, 0.5, 1) + R(c, 0.5, 0, 0.5, 1), "0 0 1 1", 1, 1)]), b


@prueba("estructura", "Mosaico de celda más estrecha que el píxel pero alta: las bandas se ven.", zonas=[(91, y + 1.2, 109, y + 1.8) for y in range(60, 140, 2)])
def mosaico_estrecho(r, a, b):
    """(Lince 0.4.0: lo da por liso.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + PAT + "90 50 20 100 re f", "/Pattern << /P 5 0 R >>", [
        T(R(b, 0, 1, 1, 1), "0 0 1 2", 1, 2, dic="/Matrix [.001 0 0 1 0 0]")])


@prueba("transparencia", "Mosaico de celda más pequeña que el píxel, con Multiply dentro.")
def mosaico_multiply(r, b, c):
    """(Nova 0.1.0: no pinta la página. MuPDF: no acaba.)"""
    obj = med((255,) * 3, b)
    # el fondo, blanco, para que dé igual con qué se funda; y poco contraste, que a este tamaño cada uno redondea a su manera
    return obj, [(255,) * 3, b] + [obj] * (_dist((255,) * 3, b) > 110), lambda: pag(PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T("/M gs " + R(b, 0, 0, 0.0625, 0.125), "0 0 .125 .125", 0.125, 0.125, gs(M="/BM /Multiply"))])


@prueba("estructura", "Noventa mil rellenos sueltos con el mismo mosaico.")
def mosaico_rellenos(r, a, b):
    """(ZigZagPdf 0.2.0: se para en 65.536.)"""
    p = [(x, y) for y in range(300) for x in range(300)]
    p.sort(key=lambda q: 60 <= q[0] < 240 and 60 <= q[1] < 240)     # el centro, al final
    c = "".join("%.6g %.6g .7 .7 re f " % (x * 2 / 3, y * 2 / 3) for x, y in p)
    return b, [a], lambda: pag(R(a) + PAT + c, "/Pattern << /P 5 0 R >>", [T(R(b, 0, 0, 4, 4), "0 0 4 4", 4, 4)], z=True)


@prueba("estructura", "Mosaico relleno con otro que, además, traza una línea de guiones.", 4)
def mosaico_y_trazo(r, a, b, c, d):
    """(Cove 0.1.0: el de dentro estropea el estado del trazo.)"""
    fuera = T(R(d, 0, 0, 20, 20) + "/Pattern cs /Q scn 0 10 20 10 re f %s RG [5 5] 0 d 10 w 0 5 m 20 5 l S" % rgb(c), "0 0 20 20", 20, 20, "/Pattern << /Q 6 0 R >>")
    return med(med(b, d), med(c, d)), [d, med(med(b, d), d), med(med(b, d), c), med(d, med(c, d))], lambda: pag(
        R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [fuera, T(R(b, 0, 0, 10, 20), "0 0 20 20", 20, 20)])


@prueba("estructura", "Mosaico cuya celda se pisa con la vecina y lleva una imagen en la mitad que la pisa.")
def mosaico_imagen(r, a, b):
    """(Lince 0.4.0: la recorta a su paso.)"""
    return b, [a, med(a, b)], lambda: pag(R(a) + PAT + "0 0 200 200 re f", "/Pattern << /P 5 0 R >>", [
        T("q 10 0 0 20 10 0 cm /I Do Q", "0 0 20 20", 10, 20, "/XObject << /I 6 0 R >>"), I(zlib.compress(bytes(b)), 1, 1)])


# ------------------------------------------------------------------------------------------------- transparencia

@prueba("transparencia", "Rellenar y trazar (`B`) y un grupo knockout, dentro de grupos no aislados y translúcidos.", 4)
def borde_en_grupo(r, a, b, c, d):
    """(Anacleto 0.7.0: no pinta ninguno de los dos.)"""
    m = "/ca .8 /CA .8"
    izq, der = mez(a, b, 0.64), mez(a, c, 0.8)
    return med(izq, der), [a, med(a, der), med(izq, a)], lambda: pag(
        R(a) + "/A gs /F Do /H Do", gs(A=m) + "/XObject << /F 5 0 R /H 6 0 R >>", [
            F("0 0 100 200 re W n /A gs %s rg %s RG 10 w 0 0 100 200 re B" % (rgb(b), rgb(d)), G, gs(A=m)),
            F("/K Do", G, "/XObject << /K 7 0 R >>"), F(R(c, 100, 0, 100, 200), GK)])


ZONAS["borde_en_grupo"] = [(50, 50, 90, 150), (110, 50, 150, 150)]


@prueba("transparencia", "Grupo aislado dentro de uno knockout: con un trazo, un punto, una letra y un mosaico.")
def knockout_aislado(r, a, b):
    """(Visto al leer el código de Solstice 0.10.0; no se llegó a reproducir.)"""
    c = ("%s rg %s RG q 100 w 0 50 m 100 50 l S Q q 1 J 160 w 100 0 100 100 re W n 150 50 m 150 50 l S Q q 0 100 100 100 re W n BT /F1 200 Tf (A) Tj ET Q "
         "/Pattern cs /P scn 100 100 100 100 re f" % (rgb(b), rgb(b)))
    objs = [F("/N Do", GK, "/XObject << /N 6 0 R >>"), F(c, GI, "/Font << /F1 8 0 R >> /Pattern << /P 7 0 R >>"), T(R(b, 0, 0, 10, 10), "0 0 10 10", 10, 10)]
    return b, [mez(b, a, k / 4) for k in range(1, 5)], lambda: pag(R(a) + "/K Do", "/XObject << /K 5 0 R >>", objs + _caja_ttf(8))


@prueba("transparencia", "Grupo knockout con un mosaico translúcido de diez mil celdas: no deja ver lo de debajo.", 3)
def knockout_mosaico(r, a, b, c):
    """(Fiuu-Boom 0.5.0: con más de 2.000 celdas usa la opacidad como forma.)"""
    return med(a, c), [med(b, c), a, b, c], lambda: pag(R(a) + "/K Do", "/XObject << /K 5 0 R >>", [
        F(R(b, 10, 10, 180, 180) + PAT + "0 0 200 200 re f", GK, "/Pattern << /P 6 0 R >>"),
        T("/A gs " + R(c, 0, 0, 2, 2), "0 0 2 2", 2, 2, gs(A="/ca .5"))])


@prueba("transparencia", "Cuarenta grupos aislados del tamaño de la página.")
def grupos_cuarenta(r, a, b):
    """(TartesoPDF 0.1.0: solo salen treinta y tres.)"""
    objs = [F(R(b, i * 1.2, 0, 1.2, 40) if i < 30 else R(b, 0, (i - 30) * 20, 200, 20), GI) for i in range(40)]
    return b, [a, mez(b, a, 0.5)], lambda: pag(R(a) + "".join("/F%d Do " % i for i in range(40)),
                                               "/XObject << %s >>" % " ".join("/F%d %d 0 R" % (i, 5 + i) for i in range(40)), objs)


@prueba("transparencia", "Cinco mil grupos distintos y translúcidos.")
def grupos_cinco_mil(r, a, b):
    """(ZigZagPdf 0.2.0: se para en 4.096. Anacleto 0.7.0 y pdfcer: muy lentos.)"""
    p = [(x, y) for y in range(100) for x in range(100)]
    p = [q for q in p if not (25 <= q[0] < 75 and 25 <= q[1] < 75)][:2500] + [q for q in p if 25 <= q[0] < 75 and 25 <= q[1] < 75]
    objs = [F("%d %d 2 2 re f" % (x * 2, y * 2), G, caja="%d %d %d %d" % (x * 2, y * 2, x * 2 + 2, y * 2 + 2)) for x, y in p]
    return med(a, b), [a, b, mez(a, b, 0.32)], lambda: pag(R(a) + "/A gs %s rg " % rgb(b) + "".join("/F%d Do " % i for i in range(5000)),
                                          gs(A="/ca .5") + "/XObject << %s >>" % " ".join("/F%d %d 0 R" % (i, 5 + i) for i in range(5000)), objs)


@prueba("transparencia", "La misma máscara suave, usada cinco mil veces: la última, igual que la primera.", zonas=[(92, 92, 108, 108)])
def mascara_cinco_mil(r, a, b):
    """(Azahar 0.2.0: solo la aplica sesenta y cuatro veces. ZigZagPdf 0.2.0: 4.096.)"""
    uso = "q /M gs %s rg %s re f Q "
    c = R(a) + uso % (rgb(b), "85 85 2 2") * 4999 + uso % (rgb(b), "90 90 20 20")
    return med(a, b), [a, b], lambda: pag(c, "/ExtGState << /M << /SMask << /S /Luminosity /G 5 0 R >> >> >>", [
        F(".5 g 80 80 40 40 re f", G.replace(">>", "/CS /DeviceGray >>"), caja="80 80 120 120")])


@prueba("transparencia", "Un Form que es un grupo, bajo una máscara suave: se enmascara entero.", 3)
def form_enmascarado(r, a, b, c):
    """(Azahar 0.2.0: enmascara cada objeto por su cuenta.)"""
    return med(a, c), [med(med(a, b), c), a, c], lambda: pag(
        R(a) + "/M gs /F Do", "/ExtGState << /M << /SMask << /S /Luminosity /G 5 0 R >> >> >> /XObject << /F 6 0 R >>",
        [F(".5 g 0 0 200 200 re f", G.replace(">>", "/CS /DeviceGray >>")), F(R(b) + R(c), G)])


@prueba("transparencia", "Máscara de luminosidad vacía: tapa todo.")
def mascara_vacia(r, a, b):
    """(sanguina 0.1.8.)"""
    return a, [b], lambda: pag(R(a) + "/M gs " + R(b), "/ExtGState << /M << /SMask << /S /Luminosity /G 5 0 R >> >> >>", [
        F("", G.replace(">>", "/CS /DeviceGray >>"))])


@prueba("transparencia", "Máscara de luminosidad en CMYK y sin /BC: fuera de lo pintado, tapa.")
def mascara_cmyk(r, a, b):
    """(Azahar 0.2.0: toma por fondo el blanco.) §11.6.5.2: el fondo por defecto es el negro del espacio."""
    return med(a, b), [a, b], lambda: pag(R(a) + "/M gs " + R(b), "/ExtGState << /M << /SMask << /S /Luminosity /G 5 0 R >> >> >>", [
        F("0 0 0 0 k 0 0 100 200 re f", G.replace(">>", "/CS /DeviceCMYK >>"))])


@prueba("transparencia", "Máscara con fondo blanco (/BC) y 140.000 rectángulos.")
def mascara_larga(r, a, b):
    """(PelicanoPDF 0.5.0: la página, en blanco.)"""
    c = "0 g\n" + "".join("%.6g %.6g 1.6 1.6 re f\n" % (r.random() * 38, r.random() * 198) for _ in range(140000))
    return b, [a], lambda: pag(R(a) + "/M gs " + R(b), "/ExtGState << /M << /SMask << /S /Luminosity /BC [1] /G 5 0 R >> >> >>", [
        F(c, GI.replace(">>", "/CS /DeviceGray >>"), z=True)])


@prueba("transparencia", "Un `gs` que no nombra /BM deja el modo de fusión que había.")
def gs_conserva(r, a, b):
    """(Tinta 0.5.0: vuelve a Normal.)"""
    return mul(a, b), [a, b], lambda: pag(R(a) + "/A gs /B gs " + R(b), gs(A="/BM /Multiply", B="/ca 1"))


@prueba("transparencia", "Un grupo aislado hereda el color de quien lo usa.")
def grupo_hereda(r, a, b):
    """(Tinta 0.5.0: lo pinta de negro.)"""
    return b, [a], lambda: pag(R(a) + rgb(b) + " rg /F Do", "/XObject << /F 5 0 R >>", [F("0 0 200 200 re f", GI)])


@prueba("transparencia", "Dos figuras que se pisan en un grupo no aislado y translúcido: la opacidad es del grupo.")
def grupo_solape(r, a, b):
    """(Tinta 0.5.0: más opaco donde se pisan.)"""
    return med(a, b), [mez(a, b, 0.75), a, b], lambda: pag(R(a) + "/A gs %s rg /F Do" % rgb(b), gs(A="/ca .5") + "/XObject << /F 5 0 R >>", [
        F("0 0 170 200 re f 30 0 170 200 re f", G)])


@prueba("transparencia", "Un grupo knockout con otro, girado, dentro: se recorta por su caja girada.")
def grupo_girado(r, a, b):
    """(Anacleto 0.5.0: no la gira.)"""
    q = math.sqrt(0.5)
    lado = 100 * q
    return med(a, b), [a, b], lambda: pag(R(a) + "/K Do", "/XObject << /K 5 0 R >>", [
        F("q %.6f %.6f %.6f %.6f 100 50 cm /N Do Q" % (q, q, -q, q), GK, "/XObject << /N 6 0 R >>"),
        F("/M Do", GI, "/XObject << /M 7 0 R >>", "0 0 %.4f %.4f" % (lado, lado)), F(R(b, -200, -200, 500, 500), GI, caja="-200 -200 300 300")])


@prueba("transparencia", "Multiply en un Form con su propia caja, dentro de un grupo aislado: no llega a la página.", 3)
def fusion_en_caja(r, a, b, c):
    """(Lince 0.4.0: lo funde con la página.)"""
    return med(b, c), [med(b, mul(a, c)), a, med(a, b)], lambda: pag(R(a) + "/G Do", "/XObject << /G 5 0 R >>", [
        F(R(b, 0, 0, 100, 200) + "/F Do", GI, "/XObject << /F 6 0 R >>"), F("/M gs " + R(c, 100, 0, 100, 200), "", gs(M="/BM /Multiply"), "100 0 200 200")])


@prueba("transparencia", "Rayas de un cuarto de píxel dentro de un grupo aislado.", lejos=17)
def rayas_en_grupo(r, a, b):
    """(Anacleto 0.5.0.)"""
    c = rgb(b) + " rg " + "".join("%.6g 0 .05 200 re f " % (i * 0.2) for i in range(1000))
    return mez(a, b, 0.25), [a], lambda: pag(R(a) + "/F Do", "/XObject << /F 5 0 R >>", [F(c, GI)]), med(a, b), b


# ------------------------------------------------------------------------------------------------- Forms, capas y estructura

@prueba("estructura", "Cuarenta Forms con grupo, uno dentro de otro.")
def forms_cuarenta(r, a, b):
    """(Anacleto 0.6.0: con más de 32, en blanco y sin avisar.)"""
    objs = [F("/F Do", GI, "/XObject << /F %d 0 R >>" % (6 + i)) for i in range(39)]
    return b, [a], lambda: pag(R(a) + "/F Do", "/XObject << /F 5 0 R >>", objs + [F(R(b), GI)])


@prueba("estructura", "Trescientos Forms, uno dentro de otro.")
def forms_trescientos(r, a, b):
    """(emiPDF 1.2.0, MuPDF y PDFium: en blanco o con error.) La norma no pone tope."""
    objs = [F("/F Do", "", "/XObject << /F %d 0 R >>" % (6 + i)) for i in range(299)]
    return b, [a], lambda: pag(R(a) + "/F Do", "/XObject << /F 5 0 R >>", objs + [F(R(b))])


@prueba("estructura", "Ciento veinte mil usos de un Form diminuto.")
def forms_cien_mil(r, a, b):
    """(pdfcer 0.204.0 y Solstice 0.10.0: se paran en cien mil.)"""
    c = R(a) + "".join("q 1 0 0 1 %.6g %.6g cm /F Do Q " % (i % 400 / 2, i // 400 / 2) for i in range(90000)) \
        + "".join("q 1 0 0 1 %.6g %.6g cm /F Do Q " % (45 + i % 200 * 0.6, 45 + i // 200 * 0.8) for i in range(30000))
    return b, [a, med(a, b)], lambda: pag(c, "/XObject << /F 5 0 R >>", [F(R(b, 0, 0, 0.7, 0.9), caja="0 0 1 1")], z=True)


ZONAS["forms_cien_mil"] = [(50, 145, 150, 160)]


@prueba("estructura", "Un Form con dos millones y medio de operadores.")
def form_larguisimo(r, a, b):
    """(Azahar 0.2.0: se para en dos millones y no avisa.)"""
    return b, [a], lambda: pag(R(a) + "/F Do", "/XObject << /F 5 0 R >>", [F("0 g " * 2500000 + R(b), z=True)])


@prueba("filtro", "Dos megas y medio de operadores en ASCII85 y Flate, uno detrás de otro.")
def ascii85_largo(r, a, b):
    """(Azahar 0.2.0: el helipuerto, en blanco cuando va en ASCII85.)"""
    def hacer():
        d = base64.a85encode(zlib.compress(_b(R(a) + "".join("%d 0 0 rg 0 0 1 1 re f " % (r.random() < 0.5) for _ in range(300000)) + R(b)), 6)) + b"~>"
        return C.pagina(d, filtro=b"/Filter [/ASCII85Decode /FlateDecode] ")
    return b, [a], hacer


@prueba("estructura", "Un Form con doscientos mil trazos, usado dos veces dentro de un grupo que no hace más que colocarlo.")
def grupo_de_formas(r, a, b):
    """(H1st0ry 0.1.10: la página, en blanco.)"""
    c = rgb(b) + " RG .3 w " + "".join("%.6g %.6g m %.6g %.6g l S " % (i % 250 * 0.8, y, i % 250 * 0.8 + 0.85, y) for i in range(200000) for y in (i // 250 * 0.25,))
    return b, [a], lambda: pag(R(a) + "/G Do", "/XObject << /G 5 0 R >>", [
        F("q /F Do Q q .5 0 0 .5 0 0 cm /F Do Q", GI, "/XObject << /F 6 0 R >>"), F(c, z=True)])


@prueba("estructura", "Un Form usado primero diminuto y luego a su tamaño, con setenta grupos en medio.", 1, zonas=[(x + 1, 97, x + 5, 103) for x in range(36, 160, 12)])
def form_diminuto(r, b):
    """(Cove 0.1.0: guarda el diminuto, si no se ha pintado nada antes.)"""
    return b, [(255,) * 3, med((255,) * 3, b)], lambda: pag("2 0 0 2 0 0 cm /G Do", "/XObject << /G 5 0 R >>", [
        F("q .0001 0 0 .0001 0 0 cm /F Do Q " + "q /H Do Q " * 70 + "/F Do", "", "/XObject << /F 6 0 R /H 7 0 R >>", "0 0 1000 1000"),
        F(rgb(b) + " RG [3 3] 0 d 4 w 0 50 m 99 50 l S", caja="0 0 1000 1000"), F("0 1 0 rg 1 1 2 2 re f", GI, caja="0 0 1000 1000")])


@prueba("estructura", "Una imagen más grande que la caja de su Form: se recorta.")
def imagen_en_caja(r, a, b):
    """(Tinta 0.5.0: se sale.)"""
    return med(a, b), [b, a], lambda: pag(R(a) + "/F Do", "/XObject << /F 5 0 R >>", [
        F("400 0 0 400 -100 -100 cm /I Do", "", "/XObject << /I 6 0 R >>", "0 0 100 200"), I(zlib.compress(bytes(b)), 1, 1)])


@prueba("capas", "Un grupo dentro de un trozo de contenido de una capa apagada.")
def capa_con_grupo(r, a, b):
    """(Azahar 0.2.0: se ve.)"""
    return a, [b], lambda: pag(R(a) + "/OC /M BDC /F Do EMC", "/Properties << /M 6 0 R >> /XObject << /F 5 0 R >>", [
        F(R(b), GI), "<< /Type /OCG /Name (Apagada) >>"],
        extra={1: b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R] /D << /Order [6 0 R] /OFF [6 0 R] >> >> >>"})


@prueba("capas", "Una anotación cuya apariencia, de medio mega, está en una capa apagada.")
def anotacion_en_capa(r, a, b):
    """(emiPDF 1.1.0: la pinta si es larga. MuPDF y PDFium: siempre.) §8.11.3.3: un Form con /OC apagado no se dibuja."""
    return a, [b], lambda: pag(R(a), "", ["<< /Type /Annot /Subtype /Stamp /F 4 /Rect [0 0 200 200] /AP << /N 6 0 R >> >>",
                                          F(" " * 524288 + R(b), "/OC 7 0 R"), "<< /Type /OCG /Name (Apagada) >>"], extra={
        1: b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [7 0 R] /D << /Order [7 0 R] /OFF [7 0 R] >> >> >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 4 0 R /Annots [5 0 R] >>"})


@prueba("estructura", "Una anotación girada cuyo dibujo se sale de su caja: se recorta por la caja girada.")
def anotacion_girada(r, a, b):
    """(Anacleto 0.5.0: recorta por el /Rect.)"""
    return med(a, b), [a, b], lambda: pag(R(a), "", [
        "<< /Type /Annot /Subtype /Stamp /F 4 /Rect [50 50 150 150] /AP << /N 6 0 R >> >>",
        F(R(b, -500, -500, 1000, 1000), "/Matrix [.70711 .70711 -.70711 .70711 0 0]", caja="0 0 100 100")],
        extra={3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 4 0 R /Annots [5 0 R] >>"})


@prueba("estructura", "Cinco mil anotaciones: la última también se ve.")
def anotaciones_cinco_mil(r, a, b):
    """(ZigZagPdf 0.2.0: se para en 4.096.)"""
    n = 4999
    objs = ["<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [1 1 2 2] >>"] * n + ["<< /Type /Annot /Subtype /Stamp /F 4 /Rect [0 0 200 200] /AP << /N %d 0 R >> >>" % (6 + n), F(R(b))]
    return b, [a], lambda: pag(R(a), "", objs, extra={3: _b(
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 4 0 R /Annots [%s] >>" % " ".join("%d 0 R" % (5 + i) for i in range(n + 1)))})


@prueba("estructura", "Árbol de páginas de doscientos niveles.")
def arbol_doscientos(r, a, b):
    """(pdfcer 0.206.0: se para en 64.)"""
    n = 200
    objs = ["<< /Type /Pages /Parent %d 0 R /Kids [%d 0 R] /Count 1 >>" % (4 + i if i else 2, 6 + i if i < n - 1 else 3) for i in range(n)]
    return b, [a], lambda: pag(R(a) + R(b), "", objs, extra={2: b"<< /Type /Pages /Kids [5 0 R] /Count 1 >>", 3: _b(
        "<< /Type /Page /Parent %d 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 4 0 R >>" % (4 + n))})


@prueba("estructura", "/Contents con ciento veinte mil trozos.")
def contenido_ciento_veinte_mil(r, a, b):
    """(pdfcer 0.206.0: con más de cien mil no abre el PDF.)"""
    return b, [a], lambda: pag(R(a), "", [st(" 0 g "), st(R(b))], extra={3: _b(
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents [4 0 R %s6 0 R] >>" % ("5 0 R " * 120000))})


@prueba("estructura", "La palabra `endstream` dentro del contenido: manda /Length.", 3)
def endstream_dentro(r, a, b, c):
    """(Azahar 0.2.0: corta ahí.)"""
    cont = R(a) + "%endstream\n" + R(b, 0, 0, 100, 200) + "/X << /Y (a\nendstream\n) >> DP\n" + R(c, 100, 0, 100, 200)
    return med(b, c), [a, med(a, b)], lambda: pag(cont)


@prueba("estructura", "Cuarenta y dos megas de operadores desconocidos dentro de BX/EX, con cadenas que parecen órdenes.")
def bx_larguisimo(r, a, b):
    """(emiPDF 1.2.0: corta el contenido a los 32 MB y ejecuta lo que iba dentro de la cadena.)"""
    trozo = "BX ( " + "0 g 0 0 200 200 re f " * 1500 + ") ZZ EX\n"
    return b, [(0, 0, 0), a], lambda: pag(R(b), "", [C._stream(zlib.compress(_b(trozo * (2 ** 20 // len(trozo))), 0), b"/Filter /FlateDecode ")], extra={3: _b(
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents [4 0 R %s] >>" % ("5 0 R " * 42))})


@prueba("capas", "Un diccionario de pertenencia (OCMD) escrito directamente en los recursos.")
def ocmd_directo(r, a, b):
    """(LeyendaPDF 0.8.6.)"""
    return a, [b], lambda: pag(R(a) + "/OC /M BDC " + R(b) + "EMC", "/Properties << /M << /Type /OCMD /OCGs 5 0 R /P /AllOff >> >>", ["<< /Type /OCG /Name (Encendida) >>"],
                               extra={1: b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [5 0 R] /D << /Order [5 0 R] >> >> >>"})


# ------------------------------------------------------------------------------------------------- color, funciones y sombreados

@prueba("sombreado", "Sombreados con una función para cada canal: un degradado y una malla.", 3)
def funciones_por_canal(r, a, b, c):
    """(Azahar 0.2.0: no los pinta. Anacleto 0.5.0: la malla.)"""
    fs = lambda k: "[" + " ".join("<< /FunctionType 2 /Domain [0 1] /C0 [%.5g] /C1 [%.5g] /N 1 >>" % (v / 255, v / 255) for v in k) + "]"
    v = b"".join(struct.pack(">BHHB", 0, x, y, 128) for x, y in ((32768, 0), (65535, 0), (32768, 65535), (65535, 0), (32768, 65535), (65535, 65535)))
    return med(b, c), [a, med(a, b), med(a, c)], lambda: pag(
        R(a) + "q 0 0 100 200 re W n /S sh Q /M sh", "/Shading << /S << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 200 0] /Function %s >> /M 5 0 R >>" % fs(b),
        [st(v, "/ShadingType 4 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /BitsPerFlag 8 /Decode [0 200 0 200 0 1] /Function %s" % fs(c))])


@prueba("sombreado", "Sombreado de función que solo cubre media página: fuera de su dominio no pinta.")
def dominio_a_medias(r, a, b):
    """(Azahar 0.1.0: no entiende un /Domain rectangular.)"""
    return med(a, b), [a, b], lambda: pag(R(a) + "/S sh", "/Shading << /S << /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 200 0 100] /Function 5 0 R >> >>",
                                          [st("{ pop pop %s }" % rgb(b), "/FunctionType 4 /Domain [0 200 0 100] /Range [0 1 0 1 0 1]")])


@prueba("sombreado", "Sombreado de función con un dominio de cien milésimas.")
def dominio_diminuto(r, a, b):
    """(Corchete 0.21: en blanco.)"""
    return b, [a], lambda: pag(R(a) + "/S sh", "/Shading << /S << /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 .00001 0 .00001] /Matrix [20000000 0 0 20000000 0 0] "
                               "/Function 5 0 R >> >>", [st("{ pop 100000 mul 0.01 ge { %s } { %s } ifelse }" % (rgb(b), rgb(a)), "/FunctionType 4 /Domain [0 .00001 0 .00001] /Range [0 1 0 1 0 1]")])


@prueba("sombreado", "Damero de función de casillas de doce píxeles: nítido.", 3, lejos=25)
def damero_de_funcion(r, a, b, c):
    """(pdfcer 0.206.0: calcula una rejilla de 128 y la estira.) Lo de fuera de sus casillas se tapa con el color de dentro."""
    f = "{ 2.5 div cvi 2 mod exch 2.5 div cvi 2 mod add 2 mod 0 eq { %s } { %s } ifelse }" % (rgb(b), rgb(c))
    tapa = rgb(b) + " rg " + "".join("%.6g %.6g 2.5 2.5 re " % (x * 2.5, y * 2.5) for x in range(80) for y in range(80) if (x + y) % 2) + "f"
    # el contraste, casi fijo: los maduros se quedan a 12 del color, y la rejilla de 128, a 18
    return b, [mez(b, c, 0.25), a, c] + [b] * (not 104 <= _dist(b, c) <= 116), lambda: pag(R(a) + "/S sh " + tapa, "/Shading << /S << /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 200 0 200] /Function 5 0 R >> >>",
                                                   [st(f, "/FunctionType 4 /Domain [0 200 0 200] /Range [0 1 0 1 0 1]")], z=True)


@prueba("sombreado", "Degradado radial con los dos círculos iguales.")
def radial_tubo(r, a, b):
    """(TartesoPDF 0.1.0: le falta un lado.)"""
    def dentro(x, y):               # los círculos se dibujan por su borde: el de la izquierda y el de la derecha
        h = math.sqrt(55 ** 2 - (y - 100) ** 2)
        return 50 <= x + h <= 150 or 50 <= x - h <= 150
    p = _TUBO.setdefault(0, parte(dentro) if not _TUBO else 0)
    return mez(a, b, p), [a, mez(a, b, p / 2)], lambda: pag(
        R(a) + "/S sh", "/Shading << /S << /ShadingType 3 /ColorSpace /DeviceRGB /Coords [50 100 55 150 100 55] /Function %s >> >>" % exp(b, b))


_TUBO = {}


def _cono(x, y):
    return x < 100 and abs(y - 100) < (100 - x) * 0.95 / math.sqrt(1 - 0.95 ** 2)


@prueba("sombreado", "Degradado radial en cono: pasado el vértice, donde el radio sería negativo, no hay nada.")
def radial_cono(r, a, b):
    """(TartesoPDF 0.1.0: pinta el otro lado.)"""
    p = parte(_cono)
    return mez(a, b, p), [a, mez(a, b, 2 * p)], lambda: pag(R(a) + "/S sh", "/Shading << /S << /ShadingType 3 /ColorSpace /DeviceRGB /Coords [20 100 76 60 100 38] "
                                                            "/Extend [true true] /Function %s >> >>" % exp(b, b))


@prueba("sombreado", "Malla de una tinta plana: primero se interpola la tinta y después se pasa a color.", 4)
def malla_de_tinta(r, a, b, c, d):
    """(sanguina 0.1.8: interpola los colores. Azahar 0.2.0: con /Function.)"""
    f = "{ dup .2 lt { pop %s } { .8 gt { %s } { %s } ifelse } ifelse }" % (rgb(c), rgb(d), rgb(b))
    v = b"".join(struct.pack(">BHHB", 0, x, y, 255 if x else 0) for x, y in ((0, 0), (65535, 0), (0, 65535), (65535, 0), (0, 65535), (65535, 65535)))
    return b, [med(c, d), a], lambda: pag(R(a) + "/M sh", "/Shading << /M 5 0 R >>", [
        st(v, "/ShadingType 4 /ColorSpace [/Separation /T /DeviceRGB 6 0 R] /BitsPerCoordinate 16 /BitsPerComponent 8 /BitsPerFlag 8 /Decode [0 200 0 200 0 1]"),
        st(f, "/FunctionType 4 /Domain [0 1] /Range [0 1 0 1 0 1]")])


@prueba("sombreado", "Malla con una función cosida de tres tramos.", 4)
def malla_cosida(r, a, b, c, d):
    """(Azahar 0.2.0: solo mira los colores de las esquinas.)"""
    f = "<< /FunctionType 3 /Domain [0 1] /Bounds [.2 .8] /Encode [0 1 0 1 0 1] /Functions [%s %s %s] >>" % (exp(c, c), exp(b, b), exp(d, d))
    v = b"".join(struct.pack(">BHHB", 0, x, y, 255 if x else 0) for x, y in ((0, 0), (65535, 0), (0, 65535), (65535, 0), (0, 65535), (65535, 65535)))
    return b, [med(c, d), a], lambda: pag(R(a) + "/M sh", "/Shading << /M 5 0 R >>", [
        st(v, "/ShadingType 4 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /BitsPerFlag 8 /Decode [0 200 0 200 0 1] /Function " + f)])


@prueba("sombreado", "Malla de cien mil triángulos sueltos: no quedan agujeros.")
def malla_sin_agujeros(r, a, b):
    """(ZigZagPdf 0.2.0: deja rendijas.)"""
    def hacer():
        xs = [0]
        while xs[-1] < 1000:
            xs.append(xs[-1] + (2, 3, 5, 7)[(len(xs) - 1) % 4])
        d = bytearray()
        for y in range(0, 1000, 5):
            for x0, x1 in zip(xs, xs[1:]):
                for t in ([(x0, y), (x1, y), (x0, y + 5)], [(x1, y), (x1, y + 5), (x0, y + 5)]):
                    r.shuffle(t)
                    for x, y1 in t:
                        d += struct.pack(">BHH", 0, x, y1) + bytes(b)
        return pag(R(a) + ".2 0 0 .2 0 0 cm /M sh", "/Shading << /M 5 0 R >>", [
            st(bytes(d), "/ShadingType 4 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /BitsPerFlag 8 /Decode [0 65535 0 65535 0 1 0 1 0 1]", z=True)])
    return b, [a] + [b] * (_dist(a, b) > 110), hacer


_D6 = "/ShadingType 6 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 /BitsPerFlag 8 /Decode [-200 400 -200 400 0 1 0 1 0 1]"


def _parche(pts, *cs):
    return b"\0" + b"".join(struct.pack(">HH", *(min(65535, max(0, round((v + 200) / 600 * 65535))) for v in p)) for p in pts) + b"".join(bytes(c) for c in cs)


def _cuadro(x, y, s):
    return [(x, y), (x, y + s / 3), (x, y + 2 * s / 3), (x, y + s), (x + s / 3, y + s), (x + 2 * s / 3, y + s), (x + s, y + s), (x + s, y + 2 * s / 3), (x + s, y + s / 3),
            (x + s, y), (x + 2 * s / 3, y), (x + s / 3, y)]


@prueba("sombreado", "Doscientos cincuenta mil parches de medio punto, cada uno con su degradado.")
def parches_cuarto_millon(r, a, b):
    """(ZigZagPdf 0.2.0: se corta a los seis millones de vértices. pdfcer: a un millón.)"""
    def hacer():
        pos = [(x, y) for y in range(500) for x in range(500)]
        pos.sort(key=lambda p: 100 <= p[0] < 400 and 100 <= p[1] < 400)     # el centro, al final
        # las coordenadas, en cuentas enteras: (2 + 600·i/65535 - 200) no cuadra con la rejilla, así que se dibuja con otro /Decode
        def p(x, y):
            q = [(x * 60 + dx * 20, y * 60 + dy * 20) for dx, dy in ((0, 0), (0, 1), (0, 2), (0, 3), (1, 3), (2, 3), (3, 3), (3, 2), (3, 1), (3, 0), (2, 0), (1, 0))]
            return b"\0" + struct.pack(">24H", *(v for u in q for v in u)) + (bytes(b) + bytes(c)) * 2
        d = b"".join(p(x, y) for x, y in pos)
        return pag(R(a) + "/M sh", "/Shading << /M 5 0 R >>", [st(d, _D6.replace("-200 400 -200 400", "0 436.9 0 436.9"), z=True)])
    c = tuple(v + (9 if v < 128 else -9) for v in b)     # casi del mismo color, para que dé igual cómo se promedie
    return b, [a], hacer


@prueba("sombreado", "Un parche con forma de disco entre cien mil que no se ven: el borde es una curva.", zonas=_CORONA)
def parche_disco(r, a, b):
    """(emiPDF 1.1.0: con muchos parches, a cada uno le tocan menos caras. ZigZagPdf 0.2.0.)"""
    q, t = 80 * math.sqrt(0.5), 80 * 0.5523 * math.sqrt(0.5)
    p = [(100 - q, 100 - q), (100 - q - t, 100 - q + t), (100 - q - t, 100 + q - t), (100 - q, 100 + q), (100 - q + t, 100 + q + t), (100 + q - t, 100 + q + t),
         (100 + q, 100 + q), (100 + q + t, 100 + q - t), (100 + q + t, 100 - q + t), (100 + q, 100 - q), (100 + q - t, 100 - q - t), (100 - q + t, 100 - q - t)]
    nada = _parche([(100, 100)] * 12, b, b, b, b)
    return b, [a, med(a, b)], lambda: pag(R(a) + "/M sh", "/Shading << /M 5 0 R >>", [st(nada * 16000 + _parche(p, b, b, b, b) + nada * 84000, _D6, z=True)])


@prueba("color", "Función muestreada con muestras de doce bits.")
def muestras_doce_bits(r, a, b):
    """(Azahar 0.2.0: casi negro.)"""
    n = 0
    for v in b * 2:
        n = n << 12 | round(v / 255 * 4095)
    return b, [a], lambda: pag(R(a) + "/T cs .5 scn 0 0 200 200 re f", "/ColorSpace << /T [/Separation /T /DeviceRGB 5 0 R] >>", [
        st(n.to_bytes(9, "big"), "/FunctionType 0 /Domain [0 1] /Range [0 1 0 1 0 1] /Size [2] /BitsPerSample 12")])


@prueba("color", "Función exponencial con un dominio que no llega a uno: no se estira.", 3)
def dominio_exponencial(r, a, b, c):
    """(Tinta 0.5.0: lo normaliza.)"""
    f = "<< /FunctionType 2 /Domain [0 .5] /C0 [%s] /C1 [%s] /N 1 >>" % (rgb(b), rgb(c))
    return med(b, c), [c, b, a], lambda: pag(R(a) + "/S sh", "/Shading << /S << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [-1000 0 -999 0] /Domain [0 .5] /Extend [true true] "
                                             "/Function %s >> >>" % f)


@prueba("color", "El /Range de una función recorta lo que devuelve.")
def rango_recorta(r, a, b):
    """(Tinta 0.5.0: no hace caso.)"""
    f = "{ pop %s }" % " ".join("2" if v >= 128 else "-1" for v in b)
    ran = " ".join("0 %.5g" % (v / 255) if v >= 128 else "%.5g 1" % (v / 255) for v in b)
    sin = tuple(255 if v >= 128 else 0 for v in b)
    return b, [a, sin], lambda: pag(R(a) + "/T cs .5 scn 0 0 200 200 re f", "/ColorSpace << /T [/Separation /T /DeviceRGB 5 0 R] >>", [
        st(f, "/FunctionType 4 /Domain [0 1] /Range [%s]" % ran)])


@prueba("color", "/DefaultGray, /DefaultRGB y /DefaultCMYK: sustituyen a los espacios del dispositivo.", lejos=20)
def espacios_por_defecto(r, a, b):
    """(Lince 0.4.0, Nova 0.1.0, MuPDF y PDFium: no les hacen caso.) §8.6.5.6."""
    f = lambda n: "<< /FunctionType 4 /Domain [%s] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % ("0 1 " * n, len("{ " + "pop " * n + rgb(b) + " }"), "{ " + "pop " * n + rgb(b) + " }")
    mal = [(0, 0, 0), (0, 0, 0), (0, 0, 0)]
    cont = "0 g 0 0 200 84 re f 0 0 0 rg 0 84 200 33 re f 0 0 0 1 k 0 117 200 83 re f"
    return b, [mez(b, m, 1 / 3) for m in mal] + [a], lambda: pag(
        R(a) + cont, "/ColorSpace << /DefaultGray [/Separation /X /DeviceRGB 5 0 R] /DefaultRGB [/DeviceN [/X /Y /Z] /DeviceRGB 6 0 R] "
        "/DefaultCMYK [/DeviceN [/X /Y /Z /W] /DeviceRGB 7 0 R] >>", [f(1), f(3), f(4)])


# ------------------------------------------------------------------------------------------------- imágenes

@prueba("color", "Imagen de paleta reducida y con máscara suave: se promedian los colores, no los índices.", 3)
def paleta_reducida(r, a, b, c):
    """(Solstice 0.9.0: promedia los índices, y sale un color que no está.)"""
    n = 2500
    return med(a, c), [b], lambda: pag("200 0 0 200 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
        I(zlib.compress(bytes([0, 2] * (n // 2)) * n, 9), n, n, paleta(a, b, c), "/SMask 6 0 R"), I(zlib.compress(b"\xff" * 64), 8, 8, "/DeviceGray")])


@prueba("transparencia", "Imagen de cuarenta mil puntos de ancho con /SMask y /Mask a la vez: manda la /SMask.")
def ancha_dos_mascaras(r, a, b):
    """(emiPDF 1.2.0: con imágenes enormes aplica las dos.)"""
    clave = " ".join("%d %d" % (v, v) for v in b)
    return b, [a], lambda: pag(R(a) + "200 0 0 200 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
        I(zlib.compress(bytes(b) * 40000 * 64, 9), 40000, 64, dic="/Mask [%s] /SMask 6 0 R" % clave), I(zlib.compress(b"\xff" * 64), 8, 8, "/DeviceGray")])


_RAYAS = [((8 * k + 5) * 0.2, 90, (8 * k + 7) * 0.2, 110) for k in range(58, 67)]


@prueba("transparencia", "Imagen con la máscara suave en JPEG, de rayas finas, vista por un recorte pequeño.", zonas=_RAYAS)
def mascara_jpeg_fina(r, a, b):
    """(Solstice 0.9.0: la máscara, borrosa.)"""
    def hacer():
        # medio bloque negro y medio blanco: una onda cuadrada de ocho píxeles, con sus cuatro armónicos impares
        ac = [(0, u, round(sum((-128 if x < 4 else 127) * math.cos((2 * x + 1) * u * math.pi / 16) for x in range(8)) * math.sqrt(2) / C._JPEG_QL[u])) for u in (1, 3, 5, 7)]
        j = C.jpeg_baseline(1024, 1024, [(1, 1, 1, 0, 0)], [[[C._bloque(0, *ac)]]] * 16384)
        return pag(R(a) + "80 80 40 40 re W n 204.8 0 0 204.8 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
            I(zlib.compress(bytes(b)), 1, 1, dic="/SMask 6 0 R"), C._imagen_jpeg(j, 1024, 1024, b"/DeviceGray")])
    return b, [a, med(a, b)], hacer


@prueba("filtro", "/Filter y /ColorSpace que son referencias a otros objetos.")
def filtro_indirecto(r, a, b):
    """(Azahar 0.1.0: no las sigue.)"""
    return b, [a, (b[0],) * 3], lambda: pag(R(a) + "200 0 0 200 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
        I(zlib.compress(bytes(b) * 64), 8, 8, "6 0 R", filtro="/Filter 7 0 R"), "/DeviceRGB", "/FlateDecode"])


@prueba("color", "Imagen de un millón de puntos en DeviceN, con una función larga.")
def devicen_larga(r, a, b):
    """(ZigZagPdf 0.2.0: el resto de la imagen, en gris.)"""
    def hacer():
        d = zlib.compress(bytes(v for y in range(1000) for x in range(1000) for v in (x * 7 % 256, y * 5 % 256)), 6)
        return pag(R(a) + "200 0 0 200 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
            I(d, 1000, 1000, "[/DeviceN [/A /B] /DeviceRGB 6 0 R]"), st("{ " + "0 add " * 95 + "pop pop %s }" % rgb(b), "/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1]")])
    return b, [a], hacer


@prueba("filtro", "Imágenes de 65 megapíxeles con /Decode: tal cual y al revés.", 3)
def decode_gigante(r, a, b, c):
    """(Solstice 0.8.0: en blanco.)"""
    def hacer():
        z = [zlib.compress(bytes(k) * 8100 * 8100, 1) for k in (b, c)]
        return pag(R(a) + "q 100 0 0 200 0 0 cm /I Do Q 100 0 0 200 100 0 cm /J Do", "/XObject << /I 5 0 R /J 6 0 R >>", [
            I(z[0], 8100, 8100, dic="/Decode [0 1 0 1 0 1]"), I(z[1], 8100, 8100, dic="/Decode [1 0 1 0 1 0]")])
    inv = tuple(255 - v for v in c)
    return med(b, inv), [med(b, c), a, med(a, inv), med(a, b)], hacer


@prueba("filtro", "JPEG progresivo gris de 64 puntos en una tinta plana, repetido por la página.")
def progresivo_repetido(r, a, b):
    """(Solstice 0.8.0: los JPEG progresivos corrientes, en blanco.)"""
    def hacer():
        bl = [C._bloque(32, *((1, 0, 1),) if k % 2 else ()) for k in range(64)]
        j = C.jpeg_progresivo(bl, [31] + [1] * 63)
        return pag(R(a) + "".join("q 20 0 0 20 %d %d cm /I Do Q " % (x, y) for x in range(0, 200, 20) for y in range(0, 200, 20)), "/XObject << /I 5 0 R >>", [
            C._imagen_jpeg(j, 64, 64, _b(tinta(b)))])
    return b, [a], hacer


@prueba("filtro", "JPEG de 256 megapíxeles.")
def jpeg_gigante(r, a, b):
    """(Nova 0.1.0: tira la página entera.)"""
    def hacer():
        n = 16000
        q = C._JPEG_QL[0]
        dc = round(127 * 8 / q)
        j = C.jpeg_baseline(n, 24, [(1, 1, 1, 0, 0)], [[[C._bloque(dc)]]] * (n // 8 * 3), dri=n // 8)
        i = j.index(b"\xff\xda")
        cab, resto = j[:i + 2 + struct.unpack(">H", j[i + 2:i + 4])[0]], j[i + 2 + struct.unpack(">H", j[i + 2:i + 4])[0]:-2]
        fila = resto[:resto.index(b"\xff\xd0")]
        k = cab.index(b"\xff\xc0")
        cab = cab[:k + 5] + struct.pack(">H", n) + cab[k + 7:]
        d = b"".join(fila + (bytes([0xFF, 0xD0 + f % 8]) if f < n // 8 - 1 else b"") for f in range(n // 8))
        return pag(R(a) + "200 0 0 200 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
                   st(zlib.compress(cab + d + b"\xff\xd9", 9), "/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 8 /ColorSpace %s "
                      "/Filter [/FlateDecode /DCTDecode]" % (n, n, tinta(b)))])
    return b, [a], hacer


def _bits(s):
    s += "0" * (-len(s) % 8)
    return int(s, 2).to_bytes(len(s) // 8, "big")


@prueba("filtro", "JBIG2 con un diccionario de diez mil símbolos, del que se usa el último.")
def jbig2_diez_mil(r, a, b):
    """(Visto al leer el código de pdfcer 0.206.0; no se llegó a reproducir.) Todo con Huffman y sin comprimir: diez mil símbolos de un punto y uno negro de 64×64."""
    def seg(n, tipo, datos, usa=b""):
        return struct.pack(">IBB", n, tipo, len(usa) << 5) + usa + b"\1" + struct.pack(">I", len(datos)) + datos

    def hacer():
        n = 10001
        # T.88, 6.5: altura 1 (B.4), un ancho de 1 y 9.999 iguales (B.2), fin; tamaño 0 (B.1), que es sin comprimir
        dic = _bits("0" + "10" + "0" * 9999 + "111111" + "00000") + bytes(1250)
        # altura +63, ancho 64, fin, sin comprimir; y se exportan todos
        dic += _bits("11110" + format(63 - 12, "06b") + "11110" + format(64 - 11, "06b") + "111111" + "00000") + b"\xff" * 512
        dic += _bits("00000" + "110" + format(n - 272, "016b"))
        dic = struct.pack(">HII", 1, n, n) + dic
        # 7.4.3: los códigos de los símbolos: uno de un bit para el primero y otro para el último, y los demás no se usan
        largos = "".join(format(1 if k in (1, 34) else 0, "04b") for k in range(35))
        ceros = "".join("1" + format(k - 11, "07b") for k in [138] * 72 + [9999 - 138 * 72])
        tex = _bits(largos + "0" + ceros + "0") + _bits("0" + "0" + "00" + "0000000" + "1" + "01")
        tex = struct.pack(">IIIIB", 64, 64, 0, 0, 0) + struct.pack(">HHI", 1 | 1 << 4, 0, 1) + tex
        d = seg(0, 48, struct.pack(">IIIIBH", 64, 64, 0, 0, 0, 0)) + seg(1, 0, dic) + seg(2, 6, tex, b"\1")
        return pag(R(a) + "200 0 0 200 0 0 cm /I Do", "/XObject << /I 5 0 R >>", [
            I(d, 64, 64, "[/Indexed /DeviceRGB 1 <%s%s>]" % (bytes(b).hex(), bytes(a).hex()), bits=1, filtro="/Filter /JBIG2Decode")])
    return b, [a], hacer


@prueba("filtro", "Una imagen de 64 megapíxeles usada setenta veces, en posiciones con decimales.")
def gigante_repetida(r, a, b):
    """(Centollo 2.0.0: da error y no dibuja la página.)"""
    def hacer():
        c = "".join("q 60.07 0 0 60.07 %.3f %.3f cm /I Do Q " % (x * 25 - 10 + r.random() * 5, y * 22 - 10 + r.random() * 5) for y in range(9) for x in range(8))
        return pag(R(a) + c, "/XObject << /I 5 0 R >>", [I(zlib.compress(bytes(b) * 64000000, 1), 8000, 8000)])
    return b, [a], hacer


@prueba("filtro", "Dos mil imágenes de un cuarto de píxel de alto, una encima de otra.")
def imagenes_finas(r, a, b):
    """(LeyendaPDF 0.9.0 y PDFium: desteñidas.) §10.6.5: todo píxel que toca una figura se pinta."""
    return b, [a, med(a, b)], lambda: pag(R(a) + "".join("q 200 0 0 .05 0 %.6g cm /I Do Q " % (45 + i * 0.05) for i in range(2200)), "/XObject << /I 5 0 R >>",
                                          [I(zlib.compress(bytes(b) * 4), 2, 2)], z=True)


# ------------------------------------------------------------------------------------------------- imágenes en línea

def _flate_a_trozos(*trozos):
    """Flate de [(datos, almacenado)]: los bloques almacenados llevan los datos tal cual."""
    b, todo = b"\x78\xda", b""
    for d, alm in trozos:
        todo += d
        if alm:
            for k in range(0, len(d), 65535):
                p = d[k:k + 65535]
                b += b"\0" + struct.pack("<HH", len(p), 65535 - len(p)) + p
        else:
            c = zlib.compressobj(9, zlib.DEFLATED, -15)
            b += c.compress(d) + c.flush(zlib.Z_SYNC_FLUSH)
    return b + b"\3\0" + struct.pack(">I", zlib.adler32(todo))


def _falso(c):
    return _b(" EI Q q " + R(c) + " " * 30)


def _en_linea(b, w, h, datos, filtro="/F /Fl ", cm="200 0 0 200 0 0"):
    return b"q " + _b(cm) + b" cm BI /W %d /H %d /BPC 8 /CS [/I /RGB 255 <%s>] %sID " % (w, h, (bytes(b) * 256).hex().encode(), _b(filtro)) + datos + b" EI Q\n"


@prueba("estructura", "Imagen en línea con Flate y un « EI » en un bloque sin comprimir que no es el primero.", 3)
def ei_en_flate(r, a, b, c):
    """(Fiuu-Boom 0.4.0 y 0.5.0: corta la imagen ahí.)"""
    cola = _falso(c)
    d = _flate_a_trozos((bytes(64 * 30), 0), (cola + bytes(64 * 34 - len(cola)), 1))
    return b, [a, c, med(a, b)], lambda: pag(_b(R(a)) + _en_linea(b, 64, 64, d))


@prueba("estructura", "Imagen en línea con tres millones de « EI » entre sus datos.")
def ei_millones(r, a, b):
    """(Anacleto 0.7.0: se cuelga. Nova 0.1.0: en blanco.)"""
    d = b" EI" * 3000000 + bytes(3000 * 3001 - 9000000)
    return b, [a], lambda: pag(_b(R(a)) + _en_linea(b, 3001, 3000, _flate_a_trozos((d, 1))), z=True)


@prueba("estructura", "Imagen en línea cuyo espacio de color está en los recursos.")
def inline_con_nombre(r, a, b):
    """(Anacleto 0.7.0: sale gris.)"""
    return b, [a, (b[0],) * 3, (128,) * 3], lambda: pag(_b(R(a)) + b"200 0 0 200 0 0 cm BI /W 64 /H 64 /BPC 8 /CS /Mio /F /Fl ID " + zlib.compress(bytes(b) * 4096, 9) + b" EI",
                                                        "/ColorSpace << /Mio /DeviceRGB >>")


@prueba("estructura", "Imagen en línea con CCITT y un « EI » en medio.")
def ei_en_ccitt(r, a, b):
    """(Fiuu-Boom 0.5.0: vale el primero.)"""
    def hacer():
        ancho = 200
        negra = C._t4_carrera(0, 0) + C._t4_carrera(ancho, 1)
        rara = [3, 3, 45, 1, 9, 3, 27, 7]
        rara += [0, ancho - sum(rara)]
        fila = "".join(C._t4_carrera(n, i % 2) for i, n in enumerate(rara))
        for antes in range(1, 200):             # hasta que el « EI » cae al principio de un byte
            for medio in range(2, 100, 2):
                otra = C._t4_carrera(0, 0) + C._t4_carrera(medio, 1) + C._t4_carrera(0, 0) + C._t4_carrera(ancho - medio, 1)
                s = negra * antes + otra + fila
                k = (len(s) - len(fila) + 2)
                if k % 8 == 0:
                    s += negra * (ancho - antes - 2)
                    s += "0" * (-len(s) % 8)
                    d = int(s, 2).to_bytes(len(s) // 8, "big")
                    assert b" EI " in d
                    return pag(_b(R(a)) + b"q 200 0 0 200 0 0 cm BI /W %d /H %d /BPC 1 /CS [/I /RGB 1 <%s>] /F /CCF /DP << /K 0 /Columns %d /Rows %d /EndOfBlock false >> ID "
                               % (ancho, ancho, bytes(b + a).hex().encode(), ancho, ancho) + d + b"\nEI Q")
    return b, [a, med(a, b)], hacer


@prueba("estructura", "Una página con una imagen en línea, dibujada después de otra con trescientos megas de ellas.", 3, paginas=(1, 2))
def ei_segunda_pagina(r, a, b, c):
    """(Fiuu-Boom 0.5.0: la segunda página sale mal si antes se ha dibujado la primera.)"""
    def hacer():
        f = _falso(c)
        gorda = _en_linea(b, 3000, 3000, _flate_a_trozos((f, 1), (bytes(9000000 - len(f)), 0)))
        d = _flate_a_trozos((f + bytes(64 * 34 - len(f)), 1), (bytes(64 * 30), 0))
        return pag(gorda * 34, "", ["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 6 0 R >>", st(_b(R(a)) + _en_linea(b, 64, 64, d))],
                   extra={2: b"<< /Type /Pages /Kids [3 0 R 5 0 R] /Count 2 >>"})
    return b, [a, c], hacer


@prueba("estructura", "Una línea de guiones cuyo patrón tiene cuarenta números.")
def guiones_largos(r, a, b):
    """(Xpdf 4.06, visto con las letras subrayadas una sí y una no: se queda con los veinte primeros y vuelve a empezar.)"""
    patron = "1 1 " * 19 + "162 1"             # rayas finas hasta el punto 38 y, desde ahí, todo seguido
    return b, [a, med(a, b)], lambda: pag(f"{R(a)}{rgb(b)} RG 200 w [{patron}] 0 d 0 100 m 200 100 l S")


@prueba("fuente", "Rayas finas e inclinadas dentro de un recorte hecho con texto.", zonas=[(10, 50, 90, 150)])
def rayas_en_texto(r, a, b):
    """(SumatraPDF 3.6.1, visto con las letras que recortan rayas: en el borde de lo que se pinta dentro del recorte, donde el
    píxel se cubre a medias, pierde lo que había debajo y sale oscuro.) Los dos colores se acercan para que dé igual cómo suavice
    cada uno las rayas."""
    b = mez(a, b, 0.4)
    rayas = " ".join("0 %.4g m 200 %.4g l 200 %.4g l 0 %.4g l h" % (y, y + 0.9, y + 1.3, y + 0.4) for y in (v * 0.8 - 1 for v in range(253)))
    return med(a, b), [a, b, tuple(m - v / 5 for m, v in zip(med(a, b), a))], lambda: pag(
        f"{R(a)}q BT /F1 200 Tf 7 Tr -140 0 Td (A) Tj ET {rgb(b)} rg {rayas} f Q", "/Font << /F1 5 0 R >>", _caja())


@prueba("fuente", "Recorte con una letra más grande que la página.")
def recorte_letra_enorme(r, a, b):
    """(PDFinitivo 0.1.5: si ningún borde de la letra cae en la página, se queda sin recorte que pintar y no pinta nada.)"""
    return b, [a, med(a, b)], lambda: pag(f"{R(a)}q BT /F1 200 Tf 7 Tr 0 0 Td (A) Tj ET {R(b)}Q", "/Font << /F1 5 0 R >>", _caja())


def _caja():
    """Los tres objetos de la fuente cuya A tapa la página, desde el 5."""
    o = C._fuente_truetype_objs(5)
    return [o[5], o[6], o[7]]
