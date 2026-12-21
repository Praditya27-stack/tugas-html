<?php
declare(strict_types=1);

/**
 * Mengirim response JSON dengan status HTTP tertentu dan menghentikan eksekusi.
 */
function sendJson(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Membuka koneksi PDO ke database ecommerce_db di MariaDB/MySQL lokal.
 */
function getDbConnection(): PDO
{
    $host = '127.0.0.1';
    $port = '3306';
    $dbName = 'ecommerce_db';
    $user = 'root';
    $pass = '';

    $dsn = "mysql:host={$host};port={$port};dbname={$dbName};charset=utf8mb4";

    try {
        return new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
    } catch (PDOException $e) {
        sendJson([
            'ok' => false,
            'error' => 'Gagal terhubung ke database: ' . $e->getMessage(),
        ], 500);
    }
}
