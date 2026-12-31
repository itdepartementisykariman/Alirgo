# Data: Master data operasional (M12)

Tabel master barang, pihak, harga, dan gudang yang dibuat di M12. Master tingkat grup tidak punya `company_id`; pengaturan per PT ada di tabel anaknya. Dari modul lain dipakai `COMPANY`, `ACCOUNT`, `COST_CENTER`, `ORG_UNIT` (project), dan `BANK_ACCOUNT`. Yang masih bermasalah pada tabel ini: kategori satuan ([terbuka 12](terbuka.md#3-pertentangan-antar-dokumen)), kolom NIK pemasok ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen)), dan status draft ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)).

Tabel pengaturan operasional (`SETTING_DEFINITION`, `SETTING_VALUE`) ada di [organisasi](../organisasi/data.md), karena dipakai bersama parameter grup. Tarif pajak (`TAX_RATE`) dan sertifikat kontraktor (`SUPPLIER_CERTIFICATE`) ada di [faktur-pembayaran](../faktur-pembayaran/data.md). Layarnya tetap di modul ini: SCR-56, SCR-58, dan SCR-43. Strukturnya **Usulan**, dipakai mulai sekarang dan dikunci 15 Januari 2027 (DOC-25 K98).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Barang dan satuan

```mermaid
erDiagram
    UOM_CATEGORY {
        uuid uom_category_id PK
        string code UK "daftar kategori di DOC-19 4.3"
        string name
        boolean disabled
    }
    UOM {
        uuid uom_id PK
        string code UK "PCS, BTL, KG, UNIT, JAM, PAKET"
        string name
        uuid uom_category_id FK "konversi hanya dalam kategori sama"
        boolean must_be_whole_number "qty tidak boleh pecahan"
        boolean disabled
    }
    UOM_CONVERSION {
        uuid uom_conversion_id PK
        uuid from_uom_id FK "UOM asal"
        uuid to_uom_id FK "UOM tujuan"
        decimal conversion_factor "lebih dari 0, skala 24,9; 1 LUSIN = 12 PCS"
        boolean disabled
    }
    ITEM_GROUP {
        uuid item_group_id PK
        uuid parent_id FK "pohon; akar Semua Barang"
        string code UK
        string name
        boolean is_group "grup tidak dapat dipilih di Item"
        uuid item_tax_template_id FK "diwarisi Item bila kosong"
        string item_code_prefix "pola penomoran item, mis. MNM"
        boolean disabled
    }
    ITEM_GROUP_DEFAULT {
        uuid item_group_default_id PK
        uuid item_group_id FK
        uuid company_id FK "UK item_group_id + company_id"
        uuid default_warehouse_id FK "WAREHOUSE, FK komposit company"
        uuid income_account_id FK "ACCOUNT, FK komposit company"
        uuid expense_account_id FK "ACCOUNT beban atau HPP"
        uuid stock_account_id FK "ACCOUNT persediaan, dipakai bila gudang tidak punya akun"
    }
    BRAND {
        uuid brand_id PK
        string code UK
        string name
        boolean disabled
    }
    ITEM {
        uuid item_id PK
        string item_code UK "unik grup, tidak dapat diubah setelah dipakai"
        string item_name
        uuid item_group_id FK "node daun"
        string item_kind "STOCK|NON_STOCK|FIXED_ASSET, dikunci setelah transaksi"
        boolean is_sales_item
        boolean is_purchase_item
        uuid stock_uom_id FK "UOM stok, dikunci setelah transaksi"
        uuid purchase_uom_id FK "UOM beli default"
        uuid sales_uom_id FK "UOM jual default"
        uuid brand_id FK
        string valuation_method "MOVING_AVERAGE|FIFO, default CFG-ST01, dikunci"
        boolean has_batch_no "hanya STOCK, dikunci"
        boolean has_serial_no "hanya STOCK, dikunci"
        int shelf_life_days
        uuid item_tax_template_id FK "kosong = ikut Item Group"
        uuid asset_category_id "cadangan MD-072, entitas belum dimodelkan"
        decimal standard_selling_rate "informasi"
        decimal last_purchase_rate "turunan dari PI terakhir"
        decimal min_order_qty
        decimal safety_stock
        int lead_time_days
        text description
        uuid attachment_id FK "gambar barang"
        boolean disabled "pengganti hapus"
    }
    ITEM_UOM {
        uuid item_uom_id PK
        uuid item_id FK
        uuid uom_id FK "UK item_id + uom_id"
        decimal conversion_factor "ke stock_uom, lebih dari 0, stock_uom = 1"
    }
    ITEM_DEFAULT {
        uuid item_default_id PK
        uuid item_id FK
        uuid company_id FK "UK item_id + company_id"
        uuid default_warehouse_id FK "WAREHOUSE milik PT yang sama"
        uuid income_account_id FK "ACCOUNT, default 4130 atau 4110"
        uuid expense_account_id FK "ACCOUNT, HPP 5120 atau beban 5210"
        uuid default_price_list_id FK "PRICE_LIST"
        uuid default_supplier_id FK "SUPPLIER"
        uuid default_project_id FK "ORG_UNIT tipe PROJECT, ditugaskan ke PT"
    }
    ITEM_BARCODE {
        uuid item_barcode_id PK
        uuid item_id FK
        string barcode UK "unik di tenant, OPS-VAL-010"
        string barcode_type "EAN13|CODE128|QR|LAINNYA"
        uuid uom_id FK "satuan yang diwakili barcode"
    }
    ITEM_SUPPLIER {
        uuid item_supplier_id PK
        uuid item_id FK
        uuid supplier_id FK "UK item_id + supplier_id"
        string supplier_part_no "kode barang versi pemasok"
        decimal reference_rate "harga beli acuan, informasi"
        decimal min_order_qty
        int lead_time_days
    }
    BATCH {
        uuid batch_id PK
        uuid item_id FK
        string batch_no UK "unik per item"
        date manufacturing_date
        date expiry_date "memblokir pengeluaran bila lewat"
        uuid supplier_id FK
        boolean disabled
    }
    SERIAL_NO {
        uuid serial_no_id PK
        uuid item_id FK
        string serial_no UK "unik per item"
        string status "ACTIVE|DELIVERED|INACTIVE"
        uuid company_id FK "turunan, PT pemegang saat ini"
        uuid warehouse_id FK "turunan, gudang saat ini"
        uuid batch_id FK
    }
    MASTER_COMPANY_RESTRICTION {
        uuid master_company_restriction_id PK
        string master_type "ITEM|CUSTOMER|SUPPLIER|PRICE_LIST|PRICING_RULE|TAX_TEMPLATE|PAYMENT_TERMS_TEMPLATE"
        uuid master_id "id record master, polimorfik"
        uuid company_id FK "PT yang diizinkan; UK master_type + master_id + company_id"
    }
    ITEM_GROUP ||--o{ ITEM : mengelompokkan
    UOM ||--o{ ITEM : "satuan stok"
    ITEM ||--o{ ITEM_DEFAULT : "default per PT"
    UOM_CATEGORY ||--o{ UOM : mengelompokkan
    UOM ||--o{ UOM_CONVERSION : "satuan asal"
    UOM ||--o{ UOM_CONVERSION : "satuan tujuan"
    ITEM_GROUP |o--o{ ITEM_GROUP : "induk dari"
    ITEM_GROUP ||--o{ ITEM_GROUP_DEFAULT : "default per PT"
    BRAND |o--o{ ITEM : merek
    ITEM ||--|{ ITEM_UOM : "konversi per barang"
    UOM ||--o{ ITEM_UOM : dipakai
    ITEM ||--o{ ITEM_DEFAULT : "pengaturan per PT"
    ITEM ||--o{ ITEM_BARCODE : barcode
    UOM |o--o{ ITEM_BARCODE : satuan
    ITEM ||--o{ ITEM_SUPPLIER : "dipasok oleh"
    ITEM ||--o{ BATCH : "batch"
    ITEM ||--o{ SERIAL_NO : "nomor seri"
    BATCH |o--o{ SERIAL_NO : "dalam batch"
    ITEM ||--o{ MASTER_COMPANY_RESTRICTION : "dibatasi ke PT"
```

## Pelanggan dan pemasok

```mermaid
erDiagram
    CUSTOMER_GROUP {
        uuid customer_group_id PK
        uuid parent_id FK "pohon"
        string code UK
        string name
        boolean is_group
        uuid default_price_list_id FK "PRICE_LIST, diwarisi Customer"
        uuid payment_terms_template_id FK "diwarisi Customer"
        boolean disabled
    }
    TERRITORY {
        uuid territory_id PK
        uuid parent_id FK "pohon"
        string code UK
        string name
        boolean is_group
        boolean disabled
    }
    SALES_PERSON {
        uuid sales_person_id PK
        uuid parent_id FK "atasan, pohon"
        string code UK
        string name
        boolean is_group
        uuid user_id FK "APP_USER terkait, opsional"
        decimal commission_rate "persen, P2"
        boolean disabled
    }
    CUSTOMER {
        uuid customer_id PK
        string customer_code UK "CUST-.#####"
        string customer_name
        string customer_type "COMPANY|INDIVIDUAL"
        uuid customer_group_id FK "node daun"
        uuid territory_id FK
        string tax_id "NPWP 16 digit atau NIK (OQ-OPS-11 ditutup)"
        string national_id "NIK"
        uuid tax_template_id FK "template pajak penjualan default"
        uuid payment_terms_template_id FK "default dari Customer Group"
        uuid default_price_list_id FK "PRICE_LIST, default dari Customer Group"
        uuid default_sales_person_id FK "SALES_PERSON"
        boolean is_internal_customer
        uuid represents_company_id FK "COMPANY yang diwakili, D-OPS-09"
        uuid primary_address_id FK "ADDRESS"
        uuid primary_contact_id FK "CONTACT"
        string print_locale "ref LOCALE, salinan katalog di database tenant (MT-09); null = CFG-A09, P1 (FR-065)"
        boolean disabled
    }
    SUPPLIER_GROUP {
        uuid supplier_group_id PK
        uuid parent_id FK "pohon"
        string code UK
        string name
        boolean is_group
        uuid payment_terms_template_id FK "diwarisi Supplier"
        boolean disabled
    }
    SUPPLIER {
        uuid supplier_id PK
        string supplier_code UK "SUP-.#####"
        string supplier_name
        string supplier_type "COMPANY|INDIVIDUAL"
        string contractor_kind "BUSINESS_ENTITY|PIECEWORK_CREW|DAILY_WORKER (badan usaha, mandor borongan, tukang harian); kosong = belum diisi atau bukan kontraktor (K84)"
        uuid supplier_group_id FK "node daun"
        string tax_id "NPWP"
        boolean is_vat_registered "PKP (DOC-25 K48)"
        uuid tax_template_id FK "template pajak pembelian default"
        uuid payment_terms_template_id FK
        uuid default_price_list_id FK "PRICE_LIST buying"
        boolean is_internal_supplier
        uuid represents_company_id FK "COMPANY yang diwakili, D-OPS-09"
        boolean on_hold
        string hold_type "ALL|PURCHASE_ORDER|PAYMENT"
        date release_date
        uuid primary_address_id FK "ADDRESS"
        uuid primary_contact_id FK "CONTACT"
        string print_locale "ref LOCALE, salinan katalog di database tenant (MT-09); null = CFG-A09, P1 (FR-065)"
        boolean disabled
    }
    PARTY_ACCOUNT {
        uuid party_account_id PK
        string party_type "CUSTOMER|SUPPLIER|CUSTOMER_GROUP|SUPPLIER_GROUP"
        uuid customer_id FK "isi bila party_type CUSTOMER"
        uuid supplier_id FK "isi bila party_type SUPPLIER"
        uuid customer_group_id FK "default kelompok"
        uuid supplier_group_id FK "default kelompok"
        uuid company_id FK
        uuid account_id FK "ACCOUNT Receivable atau Payable, FK komposit"
    }
    CUSTOMER_CREDIT_LIMIT {
        uuid customer_credit_limit_id PK
        uuid customer_id FK
        uuid company_id FK "UK customer_id + company_id"
        decimal credit_limit "0 = tanpa batas"
        boolean bypass_credit_limit_check_at_sales_order "cek hanya saat SI"
    }
    PARTY_BANK_ACCOUNT {
        uuid party_bank_account_id PK
        string party_type "CUSTOMER|SUPPLIER"
        uuid customer_id FK
        uuid supplier_id FK
        string bank_name
        string branch
        string account_no
        string account_holder_name
        boolean is_default
        boolean disabled
    }
    ADDRESS {
        uuid address_id PK
        string address_title
        string address_type "BILLING|SHIPPING|OFFICE|WAREHOUSE"
        string address_line1
        string address_line2
        string city
        string state_code "ref platform State/Province"
        string country_code "ref platform Country"
        string postal_code
        string tax_location_code "NITKU 22 digit (OQ-OPS-11 ditutup)"
        boolean disabled
    }
    CONTACT {
        uuid contact_id PK
        string first_name
        string last_name
        string designation
        string email
        string phone
        string mobile_no
        boolean disabled
    }
    PARTY_ADDRESS_LINK {
        uuid party_address_link_id PK
        uuid address_id FK "isi salah satu: address atau contact"
        uuid contact_id FK
        string link_type "CUSTOMER|SUPPLIER|WAREHOUSE|COMPANY"
        uuid link_id "id record tujuan, polimorfik"
        boolean is_primary
        boolean is_shipping
    }
    CUSTOMER ||--o{ PARTY_ACCOUNT : "akun piutang"
    SUPPLIER ||--o{ PARTY_ACCOUNT : "akun utang"
    CUSTOMER_GROUP |o--o{ CUSTOMER_GROUP : "induk dari"
    CUSTOMER_GROUP ||--o{ CUSTOMER : mengelompokkan
    TERRITORY |o--o{ TERRITORY : "induk dari"
    TERRITORY |o--o{ CUSTOMER : wilayah
    SALES_PERSON |o--o{ SALES_PERSON : "atasan dari"
    SALES_PERSON |o--o{ CUSTOMER : "penjual default"
    SUPPLIER_GROUP |o--o{ SUPPLIER_GROUP : "induk dari"
    SUPPLIER_GROUP ||--o{ SUPPLIER : mengelompokkan
    CUSTOMER |o--o{ PARTY_ACCOUNT : "akun piutang per PT"
    SUPPLIER |o--o{ PARTY_ACCOUNT : "akun utang per PT"
    CUSTOMER_GROUP |o--o{ PARTY_ACCOUNT : "default kelompok"
    SUPPLIER_GROUP |o--o{ PARTY_ACCOUNT : "default kelompok"
    CUSTOMER ||--o{ CUSTOMER_CREDIT_LIMIT : "batas kredit per PT"
    CUSTOMER |o--o{ PARTY_BANK_ACCOUNT : rekening
    SUPPLIER |o--o{ PARTY_BANK_ACCOUNT : rekening
    ADDRESS |o--o{ PARTY_ADDRESS_LINK : ditautkan
    CONTACT |o--o{ PARTY_ADDRESS_LINK : ditautkan
    ADDRESS |o--o{ CUSTOMER : "alamat utama"
    CONTACT |o--o{ CUSTOMER : "kontak utama"
    ADDRESS |o--o{ SUPPLIER : "alamat utama"
    CONTACT |o--o{ SUPPLIER : "kontak utama"
```

## Harga, syarat bayar, dan pajak

```mermaid
erDiagram
    PRICE_LIST {
        uuid price_list_id PK
        string code UK "JUAL-UMUM, JUAL-MEMBER, BELI-STD"
        string name
        boolean selling
        boolean buying
        string currency_code FK "CURRENCY, baseline IDR"
        boolean price_not_uom_dependent "harga per satuan stok lalu dikonversi"
        boolean disabled
    }
    ITEM_PRICE {
        uuid item_price_id PK
        uuid item_id FK
        uuid price_list_id FK
        uuid uom_id FK
        uuid customer_id FK "harga khusus pelanggan, opsional"
        uuid supplier_id FK "harga khusus pemasok, opsional"
        uuid batch_id FK "harga per batch, opsional"
        decimal rate "lebih dari atau sama dengan 0"
        date valid_from
        date valid_to "null = tanpa batas"
    }
    PRICING_RULE {
        uuid pricing_rule_id PK
        string code UK
        string title
        boolean selling
        boolean buying
        string apply_on "ITEM|ITEM_GROUP|BRAND|TRANSACTION"
        uuid item_id FK
        uuid item_group_id FK
        uuid brand_id FK
        string applicable_for "ALL|CUSTOMER|CUSTOMER_GROUP|TERRITORY|SUPPLIER|SUPPLIER_GROUP"
        uuid customer_id FK
        uuid customer_group_id FK
        uuid territory_id FK
        uuid supplier_id FK
        uuid supplier_group_id FK
        decimal min_qty
        decimal max_qty
        decimal min_amount
        string rate_or_discount "RATE|DISCOUNT_PERCENTAGE|DISCOUNT_AMOUNT"
        decimal rate
        decimal discount_percentage
        decimal discount_amount
        int priority
        date valid_from
        date valid_to
        boolean disabled
    }
    PAYMENT_TERMS_TEMPLATE {
        uuid payment_terms_template_id PK
        string code UK "TUNAI, NET30, DP30-NET30"
        string name
        boolean disabled
    }
    PAYMENT_TERMS_LINE {
        uuid payment_terms_line_id PK
        uuid payment_terms_template_id FK
        int line_no
        string description
        decimal invoice_portion "persen; total per template = 100, kecuali ada fixed_amount"
        decimal fixed_amount "nominal tetap, mis. booking fee; opsional"
        string line_type "KEEP|BOOKING|DP|INSTALLMENT|SETTLEMENT; opsional, untuk penjualan unit"
        string due_date_based_on "DAYS_AFTER_INVOICE|DAYS_AFTER_MONTH_END|MONTHS_AFTER_MONTH_END"
        int credit_days
        int credit_months
        uuid mode_of_payment_id FK "opsional"
        decimal discount_percentage "diskon bayar cepat, P2"
        int discount_validity_days "P2"
    }
    MODE_OF_PAYMENT {
        uuid mode_of_payment_id PK
        string code UK "TRANSFER, TUNAI, QRIS, GIRO"
        string name
        string mode_type "BANK|CASH|GENERAL"
        boolean disabled
    }
    MODE_OF_PAYMENT_ACCOUNT {
        uuid mode_of_payment_account_id PK
        uuid mode_of_payment_id FK
        uuid company_id FK "UK mode_of_payment_id + company_id"
        uuid bank_account_id FK "rekening PT, wajib bila BANK, FK komposit"
        uuid account_id FK "akun kas, wajib bila CASH, FK komposit"
    }
    TAX_TEMPLATE {
        uuid tax_template_id PK
        string code UK
        string name
        string template_type "SALES|PURCHASE"
        boolean is_default
        boolean disabled
    }
    TAX_TEMPLATE_LINE {
        uuid tax_template_line_id PK
        uuid tax_template_id FK
        int line_no
        string tax_type "PPN|PPH|LAINNYA"
        string charge_type "ON_NET_TOTAL|ON_PREVIOUS_ROW_TOTAL|ACTUAL"
        string group_account_code "kode COA tunggal grup, mis. 2130 atau 1140; diterjemahkan ke ACCOUNT per PT"
        decimal rate "kosong = ambil dari TAX_RATE"
        string tax_code "kosong = pakai rate; mis. PPN (CFG-P07)"
        string rate_class "kosong = pakai rate; mis. UMUM atau JASA_PENGIRIMAN"
        boolean included_in_price
        string add_deduct "ADD|DEDUCT"
    }
    ITEM_TAX_TEMPLATE {
        uuid item_tax_template_id PK
        string code UK
        string name
        string tax_type "PPN|PPH|LAINNYA"
        string tax_treatment "STANDARD|EXEMPT|NOT_COLLECTED|ZERO_RATED"
        decimal rate_override "null = tarif template dokumen"
        boolean disabled
    }
    PRICE_LIST ||--o{ ITEM_PRICE : berisi
    PAYMENT_TERMS_TEMPLATE ||--|{ PAYMENT_TERMS_LINE : termin
    MODE_OF_PAYMENT |o--o{ PAYMENT_TERMS_LINE : "cara bayar"
    MODE_OF_PAYMENT ||--o{ MODE_OF_PAYMENT_ACCOUNT : "akun per PT"
    TAX_TEMPLATE ||--|{ TAX_TEMPLATE_LINE : "baris pajak"
```

## Gudang

```mermaid
erDiagram
    WAREHOUSE_TYPE {
        uuid warehouse_type_id PK
        string code UK "STORAGE|TRANSIT|DAMAGED|CONSIGNMENT|LOANABLE"
        string name
        boolean is_transit
        boolean allow_sales_issue "boleh sumber Delivery Note"
        boolean disabled
    }
    WAREHOUSE {
        uuid warehouse_id PK
        string warehouse_code UK "unik tenant, format kode PT-nama"
        string warehouse_name
        uuid company_id FK "PT pemilik, dikunci setelah ada mutasi"
        uuid parent_id FK "gudang grup, PT sama"
        boolean is_group "stok hanya di node daun"
        uuid warehouse_type_id FK
        uuid stock_account_id FK "ACCOUNT persediaan, default 1150, FK komposit"
        uuid default_project_id FK "ORG_UNIT tipe PROJECT, opsional"
        uuid in_transit_warehouse_id FK "WAREHOUSE transit, PT sama"
        uuid address_id FK
        boolean disabled "hanya bila saldo stok nol"
    }
    STOCK_ENTRY_TYPE {
        uuid stock_entry_type_id PK
        string code UK
        string name "Penerimaan Lain, Pemakaian, Transfer, Penyesuaian"
        string purpose "MATERIAL_RECEIPT|MATERIAL_ISSUE|MATERIAL_TRANSFER|SEND_TO_TRANSIT|RECEIVE_FROM_TRANSIT"
        string default_group_account_code "akun lawan default, kode COA grup"
        boolean require_reason
        boolean disabled
    }
    STOCK_ADJUSTMENT_REASON {
        uuid stock_adjustment_reason_id PK
        string code UK "HILANG|RUSAK|KEDALUWARSA|SALAH_HITUNG"
        string name
        string group_account_code "akun beban, default 5230, kode COA grup"
        string applies_to "RECONCILIATION|ISSUE|BOTH"
        boolean disabled
    }
    ITEM_REORDER {
        uuid item_reorder_id PK
        uuid item_id FK
        uuid company_id FK "turunan dari gudang"
        uuid warehouse_id FK "FK komposit company; UK item_id + warehouse_id"
        decimal warehouse_reorder_level "qty stok"
        decimal warehouse_reorder_qty "qty stok"
        string material_request_type "PURCHASE|TRANSFER"
        boolean disabled
    }
    WAREHOUSE |o--o{ WAREHOUSE : "induk dari"
    WAREHOUSE_TYPE ||--o{ WAREHOUSE : "jenis"
    WAREHOUSE ||--o{ ITEM_REORDER : "per gudang"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `ITEM_DEFAULT`, `ITEM_GROUP_DEFAULT`, `PARTY_ACCOUNT`, `MODE_OF_PAYMENT_ACCOUNT`, `WAREHOUSE` |
| `SETTING_DEFINITION`, `SETTING_VALUE` | [organisasi](../organisasi/data.md) | Pengaturan Operasional (SCR-56) |
| `BANK_ACCOUNT` | [bank](../bank/data.md) | `MODE_OF_PAYMENT_ACCOUNT` |
| `SALES_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `CUSTOMER` |
| `SALES_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ITEM` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `SUPPLIER`, `MODE_OF_PAYMENT` |
| `PURCHASE_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `ITEM`, `WAREHOUSE`, `BATCH` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `CUSTOMER`, `SUPPLIER`, `MODE_OF_PAYMENT` |
| `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PAYMENT_TERMS_LINE` |
| `DOCUMENT_TAX_LINE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `TAX_TEMPLATE_LINE` |
| `TAX_RATE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `TAX_TEMPLATE_LINE` (lewat `tax_code` dan `rate_class`) |
| `SUPPLIER_CERTIFICATE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `SUPPLIER` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `WAREHOUSE`, `ITEM_DEFAULT`, `PARTY_ACCOUNT`, `MASTER_COMPANY_RESTRICTION`, `ITEM_GROUP_DEFAULT`, `CUSTOMER`, `SUPPLIER`, `CUSTOMER_CREDIT_LIMIT`, `MODE_OF_PAYMENT_ACCOUNT`, `ITEM_REORDER` |
| `APP_USER` | [fondasi](../fondasi/data.md) | `SALES_PERSON` |
| `CURRENCY` | [fondasi](../fondasi/data.md) | `PRICE_LIST` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `ITEM_DEFAULT`, `WAREHOUSE` |
| `PURCHASE_ORDER` | [pembelian](../pembelian/data.md) | `SUPPLIER` |
| `MATERIAL_REQUEST_ITEM` | [pembelian](../pembelian/data.md) | `ITEM`, `WAREHOUSE`, `ITEM_REORDER` |
| `SUPPLIER_QUOTATION` | [pembelian](../pembelian/data.md) | `SUPPLIER` |
| `SUPPLIER_QUOTATION_ITEM` | [pembelian](../pembelian/data.md) | `ITEM` |
| `PURCHASE_ORDER_ITEM` | [pembelian](../pembelian/data.md) | `ITEM`, `WAREHOUSE` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `SUPPLIER` |
| `PURCHASE_RECEIPT_ITEM` | [pembelian](../pembelian/data.md) | `ITEM`, `WAREHOUSE`, `BATCH`, `SERIAL_NO` |
| `QUOTATION` | [penjualan](../penjualan/data.md) | `CUSTOMER` |
| `SALES_ORDER` | [penjualan](../penjualan/data.md) | `CUSTOMER`, `PRICE_LIST`, `SALES_PERSON` |
| `QUOTATION_ITEM` | [penjualan](../penjualan/data.md) | `ITEM`, `UOM` |
| `SALES_ORDER_ITEM` | [penjualan](../penjualan/data.md) | `ITEM`, `WAREHOUSE`, `PRICING_RULE` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `CUSTOMER` |
| `DELIVERY_NOTE_ITEM` | [penjualan](../penjualan/data.md) | `ITEM`, `WAREHOUSE`, `BATCH`, `SERIAL_NO` |
| `STOCK_LEDGER_ENTRY` | [stok](../stok/data.md) | `WAREHOUSE`, `ITEM`, `BATCH`, `SERIAL_NO` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `STOCK_ENTRY_TYPE`, `STOCK_ADJUSTMENT_REASON` |
| `STOCK_ENTRY_ITEM` | [stok](../stok/data.md) | `ITEM`, `WAREHOUSE`, `BATCH` |
| `STOCK_RECONCILIATION` | [stok](../stok/data.md) | `STOCK_ADJUSTMENT_REASON` |
| `STOCK_RECONCILIATION_ITEM` | [stok](../stok/data.md) | `ITEM`, `WAREHOUSE` |
| `STOCK_BALANCE` | [stok](../stok/data.md) | `ITEM`, `WAREHOUSE` |
| `STOCK_VALUATION_LAYER` | [stok](../stok/data.md) | `ITEM`, `WAREHOUSE` |
| `STOCK_REPOST_REQUEST` | [stok](../stok/data.md) | `ITEM`, `WAREHOUSE` |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `ITEM` |
| `VENDOR_VERIFICATION` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `SUPPLIER` |
| `SERVICE_CONTRACT` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `SUPPLIER` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-028 | COMPANY_DEFAULT_ACCOUNT: satu baris per (`company_id`, `account_role`); akun milik Company yang sama, `is_group = false`, berstatus ACTIVE, dan memenuhi syarat akun peran (§5.2.1). `DEFAULT_BANK` harus akun yang terhubung ke BANK_ACCOUNT milik Company tersebut. | Unique index + composite FK `(company_id, account_id)` + validasi service saat simpan. |
| DR-032 | **Nilai pengaturan** (struktur **Usulan**). Paling banyak satu baris `ACTIVE` dan satu baris `PENDING_APPROVAL` per `setting_key`, PT, dan project. Project hanya diisi bersama PT. `follows_parent` hanya untuk baris PT atau project, tanpa nilai. Penyetuju bukan pengajunya. Baris lama menjadi `SUPERSEDED`, tidak diubah nilainya dan tidak dihapus. | UK parsial `NULLS NOT DISTINCT` per status + CHECK. Jenis nilai, tingkat terendah, alasan, dan kewajiban orang kedua diperiksa service (OPS-VAL-074). |
| DR-033 | **Pengelola pengaturan** (struktur **Usulan**). Setiap baris SETTING_DEFINITION menunjuk satu kode hak akses yang boleh mengubah nilainya. Pengaturan yang dijaga hanya dikelola `ops_settings.manage`, `group_param.manage` (CFG-P), atau `company.manage` (CFG-B), yang ketiganya dipegang Finance Administrator (DOC-25 K93), sehingga pemilik modul tidak dapat mengubahnya. | FK ke PERMISSION + CHECK. Cakupan project pengubah diperiksa service (ACC-VAL-014). |
| DR-038 | **Pengaturan yang melonggarkan pemeriksaan keuangan dijaga** (DOC-25 K93; nama kunci **Usulan**). CFG-P01, P02, P03, P05, P06, P08 dan CFG-B07, B08, B09, B13 memakai `requires_second_approval = true`. CFG-P04 tidak dijaga, karena hanya peringatan. CFG-P terendah di tingkat grup dan CFG-B di tingkat PT. Tanpa nilai yang berlaku, sistem memakai nilai bawaan di SETTING_DEFINITION, sehingga pemisahan tugas menyala sejak awal. | CHECK pengelola (DR-033) dan penyetuju bukan pengaju (DR-032); kewajiban orang kedua diperiksa service (OPS-VAL-074, ACC-VAL-013). |
| DR-039 | **File master tingkat grup disimpan sekali** (DOC-25 K98). `IMPORT_BATCH.company_id` kosong untuk master yang berlaku di semua PT (barang, pemasok, pelanggan, satuan), dan kosong dianggap nilai yang sama. File yang isinya sama tidak dapat disimpan dua kali lewat PT berbeda. Jenis master mana yang tingkat grup ditentukan layanan, mengikuti DOC-19. | UK dan indeks unik parsial dengan NULLS NOT DISTINCT; sisanya service. |
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. |
| DR-OPS-005 | Master grup yang memiliki baris MASTER_COMPANY_RESTRICTION hanya dapat dipakai dokumen PT yang terdaftar. | Validasi service saat simpan/submit. |
| DR-OPS-009 | Konversi UOM > 0 dan dalam kategori sama; satuan baris harus memiliki konversi ke `stock_uom_id` (ITEM_UOM atau UOM_CONVERSION); `must_be_whole_number` menolak qty pecahan. | CHECK + validasi service. |
| DR-OPS-010 | Satu baris pengaturan per PT: ITEM_DEFAULT `(item_id, company_id)`, ITEM_GROUP_DEFAULT `(item_group_id, company_id)`, PARTY_ACCOUNT `(party_type, pihak, company_id)`, CUSTOMER_CREDIT_LIMIT `(customer_id, company_id)`, MODE_OF_PAYMENT_ACCOUNT `(mode_of_payment_id, company_id)`. | Unique index. |
| DR-OPS-011 | ITEM_PRICE tidak tumpang tindih untuk `(item_id, price_list_id, uom_id, customer_id, supplier_id, batch_id)` yang sama. | Exclusion constraint `EXCLUDE USING gist (... WITH =, daterange(valid_from, valid_to, '[]') WITH &&)` dengan `btree_gist`; kolom nullable dinormalisasi lewat `COALESCE` ke UUID nol. |
| DR-OPS-012 | Pohon (ITEM_GROUP, CUSTOMER_GROUP, SUPPLIER_GROUP, TERRITORY, SALES_PERSON, WAREHOUSE) tanpa siklus; induk `is_group = true`; WAREHOUSE induk di PT sama; node grup tidak dapat dipilih di dokumen/master anak. | Trigger + FK komposit untuk WAREHOUSE. |
| DR-OPS-013 | Master yang sudah dipakai tidak dihapus; kolom terkunci (ITEM: `item_kind`, `stock_uom_id`, `valuation_method`, `has_batch_no`, `has_serial_no`; WAREHOUSE: `company_id`) tidak dapat diubah setelah ada SLE. | FK `ON DELETE RESTRICT` + trigger guard yang mengecek keberadaan SLE. |
| DR-OPS-025 | Barang `has_batch_no` wajib `batch_id` di setiap baris stok dan SLE; batch kedaluwarsa memblokir pengeluaran (peringatan bila CFG-ST06). Barang `has_serial_no` wajib `serial_no_id`, satu baris per serial (`stock_qty = 1`); serial hanya dapat dikeluarkan dari gudang tempatnya berada. | Validasi service; status SERIAL_NO diperbarui dalam transaksi posting. |
| DR-OPS-027 | Σ `PAYMENT_TERMS_LINE.invoice_portion` = 100 per template; Σ `PAYMENT_SCHEDULE.payment_amount` = `grand_total` dan Σ `invoice_portion` = 100 per dokumen. Pengecualian (K30): template dengan `fixed_amount`, dan jadwal PROPERTY_SALE yang mengikuti DR-OPS-040. | Validasi service saat simpan. |
| DR-OPS-030 | Referensi polimorfik (`master_type`+`master_id`, `link_type`+`link_id`, `document_type`+`document_id`, `document_line_id`) harus menunjuk record yang ada, di PT yang sama bila record per PT. | Trigger validasi per tipe; tidak ada FK fisik. |
| DR-OPS-031 | Kolom pihak eksplisit: tepat satu kolom pihak terisi sesuai `party_type` (PARTY_ACCOUNT, PARTY_BANK_ACCOUNT, PAYMENT_ENTRY); tepat satu `address_id`/`contact_id` di PARTY_ADDRESS_LINK. | CHECK `num_nonnulls(...) = 1`. |
| DR-OPS-032 | Hanya ITEM `STOCK` yang membentuk SLE dan STOCK_BALANCE; NON_STOCK dibebankan langsung; FIXED_ASSET wajib Asset Category dan diteruskan ke modul aset (P2). Barang `is_sales_item = false` tidak dapat di dokumen jual, `is_purchase_item = false` tidak dapat di dokumen beli. | Validasi service. |
| DR-OPS-033 | Gudang pada baris dokumen adalah node daun, aktif, bukan tipe transit kecuali langkah transit; gudang dengan saldo ≠ 0 tidak dapat dinonaktifkan. | Validasi service + cek STOCK_BALANCE. |
| DR-OPS-061 | **Tarif pajak** (struktur **Usulan**). Per `tax_code` dan `rate_class` hanya satu tarif `APPROVED` yang berlaku pada satu tanggal, dan paling banyak satu yang menunggu persetujuan. Tarif 0–100 dan pengali tidak lebih dari 1. `group_account_code` wajib untuk PPh. Baris `APPROVED` punya penyetuju yang bukan pengajunya, dan sesudahnya hanya `valid_until` yang terisi. | EXCLUDE masa berlaku untuk baris `APPROVED`, UK parsial untuk baris menunggu, CHECK; pengisian `valid_until` oleh service. |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5; [DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5.10 untuk pengaturan dan DR-032, DR-033, DR-038, DR-039. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
