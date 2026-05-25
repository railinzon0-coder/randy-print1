CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  employee_code VARCHAR(80) NULL UNIQUE,
  role ENUM('cliente','empleado','admin') NOT NULL DEFAULT 'cliente',
  area ENUM('Digital','Plotter','Terminacion','Diseno','Caja','Admin') NULL,
  email_verified_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE email_verifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  code VARCHAR(12) NOT NULL,
  expires_at DATETIME NOT NULL,
  used_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  public_id VARCHAR(30) NOT NULL UNIQUE,
  customer_id INT NOT NULL,
  customer_email VARCHAR(190) NOT NULL,
  customer_name VARCHAR(160) NOT NULL,
  product_id VARCHAR(80) NOT NULL,
  product_name VARCHAR(160) NOT NULL,
  assigned_area ENUM('Digital','Plotter','Terminacion','Diseno','Caja') NOT NULL,
  branch ENUM('Principal 5to Centenario','Romulo Betancourt') NOT NULL,
  size_label VARCHAR(80) NOT NULL,
  finish_label VARCHAR(120) NOT NULL,
  quantity INT NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
  tax DECIMAL(10,2) NOT NULL DEFAULT 0,
  total DECIMAL(10,2) NOT NULL DEFAULT 0,
  receipt_type ENUM('Sin comprobante','Comprobante normal','Comprobante gubernamental') NOT NULL DEFAULT 'Sin comprobante',
  payment_method ENUM('Efectivo al retirar','Transferencia','Pago en tienda') NOT NULL DEFAULT 'Efectivo al retirar',
  payment_status ENUM('Pendiente de pago','Pagado','Validar pago') NOT NULL DEFAULT 'Pendiente de pago',
  priority ENUM('Normal','Urgente','Express') NOT NULL DEFAULT 'Normal',
  design_requested TINYINT(1) NOT NULL DEFAULT 0,
  design_brief TEXT NULL,
  plotter_width DECIMAL(10,2) NULL,
  plotter_height DECIMAL(10,2) NULL,
  status ENUM('Pendiente','En produccion','Listo','Validar pago','Cancelado') NOT NULL DEFAULT 'Pendiente',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id)
);

CREATE TABLE order_files (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(120) NOT NULL,
  size_bytes INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE order_status_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  changed_by INT NOT NULL,
  old_status VARCHAR(40) NOT NULL,
  new_status VARCHAR(40) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (changed_by) REFERENCES users(id)
);

CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NULL,
  recipient_email VARCHAR(190) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  sent_at DATETIME NULL,
  error_message TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL
);
