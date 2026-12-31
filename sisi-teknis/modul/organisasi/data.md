# Data: Struktur organisasi dan PT baru (M9)

Tabel yang dibuat di M9: pohon organisasi, riwayat perpindahannya, penugasan PT ke project, dan nilai pengaturan yang memuat parameter grup. Wizard PT baru tidak punya tabel sendiri. Isinya disimpan ke `COMPANY` (M1) dan ke tabel akun, Cost Center, tipe voucher, dan series (M2).

Satu hal di diagram belum final: kunci `ORG_UNIT_CLOSURE` ([terbuka 12](terbuka.md#4-yang-belum-ada-di-dokumen)). Tabel `GROUP_PARAMETER` sudah dihapus; nilainya pindah ke `SETTING_VALUE` (DOC-25 K93). Tarif PPN CFG-P07 punya tabel sendiri, tarif pajak di [DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4.7A (K75).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Pohon organisasi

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
    ORG_UNIT |o--o{ ORG_UNIT : "induk dari"
    ORG_UNIT ||--o{ ORG_UNIT_PARENT_HISTORY : "riwayat induk"
    ORG_UNIT ||--o{ ORG_UNIT_CLOSURE : "sebagai leluhur"
```

## Penugasan PT ke project

```mermaid
erDiagram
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
```

## Pengaturan dan parameter grup

Dua tabel ini dipakai bersama: parameter grup (SCR-29, modul ini), empat kebijakan PT (SCR-02, [fondasi](../fondasi/spec.md)), dan Pengaturan Operasional (SCR-56, [master-data](../master-data/spec.md)). Nilai dibaca berurutan: project, PT, grup, lalu nilai bawaan. Hanya baris `ACTIVE` yang dipakai.

```mermaid
erDiagram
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
    SETTING_DEFINITION ||--o{ SETTING_VALUE : "nilainya"
    COMPANY |o--o{ SETTING_VALUE : "berlaku di PT"
    ORG_UNIT |o--o{ SETTING_VALUE : "berlaku di project"
```

`SETTING_DEFINITION` diisi sistem lewat migrasi dan tidak diubah pengguna. Kunci untuk parameter grup dan kebijakan PT (nama kunci **Usulan**, DOC-10 §2.R):

| Kode | Kunci | Jenis nilai | Tingkat terendah | Disetujui orang kedua |
|---|---|---|---|---|
| CFG-P01 | `BANK_JE_POSTING_MODE` | Pilihan `PREPARE`, `PREPARE_POST` | Grup | Ya |
| CFG-P02 | `BANK_JE_SAME_POSTER_ALLOWED` | Ya/tidak | Grup | Ya |
| CFG-P03 | `BANK_RECON_SAME_SIGNER_ALLOWED` | Ya/tidak | Grup | Ya |
| CFG-P04 | `PROJECT_BALANCE_WARN_AMOUNT` | Rupiah; nilai khusus per rekening diisi di SCR-30 | Grup | Tidak |
| CFG-P05 | `NEGATIVE_PROJECT_BALANCE_BLOCKED` | Ya/tidak | Grup | Ya |
| CFG-P06 | `INTERCOMPANY_TAG_REQUIRED` | Ya/tidak | Grup | Ya |
| CFG-P08 | `PROJECT_SCOPE_ENFORCED` | Ya/tidak | Grup | Ya |
| CFG-B07 | `VOUCHER_APPROVAL_DEFAULT` | Ya/tidak | PT | Ya |
| CFG-B08 | `BACKDATING_POLICY` | Teks; batas harinya ikut di nilai ini (DOC-25 K98) | PT | Ya |
| CFG-B09 | `SEQUENTIAL_CLOSE_REQUIRED` | Ya/tidak | PT | Ya |
| CFG-B13 | `WRITE_OFF_LIMIT` | Rupiah, boleh kosong | PT | Ya |

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ORG_UNIT` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ORG_UNIT` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ORG_UNIT` |
| `USER_ROLE_ASSIGNMENT` | [fondasi](../fondasi/data.md) | `ORG_UNIT` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `PT_PROJECT_ASSIGNMENT`, `SETTING_VALUE` |
| `PERMISSION` | [fondasi](../fondasi/data.md) | `SETTING_DEFINITION` |
| `ITEM_DEFAULT` | [master-data](../master-data/data.md) | `ORG_UNIT` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `ORG_UNIT` |
| `MATERIAL_REQUEST` | [pembelian](../pembelian/data.md) | `ORG_UNIT` |
| `PURCHASE_ORDER` | [pembelian](../pembelian/data.md) | `ORG_UNIT` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `ORG_UNIT` |
| `SALES_ORDER` | [penjualan](../penjualan/data.md) | `ORG_UNIT` |
| `QUOTATION` | [penjualan](../penjualan/data.md) | `ORG_UNIT` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `ORG_UNIT` |
| `PROJECT_SALES_APPROVAL`, `UNIT_TYPE`, `PROPERTY_UNIT`, `UNIT_CHANGE_REQUEST` | [penjualan-unit](../penjualan-unit/data.md) | `ORG_UNIT` |
| `STOCK_LEDGER_ENTRY` | [stok](../stok/data.md) | `ORG_UNIT` |
| `STOCK_BALANCE` | [stok](../stok/data.md) | `ORG_UNIT` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `ORG_UNIT` |
| `STOCK_RECONCILIATION` | [stok](../stok/data.md) | `ORG_UNIT` |
| `STOCK_VALUATION_LAYER` | [stok](../stok/data.md) | `ORG_UNIT` |
| `STOCK_REPOST_REQUEST` | [stok](../stok/data.md) | `ORG_UNIT` |
| `VOUCHER_LINE` | [voucher](../voucher/data.md) | `ORG_UNIT` |
| `GL_ENTRY` | [voucher](../voucher/data.md) | `ORG_UNIT` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-022 | `project` pada setiap baris VOUCHER_LINE/GL_ENTRY wajib diisi, bertipe PROJECT, dan ditugaskan ke Company voucher pada `posting_date` menurut PT_PROJECT_ASSIGNMENT. | FK ke ORG_UNIT + validasi service + DIMENSION_FILTER otomatis (ACC-VAL-033, ACC-VAL-010). |
| DR-024 | Bila CFG-P06 = Ya (SETTING_VALUE), baris ke akun `is_intercompany = true` wajib mengisi `counterparty_company_id`, yang harus Company lain dalam tenant yang sama. | CHECK `counterparty_company_id <> company_id` + validasi service (ACC-VAL-036). |
| DR-026 | Aturan induk ORG_UNIT: ORG→BU; BU→PROJECT; PROJECT→PROJECT (sub-project). Satu node satu induk pada satu tanggal, tanpa siklus. | Validasi service + trigger saat simpan dan saat pindah induk (ACC-VAL-040). Closure dibangun ulang dalam transaksi yang sama. |
| DR-028 | COMPANY_DEFAULT_ACCOUNT: satu baris per (`company_id`, `account_role`); akun milik Company yang sama, `is_group = false`, berstatus ACTIVE, dan memenuhi syarat akun peran (§5.2.1). `DEFAULT_BANK` harus akun yang terhubung ke BANK_ACCOUNT milik Company tersebut. | Unique index + composite FK `(company_id, account_id)` + validasi service saat simpan. |
| DR-029 | Company hanya dapat berstatus ACTIVE bila semua peran akun default yang wajib (§5.2.1) terisi dan `default_cost_center_id` terisi Cost Center posting milik Company yang sama. | Validasi service pada aksi Aktifkan (perluasan FSD R-03.1). |
| DR-032 | **Nilai pengaturan** (struktur **Usulan**). Paling banyak satu baris `ACTIVE` dan satu baris `PENDING_APPROVAL` per `setting_key`, PT, dan project. Project hanya diisi bersama PT. `follows_parent` hanya untuk baris PT atau project, tanpa nilai. Penyetuju bukan pengajunya. Baris lama menjadi `SUPERSEDED`, tidak diubah nilainya dan tidak dihapus. | UK parsial `NULLS NOT DISTINCT` per status + CHECK. Jenis nilai, tingkat terendah, alasan, dan kewajiban orang kedua diperiksa service (OPS-VAL-074). |
| DR-033 | **Pengelola pengaturan** (struktur **Usulan**). Setiap baris SETTING_DEFINITION menunjuk satu kode hak akses yang boleh mengubah nilainya. Pengaturan yang dijaga hanya dikelola `ops_settings.manage`, `group_param.manage` (CFG-P), atau `company.manage` (CFG-B), yang ketiganya dipegang Finance Administrator (DOC-25 K93), sehingga pemilik modul tidak dapat mengubahnya. | FK ke PERMISSION + CHECK. Cakupan project pengubah diperiksa service (ACC-VAL-014). |
| DR-038 | **Pengaturan yang melonggarkan pemeriksaan keuangan dijaga** (DOC-25 K93; nama kunci **Usulan**). CFG-P01, P02, P03, P05, P06, P08 dan CFG-B07, B08, B09, B13 memakai `requires_second_approval = true`. CFG-P04 tidak dijaga, karena hanya peringatan. CFG-P terendah di tingkat grup dan CFG-B di tingkat PT. Tanpa nilai yang berlaku, sistem memakai nilai bawaan di SETTING_DEFINITION, sehingga pemisahan tugas menyala sejak awal. | CHECK pengelola (DR-033) dan penyetuju bukan pengaju (DR-032); kewajiban orang kedua diperiksa service (OPS-VAL-074, ACC-VAL-013). |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
