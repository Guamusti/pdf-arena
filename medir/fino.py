"""La comparación con detalle de dos dibujos (PDFs reales y Páginas corrientes, 29-12-2026).

Las medias de cuadros de 8x8 píxeles que usan esos dos ejes no ven una letra: una página emborronada hasta ser ilegible, o sin
un renglón, pasaba por buena. Aquí se mira cada cuadro de 8x8 por dentro: si lo que hay pintado se parece (la correlación de sus
píxeles), dejando que uno de los dos se corra hasta 2 px. Es una condición más: lo de siempre tiene que coincidir también.

Ajustada con 250 páginas de internet y cuatro maduros: nota el 97 % de los renglones que faltan, el 89 % de las tablas sin rayas y
todas las páginas ilegibles, y no castiga el suavizado de cada motor ni las líneas un píxel más gruesas o más allá."""
import numpy as np

K = 8               # lado del cuadro
CORRE = 2           # cuánto se puede correr el dibujo
CORTE = 0.6         # correlación por debajo de la cual un cuadro no se parece
TINTA = 8           # contraste a partir del cual hay algo pintado en el cuadro
PARTE = 0.02        # se falla si no se parece más de esta parte de los cuadros pintados...
POCOS = 4           # (y son más de estos)
GRUPO = 12          # ... o un grupo de cuadros seguidos de más de estos: un renglón, una raya larga, una figura


def gris(img):
    """La luminosidad, de 0 a 255, en un byte por píxel: lo que se guarda de los jueces."""
    return (img @ np.array((0.299, 0.587, 0.114), np.float32)).round().astype(np.uint8)


def suave(g):
    """La media de cada píxel con sus ocho vecinos: el suavizado de los bordes no es una diferencia."""
    h, w = g.shape
    p = np.pad(g.astype(np.float32), 1, "edge")
    return sum(p[i:i + h, j:j + w] for i in range(3) for j in range(3)) / 9


def malos(a, b):
    """(qué cuadros no se parecen, cuántos tienen algo pintado) de dos dibujos ya suavizados. Los del borde de la hoja no cuentan."""
    h, w = min(a.shape[0], b.shape[0]) // K, min(a.shape[1], b.shape[1]) // K
    centrar = lambda m: m - m.mean(1, keepdims=True)
    fuerza = lambda m: np.sqrt((m * m).mean(1))
    cuadros = lambda g: centrar(g[:h * K, :w * K].reshape(h, K, w, K).swapaxes(1, 2).reshape(h * w, K * K))
    falla = lambda x, sx, y, sy: (x * y).mean(1) < CORTE * np.maximum(sx * sy, 1)
    ca, cb = cuadros(a), cuadros(b)
    sa, sb = fuerza(ca), fuerza(cb)
    dentro = np.zeros((h, w), bool)
    dentro[1:-1, 1:-1] = True
    pintado = (np.maximum(sa, sb) > TINTA) & dentro.ravel()
    mal = pintado & falla(ca, sa, cb, sb)
    pasos = sorted(((y, x) for y in range(-CORRE, CORRE + 1) for x in range(-CORRE, CORRE + 1) if y or x), key=lambda p: abs(p[0]) + abs(p[1]))
    # Se corre uno y luego el otro: si no, una línea que en uno cae justo al otro lado del cuadro no encuentra la suya.
    for corrido, fijo, sf in ((a, cb, sb), (b, ca, sa)):
        p = np.pad(corrido, CORRE, "edge")
        for y, x in pasos:
            i = np.flatnonzero(mal)
            if not len(i):
                break
            filas = (i // w * K)[:, None, None] + np.arange(K)[None, :, None] + y + CORRE
            cols = (i % w * K)[:, None, None] + np.arange(K)[None, None, :] + x + CORRE
            c = centrar(p[filas, cols].reshape(len(i), -1))
            mal[i] = falla(c, fuerza(c), fijo[i], sf[i])
    return mal.reshape(h, w), int(pintado.sum())


def grupo(m):
    """Cuántos cuadros tiene el grupo más grande de los que se tocan, también en diagonal."""
    quedan, mejor = {tuple(p) for p in np.argwhere(m)}, 0
    while quedan:
        pila, n = [quedan.pop()], 1
        while pila:
            y, x = pila.pop()
            for v in [(y + i, x + j) for i in (-1, 0, 1) for j in (-1, 0, 1)]:
                if v in quedan:
                    quedan.remove(v)
                    pila.append(v)
                    n += 1
        mejor = max(mejor, n)
    return mejor


def se_parecen(a, b):
    """Si dos dibujos (de `gris`) son el mismo también en el detalle. Con ±1 px de lado se compara la parte común."""
    if abs(a.shape[0] - b.shape[0]) > 1 or abs(a.shape[1] - b.shape[1]) > 1:
        return False
    m, pintados = malos(suave(a), suave(b))
    n = int(m.sum())
    return n <= max(POCOS, PARTE * pintados) and grupo(m) <= GRUPO
