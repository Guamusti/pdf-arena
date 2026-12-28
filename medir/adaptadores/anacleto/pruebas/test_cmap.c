// Pruebas unitarias del parser de CMaps PDF.

#include "cmap.h"

#include <stdio.h>
#include <string.h>

static int fallos;

static void comprueba(int cond, const char *que) {
    if (!cond) {
        fprintf(stderr, "FALLO: %s\n", que);
        fallos++;
    }
}

static CMap *parse_str(const char *s) {
    return cmap_parse((const uint8_t *)s, strlen(s));
}

static void prueba_type0_cmap(void) {
    static const char *src =
        "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n"
        "/CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> def\n"
        "/CMapName /Arena-Caja def\n/CMapType 1 def\n"
        "2 begincodespacerange\n<00> <7F>\n<8000> <FFFF>\nendcodespacerange\n"
        "1 begincidrange\n<8123> <8123> 1\nendcidrange\n"
        "1 begincidchar\n<41> 42\nendcidchar\n"
        "endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n";
    CMap *cm = parse_str(src);
    comprueba(cm != NULL, "type0_cmap parse");
    if (!cm) return;
    comprueba(cmap_wmode(cm) == 0, "type0_cmap wmode 0");

    uint32_t cid = 999;
    size_t cons = 0;
    const uint8_t s1[] = {0x81, 0x23};
    comprueba(cmap_decodificar(cm, s1, sizeof s1, &cid, &cons) == 1, "<8123> mapea");
    comprueba(cid == 1 && cons == 2, "<8123> -> CID 1 (2 bytes)");

    const uint8_t s2[] = {0x41, 0x81, 0x23};
    comprueba(cmap_decodificar(cm, s2, sizeof s2, &cid, &cons) == 1, "<41> mapea");
    comprueba(cid == 42 && cons == 1, "<41> -> CID 42 (1 byte)");

    const uint8_t s3[] = {0x81, 0x24};
    comprueba(cmap_decodificar(cm, s3, sizeof s3, &cid, &cons) == 0, "<8124> no mapea");
    comprueba(cons == 2, "<8124> consume 2 bytes");

    const uint8_t s4[] = {0x81};
    comprueba(cmap_decodificar(cm, s4, sizeof s4, &cid, &cons) == 0, "<81> truncado");
    comprueba(cons == 1, "<81> truncado consume 1 byte");

    cmap_libre(cm);
}

static void prueba_espacios_mixtos_y_bytes(void) {
    // Rango byte a byte: <8140> <9FFC> no debe casar con <8120>.
    static const char *src =
        "begincmap\n"
        "3 begincodespacerange\n<00> <7F>\n<8140> <9FFC>\n<E00000> <E000FF>\n"
        "endcodespacerange\n"
        "1 begincidrange\n<E00010> <E00015> 100\nendcidrange\n"
        "1 begincodespacerange\n<F0000000> <F00000FF>\nendcodespacerange\n"
        "1 begincidchar\n<F000000A> 500\nendcidchar\n"
        "1 begincidrange\n<8140> <8145> 10\nendcidrange\n"
        "endcmap\n";
    CMap *cm = parse_str(src);
    comprueba(cm != NULL, "mixto 1/2/3/4 parse");
    if (!cm) return;

    uint32_t cid = 0;
    size_t cons = 0;
    const uint8_t bad[] = {0x81, 0x20};
    comprueba(cmap_decodificar(cm, bad, sizeof bad, &cid, &cons) == 0 && cons == 1,
              "byte 1 fuera de rango no casa");
    const uint8_t ok2[] = {0x81, 0x42};
    comprueba(cmap_decodificar(cm, ok2, sizeof ok2, &cid, &cons) == 1 && cid == 12 && cons == 2,
              "2 bytes <8142> -> CID 12");
    const uint8_t ok3[] = {0xE0, 0x00, 0x13};
    comprueba(cmap_decodificar(cm, ok3, sizeof ok3, &cid, &cons) == 1 && cid == 103 && cons == 3,
              "3 bytes <E00013> -> CID 103");
    const uint8_t ok4[] = {0xF0, 0x00, 0x00, 0x0A};
    comprueba(cmap_decodificar(cm, ok4, sizeof ok4, &cid, &cons) == 1 && cid == 500 && cons == 4,
              "4 bytes <F000000A> -> CID 500");
    cmap_libre(cm);
}

static void prueba_identity_v(void) {
    CMap *cm = cmap_identidad(1);
    comprueba(cm != NULL && cmap_wmode(cm) == 1, "cmap_identidad(1)");
    uint32_t cid = 0;
    size_t cons = 0;
    const uint8_t s[] = {0x00, 0x01, 0x02};
    comprueba(cmap_decodificar(cm, s, sizeof s, &cid, &cons) == 1 && cid == 1 && cons == 2,
              "identity_v 2 bytes");
    comprueba(cmap_decodificar(cm, s + 2, 1, &cid, &cons) == 0 && cons == 1,
              "identity_v 1 byte sobrante");
    cmap_libre(cm);

    CMap *cm2 = parse_str("/Identity-V");
    comprueba(cm2 != NULL && cmap_wmode(cm2) == 1, "parse /Identity-V");
    cmap_libre(cm2);

    CMap *cm3 = parse_str("Identity-H");
    comprueba(cm3 != NULL && cmap_wmode(cm3) == 0, "parse Identity-H");
    cmap_libre(cm3);

    CMap *cm4 = parse_str("begincmap\n/WMode 1 def\nendcmap\n");
    comprueba(cm4 != NULL && cmap_wmode(cm4) == 1, "WMode 1 en flujo");
    cmap_libre(cm4);
}

static void prueba_tounicode_largo(void) {
    static const char *src =
        "/CIDInit /ProcSet findresource begin 12 dict begin begincmap "
        "/CMapName /X def /CMapType 2 def\n"
        "1 begincodespacerange <0000> <FFFF> endcodespacerange\n"
        "2 beginbfrange\n"
        "<FFFFFFFFFFFFFFFFFFFFFFFF> <FFFFFFFFFFFFFFFFFFFFFFFF> <0041>\n"
        "<0000> <FFFFFFFFFFFFFFFFFFFFFFFF> <0041>\n"
        "endbfrange\n"
        "1 beginbfchar <0042> <0043> endbfchar\n"
        "endcmap end end";
    CMap *cm = parse_str(src);
    comprueba(cm != NULL, "tounicode_largo no cuelga");
    if (!cm) return;
    uint32_t u[4] = {0};
    comprueba(cmap_unicode(cm, 0x0041, u, 4) == 0, "entradas largas descartadas");
    comprueba(cmap_unicode(cm, 0x0042, u, 4) == 1 && u[0] == 0x0043,
              "entrada válida tras largas funciona");
    cmap_libre(cm);
}

static void prueba_tounicode_rango(void) {
    static const char *src =
        "begincmap\n"
        "1 begincodespacerange <0000> <FFFF> endcodespacerange\n"
        "2 beginbfrange\n"
        "<00000000> <FFFFFFFF> <0041>\n"
        "<0000> <FFFFFFFF> <0041>\n"
        "endbfrange\n"
        "endcmap\n";
    CMap *cm = parse_str(src);
    comprueba(cm != NULL, "tounicode_rango instantáneo");
    if (!cm) return;
    uint32_t u[4] = {0};
    comprueba(cmap_unicode(cm, 0x00000000u, u, 4) == 1 && u[0] == 0x0041u, "rango inicio");
    comprueba(cmap_unicode(cm, 0x00000001u, u, 4) == 1 && u[0] == 0x0042u, "rango +1");
    comprueba(cmap_unicode(cm, 0x00FFFFFFu, u, 4) == 0, "rango fuera de Unicode");
    comprueba(cmap_unicode(cm, 0xFFFFFFFFu, u, 4) == 0, "rango extremo seguro");
    cmap_libre(cm);
}

static void prueba_bf_array_y_subrogados(void) {
    static const char *src =
        "begincmap\n"
        "% comentario con <0000> y beginbfrange\n"
        "1 begincodespacerange <0000> <FFFF> endcodespacerange\n"
        "2 beginbfchar\n"
        "<0001> <00660069>\n"
        "<0002> <D835DC00>\n"
        "endbfchar\n"
        "2 beginbfrange\n"
        "<0010> <0012> [<0041> <0066006C> <D83DDE00>]\n"
        "<0020> <0021> <D835DC01>\n"
        "endbfrange\n"
        "endcmap\n";
    CMap *cm = parse_str(src);
    comprueba(cm != NULL, "bf array y subrogados parse");
    if (!cm) return;
    uint32_t u[4] = {0};
    comprueba(cmap_unicode(cm, 0x0001, u, 4) == 2 && u[0] == 'f' && u[1] == 'i', "ligadura fi");
    comprueba(cmap_unicode(cm, 0x0001, u, 1) == 1 && u[0] == 'f', "max_uni 1");
    comprueba(cmap_unicode(cm, 0x0002, u, 4) == 1 && u[0] == 0x1D400u, "subrogado U+1D400");
    comprueba(cmap_unicode(cm, 0x0010, u, 4) == 1 && u[0] == 'A', "array elem 0");
    comprueba(cmap_unicode(cm, 0x0011, u, 4) == 2 && u[0] == 'f' && u[1] == 'l', "array elem 1");
    comprueba(cmap_unicode(cm, 0x0012, u, 4) == 1 && u[0] == 0x1F600u, "array elem 2 subrogado");
    comprueba(cmap_unicode(cm, 0x0021, u, 4) == 1 && u[0] == 0x1D402u, "bfrange subrogado +1");
    cmap_libre(cm);
}

static void prueba_borde(void) {
    comprueba(cmap_parse(NULL, 0) == NULL, "NULL");
    comprueba(parse_str("basura sin cmap") == NULL, "basura");
    comprueba(cmap_wmode(NULL) == 0, "wmode NULL");
    uint32_t cid = 123, u[2];
    size_t cons = 99;
    comprueba(cmap_decodificar(NULL, (const uint8_t *)"A", 1, &cid, &cons) == 0 && cons == 0,
              "decodificar NULL");
    comprueba(cmap_unicode(NULL, 1, u, 2) == 0, "unicode NULL");
    CMap *cm = cmap_identidad(0);
    comprueba(cmap_decodificar(cm, (const uint8_t *)"", 0, &cid, &cons) == 0 && cons == 0,
              "decodificar n=0");
    cmap_libre(cm);
}

static void prueba_predef_cjk_y_1byte(void) {
    // 1. Flujo OneByteIdentityH (issue10519_reduced): 1-byte <00> <FF> -> CID = byte.
    static const char *src_1b =
        "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n"
        "/CMapName /OneByteIdentityH def\n/WMode 0 def\n"
        "1 begincodespacerange\n<00> <FF>\nendcodespacerange\n"
        "1 begincidrange\n<00> <FF> 0\nendcidrange\nendcmap\n";
    CMap *cm = parse_str(src_1b);
    comprueba(cm != NULL && cmap_wmode(cm) == 0, "OneByteIdentityH flujo parse");
    if (cm) {
        uint32_t cid = 999;
        size_t cons = 0;
        const uint8_t s[] = {0x01, 0x02, 0xFF};
        comprueba(cmap_decodificar(cm, s, sizeof s, &cid, &cons) == 1 && cid == 1 && cons == 1,
                  "OneByteIdentityH flujo <01>");
        comprueba(cmap_decodificar(cm, s + 2, 1, &cid, &cons) == 1 && cid == 255 && cons == 1,
                  "OneByteIdentityH flujo <FF>");
        cmap_libre(cm);
    }

    // 2. UniJIS-UTF16-H/V: 2 bytes BMP y par subrogado de 4 bytes.
    cm = parse_str("UniJIS-UTF16-V");
    comprueba(cm != NULL && cmap_wmode(cm) == 1, "UniJIS-UTF16-V wmode 1");
    if (cm) {
        uint32_t cid = 0;
        size_t cons = 0;
        const uint8_t bmp[] = {0x30, 0x42};
        const uint8_t sur[] = {0xD8, 0x3D, 0xDE, 0x00};
        comprueba(cmap_decodificar(cm, bmp, sizeof bmp, &cid, &cons) == 1 &&
                      cid == 0x3042u && cons == 2,
                  "UniJIS-UTF16-V BMP");
        comprueba(cmap_decodificar(cm, sur, sizeof sur, &cid, &cons) == 1 &&
                      cid == 0x1F600u && cons == 4,
                  "UniJIS-UTF16-V par subrogado");
        cmap_libre(cm);
    }

    // 3. UniKS-UCS2-H / UniGB-UCS2-H / UniCNS-UCS2-H: 2 bytes BE.
    cm = parse_str("/UniKS-UCS2-H");
    comprueba(cm != NULL && cmap_wmode(cm) == 0, "UniKS-UCS2-H parse");
    if (cm) {
        uint32_t cid = 0;
        size_t cons = 0;
        const uint8_t kr[] = {0xAC, 0x00};
        comprueba(cmap_decodificar(cm, kr, sizeof kr, &cid, &cons) == 1 &&
                      cid == 0xAC00u && cons == 2,
                  "UniKS-UCS2-H Hangul");
        cmap_libre(cm);
    }

    // 4. EUC-H: mezcla 1 byte ASCII y 2 bytes EUC-JP.
    cm = parse_str("EUC-H");
    comprueba(cm != NULL && cmap_wmode(cm) == 0, "EUC-H parse");
    if (cm) {
        uint32_t cid = 0;
        size_t cons = 0;
        const uint8_t mix[] = {'A', 0xA4, 0xA2, 0x8E, 0xB1};
        comprueba(cmap_decodificar(cm, mix, sizeof mix, &cid, &cons) == 1 &&
                      cid == 'A' && cons == 1,
                  "EUC-H ASCII 1 byte");
        comprueba(cmap_decodificar(cm, mix + 1, sizeof mix - 1, &cid, &cons) == 1 &&
                      cid == 0xA4A2u && cons == 2,
                  "EUC-H kanji/kana 2 bytes");
        comprueba(cmap_decodificar(cm, mix + 3, sizeof mix - 3, &cid, &cons) == 1 &&
                      cid == 0x8EB1u && cons == 2,
                  "EUC-H katakana 0x8E 2 bytes");
        cmap_libre(cm);
    }

    // 5. 90ms-RKSJ-H (Shift-JIS): 1 byte ASCII, 1 byte halfwidth katakana, 2 bytes SJIS.
    cm = parse_str("90ms-RKSJ-H");
    comprueba(cm != NULL && cmap_wmode(cm) == 0, "90ms-RKSJ-H parse");
    if (cm) {
        uint32_t cid = 0;
        size_t cons = 0;
        const uint8_t sj[] = {'Z', 0xB1, 0x82, 0xA0};
        comprueba(cmap_decodificar(cm, sj, sizeof sj, &cid, &cons) == 1 &&
                      cid == 'Z' && cons == 1,
                  "90ms-RKSJ-H ASCII 1 byte");
        comprueba(cmap_decodificar(cm, sj + 1, sizeof sj - 1, &cid, &cons) == 1 &&
                      cid == 0xB1u && cons == 1,
                  "90ms-RKSJ-H halfwidth katakana 1 byte");
        comprueba(cmap_decodificar(cm, sj + 2, sizeof sj - 2, &cid, &cons) == 1 &&
                      cid == 0x82A0u && cons == 2,
                  "90ms-RKSJ-H 2 bytes");
        cmap_libre(cm);
    }

    // 6. KSC-EUC-H, GB-EUC-H, B5pc-H, ETen-B5-H y usecmap.
    const char *nombres[] = {"KSC-EUC-H", "GB-EUC-H", "B5pc-H", "ETen-B5-H", "UniGB-UTF16-H",
                             "UniCNS-UTF16-H"};
    for (size_t i = 0; i < sizeof nombres / sizeof nombres[0]; i++) {
        cm = parse_str(nombres[i]);
        comprueba(cm != NULL, "predef CJK reconocido");
        cmap_libre(cm);
    }
    cm = parse_str("begincmap\n/OneByteIdentityH usecmap\nendcmap\n");
    comprueba(cm != NULL, "usecmap OneByteIdentityH");
    if (cm) {
        uint32_t cid = 0;
        size_t cons = 0;
        const uint8_t b[] = {0x42};
        comprueba(cmap_decodificar(cm, b, 1, &cid, &cons) == 1 && cid == 0x42u && cons == 1,
                  "usecmap OneByteIdentityH decodifica");
        cmap_libre(cm);
    }
}

int main(void) {
    prueba_type0_cmap();
    prueba_espacios_mixtos_y_bytes();
    prueba_identity_v();
    prueba_tounicode_largo();
    prueba_tounicode_rango();
    prueba_bf_array_y_subrogados();
    prueba_borde();
    prueba_predef_cjk_y_1byte();
    if (fallos) {
        fprintf(stderr, "%d fallo(s)\n", fallos);
        return 1;
    }
    printf("todo bien\n");
    return 0;
}
