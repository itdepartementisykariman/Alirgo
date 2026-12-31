# Catatan Teknis dan Usulan Revisi

## Struktur Organisasi Berjenjang dan Traceability Project–PT

| Atribut | Nilai |
|---|---|
| Status | **Disetujui dan diterapkan** ke dokumen baseline pada 1 Desember 2026 (lihat `Daftar-Versi-Dokumen_DOC-14.md`) |
| Versi | 1.7.6 |
| Tanggal | 30 Desember 2026 |
| Keputusan | D-ORG-01 sampai D-ORG-09 ditetapkan 1 Desember 2026, D-ORG-10 dan D-ORG-11 ditetapkan 2 Desember 2026, D-ORG-12 sampai D-ORG-15 ditetapkan 3 Desember 2026, D-ORG-16 ditetapkan 5 Desember 2026, D-ORG-17 dan D-ORG-18 ditetapkan 7 Desember 2026, D-ORG-19 ditetapkan 8 Desember 2026 (§1A) |
| Dokumen terkait | `Penyelarasan-Mockup_DOC-16.md` (COA tunggal §4.2), `Katalog-Master-Data_DOC-19.md` (DOC-19) (D-OPS-01–10), `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18) |
| Pembaca | Product Owner, Finance/Accounting (pemangku kebijakan), System Analyst, Engineering Lead |
| Mockup terkait | `Mockup-Organisasi-dan-Accounting.html` (data simulasi) |
| Dokumen terdampak | BRD, SRS, ERD, FSD, Configuration Workbook, SOP, System Diagrams, Engineering Handover, deck klien |

> Dokumen ini mencatat dampak kebutuhan baru terhadap rancangan yang sudah ada dan mengusulkan revisinya. Perubahan pada dokumen baseline baru dilakukan setelah pertanyaan di §8 dijawab.

---

## 1. Ringkasan kebutuhan

| No | Kebutuhan | Sumber |
|---|---|---|
| K-1 | Organisasi berjenjang: **Organisasi → Bisnis Unit (BU) → Project (→ sub-project) → PT**. | Gambar struktur organisasi, disederhanakan oleh D-ORG-16 |
| K-2 | Laporan keuangan tingkat bawah dapat dilihat tingkat di atasnya, **tidak sebaliknya**. | Arahan stakeholder |
| K-3 | Neraca, Laba Rugi, dan laporan standar lain tersedia **per Project** dan **per PT**. | Arahan stakeholder |
| K-4 | Setiap PT punya rekening bank sendiri. Transaksi dapat ditelusuri dan **dicocokkan dengan rekening koran** sampai tingkat paling bawah. | Arahan stakeholder |
| K-5 | Satu PT dapat ikut **beberapa project**, termasuk project di **Bisnis Unit berbeda**. | Arahan stakeholder |

---

## 1A. Keputusan stakeholder (1 Desember 2026)

| ID | Keputusan | Dampak ke rancangan |
|---|---|---|
| D-ORG-01 | **PT adalah badan hukum**: masing-masing punya rekening bank dan melapor pajak sendiri. BU dan Project adalah unit manajemen. | PT = Company. A-ORG-02 dan A-ORG-03 menjadi ketetapan. Laporan PT adalah laporan statutory. |
| D-ORG-02 | **Rekening bank boleh dipakai beberapa project**, dengan skema pencatatan yang memisahkan informasi setiap project di rekening itu. | Skema rekening bersama §3.5.1 menjadi wajib, bukan opsional. |
| D-ORG-03 | **Rekonsiliasi rekening dilakukan di tingkat "Nama Organisasi"** (hierarki tertinggi), termasuk rekening yang dipakai lintas project atau lintas BU. | Role rekonsiliasi di scope Organisasi (§3.6). Mengubah usulan v0.1 yang menempatkan rekonsiliasi di Finance PT. |
| D-ORG-04 | **Tidak ada eliminasi transaksi antar-PT** di fase pertama. | §3.7 disederhanakan. Laporan project ke atas tetap diberi label "laporan manajemen" (BR-020). |
| D-ORG-05 | **PT diinisiasi ketika ada project baru berjalan.** Organisasi bebas memilih PT mana dan berapa banyak yang terlibat di setiap project. | Siklus PT per project (§3.12): penugasan PT–Project dibuat saat project dimulai, dan PT baru perlu bisa disiapkan cepat dari template. |
| D-ORG-06 | **Pemisahan tugas rekonsiliasi disiapkan sebagai parameter setup.** Dalam praktik, tugas bisa dipegang orang yang sama atau berbeda. | Parameter CFG-P01–P03 (§3.13). Aturan SoD baru SOD-08 dan SOD-09 aktif atau nonaktif sesuai parameter. |
| D-ORG-07 | **Peringatan saat saldo project di rekening bersama mendekati negatif.** | Batas peringatan dapat diatur (CFG-P04). Default tidak memblokir (CFG-P05 = Tidak). |
| D-ORG-08 | **Penanda transaksi antar-PT dicatat sejak awal**, walau eliminasi belum dilakukan. | CFG-P06 = Ya. FR-048 naik ke P1. Eliminasi di fase berikutnya tidak perlu memperbaiki data historis. |
| D-ORG-09 | **Usulan default untuk pertanyaan yang tersisa diterima**: satu tenant untuk seluruh organisasi (OQ-ORG-02). Finance PT melihat seluruh project PT-nya (OQ-ORG-03). Mutasi rekening koran milik project di luar scope disamarkan. Biaya bersama dicatat ke project "Umum" lalu dialokasikan bulanan (OQ-ORG-06). Impor rekening koran dimulai dari CSV per bank (OQ-ORG-09). Ekuitas per project lewat sub-akun modal (OQ-ORG-10). Tanpa persentase kepemilikan (OQ-ORG-11). COA grup seragam (OQ-ORG-12). PT tetap aktif dan dapat dipakai ulang setelah project selesai (OQ-ORG-13). Alokasi mutasi tanpa project: pro-rata saldo atau project default rekening (OQ-ORG-16). Batas peringatan: satu nilai grup dengan opsi nilai khusus per rekening (OQ-ORG-17). | Semua pertanyaan §8 tertutup. Nilai angka (mis. Rp 100 jt) tetap dapat diubah lewat parameter. |
| D-ORG-10 | **Arsitektur tetap monolith custom** (D-02). ERPNext/Frappe dan Odoo adalah **acuan perilaku standar industri**, bukan platform. Core accounting berperilaku sama dengan ERPNext/Odoo. Modul inti ERP lain (Sales, Purchase, Item/Inventory, dan core standar ERP lainnya) dikembangkan di core monolith yang sama. (2 Desember 2026) | Mockup dasar tetap `Mockup-Organisasi-dan-Accounting.html`, dikembangkan dengan tampilan dashboard dari mockup acuan stakeholder. Rincian: `Analisis-Dashboard-Grup_DOC-15.md` §0. |
| D-ORG-11 | **Semua koreksi dashboard G-01–G-18 disetujui** beserta usulan OQ-DASH-02–05: pembanding KPI = periode sebelumnya, pencocokan otomatis nominal sama dan tanggal ± 3 hari, ekspor XLSX dulu, saldo real-time dan laporan besar dari snapshot. (2 Desember 2026) | Group Dashboard SCR-35, FD-29, FR-053–FR-055. |
| D-ORG-12 | **Struktur organisasi revisi** (3 Desember 2026): tingkat 3 bernama **Sub BU** (menggantikan BDO). Hierarki fleksibel: BU boleh langsung membawahi Project, Project boleh membawahi sub-project. PT dapat ditugaskan ke project atau sub-project mana pun. | ORG_UNIT `unit_type` = ORG, BU, SUB_BU, PROJECT dengan aturan induk (`Penyelarasan-Mockup_DOC-16.md` §4.1). A-ORG-04 direvisi. Role `SUB_BU_CONTROLLER`. *(Tingkat Sub BU dihapus oleh D-ORG-16.)* |
| D-ORG-13 | **COA tunggal grup (IKG)** sebagai wujud COA grup seragam. Satu akun GL per rekening bank (di bawah 1112), di buku PT pemilik. | §3.8. Kode akun mengikuti alignment §4.2. |
| D-ORG-14 | **Alur AR/AP pola ERPNext/Odoo** (SO → SI → PE, PO → PR → PI → PE). PT dan project diwariskan dari header dokumen. | Kontrak FD-17. Kepemilikan SI/PI/PE **Ditetapkan (7 Des 2026, penerapan usulan)**: milik Accounting (D-OPS-07, OQ-IKG-06 ditutup). FR-059. |
| D-ORG-15 | **Koreksi mockup kedua:** PT tetap Company. Satu voucher satu PT. Transaksi yang melibatkan PT lain dicatat sebagai pasangan jurnal antar-PT yang dibuat otomatis dan saling bertaut. | §3.7, FR-056, ACC-VAL-039. |
| D-ORG-16 | **Struktur disederhanakan** (5 Desember 2026): **Organisasi → BU → Project (→ sub-project)**. Tingkat Sub BU dihapus. Pengelompokan setara Sub BU dicatat di nama project dengan format `<Sub BU> - <Project>`, mis. "Sub BU 2.1 - Project C1". Menggantikan bagian Sub BU di D-ORG-12; hierarki fleksibel dan sub-project tetap berlaku. | `unit_type` = ORG, BU, PROJECT. DR-026: ORG→BU, BU→PROJECT, PROJECT→PROJECT (ACC-VAL-040 tetap). Role `SUB_BU_CONTROLLER` dihapus; pengawas beberapa project memakai `PROJECT_FINANCE` (atau `BU_HEAD` untuk satu BU) dengan beberapa baris scope ORG_UNIT. Laporan berjenjang tanpa subtotal Sub BU (OQ-IKG-10). OQ-IKG-07 ditutup. |
| D-ORG-17 | **PT tetap Company, sekaligus dimensi laporan** (7 Desember 2026, **Ditetapkan (7 Des 2026, penerapan usulan)**). Pendekatan A: PT tetap = Company dengan buku sendiri (D-ORG-01). PT juga tampil sebagai **dimensi laporan/filter** yang terisi otomatis dari header voucher (`company_id`), tidak diisi pengguna. COA tunggal dapat difilter per PT, per project, per BU, dan kombinasinya. | Penjelajah COA dan slicer FD-31/FR-057: filter PT = filter Company, bukan Accounting Dimension terpisah. Tidak ada kolom dimensi PT tambahan di baris jurnal; tidak ada validasi "PT dimensi ≠ Company". Menegaskan koreksi K-02 di `Penyelarasan-Mockup_DOC-16.md`. |
| D-ORG-18 | **Voucher pasangan antar-PT diposting otomatis** (7 Desember 2026, **Ditetapkan (7 Des 2026, penerapan usulan)**) tanpa approval terpisah di PT lawan. Voucher pasangan tetap terlihat di buku PT lawan (audit trail kedua PT) dan dibatalkan berpasangan. | Menutup pertanyaan approval PT lawan (FSD FD-30 R-30.2) dan OQ-OPS-18: transfer barang antar-PT (D-OPS-09) juga diposting otomatis bersama. Saldo 1130 dan 2140 selalu sama (DR-027). Finance PT lawan memantau lewat laporan antar-PT, bukan approval. |
| D-ORG-19 | **DBO (Director Business Operation) adalah role, bukan tingkat struktur** (8 Desember 2026, keputusan pengguna setelah discovery Finance, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) FIN-G-14). Struktur tetap Organisasi → BU → Project (→ sub-project) sesuai D-ORG-16. Cabang yang dalam praktik "di bawah DBO" tetap ditempatkan di BU/project; DBO mendapat scope atas BU atau project yang dipegangnya. | Tidak ada perubahan model data ORG_UNIT. **Hak akses ditetapkan 9 Des 2026:** DBO mengajukan dokumen sebagai staf dan menyetujuinya sebagai DBO. **Diubah 30 Des 2026 (DOC-25 K77):** kedua hak itu, beserta hak membaca laporan, ada di satu role sendiri, `BU_APPROVER` (kode **Usulan**), dengan satu baris scope per BU atau project. Sebelumnya dua role: pengaju dan `APPROVER`. Jejak audit mencatat role yang dipakai di setiap langkah (pengaju vs penyetuju). Aturan persetujuan atas **pengajuan DBO sendiri** **Ditetapkan 11 Des 2026** (OQ-FIN-34 ditutup): bila DBO mengajukan voucher atau MR, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju, dan langkah berikutnya (Accounting, Finance, atau Procurement) tetap berjalan. Pengecualian hanya untuk DBO; user lain tetap diblokir oleh SOD-01/OPS-SOD-01 (ACC-VAL-013). **Tingkat di unit bisnis (26 Des 2026, DOC-25 K32):** wadah bawaannya tiga tingkat, yaitu DBO (memegang beberapa lokasi, boleh dibantu **DBO Muda** yang tidak selalu ada; sebutan **DBO Utama** = DBO), Supervisor Lokasi, dan staf. Semuanya role, bukan tingkat struktur. DBO Muda hanya melihat, dan menyetujui hanya saat ditunjuk sebagai pengganti DBO (diputuskan tim proyek 31 Des 2026, K98, terbuka untuk koreksi Manajemen). |

---

## 2. Interpretasi dan asumsi

| ID | Asumsi | Status |
|---|---|---|
| A-ORG-01 | Seluruh organisasi adalah **satu tenant**. Semua PT berada di database tenant yang sama (satu database per tenant, DOC-25 K28). | **Ditetapkan** (D-ORG-09, OQ-ORG-02) |
| A-ORG-02 | **PT = badan hukum = Company** di sistem. Setiap PT punya buku besar, periode, penomoran, rekening bank, dan pelaporan pajak sendiri. | **Ditetapkan** (D-ORG-01) |
| A-ORG-03 | **BU dan Project adalah unit manajemen**, bukan badan hukum. Unit ini tidak punya buku besar sendiri. Laporannya adalah agregasi transaksi PT yang ditandai project di bawahnya. | **Ditetapkan** (D-ORG-01) |
| A-ORG-04 | Struktur manajemen berbentuk pohon dengan **kedalaman fleksibel** (D-ORG-12, D-ORG-16): ORG → BU; BU → Project; Project → sub-project. Pengelompokan setara Sub BU dicatat di nama project (`<Sub BU> - <Project>`). Setiap node punya tepat satu induk, sehingga tidak ada angka ganda di tingkat atas. Sub-project dapat dipakai sebagai **cabang** project dan diberi label tampilan "Cabang" (DOC-25 K27). | **Ditetapkan** (D-ORG-12, D-ORG-16). K1 langsung di BU 6 (OQ-IKG-07 ditutup) |
| A-ORG-05 | Relasi PT–Project adalah *many-to-many*: satu project dapat dikelola beberapa PT, dan satu PT dapat dipakai di beberapa project, termasuk lintas BU. | **Dikonfirmasi stakeholder** (3 Desember 2026), dari kebutuhan K-5 |
| A-ORG-06 | Semua PT memakai mata uang IDR (sesuai AD-004). | Asumsi |
| A-ORG-07 | Partisipasi PT di project tidak berbasis persentase kepemilikan. Laporan project menjumlahkan 100% transaksi PT yang ditandai project tersebut. | **Ditetapkan** (D-ORG-09, OQ-ORG-11) |

---

## 3. Konsep solusi yang direkomendasikan

### 3.1 Dua sumbu: legal dan manajemen

Struktur pada gambar menggabungkan dua sumbu yang berbeda sifatnya. Keduanya perlu dipisahkan di sistem:

| Sumbu | Isi | Fungsi di sistem |
|---|---|---|
| **Legal** | PT | Company: pemilik buku besar, rekening bank, pajak, periode, dan penomoran jurnal |
| **Manajemen** | Organisasi, BU, Project (dan sub-project) | Master hierarkis `ORG_UNIT`. Project dipakai sebagai **Accounting Dimension wajib** pada setiap baris jurnal |

Pertemuan kedua sumbu adalah **porsi PT–Project**, yaitu transaksi satu PT yang ditandai satu project. Semua laporan tingkat atas adalah penjumlahan porsi-porsi ini.

```mermaid
flowchart LR
    subgraph Manajemen["Sumbu manajemen (ORG_UNIT)"]
        ORG["Organisasi"] --> BU["Bisnis Unit"] --> PRJ["Project"]
    end
    subgraph Legal["Sumbu legal (Company)"]
        PT["PT<br/>buku besar, rekening bank"]
    end
    PRJ <-->|"many-to-many<br/>PT_PROJECT_ASSIGNMENT"| PT
    PT --> GL["Baris jurnal / GL_ENTRY<br/>company = PT<br/>project = wajib"]
    PRJ --> GL
    GL --> RK["Mutasi rekening koran<br/>dicocokkan ke baris jurnal bank"]
```

### 3.2 Project sebagai dimensi wajib (memakai D-01)

- Buat Accounting Dimension `project` dengan `reference_entity = ORG_UNIT`, `is_hierarchical = true`. Hanya node bertipe PROJECT yang dapat dipilih di jurnal.
- Dimensi ini **wajib untuk akun Neraca dan Laba Rugi** di setiap PT (`DIMENSION_COMPANY_SETTING.mandatory_for_balance_sheet = mandatory_for_profit_loss = true`). Tanpa ini, Neraca per project tidak dapat disusun.
- Nilai project yang boleh dipakai oleh suatu PT dibatasi oleh `PT_PROJECT_ASSIGNMENT`. Teknisnya, `DIMENSION_FILTER` per Company dibuat otomatis dari daftar penugasan.
- Filter laporan "termasuk turunan" (ERD §5.3.3) langsung mendukung laporan per project (termasuk sub-project) dan BU.

### 3.3 Laporan per tingkat

| Tingkat | Cara menyusun laporan | Catatan |
|---|---|---|
| PT (utuh) | Buku besar Company PT, semua project | Laporan statutory PT |
| Porsi PT di satu project | GL Company PT, filter `project = X` | Dasar penelusuran |
| Project | Gabungan semua PT yang ditugaskan ke project, filter `project ∈ turunan(X)` (termasuk sub-project) | Lintas Company |
| BU / Organisasi | Gabungan lintas Company, filter `project ∈ turunan(node)` | Lintas Company. Tanpa subtotal Sub BU (D-ORG-16, OQ-IKG-10) |

Laporan tingkat Project ke atas adalah **laporan manajemen lintas Company**. Laporan ini bukan konsolidasi statutory. Selama transaksi antar-PT belum dieliminasi (§3.7), laporan perlu diberi label demikian.

### 3.4 Neraca per project harus seimbang

Agar Neraca seimbang di setiap tingkat, **setiap voucher harus seimbang per project**, bukan hanya seimbang total.

| Kasus | Penanganan usulan |
|---|---|
| Transaksi satu project (mayoritas) | Seluruh baris memakai project yang sama. Otomatis seimbang. |
| Transfer kas antar-project dalam satu PT | Sistem menambahkan baris akun **"Rekening antar-project"** (due to / due from) untuk menyeimbangkan setiap project. Saldo akun ini harus nol di tingkat PT. |
| Biaya bersama PT (overhead, biaya bank umum) | Dicatat ke project penampung **"Umum – PT x"**, lalu dialokasikan ke project dengan voucher alokasi berkala. |
| Biaya bank dari rekening koran yang belum dicatat | Saat dibuat dari baris rekening koran, pengguna wajib memilih project. Default diambil dari project dominan rekening tersebut. |

Aturan ini setara dengan fitur *balancing segment* pada ERP besar dan menjadi aturan bisnis baru (BR-017).

### 3.5 Rekening bank dan rekening koran

Saat ini rekonsiliasi bank berada **di luar cakupan** baseline (ERD §1.2, FSD §1.2, checklist CL-07 dilakukan di luar sistem). Kebutuhan K-4 menjadikannya bagian inti.

```mermaid
flowchart TD
    A["Impor rekening koran<br/>per rekening PT"] --> B["Pencocokan otomatis<br/>nominal, tanggal, referensi"]
    B --> C{"Cocok?"}
    C -- Ya --> D["Tautkan baris rekening koran<br/>ke baris jurnal akun bank"]
    C -- Tidak --> E{"Ada di buku,<br/>belum di bank?"}
    E -- Ya --> F["Item dalam perjalanan<br/>mis. cek belum kliring"]
    E -- Tidak --> G["Buat jurnal dari baris rekening koran<br/>wajib pilih project"]
    G --> D
    D --> H["Saldo rekening per project<br/>= jumlah baris jurnal bank per project"]
    F --> I["Laporan rekonsiliasi bank<br/>ditandatangani Finance PT"]
    H --> I
```

Prinsip penelusurannya: rekening dimiliki PT, dan setiap mutasi rekening koran ditautkan ke baris jurnal bank. Baris jurnal itu membawa project, sehingga bisa dijumlahkan ke atas sampai BU.

#### 3.5.1 Skema pencatatan rekening bersama (D-ORG-02)

Satu rekening boleh dipakai beberapa project, termasuk lintas BU. Agar informasi setiap project tetap terpisah, berlaku aturan berikut:

| ID | Aturan | Hasilnya |
|---|---|---|
| R-BANK-01 | Setiap baris jurnal akun bank wajib memilih **rekening** (`bank_account_id`) dan **project**. | Saldo satu rekening selalu dapat dipecah: saldo rekening = Σ saldo per project. |
| R-BANK-02 | Rekening mencatat daftar project yang boleh memakainya, diturunkan dari penugasan PT–Project. Project di luar daftar ditolak. | Tidak ada project "nyasar" di rekening. |
| R-BANK-03 | **Pemindahan dana antar-project dalam rekening yang sama** dicatat sebagai jurnal internal: bank project penerima bertambah, bank project pemberi berkurang, diseimbangkan dengan akun **Rekening antar-project**. Tidak ada mutasi di rekening koran, sehingga baris ini dikecualikan dari pencocokan. | Setiap project tetap seimbang (BR-017). Akun antar-project bernilai nol di tingkat PT. |
| R-BANK-04 | Mutasi rekening koran yang belum punya jurnal (biaya admin, bunga, setoran tanpa keterangan) dijurnal dari baris rekening koran. Project wajib dipilih. Untuk rekening bersama, sistem mengusulkan **alokasi pro-rata saldo project** atau project default rekening. | Tidak ada mutasi yang tersisa tanpa project saat rekonsiliasi ditandatangani. |
| R-BANK-05 | Penerimaan dari pihak luar sebaiknya memakai **kode referensi project** (virtual account per project atau kode di berita transfer) supaya pencocokan otomatis langsung mendapat project. | Mengurangi alokasi manual. Bergantung fasilitas bank (OQ-ORG-09). |
| R-BANK-06 | Sistem memantau **saldo rekening per project**. Peringatan kuning muncul bila saldo satu project turun di bawah batas CFG-P04 (mendekati negatif). Peringatan merah muncul bila negatif (memakai dana project lain). | Peringatan tampil di Ringkasan, daftar rekening, dan saat posting. Default tidak memblokir (D-ORG-07, CFG-P05). |

Contoh di mockup (v0.7): PT B1b memakai satu rekening untuk Project A1 (BU 1) dan Project B1 (BU 2). Rekening koran dicocokkan per baris ke jurnal bertanda project. Pemindahan dana antara kedua project tercatat tanpa mutasi bank, dan saldo rekening terpecah ke kedua project. Pola yang sama berlaku untuk PT B1a, PT C1a, PT C1b (Project C1 dan C2), dan PT C3a (Project E1 dan E2).

### 3.6 Akses berjenjang

| Scope pengguna | Dapat membaca | Dapat menulis | Rekonsiliasi bank |
|---|---|---|---|
| Organisasi | Semua | Tidak otomatis. Mengikuti role per Company | **Ya**, untuk semua rekening semua PT (D-ORG-03), lewat role `GROUP_TREASURY` |
| BU / Project | Baris GL semua PT yang `project ∈ turunan(scope)` | Tidak otomatis. Mengikuti role per Company; bila CFG-P08 = Ya, dibatasi ke project dalam scope (DOC-25 K26) | Tidak. Hanya melihat mutasi yang tertaut ke project dalam scope |
| Company (PT) | Seluruh buku PT tersebut, semua project | Sesuai role | Melihat hasil. Tidak menandatangani |

Role `GROUP_TREASURY` (usulan; role wadah yang di Isykariman dipegang Finance HO, DOC-25 K25) dengan scope Organisasi memegang permission `bank.statement.import`, `bank.reconcile`, dan `bank.reconciliation.sign`. Role ini juga memegang hak membuat jurnal dari baris rekening koran di semua PT. Jurnal itu tetap tercatat di buku PT yang bersangkutan. Siapa yang memposting jurnal tersebut, dan apakah orangnya boleh sama, ditentukan oleh parameter setup (D-ORG-06, §3.13).

Aturannya:
- **Penegakan di server.** Filter baris berdasarkan `project` diterapkan di query layer dan job ekspor, sama seperti prinsip konteks tenant (NFR-001), dengan pendekatan *deny-by-default*.
- **Hak baca dan hak tulis dipisah.** Scope ORG_UNIT memberi hak **baca laporan**. Hak transaksi tetap per Company, mengikuti matriks role FSD §3.3. Pengecualiannya: rekonsiliasi bank di scope Organisasi (D-ORG-03), dan pembatasan transaksi ke project dalam scope bila CFG-P08 = Ya (DOC-25 K26).
- **Penyamaran rekening koran.** Mutasi rekening koran yang tertaut ke project di luar scope pengguna ditampilkan tersamar. Mutasi yang belum tertaut hanya terlihat oleh pengguna yang melihat seluruh PT.

### 3.7 Transaksi antar-PT

Bila PT dalam project yang sama saling bertransaksi (misalnya PT C1a menagih PT C1b), laporan project akan menghitung pendapatan dan beban ganda.

Sesuai **D-ORG-04, tidak ada eliminasi di fase pertama.** Konsekuensi dan mitigasinya:
- Laporan Project, BU, dan Organisasi diberi label "Laporan manajemen, belum dieliminasi antar-PT" (BR-020).
- **Penanda dicatat sejak awal (D-ORG-08):** akun antar-perusahaan ditandai (`is_intercompany`), dan baris jurnal ke akun tersebut wajib mengisi `counterparty_company_id` (BR-023). Dengan data ini, eliminasi di fase berikutnya tidak perlu memperbaiki data historis.

**Jurnal antar-PT berpasangan otomatis (D-ORG-15, FR-056):** mengikuti pola *Inter Company Journal Entry* ERPNext.
- Satu voucher hanya untuk satu PT. Voucher yang memuat akun atau rekening milik PT lain ditolak (ACC-VAL-039).
- Baris ke 1130 Piutang antar-PT atau 2140 Utang antar-PT wajib mengisi PT lawan, serta akun dan project di sisi PT lawan.
- Saat diposting, sistem membuat voucher pasangan di PT lawan (1130 ↔ 2140), bertaut lewat `inter_company_ref_id`. Reversal satu voucher membalik keduanya.
- **Tanpa approval PT lawan (D-ORG-18):** voucher pasangan diposting otomatis bersama voucher asal, tercatat di audit trail kedua PT, dan terlihat di buku PT lawan. Berlaku juga untuk transfer barang antar-PT (D-OPS-09, OQ-OPS-18).
- Contoh: transfer kas PT A1 → PT B1a menjadi Dr Piutang antar-PT / Cr Bank di PT A1, dan Dr Bank / Cr Utang antar-PT di PT B1a. Alokasi biaya bersama Project E2 60/40 menjadi beban + piutang antar-PT di PT C3a, dan beban + utang antar-PT di PT C3b.

### 3.8 COA grup seragam (COA tunggal grup, D-ORG-13)

Agregasi lintas PT hanya bermakna bila semua PT memakai akun yang sama. **Q-009** dijawab dengan **COA tunggal grup (IKG)**: satu master COA dengan kode akun `Penyelarasan-Mockup_DOC-16.md` §4.2, dipakai oleh semua PT lewat template PT (FR-049). Akun turunan lokal tetap dimungkinkan dan wajib dipetakan ke akun grup. Setiap rekening bank memiliki akun GL sendiri di bawah 1112, di buku PT pemiliknya (satu Bank Account ↔ satu akun GL, pola ERPNext). Ini merevisi asumsi AD-001 (COA independen per Company).

**PT sebagai filter laporan (D-ORG-17):** COA tunggal dapat difilter per PT, project, BU, dan kombinasinya. Nilai PT diambil otomatis dari Company pada header voucher, tidak diisi pengguna.

**Akun tambahan (Usulan; sejak 16 Des 2026 seluruh kode akun berstatus Usulan sampai workshop COA, DOC-25 §5):** 1111 Kas kecil, 1150 Persediaan barang, 1160 Uang muka pembelian, 2150 Barang diterima belum ditagih, 2155 Aset diterima belum ditagih, 2160 Utang penggantian karyawan, **3900 Saldo awal sementara** (penampung lawan impor saldo awal GL dan saldo awal stok; wajib nol setelah cut-over, FD-13), 4130 Pendapatan penjualan barang, 5120 Harga pokok penjualan barang, 5230 Selisih dan penyesuaian persediaan, **5240 Selisih pembulatan** (akun round-off Company). Rincian tipe dan pemakai di `Penyelarasan-Mockup_DOC-16.md` §4.2.

### 3.9 Tutup buku

- Periode tetap ditutup **per PT**.
- Laporan Project ke atas menampilkan **status kelengkapan**: berapa PT terkait yang periodenya sudah CLOSED. Laporan dianggap final bila semua PT terkait sudah tutup.
- Rekonsiliasi bank di dalam sistem menggantikan checklist CL-07 yang sebelumnya manual.

### 3.10 Perubahan struktur

Project bisa pindah BU, dan PT bisa keluar atau masuk project. Usulannya:
- `ORG_UNIT.parent_id` dan `PT_PROJECT_ASSIGNMENT` diberi masa berlaku (`valid_from`, `valid_to`).
- Laporan memakai struktur **per tanggal laporan** secara default, dengan opsi "struktur saat ini" untuk perbandingan. Pendekatan ini menjawab risiko yang sudah tercatat di ERD §14.3.

### 3.11 Kinerja

- Semua PT berada di satu database tenant (DOC-25 K28), sehingga agregasi lintas Company adalah query biasa, bukan lintas database.
- Grain `ACCOUNT_BALANCE` ditetapkan `(company, periode, akun, Cost Center, project)` dan diperbarui sinkron saat posting (7 Des 2026, DOC-06 D-03, QD-008 ditutup). Laporan tingkat Organisasi menjumlahkannya per PT, periode, akun, dan project.
- Tabel bantu `ORG_UNIT_CLOSURE` (ancestor, descendant) dipakai untuk query "semua turunan" yang cepat.

### 3.12 Siklus PT per project (D-ORG-05)

Organisasi bebas memilih PT mana dan berapa banyak yang terlibat setiap kali project baru dimulai. PT bisa berupa PT yang sudah ada (dipakai ulang) atau PT baru yang diinisiasi untuk project tersebut.

```mermaid
flowchart TD
    A["Project baru disetujui"] --> B["Buat node Project di bawah BU<br/>atau project induk, ORG_UNIT"]
    B --> C["Pilih PT yang terlibat<br/>jumlah bebas"]
    C --> D{"PT sudah ada<br/>di sistem?"}
    D -- Ya --> E["Tambah penugasan PT–Project<br/>berlaku mulai tanggal project"]
    D -- Tidak --> F["Inisiasi Company PT baru dari template grup<br/>COA grup, kebijakan, series, aturan approval"]
    F --> G["Daftarkan rekening bank PT"]
    G --> E
    E --> H["Sistem memperbarui otomatis<br/>filter dimensi project dan daftar project per rekening"]
    H --> I["PT mulai bertransaksi<br/>untuk project tersebut"]
    I --> J{"Project selesai?"}
    J -- Ya --> K["Penugasan diakhiri<br/>valid_to = tanggal selesai"]
    K --> L["PT tetap ada dan dapat<br/>ditugaskan ke project lain"]
```

Dampaknya ke rancangan:

| Aspek | Dampak | Usulan |
|---|---|---|
| Frekuensi pembuatan Company | Setup Company baseline memakai 17 langkah (Workbook §4.2). Ini terlalu berat bila PT sering diinisiasi. | **Template PT grup**: Company baru menyalin COA grup, kebijakan, tipe voucher, series, aturan approval, dan checklist dalam satu langkah (FR-049). |
| Initial setup tenant | Presisi dan pembulatan berlaku per tenant (AD-008). | Tidak perlu diulang per PT baru. |
| Penugasan PT–Project | Penugasan menjadi kegiatan rutin. | Layar khusus Company–Project Assignment (SCR-28) di menu Settings, dengan audit dan masa berlaku. |
| Project selesai | PT tidak boleh lagi mencatat transaksi baru ke project itu, tetapi riwayatnya tetap utuh. | `valid_to` pada penugasan. Posting setelah tanggal itu ditolak (BR-018). |
| Pajak | PT melapor pajak sendiri (D-ORG-01). | Laporan per PT tetap menjadi dasar pelaporan pajak. Perhitungan pajak tetap di luar cakupan baseline. |

### 3.13 Parameter setup grup (usulan CFG-P)

Parameter berikut diatur sekali di tingkat Organisasi dan berlaku untuk semua PT. ID melanjutkan bagian Configuration Workbook (CFG-A sampai CFG-O). Semua parameter dapat dicoba di tab **Parameter Setup** pada mockup.

| ID | Parameter | Nilai | Default usulan | Keputusan |
|---|---|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` (Treasury Grup menyiapkan draft, Finance PT memposting) / `PREPARE_POST` (Treasury Grup menyiapkan dan memposting) | `PREPARE` | D-ORG-06 |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Ya / Tidak | Tidak | D-ORG-06 |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Ya / Tidak | Tidak | D-ORG-06 |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Nominal (Rp) | Rp 100.000.000 (**Ditetapkan (7 Des 2026, penerapan usulan)** sebagai default; dapat diubah lewat parameter, D-ORG-09) | D-ORG-07 |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Ya / Tidak | Tidak | D-ORG-07 |
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya / Tidak | Ya | D-ORG-08 |
| CFG-P08 | Batasi transaksi user ber-scope BU atau Project ke project dalam scope-nya | Ya / Tidak | Tidak (Isykariman: Ya, **Usulan**) | DOC-25 K26 |

Aturan pemisahan tugas baru, melengkapi SOD-01–SOD-07 di FSD §3.4:

| ID | Aturan | Aktif bila |
|---|---|---|
| SOD-08 | Pembuat draft jurnal dari baris rekening koran tidak boleh memposting jurnal yang sama. | CFG-P02 = Tidak |
| SOD-09 | Penyiap rekonsiliasi bank tidak boleh menandatangani rekonsiliasi yang sama. | CFG-P03 = Tidak |

Pelanggaran keduanya ditolak dengan pesan ACC-VAL-013 (pelanggaran SoD). Perubahan parameter CFG-P tercatat di audit trail dengan nilai sebelum dan sesudah. Sejak 31 Desember 2026, perubahan CFG-P01, P02, P03, P05, P06, dan P08 berlaku setelah disetujui Finance Controller (DOC-25 K93).

---

## 4. Tambahan model data (usulan)

> **Diganti 17 Des 2026 (audit arsitektur):** diagram usulan yang dulu ada di sini sudah dipindah dan dilengkapi di DOC-06 §5.10 (SA-10 Struktur manajemen) dan §5.11 (SA-11 Bank dan rekonsiliasi). Salinan lama dihapus karena atributnya berbeda (PK `id`, `BANK_ACCOUNT` tanpa `bank_code`, `currency` bukan `currency_code`). Acuan model data hanya DOC-06.

Perubahan pada entitas yang sudah ada:

| Entitas | Perubahan |
|---|---|
| `USER_ROLE_ASSIGNMENT` | `scope_type` ditambah `ORG_UNIT`, plus kolom `org_unit_id`. Scope ORG_UNIT hanya memberi hak baca laporan. |
| `VOUCHER_LINE`, `GL_ENTRY` | Kolom dimensi `project` (wajib). Tambah `bank_account_id` untuk baris akun bank dan `counterparty_company_id` untuk transaksi antar-PT. |
| `ACCOUNT` | Atribut `is_intercompany`. Akun "Rekening antar-project" sebagai akun sistem. |
| `ACCOUNT_BALANCE` | Grain ditambah `project`. |
| `DIMENSION_FILTER` | Dibuat otomatis dari `PT_PROJECT_ASSIGNMENT`. |

---

## 5. Kebutuhan baru (draft)

ID melanjutkan penomoran di SRS. Prioritas adalah usulan.

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-040 | P0 | Sistem menyimpan hierarki manajemen Organisasi → BU → Project (→ sub-project) dengan masa berlaku (D-ORG-16). | Project baru dapat dibuat di bawah BU atau project induk. Perpindahan induk tercatat dengan tanggal efektif. |
| FR-041 | P0 | Sistem menyimpan penugasan PT ke satu atau lebih project, lintas BU. | Jurnal PT dengan project yang tidak ditugaskan ditolak (pesan baru ACC-VAL-033). |
| FR-042 | P0 | Setiap baris jurnal wajib bertanda project, termasuk akun Neraca. | Baris tanpa project ditolak (ACC-VAL-010). |
| FR-043 | P0 | Laporan standar (Neraca, Laba Rugi, Neraca Saldo, Buku Besar) tersedia per node manajemen dan per porsi PT–Project, dengan drill-down sampai jurnal. | Total node = jumlah anak-anaknya. Neraca setiap node seimbang. |
| FR-044 | P0 | Scope akses baca per node manajemen: pengguna melihat node dan turunannya, tidak ke atas. | Uji akses negatif untuk node atas dan node saudara, termasuk lewat API dan ekspor. |
| FR-045 | P0 | Master rekening bank per PT yang terhubung ke akun GL. | Baris jurnal akun bank wajib memilih rekening. |
| FR-046 | P0 | Impor rekening koran, pencocokan otomatis/manual ke baris jurnal bank, dan pembuatan jurnal dari baris rekening koran, dilakukan oleh pengguna scope Organisasi (D-ORG-03). | Setiap baris rekening koran berstatus MATCHED, UNMATCHED, atau IGNORED dengan alasan. |
| FR-047 | P0 | Laporan rekonsiliasi bank per rekening per periode, termasuk saldo per project, ditandatangani di tingkat Organisasi. | Saldo buku + item rekonsiliasi = saldo rekening koran. Tanda tangan ditolak bila masih ada mutasi tanpa project. |
| FR-048 | P1 | Penanda transaksi antar-PT (`counterparty_company_id`) wajib sejak awal (D-ORG-08). Tanpa eliminasi di fase pertama (D-ORG-04). | Baris akun antar-perusahaan tanpa PT lawan ditolak. Nilai antar-PT dapat difilter pada laporan. |
| FR-049 | P0 | Inisiasi Company PT baru dari template grup (COA, kebijakan, tipe voucher, series, aturan approval, checklist) saat project dimulai. | PT baru siap bertransaksi tanpa mengulang setup baseline. Penyimpangan dari template tercatat. |
| FR-050 | P0 | Pemindahan dana antar-project dalam satu rekening tanpa mutasi bank (R-BANK-03). | Saldo per project berubah. Akun antar-project nol di tingkat PT. Baris tidak muncul sebagai item rekonsiliasi. |
| FR-051 | P1 | Saldo rekening per project dengan peringatan dini (R-BANK-06): kuning di bawah batas CFG-P04, merah saat negatif. Blokir opsional (CFG-P05). | Peringatan muncul di Ringkasan, daftar rekening, dan saat posting. Dengan CFG-P05 = Ya, posting yang membuat saldo negatif ditolak. |
| FR-052 | P0 | Parameter setup grup CFG-P01–P06 yang dikelola di tingkat Organisasi, termasuk pemisahan tugas yang dapat diaktifkan (SOD-08, SOD-09). | Perubahan parameter berlaku untuk transaksi berikutnya dan tercatat di audit trail. |

| ID | Aturan bisnis baru |
|---|---|
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun "Rekening antar-project" yang saldonya nol di tingkat PT. |
| BR-018 | PT hanya boleh memakai project yang ditugaskan kepadanya pada tanggal posting. |
| BR-019 | Scope ORG_UNIT memberi hak baca laporan saja. Hak transaksi tetap per Company. Pengecualian: rekonsiliasi bank di scope Organisasi (BR-021), dan tugas DBO di BU atau project yang dipegangnya (`BU_APPROVER`, DOC-25 K77). |
| BR-020 | Laporan Project ke atas diberi label "laporan manajemen" sampai eliminasi antar-PT tersedia. |
| BR-021 | Rekonsiliasi semua rekening bank semua PT dilakukan dan ditandatangani oleh role di scope Organisasi. |
| BR-022 | Setiap baris jurnal akun bank wajib memilih rekening dan project yang terdaftar untuk rekening itu (R-BANK-01, R-BANK-02). |
| BR-023 | Bila CFG-P06 = Ya, setiap baris jurnal ke akun antar-perusahaan wajib mengisi PT lawan transaksi, dan PT lawan harus berbeda dari PT pencatat. |

| ID | Nonfungsional |
|---|---|
| NFR-017 | Filter baris berdasarkan scope ORG_UNIT diterapkan di server untuk layar, API, ekspor, dan job. Kegagalan bersifat *deny-by-default*. |
| NFR-018 | Laporan tingkat Organisasi dengan seluruh PT memenuhi target NFR-006 (P95 ≤ 2 detik) memakai saldo agregat, atau dialihkan ke ekspor. |

---

## 6. Usulan revisi ke dokumen yang ada

| Dokumen | Bagian | Revisi usulan |
|---|---|---|
| BRD | §5.3 di luar baseline | Laporan manajemen lintas PT masuk cakupan. Konsolidasi statutory dengan eliminasi tetap fase lanjutan. |
| SRS | Q-005, Q-009, Q-012 | Q-005: rekonsiliasi bank masuk cakupan. Q-009: COA grup seragam. Q-012: laporan multi-Company manajemen dibutuhkan. |
| SRS | §5 kebutuhan | Tambah FR-040–FR-048, BR-017–BR-020, NFR-017–NFR-018. |
| ERD | §1.2, AD-001, QD-001, QD-008 | Bank reconciliation masuk cakupan. AD-001 menjadi COA grup. QD-001 ditutup dengan struktur §3.1. QD-008 menjadi grain saldo per project. |
| ERD | §5 | Tambah area subjek SA-10 Struktur manajemen dan SA-11 Bank (entitas §4). Revisi `USER_ROLE_ASSIGNMENT`. |
| FSD | FDD-10, GAP-04 | Company switcher tetap untuk transaksi. Tambah **node switcher** untuk laporan. GAP-04 ditutup sebagian. |
| FSD | §3 role | Tambah role baca bertingkat, misalnya `BU_HEAD`, `PROJECT_FINANCE` (boleh beberapa scope project, D-ORG-16), dengan permission `report.view` + scope ORG_UNIT. Tambah role `GROUP_TREASURY` (scope Organisasi) untuk impor rekening koran, rekonsiliasi, dan tanda tangan. |
| FSD | FD-03 Company | Tambah alur "Inisiasi PT dari template grup" dan penugasan PT–Project saat project dimulai (§3.12). |
| FSD | §3.4 SoD | Tambah SOD-08 dan SOD-09 yang aktif sesuai parameter CFG-P02 dan CFG-P03 (§3.13). |
| FSD | FD-02 Initial Setup | Tambah bagian parameter grup CFG-P01–P06, atau layar Group Parameters (SCR-29) terpisah di menu Settings. |
| FSD | §4 layar, §5 FD, §6 ACC-VAL | Layar baru: Struktur Organisasi, Penugasan PT–Project, Rekening Bank, Rekening Koran, Rekonsiliasi Bank, Laporan per Node. FD baru. ACC-VAL-033 (project tidak ditugaskan ke PT) dan ACC-VAL-034 (voucher tidak seimbang per project). |
| FSD | CL-07 | Rekonsiliasi bank di dalam sistem menjadi item checklist otomatis. |
| Configuration Workbook | Bagian baru | Bagian 2.P "Parameter grup" (CFG-P01–P06). Template struktur organisasi, penugasan PT–Project, rekening bank per PT beserta project yang memakainya, dan aturan pencocokan rekening koran. Langkah setup §4.2 dipecah menjadi setup grup (sekali) dan inisiasi PT dari template (per PT baru). |
| SOP | Bagian baru | SOP rekonsiliasi bank, SOP alokasi biaya bersama, SOP perubahan struktur organisasi. Revisi SOP tutup buku. |
| System Diagrams | Bagian baru | Use case dan swimlane rekonsiliasi bank serta pelaporan berjenjang. |
| Engineering Handover | §9 urutan build | Tambah milestone struktur organisasi + scope baca dan milestone bank + rekonsiliasi. |
| Deck klien | Slide 19 | "Rekonsiliasi bank" dipindah dari "Belum termasuk" bila disetujui. |

---

## 7. Catatan untuk mockup

`Mockup-Organisasi-dan-Accounting.html` memakai penyederhanaan berikut. Semuanya perlu disempurnakan pada desain final.

| Penyederhanaan | Kondisi sebenarnya |
|---|---|
| Satu periode (November 2026) tanpa saldo awal | Multi-periode dengan saldo awal dan pembanding |
| COA 9 akun | COA grup lengkap |
| Jurnal multi-project hanya untuk pemindahan dana antar-project | Jurnal lain juga bisa multi-project dengan baris "Rekening antar-project" (BR-017) |
| Tidak ada transaksi antar-PT | Penanda antar-PT disarankan sejak awal (§3.7) |
| Biaya bank yang belum dicatat hanya diberi usulan alokasi | Dijurnal dari baris rekening koran dengan pilihan project |
| Tanda tangan rekonsiliasi hanya tombol nonaktif | Alur tanda tangan dengan audit |
| Parameter Setup hanya mengubah tampilan di sesi browser dan tidak tersimpan | Disimpan, diaudit, dan berlaku untuk transaksi berikutnya |
| Peringatan saldo dihitung dari saldo akhir periode | Dihitung saat setiap posting (saldo berjalan) |
| Struktur organisasi mengikuti gambar dengan nama placeholder | Data master riil |

Kebijakan yang dipakai di mockup (lihat tab "Aturan Akses"):
- **Sesuai keputusan:** rekening bersama lintas project dan lintas BU (PT B1b, PT C1b, PT H2a), rekonsiliasi di tingkat Organisasi, tanpa eliminasi antar-PT, parameter pemisahan tugas, dan peringatan saldo mendekati negatif.
- **Ditetapkan (D-ORG-09):** Finance PT melihat seluruh project PT-nya. Pengguna tingkat project tidak melihat mutasi rekening koran milik project lain di rekening yang sama (disamarkan).

---

## 8. Pertanyaan yang perlu dijawab

Per 7 Desember 2026 seluruh pertanyaan di tabel ini berstatus **Closed**: OQ-ORG lewat D-ORG-09 (status baris diselaraskan di v1.4), OQ-IKG lewat bagan stakeholder, D-ORG-16, dan penerapan usulan 7 Desember 2026. Pertanyaan approval voucher pasangan di PT lawan (FSD FD-30 R-30.2) ditutup oleh D-ORG-18.

| ID | Pertanyaan | Dampak | Usulan awal / Status |
|---|---|---|---|
| OQ-ORG-01 | Apakah PT = badan hukum dengan pembukuan sendiri, dan BU/Sub BU/Project = unit manajemen saja? | Fondasi seluruh model | **Closed** → D-ORG-01 |
| OQ-ORG-02 | Apakah seluruh organisasi adalah satu tenant? | Isolasi dan agregasi | **Closed** → D-ORG-09: ya, satu tenant |
| OQ-ORG-03 | Apakah Finance PT boleh melihat seluruh project yang diikuti PT-nya? | Aturan akses | **Closed** → D-ORG-09: ya |
| OQ-ORG-04 | Siapa pemilik rekonsiliasi rekening yang dipakai lintas project atau lintas BU? | Proses dan akses | **Closed** → D-ORG-03 (tingkat Organisasi) |
| OQ-ORG-05 | Apakah rekening bank wajib per project, atau boleh dipakai bersama? | Kemudahan rekonsiliasi per project | **Closed** → D-ORG-02 (boleh bersama, dengan skema §3.5.1) |
| OQ-ORG-06 | Bagaimana biaya bersama PT dialokasikan ke project (dasar dan frekuensi)? | BR-017, laporan project | **Closed** → D-ORG-09: project "Umum" + alokasi bulanan |
| OQ-ORG-07 | Apakah penanda transaksi antar-PT tetap dicatat sejak awal walau tanpa eliminasi? | Kemudahan eliminasi di fase berikutnya | **Closed** → D-ORG-04 (tanpa eliminasi) dan D-ORG-08 (penanda ya) |
| OQ-ORG-08 | Bila struktur berubah, laporan historis memakai struktur saat itu atau struktur saat ini? | Model masa berlaku | **Closed** → D-ORG-09: struktur per tanggal laporan |
| OQ-ORG-09 | Bank apa saja, dan format rekening koran apa yang tersedia (CSV, MT940, API)? | Desain impor | **Closed** → D-ORG-09: mulai dari CSV per bank |
| OQ-ORG-10 | Apakah Neraca per project perlu menampilkan ekuitas per project (modal yang ditempatkan PT di project)? | Kebijakan akuntansi, akun ekuitas | **Closed** → D-ORG-09: ya, lewat sub-akun modal per project |
| OQ-ORG-11 | Apakah partisipasi PT di project berbasis persentase (mis. kerja sama operasi)? | Bila ya, perlu konsolidasi proporsional | **Closed** → D-ORG-09: tidak (A-ORG-07) |
| OQ-ORG-12 | Apakah COA seragam untuk seluruh PT dapat disepakati? | Agregasi lintas PT (Q-009) | **Closed** → D-ORG-09 dan D-ORG-13: COA tunggal grup, akun lokal dipetakan |
| OQ-ORG-13 | Setelah project selesai, apakah PT dapat langsung ditugaskan ke project lain, atau ada proses penutupan PT? | Siklus PT, arsip | **Closed** → D-ORG-09: PT tetap aktif dan dapat dipakai ulang |
| OQ-ORG-14 | Di tingkat Organisasi, apakah petugas rekonsiliasi juga memposting jurnal dari rekening koran, atau hanya menyiapkan draft untuk Finance PT? | Role `GROUP_TREASURY`, SoD | **Closed** → D-ORG-06 (diatur lewat parameter CFG-P01–P03) |
| OQ-ORG-15 | Bila saldo satu project di rekening bersama menjadi negatif, apakah diblokir atau cukup peringatan? | R-BANK-06 | **Closed** → D-ORG-07 (peringatan saat mendekati negatif, blokir opsional) |
| OQ-ORG-17 | Berapa nilai batas peringatan CFG-P04? Satu nilai untuk semua rekening, atau per rekening/project? | Ketepatan peringatan | **Closed** → D-ORG-09: satu nilai grup (default Rp 100.000.000), dengan opsi nilai khusus per rekening |
| OQ-IKG-01 | Project E1 muncul dua kali: dua project berbeda atau satu project lintas induk? | Rollup tingkat atas | **Closed** oleh bagan struktur stakeholder (REF-03): E1 di Sub BU 3.1 dan E1 langsung di BU 5 adalah dua project berbeda. |
| OQ-IKG-02 | Apakah sub-project di tingkat 5 (D1, H2, J1, K1.1, K2, L1, M1.1, M2.1, N1) akan punya PT sendiri? | Penugasan PT, laporan | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)**: sub-project = project anak; PT ditugaskan ke sub-project bila sudah ada. |
| OQ-IKG-03 | Nama ganda (E1 di Sub BU 3.1 dan BU 5, H2 di bawah G1 dan E1, K1 di bawah K1, M1 dan M2 di bawah M1): salah ketik atau memang? | Data master | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)**: akhiran pembeda nama dipertahankan. |
| OQ-IKG-04 | Unit tanpa PT (H1, J1, K1 dan sub-project-nya, M1, M2, Sub BU 4.3/6.2/7.1): benar? | Struktur | **Closed** oleh bagan (REF-03): benar, tampil dengan tanda "belum ada PT". Sejak D-ORG-16, Sub BU kosong tidak ada lagi sebagai node. |
| OQ-IKG-07 | Project K1 bergaris ke Sub BU 6.1 dan 6.2 di bagan: satu node tidak boleh punya dua induk (A-ORG-04). | Rollup BU 6 | **Closed** → D-ORG-16 (5 Desember 2026): K1 langsung di BU 6 dengan nama "Sub BU 6.1/6.2 - Project K1". |
| OQ-IKG-08 | Kotak "Project" di tingkat 5 bagan berwarna PT: sub-project atau PT yang belum dinamai? | Penugasan PT | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)**: kotak "Project" tingkat 5 = sub-project tanpa PT. |
| OQ-IKG-09 | Garis ke tingkat 5 bagan tumpang-tindih: PT mana melayani project mana? | Penugasan PT | **Closed** (3 Desember 2026): disengaja, PT–Project many-to-many (A-ORG-05). Penugasan dibaca dari garis bagan (DOC-16 §4.1); daftar final di CFG-Q02. |
| OQ-IKG-05 | Tarif dan dasar pengenaan PPN untuk faktur grup? | Alur AR/AP | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)**: tarif PPN = parameter CFG-P07, default 11%; nilai efektif boleh diubah tim pajak tanpa perubahan sistem. |
| OQ-IKG-06 | Sales Invoice, Purchase Invoice, Payment Entry milik Accounting (pola ERPNext) atau modul Sales/Purchase? | Ruang lingkup, FR-059 | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)** → D-OPS-07: SI, PI, dan PE milik Accounting. |
| OQ-IKG-10 | Apakah laporan tetap perlu subtotal per kelompok "Sub BU"? | Laporan berjenjang, model ORG_UNIT | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)**: tanpa subtotal kelompok; `project_group` tidak dibuat. |
| OQ-IKG-11 | Apakah sub-project (tingkat di bawah project, mis. D1, H2, J1, K1.1, L1, N1) tetap dipakai? | Struktur, penugasan PT | **Closed** — **Ditetapkan (7 Des 2026, penerapan usulan)**: sub-project tetap dipakai (D-ORG-12, D-ORG-16). |
| OQ-ORG-16 | Mutasi rekening bersama yang tidak jelas project-nya dialokasikan dengan dasar apa? | R-BANK-04 | **Closed** → D-ORG-09: pro-rata saldo project, atau project default rekening |

---

## 9. Risiko

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Project tidak diisi atau salah diisi | Laporan project tidak akurat | Dimensi wajib, filter per PT (BR-018), validasi saat posting |
| Rekening bersama lintas project | Rekonsiliasi per project sulit, potensi kebocoran data antar-scope | Kebijakan rekening per project, penyamaran mutasi |
| Transaksi antar-PT tidak dieliminasi | Pendapatan dan beban project tampak lebih besar | Penanda intercompany, label "laporan manajemen" (BR-020) |
| COA berbeda antar-PT | Agregasi tidak bermakna | COA grup seragam (§3.8) |
| Perubahan struktur organisasi | Laporan historis berubah tanpa disadari | Masa berlaku dan laporan per tanggal (§3.10) |
| Volume data lintas PT besar | Laporan tingkat Organisasi lambat | Saldo agregat per project dan closure table (§3.11) |

---

## 10. Langkah berikutnya

1. Workshop dengan pemangku kebijakan Accounting memakai mockup untuk menjawab OQ-ORG-01 sampai OQ-ORG-12.
2. Setelah disetujui, terapkan revisi §6 ke dokumen baseline. Ini mencakup kenaikan versi SRS, ERD, dan FSD, serta pembaruan RTM.
3. Rinci FD baru untuk struktur organisasi, rekening bank, dan rekonsiliasi di FSD, beserta layar dan kode ACC-VAL baru.
4. Perbarui urutan build di Engineering Handover. Struktur organisasi dan scope baca sebaiknya dibangun bersamaan dengan M1–M2, karena memengaruhi model akses dan dimensi sejak awal. Template PT grup (FR-049) masuk M1. Rekening bank dan rekonsiliasi (FR-045–FR-047, FR-050) menjadi milestone tersendiri setelah M3.

---

## 11A. Alokasi ID untuk dokumen baseline

Sumber tunggal ID baru yang dipakai saat revisi diterapkan ke dokumen baseline. ID melanjutkan penomoran yang sudah ada.

| Jenis | ID baru | Isi | Dokumen |
|---|---|---|---|
| Kebutuhan | FR-040–FR-052, BR-017–BR-023, NFR-017–NFR-018 | §5 | SRS, RTM |
| User story | US-040–US-052 (satu per FR) | Turunan FR-040–FR-052 | User Stories, RTM |
| Role | `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE` (`SUB_BU_CONTROLLER` dihapus oleh D-ORG-16) | §3.6 | FSD §3 |
| Permission | `org.manage`, `pt_assignment.manage`, `pt.initiate`, `group_param.manage`, `bank_account.manage`, `bank.statement.import`, `bank.reconcile`, `bank.reconciliation.sign`, `bank.internal_transfer` | §3.5, §3.6, §3.12, §3.13 | FSD §3 |
| SoD | SOD-08, SOD-09 | §3.13 | FSD §3.4 |
| Layar | SCR-27 Struktur Organisasi · SCR-28 Penugasan PT–Project · SCR-29 Parameter Grup · SCR-30 Rekening Bank · SCR-31 Bank Statement & Matching · SCR-32 Rekonsiliasi Bank · SCR-33 Hierarchical Reports (node switcher) · SCR-34 Company Setup from Template | §3 | FSD §4 |
| Desain fungsional | FD-22 Struktur organisasi dan penugasan PT–Project · FD-23 Inisiasi PT dari template · FD-24 Parameter grup · FD-25 Rekening bank dan skema rekening bersama · FD-26 Rekening koran, pencocokan, dan jurnal dari rekening koran · FD-27 Rekonsiliasi bank dan tanda tangan · FD-28 Laporan berjenjang dan scope baca | §3 | FSD §5 |
| Pesan validasi | ACC-VAL-033 project tidak ditugaskan ke PT pada tanggal posting · ACC-VAL-034 voucher tidak seimbang per project · ACC-VAL-035 baris bank tanpa rekening, atau project tidak terdaftar di rekening · ACC-VAL-036 PT lawan wajib untuk akun antar-perusahaan · ACC-VAL-037 posting membuat saldo project negatif (CFG-P05 = Ya) · ACC-VAL-038 rekonsiliasi belum dapat ditandatangani | §3, §5 | FSD §6, SOP-16 |
| Peringatan | ACC-WARN-001 saldo project mendekati negatif · ACC-WARN-002 saldo project negatif | R-BANK-06 | FSD §6 |
| Checklist | CL-07 diubah menjadi otomatis: rekonsiliasi semua rekening PT sudah ditandatangani di sistem · CL-08 (baru, tidak blocking): tidak ada saldo project negatif tanpa penjelasan | §3.9 | FSD FD-14, Workbook, SOP |
| Konfigurasi | CFG-P01–P06 parameter grup · CFG-Q01 struktur BU/Project/sub-project · CFG-Q02 penugasan PT–Project · CFG-Q03 rekening bank per PT dan project pemakainya · CFG-Q04 aturan pencocokan otomatis · CFG-Q05 format impor rekening koran per bank · CFG-Q06 project default rekening · CFG-Q07 template PT grup | §3.13 | Workbook |
| SOP | SOP-21 Rekonsiliasi bank dan rekening koran · SOP-22 Pemindahan dana antar-project dan pemantauan saldo project · SOP-23 Inisiasi PT dan penugasan project baru · SOP-24 Alokasi biaya bersama PT · SOP-25 Perubahan struktur organisasi | §3 | SOP |
| Model data | SA-10 Struktur manajemen · SA-11 Bank dan rekonsiliasi · DR-021–DR-025 aturan integritas · keputusan ERD D-09–D-12 | §4 | ERD |
| Diagram detail | UCD-03 Use case struktur organisasi dan bank (§2.3, matriks pindah ke §2.4) · SWL-13 Rekonsiliasi bank tingkat Organisasi · SWL-14 Inisiasi PT untuk project baru · SWL-15 Pemindahan dana antar-project dan pemantauan saldo · SD-08 Impor dan pencocokan rekening koran · SD-09 Laporan berjenjang dengan scope baca · UC-24–UC-30 | §3 | System Diagrams |
| Diagram ringkas | Activity 2.6 Rekonsiliasi bank rekening bersama · Activity 2.7 Inisiasi PT untuk project baru · Class 4.4 Struktur organisasi dan bank | §3 | System Diagrams Ringkas |

---

## 11. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 1 Desember 2026 | Versi awal: konsep dua sumbu, model data, kebutuhan draft, usulan revisi, pertanyaan terbuka. |
| 0.2 | 1 Desember 2026 | Keputusan D-ORG-01–D-ORG-05 dicatat (§1A). Skema rekening bersama (§3.5.1). Rekonsiliasi pindah ke tingkat Organisasi (§3.6). Tanpa eliminasi di fase pertama (§3.7). Siklus PT per project (§3.12). Kebutuhan FR-049–FR-051 dan BR-021–BR-022 ditambahkan. FR-046/FR-047 naik ke P0, FR-048 turun ke P2. OQ-ORG-01, 04, 05 ditutup. OQ-ORG-13–OQ-ORG-16 ditambahkan. |
| 0.3 | 1 Desember 2026 | Keputusan D-ORG-06–D-ORG-08 dicatat. Parameter setup grup CFG-P01–P06 dan aturan SoD SOD-08, SOD-09 (§3.13). R-BANK-06 menjadi peringatan dini dua tingkat. FR-048 naik ke P1, FR-051 diperinci, FR-052 dan BR-023 ditambahkan. OQ-ORG-07, 14, 15 ditutup. OQ-ORG-17 ditambahkan. |
| 1.0 | 1 Desember 2026 | Disetujui. D-ORG-09 mencatat penerimaan usulan default untuk semua pertanyaan tersisa. Alokasi ID untuk dokumen baseline (§11A). Revisi §6 diterapkan ke dokumen baseline, lihat `Daftar-Versi-Dokumen_DOC-14.md`. |
| 1.1 | 2 Desember 2026 | D-ORG-10 (monolith custom, ERPNext/Odoo sebagai acuan perilaku, modul inti ERP di core yang sama) dan D-ORG-11 (koreksi dashboard G-01–G-18 dan usulan OQ-DASH disetujui) ditambahkan di §1A. |
| 1.2 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP (`Penyelarasan-Mockup_DOC-16.md`): D-ORG-12–15 di §1A, A-ORG-04 hierarki fleksibel, jurnal antar-PT berpasangan otomatis di §3.7, COA tunggal grup di §3.8, OQ-IKG-01–06 di §8. Istilah BDO diganti Sub BU di seluruh dokumen. |
| 1.2.1 | 3 Desember 2026 | Struktur mengikuti bagan stakeholder (REF-03, `Penyelarasan-Mockup_DOC-16.md` v1.1): OQ-IKG-01 dan 04 ditutup, OQ-IKG-02/03 diperbarui, OQ-IKG-07–09 ditambahkan. Contoh rekening bersama §3.5 diganti PT C1c (Project C1 dan C2) sesuai mockup v0.6. |
| 1.2.2 | 3 Desember 2026 | A-ORG-05 (PT–Project many-to-many) dikonfirmasi stakeholder. OQ-IKG-09 ditutup. Contoh rekening bersama §3.5 diganti PT B1b lintas BU sesuai mockup v0.7. |
| 1.3 | 5 Desember 2026 | D-ORG-16 di §1A: tingkat Sub BU dihapus, struktur Organisasi → BU → Project (→ sub-project), pengelompokan dicatat di nama project. D-ORG-12 diberi catatan. K-1, A-ORG-03/04, §3.1–§3.3, §3.6, §3.7, §3.10, §3.12, §4, FR-040, §6, §11A disesuaikan; role `SUB_BU_CONTROLLER` dihapus. OQ-IKG-07 ditutup; OQ-IKG-10 dan OQ-IKG-11 ditambahkan. |
| 1.4 | 7 Desember 2026 | Penerapan usulan: D-ORG-17 (PT tetap Company sekaligus dimensi laporan/filter otomatis) dan D-ORG-18 (voucher pasangan antar-PT diposting otomatis tanpa approval PT lawan, menutup R-30.2) di §1A dan §3.7; D-ORG-14 kepemilikan SI/PI/PE ditetapkan (D-OPS-07). §3.8 ditambah filter PT dan akun COA tambahan (termasuk 3900 Saldo awal sementara dan 5240 Selisih pembulatan). OQ-IKG-02/03/05/06/08/10/11 ditutup dengan nilai akhir. Status OQ-ORG-02/03/06/08–13/16/17, A-ORG-01, A-ORG-07, catatan akses §7, dan default CFG-P04 diselaraskan dengan D-ORG-09. |
| 1.5 | 8 Desember 2026 | D-ORG-19: DBO adalah role, bukan tingkat struktur; pemetaan role sistem usulan `BU_HEAD`/`PROJECT_FINANCE`; hak input/approval OQ-FIN-04 (DOC-23). |
| 1.5.1 | 9 Desember 2026 | D-ORG-19: hak DBO ditetapkan, satu user dua role (staf/pengaju dan penyetuju DBO); persetujuan atas pengajuan sendiri OQ-FIN-34. |
| 1.5.2 | 9 Desember 2026 | D-ORG-19: aturan persetujuan atas pengajuan DBO sendiri ditahan (OQ-FIN-34); SOD-01/OPS-SOD-01 berlaku apa adanya selama ditahan. |
| 1.5.3 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Dokumen terkait); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 1.6 | 11 Desember 2026 | D-ORG-19: aturan persetujuan atas pengajuan DBO sendiri ditetapkan 11 Des 2026 (OQ-FIN-34 ditutup): langkah persetujuan DBO otomatis disetujui, langkah berikutnya tetap berjalan. |
| 1.6.1 | 16 Desember 2026 | Label akun tambahan menjadi Usulan (audit 16 Des 2026). |
| 1.6.2 | 17 Desember 2026 | §4: diagram ERD usulan lama diganti rujukan ke DOC-06 §5.10–§5.11 (audit arsitektur; atributnya bertentangan dengan DOC-06). |
| 1.6.3 | 17 Desember 2026 | §3.11 grain ACCOUNT_BALANCE sesuai DOC-06 D-03 (DOC-14 §3.68). |
| 1.7 | 18 Desember 2026 | §3.6 dan §3.13: Treasury Grup dipegang Finance HO (DOC-25 K25); CFG-P08 pembatasan transaksi per project (DOC-25 K26) (DOC-14 §3.76). |
| 1.7.1 | 18 Desember 2026 | A-ORG-04: sub-project dapat dipakai sebagai cabang (DOC-25 K27; DOC-14 §3.77). |
| 1.7.2 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). |
| 1.7.3 | 26 Desember 2026 | D-ORG-19: tiga tingkat di unit bisnis dan DBO Muda (DOC-25 K32; DOC-14 §3.84). |
| 1.7.4 | 30 Desember 2026 | D-ORG-19: DBO memakai satu role sendiri, `BU_APPROVER`; BR-019 (DOC-25 K77; DOC-14 §3.133). |
| 1.7.5 | 31 Desember 2026 | §3.13: perubahan CFG-P yang melonggarkan pemeriksaan disetujui orang kedua (DOC-25 K93; DOC-14 §3.150). |
| 1.7.6 | 31 Desember 2026 | D-ORG-19: wewenang DBO Muda (K98) (DOC-14 §3.157). |
