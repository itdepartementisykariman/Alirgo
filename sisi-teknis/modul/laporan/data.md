# Data: Laporan dan dashboard (M5, M10)

Modul ini hampir tidak menyimpan data sendiri. Laporan membaca `GL_ENTRY` dan `ACCOUNT_BALANCE`, yang diisi saat posting di modul [voucher](../voucher/data.md), serta `ORG_UNIT` untuk laporan berjenjang di modul [organisasi](../organisasi/data.md). Tabel yang dibuat di M5 hanya `REPORT_EXPORT_JOB`. `REPORT_DEFINITION`, `REPORT_LINE`, dan `REPORT_LINE_ACCOUNT_MAP` diusulkan ditunda ke P1 ([terbuka 7](terbuka.md#3-pertentangan-antar-dokumen)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Definisi laporan dan ekspor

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
        string report_type "GL|TRIAL_BALANCE|PROFIT_LOSS|BALANCE_SHEET|DIMENSION"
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
```

## Sumber angka

```mermaid
erDiagram
    ACCOUNT_BALANCE {
        uuid balance_id PK
        uuid company_id FK
        uuid period_id FK
        uuid account_id FK
        uuid cost_center_id FK
        uuid project FK "grain tambahan v0.3, D-11"
        string currency_code FK
        decimal period_debit
        decimal period_credit
        bigint last_gl_seq "watermark rekonsiliasi"
        timestamptz refreshed_at
    }

```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `ACCOUNT_BALANCE`, `REPORT_LINE_ACCOUNT_MAP` |
| `ACCOUNTING_PERIOD` | [fondasi](../fondasi/data.md) | `ACCOUNT_BALANCE` |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `REPORT_EXPORT_JOB` |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
