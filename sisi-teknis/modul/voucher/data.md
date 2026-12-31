# Data: Voucher, persetujuan, dan posting (M3, M4)

Tabel yang dibuat di M3 dan M4: voucher dan riwayatnya, persetujuan, posting, buku besar, dan template jurnal. Tabel `APPROVAL_*` dihapus dari ERD dan digantikan `WORKFLOW_*` (DOC-25 K50). Akun, Cost Center, tipe voucher, dan series berasal dari M2; project dan penugasan PT dari M9; rekening bank dari M11.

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
        bigint row_version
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
        string owner_entity_type "VOUCHER|OB_IMPORT|EXPORT_JOB|PROJECT_SALES_APPROVAL|PAYMENT_PROOF|PROPERTY_SALE|SALE_ADDENDUM|SALE_CANCELLATION|BUDGET_VERSION|BUDGET_MANUAL_USAGE|SUPPLIER_CERTIFICATE|PURCHASE_INVOICE|PURCHASE_RECEIPT|PAYMENT_ENTRY|DISBURSEMENT_VOUCHER"
        string document_kind "INVOICE|DELIVERY_NOTE|PHOTO|SALES_SLIP|CONTRACT|BILLING_CODE|TAX_PAYMENT_PROOF|PROGRESS_OPNAME|WAGE_LIST|TRANSFER_PROOF|OTHER; boleh kosong"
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

Sembilan tabel modul workflow (DOC-06 §5.4A, DOC-25 K50), dipakai voucher, impor saldo awal, dan semua dokumen operasional. Perilakunya di [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md).

```mermaid
erDiagram
    WORKFLOW_STATE_MASTER {
        uuid state_master_id PK
        string code UK
        string name_en "nama resmi"
        string label_id
        string style "SUCCESS|WARNING|DANGER|INFO|NEUTRAL"
        boolean is_system
    }
    WORKFLOW_ACTION_MASTER {
        uuid action_master_id PK
        string code UK
        string name_en
        string label_id
        string kind "POSITIVE|NEGATIVE|NEUTRAL"
        boolean reason_required
        boolean is_approval_decision "dikenai SoD"
    }
    WORKFLOW {
        uuid workflow_id PK
        string document_type
        uuid company_id FK "null = default grup"
        string name
        int version_no
        string status "DRAFT|PENDING_APPROVAL|ACTIVE|SUPERSEDED|INACTIVE"
        uuid supersedes_workflow_id FK
        boolean send_email
        uuid submitted_by FK "pengubah yang mengajukan versi ini"
        timestamptz submitted_at
        uuid published_by FK "penyetuju, bukan pengajunya (DR-WF-08)"
        timestamptz published_at
        text change_note
    }
    WORKFLOW_STATE {
        uuid workflow_state_id PK
        uuid workflow_id FK
        uuid state_master_id FK
        string core_status "docstatus 0/1/2 atau status voucher"
        boolean is_initial
        boolean is_optional
        boolean awaits_decision
        int step_no "nomor di daftar langkah; kosong = bukan langkah"
        boolean is_mandatory "langkah wajib (BR-WF-13)"
        string edit_permission
        string update_field "daftar putih"
        string update_value
        int sla_hours "P1"
        uuid escalation_role_id FK "P1"
    }
    WORKFLOW_TRANSITION {
        uuid transition_id PK
        uuid workflow_id FK
        uuid from_state_id FK
        uuid action_master_id FK
        uuid to_state_id FK
        string actor_kind "ROLE|INITIATOR|PERMISSION|STATE_HOLDER"
        uuid allowed_role_id FK "wajib bila ROLE"
        string allowed_permission_code "wajib bila PERMISSION, selain itu kosong"
        string scope_basis "COMPANY|PROJECT|BU|COST_CENTER|GROUP"
        jsonb condition "syarat terstruktur, termasuk batas nilai dan nilai pengganti per PT"
        int priority
        boolean reason_required "menimpa default aksi"
        boolean is_system_guarded
    }
    WORKFLOW_INSTANCE {
        uuid instance_id PK
        uuid company_id FK
        string document_type
        uuid document_id "polimorfik"
        uuid project_id FK "ORG_UNIT, untuk scope"
        uuid workflow_id FK "versi yang dipakai"
        uuid current_state_id FK
        uuid initiator_id FK "pengaju, dasar SoD"
        string status "ACTIVE|COMPLETED|CANCELLED"
        timestamptz started_at
        timestamptz completed_at
        bigint row_version
    }
    WORKFLOW_TASK {
        uuid task_id PK
        uuid instance_id FK
        uuid workflow_state_id FK
        string actor_kind "ROLE|INITIATOR|PERMISSION"
        uuid allowed_role_id FK "bila ROLE"
        string allowed_permission_code "bila PERMISSION"
        uuid scope_node_id "PT atau ORG_UNIT; kosong = Grup"
        string status "OPEN|DONE|CANCELLED"
        timestamptz created_at
        timestamptz due_at "P1"
        timestamptz closed_at
        uuid closed_by FK
    }
    WORKFLOW_ACTION_LOG {
        uuid log_id PK
        uuid instance_id FK
        uuid transition_id FK
        uuid from_state_id FK
        uuid to_state_id FK
        uuid actor_id FK "AUTO: user atas nama, mis. DBO pengaju; kosong untuk Post otomatis"
        string actor_type "USER|SERVICE|AUTO"
        uuid acting_role_id FK
        uuid on_behalf_of FK "delegasi"
        text reason
        jsonb condition_snapshot "nilai field dan parameter"
        timestamptz occurred_at
        string correlation_id
    }
    WORKFLOW_DELEGATION {
        uuid delegation_id PK
        uuid company_id FK
        uuid delegator_id FK
        uuid delegate_id FK
        string document_types
        date valid_from
        date valid_to
        text reason
        string status
    }
    WORKFLOW ||--|{ WORKFLOW_STATE : berisi
    WORKFLOW ||--o{ WORKFLOW_TRANSITION : berisi
    WORKFLOW |o--o{ WORKFLOW : "versi sebelumnya"
    WORKFLOW_STATE_MASTER ||--o{ WORKFLOW_STATE : "dipakai sebagai"
    WORKFLOW_STATE ||--o{ WORKFLOW_TRANSITION : "asal"
    WORKFLOW_STATE ||--o{ WORKFLOW_TRANSITION : "tujuan"
    WORKFLOW_ACTION_MASTER ||--o{ WORKFLOW_TRANSITION : aksi
    WORKFLOW ||--o{ WORKFLOW_INSTANCE : "dipakai oleh"
    WORKFLOW_STATE ||--o{ WORKFLOW_INSTANCE : "state saat ini"
    WORKFLOW_INSTANCE ||--o{ WORKFLOW_TASK : "tugas tertunda"
    WORKFLOW_STATE ||--o{ WORKFLOW_TASK : "menunggu di"
    WORKFLOW_INSTANCE ||--|{ WORKFLOW_ACTION_LOG : "riwayat keputusan"
    WORKFLOW_TRANSITION ||--o{ WORKFLOW_ACTION_LOG : "dijalankan"
    WORKFLOW_STATE ||--o{ WORKFLOW_ACTION_LOG : "state asal"
    WORKFLOW_STATE ||--o{ WORKFLOW_ACTION_LOG : "state tujuan"
```

- Dokumen ditunjuk dengan `document_type` dan `document_id` tanpa FK fisik. `VOUCHER` dan `OPENING_BALANCE_IMPORT` mendapat kolom `workflow_state` dan `workflow_instance_id`, sama seperti dokumen operasional (DR-OPS-055).
- Penyetuju, waktu, dan alasan dibaca dari `WORKFLOW_ACTION_LOG`. Dokumen ber-workflow tidak menyimpan kolom `approved_by` dan `approved_at`.
- **Batas nilai persetujuan** disimpan di `WORKFLOW_TRANSITION.condition` dan ikut versi alurnya, bukan di tabel pengaturan (DOC-25 K73). Bentuknya di DOC-24 §11.1 dan masih **Usulan** untuk Tech Lead ([terbuka 27](terbuka.md#4-yang-belum-ada-di-dokumen)).
- `WORKFLOW_DELEGATION` baru dipakai setelah go-live (FR-WF-020). Saat go-live, pengganti penyetuju memakai `USER_ROLE_ASSIGNMENT` dengan `substitute_for_user_id`, `valid_from`, dan `valid_to` (DR-037, DOC-25 K87).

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
        bigint gl_seq UK "urutan monotonik per database tenant"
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
        boolean is_closing "jurnal penutup tahun, tidak dihitung di Laba Rugi (DR-035)"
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
        decimal period_debit "tanpa jurnal penutup tahun"
        decimal period_credit "tanpa jurnal penutup tahun"
        decimal closing_debit "jurnal penutup tahun saja (DR-035)"
        decimal closing_credit "jurnal penutup tahun saja (DR-035)"
        bigint last_gl_seq "watermark rekonsiliasi"
        timestamptz refreshed_at
    }
    VOUCHER |o--o| POSTING_BATCH : "diposting oleh"
    VOUCHER_LINE ||--o{ GL_ENTRY : "sumber baris"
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
| `COMPANY` | [fondasi](../fondasi/data.md) | `VOUCHER`, `WORKFLOW`, `WORKFLOW_INSTANCE` |
| `ROLE`, `APP_USER` | [fondasi](../fondasi/data.md) | `WORKFLOW_TRANSITION`, `WORKFLOW_TASK`, `WORKFLOW_ACTION_LOG` |
| `ACCOUNTING_PERIOD` | [fondasi](../fondasi/data.md) | `GL_ENTRY`, `ACCOUNT_BALANCE` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `VOUCHER` |
| `RECONCILIATION_ITEM` | [integrasi](../integrasi/data.md) | `VOUCHER` |
| `REPORT_EXPORT_JOB` | [laporan](../laporan/data.md) | `ATTACHMENT` |
| `ITEM` | [master-data](../master-data/data.md) | `ATTACHMENT` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `VOUCHER_LINE`, `GL_ENTRY`, `WORKFLOW_INSTANCE` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `VOUCHER` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `VOUCHER` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `VOUCHER` |
| `STOCK_RECONCILIATION` | [stok](../stok/data.md) | `VOUCHER` |
| `OPENING_BALANCE_IMPORT` | [tutup-buku](../tutup-buku/data.md) | `VOUCHER`, `ATTACHMENT`, `WORKFLOW_INSTANCE` (polimorfik) |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-005 | Baris voucher dan GL hanya ke akun `is_group = false`, aktif, dan valid pada `posting_date`. | Validasi saat submit dan ulang saat posting. |
| DR-006 | Per baris: `debit >= 0`, `credit >= 0`, tepat salah satu > 0; nilai sudah dibulatkan sesuai RP-002. | CHECK constraint + library pembulatan. |
| DR-007 | Per voucher dan POSTING_BATCH, debit = kredit sesuai RP-003/RP-004. | Validasi di transaksi posting; CHECK pada POSTING_BATCH. |
| DR-010 | Satu voucher maksimal satu POSTING_BATCH. | Unique `POSTING_BATCH(voucher_id)`. [⚠15](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-011 | `idempotency_key` unik per Company (POSTING_BATCH) dan per source system (INTEGRATION_MESSAGE). | Unique index. |
| DR-013 | VOUCHER/VOUCHER_LINE tidak dapat diubah bila status ≠ DRAFT, dan baris baru tidak dapat ditambahkan (DOC-25 K98). **Status tidak dapat mundur** (DOC-25 K84): POSTED hanya menjadi REVERSED; SUBMITTED dan APPROVED tidak kembali ke tahap sebelumnya; REJECTED hanya kembali ke DRAFT untuk direvisi, atau dibatalkan; CANCELLED dan REVERSED final. | Validasi service + trigger guard. |
| DR-014 | Reversal satu Company dengan voucher asal; maksimal satu reversal penuh POSTED per voucher asal. | Partial unique index. |
| DR-018 | Self-approval ditolak bila tidak diizinkan policy. Pengecualian: langkah persetujuan DBO disetujui otomatis bila pengajunya DBO (SOD-01, D-ORG-19, 11 Des 2026). | Validasi service UI/API. |
| DR-021 | Setiap voucher dan POSTING_BATCH seimbang **per project**: untuk setiap nilai `project`, Σ debit = Σ kredit. Selisih antar-project hanya melalui akun `system_role = INTER_PROJECT`, yang saldonya nol per Company per periode. | Validasi di transaksi posting (ACC-VAL-034); cek saldo INTER_PROJECT pada checklist tutup periode. [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-022 | `project` pada setiap baris VOUCHER_LINE/GL_ENTRY wajib diisi, bertipe PROJECT, dan ditugaskan ke Company voucher pada `posting_date` menurut PT_PROJECT_ASSIGNMENT. | FK ke ORG_UNIT + validasi service + DIMENSION_FILTER otomatis (ACC-VAL-033, ACC-VAL-010). |
| DR-024 | Bila CFG-P06 = Ya (SETTING_VALUE), baris ke akun `is_intercompany = true` wajib mengisi `counterparty_company_id`, yang harus Company lain dalam tenant yang sama. | CHECK `counterparty_company_id <> company_id` + validasi service (ACC-VAL-036). |
| DR-027 | Pasangan jurnal antar-PT konsisten: kedua voucher saling menunjuk lewat `inter_company_ref_id`; nominal sama; baris 1130 Piutang antar-PT di satu sisi berpasangan dengan 2140 Utang antar-PT di sisi lain dengan arah debit/kredit berlawanan; `counterparty_company_id` di masing-masing sisi menunjuk PT sisi lainnya. Satu voucher tidak boleh memuat akun atau rekening milik PT lain (ACC-VAL-039). | Dibuat dan diposting dalam satu transaksi posting. Reversal salah satu otomatis membalik pasangannya. |
| DR-034 | **Cakupan role** (struktur **Usulan**). `allowed_scope_type` di ROLE menentukan cakupan yang boleh dipilih saat role diberikan; kosong berarti semua. Role DBO (`BU_APPROVER`) bernilai ORG_UNIT dan `APPROVER` bernilai COMPANY. Penugasan untuk PT wajib berisi PT, dan penugasan untuk unit organisasi wajib berisi unitnya. | CHECK untuk isi PT dan unit. Kecocokan dengan role diperiksa service (ACC-VAL-048), termasuk menolak `BU_APPROVER` di tingkat Organisasi. |
| DR-035 | **Jurnal penutup tahun** (struktur **Usulan**). Voucher tipe CLOSING, origin SYSTEM, bertanggal hari terakhir tahun buku. Isinya menolkan saldo akun INCOME dan EXPENSE satu `fiscal_year_id` per akun, Cost Center, dan project, dengan lawan akun peran RETAINED_EARNINGS pada project yang sama. Baris GL-nya bertanda `is_closing` dan dijumlahkan di `closing_debit` dan `closing_credit`, terpisah dari mutasi biasa. Satu tahun boleh memiliki lebih dari satu jurnal penutup; yang berikutnya hanya memuat sisa saldo. | CHECK: FISCAL_YEAR CLOSED wajib berisi `closed_at` dan `closed_by`; baris `is_closing` tidak boleh berupa reversal; `closing_debit` dan `closing_credit` tidak negatif. Sisanya service: baris FISCAL_YEAR dikunci, saldo dihitung ulang saat posting (ACC-VAL-049), dan akun nonaktif, penugasan project yang berakhir, serta dimensi lain yang wajib tidak diperiksa, karena jurnal ini menyalin saldo yang sudah ada. |
| DR-037 | **Pengganti sementara** (DOC-25 K87; nama kolom **Usulan**). `substitute_for_user_id` terisi berarti penugasan itu milik pengganti, dan kosong berarti pemegang tetap. Tanggal mulai dan berakhir harus terisi, dan pengganti tidak boleh orang yang digantikan. Penugasan pemegang tetap tidak dinonaktifkan selama digantikan. Persetujuan otomatis hanya berlaku untuk pemegang tetap. Keputusan pengganti dicatat di WORKFLOW_ACTION_LOG dengan `on_behalf_of` = orang yang digantikan (**Usulan**). | CHECK untuk tanggal dan orangnya. Persetujuan otomatis serta kecocokan role dan unit dengan pemegang tetapnya diperiksa service (ACC-VAL-050). |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. [⚠15](terbuka.md#3-pertentangan-antar-dokumen) |
| DR-OPS-021 | VOUCHER dari dokumen operasional: satu PT, `project` dari header di setiap baris, seimbang per project (transfer antar-project lewat INTER_PROJECT). | Validasi posting Accounting (ACC-VAL-034). |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |
| DR-OPS-075 | **Yang disetujui sama dengan yang tersimpan** (DOC-25 K98). Tujuh dokumen beserta barisnya terkunci sejak diajukan: BUDGET_VERSION, UNIT_OPENING_COST, PROJECT_SALES_APPROVAL, UNIT_CHANGE_REQUEST, SALE_ADDENDUM, SALE_CANCELLATION, dan OPENING_BALANCE_IMPORT. Yang tetap boleh berubah hanya kolom alur dan audit, serta: bukti pajak addendum **selama SUBMITTED**, `tax_reported_at`, potongan pembatalan **selama APPROVED** (Finance proyek menetapkannya setelah DBO menyetujui, R-47.2) beserta voucher dan Payment Entry pengembaliannya, voucher hasil impor, dan dokumen hasil di OPENING_PARTY_LINE. Koreksi: ditolak dulu (REJECTED), kembali ke DRAFT, lalu diajukan ulang; yang sudah APPROVED dikoreksi lewat versi atau pengajuan baru, kecuali UNIT_OPENING_COST (DR-OPS-051). Impor saldo awal terkunci sejak PENDING_APPROVAL, dan setelah POSTED hanya dapat menjadi REVERSED. Status disetujui dan sesudahnya wajib punya `workflow_instance_id`, supaya penyetujunya selalu dapat dilihat. PROPERTY_SALE tidak termasuk, karena tahapnya terus berjalan; harganya dijaga layanan. | Trigger `tg_draft_guard` dan `tg_opening_guard`, serta CHECK `riwayat`. Kecocokan riwayat dengan dokumennya diperiksa layanan. |
| DR-WF-01 | Hanya satu WORKFLOW berstatus ACTIVE per (`document_type`, `company_id`), dengan `company_id` kosong untuk default grup | Indeks unik parsial |
| DR-WF-02 | Hanya satu WORKFLOW_INSTANCE berstatus ACTIVE per (`company_id`, `document_type`, `document_id`). PT ikut dihitung karena pengajuan biaya awal unit menunjuk project, dan satu project dapat dipakai beberapa PT (DOC-25 K84) | Indeks unik parsial |
| DR-WF-03 | WORKFLOW_ACTION_LOG hanya dapat ditambah, tidak dapat diubah atau dihapus | Role aplikasi tanpa hak UPDATE/DELETE |
| DR-WF-04 | State dan transisi dari WORKFLOW berstatus PENDING_APPROVAL, ACTIVE, atau SUPERSEDED tidak dapat diubah | Trigger guard |
| DR-WF-05 | `condition` divalidasi terhadap daftar field syarat per jenis dokumen saat terbit | Validasi aplikasi (WF-VAL-010) |
| DR-WF-06 | Definisi dan instance disimpan di database tenant (MT-02; diubah 19 Des 2026, DOC-25 K28) | Konvensi multi-tenant DOC-06 §3 |
| DR-WF-07 | Pada WORKFLOW_TRANSITION dan WORKFLOW_TASK: `actor_kind = ROLE` ⇒ `allowed_role_id` terisi; `PERMISSION` ⇒ `allowed_permission_code` terisi; `INITIATOR` dan `STATE_HOLDER` ⇒ keduanya kosong | CHECK constraint |
| DR-WF-08 | Versi alur yang diajukan wajib punya pengaju, dan penyetujunya (`published_by`) bukan pengajunya (`submitted_by`) (DOC-25 K73, SOD-15) | CHECK constraint |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5, §5.4A, dan §10, serta [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §11.3 untuk DR-WF. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
