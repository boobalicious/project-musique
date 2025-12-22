<?php session_start(); ?>

<?php
session_start();

$is_logged_in = (isset($_SESSION['loggedin']) && $_SESSION['loggedin'] === true) ? 'true' : 'false';
$username = isset($_SESSION['username']) ? json_encode($_SESSION['username']) : '""';
?>

<!DOCTYPE html>
<html lang="en">

<head>
    
    <script>
        const IS_LOGGED_IN = <?php echo $is_logged_in; ?>;
        const CURRENT_USER = <?php echo $username; ?>;
    </script>
    
    <script src="script.js"></script>

</head>

<!DOCTYPE html>
<html lang="en">

<head>
    
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MUSIQUETTE | Ultimate Catalog</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="style.css">

</head>

<body>

    <div id="toast-container"></div>

    <nav>
        
        <div class="logo" onclick="location.reload()"><i class="fas fa-compact-disc"></i> MUSIQUETTE</div>
        
        <ul class="menu">
            
            <li><a href="#" class="active" onclick="ui.showAlbums('all', this)">All</a></li>
            <li><a href="#" onclick="ui.showAlbums('POP', this)">Pop</a></li>
            <li><a href="#" onclick="ui.showAlbums('ROCK', this)">Rock</a></li>
            <li><a href="#" onclick="ui.showAlbums('HIP HOP', this)">Hip Hop</a></li>
            <li><a href="#" onclick="ui.showAlbums('INDIE', this)">Indie</a></li>
            <li><a href="#" onclick="ui.showAlbums('METAL', this)">Metal</a></li>
            <li><a href="#" onclick="ui.showAlbums('REGGAE', this)">Reggae</a></li>
            <li><a href="#" onclick="ui.showAlbums('ROMANCE', this)">Romance</a></li>
            <li><a href="#" onclick="ui.showAlbums('TECHNO', this)">Techno</a></li>
            
            <li class="separator">|</li>
            <li><a href="#" onclick="ui.showNews(this)"><i class="far fa-newspaper"></i> News</a></li>
            <li><a href="#" onclick="showFavorites(this)"><i class="fas fa-heart"></i> Liked</a></li>
        
        </ul>
        
        <div class="nav-right">
            
            <div class="search-wrapper">
                <i class="fas fa-search"></i>
                <input type="text" class="search-box" placeholder="Cari artis..." id="searchInput">
            </div>
            
            <div id="userArea">
                <?php if (isset($_SESSION['username'])): ?>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div class="user-profile-wrapper" style="display: flex; align-items: center; gap: 8px;">
                            <div style="width: 35px; height: 35px; background: #b8c0ff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #1a1a2e; text-transform: uppercase; border: 2px solid #fff;">
                                <?php echo substr(htmlspecialchars($_SESSION['username']), 0, 1); ?>
                            </div>
                            <span style="color: white; font-weight: 500;"><?php echo htmlspecialchars($_SESSION['username']); ?></span>
                        </div>
                        <a href="logout.php" style="color: #ff4d4d; font-size: 12px; text-decoration: none; border: 1px solid #ff4d4d; padding: 4px 8px; border-radius: 4px; transition: 0.3s;" onmouseover="this.style.background='#ff4d4d'; this.style.color='white'" onmouseout="this.style.background='transparent'; this.style.color='#ff4d4d'">Logout</a>
                    </div>
                <?php else: ?>
                    <button class="btn-login" onclick="ui.openLogin()">Login</button>
                <?php endif; ?>
            </div>
        </div>
    </nav>

    <script>
        
        var IS_LOGGED_IN = <?php echo isset($_SESSION['id']) ? 'true' : 'false'; ?>;
        var CURRENT_USER = "<?php echo isset($_SESSION['username']) ? htmlspecialchars($_SESSION['username']) : ''; ?>";
    
    </script>
    
    <script src="script.js"></script>

    <header class="hero">
        
        <div class="hero-content">
            
            <h1>MUSIQUETTE</h1>
            <p>Database Album dari berbagai genre</p>
            <button class="btn-main" onclick="scrollToGrid()">Lihat Koleksi</button>
        
        </div>
    
    </header>

    <div class="container" id="content-area">
        
        <div class="section-header">
            
            <h2 class="section-title" id="gridTitle">Trending Albums</h2>
            <span class="count-badge" id="itemCount">Loading...</span>
        
        </div>

        <div class="grid" id="albumGrid"></div>
        <div class="news-grid" id="newsGrid" style="display: none;"></div>
   
    </div>

    <div class="modal" id="loginModal">
        <div class="modal-content login-content">
            <span class="close-btn" onclick="ui.closeLogin()">&times;</span>
            
            <div id="loginView">
                <h2 style="text-align:center; margin-bottom: 20px; color: #b8c0ff;">Welcome Back</h2>
                
                <form action="login.php" method="POST">
                    
                    <div class="input-group">
                        
                        <label>Username</label>
                        <input type="text" name="username" placeholder="Masukkan username" required>
                    
                    </div>
                    
                    <div class="input-group">
                        
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Masukkan password" required>
                    
                    </div>
                    
                    <a href="resetpass.php" class="forgot-pass" style="color: #b8c0ff; font-size: 12px; display: block; margin-bottom: 15px;">Lupa Password?</a>
                    <button type="submit" class="btn-main w-full">Sign In</button>
                
                </form>
                
                <div class="auth-divider" style="text-align:center; margin: 15px 0; color: #666;"><span>ATAU</span></div>
                <button class="btn-google w-full" onclick="alert('Fitur Google Login segera hadir!')"><i class="fab fa-google"></i> Login Google</button>
                <div class="auth-switch" style="text-align:center; margin-top:15px; color: #ccc;">Belum punya akun? <span onclick="ui.switchAuth('register')" style="color: #b8c0ff; cursor: pointer; font-weight: bold;">Daftar</span></div>
            
            </div>

            <div id="registerView" style="display: none;">
                <h2 style="text-align:center; color: #b8c0ff; margin-bottom: 20px;">Buat Akun</h2>
                
                <form action="register.php" method="POST">
                    
                    <div class="input-group">
                        
                        <label>Username</label>
                        <input type="text" name="username" required>
                    
                    </div>
                    
                    <div class="input-group">
                        
                        <label>Email</label>
                        <input type="email" name="email" required>
                    
                    </div>
                    
                    <div class="input-group">
                        
                        <label>Password</label>
                        <input type="password" name="password" required>
                    
                    </div>
                    
                    <button type="submit" class="btn-main w-full">Daftar Sekarang</button>
                
                </form>
                
                <div class="auth-switch" style="text-align:center; margin-top:15px; color: #ccc;">Sudah punya? <span onclick="ui.switchAuth('login')" style="color: #b8c0ff; cursor: pointer; font-weight: bold;">Login</span></div>
            </div>
        </div>
    </div>

    <div class="modal" id="detailModal">
        
        <div class="modal-content">
            
            <span class="close-btn" onclick="ui.closeModal('detailModal')">&times;</span>
            <img src="" id="m-img" class="modal-img">
            
            <div class="modal-info">
                
                <span class="badge" id="m-genre">GENRE</span>
                
                <h2 id="m-title">Title</h2>
                <h3 id="m-artist">Artist</h3>
                
                <div class="rating-section">
                    <span>Rate:</span>
                    
                    <div class="stars" id="albumStars">
                        
                        <i class="far fa-star" onclick="rating.rateAlbum(1)"></i>
                        <i class="far fa-star" onclick="rating.rateAlbum(2)"></i>
                        <i class="far fa-star" onclick="rating.rateAlbum(3)"></i>
                        <i class="far fa-star" onclick="rating.rateAlbum(4)"></i>
                        <i class="far fa-star" onclick="rating.rateAlbum(5)"></i>
                    
                    </div>
                    
                    <span id="albumRatingValue" class="rating-value">0/5</span>
                
                </div>

                <p id="m-desc">Desc...</p>

                <div class="tracklist-box">
                    
                    <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                        
                        <h4>Tracklist</h4>
                        <small style="color:#b8c0ff;">Pilih favoritmu</small>
                    
                    </div>
                    
                    <ul id="m-tracks"></ul>
                
                </div>

                <div class="modal-actions">
                    
                    <button class="btn-secondary w-full" id="m-like-btn" onclick="toggleLikeModal()">
                    <i class="far fa-heart"></i> Simpan ke Favorit
                    </button>
                
                </div>
            </div>
        </div>
    </div>

</body>
</html>