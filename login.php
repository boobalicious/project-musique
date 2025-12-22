<?php
require 'config.php'; 

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username_input = mysqli_real_escape_string($conn, $_POST['username']);
    $password_input = $_POST['password'];

    // Cari user di tabel 'userbaru'
    $query = mysqli_query($conn, "SELECT * FROM userbaru WHERE username = '$username_input'");
    $user = mysqli_fetch_assoc($query);

    if ($user) {
        // Cek apakah password cocok (karena di database kamu teks biasa)
        if ($password_input == $user['password'] || password_verify($password_input, $user['password'])) {
            
            $_SESSION['loggedin'] = true;
            $_SESSION['id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            
            echo "<script>alert('Login Berhasil!'); window.location='index.php';</script>";
            exit;
        } else {
            echo "<script>alert('Password SALAH!'); window.history.back();</script>";
        }
    } else {
        echo "<script>alert('Username TIDAK DITEMUKAN!'); window.history.back();</script>";
    }
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Login Musiquette</title>
    <style>
        body { background: #1a1a2e; color: white; font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .login-box { background: #16213e; padding: 30px; border-radius: 10px; width: 300px; }
        input { width: 100%; padding: 10px; margin: 10px 0; border-radius: 5px; border: none; box-sizing: border-box; }
        button { width: 100%; padding: 10px; background: #b8c0ff; border: none; cursor: pointer; font-weight: bold; }
    </style>
</head>
<body>
    <div class="login-box">
        <h2 align="center">Login</h2>
        <form method="POST">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">MASUK</button>
        </form>
    </div>
</body>
</html>