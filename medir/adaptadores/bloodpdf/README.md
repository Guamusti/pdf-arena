# BloodPDF

Lector de PDF escrito en **Blood 0.0.19** (MIT), sin MuPDF ni PDFium. El analizador parte de
[`pkg/pdf`](https://github.com/anomalyco/blood) de Anomaly (MIT), con cifrado RC4/AES-128 y límites
añadidos; el intérprete de contenido, el rasterizador por bandas, los sombreados, las fuentes
incrustadas y la transparencia son propios. Desde la 0.3.0 no tiene dependencias: el JPEG también es propio. Los
decodificadores de JPEG 2000 y JBIG2 están portados de pdf.js (Apache-2.0), y el de CCITT y los parches Coons y
tensor, de Anacleto (MIT); lo detalla su `TERCEROS.md`.

El binario `bloodpdf` habla directamente el protocolo de la arena (`bloodpdf fichero.pdf LADO PREFIJO
PAGINA [PAGINA...]`) y escribe PPM `P6`, reales o enteros, según corresponda.

## Compilación

No hay copia del motor en este repositorio. `CMakeLists.txt` descarga
[`ikurotime/blood-pdf`](https://github.com/ikurotime/blood-pdf) en el commit fijado
`9d3a08c93944e149a41fbf1019f8d4eb0635f2c2` y lo compila con Blood 0.0.19:

```sh
cmake -S medir/adaptadores/bloodpdf -B lectores/bloodpdf -DCMAKE_BUILD_TYPE=Release \
      -DCMAKE_RUNTIME_OUTPUT_DIRECTORY=lectores/bin
cmake --build lectores/bloodpdf --parallel
```

Si no hay un `blood` 0.0.19 válido en el `PATH`, CMake descarga el binario oficial de
[`anomalyco/blood` v0.0.19](https://github.com/anomalyco/blood/releases/tag/v0.0.19) con su SHA-256
fijado (macOS arm64 y Linux x86-64/arm64; en otra plataforma hay que pasar `-DBLOOD=/ruta/a/blood`).
`blood pkg fetch` se sigue ejecutando, pero ya no baja nada: `package.lock` no tiene dependencias. También se
puede compilar una copia local con `-DBLOODPDF_FUENTE=/ruta/a/blood-pdf`.

## Qué dibuja

- Compresión Flate, LZW, RunLength, ASCIIHex, ASCII85, CCITT G3/G4, JBIG2, JPEG y JPEG 2000.
- Color Gray, RGB, CMYK, Lab, Indexed, Separation y DeviceN.
- Sombreados tipos 1 a 7, patrones de teselado, guiones, recortes, transparencia, modos de fusión ISO
  32000 y máscaras suaves.
- Texto con TrueType, CFF/Type1, Type0/CID, Type3 y CMaps embebidos. Las fuentes sin incrustar se
  dibujan con las del sistema, que solo se leen si la página las usa; para las asiáticas que nombran un
  CMap predefinido lee, si están instalados, los de Adobe que traen `poppler-data` o Ghostscript.
- Cifrado RC4 y AES-128, capas opcionales, anotaciones, `CropBox`.
- Imágenes Flate enormes en streaming y reducidas por filas, sin materializar los gigabytes
  descomprimidos.

Las rutas rápidas (sombreados PostScript, Enigma, agujas, recortes encadenados, predictor PNG,
árboles de páginas compactos, mosaicos) comprueban sus condiciones y vuelven al camino general si no
se cumplen. El dibujo se reparte entre los núcleos de la máquina con `std.tasks`.

## Licencia

MIT. `pdfsrc/` deriva de `pkg/pdf`, © 2026 Anomaly, también MIT; las piezas de pdf.js son Apache-2.0 y las de
Anacleto, MIT.
