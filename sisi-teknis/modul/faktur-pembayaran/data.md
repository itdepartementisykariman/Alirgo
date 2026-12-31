# Data: Faktur dan pembayaran (M14)

Tabel yang dibuat di sini: faktur penjualan, faktur pembelian, baris pajak, jadwal bayar, pembayaran beserta alokasinya, serta tarif pajak dan potongan PPh. Baris pajak dan jadwal bayar juga dipakai pesanan di [penjualan](../penjualan/data.md) dan [pembelian](../pembelian/data.md). Jadwal bayar, pembayaran, dan alokasinya juga dipakai [penjualan-unit](../penjualan-unit/data.md), jadi dibuat di milestone yang jalan lebih dulu ([terbuka 6](terbuka.md#2-ketergantungan-antar-milestone)).

Struktur tabel ini dikunci 15 Januari 2027 dan masih dapat dikoreksi Tech Lead (DOC-25 K98). Yang bisa berubah: kolom untuk selisih pelunasan dan kolom workflow yang belum tergambar ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)), dan rujukan untuk refund atas credit note ([terbuka 14](terbuka.md#4-yang-belum-ada-di-dokumen)). Ambil akun dari peran di `COMPANY_DEFAULT_ACCOUNT`; kode akun di ERD hanya petunjuk.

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
        boolean is_opening "saldo awal (DOC-25 K49)"
        boolean is_opening_summary "satu baris per pihak, tanpa rincian"
        string original_invoice_no "nomor faktur di sistem lama"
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
        string bill_no "nomor faktur pemasok, kunci unik di DR-OPS-058"
        date bill_date
        string tax_invoice_number "nomor faktur pajak pemasok; opsional (K75)"
        date tax_invoice_date "opsional; menentukan tarif PPN (K75)"
        date due_date
        uuid supplier_id FK "wajib kecuali belanja langsung tanpa pemasok terdaftar atau utang karyawan"
        string supplier_name_free "nama toko untuk belanja langsung"
        uuid account_id FK "akun utang credit_to: 2110, 2160 utang karyawan, atau 2165 retensi saldo awal, FK komposit"
        string currency_code FK
        uuid tax_template_id FK
        uuid payment_terms_template_id FK
        boolean update_stock "PI sekaligus menerima stok"
        boolean is_direct_purchase "belanja langsung tanpa PO dan PR"
        string expense_kind "GOODS|EXPENSE; kosong untuk faktur dari PO (DR-OPS-072)"
        string over_limit_reason "alasan nilai di atas batas PO atau estimasi, hanya untuk belanja langsung, boleh kosong (DR-OPS-064)"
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
        boolean is_opening "saldo awal (DOC-25 K49); nomor asli di bill_no"
        boolean is_opening_summary "satu baris per pihak, tanpa rincian"
        decimal opening_tax_amount "PPN di dalam sisa, untuk dasar PPh (K48)"
        string contract_no "nomor SPK atau kontrak, opsional; satu tagihan satu kontrak"
        string contract_no_key "nomor tanpa spasi dan tanda baca; kosong bila tanpa kontrak"
        string over_contract_reason "alasan total tagihan melebihi nilai SPK, boleh kosong (K66)"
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
        uuid budget_category_id FK "hanya baris tanpa PO (DOC-25 K47)"
        uuid cost_center_id FK
        uuid expense_type_id FK "jenis biaya, hanya baris tanpa barang dan tanpa PO"
        date service_period_start "opsional"
        date service_period_end "opsional"
        decimal cost_amount "amount ditambah PPN yang masuk biaya (K75); kosong selama draf"
    }
    DOCUMENT_TAX_LINE {
        uuid document_tax_line_id PK
        uuid company_id FK
        string document_type "QUOTATION|SALES_ORDER|SALES_INVOICE|SUPPLIER_QUOTATION|PURCHASE_ORDER|PURCHASE_RECEIPT|PURCHASE_INVOICE|PAYMENT_ENTRY"
        uuid document_id "polimorfik"
        int line_no
        uuid tax_template_line_id FK "baris template asal"
        uuid tax_rate_id FK "tarif yang dipakai; kosong bila tarif khusus barang (K75)"
        date tax_date "opsional; tanggal yang menentukan tarif"
        string tax_type "PPN|PPH|LAINNYA"
        string charge_type "ON_NET_TOTAL|ON_PREVIOUS_ROW_TOTAL|ACTUAL"
        uuid account_id FK "akun pajak PT dokumen, 2130 atau 1140, FK komposit; kosong bila masuk biaya"
        decimal rate "persen resmi, mis. 12"
        decimal net_amount "nilai sebelum pajak"
        decimal tax_base_amount "DPP, mis. 11/12 dari nilai sebelum pajak"
        decimal tax_amount
        decimal total "running total"
        boolean included_in_price
        string add_deduct "ADD|DEDUCT"
        boolean is_in_cost "ya = PPN pembelian masuk biaya, bukan 1140 (K75)"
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
        uuid account_id FK "akun pihak: piutang, utang, 2160 utang karyawan, atau 2123 saat kelebihan bayar dikembalikan (K64)"
        uuid mode_of_payment_id FK
        uuid bank_account_id FK "rekening PT, FK komposit, ACC-VAL-035"
        decimal paid_amount "uang yang ditransfer, setelah potongan"
        decimal total_deduction_amount "turunan, PAYMENT_ENTRY_DEDUCTION"
        decimal total_allocated_amount "turunan"
        decimal unallocated_amount "menjadi uang muka 2123, 1160, atau 1161"
        boolean is_opening "uang muka lama; bank kosong, lawan 3900 (DOC-25 K49)"
        string reference_no "nomor transfer atau cek"
        date reference_date
        string tax_invoice_number "nomor faktur pajak dari Coretax; opsional, hanya penerimaan (K71)"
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
        string reference_type "SALES_INVOICE|PURCHASE_INVOICE|SALES_ORDER|PURCHASE_ORDER|PROPERTY_SALE"
        uuid sales_invoice_id FK
        uuid purchase_invoice_id FK
        uuid sales_order_id FK "uang muka"
        uuid purchase_order_id FK "uang muka"
        uuid property_sale_id FK "penjualan unit (SA-20)"
        uuid payment_schedule_id FK "termin yang dilunasi, opsional"
        uuid disbursement_voucher_id FK "opsional; voucher milik tagihan yang sama (DR-OPS-070)"
        decimal total_amount "salinan grand_total referensi"
        decimal outstanding_amount "sebelum alokasi"
        decimal allocated_amount "lebih dari 0"
    }
    PAYMENT_SCHEDULE {
        uuid payment_schedule_id PK
        uuid company_id FK
        string parent_type "SALES_ORDER|SALES_INVOICE|PURCHASE_ORDER|PURCHASE_INVOICE|PROPERTY_SALE"
        uuid sales_order_id FK
        uuid sales_invoice_id FK
        uuid purchase_order_id FK
        uuid purchase_invoice_id FK
        uuid property_sale_id FK "penjualan unit (SA-20)"
        uuid payment_terms_line_id FK "termin asal"
        int line_no
        string line_type "KEEP|BOOKING|DP|INSTALLMENT|SETTLEMENT; opsional, hanya penjualan unit"
        string trigger_type "DATE; opsional, nilai lain belum dipakai"
        date due_date
        decimal invoice_portion
        decimal payment_amount
        decimal vat_amount "PPN di atas payment_amount, hanya penjualan unit; kosong = tidak dipungut (K71)"
        decimal opening_paid_amount "dibayar sebelum go-live, tanpa PPN; hanya pembeli berjalan (K97)"
        decimal opening_paid_vat_amount "PPN yang dibayar sebelum go-live; kosong = tidak ada (K97)"
        decimal paid_amount "turunan"
        decimal outstanding "turunan; untuk unit termasuk vat_amount"
        string line_status "ACTIVE|VOID"
    }
    PAYMENT_ENTRY ||--o{ PAYMENT_ENTRY_REFERENCE : alokasi
    PAYMENT_SCHEDULE |o--o{ PAYMENT_ENTRY_REFERENCE : termin
```

## Tarif pajak dan potongan PPh

Dasar: DOC-25 K48 dan K75. Sistem hanya mencatat potongannya. Bukti potong dan pelaporan dikerjakan di luar sistem. Tarif diisi di SCR-58 ([master-data](../master-data/spec.md)).

```mermaid
erDiagram
    SUPPLIER_CERTIFICATE {
        uuid supplier_certificate_id PK
        uuid supplier_id FK
        string certificate_type "SBU|SKK"
        string qualification "SMALL|MEDIUM|LARGE|SPECIALIST|INDIVIDUAL"
        string certificate_no
        date valid_from
        date valid_until
        uuid attachment_id FK
        uuid verified_by FK
    }
    TAX_RATE {
        uuid tax_rate_id PK
        string tax_type "PPN|PPH"
        string tax_code "mis. PPN, PPH_KONSTRUKSI, atau PPH_KONSULTANSI_KONSTRUKSI"
        string rate_class "PPN: umum, jasa pengiriman paket; PPh: kecil dan perorangan, menengah ke atas, tanpa sertifikat"
        decimal rate "persen resmi, mis. 12 atau 1.75"
        int base_numerator "pembilang pengali dasar pajak, mis. 11; 1 bila tanpa pengali"
        int base_denominator "penyebutnya, mis. 12; 1 bila tanpa pengali"
        date valid_from
        date valid_until "kosong selama belum ada penggantinya"
        string legal_basis "mis. PMK 131/2024 atau PP 9/2022"
        string group_account_code "akun utang PPh di COA grup; kosong untuk PPN"
        string status "PENDING_APPROVAL|APPROVED|REJECTED"
        text change_reason "opsional"
        uuid submitted_by FK
        timestamptz submitted_at
        uuid approved_by FK "opsional; penyetuju, bukan pengajunya (DR-OPS-061)"
        timestamptz approved_at
    }
    PAYMENT_ENTRY_DEDUCTION {
        uuid payment_entry_deduction_id PK
        uuid company_id FK
        uuid payment_entry_id FK
        int line_no
        uuid tax_rate_id FK "tarif rujukan"
        uuid supplier_certificate_id FK "kosong = tanpa sertifikat"
        string certificate_no "salinan saat dibayar"
        decimal tax_base_amount "uang yang dilunasi, sebelum PPN"
        decimal rate "persen, mis. 1.75"
        decimal tax_amount
        string override_reason
        uuid account_id FK "akun utang PPh PT, FK komposit"
        string slip_no "nomor bukti potong, diisi kemudian"
        date slip_date
    }
    SUPPLIER ||--o{ SUPPLIER_CERTIFICATE : memiliki
    PAYMENT_ENTRY ||--o{ PAYMENT_ENTRY_DEDUCTION : dipotong
    TAX_RATE ||--o{ PAYMENT_ENTRY_DEDUCTION : tarif
    TAX_RATE |o--o{ DOCUMENT_TAX_LINE : "tarif PPN"
    SUPPLIER_CERTIFICATE |o--o{ PAYMENT_ENTRY_DEDUCTION : dasar
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| SUPPLIER_CERTIFICATE | Sertifikat usaha atau keahlian pemasok jasa konstruksi. | Yang berlaku pada tanggal bayar menentukan kelas tarif. Tidak ada yang berlaku = tanpa sertifikat. Lampirannya tercatat di PT yang mengunggah, tetapi dapat dibaca PT lain yang memakai pemasok itu (**Usulan**). |
| TAX_RATE | Tarif PPN dan potongan PPh tingkat grup, berlaku menurut tanggal (CFG-P07 dan CFG-P09, DOC-25 K48, K75). | Tarif efektif = `rate` × `base_numerator` ÷ `base_denominator`; PPN umum 12 × 11 ÷ 12 = 11. Tarif lama tidak diubah. Tarif baru menjadi baris baru, dan tanggal akhir baris lama terisi saat baris baru disetujui (DR-OPS-061). |
| PAYMENT_ENTRY_DEDUCTION | Baris potongan di pembayaran. | Masuk voucher Payment Entry yang sama sebagai kredit utang PPh (DR-OPS-053). |

Status PKP pemasok menjadi kolom `is_vat_registered` di SUPPLIER.

## Dokumen hasil saldo awal

Baris impornya (`OPENING_PARTY_LINE`) milik [tutup-buku](../tutup-buku/data.md). Setelah disetujui, tiap baris menjadi satu dokumen di modul ini, kecuali baris angsuran dari satu faktur yang digabung (DOC-25 K49, K63).

| `balance_kind` | Dokumen hasil | Jurnal |
|---|---|---|
| RECEIVABLE | Sales Invoice | D 1120 · K 3900 |
| PAYABLE | Purchase Invoice | D 3900 · K 2110 |
| EMPLOYEE | Purchase Invoice ke karyawan | D 3900 · K 2160 |
| RETENTION | Purchase Invoice, jatuh tempo akhir masa pemeliharaan | D 3900 · K 2165 |
| SUPPLIER_ADVANCE | Payment Entry yang belum dialokasikan, tanpa rekening bank | D 1160 atau 1161 · K 3900 |

Kelebihan bayar pelanggan tidak menjadi dokumen. Saldonya dimuat sebagai total di akun 2123 lewat saldo awal GL (BR-OPS-041).

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `SALES_INVOICE`, `SALES_INVOICE_ITEM`, `PURCHASE_INVOICE`, `PURCHASE_INVOICE_ITEM`, `PAYMENT_ENTRY`, `DOCUMENT_TAX_LINE`, `PAYMENT_ENTRY_DEDUCTION` |
| `COST_CENTER` | [akun-dimensi](../akun-dimensi/data.md) | `SALES_INVOICE_ITEM`, `PURCHASE_INVOICE_ITEM`, `DOCUMENT_TAX_LINE` |
| `BANK_ACCOUNT` | [bank](../bank/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `APP_USER` | [fondasi](../fondasi/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY`, `TAX_RATE`, `SUPPLIER_CERTIFICATE` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `SALES_INVOICE` |
| `CUSTOMER` | [master-data](../master-data/data.md) | `SALES_INVOICE`, `PAYMENT_ENTRY` |
| `ITEM` | [master-data](../master-data/data.md) | `SALES_INVOICE_ITEM`, `PURCHASE_INVOICE_ITEM` |
| `SUPPLIER` | [master-data](../master-data/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY`, `SUPPLIER_CERTIFICATE` |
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
| `EXPENSE_TYPE` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `PURCHASE_INVOICE_ITEM` |
| `PURCHASE_INVOICE_ITEM_ALLOCATION` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `PURCHASE_INVOICE_ITEM` |
| `BUDGET_CATEGORY` | [pembelian](../pembelian/data.md) | `PURCHASE_INVOICE_ITEM` |
| `PROPERTY_SALE` | [penjualan-unit](../penjualan-unit/data.md) | `PAYMENT_SCHEDULE`, `PAYMENT_ENTRY_REFERENCE` |
| `OPENING_PARTY_LINE` | [tutup-buku](../tutup-buku/data.md) | `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` |
| `WORKFLOW_INSTANCE` | [voucher](../voucher/data.md) | `PURCHASE_INVOICE` (WFT-04), `PAYMENT_ENTRY` (WFT-01, lewat vouchernya) |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY`, `SUPPLIER_CERTIFICATE` |
| `DISBURSEMENT_VOUCHER` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `PURCHASE_INVOICE`, `PAYMENT_ENTRY_REFERENCE` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |
| DR-OPS-003 | `company_id` baris = `company_id` header. | FK komposit `(company_id, <header>_id)` dari baris ke header. |
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. Baris baru juga tidak dapat ditambahkan ke dokumen di luar DRAFT (DOC-25 K98), jadi layanan menyimpan kepala sebagai DRAFT, menulis barisnya, lalu mengubah status dalam satu transaksi. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. |
| DR-OPS-007 | `document_number` unik per PT, bukan per seri (DOC-25 K98), karena dokumen dicari lewat nomornya, dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. |
| DR-OPS-008 | Per baris: `qty > 0` (negatif hanya pada dokumen `is_return`, dan pada **baris potongan** di tagihan kontraktor ke akun uang muka 1161 atau retensi 2165, DOC-25 K84), `conversion_factor > 0`, `stock_qty = qty × conversion_factor`, `amount = qty × rate` setelah pembulatan RP-002. | CHECK constraint + library pembulatan bersama. |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. |
| DR-OPS-021 | VOUCHER dari dokumen operasional: satu PT, `project` dari header di setiap baris, seimbang per project (transfer antar-project lewat INTER_PROJECT). | Validasi posting Accounting (ACC-VAL-034). |
| DR-OPS-022 | Referensi baris hilir ke hulu (QI→SOI, SOI→DNI, DNI/SOI→SII, MRI→POI, POI→PRI, PRI/POI→PII): PT, pihak, dan item sama; kumulatif qty/nilai hilir SUBMITTED ≤ qty/nilai hulu × (1 + toleransi CFG-PU04 atau CFG-SL). Kolom turunan hulu diperbarui saat submit/cancel hilir. | Lock baris hulu `FOR UPDATE` saat submit hilir + validasi service. |
| DR-OPS-026 | Alokasi Payment Entry: tepat satu FK referensi terisi; `0 < allocated_amount ≤ outstanding_amount`; Σ alokasi ≤ `paid_amount` + Σ potongan (PAYMENT_ENTRY_DEDUCTION, DR-OPS-053); referensi PT dan pihak sama; `bank_account_id` milik PT dan project terdaftar sebagai pemakai rekening. [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) | CHECK + lock baris faktur `FOR UPDATE` + ACC-VAL-035/039. |
| DR-OPS-027 | Σ `PAYMENT_TERMS_LINE.invoice_portion` = 100 per template; Σ `PAYMENT_SCHEDULE.payment_amount` = `grand_total` dan Σ `invoice_portion` = 100 per dokumen. Pengecualian (K30): template dengan `fixed_amount`, dan jadwal PROPERTY_SALE yang mengikuti DR-OPS-040. | Validasi service saat simpan. |
| DR-OPS-028 | Belanja langsung: `update_stock = true` → baris STOCK wajib `warehouse_id` dan PI membentuk SLE (CFG-PU03 tidak berlaku); `is_direct_purchase = true` → tanpa `purchase_order_item_id`/`purchase_receipt_item_id`; `paid_by_employee = true` → `payee_user_id` atau `payee_name` wajib dan `account_id` = **2160** Utang penggantian karyawan (bukan 2110); `is_paid = true` → `mode_of_payment_id`, `bank_account_id` (atau akun kas kecil **1111** PT), `paid_amount = grand_total`. `paid_by_employee` dan `is_paid` tidak boleh keduanya true. `supplier_id` wajib kecuali salah satu dari `is_direct_purchase` atau `paid_by_employee` bernilai true. | CHECK + validasi service. |
| DR-OPS-030 | Referensi polimorfik (`master_type`+`master_id`, `link_type`+`link_id`, `document_type`+`document_id`, `document_line_id`) harus menunjuk record yang ada, di PT yang sama bila record per PT. | Trigger validasi per tipe; tidak ada FK fisik. |
| DR-OPS-031 | Kolom pihak eksplisit: tepat satu kolom pihak terisi sesuai `party_type` (PARTY_ACCOUNT, PARTY_BANK_ACCOUNT, PAYMENT_ENTRY); tepat satu `address_id`/`contact_id` di PARTY_ADDRESS_LINK. | CHECK `num_nonnulls(...) = 1`. |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). |
| DR-OPS-053 | PAYMENT_ENTRY_DEDUCTION: hanya untuk `payment_type = PAY`; `tax_amount` = `tax_base_amount` × `rate` / 100, dibulatkan ke rupiah penuh; layanan membulatkan ke rupiah terdekat (DOC-25 K91, **perlu konfirmasi** tim pajak), dan CHECK menerima ke atas maupun ke bawah; `rate` berbeda dari tarif rujukan wajib `override_reason`; dasar ≤ nilai yang dilunasi. `certificate_no` tersimpan sebagai salinan. `slip_no` boleh diisi setelah SUBMITTED karena tidak mengubah jurnal. Tarifnya dari TAX_RATE jenis PPH (DR-OPS-061). | CHECK + validasi service. |
| DR-OPS-054 | OPENING_PARTY_LINE: tepat satu pihak terisi sesuai `balance_kind`; `outstanding_amount` lebih dari 0; `tax_in_outstanding` < `outstanding_amount`. Kecuali `is_summary`: `original_no`, `original_date`, dan `due_date` wajib, dan `outstanding_amount` ≤ `original_amount`. CHECK ini hanya berlaku untuk baris VALID, supaya baris yang salah tetap terlihat di pratinjau. Dokumen hasil sesuai `balance_kind`; EMPLOYEE menjadi PURCHASE_INVOICE dengan `paid_by_employee` dan `payee_user_id`, tanpa pemasok. Dokumen `is_opening` tidak membentuk SLE dan DOCUMENT_TAX_LINE, tidak merujuk DN, PR, atau PO, dan bertanggal CFG-M01. Semua dokumen satu impor terbentuk dalam satu transaksi. | CHECK + validasi service. |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |
| DR-OPS-058 | **Saldo awal tidak dimuat dua kali.** Kunci unik parsial untuk baris `is_opening` yang bukan CANCELLED dan bukan `is_opening_summary`: PURCHASE_INVOICE `(company_id, supplier_id, project_id, account_id, bill_no)` dan SALES_INVOICE `(company_id, customer_id, project_id, original_invoice_no)`. `account_id` ikut supaya sisa utang dan retensi dari satu faktur tidak dianggap ganda. Nomor dibandingkan tanpa spasi dan tanpa membedakan huruf besar. Kolom pembentuk kunci wajib terisi di baris itu (kecuali pemasok pada utang karyawan), karena nilai kosong tidak tertangkap kunci unik. Utang karyawan dan uang muka vendor diperiksa di service dengan pihak, project, akun, dan `original_no`. PURCHASE_INVOICE baru ditolak bila `bill_no`-nya sudah ada di saldo awal pemasok yang sama. Membatalkan impor membatalkan semua dokumen hasilnya dalam satu transaksi, dan ditolak bila ada yang sudah dialokasikan. | UK parsial + validasi service. |
| DR-OPS-059 | **Faktur lama yang dicicil.** `installment_no` hanya untuk RECEIVABLE dan PAYABLE. Baris dengan jenis saldo, pihak, `original_no`, dan project yang sama dalam satu impor membentuk satu SALES_INVOICE atau PURCHASE_INVOICE. Bila lebih dari satu baris, `installment_no` wajib dan unik (kunci unik per impor, jenis saldo, pihak, project, nomor faktur, dan angsuran), `original_date`, `original_amount`, dan `contract_no` sama, dan Σ `outstanding_amount` ≤ `original_amount`. Setiap baris menjadi satu PAYMENT_SCHEDULE: `payment_amount` = `outstanding_amount`, `line_no` = `installment_no` (1 bila kosong). `invoice_portion` dihitung dari total sisa, sehingga DR-OPS-027 tetap berlaku. Kunci faktur di DR-OPS-058 tidak berubah. | UK parsial + validasi service. |
| DR-OPS-060 | **PPN uang pembeli.** Baris `DOCUMENT_TAX_LINE` untuk `PAYMENT_ENTRY` hanya berjenis PPN dan hanya pada penerimaan. Baris itu dibuat bila PT sudah PKP pada `posting_date`, P-16 menyala, dan `vat_treatment` penjualannya `COLLECTED`. PPN = uang masuk × tarif efektif ÷ (100 + tarif efektif), dibulatkan ke rupiah penuh; `net_amount + tax_amount = paid_amount`. `tax_base_amount` memuat DPP di faktur pajak (K75). `vat_amount` hanya untuk jadwal PROPERTY_SALE. `tax_invoice_number` hanya untuk penerimaan. | CHECK untuk jenis pajak, jenis pembayaran, dan induk jadwal; validasi service untuk hitungannya. |
| DR-OPS-061 | **Tarif pajak** (struktur **Usulan**). Per `tax_code` dan `rate_class` hanya satu tarif `APPROVED` yang berlaku pada satu tanggal, dan paling banyak satu yang menunggu persetujuan. Tarif 0–100 dan pengali tidak lebih dari 1. `group_account_code` wajib untuk PPh. Baris `APPROVED` punya penyetuju yang bukan pengajunya, dan sesudahnya hanya `valid_until` yang terisi. | EXCLUDE masa berlaku untuk baris `APPROVED`, UK parsial untuk baris menunggu, CHECK; pengisian `valid_until` oleh service. |
| DR-OPS-062 | **PPN pembelian.** `is_in_cost` hanya untuk PPN di dokumen pembelian. Nilainya ya bila PT belum PKP pada `tax_date`, faktur pajaknya kosong, atau Accounting menandainya. PPN itu menambah `valuation_rate`, nilai aset, atau beban, tidak masuk 1140, dan `account_id`-nya kosong. Bila statusnya berubah antara penerimaan dan faktur, selisihnya dikoreksi seperti selisih harga (1150 atau 5120, aset 1210). | CHECK untuk jenis pajak dan dokumennya; validasi service untuk selebihnya. |
| DR-OPS-063 | **Nomor faktur pemasok yang mirip dianggap sama** (cara menyimpannya **Usulan**). Untuk PURCHASE_INVOICE biasa, nomor faktur unik per PT dan pemasok dengan dua cara membandingkan, keduanya tanpa membedakan huruf besar: (1) tanpa spasi, sama seperti DR-OPS-058, sehingga `INV 01` = `INV01`; (2) spasi dan tanda baca dianggap pemisah yang sama, sehingga `INV-01` = `inv 01` = `INV/01`. Angkanya tidak digabung, jadi `1/12` dan `11/2` tetap berbeda. Yang hanya berbeda karena ada atau tidaknya tanda baca (`INV-01` dan `INV01`) **diperingatkan** layanan, tidak ditolak. | Dua UK parsial `WHERE NOT is_opening AND status <> 'CANCELLED'`, supaya faktur yang dibatalkan dapat dimasukkan ulang dengan nomor yang sama (DOC-25 K98); peringatan oleh service. |
| DR-OPS-064 | **Alasan belanja di atas batas** (DOC-25 K85). `PURCHASE_INVOICE.over_limit_reason` hanya boleh terisi bila `is_direct_purchase = true`, dan isinya tidak boleh kosong. Layanan mewajibkannya untuk dua peringatan: barang di atas CFG-PU02 yang sudah dibayar dengan kas kecil atau uang pribadi (OPS-VAL-080), dan jenis biaya di atas CFG-PU13 (OPS-VAL-045). Nilai batasnya dibaca saat dokumen diajukan (K74). | CHECK `ck_purchase_invoice_alasan_batas`; batasnya diperiksa layanan |

DR-OPS-070 (kaitan pembayaran dengan Voucher Pengeluaran) ada di [spk-pengeluaran](../spk-pengeluaran/data.md).

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4.7, §4.7A, §4.7B, dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
