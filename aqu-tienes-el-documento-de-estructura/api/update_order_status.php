<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

$employee = require_employee();
$publicId = clean_text($_POST['public_id'] ?? '');
$newStatus = clean_text($_POST['status'] ?? '');
$allowed = ['Pendiente', 'En produccion', 'Listo', 'Validar pago', 'Cancelado'];

if (!in_array($newStatus, $allowed, true)) {
    json_response(['ok' => false, 'message' => 'Estado invalido.'], 422);
}

$stmt = db()->prepare('SELECT * FROM orders WHERE public_id = ?');
$stmt->execute([$publicId]);
$order = $stmt->fetch();

if (!$order) {
    json_response(['ok' => false, 'message' => 'Pedido no encontrado.'], 404);
}

if ($employee['role'] !== 'admin' && $employee['area'] !== $order['assigned_area'] && $employee['area'] !== 'Caja') {
    json_response(['ok' => false, 'message' => 'Este pedido no pertenece a tu area.'], 403);
}

$oldStatus = $order['status'];

$stmt = db()->prepare('UPDATE orders SET status = ? WHERE id = ?');
$stmt->execute([$newStatus, $order['id']]);

$stmt = db()->prepare('INSERT INTO order_status_history (order_id, changed_by, old_status, new_status) VALUES (?, ?, ?, ?)');
$stmt->execute([$order['id'], $employee['id'], $oldStatus, $newStatus]);

$subject = match ($newStatus) {
    'En produccion' => "Tu pedido {$publicId} ya esta en produccion",
    'Listo' => "Tu pedido {$publicId} esta listo",
    'Validar pago' => "Necesitamos validar el pago de tu pedido {$publicId}",
    default => "Actualizacion de tu pedido {$publicId}",
};

$body = "Hola {$order['customer_name']}, tu pedido {$publicId} ({$order['product_name']}) cambio a estado: {$newStatus}. Sucursal: {$order['branch']}.";
send_app_mail($order['customer_email'], $subject, $body, (int)$order['id']);

json_response(['ok' => true, 'message' => 'Estado actualizado y cliente notificado por correo.']);
