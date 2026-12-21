-- Database gabungan Sesi 5 (Frontend) + Sesi 6 (SQL)
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- Hapus tabel lama jika ingin reset ulang (urutan child ke parent)
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

-- 1a. Tabel products (ditambah kolom kategori & gambar untuk Sesi 5)
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_produk VARCHAR(150) NOT NULL,
  kategori VARCHAR(50) NOT NULL DEFAULT 'Umum',
  harga INT NOT NULL,
  deskripsi TEXT,
  gambar VARCHAR(255) NOT NULL DEFAULT './assets/prod-keyboard.svg',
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

-- Data awal 6 produk lengkap sesuai katalog Sesi 5
INSERT INTO products (nama_produk, kategori, harga, deskripsi, gambar, stok) VALUES
  ('Mechanical Keyboard 75% Pro', 'Peripheral', 1250000, 'Keyboard mechanical layout 75% hot-swappable dengan rotary knob aluminium, gasket mount, dan keycaps PBT double-shot.', './assets/prod-keyboard.svg', 15),
  ('Studio ANC-01 Headphones', 'Audio', 1850000, 'Headphone wireless dengan Active Noise Cancelling, baterai tahan hingga 40 jam, dan profil suara jernih untuk fokus ngoding.', './assets/prod-headphones.svg', 10),
  ('BYANDEV Heavyweight Hoodie', 'Apparel', 425000, 'Hoodie boxy fit berbahan cotton fleece 380gsm warna hitam pekat dengan sablon grafis minimalis khas BYANDEV.', './assets/prod-hoodie.svg', 25),
  ('Air-Pro Wireless Mouse', 'Peripheral', 690000, 'Mouse ergonomis super ringan 58 gram dengan sensor optik 26.000 DPI, koneksi dual-mode 2.4GHz & Bluetooth.', './assets/prod-mouse.svg', 20),
  ('Brutal-Mat XL Deskmat', 'Peripheral', 245000, 'Deskmat berukuran 900x400mm dengan permukaan micro-weave halus, jahitan pinggir rapi, dan alas karet anti-slip.', './assets/prod-deskmat.svg', 30),
  ('Brutalist UI Kit Pro V2', 'Digital', 199000, 'Koleksi 50+ komponen landing page & dashboard siap pakai dalam format Figma dan Tailwind CSS untuk developer.', './assets/prod-uikit.svg', 50);

-- Data awal tabel users
INSERT INTO users (nama, email, password) VALUES
  ('Muhammad Praditya Abyan', 'pradityaabyan27@gmail.com', '$2y$10$hashedpasswordexample1'),
  ('Budi Santoso', 'budi.santoso@example.com', '$2y$10$hashedpasswordexample2');

-- Data awal tabel orders
INSERT INTO orders (user_id, product_id, quantity, total) VALUES
  (1, 1, 1, 1250000),
  (1, 5, 2, 490000),
  (2, 3, 1, 425000);
