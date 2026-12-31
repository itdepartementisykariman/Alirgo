# Data: Integrasi dan rekonsiliasi transaksi (M8)

Tabel yang dibuat di M8: sistem sumber, pesan dan percobaannya, karantina, dan rekonsiliasi. `INTEGRATION_QUARANTINE` berada di `erp_master`, yang lain di database tenant (DOC-06 MT-01). Voucher dan buku besar berasal dari [M3](../voucher/data.md).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Pesan integrasi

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
```

## Rekonsiliasi

```mermaid
erDiagram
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
    RECONCILIATION_RUN ||--|{ RECONCILIATION_ITEM : berisi
```

`SOURCE_SYSTEM` punya banyak `RECONCILIATION_RUN`, dan `INTEGRATION_MESSAGE` dicocokkan ke banyak `RECONCILIATION_ITEM` (DOC-06 §5.6).

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `INTEGRATION_MESSAGE` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `INTEGRATION_MESSAGE` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md), dipakai setelah go-live (DOC-25 K35) | `INTEGRATION_MESSAGE` |
| `VOUCHER` | [voucher](../voucher/data.md) | `INTEGRATION_MESSAGE`, `RECONCILIATION_ITEM` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-011 | `idempotency_key` unik per Company (POSTING_BATCH) dan per source system (INTEGRATION_MESSAGE). | Unique index. |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
