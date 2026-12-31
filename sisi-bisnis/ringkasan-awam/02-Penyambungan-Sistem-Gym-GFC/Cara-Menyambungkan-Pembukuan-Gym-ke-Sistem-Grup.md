# Cara Menyambungkan Pembukuan Gym ke Sistem Grup

_Diperbarui 28 Desember 2026 · berpatokan pada DOC-14 versi 2.86 dan DOC-25 versi 0.28_

## Intinya

- Gym Granada Fitness Center (GFC) milik **PT A1 (GYM)**. Gym adalah BU tersendiri, karena nanti akan ada project lain di bawah BU Gym (DOC-14 §3.47).
- Cabang gym menjadi sub-project di bawah project Gym, masing-masing dengan satu gudang utama (K27, DOC-19 §9.1).
- **Stok gym tetap di sistem GFC dulu.** Stok pindah ke sistem grup setelah ringkasan kasir harian siap, supaya barang yang terjual langsung mengurangi stok. Inventory proyek properti dan HO berjalan lebih dulu (K43).
- Setelah stok pindah, jurnalnya langsung masuk buku PT Gym dan sistem inventory GFC dihentikan (DOC-01 §10).
- Sistem layanan dan kasir gym tetap berjalan di luar sistem grup. Yang masuk hanya ringkasan penjualan harian per gudang. Cara mengirimnya belum diputuskan (OQ-FIN-12).
- Penerimaan gym dicocokkan Finance HO dengan mutasi rekening PT Gym (DOC-23 §3.8).
- Data GFC yang dipindah hanya master dan saldo per tanggal pindah, bukan riwayat. Datanya dikumpulkan setelah fase development (K17).

## 1. Posisi gym di struktur grup

```mermaid
flowchart TD
    ORG["Isykariman Group"] --> BUG["BU Gym"]
    BUG --> PG["Project Gym Reguler<br/>(nama contoh)"]
    BUG --> PF["Project gym lain<br/>mis. franchise, bila dimulai"]
    PG --> C1["Cabang 1<br/>gudang utama cabang 1"]
    PG --> C2["Cabang 2<br/>gudang utama cabang 2"]
    PT[["PT A1 (GYM)"]] -.->|"ditugaskan ke"| PG
```

| Hal | Di DOC | Status |
|---|---|---|
| PT | PT A1 (GYM). Finance dan Accounting tetap dikendalikan HO | **Ditetapkan** (8 Des 2026) |
| Letak | BU tersendiri. Nama project belum ditentukan. Contoh di mockup ("BU 1 → Project A1 (GYM)", PT A1) hanya ilustrasi | **Ditetapkan** (12 Des 2026) |
| Cabang | Sub-project di bawah project Gym; satu gudang utama per cabang (contoh di DOC: `A1-UTAMA`) | **Ditetapkan** (K27) |
| Barang pinjaman (handuk, kunci loker) | Stok di gudang khusus (contoh: `A1-PINJAMAN`). Peminjaman ke member di luar lingkup | **Ditetapkan** (OQ-OPS-08) |
| Daftar akun | Memakai daftar akun grup. Tidak ada daftar akun khusus gym | **Ditetapkan** (D-ORG-13) |
| Iuran member dibayar di muka | DOC belum mengatur kapan iuran diakui sebagai pendapatan. Akun uang mukanya sudah ditentukan, yaitu 2123 (K98) | **Perlu konfirmasi** (TA-16) |

## 2. Dari cara GFC ke cara grup

Kolom "Nanti" untuk gudang, pemakaian, nilai stok, dan opname berlaku setelah stok gym pindah (K43).

**Selama stok masih di GFC** (**Usulan**, **Perlu konfirmasi** Accounting dan tim gym):

- Barang stok gym tetap diterima dan dicatat di GFC, supaya tidak tercatat dua kali.
- Accounting HO menjurnal rekap persediaan gym setiap bulan, di akun persediaan tersendiri.
- Saat pindah, stok dihitung fisik dulu, lalu saldonya dimuat ke sistem grup.

| Area | Sekarang di GFC | Nanti di sistem grup |
|---|---|---|
| Sistem | Modul inventory sendiri; jurnal dibuat sistem unit | Pembelian, gudang, dan stok di aplikasi yang sama dengan Accounting; jurnal otomatis ke buku PT Gym |
| Permintaan | Request Order, disetujui DBO | Purchase Request, disetujui PM yang bukan pengaju |
| Penawaran | Tidak formal | Vendor baru: minimal 3 pembanding |
| PO | Dibuat Purchasing; Lunas, DP, atau Tempo | Dibuat Staf Procurement, disetujui SPV Procurement; mulai Rp 5.000.000 lanjut ke Kepala Procurement. Termin CBD, COD, atau TOP tanpa DP |
| Penerimaan barang | LPB bertahap dengan foto | Penerimaan barang bertahap, foto wajib |
| Tagihan | Voucher tagihan diverifikasi Accounting | Tagihan vendor dicocokkan Accounting dengan PO dan penerimaan, lalu Voucher Pengeluaran: diverifikasi Accounting, diotorisasi Finance |
| Pembayaran | Finance, boleh bertahap | Dibuat staf Finance, boleh bertahap, lalu dicocokkan dengan rekening koran oleh Finance HO |
| Belanja kecil | Di bawah Rp 500.000 dengan kas kecil atau uang pribadi, disetujui Finance | Barang sampai CFG-PU02 (acuan Rp 500.000) dengan foto nota, diketahui Kepala Procurement. Di atas batas itu, barang yang sudah telanjur dibayar wajib diberi alasan (K85). Pengeluaran jenis biaya tanpa batas pengunci (Rp 500.000 hanya perkiraan), disetujui SPV lalu DBO. Uang pribadi menjadi utang penggantian ke karyawan |
| Pemakaian barang | Stok keluar, rata-rata bergerak | Mutasi stok jenis Pemakaian; bebannya langsung masuk project |
| Nilai stok | Rata-rata bergerak | Rata-rata bergerak per barang, gudang, dan project |
| Opname | Tidak dijelaskan | Petugas menghitung, kepala gudang memeriksa, Manager Accounting menyetujui dan memposting (A10) |

```mermaid
flowchart TD
    subgraph R1[" "]
        direction LR
        A["Cabang gym<br/>Purchase Request"] --> B["PM menyetujui"] --> C["Staf Procurement<br/>membuat PO"]
    end
    subgraph R2[" "]
        direction LR
        D["SPV Procurement menyetujui<br/>mulai Rp 5 jt: Kepala Procurement"] --> E["Barang datang<br/>penerimaan + foto"] --> F["Accounting<br/>cocokkan tagihan,<br/>PO, penerimaan"]
    end
    subgraph R3[" "]
        direction LR
        G["Voucher Pengeluaran<br/>diotorisasi Finance"] --> H["Finance membayar"] --> I["Finance HO<br/>cocokkan rekening koran<br/>PT Gym"]
    end
    R1 --> R2 --> R3
```

## 3. Penjualan dan penerimaan gym

| Hal | Isi | Status |
|---|---|---|
| Sistem layanan gym | Tetap dipakai untuk member dan pendapatan layanan. Admin Gym memasukkan penerimaan | Fakta notulen (FIN-AS-80) |
| Ringkasan penjualan | Ringkasan penjualan harian per gudang masuk sebagai faktur penjualan yang sekaligus mengurangi stok. Harus siap sebelum stok gym pindah | **Ditetapkan** (OQ-OPS-20, K43) |
| Cara kirim data | API, impor terjadwal, atau file | **Perlu konfirmasi** IT Gym (OQ-FIN-12) |
| Pencocokan penerimaan | Finance HO mencocokkan data sistem gym dengan mutasi rekening PT Gym. Bila tidak cocok, kembali ke Admin Gym. Accounting HO mencatat | Fakta notulen (DOC-23 §3.8) |
| Pencairan EDC dan potongannya | Tidak masuk go-live | **Ditetapkan** (AL-32, K29) |
| Aplikasi kasir milik sistem grup | Dikembangkan setelah go-live. Integrasi ringkasan kasir gym tidak ikut ditunda | **Ditetapkan** (K29) |
| Transaksi pribadi di lokasi gym | Mis. penjualan vitamin oleh perorangan ke rekening pribadi: bukan pendapatan PT Gym, tidak dicatat | Kebijakan, draft (SOP-37) |

## 4. Data GFC yang dipindahkan

| Data GFC | Menjadi di sistem grup | Catatan |
|---|---|---|
| Produk | Barang + pengaturan akun per PT | Dijual → barang stok; habis pakai → stok atau non-stok; aset → aset tetap; pinjaman → stok di gudang khusus |
| Pemasok | Pemasok grup + rekeningnya | Kode dipertahankan bila unik; pemasok dengan NPWP sama ditandai |
| Cabang | Sub-project + gudang per cabang | Satu gudang utama per cabang |
| Rekening pembayaran | Rekening bank PT + cara bayar | Satu rekening hanya milik satu PT (A5) |
| Kategori pengeluaran | Barang jasa/beban atau akun beban kelompok barang | |
| Aset dan barang pinjaman | Saldo awal | Register aset tetap tidak masuk go-live (K1) |
| Stok dan nilai persediaan | Saldo awal stok + nilai | Hanya saldo per tanggal pindah, setelah ringkasan kasir siap (K43) |

## 5. Persiapan cut-over

| Pekerjaan | Isi | Kode |
|---|---|---|
| Kumpulkan dan bersihkan data GFC | Barang, pemasok, saldo stok. Ada laporan duplikasi sebelum impor. Dikerjakan setelah fase development | DOC-19 §9, K17 |
| Saldo awal buku besar | Diimpor dengan lawan akun sementara 3900. Saldo 3900 harus nol setelah cut-over; daftar periksa tutup buku hanya memberi peringatan. Pengimpor tidak boleh menyetujui impornya sendiri | FD-13, CL-05, SOD-03 |
| Saldo awal stok | Hanya lewat opname pembuka per gudang dan project, bukan diketik langsung. Untuk gym dikerjakan saat stoknya pindah | DOC-19 §9, K43 |
| Tanggal cut-over | Berlaku per PT; PT lama membawa saldo awal. Tanggal dan penanda tangannya ditetapkan menjelang go-live | K17 |
| Pelatihan | Berbasis SOP-27 sampai SOP-32 sebelum UAT; pendamping per unit di bulan pertama | DOC-01 R-BRD-OPS-03 |
| Penghentian inventory GFC | Setelah stok gym pindah, bukan syarat go-live. Tanggalnya belum ditetapkan | DOC-01 §11, K43 |

Semua kode akun di halaman ini masih **Usulan** sampai workshop COA (TA-01).

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Cara sistem gym mengirim data (API atau ekspor) | **Perlu konfirmasi** IT Gym | OQ-FIN-12, DOC-25 §7.2 |
| Kapan iuran member diakui sebagai pendapatan | **Perlu konfirmasi** Accounting | TA-16 |
| Nama project Gym | **Perlu konfirmasi** | DOC-14 §3.47 |
| Gym franchise milik partner di luar grup: hanya royalti atau bagi hasil yang dicatat | **Perlu konfirmasi** saat project franchise dimulai | DOC-25 §8 (K27) |
| Tanggal cut-over PT Gym | Ditetapkan menjelang go-live | K17 |
| Kapan ringkasan kasir siap, sehingga stok gym bisa pindah | **Perlu konfirmasi** PM dan IT Gym | K43, KP-4 |
| Cara mencatat persediaan gym selama masih di GFC | **Perlu konfirmasi** Accounting | K43 |
| Peran Finance lokal Gym | **Perlu konfirmasi** | DOC-23 §2 |

## Kamus singkat

| Istilah | Arti |
|---|---|
| Cut-over | Titik peralihan dari sistem lama ke sistem baru |
| Migrasi | Memindahkan data master dan saldo ke sistem baru |
| Laporan duplikasi | Daftar kode atau pemasok ganda yang harus diputuskan sebelum impor |
| POS | Aplikasi kasir. Untuk gym hanya disambungkan lewat ringkasan harian |
| Opname pembuka | Hitung fisik stok pada tanggal cut-over sebagai saldo awal stok |

## Sumber

DOC-01 §4A, §10, §11 (R-BRD-OPS-03); DOC-18 §4.1–§4.2, §5.3–§5.4, §13; DOC-19 §9–§9.1, §10.1 (OQ-OPS-08); DOC-23 §2, §3.8, OQ-FIN-12; DOC-25 §2 (AL-32), §5.1 (A5, A10, K1, K17, K27, K29, K43), §7.2 (TA-16), §8; DOC-14 §3.18, §3.47, §3.77; DOC-11 SOP-37.
