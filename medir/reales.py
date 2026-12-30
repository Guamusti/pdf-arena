#!/usr/bin/env python3
"""Arena de PDFs REALES: pasa a cada lector los PDFs de las pruebas de pdf.js, que no ha escrito esta arena, y mira si
dibuja la primera página como los lectores maduros. Los monstruos, la conformidad y la estabilidad los escribimos
nosotros, y un motor puede acabar sabiendo dibujar solo lo que escribimos; esto mide lo que hace con los demás.

El corpus (unos 1.100 PDFs, Apache 2.0, en su mayoría de informes de fallos: es duro) se baja de un commit fijo a
out/reales/pdfjs. Aquí sí hacen de juez otros motores, porque no hay forma de calcular la respuesta: MuPDF, PDFium,
Poppler y PDFKit. Una página se juzga solo si tres de ellos coinciden, y a cada uno de los cuatro, y a los motores hechos
con su código (FAMILIA), se le juzga con los otros tres. Dos dibujos coinciden si, en bloques de 8x8 píxeles, difieren
más de 32 niveles en menos del 1 % de los bloques (el suavizado y las letras corridas un píxel no cuentan) y si, además,
la mayor parte de lo que hay pintado sobre el fondo es lo mismo: en una hoja casi vacía, no dibujar nada también cabe en
ese 1 %.

Además se comparan con detalle (fino.py): las medias de los bloques no ven si falta un renglón ni si las letras son otras.
Solo en las páginas en las que los propios jueces coinciden también en el detalle, y Ghostscript con ellos (TESTIGO).

  - `bien`: como los maduros.             - `error`: no dibuja nada (error al abrir o al dibujar).
  - `mal`: dibuja otra cosa.              - `cierre`/`cuelgue`: muere por una señal o no acaba a tiempo.
  - `blanco`: deja la página en blanco.   - `detalle`: de lejos es la misma, pero no de cerca.

  python3 medir/reales.py {bajar|consenso|detalle|medir|rejuzgar|tabla|web|sospechas} [--lectores ...]

`consenso` dibuja el corpus con los cuatro jueces (unos minutos) y escribe medir/reales_corpus.json, que dice qué páginas
se juzgan y cuáles, con detalle (solo esto último, `detalle`). `sospechas` enseña las páginas en las que muchos motores independientes coinciden entre sí y no con los jueces:
hay que mirarlas a ojo y, si los que fallan son los jueces, apuntarlas en EXCLUIDOS. `rejuzgar` vuelve a juzgar lo ya
dibujado, sin ejecutar ningún lector: para cuando cambia el criterio.
"""
import argparse
import collections
import datetime
import glob
import itertools
import json
import os
import signal
import subprocess
import sys
import tempfile
import threading
import time
from concurrent.futures import ThreadPoolExecutor

MEDIR = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(MEDIR)
sys.path.insert(0, MEDIR)
import arena  # noqa: E402
import fino  # noqa: E402
import numpy as np  # noqa: E402

PDFJS = "https://github.com/mozilla/pdf.js.git"
PDFJS_COMMIT = "fee7cd0a70f98f3b3daed070ea6a3e16596b842d"
DIR = os.path.join(RAIZ, "out", "reales")
CORPUS = os.path.join(DIR, "pdfjs")
BLOQUES = os.path.join(DIR, "bloques")          # lo que dibujó cada lector, reducido
GRISES = os.path.join(DIR, "gris")              # lo que dibujaron los jueces, entero y en gris
JUZGADAS = os.path.join(MEDIR, "reales_corpus.json")
RESULTADOS = os.path.join(MEDIR, "reales.jsonl")
DOCS = os.path.join(RAIZ, "docs")

LADO = 800
LIMITE = 25            # segundos por PDF: casi todos se dibujan en milésimas
A_LA_VEZ = 1           # de uno en uno, como todo (29-12-2026): con varios a la vez no se sabe de quién es un cuelgue
BLOQUE = 8
NIVELES = 32           # un bloque es distinto si algún canal se va más de esto
UMBRAL = 0.01          # y dos páginas, si lo son más de este tanto de sus bloques
TINTA = 0.6            # o si lo que cambia pasa de este tanto de lo pintado sobre el fondo (los jueces entre sí, 0,07)
JUECES = ("mupdf", "pdfium", "poppler", "pdfkit")
# No juzga: reduce los escaneos y las fotos sin suavizar, que es legítimo, y donde por eso no coincide en el detalle no se mira.
TESTIGO = "ghostscript"
SIN_DETALLE = {"perf_images_repeated"}      # miles de iconos de pocos píxeles: solo cambia cómo se suavizan
# Motores hechos con el código de un juez: no se les juzga con él.
FAMILIA = {"sumatrapdf": "mupdf", "sioyek": "mupdf", "quijote": "mupdf", "asscii": "mupdf",
           "cove": "mupdf", "tinta": "mupdf", "legio": "mupdf", "emipdf": "mupdf", "xpdf": "poppler", "onlyoffice": "poppler", **{j: j for j in JUECES}}
# Páginas que no se juzgan, y por qué (con * al final, todas las que empiezan así). Se miraron a ojo las que salen en
# `sospechas`; las demás de esa lista son fallos de verdad.
EXCLUIDOS = {n: por for por, nombres in {
    "75 variantes de la misma página para JBIG2: pesarían como 75 documentos": "bitmap*",
    "grupos knockout: PDFium, Poppler y PDFKit no los hacen, así que el consenso está mal":
        "knockout* perf_transparency_groups",
    "anotaciones sin /AP: inventarse su apariencia es un extra del visor (como en la conformidad)":
        "annotation-highlight-without-appearance annotation-ink-without-appearance annotation-line-without-appearance* "
        "annotation-square-circle-without-appearance annotation-squiggly-without-appearance "
        "annotation-strikeout-without-appearance annotation-underline-without-appearance bug1538111 bug1871353* "
        "annotation-tx issue12504 issue12750 issue14565 issue16021 issue17540 issue17904 issue18768_stateful_spacing issue18768_word_spaces issue22124",
    "gestión de color (CalRGB, CalGray, ICCBased, CMYK sin perfil): cada motor convierte a su manera":
        "calrgb calgray franz_2 freeculture",
    "grosor de las líneas finas: engordarlas o no es una política de dibujo": "bug1743245 issue6127 issue14497",
    "rectángulos de ancho o alto cero: el consenso los pinta casi invisibles, contra ISO 32000-1 10.6.4 (1 px)": "issue4260_reduced",
    "contenido comprimido con /BrotliDecode, que no está en ISO 32000: ningún juez lo conoce y los cuatro la dejan en blanco": "issue22487",
    "páginas diminutas o ruidosas en las que el suavizado ya pasa del umbral":
        "issue5291 cidfont_cmap_overflow text_layer_kerning perf_images_inline perf_images_inline_raw",
    "los jueces se equivocan, o el PDF está roto y cada uno lo arregla a su manera":
        "bug2082236 recursiveCompositGlyf jbig2_file_header issue_cmap12 poppler-90-0-fuzzed",
    "una nota con /F NoZoom: su sitio depende de a qué escala se crea el visor que está": "pr20043",
    "Identity-H con una fuente sin incrustar: el glifo 1 es el que tenga la que se ponga en su lugar": "bug2099432_w*",
}.items() for n in nombres.split()}


def excluido(nombre):
    return any(nombre.startswith(e[:-1]) if e.endswith("*") else nombre == e for e in EXCLUIDOS)


def pdfs():
    return {os.path.basename(f)[:-4]: f for f in sorted(glob.glob(os.path.join(CORPUS, "test", "pdfs", "*.pdf")))}


def bajar(_args=None):
    if os.path.isdir(os.path.join(CORPUS, ".git")):
        hay = subprocess.run(["git", "-C", CORPUS, "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip()
        if hay == PDFJS_COMMIT and pdfs():
            return
    os.makedirs(CORPUS, exist_ok=True)
    git = ["git", "-C", CORPUS]
    for orden in (["init", "-q"], ["config", "remote.origin.url", PDFJS], ["config", "remote.origin.promisor", "true"],
                  ["config", "remote.origin.partialclonefilter", "blob:none"],
                  ["sparse-checkout", "set", "--no-cone", "/test/pdfs/*.pdf"],
                  ["fetch", "-q", "--depth", "1", "--filter=blob:none", "origin", PDFJS_COMMIT],
                  ["checkout", "-q", PDFJS_COMMIT]):
        subprocess.run(git + orden, check=True)
    print("%d PDFs en %s" % (len(pdfs()), os.path.relpath(CORPUS, RAIZ)))


def vigilar(proc, terminado):
    """Mata al lector (y a sus hijos) si pasa del tope de memoria de la arena: cuenta como `cierre`."""
    while not terminado.wait(0.25):
        if arena.huella_grupo(proc.pid) > arena.MEMORIA_GB * 2**30:
            arena.matar_grupo(proc.pid)
            return


def dibujar(lector, ruta, limite=LIMITE):
    """Dibuja la primera página y devuelve (clase provisional, segundos, error, bloques, medidas en píxeles). Los bloques son la imagen
    reducida a la media de cada cuadro de 8x8 píxeles, o None si no dibujó nada. Al final va el dibujo entero, en gris."""
    with tempfile.TemporaryDirectory(prefix="reales_") as tmp:
        cmd = arena.comando(lector, ruta, os.path.join(tmp, "r"), [1])
        if cmd is None:
            return None
        t0 = time.time()
        p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, cwd=tmp, start_new_session=True)
        clase, salida = None, b""
        terminado = threading.Event()
        threading.Thread(target=vigilar, args=(p, terminado), daemon=True).start()
        try:
            salida = p.communicate(timeout=limite + arena.GRACIA)[0]
            if time.time() - t0 > limite:      # al filo: no cuenta, pero queda su tiempo
                clase = "cuelgue"
        except subprocess.TimeoutExpired:
            clase = "cuelgue"
        terminado.set()
        # también los hijos que dejen vivos
        arena.matar_grupo(p.pid)
        if clase:
            salida = salida if p.returncode is not None else p.communicate()[0]
        elif p.returncode < 0:
            clase = "cierre"
        error, px = "", None
        for linea in salida.decode("utf-8", "replace").splitlines():
            try:
                error = error or json.loads(linea).get("error") or ""
            except (ValueError, AttributeError):
                pass
        bloques = gris = None
        ppm = os.path.join(tmp, "r_p1.ppm")
        if clase is None and os.path.exists(ppm):
            try:
                a = arena.leer_ppm(ppm)
                px = a.shape[:2]
                h, w = a.shape[0] // BLOQUE, a.shape[1] // BLOQUE
                if h and w:
                    bloques = a[:h * BLOQUE, :w * BLOQUE].reshape(h, BLOQUE, w, BLOQUE, 3).mean((1, 3)).round().astype(np.uint8)
                    gris = fino.gris(a)
            except Exception:  # un PPM a medias
                pass
        return clase, round(time.time() - t0, 3), arena.limpiar(error)[:160], bloques, px, gris


def distintos(a, b):
    """Qué parte de los bloques se ve distinta (1 si no miden lo mismo)."""
    if abs(a.shape[0] - b.shape[0]) > 1 or abs(a.shape[1] - b.shape[1]) > 1:
        return 1.0
    h, w = min(a.shape[0], b.shape[0]), min(a.shape[1], b.shape[1])
    return float((np.abs(a[:h, :w].astype(int) - b[:h, :w]).max(2) > NIVELES).mean())


def tinta(a, b):
    """Qué parte de lo pintado sobre el fondo de `b` es distinta (0, lo mismo; 1, nada en común o uno de los dos vacío), con
    los bloques suavizados de 3 en 3 para que no cuente una letra corrida."""
    h, w = min(a.shape[0], b.shape[0]), min(a.shape[1], b.shape[1])
    colores, veces = np.unique(b.reshape(-1, 3).astype(int) @ (65536, 256, 1), return_counts=True)
    fondo = int(colores[veces.argmax()])
    fondo = np.array((fondo >> 16, fondo >> 8 & 255, fondo & 255))

    def suave(x):
        p = np.pad(x[:h, :w] - fondo, ((1, 1), (1, 1), (0, 0)), "edge")
        return sum(p[i:i + h, j:j + w] for i in range(3) for j in range(3))

    a, b = suave(a), suave(b)
    todo = max(np.abs(a).sum(), np.abs(b).sum())
    return float(np.abs(a - b).sum() / todo) if todo else 0.0


def liso(b):
    return int(np.ptp(b.astype(int), axis=(0, 1)).max()) <= 2


def coinciden(a, b):
    return distintos(a, b) <= UMBRAL and tinta(a, b) <= TINTA


def pasar(lector, nombres):
    """Dibuja esos PDFs con el lector: {nombre: (clase, s, error, bloques, medidas, gris)}, y guarda los bloques."""
    arena.LADO = LADO
    rutas = pdfs()
    if arena.comando(lector, "x.pdf", "x", [1]) is None:
        return None
    with ThreadPoolExecutor(A_LA_VEZ) as ex:
        res = dict(zip(nombres, ex.map(lambda n: dibujar(lector, rutas[n]), nombres)))
    os.makedirs(BLOQUES, exist_ok=True)
    np.savez_compressed(os.path.join(BLOQUES, lector + ".npz"),
                        **{n: r[3] for n, r in res.items() if r[3] is not None})
    return res


def cargar_bloques(lector):
    ruta = os.path.join(BLOQUES, lector + ".npz")
    return dict(np.load(ruta)) if os.path.exists(ruta) else {}


def trio(jueces, nombre, sin=None):
    """Tres jueces (sin contar `sin`) que coincidan de dos en dos en esa página, o None."""
    hechos = jueces.setdefault("trios", {})
    if (nombre, sin) not in hechos:
        hay = [j for j in JUECES if j != sin and nombre in jueces[j]]
        hechos[nombre, sin] = next((c for c in itertools.combinations(hay, 3) if all(
            coinciden(jueces[a][nombre], jueces[b][nombre]) for a, b in itertools.combinations(c, 2))), None)
    return hechos[nombre, sin]


def consenso(args):
    bajar()
    todos = [n for n in pdfs() if not excluido(n)]
    medidas = {}
    for j in JUECES:
        t0 = time.time()
        res = pasar(j, todos)
        medidas[j] = {n: r[4] for n, r in res.items()}
        print("%-10s %d de %d en %.0f s" % (j, sum(r[3] is not None for r in res.values()), len(todos), time.time() - t0))
    jueces = {j: cargar_bloques(j) for j in JUECES}
    paginas = {n: {"jueces": list(c), "px": list(medidas[c[0]][n])} for n in todos if (c := trio(jueces, n))}
    with open(JUZGADAS, "w") as f:
        json.dump({"_": "Lo escribe reales.py consenso: no editar a mano.", "corpus": PDFJS, "commit": PDFJS_COMMIT,
                   "total": len(todos), "paginas": paginas}, f, indent=0, sort_keys=True)
        f.write("\n")
    print("%d páginas juzgables de %d" % (len(paginas), len(todos)))
    detalle(args)


def en_detalle(bloques, gris, nombre, jueces, grises):
    """Si ese dibujo se parece también en el detalle a alguno de los jueces con los que coincide; None si no coincide con ninguno."""
    con = [j for j in jueces if nombre in jueces[j] and nombre in grises[j] and coinciden(bloques, jueces[j][nombre])]
    return any(fino.se_parecen(gris, grises[j][nombre]) for j in con) if con else None


def con_detalle(nombres, jueces, grises, testigo):
    """Las páginas que se miran con detalle: las que cada juez dibuja, también de cerca, como otro de los que coinciden con él. Si
    los maduros no se ponen de acuerdo es que ahí caben varias maneras legítimas. Y lo mismo TESTIGO: `testigo`, {nombre: (bloques, gris)}."""
    def vale(n):
        for j in jueces:
            otros = {k: v for k, v in jueces.items() if k != j}
            if n in jueces[j] and en_detalle(jueces[j][n], grises[j][n], n, otros, grises) is False:
                return False
        return n not in SIN_DETALLE and not (n in testigo and en_detalle(*testigo[n], n, jueces, grises) is False)
    with ThreadPoolExecutor(6) as ex:       # son cuentas: aquí no se mide a nadie
        return [n for n, v in zip(nombres, ex.map(vale, nombres)) if v]


def detalle(_args):
    """Dibuja las páginas juzgadas con los jueces (los que falten en GRISES) y con TESTIGO, y apunta cuáles se miran con detalle."""
    with open(JUZGADAS) as f:
        corpus = json.load(f)
    nombres, rutas, arena.LADO = sorted(corpus["paginas"]), pdfs(), LADO
    os.makedirs(GRISES, exist_ok=True)
    for j in JUECES:
        ruta = os.path.join(GRISES, j + ".npz")
        if not os.path.exists(ruta):
            g = {n: dibujar(j, rutas[n])[5] for n in nombres}
            np.savez_compressed(ruta, **{n: x for n, x in g.items() if x is not None})
    suyo = {n: (r[3], r[5]) for n in nombres if (r := dibujar(TESTIGO, rutas[n]))[5] is not None}
    si = set(con_detalle(nombres, {j: cargar_bloques(j) for j in JUECES}, cargar_grises(GRISES), suyo))
    for n, p in corpus["paginas"].items():
        p["detalle"] = n in si
    with open(JUZGADAS, "w") as f:
        json.dump(corpus, f, indent=0, sort_keys=True)
        f.write("\n")
    print("%d de %d páginas, con detalle" % (len(si), len(nombres)))


def cargar_grises(carpeta):
    return {j: dict(np.load(os.path.join(carpeta, j + ".npz"))) for j in JUECES}


def juzgar(lector, nombre, clase, bloques, jueces, gris=None, detalle=None):
    """La clase final, o None si para este lector no hay tres jueces de otra familia que coincidan. `detalle`, los grises de los
    jueces si esa página se mira de cerca."""
    c = trio(jueces, nombre, FAMILIA.get(lector))
    if c is None:
        return None
    if clase:
        return clase
    if bloques is None:
        return "error"
    if any(coinciden(bloques, jueces[j][nombre]) for j in c):
        return "detalle" if detalle and en_detalle(bloques, gris, nombre, {j: jueces[j] for j in c}, detalle) is False else "bien"
    return "blanco" if liso(bloques) and not liso(jueces[c[0]][nombre]) else "mal"


def cargar():
    if not os.path.exists(RESULTADOS):
        return {}
    with open(RESULTADOS) as f:
        regs = [json.loads(l) for l in f if l.strip()]
    return {r["lector"]: r for r in sorted(regs, key=lambda r: r["fecha"])}


def medir(args):
    if not os.path.exists(JUZGADAS) or not all(os.path.exists(os.path.join(d, j + ".npz")) for d in (BLOQUES, GRISES) for j in JUECES):
        consenso(args)
    with open(JUZGADAS) as f:
        corpus = json.load(f)["paginas"]
    paginas = sorted(corpus)
    jueces, grises = {j: cargar_bloques(j) for j in JUECES}, cargar_grises(GRISES)
    for l in args.lectores:
        t0 = time.time()
        ctx = arena.contexto(arena.comando(l, "", "x", [1]))
        # los jueces ya están dibujados en `consenso`, pero hacen falta sus tiempos y errores: se repiten
        guardados = cargar_bloques(l) if l in JUECES else None
        res = pasar(l, paginas)
        if guardados is not None:  # que no se queden solo con las juzgadas
            np.savez_compressed(os.path.join(BLOQUES, l + ".npz"), **guardados)
        if res is None:
            print("%-16s no disponible" % l, file=sys.stderr)
            continue
        cuenta, fallos, ts = collections.Counter(), {}, []
        for n in paginas:
            clase, s, error, bloques, _, gris = res[n]
            c = juzgar(l, n, clase, bloques, jueces, gris, corpus[n]["detalle"] and grises)
            if c is None:
                continue
            cuenta[c] += 1
            if clase is None and bloques is not None:
                ts.append(s)
            if c != "bien":
                fallos[n] = [c, error] if error else [c]
        reg = {"fecha": datetime.datetime.now().isoformat(timespec="seconds"), "maquina": arena.maquina(), "lector": l,
               "corpus": PDFJS_COMMIT[:12], "lado": LADO, "juzgadas": sum(cuenta.values()), "cuenta": dict(cuenta),
               "mediana_s": sorted(ts)[len(ts) // 2] if ts else None, "fallos": fallos, **ctx}
        datos = cargar()
        datos[l] = reg
        with open(RESULTADOS, "w") as f:
            for k in sorted(datos):
                f.write(json.dumps(datos[k], ensure_ascii=False) + "\n")
        print("%-16s %5.1f %%  %s  (%.0f s)" % (l, 100 * cuenta["bien"] / max(1, reg["juzgadas"]), dict(cuenta),
                                                time.time() - t0), flush=True)


def rejuzgar(_args):
    """Vuelve a decidir qué se juzga y las clases de todos los lectores con los dibujos ya guardados. El detalle
    no se vuelve a mirar, porque los dibujos se guardan reducidos: el que caía por eso sigue cayendo, si la página se mira."""
    with open(JUZGADAS) as f:
        corpus = json.load(f)
    jueces = {j: cargar_bloques(j) for j in JUECES}
    corpus["paginas"] = {n: {**p, "jueces": list(c)} for n, p in corpus["paginas"].items()
                         if not excluido(n) and (c := trio(jueces, n))}
    corpus["total"] = sum(not excluido(n) for n in pdfs())
    datos = cargar()
    for l, r in datos.items():
        bloques, cuenta, fallos = cargar_bloques(l), collections.Counter(), {}
        for n in sorted(corpus["paginas"]):
            antes = r["fallos"].get(n, ["bien"])
            c = juzgar(l, n, antes[0] if antes[0] in ("cierre", "cuelgue") else None, bloques.get(n), jueces)
            if c is None:
                continue
            if c == "bien" and antes[0] == "detalle" and corpus["paginas"][n]["detalle"]:
                c = "detalle"
            cuenta[c] += 1
            if c != "bien":
                fallos[n] = [c, *antes[1:]]
        print("%-16s bien %d de %d -> %d de %d" % (l, r["cuenta"].get("bien", 0), r["juzgadas"], cuenta["bien"], sum(cuenta.values())))
        r.update(juzgadas=sum(cuenta.values()), cuenta=dict(cuenta), fallos=fallos)
    with open(JUZGADAS, "w") as f:
        json.dump(corpus, f, indent=0, sort_keys=True)
        f.write("\n")
    with open(RESULTADOS, "w") as f:
        f.writelines(json.dumps(datos[k], ensure_ascii=False) + "\n" for k in sorted(datos))


def sospechas(_args):
    """Páginas en las que los motores independientes que dibujan bien casi todo coinciden entre sí y no con los jueces."""
    datos = cargar()
    libres = {l: cargar_bloques(l) for l, r in datos.items() if l not in FAMILIA
              and r["cuenta"].get("bien", 0) >= 0.7 * r["juzgadas"]}
    votos = []
    for n in sorted({n for l in libres for n in datos[l]["fallos"]}):
        malos = [l for l in libres if datos[l]["fallos"].get(n, [""])[0] == "mal" and n in libres[l]]
        mejor = max(([b for b in malos if coinciden(libres[a][n], libres[b][n])] for a in malos),
                    key=len, default=[])
        if len(mejor) >= 3:
            votos.append((len(mejor), n, mejor))
    for k, n, ls in sorted(votos, reverse=True):
        print("%2d  %-50s %s" % (k, n, " ".join(ls)))


def tabla(_args):
    datos = cargar()
    for l, r in sorted(datos.items(), key=lambda x: -x[1]["cuenta"].get("bien", 0) / max(1, x[1]["juzgadas"])):
        c = r["cuenta"]
        print("%-16s %5.1f %%  %4d de %4d   detalle %3d  mal %3d  blanco %3d  error %3d  cierre %2d  cuelgue %2d" % (
            l, 100 * c.get("bien", 0) / max(1, r["juzgadas"]), c.get("bien", 0), r["juzgadas"],
            *(c.get(k, 0) for k in ("detalle", "mal", "blanco", "error", "cierre", "cuelgue"))))


def web(_args):
    """Vuelca docs/reales.js. El eje suma las páginas de pdf.js y las de los PDFs sorpresa (sorpresa.py): `cuenta` y `juzgadas`
    son las dos juntas, y `pdfjs` y `sorpresa`, cada una por su lado. `fija` es la lista pública de internet.py, que no cuenta:
    está para ver quién la dibuja mejor que lo que no conocía."""
    import internet
    import sorpresa
    datos, ajenos, fijos = cargar(), sorpresa.ultimos(), internet.ultimos()
    if not datos:
        raise SystemExit("no hay resultados: python3 medir/reales.py medir")
    with open(JUZGADAS) as f:
        corpus = json.load(f)
    reg = arena.ultimos()
    ids = [l for l in arena.LECTORES if l in datos]
    for que, tiene in (("sorpresa", ajenos), ("internet", fijos)):
        if faltan := [l for l in ids if l not in tiene]:
            raise SystemExit("faltan resultados: python3 medir/%s.py medir --lectores %s" % (que, " ".join(faltan)))
        if otros := [l for l in ids if datos[l].get("binario") != tiene[l].get("binario")]:
            raise SystemExit("PDFs reales y %s.py, medidos con programas distintos: %s" % (que, " ".join(otros)))

    def suma(l):
        a, b, c = datos[l], ajenos[l], fijos[l]
        return {"juzgadas": a["juzgadas"] + b["juzgadas"],
                "cuenta": dict(collections.Counter(a["cuenta"]) + collections.Counter(b["cuenta"])),
                "pdfjs": [a["cuenta"].get("bien", 0), a["juzgadas"]], "sorpresa": [b["cuenta"].get("bien", 0), b["juzgadas"]],
                "fija": [c["cuenta"].get("bien", 0), c["juzgadas"]], "semilla": b["semilla"],
                "mediana_s": a["mediana_s"], "fallos": {n: f[0] for n, f in a["fallos"].items()}, "fallos_internet": b["fallos"]}

    resultados = {l: suma(l) for l in ids}
    sorpresa.publicar({r["semilla"] for r in resultados.values()})
    # las de quien no es juez ni familia de uno, en el sorteo más repetido
    n_sorpresa = collections.Counter(r["sorpresa"][1] for l, r in resultados.items() if l not in FAMILIA).most_common(1)[0][0]
    salida = {"generado": max(r["fecha"] for d in (datos, ajenos) for r in d.values())[:10], "maquina": arena.maquina(),
              "corpus": "https://github.com/mozilla/pdf.js/tree/%s/test/pdfs" % PDFJS_COMMIT,
              "fichero": "https://github.com/mozilla/pdf.js/blob/%s/test/pdfs/" % PDFJS_COMMIT,
              "limite": LIMITE, "total": corpus["total"], "juzgadas": len(corpus["paginas"]) + n_sorpresa,
              "pdfjs": len(corpus["paginas"]), "sorpresa": n_sorpresa, "documentos": sorpresa.ZIPS * internet.POR_ZIP,
              "lista": internet.URL_LISTA, "listas": arena.REPO + "/tree/main/medir/sorpresas", "jueces": list(JUECES),
              "lectores": [{"id": l, "nombre": arena.nombre_motor(reg, l) or l, "nota": arena.LECTORES.get(l),
                            "autor": arena.AUTORES.get(l), "emoji": arena.EMOJI.get(l)} for l in ids],
              "resultados": resultados}
    with open(os.path.join(DOCS, "reales.js"), "w") as f:
        f.write("// Generado por medir/reales.py web: no editar a mano.\nwindow.ARENA_REALES = ")
        json.dump(salida, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")
    print("docs/reales.js: %d lectores, %d páginas de pdf.js y %d de PDFs sorpresa" % (len(ids), len(corpus["paginas"]), n_sorpresa))


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="orden", required=True)
    for nombre, fn in (("bajar", bajar), ("consenso", consenso), ("detalle", detalle), ("tabla", tabla), ("web", web), ("sospechas", sospechas),
                       ("rejuzgar", rejuzgar)):
        sub.add_parser(nombre).set_defaults(fn=fn)
    m = sub.add_parser("medir")
    m.add_argument("--lectores", nargs="+", default=[l for l in arena.LECTORES if l not in arena.SIN_MEDIR])
    m.set_defaults(fn=medir)
    args = ap.parse_args()
    args.fn(args)


if __name__ == "__main__":
    main()
