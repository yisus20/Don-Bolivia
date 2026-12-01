<?php
/**
 * Don Bolivia — Configuración del backend PHP en hosting Apache
 *
 * Para cambiar la clave de administrador sin tocar este archivo,
 * crea un archivo `config.local.php` en esta misma carpeta con:
 *   <?php return ['admin_key' => 'tu-nueva-clave-segura'];
 */

$defaultConfig = [
    'admin_key' => 'donbolivia2025',
    'data_dir' => __DIR__ . '/data',
    'data_file' => __DIR__ . '/data/overrides.json',
    'upload_dir' => dirname(__DIR__) . '/uploads/productos',
    'upload_public_prefix' => '/uploads/productos',
    'max_upload_bytes' => 10 * 1024 * 1024, // 10 MB
];

$localConfigFile = __DIR__ . '/config.local.php';
if (is_file($localConfigFile)) {
    $local = include $localConfigFile;
    if (is_array($local)) {
        $defaultConfig = array_merge($defaultConfig, $local);
    }
}

return $defaultConfig;
