# Data: Laporan dan dashboard (M5, M10)

Modul ini hampir tidak menyimpan data sendiri. Laporan membaca `GL_ENTRY` dan `ACCOUNT_BALANCE`, yang diisi saat posting di modul [voucher](../voucher/data.md), serta `ORG_UNIT` untuk laporan berjenjang di modul [organisasi](../organisasi/data.md). Tabel yang dibuat di M5 hanya `REPORT_EXPORT_JOB`. `REPORT_DEFINITION`, `REPORT_LINE`, dan `REPORT_LINE_ACCOUNT_MAP` ditunda ke P1 (FDD-08, QD-011).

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
        decimal period_debit "tanpa jurnal penutup tahun"
        decimal period_credit "tanpa jurnal penutup tahun"
        decimal closing_debit "jurnal penutup tahun saja (DR-035)"
        decimal closing_credit "jurnal penutup tahun saja (DR-035)"
        bigint last_gl_seq "watermark rekonsiliasi"
        timestamptz refreshed_at
    }
```

- Laba Rugi, Analisis Dimensi, dan KPI laba rugi memakai `period_debit` dan `period_credit`. Neraca dan Buku Besar menambahkan `closing_debit` dan `closing_credit` (R-15.4).
- **Arus Kas** tidak punya tabel sendiri. Angkanya dihitung dari `GL_ENTRY` voucher yang menyentuh akun kas atau bank, dengan baris dari `ACCOUNT.cash_flow_line` ([akun-dimensi](../akun-dimensi/data.md)). Susunan barisnya tetap, tidak memakai `REPORT_DEFINITION`.

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `ACCOUNT_BALANCE`, `REPORT_LINE_ACCOUNT_MAP`; `cash_flow_line` untuk Arus Kas |
| `ACCOUNTING_PERIOD` | [fondasi](../fondasi/data.md) | `ACCOUNT_BALANCE` |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `REPORT_EXPORT_JOB` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-035 | **Jurnal penutup tahun** (struktur **Usulan**). Voucher tipe CLOSING, origin SYSTEM, bertanggal hari terakhir tahun buku. Isinya menolkan saldo akun INCOME dan EXPENSE satu `fiscal_year_id` per akun, Cost Center, dan project, dengan lawan akun peran RETAINED_EARNINGS pada project yang sama. Baris GL-nya bertanda `is_closing` dan dijumlahkan di `closing_debit` dan `closing_credit`, terpisah dari mutasi biasa. Satu tahun boleh memiliki lebih dari satu jurnal penutup; yang berikutnya hanya memuat sisa saldo. | CHECK: FISCAL_YEAR CLOSED wajib berisi `closed_at` dan `closed_by`; baris `is_closing` tidak boleh berupa reversal; `closing_debit` dan `closing_credit` tidak negatif. Sisanya service: baris FISCAL_YEAR dikunci, saldo dihitung ulang saat posting (ACC-VAL-049), dan akun nonaktif, penugasan project yang berakhir, serta dimensi lain yang wajib tidak diperiksa, karena jurnal ini menyalin saldo yang sudah ada. |
| DR-036 | **Baris arus kas** (kode **Usulan**). `ACCOUNT.cash_flow_line` hanya diisi pada akun posting selain kas dan bank. Kosong berarti "Belum dikelompokkan". Akun INTER_PROJECT tidak ditandai, karena punya baris sendiri. | CHECK: bukan akun grup, bukan `account_type` BANK atau CASH, dan bukan akun INTER_PROJECT. Dana antar-PT memakai dua kode: `INTERCOMPANY_LENT` (dipinjamkan) dan `INTERCOMPANY_BORROWED` (dipinjam) (DOC-25 K84). Cara menghitungnya di service (DOC-09 R-15.6–R-15.12). |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
