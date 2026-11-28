# Ruang Main 🎈

Ruang Main adalah kumpulan mini game browser yang cerah, responsif, dan ramah anak. Mainkan kuis berhitung, susun kata, atau kartu memori. Skor tertinggi dan pilihan suara tersimpan secara lokal di browser.

## Isi permainan

- **Kuis Berhitung** — hitung soal penjumlahan, pengurangan, perkalian, dan pembagian sesuai level.
- **Susun Kata** — tebak kata dari petunjuk emoji dan huruf acak.
- **Kartu Memori** — cari pasangan kartu emoji dengan batas waktu dan kesempatan.
- Masing-masing permainan memiliki level Mudah, Sedang, dan Sulit, skor, penghitung waktu, nyawa/kesempatan, serta high score.
- Efek klik, benar, dan salah dibuat dengan Web Audio API; tidak memakai file audio eksternal.
- Tampilan menyesuaikan layar ponsel dan desktop. Semua tautan aset dan navigasi menggunakan relative path untuk mendukung GitHub Pages di subfolder.

## Struktur proyek

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── matematika.js
│   ├── tebak-kata.js
│   └── memori.js
├── games/
│   ├── matematika.html
│   ├── tebak-kata.html
│   └── memori.html
└── README.md
```

## Menjalankan di komputer

Ini adalah aplikasi web statis, jadi **tidak memerlukan PHP, Laravel, Composer, atau proses build**. Untuk mencoba:

1. Clone repository:
   ```bash
   git clone https://github.com/sitiamalia405/laravel-adminlte-game-collection.git
   cd laravel-adminlte-game-collection
   ```
2. Buka `index.html` di browser. Atau jalankan server lokal sederhana agar perilakunya menyerupai hosting:
   ```bash
   python3 -m http.server 8000
   ```
3. Buka `http://localhost:8000`.

Google Fonts dimuat dari CDN untuk Fredoka dan Nunito; jika koneksi internet tidak tersedia, browser akan memakai font cadangan.

## Deploy ke GitHub Pages

1. Pastikan seluruh file sudah di-commit dan di-push ke branch `main`.
2. Di GitHub, buka repository **Settings → Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/(root)`, lalu tekan **Save**.
5. Tunggu proses publikasi selesai. Situs akan tersedia di alamat seperti:
   `https://sitiamalia405.github.io/laravel-adminlte-game-collection/`

File HTML menggunakan path relatif (`./`, `../`), jadi berfungsi baik saat situs berada di root maupun subfolder Pages. Perubahan berikutnya akan diterbitkan ketika di-push ke branch yang dipilih. GitHub Pages menyajikan situs statis; backend PHP/Laravel tidak dijalankan di GitHub Pages.

## Penyimpanan skor dan suara

Skor tertinggi per game dan status mute disimpan menggunakan `localStorage` browser, dengan kunci berawalan `ruangmain:`. Data ini hanya tersedia pada browser dan perangkat tempat permainan dimainkan; hapus data situs di browser untuk mengatur ulang.

## Teknologi

HTML5, CSS3, Vanilla JavaScript (ES6+), Google Fonts CDN, Web Audio API, dan `localStorage`.
