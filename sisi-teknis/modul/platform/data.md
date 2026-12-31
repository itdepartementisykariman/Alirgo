# Data: Platform: audit, bahasa, dan akses dukungan (M0)

Tabel platform, `AUDIT_EVENT`, dan `LOCALE` dibuat di M0. `TRANSLATION` menyusul di P1. Modul lain menulis ke `AUDIT_EVENT` lewat audit writer, dan `APP_USER` di [fondasi](../fondasi/data.md) memakai `LOCALE` untuk bahasa pilihan user.

Tabel tenant, sesi dukungan, dan audit platform berada di database `erp_master`; `LOCALE` adalah katalog yang disalin ke setiap database tenant ([ADR-001](../../keputusan/ADR-001_Isolasi-Tenant.md); DOC-06 MT-01, MT-09). Kolom tambahan yang diusulkan ada di [terbuka 11, 13, dan 18](terbuka.md#4-yang-belum-ada-di-dokumen) dan belum digambar.

`TENANTS.status` tidak lagi memuat `MIGRATION_FAILED`. Kesiapan skema dibaca dari `migration_status` (`READY`, `MIGRATING`, `MIGRATION_FAILED`; DOC-06 MT-04 dan MT-06, DOC-25 K98). Kolom itu sudah ada di DOC-06 §5.1 sejak versi 0.9.29. Tabel login di `erp_master` belum digambar di sana ([fondasi, terbuka 20](../fondasi/terbuka.md#4-yang-belum-ada-di-dokumen)).

Setelah coding dimulai, **file migrasi menjadi acuan** dan diagram ini dibuat ulang dari skema.

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Platform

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
    LOCALE {
        string locale_code PK "BCP 47: en-US, id-ID"
        string name
        boolean is_source "true hanya en-US"
        boolean is_active "CFG-A08"
    }
    TENANTS ||--o{ TENANT_DB_ROUTES : "rute database"
    TENANTS ||--o{ TENANT_DOMAINS : domain
    TENANTS ||--o{ PROVISIONING_AND_MIGRATION_LOGS : "log provisioning dan migrasi"
    TENANTS ||--o{ SUPPORT_ACCESS_SESSION : "diakses melalui"
    SUPPORT_ACCESS_SESSION |o--o{ PLATFORM_AUDIT_EVENT : mencatat
    LOCALE ||--o{ TENANTS : "bahasa default"
```

## Audit dan terjemahan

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
    TRANSLATION {
        uuid translation_id PK
        string entity_type "ACCOUNT|ITEM|ITEM_GROUP|UOM|PAYMENT_TERMS|STOCK_ENTRY_TYPE|STOCK_ADJUSTMENT_REASON (P1)"
        uuid record_id "id record master"
        string field_name "mis. name"
        string locale_code FK "ref LOCALE"
        string text
        timestamptz updated_at
    }

```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `APP_USER` | [fondasi](../fondasi/data.md) | `LOCALE` |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
