<?php
// Mengaktifkan pelaporan error untuk debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Memanggil file koneksi database
require 'config.php'; 

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Mengambil data dari form dan membersihkannya
    $email = mysqli_real_escape_string($conn, trim($_POST['email']));
    $password_baru = mysqli_real_escape_string($conn, $_POST['new_password']);

    try {
        // 1. Cek apakah email terdaftar di tabel 'userbaru'
        $check = mysqli_query($conn, "SELECT * FROM userbaru WHERE email = '$email'");
        
        if (mysqli_num_rows($check) > 0) {
            // 2. Update password menjadi teks biasa (Plain Text)
            $update = mysqli_query($conn, "UPDATE userbaru SET password = '$password_baru' WHERE email = '$email'");
            
            if ($update) {
                // Berhasil: Munculkan pesan dan pindah ke halaman utama ungu (index.php)
                echo "<script>
                        alert('Password Berhasil Diperbarui! Silakan jelajahi musik kembali.');
                        window.location='index.php';
                      </script>";
                exit;
            } else {
                echo "Gagal memperbarui database: " . mysqli_error($conn);
            }
        } else {
            // Jika email tidak ada di database
            echo "<script>alert('Email tidak ditemukan! Periksa kembali email Anda.'); window.history.back();</script>";
        }
    } catch (Exception $e) {
        die("Terjadi kesalahan sistem: " . $e->getMessage());
    }
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password - Musiquette</title>
    <style>
        /* Desain disesuaikan dengan tema ungu gelap Musiquette */
        body { 
            background-color: #1a1a2e; 
            color: white; 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            display: flex; 
            justify-content: center; 
            align-items: center; 
            height: 100vh; 
            margin: 0; 
        }
        .reset-container { 
            background-color: #16213e; 
            padding: 40px; 
            border-radius: 12px; 
            width: 100%; 
            max-width: 350px; 
            text-align: center; 
            box-shadow: 0 10px 25px rgba(0,0,0,0.5); 
        }
        h2 { 
            color: #b8c0ff; 
            margin-bottom: 30px; 
            font-weight: 500;
        }
        input { 
            width: 100%; 
            padding: 12px; 
            margin-bottom: 15px; 
            border-radius: 6px; 
            border: none; 
            outline: none;
            background-color: #f0f5ff; 
            box-sizing: border-box; 
        }
        button { 
            width: 100%; 
            padding: 12px; 
            background-color: #b8c0ff; 
            border: none; 
            border-radius: 6px; 
            color: #1a1a2e; 
            font-weight: bold; 
            cursor: pointer; 
            transition: background 0.3s ease;
        }
        button:hover { 
            background-color: #a0a8ff; 
        }
        .footer-links { 
            margin-top: 25px; 
            font-size: 14px; 
        }
        .footer-links a { 
            color: #b8c0ff; 
            text-decoration: none; 
        }
        .footer-links a:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="reset-container">
        <h2>Reset Password</h2>
        <form method="POST">
            <input type="email" name="email" placeholder="Email Terdaftar" required>
            <input type="password" name="new_password" placeholder="Password Baru" required>
            <button type="submit">UPDATE PASSWORD</button>
        </form>
        <div class="footer-links">
            <a href="index.php">← Kembali ke Beranda</a>
        </div>
    </div>
</body>
</html>