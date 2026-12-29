<?php
// Churro: los bucles que van píxel a píxel en PHP, para lo que no hace el núcleo nativo. Van en su propio fichero porque se quedan
// fuera de la caché de opcache (ver cache.php): lo que sale de ella no lo compila el JIT, y aquí es donde hace falta.
declare(strict_types=1);

final class Pixeles {
    /**
     * Acumula las aristas ($e: x0 y0 x1 y1 ...) en una rejilla de $bw x $bh píxeles con origen ($ox,$oy).
     * @return array{0:array,1:array,2:array,3:?array} [acumulador (ancho bw+2), mínimo y máximo tocado de cada fila, aristas por celda]
     */
    public static function acumular(array $e, int $ox, int $oy, int $bw, int $bh, bool $contar = false): array {
        $st = $bw + 2;
        $a = array_fill(0, $st * $bh + 2, 0.0);
        $cn = $contar ? array_fill(0, $st * $bh + 2, 0) : null;
        $rmin = array_fill(0, $bh, PHP_INT_MAX);
        $rmax = array_fill(0, $bh, -1);
        $n = count($e);
        $fbw = (float)$bw;
        $fbh = (float)$bh;
        for ($k = 0; $k < $n; $k += 4) {
            $x0 = $e[$k] - $ox; $y0 = $e[$k + 1] - $oy; $x1 = $e[$k + 2] - $ox; $y1 = $e[$k + 3] - $oy;
            if ($y0 == $y1) continue;
            if ($y0 < $y1) { $dir = 1.0; } else { $dir = -1.0; $t = $x0; $x0 = $x1; $x1 = $t; $t = $y0; $y0 = $y1; $y1 = $t; }
            if ($y1 <= 0.0 || $y0 >= $fbh) continue;
            $dxdy = ($x1 - $x0) / ($y1 - $y0);
            $x = $x0;
            if ($y0 < 0.0) { $x -= $y0 * $dxdy; $y0 = 0.0; }
            $yend = $y1 > $fbh ? $fbh : $y1;
            $yi1 = (int)ceil($yend);
            for ($y = (int)$y0; $y < $yi1; $y++) {
                $top = $y > $y0 ? (float)$y : $y0;
                $bot = $y + 1 < $yend ? (float)($y + 1) : $yend;
                $dy = $bot - $top;
                $xn = $x + $dxdy * $dy;
                $d = $dy * $dir;
                if ($x < $xn) { $xa = $x; $xb = $xn; } else { $xa = $xn; $xb = $x; }
                if ($xa < 0.0) $xa = 0.0; elseif ($xa > $fbw) $xa = $fbw;
                if ($xb < 0.0) $xb = 0.0; elseif ($xb > $fbw) $xb = $fbw;
                $xai = (int)$xa;
                $xbi = (int)ceil($xb);
                $row = $y * $st;
                if ($xbi <= $xai + 1) {
                    $xmf = 0.5 * ($xa + $xb) - $xai;
                    $a[$row + $xai] += $d - $d * $xmf;
                    $a[$row + $xai + 1] += $d * $xmf;
                } else {
                    $s = 1.0 / ($xb - $xa);
                    $x0f = $xa - $xai;
                    $a0 = 0.5 * $s * (1.0 - $x0f) * (1.0 - $x0f);
                    $x1f = $xb - $xbi + 1.0;
                    $am = 0.5 * $s * $x1f * $x1f;
                    $a[$row + $xai] += $d * $a0;
                    if ($xbi == $xai + 2) {
                        $a[$row + $xai + 1] += $d * (1.0 - $a0 - $am);
                    } else {
                        $a1 = $s * (1.5 - $x0f);
                        $a[$row + $xai + 1] += $d * ($a1 - $a0);
                        $ds = $d * $s;
                        for ($xi = $xai + 2; $xi < $xbi - 1; $xi++) $a[$row + $xi] += $ds;
                        $a2 = $a1 + ($xbi - $xai - 3) * $s;
                        $a[$row + $xbi - 1] += $d * (1.0 - $a2 - $am);
                    }
                    $a[$row + $xbi] += $d * $am;
                }
                if ($contar) $cn[$row + $xai]++;
                if ($xai < $rmin[$y]) $rmin[$y] = $xai;
                if ($xbi > $rmax[$y]) $rmax[$y] = $xbi;
                $x = $xn;
            }
        }
        return [$a, $rmin, $rmax, $cn];
    }

    public static function barrer(Capa $L, array &$a, array &$rmin, array &$rmax, int $ix0, int $iy0, int $bw, int $bh,
                                  bool $eo, mixed $pintor, float $alpha, string $bm, Recorte $rc, ?array $sm, ?array $cn = null): void {
        $st = $bw + 2;
        $solido = is_array($pintor);
        $simple = $solido && $bm === 'Normal' && $rc->m === null && $sm === null;
        if ($bm !== 'Normal') $L->fusion = true;
        $especial = $L->ko || $L->S !== null || $L->H !== null;
        if ($especial) $simple = false;
        if ($solido) { [$cr, $cg, $cb] = $pintor; }
        $R = &$L->R; $G = &$L->G; $B = &$L->B; $A = &$L->A;
        for ($y = 0; $y < $bh; $y++) {
            $lo = $rmin[$y];
            $hi = $rmax[$y];
            if ($hi < 0) continue;
            if ($hi > $bw - 1) $hi = $bw - 1;
            $acc = 0.0;
            $row = $y * $st;
            $py = $iy0 + $y;
            $fila = ($py - $L->y0) * $L->w - $L->x0 + $ix0;
            for ($x = $lo; $x <= $hi; $x++) {
                $acc += $a[$row + $x];
                $c = $acc < 0 ? -$acc : $acc;
                if ($c < 0.003) continue;
                if ($eo) { $c = fmod($c, 2.0); if ($c > 1.0) $c = 2.0 - $c; }
                else {
                    // Si varias figuras tocan el píxel, su solape se reparte al azar: unión esperada de m figuras
                    // de área media c/m, en vez de recortar la suma a 1 (que las engorda).
                    if ($cn !== null && ($q = $cn[$row + $x]) >= 4) {
                        $mm = $q * 0.5;
                        $u = $c / $mm;
                        $c = $u >= 1.0 ? 1.0 : 1.0 - ($u > 0 ? (1.0 - $u) ** $mm : 1.0);
                    } elseif ($c > 1.0) $c = 1.0;
                }
                $sa = $c * $alpha;
                $i = $fila + $x;
                if ($simple) {
                    $k = 1.0 - $sa;
                    $R[$i] = $R[$i] * $k + $sa * $cr;
                    $G[$i] = $G[$i] * $k + $sa * $cg;
                    $B[$i] = $B[$i] * $k + $sa * $cb;
                    $A[$i] = $A[$i] * $k + $sa;
                    continue;
                }
                $px = $ix0 + $x;
                if ($especial) {
                    $f = $rc->m !== null ? $c * $rc->m[($py - $rc->my0) * $rc->mw + $px - $rc->mx0] : $c;
                    $o = $alpha;
                    if ($sm !== null) {
                        $sx = $px - $sm[0]; $sy = $py - $sm[1];
                        $o *= ($sx >= 0 && $sy >= 0 && $sx < $sm[2] && $sy < $sm[3]) ? $sm[4][$sy * $sm[2] + $sx] : $sm[5];
                    }
                    if ($solido) $q = [$cr, $cg, $cb];
                    else { $q = $pintor->at($px, $py); $f *= $q[3]; }
                    if ($f >= 0.002) self::pixel($L, $i, $q[0], $q[1], $q[2], $f, $o, $bm);
                    continue;
                }
                if ($rc->m !== null) {
                    $sa *= $rc->m[($py - $rc->my0) * $rc->mw + $px - $rc->mx0];
                }
                if ($sm !== null) {
                    $sx = $px - $sm[0]; $sy = $py - $sm[1];
                    $sa *= ($sx >= 0 && $sy >= 0 && $sx < $sm[2] && $sy < $sm[3]) ? $sm[4][$sy * $sm[2] + $sx] : $sm[5];
                }
                if ($sa < 0.002) continue;
                if ($solido) { $r = $cr; $g = $cg; $b = $cb; }
                else {
                    $q = $pintor->at($px, $py);
                    $sa *= $q[3];
                    if ($sa < 0.002) continue;
                    $r = $q[0]; $g = $q[1]; $b = $q[2];
                }
                self::mezclar($R, $G, $B, $A, $i, $r, $g, $b, $sa, $bm);
            }
        }
    }

    /** Compone un píxel de forma $f y opacidad $o en una capa con knockout, fondo o forma que seguir. */
    public static function pixel(Capa $L, int $i, float $r, float $g, float $b, float $f, float $o, string $bm): void {
        if (!$L->ko) {
            $sa = $f * $o;
            self::mezclar($L->R, $L->G, $L->B, $L->A, $i, $r, $g, $b, $sa, $bm);
            if ($L->S !== null) $L->S[$i] += $sa * (1.0 - $L->S[$i]);
        } else {
            $R0 = $G0 = $B0 = $a0 = 0.0;
            if ($L->f0 !== null) { $R0 = $L->f0->R[$i]; $G0 = $L->f0->G[$i]; $B0 = $L->f0->B[$i]; $a0 = $L->f0->A[$i]; }
            if ($bm !== 'Normal' && $a0 > 0.0) {
                $m = self::fusion($bm, [$R0 / $a0, $G0 / $a0, $B0 / $a0], [$r, $g, $b]);
                $q = 1.0 - $a0;
                $r = $q * $r + $a0 * $m[0]; $g = $q * $g + $a0 * $m[1]; $b = $q * $b + $a0 * $m[2];
            }
            $k = 1.0 - $o; $n = 1.0 - $f;
            $L->R[$i] = $L->R[$i] * $n + $f * ($R0 * $k + $o * $r);
            $L->G[$i] = $L->G[$i] * $n + $f * ($G0 * $k + $o * $g);
            $L->B[$i] = $L->B[$i] * $n + $f * ($B0 * $k + $o * $b);
            $L->A[$i] = $L->A[$i] * $n + $f * ($a0 * $k + $o);
            if ($L->S !== null) $L->S[$i] = $L->S[$i] * $n + $f * $o;
        }
        if ($L->H !== null) $L->H[$i] += $f * (1.0 - $L->H[$i]);
    }

    /** Compone un píxel de origen (r,g,b) con alfa $sa sobre el píxel $i de la capa. */
    public static function mezclar(array &$R, array &$G, array &$B, array &$A, int $i, float $r, float $g, float $b, float $sa, string $bm): void {
        $k = 1.0 - $sa;
        if ($bm !== 'Normal') {
            $ab = $A[$i];
            if ($ab > 0.0) {
                $cb = [$R[$i] / $ab, $G[$i] / $ab, $B[$i] / $ab];
                $m = self::fusion($bm, $cb, [$r, $g, $b]);
                $q = 1.0 - $ab;
                $r = $q * $r + $ab * $m[0];
                $g = $q * $g + $ab * $m[1];
                $b = $q * $b + $ab * $m[2];
            }
        }
        $R[$i] = $R[$i] * $k + $sa * $r;
        $G[$i] = $G[$i] * $k + $sa * $g;
        $B[$i] = $B[$i] * $k + $sa * $b;
        $A[$i] = $A[$i] * $k + $sa;
    }

    // ------------------------------------------------------------------ modos de fusión
    private static function lum(array $c): float { return 0.3 * $c[0] + 0.59 * $c[1] + 0.11 * $c[2]; }

    private static function recortarColor(array $c): array {
        $l = self::lum($c);
        $n = min($c);
        $x = max($c);
        if ($n < 0.0) foreach ($c as $i => $v) $c[$i] = $l + ($v - $l) * $l / ($l - $n);
        if ($x > 1.0) foreach ($c as $i => $v) $c[$i] = $l + ($v - $l) * (1.0 - $l) / ($x - $l);
        return $c;
    }

    private static function fijarLum(array $c, float $l): array {
        $d = $l - self::lum($c);
        return self::recortarColor([$c[0] + $d, $c[1] + $d, $c[2] + $d]);
    }

    private static function sat(array $c): float { return max($c) - min($c); }

    private static function fijarSat(array $c, float $s): array {
        $idx = [0, 1, 2];
        usort($idx, fn($p, $q) => $c[$p] <=> $c[$q]);
        [$mn, $md, $mx] = $idx;
        $o = [0.0, 0.0, 0.0];
        if ($c[$mx] > $c[$mn]) {
            $o[$md] = ($c[$md] - $c[$mn]) * $s / ($c[$mx] - $c[$mn]);
            $o[$mx] = $s;
        }
        return $o;
    }

    private static function dura(float $b, float $s): float { return $s <= 0.5 ? 2 * $b * $s : $b + (2 * $s - 1) - $b * (2 * $s - 1); }

    private static function suave(float $b, float $s): float {
        if ($s <= 0.5) return $b - (1 - 2 * $s) * $b * (1 - $b);
        $d = $b <= 0.25 ? ((16 * $b - 12) * $b + 4) * $b : sqrt($b);
        return $b + (2 * $s - 1) * ($d - $b);
    }

    public static function fusion(string $bm, array $cb, array $cs): array {
        switch ($bm) {
            case 'Multiply': return [$cb[0] * $cs[0], $cb[1] * $cs[1], $cb[2] * $cs[2]];
            case 'Screen': return [$cb[0] + $cs[0] - $cb[0] * $cs[0], $cb[1] + $cs[1] - $cb[1] * $cs[1], $cb[2] + $cs[2] - $cb[2] * $cs[2]];
            case 'Difference': return [abs($cb[0] - $cs[0]), abs($cb[1] - $cs[1]), abs($cb[2] - $cs[2])];
            case 'Darken': return [min($cb[0], $cs[0]), min($cb[1], $cs[1]), min($cb[2], $cs[2])];
            case 'Lighten': return [max($cb[0], $cs[0]), max($cb[1], $cs[1]), max($cb[2], $cs[2])];
            case 'Exclusion': return [$cb[0] + $cs[0] - 2 * $cb[0] * $cs[0], $cb[1] + $cs[1] - 2 * $cb[1] * $cs[1], $cb[2] + $cs[2] - 2 * $cb[2] * $cs[2]];
            case 'HardLight': return [self::dura($cb[0], $cs[0]), self::dura($cb[1], $cs[1]), self::dura($cb[2], $cs[2])];
            case 'Overlay': return [self::dura($cs[0], $cb[0]), self::dura($cs[1], $cb[1]), self::dura($cs[2], $cb[2])];
            case 'SoftLight': return [self::suave($cb[0], $cs[0]), self::suave($cb[1], $cs[1]), self::suave($cb[2], $cs[2])];
            case 'ColorDodge': case 'ColorBurn':
                $o = [];
                for ($i = 0; $i < 3; $i++) {
                    $b = $cb[$i]; $s = $cs[$i];
                    if ($bm === 'ColorDodge') $o[] = $b <= 0.0 ? 0.0 : ($b >= 1.0 - $s ? 1.0 : $b / (1.0 - $s));
                    else $o[] = $b >= 1.0 ? 1.0 : (1.0 - $b >= $s ? 0.0 : 1.0 - (1.0 - $b) / $s);
                }
                return $o;
            case 'Luminosity': return self::fijarLum($cb, self::lum($cs));
            case 'Color': return self::fijarLum($cs, self::lum($cb));
            case 'Hue': return self::fijarLum(self::fijarSat($cs, self::sat($cb)), self::lum($cb));
            case 'Saturation': return self::fijarLum(self::fijarSat($cb, self::sat($cs)), self::lum($cb));
            default: return $cs;
        }
    }

    /** Compone la capa $g sobre $dst en la caja dada: el caso general de Interp::componer. */
    public static function capa(Capa $dst, Capa $g, float $alpha, string $bm, Recorte $rc, ?array $sm, int $x0, int $y0, int $x1, int $y1): void {
        $rc->listo();
        $R = &$dst->R; $G = &$dst->G; $B = &$dst->B; $A = &$dst->A;
        $especial = $dst->ko || $dst->S !== null || $dst->H !== null;
        $f0 = $g->S !== null ? $g->f0 : null;
        for ($y = $y0; $y < $y1; $y++) {
            $fg = ($y - $g->y0) * $g->w - $g->x0;
            $fd = ($y - $dst->y0) * $dst->w - $dst->x0;
            for ($x = $x0; $x < $x1; $x++) {
                $j = $fg + $x;
                $ag = $f0 !== null ? $g->S[$j] : $g->A[$j];
                if ($ag <= 0.0) continue;
                $m = $rc->m !== null ? $rc->m[($y - $rc->my0) * $rc->mw + $x - $rc->mx0] : 1.0;
                $o = $alpha;
                if ($sm !== null) {
                    $sx = $x - $sm[0]; $sy = $y - $sm[1];
                    $o *= ($sx >= 0 && $sy >= 0 && $sx < $sm[2] && $sy < $sm[3]) ? $sm[4][$sy * $sm[2] + $sx] : $sm[5];
                }
                if ($m * $o <= 0.0 && !$especial) continue;
                $ia = 1.0 / max($g->A[$j], 1e-9);
                $r = $g->R[$j] * $ia; $v = $g->G[$j] * $ia; $b = $g->B[$j] * $ia;
                if ($f0 !== null && ($a0 = $f0->A[$j]) > 0.0) {
                    // quita del color la parte del fondo, que ya está en la capa de fuera (ISO 32000, 11.4.8)
                    $k = $a0 / $ag - $a0;
                    $r = min(1.0, max(0.0, $r + ($r - $f0->R[$j] / $a0) * $k));
                    $v = min(1.0, max(0.0, $v + ($v - $f0->G[$j] / $a0) * $k));
                    $b = min(1.0, max(0.0, $b + ($b - $f0->B[$j] / $a0) * $k));
                }
                if ($especial) {
                    $h = $g->H !== null ? max($g->H[$j], $ag) : 1.0;
                    self::pixel($dst, $fd + $x, $r, $v, $b, $h * $m, $o * $ag / $h, $bm);
                } else self::mezclar($R, $G, $B, $A, $fd + $x, $r, $v, $b, $ag * $m * $o, $bm);
            }
        }
    }

    /** Lo que da un pintor en cada píxel de una caja, multiplicado por su alfa y por la máscara: los planos R, G, B y A en f32. */
    public static function muestras(mixed $p, ?array $sm, array $caja): string {
        [$x0, $y0, $x1, $y1] = $caja; $w = $x1 - $x0; $h = $y1 - $y0;
        $R = $G = $B = $A = '';
        for ($y = $y0; $y < $y1; $y++) {
            $r = $g = $b = $a = [];
            for ($x = $x0; $x < $x1; $x++) {
                if (is_array($p)) { $q = $p; $k = 1.0; } else { $q = $p->at($x, $y); $k = $q[3]; }
                if ($sm !== null) {
                    $sx = $x - $sm[0]; $sy = $y - $sm[1];
                    $k *= $sx >= 0 && $sy >= 0 && $sx < $sm[2] && $sy < $sm[3] ? $sm[4][$sy * $sm[2] + $sx] : $sm[5];
                }
                $r[] = $q[0] * $k; $g[] = $q[1] * $k; $b[] = $q[2] * $k; $a[] = $k;
            }
            $R .= pack('f*', ...$r); $G .= pack('f*', ...$g); $B .= pack('f*', ...$b); $A .= pack('f*', ...$a);
        }
        return $R . $G . $B . $A;
    }

    /** Copia en una capa lo que le toca de otra que la contiene. */
    public static function trozo(Capa $c, Capa $de): void {
        foreach (['R', 'G', 'B', 'A'] as $p) {
            $o = []; $a = $de->$p;
            for ($y = 0; $y < $c->h; $y++) for ($j = ($c->y0 + $y - $de->y0) * $de->w + $c->x0 - $de->x0, $n = $j + $c->w; $j < $n; $j++) $o[] = $a[$j];
            $c->$p = $o;
        }
    }

    /** De bytes RGB a los tres planos, de 0 a 1. */
    public static function planos(string $s, int $w, int $h): array {
        $R = $G = $B = array_fill(0, $w * $h, 0.0);
        $t = []; for ($i = 0; $i < 256; $i++) $t[$i] = $i / 255.0;
        for ($y = 0, $j = 0; $y < $h; $y++) {
            $f = unpack('C' . 3 * $w, $s, 3 * $w * $y);
            for ($x = 1, $n = 3 * $w; $x < $n; $x += 3, $j++) { $R[$j] = $t[$f[$x]]; $G[$j] = $t[$f[$x + 1]]; $B[$j] = $t[$f[$x + 2]]; }
        }
        return [$R, $G, $B];
    }

    /** El alfa de cada píxel de una capa, o su luminosidad sobre un fondo $f, pasados por una tabla de 4097 valores, si la hay. */
    public static function valores(Capa $capa, bool $lum, float $f, ?array $tabla): array {
        $n = $capa->w * $capa->h; $o = $capa->A;
        if ($lum) {
            $o = [];
            for ($i = 0; $i < $n; $i++) $o[] = 0.3 * $capa->R[$i] + 0.59 * $capa->G[$i] + 0.11 * $capa->B[$i] + (1.0 - $capa->A[$i]) * $f;
        }
        if ($tabla === null) return $o;
        $t = [];
        foreach ($o as $v) { $k = (int)($v * 4096 + 0.5); $t[] = $tabla[$k < 0 ? 0 : ($k > 4096 ? 4096 : $k)]; }
        return $t;
    }

    /** La cobertura de unas aristas por la de un recorte, en una caja de $bw x $bh. */
    public static function recorte(array $e, bool $eo, Recorte $rc, int $x0, int $y0, int $bw, int $bh): array {
        [$a, $rmin, $rmax] = self::acumular($e, $x0, $y0, $bw, $bh);
        $m = array_fill(0, $bw * $bh, 0.0);
        $stride = $bw + 2;
        for ($y = 0; $y < $bh; $y++) {
            $lo = $rmin[$y]; $hi = min($rmax[$y], $bw - 1);
            if ($rmax[$y] < 0) continue;
            $acc = 0.0;
            for ($x = $lo; $x <= $hi; $x++) {
                $acc += $a[$y * $stride + $x];
                $c = abs($acc);
                if ($eo) { $c = fmod($c, 2.0); if ($c > 1.0) $c = 2.0 - $c; } elseif ($c > 1.0) $c = 1.0;
                $v = $c;
                if ($rc->m !== null) $v *= $rc->m[($y0 + $y - $rc->my0) * $rc->mw + $x0 + $x - $rc->mx0];
                $m[$y * $bw + $x] = $v;
            }
        }
        return $m;
    }

    /** Un recorte menos otro, en una caja. */
    public static function menos(Recorte $rc, Recorte $r, int $x0, int $y0, int $x1, int $y1): array {
        $m = [];
        for ($y = $y0; $y < $y1; $y++) {
            $hay = $y >= $r->y0 && $y < $r->y1;
            $p = ($y - $r->my0) * $r->mw - $r->mx0; $q = ($y - $rc->my0) * $rc->mw - $rc->mx0;
            for ($x = $x0; $x < $x1; $x++) {
                $v = $rc->m !== null ? $rc->m[$q + $x] : 1.0;
                if ($hay && $x >= $r->x0 && $x < $r->x1) $v = max(0.0, $v - ($r->m !== null ? $r->m[$p + $x] : $v));
                $m[] = $v;
            }
        }
        return $m;
    }

    /** Llena $o con la textura $t, que ocupa la caja $bb ($bw x $bh) en el espacio al que lleva $inv: interpolación bilineal. */
    public static function textura(Capa $o, Capa $t, array $inv, array $bb, float $bw, float $bh): void {
        $x0 = $o->x0; $y0 = $o->y0; $w = $o->w; $h = $o->h;
        $W = $t->w; $H = $t->h; $W1 = $W - 1; $H1 = $H - 1;
        $kx = $W / $bw; $ky = $H / $bh;
        $ux = $inv[0] * $kx; $vx = $inv[1] * $ky; $uy = $inv[2] * $kx; $vy = $inv[3] * $ky;
        $R = $t->R; $G = $t->G; $B = $t->B; $A = $t->A;
        $oR = &$o->R; $oG = &$o->G; $oB = &$o->B; $oA = &$o->A;
        for ($y = 0, $i = 0; $y < $h; $y++) {
            $px = $x0 + 0.5; $py = $y0 + $y + 0.5;
            $u = $px * $ux + $py * $uy + ($inv[4] - $bb[0]) * $kx - 0.5; $v = $px * $vx + $py * $vy + ($inv[5] - $bb[1]) * $ky - 0.5;
            for ($x = 0; $x < $w; $x++, $i++, $u += $ux, $v += $vx) {
                if ($u < -2.0 || $v < -2.0 || $u > $W + 1.0 || $v > $H + 1.0) continue;
                $s = $u < 0.0 ? 0.0 : ($u > $W1 ? (float)$W1 : $u); $q = $v < 0.0 ? 0.0 : ($v > $H1 ? (float)$H1 : $v);
                $p = (int)$s; $j = (int)$q; $s -= $p; $q -= $j;
                $j00 = $j * $W + $p; $j10 = $p < $W1 ? $j00 + 1 : $j00; $d = $j < $H1 ? $W : 0;
                $j01 = $j00 + $d; $j11 = $j10 + $d;
                $w11 = $s * $q; $w10 = $s - $w11; $w01 = $q - $w11; $w00 = 1.0 - $s - $w01;
                $oA[$i] = $A[$j00] * $w00 + $A[$j10] * $w10 + $A[$j01] * $w01 + $A[$j11] * $w11;
                $oR[$i] = $R[$j00] * $w00 + $R[$j10] * $w10 + $R[$j01] * $w01 + $R[$j11] * $w11;
                $oG[$i] = $G[$j00] * $w00 + $G[$j10] * $w10 + $G[$j01] * $w01 + $G[$j11] * $w11;
                $oB[$i] = $B[$j00] * $w00 + $B[$j10] * $w10 + $B[$j01] * $w01 + $B[$j11] * $w11;
            }
        }
    }

    /** La capa a la mitad de resolución (los lados son potencias de dos). */
    public static function mitad(Capa $t): Capa {
        $w = max(1, $t->w >> 1); $h = max(1, $t->h >> 1); $W = $t->w;
        $dx = $t->w > 1 ? 1 : 0; $dy = $t->h > 1 ? $W : 0;
        $o = new Capa(0, 0, $w, $h);
        $o->fusion = $t->fusion;
        foreach (['R', 'G', 'B', 'A'] as $c) {
            $a = $t->$c; $b = [];
            for ($y = 0; $y < $h; $y++) for ($x = 0, $j = $y * 2 * $dy; $x < $w; $x++, $j += 1 + $dx) $b[] = ($a[$j] + $a[$j + $dx] + $a[$j + $dy] + $a[$j + $dx + $dy]) * 0.25;
            $o->$c = $b;
        }
        return $o;
    }

    /** Pone en una capa una imagen de su mismo tamaño, girada o en negativo si hace falta. */
    public static function reducida(Capa $o, array $s, bool $flipX, bool $flipY, bool $inv): void {
        $w = $o->w; $h = $o->h;
        for ($y = 0, $i = 0; $y < $h; $y++) {
            $f = ($flipY ? $h - 1 - $y : $y) * $w;
            for ($x = 0; $x < $w; $x++, $i++) {
                $j = 3 * ($f + ($flipX ? $w - 1 - $x : $x));
                $r = $s[$j]; $g = $s[$j + 1]; $b = $s[$j + 2];
                if ($inv) { $r = 1.0 - $r; $g = 1.0 - $g; $b = 1.0 - $b; }
                $o->R[$i] = $r; $o->G[$i] = $g; $o->B[$i] = $b; $o->A[$i] = 1.0;
            }
        }
    }

    /** Suma una fila de una imagen a las filas de salida que la piden; $cols: qué columnas entran en cada píxel. */
    public static function suma(array &$suma, array &$cuenta, array $filas, array $cols, string $r, int $ow, int $nc): void {
        foreach ($filas as $y) {
            $cuenta[$y]++;
            $base = $y * $ow * 3;
            if ($nc === 3) {
                for ($x = 0; $x < $ow; $x++) {
                    $o = $base + $x * 3;
                    foreach ($cols[$x] as $cc) {
                        $q = $cc * 3;
                        $suma[$o] += ord($r[$q]); $suma[$o + 1] += ord($r[$q + 1]); $suma[$o + 2] += ord($r[$q + 2]);
                    }
                }
            } else {
                for ($x = 0; $x < $ow; $x++) {
                    $o = $base + $x * 3;
                    foreach ($cols[$x] as $cc) { $v = ord($r[$cc]); $suma[$o] += $v; $suma[$o + 1] += $v; $suma[$o + 2] += $v; }
                }
            }
        }
    }

    /** Compone lo que ha ido juntando suma(). */
    public static function ponSuma(Capa $L, array $suma, array $cuenta, int $mc, array $caja, bool $inv, float $ca, Recorte $rc, ?array $sm, string $bm): void {
        [$ix0, $iy0, $ow, $oh] = $caja;
        $R = &$L->R; $G = &$L->G; $B = &$L->B; $A = &$L->A;
        for ($y = 0; $y < $oh; $y++) {
            $nm = $cuenta[$y] * $mc;
            if ($nm === 0) continue;
            $k = 1.0 / ($nm * 255.0);
            $fl = ($iy0 + $y - $L->y0) * $L->w - $L->x0 + $ix0;
            for ($x = 0; $x < $ow; $x++) {
                $o = ($y * $ow + $x) * 3;
                $r = $suma[$o] * $k; $g = $suma[$o + 1] * $k; $b = $suma[$o + 2] * $k;
                if ($inv) { $r = 1 - $r; $g = 1 - $g; $b = 1 - $b; }
                $sa = $ca;
                if ($rc->m !== null) $sa *= $rc->m[($iy0 + $y - $rc->my0) * $rc->mw + $ix0 + $x - $rc->mx0];
                if ($sm !== null) {
                    $qx = $ix0 + $x - $sm[0]; $qy = $iy0 + $y - $sm[1];
                    $sa *= ($qx >= 0 && $qy >= 0 && $qx < $sm[2] && $qy < $sm[3]) ? $sm[4][$qy * $sm[2] + $qx] : $sm[5];
                }
                self::mezclar($R, $G, $B, $A, $fl + $x, $r, $g, $b, $sa, $bm);
            }
        }
    }
}
