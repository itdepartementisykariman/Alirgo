# Functional Specification Document (FSD) / Solution Design

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Product Owner, Finance, dan Engineering |
| Versi | 0.61 |
| Tanggal | 31 Desember 2026 |
| Penyusun | Functional Consultant (draft) |
| Sumber | `Kebutuhan-Bisnis_DOC-01.md`, `Kebutuhan-Sistem-Accounting_DOC-02.md`, `User-Story-dan-Kriteria-Uji_DOC-03.md`, `Alur-Proses-Lama-dan-Baru_DOC-05.md`, `Model-Data-Accounting_DOC-06.md`, `Diagram-Sistem-Lengkap_DOC-07.md`, `Struktur-Organisasi_DOC-13.md`, `Penyelarasan-Mockup_DOC-16.md`, `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), `Katalog-Master-Data_DOC-19.md` (DOC-19), `Model-Data-Operasional_DOC-20.md` (DOC-20) |
| Dokumen turunan | `Buku-Kerja-Konfigurasi_DOC-10.md`, `SOP-dan-Panduan-Pengguna_DOC-11.md`; `UAT-Test-Scripts.md` (ditunda, kolom "Area UAT" di §11 menjadi acuan penyusunannya) |

> FSD ini menerjemahkan kebutuhan bisnis dan sistem menjadi desain fungsional solusi: peran, navigasi, layar, aturan, validasi, integrasi, dan laporan. Desain layar bersifat fungsional (field, aksi, aturan), bukan desain visual. Keputusan yang belum disetujui ditandai **Perlu konfirmasi**.

## 1. Pendahuluan

### 1.1 Tujuan

1. Menjadi acuan tunggal bagi tim build untuk perilaku fungsional modul Accounting.
2. Menjadi dasar Configuration Workbook, UAT Test Scripts, dan SOP/User Manual.
3. Menetapkan identitas bersama: kode role dan permission, ID layar, kode pesan validasi, dan ID parameter konfigurasi.

### 1.2 Ruang lingkup

| Dalam cakupan (P0/P1) | Di luar cakupan baseline |
|---|---|
| Konteks tenant, user, role, akses dukungan | Pajak lanjutan (e-Faktur, pelaporan SPT) dan e-invoicing; tarif PPN dasar tetap dalam cakupan lewat CFG-P07 (R-33.2) |
| Initial setup presisi/pembulatan, Company, fiscal year, periode | Fixed assets, budgeting |
| COA, Cost Center, Accounting Dimension, filter dimensi | Konsolidasi statutory dan eliminasi antar-PT (D-ORG-04) |
| Tipe voucher, series penomoran, aturan approval | Multi-currency dan revaluasi FX |
| Voucher manual, approval, posting, reversal, lampiran, template jurnal (FD-32) | Jurnal berulang (recurring) otomatis (lihat GAP-03) |
| Impor saldo awal | Jurnal penutup akhir tahun otomatis saat go-live; menyusul sebagai P1 (FR-066, DOC-25 K78) |
| Tutup/reopen periode dengan checklist | Laporan statutory per negara |
| GL, Trial Balance, Laba Rugi, Neraca, Arus Kas, analisis dimensi, ekspor | |
| API integrasi, monitor pesan, rekonsiliasi, audit trail | |
| Struktur organisasi berjenjang (Organisasi → BU → Project → sub-project), penugasan PT–Project, inisiasi PT dari template | |
| Laporan manajemen berjenjang lintas PT dengan scope baca per node | |
| Rekening bank per PT (termasuk rekening bersama lintas project), impor rekening koran, pencocokan, rekonsiliasi bank di tingkat Organisasi | |
| Parameter grup (CFG-P01–P07), penanda transaksi antar-PT | |
| AR/AP subledger lewat dokumen Sales Invoice, Purchase Invoice, dan Payment Entry (FD-33, FD-35, FD-36) | |
| Modul operasional: master data operasional, penjualan, pembelian, belanja langsung, mutasi stok, opname, valuasi dan laporan inventory, integrasi perpetual ke GL (FD-34–FD-41); penjualan unit properti (FD-45–FD-47); anggaran proyek (FD-48); Voucher Pengeluaran dan jenis biaya (FD-43, FD-44) | |
| Pengaturan alur persetujuan semua dokumen (FD-49) | |

### 1.3 Konvensi ID

| Prefix | Arti | Didefinisikan di |
|---|---|---|
| FD-xx | Desain fungsional per area | FSD §5 |
| SCR-xx | Layar (nama resmi bahasa Inggris) | FSD §4.0 (katalog), §4.1 (menu) |
| ACC-VAL-xxx | Pesan validasi/error | FSD §6 |
| OPS-VAL-xxx | Pesan validasi modul operasional | DOC-19 §5, DOC-18 §9; ringkas di FSD §6 |
| FDD-xx | Keputusan desain fungsional | FSD §2.3 |
| SOD-xx | Aturan segregation of duties | FSD §3.4 |
| CFG-xxx | Parameter konfigurasi | Configuration Workbook |
| UAT-<AREA>-xx | Skenario uji UAT | UAT Test Scripts |
| SOP-xx | Prosedur operasional | SOP/User Manual |
| GAP-xx | Celah/isu terbuka desain | FSD §12 |
| ACC-WARN-xxx | Pesan peringatan (tidak memblokir) | FSD §6 |
| D-ORG-xx | Keputusan struktur organisasi berjenjang | `Struktur-Organisasi_DOC-13.md` §1A |
| D-OPS-xx | Keputusan modul operasional (master data, Sales, Purchase, Stock, Inventory) | `Katalog-Master-Data_DOC-19.md` (DOC-19) §1 |
| OPS-SOD-xx | Aturan SoD modul operasional | `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18) §10.1; ringkas di FSD §3.4 |

Kode area UAT: `TEN` tenant dan akses, `SET` initial setup/Company/periode, `MST` COA dan Cost Center, `DIM` dimensi, `NUM` penomoran, `VCH` voucher, `APR` approval, `PST` posting/reversal, `OB` saldo awal, `CLS` tutup periode, `RPT` laporan dan ekspor, `INT` integrasi, `AUD` audit, `ORG` struktur organisasi, penugasan PT–Project, dan laporan berjenjang, `BNK` rekening bank, rekening koran, dan rekonsiliasi, `PROP` penjualan unit properti ([Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md) §10), `E2E` end-to-end.

## 2. Ringkasan solusi

### 2.1 Gambaran

Modul Accounting adalah bagian dari aplikasi ERP monolith. Setiap tenant memiliki database sendiri (DOC-06 §3, MT-02); Company adalah entitas pembukuan di dalam tenant. Pada organisasi berjenjang, seluruh organisasi adalah satu tenant, setiap **PT** (badan hukum) adalah satu Company, sedangkan **Bisnis Unit dan Project** (termasuk sub-project) adalah hierarki manajemen (D-ORG-16). Project menjadi dimensi wajib di setiap baris jurnal sehingga laporan dapat disusun per Project dan dijumlahkan ke atas lintas PT (D-ORG-01). Semua transaksi, baik manual maupun dari modul operasional ERP, melewati **satu jalur**: draft → validasi → approval (bila berlaku) → posting → GL immutable. Arsitektur komponen ada pada `Diagram-Sistem-Lengkap_DOC-07.md` CMP-01, model data pada `Model-Data-Accounting_DOC-06.md`.

### 2.2 Prinsip desain fungsional

| ID | Prinsip |
|---|---|
| DP-01 | Konfigurasi wajib lengkap sebelum transaksi: initial setup, Company aktif, fiscal year, periode, akun round-off, dan series default. |
| DP-02 | Satu jalur posting untuk semua sumber; voucher integrasi tunduk pada validasi yang sama dengan voucher manual. |
| DP-03 | GL tidak pernah diedit; koreksi selalu melalui reversal atau voucher koreksi. |
| DP-04 | Setiap error menyebut field/baris dan tindakan perbaikan (NFR-014). |
| DP-05 | Konteks tenant dan Company ditentukan server; UI hanya menampilkan pilihan yang diizinkan. |
| DP-06 | Pola ERPNext untuk dimensi, round-off, dan naming series; pola Odoo untuk penomoran saat posting. |
| DP-07 | Aksi sensitif (approve, post, reversal, close, reopen, ubah presisi) selalu tercatat di audit trail beserta alasan bila diwajibkan. |
| DP-08 | Perilaku core accounting mengikuti ERPNext/Odoo sebagai acuan standar industri (D-ORG-10). Bila spesifikasi ini tidak mengatur suatu perilaku akuntansi, perilaku lazim ERPNext/Odoo dipakai sebagai acuan awal dan dicatat sebagai keputusan. Aplikasi tetap monolith custom, bukan kustomisasi ERPNext/Odoo. |

### 2.3 Keputusan desain

Keputusan stakeholder yang sudah ditetapkan:

| ID | Keputusan | Dampak fungsional |
|---|---|---|
| D-01 | Dimensi pola ERPNext: kolom key ke master, filter seperti tag | Grid voucher dan filter laporan menampilkan satu kolom/filter per dimensi aktif (FD-06, FD-08, FD-15) |
| D-02 | ~~Satu database, schema per tenant, monolith~~ **Diganti 19 Des 2026 (DOC-25 K28)**: satu database per tenant + `erp_master`, tetap monolith (DOC-06 §3, MT-01–MT-10) | Login menentukan tenant; tidak ada pemilih tenant di UI (FD-01) |
| QD-003 | Presisi dan pembulatan sebagai parameter initial setup | Setup Wizard wajib diselesaikan sebelum posting (FD-02) |
| QD-005 | Penomoran pola ERPNext/Odoo | Nomor final muncul saat posting; draft memakai referensi sementara (FD-07) |
| D-ORG-01 | PT = badan hukum (Company) dengan rekening dan pajak sendiri; BU/Project = unit manajemen (tingkat Sub BU dihapus oleh D-ORG-16) | Project dimensi wajib; laporan berjenjang lintas PT (FD-22, FD-28) |
| D-ORG-02 | Rekening bank boleh dipakai beberapa project dengan pencatatan per project | Skema rekening bersama, pemindahan dana antar-project (FD-25) |
| D-ORG-03 | Rekonsiliasi semua rekening di tingkat Organisasi | Role `GROUP_TREASURY` (FD-26, FD-27) |
| D-ORG-04 | Tanpa eliminasi antar-PT di fase pertama | Laporan Project ke atas berlabel "Laporan manajemen, belum dieliminasi antar-PT" (FD-28) |
| D-ORG-05 | PT dipilih bebas per project baru | Inisiasi PT dari template dan penugasan PT–Project (FD-22, FD-23) |
| D-ORG-06 | Pemisahan tugas rekonsiliasi sebagai parameter | CFG-P01–P03, SOD-08, SOD-09 (FD-24) |
| D-ORG-07 | Peringatan saldo project mendekati negatif | ACC-WARN-001/002, blokir opsional CFG-P05 (FD-25) |
| D-ORG-08 | Penanda transaksi antar-PT sejak awal | CFG-P06, ACC-VAL-036 (FD-08, FD-17) |
| D-ORG-09 | Usulan default untuk pertanyaan tersisa diterima | Finance PT melihat seluruh project PT-nya; mutasi di luar scope disamarkan; impor CSV per bank; COA grup seragam (FD-23, FD-26, FD-28) |
| D-ORG-10 | Monolith custom; ERPNext/Frappe dan Odoo sebagai acuan perilaku; modul inti ERP (Sales, Purchase, Item/Inventory, dsb.) di core yang sama | DP-08; modul inti ERP menjadi modul operasional ERP yang mengirim transaksi lewat FD-17 |
| D-ORG-11 | Dashboard konsol grup mengikuti tampilan mockup acuan stakeholder dengan koreksi G-01–G-18 (`Analisis-Dashboard-Grup_DOC-15.md` v1.0) | Group Dashboard SCR-35 (FD-29) |
| D-ORG-12 | Struktur revisi: tingkat 3 bernama **Sub BU** (menggantikan BDO); BU boleh langsung membawahi Project; Project boleh membawahi sub-project; PT dapat ditugaskan ke project/sub-project mana pun (tingkat Sub BU dihapus oleh D-ORG-16) | FD-22 (aturan induk, ACC-VAL-040), FD-28/FD-29 (rollup sub-project) |
| D-ORG-13 | COA tunggal grup (IKG) = COA grup seragam yang dipakai semua PT; satu akun GL per rekening bank (1112.nn) | FD-04, FD-25, FD-31, template PT FD-23 |
| D-ORG-14 | Alur AR/AP pola ERPNext/Odoo; PT dan project diwariskan dari header dokumen ke baris GL | FD-33, FD-17; kepemilikan SI/PI/PE = Accounting (D-OPS-07, OQ-IKG-06 ditutup) |
| D-ORG-15 | PT tetap Company; satu voucher hanya untuk satu PT; transaksi dengan PT lain dicatat sebagai pasangan jurnal antar-PT otomatis (pola *Inter Company Journal Entry* ERPNext) | FD-08 (R-08.9), FD-30, ACC-VAL-039 |
| D-ORG-16 | Struktur disederhanakan menjadi Organisasi → BU → Project (→ sub-project). Tingkat Sub BU dihapus; pengelompokan setara Sub BU dicatat di nama project (`<Sub BU> - <Project>`, mis. "Sub BU 2.1 - Project C1"). Menggantikan bagian Sub BU di D-ORG-12 | `unit_type` ORG/BU/PROJECT dan aturan induk R-22.7 (ACC-VAL-040); role `SUB_BU_CONTROLLER` dihapus; laporan dan node switcher tanpa tingkat Sub BU (FD-22, FD-28, FD-29, FD-31) |
| D-ORG-17 | PT tetap Company (buku sendiri, D-ORG-01) dan sekaligus tampil sebagai **dimensi laporan/filter** yang terisi otomatis dari header voucher (tidak diisi pengguna). COA tunggal dapat difilter per PT, project, BU, dan kombinasinya. *Ditetapkan 7 Des 2026.* | FD-31 (R-31.7), FD-28 (R-28.8) |
| D-ORG-18 | Voucher pasangan antar-PT diposting otomatis tanpa approval terpisah di PT lawan; tetap terlihat di buku PT lawan dan dibatalkan berpasangan. *Ditetapkan 7 Des 2026.* | FD-30 (R-30.2), D-OPS-09 |
| D-OPS-01 | Master data tingkat grup (Item, Customer, Supplier, UOM, Price List, dsb.); dapat dibatasi ke PT tertentu ("PT yang diizinkan") | FD-34, SCR-40–SCR-45 |
| D-OPS-02 | Pengaturan per PT sebagai baris anak (akun default barang, gudang default, akun pihak, batas kredit) | FD-34 |
| D-OPS-03 | Gudang milik satu PT (pohon); saldo stok dipisah per project (kunci item + gudang + project, BR-OPS-004) | FD-34, FD-38, SCR-45 |
| D-OPS-04 | Valuasi rata-rata bergerak per item + gudang + project; FIFO per item dapat dipilih sebelum transaksi pertama | FD-40 |
| D-OPS-05 | Persediaan perpetual; jurnal GL dokumen operasional diposting otomatis lewat FD-17 tanpa approval voucher FD-09 (BR-OPS-012) | FD-41 |
| D-OPS-06 | Purchase Receipt barang: D 1150 / K 2150; penerimaan aset: D 1210 / K 2155; PI mendebit akun penampung | FD-33, FD-36, FD-41 |
| D-OPS-07 | Kepemilikan dokumen pola ERPNext: Quotation/SO/DN milik Sales/Stock; MR/PO/PR milik Purchase/Stock; SI/PI/PE milik Accounting | FD-33, FD-35, FD-36 |
| D-OPS-08 | Satu dokumen satu PT; PT dan project di header diwariskan ke baris dan GL; gudang/rekening/akun harus milik PT yang sama | FD-35–FD-41 |
| D-OPS-09 | Perpindahan barang antar-PT = transaksi berpasangan senilai harga pokok (DN di PT asal, PR di PT tujuan, 1130/2140), otomatis tanpa persetujuan PT tujuan (D-ORG-18) | FD-38, FD-30 |
| D-OPS-10 | Master tidak dihapus setelah dipakai (hanya dinonaktifkan); field kunci dikunci setelah ada transaksi | FD-34 |

D-OPS-01–D-OPS-10 ditetapkan 7 Des 2026 (penerapan usulan); rincian di `Katalog-Master-Data_DOC-19.md` (DOC-19) §1.

Rincian D-ORG-12–16, koreksi K-01–K-14 atas mockup kedua, struktur dari bagan stakeholder (REF-03), dan pertanyaan OQ-IKG-01–11 ada di `Penyelarasan-Mockup_DOC-16.md`.

Keputusan desain fungsional FSD (diusulkan v0.1–v0.5; kolom "Usulan" **Ditetapkan (7 Des 2026, penerapan usulan)**, alternatif tetap tercatat sebagai pembanding):

| ID | Usulan | Alternatif | Alasan |
|---|---|---|---|
| FDD-01 | Setelah approval final, posting dilakukan manual oleh pemegang `voucher.post`. Per tipe voucher dapat diatur `auto_post_after_approval = Ya`. | Selalu otomatis | Memberi titik kontrol terakhir (cek tanggal/periode) sesuai FR-018; tetap fleksibel per tipe. |
| FDD-02 | Voucher dari integrasi dengan tipe yang `requires_approval = Tidak` diposting otomatis oleh sistem. | Selalu masuk approval | Volume tinggi dari modul operasional ERP; kontrol ada di modul operasional ERP dan rekonsiliasi. |
| FDD-03 | Draft hanya dapat diubah oleh pembuatnya; Finance Administrator dapat membatalkan draft milik siapa pun dengan alasan. | Semua pemegang `voucher.create` | Akuntabilitas pembuat jelas. |
| FDD-04 | Voucher SUBMITTED tidak dapat ditarik kembali (recall) pada baseline; approver menolak agar kembali ke pembuat. | Fitur recall (P1) | Menyederhanakan state machine (QD-006). |
| FDD-05 | Tanggal posting reversal default = tanggal voucher asal bila periodenya masih OPEN; bila tertutup, default = tanggal pertama periode terbuka berikutnya. Pengguna dapat memilih tanggal lain pada periode OPEN. | Selalu tanggal hari ini | Dampak periode eksplisit (BR-006, alur §5.3 SRS). |
| FDD-06 | Notifikasi baseline in-app; email sebagai opsi konfigurasi. | Email wajib | Tergantung layanan notifikasi platform. |
| FDD-07 | Lampiran: PDF, JPG, PNG, XLSX, CSV; maks. 10 MB per file, 20 file per voucher. | Sesuai kebijakan Security | Perlu batas untuk keamanan dan biaya penyimpanan. |
| FDD-08 | Laba Rugi dan Neraca baseline disusun dari hierarki COA (`report_type`); Definisi Laporan kustom (SCR-26) sebagai P1. | Definisi laporan wajib sejak awal | Mempercepat go-live (QD-011). |
| FDD-09 | Ekspor dalam XLSX dan CSV; PDF pada P1. File ekspor kedaluwarsa 7 hari. | PDF sejak awal | Kebutuhan analisis Finance biasanya spreadsheet. |
| FDD-10 | Satu Company aktif per sesi kerja untuk **transaksi** (company switcher di header). Untuk **laporan**, tersedia node switcher (SCR-33) yang memilih node Organisasi/BU/Project (termasuk sub-project)/PT sesuai scope; laporan node menjumlahkan porsi PT–Project lintas Company. *Direvisi v0.2; tingkat Sub BU dihapus v0.5 (D-ORG-16).* | Multi-select Company | Transaksi tetap per badan hukum; laporan manajemen lintas PT dibutuhkan (D-ORG-01). Konsolidasi statutory tetap di luar cakupan. |
| FDD-11 | Penutupan periode wajib berurutan: periode N hanya dapat ditutup bila periode N−1 sudah CLOSED (dapat dimatikan per Company). | Bebas urutan | Mencegah celah periode terbuka di belakang. |
| FDD-12 | Akun dengan `report_type = PROFIT_LOSS` default mewajibkan Cost Center; akun neraca default opsional. | Semua opsional | Pola ERPNext; memastikan analisis biaya/pendapatan. |

## 3. Peran dan otorisasi

### 3.1 Katalog role default

| Kode role | Nama | Ringkasan tanggung jawab | Scope |
|---|---|---|---|
| `TENANT_ADMIN` | Tenant Administrator | Kelola user, role, scope; setujui akses dukungan | Tenant |
| `FIN_ADMIN` | Finance Administrator | Initial setup, Company, periode, COA, Cost Center, dimensi, series, aturan approval, saldo awal | Company |
| `ACCOUNTANT` | Accountant / Journal Preparer | Buat, submit, posting, dan koreksi voucher; lampiran; laporan. Accountant grup (*shared service*) diberi role ini untuk beberapa Company sekaligus, tetapi setiap voucher tetap milik satu PT (D-ORG-15) | Company (satu atau lebih) |
| `APPROVER` | Approver / Finance Manager | Approve/reject voucher; laporan dan analisis | Company |
| `BU_APPROVER` | DBO (30 Des 2026, DOC-25 K77; kode role **Usulan**) | Menyetujui proyek, harga, diskon, addendum, pembatalan unit setelah PPJB, RAB, dan pengeluaran non-PO jenis biaya. Mengajukan Purchase Request, pengeluaran, dan diskon. Melihat voucher, dokumen, dan laporan. Mengubah empat pengaturan properti. Tidak mengotorisasi atau memposting pembayaran | BU atau project (ORG_UNIT); tidak dapat diberikan untuk PT |
| `CONTROLLER` | Controller / Period Closer | Checklist, tutup/reopen periode, rekonsiliasi; persetujuan tingkat 2 mulai batas CFG-H01 (DOC-25 K67); opname berselisih di atas CFG-ST08 (DOC-25 K77) | Company |
| `ACCOUNTING_MANAGER` | Manager Accounting (baru 16 Des 2026, DOC-25 TA-07b) | Menyetujui dan memposting opname (`stock_reconciliation.approve`) setelah verifikasi kepala gudang; eskalasi ke `CONTROLLER` bila selisih > CFG-ST08. Hak accounting lain (jurnal, verifikasi tagihan) diberikan dengan menugaskan juga `ACCOUNTANT` pada user yang sama (**Usulan**) | Company |
| `AUDITOR` | Auditor (read-only) | Baca voucher, GL, laporan, konfigurasi, audit trail | Company |
| `INTEGRATION_SERVICE` | Service account modul operasional ERP | Kirim transaksi dan baca status | Company |
| `PLATFORM_SUPPORT` | Operator dukungan platform | Akses sementara melalui sesi dukungan yang disetujui | Sesi |
| `FINANCE_OFFICER` | Finance / Kasir (nama role usulan, **Perlu konfirmasi**) | Membuat dan mengajukan Payment Entry (bayar, terima, uang muka, penggantian), mengunggah bukti transfer; baca voucher, dokumen operasional, dan laporan. Tidak menyetujui dan tidak memposting | Company (satu atau lebih) |
| `GROUP_TREASURY` | Treasury / Finance Grup | Impor rekening koran, pencocokan, jurnal dari rekening koran, rekonsiliasi dan tanda tangan untuk semua rekening semua PT (D-ORG-03). Role wadah: di Isykariman dipegang Finance HO (DOC-25 K25) | Organisasi (ORG_UNIT) |
| `BU_HEAD` | Kepala Bisnis Unit | Membaca laporan BU dan seluruh turunannya | BU (ORG_UNIT) |
| `PROJECT_FINANCE` | Finance Project | Membaca laporan project (termasuk sub-project) dan porsi PT di project tersebut. Pengawas beberapa project (setara pengawas kelompok "Sub BU" lama) diberi role ini dengan beberapa baris scope project. Bila CFG-P08 = Ya, scope ini juga membatasi transaksi user tersebut ke project-nya (DOC-25 K26, **Usulan**). Untuk penjualan unit properti, Finance proyek **mengisi harga terendah dan HPP anggaran** per tipe unit di project-nya (DOC-25 K36, K56); kode permission-nya ditetapkan bersama FD penjualan unit | Project (ORG_UNIT; satu atau lebih) |
| `SALES_USER` | Staf Penjualan | Quotation, Sales Order, permintaan pengiriman; membaca master; membuat pelanggan baru sebagai draft bila diizinkan CFG | Company |
| `SALES_ADMIN` | Admin Properti (nama role **Usulan**, DOC-25 K53) | Memuat unit dan butir periksa proyek, keep dan booking, mengunggah bukti bayar, mengajukan PPJB, addendum, pembatalan, dan perubahan harga jual. Tidak menerima bukti bayar dan tidak menyetujui. Di lokasi kecil satu orang boleh memegang role ini bersama `SALES_USER` | Company, dibatasi project (lokasi) |
| `SALES_MANAGER` | Supervisor Lokasi (Sales Manager) | Menyetujui harga di bawah daftar atau diskon **sampai** batas CFG-SL08 (`price.override`), menutup SO, dan retur penjualan di lokasinya. Di atas batas dan batas kredit diputuskan DBO (DOC-25 K32). Kode role tidak berubah | Company; persetujuannya dibatasi project (lokasi) lewat workflow |
| `PURCHASE_USER` | Staf Purchasing | Supplier Quotation, Purchase Order, input faktur pemasok (`purchase_invoice.create`); membaca master | Company |
| `PURCHASE_SUPERVISOR` | SPV Procurement | Menyetujui PO tingkat 1 (`purchase_order.approve`); PO di bawah CFG-PU10 selesai di sini | Company |
| `PURCHASE_MANAGER` | Kepala Procurement | Menyetujui PO tingkat 2 (≥ CFG-PU10) dan SPK; mengetahui belanja langsung dan Voucher Pengeluaran (`purchase_order.approve`, `spk.approve`, `direct_purchase.approve`, `disbursement_voucher.acknowledge`). Tidak lagi menyetujui MR (15 Des 2026) | Company |
| `GROUP_DIRECTOR` | Dirut Grup (Pak Gun) | Persetujuan **tambahan** SPK ≥ CFG-PU07 (Rp 50.000.000), hanya `spk.approve`; tidak lagi menyetujui PO (15 Des 2026, DOC-26); **Perlu konfirmasi** | Grup (tenant) |
| `SPK_APPROVER` | Manager Finance (Bu Meta) | Menyetujui semua SPK (`spk.approve`). Jabatan dipastikan 17 Des 2026 (OQ-PRC-08 ditutup, DOC-25 K10); nama role masih usulan | Grup (tenant) |
| `PROJECT_MANAGER` / `QC` / `LOGISTICS_ADMIN` | PM, QC, Admin Logistik proyek | PM menyetujui Purchase Request (`material_request.approve`) dan Opname Progres; QC dan Admin Logistik mengunggah Material On-Site; usulan 15 Des 2026 | Company |
| `DEPT_SUPERVISOR` / `DEPT_MANAGER` (nama role **Usulan**, dapat diubah) | SPV dan Manager departemen | Menyetujui pengajuan departemennya berjenjang (17 Des 2026, DOC-25 K7). HO: staf → SPV → Manager departemen. BU: staf → SPV/PM → DBO. Dipakai untuk Purchase Request HO (`material_request.approve`) dan pengeluaran non-PO jenis biaya (`direct_purchase.approve`) | Company, dibatasi Cost Center departemen (**Usulan**) |
| `STOCK_USER` | Staf Gudang | Purchase Receipt, Delivery Note, Stock Entry, input hitung opname | Company (pembatasan per gudang opsional, P1; OQ-OPS-14) |
| `STOCK_MANAGER` | Kepala Gudang | Master Warehouse/Warehouse Type/Stock Entry Type/Item Reorder; memverifikasi hasil hitung opname tanpa posting (`stock_reconciliation.verify`); transfer antar-PT; transaksi mundur tanggal; repost valuasi | Company |
| `ITEM_MANAGER` | Pengelola Master Barang | Buat/ubah Item, Item Group, Brand, UOM, Item Price, Batch (DOC-19 §8) | Grup (tenant) |
| `SALES_MASTER_MANAGER` | Pengelola Master Penjualan | Customer, Customer Group, Territory, Sales Person, Price List jual, Pricing Rule; menyetujui draft pelanggan baru | Grup (tenant) |
| `PURCHASE_MASTER_MANAGER` | Pengelola Master Pembelian | Supplier, Supplier Group, Item Supplier, Price List beli; menyetujui draft pemasok baru | Grup (tenant) |

Role operasional (baris `SALES_USER` sampai akhir tabel) berasal dari `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18) §3.1 dan `Katalog-Master-Data_DOC-19.md` (DOC-19) §8. Role yang sudah ada memperoleh tugas operasional tambahan: `ACCOUNTANT` membuat dan memverifikasi Sales/Purchase Invoice (D-OPS-07; Payment Entry dibuat `FINANCE_OFFICER`, ditetapkan 12 Des 2026, OQ-FIN-08); `APPROVER` mengotorisasi Voucher Pengeluaran dan menyetujui Payment Entry sesuai FD-09 (belanja langsung barang diketahui `PURCHASE_MANAGER`, jenis biaya disetujui SPV lalu DBO, DOC-24 WFT-05); `FIN_ADMIN` mengelola Item Default (akun), Party Account, Mode of Payment, template pajak, Payment Terms, dan parameter CFG-SL/PU/ST; `CONTROLLER` merekonsiliasi nilai persediaan vs GL; `AUDITOR` membaca semua dokumen operasional. Hak master scope Grup berlaku untuk seluruh PT dalam tenant (D-OPS-01); hak transaksi operasional tetap per Company (BR-019).

**DBO (D-ORG-19, 8 Des 2026; role sendiri sejak 30 Des 2026, DOC-25 K77):** DBO bukan tingkat struktur. Role sistemnya `BU_APPROVER`, dan hanya dapat diberikan untuk BU atau project yang dipegangnya (R-19.6). DBO **mengajukan dan menyetujui** (ditetapkan 9 Des 2026), dan kedua hak itu kini ada di satu role. Sebelumnya satu user memegang role pengaju dan `APPROVER` yang dibatasi project. Hak baca laporan juga sudah termasuk, sehingga DBO tidak memakai `PROJECT_FINANCE`, yang membawa hak mengisi harga terendah (SOD-11). Riwayat approval tetap menampilkan dua label: "Pengaju (Staf)" dan "Penyetuju (DBO)". **Ditetapkan 11 Des 2026 (OQ-FIN-34 ditutup):** bila DBO sendiri yang mengajukan voucher atau MR, langkah persetujuan DBO pada dokumen itu **disetujui otomatis** (auto-approve) atas nama DBO pengaju, karena tahap persetujuan berikutnya (Accounting, Finance, atau Procurement) tetap berjalan dan tidak dilewati. Pengecualian hanya untuk pemegang `BU_APPROVER` pada BU/project itu; SOD-01 dan OPS-SOD-01 tetap memblokir semua user lain (ACC-VAL-013). Riwayat approval mencatat langkah ini sebagai persetujuan otomatis.

Role dapat digabung pada satu user sepanjang tidak melanggar aturan SoD §3.4. Role dengan scope ORG_UNIT memberi hak **baca laporan** untuk node tersebut dan turunannya, tidak ke atas (BR-019). Satu user dapat memegang satu role pada beberapa node ORG_UNIT (satu baris USER_ROLE_ASSIGNMENT per scope); hak bacanya adalah gabungan node tersebut. Role `SUB_BU_CONTROLLER` dihapus (D-ORG-16): pengawas beberapa project memakai `PROJECT_FINANCE` dengan beberapa scope project, atau `BU_HEAD` bila mengawasi satu BU utuh. Hak transaksi tetap per Company; pengecualiannya rekonsiliasi bank oleh `GROUP_TREASURY` (BR-021) dan tugas DBO oleh `BU_APPROVER` (DOC-25 K77). Bila CFG-P08 = Ya, user yang memiliki penugasan ber-scope BU atau Project hanya dapat membuat, mengubah, dan melihat dokumen transaksi yang setiap barisnya ber-project di dalam scope tersebut beserta turunannya; baris di luar scope ditolak (ACC-VAL-044). User tanpa scope BU atau Project tetap bertransaksi untuk semua project PT-nya (DOC-25 K26, **Usulan**).

**Finance proyek di penjualan unit properti (DOC-25 K36, K37):** satu user memegang `PROJECT_FINANCE` ber-scope project dan `FINANCE_OFFICER` di PT-nya. Dengan CFG-P08 = Ya, ia memverifikasi bukti bayar, memeriksa PPJB, dan membuat Payment Entry hanya untuk project itu. Mengisi harga terendah dan HPP anggaran (`unit_floor_price.manage`) mengikuti scope project, jadi Finance pusat tanpa scope itu hanya melihat. Pengisinya tidak boleh sama dengan DBO yang menyetujui proyeknya (SOD-11). Setelah proyek disetujui, perubahannya diajukan ke DBO (K39, SOD-12). Susunan role ini **diputuskan** 27 Des 2026.

### 3.2 Katalog permission

| Permission | Deskripsi | Sensitif |
|---|---|---|
| `user.manage` | Kelola user, role, dan scope Company | Ya |
| `support.approve` | Menyetujui/mengakhiri sesi akses dukungan | Ya |
| `setup.manage` | Menjalankan dan menyelesaikan Setup Wizard | Ya |
| `setup.change_precision` | Menaikkan presisi setelah parameter terkunci | Ya |
| `company.manage` | Kelola Company, fiscal year, periode, kebijakan | Ya |
| `master.manage` | Kelola COA dan Cost Center | Tidak |
| `dimension.manage` | Kelola Accounting Dimension, pengaturan Company, filter | Ya |
| `numbering.manage` | Kelola tipe voucher dan series penomoran | Ya |
| `workflow.manage` | Menyusun dan mengajukan alur persetujuan beserta batas nilainya (SCR-59, DOC-25 K73) | Ya |
| `workflow.approve` | Menyetujui atau mengembalikan perubahan alur; bukan pengajunya (SOD-15) | Ya |
| `workflow.view` | Melihat alur, versi, dan riwayat perubahannya | Tidak |
| `checklist.manage` | Kelola template checklist tutup buku | Tidak |
| `voucher.view` | Melihat voucher | Tidak |
| `voucher.create` | Membuat dan mengubah draft milik sendiri | Tidak |
| `voucher.submit` | Mengajukan voucher | Tidak |
| `voucher.cancel_any` | Membatalkan draft milik pengguna lain | Ya |
| `voucher.approve` | Approve/reject voucher | Ya |
| `voucher.post` | Memposting voucher APPROVED | Ya |
| `voucher.reverse` | Membuat reversal/koreksi voucher POSTED | Ya |
| `opening_balance.import` | Mengunggah dan mengajukan impor saldo awal | Ya |
| `opening_balance.approve` | Menyetujui impor saldo awal | Ya |
| `period.close` | Menjalankan checklist dan menutup periode; menutup tahun buku dan memposting jurnal penutupnya (DOC-25 K78) | Ya |
| `period.reopen` | Membuka kembali periode tertutup | Ya |
| `report.view` | Menjalankan laporan dan drill-down | Tidak |
| `report.export` | Mengekspor laporan | Tidak |
| `integration.submit` | Mengirim transaksi sumber (API) | Tidak |
| `integration.monitor` | Melihat monitor pesan integrasi | Tidak |
| `integration.retry` | Mencoba ulang pesan TECHNICAL_FAILURE | Ya |
| `integration.reconcile` | Menjalankan rekonsiliasi | Tidak |
| `audit.view` | Melihat audit trail | Ya |
| `org.manage` | Kelola struktur organisasi (BU, Project, sub-project) dan masa berlakunya | Ya |
| `pt_assignment.manage` | Kelola penugasan PT ke project | Ya |
| `pt.initiate` | Menginisiasi Company PT baru dari template grup | Ya |
| `group_param.manage` | Kelola parameter grup CFG-P01–P06 dan CFG-P08; yang dijaga berlaku setelah disetujui `ops_settings.approve` (R-24.4) | Ya |
| `bank_account.manage` | Kelola rekening bank PT dan project pemakainya | Ya |
| `bank.statement.import` | Mengimpor rekening koran | Tidak |
| `bank.reconcile` | Mencocokkan mutasi, membuat jurnal dari baris rekening koran, menyiapkan rekonsiliasi | Ya |
| `bank.reconciliation.sign` | Menandatangani rekonsiliasi bank | Ya |
| `bank.internal_transfer` | Mencatat pemindahan dana antar-project dalam satu rekening | Ya |
| `quotation.manage` | Buat, ubah, submit Quotation | Tidak |
| `sales_order.create` / `sales_order.submit` | Buat draft / submit Sales Order | Tidak |
| `sales_order.close` | Menutup sisa SO, membatalkan SO | Tidak |
| `price.override` | Menyetujui harga jual di bawah price list atau diskon di atas batas (CFG-SL04). Sampai batas CFG-SL08: Supervisor Lokasi; di atasnya: DBO | Ya |
| `credit_limit.override` | Meloloskan SO yang melampaui batas kredit (CFG-SL03) | Ya |
| `delivery_note.submit` | Submit Delivery Note | Tidak |
| `sales_return.submit` | Submit DN retur dan meminta credit note | Ya |
| `sales_invoice.submit` | Submit Sales Invoice (Accounting) | Tidak |
| `material_request.create` / `material_request.approve` | Ajukan / setujui Material Request | Tidak / Ya |
| `supplier_quotation.manage` | Kelola Supplier Quotation | Tidak |
| `purchase_order.create` / `purchase_order.approve` | Buat dan submit / setujui Purchase Order | Tidak / Ya |
| `purchase_receipt.submit` | Submit Purchase Receipt dan retur pembelian | Tidak |
| `purchase_invoice.create` / `purchase_invoice.verify` | Input faktur / verifikasi dan submit faktur (Accounting) | Tidak / Ya |
| `direct_purchase.create` / `direct_purchase.approve` | Ajukan / setujui belanja langsung | Tidak / Ya |
| `purchase_order.dispatch_status` | Mengubah status kirim PO (Di Vendor, Delivery) | Tidak |
| `material_onsite.upload` | Mengunggah foto Material On-Site pada penerimaan barang | Tidak |
| `stock_entry.allocate_unit` | Membagi pemakaian bahan ke unit properti atau Kawasan (DOC-25 K44) | Tidak |
| `purchase_invoice.allocate_unit` | Membagi biaya upah, kontraktor, dan alat di tagihan ke unit properti atau Kawasan (DOC-25 K96; nama **Usulan**) | Tidak |
| `budget.view` | Melihat RAB, nilai SPK, sisa, dan kelebihan (DOC-25 K72) | Tidak |
| `budget.manage` / `budget.approve` | Mengisi RAB dan nilai SPK / menyetujui versi RAB (DOC-25 K47) | Tidak / Ya |
| `disbursement_voucher.create` / `disbursement_voucher.acknowledge` | Membuat / mengetahui Voucher Pengeluaran | Tidak / Ya |
| `disbursement_voucher.verify` / `disbursement_voucher.authorize` | Memverifikasi (Accounting) / mengotorisasi (Finance) Voucher Pengeluaran | Ya / Ya |
| `expense_type.manage` | Mengelola jenis biaya; perubahan yang dijaga disetujui pemegang `ops_settings.approve` (DOC-25 K96; nama **Usulan**) | Ya |
| `vendor_verification.manage` | Mengelola verifikasi vendor jasa. **Setelah go-live** (K66) | Ya |
| `spk.create` / `spk.approve` | Membuat / menyetujui SPK dan addendum. **Setelah go-live** (K66) | Tidak / Ya |
| `spk.clause_override` | Mengubah pasal fleksibel SPK. **Setelah go-live** (K66) | Ya |
| `progress_opname.submit` | Mengajukan Opname Progres dan BAST. **Setelah go-live** (K66) | Tidak |
| `payment_entry.create` / `payment_entry.submit` | Buat / submit Payment Entry (Finance; approval mengikuti FD-09) | Tidak / Ya |
| `payment_entry.verify` | Verifikasi pengeluaran sebelum dibayar (Accounting) | Ya |
| `stock_entry.create` / `stock_entry.submit` | Buat / submit Stock Entry intra-PT (termasuk transfer project) | Tidak |
| `stock_transfer.intercompany` | Submit transfer barang antar-PT | Ya |
| `stock_reconciliation.create` / `stock_reconciliation.verify` / `stock_reconciliation.approve` | Input hitung / verifikasi hitung (kepala gudang, tanpa posting) / setujui dan posting opname | Tidak / Ya / Ya |
| `stock.backdate` | Submit transaksi stok lebih mundur dari CFG-ST07 | Ya |
| `stock.repost` | Menjalankan ulang repost valuasi secara manual | Ya |
| `ops_settings.manage` | Mengubah semua pengaturan operasional dan properti di SCR-56, untuk grup, PT, dan project | Ya |
| `ops_settings.approve` | Menyetujui perubahan pengaturan yang dijaga di SCR-56, parameter grup di SCR-29, kebijakan PT di SCR-02, dan tarif pajak di SCR-58 (30 Des 2026, DOC-25 K74, K75, K93) | Ya |
| `ops_settings.view` | Melihat pengaturan pembelian dan stok di SCR-56 tanpa hak ubah (30 Des 2026, DOC-25 K76; nama kode **Usulan**) | Tidak |
| `master_data.view` | Membaca master data operasional (Item, pihak, price list, gudang) yang diizinkan untuk PT dalam scope | Tidak |
| `item.manage` | Kelola Item, Item Group, Brand, UOM, Item Price, Batch | Tidak |
| `customer.manage` | Kelola Customer, Customer Group, Territory, Sales Person; menyetujui draft pelanggan | Tidak |
| `customer.draft` | Membuat pelanggan baru berstatus draft (bila CFG mengizinkan) | Tidak |
| `sales_price.manage` | Kelola Price List jual dan Pricing Rule | Ya |
| `supplier.manage` | Kelola Supplier, Supplier Group, Item Supplier; menyetujui draft pemasok | Tidak |
| `supplier.draft` | Membuat pemasok baru berstatus draft (bila CFG mengizinkan) | Tidak |
| `supplier.identity` | Membuka NIK pemasok perorangan; setiap pembukaan dicatat (**Usulan**, DOC-25 K91) | Ya |
| `purchase_price.manage` | Kelola Price List beli | Ya |
| `warehouse.manage` | Kelola Warehouse, Warehouse Type, Stock Entry Type, Item Reorder (scope Company) | Tidak |
| `finance_default.manage` | Kelola akun default PT dan Cost Center default (v0.9), Item Default dan Item Group Default (akun), Party Account, Mode of Payment, template pajak, Payment Terms per PT, serta pengajuan tarif pajak (SCR-58) | Ya |
| `ops_document.view` | Membaca semua dokumen operasional (Quotation, SO, DN, MR, SQ, PO, PR, belanja langsung, Stock Entry, Stock Reconciliation) dalam scope Company | Tidak |
| `property_sale.view` | Melihat stok unit, harga, dan penjualan; pembeli hanya pada penjualan miliknya (**Usulan**, DOC-25 K53) | Tidak |
| `property_buyer.view` | Melihat data pembeli semua penjualan di project-nya (**Usulan**, DOC-25 K53) | Ya |
| `property_buyer.identity` | Membuka NIK dan berkas PPJB; setiap pembukaan dicatat (**Usulan**, DOC-25 K53) | Ya |
| `property_sale.reserve` | Keep, booking, menaikkan keep, dan mengganti cara bayar sebelum PPJB (**Usulan**, DOC-25 K53) | Tidak |
| `property_sale.extend` | Memperpanjang masa keep dan booking (**Usulan**, DOC-25 K90) | Tidak |
| `unit_discount.request` | Mengajukan diskon satu pembeli (**Usulan**, DOC-25 K53) | Tidak |
| `payment_proof.upload` | Mengunggah bukti bayar (**Usulan**, DOC-25 K53) | Tidak |
| `payment_proof.verify` | Menerima, menolak, atau membatalkan penerimaan bukti bayar (**Usulan**, DOC-25 K53) | Ya |
| `property_sale.manage` | Mengajukan PPJB, addendum, dan pembatalan; menandai PPJB ditandatangani (**Usulan**, DOC-25 K53) | Tidak |
| `project_sales.submit` | Mengisi tipe, unit, dan butir periksa; mengajukan persetujuan proyek (**Usulan**, DOC-25 K53) | Tidak |
| `unit_change.request` | Mengajukan perubahan harga jual, tahan, dan lepas unit (**Usulan**, DOC-25 K53) | Tidak |
| `unit_floor_price.manage` | Mengisi harga terendah, HPP anggaran, dan titik impas (K89), serta mengajukan perubahannya (**Usulan**, DOC-25 K53) | Ya |
| `ppjb.verify` | Memeriksa PPJB sebelum ditandatangani, dan bukti pajak ganti nama pembeli (**Usulan**, DOC-25 K53, K86) | Ya |
| `unit_cancellation.settle` | Menetapkan potongan dan memulai pengembalian uang (**Usulan**, DOC-25 K53) | Ya |
| `project_sales.approve` | Menyetujui proyek untuk dijual (**Usulan**, DOC-25 K53) | Ya |
| `unit_change.approve` | Menyetujui perubahan harga, tahan, dan lepas (**Usulan**, DOC-25 K53) | Ya |
| `unit_discount.approve` | Menyetujui diskon unit (**Usulan**, DOC-25 K53) | Ya |
| `sale_addendum.approve` | Menyetujui addendum setelah PPJB, serta ganti nama dan pindah unit sejak booking (**Usulan**, DOC-25 K53, K86) | Ya |
| `unit_cancellation.approve` | Menyetujui pembatalan unit (**Usulan**, DOC-25 K53) | Ya |
| `property_settings.view` | Melihat pengaturan properti di SCR-56 (**Usulan** nama, DOC-25 K76) | Tidak |
| `property_settings.manage` | Mengubah pengaturan yang dikelola Properti, hanya untuk project yang dipegang (**Usulan** nama, DOC-25 K76) | Ya |

Permission modul operasional (23 baris sebelum `master_data.view`) ditetapkan resmi 7 Des 2026 (DOC-18 §3.2, DOC-19 §8.1). Matriks role × permission default untuk role operasional mengikuti DOC-18 §3.3; `ops_settings.manage` default ke `FIN_ADMIN`, `ops_settings.approve` (baris ke-22, 30 Des 2026) ke `CONTROLLER`, dan `ops_settings.view` (baris ke-23, 30 Des 2026) ke `PURCHASE_MANAGER` dan `AUDITOR` (DOC-25 K76). **Permission master data dan baca dokumen operasional (11 baris terakhir) ditetapkan 8 Des 2026** (DOC-22 §E.5) menggantikan pemberian hak master per nama role, agar role kustom dapat diberi hak yang sama dan server memeriksa permission, bukan nama role. Pemetaan default ke role ada di §3.3 dan DOC-19 §8. Kode lama tidak berubah: `master.manage` tetap berarti COA dan Cost Center. Matriks final di Configuration Workbook (CFG-J).

`report.view` dan `report.export` yang diberikan pada scope ORG_UNIT berlaku untuk laporan berjenjang (FD-28) pada node tersebut dan turunannya.

### 3.3 Matriks role × permission default

`Y` = diberikan default. Matriks final ditetapkan di Configuration Workbook (CFG-J).

| Permission | TENANT_ADMIN | FIN_ADMIN | ACCOUNTANT | APPROVER | CONTROLLER | AUDITOR | INTEGRATION_SERVICE |
|---|---|---|---|---|---|---|---|
| user.manage | Y | | | | | | |
| support.approve | Y | | | | | | |
| setup.manage | | Y | | | | | |
| setup.change_precision | | Y | | | | | |
| company.manage | | Y | | | | | |
| master.manage | | Y | | | | | |
| dimension.manage | | Y | | | | | |
| numbering.manage | | Y | | | | | |
| workflow.manage | | Y | | | | | |
| workflow.approve | | | | | Y | | |
| workflow.view | | Y | | | Y | Y | |
| checklist.manage | | Y | | | Y | | |
| voucher.view | | Y | Y | Y | Y | Y | |
| voucher.create | | | Y | | | | |
| voucher.submit | | | Y | | | | |
| voucher.cancel_any | | Y | | | | | |
| voucher.approve | | | | Y | Y (tingkat 2, DOC-25 K67) | | |
| voucher.post | | | Y | Y | | | |
| voucher.reverse | | | Y | | | | |
| opening_balance.import | | Y | | | | | |
| opening_balance.approve | | | | | Y | | |
| period.close | | | | | Y | | |
| period.reopen | | | | | Y | | |
| report.view | | Y | Y | Y | Y | Y | |
| report.export | | Y | Y | Y | Y | Y | |
| integration.submit | | | | | | | Y |
| integration.monitor | | Y | Y | | Y | Y | Y |
| integration.retry | | Y | | | | | |
| integration.reconcile | | | | | Y | | |
| audit.view | Y | | | | Y | Y | |
| org.manage | | Y | | | | | |
| pt_assignment.manage | | Y | | | | | |
| pt.initiate | | Y | | | | | |
| group_param.manage | | Y | | | | | |
| bank_account.manage | | Y | | | | | |
| bank.internal_transfer | | | Y | | | | |

`FIN_ADMIN` yang memegang `org.manage`, `pt_assignment.manage`, `pt.initiate`, dan `group_param.manage` harus ditugaskan pada scope Organisasi. Matriks role berjenjang dan treasury:

| Permission | GROUP_TREASURY | BU_HEAD | PROJECT_FINANCE | BU_APPROVER (DBO) |
|---|---|---|---|---|
| voucher.view | Y | Y | Y | Y |
| voucher.create (khusus jurnal dari rekening koran) | Y | | | |
| voucher.post (bila CFG-P01 = `PREPARE_POST`) | Y | | | |
| report.view | Y | Y | Y | Y |
| report.export | Y | Y | Y | Y |
| bank.statement.import | Y | | | |
| bank.reconcile | Y | | | |
| bank.reconciliation.sign | Y | | | |
| audit.view | Y | | | |

**Matriks permission master data dan baca dokumen operasional** (ditetapkan 8 Des 2026, DOC-22 §E.5). Kolom "Role operasional lain" = SALES_MANAGER, PURCHASE_MANAGER, STOCK_USER. **Daftar resmi kode izin ada di tabel atas §3.2** (DOC-25 K91); pemegang bawaan kode pembelian, RAB, SPK, dan Voucher Pengeluaran ada di DOC-18 §3.3 dan §3.4.

| Permission | ITEM_MANAGER | SALES_MASTER_MANAGER | PURCHASE_MASTER_MANAGER | STOCK_MANAGER | FIN_ADMIN | SALES_USER | PURCHASE_USER | Role operasional lain | ACCOUNTANT | APPROVER | BU_APPROVER | CONTROLLER | AUDITOR |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| master_data.view | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y |
| item.manage | Y | | | | | | | | | | | | |
| customer.manage | | Y | | | | | | | | | | | |
| customer.draft | | | | | | Y | | | | | | | |
| sales_price.manage | | Y | | | | | | | | | | | |
| supplier.manage | | | Y | | | | | | | | | | |
| supplier.draft | | | | | | | Y | | | | | | |
| supplier.identity | | | Y | | Y | | | | Y | | | | |
| purchase_price.manage | | | Y | | | | | | | | | | |
| warehouse.manage | | | | Y | | | | | | | | | |
| finance_default.manage | | | | | Y | | | | | | | | |
| expense_type.manage | | | | | Y | | | | | | | | |
| ops_document.view | | | | | Y | | | | Y | Y | Y | Y | Y |

Role operasional tidak memerlukan `ops_document.view` untuk dokumen modulnya sendiri; permission transaksinya (mis. `sales_order.create`) sudah mencakup hak baca dokumen jenis tersebut. `customer.draft` dan `supplier.draft` hanya berlaku bila parameter CFG mengizinkan (FR-MD-009).

**Payment Entry** (ditetapkan 12 Des 2026, OQ-FIN-08, menggantikan DOC-22 F-04 untuk pelaku): `payment_entry.create` dan `payment_entry.submit` default hanya untuk `FINANCE_OFFICER` (Finance / Kasir), sesuai praktik Finance HO yang memeriksa dan membayar. `ACCOUNTANT` tidak lagi memilikinya; Accounting tetap membuat dan memverifikasi faktur, memposting (`voucher.post`, atau otomatis bila `auto_post_after_approval = Ya`), dan mencatat. `APPROVER` menyetujui Payment Entry lewat `voucher.approve` sesuai aturan approval FD-09 dan tidak membuat atau mengajukannya (SOD-01). Default permission `FINANCE_OFFICER`: `payment_entry.create`, `payment_entry.submit`, `voucher.view`, `report.view`, `report.export`, `ops_document.view`, `master_data.view`. **Semua pengeluaran diverifikasi Accounting sebelum dibayar** (ditetapkan 12 Des 2026, OQ-FIN-08; aturan R-33.7). **Perlu konfirmasi:** nama role `FINANCE_OFFICER`.

**Penyetuju departemen** (29 Des 2026, DOC-25 K7, K73). Hanya untuk pengajuan Cost Center departemennya. Nama role **Usulan**.

| Permission | DEPT_SUPERVISOR | DEPT_MANAGER | Dipakai untuk |
|---|---|---|---|
| material_request.approve | Y | Y | Purchase Request departemen HO: SPV, lalu Manager departemen (WFT-02) |
| direct_purchase.approve | Y | Y | Pengeluaran non-PO jenis biaya: HO sampai Manager departemen; BU/project dari SPV ke DBO (WFT-05) |

**DBO** (`BU_APPROVER`, 30 Des 2026, DOC-25 K77). Semua hak hanya untuk BU atau project yang dipegangnya.

| Kelompok | Permission |
|---|---|
| Menyetujui penjualan unit | `project_sales.approve`, `unit_change.approve`, `unit_discount.approve`, `sale_addendum.approve`, `unit_cancellation.approve` (setelah PPJB) |
| Menyetujui anggaran dan biaya | `budget.approve`, `direct_purchase.approve` (jenis biaya) |
| Menyetujui Sales Order, setelah go-live | `price.override`, `credit_limit.override` |
| Mengajukan | `material_request.create`, `direct_purchase.create`, `unit_discount.request`. Memperpanjang keep dan booking: `property_sale.extend` (K90) |
| Melihat | `property_sale.view`, `property_buyer.view`, `budget.view`, `voucher.view`, `ops_document.view`, `master_data.view`, `report.view`, `report.export` |
| Pengaturan properti | `property_settings.view`, `property_settings.manage` |

DBO tidak memegang `voucher.approve`, `voucher.post`, atau `disbursement_voucher.authorize`; ketiganya milik `APPROVER` (Finance Manager), yang hanya dapat diberikan untuk PT.

**Matriks permission penjualan unit properti** (28 Des 2026, DOC-25 K53). Pembagian tugasnya disetujui pengguna; nama kodenya **Usulan**. Semua hak dibatasi project (lokasi) yang dipegang. Finance proyek = `FINANCE_OFFICER` ditambah `PROJECT_FINANCE`; DBO = `BU_APPROVER` (DOC-25 K77).

| Permission | SALES_USER | SALES_ADMIN | SALES_MANAGER (Supervisor Lokasi) | Finance proyek | DBO | ACCOUNTANT, APPROVER, CONTROLLER, AUDITOR |
|---|---|---|---|---|---|---|
| property_sale.view | Y | Y | Y | Y | Y | Y |
| property_buyer.view |  | Y | Y | Y | Y |  |
| property_buyer.identity |  | Y |  | Y |  |  |
| property_sale.reserve | Y | Y |  |  |  |  |
| property_sale.extend |  |  | Y |  | Y |  |
| unit_discount.request | Y |  |  |  | Y |  |
| payment_proof.upload |  | Y |  |  |  |  |
| payment_proof.verify |  |  |  | Y |  |  |
| property_sale.manage |  | Y |  |  |  |  |
| project_sales.submit |  | Y |  |  |  |  |
| unit_change.request |  | Y |  |  |  |  |
| unit_floor_price.manage |  |  |  | Y (`PROJECT_FINANCE`) |  |  |
| ppjb.verify |  |  |  | Y |  |  |
| unit_cancellation.settle |  |  |  | Y |  |  |
| project_sales.approve |  |  |  |  | Y |  |
| unit_change.approve |  |  |  |  | Y |  |
| unit_discount.approve |  |  |  |  | Y |  |
| sale_addendum.approve |  |  |  |  | Y |  |
| unit_cancellation.approve |  |  | Y (sebelum PPJB) |  | Y (setelah PPJB) |  |
| property_settings.view |  |  |  |  | Y | Y (AUDITOR) |
| property_settings.manage |  |  |  |  | Y |  |

`SALES_ADMIN` juga memegang `master_data.view` dan `customer.draft`. SCR-73 memakai `report.view`. Pengaturan P-01 sampai P-24 memakai `ops_settings.manage`, dan perubahan P-12, P-16, P-22, dan P-23 disetujui `ops_settings.approve` (DOC-25 K74, K86). DBO dapat mengubah P-01, P-02, P-03, dan P-13 untuk project-nya dengan `property_settings.manage` (DOC-25 K76).

### 3.4 Aturan segregation of duties

| ID | Aturan | Penegakan | Referensi |
|---|---|---|---|
| SOD-01 | Pembuat voucher tidak dapat menyetujui voucher yang sama bila `self_approval_allowed = Tidak`. Nilainya dikunci Tidak (29 Des 2026, DOC-25 K73). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO (pemegang `BU_APPROVER` pada BU atau project dokumen, DOC-25 K77), langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (31 Des 2026, DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. | Blokir, ACC-VAL-013 | FR-018, BR-011 |
| SOD-02 | Pada approval bertingkat, satu user tidak dapat menyetujui lebih dari satu step pada voucher yang sama. | Blokir, ACC-VAL-013 | FR-022 |
| SOD-03 | Pengaju impor saldo awal, atau pembatalannya, tidak dapat menyetujui pengajuan yang sama. | Blokir, ACC-VAL-013 | FR-026 |
| SOD-04 | `TENANT_ADMIN` tidak otomatis memiliki permission keuangan; penggabungan role dicatat di audit. | Desain matriks | Spesifikasi §3 |
| SOD-05 | Service account tidak dapat diberi `voucher.approve`, `period.close`, `period.reopen`, atau permission `*.manage`. | Blokir saat assignment | BR-012 |
| SOD-06 | Sesi akses dukungan tidak dapat melakukan approve, post, reversal, close, atau reopen. | Blokir | FR-005 |
| SOD-07 | Kombinasi `voucher.create` + `voucher.approve` pada satu user diperbolehkan hanya bila SOD-01 aktif; laporan audit kombinasi role tersedia. | Peringatan + laporan | FR-018 |
| SOD-08 | Pembuat draft jurnal dari baris rekening koran tidak dapat memposting jurnal yang sama. Aktif bila CFG-P02 = Tidak. | Blokir, ACC-VAL-013 | FR-046, FR-052 |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. | Blokir, ACC-VAL-013 | FR-047, FR-052 |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. | Blokir, ACC-VAL-013 | R-33.7 |
| SOD-11 | Pengisi harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui proyek yang memuat harga itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). | Blokir, ACC-VAL-013 | DOC-25 K37; DOC-20 DR-OPS-044 |
| SOD-12 | Pengaju perubahan harga jual, harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui pengajuan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). | Blokir, ACC-VAL-013 | DOC-25 K39; DOC-20 DR-OPS-047 |
| SOD-13 | Pengaju pembatalan unit, addendum (termasuk ganti nama dan pindah unit sebelum PPJB, K86), RAB, dan biaya awal unit tidak dapat menyetujui pengajuannya. Pengecualian DBO di SOD-01 **tidak berlaku** (28 Des 2026; untuk addendum dan RAB **Usulan**). | Blokir, ACC-VAL-013 | DOC-25 K33, K46, K47, K50 |
| SOD-14 | Pengunggah bukti bayar unit tidak dapat menerima bukti yang sama, dan pengaju PPJB atau ganti nama tidak dapat memeriksanya (28 dan 31 Des 2026, **Usulan**). | Blokir, ACC-VAL-013 | DOC-25 K53, K86; FD-46 |
| SOD-15 | Pengaju perubahan alur persetujuan tidak dapat menyetujui perubahan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (29 Des 2026). | Blokir, ACC-VAL-013 | DOC-25 K62, K73; DOC-24 D-WF-12 |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). | Blokir, ACC-VAL-013 | DOC-25 K74, K75; K93, K96; R-34.18, R-34.22, R-24.4, R-03.7, R-44.2 |
| SOD-17 | Penjual unit (Sales penanggung jawab atau pembuat penjualannya) tidak dapat memperpanjang keep atau booking-nya sendiri. Pengecualian DBO di SOD-01 **tidak berlaku** (31 Des 2026). | Blokir, ACC-VAL-013 | DOC-25 K90; R-45.17 |
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. | Blokir, ACC-VAL-013 | DOC-18 FR-PU-002 |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). | Blokir, ACC-VAL-013 | DOC-18 FR-PU-006 |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. | Blokir, ACC-VAL-013 | DOC-18 FR-PU-010 |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. | Blokir, ACC-VAL-013 | DOC-18 FR-PU-012 |
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026). | Blokir, ACC-VAL-013 | DOC-18 FR-ST-009 |
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut. | Blokir, ACC-VAL-013 | DOC-18 FR-SL-004 |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut. | Blokir, ACC-VAL-013 | DOC-18 FR-SL-005 |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama; aktif bila CFG-PU09 = Tidak. | Blokir, ACC-VAL-013 | DOC-18 FR-PU-008 |
| OPS-SOD-09 | Pembuat, yang mengetahui, verifikator, dan semua pengotorisasi Voucher Pengeluaran adalah orang berbeda. | Blokir, ACC-VAL-013 | DOC-18 FR-PU-021; FD-43 |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). | Blokir, ACC-VAL-013 | FD-43 |

SOD-08 dan SOD-09 dapat dinonaktifkan lewat parameter grup karena dalam praktik tugas tersebut bisa dipegang orang yang sama (D-ORG-06). Perubahan parameter tercatat di audit trail. OPS-SOD-01–08 dirinci di DOC-18 §10.1; hanya OPS-SOD-08 yang dapat dinonaktifkan (CFG-PU09).

## 4. Navigasi dan layar

### 4.0 Katalog layar (sumber resmi nama layar)

Setiap layar punya **satu nama resmi berbahasa Inggris** (bahasa sumber, ditetapkan 8 Des 2026). Nama ini dipakai di menu, judul layar, dokumen, kode, dan kunci terjemahan. Label bahasa Indonesia adalah terjemahan yang tampil bila pengguna memilih `id-ID` (FD-42). Semua dokumen merujuk layar dengan **kode SCR + nama resmi**; label menu wajib sama dengan nama resmi. Keterangan seperti prioritas, FD, atau cakupan ditulis di kolomnya sendiri, tidak ditempel di nama.

| SCR | Official name (en) | Label id-ID | Module | FD | Menu path (en) |
|---|---|---|---|---|---|
| SCR-01 | Setup Wizard | Wizard Pengaturan Awal | Settings | FD-02 | Settings › Setup Wizard |
| SCR-02 | Company | Perusahaan | Settings | FD-03 | Settings › Company |
| SCR-03 | Fiscal Year & Periods | Tahun Fiskal & Periode | Settings | FD-03 | Settings › Fiscal Year & Periods |
| SCR-04 | Chart of Accounts | Bagan Akun | Settings | FD-04, FD-31 | Settings › Chart of Accounts |
| SCR-05 | Cost Center | Pusat Biaya | Settings | FD-05 | Settings › Cost Center |
| SCR-06 | Accounting Dimension | Dimensi Akuntansi | Settings | FD-06 | Settings › Accounting Dimension |
| SCR-07 | Dimension Filter | Filter Dimensi | Settings | FD-06 | Settings › Dimension Filter |
| SCR-08 | Voucher Type & Numbering Series | Tipe Voucher & Seri Penomoran | Settings | FD-07 | Settings › Voucher Type & Numbering Series |
| SCR-09 | Approval Rule | Aturan Persetujuan | — | FD-09 | **Tidak dibangun.** Digantikan SCR-59 (DOC-25 K5, K73) |
| SCR-10 | Closing Checklist Template | Template Checklist Tutup Buku | Settings | FD-14 | Settings › Closing Checklist Template |
| SCR-11 | Voucher List | Daftar Voucher | Accounting | FD-08 | Accounting › Voucher List |
| SCR-12 | Voucher | Voucher | Accounting | FD-08, FD-30 | Accounting › Voucher |
| SCR-13 | Approval Inbox | Kotak Persetujuan | Home | FD-09 | Home › Approval Inbox |
| SCR-14 | Opening Balance Import | Impor Saldo Awal | Accounting | FD-13 | Accounting › Opening Balance Import |
| SCR-15 | Period Closing | Tutup Periode | Accounting | FD-14 | Accounting › Period Closing |
| SCR-16 | General Ledger | Buku Besar | Reports | FD-15 | Reports › General Ledger |
| SCR-17 | Trial Balance | Neraca Saldo | Reports | FD-15 | Reports › Trial Balance |
| SCR-18 | Profit & Loss and Balance Sheet | Laba Rugi & Neraca | Reports | FD-15 | Reports › Profit & Loss and Balance Sheet |
| SCR-19 | Dimension Analysis | Analisis Dimensi | Reports | FD-15 | Reports › Dimension Analysis |
| SCR-20 | My Exports | Ekspor Saya | Reports | FD-16 | Reports › My Exports |
| SCR-21 | Integration Monitor | Monitor Integrasi | Integration | FD-18 | Integration › Integration Monitor |
| SCR-22 | Integration Reconciliation | Rekonsiliasi Integrasi | Integration | FD-18 | Integration › Integration Reconciliation |
| SCR-23 | Users & Roles | Pengguna & Role | Administration | FD-19 | Administration › Users & Roles |
| SCR-24 | Support Access | Akses Dukungan | Administration | FD-20 | Administration › Support Access |
| SCR-25 | Audit Trail | Jejak Audit | Administration | FD-21 | Administration › Audit Trail |
| SCR-26 | Report Definition | Definisi Laporan | Settings | — (P1) | Settings › Report Definition |
| SCR-27 | Organization Tree | Pohon Organisasi | Settings | FD-22 | Settings › Organization Tree |
| SCR-28 | Company–Project Assignment | Penugasan PT–Project | Settings | FD-22 | Settings › Company–Project Assignment |
| SCR-29 | Group Parameters | Parameter Grup | Settings | FD-24 | Settings › Group Parameters |
| SCR-30 | Bank Account | Rekening Bank | Cash & Bank | FD-25 | Cash & Bank › Bank Account |
| SCR-31 | Bank Statement & Matching | Rekening Koran & Pencocokan | Cash & Bank | FD-26 | Cash & Bank › Bank Statement & Matching |
| SCR-32 | Bank Reconciliation | Rekonsiliasi Bank | Cash & Bank | FD-27 | Cash & Bank › Bank Reconciliation |
| SCR-33 | Hierarchical Reports | Laporan Berjenjang | Reports | FD-28 | Reports › Hierarchical Reports |
| SCR-34 | Company Setup from Template | Inisiasi PT dari Template | Settings | FD-23 | Settings › Company Setup from Template |
| SCR-35 | Group Dashboard | Dashboard Grup | Home | FD-29 | Home › Group Dashboard |
| SCR-36 | Journal Template | Template Jurnal | Accounting | FD-32 | Accounting › Journal Template |
| SCR-37 | Sales Invoice | Faktur Penjualan | Accounting | FD-33 | Sales › Sales Invoice; Accounting › Sales Invoice |
| SCR-38 | Purchase Invoice | Faktur Pembelian | Accounting | FD-33 | Purchasing › Purchase Invoice; Accounting › Purchase Invoice |
| SCR-39 | Payment Entry | Pembayaran | Accounting | FD-33 | Sales › Payment Entry; Purchasing › Payment Entry; Accounting › Payment Entry |
| SCR-40 | Item | Barang | Inventory | FD-34 | Inventory › Item |
| SCR-41 | Item Group & UOM | Kelompok Barang & Satuan | Inventory | FD-34 | Inventory › Item Group & UOM |
| SCR-42 | Customer | Pelanggan | Sales | FD-34 | Sales › Customer |
| SCR-43 | Supplier | Pemasok | Purchasing | FD-34 | Purchasing › Supplier |
| SCR-44 | Price List & Item Price | Daftar Harga & Harga Barang | Sales | FD-34 | Sales › Price List & Item Price; Purchasing › Price List & Item Price |
| SCR-45 | Warehouse | Gudang | Inventory | FD-34 | Inventory › Warehouse |
| SCR-46 | Quotation | Penawaran | Sales | FD-35 | Sales › Quotation |
| SCR-47 | Sales Order | Pesanan Penjualan | Sales | FD-35 | Sales › Sales Order |
| SCR-48 | Delivery Note | Surat Jalan | Sales | FD-35, FD-38 | Sales › Delivery Note |
| SCR-49 | Material Request | Permintaan Barang | Purchasing | FD-36 | Purchasing › Material Request |
| SCR-50 | Purchase Order | Pesanan Pembelian | Purchasing | FD-36 | Purchasing › Purchase Order |
| SCR-51 | Purchase Receipt | Penerimaan Barang | Purchasing | FD-36, FD-38 | Purchasing › Purchase Receipt |
| SCR-52 | Direct Purchase | Belanja Langsung | Purchasing | FD-37 | Purchasing › Direct Purchase |
| SCR-53 | Stock Entry | Mutasi Stok | Inventory | FD-38 | Inventory › Stock Entry |
| SCR-54 | Stock Reconciliation | Stok Opname | Inventory | FD-39 | Inventory › Stock Reconciliation |
| SCR-55 | Stock Reports & Valuation | Laporan Stok & Valuasi | Inventory | FD-40, FD-41 | Inventory › Stock Reports & Valuation |
| SCR-56 | Operations Settings | Pengaturan Operasional | Settings | FD-34 | Settings › Operations Settings |
| SCR-57 | Master Data Import | Impor Master Data | Settings | FD-34 | Settings › Master Data Import |
| SCR-58 | Default Accounts & Finance Settings | Akun Default & Pengaturan Keuangan | Settings | FD-34 | Settings › Default Accounts & Finance Settings |
| SCR-59 | Workflow | Alur Persetujuan | Settings | FD-49 | Settings › Accounting › Workflow. Menggantikan SCR-09 (DOC-25 K5, K73) |
| SCR-60 | Approval Delegation | Delegasi Persetujuan | Home | FD-09 (usulan, DOC-24 §12) | Home › Approval Delegation. P1; modulnya dipilih 17 Des 2026 (D-WF-01, DOC-25 K5) |
| SCR-66 | Disbursement Voucher | Voucher Pengeluaran | Accounting | FD-43 | Accounting › Disbursement Voucher; Purchasing › Disbursement Voucher |
| SCR-67 | Expense Type | Jenis Biaya | Settings | FD-44 | Settings › Accounting › Expense Type |
| SCR-68 | Unit Stock | Stok Unit | Sales | FD-45 | Sales › Unit Stock |
| SCR-69 | Project Sales Approval | Persetujuan Proyek | Sales | FD-45 | Sales › Project Sales Approval |
| SCR-70 | Unit Sale | Penjualan Unit | Sales | FD-46 | Sales › Unit Sale |
| SCR-71 | Payment Proof Review | Pemeriksaan Bukti Bayar | Sales | FD-46 | Sales › Payment Proof Review |
| SCR-72 | Unit Cancellation | Pembatalan Unit | Sales | FD-47 | Sales › Unit Cancellation |
| SCR-73 | Property Reports | Laporan Properti | Sales | FD-47 | Sales › Property Reports |
| SCR-74 | Project Budget | Anggaran Proyek | Purchasing | FD-48 | Purchasing › Project Budget. Dua tab wajib go-live, dua tab menyusul (DOC-25 K72) |

SCR-46, SCR-47, dan SCR-48 dibangun setelah go-live (26 Des 2026, DOC-25 K35). Nomor 61 sampai 65 sengaja dilewati, karena sudah dipakai usulan kustomisasi form.

**Menu, kelompok, dan item menu tanpa layar** (nama resmi dan label `id-ID`):

| Jenis | Official name (en) | Label id-ID |
|---|---|---|
| Menu | Home | Beranda |
| Menu | Sales | Penjualan |
| Menu | Purchasing | Pembelian |
| Menu | Inventory | Persediaan |
| Menu | Accounting | Keuangan |
| Menu | Cash & Bank | Kas & Bank |
| Menu | Reports | Laporan |
| Menu | Integration | Integrasi |
| Menu | Settings | Pengaturan |
| Menu | Administration | Administrasi |
| Group | Transactions | Transaksi |
| Group | Billing (shortcut) | Tagihan (pintasan) |
| Group | Settings (shortcut) | Pengaturan (pintasan) |
| Group | Property | Properti |
| Group | Budget | Anggaran |
| Group | Masters | Master |
| Group | Reports | Laporan |
| Group | Valuation | Valuasi |
| Group | Journal | Jurnal |
| Group | Receivables & Payables | Piutang & Utang |
| Group | Opening Balance | Saldo Awal |
| Group | Period Closing | Penutupan |
| Group | Financial | Keuangan |
| Group | Operational | Operasional |
| Group | Company & Organization | Perusahaan & Organisasi |
| Group | Accounting | Akuntansi |
| Group | Operations | Operasional |
| Item | Sales Reports | Laporan Penjualan |
| Item | Purchasing Reports | Laporan Pembelian |
| Item | Operational Reports | Laporan Operasional |

Layar yang muncul di lebih dari satu menu (pintasan) tetap satu layar dengan nama resmi yang sama; isinya disaring sesuai menu asal. SCR-44 di menu Sales menampilkan price list jual, di menu Purchasing price list beli; keterangan `(selling)`/`(buying)` di §4. Dengan cara yang sama, SCR-56 di menu Sales, Purchasing, dan Inventory hanya menampilkan pengaturan `(property)`, `(purchasing)`, atau `(stock)` (DOC-25 K76).1 adalah filter, bukan nama layar baru.

### 4.1 Struktur menu

Menu dikelompokkan **per modul bisnis**, master data berada di modul pemiliknya, dan faktur/pembayaran (milik Accounting, D-OPS-07) muncul sebagai pintasan di Sales dan Purchasing. Acuan perilaku: Odoo (app per modul), ERPNext (workspace per modul), Accurate. Ditetapkan 8 Des 2026 (DOC-22 §A); **nama menu, kelompok, dan layar memakai nama resmi bahasa Inggris** (8 Des 2026), label Indonesia di §4.0 dan katalog terjemahan (FD-42). Jalur menu ditulis `Menu › Screen`.

| Menu | Group | Screen (official name) | SCR | Permission minimum |
|---|---|---|---|---|
| Home | — | Group Dashboard | SCR-35 | report.view (scope ORG_UNIT atau Company); aksi rekonsiliasi: bank.reconcile, bank.reconciliation.sign |
|  | — | Approval Inbox | SCR-13 | Salah satu permission persetujuan: voucher.approve, material_request.approve, purchase_order.approve, price.override, credit_limit.override, direct_purchase.approve, stock_reconciliation.verify, stock_reconciliation.approve, purchase_invoice.verify, payment_entry.verify; Voucher Pengeluaran (FD-43): disbursement_voucher.acknowledge/verify/authorize; jenis biaya: ops_settings.approve; usulan (DOC-18 §3.2): spk.approve; penjualan unit (K53): project_sales.approve, unit_change.approve, unit_discount.approve, ppjb.verify, sale_addendum.approve, unit_cancellation.approve |
|  | — | Approval Delegation (usulan, P1) | SCR-60 | workflow.delegate (usulan, belum ada di §3.3) |
| Sales | Property | Unit Stock | SCR-68 | property_sale.view; property_sale.reserve; unit_change.request |
|  | Property | Project Sales Approval | SCR-69 | project_sales.submit; unit_floor_price.manage; persetujuan: project_sales.approve |
|  | Property | Unit Sale | SCR-70 | property_sale.view; property_sale.manage; unit_discount.request; payment_proof.upload |
|  | Property | Payment Proof Review | SCR-71 | payment_proof.verify |
|  | Property | Unit Cancellation | SCR-72 | property_sale.manage; unit_cancellation.settle; persetujuan: unit_cancellation.approve |
|  | Property | Property Reports | SCR-73 | report.view |
|  | Transactions | Quotation | SCR-46 | quotation.manage |
|  | Transactions | Sales Order | SCR-47 | sales_order.create / sales_order.submit; sales_order.close; persetujuan: price.override, credit_limit.override |
|  | Transactions | Delivery Note | SCR-48 | delivery_note.submit; retur: sales_return.submit |
|  | Billing (shortcut) | Sales Invoice | SCR-37 | sales_invoice.submit (ubah); ops_document.view atau sales_order.create (lihat) |
|  | Billing (shortcut) | Payment Entry | SCR-39 | payment_entry.create (ubah); ops_document.view atau sales_order.create (lihat) |
|  | Masters | Customer | SCR-42 | customer.manage (ubah); customer.draft (draft); master_data.view (lihat) |
|  | Masters | Price List & Item Price (selling) | SCR-44 | sales_price.manage (ubah); master_data.view (lihat) |
|  | Reports | Sales Reports (RPT-OPS-04, 06, 10, 13) | — (GAP-11) | report.view |
|  | Settings (shortcut) | Operations Settings (property) | SCR-56 | property_settings.view (lihat); property_settings.manage (ubah) |
| Purchasing | Transactions | Material Request | SCR-49 | material_request.create / material_request.approve |
|  | Transactions | Purchase Order | SCR-50 | purchase_order.create / purchase_order.approve; supplier_quotation.manage |
|  | Transactions | Purchase Receipt | SCR-51 | purchase_receipt.submit |
|  | Transactions | Direct Purchase | SCR-52 | direct_purchase.create / direct_purchase.approve |
|  | Budget | Project Budget | SCR-74 | budget.view (lihat); budget.manage (ubah); persetujuan: budget.approve |
|  | Billing (shortcut) | Disbursement Voucher | SCR-66 | disbursement_voucher.create / .acknowledge; voucher.view (lihat) |
|  | Billing (shortcut) | Purchase Invoice | SCR-38 | purchase_invoice.create / purchase_invoice.verify |
|  | Billing (shortcut) | Payment Entry | SCR-39 | payment_entry.create (ubah); ops_document.view atau purchase_order.create (lihat) |
|  | Masters | Supplier | SCR-43 | supplier.manage (ubah); supplier.draft (draft); master_data.view (lihat) |
|  | Masters | Price List & Item Price (buying) | SCR-44 | purchase_price.manage (ubah); master_data.view (lihat) |
|  | Reports | Purchasing Reports (RPT-OPS-05, 07, 08, 12) | — (GAP-11) | report.view |
|  | Settings (shortcut) | Operations Settings (purchasing) | SCR-56 | ops_settings.view (lihat) |
| Inventory | Transactions | Stock Entry | SCR-53 | stock_entry.create / stock_entry.submit; antar-PT: stock_transfer.intercompany; mundur tanggal: stock.backdate |
|  | Transactions | Stock Reconciliation | SCR-54 | stock_reconciliation.create / stock_reconciliation.verify / stock_reconciliation.approve |
|  | Valuation | Stock Reports & Valuation | SCR-55 | report.view (scope Company); repost manual: stock.repost |
|  | Masters | Item | SCR-40 | item.manage (ubah); master_data.view (lihat) |
|  | Masters | Item Group & UOM | SCR-41 | item.manage (ubah); master_data.view (lihat) |
|  | Masters | Warehouse | SCR-45 | warehouse.manage (ubah, scope Company); master_data.view (lihat) |
|  | Settings (shortcut) | Operations Settings (stock) | SCR-56 | ops_settings.view (lihat) |
| Accounting | Journal | Voucher List | SCR-11 | voucher.view |
|  | Journal | Voucher | SCR-12 | voucher.create / voucher.view |
|  | Journal | Journal Template | SCR-36 | voucher.create (pakai), master.manage (kelola template) |
|  | Receivables & Payables | Sales Invoice | SCR-37 | sales_invoice.submit (dokumen milik Accounting, D-OPS-07) |
|  | Receivables & Payables | Purchase Invoice | SCR-38 | purchase_invoice.create / purchase_invoice.verify (dokumen milik Accounting, D-OPS-07) |
|  | Receivables & Payables | Disbursement Voucher | SCR-66 | disbursement_voucher.create / .acknowledge / .verify / .authorize; voucher.view (lihat) |
|  | Receivables & Payables | Payment Entry | SCR-39 | payment_entry.create / payment_entry.submit / payment_entry.verify; persetujuan lewat Approval Inbox (FD-09) |
|  | Opening Balance | Opening Balance Import | SCR-14 | opening_balance.import / opening_balance.approve |
|  | Period Closing | Period Closing | SCR-15 | period.close |
| Cash & Bank | — | Bank Account | SCR-30 | bank_account.manage (ubah), voucher.view (lihat) |
|  | — | Bank Statement & Matching | SCR-31 | bank.statement.import, bank.reconcile |
|  | — | Bank Reconciliation | SCR-32 | bank.reconcile, bank.reconciliation.sign |
| Reports | Financial | General Ledger | SCR-16 | report.view |
|  | Financial | Trial Balance | SCR-17 | report.view |
|  | Financial | Profit & Loss and Balance Sheet | SCR-18 | report.view |
|  | Financial | Dimension Analysis | SCR-19 | report.view |
|  | Financial | Hierarchical Reports | SCR-33 | report.view (scope ORG_UNIT atau Company) |
|  | Operational | Operational Reports | SCR-55 (stock); others GAP-11 | report.view |
|  | — | My Exports | SCR-20 | report.export |
| Integration | — | Integration Monitor | SCR-21 | integration.monitor |
|  | — | Integration Reconciliation | SCR-22 | integration.reconcile |
| Settings | Company & Organization | Setup Wizard | SCR-01 | setup.manage |
|  | Company & Organization | Company | SCR-02 | company.manage (ubah), voucher.view (lihat); persetujuan kebijakan: ops_settings.approve |
|  | Company & Organization | Fiscal Year & Periods | SCR-03 | company.manage |
|  | Company & Organization | Organization Tree | SCR-27 | org.manage (ubah), report.view (lihat) |
|  | Company & Organization | Company–Project Assignment | SCR-28 | pt_assignment.manage |
|  | Company & Organization | Company Setup from Template | SCR-34 | pt.initiate |
|  | Company & Organization | Group Parameters | SCR-29 | group_param.manage (ubah), report.view scope Organisasi (lihat); persetujuan: ops_settings.approve |
|  | Accounting | Chart of Accounts | SCR-04 | master.manage (ubah), report.view (lihat saldo dan slicer) |
|  | Accounting | Cost Center | SCR-05 | master.manage |
|  | Accounting | Accounting Dimension | SCR-06 | dimension.manage |
|  | Accounting | Dimension Filter | SCR-07 | dimension.manage |
|  | Accounting | Voucher Type & Numbering Series | SCR-08 | numbering.manage |
|  | Accounting | Workflow | SCR-59 | workflow.manage, workflow.approve, workflow.view |
|  | Accounting | Closing Checklist Template | SCR-10 | checklist.manage |
|  | Accounting | Report Definition | SCR-26 | company.manage |
|  | Accounting | Default Accounts & Finance Settings | SCR-58 | finance_default.manage |
|  | Accounting | Expense Type | SCR-67 | expense_type.manage (ubah); master_data.view (lihat); persetujuan: ops_settings.approve |
|  | Operations | Operations Settings | SCR-56 | ops_settings.manage (ubah); ops_settings.view, property_settings.view (lihat, per kelompok); property_settings.manage (ubah pengaturan yang dikelola Properti); persetujuan: ops_settings.approve |
|  | — | Master Data Import | SCR-57 | permission kelola master sesuai jenis yang diimpor: item.manage, customer.manage, supplier.manage, sales_price.manage, purchase_price.manage, warehouse.manage, finance_default.manage, project_sales.submit, unit_floor_price.manage |
| Administration | — | Users & Roles | SCR-23 | user.manage |
|  | — | Support Access | SCR-24 | support.approve |
|  | — | Audit Trail | SCR-25 | audit.view |

Layar SCR-40–SCR-58 (modul operasional) dirinci pada FD-34–FD-41, layar SCR-68–SCR-73 (penjualan unit) pada FD-45–FD-47, SCR-74 (anggaran proyek) pada FD-48, serta SCR-66 dan SCR-67 (Voucher Pengeluaran dan jenis biaya) pada FD-43 dan FD-44; field dan aksi per layar mengacu DOC-18 §6 dan DOC-19 §4. Pintasan Sales Invoice, Purchase Invoice, dan Payment Entry di menu Sales dan Purchasing membuka layar yang sama dengan menu Accounting, disaring ke dokumen modul tersebut; hak ubah tetap mengikuti permission Accounting. Baris "Operational Reports" adalah tautan, bukan layar baru.

Menu yang tidak diizinkan tidak ditampilkan; akses langsung melalui URL/API tetap ditolak server (ACC-VAL-014).

### 4.2 Elemen UI bersama

| Elemen | Perilaku |
|---|---|
| Header konteks | Menampilkan nama tenant (read-only) dan **Company switcher** yang hanya berisi Company dalam scope user (FDD-10). Pergantian Company mereset filter layar aktif. |
| Pemilih bahasa | Di menu profil pada header: daftar bahasa aktif (CFG-A08, P0 `en-US` dan `id-ID`). Pilihan disimpan di profil pengguna dan langsung berlaku tanpa logout (FD-42). |
| Badge status | Warna dan label konsisten: DRAFT, SUBMITTED, APPROVED, POSTED, REJECTED, CANCELLED, REVERSED. Kode status tetap bahasa Inggris; label tampil sesuai bahasa pengguna (R-42.2, R-42.3). |
| Panel validasi | Daftar error dengan kode ACC-VAL, nomor baris, field, dan pesan; klik error memfokuskan field terkait. |
| Tab Riwayat | Riwayat status (pelaku, waktu, alasan) dan event audit terkait objek. |
| Tab Lampiran dan Komentar | Unggah, unduh, komentar (FD-12). |
| Pemilih nilai dimensi | Kolom/filter per dimensi aktif; ketik kode atau nama untuk mencari record master (seperti tag); untuk master hierarkis tersedia opsi "termasuk turunan". |
| Format angka | Mengikuti locale pengguna untuk tampilan; input diterima dalam format locale dan disimpan sesuai presisi setup (NFR-015). |
| Correlation ID | Setiap pesan error teknis menampilkan correlation ID untuk dilaporkan ke Service Desk. |
| Node switcher | Di layar laporan (SCR-16–SCR-19, SCR-33), pemilih node struktur organisasi: Organisasi, BU, Project, sub-project, PT utuh, atau porsi PT di satu project (tidak ada pilihan Sub BU, D-ORG-16). Hanya node dalam scope pengguna dan turunannya yang dapat dipilih; node di atasnya tampil terkunci di breadcrumb. Pengguna dengan beberapa scope project memilih di antara project-project tersebut. |
| Badge struktur | PT yang ikut lebih dari satu project diberi tanda "multi-project"; bila lintas Bisnis Unit, "lintas BU". Rekening yang dipakai lebih dari satu project diberi tanda "bersama". |
| Panel peringatan | Peringatan ACC-WARN tampil kuning (mendekati negatif) atau merah (negatif) dan tidak memblokir kecuali CFG-P05 = Ya. |

## 5. Desain fungsional per area

### FD-01 Konteks tenant, login, dan Company switcher

**Referensi:** FR-001–FR-003, BR-001, BR-016, SD-01.

| Aturan | Deskripsi |
|---|---|
| R-01.1 | Tenant ditentukan dari akun login di `erp_master` (DOC-25 K51); pengguna tidak memilih tenant. |
| R-01.2 | Setelah login, sistem memuat daftar Company dalam scope user. Bila hanya satu, langsung aktif; bila lebih, Company terakhir dipakai menjadi default. |
| R-01.3 | Semua layar dan API memakai Company aktif sebagai filter wajib; ID objek milik Company/tenant lain menghasilkan respons "tidak ditemukan" (tidak membocorkan keberadaan objek). |
| R-01.4 | Bila hak user dicabut saat sesi berjalan, aksi berikutnya ditolak berdasarkan hak terbaru (skenario §11.10 SRS). |
| R-01.5 | Company berstatus INACTIVE tetap dapat dibuka untuk laporan oleh pemegang `report.view`, tetapi tidak menerima transaksi baru. |
| R-01.6 | **Login dua langkah** (DOC-25 K84, K98). Pengguna dengan role yang mewajibkannya mengisi kode dari aplikasi autentikator setelah sandi. Bila perangkatnya belum terdaftar, ia mendaftarkannya dulu sebelum membuka layar lain, lalu menyimpan kode cadangan. Kode cadangan hanya tampil sekali dan sekali pakai. Wajib untuk role keuangan dan admin sejak go-live. Bila fiturnya terlambat, kewajibannya dinyalakan per role. |

### FD-02 Initial Setup Wizard (SCR-01)

**Referensi:** FR-037, BR-004, ERD §8, CFG-A.

**Langkah wizard:**

| Langkah | Field | Tipe | Wajib | Aturan |
|---|---|---|---|---|
| 1. Presisi | Presisi nominal | Angka 0–6 | Ya | Default 2 |
| | Presisi kurs | Angka 0–9 | Ya | Default 9; dipakai saat multi-currency aktif |
| 2. Pembulatan | Metode pembulatan | Pilihan: HALF_UP (commercial), HALF_EVEN (banker's) | Ya | Default HALF_UP; layar menampilkan contoh 10,005 → 10,01 / 10,00 |
| | Toleransi keseimbangan | Angka ≥ 0 | Ya | Default 0 |
| 3. Round-off | Batas round-off otomatis | Angka ≥ 0 | Ya | Default 1 unit terkecil × jumlah baris (**Ditetapkan (7 Des 2026, penerapan usulan)**) |
| | Origin yang boleh round-off otomatis | Multi-pilih: INTEGRATION, SYSTEM, IMPORT, MANUAL | Ya | Default INTEGRATION, SYSTEM |
| 4. Ringkasan | — | — | — | Tampilkan ringkasan dan peringatan bahwa parameter terkunci setelah posting pertama; tombol **Selesaikan Setup** |

**Aturan:**

| Aturan | Deskripsi |
|---|---|
| R-02.1 | Wizard dapat disimpan sebagai draft dan dilanjutkan; status `DRAFT` → `COMPLETED` saat **Selesaikan Setup**. |
| R-02.2 | Selama belum COMPLETED, semua aksi posting ditolak (ACC-VAL-017). Master data boleh disiapkan. |
| R-02.3 | Setelah posting pertama, parameter terkunci: metode pembulatan read-only; presisi hanya dapat dinaikkan melalui tombol **Naikkan Presisi** (permission `setup.change_precision`, alasan wajib, ACC-VAL-025 bila menurunkan). |
| R-02.4 | Perubahan presisi hanya berlaku untuk transaksi baru; nilai historis tidak dihitung ulang. |
| R-02.5 | Setiap penyimpanan dan perubahan tercatat di audit trail dengan nilai sebelum/sesudah. |

### FD-03 Company, fiscal year, dan periode (SCR-02, SCR-03)

**Referensi:** FR-002, FR-006, FR-024, CFG-B, CFG-C.

**Field Company:**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Kode Company | Teks ≤ 20 | Ya | Unik per tenant; tidak dapat diubah setelah ada transaksi |
| Nama legal | Teks | Ya | |
| Singkatan | Teks ≤ 10 | Ya | Dipakai token `{COMPANY}` pada nomor voucher |
| Mata uang dasar | Pilihan ISO 4217 | Ya | Tidak dapat diubah setelah ada transaksi |
| Status PKP | Ya / Tidak | Ya | Default Tidak. PPN keluaran dicatat hanya bila PT sudah PKP pada tanggal transaksi (DOC-25 K22, K68) |
| Mulai PKP | Tanggal | Ya bila PKP | Sesuai surat pengukuhan. Perubahannya tercatat di audit trail |
| Akun round-off | Lookup akun posting | Ya sebelum aktif | Akun posting aktif milik Company |
| Cost Center round-off | Lookup Cost Center | Ya bila akun round-off mewajibkan | |
| Cost Center default (v0.9) | Lookup Cost Center posting | Ya sebelum aktif | Cost Center utama milik Company, diisi template (pola ERPNext *Main*); dipakai bila dokumen operasional atau integrasi tidak membawa Cost Center pada akun yang mewajibkannya (FDD-12) |
| Akun default (v0.9) | Daftar peran akun → akun posting | Peran wajib: ya sebelum aktif | Diisi otomatis dari template; ditampilkan read-only di sini dan diubah di SCR-58 (R-03.6). Daftar peran dan akun template: `Model-Data-Accounting_DOC-06.md` (DOC-06) §5.2.1 |
| Kebijakan | Self-approval (dikunci Tidak, DOC-25 K73), approval default (Ya/Tidak), kebijakan backdating, tutup periode berurutan (default Ya), batas selisih pelunasan (default kosong) | Ya | Berlaku efektif sejak tanggal; histori kebijakan tersimpan. Perubahannya disetujui orang kedua (R-03.7) |
| Status | DRAFT / ACTIVE / INACTIVE | Ya | Lihat R-03.1 |

| Aturan | Deskripsi |
|---|---|
| R-03.1 | Company hanya dapat diaktifkan bila: initial setup COMPLETED, minimal satu fiscal year dengan periode, akun round-off terisi, setiap tipe voucher aktif memiliki series default, dan (v0.9) semua peran akun default wajib serta Cost Center default terisi (DOC-06 DR-029). Tombol **Aktifkan** menampilkan checklist yang belum terpenuhi, termasuk nama peran akun default yang kosong (ACC-VAL-042). |
| R-03.2 | Fiscal year: kode, tanggal mulai, tanggal akhir; tidak boleh tumpang tindih dalam Company (ACC-VAL-002). |
| R-03.3 | Tombol **Buat Periode** menghasilkan periode bulanan otomatis untuk rentang fiscal year; periode baru berstatus OPEN. Default bulanan; pola periode lain tersedia dan diatur Accounting sebelum tahun buku dibuka (diputuskan 16 Des 2026, CFG-C03, DOC-25 A11). Layar untuk pola lain belum dirancang. |
| R-03.4 | Rentang periode tidak dapat diubah bila sudah ada voucher di dalamnya. |
| R-03.5 | Pada organisasi berjenjang, Company PT baru dibuat melalui **Inisiasi PT dari Template** (FD-23, SCR-34) agar COA grup, kebijakan, tipe voucher, series, aturan approval, dan checklist seragam. Pembuatan manual lewat layar ini tetap tersedia untuk kasus khusus dan tercatat sebagai penyimpangan dari template. |
| R-03.6 | (v0.9) Akun default per Company (pola ERPNext *Company → Accounts*) disimpan per peran di COMPANY_DEFAULT_ACCOUNT (DOC-06 §5.2.1, D-16 usulan). Saat Company dibuat dari template atau Setup Wizard, sistem mengisi setiap peran non-reserved dengan akun COA grup yang dipetakan template (lewat `group_account_code`). Akun yang ditunjuk harus akun posting aktif milik Company yang sama dan memenuhi syarat akun peran (ACC-VAL-043). Peran reserved (selisih kurs, landed cost, aset tetap, penggajian) tidak dibuat; peran Write Off = 5250 Selisih pelunasan, kode usulan, dengan batas CFG-B13 (DOC-06 QD-021 ditutup). Default pendapatan/beban per jenis PT **Perlu konfirmasi** (QD-022). |
| R-03.7 | **Empat kebijakan PT dijaga** (DOC-25 K93): persetujuan bawaan (CFG-B07), tanggal mundur (CFG-B08), tutup periode berurutan (CFG-B09), dan batas selisih pelunasan (CFG-B13). Nilainya dibaca dari PT, lalu grup, lalu nilai bawaan (R-34.17), sehingga PT baru otomatis mengikuti grup. Pemegang `company.manage` mengajukan dengan alasan, dan pemegang `ops_settings.approve` menyetujui. Nilai lama berlaku sampai disetujui. |

### FD-04 Chart of Accounts (SCR-04)

**Referensi:** FR-007, FR-008, FR-057, BR-003, BR-009, CFG-D, D-ORG-13.

**Tampilan:** dua mode, **Tree** (pohon akun, gaya nested set) dan **Tabel** (daftar datar). Kolom kode, nama, tipe (Grup/Posting), root type, account type, status, dan saldo terfilter. Panel kanan menampilkan detail akun dan slicer dimensi (FD-31).

**COA tunggal grup (D-ORG-13):** satu master COA dipakai semua PT, disalin ke setiap Company melalui template PT (FD-23). Kode akun mengikuti `Penyelarasan-Mockup_DOC-16.md` §4.2, antara lain 1112.nn Bank per rekening, 1120 Piutang usaha, 1130 Piutang antar-PT, 1140 PPN masukan, 1190 Rekening antar-project, 2110 Utang usaha, 2130 Utang pajak, 2140 Utang antar-PT, 3100 Modal disetor, 3200 Laba ditahan, 4110/4120 Pendapatan, 5110/5210/5220 Beban. Daftar final ditetapkan di workshop COA (CFG-D).

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Kode akun | Teks ≤ 20 | Ya | Unik per Company (ACC-VAL-019) |
| Nama akun | Teks | Ya | |
| Akun induk | Lookup akun grup | Ya kecuali root | Induk harus Grup dan Company sama (ACC-VAL-020) |
| Grup / Posting | Pilihan | Ya | Grup tidak dapat menerima transaksi (ACC-VAL-004) |
| Root type | ASSET, LIABILITY, EQUITY, INCOME, EXPENSE | Ya | Diwarisi dari induk; hanya dapat dipilih pada akun root |
| Report type | Turunan | — | ASSET/LIABILITY/EQUITY → Neraca; INCOME/EXPENSE → Laba Rugi |
| Saldo normal | DEBIT / CREDIT | Ya | Default dari root type |
| Account type | Opsional (BANK, CASH, RECEIVABLE, PAYABLE, ...) | Tidak | Untuk pengelompokan/integrasi |
| Kewajiban Cost Center | REQUIRED / OPTIONAL / NOT_ALLOWED | Ya | Default FDD-12 |
| Baris arus kas | Pilihan (CFG-D10) | Tidak | Hanya akun Posting selain kas dan bank (R-04.9) |
| Berlaku dari/sampai | Tanggal | Tidak | |
| Status | ACTIVE / INACTIVE | Ya | |

| Aturan | Deskripsi |
|---|---|
| R-04.1 | Akun yang sudah memiliki transaksi tidak dapat diubah Grup/Posting, root type, atau induknya (FR-008; ditegaskan 16 Des 2026, DOC-25 §5.2). Bila perlu dipindah: nonaktifkan, buat akun baru, lalu jurnal reklasifikasi. |
| R-04.2 | Akun grup tidak dapat dinonaktifkan bila masih memiliki akun anak aktif. |
| R-04.3 | Menonaktifkan akun tidak menghapus histori; akun nonaktif ditolak pada transaksi baru (ACC-VAL-005) dan tetap tampil di laporan historis. |
| R-04.4 | Tidak ada fungsi hapus untuk akun yang sudah direferensikan; akun tanpa referensi dapat dihapus oleh `master.manage`. |
| R-04.5 | Impor COA awal dilakukan melalui template Configuration Workbook (CFG-D) oleh tim implementasi; fitur impor COA mandiri **Perlu konfirmasi**. |
| R-04.6 | Struktur akun dan kode sama di semua PT (COA tunggal grup). Penambahan akun grup dilakukan di template dan disebarkan ke semua PT; akun lokal PT wajib dipetakan ke akun grup. |
| R-04.7 | Setiap rekening bank memiliki satu akun GL posting sendiri di bawah 1110 (mis. 1112.01) di buku PT pemilik rekening. Satu akun GL bank tidak boleh dipakai lebih dari satu rekening atau lebih dari satu PT (K-05). |
| R-04.8 | Akun 1130 Piutang antar-PT dan 2140 Utang antar-PT bertanda `is_intercompany`; akun 1190 Rekening antar-project adalah akun sistem. |
| R-04.9 | **Baris arus kas** (DOC-25 K79, DR-036) menentukan di baris mana uang tampil bila akun ini menjadi lawan kas atau bank. Isinya dari template COA dan sama di semua PT. Mengubahnya pada akun yang sudah punya transaksi ikut mengubah laporan periode lama, jadi muncul peringatan dan alasan wajib diisi. |

### FD-05 Cost Center (SCR-05)

**Referensi:** FR-009, BR-008, BR-009, CFG-E.

Field: kode (unik per Company), nama, induk (Grup), Grup/Posting, berlaku dari/sampai, status.

| Aturan | Deskripsi |
|---|---|
| R-05.1 | Transaksi hanya ke Cost Center Posting yang aktif (ACC-VAL-009). |
| R-05.2 | Hierarki tidak boleh siklik (ACC-VAL-020). |
| R-05.3 | Laporan dapat meringkas per Cost Center grup (rollup turunan). |
| R-05.4 | Kewajiban Cost Center per baris ditentukan dari akun (FD-04); nilai NOT_ALLOWED menolak Cost Center terisi. |

### FD-06 Accounting Dimension, pengaturan Company, dan filter (SCR-06, SCR-07)

**Referensi:** FR-010–FR-013, FR-038, BR-008, BR-014, BR-015, SD-05, CFG-F.

**Accounting Dimension (SCR-06) — definisi dimensi:**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Label | Teks | Ya | Mis. "Branch". `project` sudah bawaan sistem dan tidak dibuat di sini (FR-042) |
| Fieldname | Teks snake_case | Ya | Unik, immutable, bukan kata cadangan (ACC-VAL-024) |
| Master referensi | Pilihan dari daftar master yang diizinkan (mis. project, branch, department) atau "Nilai Dimensi Generik" | Ya | Daftar master **Perlu konfirmasi** (QD-009) |
| Kolom tampilan pencarian | Pilihan kolom master (kode, nama) | Ya | Default kode + nama |
| Status provisioning | PENDING / PROVISIONED / FAILED | — | Read-only; tombol **Coba lagi** bila FAILED |
| Aktif | Ya/Tidak | Ya | |

**Tab Pengaturan per Company:** Company, aktif, nilai default, wajib untuk akun Neraca (Ya/Tidak), wajib untuk akun Laba Rugi (Ya/Tidak), berlaku dari/sampai.

**Tab Nilai (hanya untuk Nilai Dimensi Generik):** kode, label, induk, Company (kosong = semua), berlaku dari/sampai, status.

**Dimension Filter (SCR-07):** Company, dimensi, mode (ALLOW = hanya nilai terdaftar yang boleh; RESTRICT = nilai terdaftar dilarang), berlaku untuk semua akun atau daftar akun (akun grup mencakup turunan), wajib (Ya/Tidak), tipe voucher (opsional), daftar nilai, berlaku dari/sampai.

| Aturan | Deskripsi |
|---|---|
| R-06.1 | Simpan definisi baru memicu provisioning kolom di latar belakang; dimensi baru tampil di voucher dan laporan setelah status PROVISIONED. |
| R-06.2 | Provisioning gagal tidak meninggalkan perubahan sebagian; status FAILED beserta alasan tampil dan tercatat di audit. |
| R-06.3 | Dimensi yang pernah dipakai hanya dapat dinonaktifkan; nilai historis tetap tampil dan dapat difilter. |
| R-06.4 | Urutan evaluasi kewajiban saat submit/posting: (1) pengaturan Company sesuai report type akun, (2) filter dengan `wajib = Ya` untuk akun tersebut. Bila salah satu mewajibkan, nilai wajib diisi (ACC-VAL-010). |
| R-06.5 | Validasi nilai: harus ada di master, aktif, berlaku pada tanggal posting, dan dalam scope Company (ACC-VAL-011). |
| R-06.6 | Validasi filter: ALLOW menolak nilai di luar daftar; RESTRICT menolak nilai di dalam daftar (ACC-VAL-012). |
| R-06.7 | Dua filter aktif untuk dimensi + akun + periode yang sama dengan mode berlawanan ditolak saat disimpan (ACC-VAL-027). |
| R-06.8 | Perubahan pengaturan dan filter berlaku sesuai tanggal efektif; voucher POSTED tidak divalidasi ulang. |
| R-06.9 | Jumlah dimensi aktif dibatasi parameter CFG-F08: maksimum 15 (ditetapkan 7 Des 2026). |

### FD-07 Tipe voucher dan series penomoran (SCR-08)

**Referensi:** FR-014, FR-039, BR-010, ERD §9, CFG-G.

**Tipe voucher default:**

| Kode | Nama | Entri manual | Perlu approval | Auto-post setelah approval |
|---|---|---|---|---|
| JOURNAL | Jurnal Umum | Ya | Ya | Tidak |
| OPENING | Saldo Awal | Tidak (melalui impor) | Ya (impor) | Ya |
| REVERSAL | Reversal | Tidak (dari voucher asal) | Ya | Tidak |
| CLOSING | Jurnal Penutup Tahun (P1, DOC-25 K78) | Tidak (disusun sistem) | Tidak, diperiksa dan diposting Controller (R-14.8) | — |
| SALES, PURCHASE, INVENTORY, PAYROLL, ... | Per modul operasional ERP | Tidak | Tidak (FDD-02) | — |

**Perlu approval** hanya dibaca di layar ini. Nilainya mengikuti alur persetujuan yang berlaku dan diubah di SCR-59 (R-49.6, DOC-25 K73).

**Field series:** Company, tipe voucher, prefix, pattern (token `{PREFIX}`, `{COMPANY}`, `{FY}`, `{YYYY}`, `{MM}`, `{#…#}`, `{M}`, `{BRANCH}`, `{SOURCE}`, `{SPLIT}`), pattern tanpa dokumen asal (tampil bila memakai `{SOURCE}`), reset (NEVER / FISCAL_YEAR / MONTHLY), waktu pemberian nomor (ON_POST default / ON_SAVE), default (Ya/Tidak), status. Layar menampilkan **pratinjau nomor berikutnya**.

| Aturan | Deskripsi |
|---|---|
| R-07.1 | Setiap tipe voucher aktif wajib memiliki tepat satu series default per Company (ACC-VAL-018). |
| R-07.2 | Dengan ON_POST, voucher draft menampilkan referensi sementara `Draft/<kode pendek>`; nomor final diberikan saat posting. |
| R-07.3 | Nomor unik per Company, berurutan dalam series dan periode reset, tanpa celah (VN-001–VN-002 ERD). |
| R-07.4 | Perubahan pattern hanya berlaku untuk nomor berikutnya; reset tidak dapat diubah di tengah periode reset yang sudah dipakai. |
| R-07.5 | Voucher bertanggal mundur mengambil nomor dari periode reset sesuai tanggal posting. |
| R-07.6 | **Nomor yang mengikuti dokumen asal** (DOC-25 K90; DOC-06 VN-009). Seri PO memakai `{SOURCE}-{SPLIT}`: nomornya mengikuti Purchase Request dengan kode `PO` dan akhiran urut sejak PO pertama. PO tanpa Purchase Request memakai pattern kedua dengan urutan sendiri, misalnya `L001/7/PO/ABC/2026`. PO yang menggabungkan beberapa Purchase Request mengikuti yang pertama. Kode cabang diambil dari project dokumen. Urutannya dihitung per PT dan cabang, dan dimulai ulang tiap tahun buku; bulan di nomor hanya keterangan (DOC-06 VN-010). Bentuk ini diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi (OQ-PRC-04, TA-57). |

### FD-08 Pencatatan voucher (SCR-11, SCR-12)

**Referensi:** FR-014–FR-016, FR-023, BR-002–BR-005, SD-02.

**Voucher List (SCR-11):** filter status, tipe, rentang tanggal posting, nomor/draft ref, pembuat, origin (MANUAL/INTEGRATION/IMPORT/SYSTEM), akun, dimensi. Kolom: nomor atau draft ref, tanggal posting, tipe, deskripsi, total, status, pembuat, origin.

**Header Voucher form (SCR-12):**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Tipe voucher | Pilihan tipe dengan entri manual = Ya | Ya | |
| Jenis entri | Journal Entry / Bank Entry / Cash Entry / Contra Entry | Ya | Default Journal Entry. Bank/Cash Entry mewajibkan minimal satu baris akun bank/kas; Contra Entry untuk mutasi antar akun kas/bank (pola *entry type* ERPNext) |
| Dari template | Lookup Journal Template (SCR-36) | Tidak | Mengisi baris awal dari template; semua baris tetap dapat diubah sebelum submit (FD-32) |
| Nomor / Draft ref | Read-only | — | Nomor final setelah posting |
| Tanggal dokumen | Tanggal | Ya | |
| Tanggal posting | Tanggal | Ya | Harus dalam fiscal year (ACC-VAL-002) dan periode OPEN saat submit/posting (ACC-VAL-003) |
| Mata uang | Read-only = mata uang dasar | — | Multi-currency belum aktif |
| Deskripsi | Teks | Ya | |
| Referensi eksternal | Teks | Tidak | |

**Grid baris:**

| Kolom | Wajib | Aturan |
|---|---|---|
| Akun | Ya | Akun Posting aktif (ACC-VAL-004/005) |
| Cost Center | Sesuai akun | ACC-VAL-008/009 |
| Kolom per dimensi aktif | Sesuai aturan FD-06 | Pemilih nilai seperti tag |
| Debit | Salah satu | ≥ 0, dibulatkan saat keluar field |
| Kredit | Salah satu | ≥ 0; satu baris tidak boleh berisi debit dan kredit sekaligus atau keduanya nol (ACC-VAL-007) |
| Keterangan baris | Tidak | Default dari deskripsi header |

**Footer:** Total Debit, Total Kredit, Selisih (merah bila ≠ 0).

**Tombol aksi per status:**

| Status | Aksi tersedia (sesuai permission) |
|---|---|
| DRAFT | Simpan, Validasi, Submit, Batalkan draft, Lampiran, Komentar |
| SUBMITTED | Lihat; approver melihat Approve/Reject di Approval Inbox |
| APPROVED | Posting, Lampiran, Komentar |
| POSTED | Reversal, Lihat GL, Lampiran, Komentar |
| REJECTED | Revisi (kembali ke DRAFT), Batalkan |
| CANCELLED / REVERSED | Lihat |

**Waktu validasi:**

| Saat | Validasi |
|---|---|
| Simpan draft | Format field, header wajib, minimal satu baris, pembulatan nominal. Draft boleh belum seimbang. |
| Validasi / Submit | Seluruh aturan: fiscal year, periode OPEN, akun, Cost Center, dimensi wajib, nilai dimensi, filter, keseimbangan (ACC-VAL-002–012, 016), aturan approval tersedia (ACC-VAL-030), PT aktif (ACC-VAL-032), penugasan project, seimbang per project, rekening bank, dan PT lawan (ACC-VAL-033–036, 039). Semua error ditampilkan sekaligus. |
| Posting | Validasi ulang seluruh aturan pada saat posting (master/periode dapat berubah sejak submit) + permission dan SoD. |

| Aturan | Deskripsi |
|---|---|
| R-08.1 | Draft hanya dapat diubah pembuatnya (FDD-03). |
| R-08.2 | Voucher ≠ DRAFT tidak dapat diubah atau dihapus (ACC-VAL-015). |
| R-08.3 | Membatalkan draft memerlukan alasan bila dilakukan oleh selain pembuat; draft batal tidak pernah bernomor. |
| R-08.4 | Revisi dari REJECTED mengembalikan voucher ke DRAFT dengan riwayat keputusan approver tetap tersimpan. |
| R-08.5 | Dimensi **Project** wajib di setiap baris, termasuk akun Neraca. Project harus ditugaskan ke Company pada tanggal posting (ACC-VAL-033, BR-018). |
| R-08.6 | Voucher harus seimbang **per project** (BR-017). Bila baris memakai lebih dari satu project, selisih per project hanya boleh diseimbangkan dengan akun sistem **Rekening antar-project** (ACC-VAL-034). |
| R-08.7 | Baris akun bank wajib memilih rekening bank milik Company dan project yang terdaftar untuk rekening itu (ACC-VAL-035, BR-022). |
| R-08.8 | Bila CFG-P06 = Ya, baris ke akun antar-perusahaan (`is_intercompany`) wajib mengisi PT lawan yang berbeda dari Company voucher (ACC-VAL-036, BR-023). |
| R-08.9 | Satu voucher hanya untuk satu PT (D-ORG-15). Semua baris memakai akun buku PT tersebut dan rekening bank milik PT tersebut. Baris yang memakai akun atau rekening milik PT lain ditolak (ACC-VAL-039); transaksi dengan PT lain dicatat lewat akun 1130/2140 dan pasangan jurnal antar-PT (FD-30). |
| R-08.10 | Panel **Pasangan antar-PT** tampil bila ada baris akun `is_intercompany`. Panel memperlihatkan pratinjau voucher pasangan di PT lawan (akun lawan, project, jumlah) sebelum submit. |
| R-08.11 | **Status tidak dapat mundur** (DOC-25 K84, DR-013). Voucher POSTED hanya dapat menjadi REVERSED. SUBMITTED dan APPROVED tidak kembali ke tahap sebelumnya, dan REJECTED hanya kembali ke DRAFT untuk direvisi (R-08.4) atau dibatalkan. Database ikut menolaknya. Aturan yang sama berlaku untuk dokumen operasional (DR-OPS-006). |
| R-08.12 | **Dokumen yang sudah diajukan tidak dapat diubah isinya, juga barisnya** (DOC-25 K98; DOC-20 DR-OPS-075; DOC-06 DR-013). Berlaku untuk voucher, dokumen operasional, RAB, biaya awal unit, persetujuan proyek, perubahan harga atau status unit, addendum, pembatalan penjualan, dan impor saldo awal. Koreksi lewat penolakan lalu draf, atau versi baru. Dua hal tetap dapat diisi: bukti pajak ganti nama selama menunggu pemeriksaan (R-46.24), dan potongan pembatalan setelah DBO menyetujui (R-47.2). Galat database EA004 tampil sebagai "dokumen sudah diajukan" (409 `INVALID_TRANSITION`). |

### FD-09 Workflow approval (SCR-13)

**Referensi:** FR-017, FR-018, FR-022, BR-011, CFG-H.

**Diganti modul workflow (17 dan 28 Des 2026, DOC-25 K5, K50).** Penentuan penyetuju dijalankan modul workflow DOC-24, dan layar SCR-09 digantikan SCR-59 (FD-49). Aturan di bawah menjelaskan perilaku voucher yang harus dihasilkan WFT-01, bukan tabel tersendiri. Datanya ada di DOC-06 §5.4A.

**Isi aturan** (sekarang ditulis sebagai langkah di SCR-59): Company, tipe voucher (opsional), nominal min–max (berdasarkan total debit), akun (opsional, termasuk turunan bila grup), dimensi + nilai (opsional), step, role approver, prioritas (angka kecil = prioritas tinggi), berlaku dari/sampai, status.

**Algoritma penentuan approver saat submit:**

1. Bila tipe voucher `perlu approval = Tidak`, voucher langsung APPROVED (dan diposting otomatis bila FDD-02/auto-post berlaku).
2. Ambil aturan aktif yang cocok dengan Company, tipe voucher, total debit, akun (minimal satu baris cocok), dan dimensi (minimal satu baris cocok).
3. Kelompokkan per prioritas; ambil kelompok prioritas tertinggi yang memiliki aturan cocok.
4. Step disusun berurutan menurut `step`. Setiap step diselesaikan oleh satu user dengan role approver dalam scope Company.
5. Bila tidak ada aturan cocok dan tipe voucher memerlukan approval, submit ditolak (ACC-VAL-030) agar Finance Administrator melengkapi aturan.
6. Dua aturan dengan prioritas dan kondisi tumpang tindih tetapi step/role berbeda ditolak saat konfigurasi (ACC-VAL-027).

**Approval Inbox (SCR-13):** antrean terpadu (ditetapkan 8 Des 2026, DOC-22 F-05) berisi semua item yang menunggu keputusan user, di menu Home:

| Jenis item | Sumber | Permission penyetuju | SoD |
|---|---|---|---|
| Voucher (termasuk Payment Entry) | FD-09 | voucher.approve | SOD-01, SOD-02 |
| Material Request | FD-36 | material_request.approve | OPS-SOD-01 |
| Purchase Order (termasuk tingkat dua) | FD-36 | purchase_order.approve | OPS-SOD-02 |
| Verifikasi Purchase Invoice | FD-36 | purchase_invoice.verify | OPS-SOD-03 |
| Verifikasi Payment Entry pengeluaran tanpa PI (R-33.7) | FD-33 | payment_entry.verify | SOD-10 |
| Belanja Langsung | FD-37 | direct_purchase.approve | OPS-SOD-04 |
| Voucher Pengeluaran: mengetahui, verifikasi, otorisasi, keputusan batal | FD-43, DOC-24 WFT-08 | disbursement_voucher.acknowledge / .verify / .authorize | OPS-SOD-09 |
| Perubahan jenis biaya | FD-44 | ops_settings.approve | SOD-16 |
| Sales Order harga khusus / batas kredit | FD-35 | price.override / credit_limit.override | OPS-SOD-06, OPS-SOD-07 |
| Stock Reconciliation | FD-39 | stock_reconciliation.verify, stock_reconciliation.approve | OPS-SOD-05 |
| Persetujuan proyek, perubahan harga, dan diskon unit (DBO) | DOC-24 WFT-09–WFT-11 | kode di DOC-24 §10.11 (usulan) | SOD-11, SOD-12 |
| Pemeriksaan PPJB (Finance proyek) | DOC-24 WFT-12 | kode di DOC-24 §10.11 (usulan) | — |
| Pembatalan unit dan addendum | DOC-24 WFT-13, WFT-14 | kode di DOC-24 §10.11 (usulan) | SOD-13 |
| RAB dan revisinya | FD-48, DOC-24 WFT-15 | budget.approve (usulan) | SOD-13 |
| Saldo awal dan biaya awal unit | FD-13, DOC-24 WFT-16 | opening_balance.approve | SOD-03, SOD-13 |

Kolom: jenis, nomor/draft ref, PT, project, tanggal, deskripsi, nilai, pembuat, umur antrean; filter per jenis dan PT. Aksi: **Approve**, **Reject** (alasan wajib, ACC-VAL-022), **Buka dokumen**, **Delegasi** (P1). Persetujuan tetap dapat dilakukan dari layar dokumen masing-masing; kedua jalur memakai aturan dan pencatatan yang sama (modul workflow DOC-24, 17 Des 2026). Item hanya tampil untuk user yang memegang permission penyetuju dan berada dalam scope Company dokumen; item milik user sendiri ditampilkan tanpa tombol Approve bila SoD terkait aktif.

| Aturan | Deskripsi |
|---|---|
| R-09.1 | SOD-01 dan SOD-02 ditegakkan di UI dan API. |
| R-09.2 | Reject mengubah status ke REJECTED dan menotifikasi pembuat. |
| R-09.3 | Approve step terakhir mengubah status ke APPROVED; bila `auto_post_after_approval = Ya`, sistem langsung menjalankan posting (FD-10) atas nama approver. |
| R-09.4 | Setiap keputusan tercatat (WORKFLOW_ACTION_LOG, riwayat status, audit). |
| R-09.5 | **Penyetuju berhalangan** (DOC-25 K50, K87): fitur delegasi belum ada saat go-live. Tenant Administrator memberi role penyetuju ke pengganti pada PT atau project itu dengan tanggal mulai dan berakhir. Pengganti DBO mendapat `BU_APPROVER`, yang tidak dapat diberikan untuk PT (R-19.6), dan ditandai sebagai pengganti (R-19.8). Pengganti memutuskan pengajuan orang lain. Pengajuannya sendiri menunggu pemegang tetap, atau pemegang lain yang diberi hak di sana. Penugasannya tercatat di audit dan berhenti sendiri pada tanggal akhir. |

### FD-10 Posting (dari SCR-12)

**Referensi:** FR-019, FR-020, FR-024, FR-039, BR-004, BR-007, BR-013, SD-02.

**Urutan proses (satu transaksi atomik):**

1. Kunci voucher (pastikan masih APPROVED dan `row_version` cocok), lalu kunci periode posting dan pastikan OPEN. Urutan kunci mengikuti DOC-17 §6.1: voucher → `ACCOUNTING_PERIOD` → `NUMBERING_SEQUENCE` → `ACCOUNT_BALANCE`.
2. Validasi ulang seluruh aturan FD-08 + permission `voucher.post` + SOD-06.
3. Terapkan round-off otomatis bila selisih ≤ batas dan origin diizinkan; selain itu tolak (ACC-VAL-016).
4. Ambil nomor dari series default sesuai tanggal posting.
5. Buat posting batch dan GL entry (salin akun, Cost Center, dimensi, tanggal, periode), lalu perbarui `ACCOUNT_BALANCE`.
6. Ubah status ke POSTED; catat riwayat dan audit.
7. Commit; tampilkan nomor voucher dan tautan **Lihat GL**.

| Aturan | Deskripsi |
|---|---|
| R-10.1 | Bila salah satu langkah gagal, tidak ada GL, nomor, atau perubahan status yang tersimpan; pengguna melihat pesan dan correlation ID. |
| R-10.2 | Klik ganda/retry dari UI memakai idempotency key per permintaan; hanya satu posting efektif. |
| R-10.3 | Dua pengguna memposting voucher yang sama bersamaan: satu berhasil, yang lain menerima status terbaru (POSTED). |
| R-10.4 | Saldo laporan hanya berasal dari GL voucher POSTED/REVERSED. |

### FD-11 Koreksi dan reversal

**Referensi:** FR-021, BR-006, SD-06.

| Aturan | Deskripsi |
|---|---|
| R-11.1 | Tombol **Reversal** pada voucher POSTED membuka dialog: alasan (wajib), tanggal posting reversal (default FDD-05), opsi **Buat voucher koreksi** setelah reversal. |
| R-11.2 | Sistem membuat voucher tipe REVERSAL berisi baris yang sama dengan sisi debit/kredit dibalik, termasuk Cost Center dan dimensi, tertaut ke voucher asal. |
| R-11.3 | Reversal mengikuti approval tipe REVERSAL; saat diposting, voucher asal berubah menjadi REVERSED. |
| R-11.4 | Voucher yang sudah memiliki reversal POSTED tidak dapat direversal lagi (ACC-VAL-021); voucher yang memiliki reversal dalam proses menampilkan tautan ke reversal tersebut. |
| R-11.5 | Opsi voucher koreksi membuat draft JOURNAL baru berisi salinan baris asal yang dapat diedit, dengan referensi "mengoreksi <nomor asal>". |
| R-11.6 | Tanggal reversal tidak dapat berada di periode CLOSED (ACC-VAL-003). |
| R-11.7 | Jurnal penutup tahun (CLOSING) tidak dapat direversal. Koreksinya lewat jurnal penutup tambahan (R-14.10). |

### FD-12 Lampiran dan komentar

**Referensi:** FR-023, NFR-010, NFR-012.

| Aturan | Deskripsi |
|---|---|
| R-12.1 | Batas tipe dan ukuran sesuai FDD-07 (ACC-VAL-028). |
| R-12.2 | Lampiran dapat ditambah pada semua status kecuali CANCELLED; lampiran pada voucher POSTED tidak dapat dihapus, hanya ditandai "tidak berlaku" dengan alasan. |
| R-12.3 | Unduhan memerlukan `voucher.view` pada Company terkait; tautan unduh berlaku singkat dan tidak dapat dipakai pengguna lain. |
| R-12.4 | Komentar bersifat append-only dan menampilkan penulis serta waktu. |

### FD-13 Impor saldo awal (SCR-14)

**Referensi:** FR-026, FR-027, SWL-07.

**Template file (CSV/XLSX):**

| Kolom | Wajib | Keterangan |
|---|---|---|
| account_code | Ya | Kode akun Posting |
| cost_center_code | Sesuai akun | |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | Kode nilai master |
| debit | Salah satu | ≥ 0 |
| credit | Salah satu | ≥ 0 |
| description | Tidak | |

**Alur:** Unggah → Preview (ringkasan total, jumlah baris valid/invalid, error per baris) → Ajukan → Approve oleh `opening_balance.approve` (SOD-03) → sistem membuat dan memposting voucher OPENING.

| Aturan | Deskripsi |
|---|---|
| R-13.1 | Tanggal saldo awal harus berada di periode OPEN; disarankan akhir bulan, yaitu hari terakhir sebelum transaksi pertama. Untuk go-live: 31 Maret 2027, transaksi pertama 1 April (DOC-25 K65, CFG-M01). |
| R-13.2 | Batch dengan satu baris invalid atau tidak seimbang tidak dapat diajukan; tidak ada partial commit. |
| R-13.3 | Untuk menyeimbangkan saldo awal yang berasal dari beberapa sumber, dipakai akun ekuitas sementara 3900 Saldo awal sementara yang wajib bernilai nol setelah cut-over selesai (**Ditetapkan (7 Des 2026, penerapan usulan)**; COA tambahan dapat diubah di workshop COA). CL-05 memeriksanya sebagai peringatan dan tidak menahan penutupan periode (CFG-I05, masih rekomendasi). |
| R-13.4 | Lebih dari satu impor POSTED per Company diperbolehkan dengan alasan; semua tercatat di audit. Impor tambahan dibedakan dari impor ganda lewat R-13.9 dan R-13.10. |
| R-13.5 | **Biaya awal unit** (project properti, DOC-25 K46): template tersendiri berisi unit atau Kawasan, progres %, biaya bahan, upah, subkontraktor, alat, sumber angka, dan tanda taksiran. Alurnya sama (preview, ajukan, setujui), tetapi tidak membentuk voucher. Total per project dibandingkan dengan saldo awal 146x; bila berbeda muncul peringatan dan alasan wajib diisi (FR-MD-010, DR-OPS-051). Satu pengajuan mencakup satu project **di satu PT**; project yang dipakai dua PT punya dua pengajuan (DOC-25 K84). |
| R-13.6 | **Saldo awal per kontraktor** (DOC-25 K46, K81). Uang muka 1161, retensi 2165, dan tagihan belum lunas 2110 dimuat lewat saldo awal rinci (R-13.7). Pekerjaan yang selesai tetapi belum ditagih dimuat di akun 2156 lewat file saldo awal per akun, satu baris per kontrak dengan nomor SPK di keterangan. Nilainya = pekerjaan selesai − pekerjaan yang sudah ditagih; bila minus, selisihnya masuk 1161. Pencocokannya di luar sistem, dengan daftar kontrak yang berjalan: 2156 + 2165 + 2110 − 1161 = pekerjaan selesai − yang sudah dibayar, semuanya sebelum PPN. Kode 2156 diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi Accounting sebelum 1 April 2027. |
| R-13.7 | **Saldo awal rinci per pihak** (DOC-25 K49, template DOC-10 §3.7A): utang dan piutang per faktur yang belum lunas, utang karyawan per orang, retensi per kontrak, dan uang muka vendor. Alurnya sama (preview, ajukan, setujui), dan setiap baris menjadi faktur atau Payment Entry bertanda saldo awal dengan lawan 3900. Baris angsuran dari satu faktur digabung (R-13.12). Akun 1120, 1160, 1161, 2110, 2160, dan 2165 ditolak di file saldo awal GL (OPS-VAL-057). |
| R-13.8 | Sisa 3900 per project ditampilkan setelah setiap impor. Bila seluruh saldo awal sudah dimuat dan 3900 belum nol, muncul peringatan dan alasan wajib diisi; tidak memblokir. Baris "tanpa rincian" ditandai di laporan umur. |
| R-13.9 | **Impor ganda ditolak** (DOC-25 K57). Sistem membandingkan isi baris, tanpa melihat nama berkas dan urutan baris. Isi yang sama dengan impor lain di PT dan jenis yang sama, yang sedang diajukan atau sudah diposting, tidak dapat diajukan. Di file rinci per pihak, baris yang PT, jenis saldo, pihak, nomor faktur, dan project-nya sudah pernah dimuat ditandai error (OPS-VAL-065). Penulisan nomor dibandingkan tanpa membedakan huruf besar dan spasi. Beberapa baris angsuran dari satu faktur di file yang sama bukan ganda (R-13.12). |
| R-13.10 | **Impor tambahan yang menyentuh saldo yang sudah ada** memunculkan peringatan dan alasan wajib (OPS-VAL-066): pasangan akun dan project yang sudah punya saldo awal, atau baris "tanpa rincian" untuk pihak yang sama. Preview dan layar persetujuan menampilkan saldo lama, tambahan, dan hasilnya. Satu alasan boleh dipakai untuk beberapa baris. |
| R-13.11 | **Membatalkan impor.** Pengaju meminta pembatalan dengan alasan, lalu pemegang `opening_balance.approve` yang bukan pengaju menyetujuinya. Semua voucher dan dokumen dari impor itu dibalik dalam satu transaksi, dan statusnya menjadi REVERSED. Setelah itu isi yang sama boleh dimuat lagi. Ditolak bila periodenya CLOSED (ACC-VAL-003) atau ada faktur maupun uang muka yang sudah dipakai di pembayaran; dokumen itu dibatalkan dulu (OPS-VAL-067). Tidak ada pembatalan sebagian. |
| R-13.12 | **Faktur lama yang dicicil** (DOC-25 K63). Satu baris berisi satu angsuran yang belum lunas, dengan nomor angsuran aslinya. Baris dengan PT, jenis saldo, pihak, nomor faktur, dan project yang sama digabung menjadi satu faktur, dan setiap baris menjadi satu jatuh tempo. Preview menampilkan jumlah angsuran dan total sisa per faktur. Baris ditolak bila nomor angsurannya kosong atau kembar, tanggal atau nilai asli fakturnya berbeda, atau total sisanya melebihi nilai asli (OPS-VAL-069). Angsuran yang tertinggal tidak dapat disusulkan lewat file lain (OPS-VAL-065); impornya dibatalkan lalu dimuat ulang (R-13.11). |
| R-13.13 | **Kelebihan bayar pelanggan** (DOC-25 K64) dimuat sebagai total di akun 2123 lewat file saldo awal GL, per PT dan project. Baris piutang bernilai nol atau minus ditolak. Rincian per pelanggan disimpan Accounting di luar sistem. |
| R-13.14 | **Dimuat dua tahap** (DOC-25 K65). Tahap 1 sebelum transaksi pertama: stok, faktur yang belum lunas, data unit dan pembeli, uang pembeli (2121 dan 2122), dan saldo bank. Tahap 2 paling lambat lima hari kerja sesudahnya: saldo lainnya. Kedua tahap memakai tanggal saldo awal yang sama, dan tahap 2 dimuat sebagai impor tambahan dengan alasan (R-13.4). Periode saldo awal tidak ditutup sebelum tahap 2 selesai dan 3900 diperiksa. |
| R-13.15 | **Tagihan kontraktor pertama setelah saldo awal** (DOC-25 K81) menghabiskan 2156 kontrak itu dulu, baru sisanya ke 1463. Finance memecah tagihannya menjadi dua baris: jenis biaya "Pekerjaan sebelum go-live" (akun 2156) dan jenis biaya kontraktor (1463). Baris 2156 tidak diberi rincian unit, karena biayanya sudah ada di daftar biaya awal unit (R-13.5). Saldo 2156 dipantau Accounting sampai nol. Jenis biaya ini **Usulan**. |
| R-13.16 | **Pembeli unit berjalan** (DOC-25 K97, templat DOC-10 §3.22 dan §3.23) dimuat di layar ini, karena isinya uang. Satu berkas Excel per PT dengan dua lembar: Pembeli dan Jadwal bayar. Alurnya sama: preview, ajukan, setujui. Tidak ada voucher, karena uangnya sudah ada di saldo awal 2121 dan 2122. Pelanggan (SCR-42) dan unit (SCR-57) harus sudah dimuat. Setelah disetujui, penjualan, jadwal, dan status unitnya dibuat dalam satu transaksi (DR-OPS-074). Uang yang dibayar sebelum go-live disimpan per angsuran, sehingga angsuran yang sudah lunas tidak terbaca menunggak. |
| R-13.17 | **Berkas pembeli ditolak** (OPS-VAL-094) bila: (a) jumlah angsuran, tanpa PPN, tidak sama dengan harga setelah diskon; (b) yang sudah dibayar, atau PPN-nya, melebihi tagihan angsuran itu; (c) satu unit punya dua pembeli aktif, atau unitnya tidak berstatus HOLD; (d) PPJB sudah ditandatangani tetapi nomor atau tanggalnya kosong; (e) kode pelanggan tidak dikenal. NIK tidak punya kolom di berkas ini. Preview juga menampilkan unit HOLD yang belum punya pembeli, supaya unit terjual yang tertinggal terlihat. |
| R-13.18 | **Total uang dibandingkan dengan buku besar.** Total yang sudah dibayar, tanpa PPN, dibandingkan dengan saldo awal 2121 (belum PPJB) dan 2122 (sudah PPJB) per PT dan project. Bila berbeda, muncul OPS-VAL-095 dan alasan wajib diisi, tetapi tidak menahan. Syarat go-live tetap: selisihnya nol, atau seluruhnya dijelaskan oleh daftar pembeli batal yang uangnya belum kembali (DOC-10 §6.1 butir 35). Membatalkan impor ini (R-13.11) mengembalikan unitnya ke HOLD, dan ditolak bila penjualannya sudah dipakai: ada penerimaan, PPJB baru, addendum, atau pengajuan batal (**Usulan**). |

### FD-14 Tutup dan reopen periode (SCR-10, SCR-15)

**Referensi:** FR-024, FR-025, FR-027, BR-007, SD-04, CFG-I.

**Checklist default:**

| Kode | Item | Jenis | Blocking |
|---|---|---|---|
| CL-01 | Tidak ada voucher DRAFT/SUBMITTED/APPROVED bertanggal di periode | Otomatis | Ya |
| CL-02 | Tidak ada pesan integrasi RECEIVED/PENDING_APPROVAL/TECHNICAL_FAILURE untuk periode | Otomatis | Ya |
| CL-03 | Trial Balance periode seimbang | Otomatis | Ya |
| CL-04 | Rekonsiliasi integrasi periode telah dijalankan tanpa item MISSING | Otomatis | Ya |
| CL-05 | Akun Saldo Awal Sementara bernilai nol (periode go-live) | Otomatis | Tidak |
| CL-06 | Jurnal penyesuaian/akrual telah direview | Manual | Ya |
| CL-07 | Rekonsiliasi semua rekening bank Company untuk periode sudah berstatus SIGNED di sistem (FD-27). *Direvisi v0.2: sebelumnya manual di luar sistem.* | Otomatis | Ya |
| CL-08 | Tidak ada saldo project negatif di rekening bersama tanpa penjelasan (ACC-WARN-002) | Otomatis | Tidak |
| CL-09 | Tidak ada dokumen operasional (penjualan, pembelian, stok) Draft/Menunggu Persetujuan di periode | Otomatis | Tidak, peringatan (17 Des 2026) |
| CL-10 | Tidak ada repost valuasi stok berstatus Gagal untuk periode | Otomatis | Tidak, peringatan (17 Des 2026) |
| CL-11 | Nilai persediaan buku stok sama dengan saldo GL 1150 per PT dan project (FR-IN-008) | Otomatis | Tidak, peringatan (17 Des 2026) |
| CL-12 | Tidak ada saldo penampung 2150/2155 yang mengendap lama | Otomatis | Tidak, peringatan (17 Des 2026) |
| CL-13 | Tidak ada pemakaian bahan bangunan di project properti yang belum dibagi ke unit atau Kawasan | Otomatis | Tidak, peringatan (28 Des 2026, DOC-25 K44) |

CL-09–CL-13 berlaku bila modul operasional go-live (DOC-18 §13, item ditetapkan 7 Des 2026). Kelimanya **hanya peringatan** dan tidak menahan tutup buku (17 Des 2026, DOC-25 K11); hasil FAIL tetap tercatat di hasil checklist. Sifat ini dapat diubah lewat CFG-I11–I15. Batas umur "lama" pada CL-12 diisi user. Saldo 3900 setelah cut-over diperiksa oleh CL-05.

**Layar Period Closing (SCR-15):** pilih periode → **Jalankan Checklist** → hasil per item (PASS/FAIL/ACCEPTED_EXCEPTION, catatan, reviewer) → **Tutup Periode** aktif bila semua item blocking PASS atau diterima sebagai pengecualian dengan catatan. Untuk periode CLOSED tersedia **Buka Kembali** (alasan wajib). Bagian **Tutup Tahun** (P1, DOC-25 K78) tampil per tahun buku: status dua belas periode → **Pratinjau** jurnal penutup per project (pendapatan, beban, laba atau rugi) → **Tutup Tahun**. Riwayatnya menampilkan setiap jurnal penutup beserta pelaku dan waktunya.

| Aturan | Deskripsi |
|---|---|
| R-14.1 | Item blocking FAIL menahan penutupan (ACC-VAL-023). Item otomatis FAIL tidak dapat diterima sebagai pengecualian; item manual dapat. |
| R-14.2 | FDD-11: periode harus ditutup berurutan bila kebijakan aktif. |
| R-14.3 | Reopen memerlukan `period.reopen` dan alasan (ACC-VAL-022); periode setelahnya tetap dengan statusnya. |
| R-14.4 | Setiap close/reopen tercatat di riwayat status periode dan audit trail. |
| R-14.5 | **Tutup tahun** adalah langkah terpisah dari tutup periode (FR-066, DOC-25 K12, K78). Desember ditutup seperti bulan biasa, dan pembukuan tahun berikutnya tidak menunggu. Tahun buku hanya dapat ditutup bila seluruh periodenya CLOSED dan tahun sebelumnya sudah CLOSED (ACC-VAL-049). |
| R-14.6 | Periode tetap ditutup per Company (PT). Laporan berjenjang menampilkan status kelengkapan tutup buku PT terkait (FD-28). |
| R-14.7 | **Jurnal penutup** disusun sistem: tipe CLOSING, bertanggal hari terakhir tahun buku. Setiap akun INCOME dan EXPENSE dinolkan per akun, Cost Center, dan project, dengan lawan akun peran RETAINED_EARNINGS (3200) pada project yang sama, sehingga tetap seimbang per project (BR-017). Angkanya tidak dapat diubah. Bila tidak ada saldo laba rugi, tahun ditutup tanpa jurnal. |
| R-14.8 | Controller membuka pratinjau, lalu memposting dengan `period.close`, tanpa alur persetujuan dan tanpa `voucher.post` (diputuskan tim proyek 31 Des 2026, DOC-25 K98, terbuka untuk koreksi Finance Controller). Hanya tipe CLOSING yang boleh masuk ke periode CLOSED, selama tahun bukunya masih OPEN. Posting jurnal dan perubahan status tahun terjadi dalam satu transaksi. Bila saldo berubah sejak pratinjau, posting ditolak (ACC-VAL-049). |
| R-14.9 | Karena menyalin saldo yang sudah ada, jurnal penutup tidak diperiksa terhadap akun nonaktif, penugasan project yang sudah berakhir, dan dimensi wajib selain project dan Cost Center. |
| R-14.10 | **Koreksi setelah tahun ditutup**, misalnya dari auditor: **Buka Kembali** pada periodenya (R-14.3) juga mengembalikan tahun bukunya ke OPEN. Setelah koreksi diposting dan periode ditutup lagi, **Tutup Tahun** membuat jurnal penutup tambahan sebesar sisa saldo. Jurnal penutup lama dan status tahun sesudahnya tidak berubah. |
| R-14.11 | Bila 3900 Saldo awal sementara belum nol saat tutup tahun, muncul peringatan dan alasan wajib diisi; tidak memblokir. |
| R-14.12 | Dividen dan cadangan wajib tidak dibuat otomatis. Accounting mencatatnya dengan JOURNAL dari 3200 setelah diputuskan RUPS: cadangan wajib ke 3210 dan dividen ke 2180 (DOC-25 K98, TA-50; kodenya masih dapat diganti sebelum 1 April 2027). |

### FD-15 Laporan dan drill-down (SCR-16 s.d. SCR-19)

**Referensi:** FR-028–FR-031, BR-013, SD-07.

**Filter bersama:** Company aktif, rentang tanggal atau periode, akun (termasuk turunan), Cost Center (termasuk turunan), dimensi (pemilih tag, multi-nilai, termasuk turunan), tipe voucher, status = POSTED dan REVERSED (tetap; R-10.4).

| Laporan | Kolom/isi | Catatan |
|---|---|---|
| General Ledger (SCR-16) | Per akun: saldo awal; baris tanggal posting, nomor voucher, tipe, deskripsi, Cost Center, dimensi, debit, kredit, saldo berjalan; saldo akhir | Klik nomor voucher → Voucher form |
| Trial Balance (SCR-17) | Akun (hierarki), saldo awal D/K, mutasi D/K, saldo akhir D/K; total | Opsi tampilkan saldo nol, tingkat hierarki, dan sertakan jurnal penutup tahun (default Ya); total debit = total kredit |
| Laba Rugi (SCR-18) | Hierarki akun INCOME/EXPENSE, nilai periode, laba/rugi bersih | Jurnal penutup tahun tidak dihitung (R-15.4). Perbandingan periode sebelumnya P1 |
| Neraca (SCR-18) | Hierarki ASSET/LIABILITY/EQUITY per tanggal, termasuk laba tahun lalu yang belum ditutup dan laba tahun berjalan (R-15.5) | Aset = Liabilitas + Ekuitas + laba tahun lalu yang belum ditutup + laba tahun berjalan |
| Arus Kas (tab di SCR-18, FR-067) | Saldo awal kas dan bank; uang masuk dan keluar per baris di kelompok Operasi, Investasi, dan Pendanaan; Pemindahan antar-project; Belum dikelompokkan; saldo akhir | Metode langsung (R-15.6–R-15.14). Saldo akhir = kas dan bank di Neraca |
| Dimension Analysis (SCR-19) | Pivot: baris = nilai dimensi/Cost Center; kolom = akun atau kelompok akun; nilai = mutasi | Total dapat direkonsiliasi ke Trial Balance tanpa filter (AC-031b) |

**Rantai drill-down:** angka laporan → daftar GL entry (filter sama) → Voucher form → dokumen sumber (bila user memiliki izin di modul operasional ERP; bila tidak, hanya referensi sumber yang tampil).

| Aturan | Deskripsi |
|---|---|
| R-15.1 | Setiap tingkat drill-down mempertahankan filter Company/periode/dimensi. |
| R-15.2 | Laporan yang melebihi batas waktu interaktif diarahkan ke ekspor latar belakang dengan pemberitahuan (bukan hasil terpotong). |
| R-15.3 | Angka ditampilkan sesuai presisi setup; total tidak dibulatkan ulang. |
| R-15.4 | Laba Rugi, Analisis Dimensi, dan angka laba rugi di dashboard tidak menghitung jurnal penutup tahun, sehingga angka tahun yang sudah ditutup tetap terbaca (DOC-25 K78). Neraca dan Buku Besar menghitung semua jurnal. |
| R-15.5 | **Laba di Neraca** tampil dalam tiga baris: 3200 Laba ditahan; **Laba tahun lalu yang belum ditutup**, yaitu saldo laba rugi dari tahun buku sebelum tanggal laporan; dan **Laba tahun berjalan**. Kedua baris terakhir dihitung dari jurnal, bukan dari selisih aset dan kewajiban (R-29.6). Berlaku sejak go-live. |
| R-15.6 | **Arus Kas memakai metode langsung** (FR-067, DOC-25 K79). Sumbernya voucher POSTED dan REVERSED yang memiliki baris ke akun BANK atau CASH. Saldo awal ditambah semua baris sama dengan saldo akhir. |
| R-15.7 | **Nilainya sebesar uang yang pindah.** Mutasi kas satu voucher dibagi ke baris lawannya di sisi yang berlawanan, sebanding nilainya. Contoh: D 2110 100 / K bank 97 / K 2135 3 tampil 97 di pembayaran vendor. PPh-nya tampil di baris Pajak saat disetor. PPN yang ikut diterima dari pembeli tampil di baris Pajak saat uangnya masuk (**Usulan**, TA-51). |
| R-15.8 | **Barisnya** dari `cash_flow_line` akun lawan (CFG-D10). Payment Entry yang melunasi Purchase Invoice memakai tanda akun di baris fakturnya, sebanding nilai barisnya; uang muka atas PO memakai jenis barangnya. Dengan begitu aset tetap, bahan dan kontraktor, serta biaya operasional terpisah walaupun semuanya dibayar lewat 2110. Faktur saldo awal tanpa rincian barang memakai tanda akun 2110. Tanpa tanda, uangnya masuk "Belum dikelompokkan" (ACC-WARN-004). |
| R-15.9 | **Pindah dana.** Antar-rekening dan kas kecil di PT yang sama tidak ditampilkan. Baris 1190 tampil sebagai "Pemindahan antar-project" dan nol di tingkat PT: bila rekening project A membayar tagihan project B, pembayaran vendornya tampil di project B. Dana antar-PT tampil di dua baris (DOC-25 K84): "Dipinjamkan ke PT lain" (1130) di Investasi, dan "Dipinjam dari PT lain" (2140) di Pendanaan. Saat dikembalikan, uangnya masuk ke baris yang sama. **Diputuskan tim proyek 31 Des 2026** (DOC-25 K98), terbuka untuk koreksi Accounting dan auditor. |
| R-15.10 | **Pembatalan** (`is_reversal`) mengurangi baris transaksi aslinya. Pengembalian uang ke pembeli bukan pembatalan, dan tampil di baris "Dikembalikan ke pembeli dan pelanggan". |
| R-15.11 | **Saldo awal.** Voucher OPENING menambah saldo awal, bukan uang masuk, walaupun tanggalnya di dalam rentang. Laporan yang rentangnya dimulai sebelum tanggal saldo awal menampilkan catatan bahwa transaksi sebelum tanggal itu tidak ada di sistem. Angka Januari–Maret 2027 ditambahkan Accounting di file ekspor (TA-51). |
| R-15.12 | **Pencocokan.** Saldo akhir dibandingkan dengan saldo akun kas dan bank di Neraca pada tanggal, PT, dan project yang sama. Bila berbeda, laporan tetap tampil dengan ACC-WARN-005. |
| R-15.13 | Tersedia untuk PT, Organisasi, BU, project, cabang (sub-project), dan porsi PT di satu project (FD-28). Jumlah kolom anak sama dengan total node. Klik nilai membuka daftar voucher, lalu voucher dan dokumen sumbernya. |
| R-15.14 | Menyusul (P1): metode tidak langsung, pembanding periode sebelumnya, dan perkiraan kas dengan susunan baris yang sama. |

### FD-16 Ekspor (SCR-20)

**Referensi:** FR-032, NFR-012, FDD-09.

| Aturan | Deskripsi |
|---|---|
| R-16.1 | Tombol **Ekspor** pada setiap laporan membuat job; status tampil di My Exports (QUEUED, RUNNING, COMPLETED, FAILED, EXPIRED). |
| R-16.2 | File memuat header: nama laporan, Company, filter, dibuat oleh, waktu pembuatan, presisi; dan baris total yang sama dengan tampilan. |
| R-16.3 | File hanya dapat diunduh oleh peminta; kedaluwarsa 7 hari. |
| R-16.4 | Scope Company dievaluasi saat job dibuat dan dijalankan; bila akses dicabut, job gagal dengan pesan izin. |
| R-16.5 | Laporan yang dapat diekspor saat go-live (DOC-25 K61, K71, K85): enam laporan akuntansi (Buku Besar, Trial Balance, Laba Rugi, Neraca, Arus Kas, Analisis Dimensi) dan laporan operasional RPT-OPS-01–09, 16, 17, 19–26 (DOC-18 §12). Laporan P1 ditambahkan saat dibangun. |

### FD-17 API integrasi modul operasional ERP

**Referensi:** FR-033–FR-035, BR-012, SD-03, CFG-K.

**Operasi fungsional** (nama endpoint ilustratif; dalam monolith tersedia juga sebagai pemanggilan in-process dengan kontrak sama):

| Operasi | Fungsi |
|---|---|
| `POST /accounting/v1/source-transactions` | Kirim transaksi sumber; respons berisi correlation ID dan status |
| `GET /accounting/v1/source-transactions/{correlation_id}` | Status terkini |
| `GET /accounting/v1/source-transactions?source_system=&source_document_id=` | Cari berdasarkan referensi sumber |

**Field payload:**

| Field | Wajib | Keterangan |
|---|---|---|
| company_code | Ya | Harus dalam scope service account |
| source_system | Ya | Terdaftar dan aktif |
| source_document_type, source_document_id | Ya | Identitas dokumen sumber |
| schema_version | Ya | Versi kontrak |
| idempotency_key | Ya | Unik per source system |
| voucher_type | Ya | Tipe voucher yang diizinkan untuk source system |
| document_date, posting_date | Ya | |
| description | Ya | |
| lines[]: account_code, cost_center_code, dimensions{fieldname: kode nilai}, debit, credit, description, source_line_ref | Ya (min. 2 baris) | Kode diterjemahkan ke key oleh Accounting. `dimensions.project` **wajib** di setiap baris (R-08.5); dimensi wajib lain mengikuti pengaturan dimensi PT (R-06.4), mis. Cost Center. Cabang dan Unit Bisnis tidak dikirim terpisah: keduanya dibaca dari `project` (cabang = sub-project; DOC-25 K14, K27) |
| lines[].bank_account_no | Bila akun bank | Rekening milik Company (R-08.7) |
| lines[].counterparty_company_code | Bila akun antar-perusahaan dan CFG-P06 = Ya | PT lawan transaksi (R-08.8) |

**Status respons:** RECEIVED, VALIDATION_FAILED, PENDING_APPROVAL, POSTED, REJECTED, TECHNICAL_FAILURE, QUARANTINED. Setiap error memuat kode ACC-VAL atau kode teknis, pesan aman, nomor baris, dan correlation ID.

| Aturan | Deskripsi |
|---|---|
| R-17.1 | Idempotency key sama + payload sama → kembalikan hasil sebelumnya; payload berbeda → konflik (ACC-VAL-026). |
| R-17.2 | VALIDATION_FAILED bersifat permanen untuk payload tersebut; modul operasional ERP harus memperbaiki dan mengirim dengan idempotency key baru. |
| R-17.3 | TECHNICAL_FAILURE dapat dicoba ulang oleh modul operasional ERP dengan key yang sama atau oleh `integration.retry` dari Integration Monitor. |
| R-17.4 | Nominal dibulatkan memakai library pembulatan bersama sebelum validasi (RP-006 ERD). |
| R-17.5 | Respons tidak pernah menyatakan POSTED sebelum commit GL selesai. |
| R-17.6 | Transaksi dari modul operasional ERP tunduk pada validasi project, rekening bank, dan PT lawan yang sama dengan voucher manual (R-08.5–R-08.8). |
| R-17.7 | **Jalur in-process (17 Des 2026, DOC-17 §6.1).** Modul ERP memanggil kontrak ini secara sinkron di transaksi DB yang sama (R-41.4). Bila ditolak atau gagal, seluruh transaksi dibatalkan dan dokumen tetap pada status sebelumnya; tidak ada pesan gagal yang tersimpan atau dicoba ulang. Karena itu status VALIDATION_FAILED, TECHNICAL_FAILURE, dan QUARANTINED serta R-17.2 dan R-17.3 hanya berlaku untuk **sumber luar** (API). |

### FD-18 Monitor integrasi dan rekonsiliasi (SCR-21, SCR-22)

**Referensi:** FR-034–FR-036, SWL-10.

**Integration Monitor (SCR-21):** filter source system, status, rentang tanggal terima, correlation ID, source document ID. Detail: payload ringkas (tanpa data sensitif), riwayat percobaan, error, tautan voucher. Aksi: **Coba Ulang** (hanya TECHNICAL_FAILURE, permission `integration.retry`), **Tandai Ditindaklanjuti** (catatan) untuk QUARANTINED/VALIDATION_FAILED. Status gagal dan kedua aksi ini hanya muncul untuk sumber luar; transaksi modul ERP yang gagal dibatalkan seluruhnya (R-17.7).

**Integration Reconciliation (SCR-22):** pilih source system dan rentang tanggal → **Jalankan** → ringkasan jumlah POSTED, PENDING, REJECTED, FAILED, MISSING, AMOUNT_MISMATCH → daftar item pengecualian dengan correlation ID dan catatan tindak lanjut. Hasil dapat diekspor. Daftar dokumen sumber untuk pembanding disediakan oleh modul operasional ERP melalui kontrak yang disepakati (**Perlu konfirmasi** per modul).

### FD-19 Pengguna dan role (SCR-23)

**Referensi:** FR-003, FR-004, SOD-04, SOD-05.

| Aturan | Deskripsi |
|---|---|
| R-19.1 | Akun login user disimpan di `erp_master` (DOC-25 K51); layar ini mengatur role, scope (Tenant, Company, atau ORG_UNIT), masa berlaku, dan status. |
| R-19.2 | Kombinasi role yang melanggar SOD-05 ditolak; kombinasi yang memerlukan pengawasan (SOD-07) menampilkan peringatan. |
| R-19.3 | Setiap perubahan tercatat dengan nilai sebelum/sesudah. |
| R-19.4 | Laporan "Hak akses per user" dapat diekspor untuk review akses berkala. |
| R-19.5 | Tab **Tenant settings** (hanya `TENANT_ADMIN`) mengatur bahasa default tenant (CFG-A07) dari daftar bahasa aktif (CFG-A08). Perubahan tercatat di audit dan berlaku untuk pengguna yang belum memilih bahasa sendiri (FD-42). |
| R-19.6 | **Cakupan mengikuti role** (DOC-25 K77, DR-034). Pilihan scope di layar ini hanya menampilkan cakupan yang diizinkan role itu. `BU_APPROVER` hanya untuk BU atau project, tidak untuk Organisasi atau PT, dan `APPROVER` hanya untuk PT. Pilihan lain ditolak server (ACC-VAL-048). |
| R-19.7 | **Role wajib login dua langkah** (DOC-25 K84) bertanda `requires_mfa`; daftarnya di DOC-17 §9. **HP hilang:** satu admin mengajukan reset, dan orang lain menyetujuinya, bukan pengaju dan bukan pemilik akun. Setelah disetujui, perangkat lama dan semua sesinya dihentikan, lalu pengguna mendaftarkan perangkat baru. Semua langkah tercatat di audit. |
| R-19.8 | **Pengganti sementara** (DOC-25 K87, DR-037). Bila role diberikan untuk menggantikan orang lain, admin mengisi **Menggantikan**, tanggal mulai, dan tanggal berakhir. Role dan unitnya harus sama dengan yang dipegang orang yang digantikan (ACC-VAL-050). Hak pemegang tetap tidak dicabut selama ia digantikan. **Peringatan, tidak menahan:** pengganti DBO juga memegang `FINANCE_OFFICER`, `SALES_ADMIN`, atau `SALES_MANAGER` di project itu; atau role DBO diberikan lagi di project yang sudah punya DBO tetap tanpa ditandai sebagai pengganti (**Usulan**). |

### FD-20 Akses dukungan platform (SCR-24)

**Referensi:** FR-005, SOD-06, SWL-12.

Alur: operator platform mengajukan sesi (alasan, scope Company, mode baca/baca-tulis, durasi) → Tenant Administrator menyetujui/menolak → sesi aktif sampai kedaluwarsa atau diakhiri → semua aksi selama sesi tercatat dan dapat dilihat Tenant Administrator. Durasi maksimum default 4 jam (**Ditetapkan (7 Des 2026, penerapan usulan)**; dapat ditinjau Security).

### FD-21 Audit trail (SCR-25)

**Referensi:** FR-004, FR-020, NFR-003.

Filter: rentang waktu, pelaku (user/service/operator), tipe objek, ID/nomor objek, aksi, hasil (SUCCESS/DENIED/FAILED), correlation ID. Detail menampilkan nilai sebelum/sesudah (data sensitif dimasking). Audit trail read-only dan dapat diekspor oleh pemegang `audit.view` + `report.export`.

### FD-22 Struktur organisasi dan penugasan PT–Project (SCR-27, SCR-28)

**Referensi:** FR-040, FR-041, BR-018, D-ORG-01, D-ORG-05, CFG-Q01, CFG-Q02, SWL-14.

**Organization Tree (SCR-27):** satu node Organisasi (akar) → Bisnis Unit → Project → (sub-project, opsional) (D-ORG-12, D-ORG-16). Tidak ada tingkat Sub BU; pengelompokan setara Sub BU dicatat di nama project, mis. "Sub BU 2.1 - Project C1". Klik node menampilkan detail dan daftar PT yang ditugaskan (untuk Project).

| Field node | Tipe | Wajib | Aturan |
|---|---|---|---|
| Tipe (`unit_type`) | ORG / BU / PROJECT | Ya | Mengikuti aturan induk R-22.7 |
| Kode | Teks ≤ 20 | Ya | Unik per tenant |
| Nama | Teks | Ya | Untuk project, boleh berprefiks kelompok dengan format `<Sub BU> - <Project>` (D-ORG-16); prefiks hanya label, bukan node |
| Induk | Lookup node | Ya kecuali ORG | Tipe induk harus sesuai R-22.7 (ACC-VAL-040) |
| Berlaku dari / sampai | Tanggal | Ya / Tidak | Perpindahan induk dicatat sebagai masa berlaku baru |
| Status | ACTIVE / INACTIVE | Ya | |

**Company–Project Assignment (SCR-28):** pilih Project → **Tambah PT** (PT yang sudah ada, atau tautan ke Inisiasi PT FD-23) → tanggal mulai → simpan. Akhiri penugasan dengan tanggal selesai.

| Aturan | Deskripsi |
|---|---|
| R-22.1 | Satu PT dapat ditugaskan ke banyak project, termasuk lintas Bisnis Unit; jumlah PT per project bebas (D-ORG-05). |
| R-22.2 | Daftar project yang boleh dipakai PT di jurnal diturunkan otomatis dari penugasan yang berlaku pada tanggal posting (filter dimensi per Company). Pelanggaran: ACC-VAL-033. |
| R-22.3 | Penugasan yang sudah dipakai transaksi tidak dapat dihapus, hanya diakhiri (`valid_to`). Posting setelah tanggal akhir ditolak. |
| R-22.4 | Perpindahan Project ke BU lain atau sub-project ke project induk lain dicatat dengan tanggal efektif. Laporan memakai struktur per tanggal laporan, dengan opsi "struktur saat ini". |
| R-22.5 | Node tidak dapat dinonaktifkan bila masih memiliki penugasan PT yang berlaku. |
| R-22.6 | Setiap perubahan struktur dan penugasan tercatat di audit trail. |
| R-22.7 | Aturan induk yang sah (D-ORG-12, D-ORG-16): BU → induk ORG; PROJECT → induk BU atau PROJECT (sub-project). Kombinasi lain ditolak (ACC-VAL-040), mis. BU di bawah Project atau Project langsung di bawah ORG. Satu node hanya punya satu induk pada satu tanggal. Sub-project tidak wajib punya PT sendiri; PT ditugaskan ke sub-project bila sudah ada (OQ-IKG-02 ditutup, **Ditetapkan (7 Des 2026, penerapan usulan)**). |
| R-22.8 | Penugasan PT berlaku di Project dan sub-project mana pun. Saldo sub-project ikut digulung (rollup) ke project induk dan ke atasnya di laporan berjenjang (FD-28) dan dashboard (FD-29). |
| R-22.9 | Satu Project hanya punya satu induk. Project yang di bagan bergaris ke dua kelompok ditempatkan langsung di BU dengan nama gabungan, mis. "Sub BU 6.1/6.2 - Project K1" (OQ-IKG-07 ditutup oleh D-ORG-16). Nama node ganda memakai akhiran pembeda (OQ-IKG-03 ditutup); kotak "Project" tingkat 5 dimuat sebagai sub-project tanpa PT (OQ-IKG-08 ditutup); penugasan tingkat 5 dibaca dari bagan (OQ-IKG-09); daftar final dimuat lewat CFG-Q01 dan CFG-Q02 sebelum migrasi. BU atau project tanpa PT diizinkan dan tampil dengan laporan kosong. |

### FD-23 Inisiasi PT dari template (SCR-34)

**Referensi:** FR-049, D-ORG-05, D-ORG-09, CFG-Q07, SWL-14.

Wizard dijalankan saat project baru membutuhkan PT yang belum ada di sistem.

| Langkah | Isi |
|---|---|
| 1. Identitas | Kode Company, nama legal, singkatan, NPWP (16 digit, standar DJP; DOC-25 A6, 16 Des 2026), status PKP dan tanggal mulainya (DOC-25 K68), mata uang dasar |
| 2. Template | Pilih template PT grup: COA grup, akun default per peran dan Cost Center default (v0.9, R-03.6), kebijakan, tipe voucher dan series, aturan approval, checklist tutup buku, pengaturan dimensi. Ringkasan akun default tampil untuk diperiksa |
| 3. Kalender | Fiscal year dan periode (default mengikuti kalender grup) |
| 4. Rekening bank | Minimal satu rekening (FD-25), boleh ditambah kemudian. Akun GL rekening pertama menjadi akun default `DEFAULT_BANK` (R-23.5) |
| 5. Penugasan | Project pertama dan tanggal mulai (FD-22) |
| 6. Aktivasi | Checklist R-03.1; Company langsung ACTIVE bila lengkap |

| Aturan | Deskripsi |
|---|---|
| R-23.1 | Initial setup tenant (presisi dan pembulatan) tidak diulang untuk PT baru (AD-008). |
| R-23.2 | Konfigurasi yang disalin dapat disesuaikan setelah inisiasi; setiap penyimpangan dari template ditandai dan tercatat di audit trail. |
| R-23.3 | Akun lokal tambahan wajib dipetakan ke akun COA grup agar laporan lintas PT tetap bermakna (D-ORG-09). |
| R-23.4 | PT tetap aktif setelah project selesai dan dapat ditugaskan ke project lain (D-ORG-09). |
| R-23.5 | (v0.9) Akun default diisi otomatis dari template (`source = TEMPLATE`), sehingga PT baru dapat bertransaksi tanpa mengisi akun satu per satu. `DEFAULT_BANK` diisi dari rekening pertama; bila PT punya beberapa rekening, Finance memilih rekening utama di SCR-58. Mengubah akun default setelah inisiasi dicatat sebagai penyimpangan dari template (R-23.2). |

### FD-24 Parameter grup (SCR-29)

**Referensi:** FR-052, D-ORG-06–D-ORG-08, CFG-P01–P08.

| ID | Parameter | Nilai | Default |
|---|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` (Treasury Grup menyiapkan draft, Finance PT memposting) / `PREPARE_POST` (Treasury Grup menyiapkan dan memposting) | `PREPARE` |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Ya / Tidak | Tidak (SOD-08 aktif) |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Ya / Tidak | Tidak (SOD-09 aktif) |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Nominal Rp; opsi nilai khusus per rekening | Rp 100.000.000 (**Ditetapkan (7 Des 2026, penerapan usulan)**; dapat diubah per rekening) |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Ya / Tidak | Tidak |
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya / Tidak | Ya |
| CFG-P07 | Tarif PPN default untuk faktur grup | Persentase + tanggal berlaku | 11% efektif, yaitu 12% × 11/12 (OQ-IKG-05 ditutup). Diisi di SCR-58 tab Tarif pajak, bukan di SCR-29 (R-34.22, DOC-25 K75) |
| CFG-P08 | Transaksi user ber-scope BU atau Project dibatasi ke project yang dipegangnya | Ya / Tidak | Tidak; nilai untuk Isykariman Ya (**Usulan**, DOC-25 K26) |

| Aturan | Deskripsi |
|---|---|
| R-24.1 | Parameter berlaku untuk seluruh PT dan hanya dapat diajukan perubahannya oleh pemegang `group_param.manage` pada scope Organisasi. |
| R-24.2 | Perubahan yang sudah berlaku dipakai untuk transaksi dan rekonsiliasi berikutnya; tidak mengubah data yang sudah diposting. |
| R-24.3 | Setiap perubahan tercatat di audit trail dengan nilai sebelum/sesudah dan alasan. |
| R-24.4 | **Yang melonggarkan pemeriksaan disetujui orang kedua** (DOC-25 K93, SOD-16). Berlaku untuk CFG-P01, P02, P03, P05, P06, dan P08. Finance Administrator mengajukan dengan alasan, lalu Finance Controller menyetujui atau menolak. Nilai lama berlaku sampai disetujui, dan selama satu perubahan menunggu, perubahan lain untuk parameter yang sama belum dapat diajukan. CFG-P04 langsung berlaku, karena hanya peringatan. **Contoh:** Finance Administrator mengajukan CFG-P02 = Ya pukul 09.00. Sampai Finance Controller menyetujui, pembuat jurnal rekening koran tetap tidak dapat memposting jurnalnya sendiri. |
| R-24.5 | Nilainya disimpan bersama pengaturan lain (DOC-06 §5.10), tetapi layarnya tetap SCR-29. Layar menampilkan nilai yang berlaku, perubahan yang menunggu, dan riwayatnya. |

### FD-25 Rekening bank dan skema rekening bersama (SCR-30)

**Referensi:** FR-045, FR-050, FR-051, BR-017, BR-022, R-BANK-01–R-BANK-06, D-ORG-02, D-ORG-07, CFG-Q03, CFG-Q06, SWL-15.

| Field rekening | Tipe | Wajib | Aturan |
|---|---|---|---|
| Company (PT) | Lookup | Ya | Rekening dimiliki satu PT |
| Bank, nomor rekening | Teks | Ya | Unik per bank di seluruh grup, karena satu rekening hanya dimiliki satu PT (DOC-25 A5, 16 Des 2026) |
| Mata uang | ISO 4217 | Ya | Sama dengan mata uang dasar Company (AD-004) |
| Akun GL | Lookup akun posting tipe BANK | Ya | Milik Company yang sama |
| Project pemakai | Daftar (turunan penugasan PT–Project) | Ya | Satu atau lebih; rekening dengan > 1 project ditandai "bersama" |
| Project default | Lookup salah satu project pemakai | Tidak | Dipakai sebagai usulan untuk mutasi tanpa project (R-BANK-04) |
| Batas peringatan khusus | Nominal | Tidak | Menggantikan CFG-P04 untuk rekening ini |
| Status | ACTIVE / INACTIVE | Ya | |

**Saldo per project:** layar menampilkan saldo buku rekening dipecah per project, dengan peringatan dua tingkat.

| Aturan | Deskripsi |
|---|---|
| R-25.1 | Saldo rekening = Σ saldo per project (R-BANK-01). |
| R-25.2 | **Pemindahan dana antar-project** dalam rekening yang sama (`bank.internal_transfer`): jurnal internal Dr Bank [project penerima] / Cr Rekening antar-project [project penerima] dan Dr Rekening antar-project [project pemberi] / Cr Bank [project pemberi]. Tidak ada mutasi di rekening koran; baris ini dikecualikan dari pencocokan. Saldo Rekening antar-project nol di tingkat PT (R-BANK-03). |
| R-25.3 | Saldo project di bawah batas CFG-P04 (atau batas khusus rekening) memunculkan ACC-WARN-001; saldo negatif memunculkan ACC-WARN-002. Peringatan tampil saat posting, di daftar rekening, dan di Ringkasan laporan (R-BANK-06). |
| R-25.4 | Bila CFG-P05 = Ya, posting yang membuat saldo project negatif ditolak (ACC-VAL-037). |
| R-25.5 | Penerimaan pihak luar dianjurkan memakai kode referensi project (virtual account atau berita transfer) agar pencocokan otomatis langsung memberi project (R-BANK-05). |

### FD-26 Rekening koran, pencocokan, dan jurnal dari rekening koran (SCR-31)

**Referensi:** FR-046, BR-021, SOD-08, CFG-P01, CFG-P02, CFG-Q04, CFG-Q05, SD-08, SWL-13.

**Alur:** pilih rekening → **Impor Rekening Koran** (CSV per bank, format CFG-Q05) → sistem mencocokkan otomatis (nominal, tanggal, referensi; CFG-Q04) → pengguna meninjau baris UNMATCHED: cocokkan manual, buat jurnal dari baris, atau tandai IGNORED dengan alasan.

| Kolom daftar mutasi | Isi |
|---|---|
| Tanggal, keterangan bank, referensi, nominal | Dari file rekening koran |
| Jurnal tertaut | Nomor voucher dan project baris jurnal bank |
| Status | MATCHED / UNMATCHED / IGNORED |
| Usulan project | Untuk UNMATCHED: project default rekening atau alokasi pro-rata saldo project |

| Aturan | Deskripsi |
|---|---|
| R-26.1 | Impor, pencocokan, dan jurnal dari rekening koran dilakukan oleh `GROUP_TREASURY` di scope Organisasi untuk semua rekening semua PT (D-ORG-03). |
| R-26.2 | **Jurnal dari baris rekening koran** dibuat di buku PT pemilik rekening dengan project wajib. Untuk rekening bersama, sistem mengusulkan alokasi pro-rata saldo project atau project default (R-BANK-04). |
| R-26.3 | CFG-P01 = `PREPARE`: jurnal dibuat sebagai draft dan diposting oleh Finance PT mengikuti approval PT. CFG-P01 = `PREPARE_POST`: Treasury Grup dapat memposting langsung. |
| R-26.4 | Bila CFG-P02 = Tidak, pembuat draft tidak dapat memposting jurnal yang sama (SOD-08, ACC-VAL-013). |
| R-26.5 | Satu baris rekening koran hanya dapat tertaut ke baris jurnal bank pada rekening yang sama; satu baris, baik mutasi maupun jurnal, hanya boleh berada di **satu kelompok pencocokan aktif**. Satu kelompok berisi satu mutasi dengan satu atau beberapa jurnal, atau satu jurnal dengan beberapa mutasi, dan total kedua sisinya sama (R-26.13). Pencocokan dapat dibatalkan dengan alasan selama rekonsiliasi periode belum SIGNED. |
| R-26.6 | Pengguna dengan scope Project (satu atau beberapa) atau BU hanya melihat mutasi yang tertaut ke project dalam scope-nya; mutasi lain tampil tersamar dan baris UNMATCHED tidak ditampilkan (D-ORG-09). **Pengecualian saat memeriksa bukti bayar unit properti (DOC-25 K37):** Finance proyek melihat uang masuk UNMATCHED di rekening PT-nya, seluruhnya bila rekening itu hanya terdaftar untuk project dalam scope-nya, atau hanya yang nominalnya sama dengan bukti bila dipakai beberapa project. Hanya melihat; pencocokan tetap oleh pemegang `bank.reconcile`. |
| R-26.7 | **Isi file yang sama persis** untuk rekening yang sama ditolak, juga bila berkasnya disimpan ulang (ACC-VAL-045). File yang sama untuk rekening lain tidak ditolak oleh aturan ini. Setiap impor tercatat di audit trail. |
| R-26.8 | **Tumpang tindih sebagian** (DOC-25 K58): baris yang sudah ada dilewati dan baris baru dimuat. Baris dianggap sama bila rekening, tanggal, nominal, referensi, keterangan, dan **urutan kemunculannya** sama, sehingga dua transaksi kembar di hari yang sama tetap masuk keduanya. Pratinjau menampilkan baris yang dilewati, baru, dan mirip beserta jumlahnya; data baru tersimpan setelah dikonfirmasi. Status dan pencocokan baris lama tidak berubah. |
| R-26.9 | **Baris mirip:** tanggal dan nominal sama dengan baris yang sudah ada, tetapi keterangan atau referensinya beda. Pengguna memilih **Sama** (dilewati) atau **Transaksi lain** (dimuat) untuk tiap baris. Impor tidak dapat disimpan sebelum semuanya dijawab, dan pilihannya tercatat di audit trail. **Bersyarat (DOC-25 K92):** bila contoh file bank menunjukkan keterangan mingguan dan bulanan berbeda, layar diberi tombol **Anggap sama semua**. Tombol itu hanya mengisi baris yang tanggal dan nominalnya cocok **satu lawan satu**; sisanya tetap dijawab satu per satu. Pemeriksaan saldo R-26.10 tetap berlaku. |
| R-26.10 | **Pemeriksaan saldo.** Saldo awal file ditambah seluruh barisnya harus sama dengan saldo akhir file. Bila filenya menyambung atau tumpang tindih dengan data yang ada, saldo hitungan setelah dimuat juga harus sama dengan saldo akhir file. Bila tidak sama, impor ditolak (ACC-VAL-045). Bila file tidak memuat saldo, pengguna mengisi saldo awal dan akhirnya. |
| R-26.11 | **Tanggal terlewat:** bila ada jeda sejak data terakhir dan saldo awal file berbeda dari saldo terakhir di sistem, muncul ACC-WARN-003. File tetap dapat dimuat, dan celahnya ditampilkan di daftar rekening sampai terisi. |
| R-26.12 | **Membatalkan impor**, misalnya karena salah rekening: pemegang `bank.statement.import` membatalkan seluruh impor dengan alasan. Ditolak bila ada barisnya yang sudah dicocokkan, dijurnal, atau berada di periode yang sudah SIGNED (ACC-VAL-046). Bila file memuat baris baru untuk periode yang sudah SIGNED, seluruh file ditahan sampai rekonsiliasinya dibuka kembali (R-27.4). |
| R-26.13 | **Mencocokkan beberapa baris sekaligus** (DOC-25 K59, ikut go-live). Pengguna memilih satu baris di satu sisi dan beberapa baris di sisi lain, lalu **Cocokkan**. Layar menampilkan total kedua sisi dan selisihnya; tombol baru aktif bila selisihnya nol (ACC-VAL-047). Bila bank memotong biaya, jurnal biayanya dibuat dulu lalu ikut dipilih. Semua baris menjadi MATCHED bersama, dan pembatalannya berlaku untuk seluruh kelompok. Contoh: satu transfer Rp 10.000.000 untuk unit A dan unit B dicocokkan dengan dua Payment Entry Rp 5.000.000 (R-46.15). |

### FD-27 Rekonsiliasi bank dan tanda tangan (SCR-32)

**Referensi:** FR-047, BR-021, SOD-09, CFG-P03, SWL-13.

**Layar Bank Reconciliation (SCR-32):** per rekening per periode menampilkan saldo menurut buku, item dalam perjalanan (jurnal belum muncul di bank), mutasi bank belum dicatat, saldo menurut rekening koran hasil hitung, saldo rekening koran aktual, selisih, dan saldo per project. Aksi: **Siapkan** → **Tandatangani**.

| Aturan | Deskripsi |
|---|---|
| R-27.1 | Saldo buku ± item rekonsiliasi harus sama dengan saldo rekening koran aktual; selisih tidak nol menahan tanda tangan. |
| R-27.2 | Tanda tangan ditolak bila masih ada baris UNMATCHED tanpa tindakan, mutasi tanpa project, atau celah tanggal rekening koran yang belum terisi (ACC-VAL-038, R-26.11). |
| R-27.3 | Bila CFG-P03 = Tidak, penanda tangan harus berbeda dari penyiap (SOD-09, ACC-VAL-013). |
| R-27.4 | Status DRAFT → SIGNED; rekonsiliasi SIGNED dapat dibuka kembali oleh pemegang `bank.reconciliation.sign` dengan alasan selama periode PT masih OPEN. |
| R-27.5 | Finance PT dan pengguna scope ORG_UNIT dapat melihat hasil rekonsiliasi sesuai scope, tetapi tidak menandatanganinya. |
| R-27.6 | Status SIGNED semua rekening Company menjadi syarat CL-07 (FD-14). |

### FD-28 Laporan berjenjang dan scope baca (SCR-33)

**Referensi:** FR-042–FR-044, BR-019, BR-020, NFR-017, NFR-018, D-ORG-01, D-ORG-04, D-ORG-17, SD-09.

**Node switcher:** pengguna memilih node dalam scope-nya. Isi laporan untuk setiap jenis node:

| Node | Isi laporan |
|---|---|
| Organisasi / BU | Gabungan semua PT, filter `project ∈ turunan(node)`; tidak ada subtotal Sub BU (D-ORG-16) |
| Project | Gabungan semua PT yang ditugaskan, filter `project ∈ {node beserta sub-project-nya}` (R-22.8) |
| PT utuh | Buku besar Company, semua project (laporan statutory PT) |
| Porsi PT di satu project | GL Company, filter `project = X` |

**Laporan tersedia:** Ringkasan (KPI dan rincian per anak node), Neraca, Laba Rugi, Arus Kas (DOC-25 K79), Neraca Saldo, Buku Besar, Matriks PT × Project, Bank & Rekening Koran (ringkas per rekening dalam scope). Setiap laporan Neraca, Laba Rugi, dan Arus Kas dapat menampilkan kolom per anak node dan total.

| Aturan | Deskripsi |
|---|---|
| R-28.1 | Total node = jumlah anak-anaknya; Neraca setiap node seimbang (konsekuensi BR-017). |
| R-28.2 | Scope baca ORG_UNIT berlaku untuk layar, drill-down, ekspor, dan job; data di luar scope tidak dihitung dan tidak dapat diakses langsung (NFR-017, ACC-VAL-014). |
| R-28.3 | Data PT yang ikut project di luar scope hanya dihitung sebatas porsi project dalam scope; layar menampilkan keterangan bahwa sebagian project PT berada di luar scope. |
| R-28.4 | Laporan tingkat Project ke atas berlabel "Laporan manajemen, belum dieliminasi antar-PT" (BR-020); nilai antar-PT dapat difilter memakai penanda PT lawan (FR-048). |
| R-28.5 | Laporan menampilkan status kelengkapan: jumlah PT terkait yang periodenya sudah CLOSED dan rekonsiliasinya SIGNED. |
| R-28.6 | Finance PT (scope Company) melihat seluruh project PT-nya, tetapi tidak melihat laporan gabungan Project/BU (D-ORG-09). |
| R-28.7 | Laporan tingkat Organisasi untuk seluruh PT memakai saldo agregat per (Company, periode, akun, project) agar memenuhi NFR-018; bila melebihi batas interaktif, dialihkan ke ekspor (R-15.2). |
| R-28.8 | PT tampil sebagai dimensi laporan yang terisi otomatis dari header voucher (Company), tidak diisi pengguna (D-ORG-17). Setiap laporan berjenjang dapat difilter per PT, per project, per BU, dan kombinasinya (mis. BU 2 × PT C1a, atau Project "Sub BU 2.1 - Project C1" × PT C1a), tetap dibatasi scope baca (R-28.2). |

### FD-29 Dashboard Konsol Grup (SCR-35)

**Referensi:** FR-053–FR-055, FR-043, FR-044, FR-046, FR-047, BR-017, BR-020, BR-021, NFR-017, NFR-018, D-ORG-10, D-ORG-11, `Analisis-Dashboard-Grup_DOC-15.md` §4. Acuan tampilan: `reference/user_mockup_frappe_erp_accounting_project_pt_traceability_dashboard.html`. Prototipe perilaku: `Mockup-Organisasi-dan-Accounting.html`.

**Tata letak:**

| Area | Isi |
|---|---|
| Header | Nama modul, pemilih role scope (hanya role milik pengguna), periode, mata uang, waktu data ("Data per ...") |
| Panel kiri | Pohon Organisasi › BU › Project (› sub-project) › PT mulai dari node scope pengguna, legenda tingkat, badge PT multi-project / lintas BU, toggle **Mode PT Multi-Project** (porsi per project atau konsolidasi lintas project), catatan isolasi |
| Konteks | Breadcrumb (node di atas scope terkunci), nama node, badge tingkat, hak akses aktif, jumlah rekening, label laporan manajemen, status kelengkapan tutup buku |
| KPI | Pendapatan, Beban & HPP, Laba/(Rugi) bersih + margin, Saldo kas & bank + item rekonsiliasi, Peringatan saldo project |
| Tab 1 Laporan | Laba Rugi / Neraca dengan kolom per anak node + Total; klik akun → Buku Besar terfilter |
| Tab 2 Rekonsiliasi | Kartu rekening dan tabel rekening koran vs jurnal bank |
| Tab 3 Buku Besar | Jurnal berpasangan dengan BU › Project, PT, rekening, debit, kredit, penanda antar-PT |

**Perilaku per role:**

| Role | Pohon dimulai dari | Tab Laporan | Tab Rekonsiliasi | Tab Buku Besar |
|---|---|---|---|---|
| `GROUP_TREASURY` | Organisasi | Semua node | Impor, cocokkan, buat jurnal dari mutasi, ajukan, tandatangani (sesuai CFG-P01–P03) | Semua |
| `BU_HEAD` | BU sendiri | BU dan turunannya | Lihat saja; mutasi project di luar BU disamarkan | Turunan BU |
| `PROJECT_FINANCE` | Project sendiri (bila beberapa scope: setiap project dalam scope sebagai akar) | Project, sub-project, dan porsi PT di dalamnya | Lihat saja | Porsi PT di project dalam scope |
| Finance PT (scope Company) | PT sendiri | Toggle porsi atau PT utuh | Lihat hasil rekonsiliasi PT sendiri | Seluruh buku PT |

**KPI:**

| KPI | Rumus | Periode | Pembanding |
|---|---|---|---|
| Total Pendapatan | Σ (kredit − debit) akun pendapatan | Rentang terpilih | Periode sebelumnya dengan panjang sama |
| Total Beban & HPP | Σ (debit − kredit) akun beban dan HPP | Rentang terpilih | Periode sebelumnya |
| Laba / (Rugi) Bersih | Pendapatan − Beban; Margin = Laba ÷ Pendapatan | Rentang terpilih | Periode sebelumnya |
| Saldo Kas & Bank | Σ saldo akun kas dan bank | Per tanggal akhir | Tanggal akhir periode sebelumnya |
| Item rekonsiliasi | Mutasi UNMATCHED + jurnal bank belum muncul di rekening koran | Per tanggal akhir | — |
| Peringatan saldo project | Jumlah (rekening, project) di bawah CFG-P04 atau negatif | Per tanggal akhir | — |

**Periode:**

| Pilihan | Laba Rugi | Neraca |
|---|---|---|
| Bulan | Mutasi 1–akhir bulan | Saldo per akhir bulan |
| YTD | Mutasi awal tahun buku s.d. akhir bulan terpilih | Saldo per akhir bulan terpilih |
| Rentang bebas | Mutasi dalam rentang | Saldo per tanggal akhir rentang |

| Aturan | Deskripsi |
|---|---|
| R-29.1 | Isi, angka, dan aksi dashboard mengikuti scope pengguna di server (R-28.2, NFR-017). Total setiap kolom anak = total node (R-28.1). |
| R-29.2 | Aksi rekonsiliasi (impor, cocokkan, buat jurnal dari mutasi, ajukan, tandatangani) hanya untuk `GROUP_TREASURY` dan penanda tangan yang ditunjuk; role lain melihat status saja (BR-021, ACC-VAL-014). |
| R-29.3 | Pencocokan otomatis hanya untuk pasangan dengan **nominal sama**, rekening sama, dan selisih tanggal ≤ 3 hari (toleransi dari CFG-Q04). Mutasi dengan nominal berbeda tidak pernah otomatis MATCHED; selisihnya ditampilkan sebagai usulan (FR-055). |
| R-29.4 | Pencocokan 1:N dan N:1 diizinkan bila total kedua sisi sama, dan wajib dikonfirmasi Treasury Grup. Saat go-live barisnya dipilih manual (R-26.13); usulan pasangan otomatis tetap P1 (FR-055, DOC-25 K59). |
| R-29.5 | Status baris rekening koran hanya MATCHED, UNMATCHED, atau IGNORED (dengan alasan). Project adalah atribut yang diturunkan dari jurnal yang dicocokkan, kode referensi project, atau dipilih saat jurnal dibuat dari mutasi. Mutasi yang belum cocok tampil "project belum diketahui" dengan usulan alokasi (R-BANK-04). |
| R-29.6 | Neraca disusun dari jurnal seimbang; indikator "Seimbang" dihitung dari data. Tidak ada akun penyeimbang yang dihitung dari selisih aset dan kewajiban. Neraca lengkap: aset lancar dan tidak lancar, Rekening antar-project, piutang/utang antar-PT, kewajiban, ekuitas (modal per project, laba ditahan, laba tahun lalu yang belum ditutup, laba tahun berjalan; R-15.5). |
| R-29.7 | Laba Rugi = mutasi dalam rentang, tanpa jurnal penutup tahun (R-15.4); Neraca dan saldo kas = saldo kumulatif per tanggal akhir, termasuk saldo awal. YTD tidak boleh dihitung dengan mengalikan atau menjumlahkan Neraca bulanan (FR-054). |
| R-29.8 | Node Project ke atas menampilkan label "Laporan manajemen, belum dieliminasi antar-PT" di layar dan ekspor (BR-020). Transaksi antar-PT dapat difilter memakai penanda PT lawan (FR-048). |
| R-29.9 | Header menampilkan waktu data. Saldo diperbarui real-time di transaksi posting; laporan besar memakai snapshot berkala dengan waktu snapshot ditampilkan (D-ORG-11, NFR-018). |
| R-29.10 | Toggle Mode PT Multi-Project: nonaktif = porsi PT di project terpilih; aktif = PT utuh dengan kolom per project dalam scope pengguna. Porsi di luar scope tidak dihitung (R-28.3). |
| R-29.11 | Mutasi rekening bersama yang tertaut ke project di luar scope disamarkan; mutasi yang belum tertaut hanya terlihat oleh scope yang mencakup seluruh PT (FR-044). Pengecualiannya di R-26.6. |
| R-29.12 | Kartu rekening menampilkan saldo rekening koran, saldo buku, selisih, jumlah item rekonsiliasi, project pemakai, saldo per project dengan ACC-WARN-001/002, dan status tanda tangan periode. |
| R-29.13 | Nomor voucher selalu ditampilkan bersama PT, karena nomor unik per PT (VN-001). |
| R-29.14 | Ekspor per tab dalam XLSX (FDD-09), mengikuti scope dan label yang sama. |
| R-29.15 | Komponen tampilan produksi mengikuti design system aplikasi monolith; mockup acuan hanya acuan tata letak (G-17). |

### FD-30 Jurnal antar-PT berpasangan (SCR-12)

**Referensi:** FR-056, BR-017, BR-023, D-ORG-01, D-ORG-08, D-ORG-15, D-ORG-18, DR-027, `Penyelarasan-Mockup_DOC-16.md` §4.3. Acuan perilaku: *Inter Company Journal Entry* ERPNext.

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna membuat voucher di satu PT (PT asal). Baris ke akun 1130 Piutang antar-PT atau 2140 Utang antar-PT wajib mengisi PT lawan (ACC-VAL-036). |
| 2 | Untuk setiap baris antar-PT, pengguna mengisi sisi PT lawan di panel Pasangan antar-PT: akun lawan, project, dan rekening bank bila akun lawan adalah bank. Project harus ditugaskan ke PT lawan pada tanggal posting (ACC-VAL-033). |
| 3 | Saat voucher asal diposting, sistem membuat voucher pasangan di PT lawan. Baris 1130 di PT asal dipasangkan dengan 2140 di PT lawan, dan sebaliknya. Jumlah, tanggal posting, dan uraian sama dengan baris asal. |
| 4 | Kedua voucher saling bertaut lewat `VOUCHER.inter_company_ref_id` dan tampil sebagai tautan di kedua form. |
| 5 | Reversal satu voucher membalik keduanya pada tanggal yang sama. Voucher pasangan tidak dapat diubah atau dibatalkan sendiri. |

**Contoh (template 3, mutasi kas PT A1 → PT B1a, Contra Entry):**

| Voucher | Akun | Project | Debit | Kredit |
|---|---|---|---|---|
| PT A1 (asal) | 1130 Piutang antar-PT (PT lawan: PT B1a) | A1 | 40.000.000 | |
| PT A1 (asal) | 1112.nn Bank PT A1 | A1 | | 40.000.000 |
| PT B1a (pasangan otomatis) | 1112.nn Bank PT B1a | B1 | 40.000.000 | |
| PT B1a (pasangan otomatis) | 2140 Utang antar-PT (PT lawan: PT A1) | B1 | | 40.000.000 |

| ID | Aturan |
|---|---|
| R-30.1 | Satu voucher hanya untuk satu PT (R-08.9). Akun atau rekening milik PT lain ditolak (ACC-VAL-039). |
| R-30.2 | Voucher pasangan dibuat oleh sistem dengan pembuat = pengguna yang memposting voucher asal, dan tercatat di audit trail kedua PT. Voucher pasangan diposting otomatis bersama voucher asal tanpa approval terpisah di PT lawan, agar saldo 1130 dan 2140 selalu sama (DR-027); voucher tetap terlihat di buku PT lawan dan dibatalkan berpasangan (R-30.3, langkah 5). **Ditetapkan (7 Des 2026, penerapan usulan)** — D-ORG-18. Berlaku juga untuk pasangan DN/PR transfer barang antar-PT (D-OPS-09). |
| R-30.3 | Pembuatan pasangan gagal (periode PT lawan tertutup, project tidak ditugaskan, akun nonaktif) membatalkan posting voucher asal; tidak ada voucher sepihak. |
| R-30.4 | Kedua voucher wajib seimbang per project di masing-masing PT (BR-017). |
| R-30.5 | Laporan rekonsiliasi antar-PT menampilkan pasangan 1130 ↔ 2140 per PT lawan; selisih ditandai. Eliminasi konsolidasi tetap fase berikutnya (D-ORG-04). |
| R-30.6 | Hak akses: pengguna perlu `voucher.create` di PT asal. Pembuatan pasangan berjalan sebagai proses sistem; pengguna tanpa scope PT lawan hanya melihat nomor dan status voucher pasangan. |

### FD-31 Penjelajah COA dan slicer dimensi (SCR-04)

**Referensi:** FR-057, FR-007, FR-042–FR-044, BR-020, D-ORG-13, D-ORG-17, NFR-017.

**Tampilan:** tombol pilih **Tree** atau **Tabel** di atas daftar akun (FD-04). Slicer di panel atas: Organisasi → BU → Project (pohon, multi-pilih), PT (multi-pilih), periode, dan opsi "termasuk sub-project". Kolom saldo: saldo awal, debit, kredit, saldo akhir sesuai slicer.

| ID | Aturan |
|---|---|
| R-31.1 | Saldo dihitung dari GL yang diposting saja; akun grup menampilkan jumlah anaknya. |
| R-31.2 | Pilihan slicer dibatasi scope baca pengguna (BR-020): node struktur dan PT di luar scope tidak tampil. Isolasi ke bawah: pengguna melihat node scope-nya dan turunannya saja (K-13). |
| R-31.3 | Slicer Project dan PT adalah filter yang berbeda (K-11, K-12): Project mengikuti struktur organisasi, PT mengikuti Company. |
| R-31.4 | Klik saldo membuka General Ledger (SCR-16) dengan filter yang sama. |
| R-31.5 | Mengubah akun (tambah, nonaktifkan) tetap butuh `master.manage` dan mengikuti FD-04; melihat saldo cukup `report.view`. |
| R-31.6 | Ekspor tabel ke CSV/XLSX mengikuti slicer aktif. |
| R-31.7 | COA tunggal grup dapat difilter per PT, per project, per BU, dan kombinasinya (D-ORG-17). PT adalah dimensi laporan yang terisi otomatis dari header voucher (Company), bukan kolom input baris; PT tetap Company dengan buku sendiri (D-ORG-01). Contoh: akun 1150 dengan slicer BU 2 + PT C1a menampilkan saldo persediaan PT C1a di semua project BU 2. |

### FD-32 Template jurnal (SCR-36)

**Referensi:** FR-058, GAP-03 (template), FD-08, FD-30.

**Field template:**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Kode dan nama template | Teks | Ya | Unik per tenant |
| Jenis entri | Journal / Bank / Cash / Contra | Ya | Diturunkan ke voucher |
| PT | Lookup Company | Tidak | Kosong = dapat dipakai PT mana pun dalam scope pengguna |
| Baris | Akun, project, PT lawan, sisi (D/K), persentase atau jumlah tetap, uraian | Ya | Persentase per sisi berjumlah 100% |
| Status | Aktif / Nonaktif | Ya | |

**Template awal (acuan mockup kedua, sudah dikoreksi K-03 dan K-04):**

| Template | Isi |
|---|---|
| 1. Biaya gym PT A1 (Bank Entry) | Dr 5210 (Project A1) / Cr Bank PT A1 (Project A1). |
| 2. Alokasi biaya bersama Project E2 60/40 | Voucher PT C3a: Dr 5110 60% (E2), Dr 1130 Piutang antar-PT (PT C3b) 40% (E2) / Cr Bank PT C3a 100%. Pasangan otomatis PT C3b: Dr 5110 (E2) / Cr 2140 Utang antar-PT (PT C3a). Contoh 50 jt → 30 jt / 20 jt. |
| 3. Mutasi kas antar-PT A1 → B1a (Contra Entry) | Lihat contoh FD-30. |

| ID | Aturan |
|---|---|
| R-32.1 | Template hanya mengisi draf voucher; validasi FD-08 dan FD-30 tetap berlaku saat submit. |
| R-32.2 | Pengguna memasukkan jumlah total; sistem menghitung baris persentase dan membulatkan sisa ke baris terakhir. |
| R-32.3 | Kelola template butuh `master.manage`; memakai template butuh `voucher.create`. |
| R-32.4 | Perubahan template tidak mengubah voucher yang sudah dibuat dari template tersebut. |
| R-32.5 | Jurnal berulang (penjadwalan otomatis) di luar cakupan fase ini (GAP-03, P2). |

### FD-33 Alur dokumen AR/AP (SCR-37, SCR-38, SCR-39)

> **Saat go-live (26 Des 2026, DOC-25 K35):** Sales umum ditunda, jadi belum ada SO dan DN penjualan. Sales Invoice, Payment Entry, dan aturannya tetap dibangun di Accounting. Faktur jasa atau sewa **tanpa** Sales Order belum diputuskan (**Pertanyaan terbuka**, K35).

**Referensi:** FR-059, FR-033–FR-035 (integrasi modul), FD-17, FD-26, FD-27, D-ORG-14, D-OPS-06, D-OPS-07, OQ-IKG-05, OQ-IKG-06 (ditutup). Acuan perilaku: ERPNext/Odoo (SO → SI → PE; PO → PR → PI → PE).

**Posting per dokumen** (PT dan project diwariskan dari header ke semua baris GL):

| Dokumen | Layar | Jurnal |
|---|---|---|
| Sales Invoice | SCR-37 | Dr 1120 Piutang usaha / Cr 4130 Pendapatan penjualan barang, 4110 Pendapatan jasa & operasional, atau 4120 Pendapatan kontrak & termin proyek (akun dari Item Default) / Cr 2130 PPN keluaran |
| Payment Entry penerimaan | SCR-39 | Dr 1112.nn Bank PT / Cr 1120 Piutang usaha |
| Purchase Receipt barang STOCK (modul Pembelian/Stok) | SCR-51 | Dr 1150 Persediaan barang / Cr 2150 Barang diterima belum ditagih (D-OPS-06) |
| Purchase Receipt aset tetap | SCR-51 | Dr 1210 Aset tetap / Cr 2155 Aset diterima belum ditagih (bukan 2150; D-OPS-06) |
| Purchase Invoice atas PR barang / aset | SCR-38 | Dr 2150 (barang) atau 2155 (aset) / Dr 1140 PPN masukan / Cr 2110 Utang usaha |
| Purchase Invoice tanpa PR (jasa/beban) | SCR-38 | Dr 5110 atau 5210 Beban, atau Dr 1462–1464 untuk pembangunan unit yang dijual (**Usulan** K45) / Dr 1140 PPN masukan / Cr 2110 Utang usaha |
| Payment Entry pembayaran | SCR-39 | Dr 2110 Utang usaha / Cr 1112.nn Bank PT |

| ID | Aturan |
|---|---|
| R-33.1 | Header dokumen wajib berisi PT dan project; project harus ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Baris boleh mengganti project hanya bila CFG mengizinkan dan voucher tetap seimbang per project (BR-017). |
| R-33.2 | Tarif PPN adalah parameter CFG-P07 dengan default 11%; nilai efektif dapat diubah tim pajak tanpa perubahan sistem (OQ-IKG-05 ditutup, K-08). **Ditetapkan (7 Des 2026, penerapan usulan)**. Sejak 30 Des 2026 disimpan sebagai tarif resmi dan pengali dasar pajak, 12% × 11/12 (R-34.22, DOC-25 K75). **Contoh:** harga Rp 120.000.000, dasar pajak Rp 110.000.000, PPN Rp 13.200.000. |
| R-33.3 | Payment Entry dialokasikan ke satu atau beberapa faktur; sisa menjadi uang muka (2123 untuk penerimaan). Bila faktur punya beberapa jatuh tempo, pembayaran masuk ke yang tertua dulu, kecuali pengguna memilih yang lain (29 Des 2026, DOC-25 K63). Kelebihan bayar dikembalikan lewat Payment Entry `PAY` ke pelanggan dengan akun 2123 (29 Des 2026, DOC-25 K64); memakainya untuk faktur berikutnya ikut FR-SL-006 yang ditunda. Untuk PT berstatus PKP, PPN atas uang muka pelanggan dicatat saat uang diterima (K 2130) dan dibalik saat uang muka dialokasikan ke SI (17 Des 2026, DOC-25 K22). Baris pajaknya memakai rancangan R-46.21 (DOC-25 K71). Status faktur: Unpaid → Partly Paid → Paid. |
| R-33.4 | Payment Entry tidak mengubah status rekonsiliasi bank. Status Reconciled hanya diberikan lewat rekonsiliasi bank oleh GROUP_TREASURY (FD-26, FD-27; K-07). |
| R-33.5 | Rekening bank pada Payment Entry harus milik PT dokumen (ACC-VAL-039) dan project harus terdaftar sebagai pemakai rekening (ACC-VAL-035). |
| R-33.6 | Sales Invoice, Purchase Invoice, dan Payment Entry dimiliki modul Accounting (D-OPS-07; OQ-IKG-06 ditutup). Quotation/SO/DN milik Sales/Stock; MR/PO/PR milik Purchase/Stock; dokumen operasional tersebut memposting jurnal lewat integrasi FD-17 dengan aturan yang sama (FD-41). SI/PI dibuat dari DN/PR/PO; Payment Entry tetap mengikuti aturan approval tipe voucher FD-09 (BR-OPS-012). **Ditetapkan (7 Des 2026, penerapan usulan)**. |
| R-33.7 | **Semua pengeluaran diverifikasi Accounting sebelum dibayar** (ditetapkan 12 Des 2026, OQ-FIN-08). Berlaku untuk Payment Entry jenis `PAY`. **Purchase Invoice dan Belanja Langsung hanya dibayar dari Voucher Pengeluaran yang sudah diotorisasi** (OPS-VAL-050, FD-43; 31 Des 2026, DOC-25 K96), dan verifikasi di voucher itu sudah memenuhi syarat ini. Selainnya (uang muka tanpa tagihan, refund pelanggan, pengeluaran lain) **yang tidak berasal dari Voucher Pengeluaran yang sudah diotorisasi** (17 Des 2026, OQ-WF-11 ditutup, DOC-25 K6: verifikasi di voucher sudah cukup): Payment Entry diverifikasi pemegang `payment_entry.verify` (default `ACCOUNTANT`), bukan pembuatnya (SOD-10), **sebelum** disetujui; tanpa verifikasi tidak dapat disetujui, diposting, atau dibayar. Penerimaan uang dan pindah dana antar-rekening bukan pengeluaran. Mekanisme (verifikasi pada Payment Entry, sebelum persetujuan) adalah usulan pemodelan, **Perlu konfirmasi**. Pengembalian uang pelanggan mulai Rp 50.000.000 disetujui Finance lalu Finance Controller (DOC-25 K67, menunggu Finance). |
| R-33.8 | Purchase Receipt memakai akun penampung 2150 Barang diterima belum ditagih untuk barang STOCK dan 2155 Aset diterima belum ditagih untuk aset tetap; Purchase Invoice mendebit akun penampung yang sama sehingga saldo 2150/2155 per PR menjadi nol setelah ditagih penuh (D-OPS-06). Contoh: PR PT C1a di "Sub BU 2.1 - Project C1" ke gudang `C1A-UTAMA` 60 PCS @ Rp 50.000 → D 1150 / K 2150 Rp 3.000.000; PI → D 2150 Rp 3.000.000, D 1140, K 2110. **Ditetapkan (7 Des 2026, penerapan usulan)**. |
| R-33.9 | **Potongan PPh kontraktor** (DOC-25 K48): Payment Entry `PAY` ke pemasok jasa konstruksi punya baris potongan. Dasarnya uang yang dilunasi sebelum PPN; tarifnya terisi dari sertifikat yang berlaku pada tanggal bayar dan dapat diubah dengan alasan (OPS-VAL-056). Hasilnya dibulatkan ke rupiah terdekat (DOC-25 K91). Jenis jasanya dipilih di baris potongan: pelaksana konstruksi (bawaan) atau konsultansi konstruksi, yaitu perencana dan pengawas, dengan tarif sendiri (**Usulan**). Layar menampilkan tagihan, potongan, dan jumlah yang ditransfer. Accounting memeriksanya bersama verifikasi pembayaran (R-33.7). Nomor bukti potong diisi setelah terbit. Salah potong diperbaiki dengan membatalkan dan membuat ulang Payment Entry. Bila SPK memakai harga bersih, tagihannya sudah dihitung sebelum potongan (R-48.12), jadi dasar potongannya nilai tagihan itu. |
| R-33.10 | **Tanggal yang menentukan tarif** (DOC-25 K75, BR-OPS-045): Sales Invoice memakai tanggal fakturnya; Purchase Invoice memakai tanggal faktur pajak vendor, atau tanggal faktur vendor bila kosong; uang pembeli unit dan uang muka pelanggan memakai tanggal uang diterima. PPN di PO dan Purchase Receipt hanya perkiraan. **Contoh:** faktur 28 Juni yang dicatat 3 Juli tetap memakai tarif Juni. |
| R-33.11 | **PPN pembelian** (DOC-25 K75, BR-OPS-046). PPN masuk 1140 hanya bila PT sudah PKP pada tanggal faktur pajak dan nomor faktur pajaknya diisi. Selain itu PPN menambah persediaan, aset, atau beban. Accounting juga boleh menandai PPN sebagai biaya dengan alasan (**Usulan**). Sistem mengisi PPN dari tarif, dan Accounting mengikuti angka di faktur vendor. Beda lebih dari Rp 1 per baris (**Usulan**), PPN pada vendor yang belum PKP, dan faktur pajak yang kosong memunculkan peringatan (OPS-VAL-076). Nomor dan tanggal faktur pajak tampil di daftar Purchase Invoice untuk dicocokkan dengan Coretax. **Contoh PT belum PKP:** bahan Rp 120.000.000 ditambah PPN Rp 13.200.000. Penerimaan D 1150 / K 2150 Rp 133.200.000; faktur D 2150 / K 2110 Rp 133.200.000. |

## Desain fungsional modul operasional (FD-34–FD-41)

Bagian ini menerjemahkan `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), `Katalog-Master-Data_DOC-19.md` (DOC-19), dan `Model-Data-Operasional_DOC-20.md` (DOC-20) menjadi desain fungsional layar SCR-40–SCR-57. Aturan umum yang berlaku di semua FD operasional:

- **Satu dokumen satu PT** (D-OPS-08, BR-OPS-001); PT dan project diisi di header dan diwariskan ke baris dan GL (BR-OPS-002).
- **Kunci saldo dan valuasi stok = item + gudang + project** (BR-OPS-004).
- Dokumen bernilai GL memposting voucher otomatis lewat FD-17 tanpa approval voucher FD-09, kecuali Payment Entry (BR-OPS-012; rinci di FD-41).
- Status dokumen: `docstatus` Draft / Submitted / Cancelled; status turunan dihitung sistem (BR-OPS-026). Pembatalan membuat SLE pembalik dan jurnal reversal, tidak menghapus (BR-OPS-013).
- Kode validasi memakai seri **OPS-VAL-001–038** (DOC-19 §5, DOC-18 §9); pelanggaran SoD memakai ACC-VAL-013; kegagalan di sisi GL meneruskan kode ACC-VAL asal lewat OPS-VAL-037. Ringkasan seri di §6.
- Contoh memakai PT C1a di "Sub BU 2.1 - Project C1", gudang `C1A-UTAMA`, barang `MNM-0001` (UOM stok BTL).

### FD-34 Master data operasional (SCR-40–SCR-45, SCR-56–SCR-58)

**Referensi:** FR-MD-001–FR-MD-009 (DOC-18 §6.1), DOC-19 §2–§5, §8–§9, D-OPS-01, D-OPS-02, D-OPS-03, D-OPS-10, DOC-20 OC-01 (MASTER_COMPANY_RESTRICTION). Acuan perilaku: ERPNext *Item Default*, *Party Account*, *Customer Credit Limit*, *Data Import*.

**Tujuan:** satu kode barang, pihak, dan price list untuk seluruh grup, dengan pengaturan akuntansi per PT dan pembatasan pemakaian per PT, sehingga dokumen operasional selalu mendapat akun, gudang, harga, dan syarat bayar yang benar.

**Layar dan aktor:**

| Layar | Isi | Aktor (ubah) | Scope |
|---|---|---|---|
| SCR-40 Item | Item (STOCK / NON_STOCK / FIXED_ASSET), barcode, konversi UOM per item, Item Supplier; tab Item Default per PT (baca; diubah di SCR-58) | `item.manage` (default `ITEM_MANAGER`) | Grup; Item Default per PT |
| SCR-41 Item Group & UOM | Pohon Item Group, Brand, UOM, UOM Category, konversi global; Item Group Default per PT (baca; diubah di SCR-58) | `item.manage` | Grup |
| SCR-42 Customer | Customer, Customer Group, Territory, Sales Person; Credit Limit per PT; tab Party Account (baca; diubah di SCR-58) | `customer.manage` (default `SALES_MASTER_MANAGER`); draft: `customer.draft` (default `SALES_USER`) | Grup; anak per PT |
| SCR-43 Supplier | Supplier, Supplier Group, rekening pemasok, `on_hold`; tab Party Account (baca; diubah di SCR-58) | `supplier.manage` (default `PURCHASE_MASTER_MANAGER`); draft: `supplier.draft` (default `PURCHASE_USER`) | Grup; anak per PT |
| SCR-44 Price List & Item Price | Price List jual/beli, Item Price (per UOM, masa berlaku, harga khusus pihak), Pricing Rule (P1) | Item Price: `item.manage`; jual + Pricing Rule: `sales_price.manage`; beli: `purchase_price.manage` | Grup |
| SCR-45 Warehouse | Pohon gudang per PT, Warehouse Type, akun persediaan, project default/diizinkan, Stock Entry Type, Item Reorder | `warehouse.manage` (default `STOCK_MANAGER`) | Company |
| SCR-56 Operations Settings | **Pembelian dan stok:** CFG-PU01–PU04, PU06, PU08, PU09, PU11, PU13, serta CFG-ST02, ST04, ST07. **Properti:** P-01 sampai P-24 (R-34.21). Setiap nilai dapat diisi untuk grup atau per PT, dan pengaturan properti juga per project; kosong = mengikuti tingkat di atasnya (DOC-25 K74). Batas persetujuan CFG-PU07, CFG-PU10, dan CFG-ST08 hanya diubah di SCR-59 (DOC-25 K73). CFG-SL menyusul setelah go-live (DOC-25 K35) | `ops_settings.manage` (default `FIN_ADMIN`); menyetujui: `ops_settings.approve` (default `CONTROLLER`); melihat dan mengubah per pengelola: R-34.23, R-34.24 | Grup, Company, project |
| SCR-57 Master Data Import | Unggah CSV per jenis master, mode uji, laporan error, simpan | Permission kelola master sesuai jenis yang diimpor; tipe unit, cara bayar, dan unit: `project_sales.submit`, kolom biayanya `unit_floor_price.manage` (DOC-25 K97) | Sesuai master |
| SCR-58 Default Accounts & Finance Settings | Satu layar per PT untuk akun default PT per peran dan Cost Center default (tab **Company Accounts**, v0.9, R-03.6; peran kosong ditandai), Item Default dan Item Group Default (akun pendapatan, HPP/beban, persediaan), Party Account pelanggan/pemasok, Mode of Payment, template pajak, Payment Terms; tab **Tarif pajak** tingkat grup untuk PPN dan PPh dengan masa berlaku dan persetujuan orang kedua (R-34.22, DOC-25 K75); daftar Item/pihak tanpa akun yang dapat ditentukan | `finance_default.manage` (default `FIN_ADMIN`) | Company |

Semua role pemegang `master_data.view` dapat melihat master yang diizinkan untuk PT dalam scope-nya. Server memeriksa **permission**, bukan nama role (ditetapkan 8 Des 2026); role kustom dapat diberi permission kelola master yang sama.

**Field dan aksi utama:** daftar dengan filter (kode, nama, kelompok, status aktif, PT diizinkan); form dengan tab Umum, Pengaturan per PT, PT diizinkan (`allowed_company_ids`; kosong = semua PT), Riwayat. Aksi: Simpan, Nonaktifkan/Aktifkan, Setujui draft (Customer/Supplier), Duplikat. Field rinci per master mengikuti DOC-19 §4.

**Alur impor (SCR-57):**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna memilih jenis master dan mengunduh template CSV. Urutan impor yang dianjurkan mengikuti DOC-19 §9 (UOM → kelompok → gudang → syarat bayar/pajak → Item → pihak → harga → saldo awal stok → tipe unit → unit). |
| 2 | Pengguna mengunggah berkas dan menjalankan **mode uji**: seluruh validasi OPS-VAL dijalankan tanpa menyimpan data; laporan error per baris (nomor baris, kolom, kode, pesan) dapat diunduh. |
| 3 | Laporan duplikasi menandai kode sama, nama mirip, atau NPWP sama terhadap data yang ada dan antarbaris berkas (OPS-VAL-001, OPS-VAL-011). |
| 4 | Bila tidak ada error, pengguna menjalankan Simpan. Penyimpanan **semua-atau-tidak per berkas**; satu baris gagal membatalkan seluruh berkas. |
| 5 | Hasil impor (pengunggah, waktu, jumlah baris, berkas asli) tercatat di audit trail. Saldo awal stok tidak diimpor di sini, melainkan lewat Stock Reconciliation Opening (FD-39). |

| ID | Aturan |
|---|---|
| R-34.1 | Master tingkat grup (Item, Item Group, Brand, UOM, Customer, Supplier, kelompok, Price List, Item Price, Payment Terms, template pajak) tidak memiliki `company_id`; pembatasan ke PT tertentu lewat daftar PT diizinkan (MASTER_COMPANY_RESTRICTION). Tanpa pembatasan = berlaku untuk semua PT (D-OPS-01). |
| R-34.2 | Master yang dibatasi ke PT tertentu tidak dapat dipakai dokumen PT lain (OPS-VAL-014). Contoh: Customer `CUST-00045` hanya untuk PT A1; Sales Order PT C1a yang memilihnya ditolak. |
| R-34.3 | Pengaturan per PT disimpan sebagai baris anak (D-OPS-02): Item Default (gudang, akun pendapatan, akun HPP/beban, project default), Party Account (akun piutang/utang; `party_type` + tepat satu `customer_id`/`supplier_id`), dan Credit Limit pelanggan. Kosong = default kelompok, lalu akun default PT (COMPANY_DEFAULT_ACCOUNT, R-03.6). Credit Limit dikecualikan: hanya per pelanggan per PT, tanpa default kelompok (QD-OPS-16, 7 Des 2026). |
| R-34.4 | Pengambilan default bertingkat saat transaksi: akun dan gudang dari Item Default (PT) → Item Group Default (PT) → akun default PT (COMPANY_DEFAULT_ACCOUNT, R-03.6; untuk piutang/utang: Party Account → akun default PT); syarat bayar dan price list dari pihak → kelompok pihak (FR-MD-003). Tidak ada akun di semua tingkat menolak submit dokumen (OPS-VAL-033). |
| R-34.5 | Akun di Item Default dan Party Account harus akun posting dengan tipe sesuai (Income, COGS/Expense, Stock, Receivable, Payable) (OPS-VAL-006). Akun antar-PT 1130/2140 hanya untuk pihak internal. |
| R-34.6 | Kode master unik di tenant (OPS-VAL-001); barcode unik (OPS-VAL-010). Customer dan Supplier dengan nama mirip atau NPWP sama memunculkan peringatan duplikat yang dapat dilanjutkan dengan konfirmasi (OPS-VAL-011). Format NPWP 16 digit/NITKU 22 digit (OQ-OPS-11 ditutup 16 Des 2026). |
| R-34.7 | Master yang sudah dipakai transaksi tidak dapat dihapus, hanya dinonaktifkan (D-OPS-10, OPS-VAL-002). Master nonaktif tidak muncul di pilihan dokumen baru, tetapi tetap tampil di dokumen dan laporan lama. |
| R-34.8 | Field kunci terkunci setelah ada transaksi (OPS-VAL-003): `item_kind`, UOM stok, metode valuasi, `has_batch_no`, `has_serial_no` pada Item; PT pemilik pada Warehouse. Form menampilkan field tersebut read-only dengan keterangan alasannya. |
| R-34.9 | Konversi UOM harus > 0 dan dalam kategori UOM yang sama (OPS-VAL-004). Item FIXED_ASSET wajib Asset Category; Item STOCK wajib memiliki akun persediaan yang dapat ditentukan (OPS-VAL-008). |
| R-34.10 | Node grup (Item Group, Customer/Supplier Group, Territory, gudang grup) tidak dapat dipilih di dokumen (OPS-VAL-005). Gudang milik satu PT, stok hanya di node daun, dan project dokumen harus termasuk project yang diizinkan gudang (D-OPS-03, OPS-VAL-028). |
| R-34.11 | Gudang dengan saldo stok ≠ 0 tidak dapat dinonaktifkan (OPS-VAL-012). Pihak internal (`represents_company`) tidak boleh mewakili PT pemilik dokumen itu sendiri (OPS-VAL-013). |
| R-34.12 | Item Price tidak boleh tumpang tindih masa berlakunya untuk kombinasi item + price list + UOM + pihak yang sama (OPS-VAL-009). Resolusi harga (P1): Pricing Rule → Item Price khusus pihak → price list pihak → price list default PT (FR-MD-008). |
| R-34.13 | Customer/Supplier baru yang dibuat pengguna transaksi berstatus draft bila parameter mengizinkan, dan tidak dapat dipakai pada dokumen yang di-submit sebelum disetujui pengelola master (FR-MD-009). |
| R-34.14 | Setiap perubahan master dan parameter CFG-SL/PU/ST tercatat di audit trail dengan nilai sebelum dan sesudah (FR-MD-001). Perubahan parameter berlaku untuk dokumen yang di-submit setelahnya, tidak mengubah dokumen yang sudah Submitted. |
| R-34.15 | Pengaturan akun per PT (akun default PT, Item Default, Item Group Default, Party Account) hanya dapat diubah di SCR-58 oleh pemegang `finance_default.manage`; tab di SCR-40–SCR-43 menampilkannya read-only beserta tautan ke SCR-58, sehingga pengelola master barang/pihak tidak dapat mengubah akun GL (ditetapkan 8 Des 2026, DOC-22 F-07). |
| R-34.16 | **File yang sama hanya disimpan sekali** (DOC-25 K60). Sistem membandingkan isi baris, tanpa melihat nama berkas. Isi yang sudah pernah disimpan untuk PT dan jenis master yang sama ditolak saat Simpan (OPS-VAL-068). Mode uji boleh diulang tanpa batas, juga untuk file yang sama. |
| R-34.17 | **Nilai dibaca bertingkat** (DOC-25 K74, BR-OPS-044): project → PT → grup → nilai bawaan. Layar menampilkan nilai yang berlaku beserta asalnya, misalnya "Rp500.000, ikut grup". Tombol **Ikuti tingkat di atasnya** menghapus perbedaan tanpa menghapus riwayat. |
| R-34.18 | **Perubahan yang dijaga disetujui orang kedua** (DOC-25 K74, SOD-16). Berlaku untuk CFG-PU01–PU04, PU06, PU08, PU09, PU11, CFG-ST02, ST04, ST07, P-12 (DOC-25 K86), P-16, serta P-22 dan P-23 (DOC-25 K91, **Usulan**). Pengaju wajib mengisi alasan. Nilai lama tetap dipakai sampai perubahan disetujui. Selama satu perubahan menunggu, perubahan lain untuk pengaturan dan tempat yang sama belum dapat diajukan. Pengaturan lain langsung berlaku saat disimpan. |
| R-34.19 | **Nilai dibaca saat dokumen diajukan**, dan dokumen yang sudah diajukan tidak berubah (R-34.14). Pada PO jasa dan barang non-stok, Purchase Invoice mengikuti penerimaannya, bukan nilai CFG-PU08 terbaru: bila PR-nya sudah menjurnal ke 2150, faktur dibuat dari PR itu dan mendebit 2150 (BR-OPS-043). |
| R-34.20 | Isi yang tidak sesuai jenisnya, tingkat yang tidak diizinkan, dan perubahan yang dijaga tanpa alasan ditolak (OPS-VAL-074). P-15 tidak dapat diisi lebih dari 80, karena itu batas undang-undang (DOC-25 K91). Nilai kosong diterima dengan peringatan (DOC-25 K17). |
| R-34.21 | **Pengaturan yang disimpan di tempat lain** tampil baca saja di SCR-56 dengan tautan ke tempatnya: CFG-PU05 di seri nomor, CFG-PU07, CFG-PU10, dan CFG-ST08 di alur persetujuan (SCR-59), CFG-PU12 di Payment Terms, CFG-ST01 di barang, P-05 di alasan batal, P-06 di alur persetujuan, P-09, P-10, dan P-14 di master pilihan properti. CFG-ST03 aturan tetap. CFG-ST05 dan CFG-ST06 menyusul setelah go-live. |
| R-34.22 | **Tarif pajak** (DOC-25 K75) dikelola di tab **Tarif pajak** SCR-58 untuk seluruh grup. Satu baris memuat jenis pajak, kelas, tarif, pengali dasar pajak, masa berlaku, dan dasar hukum. Tarif baru selalu menjadi baris baru, boleh diisi sebelum tanggal berlakunya, dan diajukan pemegang `finance_default.manage` dengan alasan. Setelah disetujui pemegang `ops_settings.approve` (SOD-16), tanggal akhir tarif lama terisi otomatis. Dokumen yang sudah diposting tidak berubah. Masa berlaku yang bertumpuk ditolak (OPS-VAL-075). |
| R-34.23 | **Hak ubah mengikuti pengelola** (DOC-25 K76, BR-OPS-047). Setiap pengaturan menyimpan kode hak akses pengelolanya. Pemegang `ops_settings.manage` dapat mengubah semua pengaturan di semua tingkat. Pemegang `property_settings.manage` hanya dapat mengubah P-01, P-02, P-03, dan P-13 (P-12 pindah ke Finance, K86), dan hanya untuk project dalam cakupan BU atau project-nya. Hak ini ada di role DBO (`BU_APPROVER`), yang tidak dapat diberikan untuk satu PT (DOC-25 K77). Pengaturan lain, nilai grup, dan nilai PT tampil baca saja dengan keterangan pengelolanya, misalnya "Diubah oleh Finance". Perubahan di luar hak ditolak server (ACC-VAL-014). Pengaturan yang dijaga selalu dikelola Finance Administrator: `ops_settings.manage` di layar ini, `group_param.manage` di SCR-29, dan `company.manage` untuk kebijakan PT di SCR-02 (DOC-25 K93). |
| R-34.24 | **Yang tampil mengikuti hak lihat** (DOC-25 K76). `property_settings.view` membuka kelompok Properti, dan `ops_settings.view` membuka kelompok Pembelian dan Stok. Pemegang `ops_settings.manage` atau `ops_settings.approve` melihat semuanya. Pintasan di menu Sales, Purchasing, dan Inventory membuka layar yang sama, tersaring menurut kelompoknya, dan tidak memberi hak tambahan. Pengguna tanpa hak tidak melihat pintasannya. |
| R-34.25 | **Halaman depan menu Settings** (**Usulan**, DOC-25 K76; jadwalnya diputuskan PM): kotak pencarian pengaturan, kartu per kelompok menu, dan jumlah pengaturan yang masih kosong. Isinya hanya layar dan pengaturan yang boleh dilihat pengguna. |
| R-34.26 | **Angka usulan tidak ditulis tetap di dalam program** (DOC-25 K80). Setiap batas nilai, persen, dan jumlah hari dibaca dari pengaturan, alur persetujuan, atau tarif pajak. Mengubahnya tidak memengaruhi dokumen yang sudah diajukan (R-34.19) dan batas waktu keep yang sudah berjalan, karena batas itu tersimpan di penjualannya. Nilai P-18 di atas 30 hari ditolak untuk pembatalan sebelum PPJB (**Usulan**). |
| R-34.27 | **Data pemasok menurut jenisnya** (DOC-25 K91; DOC-18 BR-OPS-050). SCR-43 menandai data yang kurang sesuai jenis pemasok: badan usaha, perorangan, atau kontraktor. Simpan tetap dapat dilakukan. NIK tampil tertutup, dan dibuka pemegang `supplier.identity`; setiap pembukaan masuk audit trail. Perubahan rekening diperiksa orang selain penginputnya. |

**Validasi:** OPS-VAL-001–014, OPS-VAL-068, OPS-VAL-074; ACC-VAL-013 untuk menyetujui perubahan sendiri; ACC-VAL-014 untuk aksi tanpa hak. **Jurnal GL:** tidak ada; master hanya menyediakan akun untuk FD-35–FD-41.

**Kriteria penerimaan (contoh):** Given Item `MNM-0001` sudah memiliki transaksi stok, when `ITEM_MANAGER` mengubah UOM stok, then ditolak OPS-VAL-003. Given berkas impor 500 Item dengan 3 baris UOM tidak dikenal, when mode uji dijalankan, then laporan memuat 3 error berikut nomor barisnya dan tidak ada data tersimpan. Given batas wajib PO grup Rp500.000 dan satu PT Rp1.000.000, when PT lain membuka SCR-56, then nilainya Rp500.000 dengan keterangan ikut grup. Given DBO memegang satu project, when membuka SCR-56 dari menu Sales, then hanya kelompok Properti yang tampil, masa keep project itu dapat diubah, dan PPN uang pembeli hanya dapat dibaca.

### FD-35 Penjualan (SCR-46, SCR-47, SCR-48)

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** FD-35 dan layar SCR-46–SCR-48 tidak dibangun untuk go-live. Tabelnya tetap ada di ERD. Penjualan unit properti bukan bagian FD ini. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

**Referensi:** FR-SL-001–FR-SL-015 (DOC-18 §6.2), DOC-18 §5.1–§5.2, BR-OPS-006, BR-OPS-008, BR-OPS-010, BR-OPS-023, BR-OPS-030, OPS-SOD-06, OPS-SOD-07, D-OPS-07, FD-33. Acuan perilaku: ERPNext Quotation → Sales Order → Delivery Note → Sales Invoice.

**Tujuan:** mencatat penawaran, pesanan, dan pengiriman barang per PT dan project, dengan pengendalian harga dan batas kredit, serta membentuk HPP saat barang keluar; penagihan dan penerimaan kas dilanjutkan di FD-33 (SCR-37, SCR-39).

**Layar dan aktor:**

| Layar | Aktor | Permission |
|---|---|---|
| SCR-46 Quotation (P1) | `SALES_USER` | `quotation.manage` |
| SCR-47 Sales Order | `SALES_USER` (buat, submit); `SALES_MANAGER` (persetujuan harga sampai batas, close); DBO = `BU_APPROVER` (harga di atas batas, override kredit) | `sales_order.create`, `sales_order.submit`, `sales_order.close`, `price.override`, `credit_limit.override` |
| SCR-48 Delivery Note (termasuk retur penjualan) | `STOCK_USER` (kirim); `SALES_MANAGER` (retur) | `delivery_note.submit`, `sales_return.submit` |
| SCR-37 Sales Invoice (FD-33) | `ACCOUNTANT` | `sales_invoice.submit` |

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | (P1) `SALES_USER` membuat Quotation untuk Customer dengan masa berlaku, mencetak PDF, lalu mengonversinya ke SO. Quotation lewat masa berlaku berstatus Expired dan harus diperpanjang sebelum dikonversi. |
| 2 | Sales Order diisi header PT, project, pelanggan, tanggal kirim, gudang, price list, dan syarat bayar. Harga, pajak (tarif PPN dari CFG-P07), dan jadwal bayar terisi otomatis dari master (FD-34). |
| 3 | Saat submit, sistem memeriksa harga terhadap price list (CFG-SL04) dan batas kredit per PT (CFG-SL03). Harga di bawah price list membuat SO berstatus Menunggu Persetujuan sampai pemegang `price.override` selain pembuat menyetujui. |
| 4 | Delivery Note dibuat dari satu atau beberapa SO pelanggan yang sama (boleh parsial). Saat submit, stok keluar dari kunci item + gudang + project dan HPP dibentuk pada rate valuasi saat posting. |
| 5 | Sales Invoice (Accounting) dibuat dari DN, atau langsung dari SO untuk jasa/NON_STOCK (FD-33). Penjualan kounter dengan update stok hanya bila CFG-SL07 = Ya. |
| 6 | Retur: DN retur merujuk DN asal (stok masuk pada rate keluar asal; gudang tujuan boleh tipe DAMAGED), SI retur (credit note) merujuk SI asal. |
| 7 | Status turunan SO diperbarui otomatis dari qty terkirim dan tertagih: To Deliver and Bill → To Deliver / To Bill → Completed; Close menghentikan sisa qty. |

**Jurnal GL** (DOC-18 §8; dibentuk lewat FD-41):

| Dokumen | Jurnal |
|---|---|
| Quotation, Sales Order | Tidak ada |
| Delivery Note | D 5120 HPP · K 1150 Persediaan (rate valuasi), project header DN |
| SI dengan update stok (CFG-SL07) | Pendapatan dan HPP dalam satu voucher |
| DN retur | D 1150 · K 5120 pada rate DN asal, project DN asal |
| SI dan SI retur | FD-33 (D 1120 · K 4130 · K 2130; credit note kebalikannya) |

**Contoh:** SO PT C1a project C1, 100 BTL `MNM-0001` @ Rp 5.000 dari `C1A-UTAMA`. DN 60 BTL dengan rate valuasi Rp 3.200 → stok berkurang 60, D 5120 / K 1150 Rp 192.000 project C1, status SO To Deliver and Bill (60% terkirim).

| ID | Aturan |
|---|---|
| R-35.1 | Header SO/DN wajib PT dan project; project ditugaskan ke PT pada tanggal dokumen (OPS-VAL-015). Gudang harus milik PT dokumen dan mengizinkan project (OPS-VAL-007, OPS-VAL-028); pelanggan dan barang harus diizinkan untuk PT (OPS-VAL-014). |
| R-35.2 | Dokumen turunan (DN dari SO, SI dari DN) wajib ber-PT dan ber-project sama dengan dokumen asal (BR-OPS-001, BR-OPS-002). |
| R-35.3 | Rate di bawah price list atau diskon di atas batas memerlukan persetujuan `price.override` sebelum SO Submitted (CFG-SL04, OPS-VAL-021). Sampai batas CFG-SL08 cukup Supervisor Lokasi, di atasnya dilanjutkan ke DBO (DOC-25 K32, DOC-24 WFT-06). Pembuat SO tidak dapat menyetujui harga SO-nya sendiri (OPS-SOD-06, ACC-VAL-013). Persetujuan tercatat di modul workflow (DOC-25 K5). |
| R-35.4 | Batas kredit dihitung per PT: piutang terbuka + nilai SO belum ditagih + SO baru dibandingkan Credit Limit (BR-OPS-030). CFG-SL03 = Peringatan (default) menampilkan peringatan; Blokir menolak submit (OPS-VAL-022) kecuali disetujui pemegang `credit_limit.override` selain pembuat SO, yaitu DBO (OPS-SOD-07). Bila `bypass_credit_limit_check_at_sales_order` = Ya, cek dipindah ke Sales Invoice. |
| R-35.5 | DN wajib merujuk SO bila CFG-SL01 = Ya (OPS-VAL-025). Qty DN ≤ sisa SO + toleransi CFG-SL06 (default 0%; OPS-VAL-018). |
| R-35.6 | Stok keluar tidak boleh melebihi saldo kunci item + gudang + project pada tanggal posting maupun tanggal sesudahnya bila CFG-ST02 = Tidak (OPS-VAL-017). |
| R-35.7 | HPP diakui saat DN di-submit, bukan saat faktur (BR-OPS-006); nilai HPP disimpan di baris DN dan SLE untuk laporan laba kotor (FD-40). |
| R-35.8 | Barang ber-batch wajib memilih batch; sistem menyarankan FEFO, batch kedaluwarsa diperingatkan atau diblokir sesuai CFG-ST06 (OPS-VAL-030). |
| R-35.9 | Sales Invoice barang STOCK wajib melalui DN bila CFG-SL02 = Ya (OPS-VAL-025), **juga bila pelanggan sudah membayar**; jasa/NON_STOCK dapat ditagih langsung dari SO. **Urutan bayar dan barang (diputuskan 17 Des 2026, DOC-25 K22, OQ-FIN-35 ditutup; menggantikan aturan 11 Des 2026):** barang boleh dikirim sebelum atau sesudah pembayaran. Uang yang diterima sebelum barang dikirim, sebagian maupun penuh, dicatat sebagai uang muka (2123; FD-33 R-33.3) dan dialokasikan saat SI terbit. Pendapatan diakui saat barang dikirim lewat DN lalu SI. Untuk PT berstatus PKP, PPN mengikuti saat uang diterima. Pembayaran setelah SI terbit melunasi piutang langsung (D bank / K 1120). |
| R-35.10 | Retur wajib merujuk dokumen asal; qty retur ≤ qty asal − retur sebelumnya; nilai memakai rate dokumen asal (BR-OPS-023, OPS-VAL-034). DN asal berstatus Return Issued. |
| R-35.11 | SO dapat di-Close (sisa qty dihentikan, alasan wajib) kapan saja; Cancel hanya bila tidak ada DN/SI aktif (OPS-VAL-026). DN Submitted tidak dapat diubah (OPS-VAL-027); koreksi lewat Cancel + Amend dalam periode terbuka atau lewat retur. |
| R-35.12 | Penjualan antar-PT dengan margin (FR-SL-015) di luar baseline (P2); pengiriman barang ke PT lain dalam grup memakai FD-38 senilai harga pokok. |

**Validasi:** OPS-VAL-014–018, 021, 022, 025–028, 030, 034, 037; ACC-VAL-013, ACC-VAL-033.

**Kriteria penerimaan (contoh):** Given sisa SO 40 BTL, when DN 45 BTL di-submit dengan CFG-SL06 = 0%, then ditolak OPS-VAL-018. Given rate Rp 4.200 < Rp 5.000, when `SALES_USER` men-submit SO, then status Menunggu Persetujuan; when `SALES_MANAGER` lain menyetujui, then SO Submitted.

### FD-36 Pembelian (SCR-49, SCR-50, SCR-51)

**Referensi:** FR-PU-001–FR-PU-011, FR-PU-013–FR-PU-015 (DOC-18 §6.3), DOC-18 §5.3, §5.5, BR-OPS-008, BR-OPS-009, BR-OPS-014–BR-OPS-017, BR-OPS-025, OPS-SOD-01–03, OPS-SOD-08, D-OPS-06, FD-33. Acuan perilaku: ERPNext Material Request → Supplier Quotation → Purchase Order → Purchase Receipt → Purchase Invoice.

**Tujuan:** mengendalikan pengadaan per PT dan project dari permintaan sampai faktur dengan pemisahan tugas pengaju, penyetuju, penerima, dan pemeriksa faktur, serta membentuk persediaan dan utang yang benar lewat akun penampung 2150/2155.

**Layar dan aktor:**

| Layar | Aktor | Permission |
|---|---|---|
| SCR-49 Material Request | Pemohon (supervisor/staf); `PROJECT_MANAGER` menyetujui; pengajuan HO oleh SPV lalu Manager departemen (R-36.2, 17 Des 2026) | `material_request.create`, `material_request.approve` |
| SCR-50 Purchase Order (termasuk Supplier Quotation, P0 sejak 15 Des 2026) | `PURCHASE_USER` (buat, submit); `PURCHASE_SUPERVISOR` dan `PURCHASE_MANAGER` (setujui bertingkat; Dirut tidak lagi, 15 Des 2026) | `supplier_quotation.manage`, `purchase_order.create`, `purchase_order.approve` |
| SCR-51 Purchase Receipt (termasuk retur pembelian) | `STOCK_USER`, `STOCK_MANAGER`, `QC`, `LOGISTICS_ADMIN`, atau staf procurement (`PURCHASE_USER`, `PURCHASE_SUPERVISOR`) (DOC-18 §3.3–§3.4, DOC-26 M-08). Pembuat PO boleh menerima barangnya bila CFG-PU09 = Ya; foto ber-watermark tetap wajib | `purchase_receipt.submit` |
| SCR-38 Purchase Invoice (FD-33) | `PURCHASE_USER` atau `ACCOUNTANT` input; `ACCOUNTANT` lain verifikasi | `purchase_invoice.create`, `purchase_invoice.verify` |

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pemohon membuat Material Request (jenis Pembelian atau Transfer) dengan header PT, project, gudang tujuan, tanggal dibutuhkan, alasan, dan lampiran. Nomor dari seri PT diambil saat disimpan (`ON_SAVE`, QD-OPS-11). |
| 2 | Semua MR masuk Menunggu Persetujuan tanpa ambang nilai (diubah 15 Des 2026, R-36.2); PM pemegang `material_request.approve` selain pemohon menyetujui → status Pending (siap dipesan). |
| 3 | Purchasing meminta Supplier Quotation ke beberapa pemasok; tabel pembanding menampilkan harga dan lead time per item; pemenang dikonversi ke PO. |
| 4 | Purchase Order dibuat dari MR, SQ, atau manual dengan Payment Terms material CBD/COD/TOP tanpa DP (CFG-PU12), gudang, dan tanggal terima; satu PO per vendor; harga dari Buying Price List/Item Supplier. PO di-submit lalu disetujui SPV; tingkat Kepala Procurement bila nilai ≥ CFG-PU10 (diubah 15 Des 2026). |
| 5 | Purchase Receipt dibuat dari PO secara bertahap dengan foto bukti; stok dan jurnal penerimaan dibentuk saat submit. |
| 6 | Purchase Invoice (Accounting) dibuat dari PR/PO dengan foto faktur, diinput lalu diverifikasi pemeriksa ≠ penginput dengan pencocokan tiga arah PO–PR–PI; jurnal dibentuk setelah verifikasi (FD-33). Pembayaran lewat Payment Entry (FD-33). |
| 7 | Retur: PR retur merujuk PR asal (stok keluar pada rate penerimaan asal); PI retur (debit note) merujuk PI asal. |
| 8 | Status turunan PO: To Receive and Bill → To Receive / To Bill → Completed; Close menghentikan sisa qty dengan alasan. |

**Jurnal GL** (DOC-18 §8; dibentuk lewat FD-41):

| Dokumen | Jurnal |
|---|---|
| MR, SQ, PO | Tidak ada |
| PR barang STOCK | D 1150 · K 2150 Barang diterima belum ditagih |
| PR FIXED_ASSET ≥ CFG-ST04 per unit | D 1210 Aset tetap · K 2155 Aset diterima belum ditagih (bukan 2150) |
| PR NON_STOCK / aset < CFG-ST04 (CFG-PU08 = Ya) | D beban (5210/5110) · K 2150; bila CFG-PU08 = Tidak tidak ada jurnal di PR |
| PI atas PR | D 2150 atau 2155 · D 1140 PPN masukan · K 2110; selisih harga dalam toleransi: D/K 1150 bila barang masih ada, sisanya 5120 (aset: 1210) |
| PI non-stok tanpa PR | D 5210/5110 · D 1140 · K 2110 |
| PR retur | D 2150 · K 1150 pada rate PR asal |
| PI retur | D 2110 · K 2150 · K 1140 |

**Contoh:** PO PT C1a project C1 100 PCS @ Rp 50.000. PR pertama 60 PCS ke `C1A-UTAMA` dengan foto → D 1150 / K 2150 Rp 3.000.000; status PO To Receive and Bill (60%). PI 60 PCS @ Rp 50.000 diverifikasi → D 2150 Rp 3.000.000, D 1140, K 2110.

| ID | Aturan |
|---|---|
| R-36.1 | Header MR/PO/PR wajib PT dan project yang ditugaskan ke PT (OPS-VAL-015); gudang milik PT dan mengizinkan project (OPS-VAL-007, OPS-VAL-028). Dokumen turunan mewarisi PT dan project dokumen asal (BR-OPS-001, BR-OPS-002). |
| R-36.2 | Purchase Request (MR) material atau SPK wajib disetujui PM (`material_request.approve`) selain pemohon, tanpa ambang nilai (OPS-SOD-01, ACC-VAL-013; diubah 15 Des 2026, DOC-26). Purchase Request departemen HO yang tidak punya PM: SPV lalu Manager departemen (17 Des 2026, DOC-25 K7). |
| R-36.3 | Pembelian > CFG-PU02 wajib PO, kecuali barang yang sudah dibayar staf (R-37.8); PO > CFG-PU02 wajib MR disetujui bila CFG-PU01 = Ya (BR-OPS-016, OPS-VAL-024). |
| R-36.4 | PO dibuat Staf Purchasing (administratif) lalu disetujui bertingkat oleh pemegang `purchase_order.approve` selain pembuat (**diubah 15 Des 2026**, DOC-26): tingkat 1 **SPV Procurement**; tingkat 2 **Kepala Procurement** bila nilai ≥ `CFG-PU10` (Rp 5.000.000), sedangkan PO di bawahnya selesai di SPV. Tidak ada tingkat Dirut untuk PO; `CFG-PU07` kini ambang SPK (DOC-18 §5.3A, FR-PU-024). Satu user tidak menyetujui dua tingkat pada PO yang sama (OPS-SOD-02). |
| R-36.5 | Pemasok `on_hold` tidak dapat menerima PO dan/atau pembayaran sesuai `hold_type` (BR-OPS-025, OPS-VAL-035). |
| R-36.6 | Qty PR ≤ sisa PO + toleransi CFG-PU04 (default 0%; OPS-VAL-019). Foto bukti penerimaan wajib (OPS-VAL-036). Barang ber-batch wajib nomor batch (OPS-VAL-030). |
| R-36.7 | Arah jurnal PR mengikuti `item_kind` (BR-OPS-014): STOCK → 1150/2150; FIXED_ASSET ≥ CFG-ST04 (default Rp 500.000) → 1210/2155; FIXED_ASSET < CFG-ST04 dan NON_STOCK → beban Item Default dengan K 2150 bila CFG-PU08 = Ya. PR aset membentuk daftar aset untuk modul aset P2. Faktur untuk PO yang sudah diterima mengikuti jurnal penerimaannya (R-34.19). |
| R-36.8 | Pembuat PO boleh men-submit PR untuk PO yang sama selama CFG-PU09 = Ya (default); bila CFG-PU09 = Tidak, OPS-SOD-08 aktif (ACC-VAL-013). |
| R-36.9 | PI barang STOCK wajib merujuk PR bila CFG-PU03 = Ya (OPS-VAL-025). Pencocokan tiga arah: qty PI ≤ qty diterima belum ditagih dan rate PI dalam toleransi CFG-PU06 (default 0%) terhadap PO/PR (BR-OPS-009, OPS-VAL-020). **Urutan bayar dan barang (DOC-26 M-06, 15 Des 2026):** hanya termin **CBD** yang dibayar sebelum vendor mengirim. Untuk CBD, PI terbit dari PO sebelum PR (pengecualian CFG-PU03; qty PI ≤ sisa PO belum ditagih), posting D 2150 (aset 2155) / D 1140 / K 2110, PE melunasi utang langsung (D 2110 / K bank), dan PR yang menyusul menutup 2150 (D persediaan / K 2150). Termin COD dan TOP wajib PR lebih dulu. PO material tidak memakai DP sejak 15 Des 2026 (CFG-PU12, OPS-VAL-041). Foto faktur wajib (OPS-VAL-036). |
| R-36.10 | PI berstatus Menunggu Verifikasi sampai pemegang `purchase_invoice.verify` selain penginput memverifikasi (OPS-SOD-03, ACC-VAL-013); jurnal dibentuk saat verifikasi/submit. Akun COA terisi otomatis dari default bertingkat (`FR-MD-003` / `SCR-58`); bila muncul biaya/COA dadakan (mis. *fee bea cukai*) yang belum ada di COA Tunggal Grup, PI ditahan di status `Draft` sampai `CONTROLLER` menyetujui dan `FIN_ADMIN` menambahkannya ke Template COA Grup (`FD-04 R-04.6`). PI jasa/NON_STOCK dibuat dari PO tanpa PR bila CFG-PU08 = Tidak, atau dari PR bila CFG-PU08 = Ya. |
| R-36.11 | Saldo 2150/2155 per PR menjadi nol setelah ditagih penuh (D-OPS-06, R-33.8); laporan "diterima belum ditagih" per PO tersedia di FD-40. Uang muka kontraktor (SPK) dicatat ke 1161 (kode usulan) dan dipotong di PI termin lewat baris potongan (R-36.15). |
| R-36.12 | Retur wajib merujuk dokumen asal dengan qty ≤ qty asal − retur sebelumnya dan rate dokumen asal (BR-OPS-023, OPS-VAL-034); stok keluar tunduk pada OPS-VAL-017. |
| R-36.13 | Close PO/MR wajib alasan dan memperbarui status turunan; Cancel hanya bila tidak ada dokumen turunan aktif (OPS-VAL-026). |
| R-36.14 | **Kategori pekerjaan** (DOC-25 K47): di project properti setiap baris MR dan PO wajib berkategori (OPS-VAL-054). Kategori baris pertama menjadi isian awal baris berikutnya, dan PO mengikuti MR. Setelah tab Sisa ada (P1) dan RAB project disetujui, baris menampilkan sisa RAB kategori yang dipilih. Melebihi sisa: peringatan dan alasan wajib, tidak memblokir (FR-PU-030). Alasannya dipilih dari lima pilihan di R-48.9. RAB diisi di SCR-74 (FD-48). |
| R-36.15 | **Tagihan termin kontraktor** (DOC-25 K84, DR-OPS-008) memuat nilai pekerjaan penuh, lalu baris potongan bernilai minus untuk uang muka (1161) dan retensi (2165). Baris minus dengan akun lain ditolak, kecuali di dokumen retur. **Contoh:** pekerjaan Rp 40.000.000, potongan uang muka Rp 4.000.000 dan retensi Rp 2.000.000 → D 1463 Rp 40.000.000 / K 1161 Rp 4.000.000, K 2165 Rp 2.000.000, K 2110 Rp 34.000.000. Persentasenya mengikuti kontrak (TA-06, masih ditahan). Cara mencatatnya diputuskan tim proyek 31 Des 2026 (DOC-25 K84, K98), terbuka untuk koreksi Accounting. |
| R-36.16 | **Nomor faktur pemasok yang mirip ditolak** (OPS-VAL-079, DOC-25 K84). Dalam satu PT dan pemasok, huruf besar, spasi, dan jenis tanda baca diabaikan, jadi `INV-01` sama dengan `inv 01`. Angka tidak digabung, jadi `1/12` dan `11/2` berbeda. Bila bedanya hanya ada atau tidaknya tanda baca (`INV01` dan `INV-01`), sistem memperingatkan (**Usulan**). |

**Validasi:** OPS-VAL-015, 017, 019, 020, 023–028, 030, 034–037; ACC-VAL-013.

**Kriteria penerimaan (contoh):** Given MR Rp 2.000.000 diajukan Manajer X yang juga memegang `material_request.approve`, when X menyetujui, then ditolak ACC-VAL-013. Given PR 60 PCS @ Rp 50.000 dan CFG-PU06 = 0%, when PI 60 PCS @ Rp 52.000 diverifikasi, then ditolak OPS-VAL-020.

### FD-37 Belanja langsung (SCR-52)

**Referensi:** FR-PU-012 (DOC-18 §6.3), DOC-18 §5.4, BR-OPS-016, BR-OPS-017, OPS-SOD-04, BR-OPS-012, FD-33. Setara belanja langsung sistem GFC.

**Tujuan:** mencatat pembelian kecil yang dibayar tunai oleh staf (kas kecil atau uang pribadi) tanpa MR/PO, dengan bukti nota dan persetujuan sesuai jenis (barang: Kepala Procurement; jenis biaya: SPV lalu DBO, DOC-24 WFT-05), sekaligus menambah stok dan membentuk utang penggantian bila memakai uang pribadi.

**Layar dan aktor:** SCR-52 Belanja Langsung adalah Purchase Invoice jenis Belanja Langsung dengan update stok. Pembelanja (staf mana pun yang memegang `direct_purchase.create`) mengajukan; Kepala Procurement (`PURCHASE_MANAGER`) memegang `direct_purchase.approve` sebagai pihak yang "mengetahui" (diubah 15 Des 2026). **Jenis biaya** dipilih per baris (FD-44) bila yang dicatat bukan barang. Penggantian uang pribadi atau isi ulang kas kecil lewat Voucher Pengeluaran (verifikasi Accounting, otorisasi `APPROVER`), lalu dibayar `FINANCE_OFFICER` lewat Payment Entry (SCR-39).

**Field utama:** PT, project, gudang (untuk barang STOCK), pemasok/toko (boleh pemasok umum), tanggal nota, baris barang/jasa (qty, rate, PPN bila ada, R-33.11), **sumber dana** (Kas kecil / Transfer / Uang pribadi; DOC-25 B6), karyawan pembelanja (untuk uang pribadi), lampiran foto nota. Untuk jenis biaya: jenis biaya, nomor kontrak (satu per tagihan), periode awal dan akhir. Untuk kontraktor juga tampil nilai SPK, yang sudah ditagih, dan sisanya. Tombol setelah disetujui: **Buat Voucher Pengeluaran** (selain kas kecil) dan **Bagi ke unit** (R-37.10).

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pembelanja membuat draft Belanja Langsung, memilih sumber dana, dan melampirkan foto nota. |
| 2 | Saat diajukan, sistem memeriksa kelengkapan lampiran; barang/material di atas CFG-PU02 diperingatkan dan wajib diberi alasan bila sudah dibayar (OPS-VAL-080), atau ditolak bila sumber dananya transfer (OPS-VAL-023); jenis biaya tanpa batas, peringatan bila melebihi estimasi CFG-PU13 (OPS-VAL-045); jenis biaya berbasis kontrak wajib nomor kontrak dan periode (OPS-VAL-046). |
| 3 | Penyetuju menurut jenisnya, selalu bukan pembelanja, menyetujui atau mengembalikan dengan alasan: **barang/material** → Kepala Procurement (`direct_purchase.approve`), yang melihat tanda "di atas batas PO" beserta selisih dan alasannya; **jenis biaya** → SPV pengaju, lalu DBO sesuai BU/project; untuk pengajuan HO, SPV lalu Manager departemen (DOC-25 K4, K7, DOC-24 WFT-05). |
| 4 | Saat disetujui, buku stok dan voucher GL dibentuk dalam satu transaksi (FD-41); dokumen berstatus Paid (kas kecil) atau Unpaid terhadap karyawan (uang pribadi). |
| 5 | Untuk uang pribadi dan transfer, Finance membuat Voucher Pengeluaran (FD-43). Setelah diotorisasi, Finance membuat Payment Entry dari voucher itu. |

**Jurnal GL** (DOC-18 §8):

| Kejadian | Jurnal |
|---|---|
| Disetujui, sumber kas kecil | D 1150 (stok) atau beban (non-stok) · D 1140 bila PPN-nya dapat dikreditkan (R-33.11) · K 1111 Kas kecil |
| Disetujui, sumber uang pribadi | D 1150 atau beban · D 1140 bila PPN-nya dapat dikreditkan (R-33.11) · K 2160 Utang penggantian karyawan |
| Disetujui, sumber transfer (jenis biaya) | D akun jenis biaya · D 1140 bila PPN-nya dapat dikreditkan (R-33.11) · K 2110 Utang usaha (**Perlu konfirmasi** Accounting) |
| Payment Entry dari voucher yang sudah diotorisasi | D 2160 (uang pribadi) atau D 2110 (transfer) · K 1112.nn Bank PT |

**Contoh:** staf PT A1 membeli sabun Rp 300.000 dengan uang pribadi untuk "Project A1 (GYM)" → setelah diketahui Kepala Procurement, stok `A1-UTAMA` bertambah, D 1150 / K 2160 Rp 300.000; Payment Entry penggantian D 2160 / K 1112.nn. Pompa Rp 600.000 dengan uang pribadi: muncul peringatan, staf mengisi alasan "rusak di hari libur", lalu Kepala Procurement memutuskan. Bila sumber dananya transfer, ditolak OPS-VAL-023.

| ID | Aturan |
|---|---|
| R-37.1 | Belanja Langsung **barang/material** di atas CFG-PU02 wajib lewat PO, kecuali yang sudah dibayar (R-37.8, BR-OPS-016). Yang tepat sama dengan batas belum dianggap melewati. Pengeluaran jenis biaya (reimburse, petty cash, recurring/kontrak) tidak dibatasi nominal; CFG-PU13 hanya estimasi (16 Des 2026, DOC-25 §5 B6, FR-PU-031). |
| R-37.2 | Foto nota wajib sebelum diajukan (BR-OPS-017, OPS-VAL-036). |
| R-37.3 | Penyetuju wajib memegang `direct_purchase.approve` dan bukan pembelanja (OPS-SOD-04, ACC-VAL-013). Penolakan wajib alasan (ACC-VAL-022). |
| R-37.4 | Jurnal dan buku stok dibentuk saat disetujui, bukan saat draft diajukan; voucher diposting otomatis tanpa approval FD-09 (BR-OPS-012). Draft yang ditolak tidak membentuk SLE maupun voucher. |
| R-37.5 | Sumber dana kas kecil mengkredit 1111 Kas kecil milik PT dokumen; sumber dana uang pribadi mengkredit 2160 Utang penggantian karyawan dengan karyawan sebagai rincian penagih. Sumber dana transfer: bank 1112.nn hanya dikredit oleh Payment Entry setelah Voucher Pengeluaran diotorisasi; saat disetujui yang dikredit 2110 Utang usaha (DOC-25 K96, **Perlu konfirmasi** Accounting). |
| R-37.6 | Utang 2160 dan 2110 dari Belanja Langsung hanya dilunasi lewat Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi (OPS-VAL-050). Payment Entry itu tidak disetujui ulang (DOC-25 K6) dan mengikuti aturan rekening FD-33 (R-33.5). Alokasi tidak boleh melebihi outstanding (OPS-VAL-038). |
| R-37.7 | Header, gudang, dan barang tunduk pada aturan umum: OPS-VAL-014, 015, 028; barang STOCK menambah saldo kunci item + gudang + project. |
| R-37.8 | **Barang di atas batas yang sudah dibayar** (DOC-25 K85). Bila sumber dananya kas kecil atau uang pribadi, sistem menampilkan batas, nilai, dan selisihnya, lalu alasan wajib diisi (OPS-VAL-080). Dokumen tetap dapat diajukan dan penyetujunya tidak berubah. Sumber dana transfer berarti vendor belum dibayar, jadi tetap wajib PO (OPS-VAL-023; **Usulan**). Alasan untuk jenis biaya di atas CFG-PU13 memakai kolom yang sama (DR-OPS-064). |
| R-37.9 | **Laporan bulanan** (RPT-OPS-26, SCR-55) menampilkan belanja di atas batas per pembelanja dan per toko, dengan alasan dan penyetujunya. Beberapa nota orang yang sama, di toko dan tanggal yang sama, ikut ditandai bila jumlahnya melewati batas (**Usulan**). Penandaan ini tidak menahan dokumen. |
| R-37.10 | **Bagi ke unit** (DOC-25 K45, K94, K96). Baris biaya 1462–1464 di project properti punya tombol **Bagi ke unit** (`purchase_invoice.allocate_unit`, default `LOGISTICS_ADMIN`), apa pun sumber dananya, termasuk kas kecil. Yang dibagi nilai biaya baris itu ke unit atau Kawasan milik PT dan project penanggungnya. Boleh dilakukan setelah disetujui dan tidak membentuk jurnal. Yang belum dibagi hanya diperingatkan sebelum tutup buku. Tagihan jasa dari PO memakai tombol yang sama di SCR-38 (**Usulan**). |

**Validasi:** OPS-VAL-014, 015, 023, 028, 036–038, 045, 046, 070, 080, 088; ACC-VAL-013, ACC-VAL-022.

**Kriteria penerimaan (contoh):** Given staf X membuat Belanja Langsung Rp 300.000 dan juga memegang `direct_purchase.approve`, when X menyetujui, then ditolak ACC-VAL-013. Given Belanja Langsung sumber kas kecil disetujui, then voucher D 1150 / K 1111 POSTED tanpa melalui Approval Inbox (SCR-13).

### FD-38 Mutasi stok (SCR-53)

**Referensi:** FR-ST-001–FR-ST-008, FR-ST-011, FR-ST-014, FR-ST-016 (DOC-18 §6.4), DOC-18 §5.6, BR-OPS-004, BR-OPS-007, BR-OPS-018, BR-OPS-019, BR-OPS-021, D-OPS-09, D-ORG-18, FD-30. Acuan perilaku: ERPNext *Stock Entry* (Material Receipt, Material Issue, Material Transfer) dan *inter-company* Delivery Note ↔ Purchase Receipt.

**Tujuan:** mencatat mutasi stok di luar jual-beli (penerimaan lain, pemakaian, transfer antar-gudang, transfer antar-project, dan transfer antar-PT) sehingga buku stok per kunci item + gudang + project dan GL 1150 per project selalu sama.

**Layar dan aktor:** SCR-53 Stock Entry. `STOCK_USER` membuat dan men-submit (`stock_entry.create`, `stock_entry.submit`); transfer antar-PT butuh `stock_transfer.intercompany` (default `STOCK_MANAGER`); tanggal mundur melebihi CFG-ST07 butuh `stock.backdate`.

**Field utama:** Stock Entry Type (menentukan arah dan akun lawan), PT, tanggal posting, project asal dan project tujuan, gudang asal dan gudang tujuan, PT tujuan dan project tujuan (khusus antar-PT), alasan (STOCK_ADJUSTMENT_REASON bila jenis mewajibkan), baris item (qty, UOM, batch/serial; rate terisi otomatis dari valuasi kecuali penerimaan lain).

**Jenis mutasi dan jurnal** (DOC-18 §8):

| Jenis | Perilaku stok | Jurnal |
|---|---|---|
| Penerimaan lain (Material Receipt) | Stok masuk pada rate yang diinput | D 1150 · K akun lawan Stock Entry Type (default 5230 dengan alasan) |
| Pemakaian (Material Issue) | Stok keluar pada rate rata-rata bergerak | D beban Item Default/Stock Entry Type (5210 operasional / 5110 proyek; 1461 pembangunan unit yang dijual, **Usulan** K45) · K 1150 |
| Transfer antar-gudang, project sama | Kunci gudang asal berkurang, gudang tujuan bertambah | Tidak ada, kecuali akun persediaan gudang berbeda: D 1150 (tujuan) · K 1150 (asal) |
| Transfer antar-project (boleh dalam gudang yang sama) | Kunci project asal berkurang, project tujuan bertambah | Project asal D 1190 · K 1150; project tujuan D 1150 · K 1190 |
| Transfer antar-PT (P1, pintasan) | Membentuk pasangan DN di PT asal dan PR di PT tujuan | PT asal D 1130 (PT lawan) · K 1150; PT tujuan D 1150 · K 2140 (PT lawan), lewat FD-30 |

**Contoh transfer project:** 20 BTL `MNM-0001` @ Rp 3.200 dari project C1 ke project C2 di gudang `C1A-UTAMA` PT C1a → saldo kunci (MNM-0001, C1A-UTAMA, C1) −20 dan (MNM-0001, C1A-UTAMA, C2) +20; voucher project C1 D 1190 / K 1150 Rp 64.000, project C2 D 1150 / K 1190 Rp 64.000.

**Contoh transfer antar-PT:** 10 PCS @ Rp 50.000 dari `C1A-UTAMA` (PT C1a, project C1) ke `C1B-UTAMA` (PT C1b, project C1) → DN di PT C1a: D 1130 (PT lawan C1b) / K 1150 Rp 500.000; PR di PT C1b: D 1150 / K 2140 (PT lawan C1a) Rp 500.000; kedua dokumen dan voucher bertaut.

| ID | Aturan |
|---|---|
| R-38.1 | Stock Entry hanya untuk mutasi di dalam satu PT. Gudang asal dan tujuan harus milik PT dokumen; gudang asal ≠ tujuan kecuali transfer antar-project (OPS-VAL-029, OPS-VAL-007). Gudang harus node daun, aktif, dan mengizinkan project terkait (OPS-VAL-028). |
| R-38.2 | Penerimaan lain dan pemakaian wajib alasan bila Stock Entry Type mewajibkan (`require_reason`); akun lawan diambil dari Stock Entry Type, alasan, atau Item Default (OPS-VAL-033 bila tidak ditemukan). |
| R-38.3 | Transfer antar-gudang dalam project yang sama hanya membentuk dua SLE; voucher dibentuk hanya bila akun persediaan gudang asal dan tujuan berbeda (FR-ST-005). |
| R-38.4 | Transfer antar-project dalam satu PT (termasuk dalam gudang yang sama) memakai 1190 Rekening antar-project agar voucher seimbang per project (BR-OPS-018, BR-017, ACC-VAL-034). Project tujuan harus ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Saldo 1190 nol di tingkat PT. |
| R-38.5 | Transfer antar-PT memakai Stock Entry Type "Transfer antar-PT" sebagai **pintasan UI**: saat submit sistem membentuk pasangan Delivery Note di PT asal dan Purchase Receipt di PT tujuan dalam satu transaksi, senilai harga pokok (rate valuasi PT asal), tanpa dokumen Stock Entry lintas PT (D-OPS-09). Stock Entry biasa yang memilih gudang atau PT lain ditolak (OPS-VAL-029). |
| R-38.6 | Pada transfer antar-PT, gudang tujuan harus milik PT tujuan dan project tujuan ditugaskan ke PT tujuan (OPS-VAL-029). Pasangan voucher 1130/2140 diposting otomatis tanpa approval PT tujuan, tetap tampil di buku PT tujuan, dan dibatalkan berpasangan (D-ORG-18, R-30.2, R-30.3). Kegagalan salah satu sisi membatalkan seluruh transaksi. |
| R-38.7 | Stok negatif ditolak bila CFG-ST02 = Tidak (default), baik pada tanggal posting maupun pada tanggal sesudahnya akibat transaksi mundur (BR-OPS-007, OPS-VAL-017). |
| R-38.8 | Tanggal posting di masa depan ditolak; mundur lebih dari CFG-ST07 hari (default 7) butuh `stock.backdate` (BR-OPS-021, OPS-VAL-031). Transaksi mundur memicu repost (FD-40). |
| R-38.9 | Gudang yang sedang dibekukan karena opname menolak Stock Entry (CFG-ST05, OPS-VAL-032). |
| R-38.10 | Gudang barang pinjaman (mis. `A1-PINJAMAN`) diperlakukan sebagai gudang biasa; kerusakan atau kehilangan dicatat sebagai Stock Entry Pemakaian dengan alasan (FR-ST-014). Transfer dua langkah lewat gudang transit di luar baseline (FR-ST-008, P2). |
| R-38.11 | Cancel membuat SLE pembalik dan reversal voucher (termasuk pasangan antar-PT) hanya dalam periode terbuka (BR-OPS-013, OPS-VAL-026). |
| R-38.12 | Baris Pemakaian di project properti punya tombol **Bagi ke unit** (`stock_entry.allocate_unit`, default `LOGISTICS_ADMIN`). Layar menampilkan qty baris, qty yang belum dibagi, dan pilihan unit atau Kawasan. Isian awal diambil dari rencana unit di Purchase Receipt bila ada. Pembagian boleh dilakukan setelah Submitted dan tidak mengubah stok maupun voucher (FR-ST-016, OPS-VAL-048). |
| R-38.13 | Mengubah pembagian wajib alasan; pembagian lama tetap terlihat di riwayat. Daftar "belum dibagi" tersedia per project dan dipakai CL-13. |
| R-38.14 | **Terima lalu langsung pakai:** pengguna yang memegang hak penerimaan dan pemakaian dapat membuat Purchase Receipt dan Stock Entry Pemakaian dalam satu langkah. Keduanya tetap dokumen terpisah. |
| R-38.15 | **Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Accounting (DOC-25 K45, K98):** Stock Entry Type memisahkan *Pemakaian proyek properti* (akun lawan 1461) dan *Pemakaian operasional* (5210). Di project properti jenis pertama terisi otomatis; menggantinya memunculkan peringatan. Akun Stock Entry Type didahulukan daripada Item Default (R-38.2), sehingga barang yang sama dapat masuk persediaan atau beban menurut pemakaiannya. |

**Validasi:** OPS-VAL-007, 015–017, 028–033, 037; ACC-VAL-033, ACC-VAL-034.

**Kriteria penerimaan (contoh):** Given saldo 10 pada 5 Des dan DN 8 pada 6 Des, when Stock Entry pemakaian 5 bertanggal 4 Des di-submit, then ditolak OPS-VAL-017 karena saldo 6 Des menjadi −3. Given Stock Entry Material Transfer PT C1a memilih gudang tujuan `C1B-UTAMA`, then ditolak OPS-VAL-029 dengan saran memakai jenis "Transfer antar-PT".

### FD-39 Opname dan saldo awal stok (SCR-54)

**Referensi:** FR-ST-009, FR-ST-010 (DOC-18 §6.4), FR-MD-006, DOC-18 §5.6, BR-OPS-020, BR-OPS-028, OPS-SOD-05, FD-13 (R-13.3), DOC-19 §9 urutan 8. Acuan perilaku: ERPNext *Stock Reconciliation* (Opname dan Opening Stock).

**Tujuan:** menyamakan buku stok dengan hitung fisik secara terkendali, dan memasukkan saldo awal persediaan saat cut-over tanpa menggandakan saldo GL 1150.

**Layar dan aktor:** SCR-54 Stock Reconciliation dengan dua jenis: **Opname** dan **Opening** (saldo awal). `STOCK_MANAGER` menjadwalkan opname; `STOCK_USER` menginput hitung (`stock_reconciliation.create`); `STOCK_MANAGER` memverifikasi hasil hitung tanpa posting (`stock_reconciliation.verify`); `ACCOUNTING_MANAGER` (Manager Accounting) menyetujui dan memposting (`stock_reconciliation.approve`) (16 Des 2026, DOC-25 TA-07b).

**Field utama:** jenis, PT, gudang, project, tanggal dan jam snapshot, opsi pembekuan dan hitung buta, baris item (qty sistem, qty hitung, selisih qty, rate, selisih nilai, batch, alasan). Jenis Opening: qty, nilai/rate, dan batch per baris. Aksi: Cetak/ekspor lembar hitung, Ajukan, Setujui, Tolak (alasan wajib).

**Alur opname:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Stock Manager membuat opname per gudang dan project dengan tanggal/jam. Bila pembekuan aktif (CFG-ST05), transaksi stok lain ke gudang tersebut ditolak sampai opname selesai atau dibatalkan. |
| 2 | Sistem menyimpan snapshot qty sistem pada jam opname; lembar hitung dapat dicetak atau diekspor. Pada hitung buta, qty sistem disembunyikan dari penghitung. |
| 3 | Penghitung memasukkan qty fisik; sistem menghitung selisih qty dan nilai (rate valuasi berjalan). Baris dengan selisih wajib diberi alasan. |
| 4 | Penyetuju selain penghitung menyetujui; saat disetujui SLE dan voucher dibentuk (FD-41) dan pembekuan gudang dibuka. |

**Alur saldo awal (cut-over):** Stock Reconciliation jenis Opening per gudang dan project diimpor atau diinput dari hasil opname cut-over, disetujui, lalu membentuk saldo kunci item + gudang + project dan voucher D 1150 / K 3900. Saldo 3900 dinolkan bersama saldo awal GL (FD-13) sehingga wajib nol setelah cut-over.

**Jurnal GL** (DOC-18 §8):

| Kejadian | Jurnal |
|---|---|
| Opname, qty hitung lebih | D 1150 · K 5230 (atau akun STOCK_ADJUSTMENT_REASON) |
| Opname, qty hitung kurang | D 5230 (atau akun alasan) · K 1150 |
| Opening disetujui | D 1150 · K 3900 Saldo awal sementara |

**Contoh:** opname `C1A-UTAMA` project C1: sistem 100 BTL, hitung 97 BTL @ Rp 3.200, alasan "Hilang" → D 5230 / K 1150 Rp 9.600. Opening `C1A-UTAMA` 120 baris total Rp 45.000.000 → STOCK_BALANCE dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000.

| ID | Aturan |
|---|---|
| R-39.1 | Verifikator (`stock_reconciliation.verify`) dan penyetuju (`stock_reconciliation.approve`) opname harus orang berbeda, dan keduanya bukan penghitung (OPS-SOD-05, ACC-VAL-013). Membuat jadwal opname tidak dihitung sebagai menghitung (**Usulan**, Perlu konfirmasi System Analyst). |
| R-39.2 | Baris dengan selisih qty wajib memilih alasan dari STOCK_ADJUSTMENT_REASON; qty hitung ≥ 0 (OPS-VAL-032). |
| R-39.3 | Selisih dibukukan ke 5230 Selisih dan penyesuaian persediaan, atau ke akun yang terkait alasan bila diatur (BR-OPS-020). Nilai selisih memakai rate valuasi kunci item + gudang + project pada jam snapshot. |
| R-39.4 | Selama gudang dibekukan (CFG-ST05), DN, PR, Stock Entry, dan dokumen stok lain ke gudang tersebut ditolak (OPS-VAL-032). Pembekuan dibuka otomatis saat opname disetujui atau dibatalkan. |
| R-39.5 | **Asumsi (perlu konfirmasi Stock Manager):** bila pembekuan tidak aktif, transaksi stok yang tercatat setelah jam snapshot tetapi sebelum persetujuan diperhitungkan sistem (selisih dihitung terhadap qty pada jam snapshot) agar selisih tidak ganda. |
| R-39.6 | Ambang nilai selisih yang butuh persetujuan tambahan (CFG-ST08) dikosongkan dulu dan diisi setelah opname pertama (K98); selama kosong, cukup satu penyetuju. Tingkat tambahan itu disetujui `CONTROLLER` (30 Des 2026, DOC-25 K77; tanpa Direksi, K98), yang memegang `stock_reconciliation.approve` hanya untuk itu. **Diputuskan 16 Des 2026:** penyetuju tingkat pertama = **Manager Accounting**; kepala gudang (`STOCK_MANAGER`) memverifikasi hitung tanpa posting; CFG-ST08 menjadi ambang eskalasi. Role = `ACCOUNTING_MANAGER`; kepala gudang memegang `stock_reconciliation.verify` (DOC-25 TA-07b, DOC-24 WFT-07). |
| R-39.7 | Saldo awal persediaan hanya lewat Stock Reconciliation jenis Opening dengan jurnal D 1150 / K 3900; impor saldo awal GL (FD-13) tidak boleh memuat akun 1150 (BR-OPS-028). Saldo 3900 wajib nol setelah cut-over dan diperiksa CL-05 pada tutup periode pertama (peringatan, tidak menahan; CFG-I05, masih rekomendasi). |
| R-39.8 | **Asumsi:** Opening hanya diizinkan untuk kunci item + gudang + project yang belum memiliki transaksi stok; koreksi setelah ada transaksi memakai opname biasa. |
| R-39.9 | Opname yang sudah disetujui tidak dapat diubah (OPS-VAL-027); koreksi lewat opname baru atau Cancel dalam periode terbuka (BR-OPS-013). |

**Validasi:** OPS-VAL-015, 016, 027, 028, 030–033, 037; ACC-VAL-013, ACC-VAL-022.

**Kriteria penerimaan (contoh):** Given penghitung X membuat opname, when X menyetujuinya, then ditolak ACC-VAL-013. Given gudang `A1-UTAMA` dibekukan, when DN ke gudang itu di-submit, then ditolak OPS-VAL-032.

### FD-40 Valuasi, repost, dan laporan inventory (SCR-55)

**Referensi:** FR-IN-001–FR-IN-012 (DOC-18 §6.5), FR-ST-002, FR-ST-012, FR-ST-015, DOC-18 §12 (RPT-OPS-01–18), BR-OPS-004, BR-OPS-005, BR-OPS-021, BR-OPS-022, D-OPS-04, DOC-20 SA-19 (STOCK_LEDGER_ENTRY, STOCK_BALANCE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST). Acuan perilaku: ERPNext *Moving Average*, *Repost Item Valuation*, *Stock Ledger*, *Stock Balance*.

**Tujuan:** menghitung nilai persediaan dan HPP secara konsisten per kunci item + gudang + project, menjaga nilai buku stok tetap sama dengan GL 1150 walau ada transaksi mundur tanggal, dan menyediakan laporan stok yang dapat ditelusuri ke dokumen dan voucher.

**Layar dan aktor:** SCR-55 Stock Reports & Valuation (Stock Ledger, Stock Balance, Nilai persediaan vs GL, dan laporan RPT-OPS lain) dengan `report.view` scope Company atau ORG_UNIT; daftar permintaan repost dan tombol repost manual dengan `stock.repost` (default `STOCK_MANAGER`); `CONTROLLER` meninjau rekonsiliasi persediaan vs GL.

**Valuasi:**

| Metode | Perhitungan | Kapan dipakai |
|---|---|---|
| Rata-rata bergerak (default, CFG-ST01) | Rate baru = (nilai lama + nilai masuk) / (qty lama + qty masuk); pengeluaran memakai rate berjalan kunci | Semua barang STOCK kecuali dipilih FIFO |
| FIFO (P1, per item) | Pengeluaran mengambil lapisan STOCK_VALUATION_LAYER tertua lebih dulu | Item yang memilih FIFO sebelum transaksi pertama |

Contoh rata-rata bergerak: saldo (MNM-0001, C1A-UTAMA, C1) 100 @ Rp 3.000; masuk 50 @ Rp 3.600 → rate Rp 3.200; DN 60 BTL bernilai Rp 192.000. Contoh FIFO: lapisan 100 @ 3.000 dan 50 @ 3.600, keluar 120 → HPP 100 × 3.000 + 20 × 3.600 = Rp 372.000.

**Alur repost (transaksi mundur tanggal):**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Dokumen stok bertanggal sebelum SLE terakhir kunci terkait di-submit (dengan `stock.backdate` bila melebihi CFG-ST07). Sistem menyimpan SLE baru dan membuat STOCK_REPOST_REQUEST berstatus Antre untuk kunci dan tanggal tersebut. |
| 2 | Job asinkron menghitung ulang rate dan nilai seluruh SLE kunci tersebut sejak tanggal transaksi. |
| 3 | Untuk setiap dokumen terdampak yang nilainya berubah, sistem membentuk **voucher penyesuaian baru** sebesar selisih (D/K 5120, beban, atau 5230 · K/D 1150) dengan rujukan dokumen asal; voucher lama tidak diubah. |
| 4 | Status permintaan menjadi Selesai; bila mengenai periode tertutup, repost dihentikan dengan status Gagal dan Controller diberi notifikasi. |

**Laporan (SCR-55):**

| Laporan | Isi | Prioritas |
|---|---|---|
| Stock Ledger (RPT-OPS-01) | Mutasi per item/gudang/project/batch dengan saldo berjalan; drill-down ke dokumen sumber dan voucher | P0 |
| Stock Balance (RPT-OPS-02) | Qty dan nilai per item × gudang × PT × project pada tanggal | P0 |
| Nilai persediaan vs GL (RPT-OPS-03) | Nilai SLE dibandingkan saldo GL 1150 per PT, akun, dan project; selisih ditandai merah | P0 |
| Diterima belum ditagih (RPT-OPS-08), Selisih opname (RPT-OPS-16), Pemakaian per project (RPT-OPS-17) | Sesuai DOC-18 §12 | P0 |
| Laba kotor (RPT-OPS-10), Umur stok (RPT-OPS-11), Batch kedaluwarsa (RPT-OPS-15), Persetujuan dan pengecualian (RPT-OPS-18) | Sesuai DOC-18 §12 | P1 |

| ID | Aturan |
|---|---|
| R-40.1 | Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004). Batch dan serial dilacak sebagai rincian di dalam kunci, bukan bagian kunci valuasi. |
| R-40.2 | Metode valuasi default rata-rata bergerak (CFG-ST01); FIFO dapat dipilih per item sebelum transaksi pertama dan setelah itu terkunci (D-OPS-04, OPS-VAL-003). |
| R-40.3 | Setiap mutasi menghasilkan STOCK_LEDGER_ENTRY append-only (qty, rate, nilai, saldo setelah transaksi, dokumen sumber) dan memperbarui STOCK_BALANCE secara atomik; pembatalan menambah baris pembalik, tidak menghapus baris asal (FR-ST-002). |
| R-40.4 | Akun persediaan ditentukan bertingkat: gudang → Item Group Default (PT) → default PT; akun HPP/beban: Item Default → Item Group Default → default PT (FR-IN-005, OPS-VAL-033). |
| R-40.5 | Qty mengikuti presisi UOM (`must_be_whole_number`, OPS-VAL-016); nilai disimpan decimal(24,6) dan dibulatkan lewat library pembulatan bersama; selisih pembulatan voucher ke 5240. |
| R-40.6 | Transaksi mundur tanggal memicu STOCK_REPOST_REQUEST asinkron. Repost tidak mengubah SLE nilai maupun voucher lama di GL; selisih dibukukan sebagai voucher penyesuaian baru (BR-OPS-022), bertanggal dokumen terdampak (**Asumsi**, perlu konfirmasi Controller). |
| R-40.7 | Repost yang mengenai periode tertutup dihentikan dan dilaporkan ke Controller; koreksi dilakukan lewat penyesuaian di periode berjalan. Pemegang `stock.repost` dapat menjalankan ulang permintaan yang gagal setelah penyebabnya diperbaiki. |
| R-40.8 | Selisih harga PI terhadap PR dalam toleransi CFG-PU06 menyesuaikan nilai persediaan sebanding barang yang masih ada; sisanya ke 5120 (FR-IN-007). |
| R-40.9 | Laporan Nilai persediaan vs GL per PT, akun, dan project harus bernilai selisih nol bila semua dokumen POSTED; selisih ≠ 0 menjadi item checklist tutup periode (FR-IN-008, FD-14). |
| R-40.10 | Semua laporan mengikuti scope pengguna (Company untuk transaksi, ORG_UNIT untuk baca; BR-019, BR-020), memakai node switcher §4.2, dan dapat diekspor (FD-16). Saldo Stock Balance harus sama dengan saldo akhir Stock Ledger untuk filter yang sama. |

**Validasi:** OPS-VAL-003, 016, 030, 031, 033; ACC-VAL-003 (repost ke periode tertutup).

**Kriteria penerimaan (contoh):** Given PR bertanggal 3 Des disisipkan setelah DN 5 Des, when repost selesai, then rate DN berubah, voucher penyesuaian D/K 5120 dan 1150 sebesar selisih diposting dengan rujukan DN, dan status repost Selesai. Given semua dokumen PT C1a POSTED per 31 Des, when Nilai persediaan vs GL dijalankan, then nilai SLE project C1 = saldo GL 1150 project C1.

### FD-41 Integrasi dokumen operasional ke GL — persediaan perpetual (tanpa layar baru; monitor SCR-21, SCR-22)

**Referensi:** FR-IN-004 (DOC-18 §6.5), DOC-18 §8 (matriks integrasi GL), BR-OPS-011–BR-OPS-013, BR-OPS-012, D-OPS-05, D-OPS-06, D-ORG-14, D-ORG-18, FD-11, FD-17, FD-18, FD-30, FD-33. Acuan perilaku: ERPNext *Perpetual Inventory*, Odoo *automated valuation*.

**Tujuan:** memastikan setiap dokumen operasional bernilai membentuk voucher GL yang benar, seimbang per project, dan idempotent dalam transaksi yang sama dengan buku stok, sehingga saldo persediaan, penampung 2150/2155, piutang, dan utang di GL selalu sama dengan modul operasional.

**Layar dan aktor:** tidak ada layar baru. Pratinjau jurnal tampil di tab "Jurnal" setiap dokumen (SCR-37–SCR-39, SCR-48, SCR-51–SCR-54) dan identik dengan hasil posting (koreksi K-06). Pesan integrasi dipantau di Integration Monitor (SCR-21) dan direkonsiliasi di SCR-22 oleh `CONTROLLER` (`integration.reconcile`, §3.3); posting berjalan sebagai proses sistem dengan pembuat voucher = pengguna yang men-submit/menyetujui dokumen. Parameter yang memengaruhi jurnal (CFG-PU08 dan CFG-ST04, serta CFG-SL07 setelah go-live) diatur di SCR-56 dan perubahannya disetujui `CONTROLLER` (R-34.18). CFG-ST03 adalah aturan tetap: persediaan selalu perpetual.

**Alur posting:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna men-submit (atau menyetujui, untuk Belanja Langsung dan Stock Reconciliation) dokumen bernilai GL. |
| 2 | Modul operasional menyusun payload FD-17: `source_system` = modul, `source_document_type/id` = dokumen, `idempotency_key` = `<document_type>:<document_id>:<EVENT>:<posting_version>` (mis. `DELIVERY_NOTE:<uuid>:SUBMIT:1`; R-41.1), `company_code` dan `dimensions.project` dari header dokumen, akun dari default bertingkat (FD-34 R-34.4). |
| 3 | Accounting memvalidasi seperti voucher manual (periode, akun, project, seimbang per project) dan memposting voucher tanpa approval FD-09. SLE, STOCK_BALANCE, dan voucher di-commit dalam satu transaksi DB. |
| 4 | Bila Accounting menolak, seluruh transaksi dibatalkan: dokumen tetap Draft, tidak ada SLE, dan kode ACC-VAL asal ditampilkan lewat OPS-VAL-037. |
| 5 | Cancel dokumen mengirim event CANCEL dan membentuk reversal penuh voucher asal (FD-11) bersama SLE pembalik. |

**Ringkasan dokumen → jurnal** (sumber lengkap DOC-18 §8; project = header dokumen kecuali disebut lain):

| Dokumen | Kapan | Jurnal | FD |
|---|---|---|---|
| Quotation, SO, MR, SQ, PO | — | Tidak ada jurnal | FD-35, FD-36 |
| Delivery Note | Submit | D 5120 · K 1150 | FD-35 |
| DN retur | Submit | D 1150 · K 5120 (rate DN asal, project DN asal) | FD-35 |
| Sales Invoice / SI retur | Submit | D 1120 · K 4130/4110 · K 2130 / kebalikannya | FD-33 |
| SI dengan update stok (CFG-SL07) | Submit | Pendapatan + HPP dalam satu voucher | FD-35 |
| Purchase Receipt STOCK | Submit | D 1150 · K 2150 | FD-36 |
| PR FIXED_ASSET ≥ CFG-ST04 | Submit | D 1210 · K 2155 | FD-36 |
| PR NON_STOCK / aset < ambang (CFG-PU08 = Ya) | Submit | D beban · K 2150 | FD-36 |
| PR retur | Submit | D 2150 · K 1150 (rate PR asal) | FD-36 |
| Purchase Invoice atas PR / tanpa PR / retur | Verifikasi-submit | D 2150 atau 2155 (atau beban) · D 1140 · K 2110; retur D 2110 · K 2150 · K 1140 | FD-33, FD-36 |
| PI Belanja Langsung | Disetujui | D 1150/beban · D 1140 · K 1111, K 2160, atau K 2110 (transfer) | FD-37 |
| Payment Entry terima / bayar / penggantian / uang muka | Submit + approval FD-09 | D 1112.nn · K 1120; D 2110 · K 1112.nn; D 2160 · K 1112.nn; uang muka pelanggan 2123 (dan 2130 bila PT PKP) / kontraktor 1161 | FD-33, FD-37 |
| Voucher Pengeluaran yang biayanya dibagi | Otorisasi terakhir | Ke PT lain: D 1130 · K biaya, dan D biaya · K 2140. Ke project lain: D 1190 · K biaya, dan D biaya · K 1190 | FD-43 |
| Stock Entry penerimaan lain / pemakaian | Submit | D 1150 · K akun lawan (default 5230); D beban · K 1150 | FD-38 |
| Transfer intra-PT beda project | Submit | Project asal D 1190 · K 1150; project tujuan D 1150 · K 1190 | FD-38 |
| Transfer antar-PT (pasangan DN ↔ PR) | Submit | PT asal D 1130 · K 1150; PT tujuan D 1150 · K 2140 | FD-38, FD-30 |
| Stock Reconciliation opname / Opening | Disetujui | ± 1150 lawan 5230 (atau akun alasan); D 1150 · K 3900 | FD-39 |
| Repost valuasi | Selesai repost | D/K 5120, beban, atau 5230 · K/D 1150 sebesar selisih | FD-40 |
| Selisih pembulatan | Posting dokumen mana pun | D/K 5240 | — |
| Pembatalan dokumen apa pun | Cancel | Reversal penuh voucher asal | FD-11 |

| ID | Aturan |
|---|---|
| R-41.1 | Setiap dokumen bernilai GL membentuk voucher lewat kontrak FD-17 (in-process dengan kontrak sama). `idempotency_key` berformat `<document_type>:<document_id>:<EVENT>:<posting_version>` (`document_id` = uuid, bukan nomor; disatukan 17 Des 2026 dengan DOC-20 DR-OPS-020); pengiriman ulang dengan key dan payload sama mengembalikan voucher yang sama dan tidak membentuk voucher ganda (R-17.1). |
| R-41.2 | Dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation, termasuk Belanja Langsung) memposting voucher otomatis tanpa approval voucher FD-09, karena persetujuan sudah terjadi di dokumen; Payment Entry tetap mengikuti aturan approval tipe voucher (BR-OPS-012). |
| R-41.3 | PT voucher = PT header dokumen; project setiap baris GL = project header, kecuali transfer antar-project (project asal dan tujuan) dan retur (project dokumen asal). Voucher wajib seimbang per project (BR-017, ACC-VAL-034); PT tampil sebagai dimensi laporan otomatis (D-ORG-17). |
| R-41.4 | Buku stok dan voucher dibentuk dalam satu transaksi DB; tidak ada SLE tanpa voucher atau voucher tanpa SLE untuk mutasi bernilai (BR-OPS-011). Penolakan Accounting membuat dokumen tetap Draft dengan kode ACC-VAL asal (OPS-VAL-037). |
| R-41.5 | Pembatalan tidak menghapus: Cancel membentuk SLE pembalik dan reversal penuh voucher asal tertaut dokumen asal, hanya bila periode terbuka dan tidak ada dokumen turunan aktif (BR-OPS-013, OPS-VAL-026). Bila periode asal tertutup, koreksi lewat retur atau penyesuaian di periode berjalan. |
| R-41.6 | Pasangan antar-PT (transfer barang D-OPS-09) membentuk dua voucher bertaut di PT asal dan PT tujuan, diposting otomatis tanpa approval PT tujuan, dan dibatalkan berpasangan (D-ORG-18, FD-30). |
| R-41.7 | Pratinjau jurnal di dokumen dihitung dengan logika yang sama dengan posting sehingga identik dengan voucher hasil posting (K-06). |
| R-41.8 | Selisih pembulatan saat membentuk voucher dibukukan ke 5240 (akun round-off Company) pada project header, lewat library pembulatan bersama. |
| R-41.9 | Voucher dari dokumen operasional bersifat read-only di SCR-12 dan menampilkan tautan ke dokumen sumber; koreksi hanya lewat dokumen sumber (cancel/retur/penyesuaian), bukan reversal voucher langsung (**Asumsi** turunan BR-OPS-013, perlu konfirmasi Finance). |
| R-41.10 | Rekonsiliasi SCR-22 membandingkan dokumen operasional Submitted dengan voucher POSTED per PT dan periode; laporan Nilai persediaan vs GL (FD-40) dan Diterima belum ditagih (RPT-OPS-08) menjadi item checklist tutup periode. |

**Validasi:** OPS-VAL-026, 033, 037; seluruh validasi voucher ACC-VAL (antara lain 003, 005, 033, 034, 039) diterapkan pada payload.

**Kriteria penerimaan (contoh):** Given periode Desember PT C1a ditutup, when DN bertanggal 5 Des di-submit, then ditolak dengan ACC-VAL-003 lewat OPS-VAL-037 dan tidak ada SLE tersimpan. Given DN `DN/2026/00012` sudah POSTED, when pesan SUBMIT dengan key `DELIVERY_NOTE:<uuid>:SUBMIT:1` dikirim ulang, then voucher yang sama dikembalikan tanpa voucher baru.

## Desain fungsional penjualan unit properti (FD-45–FD-47)

**Disetujui pengguna** 28 Des 2026 (DOC-25 K53). Kebutuhannya FR-PROP di [Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md), alurnya di [Property Modul 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md), dan tabelnya di DOC-20 §4.9. Nama kode permission, kode validasi, dan role `SALES_ADMIN` berstatus **Usulan**.

Aturan yang berlaku di ketiga FD:

- **Akun tidak dipilih pengguna.** Uang masuk sebelum PPJB ditandatangani ke 2121, sesudahnya ke 2122 (DOC-25 K19).
- **Hitungan uang dibuat di server.** Layar hanya menampilkan hasilnya.
- **Tombol yang tidak sesuai status atau hak akses tidak ditampilkan**, dan server tetap menolaknya (ACC-VAL-014).
- **Persetujuan tetap di Approval Inbox (SCR-13)** dan mengikuti DOC-24 §10.11. Layar asal menampilkan statusnya.
- **Pengaturan** P-01 sampai P-24 ada di Operations Settings (SCR-56), dengan aturan yang sama seperti pengaturan pembelian dan stok (R-34.17–R-34.21). DBO melihat semuanya dan mengubah empat yang dikelola Properti, lewat pintasan di menu Sales (R-34.23, R-34.24). **Impor tipe unit dan daftar unit** ada di Master Data Import (SCR-57), sedangkan **pembeli berjalan** di Opening Balance Import (SCR-14) (DOC-25 K97).
- **HP:** SCR-68 dan langkah keep harus nyaman dipakai di HP, karena Sales bekerja di lokasi. Layar lain dirancang untuk laptop.

**Data pembeli**

| ID | Aturan |
|---|---|
| R-45.1 | Status, harga, dan sisa masa unit terlihat oleh semua pemegang `property_sale.view` di project itu. |
| R-45.2 | Tanpa `property_buyer.view`, pengguna hanya melihat pembeli pada penjualan **miliknya sendiri**. Penjualan disebut milik seorang Sales bila `PROPERTY_SALE.sales_person_id` terhubung ke user itu, atau ia yang membuatnya. Admin dapat mengganti Sales penanggung jawab, misalnya saat Sales berhenti. |
| R-45.3 | NIK dan berkas PPJB hanya terbuka untuk pemegang `property_buyer.identity`. Pengguna lain melihat NIK tertutup (`3275********0001`), termasuk di SCR-42 dan hasil ekspor. Setiap kali dibuka, sistem mencatat siapa, kapan, dan penjualan mana di audit trail. |

### FD-45 Stok unit dan persetujuan proyek (SCR-68, SCR-69)

**Referensi:** FR-PROP-09, FR-PROP-21, FR-PROP-31, FR-PROP-35; BR-PROP-12, 20, 21, 24, 25; DR-OPS-038, 039, 044, 047, 048; DOC-24 WFT-09, WFT-10; DOC-25 K36, K39.

**Tujuan:** satu daftar unit untuk Sales, Admin, dan Finance proyek, dan unit hanya dijual setelah DBO menyetujui proyeknya.

**Layar dan aktor:** SCR-68 Unit Stock dipakai `SALES_USER`, `SALES_ADMIN`, dan Finance proyek; Supervisor Lokasi dan DBO melihat. SCR-69 Project Sales Approval diisi `SALES_ADMIN` dan Finance proyek, lalu disetujui DBO.

| Layar | Field utama | Aksi |
|---|---|---|
| SCR-68 | Saringan project, tahap, tipe, dan status. Daftar blok, nomor, tipe, luas, harga tunai, harga per cara bayar, status, sisa masa, nama Sales | **Keep**, **Booking**, **Perpanjang** (Supervisor Lokasi atau DBO), **Ajukan ubah harga**, **Ajukan tahan**, **Ajukan lepas** (tiga pengajuan ini untuk banyak unit sekaligus) |
| SCR-69 | Project dan tahap, tujuh butir periksa (P-09), harga jual dan harga terendah per tipe dan cara bayar, HPP anggaran, titik impas, dan perlakuan PPN per tipe, lampiran hitungan, riwayat versi | **Simpan**, **Ajukan** |

**Alur persetujuan proyek**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Admin memuat tipe dan daftar unit (SCR-57), lalu mengisi butir periksa. Unit baru berstatus PLANNED dan belum dapat dipilih Sales. Unit yang sudah terjual saat go-live masuk sebagai HOLD (R-45.19). |
| 2 | Finance proyek mengisi harga terendah, HPP anggaran, dan titik impas per tipe, lalu melampirkan hitungannya (R-45.16). |
| 3 | Admin mengajukan. Butir periksa, harga terendah, atau HPP anggaran yang kosong memunculkan peringatan dan tetap dapat diajukan. Tipe yang HPP anggarannya kosong belum dapat dijual walaupun project disetujui (R-45.13). |
| 4 | DBO menyetujui di SCR-13. Unit pada tahap itu menjadi AVAILABLE dalam transaksi yang sama, kecuali unit yang harga daftarnya di bawah HPP anggaran: statusnya HOLD (R-45.12). Direktur Utama menerima pemberitahuan HPP anggaran yang ditetapkan. |
| 5 | Tahap berikutnya diajukan sebagai versi baru. Unit tahap lama tetap dapat dijual. |

**Alur keep dan booking**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Sales memilih unit AVAILABLE yang HPP anggarannya sudah ditetapkan (R-45.13), lalu mengisi pembeli, jenis (keep atau booking), dan cara bayar. Harga mengikuti cara bayar (DR-OPS-045). |
| 2 | Sistem mengunci unit, mengisi batas waktu dari P-01 atau P-02, dan membuka halaman SCR-70. |
| 3 | Bila unit baru saja diambil orang lain, muncul pesan OPS-VAL-058 dan daftar dimuat ulang. Isian pembeli tidak hilang. |
| 4 | Saat batas waktu habis, sistem melepas unit otomatis dan mengirim pemberitahuan ke Sales dan Admin. |

| ID | Aturan |
|---|---|
| R-45.4 | Keep dan booking hanya untuk unit AVAILABLE (OPS-VAL-058). Satu unit hanya punya satu penjualan aktif, dijaga indeks unik di database, bukan pengecekan layar (DR-OPS-038). |
| R-45.5 | Unit **tidak** dilepas otomatis bila PPJB sudah diajukan, ada bukti bayar yang belum diperiksa, atau masa berlakunya belum diatur. Unit seperti ini diberi tanda di SCR-68. |
| R-45.6 | Melepas unit tidak menghapus uang yang sudah diterima. Uangnya tetap di 2121 dan masuk daftar pengembalian Finance proyek (BR-PROP-13). |
| R-45.7 | Setelah project disetujui, harga serta status tahan dan lepas hanya berubah lewat pengajuan (OPS-VAL-061). Harga jual, tahan, dan lepas diajukan `SALES_ADMIN`; harga terendah, HPP anggaran, dan titik impas diajukan Finance proyek; semuanya disetujui DBO. Harga jual yang di bawah HPP anggaran ditolak (R-45.12). |
| R-45.8 | Harga baru hanya untuk pembeli berikutnya. Bila harga sudah berubah sejak pengajuan dibuat, persetujuannya ditolak dan pengajuan diperbarui (DR-OPS-048). |
| R-45.9 | Harga jual di bawah harga terendah ditandai kuning bagi DBO dan tidak menahan. Di bawah titik impas, tandanya dibedakan (R-45.14). Harga jual di bawah HPP anggaran ditolak (R-45.12). |
| R-45.10 | **Usulan:** pelanggan baru yang masih draft boleh dipakai untuk keep dan booking supaya pembeli tidak menunggu, tetapi harus sudah disetujui sebelum PPJB diajukan. |
| R-45.11 | **HPP anggaran** adalah tanah, bangunan, izin, dan sarana per tipe unit, tanpa operasional, fee, pajak, dan laba (diputuskan tim proyek 31 Des 2026, DOC-25 K98, terbuka untuk koreksi Accounting). Bila kosong, unitnya belum dapat dijual (R-45.13). Bila lebih besar dari harga terendah, muncul peringatan kemungkinan salah ketik. Setelah project disetujui, HPP hanya berubah lewat pengajuan beralasan yang disetujui DBO, dan Direktur Utama diberi tahu angka lama serta barunya (DOC-25 K56). |
| R-45.12 | **Harga di bawah HPP anggaran ditolak** (OPS-VAL-077), tanpa jalur persetujuan (DOC-25 K82). Harga yang sama dengan HPP diterima. **Usulan:** (a) pemeriksaannya saat mengajukan harga jual atau lepas unit, dan saat keep atau booking baru; (b) saat project disetujui, unit yang harga daftarnya di bawah HPP berstatus HOLD, lalu Admin mengajukan kenaikan harga dan lepas unit ke DBO; (c) bila satu pengajuan memuat beberapa unit dan salah satunya di bawah HPP, pengajuan belum dapat dikirim dan sistem menunjukkan unitnya. |
| R-45.13 | **Unit tanpa HPP anggaran belum dapat dijual** (OPS-VAL-078, DOC-25 K83). Keep dan booking ditolak selama `budget_cost` tipe itu kosong, tanpa jalur persetujuan. **Usulan:** (a) status unit tidak berubah; SCR-68 menampilkan tanda "HPP belum diisi" dan tombol Keep serta Booking tidak aktif; (b) tandanya hilang sendiri setelah HPP ditetapkan DBO, tanpa pengajuan lepas; (c) HPP yang sudah ditetapkan tidak dapat dikosongkan; (d) pembeli berjalan (`is_opening`) tetap diproses, kecuali diskon baru dan addendum yang menurunkan harga. |
| R-45.14 | **Titik impas** (DOC-25 K89) adalah harga jual saat labanya nol: HPP anggaran ditambah operasional, fee, dan PPh. Finance proyek mengisinya satu angka per tipe, untuk semua cara bayar. Harga jual atau harga setelah diskon di bawahnya memunculkan OPS-VAL-085 bagi pengaju dan DBO, beserta selisihnya. Tidak ada yang ditolak, dan alasannya wajib seperti pengajuan lain. Harga yang sama dengan titik impas tidak diperingatkan. Bila titik impas kosong, atau tidak berada di antara HPP anggaran dan harga terendah, muncul OPS-VAL-086. Urutan pemeriksaannya: HPP anggaran (ditolak), titik impas (rugi), lalu harga terendah (laba di bawah target); hanya tanda yang paling berat yang tampil (**Usulan**). |
| R-45.15 | **Harga terendah cicilan yang kosong** dihitung otomatis: harga terendah tunai ditambah kenaikan cara bayar itu (DOC-25 K89). SCR-69 menampilkannya dengan keterangan "dihitung". Angka yang diketik tetap dipakai. Bila harga terendah tunainya juga kosong, sistem hanya memperingatkan (K36). |
| R-45.16 | **Lampiran hitungan** memakai satu format untuk semua project (DOC-11 SOP-35). Angkanya ditinjau ulang saat RAB direvisi, sebelum tahap baru dibuka, dan paling lama tiap 6 bulan; sistem belum mengingatkannya. Unit sudut atau bertanah lebih dibuat sebagai tipe tersendiri supaya HPP, titik impas, dan harga terendahnya benar (DOC-25 K89). |
| R-45.17 | **Perpanjangan** (DOC-25 K90). Supervisor Lokasi boleh memperpanjang keep atau booking satu kali, dengan alasan, dari SCR-68 atau SCR-70. Tidak ada pengajuan atau langkah persetujuan. Bila Supervisor sendiri penjualnya (SOD-17), atau lokasinya belum punya Supervisor, DBO yang memperpanjang. Batas baru = batas lama + P-01 atau P-02, dan harganya tidak berubah. Contoh: booking 5 April habis 19 April, lalu diperpanjang sampai 3 Mei. Perpanjangan kedua ditolak OPS-VAL-087. Riwayatnya mencatat batas lama, batas baru, alasan, dan pelakunya. **Usulan:** (a) batasnya diatur di P-21, isian awal 1, dan 0 berarti tidak boleh diperpanjang; (b) hitungannya kembali nol saat keep naik ke booking; (c) tombolnya tidak tampil bila unit tidak punya batas waktu atau PPJB-nya sudah diajukan; (d) Sales dan Admin penjualan itu diberi tahu. |
| R-45.18 | **Kavling tanpa rumah dan petak makam** (DOC-25 K91). Selama P-22 (kavling) atau P-23 (makam) mati, tipe unit berjenis itu tidak dapat disetujui untuk dijual, di-keep, atau di-booking (OPS-VAL-089). Keduanya dinyalakan per project setelah jawaban tertulis Legal, dengan nomor suratnya di alasan, dan disetujui orang kedua. Pembeli berjalan (`is_opening`) tetap dapat dimuat dan ditagih, supaya buku besarnya cocok. Jenis lain tidak terpengaruh. |
| R-45.19 | **Unit yang sudah terjual saat go-live** (DOC-25 K97) masuk berstatus HOLD sampai pembelinya dimuat (R-13.16), sehingga persetujuan proyek tidak menjadikannya AVAILABLE dan terjual dua kali. Setelah pembelinya dimuat, statusnya RESERVED (masih booking) atau SOLD (sudah PPJB). Unit yang sudah diserahkan dan lunas langsung SOLD tanpa data pembeli. Contoh (karangan): 40 unit, 12 sudah terjual; saat DBO menyetujui, hanya 28 yang tersedia. |

**Validasi:** OPS-VAL-058, OPS-VAL-061; ACC-VAL-013 (SOD-11, SOD-12), ACC-VAL-014; OPS-VAL-077, OPS-VAL-078, OPS-VAL-087 (dan SOD-17), OPS-VAL-089; OPS-VAL-085 dan OPS-VAL-086 (peringatan).

**Kriteria penerimaan (contoh):** Given HPP anggaran Rp 200.000.000, when Admin mengajukan harga Rp 195.000.000, then ditolak OPS-VAL-077. Given titik impas Rp 221.052.632, when Admin mengajukan harga Rp 215.000.000, then muncul OPS-VAL-085 dan DBO tetap dapat menyetujui. Given HPP anggaran tipe itu belum diisi, when Sales menekan Keep, then ditolak OPS-VAL-078. Given dua Sales membuka unit C/05, when keduanya menekan Booking bersamaan, then satu berhasil dan yang lain mendapat "Unit C/05 baru saja dibooking." Given masa booking C/05 habis dan bukti bayarnya belum diperiksa, when job pelepasan berjalan, then C/05 tetap terkunci dan ditandai. Given project belum disetujui DBO, when Sales memilih unitnya, then tombol Keep tidak tampil dan permintaan lewat API ditolak OPS-VAL-058.

### FD-46 Penjualan unit dan bukti bayar (SCR-70, SCR-71)

**Referensi:** FR-PROP-03, FR-PROP-21–FR-PROP-23; BR-PROP-07, 11, 14–19, 22, 23; DR-OPS-040, 041, 043, 045, 046, 057, 060, 065; DOC-24 WFT-11, WFT-12, WFT-14; DOC-25 K19, K31, K37, K38, K40, K56, K71, K82, K83, K86; FD-26, FD-33.

**Tujuan:** satu halaman untuk satu pembelian, dari keep sampai lunas, dan setiap uang masuk diperiksa Finance proyek sebelum mengurangi tagihan.

**Layar dan aktor:** SCR-70 Unit Sale dipakai `SALES_USER` (miliknya), `SALES_ADMIN`, dan Finance proyek. SCR-71 Payment Proof Review dipakai Finance proyek.

| Layar | Field utama | Aksi |
|---|---|---|
| SCR-70, bagian atas | Unit, pembeli utama, status, sisa masa, harga, diskon, perlakuan PPN (diisi Finance proyek), uang masuk, sisa, tanda "Menunggak" (R-47.11) | **Naikkan ke booking**, **Perpanjang**, **Ganti cara bayar**, **Ajukan diskon**, **Unggah bukti**, **Ajukan PPJB**, **Tandai PPJB ditandatangani**, **Buat addendum**, **Ganti nama pembeli**, **Pindah unit** (sejak booking), **Catat tindak lanjut**, **Ajukan batal** |
| SCR-70, tab | Jadwal bayar · Bukti bayar · Pembeli · Dokumen · Perubahan · Riwayat | Sesuai tab |
| SCR-71 | Kiri: gambar bukti, nominal, tanggal, nama pengirim. Kanan: mutasi bank yang nominalnya sama, dan tagihan pembeli yang belum lunas | **Terima**, **Tolak**, **Batalkan penerimaan**, **Pindahkan ke penjualan lain** (selama bukti belum diterima) |

**Alur**

| Langkah | Pelaku | Perilaku sistem |
|---|---|---|
| 1. Ajukan diskon (bila perlu) | Sales atau DBO | Hanya saat keep, dengan nilai dan alasan. Unit belum dapat naik ke booking sampai diskonnya diputuskan DBO. Harga di bawah HPP anggaran ditolak saat diajukan (R-46.4). |
| 2. Unggah bukti bayar | Admin | Tagihan belum berkurang dan belum ada jurnal. Bukti masuk antrean SCR-71. |
| 3. Terima bukti | Finance proyek | Payment Entry terbentuk dan dialokasikan ke jadwal bayar tertua. Kuitansi bernomor dapat dicetak. |
| 4. Ajukan PPJB | Admin | Butir periksa P-14 yang belum lengkap hanya diperingatkan. Penjualan tidak lagi lepas otomatis. |
| 5. Periksa PPJB | Finance proyek | Memeriksa harga, diskon, jadwal, dan perlakuan PPN. Bila dikembalikan, alasan wajib diisi. |
| 6. Tandai ditandatangani | Admin | Nomor, tanggal, dan scan wajib. Status berubah dan saldo 2121 pindah ke 2122 dalam satu transaksi. |
| 7. Lunas | Sistem | Status PAID_OFF saat seluruh jadwal terbayar. Belum ada pengakuan pendapatan (OQ-FIN-07). |
| 8. Ganti nama atau pindah unit (bila perlu) | Admin, DBO, Finance proyek | Sejak booking. DBO menyetujui. Untuk ganti nama selain koreksi, Finance proyek lalu memeriksa bukti pajak sebelum nama baru berlaku (R-46.24–R-46.27). |

**Jurnal GL**

| Kejadian | Jurnal |
|---|---|
| Uang diterima sebelum PPJB ditandatangani | D Bank · K 2121 |
| PPJB ditandatangani | D 2121 · K 2122 sebesar uang yang sudah diterima |
| Uang diterima setelah PPJB ditandatangani | D Bank · K 2122 |
| PPN dipungut (R-46.21) | K 2121 atau 2122 hanya sebesar nilai tanpa PPN, ditambah K 2130 sebesar PPN |
| Penerimaan dibatalkan, PPJB belum ditandatangani | D 2121 · K Bank |
| Penerimaan dibatalkan, PPJB sudah ditandatangani | D 2122 · K Bank. Bila uangnya diterima sebelum PPJB, pemindahan 2121 ke 2122 sebesar itu ikut dibalik |

**Contoh** (belum termasuk pajak): harga cicilan 12 bulan Rp 300.000.000.

| Kejadian | Uang masuk | 2121 | 2122 |
|---|---|---|---|
| Keep | Rp 200.000 | Rp 200.000 | 0 |
| Naik ke booking Rp 5.000.000 | Rp 4.800.000 | Rp 5.000.000 | 0 |
| PPJB ditandatangani | – | 0 | Rp 5.000.000 |
| DP | Rp 55.000.000 | 0 | Rp 60.000.000 |

Sisanya Rp 240.000.000 menjadi 12 angsuran Rp 20.000.000.

**Contoh yang sama bila PPN dipungut** (tarif 11%, DOC-25 K71). Pembeli membayar seluruhnya Rp 333.000.000.

| Kejadian | Uang masuk | 2121 atau 2122 | 2130 |
|---|---|---|---|
| Booking | Rp 5.550.000 | Rp 5.000.000 | Rp 550.000 |
| DP | Rp 61.050.000 | Rp 55.000.000 | Rp 6.050.000 |
| 12 angsuran Rp 22.200.000 | Rp 266.400.000 | Rp 240.000.000 | Rp 26.400.000 |

Bila PPN ditanggung pemerintah atau dibebaskan, pembeli membayar Rp 300.000.000 dan 2130 tidak terpakai.

| ID | Aturan |
|---|---|
| R-46.1 | Satu halaman memuat satu unit. Pembeli yang membeli beberapa unit punya beberapa penjualan yang dihubungkan `sale_group_no`. |
| R-46.2 | Jumlah jadwal bayar aktif harus sama dengan harga setelah diskon, dan setiap baris punya jatuh tempo (DR-OPS-040). Selisih pembulatan masuk ke angsuran terakhir. |
| R-46.3 | Cara bayar boleh diganti sampai PPJB diajukan; harga dan jadwalnya dihitung ulang. Setelah itu hanya lewat addendum. |
| R-46.4 | Diskon mengurangi harga setelah disetujui DBO. Diskon yang diajukan DBO disetujui otomatis atas namanya, dengan alasan tetap wajib (K40). Accounting diberi tahu. Bila harga setelah diskon di bawah **HPP anggaran**, pengajuannya **ditolak** (OPS-VAL-077) dan tidak dapat disetujui siapa pun, termasuk bila pengajunya DBO (DOC-25 K82). Harga yang sama dengan HPP diterima. Di atas HPP tetapi di bawah **titik impas**, DBO melihat peringatan bahwa penjualannya rugi (OPS-VAL-085, R-45.14, K89). **Usulan:** diskon untuk pembeli berjalan yang HPP unitnya belum diisi ditolak sampai HPP-nya ditetapkan (OPS-VAL-078, K83). |
| R-46.5 | Mutasi yang tampil di SCR-71 mengikuti DOC-25 K37: semua uang masuk bila rekeningnya hanya dipakai project itu, atau hanya yang nominalnya sama bila rekeningnya dipakai beberapa project. |
| R-46.6 | Bukti dapat diterima walau mutasinya belum diimpor. Sistem memberi tanda **"belum cocok bank"** sampai Finance HO mencocokkannya (FD-26). Alasan wajib bila mutasi tanggal itu sudah diimpor tetapi tidak ada yang cocok (OPS-VAL-060). |
| R-46.7 | Menolak bukti wajib beralasan, dan Admin mendapat pemberitahuan. Bukti yang ditolak tetap tersimpan. |
| R-46.8 | Tombol Terima memakai kunci idempotensi. Ditekan dua kali tetap menghasilkan satu Payment Entry. |
| R-46.9 | Pengunggah bukti tidak dapat menerima bukti yang sama, dan pengaju PPJB tidak dapat memeriksanya (SOD-14, **Usulan**). |
| R-46.10 | PPJB hanya dapat ditandai ditandatangani setelah diperiksa Finance proyek serta nomor, tanggal, dan scan terisi (OPS-VAL-059). Bila jurnal pemindahan gagal, status tidak berubah. |
| R-46.11 | Setelah ditandatangani, harga, jadwal, pembeli, unit, perlakuan PPN, dan akad (DOC-25 K84) hanya berubah lewat addendum yang disetujui DBO. Ganti nama pembeli dan pindah unit sudah memakai jalur ini sejak booking (R-46.24, R-46.27). Nilai sebelum dan sesudahnya tersimpan. **Usulan:** addendum yang menurunkan harga ke bawah HPP anggaran ditolak (OPS-VAL-077, DOC-25 K82), dan yang menurunkan harga saat HPP masih kosong menunggu HPP ditetapkan (OPS-VAL-078, K83). |
| R-46.12 | Pembeli berjalan yang dimuat saat go-live (`is_opening`) dimuat **tanpa jurnal** (R-13.16). Sesudah itu berlaku seperti pembeli biasa. Yang masih booking tetap dipindahkan dari 2121 ke 2122 saat PPJB-nya ditandatangani, termasuk uang yang dibayar sebelum go-live. Yang PPJB-nya sudah ditandatangani sebelum go-live tidak dijurnal lagi, karena uangnya sudah di 2122. Contoh (karangan): booking Rp 5.000.000 di saldo awal 2121, PPJB 10 April: D 2121 / K 2122 Rp 5.000.000. Uang lama ikut dihitung di uang masuk dan dasar potongan batal. Masa booking yang kosong berarti unitnya tidak lepas otomatis dan diberi tanda (R-45.5) (DOC-25 K97). |
| R-46.13 | Uang tanpa identitas masuk 2170 dan diproses lewat FD-26, bukan dari layar ini. |
| R-46.14 | **Bayar lebih.** Penerimaan dibagi ke jadwal tertua dulu, lalu kelebihannya ke jadwal berikutnya (BR-PROP-33). Bila semua jadwal lunas, sisanya tetap di saldo pembeli dan dikembalikan lewat Payment Entry `PAY` yang diverifikasi Accounting (R-33.7). |
| R-46.15 | **Satu transfer untuk beberapa unit.** Bukti diunggah di tiap penjualan dengan bagiannya, ditambah **nilai transfer penuh** (`transfer_amount`). Tiap bagian menjadi Payment Entry sendiri, dan satu mutasi bank dicocokkan dengan semuanya. Bila jumlah bagiannya melebihi nilai transfer, sistem mengingatkan (OPS-VAL-064). |
| R-46.16 | **Uang masuk setelah unit lepas.** Bukti tetap dapat diunggah pada penjualan yang sudah lepas, dan uangnya dicatat ke 2121. Bila pembeli booking lagi, Finance proyek memindahkan alokasinya ke penjualan baru. Tidak ada jurnal selama pelanggan, PT, dan project-nya sama. Harganya mengikuti harga saat booking baru (BR-PROP-25). Bila tidak jadi membeli, uang ini dikembalikan penuh. Uang yang diterima **sebelum** unit lepas mengikuti usulan UJ-02. |
| R-46.17 | **Bukti mirip.** Nominal, tanggal, dan nama pengirim yang sama di PT yang sama memunculkan OPS-VAL-064 saat unggah dan saat diperiksa. Bukti yang ditolak tidak ikut dibandingkan, begitu juga bagian dari transfer yang sama (R-46.15) selama jumlahnya tidak melebihi nilai transfer. |
| R-46.18 | **Bukti diterima di pembeli yang salah.** Finance proyek membatalkan penerimaan dengan alasan (OPS-VAL-063). Payment Entry dibalik, tagihan kembali terbuka, dan bukti kembali ke antrean untuk dipindahkan ke penjualan yang benar. Accounting diberi tahu. Akun pembaliknya mengikuti tempat uang itu berada sekarang: 2121 sebelum PPJB ditandatangani, 2122 sesudahnya. |
| R-46.19 | Bila mutasi banknya sudah masuk rekonsiliasi bertanda SIGNED, Payment Entry tidak dibalik. Accounting memindahkan saldonya antar-pembeli lewat jurnal tanpa menyentuh akun bank (**Usulan**). |
| R-46.20 | **Bayar tunai di lokasi** (diputuskan tim proyek 31 Des 2026, DOC-25 K80, K98, terbuka untuk koreksi Properti). Transfer didahulukan. Uang tunai diterima admin yang ditunjuk, atau Supervisor Lokasi bila adminnya merangkap Sales, lalu diberi kuitansi. Uangnya disetor ke rekening proyek paling lama sesuai P-17 (isian awal 1 hari kerja), dan bukti setornya diunggah seperti bukti lain. Sales tidak menyimpan uang pembeli. |
| R-46.21 | **PPN uang pembeli** (DOC-25 K71). Bila PT sudah PKP pada tanggal terima (FD-03), pengaturan P-16 menyala, dan perlakuannya **dipungut**, sistem memisahkan PPN dari uang masuk memakai tarif efektif CFG-P07 pada tanggal itu, kini 11%: PPN = uang masuk × tarif efektif ÷ (100 + tarif efektif), dibulatkan ke rupiah penuh (**perlu konfirmasi** konsultan). PPN masuk ke 2130 dan sisanya ke 2121 atau 2122 (DR-OPS-060). Jadwal bayar menampilkan harga, PPN, dan jumlah yang dibayar. |
| R-46.22 | **Perlakuan PPN** dipilih Finance proyek: dipungut, ditanggung pemerintah, atau dibebaskan. Nilai awalnya dari tipe unit. Untuk serah terima 2027 nilai awalnya **dipungut** sampai peraturannya terbit (DOC-25 K90). "Ditanggung pemerintah" tidak ditawarkan sebagai isian awal di tipe unit, dan hanya dipilih di penjualannya setelah syaratnya diperiksa. Bila kosong saat uang diterima, sistem hanya mengingatkan (OPS-VAL-071). Bila masih kosong saat PPJB diperiksa, pemeriksaan ditahan (OPS-VAL-059), hanya untuk PT yang sudah PKP dengan P-16 menyala. Setelah PPJB ditandatangani, perlakuan hanya berubah lewat addendum. PPN atas uang yang sudah diterima dijurnal Accounting (**Usulan**). |
| R-46.23 | Faktur pajak dibuat di Coretax, di luar sistem. Accounting mengetik nomornya di Payment Entry (SCR-39) supaya muncul di RPT-OPS-25. Nomor yang belum terisi tidak menahan penerimaan. Pembeli berjalan (`is_opening`) dihitung hanya dari uang yang masuk setelah go-live; PPN sebelumnya sudah ada di saldo awal 2130. Pembayaran yang PPN-nya **ditanggung pemerintah** juga dibuatkan faktur pajak, satu untuk tiap pembayaran, walaupun tidak ada jurnal PPN-nya (PMK 90/2025, lampiran, Transaksi 1; DOC-25 K95). Aturan itu untuk serah terima 2026. |
| R-46.24 | **Ganti nama pembeli ditahan sampai bukti pajaknya ada** (DOC-25 K86). Berlaku sejak booking. Setelah DBO menyetujui, pengajuan menunggu Finance proyek memeriksa bukti pajak pembeli lama (OPS-VAL-081). Selama menunggu, nama lama tetap berlaku dan uang tetap diterima. Setelah diverifikasi, pembeli utama diganti, sedangkan uang, jadwal bayar, dan kuitansi lama tetap di penjualan yang sama tanpa jurnal. Penjualan yang masih keep dilepas lalu di-keep ulang (**Usulan**). |
| R-46.25 | **Alasan dan dokumennya.** Koreksi ejaan atau nomor identitas orang yang sama: KTP, tanpa bukti pajak (**Asumsi**). Ahli waris: surat kematian, keterangan waris, dan Surat Keterangan Bebas (SKB). Orang tua–anak tanpa bayaran: kartu keluarga, surat hibah, dan SKB. Keluarga lain atau ada bayaran: kartu keluarga, pernyataan, dan bukti setor yang sudah diteliti kantor pajak. Orang lain di luar keluarga dicatat sebagai batal lalu penjualan baru (OPS-VAL-082). Menambah pembeli pendamping setelah booking sementara diperlakukan sebagai ganti nama keluarga (**Usulan**). Semuanya **perlu konfirmasi** konsultan pajak dan Legal (TA-53). |
| R-46.26 | **Tenggat lapor.** SCR-73 menampilkan ganti nama yang belum dilaporkan ke kantor pajak beserta tenggatnya, yaitu 20 hari setelah akhir bulan ganti nama berlaku. Accounting mengisi tanggal lapornya, dan tandanya hilang (letaknya **Usulan**). Koreksi ejaan tidak ikut dihitung. |
| R-46.27 | **Pindah unit** (DOC-25 K86). Disetujui DBO, sejak booking, dan hanya untuk pembeli, PT, dan project yang sama (OPS-VAL-082). Uang terbawa utuh. Harga memakai harga unit tujuan pada hari disetujui untuk cara bayar yang sama, lalu jadwal bayar dihitung ulang. Harga di bawah HPP anggaran tetap ditolak (OPS-VAL-077, 078). **Usulan:** diskon lama tidak ikut dan diajukan lagi bila perlu; bila unit tujuan sudah diambil atau harganya berubah sejak diajukan, persetujuannya ditolak dan pengajuan diperbarui. |
| R-46.28 | **Batas uang masuk sebelum syarat PPJB lengkap** (DOC-25 K91; P-15). Selama ada butir P-14 yang belum terpenuhi, sistem memperingatkan (OPS-VAL-090) bila jadwal sebelum PPJB, atau jumlah uang masuk, melebihi P-15 dari harga setelah diskon. Keduanya dihitung tanpa PPN (**perlu konfirmasi** Legal). Uang yang sudah ditransfer tetap dicatat; Legal dan Finance proyek diberi tahu. Jadwal bawaan pembeli tunai paling banyak sebesar P-15 di awal, dan sisanya setelah PPJB. Contoh: harga tunai Rp 285.000.000, batasnya Rp 228.000.000. |
| R-46.29 | **Daftar periksa PPJB** (P-14, DOC-25 K91) berisi 11 butir ([daftar pengaturan](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Daftar-Pengaturan-Master-Dulu.md)). Butir tingkat proyek terisi dari penjualan terakhir di project yang sama, dengan tanda "disalin" beserta tanggal dan pemeriksanya, sampai Admin memeriksanya lagi. Butir tingkat pembeli mulai kosong. Yang belum lengkap hanya memunculkan peringatan. |
| R-46.30 | **Jadwal diperpanjang, harga tetap** (DOC-25 K91). Addendum setelah PPJB yang menambah lama cicilan **dan** menaikkan harga memunculkan OPS-VAL-091 kepada pengaju dan DBO. Contoh: sisa Rp 240.000.000 dalam 12 bulan menjadi 24 bulan, angsurannya turun dari Rp 20.000.000 ke Rp 10.000.000. **Perlu konfirmasi** DPS. |

**Validasi:** OPS-VAL-059, OPS-VAL-060, OPS-VAL-063, OPS-VAL-077, OPS-VAL-078, OPS-VAL-081, OPS-VAL-082, OPS-VAL-064, OPS-VAL-071, OPS-VAL-085, OPS-VAL-090, dan OPS-VAL-091 (peringatan); ACC-VAL-003, ACC-VAL-013 (SOD-14), ACC-VAL-014.

**Kriteria penerimaan (contoh):** Given bukti Rp 20.000.000 diunggah, when Finance proyek belum menerimanya, then tagihan tetap dan tidak ada voucher. Given diskon masih menunggu DBO, when Sales menekan Naikkan ke booking, then ditolak OPS-VAL-059. Given PPJB belum diperiksa Finance proyek, when Admin menandainya ditandatangani, then ditolak OPS-VAL-059 dan saldo 2121 tidak berubah.

### FD-47 Pembatalan unit dan laporan properti (SCR-72, SCR-73)

**Referensi:** FR-PROP-25, FR-PROP-30; BR-PROP-13, 15; DR-OPS-042, DR-OPS-066; DOC-24 WFT-13; DOC-25 K19, K33, K88; DOC-11 SOP-35; FD-33 (R-33.7).

**Tujuan:** pembatalan punya alasan, penyetuju, dan hitungan yang jelas, dan uang pembeli selalu dapat dicocokkan dengan buku besar.

**Layar dan aktor:** SCR-72 Unit Cancellation diajukan `SALES_ADMIN`, disetujui Supervisor Lokasi atau DBO, lalu diselesaikan Finance proyek. SCR-73 Property Reports dibaca Finance, DBO, dan manajemen.

| Layar | Field utama | Aksi |
|---|---|---|
| SCR-72 | Penjualan, alasan batal, tanggal dan scan surat batal, tanggal peringatan terakhir beserta bukti kirim (bila pembeli menunggak), uang diterima, potongan usulan dan yang ditetapkan, jumlah kembali, batas pengembalian, hari telat dan perkiraan denda (R-47.17) | **Ajukan**, **Tetapkan potongan**, **Buat pengembalian** |
| SCR-73 | Empat laporan pada tabel di bawah, dengan saringan PT, project, tahap, dan tanggal | **Ekspor** |

**Alur pembatalan**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Admin memilih alasan dan mengunggah surat batal. Untuk pembeli yang menunggak setelah PPJB, suratnya dari perusahaan (R-47.13). Sistem menampilkan uang yang sudah diterima dan usulan potongan dari alasannya. |
| 2 | Sebelum PPJB ditandatangani, penyetujunya Supervisor Lokasi; sesudahnya DBO. Langsung ke DBO bila Supervisor yang mengajukan atau lokasinya belum punya Supervisor. |
| 3 | Setelah disetujui, unit kembali AVAILABLE dan sisa jadwal bayar dibatalkan. Finance proyek mendapat tugas pengembalian. |
| 4 | Finance proyek menetapkan potongan dan membuat Payment Entry pengembalian. Accounting memverifikasi seperti pengeluaran lain. |

**Jurnal GL:** D 2121 atau 2122 sebesar uang yang diterima · K Bank sebesar yang dikembalikan · K 4190 Pendapatan lain-lain sebesar potongan (peran akun `UNIT_CANCELLATION_INCOME`, DOC-25 K98). Bila PPN dipungut, ditambah D 2130 sebesar PPN atas uang yang dikembalikan (R-47.9).

**Contoh:** pembeli dengan uang masuk Rp 60.000.000 dari harga Rp 300.000.000 batal setelah PPJB karena kelalaiannya. Potongan 10% dari harga = Rp 30.000.000, jadi yang kembali Rp 30.000.000. Jurnal: D 2122 Rp 60.000.000 · K Bank Rp 30.000.000 · K pendapatan lain-lain Rp 30.000.000.

| Laporan | Isi | Dipakai untuk |
|---|---|---|
| Stok unit (RPT-OPS-22) | Jumlah dan nilai unit per status, tahap, dan tipe | DBO dan manajemen memantau penjualan |
| Umur tagihan (RPT-OPS-23) | Tagihan per pembeli: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari | Finance proyek menagih |
| Uang pembeli vs buku besar (RPT-OPS-24) | Total uang per pembeli, tanpa PPN dan termasuk yang dibayar sebelum go-live, dibandingkan saldo 2121 dan 2122 per PT dan project, beserta selisihnya | Accounting mencocokkan tiap bulan dan saat go-live (DOC-10 §6.1 butir 35) |
| PPN uang pembeli (RPT-OPS-25) | Per PT dan bulan: pembeli, tanggal terima, perlakuan PPN, nilai tanpa PPN, dasar pajak, PPN, dan nomor faktur pajak. Yang perlakuannya belum diisi ditandai | Accounting mencocokkan dengan 2130, lalu membuat faktur pajak dan melapor di Coretax |

| ID | Aturan |
|---|---|
| R-47.1 | Alasan dan surat batal wajib. Suratnya dari pembeli, kecuali pembeli menunggak setelah PPJB (R-47.13, DOC-25 K88). Potongan tidak boleh melebihi uang yang diterima (OPS-VAL-062). |
| R-47.2 | Penyetuju pembatalan tidak menentukan potongan. Angkanya ditetapkan Finance proyek; bila berbeda dari usulan sistem, alasannya wajib diisi. |
| R-47.3 | Batas pengembalian = tanggal surat batal (surat pembeli atau surat perusahaan) ditambah jumlah hari di P-18 (isian awal 30, DOC-25 K80). Sistem mengingatkan Finance proyek sebelum lewat. |
| R-47.4 | Unit dapat dijual lagi setelah pembatalan **disetujui**, tanpa menunggu uangnya dikembalikan. |
| R-47.5 | Membatalkan satu unit tidak mengubah unit lain milik pembeli yang sama. |
| R-47.6 | Penjualan dengan bukti bayar yang belum diperiksa tidak dapat diajukan batal sampai buktinya diterima atau ditolak, supaya jumlah yang dikembalikan benar (**Usulan**). |
| R-47.7 | Nama pembeli di SCR-73 mengikuti R-45.2. Tanpa hak itu, laporan menampilkan nomor unit dan nomor penjualan saja. |
| R-47.8 | Selisih pada laporan uang pembeli vs buku besar hanya diperingatkan dan tidak menahan tutup periode. |
| R-47.9 | **PPN saat batal** (DOC-25 K71). Uang diterima, potongan, dan jumlah kembali dihitung tanpa PPN. PPN atas jumlah yang kembali ikut dikembalikan dan mengurangi 2130. PPN atas potongan tetap terutang (**perlu konfirmasi** konsultan). Accounting membatalkan atau mengganti faktur pajaknya di Coretax. Contoh: uang masuk Rp 60.000.000 ditambah PPN Rp 6.600.000, potongan Rp 30.000.000. Ditransfer Rp 33.300.000. Jurnal: D 2122 Rp 60.000.000 · D 2130 Rp 3.300.000 · K Bank Rp 33.300.000 · K pendapatan lain-lain Rp 30.000.000. |
| R-47.10 | Selama tabel notifikasi belum ada, Finance proyek membuka laporan umur tagihan unit (RPT-OPS-23) **tiap minggu** untuk menemukan angsuran yang terlambat (DOC-25 K84). |
| R-47.11 | **Tanda "Menunggak"** (DOC-25 K88) tampil di SCR-70 sejak satu hari setelah jatuh tempo, beserta jumlah tunggakan dan umur tagihan tertuanya. Daftarnya dapat disaring. Bila masih ada bukti bayar yang belum diperiksa, tandanya "Menunggu pemeriksaan bukti" (**Usulan**). Hak `report.view` tidak diberikan ke admin dan Supervisor, karena hak itu juga membuka laporan keuangan. |
| R-47.12 | **Yang menangani** mengikuti umur tagihan tertua: 1–30 hari Sales dan admin, 31–60 hari Supervisor Lokasi dengan surat peringatan pertama, 61–90 hari DBO dengan jadwal ulang atau peringatan terakhir, lebih dari 90 hari DBO memutuskan. Hasil menghubungi pembeli ditulis lewat **Catat tindak lanjut** dan masuk ke tab Riwayat (**Usulan**). Tidak ada langkah yang berjalan otomatis. Jadwal ulang memakai addendum, dan harganya tidak naik. |
| R-47.13 | **Batal karena menunggak** hanya untuk penjualan yang PPJB-nya sudah ditandatangani dan unitnya belum diserahkan. Yang dilampirkan: surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirim keduanya (OPS-VAL-083). Umur tunggakan di bawah P-19, atau tenggat P-20 yang belum lewat, hanya memunculkan OPS-VAL-084. Penyetujunya DBO. Pembeli yang lalai tetapi menulis surat sendiri memakai alasan lain dengan potongan yang sama (**Usulan**). Tahapnya harus tertulis di PPJB (**perlu konfirmasi** Legal, TA-55). |
| R-47.14 | **Uang kembali yang tidak dapat dikirim** tetap di 2121 atau 2122 atas nama pembeli sampai dibayar, dan tampil di RPT-OPS-24. Hanya potongannya yang menjadi pendapatan. Status pembatalan tetap APPROVED. |
| R-47.15 | **Pembeli berjalan** (`is_opening`) yang sudah lama menunggak saat go-live tetap melewati tahap di R-47.12. Peringatan yang dikirim sebelum go-live dihitung bila surat dan bukti kirimnya ada. Legal memeriksa dulu apakah PPJB lamanya memuat tahap ini. |
| R-47.16 | **Batal unit selain rumah** (DOC-25 K91). Untuk wisata, makam, kios, dan kavling, usulan potongan dikosongkan, karena PP 12/2021 hanya mengatur rumah tunggal, rumah deret, dan rumah susun. Finance proyek mengisi angkanya beserta pasal di formulir booking atau PPJB pembeli itu, dan keterangannya masuk riwayat penjualan. Bila pasalnya tidak ada, uang dikembalikan penuh dan Legal ditanya. Rukos sementara memakai aturan rumah (**Usulan**; **perlu konfirmasi** Legal). |
| R-47.17 | **Perkiraan denda telat mengembalikan** (DOC-25 K95). Berlaku untuk pembatalan **sebelum PPJB**, baik pembeli batal sendiri maupun developer yang lalai. Bila uang belum ditransfer setelah **30 hari kalender** sejak surat batal ditandatangani, SCR-72 menampilkan hari telat dan perkiraan dendanya: P-24 × jumlah yang harus dikembalikan × hari telat (PP 12/2021 Pasal 22H ayat 7). Hari telat berhenti dihitung pada tanggal transfer. **Tidak ada jurnal otomatis:** Finance proyek yang memutuskan, dan akunnya ditetapkan Accounting (TA-62). Contoh: yang dikembalikan Rp 30.000.000, telat 10 hari, perkiraannya Rp 300.000. Untuk pembatalan **setelah PPJB**, sistem hanya menampilkan hari lewat dari target, tanpa denda, karena Pasal 22L tidak menyebutnya. **Usulan:** (a) hitungannya dimulai dari hari ke-31, walaupun P-18 diisi lebih kecil; (b) PPN yang ikut dikembalikan masuk hitungan; (c) hanya untuk rumah dan rukos, seperti R-47.16. |

**Validasi:** OPS-VAL-062, OPS-VAL-083, OPS-VAL-084; ACC-VAL-003, ACC-VAL-013 (SOD-13), ACC-VAL-014.

**Kriteria penerimaan (contoh):** Given PPJB sudah ditandatangani, when Admin mengajukan batal, then pengajuan masuk ke DBO dan unit tetap SOLD sampai disetujui. Given uang masuk Rp 60.000.000, when Finance proyek mengisi potongan Rp 70.000.000, then ditolak OPS-VAL-062. Given total uang pembeli Rp 500.000.000 dan saldo 2121 ditambah 2122 Rp 495.000.000, then laporan menampilkan selisih Rp 5.000.000.

## Desain fungsional anggaran proyek (FD-48)

### FD-48 Anggaran Proyek (SCR-74)

**Referensi:** FR-PU-030, FR-PU-032; BR-OPS-036, BR-OPS-042; DOC-20 §4.6B, DR-OPS-052; DOC-24 WFT-15; DOC-25 K21, K34, K47, K66, K72; DOC-11 SOP-38. **Disetujui pengguna** 29 Des 2026; nama kode permission dan kode validasi **Usulan**.

**Tujuan:** anggaran tiap proyek, nilai SPK, dan pemakaiannya terlihat di satu tempat, sehingga belanja yang melebihi RAB diketahui sejak diajukan.

**Layar dan aktor:** Finance (`FINANCE_OFFICER`) mengisi dari file Tim Proyek, dan DBO (`BU_APPROVER`) menyetujui RAB. PM proyek, Procurement, Accounting, dan Direktur Utama hanya melihat.

| Tab di SCR-74 | Field utama | Aksi | Kapan |
|---|---|---|---|
| RAB | Kategori pekerjaan, nilai, cluster (opsional); total di file asli, tanda termasuk PPN, file RAB asli, nomor versi, alasan revisi | **Simpan**, **Ajukan**, **Buat revisi**, **Kategori** | Wajib go-live |
| SPK dan belanja lama | Jenis (SPK atau belanja sebelum go-live), nomor SPK, kontraktor, kategori, nilai, tanggal, lampiran, riwayat perubahan | **Tambah**, **Ubah nilai** | Wajib go-live |
| Sisa | Per kategori: RAB, belanja lama, SPK, PO, tanpa PO, sisa | **Buka dokumen** | Menyusul (P1) |
| Kelebihan | Dokumen, kategori, sisa saat diajukan, nilai dokumen, kelebihan, alasan, pengisi | **Buka dokumen** | Menyusul (P1) |

**Alur RAB**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Finance memilih PT dan project. Delapan kategori sudah tampil; Finance mengetik nilainya, total di file asli, lalu melampirkan filenya. |
| 2 | Sistem menampilkan jumlah semua kategori di sebelah total file asli. Bila berbeda, selisihnya diperingatkan (OPS-VAL-072) dan RAB tetap dapat diajukan. |
| 3 | DBO membuka pengajuan dari Approval Inbox (SCR-13), lalu menyetujui atau menolak dengan alasan (WFT-15). |
| 4 | Setelah disetujui, RAB aktif dan tidak dapat diedit. Perubahan dimulai dari **Buat revisi**. |

**Contoh.** RAB struktur beton Rp 500.000.000. Belanja sebelum go-live Rp 120.000.000, SPK Rp 150.000.000, dan PO Rp 130.000.000. Sisanya Rp 100.000.000. Purchase Request Rp 140.000.000 tetap dapat diajukan, tetapi muncul peringatan lebih Rp 40.000.000 dan alasannya wajib dipilih.

| ID | Aturan |
|---|---|
| R-48.1 | Satu RAB aktif per PT per project (DR-OPS-052). RAB dibuat di project induk; dokumen di tahap, cluster, atau blok dihitung ke project induknya. |
| R-48.2 | Nilai RAB diketik per kategori dan selalu **sebelum PPN**, sama dengan nilai PO sebelum pajak. Bila file aslinya termasuk PPN, tandanya dinyalakan dan yang diketik tetap nilai sebelum PPN. |
| R-48.3 | Satu kategori boleh dirinci per cluster atau blok. Nilai kategori = jumlah semua barisnya. Impor file untuk rincian ini menyusul. |
| R-48.4 | **Buat revisi** menyalin versi aktif ke versi baru dan mewajibkan alasan. DBO melihat angka lama, angka baru, dan selisihnya; setelah tab Sisa ada, juga angka yang sudah terpakai. Versi lama tetap dapat dibuka. |
| R-48.5 | Satu SPK boleh dibagi ke beberapa kategori, satu baris per kategori. Lampiran SPK wajib (OPS-VAL-073); satu lampiran cukup untuk semua baris dengan PT dan nomor SPK yang sama. |
| R-48.6 | Nilai SPK berubah karena addendum atau salah ketik: pilih **Ubah nilai**, isi alasan (OPS-VAL-073), dan lampirkan addendumnya bila ada. Nilai lama, nilai baru, alasan, dan pengubahnya tampil di riwayat. Baris tidak dapat dihapus; baris yang salah diubah menjadi nol. Tidak perlu persetujuan, karena SPK-nya sudah disetujui di luar sistem (K66). |
| R-48.7 | SPK yang sudah berjalan saat go-live dicatat dua baris: yang sudah ditagih sebagai belanja sebelum go-live, dan sisanya sebagai nilai SPK (BR-OPS-042). |
| R-48.8 | Sisa dihitung menurut BR-OPS-036 saat layar dibuka dan tidak disimpan. Setiap angka dapat dibuka sampai ke dokumennya, sesuai hak akses. |
| R-48.9 | Alasan melebihi RAB: harga naik, volume bertambah, pekerjaan tambahan, RAB belum direvisi, atau lainnya. **Lainnya** wajib disertai catatan. |
| R-48.10 | Layar ini membutuhkan `budget.view` untuk PT dan project-nya (DOC-18 §3.2). Role penjualan tidak memilikinya. Pemohon tanpa hak itu hanya melihat sisa kategori yang ia pilih di dokumennya sendiri. |
| R-48.11 | **Pencatat nilai SPK dan pembuat tagihan** (DOC-25 K90). Bila orang yang mencatat atau terakhir mengubah nilai SPK juga mengajukan tagihan dengan nomor SPK itu, muncul OPS-VAL-088. Tagihannya tetap dapat diajukan, karena Finance di satu lokasi bisa hanya satu orang. Voucher Pengeluaran menampilkan tanda itu kepada Kepala Procurement, beserta nilai SPK, pengubah terakhir dan waktunya, total yang sudah ditagih, dan sisanya. Data ini diambil dari kolom audit dan AUDIT_EVENT, tanpa kolom baru. |
| R-48.12 | **SPK dengan harga bersih** (DOC-25 K92). Finance mencatat nilai SPK sebelum potongan PPh: nilai bersih ÷ (1 − tarif), dibulatkan ke rupiah terdekat, dan menulis nilai bersihnya di keterangan. Tagihannya memakai dasar yang sama. Contoh: bersih Rp 100.000.000 dengan tarif 4% dicatat Rp 104.166.667. **Usulan:** bila tarifnya berubah, nilai SPK diperbarui dengan alasan. **Perlu konfirmasi** tim pajak (TA-26). |

**Validasi:** OPS-VAL-054 di dokumen pembelian; OPS-VAL-072 (peringatan), OPS-VAL-073; ACC-VAL-003, ACC-VAL-013 (SOD-13), ACC-VAL-014. **Jurnal GL:** tidak ada.

**Kriteria penerimaan (contoh):** Given jumlah kategori Rp 1.450.000.000 dan total file asli Rp 1.500.000.000, when RAB diajukan, then muncul peringatan selisih Rp 50.000.000 dan RAB tetap terkirim ke DBO. Given nilai SPK Rp 150.000.000 sudah tersimpan, when diubah menjadi Rp 170.000.000 tanpa alasan, then ditolak OPS-VAL-073. Given staf sales membuka menu Purchasing, then Project Budget tidak tampil.

## Desain fungsional Voucher Pengeluaran dan jenis biaya (FD-43, FD-44)

### FD-43 Voucher Pengeluaran (SCR-66)

**Referensi:** FR-PU-013, FR-PU-021, FR-PU-031; BR-OPS-031, BR-OPS-032, BR-OPS-036; DOC-20 §4.7C, DR-OPS-070, DR-OPS-071; DOC-24 WFT-08; DOC-25 K6, K16, K20, K67, K94, K96; DOC-11 SOP-41. Rancangan lengkapnya di [Usulan Voucher Pengeluaran](Usulan-Desain-Voucher-Pengeluaran.md). **Disetujui pengguna** 31 Des 2026. **Perlu konfirmasi:** jurnalnya (Accounting), bentuk cetak dan batas Rp 50.000.000 (Finance), tabelnya (Tech Lead).

**Tujuan:** setiap tagihan diperiksa dan diizinkan sebelum uang keluar, oleh orang yang berbeda.

**Layar dan aktor:** staf Procurement membuat voucher untuk tagihan PO. Finance membuat voucher lainnya. Kepala Procurement mengetahui, Accounting memverifikasi, Finance mengotorisasi, dan Finance Controller mengotorisasi tagihan besar.

| Tab daftar | Isi | Aksi |
|---|---|---|
| Perlu tindakan saya | Voucher yang menunggu langkah pengguna itu | Buka, lalu putuskan |
| Siap dibayar | Sudah diotorisasi dan masih ada sisa | **Buat Payment Entry**, juga untuk beberapa voucher (R-43.7) |
| Bukti belum lengkap | Sudah dibayar, tetapi bukti susulannya belum ada, misalnya NTPN | **Unggah bukti** |
| Semua | Semua voucher dalam cakupan pengguna | Filter PT, project, status, sumber, penerima, rencana bayar |

| Bagian form | Isi | Diisi oleh |
|---|---|---|
| Sumber | Tagihan, nomor PO, nilai tagihan, yang sudah masuk voucher lain, sisa | Pilih tagihan; sisanya otomatis |
| Pembayaran | Nilai voucher (awalnya sebesar sisa), cara bayar, rencana tanggal bayar, keterangan | Pembuat |
| Penerima | Nama, bank, nomor rekening, atas nama | Otomatis dari pemasok; diketik untuk karyawan dan toko tak terdaftar |
| Pembagian biaya | Baris tagihan, PT, project, kategori pekerjaan, akun, Cost Center, nilai yang dipindah, alasan bila melebihi RAB | Pembuat |
| Kontraktor | Nilai SPK, pengubah terakhirnya, yang sudah ditagih, sisa, perkiraan PPh, perkiraan transfer | Otomatis |
| Jalur persetujuan | Langkah yang akan dilewati, dan sebabnya bila naik ke Finance Controller | Otomatis |
| Lampiran | Bukti saat diajukan dan bukti setelah dibayar, masing-masing ada atau belum | Pembuat |
| Rincian unit, jurnal, riwayat | Hanya dibaca: pembagian unit dari tagihan, pratinjau jurnal per PT, pelaku dan alasan tiap langkah, daftar Payment Entry | Otomatis |

| Aksi | Pelaku | Kapan |
|---|---|---|
| **Ajukan**, **Revisi**, **Batalkan** | Pembuat | Draft atau ditolak |
| **Ketahui**, **Verifikasi**, **Otorisasi**, **Kembalikan** | Pemegang langkahnya | Selama menunggu |
| **Tolak** | Pengotorisasi | Menunggu otorisasi, tingkat 1 atau 2 |
| **Ajukan batal** | Pembuat | Sudah diotorisasi dan belum ada Payment Entry aktif |
| **Setujui batal**, **Tolak batal** | Pengotorisasi (R-43.9) | Menunggu keputusan batal |
| **Tutup sisa** | Pengotorisasi | Sudah diotorisasi dan masih ada sisa |

**Contoh (karangan).** Tagihan kontraktor Rp 60.000.000 untuk PT A. Finance membuat voucher, Kepala Procurement mengetahui, dan Accounting memverifikasi. Finance mengotorisasi, lalu voucher naik ke Finance Controller karena tagihannya di atas Rp 50.000.000. Setelah itu voucher muncul di tab Siap dibayar.

| ID | Aturan |
|---|---|
| R-43.1 | Satu voucher untuk satu tagihan yang sudah diverifikasi atau disetujui (OPS-VAL-055). Satu tagihan boleh punya beberapa voucher, dan jumlahnya tidak melebihi nilai tagihan (OPS-VAL-049). Tagihan yang masih punya voucher aktif tidak dapat dibatalkan (OPS-VAL-051). |
| R-43.2 | Alur persetujuannya WFT-08. Batas Finance Controller dibandingkan dengan **nilai tagihan penuh** termasuk PPN, jadi memecah voucher tidak menghindarinya. Nilai tepat di batas ikut naik. |
| R-43.3 | Rekening tujuan disalin saat diajukan. Bila rekening di data pemasok berubah sesudahnya, pemeriksa dan pengotorisasi diperingatkan (OPS-VAL-053). |
| R-43.4 | Pembagian biaya hanya memuat bagian yang **dipindah** ke PT atau project lain. Batasnya nilai biaya di baris tagihan (OPS-VAL-042), dan yang boleh dipindah hanya beban serta 1462–1464 (OPS-VAL-047). Layar selalu menampilkan **"sisa ditanggung PT ini"**. Pengguna ber-scope project hanya membagi ke project dalam cakupannya (DOC-25 K26). |
| R-43.5 | Bukti yang harus ada saat diajukan menahan pengajuan bila belum lengkap (OPS-VAL-042). Lampiran di tagihan, PO, dan penerimaan barang ikut terbaca. PO bertermin CBD cukup invoice, karena barangnya belum datang. |
| R-43.6 | Bukti setelah dibayar boleh menyusul tanpa membuka kunci voucher. Selama belum ada, muncul OPS-VAL-092 dan voucher tampil di tab **Bukti belum lengkap**. Finance melengkapinya, dan Accounting memantaunya. |
| R-43.7 | Beberapa voucher dapat dibayar dengan satu Payment Entry bila **PT, project, penerima, dan rekening tujuannya sama** (OPS-VAL-093), karena Payment Entry hanya menyimpan satu project. Contoh (karangan): toko yang sama menagih Rp 10.000.000 untuk Griya 1 dan Rp 15.000.000 untuk Griya 2, jadi transfernya dua kali. |
| R-43.8 | Payment Entry untuk tagihan hanya dibuat dari voucher yang sudah diotorisasi. Nilainya boleh diturunkan dan tidak boleh melebihi sisa voucher (OPS-VAL-050). Payment Entry langsung Approved (DOC-25 K6), dan pembuatnya bukan pengotorisasi voucher itu (OPS-SOD-11). |
| R-43.9 | **Batal** diajukan pembuat dengan alasan. Yang memutuskan **pemegang hak otorisasi di tingkat terakhir** yang dilewati voucher itu, bukan harus orang yang sama, supaya tidak macet saat ia cuti (DOC-25 K96). Pengaju tidak memutuskan pengajuannya sendiri (ACC-VAL-013). Jurnal pemindahan biaya dibalik di semua PT. |
| R-43.10 | **Tutup sisa** untuk voucher yang sisanya tidak akan dibayar, misalnya karena nota debit; alasan wajib. Hanya untuk voucher yang biayanya tidak dibagi. Voucher yang dibagi dikoreksi Accounting dengan jurnal. |
| R-43.11 | Status bayar (Belum dibayar, Dibayar sebagian, Dibayar) dihitung dari Payment Entry yang sudah diposting: jumlah transfer ditambah PPh yang dipotong. |
| R-43.12 | **Kontraktor.** Sistem menampilkan tanda bila total tagihan melebihi nilai SPK (OPS-VAL-070) atau bila pencatat nilai SPK juga membuat tagihannya (OPS-VAL-088, R-48.11). PPh di layar ini perkiraan; angka resminya di Payment Entry (R-33.9). |
| R-43.13 | **Yang boleh melihat:** pemegang `voucher.view`, tetap dibatasi PT dan project-nya (CFG-P08). Tidak ada kode hak baru untuk melihat. Pengguna tanpa hak ke PT lawan hanya melihat nomor dan status voucher pasangannya (R-30.6). |
| R-43.14 | Pengajuan setelah jam CFG-B15 (awalnya 10.00) hanya memunculkan pengingat. Nama penyetuju tercetak hanya bila langkahnya tercatat di sistem (BR-OPS-032). Susunan cetaknya menunggu Finance (OQ-PRC-07). |

**Validasi:** OPS-VAL-042, 047, 049–053, 055, 093; OPS-VAL-054, 070, 088, 092 (peringatan); ACC-VAL-013 (OPS-SOD-09, OPS-SOD-11), ACC-VAL-014, ACC-VAL-022, ACC-VAL-044.

**Jurnal GL:** tidak ada, kecuali biayanya dibagi. Ke PT lain: PT pembayar D 1130 / K biaya, dan PT lain D biaya / K 2140. Ke project lain di PT yang sama: project asal D 1190 / K biaya, dan project tujuan D biaya / K 1190. Dibentuk saat otorisasi terakhir (DOC-12 §6.7).

**Kriteria penerimaan (contoh):** Given tagihan Rp 11.100.000 dengan voucher aktif Rp 5.000.000, when voucher kedua Rp 7.000.000 disimpan, then ditolak OPS-VAL-049. Given dua voucher toko yang sama untuk Griya 1 dan Griya 2, when dipilih bersama lalu dibayar, then ditolak OPS-VAL-093. Given setoran PPh sudah dibayar tanpa NTPN, then voucher tampil di tab Bukti belum lengkap; when NTPN diunggah, then voucher hilang dari tab itu. Selengkapnya di [usulannya](Usulan-Desain-Voucher-Pengeluaran.md) §10.

### FD-44 Jenis Biaya (SCR-67)

**Referensi:** FR-PU-031; BR-OPS-051; DOC-20 §4.7C, DR-OPS-072, DR-OPS-073; DOC-25 TA-09, K93, K94, K96; DOC-11 SOP-41. **Disetujui pengguna** 31 Des 2026. Daftar awal dan tabelnya diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Finance, Accounting, dan Tech Lead. **Tetap ditagih:** contoh bukti dari Finance.

**Tujuan:** setiap pengeluaran tanpa PO memakai akun, bukti, dan syarat yang sama di semua PT.

**Layar dan aktor:** Finance Administrator (`expense_type.manage`) mengisi dan mengajukan. Finance Controller (`ops_settings.approve`) menyetujui. Pengguna lain hanya memilih jenisnya di Belanja Langsung.

| Bagian | Isi |
|---|---|
| Identitas | Kode, nama, urutan tampil, aktif atau tidak |
| Akun per PT | Satu akun per PT. Terisi dari kode akun yang sama di setiap PT |
| Syarat | Berbasis kontrak; minta periode; boleh dibayar di muka; diketahui Procurement |
| Bukti | Jenis bukti dan waktunya: **saat diajukan** atau **setelah dibayar** |
| Menunggu persetujuan | Isi lama, isi baru, alasan, pengaju |
| Riwayat | Semua perubahan, pengaju, penyetuju, waktu, dan alasannya |

**Contoh.** Finance Administrator mematikan "diketahui Procurement" untuk jenis Kontraktor. Sampai Finance Controller menyetujui, voucher kontraktor tetap melewati Kepala Procurement.

| ID | Aturan |
|---|---|
| R-44.1 | Jenis biaya berlaku untuk semua PT. Jenis tanpa akun di suatu PT belum dapat dipilih di PT itu. |
| R-44.2 | **Disetujui orang kedua** (SOD-16, DR-OPS-073): jenis baru, pengaktifan kembali, serta perubahan akun, bukti, dan keempat syarat. Pengaju wajib mengisi alasan. Isi lama tetap dipakai sampai disetujui, dan satu jenis hanya punya satu usulan yang menunggu. |
| R-44.3 | **Langsung berlaku:** nama, urutan, dan penonaktifan. Akun untuk PT baru yang terisi dari kode akun yang sama juga langsung berlaku (**Usulan**). |
| R-44.4 | Syarat dibaca saat tagihan atau voucher diajukan. Dokumen yang sudah diajukan tidak berubah. |
| R-44.5 | Jenis yang tidak aktif tidak dapat dipilih di dokumen baru, dan dokumen lamanya tetap terbaca. Jenis yang pernah dipakai tidak dapat dihapus. |
| R-44.6 | Jenis berbasis kontrak meminta nomor kontrak, dan periode bila syaratnya menyala. Tanpa periode, satu nomor kontrak hanya dapat ditagih sekali (OPS-VAL-046). |
| R-44.7 | "Boleh dibayar di muka" hanya untuk jenis yang meminta periode. Bila periodenya lebih dari satu bulan, biayanya dicatat ke 1170 dulu (DOC-25 K2). |

**Validasi:** ACC-VAL-005, ACC-VAL-013 (SOD-16), ACC-VAL-014, ACC-VAL-022. **Jurnal GL:** tidak ada.

**Kriteria penerimaan (contoh):** Given perubahan syarat jenis Kontraktor menunggu persetujuan, when tagihan kontraktor diajukan, then syarat lama yang dipakai. Given Finance Administrator mengajukan jenis baru, when ia menyetujuinya sendiri, then ditolak ACC-VAL-013.

## Desain fungsional lintas modul

### FD-42 Bahasa antarmuka dan lokalisasi (multi-bahasa)

**Referensi:** FR-060–FR-065, BR-024, NFR-015, NFR-019, CFG-A07–CFG-A09, §4.0. Acuan perilaku: Odoo (bahasa per pengguna, *Translations*, bahasa dokumen per mitra), ERPNext (*Language* per User, *Translation*, *Print Language* per Customer/Supplier). **Ditetapkan 8 Des 2026.**

**Tujuan:** satu aplikasi dapat dipakai dalam bahasa Inggris dan Indonesia tanpa mengubah data, kode, atau hasil pembukuan; nama resmi semua elemen memakai bahasa Inggris agar dokumen, kode, dan dukungan memakai istilah yang sama.

| Hal | Ketentuan |
|---|---|
| Bahasa P0 | `en-US` (bahasa sumber) dan `id-ID`. Bahasa lain dapat ditambah sebagai paket terjemahan tanpa perubahan kode (P2). |
| Bahasa sumber | Inggris. Nama resmi menu, layar (§4.0), field, status, dan kunci pesan ditulis dalam bahasa Inggris; terjemahan Indonesia dipetakan per kunci. |
| Penentuan bahasa | Pilihan pengguna (`APP_USER.preferred_locale`) → default tenant (`TENANTS.default_locale` di `erp_master`, CFG-A07) → `en-US`. |
| Tempat mengganti | Pemilih bahasa di header (profil pengguna); default tenant di Setup Wizard (SCR-01) dan dapat diubah `TENANT_ADMIN` di Users & Roles (SCR-23). |

| ID | Aturan |
|---|---|
| R-42.1 | Semua teks antarmuka memakai **kunci terjemahan**, tidak ada teks yang ditulis langsung di kode. Pola kunci: `menu.<menu>`, `screen.<SCR>.title`, `field.<entity>.<field>`, `status.<STATUS>`, `msg.<kode pesan>`, `notif.<event>`. |
| R-42.2 | Yang diterjemahkan: menu, judul layar, label field, tombol, tab, status, pesan validasi dan peringatan (ACC-VAL, ACC-WARN, OPS-VAL), notifikasi in-app dan email, judul kolom laporan dan ekspor, teks bantuan, serta baris keterangan pada template impor. |
| R-42.3 | Yang **tidak** diterjemahkan: kode (akun, Item, dokumen, SCR, ACC-VAL, permission), nilai status di API dan database, nama kolom template impor, isi yang diketik pengguna (deskripsi voucher, catatan), dan nilai pembukuan (BR-024). API memakai kode dan nama field bahasa Inggris untuk semua bahasa. |
| R-42.4 | Pesan selalu menampilkan **kode + teks** (mis. `ACC-VAL-014 — Anda tidak memiliki izin untuk aksi ini` / `ACC-VAL-014 — You are not permitted to perform this action`) agar dukungan lintas bahasa memakai kode yang sama. |
| R-42.5 | AUDIT_EVENT, riwayat status, dan log menyimpan **kode pesan dan parameternya**, bukan teks terjemahan; teks dirender dalam bahasa pembaca saat ditampilkan. |
| R-42.6 | Kunci tanpa terjemahan `id-ID` ditampilkan dalam `en-US` dan dicatat sebagai *missing translation* di log; rilis ditahan bila cakupan terjemahan kunci P0 < 100% (NFR-019). |
| R-42.7 | Format angka, tanggal, dan pemisah desimal mengikuti locale pengguna untuk tampilan dan input; nilai disimpan netral sesuai presisi setup (NFR-015). Mengganti bahasa tidak mengubah angka yang tersimpan. |
| R-42.8 | Laporan dan ekspor memakai bahasa pengguna yang menjalankannya; job terjadwal memakai bahasa pembuat job. Nama akun dan master tampil sesuai nama aslinya, kecuali ada terjemahan master (R-42.9). |
| R-42.9 | **(P1)** Terjemahan data master: nama alternatif per bahasa untuk ACCOUNT, ITEM, ITEM_GROUP, UOM, PAYMENT_TERMS, STOCK_ENTRY_TYPE, dan STOCK_ADJUSTMENT_REASON disimpan di TRANSLATION. Nama asli tetap wajib; pencarian berlaku untuk nama asli dan terjemahan. Daftar master **Perlu konfirmasi** Finance. |
| R-42.10 | **(P1)** Dokumen cetak dan email ke pihak luar (Quotation, Sales Order, Delivery Note, Sales Invoice, Purchase Order) memakai bahasa pihak (`print_locale` pada CUSTOMER/SUPPLIER), default CFG-A09. Format faktur pajak mengikuti ketentuan perpajakan dan di luar lingkup (e-Faktur). |
| R-42.11 | Katalog terjemahan dikelola di repositori aplikasi dan dirilis bersama aplikasi; tenant tidak dapat mengubah terjemahan di P0. Pengubahan label per tenant adalah P2. |
| R-42.12 | Dokumen spesifikasi, SOP, dan Workbook merujuk menu dan layar dengan nama resmi bahasa Inggris dan kode SCR; label Indonesia diambil dari §4.0. |

**Validasi:** locale yang tidak ada di daftar CFG-A08 ditolak saat disimpan ke profil atau tenant (ACC-VAL-041).

**Kriteria penerimaan (contoh):** Given pengguna dengan `preferred_locale = id-ID`, when membuka SCR-40, then judul tampil "Barang" dan menu "Persediaan"; when pengguna mengganti ke `en-US`, then judul tampil "Item" tanpa logout dan data Item tidak berubah. Given voucher ditolak ACC-VAL-014 oleh pengguna `id-ID`, when auditor `en-US` membuka audit trail, then pesan tampil dalam bahasa Inggris dengan kode yang sama. Given kunci baru tanpa terjemahan `id-ID`, when pipeline rilis berjalan, then rilis gagal dengan daftar kunci yang hilang.

### FD-49 Alur Persetujuan (SCR-59)

**Referensi:** FR-017, FR-018, FR-022; DOC-24 FR-WF-001–FR-WF-007, FR-WF-019, FR-WF-027–FR-WF-029; DOC-06 §5.4A; DOC-25 K5, K50, K62, K67, K73; DOC-11 SOP-39. **Disetujui pengguna** 29 Des 2026. Tombol tambah langkah, persetujuan orang kedua, dan jadwal layar (22–26 Februari 2027) diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi PM; nama kode **Usulan**.

**Tujuan:** siapa menyetujui apa, dan mulai nilai berapa, terlihat dan diubah di satu tempat.

**Layar dan aktor:** Finance Administrator (`workflow.manage`) menyusun dan mengajukan. Finance Controller (`workflow.approve`) menyetujui. Auditor hanya melihat.

| Bagian layar | Isi | Aksi |
|---|---|---|
| Daftar alur | Jenis dokumen, versi yang berlaku, jumlah langkah, PT dengan batas berbeda, status, jumlah peringatan | **Buka**, **Buat versi baru** |
| Langkah | No., tindakan (mengetahui, memeriksa, menyetujui), siapa (jabatan dan cakupannya), kapan dipakai, pemegang sekarang, gembok langkah wajib | **Tambah langkah**, **Ubah**, **Hapus** |
| Pemeriksaan | Kesalahan yang menahan pengajuan dan peringatannya | **Periksa**, **Ajukan** |
| Yang berubah | Perbandingan dengan versi yang berlaku dan alasan perubahannya | **Setujui**, **Kembalikan** |
| Riwayat | Versi, pengaju, penyetuju, waktu, alasan | **Buka** |

**Contoh Purchase Order**

| No. | Tindakan | Siapa | Kapan dipakai |
|---|---|---|---|
| 1 | Menyetujui | SPV Procurement, PT dokumen | Selalu |
| 2 | Menyetujui | Kepala Procurement, PT dokumen | Nilai ≥ Rp 5.000.000 |

Batasnya dinaikkan menjadi Rp 10.000.000 dan disetujui Finance Controller. PO Rp 8.000.000 yang sudah diajukan tetap ke Kepala Procurement. PO Rp 8.000.000 yang diajukan sesudahnya selesai di SPV.

**Langkah wajib (bergembok)**

| Alur | Langkah yang dikunci |
|---|---|
| WFT-01 Voucher | Persetujuan Finance pada tipe voucher yang perlu persetujuan; verifikasi Accounting untuk pengeluaran tanpa Purchase Invoice |
| WFT-04 Purchase Invoice | Verifikasi Accounting |
| WFT-08 Voucher Pengeluaran | Verifikasi Accounting dan otorisasi Finance |

| ID | Aturan |
|---|---|
| R-49.1 | Satu alur berlaku per jenis dokumen. Alur khusus satu PT hanya dibuat bila langkahnya berbeda; bila hanya nilainya yang berbeda, nilai PT itu ditulis di langkah yang sama. |
| R-49.2 | Admin hanya mengisi daftar langkah. Jalur tolak, revisi, dan batal dibuat sistem. |
| R-49.3 | Beberapa baris boleh bernomor sama bila syaratnya berbeda. Contoh di Belanja Langsung: barang diketahui Kepala Procurement, sedangkan jenis biaya disetujui SPV. |
| R-49.4 | Batas nilai hanya diubah di layar ini. Nilai yang tepat sama dengan batas masuk ke langkah yang lebih tinggi. CFG-PU02 dan CFG-PU13 bukan batas persetujuan dan tetap di SCR-56. |
| R-49.5 | Dokumen memakai versi alur saat ia diajukan sampai selesai (BR-WF-08). |
| R-49.6 | Untuk voucher, tanda **Perlu persetujuan** per tipe juga diatur di sini. Nilainya tampil di SCR-08 tanpa dapat diubah. |
| R-49.7 | Langkah wajib tidak dapat dihapus, dilewati, atau diganti penyetujunya (WF-VAL-013). Batas nilainya, bila ada, tetap dapat diubah. |
| R-49.8 | Langkah lain yang tidak punya pemegang dilewati dan tercatat (FR-WF-029). Di langkah wajib, dokumen menunggu dan admin diberi tahu (BR-WF-13). |
| R-49.9 | Rentang nilai tanpa penyetuju menahan pengajuan (WF-VAL-012). Langkah tanpa pemegang, atau dua langkah dipegang orang yang sama, hanya diperingatkan (WF-VAL-014). |
| R-49.10 | Versi baru berlaku setelah disetujui Finance Controller, dan alasan perubahan wajib diisi (SOD-15). Alur bawaan disetujui sekaligus dalam satu paket sebelum dokumen pertama. |

**Menyusul setelah go-live:** simulasi, editor tabel status dan transisi, delegasi (SCR-60), penyetuju tambahan per dokumen, persetujuan bersamaan, dan pengingat batas waktu. Sampai layar ini selesai, perubahan batas dikerjakan developer dengan persetujuan Finance Controller.

**Validasi:** WF-VAL-005–WF-VAL-007, WF-VAL-009–WF-VAL-014 (DOC-24 §13); ACC-VAL-013 (SOD-15), ACC-VAL-022. **Jurnal GL:** tidak ada.

**Kriteria penerimaan (contoh):** Given langkah 1 hanya sampai Rp 5.000.000 dan langkah 2 mulai Rp 10.000.000, when versi diajukan, then ditolak WF-VAL-012 dengan rentang yang kosong. Given Finance Administrator mengajukan versi baru, when ia menyetujuinya sendiri, then ditolak ACC-VAL-013. Given verifikasi Accounting di Voucher Pengeluaran, when admin menghapusnya, then ditolak WF-VAL-013.

## 6. Katalog pesan validasi

| Kode | Kondisi | Pesan untuk pengguna | Dicek saat |
|---|---|---|---|
| ACC-VAL-001 | Company tidak valid atau di luar akses | "Company tidak ditemukan atau Anda tidak memiliki akses." | Semua aksi |
| ACC-VAL-002 | Tanggal di luar fiscal year / fiscal year tumpang tindih | "Tanggal posting {tanggal} tidak berada dalam fiscal year yang terdaftar." | Submit, posting, konfigurasi |
| ACC-VAL-003 | Periode tertutup | "Periode {periode} sudah ditutup. Pilih tanggal di periode terbuka atau ajukan reopen." | Submit, posting, reversal |
| ACC-VAL-004 | Akun grup dipakai | "Baris {n}: akun {kode} adalah akun grup dan tidak dapat menerima transaksi." | Submit, posting |
| ACC-VAL-005 | Akun nonaktif / tidak berlaku | "Baris {n}: akun {kode} tidak aktif pada {tanggal}." | Submit, posting |
| ACC-VAL-006 | Tidak seimbang | "Total debit {x} dan kredit {y} tidak seimbang (selisih {z})." | Submit, posting |
| ACC-VAL-007 | Baris debit+kredit / nol / negatif | "Baris {n}: isi debit atau kredit saja dengan nilai lebih dari nol." | Simpan, submit |
| ACC-VAL-008 | Cost Center wajib/dilarang | "Baris {n}: akun {kode} mewajibkan Cost Center." / "...tidak mengizinkan Cost Center." | Submit, posting |
| ACC-VAL-009 | Cost Center tidak valid | "Baris {n}: Cost Center {kode} tidak aktif, berupa grup, atau bukan milik Company ini." | Submit, posting |
| ACC-VAL-010 | Dimensi wajib kosong | "Baris {n}: dimensi {label} wajib diisi untuk akun {kode}." | Submit, posting |
| ACC-VAL-011 | Nilai dimensi tidak valid | "Baris {n}: nilai {kode} untuk {label} tidak aktif atau di luar Company." | Submit, posting, impor |
| ACC-VAL-012 | Kombinasi dilarang filter | "Baris {n}: nilai {kode} untuk {label} tidak diizinkan untuk akun {akun}." | Submit, posting |
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." | Approve |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." | Semua aksi |
| ACC-VAL-015 | Status tidak dapat diubah | "Voucher berstatus {status} tidak dapat diubah. Gunakan reversal untuk koreksi." | Edit, hapus |
| ACC-VAL-016 | Selisih pembulatan di atas batas | "Selisih {z} melebihi batas round-off otomatis {batas}. Seimbangkan baris secara manual." | Posting |
| ACC-VAL-017 | Setup/Company belum siap | "Initial setup belum selesai atau akun round-off Company belum diatur." | Posting, aktivasi Company |
| ACC-VAL-018 | Series default tidak ada | "Tipe voucher {tipe} belum memiliki series penomoran default untuk Company ini." | Posting, aktivasi Company |
| ACC-VAL-019 | Kode duplikat | "Kode {kode} sudah dipakai di Company ini." | Simpan master |
| ACC-VAL-020 | Hierarki tidak valid | "Induk harus berupa grup pada Company yang sama dan tidak boleh membentuk siklus." | Simpan master |
| ACC-VAL-021 | Sudah direversal | "Voucher {nomor} sudah direversal oleh {nomor reversal}." | Reversal |
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." | Reject, reopen, reversal, batal oleh pihak lain, naikkan presisi |
| ACC-VAL-023 | Checklist blocking gagal | "Periode belum dapat ditutup: {jumlah} item checklist wajib belum terpenuhi." | Close |
| ACC-VAL-024 | Fieldname dimensi tidak valid | "Fieldname harus huruf kecil, angka, dan garis bawah, unik, dan bukan nama yang dicadangkan." | Simpan dimensi |
| ACC-VAL-025 | Parameter terkunci | "Parameter terkunci setelah posting pertama. Presisi hanya dapat dinaikkan." | Ubah setup |
| ACC-VAL-026 | Konflik idempotency | "Idempotency key sudah dipakai dengan isi transaksi berbeda." | API |
| ACC-VAL-027 | Konfigurasi ambigu | "Aturan bertabrakan dengan aturan {kode} pada prioritas yang sama." | Simpan aturan/filter |
| ACC-VAL-028 | Lampiran tidak valid | "Tipe file atau ukuran melebihi batas ({batas})." | Unggah |
| ACC-VAL-029 | Mapping laporan tidak lengkap | "{jumlah} akun posting belum terpetakan pada definisi laporan." | Approve definisi laporan (P1) |
| ACC-VAL-030 | Tidak ada aturan approval | "Tidak ada aturan approval yang berlaku untuk voucher ini. Hubungi Finance Administrator." | Submit |
| ACC-VAL-031 | Periode sebelumnya belum ditutup | "Periode {periode sebelumnya} harus ditutup terlebih dahulu." | Close (FDD-11) |
| ACC-VAL-032 | Company belum aktif | "Company {kode} belum aktif untuk transaksi." | Simpan/submit voucher |
| ACC-VAL-033 | Project tidak ditugaskan ke PT pada tanggal posting | "Baris {n}: {project} tidak ditugaskan ke {PT} pada {tanggal}." | Submit, posting, API |
| ACC-VAL-034 | Voucher tidak seimbang per project | "Project {project}: debit {x} dan kredit {y} tidak seimbang. Seimbangkan per project atau gunakan akun Rekening antar-project." | Submit, posting |
| ACC-VAL-035 | Baris bank tanpa rekening, atau project tidak terdaftar di rekening | "Baris {n}: pilih rekening bank milik {PT}, dan pastikan {project} terdaftar sebagai pemakai rekening tersebut." | Submit, posting, API |
| ACC-VAL-036 | PT lawan wajib untuk akun antar-perusahaan | "Baris {n}: akun {kode} adalah akun antar-perusahaan. Isi PT lawan transaksi yang berbeda dari {PT}." | Submit, posting, API |
| ACC-VAL-037 | Posting membuat saldo project negatif (CFG-P05 = Ya) | "Saldo {project} di rekening {rekening} akan menjadi {saldo}. Posting diblokir oleh kebijakan grup." | Posting |
| ACC-VAL-038 | Rekonsiliasi belum dapat ditandatangani | "Rekonsiliasi {rekening} {periode} belum dapat ditandatangani: {jumlah} mutasi belum ditindaklanjuti atau selisih {z}." | Tanda tangan rekonsiliasi |
| ACC-VAL-039 | Voucher memuat akun atau rekening milik PT lain | "Baris {n}: {akun/rekening} milik {PT lain}. Satu voucher hanya untuk {PT}. Gunakan akun antar-PT (1130/2140) dan isi pasangan di PT lawan." | Simpan/submit voucher, Payment Entry, API |
| ACC-VAL-040 | Node struktur tidak berada di bawah induk yang valid | "{tipe} {node} tidak dapat berada di bawah {tipe induk} {induk}. Induk yang diizinkan: {daftar}." Contoh: "BU BU 2 tidak dapat berada di bawah PROJECT Sub BU 2.1 - Project C1. Induk yang diizinkan: ORG." (aturan R-22.7: BU → ORG; PROJECT → BU atau PROJECT) | Simpan node struktur organisasi, impor struktur |
| ACC-VAL-041 | Bahasa tidak didukung | "Bahasa {locale} tidak aktif. Pilih salah satu: {daftar}." / "Language {locale} is not enabled. Choose one of: {list}." | Simpan profil pengguna atau default tenant (FD-42) |
| ACC-VAL-042 | Akun default wajib belum diisi (padanan ERPNext *Mandatory Account Missing*) | "Akun default {peran} untuk {PT} belum diisi. Lengkapi di Default Accounts & Finance Settings (SCR-58)." | Aktifkan Company (R-03.1); transaksi yang memerlukan peran tersebut |
| ACC-VAL-043 | Akun tidak memenuhi syarat peran akun default | "Akun {akun} tidak dapat menjadi {peran}. Peran ini memerlukan akun posting aktif milik {PT} bertipe {syarat}." | Simpan akun default (SCR-58, SCR-02) |
| ACC-VAL-044 | Project baris di luar scope transaksi user (CFG-P08 = Ya, DOC-25 K26, **Usulan**) | "Baris {n}: Anda tidak dapat bertransaksi untuk {project}. Project yang Anda pegang: {daftar}." | Simpan, submit, atau posting dokumen transaksi |
| ACC-VAL-045 | Impor rekening koran ditolak (DOC-25 K58) | "Isi file ini sudah dimuat pada {tanggal}." / "Saldo tidak cocok: hasil hitung {nilai}, di file {nilai}. File mungkin terpotong." / "File memuat baris baru untuk {periode} yang sudah ditandatangani. Buka dulu rekonsiliasinya." | Simpan impor rekening koran (SCR-31) |
| ACC-VAL-046 | Impor rekening koran tidak dapat dibatalkan (DOC-25 K58) | "Isi alasan pembatalan." / "{n} baris sudah dicocokkan atau dijurnal. Batalkan pencocokannya dulu." | Batalkan impor (SCR-31) |
| ACC-VAL-047 | Pencocokan beberapa baris ditolak (DOC-25 K59) | "Total mutasi {nilai} tidak sama dengan total jurnal {nilai}. Selisih {nilai}." / "{baris} sudah dicocokkan dengan transaksi lain." | Cocokkan (SCR-31) |
| ACC-VAL-048 | Cakupan tidak diizinkan untuk role itu (DOC-25 K77) | "Role {role} hanya dapat diberikan untuk {cakupan}." | Simpan penugasan role (SCR-23) |
| ACC-VAL-049 | Tahun buku belum dapat ditutup (DOC-25 K78) | "{n} periode di tahun buku {tahun} belum ditutup." / "Tutup tahun buku {tahun sebelumnya} terlebih dahulu." / "Saldo berubah sejak pratinjau. Muat ulang pratinjau." | Tutup Tahun (SCR-15) |
| ACC-VAL-050 | Penugasan pengganti belum lengkap (DOC-25 K87) | "Isi tanggal mulai dan tanggal berakhir pengganti." / "Pengganti tidak boleh orang yang digantikan." / "{nama} tidak memegang role {role} di {unit}." | Simpan penugasan role (SCR-23) |

**Peringatan** (tidak memblokir; tampil kuning atau merah di panel peringatan):

| Kode | Kondisi | Pesan untuk pengguna | Dicek saat |
|---|---|---|---|
| ACC-WARN-001 | Saldo project di rekening bersama di bawah batas CFG-P04 | "Saldo {project} di rekening {rekening} tinggal {saldo}, di bawah batas {batas}." | Posting, daftar rekening, Ringkasan |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." | Posting, daftar rekening, Ringkasan, CL-08 |
| ACC-WARN-003 | Ada tanggal rekening koran yang belum dimuat (DOC-25 K58) | "Mutasi {rekening} dari {tanggal} sampai {tanggal} belum dimuat. Rekonsiliasi belum dapat ditandatangani." | Impor rekening koran, daftar rekening, SCR-32 |
| ACC-WARN-004 | Ada uang masuk atau keluar yang belum dikelompokkan (DOC-25 K79) | "{jumlah} transaksi senilai {nilai} belum dikelompokkan, karena akun {kode} belum punya baris arus kas." | Arus Kas (SCR-18, SCR-33) |
| ACC-WARN-005 | Saldo akhir Arus Kas berbeda dari Neraca | "Saldo akhir arus kas berbeda {selisih} dari kas dan bank di Neraca. Laporkan ke tim IT." | Arus Kas (SCR-18, SCR-33) |

**Seri OPS-VAL** (modul operasional; teks aturan lengkap di DOC-19 §5 untuk 001–014 dan DOC-18 §9 untuk 015–038; pesan untuk pengguna mengikuti pola kalimat ACC-VAL dan dirinci saat build). Pelanggaran SoD operasional memakai ACC-VAL-013; kegagalan di sisi GL meneruskan kode ACC-VAL asal lewat OPS-VAL-037.

| Rentang kode | Pokok aturan | FD | Layar |
|---|---|---|---|
| OPS-VAL-001–014 | Master data: kode/barcode unik, nonaktif bukan hapus, field kunci terkunci, konversi UOM, node grup, tipe akun default, kepemilikan PT, duplikat pihak, gudang bersaldo, pihak internal, pembatasan PT | FD-34 (007, 014 juga di semua FD transaksi) | SCR-40–SCR-45, SCR-57 |
| OPS-VAL-015–016 | Header PT + project; qty, rate, dan UOM baris | FD-35–FD-39 | SCR-46–SCR-54 |
| OPS-VAL-017 | Stok tidak cukup / saldo masa depan negatif (CFG-ST02) | FD-35, FD-36 (retur), FD-38 | SCR-48, SCR-51, SCR-53 |
| OPS-VAL-018, 021, 022, 025 | Lebih kirim, harga di bawah price list, batas kredit, dokumen pendahulu wajib | FD-35 (025 juga FD-36) | SCR-47, SCR-48, SCR-37 |
| OPS-VAL-019, 020, 023, 024, 035, 036 | Lebih terima, pencocokan tiga arah, ambang CFG-PU02, MR wajib, pemasok on hold, lampiran wajib | FD-36, FD-37 | SCR-49–SCR-52, SCR-38 |
| OPS-VAL-026–027 | Pembatalan dengan dokumen turunan aktif; dokumen Submitted tidak dapat diubah | FD-35–FD-41 | Semua dokumen operasional |
| OPS-VAL-028–031 | Gudang tidak sah, transfer tidak sah, batch/serial, tanggal posting stok | FD-38 (028, 030, 031 juga FD-35, FD-36, FD-39) | SCR-48, SCR-51, SCR-53, SCR-54 |
| OPS-VAL-032 | Opname: alasan selisih, pembekuan gudang, qty hitung | FD-39 | SCR-54 |
| OPS-VAL-033 | Akun default tidak ditemukan | FD-34, FD-40, FD-41 | Semua dokumen bernilai GL |
| OPS-VAL-034 | Retur tanpa rujukan / melebihi qty asal | FD-35, FD-36 | SCR-48, SCR-51 |
| OPS-VAL-037 | Posting GL ditolak Accounting | FD-41 | Semua dokumen bernilai GL |
| OPS-VAL-038 | Alokasi Payment Entry melebihi outstanding | FD-33, FD-37 | SCR-39 |
| OPS-VAL-042 | Voucher belum lengkap. Pesan: "Bukti {jenis} belum dilampirkan." / "Bagian yang dipindah {nilai} melebihi biaya di tagihan {batas}." | FD-43 | SCR-66 |
| OPS-VAL-047 | Baris yang tidak boleh dipindah. Pesan: "Barang stok dipindah lewat transfer, bukan lewat voucher." | FD-43 | SCR-66 |
| OPS-VAL-049 | Pesan: "Total voucher melebihi nilai tagihan. Sisanya {sisa}." | FD-43 | SCR-66 |
| OPS-VAL-050 | Pesan: "Tagihan ini belum punya voucher yang diotorisasi." / "Nilai melebihi sisa voucher {sisa}." | FD-43, FD-33 | SCR-39 |
| OPS-VAL-051 | Pesan: "Tagihan ini masih punya voucher {nomor}. Batalkan vouchernya dulu." | FD-43 | SCR-38, SCR-52 |
| OPS-VAL-052 | **Peringatan.** Pesan: "Periodenya sama dengan tagihan {nomor}, dan nomor kontraknya mirip. Pastikan bukan tagihan yang sama." | FD-37, FD-43 | SCR-52, SCR-66 |
| OPS-VAL-053 | **Peringatan.** Pesan: "Rekening pemasok berubah setelah voucher diajukan. Cocokkan dengan invoice." | FD-43 | SCR-66 |
| OPS-VAL-055 | Pesan: "Tagihan belum diverifikasi atau disetujui." | FD-43 | SCR-66 |
| OPS-VAL-058 | Unit tidak dapat di-keep atau dibooking. Pesan: "Unit {unit} baru saja dibooking." / "Proyek ini belum disetujui DBO." / "Unit {unit} sedang ditahan." | FD-45 | SCR-68 |
| OPS-VAL-059 | Syarat tahap penjualan belum terpenuhi. Pesan: "Diskon masih menunggu keputusan DBO." / "PPJB belum diperiksa Finance proyek." / "Isi nomor, tanggal, dan scan PPJB." | FD-46 | SCR-70 |
| OPS-VAL-060 | Bukti bayar diterima tanpa mutasi yang cocok, atau ditolak, tanpa alasan. Pesan: "Isi alasan: tidak ada mutasi bank yang cocok." / "Isi alasan penolakan." | FD-46 | SCR-71 |
| OPS-VAL-061 | Harga atau status unit diubah langsung setelah proyek disetujui, atau harga sudah berubah sejak diajukan. Pesan: "Harga unit hanya berubah lewat pengajuan." / "Harga {unit} sudah berubah. Perbarui pengajuan." | FD-45 | SCR-68, SCR-13 |
| OPS-VAL-062 | Pembatalan tanpa alasan atau surat batal, atau potongan melebihi uang yang diterima. Pesan: "Lampirkan surat batal." / "Potongan melebihi uang yang diterima ({nilai})." | FD-47 | SCR-72 |
| OPS-VAL-063 | Penerimaan bukti bayar dibatalkan tanpa alasan. Pesan: "Isi alasan pembatalan penerimaan." | FD-46 | SCR-71 |
| OPS-VAL-064 | **Peringatan, tidak memblokir.** Bukti bayar mirip bukti lain, atau jumlah pembagiannya melebihi nilai transfer. Pesan: "Bukti ini mirip {nomor}. Pastikan bukan bukti yang sama." / "Jumlah pembagian melebihi nilai transfer ({nilai})." | FD-46 | SCR-70, SCR-71 |
| OPS-VAL-065 | Saldo awal yang sama dimuat lagi. Pesan: "Isi file ini sudah dimuat lewat {nomor impor}." / "Faktur {nomor} milik {pihak} sudah ada di saldo awal." | FD-13 | SCR-14 |
| OPS-VAL-066 | **Peringatan, alasan wajib.** Akun dan project, atau pihak pada baris "tanpa rincian", sudah punya saldo awal. Pesan: "{akun} di {project} sudah berisi {saldo lama}. Setelah impor menjadi {hasil}. Isi alasannya." | FD-13 | SCR-14 |
| OPS-VAL-067 | Impor saldo awal dibatalkan tanpa alasan, atau dokumennya sudah dipakai di pembayaran. Pesan: "Isi alasan pembatalan." / "Batalkan dulu pembayaran {nomor}." | FD-13 | SCR-14 |
| OPS-VAL-068 | File master yang sama disimpan lagi. Pesan: "Isi file ini sudah disimpan pada {tanggal} oleh {pengguna}." | FD-34 | SCR-57 |
| OPS-VAL-069 | Baris angsuran dari satu faktur tidak cocok. Pesan: "Isi nomor angsuran yang berbeda untuk tiap baris faktur {nomor}." / "Tanggal atau nilai asli faktur {nomor} berbeda antarbaris." / "Total sisa faktur {nomor} melebihi nilai aslinya." | FD-13 | SCR-14 |
| OPS-VAL-072 | **Peringatan, tidak memblokir.** Jumlah RAB berbeda dari file aslinya, filenya belum dilampirkan, atau nilainya di bawah pemakaian. Pesan: "Jumlah RAB {jumlah} berbeda dari total file {total}. Selisih {nilai}." / "File RAB asli belum dilampirkan." / "Nilai {kategori} lebih kecil dari yang sudah terpakai ({nilai})." | FD-48 | SCR-74 |
| OPS-VAL-073 | Nilai SPK tanpa lampiran, atau diubah tanpa alasan. Pesan: "Lampirkan SPK bertanda tangan." / "Isi alasan perubahan nilai SPK." | FD-48 | SCR-74 |
| OPS-VAL-074 | Nilai pengaturan tidak sesuai jenisnya, diisi di tingkat yang tidak diizinkan, atau perubahan yang dijaga tanpa alasan. Pesan: "Isi angka 0 atau lebih." / "Pengaturan ini tidak dapat dibedakan per project." / "Isi alasan perubahan." | FD-34 | SCR-56 |
| OPS-VAL-075 | Masa berlaku tarif bertumpuk, atau tidak ada tarif yang berlaku pada tanggal pajak dokumen. Pesan: "Masa berlaku tarif ini bertumpuk dengan tarif lain." / "Belum ada tarif PPN untuk tanggal ini. Hubungi Finance." | FD-33, FD-34 | SCR-37, SCR-39, SCR-58 |
| OPS-VAL-076 | **Peringatan** PPN pembelian. Pesan: "Vendor ini belum PKP. Periksa apakah PPN memang ditagih." / "Faktur pajak belum diisi. PPN akan menjadi biaya." / "PPN berbeda dari hitungan sistem. Pastikan angkanya sama dengan faktur vendor." | FD-33 | SCR-38, SCR-52 |
| OPS-VAL-077 | Harga unit di bawah HPP anggaran (R-45.12, R-46.4, R-46.11). Pesan: "Harga {unit} di bawah HPP anggaran. Naikkan harganya." | FD-45, FD-46 | SCR-68, SCR-70 |
| OPS-VAL-078 | HPP anggaran tipe unit belum ditetapkan (R-45.13, R-46.4, R-46.11). Pesan: "HPP anggaran {tipe} belum diisi. Unit ini belum dapat dijual. Hubungi Finance proyek." | FD-45, FD-46 | SCR-68, SCR-70 |
| OPS-VAL-079 | Nomor faktur pemasok sudah ada, atau hanya berbeda huruf besar, spasi, atau jenis tanda baca (R-36.16). Pesan: "Faktur {nomor} dari {pemasok} sudah dicatat di {dokumen}." **Peringatan** bila bedanya hanya ada atau tidaknya tanda baca: "Mirip dengan faktur {nomor}. Pastikan bukan faktur yang sama." | FD-33, FD-36 | SCR-38, SCR-52 |
| OPS-VAL-080 | **Peringatan, alasan wajib:** barang di atas batas PO yang sudah dibayar (R-37.8). Pesan: "Nilai {nilai} melewati batas wajib PO {batas}. Isi alasannya. Lain kali ajukan Purchase Request dulu." | FD-37 | SCR-52 |
| OPS-VAL-081 | Bukti pajak ganti nama belum lengkap (R-46.24). Pesan: "Isi jenis dan nomor bukti pajak pembeli lama. Tanpa itu nama baru belum berlaku." | FD-46 | SCR-70 |
| OPS-VAL-082 | Ganti nama atau pindah unit tidak memenuhi syarat (R-46.25, R-46.27). Pesan: "Pilih alasan ganti nama." / "Unit tujuan harus di PT dan project yang sama." / "Unit {unit} sudah tidak tersedia." / "Ganti nama dan pindah unit tidak diizinkan di project ini." | FD-46 | SCR-70 |
| OPS-VAL-083 | Batal karena menunggak belum lengkap (R-47.13). Pesan: "Lampirkan surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirimnya." / "Isi tanggal surat peringatan terakhir." / "Alasan ini hanya untuk PPJB yang sudah ditandatangani." | FD-47 | SCR-72 |
| OPS-VAL-084 | **Peringatan** (R-47.13). Pesan: "Tunggakan tertua baru {n} hari, batasnya {batas} hari." / "Tenggat peringatan terakhir baru lewat pada {tanggal}." | FD-47 | SCR-72 |
| OPS-VAL-085 | **Peringatan** (R-45.14, R-46.4). Pesan: "Harga ini di bawah titik impas {selisih}. Penjualan ini rugi." | FD-45, FD-46 | SCR-68, SCR-70, SCR-13 |
| OPS-VAL-086 | **Peringatan** (R-45.14). Pesan: "Titik impas {tipe} belum diisi." / "Titik impas {tipe} lebih kecil dari HPP anggaran. Periksa hitungannya." / "Titik impas {tipe} lebih besar dari harga terendah. Periksa hitungannya." | FD-45 | SCR-69 |
| OPS-VAL-087 | Perpanjangan ditolak (R-45.17). Pesan: "Masa {keep/booking} unit {unit} sudah pernah diperpanjang." / "Isi alasan perpanjangan." | FD-45 | SCR-68, SCR-70 |
| OPS-VAL-089 | Jenis produk belum boleh dijual (R-45.18). Pesan: "{Kavling tanpa rumah/Petak makam} belum dapat dijual di project ini. Tunggu jawaban Legal." | FD-45 | SCR-68, SCR-69 |
| OPS-VAL-090 | **Peringatan** (R-46.28). Pesan: "Uang masuk {persen}% dari harga, sedangkan syarat PPJB belum lengkap. Batasnya {P-15}%." | FD-46 | SCR-70, SCR-71 |
| OPS-VAL-091 | **Peringatan** (R-46.30). Pesan: "Jadwal diperpanjang dan harga naik {selisih}. Perpanjangan seharusnya memakai harga tetap." | FD-46 | SCR-70, SCR-13 |
| OPS-VAL-070, OPS-VAL-088 | **Peringatan** tagihan kontraktor (R-43.12). Pesan: "Total tagihan SPK {nomor} lebih {selisih} dari nilai SPK. Isi alasannya." / "Nilai SPK {nomor} belum dicatat." / "Pencatat nilai SPK sama dengan pembuat tagihan." | FD-37, FD-43 | SCR-52, SCR-66 |
| OPS-VAL-092 | **Peringatan** (R-43.6). Pesan: "Bukti {jenis} belum diunggah sejak dibayar {tanggal}." | FD-43 | SCR-66 |
| OPS-VAL-093 | Voucher yang dipilih tidak dapat digabung (R-43.7). Pesan: "PT, project, penerima, dan rekening tujuan harus sama. Buat pembayaran terpisah." | FD-43 | SCR-66, SCR-39 |
| OPS-VAL-094 | Berkas pembeli berjalan tidak dapat diajukan (R-13.17). Pesan: "Unit {unit}: jumlah angsuran {jumlah} tidak sama dengan harga {harga}." / "Unit {unit}, angsuran {ke}: yang dibayar melebihi tagihan." / "Unit {unit} sudah punya pembeli aktif." / "Unit {unit}: isi nomor dan tanggal PPJB." | FD-13 | SCR-14 |
| OPS-VAL-095 | **Peringatan, alasan wajib** (R-13.18). Pesan: "Uang pembeli {project} {jumlah}, saldo {akun} {saldo}. Selisih {selisih}. Isi alasannya." | FD-13 | SCR-14 |

## 7. Notifikasi

| Event | Penerima | Kanal |
|---|---|---|
| Voucher masuk antrean approval | User dengan role approver step aktif | In-app (email opsional, FDD-06) |
| Voucher ditolak | Pembuat | In-app |
| Versi alur persetujuan diajukan, disetujui, atau dikembalikan (SCR-59) | Diajukan: CONTROLLER; hasilnya: pengaju | In-app |
| Perubahan pengaturan operasional yang dijaga diajukan, disetujui, atau ditolak (SCR-56) | Diajukan: CONTROLLER; hasilnya: pengaju | In-app |
| Voucher Pengeluaran menunggu, dikembalikan, ditolak, atau diajukan batal (SCR-66) | Menunggu: pemegang langkahnya; hasilnya: pembuat | In-app |
| Perubahan jenis biaya diajukan, disetujui, atau ditolak (SCR-67) | Diajukan: CONTROLLER; hasilnya: pengaju | In-app |
| Dokumen menunggu di langkah wajib tanpa pemegang (BR-WF-13) | FIN_ADMIN, TENANT_ADMIN | In-app |
| Voucher APPROVED menunggu posting | Pembuat dan pemegang `voucher.post` | In-app |
| Posting gagal teknis | Pengguna yang memposting | In-app + correlation ID |
| Provisioning dimensi selesai/gagal | Pembuat dimensi | In-app |
| Pesan integrasi TECHNICAL_FAILURE/QUARANTINED melebihi ambang | FIN_ADMIN, CONTROLLER | In-app (email menunggu GAP-05, CFG-N04) |
| Periode ditutup/dibuka kembali | ACCOUNTANT, APPROVER, CONTROLLER Company | In-app |
| Ekspor selesai | Peminta | In-app |
| Permintaan akses dukungan | TENANT_ADMIN | In-app (email menunggu GAP-05, CFG-N04) |
| Saldo project mendekati negatif / negatif (ACC-WARN-001/002) | GROUP_TREASURY, Finance PT terkait, PROJECT_FINANCE project terkait | In-app (email untuk saldo negatif menunggu GAP-05, CFG-N04) |
| Rekonsiliasi siap ditandatangani | Pemegang `bank.reconciliation.sign` selain penyiap (bila SOD-09 aktif) | In-app |
| Draft jurnal dari rekening koran menunggu posting (CFG-P01 = `PREPARE`) | Finance PT terkait | In-app |
| PT baru diinisiasi / ditugaskan ke project | FIN_ADMIN, GROUP_TREASURY, PROJECT_FINANCE project terkait | In-app |
| Impor rekening koran selesai | Pengimpor | In-app |

## 8. Status dan pemicu transisi

| Objek | Transisi | Pemicu | Permission |
|---|---|---|---|
| Voucher | DRAFT → SUBMITTED | Submit | voucher.submit |
| | SUBMITTED → APPROVED / REJECTED | Approve/Reject step terakhir | voucher.approve |
| | APPROVED → POSTED | Posting (manual atau auto-post) | voucher.post / sistem |
| | DRAFT/REJECTED → CANCELLED | Batalkan | pembuat / voucher.cancel_any |
| | REJECTED → DRAFT | Revisi | pembuat |
| | POSTED → REVERSED | Reversal POSTED | voucher.reverse + voucher.post |
| Periode | OPEN → CLOSED | Tutup Periode | period.close |
| | CLOSED → OPEN | Buka Kembali | period.reopen |
| Tahun buku | OPEN → CLOSED | Tutup Tahun, bersama posting jurnal penutup (P1) | period.close |
| | CLOSED → OPEN | Buka Kembali pada salah satu periodenya | period.reopen |
| Initial setup | DRAFT → COMPLETED | Selesaikan Setup | setup.manage |
| Impor saldo awal | UPLOADED → VALIDATED/INVALID → PENDING_APPROVAL → APPROVED → POSTED / REJECTED | Preview, Ajukan, Approve | opening_balance.import / .approve |
| Dimensi | PENDING → PROVISIONED / FAILED | Sistem | dimension.manage |
| Baris rekening koran | UNMATCHED → MATCHED | Pencocokan otomatis/manual atau jurnal dari baris | bank.reconcile |
| | UNMATCHED → IGNORED | Tandai abaikan (alasan wajib) | bank.reconcile |
| | MATCHED → UNMATCHED | Batalkan pencocokan (alasan wajib, rekonsiliasi belum SIGNED) | bank.reconcile |
| Rekonsiliasi bank | DRAFT → SIGNED | Tandatangani (R-27.1–R-27.3) | bank.reconciliation.sign |
| | SIGNED → DRAFT | Buka kembali (alasan wajib, periode PT masih OPEN) | bank.reconciliation.sign |
| Penugasan PT–Project | ACTIVE → ENDED | Akhiri penugasan (`valid_to`) | pt_assignment.manage |

Diagram state lengkap: `Model-Data-Accounting_DOC-06.md` §7.

## 9. Alur proses dan swimlane

| Swimlane | Proses | FD terkait |
|---|---|---|
| SWL-01 | Siklus bulanan end-to-end | Semua |
| SWL-02 | Posting voucher manual | FD-08–FD-10 |
| SWL-03 | Initial setup dan aktivasi pembukuan | FD-02–FD-07 |
| SWL-04 | Penambahan Accounting Dimension | FD-06 |
| SWL-05 | Transaksi modul operasional ERP ke GL | FD-17 |
| SWL-06 | Koreksi dan reversal | FD-11 |
| SWL-07 | Impor saldo awal | FD-13 |
| SWL-08 | Tutup dan reopen periode | FD-14 |
| SWL-09 | Pelaporan, drill-down, dan ekspor | FD-15, FD-16 |
| SWL-10 | Penanganan pesan gagal dan rekonsiliasi | FD-18 |
| SWL-11 | Pengelolaan user dan role | FD-19 |
| SWL-12 | Akses dukungan platform | FD-20 |
| SWL-13 | Rekonsiliasi bank tingkat Organisasi | FD-26, FD-27 |
| SWL-14 | Inisiasi PT untuk project baru | FD-22, FD-23 |
| SWL-15 | Pemindahan dana antar-project dan pemantauan saldo | FD-25 |

Seluruh swimlane terdapat pada `Diagram-Sistem-Lengkap_DOC-07.md` §3.

## 10. Kebutuhan nonfungsional pada tingkat fungsi

| NFR | Penerapan fungsional |
|---|---|
| NFR-001/002 | Menu dan data difilter scope; akses langsung ditolak (FD-01, §4.1) |
| NFR-003 | Audit untuk aksi sensitif dan perubahan konfigurasi (DP-07, FD-21) |
| NFR-004 | Posting atomik dan idempotent (FD-10, FD-17) |
| NFR-006 | Target P95 layar baca ≤ 2 detik dan posting voucher sederhana ≤ 3 detik; laporan besar dialihkan ke ekspor (R-15.2) |
| NFR-008 | Total laporan konsisten dengan GL; Analisis Dimensi dapat direkonsiliasi ke Trial Balance |
| NFR-013 | Correlation ID tampil pada error teknis dan di Integration Monitor |
| NFR-014 | Panel validasi dengan kode, baris, field, tindakan (§4.2, §6) |
| NFR-015 | Format locale untuk tampilan; nilai tersimpan sesuai presisi setup; bahasa antarmuka FD-42 |
| NFR-019 | Cakupan terjemahan kunci P0 100% untuk `en-US` dan `id-ID`, tanpa teks hard-coded, tata letak tahan teks lebih panjang (FD-42 R-42.1, R-42.6) |
| NFR-016 | Dimensi baru tanpa rilis (FD-06) |
| NFR-017 | Filter scope ORG_UNIT diterapkan di server untuk layar, API, ekspor, dan job; deny-by-default (R-28.2, R-26.6) |
| NFR-018 | Laporan tingkat Organisasi memakai saldo agregat per project dan memenuhi target NFR-006, atau dialihkan ke ekspor (R-28.7) |

## 11. Keterlacakan

| FR | FD | Layar | Area UAT | SOP |
|---|---|---|---|---|
| FR-001–FR-003 | FD-01, FD-19 | SCR-23 | UAT-TEN | SOP-18 |
| FR-004 | FD-19, FD-21 | SCR-23, SCR-25 | UAT-TEN, UAT-AUD | SOP-18, SOP-20 |
| FR-005 | FD-20 | SCR-24 | UAT-TEN | SOP-19 |
| FR-006 | FD-03 | SCR-02, SCR-03 | UAT-SET | SOP-01 |
| FR-007–FR-008 | FD-04 | SCR-04 | UAT-MST | SOP-02 |
| FR-009 | FD-05 | SCR-05 | UAT-MST | SOP-02 |
| FR-010–FR-013, FR-038 | FD-06 | SCR-06, SCR-07 | UAT-DIM | SOP-03 |
| FR-014 | FD-07, FD-08 | SCR-11, SCR-12 | UAT-VCH | SOP-05 |
| FR-015–FR-016 | FD-08, FD-10 | SCR-12 | UAT-VCH | SOP-05 |
| FR-017–FR-018, FR-022 | FD-09, FD-49 | SCR-13, SCR-59 | UAT-APR | SOP-06, SOP-39 |
| FR-WF-001–FR-WF-007, FR-WF-019, FR-WF-027, FR-WF-028 (DOC-24) | FD-49 | SCR-59 | UAT-APR | SOP-39 |
| FR-WF-008–FR-WF-015, FR-WF-017, FR-WF-018, FR-WF-029 (DOC-24) | FD-09 | SCR-13 dan layar dokumen | UAT-APR | SOP-06 |
| FR-019–FR-020 | FD-10 | SCR-12 | UAT-PST | SOP-07 |
| FR-021 | FD-11 | SCR-12 | UAT-PST | SOP-08 |
| FR-023 | FD-12 | SCR-12 | UAT-VCH | SOP-05 |
| FR-024–FR-025, FR-027 | FD-14 | SCR-10, SCR-15 | UAT-CLS | SOP-10, SOP-11 |
| FR-026 | FD-13 | SCR-14 | UAT-OB | SOP-09 |
| FR-028–FR-031 | FD-15 | SCR-16–SCR-19 | UAT-RPT | SOP-12 |
| FR-032 | FD-16 | SCR-20 | UAT-RPT | SOP-13 |
| FR-033–FR-035 | FD-17, FD-18 | SCR-21 | UAT-INT | SOP-14 |
| FR-036 | FD-18 | SCR-22 | UAT-INT | SOP-15 |
| FR-037 | FD-02 | SCR-01 | UAT-SET | SOP-01 |
| FR-039 | FD-07 | SCR-08 | UAT-NUM | SOP-04 |
| FR-040 | FD-22 (R-22.7–R-22.9, revisi v0.5) | SCR-27 | UAT-ORG | SOP-25 |
| FR-041 | FD-22 | SCR-28 | UAT-ORG | SOP-23 |
| FR-042 | FD-08 (R-08.5, R-08.6), FD-22 | SCR-12 | UAT-VCH, UAT-ORG | SOP-05, SOP-24 |
| FR-043 | FD-28 | SCR-33, SCR-16–SCR-19 | UAT-RPT, UAT-ORG | SOP-12 |
| FR-044 | FD-28, FD-19 | SCR-33, SCR-23 | UAT-TEN, UAT-ORG | SOP-18 |
| FR-045 | FD-25 | SCR-30 | UAT-BNK | SOP-21 |
| FR-046 | FD-26 | SCR-31 | UAT-BNK | SOP-21 |
| FR-047 | FD-27, FD-14 (CL-07) | SCR-32, SCR-15 | UAT-BNK, UAT-CLS | SOP-21, SOP-10 |
| FR-048 | FD-08 (R-08.8), FD-17, FD-28 | SCR-12, SCR-33 | UAT-VCH, UAT-RPT | SOP-05 |
| FR-049 | FD-23 | SCR-34 | UAT-ORG | SOP-23 |
| FR-050 | FD-25 (R-25.2) | SCR-30 | UAT-BNK | SOP-22 |
| FR-051 | FD-25 (R-25.3, R-25.4) | SCR-30, SCR-33 | UAT-BNK | SOP-22 |
| FR-052 | FD-24 | SCR-29 | UAT-SET | SOP-21, SOP-23 |
| FR-053 | FD-29 | SCR-35 | UAT-RPT, UAT-ORG | SOP-12 |
| FR-054 | FD-29 (R-29.7) | SCR-35 | UAT-RPT | SOP-12 |
| FR-055 | FD-29 (R-29.3, R-29.4), FD-26 | SCR-35, SCR-31 | UAT-BNK | SOP-21 |
| FR-056 | FD-30, FD-08 (R-08.9, R-08.10) | SCR-12 | UAT-VCH | SOP-26 |
| FR-057 | FD-31, FD-04 | SCR-04 | UAT-MST, UAT-RPT | SOP-12 |
| FR-058 | FD-32 | SCR-36, SCR-12 | UAT-VCH | SOP-26 |
| FR-059 | FD-33 | SCR-37, SCR-38, SCR-39 | UAT-VCH, UAT-BNK | SOP-29 (PI/PE pembelian), SOP-28 (SI/PE penjualan); OQ-IKG-06 ditutup (D-OPS-07) |
| FR-060–FR-063 | FD-42 | Semua layar (§4.0); pemilih bahasa §4.2; SCR-01, SCR-23 | UAT-L10N | SOP-33 |
| FR-064 (P1) | FD-42 (R-42.9) | SCR-04, SCR-40, SCR-41 | UAT-L10N | SOP-33 |
| FR-065 (P1) | FD-42 (R-42.10) | SCR-42, SCR-43; cetak SCR-46–SCR-48, SCR-50, SCR-37 | UAT-L10N | SOP-33 |
| FR-066 (P1) | FD-14 (R-14.5, R-14.7–R-14.12), FD-15 (R-15.4, R-15.5) | SCR-15, SCR-18 | UAT-CLS, UAT-RPT | SOP-40 |
| FR-067 | FD-15 (R-15.6–R-15.14), FD-04 (R-04.9), FD-28 | SCR-18, SCR-33, SCR-04 | UAT-RPT | SOP-12 |
| FR-MD-001–FR-MD-005, FR-MD-007–FR-MD-009 (DOC-18) | FD-34 | SCR-40–SCR-45, SCR-56, SCR-57 | UAT-OPS | SOP-27 |
| FR-MD-006 (saldo awal stok) | FD-39 (R-39.7), FD-13 | SCR-54 | UAT-OPS, UAT-OB | SOP-32, SOP-09 |
| FR-MD-010 (biaya awal unit) | FD-13 (R-13.5) | SCR-14 | UAT-OB | SOP-09 |
| FR-MD-011 (saldo awal rinci) | FD-13 (R-13.7, R-13.8, R-13.12, R-13.13) | SCR-14 | UAT-OB | SOP-09 |
| FR-MD-012 (impor ganda dan pembatalan impor) | FD-13 (R-13.4, R-13.9–R-13.11) | SCR-14 | UAT-OB | SOP-09 |
| FR-MD-013 (pengaturan operasional) | FD-34 (R-34.17–R-34.21, R-34.23–R-34.25) | SCR-56 | UAT-OPS | SOP-27 |
| FR-MD-014, FR-PU-034 (tarif pajak dan PPN pembelian) | FD-33 (R-33.10, R-33.11), FD-34 (R-34.22) | SCR-38, SCR-58 | UAT-OPS | SOP-27, SOP-29 |
| FR-PROP-09, 31, 35 (Property Modul 01) | FD-45 | SCR-68, SCR-69, SCR-13 | UAT-PROP | SOP-35 |
| FR-PROP-03, 21–23 | FD-46 | SCR-70, SCR-71 | UAT-PROP, UAT-BNK | SOP-35 |
| FR-PROP-25, 30, 42 | FD-47 | SCR-72, SCR-73, SCR-39 | UAT-PROP, UAT-RPT | SOP-35 |
| FR-PROP-42 (memuat data) | FD-13, FD-34 | SCR-14, SCR-57 | UAT-OB, UAT-PROP | SOP-09 |
| FR-SL-001–FR-SL-005, FR-SL-007, FR-SL-008, FR-SL-010, FR-SL-012–FR-SL-015 | FD-35 | SCR-46, SCR-47, SCR-48 | UAT-OPS | SOP-28 |
| FR-SL-006, FR-SL-009, FR-SL-011 | FD-33, FD-35 | SCR-37, SCR-39 | UAT-OPS, UAT-BNK | SOP-28 |
| FR-PU-001–FR-PU-009, FR-PU-014, FR-PU-015 | FD-36 | SCR-49, SCR-50, SCR-51 | UAT-OPS | SOP-29 |
| FR-PU-010, FR-PU-011, FR-PU-013 | FD-33, FD-36, FD-43 | SCR-38, SCR-39, SCR-66 | UAT-OPS, UAT-BNK | SOP-29 |
| FR-PU-012 | FD-37 | SCR-52, SCR-39 | UAT-OPS | SOP-30 |
| FR-PU-021, FR-PU-031 | FD-43, FD-44, FD-37 | SCR-66, SCR-67, SCR-52 | UAT-OPS | SOP-41, SOP-30 |
| FR-PU-030 (P1), FR-PU-032 | FD-48, FD-36 (R-36.14) | SCR-74, SCR-49, SCR-50 | UAT-OPS | SOP-38 |
| FR-ST-001 | FD-34 (R-34.10) | SCR-45 | UAT-OPS | SOP-27 |
| FR-ST-002–FR-ST-008, FR-ST-011, FR-ST-014, FR-ST-016 | FD-38, FD-40 (R-40.3) | SCR-53, SCR-55 | UAT-OPS | SOP-31 |
| FR-ST-009, FR-ST-010 | FD-39 | SCR-54 | UAT-OPS | SOP-32 |
| FR-ST-012, FR-ST-015 | FD-35 (R-35.8), FD-36 (R-36.6), FD-40 (R-40.1) | SCR-48, SCR-51, SCR-53 | UAT-OPS | SOP-31 |
| FR-ST-013 (pesan ulang otomatis) | FD-34 (Item Reorder), FD-36 | SCR-45, SCR-49 | UAT-OPS | SOP-29 |
| FR-IN-001–FR-IN-003, FR-IN-005–FR-IN-012 | FD-40 | SCR-55 | UAT-OPS, UAT-RPT | SOP-31, SOP-12 |
| FR-IN-004 (persediaan perpetual ke GL) | FD-41 | SCR-21, SCR-22, SCR-55 | UAT-OPS, UAT-INT | SOP-14, SOP-15 |

Kode area `UAT-OPS` (modul operasional) adalah usulan untuk `UAT-Test-Scripts.md` yang masih ditunda; pemecahan per modul (mis. master, penjualan, pembelian, stok) **Perlu konfirmasi** saat skrip UAT disusun.

**Daftar SOP** (rincian pada `SOP-dan-Panduan-Pengguna_DOC-11.md`):

| SOP | Judul | Pelaksana utama |
|---|---|---|
| SOP-01 | Initial setup, Company, fiscal year, dan periode | Finance Administrator |
| SOP-02 | Pengelolaan COA dan Cost Center | Finance Administrator |
| SOP-03 | Pengelolaan Accounting Dimension dan filter | Finance Administrator |
| SOP-04 | Pengaturan tipe voucher dan series penomoran | Finance Administrator |
| SOP-05 | Membuat dan mengajukan jurnal umum | Accountant |
| SOP-06 | Menyetujui atau menolak voucher | Approver |
| SOP-07 | Memposting voucher | Accountant / Approver |
| SOP-08 | Koreksi dan reversal voucher | Accountant |
| SOP-09 | Impor saldo awal | Finance Administrator, Controller |
| SOP-10 | Tutup buku bulanan | Controller |
| SOP-11 | Membuka kembali periode | Controller |
| SOP-12 | Menjalankan laporan dan drill-down | Accountant, Finance Manager, Auditor |
| SOP-13 | Ekspor laporan | Pengguna laporan |
| SOP-14 | Monitoring dan penanganan pesan integrasi | Finance Administrator |
| SOP-15 | Rekonsiliasi transaksi sumber | Controller |
| SOP-16 | Penanganan error validasi (panduan pesan ACC-VAL) | Semua pengguna |
| SOP-17 | Kalender tutup buku bulanan | Controller |
| SOP-18 | Pengelolaan user, role, dan review akses | Tenant Administrator |
| SOP-19 | Persetujuan akses dukungan platform | Tenant Administrator |
| SOP-20 | Review audit trail | Auditor, Controller |
| SOP-21 | Rekonsiliasi bank dan rekening koran | Treasury Grup (GROUP_TREASURY) |
| SOP-22 | Pemindahan dana antar-project dan pemantauan saldo project | Accountant PT, Treasury Grup |
| SOP-23 | Inisiasi PT dan penugasan project baru | Finance Administrator (scope Organisasi) |
| SOP-24 | Alokasi biaya bersama PT | Accountant PT |
| SOP-25 | Perubahan struktur organisasi | Finance Administrator (scope Organisasi) |
| SOP-26 | Jurnal antar-PT dan template jurnal | Accountant (termasuk Accountant grup), Finance Manager |
| SOP-27 | Pengelolaan master data operasional | Pengelola master (ITEM_MANAGER, SALES/PURCHASE_MASTER_MANAGER), Finance Administrator |
| SOP-28 | Penjualan | Staf/Supervisor Lokasi (Sales Manager), Staf Gudang, Accountant |
| SOP-29 | Pembelian | Pemohon, Purchasing, Staf Gudang, Accountant |
| SOP-30 | Belanja langsung | Pembelanja, Kepala Procurement atau SPV dan DBO, Finance (pembuat voucher), Accountant, APPROVER (otorisasi voucher) |
| SOP-31 | Penerimaan dan mutasi stok | Staf/Kepala Gudang |
| SOP-32 | Opname dan penyesuaian stok | Kepala Gudang, Staf Gudang, Controller |
| SOP-39 | Mengubah alur persetujuan | Finance Administrator, Finance Controller |
| SOP-40 | Tutup tahun buku | Controller, Accountant |

## 12. Gap, asumsi, dan isu terbuka

| ID | Isu | Rekomendasi | Status |
|---|---|---|---|
| GAP-01 | ~~Tidak ada FR untuk jurnal penutup akhir tahun (laba rugi ke laba ditahan, pola ERPNext *Period Closing Voucher*).~~ | **Diputuskan 17 Des 2026 (DOC-25 K12) dan dirinci 30 Des 2026 (K78):** sistem menyusun jurnal penutup, Controller memeriksa lalu memposting. | **Ditutup.** FR-066 (P1); FD-14 R-14.5, R-14.7–R-14.12. Dibangun setelah go-live, sebelum Desember 2027 |
| GAP-02 | FDD-01 membutuhkan atribut `auto_post_after_approval` pada tipe voucher; FDD-11 dan FDD-05 membutuhkan atribut kebijakan. | Tambahkan ke ERD (VOUCHER_TYPE, ACCOUNTING_POLICY). | Diterapkan di ERD v0.2 |
| GAP-03 | Jurnal berulang dan template jurnal tidak ada di kebutuhan. | Template jurnal masuk cakupan lewat FR-058 dan FD-32 (v0.4). Jurnal berulang otomatis tetap dievaluasi untuk P2. | Ditutup sebagian (v0.4) |
| GAP-04 | Laporan multi-Company dan konsolidasi di luar cakupan (FDD-10). | Laporan manajemen lintas PT masuk cakupan lewat FD-28 dan FDD-10 revisi. Konsolidasi statutory dan eliminasi antar-PT tetap fase berikutnya (D-ORG-04); penanda PT lawan sudah dicatat sejak awal (D-ORG-08). | Ditutup sebagian (v0.2) |
| GAP-05 | Kanal email notifikasi bergantung layanan platform. | Konfirmasi dengan tim Platform. | Open |
| GAP-06 | Daftar master yang boleh menjadi referensi dimensi (QD-009). | Tetapkan di workshop dimensi; isi CFG-F. | Open — Finance + Data Owner |
| GAP-07 | Kontrak data pembanding rekonsiliasi per modul operasional ERP. | Sepakati per modul. | Open — Pemilik modul operasional ERP |
| GAP-08 | Impor COA mandiri oleh pengguna. | Baseline via tim implementasi; evaluasi P1. | Open |
| GAP-09 | Format rekening koran berbeda per bank; impor dimulai dari CSV (D-ORG-09). Format MT940/API bank belum dirinci. | Kumpulkan contoh file per bank di CFG-Q05; evaluasi MT940/API di P2. | Open — Treasury Grup |
| GAP-10 | Dasar alokasi biaya bersama PT ke project (project "Umum" + alokasi bulanan) belum punya mekanisme otomatis. | Dasar alokasi: persentase per project yang diisi Finance, total 100%, dengan tanggal mulai berlaku (**diputuskan** 17 Des 2026, DOC-25 K18). Voucher alokasi manual di SOP-24; alokasi otomatis dievaluasi di P2. | Dasar diputuskan; otomatisasi P2 |
| GAP-11 | Laporan operasional penjualan, pembelian, dan persetujuan (RPT-OPS-04–10, 12, 13, 18) belum punya kode layar; hanya laporan stok yang memakai SCR-55. | Tetapkan satu layar laporan operasional generik atau layar per modul. | Open — Product Owner |
| GAP-12 | Pemegang `group_param.manage`, `bank_account.manage`, dan `bank.internal_transfer` berbeda: §3.3 memberikannya ke FIN_ADMIN/ACCOUNTANT, Workbook CFG-J memberikannya ke GROUP_TREASURY (berlabel "Ditetapkan 7 Des 2026"). | **Diputuskan 17 Des 2026 (DOC-25 K8):** ketiganya tugas departemen Finance. Default mengikuti §3.3: `FIN_ADMIN` untuk rekening dan parameter grup, `ACCOUNTANT` untuk pemindahan dana (pembagian role **Usulan**). Workbook diselaraskan. | Ditutup 17 Des 2026 |
| R-30.2 / approval PT lawan | Apakah voucher pasangan antar-PT perlu approval PT lawan? | Tidak; diposting otomatis, terlihat di buku PT lawan, dibatalkan berpasangan (D-ORG-18). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| PR-GL | Perlakuan GL Purchase Receipt (catatan "Perlu konfirmasi" FD-33 v0.5). | PR barang D 1150 / K 2150; aset D 1210 / K 2155 (D-OPS-06, R-33.8). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-01 | Project E1 tampil dua kali (Sub BU 3.1 dan langsung di BU 5). | Dua project dengan kode berbeda (R-22.9). | Ditutup — bagan struktur stakeholder (REF-03) |
| OQ-IKG-02 | Sub-project tingkat 5: punya PT sendiri? | Sub-project = project anak; PT ditugaskan ke sub-project bila sudah ada (R-22.7). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-03 | Nama node ganda (E1, H2, K1, M1, M2). | Akhiran pembeda nama dipertahankan. | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-04 | Unit tanpa PT (H1, J1, K1 dan sub-project-nya, M1, M2, Sub BU 4.3/6.2/7.1). | Tampil dengan tanda "belum ada PT"; tidak dapat dipakai di jurnal sampai ada penugasan. | Ditutup — bagan struktur (REF-03) |
| OQ-IKG-07 | Project K1 bergaris ke Sub BU 6.1 dan 6.2 di bagan. | Satu induk (R-22.9): K1 langsung di BU 6 dengan nama "Sub BU 6.1/6.2 - Project K1". | Ditutup — D-ORG-16 (5 Des 2026) |
| OQ-IKG-08 | Kotak "Project" di tingkat 5 bagan berwarna PT. | Kotak "Project" tingkat 5 = sub-project tanpa PT (R-22.7). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-09 | Garis ke tingkat 5 bagan tumpang-tindih. | Disengaja: PT–Project many-to-many (A-ORG-05). Penugasan dibaca dari garis bagan (`Penyelarasan-Mockup_DOC-16.md` §4.1); daftar final di CFG-Q02. | Ditutup — konfirmasi stakeholder 3 Des 2026 |
| OQ-IKG-10 | Apakah laporan tetap perlu subtotal per kelompok "Sub BU" setelah tingkat Sub BU dihapus (D-ORG-16)? | Tanpa subtotal kelompok "Sub BU"; atribut `project_group` tidak dibuat. Pengelompokan tetap terbaca dari nama project (D-ORG-16). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-11 | Apakah sub-project (D1, H2, J1, K1.1, L1, N1, dll.) tetap dipakai? | Sub-project tetap dipakai (D-ORG-12); rollup ke project induk (R-22.8). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-05 | Tarif dan dasar pengenaan PPN faktur grup. | Tarif PPN = parameter CFG-P07, default 11%; nilai efektif dapat diubah tim pajak tanpa perubahan sistem (R-33.2). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| OQ-IKG-06 | Kepemilikan Sales Invoice, Purchase Invoice, Payment Entry. | SI/PI/PE milik modul Accounting; Quotation/SO/DN milik Sales/Stock; MR/PO/PR milik Purchase/Stock (D-OPS-07, R-33.6). | Ditutup — **Ditetapkan (7 Des 2026, penerapan usulan)** |

**Asumsi:** AS-01 seluruh pengguna login lewat aplikasi (DOC-25 K51); AS-02 satu Company aktif per sesi untuk transaksi, laporan dapat memilih node struktur organisasi (FDD-10 revisi); AS-03 single-currency; AS-04 bahasa UI Inggris dan Indonesia — **ditutup 8 Des 2026**: multi-bahasa `en-US`/`id-ID` dengan bahasa sumber Inggris (FD-42); AS-05 desain visual mengikuti design system platform; AS-06 seluruh organisasi berada dalam satu tenant dengan COA grup seragam (D-ORG-09).

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | Versi awal: peran dan otorisasi, navigasi, SCR-01–SCR-26, FD-01–FD-21, ACC-VAL-001–032, notifikasi, transisi, keterlacakan, gap. |
| 0.2 | 1 Desember 2026 | Struktur organisasi berjenjang (`Struktur-Organisasi_DOC-13.md` v1.0): ruang lingkup rekonsiliasi bank dan laporan manajemen lintas PT; keputusan D-ORG-01–09; FDD-10 direvisi (node switcher). Role `GROUP_TREASURY`, `BU_HEAD`, `SUB_BU_CONTROLLER`, `PROJECT_FINANCE`; 9 permission baru; SOD-08, SOD-09. Layar SCR-27–SCR-34. FD-22–FD-28 baru; revisi FD-03 (R-03.5), FD-08 (R-08.5–R-08.8), FD-14 (CL-07 otomatis, CL-08, R-14.6), FD-17 (project, rekening, PT lawan). ACC-VAL-033–038 dan ACC-WARN-001/002. Notifikasi, transisi, swimlane SWL-13–15, NFR-017/018, keterlacakan FR-040–FR-052, SOP-21–SOP-25, area UAT `ORG` dan `BNK`. GAP-04 ditutup sebagian; GAP-09, GAP-10 baru. |
| 0.3 | 2 Desember 2026 | Keputusan D-ORG-10 (monolith custom, ERPNext/Odoo sebagai acuan perilaku, modul inti ERP di core yang sama) dan D-ORG-11 (koreksi dashboard, `Analisis-Dashboard-Grup_DOC-15.md` v1.0). Prinsip DP-08. Menu Dashboard dan layar SCR-35. FD-29 Dashboard Konsol Grup (R-29.1–R-29.15). Keterlacakan FR-053–FR-055. |
| 0.4 | 3 Desember 2026 | Penyelarasan mockup kedua (`Penyelarasan-Mockup_DOC-16.md` v1.0): istilah BDO diganti Sub BU; D-ORG-12–15; role Accountant grup (voucher tetap per PT); menu SCR-36–39, SCR-04 dan SCR-12 diperluas; FD-04 (COA tunggal grup, R-04.6–R-04.8), FD-08 (jenis entri, template, R-08.9–R-08.10), FD-22 (hierarki fleksibel, R-22.7–R-22.9); FD baru FD-30–FD-33; ACC-VAL-039/040; keterlacakan FR-056–FR-059 dan SOP-26; GAP-03 ditutup sebagian; OQ-IKG-01–06. |
| 0.4.1 | 3 Desember 2026 | Struktur mengikuti bagan stakeholder (`Penyelarasan-Mockup_DOC-16.md` v1.1): R-22.9 diperbarui (Sub BU kosong diizinkan), OQ-IKG-01 dan 04 ditutup, OQ-IKG-07–09 ditambahkan. |
| 0.4.2 | 3 Desember 2026 | OQ-IKG-09 ditutup: PT–Project many-to-many dikonfirmasi stakeholder (`Penyelarasan-Mockup_DOC-16.md` v1.2). |
| 0.5 | 5 Desember 2026 | Keputusan D-ORG-16 (`Penyelarasan-Mockup_DOC-16.md` v1.3): tingkat Sub BU dihapus, struktur Organisasi → BU → Project (→ sub-project), pengelompokan dicatat di nama project ("Sub BU 2.1 - Project C1"). `unit_type` ORG/BU/PROJECT; R-22.4, R-22.7, R-22.9 direvisi; ACC-VAL-040 diberi contoh. Role `SUB_BU_CONTROLLER` dihapus dari katalog role, matriks permission, dan FD-29 (pengawas beberapa project = `PROJECT_FINANCE` dengan beberapa scope). Ruang lingkup, §2.1, D-ORG-01/12 (catatan), FDD-10, `org.manage`, menu SCR-27, node switcher, R-26.6, FD-28 (tanpa subtotal Sub BU), FD-29 (pohon dan Buku Besar), FD-31 (slicer) disesuaikan. OQ-IKG-07 ditutup; OQ-IKG-10–11 ditambahkan. |
| 0.6 | 7 Desember 2026 | Penerapan usulan 7 Des 2026 dan integrasi modul operasional (DOC-18, DOC-19, DOC-20 v0.2). **Tahap 1:** keputusan D-ORG-17 (PT sebagai dimensi laporan otomatis, R-31.7) dan D-ORG-18 (pasangan antar-PT tanpa approval PT lawan, R-30.2) serta D-OPS-01–D-OPS-10 dan FDD-01–FDD-12 berstatus **Ditetapkan (7 Des 2026, penerapan usulan)**; role operasional (SALES/PURCHASE/STOCK/ITEM/master manager), 21 permission operasional, dan OPS-SOD-01–08 di §3; menu SCR-40–SCR-57 di §4.1; FD-33 diselaraskan (R-33.6, R-33.7: PR barang D 1150 / K 2150, aset D 1210 / K 2155); penutupan OQ-IKG-02, 03, 05, 06, 08, 10, 11 dan catatan PR-GL; akun 2150, 2155, 3900 (saldo awal stok). **Tahap 2:** FD-34–FD-41 (master data operasional, penjualan, pembelian, belanja langsung, mutasi stok, opname dan saldo awal stok, valuasi/repost/laporan inventory, integrasi perpetual ke GL) dengan aturan R-34.x–R-41.x; ringkasan seri OPS-VAL di §6; keterlacakan FR-MD/SL/PU/ST/IN dan SOP-27–SOP-32 di §11; §1.2 (AR/AP subledger dan modul operasional masuk cakupan; pajak lanjutan e-Faktur tetap di luar) dan §1.3 (SCR didefinisikan di §4.1; prefix OPS-VAL) diperbaiki. |
| 0.7 | 8 Desember 2026 | Penerapan saran DOC-22 v0.1: (1) §3.2 sebelas permission baru `master_data.view`, `item.manage`, `customer.manage`, `customer.draft`, `sales_price.manage`, `supplier.manage`, `supplier.draft`, `purchase_price.manage`, `warehouse.manage`, `finance_default.manage`, `ops_document.view` menggantikan pemberian hak master per nama role; (2) §3.3 matriks permission master dan baca dokumen operasional; Payment Entry `create/submit` hanya ACCOUNTANT, APPROVER menyetujui lewat FD-09; (3) §4.1 menu dikelompokkan per modul (Beranda, Penjualan, Pembelian, Persediaan, Keuangan, Kas & Bank, Laporan, Integrasi, Pengaturan, Administrasi), kode SCR tetap; (4) FD-09 Kotak Persetujuan terpadu untuk voucher dan dokumen operasional; (5) FD-34 layar baru SCR-58 Akun Default dan Pengaturan Keuangan Operasional, R-34.15; (6) FD-33 akun pendapatan Sales Invoice diselaraskan dengan COA (4130 barang, 4110 jasa, 4120 kontrak); (7) GAP-11 (layar laporan operasional) dan GAP-12 (pemegang permission bank/parameter grup berbeda dengan Workbook). Arsip: `archive/2026-12-08_sebelum-penerapan-doc22/`. |
| 0.8 | 8 Desember 2026 | Nama resmi layar dan menu memakai **bahasa Inggris** dan sistem **multi-bahasa** (keputusan pengguna 8 Des 2026): §4.0 Katalog layar baru (58 layar: nama resmi en, label id-ID, modul, FD, jalur menu); §4.1 menu, kelompok, dan nama layar diganti nama resmi; §4.2 pemilih bahasa dan label status; FD-42 Bahasa antarmuka dan lokalisasi (R-42.1–R-42.12); ACC-VAL-041; §10 NFR-019; §11 FR-060–FR-065; AS-04 ditutup. Arsip: `archive/2026-12-08_sebelum-multi-bahasa/`. |
| 0.8.1 | 8 Desember 2026 | §3.1 catatan DBO sebagai role (D-ORG-19): pemetaan usulan ke `BU_HEAD`/`PROJECT_FINANCE`, hak input/approval OQ-FIN-04. |
| 0.8.2 | 9 Desember 2026 | §3.1 DBO: dua role pada satu user (pengaju dan penyetuju DBO), label role di riwayat approval; persetujuan atas pengajuan sendiri OQ-FIN-34, SOD-01/OPS-SOD-01 tetap berlaku. |
| 0.8.3 | 9 Desember 2026 | §3.1, SOD-01, OPS-SOD-01: pengecualian persetujuan atas pengajuan DBO sendiri ditahan (OQ-FIN-34); aturan blokir berlaku apa adanya. |
| 0.8.4 | 9 Desember 2026 | §3.3 catatan Payment Entry: penanda **Perlu konfirmasi** OQ-FIN-08 (pelaku Payment Entry, DOC-23); matriks default tidak berubah. |
| 0.9 | 10 Desember 2026 | Akun default per Company mengikuti ERD 0.8 (DOC-06 §5.2.1, pola ERPNext *Company → Accounts*): FD-03 field Cost Center default dan Akun default, R-03.1 checklist aktivasi diperluas, R-03.6 baru; FD-23 langkah 2 dan 4, R-23.5 baru; SCR-58 tab Company Accounts; R-34.3, R-34.4, R-34.15 merujuk akun default PT; permission `finance_default.manage` diperluas; ACC-VAL-042 dan ACC-VAL-043 baru. |
| 0.9.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber, §2.3, FD-29 termasuk versi mockup, FD-30); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah dari 0.9. |
| 0.10 | 11 Desember 2026 | FD-36 R-36.4: PO di atas ambang `CFG-PU07` wajib disetujui Dirut Grup setelah DBO; nominal ambang **Perlu konfirmasi**. R-36.10: akun COA Purchase Invoice terisi dari default bertingkat (FR-MD-003, SCR-58); biaya/COA dadakan menahan PI di Draft sampai CONTROLLER menyetujui dan FIN_ADMIN menambahkannya ke Template COA Grup (FD-04 R-04.6). Isi ini masuk 10 Des 2026 tanpa kenaikan versi; versi dan riwayat dicatat 11 Des 2026 (DOC-14 §3.29). |
| 0.11 | 11 Desember 2026 | §3.1 DBO, SOD-01, OPS-SOD-01: pengecualian DBO ditetapkan (OQ-FIN-34 ditutup); role PURCHASE_SUPERVISOR; OPS-SOD-02; SCR-50 dan SCR-56 (CFG-PU01–PU10); FD-36 R-36.4 persetujuan PO tiga tingkat: SPV, Manager di atas CFG-PU10, Dirut Grup di atas CFG-PU07 (DOC-14 §3.31). |
| 0.12 | 11 Desember 2026 | FD-35 R-35.9 dan FD-36 R-36.9: urutan bayar dan barang fleksibel tanpa DP (SI sebelum DN, PI sebelum PR); pengakuan pendapatan saat SI sebelum DN Perlu konfirmasi (DOC-14 §3.32). |
| 0.12.1 | 11 Desember 2026 | FD-36 R-36.4: CFG-PU07 = Rp 50.000.000; nilai tepat Rp 5.000.000 masuk Manager (DOC-14 §3.33). |
| 0.12.2 | 11 Desember 2026 | Role GROUP_DIRECTOR (Dirut Grup, usulan) di §3.1 dan SCR-50; R-35.9 Ditahan OQ-FIN-35 (DOC-14 §3.34). |
| 0.12.3 | 11 Desember 2026 | §4.0 dan §4.1: SCR-59 Workflow dan SCR-60 Approval Delegation dicatat sebagai usulan (menunggu D-WF-01) (DOC-14 §3.36). |
| 0.13 | 12 Desember 2026 | Payment Entry dibuat Finance: role FINANCE_OFFICER (nama usulan) di §3.1, permission dan FD-37 (OQ-FIN-08). |
| 0.14 | 12 Desember 2026 | R-33.7, SOD-10, payment_entry.verify: semua pengeluaran diverifikasi Accounting. |
| 0.15 | 13 Desember 2026 | Nomor aturan kembar R-33.7: aturan akun penampung 2150/2155 menjadi R-33.8. |
| 0.16 | 13 Desember 2026 | R-39.6: Hak stock_reconciliation.approve untuk APPROVER (tingkat tambahan di atas CFG-ST08). |
| 0.17 | 14 Desember 2026 | FD-14: checklist CL-09–CL-12 (modul operasional). |
| 0.18 | 15 Desember 2026 | Hasil meeting Procurement (DOC-26): §3.1 role PURCHASE_MANAGER (Kepala Procurement), GROUP_DIRECTOR (SPK saja), SPK_APPROVER, PROJECT_MANAGER/QC/LOGISTICS_ADMIN; OPS-SOD-02 dua tingkat; SCR-50; FD-36 langkah 4, R-36.2 (MR oleh PM), R-36.4 (PO dua tingkat); FD-37 belanja langsung diketahui Kepala Procurement dan Voucher Pengeluaran. Layar SPK dan Voucher Pengeluaran belum dirancang (DOC-26 T-02). |
| 0.18.1 | 16 Desember 2026 | R-39.6: penyetuju opname Manager Accounting (DOC-25 §5). |
| 0.18.2 | 16 Desember 2026 | FD-37 langkah 2 dan R-37.1: batas Belanja Langsung hanya untuk barang/material; jenis biaya non-PO dengan peringatan CFG-PU13 (DOC-25 §5 B6). |
| 0.18.3 | 16 Desember 2026 | §3.1 role ACCOUNTING_MANAGER; permission `stock_reconciliation.verify`; FD-39 dan R-39.6 opname (DOC-25 TA-07b). |
| 0.18.4 | 16 Desember 2026 | Penyelarasan audit 16 Des 2026: penyetuju belanja langsung, stock_reconciliation.verify di SCR-54/FD-39, OQ-OPS-11 ditutup. |
| 0.18.5 | 16 Desember 2026 | Penyetuju jenis biaya non-PO: SPV lalu DBO; Finance membuat voucher (jawaban 16 Des 2026, DOC-25 K1–K4) |
| 0.18.6 | 17 Desember 2026 | Audit arsitektur: SCR-49 dan FD-36 langkah 2 (MR disetujui PM tanpa ambang); izin Approval Inbox dilengkapi (verifikasi opname, verifikasi Payment Entry, usulan Voucher Pengeluaran dan SPK); format kunci idempotensi R-41.1 disatukan dengan DOC-20. Rentang parameter grup CFG-P01–P07. |
| 0.19 | 17 Desember 2026 | Penyelarasan dengan keputusan terbaru: R-03.3, R-04.1, FD-08 submit, FD-10 urutan kunci, FD-15 status, FD-17 (R-17.7 baru) dan FD-18 jalur in-process, R-19.1, R-22.9, FD-23 NPWP, FD-25 keunikan rekening, FD-34, FD-36, FD-37 penyetuju per jenis dan sumber dana transfer, OPS-SOD-05, R-39.1, R-39.6, FD-41, R-42.4, §7 kanal notifikasi (DOC-14 §3.68). |
| 0.19.1 | 17 Desember 2026 | Baris CFO Grup di FD-29 dihapus; R-36.9 hanya CBD; pencatat Purchase Receipt; OPS-SOD-05 dan R-39.1 (penghitung); saldo 3900 hanya peringatan (R-13.3, R-39.7) (DOC-14 §3.69). |
| 0.20 | 17 Desember 2026 | CL-09–CL-12 hanya peringatan; role DEPT_SUPERVISOR/DEPT_MANAGER; SPK_APPROVER = Manager Finance; R-14.5, R-33.7, R-35.9, R-36.2; GAP-01, GAP-10, GAP-12; SCR-59/60 (DOC-14 §3.70). |
| 0.20.1 | 17 Desember 2026 | R-35.9 dan R-33.3 (uang muka, PPN saat uang diterima); GAP-10 dasar alokasi diputuskan (DOC-14 §3.71). |
| 0.21 | 18 Desember 2026 | §3.1 `GROUP_TREASURY` dipegang Finance HO di Isykariman (DOC-25 K25); pembatasan transaksi per project lewat CFG-P08 dan ACC-VAL-044 (DOC-25 K26, Usulan) (DOC-14 §3.76). |
| 0.21.1 | 18 Desember 2026 | FD-17 payload: cabang dibaca dari `project` (DOC-25 K27; DOC-14 §3.77). |
| 0.21.2 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). §2.1 dan §2.3 D-02. |
| 0.21.3 | 26 Desember 2026 | §3.1, SCR-47, R-35.3, R-35.4: Supervisor Lokasi dan DBO (DOC-25 K32; DOC-14 §3.84). |
| 0.21.4 | 26 Desember 2026 | §4.0, FD-33, FD-35: SCR-46–SCR-48 dan FD-35 setelah go-live; faktur dan penerimaan tetap (DOC-25 K35; DOC-14 §3.85). |
| 0.21.5 | 26 Desember 2026 | §3.1: tugas Finance proyek di penjualan unit, termasuk mengisi harga terendah (DOC-25 K36; DOC-14 §3.86). |
| 0.21.6 | 27 Desember 2026 | §3.1 susunan role Finance proyek diputuskan; SOD-11 baru; R-26.6 dan R-29.11: uang masuk yang belum dicatat terlihat saat memeriksa bukti bayar (DOC-25 K37; DOC-14 §3.87). |
| 0.21.7 | 27 Desember 2026 | SOD-12 baru dan §3.1: perubahan harga unit properti setelah proyek disetujui (DOC-25 K39; DOC-14 §3.88). |
| 0.21.8 | 28 Desember 2026 | FD-38 R-38.12–R-38.14 dan CL-13: pembagian bahan bangunan ke unit (DOC-25 K44; DOC-14 §3.94). |
| 0.21.9 | 28 Desember 2026 | R-38.15, FD-38, FD-33: akun biaya membangun unit, usulan (DOC-25 K45; DOC-14 §3.95). |
| 0.21.10 | 28 Desember 2026 | FD-13 R-13.5, R-13.6: biaya awal unit dan saldo kontraktor (DOC-25 K46; DOC-14 §3.96). |
| 0.21.11 | 28 Desember 2026 | FD-36 R-36.14: kategori pekerjaan dan sisa RAB (DOC-25 K47; DOC-14 §3.97). |
| 0.21.12 | 28 Desember 2026 | FD-33 R-33.9: potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). |
| 0.21.13 | 28 Desember 2026 | FD-13 R-13.6–R-13.8: saldo awal per faktur (DOC-25 K49; DOC-14 §3.99). |
| 0.21.14 | 28 Desember 2026 | FD-09: modul workflow, isi Approval Inbox untuk properti, RAB, dan saldo awal, R-09.5; SOD-13 (DOC-25 K50; DOC-14 §3.100). |
| 0.21.15 | 28 Desember 2026 | R-01.1, R-19.1, AS-01: platform IAM diganti login aplikasi (DOC-25 K51; DOC-14 §3.101). |
| 0.22 | 28 Desember 2026 | Penjualan unit properti: FD-45–FD-47, SCR-68–SCR-73, role `SALES_ADMIN`, 18 permission, SOD-14, OPS-VAL-058–062 (DOC-25 K53; DOC-14 §3.103). |
| 0.23 | 28 Desember 2026 | FD-46: R-46.14–R-46.20 (enam aturan pembayaran), jurnal pembatalan penerimaan, OPS-VAL-063, 064; kode uji penjualan unit menjadi UAT-PROP (DOC-25 K54; DOC-14 §3.104). |
| 0.24 | 28 Desember 2026 | Harga unit di bawah HPP anggaran disetujui Direktur Utama: §3.1, §3.2 `loss_sale.approve`, R-45.9, R-46.4 (DOC-25 K55; DOC-14 §3.105). |
| 0.25 | 29 Desember 2026 | HPP anggaran saat go-live: SCR-69, R-45.7, R-45.9, R-45.11, R-45.12, R-46.4, SOD-11, SOD-12 (DOC-25 K56; DOC-14 §3.106). |
| 0.26 | 29 Desember 2026 | FD-13: R-13.4, R-13.9–R-13.11 (impor ganda dan pembatalan impor); SOD-03; OPS-VAL-065–067 (DOC-25 K57; DOC-14 §3.108). |
| 0.27 | 29 Desember 2026 | FD-26: R-26.7–R-26.12 (rekening koran tumpang tindih, saldo, pembatalan impor); R-27.2; ACC-VAL-045, ACC-VAL-046, ACC-WARN-003 (DOC-25 K58; DOC-14 §3.109). |
| 0.28 | 29 Desember 2026 | FD-26: R-26.5, R-26.13 (satu mutasi untuk beberapa jurnal); R-29.4; FD-16: R-16.5; FD-34: R-34.16; kode RPT-OPS-22–24 di FD-47; ACC-VAL-047, OPS-VAL-068 (DOC-25 K59–K61; DOC-14 §3.111). |
| 0.29 | 29 Desember 2026 | FD-13: R-13.7, R-13.9, R-13.12 (faktur lama yang dicicil); FD-33: R-33.3 (urutan alokasi); OPS-VAL-069 (DOC-25 K63; DOC-14 §3.116). |
| 0.30 | 29 Desember 2026 | FD-13: R-13.13 (kelebihan bayar pelanggan); FD-33: R-33.3 (pengembaliannya) (DOC-25 K64; DOC-14 §3.117). |
| 0.31 | 29 Desember 2026 | FD-13: R-13.1 (akhir bulan) dan R-13.14 (saldo awal dua tahap) (DOC-25 K65; DOC-14 §3.121). |
| 0.32 | 29 Desember 2026 | §3.3: `voucher.approve` untuk `CONTROLLER` (persetujuan tingkat 2); R-33.7: batas Rp 50.000.000 untuk pengembalian uang pelanggan (DOC-25 K67; DOC-14 §3.123). |
| 0.33 | 29 Desember 2026 | FD-03 dan FD-23: status PKP dan tanggal mulainya di data PT (DOC-25 K68; DOC-14 §3.124). |
| 0.34 | 29 Desember 2026 | FD-46: perlakuan PPN, R-46.21–23, jurnal dan contoh PPN; FD-47: R-47.9 dan laporan PPN; R-33.3 (DOC-25 K71; DOC-14 §3.127). |
| 0.35 | 29 Desember 2026 | **FD-48 baru:** Anggaran Proyek (SCR-74), R-48.1–R-48.10; grup menu Budget; R-36.14; OPS-VAL-072, OPS-VAL-073 (DOC-25 K72; DOC-14 §3.128). |
| 0.36 | 29 Desember 2026 | **FD-49 baru:** Alur Persetujuan (SCR-59), R-49.1–R-49.10; SCR-09 dihapus dari menu; `workflow.*` menggantikan `approval_rule.manage`; matriks penyetuju departemen; SOD-15; batas persetujuan keluar dari SCR-56 (DOC-25 K73; DOC-14 §3.129). |
| 0.37 | 30 Desember 2026 | FD-34 R-34.17–R-34.21: nilai Pengaturan Operasional (SCR-56) bertingkat, persetujuan orang kedua, dan Purchase Invoice mengikuti penerimaannya; `ops_settings.approve`; SOD-16; OPS-VAL-074 (DOC-25 K74; DOC-14 §3.130). |
| 0.38 | 30 Desember 2026 | FD-33 R-33.2, R-33.10, R-33.11: tarif menurut tanggal pajak dan PPN pembelian; FD-34 R-34.22: tab Tarif pajak di SCR-58; R-46.21; SOD-16; OPS-VAL-075, OPS-VAL-076 (DOC-25 K75; DOC-14 §3.131). |
| 0.39 | 30 Desember 2026 | FD-34 R-34.23–R-34.25: akses pengaturan per pengelola, pintasan di tiga menu, dan halaman depan Pengaturan (Usulan); `ops_settings.view`, `property_settings.view`, `property_settings.manage`; FD-24: CFG-P08 (DOC-25 K76; DOC-14 §3.132). |
| 0.40 | 30 Desember 2026 | §3.1–§3.3: role DBO (`BU_APPROVER`) terpisah dari `APPROVER`; FD-19 R-19.6, ACC-VAL-048; R-34.23; R-39.6: eskalasi opname ke `CONTROLLER` (DOC-25 K77; DOC-14 §3.133). |
| 0.41 | 30 Desember 2026 | FD-14: tutup tahun dan jurnal penutup (R-14.5, R-14.7–R-14.12); FD-15: R-15.4, R-15.5, dan isi Neraca; FD-07 tipe CLOSING; R-11.7; R-29.6, R-29.7; ACC-VAL-049; GAP-01 ditutup (DOC-25 K78; DOC-14 §3.134). |
| 0.42 | 30 Desember 2026 | FD-15: laporan Arus Kas (R-15.6–R-15.14); R-04.9 tanda baris arus kas; FD-28; R-16.5; ACC-WARN-004, ACC-WARN-005 (DOC-25 K79; DOC-14 §3.135). |
| 0.43 | 30 Desember 2026 | R-34.26: semua angka usulan adalah isian; R-46.20 uang tunai; R-47.3 memakai P-18; P-17 dan P-18 di SCR-56 (DOC-25 K80; DOC-14 §3.136). |
| 0.44 | 30 Desember 2026 | FD-13: R-13.6 dan R-13.15, pekerjaan kontraktor belum ditagih di akun 2156 (DOC-25 K81; DOC-14 §3.137). |
| 0.45 | 31 Desember 2026 | Harga unit di bawah HPP anggaran ditolak: R-45.7, R-45.9, R-45.12, R-46.4, R-46.11, OPS-VAL-077; `loss_sale.approve` dan langkah wajib Direktur Utama dihapus (DOC-25 K82; DOC-14 §3.138). |
| 0.46 | 31 Desember 2026 | Unit tanpa HPP anggaran belum dapat dijual: R-45.13 dan OPS-VAL-078 baru; R-45.11, R-46.4, R-46.11 (DOC-25 K83; DOC-14 §3.139). |
| 0.47 | 31 Desember 2026 | Tambahan sebelum desain dikunci: R-01.6, R-08.11, R-19.7, R-36.15, R-36.16, R-47.10 baru; R-13.5, R-15.9, R-36.11, R-46.11; OPS-VAL-079 baru (DOC-25 K84; DOC-14 §3.140). |
| 0.48 | 31 Desember 2026 | FD-37: langkah 2 dan 3, R-37.1, R-36.3; R-37.8 dan R-37.9 baru; OPS-VAL-080 dan RPT-OPS-26 (DOC-25 K85; DOC-14 §3.142). |
| 0.49 | 31 Desember 2026 | FD-46: R-46.24 sampai R-46.27 baru, langkah 8, R-46.11; FD-34: R-34.18 dan R-34.23 (P-12 dikelola Finance); SOD-14; OPS-VAL-081 dan OPS-VAL-082 (DOC-25 K86; DOC-14 §3.143). |
| 0.50 | 31 Desember 2026 | SOD-01, OPS-SOD-01, R-09.5: persetujuan otomatis hanya untuk DBO tetap; FD-19 R-19.8 dan ACC-VAL-050 baru (DOC-25 K87; DOC-14 §3.144). |
| 0.51 | 31 Desember 2026 | FD-47: R-47.11 sampai R-47.15 baru, R-47.1, R-47.3, langkah 1; SCR-70 tanda "Menunggak"; pengaturan P-19 dan P-20; OPS-VAL-083 dan OPS-VAL-084 (DOC-25 K88; DOC-14 §3.145). |
| 0.52 | 31 Desember 2026 | FD-45, FD-46: titik impas dan harga terendah cicilan, R-45.14 sampai R-45.16 baru, R-45.7, R-45.9, R-46.4; SCR-69; OPS-VAL-085 dan OPS-VAL-086 (DOC-25 K89; DOC-14 §3.146). |
| 0.53 | 31 Desember 2026 | R-07.6 (nomor mengikuti dokumen asal), R-45.17 (perpanjangan), R-46.22, R-48.11 (pencatat nilai SPK); hak `property_sale.extend`; SOD-17; OPS-VAL-087 (DOC-25 K90; DOC-14 §3.147). |
| 0.54 | 31 Desember 2026 | §3.2: 15 kode izin dari DOC-18 dan `supplier.identity`; R-33.9, R-34.18, R-34.27, R-45.18, R-46.28 sampai R-46.30, R-47.16; OPS-VAL-089 sampai 091 (DOC-25 K91; DOC-14 §3.148). |
| 0.55 | 31 Desember 2026 | R-26.9 (tombol "Anggap sama semua", bersyarat), R-33.9 dan R-48.12 (SPK dengan harga bersih) (DOC-25 K92; DOC-14 §3.149). |
| 0.56 | 31 Desember 2026 | FD-24: R-24.4 baru, R-24.1–R-24.3 disesuaikan; FD-03: R-03.7 baru; R-34.23; SOD-16; SCR-29 dan SCR-02 menampilkan pengajuan dan persetujuan (DOC-25 K93; DOC-14 §3.150). |
| 0.57 | 31 Desember 2026 | FD-47: R-47.17 baru (perkiraan denda telat mengembalikan uang pembeli), field SCR-72; R-46.23 (faktur per pembayaran walau PPN ditanggung pemerintah); pengaturan sampai P-24 (DOC-25 K95; DOC-14 §3.152). |
| 0.58 | 31 Desember 2026 | FD-43 Voucher Pengeluaran (SCR-66) dan FD-44 Jenis Biaya (SCR-67) baru; R-33.7, FD-37, R-37.5, R-37.6: pembayaran tagihan selalu dari voucher; hak `purchase_invoice.allocate_unit` dan `expense_type.manage`; SOD-16; OPS-SOD-09, OPS-SOD-11; dua belas kode validasi masuk katalog (DOC-25 K96; DOC-14 §3.153). |
| 0.59 | 31 Desember 2026 | Templat impor unit dan pembeli berjalan: FD-13 R-13.16 sampai R-13.18 baru, R-13.14 (2121 dan 2122 ikut tahap 1); FD-34 (izin dan jenis berkas); R-45.19 baru; R-46.12 dibetulkan; RPT-OPS-24; OPS-VAL-094 dan 095 (DOC-25 K97; DOC-14 §3.154). |
| 0.60 | 31 Desember 2026 | R-07.6 (urutan nomor PR dan PO); R-08.12 (koreksi dokumen yang sudah diajukan); R-01.6 dan R-39.6 tidak lagi menunggu jawaban (DOC-25 K98; DOC-14 §3.155). |
| 0.61 | 31 Desember 2026 | FD-47 dan R-14.12: akun 4190, 3210, dan 2180; R-38.15; R-16.5: RPT-OPS-25 dan 26; R-27.2: salah ketik; status TA-09, 32, 34, 50, 51, 52, K73, dan K84 mengikuti K98 (DOC-14 §3.157). |

## 13. Persetujuan

| Peran | Nama | Status | Tanggal |
|---|---|---|---|
| Product Owner | Belum ditetapkan | Pending | — |
| Finance Controller | Belum ditetapkan | Pending | — |
| Solution Architect | Belum ditetapkan | Pending | — |
| Engineering Lead | Belum ditetapkan | Pending | — |
| QA/Test Lead | Belum ditetapkan | Pending | — |
