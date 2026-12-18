CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL CHECK (price >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, category, price) VALUES
('Wireless Mouse', 'Accessories', 799.00),
('Mechanical Keyboard', 'Accessories', 3499.00),
('27 inch Monitor', 'Displays', 15999.00),
('USB-C Hub', 'Accessories', 1299.00),
('Webcam HD', 'Electronics', 2499.00),
('Laptop Stand', 'Accessories', 1599.00),
('24 inch Monitor', 'Displays', 9999.00),
('Bluetooth Speaker', 'Audio', 2999.00),
('Headphones', 'Audio', 4599.00),
('External SSD 1TB', 'Storage', 7999.00);
