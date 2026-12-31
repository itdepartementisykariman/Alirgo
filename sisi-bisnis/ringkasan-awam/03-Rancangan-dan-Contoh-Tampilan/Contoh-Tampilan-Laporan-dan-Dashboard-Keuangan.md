# Contoh Tampilan Laporan dan Dashboard Keuangan

_Diperbarui 30 Desember 2026 (peran DBO, tutup tahun, dan arus kas) · isi berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18_

## Intinya

- Semua tampilan yang disebut di halaman ini adalah **mockup dengan angka simulasi**, bukan sistem yang sudah berjalan. Angka, nama BU, project, PT, dan kode akunnya hanya contoh.
- Setiap transaksi membawa **PT** (dari kepala dokumen) dan **project** (di setiap baris). Karena itu satu laporan bisa dilihat per PT, per project, per BU, atau untuk seluruh grup, tanpa pencatatan ganda.
- Laporan per PT adalah laporan resmi. Laporan Project, BU, dan grup adalah **laporan manajemen**, berlabel "belum dieliminasi antar-PT".
- Setiap orang hanya melihat bagian yang menjadi tanggung jawabnya. Yang di atas melihat ke bawah, tidak sebaliknya.
- Setiap angka bisa diklik sampai transaksi asalnya. Laporan bisa diekspor ke Excel atau CSV.
- Laporan arus kas aktual **masuk go-live**, dengan rincian yang ditetapkan 30 Desember (K79).

## Laporan yang akan tersedia

| Laporan | Isinya | Menu | Status |
|---|---|---|---|
| Dashboard Grup | Angka ringkas, Laba Rugi dan Neraca per tingkat, rekonsiliasi bank, buku besar. Rincian di bagian berikut | Home | Rancangan disetujui (FD-29) |
| Laporan Berjenjang | Pilih titik di pohon (grup, BU, project, PT, atau porsi PT di satu project), lalu lihat Ringkasan, Neraca, Laba Rugi, Neraca Saldo, Buku Besar, Matriks PT × Project, dan ringkasan rekening | Reports | Rancangan disetujui (FD-28) |
| Buku Besar | Per akun: saldo awal, setiap transaksi, saldo berjalan, saldo akhir. Klik nomor voucher untuk membuka dokumennya | Reports | Rancangan disetujui (FD-15) |
| Neraca Saldo | Saldo awal, mutasi, dan saldo akhir semua akun. Total debit harus sama dengan total kredit | Reports | Rancangan disetujui (FD-15) |
| Laba Rugi dan Neraca | Disusun mengikuti urutan daftar akun. Neraca memuat laba tahun berjalan dan laba tahun lalu yang belum ditutup (K78). Pembanding periode di layar ini menyusul (P1) | Reports | Rancangan disetujui (FD-15) |
| Analisis Dimensi | Tabel silang: baris per project atau Cost Center, kolom per akun. Totalnya sama dengan Neraca Saldo | Reports | Rancangan disetujui (FD-15) |
| Saldo di daftar akun | Daftar akun (pohon atau tabel) dengan saldo yang bisa disaring per BU, project, dan PT | Settings › Chart of Accounts | Rancangan disetujui (FD-31) |
| Rekonsiliasi bank | Per rekening per bulan: saldo bank, saldo buku, selisih, item yang belum cocok, saldo per project, status tanda tangan | Cash & Bank | Rancangan disetujui (FD-27) |
| Pasangan antar-PT | Piutang antar-PT di satu PT dibandingkan dengan utang antar-PT di PT lawan. Selisih ditandai | — | Rancangan disetujui (FD-30) |
| Laporan stok dan nilai persediaan | Kartu stok, saldo stok per gudang, PT, dan project, nilai persediaan dibanding buku besar, selisih opname, pemakaian barang per project | Inventory | Wajib (P0); umur stok dan saran pesan ulang menyusul (P1) (DOC-18 §12) |
| Umur piutang dan utang | Kelompok: belum jatuh tempo, 1–30, 31–60, 61–90, lebih dari 90 hari. Kelompoknya bisa diubah | Belum ditetapkan | Wajib (P0); layarnya belum ditetapkan (B9, GAP-11) |
| Laporan penjualan dan pembelian | Daftar faktur penjualan dan pembelian, pesanan yang belum dikirim atau belum diterima, barang diterima belum ditagih, harga beli per wilayah (HSP), status pesanan cabang | Sales, Purchasing | Sebagian besar wajib (P0); layarnya belum ditetapkan (GAP-11) |
| Arus kas aktual | Uang yang benar-benar masuk dan keluar, menurut Operasi, Investasi, dan Pendanaan. Saldo akhirnya dicocokkan dengan Neraca. Perkiraan kas menyusul setelah go-live (**Usulan**) | Reports, tab di layar Laba Rugi dan Neraca | Masuk go-live (K13, K79) |
| Ekspor | Semua laporan bisa diekspor ke Excel atau CSV. File hanya bisa diunduh pemintanya dan berlaku 7 hari. Laporan yang terlalu lama dihitung dikirim sebagai file | Reports › My Exports | Rancangan disetujui (FD-16) |

## Cara laporan dipotong

| Ingin melihat | Caranya | Sifat laporan |
|---|---|---|
| Seluruh grup | Semua PT dijumlahkan | Laporan manajemen. Transaksi antar-PT masih terhitung di kedua sisi dan bisa disaring |
| Satu BU | Semua project di bawah BU itu, dari semua PT yang ikut | Laporan manajemen |
| Satu project | Project itu beserta semua sub-project dan cabangnya, dari semua PT yang ditugaskan | Laporan manajemen |
| Porsi satu PT di satu project | Buku PT itu, disaring ke project tersebut | Dasar penelusuran |
| Satu PT utuh | Buku PT itu, semua project | **Laporan resmi** untuk pajak dan audit |
| PT yang bekerja untuk beberapa project | Mode PT Multi-Project: PT utuh dengan kolom per project | Porsi project di luar hak akses tidak dihitung |
| Gabungan | Mis. BU 2 dengan PT C1a saja, atau Project C1 dengan PT C1a saja | Tetap dibatasi hak lihat |

```mermaid
flowchart TD
    L1["Baris transaksi<br/>PT C1a · Project C1"] --> P1["Porsi PT C1a<br/>di Project C1"]
    L2["Baris transaksi<br/>PT C1a · Project C2"] --> P2["Porsi PT C1a<br/>di Project C2"]
    P1 --> J1["Project C1<br/>semua PT yang ditugaskan"]
    P2 --> J2["Project C2<br/>semua PT yang ditugaskan"]
    J1 --> B2["BU 2<br/>semua project di bawahnya"]
    J2 --> B2
    B2 --> G["Grup<br/>semua BU"]
    P1 --> PT[["PT C1a utuh<br/>laporan resmi"]]
    P2 --> PT
```

Panah berarti "ikut dijumlahkan ke". Satu baris transaksi hanya dicatat sekali, lalu terhitung di project, BU, dan grup, sekaligus di buku PT-nya. Nama di diagram adalah nama contoh dari DOC-16 §4.1.

Laporan Project ke atas juga menampilkan berapa PT terkait yang periodenya sudah ditutup dan rekonsiliasinya sudah ditandatangani. Laporan dianggap final bila semuanya lengkap. Laporan konsolidasi resmi yang menghapus transaksi antar-PT menyusul setelah go-live (K23).

## Dashboard Grup

| Bagian | Isi |
|---|---|
| Kepala | Pilihan peran (hanya peran milik pengguna), periode, mata uang, dan waktu data ("Data per ...") |
| Panel kiri | Pohon Organisasi › BU › Project › sub-project › PT, dimulai dari bagian milik pengguna. Saklar Mode PT Multi-Project |
| Konteks | Jalur posisi (tingkat di atas hak akses terkunci), label laporan manajemen, status tutup buku |
| Angka ringkas | Pendapatan, Beban dan HPP, Laba bersih beserta margin, Saldo kas dan bank beserta jumlah item belum cocok, jumlah peringatan saldo project. Dibandingkan dengan periode sebelumnya |
| Tab Laporan | Laba Rugi dan Neraca dengan kolom per anak dan total: grup → kolom BU, BU → kolom project, project → kolom sub-project atau porsi PT. Klik akun untuk membuka Buku Besar |
| Tab Rekonsiliasi | Kartu per rekening dan daftar mutasi rekening koran dibandingkan dengan catatan bank di sistem |
| Tab Buku Besar | Jurnal dengan BU › Project, PT, rekening, debit, kredit, dan tanda antar-PT. Nomor voucher selalu tampil bersama PT-nya |

| Pilihan periode | Laba Rugi | Neraca |
|---|---|---|
| Bulan | Transaksi bulan itu | Saldo per akhir bulan |
| Awal tahun sampai bulan ini (YTD) | Transaksi sejak awal tahun buku | Saldo per akhir bulan terpilih |
| Rentang bebas | Transaksi dalam rentang | Saldo per tanggal akhir rentang |

Neraca adalah saldo per tanggal, bukan jumlah bulanan. Indikator "seimbang" dihitung dari data, tanpa angka penyeimbang buatan.

## Siapa melihat apa

| Pengguna | Mulai dari | Yang terlihat | Rekonsiliasi bank |
|---|---|---|---|
| Treasury / Finance Grup (di Isykariman: Finance HO) | Grup | Semua BU, project, dan PT | Mengunggah, mencocokkan, merekonsiliasi, dan menandatangani |
| Kepala BU | BU sendiri | BU dan semua project di bawahnya | Lihat saja. Mutasi project di luar BU disamarkan |
| Finance Project | Project sendiri. Bila memegang beberapa project, masing-masing tampil terpisah | Project, sub-project, dan porsi PT di dalamnya | Lihat saja |
| Finance PT | PT sendiri | Seluruh buku PT, semua project-nya. Tidak melihat laporan gabungan Project atau BU | Lihat hasil untuk PT sendiri |
| Accountant, Approver, Controller, Auditor | PT yang ditugaskan | Laporan keuangan per PT | Tidak |

Tidak ada jabatan atau peran CFO. Laporan tingkat grup dipegang Treasury / Finance Grup (DOC-14 §3.69). DBO melihat BU atau project yang dipegangnya. Hak melihat laporan sudah termasuk di peran DBO (D-ORG-19, K77).

## Mockup yang bisa dicoba

Folder `DOC/04-Rancangan-Fungsional/` memuat dua mockup interaktif. Keduanya dibuka langsung di browser dan memakai **data simulasi Januari–November 2026**, bukan data riil.

**1. Mockup akuntansi grup** (`Mockup-Organisasi-dan-Accounting.html`, versi 0.8.1, 17 Des 2026)

| Menu | Yang bisa dicoba |
|---|---|
| 1. Dashboard Konsolidasi | Lima tab: Ringkasan, Laporan Keuangan, Matriks PT × Project, Rekonsiliasi Bank, Buku Besar & Jejak. Periode November, Oktober, atau YTD |
| 2. Chart of Accounts | Daftar akun tunggal sebagai pohon atau tabel, saldo bisa disaring per PT, project, dan BU |
| 3. Alur AR & AP | Simulasi penjualan (pesanan, faktur, pembayaran) dan pembelian (pesanan, penerimaan, faktur, pembayaran). PT dan project terbawa dari kepala dokumen |
| 4. Jurnal Manual & Voucher | Jurnal dengan project per baris dan tiga contoh: biaya Gym, pembagian biaya bersama, transfer kas antar-PT |
| 5. Pengaturan | Aturan Akses dan Parameter Setup (perubahan hanya berlaku selama browser dibuka) |

Pilihan "Lihat sebagai" berisi pengguna contoh: Treasury Grup (penyiap dan penanda tangan), Accountant Grup, Head of BU 1 dan BU 2, Manager Project A1 (GYM), Manager Sub BU 3.2 - Project E2, dan Finance PT B1b. Strukturnya 7 BU dan 17 PT contoh. PT A1 adalah nama dummy untuk PT Gym.

**2. Mockup menu** (`Mockup-Menu.html`): 10 menu dan 58 layar, dengan pilihan "lihat sebagai" untuk 22 peran, bahasa Indonesia atau Inggris, dan matriks peran × menu. Isinya mengikuti DOC-22. Ini bukan desain visual final.

Yang perlu diingat saat membaca mockup:

- Mockup menyederhanakan beberapa hal (DOC-13 §7): data simulasi tanpa saldo awal, daftar akun pendek, tanda tangan rekonsiliasi hanya tombol, dan peringatan saldo dihitung dari saldo akhir bulan.
- Beberapa teks di mockup tertinggal dari keputusan terbaru. Contoh: menu Alur AR & AP masih menulis kepemilikan faktur dan pembayaran sebagai usulan, padahal sudah ditetapkan, dan sejak 12 Des 2026 pembayaran dibuat Finance (DOC-14 §3.44). Bila berbeda, yang berlaku adalah keputusan di DOC.
- Tampilan acuan dari stakeholder yang bermerek ERPNext/Frappe hanya dipakai sebagai contoh tata letak dashboard (D-ORG-10, G-01). Mockup lama bergaya Frappe di folder `Arsip/Technical Side/` juga bukan rancangan yang berlaku.

> **Catatan:** penjualan unit properti ikut go-live 29 Maret 2027 bersama empat modul tersebut (K30, 25 Des 2026), tetapi DOC belum memuat layar laporannya. Layar pemantauan RAB juga belum ada (wadah anggaran RAB masih HD-10). Konfirmasi manajemen belum tercatat (**Perlu konfirmasi**).

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Letak layar laporan penjualan, pembelian, persetujuan, serta umur piutang dan utang | Ditangani tim teknis | GAP-11, DOC-22 F-10 |
| Pengelompokan laporan arus kas | Rinciannya sudah ditulis. Kelompok untuk dana antar-PT dan pembangunan unit menunggu Accounting | K79, TA-51 |
| Kapan laporan konsolidasi resmi dibutuhkan | **Perlu konfirmasi** manajemen, menunggu data PT induk | K23, Q-012, GAP-04, TA-13 |
| Angka di dashboard Procurement: laporan atau target | **Perlu konfirmasi** Procurement | OQ-PRC-18 |
| Format cetak dan email laporan atau dokumen | Menunggu contoh dari Product Owner dan Finance | DOC-22 F-08 |
| Laporan untuk modul Properti (penjualan unit, RAB) | **Perlu konfirmasi** (lihat Catatan di atas) | K21, K30, HD-10 |

Keputusan struktur, rekening, dan persetujuan yang membentuk laporan ini ada di halaman "Rencana Struktur Akuntansi Grup - Keputusan Utama".

## Sumber

- DOC-15 §0, §3, §4 (Dashboard Grup, perilaku per peran, angka ringkas, periode)
- DOC-09 §4.0 (katalog layar), FD-15, FD-16, FD-27, FD-28, FD-29, FD-30, FD-31
- DOC-22 §A.2 (pohon menu), §B.7, §E.3, §F
- DOC-13 §3.3, §3.6, §3.7, §3.9, §7
- DOC-18 §12 (RPT-OPS-01 sampai RPT-OPS-20)
- DOC-25 §5.1 (B9, K13, K23, K29, K30), §6 (HD-10), §7.4
- DOC-14 §1.2 (FILE-02, FILE-08), §3.44, §3.69
- DOC-16 §4.1 (nama contoh), `Mockup-Organisasi-dan-Accounting.html` versi 0.8.1
