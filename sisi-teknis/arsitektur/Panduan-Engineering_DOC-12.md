# Engineering Handover Guide

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk serah terima ke tim Fullstack Engineering |
| Versi | 0.11.23 |
| Tanggal | 31 Desember 2026 |
| Pembaca | Fullstack engineer (frontend, backend, DevOps) |
| Sumber | Versi setiap dokumen: DOC-14 §1 (register). Dokumen sumber: DOC-01–DOC-11, DOC-13, DOC-17–DOC-23, DOC-25 (keputusan dan pertanyaan terbaru), DOC-26 (meeting Procurement); DOC-24 (modul workflow) dipilih untuk go-live (DOC-25 K5); butir yang masih usulan ditandai di dokumennya. Bagan struktur organisasi terkini tidak ada di repositori; minta ke System Analyst. |

> Dokumen ini adalah **pintu masuk**, bukan pengganti spesifikasi. Isinya ringkasan apa yang dibangun, aturan yang tidak boleh dilanggar, urutan build yang disarankan, dan keputusan yang masih terbuka. Detail lengkap selalu merujuk ke dokumen sumber (ditulis dengan ID, mis. `FD-10`, `DR-008`, `VN-002`).

---

## 0. Mulai dari sini

### 0.1 Urutan baca (± 2 jam)

Letak file di folder `DOC/`: DOC-03, DOC-04, DOC-18 di `02-Kebutuhan/`; DOC-07 di `03-Proses-dan-Alur/`; DOC-09, DOC-22, DOC-24 di `04-Rancangan-Fungsional/`; DOC-06, DOC-19, DOC-20 di `05-Model-Data/`; DOC-17 di `06-Teknis/`; DOC-10, DOC-11 di `07-Konfigurasi-dan-SOP/`; DOC-23, DOC-25 di `01-Keputusan-dan-Pertanyaan/`. Daftar lengkapnya di [DOC-21 §1.3](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Glosarium_DOC-21.md).

| No | Baca | Bagian | Untuk apa |
|---|---|---|---|
| 1 | Dokumen ini | Semua | Gambaran besar dan aturan emas |
| 2 | `Spesifikasi-Fungsional_DOC-09.md` | §2 (keputusan), §3 (role/permission), §4 (menu/layar), §6 (kode error) | Perilaku yang harus dibangun |
| 3 | `Model-Data-Accounting_DOC-06.md` | §3 (multi-tenant), §4 (konvensi), §5 (ERD), §8–§10 (pembulatan, penomoran, integritas) | Tabel dan constraint |
| 4 | `Diagram-Sistem-Lengkap_DOC-07.md` | SD-01, SD-02, SD-03, SD-06, CMP-01 | Alur antar-komponen |
| 5 | `Buku-Kerja-Konfigurasi_DOC-10.md` | §4 dan §5 | Urutan setup dan dataset uji |
| 6 | `SOP-dan-Panduan-Pengguna_DOC-11.md` | Panduan cepat per role | Cara pengguna memakai sistem |
| 7 | `Peta-Menu-dan-Hak-Akses_DOC-22.md` | §A (pohon menu), §B (fitur per menu), §E (hak akses) | Menu, layar, dan role yang harus dibangun |
| 8 | `Review-Proses-Finance_DOC-23.md` | §5 (kesenjangan), §7 (pertanyaan terbuka) | Butir Finance yang **belum diputuskan**; jangan dibangun sebagai aturan final (§11) |
| 9 | `Blueprint-dan-Tech-Stack_DOC-17.md` | §4 (arsitektur), §6 (alur kritis), §7 (stack), §11–§12 (keputusan, risiko) | Keputusan teknis T1–T7, pola integrasi, risiko teknis |
| 10 | `DOC-18_SRS-OPS_…`, `DOC-19_MDC_…`, `DOC-20_ERD-OPS_…` | DOC-18 §2–§3 dan FR-PU; DOC-20 §4 dan §6 | Modul operasional (master, penjualan, pembelian, stok): kebutuhan, role, entitas, konkurensi |
| 11 | `Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md` | §5.1 (keputusan), §6 (hold), §7 (pertanyaan) | Keputusan Finance/Procurement terbaru (16 Des 2026) dan yang **belum** diputuskan |
| 12 | `Usulan-Modul-Workflow_DOC-24.md` | §1, §10 | Rancangan modul persetujuan, **dipilih untuk go-live 17 Des 2026** (OQ-WF-01 ditutup, DOC-25 K5). Butir yang masih usulan ditandai di dokumennya |

### 0.2 Peta dokumen

| Pertanyaan | Lihat |
|---|---|
| "Fitur ini harus bagaimana?" | FSD §5 (FD-01–FD-49). Voucher Pengeluaran dan Jenis Biaya di FD-43 dan FD-44 (DOC-25 K96). SPK (FR-PU-022–029) **belum** punya FD dan layar, dan menyusul setelah go-live |
| "Tabelnya apa, kolomnya apa?" | ERD §5 |
| "Pesan error-nya apa?" | FSD §6 (ACC-VAL-001–043, ACC-WARN); OPS-VAL di DOC-18 |
| "Siapa boleh melakukan apa?" | FSD §3.3 dan §3.4; ringkasan per menu di DOC-22 §E (bila berbeda, FSD §3.3 yang berlaku, DOC-22 F-12) |
| "Nama resmi layar dan menu?" | FSD §4.0 (katalog SCR, en-US + label id-ID) dan §4.1; `Mockup-Menu.html` |
| "Apa yang belum diputuskan Finance?" | DOC-25 §7 (daftar terbaru), DOC-23 §7, dan §11 dokumen ini |
| "Kenapa didesain begini?" | ERD §12, FSD §2.3, BRD |
| "Kriteria lulusnya apa?" | `User-Story-dan-Kriteria-Uji_DOC-03.md`, `Matriks-Keterlacakan_DOC-04.md` |
| "Nilai default parameter?" | Configuration Workbook (CFG-xxx) |
| "Modul operasional (master, penjualan, pembelian, stok) harus bagaimana?" | DOC-18 (FR-MD/SL/PU/ST/IN, BR-OPS, OPS-VAL), DOC-19 (master, D-OPS), DOC-20 (entitas SA-12–SA-20, DR-OPS), FSD FD-34–FD-41 |
| "Penjualan unit properti harus bagaimana?" (go-live, DOC-25 K30) | [Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md) (FR-PROP), [Property Modul 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md) (alur, layar, pekerjaan developer), [Property Modul 08](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/08-Isi-ERD-Penjualan-Unit.md) (contoh isi tabel dan jurnal), DOC-20 §4.9 (SA-20) |

---

## 1. Produk dalam satu menit

- Modul pembukuan (General Ledger) di dalam **aplikasi ERP monolith**.
- **Multi-tenant**: **satu database PostgreSQL per tenant** (`tenant_<kode>_db`), plus database pusat `erp_master` untuk registri tenant, rute database, dan metadata platform (DOC-25 K28; ERD MT-01, MT-02).
- Di dalam tenant ada satu atau lebih **Company** (entitas pembukuan). Semua data pembukuan terikat `company_id`.
- Semua transaksi, baik input manual maupun dari modul operasional ERP (Sales, Procurement, Inventory), melewati **satu jalur**:

```text
Draft → Validasi → Approval (bila perlu) → Posting → GL (tidak bisa diubah)
```

- Koreksi **tidak pernah** mengedit GL; selalu lewat voucher reversal.
- Pola fungsional mengikuti ERPNext (dimensi, round-off, naming series) dan Odoo (nomor diberikan saat posting).
- **Keputusan D-ORG-10:** aplikasi adalah **monolith custom**, bukan kustomisasi ERPNext/Frappe atau Odoo. Keduanya hanya **acuan perilaku** standar industri: core accounting harus berperilaku sama dengan ERPNext/Odoo (DP-08 di FSD). Modul inti ERP lain (Sales, Purchase, Item/Inventory, dan core standar lainnya) dibangun di **core monolith yang sama** dan terhubung ke Accounting sebagai modul operasional ERP (FD-17).
- **Modul operasional (DOC-18/19/20, D-OPS-01–10):** master data tingkat grup, Penjualan, Pembelian, Belanja langsung, Gudang/mutasi stok, Opname, dan Inventory dengan **persediaan perpetual** (setiap mutasi stok langsung membentuk voucher GL otomatis tanpa approval voucher, BR-OPS-012). Kunci saldo dan valuasi stok = **item + gudang + project**, metode default rata-rata bergerak.
- **Multi-bahasa (FD-42, 8 Des 2026):** nama resmi layar, menu, field, dan kunci pesan memakai bahasa Inggris (`en-US` sumber); `id-ID` adalah terjemahan per kunci. Kode, API, nilai status, dan isi ketikan pengguna tidak diterjemahkan.
- **Baseline teknis (DOC-17 T1–T7):** Go (Gin, sqlc, GORM, goose) dan React + TypeScript + Vite, PostgreSQL, cloud, login dibuat di aplikasi, antrean River, saldo ringkasan sinkron saat posting, object storage S3-compatible. T1, T4, dan T5 diganti 20 Des 2026 (DOC-25 K51); stack lama (NestJS, Kysely, Keycloak, pg-boss) **tidak dipakai**. Rincian di §3.2.

---

## 2. Kamus akuntansi singkat untuk engineer

| Istilah | Arti praktis di sistem |
|---|---|
| **Voucher / Jurnal** | Dokumen transaksi: header + minimal 2 baris. Tabel `VOUCHER`, `VOUCHER_LINE`. |
| **Debit / Kredit** | Dua kolom nominal per baris. Satu baris hanya boleh terisi salah satu, > 0. Total debit harus = total kredit. |
| **COA (Chart of Accounts)** | Daftar akun bertingkat. Akun **grup** hanya untuk struktur; transaksi hanya ke akun **posting** (`is_group = false`). |
| **Root type / report type** | Jenis akun: Asset, Liability, Equity, Income, Expense. Menentukan masuk Neraca atau Laba Rugi. |
| **Cost Center** | Pusat biaya/unit (mis. Departemen). Dimensi bawaan, kolom tetap `cost_center_id`. |
| **Accounting Dimension** | Tag analisis tambahan (Project, Cabang, dll.) yang didefinisikan admin. Tiap dimensi = **satu kolom** di tabel transaksi. |
| **Posting** | Menulis voucher ke GL. Setelah posting, voucher terkunci. |
| **GL Entry** | Baris buku besar hasil posting. Append-only. |
| **Periode** | Bulan akuntansi. Status OPEN atau CLOSED. Tidak boleh posting ke periode CLOSED. |
| **Fiscal year** | Tahun buku, berisi periode-periode. |
| **Reversal** | Voucher baru dengan debit/kredit dibalik untuk membatalkan voucher yang sudah posting. |
| **Trial Balance (Neraca Saldo)** | Daftar saldo per akun. Total debit = total kredit. |
| **Round-off** | Baris penyesuaian kecil otomatis bila selisih pembulatan masih dalam batas. |
| **Saldo awal** | Saldo per akun saat cut-over dari sistem lama, diimpor sebagai voucher OPENING. |
| **Modul operasional ERP** | Modul lain di monolith yang sama (Sales, Procurement, Inventory) yang mengirim transaksi ke Accounting lewat kontrak integrasi FD-17 (in-process, idempotent). Di data: `SOURCE_SYSTEM`, service account `INTEGRATION_SERVICE`. **Bukan** sistem ERP lama. |
| **Sistem lama** | Sistem sebelum go-live. Tidak terintegrasi. Hanya menjadi sumber saldo awal dan pembanding Trial Balance saat cut-over. |
| **PT / Struktur organisasi** | PT = badan hukum = Company. Di atasnya ada struktur manajemen Organisasi → BU → Project (→ sub-project) (`ORG_UNIT`), yang tidak punya buku besar sendiri. |
| **Porsi PT–Project** | Transaksi satu PT yang ditandai satu project. Unit terkecil agregasi laporan berjenjang. |
| **Rekening bersama** | Rekening bank satu PT yang dipakai beberapa project. Saldonya dipecah per project lewat tanda project di setiap baris bank. |
| **Rekening koran** | Laporan mutasi dari bank (bank statement). Diimpor lalu dicocokkan ke baris jurnal bank. |
| **Approval Inbox** | Satu layar (SCR-13, FD-09) untuk semua persetujuan: voucher, MR, PO, override harga/kredit, belanja langsung dan non-PO, opname, verifikasi PI dan Payment Entry; nanti juga SPK dan Voucher Pengeluaran. Penyimpanannya memakai modul workflow DOC-24 (`WORKFLOW_*`, 17 Des 2026, DOC-25 K5). |
| **DBO** | Director Business Operation. **Role**, bukan tingkat struktur (D-ORG-19). Kode role `BU_APPROVER`: mengajukan dan menyetujui untuk BU/project yang dipegangnya, tidak dapat diberikan untuk PT (DOC-25 K77). |
| **Kode akun** | Semua kode akun di dokumen (1130, 1150, 2140, 2150, 5120, 5230, dll.) dipakai mulai sekarang (DOC-25 K98), tetapi masih dapat diganti di workshop COA dan sebelum 1 April 2027 (TA-01). Sistem membaca akun lewat **peran akun** (`COMPANY_DEFAULT_ACCOUNT`, default Item Group/gudang, `PARTY_ACCOUNT`), bukan kode (aturan emas 22). |
| **Dimensi standar** | Project (wajib; cabang = sub-project di bawah project) dan Cost Center. Unit Bisnis dan Cabang dibaca dari posisi project di pohon organisasi (DOC-25 K14, K27). |
| **Role kunci (per 17 Des 2026)** | Ditetapkan: `ACCOUNTANT` (verifikasi pengeluaran), `FINANCE_OFFICER` (membuat Payment Entry dan Voucher Pengeluaran non-PO), `ACCOUNTING_MANAGER` (menyetujui opname), `STOCK_MANAGER` (verifikasi opname), `PURCHASE_SUPERVISOR` dan `PURCHASE_MANAGER` (PO dua tingkat, ambang CFG-PU10), `APPROVER` (Finance Manager, scope PT), `BU_APPROVER` (DBO, scope BU/project; kode **Usulan**, DOC-25 K77). Usulan: `DEPT_SUPERVISOR` dan `DEPT_MANAGER` (SPV dan Manager departemen, DOC-25 K7), `PROJECT_MANAGER`, `SPK_APPROVER` (Manager Finance), `GROUP_DIRECTOR`, `QC`, `LOGISTICS_ADMIN` (DOC-18 §3.1). Penyetuju non-PO jenis biaya: staf → SPV → DBO; pengajuan HO: staf → SPV → Manager departemen (DOC-25 K4, K7). |
| **Locale** | Kode bahasa BCP 47 (`en-US`, `id-ID`) di katalog global `LOCALE` (disalin ke setiap database tenant, ERD MT-09). Menentukan bahasa tampilan dan format angka/tanggal, tidak mengubah data. |

---

## 3. Arsitektur

### 3.1 Gambaran

```mermaid
flowchart LR
    UI["Web UI"] --> MW["Tenant Context Middleware<br/>resolve rute tenant dari erp_master,<br/>buka koneksi DB tenant"]
    SRC["Modul operasional ERP<br/>in-process call"] --> INT["Integration Inbox"]
    MW --> AUTH["Authorization + SoD"]
    AUTH --> SVC["Service Accounting<br/>Setup, Master, Dimensi, Voucher,<br/>Approval, Posting, Periode, Laporan"]
    INT --> SVC
    MW -.-> MST[("erp_master<br/>TENANTS, TENANT_DB_ROUTES")]
    SVC --> DB[("PostgreSQL<br/>DB tenant_x")]
    SVC --> JOB["Background Worker<br/>DDL dimensi, ekspor, retry"]
    JOB --> DB
    JOB --> OBJ[("Object storage<br/>lampiran, ekspor")]
```

Diagram lengkap: `Diagram-Sistem-Lengkap_DOC-07.md` CMP-01 (komponen) dan DEP-01 (deployment).

### 3.2 Keputusan arsitektur yang sudah final

| ID | Keputusan | Dampak ke kode |
|---|---|---|
| D-02 | ~~Satu DB, schema per tenant~~, monolith. **Diganti 19 Des 2026 (DOC-25 K28)**: satu database per tenant + `erp_master` | Tidak ada kolom `tenant_id` di tabel database tenant (MT-03). Konteks tenant = koneksi ke database tenant yang dirutekan lewat `erp_master` (MT-04). `tenant_id`/`tenant_code` tetap wajib di pesan antrean, job, cache key, path file, log, dan ekspor. |
| D-01 | Dimensi sebagai kolom key ke master (pola ERPNext) | Struktur tabel bisa berbeda antar-tenant. ORM/query wajib membaca metadata dimensi saat runtime. |
| QD-003 | Presisi dan pembulatan dari Initial Setup | Satu library pembulatan bersama untuk seluruh monolith. |
| QD-005 | Penomoran pola ERPNext/Odoo | Nomor diberikan **di dalam transaksi posting**, tanpa celah. |
| D-ORG-01 | PT = Company. BU/Project = struktur manajemen `ORG_UNIT` (D-ORG-16) | Project adalah dimensi **wajib** di setiap baris jurnal, termasuk akun Neraca. Laporan node = agregasi lintas Company. |
| D-ORG-02 | Rekening boleh dipakai banyak project | Baris akun bank wajib `bank_account_id` + project terdaftar. Pemindahan dana antar-project tanpa mutasi bank via akun Rekening antar-project. |
| D-ORG-03 | Rekonsiliasi di tingkat Organisasi | Role `GROUP_TREASURY` scope Organisasi: impor, pencocokan, tanda tangan. Satu-satunya hak tulis di scope ORG_UNIT. |
| D-ORG-10 | Monolith custom; ERPNext/Odoo hanya acuan perilaku; modul Sales/Purchase/Item di core yang sama | Tidak memakai framework ERPNext/Frappe/Odoo. Bila perilaku akuntansi tidak diatur spesifikasi, rujuk perilaku lazim ERPNext/Odoo dan catat sebagai keputusan. Stack bahasa/framework mengikuti baseline T1 (lihat baris T1–T7). |
| D-ORG-11 | Group Dashboard (SCR-35, FD-29) dengan koreksi G-01–G-18 | Prototipe perilaku: `Mockup-Organisasi-dan-Accounting.html`; acuan tampilan: folder `reference/`. |
| D-ORG-12 | Hierarki kedalaman fleksibel: ORG → BU; BU → Sub BU atau Project; Sub BU → Project; Project → sub-project (tingkat Sub BU dihapus oleh D-ORG-16) | Aturan induk DR-026; induk tidak sah → ACC-VAL-040. Sub-project tetap berlaku. |
| D-ORG-13 | COA tunggal grup dipakai semua PT; satu akun GL per rekening bank di bawah 1112 | Lihat `Penyelarasan-Mockup_DOC-16.md` §4.2. Ditegaskan ulang setelah diskusi Finance 9 Des 2026 (DOC-23 FIN-G-13): **tidak ada COA terpisah per PT**. |
| D-ORG-14 | Alur AR/AP pola ERPNext/Odoo (SO→SI→PE; PO→PR→PI→PE); dimensi diwariskan dari header dokumen | SI/PI/PE milik Accounting (D-OPS-07, OQ-IKG-06 ditutup); tarif PPN = parameter CFG-P07 default 11% (OQ-IKG-05 ditutup). |
| D-ORG-15 | Jurnal antar-PT pola Inter Company Journal Entry ERPNext: satu voucher per PT, pasangan dibuat otomatis dan ditautkan | `VOUCHER.inter_company_ref_id`; konsistensi pasangan DR-027; akun PT lain di satu voucher → ACC-VAL-039. |
| D-ORG-16 | Struktur disederhanakan: Organisasi → BU → Project (→ sub-project). Tingkat Sub BU dihapus; pengelompokan dicatat di nama project `<Sub BU> - <Project>`, mis. "Sub BU 2.1 - Project C1" | `ORG_UNIT.unit_type` = `ORG\|BU\|PROJECT`. DR-026: ORG→BU, BU→PROJECT, PROJECT→PROJECT; induk tidak sah → ACC-VAL-040. Tanpa role `SUB_BU_CONTROLLER`: pengawas beberapa project = `PROJECT_FINANCE` (atau `BU_HEAD`) dengan beberapa baris scope di USER_ROLE_ASSIGNMENT. Laporan tanpa subtotal Sub BU. |
| D-ORG-06–08 | Parameter grup CFG-P01–P07 (P07 tarif PPN) | SoD (SOD-08/09), peringatan saldo, dan penanda antar-PT dibaca dari parameter, **tidak di-hardcode**. |
| D-ORG-17 | Pendekatan A: PT tetap = Company (buku sendiri); PT juga tampil sebagai **dimensi laporan/filter** yang terisi otomatis dari header voucher | Jangan tambahkan input PT di baris jurnal; filter laporan/COA (FD-31) mengambil `company_id` header. COA tunggal dapat difilter per PT, project, BU, dan kombinasinya. |
| D-ORG-18 | Voucher pasangan antar-PT diposting otomatis tanpa approval terpisah di PT lawan | Pasangan dibuat dan diposting dalam transaksi yang sama (DR-027, DR-OPS-023); tetap tampil di buku PT lawan; pembatalan selalu berpasangan. Menutup R-30.2 dan OQ-OPS-18. |
| D-ORG-19 | DBO adalah role, bukan tingkat struktur (8 Des 2026). DBO mengajukan dan menyetujui untuk BU/project yang dipegangnya (9 Des 2026), dengan satu role `BU_APPROVER` sejak 30 Des 2026 (DOC-25 K77) | Tidak ada perubahan `ORG_UNIT`. Scope DBO lewat baris `USER_ROLE_ASSIGNMENT`; jenis scope yang boleh dipilih disimpan di `ROLE.allowed_scope_type` (DR-034). Riwayat approval dan `AUDIT_EVENT` mencatat **role yang dipakai** per langkah; tampilan: "Pengaju (Staf)" / "Penyetuju (DBO)". Persetujuan atas pengajuan sendiri **Ditetapkan 11 Des 2026** (OQ-FIN-34 ditutup): bila DBO mengajukan voucher atau MR, langkah persetujuan DBO **disetujui otomatis** atas nama DBO pengaju; langkah berikutnya tetap berjalan. Pengecualian hanya untuk role DBO pada scope-nya. |
| D-OPS-01 | Master data tingkat grup (Item, Customer, Supplier, Price List, dll.), dapat dibatasi ke PT tertentu | Tabel master **tanpa** `company_id`; pembatasan lewat `MASTER_COMPANY_RESTRICTION` (kosong = semua PT), divalidasi saat simpan/submit (DR-OPS-005, OPS-VAL-014). |
| D-OPS-02 | Pengaturan per PT sebagai baris anak | `ITEM_DEFAULT`, `ITEM_GROUP_DEFAULT`, `PARTY_ACCOUNT`, `CUSTOMER_CREDIT_LIMIT` unik per `(master, company_id)` (DR-OPS-010). |
| D-OPS-03 | Gudang milik satu PT, berbentuk pohon; dipakai beberapa project | FK komposit `(company_id, warehouse_id)`; stok hanya di node daun (DR-OPS-012, DR-OPS-033); project dari header dokumen. |
| D-OPS-04 | Valuasi rata-rata bergerak per **item + gudang + project** (BR-OPS-004), FIFO opsional per item sebelum transaksi pertama | `STOCK_BALANCE`, `STOCK_LEDGER_ENTRY`, `STOCK_VALUATION_LAYER` berkunci `(item_id, warehouse_id, project_id)`; satu library valuasi untuk posting dan repost (DR-OPS-017). Pindah project dalam gudang sama = Stock Entry transfer project lewat akun 1190. |
| D-OPS-05 | Persediaan perpetual; voucher GL otomatis tanpa approval FD-09 (BR-OPS-012) | SLE, saldo, dan voucher dalam satu transaksi DB (§6.6). Payment Entry tetap mengikuti approval tipe voucher. |
| D-OPS-06 | Purchase Receipt barang: D 1150 / K 2150; aset: D 1210 / K 2155; PI mendebit akun penampung | Akun penampung dibaca dari pengaturan PT, bukan hardcode. | Kode akun contoh usulan (aturan emas 22).
| D-OPS-07 | SI, PI, PE milik Accounting; Quotation/SO/DN milik Sales/Stock; MR/PO/PR milik Purchase/Stock | Layar SCR-37–SCR-39 dan FD-33 tetap di modul Accounting. |
| D-OPS-08 | Satu dokumen satu PT; gudang, rekening, akun milik PT dokumen | FK komposit + OPS-VAL-007 (padanan ACC-VAL-039); project header diwariskan ke baris, SLE, dan GL (DR-OPS-002, DR-OPS-004). | **Pengecualian** (16 Des 2026): alokasi Voucher Pengeluaran lintas PT (BR-OPS-031, OPS-VAL-047), lihat aturan emas 13 dan §6.7.
| D-OPS-09 | Perpindahan barang antar-PT = transaksi antar-PT berpasangan senilai harga pokok (DN ↔ PR, 1130/2140) | Mengikuti aturan emas 14 dan D-ORG-18 (DR-OPS-023). |
| D-OPS-10 | Master tidak dihapus setelah dipakai; field kunci dikunci setelah ada transaksi | `ON DELETE RESTRICT` + trigger guard berdasarkan keberadaan SLE (DR-OPS-013). |
| DOC-22 | Peta menu dan hak akses ditetapkan 8 Des 2026 (F-01–F-07, F-11) | Menu mengikuti pohon FSD §4.1; persetujuan semua dokumen lewat Approval Inbox (SCR-13); permission master data dan `ops_document.view`; layar SCR-58 untuk akun default per PT (FD-34 R-34.15). `payment_entry.create/submit` dipegang `FINANCE_OFFICER` dan diverifikasi `ACCOUNTANT` (OQ-FIN-08 ditutup 12 Des 2026, menggantikan default F-04); simpan sebagai matriks permission yang dapat dikonfigurasi, bukan nama role di kode. |
| FD-42 | Multi-bahasa: `en-US` sumber, `id-ID` terjemahan; bahasa = `APP_USER.preferred_locale` → `TENANTS.default_locale` di `erp_master` (CFG-A07) → `en-US` | Semua teks UI lewat kunci terjemahan (R-42.1); audit/log menyimpan kode pesan + parameter (R-42.5); katalog `LOCALE` (salinan di DB tenant, MT-09), TRANSLATION (P1), `print_locale` (P1). Rilis ditahan bila cakupan kunci P0 < 100% (NFR-019). |
| T1 | Bahasa/framework: Go (Gin, sqlc, GORM, goose) dan React + TypeScript + Vite | Satu codebase monolith; sqlc untuk posting, stok, dan laporan, GORM untuk master dan draf (DOC-25 K98; OQ-TECH-02). Kolom dimensi dinamis ditulis lewat satu paket penyusun SQL dari metadata. `float64` dilarang untuk uang; `AutoMigrate` dilarang. Ditetapkan 20 Des 2026 (DOC-25 K51; DOC-17 §7.1A). |
| T2 | PostgreSQL | Desain memakai satu database per tenant (DOC-25 K28), exclusion constraint `daterange`, DDL transaksional (menutup AD-007). |
| T3 | Cloud; dev memakai VPS yang ada (2 vCPU/4 GB) untuk Fase 0–2, naik ke 4 vCPU/8 GB/80–100 GB di Fase 3–4 | Rencanakan uji beban sebelum naik kapasitas. |
| T4 | Login dibuat di aplikasi (sebelumnya Keycloak) | Akun, keanggotaan tenant, dan sesi di `erp_master`; sandi Argon2id; cookie HttpOnly dan Secure. JWT bukan autentikasi web. Role dan scope tetap di database tenant lewat `APP_USER.identity_ref`. Login dua langkah: `IDENTITY_MFA_FACTOR` dan `IDENTITY_RECOVERY_CODE` di `erp_master`, `ROLE.requires_mfa` di tenant (DOC-25 K84). |
| T5 | Antrean job River di PostgreSQL, dengan outbox | Job (DDL dimensi, ekspor, retry integrasi, repost stok) di PostgreSQL, wajib membawa `tenant_id`/`tenant_code` dan membuka koneksi ke database tenant yang dirutekan (MT-03, MT-04; DR-OPS-001). River diletakkan di `erp_master` (DOC-25 K98; OQ-TECH-04). Pengiriman bisa terulang, jadi setiap handler wajib idempotent. | Termasuk **job terjadwal** (cron): amortisasi biaya dibayar di muka otomatis (DOC-25 K2).
| T6 | Saldo ringkasan diperbarui **sinkron** saat posting (menutup QD-008) | `ACCOUNT_BALANCE` dan `STOCK_BALANCE` di-update dalam transaksi posting yang sama. |
| T7 | Object storage S3-compatible dari penyedia cloud | Lampiran dan ekspor; path memuat kode tenant dari `erp_master.TENANTS` (tabel di database tenant tidak punya kolom `tenant_id`, MT-03). |

### 3.3 Yang belum diputuskan (jangan diasumsikan)

Stack (T1), PostgreSQL (T2), antrean (T5), login (T4), dan object storage (T7) **sudah ditetapkan**: T2, T3, T6, T7 pada 7 Des 2026, serta T1, T4, T5 pada 20 Des 2026 (§3.2). Yang masih terbuka:

| Topik | Status | Catatan |
|---|---|---|
| Penyedia cloud dan ukuran produksi | **Perlu konfirmasi** | T3 hanya menetapkan pola (cloud, kapasitas dev Fase 0–4). Pilih penyedia sebelum DEP-01 final. |
| Login dua langkah (MFA) | Wajib untuk role keuangan dan admin sejak go-live, diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi (K84; OQ-TECH-09, TA-27). Bila terlambat, dinyalakan per role | Kode dari aplikasi autentikator, untuk role di DOC-17 §9. Tabelnya ada di draf SQL dan dikunci 15 Jan 2027. |
| Penerapan stack Go | Diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi oleh Tech Lead | Pembagian sqlc dan GORM memakai tabel di As Reference 03 (OQ-TECH-02), River di `erp_master` (OQ-TECH-04), sqlc memakai mode `database/sql` (OQ-TECH-08) dan dibuktikan lewat TEC-01. Bukti tertulis keputusan stack dari PM (OQ-TECH-01). |
| RPO/RTO dan retensi | **Perlu konfirmasi** (Q-014) | Belum ada nilai usulan. |
| Pelaku Payment Entry | **Ditetapkan** 12 Des 2026 (OQ-FIN-08): Finance (`FINANCE_OFFICER`), yang juga membuat Voucher Pengeluaran non-PO (DOC-25 K3) | Semua pengeluaran diverifikasi Accounting sebelum dibayar (FSD R-33.7; mekanisme pada PE non-PI Perlu konfirmasi). Permission dapat dikonfigurasi; jangan hardcode. |
| Persetujuan DBO atas pengajuannya sendiri | **Ditetapkan 11 Des 2026** (OQ-FIN-34 ditutup) | Auto-approve khusus DBO pada langkah persetujuan DBO; SOD-01/OPS-SOD-01 tetap memblokir user lain (ACC-VAL-013). |
| Posisi Gym (PT A1 (GYM)) di struktur | **Ditetapkan** 12 Des 2026 (OQ-FIN-02): BU tersendiri | Project Gym berada di BU Gym; nama project pertama belum ditentukan. Di mockup masih data contoh. Memengaruhi data migrasi, bukan skema. |

---

## 4. Aturan emas

Aturan berikut **tidak boleh dilanggar**. Setiap PR yang menyentuh area terkait harus bisa menunjukkan tes yang membuktikannya.

| No | Aturan | Kenapa | Referensi |
|---|---|---|---|
| 1 | Setiap request/job **wajib** punya konteks tenant. Rute dan status `ACTIVE` diambil dari `erp_master` (atau cache tervalidasi), lalu koneksi dibuka ke database tenant itu. Tanpa konteks, atau status bukan `ACTIVE` = tolak. | Mencegah data tenant tertulis ke database tenant lain. | MT-04, DR-001 |
| 2 | Aplikasi hanya terhubung ke database tenant yang dirutekan, dengan kredensial khusus tenant itu. Tidak ada query atau koneksi lintas database tenant. | Isolasi. | MT-05 |
| 3 | Semua relasi pembukuan memakai FK komposit `(company_id, id)`. | Akun Company A tidak bisa dipakai di voucher Company B, ditolak oleh DB. | MT-07, DR-002 |
| 4 | **Tidak ada floating-point** untuk uang. DB `decimal(24,6)`, kurs `decimal(24,9)`. Di frontend kirim dan terima nominal sebagai **string**. | Selisih sen menumpuk dan laporan tidak seimbang. | MC-03 |
| 5 | Pembulatan hanya lewat **library pembulatan bersama** yang membaca `ACCOUNTING_SETUP`. Bulatkan saat simpan, bukan saat laporan. | Nilai modul operasional ERP identik dengan Accounting. | RP-002, RP-006 |
| 6 | `GL_ENTRY`, `POSTING_BATCH`, `*_HISTORY`, `*_EVENT`, `WORKFLOW_ACTION_LOG`, `AUDIT_EVENT` adalah **append-only**. Role DB aplikasi hanya punya INSERT/SELECT. | GL immutable, bukti audit. | MC-06, DR-012 |
| 7 | Voucher dengan status ≠ DRAFT tidak bisa diubah. Statusnya juga tidak dapat mundur (DOC-25 K84). Koreksi = reversal. | Integritas. | DR-013, FR-021 |
| 8 | Posting **atomik dan idempotent**: satu transaksi DB, satu `POSTING_BATCH` per voucher, `idempotency_key` unik. Format kunci: `<document_type>:<document_id>:<EVENT>:<posting_version>` (§6.4). | Retry tidak boleh menggandakan GL. | DR-010, DR-011, FR-019 |
| 9 | Nomor voucher diambil di dalam transaksi posting dengan `SELECT … FOR UPDATE` pada `NUMBERING_SEQUENCE`. Gagal → rollback → nomor tidak terpakai. | Nomor tanpa celah, syarat audit. | VN-002 |
| 10 | Otorisasi selalu dicek di server, untuk setiap aksi. Menu yang disembunyikan di UI **bukan** kontrol keamanan. Aksi sensitif menulis `AUDIT_EVENT` **di transaksi yang sama**. | Least privilege, audit lengkap. | NFR-002, NFR-003, FSD §4.1 |
| 11 | Setiap voucher **seimbang per project**, bukan hanya seimbang total. Selisih antar-project hanya lewat akun Rekening antar-project. | Neraca per project dan per node harus selalu seimbang. | BR-017, ACC-VAL-034 |
| 12 | Filter scope ORG_UNIT (project ∈ turunan node pengguna) diterapkan di query layer untuk layar, API, ekspor, dan job, *deny-by-default*. Mutasi rekening koran milik project di luar scope disamarkan. | Tingkat bawah tidak boleh melihat tingkat atas atau saudaranya. | NFR-017, FR-044 |
| 13 | **Satu voucher hanya milik satu PT.** Akun atau rekening bank PT lain tidak boleh muncul di voucher itu. **Pengecualian dokumen sumber** (16 Des 2026): Voucher Pengeluaran boleh dialokasikan ke beberapa PT (BR-OPS-031, OPS-VAL-047), tetapi jurnalnya tetap **satu voucher per PT** plus pasangan antar-PT (aturan 14); dokumen pembentuk jurnalnya **Perlu konfirmasi** (§11). | Buku tiap PT harus berdiri sendiri secara hukum dan pajak. | D-ORG-15, ACC-VAL-039 |
| 14 | Transaksi antar-PT **selalu berpasangan**: voucher di PT asal dan PT lawan dibuat, diposting, dan direversal bersama dalam satu transaksi DB, ditautkan lewat `inter_company_ref_id`. | Piutang antar-PT satu PT harus selalu sama dengan utang antar-PT lawannya. | FR-056, DR-027 |
| 15 | `STOCK_LEDGER_ENTRY` (SLE) **append-only**: tanpa DELETE, kolom fakta tidak di-UPDATE. `STOCK_VALUATION_LAYER` **bukan** append-only: `remaining_qty` berubah saat lapisan dikonsumsi dan seluruh isinya dapat dibangun ulang dari SLE (DOC-20 §4.8). Pembatalan dokumen = **baris pembalik** (`qty_change` berlawanan, `reverses_stock_ledger_entry_id`). Kolom turunan SLE hanya diubah job repost (column-level grant). | Buku stok adalah bukti audit setara GL. | DR-OPS-014, NFR-OPS-09, D-OPS-DM-10 |
| 16 | Posting dokumen stok (SLE + `STOCK_BALANCE` + status dokumen + voucher GL + AUDIT_EVENT) **atomik dan idempotent** dalam satu transaksi DB; idempotency key `<document_type>:<document_id>:SUBMIT:<posting_version>` / `…:CANCEL:<posting_version>` (§6.4). Dokumen belum SUBMITTED final sebelum GL POSTED. | Buku stok = saldo GL persediaan setiap saat; retry tidak menggandakan SLE/GL. | NFR-OPS-02, NFR-OPS-03, DR-OPS-020, R-17.5 |
| 17 | Saldo dan valuasi dikunci per **item + gudang + project** dengan `SELECT … FOR UPDATE` pada baris `STOCK_BALANCE`. Urutan lock tetap untuk semua transaksi posting: dokumen sumber → `STOCK_BALANCE` (urut `item_id, warehouse_id, project_id`) → baris dokumen hulu (urut id) → `ACCOUNTING_PERIOD` → `NUMBERING_SEQUENCE` → `ACCOUNT_BALANCE` (urut kunci). Transaksi yang menyentuh beberapa PT mengurutkan setiap jenis lock menurut `company_id`. Sama dengan DOC-17 §6 dan DOC-20 §6.2. | Dua pengeluaran bersamaan tidak boleh membuat stok negatif; urutan tetap mencegah deadlock. | BR-OPS-004, NFR-OPS-01, DR-OPS-016 |
| 18 | Dokumen operasional berstatus SUBMITTED **tidak diubah** (kecuali kolom turunan oleh sistem). Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED final. | Pola docstatus ERPNext; jejak dokumen utuh. | DR-OPS-006, DR-013 |
| 19 | Gudang, rekening, dan akun dalam satu dokumen operasional **milik satu PT** (PT dokumen). Pengecualian: alokasi Voucher Pengeluaran lintas PT (aturan 13). | Buku tiap PT berdiri sendiri; padanan aturan 13. | OPS-VAL-007, D-OPS-08, DR-OPS-002 |
| 20 | **Tidak ada teks UI yang ditulis langsung di kode.** Semua label, menu, status, dan pesan lewat kunci terjemahan; pesan selalu tampil dengan kodenya. Audit dan log menyimpan kode + parameter, bukan teks. | Satu aplikasi dua bahasa tanpa mengubah data; dukungan memakai kode yang sama. | FD-42 R-42.1–R-42.5, FR-061, NFR-019 |
| 21 | SoD dicek terhadap **user**, bukan role. User yang memegang hak mengajukan dan menyetujui sekaligus tetap tidak boleh menyetujui dokumen yang ia ajukan sendiri, kecuali pengecualian DBO: dokumen yang diajukan DBO otomatis disetujui pada langkah DBO (11 Des 2026, OQ-FIN-34 ditutup), langkah berikutnya tetap berjalan. | Pemisahan tugas tidak boleh lolos lewat role ganda; satu-satunya pengecualian adalah DBO. | SOD-01, OPS-SOD-01, D-ORG-19, ACC-VAL-013 |
| 22 | **Jangan hardcode kode akun.** Akun dibaca lewat peran akun: `COMPANY_DEFAULT_ACCOUNT` (SCR-58), default Item Group/gudang, `PARTY_ACCOUNT`. Kode akun di dokumen dan uji adalah data seed usulan dari workshop COA (DOC-25 TA-01). | Semua kode akun masih **Usulan** (16 Des 2026) dan akun dapat ditambah/diubah tanpa perubahan kode (FR-008). | DOC-25 TA-01, FR-008, FD-34 R-34.15 |

---

## 5. Peta modul

| Modul (service) | Tabel utama | Layar | FD | FR |
|---|---|---|---|---|
| Tenant context, user, role | `erp_master.TENANTS`, `TENANT_DB_ROUTES`, `APP_USER`, `ROLE`, `ROLE_PERMISSION`, `USER_ROLE_ASSIGNMENT` | SCR-23, SCR-24 | FD-01, FD-19, FD-20 | FR-001–FR-005 |
| Bahasa dan terjemahan | katalog `LOCALE` (salinan di DB tenant, MT-09), `TENANTS.default_locale` di `erp_master`, `APP_USER.preferred_locale`, `TRANSLATION` (P1); `CUSTOMER/SUPPLIER.print_locale` (P1, DOC-20) | pemilih bahasa di header; SCR-01, SCR-23 | FD-42 | FR-060–FR-065 |
| Initial setup | `ACCOUNTING_SETUP` | SCR-01 | FD-02 | FR-006, FR-037 |
| Company dan periode | `COMPANY`, `COMPANY_DEFAULT_ACCOUNT` (akun default per peran, SCR-58), `ACCOUNTING_POLICY`, `FISCAL_YEAR`, `ACCOUNTING_PERIOD`, `PERIOD_STATUS_EVENT` | SCR-02, SCR-03 | FD-03 | FR-006, FR-024 |
| Master data | `ACCOUNT`, `COST_CENTER` | SCR-04, SCR-05 | FD-04, FD-05 | FR-007–FR-009 |
| Dimensi | `DIMENSION_DEFINITION`, `DIMENSION_COMPANY_SETTING`, `DIMENSION_VALUE`, `DIMENSION_FILTER*`, `DIMENSION_COLUMN_TARGET` | SCR-06, SCR-07 | FD-06 | FR-010–FR-013, FR-038 |
| Tipe voucher dan penomoran | `VOUCHER_TYPE`, `NUMBERING_SERIES`, `NUMBERING_SEQUENCE` | SCR-08 | FD-07 | FR-014, FR-039 |
| Voucher | `VOUCHER`, `VOUCHER_LINE`, `VOUCHER_STATUS_HISTORY`, `ATTACHMENT`, `VOUCHER_COMMENT` | SCR-11, SCR-12 | FD-08, FD-12 | FR-014–FR-017, FR-023 |
| Approval (Approval Inbox terpadu) | Sembilan tabel `WORKFLOW_*` (DOC-06 §5.4A, sejak 28 Des 2026) untuk voucher dan dokumen operasional; alurnya di DOC-24 §10 (WFT-01–WFT-16). Tabel persetujuan lama sudah dihapus dari ERD | SCR-59, SCR-13 | FD-09, FD-49 | FR-017, FR-018, FR-022, FR-WF (DOC-24 §8) |
| Posting dan GL | `POSTING_BATCH`, `GL_ENTRY`, `ACCOUNT_BALANCE` | dari SCR-12 | FD-10, FD-11 | FR-019–FR-021 |
| Saldo awal | `OPENING_BALANCE_IMPORT`, `OPENING_BALANCE_IMPORT_LINE` | SCR-14 | FD-13 | FR-026, FR-027 |
| Tutup periode | `CLOSE_CHECKLIST_*`, `PERIOD_CLOSE_RUN`, `PERIOD_CLOSE_RESULT` | SCR-10, SCR-15 | FD-14 | FR-024, FR-025 |
| Laporan dan ekspor | `REPORT_*`, `REPORT_EXPORT_JOB` | SCR-16–SCR-20 (SCR-26 Definisi Laporan kustom = P1, FDD-08) | FD-15, FD-16 | FR-028–FR-032 |
| Integrasi | `SOURCE_SYSTEM`, `INTEGRATION_MESSAGE`, `INTEGRATION_ATTEMPT`, `RECONCILIATION_*` | SCR-21, SCR-22 | FD-17, FD-18 | FR-033–FR-036 |
| Audit | `AUDIT_EVENT` | SCR-25 | FD-21 | FR-004, NFR-003 |
| Struktur organisasi | `ORG_UNIT`, `ORG_UNIT_CLOSURE`, `PT_PROJECT_ASSIGNMENT` | SCR-27, SCR-28, SCR-34 | FD-22, FD-23 | FR-040, FR-041, FR-049 |
| Parameter grup | `SETTING_DEFINITION`, `SETTING_VALUE` (CFG-P01–P06, CFG-P08; perubahan yang dijaga disetujui orang kedua, DOC-25 K93), `BANK_ACCOUNT.warn_at_override` | SCR-29 | FD-24 | FR-052 |
| Laporan berjenjang | `ACCOUNT_BALANCE` (grain + project), scope ORG_UNIT di `USER_ROLE_ASSIGNMENT` | SCR-33 | FD-28 | FR-042–FR-044 |
| Group Dashboard | `ACCOUNT_BALANCE`, `GL_ENTRY`, `ORG_UNIT_CLOSURE`, `BANK_STATEMENT_LINE`, `BANK_RECON_MATCH` | SCR-35 | FD-29 | FR-053–FR-055 |
| Jurnal antar-PT | `VOUCHER` (`inter_company_ref_id`), `VOUCHER_LINE` (`counterparty_company_id`) | dari SCR-11, SCR-12 | FD-30 | FR-056 |
| Penjelajah COA (tree/tabel, slicer Project × PT) | `ACCOUNT`, `ACCOUNT_BALANCE` | SCR-04 | FD-31 | FR-057 |
| Template Jurnal | `JOURNAL_TEMPLATE` | SCR-36 | FD-32 | FR-058 |
| Faktur dan Payment Entry (AR/AP) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY`, `PAYMENT_ENTRY_REFERENCE`, `PAYMENT_SCHEDULE` (DOC-20 SA-18), `VOUCHER`, `GL_ENTRY` (milik Accounting, D-OPS-07) | SCR-37, SCR-38, SCR-39 | FD-33 | FR-059, FR-SL-009, FR-SL-011, FR-PU-010, FR-PU-013, FR-PU-034 |
| Bank dan rekonsiliasi | `BANK_ACCOUNT`, `BANK_STATEMENT`, `BANK_STATEMENT_LINE`, `BANK_RECON_MATCH`, `BANK_RECONCILIATION` | SCR-30–SCR-32 | FD-25–FD-27 | FR-045–FR-048, FR-050, FR-051 |

Modul operasional (tabel dari DOC-20 SA-12–SA-20; FR dari DOC-18, penjualan unit dari Property Modul):

| Modul (service) | Tabel utama (DOC-20) | Layar | FD | FR (DOC-18) |
|---|---|---|---|---|
| Master data operasional | `ITEM`, `ITEM_GROUP`, `ITEM_DEFAULT`, `ITEM_GROUP_DEFAULT`, `UOM`, `UOM_CATEGORY`, `ITEM_UOM`, `CUSTOMER`, `SUPPLIER`, `PARTY_ACCOUNT`, `CUSTOMER_CREDIT_LIMIT`, `PRICE_LIST`, `ITEM_PRICE`, `PRICING_RULE`, `WAREHOUSE`, `MASTER_COMPANY_RESTRICTION`, `SETTING_DEFINITION`, `SETTING_VALUE`, `TAX_TEMPLATE`, `TAX_RATE` | SCR-40–SCR-45, SCR-56 (pengaturan pembelian, stok, dan properti), SCR-57 (impor), SCR-58 (akun default per PT dan tarif pajak grup) | FD-34 | FR-MD-001–005, FR-MD-007–009, FR-MD-013, FR-MD-014, FR-ST-001 |
| Penjualan umum (**setelah go-live**, DOC-25 K35; tabelnya tetap dibuat, kosong) | `QUOTATION`, `SALES_ORDER`, `DELIVERY_NOTE` (+ `*_ITEM`), `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE` | SCR-46–SCR-48 | FD-35 | FR-SL-001–008, FR-SL-010, FR-SL-012–015 |
| Pembelian | `MATERIAL_REQUEST`, `SUPPLIER_QUOTATION`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT` (+ `*_ITEM`) | SCR-49–SCR-51 | FD-36 | FR-PU-001–009, FR-PU-011, FR-PU-014, FR-PU-015 |
| Belanja langsung | `PURCHASE_INVOICE` (`is_direct_purchase`, `update_stock`, `paid_by_employee`), `ATTACHMENT` | SCR-52 | FD-37 | FR-PU-012 |
| SPK (usulan 15–16 Des 2026; DOC-20 §4.6A baru berisi relasi dan prosa, atribut belum lengkap, **Perlu konfirmasi sebelum DDL**) | `SERVICE_CONTRACT`, `SERVICE_CONTRACT_ADDENDUM`, `PROGRESS_OPNAME`, `HANDOVER_CERTIFICATE`, `VENDOR_VERIFICATION` | belum ada | belum ada | FR-PU-016–020, FR-PU-022–030 (milestone M17) |
| Voucher Pengeluaran dan Jenis Biaya (DOC-25 K94, K96; diputuskan tim proyek di K98, terbuka untuk koreksi Tech Lead) | `DISBURSEMENT_VOUCHER` (+ `_ALLOCATION`), `PURCHASE_INVOICE_ITEM_ALLOCATION`, `EXPENSE_TYPE` (+ `_ACCOUNT`, `_DOCUMENT`, `_CHANGE`); DOC-20 §4.7C | belum ada | FD-43 / SCR-66, FD-44 / SCR-67 | FR-PU-021, FR-PU-031 (milestone M17) |
| Mutasi stok (Stock Entry, transfer project, transfer antar-PT) | `STOCK_ENTRY`, `STOCK_ENTRY_ITEM`, `STOCK_ENTRY_TYPE`, `BATCH`, `SERIAL_NO`, `ITEM_REORDER` | SCR-53 | FD-38 | FR-ST-002–008, FR-ST-012–015 |
| Opname dan saldo awal stok | `STOCK_RECONCILIATION`, `STOCK_RECONCILIATION_ITEM`, `STOCK_ADJUSTMENT_REASON` | SCR-54 | FD-39 | FR-ST-009–011, FR-MD-006 |
| Valuasi, repost, dan laporan inventory | `STOCK_LEDGER_ENTRY`, `STOCK_BALANCE`, `STOCK_VALUATION_LAYER`, `STOCK_REPOST_REQUEST` | SCR-55 | FD-40 | FR-IN-001–003, FR-IN-006–012 |
| Integrasi dokumen operasional ke GL (perpetual) | `INTEGRATION_MESSAGE`, `VOUCHER`, `GL_ENTRY` (rujukan dari DN/PR/SE/SR/PI) | dari SCR-21, SCR-55 (nilai persediaan vs GL) | FD-41 (memakai FD-17) | FR-IN-004, FR-IN-005 |
| Penjualan unit properti (go-live, DOC-25 K30; struktur **Usulan**) | `PROPERTY_UNIT`, `PROPERTY_SALE`, `PAYMENT_PROOF`, `SALE_CANCELLATION`, dan sembilan tabel lain di DOC-20 §4.9; memakai `PAYMENT_ENTRY` dan `PAYMENT_SCHEDULE` | SCR-68–SCR-73 | FD-45–FD-47 | FR-PROP-03, 09, 21–23, 25, 30, 31 |

---

## 6. Alur kritis untuk backend

### 6.1 Siklus request (semua endpoint)

1. Middleware resolve tenant dari sesi/kredensial (bukan dari parameter klien).
2. Ambil rute database dan status tenant dari `erp_master` (`TENANTS`, `TENANT_DB_ROUTES`) atau cache yang tervalidasi. Status harus `ACTIVE`; `SUSPENDED` atau `PROVISIONING` → tolak. `migration_status` = `MIGRATING` atau `MIGRATION_FAILED` → tolak tulis (MT-04, DOC-25 K98).
3. Ambil koneksi dari pool database `tenant_<kode>_db` dengan kredensial khusus tenant itu (MT-05), lalu `BEGIN`.
4. Cek permission dan scope Company user untuk aksi tersebut (ACC-VAL-014 / ACC-VAL-001).
5. Jalankan service. Tulis audit di transaksi yang sama untuk aksi sensitif.
6. `COMMIT`. Semua log memuat `tenant_id`, `company_id`, `correlation_id`.

Diagram: SD-01.

### 6.2 Posting voucher (inti sistem)

```mermaid
flowchart TD
    A["Koneksi DB tenant + BEGIN"] --> B["Lock voucher, cek status APPROVED<br/>dan row_version"]
    B --> C{"POSTING_BATCH dengan<br/>idempotency_key sudah ada?"}
    C -- Ya --> R["Kembalikan hasil lama, tanpa proses ulang"]
    C -- Tidak --> D["Lock baris ACCOUNTING_PERIOD<br/>pastikan OPEN"]
    D --> E["Validasi ulang final<br/>akun, Cost Center, dimensi, filter, balance"]
    E --> F{"Selisih pembulatan?"}
    F -- "0 atau dalam toleransi" --> G
    F -- "di atas toleransi, di bawah batas round-off" --> F2["Tambah baris is_round_off"]
    F2 --> G
    F -- "di atas batas" --> X["ROLLBACK: selisih pembulatan<br/>melebihi batas (ACC-VAL-016)"]
    G["SELECT FOR UPDATE NUMBERING_SEQUENCE<br/>ambil nomor berikutnya"] --> H["INSERT POSTING_BATCH + GL_ENTRY<br/>salin kolom dimensi"]
    H --> I["UPDATE VOUCHER status POSTED + nomor<br/>INSERT status history + AUDIT_EVENT"]
    I --> J["COMMIT"]
    E -- "gagal" --> X2["ROLLBACK, kembalikan daftar<br/>error validasi per baris (kode ACC-VAL)"]
```

Catatan implementasi:

- Urutan lock harus konsisten (voucher → periode → sequence → `ACCOUNT_BALANCE`, DOC-17 §6.1) agar tidak terjadi deadlock.
- Counter nomor adalah titik serialisasi per series/bucket. Siapkan uji beban (risiko ERD §14.3).
- `ACCOUNT_BALANCE` diperbarui **sinkron** di transaksi posting yang sama (T6, QD-008 ditutup). Laporan tetap dapat diverifikasi ulang dari `GL_ENTRY`.
- Auto-post setelah approval hanya bila `VOUCHER_TYPE.auto_post_after_approval = true` (FDD-01).

Diagram: SD-02, SWL-02.

### 6.3 Menambah Accounting Dimension (DDL saat runtime)

1. Admin menyimpan `DIMENSION_DEFINITION` (label, `fieldname`, `reference_entity`). Validasi `fieldname`: snake_case, unik, bukan nama tercadang (ACC-VAL-024, D-01d).
2. Status `PENDING`. Background job berjalan untuk database tenant tersebut.
3. Untuk setiap tabel di `DIMENSION_COLUMN_TARGET` (`VOUCHER_LINE`, `GL_ENTRY`, `OPENING_BALANCE_IMPORT_LINE`): `ALTER TABLE ADD COLUMN <fieldname> uuid NULL` + FK ke master.
4. Indeks dibuat `CREATE INDEX CONCURRENTLY` **di luar** transaksi DDL, dan dipantau. Pada tabel terpartisi (mis. `GL_ENTRY` per tahun, DOC-17 §5.3) perintah ini tidak bisa dijalankan pada tabel induk: buat indeks per partisi secara concurrently, lalu attach ke indeks induk.
5. Sukses → `PROVISIONED`. Gagal → rollback, `FAILED`, audit, notifikasi.
6. Dimensi tidak dipakai → `is_enabled = false`. **Jangan DROP** kolom yang pernah terisi (D-01c).

Konsekuensi untuk kode:

- Voucher form, filter laporan, API payload (`dimensions{fieldname: kode}`), dan ekspor harus **dibangun dari metadata**, bukan hardcode.
- Uji migrasi pada schema dengan dan tanpa kolom dimensi.

Diagram: SD-06, SWL-04, ERD §5.3.2.

### 6.4 Transaksi dari modul operasional ERP (integrasi)

- Kontrak: FSD FD-17. Monolith memakai pemanggilan in-process dengan kontrak sama seperti REST.
- Pemanggilan in-process bersifat **sinkron, dalam transaksi DB yang sama** dengan dokumen sumber. Gagal validasi → seluruh transaksi rollback dan pemanggil menerima kode ACC-VAL; tidak ada antrean retry untuk modul internal.
- Kunci idempotensi unik per `(source_system, idempotency_key)`. Format kunci (**Usulan standar SA**, 17 Des 2026, menyatukan DR-OPS-020 dan FSD R-41.1): `<document_type>:<document_id>:<EVENT>:<posting_version>`; `document_id` = uuid dokumen (bukan nomor, karena nomor baru terbit saat posting), `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE`. Contoh: `DELIVERY_NOTE:3f2a…:SUBMIT:1`.
  - Key sama + payload sama → kembalikan hasil lama.
  - Key sama + payload beda → ACC-VAL-026.
- Untuk sumber **eksternal** (bila nanti ada): `VALIDATION_FAILED` permanen (sumber kirim ulang dengan key baru); `TECHNICAL_FAILURE` boleh di-retry dengan key sama. Outbox hanya untuk notifikasi.
- Respons **tidak boleh** menyatakan POSTED sebelum commit GL (R-17.5).
- Pesan tanpa tenant valid masuk karantina di `erp_master` (`INTEGRATION_QUARANTINE`, MT-01).

Diagram: SD-03, SWL-05, SWL-10.

### 6.5 Tutup periode

- Hanya `period.close`. Jalankan checklist (`PERIOD_CLOSE_RUN`). Item blocking gagal → ACC-VAL-023.
- Bila CFG-B09 = Ya (`SEQUENTIAL_CLOSE_REQUIRED`), periode N−1 harus CLOSED (ACC-VAL-031).
- Close mengambil lock pada baris periode yang sama dengan posting (DR-008), sehingga posting dan close tidak bisa balapan.
- Reopen wajib alasan (ACC-VAL-022) dan audit.

Diagram: SD-04, SWL-08.

### 6.6 Posting dokumen stok

Berlaku untuk DN, PR, PI belanja langsung (`update_stock`), SI kounter, Stock Entry, dan Stock Reconciliation (FD-38–FD-41, D-OPS-05). Contoh: DN PT C1a, project "Sub BU 2.1 - Project C1", gudang `C1A-UTAMA`.

1. Koneksi ke database tenant + `BEGIN`. Lock dokumen, cek status DRAFT dan `row_version`; cek idempotency key (`<document_type>:<document_id>:SUBMIT:<posting_version>`, §6.4). Sudah ada → kembalikan hasil lama.
2. Validasi header: satu PT (OPS-VAL-007), project ditugaskan ke PT pada `posting_date`, gudang daun aktif, periode OPEN (DR-OPS-037), mundur tanggal paling lama CFG-ST07 hari kecuali pemegang `stock.backdate` (OPS-VAL-031), dan gudang tidak sedang dibekukan karena opname (CFG-ST05, OPS-VAL-032).
3. **Lock `STOCK_BALANCE` per kunci `(item_id, warehouse_id, project_id)`** dengan `SELECT … FOR UPDATE`, diurutkan menurut kunci; baris belum ada → `INSERT … ON CONFLICT DO NOTHING` lalu lock. **Sesudahnya** lock baris hulu `FOR UPDATE` (SO/PO/MR item) bila ada, urut id (aturan emas 17, DOC-20 §6.2).
4. Hitung valuasi **rata-rata bergerak** dengan library valuasi tunggal: masuk → `rate_baru = (nilai_lama + qty_masuk × incoming_rate) / (qty_lama + qty_masuk)`; keluar → pakai rate berjalan. Stok negatif saat CFG-ST02 = Tidak → tolak OPS-VAL-017 (DR-OPS-016, FR-IN-001).
5. INSERT `STOCK_LEDGER_ENTRY` (dan `STOCK_VALUATION_LAYER` untuk FIFO); UPDATE `STOCK_BALANCE` (`actual_qty`, `stock_value`, `valuation_rate`, `last_sle_seq`) dan qty turunan (reserved/ordered).
6. Bentuk voucher lewat kontrak **FD-17** (in-process): akun dari gudang → Item Group default → default PT (FR-IN-005), project dari header di setiap baris, seimbang per project; posting otomatis tanpa approval FD-09 (BR-OPS-012) mengikuti §6.2 (lock periode → sequence). Accounting menolak → rollback seluruhnya, dokumen tetap DRAFT, tampilkan ACC-VAL (OPS-VAL-037).
7. UPDATE status dokumen SUBMITTED + `voucher_id`, INSERT AUDIT_EVENT, `COMMIT`.

Transaksi **mundur tanggal** (atau pembatalan) dengan `posting_datetime` lebih awal dari SLE terakhir pada kunci yang sama: setelah langkah 7, buat `STOCK_REPOST_REQUEST` (satu permintaan aktif per kunci; tanggal lebih awal menggabungkan yang lama). Job asinkron (T5) menghitung ulang kolom turunan SLE sesudahnya secara berurutan per kunci, lalu memposting **voucher penyesuaian** (D/K 5120 ↔ 1150) dengan idempotency key per `(document, recalc_version)`; GL lama tidak dihapus. Laporan menandai kunci yang repost-nya belum selesai (DR-OPS-018, FR-IN-006, NFR-OPS-05).

Pembatalan dokumen: kunci yang sama, insert SLE pembalik pada `posting_date` asal, update balance, voucher reversal (key `<document_type>:<document_id>:CANCEL:<posting_version>`), lalu repost bila ada SLE sesudahnya. Transfer antar-PT (DN ↔ PR) membuat dan memposting kedua sisi dalam transaksi yang sama (DR-OPS-023, D-ORG-18).


### 6.7 Otorisasi Voucher Pengeluaran lintas PT (usulan)

Berlaku untuk Voucher Pengeluaran yang alokasinya ke beberapa PT (BR-OPS-031, FR-PU-021, DOC-20 §4.7C). Entitasnya diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Tech Lead (DOC-25 K98), dan draf SQL-nya sudah ada (K94). Dua hal yang dulu terbuka sudah dijawab 17 Des 2026: persetujuan memakai modul workflow (DOC-25 K5), dan jurnal alokasi antar-PT dibentuk saat **otorisasi voucher** (DOC-25 K20), yaitu otorisasi terakhir bila dua tingkat (K67). Layarnya di DOC-09 FD-43 (K96). Pola yang wajib dipakai:

1. Satu transaksi DB; lock mengikuti aturan emas 17, setiap jenis lock diurutkan menurut `company_id`.
2. Satu voucher GL **per PT** (aturan 13) dan pasangan antar-PT 1130/2140 (kode usulan) dibentuk, diposting, dan dibatalkan bersama (aturan 14, FD-30).
3. Satu kunci idempotensi untuk transaksi itu, format §6.4 (mis. `DISBURSEMENT_VOUCHER:<id>:AUTHORIZE:<versi>:<PT penanggung>`). `POSTING_BATCH.idempotency_key` unik per company (DR-011), sedangkan PT pembayar bisa punya beberapa voucher dari satu transaksi, sehingga kode PT penanggung ikut di kunci (DR-OPS-070).
4. Baris alokasi item STOCK ke PT selain PT pembayar ditolak (OPS-VAL-047); yang ditulis hanya bagian yang dipindah, dan jumlahnya tidak melebihi nilai biaya di baris tagihan (DR-OPS-071).

---

## 7. Catatan frontend

| Topik | Pedoman | Referensi |
|---|---|---|
| Menu | Bangun dari permission user mengikuti pohon menu FSD §4.1 (DOC-22 §A.2); nama resmi layar dari FSD §4.0. Tetap tangani 403 dari server. Prototipe: `Mockup-Menu.html`. | FSD §4.0–§4.1 |
| Bahasa | Pemilih bahasa di header; ganti bahasa tanpa logout. Fallback: pilihan user → default tenant → `en-US`. Kunci tanpa terjemahan tampil `en-US` dan dicatat. | FD-42, FR-060 |
| Riwayat approval | Tampilkan nama user **dan** role yang dipakai pada langkah itu (mis. "Pengaju (Staf)", "Penyetuju (DBO)"). | FSD §3.1, D-ORG-19 |
| Header | Nama tenant read-only + **Company switcher** (hanya Company dalam scope). Ganti Company → reset filter. | FDD-10 |
| Badge status | DRAFT, SUBMITTED, APPROVED, POSTED, REJECTED, CANCELLED, REVERSED. Warna konsisten di semua layar. | FSD §4.2 |
| Voucher form (SCR-12) | Grid baris dengan kolom akun, Cost Center, **satu kolom per dimensi aktif** (dari metadata), debit, kredit, keterangan. Total debit/kredit dan selisih tampil real-time. | FD-08 |
| Pemilih dimensi | Seperti input tag: ketik kode/nama → cari di master referensi → simpan key. Untuk master hierarkis ada opsi "termasuk turunan" di filter laporan. | D-01, FSD §4.2 |
| Angka | Tampilan mengikuti locale pengguna (R-42.7). Input diparse dari locale lalu dikirim sebagai **string desimal**. Jangan hitung uang dengan `Number` JavaScript untuk nilai yang disimpan. Selisih di UI hanya informasi. Server adalah sumber kebenaran. | NFR-015, MC-03 |
| Panel validasi | Tampilkan kode ACC-VAL, nomor baris, field, pesan. Klik → fokus ke field. | NFR-014 |
| Error teknis | Selalu tampilkan correlation ID. | NFR-013 |
| Nomor voucher | Draft tampil sebagai `draft_ref` sementara. Nomor final baru muncul setelah POSTED. | VN-003 |
| Laporan besar | Bila melebihi batas, arahkan ke ekspor (job async) dan notifikasi saat selesai. | FD-15, FD-16 |
| Lampiran | Validasi tipe/ukuran di klien untuk UX, tetap divalidasi server (ACC-VAL-028). Batas usulan FDD-07. | FD-12 |

---

## 8. Catatan DevOps

| Area | Yang harus disiapkan | Referensi |
|---|---|---|
| Environment | Minimal dev, staging/UAT, production. UAT memakai dataset bersama Workbook §5 (≥ 2 tenant, ≥ 2 Company). | Workbook §5, ERD §15 |
| Provisioning tenant | Script/endpoint: daftarkan tenant di `erp_master.TENANTS` (status `PROVISIONING`), buat database `tenant_<kode>_db` dengan menyalin `erp_tenant_template`, buat kredensial DB khusus tenant, simpan rute di `TENANT_DB_ROUTES`, isi data awal dan salinan katalog global, lalu ubah status ke `ACTIVE`. Setiap langkah dicatat di `PROVISIONING_AND_MIGRATION_LOGS`. | MT-02, MT-05, MT-06, MT-09 |
| Migrasi | Runner migrasi **per database tenant**: jalankan dulu di `erp_tenant_template`, lalu bertahap ke semua database tenant `ACTIVE`. Versi per tenant di `TENANTS.schema_version`, log di `PROVISIONING_AND_MIGRATION_LOGS`. Tenant yang gagal ditandai `MIGRATION_FAILED` di `TENANTS.migration_status` dan tidak menerima tulis. Migrasi harus idempotent dan bisa dilanjutkan. | MT-06, ERD §6 |
| Role database | Pisahkan role migrasi (DDL) dan role aplikasi. Role aplikasi: INSERT/SELECT saja pada tabel append-only. Role DDL dimensi khusus untuk worker. | MC-06, DR-012 |
| Connection pool | Pool dibatasi per database tenant (ukuran maksimum dan *idle timeout*). Hitung total koneksi seluruh pool agar tidak melampaui `max_connections`. Cache rute tenant wajib diinvalidasi saat status atau rute berubah (mis. tenant di-*suspend* atau dipindah server), agar request tidak masuk ke rute lama. | MT-04, MT-05 |
| Worker | Antrean River di PostgreSQL (T5). Job: provisioning dimensi, ekspor, retry integrasi (sumber eksternal), repost stok, job terjadwal (amortisasi otomatis DOC-25 K2) (berurutan per kunci item+gudang+project). Retry terbatas, status gagal terlihat, idempotent. | NFR-009, NFR-OPS-05 |
| Backup/restore | Backup dan restore **per database tenant** secara mandiri (PITR atau `pg_restore`), plus backup `erp_master`. Uji restore berkala. Target RPO/RTO menunggu Q-014. | NFR-011, MT-10, ERD §6 |
| Observability | Log terstruktur (tenant, company, correlation ID, user), metric (latensi posting, backlog integrasi, job gagal), alert. Jangan log payload sensitif/secret. | NFR-010, NFR-013 |
| Keamanan | TLS, enkripsi at-rest (DB, object storage), secret di vault/env, path object storage memuat kode tenant. | NFR-010, MT-03 |
| Kapasitas | Jumlah database tenant per server PostgreSQL belum ditetapkan (QD-014). Pantau jumlah koneksi, ukuran database, dan durasi migrasi bertahap. | ERD §6 |
| Target performa | P95 baca ≤ 2 detik, posting sederhana ≤ 3 detik (target awal, belum SLA). | NFR-006 |

---

## 9. Urutan build yang disarankan

Usulan, dapat disesuaikan tim. Setiap milestone berakhir dengan demo ke Finance.

```mermaid
flowchart LR
    M0["M0 Fondasi<br/>repo, CI, erp_master,<br/>DB template, migrasi per DB tenant,<br/>tenant middleware, audit"] --> M1["M1 Akses dan setup<br/>user-role-scope,<br/>Initial Setup, Company,<br/>fiscal year, periode"]
    M1 --> M2["M2 Master data<br/>COA, Cost Center,<br/>tipe voucher, series"]
    M2 --> M3["M3 Voucher dan posting<br/>draft, validasi, posting,<br/>penomoran, pembulatan, GL"]
    M3 --> M4["M4 Kontrol<br/>approval + SoD,<br/>reversal, lampiran"]
    M3 --> M5["M5 Laporan<br/>GL, Trial Balance,<br/>Laba Rugi, Neraca,<br/>Arus Kas, ekspor"]
    M2 --> M6["M6 Dimensi<br/>definisi, provisioning DDL,<br/>filter, analisis dimensi"]
    M4 --> M7["M7 Penutupan<br/>checklist, close, reopen,<br/>saldo awal"]
    M5 --> M7
    M6 --> M7
    M3 --> M8["M8 Integrasi<br/>API sumber, idempotency,<br/>monitor, rekonsiliasi"]
    M1 --> M9["M9 Struktur organisasi<br/>ORG_UNIT, penugasan PT-Project,<br/>scope baca, template PT,<br/>parameter grup"]
    M9 --> M3
    M5 --> M10["M10 Laporan berjenjang<br/>dan Group Dashboard<br/>per node, porsi PT-Project,<br/>saldo per project"]
    M9 --> M10
    M3 --> M11["M11 Bank dan rekonsiliasi<br/>rekening, rekening koran,<br/>pencocokan, rekening bersama"]
    M9 --> M11
    M2 --> M12["M12 Master data operasional<br/>Item, UOM, pihak, harga,<br/>gudang, pengaturan per PT, impor"]
    M9 --> M12
    M12 --> M13["M13 Buku stok dan valuasi<br/>SLE, STOCK_BALANCE,<br/>rata-rata bergerak, Stock Entry,<br/>posting perpetual ke GL"]
    M3 --> M13
    M8 --> M13
    M13 --> M14["M14 Pembelian<br/>MR, PO dua tingkat, PR, PI,<br/>belanja langsung, retur"]
    GL --> M15["M15 Penjualan umum<br/>(setelah go-live)<br/>Quotation, SO, DN,<br/>batas kredit, retur"]
    M14 --> M16["M16 Opname, laporan inventory<br/>dan repost<br/>opname, saldo awal stok,<br/>nilai persediaan vs GL"]
    M14 --> M17["M17 SPK dan Voucher Pengeluaran<br/>Voucher Pengeluaran, non-PO: go-live<br/>SPK, opname progres, BAST:<br/>setelah go-live, diblokir (§11)"]
    M4 --> M17
    M12 --> M18["M18 Penjualan unit properti<br/>unit, booking, PPJB,<br/>jadwal bayar, pembatalan"]
    M4 --> M18
    M18 --> GL
    M7 --> M16
    M7 --> GL["Siap UAT"]
    M8 --> GL
    M10 --> GL
    M11 --> GL
    M16 --> GL
    M17 --> GL
```

M9 dikerjakan bersamaan dengan M1–M2, **sebelum** M3. Alasannya, dimensi project wajib, seimbang per project, dan scope baca mengubah validasi posting dan model akses sejak awal. Menambahkannya setelah posting jadi akan memaksa perombakan.

Kerangka multi-bahasa (kunci terjemahan, pemilih bahasa, katalog `LOCALE`, FD-42 P0) **usulan** dibangun sejak M0–M1 agar tidak ada teks UI yang perlu dibongkar belakangan; TRANSLATION dan `print_locale` (P1) setelah M12/M15.

M12–M17 (modul operasional) dimulai setelah M3 dan M8 stabil, karena setiap dokumen stok memposting voucher lewat FD-17. M13 (buku stok) wajib selesai sebelum M14 agar penerimaan dan pengeluaran memakai satu jalur posting stok (§6.6). M15 dikerjakan setelah go-live (DOC-25 K35).

| Milestone | Cakupan inti | Selesai bila |
|---|---|---|
| M0 | Kerangka aplikasi, CI/CD, `erp_master`, database template `erp_tenant_template`, runner migrasi, middleware tenant, audit writer, library pembulatan | Uji lintas tenant otomatis jalan di CI. Dua database tenant dapat dibuat dan dimigrasi. |
| M1 | FD-01, FD-02, FD-03, FD-19 | Initial setup terkunci setelah posting (simulasi). Periode bulanan otomatis dibuat. |
| M2 | FD-04, FD-05, FD-07 | Pratinjau nomor berikutnya benar untuk tiap pattern dan reset. |
| M3 | FD-08, FD-10 | Voucher manual bisa diposting. Nomor tanpa celah pada uji konkurensi. Contoh pembulatan AC-037b lulus. |
| M4 | FD-09, FD-11, FD-12. Persetujuan memakai modul workflow DOC-24 (DOC-25 K5): mesin dan alur bawaan dulu, lalu layar pengaturannya (FD-49, SCR-59; DOC-25 K73, K98) | SOD-01/SOD-02 ditolak. Reversal menghasilkan GL berlawanan dan relasi ke voucher asal. PO yang sudah diajukan tetap memakai batas lama setelah batasnya diubah; pengaju versi alur tidak dapat menyetujuinya (SOD-15). |
| M5 | FD-15, FD-16 | Trial Balance seimbang. Saldo akhir Arus Kas = kas dan bank di Neraca (FR-067). Drill-down sampai voucher. Total ekspor = tampilan. |
| M6 | FD-06 | Dimensi baru dipakai di voucher dan laporan **tanpa deploy** (NFR-016). |
| M7 | FD-13, FD-14 | Close menolak posting berikutnya. Saldo awal diposting sebagai OPENING. |
| M8 | FD-17, FD-18 | Retry tidak menggandakan GL. Rekonsiliasi menampilkan MISSING/MISMATCH. |
| M9 | FD-22, FD-23, FD-24 (FR-040–FR-042, FR-049, FR-052) | PT lintas BU dapat ditugaskan ke beberapa project. Voucher tidak seimbang per project ditolak (ACC-VAL-034). PT baru dari template langsung bisa posting. |
| M10 | FD-28, FD-29 (FR-043, FR-044, FR-053, FR-054) | Total setiap node = jumlah anaknya. Neraca seimbang di setiap node. Uji akses negatif scope BU/Project lulus (NFR-017). Dashboard SCR-35 menampilkan KPI dengan pembanding periode sebelumnya, Neraca YTD per tanggal, dan label laporan manajemen. |
| M11 | FD-25, FD-26, FD-27 (FR-045–FR-048, FR-050, FR-051) | Rekening bersama terpecah per project. Pemindahan antar-project tidak menjadi item rekonsiliasi. Tanda tangan ditolak bila ada UNMATCHED. SOD-08/09 mengikuti parameter. |
| M12 | FD-34 (FR-MD-001–005, FR-MD-007–009, FR-MD-013, FR-ST-001); SCR-40–SCR-45, SCR-56, SCR-57 | Item/Customer/Supplier grup dapat dibatasi ke PT (OPS-VAL-014). Pengaturan per PT (ITEM_DEFAULT, PARTY_ACCOUNT) unik per PT. Master terpakai tidak bisa dihapus, field kunci terkunci. Impor master melaporkan duplikasi. Nilai pengaturan dibaca project → PT → grup → bawaan, dan perubahan yang dijaga berlaku setelah disetujui orang kedua (DOC-25 K74). Server memeriksa hak ubah tiap pengaturan menurut pengelolanya dan cakupan project-nya, bukan menurut menu yang dibuka (DOC-25 K76). |
| M13 | FD-38, FD-40, FD-41 (FR-ST-002–007, FR-IN-001–005, FR-IN-012) | Stock Entry dan transfer project menghasilkan SLE + voucher dalam satu transaksi. **Nilai persediaan (Σ SLE) = saldo GL 1150 per PT/project** (DR-OPS-019). Uji konkurensi 50 pengeluaran paralel atas saldo 10 lulus (NFR-OPS-01). |
| M14 | FD-36, FD-37 (FR-PU-001–015); FD-48 (FR-PU-032, dua tab pertama; DOC-25 K72, K98) | **Three-way match PO–PR–PI**: qty PI ≤ qty diterima belum ditagih, rate dalam toleransi CFG-PU06 (OPS-VAL-020). PR membukukan D 1150 / K 2150; PI menutup 2150. Belanja langsung disetujui selain pembelanja (OPS-SOD-04). **Satu RAB aktif per PT per project** (DR-OPS-052); nilai SPK hanya berubah dengan alasan dan tercatat di audit (OPS-VAL-073). |
| M15 (**setelah go-live**, DOC-25 K35) | FD-35 (FR-SL-001–008, 010, 012–015). SI dan PE (FR-SL-009, 011) dibangun untuk go-live lewat FD-33 | **HPP dibukukan saat DN** (D 5120 / K 1150 pada rate berjalan); SI membukukan pendapatan 4130. Qty DN ≤ sisa SO (OPS-VAL-018). Batas kredit WARNED/BLOCKED sesuai CFG-SL03. |
| M16 | FD-39, FD-40 (FR-ST-009–011, FR-MD-006, FR-IN-006–011); SCR-54, SCR-55 | **Opname disetujui oleh pengguna berbeda dari penghitung** (OPS-SOD-05) dan selisih ke 5230. Saldo awal stok tidak ganda dengan saldo awal GL (BR-OPS-028). **Repost mundur tanggal konsisten**: hasil repost = hasil posting ulang berurutan, voucher penyesuaian idempotent, rekonsiliasi FR-IN-008 = 0. |
| M17 | FR-PU-016–031 (DOC-18), DOC-20 §4.6A dan §4.7C; FD-43 dan FD-44 untuk Voucher Pengeluaran dan Jenis Biaya (DOC-25 K96). FD dan layar SPK **belum ada** | **Voucher Pengeluaran dan Jenis Biaya** ikut go-live. Tabel dan layarnya boleh dibangun, karena tabel §4.7C sudah diputuskan tim proyek 31 Des 2026 (DOC-25 K94, K98) dan terbuka untuk koreksi Tech Lead. **Belum boleh dinyatakan selesai** sampai Accounting menyetujui jurnalnya, yaitu utang ke 2110 dan PPN tetap di PT pembayar (K20, K96). Sambil menunggu, pakai jurnal itu dan ambil akunnya dari peran akun. **SPK** (FR-PU-022–029) menyusul sebagai paket pertama setelah go-live (K66, K98) dan **diblokir** sampai atribut entitasnya di §4.6A baseline, FD dan layarnya ditulis, WFT-SPK dirancang (K5, K50), serta TA-06 dan OQ-WF-10 dijawab. Kriteria selesai yang sudah pasti: pembuat, pengetahu, verifikator, dan pengotorisasi voucher adalah orang berbeda (OPS-SOD-09); bagian yang dipindah tidak melebihi nilai biaya di tagihan; jenis biaya dengan nomor kontrak + periode yang sama ditolak (OPS-VAL-046); voucher non-PO dibuat `FINANCE_OFFICER` (DOC-25 K3). |
| M18 | FR-PROP-03, 09, 21–23, 25, 30, 31, 35, 42, 44 (DOC-25 K30, K39, K54, K71); US-PROP-01–10, DOC-20 §4.9; bergantung pada Payment Entry (FD-33); FD-45–FD-47, SCR-68–SCR-73 (DOC-25 K53) | Dua pengguna membooking unit yang sama: hanya satu berhasil (DR-OPS-038). Penerimaan sebelum PPJB masuk 2121, sesudahnya 2122. **Saldo per pembeli tanpa PPN = saldo GL 2121 + 2122.** Pembeli berjalan dimuat tanpa jurnal, uang lamanya tetap terbaca setelah hitung ulang, dan PPJB-nya tetap dijurnal bila ditandatangani setelah go-live (DR-OPS-074). PPN dipungut masuk 2130 (DR-OPS-060). Pembatalan menghitung potongan K19 dan melepas unit setelah disetujui. |

Kode akun pada tabel ini contoh usulan (aturan emas 22).

---

## 10. Tes minimum yang wajib ada

| Kategori | Skenario | Referensi |
|---|---|---|
| Isolasi tenant | User tenant A meminta ID voucher tenant B → ditolak, tanpa bocor data. Job tanpa konteks tenant → ditolak. | FR-001, NFR-001 |
| Isolasi Company | Voucher Company A memakai akun Company B → ditolak DB. | DR-002 |
| Pembulatan | 10,005 → 10,01 (HALF_UP) dan 10,00 (HALF_EVEN) pada presisi 2. Round-off otomatis di bawah batas, ditolak di atas batas. | AC-037b–AC-037c, RP-004 |
| Penomoran | 50 posting paralel pada series yang sama → nomor unik, berurutan, tanpa celah. Posting gagal tidak memakan nomor. | VN-001, VN-002 |
| Idempotensi | Posting/kirim ulang dengan key sama → satu POSTING_BATCH. Key sama payload beda → ACC-VAL-026. | FR-019, FR-035 |
| Atomik | Fault injection di tengah posting → tidak ada GL parsial. | NFR-004 |
| Append-only | UPDATE/DELETE pada GL_ENTRY oleh role aplikasi → gagal. | DR-012 |
| Periode | Posting ke periode CLOSED → ACC-VAL-003. Close dan posting bersamaan → salah satu menunggu, hasil konsisten. | DR-008 |
| Checklist tutup buku | Dokumen stok Draft di periode, repost valuasi Gagal, atau nilai persediaan ≠ GL 1150 → CL-09/CL-10/CL-11 FAIL sebagai peringatan, periode tetap dapat ditutup (DOC-25 K11). Saldo 2150/2155 lama → CL-12 FAIL, periode tetap dapat ditutup. Reopen tanpa alasan → ACC-VAL-022. | FD-14 |
| Dimensi | Tambah dimensi → PROVISIONED → dipakai di voucher, laporan, dan API. Dimensi wajib kosong → ACC-VAL-010. Filter RESTRICT → ACC-VAL-012. | FR-010–FR-012 |
| SoD | Pembuat menyetujui voucher sendiri → ACC-VAL-013. User DBO mengajukan MR/voucher → langkah persetujuan DBO otomatis disetujui, langkah berikutnya tetap menunggu; user non-DBO dengan role pengaju + APPROVER → ACC-VAL-013. Role DBO diberikan untuk PT → ACC-VAL-048. DBO membuka Voucher Pengeluaran project-nya → tombol Authorize tidak ada (DOC-25 K77). Riwayat approval mencatat role per langkah dan menandai persetujuan otomatis. | SOD-01, OPS-SOD-01, D-ORG-19 |
| Multi-bahasa | Trial Balance diekspor oleh user `id-ID` dan `en-US` dengan filter sama → semua angka dan kode identik, hanya judul/kolom berbeda. Ganti bahasa tidak mengubah data. Locale tidak aktif → ACC-VAL-041. Audit trail menyimpan kode pesan, dirender dalam bahasa pembaca. | FR-060–FR-062, R-42.5, BR-024 |
| Hak Payment Entry | Role tanpa `payment_entry.create` membuat Payment Entry lewat UI/API → ACC-VAL-014. Uji memakai matriks permission, bukan nama role (pelaku default `FINANCE_OFFICER`, OQ-FIN-08). | DOC-22 F-04, FSD §3.3 |
| Harga di bawah price list | `SALES_USER` submit SO dengan rate di bawah price list → Menunggu Persetujuan Harga. Pembuat SO menyetujui sendiri → ACC-VAL-013. | FR-SL-004, OPS-SOD-06 |
| Batas kredit | CFG-SL03 = Blokir dan eksposur melebihi batas → OPS-VAL-022 kecuali di-override pemegang `credit_limit.override` selain pembuat; Peringatan → peringatan lalu boleh lanjut. | FR-SL-005, OPS-SOD-07 |
| Retur penjualan | Qty retur melebihi qty kirim → OPS-VAL-034. Retur sah → stok masuk pada rate DN asal; bila SI ada, Credit Note merujuk SI asal. Refund atas SI lunas mengikuti uji Verifikasi pengeluaran. | FR-SL-012, AC-SL-012a/b |
| Bayar lebih dulu | Pelanggan membayar sebelum barang dikirim → penerimaan masuk uang muka 2123 (dan 2130 bila PT PKP), bukan piutang atau pendapatan. SI barang stok tanpa DN → OPS-VAL-025 walaupun sudah dibayar. DN lalu SI terbit → HPP dan pendapatan terbentuk, uang muka dialokasikan (DOC-25 K22). | AC-SL-006c, AC-SL-009c, FSD R-35.9 |
| Verifikasi pengeluaran | Payment Entry `PAY` uang muka, penggantian, atau refund yang belum diverifikasi → tidak dapat disetujui atau diposting (kode pesan belum ditetapkan). Pembuat memverifikasi Payment Entry sendiri → ACC-VAL-013. Pelunasan yang hanya dialokasikan ke PI terverifikasi → tidak perlu verifikasi ulang. | FSD R-33.7, SOD-10, AC-PU-013a–c |
| Laporan | Total Analisis Dimensi = Trial Balance untuk filter yang sama. | NFR-008 |
| Seimbang per project | Voucher dua project seimbang total tapi tidak per project → ACC-VAL-034. Pemindahan dana antar-project → akun Rekening antar-project nol di tingkat PT. | BR-017, DR-021 |
| Laporan berjenjang | Total BU = jumlah project = jumlah porsi PT–Project; total project = project itu sendiri + sub-project-nya. Neraca seimbang di setiap node. | FR-043 |
| Scope organisasi | Pengguna scope BU 2 meminta laporan BU 3, Organisasi, atau porsi PT di project BU lain lewat UI, API, ekspor → ditolak atau tidak terhitung. Mutasi rekening koran project lain tersamar. | FR-044, NFR-017 |
| Rekening bersama | Saldo rekening = Σ saldo per project. Baris bank tanpa rekening atau dengan project tak terdaftar → ACC-VAL-035. Saldo di bawah CFG-P04 → ACC-WARN-001. Negatif dengan CFG-P05 = Ya → ACC-VAL-037. | FR-045, FR-051 |
| Rekonsiliasi | Tanda tangan dengan baris UNMATCHED → ACC-VAL-038. SOD-08/SOD-09 aktif dan nonaktif sesuai CFG-P02/P03. | FR-046, FR-047 |
| Periode dashboard | Neraca YTD Januari–November = Neraca per 30 November (saldo per tanggal), bukan penjumlahan atau perkalian Neraca bulanan. KPI menampilkan pembanding periode sebelumnya. | FR-054, R-29.7 |
| Auto-match | Mutasi dan jurnal dengan nominal berbeda tidak pernah otomatis MATCHED, walaupun tanggal dan rekening sama. Nominal sama dengan selisih tanggal > 3 hari tetap UNMATCHED. 1:N/N:1 hanya bila total sama dan dikonfirmasi. | FR-055, R-29.3, R-29.4 |
| Aksi rekonsiliasi | Pengguna non-Treasury (BU, Project, Finance PT) memanggil impor, cocokkan, atau tanda tangan lewat UI atau API → ACC-VAL-014. | FR-053, R-29.2, BR-021 |
| Pasangan antar-PT | Transfer Rp 40 jt PT A1 → PT B1a menghasilkan dua voucher bertaut; piutang antar-PT PT A1 = utang antar-PT PT B1a. Fault injection pada voucher kedua → keduanya batal. Reversal satu → pasangannya ikut. | FR-056, DR-027 |
| Satu voucher satu PT | Voucher PT A1 memuat akun atau rekening bank PT B1a → ACC-VAL-039. | D-ORG-15 |
| Hierarki fleksibel | Project di bawah BU dan sub-project di bawah project sah; sub-project ter-rollup ke project induk dan seterusnya. Project di bawah ORG, BU di bawah Project, atau `unit_type` selain ORG/BU/PROJECT → ACC-VAL-040. | FR-040, DR-026 |
| Alur AR/AP | SI → Dr Piutang usaha / Cr Pendapatan + Cr PPN keluaran; PE melunasi piutang; baris bank tetap belum direkonsiliasi sampai Treasury mencocokkan. | FR-059 |
| Konkurensi stok | Dua (atau 50) DN/Stock Entry paralel mengeluarkan barang yang sama dari `C1A-UTAMA` project C1 atas saldo 10 → tepat 10 unit keluar, sisanya ditolak OPS-VAL-017; tidak ada deadlock. | NFR-OPS-01, aturan emas 17 |
| Stok negatif | CFG-ST02 = Tidak: DN 40 atas saldo 30 → OPS-VAL-017. Stock Entry mundur tanggal yang membuat saldo tanggal sesudahnya negatif → OPS-VAL-017. | FR-ST-011, DR-OPS-016 |
| Persetujuan opname | Penghitung menyetujui opname sendiri → ACC-VAL-013. Selisih tanpa alasan → OPS-VAL-032. CFG-ST08 diisi dan selisih melebihinya → perlu persetujuan tambahan `CONTROLLER` (DOC-25 A10, K77), berbeda dari penghitung, verifikator, dan penyetuju tingkat 1, sebelum SLE dan GL terbentuk. Penyetuju tingkat pertama = Manager Accounting `ACCOUNTING_MANAGER` (16 Des 2026, DOC-25 TA-07b); kepala gudang memverifikasi (`stock_reconciliation.verify`) dan tidak dapat menyetujui; verifikator = penyetuju → ditolak (OPS-SOD-05). | FR-ST-009, OPS-SOD-05 |
| Pembekuan dan saldo awal | Dokumen stok ke gudang yang dibekukan → OPS-VAL-032. Opening → D 1150 / K 3900; setelah cut-over saldo 3900 nol. | FR-ST-010, FSD R-39.4, R-39.7 |
| Transfer antar-PT | 10 PCS @ Rp 50.000 dari PT C1a ke PT C1b → dua dokumen bertaut; PT C1a D 1130 / K 1150 dan PT C1b D 1150 / K 2140 masing-masing Rp 500.000, seimbang per PT dan per project; tanpa approval PT lawan (D-ORG-18). Fault injection pada sisi kedua → keduanya batal. | FR-ST-007, DR-OPS-023 |
| Repost mundur tanggal | PR bertanggal 3 Des disisipkan setelah DN 5 Des → STOCK_REPOST_REQUEST dibuat, rate DN dihitung ulang, voucher penyesuaian 5120/1150 diposting sekali (dijalankan ulang tetap satu); mundur ke periode CLOSED, atau lebih dari CFG-ST07 hari tanpa `stock.backdate` → ditolak. | FR-IN-006, DR-OPS-018 |
| Pembatalan dokumen stok | Cancel DN → SLE pembalik (`reverses_stock_ledger_entry_id`) dan voucher reversal; SLE asal dan GL asal tidak berubah; STOCK_BALANCE dan saldo 1150 kembali seperti sebelum DN. UPDATE/DELETE kolom fakta SLE oleh role aplikasi → gagal. | DR-OPS-014, NFR-OPS-09 |
| Atomik dan idempotent stok | Fault injection setelah SLE ditulis → tidak ada SLE/GL tersisa. Submit sama 3× → satu SLE dan satu voucher. | NFR-OPS-02, NFR-OPS-03 |
| Satu dokumen satu PT | DN PT C1a dengan gudang `C1B-UTAMA` (PT C1b) → OPS-VAL-007. | FR-SL-003, D-OPS-08 |
| Nilai persediaan vs GL | Setelah seluruh dokumen uji POSTED dan repost selesai, Σ SLE = saldo GL 1150 per PT, akun, dan project. | FR-IN-008, DR-OPS-019 |

UAT Test Scripts formal **ditunda**. Gunakan `User-Story-dan-Kriteria-Uji_DOC-03.md` sebagai acuan tes otomatis.

---

## 11. Keputusan terbuka yang memblokir build

Diperbarui 17 Des 2026 dari audit arsitektur dan DOC-25 §7. Kolom "Memblokir" menunjuk milestone §9.

### 11.1 Di luar go-live (jangan dibangun untuk go-live)

Diputuskan 16 Des 2026 (DOC-25 K1): pencatatan dan setoran PPh/BPJS oleh sistem (utang dicatat jurnal manual, setoran lewat non-PO; sejak 28 Des 2026 potongan PPh kontraktor dicatat di Payment Entry, DOC-25 K48), Master Kontrak (go-live memakai field teks nomor kontrak + periode), ~~modul unit properti/PPJB/jadwal angsuran~~ (ikut go-live sejak 25 Des 2026, DOC-25 K30), register aset tetap dan penyusutan otomatis (saldo awal aset diimpor sebagai saldo GL, penyusutan dijurnal manual).

Diputuskan 19 Des 2026 (DOC-25 K29): sampai go-live hanya Finance & Accounting, Procurement, Sales, dan Inventory untuk Isykariman, ditambah penjualan unit properti sejak 25 Des 2026 (DOC-25 K30, M18). Dari modul properti, yang belum boleh dibangun adalah Skema Produk, lahan dan site plan, RAB rinci, SPK, HPP per unit, dan serah terima. Jangan membangun core khusus fitur produk untuk lini bisnis lain sebelum go-live: aktivasi modul per tenant dan paket langganan, master karyawan terpisah dari user login, model kontak umum untuk lead dan member, modul Project (tugas, timesheet, progres), aplikasi POS, modul HR/payroll, CRM, dan manufaktur. Core platform dan core bisnis yang dipakai keempat modul tetap dibangun sesuai §9. Tidak ikut ditunda: `CONTACT` pelanggan dan pemasok, project sebagai `ORG_UNIT` dan dimensi wajib, kontrol RAB per project (DOC-25 K21), dan integrasi di DOC-01 §10. Semua aturan emas tetap berlaku, termasuk aturan 11 (seimbang per project). Biaya menambah core produk setelah go-live ditekan oleh aturan yang sudah ada: batas modul (DOC-17 P1), aturan emas 20 dan 22.

Diputuskan 26 Des 2026 (DOC-25 K35): **Sales umum (toko/barang) tidak dibangun untuk go-live**: FD-35, SCR-46–SCR-48, FR-SL kecuali 009 dan 011, CFG-SL, dan WFT-06 (M15). Tabel SA-16 tetap dibuat lewat migrasi dan dibiarkan kosong, karena `sales_invoice_item`, `payment_schedule`, dan `payment_entry_reference` punya kunci asing opsional ke sana. Transfer antar-PT (FR-ST-007, P1) tetap memakai `DELIVERY_NOTE`. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

### 11.2 Arsitektur dan model data

| ID | Pertanyaan | Memblokir | Pemilik |
|---|---|---|---|
| DOC-25 K5, K50 | Modul workflow dipilih, dan `WORKFLOW_*` sudah masuk ERD DOC-06 §5.4A (28 Des 2026). Batas nilai disimpan di versi alur (K73, 29 Des 2026). Tabelnya diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Tech Lead (K98). Sisa: rancangan WFT-SPK | M4, M14, M16, M17 | System Analyst + Engineering Lead |
| DOC-25 K20 | Jurnal alokasi antar-PT dibentuk saat **otorisasi voucher** (17 Des 2026). Kolom posting sudah ada (DOC-20 §4.7C), dan setiap voucher menunjuk satu Purchase Invoice. Sisa: Accounting menyetujui utang dicatat ke 2110 | M17 | System Analyst + Accounting |
| DOC-25 K2 | Amortisasi biaya dibayar di muka otomatis: FR, entitas jadwal amortisasi, dan job terjadwal belum dirancang | Setelah M7 (belum ada milestone) | System Analyst |
| QD-014 | Target jumlah tenant per database dan strategi bila terlampaui | M0 (kapasitas) | Platform |
| QD-009 | Master apa saja yang boleh jadi referensi dimensi | M6 | Finance + Data Owner |
| GAP-01 | ~~Jurnal penutup akhir tahun~~ **Dirancang 30 Des 2026** (DOC-25 K78, FR-066 P1). Ikut go-live: kolom tabelnya (DR-035) dan rumus Laba Rugi serta Neraca (R-15.4, R-15.5). Layar **Tutup Tahun** menyusul | Kolom sebelum 15 Januari 2027; rumus di M5; layar sebelum Desember 2027 | System Analyst, Tech Lead |
| BREQ-028 | ~~Laporan arus kas aktual~~ **Dirancang 30 Des 2026** (DOC-25 K79, FR-067 P0): metode langsung, FD-15 R-15.6–R-15.14. Kolom `account.cash_flow_line` (DR-036); isinya dari workshop COA (TA-51) | Kolom sebelum 15 Januari 2027; laporan di M5 dan M10 | System Analyst, Tech Lead |
| — | Format rekening koran per bank (CSV dulu, D-ORG-09) dan ketersediaan virtual account per project | M11 | Treasury Grup + Engineering |
| Q-014 | RPO/RTO, retensi | DevOps | Platform/Security |
| DOC-25 K22 | Pelanggan membayar sebelum barang dikirim: uang muka, pendapatan saat barang dikirim, PPN saat uang diterima (**diputuskan** 17 Des 2026, OQ-FIN-35 ditutup). Penanda PKP di Company sudah ada di DOC-06 0.9.11 (DOC-25 K68). Baris pajak pada `PAYMENT_ENTRY` sudah dirancang untuk uang pembeli unit (DOC-20 DR-OPS-060, DOC-25 K71). Sisa: pembalikan PPN saat uang muka dialokasikan ke faktur, dibutuhkan bersama FR-SL-006, yang tetap P1 dan ditunda (DOC-25 K24). Saat go-live uang muka penjualan barang dicatat lewat voucher jurnal; uang muka penjualan unit memakai Payment Entry (DOC-25 K30) | Tidak memblokir go-live | System Analyst |
| FR-064 | **Perlu konfirmasi.** Daftar master yang punya nama alternatif per bahasa (TRANSLATION, P1) | P1 setelah M12 | Finance |
| DOC-22 F-08, F-09, F-10, F-12 | Format cetak/email (F-08); hak rekening dan parameter grup = Finance, ikuti FSD §3.3 (F-09 ditutup 17 Des 2026); kode layar laporan operasional (F-10/GAP-11); matriks E.3 vs FSD §3.3 (F-12, ikuti FSD) | M11, M15, M16 | Product Owner + Finance |

### 11.3 Alur dan aturan proses

| ID | Pertanyaan | Memblokir | Pemilik |
|---|---|---|---|
| OQ-FIN-10 / OQ-WF-04 | Penyetuju voucher = Finance (17 Des 2026, DOC-25 K6). Batas nilai dan nama orang adalah isian CFG-H01 | Tidak memblokir | Finance |
| DOC-25 K9 | Pembatalan dokumen yang sudah disetujui: pembuat mengajukan dengan alasan, penyetuju terakhir menyetujui (17 Des 2026). Terapkan di setiap template WFT (DOC-24 §7.1, BR-WF-09) | M14, M15 | System Analyst |
| OQ-FIN-26 / WF-GAP-07 | Pengganti penyetuju (delegasi), recall, SLA | P1 | Finance + Management |
| DOC-25 K7 | Penyetuju departemen: `DEPT_SUPERVISOR` lalu `DEPT_MANAGER` untuk HO (17 Des 2026). Kedua role sudah masuk matriks hak akses (29 Des 2026). Basis scope Cost Center sudah ada di `WORKFLOW_TRANSITION.scope_basis` (DOC-06 §5.4A) dan diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Tech Lead (K98). Tidak ada sisa | — | System Analyst |
| OQ-WF-10 | Persetujuan SPK paralel atau berurutan (**menunggu Procurement**, belum boleh dibangun; DOC-25 K95) | M17 | Procurement + Finance |
| TA-06 | Retensi dan DP SPK kontraktor masih ditanyakan. Booking fee sudah dijawab: dikembalikan dengan potongan (17 Des 2026, DOC-25 K19) | M17 | Finance + Accounting |
| TA-09 / HD-07 | Daftar jenis biaya non-PO dan Master Jenis Biaya (FR-PU-031). Tabelnya sudah ada (DOC-25 K94), dan daftar awalnya dipakai (K98). Sisa: koreksi dan contoh bukti dari Finance; tidak memblokir | M17 | Finance + Accounting |
| HD-10 | **Dirancang 28 Des 2026** (DOC-25 K47, DOC-20 §4.6B). Tabelnya diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Tech Lead (K98). Layarnya di DOC-09 FD-48 (29 Des 2026, K72). Semula: entitas anggaran untuk peringatan FR-PU-030 belum dirancang. Level kontrol sudah diputuskan: project per kategori pekerjaan (17 Des 2026, DOC-25 K21, TA-12 ditutup). Angkanya **diketik per kategori, bukan diimpor** (29 Des 2026, K72, mengubah K21). Melebihi RAB wajib disertai alasan, jadi entitasnya perlu tempat untuk alasan dan angka kelebihan (26 Des 2026, K34) | M14 | System Analyst |
| ~~DOC-25 K1~~ | **Ditutup 31 Des 2026** (DOC-25 K94, K96). Nomor kontrak dirapikan ke `contract_no_key` sebelum dibandingkan (OPS-VAL-046), dan nomor yang hanya mirip diperingatkan (OPS-VAL-052) | — | System Analyst |
| TA-18 / HD-11 | Model kas kecil per cabang (imprest, plafon, sub-akun) | M11 | Finance |
| TA-04 | Batas selisih pelunasan yang boleh dihapus tanpa approval = isian CFG-B13 | Tidak memblokir | Finance |
| TA-07a | Nilai CFG-ST08 (ambang eskalasi selisih opname). Dikosongkan dulu dan diisi setelah opname pertama; sampai diisi, cukup Manager Accounting (DOC-25 K93, K98) | Tidak memblokir | Accounting |
| — | ~~`STOCK_RECONCILIATION` belum punya kolom `verified_by` / `approved_by`~~ **Ditutup** (DOC-25 K50): pemeriksa dan penyetuju dibaca dari WORKFLOW_ACTION_LOG, tidak disalin ke dokumen (DOC-20 DR-OPS-055) | — | System Analyst |
| TA-10 / HD-01, TA-11 / HD-02 | **Diputuskan tim proyek 31 Des 2026** (DOC-25 K98), terbuka untuk koreksi. Field wajib master vendor dibedakan menurut badan usaha, perorangan, dan kontraktor; yang kurang hanya diperingatkan (K91). Kode material memakai nomor urut, misalnya `MAT-000123` (K80) | Tidak memblokir (M12) | Procurement + Accounting |
| OQ-FIN-05, OQ-FIN-07 | Pembagian Finance HO vs cabang; pemicu dan jurnal pengakuan pendapatan | M6, M15 | Finance + Accounting |

### 11.4 Data yang dibutuhkan (tidak memblokir kode)

| ID | Data | Untuk | Pemilik |
|---|---|---|---|
| TA-01 | Kode dan nama akun final (workshop COA) | Data seed M2, uji | Finance + Accounting |
| TA-13 | Daftar resmi PT, cabang, dan pemetaan sumber data | Data M9, migrasi | Manajemen |
| OQ-FIN-21 | Konsolidasi formal antar-PT (eliminasi). Saat go-live cukup laporan gabungan manajemen (**diputuskan** 17 Des 2026, DOC-25 K23). Sisa: apakah ada PT induk yang mengendalikan PT lain | Pasca go-live | Management |

**Ditutup 11–17 Des 2026 dan tidak lagi memblokir:** OQ-WF-01, OQ-WF-07, OQ-WF-09, OQ-WF-11, OQ-PRC-08, OQ-PRC-12–15, OQ-FIN-11 (batas jam), OQ-FIN-14, OQ-FIN-21, OQ-FIN-25, OQ-FIN-35, TA-12, TA-14, TA-17, TA-24 (DOC-25 K5–K23), OQ-OPS-11 (NPWP 16 digit, NITKU 22 digit), OQ-FIN-08 (Payment Entry oleh `FINANCE_OFFICER`, diverifikasi Accounting), OQ-FIN-34 (DBO yang mengajukan otomatis disetujui pada langkah DBO), OQ-FIN-02 (Gym BU tersendiri), keputusan DOC-25 §5.1 (A1–A11, B2–B9, K1–K4). Penyedia cloud dan MFA: lihat §3.3.

Butir DOC-23 yang belum ditutup masih **discovery** dan belum mengubah baseline. Jangan bangun usulan DOC-23 sebelum disetujui.

Sudah ditutup 7 Des 2026 dan **tidak lagi memblokir**: stack (T1, diganti 20 Des 2026), PostgreSQL/AD-007 (T2), worker (T5), QD-008 (T6, saldo sinkron), QD-012 (uuid), QD-015/VN-007 (series REVERSAL), OQ-IKG-02/03/05/06/08/10/11, OQ-OPS-01–10 dan 12–22, QD-OPS-01–16, D-OPS-DM-01–14. FDD-01–FDD-12 berlaku sesuai usulan FSD §2.3 (dapat dikonfigurasi bila memungkinkan).

Keputusan struktur organisasi D-ORG-01–D-ORG-19 dan D-OPS-01–10 sudah final dan tidak memblokir. Rinciannya ada di `Struktur-Organisasi_DOC-13.md` dan DOC-19 §1. Ditutup 8–9 Des 2026: DOC-22 F-01–F-07 dan F-11, multi-bahasa FR-060–FR-063 (P0), COA tunggal (FIN-G-13), nama legal PT Gym.

Bila sebuah keputusan belum ada saat dibutuhkan, implementasikan usulan default yang tertulis di dokumen, buat agar dapat dikonfigurasi bila memungkinkan, dan catat di PR.

---

## 12. Definition of Done per fitur

- [ ] Perilaku sesuai FD terkait dan acceptance criteria user story.
- [ ] Permission dicek di server. Uji negatif (403) ada.
- [ ] Pesan error memakai kode ACC-VAL (atau OPS-VAL untuk modul operasional) yang sesuai, menyebut baris/field.
- [ ] Aksi sensitif menulis AUDIT_EVENT dalam transaksi yang sama.
- [ ] Uji lintas tenant dan lintas Company untuk endpoint baru.
- [ ] Nominal memakai tipe desimal dan library pembulatan bersama.
- [ ] Migrasi berjalan di ≥ 2 database tenant (dengan dan tanpa kolom dimensi).
- [ ] Log memuat tenant, company, correlation ID, tanpa data sensitif.
- [ ] Label dan pesan baru punya kunci terjemahan `en-US` dan `id-ID` (FD-42).
- [ ] Dokumen terkait diperbarui bila perilaku berbeda dari spesifikasi. Bila ERD berubah, bangun ulang `ERD-Viewer.html`, kedua file `.drawio`, dan Peta Arsitektur (Register §5).

---

## 13. Cara bertanya dan mengubah spesifikasi

1. Cek dulu dokumen sumber lewat ID (FR, FD, DR, VN, RP, ACC-VAL).
2. Bila tidak jelas atau bertentangan, catat sebagai pertanyaan dengan ID terkait dan kirim ke System Analyst / Functional Consultant.
3. Jangan mengubah aturan bisnis di kode tanpa persetujuan. Perubahan disepakati dulu, lalu dokumen diperbarui (riwayat perubahan), baru kode.

| Peran | Nama | Untuk |
|---|---|---|
| Product Owner | *Belum ditetapkan* | Prioritas, cakupan |
| System Analyst / Functional Consultant | *Belum ditetapkan* | Aturan bisnis, spesifikasi |
| Finance Key User | *Belum ditetapkan* | Validasi perilaku akuntansi |
| Engineering Lead | *Belum ditetapkan* | Keputusan teknis |

---

## 14. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | Versi awal handover untuk tim Fullstack Engineering. |
| 0.1.1 | 30 November 2026 | Penomoran ID diagram mengikuti System-Diagrams v0.2 (SD dan SWL bergeser +1). Istilah "modul operasional ERP" diseragamkan. Label ACC-VAL di diagram dibuat deskriptif. Kamus istilah ditambah. |
| 0.2 | 1 Desember 2026 | Struktur organisasi berjenjang: keputusan D-ORG di §3.2, aturan emas 11–12, peta modul baru, milestone M9–M11, tes minimum baru, kamus istilah. Sumber diperbarui ke versi dokumen terbaru. |
| 0.3 | 2 Desember 2026 | Keputusan D-ORG-10 (monolith custom, ERPNext/Odoo sebagai acuan perilaku, modul Sales/Purchase/Item di core yang sama) dan D-ORG-11 (dashboard). Peta modul Dashboard Konsol Grup (SCR-35, FD-29, FR-053–FR-055). M10 mencakup dashboard. Tes minimum periode dashboard, auto-match, dan aksi rekonsiliasi non-Treasury. |
| 0.4 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP: keputusan D-ORG-12–D-ORG-15 di §3.2; aturan emas 13–14 (satu voucher satu PT, antar-PT selalu berpasangan); peta modul jurnal antar-PT (FD-30), penjelajah COA (SCR-04, FD-31), Template Jurnal (SCR-36, FD-32), Faktur/Payment Entry (SCR-37–SCR-39, FD-33); tes minimum pasangan antar-PT, ACC-VAL-039, hierarki fleksibel, alur AR/AP; keputusan terbuka OQ-IKG-01–06. Istilah BDO diganti Sub BU. |
| 0.4.1 | 3 Desember 2026 | Rujukan sumber diperbarui (Mockup v0.6, Alignment v1.1, bagan struktur REF-03). Keputusan terbuka struktur: OQ-IKG-01/04 ditutup, OQ-IKG-07–09 ditambahkan. |
| 0.4.2 | 3 Desember 2026 | OQ-IKG-09 ditutup (PT–Project many-to-many dikonfirmasi); rujukan Mockup v0.7 dan Alignment v1.2. |
| 0.5 | 5 Desember 2026 | Keputusan D-ORG-16 di §3.2 (tingkat Sub BU dihapus, `unit_type` = ORG/BU/PROJECT, DR-026 baru, tanpa role `SUB_BU_CONTROLLER`); catatan di D-ORG-12. Kamus istilah, tes minimum laporan berjenjang, aksi rekonsiliasi, dan hierarki fleksibel disesuaikan. Keputusan terbuka: OQ-IKG-07 ditutup, OQ-IKG-10/11 ditambahkan. Rujukan sumber diperbarui. |
| 0.5.1 | 5 Desember 2026 | Rujukan sumber: bagan struktur v3, ERD-Viewer.html, Workbook v0.4.1, Alignment v1.3.1. Tabel keputusan terbuka §11 yang terputus diperbaiki. |
| 0.6 | 7 Desember 2026 | Penerapan usulan 7 Des 2026: §1 dan §3.2 menambah D-ORG-17, D-ORG-18, D-OPS-01–10, dan baseline teknis T1–T7; §3.3 hanya menyisakan penyedia cloud, IAM yang ada, dan Q-014. Aturan emas 15–19 (SLE append-only, posting stok atomik/idempotent, lock item+gudang+project, amend dokumen SUBMITTED, OPS-VAL-007). Peta modul operasional (DOC-20, SCR-40–SCR-57, FD-34–FD-41, FR DOC-18). §6.6 posting dokumen stok dan repost asinkron. Milestone M12–M16, tes minimum modul operasional. §11 hanya butir tanpa nilai usulan (QD-008, AD-007, OQ-IKG-05/06 ditutup; OQ-OPS-11 ditambahkan). Sumber diperbarui ke versi 7 Des 2026 termasuk DOC-18/19/20. |
| 0.7 | 9 Desember 2026 | Sumber diperbarui ke versi 9 Des 2026 (BRD 0.8.3, FSD 0.8.4, ERD 0.7, DOC-20 0.2.1, DOC-22 0.3.2, DOC-23 0.4, DOC-13 1.5.2). §0 urutan baca DOC-22 dan DOC-23, peta dokumen FD-01–FD-42 dan ACC-VAL-001–041. §1–§2 multi-bahasa, Approval Inbox, DBO, Locale. §3.2 D-ORG-13 ditegaskan (COA tunggal), D-ORG-19, DOC-22, FD-42. §3.3 header tabel ganda dihapus; OQ-FIN-08 (Perlu konfirmasi), OQ-FIN-34 (Ditahan), OQ-FIN-02. Aturan emas 20 (tanpa teks UI di kode) dan 21 (SoD per user). Peta modul bahasa, Approval Inbox, SCR-58. Catatan frontend bahasa dan riwayat approval. Tes minimum SoD DBO, multi-bahasa, hak Payment Entry. §11 header ganda dihapus; butir OQ-FIN dan DOC-22 F-08–F-12 ditambahkan. DoD: kunci terjemahan dan rebuild ERD-Viewer/drawio/Peta. |
| 0.7.1 | 10 Desember 2026 | AC-037 diperjelas: AC-037b (contoh pembulatan, §9 M3) dan AC-037b–AC-037c (§10 tes pembulatan dan round-off). Baris Sumber diberi keterangan "Versi per 9 Des 2026". Nomor versi dihapus dari rujukan mockup (§3.2 D-ORG-11) dan DOC-13 (§11) sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.8 | 11 Desember 2026 | D-ORG-19, aturan emas 21, tabel uji M4, §11, dan butir OQ-FIN-34 diselaraskan: pengecualian DBO ditetapkan 11 Des 2026 (DOC-14 §3.31). |
| 0.8.1 | 11 Desember 2026 | §11: OQ-FIN-35 (pengakuan pendapatan SI sebelum DN) Ditahan (DOC-14 §3.34). |
| 0.8.2 | 12 Desember 2026 | Pelaku Payment Entry ditetapkan; OQ-FIN-08 sebagian terjawab. |
| 0.8.3 | 12 Desember 2026 | OQ-FIN-08 ditutup; uji verifikasi pengeluaran. |
| 0.8.4 | 12 Desember 2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| 0.8.5 | 13 Desember 2026 | Skenario uji verifikasi pengeluaran. |
| 0.8.6 | 13 Desember 2026 | Skenario uji penjualan: harga, kredit, retur, bayar lebih dulu. |
| 0.8.7 | 13 Desember 2026 | Skenario uji opname. |
| 0.8.8 | 14 Desember 2026 | Skenario uji checklist tutup buku. |
| 0.8.9 | 15 Desember 2026 | Hasil meeting Procurement (DOC-26): M14 mencakup SPK dan Voucher Pengeluaran; baris peta modul usulan entitas baru (FR-PU-016–030). |
| 0.8.10 | 16 Desember 2026 | Uji persetujuan opname: penyetuju Manager Accounting; OQ-OPS-11 ditutup (DOC-25 §5). |
| 0.8.11 | 16 Desember 2026 | Uji opname: role ACCOUNTING_MANAGER dan verifikasi kepala gudang (DOC-25 TA-07b). |
| 0.8.12 | 16 Desember 2026 | OQ-FIN-05: cabang = dimensi (audit 16 Des 2026). |
| 0.9 | 17 Desember 2026 | Audit arsitektur sebelum rilis ke tim developer: sumber merujuk DOC-14; urutan baca DOC-17, DOC-18–20, DOC-25, DOC-24 (usulan); kamus kode akun, dimensi standar, role kunci; Payroll dihapus dari cakupan; urutan lock aturan emas 17 diselaraskan dengan DOC-17/DOC-20; pengecualian alokasi Voucher lintas PT (aturan 13, 19, D-OPS-08); aturan emas 22 (jangan hardcode kode akun); format kunci idempotensi dan sifat sinkron integrasi in-process (§6.4); §6.7 otorisasi Voucher lintas PT; M14 dipisah, M17 SPK dan Voucher Pengeluaran; §11 disusun ulang (di luar go-live, arsitektur, alur, data; butir tertutup dipindah). |
| 0.9.1 | 17 Desember 2026 | Aturan emas 15 (lapisan FIFO bukan append-only); SCR-26 P1; batas mundur tanggal CFG-ST07; urutan lock §6.2; QD-013 dihapus dari §11 karena sudah ditetapkan (DOC-14 §3.68). |
| 0.10 | 17 Desember 2026 | §11 disusun ulang dari jawaban 17 Des; modul workflow dipilih; §6.7 jurnal alokasi saat otorisasi; tes checklist tutup buku; role kunci (DOC-14 §3.70). |
| 0.10.1 | 17 Desember 2026 | §11: OQ-FIN-35, OQ-FIN-21, TA-12, TA-24 ditutup; sisa PPN uang muka; tes bayar lebih dulu (DOC-14 §3.71). |
| 0.10.2 | 17 Desember 2026 | §11: uang muka pelanggan ditunda, tidak memblokir go-live (DOC-14 §3.72). |
| 0.10.3 | 18 Desember 2026 | §2 dimensi standar dan §11 HD-08 ditutup: cabang = sub-project (DOC-25 K27; DOC-14 §3.77). |
| 0.10.4 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). §1, §2 Locale, §3.1 diagram, §3.2 (D-02 diganti, T1, T2, T5, T7, FD-42), aturan emas 1–2, §6.1, §5 peta modul, §6.2 diagram, §6.3, §6.4, §6.6, §8 (provisioning, migrasi, pool, backup, kapasitas), M0, checklist PR. |
| 0.10.5 | 19 Desember 2026 | §11.1: lingkup sampai go-live hanya F&A, Procurement, Sales, Inventory; core fitur produk lini bisnis lain tidak dibangun sebelum go-live (DOC-25 K29; DOC-14 §3.80). |
| 0.10.6 | 25 Desember 2026 | Penjualan unit properti masuk go-live: §5 peta modul, §9 M18, §11.1, §11.2 (DOC-25 K30; DOC-14 §3.82). |
| 0.10.7 | 26 Desember 2026 | HD-10: alasan wajib saat melebihi RAB (DOC-25 K34; DOC-14 §3.84). |
| 0.10.8 | 26 Desember 2026 | §5 peta modul, §9 M15 (diagram dan tabel), §11.1: Sales umum setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.10.9 | 28 Desember 2026 | HD-10: entitas RAB dirancang (DOC-25 K47; DOC-14 §3.97). |
| 0.10.10 | 28 Desember 2026 | §11: potongan PPh kontraktor dicatat di Payment Entry (DOC-25 K48; DOC-14 §3.98). |
| 0.10.11 | 28 Desember 2026 | §5, §11: tabel persetujuan (DOC-25 K50; DOC-14 §3.100). |
| 0.11 | 28 Desember 2026 | §1, §3.2, §3.3, §8: stack Go, login aplikasi, dan River menggantikan NestJS, Keycloak, dan pg-boss (DOC-25 K51; DOC-14 §3.101). |
| 0.11.1 | 28 Desember 2026 | §6 dan M18: FD dan layar penjualan unit (DOC-25 K53; DOC-14 §3.103). |
| 0.11.2 | 28 Desember 2026 | M18: FR-PROP-35, FR-PROP-42, dan US-PROP-01–10 (DOC-25 K54; DOC-14 §3.104). |
| 0.11.3 | 29 Desember 2026 | §0.1: letak file di folder baru; status DOC-24 di header disamakan dengan §0.1 (DOC-14 §3.110). |
| 0.11.4 | 29 Desember 2026 | §11 K22: penanda PKP di Company sudah dirancang (DOC-25 K68; DOC-14 §3.124). |
| 0.11.5 | 29 Desember 2026 | M18: FR-PROP-44; §11 K22: baris PPN di Payment Entry sudah dirancang (DOC-25 K71; DOC-14 §3.127). |
| 0.11.6 | 29 Desember 2026 | M14: FR-PU-032 dan FD-48 (layar anggaran RAB); HD-10 (DOC-25 K72; DOC-14 §3.128). |
| 0.11.7 | 29 Desember 2026 | M4: mesin dan alur bawaan dulu, layar SCR-59 (FD-49) menyusul; §11 K5, K7 (DOC-25 K73; DOC-14 §3.129). |
| 0.11.8 | 30 Desember 2026 | §Pemetaan data: SETTING_DEFINITION dan SETTING_VALUE; M12: pengaturan operasional (DOC-25 K74; DOC-14 §3.130). |
| 0.11.9 | 30 Desember 2026 | §Pemetaan data: TAX_TEMPLATE dan TAX_RATE; FR-MD-014, FR-PU-034 (DOC-25 K75; DOC-14 §3.131). |
| 0.11.10 | 30 Desember 2026 | M12: hak ubah pengaturan diperiksa per pengelola (DOC-25 K76; DOC-14 §3.132). |
| 0.11.11 | 30 Desember 2026 | Role DBO `BU_APPROVER`: istilah, role kunci, D-ORG-19, uji SoD dan opname (DOC-25 K77; DOC-14 §3.133). |
| 0.11.12 | 30 Desember 2026 | GAP-01 ditutup: tutup tahun dan jurnal penutup, FR-066; rumus Neraca dan Laba Rugi ikut go-live (DOC-25 K78; DOC-14 §3.134). |
| 0.11.13 | 30 Desember 2026 | BREQ-028 dirancang: laporan arus kas, FR-067, dibangun di M5 dan M10 (DOC-25 K79; DOC-14 §3.135). |
| 0.11.14 | 30 Desember 2026 | §11: pembagian sqlc dan GORM dipakai sementara (DOC-25 K80; DOC-14 §3.136). |
| 0.11.15 | 31 Desember 2026 | T4 dan §3.3: rancangan tabel login dua langkah (DOC-25 K84; DOC-14 §3.140). |
| 0.11.16 | 31 Desember 2026 | Parameter grup dan empat kebijakan PT disimpan di SETTING_DEFINITION dan SETTING_VALUE; tabel GROUP_PARAMETER dihapus (DOC-25 K93; DOC-14 §3.150). |
| 0.11.17 | 31 Desember 2026 | Tabel Voucher Pengeluaran dan Jenis Biaya sudah ada di draf SQL: pemetaan data, §6.7, M17, §11 (DOC-25 K94; DOC-14 §3.151). |
| 0.11.18 | 31 Desember 2026 | §11 OQ-WF-10: urutan persetujuan SPK menunggu Procurement (DOC-25 K95; DOC-14 §3.152). |
| 0.11.19 | 31 Desember 2026 | Layar Voucher Pengeluaran dan Jenis Biaya sudah dirancang (FD-43, FD-44): §1, pemetaan data, §6.7, M17 (DOC-25 K96; DOC-14 §3.153). |
| 0.11.20 | 31 Desember 2026 | M18: memuat pembeli berjalan (DOC-25 K97; DOC-14 §3.154). |
| 0.11.21 | 31 Desember 2026 | T1, T5, kode akun, login dua langkah, dan penerapan stack mengikuti K98; MIGRATION_FAILED dibaca dari `migration_status`; aturan simpan baris sebelum mengajukan (DOC-25 K98; DOC-14 §3.155). |
| 0.11.22 | 31 Desember 2026 | Nama PT legal Gym diganti nama dummy PT A1 (GYM); data asli dimuat sesuai fasenya (DOC-14 §3.156). |
| 0.11.23 | 31 Desember 2026 | M17 dipisah: Voucher Pengeluaran dan Jenis Biaya boleh dibangun, SPK setelah go-live; §6.7; §11: HD-10, TA-09, TA-10, TA-11, kolom penyetuju opname; syarat selesai voucher (K20); K1 dan K7 ditutup; TA-07a; tabel persetujuan (DOC-14 §3.157). |
