<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

$email = strtolower(clean_text($_POST['email'] ?? ''));
$password = (string)($_POST['password'] ?? '');
$employeeCode = (string)($_POST['employee_code'] ?? '');
$selectedArea = clean_text($_POST['selected_area'] ?? '');
$areaCode = (string)($_POST['area_code'] ?? '');

$stmt = db()->prepare('SELECT * FROM users WHERE email = ?');
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    json_response(['ok' => false, 'message' => 'Correo o contraseña incorrectos.'], 401);
}

if (in_array($user['role'], ['empleado', 'admin'], true)) {
    if (empty($user['employee_code']) || !hash_equals((string)$user['employee_code'], $employeeCode)) {
        json_response(['ok' => false, 'message' => 'Codigo de empleado incorrecto.'], 403);
    }

    if ($user['role'] !== 'admin' && $selectedArea !== $user['area']) {
        json_response(['ok' => false, 'message' => 'No tienes permiso para entrar a esa area.'], 403);
    }

    if (!isset(AREA_ACCESS_CODES[$selectedArea]) || !hash_equals(AREA_ACCESS_CODES[$selectedArea], $areaCode)) {
        json_response(['ok' => false, 'message' => 'Codigo del area incorrecto.'], 403);
    }
}

$_SESSION['user_id'] = (int)$user['id'];

json_response([
    'ok' => true,
    'user' => [
        'name' => $user['name'],
        'email' => $user['email'],
        'role' => $user['role'],
        'area' => $user['area'],
    ],
]);
