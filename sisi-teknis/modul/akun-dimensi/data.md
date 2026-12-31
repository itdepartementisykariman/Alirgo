# Data: Akun, Cost Center, dimensi, dan penomoran (M2, M6)

Tabel akun, Cost Center, tipe voucher, dan series dibuat di M2. Tabel dimensi dibuat di M6, dengan usulan memajukan sebagian ke M3 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)). Kolom dimensi sendiri ditambahkan ke tabel milik modul lain: `VOUCHER_LINE` dan `GL_ENTRY` di [voucher](../voucher/data.md), `OPENING_BALANCE_IMPORT_LINE` di [tutup-buku](../tutup-buku/data.md).

Setelah coding dimulai, **file migrasi menjadi acuan** dan diagram ini dibuat ulang dari skema.

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Akun dan Cost Center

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
    ACCOUNT |o--o{ ACCOUNT : "parent dari"
    COST_CENTER |o--o{ COST_CENTER : "parent dari"
```

## Dimensi

```mermaid
erDiagram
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
    DIMENSION_DEFINITION ||--o{ DIMENSION_COMPANY_SETTING : "diatur per Company"
    DIMENSION_DEFINITION ||--o{ DIMENSION_FILTER : "dibatasi oleh"
    DIMENSION_DEFINITION |o--o{ DIMENSION_VALUE : "master generik"
    DIMENSION_VALUE |o--o{ DIMENSION_VALUE : "parent dari"
    DIMENSION_FILTER ||--o{ DIMENSION_FILTER_ACCOUNT : "berlaku untuk akun"
    DIMENSION_FILTER ||--o{ DIMENSION_FILTER_VALUE : "nilai diizinkan/dilarang"
```

## Tipe voucher dan penomoran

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
        string bucket_key UK "unik per series, mis. 2026, 2026-11, atau 2027/ABC (per cabang, VN-010)"
        date date_from
        date date_to
        bigint next_number
    }
    NUMBERING_SERIES ||--o{ NUMBERING_SEQUENCE : "counter per periode"
    VOUCHER_TYPE ||--o{ NUMBERING_SERIES : "penomoran"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `NUMBERING_SERIES`, `ACCOUNT` |
| `SALES_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ACCOUNT`, `COST_CENTER` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `NUMBERING_SERIES`, `ACCOUNT` |
| `PURCHASE_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ACCOUNT` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `NUMBERING_SERIES`, `ACCOUNT` |
| `DOCUMENT_TAX_LINE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ACCOUNT` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `ACCOUNT`, `COST_CENTER`, `NUMBERING_SERIES` |
| `COMPANY_DEFAULT_ACCOUNT` | [fondasi](../fondasi/data.md) | `ACCOUNT` |
| `REPORT_LINE_ACCOUNT_MAP` | [laporan](../laporan/data.md) | `ACCOUNT` |
| `ITEM_DEFAULT` | [master-data](../master-data/data.md) | `ACCOUNT` |
| `ITEM_GROUP_DEFAULT` | [master-data](../master-data/data.md) | `ACCOUNT` |
| `PARTY_ACCOUNT` | [master-data](../master-data/data.md) | `ACCOUNT` |
| `MODE_OF_PAYMENT_ACCOUNT` | [master-data](../master-data/data.md) | `ACCOUNT` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `ACCOUNT` |
| `PROPERTY_SALE` | [penjualan-unit](../penjualan-unit/data.md) | `NUMBERING_SERIES` |
| `MATERIAL_REQUEST` | [pembelian](../pembelian/data.md) | `NUMBERING_SERIES` |
| `PURCHASE_ORDER` | [pembelian](../pembelian/data.md) | `NUMBERING_SERIES` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `NUMBERING_SERIES` |
| `QUOTATION` | [penjualan](../penjualan/data.md) | `NUMBERING_SERIES` |
| `SALES_ORDER` | [penjualan](../penjualan/data.md) | `NUMBERING_SERIES` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `NUMBERING_SERIES` |
| `DELIVERY_NOTE_ITEM` | [penjualan](../penjualan/data.md) | `ACCOUNT`, `COST_CENTER` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `NUMBERING_SERIES` |
| `STOCK_ENTRY_ITEM` | [stok](../stok/data.md) | `ACCOUNT` |
| `STOCK_RECONCILIATION` | [stok](../stok/data.md) | `ACCOUNT` |
| `VOUCHER_LINE` | [voucher](../voucher/data.md) | `ACCOUNT`, `COST_CENTER` |
| `VOUCHER` | [voucher](../voucher/data.md) | `NUMBERING_SERIES`, `VOUCHER_TYPE` |
| `GL_ENTRY` | [voucher](../voucher/data.md) | `ACCOUNT`, `COST_CENTER` |
| `ACCOUNT_BALANCE` | [voucher](../voucher/data.md) | `ACCOUNT` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-003 | Kode akun dan Cost Center unik per Company; `DIMENSION_DEFINITION.fieldname` unik per tenant dan immutable. | Unique index; trigger guard. |
| DR-004 | Hierarki akun/Cost Center/nilai dimensi tidak siklik; parent `is_group = true` di Company yang sama. | Validasi service + trigger. |
| DR-015 | Kolom dimensi berisi key yang ada di master referensi, aktif/valid pada `posting_date`, dan sesuai scope Company. | FK ke master (MT-08) + validasi status/scope. |
| DR-016 | Dimensi wajib terpenuhi menurut DIMENSION_COMPANY_SETTING (`mandatory_for_balance_sheet/profit_loss` sesuai `report_type` akun) dan DIMENSION_FILTER `is_mandatory`. | Validasi service saat submit/posting. |
| DR-017 | Nilai dimensi pada baris harus lolos DIMENSION_FILTER untuk akun baris (ALLOW: harus termasuk daftar; RESTRICT: tidak boleh termasuk). | Validasi service. |
| DR-022 | `project` pada setiap baris VOUCHER_LINE/GL_ENTRY wajib diisi, bertipe PROJECT, dan ditugaskan ke Company voucher pada `posting_date` menurut PT_PROJECT_ASSIGNMENT. | FK ke ORG_UNIT + validasi service + DIMENSION_FILTER otomatis (ACC-VAL-033, ACC-VAL-010). |
| DR-036 | **Baris arus kas** (kode **Usulan**). `ACCOUNT.cash_flow_line` hanya diisi pada akun posting selain kas dan bank. Kosong berarti "Belum dikelompokkan". Akun INTER_PROJECT tidak ditandai, karena punya baris sendiri. | CHECK: bukan akun grup, bukan `account_type` BANK atau CASH, dan bukan akun INTER_PROJECT. Dana antar-PT memakai dua kode: `INTERCOMPANY_LENT` (dipinjamkan) dan `INTERCOMPANY_BORROWED` (dipinjam) (DOC-25 K84). |
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |
| DR-OPS-007 | `document_number` unik **per PT**, bukan per seri (DOC-25 K98), karena dokumen dicari lewat nomornya, dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5, §9, dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
