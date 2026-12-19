# Rancangan Modul Workflow

## ERP ISYKARIMAN GROUP — lintas modul Akuntansi dan Operasional

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Finance dan Engineering. **Modul ini dipilih untuk go-live pada 17 Des 2026** (OQ-WF-01 ditutup, DOC-25 K5; keputusan System Analyst, dapat dikoreksi Product Owner). Butir bertanda **Usulan** atau **Perlu konfirmasi** belum boleh dibangun sebagai aturan final |
| Versi | 0.7.1 |
| Tanggal | 19 Desember 2026 |
| Penyusun | Business Analyst / Functional Consultant |
| Sumber | [DOC-09 FSD](../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) (FD-09, §3.1–§3.4, §6–§8); [DOC-18](../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) (§7, §10); [DOC-06 ERD](../acuan/erd/Model-Data-Accounting_DOC-06.md) (SA-4, §7.1); [DOC-20](../acuan/erd/Model-Data-Operasional_DOC-20.md) (DOCUMENT_APPROVAL, DR-OPS-006); [DOC-10 Workbook](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) (CFG-H, CFG-PU, CFG-SL); [DOC-22](../acuan/spesifikasi/Peta-Menu-dan-Hak-Akses_DOC-22.md) (F-05); [DOC-23](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Review-Proses-Finance_DOC-23.md); [DOC-17](Blueprint-dan-Tech-Stack_DOC-17.md) (K8, T5); [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) (§5.1 A10, B6, K1–K9); [DOC-26](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) (§6) |
| Referensi pola | Frappe/ERPNext Workflow: [docs.frappe.io/erpnext/workflows](https://docs.frappe.io/erpnext/workflows) dan [docs.frappe.io/erpnext/workflow-actions](https://docs.frappe.io/erpnext/workflow-actions), dibaca 10 Des 2026 |
| Dokumen turunan | Setelah disetujui: FSD, ERD SA-4, DOC-20, Workbook, DOC-22, SOP, Handover, User Stories, RTM (§17) |

> Dokumen ini merancang **satu modul workflow yang dapat dikonfigurasi** untuk semua proses persetujuan dokumen, dengan Workflow Frappe/ERPNext sebagai acuan. Aplikasi ini **tidak** memakai framework Frappe (DOC-17 K8). Frappe dipakai sebagai acuan perilaku, sama seperti ERPNext dipakai sebagai acuan perilaku akuntansi.

> **Catatan untuk Engineering (17 Des 2026, diperbarui).** Go-live memakai modul ini (`WORKFLOW_*`) untuk voucher dan dokumen operasional. `APPROVAL_RULE`/`REQUEST`/`ACTION` (DOC-06) dan `DOCUMENT_APPROVAL` (DOC-20) digantikan dan tidak dibangun. Sebelum dibangun, `WORKFLOW_*` (§11) perlu masuk ke ERD DOC-06 dan FSD (§17). Dokumen berikut hanya dapat ditampung modul ini (WF-GAP-11):
>
> - Voucher Pengeluaran (WFT-08): diketahui, verifikasi, otorisasi.
> - SPK (WFT-SPK belum dirancang): Kepala Procurement, SPK_APPROVER, dan GROUP_DIRECTOR bila ≥ CFG-PU07.
> - Stock Reconciliation (WFT-07): verifikasi kepala gudang dan persetujuan berjenjang.
> - Pengeluaran non-PO jenis biaya (WFT-05) dan Purchase Request HO (WFT-02): SPV → DBO, atau SPV → Manager departemen untuk HO.
>
> Status butir yang memblokir build ada di DOC-12 §11.

---

## 1. Ringkasan

- **Masalah.** Persetujuan dokumen saat ini dirancang dengan dua mekanisme terpisah. Voucher memakai aturan approval FD-09 (APPROVAL_RULE, APPROVAL_REQUEST, APPROVAL_ACTION). Dokumen operasional memakai DOCUMENT_APPROVAL, sedangkan aturannya tersebar di parameter CFG dan kode program. Kebutuhan baru dari Finance juga akan menambah alur: Payment Request per kategori, DBO sebagai pengaju sekaligus penyetuju, dan siklus bayar harian.
- **Usulan.** Satu modul workflow berpola Frappe. Setiap jenis dokumen punya satu definisi workflow aktif yang berisi **state**, **transisi** (aksi, role, syarat), dan **pemetaan ke status inti dokumen**. Approval Inbox (SCR-13) membaca tugas dari modul ini.
- **Penyesuaian terhadap Frappe**, karena sistem ini multi-PT dan menyangkut akuntansi:
  - Syarat transisi berbentuk aturan terstruktur, bukan kode Python.
  - Hak bertindak ditentukan oleh role **dan** scope (PT, Project, BU, atau Grup).
  - SoD ditegakkan sistem dan tidak dapat dimatikan dari konfigurasi.
  - Efek akuntansi (nomor, stok, GL) tetap dijalankan layanan domain.
  - Definisi workflow diberi versi agar dokumen yang sedang berjalan tidak terganggu.
- **Keputusan yang diperlukan** sebelum isi dokumen ini masuk ke FSD:
  - OQ-WF-01: **ditutup 17 Des 2026**: ya, voucher dan dokumen operasional memakai modul ini (DOC-25 K5).
  - OQ-WF-02: baseline = §10.1; sisa: Stock Entry dan impor saldo awal GL.
  - OQ-WF-03: **diubah 15 Des 2026 (DOC-26):** PO dua tingkat (SPV, Kepala Procurement ≥ `CFG-PU10`); `CFG-PU07` = Rp 50.000.000 kini ambang SPK (Pak Gun sebagai penyetuju tambahan).
  - OQ-WF-05: apakah persetujuan dari email diizinkan.

  Daftar lengkap di §18.

## 2. Tujuan dan ruang lingkup

### 2.1 Tujuan

| ID | Tujuan | Ukuran keberhasilan |
|---|---|---|
| TB-WF-01 | Satu cara kerja persetujuan untuk semua dokumen | Semua jenis item di Approval Inbox berasal dari modul workflow; tidak ada tabel persetujuan per modul |
| TB-WF-02 | Alur persetujuan dapat diubah tanpa deploy | Ambang, jumlah tingkat, dan role penyetuju dapat diubah Finance Administrator dan berlaku untuk dokumen baru tanpa rilis aplikasi |
| TB-WF-03 | Kontrol dan jejak audit lengkap | 100% keputusan tercatat dengan pelaku, role, alasan, dan nilai syarat saat keputusan; 0 pelanggaran SoD lolos pada uji |
| TB-WF-04 | Tidak menambah tahap yang tidak perlu (FIN-AS-23) | Dokumen di bawah ambang langsung lolos tanpa antrean; penyetuju memutuskan dari satu layar |

### 2.2 Dalam ruang lingkup

- Mesin workflow: definisi, versi, eksekusi aksi, tugas tertunda, dan log keputusan.
- Layar konfigurasi workflow dan master state/aksi.
- Integrasi ke Approval Inbox (SCR-13), layar dokumen (tombol aksi, riwayat), dan notifikasi.
- Template workflow default untuk dokumen yang sudah punya persetujuan di baseline (§10).
- Delegasi, pengingat SLA, aksi massal, dan simulasi (P1).

### 2.3 Di luar ruang lingkup (tetap di modul masing-masing)

| Proses | Alasan | Rujukan |
|---|---|---|
| Posting voucher dan reversal | Efek GL atomik. Workflow hanya memicu aksi Post; layanan posting yang memvalidasi dan membukukan | FD-10, FD-11 |
| Tutup/buka periode, tanda tangan rekonsiliasi bank | Bukan persetujuan dokumen; punya kontrol sendiri (SOD-09) | FD-14, FD-27 |
| Voucher pasangan antar-PT, transfer barang antar-PT | Otomatis tanpa persetujuan PT lawan | D-ORG-18, D-OPS-09 |
| Jurnal otomatis dari dokumen operasional dan integrasi | Diposting otomatis tanpa approval voucher | D-OPS-05, FDD-02 |
| Penugasan tugas non-persetujuan (assignment rule, to-do) | Di Frappe dipisahkan ke Assignment Rule; tidak diminta | — |

## 3. Kondisi rancangan saat ini dan celah

| ID | Temuan | Dampak | Usulan |
|---|---|---|---|
| WF-GAP-01 | Ada dua mekanisme. Voucher memakai APPROVAL_RULE/REQUEST/ACTION (DOC-06 SA-4); dokumen operasional memakai DOCUMENT_APPROVAL (DOC-20) | Dua logika, dua cara audit, dua sumber data untuk Approval Inbox | Satu modul (D-WF-01) |
| WF-GAP-02 | DOCUMENT_APPROVAL punya kolom `rule_code`, tetapi tabel aturannya tidak ada. Ambang tersebar di CFG-PU10 (PO), CFG-PU07 (SPK), CFG-ST08 (opname), CFG-SL03, CFG-SL04 dan di logika kode | Aturan tidak terlihat di satu tempat; mengubah alur perlu deploy | Definisi workflow dengan syarat yang merujuk parameter CFG (D-WF-07) |
| WF-GAP-03 | Daftar dokumen berpersetujuan tidak konsisten. `document_type` DOCUMENT_APPROVAL hanya MR, PO, SO, PI, PE. Approval Inbox juga memuat Belanja Langsung dan Stock Reconciliation. BR-OPS-026 memuat status "Menunggu Persetujuan" untuk Stock Entry | Dokumen bisa terlewat saat build | Inventaris di §10.1 (OQ-WF-02) |
| WF-GAP-04 | Payment Entry tercantum di DOCUMENT_APPROVAL, tetapi FSD §3.2 dan FD-09 menyatakan approval Payment Entry mengikuti FD-09 (voucher) | Tidak jelas tabel mana yang mencatat keputusan | Ikuti FSD: Payment Entry memakai workflow voucher (WFT-01) |
| WF-GAP-05 | Persetujuan bertingkat dokumen operasional: PO (SPV, lalu Kepala Procurement ≥ `CFG-PU10`), SPK (Kepala Procurement + Bu Meta, + Pak Gun ≥ `CFG-PU07`), Voucher Pengeluaran (diketahui, verifikasi, otorisasi) (15 Des 2026) | Tidak ada pola umum multi-tingkat | Tingkat = state; ambang = syarat pada transisi (pola Frappe) |
| WF-GAP-06 | FR-PU-002 menyebut "atau semua MR bila parameter mengatur", tetapi parameternya tidak ada di Workbook | Perilaku MR di bawah CFG-PU02 tidak pasti | Cukup diatur lewat syarat transisi WFT-02; **Perlu konfirmasi** apakah opsi ini dibutuhkan. Sejak 15 Des 2026 semua MR disetujui PM tanpa ambang (§10.3), sehingga celah ini tidak lagi relevan untuk procurement |
| WF-GAP-07 | Delegasi (CFG-H06, P1), recall (FDD-04, P1), serta SLA dan pengingat belum dirancang | Antrean macet bila penyetuju cuti; siklus bayar harian berisiko terlambat | P1 di modul ini (FR-WF-020–FR-WF-023) |
| WF-GAP-08 | Kebutuhan baru: Payment Request per kategori (BREQ-027), approval perubahan lahan/unit (BREQ-030), draft pelanggan/pemasok baru (FR-MD-009) | Tiap kebutuhan akan menambah alur di kode | Cukup tambah definisi workflow |
| WF-GAP-09 | DBO mengajukan dan menyetujui untuk BU/project yang dipegangnya (D-ORG-19), sedangkan FD-09 hanya mengenal scope Company | Penyetuju tidak dapat dibatasi per project | Scope penyetuju per transisi (D-WF-04) |
| WF-GAP-10 | Penyetuju departemen. Diputuskan 17 Des 2026 (DOC-25 K7): HO = staf → SPV → Manager departemen; BU = staf → SPV/PM → DBO. Role `DEPT_SUPERVISOR` dan `DEPT_MANAGER` (nama **Usulan**, dapat diubah) | `scope_basis` belum mengenal departemen | Tambahkan `scope_basis` COST_CENTER (§11.1, **Usulan**): penyetuju hanya melihat pengajuan Cost Center departemennya |
| WF-GAP-11 | Dokumen yang belum punya wadah penyimpanan persetujuan di kedua model (17 Des 2026). APPROVAL_RULE/REQUEST/ACTION hanya untuk voucher (`voucher_id`). `document_type` DOCUMENT_APPROVAL hanya MR, PO, SO, PI, PE, tanpa scope BU/project/Grup dan tanpa langkah verifikasi. Akibatnya Voucher Pengeluaran, SPK, Stock Reconciliation (verifikasi dan persetujuan), dan persetujuan dua tingkat non-PO jenis biaya (SPV → DBO) belum tertampung | Persetujuan dokumen tersebut belum dapat dibangun dengan model mana pun; DOC-12 §11 | Selesai dengan dipilihnya modul workflow (17 Des 2026); sisanya template WFT-SPK yang belum dirancang |

## 4. Acuan Frappe dan penyesuaiannya

### 4.1 Ringkasan konsep Frappe

Dari dua halaman dokumentasi yang dibaca:

- Workflow dibuat per DocType dan berisi tabel **States** dan **Transition Rules**. Mencentang **Is Active** menonaktifkan workflow lain untuk DocType yang sama.
- Setiap state punya **Doc Status** (0 = Saved/Draft, 1 = Submitted, 2 = Cancelled), **Update Field** dan **Update Value**, warna, dan tanda **Optional State**.
- Setiap transisi punya state asal, aksi, state tujuan, role yang boleh, dan **Condition** opsional berupa ekspresi Python pada `doc`, misalnya `doc.grand_total <= 100000`.
- Workflow menggantikan tombol Save/Submit standar; dokumen hanya bergerak lewat tombol aksi. Dokumen hanya dapat dibatalkan bila ada transisi pembatalan dari state Submitted.
- **Workflow Action** adalah daftar tindakan tertunda per pengguna. Email opsional (**Send Email Alerts**) dapat memuat tombol Approve/Reject. Workflow Action tidak dibuat untuk state opsional.
- Persetujuan bertingkat dibentuk dari beberapa state "Approval Pending By …" yang disambung dengan syarat pada transisi. Contoh di dokumentasi: Quotation dengan Sales User, Sales Manager, dan Regional Manager.

### 4.2 Pemetaan ke sistem ini

| Konsep Frappe | Di sistem ini | Keputusan | Alasan |
|---|---|---|---|
| Workflow per DocType, satu aktif | WORKFLOW per `document_type`; satu aktif per jenis dokumen per scope: default grup, dapat di-override per PT | **Diadaptasi** | Multi-PT: PT tertentu (mis. PT Gym) dapat butuh alur berbeda |
| Workflow State (master, warna) | WORKFLOW_STATE_MASTER: kode, nama resmi bahasa Inggris, label Indonesia, gaya | **Diadopsi** | FD-42: nama resmi bahasa Inggris, label terjemahan |
| Doc Status 0/1/2 | `core_status`: docstatus untuk dokumen operasional, atau status voucher | **Diadaptasi** | Voucher punya status inti sendiri (DRAFT…POSTED, DOC-06 §7.1) |
| Update Field / Update Value | Hanya untuk kolom daftar putih per jenis dokumen | **Diadaptasi** | Konfigurasi tidak boleh mengubah kolom keuangan |
| Optional State | `is_optional` (mis. Rejected, Cancelled): tidak membuat tugas | **Diadopsi** | Sama dengan Frappe |
| Role yang boleh edit per state † | `edit_permission` per state; default hanya pembuat di state awal | **Diadopsi** | — |
| Transisi: aksi, state tujuan, role | Aksi, state tujuan, aktor (role, pembuat, permission, atau pemegang aksi state; §11.1) **dan** scope (PT, Project, BU, Grup) | **Diadaptasi** | DBO dan penyetuju per project (D-ORG-19); penyetuju SPK scope Grup (DOC-09 §3.1) |
| Condition (ekspresi Python) | Syarat terstruktur: field, operator, nilai konstanta atau parameter CFG | **Diadaptasi** | Tidak ada eksekusi kode dari konfigurasi tenant; dapat diuji dan diaudit; dikelola Finance tanpa kode |
| Izinkan menyetujui sendiri per transisi † | Ditentukan aturan SoD sistem, bukan oleh definisi workflow | **Tidak diadopsi** | SOD-01 dan OPS-SOD-01–07 bersifat blokir (FSD §3.4), kecuali pengecualian DBO yang ditetapkan aturan SoD sistem (OQ-FIN-34 ditutup 11 Des 2026) |
| Workflow Action (tindakan tertunda) | WORKFLOW_TASK, ditampilkan di Approval Inbox | **Diadopsi** | Approval Inbox terpadu sudah ditetapkan (DOC-22 F-05) |
| Send Email Alerts, template per state | Notifikasi in-app (baseline), email opsional per workflow | **Diadopsi** | FDD-06 |
| Approve/Reject langsung dari email | Email hanya berisi tautan; keputusan diambil setelah login | **Tidak diadopsi (usulan)** | Keamanan dan audit (OQ-WF-05) |
| Don't Override Status | State workflow dan status turunan tampil berdampingan | **Diadaptasi** | Status turunan BR-OPS-026 (To Bill, Paid, dll.) tetap dibutuhkan |
| Perubahan workflow langsung berlaku | Definisi berversi; dokumen yang sedang berjalan tetap di versinya | **Ditambah** | Dokumen tidak tersangkut di state yang dihapus |
| Workflow Builder (editor visual) | Editor tabel dan pratinjau diagram (P0); editor seret-lepas (P2) | **Ditunda sebagian** | Nilai bisnis utama ada di aturan, bukan di editor visual |
| — | Delegasi, SLA dan pengingat, simulasi | **Ditambah** | CFG-H06, FIN-AS-23 |

† Fitur ini dikenal di Frappe Framework, tetapi tidak dirinci di dua halaman dokumentasi yang dibaca. Dipakai sebagai pembanding saja, bukan acuan uji.

## 5. Keputusan desain (usulan)

| ID | Usulan | Alternatif | Alasan | Status |
|---|---|---|---|---|
| D-WF-01 | Satu modul workflow untuk voucher dan dokumen operasional; APPROVAL_RULE/REQUEST/ACTION dan DOCUMENT_APPROVAL digantikan | Pertahankan FD-09 untuk voucher; modul baru hanya untuk dokumen operasional | Satu logika SoD, satu Inbox, satu audit. Payment Request nanti melintasi dokumen dan voucher | **Diputuskan 17 Des 2026** (OQ-WF-01 ditutup, DOC-25 K5) |
| D-WF-02 | Workflow mengatur **siapa dan kapan**; layanan domain mengatur **apa yang terjadi** (validasi, nomor, stok, GL). Transisi yang mengubah status inti memanggil layanan domain dalam satu transaksi database | Workflow menjalankan semua efek | Integritas akuntansi tidak bergantung pada konfigurasi (FD-10 R-10.1) | Usulan |
| D-WF-03 | Syarat transisi terstruktur: `field operator nilai`, digabung dengan SEMUA atau SALAH SATU. Field hanya dari daftar per jenis dokumen yang ditetapkan engineering | Ekspresi kode seperti Frappe | Tidak ada eksekusi kode dari konfigurasi; mudah diuji | Usulan |
| D-WF-04 | Hak bertindak = aktor pada transisi (§11.1) **dan** scope: PT dokumen (default), Project dokumen, BU induk project, atau Grup (tenant) untuk role scope Grup seperti SPK_APPROVER dan GROUP_DIRECTOR. Role pada node induk berlaku untuk turunannya | Role per PT saja (FD-09) | DBO menyetujui untuk BU/project yang dipegangnya (D-ORG-19) | Usulan |
| D-WF-05 | SoD ditegakkan mesin pada setiap keputusan persetujuan dan tidak dapat dimatikan dari definisi workflow. Yang berlaku hanya parameter SoD yang sudah ada (`self_approval_allowed`, CFG-P02, CFG-P03, CFG-PU09) | Centang "izinkan menyetujui sendiri" per transisi | FSD §3.4; OQ-FIN-34 ditutup 11 Des 2026 (pengecualian DBO ada di aturan SoD, bukan di definisi workflow) | Usulan |
| D-WF-06 | Definisi workflow berversi. Dokumen yang sudah mulai tetap memakai versi awalnya sampai selesai | Perubahan langsung berlaku | Tidak ada dokumen tersangkut | Usulan |
| D-WF-07 | Ambang nilai pada syarat merujuk parameter CFG per PT (mis. CFG-PU10, CFG-PU07, CFG-ST08, CFG-H01), bukan angka yang ditulis di workflow | Angka di syarat | Ambang diubah di satu tempat; konsisten dengan Workbook | Usulan |
| D-WF-08 | State yang menunggu keputusan mengunci isi dokumen. Mengubah isi = dikembalikan ke Draft lalu diajukan ulang | Penyetuju boleh mengedit | Nilai yang disetujui sama dengan nilai yang diajukan; syarat tidak berubah di tengah jalan | Usulan |
| D-WF-09 | Dokumen operasional yang belum disetujui tetap docstatus Draft (0). Docstatus menjadi Submitted (1) setelah persetujuan terakhir, saat stok dan GL dibuat. Nomor mengikuti serinya: saat disimpan untuk Quotation/SO/PO/MR, saat docstatus 1 untuk dokumen GL | Submitted dulu, lalu approval | Pola ERPNext; sejalan dengan BR-OPS-027, DR-OPS-006, dan AC FR-SL-004 | Usulan |

## 6. Aktor dan hak akses

| Aktor | Peran di modul workflow | Permission (baru ditandai *) |
|---|---|---|
| Finance Administrator (`FIN_ADMIN`) | Menyusun, menguji, dan menerbitkan workflow untuk PT; mengelola master state dan aksi | `workflow.manage`*; menggantikan `approval_rule.manage` |
| Tenant Administrator (`TENANT_ADMIN`) | Menerbitkan workflow default grup. Tidak otomatis memegang permission keuangan (SOD-04) | `workflow.manage`* (scope grup) |
| Pengaju (ACCOUNTANT; FINANCE_OFFICER untuk Payment Entry dan Voucher Pengeluaran non-PO; PURCHASE_USER; PURCHASE_SUPERVISOR; SALES_USER; STOCK_USER; pemegang `direct_purchase.create` (DOC-18 §3.3); DBO sebagai staf) | Membuat dokumen dan menjalankan aksi Submit, Revise, Cancel | `*.create` dan `*.submit` modul terkait |
| Penyetuju dan pemeriksa: APPROVER (termasuk DBO, yaitu APPROVER dengan scope BU/project, D-ORG-19); ACCOUNTING_MANAGER (opname); PURCHASE_SUPERVISOR (PO tingkat 1); PURCHASE_MANAGER (PO tingkat 2, SPK, mengetahui belanja langsung dan Voucher Pengeluaran); SPK_APPROVER dan GROUP_DIRECTOR (SPK, scope Grup); PROJECT_MANAGER (MR project); DEPT_SUPERVISOR dan DEPT_MANAGER (MR HO dan non-PO jenis biaya, nama role usulan, DOC-25 K7); SALES_MANAGER (harga dan batas kredit SO); STOCK_MANAGER (verifikasi opname); ACCOUNTANT (verifikasi PI, Payment Entry, Voucher Pengeluaran) | Menjalankan aksi persetujuan, verifikasi, mengetahui, dan otorisasi dari Approval Inbox atau layar dokumen | `*.approve`, `*.verify`, `*.acknowledge`, `*.authorize`, `*.override` modul terkait |
| Penerima delegasi (P1) | Bertindak atas nama penyetuju selama periode delegasi | `workflow.delegate`* untuk pemberi delegasi |
| Auditor (`AUDITOR`) | Membaca definisi, versi, dan log keputusan | `workflow.view`* |
| Sistem | Menjalankan transisi otomatis (mis. persetujuan otomatis langkah DBO, Post otomatis voucher; dicatat `actor_type = AUTO`, §11.1), pengingat SLA, dan notifikasi | — |

`BU_HEAD` dan `PROJECT_FINANCE` hanya membaca laporan (DOC-09 §3.1) dan bukan penyetuju. DBO menyetujui lewat role `APPROVER` pada BU/project yang dipegangnya.

Role pada transisi persetujuan wajib memegang permission persetujuan modul terkait. Contoh: transisi Approve pada PO hanya boleh memakai role yang memiliki `purchase_order.approve`. Hal ini divalidasi saat workflow diterbitkan (WF-VAL-006), sehingga konfigurasi tidak dapat memberi hak persetujuan kepada role yang tidak berhak.

## 7. Alur proses

### 7.1 Siklus generik dokumen ber-workflow

```mermaid
stateDiagram-v2
    state "Draft (0)" as DR
    state "Pending Approval (0)" as P1
    state "Pending Level 2 Approval (0)" as P2
    state "Approved (1)" as AP
    state "Rejected (0, opsional)" as RJ
    state "Cancelled (2, opsional)" as CN
    state "Pending Cancellation (1)" as PC
    [*] --> DR
    DR --> AP: Submit, di bawah ambang
    DR --> P1: Submit, perlu persetujuan
    P1 --> AP: Approve, nilai sampai batas tingkat 1
    P1 --> P2: Approve, nilai melebihi batas tingkat 1
    P2 --> AP: Approve
    P1 --> RJ: Reject (alasan wajib)
    P2 --> RJ: Reject (alasan wajib)
    RJ --> DR: Revise
    DR --> CN: Cancel
    RJ --> CN: Cancel
    AP --> PC: Request Cancel (pembuat, alasan wajib)
    PC --> CN: Approve Cancel (penyetuju terakhir, lewat layanan domain)
    PC --> AP: Reject Cancel
    AP --> [*]
    CN --> [*]
```

Angka dalam kurung adalah status inti (docstatus). Nama state ber-docstatus 1 (Approved, Verified, atau Submitted) mengikuti aturan penamaan di §10.0. Untuk voucher, state menunggu keputusan dipetakan ke SUBMITTED dan state akhir ke APPROVED lalu POSTED (WFT-01).

**Tolak dan batal berbeda (17 Des 2026, OQ-WF-07 ditutup, DOC-25 K9).** Tolak terjadi sebelum dokumen disetujui dan mengembalikannya ke pembuat. Batal terjadi setelah dokumen disetujui: pembuat mengajukan dengan alasan, lalu penyetuju terakhir dokumen itu menyetujui atau menolak pembatalannya. Bila sudah ada dokumen turunan aktif, pembatalan ditolak; sisa dokumen ditutup (Close) atau barangnya diretur. Dokumen tidak dihapus, dan jurnalnya dibalik (BR-OPS-013). Voucher POSTED tetap dikoreksi lewat reversal (BR-WF-09).

### 7.2 Urutan proses saat pengguna menekan tombol aksi

```mermaid
sequenceDiagram
    actor U as Pengguna
    participant UI as Layar dokumen / Approval Inbox
    participant WF as Modul workflow
    participant DS as Layanan domain
    participant DB as Database
    participant NQ as Antrean notifikasi (T5)
    U->>UI: Klik aksi (mis. Approve)
    UI->>WF: aksi + idempotency key
    WF->>DB: Kunci instance (row_version)
    WF->>WF: Cari transisi, cek role + scope, SoD, syarat
    alt status inti berubah
        WF->>DS: Jalankan efek (validasi ulang, nomor, stok, GL)
        DS-->>WF: OK atau kode error
    end
    WF->>DB: Simpan state, log, riwayat, audit, tugas baru (satu transaksi)
    WF->>NQ: Notifikasi lewat outbox setelah commit
    WF-->>UI: State baru dan tombol aksi berikutnya
```

Langkah rinci:

1. Kunci instance workflow dokumen. Bila dua aksi datang bersamaan, satu berhasil dan yang lain menerima state terbaru (WF-VAL-008).
2. Ambil transisi dari state saat ini dengan aksi yang dipilih, urut prioritas.
3. Periksa hak pengguna: aktor dan scope transisi (§11.1), termasuk delegasi (P1). Hanya transisi yang aktornya dipenuhi pengguna yang dievaluasi pada langkah 5. Bila tidak ada, tolak dengan WF-VAL-002.
4. Periksa SoD: SOD-01, SOD-02, SOD-05, SOD-06, dan OPS-SOD-01–07. Bila melanggar, tolak dengan ACC-VAL-013.
5. Evaluasi syarat. Transisi pertama yang syaratnya terpenuhi dipakai. Bila tidak ada, tolak dengan WF-VAL-003 (setara ACC-VAL-030).
6. Untuk aksi bertipe negatif (Reject, Return), alasan wajib diisi (ACC-VAL-022).
7. Bila status inti berubah, panggil layanan domain. Bila gagal, seluruh langkah dibatalkan dan pengguna melihat kode error domain (mis. OPS-VAL-020, ACC-VAL-003).
8. Simpan dalam satu transaksi: state dokumen, Update Field, log keputusan beserta nilai syarat, riwayat status, audit; tutup tugas lama dan buat tugas baru.
9. Setelah commit, kirim notifikasi lewat outbox dan job queue (DOC-17 T5).

### 7.3 Siklus konfigurasi workflow

| Langkah | Pelaku | Hasil |
|---|---|---|
| 1. Salin dari template (§10) atau buat baru | FIN_ADMIN / TENANT_ADMIN | Definisi berstatus DRAFT |
| 2. Isi state, transisi, syarat, notifikasi | FIN_ADMIN | Pratinjau diagram diperbarui otomatis |
| 3. Validasi | Sistem | Daftar error WF-VAL-005–011; tidak dapat terbit bila ada error |
| 4. Simulasi (P1) | FIN_ADMIN | Jalur state dan penyetuju untuk contoh nilai |
| 5. Terbitkan | FIN_ADMIN / TENANT_ADMIN | Versi baru ACTIVE; versi lama menjadi SUPERSEDED dan tetap melayani dokumen yang sudah berjalan; tercatat di audit |
| 6. Nonaktifkan | FIN_ADMIN / TENANT_ADMIN | Tidak dipakai untuk dokumen baru; jenis dokumen wajib workflow tidak dapat diajukan (WF-VAL-001) |

## 8. Kebutuhan fungsional dan kriteria penerimaan

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-WF-001 | P0 | Definisi workflow per jenis dokumen: nama, jenis dokumen, scope (grup atau PT), state, transisi, notifikasi. Satu versi aktif per jenis dokumen per scope; urutan pencarian: override PT, lalu default grup. | Given workflow default grup untuk PO dan override untuk PT GYM, when PO PT GYM diajukan, then override yang dipakai; PO PT lain memakai default. |
| FR-WF-002 | P0 | Master state dan aksi: kode, nama resmi bahasa Inggris, label Indonesia, gaya warna; jenis aksi positif/negatif/netral; tanda alasan wajib. | Given state `PENDING_APPROVAL` berlabel "Menunggu Persetujuan", when bahasa antarmuka ID, then label ID tampil; log menyimpan kode state. |
| FR-WF-003 | P0 | Setiap state dipetakan ke status inti. Tepat satu state awal. State opsional tidak membuat tugas. | Given state Rejected opsional, when dokumen ditolak, then tidak ada tugas baru di Inbox dan pengaju dinotifikasi. |
| FR-WF-004 | P0 | Transisi: state asal, aksi, state tujuan, aktor (`actor_kind`: role, pembuat, permission, atau pemegang aksi state; §11.1), scope, syarat, prioritas, alasan wajib. | Given dua transisi Approve dari Pending Approval dengan syarat `grand_total < CFG-PU10` dan `grand_total ≥ CFG-PU10`, when PO Rp 8.000.000 disetujui SPV dan CFG-PU10 = Rp 5.000.000, then state menjadi Pending Level 2 Approval (sejalan AC FR-PU-006). |
| FR-WF-005 | P0 | Syarat terstruktur. Field diambil dari daftar per jenis dokumen; nilai berupa konstanta atau parameter CFG per PT. Operator: =, ≠, <, ≤, >, ≥, dalam daftar, kosong, terisi, dan "ada baris yang …" untuk baris dokumen (akun, akun turunan, dimensi). | Given syarat voucher "ada baris dengan akun turunan 6100", when voucher berisi akun 6110, then syarat terpenuhi. |
| FR-WF-006 | P0 | Validasi sebelum terbit: semua state terjangkau dari state awal; setiap state yang menunggu keputusan punya transisi keluar; tidak ada syarat tumpang tindih pada prioritas yang sama; role transisi memegang permission modul; field dan parameter syarat dikenal; transisi sistem tidak diubah. | Given state Pending Level 2 Approval tanpa transisi keluar, when Terbitkan, then ditolak WF-VAL-007. |
| FR-WF-007 | P0 | Versi: penerbitan membuat versi baru; dokumen yang sedang berjalan tetap di versi lama; versi yang sudah terbit tidak dapat diedit. | Given 5 PO di Pending Level 2 Approval pada v1, when v2 terbit tanpa state tersebut, then 5 PO tetap dapat diselesaikan dengan v1; PO baru memakai v2. |
| FR-WF-008 | P0 | Tombol aksi di layar dokumen adalah transisi yang tersedia bagi pengguna pada state saat ini (setelah cek role, scope, SoD). Tombol Save/Submit standar digantikan pada dokumen ber-workflow. | Given pembuat PO di Pending Approval yang juga memegang `purchase_order.approve`, when membuka PO, then tombol Approve tidak tampil (FD-09). |
| FR-WF-009 | P0 | Eksekusi aksi atomik bersama layanan domain (§7.2), dengan idempotency key per permintaan dan penguncian versi baris. | Given dua penyetuju menekan Approve bersamaan, then satu berhasil dan yang lain menerima WF-VAL-008 dengan state terbaru. |
| FR-WF-010 | P0 | SoD ditegakkan mesin (D-WF-05). Pengaju = pembuat instance workflow. | Given DBO (role staf dan APPROVER pada Project C1) mengajukan Belanja Langsung jenis biaya pada Project C1, when SPV menyetujui tingkat 1, then langkah DBO (Pending Level 2 Approval, WFT-05) disetujui otomatis atas nama DBO pengaju dengan `actor_type = AUTO`, dan pembayarannya tetap melewati verifikasi dan otorisasi Voucher Pengeluaran (WFT-08) (OQ-FIN-34 ditutup 11 Des 2026); Given PM X membuat MR dan memegang `material_request.approve`, when X menyetujui, then ditolak ACC-VAL-013 (OPS-SOD-01). |
| FR-WF-011 | P0 | Satu pengguna hanya satu keputusan persetujuan per dokumen (SOD-02, OPS-SOD-02). Yang dihitung hanya aksi positif yang ditandai keputusan persetujuan (Approve, Verify, Acknowledge, Authorize; §10.0); Reject dan Return tidak dihitung (**Usulan**). | Given user X menyetujui PO tingkat 1, when X membuka PO di tingkat 2, then tombol Approve tidak tampil. |
| FR-WF-012 | P0 | Scope penyetuju: PT dokumen, Project dokumen, BU induk project, atau Grup (role scope Grup seperti SPK_APPROVER dan GROUP_DIRECTOR). Pengguna memenuhi bila memegang role pada node tersebut atau node induknya. | Given DBO memegang APPROVER dengan scope Project C1, when Belanja Langsung jenis biaya Project C2 menunggu langkah DBO (WFT-05), then dokumen itu tidak tampil di Inbox DBO tersebut, sedangkan dokumen yang sama dari Project C1 tampil. |
| FR-WF-013 | P0 | Tugas dibuat saat dokumen masuk state yang menunggu keputusan dan ditutup saat state berganti. Tugas dibuat untuk aktor transisi keluar yang syaratnya terpenuhi saat state dimasuki (mis. WFT-05 Pending Approval: PURCHASE_MANAGER untuk barang, SPV untuk jenis biaya). Approval Inbox (SCR-13) hanya membaca tugas terbuka. | Given MR, PO, dan voucher menunggu user Y, when Y membuka Approval Inbox, then ketiganya tampil dengan kolom FD-09 dan umur antrean. |
| FR-WF-014 | P0 | Log keputusan tidak dapat diubah: pelaku, role yang dipakai, atas nama (delegasi), aksi, state asal/tujuan, alasan, nilai field syarat saat keputusan, waktu, correlation ID. Riwayat menampilkan label role, mis. "Pengaju (Staf)" dan "Penyetuju (DBO)" (D-ORG-19). | Given PO Rp 8.000.000 disetujui SPV lalu Manager, when auditor membuka riwayat, then tampil dua baris keputusan, masing-masing dengan nilai `grand_total` dan CFG-PU10 saat keputusan. |
| FR-WF-015 | P0 | Transisi otomatis: aksi Submit dengan syarat "tidak perlu persetujuan" langsung ke state akhir ber-docstatus 1 atau APPROVED untuk voucher (FD-09 langkah 1, FIN-AS-23). | Given SO tanpa pengecualian harga dan `credit_check_result = OK`, when diajukan, then langsung Submitted (1) tanpa tugas di Inbox (WFT-06); Given tipe voucher dengan `requires_approval = Tidak`, when voucher diajukan, then langsung Approved tanpa tugas di Inbox (WFT-01). |
| FR-WF-016 | P1 | Update Field: state dapat mengisi kolom daftar putih (mis. `approved_by`, `approved_at`, `approval_level`) saat dimasuki. | Given state Approved mengisi `approved_by`, when disetujui, then kolom berisi penyetuju terakhir. |
| FR-WF-017 | P0 | Notifikasi sesuai §14. Email opsional per workflow, berisi tautan ke dokumen tanpa tombol keputusan (OQ-WF-05). | Given email aktif pada workflow PO, when PO masuk Pending Approval, then penyetuju menerima in-app dan email bertautan; aksi hanya dapat dilakukan setelah login. |
| FR-WF-018 | P0 | Badge state workflow di layar dan daftar dokumen; status turunan (BR-OPS-026) tetap tampil; daftar dapat difilter per state. | Given PO Approved dengan status turunan To Receive and Bill, when daftar PO dibuka, then kedua nilai tampil. |
| FR-WF-019 | P0 | Template default (§10) tersedia dan dapat disalin serta disesuaikan per PT: WFT-02, WFT-03, WFT-04, WFT-06, WFT-07, dan WFT-01. Belum tersedia sampai syaratnya terpenuhi: WFT-05 (menunggu `DEPT_SUPERVISOR` dan `DEPT_MANAGER` ada di katalog role, WF-VAL-006), WFT-08 (masih **Usulan**), dan WFT-SPK (belum dirancang, OQ-WF-10). | Given PT baru diinisiasi dari template (FD-23), when setup selesai, then PT memakai workflow default grup tanpa konfigurasi tambahan. |
| FR-WF-020 | P1 | Delegasi: penyetuju menunjuk penerima delegasi untuk periode dan jenis dokumen tertentu. SoD berlaku pada penerima delegasi; log mencatat "atas nama". | Given A mendelegasikan PO ke B selama cuti, when B menyetujui PO buatan B sendiri, then ditolak ACC-VAL-013. |
| FR-WF-021 | P1 | SLA per state: pengingat ke pemegang tugas dan eskalasi notifikasi ke role yang ditentukan. Tidak ada persetujuan otomatis karena lewat waktu. | Given SLA 2 jam, when tugas belum diputuskan setelah 2 jam, then pengingat terkirim dan dokumen tetap menunggu keputusan. |
| FR-WF-022 | P1 | Aksi massal di Approval Inbox: pilih banyak item dengan aksi sama; setiap item diperiksa sendiri (hak, SoD, syarat, layanan domain) dan hasil ditampilkan per item. | Given 20 item dipilih dan 1 item milik penyetuju sendiri, when Approve massal, then 19 disetujui dan 1 ditolak ACC-VAL-013. |
| FR-WF-023 | P1 | Recall: pengaju menarik kembali dokumen ke Draft sebelum ada keputusan pertama (FDD-04 P1). | Given voucher Pending Approval belum diputuskan, when pengaju menekan Recall, then voucher kembali ke Draft dan tugas ditutup. |
| FR-WF-024 | P1 | Simulasi: isi nilai field atau pilih dokumen contoh; sistem menampilkan jalur state dan role penyetuju tanpa mengubah data. | Given simulasi PO Rp 8.000.000, then tampil jalur Pending Approval (SPV) → Pending Level 2 Approval (Manager) → Approved beserta role-nya. |
| FR-WF-025 | P1 | Laporan: dokumen per state, umur antrean, waktu persetujuan per jenis dokumen dan penyetuju, penolakan dan alasannya. | Given filter PT dan bulan, then laporan menampilkan rata-rata waktu persetujuan per jenis dokumen. |
| FR-WF-026 | P2 | Editor visual seret-lepas (setara Workflow Builder Frappe). | — |

## 9. Aturan bisnis

| ID | Aturan |
|---|---|
| BR-WF-01 | Satu jenis dokumen hanya punya satu workflow aktif per scope. Urutan pencarian: override PT, lalu default grup. Jenis dokumen bertanda wajib workflow tidak dapat diajukan bila tidak ada workflow aktif (WF-VAL-001). |
| BR-WF-02 | Workflow dipilih saat aksi pertama dan disimpan di instance; versinya tidak berubah sampai dokumen selesai (D-WF-06). |
| BR-WF-03 | State yang menunggu keputusan mengunci isi dokumen, kecuali komentar dan lampiran (D-WF-08). |
| BR-WF-04 | Aksi bertipe negatif (Reject, Return) wajib alasan (ACC-VAL-022). |
| BR-WF-05 | SoD (FSD §3.4) diperiksa pada setiap transisi yang ditandai sebagai keputusan persetujuan. Pengecualian DBO (OQ-FIN-34 ditutup 11 Des 2026): bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis saat dokumen masuk state langkah DBO, dicatat dengan `actor_type = AUTO` atas nama DBO pengaju (§11.1); selain itu mesin memblokir. |
| BR-WF-06 | Satu pengguna hanya satu keputusan persetujuan per dokumen (SOD-02, OPS-SOD-02). |
| BR-WF-07 | Transisi yang mengubah status inti selalu lewat layanan domain. Kegagalan domain membatalkan transisi (D-WF-02). |
| BR-WF-08 | Syarat dievaluasi saat aksi dijalankan, terhadap nilai dokumen dan parameter CFG saat itu. Nilai yang dipakai disimpan di log. |
| BR-WF-09 | Pembatalan dokumen Submitted hanya lewat Request Cancel oleh pembuat dengan alasan, lalu Approve Cancel oleh penyetuju terakhir dokumen itu (17 Des 2026, DOC-25 K9); pembalikan stok/GL dijalankan layanan domain. Dokumen CANCELLED tidak dapat kembali (DR-OPS-006). Voucher POSTED tidak dibatalkan; koreksinya lewat reversal (FD-11). |
| BR-WF-10 | Perubahan definisi, penerbitan, dan penonaktifan tercatat di audit trail beserta isi sebelum dan sesudah. |
| BR-WF-11 | Service account dan sesi dukungan tidak dapat menjalankan transisi persetujuan (SOD-05, SOD-06). |
| BR-WF-12 | Transisi bertanda sistem (mis. Post pada voucher) selalu ada dan tidak dapat diubah atau dihapus dari definisi (WF-VAL-011). |

## 10. Template workflow default

### 10.0 Katalog state dan aksi (seed master)

Isi awal WORKFLOW_STATE_MASTER dan WORKFLOW_ACTION_MASTER (§11.1) untuk semua template di §10. Kolom Docstatus adalah pemetaan default untuk dokumen operasional; pemetaan per workflow tetap disimpan di `WORKFLOW_STATE.core_status`. Voucher (WFT-01) memakai status inti voucher (DOC-06 §7.1). Kode, gaya warna, dan label Indonesia di katalog ini berstatus **Usulan** sampai disetujui bersama dokumen ini.

**State**

| Kode | Nama resmi (EN) | Label ID | Docstatus | Gaya | Dipakai di |
|---|---|---|---|---|---|
| `DRAFT` | Draft | Draf | 0 (voucher: DRAFT) | NEUTRAL | Semua |
| `PENDING_APPROVAL` | Pending Approval | Menunggu Persetujuan | 0 (voucher: SUBMITTED) | WARNING | WFT-01, 02, 03, 05, 07, 08 |
| `PENDING_LEVEL_2_APPROVAL` | Pending Level 2 Approval | Menunggu Persetujuan Tingkat 2 | 0 (voucher: SUBMITTED) | WARNING | WFT-01, 03, 05, 07 |
| `PENDING_VERIFICATION` | Pending Verification | Menunggu Verifikasi | 0 (voucher: SUBMITTED) | WARNING | WFT-01, 04, 07, 08 |
| `VERIFIED` | Verified | Terverifikasi | 1 | SUCCESS | WFT-04 |
| `PENDING_ACKNOWLEDGEMENT` | Pending Acknowledgement | Menunggu Diketahui | 0 | WARNING | WFT-08 |
| `PENDING_PRICE_APPROVAL` | Pending Price Approval | Menunggu Persetujuan Harga | 0 | WARNING | WFT-06 |
| `PENDING_CREDIT_APPROVAL` | Pending Credit Approval | Menunggu Persetujuan Kredit | 0 | WARNING | WFT-06 |
| `SUBMITTED` | Submitted | Disahkan | 1 | SUCCESS | WFT-06 |
| `APPROVED` | Approved | Disetujui | 1 (voucher: APPROVED) | SUCCESS | WFT-01, 02, 03, 05, 07, 08 |
| `POSTED` | Posted | Diposting | voucher: POSTED | SUCCESS | WFT-01; `is_system = Ya` |
| `REJECTED` | Rejected | Ditolak | 0 (voucher: REJECTED); opsional | DANGER | WFT-01, 02, 03, 05, 06, 08 |
| `PENDING_CANCELLATION` | Pending Cancellation | Menunggu Persetujuan Batal | 1 | WARNING | Semua dokumen operasional berpersetujuan (17 Des 2026) |
| `CANCELLED` | Cancelled | Dibatalkan | 2 (voucher: CANCELLED); opsional | NEUTRAL | Semua |
| `PENDING_DBO_APPROVAL` | Pending DBO Approval | Menunggu Persetujuan DBO | 0 | WARNING | Ilustrasi §10.10 |
| `PENDING_ACCOUNTING_VERIFICATION` | Pending Accounting Verification | Menunggu Verifikasi Accounting | 0 | WARNING | Ilustrasi §10.10 |
| `PENDING_PAYMENT_APPROVAL` | Pending Payment Approval | Menunggu Persetujuan Pembayaran | 0 | WARNING | Ilustrasi §10.10 |
| `READY_TO_PAY` | Ready to Pay | Siap Dibayar | 1 | INFO | Ilustrasi §10.10 |
| `PAID` | Paid | Dibayar | 1 | SUCCESS | Ilustrasi §10.10; diisi sistem (`is_system = Ya`) |

**Aksi**

| Kode | Nama resmi (EN) | Label ID | Jenis | Keputusan persetujuan (`is_approval_decision`) | Alasan wajib (`reason_required`) | Dipakai di |
|---|---|---|---|---|---|---|
| `SUBMIT` | Submit | Ajukan | NEUTRAL | Tidak | Tidak | Semua kecuali WFT-04 |
| `SUBMIT_FOR_VERIFICATION` | Submit for Verification | Ajukan Verifikasi | NEUTRAL | Tidak | Tidak | WFT-04 |
| `APPROVE` | Approve | Setujui | POSITIVE | Ya | Tidak | WFT-01, 02, 03, 05, 06, 07; ilustrasi §10.10 |
| `REJECT` | Reject | Tolak | NEGATIVE | Ya | Ya | WFT-01, 02, 03, 05, 06, 08; ilustrasi §10.10 |
| `REVISE` | Revise | Revisi | NEUTRAL | Tidak | Tidak | Template yang punya state Rejected |
| `CANCEL` | Cancel | Batalkan | NEUTRAL | Tidak | Tidak | Semua, dari Draft atau Rejected |
| `REQUEST_CANCEL` | Request Cancel | Ajukan Pembatalan | NEUTRAL | Tidak | Ya | Dokumen operasional berstatus Approved (17 Des 2026, DOC-25 K9) |
| `APPROVE_CANCEL` | Approve Cancel | Setujui Pembatalan | NEGATIVE | Ya | Tidak | State Pending Cancellation |
| `REJECT_CANCEL` | Reject Cancel | Tolak Pembatalan | NEUTRAL | Ya | Ya | State Pending Cancellation |
| `VERIFY` | Verify | Verifikasi | POSITIVE | Ya | Tidak | WFT-01, 04, 07, 08; ilustrasi §10.10 |
| `RETURN` | Return | Kembalikan | NEGATIVE | Ya | Ya | WFT-01, 04, 07, 08; ilustrasi §10.10 |
| `ACKNOWLEDGE` | Acknowledge | Mengetahui | POSITIVE | Ya | Tidak | WFT-08 |
| `AUTHORIZE` | Authorize | Otorisasi | POSITIVE | Ya | Tidak | WFT-08 |
| `POST` | Post | Posting | NEUTRAL | Tidak | Tidak | WFT-01; transisi sistem (BR-WF-12) |
| `RECALL` | Recall | Tarik Kembali | NEUTRAL | Tidak | Tidak | Semua (P1, FR-WF-023); transisinya ditambahkan ke template saat P1 dibangun |

Reject dan Return ditandai keputusan persetujuan agar SoD tetap diperiksa pada pelakunya, tetapi tidak dihitung untuk FR-WF-011. `reason_required` pada aksi adalah nilai default; transisi dapat menimpanya (`WORKFLOW_TRANSITION.reason_required`).

**Aturan penamaan state ber-docstatus 1 (dokumen operasional)**

1. Di tingkat status inti, docstatus 1 tetap bernama Submitted (BR-OPS-026, pola ERPNext). Nama state workflow adalah label proses dan tampil sebagai badge di samping status turunan (FR-WF-018).
2. Setiap workflow dokumen operasional punya tepat satu state sukses ber-docstatus 1.
3. Nama state itu ditentukan oleh jalur menuju docstatus 1:
   - `APPROVED` bila setiap jalur melewati minimal satu aksi Approve, Acknowledge, atau Authorize: WFT-02, WFT-03, WFT-05, WFT-07, WFT-08.
   - `VERIFIED` bila dokumen disahkan oleh aksi Verify tanpa aksi persetujuan: WFT-04.
   - `SUBMITTED` bila ada jalur yang mencapai docstatus 1 tanpa keputusan apa pun: WFT-06 (SO tanpa pengecualian harga dan kredit).
4. Voucher (WFT-01) tidak memakai aturan ini; nama state mengikuti status inti voucher (DOC-06 §7.1).

### 10.1 Inventaris dokumen berpersetujuan

| Jenis dokumen | Dasar persetujuan | Template | Status |
|---|---|---|---|
| Voucher semua tipe, termasuk Payment Entry dan REVERSAL | FD-09, FR-017/018/022, R-11.3 | WFT-01 | Baseline |
| Material Request | FR-PU-002, OPS-SOD-01 | WFT-02 | Baseline; HO: SPV lalu Manager departemen (17 Des 2026) |
| Purchase Order | FR-PU-006, OPS-SOD-02 | WFT-03 | Baseline; dua tingkat: SPV, Kepala Procurement (≥ CFG-PU10) (diubah 15 Des 2026) |
| SPK | FR-PU-024, OPS-SOD-10 | WFT-SPK (belum dirancang) | Usulan: Kepala Procurement + Manager Finance (Bu Meta); + Pak Gun bila ≥ CFG-PU07. Dimodelkan berurutan: PURCHASE_MANAGER → SPK_APPROVER (scope Grup) → GROUP_DIRECTOR (scope Grup) bila ≥ CFG-PU07 (**Asumsi** A-WF-04, OQ-WF-10) |
| Voucher Pengeluaran | FR-PU-021, OPS-SOD-09, BR-OPS-031 | WFT-08 | Usulan (dirancang 16 Des 2026): diketahui Kepala Procurement → verifikasi Accounting → otorisasi Finance; alokasi antar-PT otomatis |
| Purchase Invoice (verifikasi) | FR-PU-010, OPS-SOD-03 | WFT-04 | Baseline |
| Belanja Langsung / non-PO | FR-PU-012, FR-PU-031, OPS-SOD-04 | WFT-05 | Baseline; diubah 16 Des 2026 (barang: Kepala Procurement; jenis biaya: SPV lalu DBO, atau SPV lalu Manager departemen untuk HO, DOC-25 K4, K7) |
| Sales Order (harga dan batas kredit) | FR-SL-004, FR-SL-005, OPS-SOD-06/07 | WFT-06 | Baseline |
| Stock Reconciliation (termasuk Opening) | FR-ST-009, FR-MD-006, OPS-SOD-05 | WFT-07 | Baseline; diubah 16 Des 2026 (verifikasi kepala gudang, persetujuan Manager Accounting) |
| Stock Entry | BR-OPS-026 memuat status "Menunggu Persetujuan"; FSD §3.1 menyebut STOCK_MANAGER untuk transfer antar-PT dan transaksi mundur tanggal | — | **Perlu konfirmasi** (OQ-WF-02): persetujuan atau sekadar hak melakukan |
| Impor saldo awal GL | FD-13, SOD-03 | — | Opsional (OQ-WF-02); bila tidak, tetap di FD-13 |
| Draft pelanggan/pemasok baru | FR-MD-009 (P1) | — | P1 |
| Payment Request | BREQ-027 (usulan DOC-23) | Ilustrasi §10.10 | Menunggu BREQ-027, OQ-FIN-08, OQ-FIN-10 |
| Perubahan lahan/unit | BREQ-030 (usulan DOC-23) | — | Menunggu BREQ-030 |

Notasi tabel di bawah: nama state dalam bahasa Inggris resmi dengan label Indonesia; kolom Scope default "PT" (Company dokumen). "Pembuat" berarti pengguna yang membuat dokumen. Isi kolom Role / permission dipetakan ke `actor_kind` (§11.1): nama role → ROLE; "Pembuat", "Pembelanja", "Penginput", "Penghitung" → INITIATOR; "Pemegang `…`" atau permission tanpa role → PERMISSION; "Sama dengan Approve/Verify" dan "Pemegang aksi pada state tersebut" → STATE_HOLDER.

### 10.2 WFT-01 Voucher (per tipe voucher) — pengganti aturan FD-09

Ambang diambil dari CFG-H01 (matriks limit), jumlah tingkat dari CFG-H02, dan role penyetuju dari CFG-H03 (default APPROVER). Nilai go-live: 1 tingkat; 2 tingkat untuk nominal besar.

| State | Label ID | Status inti | Opsional |
|---|---|---|---|
| Draft | Draf | DRAFT | — |
| Pending Verification | Menunggu Verifikasi | SUBMITTED | Hanya Payment Entry pengeluaran tanpa PI terverifikasi |
| Pending Approval | Menunggu Persetujuan | SUBMITTED | — |
| Pending Level 2 Approval | Menunggu Persetujuan Tingkat 2 | SUBMITTED | — |
| Approved | Disetujui | APPROVED | — |
| Posted | Diposting | POSTED (dijaga sistem) | — |
| Rejected | Ditolak | REJECTED | Ya |
| Cancelled | Dibatalkan | CANCELLED | Ya |

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Approved | Pembuat (`voucher.submit`) | Tipe voucher `requires_approval = Tidak` |
| Draft | Submit | Pending Approval | Pembuat | `requires_approval = Ya`. Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi langsung Approved (OQ-WF-11 ditutup 17 Des 2026, DOC-25 K6) |
| Pending Approval | Approve | Approved | APPROVER (`voucher.approve`) | `total_debit` ≤ batas tingkat 1 (CFG-H01) |
| Pending Approval | Approve | Pending Level 2 Approval | APPROVER | `total_debit` > batas tingkat 1 |
| Pending Level 2 Approval | Approve | Approved | Role tingkat 2 (CFG-H03) | — |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Draft | Submit | Pending Verification | Pembuat (`payment_entry.submit`) | Payment Entry `PAY` tanpa PI terverifikasi **dan tanpa Voucher Pengeluaran yang sudah diotorisasi** (FSD R-33.7; DOC-25 K6); menggantikan dua transisi Submit di atas |
| Pending Verification | Verify | Pending Approval, atau Approved bila `requires_approval = Tidak` | ACCOUNTANT (`payment_entry.verify`), bukan pembuat (SOD-10) | — |
| Pending Verification | Return | Draft | Sama dengan Verify | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat atau `voucher.cancel_any` | — |
| Approved | Post | Posted | `voucher.post`, atau sistem bila `auto_post_after_approval = Ya` (FDD-01) | Transisi sistem; layanan posting FD-10 |

Tahap **Pending Verification** adalah usulan pemodelan untuk FSD R-33.7, **Perlu konfirmasi**.

Status REVERSED tetap diatur FD-11: voucher reversal punya workflow sendiri sesuai tipe REVERSAL (R-11.3). Kondisi tambahan per akun atau dimensi (CFG-H04) dapat ditulis sebagai syarat "ada baris dengan akun …".

### 10.3 WFT-02 Material Request

| Dari | Aksi | Ke | Role / permission | Scope | Syarat |
|---|---|---|---|---|---|
| Draft | Submit | Pending Approval (0) | Pembuat (`material_request.create`) | PT | Semua Purchase Request material dan SPK, tanpa ambang (diubah 15 Des 2026, DOC-26) |
| Pending Approval | Approve | Approved (1) | PROJECT_MANAGER (`material_request.approve`), bukan pembuat (OPS-SOD-01) | PT; Project | Purchase Request BU/project |
| Pending Approval | Approve | Pending Level 2 Approval (0) | DEPT_SUPERVISOR (`material_request.approve`), bukan pembuat | PT; Cost Center | Purchase Request departemen HO (17 Des 2026, DOC-25 K7) |
| Pending Level 2 Approval | Approve | Approved (1) | DEPT_MANAGER (`material_request.approve`); bila Manager sendiri yang mengajukan, langkah ini disetujui otomatis seperti DBO (**Usulan**) | PT; Cost Center | — |
| Pending Approval | Reject | Rejected | Sama dengan Approve | | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | | — |

Setelah Approved, status turunan MR (Pending, Partially Ordered, Ordered, Stopped) tetap dihitung sistem. Sejak 15 Des 2026 semua Purchase Request disetujui PM; WF-GAP-06 tidak lagi relevan untuk procurement.

### 10.4 WFT-03 Purchase Order (dua tingkat, diubah 15 Des 2026)

```mermaid
stateDiagram-v2
    state "Draft" as DR
    state "Pending Approval" as P1
    state "Pending Level 2 Approval" as P2

    state "Approved (To Receive and Bill)" as AP
    state "Rejected" as RJ
    state "Cancelled" as CN
    [*] --> DR
    DR --> P1: Submit (pemasok tidak on_hold)
    P1 --> AP: Approve SPV, grand_total di bawah CFG-PU10
    P1 --> P2: Approve SPV, grand_total ≥ CFG-PU10
    P2 --> AP: Approve Kepala Procurement
    P1 --> RJ: Reject
    P2 --> RJ: Reject
    RJ --> DR: Revise
    DR --> CN: Cancel
    AP --> CN: Request Cancel lalu Approve Cancel (§7.1)
```

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Approval | Pembuat: Staf Purchasing (`purchase_order.create`) | Validasi domain: pemasok tidak `on_hold` |
| Pending Approval | Approve | Approved (1) | PURCHASE_SUPERVISOR (`purchase_order.approve`) | `grand_total` < CFG-PU10 |
| Pending Approval | Approve | Pending Level 2 Approval | PURCHASE_SUPERVISOR | `grand_total` ≥ CFG-PU10 (nilai tepat naik) |
| Pending Level 2 Approval | Approve | Approved (1) | PURCHASE_MANAGER / Kepala Procurement (`purchase_order.approve`) | Penyetuju berbeda dari tingkat 1 (OPS-SOD-02); tidak ada tingkat Dirut (15 Des 2026) |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |
| Approved | Request Cancel | Pending Cancellation (1) | Pembuat | Alasan wajib. Layanan domain menolak bila sudah ada PR/PI terkait (17 Des 2026, DOC-25 K9) |
| Pending Cancellation | Approve Cancel / Reject Cancel | Cancelled (2) / Approved | Penyetuju terakhir PO itu (SPV, atau Kepala Procurement bila ≥ CFG-PU10) | — |

### 10.5 WFT-04 Purchase Invoice (verifikasi Accounting)

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit for Verification | Pending Verification (0) | Penginput (`purchase_invoice.create`) | — |
| Pending Verification | Verify | Verified (1), status turunan Unpaid | ACCOUNTANT (`purchase_invoice.verify`), bukan penginput (OPS-SOD-03) | Layanan domain: pencocokan tiga arah (OPS-VAL-020) |
| Pending Verification | Return | Draft | Sama dengan Verify | Alasan wajib |
| Draft | Cancel | Cancelled | Penginput | — |

Keputusan 12 Des 2026 (OQ-FIN-08, FIN-G-02): **semua pengeluaran** diverifikasi Accounting sebelum dibayar. Untuk utang pemasok, transisi di atas sudah memenuhinya; pengeluaran lain diverifikasi pada Payment Entry (FSD R-33.7).

### 10.6 WFT-05 Belanja Langsung / pengeluaran non-PO (diubah 16 Des 2026)

Rute mengikuti DOC-25 B6 dan K4 (diubah 16 Des 2026, TA-14): barang → Kepala Procurement; jenis biaya → SPV → DBO, standar sementara mengikuti alur departemen lain. Syarat memakai field `expense_kind` (Barang / Jenis Biaya). Langkah DBO memakai role `APPROVER` dengan `scope_basis` PROJECT atau BU dokumen (D-ORG-19, D-WF-04), karena DBO bukan kode role tersendiri melainkan user dengan role staf dan `APPROVER` pada BU/project yang dipegangnya (DOC-09 §3.1); pengajuan oleh DBO sendiri disetujui otomatis pada langkah DBO (`actor_type = AUTO`, BR-WF-05). WF-VAL-006 juga memblokir langkah DBO kecuali `APPROVER` memegang `direct_purchase.approve`; hak ini ditambahkan untuk `APPROVER` di DOC-18 §3.3. Penyetuju SPV = `DEPT_SUPERVISOR`, atau PM untuk pengajuan project. Pengajuan HO memakai project penampung "Umum – PT x" (D-ORG-09) sehingga tidak punya DBO; tingkat 2-nya `DEPT_MANAGER` departemen pengaju (17 Des 2026, DOC-25 K7; cara mengenali pengajuan HO = **Usulan**).

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Approval (0) | Pembelanja (`direct_purchase.create`) | Layanan domain: barang/material ≤ CFG-PU02 (OPS-VAL-023); jenis biaya peringatan CFG-PU13 (OPS-VAL-045); kontrak + periode (OPS-VAL-046); foto nota wajib |
| Pending Approval | Approve | Approved (1), stok bertambah | PURCHASE_MANAGER / Kepala Procurement (`direct_purchase.approve`, "mengetahui"), bukan pembelanja (OPS-SOD-04) | `expense_kind = Barang` |
| Pending Approval | Approve | Pending Level 2 Approval (0) | SPV pengaju = DEPT_SUPERVISOR, atau PROJECT_MANAGER untuk pengajuan project (`direct_purchase.approve`), bukan pembelanja | `expense_kind = Jenis Biaya` |
| Pending Level 2 Approval | Approve | Approved (1) | DBO = APPROVER (`direct_purchase.approve`) dengan `scope_basis` PROJECT atau BU dokumen (D-ORG-19); berbeda dari penyetuju tingkat 1 (FR-WF-011). Bila pembelanja adalah DBO pada scope itu, langkah ini disetujui otomatis (BR-WF-05) | Pengajuan BU/project |
| Pending Level 2 Approval | Approve | Approved (1) | DEPT_MANAGER departemen pengaju (`direct_purchase.approve`), berbeda dari penyetuju tingkat 1 | Pengajuan HO (17 Des 2026, DOC-25 K7) |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pembelanja | — |
| Draft, Rejected | Cancel | Cancelled | Pembelanja | — |

Setelah Approved, penggantian uang pribadi atau isi ulang kas kecil dibayar lewat Voucher Pengeluaran (WFT-08): verifikasi Accounting dan otorisasi Finance. Versi sebelumnya memakai APPROVER sebagai penyetuju tunggal; diselaraskan dengan FR-PU-012 (Kepala Procurement untuk barang) dan DOC-25 K4 serta TA-14 (jenis biaya: SPV lalu DBO).

### 10.7 WFT-06 Sales Order (pengecualian harga dan batas kredit)

Field syarat `price_exception` (Ya bila ada harga di bawah price list atau diskon di atas batas) dan `credit_check_result` (OK / WARNED / BLOCKED sesuai CFG-SL03) dihitung layanan domain dan disediakan sebagai field syarat.

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Submitted (1) | Pembuat (`sales_order.submit`) | `price_exception = Tidak` dan `credit_check_result ≠ BLOCKED` |
| Draft | Submit | Pending Price Approval (0) | Pembuat | `price_exception = Ya` |
| Draft | Submit | Pending Credit Approval (0) | Pembuat | `price_exception = Tidak` dan `credit_check_result = BLOCKED` |
| Pending Price Approval | Approve | Submitted (1) | SALES_MANAGER (`price.override`), bukan pembuat (OPS-SOD-06) | `credit_check_result ≠ BLOCKED` |
| Pending Price Approval | Approve | Pending Credit Approval | SALES_MANAGER | `credit_check_result = BLOCKED` |
| Pending Credit Approval | Approve | Submitted (1) | Pemegang `credit_limit.override`, bukan pembuat (OPS-SOD-07) | — |
| Pending Price Approval, Pending Credit Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |

### 10.8 WFT-07 Stock Reconciliation (opname dan saldo awal stok; diubah 16 Des 2026)

Petugas gudang menghitung → kepala gudang memverifikasi tanpa posting → Manager Accounting menyetujui dan memposting → eskalasi ke `APPROVER` yang dipegang Controller/Direksi bila selisih > CFG-ST08 (DOC-25 A10, TA-07b). Opening (saldo awal stok) tidak melewati verifikasi gudang. Docstatus 1 diberi nama state Approved (aturan §10.0); di tingkat status inti tetap Submitted.

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Verification (0) | Penghitung (`stock_reconciliation.create`) | Jenis Opname. Layanan domain: alasan wajib bila ada selisih |
| Draft | Submit | Pending Approval (0) | Pembuat (`stock_reconciliation.create`) | Jenis Opening |
| Pending Verification | Verify | Pending Approval (0); belum ada SLE dan GL | STOCK_MANAGER / kepala gudang (`stock_reconciliation.verify`), bukan penghitung (OPS-SOD-05) | — |
| Pending Verification | Return | Draft (hitung ulang) | Sama dengan Verify | Alasan wajib |
| Pending Approval | Approve | Approved (1), SLE dan GL dibuat | ACCOUNTING_MANAGER / Manager Accounting (`stock_reconciliation.approve`), bukan penghitung dan bukan verifikator (OPS-SOD-05) | Selisih ≤ CFG-ST08, atau CFG-ST08 belum diisi |
| Pending Approval | Approve | Pending Level 2 Approval (0) | ACCOUNTING_MANAGER | Selisih > CFG-ST08 |
| Pending Level 2 Approval | Approve | Approved (1), SLE dan GL dibuat | APPROVER yang dipegang Controller/Direksi (`stock_reconciliation.approve`, DOC-25 A10); bukan penghitung (OPS-SOD-05), bukan verifikator, dan bukan penyetuju tingkat 1 (FR-WF-011) | — |
| Pending Level 2 Approval | Return | Draft (hitung ulang) | APPROVER | Alasan wajib |
| Pending Approval | Return | Draft (hitung ulang) | Sama dengan Approve | Alasan wajib |
| Draft | Cancel | Cancelled | Penghitung | — |

### 10.9 WFT-08 Voucher Pengeluaran (baru 16 Des 2026, usulan)

Dasar: FR-PU-021, BR-OPS-031 (diputuskan 16 Des 2026, DOC-25 TA-08), OPS-SOD-09. Voucher bersumber PO/SPK melewati "diketahui" Kepala Procurement. Voucher pengganti Belanja Langsung/non-PO yang sudah Approved di WFT-05 langsung ke verifikasi Accounting, karena sudah disetujui di Belanja Langsung (jenis biaya: DOC-25 B6, K4; barang: **Usulan**). State baru: **Pending Acknowledgement** (Menunggu Diketahui). Aksi baru: Acknowledge, Authorize.

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Acknowledgement (0) | Staf Procurement (`disbursement_voucher.create`) | Sumber PO/SPK. Layanan domain: PO/SPK sudah approved (OPS-SOD-09), lampiran wajib dan jumlah alokasi = total (OPS-VAL-042), termin SPK ≤ progres (OPS-VAL-044), item STOCK tidak dialokasikan ke PT lain (OPS-VAL-047) |
| Draft | Submit | Pending Verification (0) | Finance, termasuk Finance cabang di bawah HO (`FINANCE_OFFICER`, `disbursement_voucher.create`; DOC-25 K3) | Sumber Belanja Langsung/non-PO berstatus Approved |
| Pending Acknowledgement | Acknowledge | Pending Verification (0) | PURCHASE_MANAGER / Kepala Procurement (`disbursement_voucher.acknowledge`), bukan pembuat | — |
| Pending Verification | Verify | Pending Approval (0) | ACCOUNTANT (`disbursement_voucher.verify`), bukan pembuat atau yang mengetahui | — |
| Pending Approval | Authorize | Approved (1); jurnal per PT dan pasangan antar-PT dibuat | APPROVER / Finance (`disbursement_voucher.authorize`), berbeda dari semua pelaku sebelumnya (OPS-SOD-09) | Layanan domain: pecah alokasi per PT (BR-OPS-031) |
| Pending Acknowledgement, Pending Verification, Pending Approval | Return | Draft | Pemegang aksi pada state tersebut | Alasan wajib |
| Pending Approval | Reject | Rejected | APPROVER | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |

**Efek layanan domain saat Authorize (D-WF-02).** Contoh: tagihan vendor Rp 10.000.000 atas nama PT A, alokasi PT A Rp 6.000.000 dan PT B Rp 4.000.000 untuk beban/jasa:

| Buku | Jurnal |
|---|---|
| PT A (pembayar) | Utang/pembayaran ke vendor Rp 10.000.000 penuh. Pemindahan porsi PT B: D 1130 Piutang antar-PT (PT B) Rp 4.000.000 / K akun porsi Rp 4.000.000 |
| PT B | D akun porsi (beban/jasa, project PT B) Rp 4.000.000 / K 2140 Utang antar-PT (PT A) Rp 4.000.000; diposting otomatis tanpa approval PT lawan (D-ORG-18) |
| Pelunasan | Payment Entry antar-PT: PT B D 2140 / K bank; PT A D bank / K 1130 |

Payment Entry ke vendor dibuat Finance setelah voucher Approved (FR-PU-021). Payment Entry itu tidak masuk Pending Verification maupun Pending Approval WFT-01, karena voucher sudah diverifikasi ACCOUNTANT dan diotorisasi APPROVER (17 Des 2026, OQ-WF-11 ditutup, DOC-25 K6). Nilainya tidak boleh melebihi nilai voucher (**Usulan**). Kolom template Voucher Pengeluaran masih ditanyakan di OQ-PRC-07 (DOC-26 §6).

### 10.10 Ilustrasi: Payment Request (belum baseline)

Ilustrasi ini menunjukkan bahwa kebutuhan DOC-23 dapat dipenuhi lewat konfigurasi saja. Isinya **bukan keputusan**. Payment Request menunggu BREQ-027 disetujui dan OQ-FIN-27 dijawab.

```mermaid
stateDiagram-v2
    state "Draft" as DR
    state "Pending DBO Approval" as PD
    state "Pending Accounting Verification" as PV
    state "Pending Payment Approval" as PP
    state "Ready to Pay" as RP
    state "Paid" as PD2
    state "Rejected" as RJ
    [*] --> DR
    DR --> PD: Submit (sebelum 10.00, FIN-AS-23)
    PD --> PV: Approve, kategori utang vendor
    PD --> PP: Approve, kategori lain
    PV --> PP: Verify
    PP --> RP: Approve (penyetuju pembayaran harian, OQ-FIN-10)
    RP --> PD2: Sistem, saat Payment Entry terkait diposting
    PD --> RJ: Reject
    PV --> RJ: Return
    PP --> RJ: Reject
    RJ --> DR: Revise
```

- Scope Pending DBO Approval = Project/BU pengaju (D-WF-04).
- **OQ-FIN-34 (ditutup 11 Des 2026):** diputuskan pengajuan DBO sendiri otomatis disetujui pada langkah DBO. Yang berubah adalah aturan SoD (pengecualian DBO), bukan definisi workflow: transisi Approve DBO dieksekusi sistem saat submit dan dicatat dengan `actor_type = AUTO` (§11.1), dengan syarat pengaju memegang `APPROVER` pada scope dokumen; state berikutnya tetap berjalan.
- SLA (FR-WF-021) dan aksi massal (FR-WF-022) mendukung siklus bayar harian (persetujuan sekitar 30 menit).

## 11. Model data

### 11.1 ERD

```mermaid
erDiagram
    WORKFLOW_STATE_MASTER {
        uuid state_master_id PK
        string code UK
        string name_en "nama resmi"
        string label_id
        string style "SUCCESS|WARNING|DANGER|INFO|NEUTRAL"
        boolean is_system
    }
    WORKFLOW_ACTION_MASTER {
        uuid action_master_id PK
        string code UK
        string name_en
        string label_id
        string kind "POSITIVE|NEGATIVE|NEUTRAL"
        boolean reason_required
        boolean is_approval_decision "dikenai SoD"
    }
    WORKFLOW {
        uuid workflow_id PK
        string document_type
        uuid company_id FK "null = default grup"
        string name
        int version_no
        string status "DRAFT|ACTIVE|SUPERSEDED|INACTIVE"
        uuid supersedes_workflow_id FK
        boolean send_email
        uuid published_by FK
        timestamptz published_at
        text change_note
    }
    WORKFLOW_STATE {
        uuid workflow_state_id PK
        uuid workflow_id FK
        uuid state_master_id FK
        string core_status "docstatus 0/1/2 atau status voucher"
        boolean is_initial
        boolean is_optional
        boolean awaits_decision
        string edit_permission
        string update_field "daftar putih"
        string update_value
        int sla_hours "P1"
        uuid escalation_role_id FK "P1"
    }
    WORKFLOW_TRANSITION {
        uuid transition_id PK
        uuid workflow_id FK
        uuid from_state_id FK
        uuid action_master_id FK
        uuid to_state_id FK
        string actor_kind "ROLE|INITIATOR|PERMISSION|STATE_HOLDER"
        uuid allowed_role_id FK "wajib bila ROLE"
        string allowed_permission_code "wajib bila PERMISSION, selain itu kosong"
        string scope_basis "COMPANY|PROJECT|BU|COST_CENTER|GROUP"
        jsonb condition "syarat terstruktur"
        int priority
        boolean reason_required "menimpa default aksi"
        boolean is_system_guarded
    }
    WORKFLOW_INSTANCE {
        uuid instance_id PK
        uuid company_id FK
        string document_type
        uuid document_id "polimorfik"
        uuid project_id FK "ORG_UNIT, untuk scope"
        uuid workflow_id FK "versi yang dipakai"
        uuid current_state_id FK
        uuid initiator_id FK "pengaju, dasar SoD"
        string status "ACTIVE|COMPLETED|CANCELLED"
        timestamptz started_at
        timestamptz completed_at
        int row_version
    }
    WORKFLOW_TASK {
        uuid task_id PK
        uuid instance_id FK
        uuid workflow_state_id FK
        string actor_kind "ROLE|INITIATOR|PERMISSION"
        uuid allowed_role_id FK "bila ROLE"
        string allowed_permission_code "bila PERMISSION"
        uuid scope_node_id "PT atau ORG_UNIT; kosong = Grup"
        string status "OPEN|DONE|CANCELLED"
        timestamptz created_at
        timestamptz due_at "P1"
        timestamptz closed_at
        uuid closed_by FK
    }
    WORKFLOW_ACTION_LOG {
        uuid log_id PK
        uuid instance_id FK
        uuid transition_id FK
        uuid from_state_id FK
        uuid to_state_id FK
        uuid actor_id FK "AUTO: user atas nama, mis. DBO pengaju; kosong untuk Post otomatis"
        string actor_type "USER|SERVICE|AUTO"
        uuid acting_role_id FK
        uuid on_behalf_of FK "delegasi"
        text reason
        jsonb condition_snapshot "nilai field dan parameter"
        timestamptz occurred_at
        string correlation_id
    }
    WORKFLOW_DELEGATION {
        uuid delegation_id PK
        uuid company_id FK
        uuid delegator_id FK
        uuid delegate_id FK
        string document_types
        date valid_from
        date valid_to
        text reason
        string status
    }

    WORKFLOW ||--|{ WORKFLOW_STATE : berisi
    WORKFLOW ||--o{ WORKFLOW_TRANSITION : berisi
    WORKFLOW |o--o{ WORKFLOW : "versi sebelumnya"
    WORKFLOW_STATE_MASTER ||--o{ WORKFLOW_STATE : "dipakai sebagai"
    WORKFLOW_STATE ||--o{ WORKFLOW_TRANSITION : "asal"
    WORKFLOW_STATE ||--o{ WORKFLOW_TRANSITION : "tujuan"
    WORKFLOW_ACTION_MASTER ||--o{ WORKFLOW_TRANSITION : aksi
    ROLE |o--o{ WORKFLOW_TRANSITION : "boleh bertindak bila ROLE"
    ROLE |o--o{ WORKFLOW_STATE : "role eskalasi"
    WORKFLOW ||--o{ WORKFLOW_INSTANCE : "dipakai oleh"
    WORKFLOW_STATE ||--o{ WORKFLOW_INSTANCE : "state saat ini"
    WORKFLOW_INSTANCE ||--o{ WORKFLOW_TASK : "tugas tertunda"
    WORKFLOW_STATE ||--o{ WORKFLOW_TASK : "menunggu di"
    ROLE |o--o{ WORKFLOW_TASK : "role tugas"
    WORKFLOW_INSTANCE ||--|{ WORKFLOW_ACTION_LOG : "riwayat keputusan"
    WORKFLOW_TRANSITION ||--o{ WORKFLOW_ACTION_LOG : "dijalankan"
    WORKFLOW_STATE ||--o{ WORKFLOW_ACTION_LOG : "state asal"
    WORKFLOW_STATE ||--o{ WORKFLOW_ACTION_LOG : "state tujuan"
    ROLE |o--o{ WORKFLOW_ACTION_LOG : "role yang dipakai"
    APP_USER |o--o{ WORKFLOW_ACTION_LOG : pelaku
    APP_USER |o--o{ WORKFLOW_ACTION_LOG : "atas nama"
    APP_USER ||--o{ WORKFLOW_INSTANCE : pengaju
    APP_USER |o--o{ WORKFLOW_TASK : "ditutup oleh"
    APP_USER |o--o{ WORKFLOW : menerbitkan
    APP_USER ||--o{ WORKFLOW_DELEGATION : "memberi delegasi"
    APP_USER ||--o{ WORKFLOW_DELEGATION : "menerima delegasi"
    COMPANY |o--o{ WORKFLOW : "override PT"
    COMPANY ||--o{ WORKFLOW_INSTANCE : PT
    COMPANY ||--o{ WORKFLOW_DELEGATION : PT
    ORG_UNIT |o--o{ WORKFLOW_INSTANCE : project
```

Setiap tabel dokumen ber-workflow mendapat kolom `workflow_state` (kode state, setara field `workflow_state` di Frappe) dan `workflow_instance_id`.

**Aktor transisi (`actor_kind`).** Tabel WFT di §10 memakai pelaku yang tidak selalu berupa satu role. Karena itu transisi menyimpan jenis aktor; role tetap dipakai untuk jenis ROLE.

| `actor_kind` | Arti | Kolom yang diisi | Contoh di §10 |
|---|---|---|---|
| ROLE | Pengguna yang memegang role pada scope transisi | `allowed_role_id`, `scope_basis` | PURCHASE_SUPERVISOR, ACCOUNTANT; DBO = `APPROVER` dengan `scope_basis` PROJECT/BU (WFT-05) |
| INITIATOR | Pembuat instance (`WORKFLOW_INSTANCE.initiator_id`) | — | "Pembuat", "Pembelanja", "Penginput", "Penghitung" |
| PERMISSION | Pengguna yang memegang permission pada scope transisi, apa pun rolenya | `allowed_permission_code`, `scope_basis` | "Pemegang `credit_limit.override`" (WFT-06), `voucher.cancel_any`, `voucher.post` (WFT-01) |
| STATE_HOLDER | Pengguna yang berhak atas transisi maju dari state asal yang sama; mesin memakai aktor dan scope transisi maju tersebut | — | "Sama dengan Approve/Verify", "Pemegang aksi pada state tersebut" (WFT-08 Return) |

- Aktor gabungan, mis. "Pembuat atau `voucher.cancel_any`" (WFT-01), ditulis sebagai dua baris transisi dengan state asal, aksi, dan tujuan yang sama, satu INITIATOR dan satu PERMISSION. WF-VAL-009 hanya menganggap syarat bertabrakan bila aktornya juga sama.
- WF-VAL-006 berlaku untuk ROLE (role memegang permission modul) dan PERMISSION (permission adalah permission modul untuk aksi tersebut). SoD (D-WF-05) berlaku untuk semua jenis aktor.
- `scope_basis = GROUP` dipakai untuk role scope Grup (tenant), mis. SPK_APPROVER dan GROUP_DIRECTOR (DOC-09 §3.1); `WORKFLOW_TASK.scope_node_id` kosong.
- Penyetuju departemen (WFT-02, WFT-05) memakai ROLE `DEPT_SUPERVISOR` dan `DEPT_MANAGER` dengan `scope_basis = COST_CENTER`, yaitu Cost Center departemen pengaju (OQ-WF-09 ditutup 17 Des 2026, DOC-25 K7; `COST_CENTER` = **Usulan**).
- **Asumsi (A-WF-04):** persetujuan ganda SPK (Kepala Procurement dan SPK_APPROVER) dimodelkan sebagai state berurutan, PURCHASE_MANAGER lalu SPK_APPROVER, ditambah GROUP_DIRECTOR bila ≥ CFG-PU07, sampai rancangan persetujuan paralel dibutuhkan (OQ-WF-10).

**Jenis pelaku di log (`actor_type`).** USER = pengguna yang menekan aksi. SERVICE = service account integrasi; tidak boleh menjalankan transisi persetujuan (BR-WF-11). AUTO = transisi yang dijalankan mesin sendiri: persetujuan otomatis langkah DBO atas nama DBO pengaju (BR-WF-05; `actor_id` = DBO pengaju, `acting_role_id` = `APPROVER`), Post otomatis voucher (FDD-01), dan Paid pada ilustrasi §10.10.

### 11.2 Pengganti tabel lama (D-WF-01, dipilih 17 Des 2026)

| Tabel lama | Diganti oleh | Catatan |
|---|---|---|
| APPROVAL_RULE (DOC-06) | WORKFLOW, WORKFLOW_STATE, WORKFLOW_TRANSITION | Rentang nominal, akun, dimensi → `condition`; step → state; prioritas → `priority` |
| APPROVAL_REQUEST (DOC-06) | WORKFLOW_TASK | — |
| APPROVAL_ACTION (DOC-06) | WORKFLOW_ACTION_LOG | Aksi DELEGATE dan RECALL menjadi transisi atau kolom `on_behalf_of` |
| DOCUMENT_APPROVAL (DOC-20) | WORKFLOW_TASK dan WORKFLOW_ACTION_LOG | — |
| VOUCHER_STATUS_HISTORY (DOC-06) | Tetap | Mencatat status inti; log workflow melengkapinya |

### 11.3 Aturan integritas

| ID | Aturan | Penegakan |
|---|---|---|
| DR-WF-01 | Hanya satu WORKFLOW berstatus ACTIVE per (`document_type`, `company_id`), dengan `company_id` kosong untuk default grup | Indeks unik parsial |
| DR-WF-02 | Hanya satu WORKFLOW_INSTANCE berstatus ACTIVE per dokumen | Indeks unik parsial |
| DR-WF-03 | WORKFLOW_ACTION_LOG hanya dapat ditambah, tidak dapat diubah atau dihapus | Role aplikasi tanpa hak UPDATE/DELETE |
| DR-WF-04 | State dan transisi dari WORKFLOW berstatus ACTIVE atau SUPERSEDED tidak dapat diubah | Trigger guard |
| DR-WF-05 | `condition` divalidasi terhadap daftar field syarat per jenis dokumen saat terbit | Validasi aplikasi (WF-VAL-010) |
| DR-WF-06 | Definisi dan instance disimpan di database tenant (MT-02; diubah 19 Des 2026, DOC-25 K28) | Konvensi multi-tenant DOC-06 §3 |
| DR-WF-07 | Pada WORKFLOW_TRANSITION dan WORKFLOW_TASK: `actor_kind = ROLE` ⇒ `allowed_role_id` terisi; `PERMISSION` ⇒ `allowed_permission_code` terisi; `INITIATOR` dan `STATE_HOLDER` ⇒ keduanya kosong | CHECK constraint |

## 12. Layar dan konfigurasi

| Layar (usulan) | Menu | Fungsi | Permission |
|---|---|---|---|
| SCR-59 Workflow (Alur Persetujuan) | Settings › [Accounting] di samping/menggantikan Approval Rule | Daftar dan editor: header, tabel state, tabel transisi, editor syarat, validasi, pratinjau diagram, salin dari template, terbitkan, riwayat versi, simulasi (P1) | `workflow.manage`, `workflow.view` |
| SCR-60 Approval Delegation (Delegasi Persetujuan), P1 | Home, di bawah Approval Inbox | Membuat dan mengakhiri delegasi | `workflow.delegate` |
| SCR-09 Approval Rule | — | Digantikan SCR-59 | — |
| SCR-13 Approval Inbox (diubah) | Home | Sumber data = WORKFLOW_TASK; tombol aksi dinamis; kolom batas waktu SLA (P1); aksi massal (P1) | Sesuai FD-09 |
| Layar dokumen (SCR-12, SCR-46–SCR-55, dll.) | — | Badge state, tombol aksi, panel "Riwayat persetujuan" dan "Menunggu siapa" | Sesuai modul |

SCR-59 dan SCR-60 tercatat di FSD §4.0 (DOC-09) sejak 11 Des 2026. Modulnya dipilih 17 Des 2026 (D-WF-01); rancangan layarnya belum ditinjau.

**Parameter (usulan, didaftarkan di Workbook setelah disetujui):**

| Kode | Parameter | Nilai | Default usulan |
|---|---|---|---|
| CFG-WF01 | Email notifikasi workflow | Ya / Tidak, per workflow | Tidak (FDD-06) |
| CFG-WF02 | Aksi massal di Approval Inbox | Ya / Tidak | Tidak (P1) |
| CFG-WF03 | Delegasi persetujuan | Ya / Tidak | Tidak (P1); menggantikan CFG-H06 |
| CFG-WF04 | SLA default state yang menunggu keputusan | Jam | **Perlu konfirmasi** (OQ-WF-06) |

CFG-H01–H03 tetap sebagai parameter ambang dan role yang dirujuk WFT-01. CFG-H04 (kondisi akun/dimensi) dan CFG-H05 (prioritas) tertampung di syarat dan prioritas transisi.

## 13. Validasi dan pesan

| Kode | Kondisi | Pesan | Saat |
|---|---|---|---|
| WF-VAL-001 | Tidak ada workflow aktif untuk jenis dokumen yang wajib workflow | "Belum ada alur persetujuan aktif untuk {jenis dokumen} di {PT}. Hubungi Finance Administrator." | Submit |
| WF-VAL-002 | Pengguna tidak memenuhi role atau scope transisi | "Anda tidak memiliki hak untuk aksi {aksi} pada dokumen ini." | Aksi |
| WF-VAL-003 | Tidak ada transisi yang syaratnya terpenuhi (setara ACC-VAL-030) | "Tidak ada aturan persetujuan yang berlaku untuk dokumen ini. Hubungi Finance Administrator." | Aksi |
| WF-VAL-004 | Dokumen dikunci karena menunggu keputusan | "Dokumen sedang menunggu persetujuan dan tidak dapat diubah." | Simpan |
| WF-VAL-005 | Sudah ada workflow aktif lain untuk jenis dokumen dan scope yang sama | "Sudah ada alur aktif {nama} untuk {jenis dokumen} di {scope}." | Terbitkan |
| WF-VAL-006 | Role transisi (`actor_kind = ROLE`) tidak memegang permission persetujuan modul, atau permission transisi (`actor_kind = PERMISSION`) bukan permission modul untuk aksi tersebut | "Role {role} tidak memiliki permission {permission}." | Terbitkan |
| WF-VAL-007 | Ada state yang tidak terjangkau, atau state menunggu keputusan tanpa transisi keluar | "State {state} tidak terjangkau atau tidak punya jalan keluar." | Terbitkan |
| WF-VAL-008 | State dokumen sudah berubah karena aksi lain | "Dokumen sudah diproses oleh {pengguna}. Halaman dimuat ulang." | Aksi |
| WF-VAL-009 | Syarat tumpang tindih pada state asal, aksi, aktor, dan prioritas yang sama (setara ACC-VAL-027) | "Transisi bertabrakan dengan transisi {kode} pada prioritas yang sama." | Terbitkan |
| WF-VAL-010 | Field atau parameter syarat tidak dikenal | "Field atau parameter {nama} tidak tersedia untuk {jenis dokumen}." | Simpan definisi |
| WF-VAL-011 | Transisi sistem diubah atau dihapus | "Transisi {aksi} dijaga sistem dan tidak dapat diubah." | Simpan definisi |

Kode yang dipakai ulang: ACC-VAL-013 (SoD) dan ACC-VAL-022 (alasan wajib). Error dari layanan domain diteruskan apa adanya (mis. ACC-VAL-003, OPS-VAL-020–023).

## 14. Notifikasi

| Event | Penerima | Kanal |
|---|---|---|
| Tugas baru dibuat | Pengguna yang memenuhi role dan scope tugas, kecuali yang terblokir SoD | In-app; email bila CFG-WF01 = Ya |
| Ditolak atau dikembalikan | Pengaju | In-app |
| Disetujui akhir | Pengaju; untuk voucher APPROVED juga pemegang `voucher.post` (FSD §7) | In-app |
| Pengingat SLA (P1) | Pemegang tugas | In-app dan email |
| Eskalasi SLA (P1) | Role eskalasi pada state | In-app dan email |
| Delegasi mulai atau berakhir (P1) | Pemberi dan penerima delegasi | In-app |
| Workflow diterbitkan atau dinonaktifkan | FIN_ADMIN PT terkait | In-app |

## 15. Kebutuhan nonfungsional

| ID | Kategori | Kebutuhan |
|---|---|---|
| NFR-WF-01 | Performa | Approval Inbox dan tombol aksi memenuhi NFR-006 (P95 baca ≤ 2 detik). Evaluasi transisi tidak menambah lebih dari 300 ms di luar waktu layanan domain (**Asumsi** A-WF-01) |
| NFR-WF-02 | Atomisitas | Transisi, efek domain, log, dan tugas tersimpan dalam satu transaksi; notifikasi lewat outbox setelah commit (DOC-17 T5) |
| NFR-WF-03 | Konkurensi | Penguncian versi baris per instance dan idempotency key per permintaan (pola R-10.2, R-10.3) |
| NFR-WF-04 | Audit | Log keputusan append-only dan masuk audit trail (FD-21) dengan retensi yang sama |
| NFR-WF-05 | Isolasi tenant | Definisi, instance, dan log berada di database tenant (MT-02); job dan notifikasi workflow membawa `tenant_id` (MT-03); uji akses lintas tenant di CI (M0) |
| NFR-WF-06 | Keamanan | Tidak ada eksekusi kode dari konfigurasi. Aturan berlaku sama di UI dan API (R-09.1) |
| NFR-WF-07 | Multi-bahasa | Nama state dan aksi resmi bahasa Inggris, label Indonesia (FD-42) |
| NFR-WF-08 | Dapat diuji | Setiap template punya uji otomatis: jalur utama, tolak, SoD, scope, dan nilai tepat sama dengan ambang |

## 16. Integrasi dan dependensi

| Dependensi | Kebutuhan dari modul workflow |
|---|---|
| Layanan domain tiap dokumen (FD-08/10, FD-33, FD-35–FD-39) | Kontrak: menjalankan efek perubahan status inti dan mengembalikan kode error; menyediakan field syarat terhitung (mis. `price_exception`, `credit_check_result`) |
| Role dan scope (FD-19, USER_ROLE_ASSIGNMENT, ORG_UNIT) | Menentukan siapa memenuhi role dan scope transisi |
| Parameter CFG (FD-24, Workbook) | Nilai ambang per PT saat syarat dievaluasi |
| Notifikasi platform (FSD §7, FDD-06) dan job queue (DOC-17 T5) | Outbox notifikasi, pengingat dan eskalasi SLA |
| Audit trail (FD-21) | Perubahan definisi dan keputusan |
| Multi-bahasa (FD-42) | Label state dan aksi |
| Urutan build (DOC-12) | Usulan: inti mesin dibangun di M4 bersama FD-09 (WFT-01); template operasional diaktifkan di M12–M16 sesuai modulnya |

## 17. Dampak ke dokumen lain (setelah disetujui)

| Dokumen | Bagian | Perubahan |
|---|---|---|
| FSD (DOC-09) | FD-09, §3.2, §3.3, §4.0, §4.1, §6, §7, §8 | FD-09 merujuk modul workflow; FD baru untuk mesin workflow; permission `workflow.*`; SCR-59/60; WF-VAL; notifikasi; tabel status memuat state workflow |
| ERD (DOC-06) | SA-4, §7.1 | APPROVAL_* diganti WORKFLOW_* (belum dikerjakan) |
| ERD operasional (DOC-20) | DOCUMENT_APPROVAL | Dihapus dan diganti WORKFLOW_*; kolom `workflow_state` pada dokumen berpersetujuan |
| SRS (DOC-02), DOC-18 | FR-017/018/022, FR-PU-002/006/010/012, FR-SL-004/005, FR-ST-009 | Rujukan ke template WFT; isi kebutuhan tetap |
| Workbook (DOC-10) | 2.H, CFG-H06, CFG-PU07 | CFG-WF01–04; CFG-H06 digantikan CFG-WF03 |
| DOC-22 | Menu, matriks akses, Approval Inbox | SCR-59/60; permission baru |
| SOP (DOC-11) | Persetujuan | Cara menyetujui, mendelegasikan, dan mengonfigurasi alur |
| Handover (DOC-12) | Peta modul M4, tes minimum | Mesin workflow di M4; uji SoD lewat mesin |
| User Stories, RTM (DOC-03, DOC-04) | — | Story US-WF dan penelusuran FR-WF |
| ERD-Viewer, `.drawio` | — | Dibangun ulang setelah ERD berubah (TOOL-08) |

## 18. Asumsi, risiko, dan pertanyaan terbuka

**Asumsi**

| ID | Asumsi |
|---|---|
| A-WF-01 | Target kinerja NFR-WF-01 memakai asumsi ≤ 1.000 tugas terbuka per pengguna; perlu dikonfirmasi dengan data volume Finance dan operasional |
| A-WF-02 | Template default memakai nilai CFG yang sudah ditetapkan: CFG-PU10 Rp 5.000.000 (PO), CFG-PU07 Rp 50.000.000 (SPK), CFG-PU02 Rp 500.000 sebagai acuan awal batas barang/material, CFG-SL03, CFG-SL04, CFG-H01–H03; CFG-ST08 boleh kosong |
| A-WF-03 | Role penyetuju dikelola lewat FD-19; modul workflow tidak membuat role sendiri |
| A-WF-04 | Persetujuan SPK oleh Kepala Procurement dan SPK_APPROVER dimodelkan sebagai dua state berurutan (PURCHASE_MANAGER lalu SPK_APPROVER), ditambah state GROUP_DIRECTOR bila ≥ CFG-PU07, sampai rancangan persetujuan paralel dibutuhkan (OQ-WF-10) |

**Risiko**

| ID | Risiko | Mitigasi |
|---|---|---|
| R-WF-01 | Konfigurasi keliru membuat dokumen tersangkut atau lolos tanpa persetujuan | Validasi saat terbit, simulasi, template default, audit, hak hanya untuk FIN_ADMIN/TENANT_ADMIN |
| R-WF-02 | Mengganti FD-09 dengan mesin baru menunda M4 | Bangun inti P0 dulu (definisi, eksekusi, tugas, log); P1 setelah go-live |
| R-WF-03 | Terlalu banyak tingkat memperlambat siklus bayar harian (FIN-AS-23) | Transisi otomatis di bawah ambang, aksi massal, SLA, laporan waktu persetujuan |
| R-WF-04 | Setiap PT membuat alur berbeda sehingga kontrol grup sulit dibandingkan | Override PT hanya bila disetujui Finance grup (OQ-WF-08); laporan perbedaan alur per PT |

**Pertanyaan terbuka**

| ID | Pertanyaan | Pemilik |
|---|---|---|
| OQ-WF-01 | Apakah approval voucher (FD-09) disatukan ke modul workflow (D-WF-01)? **Ditutup 17 Des 2026 (DOC-25 K5): ya**, dan alurnya dapat diatur ulang | Product Owner, Finance, Engineering |
| OQ-WF-02 | Sisa: apakah Stock Entry dan impor saldo awal GL ikut modul ini? Dokumen lain mengikuti §10.1. Draft pelanggan/pemasok baru tetap P1 | Finance, Operasional |
| OQ-WF-03 | **Diubah 15 Des 2026 (DOC-26):** PO dua tingkat, tanpa Dirut; CFG-PU07 kini untuk SPK. Riwayat — **Ditutup 11 Des 2026:** ambang persetujuan PO tingkat Dirut Grup (`CFG-PU07`) = Rp 50.000.000 (di atas nilai ini ke Dirut Grup / Pak Gun setelah Manager; nilai tepat berhenti di Manager = Asumsi). *(Manager di atas `CFG-PU10` = Rp 5.000.000)* | Finance Controller grup + Dirut Grup |
| OQ-WF-04 | Daftar approver voucher per nilai dan jenis transaksi (sama dengan OQ-FIN-10). **17 Des 2026 (DOC-25 K6):** penyetujunya Finance; batas nilai dan nama orang diisi di CFG-H01 | Management, Finance |
| OQ-WF-05 | Apakah persetujuan dari email tanpa login (pola Frappe) diizinkan? Rekomendasi: tidak | Finance, IT/Security |
| OQ-WF-06 | SLA per jenis dokumen dan role eskalasi. Pemeriksaan Accounting tanpa batas waktu yang mengunci (OQ-FIN-25 ditutup 17 Des 2026) | Finance, Accounting |
| OQ-WF-07 | Siapa boleh membatalkan dokumen yang sudah Submitted (PO, MR, SO), dan apakah pembatalan perlu persetujuan? **Ditutup 17 Des 2026 (DOC-25 K9):** pembuat mengajukan dengan alasan, penyetuju terakhir menyetujui (§7.1) | Finance, Operasional |
| OQ-WF-08 | Siapa boleh membuat override workflow per PT: FIN_ADMIN PT atau hanya Finance grup? | Finance grup |
| OQ-WF-09 | Penyetuju departemen. **Ditutup 17 Des 2026 (DOC-25 K7):** HO = SPV lalu Manager departemen; BU = SPV/PM lalu DBO (WF-GAP-10) | Finance, HR/Operasional |
| OQ-WF-10 | SPK disetujui Kepala Procurement dan Bu Meta (SPK_APPROVER), ditambah Pak Gun (GROUP_DIRECTOR) bila ≥ CFG-PU07 (FR-PU-024). Apakah urutan persetujuan penting, atau keduanya boleh menyetujui bersamaan (paralel)? Bila paralel, modul perlu fitur persetujuan paralel (beberapa tugas terbuka pada satu state, lanjut setelah semua menyetujui) yang belum ada di rancangan ini. Sementara berlaku A-WF-04. Bu Meta = Manager Finance (OQ-PRC-08 ditutup) | Procurement, Product Owner |
| OQ-WF-11 | Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi: diperiksa lagi? **Ditutup 17 Des 2026 (DOC-25 K6): tidak.** Syarat WFT-01 diubah (§10.2, §10.9) | Finance, Accounting |

## 19. Rekomendasi dan langkah berikutnya

1. Review dokumen ini bersama Product Owner, Finance, dan Engineering. OQ-WF-01 ditutup 17 Des 2026; tersisa OQ-WF-02 untuk Stock Entry dan impor saldo awal GL.
2. Perbarui FSD (FD-09 dan FD baru), ERD SA-4, DOC-20, Workbook, dan DOC-22 sesuai §17, lalu bangun ulang ERD-Viewer.
3. Engineering membuat purwarupa inti mesin dengan WFT-01 dan WFT-03 sebagai bukti: bertingkat, SoD, scope, dan versi (SPK sebagai kasus penyetuju paralel/tambahan, OQ-WF-10). Hasilnya menjadi bahan rancangan rinci.
4. Susun user story US-WF dan skenario UAT dari kriteria penerimaan §8.
5. Setelah BREQ-027 disetujui dan OQ-FIN-08/10 dijawab, ubah ilustrasi §10.10 menjadi template Payment Request.

---

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 10 Desember 2026 | Draft pertama: acuan Frappe Workflow dan penyesuaiannya, celah rancangan saat ini (WF-GAP-01–09), keputusan usulan D-WF-01–09, FR-WF-001–026, BR-WF-01–12, template WFT-01–07 dan ilustrasi Payment Request, model data WORKFLOW_*, layar, parameter CFG-WF, validasi WF-VAL-001–011, NFR, dampak dokumen, OQ-WF-01–08. |
| 0.1.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain di baris Sumber (DOC-09, DOC-18, DOC-06, DOC-20, DOC-10, DOC-22, DOC-23, DOC-17); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.2 | 11 Desember 2026 | §10.4 WFT-03: penyetuju state Pending Level 2 Approval diisi Dirut Grup setelah DBO; OQ-WF-03 (§18) dipersempit ke nominal ambang `CFG-PU07`. Isi ini masuk 10 Des 2026 bersama versi 0.1.1; catatan "Isi tidak berubah" pada 0.1.1 hanya berlaku untuk baris Sumber. Versi dan riwayat dicatat 11 Des 2026 (DOC-14 §3.29). Diselaraskan pula ringkasan keputusan (OQ-WF-03), §3 WF-GAP-05, dan §10.1 baris Purchase Order. |
| 0.3 | 11 Desember 2026 | WFT-03 tiga tingkat (state Pending Level 3 Approval); WFT-02 MR dengan transisi otomatis DBO; D-WF-05, BR-WF-05, FR-WF-004/007/010/014/024; WF-GAP-05; OQ-WF-03 Ditahan; OQ-FIN-34 ditutup (DOC-14 §3.31). |
| 0.3.1 | 11 Desember 2026 | WFT-03 dan OQ-WF-03 ditutup: ambang Dirut Rp 50.000.000; kondisi "CFG-PU07 kosong" dihapus (DOC-14 §3.33). |
| 0.3.2 | 11 Desember 2026 | WFT-03 tingkat 3: penyetuju GROUP_DIRECTOR (DOC-14 §3.34). |
| 0.3.3 | 11 Desember 2026 | §12: SCR-59 dan SCR-60 kini tercatat sebagai usulan di FSD §4.0 (DOC-14 §3.36). |
| 0.3.4 | 12 Desember 2026 | WFT-04: verifikasi berlaku untuk semua pengeluaran. |
| 0.3.5 | 13 Desember 2026 | WFT-01: tahap Pending Verification untuk Payment Entry pengeluaran (usulan). |
| 0.3.6 | 13 Desember 2026 | WFT-07: tingkat persetujuan kedua untuk selisih di atas CFG-ST08. |
| 0.4 | 15 Desember 2026 | Hasil meeting Procurement (DOC-26): WFT-02 semua MR disetujui PM; WFT-03 dua tingkat (state Pending Level 3 Approval dihapus); OQ-WF-03, WF-GAP-05, §9 baris SPK dan Voucher Pengeluaran (WFT belum dirancang). |
| 0.4.1 | 16 Desember 2026 | Catatan WFT opname: penyetuju Manager Accounting (DOC-25 §5); revisi state menyusul. |
| 0.4.2 | 16 Desember 2026 | WFT Belanja Langsung: batas hanya barang/material (DOC-25 §5 B6). |
| 0.4.3 | 16 Desember 2026 | WF-GAP-10 dan OQ-WF-09: scope Cabang dan penyetuju atasan pengaju untuk non-PO (DOC-25 TA-09b). |
| 0.5 | 16 Desember 2026 | WFT-05 non-PO (barang: Kepala Procurement; jenis biaya: SPV lalu area cabang), WFT-07 opname (verifikasi kepala gudang, ACCOUNTING_MANAGER), WFT-08 Voucher Pengeluaran baru dengan alokasi antar-PT otomatis; ilustrasi Payment Request menjadi §10.10 (DOC-25 TA-07b, DOC-25 TA-08, TA-09b). |
| 0.5.1 | 16 Desember 2026 | §6 aktor penyetuju/pemeriksa dilengkapi; WFT-05 ditandai memblokir penerbitan sampai TA-14; WFT-08 pembuat voucher non-PO Perlu konfirmasi (audit 16 Des 2026, DOC-25 TA-14, TA-22). |
| 0.5.2 | 16 Desember 2026 | WFT-05 jenis biaya: SPV lalu DBO (scope BU/project, D-ORG-19), menggantikan area cabang; WF-GAP-10 dan OQ-WF-09 dipersempit ke role SPV; WFT-08 pembuat voucher non-PO = Finance (jawaban 16 Des 2026, DOC-25 K1–K4) |
| 0.6 | 17 Desember 2026 | Telaah arsitektur sebelum rilis ke tim developer: catatan Engineering bahwa WORKFLOW_* dan WFT belum boleh dibangun final sebelum OQ-WF-01, dan WF-GAP-11 (Voucher Pengeluaran, SPK, opname, non-PO dua tingkat belum punya wadah persetujuan; DOC-12 §11); §10.0 katalog state dan aksi beserta aturan penamaan state docstatus 1 (WFT-07 kini Approved); §11.1 `actor_kind`, `allowed_permission_code`, `reason_required`, scope GROUP, `actor_type` AUTO, relasi ERD dilengkapi, DR-WF-07; WFT-05 langkah DBO = APPROVER scope PROJECT/BU dan syarat `direct_purchase.approve` (DOC-18 §3.3); Cancel dari Draft/Rejected pada WFT-05, WFT-06, WFT-08 dan siklus generik; WFT-07 penyetuju tingkat 2 APPROVER (Controller/Direksi) berbeda dari semua pelaku sebelumnya; §6 aktor (BU_HEAD bukan penyetuju); FR-WF-004/010/011/012/013/015/019, D-WF-04/07, WF-GAP-02, WF-VAL-006/009, A-WF-02 diselaraskan; A-WF-04, OQ-WF-10 (SPK paralel), OQ-WF-11 (verifikasi ganda Payment Entry; rujukan OQ-PRC-07 dikoreksi) baru |
| 0.6.1 | 17 Desember 2026 | D-WF-09: nomor dokumen mengikuti seri (QD-OPS-11) (DOC-14 §3.68). |
| 0.6.2 | 17 Desember 2026 | WFT-08: voucher jenis biaya langsung ke verifikasi Accounting (DOC-25 B6, K4); untuk barang tetap usulan (DOC-14 §3.69). |
| 0.7 | 17 Desember 2026 | D-WF-01 diputuskan; OQ-WF-01, 07, 09, 11 ditutup; state Pending Cancellation dan aksi batal (§7.1, §10.0); WFT-01, 02, 03, 05, 08; WF-GAP-10/11; `scope_basis` COST_CENTER (usulan) (DOC-14 §3.70). |
| 0.7.1 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). §11.3 DR-WF-06, §15 NFR-WF-05. |
