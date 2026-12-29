<?php
// Churro: imágenes en general: cualquier profundidad y espacio de color, /Decode, máscaras (/ImageMask, /SMask,
// /Mask por imagen o por clave de color) y cualquier matriz. Las enormes de 8 bits sin máscaras van por otro
// camino (Interp::imagen), que las reduce al vuelo sin tenerlas enteras en memoria.
declare(strict_types=1);

final class Imagen {
    public int $W, $H;
    public ?string $rgb = null;            // 3 bytes por píxel; null: plantilla (/ImageMask), que pinta el color actual
    public ?string $alfa = null;           // 1 byte por píxel, de tamaño $AW x $AH
    public int $AW = 0, $AH = 0;
    public float $fw = 0.0, $fh = 0.0;     // tamaño en muestras de $rgb: no es entero si se ha leído a un octavo
    public int $nRgb = -1, $nAlfa = -1, $nNc = 3;     // dónde las tiene Bloste, si se las ha quedado, y cuántos canales de color
    public function plantilla(): bool { return $this->rgb === null && $this->nRgb < 0; }

    /** @param array $csRes el diccionario /ColorSpace de los recursos */
    public static function crear(Pdf $pdf, Stm $im, array $csRes, bool $soloGris = false, int $prof = 0, ?Bloste $nat = null): self {
        $d = $im->d;
        $g = fn(string $k, string $c) => $pdf->res($d[$k] ?? ($im->mem !== null ? $d[$c] ?? null : null));
        $o = new self();
        $o->W = $W = (int)$g('Width', 'W');
        $o->H = $H = (int)$g('Height', 'H');
        if ($W < 1 || $H < 1 || $W > 1 << 26 || $H > 1 << 26 || $W * $H > 400000000) throw new RuntimeException('imagen de tamaño no soportado');
        $plantilla = $g('ImageMask', 'IM') === true;
        $dec = $g('Decode', 'D');
        $dec = is_array($dec) ? array_map(fn($v) => (float)$pdf->res($v), $dec) : null;
        $pdf->jpeg = null;
        $datos = $pdf->decodificar($im, $nat);
        $en = $pdf->enNat;
        if ($plantilla) {
            $inv = $dec !== null && ($dec[0] ?? 0.0) >= 0.5;
            $o->AW = $W; $o->AH = $H;
            $fila = intdiv($W + 7, 8);
            if ($nat !== null && $nat->cabe($W * $H + $fila * $H)) {
                $o->nAlfa = self::porTabla($nat, $en, $datos, $pdf->enLargo, $W, $H, 1, 1, $inv ? "\0\xff" : "\xff\0", true);
                return $o;
            }
            if ($en >= 0) $datos = $nat->trae($en, $pdf->enLargo);
            // cada byte de 8 muestras se expande con una tabla: 0 pinta (salvo /Decode [1 0])
            $t = [];
            for ($i = 0; $i < 256; $i++) { $s = ''; for ($k = 7; $k >= 0; $k--) $s .= ((($i >> $k) & 1) !== 0) === $inv ? "\xff" : "\0"; $t[$i] = $s; }
            $a = [];
            $nada = str_repeat("\0", $W);
            for ($y = 0; $y < $H; $y++) {
                $r = substr($datos, $y * $fila, $fila);
                if ($r === '') { $a[] = $nada; continue; }
                $s = '';
                foreach (unpack('C*', $r) as $b) $s .= $t[$b];
                $a[] = str_pad(substr($s, 0, $W), $W, "\0");
            }
            $o->alfa = implode('', $a);
            return $o;
        }
        $bpc = (int)($g('BitsPerComponent', 'BPC') ?? 8);
        $cv = $d['ColorSpace'] ?? ($im->mem !== null ? $d['CS'] ?? null : null);
        $jpeg = $pdf->jpeg;
        if ($jpeg !== null) { $bpc = 8; if ($jpeg[0] !== $W || $jpeg[1] !== $H) { $W = $o->W = $jpeg[0]; $H = $o->H = $jpeg[1]; } }
        $o->fw = (float)($jpeg[3] ?? $W); $o->fh = (float)($jpeg[4] ?? $H);
        if (!in_array($bpc, [1, 2, 4, 8, 16], true)) $bpc = 8;
        $cs = $cv !== null ? EspacioColor::crear($pdf, $cv, $csRes) : EspacioColor::porComponentes($jpeg[2] ?? 1);
        if ($jpeg !== null && $cs->n !== $jpeg[2]) $cs = EspacioColor::porComponentes($jpeg[2]);
        if ($cv === null && ($jpeg[6] ?? 0) === 18 && $jpeg[2] === 3) $datos = self::deYcc($datos);
        if (isset($jpeg[5])) { $o->alfa = $jpeg[5]; $o->AW = $W; $o->AH = $H; }
        $nc = max(1, $cs->n);
        $def = $cs->decode($bpc);
        if ($dec === null || count($dec) < 2 * $nc) $dec = $def;
        $fila = intdiv($W * $nc * $bpc + 7, 8);
        $clave = $soloGris ? null : $pdf->res($d['Mask'] ?? null);
        $rangos = is_array($clave) && count($clave) >= 2 * $nc ? array_map(fn($v) => (int)$pdf->res($v), $clave) : null;
        $directo = $bpc === 8 && $dec === $def && $rangos === null;
        // en gris, RGB, CMYK, Lab o CalRGB, de 8 o 16 bits: Bloste la pone como hace falta para pintarla
        $cab = $W * $H * $nc; $sm = $soloGris || $prof > 0 ? null : $pdf->res($d['SMask'] ?? null);
        $mate = $sm instanceof Stm ? $pdf->res($sm->d['Matte'] ?? null) : null;
        $mate = is_array($mate) && count($mate) === $nc && (int)$pdf->res($sm->d['Width'] ?? 0) === $W && (int)$pdf->res($sm->d['Height'] ?? 0) === $H ? array_map(fn($v) => (float)$pdf->res($v), $mate) : null;
        $una = $bpc === 8 || $bpc === 16 && $dec === $def && $rangos === null;
        if ($nat !== null && $una && ($cs->t === 'Gray' && $dec === $def || !$soloGris && in_array($cs->t, ['RGB', 'CMYK', 'Lab', 'Cal'], true))
            && ($en < 0 || $pdf->enLargo >= $cab * ($bpc >> 3)) && $nat->cabe(5 * $cab + 3 * $W * $H)) {
            if ($bpc === 16 && $en >= 0) $datos = $nat->trae($en, $pdf->enLargo);
            if ($bpc === 16 || $en < 0) $datos = str_pad(strlen($datos) > $cab * ($bpc >> 3) ? substr($datos, 0, $cab * ($bpc >> 3)) : $datos, $cab * ($bpc >> 3), "\0");
            if ($bpc === 16) $en = $nat->aOcho($datos, $cab); elseif ($en < 0) $en = $nat->sube($datos);
            if ($rangos !== null) { $o->nAlfa = $nat->porColor($en, $W * $H, $nc, $rangos); $o->AW = $W; $o->AH = $H; }
            if ($mate !== null && $dec === $def && $cs->t !== 'Lab') {
                self::conMascara($pdf, $o, $d, $clave, false, $nat);
                if ($o->alfa !== null) { $o->nAlfa = $nat->sube($o->alfa); $o->alfa = null; }
                $nat->sinMate($en, $W * $H, $nc, $o->nAlfa, array_map(fn($v) => 255.0 * $v, $mate));
            }
            if ($cs->t === 'Lab' || $cs->t === 'Cal') { $en = $nat->calibra($en, $W * $H, $cs->t === 'Lab', $cs->tablas($dec)); $nc = 3; }
            elseif ($dec !== $def || $nc === 4) { $en = $nat->convierte($en, $W * $H, $nc, $dec); $nc = 3; }
            $o->nNc = $nc; $o->nRgb = $en;
            return $o->nAlfa >= 0 ? $o : self::conMascara($pdf, $o, $d, $clave, $soloGris || $prof > 0, $nat);
        }
        $tabla = $nc === 1 && $bpc <= 8 && !($directo && $soloGris && $cs->t === 'Gray');
        $ya = $tabla ? $en : -1; $hay = $en >= 0 ? $pdf->enLargo : strlen($datos);
        if ($en >= 0 && !$tabla) $datos = $nat->trae($en, $hay);
        $rgb = []; $alfa = [];
        if ($tabla) {
            // de un componente: una tabla con lo que da cada byte entero
            $mk = (1 << $bpc) - 1; $q = $cs->convertir(range(0, $mk), $dec, $bpc); $una = [];
            for ($i = 0; $i <= $mk; $i++) $una[] = $soloGris ? chr((int)(0.3 * ord($q[3 * $i]) + 0.59 * ord($q[3 * $i + 1]) + 0.11 * ord($q[3 * $i + 2]) + 0.5)) : substr($q, 3 * $i, 3);
            if ($nat !== null && $nat->cabe(5 * $W * $H)) {
                if ($ya < 0) $ya = $nat->sube($datos);
                $o->nRgb = self::porTabla($nat, $ya, '', $hay, $W, $H, $bpc, $soloGris ? 1 : 3, implode('', $una)); $o->nNc = $soloGris ? 1 : 3;
                if ($rangos !== null) {
                    $z = ''; for ($v = 0; $v <= $mk; $v++) $z .= $v < $rangos[0] || $v > $rangos[1] ? "\xff" : "\0";
                    $o->nAlfa = self::porTabla($nat, $ya, '', $hay, $W, $H, $bpc, 1, $z); $o->AW = $W; $o->AH = $H;
                }
                return $o->nAlfa >= 0 && !($d['SMask'] ?? null) ? $o : self::conMascara($pdf, $o, $d, $clave, $soloGris || $prof > 0, $nat);
            }
            if ($ya >= 0) $datos = $nat->trae($ya, $hay);
            $t = [];
            for ($i = 0; $i < 256; $i++) { $z = ''; for ($k = 8 - $bpc; $k >= 0; $k -= $bpc) $z .= $una[($i >> $k) & $mk]; $t[chr($i)] = $z; }
            $largo = $W * ($soloGris ? 1 : 3);
            for ($y = 0, $ant = null, $z = ''; $y < $H; $y++) {
                $r = str_pad(substr($datos, $y * $fila, $fila), $fila, "\0");
                if ($r !== $ant) { $z = substr(strtr($r, $t), 0, $largo); $ant = $r; }
                $rgb[] = $z;
            }
            $o->rgb = implode('', $rgb);
            if ($rangos !== null) {
                $t = [];
                for ($i = 0; $i < 256; $i++) { $z = ''; for ($k = 8 - $bpc; $k >= 0; $k -= $bpc) { $v = ($i >> $k) & $mk; $z .= $v < $rangos[0] || $v > $rangos[1] ? "\xff" : "\0"; } $t[chr($i)] = $z; }
                for ($y = 0; $y < $H; $y++) $alfa[] = substr(strtr(str_pad(substr($datos, $y * $fila, $fila), $fila, "\0"), $t), 0, $W);
                $o->alfa = implode('', $alfa); $o->AW = $W; $o->AH = $H;
            }
            return self::conMascara($pdf, $o, $d, $clave, $soloGris || $prof > 0, $nat);
        }
        for ($y = 0; $y < $H; $y++) {
            $r = str_pad(substr($datos, $y * $fila, $fila), $fila, "\0");
            if ($directo && $cs->t === 'RGB') { $rgb[] = $r; continue; }
            if ($directo && $soloGris && $cs->t === 'Gray') { $rgb[] = $r; continue; }
            $v = self::muestras($r, $bpc, $W * $nc);
            if ($soloGris) {
                $s = $cs->convertir($v, $dec, $bpc);
                $q = '';
                for ($x = 0, $n = strlen($s); $x < $n; $x += 3) $q .= chr((int)(0.3 * ord($s[$x]) + 0.59 * ord($s[$x + 1]) + 0.11 * ord($s[$x + 2]) + 0.5));
                $rgb[] = $q;
                continue;
            }
            $rgb[] = $cs->convertir($v, $dec, $bpc);
            if ($rangos !== null) {
                $q = '';
                for ($x = 0, $p = 0; $x < $W; $x++) {
                    $tapa = true;
                    for ($k = 0; $k < $nc; $k++, $p++) if ($v[$p] < $rangos[2 * $k] || $v[$p] > $rangos[2 * $k + 1]) $tapa = false;
                    $q .= $tapa ? "\0" : "\xff";
                }
                $alfa[] = $q;
            }
        }
        $o->rgb = implode('', $rgb);
        if ($alfa) { $o->alfa = implode('', $alfa); $o->AW = $W; $o->AH = $H; }
        self::conMascara($pdf, $o, $d, $clave, $soloGris || $prof > 0, $nat);
        if ($mate !== null) self::sinMate($o, $cs->rgb($mate), $nat);
        return $o;
    }

    /** Quita de los colores el de /Matte, con el que ya venían mezclados: c = m + (c' - m) / alfa (ISO 32000-2, 11.6.5.2). */
    private static function sinMate(self $o, array $m, ?Bloste $nat): void {
        if ($nat !== null) $nat->suelta($o);
        if ($o->alfa === null || $o->AW !== $o->W || $o->AH !== $o->H) return;
        $s = [];
        for ($p = 0, $n = $o->W * $o->H; $p < $n; $p += 8192) {
            $c = array_values(unpack('C*', substr($o->rgb, 3 * $p, 24576)));
            foreach (array_values(unpack('C*', substr($o->alfa, $p, 8192))) as $i => $a) if ($a > 0 && $a < 255) for ($k = 0; $k < 3; $k++) {
                $q = 255.0 * $m[$k]; $c[3 * $i + $k] = (int)(max(0.0, min(255.0, $q + ($c[3 * $i + $k] - $q) * 255.0 / $a)) + 0.5);
            }
            $s[] = pack('C*', ...$c);
        }
        $o->rgb = implode('', $s);
    }

    /** sYCC, uno de los espacios que puede declarar un JPEG 2000. */
    private static function deYcc(string $s): string {
        $o = '';
        foreach (str_split($s, 30000) as $t) {
            $v = array_values(unpack('C*', $t)); $q = [];
            for ($i = 0, $n = count($v) - 2; $i < $n; $i += 3) {
                [$y, $b, $r] = [$v[$i], $v[$i + 1] - 128, $v[$i + 2] - 128];
                foreach ([$y + 1.402 * $r, $y - 0.344136 * $b - 0.714136 * $r, $y + 1.772 * $b] as $x) $q[] = (int)max(0, min(255, $x + 0.5));
            }
            $o .= pack('C*', ...$q);
        }
        return $o;
    }

    private static function conMascara(Pdf $pdf, self $o, array $d, mixed $clave, bool $esMascara, ?Bloste $nat): self {
        if ($esMascara) return $o;
        $sm = $pdf->res($d['SMask'] ?? null);
        if ($sm instanceof Stm) {
            $m = self::crear($pdf, $sm, [], true, 1, $nat);
            $o->alfa = $m->rgb; $o->nAlfa = $m->nRgb; $o->AW = $m->W; $o->AH = $m->H;
        } elseif ($clave instanceof Stm && $pdf->res($clave->d['ImageMask'] ?? null) !== true && isset($clave->d['ColorSpace'])) {
            $m = self::crear($pdf, $clave, [], true, 1, $nat);          // no es una plantilla sino una imagen en gris: vale como /SMask
            $o->alfa = $m->rgb; $o->nAlfa = $m->nRgb; $o->AW = $m->W; $o->AH = $m->H;
        } elseif ($clave instanceof Stm) {
            // una máscara explícita se lee como una plantilla: tapa donde la muestra vale 1
            $clave->d['ImageMask'] = true;
            $m = self::crear($pdf, $clave, [], false, 1, $nat);
            $o->alfa = $m->alfa; $o->nAlfa = $m->nAlfa; $o->AW = $m->W; $o->AH = $m->H;
        }
        return $o;
    }

    /** Las muestras empaquetadas de una imagen de un componente, por una tabla, en Bloste. $en: dónde están allí, o -1. */
    private static function porTabla(Bloste $nat, int $en, string $datos, int $hay, int $W, int $H, int $bpc, int $sale, string $tabla, bool $vacio = false): int {
        $cab = intdiv($W * $bpc + 7, 8) * $H;
        if ($en < 0) { $hay = strlen($datos); $en = $nat->sube($hay > $cab ? substr($datos, 0, $cab) : $datos); }
        return $nat->expande($en, min($hay, $cab), $W, $H, $bpc, $sale, $tabla, $vacio);
    }

    /** Una fila de muestras de $bpc bits como enteros. */
    private static function muestras(string $r, int $bpc, int $n): array {
        if ($bpc === 8) return array_slice(array_values(unpack('C*', $r)), 0, $n);
        if ($bpc === 16) return array_slice(array_values(unpack('n*', $r)), 0, $n);
        $o = [];
        $mk = (1 << $bpc) - 1;
        foreach (unpack('C*', $r) as $b) for ($k = 8 - $bpc; $k >= 0; $k -= $bpc) $o[] = ($b >> $k) & $mk;
        return array_slice($o, 0, $n);
    }
}
