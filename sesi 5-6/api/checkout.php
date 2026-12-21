<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    sendJson([
        'ok' => false,
        'error' => 'Gunakan method POST untuk checkout.',
    ], 405);
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody ?: '', true);

if (!is_array($data) || empty($data['items']) || !is_array($data['items'])) {
    sendJson([
        'ok' => false,
        'error' => 'Keranjang belanja tidak boleh kosong.',
    ], 400);
}

$userId = isset($data['user_id']) ? (int) $data['user_id'] : 1;
$pdo = getDbConnection();

try {
    $pdo->beginTransaction();

    $selectProduct = $pdo->prepare('SELECT id, nama_produk, harga, stok FROM products WHERE id = ? FOR UPDATE');
    $insertOrder = $pdo->prepare('INSERT INTO orders (user_id, product_id, quantity, total) VALUES (?, ?, ?, ?)');
    $updateStock = $pdo->prepare('UPDATE products SET stok = stok - ? WHERE id = ?');

    $grandTotal = 0;

    foreach ($data['items'] as $item) {
        $productId = (int) ($item['id'] ?? 0);
        $qty = (int) ($item['qty'] ?? 0);

        if ($productId <= 0 || $qty <= 0) {
            throw new RuntimeException('Data item keranjang tidak valid.');
        }

        $selectProduct->execute([$productId]);
        $product = $selectProduct->fetch();

        if (!$product) {
            throw new RuntimeException("Produk dengan ID {$productId} tidak ditemukan.");
        }

        if ((int) $product['stok'] < $qty) {
            throw new RuntimeException("Stok {$product['nama_produk']} tidak mencukupi (sisa {$product['stok']}).");
        }

        $lineTotal = (int) $product['harga'] * $qty;
        $grandTotal += $lineTotal;

        $insertOrder->execute([$userId, $productId, $qty, $lineTotal]);
        $updateStock->execute([$qty, $productId]);
    }

    $pdo->commit();

    sendJson([
        'ok' => true,
        'message' => 'Checkout berhasil! Pesanan tersimpan ke database.',
        'total' => $grandTotal,
    ]);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }

    sendJson([
        'ok' => false,
        'error' => $e->getMessage(),
    ], 400);
}
