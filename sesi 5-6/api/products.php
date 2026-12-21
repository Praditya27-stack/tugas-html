<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$pdo = getDbConnection();
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $stmt = $pdo->query(
        'SELECT id, nama_produk AS nama, kategori, harga, deskripsi, gambar, stok
         FROM products
         ORDER BY id ASC'
    );
    $rows = $stmt->fetchAll();

    // Pastikan tipe angka dikirim sebagai integer ke JavaScript
    foreach ($rows as &$row) {
        $row['id'] = (int) $row['id'];
        $row['harga'] = (int) $row['harga'];
        $row['stok'] = (int) $row['stok'];
    }
    unset($row);

    sendJson([
        'ok' => true,
        'products' => $rows,
    ]);
}

sendJson([
    'ok' => false,
    'error' => 'Method tidak didukung.',
], 405);
