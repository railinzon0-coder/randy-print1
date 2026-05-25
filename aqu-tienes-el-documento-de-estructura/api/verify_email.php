<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

$user = require_user();
$code = clean_text($_POST['code'] ?? '');

$stmt = db()->prepare(
    'SELECT * FROM email_verifications
     WHERE user_id = ? AND code = ? AND used_at IS NULL AND expires_at > NOW()
     ORDER BY created_at DESC LIMIT 1'
);
$stmt->execute([$user['id'], $code]);
$verification = $stmt->fetch();

if (!$verification) {
    json_response(['ok' => false, 'message' => 'Codigo invalido o vencido.'], 422);
}

$pdo = db();
$pdo->beginTransaction();
$stmt = $pdo->prepare('UPDATE email_verifications SET used_at = NOW() WHERE id = ?');
$stmt->execute([$verification['id']]);
$stmt = $pdo->prepare('UPDATE users SET email_verified_at = NOW() WHERE id = ?');
$stmt->execute([$user['id']]);
$pdo->commit();

json_response(['ok' => true, 'message' => 'Correo verificado correctamente.']);
