# Diagram Alur Sistem Akuntansi: Penjelasan Bergambar

_Diperbarui 25 Desember 2026 · berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18. Bagian SPK dan batas persetujuan diperbarui 29 Desember 2026 (K66, K67), tutup tahun 30 Desember 2026 (K78), dan pengeluaran tanpa PO 31 Desember 2026 (K85)_

## Intinya

- Halaman ini menggambar enam alur utama: pembelian sampai pembayaran, pengeluaran tanpa PO, pekerjaan kontraktor (SPK), penjualan sampai uang masuk, rekonsiliasi bank, dan tutup buku.
- Setiap kotak ditulis "siapa, lalu apa yang dikerjakan". Kotak "Sistem" berarti dikerjakan otomatis, tanpa input manual.
- Uang keluar selalu melewati tiga orang berbeda: Accounting memverifikasi, Finance mengotorisasi, lalu Finance membayar. Pembayaran yang sudah lolos tidak disetujui ulang (K6). Tagihan mulai Rp50 juta juga disetujui Finance Controller (K67, K98).
- Rekonsiliasi bank semua rekening semua PT dikerjakan Finance HO sebagai Treasury Grup (K25). Finance BU dan project hanya menjelaskan mutasi yang belum cocok.
- Semua persetujuan memakai satu modul workflow (K5). Nilai batas seperti Rp5 juta dan Rp50 juta adalah pengaturan yang dapat diubah, bukan angka mati.
- Sumber gambar resmi ada di Kartu Alur (P2P, O2C, Treasury, R2R) dan DOC-05 §6. Halaman ini versi ringkasnya.

## Aturan yang berlaku di semua alur

| Aturan | Artinya | Kode |
|---|---|---|
| PT dan project di setiap dokumen | Header dokumen wajib memuat PT dan project. Setiap baris jurnal berlabel project, sehingga laporan project, BU, dan grup dijumlah dari label ini | BR-017, DOC-12 aturan emas 11 |
| Satu dokumen untuk satu PT | Rekening atau akun milik PT lain ditolak. Biaya yang dibagi ke PT lain dipecah otomatis menjadi jurnal antar-PT | D-ORG-15, B2, K20 |
| Pengaju tidak menyetujui sendiri | Setiap langkah dipegang orang yang berbeda dari pengaju. Pengecualian hanya DBO: pengajuan DBO sendiri disetujui otomatis pada langkah DBO, langkah berikutnya tetap berjalan. Pengganti DBO tidak mendapat pengecualian ini | SOD-01, OQ-FIN-34, K87 |
| Tolak dan batal berbeda | **Tolak** = sebelum disetujui, kembali ke pembuat dengan alasan. **Batal** = sesudah disetujui, diajukan pembuat lalu disetujui penyetuju terakhir. Bila sudah ada dokumen lanjutan, tidak bisa dibatalkan | K9 |
| Dokumen yang sudah diposting tidak diubah | Kesalahan dibetulkan dengan jurnal pembalik, lalu dokumen baru yang benar | FD-11, R2R Kartu A |

Susunan BU, project, dan PT dijelaskan di halaman **Perbandingan Struktur Organisasi - Konvensional vs Usulan Isykariman**. Pembagian tugas Finance dan Accounting ada di halaman **Proses Finance dan Accounting**.

## 1. Pembelian sampai pembayaran

Dipakai untuk barang dan material di atas Rp500.000 (CFG-PU02). Dari permintaan barang sampai tagihan vendor lunas dan tercocokkan dengan rekening koran.

```mermaid
%%{init: {"themeVariables": {"fontSize": "13px"}, "flowchart": {"rankSpacing": 22, "nodeSpacing": 22, "padding": 6, "wrappingWidth": 280}}}%%
flowchart TD
    A["Pemohon<br/>Ajukan Purchase Request"] --> B["PM<br/>Setujui Purchase Request"]
    B --> C["Staf Purchasing<br/>Buat PO per vendor"]
    C -->|"di bawah Rp5 juta"| E["SPV Procurement<br/>Setujui PO"]
    C -->|"Rp5 juta ke atas"| F["SPV, lalu Kepala Procurement<br/>Setujui PO"]
    E --> G["Gudang / QC<br/>Terima barang, foto wajib"]
    F --> G
    G --> H["Staf Purchasing<br/>Input tagihan vendor"]
    H --> I["Accounting<br/>Cocokkan PO, barang, dan tagihan"]
    I -.->|"tidak cocok, dikembalikan"| H
    I --> J["Voucher Pengeluaran<br/>Staf Procurement: membuat<br/>Kepala Procurement: mengetahui<br/>Accounting: memverifikasi<br/>Finance: mengotorisasi"]
    J --> N["Finance<br/>Buat pembayaran dan transfer"]
    N --> O["Treasury Grup (Finance HO)<br/>Cocokkan dengan rekening koran"]
```

**Penjelasan.** Setiap persetujuan di gambar boleh menolak; dokumen kembali ke pembuat dengan alasan. Purchase Request project disetujui PM. Purchase Request departemen HO disetujui SPV, lalu Manager departemen (K7). Barang yang diterima langsung menambah stok dan tercatat di buku. Tagihan vendor (Purchase Invoice) dicocokkan Accounting dengan PO dan penerimaan barang. Voucher Pengeluaran adalah dokumen internal untuk mengizinkan uang keluar, berbeda dari tagihan vendor. Pembayaran (Payment Entry) dibuat Finance dan boleh bertahap.

Termin PO hanya bayar di muka (CBD), bayar saat terima (COD), atau tempo (TOP), tanpa uang muka (CFG-PU12). Pada termin bayar di muka, tagihan diinput sebelum barang datang. Pencocokan tiga arah selesai saat barang diterima.

| Langkah | Aturan persetujuan | Kode |
|---|---|---|
| Purchase Request | Project: PM, semua nilai. HO: SPV lalu Manager departemen | WFT-02, K7 |
| Vendor baru | Minimal 3 penawaran. Pengecualian material alam dari warga, atau alasan lain yang disetujui Kepala Procurement | CFG-PU11, K15 |
| PO | Di bawah Rp5 juta: SPV Procurement. Rp5 juta ke atas: SPV lalu Kepala Procurement. Dirut tidak lagi menyetujui PO | WFT-03, CFG-PU10 |
| Tagihan vendor | Diverifikasi Accounting, bukan penginputnya. Toleransi harga 0% | WFT-04, CFG-PU06 |
| Voucher Pengeluaran | Diketahui Kepala Procurement, diverifikasi Accounting, diotorisasi Finance. Mulai Rp50 juta ditambah Finance Controller. Semuanya orang berbeda | WFT-08, OPS-SOD-09, K67 |
| Pembayaran | Tidak diverifikasi atau disetujui ulang karena vouchernya sudah lolos | K6 |

## 2. Pengeluaran tanpa PO

Untuk penggantian uang pribadi (reimburse), kas kecil, dan pembayaran rutin atau berbasis kontrak seperti listrik, internet, sewa, setoran pajak, dan BPJS. Semuanya satu kategori dan dibedakan oleh jenis biaya (B6).

```mermaid
%%{init: {"themeVariables": {"fontSize": "13px"}, "flowchart": {"rankSpacing": 22, "nodeSpacing": 22, "padding": 6, "wrappingWidth": 280}}}%%
flowchart TD
    A["Staf<br/>Ajukan pengeluaran + foto nota"] --> B{"Jenisnya?"}
    B -->|"Barang kecil"| C["Kepala Procurement<br/>Mengetahui nota"]
    B -->|"Biaya, BU / project"| D["SPV atau PM, lalu DBO<br/>Setujui"]
    B -->|"Biaya, HO"| G["SPV, lalu Manager departemen<br/>Setujui"]
    C --> H["Sistem<br/>Catat biaya atau stok"]
    D --> H
    G --> H
    H --> I{"Dibayar dari?"}
    I -->|"Kas kecil"| J["Selesai"]
    I -->|"Uang pribadi / transfer"| K["Finance, termasuk Finance cabang<br/>Buat Voucher Pengeluaran"]
    K --> L["Accounting<br/>Verifikasi voucher"]
    L --> M["Finance<br/>Otorisasi dan bayar"]
```

**Penjelasan.** Barang atau material di atas Rp500.000 tetap wajib lewat PO (alur 1). Bila barangnya sudah telanjur dibayar dengan kas kecil atau uang pribadi, staf mengisi alasannya dan Kepala Procurement memutuskan (K85). Untuk jenis biaya, Rp500.000 hanya perkiraan: di atasnya sistem memberi peringatan dan meminta alasan, tetapi tidak menolak (CFG-PU13, B6a). Voucher penggantian dibuat Finance, termasuk Finance cabang (K3), lalu langsung ke verifikasi Accounting karena pengajuannya sudah disetujui.

| Aturan | Kode |
|---|---|
| Jenis biaya di BU atau project: SPV atau PM, lalu DBO. Bila DBO sendiri yang mengajukan, langkah DBO disetujui otomatis | K4, WFT-05 |
| Jenis biaya di HO: SPV, lalu Manager departemen | K7 |
| Barang kecil: diketahui Kepala Procurement, bukan oleh pembelanjanya | OPS-SOD-04 |
| Biaya berbasis kontrak wajib nomor kontrak dan periode, dan dicegah dibayar dua kali | OPS-VAL-046, K1 (b) |
| Setoran pajak dan BPJS melunasi utang, bukan beban. Buktinya kode billing atau tagihan BPJS | B6 |
| Sewa yang dibayar di muka dibebankan per bulan secara otomatis | K2 |

## 3. Pekerjaan kontraktor (SPK)

Jasa dan kontraktor tidak lewat PO, tetapi lewat Surat Perintah Kerja (SPK) dengan pembayaran per termin sesuai progres (DOC-18 §5.3A).

```mermaid
%%{init: {"themeVariables": {"fontSize": "13px"}, "flowchart": {"rankSpacing": 22, "nodeSpacing": 22, "padding": 6, "wrappingWidth": 280}}}%%
flowchart TD
    A["Cabang / project<br/>Ajukan PR SPK + RAB, BOQ, gambar kerja"] --> B["PM<br/>Setujui PR SPK"]
    B --> C["Procurement<br/>Cari kontraktor, verifikasi vendor,<br/>susun SPK dari template"]
    C --> E["Kepala Procurement + Manager Finance<br/>Setujui SPK"]
    E -->|"Rp50 juta ke atas"| G["Dirut Grup<br/>Persetujuan tambahan"]
    E -->|"di bawah Rp50 juta"| H["Para pihak, termasuk DBO<br/>Tanda tangan basah, scan diunggah"]
    G --> H
    H --> I["QC + PM<br/>Opname progres"]
    I --> J["Staf Procurement: tagihan termin + voucher<br/>Accounting: verifikasi<br/>Finance: otorisasi dan bayar"]
    J --> L["Pekerjaan selesai?"]
    L -.->|"belum, atau ada addendum"| I
    L -->|Ya| M["BAST<br/>SPK selesai"]
```

**Penjelasan.** Manager Finance (Bu Meta) menyetujui semua SPK (K10). DBO cukup menandatangani dokumen SPK, tidak menyetujui di sistem (**Usulan**, K10). Pekerjaan tambah atau kurang dicatat lewat addendum yang disetujui sesuai nilai barunya. Melebihi RAB memunculkan peringatan sejak Purchase Request, dan alasannya wajib diisi (K21, K34).

| Aturan | Kode |
|---|---|
| Vendor belum terdaftar: minimal 3 pembanding dan verifikasi vendor offline | CFG-PU11 |
| SPK: Kepala Procurement dan Manager Finance. Rp50 juta ke atas ditambah Dirut Grup | CFG-PU07, K10 |
| Tagihan termin tidak boleh melebihi progres yang sudah diopname | OPS-VAL-044 |

> **Catatan:** pembuatan SPK di sistem menyusul setelah go-live (K66, menunggu keputusan PM). Gambar di atas adalah alur setelah SPK ada di sistem. Sampai saat itu SPK, opname, dan BAST tetap di kertas, dan tagihan kontraktor dibayar lewat jalur tanpa PO: Finance mencatat nilai SPK satu kali, Kepala Procurement mengetahui vouchernya, dan sistem memperingatkan bila total tagihan melebihi nilai SPK. Uang muka dan retensi kontraktor masih menunggu jawaban Finance dan Procurement (TA-06).

## 4. Penjualan sampai uang masuk

> **Setelah go-live.** Alur penjualan barang di bagian ini dibangun setelah 29 Maret 2027 (K35, 26 Des 2026). Saat go-live yang berjalan adalah penjualan unit properti, dijelaskan di akhir bagian ini.

Untuk penjualan barang dan jasa. Barang stok selalu dikirim dulu dengan Delivery Note sebelum faktur terbit, juga bila pelanggan sudah membayar (K22).

```mermaid
%%{init: {"themeVariables": {"fontSize": "13px"}, "flowchart": {"rankSpacing": 22, "nodeSpacing": 22, "padding": 6, "wrappingWidth": 280}}}%%
flowchart TD
    A["Sales<br/>Buat Sales Order"] --> B["Supervisor Lokasi (Sales Manager)<br/>Setujui bila harga di bawah daftar.<br/>Di atas batas atau kredit lewat batas: DBO"]
    B --> D{"Pelanggan<br/>bayar dulu?"}
    D -->|Ya| E["Finance: cocokkan bukti transfer<br/>Accounting: catat sebagai uang muka"]
    E --> F
    D -->|Tidak| F["Gudang<br/>Kirim barang (Delivery Note),<br/>stok keluar otomatis"]
    F --> H["Accounting<br/>Terbitkan faktur (Sales Invoice)"]
    H --> I["Finance<br/>Catat penerimaan, potong uang muka dulu"]
    I --> J["Treasury Grup (Finance HO)<br/>Cocokkan dengan rekening koran"]
```

**Penjelasan.** Jasa dan barang non-stok tidak lewat Delivery Note, langsung ke faktur. Uang yang masuk sebelum barang dikirim adalah uang muka, bukan pendapatan. Pendapatan diakui saat barang dikirim. Untuk PT yang berstatus PKP, PPN dicatat saat uang diterima (K22). Fitur uang muka untuk penjualan barang belum ikut go-live, jadi sementara Accounting mencatatnya dengan voucher jurnal dan nama pelanggan di keterangan (K24, cara sementara **Usulan**).

| Aturan | Kode |
|---|---|
| Harga di bawah daftar harga: disetujui Supervisor Lokasi (Sales Manager), dilanjutkan ke DBO bila diskonnya di atas batas. Pembuat pesanan tidak boleh menyetujui sendiri | WFT-06, OPS-SOD-06, K32 |
| Batas kredit terlampaui: disetujui DBO | OPS-SOD-07 |
| Faktur penjualan milik Accounting | D-OPS-07 |
| Retur: barang kembali lewat Delivery Note retur, lalu nota kredit. Pengembalian uang diverifikasi Accounting sebelum dibayar | O2C Kartu C, R-33.7 |

### Penjualan unit properti

Booking fee dan DP sebelum PPJB dicatat sebagai titipan. Setelah PPJB ditandatangani, menjadi uang muka. Bila pembeli batal, uang dikembalikan dengan potongan sesuai PP 12/2021 (K19, SOP-35).

> **Catatan:** penjualan unit properti ikut go-live 29 Maret 2027 bersama empat modul tersebut (K30, 25 Des 2026). Konfirmasi manajemen atas K30 dan K35 belum tercatat (**Perlu konfirmasi**). Unit baru boleh dijual setelah DBO menyetujui proyeknya satu kali, dengan harga terendah dari Finance proyek (K36). Admin mengunggah bukti bayar, Finance proyek memverifikasi dan mencatat; pembatalan diajukan admin, disetujui Supervisor Lokasi sebelum PPJB atau DBO sesudahnya (K33), lalu Finance mengembalikan uang; tidak ada KPR karena penjualannya syariah (K19). Rinciannya ada di rancangan Property Modul dan DOC-20 §4.9.

## 5. Rekonsiliasi bank

Memastikan setiap mutasi di rekening koran tercatat di buku dengan project yang benar. Dikerjakan untuk semua rekening semua PT, minimal sebulan sekali sebelum tutup buku (SOP-21).

```mermaid
flowchart TD
    A["Treasury Grup (staf Finance HO)<br/>Impor rekening koran"] --> B["Sistem<br/>Cocokkan otomatis:<br/>nominal sama, tanggal selisih 3 hari"]
    B --> C{"Masih ada mutasi<br/>belum cocok?"}
    C -->|"Biaya admin, bunga"| D["Treasury Grup<br/>Siapkan jurnal, pilih project"]
    D --> E["Accounting PT<br/>Posting jurnal"]
    C -->|"Uang masuk tak dikenal"| F["Finance BU / project, Sales Admin<br/>Jelaskan dan lengkapi bukti"]
    C -->|"Jurnal sudah ada"| G["Treasury Grup<br/>Cocokkan manual"]
    E --> C
    F --> C
    G --> C
    C -->|"Tidak ada"| H["Treasury Grup<br/>Periksa saldo buku dan saldo per project"]
    H --> I["Atasan di Finance HO<br/>Tandatangani rekonsiliasi"]
    I --> J["Syarat tutup buku<br/>untuk rekening ini terpenuhi"]
```

**Penjelasan.** Treasury Grup adalah nama role. Di Isykariman role ini dipegang Finance HO (K25). Finance BU dan project tidak merekonsiliasi, supaya pencatat pembayaran tidak memeriksa pekerjaannya sendiri. Satu rekening hanya milik satu PT (A5), tetapi boleh dipakai beberapa project dalam PT itu, jadi saldo per project ikut diperiksa. Pemindahan dana antar-project di rekening yang sama tidak menimbulkan mutasi bank dan dikerjakan Finance (SOP-22, K8).

| Aturan | Kode |
|---|---|
| Penyiap dan penanda tangan rekonsiliasi dua orang berbeda | SOD-09, CFG-P03 |
| Pembuat dan pemosting jurnal dari rekening koran dua orang berbeda | SOD-08, CFG-P01 |
| Tanda tangan ditolak bila masih ada mutasi tanpa jurnal atau tanpa project | ACC-VAL-038 |
| Uang masuk yang belum dikenali ditampung di akun penerimaan belum teridentifikasi. Batas harinya diisi Finance dan hanya memunculkan peringatan | OQ-FIN-32, CFG-B14 |

## 6. Tutup buku bulanan

Periode ditutup per PT oleh Controller. Setelah ditutup, periode menolak jurnal baru (SOP-10, R2R Kartu C).

```mermaid
%%{init: {"themeVariables": {"fontSize": "13px"}, "flowchart": {"rankSpacing": 22, "nodeSpacing": 22, "padding": 6, "wrappingWidth": 280}}}%%
flowchart TD
    A["Accounting<br/>Selesaikan jurnal, akrual, penyesuaian"] --> B["Treasury Grup<br/>Tandatangani rekonsiliasi semua rekening"]
    B --> C["Controller<br/>Jalankan daftar periksa tutup buku"]
    C --> D{"Pemeriksaan yang<br/>menahan gagal?"}
    D -->|Ya| E["Accounting / Gudang / Treasury Grup<br/>Selesaikan"]
    E --> C
    D -->|Tidak| F["Controller<br/>Tutup periode PT, sistem mengunci"]
    F --> H{"Perlu koreksi<br/>sesudah ditutup?"}
    H -->|Ya| I["Controller<br/>Buka kembali dengan alasan"]
    I --> A
    H -->|Tidak| J["Laporan final"]
```

| Pemeriksaan | Sifat | Kode |
|---|---|---|
| Masih ada jurnal belum diposting; kiriman dari modul lain gagal atau hilang; neraca saldo tidak seimbang | Menahan | CL-01–CL-04 |
| Jurnal penyesuaian dan akrual belum direview | Menahan | CL-06 |
| Rekonsiliasi bank belum ditandatangani | Menahan | CL-07 |
| Dokumen penjualan, pembelian, atau stok belum selesai; nilai stok beda dengan buku; barang diterima tanpa tagihan terlalu lama | Peringatan saja | CL-09–CL-12, K11 |
| Akun saldo awal sementara belum nol; saldo project negatif di rekening bersama | Peringatan saja | CL-05, CL-08 |

**Penjelasan.** Pembukaan kembali hanya oleh Controller, dengan alasan yang tercatat, lalu periode harus melewati daftar periksa lagi. Laporan project ke atas dianggap final bila semua PT terkait sudah tutup. Di akhir tahun, laba rugi dipindah ke laba ditahan secara otomatis, lalu Controller memeriksa dan memposting (K12, K78). Ini langkah terpisah dari tutup Desember, dan fiturnya menyusul sebelum Desember 2027. Opname stok disetujui Manager Accounting setelah diverifikasi kepala gudang (A10).

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Penjualan unit properti ikut go-live, menunggu konfirmasi manajemen | **Perlu konfirmasi** | K30 |
| SPK menyusul setelah go-live, dan tagihan kontraktor sementara lewat jalur tanpa PO | **Perlu konfirmasi** PM, Finance, dan Procurement | K66, KP-3 |
| Batas Rp50 juta untuk persetujuan Finance Controller | **Perlu konfirmasi** Finance | K67, TA-41 |
| Uang muka dan retensi kontraktor | **Ditahan** | TA-06 |
| Kas kecil per cabang (plafon tetap, diisi ulang lewat voucher) | **Ditahan** | TA-18, HD-11 |
| Pengganti penyetuju saat berhalangan | **Perlu konfirmasi** | OQ-FIN-26 |
| Jadwal bayar per kategori | **Perlu konfirmasi** | OQ-FIN-11, BREQ-027 |
| Pemicu pengakuan pendapatan properti | **Perlu konfirmasi** | OQ-FIN-07 |

## Sumber

- Kartu Alur P2P (Kartu A, B, D), O2C (Kartu A–C), Treasury (Kartu A, B), R2R (Kartu A–C); disamakan 17 Des 2026 (DOC-14 §3.74).
- DOC-05 §6, §6A, §6B, §6C.2–6C.3; DOC-07 dan DOC-08 §2.2–2.8.
- DOC-11 SOP-10, SOP-21, SOP-22, SOP-29, SOP-30, SOP-34, SOP-35, SOP-36.
- DOC-18 §5.3, §5.3A, §5.4; DOC-24 §10 (WFT-01–WFT-08).
- DOC-25 §5.1 A5, B2, B6, B6a, K1–K12, K15, K19, K21, K22, K24, K25, K30, K33, K35, K36, K66, K67, K78, K85; §6, §7.
- DOC-09 §3.1 (role dan DBO); DOC-23 OQ-FIN-26, OQ-FIN-32, OQ-FIN-34.
- Usulan Desain Voucher Pengeluaran §2.1 dan Usulan Perubahan WO (KP-3), keduanya berstatus usulan.
