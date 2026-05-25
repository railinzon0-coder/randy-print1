<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

$user = require_user();
if ($user['role'] !== 'cliente') {
    json_response(['ok' => false, 'message' => 'Solo clientes pueden crear pedidos.'], 403);
}

$productId = clean_text($_POST['product_id'] ?? '');
$catalog = product_catalog();
$allowedAreas = ['Digital', 'Plotter', 'Terminacion', 'Diseno', 'Caja'];
if (isset($catalog[$productId])) {
    $product = $catalog[$productId];
} else {
    $postedName = clean_text($_POST['product_name'] ?? '');
    $postedArea = clean_text($_POST['assigned_area'] ?? '');
    $postedPrice = max(0, (float)($_POST['unit_price'] ?? 0));
    if ($postedName === '' || !in_array($postedArea, $allowedAreas, true)) {
        json_response(['ok' => false, 'message' => 'Producto invalido.'], 422);
    }
    $product = ['name' => $postedName, 'area' => $postedArea, 'price' => $postedPrice];
}
$branch = clean_text($_POST['branch'] ?? '');
$allowedBranches = ['Principal 5to Centenario', 'Romulo Betancourt'];

if (!in_array($branch, $allowedBranches, true)) {
    json_response(['ok' => false, 'message' => 'Sucursal invalida.'], 422);
}

if (!is_dir(UPLOAD_DIR)) {
    mkdir(UPLOAD_DIR, 0755, true);
}

$quantity = max(1, (int)($_POST['quantity'] ?? 1));
$sizeLabel = clean_text($_POST['size_label'] ?? 'Personalizado');
$finishLabel = clean_text($_POST['finish_label'] ?? 'Sin acabado');
$subtotal = max(0, (float)($_POST['subtotal'] ?? 0));
$tax = max(0, (float)($_POST['tax'] ?? 0));
$total = max(0, (float)($_POST['total'] ?? 0));
$receiptType = clean_text($_POST['receipt_type'] ?? 'Sin comprobante');
$allowedReceipts = ['Sin comprobante', 'Comprobante normal', 'Comprobante gubernamental'];
if (!in_array($receiptType, $allowedReceipts, true)) {
    json_response(['ok' => false, 'message' => 'Tipo de comprobante invalido.'], 422);
}
$plotterWidth = $_POST['plotter_width'] !== '' ? (float)$_POST['plotter_width'] : null;
$plotterHeight = $_POST['plotter_height'] !== '' ? (float)$_POST['plotter_height'] : null;
$priority = clean_text($_POST['priority'] ?? 'Normal');
$allowedPriority = ['Normal', 'Urgente', 'Express'];
if (!in_array($priority, $allowedPriority, true)) {
    json_response(['ok' => false, 'message' => 'Prioridad invalida.'], 422);
}
$designRequested = (int)($_POST['design_requested'] ?? 0) === 1;
$designBrief = clean_text($_POST['design_brief'] ?? '');
$assignedArea = $designRequested ? 'Diseno' : $product['area'];
$paymentMethod = clean_text($_POST['payment_method'] ?? 'Efectivo al retirar');
$allowedPayments = ['Efectivo al retirar', 'Transferencia', 'Pago en tienda'];
if (!in_array($paymentMethod, $allowedPayments, true)) {
    json_response(['ok' => false, 'message' => 'Metodo de pago invalido.'], 422);
}
$paymentStatus = $paymentMethod === 'Transferencia' ? 'Validar pago' : 'Pendiente de pago';
$publicId = 'RP-' . date('ymd') . '-' . random_int(1000, 9999);

$hasArtFile = !empty($_FILES['art_file']) && $_FILES['art_file']['error'] === UPLOAD_ERR_OK;
if (!$hasArtFile && !$designRequested) {
    json_response(['ok' => false, 'message' => 'Debes subir tu arte o solicitar servicio de diseno.'], 422);
}

if ($hasArtFile && $_FILES['art_file']['size'] > MAX_UPLOAD_BYTES) {
    json_response(['ok' => false, 'message' => 'El archivo supera el limite permitido.'], 422);
}

$pdo = db();
$pdo->beginTransaction();

$stmt = $pdo->prepare(
    'INSERT INTO orders (public_id, customer_id, customer_email, customer_name, product_id, product_name, assigned_area, branch, size_label, finish_label, quantity, subtotal, tax, total, receipt_type, payment_method, payment_status, priority, design_requested, design_brief, plotter_width, plotter_height)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
);
$stmt->execute([
    $publicId,
    $user['id'],
    $user['email'],
    $user['name'],
    $productId,
    $product['name'],
    $assignedArea,
    $branch,
    $sizeLabel,
    $finishLabel,
    $quantity,
    $subtotal,
    $tax,
    $total,
    $receiptType,
    $paymentMethod,
    $paymentStatus,
    $priority,
    $designRequested ? 1 : 0,
    $designBrief ?: null,
    $plotterWidth,
    $plotterHeight,
]);

$orderId = (int)$pdo->lastInsertId();

$uploadedNames = [];
if ($hasArtFile) {
    $originalName = basename($_FILES['art_file']['name']);
    $storedName = $publicId . '-' . bin2hex(random_bytes(8)) . '-' . preg_replace('/[^A-Za-z0-9._-]/', '_', $originalName);
    $target = UPLOAD_DIR . '/' . $storedName;
    move_uploaded_file($_FILES['art_file']['tmp_name'], $target);
    $stmt = $pdo->prepare('INSERT INTO order_files (order_id, original_name, stored_name, mime_type, size_bytes) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$orderId, $originalName, $storedName, $_FILES['art_file']['type'] ?: 'application/octet-stream', $_FILES['art_file']['size']]);
    $uploadedNames[] = $originalName;
}

if (!empty($_FILES['idea_files']['name']) && is_array($_FILES['idea_files']['name'])) {
    foreach ($_FILES['idea_files']['name'] as $index => $name) {
        if ($_FILES['idea_files']['error'][$index] !== UPLOAD_ERR_OK || $_FILES['idea_files']['size'][$index] > MAX_UPLOAD_BYTES) {
            continue;
        }
        $originalName = basename($name);
        $storedName = $publicId . '-idea-' . bin2hex(random_bytes(8)) . '-' . preg_replace('/[^A-Za-z0-9._-]/', '_', $originalName);
        $target = UPLOAD_DIR . '/' . $storedName;
        move_uploaded_file($_FILES['idea_files']['tmp_name'][$index], $target);
        $stmt = $pdo->prepare('INSERT INTO order_files (order_id, original_name, stored_name, mime_type, size_bytes) VALUES (?, ?, ?, ?, ?)');
        $stmt->execute([$orderId, $originalName, $storedName, $_FILES['idea_files']['type'][$index] ?: 'application/octet-stream', $_FILES['idea_files']['size'][$index]]);
        $uploadedNames[] = $originalName;
    }
}

$pdo->commit();

$areaEmail = AREA_EMAILS[$assignedArea] ?? null;
if ($areaEmail) {
    send_app_mail($areaEmail, "Nuevo pedido {$publicId} para {$assignedArea}", "Hay un nuevo pedido: {$product['name']} en {$branch}. Prioridad: {$priority}.", $orderId);
}

foreach (AREA_EMAILS as $areaName => $email) {
    if ($areaName === $assignedArea || $areaName === 'Caja') {
        continue;
    }
    send_app_mail($email, "Notificacion general: llego pedido {$publicId}", "Ha llegado un nuevo pedido a Randy Print. Area asignada: {$assignedArea}. Retiro: {$branch}.", $orderId);
}

$cashierEmail = AREA_EMAILS['Caja'] ?? null;
if ($cashierEmail) {
    $cashierBody = "Nuevo pedido para registrar en caja:\n\n"
        . "Pedido: {$publicId}\n"
        . "Cliente: {$user['name']}\n"
        . "Correo: {$user['email']}\n"
        . "Sucursal: {$branch}\n"
        . "Producto: {$product['name']}\n"
        . "Area asignada: {$assignedArea}\n"
        . "Cantidad: {$quantity}\n"
        . "Tamano: {$sizeLabel}\n"
        . "Acabado: {$finishLabel}\n"
        . "Total: RD$ " . number_format($total, 2) . "\n"
        . "Subtotal: RD$ " . number_format($subtotal, 2) . "\n"
        . "Impuesto: RD$ " . number_format($tax, 2) . "\n"
        . "Comprobante: {$receiptType}\n"
        . "Prioridad: {$priority}\n"
        . "Solicita diseno: " . ($designRequested ? 'Si' : 'No') . "\n"
        . "Descripcion diseno: " . ($designBrief ?: 'No aplica') . "\n"
        . "Metodo de pago: {$paymentMethod}\n"
        . "Estado de pago: {$paymentStatus}\n"
        . "Archivos: " . (count($uploadedNames) ? implode(', ', $uploadedNames) : 'Sin archivo final') . "\n";
    send_app_mail($cashierEmail, "Caja: registrar pedido {$publicId}", $cashierBody, $orderId);
}

send_app_mail($user['email'], "Recibimos tu pedido {$publicId}", "Tu pedido fue recibido y asignado a {$assignedArea}.", $orderId);

json_response(['ok' => true, 'public_id' => $publicId, 'assigned_area' => $assignedArea]);
