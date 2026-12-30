<?php
// Churro: funciones de tipo 0 (muestreadas). Fuera de la caché de opcache, como Pixeles: se evalúan miles de veces.
declare(strict_types=1);

final class Muestreada {
    public static function crear(Pdf $pdf, Stm $f, array $dom, array $ran, int $nin): array {
        $size = array_map(fn($v) => (int)$pdf->res($v), $pdf->res($f->d['Size']));
        $bps = (int)$pdf->res($f->d['BitsPerSample']);
        $nout = intdiv(count($ran), 2);
        $datos = $pdf->decodificar($f);
        $max = (2 ** $bps) - 1;
        $enc = isset($f->d['Encode']) ? array_map(fn($v) => (float)$pdf->res($v), $pdf->res($f->d['Encode'])) : null;
        $dec = isset($f->d['Decode']) ? array_map(fn($v) => (float)$pdf->res($v), $pdf->res($f->d['Decode'])) : $ran;
        $total = $nout;
        foreach ($size as $z) $total *= max(1, $z);
        if (!in_array($bps, [1, 2, 4, 8, 12, 16, 24, 32], true) || $nin > 8 || $total > 1 << 26) throw new RuntimeException('función de tipo 0 no soportada');
        $leer = function (int $i) use ($datos, $bps): float {
            $b = $i * $bps; $o = $b >> 3;
            if ($bps === 8) return (float)ord($datos[$o] ?? "\0");
            if ($bps < 8) return (float)((ord($datos[$o] ?? "\0") >> (8 - $bps - ($b & 7))) & ((1 << $bps) - 1));
            $v = 0;
            for ($k = 0, $q = ($b & 7) + $bps; $k * 8 < $q; $k++) $v = ($v << 8) | ord($datos[$o + $k] ?? "\0");
            return (float)(($v >> ($k * 8 - $q)) & ((1 << $bps) - 1));
        };
        if ($nin === 1) {
            // de una entrada, la que se usa casi siempre (degradados, colores de Separation): lo mismo de abajo, ya desarrollado
            [$d0, $d1] = $dom; $e0 = $enc[0] ?? 0.0; $e1 = $enc[1] ?? $size[0] - 1; $tope = $size[0] - 1;
            return [function (array $in) use ($d0, $d1, $e0, $e1, $tope, $leer, $nout, $dec, $max, $ran) {
                $x = min(max($in[0], $d0), $d1);
                $t = $d1 == $d0 ? $e0 : $e0 + ($x - $d0) * ($e1 - $e0) / ($d1 - $d0);
                $t = min(max($t, 0.0), $tope);
                $i = (int)floor($t); $fr = $t - $i; $i *= $nout; $w = 1.0 - $fr;
                $o = [];
                for ($j = 0; $j < $nout; $j++, $i++) {
                    $v = $w * $leer($i);
                    if ($fr > 0.0) $v += $fr * $leer($i + $nout);
                    $v = $dec[2 * $j] + $v / $max * ($dec[2 * $j + 1] - $dec[2 * $j]);
                    $o[] = min(max($v, $ran[2 * $j]), $ran[2 * $j + 1]);
                }
                return $o;
            }, $nin, $nout];
        }
        return [function (array $in) use ($dom, $size, $leer, $nin, $nout, $enc, $dec, $max, $ran) {
            // interpolación multilineal: las 2^n esquinas de la celda, cada una con su peso
            $esq = [[0, 1.0]];
            $paso = 1;
            for ($k = 0; $k < $nin; $k++) {
                $d0 = $dom[2 * $k]; $d1 = $dom[2 * $k + 1];
                $x = min(max($in[$k], $d0), $d1);
                $e0 = $enc[2 * $k] ?? 0.0; $e1 = $enc[2 * $k + 1] ?? $size[$k] - 1;
                $t = $d1 == $d0 ? $e0 : $e0 + ($x - $d0) * ($e1 - $e0) / ($d1 - $d0);
                $t = min(max($t, 0.0), $size[$k] - 1);
                $i0 = (int)floor($t); $fr = $t - $i0;
                $n = [];
                foreach ($esq as [$i, $w]) {
                    if ($fr < 1.0) $n[] = [$i + $i0 * $paso, $w * (1.0 - $fr)];
                    if ($fr > 0.0) $n[] = [$i + ($i0 + 1) * $paso, $w * $fr];
                }
                $esq = $n;
                $paso *= $size[$k];
            }
            $o = [];
            for ($j = 0; $j < $nout; $j++) {
                $v = 0.0;
                foreach ($esq as [$i, $w]) $v += $w * $leer($i * $nout + $j);
                $v = $dec[2 * $j] + $v / $max * ($dec[2 * $j + 1] - $dec[2 * $j]);
                $o[] = min(max($v, $ran[2 * $j]), $ran[2 * $j + 1]);
            }
            return $o;
        }, $nin, $nout];
    }
}
