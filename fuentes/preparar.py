#!/usr/bin/env python3
"""Prepara fuentes/letras.npz, lo que necesita letras.py: de cada fuente Noto, los contornos de unas cuantas letras (con sus curvas, tal
como están en la fuente) y unas palabras ya compuestas (qué glifo va en cada sitio), para que el generador no tenga que saber árabe ni
devanagari. Se ejecuta una vez, al añadir letras o palabras; el generador no lo usa.

Hace falta fontTools (4.66), hb-shape (HarfBuzz 10) y las fuentes, sin hinting, de notofonts.github.io y noto-cjk:

  python3 fuentes/preparar.py CARPETA_CON_LAS_FUENTES [ligaduras | unicode]

Con `ligaduras` hace fuentes/ligaduras.npz, que lleva también Fira Code 6.2 (github.com/tonsky/FiraCode). Con `unicode`, fuentes/unicode.npz: las
escrituras raras (notofonts.github.io), y los emojis de Noto Emoji y Noto Color Emoji (github.com/google/fonts, ofl/).

Las fuentes son de The Noto Project Authors y de Adobe, con la licencia SIL Open Font License 1.1 (fuentes/OFL.txt).
"""
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont

AQUI = os.path.dirname(os.path.abspath(__file__))
ASCII = "".join(map(chr, range(33, 127)))

# Palabras de cada alfabeto. En los que no necesitan composición, la semilla puede además barajar letras sueltas (SUELTAS).
PALABRAS = {
    "latin": "murciélago Jalapeño vergüenza CAMIÓN Zürich façade Ångström smørrebrød crème brûlée NIÑO piñata straße œuvre Curaçao "
             "jäger São Übung Æther fjord quick BROWN fox Lazy DOG vexing WALTZ jumps büro coração oficina afluente DIFÍCIL sfinge",
    "latin2": "żółw Příliš žluťoučký kůň Łódź gęślą jaźń őrült ŰRHAJÓ İstanbul ığdır Šachmatai ķēniņš Þór ðeig čeština řeřicha ŽIVOT "
              "ţară şarpe Ğüzel ħobż ģimene ųžuolas ŁĄKA ŹRÓDŁO đakovo ĐURĐEVAC ŝaŭmo ĉeĥa ŋuni ẽhẽ țânțar știință",
    "vietnam": "nghiêng tiếng Việt đường phố Nguyễn thuở trưởng ĐƯỜNG quyển sách những bữa tối ngẫu nhiên khuỷu PHỞ bằng lặng ruộng "
               "ẩm ướt giữ gìn chỗ ngồi kỹ thuật Huế Đà Nẵng tuổi trẻ uyển chuyển xoẵn",
    "cirilico": "съешь ещё этих мягких булок ЖЁЛТЫЙ щука Объём фильм Юбилей ЭХО Їжак ґанок Єдність ЩАСТЯ Љубљана њива ћевапи Џеп ђак "
                "ўзбек Қазақ әже өмір ұлттық НҮКТЕ һәм цапля чашка БЫЛЬ въезд хлеб дождь МОСКВА Київ София",
    "griego": "ξεσκεπάζω τὴν ψυχοφθόρα ΒΔΕΛΥΓΜΊΑ Ελλάδα φως ΘΆΛΑΣΣΑ ουρανός γλώσσα ΐ ϋπνος Ξάνθη ἄνθρωπος ᾠδή ὕδωρ εὐχή Ἀθῆναι ζεύγος "
              "μήλο ΧΡΌΝΟΣ ψάρι ἐν ἀρχῇ ἦν ὁ λόγος κύκλος ΩΡΑΊΟΣ ρίζα",
    "hebreo": "שלום עולם ספר ילד עץ בית מים כלב חתול שמש ירח דג סמך גפן קוף צפרדע טוב אבטיח ךתף זמן נהר פרח לחם רחוב הטלפון ףסוף",
    "niqqud": "שָׁלוֹם בְּרֵאשִׁית אֱלֹהִים תּוֹרָה יִשְׂרָאֵל כֶּלֶב סֵפֶר מֶלֶךְ שַׁבָּת גְּדוֹלָה חֲנֻכָּה פֶּסַח צִפּוֹר עֵינַיִם רוּחַ מַיִם שׁוּק",
    "arabe": "السلام عليكم كتاب مدرسة قلم شمس قمر بيت لا إله الأرض ظبي ضوء غزال خبز ثعلب ذهب جمل صديق طائرة حليب محمد الحمد لله "
             "يستخدمون فلفل ١٢٣٤٥ مُحَمَّدٌ كِتَابٌ لغة عربية سؤال شيء",
    "urdu": "پاکستان ٹوپی چھوٹا ڈھول ژالہ گھر کھڑکی بچہ لڑکی ہندوستان نستعلیق محبت شکریہ خوبصورت پھول بہت پیچھے سمجھے کتابیں ہمیشہ",
    "devanagari": "नमस्ते हिन्दी कृष्ण ज्ञान क्षत्रिय श्री प्रार्थना विद्यार्थी द्वारा रुपया हृदय ट्रक बुद्धि स्त्री कर्म छुट्टी ऋषि गङ्गा दुःख पाँच उन्हें "
                  "राष्ट्र शुक्ल झण्डा घड़ी १२३४ अध्ययन त्र्यंबक",
    "bengali": "নমস্কার বাংলা কৃষ্ণ জ্ঞান ক্ষমা শ্রী প্রার্থনা বিদ্যুৎ স্বাধীন বন্ধু চাঁদ রৌদ্র গ্রীষ্ম ভালোবাসা সূর্য মৃত্যু হৃদয় দুঃখ ঐক্য উত্তর ১২৩৪",
    "tamil": "வணக்கம் தமிழ் நன்றி ஸ்ரீ புத்தகம் மழை கொடி பௌர்ணமி யானை ஐந்து ஞாயிறு கூடு தூய்மை செய்தி பூனை லக்ஷ்மி ஜன்னல் ஹோட்டல் மீன் ஒளி",
    "telugu": "నమస్కారం తెలుగు కృష్ణ జ్ఞానం క్షమ శ్రీ ప్రార్థన విద్యార్థి స్త్రీ పుస్తకం చంద్రుడు సూర్యుడు ఋషి రాష్ట్రం వృక్షం ఐదు అమ్మ ఘనం దుఃఖం మౌనం",
    "cingales": "ආයුබෝවන් සිංහල ක්‍රීඩා ශ්‍රී ලංකා පොත ගෙදර ඥානය සූර්යයා චන්ද්‍රයා මිතුරා කෞතුක ඖෂධ වැඩ දෑත පූසා ෆෝනය ජලය මල් කෝපි",
    "tailandes": "สวัสดี ภาษาไทย น้ำ ผู้ใหญ่ เพื่อน กรุงเทพ ปั๊ม ที่นี่ ฤดูฝน ญี่ปุ่น ฐาน ครั้ง เก้าอี้ ป่า ฟ้า ปีใหม่ โรงเรียน จริง ฉัน ไฟฟ้า ซื้อ ๑๒๓๔ ฏ ฎ",
    "georgiano": "გამარჯობა საქართველო მზე წიგნი ჭადრაკი ყვავილი ჩიტი ძაღლი ხელი ჯამი შვილი ფოთოლი ღვინო ცხენი ზღვა ქალაქი პური ტყე ჟოლო ჰაერი",
    "armenio": "Բարեւ Հայաստան ընկեր ջուր ԳԻՐՔ արեւ ծառ տուն Մայր քաղաք լեռ ձուկ ՇԵՆՔ Ճանապարհ խնձոր ոսկի գիշեր Փողոց Օդ ժամ զանգ թռչուն եւ",
    "etiope": "ሰላም ኢትዮጵያ አማርኛ ውሃ ፀሐይ መጽሐፍ ቤት ልጅ እንጀራ ጨረቃ ዓለም ቡና ንጉሥ ዛፍ ኳስ ጓደኛ ሕይወት ቋንቋ ፍቅር ድመት ፲፪፫ ጤና ሽማግሌ",
    "jemer": "សួស្តី ភាសាខ្មែរ កម្ពុជា ភ្នំពេញ អង្គរវត្ត ទឹក ស្រី បុរស សៀវភៅ ព្រះ ច្បាប់ ញ៉ាំ ប្រាំ ឆ្នាំ ខ្ញុំ ដំរី ក្រុង ស្ត្រី ១២៣ ឱសថ",
    "coreano": "안녕하세요 대한민국 닭볶음 읽기 값싼 뷁 꿈꾸다 빛깔 흙벽 옷걸이 쐐기 훨씬 앉다 핥기 넓다 왔습니다 괜찮아 뜻밖 꽃잎 여덟 삶 갔었던 휘파람 똠방",
    "chino_s": "汉字简体 书籍 龙凤 飞机 图书馆 警察 赢得 鹰击长空 繁荣 藏品 麒麟 饕餮 疆域 灌溉 罐头 魔鬼 囊括 齉 爨 听见 车站 东风 发展 对 门开 永远 国家 鸟岛 齿轮",
    "chino_t": "漢字繁體 書籍 龍鳳 飛機 圖書館 警察 贏得 鷹擊長空 繁榮 藏品 麒麟 饕餮 疆域 灌溉 罐頭 魔鬼 囊括 齉 爨 聽見 車站 東風 發展 對 門開 永遠 國家 鳥島 齒輪",
    "japones": "日本語 漢字仮名 東京都 薔薇 憂鬱 鷹 ひらがな カタカナ ざじずぜぞ パピプペポ きゃっと 「鍵」 コーヒー 寿司。 魑魅魍魎 顰蹙 醤油 警視庁 ありがとう ヴァイオリン ゑびす 轟音 龍 靴 "
               "麺 国鉄 飛行機 響 働く 峠",
}
# Letras que se confunden: la de al lado es el fallo que se busca.
PARECIDAS = {
    "latin": "O0 Il Il1 l1 B8 S5 Z2 uv ce ij ıi ńñ ăâ ąa đd łl ßB øo çc QO GC EF PR VY UV hn mn gq bd pq ;: ., '` {( [( 69 38 ŋn éè áâ öő",
    "cirilico": "ИЙ ШЩ ЪЬ ЬЫ ЄЕ ЗЭ ГҐ їі лп цц нп вв ВБ шщ ин ий жк эз чц Цц ЛП Уў ёе",
    "griego": "ΟΘ νυ ωώ ΑΛ ΑΔ κχ ρφ ΞΣ ίϊ ϊΐ ηή ςσ ζξ ΟΌ αά πτ ΓΤ θδ βϐ",
    "hebreo": "כב דר הח ןו םס תח עצ ךר וז גנ טמ חת שש ןך",
    "arabe": "بت تث نب جح حخ دذ رز سش صض طظ عغ فق كل ىي ةه وؤ اأ إأ پب چج گک ژز",
    "devanagari": "घध भम बव थय डङ पष टठ ढद नत रस इई उऊ खरव",
    "tailandes": "กถ ถภ คด ดต ผฝ พฟ ขช ชซ บป ฎฏ ลส งว นม ฆม ฑท อฮ",
    "etiope": "ሀሁ ሁሂ ለሉ በቡ ቡቢ ተቱ ኸከ ጸፀ ዐዕ መሙ ነኑ ረሪ ሰሱ ሸሰ አኣ",
    "armenio": "ՍՄ ոռ նղ Ււ ՏՑ գզ ցջ ԲՔ հի քթ ՈՌ մն",
    "georgiano": "ვკ პჰ ძმ შმ ცც ღდ უჟ ოთ სხ ბხ",
    "coreano": "가까 까카 는늘 들둘 홍흥 를릉 업엄 감강 간갇 오우 어여 빛빗 빗빚 값갑 뜻뜯 봄붐 읽일 밭밧 왜외 쌍상 닭닥",
    "chino_s": "己已 已巳 未末 土士 日曰 天夭 干千 干于 大太 太犬 人入 拆折 戊戌 戌戍 兔免 晴睛 蓝篮 辨辩 辩辫 风凤 鸟乌 问间 间闻 没设 今令 拔拨 侯候 微徽 贝见 刀力 白自 王玉 玉主",
    "chino_t": "己已 已巳 未末 土士 日曰 天夭 干千 大太 太犬 人入 拆折 戊戌 戌戍 兔免 晴睛 藍籃 辨辯 風鳳 鳥烏 問間 間聞 貝見 綱網 鍾鐘 遣遺 茶荼 籍藉 壺壼",
    "japones": "シツ ソン ンリ クケ ケタ ロ口 ぱば ばは はほ ねれ れわ るろ さち きさ ー一 未末 土士 己已 大犬 人入 千干 牛午 石右 待持 微徴 鳥烏 綱網 刀力 白自 水氷 氷永 ニ二 カ力 夕タ エ工 へヘ パバ ガカ ぬめ いり",
}
SUELTAS = {"latin", "latin2", "vietnam", "cirilico", "griego", "hebreo", "georgiano", "armenio", "etiope", "coreano", "chino_s", "chino_t", "japones"}
EUROPA = ["latin", "latin2", "vietnam", "cirilico", "griego"]
CORTAS = ["latin", "cirilico", "griego"]                 # las que solo se usan para los estilos: sin las palabras de más
# cara: (fichero, alfabetos)
CARAS = {
    "sans": ("NotoSans-Regular.ttf", EUROPA), "sans_b": ("NotoSans-Bold.ttf", EUROPA),
    "sans_i": ("NotoSans-Italic.ttf", CORTAS), "sans_bi": ("NotoSans-BoldItalic.ttf", CORTAS),
    "sans_fina": ("NotoSans-Thin.ttf", CORTAS), "sans_negra": ("NotoSans-Black.ttf", CORTAS),
    "sans_estrecha": ("NotoSans-ExtraCondensed.ttf", CORTAS),
    "serif": ("NotoSerif-Regular.ttf", EUROPA), "serif_b": ("NotoSerif-Bold.ttf", EUROPA),
    "serif_i": ("NotoSerif-Italic.ttf", CORTAS), "serif_bi": ("NotoSerif-BoldItalic.ttf", CORTAS),
    "mono": ("NotoSansMono-Regular.ttf", CORTAS), "mono_b": ("NotoSansMono-Bold.ttf", CORTAS),
}
for _c, _f, _a, _s in (("hebreo", "Hebrew", ["hebreo", "niqqud"], "both"), ("devanagari", "Devanagari", ["devanagari"], "both"),
                       ("bengali", "Bengali", ["bengali"], "sans"), ("tamil", "Tamil", ["tamil"], "sans"), ("telugu", "Telugu", ["telugu"], "sans"),
                       ("cingales", "Sinhala", ["cingales"], "sans"), ("tailandes", "Thai", ["tailandes"], "both"),
                       ("georgiano", "Georgian", ["georgiano"], "both"), ("armenio", "Armenian", ["armenio"], "both"),
                       ("etiope", "Ethiopic", ["etiope"], "sans"), ("jemer", "Khmer", ["jemer"], "sans"), ("arabe", "Arabic", ["arabe"], "sans")):
    for _p, _q in (("", "Regular"), ("_b", "Bold")):
        CARAS[_c + _p] = ("NotoSans%s-%s.ttf" % (_f, _q), _a)
        if _s == "both":
            CARAS[_c + "_serif" + _p] = ("NotoSerif%s-%s.ttf" % (_f, _q), _a)
for _p, _q in (("", "Regular"), ("_b", "Bold")):
    CARAS["naskh" + _p] = ("NotoNaskhArabic-%s.ttf" % _q, ["arabe"])
    CARAS["urdu" + _p] = ("NotoNastaliqUrdu-%s.ttf" % _q, ["urdu"])
    for _c, _f in (("japones", "JP"), ("chino_s", "SC"), ("chino_t", "TC"), ("coreano", "KR")):
        CARAS[_c + _p] = ("NotoSans%s-%s.otf" % (_f, _q), [_c])
        CARAS[_c + "_serif" + _p] = ("NotoSerif%s-%s.otf" % (_f, _q), [_c])


def componer(ruta, textos, *opciones):
    """[[(glifo, dx, dy, avance), ...] de cada texto], de izquierda a derecha, con HarfBuzz."""
    with tempfile.NamedTemporaryFile("w", suffix=".txt", encoding="utf-8") as f:
        f.write("\n".join(textos) + "\n")
        f.flush()
        s = subprocess.run(["hb-shape", ruta, "--text-file", f.name, "--output-format=json", "--no-glyph-names", "--no-clusters", *opciones],
                           check=True, capture_output=True, text=True).stdout
    return [[(g["g"], g.get("dx", 0), g.get("dy", 0), g["ax"]) for g in json.loads(l)] for l in s.splitlines()]


def contornos(glifos, nombre):
    """Los puntos del glifo y su clase: 0 en la curva, 1 control de cuadrática, 2 control de cúbica; +4, el último de su contorno."""
    pen = DecomposingRecordingPen(glifos)
    glifos[nombre].draw(pen)
    pts, cl, ini = [], [], 0
    for op, a in pen.value:
        if op in ("moveTo", "lineTo"):
            if op == "moveTo":
                ini = len(pts)
            pts.append(a[0])
            cl.append(0)
        elif op == "qCurveTo":
            for p in a[:-1]:
                pts.append(p)
                cl.append(1)
            if a[-1] is not None:
                pts.append(a[-1])
                cl.append(0)
        elif op == "curveTo":
            assert len(a) == 3
            pts += a
            cl += [2, 2, 0]
        else:                                  # closePath: el último punto, si repite el primero, sobra
            if len(pts) - ini > 1 and tuple(pts[-1]) == tuple(pts[ini]) and cl[-1] == 0 and cl[-2] != 2:
                pts.pop(), cl.pop()
            cl[-1] += 4
    return [(round(x), round(y)) for x, y in pts], cl


def empaqueta(salida, indice, cara, fichero, f, letras, palabras, extra):
    """Los contornos y los avances de los glifos que se usan, a mil unidades por eme."""
    glifos, orden, k = f.getGlyphSet(), f.getGlyphOrder(), 1000 / f["head"].unitsPerEm
    usados = sorted({0} | set(letras.values()) | {x[0] for v in (*palabras.values(), *extra.values()) for _, g in v for x in g})
    nuevo = {g: i for i, g in enumerate(usados)}
    pts, cl, largo, av = [], [], [], []
    for g in usados:
        p, c = contornos(glifos, orden[g])
        pts += [(round(x * k), round(y * k)) for x, y in p]
        cl += c
        largo.append(len(p))
        av.append(round(f["hmtx"][orden[g]][0] * k))
    re = lambda v: [[p, [[nuevo[g], round(x * k), round(y * k), round(a * k)] for g, x, y, a in gs]] for p, gs in v]
    salida[cara + ":p"] = np.diff(np.array(pts, np.int16).reshape(-1, 2), axis=0, prepend=np.zeros((1, 2), np.int16)).astype(np.int16)
    salida[cara + ":c"], salida[cara + ":n"], salida[cara + ":a"] = np.array(cl, np.uint8), np.array(largo, np.uint16), np.array(av, np.uint16)
    indice[cara] = {"fuente": fichero, "upem": 1000, "sube": round(f["hhea"].ascent * k), "baja": round(f["hhea"].descent * k),
                    "letras": {u: nuevo[g] for u, g in letras.items()}, "palabras": {a: re(v) for a, v in palabras.items()},
                    "extra": {k: re(v) for k, v in extra.items()}}
    print("%-20s %4d glifos %6d puntos %s" % (cara, len(usados), len(pts), list(extra)))


def main():
    origen, salida, indice = sys.argv[1], {}, {}
    for cara, (fichero, alfabetos) in CARAS.items():
        ruta = os.path.join(origen, fichero)
        f = TTFont(ruta)
        cmap, orden = f.getBestCmap(), f.getGlyphOrder()
        num = {n: i for i, n in enumerate(orden)}
        letras, palabras, extra = {}, {}, {}
        sueltos = (ASCII if cara.split("_")[0] in ("sans", "serif", "mono") else "") + "".join(
            "".join(PARECIDAS.get(a, "")) + (PALABRAS[a] if a in SUELTAS else "") for a in alfabetos)
        if cara.startswith(("sans", "serif", "mono")):
            sueltos += "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψωςАБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдежзийклмнопрстуфхцчшщъыьэюяЁёÁÉÍÓÚÑÇØÅÆŒÀÊÎÕÄÖÜáéíóúñçüßøåæœ"
            sueltos += "«»¿¡€£©®°±×÷½¼§¶†‡•…–—“”‘’‹›ªº¹²³µ"
        for u in sorted(set(sueltos) - {" "}):
            if ord(u) in cmap:
                letras[u] = num[cmap[ord(u)]]
            else:
                print("  %s no tiene %s (U+%04X)" % (cara, u, ord(u)))
        for a in alfabetos:
            t = PALABRAS[a].split()
            r = componer(ruta, t, *(["--language=ur"] if a == "urdu" else ["--language=ar"] if a == "arabe" else []))
            for p, g in zip(t, r):
                if any(x[0] == 0 for x in g):
                    print("  %s: falta algo en %s" % (cara, p))
            palabras[a] = [[p, g] for p, g in zip(t, r) if all(x[0] for x in g)]
        if cara.split("_")[0] in ("sans", "serif"):
            for rasgo, t in (("smcp", "Versalitas Titulo Paginas"), ("onum", "1984 2026 35"), ("sups", "123"), ("frac", "1/2 3/4")):
                r = componer(ruta, t.split(), "--features=" + rasgo)
                n = componer(ruta, t.split())
                if r != n:
                    extra[rasgo] = [[p, g] for p, g in zip(t.split(), r)]
        if cara.startswith(("japones", "chino")):       # en vertical, las comillas, el punto y la raya larga son otros glifos
            t = [p for a in alfabetos for p in PALABRAS[a].split()]
            r = componer(ruta, t, "--direction=ttb")
            extra["vertical"] = [[p, g] for p, g in zip(t, r)]
        empaqueta(salida, indice, cara, fichero, f, letras, palabras, extra)
    indice["parecidas"] = {a: v.split() for a, v in PARECIDAS.items()}
    indice["sueltas"] = {a: "".join(sorted(set(PALABRAS[a]) - {" "})) for a in sorted(SUELTAS)}
    salida["indice"] = np.frombuffer(json.dumps(indice, ensure_ascii=False, separators=(",", ":")).encode(), np.uint8)
    np.savez_compressed(os.path.join(AQUI, "letras.npz"), **salida)
    print("letras.npz: %.2f MB" % (os.path.getsize(os.path.join(AQUI, "letras.npz")) / 1e6))


# Las ligaduras (30-12-2026), en su propio fichero: así las letras de antes no cambian de sitio. Cada palabra, compuesta con ellas y sin ellas.
CODIGO = "=> != === !== <= >= -> |> www <==> :: ++ /* */ // && || ?? <!-- --> ~~> := ... <- == >>= <$> f(x)=>y a!=b x->y i++ p&&q"
LIGADAS = {"lig_" + n: (CARAS[n][0], "", "") for n in ("sans", "sans_b", "sans_i", "sans_bi", "sans_negra", "serif", "serif_b", "serif_i", "serif_bi")}
LIGADAS.update({"lig_codigo" + p: ("FiraCode-%s.ttf" % q, CODIGO, "-calt,-liga") for p, q in (("", "Regular"), ("_b", "Bold"))})
LIGADAS.update({"lig_naskh" + p: (CARAS["naskh" + p][0], "لا الله سلام لأن الإسلام لآلئ كلام بلا طلاب الأولاد خلاف ثلاثة", "-liga,-rlig,-ccmp") for p in ("", "_b")})
LIGADAS.update({"lig_" + n: (CARAS[n][0], "մնալ մեծ միս վնաս մխիթար հիմնել ամեն ամիս", "-liga") for n in ("armenio", "armenio_b", "armenio_serif")})


def ligaduras():
    origen, salida, indice = sys.argv[1], {}, {}
    for cara, (fichero, texto, sin) in LIGADAS.items():
        ruta = os.path.join(origen, fichero)
        f = TTFont(ruta)
        num, cmap, letras, palabras = {n: i for i, n in enumerate(f.getGlyphOrder())}, f.getBestCmap(), {}, {}
        if texto:
            t = texto.split()
            for que, op in (("con", ()), ("sin", ("--features=" + sin,))):
                palabras[que] = [[p, g] for p, g in zip(t, componer(ruta, t, *op))]
        else:
            letras = {u: num[cmap[ord(u)]] for u in ASCII + "áéíóúñüçöäßàèêâîôûøåæÉÑÖÜ"}
            for u, t in zip("ﬀﬁﬂﬃﬄ", ("ff", "fi", "fl", "ffi", "ffl")):
                (g,), = componer(ruta, [t])
                letras[u] = g[0]
        empaqueta(salida, indice, cara, fichero, f, letras, palabras, {})
    salida["indice"] = np.frombuffer(json.dumps(indice, ensure_ascii=False, separators=(",", ":")).encode(), np.uint8)
    np.savez_compressed(os.path.join(AQUI, "ligaduras.npz"), **salida)
    print("ligaduras.npz: %.2f MB" % (os.path.getsize(os.path.join(AQUI, "ligaduras.npz")) / 1e6))


# Unicode (30-12-2026): símbolos y escrituras de todos los planos, marcas que se amontonan, controles que no se ven y emojis.
def _de(a, b, paso, n, de=3):
    """Palabras inventadas con letras de ese tramo, de tres en tres, dando saltos."""
    v = [chr(a + (k * paso) % (b - a + 1)) for k in range(n * de)]
    return " ".join("".join(v[k:k + de]) for k in range(0, len(v), de))


def _zalgo(base, arriba, abajo):
    """Cada letra, con varias marcas encima y debajo."""
    return "".join(u + "".join(arriba[(k * 5 + i * 7) % len(arriba)] for i in range(2 + k % 3)) + "".join(abajo[(k * 3 + i * 5) % len(abajo)] for i in range(1 + k % 3))
                   for k, u in enumerate(base))


ARRIBA = "\u0300\u0301\u0302\u0303\u0304\u0306\u0307\u0308\u030a\u030b\u030c\u030d\u0311\u0312\u033d\u0342\u0346\u034a\u0350\u0357\u035b\u0363\u0364\u0365\u0366\u0367"
ABAJO = "\u0316\u0317\u0318\u0319\u031c\u031d\u031e\u031f\u0320\u0323\u0324\u0325\u0329\u032a\u032b\u032c\u032d\u032e\u032f\u0330\u0331\u0332\u0333\u0339\u033a\u033b"
NOTO = "NotoSans%s-Regular.ttf"
UNICODE = {
    # escrituras antiguas, casi todas del plano 1
    "u_jeroglifico": (NOTO % "EgyptianHieroglyphs", "𓀀𓀁𓁐 𓂀𓂋𓃀 𓃒𓃠𓃭 𓄿𓅓𓅱 𓆈𓆓𓆣 𓇋𓇯𓇳 𓈖𓈘𓉐 𓉔𓊖𓊪 𓋴𓋹𓌀 𓍯𓎛𓎡 𓏏𓏛𓐍 𓀭𓁹𓂝 𓂧𓃻𓄣 𓅨𓆑𓇼"),
    "u_cuneiforme": (NOTO % "Cuneiform", "𒀀𒀭 𒀸𒁀 𒁉𒁹 𒂗𒂍 𒃲𒄀 𒄑𒄿 𒅆𒅗 𒆍𒆠 𒆳𒇻 𒈗𒈠 𒈾𒉌 𒊏𒊕 𒋗𒋻 𒌋𒌓 𒌷𒍑 𒐫 𒀱 𒈙 𒄡"),
    "u_lineal": (NOTO % "LinearB", "𐀀𐀁𐀂 𐀃𐀄𐀅 𐀆𐀇𐀈 𐀊𐀋𐀍 𐀏𐀐𐀑 𐀒𐀓𐀔 𐀖𐀗𐀘 𐀙𐀚𐀛 𐀞𐀟𐀠 𐀡𐀢𐀣 𐀤𐀥𐀦 𐂀𐂁𐂂 𐂃𐂄𐂅 𐃠𐃡𐃢"),
    "u_gotico": (NOTO % "Gothic", "𐌰𐍄𐍄𐌰 𐌿𐌽𐍃𐌰𐍂 𐌸𐌿 𐌹𐌽 𐌷𐌹𐌼𐌹𐌽𐌰𐌼 𐍅𐌴𐌹𐌷𐌽𐌰𐌹 𐌽𐌰𐌼𐍉 𐌸𐌴𐌹𐌽 𐌵𐌹𐌼𐌰𐌹 𐍈𐌰𐌽 𐌲𐌿𐌳 𐌱𐍂𐍉𐌸𐌰𐍂 𐌾𐌴𐍂 𐌺𐌰𐌹𐌶𐌰𐍂"),
    "u_fenicio": (NOTO % "Phoenician", _de(0x10900, 0x10915, 5, 14)),
    "u_italico": (NOTO % "OldItalic", _de(0x10300, 0x1031E, 7, 14)),
    "u_deseret": (NOTO % "Deseret", _de(0x10400, 0x1044F, 11, 14, 4)),
    "u_runas": (NOTO % "Runic", "ᚠᚢᚦᚨᚱᚲ ᚷᚹᚺᚾᛁᛃ ᛇᛈᛉᛊ ᛏᛒᛖᛗᛚᛜ ᛟᛞ ᛋᛁᚷ ᚱᚢᚾᚨᛉ ᛗᛖᚾᚾ ᚠᛖᚺᚢ ᛚᚨᚷᚢ ᛞᚨᚷᚨᛉ"),
    "u_ogam": (NOTO % "Ogham", "ᚋᚐᚊᚔ ᚁᚂᚃᚄ ᚅᚆᚇᚈ ᚉᚌᚍᚎ ᚏᚑᚒᚓ ᚕᚖᚗ ᚘᚙᚚ"),
    "u_anatolio": (NOTO % "AnatolianHieroglyphs", _de(0x14400, 0x14640, 37, 14, 2)),
    # vivas
    "u_adlam": (NOTO % "Adlam", "𞤀𞤣𞤤𞤢𞤥 𞤆𞤵𞤤𞤢𞤪 𞤖𞤫𞤱𞤼𞤵 𞤅𞤢𞤲𞤺𞤢 𞤃𞤭𞤴𞤮 𞤔𞤢𞤪𞤢𞤥𞤢 𞤚𞤢𞤲𞤣𞤢 𞤑𞤮𞤪𞤲𞤮𞤤 𞤐𞤣𞤭𞤴𞤢𞤥 𞥑𞥒𞥓"),
    "u_nko": (NOTO % "NKo", "ߒߞߏ ߞߊ߲ߜߍ ߛߏ߯ ߡߊ߲߬ߘߋ߲ ߘߎ߱ ߓߊߡߊ߲ߞߏ߫ ߟߊߡߌߣߊ߬ ߣߌ߫ ߝߘߊ߬ߝߌ߲"),
    "u_mongol": (NOTO % "Mongolian", "ᠮᠣᠩᠭᠣᠯ ᠪᠢᠴᠢᠭ ᠤᠯᠤᠰ ᠨᠢᠭᠡ ᠬᠦᠮᠦᠨ ᠰᠠᠶᠢᠨ ᠡᠮᠡᠭᠡᠯ ᠴᠢᠩᠭᠢᠰ ᠲᠠᠯᠠ ᠮᠣᠷᠢ"),
    "u_tibetano": ("NotoSerifTibetan-Regular.ttf", "བོད་སྐད ༄༅། ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ བཀྲ་ཤིས་བདེ་ལེགས སངས་རྒྱས རྫོགས་ཆེན སྤྱན་རས་གཟིགས བསྒྲུབས ཧཱུྃ ཀྵ རྐྱེན"),
    "u_javanes": (NOTO % "Javanese", "ꦧꦱꦗꦮ ꦲꦏ꧀ꦱꦫ ꦱꦸꦒꦼꦁ ꦫꦮꦸꦃ ꦏꦿꦠꦺꦴꦤ꧀ ꦥꦿꦩ꧀ꦧꦤꦤ꧀ ꦩꦠꦸꦂꦤꦸꦮꦸꦤ꧀ ꦒꦸꦤꦸꦁ"),
    "u_balines": (NOTO % "Balinese", "ᬩᬮᬶ ᬅᬓ᭄ᬱᬭ ᬑᬁ ᬲ᭄ᬯᬲ᭄ᬢ᭄ᬬᬲ᭄ᬢᬸ ᬕᬸᬦᬸᬂ ᬰ᭄ᬭᬷ ᬧᬸᬭ ᬓᬾᬘᬓ᭄"),
    "u_birmano": (NOTO % "Myanmar", "မြန်မာ မင်္ဂလာပါ ကျေးဇူး ရန်ကုန် ဗုဒ္ဓ စာအုပ် ကြောင် မိုးရွာ ဦးလေး ဩဂုတ် ပြည်ထောင်စု ကျွန်တော် သ္မီး"),
    "u_siriaco": (NOTO % "Syriac", "ܫܠܡܐ ܣܘܪܝܝܐ ܒܪܫܝܬ ܐܠܗܐ ܡܠܟܐ ܟܬܒܐ ܫܡܫܐ ܒܝܬܐ ܡܝܐ ܠܚܡܐ ܝܘܡܐ ܚܒܪܐ"),
    "u_thaana": (NOTO % "Thaana", "ދިވެހި ރާއްޖެ މާލެ ޝުކުރިއްޔާ ބަސް ކަނޑު ފޮތް ގެދޮރު އިރު ހަނދު"),
    "u_cheroqui": (NOTO % "Cherokee", "ᏣᎳᎩ ᎦᏬᏂᎯᏍᏗ ᎣᏏᏲ ᏩᏙ ᏍᎩ ᎠᎹ ᏧᏍᏆᏅᏁᎵᏗ ᎤᏃᎴ ᎡᎶᎯ ᏅᏓ ᏪᏌ"),
    "u_lanna": (NOTO % "TaiTham", "ᨲᩫ᩠ᩅᨾᩮᩬᩥᨦ ᩃ᩶ᩣ᩠ᨶᨶᩣ ᨩ᩠ᨿᨦᩉ᩠ᨾᩲ᩵ ᨻᩕᨬᩣ ᨠᩣᩴᨾᩮᩬᩥᨦ ᩈ᩠ᩅᩢᩈ᩠ᨯᩦ"),
    "u_vai": (NOTO % "Vai", _de(0xA500, 0xA5FF, 23, 14)), "u_yi": (NOTO % "Yi", _de(0xA000, 0xA48C, 97, 14)), "u_nushu": (NOTO % "Nushu", _de(0x1B170, 0x1B2FB, 31, 14)),
    "u_silabico": (NOTO % "CanadianAboriginal", "ᐃᓄᒃᑎᑐᑦ ᓄᓇᕗᑦ ᖃᓂᐅᔮᖅᐸᐃᑦ ᐊᓪᓚᖅ ᑕᖅᑭᖅ ᓯᕿᓂᖅ ᐅᒥᐊᖅ ᖁᔭᓐᓇᒦᒃ ᐊᐃ ᐃᒡᓗ"),
    "u_osage": (NOTO % "Osage", _de(0x104B0, 0x104D3, 5, 12, 4)),
    # signos
    "u_mates": (NOTO % "Math", "𝒜𝓑𝒞 𝔄𝕭𝔐 𝕊𝕋ℝ 𝖆𝖇𝖌 𝜶𝛽𝛾 𝟘𝟙𝟚 ∀∃∅ ∇∂∆ ∈∉∌ ∑∏∐ ∫∮∰ ∴∵∷ ≈≠≡ ⊂⊅⊎ ⊕⊗⊛ ⋀⋁⋂ ⟦⟧⟪ ⟰⟲⟴ ⨀⨁⨌ ⩵⪯⫷ 𝚊𝚋𝚌 𝕬𝖅𝖟 ℵℶℷ √∛∜ ⅋ℏ℘"),
    "u_musica": ("NotoMusic-Regular.ttf", "𝄞𝄢𝄡 𝄀𝄁𝄆 𝄇𝄐𝄑 𝄪𝄫𝄰 𝆏𝆑𝆐 𝄽𝄾𝄿 𝅝𝅗 𝄴𝄵 ♩♪♫ ♬♭♮♯ 𝇛𝇜 𝈀𝈂𝈅 𝌀𝌁𝌂"),
    "u_signos": (NOTO % "Symbols", "🜁🜂🜃 🜄🜍🜔 ☉☿♀ ♁♂♃ ♄♅♆ ⚕⚖⚗ ⚀⚂⚅ ⚢⚣⚤ ⛎⛢⛤ Ⓐⓑ⓵ ⓿❶➊ 🄰🄱🄲 🝰🝱🝲 ⏏⏚⏧ 🅐🅑🅒 ⚝⚸⚹"),
    "u_signos2": (NOTO % "Symbols2", "🀀🀄🀐 🀙🀡🀢 🀰🁇🁡 🂡🂭🃏 ♔♕♞ ♟♖♗ ☂☃☢ ☣☮☯ ✂✆✍ ✠✡❄ ❤❦❧ ➔➘➳ ⠿⡷⣿ ⣀⢕⡪ ⌘⌛⎈ ⏰⏳⌨ ⬟⬢⯐ 🖖🖋🗝 🙾🙿🙼 🞋🞠🟆 ⟁⧫⬘ 𝍠𝍥𝍱 🯁🯂🯃 🮐🮕🮙"),
    "u_encierra": (NOTO % "Symbols", "A\u20dd B\u20de M\u20e0 7\u20dd 9\u20de ?\u20dd !\u20e0 a\u20dd g\u20de R\u20e0 8\u20e0 &\u20dd W\u20de k\u20e0"),
    # marcas
    "u_zalgo": (CARAS["sans"][0], " ".join(_zalgo(t, ARRIBA, ABAJO) for t in "zalgo Unicode acribilla lectores cadena marcas encima debajo montones ruina abismo".split())),
    "u_zalgo_serif": (CARAS["serif_b"][0], " ".join(_zalgo(t, ARRIBA[3:], ABAJO[2:]) for t in "nadie sale vivo cuando suben tantas tildes juntas caos torre lenta".split())),
    "u_dobles": (CARAS["sans"][0], "t\u0361s d\u0361z k\u0361p o\u035co e\u035de a\u035ea u\u035fu n\u0360g s\u0362h a\u0338b\u0338c\u0338 x\u0336y\u0336z\u0336 p\u0337q\u0337 m\u0332n\u0332 v\u0305w\u0305 "
                 "c\u0334l\u0334 h\u0489k\u0489 r\u0488 i\u0308\u0301 j\u030c\u0323 ệ\u0300 ǘ\u0323 ṩ\u0301"),
    "u_zalgo_hebreo": (CARAS["hebreo"][0], "בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ׃ וַיֹּ֥אמֶר יְהִ֣י א֑וֹר וְרוּחַ מְרַחֶ֖פֶת"),
    "u_zalgo_arabe": (CARAS["naskh"][0], "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ مَٰلِكِ يَوْمِ ٱلدِّينِ إِيَّاكَ نَعْبُدُ"),
    "u_enormes": (CARAS["naskh"][0], "﷽ ﷺ ﷲ ﷻ ﷴ ﷼ ﷰ ﷱ"),
    # chino de los planos 2 y 3, y variantes del mismo carácter
    "u_chino": (CARAS["chino_s"][0], "𰻝𰻝面 𰻞麵 𱁬龘 靐齉 𠮟責 𠀀𠀁 𡃁𡇙 𢆯𢌞 𣲘𣲗 𤩽𤫉 𥔲𥕢 𦙶𦝼 𧿹𧐢 𨺙𨱏 𩽾𩾌 𪟝𪣻 𫍯𫐄 𫔍𫖯 𫗧𫘜 𫟹𫠆 𬇕𬊈 𬌗𬍛 𬕂𬘘 𬟁𬢊"),
    "u_japones": (CARAS["japones"][0], "𠮷野家 𠮷田 𠮟る 𩸽 𡈽 𡌛 𣑊 𣗄 𤋮 𥒎 𥧄 𦊆 𦥯 𧄍 𧘱 𨉷 𨦇 𩊱 𩗗 𩹉 𪆐 𪎌 𪧦 髙橋 㐂 﨑"),
    "u_ivs": (CARAS["japones"][0], "葛 辻 祇 鰯 逢 飴 溢 茨 迂 欝 厩 噂 餌 襖 牙 廻 恢 晦 蟹 葛 鞄 釜 翰 翫 徽"),
    "u_compat": (CARAS["coreano"][0], "豈更車 賈滑串 句龜龜 契金喇 奈懶癩 羅蘿螺 裸邏樂 洛烙珞 落酪駱 亂卵欄 ㈀㈎㉠ ㉮㉿㋀ ㍘㍿㎏ ㎡㏂㏘ ＡＢＣ ｱｲｳ ￦￥ ㅏㅑㅣ"),
    "u_vertical": (CARAS["chino_t"][0], "︵︶︷ ︸︹︺ ﹁﹂﹃ ﹄︱︳ ⿰⿱⿲ ⿴⿵⿺ 〇〒〓 〠〶〆"),
    "u_puntuacion": (CARAS["serif"][0], "⸮⸘‽ ⁂⁎⁑ ‰‱‿ ⁀⁅⁆ ⸎⸙⹀ ⸺⸻ ₿₴₹ ₺₾₡ ꝏꜩꝕ ꞫꟅꭓ ǅǈǋ Ⅻↂↇ ẞſƿ ʬʭ ᵯᶄ ꙮꙌꙘ Ѿ҂҉ ԱԲ".replace(" ԱԲ", "")),
    "u_cuadros": (CARAS["mono"][0], "┌─┬┐ │├┼┤ └┴┘ ╔═╦╗ ║╠╬╣ ╚╩╝ ╭╮╰╯ ╱╲╳ ▀▄█▌▐ ░▒▓ ▁▂▃▄▅▆▇█ ▏▎▍▌▋▊▉ ▖▗▘▙▚▛▜▝▞▟ ┏━┳┓ ┃┣╋┫ ┗┻┛ ■□▲△ ◆◇○●"),
    # emojis de un solo color
    "u_emoji": ("NotoEmoji.ttf", "😀 🤯 🥸 🤖 👻 💩 🦄 🐙 🦖 🍕 🍔 🚀 🚲 ⚽ 🎸 🎲 🔥 🌈 🌍 🏰 🧬 🩻 🪐 🫠 🫥 🦑 🧨 🎃 🕷 🧿"),
    "u_emoji_zwj": ("NotoEmoji.ttf", "👨‍👩‍👧‍👦 👩‍🚀 👨‍🍳 🧑‍🚒 👩‍❤️‍👨 🏳️‍🌈 🏴‍☠️ 🐻‍❄️ 👁️‍🗨️ 🧙‍♂️ 🧜‍♀️ 👩‍👦 🐕‍🦺 ❤️‍🔥 😮‍💨 🧑‍🎄"),
    "u_emoji_mas": ("NotoEmoji.ttf", "👍🏽 👋🏿 🤘🏻 🇪🇸 🇯🇵 🇺🇳 1️⃣ #️⃣ 9️⃣ 🔟 ©️ ™️ ☎️ ✌🏼 💪🏾 🇧🇷 🆘 🈵 ♻️"),
}
UNICODE["u_emoji_b"] = ("NotoEmoji-Bold.ttf", UNICODE["u_emoji"][1])
SIN_VER = "\u00ad\u200b\u200c\u200d\u200e\u200f\u202a\u202b\u202c\u202d\u202e\u2060\u2066\u2067\u2068\u2069\ufeff"
COLOR = "😀 🤯 🥸 🤖 👻 🦄 🐙 🍕 🍔 🚀 ⚽ 🎲 🔥 🌈 🌍 🎃 🐼 🦊 🍉 🍩 👨‍👩‍👧‍👦 👩‍🚀 👩‍❤️‍👨 🐻‍❄️ 👍🏽 👋🏿 ❤️‍🔥 😮‍💨 🧑‍🎄 1️⃣ 🧜‍♀️ 🎁 🐸 🦜 🌻 🍓".split()


def capas(f, orden, nombre):
    """Las capas de un emoji de Noto Color Emoji: [(color, contornos)]. Cada degradado, con su color medio."""
    from fontTools.pens.transformPen import TransformPen
    from fontTools.ttLib.tables.otTables import PaintFormat as F
    colr, paleta = f["COLR"].table, f["CPAL"].palettes[0]
    raices = {r.BaseGlyph: r.Paint for r in colr.BaseGlyphList.BaseGlyphPaintRecord}
    glifos, out = f.getGlyphSet(), []

    def color(p):
        if p.Format == F.PaintSolid:
            v = paleta[p.PaletteIndex]
            return (v.red, v.green, v.blue), p.Alpha * v.alpha / 255
        s = sorted((q.StopOffset, q.PaletteIndex, q.Alpha) for q in p.ColorLine.ColorStop)
        s = [(0, *s[0][1:])] + s + [(1, *s[-1][1:])]
        r, a = np.zeros(3), 0.0
        for (x, i, m), (y, j, n) in zip(s, s[1:]):
            for z, k, t in ((x, i, m), (y, j, n)):
                v, w = paleta[k], max(0, min(1, y) - max(0, x)) / 2
                r += np.array([v.red, v.green, v.blue]) * w * t * v.alpha / 255
                a += w * t * v.alpha / 255
        return tuple(int(round(v / max(a, 1e-6))) for v in r), a

    def mira(p, M):
        if p.Format == F.PaintColrLayers:
            for q in colr.LayerList.Paint[p.FirstLayerIndex:p.FirstLayerIndex + p.NumLayers]:
                mira(q, M)
        elif p.Format == F.PaintColrGlyph:
            mira(raices[p.Glyph], M)
        elif p.Format == F.PaintGlyph:
            q = p.Paint
            while q.Format not in (F.PaintSolid,) and not hasattr(q, "ColorLine"):
                q = q.Paint
            c, a = color(q)
            if a > 0.35:
                pen = DecomposingRecordingPen(glifos)
                glifos[p.Glyph].draw(TransformPen(pen, M))
                out.append((c, pen.value))
        elif p.Format == F.PaintComposite:
            raise ValueError(nombre)
        else:
            t = p.getTransform()
            mira(p.Paint, (M[0] * t[0] + M[2] * t[1], M[1] * t[0] + M[3] * t[1], M[0] * t[2] + M[2] * t[3], M[1] * t[2] + M[3] * t[3],
                           M[0] * t[4] + M[2] * t[5] + M[4], M[1] * t[4] + M[3] * t[5] + M[5]))
    mira(raices[nombre], (1, 0, 0, 1, 0, 0))
    return out


def unicode_():
    from fontTools.varLib.instancer import instantiateVariableFont
    origen, salida, indice = sys.argv[1], {}, {}
    for eje, sale in ((400, "NotoEmoji-Regular.ttf"), (700, "NotoEmoji-Bold.ttf")):
        if not os.path.exists(os.path.join(origen, sale)):
            instantiateVariableFont(TTFont(os.path.join(origen, "NotoEmoji.ttf")), {"wght": eje}).save(os.path.join(origen, sale))
    for cara, (fichero, texto) in UNICODE.items():
        ruta = os.path.join(origen, fichero.replace("NotoEmoji.ttf", "NotoEmoji-Regular.ttf"))
        f, t = TTFont(ruta), texto.split()
        num, cmap, letras, palabras = {n: i for i, n in enumerate(f.getGlyphOrder())}, f.getBestCmap(), {}, {}
        for que, op in (("con", ()), ("sin", ("--features=-ccmp,-liga,-rlig,-mark,-mkmk,-calt,-abvm,-blwm",))) if cara.startswith(("u_zalgo", "u_dobles", "u_emoji_", "u_encierra")) and cara != "u_emoji_b" else (("con", ()),):
            palabras[que] = [[p, g] for p, g in zip(t, componer(ruta, t, *op))]
        falta = [p for p, g in palabras["con"] if any(not x[0] for x in g)]
        if falta:
            print("  %s: falta algo en %s" % (cara, " ".join(falta)))
            for que in palabras:
                palabras[que] = [[p, g] for p, g in palabras[que] if p not in falta]
        if cara == "u_ivs":                     # cada carácter y sus otras formas, de la tabla de variantes
            otras = {}
            for sub in f["cmap"].tables:
                if sub.format == 14:
                    for vs, v in sub.uvsDict.items():
                        for u, g in v:
                            if g and chr(u) in t and num[g] != num[cmap[u]]:
                                otras.setdefault(chr(u), []).append(num[g])
            letras = {u: num[cmap[ord(u)]] for u in otras}
            palabras["otras"] = [[u, [[g, 0, 0, f["hmtx"][f.getGlyphOrder()[g]][0]] for g in v]] for u, v in otras.items()]
        else:
            letras = {u: num[cmap[ord(u)]] for u in set(texto) - {" "} if ord(u) in cmap}
        empaqueta(salida, indice, cara, fichero, f, letras, palabras, {})
    # los de color: cada capa es un glifo, y su color va en `colores`
    f = TTFont(os.path.join(origen, "NotoColorEmoji.ttf"))
    orden, k = f.getGlyphOrder(), 1000 / f["head"].unitsPerEm
    pts, cl, largo, av, colores, palabras = [], [], [0], [1000], [[0, 0, 0]], []

    class Puesto:                               # lo que `contornos` pide: algo que se dibuje
        def __init__(self, v):
            self.v = v

        def draw(self, pen):
            pen.value = self.v
    for u, ((g, *_),) in ((u, v) for u, v in zip(COLOR, componer(os.path.join(origen, "NotoColorEmoji.ttf"), COLOR)) if len(v) == 1):
        try:
            v = capas(f, orden, orden[g])
        except (ValueError, KeyError) as e:
            print("  sin", u, repr(e))
            continue
        suyas = []
        for c, trazos in v:
            p, cc = contornos({"x": Puesto(trazos)}, "x")
            if not p:
                continue
            suyas.append([len(largo), 0, 0, 0])
            pts += [(round(x * k), round(y * k)) for x, y in p]
            cl += cc
            largo.append(len(p))
            av.append(0)
            colores.append(list(c))
        suyas[-1][3] = av[-1] = round(f["hmtx"][orden[g]][0] * k)
        palabras.append([u, suyas])
        print("  %s %d capas" % (u, len(suyas)))
    n = "u_color"
    salida[n + ":p"] = np.diff(np.array(pts, np.int16).reshape(-1, 2), axis=0, prepend=np.zeros((1, 2), np.int16)).astype(np.int16)
    salida[n + ":c"], salida[n + ":n"], salida[n + ":a"] = np.array(cl, np.uint8), np.array(largo, np.uint16), np.array(av, np.uint16)
    indice[n] = {"fuente": "NotoColorEmoji.ttf", "upem": 1000, "sube": 950, "baja": -250, "letras": {}, "palabras": {"con": palabras}, "extra": {}, "colores": colores}
    salida["indice"] = np.frombuffer(json.dumps(indice, ensure_ascii=False, separators=(",", ":")).encode(), np.uint8)
    np.savez_compressed(os.path.join(AQUI, "unicode.npz"), **salida)
    print("unicode.npz: %.2f MB" % (os.path.getsize(os.path.join(AQUI, "unicode.npz")) / 1e6))


if __name__ == "__main__":
    {"ligaduras": ligaduras, "unicode": unicode_}[sys.argv[2]]() if sys.argv[2:] else main()
