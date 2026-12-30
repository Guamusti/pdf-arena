// Adaptador de Poppler (el motor de Evince, Okular, pdftoppm...), vía poppler-cpp. Protocolo: ver comun.h.
// Se compila con `medir/arena.py compilar` usando pkg-config poppler-cpp y fontconfig.
#include <cstdlib>
#include <memory>
#include <string>
#include <poppler-document.h>
#include <poppler-page.h>
#include <poppler-page-renderer.h>
#include <poppler-image.h>
#include <poppler-version.h>
#include <fontconfig/fontconfig.h>
#include "comun.h"

// Las fuentes que el PDF no trae, Poppler las pide a fontconfig, que en un Mac las encuentra en ficheros .ttc, con varias dentro.
// Poppler 24.04 dibuja siempre la primera, así que se quedaba sin negritas ni cursivas (visto el 30-12-2026). Sin los .ttc de letras
// latinas usa las equivalentes que van sueltas (Arial Bold.ttf...). Los demás se quedan: no tienen quien los sustituya.
static void fuentes_sueltas() {
    static const char *TTC[] = {"Helvetica", "HelveticaNeue", "Times", "Courier", "Palatino", "Avenir*", "Optima", "Menlo", "LucidaGrande",
        "Supplemental/AmericanTypewriter", "Supplemental/Athelas", "Supplemental/Baskerville", "Supplemental/Bodoni*", "Supplemental/Chalk*",
        "Supplemental/Charter", "Supplemental/Cochin", "Supplemental/Copperplate", "Supplemental/Didot", "Supplemental/Futura",
        "Supplemental/Galvji", "Supplemental/GillSans", "Supplemental/Hoefler*", "Supplemental/Iowan*", "Supplemental/Marion",
        "Supplemental/PTSans", "Supplemental/PTSerif", "Supplemental/Rockwell", "Supplemental/Seravek", "Supplemental/SnellRoundhand",
        "Supplemental/SuperClarendon"};
    std::string x = "<?xml version=\"1.0\"?><fontconfig><selectfont><rejectfont>";
    for (const char *f : TTC) x += std::string("<glob>/System/Library/Fonts/") + f + ".ttc</glob>";
    x += "</rejectfont></selectfont></fontconfig>";
    FcConfig *c = FcInitLoadConfig();
    if (c && FcConfigParseAndLoadFromMemory(c, reinterpret_cast<const FcChar8 *>(x.c_str()), FcTrue) && FcConfigBuildFonts(c))
        FcConfigSetCurrent(c);
}

int main(int argc, char **argv) {
    if (argc < 5) {
        fprintf(stderr, "uso: %s FICHERO LADO_PX PREFIJO PAGINA [PAGINA...]\n", argv[0]);
        return 2;
    }
    const char *fichero = argv[1], *prefijo = argv[3];
    int lado = atoi(argv[2]);
    evento_motor("Poppler", poppler::version_string().c_str());

    double t = ahora();
    fuentes_sueltas();
    std::unique_ptr<poppler::document> doc(poppler::document::load_from_file(fichero));
    if (!doc) { evento_error("abrir", 0, "no se pudo abrir el documento"); return 1; }
    int n = doc->pages();
    evento_abrir(ahora() - t, n);

    poppler::page_renderer rend;
    rend.set_render_hints(poppler::page_renderer::antialiasing | poppler::page_renderer::text_antialiasing);
    rend.set_image_format(poppler::image::format_rgb24);

    int fallos = 0;
    for (int i = 4; i < argc; i++) {
        int p = atoi(argv[i]);
        if (p < 1 || p > n) { evento_error("pagina", p, "la página no existe"); fallos++; continue; }
        t = ahora();
        std::unique_ptr<poppler::page> pag(doc->create_page(p - 1));
        if (!pag) { evento_error("pagina", p, "no se pudo cargar la página"); fallos++; continue; }
        poppler::rectf r = pag->page_rect(poppler::crop_box);
        double w = r.width(), h = r.height();
        poppler::page::orientation_enum o = pag->orientation();
        if (o == poppler::page::landscape || o == poppler::page::seascape) std::swap(w, h);
        double dpi = 72.0 * lado / (w > h ? w : h);
        poppler::image img = rend.render_page(pag.get(), dpi, dpi);
        if (!img.is_valid()) { evento_error("pagina", p, "render_page no devuelve imagen"); fallos++; continue; }
        evento_pagina(p, ahora() - t, w, h, img.width(), img.height());
        char ruta[4096];
        ruta_ppm(ruta, sizeof ruta, prefijo, p);
        img.save(ruta, "pnm");
    }
    return fallos ? 1 : 0;
}
