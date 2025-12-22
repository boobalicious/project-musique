const albums = 
[
    // POP
    { id: 1, title: "After Hours", artist: "The Weeknd", genre: "POP", img: "images/After Hours.png", desc: "May 22, 2020", tracks: ["Alone Again", "Too Late", "Hardest to Love", "Scared to Live", "Snowchild", "Escape from LA", "Heartless", "Faith", "Blinding Lights", "In Your Eyes", "Save Your Tears", "Repeat After Me (Interlude)", "After Hours", "Until I Bleed Out"] },
    { id: 2, title: "Future Nostalgia", artist: "Dua Lipa", genre: "POP", img: "images/Future Nostalgia.png", desc: "Apr 3, 2020", tracks: ["Future Nostalgia", "Don't Start Now", "Cool", "Physical", "Levitating", "Pretty Please", "Hallucinate", "Love Again", "Break My Heart", "Good In Bed", "Boys Will Be Boys", "Don't Start Now (Live In LA Remix)", "Don't Start Now (Purple Disco Machine Remix)", "Physical (Leo Zero Disco Remix)"] },
    { id: 3, title: "1989 (TV)", artist: "Taylor Swift", genre: "POP", img: "images/1989 (Taylor's Version).png", desc: "Oct 28, 2023", tracks: ["Welcome to New York (Taylor's Version)", "Blank Space (Taylor's Version)", "Style (Taylor's Version)", "Out of the Woods (Taylor's Version)", "All You Had to Do Was Stay (Taylor's Version)", "Shake It Off (Taylor's Version)", "I Wish You Would (Taylor's Version)", "Bad Blood (Taylor's Version)", "Wildest Dreams (Taylor's Version)", "How You Get the Girl (Taylor's Version)", "This Love (Taylor's Version)", "I Know Places (Taylor's Version)", "Clean (Taylor's Version)", "Wonderland (Taylor's Version)", "You Are In Love (Taylor's Version)", "New Romantics (Taylor's Version)", "Slut! (Taylor's Version) (From The Vault)", "Say Don't Go (Taylor's Version) (From The Vault)", "Now That We Don't Talk (Taylor's Version) (From The Vault)", "Suburban Legends (Taylor's Version) (From The Vault)", "Is It Over Now? (Taylor's Version) (From The Vault)"] },
    { id: 4, title: "Harry's House", artist: "Harry Styles", genre: "POP", img: "images/Harry's House.png", desc: "Jun 8, 2022", tracks: ["Music for a Sushi Restaurant", "Late Night Talking", "Grapejuice", "As It Was", "Daylight", "Little Freak", "Matilda", "Cinema", "Daydreaming", "Keep Driving", "Satellite", "Boyfriends", "Love of My Life"] },
    { id: 5, title: "SOUR", artist: "Olivia Rodrigo", genre: "POP", img: "images/SOUR.png", desc: "Jun 2, 2021", tracks: ["brutal",  "traitor", "drivers license", "1 step forward, 3 steps back", "deja vu", "good 4 u", "enough for you", "happier", "jealousy, jealousy", "favorite crime", "hope ur ok"] },
    
    // ROCK
    { id: 6, title: "Hybrid Theory", artist: "Linkin Park", genre: "ROCK", img: "images/Hybrid Theory.png", desc: "May 9, 2001", tracks: ["Papercut", "One Step Closer", "With You", "Points of Authority", "Crawling", "Runaway", "By Myself", "In the End", "A Place for My Head", "Forgotten", "Cure for the Itch", "Pushing Me Away", "My December", "High Voltage"] },
    { id: 7, title: "AM", artist: "Arctic Monkeys", genre: "ROCK", img: "images/AM.png", desc: "Sept 10, 2013", tracks: ["Do I Wanna Know?", "R U Mine?", "One for the Road", "Arabella", "I Want It All", "No.1 Party Anthem", "Mad Sounds", "Fireside", "Why'd You Only Call Me When You're High?", "Snap Out of It", "Knee Socks", "I Wanna Be Yours", "2013"] },
    { id: 8, title: "Nevermind", artist: "Nirvana", genre: "ROCK", img: "images/Nevermind.png", desc: "Nov 7, 1991", tracks: ["Smells Like Teen Spirit", "In Bloom", "Come As You Are", "Breed", "Lithium", "Polly", "Territorial Pissings", "Drain You", "Lounge Act", "Stay Away", "On a Plain", "Something In the Way"] },
    { id: 9, title: "A Night at the Opera", artist: "Queen", genre: "ROCK", img: "images/A Night at the Opera.png", desc: "Apr 22, 1987", tracks: ["Death On Two Legs (Dedicated to....)", "Lazing On a Sunday Afternoon", "I'm In Love With My Car", "You're My Best Friend", "'39", "Sweet Lady", "Seaside Rendezvous", "The Prophet's Song", "Love of My Life", "Good Company", "Bohemian Rhapsody", "God Save the Queen"] },
    { id: 10, title: "Appetite for Destruction", artist: "Guns N' Roses", genre: "ROCK", img: "images/Appetite for Destruction.png", desc: "Sept 25, 1987", tracks: ["Welcome to the Jungle", "It's So Easy", "Nightrain", "Out Ta Get Me", "Mr. Brownstone", "Paradise City", "My Michelle", "Think About You", "Sweet Child O' Mine", "You're Crazy", "Anything Goes", "Rocket Queen"] },
    
    // HIP HOP
    { id: 11, title: "DAMN.", artist: "Kendrick Lamar", genre: "HIP HOP", img: "images/DAMN..png", desc: "May 24, 2017", tracks: ["BLOOD.", "DNA.", "YAH.", "ELEMENT.", "FEEL.", "LOYALTY. (feat. Rihanna)", "PRIDE.", "HUMBLE.", "LUST.", "LOVE. (feat. Zacari)", "XXX. (feat. U2)", "FEAR.", "GOD.", "DUCKWORTH."] },
    { id: 12, title: "IGOR", artist: "Tyler, The Creator", genre: "HIP HOP", img: "images/IGOR.png", desc: "Aug 23, 2019", tracks: ["IGOR'S THEME", "EARTHQUAKE", "I THINK", "BOYFRIEND", "RUNNING OUT OF TIME", "NEW MAGIC WAND", "A BOY IS A GUN", "PUPPET", "WHAT'S GOOD", "GONE, GONE / THANK YOU", "I DON'T LOVE YOU ANYMORE", "ARE WE STILL FRIENDS?"] },
    { id: 13, title: "ASTROWORLD", artist: "Travis Scott", genre: "HIP HOP", img: "images/Astroworld.png", desc: "Aug 3, 2018", tracks: ["STARGAZING", "CAROUSEL", "SICKO MODE", "R.I.P. SCREW", "STOP TRYING TO BE GOD", "NO BYSTANDERS", "SKELETONS", "WAKE UP", "5% TINT", "NC-17", "ASTROTHUNDER", "YOSEMITE", "CAN'T SAY", "WHO WHAT!", "BUTTERFLY EFFECT", "HOUSTONFORNICATION", "COFFEE BEAN"] },
    { id: 14, title: "The Eminem Show", artist: "Eminem", genre: "HIP HOP", img: "images/The Eminem Show.png", desc: "Jun 3, 2002", tracks: ["Curtains Up (Skit)", "White America", "Business", "Cleanin Out My Closet", "Square Dance", "The Kiss (Skit)", "Soldier", "Say Goodbye Hollywood", "Drips", "Without Me", "Paul Rosenberg (Skit)", "Sing For The Moment", "Superman", "Hailie's Song", "Steve Berman (Skit)", "When The Music Stops", "Say What You Say", "'Till I Collapse", "My Dad's Gone Crazy", "Curtains Close (Skit)"] },
    { id: 15, title: "Take Care", artist: "Drake", genre: "HIP HOP", img: "images/Take Care.png", desc: "Nov 30, 2011", tracks: ["Over My Dead Body", "Shot For Me", "Headlines", "Crew Love", "Take Care", "Marvins Room / Buried Alive (Interlude)", "Under Ground Kings", "We'll Be Fine", "Make Me Proud", "Lord Knows", "Cameras / Good Ones Go (Interlude)", "Doing It Wrong", "The Real Her", "Look What You've Done", "HYFR (Hell Ya Fucking Right)", "Practice", "The Ride"] },
    
    // INDIE
    { id: 16, title: "Currents", artist: "Tame Impala", genre: "INDIE", img: "images/Currents.png", desc: "Jul 22, 2015", tracks: ["Let It Happen", "Nangs", "The Moment", "Yes I'm Changing", "Eventually", "Gossip", "The Less I Know The Better", "Past Life", "Disciples", "Cause I'm A Man", "Reality In Motion", "Love/Paranoia", "New Person, Same Old Mistakes"] },
    { id: 17, title: "The New Abnormal", artist: "The Strokes", genre: "INDIE", img: "images/The New Abnormal.png", desc: "Apr 10, 2020", tracks: ["The Adults Are Talking", "Selfless", "Brooklyn Bridge To Chorus", "Bad Decisions", "Eternal Summer", "At The Door", "Why Are Sundays So Depressing", "Not The Same Anymore", "Ode To The Mets"] },
    { id: 18, title: "Punisher", artist: "Phoebe Bridgers", genre: "INDIE", img: "images/Punisher.png", desc: "Feb 8, 2023", tracks: ["DVD Menu / Garden Song", "Kyoto", "Punisher", "Halloween", "Chinese Satellite", "Moon Song", "Savior Complex", "ICU", "Graceland Too", "I Know The End", "Kyoto (Copycat Killer Version)", "Savior Complex (Copycat Killer Version)", "Chinese Satellite (Copycat Killer Version)", "Punisher (Copycat Killer Version)", "Savior Complex (Demo)", "Moon Song (Live At Electric Lady)"] },
    { id: 19, title: "Modern Vampires of the City", artist: "Vampire Weekend", genre: "INDIE", img: "images/Modern Vampires of the City.png", desc: "May 8, 2013", tracks: ["Obvious Bicycle", "Unbelievers", "Step", "Diane Young", "Don't Lie", "Hannah Hunt", "Everlasting Arms", "Finger Back", "Worship You", "Ya Hey", "Hudson", "Young Lion", "Ya Hey (Paranoid Styles Mix)", "Unbelievers (Seeburg Drum Machine Mix)"] },
    { id: 20, title: "Lungs", artist: "Florence + The Machine", genre: "INDIE", img: "images/Lungs.png", desc: "Aug 5, 2009", tracks: ["Dog Days Are Over", "Rabbit Heart (Raise It Up)", "I'm Not Calling You A Liar", "Howl", "Kiss With A Fist", "Girl With One Eye", "Drumming Song", "Between Two Lungs", "Cosmic Love", "My Boy Builds Coffins", "Hurricane Drunk", "Blinding", "You've Got The Love", "Bird Song (Intro)", "Bird Song", "Are You Hurting The One You Love?", "Falling"] },
    
    // METAL
    { id: 21, title: "Master of Puppets", artist: "Metallica", genre: "METAL", img: "images/Master of Puppets.png", desc: "Aug 1, 1986", tracks: ["Battery", "Master Of Puppets", "The Thing That Should Not Be", "Welcome Home (Sanitarium)", "Disposable Heroes", "Leper Messiah", "Orion (Instrumental)", "Damage, Inc."] },
    { id: 22, title: "Toxicity", artist: "System of a Down", genre: "METAL", img: "images/Toxicity.png", desc: "Dec 5, 2001", tracks: ["Prison Song" , "Needles" , "Deer Dance" , "Jet Pilot" , "X" , "Chop Suey!" , "Bounce" , "Johnny" , "Forest" , "ATWA" , "Science" , "Shimmy" , "Toxicity" , "Psycho" , "Aerials"] },
    { id: 23, title: "Iowa", artist: "Slipknot", genre: "METAL", img: "images/Iowa.png", desc: "Aug 22, 2001", tracks: ["(515)" , "People = Shit" , "Disasterpiece" , "My Plague", "Everything Ends" , "The Heretic Anthem", "Gently", "Left Behind", "The Shape", "I Am Hated", "Skin Ticket", "New Abortion", "Metabolic", "Iowa", "Liberate (Live)"] },
    { id: 24, title: "Paranoid", artist: "Black Sabbath", genre: "METAL", img: "images/Paranoid.png", desc: "Mar 25, 1989", tracks: ["War Pigs", "Paranoid", "Planet Caravan", "Iron Man", "Electric Funeral", "Hand Of Doom", "Rat Salad", "Fairies Wear Boots"] },
    { id: 25, title: "The Number of the Beast", artist: "Iron Maiden", genre: "METAL", img: "images/The Number of the Beast.png", desc: "Mar 1, 1986", tracks: ["Invaders" , "Children Of The Damned", "The Prisoner", "22, Acacia Avenue", "The Number Of The Beast", "Run To The Hills", "Gangland", "Hallowed Be Thy Name"] },
    
    // REGGAE
    { id: 26, title: "Legend", artist: "Bob Marley", genre: "REGGAE", img: "images/Legend.png", desc: "Sept 25, 1985", tracks: ["Is This Love", "No Woman No Cry", "Could You Be Loved", "Three Little Birds", "Buffalo Soldier", "Get Up Stand Up", "Stir It Up", "One Love / People Get Ready", "I Shot The Sheriff", "Waiting In Vain", "Redemption Song", "Satisfy My Soul", "Exodus", "Jamming"] },
    { id: 27, title: "Dutty Rock", artist: "Sean Paul", genre: "REGGAE", img: "images/Dutty Rock.png", desc: "Oct 16, 2003", tracks: ["Dutty Rock Intro", "Shout (Street Respect)", "Gimme The Light", "Like Glue", "Get Busy", "Baby Boy", "Top Of The Game", "Ganja Breed", "Concrete", "I'm Still In Love With You", "Can You Do The Work", "International Affair", "Phunkie", "My Name", "Junkin Punny", "Gimme The Light (Pass The Dro-voisier Remix)", "It's On", "Shake That Thing", "Esa Loca", "Phunkie (Espanol)", "Samfy I"] },
    { id: 28, title: "Labour of Love", artist: "UB40", genre: "REGGAE", img: "images/Labour of Love.png", desc: "Dec 16, 1988", tracks: ["Cherry Oh Baby", "Keep On Moving", "Please Don't Make Me Cry", "Sweet Sensation", "Johnny Too Bad", "Red Red Wine", "Guilty", "She Caught The Train", "Version Girl", "Many Rivers To Cross"] },
    { id: 29, title: "Legalize It", artist: "Peter Tosh", genre: "REGGAE", img: "images/Legalize It.png", desc: "Aug 1, 1992", tracks: ["Legalize It", "Burial", "Watcha Gonna Do", "No Sympathy", "Why Must I Cry", "Igziabeher (Let Jah Be Praised)", "Ketchy Shuby", "Till Your Well Runs Dry", "Brand New Second Hand"] },
    { id: 30, title: "Hot Shot", artist: "Shaggy", genre: "REGGAE", img: "images/Hot Shot.png", desc: "Apr 18, 2001", tracks: ["Hot Shot", "Lonely Lover", "It Wasn't Me", "Freaky Girl", "Leave It To Me", "Angel", "Hope", "Keep'n It Real", "Luv Me, Luv Me", "Not Fair", "Hey Love", "Why Me Lord?", "Joy You Bring", "Chica Bonita", "Dance & Shout", "Why You Mad At Me", "It Wasn't Me (Crash & Burn Remix)", "Dance & Shout (Klub Kings Klub Remix)"] },
    
    // ROMANCE
    { id: 31, title: "Divide", artist: "Ed Sheeran", genre: "ROMANCE", img: "images/Divide.png", desc: "Mar 3, 2017", tracks: ["Eraser", "Castle On The Hill", "Dive", "Shape Of You", "Perfect", "Galway Girl", "Happier", "New Man", "Hearts Don't Break Around Here", "What Do I Know?", "How Would You Feel (Paean)", "Supermarket Flowers", "Barcelona", "Bibia Be Ye Ye", "Nancy Mulligan", "Save Myself"] },
    { id: 32, title: "25", artist: "Adele", genre: "ROMANCE", img: "images/25.png", desc: "Nov 20, 2015", tracks: ["Hello", "Send My Love (To Your New Lover)", "I Miss You", "When We Were Young", "Remedy", "Water Under The Bridge", "River Lea", "Love In The Dark", "Million Years Ago", "All I Ask", "Sweetest Devotion", "Can't Let Go", "Lay Me Down", "Why Do You Love Me"] },
    { id: 33, title: "The Bodyguard", artist: "Various Artists", genre: "ROMANCE", img: "images/The Bodyguard.png", desc: "Dec 5, 1992", tracks: ["I Will Always Love You", "I Have Nothing", "I'm Every Woman", "Run To You", "Queen Of The Night", "Jesus Loves Me", "Even If My Heart Would Break", "Someday (I'm Coming Back)", "It's Gonna Be A Lovely Day", "(What's So Funny 'Bout) Peace, Love And Understanding", "Waiting For You", "Trust In Me", "Theme From The Bodyguard"] },
    { id: 34, title: "Love in the Future", artist: "John Legend", genre: "ROMANCE", img: "images/Love in the Future.png", desc: "Jan 21, 2015", tracks: ["Love In The Future (Intro)", "The Beginning...", "Open Your Eyes", "Made To Love", "Who Do We Think We Are", "All Of Me", "Hold On Longer", "Save The Night", "Tomorrow", "What If I Told You? (Interlude)", "Dreams", "Wanna Be Loved", "Angel (Interlude)", "You & I (Nobody In The World)", "Asylum", "Caught Up", "Dancing In The Dark (Live)", "Bridge Over Troubled Water (Live)", "Ordinary People (Live)", "All Of Me (Live)", "All Of Me (Tiësto's Birthday Treatment Remix - Radio Edit)", "You And I (Nobody In The World) (Benny Cassette Remix)"] },
    { id: 35, title: "Doo-Wops & Hooligans", artist: "Bruno Mars", genre: "ROMANCE", img: "images/Doo-Wops & Hooligans.png", desc: "Jan 12, 2011", tracks: ["Grenade", "Just The Way You Are", "Our First Time", "Runaway Baby", "The Lazy Song", "Marry You", "Talking To The Moon", "Liquor Store Blues", "Count On Me", "The Other Side", "Just The Way You Are", "Somewhere In Brooklyn (EP Version)", "Talking To The Moon (Acoustic Piano Version)", "Just The Way You Are (Live)", "Grenade (Live)", "The Other Side (Live)"] },
    
    // TECHNO
    { id: 36, title: "Selected", artist: "Charlotte de Witte", genre: "TECHNO", img: "images/Selected.png", desc: "Nov 15, 2019", tracks: ["Selected", "Form", "Time", "Amar"] },
    { id: 37, title: "Contradiction", artist: "Amelie Lens", genre: "TECHNO", img: "images/Contradiction.png", desc: "Apr 14, 2017", tracks: ["Contradiction", "Drift", "Resonance"] },
    { id: 38, title: "Phuture 2000", artist: "Carl Cox", genre: "TECHNO", img: "images/Phuture 2000.png", desc: "Apr 26, 1999", tracks: ["I Want You", "Phuture 2000", "Dr. Funk"] },
    { id: 39, title: "I Hear You", artist: "Peggy Gou", genre: "TECHNO", img: "images/I Hear You.png", desc: "Jun 7, 2024", tracks: ["Your Art", "Back To One", "I Believe In Love Again", "All That", "(It Goes Like) Nanana", "Lobster Telephone", "Seoulsi Peggygou", "I Go", "Purple Horizon", "1+1=11", "I Believe In Love Again (Jex Opolis Remix)", "1+1=11 (Beatless Mix)", "(It Goes Like) Nanana (Original Mix)"] },
    { id: 40, title: "Space Diver", artist: "Boris Brejcha", genre: "TECHNO", img: "images/Space Diver.png", desc: "Jan 24, 2020", tracks: ["Gravity", "Space Diver", "Purple Noise"] }
];

const newsData =
[
    { id: 1, title: "21 Savage Plays it a Little Too Tough", category: "Album Review", date: "16 Dec 2025", img: "images/news1.png", content: "The Atlanta rap superstar tries satiating hardcore fans with mixed results on What Happened to the Streets?" },
    { id: 2, title: "New Pink Floyd Box Set Finally Reveals Which One's 'Pink'", category: "Album Review", date: "15 Dec 2025", img: "images/news2.png", content: "A stunning 50th-anniversary edition of Wish You Were Here is filled with heroes and ghosts, as well as demos, outtakes, and official bootleg recordings" }
];

const ui = 
{
    currentAlbum: null,
    favorites: JSON.parse(localStorage.getItem('neon_favs')) || [],

    init: function() 
    {
        this.renderCards(albums);
        this.renderNews();
        this.setupSearch();
    },

    renderCards: function(data) 
    {
        const grid = document.getElementById('albumGrid');
        const countBadge = document.getElementById('itemCount');
        
        if(!grid) return;
        grid.innerHTML = "";
        countBadge.innerText = `${data.length} items`;

        data.forEach(album => 
        {
            const card = document.createElement('div');
            
            card.className = 'card';
            card.onclick = () => this.openDetail(album);
            card.innerHTML = `
                <div class="card-overlay"><i class="fas fa-eye view-icon"></i></div>
                <img src="${album.img}" alt="${album.title}">
                <div class="card-info">
                    <span class="badge">${album.genre}</span>
                    <div class="card-title">${album.title}</div>
                    <div class="card-artist">${album.artist}</div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    renderNews: function() 
    {
        const grid = document.getElementById('newsGrid');
        
        if(!grid) return;
        grid.innerHTML = "";
        newsData.forEach(news => 
        {
            const card = document.createElement('div');
            
            card.className = 'news-card';
            card.innerHTML = `
                <img src="${news.img}" class="news-img">
                <div class="news-content">
                    <span class="news-cat">${news.category}</span>
                    <div class="news-title">${news.title}</div>
                    <div class="news-footer"><span>${news.date}</span></div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    openDetail: function(album) 
    {
        this.currentAlbum = album;
        
        document.getElementById('m-img').src = album.img;
        document.getElementById('m-title').innerText = album.title;
        document.getElementById('m-artist').innerText = album.artist;
        document.getElementById('m-desc').innerText = album.desc;
        document.getElementById('m-genre').innerText = album.genre;

        const list = document.getElementById('m-tracks');
        list.innerHTML = album.tracks.map((t, i) => `
            <div class="track-item">
                <div class="track-left"><b>${i+1}</b> ${t}</div>
                <i class="far fa-heart"></i>
            </div>
        `).join('');

        this.updateLikeButton(album.id);
        document.getElementById('detailModal').classList.add('active');
    },

    updateLikeButton: function(id) 
    {
        const btn = document.getElementById('m-like-btn');
        if (this.favorites.includes(id)) 
        {
            btn.innerHTML = '<i class="fas fa-heart"></i> Tersimpan di Favorit';
            btn.style.color = "#ff4d4d";
        }
        else 
        {
            btn.innerHTML = '<i class="far fa-heart"></i> Simpan ke Favorit';
            btn.style.color = "#b8c0ff";
        }
    },

    showAlbums: function(genre, el) 
    {
        document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
        
        el.classList.add('active');
        
        document.getElementById('albumGrid').style.display = 'grid';
        document.getElementById('newsGrid').style.display = 'none';
        
        const filtered = genre === 'all' ? albums : albums.filter(a => a.genre === genre);
        this.renderCards(filtered);
    },

    showNews: function(el) 
    {
        document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
        
        el.classList.add('active');
        
        document.getElementById('albumGrid').style.display = 'none';
        document.getElementById('newsGrid').style.display = 'grid';
    },

    openLogin: function() { document.getElementById('loginModal').classList.add('active'); },
    closeLogin: function() { document.getElementById('loginModal').classList.remove('active'); },
    closeModal: function(id) { document.getElementById(id).classList.remove('active'); },
    
    switchAuth: function(mode) 
    {
        document.getElementById('loginView').style.display = mode === 'login' ? 'block' : 'none';
        document.getElementById('registerView').style.display = mode === 'register' ? 'block' : 'none';
    },

    showToast: function(msg, type = "success") 
    {
        const container = document.getElementById('toast-container');
        if(!container) return;
        
        const div = document.createElement('div');
        
        div.className = `toast ${type}`;
        div.innerHTML = msg;
        
        container.appendChild(div);
        
        setTimeout(() => 
        {
            div.style.opacity = '0';
            setTimeout(() => div.remove(), 500);
        }, 3000);
    },

    setupSearch: function() 
    {
        document.getElementById('searchInput').addEventListener('keyup', (e) => 
        {
            const val = e.target.value.toLowerCase();
            const filtered = albums.filter(a => a.title.toLowerCase().includes(val) || a.artist.toLowerCase().includes(val));
            
            this.renderCards(filtered);
        });
    }
};

function toggleLikeModal() 
{
    if (typeof IS_LOGGED_IN === 'undefined' || IS_LOGGED_IN !== true) 
    {
        ui.showToast("Silakan login terlebih dahulu!", "error");
        ui.openLogin();
        
        return;
    }

    const albumId = ui.currentAlbum.id;
    const btn = document.getElementById('m-like-btn');
    const formData = new FormData();
    
    formData.append('album_id', albumId);

    fetch('toggle_favorite.php', 
    {
        method: 'POST',
        body: formData
    })
    
    .then(res => res.json())
    .then(data => 
    {
        if (data.status === 'liked')
        {
            ui.showToast("❤️ Berhasil disimpan ke favorit!");
            
            btn.innerHTML = '<i class="fas fa-heart"></i> Tersimpan di Favorit';
            btn.style.color = "#ff4d4d";
            
            if (!ui.favorites.includes(albumId)) ui.favorites.push(albumId);
        }
        else if (data.status === 'unliked') 
        {
            ui.showToast("💔 Dihapus dari favorit");
            
            btn.innerHTML = '<i class="far fa-heart"></i> Simpan ke Favorit';
            btn.style.color = "#b8c0ff";
            
            ui.favorites = ui.favorites.filter(id => id !== albumId);
        }
        localStorage.setItem('neon_favs', JSON.stringify(ui.favorites));
    })
    .catch(err => 
    {
        console.error(err);
        ui.showToast("Gagal menyambung ke database", "error");
    });
}

function showFavorites(el) 
{
    if (typeof IS_LOGGED_IN === 'undefined' || IS_LOGGED_IN === false) 
    {
        ui.showToast("Login untuk melihat favorit kamu!", "error");
        ui.openLogin();
        
        return;
    }
    
    document.querySelectorAll('.menu a').forEach(a => a.classList.remove('active'));
    el.classList.add('active');
    const favData = albums.filter(a => ui.favorites.includes(a.id));
    ui.renderCards(favData);
}

const rating = 
{
    rateAlbum: function(n) 
    {
        if (typeof IS_LOGGED_IN === 'undefined' || IS_LOGGED_IN === false) 
        {
            ui.showToast("Login dulu untuk kasih rating!", "error");
            ui.openLogin();
            
            return;
        }
        
        const stars = document.querySelectorAll('#albumStars i');
        stars.forEach((s, i) => s.className = i < n ? 'fas fa-star active' : 'far fa-star');
        document.getElementById('albumRatingValue').innerText = `${n}/5`;
        ui.showToast(`Kamu memberi rating ${n} bintang!`);
    }
};

function scrollToGrid() { document.getElementById('content-area').scrollIntoView({behavior: 'smooth'}); }
window.onload = () => ui.init();