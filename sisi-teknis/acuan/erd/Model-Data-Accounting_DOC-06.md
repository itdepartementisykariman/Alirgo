# Entity Relationship Diagram (ERD) dan Model Data Logis

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review Architecture, Finance, dan Engineering |
| Versi | 0.9.29 |
| Tanggal | 31 Desember 2026 |
| Tingkat model | Logis; target DBMS PostgreSQL — **Ditetapkan (7 Des 2026, penerapan usulan)**, Solution Blueprint T2 |
| Sumber | `Kebutuhan-Sistem-Accounting_DOC-02.md` (§4, §7, §8), `Kebutuhan-Bisnis_DOC-01.md`, `Alur-Proses-Lama-dan-Baru_DOC-05.md`, `User-Story-dan-Kriteria-Uji_DOC-03.md`, `Matriks-Keterlacakan_DOC-04.md`, `Struktur-Organisasi_DOC-13.md` (struktur organisasi berjenjang, rekening bank, rekonsiliasi) |
| Referensi pola | ERPNext (Company default accounts, Accounting Dimension, Accounting Dimension Filter, Naming Series, System Settings precision, round-off account) dan Odoo (sequence per journal, penomoran saat posting, reset per periode) |

### Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28-11-2026 | Draft awal ERD logis. |
| 0.2 | 28-11-2026 | Menetapkan keputusan stakeholder: **D-01** dimensi pola ERPNext (kolom key per dimensi yang mereferensikan master); **D-02** satu database bersama dengan schema per tenant (monolith); **QD-003** presisi dan pembulatan sebagai parameter initial setup; **QD-005** penomoran voucher pola ERPNext/Odoo. Model, aturan integritas, dan keterlacakan disesuaikan. |
| 0.2.1 | 28-11-2026 | Menambah atribut dari FSD (GAP-02): `VOUCHER_TYPE.auto_post_after_approval`, `ACCOUNTING_POLICY.require_sequential_close`, `ACCOUNTING_POLICY.reversal_date_policy`. |
| 0.3 | 01-12-2026 | Menerapkan struktur organisasi berjenjang dan rekonsiliasi bank (`Struktur-Organisasi_DOC-13.md` v1.0, D-ORG-01–D-ORG-09). Area subjek baru **SA-10** Struktur manajemen (ORG_UNIT, ORG_UNIT_CLOSURE, PT_PROJECT_ASSIGNMENT, GROUP_PARAMETER) dan **SA-11** Bank dan rekonsiliasi (BANK_ACCOUNT, BANK_STATEMENT, BANK_STATEMENT_LINE, BANK_RECON_MATCH, BANK_RECONCILIATION). Revisi USER_ROLE_ASSIGNMENT (scope ORG_UNIT), VOUCHER_LINE/GL_ENTRY (`project` wajib, `bank_account_id`, `counterparty_company_id`), ACCOUNT (`is_intercompany`, akun sistem Rekening antar-project), ACCOUNT_BALANCE (grain + project), COMPANY (template PT). Aturan integritas DR-021–DR-025, keputusan desain D-09–D-12. Cakupan §1.2: rekonsiliasi bank dan laporan manajemen lintas PT masuk. AD-001 direvisi (COA grup seragam). QD-001 ditutup, QD-008 dijawab sebagian. |
| 0.4 | 03-12-2026 | Penyelarasan mockup ISYKARIMAN GROUP (`Penyelarasan-Mockup_DOC-16.md` v1.0, D-ORG-12–D-ORG-15). Istilah **BDO diganti Sub BU** (`unit_type = SUB_BU`). Hierarki fleksibel: BU boleh langsung membawahi PROJECT, PROJECT boleh membawahi sub-project (DR-026). Entitas baru JOURNAL_TEMPLATE dan JOURNAL_TEMPLATE_LINE (FR-058). Kolom `VOUCHER.inter_company_ref_id` untuk pasangan jurnal antar-PT (FR-056, DR-027). Keputusan desain D-13 (COA tunggal grup, satu akun GL per rekening bank, PT tetap Company). Asumsi AD-011, pertanyaan QD-017–QD-019. |
| 0.4.1 | 03-12-2026 | Struktur mengikuti bagan stakeholder (`Penyelarasan-Mockup_DOC-16.md` v1.1). QD-017 dijawab (E1 = dua node) dan diganti pertanyaan Project K1 dengan dua induk di bagan (OQ-IKG-07). QD-018 mencakup OQ-IKG-08/09. |
| 0.4.2 | 03-12-2026 | QD-018: relasi PT–Project many-to-many dikonfirmasi stakeholder (OQ-IKG-09). Model PT_PROJECT_ASSIGNMENT sudah mendukung, tanpa perubahan entitas. |
| 0.5 | 05-12-2026 | Menerapkan **D-ORG-16**: tingkat Sub BU dihapus, struktur Organisasi → BU → Project (→ sub-project). `ORG_UNIT.unit_type` = `ORG\|BU\|PROJECT`; DR-026 diperbarui (ACC-VAL-040 tetap). Pengelompokan bekas Sub BU dicatat di nama project (`<Sub BU> - <Project>`). D-09, §5.10, QD-001 diperbarui; QD-017 ditutup (E1 dan K1); QD-020 baru (OQ-IKG-10/11). |
| 0.6 | 07-12-2026 | Penerapan usulan 7 Des 2026: QD-008 ditutup (saldo ringkasan sinkron saat posting, T6; D-03 diperbarui), QD-012 dan QD-015 ditutup sesuai usulan, QD-018/QD-020 ditutup (OQ-IKG-02/03/08/10/11), QD-019 ditutup (D-OPS-07). Keputusan desain D-14 (D-ORG-17, PT sebagai dimensi laporan dari `company_id`) dan D-15 (D-ORG-18, pasangan antar-PT diposting otomatis). Subbagian §5.0a hubungan dengan ERD modul operasional (DOC-20). AD-007 PostgreSQL ditetapkan (T2). |
| 0.7 | 08-12-2026 | Multi-bahasa (FR-060–FR-065): entitas platform.LOCALE, atribut `TENANT.default_locale` dan `APP_USER.preferred_locale`, entitas TRANSLATION (P1) untuk nama master per bahasa; catatan SA-1, MT-01, SA-0/SA-1, keterlacakan §13. |
| 0.8 | 10-12-2026 | Akun default per Company (pola ERPNext *Company → Accounts*): entitas baru COMPANY_DEFAULT_ACCOUNT dan atribut `COMPANY.default_cost_center_id` di SA-2; §5.2.1 peran akun default dipetakan ke COA tunggal (14 peran aktif, 8 reserved: write-off, selisih kurs, landed cost, aset tetap, penggajian), aturan pengisian otomatis dari template PT dan urutan pengambilan akun; DR-028, DR-029; D-16 (usulan); QD-021 (akun write-off), QD-022 (default pendapatan/beban per jenis PT); keterlacakan §13. Menutup celah "default modul PT" pada FR-MD-003 / FSD R-34.4 yang belum punya entitas. |
| 0.8.1 | 10-12-2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi dan blok `erDiagram` tidak berubah dari 0.8. |
| 0.8.2 | 16-12-2026 | BANK_ACCOUNT: atribut `bank_code`, `bank_branch`, dan `account_holder_name` (usulan; audit DOC-25 §8, keputusan A5 satu rekening = satu PT). |
| 0.8.3 | 17-12-2026 | Audit arsitektur: nama PK yang bentrok diganti (MC-11: CLOSE_CHECKLIST_TEMPLATE/ITEM, JOURNAL_TEMPLATE, USER_ROLE_ASSIGNMENT, PT_PROJECT_ASSIGNMENT, VOUCHER_STATUS_HISTORY, ORG_UNIT_PARENT_HISTORY, PLATFORM_AUDIT_EVENT, PERIOD_STATUS_EVENT) beserta FK-nya; MC-12 kolom dimensi `project` vs `project_id`; tabel area subjek melengkapi COMPANY_DEFAULT_ACCOUNT, ORG_UNIT_PARENT_HISTORY, JOURNAL_TEMPLATE, JOURNAL_TEMPLATE_LINE. GROUP_PARAMETER: CFG-P01–P07. |
| 0.8.4 | 17-12-2026 | Status COMPANY (+DRAFT) dan ORG_UNIT (ACTIVE/INACTIVE); indeks dimensi di luar transaksi; D-01b, QD-005, QD-011, QD-013, dan batas round-off ditutup sesuai keputusan 7 Des 2026; DR-018 dan scope ORG_UNIT memuat pengecualian DBO; `setup.manage`; RP-003 diperbaiki agar tabel terbaca (DOC-14 §3.68). |
| 0.8.5 | 17-12-2026 | ACCOUNTING_POLICY + `write_off_limit`, `unidentified_receipt_days`, `payment_request_cutoff` (CFG-B13–B15); QD-021 ditutup; rujukan OQ-WF-01 (DOC-14 §3.70). |
| 0.8.6 | 18-12-2026 | QD-022 ditutup (DOC-25 A2); `APPROVAL_*` di §5.4 dan tabel area subjek ditandai tidak dibangun (K5). Struktur diagram tidak berubah (DOC-14 §3.75). |
| 0.8.7 | 18-12-2026 | MC-12: cabang = sub-project, bukan kolom dimensi (DOC-25 K27; DOC-14 §3.77). |
| 0.9 | 19-12-2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28, ADR-001 `miftah_branch`). §3 MT-01–MT-06 ditulis ulang, MT-09–MT-10 baru; D-02 diganti; DR-001, risiko, peta tabel. Diagram SA-0 §5.1 belum digambar ulang (DOC-14 §3.78). |
| 0.9.1 | 19-12-2026 | Diagram SA-0 §5.1 digambar ulang menjadi tabel `erp_master` (`TENANTS`, `TENANT_DB_ROUTES`, `TENANT_DOMAINS`, `PROVISIONING_AND_MIGRATION_LOGS`); sisa rujukan schema `platform` dan schema tenant diselaraskan (DOC-25 K28; DOC-14 §3.79). |
| 0.9.2 | 25-12-2026 | Penjualan unit properti (DOC-25 K30; DOC-14 §3.82): tiga peran akun baru di §5.2.1 (`UNIT_DEPOSIT`, `UNIT_ADVANCE`, `UNIT_CANCELLATION_INCOME`), lima pemilik lampiran baru di ATTACHMENT, dan §5.0a merujuk SA-20 di DOC-20. Struktur tabel tidak berubah. |
| 0.9.3 | 28-12-2026 | §5.7: `import_kind` dan `variance_reason` di OPENING_BALANCE_IMPORT, saldo awal rinci per pihak (DOC-25 K49; DOC-14 §3.99). |
| 0.9.4 | 28-12-2026 | §5.4A: sembilan tabel `WORKFLOW_*` masuk SA-4; tiga tabel persetujuan lama dihapus; `approved_by` dan `approved_at` dilepas dari OPENING_BALANCE_IMPORT (DOC-25 K50; DOC-14 §3.100). |
| 0.9.5 | 28-12-2026 | AD-005 dan `APP_USER.identity_ref`: login aplikasi di `erp_master` (DOC-25 K51; DOC-14 §3.101). |
| 0.9.6 | 29-12-2026 | §5.7: `content_hash`, `additional_reason`, `overlap_reason`, status REVERSED, dan kunci unik impor saldo awal (DOC-25 K57; DOC-14 §3.108). |
| 0.9.7 | 29-12-2026 | BANK_STATEMENT dan BANK_STATEMENT_LINE: sidik isi, urutan kemunculan, status pembatalan; DR-030 (DOC-25 K58; DOC-14 §3.109). |
| 0.9.8 | 29-12-2026 | BANK_RECON_MATCH: `match_group_id`; DR-031. REPORT_EXPORT_JOB: 17 laporan operasional. ORG_UNIT_PARENT_HISTORY: `parent_id` merujuk ORG_UNIT (DOC-25 K59, K61; DOC-14 §3.111). |
| 0.9.9 | 29-12-2026 | §5.7: `content_hash` wajib sejak impor diajukan, `voucher_id` kosong untuk impor PARTY (DOC-14 §3.118). |
| 0.9.10 | 29-12-2026 | ATTACHMENT menerima lampiran RAB dan sertifikat pemasok; kolom workflow di VOUCHER dan OPENING_BALANCE_IMPORT; DR-030 diperjelas (DOC-14 §3.119). |
| 0.9.11 | 29-12-2026 | COMPANY: `is_vat_registered` dan `vat_registered_from`, status PKP PT (DOC-25 K68; DOC-14 §3.124). |
| 0.9.12 | 29-12-2026 | REPORT_EXPORT_JOB: `report_type` memuat RPT-OPS-25, PPN uang pembeli (DOC-25 K71; DOC-14 §3.127). |
| 0.9.13 | 29-12-2026 | ATTACHMENT: `owner_entity_type` memuat BUDGET_MANUAL_USAGE, lampiran SPK (DOC-25 K72; DOC-14 §3.128). |
| 0.9.14 | 29-12-2026 | §5.4A: WORKFLOW `PENDING_APPROVAL`, `submitted_by`, `submitted_at`; WORKFLOW_STATE `step_no`, `is_mandatory`; batas nilai per PT di `condition` (DOC-25 K73; DOC-14 §3.129). |
| 0.9.15 | 30-12-2026 | §5.10: SETTING_DEFINITION dan SETTING_VALUE (SA-10), `restrict_transactions_to_scope` di GROUP_PARAMETER; DR-032 (DOC-25 K74; DOC-14 §3.130). |
| 0.9.16 | 30-12-2026 | §5.2: status PKP juga menentukan PPN pembelian (DOC-25 K75; DOC-14 §3.131). |
| 0.9.17 | 30-12-2026 | §5.10: `manage_permission_code` di SETTING_DEFINITION; DR-033 (DOC-25 K76; DOC-14 §3.132). |
| 0.9.18 | 30-12-2026 | §5.1: `allowed_scope_type` di ROLE; DR-034 (DOC-25 K77; DOC-14 §3.133). |
| 0.9.19 | 30-12-2026 | Tutup tahun: `closed_at` dan `closed_by` di FISCAL_YEAR, `is_closing` di GL_ENTRY, `closing_debit` dan `closing_credit` di ACCOUNT_BALANCE, tipe voucher CLOSING; DR-008, DR-035; §7.2A (DOC-25 K78; DOC-14 §3.134). |
| 0.9.20 | 30-12-2026 | Laporan arus kas: `cash_flow_line` di ACCOUNT, jenis ekspor CASH_FLOW, DR-036 (DOC-25 K79; DOC-14 §3.135). |
| 0.9.21 | 31-12-2026 | Tambahan sebelum desain dikunci: `cash_flow_line` antar-PT menjadi dua kode, `requires_mfa` di ROLE, tiga pemilik ATTACHMENT, arah status di DR-013; DR-036 (DOC-25 K84; DOC-14 §3.140). |
| 0.9.22 | 31-12-2026 | REPORT_EXPORT_JOB: `report_type` memuat RPT-OPS-26, belanja di atas batas PO (DOC-25 K85; DOC-14 §3.142). |
| 0.9.23 | 31-12-2026 | USER_ROLE_ASSIGNMENT: `substitute_for_user_id` untuk pengganti sementara; DR-037 (DOC-25 K87; DOC-14 §3.144). |
| 0.9.24 | 31-12-2026 | §9: token `{BRANCH}`, `{M}`, `{SOURCE}`, `{SPLIT}`, dan VN-009; NUMBERING_SERIES: `pattern_without_source` (DOC-25 K90; DOC-14 §3.147). |
| 0.9.25 | 31-12-2026 | GROUP_PARAMETER dihapus; CFG-P01–P06, P08 dan CFG-B07, B08, B09, B13 pindah ke SETTING_DEFINITION dan SETTING_VALUE; empat kolom ACCOUNTING_POLICY dilepas; DR-024, DR-033 disesuaikan; DR-038 baru (DOC-25 K93; DOC-14 §3.150). |
| 0.9.26 | 31-12-2026 | ATTACHMENT: `document_kind`, dan pemilik DISBURSEMENT_VOUCHER (DOC-25 K94; DOC-14 §3.151). |
| 0.9.27 | 31-12-2026 | §5.7: `import_kind` BUYER untuk pembeli berjalan (DOC-25 K97; DOC-14 §3.154). |
| 0.9.28 | 31-12-2026 | MIGRATION_FAILED dipindah dari `TENANTS.status` ke `migration_status`; `row_version` bigint; DR-013: baris baru ditolak di luar DRAFT; VN-010 baru; DR-039 baru (DOC-25 K98; DOC-14 §3.155). `ADVANCE_RECEIVED` memakai 2123. |
| 0.9.29 | 31-12-2026 | §9.2: urutan nomor Purchase Request dan PO; §5.1: `TENANTS.migration_status` dan catatan tabel login; `UNIT_CANCELLATION_INCOME` = 4190 (DOC-14 §3.157). |

> ERD ini menurunkan model data konseptual pada spesifikasi sistem §8 menjadi entitas, atribut, kunci, kardinalitas, dan kendala integritas. Keputusan yang masih terbuka ditandai **Perlu konfirmasi**. Kolom yang bergantung pada keputusan terbuka (misalnya multi-currency) dimodelkan sebagai *nullable/reserved*.

## 1. Tujuan dan ruang lingkup

### 1.1 Tujuan

1. Menyediakan model data yang dapat ditelusuri ke FR/BR/NFR untuk baseline P0 dan P1.
2. Menegakkan batas Tenant–Company (BR-001, BR-002) melalui database per tenant (DOC-25 K28) dan foreign key berbasis Company.
3. Mendukung Accounting Dimension yang dapat ditambah melalui konfigurasi tanpa perubahan kode (FR-010).
4. Menjamin GL immutable, posting atomik/idempotent, penomoran tanpa celah, dan jejak audit (FR-014, FR-019–FR-021, NFR-003, NFR-004).

### 1.2 Cakupan model

| Termasuk | Tidak termasuk (menunggu keputusan Q-005/Q-012) |
|---|---|
| Registry tenant dan schema, pengguna, role, scope (Tenant, Company, node organisasi), akses dukungan | Subledger AR/AP, party (customer/supplier) |
| Initial setup (presisi, pembulatan), parameter grup, Company (PT) dan template PT, kebijakan, fiscal year, periode, close/reopen | Pajak, e-invoicing, laporan statutory per negara (laporan PT tetap menjadi dasar pelaporan pajak) |
| Struktur manajemen Organisasi → BU → Project (→ sub-project) dan penugasan PT–Project (v0.3, D-ORG-16) | Fixed assets, budgeting |
| COA (grup seragam), Cost Center, Accounting Dimension (termasuk `project` wajib), filter dimensi | Konsolidasi statutory, **eliminasi** intercompany, currency translation (penanda antar-PT sudah dicatat, D-ORG-08) |
| Voucher, baris, penomoran, approval, lampiran, riwayat status | Revaluasi FX dan realized/unrealized gain/loss |
| Posting batch, GL entry, saldo agregat per project | Skema data dokumen sumber milik modul operasional ERP |
| Rekening bank per PT, rekening koran, pencocokan, rekonsiliasi bank (v0.3) | |
| Laporan manajemen lintas PT per node organisasi (tanpa eliminasi) (v0.3) | |
| Integrasi, retry, karantina, rekonsiliasi integrasi; impor saldo awal | |
| Definisi laporan P&L/Balance Sheet, ekspor, audit event | |

## 2. Keputusan yang telah ditetapkan

| ID | Keputusan stakeholder | Interpretasi pada model | Status |
|---|---|---|---|
| D-01 | Dimensi diperlakukan sebagai key unik seperti ERPNext; filter dimensi seperti mencari *tag* ke master yang sudah didefinisikan. | Setiap Accounting Dimension menjadi **satu kolom key** (mis. `project`, `branch`) pada tabel transaksi dan GL. Nilainya adalah key unik record pada master referensi. Kolom dibuat otomatis oleh sistem saat dimensi diaktifkan. Detail §5.3 dan §6. | Ditetapkan |
| D-02 | ~~Satu database bersama, schema per tenant, pendekatan monolith.~~ **Diganti 19 Des 2026 (DOC-25 K28):** satu database per tenant ditambah database pusat `erp_master`; aplikasi tetap monolith (ADR-001, `miftah_branch`). | Detail §3 (MT-01–MT-10). | Diganti |
| QD-003 | Presisi angka dan aturan pembulatan dibuat sebagai parameter di initial setup. | Entitas ACCOUNTING_SETUP diisi melalui setup wizard dan dikunci setelah posting pertama. Detail §5.2 dan §8. | Ditetapkan |
| QD-005 | Format dan cakupan nomor voucher seperti Odoo atau ERPNext. | Pola nama ala ERPNext Naming Series + cakupan dan waktu penomoran ala Odoo (per Company + tipe voucher/journal + periode reset, nomor diberikan saat posting). Detail §5.4 dan §9. | Ditetapkan; rincian default **Perlu konfirmasi** |
| D-ORG-01–D-ORG-09 | Struktur organisasi berjenjang Organisasi → BU → Project → PT (tingkat Sub BU dihapus oleh D-ORG-16). PT badan hukum (rekening dan pajak sendiri), BU/Project unit manajemen. Rekening boleh dipakai banyak project. Rekonsiliasi di tingkat Organisasi. Tanpa eliminasi antar-PT tetapi penanda dicatat. PT dipilih bebas per project. Parameter pemisahan tugas dan peringatan saldo project. (`Struktur-Organisasi_DOC-13.md` §1A) | PT = COMPANY. Hierarki manajemen = ORG_UNIT (SA-10). Project = dimensi wajib dengan `reference_entity = ORG_UNIT`. Rekening dan rekonsiliasi = SA-11. Parameter = SETTING_VALUE. Detail §5.10, §5.11, DR-021–DR-025, D-09–D-12. | Ditetapkan (1 Desember 2026) |
| D-ORG-16 | Struktur disederhanakan menjadi Organisasi → BU → Project (→ sub-project). Tingkat Sub BU dihapus; pengelompokan setara Sub BU dicatat di nama project dengan format `<Sub BU> - <Project>`, mis. "Sub BU 2.1 - Project C1". Menggantikan bagian Sub BU di D-ORG-12; hierarki fleksibel dan sub-project tetap. (`Struktur-Organisasi_DOC-13.md` §1A) | `ORG_UNIT.unit_type` = `ORG\|BU\|PROJECT`. DR-026 diperbarui (ORG→BU, BU→PROJECT, PROJECT→PROJECT). Laporan berjenjang tanpa subtotal Sub BU (QD-020). Detail §5.10, D-09. | Ditetapkan (5 Desember 2026) |

### 2.1 Dampak terhadap dokumen kebutuhan

- **NFR-016 perlu direvisi.** Saat ini NFR-016 menyatakan penambahan dimensi "tidak memerlukan perubahan skema/kode". Dengan D-01, penambahan dimensi **mengubah skema** (menambah kolom), tetapi perubahan itu dilakukan otomatis oleh sistem, bukan oleh developer. Usulan rumusan baru: *"Penambahan Accounting Dimension tidak memerlukan perubahan kode aplikasi atau rilis; perubahan skema yang diperlukan dibuat otomatis, transaksional, dan teraudit oleh sistem."*
- **BR-010 dan Q-010** terjawab sebagian oleh QD-005 (lihat §9).
- **Q-002** terjawab oleh D-02, yang diganti DOC-25 K28 (satu database per tenant). **BR-004/Q-004** (presisi dan pembulatan) terjawab oleh QD-003; kebijakan kurs tetap terbuka.
- Pembaruan ini telah diterapkan ke `Kebutuhan-Sistem-Accounting_DOC-02.md` v0.2 (FR-037 initial setup, FR-038 provisioning dimensi, FR-039 penomoran voucher, BR-015, BR-016, revisi BR-004/BR-010/NFR-016), `User-Story-dan-Kriteria-Uji_DOC-03.md` (US-037–US-039), RTM, BRD, dan process flow setup.

## 3. Arsitektur penyimpanan multi-tenant (D-02)

> **Diubah 19 Des 2026 (DOC-25 K28):** isolasi tenant memakai **satu database per tenant** ditambah database pusat `erp_master`, mengikuti ADR-001 di branch `miftah_branch` repo ERP_Architectures, `DOC/ADR-001_Database-per-Tenant.md`, commit `a44b369`, Miftahullafid, 16 Des 2026. Menggantikan model lama "satu database, schema per tenant". Penamaan tabel `erp_master` mengikuti skema minimal ADR tersebut (§3): `TENANTS`, `TENANT_DB_ROUTES`, `TENANT_DOMAINS`, `PROVISIONING_AND_MIGRATION_LOGS`. Entitas SA-0 di §5.1 sudah digambar ulang mengikuti tabel `erp_master` ini.

```mermaid
flowchart LR
    APP[Aplikasi monolith] -->|1. cari rute dan status tenant| M[(erp_master<br/>TENANTS, TENANT_DB_ROUTES,<br/>TENANT_DOMAINS,<br/>PROVISIONING_AND_MIGRATION_LOGS,<br/>katalog global, audit platform)]
    APP -->|2. koneksi khusus tenant A| A[(tenant_a_db<br/>seluruh data bisnis tenant A<br/>+ salinan katalog)]
    APP -->|2. koneksi khusus tenant B| B[(tenant_b_db<br/>seluruh data bisnis tenant B<br/>+ salinan katalog)]
    T[(erp_tenant_template)] -.->|disalin saat tenant baru| A
    T -.-> B
```

| ID | Aturan penyimpanan | Alasan |
|---|---|---|
| MT-01 | Database pusat `erp_master` hanya berisi metadata platform: registri tenant (`TENANTS`), rute database (`TENANT_DB_ROUTES`), domain (`TENANT_DOMAINS`), log provisioning dan migrasi (`PROVISIONING_AND_MIGRATION_LOGS`), versi katalog global, admin platform, sesi akses dukungan, audit platform, dan karantina pesan tanpa tenant valid. Tabel bisnis (`GL_ENTRY`, `VOUCHER`, `ITEM`, dll.) dilarang ada di sini. | ADR-001 RULE-DB-01. |
| MT-02 | Setiap tenant memiliki tepat satu database (`tenant_<kode>_db`). Seluruh tabel bisnis berada di schema standar yang sama untuk semua tenant; schema dinamis per tenant tidak dibuat. Rute (`db_host`, `db_port`, `db_name`, `db_user`, `secret_ref`) disimpan di `TENANT_DB_ROUTES` sejak hari pertama, sehingga tenant dapat dipindah ke server lain cukup dengan memindahkan database dan memperbarui rute. | BR-001; ADR-001 RULE-DB-02, RULE-OPS-03. |
| MT-03 | Tabel di database tenant **tidak menyimpan `tenant_id`**; tenant implisit dari database. `tenant_id`/`tenant_code` tetap wajib pada artefak di luar database tenant: pesan antrean/outbox, job, cache key, path file/objek, log, dan file ekspor. | ADR-001 RULE-DB-03. |
| MT-04 | Setiap request atau job mengambil rute dari `erp_master` (atau cache yang tervalidasi), memeriksa status tenant `ACTIVE` dan `migration_status` `READY`, lalu membuka koneksi ke database tenant. Tanpa konteks tenant, status `SUSPENDED` atau `PROVISIONING`, atau skema yang gagal dimigrasi (`migration_status` = `MIGRATION_FAILED`), request ditolak (*deny-by-default*, *fail-fast*). | NFR-001; ADR-001 RULE-CONN-01. |
| MT-05 | Setiap database tenant memakai kredensial PostgreSQL sendiri; kredensial tenant A tidak dapat `CONNECT` ke database tenant B maupun `erp_master`. Kredensial disimpan sebagai referensi *secret manager*, bukan teks biasa. Pool koneksi dibatasi per database (ukuran maksimum dan *idle timeout*) agar total koneksi tidak melampaui `max_connections`. | Defense in depth; ADR-001 RULE-CONN-02, RULE-CONN-03. |
| MT-06 | Tenant baru dibuat dengan menyalin database template `erp_tenant_template` yang sudah memuat skema terbaru, lalu data awal diisi dan statusnya dicatat di `erp_master`. Migrasi dijalankan dulu di template, lalu bertahap ke semua database tenant `ACTIVE`; versi skema per tenant dicatat di `TENANTS.schema_version`. Tenant yang gagal migrasi ditandai `MIGRATION_FAILED` di `TENANTS.migration_status`, terpisah dari status langganannya (DOC-25 K98), dan akses tulisnya ditutup sampai diperbaiki. | ADR-001 RULE-OPS-01, RULE-OPS-02. |
| MT-07 | Di dalam database tenant, entitas pembukuan tetap memiliki `company_id`; foreign key ke master memakai composite key `(company_id, id)` agar referensi lintas Company ditolak database. | BR-002, FR-002. |
| MT-08 | Modul ERP lain dalam monolith berada di database tenant yang sama, sehingga kolom dimensi dapat memakai **foreign key nyata** ke tabel master modul lain (mis. `project`). | Mendukung D-01 dengan referential integrity. |
| MT-09 | Katalog global (`CURRENCY`, `LOCALE`, `PERMISSION`, `SYSTEM_MODULE`) disalin ke tabel referensi di setiap database tenant saat provisioning dan setiap rilis katalog, karena foreign key lintas database tidak didukung. Salinan ini hanya boleh diubah oleh runner sinkronisasi resmi. | ADR-001 RULE-REF-01, RULE-REF-02. |
| MT-10 | Backup dan restore dapat dilakukan per database tenant secara mandiri (PITR atau `pg_restore`) tanpa mengganggu tenant lain. | NFR-011; ADR-001 RULE-OPS-04. |

## 4. Konvensi pemodelan

| ID | Konvensi | Alasan / referensi |
|---|---|---|
| MC-01 | Primary key surrogate `uuid` untuk setiap entitas; kode bisnis (`code`, `voucher_number`) adalah unique key terpisah. | Kode dapat berubah; ID stabil untuk referensi lintas modul dan dimensi. |
| MC-02 | Entitas pembukuan memiliki `company_id NOT NULL` (lihat MT-07). | BR-002. |
| MC-03 | Kolom nominal disimpan dengan **skala penyimpanan tetap** `decimal(24,6)` dan kurs `decimal(24,9)`. Presisi tampilan/pembulatan ditentukan parameter ACCOUNTING_SETUP (≤ skala penyimpanan) sehingga perubahan parameter tidak memerlukan DDL. Tidak ada floating-point. | QD-003, §8.1 spesifikasi. |
| MC-04 | Timestamp `timestamptz` (UTC); `posting_date`/`document_date` bertipe `date`. | NFR-015. |
| MC-05 | Master tidak dihapus fisik; memakai `status` dan `valid_from`/`valid_to`. FK memakai `ON DELETE RESTRICT`. | BR-009. |
| MC-06 | Entitas append-only (GL_ENTRY, POSTING_BATCH, *_HISTORY, *_EVENT, WORKFLOW_ACTION_LOG, AUDIT_EVENT) tidak mengizinkan UPDATE/DELETE oleh role aplikasi. | BR-006, NFR-003. |
| MC-07 | Entitas yang dapat diubah memiliki kolom audit standar `created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`; tidak digambar ulang pada diagram. | Optimistic locking, skenario §11.7 spesifikasi. |
| MC-08 | Status disimpan sebagai kode enumerasi teks yang terdokumentasi. | NFR-014. |
| MC-09 | Nama entitas `UPPER_SNAKE_CASE`, kolom `lower_snake_case`; kolom dimensi memakai `DIMENSION_DEFINITION.fieldname`. | Konsistensi; D-01. |
| MC-10 | Pada diagram, `dim_fieldname` adalah **placeholder** untuk kolom dimensi dinamis (satu kolom per dimensi aktif), mis. `project`, `branch`, `department`. | D-01. |
| MC-11 | Nama PK **unik di seluruh model**, sebab FK diberi nama yang sama dengan PK tabel tujuan (DOC-20 OC-04). Tabel baru memakai `<nama_entitas>_id`. Nama pendek lama yang tidak bentrok (mis. `setup_id`, `policy_id`, `message_id`) tetap dipakai. Diubah 17 Des 2026 karena bentrok: PLATFORM_AUDIT_EVENT, USER_ROLE_ASSIGNMENT, PERIOD_STATUS_EVENT, CLOSE_CHECKLIST_TEMPLATE, CLOSE_CHECKLIST_ITEM, VOUCHER_STATUS_HISTORY, ORG_UNIT_PARENT_HISTORY, PT_PROJECT_ASSIGNMENT, JOURNAL_TEMPLATE. | Mencegah FK menunjuk tabel yang salah saat DDL atau generator kode dibuat (audit arsitektur 17 Des 2026). |
| MC-12 | Kolom dimensi pada baris jurnal (`VOUCHER_LINE`, `GL_ENTRY`, `ACCOUNT_BALANCE`) bernama `DIMENSION_DEFINITION.fieldname` (mis. `project`) dan berisi id nilai master sumbernya; dokumen operasional memakai FK biasa (`project_id`). Saat posting lewat FD-17, `project_id` dokumen dipetakan ke kolom dimensi `project`. Cabang bukan dimensi: cabang = sub-project di kolom `project` (DOC-25 K27). | Menjelaskan perbedaan `project` dan `project_id` antar-dokumen (D-01, MC-10). |

Notasi kardinalitas Mermaid: `||` tepat satu, `|o` nol atau satu, `}o` nol atau banyak, `}|` satu atau banyak.

## 5. Area subjek dan ERD

| Kode | Area subjek | Schema | Entitas | Kebutuhan utama |
|---|---|---|---|---|
| SA-0 | Platform | `erp_master`; katalog PERMISSION, CURRENCY, LOCALE juga disalin ke database tenant (MT-09) | TENANTS, TENANT_DB_ROUTES, TENANT_DOMAINS, PROVISIONING_AND_MIGRATION_LOGS, PERMISSION, CURRENCY, LOCALE, SUPPORT_ACCESS_SESSION, PLATFORM_AUDIT_EVENT, INTEGRATION_QUARANTINE | FR-001, FR-005, FR-033, FR-060 |
| SA-1 | Pengguna dan akses | tenant | APP_USER, ROLE, ROLE_PERMISSION, USER_ROLE_ASSIGNMENT, TRANSLATION (P1) | FR-001–FR-004, FR-018, FR-060–FR-064 |
| SA-2 | Setup, Company, kalender | tenant | ACCOUNTING_SETUP, COMPANY, COMPANY_DEFAULT_ACCOUNT, ACCOUNTING_POLICY, FISCAL_YEAR, ACCOUNTING_PERIOD, PERIOD_STATUS_EVENT, CLOSE_CHECKLIST_TEMPLATE, CLOSE_CHECKLIST_ITEM, PERIOD_CLOSE_RUN, PERIOD_CLOSE_RESULT | FR-006, FR-015, FR-024, FR-025, FR-027 |
| SA-3 | Master analitis | tenant | ACCOUNT, COST_CENTER, DIMENSION_DEFINITION, DIMENSION_COMPANY_SETTING, DIMENSION_VALUE, DIMENSION_FILTER, DIMENSION_FILTER_ACCOUNT, DIMENSION_FILTER_VALUE, DIMENSION_COLUMN_TARGET | FR-007–FR-013 |
| SA-4 | Voucher dan workflow | tenant | VOUCHER_TYPE, NUMBERING_SERIES, NUMBERING_SEQUENCE, VOUCHER, VOUCHER_LINE, VOUCHER_STATUS_HISTORY, ATTACHMENT, VOUCHER_COMMENT, WORKFLOW_STATE_MASTER, WORKFLOW_ACTION_MASTER, WORKFLOW, WORKFLOW_STATE, WORKFLOW_TRANSITION, WORKFLOW_INSTANCE, WORKFLOW_TASK, WORKFLOW_ACTION_LOG, WORKFLOW_DELEGATION (P1) | FR-014–FR-018, FR-021–FR-023 |
| SA-5 | Ledger dan saldo | tenant | POSTING_BATCH, GL_ENTRY, ACCOUNT_BALANCE | FR-019, FR-020, FR-028, BR-013 |
| SA-6 | Integrasi dan rekonsiliasi | tenant | SOURCE_SYSTEM, INTEGRATION_MESSAGE, INTEGRATION_ATTEMPT, RECONCILIATION_RUN, RECONCILIATION_ITEM | FR-033–FR-036 |
| SA-7 | Saldo awal | tenant | OPENING_BALANCE_IMPORT, OPENING_BALANCE_IMPORT_LINE | FR-026, FR-027 |
| SA-8 | Pelaporan | tenant | REPORT_DEFINITION, REPORT_LINE, REPORT_LINE_ACCOUNT_MAP, REPORT_EXPORT_JOB | FR-028–FR-032 |
| SA-9 | Audit | tenant | AUDIT_EVENT | FR-004, NFR-003 |
| SA-10 | Struktur manajemen (v0.3) | tenant | ORG_UNIT, ORG_UNIT_CLOSURE, ORG_UNIT_PARENT_HISTORY, PT_PROJECT_ASSIGNMENT, SETTING_DEFINITION, SETTING_VALUE, JOURNAL_TEMPLATE, JOURNAL_TEMPLATE_LINE | FR-040–FR-044, FR-049, FR-052, FR-MD-013 |
| SA-11 | Bank dan rekonsiliasi (v0.3) | tenant | BANK_ACCOUNT, BANK_STATEMENT, BANK_STATEMENT_LINE, BANK_RECON_MATCH, BANK_RECONCILIATION | FR-045–FR-047, FR-050, FR-051 |

Semua PT dalam satu organisasi berada di **satu database tenant** (D-ORG-09, OQ-ORG-02). Karena itu agregasi lintas PT untuk laporan manajemen adalah query biasa di dalam satu database, bukan lintas database.

### 5.0a Hubungan dengan ERD modul operasional (DOC-20) (v0.6)

| Topik | Ketentuan |
|---|---|
| Lokasi model | Area subjek **SA-12–SA-20** (master data operasional, penjualan, pembelian, stok, valuasi, dokumen tagihan/pembayaran, penjualan unit properti) dimodelkan di `Model-Data-Operasional_DOC-20.md` (DOC-20), dalam database tenant yang sama. ERD ini tidak menduplikasi entitasnya. |
| Pembentukan jurnal | Dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation, Payment Entry) membentuk **VOUCHER** + VOUCHER_LINE lewat FD-17 (posting), dengan tautan dokumen sumber. SI/PI/PE milik Accounting (D-OPS-07); model dokumennya ada di DOC-20 SA-18. Posting tanpa approval voucher kecuali Payment Entry (BR-OPS-012). |
| Akun | Akun persediaan dan penampung — 1150 Persediaan barang, 2150 Barang diterima belum ditagih, 2155 Aset diterima belum ditagih — berasal dari **COA tunggal** grup (D-13), bukan master terpisah. |

Contoh: Purchase Receipt PT C1a untuk "Sub BU 2.1 - Project C1" ke gudang `C1A-UTAMA` membentuk voucher D 1150 / K 2150 di buku PT C1a dengan dimensi `project` terisi.

### 5.0 ERD tingkat tinggi

```mermaid
erDiagram
    TENANTS ||--|| TENANT_DB : "data bisnis di"
    TENANT_DB ||--|| ACCOUNTING_SETUP : "initial setup"
    TENANT_DB ||--o{ COMPANY : memiliki
    TENANT_DB ||--o{ APP_USER : memiliki
    TENANT_DB ||--o{ DIMENSION_DEFINITION : mendefinisikan
    APP_USER ||--o{ USER_ROLE_ASSIGNMENT : menerima
    COMPANY |o--o{ USER_ROLE_ASSIGNMENT : "membatasi scope"
    COMPANY ||--o{ FISCAL_YEAR : memiliki
    FISCAL_YEAR ||--|{ ACCOUNTING_PERIOD : terdiri
    COMPANY ||--o{ ACCOUNT : "memiliki COA"
    COMPANY ||--o{ COST_CENTER : memiliki
    DIMENSION_DEFINITION ||--o{ DIMENSION_COMPANY_SETTING : "diatur per Company"
    DIMENSION_DEFINITION ||--o{ DIMENSION_FILTER : "dibatasi oleh"
    COMPANY ||--o{ NUMBERING_SERIES : memiliki
    NUMBERING_SERIES ||--o{ NUMBERING_SEQUENCE : "counter per periode"
    COMPANY ||--o{ VOUCHER : mencatat
    VOUCHER ||--|{ VOUCHER_LINE : berisi
    ACCOUNT ||--o{ VOUCHER_LINE : dibebankan
    COST_CENTER |o--o{ VOUCHER_LINE : mengklasifikasi
    VOUCHER |o--o{ WORKFLOW_INSTANCE : "alur persetujuan"
    VOUCHER |o--o| POSTING_BATCH : "diposting oleh"
    POSTING_BATCH ||--|{ GL_ENTRY : menghasilkan
    VOUCHER_LINE ||--o{ GL_ENTRY : "sumber baris"
    VOUCHER |o--o{ VOUCHER : "direversal oleh"
    SOURCE_SYSTEM ||--o{ INTEGRATION_MESSAGE : mengirim
    INTEGRATION_MESSAGE |o--o| VOUCHER : membentuk
    TENANT_DB ||--o{ SETTING_VALUE : "parameter grup dan pengaturan"
    TENANT_DB ||--o{ ORG_UNIT : "struktur manajemen"
    ORG_UNIT |o--o{ ORG_UNIT : "induk dari"
    ORG_UNIT |o--o{ USER_ROLE_ASSIGNMENT : "scope baca"
    ORG_UNIT ||--o{ PT_PROJECT_ASSIGNMENT : "project"
    COMPANY ||--o{ PT_PROJECT_ASSIGNMENT : "PT"
    ORG_UNIT |o--o{ VOUCHER_LINE : "project wajib"
    ORG_UNIT |o--o{ GL_ENTRY : "project wajib"
    COMPANY ||--o{ BANK_ACCOUNT : memiliki
    BANK_ACCOUNT |o--o{ VOUCHER_LINE : "baris bank"
    BANK_ACCOUNT ||--o{ BANK_STATEMENT : "rekening koran"
    BANK_STATEMENT_LINE ||--o{ BANK_RECON_MATCH : dicocokkan
    GL_ENTRY ||--o{ BANK_RECON_MATCH : dicocokkan
```

`TENANT_DB` pada diagram adalah representasi konseptual database tenant `tenant_<kode>_db`, bukan tabel; `TENANTS` berada di `erp_master` (MT-01, MT-02). Relasi kolom dimensi dinamis ke master referensi dijelaskan pada §5.3. Relasi ORG_UNIT ke VOUCHER_LINE/GL_ENTRY adalah kolom dimensi `project` (D-10). Struktur manajemen dan bank dirinci pada §5.10 dan §5.11.

### 5.1 SA-0 Platform dan SA-1 Pengguna/akses

```mermaid
erDiagram
    TENANTS {
        uuid tenant_id PK "di erp_master (MT-01)"
        string tenant_code UK
        string tenant_name
        string status "PROVISIONING|ACTIVE|SUSPENDED|ARCHIVED"
        string schema_version "versi skema database tenant (MT-06)"
        string migration_status "MIGRATING|READY|MIGRATION_FAILED (MT-04, MT-06, K98)"
        string default_locale FK "ref LOCALE, default id-ID (CFG-A07), v0.7"
        timestamptz created_at
    }
    TENANT_DB_ROUTES {
        uuid route_id PK
        uuid tenant_id FK
        string db_host
        int db_port
        string db_name UK "tenant_<kode>_db"
        string db_user
        string secret_ref "referensi secret manager, bukan password"
        int pool_max_size
        boolean is_primary
    }
    TENANT_DOMAINS {
        uuid domain_id PK
        uuid tenant_id FK
        string domain_name UK
        boolean is_primary
    }
    PROVISIONING_AND_MIGRATION_LOGS {
        uuid log_id PK
        uuid tenant_id FK
        string operation_type "PROVISION|MIGRATE|SUSPEND|RESTORE"
        string target_version
        string status "PENDING|RUNNING|SUCCESS|FAILED"
        text error_detail
        timestamptz executed_at
    }
    PERMISSION {
        string permission_code PK "mis. voucher.post, period.reopen"
        string description
        boolean is_sensitive
    }
    CURRENCY {
        string currency_code PK "ISO 4217"
        string name
        int minor_unit
    }
    LOCALE {
        string locale_code PK "BCP 47: en-US, id-ID"
        string name
        boolean is_source "true hanya en-US"
        boolean is_active "CFG-A08"
    }
    SUPPORT_ACCESS_SESSION {
        uuid session_id PK
        uuid tenant_id FK
        string platform_operator_id
        string approved_by_user_id "user tenant yang menyetujui"
        text reason
        string access_scope "READ|READ_WRITE + Company"
        timestamptz started_at
        timestamptz expires_at
        timestamptz ended_at
        string status "REQUESTED|APPROVED|ACTIVE|ENDED|DENIED"
    }
    PLATFORM_AUDIT_EVENT {
        uuid platform_audit_event_id PK
        uuid tenant_id FK "null untuk event platform murni"
        uuid support_session_id FK
        string actor_id
        string action
        string result
        string correlation_id
        timestamptz occurred_at
    }
    APP_USER {
        uuid user_id PK
        string identity_ref UK "IDENTITY.identity_id di erp_master, tanpa FK"
        string display_name
        boolean is_service_account
        string status "ACTIVE|LOCKED|INACTIVE"
        string preferred_locale FK "ref LOCALE; null = default tenant, v0.7"
    }
    ROLE {
        uuid role_id PK
        string code UK
        string name
        boolean is_system "disalin dari template platform"
        string allowed_scope_type "TENANT|COMPANY|ORG_UNIT; null = semua cakupan (DR-034)"
        boolean requires_mfa "wajib login dua langkah (K84)"
    }
    ROLE_PERMISSION {
        uuid role_id PK, FK
        string permission_code PK "ref PERMISSION"
    }
    USER_ROLE_ASSIGNMENT {
        uuid user_role_assignment_id PK
        uuid user_id FK
        uuid role_id FK
        string scope_type "TENANT|COMPANY|ORG_UNIT (v0.3)"
        uuid company_id FK "wajib bila scope COMPANY"
        uuid org_unit_id FK "wajib bila scope ORG_UNIT, v0.3"
        uuid substitute_for_user_id FK "terisi = pengganti sementara pengguna ini (DR-037)"
        date valid_from
        date valid_to
        string status
    }
    TRANSLATION {
        uuid translation_id PK
        string entity_type "ACCOUNT|ITEM|ITEM_GROUP|UOM|PAYMENT_TERMS|STOCK_ENTRY_TYPE|STOCK_ADJUSTMENT_REASON (P1)"
        uuid record_id "id record master"
        string field_name "mis. name"
        string locale_code FK "ref LOCALE"
        string text
        timestamptz updated_at
    }

    TENANTS ||--o{ TENANT_DB_ROUTES : "rute database"
    TENANTS ||--o{ TENANT_DOMAINS : domain
    TENANTS ||--o{ PROVISIONING_AND_MIGRATION_LOGS : "log provisioning dan migrasi"
    TENANTS ||--o{ SUPPORT_ACCESS_SESSION : "diakses melalui"
    SUPPORT_ACCESS_SESSION |o--o{ PLATFORM_AUDIT_EVENT : mencatat
    PERMISSION ||--o{ ROLE_PERMISSION : "diberikan ke"
    ROLE ||--o{ ROLE_PERMISSION : memberi
    APP_USER ||--o{ USER_ROLE_ASSIGNMENT : menerima
    APP_USER |o--o{ USER_ROLE_ASSIGNMENT : "digantikan sementara"
    ROLE ||--o{ USER_ROLE_ASSIGNMENT : ditugaskan
    LOCALE ||--o{ TENANTS : "bahasa default"
    LOCALE |o--o{ APP_USER : "bahasa pilihan"
    LOCALE ||--o{ TRANSLATION : "bahasa terjemahan"
```

Catatan:

- TENANTS, TENANT_DB_ROUTES, TENANT_DOMAINS, PROVISIONING_AND_MIGRATION_LOGS, SUPPORT_ACCESS_SESSION, dan PLATFORM_AUDIT_EVENT berada di database `erp_master` (MT-01); sisanya di database tenant.
- **Tabel login** (DOC-25 K51, K84, K98) juga di `erp_master` dan belum digambar di sini: IDENTITY, TENANT_MEMBERSHIP, USER_SESSION, IDENTITY_MFA_FACTOR, dan IDENTITY_RECOVERY_CODE. Kolomnya ada di draf SQL `00004_identitas_dan_sesi.sql` (**Usulan**, terbuka untuk koreksi Tech Lead).
- PERMISSION, CURRENCY, dan LOCALE adalah katalog global. Induknya di `erp_master`; salinannya ada di setiap database tenant dan menjadi tujuan FK tabel tenant, karena FK lintas database tidak didukung. Salinan hanya diubah runner sinkronisasi (MT-09).
- **Bahasa (v0.7, FR-060–FR-065, FSD FD-42):** `TENANTS.default_locale` dan `APP_USER.preferred_locale` menentukan bahasa antarmuka. Teks antarmuka (menu, layar, pesan) **tidak** disimpan di database; katalog terjemahan dirilis bersama aplikasi (R-42.11). TRANSLATION (P1) hanya untuk nama alternatif data master; tanpa FK fisik ke record karena polimorfik, divalidasi service. Unik per (`entity_type`, `record_id`, `field_name`, `locale_code`). AUDIT_EVENT menyimpan kode pesan dan parameter, bukan teks (R-42.5).
- Service account modul operasional ERP dimodelkan sebagai APP_USER `is_service_account = true` sehingga scope Company memakai mekanisme yang sama (BR-012).
- Pemisahan tugas (FR-018) ditegakkan melalui permission per aksi (`voucher.create`, `voucher.approve`, `voucher.post`, `period.close`, `period.reopen`, `setup.change_precision`) dan aturan self-approval pada ACCOUNTING_POLICY. SOD-08 dan SOD-09 (v0.3) diaktifkan oleh CFG-P02 dan CFG-P03 di SETTING_VALUE (§5.10), yang perubahannya disetujui orang kedua (DOC-25 K93).
- **Scope ORG_UNIT (v0.3, FR-044, BR-019):** memberi hak **baca laporan** atas baris GL semua PT yang `project ∈ turunan(org_unit_id)` menurut ORG_UNIT_CLOSURE. Hak transaksi tetap per scope COMPANY. Pengecualian: role `GROUP_TREASURY` pada node Organisasi memegang permission rekonsiliasi bank untuk semua PT (BR-021), dan DBO menyetujui dokumen BU/project yang dipegangnya (D-ORG-19; mekanismenya lewat modul workflow DOC-24, OQ-WF-01 ditutup 17 Des 2026). Filter baris diterapkan di server untuk layar, API, ekspor, dan job (NFR-017).

### 5.2 SA-2 Initial setup, Company, kalender, dan penutupan periode

```mermaid
erDiagram
    ACCOUNTING_SETUP {
        uuid setup_id PK "tepat satu baris per database tenant"
        int currency_precision "jumlah desimal nominal, default 2"
        int rate_precision "desimal kurs, default 9"
        string rounding_method "HALF_UP|HALF_EVEN"
        decimal balance_tolerance "default 0"
        decimal max_auto_round_off "selisih maksimum ke akun round-off"
        string auto_round_off_origins "INTEGRATION,SYSTEM, MANUAL default tidak"
        string setup_status "DRAFT|COMPLETED"
        boolean is_locked "true setelah posting pertama"
        timestamptz completed_at
        uuid completed_by FK
        timestamptz locked_at
    }
    COMPANY {
        uuid company_id PK
        string code UK
        string legal_name
        string base_currency FK "ref CURRENCY"
        uuid round_off_account_id FK
        uuid round_off_cost_center_id FK
        uuid default_cost_center_id FK "Cost Center utama, pola ERPNext Main, v0.8"
        string abbreviation "token {COMPANY} pada nomor voucher"
        string status "DRAFT|ACTIVE|INACTIVE"
        string tax_id "NPWP, PT badan hukum (v0.3)"
        boolean is_vat_registered "PT berstatus PKP (DOC-25 K68)"
        date vat_registered_from "tanggal mulai PKP, null bila belum PKP (DOC-25 K68)"
        string template_code "template PT grup asal inisiasi, FR-049, v0.3"
        timestamptz initiated_at "v0.3"
    }
    COMPANY_DEFAULT_ACCOUNT {
        uuid company_default_account_id PK
        uuid company_id FK
        string account_role UK "unik per Company, lihat 5.2.1, v0.8"
        uuid account_id FK "akun posting milik Company yang sama"
        string source "TEMPLATE|MANUAL"
        uuid updated_by FK
        timestamptz updated_at
    }
    ACCOUNTING_POLICY {
        uuid policy_id PK
        uuid company_id FK
        boolean self_approval_allowed "dikunci false (DOC-25 K73)"
        string reversal_date_policy "FDD-05: ORIGINAL_IF_OPEN_ELSE_NEXT_OPEN"
        boolean multi_currency_enabled "Q-004, default false"
        int unidentified_receipt_days "CFG-B14, kosong = tanpa peringatan"
        time payment_request_cutoff "CFG-B15, pengingat, tidak menolak"
        date effective_from
        date effective_to
    }
    FISCAL_YEAR {
        uuid fiscal_year_id PK
        uuid company_id FK
        string code UK "unik per Company, mis. 2026 atau 2026-2027"
        date start_date
        date end_date
        string status "OPEN|CLOSED"
        timestamptz closed_at "terisi saat CLOSED (DR-035)"
        uuid closed_by FK
    }
    ACCOUNTING_PERIOD {
        uuid period_id PK
        uuid company_id FK
        uuid fiscal_year_id FK
        string period_code UK "mis. 2026-11"
        date start_date
        date end_date
        string status "OPEN|CLOSED"
        timestamptz closed_at
        uuid closed_by FK
    }
    PERIOD_STATUS_EVENT {
        uuid period_status_event_id PK
        uuid period_id FK
        string from_status
        string to_status
        uuid actor_id FK
        text reason "wajib untuk reopen"
        uuid close_run_id FK
        timestamptz occurred_at
        string correlation_id
    }
    CLOSE_CHECKLIST_TEMPLATE {
        uuid close_checklist_template_id PK
        uuid company_id FK
        string name
        string status
    }
    CLOSE_CHECKLIST_ITEM {
        uuid close_checklist_item_id PK
        uuid close_checklist_template_id FK
        string code
        string description
        string check_type "AUTOMATED|MANUAL"
        boolean is_blocking
        int sort_order
    }
    PERIOD_CLOSE_RUN {
        uuid close_run_id PK
        uuid period_id FK
        uuid close_checklist_template_id FK
        uuid started_by FK
        string status "IN_PROGRESS|READY|BLOCKED|COMPLETED|ABORTED"
        timestamptz started_at
        timestamptz completed_at
    }
    PERIOD_CLOSE_RESULT {
        uuid result_id PK
        uuid close_run_id FK
        uuid close_checklist_item_id FK
        string result "PASS|FAIL|ACCEPTED_EXCEPTION"
        text note
        uuid reviewed_by FK
        timestamptz reviewed_at
    }

    COMPANY ||--o{ ACCOUNTING_POLICY : "versi kebijakan"
    COMPANY ||--o{ COMPANY_DEFAULT_ACCOUNT : "akun default"
    ACCOUNT ||--o{ COMPANY_DEFAULT_ACCOUNT : "ditunjuk sebagai"
    COMPANY ||--o{ FISCAL_YEAR : memiliki
    FISCAL_YEAR ||--|{ ACCOUNTING_PERIOD : terdiri
    ACCOUNTING_PERIOD ||--o{ PERIOD_STATUS_EVENT : "riwayat status"
    COMPANY ||--o{ CLOSE_CHECKLIST_TEMPLATE : memiliki
    CLOSE_CHECKLIST_TEMPLATE ||--|{ CLOSE_CHECKLIST_ITEM : berisi
    ACCOUNTING_PERIOD ||--o{ PERIOD_CLOSE_RUN : "pre-close"
    CLOSE_CHECKLIST_TEMPLATE ||--o{ PERIOD_CLOSE_RUN : dipakai
    PERIOD_CLOSE_RUN ||--|{ PERIOD_CLOSE_RESULT : menghasilkan
    CLOSE_CHECKLIST_ITEM ||--o{ PERIOD_CLOSE_RESULT : dinilai
    PERIOD_CLOSE_RUN |o--o{ PERIOD_STATUS_EVENT : "dasar close"
```

Catatan:

- **ACCOUNTING_SETUP** mewakili *main initial setup* (QD-003), setara gabungan ERPNext *Setup Wizard* + *System Settings* (`currency_precision`, `rounding_method`). Parameter berlaku seragam untuk seluruh Company di tenant agar laporan lintas Company sebanding. Aturan lengkap pada §8.
- Akun dan Cost Center round-off ditetapkan **per Company** (pola ERPNext *Company → Round Off Account*), karena akun berada dalam COA Company.
- ACCOUNTING_POLICY tetap *effective-dated* untuk kebijakan non-presisi (self-approval, tanggal reversal) sesuai FR-013/FR-027. Sejak 31 Des 2026, persetujuan bawaan (CFG-B07), tanggal mundur (CFG-B08), tutup buku berurutan (CFG-B09), dan batas selisih pelunasan (CFG-B13) disimpan di SETTING_VALUE per PT, karena perubahannya disetujui orang kedua (DOC-25 K93).
- Status periode baseline `OPEN|CLOSED` (FR-024/BR-007); status tambahan **Perlu konfirmasi** (QD-007).
- **COMPANY_DEFAULT_ACCOUNT (v0.8)** menyimpan akun default per Company, pola ERPNext *Company → tab Accounts*. Entitas ini menjadi tingkat terakhir pengambilan akun "default modul PT" yang sudah dirujuk FR-MD-003 dan FSD R-34.4, tetapi sebelumnya belum punya entitas. Rincian di §5.2.1.

#### 5.2.1 Akun default per Company (v0.8)

**Latar.** Saat Company baru dibuat, ERPNext membuat COA standar dan mengisi akun default di master Company. Dengan begitu transaksi langsung berjalan tanpa konfigurasi manual. Di sistem ini, PT baru dibuat dari template grup (FD-23, FR-049) dengan COA tunggal (D-13). Akun default diisi otomatis dari template yang sama.

**Model.** Akun default disimpan sebagai baris per peran (`account_role`) di COMPANY_DEFAULT_ACCOUNT, bukan sebagai kolom per akun di COMPANY (D-16). Daftar peran adalah enum di kode aplikasi, bersama syarat akun dan tanda wajibnya. Pengecualian: akun dan Cost Center round-off tetap kolom COMPANY (`round_off_account_id`, `round_off_cost_center_id`) karena sudah ditetapkan (RP-001, CFG-B04).

**Peran akun default dan pemetaannya ke COA tunggal:**

| `account_role` | Padanan field ERPNext (Company) | Akun template COA tunggal | Syarat akun (`account_type`, atau `root_type` bila disebut) | Wajib sebelum Company ACTIVE | Dipakai oleh |
|---|---|---|---|---|---|
| `DEFAULT_BANK` | Default Bank Account | `1112.nn` rekening utama PT | BANK, terhubung ke BANK_ACCOUNT milik PT yang sama (DR-023) | Ya, diisi dari rekening pertama (FD-23 langkah 4) | Payment Entry dan Mode of Payment BANK bila akun tidak dipilih |
| `DEFAULT_CASH` | Default Cash Account | 1111 Kas kecil | CASH | Ya | Belanja langsung kas kecil (FR-PU-012), Mode of Payment CASH |
| `DEFAULT_RECEIVABLE` | Default Receivable Account | 1120 Piutang usaha | RECEIVABLE | Ya | Sales Invoice bila Party Account pelanggan kosong |
| `DEFAULT_PAYABLE` | Default Payable Account | 2110 Utang usaha | PAYABLE | Ya | Purchase Invoice bila Party Account pemasok kosong |
| `DEFAULT_INCOME` | Default Income Account | 4130 Pendapatan penjualan barang (QD-022) | INCOME | Ya | Baris Sales Invoice setelah Item Default dan Item Group Default (FR-MD-003) |
| `DEFAULT_EXPENSE` | Default Expense Account | 5120 Harga pokok penjualan barang (QD-022) | COGS | Ya | HPP Delivery Note dan beban baris Purchase Invoice setelah Item Default dan Item Group Default |
| `DEFAULT_INVENTORY` | Default Inventory Account | 1150 Persediaan barang | STOCK | Ya bila modul stok aktif | Gudang tanpa akun persediaan sendiri |
| `STOCK_RECEIVED_NOT_BILLED` | Stock Received But Not Billed | 2150 Barang diterima belum ditagih | STOCK_RECEIVED_NOT_BILLED | Ya bila modul stok aktif | Purchase Receipt sebelum Purchase Invoice |
| `STOCK_ADJUSTMENT` | Stock Adjustment Account | 5230 Selisih dan penyesuaian persediaan | STOCK_ADJUSTMENT | Ya bila modul stok aktif | Stock Reconciliation, Stock Entry, voucher penyesuaian repost |
| `ADVANCE_PAID` | Default Advance Paid Account | 1160 Uang muka pembelian | ASSET | Ya | Uang muka ke pemasok (FR-PU-007) |
| `ADVANCE_RECEIVED` | Default Advance Received Account | 2123 Uang muka pelanggan lainnya | `root_type` LIABILITY | Ya | Uang muka pelanggan (FR-SL-006) |
| `UNIT_DEPOSIT` | — (khusus proyek ini) | 2121 Titipan booking (kode usulan, DOC-25 B9) | `root_type` LIABILITY | Ya bila modul penjualan unit aktif | Payment Entry penjualan unit sebelum PPJB (DOC-20 §4.9, DOC-25 K30) |
| `UNIT_ADVANCE` | — (khusus proyek ini) | 2122 Uang muka PPJB (kode usulan, DOC-25 B9) | `root_type` LIABILITY | Ya bila modul penjualan unit aktif | Payment Entry penjualan unit setelah PPJB; jurnal PPJB 2121 ke 2122 |
| `UNIT_CANCELLATION_INCOME` | — (khusus proyek ini) | 4190 Pendapatan lain-lain (DOC-25 K98) | `root_type` INCOME | Ya bila modul penjualan unit aktif | Potongan pembatalan penjualan unit (DOC-25 K19) |
| `EMPLOYEE_REIMBURSEMENT` | — (khusus proyek ini) | 2160 Utang penggantian karyawan | PAYABLE | Ya bila belanja langsung aktif | Belanja langsung dengan uang pribadi karyawan (FR-PU-012) |
| `RETAINED_EARNINGS` | — (di ERPNext dipilih saat Period Closing Voucher) | 3200 Laba ditahan | `root_type` EQUITY | Ya | Jurnal penutup tahun, disusun sistem per project (DOC-25 K12, K78; DR-035), akun khusus CFG-D07 |
| `OPENING_BALANCE_TEMP` | — (Temporary Opening di ERPNext) | 3900 Saldo awal sementara | `root_type` EQUITY | Ya | Impor saldo awal GL (FD-13) dan Stock Reconciliation Opening (BR-OPS-028), akun khusus CFG-D07 |
| `WRITE_OFF` | Write Off Account | 5250 Selisih pelunasan (slot disetujui 16 Des 2026, kode usulan) | `root_type` EXPENSE | Tidak | Penghapusan sisa tagihan kecil di Payment Entry sampai batas CFG-B13 (`WRITE_OFF_LIMIT` di SETTING_VALUE, DOC-25 K93); nilai batas diisi Finance (QD-021) |
| `EXCHANGE_GAIN_LOSS` | Exchange Gain / Loss Account | Belum ada | — | Tidak | Reserved; aktif bila multi-currency disetujui (Q-004, D-06) |
| `EXPENSES_INCLUDED_IN_VALUATION` | Expenses Included In Valuation | Belum ada | — | Tidak | Reserved; landed cost P2 (DOC-18 §2) |
| `ACCUMULATED_DEPRECIATION`, `DEPRECIATION_EXPENSE`, `ASSET_DISPOSAL_GAIN_LOSS`, `CAPITAL_WIP` | Accumulated Depreciation, Depreciation Expense, Gain/Loss on Asset Disposal, Capital Work In Progress | Belum ada | — | Tidak | Reserved; modul aset tetap di luar baseline (BRD, P2) |
| `PAYROLL_PAYABLE` | Default Payroll Payable Account | Belum ada | — | Tidak | Reserved; penggajian (HRMS) di luar ruang lingkup |

Peran bertanda "Reserved" tidak dibuat oleh template dan tidak diperiksa saat aktivasi. Saat modul terkait masuk ruang lingkup, cukup isi akunnya di template COA dan peta peran, tanpa perubahan skema.

**Aturan pembuatan dan pemakaian:**

| No. | Aturan |
|---|---|
| 1 | Saat PT dibuat dari template (FD-23) atau dari Setup Wizard (FD-02), sistem menyalin COA grup, lalu membuat satu baris COMPANY_DEFAULT_ACCOUNT per peran non-reserved. Akun dicari lewat `ACCOUNT.group_account_code` sesuai peta template; `source = TEMPLATE`. |
| 2 | `COMPANY.default_cost_center_id` diisi Cost Center utama yang dibuat template (pola ERPNext *Main*). Dipakai bila dokumen operasional atau integrasi tidak membawa Cost Center pada akun yang mewajibkannya (FDD-12). |
| 3 | `DEFAULT_BANK` diisi dari rekening bank pertama PT (FD-23 langkah 4, FD-25). Bila PT punya beberapa rekening, Finance memilih rekening utama. |
| 4 | Company tidak dapat berstatus ACTIVE selama ada peran wajib yang kosong. Daftar peran yang kosong tampil di checklist aktivasi (perluasan FSD R-03.1). Padanan galat ERPNext *Mandatory Account Missing* adalah pesan validasi baru; kodenya ditetapkan di FSD §6. |
| 5 | Urutan pengambilan akun saat transaksi: Item Default (PT) → Item Group Default (PT) → COMPANY_DEFAULT_ACCOUNT. Untuk piutang/utang: Party Account (PT) → COMPANY_DEFAULT_ACCOUNT. Sesuai FR-MD-003 dan FSD R-34.4. |
| 6 | Akun default dapat diubah di SCR-58 Default Accounts & Finance Settings oleh pemegang `finance_default.manage`. Perubahan hanya berlaku untuk transaksi berikutnya, tidak mengubah GL yang sudah diposting, dan tercatat di audit trail dengan nilai lama dan baru; `source` menjadi `MANUAL`. |
| 7 | Akun lokal tambahan boleh ditunjuk sebagai akun default bila `account_type`-nya sesuai dan sudah dipetakan ke akun COA grup (R-23.3). |

### 5.3 SA-3 COA, Cost Center, dan Accounting Dimension (D-01)

```mermaid
erDiagram
    ACCOUNT {
        uuid account_id PK
        uuid company_id FK
        uuid parent_account_id FK
        string code UK "unik per Company"
        string name
        boolean is_group
        string root_type "ASSET|LIABILITY|EQUITY|INCOME|EXPENSE"
        string report_type "BALANCE_SHEET|PROFIT_LOSS (turunan root_type)"
        string account_type "opsional: BANK, RECEIVABLE, ..."
        string normal_balance "DEBIT|CREDIT"
        string account_currency FK "null = mata uang dasar"
        string cost_center_requirement "REQUIRED|OPTIONAL|NOT_ALLOWED"
        string group_account_code "kode akun COA grup, D-12, v0.3"
        boolean is_intercompany "wajib PT lawan bila CFG-P06, v0.3"
        string system_role "INTER_PROJECT untuk akun Rekening antar-project, v0.3"
        string cash_flow_line "CUSTOMER|SUPPLIER|OPERATING_EXPENSE|TAX|UNIDENTIFIED|FIXED_ASSET|EQUITY|FINANCING|INTERCOMPANY_LENT|INTERCOMPANY_BORROWED (baris arus kas; kosong = belum dikelompokkan, DR-036)"
        string status "ACTIVE|INACTIVE"
        date valid_from
        date valid_to
    }
    COST_CENTER {
        uuid cost_center_id PK
        uuid company_id FK
        uuid parent_cost_center_id FK
        string code UK "unik per Company"
        string name
        boolean is_group
        string status
        date valid_from
        date valid_to
    }
    DIMENSION_DEFINITION {
        uuid dimension_id PK
        string label "mis. Project"
        string fieldname UK "nama kolom, immutable, mis. project"
        string reference_entity "master yang dirujuk, mis. project, branch, dimension_value"
        string reference_key_column "default id"
        string reference_display_columns "code, name untuk pencarian tag"
        boolean is_hierarchical "master punya parent?"
        string column_status "PENDING|PROVISIONED|FAILED"
        boolean is_enabled
        int sort_order
    }
    DIMENSION_COMPANY_SETTING {
        uuid setting_id PK
        uuid dimension_id FK
        uuid company_id FK
        uuid default_value_key "nilai default"
        boolean mandatory_for_balance_sheet
        boolean mandatory_for_profit_loss
        date effective_from
        date effective_to
    }
    DIMENSION_VALUE {
        uuid value_id PK
        uuid dimension_id FK "hanya untuk dimensi tanpa master sendiri"
        uuid company_id FK "null = semua Company"
        uuid parent_value_id FK
        string code UK "unik per dimensi"
        string label
        string status
        date valid_from
        date valid_to
    }
    DIMENSION_FILTER {
        uuid filter_id PK
        uuid company_id FK
        uuid dimension_id FK
        string filter_mode "ALLOW|RESTRICT"
        boolean apply_to_all_accounts
        boolean is_mandatory "dimensi wajib untuk akun terkait"
        uuid voucher_type_id FK "opsional, perluasan FR-011"
        date effective_from
        date effective_to
        string status
    }
    DIMENSION_FILTER_ACCOUNT {
        uuid filter_id PK, FK
        uuid account_id PK, FK "termasuk subtree bila grup"
    }
    DIMENSION_FILTER_VALUE {
        uuid filter_id PK, FK
        uuid value_key PK "key record master referensi"
    }
    DIMENSION_COLUMN_TARGET {
        string table_name PK "VOUCHER_LINE, GL_ENTRY, ..."
        boolean create_index
    }

    ACCOUNT |o--o{ ACCOUNT : "parent dari"
    COST_CENTER |o--o{ COST_CENTER : "parent dari"
    DIMENSION_DEFINITION ||--o{ DIMENSION_COMPANY_SETTING : "diatur per Company"
    DIMENSION_DEFINITION |o--o{ DIMENSION_VALUE : "master generik"
    DIMENSION_VALUE |o--o{ DIMENSION_VALUE : "parent dari"
    DIMENSION_DEFINITION ||--o{ DIMENSION_FILTER : "dibatasi oleh"
    DIMENSION_FILTER ||--o{ DIMENSION_FILTER_ACCOUNT : "berlaku untuk akun"
    ACCOUNT ||--o{ DIMENSION_FILTER_ACCOUNT : terkena
    DIMENSION_FILTER ||--o{ DIMENSION_FILTER_VALUE : "nilai diizinkan/dilarang"
```

#### 5.3.1 Cara kerja dimensi pola ERPNext

| Konsep ERPNext | Entitas pada model | Penjelasan |
|---|---|---|
| Accounting Dimension (`document_type`, `fieldname`) | DIMENSION_DEFINITION | Mendefinisikan dimensi dan **master yang dirujuk** (`reference_entity`). `fieldname` menjadi nama kolom pada tabel transaksi. |
| Custom field link yang dibuat otomatis pada GL Entry, Journal Entry Account, dll. | Kolom `<fieldname>` pada tabel di DIMENSION_COLUMN_TARGET | Satu kolom key per dimensi, tipe `uuid`, FK ke `reference_entity(reference_key_column)`, nullable. |
| Accounting Dimension Detail (company, default, mandatory for BS/PL) | DIMENSION_COMPANY_SETTING | Aktivasi, nilai default, dan kewajiban per Company untuk akun neraca atau laba rugi (FR-011). |
| Accounting Dimension Filter (akun, allow/restrict nilai, mandatory) | DIMENSION_FILTER, DIMENSION_FILTER_ACCOUNT, DIMENSION_FILTER_VALUE | Kombinasi akun–nilai dimensi yang diizinkan (FR-012) dan kewajiban per akun (FR-011). |
| DocType master (Project, Branch, Department) | Tabel master modul lain di database tenant yang sama, atau DIMENSION_VALUE | Bila dimensi belum memiliki master, nilainya dikelola pada DIMENSION_VALUE generik (filter `dimension_id`). |
| Cost Center (dimensi bawaan) | Kolom tetap `cost_center_id` | Diperlakukan sebagai dimensi bawaan dengan aturan sendiri (BR-008). |

**Tabel target kolom dimensi** (DIMENSION_COLUMN_TARGET, baseline): `VOUCHER_LINE`, `GL_ENTRY`, `OPENING_BALANCE_IMPORT_LINE`. Modul operasional ERP dalam monolith (mis. baris invoice) dapat didaftarkan agar dimensi mengalir dari dokumen sumber.

#### 5.3.2 Siklus hidup dimensi dan provisioning kolom

```mermaid
flowchart TD
    A[Admin membuat DIMENSION_DEFINITION<br/>label, fieldname, reference_entity] --> B{fieldname valid?<br/>snake_case, tidak reserved, unik}
    B -- Tidak --> X[Tolak konfigurasi]
    B -- Ya --> C[Job provisioning per database tenant]
    C --> D[Dalam satu transaksi DDL:<br/>ALTER TABLE ADD COLUMN fieldname uuid NULL<br/>+ FK ke master<br/>untuk setiap DIMENSION_COLUMN_TARGET]
    D --> E{Berhasil?}
    E -- Tidak --> F[Rollback, column_status = FAILED, audit]
    E -- Ya --> G0[Di luar transaksi:<br/>CREATE INDEX CONCURRENTLY per kolom baru]
    G0 --> G[column_status = PROVISIONED, audit]
    G --> H[Admin mengatur DIMENSION_COMPANY_SETTING dan DIMENSION_FILTER]
    H --> I[Dimensi tampil pada form voucher, filter laporan, dan API]
    I --> J{Dimensi tidak dipakai lagi?}
    J -- Ya --> K[is_enabled = false, kolom dan data historis tetap]
```

#### 5.3.3 Perilaku filter dimensi ("seperti mencari tag")

1. Pengguna memilih dimensi (mis. *Project*) dari daftar DIMENSION_DEFINITION aktif.
2. Sistem menampilkan pencarian nilai dari master `reference_entity` berdasarkan `reference_display_columns` (kode/nama), dibatasi Company dan status yang diizinkan pengguna.
3. Nilai yang dipilih diterjemahkan menjadi key unik master, lalu laporan memfilter `GL_ENTRY.<fieldname> IN (:keys)`.
4. Bila master hierarkis (`is_hierarchical = true`), memilih nilai grup otomatis menyertakan seluruh turunannya.
5. Beberapa dimensi dapat dikombinasikan (AND antar-dimensi, OR antar-nilai dalam satu dimensi); total hasil harus dapat direkonsiliasi dengan laporan tanpa filter (FR-031, AC-031b).

#### 5.3.4 Keputusan turunan D-01

| ID | Keputusan turunan | Rekomendasi | Status |
|---|---|---|---|
| D-01a | Nilai yang disimpan pada kolom dimensi: `id` surrogate (uuid) atau kode bisnis master. | **uuid** (key unik immutable) agar rename kode di master tidak merusak histori; kode/nama ditampilkan melalui join. | **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-012) |
| D-01b | Batas jumlah dimensi aktif per tenant. | Parameter, maksimum **15** dimensi aktif (CFG-F08), untuk menjaga ukuran baris dan jumlah indeks GL_ENTRY. | **Ditetapkan (7 Des 2026)** |
| D-01c | Penghapusan dimensi. | Tidak ada DROP COLUMN setelah dimensi pernah dipakai; hanya `is_enabled = false`. DROP hanya bila kolom masih kosong di semua tabel target. | Usulan |
| D-01d | `fieldname` reserved. | Tolak nama kolom yang sudah ada/inti: `account_id`, `cost_center_id`, `company_id`, `debit`, `credit`, `posting_date`, dll. | Usulan |

#### 5.3.5 Dimensi `project` wajib (v0.3, D-10)

| Aspek | Ketentuan |
|---|---|
| Definisi | DIMENSION_DEFINITION dengan `fieldname = project`, `reference_entity = ORG_UNIT`, `is_hierarchical = true`. Diprovisikan otomatis saat database tenant dibuat (bagian template), bukan oleh admin. `fieldname` ini masuk daftar reserved (D-01d) sehingga tidak dapat dibuat ulang atau dinonaktifkan. |
| Nilai yang dapat dipilih | Hanya ORG_UNIT `unit_type = PROJECT` yang aktif pada `posting_date`. Node BU/Organisasi hanya dipakai sebagai filter laporan "termasuk turunan" (§5.3.3). |
| Kewajiban | DIMENSION_COMPANY_SETTING setiap PT: `mandatory_for_balance_sheet = true` dan `mandatory_for_profit_loss = true` (FR-042). Tanpa ini, Neraca per project tidak dapat disusun. |
| Filter otomatis | DIMENSION_FILTER per Company (`filter_mode = ALLOW`, `apply_to_all_accounts = true`) dibuat dan diperbarui otomatis dari PT_PROJECT_ASSIGNMENT yang berlaku (BR-018). Pengguna tidak menyunting filter ini secara manual. Ditegakkan juga oleh DR-022. |
| Project penampung | Setiap PT dapat memiliki project penampung "Umum – PT x" untuk biaya bersama, lalu dialokasikan bulanan (D-ORG-09, OQ-ORG-06). Project penampung adalah ORG_UNIT tipe PROJECT dengan atribut `is_pool = true`. |
| Ekuitas per project | Modal yang ditempatkan PT di project dicatat ke sub-akun modal bertanda project (D-ORG-09, OQ-ORG-10). Tidak ada entitas tambahan. |

### 5.4 SA-4 Voucher, penomoran, approval, dan lampiran

> **Persetujuan (28 Des 2026, DOC-25 K50):** tiga tabel persetujuan lama sudah dihapus dari diagram ini. Semua persetujuan, termasuk voucher, memakai tabel `WORKFLOW_*` di §5.4A.

```mermaid
erDiagram
    VOUCHER_TYPE {
        uuid voucher_type_id PK
        string code UK "JOURNAL|OPENING|REVERSAL|CLOSING|SALES|PURCHASE|..."
        string name
        boolean requires_approval "diisi dari alur yang berlaku, SCR-59 (DOC-25 K73)"
        boolean auto_post_after_approval "FDD-01, default false"
        boolean allow_manual_entry
        string status
    }
    NUMBERING_SERIES {
        uuid series_id PK
        uuid company_id FK
        uuid voucher_type_id FK
        string prefix "mis. JV"
        string pattern "mis. {PREFIX}/{FY}/{#####}"
        string pattern_without_source "opsional; pola untuk dokumen tanpa dokumen asal, mis. PO tanpa Purchase Request (K90)"
        int padding "jumlah digit counter"
        string reset_policy "NEVER|FISCAL_YEAR|MONTHLY"
        string assign_at "ON_POST (default)|ON_SAVE"
        boolean is_default
        string status
    }
    NUMBERING_SEQUENCE {
        uuid sequence_id PK
        uuid series_id FK
        string bucket_key UK "unik per series, mis. 2026 atau 2026-11"
        date date_from
        date date_to
        bigint next_number
    }
    VOUCHER {
        uuid voucher_id PK
        uuid company_id FK
        uuid voucher_type_id FK
        uuid series_id FK
        string voucher_number UK "unik per Company, null selama draft"
        bigint sequence_no
        string draft_ref "ID tampilan sementara, mis. Draft/1A2B"
        date document_date
        date posting_date
        uuid fiscal_year_id FK
        uuid period_id FK
        string currency_code FK
        decimal exchange_rate "reserved Q-004"
        text description
        string status "lihat 7.1"
        string origin "MANUAL|INTEGRATION|IMPORT|SYSTEM"
        uuid source_system_id FK
        string source_document_type
        string source_document_id
        uuid integration_message_id FK
        uuid reversal_of_voucher_id FK
        uuid corrects_voucher_id FK
        uuid inter_company_ref_id FK "v0.4: voucher pasangan di PT lawan (DR-027)"
        uuid journal_template_id FK "v0.4: template asal, opsional"
        text correction_reason
        decimal total_debit
        decimal total_credit
        uuid created_by FK
        uuid submitted_by FK
        uuid posted_by FK
        timestamptz posted_at
        bigint row_version
    }
    VOUCHER_LINE {
        uuid voucher_line_id PK
        uuid company_id FK
        uuid voucher_id FK
        int line_no UK "unik per voucher"
        uuid account_id FK
        uuid cost_center_id FK
        uuid dim_fieldname FK "kolom dinamis per dimensi (D-01)"
        uuid project FK "dimensi wajib, ref ORG_UNIT tipe PROJECT, D-10"
        uuid bank_account_id FK "wajib bila akun bertipe BANK, DR-023"
        uuid counterparty_company_id FK "PT lawan, wajib bila akun is_intercompany, DR-024"
        decimal debit "base currency, >= 0"
        decimal credit "base currency, >= 0"
        boolean is_round_off "baris round-off otomatis"
        string txn_currency FK "reserved Q-004"
        decimal txn_debit
        decimal txn_credit
        text description
        string source_line_ref
    }
    VOUCHER_STATUS_HISTORY {
        uuid voucher_status_history_id PK
        uuid voucher_id FK
        string from_status
        string to_status
        string actor_type "USER|SERVICE"
        uuid actor_id FK
        text reason
        timestamptz occurred_at
        string correlation_id
    }
    ATTACHMENT {
        uuid attachment_id PK
        uuid company_id FK
        string owner_entity_type "VOUCHER|OB_IMPORT|EXPORT_JOB|PROJECT_SALES_APPROVAL|PAYMENT_PROOF|PROPERTY_SALE|SALE_ADDENDUM|SALE_CANCELLATION|BUDGET_VERSION|BUDGET_MANUAL_USAGE|SUPPLIER_CERTIFICATE|PURCHASE_INVOICE|PURCHASE_RECEIPT|PAYMENT_ENTRY|DISBURSEMENT_VOUCHER"
        string document_kind "INVOICE|DELIVERY_NOTE|PHOTO|SALES_SLIP|CONTRACT|BILLING_CODE|TAX_PAYMENT_PROOF|PROGRESS_OPNAME|WAGE_LIST|TRANSFER_PROOF|OTHER; boleh kosong"
        uuid owner_entity_id
        string file_name
        string content_type
        bigint size_bytes
        string storage_key "diawali tenant_id (MT-03)"
        string checksum_sha256
        uuid uploaded_by FK
        timestamptz uploaded_at
        date retention_until
        string status
    }
    VOUCHER_COMMENT {
        uuid comment_id PK
        uuid voucher_id FK
        uuid author_id FK
        text body
        timestamptz created_at
    }

    VOUCHER_TYPE ||--o{ NUMBERING_SERIES : "penomoran"
    NUMBERING_SERIES ||--o{ NUMBERING_SEQUENCE : "counter per bucket"
    NUMBERING_SERIES ||--o{ VOUCHER : menomori
    VOUCHER_TYPE ||--o{ VOUCHER : mengklasifikasi
    VOUCHER ||--|{ VOUCHER_LINE : berisi
    VOUCHER ||--|{ VOUCHER_STATUS_HISTORY : "riwayat status"
    VOUCHER |o--o{ VOUCHER : "reversal/koreksi dari"
    VOUCHER ||--o{ ATTACHMENT : lampiran
    VOUCHER ||--o{ VOUCHER_COMMENT : komentar
```

Catatan:

- `total_debit`/`total_credit` adalah nilai turunan; validasi keseimbangan dihitung ulang dari VOUCHER_LINE saat submit dan posting (FR-015).
- Satu baris berisi debit **atau** kredit; keduanya `>= 0`.
- Baris `is_round_off = true` hanya dibuat oleh sistem sesuai aturan RP-004 (§8).
- Aturan penomoran lengkap pada §9.

### 5.4A SA-4 Modul workflow (persetujuan)

Dipindahkan dari DOC-24 §11.1 pada 28 Des 2026 (DOC-25 K50). Perilakunya, daftar alur, dan aturan integritas DR-WF tetap di DOC-24. Rincian fisiknya **menunggu telaah Tech Lead**. VOUCHER dan OPENING_BALANCE_IMPORT mendapat kolom `workflow_state` dan `workflow_instance_id`, sama seperti dokumen operasional (DR-OPS-055 di DOC-20).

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
        string status "DRAFT|PENDING_APPROVAL|ACTIVE|SUPERSEDED|INACTIVE"
        uuid supersedes_workflow_id FK
        boolean send_email
        uuid submitted_by FK "pengubah yang mengajukan versi ini"
        timestamptz submitted_at
        uuid published_by FK "penyetuju, bukan pengajunya (DR-WF-08)"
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
        int step_no "nomor di daftar langkah; kosong = bukan langkah"
        boolean is_mandatory "langkah wajib (BR-WF-13)"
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
        jsonb condition "syarat terstruktur, termasuk batas nilai dan nilai pengganti per PT"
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
        bigint row_version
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
    VOUCHER |o--o{ WORKFLOW_INSTANCE : "alur voucher, polimorfik"
```

- Dokumen ditunjuk dengan `document_type` dan `document_id` tanpa FK fisik. Dipakai voucher, impor saldo awal, dan dokumen operasional DOC-20.
- Penyetuju, waktu, dan alasan dibaca dari WORKFLOW_ACTION_LOG. Dokumen ber-workflow tidak menyimpan kolom `approved_by` dan `approved_at`.
- **Batas nilai persetujuan** disimpan di `WORKFLOW_TRANSITION.condition` dan ikut versi alurnya, bukan di tabel pengaturan (DOC-25 K73). Bentuknya ada di DOC-24 §11.1 dan masih **Usulan** untuk Tech Lead.
- WORKFLOW_DELEGATION baru dipakai setelah go-live (FR-WF-020). Saat go-live, pengganti penyetuju memakai USER_ROLE_ASSIGNMENT dengan `substitute_for_user_id`, `valid_from`, dan `valid_to` (DR-037, DOC-25 K87).

### 5.5 SA-5 Ledger dan saldo

```mermaid
erDiagram
    POSTING_BATCH {
        uuid posting_batch_id PK
        uuid company_id FK
        uuid voucher_id FK, UK "satu posting efektif per voucher"
        string idempotency_key UK "unik per Company"
        string actor_type "USER|SERVICE"
        uuid posted_by FK
        timestamptz posted_at
        int gl_entry_count
        decimal total_debit
        decimal total_credit
        string correlation_id
    }
    GL_ENTRY {
        uuid gl_entry_id PK
        bigint gl_seq UK "urutan monotonik per database tenant"
        uuid company_id FK
        uuid posting_batch_id FK
        uuid voucher_id FK
        string voucher_number "salinan untuk laporan"
        uuid voucher_line_id FK
        uuid account_id FK
        uuid cost_center_id FK
        uuid dim_fieldname FK "kolom dinamis per dimensi (D-01)"
        uuid project FK "disalin dari VOUCHER_LINE, D-10"
        uuid bank_account_id FK "disalin dari VOUCHER_LINE"
        uuid counterparty_company_id FK "disalin dari VOUCHER_LINE"
        boolean is_internal_transfer "pemindahan dana antar-project, tidak dicocokkan, R-BANK-03"
        date posting_date
        uuid fiscal_year_id FK
        uuid period_id FK
        decimal debit
        decimal credit
        string currency_code FK "base currency"
        string txn_currency FK "reserved Q-004"
        decimal txn_debit
        decimal txn_credit
        boolean is_reversal
        boolean is_closing "jurnal penutup tahun, tidak dihitung di Laba Rugi (DR-035)"
        uuid reverses_gl_entry_id FK
        timestamptz created_at
    }
    ACCOUNT_BALANCE {
        uuid balance_id PK
        uuid company_id FK
        uuid period_id FK
        uuid account_id FK
        uuid cost_center_id FK
        uuid project FK "grain tambahan v0.3, D-11"
        string currency_code FK
        decimal period_debit "tanpa jurnal penutup tahun"
        decimal period_credit "tanpa jurnal penutup tahun"
        decimal closing_debit "jurnal penutup tahun saja (DR-035)"
        decimal closing_credit "jurnal penutup tahun saja (DR-035)"
        bigint last_gl_seq "watermark rekonsiliasi"
        timestamptz refreshed_at
    }

    POSTING_BATCH ||--|{ GL_ENTRY : menghasilkan
    GL_ENTRY |o--o| GL_ENTRY : membalik
    GL_ENTRY }o--|| ACCOUNT : "dibukukan ke"
    GL_ENTRY }o--o| COST_CENTER : mengklasifikasi
    GL_ENTRY }o--|| ACCOUNTING_PERIOD : periode
    ACCOUNT_BALANCE }o--|| ACCOUNT : merangkum
    ACCOUNT_BALANCE }o--|| ACCOUNTING_PERIOD : periode
```

Catatan:

- GL_ENTRY dan POSTING_BATCH **append-only**. Reversal menghasilkan GL_ENTRY baru dengan sisi terbalik dan `reverses_gl_entry_id`.
- Proses posting menyalin akun, Cost Center, **seluruh kolom dimensi**, tanggal, dan periode dari VOUCHER_LINE ke GL_ENTRY, sehingga laporan tidak bergantung pada perubahan konfigurasi kemudian (FR-013).
- Saldo laporan dihitung hanya dari GL_ENTRY (BR-013).
- ACCOUNT_BALANCE bersifat opsional (Q-015) dan granularitasnya akun + Cost Center + **project** + periode (v0.3, D-11). Project dimasukkan ke grain karena laporan berjenjang (sub-project → Project → BU → Organisasi) lintas PT menjadi laporan utama (FR-043, NFR-018). Dimensi lain tetap dihitung langsung dari GL_ENTRY menggunakan indeks kolom dimensi, karena granularitas semua kombinasi dimensi akan membuat tabel agregat terlalu besar.
- Indeks minimum: `(company_id, account_id, posting_date)`, `(company_id, period_id)`, `(voucher_id)`, `(project, account_id, period_id)` lintas Company untuk laporan berjenjang, `(bank_account_id, posting_date)` untuk pencocokan rekening koran, serta satu indeks `(company_id, <fieldname>, posting_date)` per dimensi yang `create_index = true`.
- **Seimbang per project (DR-021, BR-017):** setiap POSTING_BATCH harus seimbang per nilai `project`, bukan hanya total. Selisih antar-project hanya boleh lewat akun `system_role = INTER_PROJECT` yang saldonya nol di tingkat Company.

### 5.6 SA-6 Integrasi dan rekonsiliasi

```mermaid
erDiagram
    SOURCE_SYSTEM {
        uuid source_system_id PK
        string code UK "SALES|PROCUREMENT|INVENTORY|PAYROLL|..."
        string name
        uuid service_user_id FK
        string allowed_document_types
        string status
    }
    INTEGRATION_MESSAGE {
        uuid message_id PK
        uuid company_id FK
        uuid source_system_id FK
        string source_document_type
        string source_document_id
        string schema_version
        string idempotency_key UK "unik per source system"
        string payload_hash
        string payload_ref "lokasi payload terenkripsi"
        string status "lihat 7.3"
        uuid voucher_id FK
        string error_code
        text error_message_safe
        int attempt_count
        string correlation_id
        timestamptz received_at
        timestamptz processed_at
    }
    INTEGRATION_ATTEMPT {
        uuid attempt_id PK
        uuid message_id FK
        int attempt_no
        string outcome "SUCCESS|RETRYABLE_ERROR|PERMANENT_ERROR"
        string error_code
        timestamptz started_at
        timestamptz ended_at
        string correlation_id
    }
    RECONCILIATION_RUN {
        uuid recon_run_id PK
        uuid company_id FK
        uuid source_system_id FK
        string source_batch_ref
        date date_from
        date date_to
        string status "RUNNING|COMPLETED|FAILED"
        int item_count
        int exception_count
        uuid started_by FK
        timestamptz started_at
        timestamptz completed_at
    }
    RECONCILIATION_ITEM {
        uuid recon_item_id PK
        uuid recon_run_id FK
        string source_document_type
        string source_document_id
        decimal source_amount
        uuid message_id FK
        uuid voucher_id FK
        string result "POSTED|PENDING|REJECTED|FAILED|MISSING|AMOUNT_MISMATCH"
        decimal difference_amount
        text follow_up_note
    }
    INTEGRATION_QUARANTINE {
        uuid quarantine_id PK
        string claimed_tenant_ref "tidak terpercaya"
        string source_ref
        string reason_code
        string payload_ref
        string correlation_id
        timestamptz received_at
    }

    SOURCE_SYSTEM ||--o{ INTEGRATION_MESSAGE : mengirim
    INTEGRATION_MESSAGE ||--|{ INTEGRATION_ATTEMPT : "percobaan proses"
    INTEGRATION_MESSAGE |o--o| VOUCHER : membentuk
    SOURCE_SYSTEM ||--o{ RECONCILIATION_RUN : direkonsiliasi
    RECONCILIATION_RUN ||--|{ RECONCILIATION_ITEM : berisi
    INTEGRATION_MESSAGE |o--o{ RECONCILIATION_ITEM : dicocokkan
    VOUCHER |o--o{ RECONCILIATION_ITEM : dicocokkan
```

Catatan:

- INTEGRATION_QUARANTINE berada di `erp_master` untuk pesan yang tenant-nya tidak dapat diverifikasi (tidak ada database tujuan yang sah). Pesan dengan tenant sah tetapi Company/source tidak valid disimpan di database tenant dengan status `QUARANTINED`.
- Idempotency dua lapis: `INTEGRATION_MESSAGE (source_system_id, idempotency_key)` dan `POSTING_BATCH (company_id, idempotency_key)` (FR-019, FR-035). Key sama dengan `payload_hash` berbeda ditolak sebagai konflik.
- Karena monolith, modul operasional ERP dapat memanggil service Accounting secara in-process; kontrak dan idempotency tetap berlaku sama agar retry dan rekonsiliasi konsisten.

### 5.7 SA-7 Saldo awal

```mermaid
erDiagram
    OPENING_BALANCE_IMPORT {
        uuid ob_import_id PK
        uuid company_id FK
        uuid source_attachment_id FK
        string import_kind "GL|PARTY|BUYER; PARTY = rinci per pihak (DOC-20 §4.7B), BUYER = pembeli unit berjalan (K97)"
        string variance_reason "alasan bila berbeda dari buku lama"
        string additional_reason "alasan impor kedua dan seterusnya (R-13.4)"
        string content_hash "sidik isi baris, bukan berkas (K57)"
        date as_of_date
        uuid period_id FK
        string status "UPLOADED|VALIDATED|INVALID|PENDING_APPROVAL|APPROVED|POSTED|REJECTED|REVERSED"
        int line_count
        int error_count
        decimal total_debit
        decimal total_credit
        uuid voucher_id FK "voucher OPENING hasil posting"
        uuid created_by FK "penyetuju ada di WORKFLOW_ACTION_LOG"
    }
    OPENING_BALANCE_IMPORT_LINE {
        uuid ob_line_id PK
        uuid ob_import_id FK
        int row_no
        string account_code_raw
        uuid account_id FK
        string cost_center_code_raw
        uuid cost_center_id FK
        uuid dim_fieldname FK "kolom dinamis per dimensi"
        decimal debit
        decimal credit
        string overlap_reason "alasan bila akun dan project sudah berisi (K57)"
        string validation_status "VALID|INVALID"
        text validation_errors
    }

    OPENING_BALANCE_IMPORT ||--|{ OPENING_BALANCE_IMPORT_LINE : berisi
    OPENING_BALANCE_IMPORT |o--o| VOUCHER : "diposting sebagai"
    ATTACHMENT ||--o| OPENING_BALANCE_IMPORT : "file sumber"
```

Batch yang disetujui menjadi satu VOUCHER tipe `OPENING` dan melewati jalur posting yang sama (FR-026). Nilai dimensi pada file impor dicari berdasarkan kode master lalu dikonversi ke key (sama seperti §5.3.3). Nominal dibulatkan memakai parameter ACCOUNTING_SETUP sebelum validasi keseimbangan. Impor `PARTY` (utang, piutang, retensi, uang muka) tidak menjadi satu voucher, sehingga `voucher_id` di kepala impornya kosong: setiap barisnya menjadi faktur atau Payment Entry dengan vouchernya sendiri (DOC-25 K49, DOC-20 §4.7B).

**Impor ganda (DOC-25 K57, struktur Usulan).** `content_hash` dihitung dari isi baris yang sudah dirapikan dan diurutkan, sehingga file yang disimpan ulang menghasilkan nilai yang sama. Kunci unik parsial: `(company_id, import_kind, content_hash) WHERE status IN (PENDING_APPROVAL, APPROVED, POSTED)`. Pada ketiga status itu `content_hash` wajib terisi. Pratinjau boleh diulang tanpa batas. Impor berstatus REVERSED tidak dihitung, jadi isinya boleh dimuat lagi. Voucher OPENING-nya dibalik lewat voucher REVERSAL (FD-11), dan alasan serta penyetujunya tersimpan di WORKFLOW_ACTION_LOG.

**Pembeli unit berjalan (DOC-25 K97, struktur Usulan).** Jenis `BUYER` memakai kepala impor, sidik isi, dan persetujuan yang sama, tetapi tidak membentuk voucher. Barisnya dibaca dari file sumber yang tersimpan, lalu menjadi PROPERTY_SALE dan PAYMENT_SCHEDULE saat disetujui (DR-OPS-074 di DOC-20). `variance_reason` terisi bila totalnya berbeda dari saldo 2121 dan 2122.

### 5.8 SA-8 Pelaporan dan ekspor

```mermaid
erDiagram
    REPORT_DEFINITION {
        uuid report_def_id PK
        uuid company_id FK "null = template tenant"
        string report_type "PROFIT_LOSS|BALANCE_SHEET"
        string name
        int version
        string status "DRAFT|APPROVED|RETIRED"
        date effective_from
        uuid approved_by FK
    }
    REPORT_LINE {
        uuid report_line_id PK
        uuid report_def_id FK
        uuid parent_line_id FK
        string line_code
        string label
        string line_type "HEADER|ACCOUNTS|FORMULA|TOTAL"
        string sign_convention "AS_IS|REVERSE"
        text formula
        int sort_order
    }
    REPORT_LINE_ACCOUNT_MAP {
        uuid map_id PK
        uuid report_line_id FK
        uuid account_id FK
        boolean include_descendants
    }
    REPORT_EXPORT_JOB {
        uuid export_job_id PK
        uuid requested_by FK
        string report_type "GL|TRIAL_BALANCE|PROFIT_LOSS|BALANCE_SHEET|CASH_FLOW|DIMENSION|RPT-OPS-01|RPT-OPS-02|RPT-OPS-03|RPT-OPS-04|RPT-OPS-05|RPT-OPS-06|RPT-OPS-07|RPT-OPS-08|RPT-OPS-09|RPT-OPS-16|RPT-OPS-17|RPT-OPS-19|RPT-OPS-20|RPT-OPS-21|RPT-OPS-22|RPT-OPS-23|RPT-OPS-24|RPT-OPS-25|RPT-OPS-26"
        json filter_snapshot "Company, periode, akun, dimensi"
        json authorized_company_ids
        string status "QUEUED|RUNNING|COMPLETED|FAILED|EXPIRED"
        uuid result_attachment_id FK
        bigint row_count
        string totals_checksum
        timestamptz requested_at
        timestamptz completed_at
        timestamptz expires_at
    }

    REPORT_DEFINITION ||--|{ REPORT_LINE : berisi
    REPORT_LINE |o--o{ REPORT_LINE : "sub-baris"
    REPORT_LINE ||--o{ REPORT_LINE_ACCOUNT_MAP : memetakan
    ACCOUNT ||--o{ REPORT_LINE_ACCOUNT_MAP : dipetakan
    REPORT_EXPORT_JOB |o--o| ATTACHMENT : "file hasil"
```

- GL dan Trial Balance dihitung langsung dari GL_ENTRY/ACCOUNT_BALANCE; REPORT_DEFINITION untuk P&L/Balance Sheet. Susunan P&L/Balance Sheet baseline diambil dari hierarki COA (`root_type`/`report_type`, pola ERPNext); REPORT_DEFINITION untuk laporan kustom ditunda ke P1 (QD-011 ditutup, FDD-08).
- Arus Kas (FR-067) dihitung dari GL_ENTRY voucher yang menyentuh akun kas atau bank, dengan baris dari `ACCOUNT.cash_flow_line` (DR-036). Susunan barisnya tetap, tidak memakai REPORT_DEFINITION.
- `filter_snapshot` menyimpan filter dimensi sebagai pasangan `fieldname` + daftar key, bukan teks bebas.
- `report_type` memakai kode laporan DOC-18 §12 untuk laporan operasional (DOC-25 K61). Laporan P1 ditambahkan saat dibangun.
- Job ekspor menyimpan `tenant_id` pada payload antrean dan membuka koneksi ke database tenant dari rute di `erp_master`, bukan dari input (MT-03, MT-04).

### 5.9 SA-9 Audit

```mermaid
erDiagram
    AUDIT_EVENT {
        uuid audit_event_id PK
        uuid company_id FK
        string actor_type "USER|SERVICE|PLATFORM_OPERATOR|SYSTEM"
        string actor_id
        uuid support_session_id "ref erp_master.SUPPORT_ACCESS_SESSION"
        string entity_type
        uuid entity_id
        string action
        json before_data
        json after_data
        text reason
        string result "SUCCESS|DENIED|FAILED"
        string correlation_id
        string client_info
        timestamptz occurred_at
    }
```

- AUDIT_EVENT di database tenant mencatat aksi bisnis dan konfigurasi, termasuk provisioning kolom dimensi dan perubahan parameter ACCOUNTING_SETUP. Event platform (provisioning tenant, migrasi, sesi dukungan) dicatat di PLATFORM_AUDIT_EVENT.
- Ditulis dalam transaksi yang sama dengan perubahan bisnis (atau outbox transaksional); append-only; tanpa secret (NFR-003, NFR-010).

### 5.10 SA-10 Struktur manajemen (v0.3, direvisi v0.4)

```mermaid
erDiagram
    ORG_UNIT {
        uuid org_unit_id PK
        uuid parent_id FK "null untuk node Organisasi"
        string unit_type "ORG|BU|PROJECT"
        boolean is_sub_project "true bila induk bertipe PROJECT"
        string code UK "unik per tenant"
        string name
        boolean is_pool "project penampung biaya bersama"
        string status "ACTIVE|INACTIVE"
        date valid_from
        date valid_to
    }
    ORG_UNIT_PARENT_HISTORY {
        uuid org_unit_parent_history_id PK
        uuid org_unit_id FK
        uuid parent_id FK "ORG_UNIT, induk pada masa berlaku ini"
        date valid_from
        date valid_to
    }
    ORG_UNIT_CLOSURE {
        uuid ancestor_id PK, FK
        uuid descendant_id PK, FK
        int depth "0 = diri sendiri"
        date valid_from
        date valid_to
    }
    PT_PROJECT_ASSIGNMENT {
        uuid pt_project_assignment_id PK
        uuid company_id FK "PT"
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        date valid_from "tanggal project mulai untuk PT ini"
        date valid_to "null = masih berjalan"
        string status "ACTIVE|ENDED"
        uuid created_by FK
        timestamptz created_at
    }
    SETTING_DEFINITION {
        string setting_key PK "mis. PO_REQUIRED_ABOVE_AMOUNT"
        string config_code UK "mis. CFG-PU02 atau P-01"
        string module "PURCHASE|STOCK|SALES|PROPERTY|GENERAL"
        string name
        string value_type "BOOLEAN|INTEGER|AMOUNT|PERCENT|CHOICE|TEXT"
        jsonb choices "pilihan untuk CHOICE; kosong untuk jenis lain"
        string default_value "nilai bawaan; kosong = belum ditetapkan, memunculkan peringatan"
        string lowest_level "GROUP|COMPANY|PROJECT"
        boolean requires_second_approval "dijaga: perubahannya disetujui orang kedua"
        string manage_permission_code FK "hak akses pengelolanya: ops_settings.manage, property_settings.manage, group_param.manage, atau company.manage (DR-033)"
        boolean is_active
    }
    SETTING_VALUE {
        uuid setting_value_id PK
        string setting_key FK
        uuid company_id FK "kosong = berlaku untuk grup"
        uuid project_id FK "kosong = berlaku satu PT"
        string setting_value "boleh kosong, memunculkan peringatan"
        boolean follows_parent "ya = kembali ikut nilai tingkat di atasnya"
        string status "PENDING_APPROVAL|ACTIVE|SUPERSEDED|REJECTED"
        text change_reason "opsional; diperiksa layanan untuk pengaturan yang dijaga"
        uuid submitted_by FK
        timestamptz submitted_at
        uuid approved_by FK "opsional; penyetuju, bukan pengajunya (DR-032)"
        timestamptz approved_at
        timestamptz active_from "kosong sampai berlaku"
        timestamptz active_to "kosong selama berlaku"
    }
    COMPANY {
        uuid company_id PK
        string code UK
    }

    ORG_UNIT |o--o{ ORG_UNIT : "induk dari"
    ORG_UNIT ||--o{ ORG_UNIT_PARENT_HISTORY : "riwayat induk"
    ORG_UNIT ||--o{ ORG_UNIT_CLOSURE : "sebagai leluhur"
    ORG_UNIT ||--o{ PT_PROJECT_ASSIGNMENT : "project"
    COMPANY ||--o{ PT_PROJECT_ASSIGNMENT : "PT ditugaskan"
    SETTING_DEFINITION ||--o{ SETTING_VALUE : "nilainya"
    COMPANY |o--o{ SETTING_VALUE : "berlaku di PT"
    ORG_UNIT |o--o{ SETTING_VALUE : "berlaku di project"
```

| Entitas | Penjelasan | Aturan |
|---|---|---|
| ORG_UNIT | Pohon manajemen Organisasi → BU → Project → sub-project (D-09, D-ORG-12, D-ORG-16). Bukan badan hukum, tidak punya buku besar. Project boleh punya sub-project. Pengelompokan setara bekas Sub BU dicatat di nama project dengan format `<Sub BU> - <Project>` (D-ORG-16), bukan sebagai node. | Satu node `ORG` per tenant. Aturan induk DR-026: ORG→BU, BU→PROJECT, PROJECT→PROJECT. Pelanggaran ditolak (ACC-VAL-040). Satu node hanya punya satu induk pada satu tanggal (pohon, bukan graf), sehingga tidak ada penghitungan ganda di tingkat atas. |
| ORG_UNIT_PARENT_HISTORY | Riwayat perpindahan induk (mis. project pindah BU) dengan masa berlaku. | Laporan memakai struktur per tanggal laporan secara default (§3.10 catatan teknis). |
| ORG_UNIT_CLOSURE | Tabel bantu leluhur–turunan untuk query "semua turunan" (D-04, NFR-018). Laporan sebuah project = transaksi project itu sendiri + seluruh sub-project di bawahnya, lewat closure. | Dibangun ulang otomatis saat struktur berubah, dalam transaksi yang sama. |
| PT_PROJECT_ASSIGNMENT | Penugasan PT ke project atau sub-project mana pun (D-ORG-12), *many-to-many*, lintas BU (D-ORG-05). Dibuat saat project dimulai dan diakhiri saat project selesai. | Tanpa tumpang tindih masa berlaku untuk pasangan PT–Project yang sama (exclusion constraint `daterange`). PT tetap aktif setelah penugasan berakhir (OQ-ORG-13). |
| SETTING_DEFINITION | Daftar semua pengaturan operasional, properti, dan umum, termasuk parameter grup CFG-P01–P06 dan CFG-P08 (D-ORG-06–D-ORG-08) serta empat kebijakan PT (CFG-B07, B08, B09, B13): kode, jenis nilai, nilai bawaan, tingkat terendah yang boleh diisi, dan pengelolanya (DOC-25 K74, K76, K93). | Diisi sistem lewat migrasi, tidak diubah pengguna. Daftarnya di DOC-10 §2.R, §2.P, §2.B, dan [daftar pengaturan](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Daftar-Pengaturan-Master-Dulu.md) §3. |
| SETTING_VALUE | Nilai yang diisi pengguna untuk grup, satu PT, atau satu project, beserta riwayatnya. | Dibaca berurutan: project → PT → grup → nilai bawaan (BR-OPS-044). Hanya baris `ACTIVE` yang dipakai. DR-032, DR-038. Tidak dikunci setelah posting pertama, berbeda dari ACCOUNTING_SETUP; perubahannya berlaku untuk transaksi berikutnya (FR-052). |

Catatan:

- COMPANY (§5.2) adalah PT. Atribut v0.3: `tax_id`, `template_code`, `initiated_at`. Status PKP (`is_vat_registered`, `vat_registered_from`) menentukan apakah PPN keluaran dicatat dan PPN pembelian boleh masuk 1140: hanya untuk transaksi pada atau setelah tanggal mulai (DOC-25 K22, K68, K75). Template PT grup (FR-049) adalah konfigurasi yang disalin saat inisiasi: COA grup, kebijakan, tipe voucher, series, aturan approval, checklist, dan DIMENSION_COMPANY_SETTING untuk `project`. Bentuk penyimpanan template (tabel terpisah atau Company acuan) **Perlu konfirmasi** saat desain fisik.
- Batas peringatan per rekening (override CFG-P04, OQ-ORG-17) disimpan di BANK_ACCOUNT (§5.11).
- Contoh struktur ISYKARIMAN GROUP (v0.5, D-ORG-16): semua BU langsung membawahi project; project yang dulu berada di bawah Sub BU memakai nama berprefiks, mis. "Sub BU 2.1 - Project C1" dan "Sub BU 6.1/6.2 - Project K1". Project "Sub BU 4.1 - Project G1" membawahi sub-project D1 dan H2. Rincian ada di `Penyelarasan-Mockup_DOC-16.md` §4.1; nama ganda tetap diberi akhiran pembeda (QD-018, ditetapkan 7 Des 2026).

#### 5.10.1 Template jurnal (v0.4, FR-058)

```mermaid
erDiagram
    JOURNAL_TEMPLATE {
        uuid journal_template_id PK
        string code UK "unik per tenant"
        string name
        string entry_type "JOURNAL|BANK|CASH|CONTRA"
        uuid company_id FK "null = berlaku untuk semua PT"
        text default_remark
        string status "ACTIVE|INACTIVE"
        uuid created_by FK
        timestamptz created_at
    }
    JOURNAL_TEMPLATE_LINE {
        uuid template_line_id PK
        uuid journal_template_id FK
        int line_no
        uuid account_id FK "akun COA tunggal grup"
        uuid project_id FK "opsional, ORG_UNIT tipe PROJECT"
        uuid counterparty_company_id FK "wajib bila akun antar-PT"
        uuid counterparty_account_id FK "akun di sisi PT lawan, untuk pasangan otomatis"
        uuid counterparty_project_id FK "project di sisi PT lawan"
        string side "DEBIT|CREDIT"
        decimal default_amount "opsional"
        decimal ratio "opsional, untuk alokasi persentase"
    }
    VOUCHER {
        uuid voucher_id PK
        uuid journal_template_id FK
        uuid inter_company_ref_id FK
    }
    JOURNAL_TEMPLATE ||--|{ JOURNAL_TEMPLATE_LINE : berisi
    JOURNAL_TEMPLATE |o--o{ VOUCHER : "dipakai oleh"
    VOUCHER |o--o| VOUCHER : "pasangan antar-PT"
```

| Entitas | Penjelasan | Aturan |
|---|---|---|
| JOURNAL_TEMPLATE | Template jurnal manual (mis. biaya rutin, alokasi biaya bersama, mutasi kas antar-PT). Mengisi form voucher, bukan memposting otomatis. | Template hanya mengisi nilai awal. Semua validasi voucher tetap berlaku saat submit. Jurnal berulang terjadwal tetap P2 (GAP-03). |
| JOURNAL_TEMPLATE_LINE | Baris template. Untuk akun antar-PT, menyimpan akun dan project di sisi PT lawan agar pasangan dapat dibuat otomatis. | Baris antar-PT wajib `counterparty_company_id` (BR-023). |
| VOUCHER.inter_company_ref_id | Tautan dua arah antara voucher di PT asal dan voucher pasangan di PT lawan (D-ORG-15, FR-056). | DR-027. Reversal satu voucher membalik pasangannya. |

### 5.11 SA-11 Bank dan rekonsiliasi (v0.3)

```mermaid
erDiagram
    BANK_ACCOUNT {
        uuid bank_account_id PK
        uuid company_id FK "PT pemilik"
        uuid gl_account_id FK "akun GL bertipe BANK"
        string bank_name
        string bank_code "kode bank (BI/SKN), usulan 16 Des 2026"
        string bank_branch "cabang bank, usulan 16 Des 2026"
        string account_no UK "unik per bank"
        string account_holder_name "nama pemilik rekening = nama legal PT (A5), usulan 16 Des 2026"
        string currency_code FK
        uuid default_project_id FK "opsional, untuk alokasi mutasi tanpa project"
        decimal warn_at_override "opsional, override CFG-P04"
        string statement_format "CSV per bank, CFG-Q05"
        string status "ACTIVE|INACTIVE"
    }
    BANK_STATEMENT {
        uuid statement_id PK
        uuid bank_account_id FK
        date period_from
        date period_to
        decimal opening_balance
        decimal closing_balance
        string source "CSV|MT940|API"
        string file_ref "object storage"
        string content_hash "sidik isi baris, bukan berkas (K58)"
        int skipped_line_count "baris lama yang dilewati"
        string status "ACTIVE|REVERSED"
        text reversal_reason "wajib bila REVERSED"
        uuid imported_by FK
        timestamptz imported_at
    }
    BANK_STATEMENT_LINE {
        uuid statement_line_id PK
        uuid statement_id FK
        uuid bank_account_id FK "sama dengan kepala, untuk kunci unik"
        date value_date
        string description
        string bank_reference
        decimal amount "positif masuk, negatif keluar"
        string line_fingerprint "tanggal, nominal, referensi, keterangan"
        int occurrence_no "urutan kemunculan baris yang sama"
        uuid similar_to_line_id FK "terisi bila mirip dan dipilih Transaksi lain"
        boolean is_active "false bila impornya dibatalkan"
        string match_status "UNMATCHED|MATCHED|IGNORED"
        text ignore_reason "wajib bila IGNORED"
        uuid created_voucher_id FK "jurnal yang dibuat dari baris ini"
    }
    BANK_RECON_MATCH {
        uuid match_id PK
        uuid statement_line_id FK
        uuid gl_entry_id FK "baris GL akun bank"
        uuid match_group_id "sama untuk semua pasangan dalam satu kelompok (DOC-25 K59)"
        string method "AUTO|MANUAL"
        uuid matched_by FK
        timestamptz matched_at
        boolean is_active "false bila pencocokan dibatalkan"
    }
    BANK_RECONCILIATION {
        uuid reconciliation_id PK
        uuid bank_account_id FK
        uuid period_id FK
        decimal book_balance
        decimal statement_balance
        decimal outstanding_book "di buku, belum di bank"
        decimal outstanding_bank "di bank, belum di buku"
        string status "DRAFT|SIGNED"
        uuid prepared_by FK
        uuid signed_by FK "SOD-09 bila CFG-P03 = Tidak"
        timestamptz signed_at
    }

    BANK_ACCOUNT ||--o{ BANK_STATEMENT : "rekening koran"
    BANK_STATEMENT ||--|{ BANK_STATEMENT_LINE : berisi
    BANK_STATEMENT_LINE ||--o{ BANK_RECON_MATCH : dicocokkan
    BANK_ACCOUNT ||--o{ BANK_RECONCILIATION : "rekonsiliasi per periode"
```

| Entitas | Penjelasan | Aturan |
|---|---|---|
| BANK_ACCOUNT | Rekening milik PT (D-ORG-01). Boleh dipakai beberapa project (D-ORG-02). | Daftar project yang boleh memakai rekening = project yang ditugaskan ke PT pemilik pada tanggal transaksi (R-BANK-02, DR-023). |
| BANK_STATEMENT, BANK_STATEMENT_LINE | Rekening koran hasil impor (CSV per bank sebagai awal, D-ORG-09). | Baris IGNORED wajib alasan. Baris yang dijurnal mencatat `created_voucher_id`. Jurnal dari baris rekening koran wajib bertanda project (R-BANK-04). |
| BANK_RECON_MATCH | Tautan baris rekening koran ke baris GL akun bank. Satu baris rekening koran dapat dicocokkan ke beberapa baris GL (mis. setoran gabungan) dan sebaliknya. Pasangan yang dicocokkan bersama punya `match_group_id` yang sama; pencocokan satu ke satu adalah kelompok berisi satu pasangan. | Baris GL `is_internal_transfer = true` tidak dicocokkan (R-BANK-03). Pembatalan berlaku untuk seluruh kelompok dan tidak menghapus, hanya `is_active = false` (append-only secara logis). Aturan kelompok: DR-031. |
| BANK_RECONCILIATION | Rekonsiliasi per rekening per periode, disiapkan dan ditandatangani di tingkat Organisasi (D-ORG-03, BR-021). | Status SIGNED hanya bila tidak ada baris UNMATCHED dan tidak ada baris GL bank tanpa project (DR-025). |

Catatan:

- **Saldo rekening per project** (FR-051) tidak disimpan sebagai entitas tersendiri, tetapi dihitung dari GL_ENTRY: `SUM(debit − credit) WHERE bank_account_id = x GROUP BY project`. Peringatan ACC-WARN-001/002 dievaluasi saat posting terhadap CFG-P04 (atau `warn_at_override` di rekeningnya), dan posting ditolak bila CFG-P05 = Ya (ACC-VAL-037).
- **Pemindahan dana antar-project** di rekening yang sama (FR-050) adalah voucher biasa berisi dua baris bank (`is_internal_transfer = true`) dan dua baris akun INTER_PROJECT, sehingga setiap project seimbang (DR-021) tanpa mutasi di rekening koran.
- Permission `bank.statement.import`, `bank.reconcile`, `bank.reconciliation.sign` dipegang role `GROUP_TREASURY` pada scope ORG_UNIT node Organisasi. Jurnal dari baris rekening koran tetap tercatat di buku PT bersangkutan; siapa yang memposting mengikuti CFG-P01–P02 (SOD-08).

## 6. Dampak D-01 dan D-02 terhadap operasi skema

| Aspek | Dampak | Penanganan |
|---|---|---|
| Struktur schema antar-tenant berbeda | Tenant A dapat memiliki kolom `project`, tenant B tidak. | Struktur inti dikelola migrasi versi (MT-06); kolom dimensi dikelola metadata DIMENSION_DEFINITION. ORM/query builder harus membaca metadata dimensi saat runtime. |
| DDL saat runtime | Penambahan dimensi menjalankan `ALTER TABLE` pada tabel besar (GL_ENTRY). | Kolom nullable tanpa default (operasi metadata cepat di PostgreSQL); indeks dibuat `CONCURRENTLY` di luar transaksi dan dipantau; jadwalkan di luar jam sibuk bila GL besar. |
| Migrasi versi aplikasi | Migrasi harus diterapkan ke N database tenant. | Dijalankan dulu di `erp_tenant_template`, lalu bertahap ke semua database tenant `ACTIVE`; versi di `TENANTS.schema_version` (MT-06); uji migrasi pada database dengan dan tanpa kolom dimensi. |
| Jumlah tenant tinggi | Ribuan schema memperbesar katalog database dan durasi migrasi. | Tetapkan batas tenant per database (Q-013); siapkan strategi sharding ke database kedua bila batas tercapai. |
| Backup/restore per tenant | Restore satu tenant tanpa memengaruhi tenant lain. | Backup dan restore per database tenant (MT-10); uji terhadap RPO/RTO (NFR-011). |
| Dimensi `project` wajib (v0.3) | Kolom `project` ada di semua database tenant, tidak bergantung pada konfigurasi admin. | Diprovisikan sebagai bagian template database tenant (§5.3.5), bukan lewat provisioning runtime. |
| Inisiasi PT berkala (v0.3) | Company baru dibuat setiap ada project baru (D-ORG-05). | Inisiasi dari template grup dalam satu transaksi (FR-049); tidak ada DDL, karena Company adalah baris data. |

## 7. Siklus status pada entitas

### 7.1 VOUCHER.status (FR-017)

```mermaid
stateDiagram-v2
    [*] --> DRAFT
    DRAFT --> SUBMITTED: submit (validasi lolos)
    DRAFT --> CANCELLED: batalkan draft
    SUBMITTED --> APPROVED: approve / auto-approve bila tidak perlu approval
    SUBMITTED --> REJECTED: reject (alasan wajib)
    REJECTED --> DRAFT: revisi (bila policy mengizinkan)
    REJECTED --> CANCELLED: batalkan
    APPROVED --> POSTED: posting atomik + nomor voucher diberikan
    POSTED --> REVERSED: voucher reversal tertaut diposting
    CANCELLED --> [*]
    REVERSED --> [*]
```

| Status | Punya GL_ENTRY? | Punya nomor final? | Dapat diedit? |
|---|---|---|---|
| DRAFT | Tidak | Tidak (hanya `draft_ref`) bila `assign_at = ON_POST` | Ya |
| SUBMITTED | Tidak | Tidak | Tidak; recall **Perlu konfirmasi** |
| APPROVED | Tidak | Tidak | Tidak |
| POSTED | Ya | Ya | Tidak |
| REJECTED | Tidak | Tidak | Tidak; revisi ke DRAFT sesuai policy |
| CANCELLED | Tidak | Tidak | Tidak |
| REVERSED | Ya (asli + reversal) | Ya | Tidak |

Setiap transisi menulis VOUCHER_STATUS_HISTORY dan AUDIT_EVENT.

### 7.2 ACCOUNTING_PERIOD.status (FR-024, FR-025)

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> CLOSED: close (role period.close + checklist blocking lolos)
    CLOSED --> OPEN: reopen (role period.reopen + alasan wajib)
```

### 7.2A FISCAL_YEAR.status (FR-066, DOC-25 K78)

```mermaid
stateDiagram-v2
    [*] --> OPEN
    OPEN --> CLOSED: tutup tahun (role period.close, semua periode CLOSED, jurnal penutup diposting)
    CLOSED --> OPEN: salah satu periodenya dibuka kembali (role period.reopen + alasan wajib)
```

### 7.3 INTEGRATION_MESSAGE.status (FR-034)

```mermaid
stateDiagram-v2
    [*] --> RECEIVED
    RECEIVED --> QUARANTINED: Company/source tidak sah
    RECEIVED --> VALIDATION_FAILED: validasi bisnis gagal
    RECEIVED --> PENDING_APPROVAL: voucher dibuat, menunggu approval
    RECEIVED --> POSTED: posting langsung berhasil
    RECEIVED --> TECHNICAL_FAILURE: error teknis
    TECHNICAL_FAILURE --> RECEIVED: retry
    PENDING_APPROVAL --> POSTED: approved + posted
    PENDING_APPROVAL --> REJECTED: approver menolak
```

### 7.4 ACCOUNTING_SETUP.setup_status

```mermaid
stateDiagram-v2
    [*] --> DRAFT: tenant diprovisioning
    DRAFT --> COMPLETED: setup wizard selesai (permission setup.manage)
    COMPLETED --> LOCKED: posting voucher pertama di tenant
    LOCKED --> LOCKED: perubahan terkontrol (hanya naikkan presisi, audit)
```

`LOCKED` direpresentasikan oleh `is_locked = true` dengan `setup_status = COMPLETED`.

## 8. Aturan presisi dan pembulatan (QD-003)

### 8.1 Parameter initial setup

| Parameter | Default usulan | Rentang | Keterangan |
|---|---|---|---|
| `currency_precision` | 2 | 0–6 | Desimal untuk seluruh nominal (setara ERPNext *Currency Precision*). Untuk IDR dapat diset 0 bila kebijakan perusahaan demikian. |
| `rate_precision` | 9 | 0–9 | Desimal kurs; dipakai setelah multi-currency diputuskan (Q-004). |
| `rounding_method` | `HALF_UP` | `HALF_UP` (commercial), `HALF_EVEN` (banker's) | Setara ERPNext *Rounding Method*. |
| `balance_tolerance` | 0 | ≥ 0 | Selisih debit–kredit yang diterima tanpa baris round-off; usulan tetap 0. |
| `max_auto_round_off` | 1 unit terkecil × jumlah baris | ≥ 0 | Selisih maksimum yang boleh dibukukan otomatis ke akun round-off. **Ditetapkan (7 Des 2026)**, CFG-A05. |
| `auto_round_off_origins` | `INTEGRATION`, `SYSTEM` | subset origin | Jurnal manual default tidak di-round-off otomatis; pengguna harus menyeimbangkan sendiri. |
| Company: `round_off_account_id`, `round_off_cost_center_id` | Wajib sebelum Company dapat posting | Akun posting aktif | Pola ERPNext *Round Off Account*. |

### 8.2 Aturan

| ID | Aturan | Terkait |
|---|---|---|
| RP-001 | Initial setup (`setup_status = COMPLETED`) dan akun round-off Company wajib tersedia sebelum voucher pertama dapat diposting di Company tersebut. | FR-006 |
| RP-002 | Setiap nominal baris dibulatkan ke `currency_precision` dengan `rounding_method` **saat disimpan**; nilai tersimpan adalah nilai yang sudah dibulatkan (tidak ada pembulatan ulang saat laporan). | FR-015, NFR-008 |
| RP-003 | Keseimbangan dihitung dari nilai baris yang sudah dibulatkan: `ABS(SUM(debit) − SUM(credit)) ≤ balance_tolerance`. | BR-004 |
| RP-004 | Bila selisih > toleransi tetapi ≤ `max_auto_round_off` dan origin voucher termasuk `auto_round_off_origins`, sistem menambah satu baris `is_round_off = true` ke akun/Cost Center round-off Company. Di atas batas, voucher ditolak. | FR-015, FR-016 |
| RP-005 | Total laporan adalah penjumlahan nilai tersimpan; tidak ada pembulatan total yang mengubah angka. Ekspor memakai presisi yang sama (FR-032). | NFR-008, NFR-015 |
| RP-006 | Seluruh modul monolith memakai satu library pembulatan bersama yang membaca ACCOUNTING_SETUP, agar nilai dari modul operasional ERP identik dengan nilai di Accounting. | FR-033 |
| RP-007 | Setelah `is_locked = true`, `rounding_method` tidak dapat diubah dan `currency_precision` **hanya boleh dinaikkan** (≤ skala penyimpanan 6), melalui permission `setup.change_precision`, alasan wajib, dan AUDIT_EVENT. Penurunan presisi ditolak. | FR-013, FR-027 |
| RP-008 | Perubahan presisi hanya berlaku untuk transaksi baru; nilai historis tidak dihitung ulang. | FR-027, AC-013a |

## 9. Aturan penomoran voucher (QD-005)

### 9.1 Perbandingan acuan

| Aspek | ERPNext | Odoo | Keputusan pada model |
|---|---|---|---|
| Format | Naming Series, mis. `ACC-JV-.YYYY.-.#####` → `ACC-JV-2026-00001` | Sequence per journal, mis. `MISC/2026/00001` atau `MISC/2026/11/0001` | **Pola token** ala ERPNext dengan default bergaya Odoo: `{PREFIX}/{FY}/{#####}` |
| Cakupan | Per series (prefix); berbeda per Company bila prefix memuat singkatan Company | Per journal; journal milik satu Company | **Per Company + tipe voucher (series) + bucket reset** |
| Reset | Implisit melalui token tahun pada prefix | Tahunan atau bulanan (date range) | `reset_policy`: `NEVER`, `FISCAL_YEAR` (default), `MONTHLY` |
| Waktu pemberian nomor | Saat dokumen disimpan (draft sudah bernomor) | Saat posting (draft bernomor `/`) | **Saat posting (`ON_POST`) sebagai default**; `ON_SAVE` opsional per series |
| Nomor batal | Dokumen cancelled tetap memegang nomornya; amend memakai sufiks `-1` | Tanpa celah untuk entri posted | Draft batal tidak pernah bernomor; voucher posted tidak dibatalkan (dikoreksi via reversal), sehingga **tanpa celah** |

### 9.2 Token format

| Token | Arti | Contoh |
|---|---|---|
| `{PREFIX}` | `NUMBERING_SERIES.prefix` | `JV` |
| `{COMPANY}` | `COMPANY.abbreviation` (opsional; nomor sudah unik per Company) | `PTA` |
| `{FY}` | `FISCAL_YEAR.code` dari `posting_date` | `2026` atau `2026-2027` |
| `{YYYY}`, `{MM}` | Tahun dan bulan kalender `posting_date` | `2026`, `11` |
| `{#####}` | Counter dengan padding sesuai jumlah `#` | `00001` |
| `{M}` | Bulan kalender tanpa nol di depan (**Usulan**, DOC-25 K90) | `7` |
| `{BRANCH}` | Kode cabang, dari `ORG_UNIT.code` project dokumen (**Usulan**, DOC-25 K90) | `ABC` |
| `{SOURCE}` | Nomor dokumen asal, dengan kode dokumennya diganti `{PREFIX}` seri ini (**Usulan**, DOC-25 K90) | `001/7/PR/ABC/2026` menjadi `001/7/PO/ABC/2026` |
| `{SPLIT}` | Urutan dokumen dari dokumen asal yang sama, mulai 1; yang batal tetap dihitung (**Usulan**, DOC-25 K90) | `1` |

Contoh default per tipe voucher (**Perlu konfirmasi** dengan Finance):

| Tipe voucher | Pattern | Reset | Contoh |
|---|---|---|---|
| JOURNAL | `JV/{FY}/{#####}` | FISCAL_YEAR | `JV/2026/00001` |
| OPENING | `OB/{FY}/{###}` | FISCAL_YEAR | `OB/2026/001` |
| REVERSAL | `RV/{FY}/{#####}` | FISCAL_YEAR | `RV/2026/00012` |
| CLOSING (jurnal penutup tahun, **Usulan**, DOC-25 K78) | `YC/{FY}/{###}` | FISCAL_YEAR | `YC/2027/001` |
| Dari modul operasional ERP (mis. SALES) | `SJ/{FY}/{MM}/{####}` | MONTHLY | `SJ/2026/11/0001` |
| Purchase Request (DOC-25 K90) | `{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}` | FISCAL_YEAR, per PT dan cabang (VN-010, DOC-25 K98) | `001/7/PR/ABC/2026` |
| PO dari Purchase Request (DOC-25 K90) | `{SOURCE}-{SPLIT}` | — | `001/7/PO/ABC/2026-1` |
| PO tanpa Purchase Request (DOC-25 K90, **Usulan**) | `L{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}` | FISCAL_YEAR, per PT dan cabang (VN-010, DOC-25 K98) | `L001/7/PO/ABC/2026` |

### 9.3 Aturan

| ID | Aturan | Terkait |
|---|---|---|
| VN-001 | `voucher_number` unik per Company (`UNIQUE (company_id, voucher_number)`); `(series_id, bucket_key, sequence_no)` juga unik. | BR-010, FR-014 |
| VN-002 | Dengan `assign_at = ON_POST`, nomor diambil di dalam transaksi posting dengan `SELECT … FOR UPDATE` pada baris NUMBERING_SEQUENCE; bila posting gagal, transaksi rollback dan nomor tidak terpakai sehingga **tidak ada celah**. | FR-019, NFR-004 |
| VN-003 | Selama belum bernomor, voucher diidentifikasi dengan `voucher_id` dan `draft_ref` untuk tampilan; modul operasional ERP memakai `voucher_id`/`correlation_id`, bukan nomor. | FR-034 |
| VN-004 | Bucket ditentukan dari `posting_date` voucher. Voucher bertanggal mundur (bila diizinkan Q-011) mengambil nomor dari bucket periode tersebut. | FR-024 |
| VN-005 | Setiap Company wajib memiliki satu series default per tipe voucher aktif; integrasi memilih series berdasarkan tipe voucher, bukan input bebas. | FR-033 |
| VN-006 | Perubahan `pattern` hanya berlaku untuk nomor berikutnya; `reset_policy` tidak boleh diubah di tengah bucket yang sudah dipakai. Perubahan series diaudit. | FR-013 |
| VN-007 | Reversal memakai series tipe REVERSAL secara default; opsi memakai series voucher asal (pola Odoo) tidak diaktifkan pada baseline. **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-015). | FR-021 |
| VN-008 | Nomor dokumen sumber (mis. nomor invoice) tetap milik modul operasional ERP dan disimpan di `source_document_id`; tidak menggantikan `voucher_number`. | FR-020 |
| VN-009 | **Nomor yang mengikuti dokumen asal** (DOC-25 K90; nama kolom **Usulan**). Bila `pattern` memuat `{SOURCE}`, nomornya disalin dari dokumen asal dan counter tidak dipakai. Dokumen tanpa asal memakai `pattern_without_source` dengan counter seri itu. Kolom itu terisi hanya bila `pattern` memuat `{SOURCE}`, dijaga CHECK. Dokumen yang menggabungkan beberapa asal mengikuti asal pertama. Awalan yang berbeda (mis. `L`) membuat kedua bentuk tidak bertabrakan. | DOC-18 FR-PU-020 |
| VN-010 | **Urutan nomor Purchase Request dan PO** (DOC-25 K98). Dihitung per PT **dan** kode cabang, dan dimulai ulang tiap tahun buku. Bulan di nomor hanya keterangan, tidak memulai ulang urutan. Caranya: `reset_policy = FISCAL_YEAR`, dan bila pola memuat `{BRANCH}`, `bucket_key` memuat tahun dan kode cabang, misalnya `2027/ABC`. Tanpa kolom baru. Contoh: PR ketiga cabang ABC di bulan Juli 2027 adalah `003/7/PR/ABC/2027`, walaupun bulan sebelumnya sudah ada dua. | DOC-18 FR-PU-020; OQ-PRC-04 |

Catatan kinerja: penguncian baris counter menserialisasi posting per series per bucket. Untuk volume tinggi dari modul operasional ERP, gunakan series per tipe/journal (bukan satu series global) agar kontensi tersebar; target throughput ditetapkan setelah Q-013.

## 10. Aturan integritas data

| ID | Aturan integritas | Penegakan yang disarankan | Sumber |
|---|---|---|---|
| DR-001 | Seluruh akses data bisnis terjadi dalam database tenant yang ditentukan server; request/job tanpa konteks tenant ditolak. | Rute dari `erp_master` dan kredensial per database (MT-04, MT-05); uji lintas tenant. | BR-001, NFR-001 |
| DR-002 | Akun, Cost Center, periode, nilai dimensi, voucher type, dan series pada voucher harus milik Company voucher. | Composite FK `(company_id, id)`; nilai dimensi divalidasi terhadap scope Company master. | BR-002, BR-014, FR-002 |
| DR-003 | Kode akun dan Cost Center unik per Company; `DIMENSION_DEFINITION.fieldname` unik per tenant dan immutable. | Unique index; trigger guard. | FR-008, D-01 |
| DR-004 | Hierarki akun/Cost Center/nilai dimensi tidak siklik; parent `is_group = true` di Company yang sama. | Validasi service + trigger. | AC-009a, FR-007 |
| DR-005 | Baris voucher dan GL hanya ke akun `is_group = false`, aktif, dan valid pada `posting_date`. | Validasi saat submit dan ulang saat posting. | BR-003, FR-016 |
| DR-006 | Per baris: `debit >= 0`, `credit >= 0`, tepat salah satu > 0; nilai sudah dibulatkan sesuai RP-002. | CHECK constraint + library pembulatan. | FR-015 |
| DR-007 | Per voucher dan POSTING_BATCH, debit = kredit sesuai RP-003/RP-004. | Validasi di transaksi posting; CHECK pada POSTING_BATCH. | BR-004 |
| DR-008 | `posting_date` berada di ACCOUNTING_PERIOD `OPEN` milik Company yang sama. Satu pengecualian: voucher CLOSING boleh masuk ke periode terakhir yang sudah CLOSED selama FISCAL_YEAR-nya masih `OPEN` (DR-035). | Lock baris periode saat posting agar tidak bertabrakan dengan close. | BR-007, FR-024 |
| DR-009 | Periode dan fiscal year dalam satu Company tidak tumpang tindih. | Exclusion constraint PostgreSQL (`daterange`). | §8 spesifikasi |
| DR-010 | Satu voucher maksimal satu POSTING_BATCH. | Unique `POSTING_BATCH(voucher_id)`. | FR-019 |
| DR-011 | `idempotency_key` unik per Company (POSTING_BATCH) dan per source system (INTEGRATION_MESSAGE). | Unique index. | FR-019, FR-035 |
| DR-012 | Entitas append-only tidak dapat di-UPDATE/DELETE. | Grant INSERT/SELECT saja; trigger penolak. | BR-006 |
| DR-013 | VOUCHER/VOUCHER_LINE tidak dapat diubah bila status ≠ DRAFT, dan baris baru tidak dapat ditambahkan (DOC-25 K98). **Status tidak dapat mundur** (DOC-25 K84): POSTED hanya menjadi REVERSED; SUBMITTED dan APPROVED tidak kembali ke tahap sebelumnya; REJECTED hanya kembali ke DRAFT untuk direvisi, atau dibatalkan; CANCELLED dan REVERSED final. | Validasi service + trigger guard. | FR-021 |
| DR-014 | Reversal satu Company dengan voucher asal; maksimal satu reversal penuh POSTED per voucher asal. | Partial unique index. | FR-021 |
| DR-015 | Kolom dimensi berisi key yang ada di master referensi, aktif/valid pada `posting_date`, dan sesuai scope Company. | FK ke master (MT-08) + validasi status/scope. | FR-010, BR-014 |
| DR-016 | Dimensi wajib terpenuhi menurut DIMENSION_COMPANY_SETTING (`mandatory_for_balance_sheet/profit_loss` sesuai `report_type` akun) dan DIMENSION_FILTER `is_mandatory`. | Validasi service saat submit/posting. | FR-011 |
| DR-017 | Nilai dimensi pada baris harus lolos DIMENSION_FILTER untuk akun baris (ALLOW: harus termasuk daftar; RESTRICT: tidak boleh termasuk). | Validasi service. | FR-012 |
| DR-018 | Self-approval ditolak bila tidak diizinkan policy. Pengecualian: langkah persetujuan DBO disetujui otomatis bila pengajunya DBO (SOD-01, D-ORG-19, 11 Des 2026). | Validasi service UI/API. | BR-011, FR-018 |
| DR-019 | Master yang direferensikan transaksi tidak dihapus; kolom dimensi yang pernah terisi tidak di-DROP. | FK restrict; guard provisioning (D-01c). | BR-009 |
| DR-020 | Nomor voucher mengikuti VN-001–VN-002 (unik, tanpa celah, diberikan di transaksi posting). | Unique index + lock counter. | BR-010 |
| DR-021 | Setiap voucher dan POSTING_BATCH seimbang **per project**: untuk setiap nilai `project`, Σ debit = Σ kredit. Selisih antar-project hanya melalui akun `system_role = INTER_PROJECT`, yang saldonya nol per Company per periode. | Validasi di transaksi posting (ACC-VAL-034); cek saldo INTER_PROJECT pada checklist tutup periode. | BR-017, FR-042, FR-050 |
| DR-022 | `project` pada setiap baris VOUCHER_LINE/GL_ENTRY wajib diisi, bertipe PROJECT, dan ditugaskan ke Company voucher pada `posting_date` menurut PT_PROJECT_ASSIGNMENT. | FK ke ORG_UNIT + validasi service + DIMENSION_FILTER otomatis (ACC-VAL-033, ACC-VAL-010). | BR-018, FR-041, FR-042 |
| DR-023 | Baris ke akun bertipe BANK wajib mengisi `bank_account_id` milik Company yang sama, dan `project` harus termasuk project yang ditugaskan ke PT tersebut pada `posting_date`. | Composite FK `(company_id, bank_account_id)` + validasi service (ACC-VAL-035). | BR-022, FR-045 |
| DR-024 | Bila CFG-P06 = Ya (SETTING_VALUE), baris ke akun `is_intercompany = true` wajib mengisi `counterparty_company_id`, yang harus Company lain dalam tenant yang sama. | CHECK `counterparty_company_id <> company_id` + validasi service (ACC-VAL-036). | BR-023, FR-048 |
| DR-025 | BANK_RECONCILIATION hanya dapat berstatus SIGNED bila tidak ada BANK_STATEMENT_LINE UNMATCHED pada periode itu, tidak ada baris GL bank tanpa project, dan (bila SOD-09 aktif) `signed_by ≠ prepared_by`. | Validasi service saat tanda tangan (ACC-VAL-038, ACC-VAL-013). | BR-021, FR-047, SOD-09 |
| DR-026 | Aturan induk ORG_UNIT: ORG→BU; BU→PROJECT; PROJECT→PROJECT (sub-project). Satu node satu induk pada satu tanggal, tanpa siklus. | Validasi service + trigger saat simpan dan saat pindah induk (ACC-VAL-040). Closure dibangun ulang dalam transaksi yang sama. | FR-040, D-ORG-12, D-ORG-16 |
| DR-027 | Pasangan jurnal antar-PT konsisten: kedua voucher saling menunjuk lewat `inter_company_ref_id`; nominal sama; baris 1130 Piutang antar-PT di satu sisi berpasangan dengan 2140 Utang antar-PT di sisi lain dengan arah debit/kredit berlawanan; `counterparty_company_id` di masing-masing sisi menunjuk PT sisi lainnya. Satu voucher tidak boleh memuat akun atau rekening milik PT lain (ACC-VAL-039). | Dibuat dan diposting dalam satu transaksi posting. Reversal salah satu otomatis membalik pasangannya. | FR-056, BR-023, D-ORG-15 |
| DR-028 | COMPANY_DEFAULT_ACCOUNT: satu baris per (`company_id`, `account_role`); akun milik Company yang sama, `is_group = false`, berstatus ACTIVE, dan memenuhi syarat akun peran (§5.2.1). `DEFAULT_BANK` harus akun yang terhubung ke BANK_ACCOUNT milik Company tersebut. | Unique index + composite FK `(company_id, account_id)` + validasi service saat simpan. | FR-MD-003, FR-049, BR-002 |
| DR-029 | Company hanya dapat berstatus ACTIVE bila semua peran akun default yang wajib (§5.2.1) terisi dan `default_cost_center_id` terisi Cost Center posting milik Company yang sama. | Validasi service pada aksi Aktifkan (perluasan FSD R-03.1). | FR-002, FR-049 |
| DR-030 | **Rekening koran tidak dimuat dua kali** (struktur **Usulan**). UK parsial BANK_STATEMENT `(bank_account_id, content_hash) WHERE status = ACTIVE` dan BANK_STATEMENT_LINE `(bank_account_id, line_fingerprint, occurrence_no) WHERE is_active`. Rekening di setiap baris harus sama dengan rekening di kepalanya, dan `is_active` bawaannya true. REVERSED wajib beralasan. Untuk setiap impor, `opening_balance` + seluruh baris file, termasuk yang dilewati, = `closing_balance`. Celah tanggal dihitung dari saldo antar-impor, tidak disimpan. Status REVERSED hanya bila tidak ada BANK_RECON_MATCH aktif, `created_voucher_id`, atau periode SIGNED pada barisnya. | UK parsial + FK gabungan `(bank_account_id, statement_id)` + CHECK + validasi service. | DOC-25 K58; FR-046, FR-047; ACC-VAL-045, ACC-VAL-046 |
| DR-031 | **Kelompok pencocokan bank** (struktur **Usulan**). Satu baris rekening koran, dan satu baris GL, hanya boleh berada di satu `match_group_id` yang aktif. Pasangan aktif yang sama tidak boleh ganda. Dalam satu kelompok, salah satu sisi berisi tepat satu baris, dan jumlah nilai kedua sisi sama. | Exclusion constraint parsial `(statement_line_id, match_group_id)` dan `(gl_entry_id, match_group_id)` + UK parsial `WHERE is_active`; jumlah dan bentuk kelompok diperiksa service (ACC-VAL-047). | DOC-25 K59; FR-046, FR-055 |
| DR-032 | **Nilai pengaturan** (struktur **Usulan**). Paling banyak satu baris `ACTIVE` dan satu baris `PENDING_APPROVAL` per `setting_key`, PT, dan project. Project hanya diisi bersama PT. `follows_parent` hanya untuk baris PT atau project, tanpa nilai. Penyetuju bukan pengajunya. Baris lama menjadi `SUPERSEDED`, tidak diubah nilainya dan tidak dihapus. | UK parsial `NULLS NOT DISTINCT` per status + CHECK. Jenis nilai, tingkat terendah, alasan, dan kewajiban orang kedua diperiksa service (OPS-VAL-074). | DOC-25 K74; FR-MD-013; SOD-16 |
| DR-033 | **Pengelola pengaturan** (struktur **Usulan**). Setiap baris SETTING_DEFINITION menunjuk satu kode hak akses yang boleh mengubah nilainya. Pengaturan yang dijaga hanya dikelola `ops_settings.manage`, `group_param.manage` (CFG-P), atau `company.manage` (CFG-B), yang ketiganya dipegang Finance Administrator (DOC-25 K93), sehingga pemilik modul tidak dapat mengubahnya. | FK ke PERMISSION + CHECK. Cakupan project pengubah diperiksa service (ACC-VAL-014). | DOC-25 K76; FR-MD-013; BR-OPS-047 |
| DR-034 | **Cakupan role** (struktur **Usulan**). `allowed_scope_type` di ROLE menentukan cakupan yang boleh dipilih saat role diberikan; kosong berarti semua. Role DBO (`BU_APPROVER`) bernilai ORG_UNIT dan `APPROVER` bernilai COMPANY. Penugasan untuk PT wajib berisi PT, dan penugasan untuk unit organisasi wajib berisi unitnya. | CHECK untuk isi PT dan unit. Kecocokan dengan role diperiksa service (ACC-VAL-048), termasuk menolak `BU_APPROVER` di tingkat Organisasi. | DOC-25 K77; FR-003; BR-019; DOC-09 R-19.6 |
| DR-035 | **Jurnal penutup tahun** (struktur **Usulan**). Voucher tipe CLOSING, origin SYSTEM, bertanggal hari terakhir tahun buku. Isinya menolkan saldo akun INCOME dan EXPENSE satu `fiscal_year_id` per akun, Cost Center, dan project, dengan lawan akun peran RETAINED_EARNINGS pada project yang sama. Baris GL-nya bertanda `is_closing` dan dijumlahkan di `closing_debit` dan `closing_credit`, terpisah dari mutasi biasa. Satu tahun boleh memiliki lebih dari satu jurnal penutup; yang berikutnya hanya memuat sisa saldo. | CHECK: FISCAL_YEAR CLOSED wajib berisi `closed_at` dan `closed_by`; baris `is_closing` tidak boleh berupa reversal; `closing_debit` dan `closing_credit` tidak negatif. Sisanya service: baris FISCAL_YEAR dikunci, saldo dihitung ulang saat posting (ACC-VAL-049), dan akun nonaktif, penugasan project yang berakhir, serta dimensi lain yang wajib tidak diperiksa, karena jurnal ini menyalin saldo yang sudah ada. | DOC-25 K78; FR-066; BR-007, BR-017; DOC-09 R-14.7–R-14.11 |
| DR-036 | **Baris arus kas** (kode **Usulan**). `ACCOUNT.cash_flow_line` hanya diisi pada akun posting selain kas dan bank. Kosong berarti "Belum dikelompokkan". Akun INTER_PROJECT tidak ditandai, karena punya baris sendiri. | CHECK: bukan akun grup, bukan `account_type` BANK atau CASH, dan bukan akun INTER_PROJECT. Dana antar-PT memakai dua kode: `INTERCOMPANY_LENT` (dipinjamkan) dan `INTERCOMPANY_BORROWED` (dipinjam) (DOC-25 K84). Cara menghitungnya di service (DOC-09 R-15.6–R-15.12). | DOC-25 K79; FR-067 |
| DR-037 | **Pengganti sementara** (DOC-25 K87; nama kolom **Usulan**). `substitute_for_user_id` terisi berarti penugasan itu milik pengganti, dan kosong berarti pemegang tetap. Tanggal mulai dan berakhir harus terisi, dan pengganti tidak boleh orang yang digantikan. Penugasan pemegang tetap tidak dinonaktifkan selama digantikan. Persetujuan otomatis hanya berlaku untuk pemegang tetap. Keputusan pengganti dicatat di WORKFLOW_ACTION_LOG dengan `on_behalf_of` = orang yang digantikan (**Usulan**). | CHECK untuk tanggal dan orangnya. Persetujuan otomatis serta kecocokan role dan unit dengan pemegang tetapnya diperiksa service (ACC-VAL-050). | DOC-25 K50, K87; DOC-09 R-19.8, R-09.5; DOC-24 BR-WF-05 |
| DR-038 | **Pengaturan yang melonggarkan pemeriksaan keuangan dijaga** (DOC-25 K93; nama kunci **Usulan**). CFG-P01, P02, P03, P05, P06, P08 dan CFG-B07, B08, B09, B13 memakai `requires_second_approval = true`. CFG-P04 tidak dijaga, karena hanya peringatan. CFG-P terendah di tingkat grup dan CFG-B di tingkat PT. Tanpa nilai yang berlaku, sistem memakai nilai bawaan di SETTING_DEFINITION, sehingga pemisahan tugas menyala sejak awal. | CHECK pengelola (DR-033) dan penyetuju bukan pengaju (DR-032); kewajiban orang kedua diperiksa service (OPS-VAL-074, ACC-VAL-013). | DOC-25 K74, K93; FR-052; SOD-16; DOC-10 §2.P |
| DR-039 | **File master tingkat grup disimpan sekali** (DOC-25 K98). `IMPORT_BATCH.company_id` kosong untuk master yang berlaku di semua PT (barang, pemasok, pelanggan, satuan), dan kosong dianggap nilai yang sama. File yang isinya sama tidak dapat disimpan dua kali lewat PT berbeda. Jenis master mana yang tingkat grup ditentukan layanan, mengikuti DOC-19. | UK dan indeks unik parsial dengan NULLS NOT DISTINCT; sisanya service. | DOC-25 K60; OPS-VAL-068 |

## 11. Pemetaan ke model konseptual spesifikasi (§8)

| Entitas konseptual | Entitas logis pada ERD | Perubahan / penyempurnaan |
|---|---|---|
| Tenant | erp_master.TENANTS, TENANT_DB_ROUTES | Tenant = database (DOC-25 K28) |
| User / Role Assignment | APP_USER, ROLE, PERMISSION, ROLE_PERMISSION, USER_ROLE_ASSIGNMENT | Permission per aksi untuk SoD |
| Company | ACCOUNTING_SETUP, COMPANY, ACCOUNTING_POLICY, CURRENCY | Presisi/pembulatan sebagai initial setup (QD-003) |
| Fiscal Year / Period | FISCAL_YEAR, ACCOUNTING_PERIOD, PERIOD_STATUS_EVENT, CLOSE_CHECKLIST_*, PERIOD_CLOSE_* | Checklist dan riwayat close/reopen eksplisit |
| Account | ACCOUNT | `root_type`, `report_type`, `cost_center_requirement` |
| Cost Center | COST_CENTER | Dimensi bawaan berkolom tetap |
| Dimension Definition | DIMENSION_DEFINITION, DIMENSION_COMPANY_SETTING, DIMENSION_COLUMN_TARGET | Pola ERPNext Accounting Dimension (D-01) |
| Dimension Value | Master modul lain (via `reference_entity`) atau DIMENSION_VALUE | Nilai = key unik record master |
| Dimension Assignment | Kolom `<fieldname>` pada VOUCHER_LINE/GL_ENTRY | Menggantikan tabel assignment/dimension set v0.1 |
| *(baru)* | DIMENSION_FILTER, DIMENSION_FILTER_ACCOUNT, DIMENSION_FILTER_VALUE | Pola ERPNext Accounting Dimension Filter (FR-011, FR-012) |
| Voucher | VOUCHER, VOUCHER_TYPE, NUMBERING_SERIES, NUMBERING_SEQUENCE, VOUCHER_STATUS_HISTORY | Penomoran ERPNext/Odoo (QD-005) |
| Voucher Line | VOUCHER_LINE | Kolom dimensi dinamis; baris round-off |
| GL Entry | POSTING_BATCH, GL_ENTRY, ACCOUNT_BALANCE (opsional) | Batch posting atomik/idempotent |
| Approval Action | WORKFLOW, WORKFLOW_STATE, WORKFLOW_TRANSITION, WORKFLOW_INSTANCE, WORKFLOW_TASK, WORKFLOW_ACTION_LOG | Alur persetujuan (FR-022), menggantikan tabel persetujuan lama (DOC-25 K5, K50) |
| Audit Event | AUDIT_EVENT, erp_master.PLATFORM_AUDIT_EVENT, erp_master.SUPPORT_ACCESS_SESSION | Audit tenant vs platform dipisah |
| Integration Message | SOURCE_SYSTEM, INTEGRATION_MESSAGE, INTEGRATION_ATTEMPT, RECONCILIATION_*, erp_master.INTEGRATION_QUARANTINE | Karantina tanpa tenant di `erp_master` |
| *(baru)* | ATTACHMENT, VOUCHER_COMMENT, OPENING_BALANCE_IMPORT*, REPORT_* | FR-023, FR-026, FR-029, FR-032 |
| *(baru v0.3)* Struktur organisasi | ORG_UNIT, ORG_UNIT_PARENT_HISTORY, ORG_UNIT_CLOSURE, PT_PROJECT_ASSIGNMENT | Hierarki manajemen BU/Project/sub-project, penugasan PT–Project. Parameter grup disimpan di SETTING_VALUE (DOC-25 K93) |
| *(baru v0.3)* Bank | BANK_ACCOUNT, BANK_STATEMENT, BANK_STATEMENT_LINE, BANK_RECON_MATCH, BANK_RECONCILIATION | Rekening per PT, rekening koran, rekonsiliasi di tingkat Organisasi |

## 12. Keputusan desain

| ID | Keputusan | Pilihan | Status | Konsekuensi |
|---|---|---|---|---|
| D-01 | Penyimpanan Accounting Dimension | Kolom key per dimensi pola ERPNext, dibuat otomatis; nilai = key master referensi | **Ditetapkan** | Query laporan sederhana dan cepat per dimensi; FK nyata ke master. Butuh DDL otomatis, batas jumlah dimensi, dan revisi NFR-016. |
| D-02 | Isolasi tenant | ~~Satu database bersama, schema per tenant, monolith~~ → satu database per tenant + `erp_master` (DOC-25 K28) | **Diganti 19 Des 2026** | Isolasi fisik per database; backup/restore dan pemindahan server per tenant. Biaya: katalog disalin ke setiap database, migrasi ke N database, pool koneksi per database. |
| D-03 | Saldo untuk laporan | Hitung dari GL_ENTRY; ACCOUNT_BALANCE (akun + Cost Center + project + periode, v0.3) bila perlu | **Ditetapkan (7 Des 2026, penerapan usulan)**: ACCOUNT_BALANCE diperbarui **sinkron** dalam transaksi posting (T6, QD-008) | Laporan dimensi selain project tetap dari GL. |
| D-04 | Representasi hierarki | Adjacency list + closure table untuk rollup | Usulan; diterapkan pada ORG_UNIT (v0.3) | Rollup cepat; pembaruan hierarki sederhana. |
| D-05 | Waktu penomoran | `ON_POST` default (Odoo), `ON_SAVE` opsional (ERPNext) | **Ditetapkan** (QD-005) | Tanpa celah; draft tidak memiliki nomor final. |
| D-06 | Multi-currency | Single-currency, kolom reserved | Usulan; menunggu Q-004 | Tidak perlu migrasi GL kelak. |
| D-07 | Partisi GL_ENTRY | Tenant sudah terpisah per database; partisi per `posting_date` di dalam database tenant bila volume besar | Ditunda ke Q-013 | — |
| D-08 | Presisi dan pembulatan | Parameter ACCOUNTING_SETUP; skala penyimpanan tetap `decimal(24,6)` | **Ditetapkan** (QD-003) | Ubah presisi tanpa DDL; dikunci setelah posting pertama. |
| D-09 | Dua sumbu organisasi | PT = COMPANY (sumbu legal: buku besar, rekening, pajak). Organisasi/BU/Project = ORG_UNIT (sumbu manajemen, tanpa buku besar). Relasi PT–Project *many-to-many* lewat PT_PROJECT_ASSIGNMENT. Catatan v0.5: tingkat Sub BU dihapus (D-ORG-16); pengelompokan dicatat di nama project. | **Ditetapkan** (D-ORG-01, D-ORG-05, D-ORG-16) | Laporan Project ke atas = agregasi lintas Company, berlabel "laporan manajemen" (BR-020). Model akses mendapat scope ORG_UNIT. |
| D-10 | Project sebagai dimensi wajib | Dimensi `project` dengan `reference_entity = ORG_UNIT`, wajib untuk akun Neraca dan Laba Rugi, filter otomatis dari penugasan (§5.3.5). | **Ditetapkan** | Neraca per project dapat disusun dan seimbang (DR-021). Bergantung pada disiplin pengisian project, ditegakkan validasi DR-022. |
| D-11 | Rekening bersama dan akun antar-project | Rekening milik PT, boleh dipakai banyak project. Baris bank wajib rekening + project. Pemindahan dana antar-project lewat akun INTER_PROJECT tanpa mutasi bank. Saldo rekening per project dihitung dari GL. ACCOUNT_BALANCE grain + project. | **Ditetapkan** (D-ORG-02, D-ORG-07) | Rekonsiliasi tetap per rekening, tetapi saldo dapat dipecah per project. Peringatan saldo dievaluasi saat posting. |
| D-12 | COA grup seragam | Semua PT memakai COA grup yang disalin dari template. Akun lokal boleh ditambah tetapi wajib dipetakan lewat `group_account_code`. | **Ditetapkan** (D-ORG-09, OQ-ORG-12) | Agregasi lintas PT bermakna. AD-001 direvisi. |
| D-13 | COA tunggal grup ISYKARIMAN GROUP, satu akun GL per rekening bank, PT tetap Company | Satu master COA (kode `Penyelarasan-Mockup_DOC-16.md` §4.2) dipakai semua PT sebagai wujud D-12. Setiap BANK_ACCOUNT punya akun GL sendiri `1112.nn` di buku PT pemiliknya (`BANK_ACCOUNT.gl_account_id` 1:1). PT **tidak** dijadikan dimensi di bawah satu Company. | **Ditetapkan** (D-ORG-13, D-ORG-15) | Laporan statutory per PT tetap seimbang. Transaksi lintas PT memakai pasangan antar-PT (DR-027). |
| D-14 | PT juga tampil sebagai dimensi laporan (v0.6) | PT tetap = COMPANY (D-13 tidak berubah). Untuk laporan/filter, PT diperlakukan sebagai dimensi yang terisi otomatis dari `company_id` header voucher/GL_ENTRY; **tanpa kolom baru** dan tidak diisi pengguna. COA tunggal dapat difilter per PT, project, BU, dan kombinasinya (FD-31). | **Ditetapkan (7 Des 2026, penerapan usulan)** (D-ORG-17) | Tidak ada perubahan skema; indeks laporan memakai `company_id` yang sudah ada. |
| D-15 | Posting pasangan antar-PT (v0.6) | Voucher pasangan di PT lawan diposting otomatis tanpa approval terpisah; tetap terlihat di buku PT lawan dan dibatalkan berpasangan. | **Ditetapkan (7 Des 2026, penerapan usulan)** (D-ORG-18) | DR-027 tetap berlaku tanpa perubahan. |
| D-16 | Akun default per Company (v0.8) | Baris per peran di COMPANY_DEFAULT_ACCOUNT, diisi otomatis dari template COA grup saat PT dibuat; pola isi mengikuti ERPNext *Company → Accounts* | Usulan (10 Des 2026) | Peran baru (mis. aset tetap, penggajian, selisih kurs) ditambah tanpa perubahan skema; validasi syarat akun per peran ada di aplikasi. Alternatif kolom per akun di COMPANY (persis ERPNext) ditolak karena banyak kolom reserved yang kosong. |

## 13. Keterlacakan entitas ke kebutuhan

| Entitas | FR | BR | NFR | User Story |
|---|---|---|---|---|
| TENANTS, TENANT_DB_ROUTES, APP_USER, ROLE, PERMISSION, USER_ROLE_ASSIGNMENT | FR-001–FR-004, FR-018 | BR-001, BR-011, BR-016 | NFR-001, NFR-002, NFR-011 | US-001–US-004, US-018 |
| LOCALE, TENANTS.default_locale, APP_USER.preferred_locale, TRANSLATION (P1) | FR-060–FR-064 | BR-024 | NFR-015, NFR-019 | US-060–US-064 |
| SUPPORT_ACCESS_SESSION, PLATFORM_AUDIT_EVENT | FR-005 | — | NFR-003 | US-005 |
| ACCOUNTING_SETUP | FR-006, FR-015, FR-037 | BR-004 | NFR-008, NFR-015 | US-006, US-015, US-037 |
| COMPANY, ACCOUNTING_POLICY, CURRENCY | FR-002, FR-006, FR-013 | BR-002, BR-005, BR-011 | — | US-002, US-006, US-013 |
| COMPANY_DEFAULT_ACCOUNT, `COMPANY.default_cost_center_id` (v0.8) | FR-002, FR-049, FR-MD-003 (DOC-18) | BR-002 | — | US-002, US-049 |
| FISCAL_YEAR, ACCOUNTING_PERIOD, PERIOD_STATUS_EVENT, CLOSE_CHECKLIST_*, PERIOD_CLOSE_* | FR-006, FR-024, FR-025, FR-027, FR-066 | BR-007 | NFR-003 | US-006, US-024, US-025, US-027, US-066 |
| ACCOUNT | FR-007, FR-008, FR-029, FR-067 | BR-003, BR-009 | — | US-007, US-008, US-067 |
| COST_CENTER | FR-009, FR-031 | BR-008, BR-009 | — | US-009, US-031 |
| DIMENSION_DEFINITION, DIMENSION_COMPANY_SETTING, DIMENSION_VALUE, DIMENSION_COLUMN_TARGET | FR-010, FR-011, FR-013, FR-031, FR-038 | BR-008, BR-014, BR-015 | NFR-016 (direvisi) | US-010, US-011, US-013, US-031, US-038 |
| DIMENSION_FILTER, DIMENSION_FILTER_ACCOUNT, DIMENSION_FILTER_VALUE | FR-011, FR-012 | BR-008, BR-014 | — | US-011, US-012 |
| VOUCHER_TYPE, NUMBERING_SERIES, NUMBERING_SEQUENCE | FR-014, FR-039 | BR-010 | NFR-004 | US-014, US-039 |
| VOUCHER, VOUCHER_LINE | FR-014–FR-016, FR-021 | BR-002–BR-006 | NFR-004 | US-014–US-016, US-021 |
| VOUCHER_STATUS_HISTORY | FR-017 | BR-006 | NFR-003 | US-017 |
| WORKFLOW, WORKFLOW_STATE, WORKFLOW_TRANSITION, WORKFLOW_INSTANCE, WORKFLOW_TASK, WORKFLOW_ACTION_LOG | FR-018, FR-022 | BR-011 | NFR-002 | US-018, US-022 |
| ATTACHMENT, VOUCHER_COMMENT | FR-023 | — | NFR-010, NFR-012 | US-023 |
| POSTING_BATCH, GL_ENTRY | FR-019, FR-020, FR-028, FR-030 | BR-006, BR-012, BR-013 | NFR-004, NFR-008 | US-019, US-020, US-028, US-030 |
| ACCOUNT_BALANCE | FR-028, FR-029 | BR-013 | NFR-006, NFR-008 | US-028, US-029 |
| SOURCE_SYSTEM, INTEGRATION_MESSAGE, INTEGRATION_ATTEMPT, INTEGRATION_QUARANTINE | FR-033–FR-035 | BR-012 | NFR-009, NFR-013 | US-033–US-035 |
| RECONCILIATION_RUN, RECONCILIATION_ITEM | FR-036 | BR-012 | NFR-013 | US-036 |
| OPENING_BALANCE_IMPORT, OPENING_BALANCE_IMPORT_LINE | FR-026, FR-027 | BR-004 | NFR-004 | US-026, US-027 |
| REPORT_DEFINITION, REPORT_LINE, REPORT_LINE_ACCOUNT_MAP | FR-029 | BR-013 | NFR-008 | US-029 |
| REPORT_EXPORT_JOB | FR-032 | BR-001 | NFR-001, NFR-012 | US-032 |
| AUDIT_EVENT | FR-004, FR-017, FR-025 | BR-006, BR-012 | NFR-003, NFR-012 | US-004; AC-X02 |
| ORG_UNIT, ORG_UNIT_PARENT_HISTORY, ORG_UNIT_CLOSURE | FR-040, FR-043, FR-044 | BR-019, BR-020 | NFR-017, NFR-018 | US-040, US-043, US-044 |
| PT_PROJECT_ASSIGNMENT | FR-041, FR-042 | BR-017, BR-018 | — | US-041, US-042 |
| COMPANY (template PT), ACCOUNT (`group_account_code`) | FR-049 | — | — | US-049 |
| SETTING_DEFINITION, SETTING_VALUE | FR-MD-013 (DOC-18), FR-006, FR-013, FR-048, FR-051, FR-052 | BR-OPS-043, BR-OPS-044, BR-OPS-047, BR-021, BR-023 | NFR-OPS-08, NFR-003 | US-MD-013, US-048, US-051, US-052 |
| USER_ROLE_ASSIGNMENT (scope ORG_UNIT) | FR-044 | BR-019, BR-021 | NFR-017 | US-044 |
| VOUCHER_LINE, GL_ENTRY (`project`, `bank_account_id`, `counterparty_company_id`) | FR-042, FR-045, FR-048, FR-050 | BR-017, BR-022, BR-023 | NFR-004 | US-042, US-045, US-048, US-050 |
| ACCOUNT_BALANCE (grain + project) | FR-043 | BR-013 | NFR-018 | US-043 |
| BANK_ACCOUNT | FR-045, FR-051 | BR-022 | — | US-045, US-051 |
| BANK_STATEMENT, BANK_STATEMENT_LINE, BANK_RECON_MATCH | FR-046, FR-050 | BR-021 | NFR-003 | US-046, US-050 |
| BANK_RECONCILIATION | FR-047 | BR-021 | NFR-003 | US-047 |

Seluruh FR P0 memiliki entitas pendukung. FR-001/FR-003 dan NFR-001 juga membutuhkan kontrol aplikasi (routing schema, otorisasi server-side) di luar model data.

**Celah yang tersisa:** FR-011 menyebut kewajiban dimensi berdasarkan *periode*. Pola ERPNext tidak memiliki aturan berbasis periode; model hanya mendukung `effective_from/effective_to` pada DIMENSION_COMPANY_SETTING dan DIMENSION_FILTER. Perlu konfirmasi apakah itu cukup.

## 14. Asumsi, pertanyaan terbuka, dan risiko model

### 14.1 Asumsi model

- **AD-001 (direvisi v0.3, diperjelas v0.4):** COA grup seragam untuk semua PT, disalin dari template saat inisiasi PT; akun lokal wajib dipetakan ke akun grup (D-12, OQ-ORG-12). v0.4: wujudnya adalah COA tunggal grup ISYKARIMAN GROUP dengan kode di `Penyelarasan-Mockup_DOC-16.md` §4.2 (D-13). Sebelumnya: satu COA independen per Company.
- **AD-009 (v0.3):** Seluruh organisasi (semua PT) berada dalam satu tenant/schema (OQ-ORG-02).
- **AD-010 (v0.3):** Partisipasi PT di project tidak berbasis persentase kepemilikan; laporan project menjumlahkan 100% transaksi bertanda project (OQ-ORG-11).
- **AD-011 (v0.4):** Satu voucher hanya untuk satu PT. Transaksi yang menyangkut PT lain selalu dicatat sebagai pasangan jurnal antar-PT (D-ORG-15, DR-027).
- **AD-002:** Accounting Dimension didefinisikan per tenant (kolom berlaku untuk database tenant), lalu diaktifkan dan diatur per Company.
- **AD-003:** Satu Cost Center dan satu nilai per dimensi per baris; konsekuensi alami dari pola kolom ERPNext.
- **AD-004:** Single-currency per Company pada baseline.
- **AD-005:** Akun login, sandi, dan sesi dikelola aplikasi di database pusat `erp_master`, bukan di database tenant (diganti 20 Des 2026, DOC-25 K51; sebelumnya platform IAM). `APP_USER` hanya menyimpan rujukannya.
- **AD-006:** Subledger dan party belum dimodelkan.
- **AD-007:** DBMS PostgreSQL (schema, exclusion constraint, DDL transaksional, `SET LOCAL`). **Ditetapkan (7 Des 2026, penerapan usulan)** — Solution Blueprint T2.
- **AD-008:** Parameter presisi berlaku seragam untuk seluruh Company dalam satu tenant.

### 14.2 Pertanyaan terbuka yang memengaruhi ERD

| ID | Pertanyaan | Entitas terdampak | Status |
|---|---|---|---|
| QD-001 | Apakah ada grup/holding di atas tenant atau Company? | TENANT, COMPANY, USER_ROLE_ASSIGNMENT | **Closed** → D-09 (Organisasi → BU → Project di atas PT, dalam satu tenant; tingkat Sub BU dihapus oleh D-ORG-16) |
| QD-002 | Model isolasi tenant | Semua | **Closed** → D-02, diganti DOC-25 K28 |
| QD-003 | Presisi nominal dan pembulatan | ACCOUNTING_SETUP, VOUCHER_LINE, GL_ENTRY | **Closed** → §8; `max_auto_round_off` ditetapkan 7 Des 2026 (CFG-A05) |
| QD-004 | Multi-value dimensi per baris | — | **Closed** → tidak didukung (konsekuensi D-01) |
| QD-005 | Format dan scope nomor voucher | NUMBERING_SERIES, NUMBERING_SEQUENCE, VOUCHER | **Closed** → §9; default pattern per tipe ditetapkan 7 Des 2026 (CFG-G04) |
| QD-006 | Reversal parsial dan recall SUBMITTED | VOUCHER | Open |
| QD-007 | Status periode tambahan (soft close, close per modul) | ACCOUNTING_PERIOD | Open |
| QD-008 | Saldo agregat real-time atau batch | ACCOUNT_BALANCE | **Closed** v0.6 — grain + project (D-11); saldo ringkasan diperbarui **sinkron** dalam transaksi posting (Solution Blueprint T6, D-03). Ditetapkan (7 Des 2026, penerapan usulan) |
| QD-016 | Bentuk penyimpanan template PT grup (tabel template terpisah atau Company acuan)? | COMPANY, ACCOUNT, VOUCHER_TYPE, NUMBERING_SERIES, WORKFLOW | Baru v0.3 — **Perlu konfirmasi** saat desain fisik |
| QD-017 | Node dengan dua induk di bagan struktur: Project E1 (Sub BU 3.1 dan BU 5) dan Project K1 (Sub BU 6.1 dan 6.2). (OQ-IKG-01, OQ-IKG-07) | ORG_UNIT, ORG_UNIT_CLOSURE | **Closed** v0.5 — E1 dua node berbeda ("Sub BU 3.1 - Project E1" di BU 3 dan "Project E1" di BU 5). K1 menjadi satu node langsung di BU 6 bernama "Sub BU 6.1/6.2 - Project K1" (D-ORG-16) |
| QD-018 | Sub-project tingkat 5 (D1, H2, J1, K1.1, K2, L1, M1.1, M2.1, N1) punya PT sendiri? Kotak "Project" berwarna PT di bagan dan nama ganda (OQ-IKG-02, 03, 08) | ORG_UNIT, PT_PROJECT_ASSIGNMENT | **Closed** v0.6 — Ditetapkan (7 Des 2026, penerapan usulan): PT ditugaskan ke sub-project bila PT itu sudah ada (OQ-IKG-02); akhiran pembeda nama ganda dipertahankan (OQ-IKG-03); kotak "Project" tingkat 5 di bagan = sub-project tanpa PT (OQ-IKG-08). Penugasan many-to-many (OQ-IKG-09) lewat PT_PROJECT_ASSIGNMENT; tanpa perubahan entitas |
| QD-019 | Kepemilikan Sales Invoice, Purchase Invoice, Payment Entry (Accounting atau modul Sales/Purchase) (OQ-IKG-06) | VOUCHER, INTEGRATION_MESSAGE, SOURCE_SYSTEM | **Closed** v0.6 — Ditetapkan (7 Des 2026, penerapan usulan), D-OPS-07: SI/PI/PE milik Accounting; dokumen sumber membentuk VOUCHER (FD-17). Model dokumen ada di DOC-20 SA-18 (§5.0a) |
| QD-020 | Perlukah subtotal laporan per kelompok bekas Sub BU (OQ-IKG-10), dan apakah sub-project tetap dipakai (OQ-IKG-11)? | ORG_UNIT, ORG_UNIT_CLOSURE | **Closed** v0.6 — Ditetapkan (7 Des 2026, penerapan usulan): tanpa subtotal per kelompok bekas Sub BU; atribut `project_group` **tidak dibuat** (OQ-IKG-10). Sub-project tetap dipakai (`is_sub_project`, D-ORG-12; OQ-IKG-11) |
| QD-021 | Perlukah akun Write Off (penghapusan sisa tagihan kecil di Payment Entry), dan kode berapa di COA tunggal? Sampai diputuskan, peran `WRITE_OFF` tidak wajib dan write-off tidak tersedia. | COMPANY_DEFAULT_ACCOUNT, ACCOUNT | **Closed** v0.8.5 — akun diperlukan (5250, kode usulan, DOC-25 A3). Batas tanpa persetujuan = CFG-B13, nilainya diisi Finance setelah fase development (DOC-25 K17) |
| QD-022 | Akun default pendapatan dan beban (template: 4130 dan 5120, penjualan barang) cocok untuk semua PT? PT jasa atau proyek mungkin perlu 4110/4120 dan 5110 sebagai default. | COMPANY_DEFAULT_ACCOUNT | **Closed** v0.8.6 — satu default per PT, diisi Accounting sesuai jenis usaha PT (DOC-25 A2). Default per Item Group tetap usulan pengembangan |
| QD-009 | Pemilik master dimensi eksternal dan daftar master yang boleh menjadi `reference_entity` | DIMENSION_DEFINITION | Open |
| QD-010 | Retensi audit, lampiran, payload integrasi, file ekspor | AUDIT_EVENT, ATTACHMENT, INTEGRATION_MESSAGE, REPORT_EXPORT_JOB | Open (Q-014) |
| QD-011 | Mapping P&L/BS cukup dari `root_type` COA? | REPORT_* | **Closed** (7 Des 2026, FDD-08): ya, dari hierarki COA; Definisi Laporan kustom (SCR-26) P1 |
| QD-012 | Kolom dimensi menyimpan uuid atau kode master (D-01a)? | VOUCHER_LINE, GL_ENTRY | **Closed** v0.6 — Ditetapkan (7 Des 2026, penerapan usulan): **uuid** (usulan D-01a) |
| QD-013 | Batas jumlah dimensi aktif per tenant (D-01b)? | DIMENSION_DEFINITION | **Closed** (7 Des 2026): maksimum 15 (CFG-F08) |
| QD-014 | Berapa database tenant per server PostgreSQL, dan batas koneksi per database? (sejak DOC-25 K28 satu tenant = satu database) | TENANTS, TENANT_DB_ROUTES | Baru — **Perlu konfirmasi** (Q-013) |
| QD-015 | Reversal memakai series REVERSAL atau series voucher asal (VN-007)? | NUMBERING_SERIES | **Closed** v0.6 — Ditetapkan (7 Des 2026, penerapan usulan): default series tipe REVERSAL (VN-007); opsi series voucher asal tidak diaktifkan pada baseline |

### 14.3 Risiko model

- **Salah rute tenant:** cache rute yang basi dapat membuka database tenant lain. Mitigasi: rute dari `erp_master` dengan status `ACTIVE`, kredensial terpisah per database, dan uji otomatis lintas tenant (MT-04, MT-05).
- **DDL runtime pada tabel besar:** pembuatan indeks dimensi pada GL_ENTRY besar dapat lama; harus dipantau dan dapat dilanjutkan bila gagal.
- **Divergensi skema antar-tenant:** kolom dimensi berbeda per tenant menyulitkan query statis, pengujian, dan migrasi; seluruh akses data dimensi harus melalui metadata.
- **Kontensi counter nomor:** penomoran tanpa celah menserialisasi posting per series/bucket; perlu uji beban.
- **Perubahan hierarki master** setelah transaksi memengaruhi rollup laporan historis; perlu kebijakan hierarki "saat ini" vs "per tanggal laporan". Untuk ORG_UNIT (v0.3) ditangani dengan ORG_UNIT_PARENT_HISTORY dan closure bermasa berlaku; default laporan memakai struktur per tanggal laporan.
- **Rekening bersama lintas project (v0.3):** pengisian project yang keliru pada baris bank membuat saldo per project salah walau rekonsiliasi rekening cocok. Mitigasi: DR-023, usulan alokasi pro-rata/project default untuk mutasi tanpa project, peringatan saldo project (CFG-P04), dan DR-025 sebelum tanda tangan.
- **Kebocoran data antar-scope (v0.3):** rekening koran milik PT memuat mutasi project lain. Mitigasi: filter baris berdasarkan project di server dan penyamaran mutasi di luar scope (NFR-017).
- **Transaksi antar-PT tanpa eliminasi (v0.3):** laporan project ke atas dapat melebih-lebihkan pendapatan dan beban. Mitigasi: label laporan manajemen (BR-020) dan penanda `counterparty_company_id` (DR-024) agar eliminasi dapat ditambahkan tanpa memperbaiki histori.

## 15. Langkah berikutnya

1. Konfirmasi QD-014 (QD-012 dan QD-015 ditetapkan v0.6; QD-011, QD-013, default pattern nomor, dan `max_auto_round_off` sudah ditetapkan 7 Des 2026).
2. ~~Revisi spesifikasi (NFR-016, BR-004, BR-010, Q-002/Q-010)~~ — selesai pada spesifikasi v0.2.
3. ~~Tambahkan user story initial setup, provisioning dimensi, dan penomoran; perbarui RTM~~ — selesai (US-037–US-039, RTM §6A).
4. Turunkan ERD menjadi skema fisik PostgreSQL: DDL database `erp_master` dan database template `erp_tenant_template`, indeks, grant append-only, job provisioning dimensi, serta runner migrasi ke semua database tenant.
5. Siapkan dataset uji multi-tenant (≥ 2 schema) dan multi-Company, termasuk tenant dengan jumlah dimensi berbeda.
6. (v0.3) Tambahkan ke skema fisik: ORG_UNIT + closure, PT_PROJECT_ASSIGNMENT dengan exclusion constraint masa berlaku, SETTING_DEFINITION, SETTING_VALUE, entitas SA-11, kolom baru VOUCHER_LINE/GL_ENTRY, dan indeks laporan berjenjang. Putuskan QD-016.
7. (v0.3) Dataset uji struktur organisasi: PT di beberapa project lintas BU, rekening bersama, pemindahan dana antar-project, mutasi tanpa project, dan pengguna dengan scope BU/Project/PT (termasuk satu pengguna dengan beberapa scope project) (mengacu pada `Mockup-Organisasi-dan-Accounting.html`).

## 16. Persetujuan

| Peran | Nama | Status | Tanggal |
|---|---|---|---|
| Solution/Data Architect | Belum ditetapkan | Pending | — |
| Finance Controller | Belum ditetapkan | Pending | — |
| Security | Belum ditetapkan | Pending | — |
| Engineering Lead | Belum ditetapkan | Pending | — |
