// --- 1. DATABASE LENGKAP (40 ALBUM - 5 PER GENRE) ---
const albums = [
    // --- POP ---
    { id: 1, title: "After Hours", artist: "The Weeknd", genre: "POP", img: "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Weeknd_-_After_Hours.png", desc: "Synth-pop gelap yang mendefinisikan ulang musik modern.", tracks: ["Blinding Lights", "Heartless", "Save Your Tears"] },
    { id: 2, title: "Future Nostalgia", artist: "Dua Lipa", genre: "POP", img: "https://upload.wikimedia.org/wikipedia/en/f/f5/Dua_Lipa_-_Future_Nostalgia_%28Official_Album_Cover%29.png", desc: "Vibe disco retro yang sempurna untuk berdansa.", tracks: ["Don't Start Now", "Levitating", "Physical"] },
    { id: 3, title: "1989 (TV)", artist: "Taylor Swift", genre: "POP", img: "https://upload.wikimedia.org/wikipedia/en/d/d5/Taylor_Swift_-_1989_%28Taylor%27s_Version%29.png", desc: "Masterpiece pop modern yang direkam ulang.", tracks: ["Style", "Blank Space", "Shake It Off"] },
    { id: 4, title: "Harry's House", artist: "Harry Styles", genre: "POP", img: "https://upload.wikimedia.org/wikipedia/en/d/d5/Harry_Styles_-_Harry%27s_House.png", desc: "Pop funk yang santai dan elegan.", tracks: ["As It Was", "Late Night Talking", "Matilda"] },
    { id: 5, title: "SOUR", artist: "Olivia Rodrigo", genre: "POP", img: "https://upload.wikimedia.org/wikipedia/en/b/b2/Olivia_Rodrigo_-_SOUR.png", desc: "Anthem patah hati remaja masa kini.", tracks: ["Drivers License", "Good 4 U", "Deja Vu"] },

    // --- ROCK ---
    { id: 6, title: "Hybrid Theory", artist: "Linkin Park", genre: "ROCK", img: "https://upload.wikimedia.org/wikipedia/en/2/2a/Linkin_Park_Hybrid_Theory_Album_Cover.jpg", desc: "Nu-metal legendaris yang penuh energi.", tracks: ["In The End", "Crawling", "Papercut"] },
    { id: 7, title: "AM", artist: "Arctic Monkeys", genre: "ROCK", img: "https://upload.wikimedia.org/wikipedia/en/0/04/Arctic_Monkeys_-_AM.png", desc: "Rock indie dengan riff gitar seksi.", tracks: ["Do I Wanna Know?", "R U Mine?", "Arabella"] },
    { id: 8, title: "Nevermind", artist: "Nirvana", genre: "ROCK", img: "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg", desc: "Album grunge yang mengubah sejarah.", tracks: ["Smells Like Teen Spirit", "Come As You Are", "Lithium"] },
    { id: 9, title: "A Night at the Opera", artist: "Queen", genre: "ROCK", img: "https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png", desc: "Rock operatik yang megah.", tracks: ["Bohemian Rhapsody", "Love of My Life", "You're My Best Friend"] },
    { id: 10, title: "Appetite for Destruction", artist: "Guns N' Roses", genre: "ROCK", img: "https://upload.wikimedia.org/wikipedia/en/6/60/GunsnRosesAppetiteforDestructionalbumcover.jpg", desc: "Hard rock murni yang liar.", tracks: ["Sweet Child O' Mine", "Welcome to the Jungle", "Paradise City"] },

    // --- HIP HOP ---
    { id: 11, title: "DAMN.", artist: "Kendrick Lamar", genre: "HIP HOP", img: "https://upload.wikimedia.org/wikipedia/en/5/51/Kendrick_Lamar_-_Damn.png", desc: "Lirik tajam dan produksi kuat.", tracks: ["DNA.", "HUMBLE.", "LOYALTY."] },
    { id: 12, title: "IGOR", artist: "Tyler, The Creator", genre: "HIP HOP", img: "https://upload.wikimedia.org/wikipedia/en/5/51/Igor_-_Tyler_the_Creator.jpg", desc: "Eksperimen hip-hop penuh warna.", tracks: ["EARFQUAKE", "GONE GONE", "NEW MAGIC WAND"] },
    { id: 13, title: "Astroworld", artist: "Travis Scott", genre: "HIP HOP", img: "https://upload.wikimedia.org/wikipedia/en/0/0b/Astroworld_by_Travis_Scott.jpg", desc: "Perjalanan trap psikadelik.", tracks: ["SICKO MODE", "BUTTERFLY EFFECT", "STARGAZING"] },
    { id: 14, title: "The Eminem Show", artist: "Eminem", genre: "HIP HOP", img: "https://upload.wikimedia.org/wikipedia/en/3/35/The_Eminem_Show.jpg", desc: "Puncak flow sang Rap God.", tracks: ["Without Me", "Till I Collapse", "Superman"] },
    { id: 15, title: "Take Care", artist: "Drake", genre: "HIP HOP", img: "https://upload.wikimedia.org/wikipedia/en/a/ae/Drake_-_Take_Care_cover.jpg", desc: "Hip hop emosional yang ikonik.", tracks: ["Headlines", "Take Care", "Marvins Room"] },

    // --- INDIE ---
    { id: 16, title: "Currents", artist: "Tame Impala", genre: "INDIE", img: "https://upload.wikimedia.org/wikipedia/en/9/9b/Tame_Impala_-_Currents.png", desc: "Psikadelik modern dengan bassline groovy.", tracks: ["The Less I Know", "Let It Happen", "New Person"] },
    { id: 17, title: "The New Abnormal", artist: "The Strokes", genre: "INDIE", img: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Strokes_-_The_New_Abnormal.png", desc: "Sound retro modern yang catchy.", tracks: ["The Adults Are Talking", "Brooklyn Bridge", "Selfless"] },
    { id: 18, title: "Punisher", artist: "Phoebe Bridgers", genre: "INDIE", img: "https://upload.wikimedia.org/wikipedia/en/1/10/Phoebe_Bridgers_-_Punisher.png", desc: "Melankolis dan puitis.", tracks: ["Kyoto", "I Know The End", "Motion Sickness"] },
    { id: 19, title: "Modern Vampires", artist: "Vampire Weekend", genre: "INDIE", img: "https://upload.wikimedia.org/wikipedia/en/f/fb/Modern_Vampires_of_the_City.png", desc: "Indie pop cerdas dan berkelas.", tracks: ["Diane Young", "Step", "Ya Hey"] },
    { id: 20, title: "Lungs", artist: "Florence + The Machine", genre: "INDIE", img: "https://upload.wikimedia.org/wikipedia/en/e/e1/Florence_%2B_The_Machine_-_Lungs.png", desc: "Vokal powerful dan musik teatrikal.", tracks: ["Dog Days Are Over", "Cosmic Love", "You've Got the Love"] },

    // --- METAL ---
    { id: 21, title: "Master of Puppets", artist: "Metallica", genre: "METAL", img: "https://upload.wikimedia.org/wikipedia/en/b/b2/Metallica_-_Master_of_Puppets_cover.jpg", desc: "Album thrash metal definitif.", tracks: ["Master of Puppets", "Battery", "Sanitarium"] },
    { id: 22, title: "Toxicity", artist: "System of a Down", genre: "METAL", img: "https://upload.wikimedia.org/wikipedia/en/6/64/System_of_a_Down_-_Toxicity.jpg", desc: "Metal alternatif yang unik dan politis.", tracks: ["Chop Suey!", "Toxicity", "Aerials"] },
    { id: 23, title: "Iowa", artist: "Slipknot", genre: "METAL", img: "https://upload.wikimedia.org/wikipedia/en/1/1d/Slipknot_-_Iowa.jpg", desc: "Metal terberat dan paling gelap.", tracks: ["People = Shit", "Heretic Anthem", "Left Behind"] },
    { id: 24, title: "Paranoid", artist: "Black Sabbath", genre: "METAL", img: "https://upload.wikimedia.org/wikipedia/en/6/64/Black_Sabbath_-_Paranoid.jpg", desc: "Pionir heavy metal.", tracks: ["Iron Man", "War Pigs", "Paranoid"] },
    { id: 25, title: "Number of the Beast", artist: "Iron Maiden", genre: "METAL", img: "https://upload.wikimedia.org/wikipedia/en/1/18/Iron_Maiden_-_The_Number_of_the_Beast.jpg", desc: "Heavy metal klasik Inggris.", tracks: ["Run to the Hills", "Number of the Beast", "Hallowed Be Thy Name"] },

    // --- REGGAE ---
    { id: 26, title: "Legend", artist: "Bob Marley", genre: "REGGAE", img: "https://upload.wikimedia.org/wikipedia/en/8/83/Bob_Marley_And_The_Wailers-Legend_The_Best_Of_Bob_Marley_And_The_Wailers_%28Album_Cover%29.jpg", desc: "Kumpulan lagu reggae terbaik.", tracks: ["No Woman No Cry", "Three Little Birds", "One Love"] },
    { id: 27, title: "Dutty Rock", artist: "Sean Paul", genre: "REGGAE", img: "https://upload.wikimedia.org/wikipedia/en/7/77/Sean_Paul_-_Dutty_Rock.png", desc: "Energi dancehall murni.", tracks: ["Get Busy", "Temperature", "Like Glue"] },
    { id: 28, title: "Labour of Love", artist: "UB40", genre: "REGGAE", img: "https://upload.wikimedia.org/wikipedia/en/a/a2/Labour_of_Love.jpg", desc: "Reggae pop santai dari Inggris.", tracks: ["Red Red Wine", "Cherry Oh Baby", "Many Rivers to Cross"] },
    { id: 29, title: "Legalize It", artist: "Peter Tosh", genre: "REGGAE", img: "https://upload.wikimedia.org/wikipedia/en/2/22/Peter_Tosh_-_Legalize_It.jpg", desc: "Roots reggae yang autentik.", tracks: ["Legalize It", "Stepping Razor", "Igziabeher"] },
    { id: 30, title: "Hot Shot", artist: "Shaggy", genre: "REGGAE", img: "https://upload.wikimedia.org/wikipedia/en/a/a3/Shaggy_-_Hot_Shot.png", desc: "Fusion reggae yang mendunia.", tracks: ["It Wasn't Me", "Angel", "Luv Me Luv Me"] },

    // --- ROMANCE ---
    { id: 31, title: "Divide", artist: "Ed Sheeran", genre: "ROMANCE", img: "https://upload.wikimedia.org/wikipedia/en/4/45/Divide_cover.png", desc: "Balada akustik menyentuh hati.", tracks: ["Perfect", "Shape of You", "Happier"] },
    { id: 32, title: "25", artist: "Adele", genre: "ROMANCE", img: "https://upload.wikimedia.org/wikipedia/en/9/96/Adele_-_25_%28Official_Album_Cover%29.png", desc: "Suara powerful tentang cinta.", tracks: ["Hello", "When We Were Young", "Send My Love"] },
    { id: 33, title: "The Bodyguard", artist: "Whitney Houston", genre: "ROMANCE", img: "https://upload.wikimedia.org/wikipedia/en/6/60/The_Bodyguard_Soundtrack.jpg", desc: "Soundtrack cinta legendaris.", tracks: ["I Will Always Love You", "I Have Nothing", "Run to You"] },
    { id: 34, title: "Love in the Future", artist: "John Legend", genre: "ROMANCE", img: "https://upload.wikimedia.org/wikipedia/en/e/e1/Love_in_the_Future.jpg", desc: "R&B soul penuh perasaan.", tracks: ["All of Me", "Made to Love", "You & I"] },
    { id: 35, title: "Doo-Wops & Hooligans", artist: "Bruno Mars", genre: "ROMANCE", img: "https://upload.wikimedia.org/wikipedia/en/e/e0/Doo-Wops_%26_Hooligans.jpg", desc: "Lagu cinta sentuhan klasik.", tracks: ["Just the Way You Are", "Grenade", "Marry You"] },

    // --- TECHNO ---
    { id: 36, title: "Selected", artist: "Charlotte de Witte", genre: "TECHNO", img: "https://i1.sndcdn.com/artworks-000482598330-8x0j5h-t500x500.jpg", desc: "Techno gelap dan menghipnotis.", tracks: ["Doppler", "Selected", "Form"] },
    { id: 37, title: "Nothing", artist: "Amelie Lens", genre: "TECHNO", img: "https://f4.bcbits.com/img/a2167735399_10.jpg", desc: "Acid techno tempo tinggi.", tracks: ["In Silence", "Follow", "Contradiction"] },
    { id: 38, title: "Phuture 2000", artist: "Carl Cox", genre: "TECHNO", img: "https://upload.wikimedia.org/wikipedia/en/3/3a/Carl_Cox_-_Phuture_2000.jpg", desc: "Ritme house dan techno klasik.", tracks: ["I Want You", "Phuture 2000", "Dr. Funk"] },
    { id: 39, title: "I Hear You", artist: "Peggy Gou", genre: "TECHNO", img: "https://upload.wikimedia.org/wikipedia/en/3/33/Peggy_Gou_-_I_Hear_You.png", desc: "House funky dan musim panas.", tracks: ["Nanana", "I Go", "Starry Night"] },
    { id: 40, title: "Space Diver", artist: "Boris Brejcha", genre: "TECHNO", img: "https://i1.sndcdn.com/artworks-000247622830-1x3x1x-t500x500.jpg", desc: "High-tech minimal techno.", tracks: ["Gravity", "Space Diver", "Purple Noise"] }
];

// --- 2. DATA BERITA ---
const newsData = [
    {
        id: 1, title: "Taylor Swift Pecahkan Rekor Streaming Global", category: "INDUSTRY", date: "16 Dec 2025",
        img: "https://images.unsplash.com/photo-1574155376612-c84d72023069?auto=format&fit=crop&w=800&q=80",
        content: "Album rekaman ulang Taylor Swift kembali mendominasi tangga lagu global, membuktikan kekuatan fanbase setianya. Analis musik menyebut fenomena ini belum pernah terjadi sebelumnya dalam sejarah industri musik modern."
    },
    {
        id: 2, title: "AI di Musik: Ancaman atau Alat Bantu?", category: "TECH", date: "15 Dec 2025",
        img: "https://images.unsplash.com/photo-1459749411177-d4a414c9ff5f?auto=format&fit=crop&w=800&q=80",
        content: "Perdebatan memanas setelah lagu hit nomor 1 dunia terungkap menggunakan vokal yang digenerate oleh AI. Produser musik ternama mulai menyuarakan regulasi hak cipta yang lebih ketat."
    },
    {
        id: 3, title: "Vinyl Comeback: Penjualan Fisik Kalahkan Digital", category: "RETRO", date: "14 Dec 2025",
        img: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80",
        content: "Gen Z memimpin tren mengoleksi piringan hitam. Toko musik independen melaporkan kenaikan penjualan 200% dibanding tahun lalu, mencari pengalaman mendengar yang lebih autentik."
    },
    {
        id: 4, title: "Konser Metaverse: Masa Depan Hiburan?", category: "FUTURE", date: "12 Dec 2025",
        img: "https://images.unsplash.com/photo-1514525253440-b393452e2729?auto=format&fit=crop&w=800&q=80",
        content: "Jutaan orang menghadiri konser virtual Travis Scott di Fortnite, membuka peluang baru bagi artis untuk menjangkau penggemar tanpa batasan geografis."
    },
    {
        id: 5, title: "Linkin Park Umumkan Vokalis Baru", category: "ROCK", date: "10 Dec 2025",
        img: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=800&q=80",
        content: "Band rock legendaris ini siap kembali ke panggung dunia dengan formasi baru. Reaksi penggemar beragam namun antusiasme untuk album baru sangat tinggi."
    }
];

// --- 3. UI CONTROLLER ---
const ui = {
    currentAlbum: null,
    favorites: JSON.parse(localStorage.getItem('neon_favs')) || [],

    init: function() {
        this.updateUserArea();
        this.renderCards(albums);
        this.renderNews();
    },

    renderCards: function(data) {
        const grid = document.getElementById('albumGrid');
        const countBadge = document.getElementById('itemCount');
        grid.innerHTML = "";
        countBadge.innerText = `${data.length} items`;

        if(data.length === 0) {
            grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #b8c0ff;">Tidak ada hasil.</p>`;
            return;
        }

        data.forEach(album => {
            const card = document.createElement('div');
            card.className = 'card';
            card.onclick = () => this.openDetail(album);
            card.innerHTML = `
                <div class="card-overlay"><i class="fas fa-eye view-icon"></i></div>
                <img src="${album.img}" alt="${album.title}">
                <div class="card-info">
                    <span class="badge" style="background: var(--secondary); font-size: 10px;">${album.genre}</span>
                    <div class="card-title">${album.title}</div>
                    <div class="card-artist">${album.artist}</div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    renderNews: function() {
        const grid = document.getElementById('newsGrid');
        grid.innerHTML = "";
        
        newsData.forEach(news => {
            const card = document.createElement('div');
            card.className = 'news-card';
            card.onclick = () => this.openNewsDetail(news);
            card.innerHTML = `
                <img src="${news.img}" class="news-img">
                <div class="news-content">
                    <span class="news-cat">${news.category}</span>
                    <div class="news-title">${news.title}</div>
                    <div class="news-excerpt">${news.content.substring(0, 80)}...</div>
                    <div class="news-footer">
                        <span>${news.date}</span>
                        <span class="read-more">Baca <i class="fas fa-arrow-right"></i></span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    showAlbums: function(genre, el) {
        document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
        el.classList.add('active');
        document.getElementById('albumGrid').style.display = 'grid';
        document.getElementById('newsGrid').style.display = 'none';
        document.getElementById('gridTitle').innerText = genre === 'all' ? 'Trending Albums' : `${genre} Collections`;
        
        if(genre === 'all') this.renderCards(albums);
        else this.renderCards(albums.filter(a => a.genre === genre));
    },

    showNews: function(el) {
        document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
        el.classList.add('active');
        document.getElementById('albumGrid').style.display = 'none';
        document.getElementById('newsGrid').style.display = 'grid';
        document.getElementById('gridTitle').innerText = 'Latest Music News';
        document.getElementById('itemCount').innerText = `${newsData.length} Articles`;
    },

    openDetail: function(album) {
        this.currentAlbum = album;
        document.getElementById('m-img').src = album.img;
        document.getElementById('m-title').innerText = album.title;
        document.getElementById('m-artist').innerText = album.artist;
        document.getElementById('m-desc').innerText = album.desc;
        document.getElementById('m-genre').innerText = album.genre;

        this.updateRatingUI(album.id);
        this.updateTrackUI();
        this.updateLikeButton(album.id);
        document.getElementById('detailModal').classList.add('active');
    },

    openNewsDetail: function(news) {
        document.getElementById('n-img').style.backgroundImage = `url('${news.img}')`;
        document.getElementById('n-title').innerText = news.title;
        document.getElementById('n-category').innerText = news.category;
        document.getElementById('n-date').innerText = news.date;
        document.getElementById('n-body').innerText = news.content + "\n\n(Berita selengkapnya akan ditampilkan di sini. Ini adalah contoh konten untuk demonstrasi antarmuka.)";
        document.getElementById('newsModal').classList.add('active');
    },

    updateRatingUI: function(id) {
        const rating = ratingSystem.data[id]?.album || 0;
        document.getElementById('albumRatingValue').innerText = rating > 0 ? `${rating}/5` : 'Rate this';
        const stars = document.querySelectorAll('#albumStars i');
        stars.forEach((s, i) => {
            if(i < rating) { s.className = 'fas fa-star active'; } 
            else { s.className = 'far fa-star'; }
        });
    },

    updateTrackUI: function() {
        const list = document.getElementById('m-tracks');
        list.innerHTML = "";
        const savedTracks = ratingSystem.data[this.currentAlbum.id]?.tracks || {};

        this.currentAlbum.tracks.forEach((t, i) => {
            const isRated = savedTracks[t] === 1;
            const iconClass = isRated ? 'fas fa-heart rated' : 'far fa-heart';
            list.innerHTML += `
                <div class="track-item">
                    <div class="track-left">
                        <span style="margin-right:15px; font-weight:bold; color:#666;">${i+1}</span>
                        <span>${t}</span>
                    </div>
                    <i class="${iconClass} track-rating" onclick="ratingSystem.rateTrack('${t}')"></i>
                </div>
            `;
        });
    },

    updateLikeButton: function(id) {
        const btn = document.getElementById('m-like-btn');
        if(this.favorites.includes(id)) {
            btn.innerHTML = '<i class="fas fa-heart"></i> Tersimpan di Favorit';
            btn.style.borderColor = '#f72585';
            btn.style.color = '#f72585';
        } else {
            btn.innerHTML = '<i class="far fa-heart"></i> Simpan ke Favorit';
            btn.style.borderColor = '#b8c0ff';
            btn.style.color = '#b8c0ff';
        }
    },

    updateUserArea: function() {
        const area = document.getElementById('userArea');
        if(auth.user) {
            area.innerHTML = `<div class="user-profile" onclick="auth.logout()"><div class="user-avatar">${auth.user.name.charAt(0).toUpperCase()}</div><span>${auth.user.name}</span></div>`;
        } else {
            area.innerHTML = `<button class="btn-login" onclick="ui.openLogin()">Login</button>`;
        }
    },
    openLogin: function() { document.getElementById('loginModal').classList.add('active'); this.switchAuth('login'); },
    closeLogin: function() { document.getElementById('loginModal').classList.remove('active'); },
    closeModal: function(id) { document.getElementById(id).classList.remove('active'); },
    
    switchAuth: function(mode) {
        document.getElementById('loginView').style.display = mode === 'login' ? 'block' : 'none';
        document.getElementById('registerView').style.display = mode === 'register' ? 'block' : 'none';
    },

    showToast: function(msg, type='info') {
        const box = document.getElementById('toast-container');
        const div = document.createElement('div');
        div.className = 'toast';
        div.innerHTML = msg;
        if(type==='error') div.style.borderLeftColor = 'red';
        box.appendChild(div);
        setTimeout(() => div.remove(), 3000);
    }
};

const auth = {
    user: JSON.parse(localStorage.getItem('neon_user')) || null,
    login: function(e) {
        e.preventDefault();
        const u = document.getElementById('loginUser').value;
        const p = document.getElementById('loginPass').value;
        if(p.length < 3) return ui.showToast("Pass min 3 char", "error");
        this.user = { name: u };
        localStorage.setItem('neon_user', JSON.stringify(this.user));
        ui.closeLogin(); ui.updateUserArea(); ui.showToast(`Welcome ${u}`);
    },
    register: function(e) {
        e.preventDefault();
        const u = document.getElementById('regUser').value;
        const p = document.getElementById('regPass').value;
        if(p.length < 3) return ui.showToast("Pass lemah", "error");
        this.user = { name: u };
        localStorage.setItem('neon_user', JSON.stringify(this.user));
        ui.closeLogin(); ui.updateUserArea(); ui.showToast(`Akun dibuat!`);
    },
    logout: function() {
        this.user = null; localStorage.removeItem('neon_user');
        ui.updateUserArea(); ui.showToast("Logout sukses");
    },
    loginGoogle: function() {
        ui.showToast("Connecting Google...");
        setTimeout(() => {
            this.user = { name: "Google User" };
            localStorage.setItem('neon_user', JSON.stringify(this.user));
            ui.closeLogin(); ui.updateUserArea(); ui.showToast("Login Berhasil!");
        }, 1500);
    },
    check: function() {
        if(!this.user) { ui.openLogin(); ui.showToast("Silakan login!", "error"); return false; }
        return true;
    }
};

const ratingSystem = {
    data: JSON.parse(localStorage.getItem('neon_ratings')) || {},
    save: function() { localStorage.setItem('neon_ratings', JSON.stringify(this.data)); },
    rateAlbum: function(n) {
        if(!auth.check() || !ui.currentAlbum) return;
        const id = ui.currentAlbum.id;
        if(!this.data[id]) this.data[id] = { album: 0, tracks: {} };
        this.data[id].album = n; this.save();
        ui.updateRatingUI(id); ui.showToast(`Rated ${n}/5`);
    },
    rateTrack: function(t) {
        if(!auth.check() || !ui.currentAlbum) return;
        const id = ui.currentAlbum.id;
        if(!this.data[id]) this.data[id] = { album: 0, tracks: {} };
        const v = this.data[id].tracks[t] || 0;
        this.data[id].tracks[t] = v === 1 ? 0 : 1; this.save();
        ui.updateTrackUI();
        ui.showToast(v === 1 ? "Unliked" : "Liked track!");
    }
};

function toggleLikeModal() {
    if(!auth.check() || !ui.currentAlbum) return;
    const id = ui.currentAlbum.id;
    if(ui.favorites.includes(id)) {
        ui.favorites = ui.favorites.filter(fav => fav !== id);
        ui.showToast("Dihapus dari favorit");
    } else {
        ui.favorites.push(id);
        ui.showToast("Disimpan ke favorit");
    }
    localStorage.setItem('neon_favs', JSON.stringify(ui.favorites));
    ui.updateLikeButton(id);
}

const rating = { rateAlbum: (n) => ratingSystem.rateAlbum(n) };

function filterData(genre, el) { ui.showAlbums(genre, el); }
function showFavorites(el) {
    document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('gridTitle').innerText = 'Liked Albums';
    document.getElementById('newsGrid').style.display = 'none';
    document.getElementById('albumGrid').style.display = 'grid';
    const favData = albums.filter(a => ui.favorites.includes(a.id));
    ui.renderCards(favData);
    if(favData.length === 0) ui.showToast("Belum ada favorit", "info");
}

function scrollToGrid() { document.getElementById('content-area').scrollIntoView({behavior: 'smooth'}); }

document.getElementById('searchInput').addEventListener('keyup', (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = albums.filter(a => a.title.toLowerCase().includes(val) || a.artist.toLowerCase().includes(val));
    ui.renderCards(filtered);
});

window.onload = () => ui.init();