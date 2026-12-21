-- Gunakan database e-commerce
USE ecommerce_db;

-- 1. CREATE: Menambah data produk baru
INSERT INTO products (nama_produk, harga, deskripsi, stok)
VALUES (
  'Brutalist UI Kit Pro V2',
  199000,
  'Koleksi 50+ komponen landing page & dashboard format Figma dan Tailwind CSS.',
  50
);

-- 2. READ: Membaca seluruh data produk
SELECT * FROM products;

-- READ: Membaca satu data produk berdasarkan id
SELECT * FROM products WHERE id = 1;

-- READ: Membaca produk yang stoknya masih tersedia diurutkan dari harga termurah
SELECT id, nama_produk, harga, stok
FROM products
WHERE stok > 0
ORDER BY harga ASC;

-- 3. UPDATE: Mengubah harga dan stok data produk tertentu
UPDATE products
SET
  harga = 1150000,
  stok = 12,
  deskripsi = 'Keyboard mechanical 75% hot-swappable edisi promo dengan rotary knob.'
WHERE id = 1;

-- Cek hasil setelah UPDATE
SELECT * FROM products WHERE id = 1;

-- 4. DELETE: Menghapus data produk berdasarkan id (id 6 dari hasil INSERT di atas)
DELETE FROM products
WHERE id = 6;

-- Cek daftar produk akhir setelah DELETE
SELECT * FROM products;

-- Bonus READ dengan JOIN: Menampilkan detail pesanan lengkap beserta user & produk
SELECT
  o.order_id,
  u.nama AS nama_pembeli,
  p.nama_produk,
  o.quantity,
  o.total
FROM orders o
JOIN users u ON o.user_id = u.id
JOIN products p ON o.product_id = p.id;
