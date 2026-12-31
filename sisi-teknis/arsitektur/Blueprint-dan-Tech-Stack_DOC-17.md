# Solution Blueprint dan Rekomendasi Tech Stack

## ERP Accounting Multi-PT untuk Organisasi Berjenjang (ISYKARIMAN GROUP)

| Atribut | Nilai |
|---|---|
| Status | Draft. T2, T3, T6, T7 **Ditetapkan sebagai baseline 7 Des 2026**; T1, T4, T5 **diganti keputusan stack 20 Des 2026** (Go, login aplikasi, River; DOC-25 K51). Semuanya dapat ditinjau TSE; butir lain berstatus **Usulan** atau **Perlu konfirmasi** sesuai penanda di setiap bagian |
| Versi | 0.6.5 |
| Tanggal | 31 Desember 2026 |
| Penyusun | System Analyst |
| Pembaca | Technical Solution Engineer, Tech Lead, Engineering Manager, tim developer (4 fullstack, §8.3) |
| Sumber | Daftar dan versi terkini: lihat DOC-14 §1. Sumber utama: [DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md), [DOC-09](../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md), [DOC-12](Panduan-Engineering_DOC-12.md), [DOC-13](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/acuan/kebutuhan/Struktur-Organisasi_DOC-13.md), [DOC-16](../acuan/mockup/Penyelarasan-Mockup_DOC-16.md), DOC-18–DOC-26 (modul operasional, master data, ERD operasional, glosarium, peta menu, review Finance, rancangan workflow, telaah gap wadah, notulen Procurement 15 Des 2026), `Mockup-Organisasi-dan-Accounting.html`, `ERD-Viewer.html`. Bagan struktur `isykariman_org_structure_v3.png` (folder `reference/`) **tidak ada di repositori ini**; minta ke System Analyst |

> Dokumen ini menjawab dua pertanyaan: **(1) apakah struktur organisasi ISYKARIMAN GROUP bisa diwujudkan dalam satu sistem ERP**, dan **(2) blueprint serta teknologi apa yang diperlukan**. Detail fungsional, model data, dan aturan tetap ada di dokumen sumber. Dokumen ini adalah ringkasan arsitektur untuk mengambil keputusan teknis.
>
> Penanda: **Ditetapkan** = sudah diputuskan stakeholder. **Ditetapkan (baseline 7 Des 2026)** = keputusan teknis T1–T7 yang dipakai sebagai acuan build dan dapat ditinjau Technical Solution Engineer (TSE); T1, T4, dan T5 memakai ketetapan 20 Des 2026 (DOC-25 K51). **Rekomendasi** = usulan System Analyst, perlu keputusan tim teknis. **Usulan** = rancangan yang belum disetujui; jangan dibangun sebagai aturan final. **Perlu konfirmasi** = informasi atau keputusan bisnis belum ada.
>
> **Kode akun.** Semua kode akun di dokumen ini (mis. 1112.nn, 1130, 1150, 1170, 1190, 2140, 2150, 5120, 5230) adalah **kode usulan / contoh** sampai workshop COA (DOC-25 TA-01). Kode program **tidak boleh** menulis kode akun secara tetap; akun diambil menurut perannya: `COMPANY_DEFAULT_ACCOUNT` (DOC-06), default Item Group, dan default gudang (urutan FR-IN-005). Lihat prinsip P8 (§4.2).
>
> **Kode K pada dokumen ini.** K1–K11 di §2 adalah kebutuhan arsitektur milik dokumen ini. Keputusan lingkup DOC-25 (K1–K23) selalu ditulis dengan awalan dokumennya, mis. "DOC-25 K1".

---

## 1. Ringkasan

| Pertanyaan | Jawaban |
|---|---|
| Apakah bisa? | **Ya.** Kebutuhannya adalah pola standar ERP multi-company: banyak badan hukum (PT) dalam satu grup, dengan struktur manajemen (BU, Project, sub-project) yang memotong lintas PT. ERPNext dan Odoo menyelesaikannya dengan *Company* + dimensi analitik. Oracle dan SAP memakai *balancing segment* atau *document splitting*. |
| Bukti | Mockup sudah menjalankan model ini dengan **data contoh (mockup)** struktur ISYKARIMAN: 7 BU, 22 project (12 project dan 10 sub-project), 17 PT, dan 22 pasangan PT–Project many-to-many. Angka ini bukan data resmi: daftar resmi PT masih ditunggu (DOC-25 TA-13), dan Gym adalah BU tersendiri (OQ-FIN-02, 12 Des 2026). Mockup mengikuti D-ORG-16: tanpa tingkat Sub BU, pengelompokan dicatat di nama project. Uji otomatis menunjukkan neraca seimbang di setiap tingkat, 17 rekening terekonsiliasi, dan saldo antar-PT selalu cocok. |
| Pendekatan data | **PT = Company** (tag wajib di header voucher), **Project = dimensi wajib per baris**, **BU diturunkan** dari posisi project di pohon organisasi. **Cabang = sub-project** di bawah project (DOC-25 K27); Cost Center dimensi opsional (rincian §3.1). Satu COA untuk seluruh grup. Semua PT dalam satu database. |
| Arsitektur | **Modular monolith** (Ditetapkan, D-ORG-10). Modul Accounting dan modul operasional (Master data operasional, Sales, Purchase, Stock/Gudang, Inventory) ada di satu aplikasi dan satu database PostgreSQL. |
| Modul operasional | **Master data operasional** (item, UOM, pelanggan, pemasok, harga, gudang; DOC-19), **Sales** (penjualan unit properti; Quotation, SO, DN, dan retur barang setelah go-live, DOC-25 K35), **Purchase** (MR, SQ, PO dua tingkat persetujuan, Purchase Receipt, belanja langsung, pengeluaran non-PO FR-PU-031; ditambah **usulan** SPK + addendum, Opname Progres, BAST, Verifikasi Vendor, Voucher Pengeluaran + alokasi multi-PT dari meeting 15 Des 2026), **Stock** (Stock Entry, transfer project, transfer antar-PT), **Inventory** (valuasi rata-rata bergerak per item + gudang + project, opname, repost, laporan). Kebutuhan di DOC-18, model data di DOC-20 (SA-12–SA-19; entitas procurement baru di DOC-20 §4.6A masih **Usulan**, belum baseline, **Perlu konfirmasi** sebelum DDL). Dokumen operasional memposting voucher GL perpetual otomatis (BR-OPS-012). |
| Tech stack | **Ditetapkan (stack 20 Des 2026, DOC-25 K51):** backend Go (Gin, sqlc, GORM), frontend React + TypeScript + Vite, di atas PostgreSQL. Pilihan 7 Des 2026 (NestJS + Kysely) dan alternatifnya disimpan sebagai riwayat (§7.2). |
| Keputusan teknis | Tujuh keputusan T1–T7 di §11 **ditetapkan sebagai baseline** (7 Des 2026), dengan T1, T4, dan T5 diganti 20 Des 2026; dapat ditinjau TSE. Pilihan teknis yang masih terbuka beserta batas waktunya ada di §11.1. |
| Belum final (jangan dibangun sebagai aturan final) | Rancangan rinci modul workflow DOC-24 (modulnya sudah dipilih 17 Des 2026, DOC-25 K5; `WORKFLOW_*` masuk ERD DOC-06 §5.4A sejak 28 Des 2026, dan tabelnya diputuskan tim proyek 31 Des 2026, K98, terbuka untuk koreksi Tech Lead); entitas procurement DOC-20 §4.6A; seluruh kode akun (workshop COA, DOC-25 TA-01); FR dan entitas jadwal amortisasi otomatis (DOC-25 K2). |

---

## 2. Kebutuhan yang membentuk arsitektur

Hanya kebutuhan yang berpengaruh ke arsitektur. Daftar lengkap ada di SRS dan FSD.

| No | Kebutuhan | Sumber | Konsekuensi teknis |
|---|---|---|---|
| K1 | Setiap PT adalah badan hukum: buku seimbang, periode, penomoran, rekening bank, dan laporan pajak sendiri | D-ORG-01 | PT dimodelkan sebagai Company. Semua tabel pembukuan memakai `company_id` dengan FK komposit. |
| K2 | Struktur manajemen Organisasi → BU → Project → sub-project; pengelompokan setara Sub BU dicatat di nama project (`<Sub BU> - <Project>`) | D-ORG-12, D-ORG-16 | Pohon `ORG_UNIT` + *closure table* untuk agregasi cepat ke semua leluhur. |
| K3 | Satu project dikelola beberapa PT, satu PT dipakai beberapa project, termasuk lintas BU | A-ORG-05 (dikonfirmasi 3 Des 2026) | Tabel relasi `PT_PROJECT_ASSIGNMENT` many-to-many dengan masa berlaku. |
| K4 | Satu COA untuk seluruh grup, bisa difilter per PT, per project, per unit bisnis, per cabang | D-ORG-13, DOC-25 A4 | Master akun tunggal; laporan memotong GL dengan `company_id` × `project` × node organisasi × dimensi (Cost Center). Unit Bisnis = node BU dan cabang = sub-project di pohon organisasi (DOC-25 K14, K27). |
| K5 | Transaksi antar-PT selalu berpasangan dan saldo piutang = utang antar-PT | D-ORG-15 | Posting dua voucher dalam satu transaksi DB, saling bertaut. |
| K6 | Satu rekening bank boleh dipakai beberapa project; rekonsiliasi terpusat di Treasury Grup | D-ORG-02, D-ORG-03 | Baris bank wajib membawa rekening + project; modul rekonsiliasi dengan pencocokan otomatis 1:1 dan 1:N. |
| K7 | Akses berjenjang: tingkat atas melihat ke bawah, tidak sebaliknya | FR-044, NFR-017 | Filter scope di query layer untuk layar, API, ekspor, dan job (*deny-by-default*). |
| K8 | Perilaku akuntansi mengikuti ERPNext/Odoo, tetapi aplikasi dibangun sendiri | D-ORG-10 | Tidak memakai framework Frappe/Odoo. Perilaku dijadikan acuan uji. |
| K9 | Platform ERP multi-tenant | D-02, DOC-25 K28 | ~~Satu database, satu schema per tenant.~~ **Diganti 19 Des 2026 (DOC-25 K28)**: satu database per tenant + `erp_master`. ISYKARIMAN GROUP = satu tenant. |
| K10 | Dimensi akuntansi dapat ditambah admin tanpa deploy. Dimensi standar: Project (wajib) dan Cost Center; cabang = sub-project (DOC-25 K27); daftar dikunci sebelum go-live | NFR-016, D-01, DOC-25 A4 | DDL saat runtime oleh worker; form dan laporan dibangun dari metadata. Menghapus dimensi atau menjadikannya wajib setelah ada transaksi berdampak ke histori (FR-013), sehingga dimensi standar disiapkan sebelum posting pertama. |
| K11 | Uang tidak boleh memakai floating-point; GL tidak dapat diubah | MC-03, DR-012 | `numeric(24,6)`, nominal dikirim sebagai string; tabel GL append-only. |

---

## 3. Pemetaan organisasi ke sistem

### 3.1 Tiga sumbu yang dipisahkan

```mermaid
flowchart TB
    subgraph T["Tenant: ISYKARIMAN GROUP (satu schema PostgreSQL)"]
        direction TB
        subgraph H["Sumbu manajemen: pohon ORG_UNIT"]
            ORG["Organisasi"] --> BU["Bisnis Unit<br/>(mockup: BU 1–7)"]
            BU --> PRJ["Project<br/>mis. Sub BU 2.1 - Project C1"]
            PRJ --> SUB["Sub-project"]
        end
        subgraph L["Sumbu hukum: Company"]
            PT["PT A1 … PT H2c (mockup: 17 PT)<br/>buku besar, periode, penomoran,<br/>rekening bank, pajak"]
        end
        subgraph C["Sumbu akun: COA tunggal grup"]
            COA["1000 Aset … 5000 Beban (kode usulan)<br/>1112.nn satu akun per rekening"]
        end
        PT <-->|"PT_PROJECT_ASSIGNMENT<br/>many-to-many"| PRJ
        GL[("GL_ENTRY<br/>company_id + account + project<br/>+ cabang (wajib) + cost center<br/>+ unit bisnis + dimensi lain")]
        PT --> GL
        PRJ --> GL
        COA --> GL
    end
```

| Konsep bisnis | Objek sistem | Catatan |
|---|---|---|
| ISYKARIMAN GROUP | Tenant + `ORG_UNIT` tipe ORG | Satu schema database |
| Bisnis Unit | `ORG_UNIT` tipe BU | Unit manajemen, tidak punya buku besar. BU diturunkan dari posisi project di pohon, tidak diinput di baris jurnal. Gym adalah BU tersendiri (OQ-FIN-02) |
| Project, sub-project | `ORG_UNIT` tipe PROJECT | Dimensi wajib di setiap baris jurnal. Kelompok bekas Sub BU hanya bagian nama project (D-ORG-16). Sub-project dipakai sebagai cabang (DOC-25 K27) |
| PT | `COMPANY` | Badan hukum, buku besar sendiri |
| PT bekerja di project | `PT_PROJECT_ASSIGNMENT` | Many-to-many, dengan tanggal berlaku |
| Akun | `ACCOUNT` (COA grup tunggal) | Disalin ke PT baru lewat template PT |
| Rekening bank | `BANK_ACCOUNT` | Milik satu PT, boleh dipakai beberapa project |
| Cabang | Sub-project di bawah project (`ORG_UNIT` tipe PROJECT), dengan label tampilan "Cabang" (DOC-25 K27) | Bukan dimensi atau master tersendiri; hanya project yang punya cabang memakainya. Cabang menjadi Company hanya bila berbadan hukum sendiri (B4). Laporan, PT, dan pembatasan akses mengikuti project. Label tampilan per node: **Usulan** |
| Unit Bisnis | Bukan dimensi (DOC-25 K27) | Memakai node BU di `ORG_UNIT` (17 Des 2026, DOC-25 K14), tanpa master tersendiri. Nilainya diturunkan dari project, bukan diinput ulang (**Usulan**) |
| Cost center / dimensi lain | `COST_CENTER`, `DIMENSION_DEFINITION` | Tag tambahan per baris, dapat dikonfigurasi; wajib/opsional diatur per akun (DOC-25 A4); daftar dimensi dan master rujukannya di CFG-F01 dan CFG-F03 |

### 3.2 Bagaimana satu transaksi "terlihat" di semua tingkat

Contoh: PT B1b membayar biaya Rp 10 jt untuk Project A1.

1. Voucher dibuat di **PT B1b** (header). Baris beban ditandai **Project A1**.
2. Saat posting, setiap baris GL menyimpan `company_id = PT B1b`, `project = Project A1`, akun, dan dimensi lain.
3. Laporan membaca baris yang sama dari sudut berbeda:

| Sudut pandang | Filter | Hasil |
|---|---|---|
| Buku resmi PT B1b (pajak) | `company_id = PT B1b` | Termasuk, bersama transaksi PT B1b di Project B1 |
| Project A1 | `project = A1` | Termasuk, bersama transaksi PT A1 dan PT B1a di A1 |
| Bisnis Unit 1 | `project ∈ turunan(BU 1)` | Termasuk |
| Bisnis Unit 2 | `project ∈ turunan(BU 2)` | **Tidak** termasuk, walaupun PT B1b juga bekerja di BU 2 |
| Grup | semua | Termasuk satu kali |

Karena satu baris GL hanya punya satu project, dan setiap project hanya punya satu induk, **tidak ada angka ganda** di tingkat mana pun.

### 3.3 Query inti laporan berjenjang

```sql
-- Saldo per akun untuk satu node organisasi, opsional dipersempit ke satu PT
SELECT g.account_id,
       SUM(g.debit - g.credit) AS saldo
FROM   gl_entry g
JOIN   org_unit_closure c ON c.descendant_id = g.project
WHERE  c.ancestor_id = :node_id                     -- BU / Project / sub-project
  AND  (:company_id IS NULL OR g.company_id = :company_id)
  AND  g.posting_date BETWEEN :date_from AND :date_to
  AND  g.project = ANY(:scope_projects)             -- filter hak akses (K7)
GROUP  BY g.account_id;
```

Untuk performa, laporan membaca tabel ringkasan `ACCOUNT_BALANCE` (grain: company × akun × periode × project × cost center), bukan `GL_ENTRY` mentah (§5.3). Laporan per cabang dan Unit Bisnis memakai project beserta turunannya, jadi ikut grain ini (DOC-25 K27); dimensi lain dihitung dari `GL_ENTRY` dengan indeks kolom dimensi.

---

## 4. Blueprint arsitektur

### 4.1 Arsitektur logis

```mermaid
flowchart TB
    subgraph Client["Klien"]
        WEB["Web App (SPA)<br/>form dari metadata, grid voucher,<br/>pohon organisasi, dashboard"]
    end
    subgraph Edge["Edge"]
        LB["Load balancer / reverse proxy<br/>TLS, rate limit"]
    end
    subgraph App["Aplikasi monolith modular (stateless, ≥ 2 instance)"]
        API["API layer (REST/JSON + OpenAPI)<br/>validasi input, error ACC-VAL"]
        AUTH["Login dan sesi aplikasi (T4)<br/>akun dan sesi di erp_master,<br/>sandi Argon2id, cookie HttpOnly"]
        CTX["Tenant context + AuthZ<br/>rute tenant dari erp_master, koneksi DB tenant,<br/>RBAC, scope ORG_UNIT, SoD"]
        subgraph Mods["Modul domain"]
            M1["Platform<br/>tenant, user, role, audit"]
            M2["Organisasi<br/>ORG_UNIT, closure,<br/>penugasan PT–Project"]
            M3["Accounting core<br/>COA, dimensi, voucher,<br/>posting, periode, antar-PT"]
            M4["AR / AP<br/>Sales Invoice, Purchase Invoice,<br/>Payment Entry"]
            M5["Bank dan rekonsiliasi"]
            M6["Laporan dan Dashboard"]
            M7["Master data operasional · Sales ·<br/>Purchase · Stock · Inventory<br/>(modul operasional ERP, DOC-18)"]
            WF["Workflow (DOC-24)<br/>state, transisi, Approval Inbox<br/>dipilih 17 Des 2026"]
        end
        INB["Integration inbox<br/>hanya untuk sumber eksternal (masa depan):<br/>idempotency, karantina, retry"]
        OUT["Outbox<br/>hanya notifikasi"]
    end
    subgraph Async["Proses latar"]
        WRK["Worker River (T5)<br/>DDL dimensi, ekspor, impor rekening koran,<br/>auto-match, repost valuasi stok, notifikasi;<br/>job terjadwal (cron): amortisasi biaya dibayar di muka"]
    end
    EXT["Sumber eksternal<br/>(masa depan)"]
    subgraph Data["Data"]
        PGB["Connection pooler<br/>pool per database"]
        PG[("PostgreSQL primary<br/>erp_master + DB tenant_x")]
        PGR[("Read replica<br/>laporan berat")]
        OBJ[("Object storage<br/>lampiran, ekspor, rekening koran")]
    end
    WEB --> LB --> API
    API --> AUTH --> CTX --> Mods
    M7 -->|"FD-17 in-process, sinkron,<br/>satu transaksi DB"| M3
    EXT -.-> INB --> M3
    M4 --> M3
    M5 --> M3
    WF -.->|"bila disetujui"| M3
    WF -.-> M7
    Mods -->|"ditulis dalam transaksi"| OUT
    OUT -.-> WRK
    Mods --> PGB --> PG
    M6 --> PGR
    WRK --> PGB
    WRK --> OBJ
    Mods --> OBJ
    PG -. replikasi .-> PGR
```

Catatan diagram (17 Des 2026):

- **Integrasi in-process (FD-17).** Modul operasional memanggil jalur posting Accounting secara **sinkron, dalam transaksi DB yang sama** dengan dokumen operasional. Gagal = seluruh transaksi di-rollback dan pemanggil menerima error ACC-VAL; tidak ada retry lewat inbox. Integration inbox, karantina, dan retry hanya untuk sumber **eksternal** di masa depan. Outbox hanya dipakai untuk notifikasi. Aturan lengkap di §6.1.
- **Workflow (DOC-24)** dipilih untuk go-live pada 17 Des 2026 (OQ-WF-01 ditutup, DOC-25 K5): satu modul (`WORKFLOW_*`, template WFT) untuk voucher dan dokumen operasional, dan alurnya dapat diatur ulang. Tabel persetujuan lama sudah dihapus dari ERD. Impor saldo awal ikut (WFT-16), Stock Entry tidak (OQ-WF-02 ditutup 28 Des 2026, DOC-25 K50). Layanan persetujuan tetap diakses lewat satu antarmuka (**Rekomendasi**).

### 4.2 Prinsip arsitektur

| No | Prinsip | Alasan |
|---|---|---|
| P1 | **Modular monolith**: satu deployable, modul dipisah tegas (folder, antarmuka publik, larangan akses tabel modul lain secara langsung). | Ditetapkan D-ORG-10. Transaksi lintas modul (mis. posting faktur → GL) cukup satu transaksi DB, tanpa distributed transaction. Bisa dipecah jadi layanan terpisah nanti bila perlu. |
| P2 | **PostgreSQL adalah sumber kebenaran**; konsistensi akuntansi dijaga juga oleh constraint DB, bukan hanya kode. | FK komposit `(company_id, id)`, exclusion constraint untuk masa berlaku, role DB append-only untuk GL. |
| P3 | **Satu jalur posting** untuk semua sumber (manual, AR/AP, Sales, Purchase, Inventory, impor). | Validasi dan penomoran seragam (Handover §6.2). |
| P4 | **Metadata-driven** untuk dimensi: form, filter, API, ekspor dibangun dari definisi dimensi. | Dimensi baru tanpa deploy (NFR-016). |
| P5 | **Stateless app**, pekerjaan berat di worker. | Skala horizontal; posting tetap sinkron dan cepat. |
| P6 | **Laporan dari tabel ringkasan + read replica**. | Dashboard grup tidak membebani transaksi harian. |
| P7 | **Keamanan di server**, *deny-by-default*; audit di transaksi yang sama. | NFR-002, NFR-003, NFR-017. |
| P8 | **Akun dari peran, bukan kode.** Jalur posting mengambil akun lewat peran (`COMPANY_DEFAULT_ACCOUNT`, default Item Group, default gudang; FR-IN-005), tidak pernah dari kode akun yang ditulis di program. | Seluruh kode akun masih usulan sampai workshop COA (DOC-25 TA-01) dan COA dapat diubah Accounting tanpa deploy (FR-008). |

### 4.3 Peta modul dan tanggung jawab

| Modul | Tanggung jawab | Milestone (Handover §9) |
|---|---|---|
| Platform | Tenant provisioning dari `erp_tenant_template`, migrasi per database tenant, user/role/scope, audit, notifikasi | M0, M1 |
| Organisasi | Pohon ORG_UNIT + closure, penugasan PT–Project, template PT, parameter grup | M9 |
| Accounting core | COA, cost center, dimensi (DDL runtime; dimensi standar Project dan Cost Center; cabang = sub-project, DOC-25 K27), tipe voucher, penomoran, voucher, approval, posting, reversal, periode, saldo awal, jurnal antar-PT, template jurnal | M2–M4, M6, M7 |
| Workflow (DOC-24) | Definisi workflow per jenis dokumen (state, transisi, role + scope, syarat), Approval Inbox (SCR-13), delegasi, riwayat keputusan; tabel `WORKFLOW_*` dan template WFT. SoD tetap ditegakkan layanan domain | M4. Dipilih 17 Des 2026 (DOC-25 K5); menggantikan tabel persetujuan lama (K50) |
| AR / AP | Sales Invoice, Purchase Invoice, Payment Entry; mewarisi PT dan project (termasuk cabang) dari dokumen. Payment Entry dibuat `FINANCE_OFFICER` (12 Des 2026, OQ-FIN-08) dan diverifikasi `ACCOUNTANT` sebelum dibayar (SOD-10, FSD R-33.7) | FD-33 (milik Accounting, D-OPS-07; OQ-IKG-06 ditutup). FD-33 tidak punya milestone sendiri di DOC-12 §9; **Usulan** ditempatkan di Fase 4 dan diperluas di M14/M15 (§10) |
| Bank dan rekonsiliasi | Rekening, impor rekening koran (CSV dulu), auto-match ± hari, 1:N, tanda tangan Treasury Grup (penyiap ≠ penanda tangan) | M11 |
| Laporan dan Dashboard | GL, Neraca Saldo, Laba Rugi, Neraca per node × PT, penjelajah COA, dashboard konsol, ekspor | M5, M10 |
| Master data operasional | Item, Item Group, UOM + konversi, pelanggan, pemasok, akun pihak, Price List/Item Price, syarat bayar, template pajak, gudang; master grup + anak per PT; impor master (DOC-19, DOC-20 SA-12–SA-15) | M12 |
| Stock / Inventory | Buku stok (STOCK_LEDGER_ENTRY, STOCK_BALANCE, STOCK_VALUATION_LAYER) dengan kunci item + gudang + project; Stock Entry, transfer project (akun antar-project, contoh 1190), transfer antar-PT berpasangan (D-OPS-09); valuasi rata-rata bergerak; opname (Stock Reconciliation; disetujui `ACCOUNTING_MANAGER` setelah verifikasi kepala gudang, DOC-25 A10); repost asinkron; laporan stok dan nilai persediaan vs GL akun persediaan (contoh 1150) (DOC-18 FR-ST/FR-IN, DOC-20 SA-19) | M13, M16 |
| Purchase | Material Request (disetujui PM), Supplier Quotation, Purchase Order (persetujuan dua tingkat: SPV Procurement, lalu Kepala Procurement bila ≥ CFG-PU10; FR-PU-006), Purchase Receipt (contoh D 1150 / K 2150), retur, belanja langsung, pengeluaran non-PO satu kategori dengan Jenis Biaya (FR-PU-031). **Usulan** dari meeting 15 Des 2026 (DOC-20 §4.6A, belum baseline, **Perlu konfirmasi** sebelum DDL): SPK (`SERVICE_CONTRACT`) + addendum, Opname Progres (`PROGRESS_OPNAME`), BAST (`HANDOVER_CERTIFICATE`), Verifikasi Vendor (`VENDOR_VERIFICATION`), Voucher Pengeluaran (`DISBURSEMENT_VOUCHER` + `_ALLOCATION`, alokasi multi-PT BR-OPS-031) (DOC-18 FR-PU-001–031, DOC-20 SA-17) | M14 (FR-PU-001–015); M17 untuk SPK, Voucher Pengeluaran, dan non-PO (FR-PU-016–031), **diblokir** sampai butir DOC-12 §11 bertanda M17 diputuskan |
| Sales | Quotation, Sales Order, Delivery Note (contoh HPP 5120 / persediaan 1150), retur, batas kredit (DOC-18 FR-SL, DOC-20 SA-16) | M15 (setelah go-live, DOC-25 K35) |
| Integrasi dokumen operasional ke GL | Dokumen operasional memanggil jalur posting yang sama secara in-process, sinkron, dalam satu transaksi DB (P3, §6.1) dan memposting voucher GL otomatis tanpa approval voucher (BR-OPS-012); SI/PI/PE tetap milik Accounting (D-OPS-07) | M13–M15, M17 |
| Integrasi | Kontrak FD-17, idempotensi (§6.1), monitor, rekonsiliasi sumber–GL; inbox, karantina, dan retry hanya untuk sumber eksternal | M8 |

---

## 5. Blueprint data

### 5.1 Strategi multi-tenant

| Lapisan | Isi |
|---|---|
| Database `erp_master` | Metadata platform saja: `TENANTS` (status, `schema_version`), `TENANT_DB_ROUTES`, `TENANT_DOMAINS`, `PROVISIONING_AND_MIGRATION_LOGS`, versi katalog global, admin platform, sesi akses dukungan, audit platform, karantina integrasi. Tanpa tabel bisnis (MT-01) |
| Database `tenant_<kode>_db` | Semua data satu grup: Company, ORG_UNIT, COA, voucher, GL, bank, laporan, ditambah salinan katalog global (`CURRENCY`, `LOCALE`, `PERMISSION`, `SYSTEM_MODULE`, MT-09). Schema standar yang sama untuk semua tenant; tabel tanpa `tenant_id` (MT-02, MT-03) |
| Konteks | Setiap request/job mengambil rute dan status `ACTIVE` dari `erp_master` (atau cache tervalidasi), lalu membuka koneksi ke database tenant dengan kredensial khusus tenant. Pool koneksi dibatasi per database (MT-04, MT-05; §12.1 butir 2). Tenant ditentukan dari sesi login dan keanggotaan akun di `erp_master` (§9.1) |
| Database template tenant | Tenant baru dibuat dengan menyalin `erp_tenant_template`; migrasi dijalankan dulu di template, lalu bertahap ke database tenant `ACTIVE` (MT-06). Kolom dimensi standar yang wajib sejak hari pertama (Project, yang juga memuat cabang, DOC-25 K27) sebaiknya ada di template, bukan menunggu DDL runtime (**Usulan**) |

### 5.2 Entitas inti untuk struktur organisasi

```mermaid
erDiagram
    COMPANY ||--o{ PT_PROJECT_ASSIGNMENT : "bekerja di"
    ORG_UNIT ||--o{ PT_PROJECT_ASSIGNMENT : "dikelola"
    ORG_UNIT ||--o{ ORG_UNIT : "induk"
    ORG_UNIT ||--o{ ORG_UNIT_CLOSURE : "leluhur/turunan"
    COMPANY ||--o{ VOUCHER : "pemilik"
    VOUCHER ||--|{ VOUCHER_LINE : "baris"
    VOUCHER ||--o| VOUCHER : "pasangan antar-PT"
    VOUCHER_LINE }o--|| ACCOUNT : "akun"
    VOUCHER_LINE }o--|| ORG_UNIT : "project"
    VOUCHER ||--|{ GL_ENTRY : "posting"
    COMPANY ||--o{ BANK_ACCOUNT : "pemilik"
    BANK_ACCOUNT ||--o{ BANK_STATEMENT_LINE : "mutasi"
    BANK_STATEMENT_LINE }o--o{ GL_ENTRY : "dicocokkan"
```

Model lengkap: ERD §5 dan SA-10/SA-11.

### 5.3 Volume dan performa

| Area | Rancangan |
|---|---|
| `GL_ENTRY` | Append-only. Indeks `(company_id, posting_date)`, `(project, account_id)`; laporan per cabang memakai indeks project (DOC-25 K27). Partisi per tahun buku bila volume besar (**Perlu konfirmasi** volume transaksi per bulan, §11.1). Indeks baru pada tabel berpartisi: §12.1 butir 1. |
| `ACCOUNT_BALANCE` | Ringkasan per company × akun × periode × project × cost center. **Diperbarui sinkron di transaksi posting** (T6, Ditetapkan baseline 7 Des 2026; menutup QD-008). **Perlu konfirmasi:** apakah Cabang (dimensi wajib) masuk grain; menambah Cabang memperbesar tabel tetapi mempercepat laporan per cabang. Risiko baris panas (rekening bank, akun persediaan per project): §12.1 butir 6. |
| `ORG_UNIT_CLOSURE` | Diperbarui saat struktur berubah (jarang). Memungkinkan agregasi semua tingkat dengan satu join. |
| Laporan berat dan dashboard | Dibaca dari read replica; batas lag dan pembacaan "baru diposting" di §12.1 butir 3. Ekspor besar lewat job worker. |
| Target awal | P95 baca ≤ 2 detik, posting sederhana ≤ 3 detik (NFR-006). |

### 5.4 Data modul operasional (DOC-20)

Model data modul operasional melanjutkan area subjek ERD Accounting sebagai **SA-12–SA-20** di database tenant yang sama (tanpa kolom `tenant_id`, DR-OPS-001). Detail entitas, aturan DR-OPS-001–042, dan keputusan D-OPS-DM-01–15 ada di DOC-20.

| Area | Isi | Grain |
|---|---|---|
| SA-12 Master barang dan satuan | UOM, ITEM, ITEM_GROUP, BATCH, SERIAL_NO, dll. | Grup + anak per PT |
| SA-13 Pihak | CUSTOMER, SUPPLIER, PARTY_ACCOUNT (`party_type` + tepat satu FK `customer_id`/`supplier_id`), alamat, kontak | Grup + anak per PT |
| SA-14 Harga, syarat bayar, pajak | PRICE_LIST, ITEM_PRICE, PAYMENT_TERMS_TEMPLATE, TAX_TEMPLATE | Grup + anak per PT |
| SA-15 Gudang dan master stok | WAREHOUSE (mis. `C1A-UTAMA` milik PT C1a), STOCK_ENTRY_TYPE, ITEM_REORDER | Per PT + grup |
| SA-16 Penjualan | QUOTATION, SALES_ORDER, DELIVERY_NOTE | Per PT |
| SA-17 Pembelian | MATERIAL_REQUEST, SUPPLIER_QUOTATION, PURCHASE_ORDER, PURCHASE_RECEIPT | Per PT |
| SA-17 usulan (DOC-20 §4.6A, 15 Des 2026) | SERVICE_CONTRACT (SPK), SERVICE_CONTRACT_ADDENDUM, PROGRESS_OPNAME, HANDOVER_CERTIFICATE (BAST), VENDOR_VERIFICATION, DISBURSEMENT_VOUCHER (Voucher Pengeluaran), DISBURSEMENT_VOUCHER_ALLOCATION. Status **Usulan, belum baseline**; nama, kardinalitas, dan atribut **Perlu konfirmasi sebelum DDL**. Master Jenis Biaya untuk kategori non-PO (FR-PU-031) belum dimodelkan (DOC-25 HD-07) | Per PT; baris alokasi Voucher Pengeluaran boleh lintas PT (BR-OPS-031) |
| SA-18 Dokumen Accounting | SALES_INVOICE, PURCHASE_INVOICE, PAYMENT_ENTRY (milik Accounting, D-OPS-07) | Per PT |
| SA-19 Buku stok dan valuasi | STOCK_ENTRY, STOCK_RECONCILIATION, STOCK_LEDGER_ENTRY (SLE), STOCK_BALANCE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST | Per PT |
| SA-20 Penjualan unit properti (25 Des 2026, DOC-25 K30; struktur **Usulan**) | UNIT_TYPE, PROPERTY_UNIT, PROJECT_SALES_APPROVAL, PROPERTY_SALE, PAYMENT_PROOF, SALE_CANCELLATION, dan tabel pendukungnya | Per PT + master grup |

| Tabel | Rancangan volume dan indeks |
|---|---|
| `STOCK_LEDGER_ENTRY` | Kolom fakta append-only (NFR-OPS-09); indeks utama `(item_id, warehouse_id, project_id, posting_datetime, sle_seq)` untuk saldo per tanggal, valuasi berurutan, dan repost dari titik tertentu. **Partisi range per tahun `posting_date`** bila volume per tenant > ±10 juta baris (DOC-20 §6.3; volume **Perlu konfirmasi**, QD-OPS-10). Indeks baru pada tabel berpartisi: §12.1 butir 1. |
| `STOCK_BALANCE` | UK `(item_id, warehouse_id, project_id)` = kunci saldo dan valuasi (BR-OPS-004, ditetapkan 7 Des 2026); indeks `(company_id, warehouse_id)`. Diperbarui dalam transaksi posting yang sama dengan SLE; dibaca langsung oleh laporan saldo (NFR-OPS-07). |
| `STOCK_VALUATION_LAYER` | Append-only; kunci `(item_id, warehouse_id, project_id)`; sumber nilai persediaan untuk rekonsiliasi ke GL akun persediaan (contoh 1150). |
| Header dokumen operasional | UK `(company_id, document_number)`; indeks `(company_id, status, posting_date)` dan `(voucher_id)` untuk penelusuran GL ke dokumen. |

> Catatan sinkronisasi: sejak keputusan 7 Des 2026 (BR-OPS-004) kunci saldo dan valuasi adalah item + gudang + project; indeks DOC-20 §6.1 sudah memakai kunci ini dan menjadi acuan bila ada perbedaan.

---

## 6. Alur kritis

| Alur | Ringkasan | Rujukan |
|---|---|---|
| Posting voucher | Satu transaksi: lock voucher → lock periode → validasi final (seimbang total dan per project, akun milik PT, dimensi wajib) → pembulatan → nomor tanpa celah → tulis GL + saldo + audit. Urutan lock lengkap dan kunci idempotensi mengikuti §6.1. | Handover §6.2, SD-02 |
| Jurnal antar-PT | Voucher PT asal + voucher pasangan PT lawan diposting dan direversal **bersama** dalam satu transaksi, ditautkan `inter_company_ref_id`. Setiap jenis lock diurutkan menurut `company_id` (§6.1 butir 1). | FD-30, SWL-16 |
| AR / AP | SO → Sales Invoice → Payment Entry → rekonsiliasi; PO → Purchase Receipt → Purchase Invoice → Voucher Pengeluaran (usulan, FR-PU-021) → Payment Entry. PT, project, dan Cabang diisi sekali di header, diwariskan ke setiap baris GL. Payment Entry dibuat `FINANCE_OFFICER`, diverifikasi `ACCOUNTANT` (SOD-10). | FD-33, Process Flow §6B |
| Rekonsiliasi bank | Impor rekening koran → auto-match (nominal sama, tanggal ± toleransi) → pencocokan manual 1:N → jurnal dari mutasi (draft atau langsung posting sesuai CFG-P01) → tanda tangan Treasury Grup, penyiap ≠ penanda tangan (SOD-09). | FD-25–FD-27 |
| Perubahan struktur | Pindah induk/penugasan dengan tanggal berlaku; closure diperbarui; GL lama tidak diubah. | FD-22, DR-026 |
| Tambah dimensi | Admin mendefinisikan → worker menjalankan DDL → dimensi muncul di form dan laporan tanpa deploy. | Handover §6.3 |
| Posting dokumen stok | Submit DN, Purchase Receipt, Stock Entry, Stock Reconciliation: dalam **satu transaksi DB** menulis SLE + STOCK_VALUATION_LAYER, memperbarui STOCK_BALANCE, status dokumen, voucher GL perpetual (contoh kode usulan: PR D 1150 / K 2150; DN D 5120 / K 1150) lewat jalur posting yang sama (FD-17 in-process, sinkron), dan AUDIT_EVENT. Voucher GL otomatis tanpa approval voucher (BR-OPS-012). Payload FD-17 membawa project dan Cabang dari header dokumen. Idempotent dengan kunci §6.1 butir 2: kirim ulang tidak menggandakan SLE/GL. Gagal = seluruh transaksi di-rollback, tidak ada data parsial. | NFR-OPS-02, NFR-OPS-03, FD-41 |
| Serialisasi per item + gudang + project | Sebelum valuasi, baris STOCK_BALANCE dikunci `SELECT … FOR UPDATE` **berurutan** menurut `(item_id, warehouse_id, project_id)` untuk mencegah deadlock; baris belum ada dibuat `INSERT … ON CONFLICT DO NOTHING` lalu dikunci; baris dokumen hulu dikunci sesudahnya. Urutan lengkap §6.1 butir 1. Dua pengeluaran bersamaan tidak boleh membuat stok negatif. | BR-OPS-004, DOC-20 §6.2, NFR-OPS-01 |
| Repost valuasi asinkron | Transaksi mundur tanggal atau pembatalan membuat STOCK_REPOST_REQUEST (satu permintaan aktif per kunci valuasi; permintaan lebih awal menggabungkan yang lama) → diproses job queue T5 berurutan per kunci → kolom turunan SLE dihitung ulang → selisih nilai diposting sebagai **voucher penyesuaian** GL (GL tetap immutable), idempotent. Status Antre/Berjalan/Selesai/Gagal terlihat di laporan stok. | D-OPS-DM-10, NFR-OPS-05, NFR-OPS-12 |
| Transfer barang antar-PT | Stock Entry keluar di PT asal dan penerimaan di PT tujuan diposting **berpasangan** dalam satu transaksi beserta voucher antar-PT kedua sisi; tanpa approval terpisah di PT tujuan (D-ORG-18, OQ-OPS-18); dibatalkan berpasangan. Contoh: gudang `C1A-UTAMA` (PT C1a, Sub BU 2.1 - Project C1) ke gudang PT lain. | D-OPS-09, FD-30, FD-38 |
| Otorisasi Voucher Pengeluaran multi-PT → jurnal per PT + pasangan antar-PT | Saat Voucher Pengeluaran diotorisasi `APPROVER`, layanan domain memecah baris alokasi per PT: PT pembayar (PT yang tertera di invoice/kontrak) mencatat seluruh utang/pembayaran ke vendor; porsi PT lain dipindahkan dengan pasangan jurnal antar-PT otomatis (contoh kode usulan: D 1130 / K akun porsi di PT pembayar; D akun porsi / K 2140 di PT lain). Semua voucher PT dibuat dalam **satu transaksi DB**, lock per jenis diurutkan menurut `company_id`, kunci idempotensi `EVENT = AUTHORIZE`. Item STOCK untuk PT lain lewat transfer antar-PT, bukan alokasi (OPS-VAL-047, usulan). **Perlu konfirmasi (DOC-12 §11): dokumen mana yang membentuk jurnal ini**, otorisasi Voucher Pengeluaran (aturan `DISBURSEMENT_VOUCHER_ALLOCATION`) atau Payment Entry (aturan `DISBURSEMENT_VOUCHER` di DOC-20 §4.6A menyebut voucher tidak membentuk GL). Jangan dibangun sebelum diputuskan (milestone M17 diblokir). | BR-OPS-031, FR-PU-021, DOC-25 B2, DOC-20 §4.6A, DOC-12 §6.7 |
| Job terjadwal yang memposting (amortisasi biaya dibayar di muka) | Job cron (T5) per tenant: buka koneksi ke database tenant lewat rute `erp_master` (MT-04), ambil baris jadwal yang jatuh tempo, posting voucher amortisasi (contoh kode usulan: D beban / K 1170) lewat jalur posting yang sama, satu voucher per baris jadwal per periode, idempotent; periode CLOSED → gagal dan tampil di monitor job. Otomatis sesuai DOC-25 K2; **FR, entitas jadwal, dan nilai `EVENT` kunci idempotensinya belum dirancang** (DOC-25 §8, **Perlu konfirmasi**). | DOC-25 K2, FR-PU-031 |

### 6.1 Aturan baku posting (17 Des 2026)

Berlaku untuk semua alur posting di atas: voucher manual, AR/AP, dokumen stok, antar-PT, Voucher Pengeluaran, repost, dan job terjadwal. Aturan yang sama dipakai di DOC-12 (§6.4, §6.7, aturan emas 17), DOC-09 R-41.1, dan DOC-20 (DR-OPS-020, §6.2); bila ada perbedaan, selaraskan ke aturan ini.

1. **Urutan lock (mencegah deadlock).** Satu transaksi posting mengambil lock dengan urutan tetap:
   1. dokumen sumber (`FOR UPDATE`, cek `row_version`);
   2. `STOCK_BALANCE`, diurutkan `(item_id, warehouse_id, project_id)`; baris belum ada dibuat `INSERT … ON CONFLICT DO NOTHING` lalu dikunci;
   3. baris dokumen hulu (SO/PO/MR item, faktur yang dialokasikan), diurutkan menurut id;
   4. `ACCOUNTING_PERIOD`;
   5. `NUMBERING_SEQUENCE`;
   6. `ACCOUNT_BALANCE`, diurutkan menurut kunci grain.

   Bila satu transaksi menyentuh beberapa PT (antar-PT, transfer antar-PT, Voucher Pengeluaran multi-PT), **setiap jenis lock diurutkan menurut `company_id`** lalu menurut kunci di atas. Deadlock atau serialization failure yang tetap terjadi di-retry utuh oleh aplikasi dengan kunci idempotensi yang sama.
2. **Kunci idempotensi** (**Usulan standar SA**, 17 Des 2026): `<document_type>:<document_id>:<EVENT>:<posting_version>`.
   - `document_id` = uuid dokumen, **bukan** nomor dokumen, karena nomor baru terbit saat posting.
   - `EVENT` = `SUBMIT` | `CANCEL` | `AUTHORIZE`.
   - Unik per `(source_system, idempotency_key)` di `INTEGRATION_MESSAGE` dan per `company_id` di `POSTING_BATCH` (DR-011).
   - Key sama + payload sama → kembalikan hasil lama; key sama + payload beda → ACC-VAL-026.
   - Voucher penyesuaian repost memakai kunci per `(dokumen, recalc_version)` (DOC-12 §6.6); apakah disatukan ke format ini sebagai `EVENT` tambahan **Perlu konfirmasi**.
3. **Integrasi in-process FD-17.** Modul operasional memanggil jalur posting Accounting secara **sinkron, dalam transaksi DB yang sama** dengan dokumen operasional. `INTEGRATION_MESSAGE` ditulis dalam transaksi itu sebagai jejak dan pengaman idempotensi, bukan sebagai antrean. Bila Accounting menolak atau terjadi galat, **seluruh transaksi di-rollback**, dokumen tetap pada status sebelumnya (mis. DRAFT), dan pemanggil menerima error ACC-VAL (tidak ada retry lewat inbox). Integration Inbox, karantina (`INTEGRATION_QUARANTINE` di `erp_master`, MT-01), dan retry hanya berlaku untuk sumber **eksternal** di masa depan. Outbox hanya untuk notifikasi.

---

## 7. Rekomendasi tech stack

### 7.1 Syarat yang harus dipenuhi stack apa pun

| No | Syarat | Mengapa |
|---|---|---|
| S1 | PostgreSQL dengan kontrol transaksi eksplisit, koneksi ke banyak database (satu pool per database tenant), dan SQL mentah saat perlu | Satu database per tenant (DOC-25 K28), lock posting, constraint |
| S2 | Query builder yang mendukung **kolom dinamis** (nama kolom dari metadata) | Dimensi ditambah saat runtime |
| S3 | Tipe desimal presisi tetap di backend, nominal sebagai string di API | Tidak ada floating-point |
| S4 | Job queue yang andal (retry, idempotent, terlihat statusnya) dan mendukung job terjadwal (cron) | DDL dimensi, impor, ekspor, auto-match; amortisasi otomatis bulanan (DOC-25 K2) |
| S5 | Grid data besar dan form dinamis di frontend | Voucher form, penjelajah COA, laporan |
| S6 | Ekosistem uji yang kuat, termasuk uji integrasi dengan PostgreSQL asli | Aturan akuntansi wajib dibuktikan tes |

### 7.1A Stack yang berlaku (20 Des 2026)

**Ditetapkan (stack 20 Des 2026, DOC-25 K51).** Diputuskan PM 20 Desember 2026 dan dikonfirmasi pengguna 21 Desember 2026. Bukti tertulis dari PM masih ditunggu (OQ-TECH-01). Cara penerapannya berstatus **Usulan** sampai Tech Lead menyetujui; rinciannya di [As Reference 03](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/As%20Reference/03-arsitektur-dan-data.md#stack-teknologi).

| Bagian | Pilihan | Memenuhi syarat |
|---|---|---|
| Backend | Go, monolith modular; API memakai Gin; kontrak dari `openapi.yaml` dengan `oapi-codegen` | S1 |
| Akses data | sqlc untuk posting, buku besar, stok, nomor, dan laporan. GORM untuk master dan draf dokumen (pembagian: OQ-TECH-02). Driver pgx v5 | S1 |
| Kolom dimensi dinamis | Satu paket khusus menyusun SQL dari metadata dimensi, karena sqlc tidak mengenal kolom yang ditambah saat aplikasi berjalan (§12.1 butir 5) | S2 |
| Desimal | `decimal.Decimal` di Go, string di API. `float64` dilarang untuk uang dan kuantitas | S3 |
| Migrasi database | goose dengan berkas `.sql`, dijalankan per database tenant. `AutoMigrate` GORM dilarang | S1 |
| Antrean dan jadwal | River, dengan outbox di database tenant | S4 |
| Frontend | React, TypeScript, Vite, TanStack Router dan Query, React Hook Form + Zod, Zustand, shadcn/ui, AG Grid Community. Hasil build berupa file statis | S5 |
| Login | Dibuat di aplikasi: akun dan sesi di `erp_master`, sandi Argon2id (§9) | — |
| Uji | Uji Go dengan PostgreSQL asli; Vitest dan Playwright untuk web | S6 |

**Yang tidak berubah:** aturan bisnis, jurnal, model data, satu database per tenant, serta T2, T3, T6, dan T7.

**Konsekuensi yang perlu disiapkan:** (1) login, ganti sandi, pencabutan sesi, dan MFA menjadi pekerjaan tim sendiri; (2) backend dan frontend tidak lagi satu bahasa, sehingga tipe data dibagi lewat `openapi.yaml`; (3) kesiapan tim Go dipastikan PM (OQ-TECH-07).

### 7.2 Perbandingan opsi (riwayat, 7 Des 2026)

> **Digantikan 20 Desember 2026** oleh §7.1A. Tabel ini disimpan untuk menjelaskan pertimbangan awal. Jangan dipakai untuk membangun. Go belum dinilai dengan kriteria tabel ini.

| Kriteria | **Opsi A: TypeScript** (Rekomendasi) | Opsi B: Java/Kotlin | Opsi C: Python |
|---|---|---|---|
| Backend | NestJS (Node.js LTS) | Spring Boot | Django + Django REST Framework |
| Akses data | Kysely (query builder bertipe) atau Knex; SQL mentah untuk posting | jOOQ (sangat kuat untuk SQL dinamis) | Django ORM + SQLAlchemy Core / SQL mentah untuk kolom dinamis |
| Desimal | `decimal.js`; driver `pg` mengembalikan `numeric` sebagai string | `BigDecimal` bawaan | `Decimal` bawaan |
| Database per tenant | Middleware sendiri (rute dari `erp_master`, instance Kysely per database tenant) | Hibernate multi-tenancy (database) atau middleware sendiri | Database router Django atau middleware sendiri |
| Job queue | pg-boss atau Graphile Worker (memakai PostgreSQL, tanpa infrastruktur tambahan) | Spring Batch / JobRunr | Celery (butuh Redis/RabbitMQ) atau Procrastinate (PostgreSQL) |
| Frontend | React + TypeScript (satu bahasa dengan backend) | React + TypeScript | React + TypeScript |
| Kelebihan | Satu bahasa front–back cocok untuk tim fullstack; tipe dibagi bersama (kontrak API, kode ACC-VAL); cepat dikembangkan | Paling matang untuk sistem keuangan besar; `BigDecimal` dan transaksi sangat solid | Paling dekat dengan ERPNext/Odoo (keduanya Python), sehingga perilaku acuan mudah dibaca |
| Risiko | Disiplin desimal wajib (jangan pakai `Number` untuk uang), harus dijaga lint dan review | Pengembangan lebih lambat; butuh tim Java berpengalaman | ORM kurang cocok untuk kolom dimensi dinamis; performa perlu perhatian di laporan besar |
| Cocok bila | Tim mayoritas JavaScript/TypeScript fullstack | Tim punya pengalaman Java enterprise | Tim kuat di Python, atau ingin banyak merujuk kode ERPNext/Odoo |

~~**Ditetapkan (baseline 7 Des 2026): Opsi A** — TypeScript (NestJS + Kysely + React), untuk tim 4 developer fullstack.~~ Diganti 20 Des 2026 (§7.1A). Arsitektur, model data, dan aturan di dokumen ini **tidak berubah** untuk stack mana pun.

### 7.3 Komponen pendukung

| Lapisan | Rekomendasi | Alternatif | Catatan |
|---|---|---|---|
| Database | **PostgreSQL** (versi stabil terbaru saat proyek mulai) — Ditetapkan baseline (T2) | — | AD-007; desain bergantung pada fitur PostgreSQL |
| Connection pooler | PgBouncer mode transaksi, pool per database tenant | Pool bawaan aplikasi per database | Satu pool per database tenant (MT-05). Ukuran pool dan total koneksi terhadap `max_connections` di §12.1 butir 2. **Disiapkan, belum dinyalakan saat go-live** (DOC-25 K84, K98, terbuka untuk koreksi Tech Lead); aplikasi tersambung langsung lewat pool bawaannya |
| Frontend | **React + TypeScript + Vite** (SPA); TanStack Router dan TanStack Query; React Hook Form + Zod; Zustand untuk state tampilan; **AG Grid Community** untuk tabel — Ditetapkan (stack 20 Des 2026, DOC-25 K51) | — | AG Grid Community memuat satu halaman hasil API. Urutan dan filter dikerjakan server |
| Komponen UI | **shadcn/ui** dengan Tailwind CSS — Ditetapkan (stack 20 Des 2026, DOC-25 K51) | Design system internal | Mengikuti design system platform bila sudah ada (AS-05) |
| Login | **Dibuat di aplikasi** (T4) — Ditetapkan (stack 20 Des 2026, DOC-25 K51). Akun, keanggotaan tenant, dan sesi di `erp_master`; sandi di-hash Argon2id | ~~Keycloak~~ (diganti) | OAuth 2.0 dan OIDC disiapkan untuk SSO dan integrasi nanti. Rancangan login dua langkah di §9.1 butir 4 |
| Job queue | **River** (antrean di PostgreSQL) dengan outbox di database tenant (T5) — Ditetapkan (stack 20 Des 2026, DOC-25 K51) | Message broker | DDL dimensi, impor, ekspor, auto-match, repost valuasi stok, notifikasi dari outbox. **Job terjadwal (cron):** amortisasi biaya dibayar di muka otomatis (DOC-25 K2, go-live); pengingat SLA workflow (FR-WF-021, P1, usulan DOC-24); jurnal berulang (GAP-03, P2). Catatan outbox berstatus DONE setelah pekerjaannya selesai; pemeriksa berkala mengirim ulang yang tertinggal (DOC-25 K84). Setiap job wajib membawa `tenant_id`/`tenant_code` dan membuka koneksi ke database tenant yang dirutekan (MT-03, MT-04). Antreannya di `erp_master`, diputuskan tim proyek 31 Des 2026 (DOC-25 K98; §11.1) |
| Cache / sesi | Redis (opsional) | — | Tidak wajib di awal; jangan simpan saldo di cache |
| Object storage | **S3-compatible dari penyedia cloud** — Ditetapkan baseline (T7) | MinIO (on-premise / lokal dev) | Lampiran, ekspor, file rekening koran, foto bukti stok, foto Material On-Site (metode watermark **Perlu konfirmasi**, DOC-20 §4.6A), scan SPK bertanda tangan |
| Ekspor | Excel: pustaka Go, **belum dipilih** (Tech Lead). PDF: render HTML lewat headless Chromium | — | Total ekspor harus sama dengan tampilan |
| Kontainer | Docker; orkestrasi Kubernetes, atau Docker Compose untuk awal | — | Lihat §8 |
| CI/CD | GitHub Actions atau GitLab CI | — | Lint, uji unit, uji integrasi DB, migrasi per database tenant, build image. Pilihan masih terbuka (§11.1) |
| Uji | Unit: uji Go untuk backend, Vitest untuk web; integrasi dengan Testcontainers PostgreSQL; end-to-end Playwright | — | Tes minimum Handover §10 wajib ada |
| Observability | OpenTelemetry → Prometheus + Grafana; log terpusat (Loki atau ELK) | Layanan APM cloud | Log memuat tenant, company, correlation ID |
| Secret | Vault, atau secret manager cloud | — | Tidak ada secret di repo |

---

## 8. Blueprint deployment

### 8.1 Topologi awal

```mermaid
flowchart LR
    U["Pengguna<br/>(browser)"] --> LB["Load balancer<br/>TLS"]
    LB --> A1["App instance 1"]
    LB --> A2["App instance 2"]
    A1 --> PB["PgBouncer<br/>pool per database"]
    A2 --> PB
    W["Worker 1..n"] --> PB
    PB --> P[("PostgreSQL primary<br/>erp_master + satu DB per tenant")]
    P -. streaming replication .-> R[("Read replica")]
    A1 --> R
    A2 --> R
    A1 --> S[("Object storage")]
    W --> S
    P --> B[("Backup harian + WAL (PITR)<br/>+ backup per DB tenant (MT-10)")]
```

| Komponen | Awal (Asumsi untuk 1 grup; data mockup 17 PT, daftar resmi menunggu DOC-25 TA-13) | Catatan |
|---|---|---|
| App | 2 instance (ketersediaan), skala horizontal | Stateless |
| Worker | 1 instance, bisa ditambah | Terpisah dari app agar job berat tidak mengganggu posting. Juga menjalankan job terjadwal (cron); satu jadwal hanya boleh berjalan sekali per tenant per periode walau worker lebih dari satu |
| PostgreSQL | 1 primary + 1 read replica | Ukuran mesin ditentukan setelah volume transaksi diketahui (**Perlu konfirmasi**, §11.1). Backup dan restore: §12.1 butir 4 |
| Environment | dev, staging/UAT, production | UAT memakai dataset Workbook §5; spesifikasi dev di §8.3 |

### 8.2 Pilihan hosting

| Opsi | Kelebihan | Pertimbangan |
|---|---|---|
| Cloud (managed PostgreSQL, object storage, Kubernetes) | Backup, replika, dan skala dikelola penyedia | Lokasi data dan regulasi perlu dicek (data keuangan dan pajak) |
| On-premise / private cloud | Kontrol penuh atas data | Tim harus mengelola backup, HA, patch |

**Ditetapkan (baseline 7 Des 2026): Cloud** (T3). Lokasi data dan kepatuhan regulasi data keuangan/pajak tetap dicek saat memilih penyedia dan region production (**Perlu konfirmasi** penyedia dan region; batas waktu di §11.1).

### 8.3 Dev environment

| Komponen | Spesifikasi | Catatan |
|---|---|---|
| Tim | 4 developer | Go untuk backend, React/TypeScript untuk web (T1). Jumlah dan kesiapan tim diurus PM (OQ-TECH-07); rencana Finance memuat 1 backend dan 1 frontend |
| Laptop developer | RAM **32 GB disarankan** (16 GB minimum), CPU 8 core, SSD 512 GB+ | Menjalankan PostgreSQL dan MinIO lokal via Docker Compose, Testcontainers, dan browser uji Playwright |
| Server dev cloud — Fase 0–2 | **VPS yang ada: 2 vCPU / 4 GB RAM / 40 GB disk** | Dengan syarat di bawah |
| Server dev cloud — Fase 3–4 | Naik ke **4 vCPU / 8 GB RAM / 80–100 GB disk** | Saat laporan, AR/AP, bank, dan data uji lebih besar mulai dipakai |
| UAT | **Server terpisah** dari dev | Memakai dataset Workbook §5; tidak berbagi database dengan dev |

Syarat memakai VPS 2 vCPU / 4 GB untuk Fase 0–2:

1. Build (image backend, bundle frontend) dijalankan di **CI**, bukan di VPS; VPS hanya menarik image siap pakai.
2. Frontend disajikan sebagai **file statis** (reverse proxy), tanpa dev server Node di VPS.
3. **MinIO tidak dijalankan di VPS**; memakai object storage cloud (T7). Login berjalan di dalam aplikasi, jadi tidak perlu server tambahan. Memori API dan worker Go diukur dulu sebelum memakai VPS ini (OQ-TECH-05).
4. **Swap 2–4 GB** diaktifkan untuk mencegah OOM saat lonjakan.
5. PostgreSQL disetel ringan: `shared_buffers` ±512 MB.

---

## 9. Keamanan dan kontrol

| Area | Rancangan | Rujukan |
|---|---|---|
| Autentikasi | Login di aplikasi (T4, DOC-25 K51): sesi disimpan sebagai hash di `erp_master` dan dikirim lewat cookie HttpOnly dan Secure, sandi di-hash Argon2id, akun terkunci setelah gagal berulang, dan sesi dicabut saat sandi atau hak berubah (rincian **Usulan**, As Reference 03). MFA wajib (**Usulan**) untuk `APPROVER`, `BU_APPROVER` (DBO, DOC-25 K77), `FINANCE_OFFICER`, `ACCOUNTING_MANAGER`, `ACCOUNTANT`, `CONTROLLER`, `GROUP_TREASURY`, `PROJECT_FINANCE`, `SPK_APPROVER` (berlaku saat SPK dipakai), `PURCHASE_MANAGER` (tiga terakhir ditambah DOC-25 K84), dan role admin `TENANT_ADMIN`, `FIN_ADMIN`, `PLATFORM_SUPPORT` (katalog role FSD §3.1) | AD-005 |
| Otorisasi | RBAC + scope (Company dan ORG_UNIT) + SoD; dicek di server untuk setiap aksi, termasuk API, ekspor, dan job. Hak akses dibaca dari matriks permission, bukan nama role di kode | FSD §4.1, SOD-01–10 (FSD §3.4), OPS-SOD-01–10 (DOC-18 §10.1) |
| Isolasi tenant | Satu database per tenant; koneksi hanya ke database tenant yang dirutekan `erp_master`, dengan kredensial khusus tenant yang tidak dapat `CONNECT` ke database lain | MT-04, MT-05 |
| Isolasi per PT | FK komposit `(company_id, id)`; voucher memuat akun PT lain ditolak | DR-002, ACC-VAL-039 |
| Akses berjenjang | Filter scope di query layer; opsi tambahan: PostgreSQL Row-Level Security sebagai lapisan kedua | NFR-017 |
| Integritas GL | Role DB aplikasi hanya INSERT/SELECT pada tabel append-only; koreksi lewat reversal | DR-012 |
| Audit | Aksi sensitif ditulis ke `AUDIT_EVENT` dalam transaksi yang sama | NFR-003 |
| Data | TLS, enkripsi at-rest, secret di vault | NFR-010 |

### 9.1 Butir keamanan yang masih terbuka

Pemilik bertanda *(usulan)* belum disepakati; tetapkan pemilik dan tanggal target di rapat teknis berikutnya.

| No | Butir | Status | Dibutuhkan sebelum | Pemilik |
|---|---|---|---|---|
| 1 | ~~Apakah platform IAM sudah ada dan di mana Keycloak dijalankan~~ | **Ditutup** 28 Des 2026: login dibuat di aplikasi (DOC-25 K51) | — | — |
| 2 | Cara menentukan tenant: dari sesi login dan keanggotaan akun (`TENANT_MEMBERSHIP`) di `erp_master`, lalu rute di `TENANT_DB_ROUTES`. Sesi tanpa tenant valid ditolak | **Usulan** (As Reference 03). Akun yang terdaftar di lebih dari satu tenant: **Perlu konfirmasi** | M0–M1 (middleware tenant dibangun di M0) | Tech Lead *(usulan)* |
| 3 | Pemetaan akun login ke `APP_USER`: `APP_USER.identity_ref` = `IDENTITY.identity_id` di `erp_master`; role dan scope tetap di database tenant (`USER_ROLE_ASSIGNMENT`). Cara membuat akun dan mengganti sandi yang lupa (undangan email atau dibuat admin) | Pemetaan **Usulan**; cara membuat akun **Perlu konfirmasi** | M1 | Tech Lead *(usulan)* |
| 4 | Daftar role wajib MFA (baris Autentikasi di atas) dan metodenya: kode dari aplikasi autentikator (TOTP), dibangun di aplikasi, dengan kode cadangan dan reset oleh dua orang. Tabelnya `IDENTITY_MFA_FACTOR` dan `IDENTITY_RECOVERY_CODE` di `erp_master` | Diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi (K84; OQ-TECH-09, TA-27) | Desain tabel, 15 Jan 2027 | PM, Finance, Tech Lead |
| 5 | RPO/RTO dan retensi data (Q-014, DOC-02); menentukan strategi backup per database tenant (§12.1 butir 4) | **Perlu konfirmasi** | Go-live (DEP-01 final) | Platform/Security (DOC-12 §11) |

---

## 10. Tahapan pembangunan

Mengikuti urutan milestone di Handover §9 (DOC-12 §9, M0–M17). Bila urutan di tabel ini berbeda dengan DOC-12 §9, DOC-12 yang berlaku. Ringkasan per fase dan pemetaannya ke milestone:

| Fase | Milestone (DOC-12 §9) | Isi | Hasil yang bisa didemokan |
|---|---|---|---|
| 0. Fondasi | M0 | Repo, CI/CD, `erp_master`, database template tenant, migrasi per database tenant, middleware tenant, audit, library desimal dan pembulatan | Dua tenant terisolasi, uji lintas tenant di CI |
| 1. Struktur dan master | M1, M2, M9 (M9 bersamaan dengan M1–M2, sebelum M3) | Company dari template PT (data mockup 17 PT; daftar resmi menunggu DOC-25 TA-13), pohon organisasi, penugasan PT–Project, COA grup (kode usulan), cost center, periode, role dan scope | Struktur ISYKARIMAN dari bagan termuat; pengguna hanya melihat lingkupnya |
| 2. Jurnal dan posting | M3, M4, M6, M8 | Voucher, validasi (seimbang per project, dimensi wajib), posting dengan aturan §6.1, penomoran, approval (modul workflow DOC-24), reversal, jurnal antar-PT, template. **M6 dimensi** (Cost Center dan dimensi tambahan, DDL runtime; cabang = sub-project, DOC-25 K27): **Usulan** dikerjakan paling lambat bersamaan dengan M3, karena Cabang wajib mengubah validasi posting sejak awal (alasan yang sama dengan M9). **M8 integrasi** (kontrak FD-17, idempotensi, monitor) selesai sebelum M12 | Jurnal manual dan antar-PT berpasangan berjalan; dimensi baru dipakai tanpa deploy; kirim ulang tidak menggandakan GL |
| 3. Laporan | M5, M10 (laporan berjenjang) | GL, Neraca Saldo, Laba Rugi, Neraca per node × PT, penjelajah COA, ekspor | Laporan per PT, per project, per BU dari satu COA |
| 4. AR/AP dan bank | FD-33, M11 | Sales/Purchase Invoice, Payment Entry (dibuat `FINANCE_OFFICER`, diverifikasi `ACCOUNTANT`, SOD-10), rekening, impor rekening koran, rekonsiliasi. FD-33 tidak punya milestone sendiri di DOC-12 §9 (hanya disebut di M15); **Usulan** dasar SI/PI/PE dibangun di fase ini lalu diperluas di M14/M15 | Alur penjualan dan pembelian sampai rekonsiliasi |
| 5. Dashboard dan penutupan | M10 (Group Dashboard), M7 | Dashboard konsol grup, tutup periode, saldo awal. Job terjadwal amortisasi biaya dibayar di muka (DOC-25 K2; FR dan entitas jadwal belum dirancang, **Perlu konfirmasi**) | Accounting inti lengkap (uji internal) |
| 6. Modul operasional | M12–M17 | Di core dan jalur posting yang sama; dimulai setelah posting (Fase 2, termasuk M8) dan laporan (Fase 3) stabil. Urutan milestone: | |
| 6a. M12 Master data operasional | M12 | Item, Item Group, UOM, pelanggan, pemasok, akun pihak, harga, syarat bayar, pajak, gudang, impor master (FD-34) | Master grup + anak per PT termuat, mis. gudang `C1A-UTAMA` untuk PT C1a |
| 6b. M13 Buku stok & valuasi | M13 | SLE, STOCK_BALANCE, valuation layer dengan kunci item + gudang + project, rata-rata bergerak, Stock Entry, transfer project dan antar-PT, posting GL perpetual (FD-38, FD-41) | Uji 50 pengeluaran paralel tanpa stok negatif; nilai stok = saldo GL akun persediaan (contoh 1150) |
| 6c. M14 Pembelian | M14 | MR, SQ, PO dua tingkat (SPV Procurement; Kepala Procurement bila ≥ CFG-PU10), Purchase Receipt (contoh D 1150 / K 2150), retur, belanja langsung (FD-36, FD-37; FR-PU-001–015) | PO → PR → PI → PE sampai saldo akun penampung (contoh 2150) nol |
| 6d. M15 Penjualan umum (**setelah go-live**, DOC-25 K35) | M15 | Quotation, SO, DN (contoh HPP 5120), retur, batas kredit (FD-35); SI/PE lewat FD-33 | SO → DN → SI → PE |
| 6e. M16 Opname, laporan inventory & repost | M16 | Stock Reconciliation (contoh selisih 5230; disetujui `ACCOUNTING_MANAGER`), repost asinkron, laporan stok dan nilai persediaan vs GL (FD-39, FD-40) | Transaksi mundur tanggal ter-repost; rekonsiliasi persediaan vs GL = 0 |
| 6f. M17 SPK dan Voucher Pengeluaran (**usulan, diblokir**) | M17 | SPK + addendum, Opname Progres, BAST, Verifikasi Vendor, Voucher Pengeluaran + alokasi multi-PT (BR-OPS-031), pengeluaran non-PO satu kategori dengan Jenis Biaya (FR-PU-031) (FR-PU-016–031; entitas DOC-20 §4.6A belum baseline; FD dan SCR SPK belum ada; Voucher Pengeluaran dan Jenis Biaya di FD-43 dan FD-44, DOC-25 K96). Diblokir sampai butir DOC-12 §11 bertanda M17 diputuskan, termasuk dokumen pembentuk jurnal Voucher Pengeluaran (§6) | Pembuat, yang mengetahui, verifikator, dan pengotorisasi voucher berbeda (OPS-SOD-09); bagian yang dipindah tidak melebihi nilai biaya di tagihan (DOC-25 K94) |
| 7. UAT gabungan | Siap UAT | Accounting + modul operasional dengan dataset Workbook §5 di server UAT terpisah (§8.3) | Siap go-live |
| Berikutnya | — | Integrasi pajak (e-Faktur/Coretax DJP), eliminasi dan konsolidasi statutory, bank API/MT940, multi-currency | Di luar fase pertama (D-ORG-04, GAP-09, Q-004) |
| Di luar go-live (DOC-25 K1, 16 Des 2026) | — | (a) Pencatatan dan setoran PPh/BPJS oleh sistem: utang PPh/BPJS dijurnal manual, setorannya lewat kategori non-PO; kecuali potongan PPh kontraktor, yang dicatat di Payment Entry sejak 28 Des 2026 (DOC-25 K48). (b) Master Kontrak: go-live memakai field teks nomor kontrak + periode (OPS-VAL-046 tetap berlaku). (c) ~~Modul unit properti, PPJB, dan jadwal angsuran~~ ikut go-live sejak 25 Des 2026 (DOC-25 K30). (d) Register aset tetap dan penyusutan otomatis: saldo awal aset tetap diimpor sebagai saldo GL, penyusutan dijurnal manual. (e) Sales umum (toko/barang), M15, sejak 26 Des 2026 (DOC-25 K35) | Tidak dibangun untuk go-live; jangan buat tabel atau layar untuknya tanpa keputusan baru |

Perkiraan durasi **belum dihitung**. Baseline tim: 4 developer (§8.3, OQ-TECH-07); stack ditetapkan (§7.1A). Perkiraan durasi dapat disusun berdasarkan baseline ini dan cakupan P0/P1 DOC-18.

---

## 11. Keputusan teknis yang diambil

Status seluruh butir: **Ditetapkan (baseline 7 Des 2026)** — menjadi acuan build dan **dapat ditinjau TSE** (Technical Solution Engineer). Perubahan baseline dicatat sebagai keputusan baru beserta dampaknya.

| No | Keputusan | Ketetapan baseline | Diperlukan sejak | Status |
|---|---|---|---|---|
| T1 | Bahasa dan framework | Go (Gin, sqlc, GORM, goose) dan React + TypeScript + Vite (§7.1A). ~~TypeScript: NestJS + Kysely~~ | Fase 0 | Ditetapkan (stack 20 Des 2026, DOC-25 K51) |
| T2 | Database | PostgreSQL (AD-007) | Fase 0 | Ditetapkan (baseline 7 Des 2026); dapat ditinjau TSE |
| T3 | Hosting | Cloud. Dev: VPS yang ada 2 vCPU / 4 GB untuk Fase 0–2, naik ke 4 vCPU / 8 GB / 80–100 GB di Fase 3–4; UAT server terpisah (§8.3) | Fase 0 | Ditetapkan (baseline 7 Des 2026); dapat ditinjau TSE |
| T4 | Login | Dibuat di aplikasi; akun dan sesi di `erp_master` (§9). ~~Keycloak (OIDC)~~ | Fase 1 | Ditetapkan (stack 20 Des 2026, DOC-25 K51) |
| T5 | Mekanisme job queue | River, antrean di PostgreSQL, dengan outbox (dipakai juga untuk repost valuasi stok dan job terjadwal/cron, mis. amortisasi otomatis DOC-25 K2) | Fase 1 | Ditetapkan (stack 20 Des 2026, DOC-25 K51) |
| T6 | Pembaruan saldo ringkasan | Sinkron dalam transaksi posting (menutup QD-008); berlaku juga untuk STOCK_BALANCE | Fase 3 | Ditetapkan (baseline 7 Des 2026); dapat ditinjau TSE |
| T7 | Object storage | S3-compatible dari penyedia cloud | Fase 2 | Ditetapkan (baseline 7 Des 2026); dapat ditinjau TSE |

Keputusan bisnis terkait yang sudah ditutup 7 Des 2026: D-ORG-17 (PT = Company dan juga tampil sebagai dimensi laporan terisi otomatis dari header voucher), D-ORG-18 (voucher pasangan antar-PT tanpa approval PT lawan), serta OQ-IKG-02, 03, 05, 06, 08, 10, 11 (`Penyelarasan-Mockup_DOC-16.md` §5; OQ-IKG-07 sudah tertutup oleh D-ORG-16).

### 11.1 Pilihan teknis yang masih terbuka

Pilihan di dalam baseline yang belum diambil. Status semua butir: **Perlu konfirmasi**. Pemilik bertanda *(usulan)* belum disepakati; tetapkan pemilik dan tanggal target di rapat teknis berikutnya. Butir keamanan (akun login, resolusi tenant, MFA, RPO/RTO) ada di §9.1.

| No | Butir | Opsi dan pertimbangan | Dibutuhkan sebelum | Pemilik |
|---|---|---|---|---|
| 1 | Letak antrean River (T5, OQ-TECH-04) | **Diputuskan tim proyek 31 Des 2026** (DOC-25 K98), terbuka untuk koreksi: River di `erp_master`, outbox di setiap database tenant. Alternatif: River di setiap database tenant (tanpa jeda, tetapi koneksi bertambah per tenant). Periksa: job wajib membawa konteks tenant, jadwal tidak berjalan ganda bila worker > 1, status job terlihat, dan kebutuhan koneksi langsung (LISTEN/NOTIFY tidak dapat lewat PgBouncer mode transaksi) | M1 (Fase 1) | Tech Lead |
| 2 | ~~Pustaka komponen UI~~ | **Ditutup:** shadcn/ui (20 Des 2026) | — | — |
| 3 | ~~Komponen grid~~ | **Ditutup:** AG Grid Community (20 Des 2026) | — | — |
| 4 | CI/CD | GitHub Actions atau GitLab CI, mengikuti tempat repositori kode | Fase 0 (M0) | Tech Lead *(usulan)* |
| 5 | Penyedia dan region cloud (T3) | Dev memakai VPS yang ada; object storage cloud (T7) dibutuhkan sejak Fase 0–2 (§8.3 syarat 3). Region production mempertimbangkan lokasi data keuangan/pajak (§8.2) | Penyedia object storage: M1. Penyedia dan region production: go-live (DEP-01 final) | Engineering Lead + Platform (DOC-12 §11) |
| 6 | Volume transaksi | Jumlah voucher/baris GL, dokumen stok (SLE), dan pengguna aktif per bulan per PT. Menentukan partisi `GL_ENTRY`/SLE (QD-OPS-10), target uji beban (§12), dan ukuran mesin | M3 (desain partisi dan target uji beban); ukuran mesin production: go-live | Finance + Operasional (data), Tech Lead (analisis) *(usulan)* |
| 7 | Pembagian sqlc dan GORM, dan mode kode sqlc (OQ-TECH-02, OQ-TECH-08) | **Diputuskan tim proyek** (DOC-25 K98): sqlc untuk posting, stok, dan laporan; GORM untuk master dan draf; keduanya berbagi satu transaksi lewat mode `database/sql` | M0 | Tech Lead |
| 8 | Pustaka Go untuk ekspor Excel | Belum ada usulan | Sebelum layar laporan | Tech Lead |

---

## 12. Risiko teknis

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Uang dihitung dengan floating-point di salah satu lapisan | Selisih sen, laporan tidak seimbang | Lint rule, tipe desimal khusus, uji properti "total debit = total kredit" |
| Request diarahkan ke database tenant yang salah (rute keliru atau cache rute basi) | Data grup lain terlihat | Satu database dan kredensial per tenant (MT-05); cache rute diinvalidasi saat rute atau status berubah (§12.1 butir 2); uji lintas tenant di CI |
| Kolom dimensi dinamis tidak terbaca ORM | Dimensi baru gagal dipakai | Satu paket penyusun SQL dari metadata dimensi (§12.1 butir 5); uji migrasi dengan/tanpa kolom dimensi |
| Contention pada nomor voucher | Posting lambat saat jam sibuk | Satu counter per series/PT; uji beban (ERD §14.3) |
| Baris panas `ACCOUNT_BALANCE` karena saldo diperbarui sinkron (T6) | Posting antre atau timeout pada akun yang sering dipakai | Urutan lock §6.1; uji beban (§12.1 butir 6) sebelum M13 |
| Laporan grup membebani database transaksi | Posting melambat | Tabel ringkasan + read replica; batas lag replika §12.1 butir 3 |
| Struktur organisasi berubah di tengah tahun | Laporan historis tidak konsisten | Penugasan dan induk dengan tanggal berlaku; GL tidak diubah |
| Data struktur belum final (nama ganda, K1 dengan dua induk; daftar resmi PT dan cabang, DOC-25 TA-13) | Migrasi ulang data master | Selesaikan OQ-IKG sebelum Fase 1 berakhir; HD-08 ditutup 18 Des 2026 (cabang = sub-project, DOC-25 K27); TA-17 ditutup 17 Des 2026 |
| Rancangan yang belum disetujui terlanjur dibangun sebagai aturan final (rincian tabel dan layar modul workflow DOC-24, yang pilihan modulnya sudah ditetapkan lewat ADR-007/K5; entitas DOC-20 §4.6A; dokumen pembentuk jurnal Voucher Pengeluaran) | Bongkar ulang skema dan logika persetujuan/posting | Bangun di balik antarmuka layanan; jangan buat DDL entitas usulan sebelum dikonfirmasi; catat di PR setiap pemakaian default usulan (DOC-12 §11) |
| Kontensi buku stok: banyak dokumen bersamaan pada item + gudang + project yang sama | Posting stok lambat, timeout, atau deadlock | Kunci baris STOCK_BALANCE `FOR UPDATE` diurutkan per `(item_id, warehouse_id, project_id)` dalam urutan lock baku §6.1; transaksi posting pendek (tanpa I/O eksternal); retry otomatis untuk deadlock/serialization failure dengan `idempotency_key`; uji beban 50 DN paralel (NFR-OPS-01) dan submit ≤ 50 baris p95 < 2 detik (NFR-OPS-06) |
| Repost mundur tanggal: transaksi backdate atau pembatalan memicu hitung ulang ribuan SLE | Antrean menumpuk; laporan stok dan HPP sementara belum final; beban DB naik | Repost asinkron lewat job queue (T5), satu permintaan aktif per kunci valuasi dengan penggabungan; batas mundur CFG-ST07 (lebih lama butuh permission `stock.backdate`) dan periode yang tertutup; status repost tampil di laporan (NFR-OPS-12); selisih GL lewat voucher penyesuaian; target 5.000 SLE < 5 menit (NFR-OPS-05, target **Perlu konfirmasi**) |
| Selisih nilai persediaan (buku stok) vs saldo GL akun persediaan (contoh 1150) | Neraca tidak dapat dipercaya; temuan audit | SLE, STOCK_BALANCE, dan voucher GL di-commit dalam satu transaksi (NFR-OPS-02); laporan rekonsiliasi nilai persediaan vs GL per PT × akun × project (FR-IN-008, SCR-55) dengan target selisih = 0 (NFR-OPS-04). **Rekomendasi:** akun persediaan dibatasi hanya untuk posting dari dokumen stok (bukan jurnal manual), rekonsiliasi dijalankan harian dan saat tutup periode, dan tutup periode diblokir bila repost masih berjalan |

### 12.1 Catatan teknis untuk developer (17 Des 2026)

| No | Topik | Catatan | Tindakan |
|---|---|---|---|
| 1 | Indeks pada tabel berpartisi (`GL_ENTRY`, SLE) | `CREATE INDEX CONCURRENTLY` tidak dapat dijalankan pada tabel induk berpartisi | Buat indeks induk dengan `CREATE INDEX … ON ONLY <induk>` (status belum valid), buat indeks `CONCURRENTLY` di setiap partisi, lalu `ALTER INDEX <indeks_induk> ATTACH PARTITION <indeks_partisi>`; indeks induk valid setelah semua partisi terpasang. Runner migrasi per database tenant harus mendukung pola ini |
| 2 | Pool koneksi per database tenant dan cache rute | Setiap database tenant butuh pool sendiri, sehingga total koneksi naik seiring jumlah tenant dan bisa melampaui `max_connections`. Cache rute tenant yang basi dapat mengarahkan request ke rute lama atau ke tenant yang sudah `SUSPENDED` | Batasi ukuran maksimum dan *idle timeout* pool per database (MT-05); hitung total koneksi seluruh pool (aplikasi + worker) terhadap `max_connections`. Bila memakai PgBouncer mode transaksi, jangan pakai prepared statement bernama **atau** pakai PgBouncer ≥ 1.21 dengan `max_prepared_statements`. Cache rute dan status tenant diberi masa berlaku singkat dan diinvalidasi saat status atau rute berubah. Uji: dua tenant bergantian dalam satu instance aplikasi, dan tenant yang di-*suspend* langsung ditolak |
| 3 | Laporan dari read replica | Replika tertinggal (lag) dari primary; laporan tepat setelah posting bisa belum memuat transaksi baru | Tetapkan batas lag yang dapat diterima (**Perlu konfirmasi**, Finance + Tech Lead) dan pantau. Bacaan "baru diposting" (tampilan voucher setelah posting, checklist tutup periode, rekonsiliasi persediaan vs GL) diarahkan ke primary |
| 4 | Backup dan restore per tenant | Setiap tenant punya database sendiri, sehingga backup dan restore dapat dilakukan per database tanpa mengganggu tenant lain (MT-10). WAL/PITR bawaan PostgreSQL tetap berlaku per cluster | Pemulihan satu tenant: `pg_restore` dari dump database tenant itu, atau restore PITR ke instance terpisah lalu salin database tenant itu. PITR langsung per tenant hanya bila database tenant ditempatkan di cluster sendiri (rute `TENANT_DB_ROUTES`). Backup `erp_master` juga wajib. Frekuensi dan retensi mengikuti RPO/RTO yang belum ditetapkan (Q-014, DOC-02; §9.1 butir 5) |
| 5 | Kueri sqlc vs kolom dimensi runtime | Kueri sqlc ditetapkan saat build, sehingga kolom dimensi yang ditambah saat runtime (K10) tidak dikenalnya | Satu paket khusus menyusun SQL dari `DIMENSION_DEFINITION` yang aktif. Nama kolom hanya dari metadata (whitelist), tidak pernah dari input pengguna, dan nilainya selalu parameter. Baris GL ditulis lengkap dalam satu INSERT, bukan ditulis lalu di-UPDATE |
| 6 | Baris panas `ACCOUNT_BALANCE` | Pembaruan sinkron (T6) membuat banyak posting bersamaan mengantre pada baris yang sama, mis. akun bank per rekening × project, akun persediaan per project, akun utang usaha per PT | Uji beban dengan pola transaksi realistis sebelum M13 (target NFR-006, NFR-OPS-06). Bila gagal, opsi (mis. tabel delta saldo yang digabung berkala) **mengubah T6** dan perlu keputusan TSE |

---

## 13. Rujukan

| Dokumen | Isi yang relevan |
|---|---|
| `Panduan-Engineering_DOC-12.md` | Aturan emas, peta modul, alur posting, catatan frontend dan DevOps, urutan build, tes minimum |
| `Model-Data-Accounting_DOC-06.md` | Model data lengkap, aturan integritas DR-xxx, strategi multi-tenant |
| `Spesifikasi-Fungsional_DOC-09.md` | Layar SCR-xx, desain fungsional FD-xx, validasi ACC-VAL |
| `Struktur-Organisasi_DOC-13.md` | Konsep struktur organisasi, rekening bersama, akses berjenjang |
| `Penyelarasan-Mockup_DOC-16.md` | Struktur ISYKARIMAN, COA tunggal, jurnal antar-PT, pertanyaan terbuka |
| `Mockup-Organisasi-dan-Accounting.html` | Prototipe perilaku yang dapat dicoba langsung |
| `Diagram-Sistem-Lengkap_DOC-07.md` | CMP-01 (komponen), DEP-01 (deployment), sequence dan swimlane |
| `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18) | Kebutuhan modul Sales, Purchase, Stock, Inventory: FR, BR-OPS, NFR-OPS, integrasi GL perpetual |
| `Katalog-Master-Data_DOC-19.md` (DOC-19) | Katalog master data operasional, D-OPS-01–10 |
| `Model-Data-Operasional_DOC-20.md` (DOC-20) | Model data SA-12–SA-20, DR-OPS, indeks dan konkurensi buku stok; §4.6A entitas usulan procurement |
| `Kebutuhan-Sistem-Accounting_DOC-02.md` (DOC-02) | FR, NFR, dan pertanyaan terbuka Q-xxx (mis. Q-014 RPO/RTO dan retensi) |
| `Daftar-Versi-Dokumen_DOC-14.md` (DOC-14) | Daftar dan versi terkini semua dokumen (§1) |
| `Usulan-Modul-Workflow_DOC-24.md` (DOC-24) | Rancangan modul workflow (modul dipilih 17 Des 2026, rancangan rinci masih ditinjau) |
| `Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md` (DOC-25) | Keputusan 16–17 Des 2026 (A, B, K1–K24): dimensi standar (A4), cabang (B4), alokasi antar-PT (B2), non-PO (B6), lingkup go-live (K1–K4), status COA usulan, TA-xx, HD-xx |
| `Notulen-Procurement-15-Des-2026_DOC-26.md` (DOC-26) | Notulen Procurement 15 Des 2026: PO dua tingkat, SPK, Voucher Pengeluaran, OQ-PRC |

---

## 14. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 3 Desember 2026 | Versi awal: kelayakan, pemetaan organisasi ke sistem, arsitektur logis, blueprint data, alur kritis, perbandingan tech stack (TypeScript/Java/Python) dan komponen pendukung, deployment, keamanan, tahapan, keputusan teknis T1–T7, risiko. |
| 0.2 | 5 Desember 2026 | Menerapkan D-ORG-16: tingkat Sub BU dihapus dari ringkasan, kebutuhan K2, diagram tiga sumbu, tabel pemetaan, dan komentar query; struktur Organisasi → BU → Project (→ sub-project) dengan pengelompokan di nama project. Rujukan sumber diperbarui. |
| 0.2.1 | 5 Desember 2026 | Rujukan sumber: bagan struktur v3 dan ERD-Viewer.html. |
| 0.3 | 7 Desember 2026 | T1–T7 ditetapkan sebagai baseline (dapat ditinjau TSE); §11 menjadi "Keputusan teknis yang diambil", T6 menutup QD-008. Modul operasional (master data operasional, Sales, Purchase, Stock, Inventory; DOC-18/19/20) ditambahkan ke ringkasan, peta modul, dan rujukan. §5.4 data operasional (SA-12–SA-19, indeks buku stok, partisi SLE). §6 alur posting dokumen stok, serialisasi item + gudang + project, repost asinkron, transfer antar-PT. §8.3 dev environment. §10 fase operasional M12–M16 sebelum UAT gabungan. §12 risiko buku stok. Sumber diperbarui. |
| 0.3.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber, termasuk versi mockup); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.4 | 17 Desember 2026 | Penyelarasan arsitektur dengan keputusan 15–16 Des 2026 (DOC-25 §5.1, DOC-26, DOC-18, DOC-20 §4.6A, DOC-24) sebelum rilis ke tim developer. Header: status, pembaca developer, sumber merujuk DOC-14 §1 dan DOC-18–DOC-26, bagan `reference/` tidak ada di repo. Penanda **Usulan**, catatan kode akun usulan (prinsip P8 baru: akun dari peran, bukan kode). §1/§3/§8: angka 7 BU / 17 PT ditandai data mockup (TA-13, Gym BU tersendiri). §1/§2/§3.1/§5.1/§5.3: dimensi standar Cabang (wajib) dan Unit Bisnis (opsional) dengan butir Perlu konfirmasi (template schema, grain ACCOUNT_BALANCE, TA-17/HD-08). §1/§4.3/§5.4/§10: PO dua tingkat, entitas usulan SPK/Opname Progres/BAST/Verifikasi Vendor/Voucher Pengeluaran, non-PO FR-PU-031, baris "Di luar go-live (DOC-25 K1)". §4.1/§4.3: komponen Workflow (usulan, OQ-WF-01/02), integrasi FD-17 in-process sinkron, inbox khusus sumber eksternal, outbox khusus notifikasi. §6: baris Voucher Pengeluaran multi-PT (dokumen pembentuk jurnal Perlu konfirmasi) dan job amortisasi; §6.1 aturan baku urutan lock, kunci idempotensi (usulan), integrasi in-process. §7.3/§11: job terjadwal (cron) di T5; §11.1 pilihan teknis terbuka dengan batas waktu. §9: MFA per role (usulan), SOD-01–10 dan OPS-SOD-01–10; §9.1 butir keamanan terbuka. §10: pemetaan fase ke milestone M0–M17 (fase 6f M17 SPK dan Voucher Pengeluaran, diblokir), tempat FD-33, M6, M8. §8.1/§12/§12.1: backup per schema, risiko baru, catatan teknis (indeks partisi, PgBouncer, lag replika, PITR, tipe Kysely, baris panas). |
| 0.4.1 | 17 Desember 2026 | §12 batas transaksi mundur: CFG-ST07 dan periode tertutup, bukan CFG-ST05 (DOC-14 §3.68). |
| 0.4.2 | 17 Desember 2026 | Rekonsiliasi bank satu tanda tangan Treasury Grup, penyiap ≠ penanda tangan (SOD-09) (DOC-14 §3.69). |
| 0.5 | 17 Desember 2026 | Modul workflow dipilih (P, §4.3, tahap 2); Unit Bisnis = node BU; penerimaan properti sementara (usulan) (DOC-14 §3.70). |
| 0.5.1 | 17 Desember 2026 | Penerimaan properti sementara (DOC-25 K19) diputuskan (DOC-14 §3.71). |
| 0.5.2 | 18 Desember 2026 | Rujukan DOC-25 mencakup K24; risiko rancangan belum disetujui mencatat bahwa modul workflow sudah dipilih (ADR-007) (DOC-14 §3.75). |
| 0.5.3 | 18 Desember 2026 | §2, §3.1, §5, §6, risiko: cabang = sub-project, bukan dimensi wajib; HD-08 ditutup (DOC-25 K27; DOC-14 §3.77). |
| 0.5.4 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). §2 K9 diganti, §4.1 diagram, §4.3 Platform, §5.1 strategi multi-tenant, §5.4, §6 job terjadwal, §6.1 karantina, §7.1 S1, §7.2, §7.3 pooler/job queue/CI, §8.1 diagram backup, §9 isolasi tenant, §9.1 butir 2 dan 5, §10 fase 0, §11.1 butir 1, §12 risiko, §12.1 butir 1, 2, 4. |
| 0.5.5 | 25 Desember 2026 | §5.4 SA-20 dan §10: penjualan unit properti ikut go-live (DOC-25 K30; DOC-14 §3.82). |
| 0.5.6 | 26 Desember 2026 | §2, §5, §10: M15 Sales umum setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.5.7 | 28 Desember 2026 | §10: pengecualian potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). |
| 0.5.8 | 28 Desember 2026 | §1, §4: modul workflow masuk ERD (DOC-25 K50; DOC-14 §3.100). |
| 0.6 | 28 Desember 2026 | T1, T4, dan T5 diganti sesuai keputusan stack 20 Des 2026: Go, login aplikasi, River. §7.1A baru; §7.2 menjadi riwayat; §1, §4.1, §5.1, §7.3, §8.1, §8.3, §9, §9.1, §11, §11.1, §12 (DOC-25 K51; DOC-14 §3.101). |
| 0.6.1 | 30 Desember 2026 | §9: `BU_APPROVER` (DBO) masuk daftar role yang diusulkan wajib MFA (DOC-25 K77; DOC-14 §3.133). |
| 0.6.2 | 31 Desember 2026 | §9 dan §9.1 butir 4: login dua langkah dirancang, daftar role ditambah tiga; PgBouncer belum dinyalakan saat go-live; status selesai outbox (DOC-25 K84; DOC-14 §3.140). |
| 0.6.3 | 31 Desember 2026 | M17: layar Voucher Pengeluaran dan Jenis Biaya sudah dirancang (DOC-25 K96; DOC-14 §3.153). |
| 0.6.4 | 31 Desember 2026 | Letak River, pembagian sqlc dan GORM, dan role wajib login dua langkah mengikuti K98 (DOC-25 K98; DOC-14 §3.155). |
| 0.6.5 | 31 Desember 2026 | Tabel persetujuan, PgBouncer, dan letak antrean River: status mengikuti K98 (DOC-14 §3.157). |
