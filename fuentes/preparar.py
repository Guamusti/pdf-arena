#!/usr/bin/env python3
"""Prepara fuentes/letras.npz, lo que necesita letras.py: de cada fuente Noto, los contornos de unas cuantas letras (con sus curvas, tal
como están en la fuente) y unas palabras ya compuestas (qué glifo va en cada sitio), para que el generador no tenga que saber árabe ni
devanagari. Se ejecuta una vez, al añadir letras o palabras; el generador no lo usa.

Hace falta fontTools (4.66), hb-shape (HarfBuzz 10) y las fuentes, sin hinting, de notofonts.github.io y noto-cjk:

  python3 fuentes/preparar.py CARPETA_CON_LAS_FUENTES [ligaduras]

Con `ligaduras` hace fuentes/ligaduras.npz, que lleva también Fira Code 6.2 (github.com/tonsky/FiraCode).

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


if __name__ == "__main__":
    ligaduras() if sys.argv[2:] == ["ligaduras"] else main()
