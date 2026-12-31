# Data: Penjualan (M15)

> **Setelah go-live (DOC-25 K35).** Enam tabel di halaman ini tetap dibuat lewat migrasi sebagai wadah dan **dibiarkan kosong**. Strukturnya tidak berubah, karena faktur, jadwal bayar, dan pembayaran punya kunci asing opsional ke sini. Hanya `DELIVERY_NOTE` yang bisa terisi lebih awal, lewat transfer antar-PT.

Tabel untuk M15: penawaran, pesanan, dan surat jalan beserta barisnya. Faktur, baris pajak, dan jadwal bayar ada di [faktur-pembayaran](../faktur-pembayaran/data.md). Retur bukan tabel sendiri: dokumen itu adalah `DELIVERY_NOTE` dengan `is_return = true`.

Persetujuan disimpan di modul workflow (`WORKFLOW_*`, DOC-06 §5.4A), bukan di dokumen ini. Yang bisa berubah: status dan hasil cek SO ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)). `DELIVERY_NOTE` dipakai lebih awal oleh transfer antar-PT ([terbuka 6](terbuka.md#2-ketergantungan-antar-milestone)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Penawaran dan pesanan

```mermaid
erDiagram
    QUOTATION {
        uuid quotation_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK "NUMBERING_SERIES"
        string document_number UK "unik per company"
        date posting_date
        date valid_till
        uuid customer_id FK
        string prospect_name "calon pelanggan tanpa master, opsional"
        uuid price_list_id FK
        string currency_code FK
        uuid tax_template_id FK
        uuid payment_terms_template_id FK
        uuid sales_person_id FK
        uuid territory_id FK
        decimal total_qty
        decimal net_total
        decimal total_taxes_and_charges
        decimal grand_total
        decimal rounding_adjustment
        string status "DRAFT|SUBMITTED|CANCELLED"
        string quotation_status "OPEN|PARTIALLY_ORDERED|ORDERED|LOST|EXPIRED, turunan"
        text lost_reason
        uuid amended_from FK "QUOTATION asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    QUOTATION_ITEM {
        uuid quotation_item_id PK
        uuid company_id FK "salinan header"
        uuid quotation_id FK
        int line_no
        uuid item_id FK
        string item_name "salinan saat transaksi"
        uuid uom_id FK
        decimal conversion_factor "ke stock_uom"
        decimal qty
        decimal stock_qty "qty x conversion_factor"
        decimal price_list_rate
        decimal discount_percentage
        decimal rate
        decimal amount
        uuid item_tax_template_id FK
        uuid pricing_rule_id FK "aturan yang diterapkan"
        uuid warehouse_id FK "opsional, FK komposit company"
        decimal ordered_qty "turunan"
    }
    SALES_ORDER {
        uuid sales_order_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        date delivery_date
        uuid customer_id FK
        string customer_po_no "nomor PO pelanggan"
        uuid price_list_id FK
        string currency_code FK
        uuid tax_template_id FK
        uuid payment_terms_template_id FK
        uuid sales_person_id FK
        uuid territory_id FK
        uuid warehouse_id FK "gudang default baris, FK komposit"
        uuid shipping_address_id FK "ADDRESS"
        decimal total_qty
        decimal net_total
        decimal total_taxes_and_charges
        decimal grand_total
        decimal rounding_adjustment
        decimal advance_paid "turunan dari PAYMENT_ENTRY_REFERENCE"
        string status "DRAFT|SUBMITTED|CANCELLED"
        string order_status "TO_DELIVER_AND_BILL|TO_BILL|TO_DELIVER|COMPLETED|ON_HOLD|CLOSED"
        decimal per_delivered "turunan, persen"
        decimal per_billed "turunan, persen"
        string credit_check_result "PASSED|WARNED|BYPASSED|BLOCKED"
        uuid amended_from FK "SALES_ORDER asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    SALES_ORDER_ITEM {
        uuid sales_order_item_id PK
        uuid company_id FK
        uuid sales_order_id FK
        int line_no
        uuid quotation_item_id FK "baris sumber"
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
        uuid pricing_rule_id FK
        uuid warehouse_id FK "FK komposit company"
        date delivery_date
        decimal delivered_qty "turunan"
        decimal billed_amount "turunan"
        decimal returned_qty "turunan"
    }
    QUOTATION |o--o{ SALES_ORDER : "menjadi"
    QUOTATION ||--|{ QUOTATION_ITEM : berisi
    QUOTATION |o--o{ QUOTATION : "amend dari"
    SALES_ORDER ||--|{ SALES_ORDER_ITEM : berisi
    SALES_ORDER |o--o{ SALES_ORDER : "amend dari"
    QUOTATION_ITEM |o--o{ SALES_ORDER_ITEM : "sumber baris"
```

## Pengiriman

```mermaid
erDiagram
    DELIVERY_NOTE {
        uuid delivery_note_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        time posting_time
        uuid customer_id FK
        uuid shipping_address_id FK "ADDRESS"
        uuid price_list_id FK
        string currency_code FK
        uuid tax_template_id FK
        uuid warehouse_id FK "gudang default baris"
        boolean is_return
        uuid return_against FK "DELIVERY_NOTE asal retur"
        uuid counterparty_company_id FK "COMPANY tujuan, antar-PT"
        uuid inter_company_ref_id FK "PURCHASE_RECEIPT pasangan di PT tujuan, D-OPS-09"
        decimal total_qty
        decimal net_total
        decimal grand_total
        string status "DRAFT|SUBMITTED|CANCELLED"
        string delivery_status "TO_BILL|COMPLETED|RETURN_ISSUED|CLOSED, turunan"
        decimal per_billed "turunan"
        decimal per_returned "turunan"
        int posting_version "naik saat repost GL"
        uuid voucher_id FK "VOUCHER HPP dan persediaan"
        uuid integration_message_id FK "INTEGRATION_MESSAGE FD-17"
        uuid amended_from FK "DELIVERY_NOTE asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    DELIVERY_NOTE_ITEM {
        uuid delivery_note_item_id PK
        uuid company_id FK
        uuid delivery_note_id FK
        int line_no
        uuid sales_order_item_id FK "baris SO sumber"
        uuid item_id FK
        string item_name
        uuid uom_id FK
        decimal conversion_factor
        decimal qty "negatif bila retur"
        decimal stock_qty
        decimal rate "harga jual"
        decimal amount
        uuid warehouse_id FK "gudang sumber, FK komposit company"
        uuid batch_id FK "wajib bila has_batch_no"
        uuid serial_no_id FK "wajib bila has_serial_no, qty 1"
        decimal incoming_rate "nilai pokok per stock_qty dari SLE, turunan"
        uuid account_id FK "akun HPP, default 5120, FK komposit"
        uuid cost_center_id FK
        uuid return_against_item_id FK "DELIVERY_NOTE_ITEM asal retur"
        decimal billed_qty "turunan"
        decimal returned_qty "turunan"
    }
    DELIVERY_NOTE ||--|{ DELIVERY_NOTE_ITEM : berisi
    DELIVERY_NOTE |o--o{ DELIVERY_NOTE : "retur atau amend dari"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `QUOTATION`, `SALES_ORDER`, `DELIVERY_NOTE` |
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `DELIVERY_NOTE_ITEM` |
| `COST_CENTER` | [akun-dimensi](../akun-dimensi/data.md) | `DELIVERY_NOTE_ITEM` |
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `DELIVERY_NOTE`, `SALES_ORDER` |
| `DOCUMENT_TAX_LINE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `QUOTATION`, `SALES_ORDER` |
| `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `SALES_ORDER` |
| `SALES_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `SALES_ORDER_ITEM`, `DELIVERY_NOTE_ITEM` |
| `PAYMENT_ENTRY_REFERENCE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `SALES_ORDER` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `QUOTATION`, `SALES_ORDER`, `DELIVERY_NOTE` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `DELIVERY_NOTE` |
| `CUSTOMER` | [master-data](../master-data/data.md) | `QUOTATION`, `SALES_ORDER`, `DELIVERY_NOTE` |
| `ITEM` | [master-data](../master-data/data.md) | `QUOTATION_ITEM`, `SALES_ORDER_ITEM`, `DELIVERY_NOTE_ITEM` |
| `UOM` | [master-data](../master-data/data.md) | `QUOTATION_ITEM` |
| `PRICE_LIST` | [master-data](../master-data/data.md) | `SALES_ORDER` |
| `SALES_PERSON` | [master-data](../master-data/data.md) | `SALES_ORDER` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `SALES_ORDER_ITEM`, `DELIVERY_NOTE_ITEM` |
| `PRICING_RULE` | [master-data](../master-data/data.md) | `SALES_ORDER_ITEM` |
| `BATCH` | [master-data](../master-data/data.md) | `DELIVERY_NOTE_ITEM` |
| `SERIAL_NO` | [master-data](../master-data/data.md) | `DELIVERY_NOTE_ITEM` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `SALES_ORDER`, `QUOTATION`, `DELIVERY_NOTE` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `DELIVERY_NOTE` |
| `WORKFLOW_INSTANCE` | [voucher](../voucher/data.md) | `SALES_ORDER` (WFT-06, setelah go-live) |
| `STOCK_LEDGER_ENTRY` | [stok](../stok/data.md) | `DELIVERY_NOTE` |
| `VOUCHER` | [voucher](../voucher/data.md) | `DELIVERY_NOTE` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |
| DR-OPS-003 | `company_id` baris = `company_id` header. | FK komposit `(company_id, <header>_id)` dari baris ke header. |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. Baris baru juga tidak dapat ditambahkan ke dokumen di luar DRAFT (DOC-25 K98), jadi layanan menyimpan kepala sebagai DRAFT, menulis barisnya, lalu mengubah status dalam satu transaksi. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. |
| DR-OPS-007 | `document_number` unik per PT, bukan per seri (DOC-25 K98), karena dokumen dicari lewat nomornya, dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. |
| DR-OPS-008 | Per baris: `qty > 0` (negatif hanya pada dokumen `is_return`, dan pada **baris potongan** di tagihan kontraktor ke akun uang muka 1161 atau retensi 2165, DOC-25 K84), `conversion_factor > 0`, `stock_qty = qty × conversion_factor`, `amount = qty × rate` setelah pembulatan RP-002. | CHECK constraint + library pembulatan bersama. |
| DR-OPS-022 | Referensi baris hilir ke hulu (QI→SOI, SOI→DNI, DNI/SOI→SII, MRI→POI, POI→PRI, PRI/POI→PII): PT, pihak, dan item sama; kumulatif qty/nilai hilir SUBMITTED ≤ qty/nilai hulu × (1 + toleransi CFG-PU04 atau CFG-SL). Kolom turunan hulu diperbarui saat submit/cancel hilir. | Lock baris hulu `FOR UPDATE` saat submit hilir + validasi service. |
| DR-OPS-023 | Pasangan antar-PT: DN ↔ PR dan SI ↔ PI saling menunjuk lewat `inter_company_ref_id`; `counterparty_company_id` sisi asal = PT sisi tujuan dan sebaliknya, = `represents_company_id` pihak internal; item, qty, dan nilai (harga pokok untuk DN ↔ PR) sama. GL memakai 1130/2140 berpasangan (DR-027). Pembatalan satu sisi membatalkan pasangannya; pasangan gagal dibuat → posting sisi asal dibatalkan. Di baseline hanya DN ↔ PR (transfer antar-PT, FD-38) yang dipakai; SI ↔ PI menunggu FR-SL-015 (P2). | Dibuat dan diposting dalam satu transaksi; CHECK `counterparty_company_id <> company_id`. |
| DR-OPS-024 | Retur (`is_return = true`): `return_against` wajib, PT dan pihak sama, qty negatif, kumulatif retur ≤ qty asal − retur sebelumnya; valuasi retur penjualan memakai `incoming_rate` DN asal. | Validasi service + kolom turunan `returned_qty`. |
| DR-OPS-029 | Cek batas kredit saat submit SO (dan SI bila `bypass_credit_limit_check_at_sales_order`): piutang terbuka + SO belum ditagih + dokumen ini ≤ `credit_limit` PT; hasil `WARNED`/`BLOCKED` sesuai CFG-SL03; bypass memerlukan persetujuan lewat modul workflow (WFT-06). | Validasi service; hasil disimpan di `credit_check_result`. |
| DR-OPS-035 | `reserved_qty`, `ordered_qty`, `requested_qty` di STOCK_BALANCE diperbarui saat submit/cancel/close SO, PO, MR dan saat dokumen hilir mengurangi sisa terbuka. | Dalam transaksi yang sama dengan perubahan status dokumen. |
| DR-OPS-036 | Pihak internal (`represents_company_id`) tidak boleh mewakili PT pemilik dokumen; dokumen dengan pihak internal wajib membentuk pasangan antar-PT. Di baseline hanya pasangan DN ↔ PR lewat transfer antar-PT (FD-38); SO dan SI ke pihak internal menunggu FR-SL-015 (P2). | CHECK saat submit. |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
