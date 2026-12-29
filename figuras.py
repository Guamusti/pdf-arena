"""Las FIGURAS sueltas que acompañan a cada monstruo (desde el 24-12-2026; idea del usuario): cosas de cualquier página,
encima y debajo de él, con las que no puede quien solo sabe dibujar nuestros monstruos.

- Debajo: el monstruo va recortado con tres agujeros de forma libre, y por ellos se ven un fondo de color y tres figuras.
- Encima: ocho figuras más, unas escritas en el contenido de la página y otras dentro de un Form. La translúcida se sale
  de su placa y se mezcla con lo que dibuje el monstruo.
- Son los elementos básicos de corrientes.py, que ya cuadran con los motores maduros, y siempre los mismos en todos los
  monstruos, con los mismos rasgos en cada uno (`rasgo`): la semilla solo cambia formas, colores, medidas y sitios. No cuestan casi nada: la dificultad es la de antes.
- El infinito lleva solo las de encima, en un Form que comparten sus páginas; el pergamino, ninguna.

Lo usan igual generar.py (que las escribe), medir/referencia.py (que las pinta sobre la respuesta) y medir/arena.py (que
mira si salen: `peores`).
"""
import argparse
import functools
import json
import math
import os
import random
import re

import numpy as np

import corrientes as co
import generar

REGISTRO = os.path.join(generar.RAIZ, "out", "figuras.json")
DEBAJO = ("relleno", "radial", "trazo")
ENCIMA = ("relleno", "trazo", "guiones", "texto", "imagen", "axial", "alfa", "recorte")
EN_FORM = ("axial", "alfa", "recorte")      # las que van dentro de un Form
PLACA = {"imagen": 100, "alfa": 62, "texto": 100, "guiones": 90}       # la mitad del lado de la placa opaca que llevan debajo
MONSTRUOS = ("fractal", "gigapixel", "abismo", "malla", "infinito", "babel", "oraculo", "firmamento", "enigma", "guiones",
             "ovillo", "cebolla", "helipuerto")
M, B = co.MUESTRAS, 8
MINIMO = {"trazo": 28, "guiones": 32}      # bloques de 8 x 8 px en que se tiene que notar cada figura; las demás, 45
DISTINTO = 32           # niveles, en algún canal


def con_figuras(semilla):
    """Si los monstruos de esa semilla llevan figuras: las apunta gen_* en out/figuras.json. Ojo: regenerar una semilla de
    antes también la apunta."""
    if semilla is None or not os.path.exists(REGISTRO):
        return False
    with open(REGISTRO) as f:
        return semilla in json.load(f)


def registrar(semilla):
    generar.apuntar(REGISTRO, semilla)


class _Escena(co.Escena):
    """La de corrientes, con los objetos numerados por el PDF que se está escribiendo."""

    def __init__(self, r, w, h, base, i, pdf=None):
        super().__init__(r, w, h, base, i)
        self.pdf, self.fondo = pdf, (1.0, 1.0, 1.0)
        self.escala = math.hypot(base[0], base[1])
        if pdf:
            self.usados |= {"/" + a for a in pdf.pluma.alias.values()} | pdf.nombres_figuras

    def nombre(self):
        """Al escribir hay más nombres usados que al calcular la respuesta: los de repuesto salen de otro azar, para que
        `self.r` siga igual en los dos casos."""
        def sortear(r):
            return "/" + r.choice("ABCDEFGHJKLMNPQRSTUVXYZ") + r.choice("abcdefghkmnprstuvwxyz") + str(r.randrange(100))
        n = sortear(self.r)
        otro = random.Random(n)
        while n in self.usados:
            n = sortear(otro)
        self.usados.add(n)
        return n

    def rasgo(self, clave, sorteado, opciones):
        """Los rasgos no dependen de la semilla: si no, a un lector le podría tocar una ronda fácil y a otro una difícil."""
        return opciones[(self.turno + len(clave)) % len(opciones)]

    def obj(self, cuerpo):
        if not self.pdf:
            return super().obj(cuerpo)
        n = self.pdf.alloc()
        self.pdf.obj(n, cuerpo if isinstance(cuerpo, bytes) else cuerpo.encode("latin-1"))
        return n


@functools.lru_cache(maxsize=64)
def sitios(semilla, monstruo):
    """El centro y el radio de las once figuras, en partes de la página (y hacia arriba): separadas entre sí y lejos de los
    testigos del monstruo (generar.zonas_testigo)."""
    r = random.Random(f"pdf-arena:{semilla}:{monstruo}:figuras")
    n = len(ENCIMA) + (0 if monstruo == "infinito" else len(DEBAJO))
    cajas, lineas = generar.zonas_testigo(semilla, monstruo)
    for intento in range(100000):
        encoge, res = 0.995 ** (intento // 20), []
        for _ in range(400):
            q = r.uniform(0.070, 0.085) * encoge
            x, y = r.uniform(q + 0.01, 0.99 - q), r.uniform(q + 0.01, 0.99 - q)
            if any(math.hypot(x - a, y - b) < q + c for a, b, c in res):
                continue
            if any(math.hypot(x - min(max(x, x0), x1), y - min(max(y, y0), y1)) < q + 0.008 for x0, y0, x1, y1 in cajas):
                continue
            if any(_a_segmento(x, y, *s) < q + 0.008 for s in lineas):
                continue
            res.append((x, y, q))
            if len(res) == n:
                return tuple(res)
    raise SystemExit(f"no caben las figuras en {monstruo} con la semilla {semilla}")


def _a_segmento(x, y, x0, y0, x1, y1):
    t = ((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / max(1e-12, (x1 - x0) ** 2 + (y1 - y0) ** 2)
    t = min(1, max(0, t))
    return math.hypot(x - x0 - t * (x1 - x0), y - y0 - t * (y1 - y0))


def _mover(ops, m):
    """Un path con sus puntos llevados por la matriz `m`."""
    def par(t):
        return co.nums(*co.aplica(m, [(float(t[1]), float(t[2]))])[0])
    return re.sub(r"(-?[\d.]+) (-?[\d.]+)", par, ops)


class Figura:
    """Una figura: lo que escribe en el PDF y lo que se ve. `clase`: 'debajo' (con su agujero) o 'encima'."""

    def __init__(self, semilla, monstruo, pagina, j, base=None, lado=None, ancho=1000.0, intento=None):
        self.semilla, self.monstruo, self.pagina, self.j, self.ancho = semilla, monstruo, pagina, j, ancho
        self.debajo = monstruo != "infinito" and j < len(DEBAJO)
        self.tipo = (DEBAJO + ENCIMA)[j + (len(DEBAJO) if monstruo == "infinito" else 0)]
        self.x, self.y, self.q = sitios(semilla, monstruo)[j]
        self.lado = lado or generar.lado_de(semilla)
        s = self.lado * M / ancho
        self.base = base or (s, 0, 0, -s, 0, self.lado * M)
        self.intento = _intento(semilla, monstruo, pagina, j) if intento is None else intento

    def caja(self):
        """El cuadrado de píxeles donde cae, llevado a bloques: (columna, fila, lado)."""
        cx, cy = co.aplica(self.base, [(self.x * self.ancho, self.y * self.ancho)])[0] / M
        q = self.q * self.ancho * math.hypot(self.base[0], self.base[1]) / M * 1.05
        c, f = math.floor((cx - q) / B) * B, math.floor((cy - q) / B) * B
        return c, f, math.ceil(2 * q / B + 1) * B

    def dibujar(self, fondo=None, solo_placa=False, pdf=None, origen=(0, 0), alfa=None):
        """Escribe la figura (en `pdf`, si se da) y la pinta sobre `fondo`, un color o los píxeles de su caja. Con
        `solo_placa`, lo de quien solo dibuja la placa de debajo. `alfa`: cuánto hay pintado en cada píxel de `fondo` (sin
        él, todo); lo demás es papel, que no entra en la mezcla (ISO 32000-1, 11.4.7) y se pone al final."""
        r = random.Random(f"pdf-arena:{self.semilla}:{self.monstruo}:{self.pagina}:figura:{self.j}:{self.intento}")
        c, f, n = self.caja() if fondo is not None else (0, 0, 0)
        w = max(1, n * M)
        a, b, cc, d, e, g = self.base
        esc = _Escena(r, w, w, (a, b, cc, d, e - c * M, g - f * M), 4 * MONSTRUOS.index(self.monstruo) + 1 + (self.j == 0), pdf)
        esc.origen, esc.turno = origen, MONSTRUOS.index(self.monstruo) + self.j
        if fondo is not None:
            detras = np.asarray(fondo, np.float32)
            detras = np.kron(detras, np.ones((M, M, 1), np.float32)) if detras.ndim == 3 else np.broadcast_to(detras, (w, w, 3))
            esc.lienzo.p[:] = detras
            if alfa is not None:
                esc.lienzo.a[:] = np.kron(np.asarray(alfa, np.float32), np.ones((M, M), np.float32))
                esc.lienzo.p[:] -= 1 - esc.lienzo.a[..., None]
        m = esc.sitio(self.x * self.ancho, self.y * self.ancho, self.q * self.ancho * 0.74)
        if self.debajo:
            esc.fondo = color_debajo(self.semilla, self.monstruo, self.pagina)
            esc.lienzo.p[:] = esc.fondo
            getattr(esc, "e_" + self.tipo)(m)
            path, pol = esc.f_curva()
            mh = co.por((1.08, 0, 0, 1.08, 0, 0), m)
            esc.agujero = _mover(path, mh)
            if fondo is not None:
                fuera = ~esc.mascara(pol, mh)
                esc.lienzo.p[fuera] = detras[fuera]
        else:
            if self.tipo in PLACA:
                p = PLACA[self.tipo]
                esc.fondo = esc.color([(1, 1, 1), (0, 0, 0)])
                esc.ops.append(f"q {esc.cm(m)} {esc.pon_color(esc.fondo)} {co.nums(-p, -p, 2 * p, 2 * p)} re f Q")
                esc.lienzo.pinta(esc.zona([np.array([(-p, -p), (p, -p), (p, p), (-p, p)])], m), esc.fondo)
            if solo_placa:
                return esc.lienzo.p, esc
            getattr(esc, "e_" + self.tipo)(m)
        return esc.lienzo.p, esc

    def vista(self, fondo, solo_placa=False, alfa=None):
        """Los píxeles de su caja (de 0 a 255), con la figura sobre `fondo` (de 0 a 1)."""
        p, esc = self.dibujar(fondo, solo_placa, alfa=alfa)
        if alfa is not None:
            p = p + 1 - esc.lienzo.a[..., None]
        n = p.shape[0] // M
        return p.reshape(n, M, n, M, 3).mean((1, 3)) * 255

    def bloques(self):
        """(respuesta por bloques, los bloques en que se tiene que ver): los que salen igual dibuje lo que dibuje el
        monstruo, y distintos de cualquier cosa que el monstruo pudiera poner ahí si la figura no estuviera."""
        med = lambda p: p.reshape(p.shape[0] // B, B, -1, B, 3).mean((1, 3))
        negro, blanco = (med(self.vista((v,) * 3)) for v in (0.0, 1.0))
        fija = np.abs(negro - blanco).max(2) < 10
        # ¿se nota si falta? Frente a su placa, si la lleva, o a los fondos lisos más normales: papel, negro y gris
        otros = [med(self.vista((0.0,) * 3, True))] if self.tipo in PLACA and not self.debajo else [0, 128, 255]
        nota = np.min([np.abs(negro - v).max(2) for v in otros], 0) > DISTINTO
        return negro, fija & nota


def color_debajo(semilla, monstruo, pagina):
    r = random.Random(f"pdf-arena:{semilla}:{monstruo}:{pagina}:figuras:fondo")
    while True:                                 # ni blanco, ni negro, ni gris
        c = tuple(co.red(r.uniform(0.1, 1)) for _ in range(3))
        if max(c) - min(c) > 0.45:
            return c


@functools.lru_cache(maxsize=1024)
def _intento(semilla, monstruo, pagina, j):
    """Cada figura se sortea hasta que se nota. Siempre a la misma escala: el dibujo no depende de la página."""
    mejor = None
    for k in range(60):
        fig = Figura(semilla, monstruo, pagina, j, lado=1000, intento=k)
        n = int(fig.bloques()[1].sum())
        if mejor is None or n > mejor[0]:
            mejor = n, k
        if n >= MINIMO.get(fig.tipo, 45):
            break
    return mejor[1]


def todas(semilla, monstruo, pagina=1, base=None, lado=None, ancho=1000.0):
    n = len(ENCIMA) + (0 if monstruo == "infinito" else len(DEBAJO))
    return [Figura(semilla, monstruo, pagina, j, base, lado, ancho) for j in range(n)]


# --- escribirlas ----------------------------------------------------------------------------------------------

def mezclar(recursos, rec):
    """Los recursos `rec` ({categoría: {nombre: valor}}) dentro del texto de un diccionario de recursos."""
    for cat, d in rec.items():
        nuevo = " ".join(f"{n} {v}" for n, v in d.items())
        i = _categoria(recursos, cat)
        if i is not None:
            recursos = f"{recursos[:i]} {nuevo}{recursos[i:]}"
        else:
            i = recursos.rindex(">>")
            recursos = f"{recursos[:i]} {cat} << {nuevo} >> >>"
    return recursos


def _categoria(recursos, cat):
    """Dónde empieza lo de dentro del diccionario de esa categoría. Solo la del primer nivel: un patrón de sombreado
    lleva dentro su propio /Shading."""
    nivel, previo = 0, None
    for m in re.finditer(r"<<|>>|/[^\s<>\[\]()/{}%]+|[^\s<>/]+", recursos):
        if m[0] == "<<":
            if nivel == 1 and previo == cat:
                return m.end()
            nivel += 1
        elif m[0] == ">>":
            nivel -= 1
        previo = m[0]
    return None


def _junta(a, b):
    for cat, d in b.items():
        a.setdefault(cat, {}).update(d)


# Las versiones de un monstruo (26-12-2026): el mismo dibujo, escrito de muchas formas. La 0 es la que se cronometra; las demás
# (Pluma.escritura) las tiene que dibujar bien también quien quiera el monstruo. Todo es equivalente según la norma.
ENVOLTURA = ("fuera",        # qué figuras de encima van en el Form: las de EN_FORM o las otras
             "pinta",        # el fondo blanco se pinta con el mismo path del recorte (`W* f*`) o aparte
             "al_final",     # el contorno de la página, detrás de los agujeros
             "grande",       # y saliéndose de la página
             "gris",         # el blanco, `1 g`
             "doble_q")      # un `q` más alrededor del monstruo
RASGOS = ENVOLTURA + (       # y, solo en las versiones:
    "octogono",              # otro recorte, un octógono en el que cabe la página entera: no recorta nada
    "estado",                # el estado gráfico, puesto a lo que ya valía, y contenido marcado alrededor
    "escala",                # una `cm` que duplica y otra que lo deshace
    "trozos",                # el contenido, en cuarenta streams en vez de cuatro como mucho
    "ascii85")               # y con /ASCII85Decode encima del Flate
FORMAS = ("suelto", "form", "grupo")    # el monstruo, en la página, en un Form o en un Form que es grupo de transparencia
VERSIONES = 3


def envoltura(pluma, monstruo, pagina=1):
    """Los rasgos con que se escribe lo que envuelve al monstruo: antes era siempre `W* n q 1 1 1 rg ... f Q`, y con buscar
    eso un lector sabía que el PDF era nuestro (Thorpedf 1.1.0).

    La semilla sortea cómo se combinan, pero no cuáles tocan: entre las tres versiones, cada rasgo sale puesto y sin poner, y el
    monstruo va suelto, en un Form y en un grupo. Así nadie tiene una ronda fácil por suerte. De la 4 en adelante, todo al
    azar: es para buscar qué hace lento o tumba a un lector (medir/versiones.py buscar)."""
    v = pluma.escritura
    if not v:
        r = random.Random(f"{pluma.semilla}:{monstruo}:{pagina}:envoltura")
        e = {k: r.random() < 0.5 for k in ENVOLTURA}
        # Los dos que hacen perder a algún lector su camino rápido no se sortean: con reloj, siempre la forma difícil (Teseo
        # pasa de 0,3 a 13 s en el abismo con `doble_q` y de 0,1 a 4 en la malla con `pinta`).
        e["pinta"] = e["doble_q"] = True
        return {**e, **dict.fromkeys(RASGOS[len(ENVOLTURA):], False), "forma": "suelto"}
    if v > VERSIONES:
        r = random.Random(f"{pluma.semilla}:{monstruo}:busca:{v}")
        return {**{k: r.random() < 0.5 for k in RASGOS}, "forma": r.choice(FORMAS)}
    r = random.Random(f"{pluma.semilla}:{monstruo}:versiones")
    una, otra = ({k: r.random() < 0.5 for k in RASGOS} for _ in range(2))
    formas = r.sample(FORMAS, 3)
    return {**({k: not x for k, x in una.items()} if v == 2 else una if v == 1 else otra), "forma": formas[v - 1]}


def combinacion(semilla, monstruo, version):
    """Cómo va escrita una versión, en palabras: la forma y los rasgos puestos. En babel, los de su primera página."""
    e = envoltura(argparse.Namespace(semilla=semilla, escritura=version), monstruo)
    return [e["forma"], *(k for k in RASGOS if e[k])]


def neutros(e, caja):
    """Lo que ponen delante y detrás del monstruo los rasgos que no cambian nada: (ini, fin)."""
    (x0, y0, x1, _), ini, fin = caja, [], []
    if e["octogono"]:
        lado = x1 - x0
        v = [(x0 + lado * (0.5 + 1.1 * a), y0 + lado * (0.5 + 1.1 * b))
             for a, b in ((-1, -0.5), (-0.5, -1), (0.5, -1), (1, -0.5), (1, 0.5), (0.5, 1), (-0.5, 1), (-1, 0.5))]
        ini.append(" ".join(f"{co.nums(*p)} {'l' if i else 'm'}" for i, p in enumerate(v)) + " h W n")
    if e["escala"]:
        ini.append("2 0 0 2 0 0 cm 0.5 0 0 0.5 0 0 cm")
    if e["estado"]:
        ini.append("/RelativeColorimetric ri 1 w 0 J 0 j 10 M [] 0 d /Span << /Lang (es) >> BDC BT ET")
        fin.append("EMC")
    return " ".join(ini), " ".join(fin)


def _reescribir(pdf, ops, e):
    """El contenido `ops`, escrito de otra forma por la Pluma (si `e` no es None: las rondas de antes no lo llevan)."""
    texto = "\n".join(ops)
    if e is None:
        return texto
    return pdf.pluma.escribir(pdf.pluma.variar(pdf.pluma.operaciones(texto), girar=False))


def _envolver(pdf, e, ir, volver, c0, ancho, agujeros, antes, despues, caja):
    """Lo que va antes y después del monstruo, según `envoltura`."""
    # Las figuras no se tocan entre sí: el orden da igual, y el Form va en cualquier sitio entre ellas.
    antes, despues = (pdf.pluma.r.sample(x, len(x)) for x in (antes, despues))
    m = round(ancho * 0.05, 3) if e["grande"] else 0
    pagina_re = f"0 0 {co.nums(ancho, ancho)} re"
    contorno = f"{co.nums(-m, -m, ancho + 2 * m, ancho + 2 * m)} re"
    agujeros = pdf.pluma.r.sample(agujeros, len(agujeros))
    camino = " ".join([*agujeros, contorno] if e["al_final"] else [contorno, *agujeros])
    blanco = "1 g" if e["gris"] else "1 1 1 rg"
    # Con `pinta`, el color vuelve al del principio (negro en DeviceGray): el monstruo puede contar con él.
    recorte = f"{blanco} {camino} W* f* 0 g" if e["pinta"] else f"{camino} W* n q {blanco} {pagina_re} f Q"
    mas, (ini_n, fin_n) = e["doble_q"], neutros(e, caja)
    ini = _reescribir(pdf, [f"q {ir}{co.nums(*c0)} rg {pagina_re} f", *antes, "Q", f"q {ir}{recorte}{volver}"
                            + (" q" if mas else "") + (f" {ini_n}" if ini_n else "")], e)
    fin = _reescribir(pdf, [(f"{fin_n} " if fin_n else "") + ("Q " if mas else "") + f"Q q {ir}", *despues, "Q"], e)
    return ini + "\n", "\n" + fin + "\n"


def escribir(pdf, monstruo, ancho, caja, recursos, pagina=1):
    """Lo que va antes y después del contenido del monstruo, y los recursos de la página con los suyos. `caja`: la página,
    (x0, y0, x1, y1); si no empieza en el origen, las figuras van con una `cm`."""
    registrar(pdf.pluma.semilla)
    antes, despues, form, rec, rec_form, agujeros = [], [], [], {}, {}, []
    c0 = color_debajo(pdf.pluma.semilla, monstruo, pagina)
    x0, y0, x1, y1 = caja
    mixto = generar.con_mixto(pdf.pluma.semilla)
    e = envoltura(pdf.pluma, monstruo, pagina) if mixto else None
    ir = f"1 0 0 1 {co.nums(x0, y0)} cm " if x0 or y0 else ""
    for fig in todas(pdf.pluma.semilla, monstruo, pagina, ancho=ancho):
        dentro = (fig.tipo in EN_FORM) != bool(mixto and e["fuera"]) and not fig.debajo
        esc = fig.dibujar(pdf=pdf, origen=(0, 0) if dentro else (x0, y0))[1]
        pdf.nombres_figuras |= esc.usados
        (antes if fig.debajo else form if dentro else despues).append("\n".join(esc.ops))
        _junta(rec_form if dentro else rec, esc.rec)
        if fig.debajo:
            agujeros.append(esc.agujero)
    pagina_re = f"0 0 {co.nums(ancho, ancho)} re"
    fm = pdf.alloc()
    dic = f"/Type /XObject /Subtype /Form /BBox [0 0 {co.nums(ancho, ancho)}] /Resources << {co.Escena.dicc_recursos(rec_form)} >>"
    pdf.small_stream(fm, dic, _reescribir(pdf, form, e))
    nombre = _Escena(random.Random(f"{pdf.pluma.semilla}:{monstruo}:{pagina}:nombre"), 1, 1, (1, 0, 0, 1, 0, 0), 1, pdf).nombre()
    pdf.nombres_figuras.add(nombre)
    _junta(rec, {"/XObject": {nombre: f"{fm} 0 R"}})
    volver = f" 1 0 0 1 {co.nums(-x0, -y0)} cm" if ir else ""
    if mixto:
        ini, fin = _envolver(pdf, e, ir, volver, c0, ancho, agujeros, antes, [*despues, f"{nombre} Do"], caja)
        return ini, fin, mezclar(recursos, rec)
    ini = "\n".join([f"q {ir}{co.nums(*c0)} rg {pagina_re} f", *antes, "Q",
                     # el recorte sigue puesto mientras dibuja el monstruo; el color y la matriz, no
                     f"q {ir}{pagina_re} {' '.join(agujeros)} W* n q 1 1 1 rg {pagina_re} f Q{volver}"])
    fin = "\n".join([f"\nQ q {ir}".rstrip(), *despues, f"{nombre} Do Q"])
    return ini + "\n", fin + "\n", mezclar(recursos, rec)


def escribir_infinito(pdf):
    """Un Form con las ocho de encima, en un cuadro de 1000: el nombre y su referencia."""
    registrar(pdf.pluma.semilla)
    ops, rec = [], {}
    for fig in todas(pdf.pluma.semilla, "infinito"):
        esc = fig.dibujar(pdf=pdf)[1]
        pdf.nombres_figuras |= esc.usados
        ops += esc.ops
        _junta(rec, esc.rec)
    fm = pdf.alloc()
    e = {} if generar.con_mixto(pdf.pluma.semilla) else None
    pdf.small_stream(fm, f"/Type /XObject /Subtype /Form /BBox [0 0 1000 1000] /Resources << {co.Escena.dicc_recursos(rec)} >>",
                     _reescribir(pdf, ops, e))
    return fm


# --- la respuesta y el testigo --------------------------------------------------------------------------------

def _pegar(img, caja, v):
    c, f, n = caja
    f0, c0, f1, c1 = max(0, f), max(0, c), min(img.shape[0], f + n), min(img.shape[1], c + n)
    img[f0:f1, c0:c1] = v[f0 - f:f1 - f, c0 - c:c1 - c]


def _cortar(img, caja):
    """Los píxeles de la caja; lo que se sale de la página, repitiendo el borde."""
    c, f, n = caja
    fi, co_ = np.clip(np.arange(f, f + n), 0, img.shape[0] - 1), np.clip(np.arange(c, c + n), 0, img.shape[1] - 1)
    return img[fi][:, co_]


def poner(img, semilla, monstruo, pagina=1, base=None, ancho=1000.0, alfa=None):
    """La respuesta del monstruo `img` (alto x ancho x 3, de 0 a 255) con sus figuras. `alfa`: cuánto hay pintado en cada
    píxel, si la página no pinta su fondo (el infinito)."""
    img = np.array(img, np.float32)
    for fig in todas(semilla, monstruo, pagina, base, max(img.shape[:2]), ancho):
        caja = fig.caja()
        _pegar(img, caja, fig.vista(_cortar(img, caja) / 255, alfa=None if alfa is None else _cortar(alfa, caja)))
    return img


@functools.lru_cache(maxsize=64)
def _esperado(semilla, monstruo, pagina, lado, base, ancho):
    return [(fig.tipo, fig.debajo, fig.caja(), *fig.bloques()) for fig in todas(semilla, monstruo, pagina, base, lado, ancho)]


def fallos(img, semilla, monstruo, pagina=1, base=None, ancho=1000.0):
    """De cada figura: (tipo, si va debajo, qué parte de sus bloques sale mal)."""
    res = []
    for tipo, debajo, caja, bien, miro in _esperado(semilla, monstruo, pagina, max(img.shape[:2]), base, ancho):
        p = _cortar(img, caja).astype(np.float32)
        p = p.reshape(p.shape[0] // B, B, -1, B, 3).mean((1, 3))
        mal = np.abs(p - bien).max(2) > DISTINTO
        res.append((tipo, debajo, float(mal[miro].mean()) if miro.sum() >= 12 else 0.0))
    return res


def cubierto(semilla, monstruo, lado):
    """Los píxeles donde hay figuras: los testigos del monstruo no los miran."""
    y, x = np.mgrid[:lado, :lado]
    x, y = (x + 0.5) / lado, 1 - (y + 0.5) / lado
    m = np.zeros((lado, lado), bool)
    for a, b, q in sitios(semilla, monstruo):
        m |= np.hypot(x - a, y - b) < q
    return m
