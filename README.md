# TokoKelontong - Aplikasi Kasir & Manajemen Piutang Pintar

Aplikasi web modern untuk manajemen toko kelontong, pembukuan kas harian, monitoring inventaris stok, dan pencatatan buku hutang (piutang) pelanggan dengan integrasi WhatsApp Reminder dan Quick Order Supplier.

---

## 🌟 Fitur Utama

- **🎨 Dashboard 3-Kolom Modern**:
  - Kartu ringkasan folder-style: *Total Piutang Aktif*, *Peringatan Stok Kritis*, dan *Arus Kas Harian*.
  - Tabel transaksi & catatan hutang terkini dengan aksi cepat (*Bayar*, *Cicil*, *WA Reminder*).
  - Monitoring stok cepat barang-barang terlaris & status *Low Stock*.
  - Circular Progress Gauges (*% Hutang Tertagih*, *% Ketersediaan Stok*, *Total Transaksi*).

- **💰 Manajemen Buku Hutang (Piutang)**:
  - Catat hutang baru (nama, no HP WhatsApp, nominal, catatan sembako).
  - Pencatatan pembayaran & cicilan bertahap.
  - **Buku Besar Riwayat Kartu Pelanggan**: Rekam jejak kronologis setiap penambahan bon dan pembayaran cicilan.
  - **Integrasi WhatsApp Reminder**: 1-klik untuk mengirim pesan penagihan yang sopan beserta rincian nominal ke WhatsApp pelanggan.

- **💵 Transaksi Kasir (Penjualan Tunai)**:
  - Catat penjualan kasir harian (Tunai / QRIS / Transfer).
  - Otomatis mencatat kas masuk dan menambah statistik transaksi toko.

- **📦 Inventaris & Stok Barang**:
  - Filter kategori (*Sembako, Minyak, Minuman, Makanan Instan, Kebersihan, dll.*).
  - Peringatan stok minimum (*Alert Low Stock*).
  - Penyesuaian stok masuk (*Restock*) dan stok keluar (*Penjualan/Rusak*).
  - Tambah produk baru dengan barcode dan harga modal/jual.

- **🚚 Supplier & Quick Order**:
  - Direktori pemasok & syarat pembayaran (*Tempo 7/14/30 Hari, COD, Transfer*).
  - **Quick Order WhatsApp**: Otomatis menyusun daftar belanjaan restock barang yang menipis dan mengirimkannya ke WhatsApp supplier.
  - **Kelola Kontak Supplier di Menu Pengaturan**: Edit nama, nomor WhatsApp, alamat, dan daftar barang yang disuplai.

- **📊 Buku Kas Harian**:
  - Rekapitulasi kas masuk & kas keluar harian.
  - Snapshot laba/rugi bersih (P&L snapshot) dan saldo fisik kasir.

- **🔒 Keamanan & Offline-First**:
  - Kunci aplikasi dengan 4-digit PIN Kasir (PIN default: `1234`).
  - Penyimpanan lokal (*Local Storage / SQLite schema compatible*).
  - Ekspor salinan database JSON untuk backup offline.

---

## 🚀 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Typography**: Plus Jakarta Sans

---

## 💻 Cara Menjalankan

1. **Clone repository**:
   ```bash
   git clone https://github.com/dwishaharyar-001/kelontong.git
   cd kelontong
   ```

2. **Install dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan development server**:
   ```bash
   npm run dev
   ```

4. **Build untuk produksi**:
   ```bash
   npm run build
   ```

---

## 📄 Lisensi
MIT License © 2026 TokoKelontong
