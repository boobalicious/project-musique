<?php
session_start();

// KONFIGURASI DATABASE HOSTING
$host = "localhost";
$user = "musiquet_admin"; 
$pass = "tig2024pbps3"; // <-- GANTI dengan password user musiquet_admin
$db   = "musiquet_musiquette_db"; 

$conn = mysqli_connect($host, $user, $pass, $db);
header('Content-Type: application/json');

if (!$conn) {
    echo json_encode(['status' => 'error', 'message' => 'Gagal menyambung ke database']);
    exit;
}

if (!isset($_SESSION['id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Sesi login tidak ditemukan']);
    exit;
}

$user_id = $_SESSION['id'];
$album_id = isset($_POST['album_id']) ? $_POST['album_id'] : null;

if (!$album_id) {
    echo json_encode(['status' => 'error', 'message' => 'ID Album tidak valid']);
    exit;
}

// Cek di tabel favorit
$check = mysqli_query($conn, "SELECT * FROM favorit WHERE user_id = '$user_id' AND album_id = '$album_id'");

if (mysqli_num_rows($check) > 0) {
    mysqli_query($conn, "DELETE FROM favorit WHERE user_id = '$user_id' AND album_id = '$album_id'");
    echo json_encode(['status' => 'unliked']);
} else {
    mysqli_query($conn, "INSERT INTO favorit (user_id, album_id) VALUES ('$user_id', '$album_id')");
    echo json_encode(['status' => 'liked']);
}
?>