# Spesifikasi Kebutuhan Sistem

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk validasi stakeholder |
| Versi | 0.8.30 |
| Tanggal | 31 Desember 2026 |
| Bahasa | Indonesia |
| Referensi pola | Perilaku core accounting mengikuti **ERPNext/Odoo sebagai acuan standar industri**, bukan sebagai platform (D-ORG-10): Company, Chart of Accounts, Fiscal Year, Cost Center, Accounting Dimensions, General Ledger, period closing, rekonsiliasi bank; penomoran voucher mengacu ERPNext/Odoo. Aplikasi dibangun sebagai monolith custom (D-02). |
| Dokumen terkait | `Model-Data-Accounting_DOC-06.md` (model data logis), `Struktur-Organisasi_DOC-13.md` (struktur organisasi berjenjang, D-ORG-01–18), `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18, rincian FR modul operasional), `Katalog-Master-Data_DOC-19.md` (DOC-19, master data dan D-OPS-01–10), `Model-Data-Operasional_DOC-20.md` (DOC-20), `Kebutuhan-Bisnis_DOC-01.md` (BREQ-001–024), `Daftar-Versi-Dokumen_DOC-14.md` (daftar dokumen dan versi) |
| Cakupan dokumen | Judul tetap "Accounting", tetapi sejak v0.7 dokumen ini menjadi **FRD induk**: kebutuhan Accounting dirinci di sini, kebutuhan modul operasional (Sales, Purchase, Gudang/Stok, Inventory) diindeks di §6.8 dan dirinci di DOC-18. |

### Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28-11-2026 | Baseline kebutuhan awal. |
| 0.2 | 28-11-2026 | Menerapkan keputusan stakeholder D-01 (dimensi pola ERPNext), D-02 (schema per tenant), QD-003 (presisi/pembulatan sebagai initial setup), QD-005 (penomoran voucher ERPNext/Odoo). Menambah FR-037–FR-039, BR-015–BR-016; merevisi BR-004, BR-010, NFR-016; memperbarui status Q-002, Q-004, Q-008, Q-010. |
| 0.3 | 01-12-2026 | Menerapkan keputusan struktur organisasi berjenjang D-ORG-01–D-ORG-09 (`Struktur-Organisasi_DOC-13.md` v1.0). Menambah §6.7 (FR-040–FR-052), BR-017–BR-023, NFR-017–NFR-018, istilah struktur organisasi. Rekonsiliasi bank dan laporan manajemen lintas PT masuk cakupan. Memperbarui status Q-001, Q-005, Q-009, Q-012. |
| 0.4 | 02-12-2026 | Menerapkan D-ORG-10 (monolith custom; perilaku core accounting mengikuti ERPNext/Odoo sebagai acuan; modul inti ERP di core yang sama) dan D-ORG-11 (koreksi dashboard disetujui, `Analisis-Dashboard-Grup_DOC-15.md` v1.0). Menambah FR-053–FR-055 (Dashboard Konsol Grup) di §6.7. Memperbarui baris Referensi pola dan §2.2. |
| 0.5 | 03-12-2026 | Penyelarasan mockup ISYKARIMAN GROUP (`Penyelarasan-Mockup_DOC-16.md`, D-ORG-12–15): FR-040 direvisi (hierarki fleksibel, sub-project); FR-056–FR-059 ditambahkan di §6.7; istilah §4 (Sub BU, sub-project, COA tunggal grup, jurnal antar-PT berpasangan); §2.2 alur AR/AP pola ERPNext/Odoo dan pertanyaan kepemilikan (OQ-IKG-06); Q-005 diperbarui. Istilah BDO diganti Sub BU. |
| 0.6 | 05-12-2026 | Menerapkan D-ORG-16 (tingkat Sub BU dihapus; struktur Organisasi → BU → Project → sub-project; pengelompokan setara Sub BU dicatat di nama project, mis. "Sub BU 2.1 - Project C1"). FR-040 (aturan induk ORG → BU; BU → Project; Project → Project), FR-043, dan FR-053 (pohon tanpa tingkat Sub BU) direvisi; istilah Sub BU di §4 diganti catatan; §2.1 dan Q-001 disesuaikan. |
| 0.7 | 07-12-2026 | Penerapan usulan 7 Des 2026: dokumen menjadi FRD induk. §6.8 baru "Modul operasional" (prinsip D-OPS-01–10 Ditetapkan, D-ORG-17/18, kunci valuasi item + gudang + project, BR-OPS-012) dan indeks 66 FR (FR-MD/SL/PU/ST/IN, rincian di DOC-18). Istilah operasional di §4 (Item, Warehouse, Stock Ledger, rata-rata bergerak, perpetual, Delivery Note, Purchase Receipt, 2150/2155, PT sebagai dimensi laporan). FR-056 (D-ORG-18), FR-057 (D-ORG-17), FR-059 (D-OPS-07, PR → 2150, PPN CFG-P07 default 11%) direvisi; §2.1, §2.2, §10.2 disesuaikan; Q-005 dan Q-015 (T6/QD-008) diperbarui. |
| 0.8 | 08-12-2026 | Multi-bahasa (BREQ-025, keputusan 8 Des 2026): §6.9 FR-060–FR-065 (antarmuka `en-US`/`id-ID`, pesan dan audit berbasis kode, laporan per bahasa, katalog terjemahan dan fallback, terjemahan master P1, bahasa cetak per pihak P1); BR-024; NFR-019; NFR-015 dirujuk ke FR baru. Nama resmi layar dan menu bahasa Inggris (FSD §4.0). |
| 0.8.1 | 10-12-2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Dokumen terkait, §6.7, §6.8); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.8.2 | 11-12-2026 | Indeks FR-PU-006 (§6.8): persetujuan PO bertingkat SPV, Manager, Dirut Grup (DOC-14 §3.31). |
| 0.8.3 | 11-12-2026 | §13.2: Q-006 sebagian terjawab (FD-09, delegasi masih usulan) dan Q-007 terjawab (FDD-12, R-05.4, BR-015); Q-003 tetap terbuka (DOC-14 §3.42). |
| 0.8.4 | 16-12-2026 | FR-008: aturan penambahan dan perubahan akun setelah go-live (DOC-25 TA-02). |
| 0.8.5 | 16-12-2026 | Q-005: format NPWP/NITKU ditetapkan (audit 16 Des 2026). |
| 0.8.6 | 17-12-2026 | FR-052: rentang parameter grup CFG-P01–P07 (P07 tarif PPN, sesuai DOC-10). |
| 0.8.7 | 17-12-2026 | Indeks FR-PU-003 (P0), 004, 006 (dua tingkat), 007 (1161); BR-010 dan Q-010 (pattern ditetapkan); BR-019 pengecualian DBO (DOC-14 §3.68). |
| 0.8.8 | 17-12-2026 | BR-019: persetujuan DBO lewat modul workflow DOC-24 (DOC-14 §3.70). |
| 0.8.9 | 18-12-2026 | Q-011 ditandai terjawab oleh CFG-B08 (DOC-14 §3.75). |
| 0.8.10 | 19-12-2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). |
| 0.8.11 | 26-12-2026 | §6.8: Sales umum (FR-SL kecuali 009 dan 011) setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.8.12 | 28 Desember 2026 | Daftar kebutuhan operasional: FR-ST-016, FR-MD-010 (DOC-25 K44, K46; DOC-14 §3.96). |
| 0.8.13 | 28 Desember 2026 | Daftar kebutuhan operasional: FR-PU-032 (DOC-25 K47; DOC-14 §3.97). |
| 0.8.14 | 28 Desember 2026 | Daftar kebutuhan operasional: FR-PU-033 (DOC-25 K48; DOC-14 §3.98). |
| 0.8.15 | 28 Desember 2026 | Daftar kebutuhan operasional: FR-MD-011 (DOC-25 K49; DOC-14 §3.99). |
| 0.8.16 | 29 Desember 2026 | Daftar kebutuhan operasional: FR-MD-012 (DOC-25 K57; DOC-14 §3.108). |
| 0.8.17 | 29 Desember 2026 | FR-046: rekening koran yang tumpang tindih (DOC-25 K58; DOC-14 §3.109). |
| 0.8.18 | 29 Desember 2026 | FR-032 menjadi P0; FR-046: satu mutasi untuk beberapa jurnal; FR-055: usulan otomatisnya tetap P1 (DOC-25 K59, K61; DOC-14 §3.111). |
| 0.8.19 | 29 Desember 2026 | Daftar kebutuhan operasional: FR-MD-011 mencakup faktur yang dicicil (DOC-25 K63; DOC-14 §3.116). |
| 0.8.20 | 29 Desember 2026 | FR-022 menjadi P0; Q-006: aturan lewat alur persetujuan SCR-59 (DOC-25 K73; DOC-14 §3.129). |
| 0.8.21 | 30 Desember 2026 | Daftar kebutuhan operasional: FR-MD-013 (DOC-25 K74; DOC-14 §3.130). |
| 0.8.22 | 30 Desember 2026 | FR-059; daftar kebutuhan operasional: FR-MD-014, FR-PU-034 (DOC-25 K75; DOC-14 §3.131). |
| 0.8.23 | 30 Desember 2026 | FR-MD-013: akses per pengelola (DOC-25 K76; DOC-14 §3.132). |
| 0.8.24 | 30 Desember 2026 | BR-019: tugas DBO lewat role `BU_APPROVER`; FR-003: cakupan mengikuti role (DOC-25 K77; DOC-14 §3.133). |
| 0.8.25 | 30 Desember 2026 | FR-066 baru (P1): tutup tahun dan jurnal penutup; FR-029: laba tahun lalu di Neraca; BR-007: pengecualian jurnal penutup (DOC-25 K78; DOC-14 §3.134). |
| 0.8.26 | 30 Desember 2026 | FR-067 baru (P0): laporan arus kas; FR-043: Arus Kas per node (DOC-25 K79; DOC-14 §3.135). |
| 0.8.27 | 31 Desember 2026 | FR-PU-005: belanja yang sudah dibayar staf dikecualikan (DOC-25 K85; DOC-14 §3.142). |
| 0.8.28 | 31 Desember 2026 | BR-019: pengganti DBO tidak mendapat persetujuan otomatis (DOC-25 K87; DOC-14 §3.144). |
| 0.8.29 | 31 Desember 2026 | FR-052: perubahan parameter grup yang melonggarkan pemeriksaan disetujui orang kedua (DOC-25 K93; DOC-14 §3.150). |
| 0.8.30 | 31 Desember 2026 | FR-SL-006: uang muka pelanggan memakai 2123 (DOC-25 K98; DOC-14 §3.155). |

> Dokumen ini adalah baseline kebutuhan, bukan pernyataan kepatuhan terhadap standar akuntansi atau implementasi ERPNext. Yurisdiksi, standar akuntansi, kebijakan perusahaan, dan keputusan arsitektur yang belum diketahui ditandai sebagai **Asumsi** atau **Pertanyaan terbuka**.

## 1. Ringkasan

Sistem yang dirancang adalah modul Accounting yang menjadi bagian dari platform ERP yang lebih besar. Sistem harus melayani banyak tenant, dan setiap tenant dapat memiliki satu atau lebih entitas akuntansi (Company/legal entity). Modul menyediakan pencatatan transaksi akuntansi, buku besar, dimensi pelaporan yang dapat dikonfigurasi, cost center, kontrol periode, audit trail, dan laporan keuangan.

Desain mengikuti prinsip umum yang lazim ditemukan pada ERP accounting, termasuk pola ERPNext, tanpa mengunci implementasi pada satu vendor. **Tenant** menjadi batas kepemilikan dan keamanan data; **Company** menjadi konteks entitas legal/pembukuan; **Accounting Dimension** dan **Cost Center** menjadi sumbu klasifikasi dan analisis transaksi.

### Tujuan bisnis

1. Menyediakan pencatatan akuntansi yang konsisten, seimbang, dapat ditelusuri, dan tepat periode.
2. Memisahkan data dan akses antar-tenant, serta mendukung banyak Company dalam satu tenant.
3. Memungkinkan konfigurasi dimensi akuntansi dan struktur cost center tanpa perubahan kode untuk setiap kebutuhan analisis.
4. Menjadi sumber data keuangan terkontrol bagi modul ERP lain dan pelaporan manajemen.
5. Mendukung proses tutup buku dengan kontrol, rekonsiliasi, dan jejak audit.

### Indikator keberhasilan awal

- Tidak ada transaksi tenant yang dapat dibaca atau diubah oleh tenant lain.
- Tidak ada voucher yang diposting jika total debit dan kredit tidak seimbang dalam mata uang pembukuan.
- Setiap saldo General Ledger dapat ditelusuri ke voucher dan baris sumbernya.
- Laporan untuk Company/periode/dimensi yang sama dapat direkonsiliasi dengan saldo buku besar.
- Posting ke periode tertutup ditolak, kecuali pengguna berwenang membuka kembali periode melalui proses yang diaudit.
- Perubahan data setelah posting menghasilkan pembatalan/reversal atau koreksi yang dapat diaudit, bukan penghapusan tanpa jejak.

## 2. Tujuan dan ruang lingkup

### 2.1 Dalam cakupan baseline

- Manajemen tenant, Company, fiscal year, accounting period, mata uang pembukuan, dan konfigurasi akuntansi dasar.
- Chart of Accounts (COA) bertingkat, akun grup dan akun posting, status aktif, serta validasi akun.
- Cost Center bertingkat dan Accounting Dimensions yang dapat dikonfigurasi.
- Jurnal umum manual dan jurnal yang berasal dari modul operasional ERP.
- Validasi, persetujuan, posting, pembatalan, reversal, dan audit trail voucher.
- General Ledger dan laporan dasar: Trial Balance, General Ledger, Profit and Loss, Balance Sheet, serta ringkasan cost center/dimensi.
- Kontrol akses berbasis role dan ruang lingkup tenant/Company.
- API/event untuk integrasi dengan modul operasional ERP, serta impor data awal yang terkontrol.
- Struktur organisasi berjenjang Organisasi → Bisnis Unit → Project (→ sub-project), penugasan PT ke project, dan laporan manajemen lintas PT per tingkat (§6.7).
- Rekening bank per PT (boleh dipakai beberapa project), impor rekening koran, pencocokan, dan rekonsiliasi bank di tingkat Organisasi (§6.7).
- Modul operasional Sales, Purchase, Gudang/Stok, dan Inventory di core monolith yang sama, dengan persediaan perpetual ke GL (§6.8; rincian DOC-18).

### 2.2 Dalam cakupan integrasi, tetapi belum tentu dibangun oleh modul ini

- Dokumen sumber Sales, Purchase, Inventory, Payroll, Project, Fixed Assets, dan Banking dapat dibuat oleh modul terkait lalu menghasilkan instruksi/voucher akuntansi ke modul Accounting.
- **Keputusan D-ORG-10:** modul inti ERP (Sales, Purchase, Item/Inventory, dan core standar ERP lainnya) dikembangkan di **core monolith yang sama** dengan modul Accounting, sebagai modul operasional ERP. Perilakunya mengikuti ERPNext/Odoo sebagai acuan standar industri.
- Detail operasional subledger (misalnya proses pemenuhan pesanan atau perhitungan payroll) dimiliki modul operasional ERP. Modul Accounting bertanggung jawab atas validasi dan pencatatan ke buku besar.
- Pajak lengkap, aset tetap, budgeting, konsolidasi statutory, dan multi-currency lanjutan perlu dikonfirmasi sebagai submodul Accounting atau modul terpisah. Rekonsiliasi bank sudah diputuskan masuk modul Accounting (§6.7); dokumen AR/AP (Sales Invoice, Purchase Invoice, Payment Entry) milik Accounting (D-OPS-07).
- **Keputusan D-ORG-14:** alur AR/AP mengikuti pola ERPNext/Odoo: Sales Order → Sales Invoice → Payment Entry → rekonsiliasi bank, dan Purchase Order → Purchase Receipt → Purchase Invoice → Payment Entry. PT (Company) dan project diwariskan dari header dokumen ke setiap baris GL (FR-059). Quotation, Sales Order, dan Delivery Note milik Sales/Stok; Material Request, Purchase Order, dan Purchase Receipt milik Purchase/Stok; **Sales Invoice, Purchase Invoice, dan Payment Entry milik Accounting** (D-OPS-07, **Ditetapkan (7 Des 2026, penerapan usulan)**; menutup OQ-IKG-06). Tarif PPN adalah parameter CFG-P07 dengan default 11%; nilai efektif dapat diubah tim pajak tanpa perubahan sistem (OQ-IKG-05 ditutup). Kebutuhan modul operasional diindeks di §6.8.

### 2.3 Di luar cakupan baseline

- Penentuan kebijakan akuntansi, tax advice, atau interpretasi standar akuntansi untuk negara tertentu.
- Penyusunan laporan regulator, e-invoicing, pelaporan pajak, dan format statutory spesifik negara sebelum yurisdiksi dipilih.
- Konsolidasi lintas Company dengan eliminasi intercompany, kecuali disetujui sebagai fase tersendiri. Laporan manajemen lintas PT tanpa eliminasi **masuk** cakupan (D-ORG-04), dan penanda transaksi antar-PT dicatat sejak awal (D-ORG-08).
- Pengelolaan database fisik per tenant; strategi isolasi fisik/logis adalah keputusan arsitektur.
- Migrasi historis otomatis dari sistem lama tanpa pemetaan, rekonsiliasi, dan persetujuan pemilik data.

## 3. Pemangku kepentingan dan aktor

| Aktor | Kebutuhan utama | Batas kewenangan yang disarankan |
|---|---|---|
| Tenant Administrator | Mengelola pengguna dan konfigurasi tenant | Hanya tenant sendiri; tidak otomatis memiliki hak posting akuntansi |
| Finance/Accounting Administrator | Mengatur Company, COA, periode, dimensi, cost center, dan workflow | Company yang ditugaskan; perubahan konfigurasi penting diaudit |
| Accountant/Journal Preparer | Membuat dan mengajukan jurnal atau koreksi | Tidak dapat menyetujui transaksi yang dibuat sendiri bila segregation of duties diaktifkan |
| Approver/Finance Manager | Meninjau, menyetujui, atau menolak voucher | Sesuai hierarki limit, Company, dan workflow |
| Controller/Period Closer | Meninjau rekonsiliasi dan menutup/membuka periode | Hak close/reopen dipisahkan dari input transaksi bila memungkinkan |
| Auditor/Read-only User | Meninjau voucher, saldo, konfigurasi, dan audit trail | Baca saja; ruang lingkup Company/tenant dibatasi |
| Modul operasional ERP (service) | Mengirim transaksi sumber untuk diposting | Kredensial layanan, tenant, Company, dan tipe dokumen dibatasi |
| Platform Administrator | Operasi platform dan dukungan tenant | Akses data bisnis dibatasi, dicatat, dan tunduk pada kebijakan akses darurat |

## 4. Terminologi dan model organisasi

| Istilah | Definisi kebutuhan |
|---|---|
| Tenant | Batas pelanggan/organisasi pada platform ERP. Seluruh data bisnis dan konfigurasi tenant terisolasi dari tenant lain. |
| Company | Entitas akuntansi/legal yang memiliki COA, mata uang pembukuan, fiscal year, dan saldo sendiri. Satu tenant dapat memiliki satu atau lebih Company. |
| Fiscal Year | Rentang tahun buku yang digunakan untuk pelaporan dan kontrol periode. |
| Accounting Period | Periode operasional untuk membatasi tanggal transaksi, posting, dan proses penutupan. Dapat berupa bulan atau rentang lain sesuai konfigurasi. |
| Account / COA | Akun dalam struktur buku besar. Akun grup hanya untuk pengelompokan; akun posting menerima baris transaksi. |
| Voucher | Dokumen akuntansi yang memiliki satu atau lebih baris debit/kredit, status workflow, dan identitas sumber. |
| Cost Center | Struktur tanggung jawab biaya/pendapatan untuk analisis internal; dapat bertingkat dan ditautkan ke baris akuntansi sesuai aturan. |
| Accounting Dimension | Sumbu klasifikasi transaksi yang dapat dikonfigurasi, misalnya Branch, Department, Project, atau Product Line. Contoh bukan daftar wajib. |
| General Ledger (GL) | Catatan baris akuntansi yang telah diposting dan menjadi dasar saldo/laporan keuangan. |
| Source Document | Dokumen operasional dari modul ERP yang menimbulkan dampak akuntansi, misalnya invoice, penerimaan, atau payroll run. |
| PT | Badan hukum dengan rekening bank dan pelaporan pajak sendiri. Di sistem, PT = Company (D-ORG-01). |
| Struktur organisasi (ORG_UNIT) | Hierarki manajemen Organisasi → Bisnis Unit (BU) → Project, dengan Project boleh membawahi sub-project (D-ORG-12, D-ORG-16). Bukan badan hukum dan tidak punya buku besar sendiri. Laporannya adalah agregasi transaksi PT yang ditandai project di bawahnya. |
| Nama project berprefiks kelompok | Tingkat Sub BU dihapus (D-ORG-16). Pengelompokan yang dulu disebut Sub BU dicatat di nama project dengan format `<Sub BU> - <Project>`, mis. "Sub BU 2.1 - Project C1"; prefiks ini hanya label, bukan node hierarki. |
| Sub-project | Project anak di bawah project lain. Laporan project mencakup seluruh sub-project-nya. PT dapat ditugaskan ke sub-project. |
| COA tunggal grup | Satu master COA (IKG) yang dipakai semua PT lewat template PT. Setiap rekening bank memiliki akun GL sendiri di bawah 1112 (D-ORG-13). |
| Jurnal antar-PT berpasangan | Transaksi yang melibatkan dua PT dicatat sebagai dua voucher bertaut (Piutang antar-PT di satu PT, Utang antar-PT di PT lawan), dibuat otomatis (D-ORG-15). Satu voucher hanya untuk satu PT. |
| Porsi PT–Project | Transaksi satu PT yang ditandai satu project. Satu PT dapat ikut beberapa project, termasuk lintas BU. |
| Rekening bersama | Rekening bank satu PT yang dipakai beberapa project. Saldonya selalu dapat dipecah per project (D-ORG-02). |
| Laporan manajemen | Laporan tingkat Project ke atas yang menjumlahkan beberapa PT tanpa eliminasi antar-PT (D-ORG-04). |
| PT sebagai dimensi laporan | PT tetap Company dengan buku sendiri (D-ORG-01), tetapi juga tersedia sebagai dimensi laporan/filter yang terisi otomatis dari header voucher, bukan diisi pengguna. COA tunggal dapat difilter per PT, per project, per BU, dan kombinasinya (D-ORG-17). |
| Item | Master barang/jasa tingkat grup (MD-060) dengan `item_kind` STOCK / NON_STOCK / FIXED_ASSET; pengaturan akun dan gudang per PT di Item Default (D-OPS-01, D-OPS-02). |
| Warehouse (gudang) | Lokasi stok berbentuk pohon milik tepat satu PT; stok hanya di node daun; boleh punya project default dan daftar project yang diizinkan (D-OPS-03), mis. `C1A-UTAMA` milik PT C1a. |
| Stock Ledger (buku stok) | Catatan append-only STOCK_LEDGER_ENTRY untuk setiap mutasi stok (item, gudang, project, qty, rate, nilai, saldo setelah transaksi) beserta ringkasan STOCK_BALANCE; kunci saldo dan valuasi = **item + gudang + project** (BR-OPS-004). |
| Valuasi rata-rata bergerak | Metode default: rate baru = (nilai lama + nilai masuk) / (qty lama + qty masuk), dihitung per kunci item + gudang + project; pengeluaran memakai rate berjalan. FIFO boleh per barang sebelum transaksi pertama (D-OPS-04). |
| Persediaan perpetual | Setiap mutasi stok bernilai langsung membentuk jurnal GL lewat FD-17 dalam transaksi DB yang sama dengan buku stok, sehingga saldo persediaan GL = nilai buku stok (D-OPS-05). |
| Delivery Note | Dokumen pengiriman barang ke pelanggan (milik Sales/Stok) yang memotong stok dan membentuk HPP: D 5120 / K 1150 pada rate valuasi. |
| Purchase Receipt | Dokumen penerimaan barang dari pemasok (milik Purchase/Stok), bertahap dan berfoto bukti: barang stok D 1150 / K 2150; aset D 1210 / K 2155; non-stok D beban / K 2150 bila akrual saat terima. |
| Akun penampung 2150 / 2155 | 2150 Barang diterima belum ditagih (*Stock Received But Not Billed*, D-OPS-06) dan 2155 Aset diterima belum ditagih (*Asset Received But Not Billed*). Dikredit saat Purchase Receipt, didebit saat Purchase Invoice; saldonya = nilai diterima belum ditagih. |

### 4.1 Prinsip batas data yang direkomendasikan

1. Semua record bisnis memiliki `tenant_id` atau mewarisi tenant dari konteks induk yang tidak dapat dipalsukan oleh klien.
2. Record yang terkait pembukuan juga memiliki konteks `company_id`; server memvalidasi bahwa Company berada di tenant aktif.
3. Voucher, baris jurnal, saldo, konfigurasi, lampiran, ekspor, dan cache harus mengikuti batas tenant dan Company yang berlaku.
4. Tenant dan Company tidak boleh diperlakukan sebagai istilah yang sama: satu tenant dapat memiliki beberapa Company.
5. Hak akses dievaluasi di server untuk setiap operasi, bukan hanya dengan menyembunyikan UI.
6. **Keputusan D-02:** ~~isolasi memakai satu database bersama dengan schema per tenant (aplikasi monolith). Data lintas tenant berada di schema `platform`; konteks schema ditentukan server per transaksi.~~ **Diganti 19 Des 2026 (DOC-25 K28)**: satu database per tenant + `erp_master` (aplikasi monolith). Data platform lintas tenant berada di database `erp_master`; setiap request atau job dihubungkan server ke database tenant yang sah (lihat `Model-Data-Accounting_DOC-06.md` §3 dan BR-016).

## 5. Alur proses utama (TO-BE)

### 5.1 Persiapan pembukuan

1. Tenant administrator membuat atau mengaktifkan tenant dan mengundang pengguna.
2. Finance administrator membuat Company, menetapkan mata uang pembukuan, fiscal year, dan konfigurasi periode.
3. Finance administrator menyiapkan COA; akun grup dan akun posting dibedakan.
4. Finance administrator membuat cost center dan Accounting Dimensions, menentukan apakah nilai wajib/opsional, serta aturan validasi.
5. Data awal seperti saldo awal dimuat melalui proses import dengan validasi dan rekonsiliasi.
6. Konfigurasi dipublikasikan/diaktifkan dan seluruh perubahan tercatat pada audit trail.

### 5.2 Pencatatan dan posting voucher

1. Pengguna membuat draft voucher manual atau modul operasional ERP mengirim transaksi melalui integrasi.
2. Sistem memvalidasi tenant, Company, tanggal, periode, akun, mata uang, dimensi, cost center, debit/kredit, dan referensi sumber.
3. Voucher dikirim ke workflow sesuai kebijakan dan limit yang berlaku.
4. Approver menyetujui atau menolak; keputusan dan alasan dicatat.
5. Setelah disetujui, pengguna berwenang atau proses otomatis memposting voucher.
6. Sistem menghasilkan catatan GL yang tidak dapat diedit langsung, memperbarui saldo/laporan, dan mengembalikan status/ID posting kepada modul operasional ERP.
7. Jika posting gagal, tidak boleh ada hasil setengah jadi; kegagalan harus terlihat dan dapat dicoba ulang secara aman.

### 5.3 Koreksi, pembatalan, dan reversal

1. Voucher draft dapat diedit atau dibatalkan sesuai hak akses.
2. Voucher posted tidak dihapus atau diedit secara in-place.
3. Koreksi setelah posting dilakukan dengan reversal dan/atau voucher koreksi baru yang saling mereferensikan.
4. Jika periode asal sudah ditutup, tanggal dan periode koreksi mengikuti kebijakan yang disetujui; sistem tidak memindahkan transaksi diam-diam.
5. Pembatalan, reversal, alasan, pelaku, waktu, dan relasi ke transaksi asal disimpan permanen dalam audit trail.

### 5.4 Tutup periode

1. Controller meninjau daftar transaksi belum diposting, pengecualian, dan status rekonsiliasi.
2. Sistem menjalankan pemeriksaan pra-penutupan yang dikonfigurasi.
3. Pengguna berwenang menutup periode; sistem memblokir posting baru untuk periode tersebut.
4. Reopen hanya dapat dilakukan oleh role khusus, dengan alasan wajib dan audit trail.
5. Periode berikutnya dapat tetap berjalan sesuai konfigurasi; penutupan tidak boleh mengubah saldo historis tanpa jurnal yang sah.

## 6. Kebutuhan fungsional

Prioritas: **P0** = wajib untuk rilis awal; **P1** = penting setelah baseline; **P2** = opsional/fase berikutnya.

### 6.1 Tenant, Company, dan akses

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-001 | P0 | Sistem harus mengikat setiap operasi bisnis pada tenant aktif yang tervalidasi di sisi server. | Given pengguna tenant A, when ia meminta ID voucher milik tenant B, then sistem menolak tanpa mengungkap data voucher. |
| FR-002 | P0 | Tenant dapat memiliki satu atau lebih Company; setiap transaksi accounting wajib terikat pada tepat satu Company. | Given Company tidak berada di tenant aktif, when dipilih pada voucher, then validasi gagal dan tidak ada data yang tersimpan. |
| FR-003 | P0 | Sistem harus mengatur akses berbasis role dan scope tenant/Company. Cakupan yang boleh dipilih mengikuti role: role DBO hanya untuk BU atau project, dan role Finance Manager hanya untuk PT (DOC-25 K77). | Given pengguna hanya memiliki akses Company A, when ia meminta laporan Company B, then akses ditolak melalui UI maupun API. |
| FR-004 | P0 | Perubahan role, scope, status pengguna, dan akses administratif harus diaudit. | Given hak pengguna diubah, when perubahan disimpan, then audit trail mencatat pelaku, waktu, nilai sebelum/sesudah, dan scope. |
| FR-005 | P1 | Platform administrator dapat melakukan akses dukungan terbatas melalui mekanisme terotorisasi dan tercatat. | Given akses dukungan dimulai, when data tenant dibaca/diubah, then identitas operator, alasan, waktu, scope, dan tindakan tercatat. |

### 6.2 Konfigurasi akuntansi dan master data

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-006 | P0 | Finance administrator dapat menetapkan fiscal year, periode, mata uang pembukuan, dan konfigurasi dasar per Company. | Given tanggal berada di luar fiscal year aktif, when voucher diajukan, then sistem menolak atau meminta konfigurasi tahun yang valid. |
| FR-007 | P0 | Sistem menyediakan COA bertingkat dengan penanda akun grup dan akun posting. | Given akun grup dipilih pada baris jurnal, when voucher divalidasi, then posting ditolak dengan pesan yang menunjuk akun tersebut. |
| FR-008 | P0 | COA dan master terkait memiliki kode/nama, status aktif, Company scope, serta validasi duplikasi sesuai kebijakan. Accounting & Finance dapat menambah akun kapan saja, termasuk setelah go-live, di COA grup dan menyalinnya ke semua PT; nama akun dapat diubah dengan jejak audit; akun yang sudah bertransaksi tidak dapat dihapus atau diubah tipe/induknya, hanya dinonaktifkan (tambahan 16 Des 2026, DOC-25 TA-02). | Given kode akun aktif yang sama pada Company yang sama, when akun baru dibuat, then sistem menolak duplikasi; akun di Company lain mengikuti aturan scope yang ditetapkan. Given akun baru ditambahkan di COA grup setelah go-live, when disimpan, then akun tersedia di semua PT. Given akun sudah memiliki GL entry, when dihapus atau tipenya diubah, then ditolak dan pengguna diarahkan untuk menonaktifkan akun. |
| FR-009 | P0 | Sistem menyediakan Cost Center bertingkat dan dapat menonaktifkan nilai tanpa menghapus riwayat. | Given Cost Center tidak aktif, when digunakan pada transaksi baru, then posting ditolak; transaksi historis tetap menampilkan nilai tersebut. |
| FR-010 | P0 | Administrator dapat mendefinisikan Accounting Dimension dan sumber nilai yang valid tanpa perubahan kode aplikasi untuk setiap dimensi baru. | Given dimensi `Project` dikonfigurasi, when voucher dibuat, then sistem menampilkan dan menyimpan nilai proyek valid sesuai scope Company/tenant. |
| FR-011 | P0 | Setiap dimensi dapat dikonfigurasi sebagai wajib/opsional menurut Company dan/atau aturan akun, periode, atau tipe transaksi. | Given dimensi wajib untuk baris tertentu tidak terisi, when voucher disubmit, then validasi gagal dan menunjukkan nama dimensi serta barisnya. |
| FR-012 | P1 | Sistem dapat memvalidasi kombinasi dimensi, Cost Center, akun, dan Company berdasarkan aturan yang dikonfigurasi. | Given kombinasi tidak diizinkan, when voucher divalidasi, then transaksi ditolak sebelum posting dengan alasan yang dapat ditindaklanjuti. |
| FR-013 | P1 | Perubahan konfigurasi yang memengaruhi transaksi baru harus memiliki tanggal efektif atau aturan migrasi yang eksplisit. | Given aturan dimensi diubah, when transaksi historis dibuka, then nilai historis tidak berubah tanpa proses migrasi terotorisasi. |
| FR-037 | P0 | Sistem menyediakan *initial setup* tenant untuk menetapkan presisi nominal, presisi kurs, metode pembulatan (`HALF_UP`/`HALF_EVEN`), toleransi keseimbangan, dan batas round-off otomatis, serta akun dan Cost Center round-off per Company. Setelah posting pertama, parameter dikunci: metode pembulatan tidak dapat diubah dan presisi hanya dapat dinaikkan melalui izin khusus, alasan, dan audit. | Given initial setup belum selesai atau Company belum memiliki akun round-off, when voucher diposting, then posting ditolak. Given parameter terkunci, when administrator menurunkan presisi atau mengubah metode pembulatan, then perubahan ditolak dan upaya tercatat. |
| FR-038 | P0 | Saat Accounting Dimension didefinisikan (label, `fieldname`, master referensi), sistem secara otomatis menambahkan kolom key dimensi pada tabel baris voucher, GL, dan impor saldo awal di database tenant, secara transaksional dan teraudit, tanpa perubahan kode atau rilis aplikasi. Dimensi yang pernah dipakai hanya dapat dinonaktifkan, tidak dihapus. | Given dimensi baru dengan `fieldname` valid, when disimpan, then dimensi dapat diisi pada voucher dan dipakai sebagai filter laporan. Given provisioning kolom gagal, when proses selesai, then tidak ada perubahan skema parsial dan status kegagalan tercatat. |

### 6.3 Voucher, workflow, dan buku besar

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-014 | P0 | Sistem harus mendukung voucher manual dan voucher dari sumber ERP dengan nomor, tanggal dokumen, tanggal posting, Company, mata uang, baris, deskripsi, dan referensi. | Given data wajib lengkap, when draft disimpan, then voucher memiliki ID unik dalam scope yang dikonfigurasi dan status Draft. |
| FR-015 | P0 | Setiap voucher harus seimbang: total debit sama dengan total kredit dalam mata uang pembukuan dengan presisi pembulatan yang dikonfigurasi. | Given debit dan kredit berbeda melebihi toleransi nol yang dikonfigurasi, when submit/post dilakukan, then sistem menolak voucher. |
| FR-016 | P0 | Sistem harus memvalidasi akun posting, Company, periode, currency, status master, dimensi, Cost Center, serta hak akses sebelum submit dan posting. | Given satu validasi gagal, when submit/post dilakukan, then tidak ada GL entry yang dibuat dan daftar kesalahan ditampilkan. |
| FR-017 | P0 | Sistem menyediakan status workflow yang dapat dibedakan, minimal Draft, Submitted/Pending Approval, Approved, Posted, Rejected, Cancelled, dan Reversed. | Given pengguna melihat voucher, when status berubah, then riwayat status, pelaku, waktu, dan alasan tersedia. |
| FR-018 | P0 | Sistem mendukung pemisahan tugas untuk menyiapkan, menyetujui, memposting, dan menutup periode sesuai konfigurasi. | Given aturan melarang self-approval, when pembuat menyetujui voucher sendiri, then sistem menolak tindakan tersebut. |
| FR-019 | P0 | Posting harus bersifat atomik dan idempotent untuk mencegah GL entry ganda akibat retry atau permintaan berulang. | Given permintaan posting yang sama dikirim ulang dengan idempotency key/source reference yang sama, when diproses, then hanya satu posting efektif tercatat. |
| FR-020 | P0 | Posting menghasilkan GL entries yang immutable dan dapat ditelusuri ke voucher, baris, pengguna/proses, dan source document. | Given GL entry ditampilkan, when auditor membuka referensi, then sistem dapat menavigasi ke voucher dan sumber yang diizinkan. |
| FR-021 | P0 | Voucher posted tidak dapat diedit atau dihapus langsung; koreksi menggunakan reversal/koreksi dengan relasi ke voucher asal. | Given voucher telah posted, when pengguna mencoba mengubah jumlah atau menghapusnya, then sistem menolak dan menyediakan alur koreksi yang sah. |
| FR-022 | P0 | Workflow persetujuan mendukung aturan berdasarkan Company, nilai, jenis voucher, akun, atau dimensi sesuai konfigurasi yang disepakati. P0 sejak 29 Des 2026, karena batas PO dan pembayaran dipakai saat go-live (DOC-25 K67, K73); rinciannya FR-WF di DOC-24 §8. | Given voucher memenuhi dua aturan approval, when diajukan, then urutan/kelompok approver yang berlaku ditentukan konsisten dan tercatat. |
| FR-023 | P1 | Sistem mendukung lampiran dan komentar/justifikasi yang mengikuti kontrol akses dan retensi tenant. | Given lampiran ditambahkan, when pengguna tanpa scope mengakses voucher, then lampiran tidak dapat diakses melalui endpoint langsung. |
| FR-039 | P0 | Sistem menyediakan series penomoran voucher per Company dan tipe voucher dengan pola token (mis. `JV/{FY}/{#####}`), kebijakan reset (tidak pernah, per fiscal year, atau bulanan), dan pemberian nomor saat posting tanpa celah. Draft diidentifikasi dengan referensi sementara. | Given dua voucher diposting bersamaan pada series dan periode reset yang sama, when posting selesai, then keduanya menerima nomor unik berurutan. Given posting gagal, when transaksi dibatalkan, then nomor tidak terpakai dan tidak ada celah. |

### 6.4 Periode dan saldo awal

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-024 | P0 | Sistem harus memvalidasi tanggal posting terhadap fiscal year, accounting period, status periode, dan kebijakan tanggal dokumen. | Given periode tertutup, when voucher bertanggal pada periode tersebut diajukan untuk posting, then sistem menolak kecuali melalui prosedur reopen yang berwenang. |
| FR-025 | P0 | Tutup dan buka kembali periode hanya dapat dilakukan oleh role berwenang dengan alasan dan checklist yang tercatat. | Given pengguna tidak memiliki izin close/reopen, when ia mencoba aksi, then akses ditolak dan tidak ada status periode yang berubah. |
| FR-026 | P1 | Sistem menyediakan proses impor saldo awal dengan preview, validasi, rekonsiliasi, persetujuan, dan audit trail. | Given impor tidak seimbang atau berisi akun/dimensi tidak valid, when preview dijalankan, then sistem menampilkan error per baris dan tidak memposting data. |
| FR-027 | P1 | Perubahan periode, kalender, dan saldo awal tidak boleh mengubah posting historis secara diam-diam. | Given konfigurasi periode diubah, when laporan historis dijalankan, then hasil tetap dapat ditelusuri dan setiap perubahan saldo berasal dari voucher tercatat. |
| FR-066 | P1 | Tahun buku ditutup lewat langkah terpisah dari tutup periode (DOC-25 K12, K78). Sistem menyusun jurnal penutup yang memindahkan pendapatan dan beban ke laba ditahan per project. Controller memeriksa lalu memposting, dan angkanya tidak dapat diubah. Laba Rugi tidak menghitung jurnal ini. Koreksi sesudahnya menghasilkan jurnal penutup tambahan. Dibangun setelah go-live, sebelum Desember 2027. | Given seluruh periode 2027 CLOSED, when Controller menutup tahun buku 2027, then laba atau rugi 2027 pindah ke laba ditahan per project, Laba Rugi 2027 tetap sama, dan tahun bukunya CLOSED. |

### 6.5 Laporan dan penelusuran

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-028 | P0 | Sistem menyediakan General Ledger dan Trial Balance dengan filter Company, rentang tanggal/periode, akun, Cost Center, dimensi, dan mata uang sesuai data. | Given filter valid, when laporan dijalankan, then hasil hanya memuat data yang diizinkan dan total Trial Balance memenuhi aturan debit/kredit. |
| FR-029 | P0 | Sistem menyediakan Profit and Loss dan Balance Sheet yang dipetakan dari COA atau konfigurasi laporan yang disetujui. Neraca memuat laba tahun lalu yang belum ditutup, sehingga seimbang sebelum tahun lalu ditutup (DOC-25 K78). | Given laporan dijalankan untuk Company/periode yang sama, when saldo akun ditelusuri, then nilai dapat ditelusuri ke GL entries sumber. Given tahun 2027 belum ditutup, when Neraca per 31 Januari 2028 dijalankan, then Neraca seimbang. |
| FR-030 | P0 | Sistem menyediakan drill-down dari agregat laporan ke akun, GL entry, voucher, dan sumber sesuai izin. | Given nilai laporan dipilih, when drill-down dilakukan, then setiap tingkat mempertahankan filter tenant/Company/periode dan otorisasi. |
| FR-031 | P1 | Laporan manajemen dapat dikelompokkan atau difilter berdasarkan Cost Center dan Accounting Dimensions. | Given pengguna memilih dimensi tertentu, when laporan dijalankan, then hanya baris yang cocok dihitung dan total dapat direkonsiliasi terhadap laporan tanpa filter. |
| FR-032 | P0 | Ekspor laporan harus mengikuti filter, scope akses, zona waktu/tanggal, format angka, serta kebijakan data tenant. Berlaku untuk laporan yang tersedia saat go-live, termasuk umur piutang dan utang (29 Des 2026, DOC-25 K61); daftarnya di DOC-09 R-16.5. | Given laporan diekspor, when file dibuka, then konten dan totalnya sesuai tampilan/filter yang sama dan tidak memuat data di luar scope. |
| FR-067 | P0 | Laporan Arus Kas aktual dengan metode langsung (BREQ-028, DOC-25 K13, K79), per PT, unit bisnis, project, dan cabang. Uang masuk dan keluar dikelompokkan ke Operasi, Investasi, dan Pendanaan menurut tanda akun lawannya. Pindah dana antar-rekening PT yang sama tidak dihitung. Uang yang belum dikelompokkan tetap tampil dengan peringatan. | Given saldo awal Rp 1.000 juta, operasi Rp 150 juta, investasi −Rp 60 juta, dan pendanaan Rp 100 juta, when Arus Kas April 2027 dijalankan, then saldo akhirnya Rp 1.190 juta dan sama dengan kas dan bank di Neraca per 30 April 2027. |

### 6.6 Integrasi dan operasional data

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-033 | P0 | API/event integrasi harus menerima identitas tenant, Company, source system, source document, versi skema, dan idempotency key secara terkontrol. | Given tenant atau source tidak valid, when pesan diterima, then pesan ditolak/diisolasi untuk penanganan dan tidak membuat GL entry. |
| FR-034 | P0 | Sistem mengembalikan status pemrosesan yang dapat ditindaklanjuti: diterima, gagal validasi, menunggu approval, posted, atau gagal teknis. | Given posting gagal, when modul operasional ERP memeriksa status, then respons berisi correlation ID dan kode/pesan error yang aman untuk diagnosis. |
| FR-035 | P1 | Pesan integrasi yang gagal dapat dicoba ulang tanpa menggandakan voucher atau GL entries. | Given retry dengan identitas sumber yang sama, when permintaan diproses ulang, then hasil mengikuti idempotency dan status sebelumnya dapat ditemukan. |
| FR-036 | P1 | Sistem mendukung rekonsiliasi antara transaksi sumber dan posting Accounting berdasarkan reference/correlation ID. | Given sumber mengirim batch transaksi, when rekonsiliasi dilakukan, then setiap item terpetakan ke hasil posting atau alasan kegagalan. |

### 6.7 Struktur organisasi berjenjang, rekening bank, dan rekonsiliasi

Rincian konsep: `Struktur-Organisasi_DOC-13.md`.

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-040 | P0 | Sistem menyimpan hierarki manajemen Organisasi → BU → Project (→ sub-project) dengan masa berlaku (D-ORG-12, D-ORG-16): tipe node `ORG`, `BU`, `PROJECT`; aturan induk ORG → BU; BU → Project; Project → Project (sub-project); satu node satu induk pada satu tanggal. Tingkat Sub BU tidak ada; pengelompokannya dicatat di nama project ("Sub BU 2.1 - Project C1"). | Given project dipindah ke BU lain, when perubahan disimpan dengan tanggal efektif, then laporan sebelum tanggal itu tetap memakai struktur lama. Given BU dibuat di bawah Project, when disimpan, then ditolak (ACC-VAL-040). Given laporan project, then mencakup seluruh sub-project-nya. |
| FR-041 | P0 | Sistem menyimpan penugasan PT ke satu atau lebih project, termasuk lintas BU, dengan masa berlaku. | Given PT tidak ditugaskan ke project X pada tanggal posting, when jurnal PT memakai project X, then sistem menolak (ACC-VAL-033). |
| FR-042 | P0 | Setiap baris jurnal wajib bertanda project, termasuk akun Neraca, dan setiap voucher seimbang per project. | Given baris tanpa project atau voucher tidak seimbang per project, when disubmit, then ditolak (ACC-VAL-010, ACC-VAL-034). |
| FR-043 | P0 | Laporan standar (Neraca, Laba Rugi, Arus Kas, Neraca Saldo, Buku Besar) tersedia per node manajemen dan per porsi PT–Project, dengan drill-down sampai jurnal. | Given laporan BU, when dibandingkan dengan jumlah laporan project di bawahnya, then totalnya sama dan Neraca setiap node seimbang. |
| FR-044 | P0 | Scope akses baca per node manajemen: pengguna melihat node dan turunannya, tidak ke atas. Mutasi rekening koran milik project di luar scope disamarkan. | Given pengguna scope BU 2, when meminta laporan BU 3 lewat UI, API, atau ekspor, then akses ditolak. |
| FR-045 | P0 | Master rekening bank per PT yang terhubung ke akun GL, dengan daftar project pemakai. | Given baris jurnal akun bank tanpa rekening atau dengan project yang tidak terdaftar di rekening, when disubmit, then ditolak (ACC-VAL-035). |
| FR-046 | P0 | Impor rekening koran, pencocokan otomatis/manual ke baris jurnal bank, dan pembuatan jurnal dari baris rekening koran oleh pengguna scope Organisasi. Mode posting diatur parameter CFG-P01. File yang tumpang tindih boleh dimuat: baris yang sudah ada dilewati, baris baru dimuat, dan saldonya diperiksa (DOC-25 K58). Satu mutasi dapat dicocokkan manual dengan beberapa jurnal, atau sebaliknya, bila totalnya sama (DOC-25 K59). | Given baris rekening koran belum punya jurnal, when Treasury Grup membuat jurnal darinya, then project wajib dipilih dan jurnal diposting sesuai mode CFG-P01. Given file memuat satu baris lama dan dua baris baru, when diimpor, then hanya dua baris yang bertambah. |
| FR-047 | P0 | Laporan rekonsiliasi bank per rekening per periode, termasuk saldo per project, ditandatangani di tingkat Organisasi. | Given masih ada mutasi UNMATCHED atau tanpa project, when tanda tangan diminta, then ditolak (ACC-VAL-038). |
| FR-048 | P1 | Penanda transaksi antar-PT (PT lawan) wajib sejak awal. Tanpa eliminasi di fase pertama. | Given baris ke akun antar-perusahaan tanpa PT lawan, when disubmit dan CFG-P06 = Ya, then ditolak (ACC-VAL-036). |
| FR-049 | P0 | Inisiasi Company PT baru dari template grup saat project dimulai. | Given template grup tersedia, when PT baru diinisiasi, then COA, kebijakan, tipe voucher, series, aturan approval, dan checklist tersalin tanpa setup ulang. |
| FR-050 | P0 | Pemindahan dana antar-project dalam satu rekening tanpa mutasi bank. | Given dana dipindah dari project A ke B di rekening yang sama, when diposting, then saldo per project berubah, akun Rekening antar-project nol di tingkat PT, dan baris tidak menjadi item rekonsiliasi. |
| FR-051 | P1 | Saldo rekening per project dengan peringatan dini dua tingkat dan blokir opsional. | Given saldo project turun di bawah CFG-P04, when posting, then muncul ACC-WARN-001. Given saldo negatif dan CFG-P05 = Ya, then posting ditolak (ACC-VAL-037). |
| FR-052 | P0 | Parameter grup CFG-P01–P07 dikelola di tingkat Organisasi, termasuk pemisahan tugas yang dapat diaktifkan (SOD-08, SOD-09). Perubahan yang melonggarkan pemeriksaan, termasuk empat kebijakan PT (CFG-B07, B08, B09, B13), berlaku setelah disetujui orang kedua (DOC-25 K93). | Given parameter diubah, when transaksi berikutnya diproses, then nilai baru berlaku dan perubahan tercatat di audit trail. Given Finance Administrator mengajukan CFG-P02 = Ya, when belum disetujui Finance Controller, then SOD-08 tetap aktif. |
| FR-053 | P0 | Group Dashboard (SCR-35) dengan pohon Organisasi › BU › Project (› sub-project) › PT, toggle PT multi-project (porsi per project atau konsolidasi lintas project), KPI, dan tiga tab (laporan, rekonsiliasi, GL). Isi dan aksi mengikuti role scope; aksi rekonsiliasi hanya untuk Treasury Grup. Node Project ke atas diberi label laporan manajemen. | Given pengguna scope BU, when membuka dashboard, then pohon dimulai dari BU-nya, total kolom anak = total node, dan tombol rekonsiliasi tidak tersedia. |
| FR-054 | P0 | KPI dan periode dashboard: Laba Rugi = mutasi dalam rentang (bulan, YTD, rentang bebas); Neraca dan saldo kas = saldo kumulatif per tanggal akhir; pembanding = periode sebelumnya; waktu data ditampilkan. | Given periode YTD Januari–November, when Neraca dijalankan, then nilainya sama dengan Neraca per 30 November (bukan penjumlahan bulanan) dan KPI menampilkan selisih terhadap periode sebelumnya. |
| FR-055 | P1 | Pencocokan rekening koran berbasis aturan: nominal sama, tanggal ± 3 hari, rekening sama; usulan kandidat, termasuk 1:N dan N:1 dengan total sama, dikonfirmasi Treasury Grup. Pencocokan 1:N dan N:1 secara manual ada di FR-046 (P0, DOC-25 K59). | Given mutasi dengan nominal berbeda dari kandidat jurnal, when pencocokan otomatis dijalankan, then mutasi tetap UNMATCHED dan selisihnya ditampilkan. |
| FR-056 | P0 | Jurnal antar-PT berpasangan otomatis (pola *Inter Company Journal Entry* ERPNext): satu voucher satu PT; baris ke akun antar-PT wajib PT lawan serta akun dan project di sisi lawan; sistem membuat voucher pasangan di PT lawan yang saling bertaut. **D-ORG-18 (Ditetapkan (7 Des 2026, penerapan usulan)):** voucher pasangan diposting otomatis bersama voucher asal tanpa approval terpisah di PT lawan; tetap terlihat di buku PT lawan dan dibatalkan berpasangan (menutup R-30.2). | Given transfer kas PT A1 → PT B1a, when voucher diposting, then terbentuk dua voucher bertaut: Dr Piutang antar-PT / Cr Bank di PT A1, dan Dr Bank / Cr Utang antar-PT di PT B1a. Given voucher asal disetujui di PT A1, when diposting, then voucher PT B1a berstatus Posted tanpa menunggu approval PT B1a dan tampil di Buku Besar PT B1a. Given salah satu voucher dibatalkan, then pasangannya ikut direversal. Given voucher memuat akun atau rekening milik PT lain, when disubmit, then ditolak (ACC-VAL-039). |
| FR-057 | P1 | Penjelajah COA tunggal grup dalam tampilan tree dan tabel, dengan filter node organisasi dan PT, serta slicer dimensi yang memecah saldo satu akun per Project × PT. **D-ORG-17 (Ditetapkan (7 Des 2026, penerapan usulan)):** PT tampil sebagai dimensi laporan yang terisi otomatis dari header voucher (tidak diisi pengguna); COA tunggal dapat difilter per PT, per project, per BU, dan kombinasinya; filter yang sama berlaku di laporan standar FR-028/FR-043 (FD-31). | Given filter dan periode yang sama, when saldo akun di penjelajah dibandingkan dengan Neraca/Laba Rugi, then nilainya sama. Given filter PT C1a + "Sub BU 2.1 - Project C1", when akun 1150 dibuka, then saldo = jumlah GL PT C1a bertanda project C1; given filter BU 2 saja, then saldo = jumlah semua PT dan project di bawah BU 2. Given form voucher, then tidak ada field PT terpisah yang dapat diisi pengguna. Akses mengikuti scope pengguna (FR-044). |
| FR-058 | P1 | Template jurnal: pola baris (akun, project, PT lawan, proporsi) yang dapat dipakai ulang untuk jurnal manual, termasuk alokasi biaya bersama dan transfer kas antar-PT. Jurnal berulang terjadwal tetap P2 (GAP-03). | Given template alokasi Project E2 60/40, when diterapkan pada nominal Rp 50 jt, then terbentuk beban Rp 30 jt dan piutang antar-PT Rp 20 jt di PT C3a, serta pasangan beban Rp 20 jt dan utang antar-PT di PT C3b. |
| FR-059 | P0 | Alur dokumen AR/AP pola ERPNext/Odoo (D-ORG-14): Sales Invoice, Purchase Invoice, dan Payment Entry memposting jurnal berpasangan lengkap, dengan PT dan project diwariskan dari header dokumen. Kepemilikan: SI, PI, dan PE milik **Accounting** (D-OPS-07, Ditetapkan (7 Des 2026, penerapan usulan)); Purchase Receipt (modul Purchase/Stok) mengkredit akun penampung **2150** (aset: 2155), dan PI atas PR mendebit akun penampung tersebut (D-OPS-06). PPN dari parameter CFG-P07 (default 11%), dibaca menurut tanggal pajak (FR-MD-014). Rincian alur operasional di §6.8 dan DOC-18. | Given Sales Invoice DPP Rp 25 jt dengan PPN, when diposting, then Dr Piutang usaha / Cr Pendapatan + Cr PPN keluaran. Given Purchase Receipt PT A1 Rp 3 jt barang stok, when disubmit, then D 1150 / K 2150; when PI atas PR diverifikasi dan diposting, then D 2150 Rp 3 jt + D PPN masukan / K Utang usaha. Given Payment Entry pelunasan, when diposting, then Dr Bank / Cr Piutang dan baris bank tercatat "dalam perjalanan" sampai dicocokkan Treasury Grup (FR-055). |

### 6.8 Modul operasional (Sales, Purchase, Gudang/Stok, Inventory)

Bagian ini adalah **indeks** kebutuhan modul operasional. Deskripsi lengkap, aturan bisnis (BR-OPS-001–030), validasi (OPS-VAL-015–038), SoD (OPS-SOD-01–08), NFR-OPS-01–12, laporan RPT-OPS-01–18, dan **kriteria penerimaan** setiap FR ada di `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18); master data di DOC-19; entitas di DOC-20. Bila ada perbedaan, DOC-18 menjadi acuan rincian, sedangkan prinsip di bawah ini mengikat.

#### 6.8.1 Cakupan

| Modul | Cakupan ringkas | Kebutuhan bisnis |
|---|---|---|
| Master data | Item, UOM, Item Group, Customer, Supplier, Price List, Warehouse, pengaturan per PT, impor dan migrasi GFC | BREQ-019 |
| Sales | Quotation → Sales Order → Delivery Note → Sales Invoice* → Payment Entry*; retur penjualan; harga dan batas kredit. **Setelah go-live, kecuali faktur dan penerimaan (DOC-25 K35)** | BREQ-020 |
| Purchase | Material Request → Supplier Quotation → Purchase Order → Purchase Receipt → Purchase Invoice* → Payment Entry*; belanja langsung; retur pembelian | BREQ-021 |
| Gudang/Stok | Gudang per PT, Stock Entry (penerimaan lain, pemakaian, transfer intra-PT dan antar-PT), opname, saldo awal stok | BREQ-022 |
| Inventory | Valuasi rata-rata bergerak/FIFO, HPP, repost, kartu stok, rekonsiliasi persediaan vs GL | BREQ-023 |
| Integrasi GL | Jurnal perpetual semua dokumen bernilai lewat FD-17, seimbang per project | BREQ-024 |

\* Dokumen milik Accounting (D-OPS-07); kebutuhan akuntansinya juga diatur FR-059.

#### 6.8.2 Prinsip

| ID | Prinsip | Status |
|---|---|---|
| D-OPS-01 | Master data tingkat grup (satu Item/Customer/Supplier untuk semua PT), dapat dibatasi ke PT tertentu | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-02 | Pengaturan per PT sebagai baris anak (akun default, gudang default, akun pihak, batas kredit) | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-03 | Gudang milik satu PT, berbentuk pohon; project tetap dari header dokumen | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-04 | Valuasi rata-rata bergerak default, FIFO per barang sebelum transaksi pertama. Kunci saldo dan valuasi = **item + gudang + project** (BR-OPS-004); perpindahan antar-project dalam gudang yang sama = Stock Entry transfer project dengan akun 1190 | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-05 | Persediaan perpetual: setiap mutasi stok bernilai membentuk jurnal GL lewat FD-17, atomik dan idempotent | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-06 | Purchase Receipt mengkredit akun penampung 2150 (aset: 2155); Purchase Invoice mendebitnya | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-07 | SI, PI, PE milik Accounting; Quotation/SO/DN milik Sales/Stok; MR/PO/PR milik Purchase/Stok | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-08 | Satu dokumen satu PT; PT dan project di header diwariskan ke baris, buku stok, dan GL | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-09 | Perpindahan barang antar-PT = transaksi berpasangan 1130/2140 senilai harga pokok | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-OPS-10 | Master yang sudah dipakai hanya dinonaktifkan; field kunci terkunci | Ditetapkan (7 Des 2026, penerapan usulan) |
| BR-OPS-012 | Dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09; persetujuan terjadi di dokumen. Payment Entry tetap mengikuti aturan approval tipe voucher | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-ORG-17 | PT tampil sebagai dimensi laporan yang terisi otomatis dari header; laporan stok dan laporan GL dapat difilter per PT, project, BU, dan kombinasinya | Ditetapkan (7 Des 2026, penerapan usulan) |
| D-ORG-18 | Pasangan antar-PT (termasuk transfer stok antar-PT FR-ST-007) diposting otomatis tanpa approval di PT lawan; terlihat di buku PT lawan dan dibatalkan berpasangan | Ditetapkan (7 Des 2026, penerapan usulan) |

Akun COA tambahan yang dipakai (default, dapat diubah di workshop COA): 1111 Kas kecil, 1150 Persediaan barang, 1160 Uang muka pembelian, 2150 Barang diterima belum ditagih, 2155 Aset diterima belum ditagih, 2160 Utang penggantian karyawan, 3900 Saldo awal sementara (wajib nol setelah cut-over), 4130 Pendapatan penjualan barang, 5120 HPP barang, 5230 Selisih dan penyesuaian persediaan, 5240 Selisih pembulatan.

#### 6.8.3 Indeks kebutuhan

Prioritas mengikuti DOC-18 (P0 go-live operasional, P1 segera setelah go-live, P2 berikutnya). Kriteria penerimaan: DOC-18 §6; user story US-<seri>-nnn di `User-Story-dan-Kriteria-Uji_DOC-03.md` §I.

**Master data dan impor (FR-MD)**

| ID | Prioritas | Judul singkat |
|---|---|---|
| FR-MD-001 | P0 | Pengelolaan master DOC-19 dengan hak akses dan audit perubahan |
| FR-MD-002 | P0 | Master terpakai hanya dinonaktifkan; field kunci terkunci |
| FR-MD-003 | P0 | Pengambilan default bertingkat (Item Default → Item Group → PT; pihak → kelompok) |
| FR-MD-004 | P0 | Pembatasan PT pada Item, pihak, dan Price List |
| FR-MD-005 | P0 | Impor master CSV dengan mode uji dan semua-atau-tidak |
| FR-MD-006 | P0 | Saldo awal stok via Stock Reconciliation Opening (D 1150 / K 3900) |
| FR-MD-007 | P0 | Migrasi master dan saldo dari GFC dengan laporan duplikasi |
| FR-MD-008 | P1 | Resolusi harga (Pricing Rule → Item Price → price list default) |
| FR-MD-009 | P1 | Customer/Supplier draft oleh pengguna transaksi, aktif setelah disetujui |
| FR-MD-010 | P0 | Biaya awal unit yang sedang dibangun per unit dan Kawasan, tanpa jurnal (DOC-25 K46) |
| FR-MD-011 | P0 | Saldo awal utang, piutang, retensi, dan uang muka vendor per faktur, kontrak, atau orang, termasuk faktur yang dicicil (DOC-25 K49, K63) |
| FR-MD-012 | P0 | Saldo awal yang sama tidak dapat dimuat dua kali; impor yang salah dapat dibatalkan utuh (DOC-25 K57) |
| FR-MD-013 | P0 | Pengaturan operasional per grup, PT, atau project; perubahan yang melonggarkan pemeriksaan disetujui orang kedua, dan setiap pengaturan hanya dapat diubah pengelolanya atau Finance Administrator (DOC-25 K74, K76) |
| FR-MD-014 | P0 | Tarif PPN dan PPh menurut kelas dan masa berlaku, disetujui orang kedua (DOC-25 K75) |

**Sales (FR-SL)**

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** Seluruh FR-SL kecuali FR-SL-009 dan FR-SL-011 dikerjakan setelah go-live; prioritas P0/P1 di tabel ini berlaku untuk rilis itu. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

| ID | Prioritas | Judul singkat |
|---|---|---|
| FR-SL-001 | P1 | Quotation dengan masa berlaku dan konversi ke SO |
| FR-SL-002 | P0 | Sales Order dengan header PT, project, gudang, harga, pajak, jadwal bayar |
| FR-SL-003 | P0 | Validasi header dokumen penjualan (project, gudang, pihak) |
| FR-SL-004 | P0 | Persetujuan harga di bawah price list (`price.override`) |
| FR-SL-005 | P1 | Cek batas kredit per PT |
| FR-SL-006 | P1 | Uang muka pelanggan (2123) dan alokasinya |
| FR-SL-007 | P0 | Delivery Note memotong stok dan membentuk HPP |
| FR-SL-008 | P0 | Batas qty kirim dan pencegahan stok tidak cukup |
| FR-SL-009 | P0 | Sales Invoice (Accounting) dari DN/SO |
| FR-SL-010 | P1 | Sales Invoice dengan update stok (penjualan kounter) |
| FR-SL-011 | P0 | Payment Entry penerimaan dan alokasi ke SI |
| FR-SL-012 | P0 | Retur penjualan (DN retur, credit note) |
| FR-SL-013 | P0 | Penutupan dan pembatalan SO |
| FR-SL-014 | P1 | Pemilihan batch FEFO saat DN |
| FR-SL-015 | P2 | Penjualan antar-PT dengan margin (bergantung opsi OQ-OPS-04) |

**Purchase (FR-PU)**

| ID | Prioritas | Judul singkat |
|---|---|---|
| FR-PU-001 | P0 | Material Request (pembelian/transfer) |
| FR-PU-002 | P0 | Persetujuan MR oleh selain pengaju |
| FR-PU-003 | P0 | Supplier Quotation dan pembanding (P0 sejak 15 Des 2026) |
| FR-PU-004 | P0 | Purchase Order dengan Payment Terms (CBD/COD/TOP, tanpa DP) dan pajak |
| FR-PU-005 | P0 | Kewajiban PO dan MR di atas CFG-PU02, kecuali barang yang sudah dibayar staf (alasan wajib, DOC-25 K85) |
| FR-PU-006 | P0 | Persetujuan PO dua tingkat (SPV Procurement; Kepala Procurement bila ≥ CFG-PU10), tanpa tingkat Dirut (15 Des 2026) |
| FR-PU-007 | P1 | Uang muka kontraktor untuk SPK (1161, kode usulan) dan alokasinya; PO material tanpa DP |
| FR-PU-008 | P0 | Purchase Receipt bertahap dengan foto (D 1150 / K 2150) |
| FR-PU-009 | P0 | Penerimaan barang FIXED_ASSET ke 1210 (penampung 2155) |
| FR-PU-010 | P0 | Purchase Invoice (Accounting) dengan pencocokan tiga arah dan verifikasi |
| FR-PU-011 | P0 | PI jasa/non-stok |
| FR-PU-012 | P0 | Belanja langsung (kas kecil 1111, transfer, atau uang pribadi 2160) |
| FR-PU-013 | P0 | Payment Entry pembayaran bertahap |
| FR-PU-014 | P0 | Retur pembelian (PR retur, debit note) |
| FR-PU-015 | P1 | Penutupan PO dan MR |
| FR-PU-032 | P0 (usulan) | Penyimpanan RAB per project per kategori pekerjaan (DOC-25 K47). FR-PU-016–031 ada di DOC-18 §6.3 |
| FR-PU-033 | P0 (usulan) | Potongan PPh saat membayar kontraktor, dicatat di Payment Entry (DOC-25 K48) |
| FR-PU-034 | P0 | PPN pembelian masuk 1140 hanya bila PT sudah PKP dan ada faktur pajak; selain itu menjadi biaya (DOC-25 K75) |

**Gudang/Stok (FR-ST)**

| ID | Prioritas | Judul singkat |
|---|---|---|
| FR-ST-001 | P0 | Gudang pohon milik satu PT; stok hanya di node daun |
| FR-ST-002 | P0 | Stock Ledger append-only dan STOCK_BALANCE atomik |
| FR-ST-003 | P0 | Stock Entry penerimaan lain |
| FR-ST-004 | P0 | Stock Entry pemakaian operasional |
| FR-ST-005 | P0 | Transfer intra-PT project sama |
| FR-ST-006 | P0 | Transfer intra-PT beda project via 1190 |
| FR-ST-007 | P1 | Transfer antar-PT berpasangan (1130/2140) |
| FR-ST-008 | P2 | Transfer dua langkah lewat gudang transit |
| FR-ST-009 | P0 | Stock Reconciliation (opname) dengan alasan dan persetujuan |
| FR-ST-010 | P1 | Pembekuan gudang, lembar hitung, hitung buta |
| FR-ST-011 | P0 | Pencegahan stok negatif termasuk tanggal sesudahnya |
| FR-ST-012 | P1 | Batch dan kedaluwarsa |
| FR-ST-013 | P1 | Pesan ulang otomatis membentuk MR Draft |
| FR-ST-014 | P1 | Gudang barang pinjaman |
| FR-ST-015 | P2 | Nomor seri |
| FR-ST-016 | P0 | Pembagian pemakaian bahan bangunan ke unit atau Kawasan (DOC-25 K44) |

**Inventory (FR-IN)**

| ID | Prioritas | Judul singkat |
|---|---|---|
| FR-IN-001 | P0 | Valuasi rata-rata bergerak per kunci item + gudang + project |
| FR-IN-002 | P1 | FIFO per barang |
| FR-IN-003 | P0 | HPP saat DN atau SI update stok |
| FR-IN-004 | P0 | Persediaan perpetual: SLE dan jurnal dalam satu transaksi |
| FR-IN-005 | P0 | Penentuan akun persediaan dan HPP/beban bertingkat |
| FR-IN-006 | P0 | Repost transaksi mundur tanggal (jurnal penyesuaian baru) |
| FR-IN-007 | P1 | Selisih harga PI vs PR |
| FR-IN-008 | P0 | Rekonsiliasi nilai persediaan vs GL per PT, akun, project |
| FR-IN-009 | P0 | Kartu stok dan saldo stok dengan drill-down |
| FR-IN-010 | P1 | Laba kotor per barang, pelanggan, project, PT |
| FR-IN-011 | P1 | Umur stok dan barang lambat bergerak |
| FR-IN-012 | P0 | Presisi qty dan nilai |

Jumlah: 66 FR (MD 9, SL 15, PU 15, ST 15, IN 12) — 45 P0, 18 P1, 3 P2.

### 6.9 Bahasa antarmuka dan lokalisasi (multi-bahasa)

Ditetapkan 8 Des 2026 (BREQ-025). Bahasa sumber dan nama resmi semua menu, layar, field, status, dan kunci pesan adalah **bahasa Inggris**; `id-ID` adalah terjemahan. Desain fungsional: FSD FD-42; katalog layar: FSD §4.0. Acuan perilaku: Odoo dan ERPNext (bahasa per pengguna, terjemahan, bahasa cetak per mitra).

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-060 | P0 | Antarmuka tersedia dalam `en-US` dan `id-ID`. Pengguna memilih bahasa di profil; bila tidak memilih, berlaku default tenant (CFG-A07), lalu `en-US`. | Given pengguna memilih `id-ID`, when membuka SCR-40, then judul "Barang" dan menu "Persediaan"; when mengganti ke `en-US`, then tampil "Item" dan "Inventory" tanpa logout dan tanpa perubahan data. |
| FR-061 | P0 | Pesan validasi, peringatan, label status, dan notifikasi (in-app dan email) diterjemahkan; pesan selalu menampilkan kodenya. Audit dan log menyimpan kode pesan dan parameter, bukan teks. | Given penolakan ACC-VAL-014 dialami pengguna `id-ID`, when auditor `en-US` membuka audit trail, then pesan tampil dalam bahasa Inggris dengan kode ACC-VAL-014 yang sama. |
| FR-062 | P0 | Laporan dan ekspor memakai bahasa pengguna yang menjalankannya untuk judul dan kolom; nilai, kode, dan total identik di semua bahasa. Job terjadwal memakai bahasa pembuat job. | Given Trial Balance diekspor oleh pengguna `id-ID` dan `en-US` untuk filter sama, when dibandingkan, then semua angka dan kode sama, hanya judul kolom berbeda. |
| FR-063 | P0 | Katalog terjemahan dikelola per kunci dan dirilis bersama aplikasi; kunci tanpa terjemahan tampil dalam bahasa sumber dan tercatat; rilis ditolak bila cakupan kunci P0 belum 100%. API, kode, dan nama kolom template impor tetap bahasa Inggris. | Given kunci baru tanpa `id-ID`, when pipeline rilis berjalan, then rilis gagal dengan daftar kunci; given kunci hilang di produksi, then teks `en-US` tampil dan log *missing translation* tercatat. |
| FR-064 | P1 | Nama alternatif per bahasa untuk data master tertentu (Account, Item, Item Group, UOM, Payment Terms, Stock Entry Type, Stock Adjustment Reason); nama asli tetap wajib; pencarian berlaku untuk keduanya. Daftar master **Perlu konfirmasi** Finance. | Given akun 4130 bernama "Pendapatan penjualan barang" dengan terjemahan en "Sales revenue – goods", when pengguna `en-US` membuka laporan, then nama terjemahan tampil dan kode 4130 tidak berubah. |
| FR-065 | P1 | Dokumen cetak dan email ke pihak luar (Quotation, Sales Order, Delivery Note, Sales Invoice, Purchase Order) memakai bahasa pihak (`print_locale` Customer/Supplier), default CFG-A09. | Given Customer `CUST-00045` ber-`print_locale = en-US`, when Sales Invoice dicetak oleh pengguna `id-ID`, then dokumen cetak berbahasa Inggris. |

## 7. Aturan bisnis

| ID | Aturan |
|---|---|
| BR-001 | Tenant adalah batas isolasi data dan otorisasi. Tenant ID tidak boleh dipercaya bila hanya berasal dari input klien. |
| BR-002 | Setiap voucher/GL entry terkait tepat satu tenant dan satu Company; seluruh referensi akun, periode, Cost Center, dan nilai dimensi harus valid di scope yang sama. |
| BR-003 | Akun grup hanya digunakan untuk struktur/pelaporan; transaksi hanya boleh dibukukan ke akun posting yang aktif. |
| BR-004 | Voucher hanya boleh diposting jika debit dan kredit seimbang dalam mata uang pembukuan setelah pembulatan menurut parameter *initial setup* (presisi, metode pembulatan, toleransi). Selisih pembulatan dalam batas round-off otomatis hanya boleh dibukukan sistem ke akun round-off Company untuk origin yang diizinkan (FR-037; ERD §8). |
| BR-005 | Mata uang transaksi, nilai tukar, tanggal penetapan kurs, dan perlakuan selisih kurs memerlukan kebijakan eksplisit sebelum multi-currency dinyatakan siap produksi. |
| BR-006 | Voucher posted dan GL entries tidak dihapus atau diubah secara in-place; koreksi dilakukan melalui dokumen koreksi/reversal yang mempertahankan jejak asal. |
| BR-007 | Periode tertutup memblokir posting baru ke periode tersebut. Reopen memerlukan izin khusus, alasan, dan audit trail. Satu pengecualian: jurnal penutup tahun yang disusun sistem (FR-066), selama tahun bukunya belum ditutup. |
| BR-008 | Cost Center dan Accounting Dimensions adalah atribut analitis yang berbeda dari akun COA. Kewajiban dan validitas masing-masing dikonfigurasi; jangan mengasumsikan semua akun memakai semua dimensi. |
| BR-009 | Penonaktifan master mencegah penggunaan baru sesuai aturan, tetapi tidak menghapus label maupun referensi dari transaksi historis. |
| BR-010 | Nomor voucher unik per Company dan dihasilkan dari series per tipe voucher dengan periode reset yang dikonfigurasi (pola ERPNext Naming Series dan Odoo sequence). Nomor diberikan saat posting di dalam transaksi posting sehingga tidak ada celah; draft yang dibatalkan tidak pernah bernomor (FR-039; ERD §9). Default pattern per tipe voucher ditetapkan 7 Des 2026 (CFG-G04). |
| BR-011 | Self-approval, limit persetujuan, dan pemisahan tugas mengikuti kebijakan organisasi; jika diaktifkan, aturan diterapkan konsisten pada UI dan API. |
| BR-012 | Setiap proses otomatis harus memiliki identitas service, source reference, correlation ID, dan jejak hasil yang dapat diaudit. |
| BR-013 | Saldo laporan dihitung hanya dari posting efektif; draft/rejected/cancelled tidak ikut saldo GL. Reversal tercermin sesuai tanggal posting reversal yang sah. |
| BR-014 | Nilai dimensi dan Cost Center harus memenuhi scope Company/tenant serta tanggal efektif jika aturan validitas berbasis tanggal diberlakukan. |
| BR-015 | Setiap Accounting Dimension disimpan sebagai satu kolom key pada baris transaksi dan GL yang mereferensikan record pada master yang telah didefinisikan (pola ERPNext). Satu baris hanya memiliki satu nilai per dimensi; filter laporan memilih nilai dari master tersebut. |
| BR-016 | Data bisnis setiap tenant disimpan pada database tersendiri. Database pusat `erp_master` hanya menyimpan data platform (registri dan rute tenant). Server menentukan database tenant untuk setiap request atau job dari `erp_master`; permintaan atau job tanpa konteks tenant yang sah, atau tenant yang tidak aktif, ditolak. |
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-018 | PT hanya boleh memakai project yang ditugaskan kepadanya pada tanggal posting. |
| BR-019 | Scope ORG_UNIT memberi hak baca laporan saja. Hak transaksi tetap per Company. Pengecualian: (a) rekonsiliasi bank di scope Organisasi (BR-021); (b) DBO (`BU_APPROVER`) menyetujui, serta mengajukan Purchase Request, pengeluaran, dan diskon, untuk BU atau project yang dipegangnya (D-ORG-19, DOC-25 K77). Pengganti sementaranya memegang hak yang sama sampai tanggal berakhirnya, tetapi pengajuannya sendiri tidak disetujui otomatis (DOC-25 K87). Mekanisme sistem untuk (b): modul workflow DOC-24 (OQ-WF-01 ditutup 17 Des 2026, DOC-25 K5). |
| BR-020 | Laporan Project ke atas diberi label "laporan manajemen" sampai eliminasi antar-PT tersedia. |
| BR-021 | Rekonsiliasi semua rekening bank semua PT dilakukan dan ditandatangani oleh role di scope Organisasi. |
| BR-022 | Setiap baris jurnal akun bank wajib memilih rekening dan project yang terdaftar untuk rekening itu. |
| BR-023 | Bila CFG-P06 = Ya, setiap baris jurnal ke akun antar-perusahaan wajib mengisi PT lawan transaksi, dan PT lawan harus berbeda dari PT pencatat. |
| BR-024 | Bahasa tidak memengaruhi data: kode, nilai, validasi, dan hasil posting identik di semua bahasa. Bahasa sumber dan nama resmi menu, layar, field, status, dan pesan adalah bahasa Inggris; bahasa lain hanya terjemahan tampilan. |

## 8. Model data konseptual

| Entitas | Atribut inti yang disarankan | Relasi/kendala |
|---|---|---|
| Tenant | tenant_id, name, status, created_at | Parent pemilik Company, pengguna, konfigurasi, dan transaksi tenant |
| User / Role Assignment | user_id, role_id, tenant_id, company_scope, status | Scope eksplisit; perubahan akses diaudit |
| Company | company_id, tenant_id, legal_name, base_currency, fiscal_calendar, status | Milik satu Tenant; memiliki COA, periode, dan kebijakan accounting |
| Fiscal Year / Period | id, company_id, start_date, end_date, status, closed_at | Rentang tidak tumpang tindih kecuali model kalender mengizinkan; periode memiliki state |
| Account | account_id, company_id, code, name, parent_id, is_group, account_type, status | Struktur pohon per Company; akun posting tidak boleh menjadi parent grup yang salah |
| Cost Center | cost_center_id, company_id, code, name, parent_id, status, effective_dates | Struktur pohon; histori transaksi tetap valid setelah nonaktif |
| Dimension Definition | dimension_id, tenant/company scope, name, value_source, required_rule, status | Definisi konfigurasi; perubahan tercatat dan dapat berlaku per Company |
| Dimension Value | value_id, dimension_id, code, label, parent_id, status, effective_dates | Valid terhadap definisi dan scope; dapat berupa referensi master lain |
| Voucher | voucher_id, tenant_id, company_id, voucher_type, number, document_date, posting_date, status, source_ref | Memiliki baris; unique source/idempotency constraint diperlukan |
| Voucher Line | line_id, voucher_id, account_id, debit, credit, currency, description, cost_center_id | Menyimpan nilai dimensi dan referensi operasional sesuai desain; debit/kredit tervalidasi |
| Dimension Assignment | Kolom `<fieldname>` per dimensi pada Voucher Line dan GL Entry | Satu nilai per dimensi per baris (BR-015); kolom dibuat otomatis (FR-038) |
| GL Entry | gl_entry_id, tenant_id, company_id, voucher_id, line_id, account_id, posting_date, amount, dimensions | Immutable setelah posting; digunakan sebagai sumber laporan dan saldo |
| Approval Action | action_id, voucher_id, actor_id, action, timestamp, comment | Append-only; merekam penolakan, persetujuan, delegasi sesuai kebijakan |
| Audit Event | event_id, tenant_id, actor/service, entity, action, before/after, timestamp, correlation_id | Tidak dapat diedit oleh pengguna bisnis; akses audit dikontrol |
| Integration Message | message_id, source_system, source_ref, idempotency_key, status, correlation_id, error | Menangani retry dan rekonsiliasi integrasi |

### 8.1 Catatan desain data

- Nominal disimpan dengan skala tetap `decimal(24,6)` (kurs `decimal(24,9)`); presisi dan pembulatan efektif ditentukan parameter initial setup (FR-037). Floating-point tidak digunakan untuk nominal.
- Model data logis lengkap terdapat pada `Model-Data-Accounting_DOC-06.md`.
- Definisi dimensi perlu mendukung tipe nilai yang terkontrol dan validasi referensi, bukan hanya teks bebas.
- Jika satu baris GL dapat memiliki lebih dari satu nilai untuk dimensi tertentu, aturan alokasi dan dampaknya terhadap total harus didefinisikan terlebih dahulu.
- Saldo tersimpan/materialized boleh digunakan untuk performa, tetapi harus dapat direkonsiliasi dengan GL entries yang menjadi sumber kebenaran.
- Retensi audit, lampiran, dan pesan integrasi perlu ditetapkan berdasarkan regulasi dan kebijakan perusahaan.

## 9. Kebutuhan nonfungsional

Target angka berikut adalah **baseline usulan**, bukan SLA yang telah disetujui.

| ID | Area | Kebutuhan/target usulan | Cara verifikasi |
|---|---|---|---|
| NFR-001 | Keamanan tenant | Seluruh endpoint, query, job background, export, cache, dan file harus menerapkan tenant scope; kegagalan validasi bersifat deny-by-default. | Uji akses lintas tenant pada API, UI, job, laporan, dan file; tidak boleh ada data bocor. |
| NFR-002 | Otorisasi | Hak akses diperiksa server-side pada setiap operasi; least privilege dan pemisahan tugas dapat dikonfigurasi. | Uji role/scope positif dan negatif termasuk direct API invocation. |
| NFR-003 | Auditabilitas | Perubahan konfigurasi dan aksi penting pada voucher, approval, posting, close/reopen, dan akses dukungan mencatat actor, waktu, objek, hasil, alasan, dan correlation ID. | Sampling event audit dan uji kelengkapan field wajib. |
| NFR-004 | Integritas | Posting adalah transaksi atomik; tidak boleh ada saldo/GL parsial atau ganda pada kegagalan maupun retry. | Uji fault injection, retry, concurrency, serta rekonsiliasi voucher terhadap GL. |
| NFR-005 | Ketersediaan | Target awal layanan 99,9% per bulan diusulkan untuk diskusi; pengecualian maintenance dan dependency perlu didefinisikan. | Monitoring ketersediaan dan pelaporan sesuai SLA yang disepakati. |
| NFR-006 | Performa | Target awal: P95 operasi baca umum <= 2 detik dan P95 posting voucher sederhana <= 3 detik pada beban yang disepakati, tidak termasuk dependency eksternal. | Load test dengan profil transaksi dan data representatif. |
| NFR-007 | Skalabilitas | Sistem harus dapat meningkatkan kapasitas API, antrean integrasi, dan pembuatan laporan tanpa melanggar isolasi tenant. | Load test pertumbuhan tenant, Company, akun, baris voucher, dan konkurensi. |
| NFR-008 | Konsistensi laporan | Total laporan keuangan harus konsisten dengan GL untuk filter, cutoff, status posting, mata uang, dan kebijakan pembulatan yang sama. | Uji rekonsiliasi Trial Balance, GL, P&L, dan Balance Sheet pada dataset referensi. |
| NFR-009 | Keandalan | Job/asynchronous integration memiliki retry terbatas, dead-letter/failed state yang dapat dipantau, dan prosedur replay idempotent. | Uji gangguan downstream dan verifikasi tidak ada duplikasi. |
| NFR-010 | Privasi dan enkripsi | Data sensitif dienkripsi saat transit dan saat tersimpan sesuai standar platform; secret tidak disimpan dalam log atau dokumen transaksi. | Review konfigurasi, uji TLS, dan pemindaian log. |
| NFR-011 | Backup dan pemulihan | RPO/RTO ditetapkan bersama pemilik layanan; backup mencakup data, konfigurasi, dan metadata integrasi yang diperlukan. | Uji restore berkala dan catat hasil terhadap RPO/RTO yang disepakati. |
| NFR-012 | Retensi | Retensi transaksi dan audit mengikuti kebijakan hukum/kontrak tenant; penghapusan data tidak boleh merusak kewajiban audit. | Uji kebijakan retensi dan proses legal hold/ekspor bila berlaku. |
| NFR-013 | Observabilitas | Log terstruktur, metric, trace/correlation ID, dan alert tersedia untuk posting gagal, backlog, latency, serta error integrasi. | Uji dashboard dan alert melalui skenario kegagalan. |
| NFR-014 | Usability | Error validasi menyebut field/baris yang bermasalah dan tindakan koreksi; workflow tidak bergantung pada kode error internal. | Uji penerimaan dengan pengguna Finance dan Service Desk. |
| NFR-015 | Aksesibilitas/lokalisasi | Format tanggal, angka, mata uang, zona waktu, bahasa, dan aksesibilitas UI ditetapkan sebagai kemampuan platform; tampilan tidak mengubah nilai pembukuan. Bahasa antarmuka dirinci di FR-060–FR-065 dan NFR-019. | Uji locale dan konsistensi nilai input, tampilan, ekspor, dan laporan. |
| NFR-016 | Maintainability | Penambahan Accounting Dimension dan aturan validasi umum tidak memerlukan perubahan kode aplikasi atau rilis. Perubahan skema yang diperlukan (kolom dimensi) dibuat otomatis oleh sistem, transaksional, dan teraudit. | Uji menambah dimensi baru melalui administrasi/API pada database tenant uji, lalu memakainya pada voucher dan laporan tanpa deployment. |
| NFR-017 | Keamanan scope organisasi | Filter baris berdasarkan scope ORG_UNIT diterapkan di server untuk layar, API, ekspor, dan job. Kegagalan bersifat *deny-by-default*. | Uji akses negatif ke node atas dan node saudara lewat UI, API, ekspor, dan job. |
| NFR-018 | Performa laporan berjenjang | Laporan tingkat Organisasi dengan seluruh PT memenuhi target NFR-006 (P95 ≤ 2 detik) memakai saldo agregat per project, atau dialihkan ke ekspor. | Load test laporan Organisasi dengan jumlah PT dan project sesuai target Q-013. |
| NFR-019 | Internasionalisasi | Semua teks antarmuka memakai kunci terjemahan (tanpa teks hard-coded); cakupan kunci P0 100% untuk `en-US` dan `id-ID`; tata letak tetap terbaca bila teks terjemahan 30% lebih panjang; UTF-8 di semua lapisan. | Lint teks hard-coded di CI; laporan cakupan terjemahan per rilis; uji pseudo-locale untuk panjang teks; uji tampilan kedua bahasa pada layar P0. |

## 10. Integrasi dan dependensi

### 10.1 Kontrak integrasi yang dibutuhkan

Setiap modul operasional ERP setidaknya mengirim:

- tenant dan Company yang telah diverifikasi;
- source system, tipe dokumen, ID dokumen, dan versi skema;
- tanggal dokumen dan tanggal posting yang diminta;
- baris debit/kredit atau instruksi pemetaan yang disetujui;
- akun, mata uang/nilai tukar jika berlaku, Cost Center, dan Accounting Dimensions;
- idempotency key, correlation ID, serta metadata untuk penelusuran.

Respons Accounting setidaknya memuat:

- status diterima, gagal validasi, pending approval, posted, rejected, atau gagal teknis;
- voucher ID/nomor dan GL reference jika sudah terbentuk;
- kode kesalahan yang stabil dan pesan aman untuk pengguna;
- correlation ID dan instruksi retry yang tidak menimbulkan posting ganda.

### 10.2 Dependensi lintas modul

| Dependensi | Pemilik data yang disarankan | Kontrak yang harus disepakati |
|---|---|---|
| Tenant/Identity/Access Management | Platform | Identitas tenant, pengguna, role, Company scope, autentikasi layanan |
| Sales dan Billing | Sales (Quotation, SO, DN); SI dan PE milik Accounting (D-OPS-07) | Pendapatan, HPP saat DN, piutang, PPN CFG-P07, project dari header (DOC-18 §8) |
| Procurement dan AP | Purchase (MR, PO, PR); PI dan PE milik Accounting (D-OPS-07) | Penerimaan ke 2150/2155, pencocokan tiga arah, utang, uang muka kontraktor 1161 (kode usulan), belanja langsung (DOC-18 §8) |
| Inventory dan Gudang | Gudang/Stok dan Inventory (core monolith yang sama, D-ORG-10) | Valuasi rata-rata bergerak per item + gudang + project, HPP, penyesuaian 5230, repost, rekonsiliasi persediaan vs GL (DOC-18 §8, FR-IN-008) |
| Payroll | Payroll | Ringkasan jurnal payroll, komponen biaya, kewajiban, dimensi |
| Fixed Assets | Fixed Assets/Accounting | Akuisisi, depresiasi, disposal, akun dan periode |
| Banking/Payments | Banking/Payments | Payment, bank statement, biaya, settlement, rekonsiliasi |
| Reporting/Data Platform | Platform/Data | Semantik saldo, cutoff posting, tenant scope, freshness, export |

## 11. Skenario alternatif dan kondisi gagal

1. **Tenant/Company tidak valid:** permintaan ditolak; tidak ada draft atau GL entry; error dicatat dengan correlation ID.
2. **Periode tertutup:** submit/posting ditolak; pengguna diarahkan ke proses reopen atau periode koreksi sesuai kebijakan.
3. **Akun/dimensi/nonaktif atau di luar scope:** validasi menunjukkan baris dan referensi yang tidak valid.
4. **Jurnal tidak seimbang:** voucher tetap draft; sistem menampilkan selisih dan tidak mengubah GL.
5. **Approver menolak:** status menjadi Rejected, komentar/alasan dicatat, dan pembuat dapat memperbaiki/mengajukan ulang sesuai workflow.
6. **Koneksi terputus sesudah permintaan posting:** klien dapat mencari status menggunakan idempotency key; retry tidak membuat posting kedua.
7. **Dua pengguna memposting voucher bersamaan:** hanya satu posting efektif; permintaan lain menerima status terbaru atau konflik yang dapat ditangani.
8. **Perubahan master setelah transaksi historis:** transaksi historis tetap menyimpan referensi dan tampilan yang dapat ditelusuri; master tidak dihapus secara cascading.
9. **Impor saldo awal sebagian gagal:** baris gagal diidentifikasi; batch tidak diposting setengah jalan kecuali partial commit disetujui secara eksplisit.
10. **Pengguna kehilangan akses saat sesi berjalan:** operasi berikutnya ditolak berdasarkan hak terbaru; data yang sudah dimuat tidak boleh membuka akses API tambahan.
11. **Laporan besar melewati batas waktu:** sistem memberi status proses/ekspor yang dapat dipantau, bukan hasil terpotong tanpa peringatan.
12. **Downstream gagal:** pesan disimpan dalam status gagal/retry; operasi tidak dinyatakan berhasil sebelum status akuntansi terkonfirmasi.

## 12. Kriteria penerimaan tingkat sistem

1. **Isolasi tenant:** seluruh skenario lintas tenant pada API, pencarian, laporan, ekspor, lampiran, cache, dan background job ditolak tanpa kebocoran data.
2. **Integritas jurnal:** semua voucher yang berhasil diposting memiliki total debit = total kredit sesuai presisi kebijakan; setiap kegagalan tidak menghasilkan GL parsial.
3. **Idempotency:** retry terhadap permintaan sumber yang sama tidak menggandakan voucher maupun GL entries.
4. **Dimensi konfigurabel:** administrator dapat menambahkan satu dimensi baru pada Company uji, menetapkan required/optional, lalu memakainya pada voucher dan laporan tanpa perubahan kode khusus nama dimensi.
5. **Cost Center:** hierarki dapat dibuat; laporan dapat diringkas per parent/child sesuai aturan; nilai nonaktif tidak dapat digunakan pada transaksi baru tetapi tetap terlihat pada histori.
6. **Periode:** posting ke periode tertutup ditolak; reopen oleh role berwenang memerlukan alasan dan terekam; setelah reopen, tindakan tetap dapat diaudit.
7. **Koreksi:** voucher posted tidak dapat diedit/dihapus; reversal mengacu pada voucher asal dan dampak periode terlihat secara eksplisit.
8. **Rekonsiliasi laporan:** Trial Balance seimbang dan angka P&L/Balance Sheet dapat di-drill-down ke GL dan voucher untuk filter yang sama.
9. **Segregation of duties:** pengguna yang membuat voucher tidak dapat menyetujui voucher tersebut apabila aturan self-approval dinonaktifkan.
10. **Keterlacakan integrasi:** dari source document dapat ditemukan status accounting, voucher, GL reference, dan error/retry dengan correlation ID.

## 13. Asumsi, risiko, dan pertanyaan terbuka

### 13.1 Asumsi baseline

- **A-001:** Tenant adalah pelanggan/organisasi dan dapat memiliki beberapa Company.
- **A-002:** Company merupakan unit pembukuan independen dengan COA, mata uang dasar, fiscal year, dan periode sendiri.
- **A-003:** Modul Accounting adalah pencatat GL utama; modul operasional mengirim transaksi sumber melalui kontrak integrasi.
- **A-004:** Cost Center dan Accounting Dimensions dibutuhkan sebagai dimensi analisis yang dapat dikonfigurasi, tetapi bukan pengganti COA.
- **A-005:** Posting harus menjaga jejak audit dan tidak menghapus transaksi posted.
- **A-006:** Pola ERPNext digunakan sebagai referensi konsep, bukan sebagai syarat menyalin seluruh fitur, data model, atau perilaku produk.
- **A-007:** Baseline P0 berfokus pada GL, jurnal, konfigurasi, tenant boundary, dimensi, Cost Center, laporan dasar, dan integrasi minimum.

### 13.2 Pertanyaan terbuka yang perlu dijawab sebelum desain rinci

| ID | Pertanyaan | Dampak keputusan |
|---|---|---|
| Q-001 | **Terjawab (D-ORG-01, D-ORG-09):** satu tenant untuk seluruh organisasi; PT = Company; BU/Project adalah struktur manajemen (tingkat Sub BU dihapus, D-ORG-16) di dalam tenant. | Menentukan batas data, hierarki organisasi, reporting, dan akses lintas Company. |
| Q-002 | **Terjawab (D-02, diganti DOC-25 K28 19 Des 2026):** satu database per tenant + `erp_master`, aplikasi monolith. Sisa: berapa database tenant per server PostgreSQL dan batas koneksi per database (QD-014 pada ERD). | Menentukan arsitektur, operasi, risiko, biaya, backup, serta strategi pengujian isolasi. |
| Q-003 | Negara/yurisdiksi dan standar akuntansi apa yang wajib didukung pada rilis pertama? | Menentukan kalender, pajak, format laporan, nomor dokumen, retensi, dan compliance. |
| Q-004 | Apakah targetnya single-currency atau multi-currency? Jika multi-currency, bagaimana kurs, revaluation, realized/unrealized FX? **Rounding terjawab (QD-003):** parameter initial setup (FR-037). | Berdampak pada model GL, saldo mata uang, jurnal selisih, laporan, dan rekonsiliasi. |
| Q-005 | **Sebagian terjawab:** rekonsiliasi bank masuk modul ini (FR-045–FR-047). Alur AR/AP mengikuti pola ERPNext/Odoo (D-ORG-14, FR-059). Kepemilikan **diputuskan D-OPS-07** (Ditetapkan (7 Des 2026, penerapan usulan)): Sales Invoice, Purchase Invoice, dan Payment Entry milik Accounting; Purchase Receipt milik Purchase/Stok dan memakai akun penampung 2150 (aset 2155, D-OPS-06). PPN = parameter CFG-P07 default 11% (OQ-IKG-05 ditutup). Modul Sales/Purchase/Inventory diindeks di §6.8. Sisa: modul pajak lengkap (e-Faktur/Coretax; format NPWP/NITKU sudah ditetapkan 16 Des 2026), register aset tetap, budgeting, dan konsolidasi statutory. | Menentukan batas tanggung jawab, skema data, roadmap, dan integrasi. |
| Q-006 | **Sebagian terjawab (FD-09, BR-011):** approval hanya untuk tipe voucher yang `perlu approval = Ya`; limit lewat alur persetujuan SCR-59 (nilai, akun, dimensi, langkah, role approver). Sisa: delegasi approver, yang baru berupa usulan (SCR-60 Approval Delegation, P1, DOC-24 D-WF-01). Pertanyaan semula: apakah workflow approval wajib untuk semua jurnal atau hanya jurnal tertentu? Bagaimana limit dan delegasi approver? | Menentukan state machine, kontrol fraud, dan segregation of duties. |
| Q-007 | **Terjawab (FDD-12, R-05.4, BR-015):** kewajiban Cost Center ditentukan per akun (REQUIRED / OPTIONAL / NOT_ALLOWED); akun Laba Rugi default wajib, akun neraca default opsional. Satu baris memiliki satu Cost Center (kolom tetap `cost_center_id`) dan satu nilai per dimensi. Pertanyaan semula: apakah Cost Center wajib untuk seluruh akun, akun tertentu, atau transaksi tertentu? Apakah setiap baris hanya boleh memiliki satu Cost Center? | Menentukan validasi posting dan model alokasi. |
| Q-008 | **Sebagian terjawab (D-01):** nilai dimensi berasal dari master yang telah didefinisikan dan satu baris memiliki satu nilai per dimensi (BR-015). Sisa: daftar dimensi awal, master yang boleh dirujuk, dan batas jumlah dimensi aktif. | Menentukan model konfigurasi, referential integrity, dan pelaporan. |
| Q-009 | **Terjawab (D-ORG-09):** COA grup seragam untuk semua PT, dengan akun lokal yang wajib dipetakan ke akun grup. PT baru disalin dari template grup (FR-049). | Menentukan provisioning, governance, dan konsolidasi. |
| Q-010 | **Terjawab (QD-005):** pola ERPNext/Odoo — series per Company + tipe voucher, reset per fiscal year/bulan, nomor diberikan saat posting tanpa celah (BR-010, FR-039). Default pattern per tipe voucher, termasuk reversal (`RV`), ditetapkan 7 Des 2026 (CFG-G04). | Menentukan numbering service dan audit. |
| Q-011 | **Terjawab (CFG-B08, 7 Des 2026, penerapan usulan):** backdating dalam periode OPEN diizinkan dengan peringatan. Pertanyaan semula: apakah transaksi bertanggal mundur diperbolehkan? Siapa yang dapat mengubah tanggal posting, dan bagaimana backdating setelah tutup buku? | Menentukan kontrol periode dan audit. |
| Q-012 | **Sebagian terjawab:** laporan manajemen multi-Company dibutuhkan (FR-043). Eliminasi tidak di fase pertama (D-ORG-04), penanda antar-PT dicatat sejak awal (FR-048). Sisa: kapan eliminasi dan currency translation dibutuhkan. | Menentukan struktur grup dan proses closing tambahan. |
| Q-013 | Berapa target tenant, Company per tenant, transaksi harian, puncak posting, ukuran GL, dan SLA? | Menentukan kapasitas, performa, strategi partitioning, dan target NFR final. |
| Q-014 | Berapa RPO/RTO, retensi audit/lampiran, dan kewajiban ekspor/penghapusan data? | Menentukan backup, disaster recovery, serta lifecycle data. |
| Q-015 | **Terjawab (Solution Blueprint T6, menutup QD-008; Ditetapkan (7 Des 2026, penerapan usulan)):** saldo ringkasan (ACCOUNT_BALANCE; untuk stok STOCK_BALANCE) diperbarui **sinkron dalam transaksi posting**; GL_ENTRY tetap sumber kebenaran dan saldo ringkasan harus dapat direkonsiliasi ke GL. Laporan besar boleh dari snapshot/ekspor dengan waktu data ditampilkan (D-ORG-11, NFR-018). | Menentukan strategi performa dan konsistensi laporan. |
| Q-016 | Bagaimana saldo awal dan migrasi transaksi historis harus ditangani, termasuk cutover, rekonsiliasi, dan sign-off? | Menentukan alat migrasi, kontrol, dan penerimaan go-live. |

### 13.3 Risiko utama

- Batas tenant yang tidak konsisten pada job, export, cache, atau integrasi dapat menyebabkan kebocoran data lintas pelanggan.
- Dimensi yang terlalu fleksibel tanpa validasi dan governance dapat menghasilkan laporan yang tidak konsisten.
- Definisi scope Tenant, Company, dan grup legal yang kabur dapat mengakibatkan desain akses dan konsolidasi yang salah.
- Tanpa keputusan yurisdiksi dan multi-currency, kebutuhan pajak, laporan statutory, kurs, serta penutupan belum dapat dianggap lengkap.
- Integrasi source-to-ledger tanpa idempotency dan rekonsiliasi berisiko menghasilkan duplikasi atau transaksi hilang.
- Performa laporan historis dapat menurun seiring pertumbuhan GL; kebutuhan agregasi harus menjaga rekonsiliasi ke sumber.

## 14. Rekomendasi implementasi dan langkah berikutnya

1. **Validasi domain:** jawab Q-001 sampai Q-008 terlebih dahulu karena memengaruhi model data, akses, dan ruang lingkup.
2. **Setujui boundary arsitektur:** tetapkan Tenant–Company–COA–Cost Center–Dimension dan pemilik data tiap master.
3. **Definisikan policy pack akuntansi:** mata uang, periode, pembulatan, tanggal posting, reversal, saldo awal, approval, dan close/reopen.
4. **Rancang kontrak ledger:** tentukan voucher schema, GL posting contract, idempotency key, error model, event/API, dan mekanisme rekonsiliasi.
5. **Bangun baseline P0:** isolasi tenant dan otorisasi, Company, COA, periode, Cost Center/Dimensions, jurnal, workflow dasar, GL immutable, audit, serta laporan inti.
6. **Uji kontrol sebelum uji fitur luas:** prioritaskan pengujian lintas tenant, posting atomik, retry, concurrent posting, periode tertutup, dan reversal.
7. **Lakukan prototype dengan pengguna Finance:** validasi alur jurnal, hierarki COA/Cost Center, kebutuhan dimensi, dan drill-down laporan menggunakan skenario nyata.
8. **Susun backlog implementasi:** pecah FR P0 menjadi epik dan cerita pengguna setelah pertanyaan terbuka utama disetujui oleh Product Owner, Finance, Security, dan Architecture.

### Definition of Ready untuk desain teknis

- Tenant dan Company boundary disetujui.
- Yurisdiksi/standar akuntansi rilis pertama dan batas compliance diketahui.
- Strategi currency, pembulatan, fiscal calendar, serta period close ditetapkan.
- Pemilik COA, Cost Center, dan sumber nilai Accounting Dimension ditetapkan.
- Aturan approval, koreksi, saldo awal, dan source-of-truth GL disetujui.
- Target skala, SLA, RPO/RTO, serta retensi memiliki nilai yang disepakati.
- API/event serta penanganan idempotency dan rekonsiliasi disepakati bersama tim modul ERP terkait.
