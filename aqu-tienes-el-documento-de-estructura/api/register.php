<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

$name = clean_text($_POST['name'] ?? '');
$email = strtolower(clean_text($_POST['email'] ?? ''));
$password = (string)($_POST['password'] ?? '');

if (!is_realish_name($name)) {
    json_response(['ok' => false, 'message' => 'Escribe un nombre real: nombre y apellido o empresa.'], 422);
}

if (!is_valid_customer_email($email)) {
    json_response(['ok' => false, 'message' => 'Escribe un correo real y valido.'], 422);
}

if (strlen($password) < 8) {
    json_response(['ok' => false, 'message' => 'La contraseña debe tener al menos 8 caracteres.'], 422);
}

$hash = password_hash($password, PASSWORD_DEFAULT);

try {
    $stmt = db()->prepare('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, "cliente")');
    $stmt->execute([$name, $email, $hash]);
    $userId = (int)db()->lastInsertId();
} catch (PDOException $error) {
    json_response(['ok' => false, 'message' => 'Ese correo ya esta registrado.'], 409);
}

$code = (string)random_int(100000, 999999);
$stmt = db()->prepare('INSERT INTO email_verifications (user_id, code, expires_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 20 MINUTE))');
$stmt->execute([$userId, $code]);

send_app_mail($email, 'Verifica tu cuenta Randy Print', "Tu codigo de verificacion es: {$code}");

$_SESSION['user_id'] = $userId;

json_response(['ok' => true, 'message' => 'Cuenta creada. Revisa tu correo para verificarla.']);
