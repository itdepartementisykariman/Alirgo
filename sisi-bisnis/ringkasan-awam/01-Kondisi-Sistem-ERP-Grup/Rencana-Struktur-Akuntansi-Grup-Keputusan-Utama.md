# Rencana Struktur Akuntansi Grup: Keputusan Utama

_Diperbarui 30 Desember 2026 (peran DBO dan tutup tahun) · isi berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18_

## Intinya

- Susunan organisasi: **Organisasi → BU → Project → sub-project**. Cabang dicatat sebagai sub-project di bawah project-nya. BU dan Project adalah unit manajemen tanpa buku sendiri.
- **PT adalah badan hukum.** Setiap PT punya buku, rekening bank, penomoran, periode, dan pajak sendiri. Satu PT boleh bekerja untuk beberapa project, juga di BU berbeda.
- **Satu daftar akun (COA) untuk seluruh grup.** Setiap baris transaksi wajib diberi project. PT terisi sendiri dari dokumennya, tidak diketik pengguna.
- Satu rekening bank milik satu PT, tetapi boleh dipakai beberapa project di PT itu. Saldonya tetap terpisah per project. Rekonsiliasi bank dikerjakan **Finance HO** untuk semua rekening semua PT.
- Pembayaran dibuat **Finance**. Setiap pengeluaran diperiksa **Accounting** sebelum dibayar. DBO adalah peran penyetuju, bukan tingkat di struktur.
- Laporan gabungan (Project, BU, grup) adalah **laporan manajemen** dan belum menghapus transaksi antar-PT. Tutup buku tetap per PT.

Semua butir di tabel halaman ini berstatus **Ditetapkan**, kecuali diberi tanda lain.

## Bagan struktur dan PT

```mermaid
flowchart TD
    ORG["Isykariman Group<br/>(Organisasi)"] --> BU1["BU 1"]
    ORG --> BU2["BU 2"]
    BU1 --> PA1["Project A1"]
    BU2 --> PB1["Sub BU 2.1 - Project B1"]
    BU2 --> PC1["Sub BU 2.1 - Project C1"]
    PA1 --> CB1["Cabang 1<br/>(sub-project)"]
    PTA1[["PT A1"]] -.-> PA1
    PTB1b[["PT B1b"]] -.-> PA1
    PTB1b -.-> PB1
    PTC1a[["PT C1a"]] -.-> PC1
```

Garis tegas adalah susunan manajemen. Setiap kotak hanya punya satu induk, sehingga angka di tingkat atas tidak terhitung dua kali. Garis putus-putus adalah penugasan PT ke project. PT B1b bekerja untuk Project A1 (BU 1) dan Project B1 (BU 2) sekaligus. Ini diizinkan. Nama di bagan adalah nama contoh dari DOC-16 §4.1. "Cabang 1" hanya ilustrasi untuk K27.

## Keputusan dan artinya

### Struktur organisasi dan PT

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| PT = badan hukum (Company) | Neraca dan Laba Rugi resmi dibuat per PT. Laporan BU dan Project adalah laporan manajemen | D-ORG-01 |
| Susunan Organisasi → BU → Project (→ sub-project), tanpa Sub BU | Kelompok lama "Sub BU" cukup ditulis di nama project, mis. "Sub BU 2.1 - Project C1". Nama itu hanya label, bukan tingkat laporan | D-ORG-16 |
| Satu PT boleh dipakai banyak project, satu project boleh memakai banyak PT | Penugasan PT ke project diatur di layar Penugasan PT–Project, dengan tanggal mulai dan tanggal selesai | A-ORG-05, D-ORG-05 |
| PT disiapkan saat project baru dimulai, dari template grup | PT baru langsung membawa daftar akun, penomoran, dan aturan persetujuan grup. PT yang project-nya selesai tetap aktif dan boleh dipakai project lain | D-ORG-05, D-ORG-09, FR-049 |
| Cabang = sub-project di bawah Project | Contoh: BU Gym → Project Gym Reguler → Cabang 1 dan Cabang 2. Laporan cabang ikut terjumlah ke project induknya. Cabang menjadi PT hanya bila berbadan hukum sendiri | K27 |
| Unit Bisnis = BU di struktur | Tidak ada daftar "Unit Bisnis" terpisah. Laporan per Unit Bisnis adalah laporan per BU | K14 |
| Gym adalah BU tersendiri | Badan hukumnya PT A1 (GYM). Nama project di bawahnya belum ditentukan | OQ-FIN-02 |
| DBO adalah peran, bukan tingkat struktur | DBO diberi wewenang atas BU atau project yang dipegangnya | D-ORG-19 |

> **Catatan:** **DBO Muda** juga role, bukan tingkat struktur. Posisinya di bawah DBO, dan tidak semua unit memilikinya (K32, D-ORG-19). Wewenangnya **Perlu konfirmasi**.

### Daftar akun dan pencatatan

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| Satu COA untuk seluruh grup | Semua PT memakai akun yang sama, sehingga laporan bisa dijumlahkan lintas PT. Saat project baru dibuka, Accounting tidak membuat akun baru | D-ORG-13 |
| Kode dan nama akun masih **Usulan** | Daftar final disepakati di workshop COA. Akun boleh ditambah kapan saja, juga setelah go-live. Akun yang sudah dipakai tidak dihapus, hanya dinonaktifkan dan diganti | TA-01, TA-02, FR-008 |
| Setiap baris transaksi wajib diberi project | Neraca dan Laba Rugi bisa disusun per project. Penanda baku tinggal dua: Project (wajib) dan Cost Center | FR-042, K27, A4 |
| PT terisi otomatis dari kepala dokumen | Laporan bisa disaring per PT, per project, per BU, atau gabungannya, tanpa pengguna mengisi PT di setiap baris | D-ORG-17 |
| Satu dokumen hanya untuk satu PT | Dokumen yang memakai akun atau rekening PT lain ditolak | D-ORG-15 |
| Dokumen harus seimbang per project | Bila satu dokumen menyentuh dua project, sistem menambahkan baris "Rekening antar-project" agar tiap project tetap seimbang | BR-017 |
| Akun default diisi otomatis per PT | Bank utama, kas, piutang, utang, pendapatan, beban, persediaan, uang muka, dan laba ditahan terisi dari template saat PT dibuat, lalu diperiksa sebelum PT aktif. Pendapatan dan beban: satu default per PT sesuai jenis usahanya | CFG-B12, A2 |
| Penomoran dokumen per PT | Nomor berurutan, memuat tahun, dan tidak bisa diubah manual. Nomor yang sama bisa muncul di PT lain, jadi nomor selalu dibaca bersama nama PT | B3, VN-001 |
| Biaya bersama dicatat dulu di project "Umum – PT x" | Lalu dibagi ke project dengan persentase dari Finance. Totalnya 100% dan punya tanggal mulai berlaku. Saat go-live pembagiannya dijurnal manual | D-ORG-09, K18, SOP-24 |
| Koreksi lewat jurnal balik | Transaksi yang sudah diposting tidak diedit. Kesalahan dibetulkan dengan jurnal pembalik, lalu jurnal baru | FD-11 |

### Rekening bank

Contoh: PT B1b memakai satu rekening untuk dua project di BU berbeda. Saldo rekening itu selalu bisa dipecah per project.

```mermaid
flowchart LR
    R["Rekening PT B1b<br/>1112.nn"] --> S1["Saldo Project A1<br/>(BU 1)"]
    R --> S2["Saldo Project B1<br/>(BU 2)"]
    S1 --> W["Peringatan bila jatah<br/>project hampir habis atau minus"]
    S2 --> W
```

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| Satu rekening hanya milik satu PT | Rekening yang kini dipakai beberapa PT dipisah sebelum go-live. Satu PT boleh punya lebih dari satu rekening | A5 |
| Satu rekening boleh dipakai beberapa project di PT yang sama | Setiap baris bank wajib menyebut rekening dan project. Saldo rekening selalu bisa dipecah per project | D-ORG-02, DOC-13 §3.5.1 |
| Kode akun rekening: 1112 lalu nomor urut | Contoh 1112.01, 1112.02. Satu akun untuk satu rekening, di buku PT pemiliknya | A1, D-ORG-13 |
| Pindah dana antar-project di rekening yang sama | Dicatat sebagai jurnal internal. Tidak ada mutasi di rekening koran, jadi tidak ikut dicocokkan | R-BANK-03 |
| Peringatan saldo project di rekening bersama | Muncul bila jatah satu project turun di bawah Rp 100.000.000 atau minus. Hanya peringatan, tidak memblokir | D-ORG-07, CFG-P04 |
| Rekonsiliasi di tingkat grup, dikerjakan Finance HO | Finance HO mengunggah rekening koran, mencocokkan, dan merekonsiliasi semua rekening semua PT. Staf Finance HO menyiapkan, atasannya menandatangani. Finance BU dan Finance project melengkapi penjelasan mutasi yang belum cocok | D-ORG-03, K25 |
| Rekening koran diunggah sebagai file CSV per bank | Sambungan langsung ke bank menyusul | D-ORG-09 |

### Antar-PT dan antar-project

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| Transaksi dengan PT lain dicatat sebagai pasangan jurnal otomatis | Piutang antar-PT di satu PT, utang antar-PT di PT lawan. Pasangannya diposting bersamaan, tanpa persetujuan terpisah di PT lawan. Membatalkan satu berarti membatalkan keduanya | D-ORG-15, D-ORG-18 |
| Penanda PT lawan wajib sejak awal | Transaksi antar-PT bisa disaring di laporan, sehingga penghapusannya nanti tidak perlu membetulkan data lama | D-ORG-08 |
| Satu Voucher Pengeluaran boleh dibagi ke beberapa PT | Sistem memecahnya menjadi jurnal per PT ditambah pasangan antar-PT. Yang membayar adalah PT yang namanya tertera di tagihan atau kontrak. Bagian PT lain dicatat saat voucher diotorisasi, jadi bebannya masuk bulan yang benar | B2, K20 |
| Barang stok yang dipakai PT lain dipindah lewat transfer antar-PT | Bukan lewat pembagian voucher (**Usulan**) | OPS-VAL-047 |
| Belum ada penghapusan transaksi antar-PT saat go-live | Laporan gabungan berlabel "Laporan manajemen, belum dieliminasi antar-PT". Laporan konsolidasi resmi menyusul, dan wajib bila ada PT induk yang mengendalikan PT lain | D-ORG-04, K23 |

### Tutup buku

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| Periode ditutup per PT, bulanan Januari–Desember | Laporan Project ke atas menampilkan "x dari y PT sudah tutup buku". Laporan dianggap final bila semua PT terkait sudah tutup | DOC-13 §3.9, A11 |
| Rekonsiliasi semua rekening PT harus sudah ditandatangani | Syarat wajib sebelum periode PT ditutup | CL-07 |
| Pemeriksaan stok dan dokumen operasional hanya peringatan | Dokumen yang belum selesai atau selisih stok tidak menahan tutup buku. Hasil pemeriksaannya tetap tersimpan | K11 |
| Laba rugi akhir tahun dipindah ke laba ditahan secara otomatis, per project | Tutup tahun terpisah dari tutup Desember. Controller memeriksa lalu memposting. Fiturnya menyusul, sebelum Desember 2027 | K12, K78 |
| Cut-over berlaku per PT | PT lama membawa saldo awal, PT baru mulai dari nol. Untuk go-live, saldo awal per 31 Maret 2027 dan transaksi pertama 1 April (menunggu konfirmasi). PT yang menyusul masuk per akhir bulan | K17, K65 |

### Persetujuan dan pembagian tugas

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| Semua persetujuan memakai satu modul alur persetujuan | Urutan penyetuju diatur di sistem dan bisa diubah kemudian | K5 |
| Pembayaran (Payment Entry) dibuat Finance | Accounting memeriksa tagihan dan mencatat. Finance membayar dan mengunggah bukti transfer | DOC-14 §3.44 |
| Semua pengeluaran diperiksa Accounting sebelum dibayar | Utang pemasok diperiksa lewat faktur pembelian. Pengeluaran lain (uang muka, penggantian, refund) diperiksa pada pembayarannya | DOC-14 §3.45, SOD-10 |
| Voucher Pengeluaran: diperiksa Accounting, diotorisasi Finance | Pembayaran dari voucher itu tidak disetujui ulang. Batas nilai dan nama penyetuju diisi di pengaturan | K6 |
| Voucher Pengeluaran non-PO dibuat Finance | Termasuk Finance cabang di bawah HO. Voucher yang berasal dari PO atau SPK dibuat staf Procurement | K3 |
| Pengeluaran non-PO jenis biaya | Staf → SPV → DBO → pemeriksaan Accounting → otorisasi Finance → pembayaran. Pengajuan HO: staf → SPV → Manager departemen | B6, K4, K7 |
| Permintaan pembelian | Project: cukup disetujui PM. HO: SPV lalu Manager departemen | K7, DOC-26 M-01 |
| Persetujuan PO material | Di bawah Rp 5.000.000 selesai di SPV Procurement. Rp 5.000.000 ke atas lanjut ke Kepala Procurement. PO tidak sampai ke Dirut | CFG-PU10 |
| Persetujuan SPK | Kepala Procurement dan Manager Finance. Mulai Rp 50.000.000 ditambah Dirut Grup | CFG-PU07, K10 |
| Pembuat tidak boleh menyetujui dokumennya sendiri | Pengecualian hanya untuk DBO: bila DBO sendiri yang mengajukan, langkah DBO disetujui otomatis dan langkah berikutnya tetap berjalan | SOD-01, OQ-FIN-34 |
| DBO mengajukan dan menyetujui | Dengan satu peran sendiri, terpisah dari Finance Manager, hanya untuk BU atau project yang dipegangnya. Riwayat persetujuan mencatat apakah ia bertindak sebagai pengaju atau penyetuju | D-ORG-19, K77 |
| Pembatalan dokumen yang sudah disetujui | Pembuat mengajukan dengan alasan, penyetuju terakhir menyetujui. Dokumen tidak dihapus dan jurnalnya dibalik | K9 |
| Rekening, pemindahan dana, dan parameter grup dikelola departemen Finance | Pembagian tugas di dalam Finance masih **Usulan** | K8 |
| Transaksi staf Finance BU dan project dibatasi ke project-nya | Contoh: PT A memegang Griya 1 dan Griya 2; Finance Griya 1 hanya bisa membuat voucher dan pembayaran untuk Griya 1. Finance HO tetap bisa semua project PT-nya. Rincian penerapan **Usulan**, menunggu Finance | K26, CFG-P08 |
| Hak lihat mengikuti pohon | Kepala BU melihat BU-nya dan turunannya. Finance Project melihat project-nya. Finance PT melihat seluruh project PT-nya. Yang di bawah tidak melihat ke atas atau ke samping | FR-044, D-ORG-09 |

Tidak ada jabatan atau peran CFO. Penanda tangan rekonsiliasi dan laporan tingkat grup dipegang Treasury / Finance Grup, yang di Isykariman adalah Finance HO (DOC-14 §3.69, K25).

### Sistem dan lingkup

| Keputusan | Artinya bagi pengguna | Kode |
|---|---|---|
| Seluruh grup memakai satu wadah data (tenant) dengan database sendiri | Data Isykariman terpisah secara fisik dari perusahaan lain yang kelak memakai sistem ini. Laporan lintas PT tetap cepat karena semua PT ada di satu database | D-ORG-09, K28 |
| Lingkup sampai go-live 29 Maret 2027 | Finance & Accounting, Procurement, Sales, dan Inventory. Bagian Sales hanya penjualan unit properti; penjualan barang (toko) menyusul. Fitur untuk lini bisnis lain (POS, HR/payroll, CRM, manufaktur) dikembangkan setelah go-live | K29, K35 |
| Tidak masuk go-live | Pencatatan dan setoran PPh/BPJS oleh sistem (kecuali pajak yang dipotong dari kontraktor, K48), master kontrak, register aset tetap dan penyusutan otomatis. Semuanya dicatat manual dulu | K1 |

> **Catatan:** penjualan unit properti ikut go-live 29 Maret 2027 bersama empat modul tersebut (K30, 25 Des 2026). Konfirmasi manajemen atas K30 dan K35 belum tercatat (**Perlu konfirmasi**).

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Wewenang DBO Muda dibanding DBO | **Perlu konfirmasi** | D-ORG-19, K32 |
| Konfirmasi manajemen atas penjualan unit properti di go-live | **Perlu konfirmasi** | K30 |
| Rincian pembatasan transaksi per project | **Usulan**, menunggu Finance | K26 |
| Pembagian tugas pengelola rekening dan parameter di dalam Finance | **Usulan** | K8 |
| Nama peran sistem untuk Finance pembayar dan Dirut Grup | **Perlu konfirmasi** | DOC-09 §3.1 |
| Kas kecil per cabang (plafon tetap atau bukan) | **Ditahan** | TA-18, HD-11 |
| Pengganti penyetuju saat berhalangan | **Perlu konfirmasi** (fiturnya tahap kedua, P1) | OQ-FIN-26, K6 |
| Cara transaksi PT Export dicatat | **Perlu konfirmasi** | OQ-FIN-13 |
| Semua PT memakai Rupiah; standar akuntansi rilis pertama | **Asumsi** (Rupiah) dan **Perlu konfirmasi** (standar) | A-ORG-06, Q-003, Q-004 |

Data berikut tidak menahan pembangunan sistem dan dikumpulkan setelah fase development (K17): daftar akun final (TA-01), daftar resmi PT beserta PT induknya dan daftar cabang (TA-13), serta daftar rekening yang kini dipakai lebih dari satu PT dan jadwal pemisahannya (TA-05).

Topik terkait ada di halaman lain: susunan BU dan project secara utuh di "Perbandingan Struktur Organisasi - Konvensional vs Usulan Isykariman", laporan dan dashboard di "Contoh Tampilan Laporan dan Dashboard Keuangan", dan alur kerja harian di "Proses Finance dan Accounting".

## Sumber

- DOC-13 §1A (D-ORG-01 sampai D-ORG-19), §2 (A-ORG-04 sampai A-ORG-07), §3.4, §3.5.1, §3.6, §3.7, §3.8, §3.9, §3.13
- DOC-25 §5.1 (A1, A2, A4, A5, A11, B2, B3, B6, K1 sampai K30), §6, §7
- DOC-14 §3.25, §3.31, §3.33, §3.44, §3.45, §3.47, §3.55, §3.69, §3.76, §3.77, §3.78, §3.80
- DOC-09 §3.1 (katalog peran, DBO), FD-11, FD-14, FD-28, FD-30
- DOC-10 CFG-B12 dan §2.B.1, CFG-P04, CFG-P08, CFG-PU07, CFG-PU10
- DOC-16 §4.1 (nama contoh), DOC-18 §3.1, DOC-26
