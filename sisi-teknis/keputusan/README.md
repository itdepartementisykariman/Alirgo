# Keputusan arsitektur

Satu file untuk setiap keputusan besar (ADR). Baca yang terkait sebelum mengubah cara kerja dasar sistem.

| ADR | Keputusan | Status |
|---|---|---|
| [ADR-001](ADR-001_Isolasi-Tenant.md) | Isolasi data antar-tenant | **Ditetapkan** 19 Des 2026: satu database per tenant |
| [ADR-002](ADR-002_Monolith-dan-Tech-Stack.md) | Monolith sendiri dan tech stack | **Sebagian digantikan** ADR-008 dan ADR-009 |
| [ADR-003](ADR-003_PT-sebagai-Company.md) | PT sebagai Company, BU dan Project sebagai struktur manajemen | **Ditetapkan** |
| [ADR-004](ADR-004_Dimensi-sebagai-Kolom.md) | Accounting Dimension disimpan sebagai kolom | **Ditetapkan** |
| [ADR-005](ADR-005_Pembulatan-dan-Penomoran.md) | Pembulatan dari setup awal, nomor voucher saat posting | **Ditetapkan** |
| [ADR-006](ADR-006_Persediaan-Perpetual.md) | Persediaan perpetual dan rata-rata bergerak | **Ditetapkan** |
| [ADR-007](ADR-007_Model-Persetujuan.md) | Model persetujuan dokumen | **Ditetapkan** |
| [ADR-008](ADR-008_Login-dan-IAM.md) | Login dan pengelolaan identitas | **Ditetapkan** 20 Des 2026: login dibuat di aplikasi |
| [ADR-009](ADR-009_Stack-Go.md) | Stack Go dan React | **Ditetapkan** 20 Des 2026 |

## Cara memakai

1. Keputusan baru mendapat file baru dengan nomor berikutnya. Jangan menulis ulang ADR lama; ubah statusnya menjadi **Digantikan ADR-xxx**.
2. Isi minimal: status, siapa yang memutuskan dan kapan, masalahnya, keputusannya, alasannya, dan akibatnya.
3. Keputusan yang hanya menyangkut satu modul dicatat di `terbuka.md` modul itu, bukan di sini.

## Daftar kode keputusan

Kode lama dari dokumen `DOC-xx`, supaya mudah dicari.

### Teknologi

| Kode | Keputusan | Status | ADR |
|---|---|---|---|
| T1 | Bahasa dan framework: Go (Gin, sqlc, GORM, goose) dan React + TypeScript + Vite | Ditetapkan (20 Des 2026, DOC-25 K51) | [ADR-009](ADR-009_Stack-Go.md) |
| T2 | Database: PostgreSQL (AD-007) | Ditetapkan (baseline) | [ADR-002](ADR-002_Monolith-dan-Tech-Stack.md) |
| T3 | Hosting: Cloud. Dev: VPS yang ada 2 vCPU / 4 GB untuk Fase 0–2, naik ke 4 vCPU / 8 GB / 80–100 GB di Fase 3–4; UAT server terpisah | Ditetapkan (baseline) | [ADR-002](ADR-002_Monolith-dan-Tech-Stack.md) |
| T4 | Login dibuat di aplikasi; akun dan sesi di `erp_master` | Ditetapkan (20 Des 2026, DOC-25 K51) | [ADR-008](ADR-008_Login-dan-IAM.md) |
| T5 | Mekanisme job queue: River, antrean di PostgreSQL, dengan outbox (dipakai juga untuk repost valuasi stok dan job terjadwal/cron, mis. amortisasi otomatis DOC-25 K2) | Ditetapkan (20 Des 2026, DOC-25 K51) | [ADR-009](ADR-009_Stack-Go.md) |
| T6 | Pembaruan saldo ringkasan: Sinkron dalam transaksi posting (menutup QD-008); berlaku juga untuk STOCK_BALANCE | Ditetapkan (baseline) | [ADR-005](ADR-005_Pembulatan-dan-Penomoran.md) |
| T7 | Object storage: S3-compatible dari penyedia cloud | Ditetapkan (baseline) | [ADR-002](ADR-002_Monolith-dan-Tech-Stack.md) |

Sumber: [DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §11.

### Model data accounting

| Kode | Keputusan | Status | ADR |
|---|---|---|---|
| D-01 | Penyimpanan Accounting Dimension | Ditetapkan | [ADR-004](ADR-004_Dimensi-sebagai-Kolom.md) |
| D-02 | Isolasi tenant | **Diganti ADR-001** (DOC-25 K28) | [ADR-001](ADR-001_Isolasi-Tenant.md) |
| D-03 | Saldo untuk laporan | Ditetapkan | [ADR-005](ADR-005_Pembulatan-dan-Penomoran.md) |
| D-04 | Representasi hierarki | Usulan |  |
| D-05 | Waktu penomoran | Ditetapkan | [ADR-005](ADR-005_Pembulatan-dan-Penomoran.md) |
| D-06 | Multi-currency | Usulan |  |
| D-07 | Partisi GL_ENTRY | Ditunda |  |
| D-08 | Presisi dan pembulatan | Ditetapkan | [ADR-005](ADR-005_Pembulatan-dan-Penomoran.md) |
| D-09 | Dua sumbu organisasi | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-10 | Project sebagai dimensi wajib | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-11 | Rekening bersama dan akun antar-project | Ditetapkan |  |
| D-12 | COA grup seragam | Ditetapkan |  |
| D-13 | COA tunggal grup ISYKARIMAN GROUP, satu akun GL per rekening bank, PT tetap Company | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-14 | PT juga tampil sebagai dimensi laporan | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-15 | Posting pasangan antar-PT | Ditetapkan |  |
| D-16 | Akun default per Company | Usulan |  |

Sumber: [DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §12.

### Organisasi

| Kode | Keputusan | Status | ADR |
|---|---|---|---|
| D-ORG-01 | PT adalah badan hukum | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-ORG-02 | Rekening bank boleh dipakai beberapa project | Ditetapkan |  |
| D-ORG-03 | Rekonsiliasi rekening dilakukan di tingkat "Nama Organisasi" | Ditetapkan |  |
| D-ORG-04 | Tidak ada eliminasi transaksi antar-PT | Ditetapkan |  |
| D-ORG-05 | PT diinisiasi ketika ada project baru berjalan | Ditetapkan |  |
| D-ORG-06 | Pemisahan tugas rekonsiliasi disiapkan sebagai parameter setup | Ditetapkan |  |
| D-ORG-07 | Peringatan saat saldo project di rekening bersama mendekati negatif | Ditetapkan |  |
| D-ORG-08 | Penanda transaksi antar-PT dicatat sejak awal | Ditetapkan |  |
| D-ORG-09 | Satu tenant untuk seluruh organisasi, beserta usulan default lain | Ditetapkan |  |
| D-ORG-10 | Arsitektur tetap monolith custom | Ditetapkan | [ADR-002](ADR-002_Monolith-dan-Tech-Stack.md) |
| D-ORG-11 | Semua koreksi dashboard G-01–G-18 disetujui | Ditetapkan |  |
| D-ORG-12 | Hierarki organisasi fleksibel, project boleh punya sub-project | Ditetapkan; tingkat Sub BU dihapus D-ORG-16 |  |
| D-ORG-13 | COA tunggal grup, satu akun GL per rekening bank | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-ORG-14 | Alur AR/AP pola ERPNext/Odoo | Ditetapkan |  |
| D-ORG-15 | Satu voucher satu PT; transaksi antar-PT dicatat berpasangan | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-ORG-16 | Struktur Organisasi → BU → Project (→ sub-project) | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-ORG-17 | PT tetap Company, sekaligus dimensi laporan | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-ORG-18 | Voucher pasangan antar-PT diposting otomatis | Ditetapkan | [ADR-003](ADR-003_PT-sebagai-Company.md) |
| D-ORG-19 | DBO (Director Business Operation) adalah role, bukan tingkat struktur | Ditetapkan |  |

Sumber: [DOC-13](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A.

### Modul operasional

| Kode | Keputusan | Status | ADR |
|---|---|---|---|
| D-OPS-01 | Master data tingkat grup | Ditetapkan |  |
| D-OPS-02 | Pengaturan per PT sebagai baris anak | Ditetapkan |  |
| D-OPS-03 | Gudang milik satu PT | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-04 | Valuasi rata-rata bergerak | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-05 | Persediaan perpetual | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-06 | Akun penampung barang diterima belum ditagih | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-07 | Kepemilikan dokumen | Ditetapkan |  |
| D-OPS-08 | Satu dokumen satu PT | Ditetapkan |  |
| D-OPS-09 | Perpindahan barang antar-PT | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-10 | Master tidak dihapus setelah dipakai transaksi | Ditetapkan |  |
| D-OPS-DM-01 | Sumber kebenaran stok | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-DM-02 | Dokumen sumber GL | Ditetapkan |  |
| D-OPS-DM-03 | Satu tabel ITEM | Ditetapkan |  |
| D-OPS-DM-04 | Pembatasan master grup ke PT | Ditetapkan |  |
| D-OPS-DM-05 | Pengaturan per PT | Ditetapkan |  |
| D-OPS-DM-06 | Akun pada master tingkat grup | Ditetapkan |  |
| D-OPS-DM-07 | Referensi ke beberapa jenis induk | Ditetapkan |  |
| D-OPS-DM-08 | Model status dokumen | Ditetapkan |  |
| D-OPS-DM-09 | Valuasi | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-DM-10 | Transaksi mundur tanggal | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-DM-11 | Antar-PT | Ditetapkan |  |
| D-OPS-DM-12 | Grain saldo dan valuasi stok | Ditetapkan | [ADR-006](ADR-006_Persediaan-Perpetual.md) |
| D-OPS-DM-13 | Barang ber-serial | Ditetapkan |  |
| D-OPS-DM-14 | `company_id` di baris dokumen | Ditetapkan |  |
| D-OPS-DM-15 | Unit properti punya tabel sendiri, bukan ITEM dan bukan dimensi GL | Diputuskan tim proyek (DOC-25 K30, K98), terbuka untuk koreksi Tech Lead |  |

Sumber: [DOC-19](../acuan/spesifikasi/Katalog-Master-Data_DOC-19.md) §1 dan [DOC-20](../acuan/erd/Model-Data-Operasional_DOC-20.md) §8.

### Workflow

| Kode | Keputusan | Status | ADR |
|---|---|---|---|
| D-WF-01 | Satu modul workflow untuk voucher dan dokumen operasional | Ditetapkan | [ADR-007](ADR-007_Model-Persetujuan.md) |
| D-WF-02 | Workflow mengatur siapa dan kapan | Usulan |  |
| D-WF-03 | Syarat transisi terstruktur: `field operator nilai`, digabung dengan SEMUA atau SALAH SATU | Usulan |  |
| D-WF-04 | Hak bertindak = aktor pada transisi (§11.1) dan scope: PT dokumen (default), Project dokumen, BU induk project, atau Grup (tenant) untuk role scope Grup seperti SPK_APPROVER dan GROUP_DIRECTOR | Usulan |  |
| D-WF-05 | SoD ditegakkan mesin pada setiap keputusan persetujuan dan tidak dapat dimatikan dari definisi workflow | Usulan |  |
| D-WF-06 | Definisi workflow berversi | Usulan |  |
| D-WF-07 | Batas nilai disimpan di syarat langkahnya dan ikut versi alur | Diputuskan (29 Des 2026, DOC-25 K73) | [ADR-007](ADR-007_Model-Persetujuan.md) |
| D-WF-08 | State yang menunggu keputusan mengunci isi dokumen | Usulan |  |
| D-WF-09 | Dokumen operasional yang belum disetujui tetap docstatus Draft (0) | Usulan |  |
| D-WF-10 | Level persetujuan diatur admin | Disetujui pengguna (DOC-25 K62), diputuskan tim proyek (K98), terbuka untuk koreksi PM | [ADR-007](ADR-007_Model-Persetujuan.md) |
| D-WF-11 | Pengaman (SoD, satu orang satu level, log, versi alur) tidak ikut diatur | Usulan, Perlu konfirmasi PM |  |
| D-WF-12 | Penerbitan alur disetujui orang kedua | Disetujui pengguna (DOC-25 K73), diputuskan tim proyek (K98), terbuka untuk koreksi PM | [ADR-007](ADR-007_Model-Persetujuan.md) |
| D-WF-13 | Penyetuju tambahan per dokumen dan persetujuan bersamaan dibangun setelah go-live | Diputuskan tim proyek (DOC-25 K98), terbuka untuk koreksi PM dan Tech Lead |  |
| D-WF-14 | Pemeriksaan Accounting dan otorisasi Finance adalah langkah wajib | Diputuskan (29 Des 2026, DOC-25 K73) | [ADR-007](ADR-007_Model-Persetujuan.md) |

Sumber: [DOC-24](../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §5.
