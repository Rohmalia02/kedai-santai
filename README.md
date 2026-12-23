# Kedai Santai — Aplikasi Kasir & Pencatatan Kasbon

Prototype web interaktif **Warung Sembako & Warkop** berbasis **HTML, CSS, dan Vanilla JavaScript** tanpa build step rumit, siap langsung di-hosting di **Vercel**.

## Struktur File
```text
├── index.html      # Halaman utama (toolbar mode, frame HP, blueprint gallery)
├── styles.css      # Desain mobile-first, warna biru royal, print struk thermal
├── app.js          # State localStorage, seed data awal, dan logika 13 layar
├── vercel.json     # Konfigurasi static hosting Vercel
└── README.md       # Panduan singkat penggunaan & deploy
```

## Dua Mode Tampilan
1. **Mode Interaktif (Single Screen)** — Frame smartphone di tengah layar desktop (responsif penuh di HP) untuk mencoba alur aplikasi secara langsung.
2. **Galeri 12 Layar (Blueprint View)** — Menampilkan **13 rancangan layar lengkap** (termasuk Pengaturan) secara *real-time*. Klik layar mana saja untuk langsung membukanya di Mode Interaktif.

## Daftar Layar
1. **Splash Screen** — Logo, indikator memuat, auto-lanjut ke Login (atau klik tombol langsung)
2. **Login** — Username/Password, toggle lihat password, *Ingat saya*, akun demo (`admin` / `123456`)
3. **Beranda** — Kartu *Penjualan Hari Ini* (`Rp 1.250.000` awal, update otomatis), menu 6 ikon, bottom nav
4. **Produk** — Search bar, daftar produk (Beras, Minyak, Telur, dll), Edit/Hapus, FAB `+`
5. **Tambah/Ubah Produk** — Nama, harga jual, satuan (`kg`, `ltr`, `pcs`, `pack`), stok awal, batas menipis
6. **Kasir** — Quick-add produk, keranjang +/- otomatis, metode **Tunai / QRIS / Kasbon**, hitung kembalian
7. **Transaksi Berhasil** — Checkmark hijau, total pembayaran, modal **Cetak Struk** (`window.print()`)
8. **Stok Barang** — Search bar, tabel `Produk | Stok | Status` (*Aman* hijau / *Menipis* kuning), modal **Perbarui Stok**
9. **Kasbon** — Daftar pelanggan berutang (Pak Budi, Bu Rina, Pak Andi), detail/bayar sebagian/lunasi
10. **Tambah Kasbon** — Nama pelanggan, nominal, tanggal, catatan
11. **Riwayat Transaksi** — Filter tanggal (`01 Jan 2026 s.d. 31 Jan 2026` / Semua / Hari Ini), **Unduh Excel (CSV)**
12. **Laporan** — Tab **Penjualan / Kasbon / Stok**, total dinamis (`Rp 32.480.000` awal), grafik batang, **Unduh Excel (CSV)**
13. **Pengaturan** — Profil Toko, Kelola Pengguna, Backup Data (`.json`), Reset Data Demo, Tentang Aplikasi, Keluar

## Penyimpanan Data
- Semua data (produk, stok, keranjang, kasbon, riwayat transaksi, profil toko, pengguna) disimpan otomatis di `localStorage` browser dengan key `kedai_santai_state_v1`.
- Gunakan tombol **Reset Data Demo** di header atas atau menu **Pengaturan** untuk mengembalikan data contoh awal kapan saja.

## Cara Deploy ke Vercel
1. Upload atau push seluruh folder ini ke repository **GitHub** (atau GitLab/Bitbucket).
2. Login ke [vercel.com](https://vercel.com), klik **Add New → Project**, lalu **Import** repository Anda.
3. Pada pengaturan project:
   - **Framework Preset**: `Other`
   - **Build Command**: *(kosongkan)*
   - **Output Directory**: `.` (root)
4. Klik **Deploy** — selesai dalam hitungan detik!
