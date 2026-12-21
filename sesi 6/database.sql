-- Buat database e-commerce
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Hapus tabel lama jika ingin reset ulang (urutan child ke parent)
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

-- 1a. Tabel products
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_produk VARCHAR(150) NOT NULL,
  harga INT NOT NULL,
  deskripsi TEXT,
  stok INT NOT NULL DEFAULT 0
);

-- 1b. Tabel users
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

-- 1c. Tabel orders (relasi ke users dan products)
CREATE TABLE orders (
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  total INT NOT NULL,
  CONSTRAINT fk_orders_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
  CONSTRAINT fk_orders_product
    FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

-- Data awal tabel products
INSERT INTO products (nama_produk, harga, deskripsi, stok) VALUES
  ('Mechanical Keyboard 75% Pro', 1250000, 'Keyboard mechanical layout 75% hot-swappable dengan rotary knob aluminium.', 15),
  ('Studio ANC-01 Headphones', 1850000, 'Headphone wireless Active Noise Cancelling dengan baterai 40 jam.', 10),
  ('BYANDEV Heavyweight Hoodie', 425000, 'Hoodie boxy fit berbahan cotton fleece 380gsm warna hitam pekat.', 25),
  ('Air-Pro Wireless Mouse', 690000, 'Mouse ergonomis ringan 58 gram dengan sensor 26.000 DPI.', 20),
  ('Brutal-Mat XL Deskmat', 245000, 'Deskmat 900x400mm permukaan micro-weave halus dan anti-slip.', 30);

-- Data awal tabel users
INSERT INTO users (nama, email, password) VALUES
  ('Muhammad Praditya Abyan', 'pradityaabyan27@gmail.com', '$2y$10$hashedpasswordexample1'),
  ('Budi Santoso', 'budi.santoso@example.com', '$2y$10$hashedpasswordexample2');

-- Data awal tabel orders
INSERT INTO orders (user_id, product_id, quantity, total) VALUES
  (1, 1, 1, 1250000),
  (1, 5, 2, 490000),
  (2, 3, 1, 425000);
