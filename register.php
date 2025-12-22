<?php
require 'config.php'; // Mengambil koneksi $conn dari config.php

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = mysqli_real_escape_string($conn, trim($_POST['username']));
    $email = mysqli_real_escape_string($conn, trim($_POST['email']));
    $password = $_POST['password']; // Simpan sebagai teks biasa sesuai database Anda

    try {
        // 1. Cek apakah username/email sudah ada
        $check = mysqli_query($conn, "SELECT * FROM userbaru WHERE username = '$username' OR email = '$email'");
        
        if (mysqli_num_rows($check) > 0) {
            echo "<script>alert('Username atau Email sudah terdaftar!'); window.history.back();</script>";
            exit;
        }

        // 2. Simpan data (Tanpa Enkripsi sesuai permintaan Anda)
        $sql = "INSERT INTO userbaru (username, email, password) VALUES ('$username', '$email', '$password')";
        
        if (mysqli_query($conn, $sql)) {
            // REDIRECT KE INDEX.PHP (Halaman Ungu Lagu) sesuai permintaan Anda
            echo "<script>alert('Registrasi Berhasil!'); window.location='index.php';</script>";
        } else {
            throw new Exception(mysqli_error($conn));
        }
        
    } catch (Exception $e) {
        die("Gagal menyimpan: " . $e->getMessage());
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Daftar Musiquette</title>
    <style>
        /* Desain Ungu Elegan sesuai tema halaman lagu Anda */
        body { background: #1a1a2e; color: white; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .register-container { background: #16213e; padding: 40px; border-radius: 15px; width: 350px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); text-align: center; }
        h2 { color: #b8c0ff; margin-bottom: 30px; }
        input { width: 100%; padding: 12px; margin: 10px 0; border-radius: 8px; border: none; background: #f0f5ff; box-sizing: border-box; }
        button { width: 100%; padding: 12px; background: #b8c0ff; border: none; border-radius: 8px; color: #1a1a2e; font-weight: bold; cursor: pointer; margin-top: 20px; transition: 0.3s; }
        button:hover { background: #8e97f5; transform: translateY(-2px); }
        .footer-link { margin-top: 20px; font-size: 14px; }
        .footer-link a { color: #b8c0ff; text-decoration: none; }
    </style>
</head>
<body>
    <div class="register-container">
        <h2>Create Account</h2>
        <form method="POST">
            <input type="text" name="username" placeholder="Username" required>
            <input type="email" name="email" placeholder="Email Address" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">DAFTAR SEKARANG</button>
        </form>
        <div class="footer-link">
            Sudah punya akun? <a href="login.php">Login di sini</a>
        </div>
    </div>
</body>
</html>