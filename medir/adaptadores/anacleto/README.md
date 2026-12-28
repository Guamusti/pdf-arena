# Anacleto

**El mejor mejor lector de PDFs.** Si `vibe-pdf` era el mejor peor lector, este es el otro extremo.

Anacleto es un lector de PDF escrito desde cero en C11: analizador, intérprete y rasterizador
propios, sin MuPDF, PDFium ni PDFKit. **Sin GPU. Solo C.** Su único objetivo es la arena: abrir
los nueve monstruos, dibujarlos bien y ser el más rápido en cada prueba.

## Módulos

| Fichero | Qué resuelve |
|---|---|
| `src/pdf.c` | mmap, xref clásica y en stream, object streams, filtros (incl. CCITT G3/G4), predictores y cifrado |
| `src/cifrado.c` | cifrado estándar PDF (RC4 y AES-128/256, V1–V5 / R2–R6) |
| `src/arbol.c` | árbol de páginas iterativo con herencia, para 1 M de niveles |
| `src/contenido.c` | tokenizador e intérprete del contenido sobre un dispositivo abstracto |
| `src/dispositivo.c` | la vtable de dibujo: rasterizado, caché alfa de glifos, sombreados, patrones, imágenes, grupos |
| `src/raster.c` | caminos, rellenos y trazos con cobertura analítica y NEON |
| `src/sombra.c` | sombreados tipo 1–7 (incluidas mallas/parches con `/Function`) |
| `src/patron.c` | patrones de mosaico anidados, media recursiva y caché |
| `src/imagen.c` | imágenes en streaming, reducción por cajas |
| `src/inflar.c` | DEFLATE propio con decodificación paralela de un único stream |
| `src/jit.c` | compilador de funciones tipo 4 a ARM64 y x86-64 |
| `src/fuente.c` | TrueType, CFF (incl. `Encoding` nativo y `/gNNNN`), Type 1, CID, colecciones TTC, fuentes estándar, respaldo CJK y glifos |
| `src/cmap.c` | parser de CMap (1–4 bytes), `OneByteIdentityH`, CMaps CJK predefinidos y modo vertical `WMode` |
| `src/jbig2.c` | decodificador JBIG2 (ITU-T T.88) autónomo |
| `src/jpx.c` | decodificador JPEG 2000 (ISO/IEC 15444-1) autónomo |
| `src/trans.c` | grupos de transparencia, modos de fusión y máscaras suaves |
| `src/color.c` | espacios de color y conversión a RGB |
| `src/jpeg.c` | imágenes DCTDecode |
| `src/ppm.c` | escritura y lectura de PPM |
| `src/hilos.c` | pool de hilos, atómicos y franjas |
| `src/perfil.c` | contadores por fase con coste cero apagados |

## Compilar y usar

Desde la raíz del repositorio:

```sh
python3 medir/arena.py compilar
lectores/bin/anacleto out/singularidad_babel.pdf 1000 out/babel 2
```

El protocolo del adaptador es el de `medir/adaptadores/comun.h`.

## Pruebas

- Unitarias de los módulos: `sh medir/adaptadores/anacleto/pruebas/ejecutar.sh`
- Dibujo contra MuPDF en variantes pequeñas de los monstruos: `python3 medir/test_anacleto.py --generar`
  (en CI; genera los PDFs, no en local)

## Novedades en 0.6.0

- **Contenido (`contenido.c`)**: soporte de modo invisible `3 Tr` en fuentes Type 3 con avance por `/Widths` o lectura directa de `d0`/`d1`; supresión de operadores de color tras `d1` (ISO 32000-1 §9.6.5.3); sustitución de `/DefaultGray`, `/DefaultRGB` y `/DefaultCMYK` desde `/Resources /ColorSpace`; detección exacta de `EI` en imágenes inline sin comprimir (sin recortar bytes `0x00` válidos ni exigir espacio previo a `EI`); caché de CMaps en el intérprete para avances Type 0 de 1 byte y CJK; hasta 32 componentes en espacios de color y funciones tipo 4.
- **Fuentes y CMaps (`fuente.c`, `cmap.c`)**: soporte de nombres `/g<dígitos>`, `/gid<dígitos>` y `/CID+<dígitos>` en `fuente_glifo_nombre`; lectura de `Encoding` del Top DICT CFF (Standard, Expert, formatos 0 y 1 con suplementarios) como respaldo cuando `/Differences` está vacío; parada limpia de `endchar` dentro de subrutinas Type 1/Type 2; CMaps CJK predefinidos (`UniJIS`/`UniKS`/`UniGB`/`UniCNS` UCS2/UTF16 con pares sustitutos, `EUC`, `RKSJ`, `GBK`, `Big5`) y `usecmap`.
- **Imágenes (`puente_imagen.c`)**: soporte de máscaras suaves de 1 bit (`/SMask` y `/Mask` gris con `/ColorSpace` sin `/ImageMask true`) preservando la polaridad `0=transparente, 1=opaco`.

## Límites conocidos

- Los perfiles ICC no se interpretan: se usa su `/Alternate` o el espacio que sugiere `/N`.
- Las mallas de parches tipo 4, 6 y 7 parten del soporte de los triángulos tipo 5.
- No hay firmas digitales.
- El texto de las fuentes estándar 14 se dibuja con una fuente del sistema o, si no hay, con cajas de tinta media.

## Créditos

Lo que no es original y su licencia: ver [CREDITOS.md](CREDITOS.md).

## Fardón

Esto es lo que dice [vgb95](https://github.com/vgb95) de Anacleto. Consulta la [tabla de resultados](https://pdf-arena.com/) para ver qué pasa realmente con el Winnie the Pooh y su lector.

> Un lector para domarlos a todos: desde la República Popular Xina hasta el fin del mundo.
> Sin GPU. Sin MuPDF. Sin PDFium. Solo C. Y aun así, por delante.
> Doce de doce, cada celda por delante del mejor. Get mogged, midwits.
