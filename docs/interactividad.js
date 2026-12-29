// Generado por medir/interactividad.py web: no editar a mano.
window.ARENA_INTERACTIVIDAD = {
 "generado": "2026-12-29",
 "maquina": "Apple M1 Pro, 32 GB",
 "repo": "https://github.com/devruso-php-caca/pdf-arena",
 "lista": "https://github.com/devruso-php-caca/pdf-arena/blob/main/medir/internet_lista.json",
 "limite": 120,
 "memoria_gb": 24,
 "umbral_dibujo": 8.0,
 "subpruebas": [
  {
   "id": "pasar",
   "desc": "Pasar páginas (24 documentos de internet, 24 páginas seguidas de cada uno)",
   "internet": true
  },
  {
   "id": "abrir",
   "desc": "Abrir un documento y dibujar una página cualquiera (60 documentos de internet)",
   "internet": true
  },
  {
   "id": "ampliar",
   "desc": "Ampliar una página a 4000 px (60 documentos de internet)",
   "internet": true
  },
  {
   "id": "scroll",
   "desc": "Pasar páginas (mediana por página, pergamino)",
   "bueno": 2.0,
   "malo": 50.0
  },
  {
   "id": "salto",
   "desc": "Saltar a una zona nueva (primera página fría)",
   "bueno": 10.0,
   "malo": 300.0
  },
  {
   "id": "zoom",
   "desc": "Ampliar (pergamino a 4000 px)",
   "bueno": 15.0,
   "malo": 500.0
  },
  {
   "id": "gigante",
   "desc": "Documento gigante (abismo a 1000 px)",
   "bueno": 300.0,
   "malo": 15000.0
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
   "nombre": "LeyendaPDF 0.10.2",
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
   "nombre": "Anacleto 0.7.0",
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
   "nombre": "centollo-pdf 2.0.0",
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
   "nombre": "ZigZagPdf 0.2.0",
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
   "nombre": "Solstice 0.9.0",
   "nota": "motor propio en Rust, sin dependencias",
   "autor": "cavearr",
   "emoji": null
  },
  {
   "id": "corchete",
   "nombre": "Corchete 0.21",
   "nota": "lector en Brainfuck, traducido a C",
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
   "id": "azahar",
   "nombre": "Azahar PDF Reader 0.2.0",
   "nota": "motor propio en Rust puro (MIT), en paralelo con Rayon",
   "autor": "fgabriel78",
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
   "nombre": "emiPDF 1.2.0",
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
   "id": "nova",
   "nombre": "Nova 0.1.0",
   "nota": "motor propio en Rust puro (std, sin dependencias ni unsafe)",
   "autor": "alvarosh15",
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
   "nombre": "pdfcer 0.206.0",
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
   "id": "tartesopdf",
   "nombre": "TartesoPDF 0.1.0",
   "nota": "motor propio en TypeScript, sin dependencias; de raloonsoc y angelmsz",
   "autor": "raloonsoc",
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
   "inter": 0.5998,
   "ms": {
    "pasar": 3.19,
    "abrir": 18.84,
    "ampliar": 42.28,
    "scroll": 3.44,
    "salto": 42.59,
    "zoom": 46.85,
    "gigante": null
   },
   "p90": {
    "pasar": 14.69,
    "abrir": 45.11,
    "ampliar": 72.6
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.8365,
    "abrir": 0.5385,
    "ampliar": 0.504,
    "scroll": 0.8315,
    "salto": 0.574,
    "zoom": 0.6752,
    "gigante": 0.0
   },
   "abrir": 1.38,
   "zoom1000": 42.59,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "mupdf": {
   "inter": 0.6303,
   "ms": {
    "pasar": 3.91,
    "abrir": 10.76,
    "ampliar": 20.74,
    "scroll": 7.56,
    "salto": 11.71,
    "zoom": 43.83,
    "gigante": 17822.51
   },
   "p90": {
    "pasar": 21.88,
    "abrir": 57.11,
    "ampliar": 130.76
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7673,
    "abrir": 0.626,
    "ampliar": 0.5692,
    "scroll": 0.5869,
    "salto": 0.9536,
    "zoom": 0.6942,
    "gigante": 0.0
   },
   "abrir": 0.67,
   "zoom1000": 11.71,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "asscii": {
   "inter": 0.0178,
   "ms": {
    "pasar": 1.38,
    "abrir": 9.11,
    "ampliar": 49.0,
    "scroll": 3.26,
    "salto": 6.72,
    "zoom": 25.81,
    "gigante": 6734.21
   },
   "p90": {
    "pasar": 11.83,
    "abrir": 15.48,
    "ampliar": 49.0
   },
   "malas": {
    "pasar": [
     563,
     575
    ],
    "abrir": [
     51,
     57
    ],
    "ampliar": [
     58,
     60
    ]
   },
   "notas": {
    "pasar": 0.0102,
    "abrir": 0.0498,
    "ampliar": 0.0113,
    "scroll": 0.0,
    "salto": 0.0,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 0.73,
   "zoom1000": 6.62,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "salto": {
     "pagina": 1,
     "dif": 24.56
    },
    "scroll": {
     "pagina": 11,
     "dif": 27.41
    },
    "zoom": {
     "pagina": 1,
     "dif": 23.97
    },
    "gigante": {
     "motivo": "El glifo grande del cuadro testigo de texto no sale como el de la fuente incrustada (se aleja 61.3 de media): no usa la fuente del PDF"
    }
   }
  },
  "sumatrapdf": {
   "inter": 0.5905,
   "ms": {
    "pasar": 5.21,
    "abrir": 11.97,
    "ampliar": 25.4,
    "scroll": 8.85,
    "salto": 10.63,
    "zoom": 44.16,
    "gigante": 24987.46
   },
   "p90": {
    "pasar": 26.62,
    "abrir": 72.73,
    "ampliar": 143.4
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7168,
    "abrir": 0.5697,
    "ampliar": 0.5226,
    "scroll": 0.538,
    "salto": 0.982,
    "zoom": 0.6921,
    "gigante": 0.0
   },
   "abrir": 18.79,
   "zoom1000": 10.04,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfjs": {
   "inter": 0.2063,
   "ms": {
    "pasar": 24.14,
    "abrir": 164.38,
    "ampliar": 135.72,
    "scroll": 10.46,
    "salto": 75.73,
    "zoom": 94.84,
    "gigante": 111689.12
   },
   "p90": {
    "pasar": 78.61,
    "abrir": 245.35,
    "ampliar": 254.32
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     1,
     60
    ]
   },
   "notas": {
    "pasar": 0.3851,
    "abrir": 0.0237,
    "ampliar": 0.0753,
    "scroll": 0.486,
    "salto": 0.4047,
    "zoom": 0.4741,
    "gigante": 0.0
   },
   "abrir": 53.8,
   "zoom1000": 75.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfkit": {
   "inter": 0.5951,
   "ms": {
    "pasar": 3.98,
    "abrir": 47.15,
    "ampliar": 15.14,
    "scroll": 6.1,
    "salto": 9.47,
    "zoom": 21.87,
    "gigante": 9232.63
   },
   "p90": {
    "pasar": 20.24,
    "abrir": 95.3,
    "ampliar": 118.1
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7823,
    "abrir": 0.3453,
    "ampliar": 0.5851,
    "scroll": 0.6536,
    "salto": 1.0,
    "zoom": 0.8925,
    "gigante": 0.1241
   },
   "abrir": 45.91,
   "zoom1000": 8.84,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "poppler": {
   "inter": 0.4226,
   "ms": {
    "pasar": 15.76,
    "abrir": 20.53,
    "ampliar": 63.26,
    "scroll": 13.85,
    "salto": 24.08,
    "zoom": 131.72,
    "gigante": 25120.57
   },
   "p90": {
    "pasar": 45.69,
    "abrir": 60.97,
    "ampliar": 269.11
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.5386,
    "abrir": 0.5313,
    "ampliar": 0.2403,
    "scroll": 0.3988,
    "salto": 0.7416,
    "zoom": 0.3804,
    "gigante": 0.0
   },
   "abrir": 4.4,
   "zoom1000": 23.66,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "ghostscript": {
   "inter": 0.2981,
   "ms": {
    "pasar": 27.0,
    "abrir": 38.0,
    "ampliar": 128.0,
    "scroll": 11.0,
    "salto": 18.0,
    "zoom": 121.0,
    "gigante": null
   },
   "p90": {
    "pasar": 65.0,
    "abrir": 110.0,
    "ampliar": 429.0
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.4039,
    "abrir": 0.2791,
    "ampliar": 0.0838,
    "scroll": 0.4704,
    "salto": 0.8272,
    "zoom": 0.4046,
    "gigante": 0.0
   },
   "abrir": 4.0,
   "zoom1000": 18.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "cuelgue"
   },
   "dibujo": {}
  },
  "xpdf": {
   "inter": 0.3556,
   "ms": {
    "pasar": 22.65,
    "abrir": 26.48,
    "ampliar": 84.39,
    "scroll": 29.94,
    "salto": 29.72,
    "zoom": 175.67,
    "gigante": null
   },
   "p90": {
    "pasar": 55.53,
    "abrir": 75.05,
    "ampliar": 192.6
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.4674,
    "abrir": 0.4533,
    "ampliar": 0.2174,
    "scroll": 0.1593,
    "salto": 0.6797,
    "zoom": 0.2983,
    "gigante": 0.0
   },
   "abrir": 65.21,
   "zoom1000": 29.52,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "puntillista": {
   "inter": 0.7186,
   "ms": {
    "pasar": 7.58,
    "abrir": 8.88,
    "ampliar": 41.07,
    "scroll": 1.18,
    "salto": 5.16,
    "zoom": 7.2,
    "gigante": 217.03
   },
   "p90": {
    "pasar": 20.7,
    "abrir": 31.38,
    "ampliar": 140.87
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.7824,
    "abrir": 0.7418,
    "ampliar": 0.3501,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.44,
   "zoom1000": 5.16,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "laminapdf": {
   "inter": 0.9061,
   "ms": {
    "pasar": 2.11,
    "abrir": 5.63,
    "ampliar": 11.22,
    "scroll": 1.67,
    "salto": 4.08,
    "zoom": 11.88,
    "gigante": 974.75
   },
   "p90": {
    "pasar": 5.84,
    "abrir": 21.63,
    "ampliar": 29.05
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9811,
    "abrir": 0.8745,
    "ampliar": 0.8442,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6988
   },
   "abrir": 65.86,
   "zoom1000": 4.08,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kret-pdf-engine": {
   "inter": 0.5169,
   "ms": {
    "pasar": 7.06,
    "abrir": 9.37,
    "ampliar": 28.18,
    "scroll": 2.39,
    "salto": 5.58,
    "zoom": 31.79,
    "gigante": 321.1
   },
   "p90": {
    "pasar": 28.08,
    "abrir": 28.16,
    "ampliar": 91.6
   },
   "malas": {
    "pasar": [
     45,
     575
    ],
    "abrir": [
     9,
     57
    ],
    "ampliar": [
     6,
     60
    ]
   },
   "notas": {
    "pasar": 0.4558,
    "abrir": 0.3762,
    "ampliar": 0.3073,
    "scroll": 0.9447,
    "salto": 1.0,
    "zoom": 0.7858,
    "gigante": 0.9826
   },
   "abrir": 0.67,
   "zoom1000": 5.58,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "boquitapdf": {
   "inter": 0.4777,
   "ms": {
    "pasar": 22.43,
    "abrir": 16.18,
    "ampliar": 46.9,
    "scroll": 2.07,
    "salto": 3.69,
    "zoom": 11.87,
    "gigante": 1223.25
   },
   "p90": {
    "pasar": 144.94,
    "abrir": 81.65,
    "ampliar": 566.95
   },
   "malas": {
    "pasar": [
     28,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.2978,
    "abrir": 0.4774,
    "ampliar": 0.228,
    "scroll": 0.9893,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.6407
   },
   "abrir": 0.53,
   "zoom1000": 3.69,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "kriptapdf": {
   "inter": 0.719,
   "ms": {
    "pasar": 7.49,
    "abrir": 8.67,
    "ampliar": 40.76,
    "scroll": 1.26,
    "salto": 5.34,
    "zoom": 6.99,
    "gigante": 219.03
   },
   "p90": {
    "pasar": 20.82,
    "abrir": 32.95,
    "ampliar": 143.58
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.7833,
    "abrir": 0.7427,
    "ampliar": 0.3499,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.58,
   "zoom1000": 5.06,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "quijote": {
   "inter": 0.6179,
   "ms": {
    "pasar": 4.34,
    "abrir": 10.89,
    "ampliar": 25.01,
    "scroll": 8.12,
    "salto": 9.86,
    "zoom": 45.01,
    "gigante": 17397.07
   },
   "p90": {
    "pasar": 22.19,
    "abrir": 54.18,
    "ampliar": 131.34
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7597,
    "abrir": 0.6273,
    "ampliar": 0.5217,
    "scroll": 0.5647,
    "salto": 1.0,
    "zoom": 0.6866,
    "gigante": 0.0
   },
   "abrir": 0.6,
   "zoom1000": 9.86,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sioyek": {
   "inter": 0.6029,
   "ms": {
    "pasar": 5.87,
    "abrir": 13.94,
    "ampliar": 24.25,
    "scroll": 8.67,
    "salto": 10.3,
    "zoom": 46.38,
    "gigante": 18680.53
   },
   "p90": {
    "pasar": 25.82,
    "abrir": 61.06,
    "ampliar": 143.65
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7261,
    "abrir": 0.5908,
    "ampliar": 0.5412,
    "scroll": 0.5443,
    "salto": 0.9913,
    "zoom": 0.6781,
    "gigante": 0.0
   },
   "abrir": 2.11,
   "zoom1000": 10.3,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "churro": {
   "inter": 0.6333,
   "ms": {
    "pasar": 4.12,
    "abrir": 45.29,
    "ampliar": 20.89,
    "scroll": 1.42,
    "salto": 4.51,
    "zoom": 8.89,
    "gigante": 617.93
   },
   "p90": {
    "pasar": 29.08,
    "abrir": 99.96,
    "ampliar": 54.82
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     2,
     57
    ],
    "ampliar": [
     1,
     60
    ]
   },
   "notas": {
    "pasar": 0.7132,
    "abrir": 0.2961,
    "ampliar": 0.5699,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8153
   },
   "abrir": 35.19,
   "zoom1000": 4.13,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "anacleto": {
   "inter": 0.6392,
   "ms": {
    "pasar": 4.17,
    "abrir": 9.18,
    "ampliar": 13.64,
    "scroll": 2.77,
    "salto": 7.51,
    "zoom": 12.48,
    "gigante": 1537.56
   },
   "p90": {
    "pasar": 22.1,
    "abrir": 60.77,
    "ampliar": 101.57
   },
   "malas": {
    "pasar": [
     11,
     575
    ],
    "abrir": [
     3,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.6768,
    "abrir": 0.5328,
    "ampliar": 0.4769,
    "scroll": 0.8988,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.5823
   },
   "abrir": 2.18,
   "zoom1000": 7.42,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfinitivo": {
   "inter": 0.5176,
   "ms": {
    "pasar": 5.94,
    "abrir": 4.96,
    "ampliar": 15.49,
    "scroll": 1.9,
    "salto": 2.65,
    "zoom": 10.79,
    "gigante": 2771.6
   },
   "p90": {
    "pasar": 50.72,
    "abrir": 56.97,
    "ampliar": 119.39
   },
   "malas": {
    "pasar": [
     14,
     575
    ],
    "abrir": [
     8,
     57
    ],
    "ampliar": [
     8,
     60
    ]
   },
   "notas": {
    "pasar": 0.4981,
    "abrir": 0.3783,
    "ampliar": 0.3361,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.4317
   },
   "abrir": 0.67,
   "zoom1000": 2.65,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "darkline": {
   "inter": 0.9629,
   "ms": {
    "pasar": 2.34,
    "abrir": 5.37,
    "ampliar": 6.23,
    "scroll": 1.01,
    "salto": 1.93,
    "zoom": 4.97,
    "gigante": 318.77
   },
   "p90": {
    "pasar": 8.06,
    "abrir": 16.78,
    "ampliar": 17.46
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9606,
    "abrir": 0.9361,
    "ampliar": 0.9588,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9845
   },
   "abrir": 1.87,
   "zoom1000": 1.93,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "onlyoffice": {
   "inter": 0.438,
   "ms": {
    "pasar": 11.92,
    "abrir": 48.87,
    "ampliar": 49.51,
    "scroll": 5.45,
    "salto": 7.46,
    "zoom": 37.68,
    "gigante": 21970.67
   },
   "p90": {
    "pasar": 47.11,
    "abrir": 113.48,
    "ampliar": 199.41
   },
   "malas": {
    "pasar": [
     3,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.5571,
    "abrir": 0.28,
    "ampliar": 0.3084,
    "scroll": 0.6886,
    "salto": 1.0,
    "zoom": 0.7373,
    "gigante": 0.0
   },
   "abrir": 87.31,
   "zoom1000": 7.46,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 40 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "galgo": {
   "inter": 0.1921,
   "ms": {
    "pasar": 0.8,
    "abrir": 1.92,
    "ampliar": null,
    "scroll": 2.53,
    "salto": 2.71,
    "zoom": 8.06,
    "gigante": null
   },
   "p90": {
    "pasar": 1.56,
    "abrir": 43.34,
    "ampliar": null
   },
   "malas": {
    "pasar": [
     560,
     575
    ],
    "abrir": [
     54,
     57
    ],
    "ampliar": [
     60,
     60
    ]
   },
   "notas": {
    "pasar": 0.013,
    "abrir": 0.0237,
    "ampliar": 0.0,
    "scroll": 0.927,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.63,
   "zoom1000": 2.71,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "centollo": {
   "inter": 0.9526,
   "ms": {
    "pasar": 3.12,
    "abrir": 4.85,
    "ampliar": 10.14,
    "scroll": 2.13,
    "salto": 3.34,
    "zoom": 9.71,
    "gigante": 389.74
   },
   "p90": {
    "pasar": 8.07,
    "abrir": 13.31,
    "ampliar": 29.68
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9477,
    "abrir": 0.9686,
    "ampliar": 0.9157,
    "scroll": 0.9804,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9331
   },
   "abrir": 10.25,
   "zoom1000": 3.34,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tinta": {
   "inter": 0.5222,
   "ms": {
    "pasar": 5.69,
    "abrir": 18.81,
    "ampliar": 32.08,
    "scroll": 12.63,
    "salto": 26.46,
    "zoom": 96.55,
    "gigante": 19021.55
   },
   "p90": {
    "pasar": 27.4,
    "abrir": 71.4,
    "ampliar": 148.14
   },
   "malas": {
    "pasar": [
     1,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7085,
    "abrir": 0.5024,
    "ampliar": 0.4752,
    "scroll": 0.4275,
    "salto": 0.7139,
    "zoom": 0.469,
    "gigante": 0.0
   },
   "abrir": 1.61,
   "zoom1000": 26.02,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "teseo": {
   "inter": 0.9051,
   "ms": {
    "pasar": 3.41,
    "abrir": 5.08,
    "ampliar": 9.14,
    "scroll": 2.43,
    "salto": 3.01,
    "zoom": 8.24,
    "gigante": 12834.99
   },
   "p90": {
    "pasar": 6.68,
    "abrir": 12.71,
    "ampliar": 24.57
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9906,
    "abrir": 0.976,
    "ampliar": 0.9089,
    "scroll": 0.9395,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0398
   },
   "abrir": 8.22,
   "zoom1000": 3.01,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "gopdf": {
   "inter": 0.9978,
   "ms": {
    "pasar": 1.95,
    "abrir": 3.75,
    "ampliar": 6.2,
    "scroll": 1.68,
    "salto": 2.28,
    "zoom": 8.37,
    "gigante": 267.46
   },
   "p90": {
    "pasar": 4.95,
    "abrir": 10.43,
    "ampliar": 24.22
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9972,
    "abrir": 0.9979,
    "ampliar": 0.9961,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 1.32,
   "zoom1000": 2.13,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "reader-core": {
   "inter": 0.7026,
   "ms": {
    "pasar": 4.05,
    "abrir": 9.3,
    "ampliar": 21.89,
    "scroll": 2.29,
    "salto": 7.45,
    "zoom": 12.07,
    "gigante": 1761.57
   },
   "p90": {
    "pasar": 12.78,
    "abrir": 54.34,
    "ampliar": 61.52
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.8416,
    "abrir": 0.5538,
    "ampliar": 0.5386,
    "scroll": 0.9579,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.5475
   },
   "abrir": 15.55,
   "zoom1000": 7.45,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cotapdf": {
   "inter": 0.5402,
   "ms": {
    "pasar": 4.25,
    "abrir": 5.88,
    "ampliar": 15.58,
    "scroll": 1.78,
    "salto": 2.41,
    "zoom": 12.76,
    "gigante": 297.49
   },
   "p90": {
    "pasar": 13.47,
    "abrir": 38.28,
    "ampliar": 56.82
   },
   "malas": {
    "pasar": [
     40,
     575
    ],
    "abrir": [
     5,
     57
    ],
    "ampliar": [
     4,
     60
    ]
   },
   "notas": {
    "pasar": 0.5251,
    "abrir": 0.4444,
    "ampliar": 0.4411,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 4.93,
   "zoom1000": 2.41,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 40 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "parrocha": {
   "inter": 0.5046,
   "ms": {
    "pasar": 18.68,
    "abrir": 13.21,
    "ampliar": 42.26,
    "scroll": 2.17,
    "salto": 3.55,
    "zoom": 17.96,
    "gigante": 741.32
   },
   "p90": {
    "pasar": 76.41,
    "abrir": 131.99,
    "ampliar": 619.92
   },
   "malas": {
    "pasar": [
     2,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     1,
     60
    ]
   },
   "notas": {
    "pasar": 0.4374,
    "abrir": 0.4399,
    "ampliar": 0.2179,
    "scroll": 0.9747,
    "salto": 1.0,
    "zoom": 0.9486,
    "gigante": 0.7688
   },
   "abrir": 0.52,
   "zoom1000": 3.46,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "goodhartpdf": {
   "inter": 0.3141,
   "ms": {
    "pasar": 28.59,
    "abrir": 46.92,
    "ampliar": 62.7,
    "scroll": 1.43,
    "salto": 1.81,
    "zoom": 5.29,
    "gigante": null
   },
   "p90": {
    "pasar": 127.66,
    "abrir": 256.16,
    "ampliar": 247.61
   },
   "malas": {
    "pasar": [
     190,
     575
    ],
    "abrir": [
     18,
     57
    ],
    "ampliar": [
     28,
     60
    ]
   },
   "notas": {
    "pasar": 0.1999,
    "abrir": 0.1737,
    "ampliar": 0.133,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 0.55,
   "zoom1000": 1.76,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "zigzagpdf": {
   "inter": 0.9805,
   "ms": {
    "pasar": 2.0,
    "abrir": 4.73,
    "ampliar": 6.97,
    "scroll": 2.65,
    "salto": 2.9,
    "zoom": 9.2,
    "gigante": 279.33
   },
   "p90": {
    "pasar": 7.04,
    "abrir": 11.07,
    "ampliar": 27.15
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9766,
    "abrir": 0.9856,
    "ampliar": 0.9816,
    "scroll": 0.9126,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 1.02,
   "zoom1000": 2.9,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "legio": {
   "inter": 0.6659,
   "ms": {
    "pasar": 6.15,
    "abrir": 12.09,
    "ampliar": 22.88,
    "scroll": 1.73,
    "salto": 3.6,
    "zoom": 8.38,
    "gigante": 24882.24
   },
   "p90": {
    "pasar": 21.91,
    "abrir": 57.2,
    "ampliar": 133.13
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.7557,
    "abrir": 0.6167,
    "ampliar": 0.5411,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 1.35,
   "zoom1000": 3.04,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "solstice": {
   "inter": 0.9205,
   "ms": {
    "pasar": 1.79,
    "abrir": 5.17,
    "ampliar": 10.57,
    "scroll": 1.16,
    "salto": 4.38,
    "zoom": 8.27,
    "gigante": 546.48
   },
   "p90": {
    "pasar": 9.38,
    "abrir": 13.56,
    "ampliar": 33.37
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9156,
    "abrir": 0.9634,
    "ampliar": 0.8415,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8467
   },
   "abrir": 1.52,
   "zoom1000": 4.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "corchete": {
   "inter": 0.195,
   "ms": {
    "pasar": 46.61,
    "abrir": 38.7,
    "ampliar": null,
    "scroll": 13.58,
    "salto": 17.01,
    "zoom": null,
    "gigante": 57078.6
   },
   "p90": {
    "pasar": 374.08,
    "abrir": 128.67,
    "ampliar": null
   },
   "malas": {
    "pasar": [
     8,
     575
    ],
    "abrir": [
     3,
     57
    ],
    "ampliar": [
     60,
     60
    ]
   },
   "notas": {
    "pasar": 0.2018,
    "abrir": 0.2662,
    "ampliar": 0.0,
    "scroll": 0.4049,
    "salto": 0.8438,
    "zoom": 0.0,
    "gigante": 0.0
   },
   "abrir": 4.64,
   "zoom1000": 16.71,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "thorpedf": {
   "inter": 0.0715,
   "ms": {
    "pasar": 0.06,
    "abrir": null,
    "ampliar": 1245.26,
    "scroll": 24.57,
    "salto": 26.63,
    "zoom": 262.98,
    "gigante": 772.67
   },
   "p90": {
    "pasar": 0.21,
    "abrir": null,
    "ampliar": 2560.56
   },
   "malas": {
    "pasar": [
     567,
     575
    ],
    "abrir": [
     57,
     57
    ],
    "ampliar": [
     57,
     60
    ]
   },
   "notas": {
    "pasar": 0.007,
    "abrir": 0.0,
    "ampliar": 0.0,
    "scroll": 0.2207,
    "salto": 0.712,
    "zoom": 0.1832,
    "gigante": 0.0
   },
   "abrir": 1.37,
   "zoom1000": 26.63,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La manzana más grande no sale con sus guiones en su sitio (bien en 0 de 40 tramos): no hace caso del patrón de guiones o deforma los lados"
    }
   }
  },
  "azahar": {
   "inter": 0.483,
   "ms": {
    "pasar": 11.97,
    "abrir": 13.85,
    "ampliar": 49.62,
    "scroll": 4.92,
    "salto": 5.92,
    "zoom": 21.14,
    "gigante": 3556.02
   },
   "p90": {
    "pasar": 45.41,
    "abrir": 73.16,
    "ampliar": 194.23
   },
   "malas": {
    "pasar": [
     15,
     575
    ],
    "abrir": [
     3,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.5115,
    "abrir": 0.4237,
    "ampliar": 0.2493,
    "scroll": 0.7203,
    "salto": 1.0,
    "zoom": 0.9021,
    "gigante": 0.3679
   },
   "abrir": 7.48,
   "zoom1000": 5.92,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "bloodpdf": {
   "inter": 0.1321,
   "ms": {
    "pasar": 26.99,
    "abrir": 48.42,
    "ampliar": 282.68,
    "scroll": 17.72,
    "salto": 19.51,
    "zoom": 232.6,
    "gigante": 3346.7
   },
   "p90": {
    "pasar": 552.05,
    "abrir": 689.21,
    "ampliar": 5196.02
   },
   "malas": {
    "pasar": [
     354,
     575
    ],
    "abrir": [
     37,
     57
    ],
    "ampliar": [
     39,
     60
    ]
   },
   "notas": {
    "pasar": 0.0932,
    "abrir": 0.0808,
    "ampliar": 0.0183,
    "scroll": 0.3223,
    "salto": 0.8035,
    "zoom": 0.2182,
    "gigante": 0.0
   },
   "abrir": 1.45,
   "zoom1000": 19.51,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La letra diminuta del cuadro testigo de texto sale demasiado clara o no sale (densidad de tinta 0.00 de la correcta): no dibuja el texto pequeño"
    }
   }
  },
  "cobolpdf": {
   "inter": 0.4103,
   "ms": {
    "pasar": 15.54,
    "abrir": 19.85,
    "ampliar": 34.33,
    "scroll": 2.96,
    "salto": 5.26,
    "zoom": 15.6,
    "gigante": 7254.26
   },
   "p90": {
    "pasar": 173.77,
    "abrir": 327.38,
    "ampliar": 389.94
   },
   "malas": {
    "pasar": [
     1,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     1,
     60
    ]
   },
   "notas": {
    "pasar": 0.3071,
    "abrir": 0.3329,
    "ampliar": 0.2382,
    "scroll": 0.8782,
    "salto": 1.0,
    "zoom": 0.9888,
    "gigante": 0.1857
   },
   "abrir": 13.57,
   "zoom1000": 5.13,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "colibri": {
   "inter": 0.9472,
   "ms": {
    "pasar": 2.12,
    "abrir": 5.17,
    "ampliar": 8.63,
    "scroll": 2.65,
    "salto": 3.83,
    "zoom": 6.81,
    "gigante": 695.27
   },
   "p90": {
    "pasar": 7.33,
    "abrir": 12.48,
    "ampliar": 19.2
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9545,
    "abrir": 0.9755,
    "ampliar": 0.9343,
    "scroll": 0.9126,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.7851
   },
   "abrir": 2.05,
   "zoom1000": 3.73,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "cove": {
   "inter": 0.984,
   "ms": {
    "pasar": 1.45,
    "abrir": 3.6,
    "ampliar": 4.32,
    "scroll": 2.47,
    "salto": 3.0,
    "zoom": 7.96,
    "gigante": 407.58
   },
   "p90": {
    "pasar": 5.02,
    "abrir": 11.95,
    "ampliar": 20.27
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9972,
    "abrir": 0.9927,
    "ampliar": 0.9822,
    "scroll": 0.9344,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9217
   },
   "abrir": 13.23,
   "zoom1000": 3.0,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "emipdf": {
   "inter": 0.9971,
   "ms": {
    "pasar": 1.18,
    "abrir": 2.48,
    "ampliar": 4.62,
    "scroll": 1.62,
    "salto": 1.62,
    "zoom": 3.39,
    "gigante": 355.48
   },
   "p90": {
    "pasar": 3.76,
    "abrir": 7.24,
    "ampliar": 14.23
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9992,
    "abrir": 1.0,
    "ampliar": 1.0,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9566
   },
   "abrir": 0.68,
   "zoom1000": 1.57,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "fiuuboom": {
   "inter": 0.9779,
   "ms": {
    "pasar": 1.88,
    "abrir": 3.46,
    "ampliar": 7.09,
    "scroll": 1.5,
    "salto": 2.32,
    "zoom": 6.71,
    "gigante": 323.76
   },
   "p90": {
    "pasar": 6.32,
    "abrir": 10.55,
    "ampliar": 33.07
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9863,
    "abrir": 0.9884,
    "ampliar": 0.9419,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9805
   },
   "abrir": 1.33,
   "zoom1000": 2.32,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "graimitopdf": {
   "inter": 0.9972,
   "ms": {
    "pasar": 2.1,
    "abrir": 3.85,
    "ampliar": 5.63,
    "scroll": 1.76,
    "salto": 2.62,
    "zoom": 5.56,
    "gigante": 347.94
   },
   "p90": {
    "pasar": 5.58,
    "abrir": 7.26,
    "ampliar": 17.83
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9983,
    "abrir": 1.0,
    "ampliar": 1.0,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9621
   },
   "abrir": 0.98,
   "zoom1000": 2.56,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "h1st0ry": {
   "inter": 0.9945,
   "ms": {
    "pasar": 1.72,
    "abrir": 3.35,
    "ampliar": 6.26,
    "scroll": 2.27,
    "salto": 2.54,
    "zoom": 5.07,
    "gigante": 316.25
   },
   "p90": {
    "pasar": 5.28,
    "abrir": 9.84,
    "ampliar": 18.31
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.994,
    "abrir": 1.0,
    "ampliar": 0.9971,
    "scroll": 0.9607,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9865
   },
   "abrir": 0.73,
   "zoom1000": 2.54,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "lectorjavaphpero": {
   "inter": 0.1292,
   "ms": {
    "pasar": 28.65,
    "abrir": 261.64,
    "ampliar": 407.31,
    "scroll": 11.51,
    "salto": 180.16,
    "zoom": 303.3,
    "gigante": 21161.29
   },
   "p90": {
    "pasar": 108.33,
    "abrir": 377.17,
    "ampliar": 765.17
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.3146,
    "abrir": 0.0078,
    "ampliar": 0.0072,
    "scroll": 0.4563,
    "salto": 0.1499,
    "zoom": 0.1426,
    "gigante": 0.0
   },
   "abrir": 70.75,
   "zoom1000": 102.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "lince": {
   "inter": 0.9773,
   "ms": {
    "pasar": 1.69,
    "abrir": 4.03,
    "ampliar": 7.84,
    "scroll": 1.25,
    "salto": 2.41,
    "zoom": 6.61,
    "gigante": 549.39
   },
   "p90": {
    "pasar": 6.12,
    "abrir": 11.3,
    "ampliar": 22.17
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9849,
    "abrir": 0.9929,
    "ampliar": 0.97,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.8453
   },
   "abrir": 1.75,
   "zoom1000": 2.41,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "nova": {
   "inter": 0.9985,
   "ms": {
    "pasar": 1.61,
    "abrir": 3.28,
    "ampliar": 6.01,
    "scroll": 1.36,
    "salto": 2.58,
    "zoom": 4.68,
    "gigante": 277.2
   },
   "p90": {
    "pasar": 4.3,
    "abrir": 11.08,
    "ampliar": 13.42
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 1.0,
    "abrir": 0.9938,
    "ampliar": 1.0,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 1.0,
   "zoom1000": 2.49,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "orwinkpdf": {
   "inter": 0.2909,
   "ms": {
    "pasar": 43.8,
    "abrir": 20.36,
    "ampliar": 155.6,
    "scroll": 6.63,
    "salto": 7.56,
    "zoom": 96.68,
    "gigante": 7915.07
   },
   "p90": {
    "pasar": 543.2,
    "abrir": 190.17,
    "ampliar": 2348.75
   },
   "malas": {
    "pasar": [
     52,
     575
    ],
    "abrir": [
     9,
     57
    ],
    "ampliar": [
     6,
     60
    ]
   },
   "notas": {
    "pasar": 0.239,
    "abrir": 0.2716,
    "ampliar": 0.0881,
    "scroll": 0.6277,
    "salto": 1.0,
    "zoom": 0.4686,
    "gigante": 0.1634
   },
   "abrir": 1.92,
   "zoom1000": 7.56,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "pdfcer": {
   "inter": 0.4501,
   "ms": {
    "pasar": 8.66,
    "abrir": 12.8,
    "ampliar": 38.61,
    "scroll": 8.04,
    "salto": 8.38,
    "zoom": 35.22,
    "gigante": 19719.44
   },
   "p90": {
    "pasar": 58.58,
    "abrir": 90.77,
    "ampliar": 343.5
   },
   "malas": {
    "pasar": [
     2,
     575
    ],
    "abrir": [
     1,
     57
    ],
    "ampliar": [
     2,
     60
    ]
   },
   "notas": {
    "pasar": 0.5036,
    "abrir": 0.4903,
    "ampliar": 0.2254,
    "scroll": 0.5678,
    "salto": 1.0,
    "zoom": 0.7566,
    "gigante": 0.0
   },
   "abrir": 11.21,
   "zoom1000": 8.38,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {
    "gigante": {
     "motivo": "La letra diminuta del cuadro testigo de texto sale demasiado clara o no sale (densidad de tinta 0.34 de la correcta): no dibuja el texto pequeño"
    }
   }
  },
  "pelicanopdf": {
   "inter": 0.9993,
   "ms": {
    "pasar": 1.83,
    "abrir": 3.44,
    "ampliar": 6.33,
    "scroll": 1.23,
    "salto": 2.34,
    "zoom": 5.76,
    "gigante": 261.41
   },
   "p90": {
    "pasar": 4.99,
    "abrir": 10.28,
    "ampliar": 15.37
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9985,
    "abrir": 1.0,
    "ampliar": 0.9986,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 1.0
   },
   "abrir": 0.64,
   "zoom1000": 2.27,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sangria": {
   "inter": 0.785,
   "ms": {
    "pasar": 3.41,
    "abrir": 4.69,
    "ampliar": 8.81,
    "scroll": 1.28,
    "salto": 2.23,
    "zoom": 6.21,
    "gigante": 15730.44
   },
   "p90": {
    "pasar": 16.77,
    "abrir": 15.62,
    "ampliar": 44.03
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     1,
     60
    ]
   },
   "notas": {
    "pasar": 0.795,
    "abrir": 0.9345,
    "ampliar": 0.6605,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.0
   },
   "abrir": 1.32,
   "zoom1000": 2.12,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "sanguina": {
   "inter": 0.9856,
   "ms": {
    "pasar": 1.7,
    "abrir": 3.27,
    "ampliar": 5.68,
    "scroll": 1.46,
    "salto": 1.65,
    "zoom": 4.19,
    "gigante": 681.5
   },
   "p90": {
    "pasar": 4.91,
    "abrir": 8.9,
    "ampliar": 13.03
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9976,
    "abrir": 1.0,
    "ampliar": 0.9973,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.7903
   },
   "abrir": 39.36,
   "zoom1000": 1.65,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tartesopdf": {
   "inter": 0.2029,
   "ms": {
    "pasar": 39.08,
    "abrir": 73.65,
    "ampliar": 145.33,
    "scroll": 20.78,
    "salto": 37.64,
    "zoom": 93.57,
    "gigante": 15026.52
   },
   "p90": {
    "pasar": 159.12,
    "abrir": 194.33,
    "ampliar": 585.27
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     1,
     60
    ]
   },
   "notas": {
    "pasar": 0.2357,
    "abrir": 0.1788,
    "ampliar": 0.057,
    "scroll": 0.2728,
    "salto": 0.6103,
    "zoom": 0.4779,
    "gigante": 0.0
   },
   "abrir": 15.89,
   "zoom1000": 37.64,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  },
  "tizona": {
   "inter": 0.9951,
   "ms": {
    "pasar": 2.23,
    "abrir": 3.95,
    "ampliar": 6.17,
    "scroll": 1.93,
    "salto": 3.14,
    "zoom": 6.29,
    "gigante": 338.38
   },
   "p90": {
    "pasar": 6.07,
    "abrir": 12.1,
    "ampliar": 19.56
   },
   "malas": {
    "pasar": [
     0,
     575
    ],
    "abrir": [
     0,
     57
    ],
    "ampliar": [
     0,
     60
    ]
   },
   "notas": {
    "pasar": 0.9975,
    "abrir": 0.993,
    "ampliar": 0.9977,
    "scroll": 1.0,
    "salto": 1.0,
    "zoom": 1.0,
    "gigante": 0.9692
   },
   "abrir": 0.79,
   "zoom1000": 2.99,
   "estados": {
    "scroll": "ok",
    "zoom": "ok",
    "gigante": "ok"
   },
   "dibujo": {}
  }
 }
};
