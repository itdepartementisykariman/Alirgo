# Penyelarasan Mockup ISYKARIMAN GROUP dengan Rancangan

## Modul Accounting untuk Organisasi Multi-Hierarki

| Atribut | Nilai |
|---|---|
| Status | Disetujui untuk diterapkan (arahan stakeholder 3 Desember 2026: "sesuaikan dengan rancangan dokumen kita") |
| Versi | 1.4.4 |
| Tanggal | 17 Desember 2026 |
| Acuan | `reference/isykariman_group_frappe_erp_accounting_single_coa_suite.html` (mockup kedua dari stakeholder, disimpan tanpa perubahan). Struktur organisasi: **`reference/isykariman_org_structure_v3.png`** (bagan terkini, 5 Desember 2026: revisi stakeholder D-ORG-16 dan PT–Project many-to-many), diturunkan dari `reference/isykariman_org_structure_v2.png` (bagan asli stakeholder, 3 Desember 2026, disimpan tanpa perubahan) |
| Hasil penerapan | `Mockup-Organisasi-dan-Accounting.html` v0.8 dan dokumen baseline (lihat `Daftar-Versi-Dokumen_DOC-14.md` §3.6–§3.10) |
| Dokumen terkait | `Struktur-Organisasi_DOC-13.md` (D-ORG-17, D-ORG-18), `Katalog-Master-Data_DOC-19.md` (DOC-19) (D-OPS-01–10), `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18) |

> **Prinsip penyelarasan:** rancangan yang sudah disepakati tetap berlaku (monolith custom dengan perilaku core accounting mengikuti ERPNext/Odoo, D-ORG-10). Informasi baru dari mockup diadopsi. Bagian mockup yang bertentangan dengan keputusan atau prinsip akuntansi dikoreksi, dan alasannya dicatat di sini.

---

## 1. Ringkasan

| Kelompok | Isi |
|---|---|
| **Diadopsi** | Nama organisasi ISYKARIMAN GROUP (IKG). Struktur terbaru (D-ORG-16): **Organisasi → BU → Project → sub-project**, tanpa tingkat Sub BU; pengelompokan setara Sub BU ditulis di nama project. COA tunggal grup dengan kode akun dari mockup. Penjelajah COA (tree/tabel + slicer dimensi). Alur AR/AP gaya ERP. Form jurnal manual dengan template cepat. Pilihan role (Head BU, Manager Project); role CFO di mockup tidak dipakai karena jabatannya tidak ada (17 Des 2026). |
| **Dikoreksi** | Satu Company "IKG" dengan PT sebagai dimensi → **PT tetap Company**, COA tunggal dipakai bersama semua PT. Jurnal yang mencampur beberapa PT dalam satu voucher → **jurnal antar-PT berpasangan otomatis** (pola *Inter Company Journal Entry* ERPNext). Rincian lain di §3. |
| **Ditetapkan 7 Desember 2026** | D-ORG-17: PT tetap Company dan juga tampil sebagai dimensi laporan/filter yang terisi otomatis. D-ORG-18: voucher pasangan antar-PT diposting otomatis tanpa approval PT lawan. D-OPS-01–10 untuk modul operasional (DOC-19). COA tunggal ditambah 11 akun operasional (§4.2). |
| **Pertanyaan (§5)** | Semua OQ-IKG tertutup: 01 dan 04 oleh bagan (REF-03), 09 oleh konfirmasi PT–Project many-to-many, 07 oleh D-ORG-16, serta 02, 03, 05, 06, 08, 10, dan 11 oleh penerapan usulan 7 Desember 2026. Nilai akhirnya sama dengan usulan yang sudah dipakai mockup v0.8, sehingga mockup tidak perlu diubah. |

---

## 2. Keputusan

| ID | Keputusan | Dampak |
|---|---|---|
| D-ORG-12 | **Struktur organisasi revisi.** Tingkat 3 bernama **Sub Bisnis Unit (Sub BU)**, menggantikan istilah BDO. Kedalaman hierarki fleksibel: BU boleh langsung membawahi Project (BU 1, BU 5), dan Project boleh membawahi **sub-project**. PT dapat ditugaskan ke project atau sub-project mana pun. | ORG_UNIT: `unit_type` = ORG, BU, SUB_BU, PROJECT, dengan aturan induk §4. Istilah "BDO" di seluruh dokumen diganti "Sub BU". A-ORG-04 direvisi. **Tingkat Sub BU dihapus oleh D-ORG-16.** |
| D-ORG-13 | **COA tunggal grup (IKG)** adalah wujud COA grup seragam (D-ORG-09). Satu master COA dengan kode akun §4.2 dipakai oleh semua PT. Setiap rekening bank memiliki **akun GL sendiri** di bawah 1112 (pola ERPNext: satu Bank Account ↔ satu akun GL). | Template PT (FR-049) menyalin COA tunggal. Laporan lintas PT memakai kode akun yang sama, tanpa pemetaan. |
| D-ORG-14 | **Alur AR/AP mengikuti pola ERPNext/Odoo**: Sales Order → Sales Invoice → Payment Entry → rekonsiliasi bank, dan Purchase Order → Purchase Receipt → Purchase Invoice → Payment Entry. PT (Company) dan project diwariskan dari header dokumen ke setiap baris GL. Sales/Purchase adalah modul inti di core yang sama (D-ORG-10). | Kontrak FD-17 dipakai. Kepemilikan Sales Invoice, Purchase Invoice, dan Payment Entry: **Ditetapkan (7 Des 2026, penerapan usulan)** milik Accounting, mengikuti ERPNext (D-OPS-07; OQ-IKG-06 ditutup). |
| D-ORG-16 | **Tingkat Sub BU dihapus** (keputusan stakeholder 5 Desember 2026). Struktur menjadi Organisasi → BU → Project (→ sub-project). Pengelompokan setara Sub BU ditulis di nama project dengan format `<Sub BU> - <Project>`, mis. "Sub BU 2.1 - Project C1". Menggantikan bagian Sub BU di D-ORG-12; hierarki fleksibel dan sub-project tetap berlaku. | `unit_type` = ORG, BU, PROJECT. DR-026: ORG→BU, BU→PROJECT, PROJECT→PROJECT. Role `SUB_BU_CONTROLLER` dihapus; pengawas beberapa project memakai beberapa baris scope project. OQ-IKG-07 tertutup. |
| D-ORG-15 | **Koreksi atas mockup kedua:** PT tetap Company (D-ORG-01). Satu voucher hanya untuk satu PT. Transaksi yang melibatkan PT lain dicatat sebagai **pasangan jurnal antar-PT** yang dibuat otomatis: Piutang antar-PT di PT pencatat dan Utang antar-PT di PT lawan, saling bertaut. | FR-056, FD-30, ACC-VAL-039. |
| D-ORG-17 | **Ditetapkan (7 Des 2026, penerapan usulan).** **PT tetap Company, sekaligus dimensi laporan/filter** (Pendekatan A). PT = Company dengan buku sendiri (D-ORG-01). Di laporan dan penjelajah COA, PT tampil sebagai dimensi/filter yang **terisi otomatis dari header voucher**, tidak diisi pengguna. COA tunggal dapat difilter per PT, per project, per BU, dan kombinasinya. | FD-31/FR-057: slicer Project × PT, filter PT = filter Company. Menegaskan koreksi K-02: kebutuhan mockup memotong laporan per PT terpenuhi tanpa menjadikan PT dimensi isian. |
| D-ORG-18 | **Ditetapkan (7 Des 2026, penerapan usulan).** **Voucher pasangan antar-PT diposting otomatis** tanpa approval terpisah di PT lawan; tetap terlihat di buku PT lawan dan dibatalkan berpasangan. | Menutup pertanyaan approval PT lawan (FD-30 R-30.2) dan OQ-OPS-18 (transfer barang antar-PT, D-OPS-09). Alur §4.3 tidak memiliki tahap persetujuan di PT lawan. |

**Keputusan modul operasional terkait** (D-OPS-01–D-OPS-10, `Katalog-Master-Data_DOC-19.md` §1), status **Ditetapkan (7 Des 2026, penerapan usulan)**: master data tingkat grup (D-OPS-01), pengaturan akun per PT (D-OPS-02), gudang milik satu PT (D-OPS-03), valuasi rata-rata bergerak dengan kunci barang + gudang + project (D-OPS-04, BR-OPS-004), persediaan perpetual (D-OPS-05), akun penampung 2150 (D-OPS-06), SI/PI/PE milik Accounting (D-OPS-07), satu dokumen satu PT (D-OPS-08), transfer barang antar-PT berpasangan senilai harga pokok (D-OPS-09), master hanya dinonaktifkan (D-OPS-10). Akun COA yang dipakai keputusan ini ada di §4.2.

---

## 3. Koreksi atas mockup kedua

| ID | Temuan di mockup | Mengapa dikoreksi | Koreksi di mockup v0.5 |
|---|---|---|---|
| K-01 | Bermerek Frappe ERPNext v15 | Platform sudah diputuskan monolith custom (D-ORG-10) | Merek dihapus. Perilaku tetap mengikuti ERPNext/Odoo |
| K-02 | Satu Company "ISYKARIMAN GROUP (IKG)", PT sebagai dimensi | PT badan hukum dengan rekening dan pajak sendiri (D-ORG-01). Dengan PT sebagai dimensi, buku per PT tidak dijamin seimbang dan tidak bisa menjadi laporan statutory | PT = Company. COA tunggal dipakai bersama. Filter "PT" = filter Company |
| K-03 | Template "Mutasi Kas Antar-PT": Dr Bank PT B1a / Cr Bank PT A1 dalam satu voucher | Seimbang total, tetapi PT B1a menerima kas tanpa mencatat kewajiban, dan PT A1 kehilangan kas tanpa mencatat piutang | Voucher di PT A1: Dr Piutang antar-PT (PT B1a) / Cr Bank PT A1. Pasangan otomatis di PT B1a: Dr Bank PT B1a / Cr Utang antar-PT (PT A1) |
| K-04 | Template "Alokasi Shared Project E2": beban PT C3a dan PT C3b, dibayar dari Bank PT C3a, dalam satu voucher | Beban PT C3b tercatat tanpa sumber dana di buku PT C3b | Voucher di PT C3a: Dr Beban 60% + Dr Piutang antar-PT 40% (PT C3b) / Cr Bank. Pasangan di PT C3b: Dr Beban 40% / Cr Utang antar-PT (PT C3a) |
| K-05 | Satu akun GL bank dipakai beberapa PT ("1112.02 Bank Mandiri (PT B1a & PT B1b)") | Rekening bank milik satu PT. Akun GL bank harus satu per rekening | Akun 1112.xx dibuat per rekening, di dalam buku PT pemiliknya |
| K-06 | Tombol "Jalankan Auto-Flow" hanya memposting pendapatan dan bank. Piutang dan PPN yang tampil di pratinjau tidak ikut terposting | Pratinjau dan hasil posting harus identik. Piutang harus terbentuk lalu dilunasi | Sales Invoice: Dr Piutang / Cr Pendapatan + Cr PPN Keluaran. Payment Entry: Dr Bank / Cr Piutang. Pola sama untuk AP |
| K-07 | Langkah 4 AR otomatis berstatus "Reconciled" | Rekonsiliasi hanya oleh Treasury Grup dengan pencocokan berbasis aturan (D-ORG-03, FR-055) | Payment Entry tercatat "dalam perjalanan". Mutasi rekening koran tercocokkan setelah Treasury menjalankan pencocokan |
| K-08 | PPN 11% ditulis tetap | Tarif dan dasar pengenaan PPN berubah oleh regulasi. Perhitungan pajak di luar cakupan baseline | Tarif PPN adalah parameter CFG-P07 (default 11%, **Ditetapkan (7 Des 2026, penerapan usulan)**, OQ-IKG-05; nilai efektif dapat diubah tim pajak tanpa perubahan sistem) |
| K-09 | "3100 Modal Disetor & Saldo Laba Ditahan" digabung, dan nilainya dihitung = Aset − Kewajiban | Rumus penyeimbang menutupi kesalahan (sama dengan G-06) | 3100 Modal disetor, 3200 Laba ditahan, laba tahun berjalan dihitung dari Laba Rugi. Indikator seimbang dari data |
| K-10 | Data GL berupa baris tunggal tanpa pasangan | Neraca tidak dapat diuji keseimbangannya | Semua data dari jurnal berpasangan |
| K-11 | "Cost Center" dipakai sebagai pohon BU › Sub BU › Project | Rancangan memakai struktur organisasi (ORG_UNIT) sebagai dimensi **Project**. Cost Center tetap untuk departemen internal (FDD-12) | Label diganti "Project (struktur organisasi)". Perilakunya setara dengan pohon Cost Center ERPNext |
| K-12 | Role "Manager Project A1 / PT A1" menggabungkan dua scope | Scope Project dan scope PT berbeda (FR-044) | Dipisah: Manager Project A1 (scope project) |
| K-13 | Role "Upward-Only Visibility" | Istilah membingungkan. Aturannya: tingkat atas melihat ke bawah | Istilah "isolasi ke bawah" dipertahankan |
| K-14 | Tailwind dari CDN dan font eksternal | Mockup harus berjalan offline dan tidak menjadi acuan teknologi produksi | Tetap CSS lokal tanpa dependensi eksternal |

Semua koreksi dari analisis dashboard sebelumnya (G-01–G-18) tetap berlaku di mockup v0.5.

---

## 4. Model yang diterapkan

### 4.1 Struktur organisasi (D-ORG-12, D-ORG-16)

| Induk | Anak yang diizinkan |
|---|---|
| ORG | BU |
| BU | PROJECT |
| PROJECT | PROJECT (sub-project) |

- **Tidak ada tingkat Sub BU** (D-ORG-16). Pengelompokan yang dulu berupa Sub BU ditulis di nama project dengan format `<Sub BU> - <Project>`. Nama hanya label: tidak membentuk tingkat laporan, filter, atau hak akses.
- PT ditugaskan ke node PROJECT di tingkat mana pun (FR-041).
- Laporan sebuah project = transaksi project itu sendiri + seluruh sub-project di bawahnya.
- Pengawas beberapa project (dulu "Controller Sub BU") = role `PROJECT_FINANCE` dengan beberapa baris scope project, atau `BU_HEAD` untuk satu BU penuh.

Struktur yang dipakai di mockup v0.8 mengikuti **bagan struktur ISYKARIMAN GROUP** (REF-03) yang disederhanakan oleh D-ORG-16. Gambarnya: `reference/isykariman_org_structure_v3.png` (REF-04). PT yang dicetak **tebal** dipakai lebih dari satu project:

| BU | Project | Sub-project | PT yang ditugaskan |
|---|---|---|---|
| BU 1 | Project A1 (GYM) | — | PT A1, **PT B1a**, **PT B1b** |
| BU 2 | Sub BU 2.1 - Project B1 | — | **PT B1a**, **PT B1b** |
| BU 2 | Sub BU 2.1 - Project C1 | — | PT B2a, **PT C1a**, **PT C1b** |
| BU 2 | Sub BU 2.1 - Project C2 | — | **PT C1a**, **PT C1b**, PT C1c |
| BU 3 | Sub BU 3.1 - Project E1 | — | PT C2a, PT C2b, **PT C3a** |
| BU 3 | Sub BU 3.2 - Project E2 | — | **PT C3a**, PT C3b, PT C3c, PT C3d |
| BU 4 | Sub BU 4.1 - Project G1 | Project D1, Project H2 (G1) | PT E1a, PT E1b |
| BU 4 | Sub BU 4.2 - Project H1 | — | — |
| BU 5 | Project E1 | Project H2 (E1), Project J1 | PT H2a, PT H2c |
| BU 6 | Sub BU 6.1/6.2 - Project K1 | Project K1.1, Project L1, Project K2 | — |
| BU 7 | Project M1 | Project M1.1, Project N1, Project M2.1 | — |
| BU 7 | Project M2 | — | — |

| Perubahan v0.7 → v0.8 (D-ORG-16) | Isi |
|---|---|
| Node Sub BU dihapus | Sub BU 2.1, 3.1, 3.2, 4.1, 4.2, 6.1 menjadi prefiks nama project. Sub BU 4.3, 6.2, 7.1 (dulu kosong) hilang |
| Project K1 | Langsung di BU 6, bernama "Sub BU 6.1/6.2 - Project K1". Masalah dua induk (OQ-IKG-07) selesai |
| Project E1 | Dua nama kini berbeda: "Sub BU 3.1 - Project E1" (BU 3) dan "Project E1" (BU 5) |
| Penugasan PT dan transaksi | Tidak berubah. Angka laporan per BU, per project, dan per PT sama dengan v0.7 |
| Pengguna contoh | "Controller Sub BU 2.1" → Head of BU 2. "Controller Sub BU 3.2" → Manager Sub BU 3.2 - Project E2 (scope project) |

**Perubahan dari v0.5 (struktur mockup kedua), dicatat untuk riwayat:**

| Node | v0.5 | v0.6 (bagan REF-03) |
|---|---|---|
| Project B1 | Langsung di BU 1 | Di Sub BU 2.1 (BU 2) |
| Project E1 kedua | Di Sub BU 4.3 | Langsung di BU 5. Sub BU 4.3 kosong |
| Project J1 | Langsung di BU 5 | Sub-project di bawah Project E1 (BU 5) |
| Project H2 (pertama) | Sub-project Project H1 | Sub-project Project G1. Project H1 tanpa anak |
| Project L1 | Project di Sub BU 6.2 | Sub-project Project K1. Sub BU 6.2 kosong |
| Project M1, M2 | Di Sub BU 7.1 | Langsung di BU 7. Sub BU 7.1 kosong |
| Project N1 | Sub-project Project M2 | Sub-project Project M1 |

**Cara membaca bagan.** Garis dari tingkat 1–4 (Organisasi → BU → Sub BU → Project) diikuti apa adanya. Di tingkat 5, garis yang menyentuh PT dari project lain **disengaja**: stakeholder mengonfirmasi (3 Desember 2026) bahwa satu project dapat dikelola beberapa PT, dan PT yang sama dapat dipakai di project lain (A-ORG-05, many-to-many). Garis samping sebuah project dibaca menyusuri satu kolom PT. Hanya cara baca ini yang membuat setiap kotak PT punya project; bila hanya kotak yang dikait ujung garis yang dihitung, PT C3b dan C3c tidak punya project. Penugasan per pasangan tetap **Perlu konfirmasi** lewat daftar penugasan PT–Project (CFG-Q02) di workshop.

| Perubahan penugasan PT (v0.6 → v0.7) | Isi |
|---|---|
| Ditambah | PT B1a dan PT B1b ke Project A1 (lintas BU: A1 di BU 1, B1 di BU 2). PT C1a dan PT C1b ke Project C2. PT C3a ke Project E1 (Sub BU 3.1) |
| Dihapus | PT C1c dari Project C1 (di bagan, garis C1c hanya ke Project C2) |

Nama yang masih ganda (Project H2 di bawah G1 dan E1, sub-project K1 di bawah K1, M1 dan M2 di bawah M1) diberi akhiran pembeda; akhiran ini dipertahankan (OQ-IKG-03 ditutup 7 Desember 2026). Project tanpa PT tampil di pohon dengan tanda "belum ada PT".

### 4.2 COA tunggal grup (D-ORG-13)

> Slot tambahan yang disetujui 16 Des 2026 (DOC-25 TA-02, kode usulan): 1121, 1161, 1170, 2121, 2122, 2165, 2170, 5250, 5260. Rincian di DOC-10 §2.D.1 dan DOC-25 §5.2; belum disalin ke tabel di bawah.

> **Status 16 Des 2026:** struktur COA tunggal ditetapkan, tetapi seluruh kode dan nama akun di tabel ini adalah **Usulan/contoh mockup** sampai workshop COA. Slot akun tambahan usulan ada di DOC-10 §2.D.1 dan DOC-25 §5.

| Kode | Akun | Tipe | Catatan |
|---|---|---|---|
| 1000 | ASET | Grup | |
| 1110 | Kas & Bank | Grup | |
| 1111 | Kas kecil | Cash (di bawah 1110) | **Usulan** (menunggu workshop COA). Dipakai oleh: Belanja Langsung dengan sumber dana kas kecil (FR-PU-012), Payment Entry tunai. Sub-akun per PT/unit bila perlu (OQ-OPS-17) |
| 1112.nn | Bank [nama bank, no. rekening] | Bank | Satu akun per rekening, di buku PT pemilik |
| 1120 | Piutang usaha | Receivable | |
| 1130 | Piutang antar-PT | Receivable, antar-PT | Wajib PT lawan (BR-023) |
| 1140 | PPN masukan | Tax | |
| 1150 | Persediaan barang | Stock | **Usulan** (menunggu workshop COA). Dipakai oleh: Purchase Receipt, Delivery Note (HPP), Stock Entry, Stock Reconciliation, saldo awal stok; akun persediaan default gudang/PT (D-OPS-05) |
| 1160 | Uang muka pembelian | Asset | **Usulan** (menunggu workshop COA). Dipakai oleh: Payment Entry uang muka pemasok terhadap PO, dialokasikan saat Purchase Invoice (FR-PU-007) |
| 1190 | Rekening antar-project | Sistem | Nol di tingkat PT (BR-017) |
| 1210 | Aset tetap | Fixed Asset | |
| 2000 | KEWAJIBAN | Grup | |
| 2110 | Utang usaha | Payable | |
| 2120 | Pendapatan diterima di muka | Liability | |
| 2130 | Utang pajak (PPN keluaran) | Tax | PPh dipisah bila modul pajak aktif |
| 2140 | Utang antar-PT | Payable, antar-PT | Wajib PT lawan (BR-023) |
| 2150 | Barang diterima belum ditagih | Stock Received But Not Billed | **Usulan** (menunggu workshop COA). Dipakai oleh: Purchase Receipt barang STOCK dan NON_STOCK (kredit), Purchase Invoice (debit) (D-OPS-06) |
| 2155 | Aset diterima belum ditagih | Asset Received But Not Billed | **Usulan** (menunggu workshop COA). Dipakai oleh: Purchase Receipt barang FIXED_ASSET ≥ CFG-ST04 (D 1210 / K 2155, bukan 2150), Purchase Invoice aset |
| 2160 | Utang penggantian karyawan | Payable | **Usulan** (menunggu workshop COA). Dipakai oleh: Belanja Langsung dengan uang pribadi karyawan, dilunasi lewat Payment Entry penggantian |
| 3000 | EKUITAS | Grup | |
| 3100 | Modal disetor | Equity | Sub-akun per project bila diperlukan (D-ORG-09) |
| 3200 | Laba ditahan | Equity | |
| 3900 | Saldo awal sementara | Equity | **Usulan** (menunggu workshop COA). Dipakai oleh: impor saldo awal GL (FD-13) dan Stock Reconciliation Opening (D 1150 / K 3900). Wajib nol setelah cut-over |
| 4000 | PENDAPATAN | Grup | |
| 4110 | Pendapatan jasa & operasional | Income | |
| 4120 | Pendapatan kontrak & termin proyek | Income | |
| 4130 | Pendapatan penjualan barang | Income | **Usulan** (menunggu workshop COA). Dipakai oleh: Sales Invoice barang (default pendapatan Item/Item Group) |
| 5000 | BEBAN | Grup | |
| 5110 | Beban pokok proyek & subkontraktor | COGS | |
| 5120 | Harga pokok penjualan barang | COGS | **Usulan** (menunggu workshop COA). Dipakai oleh: Delivery Note dan Sales Invoice dengan update stok (HPP), retur penjualan, sisa selisih harga faktur (FR-IN-007), repost |
| 5210 | Beban operasional, utilitas & maintenance | Expense | |
| 5220 | Beban administrasi bank | Expense | |
| 5230 | Selisih dan penyesuaian persediaan | Stock Adjustment | **Usulan** (menunggu workshop COA). Dipakai oleh: Stock Reconciliation (selisih opname), Stock Entry penerimaan lain tanpa akun khusus (OQ-OPS-21) |
| 5240 | Selisih pembulatan | Expense (round-off) | **Usulan** (menunggu workshop COA). Akun round-off Company. Dipakai oleh: selisih pembulatan pajak dan total dokumen (QD-003) |

Akun 1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, dan 5240 ditambahkan 7 Desember 2026 untuk modul operasional (DOC-18, DOC-19); nilainya default yang dapat diubah di workshop COA. Laporan COA dapat difilter per PT, project, BU, dan kombinasinya; nilai PT diambil otomatis dari Company voucher (D-ORG-17).

Kode ini menjadi usulan isi CFG-D (Configuration Workbook) dan template PT grup (CFG-Q07). Daftar lengkap tetap disepakati di workshop COA.

### 4.3 Jurnal antar-PT berpasangan (D-ORG-15)

| Langkah | Perilaku |
|---|---|
| 1 | Voucher dibuat untuk satu PT. Baris ke akun antar-PT (1130 atau 2140) wajib mengisi PT lawan. |
| 2 | Untuk setiap baris antar-PT, pengguna memilih akun dan project di sisi PT lawan (mis. Bank PT B1a, atau Beban 5110). |
| 3 | Saat diposting, sistem membuat voucher pasangan di PT lawan: 1130 di PT asal berpasangan dengan 2140 di PT lawan, dan sebaliknya. |
| 4 | Kedua voucher saling bertaut (`inter_company_ref`). Voucher pasangan diposting otomatis tanpa approval di PT lawan (D-ORG-18). Membatalkan satu berarti membalik keduanya. |
| 5 | Satu voucher yang memuat akun atau rekening milik PT lain ditolak (ACC-VAL-039). |

---

## 5. Pertanyaan yang perlu dijawab

Semua pertanyaan di tabel ini sudah tertutup per 7 Desember 2026.

| ID | Pertanyaan | Usulan awal (dipakai di mockup v0.8) / status akhir |
|---|---|---|
| OQ-IKG-01 | Project E1 muncul dua kali. | **Terjawab oleh bagan (REF-03):** dua project berbeda. Sejak D-ORG-16 namanya juga berbeda: "Sub BU 3.1 - Project E1" (BU 3) dan "Project E1" (BU 5). Catatan: yang boleh dipakai banyak project adalah **PT**. Node project tetap satu induk (DR-026). |
| OQ-IKG-02 | Sub-project di tingkat 5 (D1, H2, J1, K1.1, K2, L1, M1.1, M2.1, N1): apakah akan punya PT sendiri? | **Ditetapkan (7 Des 2026, penerapan usulan):** sub-project = project anak. PT ditugaskan ke sub-project bila sudah ada. |
| OQ-IKG-03 | Nama ganda: Project H2 (di bawah G1 dan E1), K1 di bawah K1, M1 dan M2 di bawah M1 padahal M2 juga project di BU 7. Salah ketik atau memang demikian? (E1 sudah terbedakan oleh D-ORG-16.) | **Ditetapkan (7 Des 2026, penerapan usulan):** akhiran pembeda nama dipertahankan. |
| OQ-IKG-04 | Unit tanpa PT: Project H1, J1, K1 beserta sub-project-nya, M1, M2 (dan dulu Sub BU 4.3, 6.2, 7.1, yang kini dihapus oleh D-ORG-16). | **Terjawab oleh bagan (REF-03):** memang belum ada PT/project. Tampil dengan tanda "belum ada PT" dan tidak dapat dipakai di jurnal sampai ada penugasan. |
| OQ-IKG-05 | Tarif dan dasar pengenaan PPN yang berlaku untuk faktur grup | **Ditetapkan (7 Des 2026, penerapan usulan):** tarif PPN = parameter CFG-P07, default 11%. Nilai efektif boleh diubah tim pajak tanpa perubahan sistem. |
| OQ-IKG-06 | Sales Invoice, Purchase Invoice, dan Payment Entry dimiliki modul Accounting (pola ERPNext) atau modul Sales/Purchase? | **Ditetapkan (7 Des 2026, penerapan usulan) → D-OPS-07:** SI, PI, dan PE milik Accounting. Quotation, Sales Order, Delivery Note milik Sales/Stok; Material Request, Purchase Order, Purchase Receipt milik Purchase/Stok. |
| OQ-IKG-07 | Di bagan, Sub BU 6.1 dan Sub BU 6.2 sama-sama bergaris ke satu Project K1. Satu node tidak boleh punya dua induk (DR-026). | **Tertutup oleh D-ORG-16 (5 Desember 2026):** tingkat Sub BU dihapus, K1 langsung di BU 6 dengan nama "Sub BU 6.1/6.2 - Project K1". Penamaan prefiks: **Asumsi**, dapat diganti. |
| OQ-IKG-08 | Kotak di tingkat 5 seluruhnya berwarna PT (oranye), termasuk yang berlabel "Project" (D1, H2, J1, K1, K2, L1, M1, M2, N1). Kotak itu sub-project atau PT yang namanya belum final? | **Ditetapkan (7 Des 2026, penerapan usulan):** kotak "Project" tingkat 5 = sub-project tanpa PT (mengikuti label). |
| OQ-IKG-09 | Garis ke tingkat 5 tumpang-tindih di beberapa tempat. | **Terjawab (3 Desember 2026):** disengaja. Satu project dapat dikelola beberapa PT, dan satu PT dapat dipakai di beberapa project (A-ORG-05). Penugasan dibaca dari garis bagan (tabel §4.1); daftar final ditetapkan di CFG-Q02. |
| OQ-IKG-10 | Setelah Sub BU dihapus, apakah laporan tetap perlu subtotal per kelompok "Sub BU" (mis. total semua project "Sub BU 2.1 - …")? | **Ditetapkan (7 Des 2026, penerapan usulan):** tanpa subtotal kelompok; atribut `project_group` tidak dibuat. |
| OQ-IKG-11 | Apakah sub-project (tingkat di bawah project: D1, H2, J1, K1.1, K2, L1, M1.1, M2.1, N1) tetap dipakai? | **Ditetapkan (7 Des 2026, penerapan usulan):** sub-project tetap dipakai (D-ORG-12, D-ORG-16). |

---

## 6. Alokasi ID

| Jenis | ID | Isi |
|---|---|---|
| Keputusan | D-ORG-12–D-ORG-18 (D-ORG-17 dan D-ORG-18 ditetapkan 7 Desember 2026); D-OPS-01–10 dirujuk dari DOC-19 §1 | §2 |
| Kebutuhan | FR-056 Jurnal antar-PT berpasangan otomatis · FR-057 Penjelajah COA tree/tabel dengan slicer dimensi Project × PT · FR-058 Template jurnal (menutup GAP-03 untuk template; jurnal berulang tetap P2) · FR-059 Alur dokumen AR/AP dengan pewarisan PT dan project (kepemilikan: Accounting, D-OPS-07). FR-040 direvisi untuk hierarki fleksibel. | §2–§4 |
| User story | US-056–US-059 | Satu per FR |
| Layar | SCR-36 Template Jurnal · SCR-37 Sales Invoice · SCR-38 Purchase Invoice · SCR-39 Payment Entry. SCR-04 (COA) ditambah tampilan tree/tabel dan slicer. SCR-12 (Voucher form) ditambah jenis entri dan pasangan antar-PT | §4 |
| Desain fungsional | FD-30 Jurnal antar-PT berpasangan · FD-31 Penjelajah COA dan slicer dimensi · FD-32 Template jurnal · FD-33 Alur AR/AP (Sales Invoice, Purchase Invoice, Payment Entry) | §4 |
| Pesan validasi | ACC-VAL-039 voucher memuat akun atau rekening milik PT lain · ACC-VAL-040 project tidak berada di bawah struktur yang valid (aturan induk §4.1) | §4 |
| Model data | `ORG_UNIT.unit_type` = ORG, BU, PROJECT (SUB_BU dihapus oleh D-ORG-16). DR-026 aturan induk ORG_UNIT. DR-027 konsistensi pasangan antar-PT. Entitas JOURNAL_TEMPLATE. Kolom `VOUCHER.inter_company_ref_id`. Keputusan ERD D-13 | §4 |
| SOP | SOP-26 Jurnal antar-PT dan template jurnal | §4.3 |
| Istilah | "Sub BU" menggantikan "BDO" di semua dokumen (D-ORG-12). Sejak D-ORG-16 tingkat itu dihapus; "Sub BU" hanya muncul sebagai prefiks nama project. Role `SUB_BU_CONTROLLER` dihapus | D-ORG-12, D-ORG-16 |

---

## 7. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 3 Desember 2026 | Versi awal: adopsi dan koreksi atas mockup kedua, keputusan D-ORG-12–15, struktur dan COA yang diterapkan, pertanyaan OQ-IKG-01–06, alokasi ID. |
| 1.1 | 3 Desember 2026 | Struktur §4.1 mengikuti bagan struktur dari stakeholder (REF-03): Project B1 ke Sub BU 2.1, Project E1 kedua langsung di BU 5 dengan sub-project H2 dan J1, H2 pertama di bawah G1, L1 sub-project K1, M1/M2 langsung di BU 7, Sub BU 4.3/6.2/7.1 kosong. Tabel perubahan dari v0.5 dan cara membaca bagan. OQ-IKG-01 dan 04 terjawab. OQ-IKG-07–09 baru. |
| 1.2 | 3 Desember 2026 | Stakeholder mengonfirmasi relasi PT–Project many-to-many. Penugasan PT §4.1 dibaca dari garis bagan: PT B1a/B1b juga di Project A1, PT C1a/C1b juga di Project C2, PT C3a juga di Project E1 (Sub BU 3.1), PT C1c hanya di Project C2. OQ-IKG-09 terjawab. Mockup v0.7. |
| 1.3 | 5 Desember 2026 | D-ORG-16: tingkat Sub BU dihapus; struktur §4.1 menjadi BU → Project dengan nama berprefiks Sub BU. OQ-IKG-07 tertutup, OQ-IKG-01/03/04 diperbarui, OQ-IKG-10–11 baru. Mockup v0.8. |
| 1.3.1 | 5 Desember 2026 | Acuan struktur menunjuk bagan v3 (REF-04) yang sesuai revisi terakhir; bagan v2 tetap sebagai sumber asli. |
| 1.4 | 7 Desember 2026 | Penerapan usulan: §1 ringkasan diperbarui; §2 D-ORG-17 (PT tetap Company sekaligus dimensi laporan/filter otomatis), D-ORG-18 (pasangan antar-PT tanpa approval PT lawan), rujukan D-OPS-01–10, dan kepemilikan SI/PI/PE pada D-ORG-14 ditetapkan; K-08 tarif PPN ditetapkan sebagai parameter; §4.2 COA ditambah akun 1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, 5240 beserta tipe dan pemakainya; §4.3 langkah 4 tanpa approval PT lawan; §5 OQ-IKG-02/03/05/06/08/10/11 ditutup dengan nilai akhir; §6 alokasi keputusan diperbarui. |
| 1.4.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Dokumen terkait); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 1.4.2 | 16 Desember 2026 | §4.2: label akun "Ditetapkan" diubah menjadi **Usulan** (isi COA belum disepakati Accounting; DOC-25 §5). |
| 1.4.3 | 16 Desember 2026 | §4.2: catatan slot akun yang disetujui 16 Des 2026 (audit 16 Des 2026). |
| 1.4.4 | 17 Desember 2026 | Catatan: role CFO di mockup tidak dipakai (DOC-14 §3.69). |
