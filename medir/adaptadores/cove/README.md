# Cove

El adaptador usa el motor de [Cove](https://github.com/AOE-234/cove/tree/pdf-arena-2026-12-27).
Cargo obtiene de la misma etiqueta el lector y las dos bibliotecas que conectan Rust con
[MuPDF 1.27.2 modificado](https://github.com/AOE-234/cove/blob/pdf-arena-2026-12-27/vendor/PATCHES.md).
Requiere macOS, las herramientas de Xcode con libclang y Rust 1.99 o posterior.

`Cargo.lock` fija la revisión del motor y las versiones de las bibliotecas. La
compilación usa `--locked` para respetarlas.

Desde la raíz de la arena, después de compilar con `python3 medir/arena.py compilar`:

```sh
lectores/bin/cove documento.pdf 1000 dibujo 1 2
```

El fichero debe permanecer sin cambios hasta que termine el proceso. Se abre una vez
y se dibuja cada página en bandas en sRGB. El adaptador emite una línea JSON por
paso y escribe `dibujo_p1.ppm` y `dibujo_p2.ppm` fuera del tiempo de dibujo.
La versión de la primera línea identifica al adaptador. La etiqueta en Cargo.toml
identifica al motor. No se abre la interfaz de Cove.

El adaptador usa la [licencia MIT](../../../LICENSE) de la arena.
El motor y el ejecutable enlazado están sujetos a la AGPL v3. Las bibliotecas de terceros
conservan sus licencias.
