<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

session_start();

function json_response(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function current_user(): ?array
{
    if (empty($_SESSION['user_id'])) {
        return null;
    }

    $stmt = db()->prepare('SELECT id, name, email, role, area, email_verified_at FROM users WHERE id = ?');
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch();

    return $user ?: null;
}

function require_user(): array
{
    $user = current_user();
    if (!$user) {
        json_response(['ok' => false, 'message' => 'Debes iniciar sesion.'], 401);
    }

    return $user;
}

function require_employee(): array
{
    $user = require_user();
    if (!in_array($user['role'], ['empleado', 'admin'], true)) {
        json_response(['ok' => false, 'message' => 'Acceso solo para empleados.'], 403);
    }

    return $user;
}

function clean_text(string $value): string
{
    return trim(strip_tags($value));
}

function is_realish_name(string $name): bool
{
    $name = trim($name);
    $lower = mb_strtolower($name);
    $fake = ['test', 'prueba', 'demo', 'asdf', 'qwerty', 'fake', 'falso'];

    foreach ($fake as $word) {
        if (str_contains($lower, $word)) {
            return false;
        }
    }

    return mb_strlen($name) >= 5 && (count(preg_split('/\s+/', $name)) >= 2 || mb_strlen($name) >= 8);
}

function is_valid_customer_email(string $email): bool
{
    $email = strtolower(trim($email));
    $blocked = ['@example.com', '@test.com', '@demo.com'];

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        return false;
    }

    foreach ($blocked as $domain) {
        if (str_ends_with($email, $domain)) {
            return false;
        }
    }

    return !str_contains($email, 'correo.com');
}

function send_app_mail(string $to, string $subject, string $body, ?int $orderId = null): bool
{
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/plain; charset=UTF-8',
        'From: ' . APP_NAME . ' <no-reply@' . parse_url(APP_URL, PHP_URL_HOST) . '>',
    ];

    $sent = mail($to, $subject, $body, implode("\r\n", $headers));

    $stmt = db()->prepare(
        'INSERT INTO notifications (order_id, recipient_email, subject, body, sent_at, error_message)
         VALUES (?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([
        $orderId,
        $to,
        $subject,
        $body,
        $sent ? date('Y-m-d H:i:s') : null,
        $sent ? null : 'No se pudo enviar con mail(). Configura SMTP en el hosting.',
    ]);

    return $sent;
}

function product_catalog(): array
{
    return [
        'bond-bn' => ['name' => 'Copias blanco y negro', 'area' => 'Digital', 'price' => 3],
        'bond-color' => ['name' => 'Impresion full color', 'area' => 'Digital', 'price' => 12],
        'tarjetas' => ['name' => 'Tarjetas de presentacion', 'area' => 'Digital', 'price' => 8],
        'brochure' => ['name' => 'Brochures y flyers', 'area' => 'Digital', 'price' => 10],
        'opalina' => ['name' => 'Opalina', 'area' => 'Digital', 'price' => 9],
        'cartonite' => ['name' => 'Cartonite', 'area' => 'Digital', 'price' => 10],
        'hilo-blanco' => ['name' => 'Hilo blanco', 'area' => 'Digital', 'price' => 11],
        'hilo-crema' => ['name' => 'Hilo crema', 'area' => 'Digital', 'price' => 11],
        'plotter' => ['name' => 'Plotter papel', 'area' => 'Plotter', 'price' => 65],
        'banner' => ['name' => 'Banner', 'area' => 'Plotter', 'price' => 120],
        'vinil' => ['name' => 'Vinil adhesivo', 'area' => 'Plotter', 'price' => 140],
        'onevision' => ['name' => 'One Vision', 'area' => 'Plotter', 'price' => 160],
        'stickers' => ['name' => 'Stickers', 'area' => 'Terminacion', 'price' => 25],
        'coroplast' => ['name' => 'Coroplast', 'area' => 'Plotter', 'price' => 220],
        'sintra' => ['name' => 'Sintra PVC', 'area' => 'Plotter', 'price' => 260],
        'foamboard' => ['name' => 'Foamboard', 'area' => 'Plotter', 'price' => 230],
        'acrilico' => ['name' => 'Acrilico impreso', 'area' => 'Plotter', 'price' => 320],
        'laminado' => ['name' => 'Laminado', 'area' => 'Terminacion', 'price' => 35],
        'troquel' => ['name' => 'Troquelado', 'area' => 'Terminacion', 'price' => 45],
        'corte' => ['name' => 'Corte y refilado', 'area' => 'Terminacion', 'price' => 20],
        'diseno' => ['name' => 'Servicio de diseno', 'area' => 'Diseno', 'price' => 350],
    ];
}
