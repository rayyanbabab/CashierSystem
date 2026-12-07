# 🧾 Cashier System — Frontend POS & Dashboard Admin

Antarmuka web untuk sistem kasir (*Point of Sale*) dan manajemen toko berbasis **Next.js**, **React 19**, **TypeScript**, dan **Tailwind CSS v4**. Repository ini berfungsi sebagai frontend yang terhubung ke backend Laravel pada repository [`cashier-system-api`](https://github.com/rayyanbabab/cashier-system-api).

---

## 🚀 Fitur Utama

- **Dashboard Metrik Keuangan & Penjualan**: Visualisasi data penjualan, pengeluaran, dan laba/rugi (*profit/loss*) dengan format mata uang otomatis menggunakan **ApexCharts**.
- **Manajemen Produk & Detail Stok**: Pemantauan stok masuk/keluar, detail inventaris, dan pembaruan data produk melalui API.
- **Cetak Invoice (`/cetak_invoice`)**: Halaman cetak faktur/struk transaksi serta ekspor laporan ke **CSV/XLSX**.
- **Manajemen Profil & Autentikasi**: Halaman profil pengguna dan mekanisme *fallback* agar tetap kompatibel dengan konfigurasi API backend.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15, React 19, TypeScript
- **UI & Styling**: TailAdmin UI, Tailwind CSS v4, `@tailwindcss/forms`
- **Visualisasi & Utilitas**: ApexCharts (`react-apexcharts`), Axios, FullCalendar, React Dropzone, React Toastify, SweetAlert2, `xlsx`

---

## ⚙️ Instalasi & Menjalankan Secara Lokal

1. **Clone repository**
   ```bash
   git clone https://github.com/rayyanbabab/CashierSystem.git
   cd CashierSystem
   ```

2. **Install dependensi**
   ```bash
   npm install
   # gunakan --legacy-peer-deps jika diperlukan
   ```

3. **Konfigurasi API Backend**
   Pastikan backend [`cashier-system-api`](https://github.com/rayyanbabab/cashier-system-api) sudah berjalan (default `http://localhost:8000`) atau sesuaikan variabel URL API di environment lokal Anda.

4. **Jalankan mode development**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser Anda.

---

## 🙏 Kredit Template
Antarmuka dasar dashboard ini dibangun di atas template open-source **TailAdmin Next.js** (berlisensi **MIT License**, lihat [`LICENSE`](LICENSE)).
