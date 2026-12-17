# Data: Faktur dan pembayaran (M14, M15)

Tabel yang dibuat di sini: faktur penjualan, faktur pembelian, baris pajak, jadwal bayar, dan pembayaran beserta alokasinya. Baris pajak dan jadwal bayar juga dipakai pesanan di [penjualan](../penjualan/data.md) dan [pembelian](../pembelian/data.md), jadi dibuat di milestone yang jalan lebih dulu ([terbuka 6](terbuka.md#2-ketergantungan-antar-milestone)).

Yang bisa berubah: kolom verifikasi di `PURCHASE_INVOICE`, pemilik lampiran, dan keunikan nomor faktur pemasok ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)); akun uang muka ([terbuka 8](terbuka.md#3-pertentangan-antar-dokumen)); kolom untuk selisih pelunasan ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)). `PROGRESS_OPNAME` dan `DISBURSEMENT_VOUCHER` di tabel hubungan milik [spk-pengeluaran](../spk-pengeluaran/data.md) (M17) dan belum ada saat modul ini dibangun.

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Faktur

```mermaid
erDiagram
    SALES_INVOICE {
        uuid sales_invoice_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        date due_date "turunan dari PAYMENT_SCHEDULE terakhir"
        uuid customer_id FK
        uuid account_id FK "akun piutang debit_to, default 1120, FK komposit"
        uuid price_list_id FK
        string currency_code FK
        uuid tax_template_id FK
        uuid payment_terms_template_id FK
        uuid sales_person_id FK
        boolean is_return "nota kredit"
        uuid return_against FK "SALES_INVOICE asal"
        uuid counterparty_company_id FK "COMPANY lawan, antar-PT"
        uuid inter_company_ref_id FK "PURCHASE_INVOICE pasangan di PT lawan"
        string tax_invoice_number "nomor faktur pajak, cadangan modul pajak"
        decimal net_total
        decimal total_taxes_and_charges
        decimal grand_total
        decimal rounding_adjustment
        decimal outstanding_amount "turunan"
        string status "DRAFT|SUBMITTED|CANCELLED"
        string payment_status "UNPAID|PARTLY_PAID|PAID|OVERDUE|CREDIT_NOTE_ISSUED, turunan"
        int posting_version
        uuid voucher_id FK "VOUCHER piutang dan pendapatan"
        uuid integration_message_id FK "diisi bila dikirim lewat FD-17"
        uuid amended_from FK "SALES_INVOICE asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    SALES_INVOICE_ITEM {
        uuid sales_invoice_item_id PK
        uuid company_id FK
        uuid sales_invoice_id FK
        int line_no
        uuid sales_order_item_id FK "baris SO sumber"
        uuid delivery_note_item_id FK "baris DN sumber"
        uuid item_id FK
        string item_name
        uuid uom_id FK
        decimal conversion_factor
        decimal qty
        decimal stock_qty
        decimal price_list_rate
        decimal discount_percentage
        decimal rate
        decimal amount
        uuid item_tax_template_id FK
        uuid warehouse_id FK "informasi, FK komposit"
        uuid account_id FK "akun pendapatan 4130 atau 4110, FK komposit"
        uuid cost_center_id FK
    }
    PURCHASE_INVOICE {
        uuid purchase_invoice_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        time posting_time "dipakai bila update_stock"
        string bill_no "nomor faktur pemasok, UK supplier_id + bill_no"
        date bill_date
        date due_date
        uuid supplier_id FK "wajib kecuali belanja langsung tanpa pemasok terdaftar"
        string supplier_name_free "nama toko untuk belanja langsung"
        uuid account_id FK "akun utang credit_to: 2110 atau 2160 utang karyawan, FK komposit"
        string currency_code FK
        uuid tax_template_id FK
        uuid payment_terms_template_id FK
        boolean update_stock "PI sekaligus menerima stok"
        boolean is_direct_purchase "belanja langsung tanpa PO dan PR"
        boolean paid_by_employee "ditalangi karyawan, reimbursement"
        uuid payee_user_id FK "APP_USER karyawan penalang, bila terdaftar"
        string payee_name "nama karyawan atau penerima reimbursement"
        boolean is_paid "dibayar tunai saat itu"
        uuid mode_of_payment_id FK
        uuid bank_account_id FK "rekening PT bila is_paid, FK komposit"
        decimal paid_amount
        uuid warehouse_id FK "gudang default bila update_stock"
        boolean is_return "nota debit"
        uuid return_against FK "PURCHASE_INVOICE asal"
        uuid counterparty_company_id FK "COMPANY lawan, antar-PT"
        uuid inter_company_ref_id FK "SALES_INVOICE pasangan di PT lawan"
        decimal net_total
        decimal total_taxes_and_charges
        decimal grand_total
        decimal rounding_adjustment
        decimal outstanding_amount "turunan"
        string status "DRAFT|SUBMITTED|CANCELLED"
        string payment_status "UNPAID|PARTLY_PAID|PAID|OVERDUE|DEBIT_NOTE_ISSUED, turunan"
        int posting_version
        uuid voucher_id FK "VOUCHER utang dan beban atau persediaan"
        uuid integration_message_id FK
        uuid amended_from FK "PURCHASE_INVOICE asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    PURCHASE_INVOICE_ITEM {
        uuid purchase_invoice_item_id PK
        uuid company_id FK
        uuid purchase_invoice_id FK
        int line_no
        uuid purchase_order_item_id FK "baris PO sumber"
        uuid purchase_receipt_item_id FK "baris PR sumber"
        uuid item_id FK
        string item_name
        uuid uom_id FK
        decimal conversion_factor
        decimal qty
        decimal stock_qty
        decimal rate
        decimal amount
        decimal valuation_rate "bila update_stock"
        uuid item_tax_template_id FK
        uuid warehouse_id FK "wajib bila update_stock dan STOCK"
        uuid batch_id FK
        uuid serial_no_id FK
        uuid account_id FK "2150, 2155, 1150, atau beban, FK komposit"
        uuid cost_center_id FK
    }
    DOCUMENT_TAX_LINE {
        uuid document_tax_line_id PK
        uuid company_id FK
        string document_type "QUOTATION|SALES_ORDER|SALES_INVOICE|SUPPLIER_QUOTATION|PURCHASE_ORDER|PURCHASE_RECEIPT|PURCHASE_INVOICE"
        uuid document_id "polimorfik"
        int line_no
        uuid tax_template_line_id FK "baris template asal"
        string tax_type "PPN|PPH|LAINNYA"
        string charge_type "ON_NET_TOTAL|ON_PREVIOUS_ROW_TOTAL|ACTUAL"
        uuid account_id FK "akun pajak PT dokumen, 2130 atau 1140, FK komposit"
        decimal rate
        decimal tax_base_amount "DPP"
        decimal tax_amount
        decimal total "running total"
        boolean included_in_price
        string add_deduct "ADD|DEDUCT"
        uuid cost_center_id FK
        jsonb item_wise_tax_detail "rincian per baris barang"
    }
    SALES_INVOICE |o--o| PURCHASE_INVOICE : "pasangan antar-PT"
    SALES_INVOICE ||--|{ SALES_INVOICE_ITEM : berisi
    SALES_INVOICE |o--o{ SALES_INVOICE : "retur atau amend dari"
    PURCHASE_INVOICE ||--|{ PURCHASE_INVOICE_ITEM : berisi
    PURCHASE_INVOICE |o--o{ PURCHASE_INVOICE : "retur atau amend dari"
    SALES_INVOICE ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
    PURCHASE_INVOICE ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
```

## Pembayaran

```mermaid
erDiagram
    PAYMENT_ENTRY {
        uuid payment_entry_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        string payment_type "RECEIVE|PAY|INTERNAL_TRANSFER"
        string party_type "CUSTOMER|SUPPLIER|EMPLOYEE"
        uuid customer_id FK
        uuid supplier_id FK
        uuid payee_user_id FK "APP_USER karyawan, reimbursement"
        string payee_name
        uuid account_id FK "akun pihak: piutang, utang, atau 2160 utang karyawan"
        uuid mode_of_payment_id FK
        uuid bank_account_id FK "rekening PT, FK komposit, ACC-VAL-035"
        decimal paid_amount
        decimal total_allocated_amount "turunan"
        decimal unallocated_amount "menjadi uang muka 2120 atau 1160"
        string reference_no "nomor transfer atau cek"
        date reference_date
        string status "DRAFT|SUBMITTED|CANCELLED"
        int posting_version
        uuid voucher_id FK "VOUCHER kas atau bank"
        uuid integration_message_id FK
        uuid amended_from FK "PAYMENT_ENTRY asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
        uuid verified_by FK "Accounting; wajib untuk PAY tanpa PI terverifikasi (R-33.7)"
        timestamptz verified_at
    }
    PAYMENT_ENTRY_REFERENCE {
        uuid payment_entry_reference_id PK
        uuid company_id FK
        uuid payment_entry_id FK
        string reference_type "SALES_INVOICE|PURCHASE_INVOICE|SALES_ORDER|PURCHASE_ORDER"
        uuid sales_invoice_id FK
        uuid purchase_invoice_id FK
        uuid sales_order_id FK "uang muka"
        uuid purchase_order_id FK "uang muka"
        uuid payment_schedule_id FK "termin yang dilunasi, opsional"
        decimal total_amount "salinan grand_total referensi"
        decimal outstanding_amount "sebelum alokasi"
        decimal allocated_amount "lebih dari 0"
    }
    PAYMENT_SCHEDULE {
        uuid payment_schedule_id PK
        uuid company_id FK
        string parent_type "SALES_ORDER|SALES_INVOICE|PURCHASE_ORDER|PURCHASE_INVOICE"
        uuid sales_order_id FK
        uuid sales_invoice_id FK
        uuid purchase_order_id FK
        uuid purchase_invoice_id FK
        uuid payment_terms_line_id FK "termin asal"
        int line_no
        date due_date
        decimal invoice_portion
        decimal payment_amount
        decimal paid_amount "turunan"
        decimal outstanding "turunan"
    }
    PAYMENT_ENTRY ||--o{ PAYMENT_ENTRY_REFERENCE : alokasi
    PAYMENT_SCHEDULE |o--o{ PAYMENT_ENTRY_REFERENCE : termin
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `SALES_INVOICE`, `SALES_INVOICE_ITEM`, `PURCHASE_INVOICE`, `PURCHASE_INVOICE_ITEM`, `PAYMENT_ENTRY`, `DOCUMENT_TAX_LINE` |
| `COST_CENTER` | [akun-dimensi](../akun-dimensi/data.md) | `SALES_INVOICE_ITEM` |
| `BANK_ACCOUNT` | [bank](../bank/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `APP_USER` | [fondasi](../fondasi/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `SALES_INVOICE` |
| `CUSTOMER` | [master-data](../master-data/data.md) | `SALES_INVOICE`, `PAYMENT_ENTRY` |
| `ITEM` | [master-data](../master-data/data.md) | `SALES_INVOICE_ITEM`, `PURCHASE_INVOICE_ITEM` |
| `SUPPLIER` | [master-data](../master-data/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `MODE_OF_PAYMENT` | [master-data](../master-data/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `PURCHASE_INVOICE_ITEM` |
| `BATCH` | [master-data](../master-data/data.md) | `PURCHASE_INVOICE_ITEM` |
| `PAYMENT_TERMS_LINE` | [master-data](../master-data/data.md) | `PAYMENT_SCHEDULE` |
| `TAX_TEMPLATE_LINE` | [master-data](../master-data/data.md) | `DOCUMENT_TAX_LINE` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `PURCHASE_INVOICE` |
| `PURCHASE_ORDER` | [pembelian](../pembelian/data.md) | `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE`, `PAYMENT_ENTRY_REFERENCE` |
| `PURCHASE_ORDER_ITEM` | [pembelian](../pembelian/data.md) | `PURCHASE_INVOICE_ITEM` |
| `PURCHASE_RECEIPT_ITEM` | [pembelian](../pembelian/data.md) | `PURCHASE_INVOICE_ITEM` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `SALES_INVOICE` |
| `SALES_ORDER` | [penjualan](../penjualan/data.md) | `SALES_INVOICE`, `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE`, `PAYMENT_ENTRY_REFERENCE` |
| `QUOTATION` | [penjualan](../penjualan/data.md) | `DOCUMENT_TAX_LINE` |
| `SALES_ORDER_ITEM` | [penjualan](../penjualan/data.md) | `SALES_INVOICE_ITEM` |
| `DELIVERY_NOTE_ITEM` | [penjualan](../penjualan/data.md) | `SALES_INVOICE_ITEM` |
| `STOCK_LEDGER_ENTRY` | [stok](../stok/data.md) | `PURCHASE_INVOICE` |
| `VOUCHER` | [voucher](../voucher/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `PROGRESS_OPNAME` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `PURCHASE_INVOICE` |
| `DISBURSEMENT_VOUCHER` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |
| DR-OPS-003 | `company_id` baris = `company_id` header. | FK komposit `(company_id, <header>_id)` dari baris ke header. |
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. |
| DR-OPS-007 | `document_number` unik per `(company_id, series_id)` dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. |
| DR-OPS-021 | VOUCHER dari dokumen operasional: satu PT, `project` dari header di setiap baris, seimbang per project (transfer antar-project lewat INTER_PROJECT). | Validasi posting Accounting (ACC-VAL-034). |
| DR-OPS-022 | Referensi baris hilir ke hulu (QI→SOI, SOI→DNI, DNI/SOI→SII, MRI→POI, POI→PRI, PRI/POI→PII): PT, pihak, dan item sama; kumulatif qty/nilai hilir SUBMITTED ≤ qty/nilai hulu × (1 + toleransi CFG-PU04 atau CFG-SL). Kolom turunan hulu diperbarui saat submit/cancel hilir. | Lock baris hulu `FOR UPDATE` saat submit hilir + validasi service. |
| DR-OPS-026 | Alokasi Payment Entry: tepat satu FK referensi terisi; `0 < allocated_amount ≤ outstanding_amount`; Σ alokasi ≤ `paid_amount`; referensi PT dan pihak sama; `bank_account_id` milik PT dan project terdaftar sebagai pemakai rekening. | CHECK + lock baris faktur `FOR UPDATE` + ACC-VAL-035/039. |
| DR-OPS-027 | Σ `PAYMENT_TERMS_LINE.invoice_portion` = 100 per template; Σ `PAYMENT_SCHEDULE.payment_amount` = `grand_total` dan Σ `invoice_portion` = 100 per dokumen. | Validasi service saat simpan. |
| DR-OPS-028 | Belanja langsung: `update_stock = true` → baris STOCK wajib `warehouse_id` dan PI membentuk SLE (CFG-PU03 tidak berlaku); `is_direct_purchase = true` → tanpa `purchase_order_item_id`/`purchase_receipt_item_id`; `paid_by_employee = true` → `payee_user_id` atau `payee_name` wajib dan `account_id` = **2160** Utang penggantian karyawan (bukan 2110); `is_paid = true` → `mode_of_payment_id`, `bank_account_id` (atau akun kas kecil **1111** PT), `paid_amount = grand_total`. `paid_by_employee` dan `is_paid` tidak boleh keduanya true. | CHECK + validasi service. |
| DR-OPS-031 | Kolom pihak eksplisit: tepat satu kolom pihak terisi sesuai `party_type` (PARTY_ACCOUNT, PARTY_BANK_ACCOUNT, PAYMENT_ENTRY); tepat satu `address_id`/`contact_id` di PARTY_ADDRESS_LINK. | CHECK `num_nonnulls(...) = 1`. |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
