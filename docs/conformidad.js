// Generado por medir/conformidad.py web: no editar a mano.
window.ARENA_CONFORMIDAD = {
 "generado": "2026-12-28",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "limite": 30,
 "umbral": 16.0,
 "pruebas": [
  {
   "id": "base_devicergb",
   "categoria": "base",
   "desc": "Relleno DeviceRGB liso (prueba de cordura del arnés)."
  },
  {
   "id": "union_inglete",
   "categoria": "base",
   "desc": "Trazo grueso con unión en inglete (0 j): solo la punta del inglete tapa el centro."
  },
  {
   "id": "inglete_largo",
   "categoria": "base",
   "desc": "Inglete muy largo: sale si cabe en el límite del fichero (M) y se bisela si no."
  },
  {
   "id": "punto_remate",
   "categoria": "base",
   "desc": "Punto suelto (m h S): un disco con remate redondo y nada con los otros dos."
  },
  {
   "id": "puntos_nulos",
   "categoria": "base",
   "desc": "Miles de puntos sueltos con remate plano y unión redonda en un solo path: no pintan nada."
  },
  {
   "id": "filtro_asciihex",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCIIHexDecode."
  },
  {
   "id": "filtro_ascii85",
   "categoria": "filtro",
   "desc": "Contenido comprimido con ASCII85Decode."
  },
  {
   "id": "filtro_rle",
   "categoria": "filtro",
   "desc": "Contenido comprimido con RunLengthDecode."
  },
  {
   "id": "filtro_lzw",
   "categoria": "filtro",
   "desc": "Contenido comprimido con LZWDecode."
  },
  {
   "id": "filtro_flate_pred",
   "categoria": "filtro",
   "desc": "Imagen Flate con predictor PNG (Predictor 12)."
  },
  {
   "id": "filtro_ccitt",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode (G4 / T.6) con un dibujo sobre otro color."
  },
  {
   "id": "filtro_dct",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode (JPEG baseline, gris)."
  },
  {
   "id": "ccitt_g3",
   "categoria": "filtro",
   "desc": "ImageMask CCITTFaxDecode G3 1-D (/K 0, T.4) con un dibujo sobre otro color."
  },
  {
   "id": "jpeg_progresivo",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode progresiva (SOF2, gris) con barridos de refinamiento."
  },
  {
   "id": "jpeg_color",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode en color (YCbCr 4:2:0, con coeficientes AC y marcadores de reinicio)."
  },
  {
   "id": "jpeg_cmyk",
   "categoria": "filtro",
   "desc": "Imagen DCTDecode CMYK de Adobe (YCCK), invertida con /Decode y sin invertir."
  },
  {
   "id": "jbig2_generica",
   "categoria": "JBIG2",
   "desc": "JBIG2: regiones genéricas (las cuatro plantillas, píxeles adaptativos, TPGD, MMR)."
  },
  {
   "id": "jbig2_pagina",
   "categoria": "JBIG2",
   "desc": "JBIG2: páginas por franjas y operadores para combinar regiones."
  },
  {
   "id": "jbig2_semitonos",
   "categoria": "JBIG2",
   "desc": "JBIG2: semitonos (diccionarios de patrones y rejillas)."
  },
  {
   "id": "jbig2_refinamiento",
   "categoria": "JBIG2",
   "desc": "JBIG2: regiones de refinamiento."
  },
  {
   "id": "jbig2_simbolos",
   "categoria": "JBIG2",
   "desc": "JBIG2: diccionarios de símbolos y regiones de texto, con codificación aritmética."
  },
  {
   "id": "jbig2_huffman",
   "categoria": "JBIG2",
   "desc": "JBIG2: símbolos y texto con tablas de Huffman, de serie y propias."
  },
  {
   "id": "jbig2_simbolos_refinados",
   "categoria": "JBIG2",
   "desc": "JBIG2: símbolos y texto con refinamiento."
  },
  {
   "id": "color_separation",
   "categoria": "color",
   "desc": "Espacio /Separation con alternativa DeviceRGB."
  },
  {
   "id": "color_devicen",
   "categoria": "color",
   "desc": "Espacio /DeviceN (2 componentes) con alternativa DeviceRGB."
  },
  {
   "id": "color_indexed",
   "categoria": "color",
   "desc": "Espacio /Indexed sobre DeviceRGB (paleta)."
  },
  {
   "id": "indexed_rango",
   "categoria": "color",
   "desc": "/Indexed con índices fuera de la paleta: vale el más cercano."
  },
  {
   "id": "color_lab",
   "categoria": "color",
   "desc": "Espacio /Lab (CIE), gris neutro (a*=b*=0)."
  },
  {
   "id": "recorte_patron",
   "categoria": "base",
   "desc": "Recortes encadenados, cada uno con la página tapada detrás, y después un degradado o un Form."
  },
  {
   "id": "miniatura",
   "categoria": "estructura",
   "desc": "Una miniatura (/Thumb) de otro color: no es la página."
  },
  {
   "id": "multiply_form",
   "categoria": "transparencia",
   "desc": "Multiply en un Form sin /Group: se funde con lo que hay en la página."
  },
  {
   "id": "sombra_tinta",
   "categoria": "sombreado",
   "desc": "Sombreado axial en un espacio /Separation."
  },
  {
   "id": "forms_pagina",
   "categoria": "estructura",
   "desc": "Seiscientos Forms con el /BBox de la página entera."
  },
  {
   "id": "forms_sellos",
   "categoria": "estructura",
   "desc": "Veinticinco mil usos de un Form: con el color de quien lo usa y recortado por su /BBox."
  },
  {
   "id": "cajas_alfa",
   "categoria": "transparencia",
   "desc": "Miles de rectángulos en un solo path, translúcido: es una sola figura."
  },
  {
   "id": "cajas_trazo",
   "categoria": "transparencia",
   "desc": "Miles de rectángulos en un solo path, con el trazo translúcido."
  },
  {
   "id": "fusion_declarada",
   "categoria": "transparencia",
   "desc": "Un path denso y opaco en una página que declara un modo de fusión y no lo usa."
  },
  {
   "id": "patron_anidado",
   "categoria": "estructura",
   "desc": "Un mosaico relleno con otro que tiene huecos: por ellos se ve lo de debajo."
  },
  {
   "id": "color_inicial",
   "categoria": "color",
   "desc": "Color inicial de cada espacio: rellenar tras `cs` sin `sc` (Separation, Indexed y DeviceCMYK)."
  },
  {
   "id": "bitshift",
   "categoria": "color",
   "desc": "Operador `bitshift` en una función de tipo 4, en los dos sentidos."
  },
  {
   "id": "funcion_mas",
   "categoria": "color",
   "desc": "Números con un `+` delante en una función de tipo 4."
  },
  {
   "id": "funcion_not",
   "categoria": "color",
   "desc": "Operador `not` detrás de una comparación en una función de tipo 4."
  },
  {
   "id": "funcion_grande",
   "categoria": "color",
   "desc": "Función de tipo 4 con cuentas que pasan de 2^31."
  },
  {
   "id": "indexed_decode",
   "categoria": "color",
   "desc": "Imagen con paleta y un /Decode que suma tres a cada índice."
  },
  {
   "id": "costura_larga",
   "categoria": "color",
   "desc": "Función de tipo 3 que cose 1.500 tramos."
  },
  {
   "id": "sombra_axial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 2 (axial)."
  },
  {
   "id": "sombra_radial",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 3 (radial)."
  },
  {
   "id": "patron_sombreado",
   "categoria": "sombreado",
   "desc": "Patrón de sombreado (PatternType 2)."
  },
  {
   "id": "fondo_patron",
   "categoria": "sombreado",
   "desc": "/Background de un sombreado axial sin /Extend usado como patrón."
  },
  {
   "id": "sombra_type1",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 1 (basado en función)."
  },
  {
   "id": "sombra_type4",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 4 (malla Gouraud de triángulos)."
  },
  {
   "id": "sombra_type5",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 5 (malla Gouraud reticular)."
  },
  {
   "id": "sombra_type6",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 6 (malla de parches de Coons)."
  },
  {
   "id": "sombra_type7",
   "categoria": "sombreado",
   "desc": "Sombreado tipo 7 (malla de parches tensor)."
  },
  {
   "id": "trans_alpha",
   "categoria": "transparencia",
   "desc": "Alfa constante (ca del ExtGState)."
  },
  {
   "id": "trans_multiply",
   "categoria": "transparencia",
   "desc": "Modo de fusión Multiply."
  },
  {
   "id": "relleno_trazo",
   "categoria": "transparencia",
   "desc": "Rellenar y trazar a la vez (B) con alfa: un solo objeto."
  },
  {
   "id": "trans_grupo",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia (/Group)."
  },
  {
   "id": "trans_softmask",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia (SMask)."
  },
  {
   "id": "imagen_smask",
   "categoria": "transparencia",
   "desc": "Imagen con máscara suave propia (/SMask de imagen)."
  },
  {
   "id": "imagen_mask_color",
   "categoria": "transparencia",
   "desc": "Imagen con máscara por clave de color (/Mask [min max ...])."
  },
  {
   "id": "grupo_knockout",
   "categoria": "transparencia",
   "desc": "Grupo de transparencia aislado con knockout (/K true)."
  },
  {
   "id": "grupo_no_aislado",
   "categoria": "transparencia",
   "desc": "Grupo no aislado con Multiply dentro (se funde con lo de debajo)."
  },
  {
   "id": "smask_bc",
   "categoria": "transparencia",
   "desc": "Máscara suave de luminancia con fondo /BC blanco."
  },
  {
   "id": "smask_tr",
   "categoria": "transparencia",
   "desc": "Máscara suave con función de transferencia /TR (invierte)."
  },
  {
   "id": "smask_none",
   "categoria": "transparencia",
   "desc": "Máscaras suaves seguidas: cada una sustituye a la anterior y /SMask /None la quita."
  },
  {
   "id": "smask_solape",
   "categoria": "transparencia",
   "desc": "Dos rellenos del mismo color que se pisan bajo una máscara suave: son dos objetos."
  },
  {
   "id": "mascara_fina",
   "categoria": "transparencia",
   "desc": "Imágenes con una máscara (/SMask y /Mask) mucho más fina que ellas."
  },
  {
   "id": "bm_lista",
   "categoria": "transparencia",
   "desc": "/BM con una lista de modos: vale el primero que se conozca."
  },
  {
   "id": "fusion_papel",
   "categoria": "transparencia",
   "desc": "Difference donde no hay nada pintado: el papel no entra en la mezcla."
  },
  {
   "id": "fusion_no_separable",
   "categoria": "transparencia",
   "desc": "Modos de fusión no separables (Hue, Saturation, Color y Luminosity)."
  },
  {
   "id": "fuente_type3",
   "categoria": "fuente",
   "desc": "Fuente Type3 (glifo con procedimiento propio)."
  },
  {
   "id": "fuente_truetype",
   "categoria": "fuente",
   "desc": "Fuente simple /TrueType embebida (FontFile2)."
  },
  {
   "id": "fuente_type0",
   "categoria": "fuente",
   "desc": "Fuente /Type0 CIDFontType2 embebida (Identity-H)."
  },
  {
   "id": "fuente_cff",
   "categoria": "fuente",
   "desc": "Fuente CFF/Type1C embebida (FontFile3)."
  },
  {
   "id": "fuente_type1",
   "categoria": "fuente",
   "desc": "Fuente Type1 embebida (FontFile, eexec)."
  },
  {
   "id": "fuente_estandar",
   "categoria": "fuente",
   "desc": "Fuente estándar sin incrustar (Helvetica-Bold): métricas y glifos propios."
  },
  {
   "id": "type0_cmap",
   "categoria": "fuente",
   "desc": "Fuente /Type0 con un CMap embebido (espacio de códigos mixto)."
  },
  {
   "id": "identity_v",
   "categoria": "fuente",
   "desc": "Fuente /Type0 en escritura vertical (Identity-V, DW2 por defecto)."
  },
  {
   "id": "texto_recorte",
   "categoria": "fuente",
   "desc": "Texto en modo de recorte (7 Tr) con una fuente embebida."
  },
  {
   "id": "recorte_solapado",
   "categoria": "fuente",
   "desc": "Recorte con texto (7 Tr) de dos glifos solapados: un solo path."
  },
  {
   "id": "glifos_opuestos",
   "categoria": "fuente",
   "desc": "Dos glifos solapados, uno en espejo: se pintan los dos, no se restan."
  },
  {
   "id": "glifo_opuesto",
   "categoria": "fuente",
   "desc": "Un glifo con dos contornos que giran en sentidos contrarios, uno al lado del otro."
  },
  {
   "id": "type3_d0",
   "categoria": "fuente",
   "desc": "Fuente Type3 sin recursos propios: un glifo con su color (d0) y otro con el del texto (d1)."
  },
  {
   "id": "post_cambiada",
   "categoria": "fuente",
   "desc": "TrueType con los nombres de la tabla post cambiados: manda la cmap."
  },
  {
   "id": "tounicode_simbolica",
   "categoria": "fuente",
   "desc": "TrueType simbólica con /ToUnicode: no sirve para elegir el glifo."
  },
  {
   "id": "vertical_tj",
   "categoria": "fuente",
   "desc": "Ajustes de TJ en escritura vertical: mueven el texto por la columna."
  },
  {
   "id": "capa_oculta",
   "categoria": "capas",
   "desc": "Contenido opcional (OCG) con una capa marcada OFF."
  },
  {
   "id": "ocmd",
   "categoria": "capas",
   "desc": "Contenido opcional con diccionarios de pertenencia (OCMD, /AnyOn y /AllOn)."
  },
  {
   "id": "capa_texto",
   "categoria": "capas",
   "desc": "Texto dentro de una capa apagada: no se pinta, pero avanza."
  },
  {
   "id": "capa_xobject",
   "categoria": "capas",
   "desc": "Form XObject e imagen con /OC de una capa apagada."
  },
  {
   "id": "imagen_inline",
   "categoria": "estructura",
   "desc": "Imagen en línea BI/ID/EI."
  },
  {
   "id": "form_xobject",
   "categoria": "estructura",
   "desc": "Form XObject invocado con Do."
  },
  {
   "id": "contenido_trozos",
   "categoria": "estructura",
   "desc": "Una página con 25.000 streams de contenido."
  },
  {
   "id": "anotacion_ap",
   "categoria": "estructura",
   "desc": "Anotación /Ink con apariencia (/AP), escalada a su /Rect, y otra oculta (/F 2)."
  },
  {
   "id": "texto_patron",
   "categoria": "fuente",
   "desc": "Texto (TrueType embebida) rellenado con un patrón de teselado."
  },
  {
   "id": "patron_teselado",
   "categoria": "estructura",
   "desc": "Patrón de teselado (PatternType 1)."
  },
  {
   "id": "cropbox",
   "categoria": "estructura",
   "desc": "Página con /CropBox menor que la /MediaBox y descentrada."
  },
  {
   "id": "bx_ex",
   "categoria": "estructura",
   "desc": "Operadores desconocidos dentro de BX/EX (se ignoran)."
  },
  {
   "id": "cifrado_rc4",
   "categoria": "estructura",
   "desc": "PDF cifrado con RC4 de 128 bits (/V 2 /R 3, contraseña de usuario vacía)."
  },
  {
   "id": "cifrado_aes",
   "categoria": "estructura",
   "desc": "PDF cifrado con AES-128 (/V 4 /R 4, /AESV2, contraseña de usuario vacía)."
  }
 ],
 "lectores": [
  {
   "id": "pdfium",
   "nombre": "PDFium 8206",
   "nota": "Chrome, Edge",
   "autor": null,
   "emoji": null
  },
  {
   "id": "mupdf",
   "nombre": "MuPDF 1.28.7",
   "nota": "zathura",
   "autor": null,
   "emoji": null
  },
  {
   "id": "asscii",
   "nombre": "ASSCII 0.9 / MuPDF 1.28.7",
   "nota": "MuPDF con dispositivo ASCII ANSI 256, hasta 80 × 40",
   "autor": "@LarryWalters_",
   "emoji": null
  },
  {
   "id": "sumatrapdf",
   "nombre": "SumatraPDF 3.6.1",
   "nota": "su motor, compilado en macOS",
   "autor": null,
   "emoji": null
  },
  {
   "id": "pdfjs",
   "nombre": "pdf.js 6.5.438",
   "nota": "Firefox; medido en Node",
   "autor": null,
   "emoji": null
  },
  {
   "id": "pdfkit",
   "nombre": "PDFKit macOS 26.6.2",
   "nota": "Vista Previa, Safari",
   "autor": null,
   "emoji": null
  },
  {
   "id": "poppler",
   "nombre": "Poppler 24.04.0",
   "nota": "Evince, Okular",
   "autor": null,
   "emoji": null
  },
  {
   "id": "ghostscript",
   "nombre": "Ghostscript 10.08.1",
   "nota": "",
   "autor": null,
   "emoji": null
  },
  {
   "id": "xpdf",
   "nombre": "Xpdf 4.06",
   "nota": "un proceso nuevo por paso",
   "autor": null,
   "emoji": null
  },
  {
   "id": "puntillista",
   "nombre": "El Puntillista 5 (KriptaPDF 53b5cea)",
   "nota": "derivado de KriptaPDF y kret-pdf-engine",
   "autor": "felipebasurto",
   "emoji": null
  },
  {
   "id": "laminapdf",
   "nombre": "LeyendaPDF 0.9.0",
   "nota": "motor propio en C++20; antes, LaminaPDF",
   "autor": "NachE",
   "emoji": null
  },
  {
   "id": "kret-pdf-engine",
   "nombre": "kret-pdf-engine 0.1.0 (arena-d2bdff5)",
   "nota": "",
   "autor": "no0bie",
   "emoji": null
  },
  {
   "id": "boquitapdf",
   "nombre": "BoquitaPDF 3.2.1",
   "nota": "",
   "autor": "AlekJulM",
   "emoji": null
  },
  {
   "id": "kriptapdf",
   "nombre": "KriptaPDF The Two Towers 235fad5",
   "nota": "derivado de kret-pdf-engine",
   "autor": "Kripta-Studios",
   "emoji": null
  },
  {
   "id": "quijote",
   "nombre": "Quijote 2 + MuPDF 1.28.7",
   "nota": "MuPDF más motores propios contra los molinos de viento",
   "autor": "DVerdeV",
   "emoji": null
  },
  {
   "id": "sioyek",
   "nombre": "Sioyek 2.0.0",
   "nota": "su motor, MuPDF 1.20.0, con sus pasos",
   "autor": null,
   "emoji": null
  },
  {
   "id": "churro",
   "nombre": "Churro (con chocolate) 2.2 (PHP 8.6.0)",
   "nota": "PHP sin extensiones de dibujo: se escribe su propio código máquina",
   "autor": "williamgds",
   "emoji": null
  },
  {
   "id": "anacleto",
   "nombre": "Anacleto 0.5.0",
   "nota": "motor propio, desde cero",
   "autor": "vgb95",
   "emoji": null
  },
  {
   "id": "pdfinitivo",
   "nombre": "PDFinitivo 0.1.5",
   "nota": "motor propio en Rust",
   "autor": "WinixRunFun",
   "emoji": null
  },
  {
   "id": "darkline",
   "nombre": "Darkline 1133152",
   "nota": "su motor, hayro, en Rust",
   "autor": null,
   "emoji": null
  },
  {
   "id": "onlyoffice",
   "nombre": "ONLYOFFICE 10.0.0.169",
   "nota": "Desktop Editors y Docs",
   "autor": null,
   "emoji": null
  },
  {
   "id": "galgo",
   "nombre": "Galgo 0.1.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "s-counago",
   "emoji": null
  },
  {
   "id": "centollo",
   "nombre": "centollo-pdf 1.9.0",
   "nota": "motor propio en Rust, rasterizado en CPU",
   "autor": "kudedev",
   "emoji": null
  },
  {
   "id": "tinta",
   "nombre": "tinta 0.5.0",
   "nota": "visor minimalista en Rust, motor propio y MuPDF",
   "autor": "ivanheral",
   "emoji": null
  },
  {
   "id": "teseo",
   "nombre": "Teseo 0.1.0",
   "nota": "motor propio en Blood, sin dependencias",
   "autor": "aintoniodev",
   "emoji": null
  },
  {
   "id": "gopdf",
   "nombre": "goPDF 0.1.8",
   "nota": "motor propio en Go puro, sin cgo",
   "autor": "antooro",
   "emoji": null
  },
  {
   "id": "reader-core",
   "nombre": "reader-core 0.5.1",
   "nota": "motor en Rust puro sobre Hayro y Vello CPU",
   "autor": "caviri",
   "emoji": null
  },
  {
   "id": "cotapdf",
   "nombre": "Cota PDF 0.1.9",
   "nota": "motor propio en Rust, sin MuPDF ni PDFium",
   "autor": "robexe7",
   "emoji": null
  },
  {
   "id": "parrocha",
   "nombre": "parrocha 0.1.13",
   "nota": "motor propio en C++23, sin dependencias",
   "autor": "jesus-seijas-sp",
   "emoji": null
  },
  {
   "id": "goodhartpdf",
   "nombre": "GoodhartPDF 1.0.0",
   "nota": "motor propio en C11, con una ruta rápida por cada monstruo y un intérprete general de respaldo",
   "autor": "XMihura",
   "emoji": null
  },
  {
   "id": "zigzagpdf",
   "nombre": "ZigZagPdf 0.1.11",
   "nota": "motor propio en Zig",
   "autor": "Somaliadreams",
   "emoji": null
  },
  {
   "id": "legio",
   "nombre": "Legio 0.2.1",
   "nota": "motor propio en C, con MuPDF de reserva",
   "autor": "CarlosCaoLopez",
   "emoji": null
  },
  {
   "id": "solstice",
   "nombre": "Solstice 0.8.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null
  },
  {
   "id": "corchete",
   "nombre": "Corchete 0.19",
   "nota": "lector en Brainfuck con marcas propias, traducido a C",
   "autor": "Gmarcoel",
   "emoji": null
  },
  {
   "id": "thorpedf",
   "nombre": "Thorpedf 1.0.0",
   "nota": "motor propio en C11, desde cero",
   "autor": "imadp7",
   "emoji": null
  },
  {
   "id": "bloodpdf",
   "nombre": "BloodPDF 0.1.0",
   "nota": "motor propio en Blood",
   "autor": "ikurotime",
   "emoji": null
  },
  {
   "id": "cobolpdf",
   "nombre": "COBOL PDF 0.6.2",
   "nota": "motor propio en COBOL",
   "autor": "ddmr2811",
   "emoji": null
  },
  {
   "id": "colibri",
   "nombre": "Colibrí 1.3.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "albumon",
   "emoji": null
  },
  {
   "id": "cove",
   "nombre": "Cove 0.1.0",
   "nota": "MuPDF 1.27.2 con cambios propios y dibujo en bandas en Rust",
   "autor": "AOE-234",
   "emoji": null
  },
  {
   "id": "emipdf",
   "nombre": "emiPDF 1.1.0",
   "nota": "motor propio en C, con MuPDF de reserva",
   "autor": "emidevv",
   "emoji": null
  },
  {
   "id": "fiuuboom",
   "nombre": "Fiuu-Boom 0.4.0",
   "nota": "BobMaxxing y gracias Claude por hacer que RPG funcione en Mac",
   "autor": "javieratomic",
   "emoji": null
  },
  {
   "id": "graimitopdf",
   "nombre": "GraimitoPDF 0.1.6",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "frank-graimito",
   "emoji": null
  },
  {
   "id": "h1st0ry",
   "nombre": "H1st0ry 0.1.13",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "felipe9962",
   "emoji": null
  },
  {
   "id": "lectorjavaphpero",
   "nombre": "lectorJavaPhpero 1.0.0",
   "nota": "motor propio a medias: PHP lee el PDF y Java lo dibuja",
   "autor": "2mandos1neurona",
   "emoji": null
  },
  {
   "id": "lince",
   "nombre": "Lince 0.1.0",
   "nota": "motor propio en Rust, solo biblioteca estándar",
   "autor": "Guamusti",
   "emoji": null
  },
  {
   "id": "orwinkpdf",
   "nombre": "OrwinkPDF 0.1.1",
   "nota": "motor propio en C++23, sin dependencias",
   "autor": "dafmdev",
   "emoji": null
  },
  {
   "id": "pdfcer",
   "nombre": "pdfcer 0.204.0",
   "nota": "motor propio en Rust (MIT), sin MuPDF ni PDFium",
   "autor": "KenM76",
   "emoji": null
  },
  {
   "id": "pelicanopdf",
   "nombre": "PelicanoPDF 0.6.1",
   "nota": "deriva de H1st0ry, en Rust; cada letra una vez, y todo repartido entre núcleos",
   "autor": "byneur",
   "emoji": null
  },
  {
   "id": "sangria",
   "nombre": "Sangría 0.1.1",
   "nota": "motor propio en Blood, sin dependencias",
   "autor": "Nsttt",
   "emoji": null
  },
  {
   "id": "sanguina",
   "nombre": "sanguina 0.1.9",
   "nota": "motor propio en Blood, sin dependencias",
   "autor": "rafadc",
   "emoji": null
  },
  {
   "id": "tizona",
   "nombre": "Tizona 0.1.3",
   "nota": "motor en Rust, derivado de GraimitoPDF",
   "autor": "ect2000",
   "emoji": null
  }
 ],
 "resultados": {
  "pdfium": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 61.0,
    "medio": [
     128,
     166,
     132
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 13.3,
    "medio": [
     97,
     131,
     41
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     219,
     165,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 61.5,
    "medio": [
     144,
     218,
     136
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     180,
     178,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     39,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     100,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     143,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     27,
     19,
     127
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     22,
     89,
     165
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     180,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     65,
     34,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     138,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 28.7,
    "medio": [
     86,
     128,
     187
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     168,
     164,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     213,
     90
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     38,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "mupdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     184,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     44,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     53,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     116,
     33
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     84,
     141,
     22
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     56,
     33
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     225,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     100,
     225
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     218,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     76,
     160
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     216,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     105,
     65
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     67,
     198
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     100,
     62
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     96,
     73
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     141,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     114,
     46,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     74,
     51,
     191
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     222,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 105.3,
    "medio": [
     22,
     196,
     158
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     80,
     184
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     140,
     31
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     155,
     224,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     27,
     19,
     127
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     22,
     89,
     165
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     46,
     180,
     103
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     65,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     150,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     37,
     138,
     168
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     40,
     197,
     118
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     178
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     18,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     39,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 1.5,
    "medio": [
     166,
     162,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     176,
     212,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     90,
     80,
     216
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     138,
     37,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     203,
     103,
     178
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     112,
     193,
     70
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     227,
     211,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     74,
     87,
     59
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     154,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     34,
     136
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     78,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     197
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     76,
     17,
     167
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     76,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     62,
     40,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     203,
     58,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     70,
     224
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     195,
     212
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.3,
    "medio": [
     120,
     45,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     78,
     95,
     17
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     197,
     103
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     39,
     199,
     59
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     45,
     142
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     236,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     211,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "asscii": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 12.7,
    "medio": [
     160,
     200,
     208
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 93.0,
    "medio": [
     150,
     65,
     0
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 76.9,
    "medio": [
     150,
     65,
     65
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 127.8,
    "medio": [
     78,
     208,
     240
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "mal",
    "dif": 16.6,
    "medio": [
     71,
     155,
     0
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 10.7,
    "medio": [
     78,
     240,
     208
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 10.0,
    "medio": [
     52,
     52,
     52
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 10.5,
    "medio": [
     240,
     128,
     200
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 14.7,
    "medio": [
     125,
     125,
     235
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "mal",
    "dif": 27.0,
    "medio": [
     75,
     206,
     75
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 4.6,
    "medio": [
     208,
     164,
     162
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 3.2,
    "medio": [
     185,
     185,
     185
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 4.7,
    "medio": [
     209,
     171,
     162
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 2.3,
    "medio": [
     96,
     197,
     96
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 5.0,
    "medio": [
     238,
     75,
     158
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 13.5,
    "medio": [
     162,
     0,
     230
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "mal",
    "dif": 19.6,
    "medio": [
     0,
     208,
     128
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 9.7,
    "medio": [
     133,
     147,
     58
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 4.3,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 11.1,
    "medio": [
     100,
     198,
     102
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 11.7,
    "medio": [
     163,
     209,
     203
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 15.2,
    "medio": [
     74,
     101,
     74
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 4.5,
    "medio": [
     237,
     248,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 5.9,
    "medio": [
     155,
     71,
     195
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 25.2,
    "medio": [
     68,
     68,
     98
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 5.9,
    "medio": [
     75,
     103,
     75
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 46.8,
    "medio": [
     146,
     0,
     78
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 14.0,
    "medio": [
     240,
     160,
     78
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 9.9,
    "medio": [
     137,
     182,
     76
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 9.3,
    "medio": [
     114,
     59,
     83
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 14.2,
    "medio": [
     205,
     71,
     195
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 8.1,
    "medio": [
     65,
     65,
     190
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 11.6,
    "medio": [
     163,
     209,
     81
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "mal",
    "dif": 18.0,
    "medio": [
     66,
     94,
     231
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 9.4,
    "medio": [
     238,
     75,
     198
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "mal",
    "dif": 20.3,
    "medio": [
     158,
     158,
     75
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 9.6,
    "medio": [
     166,
     210,
     206
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 85.0,
    "medio": [
     71,
     125,
     235
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "mal",
    "dif": 17.1,
    "medio": [
     0,
     65,
     162
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "mal",
    "dif": 16.1,
    "medio": [
     0,
     158,
     167
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "mal",
    "dif": 21.7,
    "medio": [
     60,
     60,
     200
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 10.7,
    "medio": [
     205,
     71,
     71
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 6.9,
    "medio": [
     160,
     200,
     78
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "mal",
    "dif": 22.1,
    "medio": [
     75,
     198,
     127
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 14.7,
    "medio": [
     60,
     60,
     145
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 10.9,
    "medio": [
     238,
     75,
     106
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "mal",
    "dif": 17.5,
    "medio": [
     71,
     155,
     165
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 138.0,
    "medio": [
     240,
     160,
     160
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 7.6,
    "medio": [
     32,
     109,
     109
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 18.3,
    "medio": [
     240,
     160,
     77
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 5.4,
    "medio": [
     171,
     171,
     186
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 9.4,
    "medio": [
     169,
     203,
     81
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 33.4,
    "medio": [
     74,
     101,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 11.6,
    "medio": [
     95,
     95,
     233
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "mal",
    "dif": 93.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "mal",
    "dif": 129.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "mal",
    "dif": 68.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "mal",
    "dif": 181.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "mal",
    "dif": 118.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 95.9,
    "medio": [
     200,
     160,
     128
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 86.2,
    "medio": [
     126,
     166,
     75
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "mal",
    "dif": 97.9,
    "medio": [
     198,
     106,
     75
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "mal",
    "dif": 93.2,
    "medio": [
     160,
     160,
     208
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "mal",
    "dif": 73.7,
    "medio": [
     84,
     112,
     112
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "mal",
    "dif": 79.0,
    "medio": [
     129,
     209,
     163
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     153,
     153,
     153
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 78.7,
    "medio": [
     0,
     155,
     155
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 9.5,
    "medio": [
     0,
     198,
     206
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 76.5,
    "medio": [
     122,
     65,
     150
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 93.3,
    "medio": [
     0,
     123,
     191
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 10.6,
    "medio": [
     243,
     203,
     115
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 13.1,
    "medio": [
     208,
     128,
     77
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 11.3,
    "medio": [
     203,
     203,
     129
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "mal",
    "dif": 17.2,
    "medio": [
     75,
     198,
     75
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 9.1,
    "medio": [
     95,
     70,
     6
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 8.5,
    "medio": [
     63,
     63,
     148
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 15.7,
    "medio": [
     235,
     71,
     125
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 13.5,
    "medio": [
     65,
     65,
     122
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "mal",
    "dif": 23.0,
    "medio": [
     122,
     63,
     63
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "sumatrapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     184,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     44,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     53,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     116,
     33
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     84,
     141,
     22
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     56,
     33
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     225,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     100,
     225
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     218,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     76,
     160
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     216,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     105,
     65
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     67,
     198
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     100,
     62
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     96,
     73
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     141,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     114,
     46,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     74,
     51,
     191
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     222,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     193,
     161,
     47
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     80,
     184
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     140,
     31
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     155,
     224,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     27,
     19,
     127
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     22,
     89,
     165
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     46,
     180,
     103
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     65,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     150,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     37,
     138,
     168
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     40,
     197,
     118
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     178
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     18,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     39,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 1.5,
    "medio": [
     166,
     162,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     176,
     212,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     90,
     80,
     216
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     138,
     37,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     203,
     103,
     178
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     112,
     193,
     70
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     227,
     211,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     74,
     87,
     59
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     154,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     34,
     136
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     78,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     197
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     76,
     17,
     167
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     76,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     62,
     40,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     203,
     58,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     70,
     224
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     195,
     212
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.3,
    "medio": [
     120,
     45,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     78,
     95,
     17
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     197,
     103
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     39,
     199,
     59
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     63,
     45,
     142
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     236,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     211,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "pdfjs": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     140,
     70,
     35
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     160,
     214,
     181
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     208,
     208,
     209
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     171,
     171,
     171
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     87
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     96,
     75
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 65.3,
    "medio": [
     152,
     186,
     80
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     181,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.7,
    "medio": [
     66,
     61,
     123
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     163,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "pdfkit": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 86.7,
    "medio": [
     228,
     215,
     132
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.1,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     207,
     207,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 1.77,
    "medio": null,
    "objetivo": null,
    "casillas": [
     21,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.42,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.94,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     4,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 47.4,
    "medio": [
     162,
     155,
     139
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     180,
     179,
     178
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.2,
    "medio": [
     113,
     46,
     94
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     139,
     198,
     192
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.0,
    "medio": [
     66,
     62,
     124
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     138,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     86,
     127,
     187
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     236,
     153,
     162
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     168,
     164,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     213,
     90
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.0,
    "medio": [
     120,
     46,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 68.0,
    "medio": [
     84,
     138,
     106
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "poppler": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     140,
     70,
     35
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.95,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.43,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.12,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 66.0,
    "medio": [
     17,
     90,
     8
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     39,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     100,
     62
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     95,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "mal",
    "dif": 149.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     180,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     65,
     34,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 90.0,
    "medio": [
     65,
     61,
     123
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     138,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 29.0,
    "medio": [
     86,
     127,
     187
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     39,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     168,
     164,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     213,
     90
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     42,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     139,
     38,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     47,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     63,
     45,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "ghostscript": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.99,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     73,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     143,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "mal",
    "dif": 149.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "mal",
    "dif": 68.0,
    "medio": [
     70,
     223,
     187
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     181,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     213,
     92
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     139,
     38,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "xpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     140,
     70,
     35
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 12.7,
    "medio": null,
    "objetivo": null,
    "casillas": [
     6,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 0.52,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.96,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.11,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     171,
     171,
     171
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     39,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     100,
     62
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     95,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     143,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "mal",
    "dif": 149.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     180,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     65,
     34,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 90.0,
    "medio": [
     65,
     61,
     123
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     38,
     138,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     168,
     164,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     213,
     90
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     42,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     38,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "puntillista": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.5,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "laminapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     210,
     172
    ],
    "objetivo": [
     153,
     210,
     172
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     174,
     207
    ],
    "objetivo": [
     154,
     174,
     207
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     56,
     119
    ],
    "objetivo": [
     48,
     56,
     119
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     52,
     45
    ],
    "objetivo": [
     149,
     52,
     45
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     69,
     210
    ],
    "objetivo": [
     181,
     69,
     210
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     60,
     104
    ],
    "objetivo": [
     172,
     60,
     104
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     66,
     34
    ],
    "objetivo": [
     216,
     66,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     159,
     37
    ],
    "objetivo": [
     163,
     159,
     37
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     117,
     20
    ],
    "objetivo": [
     223,
     117,
     20
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     117,
     227
    ],
    "objetivo": [
     67,
     117,
     227
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     54,
     141
    ],
    "objetivo": [
     72,
     54,
     141
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     178,
     178
    ],
    "objetivo": [
     178,
     178,
     178
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     73,
     55,
     141
    ],
    "objetivo": [
     73,
     55,
     141
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     183,
     183,
     183
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     224,
     117,
     167
    ],
    "objetivo": [
     224,
     117,
     167
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     240,
     127
    ],
    "objetivo": [
     35,
     240,
     127
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     193,
     232
    ],
    "objetivo": [
     172,
     193,
     232
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     195,
     233
    ],
    "objetivo": [
     132,
     195,
     233
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     173,
     44
    ],
    "objetivo": [
     175,
     173,
     44
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     226,
     117,
     70
    ],
    "objetivo": [
     226,
     117,
     70
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     88,
     177
    ],
    "objetivo": [
     73,
     88,
     177
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     172,
     85
    ],
    "objetivo": [
     41,
     172,
     85
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     166,
     245
    ],
    "objetivo": [
     204,
     166,
     245
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     33,
     27
    ],
    "objetivo": [
     233,
     33,
     27
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     115,
     190,
     188
    ],
    "objetivo": [
     115,
     190,
     188
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     34,
     134
    ],
    "objetivo": [
     176,
     34,
     134
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     219,
     93,
     183
    ],
    "objetivo": [
     219,
     94,
     182
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     141,
     42
    ],
    "objetivo": [
     207,
     141,
     42
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     62,
     68,
     106
    ],
    "objetivo": [
     62,
     68,
     106
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     101,
     39,
     118
    ],
    "objetivo": [
     98,
     36,
     115
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     55,
     176
    ],
    "objetivo": [
     176,
     55,
     176
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     222,
     79
    ],
    "objetivo": [
     195,
     222,
     79
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     50,
     64
    ],
    "objetivo": [
     90,
     50,
     64
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     88,
     213
    ],
    "objetivo": [
     149,
     88,
     213
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     36,
     29
    ],
    "objetivo": [
     236,
     36,
     29
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     162,
     234,
     127
    ],
    "objetivo": [
     162,
     234,
     127
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     45
    ],
    "objetivo": [
     42,
     60,
     45
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     58,
     158
    ],
    "objetivo": [
     29,
     58,
     158
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     234,
     237
    ],
    "objetivo": [
     73,
     234,
     237
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     80,
     48
    ],
    "objetivo": [
     94,
     80,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     156,
     224
    ],
    "objetivo": [
     220,
     156,
     224
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     158,
     93
    ],
    "objetivo": [
     206,
     158,
     93
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     168,
     239
    ],
    "objetivo": [
     103,
     168,
     239
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     105,
     211
    ],
    "objetivo": [
     97,
     105,
     211
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     96,
     65
    ],
    "objetivo": [
     55,
     96,
     65
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     167,
     88
    ],
    "objetivo": [
     222,
     167,
     88
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     67,
     106
    ],
    "objetivo": [
     29,
     67,
     106
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     44,
     117,
     79
    ],
    "objetivo": [
     44,
     118,
     79
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     195,
     204
    ],
    "objetivo": [
     45,
     195,
     204
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     181,
     86
    ],
    "objetivo": [
     88,
     181,
     86
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     69,
     77
    ],
    "objetivo": [
     38,
     69,
     77
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     106,
     80
    ],
    "objetivo": [
     198,
     106,
     80
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     180,
     55
    ],
    "objetivo": [
     178,
     180,
     55
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     178,
     24
    ],
    "objetivo": [
     15,
     178,
     24
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     37,
     88,
     188
    ],
    "objetivo": [
     37,
     88,
     188
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     110,
     176
    ],
    "objetivo": [
     59,
     110,
     176
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     174,
     66,
     84
    ],
    "objetivo": [
     173,
     65,
     84
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     92,
     69,
     77
    ],
    "objetivo": [
     93,
     70,
     77
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     32,
     101,
     54
    ],
    "objetivo": [
     32,
     101,
     54
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     75,
     152
    ],
    "objetivo": [
     36,
     75,
     152
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     58,
     83
    ],
    "objetivo": [
     180,
     58,
     83
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     185,
     198,
     213
    ],
    "objetivo": [
     185,
     198,
     213
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     74,
     179
    ],
    "objetivo": [
     217,
     74,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     176,
     160
    ],
    "objetivo": [
     51,
     176,
     160
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     70,
     189
    ],
    "objetivo": [
     164,
     70,
     189
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     143,
     190,
     192
    ],
    "objetivo": [
     143,
     190,
     192
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     173,
     58
    ],
    "objetivo": [
     57,
     173,
     58
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     17,
     105
    ],
    "objetivo": [
     28,
     17,
     105
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     165,
     48
    ],
    "objetivo": [
     46,
     165,
     48
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     61,
     134
    ],
    "objetivo": [
     227,
     61,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     104,
     42,
     164
    ],
    "objetivo": [
     104,
     42,
     164
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     164
    ],
    "objetivo": [
     239,
     104,
     164
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     181,
     48
    ],
    "objetivo": [
     228,
     181,
     48
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     90,
     225
    ],
    "objetivo": [
     93,
     90,
     225
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     216,
     90
    ],
    "objetivo": [
     142,
     216,
     90
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     145,
     48
    ],
    "objetivo": [
     196,
     145,
     48
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     56,
     77
    ],
    "objetivo": [
     102,
     56,
     77
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     194,
     143
    ],
    "objetivo": [
     214,
     194,
     143
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     208,
     229
    ],
    "objetivo": [
     124,
     208,
     229
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     231,
     136
    ],
    "objetivo": [
     224,
     231,
     136
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     174,
     240
    ],
    "objetivo": [
     29,
     174,
     240
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     170,
     239
    ],
    "objetivo": [
     175,
     170,
     239
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     220,
     173
    ],
    "objetivo": [
     87,
     220,
     173
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     145,
     57
    ],
    "objetivo": [
     237,
     145,
     57
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     78,
     114
    ],
    "objetivo": [
     202,
     78,
     114
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     43,
     106
    ],
    "objetivo": [
     50,
     43,
     106
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     60,
     142,
     55
    ],
    "objetivo": [
     60,
     141,
     55
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     61,
     93
    ],
    "objetivo": [
     215,
     61,
     93
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     183,
     43
    ],
    "objetivo": [
     231,
     183,
     43
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     185,
     223
    ],
    "objetivo": [
     68,
     185,
     223
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     90,
     184
    ],
    "objetivo": [
     40,
     90,
     184
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     16,
     175
    ],
    "objetivo": [
     28,
     16,
     175
    ]
   }
  },
  "kret-pdf-engine": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.5,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     108,
     40,
     89
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "boquitapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     221,
     146,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "kriptapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.5,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "quijote": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     184,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     44,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     53,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     164,
     116,
     33
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     84,
     141,
     22
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     56,
     33
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     225,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     100,
     225
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     218,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     76,
     160
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     216,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     105,
     65
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     67,
     198
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     100,
     62
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     96,
     73
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     233,
     235,
     162
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     114,
     46,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     74,
     51,
     191
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     222,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 105.3,
    "medio": [
     22,
     196,
     158
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     80,
     184
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     140,
     31
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     155,
     224,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     27,
     19,
     127
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     22,
     89,
     165
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     46,
     180,
     103
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     65,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     150,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     37,
     138,
     168
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     40,
     197,
     118
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     178
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     18,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     39,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 1.5,
    "medio": [
     166,
     162,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     176,
     212,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     90,
     80,
     216
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     138,
     37,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     203,
     103,
     178
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     112,
     193,
     70
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     227,
     211,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     74,
     87,
     59
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     154,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     34,
     136
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     78,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     197
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     76,
     17,
     167
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     76,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     62,
     40,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     203,
     58,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     70,
     224
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     231,
     77,
     176
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.3,
    "medio": [
     120,
     45,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     78,
     95,
     17
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 67.8,
    "medio": [
     84,
     138,
     105
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     39,
     199,
     59
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     236,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     211,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "sioyek": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     184,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     44,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     17,
     53,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 122.0,
    "medio": [
     90,
     214,
     229
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     84,
     141,
     22
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     59,
     56,
     33
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     225,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     100,
     225
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     218,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     76,
     160
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     146,
     216,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     105,
     65
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     67,
     198
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     100,
     62
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     96,
     73
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     231,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     141,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     114,
     46,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     74,
     51,
     191
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     222,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     193,
     161,
     47
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     80,
     184
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     159,
     140,
     31
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     155,
     224,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     27,
     19,
     127
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     22,
     89,
     165
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.3,
    "medio": [
     46,
     180,
     103
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     65,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     150,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     37,
     138,
     168
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     40,
     197,
     118
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     178
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     18,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     39,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     218,
     187,
     133
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 1.5,
    "medio": [
     166,
     162,
     191
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     176,
     212,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     90,
     80,
     216
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     138,
     37,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     203,
     103,
     178
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     112,
     193,
     70
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     227,
     211,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     74,
     87,
     59
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     154,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     34,
     136
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     78,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     76,
     17,
     167
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     76,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     62,
     40,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     203,
     58,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     70,
     224
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     195,
     212
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.3,
    "medio": [
     120,
     45,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     78,
     95,
     17
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     197,
     103
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     39,
     199,
     59
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     63,
     45,
     142
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     236,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     211,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "churro": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "anacleto": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.5,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     96,
     197,
     90
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     100,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     185,
     95,
     73
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     108,
     41,
     89
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     209,
     60,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     150,
     201,
     69
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     181,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     221,
     146,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     47,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "pdfinitivo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 58.0,
    "medio": [
     128,
     128,
     128
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "mal",
    "dif": 206.9,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 6.21,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 6.36,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 6.09,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     108,
     41,
     89
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     41,
     135,
     229
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.3,
    "medio": [
     66,
     61,
     124
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 77.5,
    "medio": [
     59,
     110,
     142
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 28.7,
    "medio": [
     87,
     128,
     188
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 55.0,
    "medio": [
     203,
     144,
     96
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 84.7,
    "medio": [
     128,
     173,
     65
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.2,
    "medio": [
     141,
     58,
     118
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "mal",
    "dif": 76.0,
    "medio": [
     140,
     223,
     151
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 75.3,
    "medio": [
     15,
     160,
     155
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 91.7,
    "medio": [
     238,
     46,
     131
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "darkline": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     96,
     75
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "onlyoffice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     140,
     70,
     35
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 122.0,
    "medio": [
     91,
     214,
     230
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 10.8,
    "medio": [
     223,
     185,
     172
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 10.5,
    "medio": [
     223,
     192,
     173
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.5,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "cierre",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.96,
    "medio": null,
    "objetivo": null,
    "casillas": [
     11,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.44,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.11,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 8.0,
    "medio": [
     171,
     171,
     171
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     105,
     67
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     100,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "mal",
    "dif": 149.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     29,
     168,
     174
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     34,
     26,
     205
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     207,
     59,
     86
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 1.1,
    "medio": [
     149,
     199,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     180,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.3,
    "medio": [
     67,
     61,
     123
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     40,
     197,
     118
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 8.1,
    "medio": [
     156,
     193,
     170
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 28.0,
    "medio": [
     86,
     129,
     188
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     236,
     153,
     162
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 38.3,
    "medio": [
     15,
     164,
     70
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     219,
     188,
     133
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     213,
     60,
     227
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "galgo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 86.7,
    "medio": [
     228,
     215,
     132
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "color_separation": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.3,
    "medio": [
     66,
     61,
     124
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "mal",
    "dif": 122.3,
    "medio": [
     232,
     78,
     176
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.0,
    "medio": [
     120,
     46,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 68.0,
    "medio": [
     84,
     138,
     106
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 91.7,
    "medio": [
     238,
     46,
     131
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "centollo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     73,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     96,
     75
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     141,
     176,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "tinta": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     114,
     100,
     225
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     218,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 1.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     15,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.64,
    "medio": null,
    "objetivo": null,
    "casillas": [
     1,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     17,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.54,
    "medio": null,
    "objetivo": null,
    "casillas": [
     10,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     76,
     160
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     73,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     114,
     46,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     74,
     51,
     191
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     222,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     193,
     161,
     47
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     181,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     178
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     39,
     104,
     101
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     203,
     103,
     178
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     74,
     87,
     59
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     154,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     46,
     34,
     136
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     210,
     78,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     197
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     76,
     17,
     167
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     197,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     70,
     224
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     197,
     103
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "teseo": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "gopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "reader-core": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     105,
     67
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     73,
     101,
     64
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     185,
     96,
     75
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     48,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     39,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     42,
     197,
     120
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     221,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "cotapdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 86.7,
    "medio": [
     228,
     215,
     132
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 0.86,
    "medio": null,
    "objetivo": null,
    "casillas": [
     13,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 1.45,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 4.07,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 1.45,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     100,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 196.3,
    "medio": [
     24,
     255,
     8
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     41,
     135,
     229
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     181,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 88.7,
    "medio": [
     67,
     62,
     124
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 28.7,
    "medio": [
     87,
     128,
     188
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 84.7,
    "medio": [
     128,
     173,
     65
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 75.3,
    "medio": [
     15,
     160,
     155
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "parrocha": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     108,
     41,
     89
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "goodhartpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     143,
     62,
     24
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     140,
     70,
     35
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 122.0,
    "medio": [
     91,
     214,
     230
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_pagina": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_semitonos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_refinamiento": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_huffman": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "jbig2_simbolos_refinados": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": null
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 41.0,
    "medio": [
     149,
     25,
     59
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 82.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 144.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "mal",
    "dif": 76.7,
    "medio": [
     41,
     135,
     229
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.0,
    "medio": [
     66,
     62,
     124
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "mal",
    "dif": 44.0,
    "medio": [
     63,
     224,
     202
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "mal",
    "dif": 77.5,
    "medio": [
     59,
     110,
     142
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "mal",
    "dif": 28.7,
    "medio": [
     87,
     128,
     188
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "mal",
    "dif": 134.7,
    "medio": [
     236,
     153,
     162
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "mal",
    "dif": 38.3,
    "medio": [
     15,
     164,
     70
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     219,
     188,
     133
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     177,
     214,
     92
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 36.7,
    "medio": [
     237,
     26,
     219
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "mal",
    "dif": 95.0,
    "medio": [
     202,
     146,
     118
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "mal",
    "dif": 111.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "mal",
    "dif": 84.7,
    "medio": [
     128,
     173,
     65
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "mal",
    "dif": 36.0,
    "medio": [
     208,
     231,
     204
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 75.3,
    "medio": [
     15,
     160,
     155
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "mal",
    "dif": 81.0,
    "medio": [
     120,
     46,
     153
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "mal",
    "dif": 91.7,
    "medio": [
     238,
     46,
     131
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "mal",
    "dif": 53.8,
    "medio": [
     145,
     104,
     116
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "mal",
    "dif": 175.7,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "sin_salida",
    "dif": null,
    "medio": null,
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "zigzagpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     196,
     61
    ],
    "objetivo": [
     142,
     196,
     61
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     220,
     130
    ],
    "objetivo": [
     27,
     220,
     130
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     85,
     150
    ],
    "objetivo": [
     229,
     85,
     150
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     226,
     128
    ],
    "objetivo": [
     209,
     226,
     128
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     52,
     224
    ],
    "objetivo": [
     87,
     52,
     224
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     190,
     48
    ],
    "objetivo": [
     45,
     190,
     48
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     19,
     188
    ],
    "objetivo": [
     150,
     19,
     188
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     205,
     195
    ],
    "objetivo": [
     124,
     205,
     195
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     158,
     26
    ],
    "objetivo": [
     80,
     158,
     26
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     54,
     28
    ],
    "objetivo": [
     191,
     54,
     28
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     100,
     42,
     170
    ],
    "objetivo": [
     100,
     42,
     170
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     58,
     58
    ],
    "objetivo": [
     58,
     58,
     58
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     99,
     42,
     171
    ],
    "objetivo": [
     99,
     42,
     171
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     93,
     206,
     75
    ],
    "objetivo": [
     93,
     206,
     75
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     81,
     83,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     197,
     49
    ],
    "objetivo": [
     57,
     197,
     49
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     240,
     135
    ],
    "objetivo": [
     18,
     240,
     135
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     16,
     136
    ],
    "objetivo": [
     15,
     16,
     136
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     187,
     96,
     148
    ],
    "objetivo": [
     187,
     96,
     148
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     82,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     31,
     154,
     112
    ],
    "objetivo": [
     32,
     154,
     112
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     85,
     206
    ],
    "objetivo": [
     15,
     85,
     206
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     139,
     45,
     69
    ],
    "objetivo": [
     139,
     45,
     69
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     200,
     221
    ],
    "objetivo": [
     152,
     200,
     221
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     52,
     195
    ],
    "objetivo": [
     31,
     52,
     195
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     97,
     112,
     28
    ],
    "objetivo": [
     97,
     112,
     28
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     80,
     65
    ],
    "objetivo": [
     185,
     80,
     65
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     195,
     116
    ],
    "objetivo": [
     50,
     195,
     116
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     188,
     161
    ],
    "objetivo": [
     196,
     188,
     161
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     179,
     120
    ],
    "objetivo": [
     47,
     179,
     120
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     70,
     78,
     62
    ],
    "objetivo": [
     66,
     75,
     59
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     33,
     164
    ],
    "objetivo": [
     192,
     33,
     164
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     70,
     78
    ],
    "objetivo": [
     178,
     70,
     78
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     219,
     108
    ],
    "objetivo": [
     230,
     219,
     108
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     165,
     87
    ],
    "objetivo": [
     27,
     165,
     87
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     201,
     127
    ],
    "objetivo": [
     201,
     201,
     127
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     195,
     41
    ],
    "objetivo": [
     71,
     195,
     41
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     55,
     228
    ],
    "objetivo": [
     53,
     55,
     228
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     148,
     169
    ],
    "objetivo": [
     240,
     148,
     169
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     15,
     211
    ],
    "objetivo": [
     130,
     15,
     211
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     153,
     221
    ],
    "objetivo": [
     102,
     153,
     221
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     32,
     202
    ],
    "objetivo": [
     69,
     32,
     202
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     15,
     57
    ],
    "objetivo": [
     168,
     15,
     57
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     169,
     32
    ],
    "objetivo": [
     24,
     169,
     32
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     174,
     222
    ],
    "objetivo": [
     15,
     174,
     222
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     173,
     43
    ],
    "objetivo": [
     181,
     173,
     43
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     97,
     179
    ],
    "objetivo": [
     70,
     97,
     179
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     94,
     25
    ],
    "objetivo": [
     41,
     94,
     25
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     149,
     175
    ],
    "objetivo": [
     27,
     149,
     175
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     126,
     79
    ],
    "objetivo": [
     223,
     126,
     79
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     59,
     108
    ],
    "objetivo": [
     174,
     59,
     108
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     211,
     32
    ],
    "objetivo": [
     138,
     211,
     32
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     74,
     212,
     125
    ],
    "objetivo": [
     74,
     212,
     125
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     190,
     39,
     116
    ],
    "objetivo": [
     190,
     38,
     116
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     42,
     107
    ],
    "objetivo": [
     39,
     42,
     107
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     110,
     192,
     218
    ],
    "objetivo": [
     110,
     192,
     218
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     193,
     174
    ],
    "objetivo": [
     89,
     193,
     174
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     88,
     170,
     186
    ],
    "objetivo": [
     88,
     170,
     186
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     179,
     34
    ],
    "objetivo": [
     72,
     179,
     34
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     32,
     119
    ],
    "objetivo": [
     71,
     32,
     119
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     132,
     28,
     78
    ],
    "objetivo": [
     132,
     28,
     78
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     130,
     28,
     75
    ],
    "objetivo": [
     130,
     28,
     75
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     68,
     78,
     92
    ],
    "objetivo": [
     68,
     78,
     92
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     134,
     44
    ],
    "objetivo": [
     176,
     134,
     44
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     188,
     106
    ],
    "objetivo": [
     17,
     188,
     106
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     201,
     54
    ],
    "objetivo": [
     126,
     201,
     54
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     151
    ],
    "objetivo": [
     239,
     104,
     151
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     137,
     31
    ],
    "objetivo": [
     47,
     137,
     31
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     33,
     118
    ],
    "objetivo": [
     40,
     33,
     118
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     223,
     26
    ],
    "objetivo": [
     167,
     223,
     26
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     95,
     53
    ],
    "objetivo": [
     210,
     95,
     53
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     179,
     182
    ],
    "objetivo": [
     174,
     179,
     182
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     47,
     37
    ],
    "objetivo": [
     228,
     47,
     37
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     88,
     67
    ],
    "objetivo": [
     53,
     88,
     67
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     222,
     157
    ],
    "objetivo": [
     208,
     222,
     157
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     136,
     216,
     212
    ],
    "objetivo": [
     136,
     216,
     212
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     108,
     214
    ],
    "objetivo": [
     71,
     108,
     214
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     151,
     36
    ],
    "objetivo": [
     106,
     151,
     36
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     77,
     219
    ],
    "objetivo": [
     115,
     77,
     219
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     158,
     25
    ],
    "objetivo": [
     45,
     158,
     25
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     53,
     231
    ],
    "objetivo": [
     214,
     53,
     231
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     145,
     180
    ],
    "objetivo": [
     41,
     145,
     180
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     23,
     234
    ],
    "objetivo": [
     67,
     23,
     234
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     216,
     151
    ],
    "objetivo": [
     33,
     216,
     151
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     113,
     64
    ],
    "objetivo": [
     188,
     113,
     64
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     81,
     37
    ],
    "objetivo": [
     125,
     81,
     37
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     107,
     151
    ],
    "objetivo": [
     34,
     107,
     151
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     55,
     186,
     81
    ],
    "objetivo": [
     55,
     186,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     65,
     57
    ],
    "objetivo": [
     29,
     65,
     57
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     193,
     193
    ],
    "objetivo": [
     96,
     193,
     193
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     37,
     170
    ],
    "objetivo": [
     37,
     37,
     170
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     203,
     46
    ],
    "objetivo": [
     17,
     203,
     46
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     168
    ],
    "objetivo": [
     217,
     137,
     168
    ]
   }
  },
  "legio": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     218,
     164,
     163
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     219,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     228,
     76,
     160
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     232,
     240,
     147
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     114,
     46,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     74,
     51,
     191
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     154,
     222,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     155,
     224,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     27,
     19,
     127
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     150,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     40,
     197,
     118
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     178
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     54,
     173,
     195
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     18,
     100,
     28
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     221,
     146,
     100
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "mal",
    "dif": 36.0,
    "medio": [
     132,
     194,
     135
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     37,
     6,
     30
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     203,
     103,
     178
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     162,
     197
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     76,
     17,
     167
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "mal",
    "dif": 94.3,
    "medio": [
     171,
     146,
     214
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     81,
     70,
     224
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     19,
     195,
     212
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     100,
     204,
     216
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     78,
     95,
     17
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     197,
     103
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     211,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "solstice": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     210,
     172
    ],
    "objetivo": [
     153,
     210,
     172
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     174,
     207
    ],
    "objetivo": [
     154,
     174,
     207
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     56,
     119
    ],
    "objetivo": [
     48,
     56,
     119
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     52,
     45
    ],
    "objetivo": [
     149,
     52,
     45
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     69,
     210
    ],
    "objetivo": [
     181,
     69,
     210
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     60,
     104
    ],
    "objetivo": [
     172,
     60,
     104
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     66,
     34
    ],
    "objetivo": [
     216,
     66,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     159,
     37
    ],
    "objetivo": [
     163,
     159,
     37
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     117,
     20
    ],
    "objetivo": [
     223,
     117,
     20
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     117,
     227
    ],
    "objetivo": [
     67,
     117,
     227
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     54,
     141
    ],
    "objetivo": [
     72,
     54,
     141
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     178,
     178
    ],
    "objetivo": [
     178,
     178,
     178
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     73,
     55,
     141
    ],
    "objetivo": [
     73,
     55,
     141
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     183,
     183,
     183
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     224,
     117,
     167
    ],
    "objetivo": [
     224,
     117,
     167
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     240,
     127
    ],
    "objetivo": [
     35,
     240,
     127
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     193,
     232
    ],
    "objetivo": [
     172,
     193,
     232
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     195,
     233
    ],
    "objetivo": [
     132,
     195,
     233
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     173,
     44
    ],
    "objetivo": [
     175,
     173,
     44
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     226,
     117,
     70
    ],
    "objetivo": [
     226,
     117,
     70
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     88,
     177
    ],
    "objetivo": [
     73,
     88,
     177
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     172,
     85
    ],
    "objetivo": [
     41,
     172,
     85
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     166,
     245
    ],
    "objetivo": [
     204,
     166,
     245
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     33,
     27
    ],
    "objetivo": [
     233,
     33,
     27
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     115,
     190,
     188
    ],
    "objetivo": [
     115,
     190,
     188
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     34,
     134
    ],
    "objetivo": [
     176,
     34,
     134
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     93,
     182
    ],
    "objetivo": [
     219,
     94,
     182
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     141,
     42
    ],
    "objetivo": [
     207,
     141,
     42
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     62,
     68,
     105
    ],
    "objetivo": [
     62,
     68,
     106
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     101,
     40,
     118
    ],
    "objetivo": [
     98,
     36,
     115
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     55,
     176
    ],
    "objetivo": [
     176,
     55,
     176
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     222,
     79
    ],
    "objetivo": [
     195,
     222,
     79
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     50,
     64
    ],
    "objetivo": [
     90,
     50,
     64
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     88,
     213
    ],
    "objetivo": [
     149,
     88,
     213
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     36,
     29
    ],
    "objetivo": [
     236,
     36,
     29
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     234,
     127
    ],
    "objetivo": [
     162,
     234,
     127
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     45
    ],
    "objetivo": [
     42,
     60,
     45
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     58,
     158
    ],
    "objetivo": [
     29,
     58,
     158
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     234,
     237
    ],
    "objetivo": [
     73,
     234,
     237
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     80,
     48
    ],
    "objetivo": [
     94,
     80,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     156,
     224
    ],
    "objetivo": [
     220,
     156,
     224
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     158,
     93
    ],
    "objetivo": [
     206,
     158,
     93
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     168,
     239
    ],
    "objetivo": [
     103,
     168,
     239
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     105,
     211
    ],
    "objetivo": [
     97,
     105,
     211
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     96,
     65
    ],
    "objetivo": [
     55,
     96,
     65
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     167,
     88
    ],
    "objetivo": [
     222,
     167,
     88
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     67,
     106
    ],
    "objetivo": [
     29,
     67,
     106
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     118,
     79
    ],
    "objetivo": [
     44,
     118,
     79
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     195,
     204
    ],
    "objetivo": [
     45,
     195,
     204
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     181,
     86
    ],
    "objetivo": [
     88,
     181,
     86
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     69,
     77
    ],
    "objetivo": [
     38,
     69,
     77
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     106,
     80
    ],
    "objetivo": [
     198,
     106,
     80
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     181,
     55
    ],
    "objetivo": [
     178,
     180,
     55
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     178,
     24
    ],
    "objetivo": [
     15,
     178,
     24
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     37,
     88,
     188
    ],
    "objetivo": [
     37,
     88,
     188
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     110,
     176
    ],
    "objetivo": [
     59,
     110,
     176
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     173,
     66,
     85
    ],
    "objetivo": [
     173,
     65,
     84
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     70,
     77
    ],
    "objetivo": [
     93,
     70,
     77
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     32,
     101,
     54
    ],
    "objetivo": [
     32,
     101,
     54
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     75,
     152
    ],
    "objetivo": [
     36,
     75,
     152
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     58,
     83
    ],
    "objetivo": [
     180,
     58,
     83
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     185,
     198,
     213
    ],
    "objetivo": [
     185,
     198,
     213
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     74,
     179
    ],
    "objetivo": [
     217,
     74,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     176,
     160
    ],
    "objetivo": [
     51,
     176,
     160
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     70,
     189
    ],
    "objetivo": [
     164,
     70,
     189
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     143,
     190,
     192
    ],
    "objetivo": [
     143,
     190,
     192
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     173,
     58
    ],
    "objetivo": [
     57,
     173,
     58
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     17,
     105
    ],
    "objetivo": [
     28,
     17,
     105
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     165,
     48
    ],
    "objetivo": [
     46,
     165,
     48
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     61,
     134
    ],
    "objetivo": [
     227,
     61,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     104,
     42,
     164
    ],
    "objetivo": [
     104,
     42,
     164
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     164
    ],
    "objetivo": [
     239,
     104,
     164
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     181,
     48
    ],
    "objetivo": [
     228,
     181,
     48
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     90,
     225
    ],
    "objetivo": [
     93,
     90,
     225
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     216,
     90
    ],
    "objetivo": [
     142,
     216,
     90
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     145,
     48
    ],
    "objetivo": [
     196,
     145,
     48
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     56,
     77
    ],
    "objetivo": [
     102,
     56,
     77
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     194,
     143
    ],
    "objetivo": [
     214,
     194,
     143
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     208,
     229
    ],
    "objetivo": [
     124,
     208,
     229
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     231,
     136
    ],
    "objetivo": [
     224,
     231,
     136
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     174,
     240
    ],
    "objetivo": [
     29,
     174,
     240
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     170,
     239
    ],
    "objetivo": [
     175,
     170,
     239
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     220,
     173
    ],
    "objetivo": [
     87,
     220,
     173
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     145,
     57
    ],
    "objetivo": [
     237,
     145,
     57
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     78,
     114
    ],
    "objetivo": [
     202,
     78,
     114
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     43,
     106
    ],
    "objetivo": [
     50,
     43,
     106
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     60,
     142,
     55
    ],
    "objetivo": [
     60,
     141,
     55
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     61,
     93
    ],
    "objetivo": [
     215,
     61,
     93
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     183,
     43
    ],
    "objetivo": [
     231,
     183,
     43
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     185,
     223
    ],
    "objetivo": [
     68,
     185,
     223
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     90,
     184
    ],
    "objetivo": [
     40,
     90,
     184
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     16,
     175
    ],
    "objetivo": [
     28,
     16,
     175
    ]
   }
  },
  "corchete": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 2.4,
    "medio": [
     184,
     184,
     184
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     73,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     108,
     41,
     89
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "mal",
    "dif": 112.3,
    "medio": [
     0,
     0,
     1
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     23,
     196,
     158
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     47,
     181,
     104
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     161,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "cuelgue",
    "dif": null,
    "medio": null,
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "thorpedf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "mal",
    "dif": 85.2,
    "medio": [
     138,
     75,
     38
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 122.0,
    "medio": [
     91,
     214,
     230
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     219,
     164,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "mal",
    "dif": 21.0,
    "medio": [
     165,
     165,
     165
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "mal",
    "dif": 12.59,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "mal",
    "dif": 12.82,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "mal",
    "dif": 12.69,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "mal",
    "dif": 12.69,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 12.59,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 12.82,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "mal",
    "dif": 12.59,
    "medio": null,
    "objetivo": null,
    "casillas": [
     0,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "mal",
    "dif": 104.3,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "mal",
    "dif": 41.5,
    "medio": [
     126,
     166,
     135
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "mal",
    "dif": 84.0,
    "medio": [
     139,
     125,
     199
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "mal",
    "dif": 48.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "mal",
    "dif": 83.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "mal",
    "dif": 43.7,
    "medio": [
     41,
     48,
     111
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "mal",
    "dif": 136.3,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "mal",
    "dif": 91.3,
    "medio": [
     72,
     184,
     21
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 42.0,
    "medio": [
     106,
     108,
     35
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 65.3,
    "medio": [
     152,
     186,
     80
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "mal",
    "dif": 144.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "mal",
    "dif": 106.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "mal",
    "dif": 148.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "mal",
    "dif": 112.7,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 106.0,
    "medio": [
     0,
     0,
     0
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "mal",
    "dif": 105.0,
    "medio": [
     23,
     196,
     158
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 82.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "mal",
    "dif": 28.0,
    "medio": [
     134,
     115,
     194
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     177,
     214,
     92
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 36.7,
    "medio": [
     237,
     26,
     219
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     37,
     6,
     30
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 28.0,
    "medio": [
     122,
     125,
     225
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "mal",
    "dif": 77.0,
    "medio": [
     213,
     60,
     227
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.2,
    "medio": [
     141,
     58,
     118
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "mal",
    "dif": 38.3,
    "medio": [
     173,
     167,
     184
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 75.3,
    "medio": [
     15,
     160,
     155
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     95,
     189,
     18
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "mal",
    "dif": 155.0,
    "medio": [
     255,
     255,
     255
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     47,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "bloodpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "mal",
    "dif": 122.0,
    "medio": [
     91,
     214,
     230
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "cuelgue",
    "dif": null,
    "medio": null,
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "mal",
    "dif": 85.3,
    "medio": [
     233,
     236,
     162
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "mal",
    "dif": 106.4,
    "medio": [
     238,
     165,
     163
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "mal",
    "dif": 89.0,
    "medio": [
     66,
     62,
     124
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "mal",
    "dif": 36.8,
    "medio": [
     210,
     120,
     120
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "mal",
    "dif": 25.3,
    "medio": [
     49,
     102,
     74
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "mal",
    "dif": 35.5,
    "medio": [
     96,
     82,
     120
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "mal",
    "dif": 51.2,
    "medio": [
     141,
     58,
     118
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "mal",
    "dif": 75.3,
    "medio": [
     15,
     160,
     155
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "mal",
    "dif": 81.7,
    "medio": [
     21,
     101,
     199
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "mal",
    "dif": 68.0,
    "medio": [
     84,
     138,
     106
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "cobolpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     96,
     75
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     221,
     146,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     38,
     90
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     47,
     68,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     63,
     45,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "colibri": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     96,
     75
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     221,
     146,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     214,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "cove": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     196,
     61
    ],
    "objetivo": [
     142,
     196,
     61
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     220,
     130
    ],
    "objetivo": [
     27,
     220,
     130
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     85,
     150
    ],
    "objetivo": [
     229,
     85,
     150
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     226,
     128
    ],
    "objetivo": [
     209,
     226,
     128
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     52,
     224
    ],
    "objetivo": [
     87,
     52,
     224
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     190,
     48
    ],
    "objetivo": [
     45,
     190,
     48
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     19,
     188
    ],
    "objetivo": [
     150,
     19,
     188
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     205,
     195
    ],
    "objetivo": [
     124,
     205,
     195
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     158,
     26
    ],
    "objetivo": [
     80,
     158,
     26
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     54,
     28
    ],
    "objetivo": [
     191,
     54,
     28
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     100,
     42,
     170
    ],
    "objetivo": [
     100,
     42,
     170
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     58,
     58
    ],
    "objetivo": [
     58,
     58,
     58
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     99,
     41,
     171
    ],
    "objetivo": [
     99,
     42,
     171
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     93,
     206,
     75
    ],
    "objetivo": [
     93,
     206,
     75
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     82,
     82,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     197,
     49
    ],
    "objetivo": [
     57,
     197,
     49
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     240,
     135
    ],
    "objetivo": [
     18,
     240,
     135
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     16,
     136
    ],
    "objetivo": [
     15,
     16,
     136
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     187,
     96,
     148
    ],
    "objetivo": [
     187,
     96,
     148
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     82,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     31,
     154,
     112
    ],
    "objetivo": [
     32,
     154,
     112
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     85,
     206
    ],
    "objetivo": [
     15,
     85,
     206
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     139,
     45,
     69
    ],
    "objetivo": [
     139,
     45,
     69
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     151,
     200,
     221
    ],
    "objetivo": [
     152,
     200,
     221
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     52,
     195
    ],
    "objetivo": [
     31,
     52,
     195
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     97,
     112,
     28
    ],
    "objetivo": [
     97,
     112,
     28
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     185,
     79,
     65
    ],
    "objetivo": [
     185,
     80,
     65
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     195,
     116
    ],
    "objetivo": [
     50,
     195,
     116
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     188,
     161
    ],
    "objetivo": [
     196,
     188,
     161
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     179,
     120
    ],
    "objetivo": [
     47,
     179,
     120
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     69,
     79,
     62
    ],
    "objetivo": [
     66,
     75,
     59
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     33,
     164
    ],
    "objetivo": [
     192,
     33,
     164
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     70,
     78
    ],
    "objetivo": [
     178,
     70,
     78
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     219,
     108
    ],
    "objetivo": [
     230,
     219,
     108
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     165,
     87
    ],
    "objetivo": [
     27,
     165,
     87
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     201,
     127
    ],
    "objetivo": [
     201,
     201,
     127
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     70,
     194,
     40
    ],
    "objetivo": [
     71,
     195,
     41
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     52,
     55,
     228
    ],
    "objetivo": [
     53,
     55,
     228
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     240,
     147,
     169
    ],
    "objetivo": [
     240,
     148,
     169
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     129,
     15,
     210
    ],
    "objetivo": [
     130,
     15,
     211
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     153,
     221
    ],
    "objetivo": [
     102,
     153,
     221
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     32,
     202
    ],
    "objetivo": [
     69,
     32,
     202
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     15,
     57
    ],
    "objetivo": [
     168,
     15,
     57
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     169,
     32
    ],
    "objetivo": [
     24,
     169,
     32
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     174,
     222
    ],
    "objetivo": [
     15,
     174,
     222
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     173,
     43
    ],
    "objetivo": [
     181,
     173,
     43
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     69,
     96,
     179
    ],
    "objetivo": [
     70,
     97,
     179
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     94,
     25
    ],
    "objetivo": [
     41,
     94,
     25
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     27,
     148,
     175
    ],
    "objetivo": [
     27,
     149,
     175
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     126,
     79
    ],
    "objetivo": [
     223,
     126,
     79
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     173,
     58,
     107
    ],
    "objetivo": [
     174,
     59,
     108
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     138,
     211,
     31
    ],
    "objetivo": [
     138,
     211,
     32
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     74,
     212,
     125
    ],
    "objetivo": [
     74,
     212,
     125
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     191,
     38,
     115
    ],
    "objetivo": [
     190,
     38,
     116
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     42,
     107
    ],
    "objetivo": [
     39,
     42,
     107
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     110,
     192,
     218
    ],
    "objetivo": [
     110,
     192,
     218
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     193,
     173
    ],
    "objetivo": [
     89,
     193,
     174
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     88,
     169,
     186
    ],
    "objetivo": [
     88,
     170,
     186
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     179,
     33
    ],
    "objetivo": [
     72,
     179,
     34
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     32,
     119
    ],
    "objetivo": [
     71,
     32,
     119
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     132,
     28,
     78
    ],
    "objetivo": [
     132,
     28,
     78
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     130,
     28,
     75
    ],
    "objetivo": [
     130,
     28,
     75
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     68,
     78,
     92
    ],
    "objetivo": [
     68,
     78,
     92
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     134,
     44
    ],
    "objetivo": [
     176,
     134,
     44
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     188,
     106
    ],
    "objetivo": [
     17,
     188,
     106
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     201,
     54
    ],
    "objetivo": [
     126,
     201,
     54
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     151
    ],
    "objetivo": [
     239,
     104,
     151
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     137,
     31
    ],
    "objetivo": [
     47,
     137,
     31
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     33,
     118
    ],
    "objetivo": [
     40,
     33,
     118
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     223,
     26
    ],
    "objetivo": [
     167,
     223,
     26
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     95,
     53
    ],
    "objetivo": [
     210,
     95,
     53
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     173,
     179,
     182
    ],
    "objetivo": [
     174,
     179,
     182
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     47,
     37
    ],
    "objetivo": [
     228,
     47,
     37
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     88,
     67
    ],
    "objetivo": [
     53,
     88,
     67
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     222,
     157
    ],
    "objetivo": [
     208,
     222,
     157
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     136,
     216,
     212
    ],
    "objetivo": [
     136,
     216,
     212
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     108,
     214
    ],
    "objetivo": [
     71,
     108,
     214
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     151,
     36
    ],
    "objetivo": [
     106,
     151,
     36
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     77,
     219
    ],
    "objetivo": [
     115,
     77,
     219
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     158,
     25
    ],
    "objetivo": [
     45,
     158,
     25
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     53,
     231
    ],
    "objetivo": [
     214,
     53,
     231
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     145,
     180
    ],
    "objetivo": [
     41,
     145,
     180
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     23,
     234
    ],
    "objetivo": [
     67,
     23,
     234
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     216,
     151
    ],
    "objetivo": [
     33,
     216,
     151
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     113,
     64
    ],
    "objetivo": [
     188,
     113,
     64
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     81,
     37
    ],
    "objetivo": [
     125,
     81,
     37
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     107,
     151
    ],
    "objetivo": [
     34,
     107,
     151
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     55,
     186,
     81
    ],
    "objetivo": [
     55,
     186,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     30,
     66,
     58
    ],
    "objetivo": [
     29,
     65,
     57
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     193,
     193
    ],
    "objetivo": [
     96,
     193,
     193
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     37,
     170
    ],
    "objetivo": [
     37,
     37,
     170
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     203,
     46
    ],
    "objetivo": [
     17,
     203,
     46
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     168
    ],
    "objetivo": [
     217,
     137,
     168
    ]
   }
  },
  "emipdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     218,
     42
    ],
    "objetivo": [
     202,
     218,
     42
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     45,
     118
    ],
    "objetivo": [
     86,
     45,
     118
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     55,
     157
    ],
    "objetivo": [
     162,
     55,
     157
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     216,
     45
    ],
    "objetivo": [
     117,
     216,
     45
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     215,
     90
    ],
    "objetivo": [
     179,
     215,
     90
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     139,
     162,
     233
    ],
    "objetivo": [
     139,
     162,
     233
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     62,
     95
    ],
    "objetivo": [
     27,
     62,
     95
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     104,
     17
    ],
    "objetivo": [
     200,
     104,
     17
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     188,
     47
    ],
    "objetivo": [
     209,
     188,
     47
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     173,
     229
    ],
    "objetivo": [
     154,
     173,
     229
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     70,
     81,
     177
    ],
    "objetivo": [
     70,
     81,
     177
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     46,
     46
    ],
    "objetivo": [
     46,
     46,
     46
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     82,
     179
    ],
    "objetivo": [
     71,
     82,
     179
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     178,
     178,
     178
    ],
    "objetivo": [
     178,
     178,
     178
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     159,
     151,
     223
    ],
    "objetivo": [
     158,
     152,
     223
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     173,
     173,
     173
    ],
    "objetivo": [
     173,
     173,
     173
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     200,
     164,
     22
    ],
    "objetivo": [
     200,
     164,
     22
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     212,
     26
    ],
    "objetivo": [
     218,
     212,
     26
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     139,
     60
    ],
    "objetivo": [
     229,
     139,
     60
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     144,
     108,
     214
    ],
    "objetivo": [
     144,
     108,
     214
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     201,
     201
    ],
    "objetivo": [
     201,
     201,
     201
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     132,
     188,
     30
    ],
    "objetivo": [
     132,
     188,
     30
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     20,
     235
    ],
    "objetivo": [
     90,
     20,
     235
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     113,
     14
    ],
    "objetivo": [
     78,
     113,
     14
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     154,
     228,
     232
    ],
    "objetivo": [
     154,
     228,
     232
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     77,
     226
    ],
    "objetivo": [
     89,
     77,
     226
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     136,
     190,
     59
    ],
    "objetivo": [
     136,
     190,
     59
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     215,
     148
    ],
    "objetivo": [
     98,
     215,
     148
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     37,
     107,
     165
    ],
    "objetivo": [
     37,
     106,
     165
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     67,
     189
    ],
    "objetivo": [
     63,
     67,
     189
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     96,
     194,
     166
    ],
    "objetivo": [
     96,
     194,
     166
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.1,
    "medio": [
     94,
     94,
     57
    ],
    "objetivo": [
     91,
     91,
     54
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     63,
     180
    ],
    "objetivo": [
     96,
     63,
     180
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     57,
     174
    ],
    "objetivo": [
     88,
     57,
     174
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     62,
     44
    ],
    "objetivo": [
     80,
     62,
     44
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     46,
     212
    ],
    "objetivo": [
     58,
     46,
     212
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     177,
     98
    ],
    "objetivo": [
     49,
     177,
     98
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     40,
     121
    ],
    "objetivo": [
     234,
     40,
     121
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     76,
     77
    ],
    "objetivo": [
     59,
     76,
     77
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     96,
     219
    ],
    "objetivo": [
     85,
     96,
     219
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     88,
     182
    ],
    "objetivo": [
     84,
     88,
     182
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     72,
     226
    ],
    "objetivo": [
     28,
     72,
     226
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     27,
     143
    ],
    "objetivo": [
     219,
     27,
     143
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     239,
     227
    ],
    "objetivo": [
     153,
     239,
     227
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     86,
     201,
     86
    ],
    "objetivo": [
     86,
     201,
     86
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     177,
     20
    ],
    "objetivo": [
     205,
     177,
     20
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     223,
     89
    ],
    "objetivo": [
     97,
     223,
     89
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     138,
     192
    ],
    "objetivo": [
     50,
     138,
     192
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     11,
     51
    ],
    "objetivo": [
     167,
     11,
     51
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     63,
     98
    ],
    "objetivo": [
     54,
     63,
     98
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     59,
     73
    ],
    "objetivo": [
     15,
     59,
     73
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     182,
     84
    ],
    "objetivo": [
     165,
     182,
     84
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     189,
     101
    ],
    "objetivo": [
     176,
     189,
     101
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     66,
     66,
     93
    ],
    "objetivo": [
     66,
     66,
     93
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     187,
     111,
     51
    ],
    "objetivo": [
     187,
     112,
     52
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     59
    ],
    "objetivo": [
     74,
     87,
     59
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     171,
     78
    ],
    "objetivo": [
     204,
     171,
     78
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     82,
     67,
     168
    ],
    "objetivo": [
     82,
     67,
     169
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     176,
     180,
     180
    ],
    "objetivo": [
     176,
     180,
     180
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     61,
     163
    ],
    "objetivo": [
     186,
     62,
     163
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     74,
     93,
     232
    ],
    "objetivo": [
     74,
     93,
     232
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     127,
     34,
     60
    ],
    "objetivo": [
     127,
     34,
     60
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     216,
     103,
     166
    ],
    "objetivo": [
     216,
     103,
     166
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     220,
     182,
     128
    ],
    "objetivo": [
     220,
     182,
     128
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     140,
     229
    ],
    "objetivo": [
     24,
     140,
     229
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     221,
     20,
     206
    ],
    "objetivo": [
     221,
     20,
     206
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     197,
     18,
     17
    ],
    "objetivo": [
     197,
     18,
     17
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     36,
     135
    ],
    "objetivo": [
     84,
     36,
     135
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     227,
     31
    ],
    "objetivo": [
     228,
     227,
     31
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     136,
     209,
     184
    ],
    "objetivo": [
     136,
     209,
     184
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     211,
     165
    ],
    "objetivo": [
     18,
     211,
     165
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     135,
     15
    ],
    "objetivo": [
     112,
     135,
     15
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     102,
     63,
     84
    ],
    "objetivo": [
     102,
     63,
     84
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     63,
     115
    ],
    "objetivo": [
     229,
     63,
     115
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     42,
     180
    ],
    "objetivo": [
     188,
     42,
     180
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     21,
     191,
     94
    ],
    "objetivo": [
     21,
     191,
     94
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     94,
     54,
     166
    ],
    "objetivo": [
     94,
     54,
     166
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     21,
     181
    ],
    "objetivo": [
     126,
     21,
     181
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     97,
     203
    ],
    "objetivo": [
     40,
     97,
     203
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     195,
     230
    ],
    "objetivo": [
     100,
     195,
     230
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     239,
     59
    ],
    "objetivo": [
     39,
     239,
     59
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     30,
     221,
     221
    ],
    "objetivo": [
     30,
     221,
     221
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     185,
     160
    ],
    "objetivo": [
     195,
     185,
     160
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     17,
     150
    ],
    "objetivo": [
     79,
     17,
     150
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     95,
     15,
     100
    ],
    "objetivo": [
     95,
     15,
     100
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     39,
     15
    ],
    "objetivo": [
     105,
     39,
     15
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     214,
     178
    ],
    "objetivo": [
     169,
     214,
     178
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     160,
     24,
     94
    ],
    "objetivo": [
     160,
     24,
     94
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     52,
     119
    ],
    "objetivo": [
     71,
     52,
     119
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     83,
     37,
     235
    ],
    "objetivo": [
     83,
     37,
     235
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     189,
     67
    ],
    "objetivo": [
     227,
     189,
     67
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     170,
     218,
     227
    ],
    "objetivo": [
     170,
     218,
     227
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     121,
     180,
     23
    ],
    "objetivo": [
     121,
     180,
     23
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     15,
     209
    ],
    "objetivo": [
     213,
     15,
     209
    ]
   }
  },
  "fiuuboom": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     47,
     69,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     63,
     45,
     144
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "graimitopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     210,
     172
    ],
    "objetivo": [
     153,
     210,
     172
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     174,
     207
    ],
    "objetivo": [
     154,
     174,
     207
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     56,
     119
    ],
    "objetivo": [
     48,
     56,
     119
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     52,
     45
    ],
    "objetivo": [
     149,
     52,
     45
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     69,
     210
    ],
    "objetivo": [
     181,
     69,
     210
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     60,
     104
    ],
    "objetivo": [
     172,
     60,
     104
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     66,
     34
    ],
    "objetivo": [
     216,
     66,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     159,
     37
    ],
    "objetivo": [
     163,
     159,
     37
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     117,
     20
    ],
    "objetivo": [
     223,
     117,
     20
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     117,
     227
    ],
    "objetivo": [
     67,
     117,
     227
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     54,
     141
    ],
    "objetivo": [
     72,
     54,
     141
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     178,
     178
    ],
    "objetivo": [
     178,
     178,
     178
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     73,
     55,
     141
    ],
    "objetivo": [
     73,
     55,
     141
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     183,
     183,
     183
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     224,
     117,
     167
    ],
    "objetivo": [
     224,
     117,
     167
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     240,
     127
    ],
    "objetivo": [
     35,
     240,
     127
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     193,
     232
    ],
    "objetivo": [
     172,
     193,
     232
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     195,
     233
    ],
    "objetivo": [
     132,
     195,
     233
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     173,
     44
    ],
    "objetivo": [
     175,
     173,
     44
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     226,
     117,
     70
    ],
    "objetivo": [
     226,
     117,
     70
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     88,
     177
    ],
    "objetivo": [
     73,
     88,
     177
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     172,
     85
    ],
    "objetivo": [
     41,
     172,
     85
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     166,
     245
    ],
    "objetivo": [
     204,
     166,
     245
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     33,
     27
    ],
    "objetivo": [
     233,
     33,
     27
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     115,
     190,
     188
    ],
    "objetivo": [
     115,
     190,
     188
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     34,
     134
    ],
    "objetivo": [
     176,
     34,
     134
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     93,
     182
    ],
    "objetivo": [
     219,
     94,
     182
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     141,
     42
    ],
    "objetivo": [
     207,
     141,
     42
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     62,
     68,
     105
    ],
    "objetivo": [
     62,
     68,
     106
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     101,
     39,
     118
    ],
    "objetivo": [
     98,
     36,
     115
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     55,
     176
    ],
    "objetivo": [
     176,
     55,
     176
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     222,
     79
    ],
    "objetivo": [
     195,
     222,
     79
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     50,
     64
    ],
    "objetivo": [
     90,
     50,
     64
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     88,
     213
    ],
    "objetivo": [
     149,
     88,
     213
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     36,
     29
    ],
    "objetivo": [
     236,
     36,
     29
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     234,
     127
    ],
    "objetivo": [
     162,
     234,
     127
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     45
    ],
    "objetivo": [
     42,
     60,
     45
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     58,
     158
    ],
    "objetivo": [
     29,
     58,
     158
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     234,
     237
    ],
    "objetivo": [
     73,
     234,
     237
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     80,
     48
    ],
    "objetivo": [
     94,
     80,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     156,
     224
    ],
    "objetivo": [
     220,
     156,
     224
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     158,
     93
    ],
    "objetivo": [
     206,
     158,
     93
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     168,
     239
    ],
    "objetivo": [
     103,
     168,
     239
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     105,
     211
    ],
    "objetivo": [
     97,
     105,
     211
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     96,
     65
    ],
    "objetivo": [
     55,
     96,
     65
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     167,
     88
    ],
    "objetivo": [
     222,
     167,
     88
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     67,
     106
    ],
    "objetivo": [
     29,
     67,
     106
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     118,
     79
    ],
    "objetivo": [
     44,
     118,
     79
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     195,
     204
    ],
    "objetivo": [
     45,
     195,
     204
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     181,
     86
    ],
    "objetivo": [
     88,
     181,
     86
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     69,
     77
    ],
    "objetivo": [
     38,
     69,
     77
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     106,
     80
    ],
    "objetivo": [
     198,
     106,
     80
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     181,
     55
    ],
    "objetivo": [
     178,
     180,
     55
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     178,
     24
    ],
    "objetivo": [
     15,
     178,
     24
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     37,
     88,
     188
    ],
    "objetivo": [
     37,
     88,
     188
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     110,
     176
    ],
    "objetivo": [
     59,
     110,
     176
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     173,
     66,
     85
    ],
    "objetivo": [
     173,
     65,
     84
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     70,
     77
    ],
    "objetivo": [
     93,
     70,
     77
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     32,
     101,
     54
    ],
    "objetivo": [
     32,
     101,
     54
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     75,
     152
    ],
    "objetivo": [
     36,
     75,
     152
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     58,
     83
    ],
    "objetivo": [
     180,
     58,
     83
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     185,
     198,
     213
    ],
    "objetivo": [
     185,
     198,
     213
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     74,
     179
    ],
    "objetivo": [
     217,
     74,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     176,
     160
    ],
    "objetivo": [
     51,
     176,
     160
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     70,
     189
    ],
    "objetivo": [
     164,
     70,
     189
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     143,
     190,
     192
    ],
    "objetivo": [
     143,
     190,
     192
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     173,
     58
    ],
    "objetivo": [
     57,
     173,
     58
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     17,
     105
    ],
    "objetivo": [
     28,
     17,
     105
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     165,
     48
    ],
    "objetivo": [
     46,
     165,
     48
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     61,
     134
    ],
    "objetivo": [
     227,
     61,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     104,
     42,
     164
    ],
    "objetivo": [
     104,
     42,
     164
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     164
    ],
    "objetivo": [
     239,
     104,
     164
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     181,
     48
    ],
    "objetivo": [
     228,
     181,
     48
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     90,
     225
    ],
    "objetivo": [
     93,
     90,
     225
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     216,
     90
    ],
    "objetivo": [
     142,
     216,
     90
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     145,
     48
    ],
    "objetivo": [
     196,
     145,
     48
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     56,
     77
    ],
    "objetivo": [
     102,
     56,
     77
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     194,
     143
    ],
    "objetivo": [
     214,
     194,
     143
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     208,
     229
    ],
    "objetivo": [
     124,
     208,
     229
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     231,
     136
    ],
    "objetivo": [
     224,
     231,
     136
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     174,
     240
    ],
    "objetivo": [
     29,
     174,
     240
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     170,
     239
    ],
    "objetivo": [
     175,
     170,
     239
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     220,
     173
    ],
    "objetivo": [
     87,
     220,
     173
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     145,
     57
    ],
    "objetivo": [
     237,
     145,
     57
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     78,
     114
    ],
    "objetivo": [
     202,
     78,
     114
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     43,
     106
    ],
    "objetivo": [
     50,
     43,
     106
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     60,
     142,
     55
    ],
    "objetivo": [
     60,
     141,
     55
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     61,
     93
    ],
    "objetivo": [
     215,
     61,
     93
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     183,
     43
    ],
    "objetivo": [
     231,
     183,
     43
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     185,
     223
    ],
    "objetivo": [
     68,
     185,
     223
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     90,
     184
    ],
    "objetivo": [
     40,
     90,
     184
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     16,
     175
    ],
    "objetivo": [
     28,
     16,
     175
    ]
   }
  },
  "h1st0ry": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     196,
     61
    ],
    "objetivo": [
     142,
     196,
     61
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     220,
     130
    ],
    "objetivo": [
     27,
     220,
     130
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     85,
     150
    ],
    "objetivo": [
     229,
     85,
     150
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     226,
     128
    ],
    "objetivo": [
     209,
     226,
     128
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     52,
     224
    ],
    "objetivo": [
     87,
     52,
     224
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     190,
     48
    ],
    "objetivo": [
     45,
     190,
     48
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     19,
     188
    ],
    "objetivo": [
     150,
     19,
     188
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     205,
     195
    ],
    "objetivo": [
     124,
     205,
     195
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     158,
     26
    ],
    "objetivo": [
     80,
     158,
     26
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     54,
     28
    ],
    "objetivo": [
     191,
     54,
     28
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     100,
     42,
     170
    ],
    "objetivo": [
     100,
     42,
     170
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     58,
     58
    ],
    "objetivo": [
     58,
     58,
     58
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     99,
     42,
     171
    ],
    "objetivo": [
     99,
     42,
     171
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     93,
     206,
     75
    ],
    "objetivo": [
     93,
     206,
     75
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     82,
     82,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     197,
     49
    ],
    "objetivo": [
     57,
     197,
     49
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     240,
     135
    ],
    "objetivo": [
     18,
     240,
     135
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     16,
     136
    ],
    "objetivo": [
     15,
     16,
     136
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     187,
     96,
     148
    ],
    "objetivo": [
     187,
     96,
     148
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     82,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     31,
     154,
     112
    ],
    "objetivo": [
     32,
     154,
     112
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     85,
     206
    ],
    "objetivo": [
     15,
     85,
     206
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     139,
     45,
     69
    ],
    "objetivo": [
     139,
     45,
     69
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     200,
     221
    ],
    "objetivo": [
     152,
     200,
     221
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     52,
     195
    ],
    "objetivo": [
     31,
     52,
     195
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     97,
     112,
     28
    ],
    "objetivo": [
     97,
     112,
     28
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     80,
     65
    ],
    "objetivo": [
     185,
     80,
     65
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     195,
     116
    ],
    "objetivo": [
     50,
     195,
     116
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     188,
     161
    ],
    "objetivo": [
     196,
     188,
     161
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     179,
     120
    ],
    "objetivo": [
     47,
     179,
     120
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.3,
    "medio": [
     69,
     78,
     62
    ],
    "objetivo": [
     66,
     75,
     59
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     33,
     164
    ],
    "objetivo": [
     192,
     33,
     164
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     70,
     78
    ],
    "objetivo": [
     178,
     70,
     78
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     219,
     108
    ],
    "objetivo": [
     230,
     219,
     108
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     165,
     87
    ],
    "objetivo": [
     27,
     165,
     87
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     201,
     127
    ],
    "objetivo": [
     201,
     201,
     127
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     195,
     41
    ],
    "objetivo": [
     71,
     195,
     41
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     55,
     228
    ],
    "objetivo": [
     53,
     55,
     228
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     148,
     169
    ],
    "objetivo": [
     240,
     148,
     169
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     15,
     211
    ],
    "objetivo": [
     130,
     15,
     211
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     153,
     221
    ],
    "objetivo": [
     102,
     153,
     221
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     32,
     202
    ],
    "objetivo": [
     69,
     32,
     202
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     15,
     57
    ],
    "objetivo": [
     168,
     15,
     57
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     169,
     32
    ],
    "objetivo": [
     24,
     169,
     32
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     174,
     222
    ],
    "objetivo": [
     15,
     174,
     222
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     173,
     43
    ],
    "objetivo": [
     181,
     173,
     43
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     97,
     179
    ],
    "objetivo": [
     70,
     97,
     179
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     94,
     25
    ],
    "objetivo": [
     41,
     94,
     25
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     149,
     175
    ],
    "objetivo": [
     27,
     149,
     175
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     126,
     79
    ],
    "objetivo": [
     223,
     126,
     79
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     59,
     108
    ],
    "objetivo": [
     174,
     59,
     108
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     211,
     32
    ],
    "objetivo": [
     138,
     211,
     32
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     74,
     212,
     125
    ],
    "objetivo": [
     74,
     212,
     125
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     191,
     38,
     116
    ],
    "objetivo": [
     190,
     38,
     116
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     42,
     107
    ],
    "objetivo": [
     39,
     42,
     107
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     110,
     192,
     218
    ],
    "objetivo": [
     110,
     192,
     218
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     193,
     174
    ],
    "objetivo": [
     89,
     193,
     174
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     88,
     170,
     186
    ],
    "objetivo": [
     88,
     170,
     186
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     179,
     34
    ],
    "objetivo": [
     72,
     179,
     34
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     32,
     119
    ],
    "objetivo": [
     71,
     32,
     119
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     132,
     28,
     78
    ],
    "objetivo": [
     132,
     28,
     78
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     130,
     28,
     75
    ],
    "objetivo": [
     130,
     28,
     75
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     68,
     78,
     92
    ],
    "objetivo": [
     68,
     78,
     92
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     134,
     44
    ],
    "objetivo": [
     176,
     134,
     44
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     188,
     106
    ],
    "objetivo": [
     17,
     188,
     106
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     201,
     54
    ],
    "objetivo": [
     126,
     201,
     54
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     151
    ],
    "objetivo": [
     239,
     104,
     151
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     137,
     31
    ],
    "objetivo": [
     47,
     137,
     31
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     33,
     118
    ],
    "objetivo": [
     40,
     33,
     118
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     223,
     26
    ],
    "objetivo": [
     167,
     223,
     26
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     95,
     53
    ],
    "objetivo": [
     210,
     95,
     53
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     179,
     182
    ],
    "objetivo": [
     174,
     179,
     182
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     47,
     37
    ],
    "objetivo": [
     228,
     47,
     37
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     88,
     67
    ],
    "objetivo": [
     53,
     88,
     67
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     222,
     157
    ],
    "objetivo": [
     208,
     222,
     157
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     136,
     216,
     212
    ],
    "objetivo": [
     136,
     216,
     212
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     108,
     214
    ],
    "objetivo": [
     71,
     108,
     214
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     151,
     36
    ],
    "objetivo": [
     106,
     151,
     36
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     77,
     219
    ],
    "objetivo": [
     115,
     77,
     219
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     158,
     25
    ],
    "objetivo": [
     45,
     158,
     25
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     53,
     231
    ],
    "objetivo": [
     214,
     53,
     231
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     145,
     180
    ],
    "objetivo": [
     41,
     145,
     180
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     23,
     234
    ],
    "objetivo": [
     67,
     23,
     234
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     216,
     151
    ],
    "objetivo": [
     33,
     216,
     151
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     113,
     64
    ],
    "objetivo": [
     188,
     113,
     64
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     81,
     37
    ],
    "objetivo": [
     125,
     81,
     37
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     107,
     151
    ],
    "objetivo": [
     34,
     107,
     151
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     55,
     186,
     80
    ],
    "objetivo": [
     55,
     186,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     65,
     57
    ],
    "objetivo": [
     29,
     65,
     57
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     193,
     193
    ],
    "objetivo": [
     96,
     193,
     193
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     37,
     170
    ],
    "objetivo": [
     37,
     37,
     170
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     203,
     46
    ],
    "objetivo": [
     17,
     203,
     46
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     168
    ],
    "objetivo": [
     217,
     137,
     168
    ]
   }
  },
  "lectorjavaphpero": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     142,
     177,
     55
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     47,
     69,
     139
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 1.2,
    "medio": [
     63,
     45,
     144
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "lince": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     210,
     172
    ],
    "objetivo": [
     153,
     210,
     172
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     154,
     174,
     207
    ],
    "objetivo": [
     154,
     174,
     207
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     48,
     56,
     119
    ],
    "objetivo": [
     48,
     56,
     119
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     52,
     45
    ],
    "objetivo": [
     149,
     52,
     45
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     69,
     210
    ],
    "objetivo": [
     181,
     69,
     210
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     60,
     104
    ],
    "objetivo": [
     172,
     60,
     104
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     66,
     34
    ],
    "objetivo": [
     216,
     66,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     159,
     37
    ],
    "objetivo": [
     163,
     159,
     37
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     117,
     20
    ],
    "objetivo": [
     223,
     117,
     20
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     117,
     227
    ],
    "objetivo": [
     67,
     117,
     227
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     72,
     54,
     141
    ],
    "objetivo": [
     72,
     54,
     141
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     178,
     178
    ],
    "objetivo": [
     178,
     178,
     178
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     73,
     55,
     141
    ],
    "objetivo": [
     73,
     55,
     141
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     183,
     183,
     183
    ],
    "objetivo": [
     183,
     183,
     183
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     224,
     117,
     167
    ],
    "objetivo": [
     224,
     117,
     167
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     70,
     70,
     70
    ],
    "objetivo": [
     70,
     70,
     70
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     240,
     127
    ],
    "objetivo": [
     35,
     240,
     127
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     193,
     232
    ],
    "objetivo": [
     172,
     193,
     232
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     132,
     195,
     233
    ],
    "objetivo": [
     132,
     195,
     233
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     173,
     44
    ],
    "objetivo": [
     175,
     173,
     44
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     226,
     117,
     70
    ],
    "objetivo": [
     226,
     117,
     70
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     88,
     177
    ],
    "objetivo": [
     73,
     88,
     177
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     172,
     85
    ],
    "objetivo": [
     41,
     172,
     85
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     166,
     245
    ],
    "objetivo": [
     204,
     166,
     245
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     233,
     33,
     27
    ],
    "objetivo": [
     233,
     33,
     27
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     115,
     190,
     188
    ],
    "objetivo": [
     115,
     190,
     188
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     34,
     134
    ],
    "objetivo": [
     176,
     34,
     134
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     93,
     182
    ],
    "objetivo": [
     219,
     94,
     182
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     207,
     141,
     42
    ],
    "objetivo": [
     207,
     141,
     42
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     62,
     68,
     106
    ],
    "objetivo": [
     62,
     68,
     106
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     101,
     40,
     119
    ],
    "objetivo": [
     98,
     36,
     115
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     55,
     176
    ],
    "objetivo": [
     176,
     55,
     176
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     195,
     222,
     79
    ],
    "objetivo": [
     195,
     222,
     79
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     50,
     64
    ],
    "objetivo": [
     90,
     50,
     64
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     149,
     88,
     213
    ],
    "objetivo": [
     149,
     88,
     213
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     236,
     36,
     29
    ],
    "objetivo": [
     236,
     36,
     29
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     162,
     234,
     127
    ],
    "objetivo": [
     162,
     234,
     127
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     42,
     60,
     45
    ],
    "objetivo": [
     42,
     60,
     45
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     58,
     158
    ],
    "objetivo": [
     29,
     58,
     158
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     73,
     234,
     237
    ],
    "objetivo": [
     73,
     234,
     237
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     94,
     80,
     48
    ],
    "objetivo": [
     94,
     80,
     48
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     156,
     224
    ],
    "objetivo": [
     220,
     156,
     224
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     158,
     93
    ],
    "objetivo": [
     206,
     158,
     93
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     168,
     239
    ],
    "objetivo": [
     103,
     168,
     239
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     105,
     211
    ],
    "objetivo": [
     97,
     105,
     211
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     96,
     65
    ],
    "objetivo": [
     55,
     96,
     65
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     167,
     88
    ],
    "objetivo": [
     222,
     167,
     88
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     67,
     106
    ],
    "objetivo": [
     29,
     67,
     106
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     44,
     118,
     79
    ],
    "objetivo": [
     44,
     118,
     79
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     195,
     204
    ],
    "objetivo": [
     45,
     195,
     204
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     88,
     181,
     86
    ],
    "objetivo": [
     88,
     181,
     86
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     69,
     77
    ],
    "objetivo": [
     38,
     69,
     77
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     106,
     80
    ],
    "objetivo": [
     198,
     106,
     80
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     178,
     181,
     55
    ],
    "objetivo": [
     178,
     180,
     55
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     178,
     24
    ],
    "objetivo": [
     15,
     178,
     24
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     37,
     88,
     188
    ],
    "objetivo": [
     37,
     88,
     188
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     59,
     110,
     176
    ],
    "objetivo": [
     59,
     110,
     176
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     173,
     66,
     85
    ],
    "objetivo": [
     173,
     65,
     84
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     70,
     77
    ],
    "objetivo": [
     93,
     70,
     77
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     32,
     101,
     54
    ],
    "objetivo": [
     32,
     101,
     54
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     36,
     75,
     152
    ],
    "objetivo": [
     36,
     75,
     152
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     58,
     83
    ],
    "objetivo": [
     180,
     58,
     83
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     185,
     198,
     213
    ],
    "objetivo": [
     185,
     198,
     213
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     74,
     179
    ],
    "objetivo": [
     217,
     74,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     176,
     160
    ],
    "objetivo": [
     51,
     176,
     160
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     70,
     189
    ],
    "objetivo": [
     164,
     70,
     189
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     143,
     190,
     192
    ],
    "objetivo": [
     143,
     190,
     192
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     173,
     58
    ],
    "objetivo": [
     57,
     173,
     58
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     17,
     105
    ],
    "objetivo": [
     28,
     17,
     105
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     165,
     48
    ],
    "objetivo": [
     46,
     165,
     48
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     61,
     134
    ],
    "objetivo": [
     227,
     61,
     134
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     104,
     42,
     164
    ],
    "objetivo": [
     104,
     42,
     164
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     164
    ],
    "objetivo": [
     239,
     104,
     164
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     181,
     48
    ],
    "objetivo": [
     228,
     181,
     48
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     90,
     225
    ],
    "objetivo": [
     93,
     90,
     225
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     142,
     216,
     90
    ],
    "objetivo": [
     142,
     216,
     90
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     145,
     48
    ],
    "objetivo": [
     196,
     145,
     48
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     56,
     77
    ],
    "objetivo": [
     102,
     56,
     77
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     194,
     143
    ],
    "objetivo": [
     214,
     194,
     143
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     208,
     229
    ],
    "objetivo": [
     124,
     208,
     229
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     231,
     136
    ],
    "objetivo": [
     224,
     231,
     136
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     174,
     240
    ],
    "objetivo": [
     29,
     174,
     240
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     170,
     239
    ],
    "objetivo": [
     175,
     170,
     239
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     220,
     173
    ],
    "objetivo": [
     87,
     220,
     173
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     145,
     57
    ],
    "objetivo": [
     237,
     145,
     57
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     78,
     114
    ],
    "objetivo": [
     202,
     78,
     114
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     43,
     106
    ],
    "objetivo": [
     50,
     43,
     106
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     60,
     141,
     55
    ],
    "objetivo": [
     60,
     141,
     55
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     61,
     93
    ],
    "objetivo": [
     215,
     61,
     93
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     231,
     183,
     43
    ],
    "objetivo": [
     231,
     183,
     43
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     185,
     223
    ],
    "objetivo": [
     68,
     185,
     223
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     90,
     184
    ],
    "objetivo": [
     40,
     90,
     184
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     16,
     175
    ],
    "objetivo": [
     28,
     16,
     175
    ]
   }
  },
  "orwinkpdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     206,
     206,
     206
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.9,
    "medio": [
     108,
     41,
     89
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     17,
     200
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "pdfcer": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     165,
     19,
     63
    ],
    "objetivo": [
     165,
     20,
     63
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     128,
     228,
     82
    ],
    "objetivo": [
     129,
     228,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     89,
     77,
     71
    ],
    "objetivo": [
     89,
     78,
     72
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     145,
     51,
     19
    ],
    "objetivo": [
     145,
     52,
     19
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     237,
     44,
     55
    ],
    "objetivo": [
     238,
     44,
     55
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     216,
     169,
     90
    ],
    "objetivo": [
     216,
     169,
     91
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     22,
     72,
     215
    ],
    "objetivo": [
     22,
     73,
     215
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     163,
     139,
     32
    ],
    "objetivo": [
     163,
     139,
     33
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     53,
     80,
     214
    ],
    "objetivo": [
     54,
     80,
     214
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     236,
     140
    ],
    "objetivo": [
     202,
     236,
     140
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     172,
     104,
     194
    ],
    "objetivo": [
     173,
     104,
     194
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     202,
     202
    ],
    "objetivo": [
     202,
     202,
     202
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     174,
     104,
     195
    ],
    "objetivo": [
     175,
     104,
     195
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     166,
     178,
     76
    ],
    "objetivo": [
     166,
     178,
     76
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "mal",
    "dif": 0.32,
    "medio": null,
    "objetivo": null,
    "casillas": [
     18,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "mal",
    "dif": 0.63,
    "medio": null,
    "objetivo": null,
    "casillas": [
     8,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     159,
     236,
     108
    ],
    "objetivo": [
     159,
     237,
     108
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     19,
     193,
     89
    ],
    "objetivo": [
     20,
     194,
     90
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     77,
     234
    ],
    "objetivo": [
     166,
     77,
     234
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     154,
     167
    ],
    "objetivo": [
     61,
     154,
     167
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     173,
     173,
     173
    ],
    "objetivo": [
     174,
     174,
     174
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     79,
     170,
     178
    ],
    "objetivo": [
     79,
     170,
     178
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     31,
     187,
     228
    ],
    "objetivo": [
     31,
     188,
     228
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     117,
     159,
     23
    ],
    "objetivo": [
     118,
     161,
     23
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     244,
     136,
     239
    ],
    "objetivo": [
     244,
     136,
     239
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     15,
     208
    ],
    "objetivo": [
     187,
     15,
     208
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.6,
    "medio": [
     59,
     118,
     188
    ],
    "objetivo": [
     58,
     119,
     188
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     42,
     152
    ],
    "objetivo": [
     84,
     42,
     152
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     121,
     207,
     66
    ],
    "objetivo": [
     122,
     208,
     66
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     177,
     230,
     161
    ],
    "objetivo": [
     177,
     231,
     162
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     192,
     76,
     94
    ],
    "objetivo": [
     192,
     76,
     94
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     93,
     87,
     71
    ],
    "objetivo": [
     90,
     84,
     68
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     184,
     92,
     192
    ],
    "objetivo": [
     184,
     92,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     208,
     107
    ],
    "objetivo": [
     46,
     208,
     108
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     195,
     60,
     145
    ],
    "objetivo": [
     196,
     61,
     146
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     139,
     19,
     223
    ],
    "objetivo": [
     139,
     19,
     224
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     205,
     207
    ],
    "objetivo": [
     140,
     205,
     207
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     19,
     94
    ],
    "objetivo": [
     152,
     19,
     94
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     122,
     29
    ],
    "objetivo": [
     225,
     122,
     29
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     237,
     16
    ],
    "objetivo": [
     63,
     237,
     16
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     30,
     230
    ],
    "objetivo": [
     49,
     30,
     230
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     22,
     138,
     237
    ],
    "objetivo": [
     23,
     138,
     238
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     161,
     233
    ],
    "objetivo": [
     198,
     161,
     233
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     22,
     187
    ],
    "objetivo": [
     172,
     22,
     187
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     146,
     208
    ],
    "objetivo": [
     179,
     146,
     208
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     221,
     132
    ],
    "objetivo": [
     35,
     221,
     132
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     102,
     23
    ],
    "objetivo": [
     60,
     102,
     23
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     45,
     145,
     173
    ],
    "objetivo": [
     46,
     146,
     174
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     31,
     25,
     84
    ],
    "objetivo": [
     31,
     25,
     85
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     171,
     158,
     40
    ],
    "objetivo": [
     171,
     159,
     40
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     210,
     57
    ],
    "objetivo": [
     19,
     210,
     57
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     130,
     182
    ],
    "objetivo": [
     224,
     130,
     182
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     99,
     96,
     45
    ],
    "objetivo": [
     98,
     97,
     46
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     131,
     50,
     196
    ],
    "objetivo": [
     131,
     50,
     196
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     217,
     88
    ],
    "objetivo": [
     168,
     218,
     88
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     152,
     7,
     43
    ],
    "objetivo": [
     153,
     7,
     44
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     186,
     58,
     88
    ],
    "objetivo": [
     186,
     59,
     88
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     59,
     178
    ],
    "objetivo": [
     106,
     59,
     178
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     144,
     60,
     70
    ],
    "objetivo": [
     144,
     60,
     71
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     218,
     68
    ],
    "objetivo": [
     72,
     218,
     68
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     210,
     70,
     81
    ],
    "objetivo": [
     211,
     70,
     82
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     28,
     84,
     139
    ],
    "objetivo": [
     29,
     84,
     140
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     180,
     102,
     64
    ],
    "objetivo": [
     180,
     102,
     64
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     72,
     114,
     58
    ],
    "objetivo": [
     73,
     116,
     58
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     80,
     17,
     144
    ],
    "objetivo": [
     80,
     18,
     144
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     227,
     198,
     150
    ],
    "objetivo": [
     227,
     199,
     150
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     91,
     231,
     71
    ],
    "objetivo": [
     92,
     232,
     72
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     45,
     212,
     121
    ],
    "objetivo": [
     46,
     213,
     122
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     102,
     38,
     197
    ],
    "objetivo": [
     103,
     39,
     197
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     25,
     106,
     74
    ],
    "objetivo": [
     26,
     106,
     74
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     133,
     99
    ],
    "objetivo": [
     24,
     133,
     99
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     115,
     229,
     51
    ],
    "objetivo": [
     116,
     229,
     52
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     102,
     196,
     84
    ],
    "objetivo": [
     102,
     196,
     85
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     39,
     187,
     220
    ],
    "objetivo": [
     40,
     188,
     220
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     170,
     201
    ],
    "objetivo": [
     234,
     170,
     201
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     101,
     185,
     238
    ],
    "objetivo": [
     101,
     186,
     239
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     76,
     40,
     130
    ],
    "objetivo": [
     76,
     42,
     130
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     24,
     134,
     64
    ],
    "objetivo": [
     24,
     135,
     65
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     104,
     22,
     27
    ],
    "objetivo": [
     105,
     22,
     28
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     77,
     107,
     15
    ],
    "objetivo": [
     78,
     107,
     15
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     177,
     154,
     19
    ],
    "objetivo": [
     177,
     155,
     19
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     17,
     197
    ],
    "objetivo": [
     68,
     17,
     197
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     36,
     206,
     123
    ],
    "objetivo": [
     36,
     207,
     124
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 1.0,
    "medio": [
     141,
     31,
     65
    ],
    "objetivo": [
     142,
     32,
     66
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     30,
     117
    ],
    "objetivo": [
     28,
     30,
     117
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     198,
     196,
     165
    ],
    "objetivo": [
     199,
     196,
     166
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     26,
     102,
     59
    ],
    "objetivo": [
     27,
     102,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     71,
     234,
     225
    ],
    "objetivo": [
     72,
     234,
     226
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     115,
     46,
     174
    ],
    "objetivo": [
     115,
     46,
     174
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     220,
     129,
     204
    ],
    "objetivo": [
     220,
     130,
     205
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     19,
     36
    ],
    "objetivo": [
     158,
     19,
     36
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     216,
     113,
     95
    ],
    "objetivo": [
     216,
     113,
     96
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     42,
     145
    ],
    "objetivo": [
     23,
     42,
     145
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     163,
     34
    ],
    "objetivo": [
     70,
     163,
     34
    ]
   }
  },
  "pelicanopdf": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     165,
     20,
     63
    ],
    "objetivo": [
     165,
     20,
     63
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     129,
     228,
     83
    ],
    "objetivo": [
     129,
     228,
     83
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     78,
     72
    ],
    "objetivo": [
     89,
     78,
     72
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     52,
     19
    ],
    "objetivo": [
     145,
     52,
     19
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     238,
     44,
     55
    ],
    "objetivo": [
     238,
     44,
     55
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     169,
     91
    ],
    "objetivo": [
     216,
     169,
     91
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     22,
     73,
     215
    ],
    "objetivo": [
     22,
     73,
     215
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     163,
     139,
     33
    ],
    "objetivo": [
     163,
     139,
     33
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     54,
     80,
     214
    ],
    "objetivo": [
     54,
     80,
     214
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     236,
     140
    ],
    "objetivo": [
     202,
     236,
     140
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     173,
     104,
     194
    ],
    "objetivo": [
     173,
     104,
     194
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     202,
     202,
     202
    ],
    "objetivo": [
     202,
     202,
     202
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     175,
     104,
     195
    ],
    "objetivo": [
     175,
     104,
     195
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     198,
     198,
     198
    ],
    "objetivo": [
     198,
     198,
     198
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     166,
     178,
     76
    ],
    "objetivo": [
     166,
     178,
     76
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     237,
     108
    ],
    "objetivo": [
     159,
     237,
     108
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     20,
     194,
     90
    ],
    "objetivo": [
     20,
     194,
     90
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     77,
     234
    ],
    "objetivo": [
     166,
     77,
     234
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     61,
     154,
     167
    ],
    "objetivo": [
     61,
     154,
     167
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     174,
     174
    ],
    "objetivo": [
     174,
     174,
     174
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     79,
     170,
     178
    ],
    "objetivo": [
     79,
     170,
     178
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     188,
     228
    ],
    "objetivo": [
     31,
     188,
     228
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     118,
     161,
     23
    ],
    "objetivo": [
     118,
     161,
     23
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     243,
     136,
     239
    ],
    "objetivo": [
     244,
     136,
     239
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     15,
     208
    ],
    "objetivo": [
     187,
     15,
     208
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     58,
     119,
     188
    ],
    "objetivo": [
     58,
     119,
     188
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     42,
     152
    ],
    "objetivo": [
     84,
     42,
     152
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     122,
     208,
     66
    ],
    "objetivo": [
     122,
     208,
     66
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     231,
     162
    ],
    "objetivo": [
     177,
     231,
     162
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     192,
     76,
     94
    ],
    "objetivo": [
     192,
     76,
     94
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.4,
    "medio": [
     94,
     87,
     71
    ],
    "objetivo": [
     90,
     84,
     68
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     184,
     92,
     192
    ],
    "objetivo": [
     184,
     92,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     208,
     108
    ],
    "objetivo": [
     46,
     208,
     108
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     61,
     146
    ],
    "objetivo": [
     196,
     61,
     146
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     139,
     19,
     224
    ],
    "objetivo": [
     139,
     19,
     224
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     140,
     205,
     207
    ],
    "objetivo": [
     140,
     205,
     207
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     19,
     94
    ],
    "objetivo": [
     152,
     19,
     94
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     225,
     122,
     29
    ],
    "objetivo": [
     225,
     122,
     29
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     237,
     16
    ],
    "objetivo": [
     63,
     237,
     16
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     49,
     30,
     230
    ],
    "objetivo": [
     49,
     30,
     230
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     138,
     238
    ],
    "objetivo": [
     23,
     138,
     238
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     198,
     161,
     233
    ],
    "objetivo": [
     198,
     161,
     233
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     172,
     22,
     187
    ],
    "objetivo": [
     172,
     22,
     187
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     146,
     208
    ],
    "objetivo": [
     179,
     146,
     208
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     35,
     221,
     132
    ],
    "objetivo": [
     35,
     221,
     132
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     102,
     23
    ],
    "objetivo": [
     60,
     102,
     23
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     146,
     174
    ],
    "objetivo": [
     46,
     146,
     174
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     25,
     85
    ],
    "objetivo": [
     31,
     25,
     85
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     171,
     159,
     40
    ],
    "objetivo": [
     171,
     159,
     40
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     210,
     57
    ],
    "objetivo": [
     19,
     210,
     57
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     130,
     182
    ],
    "objetivo": [
     224,
     130,
     182
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     98,
     97,
     46
    ],
    "objetivo": [
     98,
     97,
     46
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     131,
     50,
     196
    ],
    "objetivo": [
     131,
     50,
     196
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     169,
     217,
     88
    ],
    "objetivo": [
     168,
     218,
     88
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     7,
     44
    ],
    "objetivo": [
     153,
     7,
     44
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     186,
     59,
     88
    ],
    "objetivo": [
     186,
     59,
     88
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     59,
     178
    ],
    "objetivo": [
     106,
     59,
     178
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     144,
     60,
     71
    ],
    "objetivo": [
     144,
     60,
     71
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     218,
     68
    ],
    "objetivo": [
     72,
     218,
     68
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     211,
     70,
     82
    ],
    "objetivo": [
     211,
     70,
     82
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     84,
     140
    ],
    "objetivo": [
     29,
     84,
     140
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     180,
     102,
     64
    ],
    "objetivo": [
     180,
     102,
     64
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     73,
     116,
     58
    ],
    "objetivo": [
     73,
     116,
     58
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     18,
     144
    ],
    "objetivo": [
     80,
     18,
     144
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     199,
     150
    ],
    "objetivo": [
     227,
     199,
     150
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     92,
     232,
     72
    ],
    "objetivo": [
     92,
     232,
     72
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     213,
     122
    ],
    "objetivo": [
     46,
     213,
     122
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     103,
     39,
     197
    ],
    "objetivo": [
     103,
     39,
     197
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     106,
     74
    ],
    "objetivo": [
     26,
     106,
     74
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     133,
     99
    ],
    "objetivo": [
     24,
     133,
     99
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     116,
     229,
     52
    ],
    "objetivo": [
     116,
     229,
     52
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     102,
     196,
     85
    ],
    "objetivo": [
     102,
     196,
     85
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     188,
     220
    ],
    "objetivo": [
     40,
     188,
     220
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     234,
     170,
     201
    ],
    "objetivo": [
     234,
     170,
     201
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     101,
     186,
     239
    ],
    "objetivo": [
     101,
     186,
     239
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     76,
     42,
     130
    ],
    "objetivo": [
     76,
     42,
     130
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     135,
     65
    ],
    "objetivo": [
     24,
     135,
     65
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     105,
     22,
     28
    ],
    "objetivo": [
     105,
     22,
     28
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     78,
     107,
     15
    ],
    "objetivo": [
     78,
     107,
     15
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     155,
     19
    ],
    "objetivo": [
     177,
     155,
     19
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     17,
     197
    ],
    "objetivo": [
     68,
     17,
     197
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     207,
     124
    ],
    "objetivo": [
     36,
     207,
     124
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     32,
     66
    ],
    "objetivo": [
     142,
     32,
     66
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     30,
     117
    ],
    "objetivo": [
     28,
     30,
     117
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     199,
     196,
     166
    ],
    "objetivo": [
     199,
     196,
     166
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     102,
     60
    ],
    "objetivo": [
     27,
     102,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     234,
     226
    ],
    "objetivo": [
     72,
     234,
     226
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     116,
     46,
     174
    ],
    "objetivo": [
     115,
     46,
     174
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     220,
     130,
     205
    ],
    "objetivo": [
     220,
     130,
     205
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     158,
     19,
     36
    ],
    "objetivo": [
     158,
     19,
     36
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     113,
     96
    ],
    "objetivo": [
     216,
     113,
     96
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     42,
     145
    ],
    "objetivo": [
     23,
     42,
     145
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     163,
     34
    ],
    "objetivo": [
     70,
     163,
     34
    ]
   }
  },
  "sangria": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     185,
     215
    ],
    "objetivo": [
     145,
     185,
     215
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     36,
     45,
     145
    ],
    "objetivo": [
     36,
     45,
     145
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     54,
     153
    ],
    "objetivo": [
     18,
     54,
     153
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     164,
     117,
     34
    ],
    "objetivo": [
     164,
     117,
     34
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     142,
     23
    ],
    "objetivo": [
     85,
     142,
     23
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     76,
     223,
     221
    ],
    "objetivo": [
     76,
     223,
     221
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     60,
     56,
     34
    ],
    "objetivo": [
     60,
     56,
     34
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     226,
     119,
     209
    ],
    "objetivo": [
     226,
     119,
     209
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     114,
     100,
     226
    ],
    "objetivo": [
     114,
     100,
     226
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     216,
     44
    ],
    "objetivo": [
     34,
     216,
     44
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     219,
     165,
     164
    ],
    "objetivo": [
     219,
     165,
     164
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     182,
     182,
     182
    ],
    "objetivo": [
     182,
     182,
     182
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     220,
     172,
     164
    ],
    "objetivo": [
     220,
     172,
     164
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.8,
    "medio": [
     97,
     196,
     91
    ],
    "objetivo": [
     97,
     197,
     90
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     207,
     207,
     207
    ],
    "objetivo": [
     207,
     207,
     207
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     77,
     161
    ],
    "objetivo": [
     228,
     77,
     161
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     169,
     19,
     215
    ],
    "objetivo": [
     169,
     19,
     215
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     219,
     141
    ],
    "objetivo": [
     34,
     219,
     141
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     108,
     145,
     60
    ],
    "objetivo": [
     108,
     145,
     60
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     179,
     179
    ],
    "objetivo": [
     179,
     179,
     179
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     83,
     198,
     86
    ],
    "objetivo": [
     83,
     198,
     86
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     147,
     217,
     214
    ],
    "objetivo": [
     147,
     217,
     214
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     105,
     66
    ],
    "objetivo": [
     40,
     105,
     66
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     232,
     240,
     148
    ],
    "objetivo": [
     232,
     240,
     148
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     67,
     199
    ],
    "objetivo": [
     145,
     67,
     199
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     97,
     84,
     68
    ],
    "objetivo": [
     97,
     84,
     68
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     101,
     63
    ],
    "objetivo": [
     72,
     100,
     63
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     186,
     96,
     74
    ],
    "objetivo": [
     186,
     96,
     74
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     232,
     150,
     101
    ],
    "objetivo": [
     232,
     150,
     101
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     142,
     177,
     56
    ],
    "objetivo": [
     142,
     177,
     56
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.6,
    "medio": [
     115,
     47,
     95
    ],
    "objetivo": [
     111,
     43,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     34,
     192
    ],
    "objetivo": [
     208,
     34,
     192
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     52,
     192
    ],
    "objetivo": [
     74,
     52,
     192
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     223,
     68
    ],
    "objetivo": [
     155,
     223,
     68
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     94,
     216
    ],
    "objetivo": [
     28,
     94,
     216
    ]
   },
   "indexed_decode": {
    "clase": "mal",
    "dif": 75.7,
    "medio": [
     139,
     198,
     192
    ],
    "objetivo": [
     101,
     17,
     200
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     194,
     162,
     48
    ],
    "objetivo": [
     194,
     162,
     48
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     80,
     185
    ],
    "objetivo": [
     228,
     80,
     185
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     159,
     141,
     32
    ],
    "objetivo": [
     159,
     141,
     32
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     156,
     225,
     210
    ],
    "objetivo": [
     156,
     225,
     210
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     28,
     19,
     128
    ],
    "objetivo": [
     28,
     19,
     128
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     23,
     90,
     166
    ],
    "objetivo": [
     23,
     90,
     166
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     169,
     175
    ],
    "objetivo": [
     29,
     169,
     175
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     26,
     206
    ],
    "objetivo": [
     34,
     26,
     206
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     59,
     87
    ],
    "objetivo": [
     209,
     59,
     87
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     201,
     68
    ],
    "objetivo": [
     150,
     201,
     68
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     181,
     105
    ],
    "objetivo": [
     47,
     181,
     105
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     35,
     132
    ],
    "objetivo": [
     66,
     35,
     132
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     145,
     151,
     223
    ],
    "objetivo": [
     145,
     151,
     223
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     87,
     102
    ],
    "objetivo": [
     222,
     87,
     102
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     139,
     169
    ],
    "objetivo": [
     38,
     139,
     169
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     197,
     119
    ],
    "objetivo": [
     41,
     197,
     119
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     162,
     202,
     179
    ],
    "objetivo": [
     162,
     202,
     179
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     55,
     174,
     196
    ],
    "objetivo": [
     55,
     174,
     196
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     100,
     29
    ],
    "objetivo": [
     18,
     100,
     29
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     40,
     104,
     100
    ],
    "objetivo": [
     40,
     104,
     100
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     147,
     101
    ],
    "objetivo": [
     222,
     147,
     101
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     168,
     164,
     192
    ],
    "objetivo": [
     168,
     164,
     192
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     177,
     213,
     91
    ],
    "objetivo": [
     177,
     213,
     91
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     223,
     73,
     170
    ],
    "objetivo": [
     223,
     73,
     170
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     54,
     52
    ],
    "objetivo": [
     43,
     54,
     52
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     90,
     80,
     218
    ],
    "objetivo": [
     90,
     80,
     218
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     140,
     38,
     91
    ],
    "objetivo": [
     140,
     38,
     91
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     104,
     179
    ],
    "objetivo": [
     203,
     104,
     179
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     112,
     194,
     71
    ],
    "objetivo": [
     112,
     194,
     71
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     227,
     212,
     121
    ],
    "objetivo": [
     227,
     212,
     121
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     74,
     87,
     60
    ],
    "objetivo": [
     74,
     87,
     60
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     155,
     43
    ],
    "objetivo": [
     211,
     155,
     43
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     35,
     137
    ],
    "objetivo": [
     47,
     35,
     137
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     211,
     79,
     140
    ],
    "objetivo": [
     211,
     79,
     140
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     216,
     22,
     50
    ],
    "objetivo": [
     216,
     22,
     50
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     175,
     162,
     198
    ],
    "objetivo": [
     175,
     162,
     198
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     18,
     168
    ],
    "objetivo": [
     77,
     18,
     168
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     77,
     209,
     145
    ],
    "objetivo": [
     77,
     209,
     145
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     41,
     145
    ],
    "objetivo": [
     62,
     41,
     145
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     198,
     102,
     209
    ],
    "objetivo": [
     198,
     102,
     209
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     203,
     59,
     150
    ],
    "objetivo": [
     203,
     59,
     150
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     227,
     44
    ],
    "objetivo": [
     106,
     227,
     44
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     81,
     70,
     225
    ],
    "objetivo": [
     81,
     70,
     225
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     19,
     195,
     213
    ],
    "objetivo": [
     19,
     195,
     213
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     100,
     205,
     217
    ],
    "objetivo": [
     100,
     205,
     217
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     79,
     95,
     18
    ],
    "objetivo": [
     79,
     95,
     18
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     197,
     104
    ],
    "objetivo": [
     228,
     197,
     104
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     137,
     59
    ],
    "objetivo": [
     219,
     137,
     59
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     197,
     112
    ],
    "objetivo": [
     214,
     197,
     112
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     200,
     60
    ],
    "objetivo": [
     40,
     200,
     60
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     61,
     19
    ],
    "objetivo": [
     90,
     61,
     19
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     46,
     68,
     138
    ],
    "objetivo": [
     46,
     68,
     138
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     44,
     143
    ],
    "objetivo": [
     62,
     44,
     143
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     237,
     49,
     102
    ],
    "objetivo": [
     237,
     49,
     102
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     51,
     132
    ],
    "objetivo": [
     212,
     51,
     132
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     78,
     117
    ],
    "objetivo": [
     43,
     78,
     117
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     117,
     31,
     31
    ],
    "objetivo": [
     117,
     31,
     31
    ]
   }
  },
  "sanguina": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     69,
     227
    ],
    "objetivo": [
     188,
     69,
     227
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     35,
     174
    ],
    "objetivo": [
     166,
     35,
     174
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     214,
     100
    ],
    "objetivo": [
     85,
     214,
     100
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     51,
     188,
     155
    ],
    "objetivo": [
     51,
     188,
     155
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     46,
     80
    ],
    "objetivo": [
     229,
     46,
     80
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     107,
     207,
     50
    ],
    "objetivo": [
     107,
     207,
     50
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     175,
     139
    ],
    "objetivo": [
     235,
     175,
     139
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     206,
     31,
     70
    ],
    "objetivo": [
     206,
     31,
     70
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     179,
     26,
     70
    ],
    "objetivo": [
     179,
     26,
     70
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     222,
     72,
     92
    ],
    "objetivo": [
     222,
     72,
     92
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     38,
     75,
     106
    ],
    "objetivo": [
     38,
     75,
     106
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     180,
     180
    ],
    "objetivo": [
     180,
     180,
     180
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     38,
     76,
     106
    ],
    "objetivo": [
     38,
     76,
     106
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     205,
     205,
     205
    ],
    "objetivo": [
     205,
     205,
     205
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     89,
     195,
     158
    ],
    "objetivo": [
     89,
     195,
     157
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     74,
     74,
     74
    ],
    "objetivo": [
     74,
     74,
     74
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     87,
     163
    ],
    "objetivo": [
     53,
     87,
     163
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     204,
     112,
     216
    ],
    "objetivo": [
     204,
     112,
     216
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     229,
     130
    ],
    "objetivo": [
     15,
     229,
     130
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     148,
     77,
     106
    ],
    "objetivo": [
     148,
     77,
     106
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     196,
     196
    ],
    "objetivo": [
     196,
     196,
     196
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     88,
     167,
     61
    ],
    "objetivo": [
     88,
     166,
     61
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     204,
     221
    ],
    "objetivo": [
     66,
     204,
     221
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     85,
     54,
     62
    ],
    "objetivo": [
     85,
     54,
     62
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     202,
     232,
     184
    ],
    "objetivo": [
     202,
     232,
     184
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     165,
     183
    ],
    "objetivo": [
     84,
     165,
     183
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     212,
     155,
     191
    ],
    "objetivo": [
     212,
     155,
     191
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     179,
     113,
     57
    ],
    "objetivo": [
     179,
     114,
     58
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     228,
     187,
     105
    ],
    "objetivo": [
     228,
     188,
     105
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     179,
     25
    ],
    "objetivo": [
     18,
     179,
     25
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     103,
     68,
     62
    ],
    "objetivo": [
     103,
     68,
     62
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 2.7,
    "medio": [
     99,
     51,
     94
    ],
    "objetivo": [
     96,
     48,
     92
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     86,
     224
    ],
    "objetivo": [
     96,
     86,
     224
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     176,
     105
    ],
    "objetivo": [
     27,
     176,
     105
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     235,
     118,
     58
    ],
    "objetivo": [
     235,
     118,
     58
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     62,
     82,
     103
    ],
    "objetivo": [
     62,
     82,
     103
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     152,
     73,
     27
    ],
    "objetivo": [
     152,
     73,
     27
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     236,
     72
    ],
    "objetivo": [
     84,
     236,
     72
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     218,
     90,
     93
    ],
    "objetivo": [
     218,
     90,
     93
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     146,
     40,
     39
    ],
    "objetivo": [
     146,
     40,
     39
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     175,
     48,
     182
    ],
    "objetivo": [
     175,
     48,
     182
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     180,
     56,
     94
    ],
    "objetivo": [
     180,
     56,
     94
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     238,
     175
    ],
    "objetivo": [
     63,
     238,
     175
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     96,
     95
    ],
    "objetivo": [
     17,
     96,
     95
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     90,
     30,
     37
    ],
    "objetivo": [
     90,
     30,
     37
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     172,
     172
    ],
    "objetivo": [
     215,
     172,
     172
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     84,
     44
    ],
    "objetivo": [
     239,
     84,
     44
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     189,
     46,
     161
    ],
    "objetivo": [
     189,
     46,
     161
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     155,
     70,
     21
    ],
    "objetivo": [
     155,
     70,
     21
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     195,
     69,
     205
    ],
    "objetivo": [
     195,
     69,
     204
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     187,
     30,
     52
    ],
    "objetivo": [
     187,
     30,
     52
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     123,
     215,
     224
    ],
    "objetivo": [
     123,
     215,
     225
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     197,
     193,
     116
    ],
    "objetivo": [
     197,
     192,
     117
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     49,
     220,
     134
    ],
    "objetivo": [
     49,
     220,
     134
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     179,
     47,
     113
    ],
    "objetivo": [
     179,
     46,
     113
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     49,
     194
    ],
    "objetivo": [
     34,
     49,
     194
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     159,
     48
    ],
    "objetivo": [
     72,
     159,
     48
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     159,
     173
    ],
    "objetivo": [
     188,
     159,
     173
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     188,
     67,
     110
    ],
    "objetivo": [
     188,
     67,
     110
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.7,
    "medio": [
     230,
     69,
     125
    ],
    "objetivo": [
     231,
     69,
     126
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     140,
     63,
     206
    ],
    "objetivo": [
     140,
     63,
     206
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     56,
     157,
     24
    ],
    "objetivo": [
     56,
     157,
     24
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     167,
     90,
     186
    ],
    "objetivo": [
     167,
     90,
     186
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     72,
     48,
     72
    ],
    "objetivo": [
     72,
     48,
     72
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     62,
     38
    ],
    "objetivo": [
     96,
     62,
     38
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     38,
     23,
     109
    ],
    "objetivo": [
     38,
     23,
     109
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     72,
     208
    ],
    "objetivo": [
     31,
     72,
     208
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     219,
     102,
     159
    ],
    "objetivo": [
     219,
     102,
     159
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     153,
     29,
     98
    ],
    "objetivo": [
     153,
     29,
     98
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     59,
     102
    ],
    "objetivo": [
     68,
     59,
     102
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     221,
     69
    ],
    "objetivo": [
     58,
     221,
     69
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     178,
     208
    ],
    "objetivo": [
     63,
     178,
     208
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     184,
     184,
     154
    ],
    "objetivo": [
     184,
     184,
     154
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     224,
     108,
     183
    ],
    "objetivo": [
     224,
     108,
     183
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     215,
     75,
     196
    ],
    "objetivo": [
     215,
     75,
     196
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     213,
     41
    ],
    "objetivo": [
     26,
     213,
     41
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     88,
     38,
     82
    ],
    "objetivo": [
     88,
     38,
     82
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     123,
     209
    ],
    "objetivo": [
     53,
     123,
     209
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     74,
     171
    ],
    "objetivo": [
     84,
     74,
     171
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     46,
     185,
     58
    ],
    "objetivo": [
     46,
     185,
     58
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     43,
     85,
     240
    ],
    "objetivo": [
     43,
     85,
     240
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     191,
     99
    ],
    "objetivo": [
     18,
     191,
     99
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     68,
     58,
     228
    ],
    "objetivo": [
     68,
     58,
     228
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     84,
     214,
     218
    ],
    "objetivo": [
     84,
     214,
     218
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     26,
     201,
     176
    ],
    "objetivo": [
     26,
     201,
     176
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     194,
     93
    ],
    "objetivo": [
     240,
     194,
     93
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     66,
     38,
     231
    ],
    "objetivo": [
     66,
     38,
     231
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     93,
     226,
     231
    ],
    "objetivo": [
     93,
     226,
     231
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.9,
    "medio": [
     84,
     93,
     219
    ],
    "objetivo": [
     83,
     92,
     218
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.4,
    "medio": [
     188,
     170,
     225
    ],
    "objetivo": [
     188,
     169,
     225
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     213,
     105,
     162
    ],
    "objetivo": [
     213,
     105,
     162
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     166,
     115,
     239
    ],
    "objetivo": [
     166,
     115,
     239
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     63,
     186,
     35
    ],
    "objetivo": [
     63,
     186,
     35
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     141,
     169
    ],
    "objetivo": [
     228,
     141,
     169
    ]
   }
  },
  "tizona": {
   "base_devicergb": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     142,
     196,
     61
    ],
    "objetivo": [
     142,
     196,
     61
    ]
   },
   "union_inglete": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     220,
     130
    ],
    "objetivo": [
     27,
     220,
     130
    ]
   },
   "inglete_largo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     229,
     85,
     150
    ],
    "objetivo": [
     229,
     85,
     150
    ]
   },
   "punto_remate": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     209,
     226,
     128
    ],
    "objetivo": [
     209,
     226,
     128
    ]
   },
   "puntos_nulos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     87,
     52,
     224
    ],
    "objetivo": [
     87,
     52,
     224
    ]
   },
   "filtro_asciihex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     190,
     48
    ],
    "objetivo": [
     45,
     190,
     48
    ]
   },
   "filtro_ascii85": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     150,
     19,
     188
    ],
    "objetivo": [
     150,
     19,
     188
    ]
   },
   "filtro_rle": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     124,
     205,
     195
    ],
    "objetivo": [
     124,
     205,
     195
    ]
   },
   "filtro_lzw": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     80,
     158,
     26
    ],
    "objetivo": [
     80,
     158,
     26
    ]
   },
   "filtro_flate_pred": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     191,
     54,
     28
    ],
    "objetivo": [
     191,
     54,
     28
    ]
   },
   "filtro_ccitt": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     100,
     42,
     170
    ],
    "objetivo": [
     100,
     42,
     170
    ]
   },
   "filtro_dct": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     58,
     58,
     58
    ],
    "objetivo": [
     58,
     58,
     58
    ]
   },
   "ccitt_g3": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     99,
     42,
     171
    ],
    "objetivo": [
     99,
     42,
     171
    ]
   },
   "jpeg_progresivo": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     186,
     186,
     186
    ],
    "objetivo": [
     186,
     186,
     186
    ]
   },
   "jpeg_color": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     93,
     206,
     75
    ],
    "objetivo": [
     93,
     206,
     75
    ]
   },
   "jpeg_cmyk": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     81,
     81,
     81
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "jbig2_generica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     22,
     22
    ]
   },
   "jbig2_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     7,
     7
    ]
   },
   "jbig2_semitonos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     16,
     16
    ]
   },
   "jbig2_refinamiento": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     14,
     14
    ]
   },
   "jbig2_simbolos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     19,
     19
    ]
   },
   "jbig2_huffman": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     9,
     9
    ]
   },
   "jbig2_simbolos_refinados": {
    "clase": "bien",
    "dif": 0.0,
    "medio": null,
    "objetivo": null,
    "casillas": [
     24,
     24
    ]
   },
   "color_separation": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     57,
     197,
     49
    ],
    "objetivo": [
     57,
     197,
     49
    ]
   },
   "color_devicen": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     18,
     240,
     135
    ],
    "objetivo": [
     18,
     240,
     135
    ]
   },
   "color_indexed": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     16,
     136
    ],
    "objetivo": [
     15,
     16,
     136
    ]
   },
   "indexed_rango": {
    "clase": "bien",
    "dif": 0.1,
    "medio": [
     187,
     96,
     148
    ],
    "objetivo": [
     187,
     96,
     148
    ]
   },
   "color_lab": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     82,
     82,
     82
    ],
    "objetivo": [
     82,
     82,
     82
    ]
   },
   "recorte_patron": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     31,
     154,
     112
    ],
    "objetivo": [
     32,
     154,
     112
    ]
   },
   "miniatura": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     85,
     206
    ],
    "objetivo": [
     15,
     85,
     206
    ]
   },
   "multiply_form": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     139,
     45,
     69
    ],
    "objetivo": [
     139,
     45,
     69
    ]
   },
   "sombra_tinta": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     152,
     200,
     221
    ],
    "objetivo": [
     152,
     200,
     221
    ]
   },
   "forms_pagina": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     31,
     52,
     195
    ],
    "objetivo": [
     31,
     52,
     195
    ]
   },
   "forms_sellos": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     97,
     112,
     28
    ],
    "objetivo": [
     97,
     112,
     28
    ]
   },
   "cajas_alfa": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     185,
     80,
     65
    ],
    "objetivo": [
     185,
     80,
     65
    ]
   },
   "cajas_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     50,
     195,
     116
    ],
    "objetivo": [
     50,
     195,
     116
    ]
   },
   "fusion_declarada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     196,
     188,
     161
    ],
    "objetivo": [
     196,
     188,
     161
    ]
   },
   "patron_anidado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     179,
     120
    ],
    "objetivo": [
     47,
     179,
     120
    ]
   },
   "color_inicial": {
    "clase": "bien",
    "dif": 3.5,
    "medio": [
     69,
     79,
     62
    ],
    "objetivo": [
     66,
     75,
     59
    ]
   },
   "bitshift": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     192,
     33,
     164
    ],
    "objetivo": [
     192,
     33,
     164
    ]
   },
   "funcion_mas": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     178,
     70,
     78
    ],
    "objetivo": [
     178,
     70,
     78
    ]
   },
   "funcion_not": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     230,
     219,
     108
    ],
    "objetivo": [
     230,
     219,
     108
    ]
   },
   "funcion_grande": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     165,
     87
    ],
    "objetivo": [
     27,
     165,
     87
    ]
   },
   "indexed_decode": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     201,
     201,
     127
    ],
    "objetivo": [
     201,
     201,
     127
    ]
   },
   "costura_larga": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     195,
     41
    ],
    "objetivo": [
     71,
     195,
     41
    ]
   },
   "sombra_axial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     55,
     228
    ],
    "objetivo": [
     53,
     55,
     228
    ]
   },
   "sombra_radial": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     240,
     148,
     169
    ],
    "objetivo": [
     240,
     148,
     169
    ]
   },
   "patron_sombreado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     130,
     15,
     211
    ],
    "objetivo": [
     130,
     15,
     211
    ]
   },
   "fondo_patron": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     102,
     153,
     221
    ],
    "objetivo": [
     102,
     153,
     221
    ]
   },
   "sombra_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     69,
     32,
     202
    ],
    "objetivo": [
     69,
     32,
     202
    ]
   },
   "sombra_type4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     168,
     15,
     57
    ],
    "objetivo": [
     168,
     15,
     57
    ]
   },
   "sombra_type5": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     24,
     169,
     32
    ],
    "objetivo": [
     24,
     169,
     32
    ]
   },
   "sombra_type6": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     15,
     174,
     222
    ],
    "objetivo": [
     15,
     174,
     222
    ]
   },
   "sombra_type7": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     181,
     173,
     43
    ],
    "objetivo": [
     181,
     173,
     43
    ]
   },
   "trans_alpha": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     70,
     97,
     179
    ],
    "objetivo": [
     70,
     97,
     179
    ]
   },
   "trans_multiply": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     94,
     25
    ],
    "objetivo": [
     41,
     94,
     25
    ]
   },
   "relleno_trazo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     27,
     149,
     175
    ],
    "objetivo": [
     27,
     149,
     175
    ]
   },
   "trans_grupo": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     223,
     126,
     79
    ],
    "objetivo": [
     223,
     126,
     79
    ]
   },
   "trans_softmask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     174,
     59,
     108
    ],
    "objetivo": [
     174,
     59,
     108
    ]
   },
   "imagen_smask": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     138,
     211,
     32
    ],
    "objetivo": [
     138,
     211,
     32
    ]
   },
   "imagen_mask_color": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     74,
     212,
     125
    ],
    "objetivo": [
     74,
     212,
     125
    ]
   },
   "grupo_knockout": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     191,
     38,
     116
    ],
    "objetivo": [
     190,
     38,
     116
    ]
   },
   "grupo_no_aislado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     39,
     42,
     107
    ],
    "objetivo": [
     39,
     42,
     107
    ]
   },
   "smask_bc": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     110,
     192,
     218
    ],
    "objetivo": [
     110,
     192,
     218
    ]
   },
   "smask_tr": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     89,
     193,
     174
    ],
    "objetivo": [
     89,
     193,
     174
    ]
   },
   "smask_none": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     88,
     170,
     186
    ],
    "objetivo": [
     88,
     170,
     186
    ]
   },
   "smask_solape": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     72,
     179,
     34
    ],
    "objetivo": [
     72,
     179,
     34
    ]
   },
   "mascara_fina": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     71,
     32,
     119
    ],
    "objetivo": [
     71,
     32,
     119
    ]
   },
   "bm_lista": {
    "clase": "bien",
    "dif": 0.5,
    "medio": [
     132,
     28,
     78
    ],
    "objetivo": [
     132,
     28,
     78
    ]
   },
   "fusion_papel": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     130,
     28,
     75
    ],
    "objetivo": [
     130,
     28,
     75
    ]
   },
   "fusion_no_separable": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     68,
     78,
     92
    ],
    "objetivo": [
     68,
     78,
     92
    ]
   },
   "fuente_type3": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     176,
     134,
     44
    ],
    "objetivo": [
     176,
     134,
     44
    ]
   },
   "fuente_truetype": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     188,
     106
    ],
    "objetivo": [
     17,
     188,
     106
    ]
   },
   "fuente_type0": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     126,
     201,
     54
    ],
    "objetivo": [
     126,
     201,
     54
    ]
   },
   "fuente_cff": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     239,
     104,
     151
    ],
    "objetivo": [
     239,
     104,
     151
    ]
   },
   "fuente_type1": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     47,
     137,
     31
    ],
    "objetivo": [
     47,
     137,
     31
    ]
   },
   "fuente_estandar": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     40,
     33,
     118
    ],
    "objetivo": [
     40,
     33,
     118
    ]
   },
   "type0_cmap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     167,
     223,
     26
    ],
    "objetivo": [
     167,
     223,
     26
    ]
   },
   "identity_v": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     210,
     95,
     53
    ],
    "objetivo": [
     210,
     95,
     53
    ]
   },
   "texto_recorte": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     174,
     179,
     182
    ],
    "objetivo": [
     174,
     179,
     182
    ]
   },
   "recorte_solapado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     228,
     47,
     37
    ],
    "objetivo": [
     228,
     47,
     37
    ]
   },
   "glifos_opuestos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     53,
     88,
     67
    ],
    "objetivo": [
     53,
     88,
     67
    ]
   },
   "glifo_opuesto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     208,
     222,
     157
    ],
    "objetivo": [
     208,
     222,
     157
    ]
   },
   "type3_d0": {
    "clase": "bien",
    "dif": 0.3,
    "medio": [
     136,
     216,
     212
    ],
    "objetivo": [
     136,
     216,
     212
    ]
   },
   "post_cambiada": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     71,
     108,
     214
    ],
    "objetivo": [
     71,
     108,
     214
    ]
   },
   "tounicode_simbolica": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     106,
     151,
     36
    ],
    "objetivo": [
     106,
     151,
     36
    ]
   },
   "vertical_tj": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     115,
     77,
     219
    ],
    "objetivo": [
     115,
     77,
     219
    ]
   },
   "capa_oculta": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     45,
     158,
     25
    ],
    "objetivo": [
     45,
     158,
     25
    ]
   },
   "ocmd": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     214,
     53,
     231
    ],
    "objetivo": [
     214,
     53,
     231
    ]
   },
   "capa_texto": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     41,
     145,
     180
    ],
    "objetivo": [
     41,
     145,
     180
    ]
   },
   "capa_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     67,
     23,
     234
    ],
    "objetivo": [
     67,
     23,
     234
    ]
   },
   "imagen_inline": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     33,
     216,
     151
    ],
    "objetivo": [
     33,
     216,
     151
    ]
   },
   "form_xobject": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     188,
     113,
     64
    ],
    "objetivo": [
     188,
     113,
     64
    ]
   },
   "contenido_trozos": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     125,
     81,
     37
    ],
    "objetivo": [
     125,
     81,
     37
    ]
   },
   "anotacion_ap": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     34,
     107,
     151
    ],
    "objetivo": [
     34,
     107,
     151
    ]
   },
   "texto_patron": {
    "clase": "bien",
    "dif": 0.2,
    "medio": [
     55,
     186,
     80
    ],
    "objetivo": [
     55,
     186,
     80
    ]
   },
   "patron_teselado": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     29,
     65,
     57
    ],
    "objetivo": [
     29,
     65,
     57
    ]
   },
   "cropbox": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     96,
     193,
     193
    ],
    "objetivo": [
     96,
     193,
     193
    ]
   },
   "bx_ex": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     37,
     37,
     170
    ],
    "objetivo": [
     37,
     37,
     170
    ]
   },
   "cifrado_rc4": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     17,
     203,
     46
    ],
    "objetivo": [
     17,
     203,
     46
    ]
   },
   "cifrado_aes": {
    "clase": "bien",
    "dif": 0.0,
    "medio": [
     217,
     137,
     168
    ],
    "objetivo": [
     217,
     137,
     168
    ]
   }
  }
 }
};
