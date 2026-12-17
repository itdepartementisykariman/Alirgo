# Data: Platform: audit, bahasa, dan akses dukungan (M0)

Tabel platform, `AUDIT_EVENT`, dan `LOCALE` dibuat di M0. `TRANSLATION` menyusul di P1. Modul lain menulis ke `AUDIT_EVENT` lewat audit writer, dan `APP_USER` di [fondasi](../fondasi/data.md) memakai `LOCALE` untuk bahasa pilihan user.

Kolom `schema_name` dan letak fisik tabel platform bergantung pada ADR-001 ([fondasi, terbuka 1](../fondasi/terbuka.md#1-keputusan-yang-memblokir)). Kolom tambahan yang diusulkan ada di [terbuka 11, 13, dan 18](terbuka.md#4-yang-belum-ada-di-dokumen) dan belum digambar.

Setelah coding dimulai, **file migrasi menjadi acuan** dan diagram ini dibuat ulang dari skema.

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Platform

```mermaid
erDiagram
    TENANT {
        uuid tenant_id PK
        string code UK
        string name
        string schema_name UK "tenant_<kode>, immutable"
        string status "PROVISIONING|ACTIVE|SUSPENDED|TERMINATED"
        string default_locale FK "ref LOCALE, default id-ID (CFG-A07), v0.7"
        timestamptz created_at
    }
    SCHEMA_MIGRATION_STATUS {
        uuid tenant_id PK, FK
        string schema_version
        string status "CURRENT|MIGRATING|FAILED"
        timestamptz last_migrated_at
        text last_error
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
    TENANT ||--|| SCHEMA_MIGRATION_STATUS : "status skema"
    TENANT ||--o{ SUPPORT_ACCESS_SESSION : "diakses melalui"
    SUPPORT_ACCESS_SESSION |o--o{ PLATFORM_AUDIT_EVENT : mencatat
    LOCALE ||--o{ TENANT : "bahasa default"
```

## Audit dan terjemahan

```mermaid
erDiagram
    AUDIT_EVENT {
        uuid audit_event_id PK
        uuid company_id FK
        string actor_type "USER|SERVICE|PLATFORM_OPERATOR|SYSTEM"
        string actor_id
        uuid support_session_id "ref platform.SUPPORT_ACCESS_SESSION"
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
        string locale_code FK "ref platform.LOCALE"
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
