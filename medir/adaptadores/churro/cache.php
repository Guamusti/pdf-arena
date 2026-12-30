<?php
// Churro: llena la caché de opcache con su código. Lo lanza `churro.php --instalar` (ver Maquina::instalarCache).
declare(strict_types=1);

// Lo que sale de la caché no lo compila el JIT. Estos ficheros viven de sus bucles, y vale más compilarlos las pocas veces que hacen falta.
const SIN_CACHE = ['cache', 'churro', 'Pixeles', 'Pintores', 'Jbig2', 'Jpx', 'JpxPuro', 'Malla', 'Muestreada'];

foreach (glob(__DIR__ . '/*.php') as $f) if (!in_array(basename($f, '.php'), SIN_CACHE, true) && !opcache_compile_file($f)) exit(1);
