# Data: Rekening bank dan rekonsiliasi (M11)

Tabel yang dibuat di M11: rekening bank, rekening koran dan barisnya, hasil pencocokan, dan rekonsiliasi per periode. Pencocokan menunjuk ke `GL_ENTRY` (M3), dan periodenya memakai `ACCOUNTING_PERIOD` (M1). `BANK_ACCOUNT` sudah dibutuhkan sejak M3 ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)).

Yang belum ada di diagram: daftar project per rekening ([terbuka 10](terbuka.md#3-pertentangan-antar-dokumen)) dan kas kecil per cabang ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Rekening dan rekening koran

```mermaid
erDiagram
    BANK_ACCOUNT {
        uuid bank_account_id PK
        uuid company_id FK "PT pemilik"
        uuid gl_account_id FK "akun GL bertipe BANK"
        string bank_name
        string bank_code "kode bank (BI/SKN), usulan 16 Des 2026"
        string bank_branch "cabang bank, usulan 16 Des 2026"
        string account_no UK "unik per bank"
        string account_holder_name "nama pemilik rekening = nama legal PT (A5), usulan 16 Des 2026"
        string currency_code FK
        uuid default_project_id FK "opsional, untuk alokasi mutasi tanpa project"
        decimal warn_at_override "opsional, override CFG-P04"
        string statement_format "CSV per bank, CFG-Q05"
        string status "ACTIVE|INACTIVE"
    }
    BANK_STATEMENT {
        uuid statement_id PK
        uuid bank_account_id FK
        date period_from
        date period_to
        decimal opening_balance
        decimal closing_balance
        string source "CSV|MT940|API"
        string file_ref "object storage"
        string content_hash "sidik isi baris, bukan berkas (K58)"
        int skipped_line_count "baris lama yang dilewati"
        string status "ACTIVE|REVERSED"
        text reversal_reason "wajib bila REVERSED"
        uuid imported_by FK
        timestamptz imported_at
    }
    BANK_STATEMENT_LINE {
        uuid statement_line_id PK
        uuid statement_id FK
        uuid bank_account_id FK "sama dengan kepala, untuk kunci unik"
        date value_date
        string description
        string bank_reference
        decimal amount "positif masuk, negatif keluar"
        string line_fingerprint "tanggal, nominal, referensi, keterangan"
        int occurrence_no "urutan kemunculan baris yang sama"
        uuid similar_to_line_id FK "terisi bila mirip dan dipilih Transaksi lain"
        boolean is_active "false bila impornya dibatalkan"
        string match_status "UNMATCHED|MATCHED|IGNORED"
        text ignore_reason "wajib bila IGNORED"
        uuid created_voucher_id FK "jurnal yang dibuat dari baris ini"
    }
    BANK_RECON_MATCH {
        uuid match_id PK
        uuid statement_line_id FK
        uuid gl_entry_id FK "baris GL akun bank"
        uuid match_group_id "sama untuk semua pasangan dalam satu kelompok (DOC-25 K59)"
        string method "AUTO|MANUAL"
        uuid matched_by FK
        timestamptz matched_at
        boolean is_active "false bila pencocokan dibatalkan"
    }
    BANK_RECONCILIATION {
        uuid reconciliation_id PK
        uuid bank_account_id FK
        uuid period_id FK
        decimal book_balance
        decimal statement_balance
        decimal outstanding_book "di buku, belum di bank"
        decimal outstanding_bank "di bank, belum di buku"
        string status "DRAFT|SIGNED"
        uuid prepared_by FK
        uuid signed_by FK "SOD-09 bila CFG-P03 = Tidak"
        timestamptz signed_at
    }
    BANK_ACCOUNT ||--o{ BANK_STATEMENT : "rekening koran"
    BANK_STATEMENT_LINE ||--o{ BANK_RECON_MATCH : dicocokkan
    BANK_STATEMENT ||--|{ BANK_STATEMENT_LINE : berisi
    BANK_ACCOUNT ||--o{ BANK_RECONCILIATION : "rekonsiliasi per periode"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `BANK_ACCOUNT` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `BANK_ACCOUNT` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `BANK_ACCOUNT` |
| `MODE_OF_PAYMENT_ACCOUNT` | [master-data](../master-data/data.md) | `BANK_ACCOUNT` |
| `VOUCHER_LINE` | [voucher](../voucher/data.md) | `BANK_ACCOUNT` |
| `GL_ENTRY` | [voucher](../voucher/data.md) | `BANK_RECON_MATCH` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-021 | Setiap voucher dan POSTING_BATCH seimbang **per project**: untuk setiap nilai `project`, Σ debit = Σ kredit. Selisih antar-project hanya melalui akun `system_role = INTER_PROJECT`, yang saldonya nol per Company per periode. | Validasi di transaksi posting (ACC-VAL-034); cek saldo INTER_PROJECT pada checklist tutup periode. |
| DR-023 | Baris ke akun bertipe BANK wajib mengisi `bank_account_id` milik Company yang sama, dan `project` harus termasuk project yang ditugaskan ke PT tersebut pada `posting_date`. | Composite FK `(company_id, bank_account_id)` + validasi service (ACC-VAL-035). |
| DR-025 | BANK_RECONCILIATION hanya dapat berstatus SIGNED bila tidak ada BANK_STATEMENT_LINE UNMATCHED pada periode itu, tidak ada baris GL bank tanpa project, dan (bila SOD-09 aktif) `signed_by ≠ prepared_by`. | Validasi service saat tanda tangan (ACC-VAL-038, ACC-VAL-013). |
| DR-028 | COMPANY_DEFAULT_ACCOUNT: satu baris per (`company_id`, `account_role`); akun milik Company yang sama, `is_group = false`, berstatus ACTIVE, dan memenuhi syarat akun peran (§5.2.1). `DEFAULT_BANK` harus akun yang terhubung ke BANK_ACCOUNT milik Company tersebut. | Unique index + composite FK `(company_id, account_id)` + validasi service saat simpan. |
| DR-030 | **Rekening koran tidak dimuat dua kali** (struktur **Usulan**). UK parsial BANK_STATEMENT `(bank_account_id, content_hash) WHERE status = ACTIVE` dan BANK_STATEMENT_LINE `(bank_account_id, line_fingerprint, occurrence_no) WHERE is_active`. Rekening di setiap baris harus sama dengan rekening di kepalanya, dan `is_active` bawaannya true. REVERSED wajib beralasan. Untuk setiap impor, `opening_balance` + seluruh baris file, termasuk yang dilewati, = `closing_balance`. Celah tanggal dihitung dari saldo antar-impor, tidak disimpan. Status REVERSED hanya bila tidak ada BANK_RECON_MATCH aktif, `created_voucher_id`, atau periode SIGNED pada barisnya. | UK parsial + FK gabungan `(bank_account_id, statement_id)` + CHECK + validasi service. |
| DR-031 | **Kelompok pencocokan bank** (struktur **Usulan**). Satu baris rekening koran, dan satu baris GL, hanya boleh berada di satu `match_group_id` yang aktif. Pasangan aktif yang sama tidak boleh ganda. Dalam satu kelompok, salah satu sisi berisi tepat satu baris, dan jumlah nilai kedua sisi sama. | Exclusion constraint parsial `(statement_line_id, match_group_id)` dan `(gl_entry_id, match_group_id)` + UK parsial `WHERE is_active`; jumlah dan bentuk kelompok diperiksa service (ACC-VAL-047). |
| DR-038 | **Pengaturan yang melonggarkan pemeriksaan keuangan dijaga** (DOC-25 K93; nama kunci **Usulan**). CFG-P01, P02, P03, P05, P06, P08 dan CFG-B07, B08, B09, B13 memakai `requires_second_approval = true`. CFG-P04 tidak dijaga, karena hanya peringatan. CFG-P terendah di tingkat grup dan CFG-B di tingkat PT. Tanpa nilai yang berlaku, sistem memakai nilai bawaan di SETTING_DEFINITION, sehingga pemisahan tugas menyala sejak awal. | CHECK pengelola (DR-033) dan penyetuju bukan pengaju (DR-032); kewajiban orang kedua diperiksa service (OPS-VAL-074, ACC-VAL-013). |
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
