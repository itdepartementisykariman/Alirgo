# Data: Stok, opname, dan valuasi (M13, M16)

Tabel mutasi dan buku stok dibuat di M13, tabel opname dan antrean repost di M16. Dari modul lain dipakai `ITEM`, `WAREHOUSE`, `STOCK_ENTRY_TYPE`, dan `STOCK_ADJUSTMENT_REASON` (master-data), `ORG_UNIT` (project), `PROPERTY_UNIT` (penjualan-unit), serta `VOUCHER`. Kolom opname belum lengkap ([terbuka 11](terbuka.md#3-pertentangan-antar-dokumen), [terbuka 19](terbuka.md#4-yang-belum-ada-di-dokumen)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Mutasi dan opname

```mermaid
erDiagram
    STOCK_ENTRY {
        uuid stock_entry_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT, sisi asal"
        uuid target_project_id FK "ORG_UNIT tipe PROJECT tujuan, transfer project, boleh gudang sama"
        uuid series_id FK
        string document_number UK
        date posting_date
        time posting_time
        uuid stock_entry_type_id FK
        string purpose "salinan STOCK_ENTRY_TYPE.purpose"
        uuid source_warehouse_id FK "WAREHOUSE asal default"
        uuid target_warehouse_id FK "WAREHOUSE tujuan default"
        uuid stock_adjustment_reason_id FK
        uuid material_request_id FK "MR transfer atau pemakaian sumber"
        decimal total_outgoing_value
        decimal total_incoming_value
        decimal value_difference
        string status "DRAFT|SUBMITTED|CANCELLED"
        string transfer_status "NOT_APPLICABLE|IN_TRANSIT|COMPLETED, turunan"
        int posting_version
        uuid voucher_id FK "VOUCHER mutasi persediaan"
        uuid integration_message_id FK
        uuid amended_from FK "STOCK_ENTRY asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    STOCK_ENTRY_ITEM {
        uuid stock_entry_item_id PK
        uuid company_id FK
        uuid stock_entry_id FK
        int line_no
        uuid material_request_item_id FK "baris MR sumber"
        uuid item_id FK
        uuid uom_id FK
        decimal conversion_factor
        decimal qty
        decimal stock_qty
        uuid source_warehouse_id FK "WAREHOUSE asal, FK komposit company"
        uuid target_warehouse_id FK "WAREHOUSE tujuan, FK komposit company"
        uuid batch_id FK
        uuid serial_no_id FK
        decimal basic_rate "rate per stock_qty"
        decimal valuation_rate
        decimal amount
        uuid account_id FK "akun lawan beban atau penerimaan, FK komposit"
        uuid cost_center_id FK
    }
    STOCK_RECONCILIATION {
        uuid stock_reconciliation_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid series_id FK
        string document_number UK
        date posting_date
        time posting_time
        string purpose "OPENING_STOCK|STOCK_RECONCILIATION"
        uuid stock_adjustment_reason_id FK "wajib bila STOCK_RECONCILIATION"
        uuid account_id FK "akun selisih 5230 atau akun saldo awal, FK komposit"
        uuid cost_center_id FK
        decimal difference_amount
        string status "DRAFT|SUBMITTED|CANCELLED"
        int posting_version
        uuid voucher_id FK "VOUCHER selisih persediaan"
        uuid integration_message_id FK
        uuid amended_from FK "STOCK_RECONCILIATION asal"
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    STOCK_RECONCILIATION_ITEM {
        uuid stock_reconciliation_item_id PK
        uuid company_id FK
        uuid stock_reconciliation_id FK
        int line_no
        uuid item_id FK
        uuid warehouse_id FK "FK komposit company"
        uuid batch_id FK
        uuid serial_no_id FK
        decimal qty "qty hitung fisik, satuan stok"
        decimal valuation_rate "rate baru atau rate saldo awal"
        decimal current_qty "qty buku pada jam snapshot opname"
        decimal current_valuation_rate "turunan"
        decimal quantity_difference
        decimal amount_difference
    }
    STOCK_ENTRY_ITEM_ALLOCATION {
        uuid stock_entry_item_allocation_id PK
        uuid company_id FK
        uuid stock_entry_item_id FK "baris pemakaian"
        string target_type "UNIT|SITE, SITE = Kawasan"
        uuid property_unit_id FK "wajib bila UNIT"
        decimal stock_qty "satuan stok, sama dengan baris pemakaian"
        string status "ACTIVE|REPLACED"
        uuid replaced_by_id FK "baris pengganti"
        string reason "wajib bila mengganti"
        uuid allocated_by FK
        timestamptz allocated_at
    }
    STOCK_ENTRY ||--|{ STOCK_ENTRY_ITEM : berisi
    STOCK_ENTRY_ITEM ||--o{ STOCK_ENTRY_ITEM_ALLOCATION : "dibagi ke unit"
    STOCK_ENTRY_ITEM_ALLOCATION |o--o| STOCK_ENTRY_ITEM_ALLOCATION : "diganti oleh"
    STOCK_ENTRY |o--o{ STOCK_ENTRY : "amend dari"
    STOCK_RECONCILIATION ||--|{ STOCK_RECONCILIATION_ITEM : berisi
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| STOCK_ENTRY_ITEM_ALLOCATION | Pembagian satu baris pemakaian bahan bangunan ke unit atau Kawasan (28 Des 2026, DOC-25 K44; struktur **Usulan**). | Hanya untuk `purpose` MATERIAL_ISSUE. Nilai tidak disimpan: `stock_qty` ÷ qty baris × nilai SLE baris itu, sehingga ikut berubah bila ada repost. Mengubah pembagian = baris lama REPLACED dan baris baru ACTIVE (DR-OPS-049, DR-OPS-050). |

## Buku stok dan valuasi

```mermaid
erDiagram
    STOCK_LEDGER_ENTRY {
        uuid stock_ledger_entry_id PK
        bigint sle_seq UK "urutan sisip monotonik per database tenant"
        uuid company_id FK
        uuid item_id FK
        uuid warehouse_id FK "FK komposit company"
        uuid project_id FK "ORG_UNIT tipe PROJECT, bagian kunci valuasi item gudang project"
        date posting_date
        time posting_time
        timestamptz posting_datetime "turunan untuk urutan dan indeks"
        string document_type "DELIVERY_NOTE|PURCHASE_RECEIPT|PURCHASE_INVOICE|STOCK_ENTRY|STOCK_RECONCILIATION"
        uuid document_id "polimorfik"
        uuid document_line_id "baris dokumen, polimorfik"
        uuid batch_id FK
        uuid serial_no_id FK
        decimal qty_change "positif masuk, negatif keluar, satuan stok"
        decimal incoming_rate "rate masuk, fakta"
        decimal valuation_rate "rate kunci item gudang project setelah baris ini, turunan"
        decimal stock_value_difference "perubahan nilai, turunan untuk baris keluar"
        decimal qty_after "saldo qty kunci item gudang project setelah baris, turunan"
        decimal value_after "saldo nilai kunci item gudang project setelah baris, turunan"
        boolean is_cancelled "true pada baris pembalik akibat pembatalan"
        uuid reverses_stock_ledger_entry_id FK "baris asal yang dibalik"
        int recalc_version "naik setiap repost menulis ulang kolom turunan"
        timestamptz created_at
    }
    STOCK_BALANCE {
        uuid stock_balance_id PK
        uuid company_id FK
        uuid item_id FK
        uuid warehouse_id FK "FK komposit company"
        uuid project_id FK "ORG_UNIT tipe PROJECT; UK item_id + warehouse_id + project_id"
        decimal actual_qty "sigma qty_change SLE"
        decimal reserved_qty "SO belum dikirim"
        decimal ordered_qty "PO belum diterima"
        decimal requested_qty "MR belum dipenuhi"
        decimal projected_qty "actual + ordered + requested - reserved"
        decimal stock_value "sigma stock_value_difference SLE"
        decimal valuation_rate "rata-rata bergerak saat ini per kunci"
        bigint last_sle_seq "watermark rekonsiliasi"
        int row_version
    }
    STOCK_VALUATION_LAYER {
        uuid stock_valuation_layer_id PK
        uuid company_id FK
        uuid item_id FK
        uuid warehouse_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT, bagian kunci lapisan"
        uuid batch_id FK "opsional, rincian bukan kunci"
        uuid stock_ledger_entry_id FK "SLE penerimaan pembentuk lapisan"
        timestamptz posting_datetime "urutan FIFO"
        decimal incoming_qty
        decimal incoming_rate
        decimal remaining_qty "berkurang saat dikonsumsi"
        decimal remaining_value
        boolean is_exhausted
    }
    STOCK_REPOST_REQUEST {
        uuid stock_repost_request_id PK
        uuid company_id FK
        uuid item_id FK
        uuid warehouse_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT; satu permintaan aktif per item gudang project"
        timestamptz from_posting_datetime "titik mulai hitung ulang"
        string trigger_document_type
        uuid trigger_document_id
        string status "QUEUED|RUNNING|COMPLETED|FAILED"
        int attempt_count
        text error_message
        timestamptz queued_at
        timestamptz completed_at
    }
    STOCK_LEDGER_ENTRY }o--|| STOCK_BALANCE : "diagregasi ke"
    STOCK_LEDGER_ENTRY |o--o| STOCK_LEDGER_ENTRY : membalik
    STOCK_LEDGER_ENTRY |o--o| STOCK_VALUATION_LAYER : "membentuk lapisan FIFO"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `STOCK_ENTRY` |
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `STOCK_ENTRY_ITEM`, `STOCK_RECONCILIATION` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `STOCK_LEDGER_ENTRY` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `STOCK_ENTRY`, `STOCK_RECONCILIATION` |
| `WAREHOUSE` | [master-data](../master-data/data.md) | `STOCK_LEDGER_ENTRY`, `STOCK_ENTRY_ITEM`, `STOCK_RECONCILIATION_ITEM`, `STOCK_BALANCE`, `STOCK_VALUATION_LAYER`, `STOCK_REPOST_REQUEST` |
| `ITEM` | [master-data](../master-data/data.md) | `STOCK_LEDGER_ENTRY`, `STOCK_ENTRY_ITEM`, `STOCK_RECONCILIATION_ITEM`, `STOCK_BALANCE`, `STOCK_VALUATION_LAYER`, `STOCK_REPOST_REQUEST` |
| `STOCK_ENTRY_TYPE` | [master-data](../master-data/data.md) | `STOCK_ENTRY` |
| `STOCK_ADJUSTMENT_REASON` | [master-data](../master-data/data.md) | `STOCK_ENTRY`, `STOCK_RECONCILIATION` |
| `BATCH` | [master-data](../master-data/data.md) | `STOCK_ENTRY_ITEM`, `STOCK_LEDGER_ENTRY` |
| `SERIAL_NO` | [master-data](../master-data/data.md) | `STOCK_LEDGER_ENTRY` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `STOCK_LEDGER_ENTRY`, `STOCK_BALANCE`, `STOCK_ENTRY`, `STOCK_RECONCILIATION`, `STOCK_VALUATION_LAYER`, `STOCK_REPOST_REQUEST` |
| `PURCHASE_RECEIPT` | [pembelian](../pembelian/data.md) | `STOCK_LEDGER_ENTRY` |
| `MATERIAL_REQUEST` | [pembelian](../pembelian/data.md) | `STOCK_ENTRY` |
| `MATERIAL_REQUEST_ITEM` | [pembelian](../pembelian/data.md) | `STOCK_ENTRY_ITEM` |
| `PROPERTY_UNIT` | [penjualan-unit](../penjualan-unit/data.md) | `STOCK_ENTRY_ITEM_ALLOCATION` |
| `DELIVERY_NOTE` | [penjualan](../penjualan/data.md) | `STOCK_LEDGER_ENTRY` |
| `VOUCHER` | [voucher](../voucher/data.md) | `STOCK_ENTRY`, `STOCK_RECONCILIATION` |
| `WORKFLOW_INSTANCE` | [voucher](../voucher/data.md) | `STOCK_RECONCILIATION` (WFT-07) |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-001 | Seluruh entitas SA-12–SA-20 berada di database tenant tanpa kolom `tenant_id`; job (reorder, repost, posting GL) wajib membawa konteks tenant. | Request dan job mengambil rute serta status `ACTIVE` dari `erp_master`, lalu membuka koneksi ke database tenant dengan kredensial khusus tenant; job tanpa tenant atau tenant tidak `ACTIVE` ditolak. |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. |
| DR-OPS-008 | Per baris: `qty > 0` (negatif hanya pada dokumen `is_return`, dan pada **baris potongan** di tagihan kontraktor ke akun uang muka 1161 atau retensi 2165, DOC-25 K84), `conversion_factor > 0`, `stock_qty = qty × conversion_factor`, `amount = qty × rate` setelah pembulatan RP-002. | CHECK constraint + library pembulatan bersama. |
| DR-OPS-009 | Konversi UOM > 0 dan dalam kategori sama; satuan baris harus memiliki konversi ke `stock_uom_id` (ITEM_UOM atau UOM_CONVERSION); `must_be_whole_number` menolak qty pecahan. | CHECK + validasi service. |
| DR-OPS-014 | STOCK_LEDGER_ENTRY append-only: tanpa DELETE; kolom fakta (`item_id`, `warehouse_id`, `document_*`, `posting_*`, `qty_change`, `incoming_rate`, `batch_id`, `serial_no_id`, `project_id`) tidak di-UPDATE. Pembatalan dokumen menambah baris pembalik (`qty_change` berlawanan, `is_cancelled = true`, `reverses_stock_ledger_entry_id`) pada `posting_date` dokumen asal. | Grant INSERT/SELECT untuk role aplikasi; UPDATE kolom turunan hanya role job repost (column-level grant) + trigger penolak. |
| DR-OPS-015 | `STOCK_BALANCE.actual_qty = Σ SLE.qty_change` dan `stock_value = Σ SLE.stock_value_difference` per kunci `(item_id, warehouse_id, project_id)`; `reserved/ordered/requested_qty` = sisa terbuka SO/PO/MR SUBMITTED. | Diperbarui di transaksi posting yang sama; job rekonsiliasi harian membandingkan dengan `last_sle_seq`. |
| DR-OPS-016 | Bila CFG-ST02 = Tidak, `qty_after ≥ 0` per kunci item + gudang + project di setiap titik waktu, termasuk setelah transaksi mundur tanggal (semua SLE sesudahnya pada kunci yang sama tetap ≥ 0); stok project lain di gudang yang sama tidak dapat dipakai tanpa transfer project. | Validasi saat posting dengan lock STOCK_BALANCE kunci terkait; untuk mundur tanggal cek `MIN(qty_after)` SLE sesudahnya + `qty_change`. |
| DR-OPS-017 | Valuasi rata-rata bergerak dihitung per kunci item + gudang + project (BR-OPS-004): baris masuk `valuation_rate_baru = (value_before + qty_in × incoming_rate) / (qty_before + qty_in)`; baris keluar memakai `valuation_rate` saat itu, `stock_value_difference = qty_change × valuation_rate`. FIFO memakai STOCK_VALUATION_LAYER pada kunci yang sama. Transfer project mengeluarkan dari kunci asal pada rate kunci asal dan memasukkan ke kunci tujuan pada rate yang sama. Metode per item dikunci setelah transaksi. | Library valuasi tunggal dipakai posting dan repost; pembulatan rate skala 9, nilai skala 6. |
| DR-OPS-018 | Transaksi atau pembatalan dengan `posting_datetime` lebih awal dari SLE terakhir pada kunci item + gudang + project membuat STOCK_REPOST_REQUEST untuk kunci itu; job asinkron menghitung ulang kolom turunan SLE sesudahnya dan memposting voucher penyesuaian GL (selisih HPP/persediaan) dengan idempotency key per `(document, recalc_version)`. Laporan nilai stok menandai kunci item + gudang + project yang repost-nya belum selesai. Mundur lebih dari CFG-ST07 hari tanpa `stock.backdate` (OPS-VAL-031), ke gudang yang sedang dibekukan karena opname (CFG-ST05, OPS-VAL-032), atau ke periode CLOSED ditolak. | Antrean + lock per item + gudang + project; retry dengan backoff; status FAILED masuk monitor integrasi. |
| DR-OPS-019 | Persediaan perpetual: per PT per akun persediaan per project, Σ `stock_value_difference` SLE (gudang dengan `stock_account_id` tersebut, `project_id` sama) = saldo GL akun itu pada project tersebut, setelah repost selesai. | Butir checklist tutup periode otomatis (CLOSE_CHECKLIST_ITEM `AUTOMATED`); selisih hanya peringatan, tidak menahan (17 Des 2026, DOC-25 K11). |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. |
| DR-OPS-021 | VOUCHER dari dokumen operasional: satu PT, `project` dari header di setiap baris, seimbang per project (transfer antar-project lewat INTER_PROJECT). | Validasi posting Accounting (ACC-VAL-034). |
| DR-OPS-025 | Barang `has_batch_no` wajib `batch_id` di setiap baris stok dan SLE; batch kedaluwarsa memblokir pengeluaran (peringatan bila CFG-ST06). Barang `has_serial_no` wajib `serial_no_id`, satu baris per serial (`stock_qty = 1`); serial hanya dapat dikeluarkan dari gudang tempatnya berada. | Validasi service; status SERIAL_NO diperbarui dalam transaksi posting. |
| DR-OPS-032 | Hanya ITEM `STOCK` yang membentuk SLE dan STOCK_BALANCE; NON_STOCK dibebankan langsung; FIXED_ASSET wajib Asset Category dan diteruskan ke modul aset (P2). Barang `is_sales_item = false` tidak dapat di dokumen jual, `is_purchase_item = false` tidak dapat di dokumen beli. | Validasi service. |
| DR-OPS-033 | Gudang pada baris dokumen adalah node daun, aktif, bukan tipe transit kecuali langkah transit; gudang dengan saldo ≠ 0 tidak dapat dinonaktifkan. | Validasi service + cek STOCK_BALANCE. |
| DR-OPS-034 | Stock Entry: gudang asal dan tujuan milik PT yang sama; untuk transfer, kunci asal (gudang, project) ≠ kunci tujuan (gudang, project) — gudang sama boleh bila project berbeda (transfer project, BR-OPS-004); perpindahan antar-PT ditolak (gunakan DN ↔ PR). | FK komposit + CHECK. |
| DR-OPS-035 | `reserved_qty`, `ordered_qty`, `requested_qty` di STOCK_BALANCE diperbarui saat submit/cancel/close SO, PO, MR dan saat dokumen hilir mengurangi sisa terbuka. | Dalam transaksi yang sama dengan perubahan status dokumen. |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). |
| DR-OPS-049 | Σ `stock_qty` baris ACTIVE per STOCK_ENTRY_ITEM ≤ `stock_qty` baris itu; sisanya dihitung "belum dibagi". Unit milik PT yang sama dan berada di project atau tahap project pemakaian. `property_unit_id` terisi bila dan hanya bila `target_type = UNIT`. | CHECK untuk sasaran, FK komposit untuk PT; jumlah dan project divalidasi service dengan baris pemakaian dikunci. |
| DR-OPS-050 | Pembagian tidak membentuk SLE atau voucher dan tidak mengubah STOCK_ENTRY. Baris yang diganti tidak dihapus dan selalu menunjuk baris penggantinya. Selama Stock Entry masih Draft, pembagian belum masuk tabel ini; barisnya dibuat saat dokumen di-Submit (**Usulan**), supaya draf tetap bisa dihapus. Bila Stock Entry dibatalkan, pembagiannya tidak lagi dihitung. Pembagian unit yang sudah diserahkan tidak dapat diubah; aturan ini baru aktif setelah serah terima unit dibangun. | Trigger hanya-tambah + CHECK + validasi service; kolom selain `status` dan `replaced_by_id` tidak dapat diubah. |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
