# Entity Relationship Diagram (ERD) dan Model Data Logis

## Modul Sales, Purchase, Warehouse/Stock, dan Inventory — ERP ISYKARIMAN GROUP

| Atribut | Nilai |
|---|---|
| ID dokumen | DOC-20 |
| Status | Ditetapkan (7 Des 2026, penerapan usulan) sebagai model data logis baseline |
| Versi | 0.3.8 |
| Tanggal | 19 Desember 2026 |
| Tingkat model | Logis; target PostgreSQL (T2 Solution Blueprint, ditetapkan), satu database per tenant ditambah database pusat `erp_master` (ERD Accounting §3, MT-01–MT-10; menggantikan "satu database bersama, schema per tenant" D-02 sejak 19 Des 2026, DOC-25 K28) — desain fisik (DDL) disusun tim engineering pada tahap berikutnya (§10) |
| Pemilik | System Analyst / Data Architect |
| Pembaca | Product Owner, Finance, tim Sales/Purchasing/Gudang, Engineering, QA |
| Sumber | `Katalog-Master-Data_DOC-19.md` (DOC-19: D-OPS-01–10, MD-xxx, OPS-VAL-001–014, COA §6), `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18: FR-MD/SL/PU/ST/IN, BR-OPS-004), `Model-Data-Accounting_DOC-06.md` (konvensi MT/MC, SA-0–SA-11, DR-001–DR-027), `Spesifikasi-Fungsional_DOC-09.md` (FD-17, FD-30, FD-33, FD-34–FD-41), `Struktur-Organisasi_DOC-13.md` (§1A, D-ORG-01–18), paket keputusan penerapan usulan 7 Des 2026 |
| Dokumen terkait | `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18, kebutuhan modul), `Katalog-Master-Data_DOC-19.md` (DOC-19) |
| Referensi pola | ERPNext (Item, Bin, Stock Ledger Entry, Item Default, Party Account, Payment Entry, inter-company DN/PR) dan Odoo (`stock.quant`, `stock.valuation.layer`, `stock.move`, `account.payment`) sebagai **acuan perilaku**, bukan platform (D-ORG-10) |

### Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 07-12-2026 | Draft awal ERD logis modul operasional. Area subjek baru **SA-12–SA-19** melanjutkan ERD Accounting. 71 entitas kanonik (bersama DOC-18) + 1 entitas pendukung (STOCK_REPOST_REQUEST). Aturan integritas DR-OPS-001–DR-OPS-037, keputusan desain D-OPS-DM-01–D-OPS-DM-14, pertanyaan desain QD-OPS-01–QD-OPS-16. |
| 0.2 | 07-12-2026 | Penerapan usulan: D-OPS-DM-01–14 dan QD-OPS-01–16 ditetapkan/ditutup; QD-OPS-02 dan D-OPS-DM-12 diubah menjadi kunci saldo dan valuasi **item + gudang + project** (`project_id` FK ORG_UNIT di STOCK_BALANCE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST; UK/indeks; DR-OPS-015–018; §6.1–6.2; diagram SA-19); batch/serial sebagai rincian, bukan kunci valuasi; transfer project dalam gudang yang sama; STOCK_REPOST_REQUEST menjadi entitas kanonik (72 entitas); pola jurnal §3.2 memakai 2155 (aset), 2160 (utang penggantian karyawan), 1111 (kas kecil), 3900 (saldo awal), 5240 (pembulatan); peta SA §2 ditautkan ke FR DOC-18. |
| 0.2.1 | 08-12-2026 | Atribut `print_locale` (P1) pada CUSTOMER dan SUPPLIER untuk bahasa dokumen cetak (FR-065, FSD R-42.10). |
| 0.2.2 | 10-12-2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber dan Dokumen terkait); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. Blok `erDiagram` tidak berubah, sehingga file turunan ERD tidak perlu dibangun ulang. |
| 0.2.3 | 11-12-2026 | Rujukan CFG-PU01–PU10 dan QD-OPS-12 (persetujuan PO bertingkat). Model data tidak berubah, sehingga file turunan ERD tidak perlu dibangun ulang. |
| 0.2.4 | 11-12-2026 | Catatan SALES_INVOICE dan PURCHASE_RECEIPT: DN atau PR boleh menyusul bila dibayar lebih dulu tanpa DP. Model data tidak berubah, sehingga file turunan ERD tidak perlu dibangun ulang. |
| 0.2.5 | 11-12-2026 | QD-OPS-12: nilai CFG-PU10 dan CFG-PU07. Model data tidak berubah. |
| 0.2.6 | 12-12-2026 | PAYMENT_ENTRY: verified_by, verified_at. |
| 0.3 | 15-12-2026 | Hasil meeting Procurement (DOC-26): §4.6A entitas **usulan** SPK (SERVICE_CONTRACT, _ADDENDUM, PROGRESS_OPNAME, HANDOVER_CERTIFICATE), VENDOR_VERIFICATION, DISBURSEMENT_VOUCHER (+ _ALLOCATION), dan atribut usulan PO/PR; MATERIAL_REQUEST disetujui PM; QD-OPS-12 diselaraskan. Belum masuk baseline 71 entitas dan belum ada DDL. |
| 0.3.1 | 16-12-2026 | DISBURSEMENT_VOUCHER_ALLOCATION: alokasi lintas PT diputuskan (DOC-25 TA-08). |
| 0.3.2 | 16-12-2026 | OQ-OPS-11 ditutup (audit 16 Des 2026). |
| 0.3.3 | 17-12-2026 | Audit arsitektur: PURCHASE_ORDER approval selalu wajib (SPV, Kepala Procurement ≥ CFG-PU10); DOCUMENT_APPROVAL dan DISBURSEMENT_VOUCHER ditandai Perlu konfirmasi (model persetujuan, dokumen pembentuk jurnal antar-PT); §4.6A belum boleh dibangun dan tanpa kolom tenant (MT-03); DR-OPS-020 format kunci idempotensi disatukan. |
| 0.3.4 | 17-12-2026 | Komentar kolom UOM_CATEGORY, ITEM_GROUP_DEFAULT, MATERIAL_REQUEST, dan STOCK_RECONCILIATION_ITEM (qty pada jam snapshot); DR-OPS-018 batas mundur; §4.6A klausul mutlak dan rujukan FR. Struktur tabel tidak berubah (DOC-14 §3.68). |
| 0.3.5 | 17-12-2026 | PURCHASE_RECEIPT (CBD), SALES_INVOICE, DR-OPS-023, DR-OPS-036: pasangan SI ↔ PI antar-PT menunggu FR-SL-015 (P2). Struktur tabel tidak berubah (DOC-14 §3.69). |
| 0.3.6 | 17-12-2026 | DOCUMENT_APPROVAL digantikan WORKFLOW_*; DISBURSEMENT_VOUCHER membentuk jurnal antar-PT saat otorisasi. DR-OPS-019 hanya peringatan. Struktur tabel tidak berubah (DOC-14 §3.70). |
| 0.3.7 | 17-12-2026 | Catatan SALES_INVOICE: surat jalan selalu lebih dulu. Struktur tabel tidak berubah (DOC-14 §3.71). |
| 0.3.8 | 19-12-2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). Header, §1.2, `print_locale`, `sle_seq`, DR-OPS-001. Struktur tabel bisnis tidak berubah. |

> ERD ini menurunkan katalog master DOC-19 dan kebutuhan modul DOC-18 menjadi entitas, atribut, kunci, kardinalitas, dan kendala integritas. Sejak v0.2 seluruh keputusan D-OPS (DOC-19), D-OPS-DM, dan QD-OPS di dokumen ini **ditetapkan (7 Des 2026, penerapan usulan)**. Format NPWP/NITKU ditetapkan 16 Des 2026 (standar DJP, OQ-OPS-11 ditutup). Entitas milik ERD Accounting (COMPANY, ACCOUNT, ORG_UNIT, APP_USER, VOUCHER, INTEGRATION_MESSAGE, ATTACHMENT, NUMBERING_SERIES, BANK_ACCOUNT, COST_CENTER, CURRENCY) **tidak didefinisikan ulang**; di diagram mereka hanya muncul sebagai ujung relasi.

---

## 1. Ruang lingkup dan konvensi

### 1.1 Ruang lingkup

| Termasuk | Tidak termasuk (fase berikutnya atau modul lain) |
|---|---|
| Master barang, satuan, kelompok, merek, batch, serial (MD-001–003, MD-060–071 kecuali varian/bundle) | Varian barang, atribut, Product Bundle (MD-066–068, P2) |
| Master pihak: pelanggan, pemasok, kelompok, wilayah, tenaga penjual, alamat, kontak, akun pihak, rekening pihak, batas kredit (MD-012–013, MD-020–027, MD-040–042) | Sales Partner, label pihak, Supplier Scorecard, Incoterm, template syarat (MD-010–011, MD-024, MD-028, MD-044) |
| Harga, aturan harga, syarat bayar, cara bayar, template pajak (MD-004–008, MD-029–030, MD-064) | Modul pajak lengkap (e-Faktur/Coretax), PPh potong pungut |
| Gudang, jenis gudang, jenis mutasi stok, alasan penyesuaian, titik pesan ulang (MD-069, MD-080–082, MD-087) | Putaway Rule, Quality Inspection, Driver/Vehicle, Delivery Trip (MD-083–085) |
| Dokumen penjualan: Quotation, Sales Order, Delivery Note | CRM (Lead, Opportunity), POS |
| Dokumen pembelian: Material Request, Supplier Quotation, Purchase Order, Purchase Receipt | Landed cost, subcontracting, blanket order |
| Dokumen Accounting dari alur operasional: Sales Invoice, Purchase Invoice, Payment Entry (D-OPS-07, FD-33) | Modul aset tetap (Asset Category MD-072 hanya dirujuk sebagai kolom cadangan) |
| Mutasi stok, opname, buku stok, saldo stok, lapisan valuasi FIFO, antrean repost | Manufaktur (BOM, Work Order), master karyawan (HR) |

### 1.2 Konvensi yang diwarisi dari ERD Accounting

Seluruh konvensi **MT-01–MT-10** dan **MC-01–MC-10** pada `Model-Data-Accounting_DOC-06.md` §3–§4 berlaku tanpa perubahan. Yang paling relevan:

| ID | Konvensi | Penerapan di modul operasional |
|---|---|---|
| MT-02, MT-03 | Satu database `tenant_<kode>_db` per tenant (diubah 19 Des 2026, DOC-25 K28); tabel tenant **tidak** memiliki kolom `tenant_id` | Semua entitas SA-12–SA-19 berada di database tenant. `tenant_id` hanya muncul di artefak yang keluar dari database tenant (pesan antrean/outbox, job, path file, cache key, log, file ekspor). |
| MT-07, MC-02 | Data per PT memiliki `company_id NOT NULL`; FK ke data per PT memakai **FK komposit `(company_id, <id>)`** | Contoh: `DELIVERY_NOTE_ITEM (company_id, warehouse_id)` → `WAREHOUSE (company_id, warehouse_id)`; `ITEM_DEFAULT (company_id, income_account_id)` → `ACCOUNT (company_id, account_id)`. Gudang atau akun milik PT lain ditolak oleh database. |
| MT-08 | Modul dalam monolith berbagi database tenant sehingga FK nyata lintas modul dapat dipakai | Dokumen operasional memakai FK nyata ke ORG_UNIT (project), ACCOUNT, VOUCHER, NUMBERING_SERIES. |
| MC-01 | PK surrogate `uuid <nama>_id`; kode bisnis adalah unique key terpisah | `ITEM.item_id` PK, `ITEM.item_code` UK. |
| MC-03 | Nominal `decimal(24,6)`, tanpa floating point | Nominal, qty, dan nilai stok `decimal(24,6)`; faktor konversi UOM dan rate valuasi `decimal(24,9)` (presisi lebih tinggi untuk mencegah akumulasi selisih pembulatan, pola ERPNext). Presisi tampilan dari ACCOUNTING_SETUP. |
| MC-04 | `timestamptz` UTC; `posting_date` bertipe `date` | Dokumen stok menambah `posting_time` (waktu lokal tenant) untuk urutan buku stok. |
| MC-05, D-OPS-10 | Master tidak dihapus fisik; FK `ON DELETE RESTRICT` | Master memakai `disabled` (boolean) sesuai DOC-19. |
| MC-06 | Entitas append-only tidak dapat di-UPDATE/DELETE oleh role aplikasi | STOCK_LEDGER_ENTRY (dengan pengecualian kolom turunan, D-OPS-DM-10). |
| MC-07 | Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) tidak digambar ulang pada master | Pada dokumen transaksi `created_by` dan `submitted_by` tetap digambar karena dipakai aturan bisnis (pemisahan tugas, approval). |
| MC-08 | Status sebagai kode enumerasi teks | `status` dokumen: `DRAFT`, `SUBMITTED`, `CANCELLED`. |

### 1.3 Konvensi tambahan modul operasional

| ID | Konvensi | Alasan |
|---|---|---|
| OC-01 | **Tingkat grup vs per PT.** Master tingkat grup (D-OPS-01: ITEM, ITEM_GROUP, BRAND, UOM, CUSTOMER, SUPPLIER, PRICE_LIST, dsb.) **tidak** memiliki `company_id`. Pembatasan ke PT tertentu disimpan di MASTER_COMPANY_RESTRICTION (`master_type` + `master_id` + `company_id`); tanpa baris = berlaku untuk semua PT. | Satu kode barang/pihak untuk seluruh grup (D-OPS-01, D-ORG-13). |
| OC-02 | **Pengaturan per PT sebagai baris anak** dengan `company_id` dan FK komposit ke akun/gudang PT: ITEM_DEFAULT, ITEM_GROUP_DEFAULT, PARTY_ACCOUNT, CUSTOMER_CREDIT_LIMIT, MODE_OF_PAYMENT_ACCOUNT, ITEM_REORDER. | D-OPS-02; pola ERPNext Item Default / Party Account. |
| OC-03 | **Data per PT**: WAREHOUSE dan semua dokumen transaksi memiliki `company_id`. Baris dokumen menyalin `company_id` header agar FK komposit dapat dipakai di tingkat baris. | D-OPS-03, D-OPS-08, MT-07. |
| OC-04 | **Nama kolom FK = nama PK tujuan** (`item_id`, `warehouse_id`, `customer_id`, `account_id`, `company_id`, `series_id`, `voucher_id`). Pengecualian: `project_id` (FK ORG_UNIT tipe PROJECT), `parent_id` (pohon), kolom pengguna berakhiran `_by` atau `_user_id`, dan **FK berperan** bila satu tabel merujuk entitas yang sama lebih dari sekali atau perannya perlu dibedakan (mis. `stock_uom_id`, `income_account_id`, `source_warehouse_id`, `represents_company_id`); keterangannya selalu menyebut entitas tujuan. | Konsistensi dan penyambungan FK otomatis oleh alat viewer. |
| OC-05 | **Header dokumen standar**: `company_id`, `project_id`, `series_id`, `document_number`, `posting_date`, `status`, status turunan, `amended_from`, `created_by`, `submitted_by`; dokumen yang membentuk GL juga `voucher_id`, `integration_message_id`, `posting_version`. | D-OPS-08, FD-17, FD-33. |
| OC-06 | **Baris dokumen standar**: `item_id`, `uom_id`, `conversion_factor`, `qty`, `stock_qty`, `rate`, `amount`, `warehouse_id`, referensi baris dokumen sumber, `batch_id`/`serial_no_id` bila barang dilacak. | Pola ERPNext. |
| OC-07 | Referensi ke beberapa kemungkinan induk: **FK eksplisit nullable + CHECK tepat satu** bila induk ≤ 4 jenis; **polimorfik** (`document_type` + `document_id`, divalidasi trigger) untuk entitas anak generik lintas banyak dokumen. | D-OPS-DM-07. |

---

## 2. Peta area subjek

Penomoran melanjutkan ERD Accounting (SA-0–SA-11 sudah dipakai). Kolom **FR DOC-18** menautkan area subjek ke kebutuhan fungsional modul operasional (DOC-18 §6) dan desain fungsional FSD (FD-34–FD-41); kolom **MD / keputusan** merujuk DOC-19 dan kebutuhan Accounting yang sudah ada.

| Kode | Area subjek | Entitas | Jumlah | Tingkat | MD / keputusan | FR DOC-18 (FD FSD) |
|---|---|---|---|---|---|---|
| SA-12 | Master barang dan satuan | UOM, UOM_CATEGORY, UOM_CONVERSION, ITEM, ITEM_UOM, ITEM_GROUP, ITEM_GROUP_DEFAULT, ITEM_DEFAULT, ITEM_BARCODE, ITEM_SUPPLIER, BRAND, BATCH, SERIAL_NO, MASTER_COMPANY_RESTRICTION | 14 | Grup + anak per PT | MD-001–003, MD-042, MD-060–065, MD-070–071; D-OPS-01, D-OPS-02, D-OPS-04, D-OPS-10; OPS-VAL-001–005, 008, 010, 014 | FR-MD-001–005, FR-MD-007, FR-IN-012, FR-ST-012, FR-ST-015 (FD-34) |
| SA-13 | Pihak (pelanggan, pemasok, alamat, kontak, akun pihak) | CUSTOMER, CUSTOMER_GROUP, TERRITORY, SALES_PERSON, SUPPLIER, SUPPLIER_GROUP, PARTY_ACCOUNT, CUSTOMER_CREDIT_LIMIT, PARTY_BANK_ACCOUNT, ADDRESS, CONTACT, PARTY_ADDRESS_LINK | 12 | Grup + anak per PT | MD-012–013, MD-020–023, MD-025–027, MD-040–041; D-OPS-01, D-OPS-02, D-OPS-09; OPS-VAL-006, 011, 013 | FR-MD-001, FR-MD-003–005, FR-MD-009, FR-SL-005 (FD-34, FD-35) |
| SA-14 | Harga, syarat bayar, dan pajak | PRICE_LIST, ITEM_PRICE, PRICING_RULE, PAYMENT_TERMS_TEMPLATE, PAYMENT_TERMS_LINE, MODE_OF_PAYMENT, MODE_OF_PAYMENT_ACCOUNT, TAX_TEMPLATE, TAX_TEMPLATE_LINE, ITEM_TAX_TEMPLATE | 10 | Grup + anak per PT | MD-004–008, MD-029–030, MD-043, MD-064; OPS-VAL-009; CFG-P07 | FR-MD-008, FR-SL-002, FR-SL-004, FR-PU-004 (FD-34, FD-35, FD-36) |
| SA-15 | Gudang dan master stok | WAREHOUSE, WAREHOUSE_TYPE, STOCK_ENTRY_TYPE, STOCK_ADJUSTMENT_REASON, ITEM_REORDER | 5 | Per PT (gudang) + grup | MD-069, MD-080–082, MD-086–087; D-OPS-03; OPS-VAL-007, 012; CFG-ST | FR-ST-001, FR-ST-003–004, FR-ST-009, FR-ST-013–014 (FD-34, FD-38) |
| SA-16 | Transaksi penjualan | QUOTATION, QUOTATION_ITEM, SALES_ORDER, SALES_ORDER_ITEM, DELIVERY_NOTE, DELIVERY_NOTE_ITEM | 6 | Per PT | D-OPS-05, D-OPS-07–09; CFG-SL01–SL07; FR-033–FR-035 (integrasi GL) | FR-SL-001–004, FR-SL-007–008, FR-SL-012–015, FR-ST-007 (sisi asal antar-PT), FR-IN-003 (FD-35, FD-38, FD-41) |
| SA-17 | Transaksi pembelian | MATERIAL_REQUEST, MATERIAL_REQUEST_ITEM, SUPPLIER_QUOTATION, SUPPLIER_QUOTATION_ITEM, PURCHASE_ORDER, PURCHASE_ORDER_ITEM, PURCHASE_RECEIPT, PURCHASE_RECEIPT_ITEM, DOCUMENT_APPROVAL | 9 | Per PT | D-OPS-05–09; CFG-PU01–PU13; OQ-OPS-10 (ditutup) | FR-PU-001–006, FR-PU-008–009, FR-PU-014–015, FR-ST-007 (sisi tujuan antar-PT), FR-ST-013 (FD-36, FD-38, FD-41) |
| SA-18 | Pembayaran dan dokumen Accounting (SI/PI/PE, milik Accounting, D-OPS-07) | SALES_INVOICE, SALES_INVOICE_ITEM, PURCHASE_INVOICE, PURCHASE_INVOICE_ITEM, PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE, PAYMENT_SCHEDULE, DOCUMENT_TAX_LINE | 8 | Per PT | FR-059, FD-33, FD-30 (antar-PT), D-OPS-06, D-OPS-07; OQ-IKG-05, OQ-IKG-06 (ditutup) | FR-SL-006, FR-SL-009–011, FR-PU-007, FR-PU-010–013, FR-IN-007 (FD-33, FD-35, FD-36, FD-37) |
| SA-19 | Buku stok dan valuasi | STOCK_ENTRY, STOCK_ENTRY_ITEM, STOCK_RECONCILIATION, STOCK_RECONCILIATION_ITEM, STOCK_LEDGER_ENTRY, STOCK_BALANCE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST | 8 | Per PT | D-OPS-04, D-OPS-05; BR-OPS-004 (kunci item + gudang + project); CFG-ST01–ST08; MD-082, MD-087 | FR-MD-006, FR-ST-002–011, FR-IN-001–002, FR-IN-004–006, FR-IN-008–011 (FD-38, FD-39, FD-40, FD-41) |
| | **Total entitas kanonik** | | **72** | | | |

---

## 3. ERD tingkat tinggi

### 3.1 ERD tingkat tinggi modul operasional

```mermaid
erDiagram
    COMPANY ||--o{ WAREHOUSE : memiliki
    COMPANY ||--o{ ITEM_DEFAULT : "pengaturan barang per PT"
    COMPANY ||--o{ PARTY_ACCOUNT : "akun pihak per PT"
    COMPANY ||--o{ MASTER_COMPANY_RESTRICTION : "PT yang diizinkan"
    ITEM_GROUP ||--o{ ITEM : mengelompokkan
    UOM ||--o{ ITEM : "satuan stok"
    ITEM ||--o{ ITEM_DEFAULT : "default per PT"
    ITEM ||--o{ ITEM_PRICE : "harga"
    PRICE_LIST ||--o{ ITEM_PRICE : berisi
    CUSTOMER ||--o{ PARTY_ACCOUNT : "akun piutang"
    SUPPLIER ||--o{ PARTY_ACCOUNT : "akun utang"
    CUSTOMER ||--o{ QUOTATION : menerima
    QUOTATION |o--o{ SALES_ORDER : "menjadi"
    CUSTOMER ||--o{ SALES_ORDER : memesan
    SALES_ORDER |o--o{ DELIVERY_NOTE : dikirim
    DELIVERY_NOTE |o--o{ SALES_INVOICE : ditagih
    SALES_ORDER |o--o{ SALES_INVOICE : ditagih
    MATERIAL_REQUEST |o--o{ PURCHASE_ORDER : dipenuhi
    SUPPLIER ||--o{ PURCHASE_ORDER : menerima
    PURCHASE_ORDER |o--o{ PURCHASE_RECEIPT : diterima
    PURCHASE_RECEIPT |o--o{ PURCHASE_INVOICE : ditagih
    SALES_INVOICE |o--o{ PAYMENT_ENTRY : dilunasi
    PURCHASE_INVOICE |o--o{ PAYMENT_ENTRY : dibayar
    DELIVERY_NOTE |o--o| PURCHASE_RECEIPT : "pasangan antar-PT"
    SALES_INVOICE |o--o| PURCHASE_INVOICE : "pasangan antar-PT"
    WAREHOUSE ||--o{ STOCK_LEDGER_ENTRY : "mutasi di"
    ITEM ||--o{ STOCK_LEDGER_ENTRY : "mutasi barang"
    DELIVERY_NOTE ||--o{ STOCK_LEDGER_ENTRY : "keluar stok"
    PURCHASE_RECEIPT ||--o{ STOCK_LEDGER_ENTRY : "masuk stok"
    PURCHASE_INVOICE |o--o{ STOCK_LEDGER_ENTRY : "belanja langsung"
    STOCK_ENTRY ||--o{ STOCK_LEDGER_ENTRY : "mutasi internal"
    STOCK_RECONCILIATION ||--o{ STOCK_LEDGER_ENTRY : opname
    STOCK_LEDGER_ENTRY }o--|| STOCK_BALANCE : "diagregasi ke"
    ORG_UNIT ||--o{ SALES_ORDER : "project header"
    ORG_UNIT ||--o{ STOCK_LEDGER_ENTRY : "project mutasi"
    ORG_UNIT ||--o{ STOCK_BALANCE : "project kunci saldo"
    DELIVERY_NOTE |o--o| VOUCHER : "membentuk GL"
    PURCHASE_RECEIPT |o--o| VOUCHER : "membentuk GL"
    STOCK_ENTRY |o--o| VOUCHER : "membentuk GL"
    STOCK_RECONCILIATION |o--o| VOUCHER : "membentuk GL"
    SALES_INVOICE |o--o| VOUCHER : "membentuk GL"
    PURCHASE_INVOICE |o--o| VOUCHER : "membentuk GL"
    PAYMENT_ENTRY |o--o| VOUCHER : "membentuk GL"
    INTEGRATION_MESSAGE |o--o| VOUCHER : membentuk
```

Catatan:

- Relasi dokumen → STOCK_LEDGER_ENTRY bersifat polimorfik (`document_type` + `document_id`, D-OPS-DM-07); digambar per dokumen agar alur terbaca.
- Relasi dokumen hilir ke hulu (mis. DELIVERY_NOTE ke SALES_ORDER) diwujudkan di tingkat **baris** (`DELIVERY_NOTE_ITEM.sales_order_item_id`), sehingga satu dokumen hilir dapat menggabungkan beberapa dokumen hulu dan sebaliknya.
- Hanya dokumen yang memengaruhi nilai persediaan, piutang, utang, atau kas yang membentuk VOUCHER: DN, PR, SE, SR (lewat kontrak FD-17) dan SI, PI, PE (dokumen Accounting, D-OPS-07). Quotation, SO, MR, SQ, PO tidak membentuk GL.

### 3.2 Pola jurnal per dokumen (persediaan perpetual, D-OPS-05/06)

| Dokumen | Jurnal yang dibentuk (project dari header) | Sumber akun |
|---|---|---|
| Purchase Receipt barang STOCK | Dr 1150 Persediaan / Cr 2150 Barang diterima belum ditagih | `WAREHOUSE.stock_account_id`; 2150 dari pengaturan PT |
| Purchase Receipt barang FIXED_ASSET ≥ CFG-ST04 | Dr 1210 Aset tetap / Cr 2155 Aset diterima belum ditagih (bukan 2150) | baris PR `account_id`; 2155 dari pengaturan PT |
| Purchase Invoice (dengan PR) | Dr 2150 (atau Dr 2155 untuk aset) / Dr 1140 PPN masukan / Cr 2110 Utang usaha | baris PI `account_id`; `PURCHASE_INVOICE.account_id` |
| Purchase Invoice `update_stock` (belanja langsung) | Dr 1150 / Dr 1140 / Cr 2110 (pemasok); Cr **2160** Utang penggantian karyawan bila `paid_by_employee`; Cr **1111** Kas kecil (atau 1112.nn) bila `is_paid` | D-OPS-DM-05, DR-OPS-028 |
| Payment Entry penggantian karyawan | Dr 2160 / Cr 1112.nn | `PAYMENT_ENTRY.account_id` = 2160 |
| Purchase Invoice barang NON_STOCK | Dr 5210 dsb. Beban / Dr 1140 / Cr 2110 | `ITEM_DEFAULT.expense_account_id` |
| Delivery Note | Dr 5120 HPP / Cr 1150 Persediaan, senilai `stock_value_difference` | baris DN `account_id`; `WAREHOUSE.stock_account_id` |
| Sales Invoice | Dr 1120 Piutang usaha / Cr 4130 (barang) atau 4110 (jasa) / Cr 2130 PPN keluaran | `SALES_INVOICE.account_id`; baris SI `account_id` |
| Payment Entry | Terima: Dr 1112.nn / Cr 1120 (sisa → 2120). Bayar: Dr 2110 (sisa → 1160) / Cr 1112.nn | `BANK_ACCOUNT.gl_account_id`; `PAYMENT_ENTRY.account_id` |
| Stock Entry (pemakaian/penerimaan lain) | Dr beban / Cr 1150 atau sebaliknya | baris SE `account_id` |
| Stock Entry (transfer antar-gudang beda akun / antar-project, termasuk transfer project dalam gudang yang sama) | Dr 1150 (gudang tujuan, project tujuan) / Cr 1150 (gudang asal, project asal) + baris INTER_PROJECT 1190 bila project berbeda | DR-021 Accounting, BR-OPS-004 |
| Stock Reconciliation | Dr/Cr 1150 ↔ 5230 Selisih persediaan (opname) atau Cr 3900 Saldo awal sementara (cut-over, `purpose = OPENING_STOCK`) | `STOCK_RECONCILIATION.account_id` |
| Semua dokumen pembentuk GL | Selisih pembulatan voucher Dr/Cr 5240 Selisih pembulatan | Akun round-off Company |
| DN ↔ PR antar-PT (D-OPS-09) | PT asal: Dr 1130 Piutang antar-PT / Cr 1150. PT tujuan: Dr 1150 / Cr 2140 Utang antar-PT, senilai harga pokok | DR-027 Accounting, DR-OPS-023 |

Kode akun 1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, 5240 **ditetapkan (7 Des 2026)** di DOC-19 §6 (OQ-OPS-07 ditutup); kode dapat disesuaikan di workshop COA tanpa perubahan model. Matriks lengkap per dokumen: DOC-18 §8.

---

## 4. ERD per area subjek

### 4.1 SA-12 Master barang dan satuan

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

    UOM_CATEGORY ||--o{ UOM : mengelompokkan
    UOM ||--o{ UOM_CONVERSION : "satuan asal"
    UOM ||--o{ UOM_CONVERSION : "satuan tujuan"
    ITEM_GROUP |o--o{ ITEM_GROUP : "induk dari"
    ITEM_GROUP ||--o{ ITEM : mengelompokkan
    ITEM_GROUP ||--o{ ITEM_GROUP_DEFAULT : "default per PT"
    COMPANY ||--o{ ITEM_GROUP_DEFAULT : "PT"
    BRAND |o--o{ ITEM : merek
    UOM ||--o{ ITEM : "satuan stok"
    ITEM ||--|{ ITEM_UOM : "konversi per barang"
    UOM ||--o{ ITEM_UOM : dipakai
    ITEM ||--o{ ITEM_DEFAULT : "pengaturan per PT"
    COMPANY ||--o{ ITEM_DEFAULT : "PT"
    WAREHOUSE |o--o{ ITEM_DEFAULT : "gudang default"
    ACCOUNT |o--o{ ITEM_DEFAULT : "akun default"
    ACCOUNT |o--o{ ITEM_GROUP_DEFAULT : "akun default"
    PRICE_LIST |o--o{ ITEM_DEFAULT : "price list default"
    SUPPLIER |o--o{ ITEM_DEFAULT : "pemasok default"
    ORG_UNIT |o--o{ ITEM_DEFAULT : "project default"
    ITEM ||--o{ ITEM_BARCODE : barcode
    UOM |o--o{ ITEM_BARCODE : satuan
    ITEM ||--o{ ITEM_SUPPLIER : "dipasok oleh"
    SUPPLIER ||--o{ ITEM_SUPPLIER : memasok
    ITEM ||--o{ BATCH : "batch"
    SUPPLIER |o--o{ BATCH : "pemasok batch"
    ITEM ||--o{ SERIAL_NO : "nomor seri"
    BATCH |o--o{ SERIAL_NO : "dalam batch"
    WAREHOUSE |o--o{ SERIAL_NO : "lokasi saat ini"
    ITEM_TAX_TEMPLATE |o--o{ ITEM : "pajak barang"
    ITEM_TAX_TEMPLATE |o--o{ ITEM_GROUP : "pajak kelompok"
    ATTACHMENT |o--o{ ITEM : gambar
    COMPANY ||--o{ MASTER_COMPANY_RESTRICTION : "PT diizinkan"
    ITEM ||--o{ MASTER_COMPANY_RESTRICTION : "dibatasi ke PT"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| UOM_CATEGORY | Kategori satuan yang saling dapat dikonversi (berat, volume, unit, waktu). MD-002, P1. | Kosong diperbolehkan pada UOM selama tidak ada konversi lintas satuan. |
| UOM | Satuan barang (MD-001), tingkat grup. | `code` unik (OPS-VAL-001). `must_be_whole_number = true` menolak qty pecahan pada baris dokumen dalam satuan tersebut (DR-OPS-009). |
| UOM_CONVERSION | Faktor konversi global antarsatuan (MD-003), mis. 1 LUSIN = 12 PCS. | `conversion_factor > 0`; `from_uom_id` dan `to_uom_id` dalam kategori sama (OPS-VAL-004); UK `(from_uom_id, to_uom_id)`. Dikalahkan ITEM_UOM untuk barang tertentu. |
| ITEM_GROUP | Pohon kategori barang (MD-061) dengan default pajak dan prefiks penomoran. | Hanya node daun (`is_group = false`) yang dapat dipilih di ITEM (OPS-VAL-005); tanpa siklus (DR-OPS-012). |
| ITEM_GROUP_DEFAULT | Default per PT untuk satu Item Group: gudang, akun pendapatan, akun beban/HPP, akun persediaan (DOC-19 §4.2). | Satu baris per `(item_group_id, company_id)`. Akun dan gudang FK komposit ke PT yang sama; akun harus akun posting bertipe sesuai (OPS-VAL-006). Urutan pengambilan akun: ITEM_DEFAULT → ITEM_GROUP_DEFAULT (menelusuri ke induk) → default PT (DOC-19 §4.4). |
| BRAND | Merek barang (MD-062), P1. | `code` unik. |
| ITEM | Master barang dan jasa tunggal (MD-060) untuk seluruh grup: STOCK, NON_STOCK, FIXED_ASSET (D-OPS-DM-03). | `item_code` unik dan tidak dapat diubah setelah dipakai. Kolom terkunci setelah ada transaksi: `item_kind`, `stock_uom_id`, `valuation_method`, `has_batch_no`, `has_serial_no` (OPS-VAL-003, DR-OPS-013). FIXED_ASSET wajib `asset_category_id` (OPS-VAL-008; kolom cadangan karena modul aset P2). Pembatasan PT lewat MASTER_COMPANY_RESTRICTION. |
| ITEM_UOM | Konversi satuan khusus barang ke satuan stok (MD-003 per item; ERPNext *UOM Conversion Detail*). | Wajib ada satu baris untuk `stock_uom_id` dengan faktor 1; `purchase_uom_id` dan `sales_uom_id` wajib punya baris di sini atau di UOM_CONVERSION (DR-OPS-009). Faktor tidak dapat diubah setelah dipakai transaksi. |
| ITEM_DEFAULT | Pengaturan barang per PT (MD-063): gudang, akun pendapatan, akun beban/HPP, price list, pemasok, project default. | Tepat satu baris per `(item_id, company_id)` (DR-OPS-010). Semua FK berperan memakai FK komposit `(company_id, ...)`; `default_project_id` harus ditugaskan ke PT (ACC-VAL-033). |
| ITEM_BARCODE | Satu atau lebih barcode per barang/satuan (MD-065), P1. | `barcode` unik di tenant (OPS-VAL-010). |
| ITEM_SUPPLIER | Kode barang pemasok, harga acuan, lead time, qty minimum (MD-042), P1. | UK `(item_id, supplier_id)`. Harga resmi tetap di ITEM_PRICE. |
| BATCH | Nomor batch dan kedaluwarsa (MD-070), P1. | UK `(item_id, batch_no)`; hanya untuk ITEM `has_batch_no = true`. Saldo batch per gudang dihitung dari STOCK_LEDGER_ENTRY. Batch kedaluwarsa memblokir pengeluaran (DR-OPS-025). |
| SERIAL_NO | Nomor seri per unit (MD-071), P2. | UK `(item_id, serial_no)`. `company_id`, `warehouse_id`, `status` adalah kolom turunan yang diperbarui saat posting SLE dalam transaksi yang sama. |
| MASTER_COMPANY_RESTRICTION | Daftar PT yang diizinkan memakai master tingkat grup (D-OPS-01, `allowed_company_ids` di DOC-19). Polimorfik: `master_type` + `master_id`. | Tanpa baris untuk suatu master = semua PT. Validasi saat simpan dokumen (OPS-VAL-014, DR-OPS-005). Keberadaan `master_id` dicek trigger sesuai `master_type` (DR-OPS-030). |

### 4.2 SA-13 Pihak: pelanggan, pemasok, alamat, kontak, dan akun pihak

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
        uuid supplier_group_id FK "node daun"
        string tax_id "NPWP"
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

    CUSTOMER_GROUP |o--o{ CUSTOMER_GROUP : "induk dari"
    CUSTOMER_GROUP ||--o{ CUSTOMER : mengelompokkan
    TERRITORY |o--o{ TERRITORY : "induk dari"
    TERRITORY |o--o{ CUSTOMER : wilayah
    SALES_PERSON |o--o{ SALES_PERSON : "atasan dari"
    SALES_PERSON |o--o{ CUSTOMER : "penjual default"
    APP_USER |o--o| SALES_PERSON : "pengguna"
    SUPPLIER_GROUP |o--o{ SUPPLIER_GROUP : "induk dari"
    SUPPLIER_GROUP ||--o{ SUPPLIER : mengelompokkan
    COMPANY |o--o{ CUSTOMER : "diwakili pelanggan internal"
    COMPANY |o--o{ SUPPLIER : "diwakili pemasok internal"
    CUSTOMER |o--o{ PARTY_ACCOUNT : "akun piutang per PT"
    SUPPLIER |o--o{ PARTY_ACCOUNT : "akun utang per PT"
    CUSTOMER_GROUP |o--o{ PARTY_ACCOUNT : "default kelompok"
    SUPPLIER_GROUP |o--o{ PARTY_ACCOUNT : "default kelompok"
    COMPANY ||--o{ PARTY_ACCOUNT : PT
    ACCOUNT ||--o{ PARTY_ACCOUNT : "akun pihak"
    CUSTOMER ||--o{ CUSTOMER_CREDIT_LIMIT : "batas kredit per PT"
    COMPANY ||--o{ CUSTOMER_CREDIT_LIMIT : PT
    CUSTOMER |o--o{ PARTY_BANK_ACCOUNT : rekening
    SUPPLIER |o--o{ PARTY_BANK_ACCOUNT : rekening
    ADDRESS |o--o{ PARTY_ADDRESS_LINK : ditautkan
    CONTACT |o--o{ PARTY_ADDRESS_LINK : ditautkan
    ADDRESS |o--o{ CUSTOMER : "alamat utama"
    CONTACT |o--o{ CUSTOMER : "kontak utama"
    ADDRESS |o--o{ SUPPLIER : "alamat utama"
    CONTACT |o--o{ SUPPLIER : "kontak utama"
    PAYMENT_TERMS_TEMPLATE |o--o{ CUSTOMER : "syarat bayar"
    PAYMENT_TERMS_TEMPLATE |o--o{ SUPPLIER : "syarat bayar"
    PRICE_LIST |o--o{ CUSTOMER : "price list default"
    TAX_TEMPLATE |o--o{ CUSTOMER : "pajak default"
    TAX_TEMPLATE |o--o{ SUPPLIER : "pajak default"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| CUSTOMER_GROUP | Pohon segmentasi pelanggan (MD-021) dengan default price list dan syarat bayar. Default akun piutang per PT disimpan di PARTY_ACCOUNT (`party_type = CUSTOMER_GROUP`); batas kredit hanya per pelanggan per PT, tanpa default per Customer Group (QD-OPS-16 ditutup). | Node grup tidak dapat dipilih (OPS-VAL-005); tanpa siklus. |
| TERRITORY | Pohon wilayah penjualan (MD-022), P1. | Tanpa default akuntansi (DOC-19 §4.8). |
| SALES_PERSON | Pohon tenaga penjual dan atasannya (MD-023), P1. | `user_id` opsional; satu APP_USER maksimal satu SALES_PERSON aktif. Komisi P2. |
| CUSTOMER | Pelanggan tingkat grup (MD-020), termasuk pelanggan internal yang mewakili PT lain. | `customer_code` unik (OPS-VAL-001); peringatan duplikat nama/NPWP (OPS-VAL-011). Bila `is_internal_customer = true`, `represents_company_id` wajib dan tidak sama dengan PT dokumen (OPS-VAL-013, DR-OPS-036); transaksinya menjadi antar-PT (D-OPS-09). Default kosong diwarisi dari CUSTOMER_GROUP saat simpan. `print_locale` (P1) menentukan bahasa dokumen cetak dan email ke pelanggan (FR-065). |
| SUPPLIER_GROUP | Pohon kelompok pemasok (MD-041) dengan default syarat bayar; default akun utang per PT di PARTY_ACCOUNT. | Seperti CUSTOMER_GROUP. |
| SUPPLIER | Pemasok tingkat grup (MD-040), termasuk pemasok internal. | `on_hold` memblokir PO dan/atau pembayaran sesuai `hold_type` sampai `release_date`. Aturan internal sama dengan CUSTOMER. `print_locale` (P1) menentukan bahasa PO yang dicetak/dikirim (FR-065). |
| PARTY_ACCOUNT | Akun piutang/utang per PT untuk pihak atau kelompok pihak (MD-025). | Tepat satu dari `customer_id`, `supplier_id`, `customer_group_id`, `supplier_group_id` terisi sesuai `party_type` (CHECK, DR-OPS-031). UK `(party_type, pihak, company_id)`. Akun bertipe RECEIVABLE untuk pelanggan, PAYABLE untuk pemasok; 1130/2140 hanya untuk pihak internal (DOC-19 §4.9). Tanpa baris = default PT (1120/2110). |
| CUSTOMER_CREDIT_LIMIT | Batas kredit pelanggan per PT (MD-026), P1. | UK `(customer_id, company_id)`; `credit_limit >= 0`. Dicek saat submit SO (CFG-SL03, DR-OPS-029). |
| PARTY_BANK_ACCOUNT | Rekening bank pelanggan/pemasok untuk transfer (MD-027). Tingkat grup, **bukan** BANK_ACCOUNT milik PT. | Tepat satu dari `customer_id`/`supplier_id`. UK `(bank_name, account_no)` per pihak. Data rekening dimasking pada log/ekspor. |
| ADDRESS | Alamat tagih/kirim/kantor/gudang (MD-012). | Dapat ditautkan ke banyak record lewat PARTY_ADDRESS_LINK. |
| CONTACT | Orang yang dihubungi, email, telepon (MD-013). | Data pribadi: akses mengikuti role; email/telepon dimasking pada ekspor massal. |
| PARTY_ADDRESS_LINK | Tautan alamat atau kontak ke pelanggan, pemasok, gudang, atau PT (pola ERPNext *Dynamic Link*). | Tepat satu dari `address_id`/`contact_id` terisi. `link_type` + `link_id` polimorfik, divalidasi trigger (DR-OPS-030). Maksimal satu `is_primary` per `link_id` per jenis. |

### 4.3 SA-14 Harga, syarat bayar, dan pajak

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
        decimal invoice_portion "persen; total per template = 100"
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
        decimal rate "kosong = ambil CFG-P07"
        string rate_parameter_code "mis. CFG-P07"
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
    ITEM ||--o{ ITEM_PRICE : diberi_harga
    UOM ||--o{ ITEM_PRICE : satuan
    CUSTOMER |o--o{ ITEM_PRICE : "harga khusus"
    SUPPLIER |o--o{ ITEM_PRICE : "harga khusus"
    BATCH |o--o{ ITEM_PRICE : "harga batch"
    CURRENCY ||--o{ PRICE_LIST : "mata uang"
    ITEM |o--o{ PRICING_RULE : "berlaku untuk barang"
    ITEM_GROUP |o--o{ PRICING_RULE : "berlaku untuk kelompok"
    BRAND |o--o{ PRICING_RULE : "berlaku untuk merek"
    CUSTOMER |o--o{ PRICING_RULE : "untuk pelanggan"
    CUSTOMER_GROUP |o--o{ PRICING_RULE : "untuk kelompok pelanggan"
    TERRITORY |o--o{ PRICING_RULE : "untuk wilayah"
    SUPPLIER |o--o{ PRICING_RULE : "untuk pemasok"
    SUPPLIER_GROUP |o--o{ PRICING_RULE : "untuk kelompok pemasok"
    PAYMENT_TERMS_TEMPLATE ||--|{ PAYMENT_TERMS_LINE : termin
    MODE_OF_PAYMENT |o--o{ PAYMENT_TERMS_LINE : "cara bayar"
    MODE_OF_PAYMENT ||--o{ MODE_OF_PAYMENT_ACCOUNT : "akun per PT"
    COMPANY ||--o{ MODE_OF_PAYMENT_ACCOUNT : PT
    BANK_ACCOUNT |o--o{ MODE_OF_PAYMENT_ACCOUNT : "rekening default"
    ACCOUNT |o--o{ MODE_OF_PAYMENT_ACCOUNT : "akun kas default"
    TAX_TEMPLATE ||--|{ TAX_TEMPLATE_LINE : "baris pajak"
    ITEM_TAX_TEMPLATE |o--o{ ITEM : "pajak barang"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| PRICE_LIST | Daftar harga jual dan/atau beli (MD-029, MD-043). Tingkat grup; dapat dibatasi PT lewat MASTER_COMPANY_RESTRICTION (OQ-OPS-12). | Minimal salah satu `selling`/`buying` = true. `currency_code` IDR selama single currency (D-06 Accounting). |
| ITEM_PRICE | Harga barang per price list, satuan, pihak khusus, dan masa berlaku (MD-064). | `rate >= 0`. Tanpa tumpang tindih masa berlaku untuk kombinasi `(item_id, price_list_id, uom_id, customer_id, supplier_id, batch_id)` — exclusion constraint `daterange` (OPS-VAL-009, DR-OPS-011). |
| PRICING_RULE | Diskon atau harga khusus berdasarkan barang/kelompok/merek dan pelanggan/pemasok/wilayah, qty, nilai, periode (MD-030, P1). | Satu target per aturan (dirampingkan dari child table ERPNext; QD-OPS-15). Kolom FK yang terisi harus sesuai `apply_on` dan `applicable_for` (CHECK). Konflik prioritas sama ditolak saat simpan. |
| PAYMENT_TERMS_TEMPLATE | Syarat bayar (MD-004): tunai, tempo, DP + pelunasan. | Wajib minimal satu baris; Σ `invoice_portion` = 100 (DR-OPS-027). |
| PAYMENT_TERMS_LINE | Baris termin: porsi, dasar jatuh tempo, hari/bulan kredit. | `invoice_portion > 0`; diskon bayar cepat P2. Disalin ke PAYMENT_SCHEDULE saat dokumen dibuat. |
| MODE_OF_PAYMENT | Cara bayar (MD-005), tingkat grup. | `mode_type` menentukan kolom wajib di MODE_OF_PAYMENT_ACCOUNT. |
| MODE_OF_PAYMENT_ACCOUNT | Rekening/akun default cara bayar per PT. | UK `(mode_of_payment_id, company_id)`. BANK → `bank_account_id` wajib milik PT (ACC-VAL-039); CASH → `account_id` akun kas PT. FK komposit company. |
| TAX_TEMPLATE | Template pajak dokumen penjualan atau pembelian (MD-007, MD-008), tingkat grup. | Maksimal satu `is_default = true` per `template_type`. |
| TAX_TEMPLATE_LINE | Baris pajak: jenis, dasar, tarif, akun. | Akun disimpan sebagai `group_account_code` COA tunggal grup karena template tingkat grup sedangkan ACCOUNT milik PT; diterjemahkan ke `account_id` PT dokumen saat baris DOCUMENT_TAX_LINE dibentuk (D-OPS-DM-06). Tarif PPN dari CFG-P07 bila `rate` kosong (OQ-IKG-05). |
| ITEM_TAX_TEMPLATE | Perlakuan pajak khusus barang (MD-006): PPN normal, dibebaskan, tidak dipungut. | Mengalahkan tarif template dokumen untuk barang tersebut (DOC-19 §4.12). Satu baris per `tax_type` disederhanakan menjadi satu template satu jenis pajak (QD-OPS-15). |

### 4.4 SA-15 Gudang dan master stok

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

    COMPANY ||--o{ WAREHOUSE : memiliki
    WAREHOUSE |o--o{ WAREHOUSE : "induk dari"
    WAREHOUSE_TYPE ||--o{ WAREHOUSE : "jenis"
    ACCOUNT |o--o{ WAREHOUSE : "akun persediaan"
    ORG_UNIT |o--o{ WAREHOUSE : "project default"
    ADDRESS |o--o{ WAREHOUSE : alamat
    ITEM ||--o{ ITEM_REORDER : "titik pesan ulang"
    WAREHOUSE ||--o{ ITEM_REORDER : "per gudang"
    COMPANY ||--o{ ITEM_REORDER : PT
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| WAREHOUSE_TYPE | Jenis gudang (MD-081), tingkat grup: penyimpanan, transit, barang rusak, konsinyasi, barang pinjaman (OQ-OPS-08). | `is_transit = true` hanya boleh dipakai sebagai `in_transit_warehouse_id` dan langkah transfer dua tahap. |
| WAREHOUSE | Gudang/lokasi milik satu PT (MD-080, D-OPS-03), berbentuk pohon. | `company_id` dikunci setelah ada SLE (OPS-VAL-003). `parent_id` dan `in_transit_warehouse_id` harus PT sama (FK komposit). Hanya node daun aktif yang menyimpan stok (DR-OPS-033). Nonaktif hanya bila saldo nol (OPS-VAL-012). Project yang boleh memakai gudang = project yang ditugaskan ke PT pemilik pada `posting_date` (MD-086, turunan PT_PROJECT_ASSIGNMENT; tidak disimpan). |
| STOCK_ENTRY_TYPE | Jenis mutasi stok (MD-082) yang menentukan `purpose` Stock Entry. | Perpindahan antar-PT **tidak** memakai Stock Entry tetapi pasangan DN ↔ PR (D-OPS-09); jenis "Transfer antar-PT" di DOC-19 diwujudkan sebagai pintasan UI yang membentuk pasangan tersebut (QD-OPS-04). Akun lawan default sebagai kode COA grup (D-OPS-DM-06). |
| STOCK_ADJUSTMENT_REASON | Alasan opname/penyesuaian (MD-087) dengan akun beban terkait. | Akun sebagai `group_account_code` (D-OPS-DM-06). Wajib pada Stock Reconciliation tujuan opname dan pada Stock Entry yang `require_reason = true`. |
| ITEM_REORDER | Titik pesan ulang dan qty pesan per gudang (MD-069), P1; memicu Material Request otomatis. | UK `(item_id, warehouse_id)`. Hanya untuk ITEM STOCK. Dievaluasi terhadap Σ `STOCK_BALANCE.projected_qty` semua project di gudang tersebut (kunci saldo item + gudang + project); MR yang terbentuk memakai project default gudang. |

### 4.5 SA-16 Transaksi penjualan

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

    COMPANY ||--o{ QUOTATION : PT
    ORG_UNIT ||--o{ QUOTATION : project
    NUMBERING_SERIES ||--o{ QUOTATION : menomori
    CUSTOMER |o--o{ QUOTATION : ditawari
    QUOTATION ||--|{ QUOTATION_ITEM : berisi
    QUOTATION |o--o{ QUOTATION : "amend dari"
    ITEM ||--o{ QUOTATION_ITEM : barang
    UOM ||--o{ QUOTATION_ITEM : satuan
    COMPANY ||--o{ SALES_ORDER : PT
    ORG_UNIT ||--o{ SALES_ORDER : project
    NUMBERING_SERIES ||--o{ SALES_ORDER : menomori
    CUSTOMER ||--o{ SALES_ORDER : memesan
    PRICE_LIST |o--o{ SALES_ORDER : "harga"
    SALES_PERSON |o--o{ SALES_ORDER : penjual
    SALES_ORDER ||--|{ SALES_ORDER_ITEM : berisi
    SALES_ORDER |o--o{ SALES_ORDER : "amend dari"
    QUOTATION_ITEM |o--o{ SALES_ORDER_ITEM : "sumber baris"
    ITEM ||--o{ SALES_ORDER_ITEM : barang
    WAREHOUSE |o--o{ SALES_ORDER_ITEM : "gudang kirim"
    PRICING_RULE |o--o{ SALES_ORDER_ITEM : "aturan harga"
    COMPANY ||--o{ DELIVERY_NOTE : PT
    ORG_UNIT ||--o{ DELIVERY_NOTE : project
    NUMBERING_SERIES ||--o{ DELIVERY_NOTE : menomori
    CUSTOMER ||--o{ DELIVERY_NOTE : menerima
    DELIVERY_NOTE ||--|{ DELIVERY_NOTE_ITEM : berisi
    DELIVERY_NOTE |o--o{ DELIVERY_NOTE : "retur atau amend dari"
    SALES_ORDER_ITEM |o--o{ DELIVERY_NOTE_ITEM : "sumber baris"
    ITEM ||--o{ DELIVERY_NOTE_ITEM : barang
    WAREHOUSE ||--o{ DELIVERY_NOTE_ITEM : "gudang sumber"
    BATCH |o--o{ DELIVERY_NOTE_ITEM : batch
    SERIAL_NO |o--o{ DELIVERY_NOTE_ITEM : serial
    ACCOUNT ||--o{ DELIVERY_NOTE_ITEM : "akun HPP"
    COST_CENTER |o--o{ DELIVERY_NOTE_ITEM : "cost center"
    DELIVERY_NOTE |o--o| PURCHASE_RECEIPT : "pasangan antar-PT"
    COMPANY |o--o{ DELIVERY_NOTE : "PT tujuan antar-PT"
    DELIVERY_NOTE |o--o| VOUCHER : "membentuk GL"
    INTEGRATION_MESSAGE |o--o| DELIVERY_NOTE : "pesan posting"
    QUOTATION ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
    SALES_ORDER ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
    SALES_ORDER ||--o{ PAYMENT_SCHEDULE : "jadwal bayar"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| QUOTATION | Penawaran harga ke pelanggan atau calon pelanggan. Tidak membentuk GL. | Tepat satu dari `customer_id`/`prospect_name` terisi. `quotation_status` turunan dari `SALES_ORDER_ITEM.quotation_item_id` dan `valid_till`. Status dan amend mengikuti DR-OPS-006. |
| QUOTATION_ITEM | Baris penawaran. | `qty > 0`; `stock_qty = qty × conversion_factor` (DR-OPS-008). `ordered_qty` turunan. |
| SALES_ORDER | Pesanan penjualan. Tidak membentuk GL; menaikkan `STOCK_BALANCE.reserved_qty` saat submit. | Cek batas kredit saat submit (CFG-SL03, DR-OPS-029). Pelanggan internal → transaksi antar-PT (D-OPS-09). `per_delivered`, `per_billed`, `order_status`, `advance_paid` adalah kolom turunan yang diperbarui sistem walau dokumen SUBMITTED (DR-OPS-006). |
| SALES_ORDER_ITEM | Baris pesanan dengan gudang dan tanggal kirim. | `delivered_qty` ≤ `qty` + toleransi; `billed_amount` ≤ `amount` + toleransi (DR-OPS-022). Gudang milik PT dokumen (FK komposit). |
| DELIVERY_NOTE | Surat jalan; mengeluarkan stok (SLE) dan membentuk GL HPP ↔ persediaan (D-OPS-05). Untuk pelanggan internal menjadi sisi asal pasangan antar-PT. | Wajib SO lebih dulu bila CFG-SL01 = Ya. Retur: `is_return = true`, `return_against` wajib, qty negatif (DR-OPS-024). Antar-PT: `counterparty_company_id = CUSTOMER.represents_company_id`, `inter_company_ref_id` saling menunjuk dengan PURCHASE_RECEIPT (DR-OPS-023). `voucher_id` diisi saat GL POSTED; pembatalan → voucher reversal (DR-OPS-020). |
| DELIVERY_NOTE_ITEM | Baris pengiriman per gudang, batch, dan serial. | Barang STOCK wajib `warehouse_id`; ber-batch wajib `batch_id`; ber-serial satu baris per serial dengan `stock_qty = 1` (DR-OPS-025, D-OPS-DM-13). `incoming_rate` diisi dari valuasi SLE (nilai pokok). `account_id` default dari ITEM_DEFAULT/ITEM_GROUP_DEFAULT. |

### 4.6 SA-17 Transaksi pembelian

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

    COMPANY ||--o{ MATERIAL_REQUEST : PT
    ORG_UNIT ||--o{ MATERIAL_REQUEST : project
    NUMBERING_SERIES ||--o{ MATERIAL_REQUEST : menomori
    MATERIAL_REQUEST ||--|{ MATERIAL_REQUEST_ITEM : berisi
    MATERIAL_REQUEST |o--o{ MATERIAL_REQUEST : "amend dari"
    ITEM ||--o{ MATERIAL_REQUEST_ITEM : barang
    WAREHOUSE ||--o{ MATERIAL_REQUEST_ITEM : "gudang tujuan"
    ITEM_REORDER |o--o{ MATERIAL_REQUEST_ITEM : "pemicu otomatis"
    COMPANY ||--o{ SUPPLIER_QUOTATION : PT
    SUPPLIER ||--o{ SUPPLIER_QUOTATION : menawarkan
    SUPPLIER_QUOTATION ||--|{ SUPPLIER_QUOTATION_ITEM : berisi
    MATERIAL_REQUEST_ITEM |o--o{ SUPPLIER_QUOTATION_ITEM : "sumber baris"
    ITEM ||--o{ SUPPLIER_QUOTATION_ITEM : barang
    COMPANY ||--o{ PURCHASE_ORDER : PT
    ORG_UNIT ||--o{ PURCHASE_ORDER : project
    NUMBERING_SERIES ||--o{ PURCHASE_ORDER : menomori
    SUPPLIER ||--o{ PURCHASE_ORDER : menerima
    PURCHASE_ORDER ||--|{ PURCHASE_ORDER_ITEM : berisi
    PURCHASE_ORDER |o--o{ PURCHASE_ORDER : "amend dari"
    MATERIAL_REQUEST_ITEM |o--o{ PURCHASE_ORDER_ITEM : "sumber baris"
    SUPPLIER_QUOTATION_ITEM |o--o{ PURCHASE_ORDER_ITEM : "sumber baris"
    ITEM ||--o{ PURCHASE_ORDER_ITEM : barang
    WAREHOUSE ||--o{ PURCHASE_ORDER_ITEM : "gudang terima"
    COMPANY ||--o{ PURCHASE_RECEIPT : PT
    ORG_UNIT ||--o{ PURCHASE_RECEIPT : project
    NUMBERING_SERIES ||--o{ PURCHASE_RECEIPT : menomori
    SUPPLIER ||--o{ PURCHASE_RECEIPT : mengirim
    PURCHASE_RECEIPT ||--|{ PURCHASE_RECEIPT_ITEM : berisi
    PURCHASE_RECEIPT |o--o{ PURCHASE_RECEIPT : "retur atau amend dari"
    PURCHASE_ORDER_ITEM |o--o{ PURCHASE_RECEIPT_ITEM : "sumber baris"
    ITEM ||--o{ PURCHASE_RECEIPT_ITEM : barang
    WAREHOUSE ||--o{ PURCHASE_RECEIPT_ITEM : "gudang terima"
    BATCH |o--o{ PURCHASE_RECEIPT_ITEM : batch
    SERIAL_NO |o--o{ PURCHASE_RECEIPT_ITEM : serial
    DELIVERY_NOTE |o--o| PURCHASE_RECEIPT : "pasangan antar-PT"
    COMPANY |o--o{ PURCHASE_RECEIPT : "PT asal antar-PT"
    PURCHASE_RECEIPT |o--o| VOUCHER : "membentuk GL"
    INTEGRATION_MESSAGE |o--o| PURCHASE_RECEIPT : "pesan posting"
    PURCHASE_ORDER ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
    PURCHASE_ORDER ||--o{ PAYMENT_SCHEDULE : "jadwal bayar"
    MATERIAL_REQUEST ||--o{ DOCUMENT_APPROVAL : "approval polimorfik"
    PURCHASE_ORDER ||--o{ DOCUMENT_APPROVAL : "approval polimorfik"
    SALES_ORDER ||--o{ DOCUMENT_APPROVAL : "approval polimorfik"
    APP_USER |o--o{ DOCUMENT_APPROVAL : penyetuju
    COMPANY ||--o{ DOCUMENT_APPROVAL : PT
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| MATERIAL_REQUEST | Permintaan barang: pembelian, transfer, atau pemakaian. Tidak membentuk GL; menaikkan `STOCK_BALANCE.requested_qty`. | Wajib sebelum PO bila nilai > CFG-PU02 (CFG-PU01). Approval lewat DOCUMENT_APPROVAL; penyetuju = PM project (`PROJECT_MANAGER`, `material_request.approve`; diubah 15 Des 2026). Usulan: `request_type` MATERIAL/SPK dan lampiran RAB/BOQ/DED untuk SPK (FR-PU-001, FR-PU-021). Penyetuju ≠ pembuat bila aturan SoD aktif. |
| MATERIAL_REQUEST_ITEM | Baris permintaan per gudang tujuan dan tanggal butuh. | `ordered_qty`/`received_qty` turunan; `item_reorder_id` terisi bila dibuat job reorder. |
| SUPPLIER_QUOTATION | Penawaran harga dari pemasok untuk perbandingan sebelum PO. | Tidak membentuk GL. Pemasok `on_hold` tetap boleh menawar (peringatan). |
| SUPPLIER_QUOTATION_ITEM | Baris penawaran pemasok, dapat menunjuk baris MR. | Sama dengan aturan baris standar (DR-OPS-008). |
| PURCHASE_ORDER | Pesanan pembelian. Tidak membentuk GL; menaikkan `STOCK_BALANCE.ordered_qty`. | Pemasok `on_hold` dengan `hold_type` ALL/PURCHASE_ORDER ditolak. Approval selalu wajib: SPV (`PURCHASE_SUPERVISOR`), lalu Kepala Procurement bila ≥ CFG-PU10 (15 Des 2026, DOC-26); disimpan di modul workflow DOC-24 (17 Des 2026, DOC-25 K5). Kolom `per_received`, `per_billed`, `order_status`, `advance_paid` turunan (DR-OPS-006). |
| PURCHASE_ORDER_ITEM | Baris pesanan beli. | `received_qty` ≤ `qty × (1 + CFG-PU04)`; `billed_amount` ≤ `amount` + toleransi (DR-OPS-022). |
| PURCHASE_RECEIPT | Penerimaan barang; memasukkan stok (SLE) dan membentuk GL Dr persediaan / Cr 2150, atau Dr 1210 / Cr 2155 untuk aset tetap (D-OPS-06). Sisi tujuan pasangan antar-PT. | Wajib sebelum PI barang stok bila CFG-PU03 = Ya (kecuali belanja langsung, DR-OPS-028, dan PO bertermin CBD yang dibayar lebih dulu sehingga PR menyusul setelah PI, DOC-26 M-06). Retur dan antar-PT sama dengan DELIVERY_NOTE (DR-OPS-023, DR-OPS-024). |
| PURCHASE_RECEIPT_ITEM | Baris penerimaan per gudang, batch, serial, dengan `valuation_rate` sebagai `incoming_rate` SLE. | Barang ber-batch wajib `batch_id` (batch dapat dibuat saat penerimaan). `valuation_rate` = `rate` netto per satuan stok (+ pajak yang tidak dapat dikreditkan, bila ada). |
| DOCUMENT_APPROVAL | Langkah approval untuk dokumen operasional (MR, PO, SO di atas batas kredit, PI, PE). Polimorfik `document_type` + `document_id`. | Dokumen tidak dapat SUBMITTED selama ada langkah PENDING pada `step_no` wajib. Baris tidak dihapus; keputusan baru menambah baris (append-only secara logis). Alternatif memakai APPROVAL_REQUEST Accounting dicatat di QD-OPS-12. | **Digantikan `WORKFLOW_*`** (17 Des 2026, OQ-WF-01 ditutup, DOC-25 K5): jangan dibangun. Entitas ini masih digambar sampai `WORKFLOW_*` masuk ERD DOC-06 (DOC-24 §17).

### 4.6A Entitas usulan procurement (15 Des 2026, belum baseline)

Sumber: DOC-26 dan DOC-18 FR-PU-016–031. Status **Usulan**; nama, kardinalitas, dan atribut **Perlu konfirmasi** sebelum DDL. Entitas di bawah baru berupa relasi dan daftar atribut utama (belum ada blok atribut lengkap, PK, dan status) dan **belum boleh dibangun** (DOC-12 M17). Semua entitas akan memakai kolom standar (`company_id`, `project_id`, status dokumen, audit) sesuai §1.2; konteks tenant tetap dari schema, tanpa kolom tenant (MT-03).

```mermaid
erDiagram
    MATERIAL_REQUEST ||--o{ SERVICE_CONTRACT : "PR SPK"
    SUPPLIER ||--o{ VENDOR_VERIFICATION : diverifikasi
    SUPPLIER ||--o{ SERVICE_CONTRACT : kontraktor
    SERVICE_CONTRACT ||--o{ SERVICE_CONTRACT_ADDENDUM : diubah
    SERVICE_CONTRACT ||--o{ PROGRESS_OPNAME : termin
    SERVICE_CONTRACT ||--o| HANDOVER_CERTIFICATE : ditutup
    PROGRESS_OPNAME ||--o| PURCHASE_INVOICE : ditagih
    PURCHASE_INVOICE ||--o{ DISBURSEMENT_VOUCHER : diverifikasi
    DISBURSEMENT_VOUCHER ||--|{ DISBURSEMENT_VOUCHER_ALLOCATION : dialokasikan
    DISBURSEMENT_VOUCHER ||--o{ PAYMENT_ENTRY : dibayar
```

| Entitas | Arti | Atribut kunci (usulan) | Aturan |
|---|---|---|---|
| VENDOR_VERIFICATION | Hasil verifikasi vendor/kontraktor secara offline | `supplier_id`, `verified_by`, `verified_at`, `result`, lampiran | Wajib sebelum SPK (FR-PU-023) |
| SERVICE_CONTRACT | SPK jasa/kontraktor | `material_request_id`, `supplier_id`, `template_code`, `contract_value`, `scope`, `start_date`, `end_date`, `signed_scan_attachment_id`, `status` | Persetujuan Kepala Procurement + SPK_APPROVER; + GROUP_DIRECTOR bila `contract_value` ≥ CFG-PU07 (BR-OPS-033). Klausul mutlak tidak dapat diubah siapa pun; `spk.clause_override` hanya untuk klausul fleksibel (DOC-26 S-04, FR-PU-024) |
| SERVICE_CONTRACT_ADDENDUM | Perubahan nilai/waktu/lingkup SPK | `service_contract_id`, `addendum_no`, `value_delta`, `reason` | Mengikuti persetujuan SPK berdasarkan nilai baru |
| PROGRESS_OPNAME | Opname progres untuk termin | `service_contract_id`, `period`, `progress_pct`, `amount`, `qc_by`, `pm_by` | Disetujui QC dan PM; dasar tagihan termin (FR-PU-026) |
| HANDOVER_CERTIFICATE | BAST penutup SPK | `service_contract_id`, `handover_date`, lampiran | SPK selesai setelah BAST |
| DISBURSEMENT_VOUCHER | Voucher Pengeluaran: dokumen internal Finance per tagihan | `source_type` (PI / belanja langsung / termin), `source_id`, `amount`, `acknowledged_by`, `verified_by`, `authorized_by`, `status` | Tiga langkah SoD (OPS-SOD-09). Voucher dengan satu PT tidak membentuk GL (Payment Entry yang membentuk GL). Untuk alokasi lintas PT, jurnal per PT dan pasangan antar-PT dibentuk saat **otorisasi voucher** (17 Des 2026, DOC-25 K20), sehingga entitas ini perlu kolom posting (`voucher_id`, `integration_message_id`, `posting_version`) |
| DISBURSEMENT_VOUCHER_ALLOCATION | Alokasi per unit/blok/PT | `disbursement_voucher_id`, `company_id`, `project_id`, `unit_code`, `amount` | Total alokasi = `amount`; alokasi lintas PT diizinkan sebagai pengecualian BR-OPS-001 (BR-OPS-031, diputuskan 16 Des 2026); jurnal per PT dan pasangan antar-PT dibentuk saat otorisasi; item STOCK tidak boleh dialokasikan ke PT lain (OPS-VAL-047, usulan) |
| Atribut usulan PURCHASE_ORDER | Status kirim dan nomor | `dispatch_status` (AT_VENDOR / DELIVERY / ON_SITE), `delivery_note_no` (SJ), nomor mengikuti PR (FR-PU-020) | Termin CBD/COD/TOP (CFG-PU12) |
| Atribut usulan PURCHASE_RECEIPT_ITEM | Material On-Site | foto ber-watermark (ATTACHMENT), `unit_code` alokasi Admin Logistik | Metode watermark **Perlu konfirmasi** |

### 4.7 SA-18 Pembayaran dan dokumen Accounting (SI, PI, PE)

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

    COMPANY ||--o{ SALES_INVOICE : PT
    ORG_UNIT ||--o{ SALES_INVOICE : project
    NUMBERING_SERIES ||--o{ SALES_INVOICE : menomori
    CUSTOMER ||--o{ SALES_INVOICE : ditagih
    ACCOUNT ||--o{ SALES_INVOICE : "akun piutang"
    SALES_INVOICE ||--|{ SALES_INVOICE_ITEM : berisi
    SALES_INVOICE |o--o{ SALES_INVOICE : "retur atau amend dari"
    SALES_ORDER_ITEM |o--o{ SALES_INVOICE_ITEM : "sumber baris"
    DELIVERY_NOTE_ITEM |o--o{ SALES_INVOICE_ITEM : "sumber baris"
    ITEM ||--o{ SALES_INVOICE_ITEM : barang
    ACCOUNT ||--o{ SALES_INVOICE_ITEM : "akun pendapatan"
    COST_CENTER |o--o{ SALES_INVOICE_ITEM : "cost center"
    SALES_INVOICE |o--o| PURCHASE_INVOICE : "pasangan antar-PT"
    SALES_INVOICE |o--o| VOUCHER : "membentuk GL"
    COMPANY ||--o{ PURCHASE_INVOICE : PT
    ORG_UNIT ||--o{ PURCHASE_INVOICE : project
    NUMBERING_SERIES ||--o{ PURCHASE_INVOICE : menomori
    SUPPLIER |o--o{ PURCHASE_INVOICE : menagih
    ACCOUNT ||--o{ PURCHASE_INVOICE : "akun utang"
    APP_USER |o--o{ PURCHASE_INVOICE : "karyawan penalang"
    BANK_ACCOUNT |o--o{ PURCHASE_INVOICE : "dibayar dari"
    MODE_OF_PAYMENT |o--o{ PURCHASE_INVOICE : "cara bayar"
    PURCHASE_INVOICE ||--|{ PURCHASE_INVOICE_ITEM : berisi
    PURCHASE_INVOICE |o--o{ PURCHASE_INVOICE : "retur atau amend dari"
    PURCHASE_ORDER_ITEM |o--o{ PURCHASE_INVOICE_ITEM : "sumber baris"
    PURCHASE_RECEIPT_ITEM |o--o{ PURCHASE_INVOICE_ITEM : "sumber baris"
    ITEM ||--o{ PURCHASE_INVOICE_ITEM : barang
    WAREHOUSE |o--o{ PURCHASE_INVOICE_ITEM : "gudang bila update_stock"
    BATCH |o--o{ PURCHASE_INVOICE_ITEM : batch
    ACCOUNT ||--o{ PURCHASE_INVOICE_ITEM : "akun beban atau persediaan"
    PURCHASE_INVOICE |o--o| VOUCHER : "membentuk GL"
    COMPANY ||--o{ PAYMENT_ENTRY : PT
    ORG_UNIT ||--o{ PAYMENT_ENTRY : project
    NUMBERING_SERIES ||--o{ PAYMENT_ENTRY : menomori
    CUSTOMER |o--o{ PAYMENT_ENTRY : membayar
    SUPPLIER |o--o{ PAYMENT_ENTRY : dibayar
    APP_USER |o--o{ PAYMENT_ENTRY : "karyawan dibayar"
    BANK_ACCOUNT ||--o{ PAYMENT_ENTRY : "rekening PT"
    MODE_OF_PAYMENT |o--o{ PAYMENT_ENTRY : "cara bayar"
    ACCOUNT ||--o{ PAYMENT_ENTRY : "akun pihak"
    PAYMENT_ENTRY ||--o{ PAYMENT_ENTRY_REFERENCE : alokasi
    SALES_INVOICE |o--o{ PAYMENT_ENTRY_REFERENCE : dilunasi
    PURCHASE_INVOICE |o--o{ PAYMENT_ENTRY_REFERENCE : dibayar
    SALES_ORDER |o--o{ PAYMENT_ENTRY_REFERENCE : "uang muka"
    PURCHASE_ORDER |o--o{ PAYMENT_ENTRY_REFERENCE : "uang muka"
    PAYMENT_SCHEDULE |o--o{ PAYMENT_ENTRY_REFERENCE : termin
    PAYMENT_ENTRY |o--o| VOUCHER : "membentuk GL"
    SALES_INVOICE ||--o{ PAYMENT_SCHEDULE : "jadwal bayar"
    PURCHASE_INVOICE ||--o{ PAYMENT_SCHEDULE : "jadwal bayar"
    SALES_ORDER |o--o{ PAYMENT_SCHEDULE : "jadwal bayar"
    PURCHASE_ORDER |o--o{ PAYMENT_SCHEDULE : "jadwal bayar"
    PAYMENT_TERMS_LINE |o--o{ PAYMENT_SCHEDULE : "termin asal"
    SALES_INVOICE ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
    PURCHASE_INVOICE ||--o{ DOCUMENT_TAX_LINE : "pajak polimorfik"
    TAX_TEMPLATE_LINE |o--o{ DOCUMENT_TAX_LINE : "baris template"
    ACCOUNT ||--o{ DOCUMENT_TAX_LINE : "akun pajak"
    INTEGRATION_MESSAGE |o--o| SALES_INVOICE : "pesan posting"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| SALES_INVOICE | Faktur penjualan; dokumen Accounting (D-OPS-07, FD-33) yang membentuk VOUCHER Dr 1120 / Cr 4130 atau 4110 / Cr 2130. Pasangan SI ↔ PI untuk pelanggan internal baru ada bersama penjualan antar-PT dengan margin (FR-SL-015, P2); di baseline barang dipindah lewat transfer antar-PT senilai harga pokok (OQ-OPS-04). | Header wajib PT dan project (R-33.1). Wajib DN lebih dulu untuk barang stok bila CFG-SL02 = Ya (cek lewat `delivery_note_item_id`), juga bila pelanggan sudah membayar (17 Des 2026, DOC-25 K22; penerimaannya menjadi uang muka di PAYMENT_ENTRY). `account_id` dari PARTY_ACCOUNT → default PT. `outstanding_amount`, `payment_status`, `due_date` turunan. Nota kredit: `is_return`, nilai negatif, `return_against` (DR-OPS-024). |
| SALES_INVOICE_ITEM | Baris faktur dengan akun pendapatan dan cost center. | `account_id` dari ITEM_DEFAULT → ITEM_GROUP_DEFAULT → default PT. Kumulatif tagihan per baris SO/DN ≤ qty sumber (DR-OPS-022). |
| PURCHASE_INVOICE | Faktur pembelian; dokumen Accounting yang membentuk VOUCHER Dr 2150/beban/persediaan / Dr 1140 / Cr 2110. Mendukung **belanja langsung**: `update_stock` (PI sekaligus menerima stok tanpa PR), `is_direct_purchase` (tanpa PO/PR), `paid_by_employee` + `payee_user_id`/`payee_name` (reimbursement karyawan), `is_paid` (dibayar tunai saat itu). | DR-OPS-028. UK `(company_id, supplier_id, bill_no)` mencegah faktur pemasok ganda (peringatan bila `supplier_id` kosong). `supplier_id` kosong hanya boleh bila `is_direct_purchase = true` (pemasok umum/toko, QD-OPS-07). Pemasok `on_hold` jenis PAYMENT memblokir pembayaran, bukan faktur. |
| PURCHASE_INVOICE_ITEM | Baris faktur pembelian. | Dengan PR: `account_id` = 2150 (stok/non-stok) atau 2155 (aset tetap). `update_stock`: barang STOCK wajib `warehouse_id`, `account_id` = akun persediaan gudang, membentuk SLE. NON_STOCK: akun beban. |
| PAYMENT_ENTRY | Penerimaan/pembayaran kas-bank (FD-33) dengan alokasi ke faktur atau uang muka. Membentuk VOUCHER kas/bank. | `bank_account_id` milik PT dokumen dan project terdaftar sebagai pemakai rekening (ACC-VAL-035, ACC-VAL-039). Tepat satu dari `customer_id`/`supplier_id`/`payee_user_id`-atau-`payee_name` sesuai `party_type` (DR-OPS-031). `unallocated_amount` → uang muka 2120 (terima) atau 1160 (bayar). Tidak mengubah status rekonsiliasi bank (R-33.4). |
| PAYMENT_ENTRY_REFERENCE | Alokasi pembayaran ke SI, PI, atau uang muka SO/PO. | Tepat satu FK referensi terisi sesuai `reference_type` (CHECK). `allocated_amount` ≤ `outstanding_amount`; Σ alokasi ≤ `paid_amount` (DR-OPS-026). Referensi harus PT dan pihak yang sama. |
| PAYMENT_SCHEDULE | Jadwal jatuh tempo per dokumen, disalin dari PAYMENT_TERMS_LINE. | Tepat satu FK induk terisi sesuai `parent_type`. Σ `payment_amount` = `grand_total` dokumen; Σ `invoice_portion` = 100 (DR-OPS-027). |
| DOCUMENT_TAX_LINE | Baris pajak dokumen penjualan/pembelian (polimorfik), hasil penerapan TAX_TEMPLATE dan ITEM_TAX_TEMPLATE. | `account_id` hasil terjemahan `group_account_code` ke akun PT dokumen (D-OPS-DM-06). Pada SI/PI menjadi baris VOUCHER pajak. Keberadaan dokumen induk divalidasi trigger (DR-OPS-030). |

### 4.8 SA-19 Buku stok dan valuasi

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

    COMPANY ||--o{ STOCK_ENTRY : PT
    ORG_UNIT ||--o{ STOCK_ENTRY : project
    NUMBERING_SERIES ||--o{ STOCK_ENTRY : menomori
    STOCK_ENTRY_TYPE ||--o{ STOCK_ENTRY : jenis
    STOCK_ADJUSTMENT_REASON |o--o{ STOCK_ENTRY : alasan
    MATERIAL_REQUEST |o--o{ STOCK_ENTRY : "dipenuhi"
    STOCK_ENTRY ||--|{ STOCK_ENTRY_ITEM : berisi
    STOCK_ENTRY |o--o{ STOCK_ENTRY : "amend dari"
    MATERIAL_REQUEST_ITEM |o--o{ STOCK_ENTRY_ITEM : "sumber baris"
    ITEM ||--o{ STOCK_ENTRY_ITEM : barang
    WAREHOUSE |o--o{ STOCK_ENTRY_ITEM : "gudang asal"
    WAREHOUSE |o--o{ STOCK_ENTRY_ITEM : "gudang tujuan"
    BATCH |o--o{ STOCK_ENTRY_ITEM : batch
    ACCOUNT |o--o{ STOCK_ENTRY_ITEM : "akun lawan"
    STOCK_ENTRY |o--o| VOUCHER : "membentuk GL"
    COMPANY ||--o{ STOCK_RECONCILIATION : PT
    ORG_UNIT ||--o{ STOCK_RECONCILIATION : project
    STOCK_ADJUSTMENT_REASON |o--o{ STOCK_RECONCILIATION : alasan
    ACCOUNT ||--o{ STOCK_RECONCILIATION : "akun selisih"
    STOCK_RECONCILIATION ||--|{ STOCK_RECONCILIATION_ITEM : berisi
    ITEM ||--o{ STOCK_RECONCILIATION_ITEM : barang
    WAREHOUSE ||--o{ STOCK_RECONCILIATION_ITEM : gudang
    STOCK_RECONCILIATION |o--o| VOUCHER : "membentuk GL"
    ITEM ||--o{ STOCK_LEDGER_ENTRY : mutasi
    WAREHOUSE ||--o{ STOCK_LEDGER_ENTRY : "mutasi di"
    ORG_UNIT ||--o{ STOCK_LEDGER_ENTRY : project
    BATCH |o--o{ STOCK_LEDGER_ENTRY : batch
    SERIAL_NO |o--o{ STOCK_LEDGER_ENTRY : serial
    STOCK_LEDGER_ENTRY |o--o| STOCK_LEDGER_ENTRY : membalik
    STOCK_ENTRY ||--o{ STOCK_LEDGER_ENTRY : "polimorfik"
    STOCK_RECONCILIATION ||--o{ STOCK_LEDGER_ENTRY : "polimorfik"
    DELIVERY_NOTE ||--o{ STOCK_LEDGER_ENTRY : "polimorfik"
    PURCHASE_RECEIPT ||--o{ STOCK_LEDGER_ENTRY : "polimorfik"
    PURCHASE_INVOICE |o--o{ STOCK_LEDGER_ENTRY : "polimorfik bila update_stock"
    ITEM ||--o{ STOCK_BALANCE : saldo
    WAREHOUSE ||--o{ STOCK_BALANCE : saldo
    ORG_UNIT ||--o{ STOCK_BALANCE : "project saldo"
    STOCK_LEDGER_ENTRY }o--|| STOCK_BALANCE : "diagregasi ke"
    STOCK_LEDGER_ENTRY |o--o| STOCK_VALUATION_LAYER : "membentuk lapisan FIFO"
    ITEM ||--o{ STOCK_VALUATION_LAYER : lapisan
    WAREHOUSE ||--o{ STOCK_VALUATION_LAYER : lapisan
    ORG_UNIT ||--o{ STOCK_VALUATION_LAYER : "project lapisan"
    ITEM ||--o{ STOCK_REPOST_REQUEST : "repost"
    WAREHOUSE ||--o{ STOCK_REPOST_REQUEST : "repost"
    ORG_UNIT ||--o{ STOCK_REPOST_REQUEST : "project repost"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| STOCK_ENTRY | Mutasi stok internal satu PT: penerimaan lain, pemakaian, transfer antar-gudang, transfer via gudang transit, transfer antar-project. | Semua gudang milik PT dokumen; perpindahan antar-PT ditolak dan diarahkan ke DN ↔ PR (DR-OPS-034, D-OPS-09). `target_project_id` diisi bila transfer antar-project (termasuk transfer project dalam gudang yang sama, BR-OPS-004 DOC-18); keduanya harus ditugaskan ke PT (DR-OPS-004) dan voucher seimbang per project lewat akun INTER_PROJECT 1190 (DR-021 Accounting). Jenis "Transfer antar-PT" di STOCK_ENTRY_TYPE hanya pintasan UI yang membentuk pasangan DN ↔ PR (QD-OPS-04). |
| STOCK_ENTRY_ITEM | Baris mutasi dengan gudang asal dan/atau tujuan sesuai `purpose`. | MATERIAL_ISSUE: hanya asal; MATERIAL_RECEIPT: hanya tujuan; MATERIAL_TRANSFER: keduanya; kunci asal `(gudang asal, project_id)` ≠ kunci tujuan `(gudang tujuan, target_project_id atau project_id)` (CHECK), sehingga gudang sama diizinkan bila project berbeda. `account_id` wajib untuk ISSUE/RECEIPT. Rate transfer = rate valuasi kunci asal (item + gudang asal + project asal). |
| STOCK_RECONCILIATION | Opname fisik atau input saldo awal stok cut-over (DOC-19 §9 urutan 8). | Project header menentukan kunci saldo yang dihitung. `purpose = OPENING_STOCK` hanya sebelum ada SLE lain untuk kunci item + gudang + project, membentuk Dr 1150 / Cr 3900 Saldo awal sementara (FD-13; impor saldo awal GL tidak memuat 1150, BR-OPS-028); `STOCK_RECONCILIATION` wajib alasan. Pembekuan transaksi selama opname mengikuti CFG-ST05. |
| STOCK_RECONCILIATION_ITEM | Qty hitung fisik dan rate per item + gudang (+ project header), dirinci per batch bila dilacak. | `current_qty`/`current_valuation_rate` diambil pada **jam snapshot opname** (FR-ST-009, R-39.3) dan disimpan sebagai bukti; mutasi sesudah jam itu tidak mengubah selisih (R-39.5, **Asumsi**). SLE yang dibentuk berisi `qty_change = qty − current_qty`. |
| STOCK_LEDGER_ENTRY | **Buku stok, sumber kebenaran** qty dan nilai persediaan (D-OPS-DM-01). Satu baris per baris dokumen × gudang (× batch/serial bila dilacak). | Append-only: baris tidak dihapus dan kolom fakta tidak diubah; pembatalan menambah baris pembalik `is_cancelled = true` + `reverses_stock_ledger_entry_id` (DR-OPS-014). Kolom turunan (`valuation_rate`, `stock_value_difference` baris keluar, `qty_after`, `value_after`) hanya ditulis ulang oleh job repost (D-OPS-DM-10). `qty_after`, `value_after`, dan `valuation_rate` dihitung per kunci **item + gudang + project** (BR-OPS-004); batch/serial hanya rincian. `qty_after ≥ 0` bila CFG-ST02 = Tidak (DR-OPS-016). Hanya ITEM `item_kind = STOCK`. |
| STOCK_BALANCE | Saldo per **item + gudang + project** (setara ERPNext *Bin* dengan dimensi project): qty aktual, dipesan pelanggan, dipesan ke pemasok, diminta. | UK `(item_id, warehouse_id, project_id)`; `project_id` FK ORG_UNIT tipe PROJECT yang ditugaskan ke PT gudang. Turunan: `actual_qty` dan `stock_value` = agregat SLE per kunci, diperbarui dalam transaksi yang sama dengan insert SLE (DR-OPS-015). Baris dikunci `SELECT … FOR UPDATE` saat posting (§6.2). Saldo per gudang = Σ baris semua project gudang itu. Dapat dibangun ulang penuh dari SLE dan dokumen terbuka. |
| STOCK_VALUATION_LAYER | Antrean lapisan FIFO per item + gudang + project (opsional, hanya ITEM `valuation_method = FIFO`). | Dibentuk oleh SLE masuk; dikonsumsi oleh SLE keluar pada kunci yang sama dalam urutan `posting_datetime`. `batch_id` hanya rincian. Bukan append-only (`remaining_qty` berubah) tetapi seluruhnya dapat dibangun ulang dari SLE oleh repost. |
| STOCK_REPOST_REQUEST | **Entitas kanonik (ditetapkan 7 Des 2026):** antrean hitung ulang valuasi asinkron untuk transaksi mundur tanggal atau pembatalan (FR-IN-006, NFR-OPS-05 DOC-18). | Satu permintaan aktif per item + gudang + project; permintaan baru dengan `from_posting_datetime` lebih awal menggabungkan yang lama. Hasilnya menulis ulang kolom turunan SLE dan memposting voucher penyesuaian GL secara idempotent (DR-OPS-018). Manual repost memerlukan `stock.repost`. |

---

## 5. Aturan integritas data

Aturan DR-001–DR-027 ERD Accounting tetap berlaku untuk VOUCHER yang dibentuk dokumen operasional. Seri baru:

| ID | Aturan | Penegakan yang disarankan | Sumber |
|---|---|---|---|
| DR-OPS-001 | Seluruh entitas SA-12–SA-19 berada di database tenant tanpa kolom `tenant_id`; job (reorder, repost, posting GL) wajib membawa konteks tenant. | Request dan job mengambil rute serta status `ACTIVE` dari `erp_master`, lalu membuka koneksi ke database tenant dengan kredensial khusus tenant; job tanpa tenant atau tenant tidak `ACTIVE` ditolak. | MT-02–MT-05, DR-001 |
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. | D-OPS-08, OPS-VAL-007, ACC-VAL-039 |
| DR-OPS-003 | `company_id` baris = `company_id` header. | FK komposit `(company_id, <header>_id)` dari baris ke header. | MT-07 |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. | ACC-VAL-033, DR-022, R-33.1 |
| DR-OPS-005 | Master grup yang memiliki baris MASTER_COMPANY_RESTRICTION hanya dapat dipakai dokumen PT yang terdaftar. | Validasi service saat simpan/submit. | D-OPS-01, OPS-VAL-014 |
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. | Pola ERPNext docstatus, DR-013 |
| DR-OPS-007 | `document_number` unik per `(company_id, series_id)` dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. | QD-005 Accounting, DOC-19 §7 |
| DR-OPS-008 | Per baris: `qty > 0` (negatif hanya pada dokumen `is_return`), `conversion_factor > 0`, `stock_qty = qty × conversion_factor`, `amount = qty × rate` setelah pembulatan RP-002. | CHECK constraint + library pembulatan bersama. | MC-03, RP-002 |
| DR-OPS-009 | Konversi UOM > 0 dan dalam kategori sama; satuan baris harus memiliki konversi ke `stock_uom_id` (ITEM_UOM atau UOM_CONVERSION); `must_be_whole_number` menolak qty pecahan. | CHECK + validasi service. | OPS-VAL-004 |
| DR-OPS-010 | Satu baris pengaturan per PT: ITEM_DEFAULT `(item_id, company_id)`, ITEM_GROUP_DEFAULT `(item_group_id, company_id)`, PARTY_ACCOUNT `(party_type, pihak, company_id)`, CUSTOMER_CREDIT_LIMIT `(customer_id, company_id)`, MODE_OF_PAYMENT_ACCOUNT `(mode_of_payment_id, company_id)`. | Unique index. | D-OPS-02 |
| DR-OPS-011 | ITEM_PRICE tidak tumpang tindih untuk `(item_id, price_list_id, uom_id, customer_id, supplier_id, batch_id)` yang sama. | Exclusion constraint `EXCLUDE USING gist (... WITH =, daterange(valid_from, valid_to, '[]') WITH &&)` dengan `btree_gist`; kolom nullable dinormalisasi lewat `COALESCE` ke UUID nol. | OPS-VAL-009 |
| DR-OPS-012 | Pohon (ITEM_GROUP, CUSTOMER_GROUP, SUPPLIER_GROUP, TERRITORY, SALES_PERSON, WAREHOUSE) tanpa siklus; induk `is_group = true`; WAREHOUSE induk di PT sama; node grup tidak dapat dipilih di dokumen/master anak. | Trigger + FK komposit untuk WAREHOUSE. | OPS-VAL-005 |
| DR-OPS-013 | Master yang sudah dipakai tidak dihapus; kolom terkunci (ITEM: `item_kind`, `stock_uom_id`, `valuation_method`, `has_batch_no`, `has_serial_no`; WAREHOUSE: `company_id`) tidak dapat diubah setelah ada SLE. | FK `ON DELETE RESTRICT` + trigger guard yang mengecek keberadaan SLE. | OPS-VAL-002, OPS-VAL-003, D-OPS-10 |
| DR-OPS-014 | STOCK_LEDGER_ENTRY append-only: tanpa DELETE; kolom fakta (`item_id`, `warehouse_id`, `document_*`, `posting_*`, `qty_change`, `incoming_rate`, `batch_id`, `serial_no_id`, `project_id`) tidak di-UPDATE. Pembatalan dokumen menambah baris pembalik (`qty_change` berlawanan, `is_cancelled = true`, `reverses_stock_ledger_entry_id`) pada `posting_date` dokumen asal. | Grant INSERT/SELECT untuk role aplikasi; UPDATE kolom turunan hanya role job repost (column-level grant) + trigger penolak. | MC-06, D-OPS-DM-10 |
| DR-OPS-015 | `STOCK_BALANCE.actual_qty = Σ SLE.qty_change` dan `stock_value = Σ SLE.stock_value_difference` per kunci `(item_id, warehouse_id, project_id)`; `reserved/ordered/requested_qty` = sisa terbuka SO/PO/MR SUBMITTED. | Diperbarui di transaksi posting yang sama; job rekonsiliasi harian membandingkan dengan `last_sle_seq`. | D-OPS-DM-01 |
| DR-OPS-016 | Bila CFG-ST02 = Tidak, `qty_after ≥ 0` per kunci item + gudang + project di setiap titik waktu, termasuk setelah transaksi mundur tanggal (semua SLE sesudahnya pada kunci yang sama tetap ≥ 0); stok project lain di gudang yang sama tidak dapat dipakai tanpa transfer project. | Validasi saat posting dengan lock STOCK_BALANCE kunci terkait; untuk mundur tanggal cek `MIN(qty_after)` SLE sesudahnya + `qty_change`. | CFG-ST02, OQ-OPS-06 |
| DR-OPS-017 | Valuasi rata-rata bergerak dihitung per kunci item + gudang + project (BR-OPS-004): baris masuk `valuation_rate_baru = (value_before + qty_in × incoming_rate) / (qty_before + qty_in)`; baris keluar memakai `valuation_rate` saat itu, `stock_value_difference = qty_change × valuation_rate`. FIFO memakai STOCK_VALUATION_LAYER pada kunci yang sama. Transfer project mengeluarkan dari kunci asal pada rate kunci asal dan memasukkan ke kunci tujuan pada rate yang sama. Metode per item dikunci setelah transaksi. | Library valuasi tunggal dipakai posting dan repost; pembulatan rate skala 9, nilai skala 6. | D-OPS-04, CFG-ST01 |
| DR-OPS-018 | Transaksi atau pembatalan dengan `posting_datetime` lebih awal dari SLE terakhir pada kunci item + gudang + project membuat STOCK_REPOST_REQUEST untuk kunci itu; job asinkron menghitung ulang kolom turunan SLE sesudahnya dan memposting voucher penyesuaian GL (selisih HPP/persediaan) dengan idempotency key per `(document, recalc_version)`. Laporan nilai stok menandai kunci item + gudang + project yang repost-nya belum selesai. Mundur lebih dari CFG-ST07 hari tanpa `stock.backdate` (OPS-VAL-031), ke gudang yang sedang dibekukan karena opname (CFG-ST05, OPS-VAL-032), atau ke periode CLOSED ditolak. | Antrean + lock per item + gudang + project; retry dengan backoff; status FAILED masuk monitor integrasi. | D-OPS-DM-10, DR-008 |
| DR-OPS-019 | Persediaan perpetual: per PT per akun persediaan per project, Σ `stock_value_difference` SLE (gudang dengan `stock_account_id` tersebut, `project_id` sama) = saldo GL akun itu pada project tersebut, setelah repost selesai. | Butir checklist tutup periode otomatis (CLOSE_CHECKLIST_ITEM `AUTOMATED`); selisih hanya peringatan, tidak menahan (17 Des 2026, DOC-25 K11). | D-OPS-05 |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. | FD-17 R-17.1–R-17.5, DR-011 |
| DR-OPS-021 | VOUCHER dari dokumen operasional: satu PT, `project` dari header di setiap baris, seimbang per project (transfer antar-project lewat INTER_PROJECT). | Validasi posting Accounting (ACC-VAL-034). | DR-021, D-ORG-15 |
| DR-OPS-022 | Referensi baris hilir ke hulu (QI→SOI, SOI→DNI, DNI/SOI→SII, MRI→POI, POI→PRI, PRI/POI→PII): PT, pihak, dan item sama; kumulatif qty/nilai hilir SUBMITTED ≤ qty/nilai hulu × (1 + toleransi CFG-PU04 atau CFG-SL). Kolom turunan hulu diperbarui saat submit/cancel hilir. | Lock baris hulu `FOR UPDATE` saat submit hilir + validasi service. | CFG-PU04, D-OPS-07 |
| DR-OPS-023 | Pasangan antar-PT: DN ↔ PR dan SI ↔ PI saling menunjuk lewat `inter_company_ref_id`; `counterparty_company_id` sisi asal = PT sisi tujuan dan sebaliknya, = `represents_company_id` pihak internal; item, qty, dan nilai (harga pokok untuk DN ↔ PR) sama. GL memakai 1130/2140 berpasangan (DR-027). Pembatalan satu sisi membatalkan pasangannya; pasangan gagal dibuat → posting sisi asal dibatalkan. Di baseline hanya DN ↔ PR (transfer antar-PT, FD-38) yang dipakai; SI ↔ PI menunggu FR-SL-015 (P2). | Dibuat dan diposting dalam satu transaksi; CHECK `counterparty_company_id <> company_id`. | D-OPS-09, FD-30 R-30.3, DR-027 |
| DR-OPS-024 | Retur (`is_return = true`): `return_against` wajib, PT dan pihak sama, qty negatif, kumulatif retur ≤ qty asal − retur sebelumnya; valuasi retur penjualan memakai `incoming_rate` DN asal. | Validasi service + kolom turunan `returned_qty`. | Pola ERPNext |
| DR-OPS-025 | Barang `has_batch_no` wajib `batch_id` di setiap baris stok dan SLE; batch kedaluwarsa memblokir pengeluaran (peringatan bila CFG-ST06). Barang `has_serial_no` wajib `serial_no_id`, satu baris per serial (`stock_qty = 1`); serial hanya dapat dikeluarkan dari gudang tempatnya berada. | Validasi service; status SERIAL_NO diperbarui dalam transaksi posting. | MD-070, MD-071 |
| DR-OPS-026 | Alokasi Payment Entry: tepat satu FK referensi terisi; `0 < allocated_amount ≤ outstanding_amount`; Σ alokasi ≤ `paid_amount`; referensi PT dan pihak sama; `bank_account_id` milik PT dan project terdaftar sebagai pemakai rekening. | CHECK + lock baris faktur `FOR UPDATE` + ACC-VAL-035/039. | FD-33 R-33.3, R-33.5 |
| DR-OPS-027 | Σ `PAYMENT_TERMS_LINE.invoice_portion` = 100 per template; Σ `PAYMENT_SCHEDULE.payment_amount` = `grand_total` dan Σ `invoice_portion` = 100 per dokumen. | Validasi service saat simpan. | DOC-19 §4.11 |
| DR-OPS-028 | Belanja langsung: `update_stock = true` → baris STOCK wajib `warehouse_id` dan PI membentuk SLE (CFG-PU03 tidak berlaku); `is_direct_purchase = true` → tanpa `purchase_order_item_id`/`purchase_receipt_item_id`; `paid_by_employee = true` → `payee_user_id` atau `payee_name` wajib dan `account_id` = **2160** Utang penggantian karyawan (bukan 2110); `is_paid = true` → `mode_of_payment_id`, `bank_account_id` (atau akun kas kecil **1111** PT), `paid_amount = grand_total`. `paid_by_employee` dan `is_paid` tidak boleh keduanya true. | CHECK + validasi service. | Praktik GFC (DOC-19 §9.1), QD-OPS-07 |
| DR-OPS-029 | Cek batas kredit saat submit SO (dan SI bila `bypass_credit_limit_check_at_sales_order`): piutang terbuka + SO belum ditagih + dokumen ini ≤ `credit_limit` PT; hasil `WARNED`/`BLOCKED` sesuai CFG-SL03; bypass memerlukan DOCUMENT_APPROVAL. | Validasi service; hasil disimpan di `credit_check_result`. | CFG-SL03, OQ-OPS-09 |
| DR-OPS-030 | Referensi polimorfik (`master_type`+`master_id`, `link_type`+`link_id`, `document_type`+`document_id`, `document_line_id`) harus menunjuk record yang ada, di PT yang sama bila record per PT. | Trigger validasi per tipe; tidak ada FK fisik. | D-OPS-DM-07 |
| DR-OPS-031 | Kolom pihak eksplisit: tepat satu kolom pihak terisi sesuai `party_type` (PARTY_ACCOUNT, PARTY_BANK_ACCOUNT, PAYMENT_ENTRY); tepat satu `address_id`/`contact_id` di PARTY_ADDRESS_LINK. | CHECK `num_nonnulls(...) = 1`. | D-OPS-DM-07 |
| DR-OPS-032 | Hanya ITEM `STOCK` yang membentuk SLE dan STOCK_BALANCE; NON_STOCK dibebankan langsung; FIXED_ASSET wajib Asset Category dan diteruskan ke modul aset (P2). Barang `is_sales_item = false` tidak dapat di dokumen jual, `is_purchase_item = false` tidak dapat di dokumen beli. | Validasi service. | OPS-VAL-008, DOC-19 §4.1 |
| DR-OPS-033 | Gudang pada baris dokumen adalah node daun, aktif, bukan tipe transit kecuali langkah transit; gudang dengan saldo ≠ 0 tidak dapat dinonaktifkan. | Validasi service + cek STOCK_BALANCE. | OPS-VAL-005, OPS-VAL-012 |
| DR-OPS-034 | Stock Entry: gudang asal dan tujuan milik PT yang sama; untuk transfer, kunci asal (gudang, project) ≠ kunci tujuan (gudang, project) — gudang sama boleh bila project berbeda (transfer project, BR-OPS-004); perpindahan antar-PT ditolak (gunakan DN ↔ PR). | FK komposit + CHECK. | D-OPS-03, D-OPS-09 |
| DR-OPS-035 | `reserved_qty`, `ordered_qty`, `requested_qty` di STOCK_BALANCE diperbarui saat submit/cancel/close SO, PO, MR dan saat dokumen hilir mengurangi sisa terbuka. | Dalam transaksi yang sama dengan perubahan status dokumen. | Pola ERPNext Bin |
| DR-OPS-036 | Pihak internal (`represents_company_id`) tidak boleh mewakili PT pemilik dokumen; dokumen dengan pihak internal wajib membentuk pasangan antar-PT. Di baseline hanya pasangan DN ↔ PR lewat transfer antar-PT (FD-38); SO dan SI ke pihak internal menunggu FR-SL-015 (P2). | CHECK saat submit. | OPS-VAL-013 |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). | ACC-VAL-003 |

---

## 6. Kunci, indeks, dan konkurensi

### 6.1 Kunci unik dan indeks utama

| Tabel | Kunci unik / indeks | Kegunaan |
|---|---|---|
| STOCK_LEDGER_ENTRY | **`(item_id, warehouse_id, project_id, posting_datetime, sle_seq)`** | Indeks utama per kunci valuasi (BR-OPS-004): saldo per tanggal, valuasi berurutan, repost mulai titik tertentu |
| STOCK_LEDGER_ENTRY | `(document_type, document_id)`; `(company_id, posting_date)`; `(project_id, item_id, posting_date)`; `(batch_id, warehouse_id, project_id)` partial `WHERE batch_id IS NOT NULL` | Pembatalan dan audit dokumen; laporan per PT, per project; saldo batch (rincian) |
| STOCK_BALANCE | UK `(item_id, warehouse_id, project_id)`; indeks `(company_id, warehouse_id)`, `(company_id, project_id)` | Kunci serialisasi posting; laporan stok per gudang dan per project |
| STOCK_VALUATION_LAYER | `(item_id, warehouse_id, project_id, posting_datetime)` partial `WHERE is_exhausted = false` | Ambil lapisan FIFO tertua per kunci |
| STOCK_REPOST_REQUEST | UK partial `(item_id, warehouse_id, project_id) WHERE status IN ('QUEUED','RUNNING')` | Satu permintaan aktif per kunci |
| Header dokumen | UK `(company_id, document_number)`; indeks `(company_id, status, posting_date)`; `(customer_id, posting_date)` / `(supplier_id, posting_date)`; `(voucher_id)` | Daftar dokumen, laporan pihak, penelusuran GL ke dokumen |
| Baris dokumen | `(<header>_id, line_no)` UK; indeks pada setiap FK baris sumber (`sales_order_item_id`, `purchase_order_item_id`, dsb.) | Hitung kolom turunan per_* |
| SALES_INVOICE / PURCHASE_INVOICE | partial `(company_id, customer_id / supplier_id) WHERE outstanding_amount <> 0`; UK `(company_id, supplier_id, bill_no)` | Aging piutang/utang, cegah faktur ganda |
| ITEM_PRICE | Exclusion constraint DR-OPS-011; indeks `(price_list_id, item_id, uom_id)` | Ambil harga |
| Master | UK kode (`item_code`, `customer_code`, `supplier_code`, `warehouse_code`, `code`); `ITEM_BARCODE.barcode`; indeks trigram pada nama untuk pencarian dan deteksi duplikat (OPS-VAL-011) | Pencarian cepat |

### 6.2 Konkurensi posting stok

1. Posting dokumen stok berjalan dalam **satu transaksi database**: validasi → kunci → hitung valuasi → insert SLE → update STOCK_BALANCE → update kolom turunan dokumen hulu → bentuk dan posting VOUCHER (in-process) atau tulis INTEGRATION_MESSAGE (outbox).
2. **Serialisasi per item + gudang + project:** sebelum menghitung valuasi, posting mengunci baris STOCK_BALANCE terkait dengan `SELECT … FOR UPDATE`, **diurutkan** berdasarkan `(item_id, warehouse_id, project_id)` untuk mencegah deadlock antar-dokumen multi-baris (transfer project mengunci kunci asal dan tujuan dalam urutan yang sama). Batch/serial tidak menambah tingkat kunci. Baris STOCK_BALANCE yang belum ada dibuat dengan `INSERT … ON CONFLICT (item_id, warehouse_id, project_id) DO NOTHING` lalu dikunci. Contoh: DN `MNM-0001` dari `C1A-UTAMA` project "Sub BU 2.1 - Project C1" tidak menunggu DN barang sama di gudang sama untuk Project C2.
3. Baris dokumen hulu (SO/PO/MR item, faktur yang dialokasikan) dikunci `FOR UPDATE` setelah STOCK_BALANCE untuk mencegah lebih-kirim/lebih-bayar (DR-OPS-022, DR-OPS-026).
4. Job repost mengambil **advisory lock** per `(item_id, warehouse_id, project_id)` dan mengunci STOCK_BALANCE yang sama, sehingga posting baru untuk kunci itu menunggu selama hitung ulang; repost dipecah per batch baris agar lock tidak lama.
5. Optimistic locking (`row_version`) untuk penyuntingan dokumen DRAFT dan master (MC-07).
6. Isolasi `READ COMMITTED` dengan lock eksplisit di atas sudah cukup; `SERIALIZABLE` tidak diwajibkan.

### 6.3 Volume dan partisi

| Hal | Ketentuan (ditetapkan 7 Des 2026) |
|---|---|
| Partisi SLE | Partisi range per tahun `posting_date` bila volume per tenant melebihi ±10 juta baris (QD-OPS-10 ditutup, sejalan D-07/Q-013 Accounting). PK menjadi `(stock_ledger_entry_id, posting_date)` pada desain fisik. |
| Arsip | Tidak ada penghapusan; partisi tahun lama dapat dipindah ke tablespace murah. |
| Laporan stok per tanggal | Dihitung dari SLE (`qty_after` baris terakhir ≤ tanggal); untuk tanggal kini memakai STOCK_BALANCE. Snapshot bulanan opsional bila laporan lambat. |

---

## 7. Pemetaan ke ERPNext dan Odoo

Nama ERPNext/Odoo sebagai pembanding perilaku; dapat berbeda antar-versi.

| Entitas | ERPNext (DocType) | Odoo (model) |
|---|---|---|
| UOM, UOM_CATEGORY | UOM, UOM Category | `uom.uom`, `uom.category` |
| UOM_CONVERSION, ITEM_UOM | UOM Conversion Factor, UOM Conversion Detail | rasio di `uom.uom` |
| ITEM | Item | `product.template` + `product.product` |
| ITEM_GROUP, ITEM_GROUP_DEFAULT | Item Group, Item Default (pada Item Group) | `product.category` + property per company |
| ITEM_DEFAULT | Item Default | company-dependent property |
| ITEM_BARCODE | Item Barcode | `product.product.barcode` |
| ITEM_SUPPLIER | Item Supplier | `product.supplierinfo` |
| ITEM_REORDER | Item Reorder | `stock.warehouse.orderpoint` |
| BRAND | Brand | (modul tambahan) |
| BATCH, SERIAL_NO | Batch, Serial No | `stock.lot` |
| MASTER_COMPANY_RESTRICTION | Allowed To Transact With (`companies`) | `company_id` / `company_ids` |
| CUSTOMER, SUPPLIER | Customer, Supplier | `res.partner` (customer_rank / supplier_rank) |
| CUSTOMER_GROUP, SUPPLIER_GROUP, TERRITORY, SALES_PERSON | Customer Group, Supplier Group, Territory, Sales Person | `res.partner.category`, `crm.team`, `res.users` |
| PARTY_ACCOUNT | Party Account | `property_account_receivable_id` / `payable_id` |
| CUSTOMER_CREDIT_LIMIT | Customer Credit Limit | `credit_limit` |
| PARTY_BANK_ACCOUNT | Bank Account (party) | `res.partner.bank` |
| ADDRESS, CONTACT, PARTY_ADDRESS_LINK | Address, Contact, Dynamic Link | `res.partner` anak (`parent_id`, `type`) |
| PRICE_LIST, ITEM_PRICE | Price List, Item Price | `product.pricelist`, `product.pricelist.item` |
| PRICING_RULE | Pricing Rule | `product.pricelist.item` (aturan) |
| PAYMENT_TERMS_TEMPLATE, PAYMENT_TERMS_LINE | Payment Terms Template, Payment Terms Template Detail | `account.payment.term`, `account.payment.term.line` |
| MODE_OF_PAYMENT, MODE_OF_PAYMENT_ACCOUNT | Mode of Payment, Mode of Payment Account | `account.payment.method.line` / journal |
| TAX_TEMPLATE, TAX_TEMPLATE_LINE | Sales/Purchase Taxes and Charges Template + baris | `account.tax`, `account.fiscal.position` |
| ITEM_TAX_TEMPLATE | Item Tax Template | `taxes_id` / `supplier_taxes_id` pada produk |
| WAREHOUSE, WAREHOUSE_TYPE | Warehouse, Warehouse Type | `stock.warehouse` + `stock.location` (`usage`) |
| STOCK_ENTRY_TYPE | Stock Entry Type | `stock.picking.type` |
| STOCK_ADJUSTMENT_REASON | — (remarks) | scrap/adjustment reason |
| QUOTATION, QUOTATION_ITEM | Quotation, Quotation Item | `sale.order` (state draft/sent), `sale.order.line` |
| SALES_ORDER, SALES_ORDER_ITEM | Sales Order, Sales Order Item | `sale.order`, `sale.order.line` |
| DELIVERY_NOTE, DELIVERY_NOTE_ITEM | Delivery Note, Delivery Note Item | `stock.picking` (outgoing), `stock.move` |
| SALES_INVOICE, SALES_INVOICE_ITEM | Sales Invoice, Sales Invoice Item | `account.move` (out_invoice), `account.move.line` |
| MATERIAL_REQUEST, MATERIAL_REQUEST_ITEM | Material Request, Material Request Item | `purchase.requisition` / replenishment |
| SUPPLIER_QUOTATION, SUPPLIER_QUOTATION_ITEM | Supplier Quotation (+ Item) | `purchase.order` (RFQ) |
| PURCHASE_ORDER, PURCHASE_ORDER_ITEM | Purchase Order (+ Item) | `purchase.order`, `purchase.order.line` |
| PURCHASE_RECEIPT, PURCHASE_RECEIPT_ITEM | Purchase Receipt (+ Item) | `stock.picking` (incoming), `stock.move` |
| PURCHASE_INVOICE, PURCHASE_INVOICE_ITEM | Purchase Invoice (+ Item) | `account.move` (in_invoice) |
| PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE | Payment Entry, Payment Entry Reference | `account.payment`, `account.partial.reconcile` |
| PAYMENT_SCHEDULE | Payment Schedule | `account.move.line` per jatuh tempo |
| DOCUMENT_TAX_LINE | Sales/Purchase Taxes and Charges (anak dokumen) | baris pajak `account.move.line` |
| DOCUMENT_APPROVAL | Workflow / Authorization Rule | `approval.request` / tier validation |
| STOCK_ENTRY, STOCK_ENTRY_ITEM | Stock Entry, Stock Entry Detail | `stock.picking` (internal), `stock.scrap` |
| STOCK_RECONCILIATION (+ ITEM) | Stock Reconciliation (+ Item) | inventory adjustment pada `stock.quant` |
| STOCK_LEDGER_ENTRY | Stock Ledger Entry | `stock.move.line` + `stock.valuation.layer` |
| STOCK_BALANCE | Bin | `stock.quant` (agregat) |
| STOCK_VALUATION_LAYER | `stock_queue` di SLE | `stock.valuation.layer` |
| STOCK_REPOST_REQUEST | Repost Item Valuation | — |

---

## 8. Keputusan desain

| ID | Keputusan | Pilihan | Status | Konsekuensi |
|---|---|---|---|---|
| D-OPS-DM-01 | Sumber kebenaran stok | STOCK_LEDGER_ENTRY adalah sumber kebenaran qty dan nilai; STOCK_BALANCE adalah turunan yang dapat dibangun ulang. | Ditetapkan (7 Des 2026, penerapan usulan) | Laporan stok per tanggal dan audit dapat ditelusuri ke dokumen. STOCK_BALANCE wajib direkonsiliasi berkala (DR-OPS-015). |
| D-OPS-DM-02 | Dokumen sumber GL | SI, PI, PE adalah dokumen Accounting yang membentuk VOUCHER secara in-process; DN, PR, SE, SR membentuk VOUCHER lewat kontrak FD-17 (INTEGRATION_MESSAGE). Keduanya memakai idempotency key yang sama polanya. | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-07, OQ-IKG-06 ditutup) | Satu jalur validasi GL; voucher DN/PR/SI/PI/SE/SR diposting otomatis tanpa approval FD-09, PE tetap mengikuti approval tipe voucher (BR-OPS-012). Bila kelak SI/PI/PE dipindah ke jalur FD-17, tidak perlu ubah skema (`integration_message_id` sudah ada). |
| D-OPS-DM-03 | Satu tabel ITEM | Barang dan jasa dalam satu ITEM dengan `item_kind` STOCK/NON_STOCK/FIXED_ASSET. | Ditetapkan (7 Des 2026, penerapan usulan; MD-060) | Dokumen memakai satu jenis baris; aturan per jenis ditegakkan DR-OPS-032. |
| D-OPS-DM-04 | Pembatasan master grup ke PT | Satu tabel polimorfik MASTER_COMPANY_RESTRICTION untuk semua master grup, bukan tabel join per master. | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-01) | Sederhana dan seragam; integritas `master_id` lewat trigger (DR-OPS-030). |
| D-OPS-DM-05 | Pengaturan per PT | Baris anak dengan `company_id` + FK komposit (ITEM_DEFAULT, ITEM_GROUP_DEFAULT, PARTY_ACCOUNT, CUSTOMER_CREDIT_LIMIT, MODE_OF_PAYMENT_ACCOUNT, ITEM_REORDER). | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-02) | Master tetap satu untuk grup; akun dan gudang tetap tervalidasi milik PT. |
| D-OPS-DM-06 | Akun pada master tingkat grup | Master grup yang memerlukan akun (TAX_TEMPLATE_LINE, STOCK_ENTRY_TYPE, STOCK_ADJUSTMENT_REASON) menyimpan **kode akun COA tunggal grup** (`group_account_code`), diterjemahkan ke `account_id` PT dokumen saat transaksi. | Ditetapkan (7 Des 2026, penerapan usulan; QD-OPS-03 ditutup) | Karena ACCOUNT ber-`company_id` di ERD Accounting. Tanpa FK fisik; validasi bahwa kode ada di COA setiap PT pemakai. |
| D-OPS-DM-07 | Referensi ke beberapa jenis induk | FK eksplisit nullable + CHECK tepat satu untuk ≤ 4 jenis induk (pihak, PAYMENT_ENTRY_REFERENCE, PAYMENT_SCHEDULE); polimorfik `type` + `id` untuk entitas generik (DOCUMENT_TAX_LINE, DOCUMENT_APPROVAL, SLE, MASTER_COMPANY_RESTRICTION, PARTY_ADDRESS_LINK). | Ditetapkan (7 Des 2026, penerapan usulan) | FK nyata di tempat paling kritis (uang); fleksibel di entitas generik. DOC-19 v0.2 §4.9 sudah diselaraskan (`party_type` + `customer_id`/`supplier_id`, QD-OPS-13 ditutup). |
| D-OPS-DM-08 | Model status dokumen | `status` DRAFT/SUBMITTED/CANCELLED + kolom status turunan per dokumen; perubahan setelah submit lewat cancel + amend (`amended_from`). | Ditetapkan (7 Des 2026, penerapan usulan; pola ERPNext) | Riwayat tidak pernah ditimpa; nomor amend mengikuti series (mis. sufiks `-1`). |
| D-OPS-DM-09 | Valuasi | Rata-rata bergerak per item + gudang + project dihitung di SLE; FIFO opsional per item dengan STOCK_VALUATION_LAYER pada kunci yang sama. | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-04, OQ-OPS-01 ditutup) | Satu library valuasi untuk posting dan repost. |
| D-OPS-DM-10 | Transaksi mundur tanggal | Kolom fakta SLE immutable; kolom turunan dihitung ulang asinkron oleh repost (STOCK_REPOST_REQUEST); selisih GL diposting sebagai **voucher penyesuaian** (GL tetap immutable), bukan menghapus GL lama seperti ERPNext. | Ditetapkan (7 Des 2026, penerapan usulan; QD-OPS-06 ditutup) | Konsisten dengan GL append-only Accounting. SLE tidak append-only murni untuk kolom turunan; dibatasi column-level grant dan diaudit lewat `recalc_version`. |
| D-OPS-DM-11 | Antar-PT | Dokumen berpasangan DN ↔ PR dan SI ↔ PI dengan `inter_company_ref_id` + `counterparty_company_id`, GL 1130/2140 senilai harga pokok. | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-09, OQ-OPS-04 ditutup) | Buku tiap PT seimbang; eliminasi tetap fase berikutnya (D-ORG-04). |
| D-OPS-DM-12 | Grain saldo dan valuasi stok | **Per item + gudang + project** (BR-OPS-004 DOC-18). STOCK_BALANCE, STOCK_LEDGER_ENTRY, STOCK_VALUATION_LAYER (dan STOCK_REPOST_REQUEST) memakai kunci `(item_id, warehouse_id, project_id)`; batch/serial dilacak sebagai rincian di dalam kunci. Perpindahan antar-project dalam gudang yang sama = Stock Entry transfer project dengan 1190. | **Ditetapkan (7 Des 2026)**, mengganti usulan v0.1 "per item+gudang" (QD-OPS-02 ditutup) | Saldo GL 1150 per project selalu sama dengan buku stok per project dan tidak negatif; rate valuasi dapat berbeda antar-project dalam satu gudang; jumlah baris STOCK_BALANCE bertambah sebanding jumlah project per gudang. |
| D-OPS-DM-13 | Barang ber-serial | Satu baris dokumen/SLE per serial (`stock_qty = 1`), bukan *Serial and Batch Bundle*. | Ditetapkan (7 Des 2026, penerapan usulan; serial P2) | Sederhana; dokumen dengan banyak serial menjadi banyak baris (QD-OPS-09). |
| D-OPS-DM-14 | `company_id` di baris dokumen | Disalin dari header untuk FK komposit baris ke gudang/akun PT. | Ditetapkan (7 Des 2026, penerapan usulan; MT-07) | Redundansi kecil, integritas lintas PT ditegakkan database. |

---

## 9. Pertanyaan desain (ditutup 7 Des 2026)

Semua QD-OPS ditutup dengan nilai usulan v0.1, **kecuali QD-OPS-02** yang diputuskan berbeda (kunci item + gudang + project, paket keputusan A.5).

| ID | Pertanyaan | Entitas terdampak | Keputusan akhir |
|---|---|---|---|
| QD-OPS-01 | Metode valuasi: rata-rata bergerak atau FIFO, seragam atau per barang? | ITEM, SLE, STOCK_VALUATION_LAYER | **Ditutup (7 Des 2026):** rata-rata bergerak, FIFO opsional per barang (OQ-OPS-01). |
| QD-OPS-02 | Apakah stok dan valuasi perlu dipisah per project dalam satu gudang? | STOCK_BALANCE, SLE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST | **Ditutup (7 Des 2026): ya, kunci item + gudang + project** (BR-OPS-004, D-OPS-DM-12). Usulan v0.1 "grain item+gudang; satu gudang per project" tidak dipakai. Gudang boleh dipakai beberapa project; transfer project dalam gudang yang sama memakai 1190. |
| QD-OPS-03 | Akun pada master grup cukup kode COA grup, atau perlu baris anak per PT? | TAX_TEMPLATE_LINE, STOCK_ENTRY_TYPE, STOCK_ADJUSTMENT_REASON | **Ditutup (7 Des 2026):** kode COA grup (D-OPS-DM-06), karena COA tunggal grup (D-ORG-13). |
| QD-OPS-04 | Antar-PT senilai harga pokok atau jual-beli dengan margin? "Transfer antar-PT" di STOCK_ENTRY_TYPE sebagai pintasan UI? | DELIVERY_NOTE, PURCHASE_RECEIPT, SALES_INVOICE, PURCHASE_INVOICE | **Ditutup (7 Des 2026):** harga pokok, pasangan DN ↔ PR; jenis "Transfer antar-PT" = pintasan UI (OQ-OPS-04); pasangan diposting otomatis tanpa approval PT tujuan (D-ORG-18, OQ-OPS-18). |
| QD-OPS-05 | Kepemilikan SI/PI/PE | SA-18 | **Ditutup (7 Des 2026):** Accounting (D-OPS-07, OQ-IKG-06). |
| QD-OPS-06 | Transaksi mundur tanggal: hitung ulang asinkron atau dilarang setelah tanggal pembekuan? | SLE, STOCK_REPOST_REQUEST | **Ditutup (7 Des 2026):** hitung ulang asinkron + pembekuan per CFG-ST05; batas tanpa `stock.backdate` CFG-ST07 = 7 hari. |
| QD-OPS-07 | Master karyawan untuk reimbursement; akun utang karyawan; pemasok umum belanja langsung | PURCHASE_INVOICE, PAYMENT_ENTRY | **Ditutup (7 Des 2026):** `payee_user_id` + `payee_name`; akun utang karyawan = **2160** Utang penggantian karyawan (COA DOC-19 §6); `supplier_id` kosong boleh untuk belanja langsung. |
| QD-OPS-08 | Bolehkah baris dokumen mengganti project header (R-33.1)? | Baris dokumen, SLE | **Ditutup (7 Des 2026):** tidak; project dari header saja. `project_id` baris hanya ditambahkan bila kelak parameter diaktifkan. |
| QD-OPS-09 | Kebutuhan batch/serial dan bentuk penyimpanan serial | BATCH, SERIAL_NO, baris dokumen | **Ditutup (7 Des 2026):** batch P1, serial P2 baris per serial (OQ-OPS-03). |
| QD-OPS-10 | Volume transaksi per tenant untuk partisi SLE | SLE | **Ditutup (7 Des 2026):** partisi per tahun bila > ±10 juta baris (Q-013). |
| QD-OPS-11 | Penomoran dokumen operasional: saat simpan atau saat submit? | Semua header dokumen | **Ditutup (7 Des 2026):** `ON_SAVE` untuk Quotation/SO/PO/MR, `ON_POST` untuk dokumen GL; diatur per NUMBERING_SERIES. |
| QD-OPS-12 | Approval memakai DOCUMENT_APPROVAL tersendiri atau APPROVAL_RULE Accounting? Siapa penyetuju? | DOCUMENT_APPROVAL | **Ditutup (7 Des 2026):** DOCUMENT_APPROVAL dengan aturan serupa APPROVAL_RULE; penyetuju per OQ-OPS-10 (pemegang permission per PT). Diubah 15 Des 2026 (DOC-26): MR disetujui PM; PO dua tingkat (SPV, Kepala Procurement ≥ CFG-PU10 = Rp 5.000.000); CFG-PU07 = Rp 50.000.000 kini untuk SPK. DOCUMENT_APPROVAL juga dipakai SPK dan Voucher Pengeluaran (usulan). |
| QD-OPS-13 | Nama kolom pihak: `party_id` atau `customer_id`/`supplier_id` eksplisit? | PARTY_ACCOUNT, PARTY_BANK_ACCOUNT, PAYMENT_ENTRY | **Ditutup (7 Des 2026):** FK eksplisit (D-OPS-DM-07); DOC-19 v0.2 sudah disesuaikan. |
| QD-OPS-14 | Reservasi stok SO: lunak atau keras? | STOCK_BALANCE | **Ditutup (7 Des 2026):** lunak (`reserved_qty` per kunci). |
| QD-OPS-15 | Pricing Rule multi-barang dan Item Tax Template multi-jenis pajak? | PRICING_RULE, ITEM_TAX_TEMPLATE | **Ditutup (7 Des 2026):** satu target / satu jenis pajak. |
| QD-OPS-16 | Barang pinjaman sebagai gudang khusus? Default batas kredit per Customer Group? | WAREHOUSE_TYPE, CUSTOMER_GROUP | **Ditutup (7 Des 2026):** gudang khusus (OQ-OPS-08); batas kredit per pelanggan saja. |

---

## 10. Langkah berikutnya

1. Desain fisik: DDL PostgreSQL (T2), exclusion constraint, column-level grant SLE, UK `(item_id, warehouse_id, project_id)`, partisi, dan uji beban posting stok paralel per kunci item + gudang + project (NFR-OPS-01).
2. Migrasi saldo awal stok per gudang **dan project** lewat Stock Reconciliation Opening (Dr 1150 / Cr 3900), cocokkan dengan GL per project (DR-OPS-019).
3. Pertahankan keterlacakan entitas ↔ FR (§2) setiap kali DOC-18 berubah.
4. ~~Sisa terbuka: format NPWP/NITKU (OQ-OPS-11)~~ — ditutup 16 Des 2026: `tax_id` NPWP 16 digit/NIK, `tax_location_code` NITKU 22 digit (DOC-25 §5 A6).
