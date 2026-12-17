# Data: Voucher, persetujuan, dan posting (M3, M4)

Tabel yang dibuat di M3 dan M4: voucher dan riwayatnya, persetujuan, posting, buku besar, dan template jurnal. Tabel `APPROVAL_*` di bawah **jangan dibuat**: digantikan `WORKFLOW_*` di [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §11, yang belum masuk ERD ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)). Akun, Cost Center, tipe voucher, dan series berasal dari M2; project dan penugasan PT dari M9; rekening bank dari M11.

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Voucher dan riwayatnya

```mermaid
erDiagram
    VOUCHER {
        uuid voucher_id PK
        uuid company_id FK
        uuid voucher_type_id FK
        uuid series_id FK
        string voucher_number UK "unik per Company, null selama draft"
        bigint sequence_no
        string draft_ref "ID tampilan sementara, mis. Draft/1A2B"
        date document_date
        date posting_date
        uuid fiscal_year_id FK
        uuid period_id FK
        string currency_code FK
        decimal exchange_rate "reserved Q-004"
        text description
        string status "lihat 7.1"
        string origin "MANUAL|INTEGRATION|IMPORT|SYSTEM"
        uuid source_system_id FK
        string source_document_type
        string source_document_id
        uuid integration_message_id FK
        uuid reversal_of_voucher_id FK
        uuid corrects_voucher_id FK
        uuid inter_company_ref_id FK "v0.4: voucher pasangan di PT lawan (DR-027)"
        uuid journal_template_id FK "v0.4: template asal, opsional"
        text correction_reason
        decimal total_debit
        decimal total_credit
        uuid created_by FK
        uuid submitted_by FK
        uuid posted_by FK
        timestamptz posted_at
        int row_version
    }
    VOUCHER_LINE {
        uuid voucher_line_id PK
        uuid company_id FK
        uuid voucher_id FK
        int line_no UK "unik per voucher"
        uuid account_id FK
        uuid cost_center_id FK
        uuid dim_fieldname FK "kolom dinamis per dimensi (D-01)"
        uuid project FK "dimensi wajib, ref ORG_UNIT tipe PROJECT, D-10"
        uuid bank_account_id FK "wajib bila akun bertipe BANK, DR-023"
        uuid counterparty_company_id FK "PT lawan, wajib bila akun is_intercompany, DR-024"
        decimal debit "base currency, >= 0"
        decimal credit "base currency, >= 0"
        boolean is_round_off "baris round-off otomatis"
        string txn_currency FK "reserved Q-004"
        decimal txn_debit
        decimal txn_credit
        text description
        string source_line_ref
    }
    VOUCHER_STATUS_HISTORY {
        uuid voucher_status_history_id PK
        uuid voucher_id FK
        string from_status
        string to_status
        string actor_type "USER|SERVICE"
        uuid actor_id FK
        text reason
        timestamptz occurred_at
        string correlation_id
    }
    ATTACHMENT {
        uuid attachment_id PK
        uuid company_id FK
        string owner_entity_type "VOUCHER|OB_IMPORT|EXPORT_JOB"
        uuid owner_entity_id
        string file_name
        string content_type
        bigint size_bytes
        string storage_key "diawali tenant_id (MT-03)"
        string checksum_sha256
        uuid uploaded_by FK
        timestamptz uploaded_at
        date retention_until
        string status
    }
    VOUCHER_COMMENT {
        uuid comment_id PK
        uuid voucher_id FK
        uuid author_id FK
        text body
        timestamptz created_at
    }
    VOUCHER ||--|{ VOUCHER_LINE : berisi
    VOUCHER |o--o{ VOUCHER : "direversal oleh"
    VOUCHER ||--|{ VOUCHER_STATUS_HISTORY : "riwayat status"
    VOUCHER |o--o{ VOUCHER : "reversal/koreksi dari"
    VOUCHER ||--o{ ATTACHMENT : lampiran
    VOUCHER ||--o{ VOUCHER_COMMENT : komentar
    VOUCHER |o--o| VOUCHER : "pasangan antar-PT"
```

## Persetujuan

```mermaid
erDiagram
    APPROVAL_RULE {
        uuid approval_rule_id PK
        uuid company_id FK
        uuid voucher_type_id FK "opsional"
        decimal min_amount
        decimal max_amount
        uuid account_id FK "opsional"
        string dimension_fieldname "opsional"
        uuid dimension_value_key "opsional"
        int step_no
        uuid approver_role_id FK
        int priority
        date effective_from
        date effective_to
        string status
    }
    APPROVAL_REQUEST {
        uuid approval_request_id PK
        uuid voucher_id FK
        uuid approval_rule_id FK
        int step_no
        uuid assigned_role_id FK
        uuid assigned_user_id FK
        string status "PENDING|APPROVED|REJECTED|CANCELLED"
        timestamptz created_at
        timestamptz decided_at
    }
    APPROVAL_ACTION {
        uuid approval_action_id PK
        uuid approval_request_id FK
        uuid voucher_id FK
        uuid actor_id FK
        string action "APPROVE|REJECT|DELEGATE|RECALL"
        uuid delegated_to FK
        text comment
        timestamptz occurred_at
    }
    APPROVAL_RULE |o--o{ APPROVAL_REQUEST : menentukan
    APPROVAL_REQUEST ||--o{ APPROVAL_ACTION : keputusan
```

## Posting dan buku besar

```mermaid
erDiagram
    POSTING_BATCH {
        uuid posting_batch_id PK
        uuid company_id FK
        uuid voucher_id FK, UK "satu posting efektif per voucher"
        string idempotency_key UK "unik per Company"
        string actor_type "USER|SERVICE"
        uuid posted_by FK
        timestamptz posted_at
        int gl_entry_count
        decimal total_debit
        decimal total_credit
        string correlation_id
    }
    GL_ENTRY {
        uuid gl_entry_id PK
        bigint gl_seq UK "urutan monotonik per schema"
        uuid company_id FK
        uuid posting_batch_id FK
        uuid voucher_id FK
        string voucher_number "salinan untuk laporan"
        uuid voucher_line_id FK
        uuid account_id FK
        uuid cost_center_id FK
        uuid dim_fieldname FK "kolom dinamis per dimensi (D-01)"
        uuid project FK "disalin dari VOUCHER_LINE, D-10"
        uuid bank_account_id FK "disalin dari VOUCHER_LINE"
        uuid counterparty_company_id FK "disalin dari VOUCHER_LINE"
        boolean is_internal_transfer "pemindahan dana antar-project, tidak dicocokkan, R-BANK-03"
        date posting_date
        uuid fiscal_year_id FK
        uuid period_id FK
        decimal debit
        decimal credit
        string currency_code FK "base currency"
        string txn_currency FK "reserved Q-004"
        decimal txn_debit
        decimal txn_credit
        boolean is_reversal
        uuid reverses_gl_entry_id FK
        timestamptz created_at
    }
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
    POSTING_BATCH ||--|{ GL_ENTRY : menghasilkan
    GL_ENTRY |o--o| GL_ENTRY : membalik
```

## Template jurnal

```mermaid
erDiagram
    JOURNAL_TEMPLATE {
        uuid journal_template_id PK
        string code UK "unik per tenant"
        string name
        string entry_type "JOURNAL|BANK|CASH|CONTRA"
        uuid company_id FK "null = berlaku untuk semua PT"
        text default_remark
        string status "ACTIVE|INACTIVE"
        uuid created_by FK
        timestamptz created_at
    }
    JOURNAL_TEMPLATE_LINE {
        uuid template_line_id PK
        uuid journal_template_id FK
        int line_no
        uuid account_id FK "akun COA tunggal grup"
        uuid project_id FK "opsional, ORG_UNIT tipe PROJECT"
        uuid counterparty_company_id FK "wajib bila akun antar-PT"
        uuid counterparty_account_id FK "akun di sisi PT lawan, untuk pasangan otomatis"
        uuid counterparty_project_id FK "project di sisi PT lawan"
        string side "DEBIT|CREDIT"
        decimal default_amount "opsional"
        decimal ratio "opsional, untuk alokasi persentase"
    }
    JOURNAL_TEMPLATE ||--|{ JOURNAL_TEMPLATE_LINE : berisi
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `VOUCHER_LINE`, `GL_ENTRY`, `ACCOUNT_BALANCE` |
| `COST_CENTER` | [akun-dimensi](../akun-dimensi/data.md) | `VOUCHER_LINE`, `GL_ENTRY` |
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `VOUCHER` |
| `VOUCHER_TYPE` | [akun-dimensi](../akun-dimensi/data.md) | `VOUCHER` |
| `BANK_ACCOUNT` | [bank](../bank/data.md) | `VOUCHER_LINE` |
| `BANK_RECON_MATCH` | [bank](../bank/data.md) | `GL_ENTRY` |
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `VOUCHER` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `VOUCHER` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `VOUCHER` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `VOUCHER` |
| `ACCOUNTING_PERIOD` | [fondasi](../fondasi/data.md) | `GL_ENTRY`, `ACCOUNT_BALANCE` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `VOUCHER` |
| `RECONCILIATION_ITEM` | [integrasi](../integrasi/data.md) | `VOUCHER` |
| `REPORT_EXPORT_JOB` | [laporan](../laporan/data.md) | `ATTACHMENT` |
| `ITEM` | [master-data](../master-data/data.md) | `ATTACHMENT` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `VOUCHER_LINE`, `GL_ENTRY` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `VOUCHER` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `VOUCHER` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `VOUCHER` |
| `STOCK_RECONCILIATION` | [stok](../stok/data.md) | `VOUCHER` |
| `OPENING_BALANCE_IMPORT` | [tutup-buku](../tutup-buku/data.md) | `VOUCHER`, `ATTACHMENT` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-005 | Baris voucher dan GL hanya ke akun `is_group = false`, aktif, dan valid pada `posting_date`. | Validasi saat submit dan ulang saat posting. |
| DR-006 | Per baris: `debit >= 0`, `credit >= 0`, tepat salah satu > 0; nilai sudah dibulatkan sesuai RP-002. | CHECK constraint + library pembulatan. |
| DR-007 | Per voucher dan POSTING_BATCH, debit = kredit sesuai RP-003/RP-004. | Validasi di transaksi posting; CHECK pada POSTING_BATCH. |
| DR-010 | Satu voucher maksimal satu POSTING_BATCH. | Unique `POSTING_BATCH(voucher_id)`. [⚠15](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-011 | `idempotency_key` unik per Company (POSTING_BATCH) dan per source system (INTEGRATION_MESSAGE). | Unique index. |
| DR-013 | VOUCHER/VOUCHER_LINE tidak dapat diubah bila status ≠ DRAFT. | Validasi service + trigger guard. |
| DR-014 | Reversal satu Company dengan voucher asal; maksimal satu reversal penuh POSTED per voucher asal. | Partial unique index. |
| DR-018 | Self-approval ditolak bila tidak diizinkan policy. Pengecualian: langkah persetujuan DBO disetujui otomatis bila pengajunya DBO (SOD-01, D-ORG-19, 11 Des 2026). | Validasi service UI/API. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-021 | Setiap voucher dan POSTING_BATCH seimbang **per project**: untuk setiap nilai `project`, Σ debit = Σ kredit. Selisih antar-project hanya melalui akun `system_role = INTER_PROJECT`, yang saldonya nol per Company per periode. | Validasi di transaksi posting (ACC-VAL-034); cek saldo INTER_PROJECT pada checklist tutup periode. [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-022 | `project` pada setiap baris VOUCHER_LINE/GL_ENTRY wajib diisi, bertipe PROJECT, dan ditugaskan ke Company voucher pada `posting_date` menurut PT_PROJECT_ASSIGNMENT. | FK ke ORG_UNIT + validasi service + DIMENSION_FILTER otomatis (ACC-VAL-033, ACC-VAL-010). |
| DR-024 | Bila GROUP_PARAMETER `intercompany_tag_required = true`, baris ke akun `is_intercompany = true` wajib mengisi `counterparty_company_id`, yang harus Company lain dalam tenant yang sama. | CHECK `counterparty_company_id <> company_id` + validasi service (ACC-VAL-036). |
| DR-027 | Pasangan jurnal antar-PT konsisten: kedua voucher saling menunjuk lewat `inter_company_ref_id`; nominal sama; baris 1130 Piutang antar-PT di satu sisi berpasangan dengan 2140 Utang antar-PT di sisi lain dengan arah debit/kredit berlawanan; `counterparty_company_id` di masing-masing sisi menunjuk PT sisi lainnya. Satu voucher tidak boleh memuat akun atau rekening milik PT lain (ACC-VAL-039). | Dibuat dan diposting dalam satu transaksi posting. Reversal salah satu otomatis membalik pasangannya. |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. [⚠15](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-OPS-021 | VOUCHER dari dokumen operasional: satu PT, `project` dari header di setiap baris, seimbang per project (transfer antar-project lewat INTER_PROJECT). | Validasi posting Accounting (ACC-VAL-034). |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
