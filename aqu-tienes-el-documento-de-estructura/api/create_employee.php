<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

$secret = (string)($_POST['employee_secret'] ?? '');
if ($secret !== EMPLOYEE_SECRET) {
    json_response(['ok' => false, 'message' => 'No autorizado.'], 403);
}

$name = clean_text($_POST['name'] ?? '');
$email = strtolower(clean_text($_POST['email'] ?? ''));
$password = (string)($_POST['password'] ?? '');
$area = clean_text($_POST['area'] ?? '');
$employeeCode = clean_text($_POST['employee_code'] ?? '');
$allowed = ['Digital', 'Plotter', 'Terminacion', 'Diseno', 'Caja', 'Admin'];

if (!is_realish_name($name) || !is_valid_customer_email($email) || strlen($password) < 8 || strlen($employeeCode) < 4 || !in_array($area, $allowed, true)) {
    json_response(['ok' => false, 'message' => 'Datos invalidos para crear empleado.'], 422);
}

$role = $area === 'Admin' ? 'admin' : 'empleado';
$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = db()->prepare('INSERT INTO users (name, email, password_hash, employee_code, role, area, email_verified_at) VALUES (?, ?, ?, ?, ?, ?, NOW())');
$stmt->execute([$name, $email, $hash, $employeeCode, $role, $area]);

json_response(['ok' => true, 'message' => 'Empleado creado correctamente.']);
