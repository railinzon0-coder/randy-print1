# Randy Print - despliegue real

## Requisitos del hosting

- PHP 8.1 o superior.
- MySQL/MariaDB.
- Dominio con HTTPS activo.
- Permiso de escritura para la carpeta `uploads/`.
- Correo saliente habilitado desde PHP `mail()` o SMTP del hosting.

## Pasos

1. Crea una base de datos MySQL en el hosting.
2. Importa `database.sql`.
3. Edita `backend/config.php`:
   - `DB_NAME`
   - `DB_USER`
   - `DB_PASS`
   - `APP_URL`
   - `EMPLOYEE_SECRET`
   - codigos de acceso por area en `AREA_ACCESS_CODES`
   - correos de cada area en `AREA_EMAILS`
   - el correo de `Caja`, porque ahi llegara cada pedido con los datos para registrar pago y comprobante
4. Sube todos los archivos al hosting.
5. Asegura que `uploads/` tenga permisos de escritura.
6. Prueba registro de cliente desde `acceso.html`.
7. Prueba crear pedido con archivo desde `pedido.html`.
8. Crea empleados usando `api/create_employee.php` desde una herramienta interna protegida o panel admin.
9. Prueba que el empleado vea solo su area, descargue archivo y cambie estado.
10. Confirma que el cliente reciba correo cuando el estado cambie.
11. Confirma que Caja reciba correo al crear cada pedido con cliente, producto, total, metodo de pago y archivo.

## Seguridad importante

- Cambia `EMPLOYEE_SECRET` antes de publicar.
- Crea un codigo unico para cada empleado desde el panel/admin interno.
- Cambia todos los codigos de area en `AREA_ACCESS_CODES` antes de publicar.
- Los clientes nunca se registran como empleados desde la pantalla normal.
- Los archivos subidos estan bloqueados por `uploads/.htaccess`; solo se descargan mediante `api/download_file.php`.

## Siguiente paso recomendado

Crear un panel admin visual para:

- crear empleados;
- asignar areas;
- ver todos los pedidos;
- configurar precios;
- configurar correos reales por sucursal y area.
