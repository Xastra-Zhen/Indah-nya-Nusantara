
        
        function openModal(destination) {
            const data = destinations[destination];
            const modal = document.getElementById('destinationModal');
            const modalHeader = document.getElementById('modalHeader');
            const modalBody = document.getElementById('modalBody');

            modalHeader.style.backgroundImage = `url('${data.image}')`;
            modalHeader.innerHTML = `<h2 class="modal-title">${data.title}</h2>`;

            modalBody.innerHTML = `
                <div class="modal-section">
                    <h3>Tentang Destinasi</h3>
                    <p>${data.description}</p>
                    <p>${data.details}</p>
                </div>

                <div class="modal-section">
                    <h3>Aktivitas yang Bisa Dilakukan</h3>
                    <ul style="list-style: none; padding-left: 0;">
                        ${data.activities.map(activity => `<li style="margin-bottom: 0.5rem; color: #666;">${activity}</li>`).join('')}
                    </ul>
                </div>

                <div class="modal-section">
                    <h3>Informasi Praktis</h3>
                    <div class="modal-info-grid">
                        <div class="info-item">
                            <strong>📍 Lokasi</strong>
                            ${data.info.lokasi}
                        </div>
                        <div class="info-item">
                            <strong>📅 Waktu Kunjungan</strong>
                            ${data.info.waktuKunjungan}
                        </div>
                        <div class="info-item">
                            <strong>💰 Harga Tiket</strong>
                            ${data.info.hargaTiket}
                        </div>
                        <div class="info-item">
                            <strong>🕐 Jam Buka</strong>
                            ${data.info.jamBuka}
                        </div>
                    </div>
                </div>

                <div class="modal-section">
                    <h3>Tips Berwisata</h3>
                    <div class="tips-list">
                        <ul>
                            ${data.tips.map(tip => `<li>${tip}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            const modal = document.getElementById('destinationModal');
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

       
        document.getElementById('destinationModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });

    
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.slider-dot');

        function showSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            currentSlide = (n + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        function changeSlide(direction) {
            showSlide(currentSlide + direction);
        }

        function goToSlide(n) {
            showSlide(n);
        }

        
        setInterval(() => {
            changeSlide(1);
        }, 5000);

        // Scroll to destinations
        function scrollToDestinations() {
            document.getElementById('destinations').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        // Smooth scroll behavior for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
//full ai
        // =================================================================
// LOGIKA TOGGLE DROPDOWN BAHASA (CLICK)
// =================================================================

// 1. Dapatkan elemen tombol toggle dan dropdown
const langToggle = document.getElementById('lang-toggle');
const langDropdown = document.querySelector('.lang-dropdown');
const langSwitcher = document.querySelector('.language-switcher');

// 2. Tambahkan event listener untuk klik pada tombol/area switcher
langSwitcher.addEventListener('click', function(event) {
    // Hentikan penyebaran event agar tidak menutup saat langsung diklik
    event.stopPropagation();
    
    // Toggle class 'show' pada dropdown untuk menampilkan/menyembunyikan
    langDropdown.classList.toggle('show');
});

// 3. Tambahkan event listener untuk menutup dropdown saat klik di luar area
document.addEventListener('click', function() {
    // Pastikan dropdown tertutup jika ada klik di tempat lain
    if (langDropdown.classList.contains('show')) {
        langDropdown.classList.remove('show');
    }
});
// (Tempatkan di sini)
        // =================================================================
// KAMUS TERJEMAHAN LENGKAP (FULL TRANSLATION DICTIONARY)
// =================================================================
const translations = {
    "id": {
        "nav_logo": "🏝️ Jelajah Indahnya indonesia",
        "nav_home": "Beranda",
        "nav_destinations": "Destinasi",
        "nav_about": "Tentang Kami",
        "nav_lang": "Bahasa",
        
        // Hero Sliders
        "slide1_title": "Jelajahi Keindahan Indonesia",
        "slide1_tagline": "Temukan destinasi wisata menakjubkan di seluruh Nusantara",
        "slide1_button": "Mulai Petualangan",

        "slide2_title": "Pantai Eksotis Indonesia",
        "slide2_tagline": "Rasakan sensasi pasir putih dan ombak yang menenangkan",
        "slide2_button": "Eksplorasi Sekarang",

        "slide3_title": "Gunung & Pegunungan",
        "slide3_tagline": "Taklukkan puncak tertinggi dan saksikan pemandangan spektakuler",
        "slide3_button": "Lihat Destinasi",

        // Section Titles
        "section_title_destinations": "Destinasi Populer",
        "section_title_about": "Tentang Kami",
        "about_text": "Kami adalah tim siswa smk 3 metro yang bersemangat dalam mempromosikan keindahan wisata Indonesia.",
        
        // Footer
        "footer_text": "&copy; 2024 Jelajah Nusantara. Dibuat dengan ❤️ oleh Tim Firdan, Fandy, Wahyu, dan Gilas",
        
        // Modal & Destination Content
        "modal_title_about": "Tentang Destinasi",
        "modal_title_activities": "Aktivitas yang Bisa Dilakukan",
        "modal_title_info": "Informasi Praktis",
        "modal_title_tips": "Tips Berwisata",
        "info_location": "📍 Lokasi",
        "info_time": "📅 Waktu Kunjungan",
        "info_ticket": "💰 Harga Tiket",
        "info_hours": "🕐 Jam Buka",

        "destinations": {
            "kuta": {
                "card_title": "Pantai Kuta, Bali",
                "card_desc": "Nikmati sunset spektakuler di salah satu pantai paling terkenal di Indonesia.",
                "tag": "Pantai",
                "description": "Pantai Kuta adalah salah satu pantai paling ikonik di Bali yang terkenal dengan keindahan sunset-nya. Dengan pasir putih yang halus membentang sepanjang 2,5 kilometer dan ombak yang konsisten, pantai ini menjadi surga bagi para peselancar pemula maupun profesional.",
                "details": "Terletak di sebelah barat daya Denpasar, Pantai Kuta telah menjadi destinasi wisata sejak tahun 1970-an. Pantai ini menawarkan berbagai fasilitas modern seperti restoran, bar, spa, dan pusat perbelanjaan yang berdekatan. Suasana pantai yang hidup dengan berbagai aktivitas mulai dari berjemur, bermain voli pantai, hingga menikmati pijat tradisional di tepi pantai.",
                "activities": [
                    "🏄‍♂️ Berselancar - Ombak yang sempurna untuk pemula",
                    "🌅 Menikmati sunset - Pemandangan matahari terbenam yang spektakuler",
                    "🛍️ Belanja oleh-oleh - Banyak toko dan pasar seni di sekitar pantai",
                    "🍽️ Kuliner seafood - Restoran tepi pantai dengan menu laut segar"
                ],
                "info": {
                    "lokasi": "Kuta, Badung, Bali",
                    "waktuKunjungan": "Sepanjang tahun, terbaik Apr-Okt",
                    "hargaTiket": "Gratis",
                    "jamBuka": "24 Jam"
                },
                "tips": [
                    "Datang sore hari untuk menikmati sunset terbaik",
                    "Hindari meninggalkan barang berharga tanpa pengawasan",
                    "Gunakan sunscreen dengan SPF tinggi",
                    "Negosiasi harga saat menyewa papan selancar"
                ]
            },
            "bromo": {
                "card_title": "Gunung Bromo, Jawa Timur",
                "card_desc": "Saksikan keajaiban sunrise di atas lautan pasir dengan latar gunung berapi.",
                "tag": "Gunung",
                "description": "Gunung Bromo adalah gunung berapi aktif yang terletak di Taman Nasional Bromo Tengger Semeru. Dengan ketinggian 2.329 meter di atas permukaan laut, Bromo terkenal dengan pemandangan sunrise yang menakjubkan dan lautan pasir yang luas.",
                "details": "Bromo merupakan bagian dari Massif Tengger yang memiliki kawah dengan diameter sekitar 800 meter. Nama Bromo berasal dari kata 'Brahma', dewa pencipta dalam agama Hindu. Setiap tahun, masyarakat suku Tengger mengadakan upacara Yadnya Kasada untuk menghormati Sang Hyang Widhi.",
                "activities": [
                    "🌄 Sunrise viewing - Pemandangan matahari terbit dari Penanjakan",
                    "🐴 Berkuda - Menjelajahi lautan pasir dengan kuda",
                    "⛰️ Hiking - Mendaki kawah Bromo",
                    "📸 Fotografi - Spot foto yang instagramable"
                ],
                "info": {
                    "lokasi": "Probolinggo & Pasuruan, Jawa Timur",
                    "waktuKunjungan": "Apr-Nov (musim kering)",
                    "hargaTiket": "Rp 34.000 - Rp 220.000",
                    "jamBuka": "24 Jam (sunrise pukul 04.00)"
                },
                "tips": [
                    "Siapkan jaket tebal karena suhu bisa mencapai 0°C",
                    "Booking penginapan dan tour jauh-jauh hari",
                    "Gunakan masker untuk melindungi dari debu vulkanik",
                    "Bawa senter atau headlamp untuk perjalanan pagi"
                ]
            },
             "toba": {
                "card_title": "Danau Toba, Sumatera Utara",
                "card_desc": "Danau vulkanik terbesar di Asia Tenggara dengan Pulau Samosir di tengahnya.",
                "tag": "Danau",
                "description": "Danau Toba adalah danau vulkanik terbesar di Indonesia dan Asia Tenggara yang terbentuk dari letusan super volcano sekitar 74.000 tahun lalu. Di tengah danau terdapat Pulau Samosir, sebuah pulau yang hampir sama luasnya dengan Singapura.",
                "details": "Dengan luas sekitar 1.145 km² dan kedalaman maksimal 505 meter, Danau Toba menjadi destinasi wisata alam dan budaya yang sempurna. Keindahan panorama danau yang dikelilingi pegunungan, ditambah dengan kehangatan dan keramahan masyarakat Batak, membuat pengalaman berkunjung menjadi tak terlupakan.",
                "activities": [
                    "🚤 Naik kapal ferry - Menyeberang ke Pulau Samosir",
                    "🏊‍♂️ Berenang - Air danau yang sejuk dan jernih",
                    "🎭 Wisata budaya - Mengenal tradisi Batak",
                    "🚴‍♂️ Bersepeda - Keliling Pulau Samosir"
                ],
                "info": {
                    "lokasi": "Kabupaten Toba Samosir, Sumut",
                    "waktuKunjungan": "Sepanjang tahun",
                    "hargaTiket": "Gratis (bayar ferry Rp 15.000)",
                    "jamBuka": "24 Jam"
                },
                "tips": [
                    "Kunjungi desa tradisional Batak seperti Tomok dan Ambarita",
                    "Coba makanan khas seperti Arsik dan Saksang",
                    "Sewa motor untuk keliling Pulau Samosir",
                    "Jangan lewatkan air terjun Sipiso-piso"
                ]
            },
            "komodo": {
                "card_title": "Pulau Komodo, NTT",
                "card_desc": "Rumah bagi komodo, kadal terbesar di dunia.",
                "tag": "Pulau",
                "description": "Taman Nasional Komodo adalah rumah bagi komodo (Varanus komodoensis), kadal terbesar di dunia yang hanya ada di Indonesia. Pulau ini merupakan Situs Warisan Dunia UNESCO dan salah satu dari 7 Keajaiban Alam Baru Dunia.",
                "details": "Taman Nasional ini terdiri dari tiga pulau besar (Komodo, Rinca, dan Padar) serta 26 pulau kecil lainnya. Selain komodo, kawasan ini juga menawarkan keindahan bawah laut yang spektakuler dengan lebih dari 1.000 spesies ikan dan 260 spesies karang.",
                "activities": [
                    "🦎 Trekking komodo - Melihat komodo di habitat aslinya",
                    "🤿 Snorkeling & diving - Keanekaragaman hayati laut",
                    "⛰️ Hiking Pulau Padar - View point terbaik",
                    "🏖️ Pink Beach - Pantai pasir pink yang langka"
                ],
                "info": {
                    "lokasi": "Kabupaten Manggarai Barat, NTT",
                    "waktuKunjungan": "Apr-Des (hindari musim hujan)",
                    "hargaTiket": "Rp 150.000 - Rp 5.000.000 (paket)",
                    "jamBuka": "06.00 - 17.00 WIB"
                },
                "tips": [
                    "Wajib didampingi ranger saat trekking",
                    "Jaga jarak minimal 2-3 meter dari komodo",
                    "Bawa kamera underwater untuk dokumentasi",
                    "Booking kapal liveaboard untuk pengalaman lengkap"
                ]
            },
             "borobudur": {
                "card_title": "Candi Borobudur, Jawa Tengah",
                "card_desc": "Candi Buddha terbesar di dunia dan warisan dunia UNESCO.",
                "tag": "Sejarah",
                "description": "Candi Borobudur adalah candi Buddha terbesar di dunia yang dibangun pada abad ke-9 Masehi pada masa pemerintahan Wangsa Syailendra. Sebagai Situs Warisan Dunia UNESCO, Borobudur memiliki 504 arca Buddha dan 2.672 panel relief.",
                "details": "Dengan arsitektur yang menakjubkan, Borobudur dibangun dari 2 juta blok batu andesit tanpa menggunakan semen. Struktur candi terdiri dari 9 tingkat: 6 tingkat berbentuk bujur sangkar dan 3 tingkat berbentuk lingkaran yang melambangkan konsep kosmologi Buddha.",
                "activities": [
                    "🌅 Sunrise viewing - Menyaksikan matahari terbit",
                    "🏛️ Wisata sejarah - Mempelajari relief dan arsitektur",
                    "📸 Fotografi - Spot foto ikonik Indonesia",
                    "🚴‍♂️ Bersepeda - Keliling kawasan candi"
                ],
                "info": {
                    "lokasi": "Magelang, Jawa Tengah",
                    "waktuKunjungan": "Sepanjang tahun, terbaik Apr-Okt",
                    "hargaTiket": "Rp 50.000 - Rp 750.000 (sunrise)",
                    "jamBuka": "06.00 - 17.00 WIB"
                },
                "tips": [
                    "Booking tiket sunrise untuk pengalaman terbaik",
                    "Gunakan pakaian sopan (tidak terlalu terbuka)",
                    "Datang pagi hari untuk menghindari keramaian",
                    "Kunjungi museum Borobudur untuk info lebih lengkap"
                ]
            },
            "rajaampat": {
                "card_title": "Raja Ampat, Papua Barat",
                "card_desc": "Surga bagi para penyelam dengan keanekaragaman hayati laut terkaya.",
                "tag": "Diving",
                "description": "Raja Ampat adalah kepulauan yang terdiri dari lebih dari 1.500 pulau kecil dengan keanekaragaman hayati laut terkaya di dunia. Kawasan ini memiliki 75% spesies karang dunia dan lebih dari 1.400 spesies ikan.",
                "details": "Nama Raja Ampat berarti 'Empat Raja' yang merujuk pada empat pulau utama: Waigeo, Batanta, Salawati, dan Misool. Keindahan bawah lautnya yang spektakuler membuat Raja Ampat menjadi destinasi diving kelas dunia yang menarik perhatian peneliti dan penyelam dari seluruh penjuru dunia.",
                "activities": [
                    "🤿 Diving - Menjelajahi surga bawah laut",
                    "🛶 Island hopping - Mengunjungi pulau-pulau kecil",
                    "🏖️ Snorkeling - Melihat terumbu karang",
                    "🦅 Bird watching - Melihat Cendrawasih"
                ],
                "info": {
                    "lokasi": "Kabupaten Raja Ampat, Papua Barat",
                    "waktuKunjungan": "Okt-Apr (cuaca terbaik)",
                    "hargaTiket": "Rp 1.000.000 (PIN tag tahunan)",
                    "jamBuka": "Tergantung operator tour"
                },
                "tips": [
                    "Siapkan budget yang cukup, biaya relatif mahal",
                    "Booking homestay atau resort jauh-jauh hari",
                    "Bawa peralatan snorkeling/diving sendiri",
                    "Hormati adat dan budaya masyarakat Papua"
                ]
            }
        }
    },
    "en": {
        "nav_logo": "🏝️ Explore the Beauty of Indonesia",
        "nav_home": "Home",
        "nav_destinations": "Destinations",
        "nav_about": "About Us",
        "nav_lang": "Language",

        // Hero Sliders
        "slide1_title": "Explore the Beauty of Indonesia",
        "slide1_tagline": "Discover amazing tourist destinations throughout the Archipelago",
        "slide1_button": "Start Adventure",

        "slide2_title": "Exotic Beaches of Indonesia",
        "slide2_tagline": "Feel the sensation of white sand and calming waves",
        "slide2_button": "Explore Now",

        "slide3_title": "Mountains & Highlands",
        "slide3_tagline": "Conquer the highest peaks and witness spectacular views",
        "slide3_button": "View Destinations",

        // Section Titles
        "section_title_destinations": "Popular Destinations",
        "section_title_about": "About Us",
        "about_text": "We are a team of students from SMK 3 Metro passionate about promoting the tourism beauty of Indonesia.",

        // Footer
        "footer_text": "&copy; 2024 Explore Nusantara. Made with ❤️ by Team Firdan, Fandy, Wahyu, and Gilas",
        
        // Modal & Destination Content
        "modal_title_about": "About Destination",
        "modal_title_activities": "Activities to Do",
        "modal_title_info": "Practical Information",
        "modal_title_tips": "Travel Tips",
        "info_location": "📍 Location",
        "info_time": "📅 Best Time to Visit",
        "info_ticket": "💰 Ticket Price",
        "info_hours": "🕐 Opening Hours",

        "destinations": {
            "kuta": {
                "card_title": "Kuta Beach, Bali",
                "card_desc": "Enjoy spectacular sunsets at one of Indonesia's most famous beaches.",
                "tag": "Beach",
                "description": "Kuta Beach is one of the most iconic beaches in Bali, famous for its beautiful sunsets. With fine white sand stretching for 2.5 kilometers and consistent waves, this beach is a paradise for novice and professional surfers alike.",
                "details": "Located southwest of Denpasar, Kuta Beach has been a tourist destination since the 1970s. It offers various modern facilities such as nearby restaurants, bars, spas, and shopping centers. The beach atmosphere is lively with activities ranging from sunbathing and beach volleyball to enjoying traditional massages by the shore.",
                "activities": [
                    "🏄‍♂️ Surfing - Perfect waves for beginners",
                    "🌅 Sunset viewing - Spectacular sunset views",
                    "🛍️ Souvenir shopping - Many shops and art markets around the beach",
                    "🍽️ Seafood culinary - Beachside restaurants with fresh sea menus"
                ],
                "info": {
                    "lokasi": "Kuta, Badung, Bali",
                    "waktuKunjungan": "Year-round, best Apr-Oct",
                    "hargaTiket": "Free",
                    "jamBuka": "24 Hours"
                },
                "tips": [
                    "Arrive in the late afternoon to catch the best sunset",
                    "Avoid leaving valuables unattended",
                    "Use high SPF sunscreen",
                    "Negotiate prices when renting a surfboard"
                ]
            },
            "bromo": {
                "card_title": "Mount Bromo, East Java",
                "card_desc": "Witness the magic of sunrise over the sea of sand against the backdrop of an active volcano.",
                "tag": "Mountain",
                "description": "Mount Bromo is an active volcano located in the Bromo Tengger Semeru National Park. Standing at 2,329 meters above sea level, Bromo is famous for its stunning sunrise views and vast sea of sand.",
                "details": "Bromo is part of the Tengger Massif, featuring a crater about 800 meters in diameter. The name Bromo originates from 'Brahma', the Hindu creator deity. Annually, the Tengger tribe performs the Yadnya Kasada ceremony to honor Sang Hyang Widhi.",
                "activities": [
                    "🌄 Sunrise viewing - Sunrise view from Penanjakan viewpoint",
                    "🐴 Horse riding - Exploring the sea of sand on horseback",
                    "⛰️ Hiking - Climbing the Bromo crater",
                    "📸 Photography - Highly Instagrammable photo spots"
                ],
                "info": {
                    "lokasi": "Probolinggo & Pasuruan, East Java",
                    "waktuKunjungan": "Apr-Nov (dry season)",
                    "hargaTiket": "Rp 34,000 - Rp 220,000",
                    "jamBuka": "24 Hours (sunrise at 04.00 AM)"
                },
                "tips": [
                    "Prepare a thick jacket as temperatures can drop to 0°C",
                    "Book accommodation and tours well in advance",
                    "Use a mask to protect from volcanic dust",
                    "Bring a flashlight or headlamp for the early morning journey"
                ]
            },
             "toba": {
                "card_title": "Lake Toba, North Sumatra",
                "card_desc": "The largest volcanic lake in Southeast Asia with Samosir Island in the middle.",
                "tag": "Lake",
                "description": "Lake Toba is the largest volcanic lake in Indonesia and Southeast Asia, formed by a super volcano eruption approximately 74,000 years ago. In the middle of the lake lies Samosir Island, an island nearly as large as Singapore.",
                "details": "With an area of about 1,145 km² and a maximum depth of 505 meters, Lake Toba is a perfect natural and cultural tourist destination. The beautiful panoramic views of the lake surrounded by mountains, coupled with the warmth and hospitality of the Batak people, make the visiting experience unforgettable.",
                "activities": [
                    "🚤 Take a ferry - Crossing to Samosir Island",
                    "🏊‍♂️ Swimming - Cool and clear lake water",
                    "🎭 Cultural tourism - Learning about Batak traditions",
                    "🚴‍♂️ Cycling - Touring Samosir Island"
                ],
                "info": {
                    "lokasi": "Toba Samosir Regency, North Sumatra",
                    "waktuKunjungan": "Year-round",
                    "hargaTiket": "Free (ferry fee Rp 15,000)",
                    "jamBuka": "24 Hours"
                },
                "tips": [
                    "Visit traditional Batak villages like Tomok and Ambarita",
                    "Try local specialties such as Arsik and Saksang",
                    "Rent a motorbike to explore Samosir Island",
                    "Don't miss the Sipiso-piso waterfall"
                ]
            },
            "komodo": {
                "card_title": "Komodo Island, NTT",
                "card_desc": "Home to the Komodo dragon, the world's largest lizard.",
                "tag": "Island",
                "description": "Komodo National Park is home to the Komodo dragon (Varanus komodoensis), the world's largest lizard found only in Indonesia. The island is a UNESCO World Heritage Site and one of the New 7 Wonders of Nature.",
                "details": "The National Park consists of three large islands (Komodo, Rinca, and Padar) and 26 smaller islands. Besides the Komodo dragons, the area also offers spectacular underwater beauty with over 1,000 fish species and 260 coral species.",
                "activities": [
                    "🦎 Komodo trekking - Seeing Komodo dragons in their natural habitat",
                    "🤿 Snorkeling & diving - Rich marine biodiversity",
                    "⛰️ Padar Island Hiking - Best viewpoint",
                    "🏖️ Pink Beach - A rare pink sand beach"
                ],
                "info": {
                    "lokasi": "West Manggarai Regency, NTT",
                    "waktuKunjungan": "Apr-Dec (avoid rainy season)",
                    "hargaTiket": "Rp 150,000 - Rp 5,000,000 (package)",
                    "jamBuka": "06.00 AM - 05.00 PM WIB"
                },
                "tips": [
                    "Must be accompanied by a ranger when trekking",
                    "Maintain a distance of at least 2-3 meters from the Komodo dragons",
                    "Bring an underwater camera for documentation",
                    "Book a liveaboard boat for a complete experience"
                ]
            },
             "borobudur": {
                "card_title": "Borobudur Temple, Central Java",
                "card_desc": "The world's largest Buddhist temple and a UNESCO world heritage site.",
                "tag": "History",
                "description": "Borobudur Temple is the world's largest Buddhist temple built in the 9th century AD during the reign of the Syailendra Dynasty. As a UNESCO World Heritage Site, Borobudur features 504 Buddha statues and 2,672 relief panels.",
                "details": "With its stunning architecture, Borobudur was built from 2 million andesite stone blocks without using cement. The temple structure consists of 9 levels: 6 square levels and 3 circular levels, symbolizing the Buddhist cosmology concept.",
                "activities": [
                    "🌅 Sunrise viewing - Witnessing the sunrise",
                    "🏛️ Historical tour - Studying reliefs and architecture",
                    "📸 Photography - Iconic Indonesian photo spot",
                    "🚴‍♂️ Cycling - Touring the temple area"
                ],
                "info": {
                    "lokasi": "Magelang, Central Java",
                    "waktuKunjungan": "Year-round, best Apr-Oct",
                    "hargaTiket": "Rp 50,000 - Rp 750,000 (sunrise)",
                    "jamBuka": "06.00 AM - 05.00 PM WIB"
                },
                "tips": [
                    "Book sunrise tickets for the best experience",
                    "Wear modest clothing (not too revealing)",
                    "Arrive early in the morning to avoid crowds",
                    "Visit the Borobudur museum for more complete information"
                ]
            },
            "rajaampat": {
                "card_title": "Raja Ampat, West Papua",
                "card_desc": "A paradise for divers with the richest marine biodiversity.",
                "tag": "Diving",
                "description": "Raja Ampat is an archipelago consisting of more than 1,500 small islands with the richest marine biodiversity in the world. The area has 75% of the world's coral species and over 1,400 fish species.",
                "details": "The name Raja Ampat means 'Four Kings', referring to the four main islands: Waigeo, Batanta, Salawati, and Misool. Its spectacular underwater beauty makes Raja Ampat a world-class diving destination, attracting researchers and divers from all corners of the globe.",
                "activities": [
                    "🤿 Diving - Exploring the underwater paradise",
                    "🛶 Island hopping - Visiting small islands",
                    "🏖️ Snorkeling - Viewing coral reefs",
                    "🦅 Bird watching - Seeing the Bird of Paradise (Cendrawasih)"
                ],
                "info": {
                    "lokasi": "Raja Ampat Regency, West Papua",
                    "waktuKunjungan": "Oct-Apr (best weather)",
                    "hargaTiket": "Rp 1,000,000 (annual PIN tag)",
                    "jamBuka": "Depends on the tour operator"
                },
                "tips": [
                    "Prepare a sufficient budget, as costs are relatively high",
                    "Book homestays or resorts well in advance",
                    "Bring your own snorkeling/diving gear",
                    "Respect the customs and culture of the Papuan community"
                ]
            }
        }
    }
};

// Variabel untuk melacak bahasa saat ini
let currentLanguage = 'id';

// =================================================================
// Implementasi Fungsi setLanguage (Update Halaman Utama)
// =================================================================
function setLanguage(lang) {
    currentLanguage = lang;
    const t = translations[lang];

    // 1. Navigation Bar
    document.querySelector('.logo').innerHTML = t.nav_logo;
    document.querySelector('a[href="#home"]').innerText = t.nav_home;
    document.querySelector('a[href="#destinations"]').innerText = t.nav_destinations;
    document.querySelector('a[href="#about"]').innerText = t.nav_about;
    document.getElementById('lang-toggle').innerText = t.nav_lang;
    
    // 2. Hero Slider
    document.querySelector('.slide:nth-child(1) .slide-content h1').innerText = t.slide1_title;
    document.querySelector('.slide:nth-child(1) .slide-content p').innerText = t.slide1_tagline;
    document.querySelector('.slide:nth-child(1) .slide-content .cta-button').innerText = t.slide1_button;
    
    document.querySelector('.slide:nth-child(2) .slide-content h1').innerText = t.slide2_title;
    document.querySelector('.slide:nth-child(2) .slide-content p').innerText = t.slide2_tagline;
    document.querySelector('.slide:nth-child(2) .slide-content .cta-button').innerText = t.slide2_button;
    
    document.querySelector('.slide:nth-child(3) .slide-content h1').innerText = t.slide3_title;
    document.querySelector('.slide:nth-child(3) .slide-content p').innerText = t.slide3_tagline;
    document.querySelector('.slide:nth-child(3) .slide-content .cta-button').innerText = t.slide3_button;
    
    // 3. Destinations Section Title & Cards
    document.querySelector('#destinations .section-title').innerText = t.section_title_destinations;
    
    const destinationKeys = Object.keys(t.destinations);
    const destinationCards = document.querySelectorAll('.destination-card');

    destinationCards.forEach((card, index) => {
        const key = destinationKeys[index];
        const destData = t.destinations[key];
        
        // Memperbarui teks pada setiap kartu
        card.querySelector('h3').innerText = destData.card_title;
        card.querySelector('p').innerText = destData.card_desc;
        card.querySelector('.destination-tag').innerText = destData.tag;
    });

    // 4. About Section
    document.querySelector('#about .section-title').innerText = t.section_title_about;
    document.querySelector('#about p[style]').innerText = t.about_text; 
    
    // 5. Footer
    document.querySelector('footer p').innerHTML = t.footer_text; 

    // Simpan bahasa yang dipilih ke localStorage (opsional)
    localStorage.setItem('currentLang', lang);
}

// =================================================================
// Implementasi Fungsi openModal (Update Modal Content)
// =================================================================
function openModal(destinationKey) {
    // Ambil data dari objek translations berdasarkan bahasa aktif
    const currentTrans = translations[currentLanguage];
    const data = currentTrans.destinations[destinationKey];

    if (!data) return; // Pastikan data ada

    const modal = document.getElementById('destinationModal');
    const modalHeader = document.getElementById('modalHeader');
    const modalBody = document.getElementById('modalBody');

    // Menggunakan data gambar dari HTML awal (yang tidak perlu diterjemahkan)
    // Kita harus mengakses data gambar secara independen dari objek translations 
    // karena path gambar adalah tetap.
    // Solusi cepat: Ambil path gambar dari data ID sebelumnya atau simpan path gambar
    // di objek translations juga (seperti yang sudah dilakukan di ID)
    const originalImage = translations.id.destinations[destinationKey].image || `image/${destinationKey}.jpg`; 

    modalHeader.style.backgroundImage = `url('${originalImage}')`;
    modalHeader.innerHTML = `<h2 class="modal-title">${data.card_title}</h2>`;

    modalBody.innerHTML = `
        <div class="modal-section">
            <h3>${currentTrans.modal_title_about}</h3>
            <p>${data.description}</p>
            <p>${data.details}</p>
        </div>

        <div class="modal-section">
            <h3>${currentTrans.modal_title_activities}</h3>
            <ul style="list-style: none; padding-left: 0;">
                ${data.activities.map(activity => `<li style="margin-bottom: 0.5rem; color: #666;">${activity}</li>`).join('')}
            </ul>
        </div>

        <div class="modal-section">
            <h3>${currentTrans.modal_title_info}</h3>
            <div class="modal-info-grid">
                <div class="info-item">
                    <strong>${currentTrans.info_location}</strong>
                    ${data.info.lokasi}
                </div>
                <div class="info-item">
                    <strong>${currentTrans.info_time}</strong>
                    ${data.info.waktuKunjungan}
                </div>
                <div class="info-item">
                    <strong>${currentTrans.info_ticket}</strong>
                    ${data.info.hargaTiket}
                </div>
                <div class="info-item">
                    <strong>${currentTrans.info_hours}</strong>
                    ${data.info.jamBuka}
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h3>${currentTrans.modal_title_tips}</h3>
            <div class="tips-list">
                <ul>
                    ${data.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('destinationModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}