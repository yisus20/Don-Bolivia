<?php
/**
 * Don Bolivia — Subida de imágenes de productos al propio hosting
 *
 * POST /api/upload.php (header X-Admin-Key)
 *   - Multipart form-data: campo `file` + opcional `slug`
 *   - O JSON: { "dataUrl": "data:image/webp;base64,...", "slug": "sire-v5" }
 *
 * Devuelve: { "ok": true, "url": "/uploads/productos/..." }
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método no permitido.']);
    exit;
}

$config = require __DIR__ . '/config.php';

function respondUpload(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getUploadHeaderKey(): string {
    if (!empty($_SERVER['HTTP_X_ADMIN_KEY'])) {
        return trim((string)$_SERVER['HTTP_X_ADMIN_KEY']);
    }
    if (function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) {
            if (strtolower((string)$k) === 'x-admin-key') {
                return trim((string)$v);
            }
        }
    }
    return '';
}

$providedKey = getUploadHeaderKey();
if ($providedKey === '' || !hash_equals((string)$config['admin_key'], $providedKey)) {
    respondUpload(401, ['ok' => false, 'error' => 'Clave de administrador incorrecta.']);
}

$uploadDir = $config['upload_dir'];
$publicPrefix = rtrim($config['upload_public_prefix'], '/');
$maxBytes = (int)$config['max_upload_bytes'];

if (!is_dir($uploadDir)) {
    if (!@mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
        respondUpload(500, ['ok' => false, 'error' => 'No se pudo crear la carpeta uploads/productos/.']);
    }
}

$allowedMimes = [
    'image/webp' => 'webp',
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/gif' => 'gif',
];

function sanitizeSlug(string $raw): string {
    $clean = strtolower(preg_replace('/[^a-zA-Z0-9_-]+/', '-', $raw));
    $clean = trim($clean, '-');
    return $clean !== '' ? substr($clean, 0, 50) : 'producto';
}

$bytes = null;
$slug = 'producto';

if (!empty($_FILES['file']) && isset($_FILES['file']['tmp_name']) && is_uploaded_file($_FILES['file']['tmp_name'])) {
    if ($_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        respondUpload(400, ['ok' => false, 'error' => 'Error al recibir el archivo subido.']);
    }
    if ((int)$_FILES['file']['size'] > $maxBytes) {
        respondUpload(413, ['ok' => false, 'error' => 'La imagen supera el límite de 10 MB.']);
    }
    $bytes = @file_get_contents($_FILES['file']['tmp_name']);
    if (!empty($_POST['slug'])) {
        $slug = sanitizeSlug((string)$_POST['slug']);
    }
} else {
    $rawBody = file_get_contents('php://input');
    $json = $rawBody ? json_decode($rawBody, true) : null;
    if (is_array($json) && !empty($json['dataUrl']) && is_string($json['dataUrl'])) {
        if (!preg_match('/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/s', $json['dataUrl'], $m)) {
            respondUpload(400, ['ok' => false, 'error' => 'Formato de imagen base64 inválido.']);
        }
        $bytes = base64_decode($m[2], true);
        if ($bytes === false) {
            respondUpload(400, ['ok' => false, 'error' => 'No se pudo decodificar la imagen.']);
        }
        if (strlen($bytes) > $maxBytes) {
            respondUpload(413, ['ok' => false, 'error' => 'La imagen supera el límite de 10 MB.']);
        }
        if (!empty($json['slug'])) {
            $slug = sanitizeSlug((string)$json['slug']);
        }
    }
}

if ($bytes === null || $bytes === '') {
    respondUpload(400, ['ok' => false, 'error' => 'No se envió ninguna imagen.']);
}

// Validate real image binary content
$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = $finfo->buffer($bytes);
if (!$mime || !isset($allowedMimes[$mime])) {
    respondUpload(400, ['ok' => false, 'error' => 'Tipo de archivo no permitido. Usa JPG, PNG o WebP.']);
}

$ext = $allowedMimes[$mime];
$filename = sprintf('%s-%d-%s.%s', $slug, time(), bin2hex(random_bytes(4)), $ext);
$destPath = $uploadDir . '/' . $filename;

if (@file_put_contents($destPath, $bytes, LOCK_EX) === false) {
    respondUpload(500, ['ok' => false, 'error' => 'No se pudo guardar la imagen en el servidor.']);
}

respondUpload(200, [
    'ok' => true,
    'url' => $publicPrefix . '/' . $filename,
]);
