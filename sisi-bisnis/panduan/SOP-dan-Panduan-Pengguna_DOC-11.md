# SOP dan User Manual

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Finance Process Owner |
| Versi | 0.13.55 |
| Tanggal | 31 Desember 2026 |
| Penyusun | Functional Consultant (draft) |
| Sumber | `Spesifikasi-Fungsional_DOC-09.md`, `Kebutuhan-Sistem-Accounting_DOC-02.md`, `Model-Data-Accounting_DOC-06.md`, `Alur-Proses-Lama-dan-Baru_DOC-05.md`, `Struktur-Organisasi_DOC-13.md`, `Penyelarasan-Mockup_DOC-16.md`, `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), `Katalog-Master-Data_DOC-19.md` (DOC-19), `Model-Data-Operasional_DOC-20.md` (DOC-20), `Buku-Kerja-Konfigurasi_DOC-10.md` |
| Pembaca | Finance Administrator, Accountant, Approver/Finance Manager, Controller, Auditor, Tenant Administrator, Treasury Grup, Kepala BU, Finance Project, staf dan manajer Penjualan, Purchasing, dan Gudang, pengelola master data |

> **Penting:** manual ini disusun dari desain fungsional (FSD) **sebelum aplikasi dibangun**. Nama tombol, label field, dan urutan layar dapat sedikit berubah setelah build. Tangkapan layar akan ditambahkan setelah aplikasi tersedia dan ditandai dengan **[Tangkapan layar SCR-xx menyusul]**. Hal yang belum diputuskan ditandai **(Perlu konfirmasi)**.

---

## 1. Pengantar

### 1.1 Siapa memakai SOP apa

| Role | Kode role | SOP utama |
|---|---|---|
| Tenant Administrator | `TENANT_ADMIN` | SOP-18, SOP-19 |
| Finance Administrator | `FIN_ADMIN` | SOP-01, SOP-02, SOP-03, SOP-04, SOP-09, SOP-14, SOP-27 (akun per PT, parameter modul operasional), SOP-39, SOP-41 bagian D |
| Accountant (termasuk Accountant grup untuk beberapa PT) | `ACCOUNTANT` | SOP-05, SOP-07, SOP-08, SOP-12, SOP-13, SOP-16, SOP-26, SOP-28 (Sales Invoice), SOP-29 (verifikasi Purchase Invoice), SOP-30, SOP-34, dan SOP-41 (verifikasi pengeluaran) |
| Finance / Kasir (nama role usulan, **Perlu konfirmasi**) | `FINANCE_OFFICER` | SOP-28, SOP-29, SOP-30, SOP-34 (Payment Entry), SOP-41 (Voucher Pengeluaran) |
| Approver / Finance Manager | `APPROVER` | SOP-06, SOP-07, SOP-12, SOP-13, SOP-41 (otorisasi Voucher Pengeluaran) |
| DBO | `BU_APPROVER` | SOP-06 (persetujuan), SOP-12 (laporan unit bisnis atau project-nya), SOP-27 langkah C, SOP-30, SOP-35, SOP-38 |
| Controller / Period Closer | `CONTROLLER` | SOP-09 (approve), SOP-10, SOP-11, SOP-15, SOP-17, SOP-20, SOP-27 (menyetujui perubahan pengaturan), SOP-32 (rekonsiliasi persediaan vs GL), SOP-39 (menyetujui perubahan alur), SOP-41 (otorisasi tagihan besar dan perubahan jenis biaya), SOP-40 (setelah fiturnya ada) |
| Staf / Supervisor Lokasi (Sales Manager) | `SALES_USER`, `SALES_MANAGER` | SOP-35; SOP-28 setelah go-live (DOC-25 K35) |
| Staf / SPV / Manajer Purchasing (penyetuju MR/PO) | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER` | SOP-29, SOP-30, SOP-41 |
| Staf / Kepala Gudang | `STOCK_USER`, `STOCK_MANAGER` | SOP-28 (Delivery Note), SOP-29 (Purchase Receipt), SOP-31, SOP-32 |
| Pengelola master data | `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER` | SOP-27 |
| Pemohon barang (role mana pun dengan `material_request.create`) | — | SOP-29 langkah A, SOP-30 |
| Auditor | `AUDITOR` | SOP-12, SOP-13, SOP-20 |
| Treasury Grup (tingkat Organisasi) | `GROUP_TREASURY` | SOP-21, SOP-22, SOP-17 |
| Kepala BU / Finance Project (termasuk pengawas beberapa project) | `BU_HEAD`, `PROJECT_FINANCE` | SOP-12 (laporan berjenjang), SOP-13 |
| Finance Controller grup | — | SOP-23, SOP-24, SOP-25 |
| Finance HO / Finance cabang (role sistem belum ditetapkan, OQ-FIN-05/08) | — | SOP-34, SOP-35, SOP-36, SOP-37 (draft, discovery 8 Des 2026), SOP-38 (draft, DOC-25 K72) |
| Semua pengguna | — | SOP-16 (arti pesan error) |

### 1.2 Konsep dasar

| Konsep | Penjelasan singkat |
|---|---|
| **Tenant** | Organisasi pelanggan di platform. Anda otomatis masuk ke tenant Anda saat login; data tenant lain tidak pernah terlihat. |
| **Company** | Entitas pembukuan (badan usaha) di dalam tenant, misalnya CMP-A1 "PT Contoh Satu". Setiap Company punya COA, periode, dan saldo sendiri. Anda bekerja di satu Company aktif pada satu waktu. |
| **Fiscal year dan periode** | Tahun buku dibagi menjadi periode bulanan. Transaksi hanya dapat diposting ke periode berstatus **OPEN**. Periode **CLOSED** menolak posting baru. |
| **Voucher** | Dokumen jurnal berisi baris debit dan kredit. Statusnya: **DRAFT** → **SUBMITTED** → **APPROVED** → **POSTED**. Status lain: **REJECTED** (ditolak approver), **CANCELLED** (draft dibatalkan), **REVERSED** (sudah dibalik). |
| **Nomor voucher** | Nomor final (mis. `JV/2026/00001`) **diberikan saat posting**. Sebelum itu voucher memakai referensi sementara, mis. `Draft/7K2Q`. Karena itu nomor voucher selalu berurutan tanpa celah. |
| **General Ledger (GL)** | Buku besar hasil posting. GL **tidak dapat diedit atau dihapus**. Kesalahan diperbaiki dengan **reversal** atau voucher koreksi (SOP-08). |
| **Akun grup dan akun posting** | Akun grup hanya untuk pengelompokan (mis. "Beban Operasional"); transaksi hanya boleh ke akun posting (mis. 5120 Beban Sewa). |
| **Cost Center** | Pusat biaya/tanggung jawab, mis. CC-FIN (Finance). Akun laba rugi umumnya wajib diisi Cost Center. |
| **Accounting Dimension** | Label analisis tambahan seperti *tag*, misalnya Branch (BR-JKT) atau Project (PRJ-001). Nilainya dipilih dari master yang sudah didefinisikan. Satu baris hanya punya satu nilai per dimensi. |
| **Round-off** | Selisih pembulatan kecil yang dibukukan otomatis oleh sistem ke akun round-off Company, hanya untuk transaksi yang diizinkan (umumnya dari integrasi). Jurnal manual harus Anda seimbangkan sendiri. |
| **Struktur organisasi** | Organisasi › Bisnis Unit (BU) › Project › sub-project (opsional). Tidak ada tingkat Sub BU; pengelompokan project ditulis di awal nama project, mis. `Sub BU 2.1 - Project C1` (D-ORG-16). Ini unit manajemen, bukan badan hukum. Laporan tingkat bawah dapat dilihat tingkat di atasnya, tidak sebaliknya. |
| **COA tunggal grup** | Semua PT memakai struktur dan kode akun yang sama. Setiap rekening bank punya satu akun bank sendiri (mis. 1112.01) di buku PT pemilik rekening. |
| **Satu voucher, satu PT** | Satu voucher hanya boleh memakai akun dan rekening milik satu PT. Transaksi dengan PT lain dicatat lewat jurnal antar-PT berpasangan (SOP-26). |
| **PT** | Badan hukum dengan buku besar, rekening bank, dan pelaporan pajak sendiri. Di sistem, PT = Company. Satu PT dapat ikut beberapa project, termasuk lintas BU. |
| **Project wajib** | Setiap baris jurnal wajib diberi project, termasuk akun Neraca. Setiap voucher harus seimbang **per project**. |
| **Rekening bersama** | Satu rekening PT yang dipakai beberapa project. Saldonya selalu dapat dipecah per project karena setiap baris jurnal bank membawa project. |
| **Dokumen operasional** | Dokumen modul Sales, Purchase, dan Stock (SO, DN, MR, PO, PR, Stock Entry, Stock Reconciliation) beserta Sales Invoice, Purchase Invoice, dan Payment Entry milik modul Accounting (Payment Entry dibuat Finance). Statusnya Draft → Submitted → Cancelled. Satu dokumen hanya untuk satu PT dan satu project di header. Dokumen bernilai membentuk voucher GL otomatis saat submit, tanpa approval voucher, kecuali Payment Entry. |
| **Persediaan perpetual** | Setiap barang masuk, keluar, pindah, atau selisih opname langsung tercatat di buku stok dan GL pada saat yang sama, sehingga saldo 1150 Persediaan selalu sama dengan nilai buku stok per PT dan project. |

### 1.3 Navigasi menu

Jalur menu di SOP ini ditulis dengan **nama resmi bahasa Inggris** (FSD §4.0). Bila antarmuka Anda memakai bahasa Indonesia (SOP-33), cocokkan dengan kolom label Indonesia di bawah. Faktur dan pembayaran juga tersedia sebagai pintasan di menu Sales dan Purchasing.

| Menu (en) | Menu (id) | Screen (en) | Layar (id) | SCR |
|---|---|---|---|---|
| Home | Beranda | Group Dashboard | Dashboard Grup | SCR-35 |
|  |  | Approval Inbox | Kotak Persetujuan | SCR-13 |
| Sales | Penjualan | Quotation | Penawaran | SCR-46 |
|  |  | Sales Order | Pesanan Penjualan | SCR-47 |
|  |  | Delivery Note | Surat Jalan | SCR-48 |
|  |  | Sales Invoice | Faktur Penjualan | SCR-37 |
|  |  | Payment Entry | Pembayaran | SCR-39 |
|  |  | Customer | Pelanggan | SCR-42 |
|  |  | Price List & Item Price (selling) | Daftar Harga & Harga Barang (jual) | SCR-44 |
|  |  | Sales Reports (RPT-OPS-04, 06, 10, 13) | Laporan Penjualan | — (GAP-11) |
|  |  | Operations Settings (property) | Pengaturan Operasional (properti) | SCR-56 |
| Purchasing | Pembelian | Material Request | Permintaan Barang | SCR-49 |
|  |  | Purchase Order | Pesanan Pembelian | SCR-50 |
|  |  | Purchase Receipt | Penerimaan Barang | SCR-51 |
|  |  | Direct Purchase | Belanja Langsung | SCR-52 |
|  |  | Purchase Invoice | Faktur Pembelian | SCR-38 |
|  |  | Disbursement Voucher | Voucher Pengeluaran | SCR-66 |
|  |  | Payment Entry | Pembayaran | SCR-39 |
|  |  | Supplier | Pemasok | SCR-43 |
|  |  | Price List & Item Price (buying) | Daftar Harga & Harga Barang (beli) | SCR-44 |
|  |  | Purchasing Reports (RPT-OPS-05, 07, 08, 12) | Laporan Pembelian | — (GAP-11) |
|  |  | Operations Settings (purchasing) | Pengaturan Operasional (pembelian) | SCR-56 |
| Inventory | Persediaan | Stock Entry | Mutasi Stok | SCR-53 |
|  |  | Stock Reconciliation | Stok Opname | SCR-54 |
|  |  | Stock Reports & Valuation | Laporan Stok & Valuasi | SCR-55 |
|  |  | Item | Barang | SCR-40 |
|  |  | Item Group & UOM | Kelompok Barang & Satuan | SCR-41 |
|  |  | Warehouse | Gudang | SCR-45 |
|  |  | Operations Settings (stock) | Pengaturan Operasional (stok) | SCR-56 |
| Accounting | Keuangan | Voucher List | Daftar Voucher | SCR-11 |
|  |  | Voucher | Voucher | SCR-12 |
|  |  | Journal Template | Template Jurnal | SCR-36 |
|  |  | Sales Invoice | Faktur Penjualan | SCR-37 |
|  |  | Purchase Invoice | Faktur Pembelian | SCR-38 |
|  |  | Disbursement Voucher | Voucher Pengeluaran | SCR-66 |
|  |  | Payment Entry | Pembayaran | SCR-39 |
|  |  | Opening Balance Import | Impor Saldo Awal | SCR-14 |
|  |  | Period Closing | Tutup Periode | SCR-15 |
| Cash & Bank | Kas & Bank | Bank Account | Rekening Bank | SCR-30 |
|  |  | Bank Statement & Matching | Rekening Koran & Pencocokan | SCR-31 |
|  |  | Bank Reconciliation | Rekonsiliasi Bank | SCR-32 |
| Reports | Laporan | General Ledger | Buku Besar | SCR-16 |
|  |  | Trial Balance | Neraca Saldo | SCR-17 |
|  |  | Profit & Loss and Balance Sheet | Laba Rugi & Neraca | SCR-18 |
|  |  | Dimension Analysis | Analisis Dimensi | SCR-19 |
|  |  | Hierarchical Reports | Laporan Berjenjang | SCR-33 |
|  |  | Operational Reports | Laporan Operasional | SCR-55 |
|  |  | My Exports | Ekspor Saya | SCR-20 |
| Integration | Integrasi | Integration Monitor | Monitor Integrasi | SCR-21 |
|  |  | Integration Reconciliation | Rekonsiliasi Integrasi | SCR-22 |
| Settings | Pengaturan | Setup Wizard | Wizard Pengaturan Awal | SCR-01 |
|  |  | Company | Perusahaan | SCR-02 |
|  |  | Fiscal Year & Periods | Tahun Fiskal & Periode | SCR-03 |
|  |  | Organization Tree | Pohon Organisasi | SCR-27 |
|  |  | Company–Project Assignment | Penugasan PT–Project | SCR-28 |
|  |  | Company Setup from Template | Inisiasi PT dari Template | SCR-34 |
|  |  | Group Parameters | Parameter Grup | SCR-29 |
|  |  | Chart of Accounts | Bagan Akun | SCR-04 |
|  |  | Cost Center | Pusat Biaya | SCR-05 |
|  |  | Accounting Dimension | Dimensi Akuntansi | SCR-06 |
|  |  | Dimension Filter | Filter Dimensi | SCR-07 |
|  |  | Voucher Type & Numbering Series | Tipe Voucher & Seri Penomoran | SCR-08 |
|  |  | Workflow | Alur Persetujuan | SCR-59 |
|  |  | Closing Checklist Template | Template Checklist Tutup Buku | SCR-10 |
|  |  | Report Definition | Definisi Laporan | SCR-26 |
|  |  | Default Accounts & Finance Settings | Akun Default & Pengaturan Keuangan | SCR-58 |
|  |  | Expense Type | Jenis Biaya | SCR-67 |
|  |  | Operations Settings | Pengaturan Operasional | SCR-56 |
|  |  | Master Data Import | Impor Master Data | SCR-57 |
| Administration | Administrasi | Users & Roles | Pengguna & Role | SCR-23 |
|  |  | Support Access | Akses Dukungan | SCR-24 |
|  |  | Audit Trail | Jejak Audit | SCR-25 |

Anda hanya melihat menu yang sesuai hak akses Anda. Jika menu yang Anda butuhkan tidak muncul, hubungi Tenant Administrator.

### 1.4 Elemen layar umum

| Elemen | Cara memakai |
|---|---|
| **Company switcher** (header) | Klik nama Company di header untuk berganti Company. Daftar hanya berisi Company yang Anda boleh akses. Berganti Company akan mereset filter layar yang sedang terbuka. |
| **Node switcher** (Hierarchical Reports, SCR-33) | Pilih node Organisasi, BU, Project, PT, atau porsi PT di satu project. Daftar hanya berisi node dalam scope Anda dan turunannya (bila Anda punya beberapa scope, semua node tersebut tampil); node di atasnya tampil terkunci (🔒). |
| **Badge status** | Label berwarna pada voucher/periode: DRAFT, SUBMITTED, APPROVED, POSTED, REJECTED, CANCELLED, REVERSED. |
| **Panel validasi** | Muncul saat validasi gagal. Berisi kode pesan (ACC-VAL-xxx), nomor baris, dan field. Klik salah satu pesan untuk langsung menuju field yang perlu diperbaiki. Arti semua kode ada di SOP-16. |
| **Pemilih dimensi (seperti tag)** | Pada kolom dimensi, ketik kode atau nama (mis. "JKT" atau "Jakarta"), lalu pilih dari daftar. Untuk dimensi berjenjang tersedia opsi **termasuk turunan** pada filter laporan. |
| **Tab Riwayat** | Menampilkan siapa melakukan apa, kapan, dan alasannya. |
| **Tab Lampiran dan Komentar** | Tempat bukti transaksi dan catatan untuk reviewer. |
| **Correlation ID** | Kode yang muncul pada error teknis. Salin dan sertakan saat melapor ke Service Desk. |

[Tangkapan layar header dan Company switcher menyusul]

---

## 2. Prosedur operasional (SOP)

Setiap SOP memakai format yang sama: Tujuan, Pelaksana, Frekuensi/pemicu, Prasyarat, Menu, Langkah, Kontrol, Hasil, Masalah umum, Referensi.

### SOP-01 Initial setup, Company, fiscal year, dan periode

| Item | Isi |
|---|---|
| Tujuan | Menyiapkan parameter pembulatan tenant dan Company agar siap menerima transaksi. |
| Pelaksana | Finance Administrator (`FIN_ADMIN`) |
| Frekuensi/pemicu | Sekali saat implementasi; fiscal year baru setiap tahun; Company baru bila ada entitas baru. |
| Prasyarat | Nilai parameter sudah disetujui di Configuration Workbook; COA dan Cost Center minimal sudah tersedia untuk memilih akun round-off (lihat SOP-02). |
| Menu | Settings → Setup Wizard (SCR-01); Settings → Company (SCR-02); Settings → Fiscal Year & Periods (SCR-03) |

**A. Setup Wizard** [Tangkapan layar SCR-01 menyusul]

1. Buka **Settings → Setup Wizard**.
2. Langkah 1 Presisi: isi **Presisi nominal** (default 2) dan **Presisi kurs** (default 9).
3. Langkah 2 Pembulatan: pilih **Metode pembulatan** `HALF_UP` atau `HALF_EVEN`, perhatikan contoh pada layar (10,005 → 10,01 dengan HALF_UP, 10,00 dengan HALF_EVEN). Isi **Toleransi keseimbangan** (default 0).
4. Langkah 3 Round-off: isi **Batas round-off otomatis** dan pilih **Origin yang boleh round-off otomatis** (default INTEGRATION, SYSTEM).
5. Klik **Simpan** bila ingin melanjutkan nanti.
6. Langkah 4 Ringkasan: periksa semua nilai, baca peringatan bahwa parameter akan terkunci setelah posting pertama, lalu klik **Selesaikan Setup**.

**B. Company** [Tangkapan layar SCR-02 menyusul]

1. Buka **Settings → Company**, klik **Baru**.
2. Isi **Kode Company** (mis. CMP-A1), **Nama legal** (PT Contoh Satu), **Singkatan**, dan **Mata uang dasar**.
3. Isi **Akun round-off** (akun posting aktif) dan **Cost Center round-off** bila akun tersebut mewajibkan Cost Center.
4. Periksa bagian **Kebijakan**: Approval default, Kebijakan backdating, Tutup periode berurutan (default Ya), dan Batas selisih pelunasan (boleh kosong). Bila berbeda dari nilai grup, isi alasannya lalu klik **Ajukan**. Nilai barunya berlaku setelah disetujui Finance Controller (DOC-25 K93). Self-approval selalu Tidak.
5. Klik **Simpan**. Status Company masih DRAFT.

**C. Fiscal year dan periode** [Tangkapan layar SCR-03 menyusul]

1. Buka **Settings → Fiscal Year & Periods**, pilih Company.
2. Klik **Baru**, isi **Kode** (mis. 2026), **Tanggal mulai** 2026-01-01, **Tanggal akhir** 2026-12-31, lalu **Simpan**.
3. Klik **Buat Periode**. Sistem membuat 12 periode bulanan berstatus OPEN.

**D. Aktivasi Company**

1. Pastikan series penomoran default untuk setiap tipe voucher aktif sudah dibuat (SOP-04).
2. Kembali ke **Company**, klik **Aktifkan**. Sistem menampilkan checklist prasyarat yang belum terpenuhi bila ada.
3. Lengkapi item yang belum terpenuhi, lalu klik **Aktifkan** lagi.

| Item | Isi |
|---|---|
| Kontrol | Parameter presisi dan metode pembulatan **terkunci setelah posting pertama**. Presisi hanya dapat **dinaikkan** melalui tombol **Naikkan Presisi** (permission `setup.change_precision`) dengan alasan wajib. Kode Company dan mata uang dasar tidak dapat diubah setelah ada transaksi. Fiscal year tidak boleh tumpang tindih. |
| Hasil | Initial setup berstatus COMPLETED; Company ACTIVE; periode fiscal year tersedia. |
| Referensi | FD-02, FD-03; FR-006, FR-037; SWL-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-002 | Tanggal fiscal year tumpang tindih dengan yang sudah ada. Periksa rentang tanggal. |
| ACC-VAL-017 | Selesaikan Setup Wizard atau isi akun round-off Company. |
| ACC-VAL-018 | Buat series default untuk tipe voucher yang disebut (SOP-04). |
| ACC-VAL-025 | Parameter sudah terkunci. Hanya kenaikan presisi yang diperbolehkan. |

---

### SOP-02 Pengelolaan COA dan Cost Center

| Item | Isi |
|---|---|
| Tujuan | Menambah, mengubah, dan menonaktifkan akun serta Cost Center tanpa merusak histori. |
| Pelaksana | Finance Administrator (`master.manage`) |
| Frekuensi/pemicu | Saat implementasi; setiap ada kebutuhan akun/Cost Center baru atau penonaktifan. |
| Prasyarat | Company sudah dibuat; perubahan sudah disetujui sesuai kebijakan internal. |
| Menu | Settings → Chart of Accounts (SCR-04); Settings → Cost Center (SCR-05) |

**A. Menambah akun** [Tangkapan layar SCR-04 menyusul]

1. Buka **Settings → Chart of Accounts**. Pohon akun tampil di kiri.
2. Pilih akun grup induk (mis. "Beban Operasional"), klik **Tambah Akun Anak**.
3. Isi **Kode akun** (mis. 5120), **Nama akun** (Beban Sewa), pilih **Posting** (bukan Grup).
4. Periksa **Root type** dan **Saldo normal** (otomatis dari induk).
5. Isi **Kewajiban Cost Center**. Akun laba rugi default REQUIRED (FDD-12).
6. Isi **Account type** bila perlu (mis. BANK untuk 1120 Bank), lalu **Simpan**.

**B. Menonaktifkan akun**

1. Pilih akun, ubah **Status** menjadi INACTIVE atau isi **Berlaku sampai**, lalu **Simpan**.
2. Akun grup hanya dapat dinonaktifkan bila semua akun anaknya sudah nonaktif.

**C. Cost Center** [Tangkapan layar SCR-05 menyusul]

1. Buka **Settings → Cost Center**, pilih induk grup, klik **Tambah**.
2. Isi **Kode** (mis. CC-FIN), **Nama**, pilih **Grup** atau **Posting**, tanggal berlaku, lalu **Simpan**.
3. Untuk menonaktifkan, ubah **Status** menjadi INACTIVE.

| Item | Isi |
|---|---|
| Kontrol | Akun yang sudah dipakai transaksi tidak dapat diubah Grup/Posting atau root type-nya, dan tidak dapat dihapus. Menonaktifkan tidak menghapus histori: akun/Cost Center tetap tampil di laporan lama, tetapi ditolak untuk transaksi baru. Impor COA awal dilakukan oleh tim implementasi (**Perlu konfirmasi** untuk impor mandiri). |
| Hasil | COA dan Cost Center terbaru tersedia untuk voucher dan laporan. |
| Referensi | FD-04, FD-05; FR-007–FR-009; SWL-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-019 | Kode sudah dipakai di Company ini. Gunakan kode lain. |
| ACC-VAL-020 | Induk harus akun/Cost Center grup di Company yang sama dan tidak boleh membentuk siklus. Pilih induk lain. |

---

### SOP-03 Pengelolaan Accounting Dimension dan filter

| Item | Isi |
|---|---|
| Tujuan | Menambah dimensi analisis baru (seperti tag) dan mengatur kapan dimensi wajib serta nilai mana yang boleh dipakai. Dimensi **Project** sudah bawaan sistem dan selalu wajib; jangan dibuat di sini. |
| Pelaksana | Finance Administrator (`dimension.manage`) |
| Frekuensi/pemicu | Saat implementasi; saat ada kebutuhan analisis baru (mis. per Cabang). |
| Prasyarat | Master referensi sudah tersedia (mis. Master Cabang) atau akan memakai Nilai Dimensi Generik. Daftar master yang boleh dirujuk **(Perlu konfirmasi)**. |
| Menu | Settings → Accounting Dimension (SCR-06); Settings → Dimension Filter (SCR-07) |

**A. Menambah dimensi** [Tangkapan layar SCR-06 menyusul]

1. Buka **Settings → Accounting Dimension**, klik **Baru**.
2. Isi **Label** (mis. Branch) dan **Fieldname** (huruf kecil dan garis bawah, mis. `branch`). Fieldname tidak dapat diubah setelah disimpan.
3. Pilih **Master referensi** atau **Nilai Dimensi Generik**.
4. Pilih **Kolom tampilan pencarian** (default kode + nama).
5. Klik **Simpan**. **Status provisioning** menjadi PENDING.
6. Tunggu notifikasi. Bila status PROVISIONED, dimensi siap dipakai. Bila FAILED, baca alasannya lalu klik **Coba lagi** atau hubungi Service Desk dengan correlation ID.

**B. Pengaturan per Company**

1. Buka tab **Pengaturan per Company**, klik **Tambah**.
2. Pilih Company (CMP-A1), centang **Aktif**, isi **Nilai default** bila perlu.
3. Tentukan **Wajib untuk akun Neraca** dan **Wajib untuk akun Laba Rugi**, isi tanggal berlaku, lalu **Simpan**.

**C. Nilai dimensi generik** (hanya untuk dimensi tanpa master sendiri, mis. Branch)

1. Buka tab **Nilai**, klik **Tambah**, isi **Kode** (BR-JKT), **Label** (Jakarta), induk dan Company bila perlu, lalu **Simpan**.

**D. Dimension Filter** [Tangkapan layar SCR-07 menyusul]

1. Buka **Settings → Dimension Filter**, klik **Baru**.
2. Pilih Company dan dimensi.
3. Pilih **Mode**: ALLOW (hanya nilai terdaftar yang boleh) atau RESTRICT (nilai terdaftar dilarang).
4. Pilih **Berlaku untuk semua akun** atau daftar akun (akun grup mencakup turunannya).
5. Centang **Wajib** bila dimensi wajib diisi untuk akun tersebut; pilih tipe voucher bila perlu.
6. Tambahkan daftar nilai, isi tanggal berlaku, lalu **Simpan**.

| Item | Isi |
|---|---|
| Kontrol | Dimensi yang sudah pernah dipakai **tidak dapat dihapus**, hanya dinonaktifkan; nilai lama tetap tampil di laporan. Perubahan aturan berlaku sesuai tanggal efektif dan tidak mengubah voucher POSTED. Jumlah dimensi aktif dibatasi maksimal 15 (CFG-F08, ditetapkan 7 Des 2026). |
| Hasil | Kolom dimensi muncul di Voucher form dan filter laporan. |
| Referensi | FD-06; FR-010–FR-013, FR-038; SWL-04, SD-05 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-024 | Fieldname tidak sesuai format, sudah dipakai, atau termasuk nama yang dicadangkan. Ganti fieldname. |
| ACC-VAL-027 | Filter bertabrakan dengan filter lain pada prioritas/periode yang sama. Ubah mode, akun, atau tanggal berlaku. |
| Status FAILED | Klik **Coba lagi**; bila tetap gagal, laporkan correlation ID ke Service Desk. |

---

### SOP-04 Pengaturan tipe voucher dan series penomoran

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap jenis voucher bernomor benar. |
| Pelaksana | Finance Administrator (`numbering.manage`) |
| Frekuensi/pemicu | Saat implementasi; saat ada tipe voucher baru atau perubahan format nomor. |
| Prasyarat | Format nomor sudah disetujui Finance. |
| Menu | Settings → Voucher Type & Numbering Series (SCR-08) |

**A. Series penomoran** [Tangkapan layar SCR-08 menyusul]

1. Buka **Settings → Voucher Type & Numbering Series**, pilih tipe voucher (mis. JOURNAL).
2. Periksa pengaturan tipe: **Entri manual** dan **Auto-post setelah approval**. **Perlu approval** hanya dibaca di sini; ubah lewat SOP-39.
3. Klik **Tambah Series**, isi **Prefix** (JV) dan **Pattern** (mis. `{PREFIX}/{FY}/{#####}`). Untuk PO, pakai `{SOURCE}-{SPLIT}` supaya nomornya mengikuti Purchase Request, lalu isi juga pola untuk PO tanpa Purchase Request, misalnya `L{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}` (**Usulan**, DOC-25 K90).
4. Pilih **Reset** (FISCAL_YEAR untuk jurnal umum) dan **Waktu pemberian nomor** (ON_POST, default).
5. Centang **Default**, periksa **Pratinjau nomor berikutnya** (mis. JV/2026/00001), lalu **Simpan**.

**B. Alur persetujuan.** Diatur di layar tersendiri; ikuti SOP-39.

| Item | Isi |
|---|---|
| Kontrol | Setiap tipe voucher aktif wajib punya tepat satu series default. Perubahan pattern hanya berlaku untuk nomor berikutnya; reset tidak dapat diubah di tengah periode reset yang sudah dipakai. |
| Hasil | Nomor voucher terbentuk otomatis saat posting. |
| Referensi | FD-07; FR-014, FR-039; SWL-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-018 | Tipe voucher belum punya series default. Tambahkan series dan centang **Default**. |
| ACC-VAL-027 | Aturan approval bertabrakan dengan aturan lain pada prioritas yang sama. Ubah prioritas atau kondisinya. |
| ACC-VAL-030 (dilaporkan Accountant) | Tambahkan aturan approval yang mencakup voucher tersebut. |

---

### SOP-05 Membuat dan mengajukan jurnal umum

| Item | Isi |
|---|---|
| Tujuan | Mencatat jurnal manual yang benar dan siap disetujui. |
| Pelaksana | Accountant (`voucher.create`, `voucher.submit`) |
| Frekuensi/pemicu | Setiap ada transaksi yang harus dijurnal manual (mis. akrual, penyesuaian, reklasifikasi). |
| Prasyarat | Company aktif; periode tanggal posting berstatus OPEN; bukti transaksi tersedia. |
| Menu | Accounting → Voucher List (SCR-11) → **Baru** → Voucher (SCR-12) |

**Contoh:** pembayaran sewa kantor November 2026 sebesar 15.000.000.

| Baris | Akun | Cost Center | Branch | Project | Debit | Kredit |
|---|---|---|---|---|---|---|
| 1 | 5120 Beban Sewa | CC-FIN | BR-JKT | PRJ-001 | 15.000.000 | |
| 2 | 1120 Bank | | BR-JKT | PRJ-001 | | 15.000.000 |

**Langkah** [Tangkapan layar SCR-12 menyusul]

1. Pastikan Company aktif di header adalah CMP-A1.
2. Buka **Accounting → Voucher List**, klik **Baru**.
3. Pilih **Tipe voucher** JOURNAL.
4. Isi **Tanggal dokumen**, **Tanggal posting** (mis. 2026-11-30), dan **Deskripsi** ("Sewa kantor November 2026"). Isi **Referensi eksternal** bila ada.
5. Isi baris pada grid: pilih **Akun**, **Cost Center**, nilai dimensi (ketik kode/nama lalu pilih), dan **Debit** atau **Kredit** saja.
6. Periksa footer: **Selisih** harus 0.
7. Klik **Simpan**. Voucher berstatus DRAFT dengan referensi sementara (mis. `Draft/7K2Q`).
8. Buka tab **Lampiran**, unggah bukti (PDF/JPG/PNG/XLSX/CSV, maks. 10 MB per file, 20 file per voucher), tambahkan komentar bila perlu.
9. Klik **Validasi** untuk memeriksa semua aturan. Perbaiki setiap pesan di panel validasi.
10. Klik **Submit**. Status menjadi SUBMITTED dan voucher masuk Approval Inbox approver.

| Item | Isi |
|---|---|
| Kontrol | Draft hanya dapat diubah oleh pembuatnya. Draft boleh disimpan walau belum seimbang, tetapi tidak dapat disubmit. Sistem membulatkan nominal saat Anda keluar dari field. Voucher yang sudah disubmit tidak dapat ditarik kembali; minta approver menolak bila ada kesalahan (FDD-04). Untuk membatalkan draft, klik **Batalkan draft**. |
| Hasil | Voucher SUBMITTED, atau APPROVED langsung bila tipe voucher tidak memerlukan approval. |
| Referensi | FD-08, FD-12; FR-014–FR-016, FR-023; SWL-02, SD-02 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-003 | Periode tertutup. Ganti tanggal posting ke periode OPEN atau minta Controller (SOP-11). |
| ACC-VAL-004 / 005 | Ganti akun dengan akun posting yang aktif. |
| ACC-VAL-006 | Seimbangkan debit dan kredit. |
| ACC-VAL-007 | Isi debit atau kredit saja, nilai lebih dari nol. |
| ACC-VAL-008 / 009 | Isi atau kosongkan Cost Center sesuai akun; pilih Cost Center posting yang aktif. |
| ACC-VAL-010 / 011 / 012 | Isi dimensi wajib atau pilih nilai lain yang diizinkan untuk akun tersebut. |
| ACC-VAL-030 | Belum ada aturan approval. Hubungi Finance Administrator. |
| ACC-VAL-032 | Company belum aktif. Hubungi Finance Administrator. |

---

### SOP-06 Menyetujui atau menolak voucher

| Item | Isi |
|---|---|
| Tujuan | Meninjau voucher sesuai kewenangan sebelum diposting. |
| Pelaksana | Approver (`voucher.approve`), mis. ua.apr1 |
| Frekuensi/pemicu | Harian, atau setiap ada notifikasi voucher masuk antrean. |
| Prasyarat | Anda punya role approver untuk step yang aktif di Company tersebut. |
| Menu | Home → Approval Inbox (SCR-13) |

**Langkah** [Tangkapan layar SCR-13 menyusul]

1. Buka **Home → Approval Inbox**. Urutkan berdasarkan **umur antrean** untuk mendahulukan yang terlama.
2. Klik voucher untuk membuka detail. Periksa header, baris, Cost Center, dimensi, lampiran, dan komentar.
3. Bila sesuai, klik **Approve**.
4. Bila tidak sesuai, klik **Reject**, isi **alasan** (wajib) yang jelas agar pembuat dapat memperbaiki, lalu konfirmasi.
5. Fitur **Delegasi** belum tersedia saat go-live; direncanakan fase P1 (CFG-H06 = Tidak, ditetapkan 7 Des 2026). Bila penyetuju, misalnya DBO, berhalangan, minta Tenant Administrator memberi hak sementara ke pengganti dengan tanggal berakhir. Pengajuan milik pengganti sendiri tetap menunggu DBO tetap (DOC-25 K50, K87).

| Item | Isi |
|---|---|
| Kontrol | Anda tidak dapat menyetujui voucher buatan sendiri bila self-approval tidak diizinkan (SOD-01); khusus DBO, langkah persetujuan DBO pada voucher yang Anda ajukan disetujui otomatis dan langkah berikutnya tetap berjalan. Anda juga tidak dapat menyetujui dua step pada voucher yang sama (SOD-02). Setelah step terakhir disetujui, voucher menjadi APPROVED. Bila tipe voucher diatur auto-post, sistem langsung memposting atas nama Anda. |
| Hasil | Voucher APPROVED (atau POSTED bila auto-post), atau REJECTED dengan alasan dan pembuat mendapat notifikasi. |
| Referensi | FD-09; FR-017, FR-018, FR-022; SWL-02 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-013 | Anda pembuat voucher atau sudah menyetujui step lain. Serahkan ke approver lain. |
| ACC-VAL-022 | Isi alasan penolakan. |
| ACC-VAL-014 | Anda tidak memiliki izin approve untuk Company ini. Hubungi Tenant Administrator. |

---

### SOP-07 Memposting voucher

| Item | Isi |
|---|---|
| Tujuan | Membukukan voucher yang sudah disetujui ke General Ledger. |
| Pelaksana | Accountant atau Approver dengan `voucher.post` |
| Frekuensi/pemicu | Setelah voucher APPROVED (notifikasi "menunggu posting"). |
| Prasyarat | Voucher APPROVED; periode tanggal posting masih OPEN. |
| Menu | Accounting → Voucher List (SCR-11), filter status APPROVED → Voucher (SCR-12) |

**Langkah** [Tangkapan layar SCR-12 menyusul]

1. Buka **Voucher List**, filter **Status = APPROVED**.
2. Buka voucher, periksa kembali tanggal posting dan periode.
3. Klik **Posting** sekali saja dan tunggu hingga selesai.
4. Catat **nomor voucher** yang muncul (mis. JV/2026/00001). Klik **Lihat GL** untuk memeriksa hasil pembukuan.

| Item | Isi |
|---|---|
| Kontrol | Sistem memvalidasi ulang semua aturan saat posting karena master atau periode bisa berubah sejak submit. Bila gagal, tidak ada yang tersimpan sebagian: tidak ada GL, nomor, maupun perubahan status. Mengklik dua kali tidak menyebabkan posting ganda. Akses dukungan platform tidak dapat memposting (SOD-06). |
| Hasil | Status POSTED, nomor voucher final, GL entry terbentuk. |
| Referensi | FD-10; FR-019, FR-020, FR-024, FR-039; SWL-02, SD-02 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-003 | Periode sudah ditutup sejak voucher disetujui. Koordinasikan dengan Controller. |
| ACC-VAL-016 | Selisih pembulatan melebihi batas round-off. Kembalikan ke pembuat untuk diseimbangkan (minta approver reject). |
| ACC-VAL-017 / 018 | Setup atau series belum lengkap. Hubungi Finance Administrator. |
| Error teknis + correlation ID | Coba posting lagi; bila tetap gagal, laporkan correlation ID ke Service Desk. |

---

### SOP-08 Koreksi dan reversal voucher

| Item | Isi |
|---|---|
| Tujuan | Memperbaiki voucher yang sudah POSTED tanpa menghapus jejak. |
| Pelaksana | Accountant (`voucher.reverse`); posting reversal oleh pemegang `voucher.post` |
| Frekuensi/pemicu | Saat ditemukan kesalahan pada voucher POSTED. |
| Prasyarat | Voucher asal berstatus POSTED dan belum direversal; ada periode OPEN untuk tanggal reversal. |
| Menu | Accounting → Voucher List (SCR-11) → Voucher (SCR-12) |

**Langkah** [Tangkapan layar dialog Reversal SCR-12 menyusul]

1. Buka voucher POSTED yang salah (mis. JV/2026/00001).
2. Klik **Reversal**.
3. Isi **Alasan** (wajib).
4. Periksa **Tanggal posting reversal**: default tanggal voucher asal bila periodenya masih OPEN; bila sudah tertutup, default tanggal pertama periode terbuka berikutnya. Anda dapat memilih tanggal lain di periode OPEN.
5. Centang **Buat voucher koreksi** bila ingin langsung membuat jurnal pengganti.
6. Klik **Buat Reversal**. Sistem membuat voucher tipe REVERSAL dengan sisi debit/kredit dibalik dan tertaut ke voucher asal.
7. Ajukan reversal untuk approval (SOP-05 langkah 10), lalu posting setelah disetujui (SOP-07).
8. Bila memilih voucher koreksi, buka draft JOURNAL yang dibuat (berisi salinan baris asal dengan referensi "mengoreksi JV/2026/00001"), perbaiki baris, lalu submit seperti biasa.

| Item | Isi |
|---|---|
| Kontrol | Voucher POSTED tidak dapat diedit atau dihapus. Satu voucher hanya dapat direversal sekali. Reversal tidak dapat diberi tanggal di periode CLOSED. Saat reversal POSTED, voucher asal berubah menjadi REVERSED. Reversal parsial belum didukung **(Perlu konfirmasi)**. |
| Hasil | Voucher asal REVERSED, voucher reversal POSTED dengan nomor dari series REVERSAL, dan (opsional) voucher koreksi baru. |
| Referensi | FD-11; FR-021; SWL-06, SD-06 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-015 | Voucher POSTED tidak dapat diubah. Gunakan **Reversal**. |
| ACC-VAL-021 | Voucher sudah direversal. Buka tautan reversal yang ditampilkan. |
| ACC-VAL-003 | Pilih tanggal reversal di periode OPEN. |
| ACC-VAL-022 | Isi alasan reversal. |

---

### SOP-09 Impor saldo awal

| Item | Isi |
|---|---|
| Tujuan | Memasukkan saldo pembukaan akun saat go-live secara terkontrol. |
| Pelaksana | Finance Administrator (`opening_balance.import`); persetujuan oleh Controller (`opening_balance.approve`) |
| Frekuensi/pemicu | Saat go-live atau migrasi Company baru. |
| Prasyarat | COA, Cost Center, dan dimensi lengkap; periode tanggal saldo awal OPEN; saldo dari sistem lama sudah direkonsiliasi dan disetujui. |
| Menu | Accounting → Opening Balance Import (SCR-14) |

**Format file (CSV/XLSX):**

| Kolom | Wajib | Contoh |
|---|---|---|
| account_code | Ya | 1112.01 |
| cost_center_code | Sesuai akun | CC-FIN |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | branch_code = BR-JKT, project_code = PRJ-001 |
| debit | Salah satu | 250000000 |
| credit | Salah satu | |
| description | Tidak | Saldo awal bank |

**Langkah** [Tangkapan layar SCR-14 menyusul]

1. Finance Administrator: buka **Accounting → Opening Balance Import**, klik **Baru**.
2. Isi **Tanggal saldo awal** dan unggah file. Untuk go-live tanggalnya **31 Maret 2027** (DOC-25 K65).
3. Klik **Preview**. Periksa ringkasan total debit/kredit, jumlah baris valid/invalid, dan error per baris.
4. Bila ada error, perbaiki file lalu unggah ulang. Batch tidak dapat diajukan selama ada satu baris invalid atau total tidak seimbang.
5. Klik **Ajukan**.
6. Controller: buka impor yang diajukan, periksa ringkasan dan file, lalu klik **Approve** atau **Reject** (dengan alasan).
7. Setelah approve, sistem membuat dan memposting voucher OPENING. Catat nomor vouchernya.
   **Utang, piutang, retensi, dan uang muka vendor** (DOC-25 K49) diunggah terpisah dengan template DOC-10 §3.7A, satu baris per faktur, kontrak, atau orang, sebesar sisa yang belum dibayar. Jangan memasukkan akunnya di file total per akun. Bila PT tidak punya rincian, pakai satu baris per pihak dengan tanda "tanpa rincian". **Faktur yang dicicil** (DOC-25 K63) ditulis satu baris per angsuran yang belum lunas, lengkap dengan nomor angsurannya, semuanya dalam satu file. **Pelanggan yang lebih bayar** (DOC-25 K64) tidak ditulis sebagai piutang minus: potongkan dulu ke fakturnya di buku lama atau kembalikan uangnya, lalu muat sisanya sebagai total di akun 2123 pada file total per akun dan simpan daftar namanya. Setelah semua dimuat, periksa sisa akun 3900. Bila tidak nol, cari penyebabnya atau isi alasannya.
8. **Project properti dengan unit yang sedang dibangun** (DOC-25 K46): lakukan opname gudang dan cek progres unit di hari yang sama, lalu unggah **Biaya awal unit** (template tersendiri). Isi biaya per unit dan satu baris Kawasan. Bahan yang masih di gudang tidak dimasukkan di sini. Bila angkanya hasil taksiran, beri tanda taksiran. Bila totalnya berbeda dari saldo awal 146x, isi alasannya. Langkah ini tidak membuat jurnal.
   **Pekerjaan kontraktor yang sudah selesai tetapi belum ditagih** (DOC-25 K81) dimasukkan ke akun 2156 di file total per akun, satu baris per kontrak, dengan nomor SPK di keterangan. Isinya pekerjaan selesai dikurangi yang sudah ditagih, bukan yang sudah dibayar. Sebelum tanggal itu, minta kontraktor menagih pekerjaan yang sudah selesai.
   **Unit dan pembeli yang sudah berjalan** (DOC-25 K97), templat DOC-10 §3.20–§3.23:
   - Sales Admin memuat tipe unit, lalu daftar unit, di **Settings → Master Data Import**. Unit yang sudah terjual ditulis TERJUAL, supaya tidak ikut dijual lagi saat DBO menyetujui proyek.
   - Finance Administrator mengunggah berkas pembeli di layar ini, satu berkas per PT dengan lembar Pembeli dan Jadwal. Pakai kode pelanggan dan jangan menulis NIK.
   - Cek sejak sekarang: setiap PPJB yang sudah ditandatangani harus punya nomor dan tanggal. Yang kosong ditolak.
   - Bila totalnya berbeda dari 2121 dan 2122, cari sebabnya dulu. Biasanya ada pembeli batal yang uangnya belum kembali. Tulis itu di alasan dan simpan daftar namanya.
   - Controller menyetujuinya **sebelum** uang pembeli pertama dicatat. Langkah ini tidak membuat jurnal.
9. **Impor tambahan** (DOC-25 K57): pakai file berisi data yang belum dimuat saja. Bila akun dan project-nya sudah berisi, periksa saldo lama, tambahan, dan hasilnya di layar, lalu isi alasan.
10. **Salah impor:** buka impornya, klik **Ajukan pembatalan**, dan isi alasan. Setelah Controller menyetujui, seluruh isinya dibalik dan file yang sudah dibetulkan dapat dimuat lagi. Jangan membetulkannya dengan jurnal manual atau impor kedua.
11. **Kelebihan bayar yang masih ada setelah go-live** (DOC-25 K64): Finance membuat Payment Entry pengembalian ke pelanggan dengan akun 2123, lalu Accounting memverifikasinya. Jangan memotongkannya ke faktur baru lewat jurnal kecuali terpaksa, karena sisa faktur di layar tidak ikut berkurang. Bila terpaksa, catat selisihnya untuk pencocokan laporan umur.
12. **Dimuat dua tahap** (DOC-25 K65). Sebelum transaksi pertama 1 April, muat stok, faktur yang belum lunas, data unit dan pembeli, uang pembeli (2121 dan 2122), dan saldo bank. Saldo lainnya menyusul paling lambat 7 April dengan tanggal saldo yang sama. Bila satu PT belum selesai, minta persetujuan Finance Controller; pendampingan PT itu ikut diperpanjang (DOC-25 K90). Pada 29–31 Maret, unggah file cukup sampai **Preview** untuk mencari kesalahan, lalu ajukan file terakhir setelah catatan lama ditutup.

| Item | Isi |
|---|---|
| Kontrol | Pengaju tidak boleh menyetujui impornya sendiri (SOD-03). Tidak ada posting sebagian. Bila saldo dari beberapa sumber perlu diseimbangkan, gunakan akun ekuitas sementara **3900 Saldo awal sementara**, yang wajib bernilai nol setelah cut-over selesai (CFG-M02, ditetapkan 7 Des 2026). Bila modul operasional dipakai, file **tidak boleh** memuat akun 1150 Persediaan; saldo persediaan masuk lewat Stock Reconciliation Opening (SOP-32) yang menutup selisih di 3900 (BR-OPS-028). Impor kedua untuk Company yang sama boleh dilakukan dengan alasan, tetapi isi atau faktur yang sudah dimuat ditolak. |
| Hasil | Voucher OPENING POSTED; Trial Balance pembukaan tersedia. |
| Referensi | FD-13; FR-026, FR-027; SWL-07 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-004 / 005 | Kode akun di file adalah akun grup atau nonaktif. Perbaiki kode. |
| ACC-VAL-006 | Total file tidak seimbang. Periksa kembali atau gunakan akun Saldo Awal Sementara. |
| ACC-VAL-011 | Kode dimensi tidak ditemukan atau nonaktif. Periksa master dimensi. |
| ACC-VAL-003 | Tanggal saldo awal berada di periode tertutup. Ganti tanggal. |
| ACC-VAL-013 | Approve harus dilakukan pengguna lain. |
| OPS-VAL-065 | Isi file atau faktur itu sudah dimuat. Buka nomor impor yang disebut di pesan dan periksa dulu. |
| OPS-VAL-066 | Saldo awalnya sudah ada. Pastikan ini memang tambahan, lalu isi alasan. |
| OPS-VAL-067 | Isi alasan, atau batalkan dulu pembayaran yang disebut di pesan. |
| OPS-VAL-069 | Periksa baris angsuran faktur yang disebut: nomor angsuran harus terisi dan berbeda, tanggal dan nilai aslinya sama, dan total sisanya tidak melebihi nilai asli. |
| OPS-VAL-094 | Betulkan baris unit yang disebut: jumlah angsuran harus sama dengan harga, yang dibayar tidak melebihi tagihannya, satu unit satu pembeli, dan PPJB punya nomor serta tanggal. |
| OPS-VAL-095 | Total uang pembeli berbeda dari 2121 atau 2122. Cari sebabnya, lalu isi alasan. |

---

### SOP-10 Tutup buku bulanan

| Item | Isi |
|---|---|
| Tujuan | Menutup periode setelah semua transaksi selesai dan terekonsiliasi, sehingga angka periode tidak berubah lagi. |
| Pelaksana | Controller (`period.close`), mis. ua.ctrl |
| Frekuensi/pemicu | Bulanan, sesuai kalender SOP-17. |
| Prasyarat | Periode sebelumnya sudah CLOSED (bila kebijakan tutup berurutan aktif, FDD-11); kegiatan H+1 s.d. H+3 di SOP-17 selesai. |
| Menu | Accounting → Period Closing (SCR-15) |

**Langkah** [Tangkapan layar SCR-15 menyusul]

1. Buka **Accounting → Period Closing**, pilih periode (mis. November 2026).
2. Klik **Jalankan Checklist**. Sistem menilai item otomatis.
3. Tinjau hasil setiap item:

| Kode | Item | Jenis | Blocking | Bila FAIL |
|---|---|---|---|---|
| CL-01 | Tidak ada voucher DRAFT/SUBMITTED/APPROVED di periode | Otomatis | Ya | Minta Accountant posting/batalkan; minta Approver menyelesaikan antrean |
| CL-02 | Tidak ada pesan integrasi RECEIVED/PENDING_APPROVAL/TECHNICAL_FAILURE | Otomatis | Ya | Selesaikan lewat SOP-14 |
| CL-03 | Trial Balance seimbang | Otomatis | Ya | Laporkan ke Service Desk segera |
| CL-04 | Rekonsiliasi integrasi tanpa item MISSING | Otomatis | Ya | Jalankan SOP-15 dan tindak lanjuti |
| CL-05 | Akun Saldo Awal Sementara bernilai nol (periode go-live) | Otomatis | Tidak | Buat jurnal pembersihan |
| CL-06 | Jurnal penyesuaian/akrual sudah direview | Manual | Ya | Review dan beri catatan |
| CL-07 | Rekonsiliasi semua rekening bank PT sudah ditandatangani di sistem (FD-27) | Otomatis | Ya | Minta Treasury Grup menyelesaikan rekonsiliasi (SOP-21) |
| CL-08 | Tidak ada saldo project negatif di rekening bersama tanpa penjelasan | Otomatis | Tidak | Isi penjelasan; koordinasikan pemindahan dana dengan Treasury Grup (SOP-22) |
| CL-09 | Tidak ada dokumen penjualan, pembelian, atau stok yang belum selesai | Otomatis | Tidak, peringatan | Submit atau batalkan dokumennya |
| CL-10 | Tidak ada hitung ulang nilai stok yang gagal | Otomatis | Tidak, peringatan | Perbaiki penyebabnya, jalankan ulang (SOP-31) |
| CL-11 | Nilai stok sama dengan akun persediaan 1150 | Otomatis | Tidak, peringatan | Telusuri selisih (SOP-32 bagian C) |
| CL-12 | Tidak ada saldo 2150/2155 yang lama menggantung | Otomatis | Tidak, peringatan | Cocokkan penerimaan barang dengan faktur |
| CL-13 | Tidak ada pemakaian bahan bangunan yang belum dibagi ke unit | Otomatis | Tidak, peringatan | Admin Logistik membagi ke unit atau Kawasan (SOP-31 langkah 3a) |

4. Untuk item manual, isi hasil (PASS atau ACCEPTED_EXCEPTION) dan **catatan**. Item otomatis yang FAIL tidak dapat diterima sebagai pengecualian; perbaiki sumber masalahnya lalu jalankan checklist lagi.
5. Bila semua item blocking PASS atau diterima, klik **Tutup Periode** dan konfirmasi.

| Item | Isi |
|---|---|
| Kontrol | Periode CLOSED menolak posting baru, termasuk reversal. Penutupan tercatat di riwayat periode dan audit. Desember ditutup seperti bulan lain; tutup tahun adalah langkah terpisah (SOP-40, DOC-25 K78). Periode ditutup **per PT**. Laporan Project ke atas menampilkan berapa PT terkait yang sudah CLOSED; laporan dianggap final bila semuanya sudah tutup. |
| Hasil | Periode CLOSED; pengguna terkait menerima notifikasi. |
| Referensi | FD-14, FD-27; FR-024, FR-025, FR-027, FR-047; SWL-08, SD-04 |

**Pantau omzet per PT setiap bulan** (DOC-25 K68). Accounting membandingkan omzet PT sejak awal tahun buku dengan Rp 4.800.000.000. Catat **dua angka terpisah** (DOC-25 K91): **(a) yang sudah diserahkan**, yaitu pendapatan di Laba Rugi per PT, sebagai batas pasti; dan **(b) termasuk uang yang diterima**, yaitu (a) ditambah saldo 2121 dan 2122, sebagai peringatan dini. Tindakan di bawah mengikuti angka yang lebih besar, sampai konsultan pajak memastikan yang mana yang dihitung (TA-25). Contoh karangan: (a) Rp 1,5 miliar dan (b) Rp 5,5 miliar berarti hubungi konsultan sekarang, tetapi belum tentu sudah wajib PKP.

| Omzet sejak awal tahun buku | Tindakan |
|---|---|
| Mencapai Rp 3.840.000.000 (80%) | Beri tahu Finance Controller dan konsultan pajak |
| Melewati Rp 4.800.000.000 dan PT belum PKP | Bila angka (a) yang melewati: laporkan untuk dikukuhkan PKP sebelum akhir tahun buku itu. Bila baru angka (b): minta jawaban tertulis konsultan pajak sebelum akhir tahun buku. Setelah dikukuhkan, isi status PKP di data PT (SCR-02) |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-023 | Masih ada item checklist wajib yang belum terpenuhi. Lihat daftar FAIL. |
| ACC-VAL-031 | Tutup periode sebelumnya terlebih dahulu. |
| ACC-VAL-014 | Anda tidak memiliki izin close. Hubungi Tenant Administrator. |
| CL-07 FAIL | Ada rekening PT yang rekonsiliasinya belum ditandatangani. Hubungi Treasury Grup. |

---

### SOP-11 Membuka kembali periode

| Item | Isi |
|---|---|
| Tujuan | Membuka periode tertutup secara terkendali bila ada koreksi material yang harus dibukukan di periode tersebut. |
| Pelaksana | Controller (`period.reopen`) |
| Frekuensi/pemicu | Pengecualian; hanya atas permintaan yang disetujui sesuai kebijakan internal. |
| Prasyarat | Ada alasan tertulis dan persetujuan manajemen Finance di luar sistem **(Perlu konfirmasi** bentuk persetujuannya**)**. Pertimbangkan dulu reversal/koreksi di periode terbuka (SOP-08). |
| Menu | Accounting → Period Closing (SCR-15) |

**Langkah**

1. Buka **Accounting → Period Closing**, pilih periode CLOSED.
2. Klik **Buka Kembali**.
3. Isi **Alasan** (wajib), sebutkan nomor voucher/koreksi yang akan dibukukan.
4. Konfirmasi. Status periode menjadi OPEN; pengguna terkait menerima notifikasi.
5. Setelah koreksi selesai diposting, tutup kembali periode dengan SOP-10.

| Item | Isi |
|---|---|
| Kontrol | Reopen hanya mengubah periode yang dipilih; periode setelahnya tetap dengan statusnya. Semua reopen tercatat dan menjadi objek review audit (SOP-20). Disarankan reopen tidak dilakukan oleh orang yang membuat voucher koreksinya. |
| Hasil | Periode OPEN sementara, lalu CLOSED kembali. |
| Referensi | FD-14; FR-025, FR-027; SWL-08, SD-04 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-022 | Isi alasan reopen. |
| ACC-VAL-014 | Tidak memiliki izin reopen. |

---

### SOP-12 Menjalankan laporan dan drill-down

| Item | Isi |
|---|---|
| Tujuan | Meninjau saldo dan kinerja keuangan serta menelusuri angka sampai voucher sumber. |
| Pelaksana | Accountant, Finance Manager/Approver, Controller, Auditor (`report.view`) |
| Frekuensi/pemicu | Harian/bulanan sesuai kebutuhan; wajib saat tutup buku. |
| Prasyarat | Company aktif yang benar di header. |
| Menu | Reports → General Ledger (SCR-16), Trial Balance (SCR-17), Profit & Loss and Balance Sheet (SCR-18), Dimension Analysis (SCR-19) |

**Langkah** [Tangkapan layar SCR-16 s.d. SCR-19 menyusul]

1. Buka laporan yang dibutuhkan.
2. Isi filter: periode atau rentang tanggal, akun (opsi termasuk turunan), Cost Center, dimensi (ketik kode/nama seperti tag, boleh lebih dari satu nilai, opsi termasuk turunan), tipe voucher.
3. Klik **Jalankan**.
4. **General Ledger:** periksa saldo awal, baris transaksi, saldo berjalan, dan saldo akhir per akun. Klik nomor voucher untuk membuka voucher.
5. **Trial Balance:** pastikan total debit sama dengan total kredit. Atur opsi tampilkan saldo nol dan tingkat hierarki.
6. **Laba Rugi dan Neraca:** baca nilai per hierarki akun. Neraca memuat laba tahun berjalan dan laba tahun lalu yang belum ditutup.
7. **Arus Kas** (tab di layar yang sama): baca uang masuk dan keluar menurut Operasi, Investasi, dan Pendanaan. Saldo akhirnya harus sama dengan kas dan bank di Neraca. Bila ada baris "Belum dikelompokkan", minta Finance Administrator mengisi baris arus kas di akunnya (SCR-04).
8. **Analisis Dimensi:** pilih dimensi/Cost Center sebagai baris dan akun/kelompok akun sebagai kolom.
9. **Drill-down:** klik angka mana pun untuk melihat daftar GL entry dengan filter yang sama, lalu klik nomor voucher untuk membuka voucher, lalu tautan sumber bila Anda punya izin di modul operasional ERP.

**Laporan berjenjang (Kepala BU, Finance Project, Treasury Grup)** [Tangkapan layar SCR-33 menyusul]

1. Buka **Reports → Hierarchical Reports** (SCR-33). Node switcher hanya berisi node scope Anda dan turunannya. Finance Project yang mengawasi beberapa project melihat setiap project yang menjadi scope-nya.
2. Pilih node: Organisasi, BU, Project, PT utuh, atau porsi PT di satu project.
3. Pilih laporan (Neraca, Laba Rugi, Arus Kas, Neraca Saldo). Kolom menampilkan tingkat di bawah node (Organisasi › BU › Project › sub-project, tanpa subtotal Sub BU); klik nama kolom untuk turun satu tingkat.
4. Gunakan **Matriks PT × Project** untuk melihat PT yang ikut beberapa project.
5. Klik angka untuk drill-down sampai jurnal dan, untuk akun bank, sampai mutasi rekening koran.
6. Saldo sub-project selalu ikut dijumlahkan ke project induknya (R-22.8). Untuk melihat satu sub-project saja, pilih node sub-project itu.

**Saldo akun per Project dan PT dari Chart of Accounts** [Tangkapan layar SCR-04 menyusul]

1. Buka **Settings → Chart of Accounts** (SCR-04), pilih tampilan **Tree** atau **Tabel**.
2. Isi slicer: node struktur (Organisasi/BU/Project), PT, dan periode. Slicer Project dan PT adalah filter terpisah.
3. Klik saldo akun untuk membuka General Ledger (SCR-16) dengan filter yang sama.

| Item | Isi |
|---|---|
| Kontrol | Laporan hanya memuat voucher POSTED dan REVERSED (draft tidak ikut). Filter Company/periode/dimensi tetap terbawa di setiap tingkat drill-down. Laporan yang terlalu besar dialihkan ke ekspor latar belakang (SOP-13). Total Analisis Dimensi tanpa filter nilai harus sama dengan Trial Balance. Perbandingan periode di Laba Rugi tersedia pada fase P1. Pada laporan berjenjang: node di atas scope Anda terkunci; porsi PT di project di luar scope tidak dihitung; laporan Project ke atas berlabel **"Laporan manajemen, belum dieliminasi antar-PT"** karena transaksi antar-PT belum dieliminasi (BR-020). |
| Hasil | Informasi saldo yang dapat ditelusuri. |
| Referensi | FD-15, FD-28, FD-31; FR-028–FR-031, FR-067, FR-043, FR-044, FR-057; SWL-09, SD-07, SD-09 |

**Masalah umum**

| Kondisi | Tindakan |
|---|---|
| Angka tidak sesuai harapan | Periksa Company aktif dan filter; drill-down ke GL entry. |
| Pemberitahuan dialihkan ke ekspor | Pantau di **My Exports** (SOP-13). |
| Detail sumber tidak tampil | Anda tidak punya izin di modul operasional ERP; hanya referensi sumber yang ditampilkan. |
| ACC-WARN-004 | Ada uang yang belum dikelompokkan di Arus Kas. Isi baris arus kas di akun yang disebut (SCR-04), lalu jalankan ulang. |
| ACC-WARN-005 | Saldo akhir Arus Kas berbeda dari Neraca. Jangan mengoreksi dengan jurnal; laporkan ke tim IT. |
| Arus Kas setahun 2027 tidak memuat Januari–Maret | Transaksinya ada di catatan lama. Ekspor laporannya, lalu tambahkan angka tiga bulan itu di file Excel (DOC-25 K79). |
| ACC-VAL-001 | Company di luar akses Anda. Ganti Company melalui switcher. |

---

### SOP-13 Ekspor laporan

| Item | Isi |
|---|---|
| Tujuan | Mengambil file laporan untuk analisis atau arsip secara terkendali. |
| Pelaksana | Pengguna laporan dengan `report.export` |
| Frekuensi/pemicu | Sesuai kebutuhan; tutup buku bulanan. |
| Prasyarat | Laporan sudah dijalankan dengan filter yang benar. |
| Menu | Reports → (laporan apa pun) → **Ekspor**; Reports → My Exports (SCR-20) |

**Langkah** [Tangkapan layar SCR-20 menyusul]

1. Jalankan laporan dengan filter yang diinginkan (SOP-12).
2. Klik **Ekspor**, pilih format **XLSX** atau **CSV**.
3. Buka **Reports → My Exports**, pantau status: QUEUED → RUNNING → COMPLETED.
4. Setelah COMPLETED (Anda juga mendapat notifikasi), klik **Unduh**.
5. Periksa header file (nama laporan, Company, filter, pembuat, waktu, presisi) dan pastikan baris total sama dengan tampilan layar.

| Item | Isi |
|---|---|
| Kontrol | File hanya dapat diunduh oleh peminta dan kedaluwarsa setelah 7 hari (status EXPIRED). Bila akses Company Anda dicabut sebelum job selesai, ekspor gagal. Jangan meneruskan file ke pihak yang tidak berwenang. Format PDF tersedia pada fase P1. |
| Hasil | File XLSX/CSV sesuai filter dan hak akses. |
| Referensi | FD-16; FR-032; SWL-09 |

**Masalah umum**

| Kondisi | Tindakan |
|---|---|
| Status FAILED karena izin | Hubungi Tenant Administrator untuk memeriksa akses. |
| Status EXPIRED | Jalankan ekspor ulang. |

---

### SOP-14 Monitoring dan penanganan pesan integrasi

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap transaksi yang masuk lewat integrasi berhasil diposting atau ditindaklanjuti. Status gagal dan **Coba Ulang** hanya muncul untuk sumber luar (API). Dokumen modul ERP yang ditolak Accounting langsung dibatalkan dan tetap Draft, lalu diperbaiki di dokumennya (DOC-09 R-17.7). |
| Pelaksana | Finance Administrator (`integration.monitor`, `integration.retry`) |
| Frekuensi/pemicu | Harian; segera saat ada notifikasi pesan gagal melebihi ambang. |
| Prasyarat | — |
| Menu | Integration → Integration Monitor (SCR-21) |

**Langkah** [Tangkapan layar SCR-21 menyusul]

1. Buka **Integration → Integration Monitor**.
2. Filter **Status** = TECHNICAL_FAILURE, QUARANTINED, VALIDATION_FAILED, lalu rentang tanggal terima.
3. Buka pesan untuk melihat payload ringkas, riwayat percobaan, error, dan correlation ID.
4. Tindakan sesuai status:

| Status | Arti | Tindakan |
|---|---|---|
| RECEIVED | Diterima, sedang diproses | Pantau; bila lama tidak berubah, laporkan ke Service Desk |
| PENDING_APPROVAL | Voucher menunggu approval | Ingatkan approver (SOP-06) |
| POSTED | Berhasil | Tidak perlu tindakan |
| VALIDATION_FAILED | Data dari modul operasional ERP tidak valid | Beri tahu pemilik modul operasional ERP untuk memperbaiki data dan mengirim ulang dengan idempotency key baru; klik **Tandai Ditindaklanjuti** dengan catatan |
| TECHNICAL_FAILURE | Gangguan teknis | Klik **Coba Ulang**; bila tetap gagal, laporkan correlation ID ke Service Desk |
| QUARANTINED | Company/sumber tidak sah | Laporkan ke pemilik modul operasional ERP dan Service Desk; klik **Tandai Ditindaklanjuti** |
| REJECTED | Ditolak approver | Koordinasikan dengan pemilik modul operasional ERP |

| Item | Isi |
|---|---|
| Kontrol | **Coba Ulang** hanya untuk TECHNICAL_FAILURE dan tidak menggandakan posting. Pesan VALIDATION_FAILED tidak dapat dicoba ulang dari sini; perbaikan harus dari modul operasional ERP. Pesan yang belum selesai akan menahan tutup buku (CL-02). |
| Hasil | Tidak ada pesan gagal yang tertinggal tanpa tindak lanjut. |
| Referensi | FD-17, FD-18; FR-033–FR-035; SWL-05, SWL-10, SD-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-026 | Modul operasional ERP mengirim ulang dengan idempotency key sama tetapi isi berbeda. Minta modul operasional ERP memakai key baru. |
| ACC-VAL-004–012 pada pesan | Kesalahan data akun/Cost Center/dimensi dari modul operasional ERP. Teruskan ke pemilik modul operasional ERP. |

---

### SOP-15 Rekonsiliasi transaksi sumber

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap dokumen sumber memiliki hasil pembukuan dan nilainya cocok. |
| Pelaksana | Controller (`integration.reconcile`) |
| Frekuensi/pemicu | Minimal bulanan sebelum tutup buku (H+2 di SOP-17); disarankan mingguan untuk volume tinggi. |
| Prasyarat | Daftar dokumen pembanding dari modul operasional ERP tersedia sesuai kontrak per modul **(Perlu konfirmasi)**. |
| Menu | Integration → Integration Reconciliation (SCR-22) |

**Langkah** [Tangkapan layar SCR-22 menyusul]

1. Buka **Integration → Integration Reconciliation**.
2. Pilih **Source system** (mis. SALES) dan rentang tanggal (mis. 1–30 November 2026).
3. Klik **Jalankan**.
4. Baca ringkasan: jumlah POSTED, PENDING, REJECTED, FAILED, MISSING, AMOUNT_MISMATCH.
5. Buka daftar item pengecualian. Untuk setiap item, catat tindak lanjut:
   - **MISSING**: dokumen sumber tidak punya hasil pembukuan. Minta modul operasional ERP mengirim ulang.
   - **AMOUNT_MISMATCH**: nilai berbeda. Telusuri voucher dan dokumen sumber; koreksi via SOP-08 bila kesalahan di Accounting.
   - **FAILED/PENDING/REJECTED**: tangani lewat SOP-14 atau SOP-06.
6. Ekspor hasil rekonsiliasi sebagai bukti tutup buku.
7. Jalankan ulang hingga tidak ada item MISSING (syarat CL-04).

| Item | Isi |
|---|---|
| Kontrol | Item MISSING menahan tutup buku (CL-04). Simpan bukti ekspor rekonsiliasi. |
| Hasil | Laporan rekonsiliasi tanpa pengecualian yang belum ditindaklanjuti. |
| Referensi | FD-18; FR-036; SWL-10 |

---

### SOP-16 Penanganan error validasi (panduan pesan ACC-VAL)

| Item | Isi |
|---|---|
| Tujuan | Membantu semua pengguna memahami arti pesan error dan tindakan yang tepat. |
| Pelaksana | Semua pengguna |
| Frekuensi/pemicu | Saat pesan ACC-VAL muncul di panel validasi atau respons integrasi. |
| Menu | Panel validasi di layar terkait |

**Cara umum:** klik pesan di panel validasi untuk menuju field. Perbaiki semua error sekaligus, lalu klik **Validasi** lagi. Untuk error teknis, salin correlation ID dan hubungi Service Desk. Pesan **OPS-VAL-xxx** berasal dari modul operasional (DOC-19 §5, DOC-18 §9); yang paling sering dijelaskan di tabel Masalah umum SOP-27–SOP-32.

| Kode | Arti sederhana | Tindakan Anda | Hubungi bila perlu |
|---|---|---|---|
| ACC-VAL-001 | Company tidak ditemukan atau di luar akses Anda | Pastikan Company aktif di header benar | Tenant Administrator |
| ACC-VAL-002 | Tanggal tidak termasuk tahun buku yang terdaftar, atau tahun buku tumpang tindih | Perbaiki tanggal posting/rentang fiscal year | Finance Administrator |
| ACC-VAL-003 | Periode sudah ditutup | Pilih tanggal di periode OPEN | Controller (reopen, SOP-11) |
| ACC-VAL-004 | Akun yang dipilih adalah akun grup | Pilih akun posting di bawah grup tersebut | — |
| ACC-VAL-005 | Akun tidak aktif pada tanggal tersebut | Pilih akun aktif | Finance Administrator |
| ACC-VAL-006 | Debit dan kredit tidak seimbang | Periksa nominal hingga selisih 0 | — |
| ACC-VAL-007 | Satu baris berisi debit dan kredit, nol, atau negatif | Isi hanya debit atau kredit dengan nilai lebih dari nol | — |
| ACC-VAL-008 | Akun mewajibkan atau melarang Cost Center | Isi atau kosongkan Cost Center | — |
| ACC-VAL-009 | Cost Center nonaktif, berupa grup, atau bukan milik Company | Pilih Cost Center posting yang aktif | Finance Administrator |
| ACC-VAL-010 | Dimensi wajib belum diisi | Isi nilai dimensi yang disebut | — |
| ACC-VAL-011 | Nilai dimensi tidak aktif atau di luar Company | Pilih nilai lain | Finance Administrator / pemilik master |
| ACC-VAL-012 | Nilai dimensi tidak diizinkan untuk akun tersebut | Pilih nilai yang diizinkan | Finance Administrator (Dimension Filter) |
| ACC-VAL-013 | Melanggar pemisahan tugas (approve voucher sendiri/dua step) | Serahkan ke approver lain | Atasan/Finance Controller |
| ACC-VAL-014 | Anda tidak memiliki izin untuk aksi ini | — | Tenant Administrator |
| ACC-VAL-015 | Voucher tidak dalam status yang dapat diubah | Untuk voucher POSTED gunakan Reversal (SOP-08) | — |
| ACC-VAL-016 | Selisih pembulatan melebihi batas round-off otomatis | Seimbangkan baris secara manual | — |
| ACC-VAL-017 | Initial setup belum selesai atau akun round-off belum diatur | — | Finance Administrator (SOP-01) |
| ACC-VAL-018 | Tipe voucher belum punya series nomor default | — | Finance Administrator (SOP-04) |
| ACC-VAL-019 | Kode sudah dipakai | Gunakan kode lain | — |
| ACC-VAL-020 | Induk hierarki tidak valid atau membentuk siklus | Pilih induk grup lain di Company yang sama | — |
| ACC-VAL-021 | Voucher sudah direversal | Buka voucher reversal yang ditautkan | — |
| ACC-VAL-022 | Alasan wajib diisi | Isi alasan yang jelas | — |
| ACC-VAL-023 | Item checklist tutup buku wajib belum terpenuhi | Selesaikan item FAIL | Controller |
| ACC-VAL-024 | Fieldname dimensi tidak valid, duplikat, atau dicadangkan | Ganti fieldname (huruf kecil, angka, garis bawah) | — |
| ACC-VAL-025 | Parameter setup terkunci setelah posting pertama | Hanya kenaikan presisi yang dimungkinkan | Finance Administrator |
| ACC-VAL-026 | Idempotency key sudah dipakai dengan isi berbeda | — | Pemilik modul operasional ERP |
| ACC-VAL-027 | Aturan bertabrakan dengan aturan lain di prioritas sama | Ubah prioritas, kondisi, atau tanggal berlaku | — |
| ACC-VAL-028 | Tipe atau ukuran lampiran melebihi batas | Gunakan PDF/JPG/PNG/XLSX/CSV ≤ 10 MB, maks. 20 file | — |
| ACC-VAL-029 | Ada akun posting belum terpetakan di definisi laporan (P1) | Petakan akun yang disebut | Finance Administrator |
| ACC-VAL-030 | Tidak ada aturan approval yang berlaku | — | Finance Administrator (SOP-39) |
| ACC-VAL-031 | Periode sebelumnya belum ditutup | Tutup periode sebelumnya dahulu | Controller |
| ACC-VAL-032 | Company belum aktif untuk transaksi | — | Finance Administrator (SOP-01) |
| ACC-VAL-033 | Project tidak ditugaskan ke PT ini pada tanggal posting | Pilih project yang ditugaskan, atau periksa tanggal posting | Finance Controller grup (SOP-23) |
| ACC-VAL-034 | Voucher tidak seimbang per project | Seimbangkan setiap project, atau pakai pemindahan dana antar-project (SOP-22) | — |
| ACC-VAL-035 | Baris bank tanpa rekening, atau project tidak terdaftar di rekening itu | Pilih rekening, lalu project yang terdaftar untuk rekening tersebut | Treasury Grup |
| ACC-VAL-036 | PT lawan wajib diisi untuk akun antar-perusahaan | Pilih PT lawan transaksi (harus berbeda dari PT Anda) | — |
| ACC-VAL-037 | Posting membuat saldo project di rekening bersama negatif dan kebijakan memblokirnya | Pindahkan dana antar-project dulu (SOP-22) atau pilih rekening lain | Treasury Grup |
| ACC-VAL-038 | Rekonsiliasi belum dapat ditandatangani: masih ada mutasi tanpa jurnal/project, atau penanda tangan sama dengan penyiap (SOD-09) | Selesaikan item rekonsiliasi; minta penanda tangan lain | Treasury Grup |
| ACC-VAL-039 | Voucher memakai akun atau rekening bank milik PT lain. Satu voucher hanya untuk satu PT | Hapus baris PT lain; catat ke akun 1130 Piutang antar-PT atau 2140 Utang antar-PT dan isi pasangan di PT lawan (SOP-26) | — |
| ACC-VAL-040 | Node struktur ditempatkan di bawah induk yang tidak diizinkan (mis. BU di bawah Project, atau Project langsung di bawah Organisasi) | Pilih induk yang sah: BU di bawah Organisasi; Project di bawah BU atau Project lain (sub-project) | Finance Administrator (SOP-25) |

**Peringatan (tidak menghentikan proses):**

| Kode | Arti sederhana | Tindakan Anda | Hubungi bila perlu |
|---|---|---|---|
| ACC-WARN-001 | Saldo project di rekening bersama mendekati negatif (di bawah batas CFG-P04) | Rencanakan pendanaan project; hindari pembayaran besar sebelum dana masuk | Treasury Grup |
| ACC-WARN-002 | Saldo project di rekening bersama negatif: project memakai dana project lain | Konfirmasi ke Treasury Grup; catat pemindahan dana antar-project (SOP-22) | Treasury Grup |

| Item | Isi |
|---|---|
| Referensi | FSD §6; NFR-014 |

---

### SOP-17 Kalender tutup buku bulanan

| Item | Isi |
|---|---|
| Tujuan | Menyelaraskan kegiatan tutup buku agar periode dapat ditutup tepat waktu. |
| Pelaksana | Koordinator: Controller; peserta: Accountant, Approver, Finance Administrator, Treasury Grup |
| Frekuensi/pemicu | Setiap akhir bulan. H = hari kerja terakhir bulan berjalan; H+n = hari kerja ke-n setelahnya. |
| Prasyarat | Jadwal disepakati Finance; target hari tutup H+5 (CFG-I09 checklist, ditetapkan 7 Des 2026). |

| Hari | Kegiatan | Penanggung jawab | SOP |
|---|---|---|---|
| H−2 s.d. H | Ingatkan semua pihak tenggat; selesaikan voucher rutin; pantau Integration Monitor | Controller, Accountant, Finance Administrator | SOP-05, SOP-14 |
| H+1 | Bukukan akrual dan penyesuaian; submit semua draft periode | Accountant | SOP-05 |
| H+1 | Tangani pesan integrasi gagal; minta modul operasional ERP mengirim ulang yang tertinggal | Finance Administrator | SOP-14 |
| H+2 | Selesaikan antrean Approval Inbox | Approver | SOP-06 |
| H+2 | Posting semua voucher APPROVED; batalkan draft yang tidak dipakai | Accountant | SOP-07 |
| H+2 | Jalankan rekonsiliasi per source system | Controller | SOP-15 |
| H+3 | Review Trial Balance, GL akun utama, Analisis Dimensi; koreksi bila perlu | Accountant, Controller | SOP-12, SOP-08 |
| H+1 s.d. H+3 | Impor rekening koran semua rekening PT, cocokkan, buat/posting jurnal mutasi tanpa jurnal, tanda tangan rekonsiliasi (CL-07) | Treasury Grup (tingkat Organisasi); Finance PT memposting bila CFG-P01 = `PREPARE` | SOP-21 |
| H+3 | Periksa saldo project di rekening bersama; jelaskan saldo negatif (CL-08) | Treasury Grup, Controller | SOP-22 |
| H+4 | Jalankan checklist; selesaikan item FAIL; isi item manual | Controller | SOP-10 |
| H+5 | Tutup periode; ekspor Trial Balance, Laba Rugi, Neraca, Arus Kas sebagai arsip | Controller | SOP-10, SOP-13 |
| H+5 | Distribusi laporan ke manajemen | Finance Manager | SOP-13 |

**Contoh: penutupan November 2026** (hari kerja terakhir 30 November 2026; akhir pekan dikecualikan)

```mermaid
gantt
    title Kalender tutup buku November 2026
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    excludes weekends
    section Accountant
    Voucher rutin dan draft                 :a1, 2026-11-26, 3d
    Akrual dan penyesuaian, submit draft    :a2, 2026-12-01, 1d
    Posting voucher APPROVED                :a3, 2026-12-02, 1d
    Review TB dan koreksi                   :a4, 2026-12-03, 1d
    section Approver
    Selesaikan Approval Inbox            :b1, 2026-12-02, 1d
    section Finance Administrator
    Pantau dan tangani pesan integrasi      :c1, 2026-11-26, 4d
    section Treasury Grup
    Impor dan cocokkan rekening koran       :t1, 2026-12-01, 2d
    Tanda tangan rekonsiliasi bank          :t2, 2026-12-03, 1d
    section Controller
    Rekonsiliasi integrasi                  :d1, 2026-12-02, 1d
    Review saldo project dan TB             :d2, 2026-12-03, 1d
    Jalankan checklist                      :d3, 2026-12-04, 1d
    Tutup periode dan arsip laporan         :milestone, d4, 2026-12-07, 0d
```

| Item | Isi |
|---|---|
| Kontrol | Voucher yang terlambat setelah periode ditutup harus dibukukan di periode berikutnya atau melalui SOP-11 bila material. |
| Hasil | Periode ditutup sesuai jadwal dengan arsip laporan. |
| Referensi | FD-14, FD-27; SWL-01, SWL-08, SWL-13 |

---

### SOP-18 Pengelolaan user, role, dan review akses

| Item | Isi |
|---|---|
| Tujuan | Memberikan akses sesuai tugas (least privilege) dan meninjaunya secara berkala. |
| Pelaksana | Tenant Administrator (`user.manage`) |
| Frekuensi/pemicu | Saat karyawan masuk/pindah/keluar; review akses berkala per kuartal (CFG-J05, ditetapkan 7 Des 2026). |
| Prasyarat | Akun login user sudah dibuat; permintaan akses disetujui atasan. |
| Menu | Administration → Users & Roles (SCR-23) |

**A. Memberi atau mengubah akses** [Tangkapan layar SCR-23 menyusul]

1. Buka **Administration → Users & Roles**, cari user (mis. ua.acc1).
2. Klik **Tambah Role**, pilih role (mis. `ACCOUNTANT`).
3. Pilih **Scope**: Tenant, Company (pilih CMP-A1), atau **Unit organisasi** (ORG_UNIT: Organisasi, BU, atau Project). Scope unit organisasi dipakai untuk role `GROUP_TREASURY` (Organisasi), `BU_HEAD`, `PROJECT_FINANCE`, dan `BU_APPROVER` (DBO; hanya BU atau project). Selain untuk DBO, scope ini hanya memberi hak baca laporan node tersebut dan turunannya, bukan hak transaksi (BR-019). Layar hanya menampilkan scope yang diizinkan role itu, misalnya role DBO tidak dapat diberikan untuk PT (ACC-VAL-048, DOC-25 K77). Untuk user yang mengawasi beberapa project, tambahkan role `PROJECT_FINANCE` sekali per project (satu baris scope per project); untuk pengawas satu BU utuh, cukup `BU_HEAD` dengan scope BU tersebut (D-ORG-16).
4. Isi masa berlaku (dari/sampai) bila akses sementara, lalu **Simpan**. Untuk pengganti DBO yang berhalangan: pilih role **DBO** (`BU_APPROVER`), pilih project-nya, isi **Menggantikan**, lalu isi kedua tanggalnya. Cara memilih orangnya ada di bagian **Pengganti DBO** di bawah.
5. Perhatikan peringatan kombinasi role (mis. `voucher.create` + `voucher.approve`, SOD-07). Lanjutkan hanya bila sudah disetujui.

**B. Mencabut akses**

1. Buka user, ubah status role menjadi nonaktif atau isi tanggal **sampai**, lalu **Simpan**. Akses dicabut pada aksi berikutnya user.

**Pengganti DBO** (DOC-25 K87)

1. DBO menentukan penggantinya sebelum cuti, satu orang per lokasi. Dahulukan DBO lokasi lain, lalu DBO Muda (boleh ditunjuk, DOC-25 K98), dan terakhir Supervisor. Sebaiknya bukan Finance proyek atau admin lokasi itu.
2. Tenant Administrator memberi rolenya seperti langkah A. Tanpa tanggal berakhir, sistem menolak.
3. **Jangan mencabut hak DBO tetap.** Ia tetap dapat memutuskan dari jauh, dan pengajuan milik penggantinya menunggu dia.
4. Bila DBO tetap tidak dapat dihubungi, beri hak sementara ke DBO lain untuk memutuskan pengajuan milik pengganti.
5. Persetujuan proyek, RAB, dan harga terendah sebaiknya menunggu bila DBO kembali dalam 5 hari kerja. Sistem tidak menahannya.

Bila penggantinya Supervisor, biaya non-PO yang sudah ia setujui sebagai Supervisor tidak dapat ia setujui lagi sebagai pengganti. Biaya itu menunggu DBO tetap.

**Login dua langkah** (DOC-25 K84, K98)

- Pengguna dengan role yang mewajibkannya mendaftarkan aplikasi autentikator saat login pertama, lalu menyimpan kode cadangannya.
- **HP hilang:** satu admin mengajukan reset setelah memastikan identitas pengguna. Admin lain menyetujuinya. Semua sesi pengguna itu dihentikan, lalu ia mendaftarkan HP barunya.

**C. Review akses berkala**

1. Ekspor laporan **Hak akses per user**.
2. Kirim ke pemilik proses untuk konfirmasi; cabut akses yang tidak diperlukan.
3. Simpan bukti review.

| Item | Isi |
|---|---|
| Kontrol | `TENANT_ADMIN` tidak otomatis memiliki akses keuangan (SOD-04). Service account (`INTEGRATION_SERVICE`) tidak boleh diberi permission approve, close, reopen, atau `*.manage` (SOD-05). Semua perubahan tercatat dengan nilai sebelum/sesudah. Bila satu orang memegang Treasury Grup sekaligus Finance PT, pastikan sesuai parameter CFG-P02/CFG-P03 dan tercatat di laporan kombinasi role (SOD-07, SOD-08, SOD-09). |
| Hasil | Akses user sesuai tugas dan terdokumentasi. |
| Referensi | FD-19, FD-28; FR-003, FR-004, FR-044; D-ORG-16; SWL-11 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| Kombinasi role ditolak | Melanggar SOD-05. Pilih role lain. |
| Peringatan SOD-07 | Pastikan aturan self-approval nonaktif dan kombinasi disetujui. |

---

### SOP-19 Persetujuan akses dukungan platform

| Item | Isi |
|---|---|
| Tujuan | Mengizinkan operator platform membantu troubleshooting secara terbatas, sementara, dan tercatat. |
| Pelaksana | Tenant Administrator (`support.approve`) |
| Frekuensi/pemicu | Saat ada permintaan akses dukungan (notifikasi in-app; email belum tersedia, CFG-N04). |
| Prasyarat | Ada tiket dukungan yang relevan. |
| Menu | Administration → Support Access (SCR-24) |

**Langkah** [Tangkapan layar SCR-24 menyusul]

1. Buka **Administration → Support Access**, pilih permintaan berstatus REQUESTED.
2. Periksa **alasan**, **scope Company**, **mode** (baca atau baca-tulis), dan **durasi**.
3. Klik **Setujui** bila sesuai tiket, atau **Tolak** dengan alasan. Pilih mode baca saja bila memungkinkan.
4. Selama sesi aktif, pantau daftar aksi operator di detail sesi.
5. Klik **Akhiri Sesi** bila pekerjaan selesai sebelum kedaluwarsa.

| Item | Isi |
|---|---|
| Kontrol | Operator dukungan tidak dapat approve, posting, reversal, close, atau reopen (SOD-06). Durasi maksimum 4 jam (CFG-O01, ditetapkan 7 Des 2026). Semua aksi selama sesi tercatat. |
| Hasil | Sesi dukungan terdokumentasi dan berakhir tepat waktu. |
| Referensi | FD-20; FR-005; SWL-12 |

---

### SOP-20 Review audit trail

| Item | Isi |
|---|---|
| Tujuan | Memeriksa aksi sensitif dan perubahan konfigurasi sebagai bukti kontrol internal. |
| Pelaksana | Auditor, Controller (`audit.view`) |
| Frekuensi/pemicu | Bulanan setelah tutup buku; sesuai rencana audit. |
| Prasyarat | — |
| Menu | Administration → Audit Trail (SCR-25) |

**Langkah** [Tangkapan layar SCR-25 menyusul]

1. Buka **Administration → Audit Trail**.
2. Isi filter: rentang waktu, pelaku, tipe objek, nomor objek, aksi, hasil (SUCCESS/DENIED/FAILED), atau correlation ID.
3. Fokus review bulanan yang disarankan:
   - reopen periode (alasan dan voucher yang dibukukan setelahnya);
   - reversal dan voucher koreksi;
   - perubahan Initial Setup (kenaikan presisi), series penomoran, aturan approval, Dimension Filter;
   - perubahan role dan kombinasi role sensitif;
   - sesi akses dukungan dan aksinya;
   - aksi dengan hasil DENIED berulang.
4. Buka detail event untuk melihat nilai sebelum/sesudah (data sensitif dimasking).
5. Ekspor hasil (memerlukan `report.export`) sebagai bukti review dan catat temuan.

| Item | Isi |
|---|---|
| Kontrol | Audit trail hanya-baca dan tidak dapat diubah siapa pun. |
| Hasil | Catatan review audit bulanan dengan temuan dan tindak lanjut. |
| Referensi | FD-21; FR-004, FR-020; NFR-003 |

---

### SOP-21 Rekonsiliasi bank dan rekening koran

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap mutasi di rekening koran semua PT tercatat di buku dengan project yang benar, dan saldo buku cocok dengan saldo bank. |
| Pelaksana | **Treasury Grup** di tingkat Organisasi (`GROUP_TREASURY`: `bank.statement.import`, `bank.reconcile`, `bank.reconciliation.sign`). Finance PT memposting jurnal dari rekening koran bila CFG-P01 = `PREPARE`. |
| Frekuensi/pemicu | Minimal bulanan sebelum tutup buku (SOP-17, H+1 s.d. H+3); disarankan mingguan untuk rekening bervolume tinggi. Untuk rekening penerimaan unit properti, impor mutasi mingguan masih **Usulan**; sekarang rekening koran diperoleh sekitar sebulan sekali (DOC-25 K37). |
| Prasyarat | Rekening terdaftar dengan project pemakainya (SCR-30); file rekening koran tersedia dalam format CFG-Q05 (awal: CSV per bank). |
| Menu | Cash & Bank → Bank Statement & Matching (SCR-31), Cash & Bank → Bank Reconciliation (SCR-32) |

**Langkah** [Tangkapan layar SCR-31, SCR-32 menyusul]

1. Buka **Cash & Bank → Bank Statement & Matching**, pilih rekening dan periode, klik **Impor** lalu unggah file rekening koran apa adanya, tanpa dipotong. Periksa pratinjau: baris yang dilewati, baris baru, dan baris mirip. Untuk baris mirip, pilih **Sama** atau **Transaksi lain**, lalu klik **Simpan** (DOC-25 K58). Bila tombol **Anggap sama semua** tersedia, baca dulu beberapa barisnya sebelum menekan; tombol itu baru dibuat bila contoh file bank membuktikan perlu (DOC-25 K92).
2. Klik **Cocokkan Otomatis**. Sistem mencocokkan mutasi ke baris jurnal akun bank berdasarkan aturan CFG-Q04 (nominal, tanggal, referensi, kode project). Baris yang cocok mendapat project dari jurnalnya.
3. Tinjau baris **UNMATCHED**:
   - **Ada di bank, belum di buku** (biaya admin, bunga, setoran tanpa keterangan): klik **Buat Jurnal dari Baris Ini**. Pilih project (wajib). Untuk rekening bersama, sistem mengusulkan alokasi pro-rata saldo project atau project default rekening (CFG-Q06).
     - Bila CFG-P01 = `PREPARE`: jurnal tersimpan sebagai draft dan diteruskan ke Finance PT untuk diposting (SOP-07).
     - Bila CFG-P01 = `PREPARE_POST`: Treasury Grup memposting sendiri. Bila CFG-P02 = Tidak, pemosting harus orang lain dari pembuat draft (SOD-08).
   - **Ada di buku, belum di bank** (cek/transfer belum kliring): biarkan sebagai item dalam perjalanan.
   - **Tidak relevan** (mis. koreksi bank yang saling meniadakan): tandai **IGNORED** dengan alasan.
4. Cocokkan manual baris yang tersisa: pilih baris rekening koran dan baris jurnal, klik **Cocokkan**. Bila satu transfer membayar beberapa unit atau faktur, pilih satu mutasi dan semua jurnalnya; begitu juga satu jurnal untuk beberapa mutasi. Total kedua sisi harus sama. Bila bank memotong biaya, buat dulu jurnal biayanya, lalu ikut pilih (DOC-25 K59).
5. Buka **Cash & Bank → Bank Reconciliation**, pilih rekening dan periode. Periksa: saldo buku + item dalam perjalanan − mutasi belum dicatat = saldo rekening koran. Periksa juga **saldo per project**.
6. Klik **Tandatangani**. Bila CFG-P03 = Tidak, penanda tangan harus berbeda dari penyiap (SOD-09).

| Item | Isi |
|---|---|
| Kontrol | Tanda tangan ditolak bila masih ada mutasi tanpa jurnal/project (ACC-VAL-038). Pemindahan dana antar-project dalam rekening yang sama tidak menghasilkan mutasi bank dan tidak perlu dicocokkan (SOP-22). File yang tumpang tindih tidak membuat baris ganda, dan saldonya harus sama dengan saldo di file. Salah rekening: batalkan impornya selama belum ada baris yang dicocokkan. Rekonsiliasi yang ditandatangani menjadi syarat CL-07 tutup buku. Semua aksi tercatat di audit trail. |
| Hasil | Rekonsiliasi bank per rekening per periode, ditandatangani, dengan saldo per project. |
| Referensi | FD-26, FD-27; FR-045–FR-047, BR-021, BR-022; R-BANK-01–R-BANK-05; CFG-P01–P03, CFG-Q03–Q06; SWL-13, SD-08 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-035 | Baris jurnal bank belum memilih rekening atau project tidak terdaftar di rekening. Perbaiki di draft. |
| ACC-VAL-038 | Selesaikan semua baris UNMATCHED dan celah tanggal, atau minta penanda tangan lain (SOD-09). |
| ACC-VAL-045 | File sudah pernah dimuat, saldonya tidak cocok, atau periodenya sudah ditandatangani. Unduh ulang file dari bank, atau buka kembali rekonsiliasinya. |
| ACC-VAL-046 | Batalkan dulu pencocokan atau jurnal dari baris itu, lalu batalkan impornya. |
| ACC-VAL-047 | Total mutasi dan jurnal yang dipilih tidak sama, atau salah satunya sudah dicocokkan. Periksa pilihan, tambahkan jurnal biaya bank bila ada, atau batalkan pencocokan lama. |
| ACC-VAL-049 | Tahun buku belum dapat ditutup. Tutup dulu semua periodenya dan tahun sebelumnya. Bila saldo berubah, muat ulang pratinjau (SOP-40). |
| ACC-WARN-003 | Ada tanggal yang belum dimuat. Unduh mutasi untuk tanggal itu, lalu impor. |
| ACC-VAL-013 | Pemosting sama dengan pembuat draft padahal CFG-P02 = Tidak (SOD-08). Serahkan ke orang lain. |

---

### SOP-22 Pemindahan dana antar-project dan pemantauan saldo project

| Item | Isi |
|---|---|
| Tujuan | Memindahkan dana antar-project dalam satu rekening bersama tanpa mutasi bank, dan memantau agar saldo setiap project tidak negatif. |
| Pelaksana | Finance, default Accountant (`bank.internal_transfer`; DOC-25 K8, 17 Des 2026); pemantauan oleh Treasury Grup dan Controller |
| Frekuensi/pemicu | Saat project membutuhkan dana dari project lain di rekening yang sama; saat muncul peringatan ACC-WARN-001 atau ACC-WARN-002; tinjauan mingguan saldo project. |
| Prasyarat | Rekening dipakai lebih dari satu project; persetujuan manajemen kedua project **(Perlu konfirmasi** bentuk persetujuannya**)**. |
| Menu | Cash & Bank → Bank Account (SCR-30), tab Saldo per Project dan aksi **Pemindahan Dana Antar-Project** |

**A. Memantau saldo project**

1. Buka **Cash & Bank → Bank Account**, pilih rekening bersama, buka tab **Saldo per Project**.
2. Perhatikan penanda:
   - **Kuning – ACC-WARN-001:** saldo project di bawah batas CFG-P04 (default Rp 100 jt; dapat berbeda per rekening). Rencanakan pendanaan sebelum pembayaran besar.
   - **Merah – ACC-WARN-002:** saldo project negatif, artinya project memakai dana project lain. Segera lakukan pemindahan dana atau setoran.
3. Peringatan yang sama tampil di Ringkasan laporan berjenjang dan saat posting jurnal bank.

**B. Mencatat pemindahan dana antar-project**

1. Pada rekening bersama, klik **Pemindahan Dana Antar-Project**.
2. Pilih **project pemberi**, **project penerima**, nominal, tanggal, dan alasan.
3. Simpan dan ajukan sesuai aturan approval PT. Sistem membentuk jurnal: bank project penerima bertambah, bank project pemberi berkurang, diseimbangkan dengan akun **Rekening antar-project** (BR-017).

| Item | Isi |
|---|---|
| Kontrol | Jurnal pemindahan tidak memiliki mutasi di rekening koran dan dikecualikan dari pencocokan. Akun Rekening antar-project harus bernilai nol di tingkat PT. Bila CFG-P05 = Ya, posting yang membuat saldo project negatif ditolak (ACC-VAL-037); default hanya peringatan. Saldo negatif pada akhir periode wajib dijelaskan (CL-08). |
| Hasil | Saldo rekening per project terpantau dan pemindahan dana terdokumentasi. |
| Referensi | FD-25; FR-050, FR-051, BR-017; R-BANK-03, R-BANK-06; CFG-P04, CFG-P05; SWL-15 |

---

### SOP-23 Inisiasi PT dan penugasan project baru

| Item | Isi |
|---|---|
| Tujuan | Menyiapkan PT yang terlibat di project baru secara cepat dan konsisten, lalu menugaskannya ke project. |
| Pelaksana | Finance Administrator (`pt.initiate`, `pt_assignment.manage`, `org.manage`); persetujuan Finance Controller grup; rekening oleh Treasury Grup |
| Frekuensi/pemicu | Saat project baru disetujui, atau PT yang ada dilibatkan di project lain. Organisasi bebas memilih PT dan jumlahnya (D-ORG-05). |
| Prasyarat | Template PT grup tersedia (CFG-Q07); data legal PT dan rekening bank tersedia. |
| Menu | Settings → Organization Tree (SCR-27), Company Setup from Template (SCR-34), Company–Project Assignment (SCR-28); Cash & Bank → Bank Account (SCR-30) |

**Langkah** [Tangkapan layar SCR-27, SCR-28, SCR-34 menyusul]

1. **Project:** di **Struktur Organisasi**, tambahkan node Project langsung di bawah BU yang tepat (atau di bawah project induk bila sub-project), isi tanggal mulai. Bila project termasuk kelompok tertentu, awali namanya dengan kelompok tersebut, mis. `Sub BU 2.1 - Project C1` (D-ORG-16).
2. **PT baru:** di **Inisiasi PT dari Template**, isi kode, nama legal, singkatan, NPWP, status PKP beserta tanggal mulainya, dan mata uang, lalu klik **Buat dari Template**. Sistem menyalin COA grup, kebijakan, tipe voucher dan series, aturan approval, dan checklist. Catat bila ada penyimpangan dari template.
3. Lengkapi fiscal year dan periode, Cost Center, serta akun round-off (Workbook §4.3 B2–B3).
4. **Rekening:** Finance Administrator mendaftarkan rekening PT beserta project pemakainya (SCR-30).
5. **Penugasan:** di **Penugasan PT–Project**, tambahkan PT ke project dengan tanggal mulai. Ulangi untuk setiap PT yang terlibat. Untuk PT yang sudah ada, cukup langkah 4 (bila perlu) dan 5.
6. **Aktifkan** PT (SCR-02) dan, bila ada, impor saldo awal per project (SOP-09).
7. **Project selesai:** isi tanggal selesai pada penugasan. PT tetap aktif dan dapat dipakai project lain.

| Item | Isi |
|---|---|
| Kontrol | Jurnal PT dengan project yang tidak ditugaskan pada tanggal posting ditolak (ACC-VAL-033). Filter dimensi project dan daftar project per rekening diperbarui otomatis dari penugasan. Semua perubahan struktur dan penugasan tercatat di audit trail. |
| Hasil | PT siap bertransaksi untuk project tersebut. |
| Referensi | FD-22, FD-23; FR-040, FR-041, FR-049, BR-018; CFG-Q01, CFG-Q02, CFG-Q07; D-ORG-16; SWL-14 |

---

### SOP-24 Alokasi biaya bersama PT

| Item | Isi |
|---|---|
| Tujuan | Membebankan biaya PT yang tidak terkait satu project (overhead, biaya umum) ke project yang diikuti PT, agar laporan per project lengkap. |
| Pelaksana | Accountant PT; approval sesuai aturan PT |
| Frekuensi/pemicu | Bulanan, sebelum tutup buku (SOP-17 H+1). |
| Prasyarat | Biaya bersama sudah dicatat ke project penampung **"Umum – PT x"**; persentase tiap project sudah diisi Finance, totalnya 100%, dan punya tanggal mulai berlaku (diputuskan 17 Des 2026, DOC-25 K18). |
| Menu | Accounting → Voucher (SCR-12) |

**Langkah**

1. Jalankan Laba Rugi porsi PT di project "Umum – PT x" untuk periode berjalan (SCR-33).
2. Hitung porsi tiap project sesuai persentase yang berlaku di bulan itu. Pastikan totalnya 100%. Contoh: sewa kantor HO dipakai tiga project dengan porsi 50%, 30%, dan 20%.
3. Buat voucher JOURNAL: kredit akun beban di project "Umum", debit akun beban yang sama di setiap project penerima. Pastikan setiap project seimbang, dibantu akun Rekening antar-project bila perlu (BR-017).
4. Lampirkan perhitungan alokasi, lalu submit (SOP-05).

| Item | Isi |
|---|---|
| Kontrol | Setelah alokasi, saldo beban project "Umum" untuk periode tersebut seharusnya nol atau dijelaskan. Voucher tidak seimbang per project ditolak (ACC-VAL-034). |
| Hasil | Biaya bersama terbagi ke project. |
| Referensi | FR-042, BR-017; CFG-Q06; `Struktur-Organisasi_DOC-13.md` §3.4 |

---

### SOP-25 Perubahan struktur organisasi

| Item | Isi |
|---|---|
| Tujuan | Mengubah struktur BU, Project, atau sub-project (mis. project pindah BU, project dijadikan sub-project, atau nama kelompok di nama project diganti) tanpa merusak laporan historis. |
| Pelaksana | Finance Administrator (`org.manage`) atas persetujuan Finance Controller grup |
| Frekuensi/pemicu | Saat restrukturisasi organisasi disetujui manajemen. |
| Prasyarat | Keputusan manajemen tertulis dengan tanggal efektif. |
| Menu | Settings → Organization Tree (SCR-27) |

**Langkah**

1. Buka **Struktur Organisasi**, pilih node yang berubah.
2. Klik **Pindahkan** atau **Ubah**, isi induk baru dan **tanggal efektif**. Induk yang sah: BU di bawah Organisasi; Project di bawah BU atau Project lain (sub-project). Kombinasi lain ditolak (ACC-VAL-040). Perubahan kelompok project cukup dengan mengubah nama project; induknya tetap BU. Jangan mengubah posisi lama secara langsung; sistem menutup posisi lama (`valid_to`) dan membuka posisi baru (`valid_from`).
3. Untuk node yang dihentikan, isi tanggal berakhir dan status INACTIVE. Node yang sudah dipakai transaksi tidak dihapus.
4. Periksa laporan berjenjang: laporan memakai struktur **per tanggal laporan** secara default, dengan opsi "struktur saat ini" untuk perbandingan.
5. Tinjau scope ORG_UNIT pengguna yang terdampak (SOP-18).

| Item | Isi |
|---|---|
| Kontrol | Perubahan tercatat di audit trail dengan nilai sebelum/sesudah. Hierarki tidak boleh membentuk siklus (ACC-VAL-040). Data transaksi historis tidak berubah. |
| Hasil | Struktur baru berlaku sejak tanggal efektif; laporan historis tetap konsisten. |
| Referensi | FD-22 (R-22.7–R-22.9), FD-28; FR-040; D-ORG-12, D-ORG-16; `Struktur-Organisasi_DOC-13.md` §3.10; OQ-IKG-01–04, OQ-IKG-10 |

---

### SOP-26 Jurnal antar-PT dan template jurnal

| Item | Isi |
|---|---|
| Tujuan | Mencatat transaksi yang melibatkan lebih dari satu PT (mutasi kas antar-PT, biaya bersama yang dibayar satu PT) tanpa mencampur buku PT, dan mempercepat jurnal rutin dengan template. |
| Pelaksana | Accountant PT pencatat, termasuk Accountant grup yang memegang beberapa PT; approval sesuai aturan PT. Kelola template: Finance Administrator (`master.manage`). |
| Frekuensi/pemicu | Setiap ada transaksi dengan PT lain; jurnal rutin. |
| Prasyarat | Akun 1130 Piutang antar-PT dan 2140 Utang antar-PT aktif di kedua PT. Project ditugaskan ke masing-masing PT pada tanggal posting. Periode kedua PT OPEN. |
| Menu | Accounting → Voucher (SCR-12); Accounting → Journal Template (SCR-36) |

**Langkah: jurnal antar-PT** [Tangkapan layar SCR-12 menyusul]

1. Pilih Company = PT yang mengeluarkan atau menerima uang (PT pencatat). Satu voucher hanya untuk PT ini.
2. Pilih jenis entri: **Contra Entry** untuk mutasi kas antar-PT, **Bank Entry** untuk pembayaran lewat bank, atau **Journal Entry**.
3. Isi baris di PT Anda. Untuk porsi PT lain, pakai akun **1130 Piutang antar-PT** (bila PT lain berutang kepada PT Anda) atau **2140 Utang antar-PT**, lalu isi PT lawan.
4. Di panel **Pasangan antar-PT**, isi sisi PT lawan: akun lawan, project, dan rekening bank PT lawan bila ada.
5. Periksa pratinjau voucher pasangan, lalu submit (SOP-05). Saat voucher Anda diposting, sistem membuat dan **langsung memposting** voucher pasangan di PT lawan, lalu menautkan keduanya. PT lawan tidak perlu menyetujui; voucher pasangan tampil di buku PT lawan untuk ditinjau (D-ORG-18).

**Langkah: memakai template**

1. Di Voucher form, klik **Dari template** dan pilih template.
2. Isi jumlah total. Sistem mengisi baris dan menghitung porsi persentase.
3. Periksa dan ubah baris bila perlu, lalu submit.

**Template awal**

| Template | Voucher PT pencatat | Voucher pasangan otomatis |
|---|---|---|
| 1. Biaya gym PT A1 (Bank Entry) | Dr 5210 Beban operasional 15 jt (Project A1) / Cr Bank PT A1 15 jt (Project A1) | — |
| 2. Alokasi biaya bersama Project E2 60/40 | PT C3a: Dr 5110 Beban pokok proyek 30 jt (E2), Dr 1130 Piutang antar-PT (PT C3b) 20 jt (E2) / Cr Bank PT C3a 50 jt (E2) | PT C3b: Dr 5110 20 jt (E2) / Cr 2140 Utang antar-PT (PT C3a) 20 jt (E2) |
| 3. Mutasi kas antar-PT A1 → B1a (Contra Entry) | PT A1: Dr 1130 Piutang antar-PT (PT B1a) 40 jt (A1) / Cr Bank PT A1 40 jt (A1) | PT B1a: Dr Bank PT B1a 40 jt (B1) / Cr 2140 Utang antar-PT (PT A1) 40 jt (B1) |

| Item | Isi |
|---|---|
| Kontrol | Voucher yang memakai akun atau rekening PT lain ditolak (ACC-VAL-039). Akun antar-PT tanpa PT lawan ditolak (ACC-VAL-036). Bila voucher pasangan gagal dibuat, posting voucher asal dibatalkan. Reversal satu voucher membalik keduanya. Saldo 1130 di satu PT harus sama dengan 2140 di PT lawan. Voucher pasangan diposting otomatis tanpa approval terpisah di PT lawan, tetap terlihat di buku PT lawan, dan hanya dapat dibatalkan berpasangan (D-ORG-18, ditetapkan 7 Des 2026). Aturan yang sama berlaku untuk transfer stok antar-PT (SOP-31). |
| Hasil | Buku setiap PT tetap seimbang; transaksi antar-PT dapat ditelusuri dari kedua sisi. |
| Referensi | FD-08 (R-08.9, R-08.10), FD-30, FD-32; FR-056, FR-058; D-ORG-15, D-ORG-18; BR-017, BR-023 |

**Masalah umum**

| Kondisi | Tindakan |
|---|---|
| ACC-VAL-039 | Anda memakai akun/rekening PT lain. Ganti dengan 1130/2140 dan isi pasangan. |
| ACC-VAL-033 di sisi pasangan | Project belum ditugaskan ke PT lawan. Hubungi Finance Controller grup (SOP-23). |
| Periode PT lawan tertutup | Posting ditolak. Minta Controller PT lawan atau pilih tanggal di periode OPEN. |

---

> **SOP-27–SOP-32 (modul operasional).** Semua dokumen operasional berlaku **satu dokumen satu PT**: PT dan project diisi di header dan diwariskan ke baris, buku stok, dan GL. Status dokumen Draft → Submitted → Cancelled; dokumen Submitted tidak dapat diubah (OPS-VAL-027). Dokumen bernilai (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher; Payment Entry tetap mengikuti aturan approval (BR-OPS-012). Bila posting GL ditolak (mis. periode tertutup), dokumen tetap Draft dan kode ACC-VAL asal ditampilkan (OPS-VAL-037). Kode OPS-VAL dijelaskan di DOC-19 §5 dan DOC-18 §9. Parameter CFG-SL (penjualan), CFG-PU (pembelian), dan CFG-ST (stok) di bawah mengacu ke Configuration Workbook §2.R.

### SOP-27 Pengelolaan master data

| Item | Isi |
|---|---|
| Tujuan | Menjaga satu katalog barang, pelanggan, pemasok, harga, dan gudang untuk seluruh grup dengan pengaturan akun per PT, serta memuat master awal lewat impor. |
| Pelaksana | `ITEM_MANAGER` (Item, Item Group, Brand, UOM, Item Price, Batch); `SALES_MASTER_MANAGER` (Customer, kelompok, Territory, Price List jual, Pricing Rule); `PURCHASE_MASTER_MANAGER` (Supplier, kelompok, Item Supplier, Price List beli); `STOCK_MANAGER` PT (Warehouse); `FIN_ADMIN` PT (akun Item Default, Party Account, Mode of Payment, template pajak, Payment Terms, parameter `ops_settings.manage`); `CONTROLLER` (menyetujui perubahan pengaturan, `ops_settings.approve`); DBO (empat pengaturan properti untuk project-nya, `property_settings.manage`) |
| Frekuensi/pemicu | Setup awal (impor); ada barang, pihak, harga, atau gudang baru; perubahan data master. |
| Prasyarat | COA PT memuat akun tambahan modul operasional (Workbook §2.D.1: 1150, 2150, 2155, 4130, 5120, 5230, dst.); PT ACTIVE dan ditugaskan ke project; parameter CFG-PU/ST terisi (SCR-56, langkah C). |
| Menu | Inventory → Item (SCR-40), Item Group & UOM (SCR-41), Customer (SCR-42), Supplier (SCR-43), Price List & Item Price (SCR-44), Warehouse (SCR-45), Master Data Import (SCR-57); Settings → Operations Settings (SCR-56) |

**Langkah A: impor master awal** [Tangkapan layar SCR-57 menyusul]

1. Siapkan berkas CSV sesuai template Workbook §3.12–§3.19.
2. Impor berurutan (DOC-19 §9): (1) UOM dan konversi → (2) pohon Item Group, Brand, Customer/Supplier Group, Territory, Warehouse Type, Stock Entry Type → (3) Warehouse per PT → (4) Payment Terms, Mode of Payment, template pajak → (5) Item + Item Default → (6) Customer dan Supplier → (7) Price List + Item Price. Saldo awal stok (urutan 8) mengikuti SOP-32.
3. Buka **Impor Master Data**, pilih jenis master, unggah berkas, klik **Uji** (validasi tanpa simpan).
4. Perbaiki semua error per baris lalu unggah ulang sampai bersih. Satu berkas disimpan semua-atau-tidak.
5. Klik **Simpan**. Untuk Item, Customer, dan Supplier, jalankan **Laporan duplikasi** (kode, nama, NPWP) dan tindak lanjuti sebelum go-live.

**Langkah B: menambah atau mengubah master** [Tangkapan layar SCR-40, SCR-45 menyusul]

1. **Barang baru:** Item → Baru. Isi kode (mis. `MNM-0001`), nama, Item Group (node daun), jenis (STOCK / NON_STOCK / FIXED_ASSET), satuan stok, konversi satuan beli/jual, batch/serial bila perlu. FIXED_ASSET wajib Asset Category.
2. Tab **Default per PT** di layar Item hanya baca. Minta `FIN_ADMIN` mengisinya di layar default akun (SCR-58, `finance_default.manage`): gudang default, akun pendapatan (4130 barang / 4110 jasa), akun HPP/beban (5120 / 5210), project default. Kosong = mengikuti Item Group, lalu default PT.
3. Bila barang hanya untuk PT tertentu, isi **PT yang diizinkan**; kosong = semua PT.
4. **Pelanggan/pemasok baru:** perhatikan peringatan duplikat nama/NPWP sebelum menyimpan. Isi kelompok, syarat bayar, price list, akun per PT (default 1120 / 2110), batas kredit per PT (P1), dan rekening pemasok. Pihak yang mewakili PT lain dalam grup ditandai **Internal**.
5. **Gudang baru** (Kepala Gudang PT): kode `<kode PT>-<nama>` (mis. `C1A-UTAMA`), induk gudang grup PT (mis. `C1A-SEMUA`), tipe (Penyimpanan, Barang Rusak, Transit), akun persediaan (default 1150), project default. Project yang boleh memakai gudang mengikuti penugasan PT–Project secara otomatis.
6. **Harga:** tambah Item Price per price list, satuan, dan tanggal berlaku tanpa tumpang tindih.
7. Master yang tidak dipakai lagi: klik **Nonaktifkan**, jangan dihapus.

**Langkah C: mengubah pengaturan operasional** (DOC-25 K74) [Tangkapan layar SCR-56 menyusul]

1. `FIN_ADMIN`: buka **Pengaturan → Pengaturan Operasional**. Pilih **Grup**, satu PT, atau satu project. Setiap baris menampilkan nilai yang berlaku dan asalnya, misalnya "ikut grup".
2. Ubah nilainya. Isi nilai PT hanya bila memang berbeda dari grup. Untuk kembali seragam, klik **Ikuti tingkat di atasnya**.
3. Bila pengaturannya bertanda **dijaga**, isi alasan lalu klik **Ajukan**. Nilai lama tetap dipakai sampai disetujui. Pengaturan lain langsung berlaku saat disimpan.
4. `CONTROLLER`: buka perubahan yang menunggu, bandingkan nilai lama dan baru beserta alasannya, lalu **Setujui** atau **Tolak**.
5. Nilai baru berlaku untuk dokumen yang diajukan sesudahnya. Riwayatnya dapat dibuka di baris pengaturan itu.
6. DBO (DOC-25 K76): buka **Penjualan → Pengaturan Operasional (properti)**, lalu pilih project. Yang dapat diubah hanya masa keep, masa booking, pengingat, dan tampilan stok publik. Aturan ganti nama dan pindah unit (P-12) diusulkan ke Finance Administrator dan disetujui Finance Controller (DOC-25 K86). Pengaturan lain tampil baca saja dengan keterangan pengelolanya.
7. **Parameter grup dan kebijakan PT** (DOC-25 K93): caranya sama, tetapi layarnya **Pengaturan → Parameter Grup** (SCR-29) dan **Pengaturan → Company** (SCR-02). Sebelum menyetujui, Finance Controller memeriksa siapa yang diuntungkan oleh perubahannya. Contoh: bila pembuat dan pemosting jurnal rekening koran boleh orang yang sama, tidak ada lagi orang kedua yang memeriksa jurnal itu.

**Langkah D: mengubah tarif pajak** (DOC-25 K75) [Tangkapan layar SCR-58 menyusul]

1. `FIN_ADMIN`: buka **Pengaturan → Akun Default & Pengaturan Keuangan → Tarif pajak**, lalu klik **Tambah tarif**. Jangan mengubah baris lama.
2. Isi jenis pajak, kelas, tarif resmi, pengali dasar pajak, tanggal mulai, dan dasar hukumnya. PPN umum saat ini 12% dengan pengali 11/12. Tanggal mulai boleh di masa depan.
3. Isi alasan, lalu klik **Ajukan**. Tarif yang sedang berlaku belum berubah.
4. `CONTROLLER`: cocokkan dengan peraturannya, lalu **Setujui** atau **Tolak**. Setelah disetujui, tanggal akhir tarif lama terisi otomatis.
5. Dokumen yang sudah diposting tidak berubah. Faktur bertanggal pajak lama tetap memakai tarif lama.

| Item | Isi |
|---|---|
| Kontrol | Kode unik di tenant (OPS-VAL-001). Master yang sudah dipakai tidak dapat dihapus (OPS-VAL-002). UOM stok, jenis barang, metode valuasi, batch/serial, dan PT gudang terkunci setelah ada transaksi (OPS-VAL-003). Akun default harus bertipe sesuai dan akun posting (OPS-VAL-006). Node grup tidak dapat dipilih di dokumen (OPS-VAL-005). Gudang bersaldo tidak dapat dinonaktifkan (OPS-VAL-012). Pembatasan PT ditegakkan di semua dokumen (OPS-VAL-014). Setiap perubahan tercatat di audit trail dengan nilai sebelum/sesudah. Format NPWP/NIK/NITKU mengikuti standar DJP: NPWP 16 digit, NITKU 22 digit (OQ-OPS-11 ditutup 16 Des 2026). |
| Hasil | Master tersedia untuk semua PT yang diizinkan, dengan akun dan gudang benar per PT. |
| Referensi | FD-34; SCR-40–SCR-45, SCR-56, SCR-57; FR-MD-001–FR-MD-009, FR-MD-013, FR-MD-014; D-OPS-01–D-OPS-03, D-OPS-10; OPS-VAL-001–014; DOC-19 §4, §8, §9; Workbook §3.12–§3.19, §4.5 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-003 | Field terkunci karena master sudah dipakai. Buat master baru atau hubungi pengelola master. |
| OPS-VAL-005 | Anda memilih node grup. Pilih node daun (mis. Item Group "Minuman", bukan "Semua Barang"). |
| OPS-VAL-011 | Kemungkinan duplikat. Cari pihak yang sudah ada sebelum membuat baru. |
| OPS-VAL-074 | Isi pengaturan sesuai jenisnya, di tingkat yang diizinkan, dan isi alasannya. |
| OPS-VAL-068 | File dengan isi yang sama sudah pernah disimpan. Perbaiki data lewat layar masternya, atau unggah file yang hanya berisi data baru. |
| ACC-VAL-014 | Anda bukan pengelola master tersebut. Ajukan perubahan ke pemilik master (DOC-19 §8). |

---

### SOP-28 Penjualan

> **Setelah go-live (26 Des 2026, [DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** SOP ini belum dipakai saat go-live. Untuk penjualan unit properti pakai **SOP-35**; faktur dan penerimaan lain tetap dikerjakan Accounting dan Finance. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

| Item | Isi |
|---|---|
| Tujuan | Mencatat pesanan, pengiriman, faktur, dan penerimaan pembayaran penjualan sehingga stok, HPP, piutang, dan pendapatan tercatat otomatis per PT dan project. |
| Pelaksana | `SALES_USER` (Sales Order); `SALES_MANAGER` = Supervisor Lokasi (Sales Manager) (persetujuan harga sampai batas, retur, tutup SO); `STOCK_USER` (Delivery Note); `ACCOUNTANT` (Sales Invoice); `FINANCE_OFFICER` (Payment Entry); `APPROVER` (persetujuan Payment Entry); `BU_APPROVER` (DBO: harga di atas batas dan override kredit) |
| Frekuensi/pemicu | Setiap pesanan pelanggan. |
| Prasyarat | Customer, Item, dan Price List aktif dan diizinkan untuk PT; project ditugaskan ke PT; gudang milik PT; periode OPEN. |
| Menu | Sales → Quotation (SCR-46, P1), Sales Order (SCR-47), Delivery Note (SCR-48); Accounting → Sales Invoice (SCR-37), Payment Entry (SCR-39) |

**Langkah** [Tangkapan layar SCR-47, SCR-48 menyusul]

*A. Sales Order*

1. Pilih Company (mis. PT C1a), buka **Sales → Sales Order → Baru**, atau **Buat SO** dari Quotation.
2. Isi header: pelanggan, project ("Sub BU 2.1 - Project C1"), gudang (`C1A-UTAMA`), tanggal kirim. Price list, syarat bayar, dan PPN (CFG-P07) terisi otomatis.
3. Isi barang dan qty. Harga di bawah price list membuat SO masuk status **Menunggu Persetujuan Harga**.
4. Klik **Submit**. Bila batas kredit terlampaui: mode Peringatan → baca peringatan lalu lanjutkan; mode Blokir → SO menunggu override.
5. Supervisor Lokasi (Sales Manager), bukan pembuat SO, membuka Approval Inbox lalu menyetujui atau menolak harga dengan alasan. Diskon di atas batas CFG-SL08 dan pelampauan batas kredit dilanjutkan ke **DBO**.

*B. Delivery Note*

6. Staf Gudang: dari SO klik **Buat Delivery Note**, ubah qty bila kirim parsial, pilih batch bila barang ber-batch (saran FEFO).
7. Klik **Submit**. Barang boleh dikirim sebelum atau sesudah pelanggan membayar. Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka (saat go-live lewat voucher jurnal, DOC-25 K24), dan Sales Invoice tetap terbit setelah DN (DOC-25 K22). Stok berkurang dan sistem memposting D 5120 HPP / K 1150 pada rate valuasi. Contoh: 60 BTL @ Rp 3.200 → Rp 192.000 project C1.

*C. Faktur (Accounting) dan pembayaran (Finance)*

8. Accountant: dari DN (barang stok) atau dari SO (jasa), klik **Buat Sales Invoice**. Periksa pratinjau jurnal D 1120 / K 4130 atau 4110 / K 2130, lalu submit. Voucher diposting otomatis.
9. Saat pelanggan membayar, buat **Payment Entry** penerimaan dari rekening PT yang terdaftar untuk project, alokasikan ke faktur, ajukan sesuai aturan approval (SOP-06), lalu posting. Rekonsiliasi dilakukan Treasury Grup (SOP-21).

*D. Retur dan penutupan*

10. Barang kembali: dari DN asal klik **Buat Retur**, pilih gudang asal (layak jual) atau gudang barang rusak (mis. `C1A-RUSAK`), submit (D 1150 / K 5120 pada rate DN asal). Bila sudah difaktur, Accountant membuat Credit Note dari SI asal.
11. **Refund** (hanya bila SI asal sudah lunas dan uang dikembalikan): Finance (`FINANCE_OFFICER`) membuat Payment Entry refund, Accounting memverifikasinya (`payment_entry.verify`), lalu disetujui dan dibayar (FSD R-33.7). Bila SI asal belum lunas, Credit Note cukup mengurangi piutang; bila dicatat sebagai saldo kredit pelanggan, tidak ada uang keluar.
12. Sisa SO yang tidak akan dikirim: **Close** dengan alasan. **Cancel** hanya bila belum ada DN/SI aktif.

| Item | Isi |
|---|---|
| Kontrol | Project ditugaskan ke PT (OPS-VAL-015); gudang milik PT dan mengizinkan project (OPS-VAL-007, OPS-VAL-028). Qty DN ≤ sisa SO + CFG-SL06 (OPS-VAL-018); stok tidak boleh negatif (OPS-VAL-017). DN wajib sebelum SI barang stok (CFG-SL02, OPS-VAL-025), juga bila pelanggan sudah membayar. Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka (DOC-25 K22). Pembuat SO tidak dapat menyetujui harga atau kredit SO sendiri (OPS-SOD-06, OPS-SOD-07, ACC-VAL-013). Koreksi dokumen Submitted lewat Cancel (buku stok dan jurnal dibalik) atau retur. |
| Hasil | Stok, HPP, piutang, pendapatan, dan kas tercatat per PT dan project; status SO berjalan dari To Deliver and Bill sampai Completed. |
| Referensi | FD-35, FD-41, FD-33; SCR-46–SCR-48, SCR-37, SCR-39; FR-SL-001–FR-SL-015; BR-OPS-001–BR-OPS-013; CFG-SL01–SL07; Process Flow §6C.2 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-017 | Stok di gudang dan project tidak cukup. Periksa kartu stok, tunggu penerimaan, atau kirim parsial. |
| OPS-VAL-021 | Harga di bawah price list belum disetujui. Minta Supervisor Lokasi menyetujui, atau DBO bila di atas batas. |
| OPS-VAL-022 | Batas kredit pelanggan di PT terlampaui (mode blokir). Minta override atau tagih piutang terbuka. |
| OPS-VAL-025 | Faktur barang stok harus dibuat dari Delivery Note (atau dari Purchase Receipt untuk pembelian). Pengecualian: PO bertermin CBD. Bila pelanggan sudah membayar, catat uangnya sebagai uang muka, kirim barang, lalu terbitkan faktur. |
| OPS-VAL-037 | Posting GL ditolak; baca kode ACC-VAL yang ditampilkan (mis. ACC-VAL-003 periode tertutup). |

---

### SOP-29 Pembelian

| Item | Isi |
|---|---|
| Tujuan | Mengadakan barang/jasa di atas batas CFG-PU02 lewat permintaan, persetujuan, pesanan, penerimaan, faktur, dan pembayaran yang terkendali. |
| Pelaksana | Pemohon (`material_request.create`); PM (`PROJECT_MANAGER`, persetujuan Purchase Request); `PURCHASE_USER` (sourcing, PO); `PURCHASE_SUPERVISOR` dan Kepala Procurement (`PURCHASE_MANAGER`) (persetujuan PO); QC/Admin Logistik (Material On-Site); `ACCOUNTANT` (input dan verifikasi Purchase Invoice, verifikasi Voucher Pengeluaran); `APPROVER` (otorisasi Voucher Pengeluaran); `FINANCE_OFFICER` (Payment Entry). Jasa/kontraktor memakai SPK (DOC-18 §5.3A; SOP SPK **belum disusun**) |
| Frekuensi/pemicu | Setiap kebutuhan di atas CFG-PU02 (default Rp 500.000); MR otomatis dari pesan ulang (P1). |
| Prasyarat | Supplier aktif dan tidak on hold; Item dan Buying Price List tersedia; project ditugaskan ke PT; gudang tujuan milik PT. |
| Menu | Purchasing → Material Request (SCR-49), Purchase Order (SCR-50), Purchase Receipt (SCR-51); Accounting → Purchase Invoice (SCR-38), Payment Entry (SCR-39) |

**Langkah** [Tangkapan layar SCR-49–SCR-51 menyusul]

*A. Material Request*

1. Pemohon (mis. Supervisor PT A1): **Purchasing → Material Request → Baru**. Isi project ("Project A1 (GYM)"), gudang tujuan (`A1-UTAMA`), tanggal dibutuhkan, alasan, barang, qty, dan perkiraan harga (terisi otomatis dari harga beli terakhir, dapat diubah, tidak wajib; DOC-25 K15); lampirkan bukti bila ada. Submit. Di project properti pilih juga **kategori pekerjaan** tiap baris; barang untuk beberapa kategori dipecah menjadi beberapa baris (DOC-25 K47).
2. Purchase Request masuk **Menunggu Persetujuan**. PM project (bukan pengaju) menyetujui atau menolak dengan alasan di Approval Inbox (diubah 15 Des 2026). Purchase Request departemen HO disetujui SPV, lalu Manager departemen (17 Des 2026, DOC-25 K7).

*B. Purchase Order*

3. Purchasing: bila vendor belum terdaftar, kumpulkan minimal 3 penawaran (Supplier Quotation, CFG-PU11), kecuali material alam dari warga atau alasan pengecualian yang disetujui Kepala Procurement (DOC-25 K15). Dari Purchase Request klik **Buat Purchase Order**, satu PO per vendor. Nomor PO mengikuti nomor Purchase Request (`001/7/PO/ABC/2026-1`, lalu `-2`). PO tanpa Purchase Request memakai urutan sendiri (`L001/7/PO/ABC/2026`, **Usulan**, DOC-25 K90). Pilih Payment Terms **CBD, COD, atau TOP** (tanpa DP, CFG-PU12) dan tanggal terima.
4. Ajukan. SPV Procurement menyetujui; PO di bawah CFG-PU10 (Rp 5.000.000) selesai di SPV. PO ≥ Rp 5.000.000 dilanjutkan ke Kepala Procurement. Tidak ada tingkat Dirut untuk PO (15 Des 2026). Satu orang tidak menyetujui dua tingkat (OPS-SOD-02).
5. Kirim PO ke vendor; perbarui status kirim **Di Vendor → Delivery** (nomor Surat Jalan).

*C. Purchase Receipt*

6. QC, Admin Logistik, Staf Gudang, atau staf procurement cabang: saat barang datang, dari PO klik **Buat Purchase Receipt** (Material On-Site). Isi qty yang benar-benar diterima (boleh bertahap), batch bila perlu, dan **unggah foto ber-watermark**. Isi **rencana** unit/blok bila sudah diketahui; pembagian yang dihitung dilakukan saat bahan dipakai (SOP-31 langkah 3a). Submit.
7. Sistem memposting: barang stok D 1150 / K 2150; barang aset dengan nilai per unit ≥ CFG-ST04 (Rp 500.000) D 1210 / K 2155; barang non-stok dan aset di bawah ambang D beban / K 2150 (CFG-PU08).

*D. Purchase Invoice (Accounting) dan pembayaran (Finance)*

8. Accountant penginput: dari PR (atau dari PO untuk jasa bila CFG-PU08 = Tidak) klik **Buat Purchase Invoice**, isi nomor dan tanggal faktur pemasok, isi nomor dan tanggal **faktur pajak** bila ada, **unggah foto faktur**, simpan. PPN terisi dari tarif pada tanggal faktur pajak. Bila berbeda, pakai angka di faktur vendor. Status **Menunggu Verifikasi**.
9. Accountant pemeriksa (bukan penginput): cocokkan PO, PR, dan faktur (qty ≤ diterima belum ditagih; harga dalam toleransi CFG-PU06), lalu klik **Verifikasi dan Submit**. Jurnal D 2150 atau 2155, D 1140 / K 2110. Bila PT belum PKP atau faktur pajaknya tidak ada, PPN menjadi biaya barang atau beban, bukan 1140 (DOC-25 K75). Uang muka hanya ada pada SPK dan dialokasikan saat PI termin: D 2110 / K 1161 (kode usulan).
10. Finance membayar sesuai jadwal (boleh bertahap) lewat Payment Entry dari rekening PT pembayar. Untuk PO bertermin **CBD**, pembayaran dilakukan sebelum barang dikirim: Accountant membuat PI dari PO tanpa menunggu PR, Finance membayar, dan PR dibuat saat barang datang (2150 menjadi nol). COD dan TOP menunggu PR. Sebelum Payment Entry, tagihan dibuatkan **Voucher Pengeluaran** (diketahui Kepala Procurement, diverifikasi Accounting, diotorisasi Finance; SOP-41), dan Payment Entry dibuat dari voucher itu. Material tidak memakai DP (CFG-PU12); DP hanya untuk termin SPK; ajukan approval (SOP-06) dan posting. Rekonsiliasi oleh Treasury Grup. Siklus harian dan verifikasi pengeluaran: SOP-34 (draft).

*E. Retur dan penutupan*

11. Barang dikembalikan ke pemasok: dari PR asal klik **Buat Retur** (D 2150 / K 1150 pada rate asal); bila sudah difaktur, buat Debit Note dari PI asal.
12. Sisa PO yang tidak akan diterima: **Close** dengan alasan.

| Item | Isi |
|---|---|
| Kontrol | PO > CFG-PU02 wajib MR disetujui (CFG-PU01, OPS-VAL-024); pemasok on hold diblokir (OPS-VAL-035); qty terima ≤ sisa PO + CFG-PU04 (OPS-VAL-019); foto bukti PR dan foto faktur PI wajib (OPS-VAL-036); PR wajib sebelum PI barang stok (CFG-PU03, OPS-VAL-025), kecuali PO bertermin CBD; pencocokan tiga arah (OPS-VAL-020). Pemisahan tugas: pengaju ≠ penyetuju MR (OPS-SOD-01), pembuat ≠ penyetuju PO (OPS-SOD-02), penginput ≠ pemeriksa PI (OPS-SOD-03); OPS-SOD-08 berlaku hanya bila CFG-PU09 = Tidak. Saldo 2150/2155 dipantau di laporan diterima belum ditagih (RPT-OPS-08). |
| Hasil | Barang diterima dan tercatat, utang diakui setelah verifikasi, pembayaran tercatat per project. |
| Referensi | FD-36, FD-41, FD-33; SCR-49–SCR-51, SCR-38, SCR-39; FR-PU-001–FR-PU-011, FR-PU-013–FR-PU-020, FR-PU-028–030; BR-OPS-014–BR-OPS-017, BR-OPS-031–033; CFG-PU01–PU12, CFG-ST04; D-OPS-06; Process Flow §6C.3; DOC-26 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-024 | PO di atas batas tanpa MR disetujui. Buat MR dan minta persetujuan dulu. |
| OPS-VAL-019 | Qty terima melebihi sisa PO. Terima sesuai PO; kelebihan dikembalikan atau dibuat PO tambahan. |
| OPS-VAL-020 | Qty atau harga faktur tidak cocok. Kembalikan ke penginput atau minta koreksi faktur pemasok. |
| OPS-VAL-079 | Faktur dengan nomor yang sama atau mirip sudah dicatat. Buka faktur yang disebut dan pastikan bukan faktur yang sama. |
| OPS-VAL-036 | Foto bukti atau faktur belum diunggah. |
| ACC-VAL-013 | Anda pengaju/pembuat/penginput dokumen tersebut. Serahkan ke penyetuju atau pemeriksa lain. |

---

### SOP-30 Belanja langsung

| Item | Isi |
|---|---|
| Tujuan | Mencatat pengeluaran non-PO (pembelian kecil barang, atau barang di atas batas yang sudah telanjur dibayar, reimburse, petty cash, dan pembayaran recurring/kontrak seperti sewa) yang dibayar dari kas kecil, transfer, atau uang pribadi staf, lengkap dengan bukti, disetujui menurut jenisnya (barang: Kepala Procurement; biaya: SPV lalu DBO), dan diganti lewat Voucher Pengeluaran. |
| Pelaksana | Staf pembelanja (`direct_purchase.create`); Kepala Procurement (`direct_purchase.approve`, mengetahui belanja barang); SPV pengaju, lalu DBO sesuai BU/project (jenis biaya, DOC-24 WFT-05); Finance termasuk Finance cabang (`FINANCE_OFFICER`, membuat Voucher Pengeluaran); `ACCOUNTANT` (verifikasi Voucher Pengeluaran); `APPROVER` (otorisasi); `FINANCE_OFFICER` (Payment Entry) |
| Frekuensi/pemicu | Setiap belanja kecil. |
| Prasyarat | Nota/kuitansi tersedia; Item tersedia (barang stok atau jasa/beban); gudang dan project milik PT. |
| Menu | Purchasing → Direct Purchase (SCR-52); Accounting → Disbursement Voucher (SCR-66) dan Payment Entry (SCR-39) |

**Langkah** [Tangkapan layar SCR-52 menyusul]

1. Pilih Company, buka **Belanja Langsung → Baru**.
2. Isi project, gudang (untuk barang stok, mis. `A1-UTAMA`), pemasok, barang, qty, harga, dan PPN bila ada faktur pajak.
3. Pilih **Sumber dana**: Kas kecil, Transfer (dibayar Finance lewat Voucher Pengeluaran dan Payment Entry), atau Uang pribadi (isi karyawan penerima penggantian).
4. Unggah **foto nota**, lalu klik **Ajukan**. Bila barangnya di atas batas wajib PO dan sudah dibayar dengan kas kecil atau uang pribadi, sistem memperingatkan. Isi **alasannya**, misalnya "pompa rusak di hari libur", lalu ajukan lagi (DOC-25 K85). Bila sumber dananya Transfer, ajukan Purchase Request dulu (SOP-29).
5. Penyetuju (bukan pembelanja) memeriksa nota dan nilai, lalu **Ketahui/Setujui** atau **Kembalikan** dengan alasan: barang → Kepala Procurement; jenis biaya → SPV pengaju, lalu DBO sesuai BU/project. Untuk barang bertanda **di atas batas PO**, Kepala Procurement membaca alasannya dulu.
6. Setelah disetujui, stok bertambah dan sistem memposting D 1150 atau beban, D 1140 bila PT sudah PKP dan ada faktur pajak / K **1111 Kas kecil**, K **2160 Utang penggantian karyawan**, atau K **2110 Utang usaha** untuk transfer (menunggu Accounting). Untuk biaya upah, kontraktor, dan alat di project properti, Admin Logistik memilih **Bagi ke unit** pada barisnya, termasuk yang dibayar dari kas kecil (DOC-25 K96). Contoh: sabun Rp 300.000 dengan uang pribadi di PT A1 → D 1150 / K 2160.
7. Penggantian uang pribadi atau isi ulang kas kecil: Finance (`FINANCE_OFFICER`, termasuk Finance cabang) membuat **Voucher Pengeluaran** (diverifikasi Accounting, diotorisasi `APPROVER`; tanpa langkah Kepala Procurement untuk sumber non-PO, DOC-24 WFT-08; caranya di SOP-41), lalu Finance membuat Payment Entry (D 2160 / K 1112.nn).
8. **Tagihan kontraktor, selama SPK belum dibuat di sistem** (DOC-25 K66, K98):
   - Saat SPK ditandatangani, Finance mencatat nomor, nilai, dan kategori pekerjaannya di **Anggaran Proyek** (SCR-74, SOP-38). Bila ada addendum, nilainya diperbarui dengan alasan.
   - Untuk setiap termin, pilih jenis biaya kontraktor, lalu isi nomor SPK dan periode opnamenya. Lampirkan SPK bertanda tangan, invoice, dan opname progres yang ditandatangani QC dan PM. Tagihan DP tidak perlu opname.
   - **Tagihan pertama setelah 1 April** (DOC-25 K81): bila kontraknya masih punya saldo 2156, pecah tagihannya menjadi dua baris. Baris pertama memakai jenis biaya "Pekerjaan sebelum go-live", paling banyak sebesar saldonya dan tanpa rincian unit. Sisanya memakai jenis biaya kontraktor seperti biasa.
   - **Potongan uang muka dan retensi** (DOC-25 K84, K98): catat nilai pekerjaan penuh, lalu tambahkan baris potongan bernilai minus untuk uang muka (1161) dan retensi (2165). Contoh: pekerjaan Rp 40 juta, potongan Rp 4 juta dan Rp 2 juta, utang Rp 34 juta. Jangan mencatat Rp 34 juta saja, karena biaya unitnya menjadi kurang.
   - Bila muncul peringatan bahwa total tagihan melebihi nilai SPK, periksa dulu apakah ada addendum yang belum dicatat. Bila memang melebihi, isi alasannya.
   - Finance membuat Voucher Pengeluaran. Kepala Procurement mengetahuinya, lalu Accounting memverifikasi dan Finance mengotorisasi.
   - Sebaiknya pencatat nilai SPK **bukan** orang yang membuat tagihannya. Bila sama, sistem memperingatkan, dan tagihannya tetap dapat diajukan (DOC-25 K90).
   - **Yang dicocokkan Kepala Procurement** dengan SPK di kertas (DOC-25 K90): (a) nomor SPK, nama kontraktor, dan tanda tangannya; (b) nilai SPK di sistem sama dengan SPK ditambah addendumnya; (c) nilai pekerjaan yang ditagih sampai sekarang tidak melebihi progres opname × nilai SPK; (d) rekening tujuan atas nama kontraktor. Bila ada yang tidak cocok, voucher dikembalikan dengan alasan. Bila Kepala Procurement berhalangan, penggantinya yang memeriksa; namanya **perlu konfirmasi** Procurement.

| Item | Isi |
|---|---|
| Kontrol | Barang/material > CFG-PU02 yang sudah dibayar diperingatkan dan wajib diberi alasan (OPS-VAL-080); yang vendornya belum dibayar ditolak dan wajib lewat PO (OPS-VAL-023). Finance Controller membaca laporan belanja di atas batas PO tiap bulan (RPT-OPS-26). Jenis biaya tanpa batas nominal; di atas estimasi CFG-PU13 muncul peringatan dan alasan wajib (OPS-VAL-045). Jenis biaya berbasis kontrak wajib nomor kontrak dan periode (OPS-VAL-046). Foto nota wajib (OPS-VAL-036). Pembelanja tidak dapat mengetahui belanjanya sendiri (OPS-SOD-04, ACC-VAL-013). Penggantian lewat Voucher Pengeluaran (FR-PU-021). OQ-PRC-06 ditutup 16 Des 2026. |
| Hasil | Belanja kecil tercatat dengan bukti; stok dan beban per project tepat; utang penggantian karyawan terpantau di 2160. |
| Referensi | FD-37; SCR-52, SCR-39; FR-PU-012; BR-OPS-016, BR-OPS-017; CFG-PU02; OPS-SOD-04; Process Flow §6C.4 |

---

### SOP-31 Penerimaan dan mutasi stok

| Item | Isi |
|---|---|
| Tujuan | Mencatat barang masuk di luar pembelian, pemakaian operasional, dan perpindahan stok antar-gudang, antar-project, dan antar-PT sehingga buku stok dan GL tetap sama. |
| Pelaksana | `STOCK_USER` (Stock Entry); `STOCK_MANAGER` (transfer antar-PT, transaksi mundur lebih dari CFG-ST07, repost manual) |
| Frekuensi/pemicu | Setiap mutasi fisik; pemantauan kartu stok harian. |
| Prasyarat | Gudang asal/tujuan aktif dan node daun; project ditugaskan ke PT. Untuk antar-PT: gudang tujuan milik PT tujuan, project ditugaskan ke PT tujuan, periode kedua PT OPEN. |
| Menu | Inventory → Stock Entry (SCR-53), Stock Reports & Valuation (SCR-55) |

**Langkah** [Tangkapan layar SCR-53 menyusul]

1. Pilih Company, buka **Stock Entry → Baru**, pilih **Jenis mutasi**.
2. **Penerimaan lain** (hibah, temuan): isi gudang tujuan, barang, qty, rate, dan alasan. Jurnal D 1150 / K akun lawan jenis mutasi (default 5230).
3. **Pemakaian**: isi gudang asal, project pemakai, barang, qty. Nilai memakai rate rata-rata bergerak; jurnal D beban dari Item Default (mis. 5210) / K 1150. Contoh: 5 BTL pembersih @ Rp 12.000 di Project A1 (GYM) → Rp 60.000. Barang pinjaman yang rusak di `A1-PINJAMAN` dicatat dengan cara yang sama, alasan "Rusak".
   3a. **Bagi ke unit** (project properti, Admin Logistik): buka baris pemakaian, klik **Bagi ke unit**, isi qty per unit atau pilih **Kawasan** untuk jalan, saluran, dan fasilitas bersama. Contoh: semen 100 sak dibagi 60 ke A1 dan 40 ke A2. Untuk pasir dan bahan curah, isi taksiran. Boleh menyusul, tetapi selesaikan sebelum tutup buku (CL-13). Salah unit: ubah pembagiannya dan isi alasan, jangan membatalkan dokumen stok (DOC-25 K44).
4. **Transfer gudang, project sama** (mis. `C1A-UTAMA` → `C1A-KANTIN`): hanya buku stok; jurnal dibentuk hanya bila akun persediaan kedua gudang berbeda.
5. **Transfer project dalam PT** (gudang sama atau berbeda): isi project asal dan tujuan. Jurnal project asal D 1190 / K 1150, project tujuan D 1150 / K 1190, sehingga seimbang per project.
6. **Transfer antar-PT** (P1, Kepala Gudang): isi PT tujuan, gudang tujuan (mis. `C1B-UTAMA`), dan project tujuan. Saat submit, sistem membentuk pasangan pengiriman di PT asal dan penerimaan di PT tujuan senilai harga pokok: PT asal D 1130 / K 1150, PT tujuan D 1150 / K 2140. Pasangan diposting otomatis tanpa persetujuan PT tujuan dan tampil di buku PT tujuan (D-ORG-18).
7. Klik **Submit**, lalu periksa **Kartu Stok** (SCR-55): mutasi, saldo setelah transaksi, dan tautan voucher tampil.
8. **Tanggal mundur:** lebih dari CFG-ST07 (7 hari) memerlukan `stock.backdate`. Sistem lalu menjalankan repost valuasi; pantau statusnya (Antre/Berjalan/Selesai/Gagal) di Laporan Stok. Repost gagal atau yang mengenai periode tertutup dilaporkan ke Controller.
9. **Koreksi:** dokumen Submitted tidak diedit. Klik **Cancel** (buku stok dan jurnal dibalik; pasangan antar-PT ikut dibalik) selama periode OPEN, lalu buat dokumen baru.

| Item | Isi |
|---|---|
| Kontrol | Stok tidak boleh negatif pada tanggal mana pun (CFG-ST02, OPS-VAL-017). Gudang harus node daun, aktif, dan mengizinkan project (OPS-VAL-028). Transfer tidak sah ditolak (OPS-VAL-029). Tanggal masa depan atau mundur tanpa hak ditolak (OPS-VAL-031). Gudang yang sedang dibekukan untuk opname menolak mutasi (OPS-VAL-032). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004). Buku stok dan voucher dibentuk dalam satu transaksi. |
| Hasil | Buku stok, nilai persediaan per project, dan GL 1150 selalu sama. |
| Referensi | FD-38, FD-40, FD-41, FD-30; SCR-53, SCR-55; FR-ST-001–FR-ST-008, FR-ST-011–FR-ST-014; FR-IN-001, FR-IN-004–FR-IN-006, FR-IN-009; BR-OPS-004, BR-OPS-018, BR-OPS-019, BR-OPS-021, BR-OPS-022; CFG-ST02, CFG-ST07; D-OPS-09, D-ORG-18; Process Flow §6C.5 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-017 | Saldo tidak cukup pada tanggal posting atau tanggal sesudahnya. Periksa kartu stok per project. |
| OPS-VAL-029 | Gudang tujuan bukan milik PT tujuan, atau project belum ditugaskan ke PT tujuan (SOP-23). |
| OPS-VAL-031 | Tanggal lebih mundur dari CFG-ST07. Minta Kepala Gudang (`stock.backdate`). |
| OPS-VAL-037 / ACC-VAL-033 di sisi PT tujuan | Pasangan antar-PT gagal; seluruh transfer dibatalkan. Periksa penugasan project dan periode PT tujuan. |

---

### SOP-32 Opname dan penyesuaian stok

| Item | Isi |
|---|---|
| Tujuan | Mencocokkan stok fisik dengan buku stok, membukukan selisih dengan alasan dan persetujuan, memasukkan saldo awal stok saat cut-over, dan memastikan nilai persediaan sama dengan GL 1150. |
| Pelaksana | `STOCK_MANAGER` (jadwal, verifikasi hasil hitung tanpa posting); penghitung `STOCK_USER`; **Manager Accounting** (`ACCOUNTING_MANAGER`; persetujuan dan posting, diputuskan 16 Des 2026, DOC-25 §5 A10, TA-07b); `CONTROLLER` (persetujuan tambahan bila selisih melebihi CFG-ST08, DOC-25 K77; rekonsiliasi nilai persediaan vs GL) |
| Frekuensi/pemicu | Sesuai jadwal opname per gudang (frekuensi CFG-ST05 **(Perlu konfirmasi)**); saat cut-over; setiap tutup bulan untuk rekonsiliasi. |
| Prasyarat | Daftar barang per gudang; penghitung berbeda dari penyetuju; periode OPEN. |
| Menu | Inventory → Stock Reconciliation (SCR-54), Stock Reports & Valuation (SCR-55) |

**Langkah** [Tangkapan layar SCR-54, SCR-55 menyusul]

*A. Opname*

1. Kepala Gudang: **Stock Reconciliation → Baru**, tujuan **Opname**, pilih gudang (mis. `A1-UTAMA`), tanggal, dan jam. Aktifkan **Bekukan gudang** (P1) dan **hitung buta** bila diperlukan.
2. Cetak atau ekspor lembar hitung. Sistem menyimpan snapshot qty sistem pada jam opname.
3. Penghitung memasukkan qty fisik per barang (dan batch).
4. Sistem menghitung selisih qty dan nilai. Untuk setiap selisih, pilih **alasan** (hilang, rusak, kedaluwarsa, salah hitung).
5. Ajukan. Kepala gudang memverifikasi hasil hitung; Manager Accounting (bukan penghitung) menyetujui dan memposting; eskalasi ke Finance Controller bila selisih melebihi CFG-ST08, tanpa persetujuan Direksi (DOC-25 K77, K98). Nilainya diisi setelah opname pertama; selama kosong, cukup Manager Accounting (K93).
6. Setelah disetujui, sistem memposting: lebih D 1150 / K 5230; kurang D 5230 / K 1150 (atau akun alasan). Contoh: sistem 100, hitung 97 @ Rp 3.200 → D 5230 / K 1150 Rp 9.600. Pembekuan gudang dibuka.

*B. Saldo awal stok (cut-over)*

7. Pastikan impor saldo awal GL (SOP-09) **tidak** memuat akun 1150.
8. **Stock Reconciliation → Impor**, tujuan **Opening**; unggah template Workbook §3.19 per gudang (qty, rate, project, batch). Uji, perbaiki error, ajukan, lalu setujui oleh pengguna lain.
9. Sistem memposting D 1150 / K 3900 per project. Contoh: 120 baris `C1A-UTAMA` bernilai Rp 45.000.000 → saldo stok dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000.

*C. Rekonsiliasi persediaan vs GL*

10. Controller: jalankan **Nilai persediaan vs GL** (SCR-55) per PT, akun, dan project pada tanggal cut-over atau tutup bulan. Selisih harus 0. Setelah cut-over, saldo 3900 di Trial Balance harus 0.
11. Bila ada selisih, telusuri dokumen Draft, repost yang gagal, atau jurnal di luar dokumen stok ke akun 1150 sebelum tutup buku.

| Item | Isi |
|---|---|
| Kontrol | Alasan selisih wajib; gudang yang dibekukan menolak transaksi lain (OPS-VAL-032). Penghitung tidak dapat menyetujui (OPS-SOD-05, ACC-VAL-013). Opening hanya dapat dipakai sebelum ada mutasi lain untuk item dan gudang tersebut; saldo awal persediaan hanya lewat Stock Reconciliation (BR-OPS-028). |
| Hasil | Buku stok sesuai fisik; selisih terdokumentasi dengan alasan dan penyetuju; nilai persediaan = GL 1150 per PT dan project; 3900 nol setelah cut-over. |
| Referensi | FD-39, FD-40, FD-41, FD-13; SCR-54, SCR-55; FR-ST-009, FR-ST-010, FR-MD-006, FR-IN-008; BR-OPS-020, BR-OPS-028; CFG-ST05, CFG-ST08; RPT-OPS-03, RPT-OPS-16; Process Flow §6C.5; Workbook §3.19, §4.5 |

---

### SOP-33 Mengganti bahasa antarmuka

| Item | Isi |
|---|---|
| Tujuan | Memakai sistem dalam bahasa Inggris atau Indonesia tanpa mengubah data (FR-060–FR-065, FSD FD-42). |
| Pelaksana | Semua pengguna (bahasa pribadi); `TENANT_ADMIN` (bahasa default tenant, CFG-A07); `SALES_MASTER_MANAGER`/`PURCHASE_MASTER_MANAGER` (bahasa cetak pihak, P1) |
| Frekuensi/pemicu | Saat pertama memakai sistem atau bila ingin mengganti bahasa |
| Prasyarat | Bahasa aktif di CFG-A08 (P0: `en-US`, `id-ID`). |
| Menu | Header › menu profil › **Language**; Administration → Users & Roles (SCR-23) untuk default tenant |

**Langkah**

*A. Bahasa pribadi*

1. Klik nama Anda di kanan atas, pilih **Language**.
2. Pilih **English (en-US)** atau **Bahasa Indonesia (id-ID)**, klik **Simpan**. Tampilan langsung berganti tanpa logout.
3. Data, kode akun, nomor dokumen, dan angka **tidak berubah**. Yang berganti hanya menu, judul, label, pesan, dan judul kolom laporan.

*B. Bahasa default tenant (Tenant Administrator)*

1. Buka **Administration → Users & Roles**, tab **Tenant settings** (FSD R-19.5), pilih bahasa default. Berlaku untuk pengguna yang belum memilih bahasa sendiri.

*C. Bahasa dokumen cetak ke pihak luar (P1)*

1. Buka **Sales → Customer** atau **Purchasing → Supplier**, isi **Print language**. Kosong = default CFG-A09.

| Item | Isi |
|---|---|
| Hasil | Antarmuka tampil dalam bahasa pilihan; laporan dan ekspor memakai bahasa Anda. |
| Kontrol | Pesan selalu memuat kode (mis. `ACC-VAL-014`), sama di semua bahasa; sebutkan kodenya saat menghubungi Service Desk. Bahasa yang tidak aktif ditolak (ACC-VAL-041). |
| Catatan | Teks yang belum diterjemahkan tampil dalam bahasa Inggris; laporkan ke Product Owner. |

---

### SOP-34 Siklus pembayaran harian (DRAFT)

> **Status: Draft dari discovery Finance 8 Des 2026** ([DOC-23](../hasil-meeting/Review-Proses-Finance_DOC-23.md) §3.2). Jam di bawah adalah **praktik berjalan**, bukan aturan yang menolak: jam 10.00 hanya pengingat yang dapat diatur (CFG-B15, OQ-FIN-11 ditutup 17 Des 2026, DOC-25 K16). Pembuat Payment Entry: **Finance** (`FINANCE_OFFICER`, ditetapkan 12 Des 2026, OQ-FIN-08; nama role Perlu konfirmasi).

| Item | Isi |
|---|---|
| Tujuan | Memproses pengajuan pembayaran dari cabang, Purchasing, dan departemen dalam satu siklus harian yang terdokumentasi lengkap. |
| Pelaksana | Pengaju (cabang/store, Purchasing, departemen); Finance HO (merangkum, memeriksa kelengkapan, membayar); Approver sesuai alur persetujuan (praktik berjalan: Pak Bun); Accounting (mencatat dan memverifikasi dokumen). |
| Frekuensi/pemicu | Setiap hari kerja. |
| Prasyarat | Dokumen dasar sudah ada di sistem: Purchase Invoice terverifikasi (utang vendor, SOP-29), Belanja Langsung (SOP-30), atau dokumen lain yang disepakati. Rekening pembayar milik PT yang sama. |
| Menu | Home → Approval Inbox (SCR-13); Accounting → Payment Entry (SCR-39) |

**Langkah**

| Waktu (praktik berjalan) | Langkah |
|---|---|
| Sebelum 10.00 | 1. Pengaju melengkapi dokumen dasar di sistem dan **mengunggah semua lampiran** (voucher, PO, invoice, bukti pendukung) pada dokumen yang sama. Pengajuan setelah jam itu tetap diterima; sistem hanya mengingatkan. |
| ±10.30 | 2. Finance HO memeriksa kelengkapan lampiran dan merangkum daftar bayar hari itu. Dokumen tidak lengkap dikembalikan dengan alasan. Untuk yang lengkap, Finance (`FINANCE_OFFICER`) membuat Payment Entry dari tab **Siap dibayar** di Voucher Pengeluaran (SOP-41), memilih rekening PT pembayar, lalu mengajukannya. Untuk **kontraktor**, periksa jenis jasa (pelaksana, atau perencana dan pengawas) serta baris potongan PPh: tarif mengikuti sertifikat yang masih berlaku, dan dasarnya uang yang dibayar sebelum PPN. Transfer sebesar jumlah setelah potongan (DOC-25 K48). |
| Sebelum approval | 3. **Accounting memverifikasi semua pengeluaran:** tagihan dan belanja langsung diverifikasi di Voucher Pengeluaran (SOP-41); selainnya, misalnya pengembalian uang pelanggan, Accounting memverifikasi Payment Entry (`payment_entry.verify`). Payment Entry dari Voucher Pengeluaran yang sudah diverifikasi tidak diperiksa lagi (DOC-25 K6). Tidak ada batas waktu pemeriksaan yang mengunci (OQ-FIN-25 ditutup 17 Des 2026). |
| ±30 menit | 4. Approver membuka **Approval Inbox**, menyetujui atau menolak **dengan alasan**. Pengaju tidak boleh menyetujui pengajuannya sendiri (SOD-01), kecuali DBO: pengajuan DBO otomatis disetujui pada langkah DBO. Tagihan **mulai Rp 50.000.000** termasuk PPN juga menunggu **Finance Controller** (DOC-25 K67, K98), jadi ajukan lebih pagi. |
| 11.00–12.00 | 5. Finance mentransfer hanya pengeluaran yang sudah diverifikasi dan disetujui. |
| Setelah bayar | 6. Unggah bukti transfer ke Payment Entry. Accounting mencatat (posting). Rekonsiliasi bank oleh Treasury Grup (SOP-21). Untuk kontraktor, isi nomor bukti potong setelah terbit. Setiap bulan cocokkan **Daftar PPh dipotong** dengan saldo akun utang PPh sebelum disetor. |

| Item | Isi |
|---|---|
| Kontrol | Satu Payment Entry hanya untuk satu PT; rekening PT lain ditolak (ACC-VAL-039). Approval tidak boleh menambah tahap yang tidak perlu karena siklus harian ketat. |
| Hasil | Setiap pembayaran punya dokumen dasar, lampiran, keputusan approval beralasan, dan bukti bayar di satu tempat. |
| Belum tersedia | Jadwal bayar per kategori: usulan BREQ-027, belum di baseline. Pengeluaran tanpa PO memakai Belanja Langsung dan Voucher Pengeluaran (SOP-30, SOP-41). |
| Referensi | DOC-23 §3.2, FIN-G-01–04; FD-09; SOP-06, SOP-21, SOP-29, SOP-30, SOP-41 |

---

### SOP-35 Penerimaan booking fee dan DP sebelum PPJB (DRAFT)

> **Status: Draft dari discovery Finance 8 Des 2026** (DOC-23 §3.1). Prinsipnya sudah jelas: **booking fee dan DP belum pendapatan selama PPJB belum ditandatangani**. Penerimaan dicatat langsung di ERP per pelanggan: sebelum PPJB ke akun titipan **2121**, setelah PPJB ke uang muka **2122** (diputuskan 17 Des 2026, DOC-25 K19; kode akun usulan). Bila pembeli batal, uangnya dikembalikan dengan potongan. Pemicu pengakuan pendapatan masih menunggu Accounting (OQ-FIN-07).
>
> **Saat go-live (DOC-25 K30, 25 Des 2026):** penjualan unit dikerjakan di modul penjualan unit, dan uangnya dicatat lewat Payment Entry. Bagian yang bergantung pada keputusan pemiliknya masih **Usulan**. Alur lengkapnya di [Property Modul 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md).
>
> **Cadangan bila modulnya belum siap (DOC-25 K24):** Accounting membuat voucher jurnal D Bank / K 2121 atau 2122 dengan nama pelanggan dan nomor unit di keterangan, dan rincian per pelanggan tetap dicatat di buku piutang.

| Item | Isi |
|---|---|
| Tujuan | Mencatat penerimaan pelanggan sebelum PPJB tanpa mengakuinya sebagai pendapatan. |
| Pelaksana | Sales Admin (keep, booking, unggah bukti bayar, pengajuan PPJB dan batal); Finance proyek (harga terendah, HPP anggaran, verifikasi, penerimaan, pemeriksaan PPJB); Supervisor Lokasi (pembatalan sebelum PPJB); DBO (persetujuan proyek, perubahan harga, diskon, dan pembatalan setelah PPJB); Accounting (verifikasi pengeluaran, pengakuan pendapatan). |
| Frekuensi/pemicu | Setiap keep, booking, penerimaan booking fee, DP, atau angsuran. |
| Prasyarat | Pelanggan terdaftar (SOP-27); harga terendah dan HPP anggaran per tipe unit sudah diisi Finance proyek; proyek, atau tahapnya bila baru, sudah disetujui DBO; unit berstatus tersedia. |
| Menu | Sales → Unit Stock (SCR-68), Project Sales Approval (SCR-69), Unit Sale (SCR-70), Payment Proof Review (SCR-71), Unit Cancellation (SCR-72) dan Accounting → Payment Entry (SCR-39) |

**Langkah**

1. Sales Admin memilih unit, pelanggan, jenis pemesanan (keep atau booking), dan **cara bayar**. Harga mengikuti cara bayarnya: cicilan lebih tinggi dari tunai, tetap sejak akad, dan tanpa bunga (DOC-25 K38). Unit terkunci untuk pelanggan itu sampai batas waktunya: isian awal 3 hari untuk keep dan 14 hari untuk booking, dapat diubah DBO untuk proyeknya (DOC-25 K80). Bila pembeli perlu waktu tambahan, lihat **Memperpanjang keep atau booking** di bawah.
2. Sales Admin mengunggah bukti bayar di hari yang sama saat diterima. Tagihan belum berkurang.
3. Finance proyek mencocokkan bukti dengan mutasi bank. Mutasi yang nominalnya sama tampil di sebelah bukti bila sudah diimpor. Bila belum, cek langsung di bank lalu terima; sistem menandainya **"belum cocok bank"** sampai Finance HO mencocokkan (DOC-25 K37). Isi alasan bila mutasi tanggal itu sudah diimpor tetapi tidak ada yang cocok. Bila pengirim tidak jelas, ikuti SOP-36. Bila cocok, Finance menerima bukti itu dan **Payment Entry** terbentuk. Sistem memilih akunnya: D Bank / K **2121** sebelum PPJB, atau K **2122** setelah PPJB (kode usulan). Bila PT sudah PKP dan PPN dipungut, sistem memisahkan PPN-nya ke **2130** (DOC-25 K71). Bila perlakuan PPN belum diisi, muncul peringatan; Finance proyek mengisinya sebelum PPJB diperiksa.
4. Sales Admin mengajukan PPJB, dan Finance proyek memeriksa harga, diskon, serta jadwal bayarnya. Isi **daftar periksa PPJB** (11 butir). Butir tingkat proyek sudah terisi dari penjualan sebelumnya dengan tanda "disalin"; periksa lagi sebelum melanjutkan (DOC-25 K91).
5. Setelah PPJB ditandatangani, saldo titipan pembeli pindah dari 2121 ke 2122 dan jadwal bayar berlaku.
6. Jangan membuat Sales Invoice atau mencatat pendapatan dari uang ini. Pengakuan pendapatan mengikuti kebijakan Accounting (OQ-FIN-07).
7. Finance proyek membuka laporan **umur tagihan unit** (RPT-OPS-23) tiap minggu untuk menemukan angsuran yang terlambat, karena pengingat otomatisnya belum ada (DOC-25 K84).

**Memperpanjang keep atau booking** (DOC-25 K90)

1. Sales atau Admin meminta Supervisor Lokasi **sebelum masanya habis**. Unit yang sudah lepas tidak dapat diperpanjang.
2. Supervisor membuka **Unit Stock** atau halaman penjualannya, menekan **Perpanjang**, lalu mengisi alasannya, misalnya "menunggu dokumen dari bank pembeli".
3. Batas waktunya bertambah sebesar masa awal, dan harganya tetap. Contoh: booking 5 April habis 19 April, lalu diperpanjang sampai 3 Mei.
4. Hanya **satu kali**. Setelah itu pembeli mengajukan PPJB, atau unitnya lepas.
5. Bila Supervisor sendiri penjualnya, atau lokasinya belum punya Supervisor, DBO yang memperpanjang.

**Batas uang masuk 80%** (DOC-25 K91)

1. Selama daftar periksa PPJB belum lengkap, jangan menerima lebih dari **80% harga** tanpa PPN. Ini larangan undang-undang.
2. Pembeli tunai paling sering melewatinya. Buat jadwalnya paling banyak 80% di awal, dan sisanya setelah PPJB. Contoh: harga Rp 285.000.000, paling banyak Rp 228.000.000.
3. Bila uangnya sudah terlanjur masuk, tetap catat. Sistem memperingatkan, lalu Legal dan Finance proyek melengkapi syaratnya.

**Kavling tanpa rumah dan petak makam** belum dapat dijual di sistem sampai Legal menjawab per proyek (DOC-25 K91).

**PPN rumah 2027** (DOC-25 K90)

Finance proyek memakai perlakuan **dipungut** sampai peraturan PPN rumah 2027 terbit. Sales **tidak menjanjikan bebas PPN**. Contoh: harga Rp 300.000.000 yang fasilitasnya gugur menimbulkan PPN Rp 33.000.000. Pilih "ditanggung pemerintah" hanya setelah peraturannya terbit dan syarat penjualan itu diperiksa.

**Bila pembeli mengeluh** (mulai 1 April 2027, sampai modulnya dibuat; DOC-25 K90)

1. Semua keluhan diterima **Admin**, lalu dicatat di satu lembar per proyek. Kolomnya: nomor, tanggal, unit, jenis, isi keluhan, sudah serah terima atau belum, penanggung jawab, target selesai, ditanggung oleh, biaya, dan tanggal selesai.
2. Penanggung jawabnya: PM atau pengawas untuk fisik dan jadwal, Legal atau Admin untuk dokumen, Finance proyek untuk pembayaran.
3. Supervisor Lokasi mengingatkan yang lewat target. Yang lewat 30 hari dilaporkan ke DBO (**Usulan**).
4. Biaya perbaikan setelah serah terima tetap dicatat di ERP dengan jenis biaya "Perbaikan garansi" (akunnya menunggu workshop akun).
5. **Jangan menulis NIK atau nomor rekening** di lembar itu.

**Bila pembeli minta ganti nama** (sejak booking, DOC-25 K86)

1. Sales Admin membuka penjualannya, pilih **Ganti nama pembeli**, lalu pilih alasannya dan unggah dokumennya.

| Alasan | Dokumen | Bukti pajak |
|---|---|---|
| Koreksi ejaan atau nomor identitas, orangnya sama | KTP | Tidak diminta |
| Ahli waris | Surat kematian dan surat keterangan waris | Surat Keterangan Bebas (SKB) |
| Orang tua–anak, tanpa bayaran | Kartu keluarga dan surat hibah | SKB |
| Keluarga lain, atau ada bayaran | Kartu keluarga dan pernyataan | Bukti setor pajak yang sudah diteliti kantor pajak |

2. DBO menyetujui atau menolak.
3. Minta pembeli lama menyerahkan bukti pajaknya. **Jangan menandatangani perubahan sebelum bukti itu ada.** Selama menunggu, cicilan tetap diterima atas nama lama.
4. Finance proyek memeriksa bukti pajak dan mengisi nomornya. Setelah itu nama baru berlaku. Uang yang sudah masuk tetap di unitnya.
5. Accounting melaporkan perubahan ke kantor pajak paling lama 20 hari setelah akhir bulan, lalu mengisi tanggal lapornya.

Bila penggantinya orang di luar keluarga, catat sebagai batal lalu penjualan baru. Daftar alasan dan dokumen ini **perlu konfirmasi** konsultan pajak dan Legal (TA-53).

**Bila pembeli minta pindah unit** (sejak booking, DOC-25 K86)

1. Sales Admin memilih **Pindah unit** dan unit tujuannya. Unit tujuan harus tersedia, dan berada di PT serta proyek yang sama.
2. DBO menyetujui atau menolak. Setelah disetujui, uang terbawa utuh, harga mengikuti harga hari itu, dan unit lama kembali tersedia.
3. **Contoh:** uang masuk Rp 60.000.000 dan unit baru Rp 330.000.000, sisanya Rp 270.000.000.

**Bila harga perlu diubah setelah proyek disetujui** (DOC-25 K39)

1. Sales Admin mengajukan perubahan harga jual atau kenaikan cicilan. Finance proyek mengajukan perubahan harga terendah atau HPP anggaran. Satu pengajuan boleh untuk banyak unit, dan alasannya wajib diisi.
2. DBO menyetujui atau menolak. Pengaju tidak boleh menyetujui sendiri. Harga jual di bawah harga terendah ditandai peringatan. Harga jual di bawah HPP anggaran **ditolak sistem** saat diajukan (DOC-25 K82). Perubahan HPP anggaran diberitahukan ke Direktur Utama.
3. Selama menunggu, Sales tetap menjual dengan harga lama. Setelah disetujui, harga baru berlaku untuk pembeli berikutnya; yang sudah keep, booking, atau PPJB tidak berubah.

Potongan untuk satu pembeli bukan perubahan harga. Ajukan sebagai diskon. DBO yang memutuskan. Bila harganya di bawah HPP anggaran, sistem **menolak** pengajuannya dan tidak ada yang dapat menyetujuinya; kurangi diskonnya (DOC-25 K82).

**Mengisi HPP anggaran** (DOC-25 K56)

Finance proyek mengisinya sekali per tipe unit bersama harga terendah, lalu melampirkan hitungannya. **Unit yang HPP anggarannya belum diisi belum dapat di-keep atau dibooking** (DOC-25 K83). Bila tanda "HPP belum diisi" muncul di daftar unit, hubungi Finance proyek. Setelah proyek berjalan, HPP diajukan lewat perubahan harga, dan unitnya dapat dijual begitu DBO menyetujui. HPP proyek yang sudah berjualan harus terisi sebelum go-live.

| Komponen | Masuk HPP anggaran |
|---|---|
| Tanah, bangunan, izin, sarana | Ya |
| PPN atas bahan dan jasa pembangunan | Ya, bila PT belum PKP. Bila sudah PKP, tidak (DOC-25 K75) |
| Operasional, fee, pajak lain, laba | Tidak, masuk ke harga terendah. Operasional, fee, dan PPh juga masuk ke titik impas. Biaya alat dan pengawas sementara ikut operasional, sampai Accounting menjawab (DOC-25 K90) |

**Contoh (angka karangan):** tanah Rp 60.000.000 + bangunan Rp 120.000.000 + izin dan sarana Rp 20.000.000 = HPP anggaran Rp 200.000.000. Harga setelah diskon Rp 205.000.000 diputuskan DBO, sedangkan Rp 195.000.000 ditolak. Isi komponennya diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi Accounting.

**Mengisi titik impas dan harga terendah** (DOC-25 K89)

Titik impas adalah harga jual saat labanya nol. Finance proyek mengisinya per tipe unit, bersama HPP anggaran dan harga terendah.

| Yang dihitung | Rumus | Contoh (angka karangan) |
|---|---|---|
| Titik impas | (HPP + operasional per unit) ÷ (100% − fee − PPh) | (200 + 10) ÷ 95% = Rp 221.052.632 |
| Harga terendah tunai | (HPP + operasional per unit) ÷ (100% − laba − fee − PPh) | (200 + 10) ÷ 80% = Rp 262.500.000 |
| Harga terendah cicilan | Harga terendah tunai + kenaikan. Bila dikosongkan, sistem menghitungnya | 262,5 + 15 = Rp 277.500.000 |

1. Pakai satu lembar hitungan Excel yang sama untuk semua proyek. Kolomnya: proyek dan tipe, jumlah unit, tanah, bangunan, izin dan sarana, HPP, operasional, laba, fee, PPh, titik impas, harga terendah tunai, harga terendah cicilan, selisih ke RAB, dan sumber tiap angka.
2. Cocokkan biaya bangunan semua unit dengan RAB. RAB belum termasuk PPN, jadi samakan dulu bila PT belum PKP. Selisihnya ditulis dan dijelaskan, tidak menahan pengajuan.
3. Ketik angkanya di **Project Sales Approval**, lalu lampirkan lembarnya. DBO menetapkannya saat menyetujui proyek.
4. Unit sudut atau yang tanahnya lebih dibuat sebagai tipe tersendiri, supaya biaya tanah tambahannya ikut dihitung.
5. Tinjau ulang saat RAB direvisi, sebelum tahap baru dibuka, dan paling lama tiap 6 bulan. Perubahannya diajukan ke DBO.

Harga di bawah titik impas **boleh disetujui DBO**, tetapi sistem memberi tahu bahwa penjualannya rugi. Contoh: harga Rp 215.000.000 berarti rugi Rp 5.750.000. Format hitungannya sudah dipakai (DOC-25 K98). Besar fee dan operasional diisi Finance proyek, dan PPh penjual memakai 2,5% sampai dipastikan Accounting (TA-56).

**Bila pembayarannya tidak biasa** (DOC-25 K54)

| Keadaan | Yang dilakukan |
|---|---|
| Pembeli membayar lebih | Terima seperti biasa. Kelebihannya mengurangi angsuran berikutnya. Bila sudah lunas semua, kembalikan lewat Payment Entry |
| Satu transfer untuk dua unit | Unggah bukti yang sama di tiap unit dengan bagiannya, dan isi nilai transfer penuhnya |
| Bukti dikirim setelah unit lepas | Unggah di penjualan lamanya. Bila pembeli booking lagi, Finance proyek memindahkan uangnya ke penjualan baru. Bila tidak, kembalikan penuh |
| Sistem memperingatkan bukti mirip | Bandingkan dengan bukti yang disebut. Tolak bila ternyata bukti yang sama |
| Bukti diterima di pembeli yang salah | Finance proyek menekan **Batalkan penerimaan** dan mengisi alasan, memindahkan bukti ke penjualan yang benar, lalu menerimanya |
| Pembeli membayar tunai di lokasi | Utamakan transfer. Bila tetap tunai, admin yang ditunjuk menerimanya, atau Supervisor Lokasi bila adminnya merangkap Sales. Beri kuitansi, setor ke rekening proyek paling lama 1 hari kerja, lalu unggah bukti setornya. Sales tidak menyimpan uang (DOC-25 K80, K98) |

**Bila pembeli menunggak setelah PPJB** (DOC-25 K88)

| Tunggakan tertua | Yang menangani | Yang dilakukan |
|---|---|---|
| 1–30 hari | Sales dan admin | Menghubungi pembeli, menanyakan sebabnya, dan mencatat janji bayar |
| 31–60 hari | Supervisor Lokasi | Menemui atau menelepon, lalu mengirim surat peringatan pertama |
| 61–90 hari | DBO | Memilih jadwal ulang, atau mengirim peringatan terakhir dengan tenggat 14 hari |
| Lebih dari 90 hari | DBO | Memutuskan batal atau tidak |

1. Buka **Sales → Unit Sale**, lalu saring **Menunggak**. Bila tandanya "Menunggu pemeriksaan bukti", selesaikan buktinya dulu.
2. Tulis hasilnya lewat **Catat tindak lanjut**. Surat dibuat di luar sistem, lalu suratnya dan bukti kirimnya diunggah.
3. Tanyakan apakah pembeli menahan bayar karena ada keluhan. Bila ya, selesaikan keluhannya lebih dulu.
4. Jadwal ulang diajukan sebagai addendum. Harganya tidak naik dan tidak ada denda.
5. Bila tetap tidak dibayar, Sales Admin mengajukan batal dengan alasan menunggak. Lampirkan surat peringatan terakhir, surat pembatalan dari perusahaan, dan bukti kirim keduanya. Tanpa itu sistem menolak. DBO yang menyetujui.
6. Bila uang kembali tidak dapat dikirim, jangan dijadikan pendapatan. Nilainya tetap tercatat atas nama pembeli sampai dibayar.

**Pembeli yang sudah berjalan sebelum go-live** tetap melewati tahap di atas, dan Legal memeriksa PPJB lamanya dulu. Batas 30, 60, dan 90 hari diputuskan tim proyek 31 Des 2026 (DOC-25 K98). Jumlah peringatan dan klausulnya masih **perlu konfirmasi** Legal (TA-55).

Bila pembeli lama itu masih booking, prosesnya sama seperti pembeli baru. Saat PPJB-nya ditandatangani, seluruh uangnya, termasuk yang dibayar sebelum go-live, dipindahkan sistem dari 2121 ke 2122 (DOC-25 K97).

**Contoh:** harga Rp 300.000.000, uang masuk Rp 115.000.000, tunggakan Rp 45.000.000 dengan yang tertua 68 hari. DBO yang menangani. Bila akhirnya batal, potongannya Rp 30.000.000 dan yang kembali Rp 85.000.000.

**Bila pembelian dibatalkan** (PP 12/2021 Pasal 22H dan 22L; DOC-25 K19)

| Keadaan | Yang dikembalikan ke pembeli |
|---|---|
| Developer lalai memenuhi jadwal | Seluruhnya |
| Sebelum PPJB, pembeli batal sendiri | Yang diterima dikurangi potongan **paling rendah 20%** dan pajak yang sudah diperhitungkan |
| Setelah PPJB karena kelalaian pembeli, sudah bayar sampai 10% harga | Tidak ada; seluruhnya menjadi hak developer |
| Setelah PPJB karena kelalaian pembeli, sudah bayar lebih dari 10% harga | Yang diterima dikurangi 10% dari harga transaksi |

1. Minta surat pembatalan tertulis dari pembeli (untuk pembeli yang menunggak, lihat bagian sebelum ini), lalu Sales Admin mengajukan pembatalan di sistem dengan alasannya. Unit baru dilepas setelah disetujui **Supervisor Lokasi** (PPJB belum ditandatangani) atau **DBO** (sudah ditandatangani). Yang mengajukan tidak boleh menyetujui sendiri. Pengembalian sebelum PPJB paling lambat **30 hari kalender** sejak surat itu ditandatangani (P-18, boleh diperkecil). Lewat dari itu, PT dikenai denda 1 per mil per hari (lihat "Bila telat mengembalikan").
2. Sistem menghitung usulan potongan dari alasan batal, hanya untuk rumah dan rukos. Untuk wisata, makam, kios, dan kavling kolomnya kosong: isi menurut pasal di formulir booking atau PPJB, atau kembalikan penuh bila pasalnya tidak ada (DOC-25 K91). Finance menetapkannya sesuai tabel dan perjanjian dengan pembeli, lalu membuat Payment Entry pengembalian.
3. Accounting memverifikasi (`payment_entry.verify`), lalu pembayaran disetujui Finance dan ditransfer (FSD R-33.7). Pengembalian mulai Rp 50.000.000 juga disetujui **Finance Controller** (DOC-25 K67, K98). Batas 30 hari kalender di langkah 1 tetap berjalan selama menunggu persetujuan.
4. Potongannya dijurnal D 2121 atau 2122 / K **4190 Pendapatan lain-lain** (DOC-25 K98; kodenya masih dapat diganti sebelum saldo awal dimuat 1 April 2027).
5. Bila PPN dipungut, PPN atas uang yang dikembalikan ikut ditransfer dan mengurangi 2130. Accounting membatalkan atau mengganti faktur pajaknya di Coretax.

**Setiap bulan** (DOC-25 K71): Accounting membuka laporan **PPN uang pembeli** (SCR-73), mencocokkannya dengan 2130, membuat faktur pajak di Coretax untuk **tiap pembayaran**, termasuk yang PPN-nya ditanggung pemerintah (kode transaksi 07, DOC-25 K95), lalu mengetik nomornya di Payment Entry. Selama pengaturan P-16 masih mati, Accounting menghitung PPN dari daftar penerimaan dan menjurnalnya D 2121 atau 2122 / K 2130.

**Bila telat mengembalikan** (DOC-25 K95)

| Keadaan | Yang berlaku |
|---|---|
| Batal sebelum PPJB, pembeli yang membatalkan atau developer yang lalai | Denda 1 per mil per hari kalender dari uang yang harus dikembalikan, mulai hari ke-31 (PP 12/2021 Pasal 22H) |
| Batal setelah PPJB | Target 30 hari tetap dipakai sebagai kebijakan sendiri. Pasal 22L tidak menyebut denda |

Sistem hanya menampilkan hari telat dan perkiraan dendanya. Finance proyek yang memutuskan, dan Accounting mencatatnya. Contoh (karangan): yang dikembalikan Rp 30.000.000, telat 10 hari, perkiraan denda Rp 300.000. Apakah denda juga berlaku setelah PPJB dan untuk unit selain rumah **perlu konfirmasi** Legal (TA-62).

**Contoh:** booking fee Rp 5.000.000, pembeli batal sendiri sebelum PPJB. Potongan 20% = Rp 1.000.000, dikembalikan Rp 4.000.000 (belum termasuk pajak).

> **Perlu konfirmasi Legal:** PP 12/2021 mengatur rumah tunggal, rumah deret, dan rumah susun. Pastikan aturan yang dipakai untuk unit selain rumah (mis. wisata dan makam), dan samakan klausul pembatalan di formulir booking dan PPJB.

| Item | Isi |
|---|---|
| Belum tersedia | Format cetak kuitansi (DOC-22 F-08) |
| Referensi | DOC-23 §3.1, FIN-G-05, FIN-G-07; DOC-25 K19, K30; DOC-20 §4.9; BR-OPS-024 |

---

### SOP-36 Penerimaan yang pengirimnya belum teridentifikasi (DRAFT)

> **Status: Draft** (DOC-23 FIN-AS-14, FIN-G-06). Akun penampung **2170 Penerimaan belum teridentifikasi** disetujui 16 Des 2026 (DOC-25 TA-02), tetapi kodenya masih usulan sampai workshop COA. Lama maksimalnya diisi Finance di CFG-B14 dan hanya memunculkan peringatan (DOC-25 K17, OQ-FIN-32). Sampai akunnya ditetapkan, langkah di bawah tetap berlaku. Jangan memposting penerimaan ke project atau pelanggan tebakan.

**Langkah**

1. Pada **Cash & Bank → Bank Statement & Matching** (SOP-21), biarkan mutasi masuk yang belum dikenali berstatus **UNMATCHED**.
2. Kirim rincian mutasi (tanggal, nominal, berita transfer) ke Sales Admin untuk diidentifikasi dari invoice atau data transaksi.
3. Setelah pelanggan dan project jelas, catat penerimaan (SOP-35 atau Payment Entry piutang) lalu **Cocokkan** dengan baris rekening koran.
4. Mutasi yang belum teridentifikasi menahan tanda tangan rekonsiliasi (ACC-VAL-038). Laporkan ke Finance HO sebelum tutup buku.

---

### SOP-37 Transaksi pribadi di lokasi unit bisnis (KEBIJAKAN, DRAFT)

> Dari discovery Finance (FIN-AS-83). Perlu disahkan sebagai kebijakan tertulis.

1. Transaksi dicatat untuk PT yang **secara ekonomi** bertransaksi, bukan berdasarkan lokasi. Penjualan pribadi di lokasi Gym (mis. vitamin, dana masuk rekening pribadi) **bukan** pendapatan PT Gym dan tidak dicatat di buku PT.
2. Hanya dana yang masuk ke rekening PT yang dicatat sebagai penerimaan PT. Satu voucher hanya untuk satu PT (D-ORG-15).
3. Temuan transaksi pribadi yang tercampur dilaporkan ke Finance HO.

### SOP-38 Mengisi RAB dan nilai SPK (DRAFT)

> Rancangan 29 Des 2026 (DOC-25 K72). Jadwalnya mengikuti usulan yang diputuskan tim proyek (K98).

| Item | Isi |
|---|---|
| Tujuan | Anggaran proyek dan nilai SPK tercatat, supaya pemakaiannya dapat dibandingkan. |
| Pelaksana | Tim Proyek (menyiapkan file dan jumlah per kategori); Finance (`FINANCE_OFFICER`, mengisi); DBO (`BU_APPROVER`, menyetujui) |
| Pemicu | Proyek baru, revisi RAB, SPK baru, atau addendum. |
| Prasyarat | Tim Proyek sudah menghitung ulang total RAB dan menjumlahkannya ke kategori pekerjaan. |
| Menu | Purchasing → Project Budget (SCR-74) |

**A. Mengisi RAB**

1. Buka **Anggaran Proyek**, lalu pilih PT dan project.
2. Di tab **RAB**, ketik nilai tiap kategori **sebelum PPN**. Ketik juga total di file asli, lalu lampirkan filenya.
3. Bandingkan jumlahnya. Bila muncul peringatan selisih, minta Tim Proyek memeriksa dulu; biasanya ada baris yang tidak ikut dijumlahkan.
4. Klik **Ajukan**. DBO menyetujui atau menolak dari Approval Inbox.
5. Bila RAB berubah, klik **Buat revisi**, isi alasannya, lalu ubah angkanya. RAB lama tetap berlaku sampai revisinya disetujui.

**B. Mencatat SPK dan belanja lama**

1. Di tab **SPK dan belanja lama**, klik **Tambah**. Isi nomor SPK, kontraktor, kategori, dan nilai penuhnya, lalu lampirkan SPK yang sudah ditandatangani. Bila SPK mencakup beberapa kategori, buat satu baris per kategori. **Harga bersih** (DOC-25 K92, menunggu tim pajak): bila SPK menyebut jumlah yang harus diterima kontraktor, catat nilai sebelum potongan pajak, yaitu nilai bersih ÷ (1 − tarif), dan tulis nilai bersihnya di keterangan. Contoh: Rp 100.000.000 dengan tarif 4% dicatat Rp 104.166.667. Invoice kontraktor juga memakai nilai itu.
2. Untuk SPK yang sudah berjalan saat go-live, buat dua baris: yang sudah ditagih sebagai **belanja sebelum go-live**, dan sisanya sebagai **SPK**.
3. Bila ada addendum atau salah ketik, pilih **Ubah nilai**, isi alasannya, dan lampirkan addendumnya. Nama pengubahnya tampil di voucher, dan sebaiknya ia bukan pembuat tagihannya (DOC-25 K90).

Kontrol: Finance tidak dapat menyetujui RAB yang diajukannya (SOD-13). SPK tanpa lampiran dan perubahan nilai tanpa alasan ditolak (OPS-VAL-073). Referensi: FD-48; SCR-74; FR-PU-032; DOC-24 WFT-15.

### SOP-39 Mengubah alur persetujuan (DRAFT)

> Rancangan 29 Des 2026 (DOC-25 K73). Jadwalnya mengikuti usulan yang diputuskan tim proyek (K98). Sampai layarnya ada, perubahan dikerjakan developer berdasarkan persetujuan tertulis Finance Controller.

| Item | Isi |
|---|---|
| Tujuan | Penyetuju dan batas nilai tiap dokumen selalu sesuai kewenangan yang berlaku. |
| Pelaksana | Finance Administrator (menyusun dan mengajukan); Finance Controller (menyetujui) |
| Pemicu | Batas nilai berubah, jabatan penyetuju berubah, atau ada langkah baru. |
| Prasyarat | Perubahannya sudah disepakati pemilik prosesnya. |
| Menu | Settings → Workflow (SCR-59) |

**A. Mengubah alur (Finance Administrator)**

1. Buka **Alur Persetujuan**, pilih jenis dokumen, lalu klik **Buat versi baru**.
2. Ubah batas nilai di langkahnya. Bila hanya satu PT yang berbeda, isi nilai PT itu di langkah yang sama.
3. Bila perlu, tambah atau hapus langkah. Langkah bergembok tidak dapat dihapus.
4. Isi alasan perubahan, lalu klik **Periksa**. Kesalahan harus diperbaiki; peringatan dibaca dan ditindaklanjuti.
5. Klik **Ajukan**. Versi lama tetap berlaku sampai versi baru disetujui.

**B. Menyetujui (Finance Controller)**

1. Buka versi yang diajukan dan baca bagian **Yang berubah** beserta alasannya.
2. Klik **Setujui**, atau **Kembalikan** dengan alasan.

**C. Penyetuju berhalangan.** Jangan mengubah alurnya. Tenant Administrator memberi hak sementara ke pengganti dengan tanggal berakhir (SOP-18).

Kontrol: pengaju tidak dapat menyetujui perubahannya sendiri (SOD-15). Dokumen yang sudah diajukan tetap memakai batas lama. Referensi: FD-49; SCR-59; DOC-24 FR-WF-027–029, WF-VAL-012–014.

### SOP-40 Tutup tahun buku (DRAFT)

> Rancangan 30 Des 2026 (DOC-25 K78). Fiturnya menyusul setelah go-live, sebelum Desember 2027. Pembagian tugasnya diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Finance Controller.

| Item | Isi |
|---|---|
| Tujuan | Laba atau rugi satu tahun pindah ke laba ditahan per project, dan tahun bukunya terkunci. |
| Pelaksana | Controller; Accountant untuk koreksi |
| Pemicu | Audit tahun buku selesai, atau sesuai jadwal Finance Controller. |
| Prasyarat | Seluruh periode tahun itu CLOSED (SOP-10), dan tahun sebelumnya sudah ditutup. |
| Menu | Accounting → Period Closing (SCR-15), bagian **Tutup Tahun** |

**A. Menutup tahun**

1. Pilih PT dan tahun buku.
2. Klik **Pratinjau**. Cocokkan pendapatan, beban, serta laba atau rugi tiap project dengan Laba Rugi setahun.
3. Bila sudah cocok, klik **Tutup Tahun**. Jurnal penutup diposting, dan status tahunnya menjadi CLOSED.
4. Buka Neraca dan pastikan laba ditahan tiap project sudah berubah sebesar labanya.

**B. Koreksi setelah tahun ditutup, misalnya dari auditor**

1. Controller membuka kembali periodenya dengan alasan (SOP-11). Status tahunnya ikut kembali OPEN.
2. Accountant memposting koreksinya (SOP-05, SOP-07).
3. Controller menutup periode itu lagi (SOP-10), lalu mengulang bagian A. Sistem hanya membuat jurnal penutup tambahan sebesar koreksinya.

**C. Dividen dan cadangan wajib.** Tidak dibuat sistem. Accountant mencatatnya dengan JOURNAL dari 3200 setelah diputuskan RUPS.

Kontrol: angka jurnal penutup tidak dapat diubah, dan jurnalnya tidak dapat direversal. Laba Rugi tahun lama tidak berubah setelah tahunnya ditutup. Referensi: FD-14 R-14.5, R-14.7–R-14.12; SCR-15; ACC-VAL-049.

### SOP-41 Voucher Pengeluaran dan jenis biaya (DRAFT)

> Rancangan 31 Des 2026 (DOC-25 K96). Jadwalnya mengikuti usulan yang diputuskan tim proyek (K98). Batas Rp 50.000.000 dan bentuk cetaknya menunggu Finance.

| Item | Isi |
|---|---|
| Tujuan | Setiap tagihan diperiksa dan diizinkan orang yang berbeda sebelum uangnya keluar. |
| Pelaksana | Pembuat: staf Procurement (tagihan PO) atau Finance (selain PO). Kepala Procurement, Accounting, Finance Manager, Finance Controller; Finance Administrator untuk jenis biaya |
| Pemicu | Tagihan sudah diverifikasi, atau belanja langsung sudah disetujui dan belum dibayar. |
| Prasyarat | Jenis biaya sudah diisi (bagian D); rekening pemasok sudah tercatat. |
| Menu | Accounting → Disbursement Voucher (SCR-66); Settings → Expense Type (SCR-67) |

**A. Membuat voucher**

1. Dari tagihan atau belanja langsungnya, klik **Buat Voucher Pengeluaran**. Nilainya terisi sebesar sisa tagihan. Turunkan bila dibayar bertahap.
2. Cocokkan nama, bank, dan nomor rekening penerima dengan invoice.
3. Bila sebagian biaya ditanggung PT atau project lain, isi **bagian yang dipindah saja**. Periksa "sisa ditanggung PT ini".
4. Lengkapi bukti bertanda "saat diajukan", lalu klik **Ajukan**. Bukti "setelah dibayar", misalnya NTPN, menyusul.

**B. Memeriksa dan mengotorisasi**

| Siapa | Yang diperiksa |
|---|---|
| Kepala Procurement (tagihan PO dan kontraktor) | Barang atau pekerjaannya memang dipesan. Untuk kontraktor, cocokkan dengan SPK di kertas (SOP-30 langkah 8) |
| Accounting | Bukti lengkap, penerima dan rekening benar, pembagian biayanya tepat |
| Finance Manager | Uangnya boleh keluar hari ini |
| Finance Controller (tagihan mulai Rp 50.000.000) | Sama dengan Finance Manager, oleh orang yang berbeda |

Bila ada yang salah, klik **Kembalikan** dengan alasan. Voucher mengulang semua langkah setelah diajukan lagi. Bila muncul peringatan rekening berubah, hubungi pemasok lewat nomor yang sudah tercatat sebelum melanjutkan.

**C. Membayar dan sesudahnya (Finance)**

1. Buka tab **Siap dibayar**, pilih voucher, lalu klik **Buat Payment Entry**. Beberapa voucher dapat dipilih bersama bila PT, project, penerima, dan rekening tujuannya sama. Bila project-nya berbeda, buat transfer terpisah.
2. Transfer, unggah bukti transfer, lalu Accounting memposting (SOP-34).
3. Setiap minggu (**Usulan**), buka tab **Bukti belum lengkap** dan unggah bukti yang kurang. Accounting memantau tab yang sama sebelum tutup buku.
4. **Batal:** hanya bila belum ada Payment Entry. Pembuat memilih **Ajukan batal** dengan alasan. Yang memutuskan Finance Manager, atau Finance Controller bila vouchernya sampai ke tingkat itu; bila yang dulu menyetujui sedang cuti, pemegang hak lainnya boleh memutuskan.
5. **Tutup sisa:** bila sisa voucher tidak akan dibayar, misalnya karena nota debit, pengotorisasi memilih **Tutup sisa** dengan alasan.

**D. Mengubah jenis biaya**

1. Finance Administrator membuka **Jenis Biaya**, mengubah akun, syarat, atau bukti, mengisi alasan, lalu klik **Ajukan**. Jenis baru juga diajukan.
2. Finance Controller membandingkan isi lama dan isi baru, lalu **Setujui** atau **Tolak** dengan alasan. Sampai disetujui, isi lama tetap dipakai. Perhatikan perubahan syarat "diketahui Procurement", karena mematikannya menghapus satu pemeriksaan.
3. Mengganti nama dan menonaktifkan langsung berlaku. Mengaktifkan kembali perlu persetujuan.

Kontrol: semua pelaku berbeda orang (OPS-SOD-09). Yang mengotorisasi tidak membuat pembayarannya (OPS-SOD-11). Pengaju jenis biaya tidak menyetujui sendiri (SOD-16). Tagihan hanya dapat dibayar dari voucher yang sudah diotorisasi (OPS-VAL-050). Referensi: FD-43, FD-44; SCR-66, SCR-67; FR-PU-021, FR-PU-031; DOC-24 WFT-08.

## 3. Panduan cepat per role

| Role | Harian | Bulanan / periodik | SOP |
|---|---|---|---|
| **Accountant** | Buat dan submit jurnal; posting voucher APPROVED; periksa voucher REJECTED dan revisi | Akrual/penyesuaian H+1; review TB H+3; koreksi via reversal | SOP-05, 07, 08, 12, 16 |
| **Accountant grup** (shared service, beberapa PT) | Ganti Company aktif sebelum membuat voucher; satu voucher per PT; transaksi lintas PT lewat jurnal antar-PT berpasangan; pakai template jurnal untuk transaksi rutin | Cocokkan saldo 1130 dan 2140 antar-PT sebelum tutup buku; review TB setiap PT | SOP-05, 12, 16, 26 |
| **Approver / Finance Manager** | Proses Approval Inbox; beri alasan jelas saat reject | Selesaikan antrean H+2; review Laba Rugi dan Analisis Dimensi; distribusi laporan | SOP-06, 07, 12, 13, 41 |
| **Controller** | Pantau voucher tertunda menjelang tutup buku | Rekonsiliasi H+2; checklist H+4; tutup periode H+5; review audit; approve impor saldo awal; tutup tahun buku sekali setahun | SOP-09, 10, 11, 15, 17, 20, 40 |
| **Finance Administrator** | Pantau Integration Monitor dan tangani pesan gagal | Pemeliharaan COA, Cost Center, dimensi, series, aturan approval; fiscal year baru tiap tahun | SOP-01–04, 09, 14, 41 |
| **Auditor** | — | Review audit trail; uji drill-down laporan ke voucher | SOP-12, 13, 20 |
| **Tenant Administrator** | Proses permintaan akses user dan akses dukungan | Review akses berkala | SOP-18, 19 |
| **Treasury Grup** (tingkat Organisasi) | Pantau saldo project di rekening bersama (ACC-WARN-001/002); impor dan cocokkan rekening koran; minta Finance mencatat pemindahan dana antar-project bila perlu | Rekonsiliasi semua rekening PT dan tanda tangan H+1 s.d. H+3 (CL-07); jelaskan saldo project negatif (CL-08) | SOP-21, 22, 17 |
| **Kepala BU / Finance Project** | Pantau laporan berjenjang node Anda dan peringatan saldo project | Review Neraca dan Laba Rugi node Anda dan turunannya setelah tutup buku; telusuri angka sampai jurnal | SOP-12, 13 |
| **Finance Controller grup** | — | Setujui project dan PT baru; alokasi biaya bersama; perubahan struktur organisasi; review parameter grup | SOP-23, 24, 25 |
| **Staf / Supervisor Lokasi (Sales Manager)** | Buat dan submit Sales Order; Supervisor Lokasi (Sales Manager) memproses persetujuan harga | Tutup SO yang tidak akan dikirim; tinjau SO outstanding | SOP-28 |
| **Staf / Manajer Purchasing** | Proses MR yang disetujui menjadi PO; Purchasing Manager menyetujui MR dan PO | Tinjau PO outstanding dan saldo diterima belum ditagih; tutup PO | SOP-29, 30, 41 |
| **Staf / Kepala Gudang** | Submit Delivery Note, Purchase Receipt dengan foto, Stock Entry; pantau kartu stok | Opname terjadwal; verifikasi hitung opname (disetujui Manager Accounting); pantau repost | SOP-28, 29, 31, 32 |
| **Pengelola master data** | Tambah/ubah barang, pelanggan, pemasok, harga; tindak lanjuti duplikasi | Review master nonaktif dan pembatasan PT | SOP-27 |

---

## 4. Glosarium

| Istilah | Arti |
|---|---|
| Akun grup / akun posting | Akun pengelompokan vs akun yang menerima transaksi |
| Approval | Persetujuan voucher sebelum diposting |
| Checklist tutup buku | Daftar pemeriksaan (CL-01–CL-13) sebelum periode ditutup |
| Correlation ID | Kode pelacakan untuk melaporkan error ke Service Desk |
| Cost Center | Pusat biaya/tanggung jawab untuk analisis internal |
| Accounting Dimension | Label analisis tambahan (mis. Branch, Project) yang dipilih seperti tag |
| Booking fee | Uang tanda jadi pelanggan sebelum PPJB. Titipan, bukan pendapatan (SOP-35) |
| PPJB | Perjanjian Pengikatan Jual Beli. Penerimaan sebelum PPJB ditandatangani belum diakui sebagai pendapatan |
| Siklus bayar harian | Pengajuan sebelum 10.00, approval, pembayaran 11.00–12.00 (praktik berjalan, SOP-34) |
| Draft ref | Referensi sementara voucher sebelum bernomor final |
| Fiscal year | Tahun buku |
| General Ledger (GL) | Buku besar hasil posting; tidak dapat diedit |
| Idempotency key | Kunci unik dari modul operasional ERP agar transaksi tidak terbukukan dua kali |
| COA tunggal grup | Satu daftar akun yang sama untuk semua PT dalam grup; setiap rekening bank punya akun bank sendiri |
| Jenis entri | Journal Entry, Bank Entry, Cash Entry, atau Contra Entry (mutasi antar akun kas/bank) pada Voucher form |
| Jurnal antar-PT berpasangan | Voucher di satu PT (akun 1130 atau 2140) yang otomatis menghasilkan voucher pasangan di PT lawan; keduanya saling bertaut dan dibalik bersama |
| Sub BU | Bukan lagi tingkat struktur (dihapus oleh D-ORG-16). Pengelompokan project yang dulu disebut Sub BU ditulis di awal nama project, mis. `Sub BU 2.1 - Project C1`; project berada langsung di bawah BU |
| Sub-project | Project yang berada di bawah project lain; saldonya ikut dijumlahkan ke project induk |
| Template jurnal | Pola baris jurnal tersimpan (akun, project, persentase) untuk mengisi draf voucher dengan cepat |
| Laporan manajemen | Laporan tingkat Project, BU, atau Organisasi yang menjumlahkan porsi beberapa PT. Transaksi antar-PT belum dieliminasi, jadi bukan laporan statutory |
| Porsi PT–Project | Transaksi satu PT yang ditandai satu project. Laporan tingkat atas adalah penjumlahan porsi-porsi ini |
| Rekening antar-project | Akun penyeimbang saat dana dipindah antar-project dalam satu PT. Positif di project pemberi, negatif di project penerima, nol di tingkat PT |
| Rekening bersama | Rekening bank satu PT yang dipakai beberapa project; saldonya dapat dipecah per project |
| Struktur organisasi (ORG_UNIT) | Hierarki manajemen Organisasi › Bisnis Unit › Project › sub-project (opsional). Dipakai untuk laporan berjenjang dan scope akses baca |
| Treasury Grup | Fungsi di tingkat Organisasi yang mengimpor rekening koran, mencocokkan, dan menandatangani rekonsiliasi semua rekening PT (role `GROUP_TREASURY`) |
| Modul operasional ERP | Modul lain di platform ERP baru yang sama (Sales, Procurement, Inventory, Payroll, dsb.) yang mengirim transaksi ke modul Accounting untuk dijurnal otomatis. **Bukan** sistem ERP lama |
| Sistem lama | Sistem akuntansi/ERP yang dipakai sebelum go-live. Hanya dipakai sebagai sumber saldo awal dan pembanding Trial Balance saat cut-over |
| Periode OPEN/CLOSED | Periode yang menerima/menolak posting |
| Posting | Membukukan voucher ke GL |
| Reversal | Voucher pembalik untuk membatalkan dampak voucher POSTED |
| Round-off | Selisih pembulatan kecil yang dibukukan otomatis ke akun round-off |
| Series penomoran | Aturan format dan urutan nomor voucher |
| Segregation of duties (SoD) | Pemisahan tugas, mis. pembuat tidak menyetujui voucher sendiri |
| Trial Balance | Daftar saldo semua akun; total debit = total kredit |
| Aset diterima belum ditagih (2155) | Akun penampung saat barang aset tetap diterima sebelum faktur: D 1210 / K 2155; ditutup saat Purchase Invoice |
| Barang diterima belum ditagih (2150) | Akun penampung saat barang stok atau non-stok diterima sebelum faktur pemasok: D 1150 atau beban / K 2150; ditutup saat Purchase Invoice |
| Belanja langsung | Pengeluaran non-PO: barang kecil (di atas CFG-PU02 dengan alasan), reimburse, petty cash, recurring/kontrak; dibayar kas kecil (1111), transfer (1112.nn), atau uang pribadi (2160), foto nota; barang diketahui Kepala Procurement, jenis biaya disetujui SPV lalu DBO; penggantian lewat Voucher Pengeluaran (SOP-30) |
| Delivery Note (DN) | Dokumen pengiriman barang ke pelanggan; mengurangi stok dan membukukan HPP (5120) |
| Gudang (Warehouse) | Tempat penyimpanan milik satu PT, mis. `C1A-UTAMA`; boleh dipakai beberapa project yang ditugaskan ke PT tersebut |
| HPP | Harga pokok penjualan; diakui saat barang dikirim (DN), bukan saat faktur |
| Item Default | Pengaturan per PT pada barang: gudang default, akun pendapatan, akun HPP/beban, project default |
| Kunci stok | Kombinasi item + gudang + project yang menjadi dasar saldo dan nilai rata-rata bergerak |
| Material Request (MR) | Permintaan barang oleh pemohon; selalu wajib disetujui PM (penyetuju ≠ pengaju), berapa pun nilainya (15 Des 2026) |
| Pencocokan tiga arah | Pemeriksaan qty dan harga Purchase Invoice terhadap Purchase Order dan Purchase Receipt sebelum utang diakui |
| Price List | Daftar harga jual atau beli tingkat grup; harga di bawah price list memerlukan persetujuan `price.override` |
| Purchase Receipt (PR) | Dokumen penerimaan barang dari pemasok, boleh bertahap, wajib foto bukti |
| Rata-rata bergerak | Metode valuasi default: nilai rata-rata per kunci stok dihitung ulang setiap barang masuk |
| Repost | Perhitungan ulang valuasi stok setelah transaksi bertanggal mundur; selisih dibukukan sebagai jurnal penyesuaian baru |
| Saldo awal sementara (3900) | Akun ekuitas penampung selisih saldo awal; wajib nol setelah cut-over |
| Stock Entry | Dokumen mutasi stok: penerimaan lain, pemakaian, transfer antar-gudang/project, dan transfer antar-PT |
| Stock Reconciliation | Dokumen opname fisik (selisih ke 5230) atau saldo awal stok saat cut-over (Opening) |
| Transfer stok antar-PT | Perpindahan barang ke PT lain senilai harga pokok, dicatat berpasangan 1130/2140 dan diposting otomatis di PT tujuan tanpa persetujuan PT tujuan (D-ORG-18) |

## 5. FAQ

**Apakah booking fee atau DP pelanggan langsung menjadi pendapatan?**
Tidak. Selama PPJB belum ditandatangani, dana itu titipan/uang muka (SOP-35). Pengakuan penjualan dilakukan Accounting setelah PPJB.

**Ada transfer masuk Rp 50 juta tapi pengirimnya tidak jelas. Dicatat ke mana?**
Jangan dicatat dulu. Biarkan UNMATCHED di rekonsiliasi dan minta Sales Admin mengidentifikasi (SOP-36).

**Kenapa voucher saya belum punya nomor?**
Nomor final diberikan saat posting. Sebelum itu voucher memakai referensi sementara (mis. `Draft/7K2Q`). Dengan cara ini nomor voucher selalu berurutan tanpa celah, dan draft yang dibatalkan tidak menghabiskan nomor.

**Kenapa saya tidak bisa menyetujui voucher yang saya buat?**
Kebijakan pemisahan tugas (SOD-01) melarang pembuat menyetujui voucher sendiri bila self-approval tidak diizinkan untuk Company Anda. Minta approver lain. DBO tidak melihat pesan ini untuk langkah persetujuan DBO pada pengajuannya sendiri, karena langkah itu disetujui otomatis.

**Bagaimana memperbaiki jurnal yang sudah POSTED?**
Voucher POSTED tidak dapat diedit atau dihapus. Gunakan **Reversal** dan, bila perlu, **Buat voucher koreksi** (SOP-08).

**Saya salah memasukkan voucher yang sudah saya submit. Bisakah ditarik kembali?**
Belum bisa pada versi awal. Minta approver menolak voucher dengan alasan, lalu revisi dari status REJECTED (FDD-04).

**Kenapa dimensi baru belum muncul di Voucher form?**
Setelah dimensi disimpan, sistem menyiapkan kolomnya di latar belakang. Dimensi tampil setelah status provisioning PROVISIONED dan dimensi diaktifkan untuk Company Anda (SOP-03). Bila status FAILED, hubungi Finance Administrator.

**Kenapa nilai dimensi yang saya cari tidak ada?**
Nilai mungkin nonaktif, belum berlaku pada tanggal posting, milik Company lain, atau dilarang Dimension Filter untuk akun tersebut.

**Kenapa angka laporan berbeda dengan daftar voucher saya?**
Laporan hanya menghitung voucher POSTED (dan reversal-nya). Voucher DRAFT, SUBMITTED, APPROVED, REJECTED, atau CANCELLED tidak masuk saldo.

**Kenapa saya tidak bisa posting padahal kemarin bisa?**
Periode kemungkinan sudah ditutup, atau akun/Cost Center/dimensi baru saja dinonaktifkan. Sistem memvalidasi ulang saat posting. Baca kode di panel validasi (SOP-16).

**Apakah klik Posting dua kali menyebabkan jurnal ganda?**
Tidak. Sistem hanya mencatat satu posting.

**Kenapa jurnal manual saya tidak di-round-off otomatis?**
Round-off otomatis hanya untuk origin yang diizinkan di Initial Setup (default INTEGRATION dan SYSTEM). Jurnal manual harus diseimbangkan sendiri.

**Bagaimana jurnal penutup akhir tahun?**
Sistem menyusun jurnalnya, lalu Controller memeriksa dan memposting lewat SOP-40 (DOC-25 K12, K78). Fiturnya menyusul setelah go-live, sebelum Desember 2027. Selama tahun lalu belum ditutup, Neraca tetap seimbang karena labanya tampil di baris "Laba tahun lalu yang belum ditutup".

**Saya Kepala BU. Kenapa angka PT C1b di laporan saya lebih kecil dari buku PT C1b?**
PT C1b juga ikut project di BU lain. Laporan Anda hanya menghitung porsi PT C1b di project dalam BU Anda. Buku PT secara utuh dilihat Finance PT atau tingkat Organisasi.

**Kenapa ada mutasi rekening koran yang tampil "di luar cakupan Anda"?**
Rekening itu dipakai bersama oleh project lain. Mutasi milik project di luar scope Anda disamarkan; rekonsiliasi penuh dilakukan Treasury Grup di tingkat Organisasi.

**Saldo project saya di rekening bersama berwarna kuning. Apa artinya?**
Saldo project Anda sudah mendekati negatif (ACC-WARN-001). Posting tetap diizinkan, tetapi koordinasikan pendanaan dengan Treasury Grup sebelum pembayaran besar (SOP-22).

**Saya Accountant grup. Bolehkah satu voucher memuat biaya dua PT sekaligus?**
Tidak. Satu voucher hanya untuk satu PT (ACC-VAL-039). Catat porsi PT lain ke akun Piutang antar-PT; sistem membuat voucher pasangan di PT lawan (SOP-26).

**Apakah transaksi antar-PT dieliminasi di laporan project?**
Belum pada fase pertama. Transaksi antar-PT tetap ditandai dengan PT lawan sejak awal, sehingga eliminasi dapat ditambahkan kemudian tanpa memperbaiki data lama.

**Apakah PT lawan harus menyetujui voucher pasangan antar-PT?**
Tidak. Voucher pasangan diposting otomatis dan tampil di buku PT lawan untuk ditinjau. Bila salah, batalkan dari PT pencatat; kedua voucher dibalik bersama (D-ORG-18).

**Kenapa jurnal dari Delivery Note atau Purchase Receipt tidak masuk Approval Inbox?**
Persetujuan sudah terjadi di dokumen operasional (mis. persetujuan harga, MR, PO, opname). Voucher dari DN, PR, SI, PI, Stock Entry, dan Stock Reconciliation diposting otomatis. Payment Entry tetap mengikuti aturan approval (BR-OPS-012).

**Kenapa belanja langsung Rp 600.000 saya diminta alasan, atau ditolak?**
Untuk barang/material, batas wajib PO adalah CFG-PU02 (acuan Rp 500.000). Bila barangnya sudah kamu bayar dengan kas kecil atau uang pribadi, isi alasannya lalu ajukan. Bila vendornya belum dibayar, ajukan Material Request dan Purchase Order dulu (SOP-29). Untuk jenis biaya (reimburse, petty cash, sewa/kontrak) tidak ada batas nominal; Rp 500.000 hanya estimasi (CFG-PU13).

## 6. Riwayat revisi dan persetujuan

| Versi | Tanggal | Perubahan | Penyusun |
|---|---|---|---|
| 0.1 | 28-11-2026 | Draft awal dari FSD v0.1; tangkapan layar menyusul setelah build | Functional Consultant |
| 0.2 | 01-12-2026 | Struktur organisasi berjenjang (D-ORG-01–09): SOP baru SOP-21–SOP-25; revisi SOP-10 (CL-07 otomatis, CL-08), SOP-12 (laporan berjenjang), SOP-16 (ACC-VAL-033–038, ACC-WARN-001/002), SOP-17 (rekonsiliasi oleh Treasury Grup), SOP-18 (scope ORG_UNIT); konsep, menu, panduan cepat, glosarium, dan FAQ diperbarui | Functional Consultant |
| 0.3 | 03-12-2026 | Penyelarasan mockup kedua (`Penyelarasan-Mockup_DOC-16.md` v1.0, D-ORG-12–15): istilah BDO diganti Sub BU; SOP baru SOP-26 (jurnal antar-PT dan tiga template yang sudah dikoreksi); SOP-12 (rollup sub-project, slicer COA), SOP-16 (ACC-VAL-039/040), SOP-25 (aturan induk fleksibel); menu SCR-36–39; konsep, panduan cepat Accountant grup, glosarium, dan FAQ diperbarui | Functional Consultant |
| 0.4 | 05-12-2026 | Tingkat Sub BU dihapus (D-ORG-16): struktur Organisasi › BU › Project › sub-project, kelompok project ditulis di nama project (`Sub BU x.y - Project ...`); role `SUB_BU_CONTROLLER` dihapus, pengawas beberapa project memakai `PROJECT_FINANCE` dengan beberapa scope; pembaca, §1.1, konsep, menu, node switcher, SOP-12, SOP-16 (ACC-VAL-040), SOP-18, SOP-23, SOP-25, panduan cepat, dan glosarium disesuaikan | Functional Consultant |
| 0.5 | 07-12-2026 | Modul operasional (DOC-18/19/20) dan penerapan usulan 7 Desember 2026: SOP baru SOP-27 (master data), SOP-28 (penjualan), SOP-29 (pembelian), SOP-30 (belanja langsung), SOP-31 (penerimaan dan mutasi stok), SOP-32 (opname dan penyesuaian stok); SOP-26 dan FAQ: voucher pasangan antar-PT otomatis tanpa approval PT lawan (D-ORG-18); SOP-09 akun 3900 dan larangan 1150 di saldo awal GL; catatan "Perlu konfirmasi" yang punya nilai usulan ditutup (SOP-03, SOP-06, SOP-17, SOP-18, SOP-19); pembaca, §1.1, konsep, menu SCR-40–SCR-57, panduan cepat, glosarium istilah operasional, dan FAQ diperbarui | Functional Consultant |
| 0.6 | 08-12-2026 | Navigasi menu §1.3 mengikuti struktur menu baru FSD §4.1 v0.7 (Beranda, Penjualan, Pembelian, Persediaan, Keuangan, Kas & Bank, Laporan, Integrasi, Pengaturan, Administrasi); layar baru SCR-58 Akun Default; Kotak Persetujuan terpadu; jalur menu SOP tipe voucher dan aturan approval diperbarui | Functional Consultant |
| 0.7 | 08-12-2026 | Nama resmi menu dan layar bahasa Inggris: tabel navigasi §1.3 dua bahasa (dari FSD §4.0/§4.1); 76 jalur menu di prosedur diganti nama resmi; SOP-33 Mengganti bahasa antarmuka | Functional Consultant |
| 0.8 | 08-12-2026 | Discovery Finance (DOC-23): SOP-34 siklus pembayaran harian, SOP-35 booking fee/DP sebelum PPJB, SOP-36 penerimaan belum teridentifikasi, SOP-37 kebijakan transaksi pribadi di lokasi unit, semuanya **draft** menunggu OQ-FIN-07/08/11; catatan di SOP-29; glosarium dan FAQ. | Functional Consultant |
| 0.8.1 | 10-12-2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. | Functional Consultant |
| 0.8.2 | 11-12-2026 | SOP-29 langkah 4 dan peran: persetujuan PO bertingkat; catatan pengajuan DBO otomatis disetujui di kontrol voucher, SOP persetujuan, dan pemecahan masalah (DOC-14 §3.31). | Functional Consultant |
| 0.8.3 | 11-12-2026 | SOP-28 langkah 7, SOP-29 langkah 10, kontrol dan OPS-VAL-025: bayar lebih dulu tanpa DP (DOC-14 §3.32). | Functional Consultant |
| 0.8.4 | 11-12-2026 | SOP-29 langkah 4: CFG-PU07 = Rp 50.000.000 (DOC-14 §3.33). | Functional Consultant |
| 0.9 | 12-12-2026 | SOP penjualan, pengadaan, belanja langsung, dan SOP-34: Payment Entry dibuat Finance. | Functional Consultant |
| 0.9.1 | 12-12-2026 | SOP-34, pengadaan, belanja langsung: verifikasi Accounting sebelum bayar. | Functional Consultant |
| 0.9.2 | 12-12-2026 | SOP-34: pembuatan dan verifikasi Payment Entry dipindah ke sebelum approval. | Functional Consultant |
| 0.9.3 | 13-12-2026 | Peran FINANCE_OFFICER di §1.1; pelaku Payment Entry di SOP-30 dan definisi. | Functional Consultant |
| 0.9.4 | 13-12-2026 | SOP-28: langkah refund retur penjualan. | Functional Consultant |
| 0.9.5 | 14-12-2026 | SOP-10: item checklist CL-09–CL-12. | Functional Consultant |
| 0.10 | 15-12-2026 | Hasil meeting Procurement (DOC-26): SOP-29 (Purchase Request disetujui PM, 3 penawaran, termin CBD/COD/TOP, PO dua tingkat, status kirim, Material On-Site, Voucher Pengeluaran); SOP-30 belanja langsung diketahui Kepala Procurement dan penggantian lewat Voucher Pengeluaran. SOP SPK belum disusun. | Functional Consultant |
| 0.10.1 | 16-12-2026 | SOP opname: kepala gudang memverifikasi hitung, Manager Accounting menyetujui dan memposting (DOC-25 §5 A10). | Functional Consultant |
| 0.10.2 | 16-12-2026 | SOP-30 belanja langsung: kategori non-PO mencakup reimburse, petty cash, recurring/kontrak; batas hanya untuk barang/material (DOC-25 §5 B6). | Functional Consultant |
| 0.10.3 | 16-12-2026 | SOP opname: role ACCOUNTING_MANAGER (DOC-25 TA-07b). | Functional Consultant |
| 0.10.4 | 16-12-2026 | Penyelarasan audit 16 Des 2026: SOP-30 rute penyetuju jenis biaya, SOP master format NPWP/NITKU. | Functional Consultant |
| 0.10.5 | 16-12-2026 | SOP-30: penyetuju jenis biaya SPV lalu DBO; voucher non-PO dibuat Finance (jawaban 16 Des 2026, DOC-25 K1–K4) | Functional Consultant |
| 0.10.6 | 17-12-2026 | SOP-03 (project bawaan), contoh SOP-05, SOP-12, SOP-14 (sumber luar), SOP-19, SOP-25, SOP-27 langkah B.2, SOP-30 sumber dana transfer, SOP-36 akun 2170, ringkasan peran dan glosarium (DOC-14 §3.68). | Functional Consultant |
| 0.10.7 | 17-12-2026 | SOP-29 (CBD, pencatat penerimaan), SOP-30 ringkasan penyetuju per jenis, OPS-VAL-025 (DOC-14 §3.69). | Functional Consultant |
| 0.11 | 17-12-2026 | CL-09–CL-12 peringatan; penutup tahun otomatis; SOP-22 (Finance), SOP-24 (persentase), SOP-29 (PR HO, perkiraan harga, pengecualian penawaran), SOP-34, SOP-35, SOP-36 (DOC-14 §3.70). | Functional Consultant |
| 0.12 | 17-12-2026 | SOP-35: pembatalan dan pengembalian dana properti (PP 12/2021); SOP-24 total 100% dan tanggal berlaku; SOP-28 dan OPS-VAL-025 (DOC-14 §3.71). | Functional Consultant |
| 0.12.1 | 17-12-2026 | SOP-28 dan SOP-35: uang muka lewat voucher jurnal saat go-live (DOC-14 §3.72). | Functional Consultant |
| 0.13 | 25-12-2026 | SOP-35 ditulis ulang untuk modul penjualan unit properti; cara voucher jurnal menjadi cadangan (DOC-25 K30; DOC-14 §3.82). | Functional Consultant |
| 0.13.1 | 25-12-2026 | SOP-35: baris "KPR ditolak bank" dihapus karena penjualan unit tidak memakai KPR (DOC-25 K19; DOC-14 §3.83). | Functional Consultant |
| 0.13.2 | 26-12-2026 | SOP-28: Supervisor Lokasi dan DBO. SOP-35: penyetuju diskon dan pembatalan (DOC-25 K31–K33; DOC-14 §3.84). | Functional Consultant |
| 0.13.3 | 26-12-2026 | SOP-28 dipakai setelah go-live (DOC-25 K35; DOC-14 §3.85). | Functional Consultant |
| 0.13.4 | 26-12-2026 | SOP-35: prasyarat persetujuan proyek dan harga terendah; pelaksananya Finance proyek (DOC-25 K36; DOC-14 §3.86). | Functional Consultant |
| 0.13.5 | 27-12-2026 | SOP-35: pilihan cara bayar dan pengecekan bukti bayar ke bank; SOP-21: frekuensi impor (DOC-25 K37, K38; DOC-14 §3.87). | Functional Consultant |
| 0.13.6 | 27-12-2026 | SOP-35: cara mengubah harga setelah proyek disetujui (DOC-25 K39; DOC-14 §3.88). | Functional Consultant |
| 0.13.7 | 28-12-2026 | SOP-29 langkah 6 (unit saat terima hanya rencana), SOP-31 langkah 3a, CL-13 (DOC-25 K44; DOC-14 §3.94). | Functional Consultant |
| 0.13.8 | 28-12-2026 | SOP-09 langkah 8: biaya awal unit yang sedang dibangun (DOC-25 K46; DOC-14 §3.96). | Functional Consultant |
| 0.13.9 | 28-12-2026 | SOP-29 langkah 1: kategori pekerjaan (DOC-25 K47; DOC-14 §3.97). | Functional Consultant |
| 0.13.10 | 28-12-2026 | SOP-34: potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). | Functional Consultant |
| 0.13.11 | 28-12-2026 | SOP-09: saldo awal rinci per pihak (DOC-25 K49; DOC-14 §3.99). | Functional Consultant |
| 0.13.12 | 28-12-2026 | SOP-06 langkah 5: penyetuju berhalangan (DOC-25 K50; DOC-14 §3.100). | Functional Consultant |
| 0.13.13 | 28-12-2026 | Prasyarat SOP hak akses: akun login aplikasi (DOC-25 K51; DOC-14 §3.101). | Functional Consultant |
| 0.13.14 | 28-12-2026 | SOP-35: menu layar penjualan unit (DOC-25 K53; DOC-14 §3.103). | Functional Consultant |
| 0.13.15 | 28-12-2026 | SOP-35: enam keadaan pembayaran (DOC-25 K54; DOC-14 §3.104). | Functional Consultant |
| 0.13.16 | 28-12-2026 | SOP-35: penyetuju harga di bawah HPP anggaran (DOC-25 K55; DOC-14 §3.105). | Functional Consultant |
| 0.13.17 | 29-12-2026 | SOP-35: cara mengisi HPP anggaran dan penyetuju harga di bawahnya (DOC-25 K56; DOC-14 §3.106). | Functional Consultant |
| 0.13.18 | 29-12-2026 | SOP-30: rujukan Voucher Pengeluaran dibetulkan ke FR-PU-021 (DOC-14 §3.107). | Functional Consultant |
| 0.13.19 | 29-12-2026 | SOP-09: impor tambahan dan pembatalan impor saldo awal (DOC-25 K57; DOC-14 §3.108). | Functional Consultant |
| 0.13.20 | 29-12-2026 | SOP-21: file tumpang tindih, baris mirip, celah tanggal, dan pembatalan impor (DOC-25 K58; DOC-14 §3.109). | Functional Consultant |
| 0.13.21 | 29-12-2026 | SOP-21: mencocokkan satu mutasi dengan beberapa jurnal; SOP-27: file master yang sama (DOC-25 K59, K60; DOC-14 §3.111). | Functional Consultant |
| 0.13.22 | 29-12-2026 | SOP-09: faktur lama yang dicicil (DOC-25 K63; DOC-14 §3.116). | Functional Consultant |
| 0.13.23 | 29-12-2026 | SOP-09: kelebihan bayar pelanggan, contoh akun bank dibetulkan (DOC-25 K64; DOC-14 §3.117). | Functional Consultant |
| 0.13.24 | 29-12-2026 | SOP-09: tanggal saldo awal 31 Maret 2027 dan pemuatan dua tahap (DOC-25 K65; DOC-14 §3.121). | Functional Consultant |
| 0.13.25 | 29-12-2026 | SOP-30 langkah 8: tagihan kontraktor selama SPK belum di sistem (DOC-25 K66; DOC-14 §3.122). | Functional Consultant |
| 0.13.26 | 29-12-2026 | SOP-34 langkah 4 dan SOP-35 pembatalan: persetujuan Finance Controller mulai Rp 50 juta (DOC-25 K67; DOC-14 §3.123). | Functional Consultant |
| 0.13.27 | 29-12-2026 | SOP-10: pantau omzet per PT setiap bulan; SOP-23: status PKP (DOC-25 K68; DOC-14 §3.124). | Functional Consultant |
| 0.13.28 | 29-12-2026 | SOP-35: PPN saat uang pembeli diterima dan saat batal (DOC-25 K71; DOC-14 §3.127). | Functional Consultant |
| 0.13.29 | 29-12-2026 | SOP-38 baru: mengisi RAB dan nilai SPK; SOP-30 langkah 8 (DOC-25 K72; DOC-14 §3.128). | Functional Consultant |
| 0.13.30 | 29-12-2026 | SOP-39 baru: mengubah alur persetujuan; SOP-04 tinggal tipe voucher dan series (DOC-25 K73; DOC-14 §3.129). | Functional Consultant |
| 0.13.31 | 30-12-2026 | SOP-27 langkah C: mengubah pengaturan operasional (DOC-25 K74; DOC-14 §3.130). | Functional Consultant |
| 0.13.32 | 30-12-2026 | SOP-27 langkah D: mengubah tarif pajak; SOP-29 langkah 8–9 dan SOP-30: PPN pembelian; isi HPP anggaran (DOC-25 K75; DOC-14 §3.131). | Functional Consultant |
| 0.13.33 | 30-12-2026 | SOP-27 langkah C: DBO mengubah pengaturan properti; pintasan pengaturan di daftar menu (DOC-25 K76; DOC-14 §3.132). | Functional Consultant |
| 0.13.34 | 30-12-2026 | §1.1, SOP-18, SOP-28, SOP-32, SOP-38: role DBO `BU_APPROVER`; opname di atas batas disetujui Controller (DOC-25 K77; DOC-14 §3.133). | Functional Consultant |
| 0.13.35 | 30-12-2026 | SOP-40 baru: tutup tahun buku; SOP-10 dan tanya jawab jurnal penutup; ACC-VAL-049 (DOC-25 K78; DOC-14 §3.134). | Functional Consultant |
| 0.13.36 | 30-12-2026 | SOP-12: membaca laporan Arus Kas; ACC-WARN-004 dan ACC-WARN-005 (DOC-25 K79; DOC-14 §3.135). | Functional Consultant |
| 0.13.37 | 30-12-2026 | SOP-35: menerima uang tunai, masa keep dan booking, dan batas pengembalian dari pengaturan (DOC-25 K80; DOC-14 §3.136). | Functional Consultant |
| 0.13.38 | 30-12-2026 | SOP-09: pekerjaan kontraktor yang belum ditagih; SOP-30 langkah 8: tagihan pertama setelah go-live (DOC-25 K81; DOC-14 §3.137). | Functional Consultant |
| 0.13.39 | 31-12-2026 | SOP-35: harga di bawah HPP anggaran ditolak sistem (DOC-25 K82; DOC-14 §3.138). | Functional Consultant |
| 0.13.40 | 31-12-2026 | SOP-35: unit tanpa HPP anggaran belum dapat dijual (DOC-25 K83; DOC-14 §3.139). | Functional Consultant |
| 0.13.41 | 31-12-2026 | SOP-18: login dua langkah dan reset perangkat; SOP-29: nomor faktur mirip; SOP-30: baris potongan tagihan kontraktor; SOP-35: umur tagihan unit tiap minggu (DOC-25 K84; DOC-14 §3.140). | Functional Consultant |
| 0.13.42 | 31-12-2026 | SOP-30: langkah alasan untuk barang di atas batas PO, dan laporan bulanan; FAQ (DOC-25 K85; DOC-14 §3.142). | Functional Consultant |
| 0.13.43 | 31-12-2026 | SOP-35: ganti nama pembeli dan pindah unit; SOP-27: P-12 tidak lagi diubah DBO (DOC-25 K86; DOC-14 §3.143). | Functional Consultant |
| 0.13.44 | 31-12-2026 | SOP-18: menunjuk pengganti DBO; SOP-06 langkah 5 (DOC-25 K87; DOC-14 §3.144). | Functional Consultant |
| 0.13.45 | 31-12-2026 | SOP-35: pembeli menunggak sampai batal (DOC-25 K88; DOC-14 §3.145). | Functional Consultant |
| 0.13.46 | 31-12-2026 | SOP-35: titik impas, format hitungan harga, dan waktu meninjau ulang (DOC-25 K89; DOC-14 §3.146). | Functional Consultant |
| 0.13.47 | 31-12-2026 | SOP-04, 09, 29, 30, 35, 38: nomor PO, batas 7 April, pemeriksaan SPK, perpanjangan, PPN rumah 2027, dan keluhan pembeli (DOC-25 K90; DOC-14 §3.147). | Functional Consultant |
| 0.13.48 | 31-12-2026 | SOP-10 (dua angka omzet), SOP-34 (pembulatan PPh), SOP-35 (batas 80%, daftar periksa, batal unit selain rumah) (DOC-25 K91; DOC-14 §3.148). | Functional Consultant |
| 0.13.49 | 31-12-2026 | SOP-21 (tombol "Anggap sama semua", bersyarat) dan SOP-38 (SPK dengan harga bersih) (DOC-25 K92; DOC-14 §3.149). | Functional Consultant |
| 0.13.50 | 31-12-2026 | SOP-01 bagian B langkah 4 dan SOP-27 Langkah C butir 7: parameter grup dan kebijakan PT disetujui orang kedua (DOC-25 K93; DOC-14 §3.150). | Functional Consultant |
| 0.13.51 | 31-12-2026 | SOP-35: denda telat mengembalikan uang pembeli, dan faktur pajak per pembayaran untuk PPN ditanggung pemerintah (DOC-25 K95; DOC-14 §3.152). | Functional Consultant |
| 0.13.52 | 31-12-2026 | SOP-41 baru: Voucher Pengeluaran dan jenis biaya; SOP-29 langkah 10, SOP-30, SOP-34, dan SOP-27 merujuk ke sana; §1.1, §1.3, §3 (DOC-25 K96; DOC-14 §3.153). | Functional Consultant |
| 0.13.53 | 31-12-2026 | SOP-09: langkah 8 (unit dan pembeli berjalan), langkah 12, dan dua pesan baru; SOP-35: pembeli lama yang masih booking (DOC-25 K97; DOC-14 §3.154). | Functional Consultant |
| 0.13.54 | 31-12-2026 | Login dua langkah tidak lagi menunggu jawaban; koreksi dokumen yang sudah diajukan (DOC-25 K98; DOC-14 §3.155). | Functional Consultant |
| 0.13.55 | 31-12-2026 | SOP-32: eskalasi CFG-ST08 cukup Finance Controller; SOP-35: potongan pembatalan ke 4190; pengganti DBO, tagihan kontraktor, HPP, titik impas, tunggakan, bayar tunai, dan tutup tahun: status mengikuti K98 (DOC-14 §3.157). | Functional Consultant |

| Peran | Nama | Status | Tanggal |
|---|---|---|---|
| Finance Process Owner | Belum ditetapkan | Pending | — |
| Finance Controller | Belum ditetapkan | Pending | — |
| Product Owner | Belum ditetapkan | Pending | — |
| Training/Change Management Lead | Belum ditetapkan | Pending | — |
| Treasury Grup | Belum ditetapkan | Pending | — |
