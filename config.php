<?php
// Mencegah error jika session sudah aktif
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$host = "localhost";
$user = "musiquet_admin"; 
$pass = "tig2024pbps3"; // <-- Harus sama persis dengan di cPanel
$db   = "musiquet_musiquette_db"; 

// Mencoba koneksi
$conn = mysqli_connect($host, $user, $pass, $db);

// Jika gagal, tampilkan pesan error yang jelas untuk debugging
if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}
?>