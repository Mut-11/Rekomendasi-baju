# Sistem Rekomendasi Baju Berbasis Matriks

Aplikasi web proyek akhir mata kuliah **Aljabar Matriks (Proyek 1)** yang dibangun menggunakan **HTML, CSS, dan JavaScript murni** tanpa pustaka matriks eksternal.

Repositori GitHub: https://github.com/Mut-11/Rekomendasi-baju

## Pembagian Arsitektur

1. **Mesin Inti — Tab `Rating & Aljabar` (`aljabar.js`)**:
   - Matriks rating sintetis `R` berukuran `5 × 6` (5 pengguna `U1`–`U5` × 6 baju inti, rating bulat `1`–`5`; sel kosong berarti belum dirating dan **tidak** dianggap `0`).
   - Kemiripan antar pengguna dihitung dengan **Cosine Similarity** hanya pada irisan item yang sama-sama dirating (`sim`).
   - Profil gaya pengguna `p` di ℝ³ dipetakan menjadi skor gaya 6 item lewat **transformasi linear** `s = T · p`.
   - Bobot kriteria `w = [0.500, 0.300, 0.200]` dicari dari **SPL** `A · w = b` dengan eliminasi **Gauss-Jordan (OBE)** (`rref`, `solve`).
   - Skor rekomendasi Top 3: `Skor = w1 · Kemiripan + w2 · Gaya (T·p) + w3 · Rata-rata item`, dilengkapi ringkasan langkah hitung per item.
2. **Modul Eksplorasi 7 Materi (dalam tab `Rating & Aljabar`)**:
   - Operasi matriks pada fitur `F` (`FᵀF`, `F + F`, `0.5F`) dan transpose `Rᵀ`.
   - Determinan kofaktor (`det`) pada submatriks `2 × 2` serta contoh matriks singular (`det = 0`, bukan skor kualitas).
   - Langkah OBE Gauss-Jordan dan uji SPL singular (tak hingga solusi & tidak ada solusi).
   - Ruang vektor (matriks kemiripan `S` dan `rank(F) = 3`).
   - Nilai dan vektor eigen dominan (`power iteration`) lengkap dengan verifikasi `S · v ≈ λ · v` dan galat residu `‖S·v − λ·v‖`.
3. **Fitur Pendamping — 4 Tab Katalog (`script.js`)**:
   - Tab **Rekomendasi** (berdasarkan baju favorit atau preset gaya/acara), **Matriks Fitur** (`16 × 10`), **Heatmap Kemiripan**, dan **Tambah Baju** (disimpan di `localStorage`), serta tombol **Mode Gelap / Mode Terang**.

## Struktur File

```text
rekomendasi-baju-matriks/
├── index.html   # Halaman utama (5 tab; tab awal Rating & Aljabar) dan tombol tema
├── style.css    # Tata letak responsif dan tema terang/gelap
├── aljabar.js   # Mesin inti 5x6 dan modul eksplorasi 7 materi Aljabar Matriks
├── script.js    # Fitur pendamping katalog 16 baju (10 fitur biner) dan localStorage
└── README.md    # Dokumentasi arsitektur, cara menjalankan, dan deploy
```

## Cara Menjalankan Secara Lokal

1. Unduh atau clone repositori:
   ```bash
   git clone https://github.com/Mut-11/Rekomendasi-baju.git
   ```
2. Masuk ke folder `rekomendasi-baju-matriks/`.
3. Buka `index.html` langsung di browser (Chrome/Edge/Firefox), atau gunakan ekstensi **Live Server** di VS Code.
4. Pada tab awal **Rating & Aljabar**, pilih pengguna (`U1`–`U5`) atau ubah angka rating `1`–`5` pada matriks `R` untuk mengamati perubahan rekomendasi dan modul eksplorasi secara langsung.

## Cara Deploy ke GitHub Pages

1. Pastikan seluruh berkas aplikasi (`index.html`, `style.css`, `aljabar.js`, `script.js`, dan `README.md`) sudah berada di branch `main` (jika diletakkan di subfolder, arahkan publikasi atau pindahkan ke root/folder yang sesuai).
2. Buka **Settings → Pages** pada repositori GitHub.
3. Pada **Build and deployment → Source**, pilih **Deploy from a branch**, pilih branch `main`, lalu klik **Save**.
