# Data: Pembelian (M14)

Tabel yang dibuat di M14: permintaan (`MATERIAL_REQUEST`), penawaran, pesanan, penerimaan, dan anggaran proyek (lima tabel `BUDGET_*`). Belanja langsung tidak punya tabel sendiri. Dokumen itu adalah `PURCHASE_INVOICE` dengan `is_direct_purchase = true`, di [faktur-pembayaran](../faktur-pembayaran/data.md), termasuk kolom `over_limit_reason` (DR-OPS-064).

`DOCUMENT_APPROVAL` sudah dihapus dari DOC-20. Persetujuan disimpan di tabel `WORKFLOW_*` milik modul [voucher](../voucher/data.md) (DOC-06 §5.4A, DOC-25 K50), dan dokumennya punya kolom `workflow_state` serta `workflow_instance_id` (DR-OPS-055). Yang bisa berubah: nilai `material_request_type` ([terbuka 12](terbuka.md#3-pertentangan-antar-dokumen)). Kolom status kirim PO dan kota pada harga masih usulan di DOC-20 §4.6A ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)).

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
        uuid budget_category_id FK "kategori pekerjaan (DOC-25 K47)"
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
        uuid budget_category_id FK "ikut baris MR (DOC-25 K47)"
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
    PURCHASE_ORDER |o--o{ PURCHASE_RECEIPT : diterima
    PURCHASE_ORDER ||--|{ PURCHASE_ORDER_ITEM : berisi
    PURCHASE_ORDER |o--o{ PURCHASE_ORDER : "amend dari"
    PURCHASE_RECEIPT ||--|{ PURCHASE_RECEIPT_ITEM : berisi
    PURCHASE_RECEIPT |o--o{ PURCHASE_RECEIPT : "retur atau amend dari"
    PURCHASE_ORDER_ITEM |o--o{ PURCHASE_RECEIPT_ITEM : "sumber baris"
```

## Anggaran proyek (RAB)

Dasar: DOC-25 K47 dan K72. Dipakai SCR-74. Struktur tabelnya **Usulan**, dipakai mulai sekarang dan dikunci 15 Januari 2027 (DOC-25 K98).

```mermaid
erDiagram
    BUDGET_CATEGORY {
        uuid budget_category_id PK
        string code UK
        string name
        string scope "BUILDING|SITE"
        int sort_order
        string status "ACTIVE|INACTIVE"
    }
    BUDGET_VERSION {
        uuid budget_version_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        int version_no
        string status "DRAFT|SUBMITTED|APPROVED|REJECTED|SUPERSEDED"
        string revision_reason "wajib mulai versi 2"
        boolean tax_included "file asal termasuk PPN; amount tetap sebelum PPN"
        decimal source_total "total di file asal, sebelum PPN; opsional (K72)"
        uuid source_attachment_id FK "file RAB asal"
    }
    BUDGET_LINE {
        uuid budget_line_id PK
        uuid company_id FK
        uuid budget_version_id FK
        uuid budget_category_id FK
        uuid sub_project_id FK "cluster atau blok, opsional"
        decimal amount
    }
    BUDGET_MANUAL_USAGE {
        uuid budget_manual_usage_id PK
        uuid company_id FK
        uuid project_id FK
        uuid budget_category_id FK
        string kind "BEFORE_GO_LIVE|CONTRACT"
        string contract_no "wajib untuk CONTRACT"
        string contract_no_key "nomor tanpa spasi dan tanda baca"
        uuid supplier_id FK "opsional"
        decimal amount "nilai penuh SPK dan addendum"
        date usage_date
        string note
    }
    BUDGET_OVERRUN_LOG {
        uuid budget_overrun_log_id PK
        uuid company_id FK
        uuid project_id FK
        uuid budget_version_id FK
        uuid budget_category_id FK
        string document_type "MATERIAL_REQUEST|PURCHASE_ORDER|PURCHASE_INVOICE|BUDGET_MANUAL_USAGE|DISBURSEMENT_VOUCHER"
        uuid document_id "polimorfik"
        decimal remaining_amount "sisa saat diajukan"
        decimal document_amount
        decimal overrun_amount
        string reason_code "PRICE_INCREASE|VOLUME_INCREASE|ADDITIONAL_WORK|BUDGET_NOT_REVISED|OTHER"
        string reason_note "opsional; diisi untuk OTHER (K72)"
        uuid filled_by FK
        timestamptz filled_at
    }

    BUDGET_VERSION ||--|{ BUDGET_LINE : berisi
    BUDGET_CATEGORY ||--o{ BUDGET_LINE : kategori
    BUDGET_CATEGORY ||--o{ BUDGET_MANUAL_USAGE : kategori
    BUDGET_CATEGORY |o--o{ MATERIAL_REQUEST_ITEM : kategori
    BUDGET_CATEGORY |o--o{ PURCHASE_ORDER_ITEM : kategori
    BUDGET_VERSION ||--o{ BUDGET_OVERRUN_LOG : "dilampaui"
    BUDGET_CATEGORY ||--o{ BUDGET_OVERRUN_LOG : kategori
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| BUDGET_CATEGORY | Master kategori pekerjaan tingkat grup, delapan isi awal (DOC-25 K47). | Yang sudah dipakai dinonaktifkan, tidak dihapus. |
| BUDGET_VERSION | RAB satu PT di satu project, berversi. | Satu versi APPROVED per PT per project (K72). Versi yang disetujui hanya-baca. `source_total` dibandingkan dengan jumlah baris; beda hanya diperingatkan (OPS-VAL-072). |
| BUDGET_LINE | Nilai RAB per kategori, boleh per cluster atau blok. | Kontrol di tingkat project per kategori; cluster atau blok hanya untuk rincian. |
| BUDGET_MANUAL_USAGE | Pemakaian yang tidak berasal dari dokumen di sistem: belanja sebelum go-live dan SPK di luar sistem. | Setelah SPK dibuat di sistem, baris CONTRACT digantikan SERVICE_CONTRACT. Baris CONTRACT wajib punya lampiran SPK; satu lampiran cukup untuk semua baris dengan PT dan nomor SPK yang sama. Baris tidak dihapus. Perubahan nilai dan alasannya dicatat di AUDIT_EVENT (K72). |
| BUDGET_OVERRUN_LOG | Alasan dan angka saat dokumen melebihi sisa RAB (K34). | Tidak diubah setelah dokumen diajukan. Kelebihan yang bertambah membuat baris baru. `reason_note` wajib bila alasannya OTHER (K72). |

Sisa RAB tidak disimpan. Nilainya dihitung dari dokumen (BR-OPS-036 di DOC-18), supaya tidak ada dua angka yang bisa berbeda.

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `MATERIAL_REQUEST`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_RECEIPT` |
| `DOCUMENT_TAX_LINE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER` |
| `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER` |
| `PURCHASE_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER_ITEM`, `PURCHASE_RECEIPT_ITEM`, `BUDGET_CATEGORY` (tanpa PO) |
| `PAYMENT_ENTRY_REFERENCE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PURCHASE_ORDER` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `MATERIAL_REQUEST`, `SUPPLIER_QUOTATION`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT`, `BUDGET_VERSION`, `BUDGET_LINE`, `BUDGET_MANUAL_USAGE`, `BUDGET_OVERRUN_LOG` |
| `APP_USER` | [fondasi](../fondasi/data.md) | `BUDGET_OVERRUN_LOG` |
| `INTEGRATION_MESSAGE` | [integrasi](../integrasi/data.md) | `PURCHASE_RECEIPT` |
| `SUPPLIER` | [master-data](../master-data/data.md) | `PURCHASE_ORDER`, `SUPPLIER_QUOTATION`, `PURCHASE_RECEIPT`, `BUDGET_MANUAL_USAGE` |
| `ITEM` | [master-data](../master-data/data.md) | `MATERIAL_REQUEST_ITEM`, `SUPPLIER_QUOTATION_ITEM`, `PURCHASE_ORDER_ITEM`, `PURCHASE_RECEIPT_ITEM` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `MATERIAL_REQUEST_ITEM`, `PURCHASE_ORDER_ITEM`, `PURCHASE_RECEIPT_ITEM` |
| `ITEM_REORDER` | [master-data](../master-data/data.md) | `MATERIAL_REQUEST_ITEM` |
| `BATCH` | [master-data](../master-data/data.md) | `PURCHASE_RECEIPT_ITEM` |
| `SERIAL_NO` | [master-data](../master-data/data.md) | `PURCHASE_RECEIPT_ITEM` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `MATERIAL_REQUEST`, `PURCHASE_ORDER`, `PURCHASE_RECEIPT`, `BUDGET_VERSION`, `BUDGET_LINE`, `BUDGET_MANUAL_USAGE`, `BUDGET_OVERRUN_LOG` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `PURCHASE_RECEIPT` |
| `STOCK_LEDGER_ENTRY` | [stok](../stok/data.md) | `PURCHASE_RECEIPT` |
| `STOCK_ENTRY` | [stok](../stok/data.md) | `MATERIAL_REQUEST` |
| `STOCK_ENTRY_ITEM` | [stok](../stok/data.md) | `MATERIAL_REQUEST_ITEM` |
| `DISBURSEMENT_VOUCHER_ALLOCATION` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `BUDGET_CATEGORY` |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `BUDGET_VERSION` (file RAB asal), `BUDGET_MANUAL_USAGE` (SPK) |
| `WORKFLOW_INSTANCE` | [voucher](../voucher/data.md) | `MATERIAL_REQUEST`, `PURCHASE_ORDER`, `BUDGET_VERSION` |
| `VOUCHER` | [voucher](../voucher/data.md) | `PURCHASE_RECEIPT` |
| `SERVICE_CONTRACT` | [spk-pengeluaran](../spk-pengeluaran/data.md) | `MATERIAL_REQUEST` |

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
| DR-OPS-028 | Belanja langsung: `update_stock = true` → baris STOCK wajib `warehouse_id` dan PI membentuk SLE (CFG-PU03 tidak berlaku); `is_direct_purchase = true` → tanpa `purchase_order_item_id`/`purchase_receipt_item_id`; `paid_by_employee = true` → `payee_user_id` atau `payee_name` wajib dan `account_id` = **2160** Utang penggantian karyawan (bukan 2110); `is_paid = true` → `mode_of_payment_id`, `bank_account_id` (atau akun kas kecil **1111** PT), `paid_amount = grand_total`. `paid_by_employee` dan `is_paid` tidak boleh keduanya true. `supplier_id` wajib kecuali salah satu dari `is_direct_purchase` atau `paid_by_employee` bernilai true. | CHECK + validasi service. |
| DR-OPS-029 | Cek batas kredit saat submit SO (dan SI bila `bypass_credit_limit_check_at_sales_order`): piutang terbuka + SO belum ditagih + dokumen ini ≤ `credit_limit` PT; hasil `WARNED`/`BLOCKED` sesuai CFG-SL03; bypass memerlukan persetujuan lewat modul workflow (WFT-06). | Validasi service; hasil disimpan di `credit_check_result`. |
| DR-OPS-035 | `reserved_qty`, `ordered_qty`, `requested_qty` di STOCK_BALANCE diperbarui saat submit/cancel/close SO, PO, MR dan saat dokumen hilir mengurangi sisa terbuka. | Dalam transaksi yang sama dengan perubahan status dokumen. |
| DR-OPS-052 | Satu BUDGET_VERSION berstatus APPROVED per PT per project (indeks unik parsial, diubah K72), dan `version_no` unik per PT per project. `project_id` selalu project induk; dokumen di sub-project dihitung ke induknya. UK `(budget_version_id, budget_category_id, sub_project_id)` di BUDGET_LINE dan `(company_id, project_id, contract_no_key, budget_category_id)` untuk BUDGET_MANUAL_USAGE jenis CONTRACT, keduanya NULLS NOT DISTINCT. `contract_no_key` = `contract_no` dalam huruf besar, tanpa spasi dan tanda baca. BUDGET_OVERRUN_LOG hanya bisa ditambah. `budget_category_id` pada baris MR, PO, dan PI tanpa PO wajib di project properti; kategori PO sama dengan baris MR asalnya kecuali diubah dengan alasan. | UK + validasi service. |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |
| DR-OPS-063 | **Nomor faktur pemasok yang mirip dianggap sama** (cara menyimpannya **Usulan**). Untuk PURCHASE_INVOICE biasa, nomor faktur unik per PT dan pemasok dengan dua cara membandingkan, keduanya tanpa membedakan huruf besar: (1) tanpa spasi, sama seperti DR-OPS-058, sehingga `INV 01` = `INV01`; (2) spasi dan tanda baca dianggap pemisah yang sama, sehingga `INV-01` = `inv 01` = `INV/01`. Angkanya tidak digabung, jadi `1/12` dan `11/2` tetap berbeda. Yang hanya berbeda karena ada atau tidaknya tanda baca (`INV-01` dan `INV01`) **diperingatkan** layanan, tidak ditolak. | Dua UK parsial `WHERE NOT is_opening AND status <> 'CANCELLED'`, supaya faktur yang dibatalkan dapat dimasukkan ulang dengan nomor yang sama (DOC-25 K98); peringatan oleh service. |
| DR-OPS-064 | **Alasan belanja di atas batas** (DOC-25 K85). `PURCHASE_INVOICE.over_limit_reason` hanya boleh terisi bila `is_direct_purchase = true`, dan isinya tidak boleh kosong. Layanan mewajibkannya untuk dua peringatan: barang di atas CFG-PU02 yang sudah dibayar dengan kas kecil atau uang pribadi (OPS-VAL-080), dan jenis biaya di atas CFG-PU13 (OPS-VAL-045). Nilai batasnya dibaca saat dokumen diajukan (K74). | CHECK `ck_purchase_invoice_alasan_batas`; batasnya diperiksa layanan |
| DR-OPS-075 | **Yang disetujui sama dengan yang tersimpan** (DOC-25 K98). Tujuh dokumen beserta barisnya terkunci sejak diajukan: BUDGET_VERSION, UNIT_OPENING_COST, PROJECT_SALES_APPROVAL, UNIT_CHANGE_REQUEST, SALE_ADDENDUM, SALE_CANCELLATION, dan OPENING_BALANCE_IMPORT. Yang tetap boleh berubah hanya kolom alur dan audit, serta: bukti pajak addendum **selama SUBMITTED**, `tax_reported_at`, potongan pembatalan **selama APPROVED** (Finance proyek menetapkannya setelah DBO menyetujui, R-47.2) beserta voucher dan Payment Entry pengembaliannya, voucher hasil impor, dan dokumen hasil di OPENING_PARTY_LINE. Koreksi: ditolak dulu (REJECTED), kembali ke DRAFT, lalu diajukan ulang; yang sudah APPROVED dikoreksi lewat versi atau pengajuan baru, kecuali UNIT_OPENING_COST (DR-OPS-051). Impor saldo awal terkunci sejak PENDING_APPROVAL, dan setelah POSTED hanya dapat menjadi REVERSED. Status disetujui dan sesudahnya wajib punya `workflow_instance_id`, supaya penyetujunya selalu dapat dilihat. PROPERTY_SALE tidak termasuk, karena tahapnya terus berjalan; harganya dijaga layanan. | Trigger `tg_draft_guard` dan `tg_opening_guard`, serta CHECK `riwayat`. Kecocokan riwayat dengan dokumennya diperiksa layanan. |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
