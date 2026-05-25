<?php
declare(strict_types=1);

require_once __DIR__ . '/../backend/helpers.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(['ok' => false, 'message' => 'Metodo no permitido.'], 405);
}

require_user();

$amount = max(0, (float)($_POST['amount'] ?? 0));
if ($amount <= 0) {
    json_response(['ok' => false, 'message' => 'Monto invalido.'], 422);
}

if (
    PAYMENT_MERCHANT_ID === 'TU_MERCHANT_ID' ||
    PAYMENT_PUBLIC_KEY === 'TU_PUBLIC_KEY' ||
    PAYMENT_PRIVATE_KEY === 'TU_PRIVATE_KEY'
) {
    json_response([
        'ok' => false,
        'message' => 'La pasarela de pago debe configurarse con CardNET, AZUL u otro proveedor bancario antes de cobrar tarjetas, Apple Pay o Google Pay.',
    ], 503);
}

json_response([
    'ok' => false,
    'message' => 'Conecta aqui la API de la pasarela bancaria seleccionada para generar el enlace de pago seguro.',
]);
