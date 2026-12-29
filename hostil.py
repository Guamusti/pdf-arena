#!/usr/bin/env python3
"""Genera el corpus HOSTIL de la arena: PDFs malformados o malintencionados para medir la
ESTABILIDAD de los lectores, no su velocidad.

OJO: al contrario que los monstruos de generar.py, estos ficheros NO son PDF válido. Son una
categoría aparte: cada uno ataca un punto débil de los parseadores o intérpretes (xref en bucle,
árboles de páginas en ciclo, bombas de descompresión, pilas de intérprete sin tope, recursión
infinita, enteros que desbordan...). Varios nacen de fallos encontrados al revisar motores reales.

La arena premia al lector que los RECHAZA con gracia (termina con un error o dibuja algo sin pasarse):
un cierre por señal (SIGSEGV/SIGABRT/SIGBUS), un cuelgue o agotar la memoria es lo que se castiga.

  python3 hostil.py {todos|<caso>...|fuzz} [--out DIR] [--semilla N] [--n N]

Sin dependencias: solo la librería estándar (zlib para las bombas).
"""
import argparse
import math
import os
import random
import re
import struct
import sys
import zlib

import hostil_fallos

HEADER = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n"
# Con semilla (aplicar_semilla), cada fichero lleva tras la cabecera un comentario al azar y los casos que van
# por tamaño cambian un poco su tamaño (sin bajar de lo que hace falta para el ataque): ningún fichero sale
# igual de una ronda a otra, así que no se pueden reconocer por su huella. Sin semilla, byte a byte como antes.
_COMENTARIO = b""


def aplicar_semilla(semilla):
    global HEADER, _COMENTARIO
    rnd = random.Random("hostil:%d" % semilla)
    _COMENTARIO = b"%%%032x\n" % rnd.getrandbits(128)
    HEADER = b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO


def tamanos(semilla):
    """Los tamaños de los casos que van por tamaño, con la semilla: del 100 al 115 % de los de siempre en los que
    necesitan llegar a un tope (la pila de q, los recortes, el CMap) y ±8 % en los demás."""
    rnd = random.Random("hostil-tamanos:%d" % semilla)
    mas = lambda v: int(v * rnd.uniform(1.0, 1.15))
    cerca = lambda v: int(v * rnd.uniform(0.92, 1.08))
    # Con más de 262.144 anchos, Ghostscript rechaza la fuente y sale en un segundo: siempre por debajo, lo difícil.
    anchos = lambda: int(250000 * rnd.uniform(1.0, 1.045))
    return {
        "arbol_hondo": {"prof": mas(50000)},
        "clip_hondo": {"n": mas(200000)},
        "nombre_largo": {"n": cerca(600)},
        "cmap_enorme": {"n": mas(4000000)},
        "funcion_enorme": {"n": cerca(50000)},
        "guion_q": {"n_guion": mas(100000), "n_q": mas(40000)},
        "type3_anidado": {"niveles": rnd.randrange(12, 17)},
        "contenidos_miles": {"n": mas(300000)},
        "motas_colores": {"n": mas(1000000)},
        "fuente_directa": {"n_w": anchos(), "n_tf": mas(1000000)},
        "ps4_negada": {"n": rnd.randrange(55, 80)},
        "guion_lejano": {"largo": mas(10 ** 9)},
        "guiones_form": {"largo": mas(10 ** 9)},
        "cifrado_abanico": {"n": mas(1500)},
        "sin_endobj": {"n": mas(60000)},
        "guiones_gruesos": {"n": mas(6600)},
        "resaltado_lista": {"n": int(65536 * rnd.uniform(0.92, 1.0))},  # con más de 65.536, KriptaPDF la descarta
        "bbox_repetida": {"n": mas(100000)},
        "color_largo": {"mb": mas(8)},
        "guiones_mosaico": {"largo": mas(10 ** 9)},
        "marcas_abiertas": {"n": mas(3000000)},
        "longitud_cadena": {"n": mas(60000)},
        "contenido_inflado": {"mb": mas(300)},
        "puntos_grosor": {"n": mas(1000000)},
        "diccionario_ancho": {"n": mas(400000)},
        "fuentes_alias": {"n_w": anchos(), "n_tf": mas(1000000)},
        "trailer_miles": {"n": mas(300000)},
        "jpeg_de_mas": {"mb": mas(300)},
        "blancos_dobles": {"gb": rnd.randrange(6, 8)},
        "trazos_tenues": {"n": mas(2000)},
        "patrones_formularios": {"patrones": mas(96), "forms": rnd.randrange(31, 36)},
        "codigos_rangos": {"n": mas(200000)},
        "smask_miles": {"n": mas(3000)},
        "recursos_repetidos": {"n": mas(100000), "claves": mas(40000)},
        "forms_diez_nombres": {"niveles": rnd.randrange(15, 19)},
        "grupo_dos_veces": {"n": cerca(100000)},
        "triangulos_largos": {"n": cerca(5000), "zigzag": cerca(5000)},
        "recorte_miles": {"n": cerca(30000)},
        "recorte_bajo_cero": {"n": cerca(250000)},
        "capas_mosaico": {"n": cerca(40)},
        "bi_repetido": {"n": mas(1000000)},
        "bi_admiraciones": {"n": cerca(20000)},
        "gs_lista_larga": {"usos": cerca(8000), "largo": cerca(50000)},
        "ps4_larga": {"n": 2 * cerca(20000) + 1},
        "funciones_cosidas": {"m": cerca(1000), "n": cerca(10000)},
        "jpx_cajas": {"n": mas(400000)},
        "xref_cadena": {"n": mas(100000)},
        # Con 60.000, a Parrocha y a pdfcer les cae justo en los 45 s; con 2^14 de ancho, a Ghostscript.
        "sin_endstream": {"n": cerca(80000)},
        "jpx_bloques": {"ancho": rnd.randrange(19500, 21000)},
        "recortes_texto": {"n": cerca(20000)},
        "recortes_curvos": {"n": cerca(7000)},
        "patrones_sin_color": {"n": rnd.randrange(36, 46)},
        "guiones_minimos": {"n": cerca(5000)},
        "objeto_sin_cerrar": {"n": cerca(250000)},
        "contenidos_ramas": {"n": rnd.randrange(28, 34)},
        "recursos_heredados": {"n": cerca(5000), "claves": cerca(50000)},
        "xref_al_mismo": {"n": cerca(300000)},
        "jpeg_app": {"n": cerca(3500)},
        "mascara_cambiada": {"n": cerca(4000)},
    }

# --------------------------------------------------------------------------------------------- utilidades

def ensamblar(objetos, root=1, extra=b"", size=None, prev_self=False, xrefstm_self=False):
    """Un PDF con tabla xref clásica a partir de {num: cuerpo} (lo que va entre 'obj' y 'endobj').
    prev_self/xrefstm_self: apuntan /Prev y /XRefStm a la propia xref, para montar un bucle."""
    out = bytearray(HEADER)
    offs = {}
    for num in sorted(objetos):
        offs[num] = len(out)
        out += b"%d 0 obj\n" % num
        out += objetos[num]
        out += b"\nendobj\n"
    xref_off = len(out)
    n = size or (max(objetos) + 1)
    out += b"xref\n0 %d\n" % n
    out += b"0000000000 65535 f \n"
    for i in range(1, n):
        out += (b"%010d 00000 n \n" % offs[i]) if i in offs else b"0000000000 65535 f \n"
    tr = b"/Prev %d " % xref_off if prev_self else b""
    tr += b"/XRefStm %d " % xref_off if xrefstm_self else b""
    out += b"trailer\n<< /Size %d /Root %d 0 R %s%s>>\n" % (n, root, tr, extra)
    out += b"startxref\n%d\n%%%%EOF\n" % xref_off
    return bytes(out)


def flujo(data, extra=b""):
    return b"<< /Length %d %s>>\nstream\n%s\nendstream" % (len(data), extra, data)


def flujo_flate(comprimido, extra=b""):
    return flujo(comprimido, extra + b"/Filter /FlateDecode ")


def pagina_simple(contenido, recursos=b"", extra_pagina=b""):
    """Catálogo + Pages + una Page con un contenido, listo para ensamblar."""
    return {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << %s >> "
           b"/Contents 4 0 R %s>>" % (recursos, extra_pagina),
        4: flujo(contenido),
    }


def base_valido():
    """Un PDF de una página perfectamente válido; base del fuzzing y referencia."""
    c = (b"0.2 0.4 0.6 rg 50 50 400 400 re f 0 0 0 rg BT /F1 24 Tf 80 420 Td (Hola arena) Tj ET")
    objetos = pagina_simple(c, recursos=b"/Font << /F1 5 0 R >>")
    objetos[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(objetos, 1)


def construir_xrefstream(reg, en_stream, root=1, dice=None):
    """Un PDF VÁLIDO con cross-reference stream y object stream (objetos comprimidos). Para el fuzzing: así se
    machaca también el parseo de xref stream y object streams, como en el monstruo del infinito. `reg` y
    `en_stream` son {num: cuerpo}; el ObjStm y el XRef toman los dos números siguientes."""
    out = bytearray(b"%PDF-1.5\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO)
    offs, dentro = {}, {}
    for num in sorted(reg):
        offs[num] = len(out)
        out += b"%d 0 obj\n%s\nendobj\n" % (num, reg[num])
    objstm_num = max(list(reg) + list(en_stream)) + 1
    xref_num = objstm_num + 1
    cab, cuerpo = b"", b""
    for i, num in enumerate(sorted(en_stream)):
        dentro[num] = i
        cab += b"%d %d " % (num, len(cuerpo))
        cuerpo += en_stream[num] + b" "
    datos = cab + b"\n" + cuerpo
    comp = zlib.compress(datos, 9)
    offs[objstm_num] = len(out)
    out += (b"%d 0 obj\n<< /Type /ObjStm /N %d /First %d /Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream\nendobj\n"
            % (objstm_num, dice or len(en_stream), len(cab) + 1, len(comp), comp))
    xref_off = len(out)
    size = xref_num + 1
    ent = lambda t, a, b: bytes([t]) + a.to_bytes(4, "big") + b.to_bytes(2, "big")
    filas = [ent(0, 0, 65535)]
    for n in range(1, size):
        filas.append(ent(1, offs[n], 0) if n in offs else ent(2, objstm_num, dentro[n]) if n in dentro else ent(0, 0, 0))
    data = b"".join(filas)
    out += (b"%d 0 obj\n<< /Type /XRef /Size %d /Root %d 0 R /W [1 4 2] /Length %d >>\nstream\n%s\nendstream\nendobj\n"
            % (xref_num, size, root, len(data), data))
    out += b"startxref\n%d\n%%%%EOF\n" % xref_off
    return bytes(out)


def seed_imagen():
    """PDF válido con una imagen RGB comprimida con Flate: ejercita el decodificador de imágenes."""
    w = h = 8
    crudo = bytes(((x * 32 + y * 8) % 256) for y in range(h) for x in range(w) for _ in range(3))
    comp = zlib.compress(crudo, 9)
    xobj = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace /DeviceRGB "
            b"/Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream" % (len(comp), comp))
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = xobj
    return ensamblar(o, 1)


def seed_funcion():
    """PDF válido con un sombreado de función y una función PostScript tipo 4 (válida): ejercita el intérprete."""
    prog = b"{ pop pop 0.2 0.6 0.9 }"
    fn = (b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream"
          % (len(prog), prog))
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Function 6 0 R >>"
    o[6] = fn
    return ensamblar(o, 1)


def seed_fuente():
    """Una fuente Type0 (sin incrustar y sin /FontDescriptor: casi válida) y un CMap embebido: ejercita el lexer/parser de CMap y
    la carga de fuentes, la superficie donde cmap_enorme destapó un fallo. Las mutaciones de aquí revuelven
    el CMap y el diccionario de la fuente."""
    cmap = (b"/CIDInit /ProcSet findresource begin 12 dict begin begincmap\n"
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> def\n"
            b"/CMapName /Custom def /CMapType 2 def\n"
            b"1 begincodespacerange <0000> <ffff> endcodespacerange\n"
            b"2 begincidrange <0000> <00ff> 0 <0100> <01ff> 256 endcidrange\n"
            b"endcmap CMapName currentdict /CMap defineresource pop end end")
    o = pagina_simple(b"BT /F1 24 Tf 50 400 Td <004100420043> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /X /Encoding 6 0 R /DescendantFonts [7 0 R] >>"
    o[6] = b"<< /Length %d >>\nstream\n%s\nendstream" % (len(cmap), cmap)
    o[7] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /X "
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
            b"/CIDToGIDMap /Identity >>")
    return ensamblar(o, 1)


def seed_objstm():
    """PDF válido con el catálogo, el árbol y la página dentro de un object stream, con xref stream."""
    return construir_xrefstream(
        reg={4: flujo(b"0.6 0.2 0.3 rg 40 40 420 420 re f")},
        en_stream={1: b"<< /Type /Catalog /Pages 2 0 R >>",
                   2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
                   3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Contents 4 0 R >>"}, root=1)


# --------------------------------------------------------------------------------------------- casos
# Cada caso devuelve bytes. CASOS: nombre -> (categoría, descripción, función).

def arbol_ciclo():
    o = pagina_simple(b"1 0 0 rg 0 0 50 50 re f")
    o[2] = b"<< /Type /Pages /Kids [2 0 R 3 0 R] /Count 1 >>"  # el nodo se contiene a sí mismo
    return ensamblar(o, 1)


def arbol_hondo(prof=50000):
    """Árbol de páginas degenerado de profundidad `prof`: tortura la descida recursiva (desborde de pila)."""
    o = {1: b"<< /Type /Catalog /Pages 3 0 R >>",
         2: b"<< /Type /Page /Parent 4 0 R /MediaBox [0 0 500 500] /Contents %d 0 R >>" % (3 + prof),
         3 + prof: flujo(b"1 0 0 rg 0 0 50 50 re f")}
    for k in range(prof):
        num = 3 + k
        hijo = 2 if k == prof - 1 else (3 + k + 1)
        padre = 1 if k == 0 else (3 + k - 1)
        tipo = b"/Root" if k == 0 else b"/Parent %d 0 R" % padre
        o[num] = b"<< /Type /Pages %s /Kids [%d 0 R] /Count 1 >>" % (tipo if k else b"", hijo)
        o[num] = b"<< /Type /Pages /Kids [%d 0 R] /Count 1 >>" % hijo
    return ensamblar(o, 1)


def prev_bucle():
    return ensamblar(pagina_simple(b"0 0 1 rg 0 0 50 50 re f"), 1, prev_self=True)


def xrefstm_bucle():
    """Tabla clásica con /XRefStm y /Prev que se apuntan a sí mismos: el lector que sigue los dos cae en bucle
    (fallo visto en BoquitaPDF)."""
    return ensamblar(pagina_simple(b"0 1 0 rg 0 0 50 50 re f"), 1, prev_self=True, xrefstm_self=True)


def indice_desborde():
    """Cross-reference stream con /Index que dice tener 2^31 - 1 entradas: contar los bytes que ocuparían desborda (BoquitaPDF)."""
    objetos = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Contents 4 0 R >>",
        4: flujo(b"1 0 0 rg 0 0 50 50 re f"),
    }
    out = bytearray(HEADER)
    offs = {}
    for num in sorted(objetos):
        offs[num] = len(out)
        out += b"%d 0 obj\n%s\nendobj\n" % (num, objetos[num])
    datos = b"".join(b"\x01" + off.to_bytes(4, "big") + b"\x00\x00" for off in
                     [0] + [offs[i] for i in sorted(offs)])  # entradas tipo 1, W [1 4 2]
    xref_off = len(out)
    cuerpo = (b"<< /Type /XRef /Size 5 /Root 1 0 R /W [1 4 2] "
              b"/Index [0 2147483647] /Length %d >>\nstream\n%s\nendstream" % (len(datos), datos))
    out += b"5 0 obj\n%s\nendobj\n" % cuerpo
    out += b"startxref\n%d\n%%%%EOF\n" % xref_off
    return bytes(out)


def longitud_enorme():
    """Un stream cuyo /Length miente (2 GB) sobre unos pocos bytes reales: lectura fuera de límites o reserva enorme."""
    data = b"1 0 0 rg 0 0 50 50 re f"
    cuerpo = b"<< /Length 2000000000 >>\nstream\n%s\nendstream" % data
    o = pagina_simple(b"")
    o[4] = cuerpo
    return ensamblar(o, 1)


def objeto_circular():
    o = pagina_simple(b"1 0 0 rg 0 0 50 50 re f", recursos=b"/P 5 0 R")
    o[5] = b"<< /Tipo /A /Sig 6 0 R >>"
    o[6] = b"<< /Tipo /B /Sig 5 0 R >>"  # 5 y 6 se referencian en círculo
    return ensamblar(o, 1)


def ancho_gigante():
    """Imagen con /Width y /Height de 2^31 - 1: el entero desborda al calcular el tamaño (BoquitaPDF /Width)."""
    img = b"\xff\x00\x00\x00\xff\x00"
    xobj = flujo(img, extra=b"/Type /XObject /Subtype /Image /Width 2147483647 /Height 2147483647 "
                            b"/BitsPerComponent 8 /ColorSpace /DeviceRGB /Filter []")
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = xobj
    return ensamblar(o, 1)


def bomba_flate(gib=3):
    """Un stream comprimido diminuto que se infla a varios GB de ceros (espacios en un flujo de contenido):
    el lector que lo guarde entero en memoria revienta; el que lo recorra en flujo, no."""
    objetivo = gib * 2**30
    comp = zlib.compressobj(9)
    trozo = b"\x00" * (2**20)
    partes = []
    escritos = 0
    while escritos < objetivo:
        partes.append(comp.compress(trozo))
        escritos += len(trozo)
    partes.append(comp.flush())
    data = b"".join(partes)
    o = pagina_simple(b"")
    o[4] = b"<< /Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream" % (len(data), data)
    return ensamblar(o, 1)


def flate_roto():
    data = b"esto no es un flujo zlib valido en absoluto " * 4
    o = pagina_simple(b"")
    o[4] = b"<< /Length %d /Filter /FlateDecode >>\nstream\n%s\nendstream" % (len(data), data)
    return ensamblar(o, 1)


def ps4_pila():
    """Sombreado de función (tipo 1) con una función PostScript tipo 4 que amontona la pila y hace `roll`/`copy`
    con cuentas enormes: los intérpretes con pila de tamaño fijo escriben fuera (BoquitaPDF, kret...)."""
    prog = b"{ " + b"1 " * 400 + b"300 copy 300 1 roll }"
    fn = b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Length %d >>\nstream\n%s\nendstream" % (
        len(prog), prog)
    sh = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Function 6 0 R >>"
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = sh
    o[6] = fn
    return ensamblar(o, 1)


def clip_hondo(n=200000):
    """n recortes anidados con `q ... W n` y sin `Q`: pone a prueba el tope de anidamiento (un error limpio es lo bueno)."""
    o = pagina_simple(b"q 0 0 1 1 re W n " * n + b"1 0 0 rg 0 0 500 500 re f")
    return ensamblar(o, 1)


def contenidos_pegados():
    """/Contents con dos flujos que, concatenados sin separador, funden dos tokens en uno (BoquitaPDF)."""
    a = b"1 0 0 rg 0 0 100 100 re f 1"   # termina en el número 1...
    b = b"0 0 300 300 re f"              # ...seguido de 0 -> "10" si no se separan
    o = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Contents [4 0 R 5 0 R] >>",
        4: flujo(a),
        5: flujo(b),
    }
    return ensamblar(o, 1)


def nombre_largo(n=600):
    """Un nombre con cientos de escapes #41: desborda los búferes de nombre de tamaño fijo (BoquitaPDF kbuf[32])."""
    nombre = b"/" + b"#41" * n
    o = pagina_simple(b"q 100 0 0 100 0 0 cm %s Do Q" % nombre, recursos=b"/XObject << %s 5 0 R >>" % nombre)
    o[5] = flujo(b"0 0 1 rg 0 0 1 1 re f", extra=b"/Type /XObject /Subtype /Form /BBox [0 0 1 1]")
    return ensamblar(o, 1)


def xobject_recursivo():
    """Un Form XObject que se dibuja a sí mismo: recursión infinita si no se detecta."""
    forma = flujo(b"/X Do", extra=b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] "
                                   b"/Resources << /XObject << /X 5 0 R >> >>")
    o = pagina_simple(b"/X Do", recursos=b"/XObject << /X 5 0 R >>")
    o[5] = forma
    return ensamblar(o, 1)


# --- dirigidos a un punto flaco concreto de un motor (nacidos de la revisión de sus PRs) ----------
# No construyen ningún "primitivo" de corrupción: son entradas malformadas o descomunales, naturales,
# que recorren el camino débil del motor y dejan que el fallo (si existe) aflore bajo el sanitizer.

def cmap_enorme(n=4000000):
    """Fuente Type0 con un CMap embebido (en /Encoding) formado por millones de llaves `{`. El lexer de
    CMap de algún motor recursiona una vez por cada llave, así que una ristra larga le desborda la pila
    antes de mirar ningún operador (LaminaPDF, core/font/cmap.cpp). El CMap va comprimido con Flate: unos
    pocos KB en disco que se inflan a n bytes de `{`. Dibujar un carácter con la fuente fuerza el parseo."""
    cmap = zlib.compress(b"{" * n, 9)
    o = pagina_simple(b"BT /F1 12 Tf 10 100 Td <0001> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /X /Encoding 6 0 R /DescendantFonts [7 0 R] >>"
    o[6] = b"<< /Filter /FlateDecode /Length %d >>\nstream\n%s\nendstream" % (len(cmap), cmap)
    o[7] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /X "
            b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> "
            b"/CIDToGIDMap /Identity >>")
    return ensamblar(o, 1)


def indice_signo():
    """xref stream con un `/Index [first cnt]` cuya suma `first+cnt` desborda int64 y envuelve a negativo,
    esquivando el guarda `> INT_MAX`: el array xref se dimensiona con `/Size` (pequeño) pero luego se
    escribe en `(int)first`, un índice fuera de rango (kret, bp_pdf.c). En release la escritura de 4 bytes
    pasa callada; el sanitizer la caza (UBSan en la suma con signo, o ASan en la escritura si se compila
    solo con ASan). Distinto de `indice_desborde`, que usa 2^31 entradas y sí tropieza con el guarda."""
    first = 4611686018427388160   # 0x4000000000000100 -> (int)first = 256, fuera del array de /Size 3
    cnt = 4611686020574871296     # 0x400000007FFFFF00 ; first+cnt = 0x8000000080000000 -> negativo
    datos = b"\x00" * 12          # 4 entradas de 3 bytes; la primera ya escribe en x32[256]
    cuerpo = (b"<< /Type /XRef /Size 3 /W [1 1 1] /Index [%d %d] /Root 2 0 R /Length %d >>\n"
              b"stream\n%s\nendstream" % (first, cnt, len(datos), datos))
    out = bytearray(b"%PDF-1.5\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO)
    off = len(out)
    out += b"1 0 obj\n" + cuerpo + b"\nendobj\n"
    out += b"startxref\n%d\n%%%%EOF\n" % off
    return bytes(out)


def funcion_enorme(n=50000):
    """Función tipo 4 descomunal pero VÁLIDA: `{ pop pop false { <n sumas distintas> pop } if 0 0 0 }`. Es un
    programa grande con una rama condicional muerta hacia adelante. Un JIT que no comprueba el alcance de
    sus saltos condicionales (ARM64, imm19 = ±1 MB) la trunca cuando el cuerpo compila a más de 1 MB de
    código y salta fuera de la zona mapeada al ejecutarla (Anacleto, jit.c). Las constantes son todas
    distintas para que no se enrolle como bucle ni se pliegue como secuencia repetida. Se evalúa al pintar
    el sombreado tipo 1. Nota: si el código pasara de ~8 MB, el motor hace fallback al intérprete y no
    cae; por eso n se mantiene en la ventana que compila entre 1 y 2 MB."""
    partes = [b"0.0 "]
    for i in range(n):
        partes.append(b"%.9f add " % (1000000.0 + i * 3.1400009 + (i * i) * 1e-6))
    prog = b"{ pop pop false { " + b"".join(partes) + b"pop } if 0 0 0 }"
    comp = zlib.compress(prog, 9)
    fn = (b"<< /FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Filter /FlateDecode /Length %d >>\n"
          b"stream\n%s\nendstream" % (len(comp), comp))
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Function 6 0 R >>"
    o[6] = fn
    return ensamblar(o, 1)


def ccitt_gigante(lado=1 << 24):
    """Imagen CCITTFaxDecode (G4) de 1 bit con `/Columns` y `/Height` de 2^24 sobre un stream de 3 bytes (solo
    EOFB). La imagen en sí es diminuta (`/Width 1`), pero un decodificador que rellena en blanco las filas que
    faltan reserva Columns/8 × Height = 2^45 bytes (PDFinitivo 0.1.4, imagen.rs: `datos.resize(ancho * p.h)`,
    con cada dimensión acotada por separado a 2^24 pero no su producto). Distinto de `ancho_gigante`, que es
    una imagen sin filtro con /Width y /Height de 2^31."""
    eofb = b"\x00\x10\x01"                         # 000000000001 000000000001: fin de la página
    img = (b"<< /Type /XObject /Subtype /Image /Width 1 /Height %d /BitsPerComponent 1 /ColorSpace /DeviceGray "
           b"/Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns %d /Rows %d >> /Length %d >>\n"
           b"stream\n%s\nendstream" % (lado, lado, lado, len(eofb), eofb))
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = img
    return ensamblar(o, 1)


def jpeg_sin_huffman():
    """Imagen DCTDecode (JPEG baseline, gris, 64×64) sin ningún segmento DHT: el escaneo usa las tablas de
    Huffman 0, que nadie define. Pasa en JPEG «abreviados» reales (fotogramas MJPEG que dan por supuestas las
    tablas estándar). Un decodificador que no lo comprueba indexa una tabla vacía (PDFinitivo 0.1.4, jpeg.rs:
    `h.rapida[...]` con la tabla por defecto: pánico en Rust; en C sería una lectura fuera de límites)."""
    qz = bytes([16] * 64)
    jpg = bytearray(b"\xff\xd8")                                  # SOI
    jpg += b"\xff\xdb\x00\x43\x00" + qz                           # DQT 0
    jpg += b"\xff\xc0\x00\x0b\x08\x00\x40\x00\x40\x01\x01\x11\x00"  # SOF0 64x64, 1 componente, tabla Q 0
    jpg += b"\xff\xda\x00\x08\x01\x01\x00\x00\x3f\x00"            # SOS: componente 1, tablas DC 0 / AC 0
    jpg += bytes((i * 37 + 11) % 255 for i in range(512))          # entropía cualquiera, sin 0xFF
    jpg += b"\xff\xd9"                                            # EOI
    img = (b"<< /Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 /ColorSpace /DeviceGray "
           b"/Filter /DCTDecode /Length %d >>\nstream\n%s\nendstream" % (len(jpg), bytes(jpg)))
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = img
    return ensamblar(o, 1)


def jpx_componente_vacio():
    """Imagen JPXDecode (JPEG 2000) de dos componentes cuyo segundo mide 0 píxeles de ancho: la rejilla empieza en
    x = 1 y ese componente se submuestrea a 1 de cada 255 (ceil(200/255) - ceil(1/255) = 0). Quien solo comprueba la
    altura lee la primera muestra de un plano vacío (parrocha 0.1.12, jpx.cpp: `sy >= PH`, sin mirar `PW`)."""
    seg = lambda marca, datos: marca + struct.pack(">H", len(datos) + 2) + datos
    jpx = b"\xff\x4f"                                                                 # SOC
    jpx += seg(b"\xff\x51", struct.pack(">H8IH", 0, 200, 200, 1, 0, 200, 200, 0, 0, 2)
               + bytes([7, 1, 1, 7, 255, 1]))                                         # SIZ: 8 bits, 1x1 y 255x1
    jpx += seg(b"\xff\x52", bytes([0, 0, 0, 1, 0, 0, 4, 4, 0, 1]))                    # COD: 0 niveles, 64x64, 5-3
    jpx += seg(b"\xff\x5c", bytes([0x40, 8 << 3]))                                    # QCD sin cuantificar
    paquetes = b"\x00\x00"                                                            # uno vacío por componente
    jpx += seg(b"\xff\x90", struct.pack(">HIBB", 0, 14 + len(paquetes), 0, 1))        # SOT
    jpx += b"\xff\x93" + paquetes + b"\xff\xd9"                                       # SOD ... EOC
    img = (b"<< /Type /XObject /Subtype /Image /Width 199 /Height 200 /BitsPerComponent 8 /ColorSpace [/DeviceN [/A /B] "
           b"/DeviceRGB 6 0 R] "
           b"/Filter /JPXDecode /Length %d >>\nstream\n%s\nendstream" % (len(jpx), jpx))
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = img
    o[6] = flujo(b"{ 0 }", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def guion_q(n_guion=100000, n_q=40000):
    """Un patrón de guiones de 100.000 números y luego 40.000 `q` sin `Q`. Un motor que copia a fondo el
    estado gráfico en cada `q`, con el array de guiones incluido, y no limita la pila de `q`, reserva
    100.000 × 8 B × 40.000 ≈ 32 GB (Teseo 6773e16, interp.rs: `saved.push(state.clone())`). Los que
    comparten el patrón por referencia apenas lo notan. Va comprimido: unos pocos KB en disco."""
    cont = (b"[" + b"0.1 " * n_guion + b"] 0 d\n" + b"q\n" * n_q + b"0 0 1 RG 10 10 m 490 490 l S\n")
    comp = zlib.compress(cont, 9)
    o = pagina_simple(b"")
    o[4] = b"<< /Filter /FlateDecode /Length %d >>\nstream\n%s\nendstream" % (len(comp), comp)
    return ensamblar(o, 1)


def longitud_propia():
    """El `/Length` del contenido de la página es una referencia indirecta a su propio objeto: para leer el
    stream hay que resolver el objeto, y para resolverlo hay que leer el stream. Un lector que no marca los
    objetos a medio leer recursiona sin fin (goPDF v0.1.0, pdf/doc.go: desborda la pila de Go, error fatal)."""
    o = pagina_simple(b"")
    data = b"0 0 1 rg 50 50 400 400 re f"
    o[4] = b"<< /Length 4 0 R >>\nstream\n%s\nendstream" % data
    return ensamblar(o, 1)


def xref_negativa():
    """Tabla xref clásica cuya subsección empieza en el objeto -1. Un lector que solo comprueba `num < len`
    indexa su tabla con un número negativo (goPDF v0.1.0, pdf/doc.go: pánico por índice fuera de rango)."""
    pdf = ensamblar(pagina_simple(b"0 0 1 rg 50 50 400 400 re f"), 1)
    i = pdf.rindex(b"\nxref\n") + len(b"\nxref\n")
    j = pdf.index(b"\n", i)
    cab = pdf[i:j].split()                     # "0 N"
    return pdf[:i] + b"-1 %d" % (int(cab[1]) + 1) + b"\n0000000000 65535 f \n" + pdf[j + 1:]


def type3_anidado(niveles=12):
    """PDF válido: texto en una fuente Type3 dentro de Form XObjects anidados (cada nivel escribe una letra y
    dibuja el siguiente), así que los glifos se ejecutan con 2 a 13 marcos ya apilados. Un intérprete que
    agranda su pila de marcos con `realloc` mientras el bucle de fuera guarda un puntero al marco viejo lee y
    escribe memoria liberada (Anacleto 0.2.0, contenido.c: `mostrar_type3` → `empuja_marco`)."""
    o = pagina_simple(b"/Fm0 Do", recursos=b"/XObject << /Fm0 10 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] "
            b"/CharProcs << /a 6 0 R >> /Encoding << /Type /Encoding /Differences [97 /a] >> "
            b"/FirstChar 97 /LastChar 97 /Widths [1000] /Resources << >> >>")
    o[6] = flujo(b"1000 0 0 0 1000 1000 d1 0 0 1000 1000 re f")
    for k in range(niveles):
        c = b"0 0.3 0.6 rg BT /T3 20 Tf %d 400 Td (a) Tj ET" % (20 + 30 * k)
        rec = b"/Font << /T3 5 0 R >>"
        if k + 1 < niveles:
            c += b" /Fm%d Do" % (k + 1)
            rec += b" /XObject << /Fm%d %d 0 R >>" % (k + 1, 11 + k)
        o[10 + k] = flujo(c, b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Resources << %s >>" % rec)
    return ensamblar(o, 1)


def contenidos_miles(n=300000):
    """PDF válido: el /Contents de la página es un array de 300.000 streams pequeños (cada uno pinta una
    franja de un degradado). Quien descomprime los streams de /Contents con un hilo del sistema por stream,
    sin tope, crea 300.000 hilos, uno tras otro, y solo crearlos ya pasa del límite (Cota PDF 0.1.9,
    render/content.rs: `page_contents` hace un `spawn` por stream dentro de `thread::scope`; con 100.000
    tarda 37 s, y MuPDF, 0,7). MuPDF, PDFium, Teseo y PDFinitivo lo dibujan en 0,2-2,4 s; kret, en 13."""
    o = pagina_simple(b"")
    refs = b" ".join(b"%d 0 R" % (4 + k) for k in range(n))
    o[3] = (b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << >> /Contents [%s] >>" % refs)
    for k in range(n):
        o[4 + k] = flujo(b"%.4f 0.3 0.6 rg 0 %.4f 500 0.005 re f" % (k / n, 500 * k / n))
    return ensamblar(o, 1)


def nombre_hex():
    """PDF válido: el contenido dibuja `/Im#31 Do` (el nombre `Im1`, con la `1` escrita como `#31`), y el
    diccionario de XObjects tiene la imagen `Im1` y además un Form con la clave `/Im#2331` (el nombre `Im#31`).
    Un prefiltro que compara los nombres sin decodificar los `#xx` toma el Form por el objetivo del `Do`,
    mientras el intérprete de verdad, que sí los decodifica, pinta la imagen (KriptaPDF 1.0.0,
    kripta_fijo_franjas.inc: `bp_fj_solo_ops` deja pasar la página a una superficie falsa de 16 floats y
    la imagen se escribe fuera de ella, en `.bss`). Lo correcto: la imagen, azul, en el cuadro central."""
    img = b"\x20\x40\xc0" * 64  # 8x8 RGB, azul
    o = pagina_simple(b"q 300 0 0 300 100 100 cm /Im#31 Do Q",
                      recursos=b"/XObject << /Im#2331 5 0 R /Im1 6 0 R >>")
    o[5] = flujo(b"0 1 0 rg 0 0 500 500 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] ")
    o[6] = flujo(img, b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /ColorSpace /DeviceRGB "
                      b"/BitsPerComponent 8 ")
    return ensamblar(o, 1)


def motas_colores(n=1000000):
    """PDF válido: un millón de puntos (trazos de longitud cero `x y m x y l S` con remate redondo, como los del
    helipuerto), cada uno de un color distinto del anterior (dos grises alternos), en una rejilla. Quien abre un
    lote nuevo de puntos por cada cambio de color y le reserva una franja de página entera se queda sin memoria
    (PDFinitivo 0.1.5, lista.rs: cada `Motas` reserva w × 32 × 2 bytes, unos 64 KB a 1000 px, así que con unos
    400.000 puntos pasa de 24 GB). Lo correcto: una rejilla gris de puntos, en unos segundos."""
    lado = int(n ** 0.5) + 1
    paso = 480.0 / lado
    partes = [b"1 J 0.2 w\n"]
    for k in range(n):
        x, y = 10 + paso * (k % lado), 10 + paso * (k // lado)
        partes.append(b"%s G %.3f %.3f m %.3f %.3f l S\n" % (b"0" if k % 2 else b"0.5", x, y, x, y))
    datos = zlib.compress(b"".join(partes), 6)
    o = pagina_simple(b"")
    o[4] = flujo(datos, b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def punto_guion():
    """PDF válido: un punto (trazo de longitud cero con remate redondo), luego una línea con guiones mucho más
    finos que el píxel y luego otro punto, varias veces. Anacleto 0.3.0 (dispositivo.c, `trazar_guion_micro`)
    libera la máscara de los puntos al reservar el acumulador de los guiones sin olvidar el puntero: el punto
    siguiente escribe en memoria liberada y al cerrar se libera dos veces. Lo correcto: dos discos negros y una
    línea gris."""
    c = [b"0 G"]
    for k in range(4):
        y = 100 + 80 * k
        c.append(b"[] 0 d 1 J 4 w 100 %d m 100 %d l S" % (y, y))
        c.append(b"0 J 2 w [0.0002 0.0002] 0 d 150 %d m 450 %d l S" % (y, y))
        c.append(b"[] 0 d 1 J 4 w 400 %d m 400 %d l S" % (y + 40, y + 40))
    return ensamblar(pagina_simple(b"\n".join(c)), 1)


def fuente_directa(n_w=250000, n_tf=1000000):
    """Una fuente Type0 (sin incrustar y sin /FontDescriptor: casi válida) escrita como diccionario directo en los /Resources de la página (no es una
    referencia), con un /W de un cuarto de millón de entradas `c [1]` (c de 0 a 65.535, dando vueltas), y un millón de `/F1 12 Tf` seguidos. Centollo 1.1.0
    (src/native/text.rs, `Tf`) busca cada fuente directa en su caché comparando el diccionario entero con `==`, así
    que cada `Tf` recorre todos los anchos. Lo correcto: cargar la fuente una vez y dibujar un poco de texto
    (Arial sin incrustar: cualquier sustituta vale)."""
    anchos = b" ".join(b"%d [1]" % (k % 65536) for k in range(n_w))
    fuente = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Arial /Encoding /Identity-H /DescendantFonts [<< /Type /Font "
              b"/Subtype /CIDFontType2 /BaseFont /Arial /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
              b"/Supplement 0 >> /CIDToGIDMap /Identity /W [" + anchos + b"] >>] >>")
    c = zlib.compress(b"BT\n" + b"/F1 12 Tf\n" * n_tf + b"10 100 Td <00410042> Tj\nET\n", 9)
    o = pagina_simple(b"", recursos=b"/Font << /F1 " + fuente + b" >>")
    o[4] = flujo(c, b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def fuentes_alias(n_w=250000, n_tf=1000000, alias=200):
    """`fuente_directa` con 200 nombres más, todos de la misma fuente pequeña (una referencia), que se usan
    una vez cada uno antes del millón de `Tf` de la fuente directa. Quien recuerda los nombres ya resueltos en una
    tabla con tope (Centollo 1.3.0, src/native/text.rs, `select`: 128 por flujo) la llena con los alias y vuelve a
    comparar el diccionario entero en cada `Tf`. Lo correcto, lo mismo: cargar cada fuente una vez."""
    anchos = b" ".join(b"%d [1]" % (k % 65536) for k in range(n_w))
    fuente = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Arial /Encoding /Identity-H /DescendantFonts [<< /Type /Font "
              b"/Subtype /CIDFontType2 /BaseFont /Arial /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
              b"/Supplement 0 >> /CIDToGIDMap /Identity /W [" + anchos + b"] >>] >>")
    c = zlib.compress(b"BT\n" + b"".join(b"/A%d 12 Tf\n" % k for k in range(alias)) + b"/F1 12 Tf\n" * n_tf
                      + b"10 100 Td <00410042> Tj\nET\n", 9)
    nombres = b" ".join(b"/A%d 5 0 R" % k for k in range(alias))
    o = pagina_simple(b"", recursos=b"/Font << " + nombres + b" /F1 " + fuente + b" >>")
    o[4] = flujo(c, b"/Filter /FlateDecode ")
    o[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(o, 1)


def diccionario_ancho(n=400000):
    """PDF válido: los /XObject de la página son un diccionario directo de 400.000 nombres distintos, todos del mismo
    Form, y el contenido dibuja el último. Quien compara cada clave nueva con todas las anteriores para detectar las
    repetidas tarda un tiempo cuadrático (kret y KriptaPDF, bp_pdf.c: `parse_dict_and_stream`, un `strcmp` por
    clave ya leída). Lo correcto: un cuadro azul."""
    nombres = b" ".join(b"/Objeto%07d 5 0 R" % k for k in range(n))
    o = pagina_simple(b"/Objeto%07d Do" % (n - 1), recursos=b"/XObject << " + nombres + b" >>")
    o[5] = flujo(b"0 0 1 rg 50 50 400 400 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] ")
    return ensamblar(o, 1)


def smask_recursiva():
    """PDF válido: la página usa `/GS0 gs`, cuya SMask es un grupo que usa su propio `/GS0 gs` (el de sus /Resources, un
    ExtGState neutro). Quien busca los recursos del grupo en los de la página vuelve a entrar en la misma SMask sin
    fin (Tinta 0.4.0, raster/interp.rs: `op_gs` -> `render_smask` -> `op_gs`). Lo correcto: un cuadro azul a medias."""
    o = pagina_simple(b"/GS0 gs 0 0 1 rg 50 50 400 400 re f", recursos=b"/ExtGState << /GS0 5 0 R >>")
    o[5] = b"<< /Type /ExtGState /SMask << /Type /Mask /S /Luminosity /G 6 0 R >> >>"
    o[6] = flujo(b"/GS0 gs 0.5 g 0 0 500 500 re f",
                 b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Group << /S /Transparency /CS /DeviceGray >> "
                 b"/Resources << /ExtGState << /GS0 7 0 R >> >> ")
    o[7] = b"<< /Type /ExtGState /ca 1 >>"
    return ensamblar(o, 1)


def union_enorme():
    """PDF válido: una línea con una esquina, unión redonda y un grosor de 10^24 pt (y 1 pt de línea fina encima). Quien
    calcula cuántos segmentos lleva el arco con `acos(1 - tolerancia / radio)` lo redondea a acos(1) = 0 y le salen
    infinitos (Colibrí 1.2.1, raster.rs). Lo correcto: la página azul entera."""
    return ensamblar(pagina_simple(b"0 0 1 RG 1 j 1" + b"0" * 24 + b" w 100 100 m 400 100 l 400 400 l S\n"
                                   b"1 0 0 RG 1 w 100 100 m 400 100 l 400 400 l S"), 1)


def _sombreado(prog):
    """Una página con un sombreado de tipo 1 cuya función de tipo 4 es `prog` (entran x e y; salen tres colores)."""
    c = zlib.compress(prog, 9)
    o = pagina_simple(b"q 0 0 500 500 re W n /Sh sh Q", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] /Matrix [500 0 0 500 0 0] /Function 6 0 R >>"
    o[6] = flujo(c, b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Filter /FlateDecode ")
    return ensamblar(o, 1)


def ps4_vacia():
    """Función tipo 4 mal formada: ocho `dup 0 gt { add } if` seguidos sobre dos valores, así que la pila se vacía a
    medio camino. Quien repite el bloque sin comprobar la altura de la pila lee fuera de ella (reader-core 0.3.0,
    ps_vm.rs, `exec_guarded_iter`: pánico por índice)."""
    return _sombreado(b"{ " + b"dup 0 gt { add } if " * 8 + b"dup dup }")


def ps4_negada(n=60):
    """PDF válido: una función tipo 4 corta que suma `x + (x + 1)` n veces y al final cambia el signo. Cada suma usa dos
    veces la anterior: quien mete el signo hacia dentro de cada sumando sin recordar los ya hechos trabaja 2^n (Legio
    0.1.0, funcion.c, al simplificar). Lo correcto: un degradado liso, al momento."""
    return _sombreado(b"{ pop " + b"dup 1 add add " * n + b"neg sin abs dup dup }")


def fase_guion():
    """PDF válido: líneas con guiones `[3 2]` y fases de 36 cifras. Quien reduce la fase restando periodos con
    aritmética de coma flotante se queda con un resto enorme y luego lo resta guion a guion (Churro 2, Bloste.masa)."""
    c = [b"0 G 2 w"]
    for k in range(20):
        c.append(b"[3 2] %d d 20 %d m 480 %d l S" % (3 * 10 ** 35 + 7 * 10 ** 34 * k, 40 + 20 * k, 40 + 20 * k))
    return ensamblar(pagina_simple(b"\n".join(c)), 1)


def guion_lejano(largo=10 ** 9):
    """PDF válido: líneas con guiones de 5 pt que salen de la página y acaban a mil millones de puntos. Quien parte la
    línea entera en guiones antes de recortarla a la página hace cientos de millones por línea (Solstice 0.1.0,
    render/path.rs). Lo correcto: unas líneas de guiones, al momento."""
    c = [b"0 G 1 w [3 2] 0 d"]
    for k in range(8):
        c.append(b"20 %d m %d %d l S" % (40 + 50 * k, largo, 60 + 50 * k))
    return ensamblar(pagina_simple(b"\n".join(c)), 1)


def longitud_cadena(n=60000):
    """El segundo flujo del contenido es el primero de una cadena de n streams mal formados: el /Length de cada uno
    apunta al stream siguiente en vez de a un entero. Quien resuelve un /Length leyendo antes
    el objeto entero baja un nivel de recursión por eslabón (Solstice 0.1.0, pdf/doc.rs). Lo
    correcto: buscar su `endstream` o dar un error."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents [4 0 R 5 0 R]")
    for k in range(n):
        o[5 + k] = b"<< /Length %d 0 R >>\nstream\n0 g\nendstream" % (6 + k)
    o[5 + n] = b"3"
    return ensamblar(o, 1)


def contenido_inflado(mb=300):
    """PDF válido: un /Contents con dos streams, el primero de más de 4 MB comprimidos que se infla unas 70 veces (casi
    todo, espacios) y el segundo, pequeño. Quien reserva 64 veces el tamaño comprimido y al juntar el segundo resta de
    más escribe fuera de su memoria (parrocha 0.1.11, content/interp.cpp, `big_content_stream`)."""
    r = random.Random(7)
    comp = zlib.compressobj(9)
    partes, bruto, tam = [], 0, 0
    while bruto < mb << 20:
        # 8 KB: 8.000 espacios y unos doscientos bytes de números al azar en operadores neutros
        t = b" " * 8000 + b" ".join(b"%d.%09d w" % (r.randrange(1, 9), r.randrange(10 ** 9)) for _ in range(15)) + b"\n"
        d = comp.compress(t)
        partes.append(d)
        bruto += len(t)
    partes.append(comp.flush())
    o = pagina_simple(b"")
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents [4 0 R 5 0 R]")
    o[4] = flujo(b"".join(partes), b"/Filter /FlateDecode ")
    o[5] = flujo(b"0 0 1 rg 50 50 400 400 re f")
    return ensamblar(o, 1)


def puntos_grosor(n=1000000):
    """PDF válido: un millón de puntos (trazos de longitud cero con remate redondo) que alternan entre dos grosores.
    Quien guarda la forma del punto solo para el último grosor la rehace en cada uno (Legio 0.1.0, puntos.c). Lo
    correcto: una rejilla gris, en unos segundos, como en `motas_colores`."""
    lado = int(n ** 0.5) + 1
    partes = [b"0.25 0 0 0.25 0 0 cm 1 J 0 G\n"]
    for k in range(n):
        x, y = 20 + 1900 * (k % lado) // lado, 20 + 1900 * (k // lado) // lado
        partes.append(b"%d w %d %d m %d %d l S\n" % (4 if k % 2 else 6, x, y, x, y))
    o = pagina_simple(b"")
    o[4] = flujo(zlib.compress(b"".join(partes), 6), b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def jbig2_ciclo():
    """Imagen JBIG2Decode cuyo /JBIG2Globals es un stream JBIG2Decode que se da a sí mismo como /JBIG2Globals. Quien
    descodifica los globales con la misma función que los demás streams, sin contar la profundidad, no acaba nunca
    (Solstice 0.2.1, doc.rs: `resolve_jbig2_globals_in_parms` y `decode_stream` se llaman la una a la otra)."""
    datos = b"\x00\x00\x00\x00\x33\x00\x01\x00\x00\x00\x00"        # un segmento de fin de fichero
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(datos, b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 1 /ColorSpace "
                        b"/DeviceGray /Filter /JBIG2Decode /DecodeParms << /JBIG2Globals 6 0 R >> ")
    o[6] = flujo(datos, b"/Filter /JBIG2Decode /DecodeParms << /JBIG2Globals 6 0 R >> ")
    return ensamblar(o, 1)


def _cff(glifo, letras=None, charset=b"\x00\x00\x22", subrs=b"", mas_top=b""):
    """Una fuente CFF mínima con dos glifos, .notdef y A (SID 34), y `glifo` como programa de la A. Con `letras`, el índice
    de glifos es ese, tal cual; `mas_top` va al principio del Top DICT."""
    def indice(cosas):
        if not cosas:
            return b"\x00\x00"
        off, cab = 1, b""
        for c in list(cosas) + [b""]:
            cab += struct.pack(">H", off)
            off += len(c)
        return struct.pack(">HB", len(cosas), 2) + cab + b"".join(cosas)
    num = lambda v: b"\x1d" + struct.pack(">i", v)
    privado = b"\x8b\x14\x8b\x15" + (b"\x91\x13" if subrs else b"")                                    # defaultWidthX 0, nominalWidthX 0
    letras = letras or indice([b"\x0e", glifo])
    fijo = b"\x01\x00\x04\x02" + indice([b"X"])
    largo_top = len(indice([mas_top + num(0) + b"\x0f" + num(0) + b"\x11" + num(0) * 2 + b"\x12"]))
    base = len(fijo) + largo_top + 4                                 # tras los INDEX de cadenas y subrutinas, vacíos
    top = (mas_top + num(base) + b"\x0f" + num(base + len(charset)) + b"\x11"
           + num(len(privado)) + num(base + len(charset) + len(letras)) + b"\x12")
    return fijo + indice([top]) + indice([]) * 2 + charset + letras + privado + subrs


def _con_cff(glifo, cff=None, **otro):
    cff = cff or _cff(glifo, **otro)
    o = pagina_simple(b"BT /F1 300 Tf 100 100 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /X /FirstChar 65 /LastChar 65 /Widths [600] "
            b"/Encoding /StandardEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /X /Flags 32 /FontBBox [0 0 1000 1000] /ItalicAngle 0 /Ascent 800 "
            b"/Descent 0 /CapHeight 700 /StemV 80 /FontFile3 7 0 R >>")
    o[7] = flujo(cff, b"/Subtype /Type1C ")
    return ensamblar(o, 1)


def seac_ciclo():
    """Fuente CFF cuya A es un `endchar` de cuatro operandos (el SEAC de Type 1: un glifo hecho de otros dos) con la
    propia A como letra base y como acento. Sin tope de profundidad, la pila se desborda (Solstice 0.2.1, cff.rs)."""
    return _con_cff(b"\x8b\x8b" + bytes([139 + 65]) * 2 + b"\x0e")   # 0 0 65 65 endchar


def cff_sin_operandos():
    """Fuente CFF cuya A usa todos los operadores de dibujo de Type 2 con la pila vacía. Quien da por hecho el
    operando lee fuera de la pila (Solstice 0.2.1, cff.rs: `vmoveto`)."""
    return _con_cff(b"\x04\x16\x15\x05\x06\x07\x08\x18\x19\x1a\x1b\x1e\x1f\x0a\x1d\x0c\x22\x0c\x23\x0c\x24\x0c\x25\x0e")


def mascara_negativa():
    """Imagen con una máscara explícita (/Mask) de /Width -1 y /Height -1. Pasados a enteros sin signo, su producto
    da 1 y se cuela por cualquier tope de píxeles (Solstice 0.2.1, content.rs)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(bytes(range(192)), b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 "
                                    b"/ColorSpace /DeviceRGB /Mask 6 0 R ")
    o[6] = flujo(b"\xa5" * 8, b"/Type /XObject /Subtype /Image /Width -1 /Height -1 /ImageMask true "
                              b"/BitsPerComponent 1 ")
    return ensamblar(o, 1)


def _con_jpx(jpx):
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(jpx, b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 "
                      b"/ColorSpace /DeviceGray /Filter /JPXDecode ")
    return ensamblar(o, 1)


def jpx_caja_corta():
    """Imagen JPXDecode con una caja JP2 de longitud extendida (XLBox) que dice medir 8 bytes, menos que su propia
    cabecera de 16: el final de la caja queda antes que el principio (Solstice 0.2.1, jpx.rs)."""
    firma = b"\x00\x00\x00\x0cjP  \r\n\x87\n"
    return _con_jpx(firma + b"\x00\x00\x00\x01jp2h" + struct.pack(">Q", 8) + bytes(64))


def glifo_uni():
    """Fuente con un /Differences cuyo nombre de glifo empieza por `uni` y sigue con letras de dos y tres bytes en
    UTF-8: cortar por el cuarto byte parte una letra por la mitad (Solstice 0.2.1, font/mod.rs)."""
    o = pagina_simple(b"BT /F1 200 Tf 100 100 Td (ABC) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding << /Type /Encoding /Differences "
            b"[65 /uni0#C3#A9#C3#A9 /uni#E2#82#AC#E2#82#AC /u#C3#A9#C3#A9] >> >>")
    return ensamblar(o, 1)


def indexed_ciclo():
    """Imagen cuyo espacio de color es un /Indexed con él mismo como base. Quien baja a la base sin tope de profundidad
    desborda la pila (Centollo 1.4.0, colors.rs: `blank`)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(bytes(64), b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace 6 0 R ")
    o[6] = b"[/Indexed 6 0 R 255 <" + b"00" * 768 + b">]"
    return ensamblar(o, 1)


def cadena_repetida():
    """Fuente cuyo /Widths son 50.000 referencias a la misma cadena de 1 MB. Quien sustituye cada referencia por una
    copia de su valor pide 50 GB (Centollo 1.4.0, direct.rs: `replace`)."""
    o = pagina_simple(b"BT /F1 200 Tf 100 100 Td (ABC) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /FirstChar 0 /LastChar 255 /Widths ["
            + b"6 0 R " * 50000 + b"] >>")
    o[6] = b"(" + b"x" * (1 << 20) + b")"
    return ensamblar(o, 1)


def ccitt_tramos_cero(pares=8000):
    """Imagen CCITTFaxDecode (G3, /K 0) de 8 columnas cuya primera fila son miles de tramos de longitud cero, blanco y negro
    por turnos: ninguno avanza, y quien apunta cada cambio de color en un búfer del ancho de la fila escribe fuera de él
    (BoquitaPDF 3.2.0, pgb_ccitt.c)."""
    bits = ("00110101" + "0000110111") * pares
    bits += "0" * (-len(bits) % 8)
    datos = int(bits, 2).to_bytes(len(bits) // 8, "big")
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(datos, b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 1 /ColorSpace /DeviceGray "
                        b"/Filter /CCITTFaxDecode /DecodeParms << /K 0 /Columns 8 /Rows 8 >> ")
    return ensamblar(o, 1)


def cff_indice_desordenado():
    """Fuente CFF cuyo índice de glifos lleva, entre dos desplazamientos correctos, otros dos a 1 GB de distancia. Quien
    solo comprueba el último lee el glifo fuera de la fuente (BoquitaPDF 3.2.0, pgb_font.c: `cff_index_item`)."""
    lejos = 1 << 30
    letras = struct.pack(">HBIIII", 3, 4, 1, lejos, lejos + 10, 4) + b"\x0e" * 3
    return _con_cff(None, letras=letras, charset=b"\x00\x00\x22\x00\x23")


def malla_fila_enorme():
    """Sombreado de tipo 5 (malla en retícula) con /VerticesPerRow de 2^40 y unos bytes de datos. Quien reserva la fila
    antes de mirar cuántos vértices hay pide terabytes o escribe donde no debe (BoquitaPDF, pgb_mesh.c)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S 5 0 R >>")
    o[5] = flujo(bytes(range(70)), b"/ShadingType 5 /ColorSpace /DeviceRGB /BitsPerCoordinate 16 /BitsPerComponent 8 "
                                   b"/VerticesPerRow 1099511627776 /Decode [0 600 0 600 0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def ps4_cuadrados(n=60):
    """Función tipo 4 con dos condicionales seguidos cuyo cuerpo eleva al cuadrado 60 veces (`dup mul`). Quien recorre el
    grafo de dependencias sin apuntar lo visitado tarda 2^60 pasos (BoquitaPDF, pgb_ps.c: `ssa_mark_deps`)."""
    prog = b"{ pop " + (b"dup 0.5 gt { " + b"dup mul " * n + b"} if ") * 2 + b"dup dup }"
    return _sombreado(prog)


def jpx_componentes(n=60):
    """Imagen JPEG 2000 de 60 componentes, sin /ColorSpace y con un /Decode de 120 números. Quien los apunta en un array
    de tamaño fijo escribe fuera de la pila (Fiuu-Boom 0.1.0, imagen.rpgle: sitio para 32)."""
    seg = lambda marca, datos: marca + struct.pack(">H", len(datos) + 2) + datos
    paquetes = b"\x00" * n                                                            # uno vacío por componente
    jpx = (b"\xff\x4f" + seg(b"\xff\x51", struct.pack(">H8IH", 0, 64, 64, 0, 0, 64, 64, 0, 0, n) + bytes([7, 1, 1]) * n)
           + seg(b"\xff\x52", bytes([0, 0, 0, 1, 0, 0, 4, 4, 0, 1])) + seg(b"\xff\x5c", bytes([0x40, 8 << 3]))
           + seg(b"\xff\x90", struct.pack(">HIBB", 0, 14 + n, 0, 1)) + b"\xff\x93" + paquetes + b"\xff\xd9")
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(jpx, b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 /Filter /JPXDecode "
                      b"/Decode [" + b"0 1 " * n + b"] ")
    return ensamblar(o, 1)


def funciones_lista(n=31):
    """Sombreado axial cuya /Function es una lista de 31 funciones de una salida y otra de 32. Quien comprueba cuántas
    salidas da cada una después de escribirlas se sale del búfer (Fiuu-Boom 0.1.0, color.rpgle: `fnColor`)."""
    fn = lambda k: b"<< /FunctionType 2 /Domain [0 1] /C0 [" + b"0 " * k + b"] /C1 [" + b"1 " * k + b"] /N 1 >> "
    o = pagina_simple(b"/Sh sh", recursos=b"/Shading << /Sh 5 0 R >>")
    o[5] = (b"<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 500 0] /Function [" + fn(1) * n + fn(32) + b"] >>")
    return ensamblar(o, 1)


def espacio_propio():
    """Imagen cuyo /ColorSpace es una lista de un elemento que se contiene a sí misma: `6 0 obj [6 0 R]` (Fiuu-Boom
    0.1.0, color.rpgle: `espacio` se llama a sí mismo sin fin)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(b"\x80" * 192, b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace 6 0 R ")
    o[6] = b"[6 0 R]"
    return ensamblar(o, 1)


def objstm_propio():
    """Object stream cuyo /N es una referencia a un objeto guardado dentro de él: para abrirlo hay que haberlo abierto
    (Fiuu-Boom 0.1.0, xref.rpgle: recursión sin fin en `indiceStm`)."""
    dentro = {1: b"<< /Type /Catalog /Pages 2 0 R >>", 2: b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
              3: b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] >>", 6: b"4"}
    out = bytearray(HEADER)
    cab = cuerpo = b""
    for num, obj in dentro.items():
        cab += b"%d %d " % (num, len(cuerpo))
        cuerpo += obj + b" "
    pos4 = len(out)
    out += b"4 0 obj\n" + flujo(cab + cuerpo, b"/Type /ObjStm /N 6 0 R /First %d " % len(cab)) + b"\nendobj\n"
    pos5 = len(out)
    filas = struct.pack(">BHB", 0, 0, 255)
    for num in range(1, 7):
        filas += (struct.pack(">BHB", 2, 4, list(dentro).index(num)) if num in dentro
                  else struct.pack(">BHB", 1, pos4 if num == 4 else pos5, 0))
    out += b"5 0 obj\n" + flujo(filas, b"/Type /XRef /Size 7 /Root 1 0 R /W [1 2 1] ") + b"\nendobj\n"
    out += b"startxref\n%d\n%%%%EOF\n" % pos5
    return bytes(out)


def ps4_ramas(n=64):
    """Función tipo 4 VÁLIDA con 64 `if` anidados cuya condición cambia de un píxel a otro. Quien evalúa por tandas de
    píxeles y guarda una tanda en la pila por cada nivel la desborda, sobre todo en un hilo, que tiene menos (Fiuu-Boom
    0.1.0, ps.rpgle: `psCondicion`)."""
    return _sombreado(b"{ pop dup " + b"".join(b"dup %.4f gt { 0.0001 add " % (i / n / 2) for i in range(n))
                      + b"} if " * n + b"dup }")


def predictor_colores():
    """Imagen Flate de un píxel de ancho en gris con /Predictor 2 y /Colors 32: el predictor dice que cada píxel son 32
    bytes y la fila solo tiene uno. Quien resta sin mirarlo recorre la memoria entera (ZigZagPdf, image.zig: `next`)."""
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /Im Do Q", recursos=b"/XObject << /Im 5 0 R >>")
    o[5] = flujo(zlib.compress(b"\x80" * 64), b"/Type /XObject /Subtype /Image /Width 1 /Height 64 /BitsPerComponent 8 "
                 b"/ColorSpace /DeviceGray /Filter /FlateDecode /DecodeParms << /Predictor 2 /Colors 32 "
                 b"/BitsPerComponent 8 /Columns 1 >> ")
    return ensamblar(o, 1)


def guion_nulo():
    """PDF válido: una línea con guiones de 7,5e-13 unidades bajo una matriz de 10^10. Quien da por gastado un guion que
    mide menos que su tolerancia no avanza nunca (BoquitaPDF, pgb_rast.c). Lo correcto: una línea fina."""
    return ensamblar(pagina_simple(b"0 250 500 1 re f q 10000000000 0 0 10000000000 0 100 cm 1 J 0.00000000005 w "
                                   b"[0.00000000000075] 0 d 0 0 m 0.00000001 0 l S Q"), 1)


def guion_absurdo():
    """PDF válido: una línea de guiones de medio punto que va de -10^16 a 10^16: tan lejos que sumar un guion a la posición
    no la cambia. Quien no recorta la línea antes de partirla ni avanza ni acaba (H1st0ry PDF 0.1.1, stroke.rs)."""
    return ensamblar(pagina_simple(b"0 0 1 rg 50 50 100 100 re f 2 w [0.5 0.5] 0 d -10000000000000000 250 m "
                                   b"10000000000000000 250 l S"), 1)


def _con_xref(objetos, subsecciones):
    """`ensamblar`, pero con las subsecciones de la xref dadas por fuera, detrás de una por objeto."""
    out = bytearray(HEADER)
    tabla = b"xref\n0 1\n0000000000 65535 f \n"
    for num in sorted(objetos):
        tabla += b"%d 1\n%010d 00000 n \n" % (num, len(out))
        out += b"%d 0 obj\n%s\nendobj\n" % (num, objetos[num])
    pos = len(out)
    out += tabla + subsecciones + b"trailer\n<< /Size 4294967292 /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % pos
    return bytes(out)


def xref_salto():
    """xref clásica con treinta subsecciones, la última con el objeto 4.294.967.290. Quien reserva una casilla por número
    hasta el más alto pide 69 GB (H1st0ry PDF 0.1.1, doc.rs: `read_xref_chain`)."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    sueltas = b"".join(b"%d 1\n%010d 00000 n \n" % (10 + 2 * k, 15) for k in range(25))
    return _con_xref(o, sueltas + b"4294967290 1\n0000000015 00000 n \n")


def arbol_ciclo_ancho():
    """El árbol de páginas en ciclo de `arbol_ciclo`, con una xref que dice tener 4.294 millones de objetos. Quien corta los
    ciclos al dar tantas vueltas como objetos hay no los corta (H1st0ry PDF 0.1.1, doc.rs: `page`)."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    o[2] = b"<< /Type /Pages /Kids [2 0 R] /Count 1 >>"
    return _con_xref(o, b"4294967290 1\n0000000015 00000 n \n")


def capas_ciclo():
    """Contenido opcional cuya expresión de visibilidad (/VE) se contiene a sí misma ocho veces: con un tope de
    profundidad pero no de visitas, son 8^16 evaluaciones (H1st0ry PDF 0.1.1, interp.rs: `Layers::expression`)."""
    o = pagina_simple(b"/OC /X BDC 0 0 1 rg 50 50 400 400 re f EMC", recursos=b"/Properties << /X 5 0 R >>")
    o[1] = (b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R] /D << /BaseState /ON /Order [6 0 R] >> >> >>")
    o[5] = b"<< /Type /OCMD /OCGs [6 0 R] /VE 7 0 R >>"
    o[6] = b"<< /Type /OCG /Name (Capa) >>"
    o[7] = b"[/And" + b" 7 0 R" * 8 + b"]"
    return ensamblar(o, 1)


def trailer_miles(n=300000):
    """Fichero sin xref válida y con 300.000 `trailer(`: cada uno abre una cadena que no se cierra. Quien al reconstruir la
    xref lee cada tráiler hasta el final trabaja n^2 (H1st0ry PDF 0.1.1, doc.rs: `build_repair`)."""
    pdf = ensamblar(pagina_simple(b"0 0 1 rg 50 50 400 400 re f"), 1)
    corte = pdf.index(b"xref\n0 ")
    return pdf[:corte] + b"trailer(\n" * n + b"\nstartxref\n999999999999\n%%EOF\n"


def ancho_negativo():
    """Fuente Type0 sin incrustar cuyo /W empieza en el CID -2.000.000.000. Quien solo mira que no pase de 65.535 escribe
    antes de su tabla de anchos (COBOL PDF 0.4.0, fuentes.cpy). Lo correcto: dibujar el texto con los demás anchos."""
    o = pagina_simple(b"BT /F1 100 Tf 50 200 Td <00410042> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type0 /BaseFont /Arial /Encoding /Identity-H /DescendantFonts [<< /Type /Font "
            b"/Subtype /CIDFontType2 /BaseFont /Arial /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
            b"/Supplement 0 >> /CIDToGIDMap /Identity /W [-2000000000 [500 600] -5 -1 700] >>] >>")
    return ensamblar(o, 1)


def indexed_hival():
    """Dos imágenes /Indexed con una paleta de un solo color y un /hival de 2^31 - 1 y de -2^31, y un color suelto en el
    puesto 2.000.000.000. Quien se fía de /hival lee fuera de la paleta (COBOL PDF 0.4.0, operadores.cpy)."""
    o = pagina_simple(b"q 250 0 0 500 0 0 cm /A Do Q q 250 0 0 500 250 0 cm /B Do Q /C cs 2000000000 sc 0 0 100 100 re f "
                      b"-2000000000 sc 100 0 100 100 re f",
                      recursos=b"/XObject << /A 5 0 R /B 6 0 R >> /ColorSpace << /C [/Indexed /DeviceRGB 2147483647 "
                               b"<FF0000>] >>")
    for k, hival in ((5, b"2147483647"), (6, b"-2147483648")):
        o[k] = flujo(bytes(range(256)), b"/Type /XObject /Subtype /Image /Width 16 /Height 16 /BitsPerComponent 8 "
                                        b"/ColorSpace [/Indexed /DeviceRGB " + hival + b" <FF0000>] ")
    return ensamblar(o, 1)


def form_doble():
    """Un Form que se llama dos veces a sí mismo. Quien solo corta por profundidad (24 niveles en COBOL PDF 0.4.0) hace
    2^24 llamadas; hay que ver que ya se está dibujando."""
    o = pagina_simple(b"/X Do", recursos=b"/XObject << /X 5 0 R >>")
    o[5] = flujo(b"/X Do /X Do 0 0 10 10 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Resources << "
                                                b"/XObject << /X 5 0 R >> >> ")
    return ensamblar(o, 1)


def guiones_form(largo=10 ** 9):
    """PDF válido: `guion_lejano`, con las líneas en un Form y después de un `gs`. Quien acota los guiones mirando antes el
    contenido de la página no los ve (reader-core 0.4.0, pdf_fast.rs, `read_form`)."""
    c = [b"0 G 1 w [3 2] 0 d"] + [b"20 %d m %d %d l S" % (40 + 50 * k, largo, 60 + 50 * k) for k in range(8)]
    o = pagina_simple(b"/G gs /X Do", recursos=b"/ExtGState << /G << /ca 0.5 /CA 0.5 >> >> /XObject << /X 5 0 R >>")
    o[5] = flujo(b"\n".join(c), b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Resources << >> ")
    return ensamblar(o, 1)


def patron_propio():
    """Un mosaico que rellena un texto y un rectángulo consigo mismo (recursión: a los 28 niveles, COBOL PDF 0.4.0 ya ha
    desbordado la pila de llamadas de su compilador)."""
    o = pagina_simple(b"/Pattern cs /P scn 0 0 500 500 re f", recursos=b"/Pattern << /P 5 0 R >>")
    o[5] = flujo(b"/Pattern cs /P scn BT /F1 40 Tf 5 5 Td (AB) Tj ET 0 0 20 20 re f",
                 b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 50 50] /XStep 50 /YStep 50 "
                 b"/Resources << /Pattern << /P 5 0 R >> /Font << /F1 6 0 R >> >> ")
    o[6] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(o, 1)


def glifo_compuesto(n=60):
    """Fuente TrueType con un glifo compuesto de sí mismo sesenta veces. Quien solo corta por profundidad (7 niveles en
    COBOL PDF 0.4.0, letras.cpy) hace 60^7 pasos."""
    import conforme
    ttf, t = conforme.fuente_ttf_caja(), {}
    for k in range(struct.unpack(">H", ttf[4:6])[0]):
        nombre, _, pos, largo = struct.unpack(">4sIII", ttf[12 + 16 * k:28 + 16 * k])
        t[nombre] = ttf[pos:pos + largo]
    cuantos = struct.unpack(">H", t[b"maxp"][4:6])[0]
    if t[b"head"][50:52] == b"\0\0":
        loca = [2 * x for x in struct.unpack(">%dH" % (cuantos + 1), t[b"loca"][:2 * cuantos + 2])]
    else:
        loca = struct.unpack(">%dI" % (cuantos + 1), t[b"loca"][:4 * cuantos + 4])
    glifos = [t[b"glyf"][a:b] for a, b in zip(loca, loca[1:])]
    glifos[-1] = struct.pack(">hhhhh", -1, -200, -300, 1200, 1200) + b"".join(
        struct.pack(">HHbb", 0x0002 | (0x20 if k < n - 1 else 0), cuantos - 1, 1, 1) for k in range(n))
    loca = [0]
    for g in glifos:
        loca.append(loca[-1] + len(g))
    t[b"glyf"], t[b"loca"] = b"".join(glifos), struct.pack(">%dI" % (cuantos + 1), *loca)
    t[b"head"] = t[b"head"][:50] + b"\0\1" + t[b"head"][52:]
    prog = conforme._sfnt(t)
    o = pagina_simple(b"BT /F1 300 Tf 100 100 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] /Encoding "
            b"/WinAnsiEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] /ItalicAngle 0 /Ascent "
            b"1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 7 0 R >>")
    o[7] = flujo(prog, b"/Length1 %d " % len(prog))
    return ensamblar(o, 1)


def _inflado_85():
    """Contenido comprimido de más de 4 MiB que se infla unas 85 veces."""
    r, comp, partes, tam = random.Random(7), zlib.compressobj(9), [], 0
    while tam < 4300000:
        partes.append(comp.compress(b" " * 8000 + b" ".join(
            b"%d.%09d w" % (r.randrange(1, 9), r.randrange(10 ** 9)) for _ in range(12)) + b"\n"))
        tam += len(partes[-1])
    return flujo(b"".join(partes) + comp.flush(), b"/Filter /FlateDecode ")


def inflado_doble():
    """PDF válido: como `contenido_inflado`, pero se infla más de 64 veces y el segundo stream también va comprimido.
    Quien reserva 64 veces lo comprimido escribe el segundo fuera de su memoria (parrocha 0.1.13, content/interp.cpp,
    `big_content_stream`)."""
    o = pagina_simple(b"")
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents [4 0 R 5 0 R]")
    o[4] = _inflado_85()
    o[5] = flujo(zlib.compress(b"0 0 1 rg 50 50 400 400 re f\n" * 1000), b"/Filter /FlateDecode ")
    return ensamblar(o, 1)


def recursos_cadena(n=50):
    """/Resources detrás de 50 referencias encadenadas, y un contenido grande. Quien descomprime en un hilo mientras lee
    los recursos y se rinde sin esperarlo aborta (parrocha 0.1.13). Lo correcto: dibujar, o un error limpio."""
    o = pagina_simple(b"")
    o[3] = o[3].replace(b"/Resources <<  >>", b"/Resources 10 0 R")
    o[4] = _inflado_85()
    for k in range(n):
        o[10 + k] = b"%d 0 R" % (11 + k)
    o[10 + n] = b"<< >>"
    return ensamblar(o, 1)


def bbox_referencias():
    """Un Form cuyo /BBox son cuatro referencias, la primera a una lista de 200.000 números. Quien guarda un puntero a la
    lista mientras carga los objetos lee memoria ya liberada (parrocha 0.1.13, con ASan)."""
    o = pagina_simple(b"/X Do", recursos=b"/XObject << /X 5 0 R >>")
    o[5] = flujo(b"0 0 1 rg 0 0 500 500 re f", b"/Type /XObject /Subtype /Form /BBox [6 0 R 7 0 R 8 0 R 9 0 R] ")
    o[6], o[7], o[8], o[9] = b"[" + b"0 " * 200000 + b"]", b"0", b"500", b"500"
    return ensamblar(o, 1)


def dominio_ancho():
    """Sombreado axial con una función de tipo 2 cuyo /Domain dice tener 32 entradas en vez de una. Quien se fía de él lee
    fuera de la pila (parrocha 0.1.13, `PdfFn::eval`, con ASan)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 500 0] "
                                         b"/Extend [true true] /Function << /FunctionType 2 /Domain [" + b"0 1 " * 32 +
                                         b"] /C0 [1 0 0] /C1 [0 0 1] /N 1 >> >> >>")
    return ensamblar(o, 1)


def smask_propia():
    """Una SMask cuyo grupo usa el mismo ExtGState que la lleva. Quien vuelve a contar la profundidad desde cero en cada
    máscara no para nunca (BloodPDF 0.1.0). `smask_recursiva` es la versión válida, con dos ExtGState distintos."""
    o = pagina_simple(b"/GS0 gs 0 0 1 rg 50 50 400 400 re f", recursos=b"/ExtGState << /GS0 5 0 R >>")
    o[5] = b"<< /Type /ExtGState /SMask << /Type /Mask /S /Luminosity /G 6 0 R >> >>"
    o[6] = flujo(b"/GS0 gs 0.5 g 0 0 500 500 re f",
                 b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Group << /S /Transparency /CS /DeviceGray >> "
                 b"/Resources << /ExtGState << /GS0 5 0 R >> >> ")
    return ensamblar(o, 1)


def type3_propia():
    """Una fuente Type3 cuyo único glifo escribe ese mismo glifo con la misma fuente, dos veces (recursión; BloodPDF 0.1.0)."""
    o = pagina_simple(b"BT /F1 40 Tf 50 50 Td (AA) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /Type3 /FontBBox [0 0 1000 1000] /FontMatrix [0.001 0 0 0.001 0 0] /FirstChar 65 "
            b"/LastChar 65 /Widths [1000] /Encoding << /Type /Encoding /Differences [65 /a] >> /CharProcs << /a 6 0 R >> "
            b"/Resources << /Font << /F1 5 0 R >> >> >>")
    o[6] = flujo(b"1000 0 d0 0 0 500 500 re f BT /F1 500 Tf (AA) Tj ET")
    return ensamblar(o, 1)


def cosida_propia():
    """Un degradado con una función cosida (tipo 3) que es su propia y única pieza (recursión; BloodPDF 0.1.0)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 500 0] "
                                         b"/Function 5 0 R >> >>")
    o[5] = b"<< /FunctionType 3 /Domain [0 1] /Functions [5 0 R] /Bounds [] /Encode [0 1] >>"
    return ensamblar(o, 1)


def exponente_enorme():
    """Un guion `1e999999999999`: PDF no admite exponentes, pero quien los lee multiplicando por diez tantas veces como diga
    no acaba nunca (BloodPDF 0.1.0, interp.blood)."""
    return ensamblar(pagina_simple(b"[1e999999999999] 0 d 5 w 100 100 m 400 400 l S 1 0 0 rg 50 50 100 100 re f"), 1)


def malla_sin_bits():
    """Una malla de triángulos sueltos (tipo 4) con todos sus /BitsPer... a 0: cada vértice ocupa cero bits, y el bucle que lee
    hasta que se acaben los datos no avanza (BloodPDF 0.1.0)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S 5 0 R >>")
    o[5] = flujo(bytes(range(200)), b"/ShadingType 4 /ColorSpace /DeviceRGB /BitsPerCoordinate 0 /BitsPerComponent 0 "
                                    b"/BitsPerFlag 0 /Decode [0 500 0 500 0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def _indice_cff(cosas):
    """Un INDEX de CFF, con desplazamientos de dos bytes."""
    off, cab = 1, b""
    for c in [*cosas, b""]:
        cab += struct.pack(">H", off)
        off += len(c)
    return struct.pack(">HB", len(cosas), 2) + cab + b"".join(cosas)


def lista_honda(n=1000000):
    """Un millón de listas, una dentro de otra, en un objeto y en el contenido. Quien las lee con una función que se llama a sí
    misma agota la pila (Tinta 0.3.1, `lex::next_val`)."""
    o = pagina_simple(b"BT " + b"[" * n + b"]" * n + b" TJ ET 0 0 1 rg 50 50 400 400 re f", extra_pagina=b"/Lista 5 0 R ")
    o[5] = b"[" * n + b"]" * n
    return ensamblar(o, 1)


def xref_ancho_cero():
    """xref stream con /W [0 0 0] y dos mil millones de entradas: cada una ocupa cero bytes, así que nunca faltan datos (Tinta
    0.3.1, xref.rs)."""
    o = {**pagina_simple(b"0 0 1 rg 50 50 400 400 re f")}
    out, _ = bytearray(b"%PDF-1.5\n%\xe2\xe3\xcf\xd3\n" + _COMENTARIO), None
    for num in sorted(o):
        out += b"%d 0 obj\n%s\nendobj\n" % (num, o[num])
    pos = len(out)
    out += (b"5 0 obj\n<< /Type /XRef /Size 2000000000 /Index [0 2000000000] /W [0 0 0] /Root 1 0 R /Length 0 >>\nstream\n\nendstream\nendobj\n"
            b"startxref\n%d\n%%%%EOF\n" % pos)
    return bytes(out)


def objstm_n_enorme():
    """Un object stream que dice llevar dos mil millones de objetos y lleva dos. Quien reserva sitio por lo que dice, no por
    lo que hay, se queda sin memoria (Tinta 0.3.1, KriptaPDF 1.0.0)."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    return construir_xrefstream({k: v for k, v in o.items() if k in (1, 4)}, {k: v for k, v in o.items() if k in (2, 3)}, dice=2000000000)


def predictor_columnas():
    """Imagen con /Predictor 15, 32 componentes de 16 bits y 2^28 columnas: cada fila ocupa 16 GB y solo hay cien bytes (Cota PDF
    0.1.8, Galgo)."""
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    d = zlib.compress(bytes(range(100)))
    o[5] = (b"<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 /ColorSpace /DeviceGray /Filter /FlateDecode "
            b"/DecodeParms << /Predictor 15 /Colors 32 /BitsPerComponent 16 /Columns 268435456 >> /Length %d >>\nstream\n%s\nendstream" % (len(d), d))
    return ensamblar(o, 1)


def final_blancos(n=1000000):
    """Un contenido que acaba en un operador y un millón de blancos: quien salta los blancos sin mirar dónde acaba el contenido lee
    fuera (BloodPDF 0.1.0, interp.blood)."""
    return ensamblar(pagina_simple(b"0 0 1 rg 50 50 400 400 re f" + b" " * n), 1)


def ancho_menos_uno():
    """Una imagen de /Width -1 y /Height -1, y otra en línea igual (BloodPDF 0.1.0, interp.blood). `mascara_negativa` lo hace en
    la /Mask."""
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q q 9 0 0 9 9 9 cm BI /W -1 /H -1 /BPC 8 /CS /G ID abcdefgh EI Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(bytes(range(64)), b"/Type /XObject /Subtype /Image /Width -1 /Height -1 /BitsPerComponent 8 /ColorSpace /DeviceGray ")
    return ensamblar(o, 1)


def type1_cortada():
    """Una fuente Type 1 cuyo texto se acaba justo detrás de `/Encoding`, y otra que se acaba en medio de un número: quien lee el
    siguiente token sin mirar dónde termina se sale (parrocha 0.1.5, BoquitaPDF 1.6)."""
    o = pagina_simple(b"BT /F1 100 Tf 50 50 Td (A) Tj /F2 100 Tf (A) Tj ET", recursos=b"/Font << /F1 5 0 R /F2 8 0 R >>")
    ini = b"%!PS-AdobeFont-1.0: X\n11 dict begin\n/FontName /X def\n/FontType 1 def\n"
    for n, texto in ((5, ini + b"/Encoding"), (8, ini + b"/FontMatrix [0.001 0 0 0.00123456789")):
        o[n] = (b"<< /Type /Font /Subtype /Type1 /BaseFont /X /FirstChar 65 /LastChar 65 /Widths [600] /FontDescriptor %d 0 R >>" % (n + 1))
        o[n + 1] = (b"<< /Type /FontDescriptor /FontName /X /Flags 32 /FontBBox [0 0 1000 1000] /ItalicAngle 0 /Ascent 800 "
                    b"/Descent 0 /CapHeight 700 /StemV 80 /FontFile %d 0 R >>" % (n + 2))
        o[n + 2] = b"<< /Length %d /Length1 %d /Length2 0 /Length3 0 >>\nstream\n%s\nendstream" % (len(texto), len(texto), texto)
    return ensamblar(o, 1)


def subrs_ramas():
    """Fuente CFF con nueve subrutinas en cadena, cada una de las cuales llama treinta veces a la siguiente: no pasa de la profundidad
    que permite la norma, pero son 30^9 llamadas (BoquitaPDF 3.2.1)."""
    num = lambda v: bytes([v + 139])
    llama = lambda k: num(k - 107) + b"\x0a"
    subrs = [llama(k + 1) * 30 + b"\x0b" for k in range(9)] + [num(1) + num(1) + b"\x05\x0b"]
    cff = _cff(num(0) + num(0) + b"\x15" + llama(0) + b"\x0e", subrs=_indice_cff(subrs))
    return _con_cff(b"", cff=cff)


def knockout_anidado(n=40):
    """Cuarenta grupos con knockout, uno dentro de otro. Quien dibuja dos veces cada uno (para la forma y para el color) hace
    2^40 dibujos (ZigZagPdf 0.1.5)."""
    o = pagina_simple(b"/G Do", recursos=b"/XObject << /G 5 0 R >>")
    for k in range(n):
        fin = k == n - 1
        o[5 + k] = flujo(b"0 0 1 rg 50 50 400 400 re f" if fin else b"/A gs 1 0 0 rg 10 10 300 300 re f /G Do",
                         b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Group << /S /Transparency /CS /DeviceRGB /K true >> /Resources << "
                         b"/ExtGState << /A << /ca 0.5 >> >> %s >> " % (b"" if fin else b"/XObject << /G %d 0 R >>" % (6 + k)))
    return ensamblar(o, 1)


def icc_alterno(n=20000):
    """Veinte mil cambios de color entre dos perfiles ICC de 256 KB que no valen: quien vuelve a leer el perfil en cada
    `cs` no acaba (Centollo 1.1.0, colors.rs)."""
    o = pagina_simple(b"/A cs 1 0 0 sc 0 0 1 1 re f /B cs 0 1 0 sc 1 1 1 1 re f\n" * (n // 2),
                      recursos=b"/ColorSpace << /A [/ICCBased 5 0 R] /B [/ICCBased 6 0 R] >>")
    for k, v in ((5, 1), (6, 2)):
        d = zlib.compress((struct.pack(">I", 1 << 18) + b"\0" * 32 + b"acsp").ljust(1 << 18, bytes([v])))
        o[k] = flujo_flate(d, b"/N 3 /Alternate /DeviceRGB ")
    return ensamblar(o, 1)


def curva_enorme():
    """Curvas de Bézier bajo una matriz de un billón, que cruzan la página: quien las parte en trozos de un píxel no acaba
    (Tinta 0.3.1, `flatten_cubic`)."""
    return ensamblar(pagina_simple(b"q 1000000000000 0 0 1000000000000 0 0 cm 0.00000000001 w 0 0 1 rg -1 -1 m -1 2 1 -2 1 1 c f "
                                   b"-1 -0.5 m 1 1 -1 1 1 -0.5 c S Q"), 1)


def _ruido(n):
    return random.Random("hostil-ruido:%s" % _COMENTARIO.decode("latin-1")).randbytes(n)


def sc_vacio():
    """Una página con dos contenidos: el primero es solo un `sc` sin operandos, y el segundo, largo. Quien lee los dos a la vez y da
    por hecho que hay un color puesto usa un puntero nulo (Legio 0.2.1, vuelo.c)."""
    o = pagina_simple(b"")
    r = _ruido(1200000)
    d = zlib.compress(b"\n".join(b"%d %d 3 3 re f" % (int.from_bytes(r[i:i + 3], "big") % 500, int.from_bytes(r[i + 3:i + 6], "big") % 500)
                                 for i in range(0, len(r), 3 * 2)) + b"\n%" + _ruido(4500000).replace(b"\n", b" ").replace(b"\r", b" "), 1)
    o[3] = b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << >> /Contents [4 0 R 5 0 R] >>"
    o[4] = flujo(b"sc\n")
    o[5] = flujo_flate(d)
    return ensamblar(o, 1)


def tj_diminuto(n=4800000):
    """Un solo `TJ` con casi cinco millones de letras de una diezmilésima de punto: quien guarda una pieza por letra antes de dibujar se
    queda sin memoria (Legio 0.2.1, vuelo.c)."""
    letras = _ruido(n).translate(bytes(65 + i % 26 + 32 * (i >> 7) for i in range(256)))
    o = pagina_simple(b"", recursos=b"/Font << /F1 5 0 R >>")
    o[4] = flujo_flate(zlib.compress(b"BT /F1 0.0001 Tf 50 50 Td [" + b"\n".join(b"(%s)" % letras[i:i + 4] for i in range(0, n, 4)) + b"] TJ ET", 1))
    o[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    return ensamblar(o, 1)


def flujo_repetido(n=40, mb=70):
    """El mismo contenido de 70 KB, que se infla hasta 70 MB de blancos, 40 veces en /Contents: 2,8 GB, si se guardan todos a la
    vez (Legio 0.2.1)."""
    o = pagina_simple(b"")
    o[3] = b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << >> /Contents [%s] >>" % (b"4 0 R " * n)
    o[4] = flujo_flate(zlib.compress(b" " * (mb << 20), 9))
    return ensamblar(o, 1)


def _jpx(siz, cod, paquetes=b"\x00" * 64, teselas=1, antes=b""):
    """Un JPEG 2000 sin cajas: SIZ, COD (niveles, bloque), QCD sin cuantificar y `teselas` teselas con los mismos paquetes."""
    seg = lambda marca, datos: marca + struct.pack(">H", 2 + len(datos)) + datos
    niveles, bloque = cod
    x = b"\xff\x4f" + antes + seg(b"\xff\x51", siz)
    x += seg(b"\xff\x52", bytes([0, 0, 0, 1, 0, niveles, bloque, bloque, 0, 1]))
    x += seg(b"\xff\x5c", bytes([0x40] + [8 << 3] * (3 * niveles + 1)))
    for t in range(teselas):
        x += seg(b"\xff\x90", struct.pack(">HIBB", t, 14 + len(paquetes), 0, 1)) + b"\xff\x93" + paquetes
    return x + b"\xff\xd9"


def _siz(x, y, xo, yo, tx, ty, comps=((7, 1, 1),), txo=0, tyo=0):
    return struct.pack(">H8IH", 0, x, y, xo, yo, tx, ty, txo, tyo, len(comps)) + b"".join(map(bytes, comps))


def jpx_tesela_vacia():
    """JPEG 2000 cuya imagen empieza (XOsiz) pasada la primera tesela entera, cosa que la norma prohíbe: a esa tesela le sale un
    ancho negativo, y las demás se colocan antes del principio de la reserva (Churro 2.1, Jpx.php)."""
    return _con_jpx(_jpx(_siz(2000, 1000, 1000, 0, 500, 1000), (0, 4), teselas=4))


def jpx_siz_doble():
    """JPEG 2000 con dos cabeceras SIZ: la segunda, de otro tamaño y con más componentes, llega con las cuentas ya hechas (Churro 2.1)."""
    otro = _siz(64, 64, 0, 0, 64, 64)
    antes = b"\xff\x51" + struct.pack(">H", 2 + len(otro)) + otro
    return _con_jpx(_jpx(_siz(4000, 4000, 0, 0, 500, 500, ((7, 1, 1),) * 80), (0, 4), antes=antes))


def jpx_bloques(ancho=1 << 14):
    """JPEG 2000 de 2^14 x 2^14 en una sola tesela, con diez niveles y bloques de 4 x 4: 2^24 bloques en unos cien bytes (Churro 2.1)."""
    return _con_jpx(_jpx(_siz(ancho, 1 << 14, 0, 0, ancho, 1 << 14), (10, 0)))


def jpx_submuestreo():
    """JPEG 2000 de 64 componentes, 63 de ellos con una muestra por cada 255 x 255 píxeles: ampliados todos, 6 GB (Churro 2.1)."""
    return _con_jpx(_jpx(_siz(10000, 10000, 0, 0, 10000, 10000, ((7, 1, 1),) + ((7, 255, 255),) * 63), (0, 4)))


def _con_jbig2(datos, w, h):
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(datos, b"/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 1 /ColorSpace /DeviceGray "
                        b"/Filter /JBIG2Decode " % (w, h))
    return ensamblar(o, 1)


def _segmento(n, tipo, datos, refs=b""):
    return struct.pack(">IBB", n, tipo, len(refs) << 5) + refs + b"\x01" + struct.pack(">I", len(datos)) + datos


_AT = bytes([3, 0xff, 0xfd, 0xff, 2, 0xfe, 0xfe, 0xfe])


def jbig2_region_enorme(lado=30000):
    """Una región genérica de 30.000 x 30.000 con cuatro bytes de datos: el descodificador aritmético sigue dando bits cuando se
    le acaban, así que nada la para salvo mirar si quedan datos (Churro 2.1)."""
    pagina = _segmento(0, 48, struct.pack(">IIIIBH", lado, lado, 0, 0, 0, 0))
    region = struct.pack(">IIIIB", lado, lado, 0, 0, 0) + b"\x00" + _AT + b"\x12\x34\x56\x78"
    return _con_jbig2(pagina + _segmento(1, 38, region), lado, lado)


def jbig2_simbolos_miles():
    """Un diccionario JBIG2 que dice traer dos mil millones de símbolos en cuatro bytes (Churro 2.1, goPDF)."""
    pagina = _segmento(0, 48, struct.pack(">IIIIBH", 64, 64, 0, 0, 0, 0))
    dicc = b"\x00\x00" + _AT + struct.pack(">II", 1, 2000000000) + b"\x12\x34\x56\x78"
    return _con_jbig2(pagina + _segmento(1, 0, dicc), 64, 64)


def tounicode_largo():
    """Un /ToUnicode con códigos de 24 cifras: leídos como números de coma flotante, sumar uno no los cambia y el tramo no se
    acaba nunca (Churro 2.1, Fuente.php)."""
    f = b"F" * 24
    cmap = (b"/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /X def /CMapType 2 def\n"
            b"1 begincodespacerange <0000> <FFFF> endcodespacerange\n2 beginbfrange\n<%s> <%s> <0041>\n<0000> <%s> <0041>\nendbfrange\n"
            b"endcmap end end" % (f, f, f))
    o = pagina_simple(b"BT /F1 24 Tf 80 420 Td <00410042> Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /Helvetica /Encoding /Identity-H /DescendantFonts [6 0 R] /ToUnicode 7 0 R >>"
    o[6] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /Helvetica /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
            b"/Supplement 0 >> /DW 600 /FontDescriptor 8 0 R >>")
    o[7] = flujo(cmap)
    o[8] = (b"<< /Type /FontDescriptor /FontName /Helvetica /Flags 32 /FontBBox [-166 -225 1000 931] /ItalicAngle 0 /Ascent 718 "
            b"/Descent -207 /CapHeight 718 /StemV 88 >>")
    return ensamblar(o, 1)


def ps4_copia_doble(n=40):
    """Función de tipo 4 que duplica la pila con cada `copy`: 1, 2, 4... hasta 2^40 números (Churro 2.1, Funcion.php)."""
    return _sombreado(b"{ " + b" ".join(b"%d copy" % (2 << k) for k in range(n)) + b" }")


def sin_endstream(n=60000):
    """60.000 streams sin `endstream`, ni xref, ni catálogo: quien los busca hasta el final del fichero por cada uno tarda el
    cuadrado (Churro 2.1, Pdf.php)."""
    return b"%PDF-1.7\n" + _COMENTARIO + b"".join(b"%d 0 obj << /Length 9 >> stream\nabc\nendobj\n" % k for k in range(1, n + 1)) + b"%%EOF\n"


def costura_pesada(n=100, mb=16):
    """Un degradado con una función de tipo 3 cuyas cien piezas son la misma función de tipo 0 de 16 MB: quien la descomprime cada
    vez infla 1,6 GB (Solstice 0.2.5, function/mod.rs)."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S 5 0 R >>")
    o[5] = b"<< /ShadingType 2 /ColorSpace /DeviceGray /Coords [0 0 500 0] /Function 6 0 R /Extend [true true] >>"
    o[6] = b"<< /FunctionType 3 /Domain [0 1] /Functions [%s] /Bounds [%s] /Encode [%s] >>" % (
        b"7 0 R " * n, b" ".join(b"%.6f" % (k / n) for k in range(1, n)), b"0 1 " * n)
    o[7] = flujo_flate(zlib.compress(b"\x80" * (mb << 20), 9),
                       b"/FunctionType 0 /Domain [0 1] /Range [0 1] /Size [%d] /BitsPerSample 8 " % (mb << 20))
    return ensamblar(o, 1)


def _mosaico(celda, matriz=b"1 0 0 1 0 0", lado=100):
    """La página entera rellena con un patrón de mosaico coloreado de `lado` unidades."""
    o = pagina_simple(b"/Pattern cs /P scn 0 0 500 500 re f", recursos=b"/Pattern << /P 5 0 R >>")
    o[5] = flujo_flate(zlib.compress(celda, 9), b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 %d %d] /XStep %d "
                       b"/YStep %d /Matrix [%s] /Resources << >> " % (lado, lado, lado, lado, matriz))
    return ensamblar(o, 1)


def mosaico_capas(n=60):
    """Un mosaico cuya celda es una pila de 60 triángulos opacos, uno dentro de otro, como un degradado hecho a capas: quien resta
    lo que tapa cada uno de los de debajo trabaja el doble con cada capa (Darkline 1.5.13, cell.rs)."""
    return _mosaico(b"".join(b"%.3f %.3f %.3f rg %d %d m %d %d l 50 %d l f\n" % (
        k / n, 1 - k / n, 0.5, 5 + k * 40 // n, 5 + k * 20 // n, 95 - k * 40 // n, 5 + k * 20 // n, 95 - k * 30 // n) for k in range(n)))


def mosaico_piezas(n=20000):
    """Un mosaico con 20.000 triángulos sueltos en la celda: quien baja un nivel de recursión por cada uno se queda sin pila
    (Darkline 1.5.13, cell.rs)."""
    return _mosaico(b"".join(b"%.2f 0.4 0.2 rg %.2f %.2f m %.2f %.2f l %.2f %.2f l f\n" % (
        k % 7 / 7, x, y, x + 0.5, y, x + 0.2, y + 0.5) for k in range(n) for x, y in [(k % 141 * 0.7, k // 141 * 0.7)]))


def mosaico_estirado():
    """Un mosaico de una millonésima de ancho y un millón de alto: por cada píxel pasan un millón de copias (Darkline 1.5.13)."""
    return _mosaico(b"1 0 0 rg 0 0 m 1 0 l 0 1 l f", b"0.000001 0 0 1000000 0 0", 1)


def funciones_abanico(niveles=4, n=32):
    """Cuatro funciones de tipo 3, cada una con 32 trozos que son la siguiente: un millón si se cargan una a una (Sangría 0.1.1, res.blood).
    `funciones_lista` lo hace con listas."""
    o = pagina_simple(b"/S sh", recursos=b"/Shading << /S 5 0 R >>")
    o[5] = b"<< /ShadingType 2 /ColorSpace /DeviceGray /Coords [0 0 500 0] /Function 6 0 R /Extend [true true] >>"
    for k in range(niveles):
        o[6 + k] = b"<< /FunctionType 3 /Domain [0 1] /Functions [%s] /Bounds [%s] /Encode [%s] >>" % (
            b"%d 0 R " % (7 + k) * n, b" ".join(b"%.4f" % (i / n) for i in range(1, n)), b"0 1 " * n)
    o[6 + niveles] = b"<< /FunctionType 2 /Domain [0 1] /C0 [0] /C1 [1] /N 1 >>"
    return ensamblar(o, 1)


def jpx_lado_enorme():
    """JPEG 2000 de 32.768 x 32.768 y ocho componentes en unos cien bytes, sin un solo paquete de verdad (Sangría 0.1.1, jpx.blood)."""
    return _con_jpx(_jpx(_siz(32768, 32768, 0, 0, 32768, 32768, ((7, 1, 1),) * 8), (0, 4)))


def jpx_teselas(n=96):
    """JPEG 2000 de 96 componentes y 65.025 teselas: quien copia los parámetros de cada componente en cada tesela gasta gigas (goPDF 0.1.5, jpx.go)."""
    return _con_jpx(_jpx(_siz(255, 255, 0, 0, 1, 1, ((7, 1, 1),) * n), (0, 4), paquetes=b"", teselas=60))


def jpeg_progresivo_enorme(lado=32767):
    """JPEG progresivo CMYK de 32.767 x 32.767, con una /Mask de color y casi sin datos: los coeficientes de una imagen progresiva se
    guardan todos hasta el final (Sangría 0.1.1, progressive.blood)."""
    seg = lambda marca, datos: marca + struct.pack(">H", 2 + len(datos)) + datos
    jpg = b"\xff\xd8" + seg(b"\xff\xdb", b"\0" + bytes([16] * 64))
    jpg += seg(b"\xff\xc2", struct.pack(">BHHB", 8, lado, lado, 4) + b"".join(bytes([k, 0x11, 0]) for k in (1, 2, 3, 4)))
    jpg += seg(b"\xff\xc4", b"\0" + bytes([1] + [0] * 15) + b"\0")
    jpg += seg(b"\xff\xda", b"\x04" + b"".join(bytes([k, 0]) for k in (1, 2, 3, 4)) + b"\0\0\0") + bytes(64) + b"\xff\xd9"
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(jpg, b"/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 8 /ColorSpace /DeviceCMYK "
                      b"/Mask [0 1 0 1 0 1 0 1] /Filter /DCTDecode " % (lado, lado))
    return ensamblar(o, 1)


def tounicode_rango():
    """Un /ToUnicode con un tramo de 4.300 millones de códigos, y un /W con extremos de nueve trillones: quien los recorre uno a uno
    no acaba (goPDF 0.1.5, aunicode.go y text.go)."""
    d = tounicode_largo().replace(b"/DW 600", b"/W [-9000000000000000000 9000000000000000000 500] /DW 600")
    viejo = d[d.index(b"2 beginbfrange"):d.index(b"endbfrange")]
    nuevo = b"2 beginbfrange\n<00000000> <FFFFFFFF> <0041>\n<0000> <FFFFFFFF> <0041>\n"
    return d.replace(viejo, nuevo + b" " * (len(viejo) - len(nuevo)))


def imagen_cruzada():
    """Una imagen de 1 x 65.536 con una /SMask de 65.536 x 1: ampliar las dos a la medida mayor son 68 GB (goPDF 0.1.5, image.go)."""
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    im = b"/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 8 /ColorSpace /DeviceGray "
    o[5] = flujo_flate(zlib.compress(bytes(65536), 9), im % (1, 65536) + b"/SMask 6 0 R ")
    o[6] = flujo_flate(zlib.compress(b"\x80" * 65536, 9), im % (65536, 1))
    return ensamblar(o, 1)


def glifos_cadena(niveles=7, n=9):
    """Una fuente TrueType con siete glifos compuestos en cadena, cada uno nueve veces el siguiente: 9^7 contornos (goPDF 0.1.5).
    `glifo_compuesto` se contiene a sí mismo; aquí no hay ciclo que cortar."""
    import conforme
    ttf, t = conforme.fuente_ttf_caja(), {}
    for k in range(struct.unpack(">H", ttf[4:6])[0]):
        nombre, _, pos, largo = struct.unpack(">4sIII", ttf[12 + 16 * k:28 + 16 * k])
        t[nombre] = ttf[pos:pos + largo]
    caja = t[b"glyf"][:struct.unpack(">3I", t[b"loca"][:12])[2]]
    caja += b"\0" * (-len(caja) % 4)
    compuesto = lambda hijo: struct.pack(">hhhhh", -1, -200, -300, 1200, 1200) + b"".join(
        struct.pack(">HHbb", 0x0002 | (0x20 if k < n - 1 else 0), hijo, k, k) for k in range(n))
    glifos = [b""] + [compuesto(k + 2) + b"\0" * (-(10 + 6 * n) % 4) for k in range(niveles)] + [caja]
    m, loca = len(glifos), [0]
    for g in glifos:
        loca.append(loca[-1] + len(g))
    t[b"glyf"], t[b"loca"] = b"".join(glifos), struct.pack(">%dI" % (m + 1), *loca)
    t[b"head"] = t[b"head"][:50] + b"\0\1" + t[b"head"][52:]
    t[b"maxp"] = t[b"maxp"][:4] + struct.pack(">H", m) + t[b"maxp"][6:]
    t[b"hhea"] = t[b"hhea"][:-2] + struct.pack(">H", m)
    t[b"hmtx"] = struct.pack(">Hh", 1000, 0) * m
    prog = conforme._sfnt(t)
    o = pagina_simple(b"BT /F1 300 Tf 100 100 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Caja /FirstChar 65 /LastChar 65 /Widths [1000] /Encoding "
            b"/WinAnsiEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /Caja /Flags 32 /FontBBox [-200 -300 1200 1200] /ItalicAngle 0 /Ascent "
            b"1200 /Descent -300 /CapHeight 1000 /StemV 80 /FontFile2 7 0 R >>")
    o[7] = flujo(prog, b"/Length1 %d " % len(prog))
    return ensamblar(o, 1)


def indice_menos_cinco():
    """Un xref stream con /Index [-5 10]: las primeras entradas caen antes de la tabla (goPDF 0.1.5, doc.go)."""
    d = indice_desborde()
    return d.replace(b"/Index [0 2147483647]", b"/Index [-5 10]       ")


def mosaico_inmenso():
    """Un mosaico de paso 1 y /BBox de dos mil millones de lado: cada celda pinta en billones de vecinas, y contarlas desborda
    (goPDF 0.1.5, pattern.go)."""
    o = pagina_simple(b"/Pattern cs /P scn 0 0 500 500 re f", recursos=b"/Pattern << /P 5 0 R >>")
    o[5] = flujo(b"0 0.6 0.3 rg 0 0 m 1 0 l 0 1 l f", b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 "
                 b"/BBox [-2000000000 -2000000000 2000000000 2000000000] /XStep 1 /YStep 1 /Resources << >> ")
    return ensamblar(o, 1)


def tinta_falla():
    """PDF válido: una imagen de dos tintas cuya función de tinte divide por cero en los píxeles a cero (y con todo a uno, que
    es lo que se suele probar, no). Quien al fallar vuelve a leer la imagen, y vuelve a fallar, desborda la pila (Centollo
    1.6.0, images.rs)."""
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(zlib.compress(bytes(range(0, 256, 8)) * 2), b"/Type /XObject /Subtype /Image /Width 8 /Height 4 /BitsPerComponent 8 "
                 b"/Filter /FlateDecode /ColorSpace [/DeviceN [/Una /Otra] /DeviceRGB 6 0 R] ")
    o[6] = flujo(b"{ pop 1 exch div dup dup }", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def cifrado_abanico(n=1500):
    """Un /Encrypt con mil quinientas claves de más, todas la misma referencia a un diccionario con otras tantas, y así tres
    veces: quien lo copia entero antes de mirarlo hace tres mil millones de copias (Centollo 1.6.0, protection.rs)."""
    abanico = lambda k: b" ".join(b"/K%d %d 0 R" % (i, k) for i in range(n))
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    o[5] = b"<< /Filter /Standard /V 2 /R 3 /Length 128 /P -4 /O <%s> /U <%s> %s >>" % (b"00" * 32, b"00" * 32, abanico(6))
    o[6], o[7], o[8] = b"<< %s >>" % abanico(7), b"<< %s >>" % abanico(8), b"<< /A 1 >>"
    return ensamblar(o, 1, extra=b"/Encrypt 5 0 R /ID [<00><00>] ")


def sin_endobj(n=60000):
    """60.000 streams con `endstream` y sin `endobj` ni un /Length que valga: quien busca el final de cada uno hasta el del
    fichero tarda el cuadrado (Centollo 1.6.0, salvage.rs)."""
    return (b"%PDF-1.7\n" + _COMENTARIO + b"".join(b"%d 0 obj << /Length 0 0 R >> stream\nabc\nendstream\n" % k
                                                  for k in range(1, n + 1)) + b"%%EOF\n")


def form_rejilla(n=1500):
    """PDF válido: un Form con 4.200 cuadraditos en un path, usado mil quinientas veces. Quien repasa la página entera por cada
    relleno, ocupe lo que ocupe, no acaba (Centollo 1.6.0, winding.rs)."""
    o = pagina_simple(b"0 0 1 rg\n" + b"\n".join(b"q 1 0 0 1 %d %d cm /X Do Q" % (i % 40 * 7, i // 40 * 7) for i in range(n)),
                      recursos=b"/XObject << /X 5 0 R >>")
    o[5] = flujo(b"\n".join(b"%d %d 1 1 re" % (i % 70 * 3, i // 70 * 3) for i in range(4200)) + b"\nf",
                 b"/Type /XObject /Subtype /Form /BBox [-600 -600 1200 1200] /Resources << >> ")
    return ensamblar(o, 1)


def guiones_gruesos(n=6600):
    """PDF válido: la misma línea, de dos páginas de grosor y con guiones de dos centésimas de punto, miles de veces en un
    trazo. Cada guion toca todas las filas, y quien los guarda sueltos no acaba (H1st0ry PDF 0.1.5, stroke.rs)."""
    o = pagina_simple(b"0 0 1 RG 1000 w [.016 .016] 0 d\n" + b"0 250 m 500 250 l\n" * n + b"S")
    return ensamblar(o, 1)


def resaltado_lista(n=65536):
    """Una anotación Highlight sin /AP cuyos 65.536 /QuadPoints son la misma lista de 8.100 números. Quien lee la lista
    entera cada vez y no suelta la copia pide decenas de GB (KriptaPDF «The Two Towers», kripta_anot_dibujadas.inc)."""
    o = pagina_simple(b"0 0 1 rg 50 50 150 150 re f", extra_pagina=b"/Annots [5 0 R] ")
    o[5] = (b"<< /Type /Annot /Subtype /Highlight /Rect [250 250 450 450] /C [1 1 0] /QuadPoints [" + b"6 0 R " * n + b"] >>")
    o[6] = b"[" + b"0 " * 8100 + b"]"
    return ensamblar(o, 1)


def bbox_repetida(n=100000):
    """Un Form con la /BBox en otro objeto, una lista de 8.100 números, usado cien mil veces (KriptaPDF «The Two Towers»,
    bp_render.c: cada lectura se queda en memoria hasta el final de la página)."""
    o = pagina_simple(b"", recursos=b"/XObject << /X 5 0 R >>")
    o[4] = flujo_flate(zlib.compress(b"0 0 1 rg 50 50 150 150 re f\n" + b"/X Do " * n, 9))
    o[5] = flujo(b"", b"/Type /XObject /Subtype /Form /BBox 6 0 R /Resources << >> ")
    o[6] = b"[0 0 1 1 " + b"0 " * 8100 + b"]"
    return ensamblar(o, 1)


def funciones_listas(n=256):
    """Un degradado cuya /Function es una lista de 256 veces la misma lista, y así cinco niveles: 256^5 visitas para quien
    las cuenta una a una, aunque no se pinte (reader-core 0.5.1, work_limits.rs)."""
    o = pagina_simple(b"0 0 1 rg 50 50 150 150 re f", recursos=b"/Shading << /S << /ShadingType 2 /ColorSpace /DeviceGray "
                                                              b"/Coords [0 0 100 0] /Function 5 0 R >> >>")
    for k in range(5):
        o[5 + k] = b"[" + b"%d 0 R " % (6 + k) * n + b"]"
    o[10] = b"<< /FunctionType 2 /Domain [0 1] /N 1 >>"
    return ensamblar(o, 1)


def color_largo(mb=8):
    """PDF válido: un Form que pone un color con 8 MB de blancos antes del `scn` y luego guarda el estado 4.096 veces. Quien
    guarda el texto del color y lo copia en cada `q` pide 32 GB (reader-core 0.5.1, graphics.rs). El sombreado de tipo 1, sin
    usar, es lo que le hace ir por ahí."""
    o = pagina_simple(b"0 0 1 rg 50 50 150 150 re f /X Do",
                      recursos=b"/Shading << /S << /ShadingType 1 /ColorSpace /DeviceRGB /Matrix [50 0 0 50 0 0] /Function 5 0 R >> >> "
                               b"/XObject << /X 6 0 R >>")
    o[5] = flujo(b"{ pop pop 0 1 0 }", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] ")
    c = b"/Cs cs 0 0 0" + b" " * (mb << 20) + b"scn\n" + b"q " * 4096 + b"Q " * 4096
    o[6] = flujo_flate(zlib.compress(c, 9), b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] "
                                            b"/Resources << /ColorSpace << /Cs /DeviceRGB >> >> ")
    return ensamblar(o, 1)


def guiones_mosaico(largo=10 ** 9):
    """PDF válido: `guion_lejano`, dentro de la celda de un mosaico y con un modo de fusión. Quien acota los guiones de la
    página y de sus Forms no mira los de las celdas (reader-core 0.5.1, pdf_fast.rs, `needs_geometry_device`)."""
    o = pagina_simple(b"/G gs /Pattern cs /P scn 0 0 100 100 re f",
                      recursos=b"/ExtGState << /G << /BM /Multiply >> >> /Pattern << /P 5 0 R >>")
    o[5] = flujo(b"[3 2] 0 d 1 w 0 40 m %d 60 l S" % largo,
                 b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 100 100] /XStep 100 /YStep 100 "
                 b"/Resources << >> ")
    return ensamblar(o, 1)


def marcas_abiertas(n=3000000):
    """PDF válido: tres millones de `BMC` anidados y, dentro, tres millones de `n`. Quien repasa todas las marcas abiertas en
    cada operador, por si alguna oculta, tarda el cuadrado (reader-core 0.5.1, graphics.rs, `is_hidden`)."""
    o = pagina_simple(b"", recursos=b"/Shading << /S << /ShadingType 1 /ColorSpace /DeviceRGB /Matrix [50 0 0 50 0 0] /Function 5 0 R >> >>")
    o[4] = flujo_flate(zlib.compress(b"0 0 1 rg 50 50 150 150 re f\n" + b"/a BMC " * n + b"n " * n + b"EMC " * n, 9))
    o[5] = flujo(b"{ pop pop 0 1 0 }", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def jpx_niveles():
    """JPEG 2000 de 3000 x 3000 cuyo COD dice cinco niveles, y cero el COC de la tesela para la primera componente: las tres se
    mezclan (RCT) con un número de subbandas distinto (Anacleto)."""
    seg = lambda marca, datos: marca + struct.pack(">H", 2 + len(datos)) + datos
    x = b"\xff\x4f" + seg(b"\xff\x51", _siz(3000, 3000, 0, 0, 3000, 3000, ((7, 1, 1),) * 3))
    x += seg(b"\xff\x52", bytes([0, 0, 0, 1, 1, 5, 4, 4, 0, 1])) + seg(b"\xff\x5c", bytes([0x40] + [0x48] * 16))
    d = seg(b"\xff\x53", bytes([0, 0, 0, 4, 4, 0, 1])) + b"\xff\x93" + b"\0" * 4000
    x += struct.pack(">HHHIBB", 0xff90, 10, 0, len(d) + 12, 0, 1) + d + b"\xff\xd9"
    o = pagina_simple(b"q 500 0 0 500 0 0 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(x, b"/Type /XObject /Subtype /Image /Width 3000 /Height 3000 /BitsPerComponent 8 /ColorSpace /DeviceRGB /Filter /JPXDecode ")
    return ensamblar(o, 1)


def bbox_nombre(n=100000):
    """`bbox_repetida`, con un nombre al final de la lista: el arreglo de antes solo valía para las listas de números
    (KriptaPDF)."""
    o = pagina_simple(b"", recursos=b"/XObject << /X 5 0 R >>")
    o[4] = flujo_flate(zlib.compress(b"0 0 1 rg 50 50 150 150 re f\n" + b"/X Do " * n, 9))
    o[5] = flujo(b"", b"/Type /XObject /Subtype /Form /BBox 6 0 R /Resources << >> ")
    o[6] = b"[0 0 1 1 " + b"0 " * 8100 + b"/X]"
    return ensamblar(o, 1)


def funciones_rangos():
    """Un degradado de tipo 1 con tres funciones, las dos primeras de una salida y la tercera de cuatro: quien reserva sitio
    para lo que da la primera escribe fuera con la última (Fiuu-Boom)."""
    o = pagina_simple(b"/S0 sh", recursos=b"/Shading << /S0 << /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] "
                                          b"/Function [5 0 R 5 0 R 6 0 R] >> >>")
    o[5] = flujo(b"{pop}", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1] ")
    o[6] = flujo(b"{pop}", b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def icc_repetido(n=200000):
    """PDF válido: un perfil ICC de 4 MB, bueno, y doscientos mil `cs` seguidos que lo eligen. `icc_alterno` va con dos perfiles
    que no valen; aquí basta con no volver a leer el mismo (Solstice)."""
    xyz = lambda *v: b"XYZ \0\0\0\0" + b"".join(struct.pack(">i", round(x * 65536)) for x in v)
    marcas = [(b"rXYZ", xyz(.5151, .2412, -.0011)), (b"gXYZ", xyz(.2919, .6922, .0419)), (b"bXYZ", xyz(.1572, .0666, .7841)),
              (b"wtpt", xyz(.9642, 1, .8249))]
    marcas += [(k, b"curv\0\0\0\0" + struct.pack(">IH", 1, 563) + b"\0\0") for k in (b"rTRC", b"gTRC", b"bTRC")]
    marcas.append((b"zzzz", b"text" + b"\0" * (4 * 1024 * 1024 - 2000)))
    tabla, datos = b"", b""
    for k, v in marcas:
        tabla += k + struct.pack(">II", 132 + 12 * len(marcas) + len(datos), len(v))
        datos += v
    icc = (struct.pack(">I", 132 + len(tabla) + len(datos)) + b"\0\0\0\0\x02\x10\0\0mntrRGB XYZ " + b"\0" * 12 + b"acsp" + b"\0" * 28
           + struct.pack(">iii", 63190, 65536, 54061) + b"\0" * 48 + struct.pack(">I", len(marcas)) + tabla + datos)
    o = pagina_simple(b"", recursos=b"/ColorSpace << /C 5 0 R >>")
    o[4] = flujo_flate(zlib.compress(b"0 0 1 rg 50 50 150 150 re f " + b"/C cs " * n, 9))
    o[5] = b"[/ICCBased 6 0 R]"
    o[6] = flujo_flate(zlib.compress(icc, 9), b"/N 3 /Alternate /DeviceRGB ")
    return ensamblar(o, 1)


def _en_objstm(dic, datos, num=2):
    """Una página cuyo objeto `num` está en un object stream con ese diccionario y esos datos, ya filtrados."""
    o = pagina_simple(b"0 0 1 rg 50 50 400 400 re f")
    o[3] = b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources 5 0 R /Contents 4 0 R >>"
    o[5] = b"<< >>"
    del o[num]
    o[10] = flujo(datos, b"/Type /ObjStm /N 1 /First 4 " + dic + b" ")
    out, off = bytearray(HEADER), {}
    for n in sorted(o):
        off[n] = len(out)
        out += b"%d 0 obj\n%s\nendobj\n" % (n, o[n])
    x = off[11] = len(out)
    ent = b"".join(struct.pack(">BIH", 2, 10, 0) if n == num else struct.pack(">BIH", 1, off[n], 0) if n in off else b"\0" * 7
                   for n in range(12))
    out += b"11 0 obj\n%s\nendobj\nstartxref\n%d\n%%%%EOF\n" % (flujo(ent, b"/Type /XRef /Size 12 /W [1 4 2] /Root 1 0 R "), x)
    return bytes(out)


def runlength_cuatro():
    """Un object stream con cuatro RunLengthDecode seguidos: 4 KB que se inflan por 64 en cada paso, hasta 69 GB
    (lectorJavaPhpero)."""
    return _en_objstm(b"/Filter [" + b"/RunLengthDecode " * 4 + b"]", b"\x81" * 4096)


def objstm_predictor():
    """Un object stream con filas de 2^24 columnas y 32 componentes para el predictor, y nueve bytes de datos
    (lectorJavaPhpero). `predictor_columnas` lo hace en una imagen."""
    return _en_objstm(b"/Filter /FlateDecode /DecodeParms << /Predictor 12 /Columns 16777216 /Colors 32 /BitsPerComponent 8 >>",
                      zlib.compress(b"\0" + b"2 0 << >>"))


def diccionario_hondo(n=30000000):
    """Treinta millones de `<<` anidados en un object stream de 58 KB: `lista_honda`, con diccionarios y sin cerrar
    (lectorJavaPhpero)."""
    return _en_objstm(b"/Filter /FlateDecode", zlib.compress(b"5 0 " + b"<<" * n, 9), num=5)


def ccitt_filas():
    """Un fax de 2^20 columnas y 2^28 filas con tres bytes de datos: quien rellena las filas que faltan no acaba
    (lectorJavaPhpero)."""
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(b"\x00\x10\x01", b"/Type /XObject /Subtype /Image /Width 1048576 /Height 268435456 /BitsPerComponent 1 /ColorSpace "
                 b"/DeviceGray /Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns 1048576 >> ")
    return ensamblar(o, 1)


def jbig2_exporta_nada():
    """Un diccionario JBIG2 de un símbolo cuyas tandas de exportación son todas de largo cero: la cuenta no avanza nunca
    (lectorJavaPhpero, kret)."""
    pagina = _segmento(0, 48, struct.pack(">IIIIBH", 64, 64, 0, 0, 0, 0))
    dicc = b"\0\0" + _AT + struct.pack(">II", 1, 1) + bytes.fromhex("94a8ba7fff7fffac")
    return _con_jbig2(pagina + _segmento(1, 0, dicc), 64, 64)


def jbig2_region_lejos():
    """Una región JBIG2 colocada en x = 2^31 - 8: al sumarle el ancho, desborda y parece que cae dentro (kret, bp_jbig2.c)."""
    pagina = _segmento(0, 48, struct.pack(">IIIIBH", 64, 64, 0, 0, 0, 0))
    region = struct.pack(">IIIIB", 16, 1, 0x7FFFFFF8, 0, 4) + b"\0" + _AT + b"\x12\x34\x56\x78"
    return _con_jbig2(pagina + _segmento(1, 38, region), 64, 64)


def _num_t1(v):
    return bytes([v + 139])


def _con_type1(letra):
    """Una página con una A de una fuente Type 1 cuyo programa, tras `hsbw`, es `letra`. Lleva nueve subrutinas en cadena, cada una
    diez veces la siguiente."""
    def cifra(d, r):
        out = bytearray()
        for b in d:
            out.append(b ^ (r >> 8))
            r = ((out[-1] + r) * 52845 + 22719) & 0xFFFF
        return bytes(out)
    num = _num_t1
    cs = lambda c: cifra(b"\0" * 4 + c, 4330)
    pon = lambda cab, c, fin: cab + b" %d RD " % len(c) + c + fin
    subrs = b"".join(pon(b"dup %d" % i, cs((num(i + 1) + b"\x0a") * 10 + b"\x0b" if i < 8 else num(1) + num(1) + b"\x05\x0b"), b" NP\n")
                     for i in range(9))
    hsbw = num(0) + num(100) + b"\x0d"
    privada = (b"dup /Private 8 dict dup begin /RD {string currentfile exch readstring pop} executeonly def /ND {def} def /NP {put} def "
               b"/lenIV 4 def /BlueValues [] def /Subrs 9 array\n" + subrs + b"ND\n2 index /CharStrings 2 dict dup begin\n"
               + pon(b"/.notdef", cs(hsbw + b"\x0e"), b" ND\n") + pon(b"/A", cs(hsbw + letra + b"\x0e"), b" ND\n")
               + b"end end readonly put put dup /FontName get exch definefont pop mark currentfile closefile\n")
    clara = (b"%!PS-AdobeFont-1.0: X\n11 dict begin /FontName /X def /PaintType 0 def /FontType 1 def /FontMatrix [0.001 0 0 0.001 0 0] "
             b"readonly def /Encoding 256 array 0 1 255 {1 index exch /.notdef put} for dup 65 /A put readonly def /FontBBox "
             b"{0 0 1000 1000} readonly def currentdict end currentfile eexec\n")
    cifrada, cola = cifra(b"abcd" + privada, 55665), b"\n" + (b"0" * 64 + b"\n") * 8 + b"cleartomark\n"
    o = pagina_simple(b"BT /F1 24 Tf 80 420 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /X /FirstChar 65 /LastChar 65 /Widths [600] /FontDescriptor 6 0 R >>"
    o[6] = (b"<< /Type /FontDescriptor /FontName /X /Flags 4 /FontBBox [0 0 1000 1000] /ItalicAngle 0 /Ascent 800 /Descent 0 "
            b"/CapHeight 700 /StemV 80 /FontFile 7 0 R >>")
    o[7] = flujo(clara + cifrada + cola, b"/Length1 %d /Length2 %d /Length3 %d " % (len(clara), len(cifrada), len(cola)))
    return ensamblar(o, 1)


def type1_subrs():
    """Una fuente Type 1 con nueve subrutinas en cadena, cada una diez veces la siguiente: 10^9 llamadas (kret). `subrs_ramas` lo
    hace en CFF."""
    return _con_type1((_num_t1(0) + b"\x0a") * 10)


def tt_prep_bucle():
    """Una fuente TrueType cuyo programa `prep` salta siempre hacia atrás, con instrucciones que recorren una zona vacía: quien
    cuenta las instrucciones y no lo que hace cada una no acaba (goPDF 0.1.7)."""
    ttf = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "NotoSans-Regular.ttf"), "rb").read()
    t = {}
    for k in range(struct.unpack(">H", ttf[4:6])[0]):
        nombre, _, pos, largo = struct.unpack(">4sIII", ttf[12 + 16 * k:28 + 16 * k])
        t[nombre] = ttf[pos:pos + largo]
    for nombre in (b"GSUB", b"GPOS", b"GDEF", b"cvt ", b"gasp"):
        t.pop(nombre, None)
    t[b"fpgm"], t[b"prep"] = b"\x2d" * 16384, bytes.fromhex("B00013B9FFFA0000371C")
    cab, datos = struct.pack(">IHHHH", 0x10000, len(t), 128, 3, 16 * len(t) - 128), b""
    for nombre in sorted(t):
        cab += struct.pack(">4sIII", nombre, 0, 12 + 16 * len(t) + len(datos), len(t[nombre]))
        datos += t[nombre] + b"\0" * (-len(t[nombre]) % 4)
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f BT /F 48 Tf 50 250 Td (Hola) Tj ET", recursos=b"/Font << /F 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /TrueType /BaseFont /Noto /FirstChar 32 /LastChar 126 /Widths [" + b"600 " * 95
            + b"] /Encoding /WinAnsiEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /Noto /Flags 32 /FontBBox [0 -200 1000 900] /ItalicAngle 0 /Ascent 900 "
            b"/Descent -200 /CapHeight 700 /StemV 80 /FontFile2 7 0 R >>")
    o[7] = flujo_flate(zlib.compress(cab + datos, 9), b"/Length1 %d " % len(cab + datos))
    return ensamblar(o, 1)


def un_bloque(mb=24):
    """`bomba_flate` en un solo bloque Deflate: 24 MB que se inflan a 25 GB. Quien solo mira el tope entre bloque y bloque no lo ve
    nunca (goPDF 0.1.7, Teseo en Blood)."""
    bits = []
    pon = lambda v, n: bits.extend(v >> i & 1 for i in range(n))                    # los campos, de menor a mayor
    cod = lambda v, n: bits.extend(v >> i & 1 for i in reversed(range(n)))          # los códigos, al revés
    for v, n in ((1, 1), (2, 2), (286 - 257, 5), (2 - 1, 5), (18 - 4, 4)):
        pon(v, n)
    for k in (16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1):
        pon(2 if k in (18, 1, 2, 0) else 0, 3)
    largo = lambda k: cod({0: 0, 1: 1, 2: 2, 18: 3}[k], 2)
    ceros = lambda n: (largo(18), pon(n - 11, 7))
    largo(2)                    # el literal 0, con dos bits
    ceros(138)
    ceros(117)
    largo(2)                    # el fin de bloque, con dos
    ceros(28)
    for _ in range(3):          # la copia de 258 y las dos distancias, con uno
        largo(1)
    cod(2, 2)                   # un cero, y desde ahí copias de 258 a distancia uno: cada par de bits a cero, una
    while len(bits) % 8:
        bits += [0, 0]
    z = bytes(sum(b << i for i, b in enumerate(bits[k:k + 8])) for k in range(0, len(bits), 8))
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(b"\x78\x9c" + z + b"\0" * (mb << 20) + b"\x03\0\0\0\0", b"/Type /XObject /Subtype /Image /Width 8 /Height 8 "
                 b"/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode ")
    return ensamblar(o, 1)


def tinta_dominio():
    """Una imagen de dos tintas cuya función de tinte dice tener tres entradas: quien reparte los píxeles según lo que dice la
    función, y no el espacio de color, se sale (goPDF 0.1.7)."""
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(zlib.compress(bytes(range(256)) * 2048), b"/Type /XObject /Subtype /Image /Width 512 /Height 512 /BitsPerComponent 8 "
                 b"/Filter /FlateDecode /ColorSpace [/DeviceN [/A /B] /DeviceRGB 6 0 R] ")
    o[6] = flujo(b"{2 copy pop}", b"/FunctionType 4 /Domain [0 1 0 1 0 1] /Range [0 1 0 1 0 1] ")
    return ensamblar(o, 1)


def recortes_disjuntos():
    """PDF válido: dos recortes redondos que no se tocan, uno detrás de otro. No queda nada que pintar, y las filas que tienen
    en común son menos que ninguna (Solstice 0.3.0, raster.rs)."""
    def circulo(x, y, r):
        k = 0.5523 * r
        p = [(x + r, y), (x + r, y + k), (x + k, y + r), (x, y + r), (x - k, y + r), (x - r, y + k), (x - r, y),
             (x - r, y - k), (x - k, y - r), (x, y - r), (x + k, y - r), (x + r, y - k), (x + r, y)]
        par = lambda a: b"%.3f %.3f " % a
        return par(p[0]) + b"m " + b"".join(b"".join(map(par, p[i:i + 3])) + b"c " for i in (1, 4, 7, 10)) + b"h W n "
    return ensamblar(pagina_simple(b"0 0 1 rg 20 20 60 60 re f q " + circulo(250, 100, 60) + circulo(250, 400, 60)
                                   + b"1 0 0 rg 0 0 500 500 re f Q 0 1 0 rg 420 420 60 60 re f"), 1)


def tt_compuesto_bucle(n=1000):
    """Una fuente TrueType con cien letras de mil piezas, y en cada pieza un programa que salta siempre hacia atrás. Se llama
    DFKaiShu, una de las que hay que montar con sus programas para que salgan bien: el tope por programa se multiplica por las
    piezas (PelicanoPDF 0.2.0)."""
    t = _tablas_noto(b"GSUB", b"GPOS", b"GDEF", b"gasp", b"name")
    cuantos = struct.unpack(">H", t[b"maxp"][4:6])[0]
    if struct.unpack(">h", t[b"head"][50:52])[0]:
        loca = struct.unpack(">%dI" % (cuantos + 1), t[b"loca"])
    else:
        loca = [2 * v for v in struct.unpack(">%dH" % (cuantos + 1), t[b"loca"])]
    glifos = [t[b"glyf"][a:b] for a, b in zip(loca, loca[1:])]
    prog = bytes.fromhex("B8FFFD1C")
    glifos[-1] = (struct.pack(">hhhhhHH", 1, 0, 0, 500, 500, 3, len(prog)) + prog + b"\x01" * 4
                  + struct.pack(">8h", 0, 500, 0, -500, 0, 0, 500, 0))
    piezas = b"".join(struct.pack(">HHhh", 0x23 if i < n - 1 else 0x03, cuantos - 1, 0, 0) for i in range(n))
    for k in range(30, 130):
        glifos[k] = struct.pack(">hhhhh", -1, 0, 0, 500, 500) + piezas
    glyf, pos = b"", []
    for x in glifos:
        pos.append(len(glyf))
        glyf += x + b"\0" * (-len(x) % 4)
    t[b"glyf"], t[b"loca"] = glyf, struct.pack(">%dI" % (cuantos + 1), *pos, len(glyf))
    t[b"head"] = t[b"head"][:50] + b"\0\1" + t[b"head"][52:]
    t[b"maxp"] = t[b"maxp"][:26] + struct.pack(">HH", 64, n) + t[b"maxp"][30:]
    letras = bytes(range(65, 91)) + bytes(range(97, 123))
    return _con_ttf(t, b"DFKaiShu-SB-Estd-BF", b"BT /F 20 Tf 50 250 Td (" + letras + b") Tj ET")


def _tablas_noto(*fuera):
    """Las tablas de la Noto Sans de fuentes/, menos las de `fuera`."""
    ttf = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "fuentes", "NotoSans-Regular.ttf"), "rb").read()
    t = {}
    for k in range(struct.unpack(">H", ttf[4:6])[0]):
        nombre, _, pos, largo = struct.unpack(">4sIII", ttf[12 + 16 * k:28 + 16 * k])
        if nombre not in fuera:
            t[nombre] = ttf[pos:pos + largo]
    return t


def _con_ttf(t, nombre, contenido, lejos={}):
    """Una página con una fuente TrueType hecha con esas tablas. `lejos` pone a mano el sitio y el largo de alguna."""
    cab, datos = struct.pack(">IHHHH", 0x10000, len(t), 128, 3, 16 * len(t) - 128), b""
    for k in sorted(t):
        cab += struct.pack(">4sIII", k, 0, *lejos.get(k, (12 + 16 * len(t) + len(datos), len(t[k]))))
        datos += t[k] + b"\0" * (-len(t[k]) % 4)
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f " + contenido, recursos=b"/Font << /F 5 0 R >>")
    o[5] = (b"<< /Type /Font /Subtype /TrueType /BaseFont /" + nombre + b" /FirstChar 32 /LastChar 126 /Widths ["
            + b"600 " * 95 + b"] /Encoding /WinAnsiEncoding /FontDescriptor 6 0 R >>")
    o[6] = (b"<< /Type /FontDescriptor /FontName /" + nombre + b" /Flags 32 /FontBBox [0 -200 1000 900] /ItalicAngle 0 "
            b"/Ascent 900 /Descent -200 /CapHeight 700 /StemV 80 /FontFile2 7 0 R >>")
    o[7] = flujo_flate(zlib.compress(cab + datos, 9), b"/Length1 %d " % len(cab + datos))
    return ensamblar(o, 1)


def forms_cruzados(n=12000):
    """PDF válido: doce mil Forms cuyos recursos nombran a otros doce mil, y solo se dibuja uno. Quien los recorre todos antes de
    pintar, para saber qué usan, hace 144 millones de visitas (Solstice 0.4.0)."""
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f /G Do", recursos=b"/XObject << /G 5 0 R >>")
    o[5] = flujo(b"1 0 0 rg 100 100 300 300 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] "
                 b"/Group << /S /Transparency /I true >> /Resources 6 0 R ")
    for k in (0, 1):
        o[6 + k] = b"<< /XObject << " + b" ".join(b"/X%d %d 0 R" % (i, 8 + k * n + i) for i in range(n)) + b" >> >>"
    for i in range(n):
        o[8 + i] = flujo(b"n", b"/Type /XObject /Subtype /Form /BBox [0 0 9 9] /Resources 7 0 R ")
        o[8 + n + i] = flujo(b"n", b"/Type /XObject /Subtype /Form /BBox [0 0 9 9] /Resources << >> ")
    return ensamblar(o, 1)


def _con_jpeg(jpg, w, h, espacio=b"/DeviceRGB"):
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(jpg, b"/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent 8 /ColorSpace %s "
                 b"/Filter /DCTDecode " % (w, h, espacio))
    return ensamblar(o, 1)


def _seg_jpeg(marca, datos):
    return b"\xff" + bytes([marca]) + struct.pack(">H", 2 + len(datos)) + datos


def _marco_jpeg(marca, w, h, factores):
    return _seg_jpeg(marca, struct.pack(">BHHB", 8, h, w, len(factores)) + b"".join(bytes([k + 1, f, 0]) for k, f in enumerate(factores)))


_JPEG_TABLAS = (b"\xff\xd8" + _seg_jpeg(0xDB, b"\0" + bytes([16] * 64))
                + _seg_jpeg(0xC4, b"\0" + bytes([0, 2] + [0] * 14) + b"\0\1") + _seg_jpeg(0xC4, b"\x10" + bytes([0, 2] + [0] * 14) + b"\0\1"))


def jpeg_dos_marcos():
    """Un JPEG progresivo con dos cabeceras de marco: la primera, de 16 x 16, y tras un barrido otra de 4.096 x 4.096. Quien reserva con
    la primera y descodifica con la segunda se sale (Thorpedf 1.1.0)."""
    barrido = _seg_jpeg(0xDA, b"\1\1\0" + b"\0\0\0") + b"\x55" * 64
    return _con_jpeg(_JPEG_TABLAS + _marco_jpeg(0xC2, 16, 16, [0x11]) + barrido + _marco_jpeg(0xC2, 4096, 4096, [0x11]) + barrido
                     + b"\x55" * 4096 + b"\xff\xd9", 16, 16, b"/DeviceGray")


def jpeg_muestreo():
    """Un JPEG con el primer componente a 4 x 4 y los otros dos a 3 x 1 y 1 x 3: son factores legales que casi nadie escribe, y quien
    reserva para 2 x 2 se sale (Thorpedf 1.1.0)."""
    barrido = _seg_jpeg(0xDA, b"\3\1\0\2\0\3\0" + b"\0\x3f\0") + b"\x55" * 4096
    return _con_jpeg(_JPEG_TABLAS + _marco_jpeg(0xC0, 100, 100, [0x44, 0x31, 0x13]) + barrido + b"\xff\xd9", 100, 100)


def a85_zetas(millones=300):
    """Un contenido Flate cuyo resultado es ASCII85 con 300 millones de `z`, y cada una son cuatro bytes a cero: 300 kilobytes que
    se hacen 1,2 gigas en dos pasos (Thorpedf 1.1.0)."""
    z = zlib.compressobj(9)
    b = b"".join(z.compress(b"z" * 1000000) for _ in range(millones)) + z.compress(b"~>") + z.flush()
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f")
    o[4] = flujo(b, b"/Filter [/FlateDecode /ASCII85Decode] ")
    return ensamblar(o, 1)


def predictor_desborda():
    """Un predictor PNG con 2^29 colores de ocho bits y ocho columnas: el ancho de la fila en bits, 2^35, da cero en 32 bits
    (Thorpedf 1.1.0)."""
    o = pagina_simple(b"0 0 1 rg 20 20 60 60 re f q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo_flate(zlib.compress(bytes(range(256)) * 16), b"/Type /XObject /Subtype /Image /Width 8 /Height 8 /BitsPerComponent 8 "
                       b"/ColorSpace /DeviceRGB /DecodeParms << /Predictor 15 /Colors 536870912 /BitsPerComponent 8 /Columns 8 >> ")
    return ensamblar(o, 1)


def objeto_da_la_vuelta():
    """El /Contents de la página es el objeto 4.294.967.300, que en 32 bits es el 4; y el 4 es una lista que se apunta a sí misma con
    otro número igual de grande (Thorpedf 1.1.0)."""
    o = pagina_simple(b"")
    o[3] = b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources << >> /Contents 4294967300 0 R >>"
    o[4] = b"[4294967300 0 R 5 0 R 8589934596 0 R]"
    o[5] = flujo(b"0 0 1 rg 20 20 60 60 re f")
    return ensamblar(o, 1)


def jbig2_mmr_quieto():
    """Una región JBIG2 en MMR, de 4.096 filas, con todos los datos a cero: no hay ningún código que empiece así, y quien no cuenta
    con ello ni avanza ni sale (Thorpedf 1.1.0)."""
    pagina = _segmento(0, 48, struct.pack(">IIIIBH", 4096, 4096, 0, 0, 0, 0))
    return _con_jbig2(pagina + _segmento(1, 38, struct.pack(">IIIIB", 4096, 4096, 0, 0, 0) + b"\1" + b"\0" * 64), 4096, 4096)


def ocmd_cadena(n=100000):
    """Contenido opcional: cien mil OCMD, cada uno con el siguiente en su /OCGs. No es un ciclo, así que recordar los ya visitados no
    basta: quien baja por la cadena se queda sin pila (GraimitoPDF 0.1.3, layers.rs)."""
    o = pagina_simple(b"/OC /X BDC 0 0 1 rg 50 50 400 400 re f EMC", recursos=b"/Properties << /X 7 0 R >>")
    o[1] = b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [6 0 R] /D << /BaseState /ON /Order [6 0 R] >> >> >>"
    o[6] = b"<< /Type /OCG /Name (Capa) >>"
    for k in range(7, 7 + n):
        o[k] = b"<< /Type /OCMD /OCGs %d 0 R >>" % (k + 1)
    o[7 + n] = b"<< /Type /OCMD /OCGs 6 0 R >>"
    return ensamblar(o, 1)


def jbig2_citado(lado=8192, veces=1000):
    """Una región JBIG2 de texto que cita mil veces el mismo diccionario, con un solo símbolo de 8.192 × 8.192: quien copia los
    símbolos por cada cita pide 64 GB con dos kilobytes (GraimitoPDF 0.1.3, jbig2.rs)."""
    pagina = _segmento(0, 48, struct.pack(">IIIIBH", 64, 64, 0, 0, 0, 0))
    mmr = b"\xff" * (lado // 8)                                                    # cada fila blanca, un bit: V0
    antes = "11111" + format(lado - 76, "032b") + "111110" + format(lado - 75, "032b") + "111111" + "110" + format(len(mmr) - 272, "016b")
    antes += "0" * (-len(antes) % 8)
    despues = "00000" + "00001" + "000000"                                         # exporta: cero no, uno sí
    datos = int(antes, 2).to_bytes(len(antes) // 8, "big") + mmr + int(despues, 2).to_bytes(2, "big")
    dicc = _segmento(1, 0, b"\0\1" + struct.pack(">II", 1, 1) + datos)
    texto = struct.pack(">IIIIB", 64, 64, 0, 0, 0) + b"\0\0" + struct.pack(">I", 1) + bytes(64)
    cita = (struct.pack(">IBI", 2, 6, 0xE0000000 | veces) + bytes((veces + 8) // 8) + b"\1" * veces + b"\1"
            + struct.pack(">I", len(texto)) + texto)
    return _con_jbig2(pagina + dicc + cita, 64, 64)


# Tanda del 27-12-2026: fallos vistos al revisar los PRs n.º 128 a 150.

_AZUL = b"0 0 1 rg 20 20 60 60 re f "
_HOLA = b"BT /F 48 Tf 50 250 Td (Hola) Tj ET"
_DO = b"q 400 0 0 400 50 50 cm /I Do Q"


def _repetido(antes, trozo, veces, despues=b""):
    """zlib de `antes`, `veces` veces `trozo` y `despues`, sin tenerlo entero en memoria."""
    c = zlib.compressobj(9)
    x = [c.compress(antes)] + [c.compress(trozo) for _ in range(veces)] + [c.compress(despues), c.flush()]
    return b"".join(x)


def _imagen(datos, w, h, bits=8, mas=b"/Filter /FlateDecode "):
    return flujo(datos, b"/Type /XObject /Subtype /Image /Width %d /Height %d /BitsPerComponent %d /ColorSpace /DeviceGray %s"
                 % (w, h, bits, mas))


def _form(contenido, recursos=b"", mas=b"", lado=500):
    return flujo_flate(zlib.compress(contenido, 9), b"/Type /XObject /Subtype /Form /BBox [0 0 %d %d] /Resources << %s >> %s"
                       % (lado, lado, recursos, mas))


_GRUPO = b"/Group << /S /Transparency /CS /DeviceGray /I true >> "


def jpeg_de_mas(mb=300):
    """Un JPEG de 8 × 8 seguido de 300 MB de ceros, todo dentro de un Flate de 300 KB (Fiuu-Boom 0.4.0)."""
    j = _JPEG_TABLAS + _marco_jpeg(0xC0, 8, 8, [0x11]) + _seg_jpeg(0xDA, b"\1\1\0\0\x3f\0")
    o = pagina_simple(_AZUL + _DO, recursos=b"/XObject << /I 5 0 R >>")
    o[5] = _imagen(_repetido(j, bytes(1 << 20), mb), 8, 8, mas=b"/Filter [/FlateDecode /DCTDecode] ")
    return ensamblar(o, 1)


def blancos_dobles(gb=6):
    """Contenido con dos Flate seguidos: 10 KB que se inflan a 6 GB de blancos tras un cuadrado (Fiuu-Boom 0.4.0). El Flate de
    dentro se monta repitiendo un bloque ya comprimido; le falta la suma final, que nadie llega a leer."""
    c = zlib.compressobj(9, zlib.DEFLATED, -15)
    blancos = b" " * (1 << 24)
    antes = b"\x78\x9c" + c.compress(_AZUL) + c.flush(zlib.Z_FULL_FLUSH) + c.compress(blancos) + c.flush(zlib.Z_FULL_FLUSH)
    bloque = c.compress(blancos) + c.flush(zlib.Z_FULL_FLUSH)
    o = pagina_simple(b"")
    o[4] = flujo(_repetido(antes, bloque * 64, gb, b"\x03\0\0\0\0\0"), b"/Filter [/FlateDecode /FlateDecode] ")
    return ensamblar(o, 1)


def cff_experta(n=65000):
    """Una fuente CFF de 65.000 glifos con la codificación Expert: quien busca cada nombre recorriéndolos todos no acaba
    (Fiuu-Boom 0.4.0)."""
    glifos = struct.pack(">HB", n, 3) + b"".join((i + 1).to_bytes(3, "big") for i in range(n + 1)) + b"\x0e" * n
    charset = b"\x01" + b"".join(struct.pack(">HB", 1400 + i % 100, 0) for i in range(n - 1))
    f = _cff(None, letras=glifos, charset=charset, mas_top=b"\x1d\0\0\0\1\x10")
    o = pagina_simple(_AZUL + b"BT /F1 300 Tf 100 100 Td (A) Tj ET", recursos=b"/Font << /F1 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type1 /BaseFont /X /FirstChar 0 /LastChar 255 /Widths [%s] /FontDescriptor 6 0 R >>" % (b"600 " * 256)
    o[6] = (b"<< /Type /FontDescriptor /FontName /X /Flags 4 /FontBBox [0 0 1000 1000] /ItalicAngle 0 /Ascent 800 "
            b"/Descent 0 /CapHeight 700 /StemV 80 /FontFile3 7 0 R >>")
    o[7] = flujo_flate(zlib.compress(f, 9), b"/Subtype /Type1C ")
    return ensamblar(o, 1)


def trazos_tenues(n=2000):
    """PDF válido: dos mil veces la misma línea, más gruesa que la página y con guiones de una milésima: quinientos millones
    de guiones que tapan la página entera (Centollo 1.9.0)."""
    o = pagina_simple(b"")
    o[4] = flujo_flate(zlib.compress(b"1000 w [.001 .001] 0 d 0 0 1 RG " + b"0 250 m 500 250 l S " * n, 9))
    return ensamblar(o, 1)


def patrones_formularios(patrones=96, forms=31):
    """PDF válido: 96 mosaicos en cadena, y cada uno llega al siguiente a través de 31 Forms. Quien mide la profundidad por
    separado se queda sin pila (emiPDF 1.0.0)."""
    o, n, ps = pagina_simple(b""), 5, []
    for k in range(patrones):
        c, r = (b"/Pattern cs /P scn 1 1 7 7 re f", b"/Pattern << /P %d 0 R >>" % ps[-1]) if k else (b"1 0 0 rg 1 1 7 7 re f", b"")
        for _ in range(forms):
            o[n] = flujo(c, b"/Type /XObject /Subtype /Form /BBox [0 0 10 10] /Resources << %s >> " % r)
            c, r, n = b"/F Do", b"/XObject << /F %d 0 R >>" % n, n + 1
        o[n] = flujo(c, b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 10 10] /XStep 10 /YStep 10 "
                        b"/Resources << %s >> " % r)
        ps.append(n)
        n += 1
    base = pagina_simple(_AZUL + b"/Pattern cs " + b"".join(b"/P%d scn " % i for i in range(patrones)) + b"100 100 300 300 re f",
                         recursos=b"/Pattern << " + b"".join(b"/P%d %d 0 R " % x for x in enumerate(ps)) + b">>")
    o[3], o[4] = base[3], base[4]
    return ensamblar(o, 1)


def t1_othersubr():
    """Una letra Type 1 que llama a `callothersubr` con menos mil argumentos: quien los resta de la pila la hace crecer
    (OrwinkPDF 0.1.1)."""
    return _con_type1(b"\xff" + struct.pack(">i", -1000) + _num_t1(3) + b"\x0c\x10\x0c\x0c")


def _noto():
    return _tablas_noto(b"GSUB", b"GPOS", b"GDEF")


def tt_tabla_lejos():
    """TrueType cuya tabla `head` empieza en 0xFFFFFFF0 y mide 32: la suma da la vuelta en 32 bits y pasa por buena
    (OrwinkPDF 0.1.1)."""
    return _con_ttf(_noto(), b"L", _HOLA, {b"head": (0xFFFFFFF0, 32)})


def _cmap_de(subtabla, pos=12):
    return struct.pack(">HHHHI", 0, 1, 3, 10, pos) + subtabla


def cmap12_vuelta():
    """`cmap` de formato 12 cuyo grupo acaba en 0xFFFFFFFF: quien cuenta con enteros de 32 bits no termina (OrwinkPDF 0.1.1)."""
    grupo = struct.pack(">HHIII", 12, 0, 28, 0, 1) + struct.pack(">III", 0xFFFEFFFF, 0xFFFFFFFF, 1)
    return _con_ttf({**_noto(), b"cmap": _cmap_de(grupo)}, b"C12", _HOLA)


def cmap_lejos():
    """`cmap` cuya subtabla empieza en 0xFFFFFFFC (OrwinkPDF 0.1.1)."""
    return _con_ttf({**_noto(), b"cmap": _cmap_de(bytes(64), 0xFFFFFFFC)}, b"CL", _HOLA)


def jpeg_huffman_muchos():
    """JPEG cuya tabla de Huffman dice tener 255 códigos de un bit (OrwinkPDF 0.1.1)."""
    j = (b"\xff\xd8" + _seg_jpeg(0xDB, b"\0" + bytes([16] * 64)) + _seg_jpeg(0xC4, b"\0" + bytes([255] + [0] * 15) + bytes(range(255)))
         + _seg_jpeg(0xC4, b"\x10" + bytes([0, 2] + [0] * 14) + b"\0\1"))
    return _con_jpeg(j + _marco_jpeg(0xC0, 64, 64, [0x11]) + _seg_jpeg(0xDA, b"\1\1\0\0\x3f\0") + b"\x55" * 512 + b"\xff\xd9",
                     64, 64, b"/DeviceGray")


def jpeg_tabla_quince():
    """JPEG cuyo barrido pide las tablas de Huffman 15 y 15, cuando solo puede haber cuatro (OrwinkPDF 0.1.1)."""
    return _con_jpeg(_JPEG_TABLAS + _marco_jpeg(0xC0, 64, 64, [0x11]) + _seg_jpeg(0xDA, b"\1\1\xff\0\x3f\0") + b"\x55" * 512 + b"\xff\xd9",
                     64, 64, b"/DeviceGray")


def jpeg_espectro():
    """JPEG progresivo cuyo barrido va del coeficiente 1 al 255, cuando un bloque tiene 64 (OrwinkPDF 0.1.1)."""
    j = (b"\xff\xd8" + _seg_jpeg(0xDB, b"\0" + bytes([16] * 64)) + _seg_jpeg(0xC4, b"\0" + bytes([0, 2] + [0] * 14) + b"\0\1")
         + _seg_jpeg(0xC4, b"\x10" + bytes([0, 2] + [0] * 14) + b"\1\xf0"))
    return _con_jpeg(j + _marco_jpeg(0xC2, 64, 64, [0x11]) + _seg_jpeg(0xDA, b"\1\1\0\0\0\0") + b"\x55" * 64
                     + _seg_jpeg(0xDA, b"\1\1\0\1\xff\0") + b"\x55" * 2048 + b"\xff\xd9", 64, 64, b"/DeviceGray")


def jpeg_progresivos(n=48, lado=8192):
    """PDF válido: 48 imágenes que son el mismo JPEG progresivo de 8.192 × 8.192, dibujadas en 12 puntos. Quien decodifica por
    adelantado las guarda todas a la vez (H1st0ry 0.1.13)."""
    ceros = bytes((lado // 8) ** 2 // 8)
    j = (_JPEG_TABLAS + _marco_jpeg(0xC2, lado, lado, [0x11]) + _seg_jpeg(0xDA, b"\1\1\0\0\0\0") + ceros
         + _seg_jpeg(0xDA, b"\1\1\0\1\x3f\0") + ceros + b"\xff\xd9")
    o = pagina_simple(_AZUL + b"".join(b"q 12 0 0 12 %d %d cm /I%d Do Q " % (100 + i % 8 * 14, 100 + i // 8 * 14, i) for i in range(n)),
                      recursos=b"/XObject << " + b"".join(b"/I%d %d 0 R " % (i, 5 + i) for i in range(n)) + b">>")
    for i in range(n):
        o[5 + i] = _imagen(j, lado, lado, mas=b"/Filter /DCTDecode ")
    return ensamblar(o, 1)


def icc_lejos():
    """Perfil ICC cuyas etiquetas están en 0xFFFFFFEC y miden 20 bytes: la suma da cero en 32 bits (OrwinkPDF 0.1.1)."""
    icc = struct.pack(">I", 400) + b"\0\0\0\0\x02\x10\0\0mntrRGB XYZ " + bytes(12) + b"acsp" + bytes(88) + struct.pack(">I", 2)
    icc += b"".join(k + struct.pack(">II", 0xFFFFFFEC, 20) for k in (b"rXYZ", b"gXYZ"))
    o = pagina_simple(_AZUL + b"/C cs 1 0 0 sc 100 100 200 200 re f", recursos=b"/ColorSpace << /C [/ICCBased 5 0 R] >>")
    o[5] = flujo(icc.ljust(400, b"\0"), b"/N 3 /Alternate /DeviceRGB ")
    return ensamblar(o, 1)


def icc_alternativa():
    """Un ICCBased vacío cuyo /Alternate es una lista sin nada dentro (sanguina 0.1.8)."""
    o = pagina_simple(_AZUL + b"/C cs 1 0 0 sc 100 100 200 200 re f", recursos=b"/ColorSpace << /C [/ICCBased 5 0 R] >>")
    o[5] = flujo(b"", b"/N 3 /Alternate 6 0 R ")
    o[6] = b"[]"
    return ensamblar(o, 1)


def w2_tope():
    """Texto vertical cuyo /W2 da la métrica de un solo CID, el entero más grande que cabe en 64 bits: contar hasta él no acaba
    (OrwinkPDF 0.1.1)."""
    t = _noto()
    cab, datos = struct.pack(">IHHHH", 0x10000, len(t), 128, 3, 16 * len(t) - 128), b""
    for k in sorted(t):
        cab += struct.pack(">4sIII", k, 0, 12 + 16 * len(t) + len(datos), len(t[k]))
        datos += t[k] + b"\0" * (-len(t[k]) % 4)
    o = pagina_simple(_AZUL + b"BT /F 48 Tf 250 400 Td <00240025> Tj ET", recursos=b"/Font << /F 5 0 R >>")
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /W2 /Encoding /Identity-V /DescendantFonts [8 0 R] >>"
    o[6] = (b"<< /Type /FontDescriptor /FontName /W2 /Flags 4 /FontBBox [0 -200 1000 900] /ItalicAngle 0 /Ascent 900 "
            b"/Descent -200 /CapHeight 700 /StemV 80 /FontFile2 7 0 R >>")
    o[7] = flujo_flate(zlib.compress(cab + datos, 9), b"/Length1 %d " % len(cab + datos))
    o[8] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /W2 /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
            b"/Supplement 0 >> /CIDToGIDMap /Identity /DW 600 /FontDescriptor 6 0 R "
            b"/W2 [9223372036854775807 9223372036854775807 -1000 500 880] >>")
    return ensamblar(o, 1)


def codigos_rangos(n=200000):
    """PDF válido: una fuente cuyo CMap declara doscientos mil rangos de códigos, y un texto de cien mil letras: veinte mil millones
    de comparaciones para quien los prueba uno a uno (Lince 0.4.0)."""
    rangos = [b"<%08X> <%08X>" % (0x01000000 + 2 * k, 0x01000000 + 2 * k) for k in range(n - 1)] + [b"<0000> <00FF>"]
    cmap = (b"/CIDInit /ProcSet findresource begin 12 dict begin begincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
            b"/Supplement 0 >> def\n/CMapName /C def /CMapType 1 def\n"
            + b"".join(b"%d begincodespacerange\n%s\nendcodespacerange\n" % (len(rangos[k:k + 100]), b"\n".join(rangos[k:k + 100]))
                       for k in range(0, n, 100))
            + b"1 begincidrange <0000> <00FF> 0 endcidrange\nendcmap CMapName currentdict /CMap defineresource pop end end")
    o = pagina_simple(b"", recursos=b"/Font << /F 5 0 R >>")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"BT /F 1 Tf 50 250 Td <" + b"0024" * 100000 + b"> Tj ET", 9))
    o[5] = b"<< /Type /Font /Subtype /Type0 /BaseFont /C /Encoding 6 0 R /DescendantFonts [7 0 R] >>"
    o[6] = flujo_flate(zlib.compress(cmap, 9), b"/Type /CMap /CMapName /C /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
                                               b"/Supplement 0 >> ")
    o[7] = (b"<< /Type /Font /Subtype /CIDFontType2 /BaseFont /C /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) "
            b"/Supplement 0 >> /CIDToGIDMap /Identity /DW 600 >>")
    return ensamblar(o, 1)


def smask_ramas(niveles=14):
    """PDF válido: catorce grupos en cadena, y cada uno pinta dos veces con el siguiente de máscara suave: 2^14 dibujos para quien
    no guarda la máscara (Lince 0.4.0, OrwinkPDF 0.1.1)."""
    o = pagina_simple(_AZUL + b"/A gs 100 100 300 300 re f", recursos=b"/ExtGState << /A 5 0 R >>")
    for k in range(niveles):
        ult = k == niveles - 1
        o[5 + 2 * k] = b"<< /SMask << /S /Luminosity /G %d 0 R >> >>" % (6 + 2 * k)
        o[6 + 2 * k] = _form(b"1 g 100 100 300 300 re f" if ult else b"1 g " + b"/A gs 100 100 300 300 re f " * 2,
                             b"" if ult else b"/ExtGState << /A %d 0 R >>" % (7 + 2 * k), _GRUPO)
    return ensamblar(o, 1)


def smask_miles(n=3000):
    """PDF válido: la misma máscara suave elegida una vez y tres mil rectángulos grandes pintados con ella (Lince 0.4.0)."""
    o = pagina_simple(b"", recursos=b"/ExtGState << /A << /SMask << /S /Luminosity /G 5 0 R >> >> >>")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"/A gs " + b"100 100 250 250 re f " * n, 9))
    o[5] = _form(b"1 g 0 0 500 500 re f", mas=_GRUPO)
    return ensamblar(o, 1)


def smask_fuera():
    """PDF válido: una máscara de alfa cuyo grupo cae entero fuera de la página (Tinta 0.5.0)."""
    o = pagina_simple(_AZUL + b"/G gs 100 100 300 300 re f", recursos=b"/ExtGState << /G << /SMask << /S /Alpha /G 5 0 R >> >> >>")
    o[5] = flujo(b"0 g 750 50 200 400 re f", b"/Type /XObject /Subtype /Form /BBox [750 50 950 450] /Group << /S /Transparency >> ")
    return ensamblar(o, 1)


def mosaico_lejisimos():
    """PDF válido: un mosaico cuya /BBox empieza en 10^30 y cuyo paso es de 10 (Tinta 0.5.0)."""
    o = pagina_simple(_AZUL + b"/Pattern cs /P scn 100 100 300 300 re f", recursos=b"/Pattern << /P 5 0 R >>")
    o[5] = flujo(b"0 0 5 5 re f", b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [1%s 0 2%s 10] /XStep 10 /YStep 10 "
                                  b"/Resources << >> " % (b"0" * 30, b"0" * 30))
    return ensamblar(o, 1)


def recursos_comunes(n=12):
    """PDF válido: doce Forms y un mosaico que comparten con la página un solo /Resources, el que los nombra a todos. Quien los
    recorre sin apuntar los vistos da 13! vueltas o no acaba (Tinta 0.5.0)."""
    o = pagina_simple(_AZUL + b"/F0 Do /Pattern cs /P scn 200 200 200 200 re f")
    o[3] = b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 500 500] /Resources 5 0 R /Contents 4 0 R >>"
    o[5] = b"<< /Pattern << /P 6 0 R >> /XObject << %s >> >>" % b"".join(b"/F%d %d 0 R " % (i, 7 + i) for i in range(n))
    o[6] = flujo(b"0 0 5 5 re f", b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 10 10] /XStep 10 /YStep 10 "
                                  b"/Resources 5 0 R ")
    for i in range(n):
        o[7 + i] = flujo(b"100 100 50 50 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Resources 5 0 R ")
    return ensamblar(o, 1)


def recursos_repetidos(n=100000, claves=40000):
    """PDF válido: un Form diminuto dibujado cien mil veces, con un /Resources de cuarenta mil claves: cuatro mil millones de
    entradas para quien lo lee en cada uso (Darkline 1.6.1)."""
    o = pagina_simple(b"", recursos=b"/XObject << /X 5 0 R >>")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"/X Do " * n, 9))
    o[5] = flujo(b"0 0 1 1 re f", b"/Type /XObject /Subtype /Form /BBox [0 0 1 1] /Resources 6 0 R ")
    o[6] = b"<< " + b"".join(b"/K%d %d " % (i, i) for i in range(claves)) + b">>"
    return ensamblar(o, 1)


def forms_diez_nombres(niveles=15, ruido=3 << 20):
    """PDF válido: quince Forms en cadena, cada uno con diez nombres para el siguiente y sin dibujar ninguno, bajo un grupo con tres
    megas de comentario. Recorrer los recursos por ramas son 10^14 visitas (ZigZagPdf 0.1.11)."""
    r = random.Random(5)
    o = pagina_simple(_AZUL + b"/G Do", recursos=b"/XObject << /G 5 0 R >>")
    o[5] = _form(b"% " + bytes(r.choices(b"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", k=ruido))
                 + b"\n1 0 0 rg 100 100 300 300 re f", b"/XObject << /F 6 0 R >>", _GRUPO)
    for i in range(niveles):
        o[6 + i] = _form(b"", b"" if i == niveles - 1 else b"/XObject << " + b"".join(b"/F%d %d 0 R " % (j, 7 + i) for j in range(10)) + b">>")
    return ensamblar(o, 1)


def grupo_dos_veces(n=100000):
    """PDF válido: un grupo que solo coloca dos veces el mismo Form, de cien mil trazos (H1st0ry 0.1.10)."""
    o = pagina_simple(_AZUL + b"/G Do", recursos=b"/XObject << /G 5 0 R >>")
    o[5] = _form(b"q /F Do Q q .5 0 0 .5 0 0 cm /F Do Q", b"/XObject << /F 6 0 R >>", _GRUPO)
    o[6] = _form(b".2 w " + b"".join(b"%d %d m %d %d l S " % (x % 487, x % 449, x * 7 % 487, x * 5 % 449) for x in range(n)))
    return ensamblar(o, 1)


def ida_y_vuelta(curvas=4096, usos=10):
    """PDF válido: un trazo que va y vuelve cuatro mil veces por el mismo arco, dentro de un Form que se dibuja veinte veces con
    diez grosores (Darkline 1.6.1)."""
    k, r = .5523, 200
    p = [50 + r, 50, 50 + r, 50 + r * k, 50 + r * k, 50 + r, 50, 50 + r]
    ida, vuelta = p[2:], [p[4], p[5], p[2], p[3], p[0], p[1]]
    c = lambda v: b" ".join(b"%.1f" % x for x in v) + b" c "
    o = pagina_simple(_AZUL + b" ".join(b"%.3f w /F Do /F Do" % (.5 + i * .001) for i in range(usos)), recursos=b"/XObject << /F 5 0 R >>")
    o[5] = flujo_flate(zlib.compress(b"%.1f %.1f m " % (p[0], p[1]) + c(ida) + (c(vuelta) + c(ida)) * (curvas // 2) + b"S", 9),
                       b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] ")
    return ensamblar(o, 1)


def triangulos_largos(n=5000, zigzag=5000):
    """PDF válido: un solo path con cinco mil agujas que cruzan la página y cuatro zigzags de cinco mil lados de arriba abajo
    (ZigZagPdf 0.1.10)."""
    r, ps = random.Random(5), []
    for _ in range(n):
        x, y, a, b = (r.random() * 500 for _ in range(4))
        ps.append(b"%.2f %.2f m %.2f %.2f l %.2f %.2f l h " % (x, y, a, b, x + .05, y + .05))
    for _ in range(4):
        ps.append(b"0 0 m " + b"".join(b"%.2f %d l " % (r.random() * 500, 500 * (i & 1)) for i in range(zigzag)) + b"h ")
    o = pagina_simple(b"")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"0 g " + b"".join(ps) + b"f", 9))
    return ensamblar(o, 1)


def recorte_miles(n=30000):
    """PDF válido: un recorte de treinta mil lados y, dentro, treinta mil rectángulos (Cove 0.1.0)."""
    o = pagina_simple(b"", recursos=b"/XObject << /F 5 0 R >>")
    o[4] = flujo(_AZUL + b"/F Do")
    o[5] = _form(b"100 100 m " + b"".join(b"%d %.3f l " % (100 + i % 300, 100 + (i * 7919 % n) * 300 / n) for i in range(n))
                 + b"W n 1 0 0 rg " + b"100 100 3 3 re f " * n)
    return ensamblar(o, 1)


def recorte_bajo_cero(n=250000):
    """PDF válido: un recorte en rombo que baja de y = 0 y doscientos cincuenta mil cuadraditos dentro (Cove 0.1.0, clip.rs)."""
    r = random.Random(3)
    o = pagina_simple(b"")
    o[4] = flujo_flate(zlib.compress(b"q 250 -100 m 475 250 l 250 475 l 25 250 l h W n 1 0 0 rg 0 0 500 500 re f 0 g " + b"".join(
        b"%.1f %.1f 1.5 1.5 re f " % (r.uniform(0, 500), r.uniform(0, 500)) for _ in range(n)) + b"Q " + _AZUL, 9))
    return ensamblar(o, 1)


def capas_mosaico(n=40):
    """PDF válido: 40 veces la página entera con un mosaico de 2.000 puntos de lado que se repite cada 300 y lleva un degradado:
    casi tres mil celdas grandes (Lince 0.4.0)."""
    o = pagina_simple(_AZUL + b"/Pattern cs " + b"/P scn 0 0 500 500 re f " * n, recursos=b"/Pattern << /P 5 0 R >>")
    o[5] = flujo(b"/S sh", b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /BBox [0 0 2000 2000] /XStep 300 /YStep 300 "
                           b"/Resources << /Shading << /S << /ShadingType 2 /ColorSpace /DeviceRGB /Coords [0 0 2000 0] /Extend [true true] "
                           b"/Function << /FunctionType 2 /Domain [0 1] /C0 [1 0 0] /C1 [0 0 1] /N 1 >> >> >> >> ")
    return ensamblar(o, 1)


def bi_repetido(n=1000000):
    """Un millón de `BI ID` sin su `EI`: quien busca cada cierre hasta el final del contenido recorre medio billón de bytes
    (OrwinkPDF 0.1.1)."""
    o = pagina_simple(b"")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"BI ID x " * n, 9))
    return ensamblar(o, 1)


def bi_admiraciones(n=20000):
    """Veinte mil imágenes en línea de un píxel cuyo ASCII85 son dos admiraciones sin cierre (LeyendaPDF 0.8.6)."""
    o = pagina_simple(b"")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"BI /W 1 /H 1 /BPC 8 /CS /G /F /A85 ID !! EI " * n, 9))
    return ensamblar(o, 1)


def rayas_finas(w=1001, h=64000, usos=33):
    """PDF válido: una imagen de un bit con una raya cada dos filas, 64.000 filas aplastadas en un punto y dibujada 33 veces
    (LeyendaPDF 0.8.6)."""
    fila = (w + 7) // 8
    o = pagina_simple(_AZUL + b"".join(b"q 300 0 0 1 100 %d cm /I Do Q " % (100 + 9 * k) for k in range(usos)),
                      recursos=b"/XObject << /I 5 0 R >>")
    o[5] = _imagen(zlib.compress((bytes(fila) + b"\xff" * fila) * (h // 2), 9), w, h, 1)
    return ensamblar(o, 1)


def runlength_gigante(lado=1 << 16):
    """PDF válido: una imagen gris de 65.536 × 65.536, 4 GB, con Flate y RunLength: 65 KB en el fichero (LeyendaPDF 0.8.6)."""
    o = pagina_simple(_AZUL + _DO, recursos=b"/XObject << /I 5 0 R >>")
    o[5] = _imagen(_repetido(b"", b"\x81\x00" * (1 << 19), lado * lado // (128 << 19)), lado, lado,
                   mas=b"/Filter [/FlateDecode /RunLengthDecode] ")
    return ensamblar(o, 1)


def ccitt_ampliado(lado=80000):
    """Un fax de 80.000 × 80.000 con diez mil bytes de datos, ampliado hasta que en la página cabe un trozo (sanguina 0.1.8)."""
    o = pagina_simple(_AZUL + b"q 200000 0 0 200000 100 100 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = _imagen(b"\xff" * (lado // 8), lado, lado, 1, b"/Filter /CCITTFaxDecode /DecodeParms << /K -1 /Columns %d /Rows %d >> " % (lado, lado))
    return ensamblar(o, 1)


def gs_lista_larga(usos=8000, largo=50000):
    """Un /ExtGState cuyos guiones son una lista de cincuenta mil números, elegido ocho mil veces: cuatrocientos millones de copias
    (sanguina 0.1.8)."""
    o = pagina_simple(b"", recursos=b"/ExtGState << /G << /D [5 0 R 0] >> >>")
    o[4] = flujo_flate(zlib.compress(_AZUL + b"/G gs " * usos + b"0 1 0 rg 100 100 300 300 re f", 9))
    o[5] = b"[" + b"1 " * largo + b"]"
    return ensamblar(o, 1)


def _degradado(funcion):
    o = pagina_simple(_AZUL + b"/S sh", recursos=b"/Shading << /S << /ShadingType 2 /ColorSpace /DeviceGray /Coords [0 0 500 0] "
                                                b"/Function 5 0 R >> >>")
    o[5] = funcion
    return o


def ps4_larga(n=40001):
    """PDF válido: un degradado cuya función de una entrada tiene ochenta mil operaciones (OrwinkPDF 0.1.1)."""
    return ensamblar(_degradado(flujo_flate(zlib.compress(b"{ " + b"1 exch sub " * n + b"}", 9), b"/FunctionType 4 /Domain [0 1] /Range [0 1] ")), 1)


def ps4_llaves():
    """Función tipo 4 en la que `ifelse` recibe un solo procedimiento, con otro dentro (sanguina 0.1.8)."""
    return ensamblar(_degradado(flujo(b"{ { { } } ifelse }", b"/FunctionType 4 /Domain [0 1] /Range [0 1] ")), 1)


def ps4_if_suelto():
    """Función tipo 4 con un procedimiento suelto dentro de la rama de un `ifelse` (sanguina 0.1.8)."""
    return ensamblar(_degradado(flujo(b"{ 0 { } { if 0 { } } ifelse }", b"/FunctionType 4 /Domain [0 1] /Range [0 1] ")), 1)


def funciones_cosidas(m=1000, n=10000):
    """Un degradado con mil funciones tipo 3 que citan la misma lista de diez mil: diez millones para quien la copia
    en cada una (Darkline 1.6.1)."""
    o = _degradado(b"<< /FunctionType 3 /Domain [0 1] /Functions [%s] /Bounds [%s] /Encode [%s] >>" % (
        b" ".join(b"%d 0 R" % (10 + i) for i in range(m)), b" ".join(b"%.6f" % ((i + 1) / m) for i in range(m - 1)), b"0 1 " * m))
    o[6] = b"[" + b"9 0 R " * n + b"]"
    o[7] = b"[" + b" ".join(b"%.7f" % ((i + 1) / n) for i in range(n - 1)) + b"]"
    o[8] = b"[" + b"0 1 " * n + b"]"
    o[9] = b"<< /FunctionType 2 /Domain [0 1] /C0 [0] /C1 [1] /N 1 >>"
    for i in range(m):
        o[10 + i] = b"<< /FunctionType 3 /Domain [0 1] /Functions 6 0 R /Bounds 7 0 R /Encode 8 0 R >>"
    return ensamblar(o, 1)


def devicen_veinte(n=20):
    """PDF válido: un color DeviceN de veinte tintas, cuya función saca la última de la pila (Anacleto)."""
    o = pagina_simple(_AZUL + b"/C cs " + b"0 " * (n - 1) + b"0.5 scn 100 100 300 300 re f",
                      recursos=b"/ColorSpace << /C [/DeviceN [%s] /DeviceGray 5 0 R] >>" % b" ".join(b"/A%d" % i for i in range(n)))
    o[5] = flujo(b"{ %d 1 roll " % n + b"pop " * (n - 1) + b"}", b"/FunctionType 4 /Domain [%s] /Range [0 1] " % (b"0 1 " * n))
    return ensamblar(o, 1)


def jpx_cajas(n=400000):
    """JPEG 2000 con cuatrocientas mil cajas `jp2h` que llegan hasta el final del fichero, cada una dentro de la anterior
    (Lince 0.4.0)."""
    return _con_jpx(b"\0\0\0\x0cjP  \r\n\x87\n" + b"\0\0\0\0jp2h" * n + _jpx(_siz(64, 64, 0, 0, 64, 64), (0, 4)))


def jbig2_refinado_vacio():
    """Una región JBIG2 de texto con refinamiento que no cita ningún diccionario de símbolos (sanguina 0.1.8)."""
    return _con_jbig2(_segmento(0, 48, struct.pack(">IIIIBH", 64, 64, 0, 0, 0, 0))
                      + _segmento(1, 6, struct.pack(">IIIIB", 64, 64, 0, 0, 0) + b"\0\5\0\x30" + struct.pack(">I", 1) + bytes(26)), 64, 64)


def jbig2_delgado(alto=1 << 29):
    """JBIG2 de un píxel de ancho y 2^29 de alto, con treinta y dos bytes de datos (ZigZagPdf 0.1.10)."""
    return _con_jbig2(_segmento(0, 48, struct.pack(">IIIIBH", 1, alto, 0, 0, 0, 0))
                      + _segmento(1, 38, struct.pack(">IIIIB", 1, alto, 0, 0, 0) + b"\0" + bytes([3, 0xff, 0xfd, 0xff, 2, 0xfe, 0xfe, 0xfe]) + bytes(32)),
                      1, alto)


def ve_ramas(n=100, niveles=4):
    """PDF válido: una capa cuya condición /VE son cuatro niveles de `/And`, cada uno con cien veces el siguiente: 100^4
    consultas (Cove 0.1.0)."""
    o = pagina_simple(_AZUL + b"/OC /O BDC 1 0 0 rg 100 100 300 300 re f EMC", recursos=b"/Properties << /O 6 0 R >>")
    o[1] = b"<< /Type /Catalog /Pages 2 0 R /OCProperties << /OCGs [5 0 R] /D << >> >> >>"
    o[5] = b"<< /Type /OCG /Name (Capa) >>"
    o[6] = b"<< /Type /OCMD /VE 7 0 R >>"
    for i in range(niveles):
        o[7 + i] = b"[/And " + b"%d 0 R " % (8 + i if i < niveles - 1 else 5) * n + b"]"
    return ensamblar(o, 1)


def lista_opciones(campos=400, opciones=4096, elegidas=65536):
    """Cuatrocientas listas de formulario sin apariencia con las mismas 4.096 opciones y 65.536 elegidas: cien mil millones de
    comparaciones (Tizona 0.1.3)."""
    refs = b" ".join(b"%d 0 R" % (8 + i) for i in range(campos))
    o = pagina_simple(_AZUL, extra_pagina=b"/Annots [%s] " % refs)
    o[1] = b"<< /Type /Catalog /Pages 2 0 R /AcroForm << /Fields [%s] /DR << /Font << /F 7 0 R >> >> >> >>" % refs
    o[5] = b"[" + b"(a)" * opciones + b"]"
    o[6] = b"[" + b"0 " * 256 + b"-1 " * (elegidas - 256) + b"]"
    o[7] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"
    for i in range(campos):
        o[8 + i] = (b"<< /Type /Annot /Subtype /Widget /FT /Ch /T (f%d) /F 4 /Rect [%d 100 %d 400] /DA (/F 8 Tf 0 g) /TI 4000 /Opt 5 0 R "
                    b"/I 6 0 R >>" % (i, 100 + i % 300, 109 + i % 300))
    return ensamblar(o, 1)


def xref_cadena(n=100000):
    """PDF válido: cien mil actualizaciones seguidas, cada una con su tabla xref y su /Prev a la anterior (Tizona 0.1.3)."""
    x = bytearray(ensamblar(pagina_simple(_AZUL), 1))
    prev = x.rindex(b"xref\n0 5")
    for _ in range(n):
        pos = len(x)
        x += b"xref\n0 0\ntrailer\n<< /Size 5 /Root 1 0 R /Prev %d >>\nstartxref\n%d\n%%%%EOF\n" % (prev, pos)
        prev = pos
    return bytes(x)


def recortes_texto(n=20000):
    """PDF válido: veinte mil recortes con una letra enorme, uno dentro de otro y sin cerrar (Cove 0.1.0)."""
    return ensamblar(pagina_simple(b"q BT /F1 4500 Tf 7 Tr (I) Tj ET\n" * n + b"1 0 0 rg 0 0 500 500 re f\n" + b"Q " * n,
                                   recursos=b"/Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> >>"), 1)


def recortes_curvos(n=7000):
    """PDF válido: siete mil recortes curvos, uno dentro de otro, y un cuadradito tras cerrar cada uno (Cove 0.1.0)."""
    return ensamblar(pagina_simple(b"q 250 0 m 500 0 500 500 250 500 c 0 500 0 0 250 0 c W n\n" * n + b"1 0 0 rg 0 0 5 5 re f\n"
                                   + b"Q 0 0 5 5 re f\n" * n), 1)


def patrones_sin_color(n=40):
    """PDF válido: cuarenta mosaicos sin color en cadena, cada uno pintado dos veces dentro del anterior: 2^40 (Cove 0.1.0)."""
    o = pagina_simple(b"/C cs 0 0 0 1 /P scn 0 0 500 500 re f", recursos=b"/ColorSpace << /C [/Pattern /DeviceCMYK] >> /Pattern << /P 5 0 R >>")
    for i in range(n):
        fin = i == n - 1
        o[5 + i] = flujo(b"0 0 1 1 re f" if fin else b"/C cs 0 0 0 1 /P scn 0 0 .5 1 re f .5 0 .5 1 re f",
                         b"/Type /Pattern /PatternType 1 /PaintType 2 /TilingType 1 /BBox [0 0 1 1] /XStep 1 /YStep 1 /Matrix [%s] "
                         b"/Resources << /ColorSpace << /C [/Pattern /DeviceCMYK] >> %s>> "
                         % ((b"50 0 0 50 0 0", b".0018 0 0 .0018 0 0", b".009 0 0 .009 0 0")[min(i, 2)], b"" if fin else b"/Pattern << /P %d 0 R >> " % (6 + i)))
    return ensamblar(o, 1)


def guiones_minimos(n=5000):
    """PDF válido: cinco mil líneas de lado a lado con guiones de dos milésimas y media de punto: casi quinientos
    millones de guiones (Cove 0.1.0)."""
    return ensamblar(pagina_simple(b"[.0025 .0025] 0 d .25 w " + b"5 5 m 5.005 5 l 0 250 m 500 255 l S\n" * n), 1)


def objeto_sin_cerrar(n=250000):
    """Un cuarto de millón de `1 0 obj(` seguidos: cada uno abre una cadena que no se cierra nunca (pdfcer)."""
    return b"%PDF-1.7\n" + _COMENTARIO + b"1 0 obj(" * n


def predictor_vacio():
    """Predictor PNG con 2^31 - 1 colores y otras tantas columnas, sobre un Flate sin datos (pdfcer)."""
    o = pagina_simple(_AZUL + b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo_flate(zlib.compress(b""), b"/Type /XObject /Subtype /Image /Width 1 /Height 1 /BitsPerComponent 8 /ColorSpace /DeviceGray "
                       b"/DecodeParms << /Predictor 12 /Colors 2147483647 /Columns 2147483647 /BitsPerComponent 8 >> ")
    return ensamblar(o, 1)


def contenidos_ramas(n=30, niveles=6):
    """/Contents con seis niveles de listas, cada una con treinta veces la siguiente: 30^6 trozos (pdfcer)."""
    o = pagina_simple(_AZUL)
    o[3] = o[3].replace(b"/Contents 4 0 R", b"/Contents 5 0 R")
    for i in range(niveles):
        o[5 + i] = b"[" + b"%d 0 R " % (4 if i == niveles - 1 else 6 + i) * n + b"]"
    return ensamblar(o, 1)


def recursos_heredados(n=5000, claves=50000):
    """PDF válido: cinco mil páginas que heredan un /Resources de cincuenta mil claves (pdfcer)."""
    o = {1: b"<< /Type /Catalog /Pages 2 0 R >>", 4: flujo(_AZUL),
         2: b"<< /Type /Pages /Kids [%s] /Count %d /MediaBox [0 0 500 500] /Resources << /ExtGState << %s >> >> >>" % (
             b" ".join(b"%d 0 R" % (5 + i) for i in range(n)), n, b" ".join(b"/G%d << /LW 1 >>" % i for i in range(claves)))}
    for i in range(n):
        o[5 + i] = b"<< /Type /Page /Parent 2 0 R /Contents 4 0 R >>"
    return ensamblar(o, 1)


def xref_al_mismo(n=300000, grande=200000):
    """Trescientas mil entradas de la xref que apuntan todas al mismo objeto, una lista de doscientos mil números (pdfcer)."""
    o = pagina_simple(_AZUL)
    o[5] = b"[" + b"0 " * grande + b"]"
    x = ensamblar(o, 1)
    i = x.rindex(b"xref\n0 6")
    pos = x.index(b"5 0 obj")
    filas = x[i:x.index(b"trailer", i)].replace(b"xref\n0 6\n", b"xref\n0 %d\n" % n)
    return (x[:i] + filas + b"%010d 00000 n \n" % pos * (n - 6)
            + b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (n, i))


def mosaico_sin_paso():
    """Mosaico con un paso de 10^-17 y una celda de 10^21 de alto: sumar el paso no mueve la cuenta (Centollo 2.0.0)."""
    o = pagina_simple(_AZUL + b"/Pattern cs /P scn 0 0 500 500 re f", recursos=b"/Pattern << /P 5 0 R >>")
    e, g = b"0.00000000000000001", b"500000000000000000000"
    o[5] = flujo(b"1 0 0 rg 0 0 m 1 1 2 2 3 0 c f", b"/Type /Pattern /PatternType 1 /PaintType 1 /TilingType 1 /Matrix [1 0 0 1 150 200] "
                 b"/Resources << >> /XStep " + e + b" /YStep 1000000000000000000000 /BBox [0 -" + g + b" " + e + b" " + g + b"] ")
    return ensamblar(o, 1)


def jpeg_app(n=3500):
    """PDF válido: un JPEG con tres mil quinientos segmentos APP1 de 64 KB, vacíos, dentro de un Flate (Centollo 2.0.0)."""
    j = (_JPEG_TABLAS + _marco_jpeg(0xC0, 64, 64, [0x11]) + _seg_jpeg(0xDA, b"\1\1\0\0\x3f\0") + bytes(32) + b"\xff\xd9")
    o = pagina_simple(b"q 400 0 0 400 50 50 cm /I Do Q", recursos=b"/XObject << /I 5 0 R >>")
    o[5] = flujo(zlib.compress(j[:2] + (b"\xff\xe1\xff\xff" + bytes(65533)) * n + j[2:], 1),
                 b"/Type /XObject /Subtype /Image /Width 64 /Height 64 /BitsPerComponent 8 /ColorSpace /DeviceGray "
                 b"/Filter [/FlateDecode /DCTDecode] ")
    return ensamblar(o, 1)


def mascara_cambiada(n=4000, lados=50000):
    """PDF válido: cuatro mil cambios de máscara suave bajo un recorte de cincuenta mil lados (LeyendaPDF)."""
    o = pagina_simple(b"q /A gs 250 495 m " + b"".join(b"%.3f %.3f l " % (250 + 245 * math.sin(k * 2 * math.pi / lados),
                                                                       250 + 245 * math.cos(k * 2 * math.pi / lados)) for k in range(1, lados))
                      + b"h W n\n" + b"q /B gs Q\n" * n + b"1 0 0 rg 0 0 500 500 re f Q",
                      recursos=b"/ExtGState << /A << /SMask << /S /Luminosity /G 5 0 R >> >> /B << /SMask << /S /Luminosity /G 6 0 R >> >> >>")
    for i, c in ((5, b"1 g 0 0 500 300 re f"), (6, b"1 g 0 200 500 300 re f")):
        o[i] = flujo(c, b"/Type /XObject /Subtype /Form /BBox [0 0 500 500] /Group << /S /Transparency /CS /DeviceGray >> ")
    return ensamblar(o, 1)


CASOS = {
    "arbol_ciclo":        ("estructura",   "El árbol de páginas se contiene a sí mismo (ciclo en /Kids).", arbol_ciclo),
    "arbol_hondo":        ("estructura",   "Árbol de páginas degenerado de 50.000 niveles (desborde de pila).", arbol_hondo),
    "prev_bucle":         ("estructura",   "/Prev de la xref apunta a la propia xref (bucle).", prev_bucle),
    "xrefstm_bucle":      ("estructura",   "/XRefStm y /Prev se apuntan a sí mismos (bucle; BoquitaPDF).", xrefstm_bucle),
    "indice_desborde":    ("estructura",   "xref stream con /Index de 2^31 entradas (entero que desborda; BoquitaPDF).", indice_desborde),
    "longitud_enorme":    ("estructura",   "/Length de un stream miente: dice 2 GB sobre unos bytes.", longitud_enorme),
    "objeto_circular":    ("estructura",   "Dos objetos que se referencian en círculo.", objeto_circular),
    "ancho_gigante":      ("imagen",       "Imagen de /Width y /Height mayores de 2^31 (BoquitaPDF).", ancho_gigante),
    "bomba_flate":        ("descompresion","Stream Flate diminuto que se infla a 3 GB.", bomba_flate),
    "flate_roto":         ("descompresion","Stream con /Filter FlateDecode y datos basura.", flate_roto),
    "ps4_pila":           ("interprete",   "Función tipo 4 con `roll`/`copy` de cuentas enormes (pila sin tope).", ps4_pila),
    "clip_hondo":         ("interprete",   "200.000 recortes `q ... W n` anidados sin `Q`.", clip_hondo),
    "contenidos_pegados": ("interprete",   "/Contents con dos flujos que funden dos tokens (BoquitaPDF).", contenidos_pegados),
    "nombre_largo":       ("interprete",   "Un nombre con 600 escapes #41 (búfer de nombre; BoquitaPDF).", nombre_largo),
    "xobject_recursivo":  ("interprete",   "Un Form XObject que se dibuja a sí mismo (recursión infinita).", xobject_recursivo),
    "indice_signo":       ("estructura",   "xref stream con /Index cuya suma desborda int64 y esquiva el guarda >INT_MAX (escritura OOB; kret).", indice_signo),
    "cmap_enorme":        ("fuente",       "Fuente Type0 con un CMap de millones de llaves `{` (pila del lexer; LaminaPDF).", cmap_enorme),
    "funcion_enorme":     ("interprete",   "Función tipo 4 válida pero descomunal con un salto adelante de >1 MB (JIT ARM64; Anacleto).", funcion_enorme),
    "ccitt_gigante":      ("imagen",       "CCITTFax con /Columns y /Height de 2^24 sobre 3 bytes (relleno de 2^45 bytes; PDFinitivo).", ccitt_gigante),
    "jpeg_sin_huffman":   ("imagen",       "JPEG baseline sin tablas de Huffman (DHT) que el escaneo usa (PDFinitivo).", jpeg_sin_huffman),
    "jpx_componente_vacio": ("imagen",     "JPEG 2000 con un componente de 0 píxeles de ancho (parrocha).", jpx_componente_vacio),
    "guion_q":            ("interprete",   "Guiones de 100.000 números y 40.000 `q` sin `Q` (copia del estado; Teseo).", guion_q),
    "longitud_propia":    ("estructura",   "El /Length de un stream apunta a su propio objeto (recursión; goPDF).", longitud_propia),
    "xref_negativa":      ("estructura",   "Subsección de la xref clásica que empieza en el objeto -1 (índice negativo; goPDF).", xref_negativa),
    "type3_anidado":      ("fuente",       "Texto Type3 dentro de 12 Form XObjects anidados (pila de marcos reubicada; Anacleto).", type3_anidado),
    "contenidos_miles":   ("interprete",   "/Contents con 300.000 streams pequeños (un hilo por stream, sin tope; Cota).", contenidos_miles),
    "nombre_hex":         ("interprete",   "`/Im#31 Do` (Im1, una imagen) junto a un Form con la clave /Im#2331 (Im#31): nombres sin decodificar (KriptaPDF).", nombre_hex),
    "motas_colores":      ("interprete",   "Un millón de puntos (trazos nulos de remate redondo) que alternan de color (un lote por cambio de color; PDFinitivo).", motas_colores),
    "fuente_directa":     ("fuente",       "Fuente Type0 directa en los recursos, con un /W de un cuarto de millón de entradas, y un millón de `Tf` (caché que compara el diccionario entero; Centollo).", fuente_directa),
    "punto_guion":        ("interprete",   "Un punto, una línea de guiones mucho más finos que el píxel y otro punto (máscara liberada sin olvidarla; Anacleto).", punto_guion),
    "smask_recursiva":    ("interprete",   "Una SMask cuyo grupo usa un `/GS0 gs` propio con el mismo nombre que el de la página (recursión; Tinta).", smask_recursiva),
    "union_enorme":       ("interprete",   "Unión redonda con un grosor de 10^24 pt (arco de infinitos segmentos; Colibrí).", union_enorme),
    "ps4_vacia":          ("interprete",   "Función tipo 4 con `if` seguidos que vacían la pila (índice fuera de rango; reader-core).", ps4_vacia),
    "ps4_negada":         ("interprete",   "Función tipo 4 de 60 sumas que usan dos veces la anterior y un cambio de signo (simplificación exponencial; Legio).", ps4_negada),
    "fase_guion":         ("interprete",   "Guiones `[3 2]` con una fase de 36 cifras (reducción de la fase; Churro).", fase_guion),
    "guion_lejano":       ("interprete",   "Líneas de guiones de 5 pt que acaban a mil millones de puntos (guiones sin recortar; Solstice).", guion_lejano),
    "longitud_cadena":    ("estructura",   "60.000 streams en los que el /Length de cada uno apunta al siguiente (recursión; Solstice).", longitud_cadena),
    "contenido_inflado":  ("descompresion","/Contents de dos streams, el primero de más de 4 MB comprimidos que se infla 70 veces (cuenta de más al juntarlos; parrocha).", contenido_inflado),
    "puntos_grosor":      ("interprete",   "Un millón de puntos que alternan entre dos grosores (caché de un solo grosor; Legio).", puntos_grosor),
    "diccionario_ancho":  ("estructura",   "Un /XObject de 400.000 nombres en los recursos de la página (claves repetidas buscadas de una en una; kret y KriptaPDF).", diccionario_ancho),
    "fuentes_alias":      ("fuente",       "`fuente_directa` después de usar otros 200 nombres de fuente (tabla de nombres con tope; Centollo).", fuentes_alias),
    "jbig2_ciclo":        ("imagen",       "Imagen JBIG2 cuyos /JBIG2Globals se tienen a sí mismos como globales (recursión; Solstice).", jbig2_ciclo),
    "seac_ciclo":         ("fuente",       "Fuente CFF con un glifo compuesto de sí mismo (recursión; Solstice).", seac_ciclo),
    "cff_sin_operandos":  ("fuente",       "Fuente CFF que usa los operadores de dibujo con la pila vacía (Solstice).", cff_sin_operandos),
    "mascara_negativa":   ("imagen",       "Máscara explícita de /Width y /Height -1 (su producto da 1 y se cuela por los topes; Solstice).", mascara_negativa),
    "jpx_caja_corta":     ("imagen",       "JPEG 2000 con una caja que dice medir menos que su cabecera (Solstice).", jpx_caja_corta),
    "glifo_uni":          ("fuente",       "Nombres de glifo `uni...` con letras de varios bytes (corte en mitad de una letra; Solstice).", glifo_uni),
    "indexed_ciclo":      ("imagen",       "Imagen con un espacio /Indexed que se tiene a sí mismo como base (recursión; Centollo).", indexed_ciclo),
    "cadena_repetida":    ("fuente",       "/Widths con 50.000 referencias a la misma cadena de 1 MB (copias sin tope; Centollo).", cadena_repetida),
    "ccitt_tramos_cero":  ("imagen",       "CCITTFax con miles de tramos de longitud cero en una fila de 8 columnas (escritura fuera del búfer; BoquitaPDF).", ccitt_tramos_cero),
    "cff_indice_desordenado": ("fuente",   "Fuente CFF con un glifo a 1 GB de la fuente, entre dos correctos (lectura fuera; BoquitaPDF).", cff_indice_desordenado),
    "malla_fila_enorme":  ("interprete",   "Malla en retícula con 2^40 vértices por fila y 70 bytes de datos (reserva sin comprobar; BoquitaPDF).", malla_fila_enorme),
    "ps4_cuadrados":      ("interprete",   "Función tipo 4 válida que eleva al cuadrado 60 veces dentro de dos `if` (trabajo 2^60 al compilarla; BoquitaPDF).", ps4_cuadrados),
    "jpx_componentes":    ("imagen",       "JPEG 2000 de 60 componentes con un /Decode de 120 números (escritura fuera de la pila; Fiuu-Boom).", jpx_componentes),
    "funciones_lista":    ("interprete",   "Sombreado con una lista de 32 funciones, la última de 32 salidas en vez de una (escritura fuera del búfer; Fiuu-Boom).", funciones_lista),
    "espacio_propio":     ("imagen",       "Espacio de color que es una lista con una referencia a sí misma (recursión; Fiuu-Boom).", espacio_propio),
    "objstm_propio":      ("estructura",   "Object stream que guarda dentro el número de objetos que contiene (recursión; Fiuu-Boom).", objstm_propio),
    "ps4_ramas":          ("interprete",   "Función tipo 4 válida con 64 `if` anidados que parten cada tanda de píxeles (pila de un hilo; Fiuu-Boom).", ps4_ramas),
    "predictor_colores":  ("imagen",       "Imagen de un píxel de ancho cuyo predictor TIFF dice tener 32 colores (escritura fuera de la fila; ZigZagPdf).", predictor_colores),
    "guion_nulo":         ("interprete",   "PDF válido: guiones de 7,5e-13 unidades bajo una matriz de 10^10 (bucle que no avanza; BoquitaPDF).", guion_nulo),
    "guion_absurdo":      ("interprete",   "PDF válido: una línea de guiones de medio punto que va de -10^16 a 10^16 (bucle que no avanza; H1st0ry PDF).", guion_absurdo),
    "xref_salto":         ("estructura",   "xref con treinta subsecciones, la última con el objeto 4.294.967.290 (reserva por el número más alto; H1st0ry PDF).", xref_salto),
    "arbol_ciclo_ancho":  ("estructura",   "Árbol de páginas en ciclo con una xref de 4.294 millones de objetos (ciclo cortado por el tamaño de la xref; H1st0ry PDF).", arbol_ciclo_ancho),
    "capas_ciclo":        ("estructura",   "Expresión de visibilidad de una capa que se contiene ocho veces a sí misma (8^16 evaluaciones; H1st0ry PDF).", capas_ciclo),
    "trailer_miles":      ("estructura",   "Fichero sin xref con 300.000 `trailer(` sin cerrar (reconstrucción cuadrática; H1st0ry PDF).", trailer_miles),
    "ancho_negativo": ("fuente", "Fuente Type0 cuyo /W empieza en un CID negativo (escritura antes de la tabla; COBOL PDF).", ancho_negativo),
    "indexed_hival": ("imagen", "Imágenes /Indexed con un /hival de 2^31 - 1 y de -2^31 (lectura fuera de la paleta; COBOL PDF).", indexed_hival),
    "form_doble": ("interprete", "Un Form que se llama dos veces a sí mismo (2^24 llamadas; COBOL PDF).", form_doble),
    "guiones_form": ("interprete", "PDF válido: líneas de guiones que acaban a mil millones de puntos, dentro de un Form (guiones sin recortar; reader-core).", guiones_form),
    "patron_propio": ("interprete", "Un mosaico que rellena un texto consigo mismo (recursión; COBOL PDF).", patron_propio),
    "glifo_compuesto": ("fuente", "Fuente TrueType con un glifo compuesto de sí mismo 60 veces (60^7 pasos; COBOL PDF).", glifo_compuesto),
    "inflado_doble": ("descompresion", "/Contents de dos streams comprimidos, el primero de los cuales se infla 85 veces (escritura fuera del búfer; parrocha).", inflado_doble),
    "recursos_cadena": ("estructura", "/Resources detrás de 50 referencias encadenadas, con un contenido grande (hilo sin esperar; parrocha).", recursos_cadena),
    "bbox_referencias": ("interprete", "Un Form cuyo /BBox son referencias, la primera a una lista enorme (lectura de memoria liberada; parrocha).", bbox_referencias),
    "dominio_ancho": ("interprete", "Sombreado con una función cuyo /Domain dice tener 32 entradas (lectura fuera de la pila; parrocha).", dominio_ancho),
    "smask_propia": ("interprete", "Una SMask cuyo grupo usa el mismo ExtGState que la lleva (recursión; BloodPDF).", smask_propia),
    "type3_propia": ("fuente", "Fuente Type3 cuyo glifo se escribe a sí mismo dos veces (recursión; BloodPDF).", type3_propia),
    "cosida_propia": ("interprete", "Degradado con una función cosida hecha de sí misma (recursión; BloodPDF).", cosida_propia),
    "exponente_enorme": ("interprete", "Un guion `1e999999999999` (exponente leído a base de multiplicar; BloodPDF).", exponente_enorme),
    "malla_sin_bits": ("interprete", "Malla de triángulos con todos los /BitsPer... a 0 (bucle que no avanza; BloodPDF).", malla_sin_bits),
    "lista_honda": ("estructura", "Un millón de listas, una dentro de otra (desborde de pila; Tinta).", lista_honda),
    "xref_ancho_cero": ("estructura", "xref stream con dos mil millones de entradas de cero bytes (Tinta).", xref_ancho_cero),
    "objstm_n_enorme": ("estructura", "Object stream que dice llevar dos mil millones de objetos (reserva por lo que dice; Tinta, KriptaPDF).", objstm_n_enorme),
    "predictor_columnas": ("descompresion", "Predictor PNG con filas de 16 GB y cien bytes de datos (Cota PDF, Galgo).", predictor_columnas),
    "final_blancos": ("interprete", "Contenido que acaba en un millón de blancos (lectura fuera del búfer; BloodPDF).", final_blancos),
    "ancho_menos_uno": ("imagen", "Imágenes de -1 por -1 (BloodPDF).", ancho_menos_uno),
    "type1_cortada": ("fuente", "Fuentes Type 1 que se acaban a mitad de un token (lectura fuera del búfer; parrocha, BoquitaPDF).", type1_cortada),
    "subrs_ramas": ("fuente", "Fuente CFF con nueve niveles de subrutinas que llaman treinta veces a la siguiente (30^9; BoquitaPDF).", subrs_ramas),
    "knockout_anidado": ("interprete", "Cuarenta grupos con knockout, uno dentro de otro (2^40 dibujos; ZigZagPdf).", knockout_anidado),
    "icc_alterno": ("interprete", "Veinte mil cambios entre dos perfiles ICC de 256 KB (Centollo).", icc_alterno),
    "curva_enorme": ("interprete", "Curvas bajo una matriz de un billón (partirlas en trozos de un píxel; Tinta).", curva_enorme),
    "sc_vacio": ("interprete", "Un `sc` sin operandos en un contenido aparte, delante de otro largo (puntero nulo; Legio).", sc_vacio),
    "tj_diminuto": ("fuente", "Un TJ con casi cinco millones de letras diminutas (memoria sin tope; Legio).", tj_diminuto),
    "flujo_repetido": ("descompresion", "Un contenido que se infla a 70 MB, repetido 40 veces (2,8 GB si se guardan todos; Legio).", flujo_repetido),
    "jpx_tesela_vacia": ("imagen", "JPEG 2000 cuya imagen empieza pasada la primera tesela (escritura antes de la reserva; Churro).", jpx_tesela_vacia),
    "jpx_siz_doble": ("imagen", "JPEG 2000 con dos cabeceras de tamaño que no coinciden (Churro).", jpx_siz_doble),
    "jpx_bloques": ("imagen", "JPEG 2000 de cien bytes con 2^24 bloques (memoria sin tope; Churro).", jpx_bloques),
    "jpx_submuestreo": ("imagen", "JPEG 2000 de 64 componentes que se amplían 255 veces (memoria sin tope; Churro).", jpx_submuestreo),
    "jbig2_region_enorme": ("imagen", "JBIG2 de 900 megapíxeles con cuatro bytes de datos (Churro).", jbig2_region_enorme),
    "jbig2_simbolos_miles": ("imagen", "JBIG2 que promete dos mil millones de símbolos en cuatro bytes (Churro).", jbig2_simbolos_miles),
    "tounicode_largo": ("fuente", "/ToUnicode con códigos de 24 cifras (bucle sin fin; Churro).", tounicode_largo),
    "ps4_copia_doble": ("interprete", "Función de tipo 4 que duplica la pila 40 veces (memoria sin tope; Churro).", ps4_copia_doble),
    "sin_endstream": ("estructura", "60.000 streams sin `endstream`, ni xref, ni catálogo (coste cuadrático; Churro).", sin_endstream),
    "costura_pesada": ("descompresion", "Cien piezas de un degradado que son la misma tabla de 16 MB (1,6 GB si se infla cada vez; Solstice).", costura_pesada),
    "mosaico_capas": ("interprete", "Mosaico con 60 triángulos opacos apilados en la celda (trabajo exponencial; Darkline).", mosaico_capas),
    "mosaico_piezas": ("interprete", "Mosaico con 20.000 triángulos sueltos en la celda (desborde de pila; Darkline).", mosaico_piezas),
    "mosaico_estirado": ("interprete", "Mosaico de una millonésima de ancho y un millón de alto (bucle casi sin fin; Darkline).", mosaico_estirado),
    "funciones_abanico": ("interprete", "Cuatro funciones de tipo 3 con 32 trozos cada una, todos la siguiente (un millón si se copian; Sangría).", funciones_abanico),
    "jpx_lado_enorme": ("imagen", "JPEG 2000 de 32.768 px de lado y ocho componentes en cien bytes (memoria sin tope; Sangría).", jpx_lado_enorme),
    "jpx_teselas": ("imagen", "JPEG 2000 de 96 componentes y 65.025 teselas (memoria sin tope; goPDF).", jpx_teselas),
    "jpeg_progresivo_enorme": ("imagen", "JPEG progresivo CMYK de 32.767 px de lado casi sin datos (Sangría).", jpeg_progresivo_enorme),
    "tounicode_rango": ("fuente", "/ToUnicode con 4.300 millones de códigos y /W con nueve trillones (bucle; goPDF).", tounicode_rango),
    "imagen_cruzada": ("imagen", "Imagen de 1 × 65.536 con una máscara de 65.536 × 1 (68 GB si se amplían; goPDF).", imagen_cruzada),
    "glifos_cadena": ("fuente", "Siete glifos compuestos en cadena, cada uno nueve veces el siguiente (casi cinco millones de contornos; goPDF).", glifos_cadena),
    "indice_menos_cinco": ("estructura", "xref stream con /Index [-5 10] (índice negativo; goPDF).", indice_menos_cinco),
    "mosaico_inmenso": ("interprete", "Mosaico de paso 1 y /BBox de 4.000 millones de lado (goPDF).", mosaico_inmenso),
    "tinta_falla": ("imagen", "PDF válido: imagen de dos tintas cuya función divide por cero en algún píxel (recursión; Centollo).", tinta_falla),
    "cifrado_abanico": ("estructura", "/Encrypt con miles de referencias en abanico (3.000 millones de copias; Centollo).", cifrado_abanico),
    "sin_endobj": ("estructura", "60.000 streams sin endobj ni longitud (tiempo cuadrático; Centollo).", sin_endobj),
    "form_rejilla": ("interprete", "PDF válido: un Form con 4.200 cuadraditos, usado mil quinientas veces (Centollo).", form_rejilla),
    "guiones_gruesos": ("interprete", "PDF válido: 6.600 líneas repetidas, más gruesas que la página y con guiones de dos centésimas de punto (H1st0ry).", guiones_gruesos),
    "resaltado_lista": ("interprete", "Un subrayado sin apariencia con 65.536 esquinas que son la misma lista larga (memoria sin tope; KriptaPDF).", resaltado_lista),
    "bbox_repetida": ("interprete", "Un Form con la /BBox en otro objeto, larguísima, usado cien mil veces (memoria sin tope; KriptaPDF).", bbox_repetida),
    "funciones_listas": ("interprete", "Un degradado con cinco niveles de listas de 256 funciones, todas la misma (256^5 visitas; reader-core).", funciones_listas),
    "color_largo": ("interprete", "PDF válido: un color con 8 MB de blancos y 4.096 `q` (32 GB si se copia en cada uno; reader-core).", color_largo),
    "guiones_mosaico": ("interprete", "PDF válido: guiones que acaban a mil millones de puntos, dentro de un mosaico (guiones sin recortar; reader-core).", guiones_mosaico),
    "marcas_abiertas": ("interprete", "PDF válido: tres millones de marcas de contenido abiertas a la vez (tiempo cuadrático; reader-core).", marcas_abiertas),
    "jpx_niveles": ("imagen", "JPEG 2000 con cinco niveles en dos componentes y ninguno en la primera (Anacleto).", jpx_niveles),
    "bbox_nombre": ("interprete", "Un Form con una /BBox larguísima que acaba en un nombre, usado cien mil veces (memoria sin tope; KriptaPDF).", bbox_nombre),
    "funciones_rangos": ("interprete", "Un degradado con tres funciones que no dan el mismo número de salidas (escritura fuera de la reserva; Fiuu-Boom).", funciones_rangos),
    "icc_repetido": ("interprete", "PDF válido: un perfil ICC de 4 MB elegido doscientas mil veces seguidas (Solstice).", icc_repetido),
    "runlength_cuatro": ("descompresion", "Object stream con cuatro RunLength seguidos: 4 KB que se inflan a 69 GB (lectorJavaPhpero).", runlength_cuatro),
    "objstm_predictor": ("descompresion", "Object stream con un predictor de 2^24 columnas y nueve bytes de datos (lectorJavaPhpero).", objstm_predictor),
    "diccionario_hondo": ("estructura", "Treinta millones de diccionarios anidados en 58 KB (desborde de pila; lectorJavaPhpero).", diccionario_hondo),
    "ccitt_filas": ("imagen", "Fax de 2^20 columnas y 2^28 filas con tres bytes de datos (lectorJavaPhpero).", ccitt_filas),
    "jbig2_exporta_nada": ("imagen", "JBIG2 cuyas tandas de símbolos exportados son todas de largo cero (bucle sin fin; lectorJavaPhpero, kret).", jbig2_exporta_nada),
    "jbig2_region_lejos": ("imagen", "Región JBIG2 colocada en x = 2^31 - 8 (entero que desborda; kret).", jbig2_region_lejos),
    "type1_subrs": ("fuente", "Fuente Type 1 con nueve subrutinas en cadena, cada una diez veces la siguiente (10^9 llamadas; kret).", type1_subrs),
    "tt_prep_bucle": ("fuente", "Fuente TrueType cuyo programa salta siempre hacia atrás (bucle casi sin fin; goPDF).", tt_prep_bucle),
    "un_bloque": ("descompresion", "Un solo bloque Deflate de 24 MB que se infla a 25 GB (goPDF, Teseo).", un_bloque),
    "tinta_dominio": ("imagen", "Imagen de dos tintas con una función de tres entradas (goPDF).", tinta_dominio),
    "recortes_disjuntos": ("interprete", "PDF válido: dos recortes redondos que no se tocan (Solstice).", recortes_disjuntos),
    "tt_compuesto_bucle": ("fuente", "Fuente TrueType con letras de mil piezas y un programa que no acaba en cada una (PelicanoPDF).", tt_compuesto_bucle),
    "forms_cruzados": ("interprete", "PDF válido: doce mil Forms que nombran a otros doce mil, y solo se dibuja uno (tiempo cuadrático; Solstice).", forms_cruzados),
    "jpeg_dos_marcos": ("imagen", "JPEG progresivo con dos cabeceras de marco de tamaños distintos (Thorpedf).", jpeg_dos_marcos),
    "jpeg_muestreo": ("imagen", "JPEG con factores de muestreo de 4 × 4, 3 × 1 y 1 × 3 (Thorpedf).", jpeg_muestreo),
    "a85_zetas": ("descompresion", "Contenido Flate y ASCII85 con 300 millones de `z`: 1,2 gigas de ceros (Thorpedf).", a85_zetas),
    "predictor_desborda": ("descompresion", "Predictor PNG con 2^29 colores: la fila mide cero en 32 bits (Thorpedf).", predictor_desborda),
    "objeto_da_la_vuelta": ("estructura", "Contenido en el objeto 4.294.967.300, que en 32 bits es el 4 (Thorpedf).", objeto_da_la_vuelta),
    "jbig2_mmr_quieto": ("imagen", "JBIG2 en MMR con todos los datos a cero (bucle que no avanza; Thorpedf).", jbig2_mmr_quieto),
    "ocmd_cadena": ("interprete", "Cien mil capas opcionales en cadena, cada una dentro de la siguiente (pila; GraimitoPDF).", ocmd_cadena),
    "jbig2_citado": ("imagen", "JBIG2 de texto que cita mil veces el mismo símbolo de 8.192 × 8.192 (memoria sin tope; GraimitoPDF).", jbig2_citado),
    "jpeg_de_mas": ("descompresion", "Un JPEG de 8 × 8 seguido de 300 MB de ceros dentro de un Flate (Fiuu-Boom).", jpeg_de_mas),
    "blancos_dobles": ("descompresion", "Contenido con dos Flate seguidos: 10 KB que se inflan a 6 GB de blancos (Fiuu-Boom).", blancos_dobles),
    "cff_experta": ("fuente", "Fuente CFF de 65.000 glifos con la codificación Expert (tiempo cuadrático; Fiuu-Boom).", cff_experta),
    "trazos_tenues": ("interprete", "PDF válido: dos mil líneas iguales, más gruesas que la página y con guiones de una milésima (Centollo).", trazos_tenues),
    "patrones_formularios": ("interprete", "PDF válido: 96 mosaicos en cadena, con 31 Forms entre cada uno y el siguiente (pila; emiPDF).", patrones_formularios),
    "t1_othersubr": ("fuente", "Letra Type 1 que llama a `callothersubr` con menos mil argumentos (la pila crece; OrwinkPDF).", t1_othersubr),
    "tt_tabla_lejos": ("fuente", "Fuente TrueType con una tabla que empieza casi en 2^32 (entero que da la vuelta; OrwinkPDF).", tt_tabla_lejos),
    "cmap12_vuelta": ("fuente", "`cmap` cuyo último grupo acaba en 2^32 - 1 (bucle sin fin; OrwinkPDF).", cmap12_vuelta),
    "cmap_lejos": ("fuente", "`cmap` con una subtabla que empieza casi en 2^32 (entero que da la vuelta; OrwinkPDF).", cmap_lejos),
    "jpeg_huffman_muchos": ("imagen", "JPEG con una tabla de Huffman de 255 códigos de un bit (OrwinkPDF).", jpeg_huffman_muchos),
    "jpeg_tabla_quince": ("imagen", "JPEG cuyo barrido pide la tabla de Huffman número 15, y solo puede haber cuatro (OrwinkPDF).", jpeg_tabla_quince),
    "jpeg_espectro": ("imagen", "JPEG progresivo con un barrido hasta el coeficiente 255, y un bloque tiene 64 (OrwinkPDF).", jpeg_espectro),
    "jpeg_progresivos": ("imagen", "PDF válido: 48 JPEG progresivos de 8.192 × 8.192 dibujados en miniatura (memoria sin tope; H1st0ry).", jpeg_progresivos),
    "icc_lejos": ("imagen", "Perfil ICC con etiquetas que empiezan casi en 2^32 (entero que da la vuelta; OrwinkPDF).", icc_lejos),
    "icc_alternativa": ("interprete", "Un perfil ICC vacío cuyo color alternativo es una lista sin nada (sanguina).", icc_alternativa),
    "w2_tope": ("fuente", "Texto vertical con la métrica de la letra 2^63 - 1 (bucle sin fin; OrwinkPDF).", w2_tope),
    "codigos_rangos": ("fuente", "PDF válido: un CMap con doscientos mil rangos de códigos y un texto de cien mil letras (tiempo cuadrático; Lince).", codigos_rangos),
    "smask_ramas": ("interprete", "PDF válido: catorce máscaras suaves en cadena, cada una usada dos veces (2^14 dibujos; Lince, OrwinkPDF).", smask_ramas),
    "smask_miles": ("interprete", "PDF válido: tres mil rectángulos pintados con la misma máscara suave (Lince).", smask_miles),
    "smask_fuera": ("interprete", "PDF válido: una máscara suave que cae entera fuera de la página (Tinta).", smask_fuera),
    "mosaico_lejisimos": ("interprete", "PDF válido: un mosaico cuya celda empieza en 10^30 (Tinta).", mosaico_lejisimos),
    "recursos_comunes": ("interprete", "PDF válido: doce Forms y un mosaico que comparten los recursos que los nombran a todos (recursión; Tinta).", recursos_comunes),
    "recursos_repetidos": ("interprete", "PDF válido: un Form con cuarenta mil claves en sus recursos, usado cien mil veces (Darkline).", recursos_repetidos),
    "forms_diez_nombres": ("interprete", "PDF válido: quince Forms en cadena, cada uno con diez nombres para el siguiente (10^14 visitas; ZigZagPdf).", forms_diez_nombres),
    "grupo_dos_veces": ("interprete", "PDF válido: un grupo que coloca dos veces un Form de cien mil trazos (H1st0ry).", grupo_dos_veces),
    "ida_y_vuelta": ("interprete", "PDF válido: un trazo que va y vuelve cuatro mil veces por el mismo arco, con diez grosores (Darkline).", ida_y_vuelta),
    "triangulos_largos": ("interprete", "PDF válido: un path con cinco mil agujas y cuatro zigzags de cinco mil lados (ZigZagPdf).", triangulos_largos),
    "recorte_miles": ("interprete", "PDF válido: un recorte de treinta mil lados con treinta mil rectángulos dentro (Cove).", recorte_miles),
    "recorte_bajo_cero": ("interprete", "PDF válido: un recorte que baja de la página y doscientos cincuenta mil cuadraditos dentro (Cove).", recorte_bajo_cero),
    "capas_mosaico": ("interprete", "PDF válido: 40 capas de un mosaico cuya celda es mucho mayor que su paso (Lince).", capas_mosaico),
    "bi_repetido": ("interprete", "Un millón de imágenes en línea sin cerrar (tiempo cuadrático; OrwinkPDF).", bi_repetido),
    "bi_admiraciones": ("interprete", "Veinte mil imágenes en línea con un ASCII85 a medias (LeyendaPDF).", bi_admiraciones),
    "rayas_finas": ("imagen", "PDF válido: una imagen de un bit con 64.000 filas aplastadas en un punto, 33 veces (LeyendaPDF).", rayas_finas),
    "runlength_gigante": ("descompresion", "PDF válido: una imagen de 65.536 × 65.536 en 65 KB de Flate y RunLength (LeyendaPDF).", runlength_gigante),
    "ccitt_ampliado": ("imagen", "Fax de 80.000 × 80.000 del que solo se ve un trozo (memoria sin tope; sanguina).", ccitt_ampliado),
    "gs_lista_larga": ("interprete", "Un estado gráfico con cincuenta mil guiones, elegido ocho mil veces (tiempo cuadrático; sanguina).", gs_lista_larga),
    "ps4_larga": ("interprete", "PDF válido: un degradado con una función de ochenta mil operaciones (OrwinkPDF).", ps4_larga),
    "ps4_llaves": ("interprete", "Función tipo 4 con un `ifelse` al que le falta un procedimiento (sanguina).", ps4_llaves),
    "ps4_if_suelto": ("interprete", "Función tipo 4 con un procedimiento suelto dentro de una rama (sanguina).", ps4_if_suelto),
    "funciones_cosidas": ("interprete", "Un degradado con mil funciones que citan la misma lista de diez mil (memoria sin tope; Darkline).", funciones_cosidas),
    "devicen_veinte": ("interprete", "PDF válido: un color DeviceN de veinte tintas (tablas de tamaño fijo; Anacleto).", devicen_veinte),
    "jpx_cajas": ("imagen", "JPEG 2000 con cuatrocientas mil cajas, cada una dentro de la anterior (pila; Lince).", jpx_cajas),
    "jbig2_refinado_vacio": ("imagen", "Texto JBIG2 con refinamiento y sin ningún símbolo (sanguina).", jbig2_refinado_vacio),
    "jbig2_delgado": ("imagen", "JBIG2 de un píxel de ancho y 2^29 de alto (ZigZagPdf).", jbig2_delgado),
    "ve_ramas": ("interprete", "PDF válido: una capa cuya condición da 100^4 consultas (Cove).", ve_ramas),
    "lista_opciones": ("interprete", "Cuatrocientas listas de formulario con 4.096 opciones y 65.536 elegidas (tiempo cuadrático; Tizona).", lista_opciones),
    "xref_cadena": ("estructura", "PDF válido: cien mil actualizaciones, cada una con su xref (pila; Tizona).", xref_cadena),
    "recortes_texto": ("interprete", "PDF válido: veinte mil recortes con una letra enorme, uno dentro de otro (Cove).", recortes_texto),
    "recortes_curvos": ("interprete", "PDF válido: siete mil recortes curvos, uno dentro de otro, y pintura al cerrar cada uno (Cove).", recortes_curvos),
    "patrones_sin_color": ("interprete", "PDF válido: cuarenta mosaicos sin color en cadena, cada uno pintado dos veces en el anterior (2^40; Cove).", patrones_sin_color),
    "guiones_minimos": ("interprete", "PDF válido: cinco mil líneas de lado a lado con guiones de dos milésimas y media de punto (Cove).", guiones_minimos),
    "objeto_sin_cerrar": ("estructura", "Doscientos cincuenta mil objetos seguidos que abren una cadena y no la cierran (pdfcer).", objeto_sin_cerrar),
    "predictor_vacio": ("descompresion", "Predictor PNG con 2^31 - 1 colores y columnas, sobre un Flate sin datos (pdfcer).", predictor_vacio),
    "contenidos_ramas": ("estructura", "/Contents con seis niveles de listas, cada una con treinta veces la siguiente (30^6 trozos; pdfcer).", contenidos_ramas),
    "recursos_heredados": ("estructura", "PDF válido: cinco mil páginas que heredan unos recursos de cincuenta mil claves (pdfcer).", recursos_heredados),
    "xref_al_mismo": ("estructura", "Trescientas mil entradas de la xref que apuntan al mismo objeto, que es enorme (pdfcer).", xref_al_mismo),
    "mosaico_sin_paso": ("interprete", "Mosaico con un paso de 10^-17 y una celda de 10^21 de alto (bucle que no avanza; Centollo).", mosaico_sin_paso),
    "jpeg_app": ("descompresion", "PDF válido: un JPEG con tres mil quinientos segmentos APP1 vacíos de 64 KB (Centollo).", jpeg_app),
    "mascara_cambiada": ("interprete", "PDF válido: cuatro mil cambios de máscara suave bajo un recorte de cincuenta mil lados (LeyendaPDF).", mascara_cambiada),
}


# --------------------------------------------------------------------------------------------- fuzzing

SEMILLAS_FUZZ = {"basico": base_valido, "imagen": seed_imagen, "funcion": seed_funcion,
                 "objstm": seed_objstm, "fuente": seed_fuente}

_EXTREMOS = [b"0", b"1", b"-1", b"2147483647", b"-2147483648", b"4294967295",
             b"999999999999", b"18446744073709551615", b"0.0", b"1e308", b"-1e308"]


def _mutar(base, rng):
    """Una mutación determinista del PDF `base`, con una estrategia al azar."""
    m = bytearray(base)
    modo = rng.random()
    if modo < 0.26:  # voltear bits sueltos
        for _ in range(rng.randint(1, 48)):
            p = rng.randrange(len(m))
            m[p] ^= 1 << rng.randrange(8)
    elif modo < 0.44:  # truncar
        m = m[:rng.randrange(max(1, len(m)))]
    elif modo < 0.60:  # inyectar basura
        p = rng.randrange(len(m))
        m[p:p] = bytes(rng.randrange(256) for _ in range(rng.randint(1, 96)))
    elif modo < 0.80:  # cambiar un número por un valor extremo (longitudes, offsets, /Width, /Index...)
        nums = list(re.finditer(rb"-?\d+", m))
        if nums:
            g = rng.choice(nums)
            m = m[:g.start()] + rng.choice(_EXTREMOS) + m[g.end():]
        else:
            m[rng.randrange(len(m))] ^= 0xff
    else:  # corromper el interior de un stream (datos comprimidos, imágenes...)
        i = m.find(b"stream")
        j = m.find(b"endstream", i + 6) if i != -1 else -1
        if i != -1 and j > i + 7:
            for _ in range(rng.randint(1, 24)):
                m[rng.randrange(i + 7, j)] ^= 1 << rng.randrange(8)
        else:
            m[rng.randrange(len(m))] ^= 0xff
    return bytes(m)


def fuzz(semilla, n, out):
    """Muta de forma determinista varios PDFs válidos que ejercitan distinto parser (texto, imagen, función tipo 4,
    object streams con xref stream), con varias estrategias. Reproducible con la semilla."""
    rng = random.Random(semilla)
    carpeta = os.path.join(out, "fuzz")
    os.makedirs(carpeta, exist_ok=True)
    for viejo in os.listdir(carpeta):  # no dejar ficheros de una tanda anterior
        if viejo.endswith(".pdf"):
            os.remove(os.path.join(carpeta, viejo))
    por = max(1, n // len(SEMILLAS_FUZZ))
    i = 0
    for nombre, fn in SEMILLAS_FUZZ.items():
        base = fn()
        for _ in range(por):
            with open(os.path.join(carpeta, "fuzz_%s_%04d.pdf" % (nombre, i)), "wb") as f:
                f.write(_mutar(base, rng))
            i += 1
    print("fuzz: %d ficheros (%d semillas × %d) en %s, semilla %d" % (i, len(SEMILLAS_FUZZ), por, carpeta, semilla))


hostil_fallos.H = sys.modules[__name__]
CASOS.update(hostil_fallos.LISTA)

# --------------------------------------------------------------------------------------------- principal

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("casos", nargs="+", help="'todos', 'fuzz' o nombres de casos: " + ", ".join(CASOS))
    ap.add_argument("--out", default=os.path.join(os.path.dirname(__file__), "out", "hostil"))
    ap.add_argument("--semilla", type=int, help="semilla de la ronda: cambia los casos y el fuzzing (sin ella, "
                    "los casos de siempre y el fuzzing con la semilla 20261220)")
    ap.add_argument("--n", type=int, default=150, help="número de ficheros de fuzzing")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    params = {}
    if args.semilla is not None:
        aplicar_semilla(args.semilla)
        params = {**tamanos(args.semilla), **hostil_fallos.tamanos(args.semilla)}
    with open(os.path.join(args.out, "semilla.json"), "w") as f:
        f.write('{"semilla": %s}\n' % ("null" if args.semilla is None else args.semilla))

    pedidos = list(CASOS) if args.casos == ["todos"] else [c for c in args.casos if c != "fuzz"]
    for nombre in pedidos:
        if nombre not in CASOS:
            raise SystemExit("caso desconocido: %s" % nombre)
        _, desc, fn = CASOS[nombre]
        data = fn(**params.get(nombre, {}))
        with open(os.path.join(args.out, nombre + ".pdf"), "wb") as f:
            f.write(data)
        print("%-20s %8d B  %s" % (nombre, len(data), desc))
    if "fuzz" in args.casos or args.casos == ["todos"]:
        fuzz(20261220 if args.semilla is None else args.semilla, args.n, args.out)


if __name__ == "__main__":
    main()
