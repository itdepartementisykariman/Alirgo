# Data: Fondasi (M1)

Tabel yang dibuat di M1. Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

Setelah coding dimulai, **file migrasi menjadi acuan** dan diagram ini dibuat ulang dari skema.

## Platform dan katalog

Tabel tenant berada di database `erp_master`. Katalog `PERMISSION`, `CURRENCY`, dan `LOCALE` disalin ke setiap database tenant ([ADR-001](../../keputusan/ADR-001_Isolasi-Tenant.md); DOC-06 MT-01, MT-09).

```mermaid
erDiagram
    TENANTS {
        uuid tenant_id PK "di erp_master; rute di TENANT_DB_ROUTES (modul platform)"
        string tenant_code UK
        string tenant_name
        string status "PROVISIONING|ACTIVE|SUSPENDED|ARCHIVED|MIGRATION_FAILED"
        string schema_version
        string default_locale FK "default id-ID"
        timestamptz created_at
    }
    PERMISSION {
        string permission_code PK "mis. setup.manage"
        string description
        boolean is_sensitive
    }
    CURRENCY {
        string currency_code PK "ISO 4217"
        string name
        int minor_unit
    }
    LOCALE {
        string locale_code PK "en-US, id-ID"
        string name
        boolean is_source "true hanya en-US"
        boolean is_active
    }
    LOCALE ||--o{ TENANTS : "bahasa default"
```

## User dan role

```mermaid
erDiagram
    APP_USER {
        uuid user_id PK
        string identity_ref UK "ID di IAM"
        string display_name
        boolean is_service_account
        string status "ACTIVE|LOCKED|INACTIVE"
        string preferred_locale FK "null = default tenant"
    }
    ROLE {
        uuid role_id PK
        string code UK
        string name
        boolean is_system "disalin dari template platform"
    }
    ROLE_PERMISSION {
        uuid role_id PK, FK
        string permission_code PK "ref PERMISSION"
    }
    USER_ROLE_ASSIGNMENT {
        uuid user_role_assignment_id PK
        uuid user_id FK
        uuid role_id FK
        string scope_type "TENANT|COMPANY|ORG_UNIT"
        uuid company_id FK "wajib bila scope COMPANY"
        uuid org_unit_id FK "wajib bila scope ORG_UNIT"
        date valid_from
        date valid_to
        string status
    }
    APP_USER ||--o{ USER_ROLE_ASSIGNMENT : menerima
    ROLE ||--o{ USER_ROLE_ASSIGNMENT : ditugaskan
    ROLE ||--o{ ROLE_PERMISSION : memberi
```

`ORG_UNIT` baru ada di M9. Di M1, sediakan kolom `org_unit_id`; FK-nya ditambahkan bersama tabel itu.

## Setup, Company, dan periode

```mermaid
erDiagram
    ACCOUNTING_SETUP {
        uuid setup_id PK "tepat satu baris per tenant"
        int currency_precision "0-6, default 2"
        int rate_precision "0-9, default 9"
        string rounding_method "HALF_UP|HALF_EVEN"
        decimal balance_tolerance "default 0"
        decimal max_auto_round_off
        string auto_round_off_origins "default INTEGRATION,SYSTEM"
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
        string abbreviation "token COMPANY di nomor voucher"
        string base_currency FK
        uuid round_off_account_id FK "ACCOUNT, M2"
        uuid round_off_cost_center_id FK "COST_CENTER, M2"
        uuid default_cost_center_id FK "COST_CENTER, M2"
        string status "DRAFT|ACTIVE|INACTIVE"
        string tax_id "NPWP, lihat terbuka 14"
        string template_code "diisi M9"
        timestamptz initiated_at "diisi M9"
    }
    COMPANY_DEFAULT_ACCOUNT {
        uuid company_default_account_id PK
        uuid company_id FK
        string account_role UK "unik per Company"
        uuid account_id FK "ACCOUNT, M2"
        string source "TEMPLATE|MANUAL"
        uuid updated_by FK
        timestamptz updated_at
    }
    ACCOUNTING_POLICY {
        uuid policy_id PK
        uuid company_id FK
        boolean self_approval_allowed "default false"
        boolean approval_required_default "default true"
        string backdating_policy "lihat terbuka 11"
        boolean require_sequential_close "default true"
        string reversal_date_policy "ORIGINAL_IF_OPEN_ELSE_NEXT_OPEN"
        boolean multi_currency_enabled "default false"
        decimal write_off_limit "CFG-B13, kosong = selalu perlu persetujuan"
        int unidentified_receipt_days "CFG-B14, kosong = tanpa peringatan"
        time payment_request_cutoff "CFG-B15, pengingat, tidak menolak"
        date effective_from
        date effective_to
    }
    FISCAL_YEAR {
        uuid fiscal_year_id PK
        uuid company_id FK
        string code UK "unik per Company"
        date start_date
        date end_date
        string status "OPEN|CLOSED, lihat terbuka 16"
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
    COMPANY ||--o{ COMPANY_DEFAULT_ACCOUNT : "akun default"
    COMPANY ||--o{ ACCOUNTING_POLICY : "versi kebijakan"
    COMPANY ||--o{ FISCAL_YEAR : memiliki
    FISCAL_YEAR ||--|{ ACCOUNTING_PERIOD : terdiri
```

Tabel terkait di milestone lain: `AUDIT_EVENT` (M0), `ACCOUNT` dan `COST_CENTER` (M2), `PERIOD_STATUS_EVENT` dan checklist tutup buku (M7).

FK ke `ACCOUNT` dan `COST_CENTER` ditambahkan di M2. Di M1 kolomnya nullable, dan kelengkapannya diperiksa saat aktivasi, bukan saat simpan.

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-001 | Akses data bisnis hanya dalam konteks tenant yang ditentukan server | Middleware (M0) dan uji lintas tenant |
| DR-002, MT-07 | Referensi pembukuan tidak boleh lintas Company | FK komposit `(company_id, id)` |
| DR-009 | Fiscal year dan periode dalam satu Company tidak tumpang tindih | Exclusion constraint `daterange` |
| DR-008 | `posting_date` harus di periode `OPEN` milik Company yang sama | Lock baris periode saat posting |
| DR-012 | `AUDIT_EVENT` append-only | Role aplikasi hanya INSERT dan SELECT |
| DR-028 | Satu baris per (`company_id`, `account_role`); akunnya akun posting aktif milik Company itu | Unique index, FK komposit, validasi service |
| DR-029 | `ACTIVE` hanya bila semua peran wajib dan Cost Center default terisi | Validasi service saat **Aktifkan** |
| MC-01 | Primary key `uuid`; `code` adalah unique key terpisah | |
| MC-03 | Nominal `decimal(24,6)`, kurs `decimal(24,9)`, tanpa floating-point | |
| MC-05 | Master tidak dihapus fisik | FK `ON DELETE RESTRICT` |

## Contoh data uji

| Tenant | Company | Nama | Singkatan | Mata uang |
|---|---|---|---|---|
| UAT-A | CMP-A1 | PT Contoh Satu | CS1 | IDR |
| UAT-A | CMP-A2 | PT Contoh Dua | CS2 | IDR |
| UAT-B | CMP-B1 | PT Contoh Bravo | CB1 | IDR |

Dua tenant diperlukan untuk uji isolasi (AC-X01). User contoh dan role-nya: [DOC-10 §5](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md).

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §3, §4, §5.1, §5.2, §8, §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html), area SA-0 sampai SA-2.
