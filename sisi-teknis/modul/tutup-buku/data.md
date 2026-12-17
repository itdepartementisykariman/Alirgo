# Data: Saldo awal dan tutup buku (M7)

Modul ini membuat tabel checklist, hasil tutup periode, riwayat status periode, dan impor saldo awal. `ACCOUNTING_PERIOD` sudah dibuat di [fondasi](../fondasi/data.md); jurnal saldo awal masuk ke tabel [voucher](../voucher/data.md). Kolom yang masih kurang dicatat di [terbuka 13 dan 16](terbuka.md#4-yang-belum-ada-di-dokumen).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Tutup buku

```mermaid
erDiagram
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
    ACCOUNTING_PERIOD ||--o{ PERIOD_STATUS_EVENT : "riwayat status"
    CLOSE_CHECKLIST_TEMPLATE ||--|{ CLOSE_CHECKLIST_ITEM : berisi
    ACCOUNTING_PERIOD ||--o{ PERIOD_CLOSE_RUN : "pre-close"
    CLOSE_CHECKLIST_TEMPLATE ||--o{ PERIOD_CLOSE_RUN : dipakai
    PERIOD_CLOSE_RUN ||--|{ PERIOD_CLOSE_RESULT : menghasilkan
    CLOSE_CHECKLIST_ITEM ||--o{ PERIOD_CLOSE_RESULT : dinilai
    PERIOD_CLOSE_RUN |o--o{ PERIOD_STATUS_EVENT : "dasar close"
```

## Saldo awal

```mermaid
erDiagram
    OPENING_BALANCE_IMPORT {
        uuid ob_import_id PK
        uuid company_id FK
        uuid source_attachment_id FK
        date as_of_date
        uuid period_id FK
        string status "UPLOADED|VALIDATED|INVALID|PENDING_APPROVAL|APPROVED|POSTED|REJECTED"
        int line_count
        int error_count
        decimal total_debit
        decimal total_credit
        uuid voucher_id FK "voucher OPENING hasil posting"
        uuid created_by FK
        uuid approved_by FK
        timestamptz approved_at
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
        string validation_status "VALID|INVALID"
        text validation_errors
    }
    OPENING_BALANCE_IMPORT ||--|{ OPENING_BALANCE_IMPORT_LINE : berisi
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `FISCAL_YEAR` | [fondasi](../fondasi/data.md) | `ACCOUNTING_PERIOD` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `CLOSE_CHECKLIST_TEMPLATE` |
| `GL_ENTRY` | [voucher](../voucher/data.md) | `ACCOUNTING_PERIOD` |
| `ACCOUNT_BALANCE` | [voucher](../voucher/data.md) | `ACCOUNTING_PERIOD` |
| `VOUCHER` | [voucher](../voucher/data.md) | `OPENING_BALANCE_IMPORT` |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `OPENING_BALANCE_IMPORT` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-008 | `posting_date` berada di ACCOUNTING_PERIOD `OPEN` milik Company yang sama. | Lock baris periode saat posting agar tidak bertabrakan dengan close. |
| DR-OPS-019 | Persediaan perpetual: per PT per akun persediaan per project, Σ `stock_value_difference` SLE (gudang dengan `stock_account_id` tersebut, `project_id` sama) = saldo GL akun itu pada project tersebut, setelah repost selesai. | Butir checklist tutup periode otomatis (CLOSE_CHECKLIST_ITEM `AUTOMATED`); selisih hanya peringatan, tidak menahan (17 Des 2026, DOC-25 K11). |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
