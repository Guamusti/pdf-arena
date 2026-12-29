<?php
// Churro: los pintores, que dan el color de cada píxel. Fuera de la caché de opcache, como Pixeles, y no solo por ir deprisa: el JIT de
// PHP 8.6.0 se equivoca de cuentas si un bucle que ha compilado llama en cada vuelta a algo que vino de la caché.
declare(strict_types=1);

/** Los valores de una función ya calculados en cada píxel de una ventana. */
final class PintorMuestras {
    private array $filas = [];
    public function __construct(private string $s, private int $n, private array $v, private EspacioColor $cs) {}
    /** Ver PintorCache. */
    public function crudo(array $c): ?array {
        [$x0, $y0, $w, $h] = $this->v;
        return ($this->n === 3 && $this->cs->t === 'RGB' || $this->n === 1 && $this->cs->t === 'Gray') && $c[0] >= $x0 && $c[1] >= $y0 && $c[2] <= $x0 + $w && $c[3] <= $y0 + $h ? [$x0, $y0, $w, $h, $this->n, [$this->s]] : null;
    }
    public function at(int $x, int $y): array {
        [$x0, $y0, $w, $h] = $this->v;
        $x -= $x0; $y -= $y0; $n = $this->n;
        if ($x < 0 || $y < 0 || $x >= $w || $y >= $h) return [0.0, 0.0, 0.0, 0.0];
        $f = $this->filas[$y] ??= unpack('g' . $w * $n, $this->s, $y * $w * $n * 4);
        $o = $x * $n + 1;
        if ($f[$o] < -1e29) return [0.0, 0.0, 0.0, 0.0];
        $c = [];
        for ($i = 0; $i < $n; $i++) $c[] = $f[$o + $i];
        $c = $this->cs->rgb($c);
        $c[] = 1.0;
        return $c;
    }
}

final class PintorFuncion {
    public function __construct(private $f, private array $inv, private array $dom, private EspacioColor $cs, public int $coste = 0) {}
    /** Una fila entera, empaquetada. */
    public function fila(int $x0, int $y, int $w): string {
        $o = [];
        for ($x = 0; $x < $w; $x++) { $q = $this->at($x0 + $x, $y); array_push($o, $q[0], $q[1], $q[2], $q[3]); }
        return pack('f*', ...$o);
    }

    public function at(int $x, int $y): array {
        $px = $x + 0.5; $py = $y + 0.5;
        $i = $this->inv;
        $u = $i[0] * $px + $i[2] * $py + $i[4];
        $v = $i[1] * $px + $i[3] * $py + $i[5];
        $d = $this->dom;
        if ($u < $d[0] || $u > $d[1] || $v < $d[2] || $v > $d[3]) return [0.0, 0.0, 0.0, 0.0];
        $o = $this->cs->rgb(($this->f)([$u, $v]));
        $o[] = 1.0;
        return $o;
    }
}

/** Un sombreado limitado por su /BBox y, si se usa como patrón, con su /Background donde no pinta. */
final class PintorLimitado {
    public function __construct(private object $p, private array $inv, private ?array $bb, private ?array $fondo) {}
    public function textura(): ?string { $t = Bloste::textura($this->p, PHP_INT_MAX); return $t === null ? null : Bloste::limita($t, $this->bb, $this->fondo); }
    public function at(int $x, int $y): array {
        $q = null;
        if ($this->bb !== null) {
            $i = $this->inv; $b = $this->bb;
            $u = $i[0] * ($x + 0.5) + $i[2] * ($y + 0.5) + $i[4]; $v = $i[1] * ($x + 0.5) + $i[3] * ($y + 0.5) + $i[5];
            if ($u < $b[0] || $u > $b[2] || $v < $b[1] || $v > $b[3]) $q = [0.0, 0.0, 0.0, 0.0];
        }
        $q ??= $this->p->at($x, $y);
        if ($this->fondo === null || $q[3] >= 1.0) return $q;
        $a = $q[3]; $f = $this->fondo;
        return [$q[0] * $a + $f[0] * (1 - $a), $q[1] * $a + $f[1] * (1 - $a), $q[2] * $a + $f[2] * (1 - $a), 1.0];
    }
}

final class PintorGradiente {
    private array $memo = [];
    public function __construct(private $f, private array $inv, private int $tipo, private array $co, private array $ext, private array $dom, private EspacioColor $cs) {}
    private function color(int $k): array { return $this->memo[$k] ??= [...$this->cs->rgb(($this->f)([$this->dom[0] + $k / 2048.0 * ($this->dom[1] - $this->dom[0])])), 1.0]; }
    /** Lo mismo que at(), para que lo haga el núcleo. */
    public function textura(): string {
        $c = [];
        for ($k = 0; $k <= 2048; $k++) { $q = $this->color($k); $c[] = $q[0]; $c[] = $q[1]; $c[] = $q[2]; }
        return Bloste::texDegradado($this->inv, $this->tipo, $this->co, $this->ext, pack('f*', ...$c));
    }
    public function at(int $x, int $y): array {
        $i = $this->inv;
        $px = $x + 0.5; $py = $y + 0.5;
        $u = $i[0] * $px + $i[2] * $py + $i[4];
        $v = $i[1] * $px + $i[3] * $py + $i[5];
        $c = $this->co;
        if ($this->tipo === 2) {
            $dx = $c[2] - $c[0]; $dy = $c[3] - $c[1];
            $den = $dx * $dx + $dy * $dy;
            $s = $den == 0 ? 0.0 : (($u - $c[0]) * $dx + ($v - $c[1]) * $dy) / $den;
        } else {
            // círculos (x0,y0,r0) -> (x1,y1,r1): mayor s tal que el punto está en el círculo de radio r(s) >= 0
            [$x0, $y0, $r0, $x1, $y1, $r1] = $c;
            $cdx = $x1 - $x0; $cdy = $y1 - $y0; $dr = $r1 - $r0;
            $pdx = $u - $x0; $pdy = $v - $y0;
            $a = $cdx * $cdx + $cdy * $cdy - $dr * $dr;
            $b = $pdx * $cdx + $pdy * $cdy + $r0 * $dr;
            $cc = $pdx * $pdx + $pdy * $pdy - $r0 * $r0;
            $s = null;
            if (abs($a) < 1e-12) {
                if ($b != 0.0) { $t = $cc / (2 * $b); if ($r0 + $t * $dr >= 0) $s = $t; }
            } else {
                $disc = $b * $b - $a * $cc;
                if ($disc >= 0) {
                    $q = sqrt($disc);
                    foreach ([($b + $q) / $a, ($b - $q) / $a] as $t) {
                        if ($r0 + $t * $dr < 0) continue;
                        if (($t < 0 && !$this->ext[0]) || ($t > 1 && !$this->ext[1])) continue;
                        if ($s === null || $t > $s) $s = $t;
                    }
                }
            }
            if ($s === null) return [0.0, 0.0, 0.0, 0.0];
        }
        if (($s < 0 && !$this->ext[0]) || ($s > 1 && !$this->ext[1])) return [0.0, 0.0, 0.0, 0.0];
        $s = min(1.0, max(0.0, $s));
        // el color cambia despacio: se guarda por milésimas de recorrido
        $k = (int)($s * 2048.0 + 0.5);
        return $this->color($k);
    }
}

/** Muestrea una imagen en el dispositivo: al reducir, media de la caja de origen del píxel; al ampliar, la muestra más cercana. */
final class PintorImagen {
    private float $du, $dv;
    private ?array $ya = null;             // los píxeles que ya ha calculado Bloste: [R, G, B, A]
    private array $caja = [0, 0, 0, 0];
    /** $inv: del dispositivo al cuadrado unidad de la imagen; $tinta: color o pintor para las plantillas. */
    public function __construct(private Imagen $im, private array $inv, private mixed $tinta = null) {
        $this->du = abs($inv[0]) + abs($inv[2]);
        $this->dv = abs($inv[1]) + abs($inv[3]);
    }

    /** Calcula de una vez, en Bloste, los píxeles de una caja. */
    public function prepara(Bloste $b, array $caja): void {
        $s = $b->saca($this->im, $this->inv, null, $caja);
        $n = strlen($s) >> 2; $k = $n >> 2; $this->ya = [];
        for ($c = 0; $c < 4; $c++) $this->ya[] = array_values(unpack("f$k", $s, $c * $k * 4));
        $this->caja = $caja;
    }

    /** Media de $canales canales de $s ($W x $H) en la caja centrada en (u,v) del cuadrado unidad. */
    private function media(string $s, int $W, int $H, int $canales, float $u, float $v, float $fw, float $fh): array {
        $w = $this->du * $fw; $h = $this->dv * $fh;
        $cx = $u * $fw; $cy = $v * $fh;
        $nx = $w <= 1.0 ? 1 : (int)min(8.0, ceil($w)); $ny = $h <= 1.0 ? 1 : (int)min(8.0, ceil($h));
        $x0 = $nx === 1 ? $cx : $cx - $w / 2 + $w / (2 * $nx); $y0 = $ny === 1 ? $cy : $cy - $h / 2 + $h / (2 * $ny);
        $o = array_fill(0, $canales, 0);
        for ($j = 0; $j < $ny; $j++) {
            $y = (int)floor($y0 + $j * $h / $ny);
            $y = $y < 0 ? 0 : ($y >= $H ? $H - 1 : $y);
            for ($i = 0; $i < $nx; $i++) {
                $x = (int)floor($x0 + $i * $w / $nx);
                $x = $x < 0 ? 0 : ($x >= $W ? $W - 1 : $x);
                $p = ($y * $W + $x) * $canales;
                for ($k = 0; $k < $canales; $k++) $o[$k] += ord($s[$p + $k]);
            }
        }
        $d = 1.0 / ($nx * $ny * 255.0);
        foreach ($o as $k => $x) $o[$k] = $x * $d;
        return $o;
    }

    public function at(int $x, int $y): array {
        if ($this->ya !== null) {
            $j = ($y - $this->caja[1]) * ($this->caja[2] - $this->caja[0]) + $x - $this->caja[0];
            $a = $this->ya[3][$j];
            if ($a <= 0.0) return [0.0, 0.0, 0.0, 0.0];
            if (!$this->im->plantilla()) return [$this->ya[0][$j] / $a, $this->ya[1][$j] / $a, $this->ya[2][$j] / $a, $a];
            if (is_array($this->tinta)) return [$this->tinta[0], $this->tinta[1], $this->tinta[2], $a];
            $q = $this->tinta->at($x, $y);
            return [$q[0], $q[1], $q[2], $q[3] * $a];
        }
        $i = $this->inv;
        $px = $x + 0.5; $py = $y + 0.5;
        $u = $i[0] * $px + $i[2] * $py + $i[4];
        $v = 1.0 - ($i[1] * $px + $i[3] * $py + $i[5]);
        $im = $this->im;
        $a = $im->alfa !== null ? $this->media($im->alfa, $im->AW, $im->AH, 1, $u, $v, (float)$im->AW, (float)$im->AH)[0] : 1.0;
        if ($a <= 0.0) return [0.0, 0.0, 0.0, 0.0];
        if ($im->rgb === null) {
            if (is_array($this->tinta)) return [$this->tinta[0], $this->tinta[1], $this->tinta[2], $a];
            $q = $this->tinta->at($x, $y);
            return [$q[0], $q[1], $q[2], $q[3] * $a];
        }
        $c = $this->media($im->rgb, $im->W, $im->H, 3, $u, $v, $im->fw, $im->fh);
        return [$c[0], $c[1], $c[2], $a];
    }
}

final class PintorTextura {
    private int $w; private int $h;
    private int $n;                 // muestras por lado en cada píxel: las que hagan falta para no saltarse texeles
    private array $du = [], $dv = [];
    private ?array $ya = null;      // los píxeles que ha calculado el núcleo, si la tesela es suya: [R, G, B, A]
    public function __construct(private ?Capa $t, private array $inv, private float $bx, private float $by, private float $xs, private float $ys,
                                int $w, int $h, private int $o = -1, private ?Capa $L = null) {
        $this->w = $w; $this->h = $h;
        $f = max(hypot($inv[0], $inv[2]) * $w / $xs, hypot($inv[1], $inv[3]) * $h / $ys);     // texeles por píxel
        $n = $this->n = $f < 1.5 ? 1 : (int)min(8, ceil($f - 0.01));
        for ($j = 0; $j < $n; $j++) for ($i = 0; $i < $n; $i++) {
            $x = ($i + 0.5) / $n - 0.5; $y = ($j + 0.5) / $n - 0.5;
            $this->du[] = ($inv[0] * $x + $inv[2] * $y) / $xs; $this->dv[] = ($inv[1] * $x + $inv[3] * $y) / $ys;
        }
    }
    /** Para que la muestree el núcleo; null si la tesela está en PHP. */
    public function textura(): ?string { return $this->o < 0 ? null : Bloste::texMosaico($this->inv, $this->xs, $this->ys, $this->bx, $this->by, $this->w, $this->h, $this->o, $this->n); }
    public function at(int $x, int $y): array {
        if ($this->o >= 0) {
            $L = $this->L;
            if ($this->ya === null) {
                $s = Interp::$nucleo->sacaTextura($this->textura(), [$L->x0, $L->y0, $L->x0 + $L->w, $L->y0 + $L->h]); $k = $L->w * $L->h;
                for ($c = 0; $c < 4; $c++) $this->ya[] = array_values(unpack("f$k", $s, $c * $k * 4));
            }
            $j = ($y - $L->y0) * $L->w + $x - $L->x0; $a = $this->ya[3][$j];
            return $a > 0.0 ? [$this->ya[0][$j] / $a, $this->ya[1][$j] / $a, $this->ya[2][$j] / $a, $a] : [0.0, 0.0, 0.0, 0.0];
        }
        $i = $this->inv;
        $px = $x + 0.5; $py = $y + 0.5;
        $u = ($i[0] * $px + $i[2] * $py + $i[4] - $this->bx) / $this->xs;
        $v = ($i[1] * $px + $i[3] * $py + $i[5] - $this->by) / $this->ys;
        $u -= floor($u); $v -= floor($v);
        $w = $this->w; $h = $this->h;
        $t = $this->t;
        if ($w === 1 && $h === 1) {
            $a = $t->A[0];
            return $a > 0 ? [$t->R[0] / $a, $t->G[0] / $a, $t->B[0] / $a, $a] : [0.0, 0.0, 0.0, 0.0];
        }
        if ($this->n > 1) {
            $r = $g = $b = $A = 0.0;
            foreach ($this->du as $k => $d) {
                $s = $u + $d; $q = $v + $this->dv[$k];
                $s -= floor($s); $q -= floor($q);
                $j = min($h - 1, (int)($q * $h)) * $w + min($w - 1, (int)($s * $w));
                $r += $t->R[$j]; $g += $t->G[$j]; $b += $t->B[$j]; $A += $t->A[$j];
            }
            return $A > 0.0 ? [$r / $A, $g / $A, $b / $A, $A / ($this->n * $this->n)] : [0.0, 0.0, 0.0, 0.0];
        }
        $fx = $u * $w - 0.5; $fy = $v * $h - 0.5;
        $x0 = (int)floor($fx); $y0 = (int)floor($fy);
        $ax = $fx - $x0; $ay = $fy - $y0;
        $x1 = ($x0 + 1) % $w; $y1 = ($y0 + 1) % $h;
        $x0 = ($x0 + $w) % $w; $y0 = ($y0 + $h) % $h;
        $a00 = (1 - $ax) * (1 - $ay); $a10 = $ax * (1 - $ay); $a01 = (1 - $ax) * $ay; $a11 = $ax * $ay;
        $i00 = $y0 * $w + $x0; $i10 = $y0 * $w + $x1; $i01 = $y1 * $w + $x0; $i11 = $y1 * $w + $x1;
        $A = $a00 * $t->A[$i00] + $a10 * $t->A[$i10] + $a01 * $t->A[$i01] + $a11 * $t->A[$i11];
        if ($A <= 0.0) return [0.0, 0.0, 0.0, 0.0];
        $r = ($a00 * $t->R[$i00] + $a10 * $t->R[$i10] + $a01 * $t->R[$i01] + $a11 * $t->R[$i11]) / $A;
        $g = ($a00 * $t->G[$i00] + $a10 * $t->G[$i10] + $a01 * $t->G[$i01] + $a11 * $t->G[$i11]) / $A;
        $b = ($a00 * $t->B[$i00] + $a10 * $t->B[$i10] + $a01 * $t->B[$i01] + $a11 * $t->B[$i11]) / $A;
        return [$r, $g, $b, $A];
    }
}

/** Colores ya calculados de una caja de píxeles, con la misma interfaz que un pintor. */
final class PintorCache {
    private array $filas = [];
    public function __construct(private array $datos, private int $x0, private int $y0, private int $w, private int $h) {}
    /** Todo de una vez, si cubre la caja: [x, y, ancho, alto, números por píxel, trozos]. */
    public function crudo(array $c): ?array {
        return $c[0] >= $this->x0 && $c[1] >= $this->y0 && $c[2] <= $this->x0 + $this->w && $c[3] <= $this->y0 + $this->h ? [$this->x0, $this->y0, $this->w, $this->h, 4, $this->datos] : null;
    }
    public function at(int $x, int $y): array {
        $y -= $this->y0;
        $x -= $this->x0;
        if ($y < 0 || $y >= $this->h || $x < 0 || $x >= $this->w) return [0.0, 0.0, 0.0, 0.0];
        $f = $this->filas[$y] ??= unpack('f*', $this->datos[$y]);
        $o = $x * 4 + 1;
        return [$f[$o], $f[$o + 1], $f[$o + 2], $f[$o + 3]];
    }
}
