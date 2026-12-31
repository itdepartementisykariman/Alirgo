# Peta Menu, Fitur, Integrasi, dan Hak Akses

## ERP ISYKARIMAN GROUP — Akuntansi + Modul Operasional

| Atribut | Nilai |
|---|---|
| ID dokumen | DOC-22 |
| Status | Draft. Usulan v0.1 **ditetapkan 8 Des 2026** dan diterapkan ke FSD v0.7, DOC-18 v0.3, DOC-19 v0.3, Workbook v0.6, SOP v0.6. Butir terbuka: F-10 (GAP-11), F-08. F-09 ditutup 17 Des 2026 |
| Versi | 0.10.23 |
| Tanggal | 31 Desember 2026 |
| Pemilik | System Analyst |
| Pembaca | Product Owner, UI/UX Designer, Finance, Engineering Lead, QA |
| Sumber | `Spesifikasi-Fungsional_DOC-09.md` (§3 role dan permission, §4.1 menu, FD-01–FD-41), `Kebutuhan-Modul-Operasional_DOC-18.md` (§3, §5, §8, §10, §12, §13), `Katalog-Master-Data_DOC-19.md` (§8), `Model-Data-Accounting_DOC-06.md` (SA-1) |
| Acuan perilaku | Odoo (Sales, Purchase, Inventory, Accounting, Settings › Users & Companies), ERPNext (workspace Selling, Buying, Stock, Accounting; Role Permission Manager dan User Permission), Accurate Online (menu Penjualan, Pembelian, Persediaan, Kas & Bank, Buku Besar; hak akses per menu) |

> Dokumen ini adalah **tampilan gabungan**. Sumber resmi kode permission tetap FSD §3.2–§3.4 dan DOC-18 §3.2–§3.3; sumber resmi layar tetap FSD §4.1 dan FD-xx. Bila ada perbedaan, dokumen sumber yang berlaku sampai usulan di sini disetujui dan diterapkan ke sumbernya.
>
> Odoo, ERPNext, dan Accurate hanya **acuan perilaku** (D-ORG-10), bukan produk yang dipakai.

---

## 0. Ringkasan

| Bagian | Isi | Status |
|---|---|---|
| A. Struktur menu | 10 menu utama, dikelompokkan per modul seperti Odoo/ERPNext; master data berada di modul pemiliknya | **Ditetapkan 8 Des 2026**, diterapkan ke FSD §4.1 dan SOP §1.3; kode layar SCR tidak berubah, layar baru SCR-58 |
| B. Fitur per menu | Fitur utama setiap submenu dengan rujukan SCR/FD dan padanan acuan | Merangkum baseline |
| C. Kaitan antar modul | Diagram dan tabel ketergantungan antar modul | Merangkum baseline |
| D. Alur integrasi dalam modul | Rantai dokumen per modul: apa yang diwariskan, efek stok, efek GL, kontrol | Merangkum baseline |
| E. Matriks hak akses | Role × menu (tingkat akses) dan role × permission (rinci), SoD, scope data | Baseline + kode permission master data **ditetapkan 8 Des 2026** (FSD §3.2–§3.3) |

**Status temuan** (rinci di §F): F-01–F-07 sudah diterapkan ke dokumen sumber pada 8 Des 2026. Yang masih terbuka: F-08 format cetak/email, F-10 layar laporan operasional belum punya kode SCR.

---

## A. Struktur menu

### A.1 Prinsip pengelompokan

| Prinsip | Alasan | Acuan |
|---|---|---|
| Menu per **modul bisnis**, bukan per jenis layar | Pengguna gudang cukup membuka satu menu; sesuai pembagian role | Odoo (app per modul), ERPNext (workspace per modul), Accurate (Penjualan, Pembelian, Persediaan) |
| **Master data berada di modul pemiliknya** (Pelanggan di Penjualan, Pemasok di Pembelian, Barang dan Gudang di Persediaan) | Pemilik master = pengelola modul (DOC-19 §8) | Odoo: menu *Products/Customers* di tiap app; Accurate: "Daftar" di tiap modul |
| Faktur dan pembayaran **dimiliki Keuangan**, tetapi muncul sebagai **pintasan** di Penjualan/Pembelian | D-OPS-07: SI, PI, PE milik Accounting; staf operasional perlu melihat status tagihan | Odoo: tombol *Create Invoice* di SO; ERPNext: *Make › Sales Invoice* dari DN |
| Semua pengaturan sistem dan parameter di satu menu **Settings**; pengguna, role, audit di **Administration** | Memisahkan konfigurasi (FIN_ADMIN) dari keamanan (TENANT_ADMIN), SOD-04 | Odoo: *Settings*; ERPNext: *Setup*; Accurate: *Perusahaan › Preferensi / Pengguna* |
| Pengaturan tetap satu layar, dengan **pintasan** di menu modulnya. Pintasan tidak memberi hak akses | Pemilik modul melihat aturan yang berlaku tanpa mencari di 18 layar pengaturan (DOC-25 K76) | Odoo: *Configuration* di tiap app |
| Menu yang tidak diizinkan **tidak ditampilkan**; akses langsung URL/API tetap ditolak server (ACC-VAL-014) | Sudah ditetapkan FSD §4.1 | — |

### A.2 Pohon menu (ditetapkan 8 Des 2026; nama resmi bahasa Inggris, label Indonesia setelah tanda —; sumber resmi FSD §4.0–§4.1)

> **Penjualan unit properti** (SCR-68–SCR-73) ditambahkan 28 Des 2026 (DOC-25 K53) dan tampil saat go-live. Rinciannya di FSD FD-45–FD-47.
>
> **Tidak tampil saat go-live:** Quotation (SCR-46), Sales Order (SCR-47), dan Delivery Note (SCR-48). Sales umum ditunda sampai setelah go-live (26 Des 2026, DOC-25 K35). Menu Sales saat go-live berisi penjualan unit properti, pintasan faktur dan pembayaran, pelanggan, dan daftar harga.

```text
1. Home (Beranda)
   ├─ Group Dashboard .... SCR-35 — Dashboard Grup
   ├─ Approval Inbox .... SCR-13 — Kotak Persetujuan
2. Sales (Penjualan)
   ├─ [Property] Unit Stock .... SCR-68 — Stok Unit
   ├─ Project Sales Approval .... SCR-69 — Persetujuan Proyek
   ├─ Unit Sale .... SCR-70 — Penjualan Unit
   ├─ Payment Proof Review .... SCR-71 — Pemeriksaan Bukti Bayar
   ├─ Unit Cancellation .... SCR-72 — Pembatalan Unit
   ├─ Property Reports .... SCR-73 — Laporan Properti
   ├─ [Transactions] Quotation .... SCR-46 — Penawaran
   ├─ Sales Order .... SCR-47 — Pesanan Penjualan
   ├─ Delivery Note .... SCR-48 — Surat Jalan
   ├─ [Billing (shortcut)] Sales Invoice .... SCR-37 — Faktur Penjualan
   ├─ Payment Entry .... SCR-39 — Pembayaran
   ├─ [Masters] Customer .... SCR-42 — Pelanggan
   ├─ Price List & Item Price (selling) .... SCR-44 — Daftar Harga & Harga Barang
   ├─ [Reports] Sales Reports (RPT-OPS-04, 06, 10, 13) .... — (GAP-11)
   ├─ [Settings (shortcut)] Operations Settings (property) .... SCR-56 — Pengaturan Operasional (properti)
3. Purchasing (Pembelian)
   ├─ [Transactions] Material Request .... SCR-49 — Permintaan Barang
   ├─ Purchase Order .... SCR-50 — Pesanan Pembelian
   ├─ Purchase Receipt .... SCR-51 — Penerimaan Barang
   ├─ Direct Purchase .... SCR-52 — Belanja Langsung
   ├─ [Budget] Project Budget .... SCR-74 — Anggaran Proyek
   ├─ [Billing (shortcut)] Purchase Invoice .... SCR-38 — Faktur Pembelian
   ├─ Disbursement Voucher .... SCR-66 — Voucher Pengeluaran
   ├─ Payment Entry .... SCR-39 — Pembayaran
   ├─ [Masters] Supplier .... SCR-43 — Pemasok
   ├─ Price List & Item Price (buying) .... SCR-44 — Daftar Harga & Harga Barang
   ├─ [Reports] Purchasing Reports (RPT-OPS-05, 07, 08, 12) .... — (GAP-11)
   ├─ [Settings (shortcut)] Operations Settings (purchasing) .... SCR-56 — Pengaturan Operasional (pembelian)
4. Inventory (Persediaan)
   ├─ [Transactions] Stock Entry .... SCR-53 — Mutasi Stok
   ├─ Stock Reconciliation .... SCR-54 — Stok Opname
   ├─ [Valuation] Stock Reports & Valuation .... SCR-55 — Laporan Stok & Valuasi
   ├─ [Masters] Item .... SCR-40 — Barang
   ├─ Item Group & UOM .... SCR-41 — Kelompok Barang & Satuan
   ├─ Warehouse .... SCR-45 — Gudang
   ├─ [Settings (shortcut)] Operations Settings (stock) .... SCR-56 — Pengaturan Operasional (stok)
5. Accounting (Keuangan)
   ├─ [Journal] Voucher List .... SCR-11 — Daftar Voucher
   ├─ Voucher .... SCR-12 — Voucher
   ├─ Journal Template .... SCR-36 — Template Jurnal
   ├─ [Receivables & Payables] Sales Invoice .... SCR-37 — Faktur Penjualan
   ├─ Purchase Invoice .... SCR-38 — Faktur Pembelian
   ├─ Disbursement Voucher .... SCR-66 — Voucher Pengeluaran
   ├─ Payment Entry .... SCR-39 — Pembayaran
   ├─ [Opening Balance] Opening Balance Import .... SCR-14 — Impor Saldo Awal
   ├─ [Period Closing] Period Closing .... SCR-15 — Tutup Periode
6. Cash & Bank (Kas & Bank)
   ├─ Bank Account .... SCR-30 — Rekening Bank
   ├─ Bank Statement & Matching .... SCR-31 — Rekening Koran & Pencocokan
   ├─ Bank Reconciliation .... SCR-32 — Rekonsiliasi Bank
7. Reports (Laporan)
   ├─ [Financial] General Ledger .... SCR-16 — Buku Besar
   ├─ Trial Balance .... SCR-17 — Neraca Saldo
   ├─ Profit & Loss and Balance Sheet .... SCR-18 — Laba Rugi & Neraca
   ├─ Dimension Analysis .... SCR-19 — Analisis Dimensi
   ├─ Hierarchical Reports .... SCR-33 — Laporan Berjenjang
   ├─ [Operational] Operational Reports .... SCR-55 — Laporan Stok & Valuasi
   ├─ My Exports .... SCR-20 — Ekspor Saya
8. Integration (Integrasi)
   ├─ Integration Monitor .... SCR-21 — Monitor Integrasi
   ├─ Integration Reconciliation .... SCR-22 — Rekonsiliasi Integrasi
9. Settings (Pengaturan)
   ├─ [Company & Organization] Setup Wizard .... SCR-01 — Wizard Pengaturan Awal
   ├─ Company .... SCR-02 — Perusahaan
   ├─ Fiscal Year & Periods .... SCR-03 — Tahun Fiskal & Periode
   ├─ Organization Tree .... SCR-27 — Pohon Organisasi
   ├─ Company–Project Assignment .... SCR-28 — Penugasan PT–Project
   ├─ Company Setup from Template .... SCR-34 — Inisiasi PT dari Template
   ├─ Group Parameters .... SCR-29 — Parameter Grup
   ├─ [Accounting] Chart of Accounts .... SCR-04 — Bagan Akun
   ├─ Cost Center .... SCR-05 — Pusat Biaya
   ├─ Accounting Dimension .... SCR-06 — Dimensi Akuntansi
   ├─ Dimension Filter .... SCR-07 — Filter Dimensi
   ├─ Voucher Type & Numbering Series .... SCR-08 — Tipe Voucher & Seri Penomoran
   ├─ Workflow .... SCR-59 — Alur Persetujuan
   ├─ Closing Checklist Template .... SCR-10 — Template Checklist Tutup Buku
   ├─ Report Definition .... SCR-26 — Definisi Laporan
   ├─ Default Accounts & Finance Settings .... SCR-58 — Akun Default & Pengaturan Keuangan
   ├─ Expense Type .... SCR-67 — Jenis Biaya
   ├─ [Operations] Operations Settings .... SCR-56 — Pengaturan Operasional
   ├─ Master Data Import .... SCR-57 — Impor Master Data
10. Administration (Administrasi)
   ├─ Users & Roles .... SCR-23 — Pengguna & Role
   ├─ Support Access .... SCR-24 — Akses Dukungan
   ├─ Audit Trail .... SCR-25 — Jejak Audit
```

### A.3 Perbandingan dengan acuan

| Menu (official name) | Odoo | ERPNext | Accurate Online |
|---|---|---|---|
| Home (Beranda) | Discuss/Dashboard, *Activities* | Home workspace, *To Do* | Beranda / Dashboard |
| Sales (Penjualan) | Sales (Quotations, Orders, Customers, Products, Reporting, Configuration) | Selling (Quotation, Sales Order, Customer, Price List) | Penjualan (Penawaran, Pesanan, Pengiriman, Faktur, Penerimaan, Retur) |
| Purchasing (Pembelian) | Purchase (RFQ, Purchase Orders, Vendors) | Buying (Material Request, Supplier Quotation, Purchase Order, Supplier) | Pembelian (Permintaan, Pesanan, Penerimaan Barang, Faktur, Pembayaran, Retur) |
| Inventory (Persediaan) | Inventory (Transfers, Physical Inventory, Replenishment, Warehouses) | Stock (Stock Entry, Delivery Note, Purchase Receipt, Stock Reconciliation, Warehouse, Item) | Persediaan (Penyesuaian, Pemindahan Barang, Stok Opname, Barang & Jasa, Gudang) |
| Accounting (Keuangan) | Accounting (Customers/Vendors invoices & payments, Journal Entries) | Accounting (Journal Entry, Sales/Purchase Invoice, Payment Entry, Period Closing) | Buku Besar (Jurnal Umum, Akun Perkiraan) + faktur di modul penjualan/pembelian |
| Cash & Bank (Kas & Bank) | Accounting › Bank Reconciliation | Bank Reconciliation Tool, Bank Statement Import | Kas & Bank (Penerimaan, Pembayaran, Transfer Bank, Rekonsiliasi Bank) |
| Reports (Laporan) | Reporting per app | Report per modul, Financial Statements | Laporan (Daftar Laporan) |
| Settings (Pengaturan) | Settings, Configuration per app | Setup, Accounts Settings, Stock Settings, Selling/Buying Settings | Perusahaan › Preferensi |
| Administration (Administrasi) | Settings › Users & Companies | User, Role, Role Permission Manager, User Permission | Pengguna, Hak Akses |

**Yang sengaja berbeda dari acuan:** (1) Kas & Bank berbasis **rekening bersama per project** dan dikelola Treasury Grup (D-ORG-03, BR-021), bukan per PT seperti Accurate; (2) Struktur Organisasi (BU, Project, penugasan PT) tidak ada padanannya di Odoo/Accurate, dan di ERPNext hanya mirip *Cost Center* bertingkat; (3) faktur selalu dibuat Keuangan dari dokumen operasional (D-OPS-07), sedangkan di Accurate staf penjualan dapat langsung membuat faktur.

---

## B. Daftar fitur utama per menu

Kolom **Acuan**: O = Odoo, E = ERPNext, A = Accurate. P0 = rilis pertama, P1 = setelahnya, P2 = di luar fase ini.

### B.1 Home (Beranda)

| Screen (official name) | Fitur utama | Rujukan | Acuan |
|---|---|---|---|
| Group Dashboard (SCR-35) | KPI per node organisasi (Organisasi, BU, Project, PT); saldo kas per project dengan peringatan negatif; drill-down ke laporan; aksi rekonsiliasi untuk Treasury | SCR-35, FD-29 | O dashboard Accounting, E workspace chart |
| Approval Inbox (SCR-13) | Antrean terpadu (ditetapkan 8 Des 2026): voucher termasuk Payment Entry, MR, PO, verifikasi PI, belanja langsung, SO harga/kredit, opname; sejak 28 Des 2026 juga persetujuan proyek, harga, diskon, PPJB, pembatalan, dan addendum unit, RAB, serta saldo awal (DOC-25 K50). Approve, Reject (alasan wajib), Buka dokumen, Delegasi (P1). Persetujuan dari layar dokumen tetap bisa | SCR-13, FD-09, DOC-18 §10.2 | O *Activities*, E *Workflow Action* |

### B.2 Sales (Penjualan)

> SCR-46, SCR-47, dan SCR-48 dibangun setelah go-live (DOC-25 K35).

| Screen (official name) | Fitur utama | Rujukan | Acuan |
|---|---|---|---|
| Unit Stock (SCR-68) | Satu daftar unit; keep dan booking dari HP; perpanjang satu kali oleh Supervisor atau DBO (DOC-25 K90); ajukan ubah harga, tahan, dan lepas untuk banyak unit | FD-45, OPS-VAL-058/061/087 | — |
| Project Sales Approval (SCR-69) | Butir periksa, harga terendah, HPP anggaran, dan titik impas per tipe (DOC-25 K89), pengajuan per tahap, persetujuan DBO | FD-45, WFT-09 | — |
| Unit Sale (SCR-70) | Satu halaman per pembelian: jadwal bayar, diskon, PPJB, addendum, ganti nama pembeli, pindah unit, tanda menunggak dan tindak lanjutnya (DOC-25 K88), riwayat | FD-46, OPS-VAL-059, 081, 082, 090, 091 | — |
| Payment Proof Review (SCR-71) | Bukti di kiri, mutasi bank dan tagihan di kanan; terima membentuk Payment Entry | FD-46, OPS-VAL-060 | — |
| Unit Cancellation (SCR-72) | Alasan, usulan potongan (kosong untuk unit selain rumah dan rukos, DOC-25 K91), persetujuan Supervisor atau DBO, pengembalian uang | FD-47, OPS-VAL-062, 083, 084 | — |
| Property Reports (SCR-73) | Stok unit, umur tagihan, uang pembeli dibanding 2121 dan 2122 | FD-47 | — |
| Quotation (SCR-46, P1) | Penawaran per PT dan project; konversi ke SO | SCR-46, FD-35 | O Quotation, E Quotation, A Penawaran |
| Sales Order (SCR-47) | Header PT, project, gudang, price list; cek harga vs price list (persetujuan `price.override`); cek batas kredit per PT (`credit_limit.override`); status To Deliver and Bill; tutup sisa SO | SCR-47, FD-35, OPS-VAL-021/022 | O/E Sales Order, A Pesanan Penjualan |
| Delivery Note (SCR-48) | Kirim parsial dari SO; cek stok per item + gudang + project; posting HPP otomatis; retur merujuk DN asal ke gudang asal atau gudang DAMAGED | SCR-48, FD-35, OPS-VAL-017/018/034 | O Delivery, E Delivery Note, A Pengiriman Pesanan |
| Sales Invoice (SCR-37, shortcut) | Dibuat Keuangan dari DN atau SO (jasa); lihat status Unpaid/Partly Paid/Paid | SCR-37, FD-33 | O Invoice dari SO, E Sales Invoice |
| Payment Entry (SCR-39, shortcut) | Payment Entry penerimaan, alokasi ke faktur, uang muka pelanggan | SCR-39, FD-33 | O Register Payment, A Penerimaan Penjualan |
| Customer (SCR-42) | Customer, Customer Group, Territory, Sales Person, batas kredit per PT, Party Account (FIN_ADMIN); draft pelanggan oleh staf bila CFG mengizinkan | SCR-42, FD-34 | O Customers, E Customer, A Pelanggan |
| Price List & Item Price (SCR-44, selling) | Harga per item per price list; aturan diskon | SCR-44 | O Pricelists, E Price List/Pricing Rule, A Harga Jual |

### B.3 Purchasing (Pembelian)

| Screen (official name) | Fitur utama | Rujukan | Acuan |
|---|---|---|---|
| Material Request (SCR-49) | Purchase Request material atau SPK per PT, project, gudang; jenis Pembelian/Transfer; disetujui PM (diubah 15 Des 2026); MR otomatis dari pesan ulang (P1) | SCR-49, FD-36, OPS-SOD-01 | E Material Request, A Permintaan Pembelian |
| Purchase Order (SCR-50) | Bandingkan penawaran (P0; minimal 3 untuk vendor baru, CFG-PU11); PO per vendor dengan termin CBD/COD/TOP tanpa DP (CFG-PU12); persetujuan SPV, lalu Kepala Procurement bila ≥ CFG-PU10 = Rp 5.000.000 (tanpa tingkat Dirut sejak 15 Des 2026); status kirim Di Vendor/Delivery/On-Site; blokir pemasok `on_hold` | SCR-50, FD-36, OPS-SOD-02 | O RFQ/PO, E Purchase Order, A Pesanan Pembelian |
| Purchase Receipt (SCR-51) | Terima bertahap, foto bukti wajib, toleransi CFG-PU04; barang STOCK → 2150, aset → 2155; retur merujuk PR asal | SCR-51, FD-36 | O Receipt, E Purchase Receipt, A Penerimaan Barang |
| Direct Purchase (SCR-52) | Pengeluaran non-PO (barang kecil; di atas CFG-PU02 dengan alasan wajib, DOC-25 K85; reimburse, petty cash, recurring/kontrak) per Jenis Biaya, kas kecil/transfer/uang pribadi, foto nota wajib; barang diketahui Kepala Procurement, jenis biaya disetujui SPV lalu DBO; penggantian lewat Voucher Pengeluaran (diubah 15–16 Des 2026), stok langsung bertambah | SCR-52, FD-37, OPS-SOD-04 | Padanan GFC; mirip A Faktur Pembelian tunai |
| Project Budget (SCR-74) | RAB per kategori pekerjaan yang disetujui DBO, nilai SPK, dan belanja sebelum go-live. Sisa RAB dan daftar kelebihan menyusul (DOC-25 K72) | SCR-74, FD-48, SOD-13 | E Budget |
| SPK / Kontrak Jasa (usulan, SCR belum ada) | PR SPK dengan RAB/BOQ/DED, verifikasi vendor, template SPK, persetujuan Kepala Procurement + Bu Meta (+ Pak Gun ≥ CFG-PU07), scan tanda tangan, Opname Progres, Addendum, BAST | DOC-18 §5.3A, FR-PU-022–029 | DOC-26 |
| Disbursement Voucher (SCR-66) | Dokumen internal Finance per tagihan dengan alokasi per PT (jurnal per PT dan pasangan antar-PT otomatis saat otorisasi, 16 Des 2026, DOC-25 TA-08, DOC-24 WFT-08) dan per unit: diketahui Kepala Procurement, verifikasi Accounting, otorisasi Finance, dan Finance Controller bila mencapai batas, lalu Payment Entry. Tab Bukti belum lengkap, bayar beberapa voucher sekaligus (DOC-25 K96) | SCR-66, FD-43, DOC-18 FR-PU-021, BR-OPS-031 | DOC-26 |
| Expense Type (SCR-67, Settings › Accounting) | Daftar jenis biaya tanpa PO untuk semua PT: akun per PT, syarat, dan bukti beserta waktunya. Perubahan yang dijaga disetujui Finance Controller (DOC-25 K96) | SCR-67, FD-44, SOD-16 | E Expense Claim Type |
| Purchase Invoice (SCR-38, shortcut) | Input oleh Purchasing atau Accounting; verifikasi tiga arah PO–PR–faktur oleh pemeriksa ≠ penginput | SCR-38, FD-33, OPS-SOD-03 | O Vendor Bill, E Purchase Invoice, A Faktur Pembelian |
| Payment Entry (SCR-39, shortcut) | Payment Entry pembayaran bertahap, uang muka kontraktor (SPK), penggantian karyawan | SCR-39 | O Register Payment, A Pembayaran Pembelian |
| Supplier (SCR-43) | Supplier, Supplier Group, Item Supplier, status `on_hold`, Party Account. Data yang kurang ditandai menurut jenis pemasok, dan NIK tertutup (DOC-25 K91) | SCR-43, FD-34 | O Vendors, E Supplier, A Pemasok |
| Price List & Item Price (SCR-44, buying) | Harga beli per pemasok/item | SCR-44 | E Buying Price List |

### B.4 Inventory (Persediaan)

| Screen (official name) | Fitur utama | Rujukan | Acuan |
|---|---|---|---|
| Stock Entry (SCR-53) | Penerimaan lain, pemakaian (beban dari Item Default), transfer intra-PT, transfer antar-project (akun 1190), transfer antar-PT berpasangan (P1, tanpa approval PT tujuan); mundur tanggal > CFG-ST07 perlu `stock.backdate` | SCR-53, FD-38 | O Internal Transfer/Scrap, E Stock Entry, A Pemindahan Barang / Penyesuaian |
| Stock Reconciliation (SCR-54) | Opname: snapshot qty sistem, input hitung (buta, opsional), alasan selisih wajib, persetujuan ≠ penghitung; jenis Opening untuk saldo awal stok (K 3900) | SCR-54, FD-39, OPS-SOD-05 | O Physical Inventory, E Stock Reconciliation, A Stok Opname |
| Stock Reports & Valuation (SCR-55) | Rata-rata bergerak default, FIFO per barang; repost asinkron saat transaksi mundur tanggal; status repost terlihat | SCR-55, FD-40 | O automated valuation, E Repost Item Valuation |
| Item (SCR-40) | Item (STOCK, NON_STOCK, FIXED_ASSET), Item Default akun per PT (FIN_ADMIN), batch | SCR-40 | O Products, E Item, A Barang & Jasa |
| Item Group & UOM (SCR-41) | Konversi UOM, UOM bilangan bulat | SCR-41 | E Item Group/UOM |
| Warehouse (SCR-45) | Pohon gudang per PT (stok hanya di daun), project yang diizinkan per gudang, Stock Entry Type, titik pesan ulang | SCR-45 | O Warehouses/Operation Types, E Warehouse, A Gudang |
| Stock reports RPT-OPS (SCR-55) | Kartu stok, saldo stok, nilai persediaan vs GL, umur stok, pemakaian per project, selisih opname | RPT-OPS-01–03, 11, 14–17 | E Stock Ledger/Balance, A Laporan Persediaan |

### B.5 Accounting (Keuangan)

| Screen (official name) | Fitur utama | Rujukan | Acuan |
|---|---|---|---|
| Voucher List & Voucher (SCR-11, SCR-12) | Jenis Journal/Bank/Cash/Contra; satu voucher satu PT; project wajib per baris; seimbang per project; draft → submit → approve → post; pasangan antar-PT otomatis | SCR-11, SCR-12, FD-08–FD-10, FD-30 | O Journal Entries, E Journal Entry, A Jurnal Umum |
| Voucher — reversal (SCR-12) | Voucher POSTED tidak diubah; koreksi lewat reversal | FD-11 | E Cancel + Amend |
| Journal Template (SCR-36) | Jurnal berulang/standar | SCR-36, FD-32 | O Recurring (modul), A Jurnal berulang |
| Sales Invoice / Purchase Invoice / Payment Entry (SCR-37–39) | Dokumen milik Accounting (D-OPS-07), alokasi pembayaran, uang muka, status pelunasan | SCR-37–39, FD-33 | O Invoices/Bills/Payments, E SI/PI/PE |
| Opening Balance Import (SCR-14) | Unggah, validasi, persetujuan pihak berbeda (SOD-03); saldo per akun, rinci per pihak, biaya awal unit, dan pembeli unit berjalan (K97) | SCR-14, FD-13 | E Opening Invoice/Journal, A Saldo Awal |
| Period Closing (SCR-15) | Checklist tutup buku (dokumen operasional Draft, repost gagal, selisih persediaan vs GL, saldo 3900, dan 2150/2155 lama hanya peringatan, DOC-25 K11), close/reopen dengan alasan; tutup tahun dengan jurnal penutup yang disusun sistem (P1, DOC-25 K78) | SCR-15, FD-14 | E Period Closing Voucher, O Lock Dates |

### B.6 Cash & Bank (Kas & Bank)

| Screen (official name) | Fitur utama | Rujukan | Acuan |
|---|---|---|---|
| Bank Account (SCR-30) | Rekening milik PT; daftar project pemakai (rekening bersama); akun 1112.nn | SCR-30, FD-25 | A Kas & Bank › Akun, E Bank Account |
| Bank Statement & Matching (SCR-31) | Impor mutasi; cocokkan ke Payment Entry/voucher; buat jurnal dari baris rekening koran (SOD-08) | SCR-31, FD-26 | O Bank Reconciliation, E Bank Reconciliation Tool |
| Bank Reconciliation (SCR-32) | Siapkan dan tanda tangani rekonsiliasi; tidak boleh ada baris UNMATCHED; penyiap ≠ penanda tangan (SOD-09) | SCR-32, FD-27 | A Rekonsiliasi Bank |

### B.7 Reports (Laporan)

| Screen (official name) | Fitur utama | Rujukan |
|---|---|---|
| General Ledger, Trial Balance, Profit & Loss and Balance Sheet, Dimension Analysis (SCR-16–19) | Filter PT, project, dimensi; drill-down ke voucher dan dokumen sumber. Arus Kas menjadi tab di SCR-18 (FR-067, DOC-25 K79) | SCR-16–19, FD-15 |
| Hierarchical Reports (SCR-33) | Node switcher Organisasi/BU/Project/PT; hanya node dalam scope dan turunannya; termasuk Arus Kas (DOC-25 K79) | SCR-33, FD-28 |
| Operational Reports | RPT-OPS-01–18 (lihat B.2–B.4) | DOC-18 §12 |
| My Exports (SCR-20) | Ekspor asinkron, mengikuti scope pengguna | SCR-20, FD-16 |

### B.8 Integration, Settings, Administration

| Menu | Submenu | Fitur utama | Rujukan |
|---|---|---|---|
| Integration | Integration Monitor (SCR-21) | Status pesan FD-17 (POSTED, VALIDATION_FAILED, TECHNICAL_FAILURE, QUARANTINED), retry aman dengan idempotency key | SCR-21, FD-18 |
| | Integration Reconciliation (SCR-22) | Dokumen sumber vs voucher: POSTED, PENDING, MISSING, AMOUNT_MISMATCH | SCR-22 |
| Settings | Company & Organization | Setup wizard, Company, periode, pohon organisasi, penugasan PT–Project bertanggal, inisiasi PT dari template, parameter grup CFG-P | SCR-01–03, 27–29, 34 |
| | Accounting | COA tunggal, Cost Center, dimensi, series penomoran, alur persetujuan beserta batas nilainya (SCR-59, DOC-25 K73), checklist, akun default | SCR-04–08, 10, 26, 58, 59 |
| | Operations Settings (SCR-56) | Pengaturan pembelian, stok, dan properti per grup, PT, atau project; yang dijaga disetujui orang kedua (DOC-25 K74). Pemilik modul melihat kelompoknya, dan DBO mengubah empat pengaturan properti untuk project-nya (DOC-25 K76, K86). Batas persetujuan diubah di SCR-59 | SCR-56 |
| | Master Data Import (SCR-57) | Urutan impor DOC-19 §9, termasuk tipe unit dan unit properti (K97), validasi OPS-VAL-001–014 | SCR-57 |
| Administration | Users & Roles (SCR-23) | Role, scope (Tenant/Company/ORG_UNIT), masa berlaku, pengganti sementara (DOC-25 K87), status; tolak kombinasi terlarang; ekspor "Hak akses per user" | SCR-23, FD-19 |
| | Support Access (SCR-24) | Sesi operator platform dengan persetujuan Tenant Admin, maks. 4 jam | SCR-24, FD-20 |
| | Audit Trail (SCR-25) | Filter pelaku, objek, aksi, hasil, correlation ID; nilai sebelum/sesudah | SCR-25, FD-21 |

### B.9 Fitur acuan yang belum ada di lingkup

| Fitur | Ada di | Status di proyek ini |
|---|---|---|
| Register aset tetap dan penyusutan | O, E, A | P2 (OQ-OPS-19); PR aset hanya membentuk daftar |
| POS kasir | O, E, A | Lewat `INTEGRATION_SERVICE` bila ada (OQ-OPS-20) |
| Multi-mata uang | O, E, A | Di luar lingkup (AS-03 single-currency) |
| Cetak dokumen dan kirim email (format cetak SO, PO, faktur) | O, E, A | **Perlu konfirmasi**: belum ada FR format cetak; email bergantung GAP-05 |
| Anggaran (budget) per project | O, E | **Masuk lingkup:** RAB per kategori pekerjaan di SCR-74 (DOC-25 K21, K47, K72) |
| Portal pelanggan/pemasok | O, E | Di luar lingkup |

---

## C. Kaitan utama antar modul

### C.1 Diagram

```mermaid
flowchart LR
    ORG["Struktur Organisasi<br/>BU, Project, PT, penugasan"]
    MD["Master Data<br/>Barang, Pelanggan, Pemasok, Gudang"]
    ADM["Administrasi<br/>Pengguna, Role, Scope, Audit"]
    SL["Penjualan<br/>QTN, SO, DN"]
    PU["Pembelian<br/>MR, SQ, PO, PR, Belanja Langsung"]
    ST["Persediaan<br/>Stock Entry, Opname, Valuasi"]
    FIN["Keuangan<br/>Voucher, SI, PI, PE, Tutup Periode"]
    BANK["Kas & Bank<br/>Rekening, Rekening Koran, Rekonsiliasi"]
    INT["Integrasi FD-17<br/>Monitor, Retry, Rekonsiliasi"]
    RPT["Laporan & Dashboard"]

    ORG --> SL & PU & ST & FIN & BANK
    MD --> SL & PU & ST & FIN
    ADM -. "role, scope, SoD" .-> SL & PU & ST & FIN & BANK & RPT
    SL -- "DN keluar stok" --> ST
    PU -- "PR masuk stok" --> ST
    ST -- "MR dari pesan ulang" --> PU
    SL -- "DN/SO → Sales Invoice" --> FIN
    PU -- "PR/PO → Purchase Invoice" --> FIN
    SL & PU & ST -- "jurnal otomatis" --> INT
    INT -- "voucher POSTED" --> FIN
    FIN -- "Payment Entry" --> BANK
    BANK -- "jurnal dari rekening koran" --> FIN
    FIN & ST --> RPT
```

### C.2 Tabel kaitan

| Dari | Ke | Apa yang mengalir | Aturan pengikat | Rujukan |
|---|---|---|---|---|
| Struktur Organisasi | Semua modul transaksi | Daftar PT, project, dan penugasan PT–Project yang berlaku pada tanggal dokumen | Header dokumen wajib PT + project yang ditugaskan (OPS-VAL-015, ACC-VAL-033) | FD-22, D-ORG-05 |
| Master Data | Penjualan, Pembelian, Persediaan, Keuangan | Item, UOM, pihak, price list, gudang, akun default | Master scope Grup, akun default per PT; akun tidak ditemukan → OPS-VAL-033 | DOC-19, FD-34 |
| Penjualan | Persediaan | Delivery Note mengurangi stok per item + gudang + project | Stok tidak boleh negatif (OPS-VAL-017), kunci baris STOCK_BALANCE | FD-35, NFR-OPS-01 |
| Pembelian | Persediaan | Purchase Receipt menambah stok; belanja langsung menambah stok | Qty ≤ sisa PO + toleransi (OPS-VAL-019) | FD-36, FD-37 |
| Persediaan | Pembelian | Pesan ulang otomatis membuat MR Draft | Tidak membuat MR ganda untuk item + gudang | DOC-18 §5.7 |
| Penjualan / Pembelian | Keuangan | DN/SO → Sales Invoice; PR/PO → Purchase Invoice | Dokumen pendahulu wajib (OPS-VAL-025), kecuali PO bertermin CBD; faktur milik Accounting | FD-33, D-OPS-07 |
| Penjualan, Pembelian, Persediaan | Keuangan (lewat Integrasi) | Jurnal perpetual setiap dokumen bernilai | Satu transaksi DB dengan buku stok, idempotent, seimbang per project; tanpa approval voucher kecuali PE (BR-OPS-012) | FD-17, FD-41, DOC-18 §8 |
| Keuangan | Kas & Bank | Payment Entry mengubah saldo rekening 1112.nn | Rekening milik PT dan terdaftar untuk project (ACC-VAL-035/039); status Reconciled hanya dari rekonsiliasi bank | FD-33 R-33.4 |
| Kas & Bank | Keuangan | Jurnal dari baris rekening koran (biaya bank, bunga) | SOD-08 | FD-26 |
| Persediaan / Pembelian | Keuangan (Tutup Periode) | Item checklist: dokumen Draft, repost gagal, selisih persediaan vs GL, saldo 2150/2155 lama, 3900 ≠ 0 | Semuanya hanya peringatan (17 Des 2026, DOC-25 K11) | FD-14, DOC-18 §13 |
| Administrasi | Semua | Role, scope Company/ORG_UNIT, SoD, audit | Dicek di server per aksi (NFR-002) | FD-19, FD-21 |
| Semua | Laporan | GL, buku stok, status dokumen | Filter scope di server (NFR-017) | FD-15, FD-28 |

---

## D. Alur integrasi antar proses di dalam modul

Notasi: **→** dokumen berikut dibuat dari dokumen sebelumnya (data diwariskan: PT, project, pihak, item, qty sisa, harga). Semua dokumen: Draft → Submitted → Cancelled; dokumen Submitted tidak diubah (OPS-VAL-027), pembatalan ditolak bila ada turunan aktif (OPS-VAL-026) dan membalik jurnal (BR-OPS-013).

### D.1 Penjualan — Order to Cash

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** Alur ini dikerjakan setelah go-live, kecuali langkah Sales Invoice dan Payment Entry. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

```mermaid
flowchart LR
    Q["Quotation (P1)"] --> SO["Sales Order<br/>cek harga & kredit"]
    SO --> DN["Delivery Note<br/>stok keluar, HPP"]
    DN --> SI["Sales Invoice<br/>(Keuangan)"]
    SO -- "jasa/non-stok" --> SI
    SI --> PE["Payment Entry<br/>penerimaan"]
    PE --> RB["Rekonsiliasi bank<br/>(Treasury)"]
    DN -. retur .-> DNR["DN Retur"] -.-> CN["SI Retur / Credit Note"]
```

| Langkah | Diwariskan dari sebelumnya | Efek stok | Efek GL | Kontrol utama |
|---|---|---|---|---|
| Quotation → SO | Pelanggan, item, harga, PT, project | — | — | `price.override` bila di bawah price list: Supervisor Lokasi, lalu DBO di atas batas CFG-SL08 (OPS-SOD-06); `credit_limit.override`: DBO (OPS-SOD-07) |
| SO → DN | Sisa qty belum dikirim, gudang | Keluar | D 5120 · K 1150 | Stok cukup (OPS-VAL-017); qty ≤ sisa SO + CFG-SL06 |
| DN → SI | Qty terkirim belum ditagih | — | D 1120 · K pendapatan · K 2130 | DN wajib untuk barang stok (CFG-SL02), juga bila pelanggan sudah membayar (17 Des 2026, DOC-25 K22) |
| SI → PE | Outstanding faktur | — | D 1112.nn · K 1120 | Approval PE mengikuti FD-09; alokasi ≤ outstanding (OPS-VAL-038) |
| DN retur → SI retur | Rujukan DN/SI asal, rate keluar asal | Masuk (gudang asal/DAMAGED) | D 1150 · K 5120; D 4130 · D 2130 · K 1120 | Qty retur ≤ qty asal (OPS-VAL-034) |

### D.2 Pembelian — Procure to Pay

```mermaid
flowchart LR
    MR["Material Request<br/>disetujui PM"] --> SQ["Supplier Quotation"]
    MR --> PO["Purchase Order<br/>persetujuan"]
    SQ --> PO
    PO --> PR["Purchase Receipt<br/>stok masuk"]
    PR --> PI["Purchase Invoice<br/>verifikasi 3 arah"]
    PI --> PE["Payment Entry<br/>pembayaran"]
    PE --> RB["Rekonsiliasi bank"]
```

| Langkah | Diwariskan | Efek stok | Efek GL | Kontrol utama |
|---|---|---|---|---|
| MR → PO | Item, qty, gudang, project | — | — | MR wajib bila PO > CFG-PU02 (OPS-VAL-024); OPS-SOD-01 |
| SPK → PE uang muka | Kontraktor, nilai DP | — | D 1161 · K 1112.nn (kode usulan) | Approval PE (FD-09); PO material tanpa DP (OPS-VAL-041) |
| PO → PR | Sisa qty belum diterima | Masuk | Stok: D 1150 · K 2150; aset: D 1210 · K 2155 | Foto bukti wajib; qty ≤ sisa PO + CFG-PU04; OPS-SOD-08 bila aktif |
| PR → PI | Qty diterima belum ditagih, rate PO | — | D 2150/2155 · D 1140 · K 2110; PI termin SPK, alokasi DP: D 2110 · K 1161 | Verifikasi ≠ penginput (OPS-SOD-03); toleransi rate CFG-PU06 |
| PI → PE | Outstanding | — | D 2110 · K 1112.nn | Pemasok `on_hold` ditolak (OPS-VAL-035) |
| Belanja langsung (jalur pendek) | — | Masuk | D 1150/beban · D 1140 · K 1111, 1112.nn, atau 2160 | Barang di atas CFG-PU02: alasan wajib bila sudah dibayar, ditolak bila transfer (OPS-VAL-080, OPS-VAL-023); jenis biaya tanpa batas (peringatan CFG-PU13); penyetuju ≠ pembelanja (OPS-SOD-04) |

### D.3 Persediaan

| Proses | Rangkaian | Efek GL | Kontrol utama |
|---|---|---|---|
| Penerimaan lain | Stock Entry (Penerimaan) | D 1150 · K akun Stock Entry Type (default 5230) | Alasan wajib bila tipe mewajibkan |
| Pemakaian | Stock Entry (Pemakaian) | Operasional: D beban Item Default · K 1150. Proyek properti: D 1461 · K 1150 (**Usulan**, DOC-25 K45) | Stok cukup |
| Transfer antar-project | Stock Entry (Transfer project) | Asal D 1190 · K 1150; tujuan D 1150 · K 1190 | Seimbang per project (BR-017) |
| Transfer antar-PT (P1) | Stock Entry → pasangan DN (PT asal) ↔ PR (PT tujuan) | PT asal D 1130 · K 1150; PT tujuan D 1150 · K 2140 | `stock_transfer.intercompany`; tanpa approval PT tujuan (D-ORG-18) |
| Opname | Jadwal → snapshot → hitung → selisih → persetujuan | Lebih D 1150 · K 5230; kurang sebaliknya | Penyetuju ≠ penghitung (OPS-SOD-05); verifikasi kepala gudang, persetujuan Manager Accounting `ACCOUNTING_MANAGER` (16 Des 2026, DOC-25 §5 A10, TA-07b); eskalasi bila > CFG-ST08 (**Perlu konfirmasi** nilai) |
| Saldo awal stok | Stock Reconciliation Opening | D 1150 · K 3900 | 3900 wajib nol setelah cut-over |
| Repost | Transaksi mundur tanggal → antrean repost per kunci valuasi | Jurnal penyesuaian selisih | `stock.backdate` bila > CFG-ST07 |
| Pesan ulang (P1) | Job harian → MR Draft → alur D.2 | — | Tanpa MR ganda |

### D.4 Keuangan — Record to Report

```mermaid
flowchart LR
    V["Voucher Draft"] --> S["Submitted"] --> A["Approved<br/>(aturan FD-09)"] --> P["Posted<br/>GL_ENTRY"]
    P -. koreksi .-> R["Reversal"]
    OPS["Dokumen operasional<br/>via FD-17"] -- "tanpa approval<br/>kecuali PE" --> P
    P --> C["Checklist & Tutup Periode"] --> L["Laporan"]
```

| Langkah | Kontrol utama | Rujukan |
|---|---|---|
| Draft → Submitted → Approved | Self-approval dilarang bila SOD-01 aktif; satu user satu step (SOD-02) | FD-08, FD-09 |
| Approved → Posted | Nomor voucher diambil dalam transaksi posting; seimbang per project; periode OPEN | FD-10, VN-002, DR-021 |
| Posted → Reversal | Tidak ada UPDATE/DELETE GL | FD-11, MC-06 |
| Tutup periode | Checklist blocking lolos; reopen dengan alasan | FD-14 |

### D.5 Kas & Bank

| Langkah | Kontrol utama | Rujukan |
|---|---|---|
| Impor rekening koran → pencocokan ke PE/voucher | Hanya `GROUP_TREASURY`; baris di luar scope project disamarkan | FD-26, FR-044 |
| Jurnal dari baris rekening koran | Pembuat ≠ pemosting bila SOD-08 aktif | FD-26 |
| Rekonsiliasi → tanda tangan | Tidak ada baris UNMATCHED; penyiap ≠ penanda tangan (SOD-09) | FD-27, DR-025 |

---

## E. Matriks hak akses (role × permission)

### E.1 Model hak akses dibandingkan acuan

| Aspek | Proyek ini (baseline) | Odoo | ERPNext | Accurate |
|---|---|---|---|---|
| Satuan hak | **Permission per aksi** `objek.aksi` (mis. `purchase_order.approve`) yang dikelompokkan ke role | Group per app (User own docs / All docs / Administrator) + access rights per model | Role × DocType × hak (Read, Write, Create, Submit, Cancel, Amend, Report, Export, Print) | Per menu: Lihat, Tambah, Ubah, Hapus, Cetak, Persetujuan |
| Batas data (record-level) | Scope pada penugasan role: TENANT, COMPANY, ORG_UNIT (baca laporan); gudang per user P1 | Record rules, multi-company | User Permission (Company, Warehouse, dll.) | Pembatasan cabang dan gudang per pengguna |
| Pemisahan tugas | SOD-01–09, OPS-SOD-01–08, diblokir server (ACC-VAL-013) | Sebagian lewat approval | Workflow + "Allow self approval" | Persetujuan per dokumen |
| Audit | AUDIT_EVENT untuk semua aksi sensitif | Chatter/log | Version log | Log aktivitas |

**Mengapa permission per aksi:** lebih rinci daripada Accurate (Lihat/Tambah/Ubah) dan ERPNext (per DocType), sehingga SoD seperti "pembuat PO ≠ penyetuju PO" dapat ditegakkan tanpa membuat DocType terpisah.

### E.2 Katalog role (ringkas)

| Kelompok | Role | Scope | Sumber |
|---|---|---|---|
| Administrasi | `TENANT_ADMIN`, `PLATFORM_SUPPORT` (sesi) | Tenant / sesi | FSD §3.1 |
| Keuangan | `FIN_ADMIN`, `ACCOUNTANT`, `FINANCE_OFFICER` (usulan), `APPROVER`, `CONTROLLER`, `AUDITOR` | Company (FIN_ADMIN untuk fungsi organisasi: scope Organisasi) | FSD §3.1 |
| Grup / berjenjang | `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `BU_APPROVER` (DBO, 30 Des 2026, DOC-25 K77; kode **Usulan**) | ORG_UNIT; `BU_APPROVER` hanya BU atau project | FSD §3.1 |
| Operasional transaksi | `SALES_USER`, `SALES_MANAGER` (nama tampilan: Supervisor Lokasi (Sales Manager)), `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER`, `STOCK_USER`, `STOCK_MANAGER` | Company | DOC-18 §3.1 |
| Penjualan unit (nama role **Usulan**, 28 Des 2026) | `SALES_ADMIN` (Admin Properti). Peran lain memakai role yang ada: `SALES_USER`, `SALES_MANAGER` (Supervisor Lokasi), Finance proyek (`FINANCE_OFFICER` + `PROJECT_FINANCE`), DBO (`BU_APPROVER`) | Company, dibatasi project | FSD §3.1, DOC-25 K53 |
| Persetujuan grup | `GROUP_DIRECTOR` (Dirut Grup; SPK ≥ CFG-PU07; tidak lagi menyetujui PO), `SPK_APPROVER` (Manager Finance, Bu Meta; nama role usulan) | Grup (tenant) | DOC-18 §3.1 |
| Proyek (usulan 15 Des 2026) | `PROJECT_MANAGER`, `QC`, `LOGISTICS_ADMIN` | Company | DOC-18 §3.1 |
| Departemen (usulan nama role, 17 Des 2026) | `DEPT_SUPERVISOR`, `DEPT_MANAGER` | Company, dibatasi Cost Center departemen | DOC-18 §3.1, DOC-25 K7 |
| Pengelola master | `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER` | Grup (tenant) | DOC-19 §8 |
| Sistem | `INTEGRATION_SERVICE` | Company | FSD §3.1 |

### E.3 Matriks role × menu (tingkat akses, gaya Accurate)

Versi interaktif yang **dihitung langsung** dari FSD §3.3 dan §4.1: [Mockup-Menu.html](../mockup/Mockup-Menu.html) (FILE-08, tombol *Access matrix*). Bila tabel di bawah berbeda, FILE-08/FSD yang berlaku (F-12).

Notasi: **K** = kelola/konfigurasi, **B** = buat/ubah draft, **S** = submit/posting, **A** = setujui, **L** = lihat, **V** = verifikasi. Kosong = menu tidak tampil. Sejak 16 Des 2026 Manager Accounting (`ACCOUNTING_MANAGER`) menyetujui Stock Reconciliation dan SPV lalu DBO menyetujui Direct Purchase jenis biaya (DOC-25 K4); kolom `ACCOUNTING_MGR`, `PURCH_SPV` (SPV Procurement), dan `PROJECT_MGR` ditambahkan pada v0.8.5 (DOC-25 §8). Penyetuju departemen belum punya kolom: `DEPT_SUPERVISOR` (SPV) dan `DEPT_MANAGER` (Manager, untuk HO) menyetujui Purchase Request HO dan Direct Purchase jenis biaya (17 Des 2026, DOC-25 K7); DBO memakai role penyetuju DBO per BU/project (D-ORG-19). Diturunkan dari matriks permission E.4; bila berbeda, E.4 yang berlaku.

| Menu / screen (official name) | TENANT_ADMIN | FIN_ADMIN | ACCOUNTANT | FINANCE_OFFICER | APPROVER | BU_APPROVER (DBO) | CONTROLLER | AUDITOR | GROUP_TREASURY | BU_HEAD / PROJECT_FIN | SALES_USER | SALES_MGR | PURCH_USER | PURCH_MGR | STOCK_USER | STOCK_MGR | ACCOUNTING_MGR | PURCH_SPV | PROJECT_MGR | Pengelola master |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Group Dashboard (SCR-35) | | L | L | | L | L (node sendiri) | L | L | L, A (rekonsiliasi) | L (node sendiri) | | | | | | | | | | |
| Approval Inbox (SCR-13) | | | | | A | A | A (tingkat 2, opname > CFG-ST08) | | | | | A (harga/kredit) | | A (PO ≥ CFG-PU10, SPK; mengetahui belanja barang) | | V (opname) | A (opname) | A (PO) | A (MR/PR SPK) | |
| Quotation / Sales Order (SCR-46, SCR-47) | | | | | L | L, A (harga, kredit) | L | L | | | B, S | B, S, A | | | | | | | | |
| Delivery Note (SCR-48) | | | | | | L | L | L | | | | S (retur) | | | S | S | | | | |
| Material Request (SCR-49) | | | | | | L, B | L | L | | | B | B | B | B | B | B | | B | A | |
| Purchase Order (SCR-50) | | | | | | L | L | L | | | | | B, S | B, S, A | | | | B, S, A | | |
| Purchase Receipt (SCR-51) | | | | | | L | L | L | | | | | S | | S | S | | S | | |
| Direct Purchase (SCR-52) | | | | | | L, B, A (biaya) | L | L | | | B | | B | A (barang) | B | B | | B | | |
| Project Budget (SCR-74); juga L untuk Direktur Utama | | | L | B, S | L | L, A | L | L | | L (Finance proyek) | | | L | L | | | | L | L | |
| Stock Entry (SCR-53) | | | | | | L | L | L | | | | | | | B, S | B, S, A (antar-PT, backdate) | | | | |
| Stock Reconciliation (SCR-54) | | | | | L | L | L, A (eskalasi > CFG-ST08) | L | | | | | | | B | B, V | A | | | |
| Stock Reports & Valuation (SCR-55) | | L | L | | | | L | L | | | | | | | | K (repost) | | | | |
| Voucher (SCR-11, SCR-12) | | L | B, S | L | A, S | L | L | L | B (rekening koran), S* | L | | | | | | | | | | |
| Sales Invoice (SCR-37) | | L | B, S | L | L | | L | L | | | | | | | | | | | | |
| Purchase Invoice (SCR-38) | | L | B, A (verifikasi) | L | L | | L | L | | | | | B | | | | | B | | |
| Payment Entry (SCR-39) | | L | A (verifikasi) | B, S | A | | L | L | | | | | | | | | | | | |
| Disbursement Voucher (SCR-66) | | L | V | B, S | A | L | A (tingkat 2) | L | | | | | B, S | A (mengetahui) | | | | | | |
| Opening Balance Import (SCR-14) | | B | | | | | A | L | | | | | | | | | | | | |
| Period Closing (SCR-15) | | | | | | | K | L | | | | | | | | | | | | |
| Bank Account (SCR-30) | | K | L | | | | | L | L | | | | | | | | | | | |
| Bank Statement & Matching / Bank Reconciliation (SCR-31, SCR-32) | | | | | | | | | B, S, A (tanda tangan) | | | | | | | | | | | |
| Financial & Hierarchical Reports (SCR-16–19, SCR-33) | | L | L | L | L | L (node sendiri) | L | L | L | L (node sendiri) | | | | | | | | | | |
| Operational Reports | | L | L | | L | L (node sendiri) | L | L | | L (node sendiri) | L | L | L | L | L | L | L | L | L | L |
| My Exports (SCR-20) | | L | L | | L | L | L | L | L | L | | | | | | | | | | |
| Integration Monitor / Integration Reconciliation (SCR-21, SCR-22) | | L, K (retry) | L | | | | L, K (rekonsiliasi) | L | | | | | | | | | | | | |
| Item, Item Group & UOM (SCR-40, SCR-41) | | K (akun default) | L | | | L | | L | | | L | L | L | L | L | L | | | | K (`ITEM_MANAGER`) |
| Customer, Price List selling (SCR-42, SCR-44) | | K (Party Account) | L | | | L | | L | | | L, B (draft) | L | | | | | | | | K (`SALES_MASTER_MANAGER`) |
| Supplier, Price List buying (SCR-43, SCR-44) | | K (Party Account) | L | | | L | | L | | | | | L, B (draft) | L | | | | L | | K (`PURCHASE_MASTER_MANAGER`) |
| Warehouse (SCR-45) | | | | | | L | | L | | | L | | L | | L | K | | L | | |
| Settings: Company & Organization (SCR-01–03, SCR-27–29, SCR-34) | | K | | | | | A (parameter grup SCR-29 dan kebijakan PT SCR-02) | L | | | | | | | | | | | | |
| Settings: Accounting (SCR-04–08, SCR-10, SCR-26, SCR-58, SCR-59) | | K | | | | | K (checklist), A (alur persetujuan) | L | | | | | | | | | | | | |
| Expense Type (SCR-67) | | K | L | L | | | A (perubahan yang dijaga) | L | | | | | | | | | | | | |
| Operations Settings (SCR-56) | | K | | | | L, K (properti, §E.3.1) | A | L | | | | | | L (pembelian, stok) | | | | | | |
| Users & Roles (SCR-23) | K | | | | | | | | | | | | | | | | | | | |
| Support Access (SCR-24) | K | | | | | | | | | | | | | | | | | | | |
| Audit Trail (SCR-25) | L | | | | | | L | L | L | | | | | | | | | | | |

\* `voucher.post` untuk GROUP_TREASURY hanya bila CFG-P01 = `PREPARE_POST` (FSD §3.3).

**Catatan:** kolom L untuk AUDITOR, CONTROLLER, ACCOUNTANT, APPROVER, BU_APPROVER, dan FIN_ADMIN di dokumen operasional memakai `ops_document.view` (E.5); kolom L master data memakai `master_data.view`.

**E.3.1 Penjualan unit properti** (28 Des 2026, DOC-25 K53). Notasi sama dengan tabel di atas. Hak setiap orang terbatas pada project yang dipegangnya.

| Menu / screen (official name) | SALES_USER | SALES_ADMIN | Supervisor Lokasi | Finance proyek | DBO (`BU_APPROVER`) | ACCOUNTANT, APPROVER, CONTROLLER, AUDITOR | BU_HEAD |
|---|---|---|---|---|---|---|---|
| Unit Stock (SCR-68) | L, S (keep, booking) | L, S (keep, booking, ajukan ubah harga) | L, S (perpanjang) | L | L, S (perpanjang) | L | |
| Project Sales Approval (SCR-69) | | B, S | L | B (harga terendah, HPP anggaran, titik impas) | A | L | |
| Unit Sale (SCR-70) | L, B (miliknya; ajukan diskon) | B, S | L, S (perpanjang) | V (PPJB, bukti pajak ganti nama) | L, S (perpanjang), A (diskon, addendum) | L | |
| Payment Proof Review (SCR-71) | | | | V | | | |
| Unit Cancellation (SCR-72) | | B, S | A (sebelum PPJB) | B (potongan, pengembalian) | A (setelah PPJB) | L | |
| Property Reports (SCR-73) | | | | L | L | L | L (node sendiri) |
| Operations Settings (SCR-56), pengaturan properti | | | | | L, K (empat pengaturan, project-nya) | L (AUDITOR), A (CONTROLLER) | |

**Data pembeli:** Sales melihat pembeli pada penjualannya sendiri. Admin, Supervisor Lokasi, Finance proyek, dan DBO melihat semua pembeli di project-nya. NIK dan berkas PPJB hanya untuk Admin dan Finance proyek, dan setiap pembukaan dicatat (FSD R-45.1–R-45.3).

### E.4 Matriks role × permission (rinci)

`Y` = diberikan default (FSD §3.3 v0.7 dan DOC-18 §3.3 v0.3). `group_param.manage`, `bank_account.manage`, dan `bank.internal_transfer` dipegang departemen Finance; Workbook CFG-J sudah disamakan (F-09 ditutup 17 Des 2026).

**E.4.1 Administrasi, pengaturan, dan keuangan** (salinan FSD §3.3, disusun ulang per menu)

| Menu | Permission | TENANT_ADMIN | FIN_ADMIN | ACCOUNTANT | FINANCE_OFFICER | APPROVER | CONTROLLER | AUDITOR | INTEGRATION_SERVICE | GROUP_TREASURY | BU_HEAD | PROJECT_FINANCE | BU_APPROVER |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Administrasi | user.manage | Y | | | | | | | | | | | |
| | support.approve | Y | | | | | | | | | | | |
| | audit.view | Y | | | | | Y | Y | | Y | | | |
| Pengaturan | setup.manage, setup.change_precision | | Y | | | | | | | | | | |
| | company.manage | | Y | | | | | | | | | | |
| | master.manage (COA, Cost Center) | | Y | | | | | | | | | | |
| | dimension.manage, numbering.manage, workflow.manage | | Y | | | | | | | | | | |
| | workflow.approve | | | | | | Y | | | | | | |
| | workflow.view | | Y | | | | Y | Y | | | | | |
| | checklist.manage | | Y | | | | Y | | | | | | |
| | org.manage, pt_assignment.manage, pt.initiate, group_param.manage | | Y | | | | | | | | | | |
| | ops_settings.manage | | Y | | | | | | | | | | |
| | ops_settings.approve | | | | | | Y | | | | | | |
| | ops_settings.view | | | | | | | Y | | | | | |
| Keuangan | voucher.view | | Y | Y | Y | Y | Y | Y | | Y | Y | Y | Y |
| | voucher.create | | | Y | | | | | | Y (rekening koran) | | | |
| | voucher.submit | | | Y | | | | | | | | | |
| | voucher.cancel_any | | Y | | | | | | | | | | |
| | voucher.approve | | | | | Y | Y (tingkat 2) | | | | | | |
| | voucher.post | | | Y | | Y | | | | Y (CFG-P01) | | | |
| | voucher.reverse | | | Y | | | | | | | | | |
| | opening_balance.import | | Y | | | | | | | | | | |
| | opening_balance.approve | | | | | | Y | | | | | | |
| | period.close, period.reopen | | | | | | Y | | | | | | |
| | sales_invoice.submit | | | Y | | | | | | | | | |
| | purchase_invoice.verify | | | Y | | | | | | | | | |
| | payment_entry.create / submit (APPROVER menyetujui lewat voucher.approve; ditetapkan 12 Des 2026, OQ-FIN-08) | | | | Y | | | | | | | | |
| | payment_entry.verify (semua pengeluaran; ditetapkan 12 Des 2026, OQ-FIN-08) | | | Y | | | | | | | | | |
| Kas & Bank | bank_account.manage | | Y | | | | | | | | | | |
| | bank.statement.import, bank.reconcile, bank.reconciliation.sign | | | | | | | | | Y | | | |
| | bank.internal_transfer | | | Y | | | | | | | | | |
| Laporan | report.view, report.export | | Y | Y | Y | Y | Y | Y | | Y | Y | Y | Y |
| Integrasi | integration.submit | | | | | | | | Y | | | | |
| | integration.monitor | | Y | Y | | | Y | Y | Y | | | | |
| | integration.retry | | Y | | | | | | | | | | |
| | integration.reconcile | | | | | | Y | | | | | | |

**E.4.2 Operasional** (salinan DOC-18 §3.3, ditambah kolom yang tersirat di catatannya)

| Menu | Permission | SALES_USER | SALES_MGR | PURCH_USER | PURCH_SPV | PURCH_MGR | GROUP_DIR | STOCK_USER | STOCK_MGR | ACCOUNTANT | APPROVER | BU_APPROVER | ACCOUNTING_MGR | FIN_ADMIN |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Penjualan | quotation.manage | Y | Y | |  | |  | | | | | | | |
| | sales_order.create / submit | Y | Y | |  | |  | | | | | | | |
| | sales_order.close | | Y | |  | |  | | | | | | | |
| | price.override | | Y | |  | |  | | | | | Y | | |
| | credit_limit.override | | | |  | |  | | | | | Y | | |
| | delivery_note.submit | | | |  | |  | Y | Y | | | | | |
| | sales_return.submit | | Y | |  | |  | | Y | | | | | |
| Pembelian | material_request.create | Y | Y | Y | Y | Y |  | Y | Y | | | Y | | |
| | material_request.approve (PROJECT_MANAGER, kolom DOC-18 §3.4; departemen HO: DEPT_SUPERVISOR lalu DEPT_MANAGER) | | | |  | |  | | | | | | | |
| | supplier_quotation.manage | | | Y | Y | Y |  | | | | | | | |
| | purchase_order.create | | | Y | Y | Y |  | | | | | | | |
| | purchase_order.approve | | | | Y | Y |  | | | | | | | |
| | purchase_receipt.submit | | | Y | Y | |  | Y | Y | | | | | |
| | purchase_invoice.create | | | Y | Y | |  | | | Y | | | | |
| | direct_purchase.create | Y | | Y | Y | |  | Y | Y | | | Y | | |
| | direct_purchase.approve (jenis biaya: juga DEPT_SUPERVISOR dan DEPT_MANAGER, DOC-18 §3.4) | | | |  | Y |  | | | | | Y (jenis biaya) | | |
| | Permission procurement baru (SPK, Voucher Pengeluaran, Material On-Site) | lihat DOC-18 §3.4 | | | | | | | | | | | | |
| | purchase_invoice.allocate_unit (`LOGISTICS_ADMIN`) | lihat DOC-18 §3.4 | | | | | | | | | | | | |
| Persediaan | stock_entry.create / submit | | | |  | |  | Y | Y | | | | | |
| | stock_entry.allocate_unit (`LOGISTICS_ADMIN`) | lihat DOC-18 §3.4 | | | | | | | | | | | | |
| Pembelian | budget.view, budget.manage (`FINANCE_OFFICER`), budget.approve (`BU_APPROVER`, DBO), usulan | lihat DOC-18 §3.2 | | | | | | | | | | | | |
| | stock_transfer.intercompany | | | |  | |  | | Y | | | | | |
| | stock_reconciliation.create | | | |  | |  | Y | Y | | | | | |
| | stock_reconciliation.verify | | | | | | | | Y | | | | | |
| | stock_reconciliation.approve (tingkat tambahan: `CONTROLLER`) | | | |  | |  | | | | | | Y | |
| | stock.backdate, stock.repost | | | |  | |  | | Y | | | | | |
| Pengaturan | ops_settings.manage | | | |  | |  | | | | | | | Y |
| | ops_settings.view | | | |  | Y |  | | | | | | | |

**E.4.3 Penjualan unit properti:** 18 kode (**Usulan**, DOC-25 K53), ditambah `property_settings.view` dan `property_settings.manage` (**Usulan**, DOC-25 K76). Daftar dan matriksnya di FSD §3.2 dan §3.3.

### E.5 Kode permission master data dan baca dokumen (ditetapkan 8 Des 2026, menutup celah G-1)

Sebelumnya hak master data diberikan **per role** tanpa kode permission, sehingga role kustom tidak bisa diberi hak master dan server harus mengecek nama role. Kode berikut mengikuti pola `objek.aksi`; **kode lama tidak diubah** (`master.manage` tetap berarti COA dan Cost Center). Sumber resmi: FSD §3.2 (definisi) dan §3.3 (matriks), DOC-19 §8.

| Permission | Cakupan | Sensitif | ITEM_MGR | SALES_MASTER_MGR | PURCH_MASTER_MGR | STOCK_MGR | FIN_ADMIN | SALES_USER | PURCH_USER | STOCK_USER | ACCOUNTANT, APPROVER, BU_APPROVER, CONTROLLER, AUDITOR |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `master_data.view` | Baca semua master operasional | Tidak | Y | Y | Y | Y | Y | Y | Y | Y | Y |
| `item.manage` | Item, Item Group, Brand, UOM, Item Price, Batch | Tidak | Y | | | | | | | | |
| `customer.manage` | Customer, Customer Group, Territory, Sales Person; setujui draft pelanggan | Tidak | | Y | | | | | | | |
| `customer.draft` | Buat pelanggan baru sebagai draft (bila CFG mengizinkan) | Tidak | | | | | | Y | | | |
| `sales_price.manage` | Price List jual, Pricing Rule | Ya | | Y | | | | | | | |
| `supplier.manage` | Supplier, Supplier Group, Item Supplier; setujui draft pemasok | Tidak | | | Y | | | | | | |
| `supplier.draft` | Buat pemasok baru sebagai draft | Tidak | | | | | | | Y | | |
| `purchase_price.manage` | Price List beli | Ya | | | Y | | | | | | |
| `warehouse.manage` | Warehouse, Warehouse Type, Stock Entry Type, Item Reorder | Tidak | | | | Y | | | | | |
| `finance_default.manage` | Item Default (akun), Party Account, Mode of Payment, template pajak, Payment Terms; pengajuan tarif pajak (DOC-25 K75) | Ya | | | | | Y | | | | |
| `expense_type.manage` | Jenis biaya; perubahan akun, bukti, dan syaratnya disetujui `ops_settings.approve` (DOC-25 K96) | Ya | | | | | Y | | | | |
| `ops_document.view` | Baca semua dokumen operasional (SO, DN, MR, PO, PR, Stock Entry, opname) dalam scope | Tidak | | | | | Y | | | | Y |

Sudah diterapkan ke FSD §3.2/§3.3, DOC-18 §3.3, DOC-19 §8, dan Workbook CFG-J. Katalog `PERMISSION` (ERD SA-0; katalog global yang disalin ke setiap database tenant, MT-09) adalah data, bukan struktur, sehingga ERD tidak berubah; seed katalog wajib memuat 11 kode baru dan disebarkan lewat runner sinkronisasi katalog.

### E.6 Aturan pemisahan tugas (ringkasan)

| ID | Aturan | Modul |
|---|---|---|
| SOD-01 / SOD-02 | Pembuat voucher ≠ penyetuju; satu user satu step approval. Pengecualian DBO: pengajuan DBO otomatis disetujui pada langkah DBO | Keuangan, termasuk Payment Entry |
| SOD-03 | Pengaju impor saldo awal ≠ penyetuju | Keuangan |
| SOD-04 | `TENANT_ADMIN` tidak otomatis memegang permission keuangan | Administrasi |
| SOD-05 | Service account tidak boleh memegang approve, close/reopen, atau `*.manage` | Semua |
| SOD-06 | Sesi dukungan tidak boleh approve, post, reverse, close, reopen | Semua |
| SOD-07 | `voucher.create` + `voucher.approve` pada satu user hanya bila SOD-01 aktif, dengan peringatan | Keuangan |
| SOD-08 / SOD-09 | Pembuat jurnal rekening koran ≠ pemosting; penyiap rekonsiliasi ≠ penanda tangan | Kas & Bank |
| SOD-10 | Pembuat Payment Entry ≠ pemverifikasi Payment Entry (R-33.7) | Keuangan |
| SOD-11 – SOD-14 | Pengisi harga terendah atau HPP anggaran ≠ penyetuju proyek; pengaju perubahan harga, pembatalan, dan addendum ≠ penyetujunya; pengunggah bukti bayar ≠ penerimanya (SOD-14 **Usulan**) | Penjualan unit properti |
| OPS-SOD-01–08 | Pengaju ≠ penyetuju untuk MR, PO, PI, belanja langsung, opname, harga/kredit SO, PR atas PO | Operasional |

**Kombinasi role yang perlu diwaspadai** (peringatan saat penugasan, ditetapkan 8 Des 2026 di Workbook CFG-J04): `PURCHASE_MANAGER` + `STOCK_MANAGER` (dapat memesan sekaligus menerima dan memverifikasi opname), `ACCOUNTANT` + `APPROVER` (hanya bila SOD-01 aktif), `SALES_MANAGER` + `ACCOUNTANT` (dapat memberi harga khusus dan menerbitkan faktur), `FIN_ADMIN` + `ACCOUNTANT` (mengubah akun default sekaligus memposting); usulan 12 Des 2026: `FINANCE_OFFICER` + `ACCOUNTANT` (membayar sekaligus mencatat) dan `FINANCE_OFFICER` + `APPROVER` (hanya bila SOD-01 aktif); usulan 30 Des 2026 (DOC-25 K77): `BU_APPROVER` + `APPROVER` (menyetujui biaya lalu mengotorisasi pembayarannya) dan `BU_APPROVER` + `PROJECT_FINANCE` (mengisi harga terendah lalu menyetujui proyeknya, ditahan SOD-11). `FINANCE_OFFICER` juga memegang `ops_document.view` dan `master_data.view` (E.5).

### E.7 Scope data (record-level)

| Scope | Berlaku untuk | Efek | Padanan acuan |
|---|---|---|---|
| TENANT | `TENANT_ADMIN`, pengelola master | Seluruh tenant; master Grup berlaku untuk semua PT | ERPNext role tanpa User Permission |
| COMPANY | Semua role transaksi | Hak transaksi hanya di PT yang ditugaskan; satu user boleh banyak PT | Odoo allowed companies; ERPNext User Permission Company; Accurate cabang |
| ORG_UNIT | `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, FIN_ADMIN (fungsi organisasi) | Baca laporan node dan turunannya; transaksi tidak (kecuali rekonsiliasi bank Treasury, dan harga terendah unit properti oleh Finance proyek, DOC-25 K36) | Tidak ada padanan langsung |
| Gudang per user (P1) | `STOCK_USER` | Transaksi stok hanya di gudang tertentu | ERPNext User Permission Warehouse; Accurate gudang per pengguna. **Belum ada entitasnya di ERD** (G-2) |
| "Grup" di DOC-18/DOC-19 | Pengelola master | **Perlu konfirmasi** pemetaan ke `scope_type` TENANT (G-3) | — |

---

## F. Temuan, asumsi, dan pertanyaan terbuka

| ID | Temuan | Dampak | Tindak lanjut | Status |
|---|---|---|---|---|
| F-01 | Hak master data tanpa kode permission (G-1) | Role kustom tidak dapat diberi hak master; pengecekan hard-code nama role | E.5 diterapkan ke FSD §3.2–§3.3, DOC-18 §3.3, DOC-19 §8, Workbook CFG-J | **Selesai** 8 Des 2026 |
| F-02 | Belum ada permission baca dokumen operasional; AUDITOR/CONTROLLER "membaca semua dokumen" hanya berupa catatan | Tidak dapat diuji dan tidak dapat diberikan ke role kustom | `ops_document.view` | **Selesai** 8 Des 2026 |
| F-03 | Akun pendapatan Sales Invoice di FSD FD-33 masih "4110 atau 4120", padahal 4130 untuk barang sudah ditetapkan (DOC-16 §4.2, DOC-19, DOC-18 §8). Koreksi v0.2: COA CMP-A1 di Workbook §5.5 adalah dataset UAT yang **sengaja** berbeda (catatan Workbook v0.5), jadi bukan inkonsistensi | Developer yang membaca FSD dapat memakai akun salah | FD-33 diperbarui: 4130 barang, 4110 jasa, 4120 kontrak | **Selesai** 8 Des 2026 |
| F-04 | `payment_entry.create / submit` digabung dan diberikan ke ACCOUNTANT dan APPROVER | Pemisahan pembuat dan penyetuju bergantung pada pengaturan self-approval saja | ACCOUNTANT `create`/`submit` (mengajukan); APPROVER menyetujui lewat `voucher.approve` (FD-09). Koreksi atas usulan v0.1 yang menulis "APPROVER submit": di modul ini `submit` = mengajukan, jadi penyetuju tidak perlu permission tersebut | **Selesai** 8 Des 2026; pelaku diubah ke `FINANCE_OFFICER` (ditetapkan 12 Des 2026, OQ-FIN-08) |
| F-05 | Persetujuan dokumen operasional tersebar di layar dokumen; Approval Inbox hanya untuk voucher | Penyetuju harus membuka banyak menu | SCR-13 menjadi kotak persetujuan terpadu (FSD FD-09) | **Selesai** 8 Des 2026 |
| F-06 | Menu FSD §4.1 tersebar (dua "Pengaturan Awal", dua "Laporan", master operasional bercampur dengan master akuntansi) | Navigasi membingungkan | Pohon menu A.2 diterapkan ke FSD §4.1, SOP §1.3, dan 22 jalur menu di setup guide Workbook | **Selesai** 8 Des 2026 |
| F-07 | Pengaturan akun default berada di dalam layar master SCR-40/42/43 | FIN_ADMIN harus membuka layar milik role lain; pengelola master berpotensi mengubah akun GL | Layar baru SCR-58 di Pengaturan, R-34.15 (tab di layar master menjadi read-only) | **Selesai** 8 Des 2026 |
| F-08 | Format cetak dokumen dan email belum punya FR | Fitur dasar di Odoo/ERPNext/Accurate belum terspesifikasi | Pertanyaan untuk Product Owner | **Terbuka** |
| F-09 | Pemegang `group_param.manage`, `bank_account.manage`, `bank.internal_transfer` berbeda: FSD §3.3 memberikan ke FIN_ADMIN/ACCOUNTANT, Workbook CFG-J ke GROUP_TREASURY (berlabel "Ditetapkan 7 Des 2026") | Matriks hak akses tidak dapat diimplementasikan secara pasti | Departemen Finance; default mengikuti FSD §3.3 dan E.4, Workbook disamakan (FSD GAP-12, DOC-25 K8) | **Selesai** (17 Des 2026) |
| F-10 | Laporan operasional penjualan, pembelian, dan persetujuan (RPT-OPS-04–10, 12, 13, 18) belum punya kode layar | Sales Reports dan Purchasing Reports belum dapat didesain | Tetapkan layar laporan (FSD GAP-11) | **Terbuka** |
| F-11 | Nama layar yang sama ditulis berbeda di FSD, SOP, Workbook, dan DOC-22 (campuran Indonesia/Inggris, satu layar berbeda label per menu, keterangan ditempel di nama) | Pembaca, UI, dan QA mengira layar berbeda | FSD §4.0 Katalog layar dengan nama resmi bahasa Inggris dan label `id-ID`; tabel menu FSD, SOP, DOC-22, dan jalur menu Workbook/SOP diselaraskan; aturan R-42.12 | **Selesai** 8 Des 2026. Penyebutan layar di teks bebas dokumen lain belum diseragamkan (lihat riwayat) |
| F-12 | Tabel E.3 ditulis manual dan berbeda dari hasil hitung FSD §3.3: ACCOUNTANT, APPROVER, dan FIN_ADMIN memegang `ops_document.view` sehingga dapat **melihat** dokumen operasional (Quotation, SO, DN, MR, PO, PR, Stock Entry, opname), tetapi selnya kosong di E.3 | Pembaca dapat salah memahami hak baca | Jadikan FILE-08 acuan; ganti E.3 dengan tabel yang dibangkitkan dari FSD, atau perbarui sel secara manual | **Terbuka** |

**Penanda celah G-n** (lokal di dokumen ini; berbeda dari G-01–G-18 di DOC-15):

| Penanda | Celah | Status |
|---|---|---|
| G-1 | Hak master data belum punya kode permission | Ditutup oleh F-01 dan §E.5 (8 Des 2026) |
| G-2 | Pembatasan transaksi stok per gudang per user (P1, OQ-OPS-14) belum punya entitas di ERD; `USER_ROLE_ASSIGNMENT.scope_type` hanya TENANT, COMPANY, ORG_UNIT (§E.7) | Terbuka |
| G-3 | Pengelola master "Grup" di DOC-18/DOC-19 belum dipastikan memakai `scope_type` TENANT (§E.7). Workbook CFG-J08 sudah menulis role master dengan scope TENANT | **Perlu konfirmasi** |

**Asumsi:** AS-22-01 (diganti 8 Des 2026) nama resmi menu dan layar bahasa Inggris, antarmuka multi-bahasa `en-US`/`id-ID` (FSD FD-42, §4.0); AS-22-02 urutan menu A.2 mengikuti frekuensi pemakaian (transaksi di atas, pengaturan di bawah); AS-22-03 pintasan faktur di menu Sales/Purchasing hanya tampil bila pengguna memegang permission terkait.

---

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 8 Desember 2026 | Versi awal: struktur menu usulan, fitur per menu, kaitan antar modul, alur integrasi dalam modul, matriks role × menu dan role × permission, usulan permission master data, temuan F-01–F-08. |
| 0.2 | 8 Desember 2026 | Seluruh usulan v0.1 ditetapkan dan diterapkan ke FSD v0.7, DOC-18 v0.3, DOC-19 v0.3, Workbook v0.6, SOP v0.6. F-03 dan F-04 dikoreksi; F-09 dan F-10 baru. Arsip: `archive/2026-12-08_sebelum-penerapan-doc22/`. |
| 0.3 | 8 Desember 2026 | Nama resmi menu dan layar bahasa Inggris: pohon menu A.2 dibangun ulang dari FSD §4.1 dengan label Indonesia, judul bagian B, kolom nama di tabel B dan E.3 memakai nama resmi + kode SCR; AS-22-01 diganti; F-11. |
| 0.3.1 | 8 Desember 2026 | Tautan ke mockup interaktif FILE-08 di E.3; F-12 (E.3 berbeda dari hasil hitung FSD §3.3); penyebutan menu di teks diseragamkan. |
| 0.3.2 | 9 Desember 2026 | F-04 dan matriks E: penanda **Perlu konfirmasi** OQ-FIN-08 (pelaku Payment Entry, DOC-23). |
| 0.3.3 | 10 Desember 2026 | Keterangan penanda celah G-1–G-3 di §F (lokal di dokumen ini; berbeda dari G-01–G-18 DOC-15). Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. |
| 0.4 | 11 Desember 2026 | §B.3 Purchase Order (SCR-50): penyetuju PO tingkat dua Dirut Grup setelah DBO, mengikuti keputusan 10 Des 2026 (DOC-09 FD-36 R-36.4, DOC-10 CFG-PU07); nominal ambang CFG-PU07 masih **Perlu konfirmasi** (DOC-14 §3.29). |
| 0.5 | 11 Desember 2026 | §B.3 Purchase Order (SCR-50): persetujuan bertingkat SPV, Manager, Dirut Grup; §E role PURCHASE_SUPERVISOR (DOC-14 §3.31). |
| 0.6 | 11 Desember 2026 | Matriks integrasi: dokumen pendahulu wajib (OPS-VAL-025) dengan pengecualian dibayar lebih dulu tanpa DP (DOC-14 §3.32). |
| 0.6.1 | 11 Desember 2026 | §B.3 Purchase Order: CFG-PU07 = Rp 50.000.000 (DOC-14 §3.33). |
| 0.6.2 | 11 Desember 2026 | §E role Persetujuan grup dan matriks E.4.2 dengan kolom PURCH_SPV dan GROUP_DIR (DOC-14 §3.34). |
| 0.7 | 12 Desember 2026 | FINANCE_OFFICER di katalog role, matriks menu dan permission; F-04 diperbarui. |
| 0.7.1 | 12 Desember 2026 | payment_entry.verify di matriks menu dan permission. |
| 0.7.2 | 13 Desember 2026 | Tabel SoD: SOD-10 dan pengecualian DBO pada SOD-01. |
| 0.7.3 | 13 Desember 2026 | Matriks menu dan permission: Hak stock_reconciliation.approve untuk APPROVER (tingkat tambahan di atas CFG-ST08). |
| 0.8 | 15 Desember 2026 | Hasil meeting Procurement (DOC-26): §B.3 MR, PO, Direct Purchase, menu usulan SPK dan Voucher Pengeluaran; §E.2 role baru; §E.4.2 MR oleh PM, PO tanpa Dirut, belanja langsung diketahui Kepala Procurement. |
| 0.8.1 | 16 Desember 2026 | §D alur opname: verifikasi kepala gudang, persetujuan Manager Accounting (DOC-25 §5 A10). Matriks permission menyusul (DOC-25 TA-07). |
| 0.8.2 | 16 Desember 2026 | Direct Purchase sebagai kategori non-PO; batas hanya barang/material (DOC-25 §5 B6). |
| 0.8.3 | 16 Desember 2026 | Matriks permission: kolom ACCOUNTING_MGR dan stock_reconciliation.verify (DOC-25 TA-07b); Voucher Pengeluaran alokasi antar-PT (DOC-25 TA-08). |
| 0.8.4 | 16 Desember 2026 | Penyelarasan audit 16 Des 2026: tabel §B.3 Direct Purchase/SPK/Voucher Pengeluaran diperbaiki, matriks akses §C (opname, Direct Purchase), CFG-J04. |
| 0.8.5 | 16 Desember 2026 | §C matriks akses: kolom ACCOUNTING_MGR, PURCH_SPV, PROJECT_MGR; sel MR (PM), PO (SPV), opname (eskalasi APPROVER) dikoreksi (DOC-25 §8). |
| 0.8.6 | 16 Desember 2026 | Catatan §C: penyetuju jenis biaya SPV lalu DBO (DOC-25 K4). |
| 0.8.7 | 17 Desember 2026 | Matriks §E: `direct_purchase.approve` untuk APPROVER pada langkah DBO non-PO jenis biaya (DOC-25 K4). |
| 0.8.8 | 17 Desember 2026 | §D.2 Procure to Pay: MR disetujui PM, PO tanpa DP, uang muka SPK ke 1161 (DOC-14 §3.68). |
| 0.8.9 | 17 Desember 2026 | Belanja langsung per jenis; dokumen pendahulu; 3900 dan 2150/2155 lama hanya peringatan (DOC-14 §3.69). |
| 0.9 | 17 Desember 2026 | F-09 ditutup; role departemen; item checklist tutup buku hanya peringatan (DOC-14 §3.70). |
| 0.9.1 | 17 Desember 2026 | Dokumen pendahulu SI tanpa pengecualian penjualan (DOC-14 §3.71). |
| 0.9.2 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). Catatan katalog `PERMISSION` disalin ke setiap database tenant (MT-09). |
| 0.9.3 | 25 Desember 2026 | §A.2: catatan layar penjualan unit properti (DOC-25 K30; DOC-14 §3.82). |
| 0.9.4 | 26 Desember 2026 | §E.4.2 dan alur penjualan: Supervisor Lokasi dan DBO (DOC-25 K32; DOC-14 §3.84). |
| 0.9.5 | 26 Desember 2026 | §A.2, §B.2, §D.1: SCR-46–SCR-48 tidak tampil saat go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.9.6 | 26 Desember 2026 | §E: scope ORG_UNIT, harga terendah unit properti oleh Finance proyek (DOC-25 K36; DOC-14 §3.86). |
| 0.9.7 | 28 Desember 2026 | §E.4.2: permission `stock_entry.allocate_unit` (DOC-25 K44; DOC-14 §3.94). |
| 0.9.8 | 28 Desember 2026 | §E.4: permission RAB (DOC-25 K47; DOC-14 §3.97). |
| 0.9.9 | 28 Desember 2026 | Isi Approval Inbox: penjualan unit, RAB, dan saldo awal (DOC-25 K50; DOC-14 §3.100). |
| 0.10 | 28 Desember 2026 | Enam layar penjualan unit: §A.2, §B.2, role `SALES_ADMIN` §E.2, matriks §E.3.1, §E.4.3, §E.6 (DOC-25 K53; DOC-14 §3.103). |
| 0.10.1 | 28 Desember 2026 | §E.2 `GROUP_DIRECTOR`: harga unit di bawah HPP anggaran (DOC-25 K55; DOC-14 §3.105). |
| 0.10.2 | 29 Desember 2026 | SCR-69: isian HPP anggaran; §E.4.3 dan §E.6 (DOC-25 K56; DOC-14 §3.106). |
| 0.10.3 | 29 Desember 2026 | §D.3: jurnal pemakaian untuk proyek properti (DOC-25 K45; DOC-14 §3.107). |
| 0.10.4 | 29 Desember 2026 | §E: `voucher.approve` untuk `CONTROLLER`, persetujuan tingkat 2 (DOC-25 K67; DOC-14 §3.123). |
| 0.10.5 | 29 Desember 2026 | Project Budget (SCR-74) di menu Purchasing; `budget.view`; anggaran per project masuk lingkup (DOC-25 K72; DOC-14 §3.128). |
| 0.10.6 | 29 Desember 2026 | Approval Rule (SCR-09) diganti Workflow (SCR-59); `workflow.*`; penyetuju departemen (DOC-25 K73; DOC-14 §3.129). |
| 0.10.7 | 30 Desember 2026 | Operations Settings: `ops_settings.approve` untuk Finance Controller, dan pengaturan properti (DOC-25 K74; DOC-14 §3.130). |
| 0.10.8 | 30 Desember 2026 | SCR-58: pengajuan tarif pajak lewat `finance_default.manage`, disetujui `ops_settings.approve` (DOC-25 K75; DOC-14 §3.131). |
| 0.10.9 | 30 Desember 2026 | §A.1, §A.2: pintasan pengaturan di Sales, Purchasing, dan Inventory; §B.8, §E: akses pengaturan per pengelola (DOC-25 K76; DOC-14 §3.132). |
| 0.10.10 | 30 Desember 2026 | §E.2–§E.6: role DBO `BU_APPROVER` dengan kolom sendiri; opname di atas CFG-ST08 ke `CONTROLLER` (DOC-25 K77; DOC-14 §3.133). |
| 0.10.11 | 30 Desember 2026 | Period Closing (SCR-15): tutup tahun dan jurnal penutup, P1 (DOC-25 K78; DOC-14 §3.134). |
| 0.10.12 | 30 Desember 2026 | B.7: tab Arus Kas di SCR-18 dan SCR-33 (DOC-25 K79; DOC-14 §3.135). |
| 0.10.13 | 31 Desember 2026 | §E.2 `GROUP_DIRECTOR`: hak menyetujui harga di bawah HPP anggaran dihapus (DOC-25 K82; DOC-14 §3.138). |
| 0.10.14 | 31 Desember 2026 | Belanja langsung: barang di atas batas yang sudah dibayar dengan alasan wajib (DOC-25 K85; DOC-14 §3.142). |
| 0.10.15 | 31 Desember 2026 | SCR-56: DBO mengubah empat pengaturan properti; SCR-70: ganti nama dan pindah unit (DOC-25 K86; DOC-14 §3.143). |
| 0.10.16 | 31 Desember 2026 | SCR-23: pengganti sementara (DOC-25 K87; DOC-14 §3.144). |
| 0.10.17 | 31 Desember 2026 | SCR-70: tanda menunggak; SCR-72: batal karena menunggak (DOC-25 K88; DOC-14 §3.145). |
| 0.10.18 | 31 Desember 2026 | SCR-69: titik impas (DOC-25 K89; DOC-14 §3.146). |
| 0.10.19 | 31 Desember 2026 | SCR-68, SCR-70: perpanjang keep dan booking (DOC-25 K90; DOC-14 §3.147). |
| 0.10.20 | 31 Desember 2026 | SCR-43 (data menurut jenis pemasok, NIK tertutup), SCR-70 (batas 80%), SCR-72 (DOC-25 K91; DOC-14 §3.148). |
| 0.10.21 | 31 Desember 2026 | §E: Finance Controller menyetujui perubahan parameter grup dan kebijakan PT (DOC-25 K93; DOC-14 §3.150). |
| 0.10.22 | 31 Desember 2026 | Disbursement Voucher (SCR-66) dan Expense Type (SCR-67) masuk menu, daftar fitur, dan matriks (DOC-25 K96; DOC-14 §3.153). |
| 0.10.23 | 31 Desember 2026 | SCR-14: pembeli berjalan; SCR-57: tipe unit dan unit (DOC-25 K97; DOC-14 §3.154). |
