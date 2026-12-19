# Data: Struktur organisasi dan PT baru (M9)

Tabel yang dibuat di M9: pohon organisasi, riwayat perpindahannya, penugasan PT ke project, dan parameter grup. Wizard PT baru tidak punya tabel sendiri. Isinya disimpan ke `COMPANY` (M1) dan ke tabel akun, Cost Center, tipe voucher, dan series (M2).

Dua hal di diagram belum final: kunci `ORG_UNIT_CLOSURE` ([terbuka 12](terbuka.md#4-yang-belum-ada-di-dokumen)) dan tempat tarif PPN CFG-P07, yang tidak punya kolom di `GROUP_PARAMETER` ([terbuka 10](terbuka.md#3-pertentangan-antar-dokumen)).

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
        uuid parent_id FK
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

## Penugasan dan parameter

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
    GROUP_PARAMETER {
        uuid parameter_id PK "tepat satu baris aktif per database tenant"
        string je_from_statement_mode "CFG-P01: PREPARE|PREPARE_POST"
        boolean same_maker_poster_allowed "CFG-P02, false = SOD-08 aktif"
        boolean same_preparer_signer_allowed "CFG-P03, false = SOD-09 aktif"
        decimal project_balance_warn_at "CFG-P04, default 100000000"
        boolean block_negative_project_balance "CFG-P05, default false"
        boolean intercompany_tag_required "CFG-P06, default true"
        date effective_from
        int row_version
    }

```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ORG_UNIT` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ORG_UNIT` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ORG_UNIT` |
| `USER_ROLE_ASSIGNMENT` | [fondasi](../fondasi/data.md) | `ORG_UNIT` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `PT_PROJECT_ASSIGNMENT` |
| `ITEM_DEFAULT` | [master-data](../master-data/data.md) | `ORG_UNIT` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `ORG_UNIT` |
| `MATERIAL_REQUEST` | [pembelian](../pembelian/data.md) | `ORG_UNIT` |
| `PURCHASE_ORDER` | [pembelian](../pembelian/data.md) | `ORG_UNIT` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `ORG_UNIT` |
| `SALES_ORDER` | [penjualan](../penjualan/data.md) | `ORG_UNIT` |
| `QUOTATION` | [penjualan](../penjualan/data.md) | `ORG_UNIT` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `ORG_UNIT` |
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
| DR-024 | Bila GROUP_PARAMETER `intercompany_tag_required = true`, baris ke akun `is_intercompany = true` wajib mengisi `counterparty_company_id`, yang harus Company lain dalam tenant yang sama. | CHECK `counterparty_company_id <> company_id` + validasi service (ACC-VAL-036). |
| DR-026 | Aturan induk ORG_UNIT: ORG→BU; BU→PROJECT; PROJECT→PROJECT (sub-project). Satu node satu induk pada satu tanggal, tanpa siklus. | Validasi service + trigger saat simpan dan saat pindah induk (ACC-VAL-040). Closure dibangun ulang dalam transaksi yang sama. |
| DR-028 | COMPANY_DEFAULT_ACCOUNT: satu baris per (`company_id`, `account_role`); akun milik Company yang sama, `is_group = false`, berstatus ACTIVE, dan memenuhi syarat akun peran (§5.2.1). `DEFAULT_BANK` harus akun yang terhubung ke BANK_ACCOUNT milik Company tersebut. | Unique index + composite FK `(company_id, account_id)` + validasi service saat simpan. |
| DR-029 | Company hanya dapat berstatus ACTIVE bila semua peran akun default yang wajib (§5.2.1) terisi dan `default_cost_center_id` terisi Cost Center posting milik Company yang sama. | Validasi service pada aksi Aktifkan (perluasan FSD R-03.1). |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
