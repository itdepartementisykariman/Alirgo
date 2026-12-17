# Data: Pembelian (M14)

Tabel yang dibuat di M14: permintaan (`MATERIAL_REQUEST`), penawaran, pesanan, penerimaan, dan langkah persetujuannya. Belanja langsung tidak punya tabel sendiri. Dokumen itu adalah `PURCHASE_INVOICE` dengan `is_direct_purchase = true`, di [faktur-pembayaran](../faktur-pembayaran/data.md).

`DOCUMENT_APPROVAL` **jangan dibuat**: digantikan modul workflow ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)). Yang bisa berubah: nilai `material_request_type` ([terbuka 12](terbuka.md#3-pertentangan-antar-dokumen)). Kolom status kirim PO dan kota pada harga belum ada ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Permintaan dan penawaran

```mermaid
erDiagram
    MATERIAL_REQUEST {
        uuid material_request_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        date schedule_date "tanggal dibutuhkan"
        string material_request_type "PURCHASE|TRANSFER|ISSUE"
        uuid warehouse_id FK "gudang tujuan default"
        boolean is_auto_reorder "dibuat dari ITEM_REORDER"
        decimal estimated_total "perkiraan nilai, bukan ambang approval"
        string status "DRAFT|SUBMITTED|CANCELLED"
        string approval_status "NOT_REQUIRED|PENDING|APPROVED|REJECTED"
        string fulfilment_status "PENDING|PARTIALLY_ORDERED|ORDERED|TRANSFERRED|ISSUED|STOPPED"
        decimal per_ordered "turunan"
        decimal per_received "turunan"
        uuid amended_from FK "MATERIAL_REQUEST asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    MATERIAL_REQUEST_ITEM {
        uuid material_request_item_id PK
        uuid company_id FK
        uuid material_request_id FK
        int line_no
        uuid item_id FK
        string item_name
        uuid uom_id FK
        decimal conversion_factor
        decimal qty
        decimal stock_qty
        decimal rate "perkiraan harga"
        decimal amount
        uuid warehouse_id FK "gudang tujuan, FK komposit"
        date schedule_date
        uuid item_reorder_id FK "sumber otomatis, opsional"
        decimal ordered_qty "turunan"
        decimal received_qty "turunan"
    }
    SUPPLIER_QUOTATION {
        uuid supplier_quotation_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        date valid_till
        uuid supplier_id FK
        string supplier_reference_no
        uuid price_list_id FK
        string currency_code FK
        uuid tax_template_id FK
        decimal net_total
        decimal total_taxes_and_charges
        decimal grand_total
        string status "DRAFT|SUBMITTED|CANCELLED"
        string quotation_status "OPEN|ORDERED|EXPIRED|REJECTED, turunan"
        uuid amended_from FK "SUPPLIER_QUOTATION asal"
        uuid created_by FK
        uuid submitted_by FK
    }
    SUPPLIER_QUOTATION_ITEM {
        uuid supplier_quotation_item_id PK
        uuid company_id FK
        uuid supplier_quotation_id FK
        int line_no
        uuid material_request_item_id FK "baris sumber"
        uuid item_id FK
        uuid uom_id FK
        decimal conversion_factor
        decimal qty
        decimal stock_qty
        decimal rate
        decimal amount
        int lead_time_days
        uuid item_tax_template_id FK
        uuid warehouse_id FK
    }
    MATERIAL_REQUEST ||--|{ MATERIAL_REQUEST_ITEM : berisi
    MATERIAL_REQUEST |o--o{ MATERIAL_REQUEST : "amend dari"
    SUPPLIER_QUOTATION ||--|{ SUPPLIER_QUOTATION_ITEM : berisi
    MATERIAL_REQUEST_ITEM |o--o{ SUPPLIER_QUOTATION_ITEM : "sumber baris"
```

## Pesanan dan penerimaan

```mermaid
erDiagram
    PURCHASE_ORDER {
        uuid purchase_order_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        date schedule_date
        uuid supplier_id FK
        uuid price_list_id FK
        string currency_code FK
        uuid tax_template_id FK
        uuid payment_terms_template_id FK
        uuid warehouse_id FK "gudang terima default"
        uuid shipping_address_id FK "ADDRESS"
        decimal total_qty
        decimal net_total
        decimal total_taxes_and_charges
        decimal grand_total
        decimal rounding_adjustment
        decimal advance_paid "turunan"
        string status "DRAFT|SUBMITTED|CANCELLED"
        string approval_status "NOT_REQUIRED|PENDING|APPROVED|REJECTED"
        string order_status "TO_RECEIVE_AND_BILL|TO_BILL|TO_RECEIVE|COMPLETED|ON_HOLD|CLOSED"
        decimal per_received "turunan"
        decimal per_billed "turunan"
        uuid amended_from FK "PURCHASE_ORDER asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    PURCHASE_ORDER_ITEM {
        uuid purchase_order_item_id PK
        uuid company_id FK
        uuid purchase_order_id FK
        int line_no
        uuid material_request_item_id FK "baris MR sumber"
        uuid supplier_quotation_item_id FK "baris SQ sumber"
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
        uuid warehouse_id FK "FK komposit company"
        date schedule_date
        decimal received_qty "turunan"
        decimal billed_amount "turunan"
        decimal returned_qty "turunan"
    }
    PURCHASE_RECEIPT {
        uuid purchase_receipt_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        time posting_time
        uuid supplier_id FK
        string supplier_delivery_note "nomor surat jalan pemasok"
        string currency_code FK
        uuid tax_template_id FK
        uuid warehouse_id FK "gudang terima default"
        boolean is_return
        uuid return_against FK "PURCHASE_RECEIPT asal retur"
        uuid counterparty_company_id FK "COMPANY asal, antar-PT"
        uuid inter_company_ref_id FK "DELIVERY_NOTE pasangan di PT asal, D-OPS-09"
        decimal total_qty
        decimal net_total
        decimal grand_total
        string status "DRAFT|SUBMITTED|CANCELLED"
        string receipt_status "TO_BILL|COMPLETED|RETURN_ISSUED|CLOSED, turunan"
        decimal per_billed "turunan"
        decimal per_returned "turunan"
        int posting_version
        uuid voucher_id FK "VOUCHER persediaan dan 2150 atau 2155"
        uuid integration_message_id FK "INTEGRATION_MESSAGE FD-17"
        uuid amended_from FK "PURCHASE_RECEIPT asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    PURCHASE_RECEIPT_ITEM {
        uuid purchase_receipt_item_id PK
        uuid company_id FK
        uuid purchase_receipt_id FK
        int line_no
        uuid purchase_order_item_id FK "baris PO sumber"
        uuid item_id FK
        string item_name
        uuid uom_id FK
        decimal conversion_factor
        decimal received_qty "qty diterima fisik"
        decimal rejected_qty "P2"
        decimal qty "qty diterima baik, negatif bila retur"
        decimal stock_qty
        decimal rate
        decimal amount
        decimal valuation_rate "rate per stock_qty termasuk pajak tidak dapat dikreditkan"
        uuid warehouse_id FK "gudang terima, FK komposit company"
        uuid batch_id FK
        uuid serial_no_id FK
        uuid item_tax_template_id FK
        uuid cost_center_id FK
        uuid return_against_item_id FK "PURCHASE_RECEIPT_ITEM asal retur"
        decimal billed_amount "turunan"
        decimal returned_qty "turunan"
    }
    DOCUMENT_APPROVAL {
        uuid document_approval_id PK
        uuid company_id FK
        string document_type "MATERIAL_REQUEST|PURCHASE_ORDER|SALES_ORDER|PURCHASE_INVOICE|PAYMENT_ENTRY"
        uuid document_id "polimorfik"
        int step_no
        string rule_code "aturan approval yang berlaku"
        string approver_role_code "mis. purchase.approve"
        uuid approver_user_id FK "APP_USER yang ditugaskan atau memutuskan"
        string decision "PENDING|APPROVED|REJECTED|CANCELLED"
        text comment
        timestamptz requested_at
        timestamptz decided_at
    }
    PURCHASE_ORDER |o--o{ PURCHASE_RECEIPT : diterima
    PURCHASE_ORDER ||--|{ PURCHASE_ORDER_ITEM : berisi
    PURCHASE_ORDER |o--o{ PURCHASE_ORDER : "amend dari"
    PURCHASE_RECEIPT ||--|{ PURCHASE_RECEIPT_ITEM : berisi
    PURCHASE_RECEIPT |o--o{ PURCHASE_RECEIPT : "retur atau amend dari"
    PURCHASE_ORDER_ITEM |o--o{ PURCHASE_RECEIPT_ITEM : "sumber baris"
    PURCHASE_ORDER ||--o{ DOCUMENT_APPROVAL : "approval polimorfik"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `MATERIAL_REQUEST`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_RECEIPT` |
| `DOCUMENT_TAX_LINE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER` |
| `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER` |
| `PURCHASE_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER_ITEM`, `PURCHASE_RECEIPT_ITEM` |
| `PAYMENT_ENTRY_REFERENCE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `MATERIAL_REQUEST`, `SUPPLIER_QUOTATION`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT`, `DOCUMENT_APPROVAL` |
| `APP_USER` | [fondasi](../fondasi/data.md) | `DOCUMENT_APPROVAL` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `PURCHASE_RECEIPT` |
| `SUPPLIER` | [master-data](../master-data/data.md) | `PURCHASE_ORDER`, `SUPPLIER_QUOTATION`, `PURCHASE_RECEIPT` |
| `ITEM` | [master-data](../master-data/data.md) | `MATERIAL_REQUEST_ITEM`, `SUPPLIER_QUOTATION_ITEM`, `PURCHASE_ORDER_ITEM`, `PURCHASE_RECEIPT_ITEM` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `MATERIAL_REQUEST_ITEM`, `PURCHASE_ORDER_ITEM`, `PURCHASE_RECEIPT_ITEM` |
| `ITEM_REORDER` | [master-data](../master-data/data.md) | `MATERIAL_REQUEST_ITEM` |
| `BATCH` | [master-data](../master-data/data.md) | `PURCHASE_RECEIPT_ITEM` |
| `SERIAL_NO` | [master-data](../master-data/data.md) | `PURCHASE_RECEIPT_ITEM` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `MATERIAL_REQUEST`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `PURCHASE_RECEIPT` |
| `SALES_ORDER` | [penjualan](../penjualan/data.md) | `DOCUMENT_APPROVAL` |
| `STOCK_LEDGER_ENTRY` | [stok](../stok/data.md) | `PURCHASE_RECEIPT` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `MATERIAL_REQUEST` |
| `STOCK_ENTRY_ITEM` | [stok](../stok/data.md) | `MATERIAL_REQUEST_ITEM` |
| `VOUCHER` | [voucher](../voucher/data.md) | `PURCHASE_RECEIPT` |
| `SERVICE_CONTRACT` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `MATERIAL_REQUEST` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |
| DR-OPS-003 | `company_id` baris = `company_id` header. | FK komposit `(company_id, <header>_id)` dari baris ke header. |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. |
| DR-OPS-007 | `document_number` unik per `(company_id, series_id)` dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. |
| DR-OPS-008 | Per baris: `qty > 0` (negatif hanya pada dokumen `is_return`), `conversion_factor > 0`, `stock_qty = qty × conversion_factor`, `amount = qty × rate` setelah pembulatan RP-002. | CHECK constraint + library pembulatan bersama. |
| DR-OPS-022 | Referensi baris hilir ke hulu (QI→SOI, SOI→DNI, DNI/SOI→SII, MRI→POI, POI→PRI, PRI/POI→PII): PT, pihak, dan item sama; kumulatif qty/nilai hilir SUBMITTED ≤ qty/nilai hulu × (1 + toleransi CFG-PU04 atau CFG-SL). Kolom turunan hulu diperbarui saat submit/cancel hilir. | Lock baris hulu `FOR UPDATE` saat submit hilir + validasi service. |
| DR-OPS-023 | Pasangan antar-PT: DN ↔ PR dan SI ↔ PI saling menunjuk lewat `inter_company_ref_id`; `counterparty_company_id` sisi asal = PT sisi tujuan dan sebaliknya, = `represents_company_id` pihak internal; item, qty, dan nilai (harga pokok untuk DN ↔ PR) sama. GL memakai 1130/2140 berpasangan (DR-027). Pembatalan satu sisi membatalkan pasangannya; pasangan gagal dibuat → posting sisi asal dibatalkan. Di baseline hanya DN ↔ PR (transfer antar-PT, FD-38) yang dipakai; SI ↔ PI menunggu FR-SL-015 (P2). | Dibuat dan diposting dalam satu transaksi; CHECK `counterparty_company_id <> company_id`. |
| DR-OPS-024 | Retur (`is_return = true`): `return_against` wajib, PT dan pihak sama, qty negatif, kumulatif retur ≤ qty asal − retur sebelumnya; valuasi retur penjualan memakai `incoming_rate` DN asal. | Validasi service + kolom turunan `returned_qty`. |
| DR-OPS-028 | Belanja langsung: `update_stock = true` → baris STOCK wajib `warehouse_id` dan PI membentuk SLE (CFG-PU03 tidak berlaku); `is_direct_purchase = true` → tanpa `purchase_order_item_id`/`purchase_receipt_item_id`; `paid_by_employee = true` → `payee_user_id` atau `payee_name` wajib dan `account_id` = **2160** Utang penggantian karyawan (bukan 2110); `is_paid = true` → `mode_of_payment_id`, `bank_account_id` (atau akun kas kecil **1111** PT), `paid_amount = grand_total`. `paid_by_employee` dan `is_paid` tidak boleh keduanya true. | CHECK + validasi service. |
| DR-OPS-029 | Cek batas kredit saat submit SO (dan SI bila `bypass_credit_limit_check_at_sales_order`): piutang terbuka + SO belum ditagih + dokumen ini ≤ `credit_limit` PT; hasil `WARNED`/`BLOCKED` sesuai CFG-SL03; bypass memerlukan DOCUMENT_APPROVAL. | Validasi service; hasil disimpan di `credit_check_result`. |
| DR-OPS-035 | `reserved_qty`, `ordered_qty`, `requested_qty` di STOCK_BALANCE diperbarui saat submit/cancel/close SO, PO, MR dan saat dokumen hilir mengurangi sisa terbuka. | Dalam transaksi yang sama dengan perubahan status dokumen. |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
