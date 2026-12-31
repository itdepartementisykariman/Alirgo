# Rancangan Modul Workflow

## ERP ISYKARIMAN GROUP — lintas modul Akuntansi dan Operasional

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Finance dan Engineering. **Modul ini dipilih untuk go-live pada 17 Des 2026** (OQ-WF-01 ditutup, DOC-25 K5; keputusan System Analyst, dapat dikoreksi Product Owner). Butir bertanda **Usulan** atau **Perlu konfirmasi** belum boleh dibangun sebagai aturan final |
| Versi | 0.9.20 |
| Tanggal | 31 Desember 2026 |
| Penyusun | Business Analyst / Functional Consultant |
| Sumber | [DOC-09 FSD](../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) (FD-09, §3.1–§3.4, §6–§8); [DOC-18](../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) (§7, §10); [DOC-06 ERD](../acuan/erd/Model-Data-Accounting_DOC-06.md) (SA-4, §7.1); [DOC-20](../acuan/erd/Model-Data-Operasional_DOC-20.md) (DOCUMENT_APPROVAL, DR-OPS-006); [DOC-10 Workbook](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) (CFG-H, CFG-PU, CFG-SL); [DOC-22](../acuan/spesifikasi/Peta-Menu-dan-Hak-Akses_DOC-22.md) (F-05); [DOC-23](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Review-Proses-Finance_DOC-23.md); [DOC-17](Blueprint-dan-Tech-Stack_DOC-17.md) (K8, T5); [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) (§5.1 A10, B6, K1–K9); [DOC-26](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) (§6) |
| Referensi pola | Frappe/ERPNext Workflow: [docs.frappe.io/erpnext/workflows](https://docs.frappe.io/erpnext/workflows) dan [docs.frappe.io/erpnext/workflow-actions](https://docs.frappe.io/erpnext/workflow-actions), dibaca 10 Des 2026 |
| Dokumen turunan | Setelah disetujui: FSD, ERD SA-4, DOC-20, Workbook, DOC-22, SOP, Handover, User Stories, RTM (§17) |

> Dokumen ini merancang **satu modul workflow yang dapat dikonfigurasi** untuk semua proses persetujuan dokumen, dengan Workflow Frappe/ERPNext sebagai acuan. Aplikasi ini **tidak** memakai framework Frappe (DOC-17 K8). Frappe dipakai sebagai acuan perilaku, sama seperti ERPNext dipakai sebagai acuan perilaku akuntansi.

> **Catatan untuk Engineering (17 Des 2026, diperbarui).** Go-live memakai modul ini (`WORKFLOW_*`) untuk voucher dan dokumen operasional. `APPROVAL_RULE`/`REQUEST`/`ACTION` (DOC-06) dan `DOCUMENT_APPROVAL` (DOC-20) digantikan dan tidak dibangun. `WORKFLOW_*` sudah masuk ERD DOC-06 §5.4A sejak 28 Des 2026 (DOC-25 K50) dan menunggu telaah Tech Lead. Dokumen berikut hanya dapat ditampung modul ini (WF-GAP-11):
>
> - Voucher Pengeluaran (WFT-08): diketahui, verifikasi, otorisasi satu atau dua tingkat.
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
  - OQ-WF-02: **ditutup 28 Des 2026 (DOC-25 K50):** Stock Entry tidak memakai persetujuan (pengaturan U-05, dapat diubah); impor saldo awal memakai WFT-16.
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
| WF-GAP-02 | DOCUMENT_APPROVAL punya kolom `rule_code`, tetapi tabel aturannya tidak ada. Ambang tersebar di CFG-PU10 (PO), CFG-PU07 (SPK), CFG-ST08 (opname), CFG-SL03, CFG-SL04 dan di logika kode | Aturan tidak terlihat di satu tempat; mengubah alur perlu deploy | Definisi workflow yang menyimpan batas di langkahnya (D-WF-07, DOC-25 K73) |
| WF-GAP-03 | Daftar dokumen berpersetujuan tidak konsisten. `document_type` DOCUMENT_APPROVAL hanya MR, PO, SO, PI, PE. Approval Inbox juga memuat Belanja Langsung dan Stock Reconciliation. BR-OPS-026 memuat status "Menunggu Persetujuan" untuk Stock Entry | Dokumen bisa terlewat saat build | Inventaris di §10.1 (OQ-WF-02) |
| WF-GAP-04 | Payment Entry tercantum di DOCUMENT_APPROVAL, tetapi FSD §3.2 dan FD-09 menyatakan approval Payment Entry mengikuti FD-09 (voucher) | Tidak jelas tabel mana yang mencatat keputusan | Ikuti FSD: Payment Entry memakai workflow voucher (WFT-01) |
| WF-GAP-05 | Persetujuan bertingkat dokumen operasional: PO (SPV, lalu Kepala Procurement ≥ `CFG-PU10`), SPK (Kepala Procurement + Bu Meta, + Pak Gun ≥ `CFG-PU07`), Voucher Pengeluaran (diketahui, verifikasi, otorisasi) (15 Des 2026) | Tidak ada pola umum multi-tingkat | Tingkat = state; ambang = syarat pada transisi (pola Frappe) |
| WF-GAP-06 | FR-PU-002 menyebut "atau semua MR bila parameter mengatur", tetapi parameternya tidak ada di Workbook | Perilaku MR di bawah CFG-PU02 tidak pasti | Cukup diatur lewat syarat transisi WFT-02; **Perlu konfirmasi** apakah opsi ini dibutuhkan. Sejak 15 Des 2026 semua MR disetujui PM tanpa ambang (§10.3), sehingga celah ini tidak lagi relevan untuk procurement |
| WF-GAP-07 | Delegasi (CFG-H06, P1), recall (FDD-04, P1), serta SLA dan pengingat belum dirancang | Antrean macet bila penyetuju cuti; siklus bayar harian berisiko terlambat | P1 di modul ini (FR-WF-020–FR-WF-023) |
| WF-GAP-08 | Kebutuhan baru: Payment Request per kategori (BREQ-027), approval perubahan lahan/unit (BREQ-030), draft pelanggan/pemasok baru (FR-MD-009) | Tiap kebutuhan akan menambah alur di kode | Cukup tambah definisi workflow |
| WF-GAP-09 | DBO mengajukan dan menyetujui untuk BU/project yang dipegangnya (D-ORG-19), sedangkan FD-09 hanya mengenal scope Company | Penyetuju tidak dapat dibatasi per project | Scope penyetuju per transisi (D-WF-04) |
| WF-GAP-10 | Penyetuju departemen. Diputuskan 17 Des 2026 (DOC-25 K7): HO = staf → SPV → Manager departemen; BU = staf → SPV/PM → DBO. Role `DEPT_SUPERVISOR` dan `DEPT_MANAGER` (nama **Usulan**, dapat diubah) | `scope_basis` belum mengenal departemen | Tambahkan `scope_basis` COST_CENTER (§11.1, **Usulan**): penyetuju hanya melihat pengajuan Cost Center departemennya |
| WF-GAP-11 | Dokumen yang belum punya wadah penyimpanan persetujuan di kedua model (17 Des 2026). APPROVAL_RULE/REQUEST/ACTION hanya untuk voucher (`voucher_id`). `document_type` DOCUMENT_APPROVAL hanya MR, PO, SO, PI, PE, tanpa scope BU/project/Grup dan tanpa langkah verifikasi. Akibatnya Voucher Pengeluaran, SPK, Stock Reconciliation (verifikasi dan persetujuan), dan persetujuan dua tingkat non-PO jenis biaya (SPV → DBO) belum tertampung | Persetujuan dokumen tersebut belum dapat dibangun dengan model mana pun; DOC-12 §11 | Selesai dengan dipilihnya modul workflow (17 Des 2026); sisanya template WFT-SPK yang belum dirancang |
| WF-GAP-12 | Voucher Pengeluaran (WFT-08) hanya punya satu otorisasi Finance, dan Payment Entry-nya tidak disetujui ulang (DOC-25 K6). Batas nilai CFG-H01 hanya dibaca WFT-01 (29 Des 2026) | Walaupun CFG-H01 diisi, pembayaran vendor lewat voucher tidak naik ke level 2 | WFT-08 dapat memakai level tambahan seperti dokumen lain (D-WF-10, **Usulan**, DOC-25 K62). **Ditutup 31 Des 2026 (K96):** tingkat kedua masuk WFT-08 (§10.9), batasnya Rp 50.000.000 dengan penyetuju Finance Controller (K67; diputuskan tim proyek 31 Des 2026, K98). Nama penyetuju tiap PT tetap ditagih |
| WF-GAP-13 | Batas PO (`CFG-PU10`) dan batas lain diubah satu orang di SCR-56, lalu langsung berlaku untuk dokumen yang sedang berjalan. Padahal perubahan alur perlu dua orang dan dokumen berjalan memakai versi lamanya (29 Des 2026) | Kewenangan dapat berubah tanpa pemeriksaan orang kedua | Batas menjadi bagian versi alur dan hanya diubah di SCR-59 (D-WF-07, BR-WF-08, DOC-25 K73) |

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
| D-WF-05 | SoD ditegakkan mesin pada setiap keputusan persetujuan dan tidak dapat dimatikan dari definisi workflow. Yang berlaku hanya parameter SoD yang sudah ada (CFG-P02, CFG-P03, CFG-PU09), dan mengubahnya memerlukan persetujuan orang kedua (DOC-25 K74, K93). `self_approval_allowed` dikunci Tidak sejak 29 Des 2026 (DOC-25 K73) | Centang "izinkan menyetujui sendiri" per transisi | FSD §3.4; OQ-FIN-34 ditutup 11 Des 2026 (pengecualian DBO ada di aturan SoD, bukan di definisi workflow) | Usulan |
| D-WF-06 | Definisi workflow berversi. Dokumen yang sudah mulai tetap memakai versi awalnya sampai selesai | Perubahan langsung berlaku | Tidak ada dokumen tersangkut | Usulan |
| D-WF-07 | **Diubah 29 Des 2026 (DOC-25 K73).** Batas nilai disimpan di syarat langkahnya dan ikut versi alur. Nilai yang berbeda per PT ditulis di langkah yang sama. Kode CFG (CFG-H01, CFG-PU07, CFG-PU10, CFG-ST08) menjadi isian awal di Workbook | Semula: syarat merujuk parameter CFG yang diubah di SCR-56 | Batas diubah di satu tempat, disetujui orang kedua, dan dokumen yang sedang berjalan tidak ikut berubah | Diputuskan pengguna; cara penyimpanannya diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Tech Lead (§11.1) |
| D-WF-08 | State yang menunggu keputusan mengunci isi dokumen. Mengubah isi = dikembalikan ke Draft lalu diajukan ulang | Penyetuju boleh mengedit | Nilai yang disetujui sama dengan nilai yang diajukan; syarat tidak berubah di tengah jalan | Usulan |
| D-WF-09 | Dokumen operasional yang belum disetujui tetap docstatus Draft (0). Docstatus menjadi Submitted (1) setelah persetujuan terakhir, saat stok dan GL dibuat. Nomor mengikuti serinya: saat disimpan untuk Quotation/SO/PO/MR, saat docstatus 1 untuk dokumen GL | Submitted dulu, lalu approval | Pola ERPNext; sejalan dengan BR-OPS-027, DR-OPS-006, dan AC FR-SL-004 | Usulan |
| D-WF-10 | **Level diatur admin** (DOC-25 K62). Admin menambah, mengubah, atau menghapus level per jenis dokumen: penyetuju menurut role dan syaratnya. Level disimpan sebagai state dan transisi yang sudah ada, jadi mesinnya tidak berubah. Semua batas disimpan di levelnya (D-WF-07) | Level tetap di kode | Batas dan penyetuju dapat berubah tanpa developer; struktur tiap perusahaan berbeda | Disetujui pengguna (DOC-25 K73); diputuskan tim proyek 31 Des 2026 untuk admin saja (K98), terbuka untuk koreksi PM |
| D-WF-11 | **Pengaman tidak ikut diatur.** SoD (D-WF-05), satu orang satu level, log keputusan, dan versi alur (D-WF-06) berlaku untuk semua alur, termasuk buatan admin | Semua dapat diatur | Keluwesan tidak dipakai untuk melewati kontrol | **Usulan**, Perlu konfirmasi PM |
| D-WF-12 | **Penerbitan alur disetujui orang kedua.** Pengubah alur tidak dapat menerbitkannya sendiri. Finance Administrator mengubah, Finance Controller menyetujui (SOD-15). Alur bawaan disetujui sekaligus dalam satu paket di awal | Pengubah langsung menerbitkan | Mengubah alur sama dampaknya dengan mengubah batas wewenang | Disetujui pengguna (DOC-25 K73); diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi PM |
| D-WF-13 | **Penyetuju tambahan per dokumen dan persetujuan bersamaan** dibangun setelah go-live. Model datanya (§11) disiapkan sejak awal untuk beberapa tugas terbuka pada satu state dan tugas tambahan dari pengaju | Dibangun saat go-live, atau ditambahkan kemudian dengan mengubah tabel | Go-live tidak bertambah berat, dan tabel tidak dibongkar kemudian | **Diputuskan tim proyek 31 Des 2026** (DOC-25 K98), terbuka untuk koreksi PM dan Tech Lead |
| D-WF-14 | **Langkah wajib.** Pemeriksaan Accounting dan otorisasi Finance ditandai sistem. Admin tidak dapat menghapus, melewati, atau mengganti penyetujunya | Semua langkah dapat dihapus | Pengaturan tidak dapat membuka jalan uang keluar tanpa pemeriksaan | Diputuskan pengguna (29 Des 2026, DOC-25 K73) |

## 6. Aktor dan hak akses

| Aktor | Peran di modul workflow | Permission (baru ditandai *) |
|---|---|---|
| Finance Administrator (`FIN_ADMIN`) | Menyusun alur dan mengajukannya; mengelola master state dan aksi. Tidak dapat menyetujui perubahannya sendiri | `workflow.manage`*, `workflow.view`*; menggantikan `approval_rule.manage` |
| Finance Controller (`CONTROLLER`) | Menyetujui atau mengembalikan perubahan alur, termasuk alur default grup dan penonaktifannya (DOC-25 K73). Menggantikan Tenant Administrator, yang tidak memegang permission keuangan (SOD-04) | `workflow.approve`*, `workflow.view`* |
| Pengaju (ACCOUNTANT; FINANCE_OFFICER untuk Payment Entry dan Voucher Pengeluaran non-PO; PURCHASE_USER; PURCHASE_SUPERVISOR; SALES_USER; STOCK_USER; pemegang `direct_purchase.create` (DOC-18 §3.3); DBO sebagai staf) | Membuat dokumen dan menjalankan aksi Submit, Revise, Cancel | `*.create` dan `*.submit` modul terkait |
| Penyetuju dan pemeriksa: APPROVER (Finance Manager, scope PT); BU_APPROVER (DBO, scope BU/project, D-ORG-19, DOC-25 K77); ACCOUNTING_MANAGER (opname); PURCHASE_SUPERVISOR (PO tingkat 1); PURCHASE_MANAGER (PO tingkat 2, SPK, mengetahui belanja langsung dan Voucher Pengeluaran); SPK_APPROVER dan GROUP_DIRECTOR (SPK, scope Grup); PROJECT_MANAGER (MR project); DEPT_SUPERVISOR dan DEPT_MANAGER (MR HO dan non-PO jenis biaya, nama role usulan, DOC-25 K7, matriks di DOC-09 §3.3); SALES_MANAGER = Supervisor Lokasi (Sales Manager) (harga SO sampai batas; di atasnya dan batas kredit: DBO, DOC-25 K32); STOCK_MANAGER (verifikasi opname); ACCOUNTANT (verifikasi PI, Payment Entry, Voucher Pengeluaran) | Menjalankan aksi persetujuan, verifikasi, mengetahui, dan otorisasi dari Approval Inbox atau layar dokumen | `*.approve`, `*.verify`, `*.acknowledge`, `*.authorize`, `*.override` modul terkait |
| Penerima delegasi (P1) | Bertindak atas nama penyetuju selama periode delegasi | `workflow.delegate`* untuk pemberi delegasi |
| Auditor (`AUDITOR`) | Membaca definisi, versi, dan log keputusan | `workflow.view`* |
| Sistem | Menjalankan transisi otomatis (mis. persetujuan otomatis langkah DBO, Post otomatis voucher; dicatat `actor_type = AUTO`, §11.1), pengingat SLA, dan notifikasi | — |

`BU_HEAD` dan `PROJECT_FINANCE` hanya membaca laporan (DOC-09 §3.1) dan bukan penyetuju. DBO menyetujui lewat role `BU_APPROVER` pada BU/project yang dipegangnya (DOC-25 K77).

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

**Diubah 29 Des 2026 (DOC-25 K73; diputuskan tim proyek 31 Des 2026, K98, terbuka untuk koreksi PM):** versi baru terbit setelah disetujui orang kedua.

| Langkah | Pelaku | Hasil |
|---|---|---|
| 1. Buat versi baru dari alur yang berlaku atau dari template (§10) | FIN_ADMIN | Status DRAFT |
| 2. Ubah daftar langkah dan batas nilainya, lalu isi alasan | FIN_ADMIN | Sistem menyusun state dan transisi, termasuk jalur tolak, revisi, dan batal |
| 3. Pemeriksaan | Sistem | Error WF-VAL-005–007 dan 009–013 menahan pengajuan. WF-VAL-014 hanya peringatan |
| 4. Ajukan | FIN_ADMIN | Status PENDING_APPROVAL; isinya terkunci |
| 5. Setujui atau kembalikan | CONTROLLER, bukan pengaju (SOD-15) | Disetujui: versi baru ACTIVE dan versi lama SUPERSEDED, tetap melayani dokumen yang sudah berjalan. Dikembalikan: DRAFT dengan alasan |
| 6. Nonaktifkan | FIN_ADMIN mengajukan, CONTROLLER menyetujui | Tidak dipakai untuk dokumen baru; jenis dokumen wajib workflow tidak dapat diajukan (WF-VAL-001) |

Simulasi (FR-WF-024) menyusul setelah go-live.

## 8. Kebutuhan fungsional dan kriteria penerimaan

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-WF-001 | P0 | Definisi workflow per jenis dokumen: nama, jenis dokumen, scope (grup atau PT), state, transisi, notifikasi. Satu versi aktif per jenis dokumen per scope; urutan pencarian: override PT, lalu default grup. | Given workflow default grup untuk PO dan override untuk PT GYM, when PO PT GYM diajukan, then override yang dipakai; PO PT lain memakai default. |
| FR-WF-002 | P0 | Master state dan aksi: kode, nama resmi bahasa Inggris, label Indonesia, gaya warna; jenis aksi positif/negatif/netral; tanda alasan wajib. | Given state `PENDING_APPROVAL` berlabel "Menunggu Persetujuan", when bahasa antarmuka ID, then label ID tampil; log menyimpan kode state. |
| FR-WF-003 | P0 | Setiap state dipetakan ke status inti. Tepat satu state awal. State opsional tidak membuat tugas. | Given state Rejected opsional, when dokumen ditolak, then tidak ada tugas baru di Inbox dan pengaju dinotifikasi. |
| FR-WF-004 | P0 | Transisi: state asal, aksi, state tujuan, aktor (`actor_kind`: role, pembuat, permission, atau pemegang aksi state; §11.1), scope, syarat, prioritas, alasan wajib. | Given dua transisi Approve dari Pending Approval dengan syarat `grand_total` di bawah dan mulai Rp 5.000.000, when PO Rp 8.000.000 disetujui SPV, then state menjadi Pending Level 2 Approval (sejalan AC FR-PU-006). |
| FR-WF-005 | P0 | Syarat terstruktur. Field diambil dari daftar per jenis dokumen; nilai berupa angka di langkah itu, dan boleh berbeda per PT (D-WF-07). Operator: =, ≠, <, ≤, >, ≥, dalam daftar, kosong, terisi, dan "ada baris yang …" untuk baris dokumen (akun, akun turunan, dimensi). | Given syarat voucher "ada baris dengan akun turunan 6100", when voucher berisi akun 6110, then syarat terpenuhi. |
| FR-WF-006 | P0 | Validasi sebelum terbit: semua state terjangkau dari state awal; setiap state yang menunggu keputusan punya transisi keluar; tidak ada syarat tumpang tindih pada prioritas yang sama; role transisi memegang permission modul; field syarat dikenal; transisi sistem dan langkah wajib tidak diubah; tidak ada rentang nilai tanpa penyetuju. Langkah tanpa pemegang, atau dua langkah dipegang orang yang sama, hanya diperingatkan (DOC-25 K73). | Given state Pending Level 2 Approval tanpa transisi keluar, when Terbitkan, then ditolak WF-VAL-007. |
| FR-WF-007 | P0 | Versi: penerbitan membuat versi baru; dokumen yang sedang berjalan tetap di versi lama; versi yang sudah terbit tidak dapat diedit. | Given 5 PO di Pending Level 2 Approval pada v1, when v2 terbit tanpa state tersebut, then 5 PO tetap dapat diselesaikan dengan v1; PO baru memakai v2. |
| FR-WF-008 | P0 | Tombol aksi di layar dokumen adalah transisi yang tersedia bagi pengguna pada state saat ini (setelah cek role, scope, SoD). Tombol Save/Submit standar digantikan pada dokumen ber-workflow. | Given pembuat PO di Pending Approval yang juga memegang `purchase_order.approve`, when membuka PO, then tombol Approve tidak tampil (FD-09). |
| FR-WF-009 | P0 | Eksekusi aksi atomik bersama layanan domain (§7.2), dengan idempotency key per permintaan dan penguncian versi baris. | Given dua penyetuju menekan Approve bersamaan, then satu berhasil dan yang lain menerima WF-VAL-008 dengan state terbaru. |
| FR-WF-010 | P0 | SoD ditegakkan mesin (D-WF-05). Pengaju = pembuat instance workflow. | Given DBO (role BU_APPROVER pada Project C1) mengajukan Belanja Langsung jenis biaya pada Project C1, when SPV menyetujui tingkat 1, then langkah DBO (Pending Level 2 Approval, WFT-05) disetujui otomatis atas nama DBO pengaju dengan `actor_type = AUTO`, dan pembayarannya tetap melewati verifikasi dan otorisasi Voucher Pengeluaran (WFT-08) (OQ-FIN-34 ditutup 11 Des 2026); Given PM X membuat MR dan memegang `material_request.approve`, when X menyetujui, then ditolak ACC-VAL-013 (OPS-SOD-01).; Given pengganti DBO Project C1 mengajukan dokumen yang sama, when SPV menyetujui, then dokumennya menunggu DBO tetap (DOC-25 K87). |
| FR-WF-011 | P0 | Satu pengguna hanya satu keputusan persetujuan per dokumen (SOD-02, OPS-SOD-02). Yang dihitung hanya aksi positif yang ditandai keputusan persetujuan (Approve, Verify, Acknowledge, Authorize; §10.0); Reject dan Return tidak dihitung (**Usulan**). | Given user X menyetujui PO tingkat 1, when X membuka PO di tingkat 2, then tombol Approve tidak tampil. |
| FR-WF-012 | P0 | Scope penyetuju: PT dokumen, Project dokumen, BU induk project, atau Grup (role scope Grup seperti SPK_APPROVER dan GROUP_DIRECTOR). Pengguna memenuhi bila memegang role pada node tersebut atau node induknya. | Given DBO memegang BU_APPROVER dengan scope Project C1, when Belanja Langsung jenis biaya Project C2 menunggu langkah DBO (WFT-05), then dokumen itu tidak tampil di Inbox DBO tersebut, sedangkan dokumen yang sama dari Project C1 tampil. |
| FR-WF-013 | P0 | Tugas dibuat saat dokumen masuk state yang menunggu keputusan dan ditutup saat state berganti. Tugas dibuat untuk aktor transisi keluar yang syaratnya terpenuhi saat state dimasuki (mis. WFT-05 Pending Approval: PURCHASE_MANAGER untuk barang, SPV untuk jenis biaya). Approval Inbox (SCR-13) hanya membaca tugas terbuka. | Given MR, PO, dan voucher menunggu user Y, when Y membuka Approval Inbox, then ketiganya tampil dengan kolom FD-09 dan umur antrean. |
| FR-WF-014 | P0 | Log keputusan tidak dapat diubah: pelaku, role yang dipakai, atas nama (delegasi), aksi, state asal/tujuan, alasan, nilai field syarat saat keputusan, waktu, correlation ID. Riwayat menampilkan label role, mis. "Pengaju (Staf)" dan "Penyetuju (DBO)" (D-ORG-19). | Given PO Rp 8.000.000 disetujui SPV lalu Manager, when auditor membuka riwayat, then tampil dua baris keputusan, masing-masing dengan nilai `grand_total` dan batas yang dipakai. |
| FR-WF-015 | P0 | Transisi otomatis: aksi Submit dengan syarat "tidak perlu persetujuan" langsung ke state akhir ber-docstatus 1 atau APPROVED untuk voucher (FD-09 langkah 1, FIN-AS-23). | Given SO tanpa pengecualian harga dan `credit_check_result = OK`, when diajukan, then langsung Submitted (1) tanpa tugas di Inbox (WFT-06); Given tipe voucher dengan `requires_approval = Tidak`, when voucher diajukan, then langsung Approved tanpa tugas di Inbox (WFT-01). |
| FR-WF-016 | P1 | Update Field: state dapat mengisi kolom daftar putih (mis. `approved_by`, `approved_at`, `approval_level`) saat dimasuki. | Given state Approved mengisi `approved_by`, when disetujui, then kolom berisi penyetuju terakhir. |
| FR-WF-017 | P0 | Notifikasi sesuai §14. Email opsional per workflow, berisi tautan ke dokumen tanpa tombol keputusan (OQ-WF-05). | Given email aktif pada workflow PO, when PO masuk Pending Approval, then penyetuju menerima in-app dan email bertautan; aksi hanya dapat dilakukan setelah login. |
| FR-WF-018 | P0 | Badge state workflow di layar dan daftar dokumen; status turunan (BR-OPS-026) tetap tampil; daftar dapat difilter per state. | Given PO Approved dengan status turunan To Receive and Bill, when daftar PO dibuka, then kedua nilai tampil. |
| FR-WF-019 | P0 | Template default (§10) tersedia dan dapat disalin serta disesuaikan per PT: WFT-02, WFT-03, WFT-04, WFT-06, WFT-07, dan WFT-01. WFT-06 disiapkan setelah go-live (DOC-25 K35). WFT-05 ikut tersedia sejak `DEPT_SUPERVISOR` dan `DEPT_MANAGER` masuk matriks hak akses (29 Des 2026). WFT-08 wajib untuk go-live dan disiapkan bersama Voucher Pengeluaran, termasuk tingkat keduanya (DOC-25 K96). WFT-SPK belum dirancang (OQ-WF-10). WFT-09 sampai WFT-16 (properti, RAB, saldo awal) disiapkan untuk go-live (DOC-25 K50). | Given PT baru diinisiasi dari template (FD-23), when setup selesai, then PT memakai workflow default grup tanpa konfigurasi tambahan. |
| FR-WF-020 | P1 | Delegasi: penyetuju menunjuk penerima delegasi untuk periode dan jenis dokumen tertentu. SoD berlaku pada penerima delegasi; log mencatat "atas nama". | Given A mendelegasikan PO ke B selama cuti, when B menyetujui PO buatan B sendiri, then ditolak ACC-VAL-013. |
| FR-WF-021 | P1 | SLA per state: pengingat ke pemegang tugas dan eskalasi notifikasi ke role yang ditentukan. Tidak ada persetujuan otomatis karena lewat waktu. | Given SLA 2 jam, when tugas belum diputuskan setelah 2 jam, then pengingat terkirim dan dokumen tetap menunggu keputusan. |
| FR-WF-022 | P1 | Aksi massal di Approval Inbox: pilih banyak item dengan aksi sama; setiap item diperiksa sendiri (hak, SoD, syarat, layanan domain) dan hasil ditampilkan per item. | Given 20 item dipilih dan 1 item milik penyetuju sendiri, when Approve massal, then 19 disetujui dan 1 ditolak ACC-VAL-013. |
| FR-WF-023 | P1 | Recall: pengaju menarik kembali dokumen ke Draft sebelum ada keputusan pertama (FDD-04 P1). | Given voucher Pending Approval belum diputuskan, when pengaju menekan Recall, then voucher kembali ke Draft dan tugas ditutup. |
| FR-WF-024 | P1 | Simulasi: isi nilai field atau pilih dokumen contoh; sistem menampilkan jalur state dan role penyetuju tanpa mengubah data. | Given simulasi PO Rp 8.000.000, then tampil jalur Pending Approval (SPV) → Pending Level 2 Approval (Manager) → Approved beserta role-nya. |
| FR-WF-025 | P1 | Laporan: dokumen per state, umur antrean, waktu persetujuan per jenis dokumen dan penyetuju, penolakan dan alasannya. | Given filter PT dan bulan, then laporan menampilkan rata-rata waktu persetujuan per jenis dokumen. |
| FR-WF-026 | P2 | Editor visual seret-lepas (setara Workflow Builder Frappe). | — |
| FR-WF-027 | P0 (DOC-25 K62, K73; diputuskan tim proyek 31 Des 2026, K98) | Tampilan sederhana di SCR-59: daftar level berisi urutan, siapa, dan kapan dipakai, dengan tombol tambah level. Sistem menyusun state dan transisinya. Batas nilai tiap level hanya diubah di sini. Editor tabel state dan transisi, untuk alur yang tidak dapat ditulis sebagai daftar level, menyusul setelah go-live. | Given alur PO dua level, when admin menambah level 3 "Direktur" dengan syarat nilai ≥ Rp 100.000.000 (angka contoh) dan alurnya terbit, then PO baru Rp 120.000.000 melewati tiga level, dan PO Rp 80.000.000 tetap dua level. |
| FR-WF-028 | P0 (DOC-25 K62, K73; diputuskan tim proyek 31 Des 2026, K98) | Versi alur baru berlaku setelah disetujui orang kedua (D-WF-12). Penyetuju melihat perbedaan dengan versi yang berlaku. | Given Finance Administrator mengubah alur PO, when ia mencoba menerbitkannya sendiri, then ditolak; when Finance Controller menyetujui, then versi baru berlaku untuk PO berikutnya. |
| FR-WF-029 | P0 (DOC-25 K62, K73, K98) | Bila tidak ada pemegang role suatu level pada scope dokumen, atau satu-satunya pemegangnya adalah pengaju, level itu dilewati ke level berikutnya dan tercatat di riwayat. Bila tidak ada level berikutnya, dokumen tidak dapat diajukan dan admin diberi tahu. **Langkah wajib tidak dilewati:** dokumen menunggu dan admin diberi tahu (D-WF-14). Pengecualian DBO (BR-WF-05) tidak berubah. **Pengajuan milik pengganti tidak dilewati:** bila ia satu-satunya pemegang langkah itu, dokumen menunggu dan admin diberi tahu (DOC-25 K87, **Usulan**). | Given lokasi tanpa Supervisor, when staf mengajukan non-PO jenis biaya, then dokumen langsung menunggu DBO dan riwayat mencatat level 1 dilewati. Given tidak ada pemegang verifikasi Accounting, when Voucher Pengeluaran diajukan, then voucher menunggu di langkah itu dan Finance Administrator diberi tahu. |
| FR-WF-030 | P1 (**Usulan**, DOC-25 K62) | Pengaju menambah penyetuju pada satu dokumen. Level wajib tidak dapat dikurangi atau dilewati. | Given PO dua level, when pengaju menambah Direktur, then PO baru Approved setelah kedua level wajib dan Direktur menyetujui. |
| FR-WF-031 | P1 (**Usulan**, DOC-25 K62) | Persetujuan bersamaan: beberapa penyetuju memutuskan pada satu level, dan dokumen lanjut setelah semuanya menyetujui (OQ-WF-10). | Given satu level berisi dua penyetuju, when baru satu yang menyetujui, then dokumen tetap menunggu di level itu. |

## 9. Aturan bisnis

| ID | Aturan |
|---|---|
| BR-WF-01 | Satu jenis dokumen hanya punya satu workflow aktif per scope. Urutan pencarian: override PT, lalu default grup. Jenis dokumen bertanda wajib workflow tidak dapat diajukan bila tidak ada workflow aktif (WF-VAL-001). |
| BR-WF-02 | Workflow dipilih saat aksi pertama dan disimpan di instance; versinya tidak berubah sampai dokumen selesai (D-WF-06). |
| BR-WF-03 | State yang menunggu keputusan mengunci isi dokumen, kecuali komentar dan lampiran (D-WF-08). |
| BR-WF-04 | Aksi bertipe negatif (Reject, Return) wajib alasan (ACC-VAL-022). |
| BR-WF-05 | SoD (FSD §3.4) diperiksa pada setiap transisi yang ditandai sebagai keputusan persetujuan. Pengecualian DBO (OQ-FIN-34 ditutup 11 Des 2026): bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis saat dokumen masuk state langkah DBO, dicatat dengan `actor_type = AUTO` atas nama DBO pengaju (§11.1); selain itu mesin memblokir. Pengecualian DBO **tidak berlaku** untuk persetujuan proyek, perubahan harga, pembatalan, addendum, dan RAB (SOD-11, SOD-12, SOD-13); jenis dokumen yang dikecualikan ditetapkan sistem, bukan definisi workflow (DOC-25 K50). Pengecualian ini hanya untuk pemegang tetap. Pengganti sementara (`substitute_for_user_id` terisi) tidak mendapatnya, sehingga pengajuannya menunggu pemegang tetap atau pemegang lain (DOC-25 K87). |
| BR-WF-06 | Satu pengguna hanya satu keputusan persetujuan per dokumen (SOD-02, OPS-SOD-02). |
| BR-WF-07 | Transisi yang mengubah status inti selalu lewat layanan domain. Kegagalan domain membatalkan transisi (D-WF-02). |
| BR-WF-08 | Syarat dievaluasi saat aksi dijalankan, terhadap nilai dokumen dan batas di **versi alur dokumen itu**, bukan batas terbaru (diubah 29 Des 2026, DOC-25 K73). Nilai dan batas yang dipakai disimpan di log. |
| BR-WF-09 | Pembatalan dokumen Submitted hanya lewat Request Cancel oleh pembuat dengan alasan, lalu Approve Cancel oleh penyetuju terakhir dokumen itu (17 Des 2026, DOC-25 K9). Untuk Voucher Pengeluaran, yang memutuskan adalah **pemegang hak** di tingkat terakhir yang dilewati, bukan harus orang yang sama (31 Des 2026, DOC-25 K96); pembalikan stok/GL dijalankan layanan domain. Dokumen CANCELLED tidak dapat kembali (DR-OPS-006). Voucher POSTED tidak dibatalkan; koreksinya lewat reversal (FD-11). |
| BR-WF-10 | Perubahan definisi, penerbitan, dan penonaktifan tercatat di audit trail beserta isi sebelum dan sesudah. |
| BR-WF-11 | Service account dan sesi dukungan tidak dapat menjalankan transisi persetujuan (SOD-05, SOD-06). |
| BR-WF-12 | Transisi bertanda sistem (mis. Post pada voucher) selalu ada dan tidak dapat diubah atau dihapus dari definisi (WF-VAL-011). |
| BR-WF-13 | Langkah wajib tidak dapat dihapus, dilewati, atau diganti penyetujunya dari SCR-59 (D-WF-14, DOC-25 K73). Bila pemegangnya kosong, dokumen menunggu di langkah itu. |

## 10. Template workflow default

Kode CFG di kolom Syarat menunjuk **isian awal** batas pada langkah itu. Setelah alur terbit, batasnya dibaca dari versi alur dan diubah di SCR-59 (D-WF-07, DOC-25 K73).

### 10.0 Katalog state dan aksi (seed master)

Isi awal WORKFLOW_STATE_MASTER dan WORKFLOW_ACTION_MASTER (§11.1) untuk semua template di §10. Kolom Docstatus adalah pemetaan default untuk dokumen operasional; pemetaan per workflow tetap disimpan di `WORKFLOW_STATE.core_status`. Voucher (WFT-01) memakai status inti voucher (DOC-06 §7.1). Kode, gaya warna, dan label Indonesia di katalog ini berstatus **Usulan** sampai disetujui bersama dokumen ini.

**State**

| Kode | Nama resmi (EN) | Label ID | Docstatus | Gaya | Dipakai di |
|---|---|---|---|---|---|
| `DRAFT` | Draft | Draf | 0 (voucher: DRAFT) | NEUTRAL | Semua |
| `PENDING_APPROVAL` | Pending Approval | Menunggu Persetujuan | 0 (voucher: SUBMITTED) | WARNING | WFT-01, 02, 03, 05, 07, 08, 09–11, 13–16 |
| `PENDING_LEVEL_2_APPROVAL` | Pending Level 2 Approval | Menunggu Persetujuan Tingkat 2 | 0 (voucher: SUBMITTED) | WARNING | WFT-01, 03, 05, 06, 07, 08, 13 |
| `PENDING_VERIFICATION` | Pending Verification | Menunggu Verifikasi | 0 (voucher: SUBMITTED) | WARNING | WFT-01, 04, 07, 08, 12 |
| `VERIFIED` | Verified | Terverifikasi | 1 | SUCCESS | WFT-04, 12 |
| `PENDING_ACKNOWLEDGEMENT` | Pending Acknowledgement | Menunggu Diketahui | 0 | WARNING | WFT-08 |
| `PENDING_PRICE_APPROVAL` | Pending Price Approval | Menunggu Persetujuan Harga | 0 | WARNING | WFT-06 |
| `PENDING_CREDIT_APPROVAL` | Pending Credit Approval | Menunggu Persetujuan Kredit | 0 | WARNING | WFT-06 |
| `SUBMITTED` | Submitted | Disahkan | 1 | SUCCESS | WFT-06 |
| `APPROVED` | Approved | Disetujui | 1 (voucher: APPROVED) | SUCCESS | WFT-01, 02, 03, 05, 07, 08, 09–11, 13–16 |
| `POSTED` | Posted | Diposting | voucher: POSTED | SUCCESS | WFT-01; `is_system = Ya` |
| `REJECTED` | Rejected | Ditolak | 0 (voucher: REJECTED); opsional | DANGER | WFT-01, 02, 03, 05, 06, 08, 09–11, 13–16 |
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
| `APPROVE` | Approve | Setujui | POSITIVE | Ya | Tidak | WFT-01, 02, 03, 05, 06, 07, 09–11, 13–16; ilustrasi §10.10 |
| `REJECT` | Reject | Tolak | NEGATIVE | Ya | Ya | WFT-01, 02, 03, 05, 06, 08, 09–11, 13–16; ilustrasi §10.10 |
| `REVISE` | Revise | Revisi | NEUTRAL | Tidak | Tidak | Template yang punya state Rejected |
| `CANCEL` | Cancel | Batalkan | NEUTRAL | Tidak | Tidak | Semua, dari Draft atau Rejected |
| `REQUEST_CANCEL` | Request Cancel | Ajukan Pembatalan | NEUTRAL | Tidak | Ya | Dokumen operasional berstatus Approved (17 Des 2026, DOC-25 K9) |
| `APPROVE_CANCEL` | Approve Cancel | Setujui Pembatalan | NEGATIVE | Ya | Tidak | State Pending Cancellation |
| `REJECT_CANCEL` | Reject Cancel | Tolak Pembatalan | NEUTRAL | Ya | Ya | State Pending Cancellation |
| `VERIFY` | Verify | Verifikasi | POSITIVE | Ya | Tidak | WFT-01, 04, 07, 08, 12; ilustrasi §10.10 |
| `RETURN` | Return | Kembalikan | NEGATIVE | Ya | Ya | WFT-01, 04, 07, 08, 12; ilustrasi §10.10 |
| `ACKNOWLEDGE` | Acknowledge | Mengetahui | POSITIVE | Ya | Tidak | WFT-08 |
| `AUTHORIZE` | Authorize | Otorisasi | POSITIVE | Ya | Tidak | WFT-08 |
| `POST` | Post | Posting | NEUTRAL | Tidak | Tidak | WFT-01; transisi sistem (BR-WF-12) |
| `RECALL` | Recall | Tarik Kembali | NEUTRAL | Tidak | Tidak | Semua (P1, FR-WF-023); transisinya ditambahkan ke template saat P1 dibangun |

Reject dan Return ditandai keputusan persetujuan agar SoD tetap diperiksa pada pelakunya, tetapi tidak dihitung untuk FR-WF-011. `reason_required` pada aksi adalah nilai default; transisi dapat menimpanya (`WORKFLOW_TRANSITION.reason_required`).

**Aturan penamaan state ber-docstatus 1 (dokumen operasional)**

1. Di tingkat status inti, docstatus 1 tetap bernama Submitted (BR-OPS-026, pola ERPNext). Nama state workflow adalah label proses dan tampil sebagai badge di samping status turunan (FR-WF-018).
2. Setiap workflow dokumen operasional punya tepat satu state sukses ber-docstatus 1.
3. Nama state itu ditentukan oleh jalur menuju docstatus 1:
   - `APPROVED` bila setiap jalur melewati minimal satu aksi Approve, Acknowledge, atau Authorize: WFT-02, WFT-03, WFT-05, WFT-07, WFT-08, WFT-09–WFT-11, WFT-13–WFT-16.
   - `VERIFIED` bila dokumen disahkan oleh aksi Verify tanpa aksi persetujuan: WFT-04, WFT-12.
   - `SUBMITTED` bila ada jalur yang mencapai docstatus 1 tanpa keputusan apa pun: WFT-06 (SO tanpa pengecualian harga dan kredit).
4. Voucher (WFT-01) tidak memakai aturan ini; nama state mengikuti status inti voucher (DOC-06 §7.1).

### 10.1 Inventaris dokumen berpersetujuan

| Jenis dokumen | Dasar persetujuan | Template | Status |
|---|---|---|---|
| Voucher semua tipe, termasuk Payment Entry dan REVERSAL | FD-09, FR-017/018/022, R-11.3 | WFT-01 | Baseline |
| Material Request | FR-PU-002, OPS-SOD-01 | WFT-02 | Baseline; HO: SPV lalu Manager departemen (17 Des 2026) |
| Purchase Order | FR-PU-006, OPS-SOD-02 | WFT-03 | Baseline; dua tingkat: SPV, Kepala Procurement (≥ CFG-PU10) (diubah 15 Des 2026) |
| SPK | FR-PU-024, OPS-SOD-10 | WFT-SPK (belum dirancang; setelah go-live, DOC-25 K66) | Usulan: Kepala Procurement + Manager Finance (Bu Meta); + Pak Gun bila ≥ CFG-PU07. **Urutannya menunggu Procurement.** Bahan pembanding, belum untuk dibangun: PURCHASE_MANAGER → SPK_APPROVER (scope Grup) → GROUP_DIRECTOR (scope Grup) bila ≥ CFG-PU07 (**Asumsi** A-WF-04, OQ-WF-10) |
| Voucher Pengeluaran | FR-PU-021, OPS-SOD-09, BR-OPS-031 | WFT-08 | Dirancang 16 Des 2026, layarnya disetujui 31 Des 2026 (DOC-25 K96): diketahui Kepala Procurement → verifikasi Accounting → otorisasi Finance → Finance Controller bila mencapai batas; pembagian antar-PT otomatis |
| Purchase Invoice (verifikasi) | FR-PU-010, OPS-SOD-03 | WFT-04 | Baseline |
| Belanja Langsung / non-PO | FR-PU-012, FR-PU-031, OPS-SOD-04 | WFT-05 | Baseline; diubah 16 Des 2026 (barang: Kepala Procurement; jenis biaya: SPV lalu DBO, atau SPV lalu Manager departemen untuk HO, DOC-25 K4, K7) |
| Sales Order (harga dan batas kredit) | FR-SL-004, FR-SL-005, OPS-SOD-06/07 | WFT-06 | Setelah go-live (DOC-25 K35) |
| Stock Reconciliation (termasuk Opening) | FR-ST-009, FR-MD-006, OPS-SOD-05 | WFT-07 | Baseline; diubah 16 Des 2026 (verifikasi kepala gudang, persetujuan Manager Accounting) |
| Stock Entry | BR-OPS-026 memuat status "Menunggu Persetujuan"; FSD §3.1 menyebut STOCK_MANAGER untuk transfer antar-PT dan transaksi mundur tanggal | — | **Tidak memakai persetujuan** (28 Des 2026, DOC-25 K50; pengaturan U-05, dapat dinyalakan kemudian) |
| Persetujuan proyek (PROJECT_SALES_APPROVAL) | DOC-25 K36, SOD-11 | WFT-09 | Go-live (28 Des 2026, K50) |
| Perubahan harga, tahan, dan lepas unit (UNIT_CHANGE_REQUEST) | DOC-25 K39, SOD-12 | WFT-10 | Go-live (K50) |
| Diskon unit (PROPERTY_SALE) | DOC-25 K31, K40, K56, K82 | WFT-11 | Go-live (K50) |
| Pengajuan PPJB (PROPERTY_SALE) | DOC-25 K36, K37, CFG-P08 | WFT-12 | Go-live (K50) |
| Pembatalan unit (SALE_CANCELLATION) | DOC-25 K33, DR-OPS-042 | WFT-13 | Go-live (K50) |
| Addendum setelah PPJB, serta ganti nama dan pindah unit sejak booking (SALE_ADDENDUM) | DOC-25 K50, K86, SOD-13 | WFT-14 | Go-live (K50) |
| RAB dan revisinya (BUDGET_VERSION) | DOC-25 K47, SOD-13 | WFT-15 | Go-live (K50); penyetuju diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi DBO |
| Saldo awal (OPENING_BALANCE_IMPORT) dan biaya awal unit (UNIT_OPENING_COST) | FD-13, SOD-03, DOC-25 K46, K49 | WFT-16 | Go-live (K50) |
| Draft pelanggan/pemasok baru | FR-MD-009 (P1) | — | P1 |
| Payment Request | BREQ-027 (usulan DOC-23) | Ilustrasi §10.10 | Menunggu BREQ-027, OQ-FIN-08, OQ-FIN-10 |
| Perubahan lahan/unit | BREQ-030 (usulan DOC-23) | — | Menunggu BREQ-030 |

Notasi tabel di bawah: nama state dalam bahasa Inggris resmi dengan label Indonesia; kolom Scope default "PT" (Company dokumen). "Pembuat" berarti pengguna yang membuat dokumen. Isi kolom Role / permission dipetakan ke `actor_kind` (§11.1): nama role → ROLE; "Pembuat", "Pembelanja", "Penginput", "Penghitung" → INITIATOR; "Pemegang `…`" atau permission tanpa role → PERMISSION; "Sama dengan Approve/Verify" dan "Pemegang aksi pada state tersebut" → STATE_HOLDER.

### 10.2 WFT-01 Voucher (per tipe voucher) — pengganti aturan FD-09

Isian awal ambang diambil dari CFG-H01 (matriks limit), jumlah tingkat dari CFG-H02, dan role penyetuju dari CFG-H03 (default APPROVER). Tipe voucher yang tidak memerlukan persetujuan juga ditandai di alur ini (DOC-25 K73). Nilai go-live: 1 tingkat; 2 tingkat untuk nominal besar.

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
| Pending Approval | Approve | Approved | APPROVER (`voucher.approve`) | Nilai di bawah batas CFG-H01, atau batasnya kosong |
| Pending Approval | Approve | Pending Level 2 Approval | APPROVER | Nilai ≥ batas CFG-H01 (usulan Rp 50.000.000, DOC-25 K67); nilai tepat ikut naik |
| Pending Level 2 Approval | Approve | Approved | CONTROLLER / Finance Controller (`voucher.approve`, CFG-H03), bukan penyetuju tingkat 1 (BR-WF-06) | — |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Draft | Submit | Pending Verification | Pembuat (`payment_entry.submit`) | Payment Entry `PAY` tanpa PI terverifikasi **dan tanpa Voucher Pengeluaran yang sudah diotorisasi** (FSD R-33.7; DOC-25 K6); menggantikan dua transisi Submit di atas |
| Pending Verification | Verify | Pending Approval, atau Approved bila `requires_approval = Tidak` | ACCOUNTANT (`payment_entry.verify`), bukan pembuat (SOD-10) | — |
| Pending Verification | Return | Draft | Sama dengan Verify | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat atau `voucher.cancel_any` | — |
| Approved | Post | Posted | `voucher.post`, atau sistem bila `auto_post_after_approval = Ya` (FDD-01) | Transisi sistem; layanan posting FD-10 |

Tahap **Pending Verification** adalah usulan pemodelan untuk FSD R-33.7, **Perlu konfirmasi**.

**Nilai yang dibandingkan dengan batas (DOC-25 K67, K98).** Jurnal manual memakai total debit. Pengembalian uang pelanggan memakai total yang dikembalikan untuk satu pembatalan (**Usulan**), jadi pengembalian Rp 60.000.000 yang dibayar dua kali Rp 30.000.000 tetap naik ke tingkat 2.

Status REVERSED tetap diatur FD-11: voucher reversal punya workflow sendiri sesuai tipe REVERSAL (R-11.3). Kondisi tambahan per akun atau dimensi (CFG-H04) dapat ditulis sebagai syarat "ada baris dengan akun …".

### 10.3 WFT-02 Material Request

| Dari | Aksi | Ke | Role / permission | Scope | Syarat |
|---|---|---|---|---|---|
| Draft | Submit | Pending Approval (0) | Pembuat (`material_request.create`) | PT | Semua Purchase Request material dan SPK, tanpa ambang (diubah 15 Des 2026, DOC-26) |
| Pending Approval | Approve | Approved (1) | PROJECT_MANAGER (`material_request.approve`), bukan pembuat (OPS-SOD-01) | PT; Project | Purchase Request BU/project |
| Pending Approval | Approve | Pending Level 2 Approval (0) | DEPT_SUPERVISOR (`material_request.approve`), bukan pembuat | PT; Cost Center | Purchase Request departemen HO (17 Des 2026, DOC-25 K7) |
| Pending Level 2 Approval | Approve | Approved (1) | DEPT_MANAGER (`material_request.approve`); bila Manager sendiri yang mengajukan, langkah ini disetujui otomatis seperti DBO (**Usulan**), tetapi tidak untuk penggantinya (K87) | PT; Cost Center | — |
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

Rute mengikuti DOC-25 B6 dan K4 (diubah 16 Des 2026, TA-14): barang → Kepala Procurement; jenis biaya → SPV → DBO, standar sementara mengikuti alur departemen lain. Syarat memakai field `expense_kind` (Barang / Jenis Biaya). Langkah DBO memakai role `BU_APPROVER` dengan `scope_basis` PROJECT atau BU dokumen (D-ORG-19, D-WF-04; role sendiri sejak DOC-25 K77, DOC-09 §3.1); pengajuan oleh DBO sendiri disetujui otomatis pada langkah DBO (`actor_type = AUTO`, BR-WF-05). WF-VAL-006 juga memblokir langkah DBO kecuali `BU_APPROVER` memegang `direct_purchase.approve`; hak ini ada di DOC-18 §3.3. Penyetuju SPV = `DEPT_SUPERVISOR`, atau PM untuk pengajuan project. Pengajuan HO memakai project penampung "Umum – PT x" (D-ORG-09) sehingga tidak punya DBO; tingkat 2-nya `DEPT_MANAGER` departemen pengaju (17 Des 2026, DOC-25 K7; cara mengenali pengajuan HO = **Usulan**).

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Approval (0) | Pembelanja (`direct_purchase.create`) | Layanan domain: barang/material di atas CFG-PU02 wajib beralasan bila sudah dibayar (OPS-VAL-080), dan ditolak bila sumber dananya transfer (OPS-VAL-023); jenis biaya peringatan CFG-PU13 (OPS-VAL-045); kontrak + periode (OPS-VAL-046); foto nota wajib |
| Pending Approval | Approve | Approved (1), stok bertambah | PURCHASE_MANAGER / Kepala Procurement (`direct_purchase.approve`, "mengetahui"), bukan pembelanja (OPS-SOD-04) | `expense_kind = Barang`. Tugasnya menampilkan tanda "di atas batas PO" dan alasannya (DOC-25 K85) |
| Pending Approval | Approve | Pending Level 2 Approval (0) | SPV pengaju = DEPT_SUPERVISOR, atau PROJECT_MANAGER untuk pengajuan project (`direct_purchase.approve`), bukan pembelanja | `expense_kind = Jenis Biaya` |
| Pending Level 2 Approval | Approve | Approved (1) | DBO = BU_APPROVER (`direct_purchase.approve`) dengan `scope_basis` PROJECT atau BU dokumen (D-ORG-19); berbeda dari penyetuju tingkat 1 (FR-WF-011). Bila pembelanja adalah DBO pada scope itu, langkah ini disetujui otomatis (BR-WF-05), kecuali ia pengganti (K87) | Pengajuan BU/project |
| Pending Level 2 Approval | Approve | Approved (1) | DEPT_MANAGER departemen pengaju (`direct_purchase.approve`), berbeda dari penyetuju tingkat 1 | Pengajuan HO (17 Des 2026, DOC-25 K7) |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pembelanja | — |
| Draft, Rejected | Cancel | Cancelled | Pembelanja | — |

Setelah Approved, penggantian uang pribadi atau isi ulang kas kecil dibayar lewat Voucher Pengeluaran (WFT-08): verifikasi Accounting dan otorisasi Finance. Versi sebelumnya memakai APPROVER sebagai penyetuju tunggal; diselaraskan dengan FR-PU-012 (Kepala Procurement untuk barang) dan DOC-25 K4 serta TA-14 (jenis biaya: SPV lalu DBO).

### 10.7 WFT-06 Sales Order (pengecualian harga dan batas kredit)

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** WFT-06 tidak disiapkan untuk go-live. Persetujuan diskon dan pembatalan unit properti (K31, K33) bukan bagian template ini. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

Diubah 26 Des 2026 (DOC-25 K32): **Supervisor Lokasi** (role `SALES_MANAGER`, dulu Sales Manager) lalu **DBO** (role `BU_APPROVER`), keduanya dengan `scope_basis` PROJECT atau BU dokumen. Field syarat dihitung layanan domain:

- `price_exception`: TIDAK, SAMPAI_BATAS, atau DI_ATAS_BATAS, dibandingkan dengan CFG-SL08. Bila CFG-SL08 kosong, nilainya SAMPAI_BATAS dan DBO menerima pemberitahuan setelah SO disahkan.
- `direct_to_dbo`: Ya bila pembuat SO adalah Supervisor Lokasi, atau lokasinya belum punya Supervisor.
- `credit_check_result`: OK, WARNED, atau BLOCKED sesuai CFG-SL03.

Tidak ada yang menyetujui SO buatannya sendiri, sama seperti PO. Karena itu persetujuan otomatis DBO (BR-WF-05) **tidak berlaku** di WFT-06: SO buatan DBO yang butuh persetujuan diputuskan pemegang `BU_APPROVER` lain pada project atau node induknya. Bila Supervisor sudah memutuskan harga dan kreditnya diblokir, SO lanjut ke DBO. Bila sudah di langkah DBO, harga dan kredit diputuskan sekaligus, karena satu pengguna hanya boleh memberi satu keputusan per dokumen (FR-WF-011).

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Submitted (1) | Pembuat (`sales_order.submit`) | `price_exception = TIDAK` dan `credit_check_result ≠ BLOCKED` |
| Draft | Submit | Pending Price Approval (0) | Pembuat | `price_exception ≠ TIDAK` dan `direct_to_dbo = Tidak` |
| Draft | Submit | Pending Level 2 Approval (0) | Pembuat | `price_exception ≠ TIDAK` dan `direct_to_dbo = Ya` |
| Draft | Submit | Pending Credit Approval (0) | Pembuat | `price_exception = TIDAK` dan `credit_check_result = BLOCKED` |
| Pending Price Approval | Approve | Submitted (1) | SALES_MANAGER (`price.override`), bukan pembuat (OPS-SOD-06) | `price_exception = SAMPAI_BATAS` dan `credit_check_result ≠ BLOCKED` |
| Pending Price Approval | Approve | Pending Credit Approval | SALES_MANAGER | `price_exception = SAMPAI_BATAS` dan `credit_check_result = BLOCKED` |
| Pending Price Approval | Approve | Pending Level 2 Approval | SALES_MANAGER | `price_exception = DI_ATAS_BATAS` |
| Pending Level 2 Approval | Approve | Submitted (1) | DBO = BU_APPROVER (`price.override`, dan `credit_limit.override` bila kredit diblokir), bukan pembuat dan bukan penyetuju tingkat 1 | — |
| Pending Credit Approval | Approve | Submitted (1) | DBO = BU_APPROVER (`credit_limit.override`), bukan pembuat (OPS-SOD-07) | — |
| Pending Price Approval, Pending Level 2 Approval, Pending Credit Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |

### 10.8 WFT-07 Stock Reconciliation (opname dan saldo awal stok; diubah 16 Des 2026)

Petugas gudang menghitung → kepala gudang memverifikasi tanpa posting → Manager Accounting menyetujui dan memposting → eskalasi ke Finance Controller (`CONTROLLER`) bila selisih > CFG-ST08 (DOC-25 A10, TA-07b, K77; tanpa Direksi, K98). Opening (saldo awal stok) tidak melewati verifikasi gudang. Docstatus 1 diberi nama state Approved (aturan §10.0); di tingkat status inti tetap Submitted.

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Verification (0) | Penghitung (`stock_reconciliation.create`) | Jenis Opname. Layanan domain: alasan wajib bila ada selisih |
| Draft | Submit | Pending Approval (0) | Pembuat (`stock_reconciliation.create`) | Jenis Opening |
| Pending Verification | Verify | Pending Approval (0); belum ada SLE dan GL | STOCK_MANAGER / kepala gudang (`stock_reconciliation.verify`), bukan penghitung (OPS-SOD-05) | — |
| Pending Verification | Return | Draft (hitung ulang) | Sama dengan Verify | Alasan wajib |
| Pending Approval | Approve | Approved (1), SLE dan GL dibuat | ACCOUNTING_MANAGER / Manager Accounting (`stock_reconciliation.approve`), bukan penghitung dan bukan verifikator (OPS-SOD-05) | Selisih ≤ CFG-ST08, atau CFG-ST08 belum diisi |
| Pending Approval | Approve | Pending Level 2 Approval (0) | ACCOUNTING_MANAGER | Selisih > CFG-ST08 |
| Pending Level 2 Approval | Approve | Approved (1), SLE dan GL dibuat | CONTROLLER (`stock_reconciliation.approve`, DOC-25 A10, K77); bukan penghitung (OPS-SOD-05), bukan verifikator, dan bukan penyetuju tingkat 1 (FR-WF-011) | — |
| Pending Level 2 Approval | Return | Draft (hitung ulang) | CONTROLLER | Alasan wajib |
| Pending Approval | Return | Draft (hitung ulang) | Sama dengan Approve | Alasan wajib |
| Draft | Cancel | Cancelled | Penghitung | — |

### 10.9 WFT-08 Voucher Pengeluaran (16 Des 2026, dilengkapi 31 Des 2026)

Dasar: FR-PU-021, BR-OPS-031 (diputuskan 16 Des 2026, DOC-25 TA-08), OPS-SOD-09. Voucher bersumber PO/SPK melewati "diketahui" Kepala Procurement. Voucher pengganti Belanja Langsung/non-PO yang sudah Approved di WFT-05 langsung ke verifikasi Accounting, karena sudah disetujui di Belanja Langsung (jenis biaya: DOC-25 B6, K4; barang: **Usulan**). **Pengecualian:** jenis biaya bertanda "diketahui Procurement", misalnya kontraktor, tetap melewati Kepala Procurement (DOC-25 K66, K96). Semua langkah ber-scope PT (`scope_basis = COMPANY`), sehingga DBO tidak ikut mengotorisasi. State khusus: **Pending Acknowledgement** (Menunggu Diketahui). Aksi khusus: Acknowledge, Authorize.

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Acknowledgement (0) | Staf Procurement (`disbursement_voucher.create`) | Sumber PO/SPK. Layanan domain: PO/SPK sudah approved (OPS-SOD-09), bukti yang harus ada saat diajukan lengkap dan bagian yang dipindah ≤ nilai biaya di tagihan (OPS-VAL-042, DOC-25 K94), termin SPK ≤ progres (OPS-VAL-044), item STOCK tidak dialokasikan ke PT lain (OPS-VAL-047) |
| Draft | Submit | Pending Verification (0) | Finance, termasuk Finance cabang di bawah HO (`FINANCE_OFFICER`, `disbursement_voucher.create`; DOC-25 K3) | Sumber Belanja Langsung/non-PO berstatus Approved, tanpa jenis biaya bertanda "diketahui Procurement". Bila ada, langkah berikutnya Pending Acknowledgement |
| Pending Acknowledgement | Acknowledge | Pending Verification (0) | PURCHASE_MANAGER / Kepala Procurement (`disbursement_voucher.acknowledge`), bukan pembuat | — |
| Pending Verification | Verify | Pending Approval (0) | ACCOUNTANT (`disbursement_voucher.verify`), bukan pembuat atau yang mengetahui | — |
| Pending Approval | Authorize | Approved (1); jurnal per PT dan pasangan antar-PT dibuat | APPROVER / Finance (`disbursement_voucher.authorize`), berbeda dari semua pelaku sebelumnya (OPS-SOD-09) | Nilai tagihan penuh termasuk PPN di bawah batas CFG-H01, atau batasnya kosong. Layanan domain: pecah alokasi per PT (BR-OPS-031) |
| Pending Approval | Authorize | Pending Level 2 Approval (0) | APPROVER / Finance, berbeda dari semua pelaku sebelumnya | Nilai tagihan mencapai batas CFG-H01; nilai tepat ikut naik (DOC-25 K67) |
| Pending Level 2 Approval | Authorize | Approved (1); jurnal dibuat di sini | CONTROLLER / Finance Controller, berbeda dari semua pelaku sebelumnya | Sama dengan otorisasi tingkat 1 |
| Pending Acknowledgement, Pending Verification, Pending Approval, Pending Level 2 Approval | Return | Draft | Pemegang aksi pada state tersebut | Alasan wajib |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Pemegang Authorize di state itu | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |
| Approved | Request Cancel | Pending Cancellation (1) | Pembuat | Alasan wajib; belum ada Payment Entry aktif |
| Pending Cancellation | Approve Cancel / Reject Cancel | Cancelled (2) / Approved | Pemegang hak Authorize di tingkat terakhir yang dilewati voucher itu, bukan harus orang yang sama, dan bukan pengaju batal (DOC-25 K96) | Bila disetujui, jurnal pemindahan dibalik di semua PT. Menolak perlu alasan |

**Efek layanan domain saat Authorize (D-WF-02).** Contoh: tagihan vendor Rp 10.000.000 atas nama PT A. Yang ditulis hanya bagian PT B, Rp 4.000.000 untuk beban atau jasa. Sisanya Rp 6.000.000 otomatis ditanggung PT A (DOC-25 K94):

| Buku | Jurnal |
|---|---|
| PT A (pembayar) | Utang/pembayaran ke vendor Rp 10.000.000 penuh. Pemindahan porsi PT B: D 1130 Piutang antar-PT (PT B) Rp 4.000.000 / K akun porsi Rp 4.000.000 |
| PT B | D akun porsi (beban/jasa, project PT B) Rp 4.000.000 / K 2140 Utang antar-PT (PT A) Rp 4.000.000; diposting otomatis tanpa approval PT lawan (D-ORG-18) |
| Pelunasan | Payment Entry antar-PT: PT B D 2140 / K bank; PT A D bank / K 1130 |

Payment Entry ke vendor dibuat Finance setelah voucher Approved (FR-PU-021). Payment Entry itu tidak masuk Pending Verification maupun Pending Approval WFT-01, karena voucher sudah diverifikasi ACCOUNTANT dan diotorisasi APPROVER (17 Des 2026, OQ-WF-11 ditutup, DOC-25 K6). Nilainya tidak boleh melebihi sisa voucher (OPS-VAL-050), dan pembuatnya bukan pengotorisasi voucher itu (OPS-SOD-11). Kolom template Voucher Pengeluaran masih ditanyakan di OQ-PRC-07 (DOC-26 §6).

**Persetujuan kedua (DOC-25 K67).** Tagihan ≥ Rp 50.000.000 termasuk PPN juga diotorisasi Finance Controller. Yang dibandingkan nilai tagihannya, bukan nilai voucher, supaya memecah voucher tidak menghindari batas. Layarnya di DOC-09 FD-43.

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
- **OQ-FIN-34 (ditutup 11 Des 2026):** diputuskan pengajuan DBO sendiri otomatis disetujui pada langkah DBO. Yang berubah adalah aturan SoD (pengecualian DBO), bukan definisi workflow: transisi Approve DBO dieksekusi sistem saat submit dan dicatat dengan `actor_type = AUTO` (§11.1), dengan syarat pengaju memegang `BU_APPROVER` pada scope dokumen; state berikutnya tetap berjalan.
- SLA (FR-WF-021) dan aksi massal (FR-WF-022) mendukung siklus bayar harian (persetujuan sekitar 30 menit).

### 10.11 WFT-09–WFT-16 Penjualan unit, RAB, dan saldo awal (28 Des 2026, DOC-25 K50)

Kedelapan alur ini pendek: satu kali pemeriksaan atau persetujuan, kecuali pembatalan yang penyetujunya bergantung pada PPJB. DBO = role `BU_APPROVER` dengan `scope_basis` PROJECT (DOC-25 K77). Supervisor Lokasi = role `SALES_MANAGER` dengan `scope_basis` PROJECT. Admin properti = role `SALES_ADMIN`. Kode permission bertanda * adalah **Usulan** dan sudah didaftarkan di DOC-09 §3.2 dan §3.3 (DOC-25 K53).

| Template | Jenis dokumen | Pengaju | Penyetuju | Status inti yang berubah saat disetujui |
|---|---|---|---|---|
| WFT-09 | PROJECT_SALES_APPROVAL | Admin properti | DBO (`project_sales.approve`*), bukan pengisi harga terendah, HPP anggaran, atau titik impas (SOD-11) | `status` = APPROVED; unit di tahapnya menjadi AVAILABLE, atau HOLD bila harganya di bawah HPP anggaran (DR-OPS-044) |
| WFT-10 | UNIT_CHANGE_REQUEST | Admin (harga jual, tahan, lepas) atau Finance proyek (harga terendah, HPP anggaran, titik impas) | DBO (`unit_change.approve`*), bukan pengaju (SOD-12). Harga jual di bawah HPP anggaran ditolak saat Submit (K82) | `status` = APPROVED; harga atau status unit berubah (DR-OPS-047, DR-OPS-048) |
| WFT-11 | PROPERTY_SALE_DISCOUNT | Staf sales | DBO (`unit_discount.approve`*). Bila pengajunya DBO, disetujui otomatis atas namanya (K40, BR-WF-05), kecuali ia pengganti (K87). Di bawah HPP anggaran ditolak saat Submit (K82) | `discount_status` = APPROVED; `discount` terisi (DR-OPS-043) |
| WFT-12 | PROPERTY_SALE_PPJB | Admin properti | Finance proyek **memeriksa** (`FINANCE_OFFICER`, `ppjb.verify`*, scope PROJECT, CFG-P08), bukan pengaju (SOD-14) | Tidak berubah. PPJB baru dapat ditandai ditandatangani bila state-nya Verified |
| WFT-13 | SALE_CANCELLATION | Admin properti | Lihat tabel di bawah | `status` = APPROVED; Finance lalu menetapkan potongan dan mengembalikan uang (K19, K33) |
| WFT-14 | SALE_ADDENDUM | Admin properti | DBO (`sale_addendum.approve`*), untuk semua jenis: harga, jadwal, pembeli, dan pindah unit; bukan pengaju (SOD-13). Ganti nama selain koreksi dilanjutkan pemeriksaan bukti pajak oleh Finance proyek (`FINANCE_OFFICER`, `ppjb.verify`*, SOD-14; K86). **Usulan:** harga yang turun ke bawah HPP anggaran ditolak saat Submit (K82) | `status` = APPROVED; nilai baru berlaku |
| WFT-15 | BUDGET_VERSION | Finance (`budget.manage`), dari SCR-74 (DOC-09 FD-48). Penyetuju melihat angka versi lama dan baru | DBO (`budget.approve`), bukan pengaju (SOD-13). **Diputuskan tim proyek 31 Des 2026** (DOC-25 K47, K98), terbuka untuk koreksi DBO | `status` = APPROVED; versi lama menjadi SUPERSEDED (DR-OPS-052) |
| WFT-16 | OPENING_BALANCE_IMPORT, UNIT_OPENING_COST | Finance (`opening_balance.import`) | `CONTROLLER` (`opening_balance.approve`), scope PT, bukan pengaju (SOD-03, SOD-13) | Saldo awal diposting (FD-13); biaya awal unit diajukan per project dan per PT, lalu terkunci tanpa jurnal (DR-OPS-051); berkas pembeli unit berjalan membentuk penjualan dan jadwal bayarnya tanpa jurnal (DR-OPS-074, DOC-25 K97) |

**Transisi WFT-09, 10, 11, 14, 15, dan 16**

| Dari | Aksi | Ke | Aktor | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Approval | Pengaju | Alasan wajib di WFT-10, 11, 14, dan WFT-15 mulai versi 2 |
| Pending Approval | Approve | Approved | Penyetuju pada tabel di atas | Tidak ada nominal batas. Harga di bawah harga terendah hanya memunculkan peringatan. Di bawah titik impas, peringatannya menyebut penjualan rugi (OPS-VAL-085, K89) |
| Pending Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pengaju | — |
| Draft, Rejected | Cancel | Cancelled | Pengaju | — |

**Harga di bawah HPP anggaran (DOC-25 K82).** Layanan domain memeriksa harga setelah diskon di WFT-11, dan harga daftar pada pengajuan harga jual atau lepas di WFT-10. Bila di bawah HPP anggaran tipe itu, Submit ditolak (OPS-VAL-077) dan dokumen tetap Draft. Tidak ada langkah persetujuan untuk melewatinya. Bila HPP anggaran belum diisi, unitnya belum dapat di-keep atau dibooking (OPS-VAL-078, K83). WFT-09 tetap dapat disetujui, dan DBO melihat tipe mana yang masih tertahan. **Usulan:** diskon pembeli berjalan (WFT-11) dan addendum yang menurunkan harga (WFT-14) ditolak saat Submit sampai HPP ditetapkan.

**Transisi WFT-12:** Draft → Submit → Pending Verification → Verify → Verified. Return mengembalikan ke Draft dengan alasan.

**Tambahan WFT-14 untuk ganti nama pembeli** (DOC-25 K86; `needs_tax_proof` dihitung layanan domain, Ya bila alasannya bukan koreksi)

| Dari | Aksi | Ke | Aktor | Syarat |
|---|---|---|---|---|
| Pending Approval | Approve | Approved | DBO | `needs_tax_proof = Tidak` |
| Pending Approval | Approve | Pending Verification | DBO | `needs_tax_proof = Ya`. `status` tetap SUBMITTED dan nama lama tetap berlaku |
| Pending Verification | Verify | Approved | Finance proyek, bukan pengaju | Jenis dan nomor bukti pajak terisi serta sesuai alasannya (OPS-VAL-081, DR-OPS-065) |
| Pending Verification | Return | Draft | Sama dengan Verify | Alasan wajib |

Pindah unit memakai transisi biasa, dan unit tujuannya diperiksa lagi saat DBO menyetujui (OPS-VAL-082).

**Transisi WFT-13** (`ppjb_signed` dan `direct_to_dbo` dihitung layanan domain; `direct_to_dbo` = Ya bila pengajunya Supervisor atau lokasinya belum punya Supervisor)

| Dari | Aksi | Ke | Aktor | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Approval | Pengaju | `ppjb_signed = Tidak` dan `direct_to_dbo = Tidak`; surat batal dan alasan wajib |
| Draft | Submit | Pending Level 2 Approval | Pengaju | `ppjb_signed = Ya` atau `direct_to_dbo = Ya`; surat batal dan alasan wajib. Untuk alasan menunggak, suratnya dari perusahaan beserta peringatan terakhir dan bukti kirimnya (OPS-VAL-083, DOC-25 K88) |
| Pending Approval | Approve | Approved | Supervisor Lokasi (`unit_cancellation.approve`*), bukan pengaju | — |
| Pending Level 2 Approval | Approve | Approved | DBO (`unit_cancellation.approve`*), bukan pengaju | — |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Rejected | Revise | Draft | Pengaju | — |
| Draft, Rejected | Cancel | Cancelled | Pengaju | — |

**Aturan bersama**

- Dokumen WFT-09 sampai WFT-16 yang sudah Approved tidak memakai Request Cancel. Koreksinya lewat pengajuan atau versi baru. **Kecuali impor saldo awal** (OPENING_BALANCE_IMPORT): Request Cancel oleh pengaju dengan alasan, lalu Approve Cancel atau Reject Cancel oleh `CONTROLLER` yang bukan pengaju. Layanan domain menolak bila dokumennya sudah dipakai di pembayaran (DOC-25 K57, DOC-09 R-13.11).
- Satu PROPERTY_SALE dapat punya instance diskon dan instance PPJB. Keduanya dibedakan oleh `document_type` (DR-WF-02).
- **DBO berhalangan saat go-live:** Tenant Administrator memberi role `BU_APPROVER` pada project itu ke pengganti dengan tanggal mulai dan berakhir (USER_ROLE_ASSIGNMENT). Penggantinya ditentukan per lokasi dan ditandai lewat `substitute_for_user_id` (DOC-06 DR-037, DOC-25 K87). Ia tidak dapat menyetujui pengajuannya sendiri, dan persetujuan otomatis tidak berlaku baginya. Keputusannya dicatat dengan `on_behalf_of` = DBO yang digantikan (**Usulan**). Hak DBO tetap tidak dicabut. DBO Muda dapat ditunjuk bila Manajemen setuju (K32, TA-54). Setelah go-live memakai delegasi (FR-WF-020).

## 11. Model data

### 11.1 ERD

Diagram dan kolom sembilan tabel `WORKFLOW_*` ada di [DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §5.4A sejak 28 Des 2026 (DOC-25 K50). Bagian ini hanya memuat arti dan aturannya.

Setiap tabel dokumen ber-workflow mendapat kolom `workflow_state` (kode state, setara field `workflow_state` di Frappe) dan `workflow_instance_id`.

**Aktor transisi (`actor_kind`).** Tabel WFT di §10 memakai pelaku yang tidak selalu berupa satu role. Karena itu transisi menyimpan jenis aktor; role tetap dipakai untuk jenis ROLE.

| `actor_kind` | Arti | Kolom yang diisi | Contoh di §10 |
|---|---|---|---|
| ROLE | Pengguna yang memegang role pada scope transisi | `allowed_role_id`, `scope_basis` | PURCHASE_SUPERVISOR, ACCOUNTANT; DBO = `BU_APPROVER` dengan `scope_basis` PROJECT/BU (WFT-05) |
| INITIATOR | Pembuat instance (`WORKFLOW_INSTANCE.initiator_id`) | — | "Pembuat", "Pembelanja", "Penginput", "Penghitung" |
| PERMISSION | Pengguna yang memegang permission pada scope transisi, apa pun rolenya | `allowed_permission_code`, `scope_basis` | `voucher.cancel_any`, `voucher.post` (WFT-01) |
| STATE_HOLDER | Pengguna yang berhak atas transisi maju dari state asal yang sama; mesin memakai aktor dan scope transisi maju tersebut | — | "Sama dengan Approve/Verify", "Pemegang aksi pada state tersebut" (WFT-08 Return) |

- Aktor gabungan, mis. "Pembuat atau `voucher.cancel_any`" (WFT-01), ditulis sebagai dua baris transisi dengan state asal, aksi, dan tujuan yang sama, satu INITIATOR dan satu PERMISSION. WF-VAL-009 hanya menganggap syarat bertabrakan bila aktornya juga sama.
- WF-VAL-006 berlaku untuk ROLE (role memegang permission modul) dan PERMISSION (permission adalah permission modul untuk aksi tersebut). SoD (D-WF-05) berlaku untuk semua jenis aktor.
- `scope_basis = GROUP` dipakai untuk role scope Grup (tenant), mis. SPK_APPROVER dan GROUP_DIRECTOR (DOC-09 §3.1); `WORKFLOW_TASK.scope_node_id` kosong.
- Penyetuju departemen (WFT-02, WFT-05) memakai ROLE `DEPT_SUPERVISOR` dan `DEPT_MANAGER` dengan `scope_basis = COST_CENTER`, yaitu Cost Center departemen pengaju (OQ-WF-09 ditutup 17 Des 2026, DOC-25 K7; `COST_CENTER` = **Usulan**).
- **Daftar langkah di SCR-59** (DOC-25 K73, **Usulan** untuk Tech Lead) dibaca dari tabel yang sama, tanpa tabel baru:

| Kolom di layar | Disimpan di |
|---|---|
| No. dan gembok | `WORKFLOW_STATE.step_no` dan `is_mandatory` pada state yang menunggu keputusan |
| Tindakan, siapa, dan cakupannya | Transisi maju dari state itu: aksi, `actor_kind`, role, dan `scope_basis` |
| Kapan dipakai | `WORKFLOW_TRANSITION.condition`: field, operator, nilai, dan nilai pengganti per PT |

  Contoh `condition`: `{"field": "grand_total", "op": ">=", "value": "5000000", "per_company": {"<company_id>": "10000000"}}`. Angka pengganti hanya contoh. Dua baris dengan nomor langkah yang sama adalah dua transisi dari satu state (mis. WFT-05).
- **Asumsi (A-WF-04):** persetujuan ganda SPK (Kepala Procurement dan SPK_APPROVER) dimodelkan sebagai state berurutan, PURCHASE_MANAGER lalu SPK_APPROVER, ditambah GROUP_DIRECTOR bila ≥ CFG-PU07, sampai rancangan persetujuan paralel dibutuhkan (OQ-WF-10). **Menunggu Procurement; belum boleh dibangun** (DOC-25 K95).

**Jenis pelaku di log (`actor_type`).** USER = pengguna yang menekan aksi. SERVICE = service account integrasi; tidak boleh menjalankan transisi persetujuan (BR-WF-11). AUTO = transisi yang dijalankan mesin sendiri: persetujuan otomatis langkah DBO atas nama DBO pengaju (BR-WF-05; `actor_id` = DBO pengaju, `acting_role_id` = `BU_APPROVER`), Post otomatis voucher (FDD-01), dan Paid pada ilustrasi §10.10.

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
| DR-WF-02 | Hanya satu WORKFLOW_INSTANCE berstatus ACTIVE per (`company_id`, `document_type`, `document_id`). PT ikut dihitung karena pengajuan biaya awal unit menunjuk project, dan satu project dapat dipakai beberapa PT (DOC-25 K84) | Indeks unik parsial |
| DR-WF-03 | WORKFLOW_ACTION_LOG hanya dapat ditambah, tidak dapat diubah atau dihapus | Role aplikasi tanpa hak UPDATE/DELETE |
| DR-WF-04 | State dan transisi dari WORKFLOW berstatus PENDING_APPROVAL, ACTIVE, atau SUPERSEDED tidak dapat diubah | Trigger guard |
| DR-WF-05 | `condition` divalidasi terhadap daftar field syarat per jenis dokumen saat terbit | Validasi aplikasi (WF-VAL-010) |
| DR-WF-06 | Definisi dan instance disimpan di database tenant (MT-02; diubah 19 Des 2026, DOC-25 K28) | Konvensi multi-tenant DOC-06 §3 |
| DR-WF-07 | Pada WORKFLOW_TRANSITION dan WORKFLOW_TASK: `actor_kind = ROLE` ⇒ `allowed_role_id` terisi; `PERMISSION` ⇒ `allowed_permission_code` terisi; `INITIATOR` dan `STATE_HOLDER` ⇒ keduanya kosong | CHECK constraint |
| DR-WF-08 | Versi alur yang diajukan wajib punya pengaju, dan penyetujunya (`published_by`) bukan pengajunya (`submitted_by`) (DOC-25 K73, SOD-15) | CHECK constraint |

## 12. Layar dan konfigurasi

| Layar (usulan) | Menu | Fungsi | Permission |
|---|---|---|---|
| SCR-59 Workflow (Alur Persetujuan) | Settings › [Accounting], menggantikan Approval Rule | Daftar alur, daftar langkah beserta batas nilainya, hasil pemeriksaan, perbandingan dengan versi yang berlaku, persetujuan, dan riwayat versi. Setelah go-live: editor state dan transisi, simulasi | `workflow.manage`, `workflow.approve`, `workflow.view` |
| SCR-60 Approval Delegation (Delegasi Persetujuan), P1 | Home, di bawah Approval Inbox | Membuat dan mengakhiri delegasi | `workflow.delegate` |
| SCR-09 Approval Rule | — | Digantikan SCR-59 | — |
| SCR-13 Approval Inbox (diubah) | Home | Sumber data = WORKFLOW_TASK; tombol aksi dinamis; kolom batas waktu SLA (P1); aksi massal (P1) | Sesuai FD-09 |
| Layar dokumen (SCR-12, SCR-46–SCR-55, dll.) | — | Badge state, tombol aksi, panel "Riwayat persetujuan" dan "Menunggu siapa" | Sesuai modul |

SCR-59 dan SCR-60 tercatat di FSD §4.0 (DOC-09) sejak 11 Des 2026. Modulnya dipilih 17 Des 2026 (D-WF-01). Rancangan SCR-59 ada di DOC-09 FD-49 dan disetujui pengguna 29 Des 2026 (DOC-25 K73); SCR-60 menyusul setelah go-live.

**Tampilan sederhana SCR-59 (FR-WF-027, DOC-25 K62, K73, K98).** Contoh untuk Purchase Order. Level 3 dan angkanya karangan.

| Level | Siapa | Kapan dipakai |
|---|---|---|
| 1 | SPV Procurement | Selalu |
| 2 | Kepala Procurement | Nilai ≥ Rp 5.000.000 |
| 3 | Direktur | Nilai ≥ Rp 100.000.000 |
| | **+ Tambah level** | |

**Parameter (usulan, didaftarkan di Workbook setelah disetujui):**

| Kode | Parameter | Nilai | Default usulan |
|---|---|---|---|
| CFG-WF01 | Email notifikasi workflow | Ya / Tidak, per workflow | Tidak (FDD-06) |
| CFG-WF02 | Aksi massal di Approval Inbox | Ya / Tidak | Tidak (P1) |
| CFG-WF03 | Delegasi persetujuan | Ya / Tidak | Tidak (P1); menggantikan CFG-H06 |
| CFG-WF04 | SLA default state yang menunggu keputusan | Jam | **Perlu konfirmasi** (OQ-WF-06) |

CFG-H01–H03 menjadi isian awal batas, jumlah langkah, dan role WFT-01 (D-WF-07). CFG-H04 (kondisi akun/dimensi) dan CFG-H05 (prioritas) tertampung di syarat dan prioritas transisi.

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
| WF-VAL-012 | Ada rentang nilai yang tidak punya penyetuju (DOC-25 K73) | "Dokumen bernilai {dari} sampai {sampai} belum punya penyetuju di langkah {no}." | Ajukan versi alur |
| WF-VAL-013 | Langkah wajib dihapus, dilewati, atau diganti penyetujunya | "Langkah {no} wajib dan tidak dapat dihapus atau diubah penyetujunya." | Simpan definisi |
| WF-VAL-014 | **Peringatan, tidak memblokir.** Langkah tanpa pemegang di suatu PT atau project, atau dua langkah dipegang orang yang sama | "Langkah {no} belum punya pemegang di {PT/project}." / "Langkah {a} dan {b} dipegang orang yang sama: {nama}." | Ajukan dan setujui versi alur |

Kode yang dipakai ulang: ACC-VAL-013 (SoD, termasuk pengaju yang menyetujui versi alurnya sendiri, SOD-15) dan ACC-VAL-022 (alasan wajib). Error dari layanan domain diteruskan apa adanya (mis. ACC-VAL-003, OPS-VAL-020–023).

## 14. Notifikasi

| Event | Penerima | Kanal |
|---|---|---|
| Tugas baru dibuat | Pengguna yang memenuhi role dan scope tugas, kecuali yang terblokir SoD | In-app; email bila CFG-WF01 = Ya |
| Ditolak atau dikembalikan | Pengaju | In-app |
| Disetujui akhir | Pengaju; untuk voucher APPROVED juga pemegang `voucher.post` (FSD §7) | In-app |
| Diskon unit diajukan DBO dan disetujui otomatis (WFT-11) | Accounting PT terkait, pemberitahuan saja (DOC-25 K40, **Usulan**) | In-app |
| HPP anggaran ditetapkan lewat persetujuan proyek (WFT-09) atau diubah (WFT-10) | Direktur Utama, dengan angka lama dan baru; pemberitahuan saja (DOC-25 K56) | In-app |
| Pengingat SLA (P1) | Pemegang tugas | In-app dan email |
| Eskalasi SLA (P1) | Role eskalasi pada state | In-app dan email |
| Delegasi mulai atau berakhir (P1) | Pemberi dan penerima delegasi | In-app |
| Workflow diterbitkan atau dinonaktifkan | FIN_ADMIN PT terkait | In-app |
| Versi alur diajukan, disetujui, atau dikembalikan (DOC-25 K73) | Diajukan: `CONTROLLER`; disetujui atau dikembalikan: pengajunya | In-app |
| Dokumen menunggu di langkah wajib yang tidak punya pemegang (BR-WF-13) | FIN_ADMIN dan TENANT_ADMIN PT terkait | In-app |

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
| Parameter CFG (FD-24, Workbook) | Isian awal batas saat alur bawaan disiapkan. Sesudahnya batas dibaca dari versi alur (D-WF-07) |
| Notifikasi platform (FSD §7, FDD-06) dan job queue (DOC-17 T5) | Outbox notifikasi, pengingat dan eskalasi SLA |
| Audit trail (FD-21) | Perubahan definisi dan keputusan |
| Multi-bahasa (FD-42) | Label state dan aksi |
| Urutan build (DOC-12) | Usulan: inti mesin dibangun di M4 bersama FD-09 (WFT-01); template operasional diaktifkan di M12–M16 sesuai modulnya |

## 17. Dampak ke dokumen lain (setelah disetujui)

| Dokumen | Bagian | Perubahan |
|---|---|---|
| FSD (DOC-09) | FD-09, §3.2, §3.3, §4.0, §4.1, §6, §7, §8 | FD-09 merujuk modul workflow; FD baru untuk mesin workflow; permission `workflow.*`; SCR-59/60; WF-VAL; notifikasi; tabel status memuat state workflow. **Selesai** 29 Des 2026 (FD-49, SOD-15), kecuali SCR-60 |
| ERD (DOC-06) | SA-4, §7.1 | APPROVAL_* diganti WORKFLOW_* (**selesai** 28 Des 2026, DOC-06 §5.4A) |
| ERD operasional (DOC-20) | DOCUMENT_APPROVAL | Dihapus dan diganti WORKFLOW_*; kolom `workflow_state` pada dokumen berpersetujuan. Tabel lama **dihapus** 28 Des 2026; `workflow_state` ditetapkan di DR-OPS-055 |
| SRS (DOC-02), DOC-18 | FR-017/018/022, FR-PU-002/006/010/012, FR-SL-004/005, FR-ST-009 | Rujukan ke template WFT; isi kebutuhan tetap |
| Workbook (DOC-10) | 2.H, CFG-H06, CFG-PU07 | CFG-WF01–04; CFG-H06 digantikan CFG-WF03. §2.H dan template §3.6 **selesai** 29 Des 2026 |
| DOC-22 | Menu, matriks akses, Approval Inbox | SCR-59/60; permission baru. **Selesai** 29 Des 2026 |
| SOP (DOC-11) | Persetujuan | Cara menyetujui, mendelegasikan, dan mengonfigurasi alur. SOP-39 **selesai** 29 Des 2026; delegasi menyusul |
| Handover (DOC-12) | Peta modul M4, tes minimum | Mesin workflow di M4; uji SoD lewat mesin |
| User Stories, RTM (DOC-03, DOC-04) | — | Story US-WF dan penelusuran FR-WF. **Selesai** 29 Des 2026 |
| ERD-Viewer, `.drawio` | — | Dibangun ulang setelah ERD berubah (TOOL-08) |

## 18. Asumsi, risiko, dan pertanyaan terbuka

**Asumsi**

| ID | Asumsi |
|---|---|
| A-WF-01 | Target kinerja NFR-WF-01 memakai asumsi ≤ 1.000 tugas terbuka per pengguna; perlu dikonfirmasi dengan data volume Finance dan operasional |
| A-WF-02 | Template default memakai nilai CFG yang sudah ditetapkan: CFG-PU10 Rp 5.000.000 (PO), CFG-PU07 Rp 50.000.000 (SPK), CFG-PU02 Rp 500.000 sebagai acuan awal batas barang/material, CFG-SL03, CFG-SL04, CFG-H01–H03; CFG-ST08 dan CFG-SL08 boleh kosong |
| A-WF-03 | Role penyetuju dikelola lewat FD-19; modul workflow tidak membuat role sendiri |
| A-WF-04 | Persetujuan SPK oleh Kepala Procurement dan SPK_APPROVER dimodelkan sebagai dua state berurutan (PURCHASE_MANAGER lalu SPK_APPROVER), ditambah state GROUP_DIRECTOR bila ≥ CFG-PU07, sampai rancangan persetujuan paralel dibutuhkan (OQ-WF-10). **Menunggu Procurement; belum boleh dibangun** (DOC-25 K95) |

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
| OQ-WF-02 | **Ditutup 28 Des 2026 (DOC-25 K50):** Stock Entry tidak memakai persetujuan (pengaturan U-05, dapat diubah). Impor saldo awal memakai WFT-16. Draft pelanggan/pemasok baru tetap P1 | Finance, Operasional |
| OQ-WF-03 | **Diubah 15 Des 2026 (DOC-26):** PO dua tingkat, tanpa Dirut; CFG-PU07 kini untuk SPK. Riwayat — **Ditutup 11 Des 2026:** ambang persetujuan PO tingkat Dirut Grup (`CFG-PU07`) = Rp 50.000.000 (di atas nilai ini ke Dirut Grup / Pak Gun setelah Manager; nilai tepat berhenti di Manager = Asumsi). *(Manager di atas `CFG-PU10` = Rp 5.000.000)* | Finance Controller grup + Dirut Grup |
| OQ-WF-04 | Daftar approver voucher per nilai dan jenis transaksi (sama dengan OQ-FIN-10). **17 Des 2026 (DOC-25 K6):** penyetujunya Finance; batas nilai dan nama orang diisi di CFG-H01. **29 Des 2026 (K67):** mulai Rp 50.000.000 ditambah Finance Controller, diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Finance. Nama penyetuju tiap PT tetap ditagih | Management, Finance |
| OQ-WF-05 | Apakah persetujuan dari email tanpa login (pola Frappe) diizinkan? Rekomendasi: tidak | Finance, IT/Security |
| OQ-WF-06 | SLA per jenis dokumen dan role eskalasi. Pemeriksaan Accounting tanpa batas waktu yang mengunci (OQ-FIN-25 ditutup 17 Des 2026) | Finance, Accounting |
| OQ-WF-07 | Siapa boleh membatalkan dokumen yang sudah Submitted (PO, MR, SO), dan apakah pembatalan perlu persetujuan? **Ditutup 17 Des 2026 (DOC-25 K9):** pembuat mengajukan dengan alasan, penyetuju terakhir menyetujui (§7.1) | Finance, Operasional |
| OQ-WF-08 | Siapa boleh membuat override workflow per PT: FIN_ADMIN PT atau hanya Finance grup? **Usulan 29 Des 2026 (DOC-25 K62):** Finance Administrator mengubah, Finance Controller menyetujui (D-WF-12). Disetujui pengguna (K73); alur khusus satu PT hanya dibuat bila langkahnya berbeda, karena batas per PT sudah ada di langkah yang sama. Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi PM | Finance grup |
| OQ-WF-09 | Penyetuju departemen. **Ditutup 17 Des 2026 (DOC-25 K7):** HO = SPV lalu Manager departemen; BU = SPV/PM lalu DBO (WF-GAP-10) | Finance, HR/Operasional |
| OQ-WF-10 | SPK disetujui Kepala Procurement dan Bu Meta (SPK_APPROVER), ditambah Pak Gun (GROUP_DIRECTOR) bila ≥ CFG-PU07 (FR-PU-024). Apakah urutan persetujuan penting, atau keduanya boleh menyetujui bersamaan (paralel)? Bila paralel, modul perlu fitur persetujuan paralel (beberapa tugas terbuka pada satu state, lanjut setelah semua menyetujui) yang belum ada di rancangan ini. A-WF-04 hanya bahan pembanding sampai dijawab (DOC-25 K95). Bu Meta = Manager Finance (OQ-PRC-08 ditutup) | Procurement, Product Owner |
| OQ-WF-11 | Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi: diperiksa lagi? **Ditutup 17 Des 2026 (DOC-25 K6): tidak.** Syarat WFT-01 diubah (§10.2, §10.9) | Finance, Accounting |
| OQ-WF-12 | Persetujuan yang dapat diatur sendiri (DOC-25 K62, TA-37): cukup admin yang mengatur level, atau pengaju juga boleh menambah penyetuju di satu dokumen? Perlukah persetujuan bersamaan? **Diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi:** admin saja saat go-live. Pilihan pengaju dan persetujuan bersamaan menyusul (D-WF-10–D-WF-13) | PM |

## 19. Rekomendasi dan langkah berikutnya

1. Review dokumen ini bersama Product Owner, Finance, dan Engineering. OQ-WF-01 ditutup 17 Des 2026 dan OQ-WF-02 ditutup 28 Des 2026.
2. FSD, Workbook, dan DOC-22 sudah disesuaikan (29 Des 2026, §17). Sisanya membangun ulang ERD-Viewer.
3. Engineering membuat purwarupa inti mesin dengan WFT-01 dan WFT-03 sebagai bukti: bertingkat, SoD, scope, dan versi (SPK sebagai kasus penyetuju paralel/tambahan, OQ-WF-10). Hasilnya menjadi bahan rancangan rinci.
4. User story US-WF sudah ada di DOC-03 §I.8. Skenario UAT-nya disusun dari kriteria penerimaan §8.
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
| 0.7.2 | 26 Desember 2026 | WFT-06: Supervisor Lokasi lalu DBO, batas CFG-SL08; §6, §10.0 (DOC-25 K32; DOC-14 §3.84). |
| 0.7.3 | 26 Desember 2026 | §6, FR-WF-019, §10.7: WFT-06 setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.8 | 28 Desember 2026 | WFT-09–WFT-16 (penjualan unit, RAB, saldo awal); ERD `WORKFLOW_*` pindah ke DOC-06 §5.4A; OQ-WF-02 ditutup; §10.0, §10.1, BR-WF-05, DR-WF-02, §14 (DOC-25 K50; DOC-14 §3.100). |
| 0.8.1 | 28 Desember 2026 | §10.11: Admin properti = `SALES_ADMIN`; kode permission terdaftar; SOD-14 (DOC-25 K53; DOC-14 §3.103). |
| 0.8.2 | 28 Desember 2026 | WFT-11: jalur Direktur Utama untuk harga di bawah HPP anggaran; BR-WF-05 (DOC-25 K55; DOC-14 §3.105). |
| 0.8.3 | 29 Desember 2026 | WFT-09, WFT-10, WFT-11: pemeriksaan HPP anggaran sejak go-live; §14 dua pemberitahuan (DOC-25 K56; DOC-14 §3.106). |
| 0.8.4 | 29 Desember 2026 | WFT-16: pembatalan impor saldo awal lewat Request Cancel (DOC-25 K57; DOC-14 §3.108). |
| 0.9 | 29 Desember 2026 | **Usulan, Perlu konfirmasi PM** (DOC-25 K62): persetujuan yang dapat diatur admin. WF-GAP-12, D-WF-10–13, FR-WF-027–031, catatan §7.3, tampilan sederhana SCR-59 di §12, OQ-WF-08, OQ-WF-12 (DOC-14 §3.113). |
| 0.9.1 | 29 Desember 2026 | §6: alur SPK dirancang setelah go-live (DOC-25 K66; DOC-14 §3.122). |
| 0.9.2 | 29 Desember 2026 | WFT-01: persetujuan kedua mulai batas CFG-H01, nilai tepat ikut naik, penyetujunya Finance Controller; WF-GAP-12; WFT-08; OQ-WF-04 (DOC-25 K67; DOC-14 §3.123). |
| 0.9.3 | 29 Desember 2026 | WFT-15: diajukan dan dibandingkan di SCR-74 (DOC-25 K72; DOC-14 §3.128). |
| 0.9.4 | 29 Desember 2026 | Daftar langkah dan batas nilai per versi alur: D-WF-05, 07, 10, 12, 14; FR-WF-004–006, 014, 019, 027–029; BR-WF-08, 13; WF-VAL-012–014; DR-WF-04, 08; §6, §7.3, §11.1, §12, §14 (DOC-25 K73; DOC-14 §3.129). |
| 0.9.5 | 30 Desember 2026 | Role DBO menjadi `BU_APPROVER`: §6, FR-WF-010, FR-WF-012, WFT-05, WFT-06, §10.11, §11.1. WFT-07 tingkat 2 disetujui `CONTROLLER` (DOC-25 K77; DOC-14 §3.133). |
| 0.9.6 | 31 Desember 2026 | WFT-10, WFT-11, WFT-14: harga di bawah HPP anggaran ditolak saat Submit, jalur Direktur Utama dihapus; D-WF-14, BR-WF-05, §14 (DOC-25 K82; DOC-14 §3.138). |
| 0.9.7 | 31 Desember 2026 | §10.11: unit tanpa HPP anggaran belum dapat dijual (DOC-25 K83; DOC-14 §3.139). |
| 0.9.8 | 31 Desember 2026 | DR-WF-02: instance aktif dihitung per PT; WFT-16: biaya awal unit per project dan per PT (DOC-25 K84; DOC-14 §3.140). |
| 0.9.9 | 31 Desember 2026 | §10.6 WFT-05: barang di atas batas yang sudah dibayar dapat diajukan dengan alasan (DOC-25 K85; DOC-14 §3.142). |
| 0.9.10 | 31 Desember 2026 | WFT-14: ganti nama pembeli dan pindah unit sejak booking, dengan pemeriksaan bukti pajak oleh Finance proyek (DOC-25 K86; DOC-14 §3.143). |
| 0.9.11 | 31 Desember 2026 | BR-WF-05, FR-WF-010, FR-WF-029, WFT-02, WFT-05, WFT-11, §10.11: persetujuan otomatis hanya untuk pemegang tetap, bukan penggantinya (DOC-25 K87; DOC-14 §3.144). |
| 0.9.12 | 31 Desember 2026 | WFT-13: surat perusahaan untuk pembeli yang menunggak setelah PPJB (DOC-25 K88; DOC-14 §3.145). |
| 0.9.13 | 31 Desember 2026 | WFT-09, WFT-10, WFT-11: peringatan harga di bawah titik impas (DOC-25 K89; DOC-14 §3.146). |
| 0.9.14 | 31 Desember 2026 | D-WF-05: mengubah parameter pemisahan tugas memerlukan orang kedua (DOC-25 K93; DOC-14 §3.150). |
| 0.9.15 | 31 Desember 2026 | WFT-08: syarat pengajuan mengikuti OPS-VAL-042 yang baru (DOC-25 K94; DOC-14 §3.151). |
| 0.9.16 | 31 Desember 2026 | §9, §11, A-WF-04, dan OQ-WF-10: urutan persetujuan SPK menunggu Procurement (DOC-25 K95; DOC-14 §3.152). |
| 0.9.17 | 31 Desember 2026 | WFT-08: tingkat kedua, jenis biaya yang diketahui Procurement, jalur batal, dan contoh pembagian yang baru; BR-WF-09; WF-GAP-12 ditutup; §9, §10.0 (DOC-25 K96; DOC-14 §3.153). |
| 0.9.18 | 31 Desember 2026 | WFT-16 juga dipakai berkas pembeli unit berjalan (DOC-25 K97; DOC-14 §3.154). |
| 0.9.19 | 31 Desember 2026 | OQ-WF-04, 08, dan 12 diputuskan; FR-WF-029; batas persetujuan dan eskalasi opname tidak lagi menunggu jawaban (DOC-25 K98; DOC-14 §3.155). |
| 0.9.20 | 31 Desember 2026 | WF-GAP-12, D-WF-07, 10, 12, dan 13, FR-WF-027 dan 028, WFT-15: status mengikuti K98 (DOC-14 §3.157). |
