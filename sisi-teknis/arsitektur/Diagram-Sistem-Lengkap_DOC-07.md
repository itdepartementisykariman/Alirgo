# Diagram Sistem — Versi Detail

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review stakeholder dan tim implementasi |
| Versi | 0.6.10 |
| Tanggal | 31 Desember 2026 |
| Sumber | `Kebutuhan-Sistem-Accounting_DOC-02.md`, `User-Story-dan-Kriteria-Uji_DOC-03.md`, `Alur-Proses-Lama-dan-Baru_DOC-05.md`, `Model-Data-Accounting_DOC-06.md`, `Spesifikasi-Fungsional_DOC-09.md` (FSD), `Struktur-Organisasi_DOC-13.md`, `Penyelarasan-Mockup_DOC-16.md`, `Blueprint-dan-Tech-Stack_DOC-17.md` (bab 5), `Kebutuhan-Modul-Operasional_DOC-18.md` dan `Usulan-Modul-Workflow_DOC-24.md` (Payment Entry, Voucher Pengeluaran). Versi terkini setiap dokumen dibaca di `Daftar-Versi-Dokumen_DOC-14.md` §1 |
| Versi ringkas | `Diagram-Sistem-Ringkas_DOC-08.md` (Use Case, Activity, Sequence, Class). **Baca versi ringkas terlebih dahulu.** |
| Cakupan | **Modul Accounting.** Alur procurement, modul operasional, dan persetujuan dokumen operasional ada di [DOC-18 §5.3, §5.3A, §5.4](../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) dan [DOC-24 §10](Usulan-Modul-Workflow_DOC-24.md). Keputusan 12–16 Des 2026 baru **sebagian** digambar di sini: Payment Entry oleh Finance Officer dan verifikasi Accounting (UCD-02, SWL-02, SD-02), Voucher Pengeluaran (SWL-17, usulan), dan alokasi antar-PT dari Voucher Pengeluaran (SWL-16). Yang **tidak** digambar di sini: MR disetujui PM, PO dua tingkat (SPV, lalu Kepala Procurement bila ≥ CFG-PU10), pengeluaran non-PO jenis biaya (staf → SPV → DBO), dan opname (Staf Gudang → Kepala Gudang → Manager Accounting); rujuk DOC-18 dan DOC-24 untuk alur tersebut |
| Viewer | Tidak ada. `System-Diagrams.html` dihapus 8 Des 2026; diagram dibaca langsung di dokumen ini (pratinjau Markdown VS Code atau GitHub merender blok Mermaid) |

> Diagram ini menggambarkan rancangan **To-Be**. Komponen, nama layanan, dan topologi deployment adalah usulan desain logis untuk monolith (D-02), bukan klaim implementasi. Hal yang belum diputuskan ditandai **Perlu konfirmasi**.

## Peta diagram

### Aturan penomoran

Setiap diagram punya **kode jenis + nomor urut**, dan nomor urutnya **sama dengan nomor sub-bab**. Contoh: SWL-04 ada di §3.4, SD-02 ada di §4.2. Bagian pengantar (peta diagram) dan lampiran (cara melihat) tidak diberi nomor, sehingga bab diagram dimulai dari 1.

| Bab | Kode | Jenis diagram | Pertanyaan yang dijawab | Pembaca utama |
|---|---|---|---|---|
| 1 | CTX, DFD | Konteks dan aliran data | Siapa berinteraksi dengan modul, dan data apa yang mengalir? | Semua |
| 2 | UCD | Use case | Fungsi apa yang dipakai setiap aktor? | Semua |
| 3 | SWL | Swimlane proses bisnis | Siapa melakukan apa pada setiap proses, dan di mana serah terimanya? | Finance, Product Owner |
| 4 | SD | Sequence | Bagaimana komponen sistem berinteraksi pada skenario kunci? | Engineering |
| 5 | CMP, DEP | Arsitektur dan deployment | Bagaimana aplikasi tersusun dan dijalankan? | Engineering, DevOps |

Bab disusun dari gambaran bisnis (bab 1–3) ke rincian teknis (bab 4–5).

### Daftar diagram

| Bab | ID | Diagram |
|---|---|---|
| 1.1 | CTX-01 | Context diagram (DFD level 0) |
| 1.2 | DFD-01 | DFD level 1 |
| 2.1 | UCD-01 | Use case: setup, master data, dan administrasi |
| 2.2 | UCD-02 | Use case: transaksi, penutupan, pelaporan, dan integrasi |
| 2.3 | UCD-03 | Use case: struktur organisasi, rekening bank, dan rekonsiliasi |
| 3.1 | SWL-01 | Siklus bulanan end-to-end |
| 3.2 | SWL-02 | Posting voucher manual |
| 3.3 | SWL-03 | Initial setup dan aktivasi pembukuan |
| 3.4 | SWL-04 | Penambahan Accounting Dimension |
| 3.5 | SWL-05 | Transaksi modul operasional ERP ke GL |
| 3.6 | SWL-06 | Koreksi dan reversal |
| 3.7 | SWL-07 | Impor saldo awal |
| 3.8 | SWL-08 | Tutup dan reopen periode |
| 3.9 | SWL-09 | Pelaporan, drill-down, dan ekspor |
| 3.10 | SWL-10 | Penanganan pesan gagal dan rekonsiliasi |
| 3.11 | SWL-11 | Pengelolaan user dan role |
| 3.12 | SWL-12 | Akses dukungan platform |
| 3.13 | SWL-13 | Rekonsiliasi bank tingkat Organisasi |
| 3.14 | SWL-14 | Inisiasi PT untuk project baru |
| 3.15 | SWL-15 | Pemindahan dana antar-project dan pemantauan saldo |
| 3.16 | SWL-16 | Jurnal antar-PT berpasangan |
| 3.17 | SWL-17 | Voucher Pengeluaran (WFT-08) |
| 4.1 | SD-01 | Resolusi konteks tenant pada setiap request |
| 4.2 | SD-02 | Voucher manual: draft, submit, approval, posting |
| 4.3 | SD-03 | Transaksi modul operasional ERP dengan idempotency dan retry |
| 4.4 | SD-04 | Tutup dan buka kembali periode |
| 4.5 | SD-05 | Definisi dan provisioning Accounting Dimension |
| 4.6 | SD-06 | Koreksi melalui reversal |
| 4.7 | SD-07 | Laporan dengan filter dimensi dan drill-down |
| 4.8 | SD-08 | Impor dan pencocokan rekening koran |
| 4.9 | SD-09 | Laporan berjenjang dengan scope baca |
| 5.1 | CMP-01 | Diagram komponen monolith |
| 5.2 | DEP-01 | Deployment logis |

Diagram lain di luar dokumen ini: alur proses To-Be di `Alur-Proses-Lama-dan-Baru_DOC-05.md`, serta ERD, state machine, dan provisioning dimensi di `Model-Data-Accounting_DOC-06.md`.

### Perubahan ID dari versi 0.1

ID lama dimulai dari 00 dan tidak sejajar dengan nomor sub-bab. Semua dokumen yang merujuk (FSD, SOP, Configuration Workbook, Engineering Handover) sudah diperbarui ke ID baru.

| ID lama (v0.1) | ID baru (v0.2) |
|---|---|
| UC-A, UC-B | UCD-01, UCD-02 |
| SWL-00 … SWL-11 | SWL-01 … SWL-12 (nomor lama + 1) |
| SD-00 … SD-06 | SD-01 … SD-07 (nomor lama + 1) |
| CTX-01, DFD-01, CMP-01, DEP-01 | Tetap. Arsitektur pindah ke bab terakhir (bab 5) |

Nomor bab juga berubah: peta diagram tidak lagi menjadi bab 1, sehingga semua bab diagram bergeser satu angka (mis. swimlane dari bab 6 lama menjadi bab 3).

Kode use case UC-01–UC-23 pada matriks §2.4 **tidak berubah**. Kode ini menandai fungsi, bukan diagram. Versi 0.3 menambah UC-24–UC-30 untuk struktur organisasi berjenjang dan rekonsiliasi bank. Versi 0.4 menambah UC-31 (jurnal antar-PT berpasangan) dan UC-32 (template jurnal). Versi 0.6 menambah UC-33 (buat dan ajukan Payment Entry) dan UC-34 (verifikasi Payment Entry pengeluaran).

## 1. Diagram konteks dan aliran data

### 1.1 CTX-01 Context diagram (DFD level 0)

```mermaid
flowchart LR
    subgraph Pengguna["Pengguna tenant"]
        TA["Tenant Administrator"]
        FA["Finance Administrator"]
        AC["Accountant"]
        FO["Finance Officer / Kasir"]
        AP["Approver / Finance Manager"]
        CT["Controller / Period Closer"]
        AU["Auditor"]
    end
    PA["Platform Administrator"]
    IAM["Login aplikasi<br/>(akun di erp_master)"]
    subgraph Sumber["Modul operasional ERP"]
        SAL["Sales / Billing"]
        PRC["Procurement / AP"]
        INV["Inventory"]
        PAY["Payroll"]
        FXA["Fixed Assets"]
        BNK["Banking / Payments"]
    end
    DP["Reporting / Data Platform"]

    ACC(("Modul Accounting"))

    TA -->|"user, role, scope Company"| ACC
    FA -->|"initial setup, COA, Cost Center, dimensi, series, aturan"| ACC
    AC -->|"draft voucher, koreksi, lampiran,<br/>verifikasi Payment Entry pengeluaran"| ACC
    FO -->|"draft dan submit Payment Entry,<br/>bukti transfer"| ACC
    AP -->|"keputusan approve / reject"| ACC
    CT -->|"checklist, close / reopen"| ACC
    ACC -->|"laporan, drill-down, ekspor"| AC
    ACC -->|"audit trail, GL, voucher"| AU
    PA -->|"permintaan akses dukungan"| ACC
    IAM -->|"identitas, autentikasi"| ACC
    Sumber -->|"transaksi sumber + idempotency key"| ACC
    ACC -->|"status, nomor voucher, GL reference"| Sumber
    ACC -->|"saldo dan GL posted"| DP
```

Finance Officer / Kasir (`FINANCE_OFFICER`) membuat dan mengajukan Payment Entry sejak 12 Des 2026 (FSD §3.1 dan §3.3, OQ-FIN-08); ia tidak menyetujui dan tidak memposting. Sejak 16 Des 2026 ia juga membuat Voucher Pengeluaran non-PO (DOC-25 K3). Peran operasional seperti `ACCOUNTING_MANAGER` (persetujuan opname) dan role procurement tidak digambar di diagram konteks ini karena dokumennya milik modul operasional (lihat baris Cakupan di header).

### 1.2 DFD-01 DFD level 1

```mermaid
flowchart TB
    FA["Finance Administrator"]
    AC["Accountant"]
    AP["Approver"]
    CT["Controller"]
    SRC["Modul operasional ERP"]
    USR["Pengguna laporan / Auditor"]

    P1(("1.0 Setup dan master data"))
    P2(("2.0 Capture voucher"))
    P3(("3.0 Validasi dan approval"))
    P4(("4.0 Posting GL"))
    P5(("5.0 Tutup periode"))
    P6(("6.0 Pelaporan"))
    P7(("7.0 Integrasi dan rekonsiliasi"))

    D1[("D1 Setup, kebijakan, master, dimensi, series")]
    D2[("D2 Voucher dan approval")]
    D3[("D3 GL entry dan saldo")]
    D4[("D4 Pesan integrasi")]
    D5[("D5 Audit trail")]

    FA -->|"parameter, master, aturan"| P1
    P1 -->|"konfigurasi"| D1
    P1 -->|"event konfigurasi"| D5
    AC -->|"header dan baris"| P2
    SRC -->|"transaksi sumber"| P7
    P7 -->|"pesan diterima"| D4
    P7 -->|"instruksi voucher"| P2
    D1 -->|"akun, dimensi, presisi"| P2
    P2 -->|"draft"| D2
    D2 -->|"voucher submitted"| P3
    D1 -->|"aturan validasi, filter, approval rule"| P3
    AP -->|"keputusan"| P3
    P3 -->|"status, approval action"| D2
    D2 -->|"voucher approved"| P4
    D1 -->|"periode, series nomor, akun round-off"| P4
    P4 -->|"GL entry immutable"| D3
    P4 -->|"status posted, nomor"| D2
    P4 -->|"event posting"| D5
    P4 -->|"hasil posting"| P7
    P7 -->|"status, GL reference"| SRC
    D3 -->|"GL per sumber"| P7
    CT -->|"checklist, close / reopen"| P5
    D2 -->|"voucher belum posted"| P5
    P5 -->|"status periode"| D1
    P5 -->|"event close / reopen"| D5
    D3 -->|"saldo, GL"| P6
    D1 -->|"COA, mapping laporan, dimensi"| P6
    P6 -->|"laporan, ekspor"| USR
    D5 -->|"jejak audit"| USR
```

## 2. Use case

### 2.1 UCD-01 Setup, master data, dan administrasi

```mermaid
flowchart LR
    TA["Aktor: Tenant Administrator"]
    FA["Aktor: Finance Administrator"]
    CT["Aktor: Controller"]
    PA["Aktor: Platform Support"]
    SYS["Aktor: Sistem / Background Worker"]

    subgraph B1["Modul Accounting - setup dan master"]
        UC01(["UC-01 Kelola pengguna, role, scope Company"])
        UC02(["UC-02 Initial setup presisi dan pembulatan"])
        UC03(["UC-03 Kelola Company, fiscal year, periode"])
        UC04(["UC-04 Kelola COA"])
        UC05(["UC-05 Kelola Cost Center"])
        UC06(["UC-06 Definisikan Accounting Dimension"])
        UC06a(["Provisioning kolom dimensi"])
        UC07(["UC-07 Atur dimensi wajib dan filter"])
        UC08(["UC-08 Atur series nomor voucher"])
        UC09(["UC-09 Atur aturan approval"])
        UC10(["UC-10 Impor saldo awal"])
        UC11(["UC-11 Akses dukungan terotorisasi"])
    end

    TA --- UC01
    TA --- UC11
    FA --- UC02
    FA --- UC03
    FA --- UC04
    FA --- UC05
    FA --- UC06
    FA --- UC07
    FA --- UC08
    FA --- UC09
    FA ---|"unggah dan ajukan"| UC10
    CT ---|"setujui, SOD-03"| UC10
    PA --- UC11
    UC06 -.->|"include"| UC06a
    SYS --- UC06a
```

UC-10: Finance Administrator mengunggah dan mengajukan batch saldo awal (`opening_balance.import`); Controller menyetujuinya (`opening_balance.approve`, FSD §3.3 dan FD-13). Pengaju tidak boleh menyetujui batch yang sama (SOD-03). Alur rinci di SWL-07.

### 2.2 UCD-02 Transaksi, penutupan, pelaporan, dan integrasi

```mermaid
flowchart LR
    AC["Aktor: Accountant"]
    FO["Aktor: Finance Officer / Kasir"]
    AP["Aktor: Approver / Finance Manager"]
    CT["Aktor: Controller"]
    AU["Aktor: Auditor"]
    SRC["Aktor: Modul operasional ERP (service)"]

    subgraph B2["Modul Accounting - operasi"]
        UC33(["UC-33 Buat dan ajukan Payment Entry"])
        UC34(["UC-34 Verifikasi Payment Entry pengeluaran"])
        UC12(["UC-12 Buat / ubah draft voucher"])
        UC13(["UC-13 Submit voucher"])
        UC13a(["Validasi voucher"])
        UC14(["UC-14 Approve / reject voucher"])
        UC15(["UC-15 Posting voucher"])
        UC15a(["Bulatkan dan beri nomor"])
        UC16(["UC-16 Koreksi / reversal"])
        UC17(["UC-17 Lampiran dan komentar"])
        UC18(["UC-18 Tutup / reopen periode"])
        UC19(["UC-19 Lihat GL, TB, P&L, BS dan drill-down"])
        UC20(["UC-20 Analisis per dimensi dan ekspor"])
        UC21(["UC-21 Kirim transaksi sumber dan cek status"])
        UC22(["UC-22 Rekonsiliasi sumber vs GL"])
        UC23(["UC-23 Tinjau audit trail"])
    end

    AC --- UC12
    AC --- UC13
    AC --- UC15
    AC --- UC16
    AC --- UC17
    AC --- UC19
    AC --- UC34
    FO --- UC33
    FO --- UC17
    AP --- UC14
    AP --- UC15
    CT --- UC18
    CT --- UC22
    AP --- UC19
    AP --- UC20
    AU --- UC19
    AU --- UC23
    SRC --- UC21
    UC13 -.->|"include"| UC13a
    UC15 -.->|"include"| UC13a
    UC15 -.->|"include"| UC15a
    UC21 -.->|"extend"| UC12
    UC21 -.->|"extend"| UC15
    UC16 -.->|"include"| UC15
    UC33 -.->|"include"| UC13a
```

Catatan v0.6 (keputusan 12 Des 2026, OQ-FIN-08):

- **UC-33:** Payment Entry dibuat dan diajukan Finance Officer (`payment_entry.create`, `payment_entry.submit`). Accountant tidak lagi memegang hak ini (FSD §3.3). Persetujuan Payment Entry memakai UC-14 (`voucher.approve`, FD-09), dan posting memakai UC-15.
- **UC-34:** Payment Entry jenis `PAY` yang tidak dialokasikan ke Purchase Invoice terverifikasi (uang muka, penggantian, refund, pengeluaran lain) diverifikasi Accountant (`payment_entry.verify`) sebelum dapat disetujui. Verifikator tidak boleh pembuatnya (SOD-10, ACC-VAL-013). Dasarnya FSD R-33.7. Mekanisme verifikasi pada Payment Entry adalah usulan pemodelan, **Perlu konfirmasi**.
- **UC-15:** Approver juga memegang `voucher.post` (FSD §3.3) sehingga dapat memposting voucher APPROVED. Garis `AP --- UC15` kini digambar agar sama dengan Diagram 1.2 versi ringkas.

### 2.3 UCD-03 Struktur organisasi, rekening bank, dan rekonsiliasi

```mermaid
flowchart LR
    AG["Aktor: Admin Grup / Finance Admin"]
    TG["Aktor: Treasury Grup<br/>GROUP_TREASURY"]
    FP["Aktor: Finance PT"]
    RV["Aktor: Kepala BU / Finance Project /<br/>Treasury / Finance Grup"]

    subgraph B3["Modul Accounting - struktur berjenjang dan bank"]
        UC24(["UC-24 Kelola struktur Organisasi, BU, Project, sub-project"])
        UC25(["UC-25 Inisiasi PT dari template dan tugaskan ke project"])
        UC26(["UC-26 Atur parameter grup CFG-P"])
        UC27(["UC-27 Kelola rekening bank dan pindah dana antar-project"])
        UC28(["UC-28 Impor dan cocokkan rekening koran"])
        UC28a(["Jurnal dari baris rekening koran"])
        UC29(["UC-29 Rekonsiliasi dan tanda tangan"])
        UC30(["UC-30 Lihat laporan berjenjang sesuai scope"])
        UC31(["UC-31 Catat jurnal antar-PT berpasangan"])
        UC32(["UC-32 Kelola dan pakai template jurnal"])
    end

    AG --- UC24
    AG --- UC25
    AG --- UC26
    FP --- UC27
    TG --- UC27
    TG --- UC28
    TG --- UC29
    FP --- UC28a
    RV --- UC30
    FP --- UC30
    UC28 -.->|"include"| UC28a
    UC29 -.->|"include"| UC28
    FP --- UC31
    FP --- UC32
    AG --- UC32
    UC32 -.->|"extend"| UC31
```

Catatan: siapa yang memposting jurnal dari baris rekening koran (Treasury Grup atau Finance PT), dan apakah orangnya boleh sama, ditentukan parameter CFG-P01–P03 (SOD-08, SOD-09). Scope ORG_UNIT memberi hak baca laporan saja, kecuali rekonsiliasi di scope Organisasi (BR-019, BR-021).

Struktur (v0.5, D-ORG-12 dan D-ORG-16): Organisasi › BU › Project › sub-project; tingkat Sub BU dihapus. `unit_type` = ORG, BU, atau PROJECT. Induk yang diizinkan: BU di bawah ORG, PROJECT di bawah BU, dan PROJECT di bawah PROJECT (sub-project); kombinasi lain ditolak oleh DR-026 dengan label "Tolak: node struktur tidak berada di bawah induk yang valid (ACC-VAL-040)". Pengelompokan setara Sub BU dicatat di nama project, mis. "Sub BU 2.1 - Project C1"; project langsung di BU tetap bernama biasa, mis. "Project A1 (GYM)", "Project E1". Pengawas beberapa project (dulu Controller Sub BU) = Finance Project atau Kepala BU dengan beberapa baris scope ORG_UNIT. Template jurnal (UC-32) hanya mengisi draft voucher; voucher antar-PT tetap melewati aturan FR-056.

### 2.4 Matriks use case

| Use case | Aktor utama | User story | FR |
|---|---|---|---|
| UC-01 | Tenant Administrator | US-003, US-004 | FR-003, FR-004 |
| UC-02 | Finance Administrator | US-037 | FR-037 |
| UC-03 | Finance Administrator | US-002, US-006 | FR-002, FR-006 |
| UC-04 | Finance Administrator | US-007, US-008 | FR-007, FR-008 |
| UC-05 | Finance Administrator | US-009 | FR-009 |
| UC-06 | Finance Administrator, Sistem | US-010, US-038 | FR-010, FR-038 |
| UC-07 | Finance Administrator | US-011, US-012, US-013 | FR-011–FR-013 |
| UC-08 | Finance Administrator | US-039 | FR-039 |
| UC-09 | Finance Administrator | US-022 | FR-022 |
| UC-10 | Finance Administrator (unggah, ajukan), Controller (setujui, SOD-03) | US-026 | FR-026 |
| UC-11 | Platform Administrator, Tenant Administrator | US-005 | FR-005 |
| UC-12 | Accountant, Modul operasional ERP (service) | US-014 | FR-014 |
| UC-13 | Accountant | US-015, US-016 | FR-015, FR-016 |
| UC-14 | Approver | US-017, US-018 | FR-017, FR-018 |
| UC-15 | Pemegang `voucher.post` (Accountant, Approver), sistem | US-019, US-020 | FR-019, FR-020, FR-039 |
| UC-16 | Accountant | US-021 | FR-021 |
| UC-17 | Accountant, Finance Officer (bukti transfer Payment Entry) | US-023 | FR-023 |
| UC-18 | Controller | US-024, US-025, US-027 | FR-024, FR-025, FR-027 |
| UC-19 | Accountant, Finance Manager, Auditor | US-028–US-030 | FR-028–FR-030 |
| UC-20 | Finance Manager | US-031, US-032 | FR-031, FR-032 |
| UC-21 | Modul operasional ERP (service) | US-033–US-035 | FR-033–FR-035 |
| UC-22 | Controller / operator integrasi | US-036 | FR-036 |
| UC-23 | Auditor | US-004, US-020 | FR-004, FR-020 |
| UC-24 | Admin Grup | US-040, US-042 | FR-040, FR-042 |
| UC-25 | Admin Grup | US-041, US-049 | FR-041, FR-049 |
| UC-26 | Admin Grup | US-052 | FR-052 |
| UC-27 | Finance PT, Treasury Grup | US-045, US-050 | FR-045, FR-050 |
| UC-28 | Treasury Grup, Finance PT | US-046 | FR-046 |
| UC-29 | Treasury Grup | US-047, US-051 | FR-047, FR-051 |
| UC-30 | Kepala BU, Finance Project, Treasury / Finance Grup, Finance PT | US-043, US-044, US-048 | FR-043, FR-044, FR-048 |
| UC-31 | Finance PT (Accountant PT asal), Sistem | US-056 | FR-056 |
| UC-32 | Finance PT, Admin Grup | US-058 | FR-058 |
| UC-33 | Finance Officer / Kasir (`FINANCE_OFFICER`) | US-059, US-SL-011, US-PU-013 | FR-059, FR-SL-011, FR-PU-013 |
| UC-34 | Accountant (`payment_entry.verify`, bukan pembuat) | US-PU-013 (AC-PU-013c) | FR-PU-013; FSD R-33.7, SOD-10 |

## 3. Swimlane proses

Setiap swimlane memakai lane per role/komponen sesuai FSD §3.1. Setiap penolakan ditulis dengan alasannya, diikuti kode pesan validasi dalam kurung, mis. "Tolak: voucher sudah pernah direversal (ACC-VAL-021)". Kode ACC-VAL menunjuk ke katalog pesan di `Spesifikasi-Fungsional_DOC-09.md` §6 dan panduan penanganan di `SOP-dan-Panduan-Pengguna_DOC-11.md` SOP-16.

| ID | Proses | Lane | SOP terkait |
|---|---|---|---|
| SWL-01 | Siklus bulanan end-to-end | Modul operasional ERP, Accountant, Approver, Accounting Service, Controller, Finance Manager/Auditor | SOP-05–SOP-07, SOP-10, SOP-17 |
| SWL-02 | Posting voucher manual (termasuk Payment Entry dan verifikasi pengeluaran) | Finance Officer, Accountant, Approver, Accounting Service, Modul operasional ERP | SOP-05–SOP-07, SOP-34 (draft) |
| SWL-03 | Initial setup dan aktivasi pembukuan | Tenant Admin, Finance Admin, Accounting Service, Controller | SOP-01–SOP-04 |
| SWL-04 | Penambahan Accounting Dimension | Finance Admin, Accounting Service, Background Worker, Pengguna | SOP-03 |
| SWL-05 | Transaksi modul operasional ERP ke GL | Modul operasional ERP, Integration Inbox, Posting, Approver, Finance Admin | SOP-14 |
| SWL-06 | Koreksi dan reversal | Accountant, Accounting Service, Approver | SOP-08 |
| SWL-07 | Impor saldo awal | Finance Admin, Accounting Service, Controller | SOP-09 |
| SWL-08 | Tutup dan reopen periode | Controller, Accounting Service, Accountant, Finance Manager | SOP-10, SOP-11 |
| SWL-09 | Pelaporan, drill-down, dan ekspor | Pengguna laporan, Reporting Service, Background Worker, Auditor | SOP-12, SOP-13 |
| SWL-10 | Penanganan pesan gagal dan rekonsiliasi | Accounting Service, Finance Admin, Controller, Modul operasional ERP | SOP-14, SOP-15 |
| SWL-11 | Pengelolaan user dan role | Pemilik proses, Tenant Admin, Accounting Service, Auditor | SOP-18 |
| SWL-12 | Akses dukungan platform | Operator platform, Tenant Admin, Accounting Service | SOP-19 |
| SWL-13 | Rekonsiliasi bank tingkat Organisasi | Treasury Grup, Accounting Service, Finance PT, Penandatangan Grup | SOP-21 |
| SWL-14 | Inisiasi PT untuk project baru | Manajemen, Admin Grup, Accounting Service, Finance PT | SOP-23 |
| SWL-15 | Pemindahan dana antar-project dan pemantauan saldo | Finance PT, Accounting Service, Treasury Grup | SOP-22 |
| SWL-16 | Jurnal antar-PT berpasangan | Accountant PT asal, Approver (Voucher Pengeluaran, usulan), Sistem, PT lawan, Treasury Grup | SOP-26 |
| SWL-17 | Voucher Pengeluaran (WFT-08) | Pembuat (Staf Procurement atau Finance Officer), Kepala Procurement, Accountant, Approver, Finance Controller, Sistem, Finance Officer | SOP-41, SOP-29, SOP-30, SOP-34 (draft) |

### 3.1 SWL-01 Siklus bulanan end-to-end

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Modul operasional ERP"]
        S1["Kirim transaksi harian"]
    end
    subgraph L2["Accountant"]
        A1["Catat jurnal manual dan akrual"]
        A2["Posting voucher approved<br/>(voucher.post, boleh juga Approver)"]
        A3["Selesaikan item checklist"]
    end
    subgraph L3["Approver"]
        P1["Review dan approve"]
    end
    subgraph L4["Accounting Service"]
        C1["Validasi dan auto-post transaksi sumber"]
        C2["GL dan saldo diperbarui"]
        C3["Blokir posting periode tertutup"]
    end
    subgraph L5["Controller"]
        K1["Rekonsiliasi integrasi"]
        K2["Jalankan checklist pre-close"]
        K3{"Item blocking lolos?"}
        K4["Tutup periode"]
    end
    subgraph L6["Finance Manager / Auditor"]
        F1["Laporan bulanan final"]
        F2["Review dan drill-down"]
    end

    S1 --> C1
    C1 --> C2
    A1 --> P1
    P1 --> A2
    A2 --> C2
    C2 --> K1
    K1 --> K2
    K2 --> K3
    K3 -->|"Tidak"| A3
    A3 --> K2
    K3 -->|"Ya"| K4
    K4 --> C3
    C3 --> F1
    F1 --> F2
```

### 3.2 SWL-02 Posting voucher manual

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L0["Finance Officer"]
        F1["Buat draft Payment Entry"]
        F2["Submit atau perbaiki Payment Entry"]
    end
    subgraph L1["Accountant"]
        A1["Buat draft jurnal manual"]
        A2["Perbaiki error"]
        A3["Submit"]
        A4["Posting (voucher.post)"]
        A5{"Verifikasi pengeluaran<br/>Pending Verification:<br/>sah dan didukung bukti?"}
    end
    subgraph L2["Approver"]
        B1{"Approve?"}
    end
    subgraph L3["Accounting Service"]
        C1["Bulatkan dan simpan draft"]
        C2{"Validasi lolos?"}
        C6{"Payment Entry PAY tanpa<br/>PI terverifikasi (R-33.7)?"}
        C3["Routing approval dan cek SoD"]
        C7{"auto_post_after_approval<br/>= Ya (FDD-01)?"}
        C4["Validasi final, beri nomor, commit GL"]
        C5["Catat status dan audit"]
        C8["Bentuk voucher dari transaksi sumber,<br/>validasi (gagal: lihat SWL-05)"]
        C9{"Tipe voucher perlu approval?"}
    end
    subgraph L4["Modul operasional ERP"]
        D1["Kirim transaksi"]
        D2["Terima status dan GL reference"]
    end

    A1 --> C1
    F1 --> C1
    C1 -->|"Jurnal manual"| A3
    C1 -->|"Payment Entry"| F2
    A3 --> C2
    F2 --> C2
    C2 -->|"Tidak, jurnal manual"| A2
    A2 --> A3
    C2 -->|"Tidak, Payment Entry"| F2
    C2 -->|"Ya"| C6
    C6 -->|"Ya"| A5
    C6 -->|"Tidak"| C3
    A5 -->|"Verify, verifikator bukan pembuat<br/>(SOD-10, ACC-VAL-013)"| C3
    A5 -->|"Return ke Draft, alasan wajib"| F2
    C3 --> B1
    B1 -->|"Reject"| C5
    B1 -->|"Approve"| C7
    C7 -->|"Tidak"| A4
    C7 -->|"Ya"| C4
    A4 --> C4
    C4 --> C5
    D1 --> C8
    C8 --> C9
    C9 -->|"Tidak (FDD-02)"| C4
    C9 -->|"Ya"| C3
    C5 -->|"Voucher dari modul operasional"| D2
```

Swimlane ini merangkum tabel tanggung jawab pada `Alur-Proses-Lama-dan-Baru_DOC-05.md` §8, ditambah keputusan 12 Des 2026 (OQ-FIN-08):

- **Pembuat.** Jurnal manual dibuat Accountant. Payment Entry dibuat dan diajukan Finance Officer (`payment_entry.create`, `payment_entry.submit`); Finance Officer tidak menyetujui dan tidak memposting (FSD §3.1, §3.3).
- **Verifikasi pengeluaran (R-33.7).** Payment Entry jenis `PAY` yang tidak hanya dialokasikan ke Purchase Invoice terverifikasi masuk tahap **Pending Verification** dan diverifikasi Accountant (`payment_entry.verify`) sebelum masuk approval. Verifikator bukan pembuat (SOD-10). Verifikasi PI (R-36.10) sudah memenuhi syarat ini untuk utang pemasok, sehingga Payment Entry atas PI terverifikasi langsung ke approval. Penerimaan uang dan pindah dana antar-rekening bukan pengeluaran. Nama tahap mengikuti usulan DOC-24 WFT-01; mekanismenya **Perlu konfirmasi** (R-33.7).
- **Voucher dari modul operasional ERP** dibentuk dan divalidasi oleh sistem, bukan diajukan Accountant. Bila tipe vouchernya tidak memerlukan approval, posting dipicu sistem (FDD-02); dokumen operasional bernilai GL diposting tanpa approval voucher (BR-OPS-012), sedangkan Payment Entry tetap mengikuti approval tipe voucher. Penolakan validasi, karantina, dan retry digambar di SWL-05.
- **Posting setelah approval.** Bila tipe voucher memakai `auto_post_after_approval = Ya`, posting dijalankan sistem atas nama approver (FDD-01, R-09.3). Bila tidak, posting dilakukan pemegang `voucher.post` (Accountant atau Approver).

Persetujuan dilakukan di **Approval Inbox** (SCR-13, FD-09). SoD dicek terhadap **user**: user yang memegang dua role tetap tidak dapat menyetujui voucher yang ia ajukan sendiri (SOD-01, ACC-VAL-013), kecuali DBO: bila DBO yang mengajukan, langkah persetujuan DBO disetujui otomatis dan langkah berikutnya tetap berjalan (D-ORG-19, OQ-FIN-34 ditutup 11 Des 2026).

### 3.3 SWL-03 Initial setup dan aktivasi pembukuan

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Tenant Administrator"]
        T1["Buat user, role, dan scope Company"]
    end
    subgraph L2["Finance Administrator"]
        F1["Setup Wizard: presisi dan pembulatan"]
        F2["Buat Company status DRAFT"]
        F3["Fiscal year dan buat periode"]
        F4["COA dan Cost Center"]
        F5["Tetapkan akun dan CC round-off"]
        F6["Definisikan Accounting Dimension"]
        F7["Pengaturan dimensi per Company dan filter"]
        F8["Tipe voucher dan series default"]
        F9["Aturan approval"]
        F10["Klik Aktifkan Company"]
        F11["Lengkapi prasyarat yang kurang"]
    end
    subgraph L3["Accounting Service"]
        S1["Provisioning kolom dimensi"]
        S2{"Prasyarat aktivasi lengkap?"}
        S3["Company ACTIVE"]
    end
    subgraph L4["Controller"]
        C1["Template checklist tutup buku"]
        C2["Lanjut impor saldo awal SWL-07"]
    end

    T1 --> F1
    F1 --> F2
    F2 --> F3
    F3 --> F4
    F4 --> F5
    F5 --> F6
    F6 --> S1
    S1 --> F7
    F7 --> F8
    F8 --> F9
    F9 --> C1
    C1 --> F10
    F10 --> S2
    S2 -->|"Tidak: setup awal, akun round-off,<br/>atau series default belum ada<br/>(ACC-VAL-017, 018)"| F11
    F11 --> F10
    S2 -->|"Ya"| S3
    S3 --> C2
```

### 3.4 SWL-04 Penambahan Accounting Dimension

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Finance Administrator"]
        F1["Isi label, fieldname, master referensi"]
        F2["Perbaiki definisi"]
        F3["Klik Coba lagi"]
        F4["Atur pengaturan Company dan filter"]
    end
    subgraph L2["Accounting Service"]
        S1{"Fieldname valid?"}
        S2["Simpan status PENDING"]
    end
    subgraph L3["Background Worker"]
        W1["Tambah kolom di tabel target"]
        W2{"Berhasil?"}
        W3["Status FAILED, rollback, notifikasi"]
        W4["Status PROVISIONED, buat indeks, notifikasi"]
    end
    subgraph L4["Accountant / Finance Manager"]
        U1["Isi dimensi pada voucher"]
        U2["Filter laporan dengan tag dimensi"]
    end

    F1 --> S1
    S1 -->|"Tidak: nama kolom tidak valid<br/>atau sudah dipakai (ACC-VAL-024)"| F2
    F2 --> S1
    S1 -->|"Ya"| S2
    S2 --> W1
    W1 --> W2
    W2 -->|"Tidak"| W3
    W3 --> F3
    F3 --> W1
    W2 -->|"Ya"| W4
    W4 --> F4
    F4 --> U1
    U1 --> U2
```

### 3.5 SWL-05 Transaksi modul operasional ERP ke GL

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Modul operasional ERP"]
        M1["Kirim transaksi dan idempotency key"]
        M2["Perbaiki data, kirim dengan key baru"]
        M3["Terima status, nomor voucher, GL reference"]
    end
    subgraph L2["Integration Inbox"]
        I1{"Key sudah ada?"}
        I2["Kembalikan hasil sebelumnya"]
        I3["Tolak: key sama dipakai untuk isi transaksi berbeda (ACC-VAL-026)"]
        I4{"Company dan source sah?"}
        I5["Status QUARANTINED"]
    end
    subgraph L3["Voucher dan Posting Service"]
        V1["Bentuk voucher, bulatkan, validasi"]
        V2["Status VALIDATION_FAILED"]
        V3{"Perlu approval?"}
        V4["Posting atomik dan beri nomor"]
        V5{"Commit berhasil?"}
        V6["Status TECHNICAL_FAILURE"]
        V7["Status POSTED"]
    end
    subgraph L4["Approver"]
        A1["Approve voucher"]
    end
    subgraph L5["Finance Administrator"]
        F1["Coba Ulang dari Integration Monitor"]
        F2["Tindak lanjut karantina"]
    end

    M1 --> I1
    I1 -->|"Ya, payload sama"| I2
    I1 -->|"Ya, payload beda"| I3
    I1 -->|"Tidak"| I4
    I4 -->|"Tidak"| I5
    I5 --> F2
    I4 -->|"Ya"| V1
    V1 -->|"Gagal"| V2
    V2 --> M2
    M2 --> M1
    V1 -->|"Lolos"| V3
    V3 -->|"Ya"| A1
    A1 --> V4
    V3 -->|"Tidak"| V4
    V4 --> V5
    V5 -->|"Tidak"| V6
    V6 --> F1
    F1 --> V4
    V5 -->|"Ya"| V7
    V7 --> M3
    I2 --> M3
```

Catatan v0.6: untuk modul operasional **di dalam monolith** (Sales, Purchase, Stock, Inventory), FSD FD-41 dan DOC-17 §6.1 menetapkan pemanggilan jalur posting secara in-process dan sinkron dalam satu transaksi DB. Bila Accounting menolak, seluruh transaksi dibatalkan dan dokumen tetap Draft; tidak ada status QUARANTINED, TECHNICAL_FAILURE, atau Coba Ulang lewat inbox. Lane Integration Inbox, karantina, dan retry pada swimlane ini (serta SWL-10 dan SD-03) berlaku untuk sumber **eksternal**. Pemeriksaan idempotency key tetap berlaku untuk keduanya.

### 3.6 SWL-06 Koreksi dan reversal

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Accountant"]
        A1["Temukan kesalahan pada voucher POSTED"]
        A2["Klik Reversal, isi alasan"]
        A7["Terima tanggal default<br/>atau pilih tanggal lain"]
        A3["Pilih tanggal di periode terbuka"]
        A4["Posting reversal"]
        A5["Buat voucher koreksi, lanjut SWL-02"]
        A6["Revisi atau batalkan reversal"]
    end
    subgraph L2["Accounting Service"]
        S1{"Sudah pernah direversal?"}
        S2["Tolak: voucher sudah pernah direversal (ACC-VAL-021)"]
        S0["Isi tanggal default FDD-05: tanggal voucher asal<br/>bila periodenya OPEN, bila tidak<br/>tanggal pertama periode terbuka berikutnya"]
        S3{"Periode tanggal reversal OPEN?"}
        S4["Buat voucher REVERSAL, sisi terbalik"]
        S5["GL pembalik, voucher asal REVERSED"]
        S6{"Perlu voucher koreksi?"}
        S7["Selesai"]
    end
    subgraph L3["Approver"]
        P1{"Approve reversal?"}
    end

    A1 --> A2
    A2 --> S1
    S1 -->|"Ya"| S2
    S1 -->|"Tidak"| S0
    S0 --> A7
    A7 --> S3
    S3 -->|"Tidak: tanggal yang dipilih berada<br/>di periode CLOSED (ACC-VAL-003)"| A3
    A3 --> S3
    S3 -->|"Ya"| S4
    S4 --> P1
    P1 -->|"Reject"| A6
    P1 -->|"Approve"| A4
    A4 --> S5
    S5 --> S6
    S6 -->|"Ya"| A5
    S6 -->|"Tidak"| S7
```

Tanggal reversal mengikuti FSD FD-11: dialog Reversal mengisi tanggal default sesuai FDD-05 (R-11.1), pengguna boleh memilih tanggal lain, dan tanggal di periode CLOSED ditolak (R-11.6, ACC-VAL-003). Diagram 2.3 versi ringkas memakai aturan yang sama. Approval reversal mengikuti tipe voucher REVERSAL (R-11.3).

### 3.7 SWL-07 Impor saldo awal

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Finance Administrator"]
        F1["Siapkan file sesuai template"]
        F2["Unggah di Impor Saldo Awal"]
        F3["Perbaiki file"]
        F4["Ajukan batch"]
    end
    subgraph L2["Accounting Service"]
        S1["Preview: validasi dan ringkasan total"]
        S2{"Semua baris valid dan seimbang?"}
        S3["Buat dan posting voucher OPENING"]
    end
    subgraph L3["Controller"]
        C1["Rekonsiliasi dengan saldo sistem lama"]
        C2{"Approve?"}
        C3["Cek Trial Balance dan Saldo Awal Sementara nol"]
        C4["Sign-off go-live"]
    end

    F1 --> F2
    F2 --> S1
    S1 --> S2
    S2 -->|"Tidak, error per baris"| F3
    F3 --> F2
    S2 -->|"Ya"| F4
    F4 --> C1
    C1 --> C2
    C2 -->|"Tidak, REJECTED"| F3
    C2 -->|"Ya, SOD-03"| S3
    S3 --> C3
    C3 --> C4
```

### 3.8 SWL-08 Tutup dan reopen periode

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Controller"]
        C1["Mulai pre-close"]
        C2["Review item manual<br/>(pengecualian hanya untuk item manual)"]
        C3{"Item blocking lolos?"}
        C4["Klik Tutup Periode"]
        C5["Klik Buka Kembali dan isi alasan"]
        C6["Tutup ulang periode"]
    end
    subgraph L2["Accounting Service"]
        S1["Jalankan checklist otomatis<br/>CL-01 sampai CL-05 dan CL-07 sampai CL-12"]
        S2{"Periode sebelumnya CLOSED?"}
        S3["Tolak: periode sebelumnya belum ditutup (ACC-VAL-031)"]
        S4["Periode CLOSED, notifikasi, audit"]
        S5["Periode OPEN, audit"]
    end
    subgraph L3["Accountant"]
        A1["Selesaikan draft, posting, koreksi"]
        A2["Posting koreksi"]
    end
    subgraph L4["Finance Manager"]
        F1["Laporan final periode"]
        F2{"Perlu koreksi setelah close?"}
        F3["Selesai"]
    end

    C1 --> S1
    S1 --> C2
    C2 --> C3
    C3 -->|"Tidak: item checklist wajib<br/>belum terpenuhi (ACC-VAL-023)"| A1
    A1 --> S1
    C3 -->|"Ya"| C4
    C4 --> S2
    S2 -->|"Tidak"| S3
    S2 -->|"Ya"| S4
    S4 --> F1
    F1 --> F2
    F2 -->|"Tidak"| F3
    F2 -->|"Ya"| C5
    C5 --> S5
    S5 --> A2
    A2 --> C6
    C6 --> S4
```

### 3.9 SWL-09 Pelaporan, drill-down, dan ekspor

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Accountant / Finance Manager"]
        U1["Pilih laporan, periode, filter tag dimensi"]
        U2["Lihat hasil"]
        U3["Drill-down angka"]
        U4["Klik Ekspor"]
        U5["Unduh dari My Exports"]
    end
    subgraph L2["Reporting Service"]
        R1["Terapkan scope Company dan izin"]
        R2{"Laporan terlalu besar untuk interaktif?"}
        R3["Daftar GL entry, voucher, referensi sumber"]
    end
    subgraph L3["Background Worker"]
        W1["Buat file XLSX atau CSV dengan header filter"]
        W2["File kedaluwarsa 7 hari"]
    end
    subgraph L4["Auditor"]
        D1["Review laporan dan audit trail"]
    end

    U1 --> R1
    R1 --> R2
    R2 -->|"Tidak"| U2
    R2 -->|"Ya"| W1
    U2 --> U3
    U3 --> R3
    R3 --> D1
    U2 --> U4
    U4 --> W1
    W1 --> U5
    U5 --> W2
```

### 3.10 SWL-10 Penanganan pesan gagal dan rekonsiliasi

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Accounting Service"]
        S1["Deteksi pesan gagal melebihi ambang"]
        S2["Notifikasi"]
    end
    subgraph L2["Finance Administrator"]
        F1["Buka Integration Monitor"]
        F2{"Jenis status?"}
        F3["Coba Ulang"]
        F4["Minta perbaikan ke modul operasional ERP"]
        F5["Investigasi, tandai ditindaklanjuti"]
    end
    subgraph L3["Modul operasional ERP"]
        M1["Perbaiki dan kirim ulang dengan key baru"]
        M2["Kirim data pembanding rekonsiliasi"]
    end
    subgraph L4["Controller"]
        C1["Jalankan rekonsiliasi periode"]
        C2{"Ada MISSING atau AMOUNT_MISMATCH?"}
        C3["Koordinasi tindak lanjut"]
        C4["CL-04 PASS"]
    end

    S1 --> S2
    S2 --> F1
    F1 --> F2
    F2 -->|"TECHNICAL_FAILURE"| F3
    F2 -->|"VALIDATION_FAILED"| F4
    F2 -->|"QUARANTINED"| F5
    F4 --> M1
    F3 --> C1
    M1 --> C1
    F5 --> C1
    M2 --> C1
    C1 --> C2
    C2 -->|"Ya"| C3
    C3 --> F1
    C2 -->|"Tidak"| C4
```

### 3.11 SWL-11 Pengelolaan user dan role

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Pemilik proses / atasan"]
        O1["Ajukan akses user baru atau perubahan"]
        O2["Review akses berkala"]
    end
    subgraph L2["Tenant Administrator"]
        T1["Tetapkan role, scope Company, masa berlaku"]
        T2["Konfirmasi peringatan"]
        T3["Ekspor hak akses per user"]
        T4["Cabut atau ubah akses"]
    end
    subgraph L3["Accounting Service"]
        S1{"Cek SoD"}
        S2["Tolak, SOD-05"]
        S3["Simpan dan catat audit"]
    end
    subgraph L4["Auditor"]
        D1["Review audit perubahan akses"]
    end

    O1 --> T1
    T1 --> S1
    S1 -->|"Dilarang"| S2
    S1 -->|"Perlu pengawasan SOD-07"| T2
    T2 --> S3
    S1 -->|"Lolos"| S3
    S3 --> D1
    T3 --> O2
    O2 --> T4
    T4 --> S1
```

### 3.12 SWL-12 Akses dukungan platform

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Operator platform"]
        P1["Ajukan sesi: alasan, scope, mode, durasi"]
        P2["Mulai sesi dukungan"]
        P3["Akhiri sesi"]
    end
    subgraph L2["Tenant Administrator"]
        T1{"Setujui?"}
        T2["Tinjau log aksi sesi"]
    end
    subgraph L3["Accounting Service"]
        S1["Status DENIED"]
        S2["Status APPROVED"]
        S3["Batasi aksi SOD-06 dan catat semua aksi"]
        S4["Sesi berakhir: kedaluwarsa atau diakhiri"]
    end

    P1 --> T1
    T1 -->|"Tidak"| S1
    T1 -->|"Ya"| S2
    S2 --> P2
    P2 --> S3
    S3 --> P3
    P3 --> S4
    S4 --> T2
```

### 3.13 SWL-13 Rekonsiliasi bank tingkat Organisasi

Rekonsiliasi semua rekening semua PT dilakukan di tingkat Organisasi (D-ORG-03). Siapa yang memposting jurnal dari rekening koran dan pemisahan penyiap–penandatangan diatur parameter CFG-P01–P03.

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Treasury Grup"]
        T1["Impor rekening koran CSV per rekening PT"]
        T2["Cocokkan manual atau tandai IGNORED dengan alasan"]
        T3["Buat jurnal dari baris rekening koran, pilih project<br/>usulan pro-rata saldo project"]
        T4["Posting jurnal"]
        T5["Ajukan rekonsiliasi untuk ditandatangani"]
    end
    subgraph L2["Accounting Service"]
        S1["Pencocokan otomatis: nominal, tanggal, referensi, kode project"]
        S2{"Semua baris cocok?"}
        S3{"Mode CFG-P01?"}
        S4["Tautkan baris ke jurnal bank, hitung saldo per project"]
        S5{"Masih ada mutasi tanpa project atau belum ditindaklanjuti?"}
        S6["Tolak: rekonsiliasi belum dapat ditandatangani (ACC-VAL-038)"]
        S7{"Penanda tangan berbeda dari penyiap, atau CFG-P03 = Ya?"}
        S8["Tolak: penyiap tidak boleh menandatangani (ACC-VAL-013, SOD-09)"]
        S9["Rekonsiliasi SIGNED, CL-07 terpenuhi, audit"]
    end
    subgraph L3["Finance PT"]
        F1["Posting draft jurnal dari rekening koran<br/>pemosting berbeda dari pembuat bila CFG-P02 = Tidak"]
    end
    subgraph L4["Penandatangan Grup"]
        G1["Tandatangani rekonsiliasi"]
    end

    T1 --> S1
    S1 --> S2
    S2 -->|"Ya"| T5
    S2 -->|"Tidak"| T2
    T2 -->|"Mutasi belum dicatat di buku"| T3
    T2 -->|"Cocok manual"| S4
    T3 --> S3
    S3 -->|"PREPARE: draft ke PT"| F1
    S3 -->|"PREPARE_POST"| T4
    F1 --> S4
    T4 --> S4
    S4 --> T5
    T5 --> S5
    S5 -->|"Ya"| S6
    S6 --> T2
    S5 -->|"Tidak"| G1
    G1 --> S7
    S7 -->|"Tidak"| S8
    S7 -->|"Ya"| S9
```

### 3.14 SWL-14 Inisiasi PT untuk project baru

Organisasi bebas memilih PT mana dan berapa banyak yang terlibat di setiap project (D-ORG-05). PT baru disiapkan dari template grup (FR-049), PT lama dipakai ulang.

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Manajemen"]
        M1["Setujui project baru, pilih PT yang terlibat"]
        M2["Project selesai"]
    end
    subgraph L2["Admin Grup"]
        A1["Buat node Project di bawah BU atau project induk"]
        A2{"PT sudah ada di sistem?"}
        A3["Inisiasi PT dari template grup"]
        A4["Tugaskan PT ke project<br/>berlaku mulai tanggal project"]
        A5["Akhiri penugasan: isi tanggal selesai"]
    end
    subgraph L3["Accounting Service"]
        S1["Salin COA grup, kebijakan, tipe voucher, series, aturan approval, checklist"]
        S2["Perbarui filter dimensi project dan daftar project per rekening"]
        S3{"Project ditugaskan ke PT pada tanggal posting?"}
        S4["Tolak: project tidak ditugaskan ke PT pada tanggal posting (ACC-VAL-033)"]
        S5["Posting diterima"]
        S6["PT tetap aktif dan dapat ditugaskan ke project lain"]
    end
    subgraph L4["Finance PT"]
        F1["Daftarkan rekening bank PT"]
        F2["Catat transaksi bertanda project"]
    end

    M1 --> A1
    A1 --> A2
    A2 -->|"Tidak"| A3
    A3 --> S1
    S1 --> F1
    F1 --> A4
    A2 -->|"Ya"| A4
    A4 --> S2
    S2 --> F2
    F2 --> S3
    S3 -->|"Tidak"| S4
    S3 -->|"Ya"| S5
    S5 --> M2
    M2 --> A5
    A5 --> S6
```

### 3.15 SWL-15 Pemindahan dana antar-project dan pemantauan saldo

Rekening boleh dipakai beberapa project (D-ORG-02). Pemindahan dana di rekening yang sama tidak menimbulkan mutasi bank. Saldo per project dipantau dengan peringatan dini (D-ORG-07, R-BANK-03, R-BANK-06).

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Finance PT"]
        F1["Ajukan pemindahan dana project A ke project B dalam rekening yang sama"]
    end
    subgraph L2["Accounting Service"]
        S1{"Kedua project terdaftar di rekening?"}
        S2["Tolak: project tidak terdaftar di rekening (ACC-VAL-035)"]
        S3["Jurnal internal: bank project B bertambah, bank project A berkurang<br/>pasangan akun Rekening antar-project"]
        S4{"Seimbang per project?"}
        S5["Tolak: voucher tidak seimbang per project (ACC-VAL-034)"]
        S6{"Saldo project A setelah posting?"}
        S7["Peringatan: saldo project mendekati negatif (ACC-WARN-001)"]
        S8{"CFG-P05 blokir saldo negatif?"}
        S9["Tolak: posting membuat saldo project negatif (ACC-VAL-037)"]
        S10["Peringatan: saldo project negatif (ACC-WARN-002)"]
        S11["Posting. Tidak ada mutasi di rekening koran"]
    end
    subgraph L3["Treasury Grup"]
        T1["Pantau saldo per project di Ringkasan dan daftar rekening"]
    end

    F1 --> S1
    S1 -->|"Tidak"| S2
    S1 -->|"Ya"| S3
    S3 --> S4
    S4 -->|"Tidak"| S5
    S4 -->|"Ya"| S6
    S6 -->|"Di atas batas CFG-P04"| S11
    S6 -->|"Di bawah batas CFG-P04"| S7
    S7 --> S11
    S6 -->|"Negatif"| S8
    S8 -->|"Ya"| S9
    S8 -->|"Tidak"| S10
    S10 --> S11
    S11 --> T1
```

### 3.16 SWL-16 Jurnal antar-PT berpasangan

Satu voucher hanya untuk satu PT (D-ORG-15). Sisi PT lawan dibuat otomatis sebagai voucher pasangan: 1130 Piutang antar-PT di satu PT berpasangan dengan 2140 Utang antar-PT di PT lawan, dan kedua voucher saling bertaut lewat `inter_company_ref_id` (FR-056, FD-30, DR-027). Pola ini mengikuti Inter Company Journal Entry ERPNext.

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Accountant PT asal"]
        A1["Buat voucher untuk PT asal<br/>manual atau dari template jurnal (FR-058)"]
        A2["Isi PT lawan, akun dan project di sisi PT lawan<br/>untuk setiap baris 1130 atau 2140"]
        A3["Perbaiki voucher"]
        A4["Ajukan pembatalan voucher"]
    end
    subgraph L5["Approver: Voucher Pengeluaran (usulan)"]
        V1["Otorisasi Voucher Pengeluaran<br/>dengan alokasi ke beberapa PT (SWL-17)"]
    end
    subgraph L2["Sistem"]
        V2["Pecah alokasi per PT (BR-OPS-031):<br/>PT pembayar D 1130 / K akun porsi,<br/>PT lain D akun porsi / K 2140<br/>dokumen pemosting: Perlu konfirmasi"]
        S1{"Ada akun atau rekening milik PT lain di voucher?"}
        S2["Tolak: voucher memuat akun atau rekening milik PT lain (ACC-VAL-039)"]
        S3{"Baris antar-PT lengkap dengan PT lawan?"}
        S4["Tolak: PT lawan wajib diisi (ACC-VAL-036)"]
        S5{"Seimbang per PT dan per project?"}
        S6["Tolak: voucher tidak seimbang per project (ACC-VAL-034)"]
        S7{"Periode PT lawan terbuka dan project ditugaskan ke PT lawan?"}
        S8["Tolak seluruhnya: pasangan tidak bisa dibuat<br/>kode pesan sesuai penyebab"]
        S9["Posting voucher PT asal dan voucher pasangan PT lawan<br/>dalam satu transaksi, saling bertaut inter_company_ref_id"]
        S10["Balik kedua voucher dalam satu transaksi (DR-027)"]
    end
    subgraph L3["PT lawan"]
        P1["Terima voucher pasangan: 2140 atau 1130<br/>dengan akun dan project sisi lawan"]
        P2["Tinjau di buku PT lawan<br/>tidak bisa diubah terpisah dari pasangannya"]
    end
    subgraph L4["Treasury Grup"]
        T1["Cocokkan mutasi bank masing-masing PT<br/>saat rekonsiliasi (SWL-13)"]
        T2["Pantau saldo 1130 dan 2140 antar-PT<br/>tanpa eliminasi di fase pertama"]
    end

    A1 --> A2
    A2 --> S1
    S1 -->|"Ya"| S2
    S2 --> A3
    S1 -->|"Tidak"| S3
    S3 -->|"Tidak"| S4
    S4 --> A3
    S3 -->|"Ya"| S5
    S5 -->|"Tidak"| S6
    S6 --> A3
    S5 -->|"Ya"| S7
    S7 -->|"Tidak"| S8
    S8 --> A3
    S7 -->|"Ya"| S9
    A3 --> A2
    S9 --> P1
    P1 --> P2
    S9 --> T1
    T1 --> T2
    A4 --> S10
    S10 --> P1
    V1 --> V2
    V2 --> S9
```

Catatan: kode pesan untuk "PT lawan wajib diisi" mengikuti penanda antar-PT CFG-P06 (ACC-VAL-036). Voucher pasangan di PT lawan **tidak** memerlukan approval terpisah (D-ORG-18, ditetapkan 7 Des 2026): keduanya diposting bersamaan setelah voucher PT asal disetujui.

Jalur kedua (lane Approver, diputuskan 16 Des 2026, DOC-25 B2/TA-08): pasangan antar-PT juga **dibentuk otomatis** dari Voucher Pengeluaran yang dialokasikan ke beberapa PT (BR-OPS-031, FR-PU-021). Saat voucher diotorisasi, layanan domain memecah alokasi per PT: PT pembayar (PT yang tertera di invoice/kontrak) mencatat seluruh utang/pembayaran ke vendor, sedangkan porsi PT lain dipindahkan dengan pasangan 1130/2140 tanpa approval PT lawan (D-ORG-18). Alokasi ke PT lain hanya untuk beban, jasa, dan non-stok; barang STOCK dipindah lewat transfer antar-PT (OPS-VAL-047, usulan). Jurnalnya dibentuk saat otorisasi terakhir voucher (DOC-25 K20). Bila satu PT gagal, misalnya periodenya tertutup, semuanya dibatalkan dan voucher tetap menunggu otorisasi (FSD R-30.3). Alur lengkap voucher ada di SWL-17.

### 3.17 SWL-17 Voucher Pengeluaran (WFT-08)

> Layarnya disetujui 31 Des 2026 (DOC-25 K96, DOC-09 FD-43). Swimlane ini menggambar template WFT-08 di [DOC-24 §10.9](Usulan-Modul-Workflow_DOC-24.md) (modul workflow dipilih 17 Des 2026, OQ-WF-01 ditutup, DOC-25 K5), serta FR-PU-021 dan BR-OPS-031 di [DOC-18](../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md). Voucher Pengeluaran (`DISBURSEMENT_VOUCHER`) adalah dokumen internal Finance per tagihan; entitasnya **Usulan** di DOC-20 §4.7C dan sudah ada di draf SQL (DOC-25 K94), menunggu telaah Tech Lead.

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph L1["Pembuat"]
        P1["Staf Procurement: buat voucher dari tagihan PO<br/>lampiran invoice, SJ, foto,<br/>bagian yang ditanggung PT lain bila ada"]
        P2["Finance Officer: buat voucher penggantian<br/>Belanja Langsung / non-PO yang sudah Approved (WFT-05)"]
        P3["Perbaiki dan ajukan ulang"]
    end
    subgraph L2["Kepala Procurement"]
        K1{"Acknowledge?<br/>Pending Acknowledgement"}
    end
    subgraph L3["Accountant"]
        V1{"Verify?<br/>Pending Verification"}
    end
    subgraph L4["Approver / Finance"]
        Z1{"Authorize?<br/>Pending Approval"}
    end
    subgraph L7["Finance Controller"]
        Z2{"Authorize?<br/>Pending Level 2 Approval"}
    end
    subgraph L5["Sistem"]
        S1{"Validasi layanan domain lolos?"}
        S2["Tolak: kode pesan sesuai penyebab<br/>(OPS-SOD-09, OPS-VAL-042, 044, 047)"]
        S3{"Sumber voucher?"}
        S4{"Alokasi ke lebih dari satu PT?"}
        S5["Pecah alokasi per PT dan bentuk pasangan<br/>antar-PT 1130/2140 (BR-OPS-031, SWL-16)"]
        S8{"Nilai tagihan mencapai<br/>batas CFG-H01?"}
        S6["Voucher Approved"]
        S7["Voucher Rejected"]
    end
    subgraph L6["Finance Officer"]
        F1["Buat Payment Entry ke vendor atau penggantian<br/>boleh bertahap, lanjut SWL-02"]
    end

    P1 --> S1
    P2 --> S1
    P3 --> S1
    S1 -->|"Tidak"| S2
    S2 --> P3
    S1 -->|"Ya"| S3
    S3 -->|"PO, atau jenis biaya<br/>diketahui Procurement"| K1
    S3 -->|"Belanja Langsung / non-PO lainnya"| V1
    K1 -->|"Acknowledge, bukan pembuat"| V1
    K1 -->|"Return, alasan wajib"| P3
    V1 -->|"Verify, bukan pembuat<br/>atau yang mengetahui"| Z1
    V1 -->|"Return, alasan wajib"| P3
    Z1 -->|"Authorize, berbeda dari semua<br/>pelaku sebelumnya (OPS-SOD-09)"| S8
    S8 -->|"Ya"| Z2
    S8 -->|"Tidak"| S4
    Z2 -->|"Authorize, orang berbeda"| S4
    Z2 -->|"Return, alasan wajib"| P3
    Z2 -->|"Reject, alasan wajib"| S7
    Z1 -->|"Return, alasan wajib"| P3
    Z1 -->|"Reject, alasan wajib"| S7
    S7 -->|"Revise"| P3
    S4 -->|"Ya"| S5
    S4 -->|"Tidak"| S6
    S5 --> S6
    S6 --> F1
```

Catatan:

- **Validasi layanan domain** saat submit (DOC-24 WFT-08): PO/SPK sumber sudah approved (OPS-SOD-09), bukti yang harus ada saat diajukan lengkap dan bagian yang dipindah tidak melebihi nilai biayanya (OPS-VAL-042), termin SPK tidak melebihi progres (OPS-VAL-044), dan item STOCK tidak dialokasikan ke PT lain (OPS-VAL-047, usulan).
- **Pembuat.** Voucher sumber PO/SPK dibuat Staf Procurement. Voucher penggantian Belanja Langsung/non-PO dibuat Finance, termasuk Finance cabang di bawah HO (`FINANCE_OFFICER`, `disbursement_voucher.create`; DOC-25 K3) dan langsung ke verifikasi Accounting (**Usulan**).
- **SoD.** Pembuat, yang mengetahui, verifikator, dan pengotorisasi harus orang berbeda (OPS-SOD-09). Finance pembuat voucher non-PO boleh membuat Payment Entry-nya, sedangkan pengotorisasinya tidak boleh (OPS-SOD-11).
- **Pembayaran.** Payment Entry dibuat Finance Officer setelah voucher Approved (FR-PU-021, FR-PU-013) dan mengikuti SWL-02. Payment Entry dari voucher yang sudah diverifikasi dan diotorisasi tidak diverifikasi atau disetujui ulang (OQ-WF-11 ditutup 17 Des 2026, DOC-25 K6).
- **Jurnal antar-PT.** Lihat catatan jalur kedua di SWL-16.
- **Batal.** Setelah Approved dan sebelum ada Payment Entry, pembuat mengajukan batal. Yang memutuskan pemegang hak otorisasi di tingkat terakhir, bukan harus orang yang sama (DOC-25 K96).

## 4. Sequence diagram

### 4.1 SD-01 Resolusi konteks tenant pada setiap request

```mermaid
sequenceDiagram
    autonumber
    participant U as Pengguna / Service
    participant MW as Tenant Context Middleware
    participant P as erp_master
    participant AZ as Authorization
    participant S as Service Accounting
    participant DB as DB tenant_x

    U->>MW: Request + kredensial
    MW->>P: Resolve tenant, status, dan rute DB dari sesi (atau cache tervalidasi)
    alt Tenant tidak dikenal, status bukan ACTIVE, atau konteks kosong
        MW-->>U: Ditolak + correlation ID
    else Tenant ACTIVE
        MW->>DB: Ambil koneksi dari pool DB tenant_x (kredensial khusus tenant), BEGIN
        MW->>AZ: Cek permission aksi dan scope Company
        alt Tidak berwenang
            AZ->>DB: Audit event DENIED
            AZ-->>U: Ditolak tanpa membocorkan data
        else Berwenang
            AZ->>S: Teruskan perintah
            S->>DB: Query / command di DB tenant
            S->>DB: COMMIT
            S-->>U: Respons
        end
    end
    Note over MW,DB: Satu database per tenant (MT-02, MT-04, MT-05). Koneksi hanya ke DB tenant yang dirutekan, pool dibatasi per database
```

### 4.2 SD-02 Voucher manual: draft, submit, approval, posting

```mermaid
sequenceDiagram
    autonumber
    actor PB as Pembuat
    actor ACC as Accountant
    participant VS as Voucher Service
    participant VE as Validation Engine
    participant WF as Approval Workflow
    actor APR as Approver
    participant PE as Posting Engine
    participant NUM as Numbering Service
    participant DB as DB tenant

    Note over PB,ACC: Pembuat = Accountant untuk jurnal manual, Finance Officer untuk Payment Entry
    PB->>VS: Simpan draft (header + baris)
    VS->>VS: Bulatkan nominal sesuai ACCOUNTING_SETUP
    VS->>DB: INSERT VOUCHER status DRAFT + VOUCHER_LINE
    VS-->>PB: voucher_id + draft_ref
    PB->>VS: Submit
    VS->>VE: Validasi akun, periode, balance, Cost Center, dimensi, filter
    alt Validasi gagal
        VE-->>PB: Error per baris, status tetap DRAFT
    else Validasi lolos
        opt Payment Entry PAY tanpa PI terverifikasi (R-33.7)
            VS->>DB: Status SUBMITTED, tahap Pending Verification
            VS-->>ACC: Tugas verifikasi di Approval Inbox
            ACC->>VS: Verify, atau Return dengan alasan
            VS->>VS: Cek SOD-10, verifikator bukan pembuat (ACC-VAL-013)
            Note over ACC,VS: Return mengembalikan voucher ke DRAFT dan alur berhenti di sini
        end
        VS->>WF: Tentukan approval rule
        WF->>DB: Status SUBMITTED + WORKFLOW_TASK
        WF-->>APR: Tugas approval
        APR->>WF: Keputusan
        alt Reject
            WF->>DB: Status REJECTED + alasan + WORKFLOW_ACTION_LOG
            WF-->>PB: Voucher ditolak, dapat direvisi sesuai policy
        else Approve
            WF->>WF: Cek SoD, approver bukan pembuat
            WF->>DB: Status APPROVED + WORKFLOW_ACTION_LOG
            ACC->>PE: Posting oleh pemegang voucher.post, atau sistem bila auto-post (FDD-01)
            PE->>DB: BEGIN, lock baris periode
            PE->>VE: Validasi ulang final
            PE->>NUM: Minta nomor untuk series dan bucket
            NUM->>DB: SELECT FOR UPDATE NUMBERING_SEQUENCE, next_number + 1
            PE->>DB: INSERT POSTING_BATCH + GL_ENTRY, status POSTED, audit
            PE->>DB: COMMIT
            PE-->>ACC: Nomor voucher + GL reference
        end
    end
```

Blok `opt` hanya berlaku untuk Payment Entry jenis `PAY` yang tidak hanya dialokasikan ke Purchase Invoice terverifikasi (FSD R-33.7, SOD-10). Pemetaan ke tahap Pending Verification mengikuti usulan DOC-24 WFT-01; mekanismenya **Perlu konfirmasi**. Pemanggil posting digambar sebagai Accountant; Approver juga memegang `voucher.post`, sedangkan Finance Officer tidak.

### 4.3 SD-03 Transaksi dari modul operasional ERP dengan idempotency dan retry

```mermaid
sequenceDiagram
    autonumber
    participant SRC as Modul operasional ERP
    participant IN as Integration Inbox
    participant VS as Voucher Service
    participant PE as Posting Engine
    participant DB as DB tenant

    SRC->>IN: Kirim transaksi + idempotency_key + schema_version
    IN->>DB: Cari INTEGRATION_MESSAGE by source + key
    alt Key ada dan payload_hash sama
        IN-->>SRC: Status dan hasil sebelumnya, tanpa proses ulang
    else Key ada tetapi payload_hash berbeda
        IN-->>SRC: Konflik idempotency
    else Pesan baru
        IN->>DB: INSERT INTEGRATION_MESSAGE status RECEIVED
        IN-->>SRC: correlation_id + RECEIVED
        IN->>VS: Bentuk voucher dari payload
        alt Company atau source tidak sah
            VS->>DB: Status QUARANTINED
        else Validasi bisnis gagal
            VS->>DB: Status VALIDATION_FAILED + error_code
        else Perlu approval
            VS->>DB: Voucher SUBMITTED, pesan PENDING_APPROVAL
        else Boleh langsung posting
            VS->>PE: Posting dengan idempotency_key
            PE->>DB: Transaksi atomik POSTING_BATCH + GL + nomor
            alt Error teknis
                PE->>DB: Rollback, status TECHNICAL_FAILURE, INTEGRATION_ATTEMPT
            else Berhasil
                PE->>DB: Pesan POSTED + voucher_id
            end
        end
    end
    SRC->>IN: Cek status by correlation_id
    IN-->>SRC: Status, nomor voucher, GL reference, error aman
```

Urutan ini menggambarkan sumber eksternal yang memanggil API FD-17. Modul operasional di dalam monolith memanggil jalur posting secara sinkron dalam transaksi yang sama: `INTEGRATION_MESSAGE` ditulis sebagai jejak dan pengaman idempotency, dan kegagalan membatalkan seluruh transaksi tanpa retry (FD-41, DOC-17 §6.1; lihat catatan SWL-05).

### 4.4 SD-04 Tutup dan buka kembali periode

```mermaid
sequenceDiagram
    autonumber
    actor CT as Controller
    participant PS as Period Service
    participant CK as Checklist Runner
    participant DB as DB tenant

    CT->>PS: Mulai pre-close periode
    PS->>DB: INSERT PERIOD_CLOSE_RUN
    PS->>CK: Jalankan item otomatis
    CK->>DB: Cek voucher DRAFT/SUBMITTED/APPROVED, pesan gagal, rekonsiliasi
    CK->>DB: PERIOD_CLOSE_RESULT per item
    CT->>PS: Review item manual, pengecualian hanya untuk item manual (R-14.1)
    CT->>PS: Close periode
    PS->>PS: Cek permission period.close, periode sebelumnya, dan item blocking
    alt Periode sebelumnya belum CLOSED (R-14.2)
        PS-->>CT: Close ditolak (ACC-VAL-031)
    else Ada item blocking gagal
        PS-->>CT: Close ditolak + daftar item (ACC-VAL-023)
    else Semua lolos
        PS->>DB: BEGIN, lock baris ACCOUNTING_PERIOD
        PS->>DB: Status CLOSED + PERIOD_STATUS_EVENT + audit
        PS->>DB: COMMIT
        PS-->>CT: Periode tertutup, posting baru diblokir
    end
    opt Reopen
        CT->>PS: Reopen + alasan
        PS->>PS: Cek permission period.reopen dan alasan wajib
        PS->>DB: Status OPEN + PERIOD_STATUS_EVENT + audit
        PS-->>CT: Periode dibuka kembali
    end
```

### 4.5 SD-05 Definisi dan provisioning Accounting Dimension

```mermaid
sequenceDiagram
    autonumber
    actor FA as Finance Administrator
    participant DS as Dimension Service
    participant JOB as Background Worker
    participant DB as DB tenant

    FA->>DS: Buat dimensi (label, fieldname, reference_entity)
    DS->>DS: Validasi fieldname snake_case, unik, tidak reserved
    alt Tidak valid
        DS-->>FA: Ditolak, tanpa perubahan skema
    else Valid
        DS->>DB: INSERT DIMENSION_DEFINITION column_status PENDING
        DS->>JOB: Antrekan provisioning
        JOB->>DB: BEGIN DDL
        loop Setiap tabel di DIMENSION_COLUMN_TARGET
            JOB->>DB: ADD COLUMN fieldname uuid NULL + FK ke master
        end
        alt DDL gagal
            JOB->>DB: ROLLBACK, column_status FAILED + audit
        else DDL berhasil
            JOB->>DB: COMMIT, column_status PROVISIONED + audit
            JOB->>DB: CREATE INDEX CONCURRENTLY per tabel target
        end
        FA->>DS: Atur DIMENSION_COMPANY_SETTING dan DIMENSION_FILTER
        DS-->>FA: Dimensi siap di voucher dan filter laporan
    end
```

### 4.6 SD-06 Koreksi melalui reversal

```mermaid
sequenceDiagram
    autonumber
    actor ACC as Accountant
    participant VS as Voucher Service
    participant WF as Approval Workflow
    participant PE as Posting Engine
    participant DB as DB tenant

    ACC->>VS: Minta reversal voucher POSTED + alasan
    VS->>DB: Cek voucher asal POSTED dan belum direversal
    VS->>VS: Tentukan tanggal posting reversal sesuai policy periode
    VS->>DB: INSERT voucher REVERSAL, baris sisi terbalik, reversal_of_voucher_id
    VS->>WF: Ajukan approval sesuai aturan
    WF-->>VS: Approved
    VS->>PE: Posting reversal
    PE->>DB: BEGIN, nomor dari series REVERSAL, GL_ENTRY dengan reverses_gl_entry_id
    PE->>DB: Voucher asal REVERSED, audit, COMMIT
    PE-->>ACC: Nomor reversal + relasi ke voucher asal
    opt Voucher koreksi pengganti
        ACC->>VS: Buat voucher baru dengan corrects_voucher_id
    end
```

### 4.7 SD-07 Laporan dengan filter dimensi dan drill-down

```mermaid
sequenceDiagram
    autonumber
    actor FM as Finance Manager
    participant RS as Reporting Service
    participant DB as DB tenant

    FM->>RS: Pilih laporan, Company, periode
    FM->>RS: Pilih dimensi Project, ketik kode atau nama
    RS->>DB: Cari record master reference_entity sesuai scope Company
    RS-->>FM: Daftar nilai seperti tag
    FM->>RS: Pilih nilai, jalankan laporan
    RS->>RS: Terjemahkan nilai ke key, sertakan turunan bila hierarkis
    RS->>DB: SUM GL_ENTRY WHERE company_id, periode, project IN keys
    RS-->>FM: Hasil laporan
    FM->>RS: Drill-down satu angka
    RS->>DB: GL_ENTRY detail dengan filter yang sama
    RS-->>FM: Daftar GL entry dan voucher, sumber sesuai izin
```

### 4.8 SD-08 Impor dan pencocokan rekening koran

```mermaid
sequenceDiagram
    autonumber
    actor TG as Treasury Grup
    participant BS as Bank Reconciliation Service
    participant VS as Voucher Service
    participant PE as Posting Engine
    participant DB as DB tenant
    actor FP as Finance PT

    TG->>BS: Unggah CSV rekening koran satu rekening PT
    BS->>DB: Simpan BANK_STATEMENT dan BANK_STATEMENT_LINE
    BS->>DB: Ambil GL_ENTRY akun bank rekening ini yang belum cocok
    BS->>BS: Cocokkan nominal, tanggal, referensi, kode project
    BS->>DB: BANK_RECON_MATCH AUTO, baris MATCHED
    BS-->>TG: Ringkasan cocok dan belum cocok
    alt Mutasi ada di bank, belum dicatat di buku
        TG->>VS: Buat jurnal dari baris rekening koran
        VS->>VS: Usulan project pro-rata saldo atau project default rekening
        alt CFG-P01 = PREPARE
            VS->>DB: Voucher DRAFT di Company PT
            VS-->>FP: Tugas posting
            FP->>PE: Posting
        else CFG-P01 = PREPARE_POST
            TG->>PE: Posting
        end
        PE->>PE: Cek SOD-08 bila CFG-P02 = Tidak, cek rekening dan project terdaftar
        PE->>DB: GL_ENTRY dengan bank_account_id dan project, status POSTED
        BS->>DB: Tautkan baris ke GL_ENTRY, MATCHED MANUAL
    else Ada di buku, belum muncul di bank
        BS->>DB: Catat sebagai item dalam perjalanan
    end
    TG->>BS: Ajukan tanda tangan rekonsiliasi
    BS->>DB: Cek tidak ada baris tanpa project atau belum ditindaklanjuti
    BS-->>TG: Siap ditandatangani, atau ditolak ACC-VAL-038
```

### 4.9 SD-09 Laporan berjenjang dengan scope baca

```mermaid
sequenceDiagram
    autonumber
    actor U as Kepala BU 2
    participant MW as Tenant Context Middleware
    participant AZ as Authorization
    participant RS as Reporting Service
    participant DB as DB tenant

    U->>MW: Buka Laba Rugi node Sub BU 2.1 - Project C1
    MW->>AZ: Cek report.view dan scope ORG_UNIT pengguna
    AZ->>DB: Project C1 turunan BU 2? lewat ORG_UNIT_CLOSURE
    alt Node di atas atau di samping scope
        AZ-->>U: Ditolak tanpa membocorkan data (ACC-VAL-014)
    else Dalam scope
        RS->>DB: Daftar project turunan node lewat ORG_UNIT_CLOSURE
        RS->>DB: SUM GL_ENTRY lintas Company WHERE project IN turunan
        RS->>RS: Kolom per anak node, cek Neraca seimbang
        RS-->>U: Laporan berlabel laporan manajemen, belum dieliminasi antar-PT
        U->>RS: Drill-down ke PT C1b porsi Project C1
        RS->>DB: GL_ENTRY Company PT C1b WHERE project = C1
        RS-->>U: Porsi PT di project, mutasi project lain disamarkan
    end
    Note over AZ,DB: Scope ORG_UNIT hanya memberi hak baca (BR-019)
```

Catatan v0.5 (D-ORG-16): jenjang laporan adalah Organisasi › BU › Project › sub-project, tanpa tingkat Sub BU. Daftar project turunan lewat ORG_UNIT_CLOSURE mencakup sub-project, sehingga laporan sebuah project = project itu sendiri + seluruh sub-project-nya. Prefiks Sub BU pada nama project (mis. "Sub BU 2.1 - Project C1") hanya label, bukan node laporan. Pengguna yang mengawasi beberapa project memiliki beberapa baris scope ORG_UNIT; setiap node diperiksa terhadap scope-nya masing-masing.

## 5. Arsitektur

### 5.1 CMP-01 Diagram komponen monolith

Diagram ini mengikuti arsitektur logis dan peta modul di [DOC-17 §4.1 dan §4.3](Blueprint-dan-Tech-Stack_DOC-17.md), dengan rincian komponen Accounting core dari FSD. Kotak bergaris putus-putus oranye = **Usulan** (belum disetujui); bergaris putus-putus abu-abu = disiapkan untuk sumber eksternal di masa depan.

```mermaid
flowchart TB
    subgraph Client["Klien"]
        WEB["Web App (SPA)<br/>form dari metadata, grid voucher,<br/>Approval Inbox, dashboard"]
    end
    EXT["Sumber eksternal (masa depan)<br/>service account INTEGRATION_SERVICE"]
    subgraph Edge["Edge"]
        LB["Load balancer / reverse proxy<br/>TLS, rate limit"]
    end
    subgraph App["Aplikasi monolith modular (stateless, minimal 2 instance)"]
        API["API layer REST/JSON + OpenAPI<br/>validasi input, kode ACC-VAL"]
        AUTH["Login dan sesi aplikasi (T4)<br/>akun dan sesi di erp_master"]
        CTX["Tenant context + AuthZ<br/>rute tenant dari erp_master, koneksi DB tenant,<br/>RBAC, scope Company dan ORG_UNIT, SoD"]
        subgraph Mods["Modul domain"]
            PLT["Platform<br/>tenant, user, role, scope,<br/>audit, notifikasi"]
            ORGM["Organisasi<br/>ORG_UNIT + closure,<br/>penugasan PT–Project,<br/>template PT, parameter grup"]
            subgraph ACCC["Accounting core"]
                ASET["Setup dan master<br/>Company, periode, COA,<br/>Cost Center, dimensi"]
                AVCH["Voucher dan validasi<br/>draft, submit, reversal,<br/>saldo awal, antar-PT, template"]
                AAPR["Approval voucher FD-09<br/>dijalankan modul workflow<br/>(WFT-01)"]
                APST["Posting engine, satu jalur (P3)<br/>nomor tanpa celah, pembulatan,<br/>GL append-only, ACCOUNT_BALANCE"]
                APER["Periode<br/>checklist, close, reopen"]
            end
            ARAP["AR / AP<br/>Sales Invoice, Purchase Invoice,<br/>Payment Entry"]
            BANK["Bank dan rekonsiliasi<br/>rekening, rekening koran,<br/>auto-match, tanda tangan"]
            RPT["Laporan dan Dashboard<br/>GL, TB, P&L, BS per node × PT,<br/>laporan berjenjang, ekspor"]
            OPS["Modul operasional ERP (DOC-18)<br/>Master data operasional, Sales,<br/>Purchase, Stock, Inventory<br/>persetujuan lewat modul workflow"]
            WFE["Workflow engine (DOC-24)<br/>state, transisi, role + scope, tugas<br/>dipilih 17 Des 2026 (DOC-25 K5)"]
        end
        AINB["Approval Inbox SCR-13 (FD-09)<br/>antrean terpadu voucher<br/>dan dokumen operasional"]
        INB["Integration Inbox<br/>hanya sumber eksternal:<br/>idempotency, karantina, retry"]
        OUT["Outbox notifikasi<br/>ditulis dalam transaksi bisnis,<br/>hanya untuk notifikasi"]
    end
    subgraph Async["Proses latar"]
        WRK["Worker job queue (T5)<br/>DDL dimensi, ekspor, impor rekening koran,<br/>auto-match, repost valuasi stok,<br/>kirim notifikasi, job terjadwal"]
    end
    subgraph Data["Data"]
        PGB["Connection pooler<br/>PgBouncer mode transaksi,<br/>pool dibatasi per database"]
        PG[("PostgreSQL primary<br/>erp_master + DB tenant_x")]
        JQ[("Job queue T5<br/>River, tabel antrean di PostgreSQL")]
        PGR[("Read replica<br/>laporan berat dan dashboard")]
        OBJ[("Object storage S3-compatible (T7)<br/>lampiran, ekspor, rekening koran")]
    end

    WEB --> LB
    EXT -.->|"API FD-17"| LB
    LB --> API
    API --> AUTH
    AUTH -->|"sesi sah"| CTX
    CTX --> Mods
    CTX -.->|"pesan sumber eksternal"| INB
    INB -.-> AVCH
    OPS -->|"FD-17 in-process, sinkron,<br/>satu transaksi DB"| APST
    ARAP -->|"Payment Entry: verifikasi, approval"| AAPR
    ARAP --> APST
    BANK --> AVCH
    AVCH --> AAPR
    AAPR --> APST
    AVCH --> APST
    WFE -->|"satu sumber tugas"| AINB
    WFE --> AAPR
    WFE -.->|"efek domain lewat<br/>layanan domain (D-WF-02)"| ACCC
    WFE -.-> OPS
    Mods -->|"ditulis dalam transaksi"| OUT
    OUT -->|"setelah commit"| JQ
    Mods -->|"antrekan job"| JQ
    JQ --> WRK
    Mods --> PGB
    WRK --> PGB
    PGB --> PG
    RPT --> PGR
    PG -.->|"replikasi"| PGR
    Mods --> OBJ
    WRK --> OBJ

    classDef usulan fill:#fff4e5,stroke:#b26a00,stroke-dasharray: 5 5
    classDef eksternal fill:#f2f2f2,stroke:#777777,stroke-dasharray: 3 3
    class WFE usulan
    class EXT,INB eksternal
```

| Komponen | Tanggung jawab | Rujukan |
|---|---|---|
| Web App (SPA) | Form dari metadata, grid voucher, pohon organisasi, Approval Inbox, dashboard | DOC-17 §4.1, §7.3 |
| Load balancer / reverse proxy | TLS, rate limit, meneruskan ke instance aplikasi stateless | DOC-17 §8.1 |
| Login dan sesi aplikasi | Login, ganti sandi, sesi, dan pencabutannya. Akun, keanggotaan tenant, dan sesi disimpan di `erp_master`; tenant ditentukan dari sesi. Login dua langkah wajib untuk role keuangan dan admin (DOC-25 K84, K98) | DOC-17 §7.1A, §9, §11 (T4); DOC-25 K51 |
| API layer | REST/JSON + OpenAPI, validasi input, kode pesan ACC-VAL | DOC-17 §4.1; FSD §6 |
| Tenant context + AuthZ | Resolve tenant dan rute DB dari `erp_master` (atau cache tervalidasi), buka koneksi ke DB tenant dengan kredensial khusus tenant, tolak request tanpa konteks atau tenant bukan `ACTIVE` (MT-04, MT-05); RBAC, scope Company dan ORG_UNIT, SoD | FR-001, FR-003, FR-018, BR-016, NFR-001, NFR-017; SD-01 |
| Platform | Tenant provisioning dari `erp_tenant_template`, migrasi per database tenant (MT-06), user/role/scope, audit event dalam transaksi yang sama, notifikasi | FR-004, NFR-003; DOC-17 §4.3 |
| Organisasi | Pohon ORG_UNIT + closure, penugasan PT–Project, template PT, parameter grup | FR-040, FR-041, FR-049, FR-052 |
| Accounting core: setup dan master | Initial setup presisi/pembulatan, Company, fiscal year, periode, COA, Cost Center, dimensi (DDL runtime oleh worker) | FR-002, FR-006–FR-013, FR-037, FR-038 |
| Accounting core: voucher dan validasi | Draft, submit, validasi (termasuk project wajib per baris dan penanda PT lawan), reversal/koreksi, saldo awal, jurnal antar-PT, template jurnal | FR-014–FR-016, FR-021, FR-026, FR-042, FR-048, FR-056, FR-058 |
| Accounting core: approval voucher | Aturan approval, routing, keputusan, riwayat (FD-09), dijalankan workflow engine DOC-24 (DOC-25 K5) | FR-017, FR-018, FR-022 |
| Accounting core: posting engine | Satu jalur posting untuk semua sumber (P3), atomik dan idempotent, nomor tanpa celah, pembulatan seragam, GL append-only, `ACCOUNT_BALANCE` diperbarui sinkron (T6); urutan lock dan kunci idempotensi mengikuti DOC-17 §6.1 | FR-019, FR-020, FR-037, FR-039 |
| Accounting core: periode | Checklist, close, reopen | FR-024, FR-025 |
| AR / AP | Sales Invoice, Purchase Invoice, Payment Entry (milik Accounting, D-OPS-07). Payment Entry dibuat Finance Officer dan diverifikasi Accountant sebelum approval bila R-33.7 berlaku | FR-059; FSD FD-33 |
| Bank dan rekonsiliasi | Rekening, impor rekening koran, auto-match, rekonsiliasi dan tanda tangan di tingkat Organisasi | FR-045–FR-047, FR-050, FR-051 |
| Laporan dan Dashboard | Laporan, drill-down, filter dimensi, laporan berjenjang, ekspor lewat worker; laporan berat dibaca dari read replica (P6) | FR-028–FR-032, FR-043, FR-044 |
| Modul operasional ERP | Master data operasional, Sales, Purchase, Stock, Inventory. Dokumen bernilai GL memanggil jalur posting secara in-process dan sinkron dalam satu transaksi DB (FD-17, BR-OPS-012); persetujuan dokumen lewat modul workflow (DOC-24) | DOC-18; FSD FD-41; DOC-17 §6.1 |
| Approval Inbox | Antrean terpadu tugas persetujuan voucher (termasuk Payment Entry dan verifikasinya) dan dokumen operasional | FSD FD-09 |
| Workflow engine | Satu mesin workflow untuk voucher dan dokumen operasional; menjadi sumber tugas Approval Inbox. Efek akuntansi tetap dijalankan layanan domain (D-WF-02). Dipilih untuk go-live 17 Des 2026 (DOC-25 K5); menggantikan tabel persetujuan lama (K50) | DOC-24 §5, §7.2; DOC-17 §4.3 |
| Integration Inbox | Penerimaan pesan dari sumber **eksternal** (masa depan): idempotency, karantina, retry, status. Tidak dipakai sebagai antrean untuk modul operasional di dalam monolith (DOC-17 §6.1) | FR-033–FR-036 |
| Outbox notifikasi | Notifikasi ditulis dalam transaksi bisnis, lalu dikirim worker setelah commit. Outbox hanya untuk notifikasi | DOC-17 §4.1; DOC-24 §7.2 |
| Job queue dan Worker | Antrean River di PostgreSQL (T5; letaknya di `erp_master`, DOC-25 K98); worker terpisah dari instance aplikasi | DOC-17 §7.3, §11 (T5) |
| PostgreSQL, pooler, read replica | Database pusat `erp_master` + satu database per tenant (T2; DOC-25 K28; MT-01, MT-02); PgBouncer mode transaksi dengan pool dibatasi per database (MT-05); read replica untuk laporan berat | DOC-17 §5, §8.1 |
| Object storage | S3-compatible dari penyedia cloud (T7) untuk lampiran, ekspor, rekening koran | DOC-17 §7.3; NFR-010 |

### 5.2 DEP-01 Deployment logis

```mermaid
flowchart LR
    U["Pengguna (browser) /<br/>sumber eksternal (masa depan)"] --> LB["Load balancer + TLS"]
    LB --> A1["Instance aplikasi monolith 1"]
    LB --> A2["Instance aplikasi monolith N"]
    W["Worker River 1..n (T5)"]
    A1 --> POOL["Connection pool<br/>PgBouncer mode transaksi,<br/>pool per database"]
    A2 --> POOL
    W -->|"ambil job dari antrean"| POOL
    POOL --> PG[("PostgreSQL primary<br/>erp_master + satu DB per tenant<br/>+ tabel antrean job T5")]
    PG -.->|"streaming replication"| REP[("Read replica untuk laporan<br/>ukuran Perlu konfirmasi")]
    A1 --> REP
    A2 --> REP
    A1 --> OS[("Object storage S3-compatible<br/>terenkripsi (T7)")]
    A2 --> OS
    W --> OS
    PG --> BK[("Backup dan restore per DB tenant<br/>(MT-10) sesuai RPO/RTO")]
    A1 --> OBS["Log, metric, trace<br/>correlation ID"]
    A2 --> OBS
    W --> OBS
```

**Asumsi:** topologi di atas mengikuti DOC-17 §8.1 dan masih usulan untuk diskusi Architecture. Jumlah instance, ukuran read replica, dan target RPO/RTO menunggu Q-013/Q-014. Job queue T5 memakai tabel di PostgreSQL yang sama, sehingga tidak ada message broker terpisah; worker berjalan sebagai proses terpisah dari instance aplikasi. Login berjalan di dalam instance aplikasi, dengan akun dan sesi di `erp_master`, sehingga tidak ada server login terpisah (T4, DOC-25 K51).

## Cara melihat diagram

1. **VS Code:** buka file `.md`, lalu `Ctrl+Shift+V`. Diagram Mermaid memerlukan ekstensi pendukung Mermaid.
2. **Browser:** viewer `System-Diagrams.html` dihapus 8 Des 2026. Untuk ERD gunakan `ERD-Viewer.html`; untuk menu dan hak akses gunakan `Mockup-Menu.html`.
3. **Tidak ada viewer yang perlu dibangun ulang** dari dokumen ini. Jangan menjalankan `tools/Build-DiagramViewer.ps1` (TOOL-01): skrip itu akan membuat ulang `System-Diagrams.html` yang sudah dihapus. Bila ERD berubah, bangun ulang `ERD-Viewer.html` dan file `.drawio` (Register §5).

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | Versi awal: konteks, DFD, komponen, deployment, use case, sequence SD-00–SD-06, swimlane SWL-00–SWL-11. |
| 0.2 | 30 November 2026 | Penomoran ulang ID agar sejajar dengan sub-bab (UCD-01/02, SWL-01–12, SD-01–07). Bab disusun dari bisnis ke teknis. Versi ringkas `Diagram-Sistem-Ringkas_DOC-08.md` dibuat. Label penolakan dibuat deskriptif. Swimlane ditampilkan dengan lane standar di viewer. Istilah "modul operasional ERP" diseragamkan. |
| 0.3 | 1 Desember 2026 | Struktur organisasi berjenjang dan rekonsiliasi bank (`Struktur-Organisasi_DOC-13.md` v1.0): UCD-03 (§2.3) dengan UC-24–UC-30, matriks pindah ke §2.4, SWL-13 Rekonsiliasi bank tingkat Organisasi, SWL-14 Inisiasi PT untuk project baru, SWL-15 Pemindahan dana antar-project dan pemantauan saldo, SD-08 Impor dan pencocokan rekening koran, SD-09 Laporan berjenjang dengan scope baca. |
| 0.4 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP (`Penyelarasan-Mockup_DOC-16.md` v1.0, D-ORG-12–15): istilah **BDO → Sub BU**; UC-24 mencakup sub-project dan catatan hierarki fleksibel (DR-026); UC-31 Jurnal antar-PT berpasangan dan UC-32 Template jurnal di UCD-03 dan matriks §2.4; SWL-16 Jurnal antar-PT berpasangan (§3.16); catatan rollup sub-project di SD-09. |
| 0.5 | 5 Desember 2026 | Penghapusan tingkat Sub BU (D-ORG-16): struktur Organisasi › BU › Project › sub-project; `unit_type` = ORG, BU, PROJECT; pengelompokan setara Sub BU dicatat di nama project (mis. "Sub BU 2.1 - Project C1"). UCD-03: aktor Controller Sub BU dihapus (pengawas beberapa project = Finance Project atau Kepala BU dengan beberapa scope ORG_UNIT), UC-24 dan catatan struktur disesuaikan; matriks §2.4 UC-30; SWL-14 project dibuat di bawah BU atau project induk; SD-09 memakai node "Sub BU 2.1 - Project C1" dan catatan jenjang laporan. |
| 0.5.1 | 7 Desember 2026 | Catatan SWL-16: voucher pasangan di PT lawan tanpa approval terpisah (D-ORG-18, penerapan usulan 7 Des 2026). |
| 0.5.2 | 9 Desember 2026 | Diperiksa terhadap perubahan 8–9 Des 2026 (DOC-22, multi-bahasa FD-42, D-ORG-19, DOC-23): alur diagram tetap berlaku. Catatan SWL-02: Approval Inbox, SoD per user, pengecualian DBO ditahan (OQ-FIN-34). Langkah "Memperbarui viewer" dihapus karena `System-Diagrams.html` sudah dihapus. Sumber diperbarui. |
| 0.5.3 | 11 Desember 2026 | Catatan SoD (Approval Inbox): pengecualian DBO ditetapkan 11 Des 2026, OQ-FIN-34 ditutup. Diagram tidak berubah (DOC-14 §3.31). |
| 0.6 | 17 Desember 2026 | Pemeriksaan arsitektur sebelum rilis ke tim developer. Header: baris Cakupan (DOC-07 = modul Accounting; alur procurement, operasional, dan approval dokumen di DOC-18 §5.3/§5.3A/§5.4 dan DOC-24 §10; keputusan 12–16 Des 2026 baru sebagian digambar), nomor versi dihapus dari baris Sumber. **CMP-01** digambar ulang mengikuti DOC-17 §4.1/§4.3: IAM OIDC (Keycloak T4), modul Platform, Organisasi, Accounting core (setup/master, voucher, approval FD-09, posting engine, periode), AR/AP, Bank, Laporan, modul operasional, Approval Inbox, workflow engine (**usulan** DOC-24), Integration Inbox hanya untuk sumber eksternal, outbox notifikasi, job queue T5 berbasis PostgreSQL, read replica, object storage; tabel komponen diperbarui. **DEP-01**: Identity Provider (hosting Perlu konfirmasi) dan worker job queue T5. Aktor **Finance Officer** di CTX-01 dan UCD-02; UC-33 (buat dan ajukan Payment Entry) dan UC-34 (verifikasi Payment Entry pengeluaran, R-33.7) di UCD-02 dan matriks §2.4; garis Approver–UC-15; Controller menyetujui UC-10 di UCD-01 dan matriks. **SWL-02**: lane Finance Officer, cabang verifikasi Accountant (Pending Verification, SOD-10), voucher modul operasional tidak lagi melewati Submit Accountant, posting otomatis setelah approval (FDD-01). **SD-02**: pembuat (Accountant/Finance Officer) dan blok verifikasi. **SWL-06**: tanggal reversal default FDD-05, pengguna boleh mengganti, periode CLOSED ditolak (R-11.1, R-11.6). **SWL-16**: jalur pasangan antar-PT dari alokasi Voucher Pengeluaran multi-PT (BR-OPS-031; dokumen pemosting Perlu konfirmasi). **SWL-17** baru: Voucher Pengeluaran (WFT-08, usulan). Catatan SWL-05 dan SD-03: integrasi in-process sinkron untuk modul operasional di monolith (FD-41, DOC-17 §6.1). Nama role FINANCE_OFFICER ditetapkan (DOC-25 K3); verifikasi ganda Payment Entry dirujuk ke DOC-24 OQ-WF-11. |
| 0.6.1 | 17 Desember 2026 | SWL-01 pemosting; SWL-08 dan SD-04 mengikuti FD-14 (CL-07–CL-12, pengecualian hanya item manual, periode berurutan); label laporan manajemen (DOC-14 §3.68). |
| 0.6.2 | 17 Desember 2026 | Aktor UC-30: CFO Grup diganti Treasury / Finance Grup (DOC-14 §3.69). |
| 0.6.3 | 17 Desember 2026 | Workflow engine dipilih; Payment Entry dari voucher tidak disetujui ulang (DOC-14 §3.70). |
| 0.6.4 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). SD-01 (resolusi rute tenant dari `erp_master`, koneksi ke DB tenant), peserta DB di SD-02–SD-09, CMP-01 dan tabel komponen, DEP-01 (pool per database, backup per DB tenant). |
| 0.6.5 | 28 Desember 2026 | Sequence voucher dan CMP: tabel persetujuan lama diganti modul workflow (DOC-25 K50; DOC-14 §3.100). |
| 0.6.6 | 28 Desember 2026 | Diagram konteks, CMP-01, DEP-01: Keycloak diganti login aplikasi, pg-boss diganti River (DOC-25 K51; DOC-14 §3.101). |
| 0.6.7 | 31 Desember 2026 | Login dan sesi: login dua langkah dirancang (DOC-25 K84; DOC-14 §3.140). |
| 0.6.8 | 31 Desember 2026 | Swimlane Voucher Pengeluaran: bagian yang dipindah dan bukti saat diajukan (DOC-25 K94; DOC-14 §3.151). |
| 0.6.9 | 31 Desember 2026 | SWL-17: tingkat kedua, jenis biaya yang diketahui Procurement, dan sumber jurnal antar-PT; catatan SWL-16 (DOC-25 K96; DOC-14 §3.153). |
| 0.6.10 | 31 Desember 2026 | Login dua langkah dan letak River tidak lagi menunggu jawaban (DOC-25 K98; DOC-14 §3.155). |
