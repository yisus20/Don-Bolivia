<?php
/**
 * Don Bolivia — API de catálogo (descuentos, ediciones, galerías de fotos)
 *
 * GET  /api/catalog.php  → Devuelve los overrides globales para todos los visitantes
 * POST /api/catalog.php  → Guarda cambios desde /admin (requiere header X-Admin-Key)
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
if ($_SERVER['REQUEST_METHOD'] === 'GET' || $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, OPTIONS');
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$config = require __DIR__ . '/config.php';
$dataDir = $config['data_dir'];
$dataFile = $config['data_file'];

function respond(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getHeaderKey(): string {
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

function readState(string $file): array {
    $empty = [
        'edits' => new stdClass(),
        'galleries' => new stdClass(),
        'customProducts' => [],
        'deletedIds' => [],
        'updatedAt' => null,
    ];
    if (!is_file($file)) {
        return $empty;
    }
    $raw = @file_get_contents($file);
    if ($raw === false || trim($raw) === '') {
        return $empty;
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        return $empty;
    }
    return [
        'edits' => isset($decoded['edits']) && is_array($decoded['edits']) ? $decoded['edits'] : new stdClass(),
        'galleries' => isset($decoded['galleries']) && is_array($decoded['galleries']) ? $decoded['galleries'] : new stdClass(),
        'customProducts' => isset($decoded['customProducts']) && is_array($decoded['customProducts']) ? array_values($decoded['customProducts']) : [],
        'deletedIds' => isset($decoded['deletedIds']) && is_array($decoded['deletedIds']) ? array_values($decoded['deletedIds']) : [],
        'updatedAt' => $decoded['updatedAt'] ?? null,
    ];
}

// ==========================================
// GET: Lectura pública para el catálogo
// ==========================================
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    respond(200, [
        'ok' => true,
        'server' => true,
        'data' => readState($dataFile),
    ]);
}

// ==========================================
// POST: Escritura protegida desde /admin
// ==========================================
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $providedKey = getHeaderKey();
    if ($providedKey === '' || !hash_equals((string)$config['admin_key'], $providedKey)) {
        respond(401, [
            'ok' => false,
            'error' => 'Clave de administrador incorrecta.',
        ]);
    }

    $rawBody = file_get_contents('php://input');
    if ($rawBody === false || trim($rawBody) === '') {
        respond(400, ['ok' => false, 'error' => 'Cuerpo de solicitud vacío.']);
    }

    $payload = json_decode($rawBody, true);
    if (!is_array($payload)) {
        respond(400, ['ok' => false, 'error' => 'JSON inválido.']);
    }

    if (!is_dir($dataDir)) {
        if (!@mkdir($dataDir, 0755, true) && !is_dir($dataDir)) {
            respond(500, ['ok' => false, 'error' => 'No se pudo crear la carpeta de datos en el servidor.']);
        }
    }

    $now = gmdate('c');
    $toSave = [
        'edits' => isset($payload['edits']) && is_array($payload['edits']) ? $payload['edits'] : new stdClass(),
        'galleries' => isset($payload['galleries']) && is_array($payload['galleries']) ? $payload['galleries'] : new stdClass(),
        'customProducts' => isset($payload['customProducts']) && is_array($payload['customProducts']) ? array_values($payload['customProducts']) : [],
        'deletedIds' => isset($payload['deletedIds']) && is_array($payload['deletedIds']) ? array_values($payload['deletedIds']) : [],
        'updatedAt' => $now,
    ];

    $encoded = json_encode($toSave, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if ($encoded === false) {
        respond(500, ['ok' => false, 'error' => 'No se pudo codificar los datos.']);
    }

    $tmpFile = $dataFile . '.tmp.' . bin2hex(random_bytes(4));
    if (@file_put_contents($tmpFile, $encoded, LOCK_EX) === false) {
        respond(500, ['ok' => false, 'error' => 'Sin permisos de escritura en api/data/.']);
    }

    if (!@rename($tmpFile, $dataFile)) {
        @unlink($tmpFile);
        respond(500, ['ok' => false, 'error' => 'No se pudo actualizar overrides.json.']);
    }

    respond(200, [
        'ok' => true,
        'updatedAt' => $now,
    ]);
}

respond(405, ['ok' => false, 'error' => 'Método no permitido.']);
