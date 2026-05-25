<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

$employee = require_employee();
$publicId = clean_text($_GET['public_id'] ?? '');

$stmt = db()->prepare(
    'SELECT o.*, f.original_name, f.stored_name, f.mime_type
     FROM orders o
     JOIN order_files f ON f.order_id = o.id
     WHERE o.public_id = ?'
);
$stmt->execute([$publicId]);
$file = $stmt->fetch();

if (!$file) {
    http_response_code(404);
    exit('Archivo no encontrado.');
}

if ($employee['role'] !== 'admin' && $employee['area'] !== $file['assigned_area'] && $employee['area'] !== 'Caja') {
    http_response_code(403);
    exit('No autorizado.');
}

$path = UPLOAD_DIR . '/' . $file['stored_name'];
if (!is_file($path)) {
    http_response_code(404);
    exit('Archivo no encontrado.');
}

header('Content-Type: ' . $file['mime_type']);
header('Content-Disposition: attachment; filename="' . basename($file['original_name']) . '"');
header('Content-Length: ' . filesize($path));
readfile($path);
