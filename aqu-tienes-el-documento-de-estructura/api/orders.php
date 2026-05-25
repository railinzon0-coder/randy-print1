<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

$user = require_user();

if (in_array($user['role'], ['empleado', 'admin'], true)) {
    if ($user['role'] === 'admin') {
        $stmt = db()->query(
            'SELECT o.*, f.original_name
             FROM orders o
             LEFT JOIN order_files f ON f.order_id = o.id
             ORDER BY o.created_at DESC'
        );
    } else {
        $stmt = db()->prepare(
            'SELECT o.*, f.original_name
             FROM orders o
             LEFT JOIN order_files f ON f.order_id = o.id
             WHERE o.assigned_area = ? OR ? = "Caja"
             ORDER BY o.created_at DESC'
        );
        $stmt->execute([$user['area'], $user['area']]);
    }
} else {
    $stmt = db()->prepare(
        'SELECT o.*, f.original_name
         FROM orders o
         LEFT JOIN order_files f ON f.order_id = o.id
         WHERE o.customer_id = ?
         ORDER BY o.created_at DESC'
    );
    $stmt->execute([$user['id']]);
}

json_response(['ok' => true, 'orders' => $stmt->fetchAll()]);
