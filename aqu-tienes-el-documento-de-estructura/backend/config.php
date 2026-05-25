<?php
declare(strict_types=1);

const DB_HOST = 'localhost';
const DB_NAME = 'randy_print';
const DB_USER = 'TU_USUARIO_DB';
const DB_PASS = 'TU_PASSWORD_DB';

const APP_URL = 'https://tudominio.com';
const APP_NAME = 'Randy Print';
const EMPLOYEE_SECRET = 'CAMBIA-ESTA-CLAVE-INTERNA';

const AREA_ACCESS_CODES = [
  'Digital' => 'CAMBIA-DIGITAL',
  'Plotter' => 'CAMBIA-PLOTTER',
  'Terminacion' => 'CAMBIA-TERMINACION',
  'Diseno' => 'CAMBIA-DISENO',
  'Caja' => 'CAMBIA-CAJA',
];

const UPLOAD_DIR = __DIR__ . '/../uploads';
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;

const AREA_EMAILS = [
  'Digital' => 'digital@tudominio.com',
  'Plotter' => 'plotter@tudominio.com',
  'Terminacion' => 'terminacion@tudominio.com',
  'Diseno' => 'diseno@tudominio.com',
  'Caja' => 'caja@tudominio.com',
];

const PAYMENT_PROVIDER = 'CARDNET_OR_AZUL';
const PAYMENT_MERCHANT_ID = 'TU_MERCHANT_ID';
const PAYMENT_PUBLIC_KEY = 'TU_PUBLIC_KEY';
const PAYMENT_PRIVATE_KEY = 'TU_PRIVATE_KEY';
const PAYMENT_RETURN_URL = APP_URL . '/payment_success.html';
const PAYMENT_CANCEL_URL = APP_URL . '/pedido.html';
