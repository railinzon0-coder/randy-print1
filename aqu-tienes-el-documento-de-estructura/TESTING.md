# Pruebas antes de subir Randy Print

## Probar en esta computadora

Abre:

`http://127.0.0.1:4173/acceso.html`

En `localhost` y `127.0.0.1`, la pagina trabaja en modo demo para que puedas probar sin PHP ni MySQL.

## Flujo cliente

1. Entra a `acceso.html`.
2. Escribe un nombre real, por ejemplo `Juan Perez`.
3. Escribe un correo real con formato valido.
4. Pulsa `Crear cuenta` o `Iniciar sesion`.
5. En `pedido.html`, selecciona producto, sucursal, cantidad, pago y sube un archivo.
6. Pulsa `Enviar pedido y notificar`.
7. El pedido queda guardado en el navegador para verlo en empleados.

## Flujo empleados

1. Pulsa `Salir`.
2. Abre `empleados.html`.
3. Te enviara a acceso interno.
4. Usa un nombre y correo valido.
5. En `Codigo de empleado`, puedes usar:

`EMP-1001`

6. Selecciona tu area y usa uno de estos codigos de area:

- Digital: `DIG-2026`
- Plotter: `PLO-2026`
- Terminacion: `TER-2026`
- Diseno: `DIS-2026`
- Caja: `CAJ-2026`

7. Entra al panel.
8. Solo veras la cola del area autorizada.
9. En cada orden puedes descargar el archivo y cambiar estado.
10. Al cambiar estado aparece la notificacion de correo que recibira el cliente.

## Flujo caja

1. En empleados, elige `Caja`.
2. Debe aparecer el registro de pago con metodo, estado y total.
3. En produccion real, Caja tambien recibe un correo al crearse el pedido.

## Probar en hosting real

En hosting, la pagina deja el modo demo y usa:

- `api/register.php`
- `api/login.php`
- `api/create_order.php`
- `api/orders.php`
- `api/download_file.php`
- `api/update_order_status.php`

Antes de subir, configura `backend/config.php` e importa `database.sql`.
