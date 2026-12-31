# Entity Relationship Diagram (ERD) dan Model Data Logis

## Modul Sales, Purchase, Warehouse/Stock, Inventory, dan Penjualan Unit Properti — ERP ISYKARIMAN GROUP

| Atribut | Nilai |
|---|---|
| ID dokumen | DOC-20 |
| Status | Ditetapkan (7 Des 2026, penerapan usulan) sebagai model data logis baseline |
| Versi | 0.4.40 |
| Tanggal | 31 Desember 2026 |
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
| 0.4 | 25-12-2026 | Penjualan unit properti masuk go-live (DOC-25 K30; DOC-14 §3.82). Area baru **SA-20** §4.9 dengan 13 entitas, sehingga total 85. PAYMENT_SCHEDULE, PAYMENT_ENTRY_REFERENCE, dan PAYMENT_TERMS_LINE bertambah kolom. DR-OPS-027, OC-07, dan D-OPS-DM-07 disesuaikan; DR-OPS-038–042 dan D-OPS-DM-15 baru. Struktur SA-20 berstatus Usulan sampai ditelaah Tech Lead. |
| 0.4.1 | 26-12-2026 | PROPERTY_SALE: lima kolom pengajuan diskon; DR-OPS-043; penyetuju pembatalan di DR-OPS-042 (DOC-25 K31, K33; DOC-14 §3.84). |
| 0.4.2 | 26-12-2026 | §1.1, SA-16, §4.5: tabel penjualan umum menjadi wadah, dipakai setelah go-live. Struktur tidak berubah (DOC-25 K35; DOC-14 §3.85). |
| 0.4.3 | 26-12-2026 | PROJECT_SALES_APPROVAL: `stage_project_id`; DR-OPS-044; pengisi harga terendah (DOC-25 K36; DOC-14 §3.86). |
| 0.4.4 | 27-12-2026 | Entitas baru UNIT_TYPE_PAYMENT_PLAN (SA-20 menjadi 14, total 86). PROPERTY_SALE: `unit_type_payment_plan_id`, `cash_price`. PAYMENT_PROOF: `accept_note`. DR-OPS-045, DR-OPS-046 (DOC-25 K37, K38; DOC-14 §3.87). |
| 0.4.5 | 27-12-2026 | UNIT_CHANGE_REQUEST menjadi kepala pengajuan (`project_id`, `approved_at`, jenis baru); entitas baru UNIT_CHANGE_REQUEST_LINE (SA-20 menjadi 15, total 87). DR-OPS-047, DR-OPS-048 (DOC-25 K39; DOC-14 §3.88). |
| 0.4.6 | 28-12-2026 | Entitas baru STOCK_ENTRY_ITEM_ALLOCATION (SA-19 menjadi 9, total 88); DR-OPS-049, DR-OPS-050: pembagian bahan bangunan ke unit (DOC-25 K44; DOC-14 §3.94). |
| 0.4.7 | 28-12-2026 | §3.2: akun pemakaian untuk pembangunan unit, usulan. Struktur tabel tidak berubah (DOC-25 K45; DOC-14 §3.95). |
| 0.4.8 | 28-12-2026 | Entitas baru UNIT_OPENING_COST (SA-20 menjadi 16, total 89); DR-OPS-051 (DOC-25 K46; DOC-14 §3.96). |
| 0.4.9 | 28-12-2026 | §4.6B: BUDGET_CATEGORY, BUDGET_VERSION, BUDGET_LINE, BUDGET_MANUAL_USAGE, BUDGET_OVERRUN_LOG (SA-17 menjadi 14, total 94); kolom `budget_category_id` di baris MR, PO, dan PI; DR-OPS-052 (DOC-25 K47; DOC-14 §3.97). |
| 0.4.10 | 28-12-2026 | §4.7A: SUPPLIER_CERTIFICATE (SA-13 menjadi 13), WITHHOLDING_TAX_RATE (SA-14 menjadi 11), PAYMENT_ENTRY_DEDUCTION (SA-18 menjadi 9), total 97; DR-OPS-053 dan penyesuaian DR-OPS-026 (DOC-25 K48; DOC-14 §3.98). |
| 0.4.11 | 28-12-2026 | OPENING_PARTY_LINE (SA-18 menjadi 10, total 98); kolom `is_opening` di SI, PI, dan PE; DR-OPS-054 (DOC-25 K49; DOC-14 §3.99). |
| 0.4.12 | 28-12-2026 | DOCUMENT_APPROVAL dihapus (SA-17 menjadi 13, total 97); `approved_by`, `approved_at`, dan `discount_approved_by` dilepas dari dokumen ber-workflow; DR-OPS-055, DR-OPS-043 (DOC-25 K50; DOC-14 §3.100). |
| 0.4.13 | 28-12-2026 | PAYMENT_PROOF: `transfer_amount`; DR-OPS-056 (DOC-25 K54; DOC-14 §3.104). |
| 0.4.14 | 28-12-2026 | DR-OPS-043: penyetuju harga di bawah HPP anggaran (DOC-25 K55; DOC-14 §3.105). |
| 0.4.15 | 29-12-2026 | HPP anggaran: `UNIT_TYPE.budget_cost`, `PROPERTY_SALE.budget_cost_snapshot`, jenis pengajuan `BUDGET_COST`; DR-OPS-057 baru, DR-OPS-043, 044, 047, 048 disesuaikan (DOC-25 K56; DOC-14 §3.106). |
| 0.4.16 | 29-12-2026 | DR-OPS-058: kunci unik faktur saldo awal; UK `bill_no` hanya untuk faktur biasa (DOC-25 K57; DOC-14 §3.108). |
| 0.4.17 | 29-12-2026 | OPENING_PARTY_LINE: `installment_no`, beberapa baris menjadi satu faktur; DR-OPS-059 baru (DOC-25 K63; DOC-14 §3.116). |
| 0.4.18 | 29-12-2026 | PAYMENT_ENTRY: `account_id` boleh 2120 untuk mengembalikan kelebihan bayar pelanggan (DOC-25 K64; DOC-14 §3.117). |
| 0.4.19 | 29-12-2026 | Diselaraskan dengan draf SQL 0.7: `supplier_id` di PURCHASE_INVOICE kosong juga untuk utang karyawan; DR-OPS-028, 054, 058, 059 diperjelas (DOC-14 §3.118). |
| 0.4.20 | 29-12-2026 | Diselaraskan dengan draf SQL 0.8: tarif PPh disimpan sebagai persen; DR-OPS-050, 052, 053, 055 dan SUPPLIER_CERTIFICATE diperjelas (DOC-14 §3.119). |
| 0.4.21 | 29-12-2026 | PPN uang pembeli unit: `vat_treatment` di UNIT_TYPE dan PROPERTY_SALE, `vat_amount` di PAYMENT_SCHEDULE, `tax_invoice_number` di PAYMENT_ENTRY, `refund_vat_amount` di SALE_CANCELLATION; DOCUMENT_TAX_LINE menerima PAYMENT_ENTRY; DR-OPS-060 baru (DOC-25 K71; DOC-14 §3.127). |
| 0.4.22 | 29-12-2026 | §4.6B: `source_total` di BUDGET_VERSION, daftar alasan di BUDGET_OVERRUN_LOG, lampiran BUDGET_MANUAL_USAGE; DR-OPS-052 per PT per project (DOC-25 K72; DOC-14 §3.128). |
| 0.4.23 | 30-12-2026 | PROPERTY_SETTING diganti SETTING_VALUE di DOC-06 §5.10 (SA-20 menjadi 15, total 96) (DOC-25 K74; DOC-14 §3.130). |
| 0.4.24 | 30-12-2026 | §4.7A: WITHHOLDING_TAX_RATE menjadi TAX_RATE untuk PPN dan PPh (total tetap 96); sumber tarif di TAX_TEMPLATE_LINE; tarif, tanggal pajak, nilai sebelum pajak, dan tanda biaya di DOCUMENT_TAX_LINE; nomor dan tanggal faktur pajak di PURCHASE_INVOICE; DR-OPS-053, 060, 061, 062 (DOC-25 K75; DOC-14 §3.131). |
| 0.4.25 | 30-12-2026 | §4.9: pengaturan sampai P-18; `refund_due_date` memakai P-18 (DOC-25 K80; DOC-14 §3.136). |
| 0.4.26 | 31-12-2026 | DR-OPS-043, DR-OPS-057, dan UNIT_CHANGE_REQUEST: harga di bawah HPP anggaran ditolak. Tabel dan kolom tidak berubah (DOC-25 K82; DOC-14 §3.138). |
| 0.4.27 | 31-12-2026 | DR-OPS-044, DR-OPS-057: unit tanpa HPP anggaran belum dapat dijual. Tabel dan kolom tidak berubah (DOC-25 K83; DOC-14 §3.139). |
| 0.4.28 | 31-12-2026 | Tambahan sebelum desain dikunci: baris potongan kontraktor boleh negatif (DR-OPS-008), `contractor_kind` di SUPPLIER, tiga tanggal rencana di PROPERTY_SALE, dua jenis SALE_ADDENDUM, UNIT_OPENING_COST per project dan per PT (DR-OPS-051), nomor faktur pemasok yang mirip (DR-OPS-063 baru) (DOC-25 K84; DOC-14 §3.140). |
| 0.4.29 | 31-12-2026 | PURCHASE_INVOICE: kolom `over_limit_reason`; DR-OPS-064 baru (DOC-25 K85; DOC-14 §3.142). |
| 0.4.30 | 31-12-2026 | SALE_ADDENDUM: empat kolom ganti nama pembeli, dan berlaku sejak booking; DR-OPS-065 baru (DOC-25 K86; DOC-14 §3.143). |
| 0.4.31 | 31-12-2026 | CANCEL_REASON: `letter_source`; SALE_CANCELLATION: `final_warning_date`; DR-OPS-066 baru (DOC-25 K88; DOC-14 §3.145). |
| 0.4.32 | 31-12-2026 | UNIT_TYPE: `break_even_price`; PROPERTY_SALE: `break_even_snapshot`; jenis pengajuan BREAK_EVEN; harga terendah cicilan yang kosong dihitung (DR-OPS-045); DR-OPS-067 baru (DOC-25 K89; DOC-14 §3.146). |
| 0.4.33 | 31-12-2026 | PROPERTY_SALE: `extension_count`; DR-OPS-068 baru; nomor PO mengikuti DOC-06 VN-009 (DOC-25 K90; DOC-14 §3.147). |
| 0.4.34 | 31-12-2026 | PROPERTY_REFERENCE: `check_scope`; DR-OPS-069 baru; DR-OPS-053 (arah pembulatan); contoh kode tarif jasa konsultansi; P-22 dan P-23 (DOC-25 K91; DOC-14 §3.148). |
| 0.4.35 | 31-12-2026 | §4.7C baru: Voucher Pengeluaran, pembagiannya, rincian unit di baris tagihan, dan Jenis Biaya (SA-18 menjadi 16, total 102); kolom baru di PURCHASE_INVOICE, PURCHASE_INVOICE_ITEM, PAYMENT_ENTRY_REFERENCE; DR-OPS-070, 071, dan 072 baru (DOC-25 K94; DOC-14 §3.151). |
| 0.4.36 | 31-12-2026 | §4.9: pengaturan sampai P-24; perkiraan denda telat mengembalikan dihitung layanan, tanpa kolom baru (DOC-25 K95; DOC-14 §3.152). |
| 0.4.37 | 31-12-2026 | §4.7C: EXPENSE_TYPE_CHANGE, perubahan jenis biaya yang menunggu persetujuan (SA-18 menjadi 17, total 103); DR-OPS-073 baru; syarat voucher yang digabung dalam satu pembayaran di DR-OPS-070 (DOC-25 K96; DOC-14 §3.153). |
| 0.4.38 | 31-12-2026 | Pembeli berjalan: PROPERTY_SALE `ob_import_id`, PAYMENT_SCHEDULE `opening_paid_amount` dan `opening_paid_vat_amount`; DR-OPS-074 baru; DR-OPS-039 dan DR-OPS-044: keadaan unit saat dimuat; hanya pemuatannya yang tanpa jurnal (DOC-25 K97; DOC-14 §3.154). |
| 0.4.39 | 31-12-2026 | DR-OPS-075 baru: tujuh dokumen terkunci setelah diajukan dan wajib punya riwayat persetujuan; status REJECTED di BUDGET_VERSION dan UNIT_OPENING_COST; DR-OPS-006, 007, 051, 063 disesuaikan (DOC-25 K98; DOC-14 §3.155). Uang muka pelanggan memakai 2123. |
| 0.4.40 | 31-12-2026 | §4.6A: konteks tenant dari koneksi database (K28); §4.7C: status tabel mengikuti K98 (DOC-14 §3.157). |

> ERD ini menurunkan katalog master DOC-19 dan kebutuhan modul DOC-18 menjadi entitas, atribut, kunci, kardinalitas, dan kendala integritas. Sejak v0.2 seluruh keputusan D-OPS (DOC-19), D-OPS-DM, dan QD-OPS di dokumen ini **ditetapkan (7 Des 2026, penerapan usulan)**. Format NPWP/NITKU ditetapkan 16 Des 2026 (standar DJP, OQ-OPS-11 ditutup). Entitas milik ERD Accounting (COMPANY, ACCOUNT, ORG_UNIT, APP_USER, VOUCHER, INTEGRATION_MESSAGE, ATTACHMENT, NUMBERING_SERIES, BANK_ACCOUNT, COST_CENTER, CURRENCY) **tidak didefinisikan ulang**; di diagram mereka hanya muncul sebagai ujung relasi.

---

## 1. Ruang lingkup dan konvensi

### 1.1 Ruang lingkup

| Termasuk | Tidak termasuk (fase berikutnya atau modul lain) |
|---|---|
| Master barang, satuan, kelompok, merek, batch, serial (MD-001–003, MD-060–071 kecuali varian/bundle) | Varian barang, atribut, Product Bundle (MD-066–068, P2) |
| Master pihak: pelanggan, pemasok, kelompok, wilayah, tenaga penjual, alamat, kontak, akun pihak, rekening pihak, batas kredit (MD-012–013, MD-020–027, MD-040–042) | Sales Partner, label pihak, Supplier Scorecard, Incoterm, template syarat (MD-010–011, MD-024, MD-028, MD-044) |
| Harga, aturan harga, syarat bayar, cara bayar, template pajak (MD-004–008, MD-029–030, MD-064) | Modul pajak lengkap (e-Faktur/Coretax), PPh potong pungut selain pencatatan potongan kontraktor (§4.7A, DOC-25 K48) |
| Gudang, jenis gudang, jenis mutasi stok, alasan penyesuaian, titik pesan ulang (MD-069, MD-080–082, MD-087) | Putaway Rule, Quality Inspection, Driver/Vehicle, Delivery Trip (MD-083–085) |
| Dokumen penjualan: Quotation, Sales Order, Delivery Note (**wadah**: tabel dibuat, dipakai setelah go-live, DOC-25 K35) | CRM (Lead, Opportunity), POS |
| Dokumen pembelian: Material Request, Supplier Quotation, Purchase Order, Purchase Receipt | Landed cost, subcontracting, blanket order |
| Dokumen Accounting dari alur operasional: Sales Invoice, Purchase Invoice, Payment Entry (D-OPS-07, FD-33) | Modul aset tetap (Asset Category MD-072 hanya dirujuk sebagai kolom cadangan) |
| Penjualan unit properti: persetujuan proyek, unit, keep dan booking, PPJB, jadwal bayar, bukti bayar, pembatalan (DOC-25 K30) | Skema Produk, lahan dan site plan, AHSP dan RAB rinci, HPP per unit, serah terima (Property Modul, setelah go-live) |
| Mutasi stok, opname, buku stok, saldo stok, lapisan valuasi FIFO, antrean repost | Manufaktur (BOM, Work Order), master karyawan (HR) |

### 1.2 Konvensi yang diwarisi dari ERD Accounting

Seluruh konvensi **MT-01–MT-10** dan **MC-01–MC-10** pada `Model-Data-Accounting_DOC-06.md` §3–§4 berlaku tanpa perubahan. Yang paling relevan:

| ID | Konvensi | Penerapan di modul operasional |
|---|---|---|
| MT-02, MT-03 | Satu database `tenant_<kode>_db` per tenant (diubah 19 Des 2026, DOC-25 K28); tabel tenant **tidak** memiliki kolom `tenant_id` | Semua entitas SA-12–SA-20 berada di database tenant. `tenant_id` hanya muncul di artefak yang keluar dari database tenant (pesan antrean/outbox, job, path file, cache key, log, file ekspor). |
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
| OC-07 | Referensi ke beberapa kemungkinan induk: **FK eksplisit nullable + CHECK tepat satu** bila induk ≤ 4 jenis (5 jenis untuk PAYMENT_SCHEDULE dan PAYMENT_ENTRY_REFERENCE sejak SA-20); **polimorfik** (`document_type` + `document_id`, divalidasi trigger) untuk entitas anak generik lintas banyak dokumen. | D-OPS-DM-07. |

---

## 2. Peta area subjek

Penomoran melanjutkan ERD Accounting (SA-0–SA-11 sudah dipakai). Kolom **FR DOC-18** menautkan area subjek ke kebutuhan fungsional modul operasional (DOC-18 §6) dan desain fungsional FSD (FD-34–FD-41); kolom **MD / keputusan** merujuk DOC-19 dan kebutuhan Accounting yang sudah ada.

| Kode | Area subjek | Entitas | Jumlah | Tingkat | MD / keputusan | FR DOC-18 (FD FSD) |
|---|---|---|---|---|---|---|
| SA-12 | Master barang dan satuan | UOM, UOM_CATEGORY, UOM_CONVERSION, ITEM, ITEM_UOM, ITEM_GROUP, ITEM_GROUP_DEFAULT, ITEM_DEFAULT, ITEM_BARCODE, ITEM_SUPPLIER, BRAND, BATCH, SERIAL_NO, MASTER_COMPANY_RESTRICTION | 14 | Grup + anak per PT | MD-001–003, MD-042, MD-060–065, MD-070–071; D-OPS-01, D-OPS-02, D-OPS-04, D-OPS-10; OPS-VAL-001–005, 008, 010, 014 | FR-MD-001–005, FR-MD-007, FR-IN-012, FR-ST-012, FR-ST-015 (FD-34) |
| SA-13 | Pihak (pelanggan, pemasok, alamat, kontak, akun pihak) | CUSTOMER, CUSTOMER_GROUP, TERRITORY, SALES_PERSON, SUPPLIER, SUPPLIER_GROUP, PARTY_ACCOUNT, CUSTOMER_CREDIT_LIMIT, PARTY_BANK_ACCOUNT, ADDRESS, CONTACT, PARTY_ADDRESS_LINK, SUPPLIER_CERTIFICATE | 13 | Grup + anak per PT | MD-012–013, MD-020–023, MD-025–027, MD-040–041; D-OPS-01, D-OPS-02, D-OPS-09; OPS-VAL-006, 011, 013 | FR-MD-001, FR-MD-003–005, FR-MD-009, FR-SL-005 (FD-34, FD-35) |
| SA-14 | Harga, syarat bayar, dan pajak | PRICE_LIST, ITEM_PRICE, PRICING_RULE, PAYMENT_TERMS_TEMPLATE, PAYMENT_TERMS_LINE, MODE_OF_PAYMENT, MODE_OF_PAYMENT_ACCOUNT, TAX_TEMPLATE, TAX_TEMPLATE_LINE, ITEM_TAX_TEMPLATE, TAX_RATE | 11 | Grup + anak per PT | MD-004–008, MD-029–030, MD-043, MD-064; OPS-VAL-009; CFG-P07 | FR-MD-008, FR-MD-014, FR-SL-002, FR-SL-004, FR-PU-004 (FD-34, FD-35, FD-36) |
| SA-15 | Gudang dan master stok | WAREHOUSE, WAREHOUSE_TYPE, STOCK_ENTRY_TYPE, STOCK_ADJUSTMENT_REASON, ITEM_REORDER | 5 | Per PT (gudang) + grup | MD-069, MD-080–082, MD-086–087; D-OPS-03; OPS-VAL-007, 012; CFG-ST | FR-ST-001, FR-ST-003–004, FR-ST-009, FR-ST-013–014 (FD-34, FD-38) |
| SA-16 | Transaksi penjualan umum (**dipakai setelah go-live**, DOC-25 K35) | QUOTATION, QUOTATION_ITEM, SALES_ORDER, SALES_ORDER_ITEM, DELIVERY_NOTE, DELIVERY_NOTE_ITEM | 6 | Per PT | D-OPS-05, D-OPS-07–09; CFG-SL01–SL08; FR-033–FR-035 (integrasi GL) | FR-SL-001–004, FR-SL-007–008, FR-SL-012–015, FR-ST-007 (sisi asal antar-PT), FR-IN-003 (FD-35, FD-38, FD-41) |
| SA-17 | Transaksi pembelian | MATERIAL_REQUEST, MATERIAL_REQUEST_ITEM, SUPPLIER_QUOTATION, SUPPLIER_QUOTATION_ITEM, PURCHASE_ORDER, PURCHASE_ORDER_ITEM, PURCHASE_RECEIPT, PURCHASE_RECEIPT_ITEM, BUDGET_CATEGORY, BUDGET_VERSION, BUDGET_LINE, BUDGET_MANUAL_USAGE, BUDGET_OVERRUN_LOG (RAB, **Usulan**, §4.6B) | 13 | Per PT | D-OPS-05–09; CFG-PU01–PU13; OQ-OPS-10 (ditutup) | FR-PU-001–006, FR-PU-008–009, FR-PU-014–015, FR-PU-030, FR-PU-032, FR-ST-007 (sisi tujuan antar-PT), FR-ST-013 (FD-36, FD-38, FD-41) |
| SA-18 | Pembayaran dan dokumen Accounting (SI/PI/PE, milik Accounting, D-OPS-07) | SALES_INVOICE, SALES_INVOICE_ITEM, PURCHASE_INVOICE, PURCHASE_INVOICE_ITEM, PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE, PAYMENT_SCHEDULE, DOCUMENT_TAX_LINE, PAYMENT_ENTRY_DEDUCTION, OPENING_PARTY_LINE, DISBURSEMENT_VOUCHER, DISBURSEMENT_VOUCHER_ALLOCATION, PURCHASE_INVOICE_ITEM_ALLOCATION, EXPENSE_TYPE, EXPENSE_TYPE_ACCOUNT, EXPENSE_TYPE_DOCUMENT, EXPENSE_TYPE_CHANGE (**Usulan**, §4.7C) | 17 | Per PT | FR-059, FD-33, FD-30 (antar-PT), D-OPS-06, D-OPS-07; OQ-IKG-05, OQ-IKG-06 (ditutup) | FR-SL-006, FR-SL-009–011, FR-PU-007, FR-PU-010–013, FR-PU-033, FR-MD-011, FR-IN-007 (FD-33, FD-35, FD-36, FD-37) |
| SA-19 | Buku stok dan valuasi | STOCK_ENTRY, STOCK_ENTRY_ITEM, STOCK_ENTRY_ITEM_ALLOCATION, STOCK_RECONCILIATION, STOCK_RECONCILIATION_ITEM, STOCK_LEDGER_ENTRY, STOCK_BALANCE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST | 9 | Per PT | D-OPS-04, D-OPS-05; BR-OPS-004 (kunci item + gudang + project); CFG-ST01–ST08; MD-082, MD-087 | FR-MD-006, FR-ST-002–011, FR-ST-016, FR-IN-001–002, FR-IN-004–006, FR-IN-008–011 (FD-38, FD-39, FD-40, FD-41) |
| SA-20 | Penjualan unit properti (25 Des 2026, DOC-25 K30; struktur **Usulan**) | PROPERTY_REFERENCE, UNIT_TYPE, UNIT_TYPE_PAYMENT_PLAN, PROPERTY_UNIT, PROJECT_SALES_APPROVAL, UNIT_CHANGE_REQUEST, UNIT_CHANGE_REQUEST_LINE, PROPERTY_SALE, SALE_BUYER, SALE_ADDENDUM, SALE_STAGE_LOG, PAYMENT_PROOF, CANCEL_REASON, SALE_CANCELLATION, UNIT_OPENING_COST | 15 | Per PT + master grup (PROPERTY_REFERENCE, CANCEL_REASON) | DOC-25 K19, K30, K38; D-PROP-04–13 | FR-PROP-03, 09, 21–23, 25, 30, 31 ([Property Modul](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md)); FD belum ditulis |
| | **Total entitas kanonik** | | **103** | | | |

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
    PROPERTY_UNIT ||--o{ PROPERTY_SALE : "unit dijual"
    CUSTOMER ||--o{ PROPERTY_SALE : "membeli unit"
    PROPERTY_SALE ||--o{ PAYMENT_ENTRY : "uang masuk"
    PROPERTY_SALE |o--o| VOUCHER : "PPJB, 2121 ke 2122"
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
| Payment Entry | Terima: Dr 1112.nn / Cr 1120 (sisa → 2123). Bayar: Dr 2110 (sisa → 1160) / Cr 1112.nn | `BANK_ACCOUNT.gl_account_id`; `PAYMENT_ENTRY.account_id` |
| Stock Entry (pemakaian/penerimaan lain) | Dr beban (atau 1461 untuk pembangunan unit yang dijual, **Usulan** DOC-25 K45) / Cr 1150 atau sebaliknya | baris SE `account_id` |
| Stock Entry (transfer antar-gudang beda akun / antar-project, termasuk transfer project dalam gudang yang sama) | Dr 1150 (gudang tujuan, project tujuan) / Cr 1150 (gudang asal, project asal) + baris INTER_PROJECT 1190 bila project berbeda | DR-021 Accounting, BR-OPS-004 |
| Stock Reconciliation | Dr/Cr 1150 ↔ 5230 Selisih persediaan (opname) atau Cr 3900 Saldo awal sementara (cut-over, `purpose = OPENING_STOCK`) | `STOCK_RECONCILIATION.account_id` |
| Semua dokumen pembentuk GL | Selisih pembulatan voucher Dr/Cr 5240 Selisih pembulatan | Akun round-off Company |
| DN ↔ PR antar-PT (D-OPS-09) | PT asal: Dr 1130 Piutang antar-PT / Cr 1150. PT tujuan: Dr 1150 / Cr 2140 Utang antar-PT, senilai harga pokok | DR-027 Accounting, DR-OPS-023 |
| Payment Entry atas penjualan unit (K30) | Sebelum PPJB: Dr 1112.nn / Cr 2121. Setelah PPJB: Dr 1112.nn / Cr 2122. Bila PPN dipungut, ditambah Cr 2130 sebesar PPN dan akun lain sebesar nilai tanpa PPN (K71) | Peran `UNIT_DEPOSIT` atau `UNIT_ADVANCE`, dipilih sistem dari `PROPERTY_SALE.status` |
| PPJB ditandatangani | Dr 2121 / Cr 2122 sebesar saldo titipan penjualan itu | `PROPERTY_SALE.ppjb_voucher_id` |
| Pembatalan penjualan unit (K19) | Dr 2121 atau 2122 / Cr 1112.nn (yang dikembalikan) dan Cr pendapatan lain-lain (potongan). PPN atas uang yang dikembalikan: Dr 2130 (K71) | Peran `UNIT_CANCELLATION_INCOME`; `SALE_CANCELLATION.deduction_voucher_id`, `refund_payment_entry_id` |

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
| PAYMENT_TERMS_LINE | Baris termin: porsi, dasar jatuh tempo, hari/bulan kredit. | `invoice_portion > 0` atau `fixed_amount > 0` (penjualan unit, K30); diskon bayar cepat P2. Disalin ke PAYMENT_SCHEDULE saat dokumen dibuat. |
| MODE_OF_PAYMENT | Cara bayar (MD-005), tingkat grup. | `mode_type` menentukan kolom wajib di MODE_OF_PAYMENT_ACCOUNT. |
| MODE_OF_PAYMENT_ACCOUNT | Rekening/akun default cara bayar per PT. | UK `(mode_of_payment_id, company_id)`. BANK → `bank_account_id` wajib milik PT (ACC-VAL-039); CASH → `account_id` akun kas PT. FK komposit company. |
| TAX_TEMPLATE | Template pajak dokumen penjualan atau pembelian (MD-007, MD-008), tingkat grup. | Maksimal satu `is_default = true` per `template_type`. |
| TAX_TEMPLATE_LINE | Baris pajak: jenis, dasar, tarif, akun. | Akun disimpan sebagai `group_account_code` COA tunggal grup karena template tingkat grup sedangkan ACCOUNT milik PT; diterjemahkan ke `account_id` PT dokumen saat baris DOCUMENT_TAX_LINE dibentuk (D-OPS-DM-06). Bila `rate` kosong, tarifnya dibaca dari TAX_RATE menurut `tax_code`, `rate_class`, dan tanggal pajak (CFG-P07, DOC-25 K75). Pemasok bertarif khusus memakai template dengan kelas tarifnya sendiri. |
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

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** Enam tabel di bagian ini tetap dibuat lewat migrasi sebagai wadah dan dibiarkan kosong. Strukturnya tidak berubah, karena tabel faktur, jadwal bayar, dan pembayaran punya kunci asing opsional ke sini. `DELIVERY_NOTE` juga dipakai transfer antar-PT (FR-ST-007, P1). Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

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
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| MATERIAL_REQUEST | Permintaan barang: pembelian, transfer, atau pemakaian. Tidak membentuk GL; menaikkan `STOCK_BALANCE.requested_qty`. | Wajib sebelum PO bila nilai > CFG-PU02 (CFG-PU01). Approval lewat modul workflow (WFT-02); penyetuju = PM project (`PROJECT_MANAGER`, `material_request.approve`; diubah 15 Des 2026). Usulan: `request_type` MATERIAL/SPK dan lampiran RAB/BOQ/DED untuk SPK (FR-PU-001, FR-PU-021). Penyetuju ≠ pembuat bila aturan SoD aktif. |
| MATERIAL_REQUEST_ITEM | Baris permintaan per gudang tujuan dan tanggal butuh. | `ordered_qty`/`received_qty` turunan; `item_reorder_id` terisi bila dibuat job reorder. |
| SUPPLIER_QUOTATION | Penawaran harga dari pemasok untuk perbandingan sebelum PO. | Tidak membentuk GL. Pemasok `on_hold` tetap boleh menawar (peringatan). |
| SUPPLIER_QUOTATION_ITEM | Baris penawaran pemasok, dapat menunjuk baris MR. | Sama dengan aturan baris standar (DR-OPS-008). |
| PURCHASE_ORDER | Pesanan pembelian. Tidak membentuk GL; menaikkan `STOCK_BALANCE.ordered_qty`. | Pemasok `on_hold` dengan `hold_type` ALL/PURCHASE_ORDER ditolak. Approval selalu wajib: SPV (`PURCHASE_SUPERVISOR`), lalu Kepala Procurement bila ≥ CFG-PU10 (15 Des 2026, DOC-26); disimpan di modul workflow DOC-24 (17 Des 2026, DOC-25 K5). Kolom `per_received`, `per_billed`, `order_status`, `advance_paid` turunan (DR-OPS-006). |
| PURCHASE_ORDER_ITEM | Baris pesanan beli. | `received_qty` ≤ `qty × (1 + CFG-PU04)`; `billed_amount` ≤ `amount` + toleransi (DR-OPS-022). |
| PURCHASE_RECEIPT | Penerimaan barang; memasukkan stok (SLE) dan membentuk GL Dr persediaan / Cr 2150, atau Dr 1210 / Cr 2155 untuk aset tetap (D-OPS-06). Sisi tujuan pasangan antar-PT. | Wajib sebelum PI barang stok bila CFG-PU03 = Ya (kecuali belanja langsung, DR-OPS-028, dan PO bertermin CBD yang dibayar lebih dulu sehingga PR menyusul setelah PI, DOC-26 M-06). Retur dan antar-PT sama dengan DELIVERY_NOTE (DR-OPS-023, DR-OPS-024). |
| PURCHASE_RECEIPT_ITEM | Baris penerimaan per gudang, batch, serial, dengan `valuation_rate` sebagai `incoming_rate` SLE. | Barang ber-batch wajib `batch_id` (batch dapat dibuat saat penerimaan). `valuation_rate` = `rate` netto per satuan stok, ditambah PPN bila PT belum PKP pada tanggal terima (DR-OPS-062, DOC-25 K75). |

### 4.6A Entitas usulan procurement (15 Des 2026, belum baseline)

Sumber: DOC-26 dan DOC-18 FR-PU-016–031. Status **Usulan**; nama, kardinalitas, dan atribut **Perlu konfirmasi** sebelum DDL. Entitas di bawah baru berupa relasi dan daftar atribut utama (belum ada blok atribut lengkap, PK, dan status) dan **belum boleh dibangun** (DOC-12 M17). Semua entitas akan memakai kolom standar (`company_id`, `project_id`, status dokumen, audit) sesuai §1.2; konteks tenant dari koneksi ke database tenant, tanpa kolom tenant (MT-03, MT-04; DOC-25 K28).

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
| DISBURSEMENT_VOUCHER | **Diganti §4.7C (31 Des 2026, DOC-25 K94).** Voucher Pengeluaran: dokumen internal Finance per tagihan | `source_type` (PI / belanja langsung / termin), `source_id`, `amount`, `acknowledged_by`, `verified_by`, `authorized_by`, `status` | Tiga langkah SoD (OPS-SOD-09). Voucher dengan satu PT tidak membentuk GL (Payment Entry yang membentuk GL). Untuk alokasi lintas PT, jurnal per PT dan pasangan antar-PT dibentuk saat **otorisasi voucher** (17 Des 2026, DOC-25 K20), sehingga entitas ini perlu kolom posting (`voucher_id`, `integration_message_id`, `posting_version`) |
| DISBURSEMENT_VOUCHER_ALLOCATION | **Diganti §4.7C (31 Des 2026, DOC-25 K94).** Alokasi per unit/blok/PT | `disbursement_voucher_id`, `company_id`, `project_id`, `unit_code`, `amount` | Total alokasi = `amount`; alokasi lintas PT diizinkan sebagai pengecualian BR-OPS-001 (BR-OPS-031, diputuskan 16 Des 2026); jurnal per PT dan pasangan antar-PT dibentuk saat otorisasi; item STOCK tidak boleh dialokasikan ke PT lain (OPS-VAL-047, usulan) |
| Atribut usulan PURCHASE_ORDER | Status kirim dan nomor | `dispatch_status` (AT_VENDOR / DELIVERY / ON_SITE), `delivery_note_no` (SJ), nomor mengikuti PR (FR-PU-020) | Termin CBD/COD/TOP (CFG-PU12) |
| Atribut usulan PURCHASE_RECEIPT_ITEM | Material On-Site | foto ber-watermark (ATTACHMENT), `unit_code` alokasi Admin Logistik | Metode watermark **Perlu konfirmasi** |

### 4.6B RAB per project (28 Des 2026, usulan)

Dasar: DOC-25 K21, K34, K47, K72. Layarnya SCR-74 (DOC-09 FD-48). Nama BUDGET_VERSION dan BUDGET_LINE sama dengan [Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md). RAB rinci setelah go-live menambah kolom di BUDGET_LINE, bukan membuat tabel lain.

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

    ORG_UNIT ||--o{ BUDGET_VERSION : "RAB project"
    BUDGET_VERSION ||--|{ BUDGET_LINE : berisi
    BUDGET_CATEGORY ||--o{ BUDGET_LINE : kategori
    BUDGET_CATEGORY ||--o{ BUDGET_MANUAL_USAGE : kategori
    BUDGET_CATEGORY |o--o{ MATERIAL_REQUEST_ITEM : kategori
    BUDGET_CATEGORY |o--o{ PURCHASE_ORDER_ITEM : kategori
    BUDGET_CATEGORY |o--o{ PURCHASE_INVOICE_ITEM : "tanpa PO"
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
    PROPERTY_SALE |o--o{ PAYMENT_SCHEDULE : "jadwal bayar unit"
    PROPERTY_SALE |o--o{ PAYMENT_ENTRY_REFERENCE : "uang muka unit"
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
| PURCHASE_INVOICE | Faktur pembelian; dokumen Accounting yang membentuk VOUCHER Dr 2150/beban/persediaan / Dr 1140 / Cr 2110. Dr 1140 hanya untuk PPN yang dapat dikreditkan (DR-OPS-062). Mendukung **belanja langsung**: `update_stock` (PI sekaligus menerima stok tanpa PR), `is_direct_purchase` (tanpa PO/PR), `paid_by_employee` + `payee_user_id`/`payee_name` (reimbursement karyawan), `is_paid` (dibayar tunai saat itu). Alasan belanja di atas batas disimpan di `over_limit_reason` (DOC-25 K85). | DR-OPS-028. Kunci unik nomor faktur per PT dan pemasok mencegah faktur ganda, termasuk yang ditulis sedikit berbeda (DR-OPS-063); saldo awal memakai kunci tersendiri (DR-OPS-058) (peringatan bila `supplier_id` kosong). `supplier_id` kosong hanya boleh bila `is_direct_purchase = true` (pemasok umum/toko, QD-OPS-07) atau `paid_by_employee = true` (saldo awal utang karyawan, DR-OPS-054). Pemasok `on_hold` jenis PAYMENT memblokir pembayaran, bukan faktur. |
| PURCHASE_INVOICE_ITEM | Baris faktur pembelian. | Dengan PR: `account_id` = 2150 (stok/non-stok) atau 2155 (aset tetap). `update_stock`: barang STOCK wajib `warehouse_id`, `account_id` = akun persediaan gudang, membentuk SLE. NON_STOCK: akun beban. |
| PAYMENT_ENTRY | Penerimaan/pembayaran kas-bank (FD-33) dengan alokasi ke faktur atau uang muka. Membentuk VOUCHER kas/bank. | `bank_account_id` milik PT dokumen dan project terdaftar sebagai pemakai rekening (ACC-VAL-035, ACC-VAL-039). Tepat satu dari `customer_id`/`supplier_id`/`payee_user_id`-atau-`payee_name` sesuai `party_type` (DR-OPS-031). `unallocated_amount` → uang muka 2123 (terima) atau 1160 (bayar). Tidak mengubah status rekonsiliasi bank (R-33.4). |
| PAYMENT_ENTRY_REFERENCE | Alokasi pembayaran ke SI, PI, uang muka SO/PO, atau penjualan unit (SA-20). | Tepat satu FK referensi terisi sesuai `reference_type` (CHECK). `allocated_amount` ≤ `outstanding_amount`; Σ alokasi ≤ `paid_amount` (DR-OPS-026). Referensi harus PT dan pihak yang sama. |
| PAYMENT_SCHEDULE | Jadwal jatuh tempo per dokumen, disalin dari PAYMENT_TERMS_LINE. | Tepat satu FK induk terisi sesuai `parent_type`. Σ `payment_amount` = `grand_total` dokumen; Σ `invoice_portion` = 100 (DR-OPS-027). Untuk PROPERTY_SALE, Σ `payment_amount` baris ACTIVE = `net_price` dan `due_date` wajib. `vat_amount` ditulis terpisah, jadi tidak mengubah jumlah itu. `paid_amount` = kedua kolom `opening_paid_*` ditambah alokasi Payment Entry (DR-OPS-074). |
| DOCUMENT_TAX_LINE | Baris pajak dokumen penjualan/pembelian (polimorfik), hasil penerapan TAX_TEMPLATE dan ITEM_TAX_TEMPLATE. | `account_id` hasil terjemahan `group_account_code` ke akun PT dokumen (D-OPS-DM-06). Pada SI/PI menjadi baris VOUCHER pajak. Keberadaan dokumen induk divalidasi trigger (DR-OPS-030). Untuk `PAYMENT_ENTRY` hanya memuat PPN atas uang yang diterima; potongan PPh tetap di PAYMENT_ENTRY_DEDUCTION (DR-OPS-060). `is_in_cost` menandai PPN pembelian yang menjadi biaya (DR-OPS-062). |

### 4.7A Tarif pajak dan potongan PPh kontraktor (28 dan 30 Des 2026, usulan)

Dasar: DOC-25 K48. Sistem hanya mencatat potongannya. Bukti potong dan pelaporan dikerjakan di luar sistem.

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

### 4.7B Saldo awal rinci per pihak (28 Des 2026, usulan)

Dasar: DOC-25 K49. File yang diunggah memakai kepala impor yang sama dengan saldo awal GL (`OPENING_BALANCE_IMPORT`, DOC-06 §5.7) dengan `import_kind = PARTY`. Setelah disetujui, setiap baris menjadi satu dokumen, kecuali baris angsuran dari satu faktur yang digabung (DOC-25 K63, DR-OPS-059).

```mermaid
erDiagram
    OPENING_PARTY_LINE {
        uuid opening_party_line_id PK
        uuid company_id FK
        uuid ob_import_id FK "OPENING_BALANCE_IMPORT"
        int row_no
        string balance_kind "RECEIVABLE|PAYABLE|EMPLOYEE|RETENTION|SUPPLIER_ADVANCE"
        uuid project_id FK
        uuid customer_id FK
        uuid supplier_id FK
        uuid payee_user_id FK
        string original_no "nomor faktur asli"
        int installment_no "nomor angsuran asli; kosong bila tidak dicicil (K63)"
        boolean is_summary "tanpa rincian"
        date original_date
        date due_date
        decimal original_amount
        decimal outstanding_amount "yang dimuat"
        decimal tax_in_outstanding "PPN di dalam sisa"
        string contract_no "nomor SPK, opsional"
        uuid account_id FK "akun saldo, FK komposit"
        uuid sales_invoice_id FK "hasil"
        uuid purchase_invoice_id FK "hasil"
        uuid payment_entry_id FK "hasil"
        string validation_status "VALID|INVALID"
        text validation_errors
    }

    CUSTOMER |o--o{ OPENING_PARTY_LINE : piutang
    SUPPLIER |o--o{ OPENING_PARTY_LINE : "utang, retensi, uang muka"
    OPENING_PARTY_LINE }o--o| SALES_INVOICE : menjadi
    OPENING_PARTY_LINE }o--o| PURCHASE_INVOICE : menjadi
    OPENING_PARTY_LINE |o--o| PAYMENT_ENTRY : menjadi
```

| `balance_kind` | Dokumen hasil | Jurnal |
|---|---|---|
| RECEIVABLE | Sales Invoice | D 1120 · K 3900 |
| PAYABLE | Purchase Invoice | D 3900 · K 2110 |
| EMPLOYEE | Purchase Invoice ke karyawan | D 3900 · K 2160 |
| RETENTION | Purchase Invoice, jatuh tempo akhir masa pemeliharaan | D 3900 · K 2165 |
| SUPPLIER_ADVANCE | Payment Entry yang belum dialokasikan, tanpa rekening bank | D 1160 atau 1161 · K 3900 |

### 4.7C Voucher Pengeluaran dan Jenis Biaya (31 Des 2026, usulan)

Dasar: DOC-25 K94 dan [usulan Voucher Pengeluaran](../spesifikasi/Usulan-Desain-Voucher-Pengeluaran.md) §6. Menggantikan baris DISBURSEMENT_VOUCHER di §4.6A. Struktur tabel diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Tech Lead (DOC-25 K98); perlakuan jurnalnya menunggu Accounting.

```mermaid
erDiagram
    DISBURSEMENT_VOUCHER {
        uuid disbursement_voucher_id PK
        uuid company_id FK "PT pembayar, sama dengan PT tagihan"
        uuid project_id FK "project tagihan"
        uuid series_id FK
        string document_number UK
        date document_date
        uuid purchase_invoice_id FK "satu tagihan per voucher"
        string source_type "PO_INVOICE|DIRECT_PURCHASE|EXPENSE|OTHER"
        decimal amount "lebih dari 0"
        decimal paid_amount "turunan, transfer ditambah PPh yang dipotong"
        uuid mode_of_payment_id FK
        date planned_payment_date "opsional"
        string payee_name "harus terisi sebelum SUBMITTED"
        uuid party_bank_account_id FK "rekening pemasok, opsional"
        string payee_bank_name "salinan saat diajukan"
        string payee_account_no "salinan saat diajukan"
        string payee_account_holder "salinan saat diajukan"
        text description
        string status "DRAFT|SUBMITTED|CANCELLED"
        string payment_status "UNPAID|PARTLY_PAID|PAID, turunan"
        int posting_version
        date posting_date "tanggal otorisasi, bila ada jurnal pemindahan"
        timestamptz closed_at "sisa ditutup"
        uuid closed_by FK
        string close_reason
        uuid created_by FK
        uuid submitted_by FK
        timestamptz submitted_at
    }
    DISBURSEMENT_VOUCHER_ALLOCATION {
        uuid disbursement_voucher_allocation_id PK
        uuid company_id FK "PT pembayar"
        uuid disbursement_voucher_id FK
        int line_no
        uuid purchase_invoice_item_id FK "baris biaya yang dipindah"
        uuid allocated_company_id FK "PT penanggung, boleh sama dengan PT pembayar"
        uuid allocated_project_id FK "project penanggung"
        uuid budget_category_id FK "untuk project properti"
        uuid account_id FK "akun di PT penanggung"
        uuid cost_center_id FK "milik PT penanggung"
        decimal amount "bagian yang dipindah, lebih dari 0"
    }
    PURCHASE_INVOICE_ITEM_ALLOCATION {
        uuid purchase_invoice_item_allocation_id PK
        uuid company_id FK "PT tagihan"
        uuid purchase_invoice_item_id FK
        uuid allocated_company_id FK "PT penanggung"
        uuid allocated_project_id FK "project penanggung"
        string target_type "UNIT|SITE"
        uuid property_unit_id FK "unit milik PT penanggung; kosong untuk SITE"
        decimal amount "lebih dari 0"
        string status "ACTIVE|REPLACED"
        uuid replaced_by_id FK
        string reason
        uuid allocated_by FK
        timestamptz allocated_at
    }
    EXPENSE_TYPE {
        uuid expense_type_id PK
        string code UK
        string name
        boolean is_contract_based "nomor kontrak diminta di tagihan"
        boolean requires_period "periode awal dan akhir diminta di baris"
        boolean allow_prepaid "boleh dicatat ke biaya dibayar di muka"
        boolean requires_procurement_ack "vouchernya diketahui Kepala Procurement"
        int sort_order
        string status "ACTIVE|INACTIVE"
    }
    EXPENSE_TYPE_ACCOUNT {
        uuid expense_type_account_id PK
        uuid company_id FK
        uuid expense_type_id FK
        uuid account_id FK "FK komposit"
    }
    EXPENSE_TYPE_DOCUMENT {
        uuid expense_type_document_id PK
        uuid expense_type_id FK
        string document_kind "INVOICE|DELIVERY_NOTE|PHOTO|SALES_SLIP|CONTRACT|BILLING_CODE|TAX_PAYMENT_PROOF|PROGRESS_OPNAME|WAGE_LIST|TRANSFER_PROOF|OTHER"
        string required_stage "SUBMIT|AFTER_PAYMENT"
        boolean is_required
    }
    EXPENSE_TYPE_CHANGE {
        uuid expense_type_change_id PK
        uuid expense_type_id FK
        string change_type "CREATE|UPDATE|REACTIVATE"
        jsonb before_values "kosong untuk jenis baru"
        jsonb after_values "syarat, akun per PT, dan bukti yang diusulkan"
        text reason "alasan pengaju"
        string status "PENDING_APPROVAL|APPLIED|REJECTED|WITHDRAWN"
        uuid submitted_by FK
        timestamptz submitted_at
        uuid decided_by FK "opsional; penyetuju atau penolak, bukan pengajunya"
        timestamptz decided_at "opsional"
        text decision_note "opsional; terisi bila ditolak"
    }

    PURCHASE_INVOICE ||--o{ DISBURSEMENT_VOUCHER : "diajukan bayar"
    DISBURSEMENT_VOUCHER ||--o{ DISBURSEMENT_VOUCHER_ALLOCATION : "biaya dipindah"
    PURCHASE_INVOICE_ITEM ||--o{ DISBURSEMENT_VOUCHER_ALLOCATION : "asal biaya"
    DISBURSEMENT_VOUCHER |o--o{ PAYMENT_ENTRY_REFERENCE : dibayar
    PURCHASE_INVOICE_ITEM ||--o{ PURCHASE_INVOICE_ITEM_ALLOCATION : "rincian unit"
    PROPERTY_UNIT |o--o{ PURCHASE_INVOICE_ITEM_ALLOCATION : "menerima biaya"
    BUDGET_CATEGORY |o--o{ DISBURSEMENT_VOUCHER_ALLOCATION : "kategori pekerjaan"
    EXPENSE_TYPE ||--o{ EXPENSE_TYPE_ACCOUNT : "akun per PT"
    EXPENSE_TYPE ||--o{ EXPENSE_TYPE_DOCUMENT : "bukti"
    EXPENSE_TYPE ||--o{ EXPENSE_TYPE_CHANGE : "riwayat perubahan"
    EXPENSE_TYPE |o--o{ PURCHASE_INVOICE_ITEM : "jenis biaya"
```

| Entitas | Arti | Aturan |
|---|---|---|
| DISBURSEMENT_VOUCHER | Pengajuan bayar untuk satu tagihan. Tagihan boleh punya beberapa voucher. | DR-OPS-070. Penyetuju dibaca dari WORKFLOW_ACTION_LOG, tidak disalin. Voucher GL hasil otorisasi dicari lewat `VOUCHER.source_document_type` dan `source_document_id`. |
| DISBURSEMENT_VOUCHER_ALLOCATION | Bagian biaya yang dipindah ke PT atau project lain. | Hanya bagian yang dipindah; sisanya milik PT dan project tagihan. DR-OPS-071. |
| PURCHASE_INVOICE_ITEM_ALLOCATION | Rincian biaya upah, kontraktor, dan alat per unit atau Kawasan. | Tidak membentuk jurnal. Pasangannya untuk bahan adalah STOCK_ENTRY_ITEM_ALLOCATION. DR-OPS-071. |
| EXPENSE_TYPE | Jenis pengeluaran tanpa PO, sama untuk semua PT. | DR-OPS-072, DR-OPS-073. Jenis baru tersimpan INACTIVE sampai disetujui. Daftarnya diisi Finance (TA-09). |
| EXPENSE_TYPE_ACCOUNT | Akun jenis biaya di satu PT. | Satu akun per jenis per PT. |
| EXPENSE_TYPE_DOCUMENT | Bukti yang diminta dan kapan harus ada. | SUBMIT: sebelum voucher diajukan. AFTER_PAYMENT: menyusul setelah dibayar, misalnya bukti setor pajak (NTPN). |
| EXPENSE_TYPE_CHANGE | Usulan perubahan jenis biaya, beserta pengaju, pemutus, dan alasannya (DOC-25 K96). | Isi EXPENSE_TYPE, EXPENSE_TYPE_ACCOUNT, dan EXPENSE_TYPE_DOCUMENT baru berubah saat disetujui. DR-OPS-073. |

**Contoh pembagian (karangan, juta rupiah).** Pekerjaan 100, potongan uang muka dan retensi −25, tagihan dan voucher 75. PT B menanggung 40. Yang ditulis hanya satu baris pembagian: PT B 40. PT pembayar menanggung sisanya, 60.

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
    STOCK_ENTRY_ITEM ||--o{ STOCK_ENTRY_ITEM_ALLOCATION : "dibagi ke unit"
    PROPERTY_UNIT |o--o{ STOCK_ENTRY_ITEM_ALLOCATION : "menerima bahan"
    STOCK_ENTRY_ITEM_ALLOCATION |o--o| STOCK_ENTRY_ITEM_ALLOCATION : "diganti oleh"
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
| STOCK_ENTRY_ITEM_ALLOCATION | Pembagian satu baris pemakaian bahan bangunan ke unit atau Kawasan (28 Des 2026, DOC-25 K44; struktur **Usulan**). | Hanya untuk `purpose` MATERIAL_ISSUE. Nilai tidak disimpan: `stock_qty` ÷ qty baris × nilai SLE baris itu, sehingga ikut berubah bila ada repost. Mengubah pembagian = baris lama REPLACED dan baris baru ACTIVE (DR-OPS-049, DR-OPS-050). |
| STOCK_RECONCILIATION | Opname fisik atau input saldo awal stok cut-over (DOC-19 §9 urutan 8). | Project header menentukan kunci saldo yang dihitung. `purpose = OPENING_STOCK` hanya sebelum ada SLE lain untuk kunci item + gudang + project, membentuk Dr 1150 / Cr 3900 Saldo awal sementara (FD-13; impor saldo awal GL tidak memuat 1150, BR-OPS-028); `STOCK_RECONCILIATION` wajib alasan. Pembekuan transaksi selama opname mengikuti CFG-ST05. |
| STOCK_RECONCILIATION_ITEM | Qty hitung fisik dan rate per item + gudang (+ project header), dirinci per batch bila dilacak. | `current_qty`/`current_valuation_rate` diambil pada **jam snapshot opname** (FR-ST-009, R-39.3) dan disimpan sebagai bukti; mutasi sesudah jam itu tidak mengubah selisih (R-39.5, **Asumsi**). SLE yang dibentuk berisi `qty_change = qty − current_qty`. |
| STOCK_LEDGER_ENTRY | **Buku stok, sumber kebenaran** qty dan nilai persediaan (D-OPS-DM-01). Satu baris per baris dokumen × gudang (× batch/serial bila dilacak). | Append-only: baris tidak dihapus dan kolom fakta tidak diubah; pembatalan menambah baris pembalik `is_cancelled = true` + `reverses_stock_ledger_entry_id` (DR-OPS-014). Kolom turunan (`valuation_rate`, `stock_value_difference` baris keluar, `qty_after`, `value_after`) hanya ditulis ulang oleh job repost (D-OPS-DM-10). `qty_after`, `value_after`, dan `valuation_rate` dihitung per kunci **item + gudang + project** (BR-OPS-004); batch/serial hanya rincian. `qty_after ≥ 0` bila CFG-ST02 = Tidak (DR-OPS-016). Hanya ITEM `item_kind = STOCK`. |
| STOCK_BALANCE | Saldo per **item + gudang + project** (setara ERPNext *Bin* dengan dimensi project): qty aktual, dipesan pelanggan, dipesan ke pemasok, diminta. | UK `(item_id, warehouse_id, project_id)`; `project_id` FK ORG_UNIT tipe PROJECT yang ditugaskan ke PT gudang. Turunan: `actual_qty` dan `stock_value` = agregat SLE per kunci, diperbarui dalam transaksi yang sama dengan insert SLE (DR-OPS-015). Baris dikunci `SELECT … FOR UPDATE` saat posting (§6.2). Saldo per gudang = Σ baris semua project gudang itu. Dapat dibangun ulang penuh dari SLE dan dokumen terbuka. |
| STOCK_VALUATION_LAYER | Antrean lapisan FIFO per item + gudang + project (opsional, hanya ITEM `valuation_method = FIFO`). | Dibentuk oleh SLE masuk; dikonsumsi oleh SLE keluar pada kunci yang sama dalam urutan `posting_datetime`. `batch_id` hanya rincian. Bukan append-only (`remaining_qty` berubah) tetapi seluruhnya dapat dibangun ulang dari SLE oleh repost. |
| STOCK_REPOST_REQUEST | **Entitas kanonik (ditetapkan 7 Des 2026):** antrean hitung ulang valuasi asinkron untuk transaksi mundur tanggal atau pembatalan (FR-IN-006, NFR-OPS-05 DOC-18). | Satu permintaan aktif per item + gudang + project; permintaan baru dengan `from_posting_datetime` lebih awal menggabungkan yang lama. Hasilnya menulis ulang kolom turunan SLE dan memposting voucher penyesuaian GL secara idempotent (DR-OPS-018). Manual repost memerlukan `stock.repost`. |

---

### 4.9 SA-20 Penjualan unit properti (25 Des 2026)

Masuk lingkup go-live lewat DOC-25 K30. Kebutuhannya FR-PROP di [rancangan modul properti](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md). Alur dan layarnya ada di [bedah go-live](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md), contoh isi dan jurnalnya di [isi ERD penjualan unit](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/08-Isi-ERD-Penjualan-Unit.md). Status struktur: **Usulan** sampai ditelaah Tech Lead.

```mermaid
erDiagram
    PROPERTY_REFERENCE {
        uuid property_reference_id PK
        string kind "RIGHT_TYPE|AKAD|APPROVAL_CHECK|PPJB_CHECK"
        string check_scope "PROJECT|BUYER; hanya untuk PPJB_CHECK, kosong = diperiksa per pembeli (K91)"
        string code "unik per kind"
        string name
        boolean is_active
    }
    UNIT_TYPE {
        uuid unit_type_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        string code "unik per project"
        string name
        string product_kind "HOUSE|BOARDING|LAND|KIOSK|TOURISM|CEMETERY"
        uuid right_type_id FK "PROPERTY_REFERENCE kind RIGHT_TYPE; opsional"
        decimal land_area "m2"
        decimal building_area "m2"
        decimal list_price "harga jual tunai awal"
        decimal floor_price "harga terendah tunai; boleh kosong"
        string floor_price_source "MANUAL|CALCULATED"
        decimal budget_cost "HPP anggaran: tanah, bangunan, izin, sarana; boleh kosong"
        decimal break_even_price "titik impas: harga jual saat laba nol; boleh kosong (K89)"
        string vat_treatment "COLLECTED|GOVERNMENT_BORNE|EXEMPT; opsional, nilai awal untuk penjualan (K71)"
    }
    UNIT_TYPE_PAYMENT_PLAN {
        uuid unit_type_payment_plan_id PK
        uuid company_id FK
        uuid unit_type_id FK
        uuid payment_terms_template_id FK "cara bayar, mis. cicilan 12 bulan"
        decimal price_addition "kenaikan dari harga tunai, rupiah"
        decimal floor_price "harga terendah cara bayar ini; kosong = harga terendah tunai + price_addition (K89)"
        boolean is_active
    }
    PROPERTY_UNIT {
        uuid property_unit_id PK
        uuid company_id FK
        uuid stage_project_id FK "ORG_UNIT sub-project (tahap)"
        uuid unit_type_id FK
        string block_no
        string unit_no
        decimal land_area "kosong = ikut tipe"
        decimal building_area "kosong = ikut tipe"
        decimal price "harga tunai unit ini"
        string status "PLANNED|AVAILABLE|RESERVED|SOLD|HOLD"
    }
    PROJECT_SALES_APPROVAL {
        uuid project_sales_approval_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid stage_project_id FK "ORG_UNIT sub-project (tahap); kosong = seluruh project"
        int version_no
        jsonb checklist "butir P-09 dan hasilnya"
        string status "DRAFT|SUBMITTED|APPROVED|REJECTED|SUPERSEDED"
    }
    UNIT_CHANGE_REQUEST {
        uuid unit_change_request_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        string change_type "SELLING_PRICE|FLOOR_PRICE|BUDGET_COST|BREAK_EVEN|HOLD|RELEASE"
        text reason
        string status "DRAFT|SUBMITTED|APPROVED|REJECTED"
    }
    UNIT_CHANGE_REQUEST_LINE {
        uuid unit_change_request_line_id PK
        uuid company_id FK
        uuid unit_change_request_id FK
        uuid property_unit_id FK "harga tunai unit, tahan, atau lepas"
        uuid unit_type_id FK "harga terendah tunai, HPP anggaran, atau titik impas"
        uuid unit_type_payment_plan_id FK "kenaikan atau harga terendah cicilan"
        decimal old_amount "nilai saat diajukan; kosong bila belum pernah diisi"
        decimal new_amount "wajib untuk perubahan harga; boleh kosong hanya untuk HOLD dan RELEASE"
    }
    PROPERTY_SALE {
        uuid property_sale_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT; induk tahap unit, dipakai jurnal"
        uuid series_id FK
        string document_number UK "unik per PT"
        uuid property_unit_id FK
        uuid customer_id FK "pembeli utama"
        uuid sales_person_id FK "opsional"
        string sale_group_no "penghubung bila membeli beberapa unit"
        string reservation_type "KEEP|BOOKING"
        timestamptz reserved_until "kosong = tidak lepas otomatis"
        int extension_count "berapa kali masa ini diperpanjang; kembali 0 saat keep naik ke booking (K90)"
        uuid unit_type_payment_plan_id FK "cara bayar; kosong = tunai"
        decimal cash_price "salinan harga tunai unit saat keep"
        decimal price "harga jual sesuai cara bayar, terkunci"
        decimal discount
        decimal net_price "price - discount"
        decimal requested_discount "diskon yang diajukan; disalin ke discount setelah disetujui"
        text discount_reason "wajib bila diajukan"
        string discount_status "NONE|PENDING|APPROVED|REJECTED"
        decimal floor_price_snapshot "harga terendah saat diskon diajukan"
        decimal budget_cost_snapshot "HPP anggaran saat diskon diajukan; kosong = belum diisi"
        decimal break_even_snapshot "titik impas saat diskon diajukan; kosong = belum diisi (K89)"
        string vat_treatment "COLLECTED|GOVERNMENT_BORNE|EXEMPT; opsional, kosong = belum ditetapkan (K71)"
        uuid akad_id FK "PROPERTY_REFERENCE kind AKAD; opsional"
        string ppjb_number
        date planned_ppjb_date "rencana PPJB (K84)"
        date ppjb_signed_at
        date planned_deed_date "rencana akta jual beli (K84)"
        date planned_handover_date "rencana serah terima (K84)"
        jsonb ppjb_checklist "butir P-14 dan hasilnya"
        uuid ppjb_voucher_id FK "jurnal 2121 ke 2122"
        boolean has_rentback
        text rentback_note
        string status "RESERVED|PPJB_SUBMITTED|CONTRACT_SIGNED|PAID_OFF|EXPIRED|CANCELLED"
        boolean is_opening "pembeli berjalan saat cut-over; pemuatannya tanpa jurnal"
        uuid ob_import_id FK "OPENING_BALANCE_IMPORT; terisi hanya untuk pembeli berjalan (K97)"
    }
    SALE_BUYER {
        uuid sale_buyer_id PK
        uuid company_id FK
        uuid property_sale_id FK
        uuid customer_id FK
        boolean is_primary
    }
    SALE_ADDENDUM {
        uuid sale_addendum_id PK
        uuid company_id FK
        uuid property_sale_id FK
        int addendum_no
        string change_type "PRICE|SCHEDULE|BUYER|UNIT|VAT_TREATMENT|AKAD"
        string buyer_change_reason "CORRECTION|INHERITANCE|PARENT_CHILD_GIFT|FAMILY; hanya untuk ganti nama (K86)"
        jsonb before_values
        jsonb after_values
        text reason
        string tax_doc_kind "PAYMENT_PROOF|EXEMPTION_LETTER; bukti pajak pembeli lama (K86)"
        string tax_doc_no "nomor bukti setor atau surat keterangan bebas"
        date tax_reported_at "tanggal ganti nama dilaporkan ke kantor pajak"
        string status "DRAFT|SUBMITTED|APPROVED|REJECTED"
    }
    SALE_STAGE_LOG {
        uuid sale_stage_log_id PK
        uuid company_id FK
        uuid property_sale_id FK
        string from_status
        string to_status
        uuid changed_by FK "kosong = dilakukan sistem"
        timestamptz changed_at
        text note
    }
    PAYMENT_PROOF {
        uuid payment_proof_id PK
        uuid company_id FK
        uuid property_sale_id FK
        decimal amount "bagian untuk penjualan ini"
        decimal transfer_amount "nilai transfer penuh, diisi bila dibagi ke beberapa penjualan"
        date paid_at
        string sender_name
        string status "PENDING|ACCEPTED|REJECTED"
        uuid verified_by FK "Finance"
        text reject_reason "wajib bila ditolak"
        text accept_note "alasan bila diterima tanpa mutasi yang cocok"
        uuid payment_entry_id FK "terisi bila diterima"
    }
    CANCEL_REASON {
        uuid cancel_reason_id PK
        string code UK
        string name
        boolean applies_before_ppjb
        string deduction_rule "NONE|PERCENT_OF_RECEIVED|PERCENT_OF_PRICE"
        decimal deduction_percent
        string letter_source "BUYER|COMPANY; pembuat surat batal (K88)"
        boolean is_active
    }
    UNIT_OPENING_COST {
        uuid unit_opening_cost_id PK
        uuid company_id FK
        uuid project_id FK "ORG_UNIT tipe PROJECT"
        uuid property_unit_id FK "kosong = Kawasan"
        date as_of_date "tanggal cut-over"
        decimal progress_pct "progres fisik, kosong untuk Kawasan"
        decimal material_amount
        decimal labor_amount
        decimal subcontract_amount
        decimal overhead_amount
        boolean is_estimated "hasil taksiran, bukan catatan per unit"
        string source_note "asal angka"
        string variance_reason "alasan bila berbeda dari saldo awal GL"
        string status "DRAFT|SUBMITTED|APPROVED|REJECTED"
    }
    SALE_CANCELLATION {
        uuid sale_cancellation_id PK
        uuid company_id FK
        uuid property_sale_id FK
        uuid cancel_reason_id FK
        date letter_date "tanggal surat batal"
        date final_warning_date "tanggal surat peringatan terakhir; kosong bila suratnya dari pembeli (K88)"
        date refund_due_date "letter_date + 30 hari"
        decimal received_amount "uang yang diterima, tanpa PPN"
        decimal deduction_amount "usulan sistem, ditetapkan Finance"
        decimal refund_amount "received_amount - deduction_amount"
        decimal refund_vat_amount "PPN yang ikut dikembalikan; kosong = tidak ada (K71)"
        string status "DRAFT|SUBMITTED|APPROVED|REFUNDED|REJECTED"
        uuid deduction_voucher_id FK "jurnal potongan"
        uuid refund_payment_entry_id FK
    }

    ORG_UNIT ||--o{ UNIT_OPENING_COST : "biaya awal"
    PROPERTY_UNIT |o--o{ UNIT_OPENING_COST : "biaya awal unit"
    ORG_UNIT ||--o{ PROJECT_SALES_APPROVAL : "disetujui dijual"
    ORG_UNIT ||--o{ UNIT_TYPE : project
    ORG_UNIT ||--o{ PROPERTY_UNIT : tahap
    COMPANY ||--o{ PROPERTY_UNIT : "PT pemilik"
    PROPERTY_REFERENCE |o--o{ UNIT_TYPE : "jenis hak"
    UNIT_TYPE ||--o{ PROPERTY_UNIT : tipe
    UNIT_TYPE ||--o{ UNIT_TYPE_PAYMENT_PLAN : "harga per cara bayar"
    PAYMENT_TERMS_TEMPLATE ||--o{ UNIT_TYPE_PAYMENT_PLAN : "jadwal bayar"
    UNIT_TYPE_PAYMENT_PLAN |o--o{ PROPERTY_SALE : "cara bayar"
    ORG_UNIT ||--o{ UNIT_CHANGE_REQUEST : project
    UNIT_CHANGE_REQUEST ||--|{ UNIT_CHANGE_REQUEST_LINE : baris
    PROPERTY_UNIT |o--o{ UNIT_CHANGE_REQUEST_LINE : "diubah lewat"
    UNIT_TYPE |o--o{ UNIT_CHANGE_REQUEST_LINE : "harga terendah"
    UNIT_TYPE_PAYMENT_PLAN |o--o{ UNIT_CHANGE_REQUEST_LINE : "harga cicilan"
    PROPERTY_UNIT ||--o{ PROPERTY_SALE : dijual
    CUSTOMER ||--o{ PROPERTY_SALE : "pembeli utama"
    SALES_PERSON |o--o{ PROPERTY_SALE : penjual
    NUMBERING_SERIES ||--o{ PROPERTY_SALE : menomori
    PROPERTY_REFERENCE |o--o{ PROPERTY_SALE : akad
    PROPERTY_SALE ||--|{ SALE_BUYER : pembeli
    CUSTOMER ||--o{ SALE_BUYER : tercatat
    PROPERTY_SALE ||--o{ SALE_ADDENDUM : perubahan
    OPENING_BALANCE_IMPORT |o--o{ PROPERTY_SALE : "memuat pembeli berjalan"
    PROPERTY_SALE ||--o{ SALE_STAGE_LOG : riwayat
    PROPERTY_SALE ||--o{ PAYMENT_SCHEDULE : "jadwal bayar"
    PROPERTY_SALE ||--o{ PAYMENT_PROOF : "bukti bayar"
    PAYMENT_PROOF |o--o| PAYMENT_ENTRY : "diterima menjadi"
    PROPERTY_SALE |o--o{ PAYMENT_ENTRY_REFERENCE : "uang muka"
    PROPERTY_SALE ||--o{ SALE_CANCELLATION : dibatalkan
    CANCEL_REASON ||--o{ SALE_CANCELLATION : alasan
    SALE_CANCELLATION |o--o| PAYMENT_ENTRY : pengembalian
    PROPERTY_SALE |o--o| VOUCHER : "jurnal PPJB"
    SALE_CANCELLATION |o--o| VOUCHER : "jurnal potongan"
```

| ENTITAS | Deskripsi | Aturan/catatan |
|---|---|---|
| PROPERTY_REFERENCE | Master pilihan tingkat grup: jenis hak, jenis akad, butir periksa persetujuan proyek dan PPJB. | UK `(kind, code)`. `check_scope` membedakan butir tingkat proyek dan tingkat pembeli (K91). Yang sudah dipakai dinonaktifkan, tidak dihapus. |
| UNIT_TYPE | Tipe unit per project beserta harga awal, harga terendah, HPP anggaran, dan titik impas. | UK `(project_id, code)`. `floor_price`, `budget_cost`, dan `break_even_price` diisi Finance proyek dan ditetapkan lewat persetujuan proyek (K36, K56, K89). Unit yang tanahnya lebih atau posisinya di sudut dibuat sebagai tipe tersendiri supaya HPP-nya benar. Kavling dan makam belum dibuka untuk dijual sampai Legal menjawab (UJ-12, UJ-13). |
| UNIT_TYPE_PAYMENT_PLAN | Kenaikan harga dan harga terendah per cara bayar selain tunai (DOC-25 K38). | UK `(unit_type_id, payment_terms_template_id)`. Harga jual = `PROPERTY_UNIT.price + price_addition`. Tidak ada kolom persen bunga. Yang sudah dipakai dinonaktifkan, tidak dihapus. |
| PROPERTY_UNIT | Satu unit yang dijual. Unit **bukan** ITEM dan bukan dimensi GL. | UK `(stage_project_id, block_no, unit_no)`. `status` mengikuti penjualannya (DR-OPS-039). |
| UNIT_OPENING_COST | Biaya yang sudah masuk ke unit yang sedang dibangun saat cut-over (28 Des 2026, DOC-25 K46; struktur **Usulan**). | Satu baris per unit dan satu baris Kawasan, per project dan per PT (DOC-25 K84). Tidak pernah membentuk jurnal. Biaya unit setelah go-live = baris ini ditambah pembagian pemakaian bahan dan biaya jasanya (DR-OPS-051). |
| PROJECT_SALES_APPROVAL | Persetujuan DBO sebelum unit di project dapat dipesan. | Satu versi APPROVED per project; versi lama menjadi SUPERSEDED saat versi baru disetujui. Tahap baru diajukan sebagai versi baru dengan `stage_project_id` terisi (DR-OPS-044). Langkah persetujuannya memakai modul workflow (DOC-24 WFT-09). |
| UNIT_CHANGE_REQUEST | Pengajuan mengubah harga, menahan, atau melepas unit yang project-nya sudah disetujui (DOC-25 K39). | Satu pengajuan memuat satu jenis perubahan dan boleh banyak baris. Harga jual diajukan admin, harga terendah, HPP anggaran, dan titik impas diajukan Finance proyek, semuanya disetujui DBO (DR-OPS-047). Harga jual di bawah HPP anggaran ditolak (DR-OPS-057). |
| UNIT_CHANGE_REQUEST_LINE | Satu harga atau satu unit yang diubah. | Tepat satu sasaran terisi. `SELLING_PRICE` + unit = `PROPERTY_UNIT.price`; `SELLING_PRICE` + cara bayar = `price_addition`; `FLOOR_PRICE` + tipe atau cara bayar = `floor_price`-nya; `BUDGET_COST` + tipe = `budget_cost`; `BREAK_EVEN` + tipe = `break_even_price`. UK `(unit_change_request_id, property_unit_id, unit_type_id, unit_type_payment_plan_id)`. |
| PROPERTY_SALE | Satu pembelian satu unit, dari keep sampai lunas atau batal. | Satu penjualan aktif per unit (DR-OPS-038). Tidak membentuk Sales Order. `is_opening` = ya dimuat tanpa jurnal; sesudah itu berlaku seperti penjualan biasa, termasuk jurnal PPJB-nya (DR-OPS-074). Diskon baru masuk ke `discount` setelah disetujui DBO (DR-OPS-043). |
| SALE_BUYER | Seluruh pembeli pada satu penjualan. | Tepat satu pembeli utama, sama dengan `PROPERTY_SALE.customer_id`. |
| SALE_ADDENDUM | Perubahan penjualan yang disetujui. Ganti nama pembeli dan pindah unit boleh sejak booking; jenis lain setelah PPJB (DOC-25 K86). | UK `(property_sale_id, addendum_no)`. PPJB asli tidak diubah. Ganti nama baru APPROVED setelah bukti pajaknya terisi (DR-OPS-065). |
| SALE_STAGE_LOG | Riwayat status penjualan. | Append-only (MC-06). Perpanjangan masa dicatat sebagai baris RESERVED ke RESERVED dengan batas lama, batas baru, dan alasannya di `note` (K90). |
| PAYMENT_PROOF | Bukti bayar yang diunggah admin. | Bukan penerimaan. Tagihan berkurang setelah Finance menerima bukti dan Payment Entry terbentuk. Satu bukti menghasilkan satu Payment Entry. Satu transfer untuk beberapa unit menjadi satu bukti per penjualan (DR-OPS-056). "Belum cocok bank" dibaca dari baris bank Payment Entry-nya yang belum MATCHED, jadi tidak disimpan sebagai kolom (DR-OPS-046). |
| CANCEL_REASON | Alasan batal dan aturan potongannya, tingkat grup. | Isi awal mengikuti DOC-25 K19. Hanya alasan "kelalaian pembeli" setelah PPJB yang memakai `letter_source = COMPANY` (DR-OPS-066). |
| SALE_CANCELLATION | Pengajuan batal, hitungan potongan, dan pengembalian uang. | Satu pengajuan aktif per penjualan. Untuk `PERCENT_OF_PRICE`, potongan tidak melebihi uang yang diterima. |

**Tabel lama yang ikut berubah**

| Tabel | Perubahan |
|---|---|
| PAYMENT_SCHEDULE (§4.7) | Induk baru PROPERTY_SALE, ditambah `line_type`, `trigger_type`, dan `line_status`. Angsuran penjualan yang batal menjadi `VOID`, tidak dihapus |
| PAYMENT_ENTRY_REFERENCE (§4.7) | Rujukan baru PROPERTY_SALE |
| PAYMENT_TERMS_LINE (§4.3) | `line_type` dan `fixed_amount`, supaya template dapat memuat booking fee bernominal tetap |
| ATTACHMENT (DOC-06 §5.4) | Pemilik lampiran baru: persetujuan proyek, bukti bayar, penjualan, addendum, pembatalan, serta SPK di pemakaian manual RAB (K72) |
| PAYMENT_SCHEDULE, PAYMENT_ENTRY, DOCUMENT_TAX_LINE (§4.7) | `vat_amount`, `tax_invoice_number`, dan jenis dokumen `PAYMENT_ENTRY` untuk PPN uang pembeli (DOC-25 K71) |
| PAYMENT_SCHEDULE (§4.7), OPENING_BALANCE_IMPORT (DOC-06 §5.7) | `opening_paid_amount`, `opening_paid_vat_amount`, dan jenis impor `BUYER` untuk pembeli berjalan (DOC-25 K97) |

**Hanya data, tanpa perubahan tabel:** VOUCHER_TYPE dan NUMBERING_SERIES untuk nomor penjualan unit, serta tiga peran akun baru (DOC-06 §5.2.1).

**PPN uang pembeli (DOC-25 K71):** `DOCUMENT_TAX_LINE.document_type` memuat `PAYMENT_ENTRY`. PPN dihitung bila PT sudah PKP pada tanggal terima, pengaturan P-16 menyala, dan `PROPERTY_SALE.vat_treatment` = `COLLECTED` (DR-OPS-060). Harga di `UNIT_TYPE` dan `PROPERTY_SALE` tetap tanpa PPN.

**Pengaturan properti (P-01 sampai P-24)** disimpan di SETTING_VALUE bersama pengaturan pembelian dan stok, bukan di tabel sendiri ([DOC-06](Model-Data-Accounting_DOC-06.md) §5.10, DOC-25 K74). `SALE_CANCELLATION.refund_due_date` dihitung dari P-18 saat pembatalan diajukan; angka 30 di gambar adalah isian awalnya (DOC-25 K80). Perkiraan denda telat mengembalikan dihitung layanan dari `letter_date`, `refund_amount`, `refund_vat_amount`, dan P-24, tanpa kolom baru (DOC-25 K95).

---

## 5. Aturan integritas data

Aturan DR-001–DR-027 ERD Accounting tetap berlaku untuk VOUCHER yang dibentuk dokumen operasional. Seri baru:

| ID | Aturan | Penegakan yang disarankan | Sumber |
|---|---|---|---|
| DR-OPS-001 | Seluruh entitas SA-12–SA-20 berada di database tenant tanpa kolom `tenant_id`; job (reorder, repost, posting GL) wajib membawa konteks tenant. | Request dan job mengambil rute serta status `ACTIVE` dari `erp_master`, lalu membuka koneksi ke database tenant dengan kredensial khusus tenant; job tanpa tenant atau tenant tidak `ACTIVE` ditolak. | MT-02–MT-05, DR-001 |
| DR-OPS-002 | Gudang, akun, rekening bank, cost center, series, dan project pada dokumen dan barisnya milik PT dokumen. | FK komposit `(company_id, id)` ke WAREHOUSE, ACCOUNT, BANK_ACCOUNT, COST_CENTER, NUMBERING_SERIES; project lewat DR-OPS-004. | D-OPS-08, OPS-VAL-007, ACC-VAL-039 |
| DR-OPS-003 | `company_id` baris = `company_id` header. | FK komposit `(company_id, <header>_id)` dari baris ke header. | MT-07 |
| DR-OPS-004 | `project_id` (dan `target_project_id`) header wajib, bertipe PROJECT, aktif, dan ditugaskan ke PT dokumen pada `posting_date`; diwariskan ke SLE dan baris VOUCHER. | FK ke ORG_UNIT + validasi service terhadap PT_PROJECT_ASSIGNMENT. | ACC-VAL-033, DR-022, R-33.1 |
| DR-OPS-005 | Master grup yang memiliki baris MASTER_COMPANY_RESTRICTION hanya dapat dipakai dokumen PT yang terdaftar. | Validasi service saat simpan/submit. | D-OPS-01, OPS-VAL-014 |
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. Baris baru juga tidak dapat ditambahkan ke dokumen di luar DRAFT (DOC-25 K98), jadi layanan menyimpan kepala sebagai DRAFT, menulis barisnya, lalu mengubah status dalam satu transaksi. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. | Pola ERPNext docstatus, DR-013 |
| DR-OPS-007 | `document_number` unik per PT, bukan per seri (DOC-25 K98), karena dokumen dicari lewat nomornya, dan diberikan oleh NUMBERING_SERIES (counter per bucket, tanpa celah bila `assign_at = ON_POST`). | Unique index + lock NUMBERING_SEQUENCE. | QD-005 Accounting, DOC-19 §7; nomor PO: DOC-06 VN-009 (K90) |
| DR-OPS-008 | Per baris: `qty > 0` (negatif hanya pada dokumen `is_return`, dan pada **baris potongan** di tagihan kontraktor ke akun uang muka 1161 atau retensi 2165, DOC-25 K84), `conversion_factor > 0`, `stock_qty = qty × conversion_factor`, `amount = qty × rate` setelah pembulatan RP-002. | CHECK constraint + library pembulatan bersama. | MC-03, RP-002 |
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
| DR-OPS-026 | Alokasi Payment Entry: tepat satu FK referensi terisi; `0 < allocated_amount ≤ outstanding_amount`; Σ alokasi ≤ `paid_amount` + Σ potongan (PAYMENT_ENTRY_DEDUCTION, DR-OPS-053); referensi PT dan pihak sama; `bank_account_id` milik PT dan project terdaftar sebagai pemakai rekening. | CHECK + lock baris faktur `FOR UPDATE` + ACC-VAL-035/039. | FD-33 R-33.3, R-33.5 |
| DR-OPS-027 | Σ `PAYMENT_TERMS_LINE.invoice_portion` = 100 per template; Σ `PAYMENT_SCHEDULE.payment_amount` = `grand_total` dan Σ `invoice_portion` = 100 per dokumen. Pengecualian (K30): template dengan `fixed_amount`, dan jadwal PROPERTY_SALE yang mengikuti DR-OPS-040. | Validasi service saat simpan. | DOC-19 §4.11 |
| DR-OPS-028 | Belanja langsung: `update_stock = true` → baris STOCK wajib `warehouse_id` dan PI membentuk SLE (CFG-PU03 tidak berlaku); `is_direct_purchase = true` → tanpa `purchase_order_item_id`/`purchase_receipt_item_id`; `paid_by_employee = true` → `payee_user_id` atau `payee_name` wajib dan `account_id` = **2160** Utang penggantian karyawan (bukan 2110); `is_paid = true` → `mode_of_payment_id`, `bank_account_id` (atau akun kas kecil **1111** PT), `paid_amount = grand_total`. `paid_by_employee` dan `is_paid` tidak boleh keduanya true. `supplier_id` wajib kecuali salah satu dari `is_direct_purchase` atau `paid_by_employee` bernilai true. | CHECK + validasi service. | Praktik GFC (DOC-19 §9.1), QD-OPS-07 |
| DR-OPS-029 | Cek batas kredit saat submit SO (dan SI bila `bypass_credit_limit_check_at_sales_order`): piutang terbuka + SO belum ditagih + dokumen ini ≤ `credit_limit` PT; hasil `WARNED`/`BLOCKED` sesuai CFG-SL03; bypass memerlukan persetujuan lewat modul workflow (WFT-06). | Validasi service; hasil disimpan di `credit_check_result`. | CFG-SL03, OQ-OPS-09 |
| DR-OPS-030 | Referensi polimorfik (`master_type`+`master_id`, `link_type`+`link_id`, `document_type`+`document_id`, `document_line_id`) harus menunjuk record yang ada, di PT yang sama bila record per PT. | Trigger validasi per tipe; tidak ada FK fisik. | D-OPS-DM-07 |
| DR-OPS-031 | Kolom pihak eksplisit: tepat satu kolom pihak terisi sesuai `party_type` (PARTY_ACCOUNT, PARTY_BANK_ACCOUNT, PAYMENT_ENTRY); tepat satu `address_id`/`contact_id` di PARTY_ADDRESS_LINK. | CHECK `num_nonnulls(...) = 1`. | D-OPS-DM-07 |
| DR-OPS-032 | Hanya ITEM `STOCK` yang membentuk SLE dan STOCK_BALANCE; NON_STOCK dibebankan langsung; FIXED_ASSET wajib Asset Category dan diteruskan ke modul aset (P2). Barang `is_sales_item = false` tidak dapat di dokumen jual, `is_purchase_item = false` tidak dapat di dokumen beli. | Validasi service. | OPS-VAL-008, DOC-19 §4.1 |
| DR-OPS-033 | Gudang pada baris dokumen adalah node daun, aktif, bukan tipe transit kecuali langkah transit; gudang dengan saldo ≠ 0 tidak dapat dinonaktifkan. | Validasi service + cek STOCK_BALANCE. | OPS-VAL-005, OPS-VAL-012 |
| DR-OPS-034 | Stock Entry: gudang asal dan tujuan milik PT yang sama; untuk transfer, kunci asal (gudang, project) ≠ kunci tujuan (gudang, project) — gudang sama boleh bila project berbeda (transfer project, BR-OPS-004); perpindahan antar-PT ditolak (gunakan DN ↔ PR). | FK komposit + CHECK. | D-OPS-03, D-OPS-09 |
| DR-OPS-035 | `reserved_qty`, `ordered_qty`, `requested_qty` di STOCK_BALANCE diperbarui saat submit/cancel/close SO, PO, MR dan saat dokumen hilir mengurangi sisa terbuka. | Dalam transaksi yang sama dengan perubahan status dokumen. | Pola ERPNext Bin |
| DR-OPS-036 | Pihak internal (`represents_company_id`) tidak boleh mewakili PT pemilik dokumen; dokumen dengan pihak internal wajib membentuk pasangan antar-PT. Di baseline hanya pasangan DN ↔ PR lewat transfer antar-PT (FD-38); SO dan SI ke pihak internal menunggu FR-SL-015 (P2). | CHECK saat submit. | OPS-VAL-013 |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). | ACC-VAL-003 |
| DR-OPS-038 | Satu unit hanya punya satu PROPERTY_SALE berstatus RESERVED, PPJB_SUBMITTED, CONTRACT_SIGNED, atau PAID_OFF. | Unique index parsial pada `property_unit_id`. | DOC-25 K30; FR-PROP-21 |
| DR-OPS-039 | `PROPERTY_UNIT.status` mengikuti penjualan aktifnya: RESERVED sampai PPJB ditandatangani, SOLD sesudahnya, AVAILABLE bila EXPIRED atau CANCELLED. Saat daftar unit dimuat, unit yang ditahan atau sudah terjual masuk sebagai HOLD, dan yang sudah diserahkan sebagai SOLD tanpa penjualan (DOC-25 K97). PT dan project penjualan = PT dan project induk unit. | Satu transaksi dengan perubahan status penjualan; FK komposit untuk PT. | Property Modul 07 §7.3 |
| DR-OPS-040 | Σ `PAYMENT_SCHEDULE.payment_amount` baris ACTIVE = `net_price`; `net_price = price - discount`; setiap baris jadwal unit punya `due_date`. | CHECK untuk harga dan tanggal; validasi service untuk total. | BR-PROP-11, BR-PROP-18 |
| DR-OPS-041 | PPJB hanya CONTRACT_SIGNED bila nomor dan tanggalnya terisi serta sudah diperiksa Finance. Perubahan status dan jurnal 2121 ke 2122 terjadi dalam satu transaksi. | CHECK + transaksi posting. | FR-PROP-22; DOC-25 K19 |
| DR-OPS-042 | `refund_amount = received_amount - deduction_amount` dan tidak negatif; satu pengajuan batal aktif per penjualan; unit baru dilepas setelah pembatalan disetujui. Penyetuju ditentukan oleh `PROPERTY_SALE.ppjb_signed_at`: kosong = Supervisor Lokasi, terisi = DBO; bukan pengajunya sendiri. | CHECK + unique index parsial + workflow. | FR-PROP-25; DOC-25 K19, K33 |
| DR-OPS-043 | `discount > 0` hanya bila `discount_status = APPROVED`, dan nilainya sama dengan `requested_discount`. Diskon yang disetujui punya alasan; penyetujunya ada di WORKFLOW_ACTION_LOG (WFT-11). Baris `is_opening` dikecualikan. Baris KEEP tidak naik menjadi BOOKING selama `discount_status = PENDING`. Harga di bawah `floor_price_snapshot` hanya memunculkan peringatan. Harga di bawah `budget_cost_snapshot` ditolak (DR-OPS-057). | CHECK; urutan booking dan peringatan dari service. | BR-PROP-19; DOC-25 K31, K82 |
| DR-OPS-044 | Keep dan booking hanya untuk unit AVAILABLE yang `budget_cost` tipenya terisi (DR-OPS-057). Unit PLANNED menjadi AVAILABLE hanya saat PROJECT_SALES_APPROVAL yang mencakup tahapnya menjadi APPROVED, kecuali unit yang harganya di bawah HPP anggaran: menjadi HOLD (DR-OPS-057); versi baru tidak mengubah status unit lain. Unit HOLD dan SOLD hasil impor tidak ikut dilepas (DOC-25 K97). `stage_project_id` berada di bawah `project_id`. Pengisi `floor_price` atau `budget_cost` bukan penyetuju versi itu. Baris `is_opening` dikecualikan. Harga terendah yang kosong hanya memunculkan peringatan. | Satu transaksi dengan perubahan status persetujuan; validasi service. | FR-PROP-31; BR-PROP-20, BR-PROP-21; DOC-25 K36 |
| DR-OPS-045 | `price = cash_price + price_addition` cara bayar yang dipilih; tanpa cara bayar, `price = cash_price`. Cara bayar milik tipe unit yang sama. Harga boleh dihitung ulang selama RESERVED karena pembeli mengganti cara bayar; setelah PPJB diajukan hanya lewat SALE_ADDENDUM. Harga tidak bertambah karena keterlambatan, dan perubahan UNIT_TYPE_PAYMENT_PLAN tidak mengubah penjualan yang sudah ada. Harga terendah yang dibandingkan mengikuti cara bayar; bila kosong, memakai `UNIT_TYPE.floor_price + price_addition` (DOC-25 K89). Bila harga terendah tunainya juga kosong, tidak ada pembanding dan sistem memperingatkan. Baris `is_opening` dikecualikan. | CHECK bahwa `cash_price` terisi bila cara bayar terisi; sisanya validasi service. | DOC-25 K38, K89; BR-PROP-22 |
| DR-OPS-046 | Bukti bayar dapat diterima sebelum mutasinya diimpor. `accept_note` wajib bila mutasi rekening itu untuk tanggal bayarnya sudah diimpor tetapi tidak ada yang cocok. Pencocokan setelahnya mengikuti FD-26. | Validasi service. | DOC-25 K37; BR-PROP-23 |
| DR-OPS-047 | Unit PLANNED dan tipe yang belum punya unit rilis diubah langsung atau lewat impor Excel. Selebihnya, `PROPERTY_UNIT.price`, `UNIT_TYPE.floor_price`, `UNIT_TYPE.budget_cost`, `UNIT_TYPE.break_even_price`, `price_addition`, dan `floor_price` cara bayar hanya berubah saat UNIT_CHANGE_REQUEST menjadi APPROVED. Pengaju bukan penyetuju, dan persetujuan otomatis untuk pengajuan DBO tidak berlaku. Baris hanya untuk unit, tipe, dan cara bayar di project pengajuan itu. Harga jual di bawah harga terendah hanya memunculkan peringatan. | CHECK satu sasaran per baris; sisanya validasi service. | DOC-25 K39; BR-PROP-24; SOD-12 |
| DR-OPS-048 | `PROPERTY_UNIT.price` adalah harga untuk pembeli **berikutnya**. Persetujuan tidak mengubah `cash_price`, `price`, `floor_price_snapshot`, dan `budget_cost_snapshot` pada PROPERTY_SALE yang sudah ada; keep baru setelah masa sebelumnya habis memakai harga terbaru. Bila nilai sekarang sudah berbeda dari `old_amount`, persetujuan ditolak dan pengajuan diperbarui. | Satu transaksi dengan perubahan status pengajuan; baris unit dikunci. | DOC-25 K39; BR-PROP-25 |
| DR-OPS-049 | Σ `stock_qty` baris ACTIVE per STOCK_ENTRY_ITEM ≤ `stock_qty` baris itu; sisanya dihitung "belum dibagi". Unit milik PT yang sama dan berada di project atau tahap project pemakaian. `property_unit_id` terisi bila dan hanya bila `target_type = UNIT`. | CHECK untuk sasaran, FK komposit untuk PT; jumlah dan project divalidasi service dengan baris pemakaian dikunci. | DOC-25 K44; OPS-VAL-048 |
| DR-OPS-050 | Pembagian tidak membentuk SLE atau voucher dan tidak mengubah STOCK_ENTRY. Baris yang diganti tidak dihapus dan selalu menunjuk baris penggantinya. Selama Stock Entry masih Draft, pembagian belum masuk tabel ini; barisnya dibuat saat dokumen di-Submit (**Usulan**), supaya draf tetap bisa dihapus. Bila Stock Entry dibatalkan, pembagiannya tidak lagi dihitung. Pembagian unit yang sudah diserahkan tidak dapat diubah; aturan ini baru aktif setelah serah terima unit dibangun. | Trigger hanya-tambah + CHECK + validasi service; kolom selain `status` dan `replaced_by_id` tidak dapat diubah. | DOC-25 K44; DOC-18 Prinsip 4 |
| DR-OPS-051 | UNIT_OPENING_COST: UK `(company_id, project_id, property_unit_id)` dengan NULLS NOT DISTINCT, karena satu project dapat dipakai beberapa PT (DOC-25 K84). Unit milik PT dan project yang sama. Σ biaya baris per project dan PT dibandingkan dengan saldo awal 146x; bila berbeda, `variance_reason` wajib sebelum diajukan dan tidak memblokir. Isinya terkunci sejak diajukan (DR-OPS-075); koreksi sebelum cut-over ditutup lewat pembukaan kembali oleh penyetuju: APPROVED → REJECTED → DRAFT (DOC-25 K98). | UK + validasi service. | DOC-25 K46; FR-MD-010 |
| DR-OPS-052 | Satu BUDGET_VERSION berstatus APPROVED per PT per project (indeks unik parsial, diubah K72), dan `version_no` unik per PT per project. `project_id` selalu project induk; dokumen di sub-project dihitung ke induknya. UK `(budget_version_id, budget_category_id, sub_project_id)` di BUDGET_LINE dan `(company_id, project_id, contract_no_key, budget_category_id)` untuk BUDGET_MANUAL_USAGE jenis CONTRACT, keduanya NULLS NOT DISTINCT. `contract_no_key` = `contract_no` dalam huruf besar, tanpa spasi dan tanda baca. BUDGET_OVERRUN_LOG hanya bisa ditambah. `budget_category_id` pada baris MR, PO, dan PI tanpa PO wajib di project properti; kategori PO sama dengan baris MR asalnya kecuali diubah dengan alasan. | UK + validasi service. | DOC-25 K47, K72; BR-OPS-036; OPS-VAL-054 |
| DR-OPS-053 | PAYMENT_ENTRY_DEDUCTION: hanya untuk `payment_type = PAY`; `tax_amount` = `tax_base_amount` × `rate` / 100, dibulatkan ke rupiah penuh; layanan membulatkan ke rupiah terdekat (DOC-25 K91, **perlu konfirmasi** tim pajak), dan CHECK menerima ke atas maupun ke bawah; `rate` berbeda dari tarif rujukan wajib `override_reason`; dasar ≤ nilai yang dilunasi. `certificate_no` tersimpan sebagai salinan. `slip_no` boleh diisi setelah SUBMITTED karena tidak mengubah jurnal. Tarifnya dari TAX_RATE jenis PPH (DR-OPS-061). | CHECK + validasi service. | DOC-25 K48; BR-OPS-037; OPS-VAL-056 |
| DR-OPS-054 | OPENING_PARTY_LINE: tepat satu pihak terisi sesuai `balance_kind`; `outstanding_amount` lebih dari 0; `tax_in_outstanding` < `outstanding_amount`. Kecuali `is_summary`: `original_no`, `original_date`, dan `due_date` wajib, dan `outstanding_amount` ≤ `original_amount`. CHECK ini hanya berlaku untuk baris VALID, supaya baris yang salah tetap terlihat di pratinjau. Dokumen hasil sesuai `balance_kind`; EMPLOYEE menjadi PURCHASE_INVOICE dengan `paid_by_employee` dan `payee_user_id`, tanpa pemasok. Dokumen `is_opening` tidak membentuk SLE dan DOCUMENT_TAX_LINE, tidak merujuk DN, PR, atau PO, dan bertanggal CFG-M01. Semua dokumen satu impor terbentuk dalam satu transaksi. | CHECK + validasi service. | DOC-25 K49; BR-OPS-038; OPS-VAL-057 |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. | DOC-25 K5, K50; D-WF-02 |
| DR-OPS-056 | `PAYMENT_PROOF.transfer_amount` bila terisi tidak kurang dari `amount`. Membatalkan penerimaan dilakukan dalam satu transaksi: Payment Entry dibalik, `payment_entry_id` dan `verified_by` dikosongkan, status kembali PENDING, dan alasannya masuk jejak audit. `property_sale_id` hanya dapat diganti selama PENDING. Alokasi Payment Entry hanya dapat dipindah antar-penjualan dengan pelanggan, PT, dan project yang sama. | CHECK untuk nilai transfer; validasi service; satu transaksi. | DOC-25 K54; BR-PROP-34, 35, 37 |
| DR-OPS-057 | **HPP anggaran.** `UNIT_TYPE.budget_cost` boleh kosong dan berlaku untuk semua cara bayar. Diskon dengan `price − requested_discount` di bawah `budget_cost_snapshot`, dan pengajuan `SELLING_PRICE` atau `RELEASE` yang harga unitnya di bawah `budget_cost`, **ditolak** tanpa jalur persetujuan (OPS-VAL-077); nilai yang sama diterima. **Usulan:** keep dan booking baru pada unit seperti itu, serta addendum yang menurunkan harga ke bawahnya, juga ditolak. Bila `budget_cost` kosong, keep dan booking baru **ditolak** (OPS-VAL-078, K83); status unit tidak berubah, dan `budget_cost` yang sudah ditetapkan tidak dapat dikosongkan. Penetapan dan perubahan `budget_cost` memberi tahu `GROUP_DIRECTOR` angka lama dan barunya. Pengajuan yang sudah dikirim memakai angka saat dikirim. Baris `is_opening` dikecualikan. | CHECK `budget_cost > 0`; sisanya validasi service. | DOC-25 K56, K82, K83; BR-PROP-42 |
| DR-OPS-058 | **Saldo awal tidak dimuat dua kali.** Kunci unik parsial untuk baris `is_opening` yang bukan CANCELLED dan bukan `is_opening_summary`: PURCHASE_INVOICE `(company_id, supplier_id, project_id, account_id, bill_no)` dan SALES_INVOICE `(company_id, customer_id, project_id, original_invoice_no)`. `account_id` ikut supaya sisa utang dan retensi dari satu faktur tidak dianggap ganda. Nomor dibandingkan tanpa spasi dan tanpa membedakan huruf besar. Kolom pembentuk kunci wajib terisi di baris itu (kecuali pemasok pada utang karyawan), karena nilai kosong tidak tertangkap kunci unik. Utang karyawan dan uang muka vendor diperiksa di service dengan pihak, project, akun, dan `original_no`. PURCHASE_INVOICE baru ditolak bila `bill_no`-nya sudah ada di saldo awal pemasok yang sama. Membatalkan impor membatalkan semua dokumen hasilnya dalam satu transaksi, dan ditolak bila ada yang sudah dialokasikan. | UK parsial + validasi service. | DOC-25 K57; BR-OPS-039; OPS-VAL-065–067 |
| DR-OPS-059 | **Faktur lama yang dicicil.** `installment_no` hanya untuk RECEIVABLE dan PAYABLE. Baris dengan jenis saldo, pihak, `original_no`, dan project yang sama dalam satu impor membentuk satu SALES_INVOICE atau PURCHASE_INVOICE. Bila lebih dari satu baris, `installment_no` wajib dan unik (kunci unik per impor, jenis saldo, pihak, project, nomor faktur, dan angsuran), `original_date`, `original_amount`, dan `contract_no` sama, dan Σ `outstanding_amount` ≤ `original_amount`. Setiap baris menjadi satu PAYMENT_SCHEDULE: `payment_amount` = `outstanding_amount`, `line_no` = `installment_no` (1 bila kosong). `invoice_portion` dihitung dari total sisa, sehingga DR-OPS-027 tetap berlaku. Kunci faktur di DR-OPS-058 tidak berubah. | UK parsial + validasi service. | DOC-25 K63; BR-OPS-040; OPS-VAL-069 |
| DR-OPS-060 | **PPN uang pembeli.** Baris `DOCUMENT_TAX_LINE` untuk `PAYMENT_ENTRY` hanya berjenis PPN dan hanya pada penerimaan. Baris itu dibuat bila PT sudah PKP pada `posting_date`, P-16 menyala, dan `vat_treatment` penjualannya `COLLECTED`. PPN = uang masuk × tarif efektif ÷ (100 + tarif efektif), dibulatkan ke rupiah penuh; `net_amount + tax_amount = paid_amount`. `tax_base_amount` memuat DPP di faktur pajak (K75). `vat_amount` hanya untuk jadwal PROPERTY_SALE. `tax_invoice_number` hanya untuk penerimaan. | CHECK untuk jenis pajak, jenis pembayaran, dan induk jadwal; validasi service untuk hitungannya. | DOC-25 K71; BR-PROP-44; OPS-VAL-071 |
| DR-OPS-061 | **Tarif pajak** (struktur **Usulan**). Per `tax_code` dan `rate_class` hanya satu tarif `APPROVED` yang berlaku pada satu tanggal, dan paling banyak satu yang menunggu persetujuan. Tarif 0–100 dan pengali tidak lebih dari 1. `group_account_code` wajib untuk PPh. Baris `APPROVED` punya penyetuju yang bukan pengajunya, dan sesudahnya hanya `valid_until` yang terisi. | EXCLUDE masa berlaku untuk baris `APPROVED`, UK parsial untuk baris menunggu, CHECK; pengisian `valid_until` oleh service. | DOC-25 K48, K75; BR-OPS-045; OPS-VAL-075; SOD-16 |
| DR-OPS-062 | **PPN pembelian.** `is_in_cost` hanya untuk PPN di dokumen pembelian. Nilainya ya bila PT belum PKP pada `tax_date`, faktur pajaknya kosong, atau Accounting menandainya. PPN itu menambah `valuation_rate`, nilai aset, atau beban, tidak masuk 1140, dan `account_id`-nya kosong. Bila statusnya berubah antara penerimaan dan faktur, selisihnya dikoreksi seperti selisih harga (1150 atau 5120, aset 1210). | CHECK untuk jenis pajak dan dokumennya; validasi service untuk selebihnya. | DOC-25 K75; BR-OPS-046; OPS-VAL-076 |
| DR-OPS-063 | **Nomor faktur pemasok yang mirip dianggap sama** (cara menyimpannya **Usulan**). Untuk PURCHASE_INVOICE biasa, nomor faktur unik per PT dan pemasok dengan dua cara membandingkan, keduanya tanpa membedakan huruf besar: (1) tanpa spasi, sama seperti DR-OPS-058, sehingga `INV 01` = `INV01`; (2) spasi dan tanda baca dianggap pemisah yang sama, sehingga `INV-01` = `inv 01` = `INV/01`. Angkanya tidak digabung, jadi `1/12` dan `11/2` tetap berbeda. Yang hanya berbeda karena ada atau tidaknya tanda baca (`INV-01` dan `INV01`) **diperingatkan** layanan, tidak ditolak. | Dua UK parsial `WHERE NOT is_opening AND status <> 'CANCELLED'`, supaya faktur yang dibatalkan dapat dimasukkan ulang dengan nomor yang sama (DOC-25 K98); peringatan oleh service. | DOC-25 K84; BR-OPS-049 |
| DR-OPS-064 | **Alasan belanja di atas batas** (DOC-25 K85). `PURCHASE_INVOICE.over_limit_reason` hanya boleh terisi bila `is_direct_purchase = true`, dan isinya tidak boleh kosong. Layanan mewajibkannya untuk dua peringatan: barang di atas CFG-PU02 yang sudah dibayar dengan kas kecil atau uang pribadi (OPS-VAL-080), dan jenis biaya di atas CFG-PU13 (OPS-VAL-045). Nilai batasnya dibaca saat dokumen diajukan (K74). | CHECK `ck_purchase_invoice_alasan_batas`; batasnya diperiksa layanan | DOC-09 R-37.8, R-37.9 |
| DR-OPS-065 | **Ganti nama pembeli** (DOC-25 K86; nama kolom **Usulan**). `buyer_change_reason` terisi hanya untuk `change_type = BUYER`. Selain `CORRECTION`, status tidak dapat menjadi APPROVED sebelum `tax_doc_kind` dan `tax_doc_no` terisi. Selama itu status tetap SUBMITTED, dan `PROPERTY_SALE.customer_id` serta SALE_BUYER belum berubah. `tax_reported_at` baru boleh diisi setelah APPROVED. Uang yang sudah masuk tetap menunjuk PROPERTY_SALE yang sama, jadi tidak ada jurnal. | Empat CHECK di `sale_addendum`; kesesuaian jenis dokumen dengan alasannya diperiksa layanan | DOC-09 R-46.24–R-46.26 |
| DR-OPS-066 | **Batal karena pembeli lalai** (DOC-25 K88; nama kolom **Usulan**). `CANCEL_REASON.letter_source` menentukan surat siapa yang dilampirkan. COMPANY hanya boleh untuk alasan yang dipakai setelah PPJB. Untuk alasan itu, `final_warning_date` terisi dan tidak lebih baru dari `letter_date`, serta lampirannya memuat surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirim keduanya. Umur tunggakan dan tenggat peringatan dibandingkan dengan P-19 dan P-20, dan hanya memunculkan peringatan. Catatan tindak lanjut ditulis di `SALE_STAGE_LOG.note` dengan status asal dan tujuan yang sama. | CHECK untuk jenis surat dan urutan tanggal; kelengkapan lampiran dan umur tunggakan diperiksa layanan (OPS-VAL-083, OPS-VAL-084) | DOC-09 R-47.11–R-47.15 |
| DR-OPS-067 | **Titik impas** (DOC-25 K89; nama kolom **Usulan**). `UNIT_TYPE.break_even_price` satu angka per tipe untuk semua cara bayar, dan boleh kosong. Harga setelah diskon, tanpa PPN, yang lebih kecil dari `break_even_snapshot` hanya memunculkan peringatan rugi dan tidak ditolak. Harga yang sama dengan titik impas tidak diperingatkan. Nilainya semestinya di antara `budget_cost` dan `floor_price`; bila tidak, atau bila kosong, sistem memperingatkan pengisinya. Pengajuan yang sudah dikirim memakai angka saat dikirim. Baris `is_opening` dikecualikan. | CHECK `break_even_price > 0`; perbandingan dan peringatan dari layanan (OPS-VAL-085, OPS-VAL-086) | DOC-09 R-45.14, R-45.15, R-46.4; BR-PROP-49 |
| DR-OPS-068 | **Perpanjangan masa keep dan booking** (DOC-25 K90; nama kolom **Usulan**). Hanya untuk penjualan RESERVED yang `reserved_until`-nya terisi. `reserved_until` baru = batas lama + P-01 (keep) atau P-02 (booking), `extension_count` bertambah satu, dan satu baris SALE_STAGE_LOG tertulis dalam transaksi yang sama. `extension_count` tidak boleh melewati P-21. Saat keep naik ke booking, `reserved_until` dihitung ulang dari P-02 dan `extension_count` kembali 0. Harga tidak berubah. | CHECK `extension_count >= 0` dan nol bila `reserved_until` kosong; batas P-21 dari layanan (OPS-VAL-087) | DOC-09 R-45.17; BR-PROP-51 |
| DR-OPS-069 | **Butir periksa PPJB tingkat proyek** (DOC-25 K91; nama kolom **Usulan**). Saat pengajuan PPJB dibuat, butir `check_scope = PROJECT` disalin dari `ppjb_checklist` penjualan terakhir di project yang sama yang butir itu sudah diisi, beserta tanggal dan pemeriksanya. Hasil salinan bertanda "disalin" sampai diperiksa lagi. Butir tingkat pembeli selalu mulai kosong. | CHECK `check_scope` hanya terisi untuk `kind = PPJB_CHECK`; penyalinan oleh layanan | DOC-09 R-46.29; BR-PROP-53 |
| DR-OPS-070 | **Voucher Pengeluaran** (DOC-25 K94; struktur **Usulan**). Satu voucher menunjuk satu PURCHASE_INVOICE dari PT yang sama. `amount` lebih dari 0; `payee_name` terisi sebelum SUBMITTED. Baris PAYMENT_ENTRY_REFERENCE yang menunjuk voucher harus menunjuk tagihan milik voucher itu. Beberapa voucher dalam satu PAYMENT_ENTRY harus dari PT, project, penerima, dan rekening tujuan yang sama, karena PAYMENT_ENTRY hanya menyimpan satu project (OPS-VAL-093, DOC-25 K96). Setelah SUBMITTED isinya tidak berubah, kecuali kolom turunan dan penutupan sisa; `closed_at`, `closed_by`, dan `close_reason` terisi bersama. Σ voucher yang belum batal ≤ nilai tagihan; yang sisanya ditutup dihitung sebesar yang dibayar. Kunci idempotensi jurnal pemindahan: format DR-OPS-020 ditambah kode PT penanggung di belakangnya, karena satu voucher dapat menghasilkan beberapa pasang jurnal. | FK gabungan (PT, tagihan, voucher), CHECK, trigger penjaga draf; jumlah terhadap tagihan oleh service dengan baris tagihan dikunci. | [Usulan voucher](../spesifikasi/Usulan-Desain-Voucher-Pengeluaran.md) §6, §8 |
| DR-OPS-071 | **Pembagian biaya tagihan** (DOC-25 K94). (1) DISBURSEMENT_VOUCHER_ALLOCATION hanya memuat bagian yang **dipindah** ke PT atau project lain. Per baris tagihan, Σ bagian yang dipindah di semua voucher yang belum batal ≤ `cost_amount` baris itu, bukan nilai voucher. Baris potongan (1161, 2165) dan PPN yang dapat dikreditkan tidak dipindah. (2) PURCHASE_INVOICE_ITEM_ALLOCATION: Σ baris ACTIVE per PT dan project penanggung ≤ bagian yang ditanggungnya; sisanya dihitung "belum dibagi". Barisnya hanya ditambah atau diganti, seperti DR-OPS-050. (3) Akun, Cost Center, dan unit milik PT penanggung. (4) `cost_amount` = `amount` ditambah PPN dengan `is_in_cost` (DR-OPS-062), supaya total unit cocok dengan akun 146x. | FK gabungan ke PT penanggung, CHECK, trigger hanya-tambah; jumlah dan kesesuaian baris dengan tagihan vouchernya oleh service. | DOC-25 K20, K44, K45; OPS-VAL-042, OPS-VAL-047 |
| DR-OPS-072 | **Jenis biaya** (DOC-25 K94). `expense_type_id` hanya untuk baris tanpa barang, tanpa PO, dan tanpa penerimaan barang. `expense_kind` hanya untuk Belanja Langsung. Nomor kontrak disimpan di tagihan, jadi satu tagihan satu kontrak; `contract_no_key` dihitung seperti DR-OPS-052. Bila `requires_period` ya, kedua tanggal periode terisi. Jenis, nomor kontrak, dan periode yang sama ditolak di **tagihan lain** yang belum batal; periode kosong dianggap sama, sehingga jenis tanpa periode hanya dapat ditagih sekali per kontrak. `allow_prepaid` hanya untuk jenis yang meminta periode. | CHECK untuk isi baris dan kunci kontrak, UK akun per PT dan bukti per jenis; pemeriksaan ganda oleh service. | DOC-25 B6, K1; OPS-VAL-046 |
| DR-OPS-073 | **Perubahan jenis biaya disetujui orang kedua** (DOC-25 K96; struktur **Usulan**). Jenis baru, pengaktifan kembali, serta perubahan akun, bukti, dan keempat penanda (berbasis kontrak, minta periode, boleh dibayar di muka, diketahui Procurement) disimpan sebagai EXPENSE_TYPE_CHANGE. Selama menunggu, isi lama tetap dipakai. `decided_by` bukan `submitted_by`. Satu jenis hanya punya satu usulan yang menunggu. Isi usulan tidak dapat diubah; yang salah ditarik lalu diajukan lagi. Menolak perlu catatan. Nama, urutan, dan penonaktifan langsung berlaku. | CHECK, unik partial, trigger hanya-tambah; penerapan ke tabel jenis biaya oleh service dalam satu transaksi. | SOD-16; BR-OPS-051 |
| DR-OPS-074 | **Pembeli berjalan** (DOC-25 K97; nama kolom **Usulan**). Penjualan `is_opening` lahir dari OPENING_BALANCE_IMPORT berjenis BUYER, satu impor per PT, dalam satu transaksi saat disetujui. Tidak ada voucher. Uang lama disimpan per angsuran: `opening_paid_amount` tanpa PPN dan `opening_paid_vat_amount` untuk PPN-nya, hanya untuk jadwal PROPERTY_SALE, dan tidak melebihi tagihannya. `paid_amount` = keduanya + alokasi Payment Entry, jadi hitung ulang tidak menghilangkan uang lama. Uang masuk penjualan, dasar potongan batal, dan RPT-OPS-24 ikut memuat uang lama. **Sesudah dimuat berlaku seperti penjualan biasa:** saat PPJB ditandatangani, seluruh uangnya, termasuk uang lama, pindah dari 2121 ke 2122. Membatalkan impor membuat penjualannya CANCELLED, jadwalnya VOID, dan unitnya kembali HOLD; ditolak bila sudah ada penerimaan, PPJB baru, addendum, atau pengajuan batal. | CHECK untuk pasangan `is_opening` dan `ob_import_id`, induk jadwal, dan batas nilai; sisanya validasi service. | FR-PROP-42; BR-PROP-55; OPS-VAL-094, 095 |
| DR-OPS-075 | **Yang disetujui sama dengan yang tersimpan** (DOC-25 K98). Tujuh dokumen beserta barisnya terkunci sejak diajukan: BUDGET_VERSION, UNIT_OPENING_COST, PROJECT_SALES_APPROVAL, UNIT_CHANGE_REQUEST, SALE_ADDENDUM, SALE_CANCELLATION, dan OPENING_BALANCE_IMPORT. Yang tetap boleh berubah hanya kolom alur dan audit, serta: bukti pajak addendum **selama SUBMITTED**, `tax_reported_at`, potongan pembatalan **selama APPROVED** (Finance proyek menetapkannya setelah DBO menyetujui, R-47.2) beserta voucher dan Payment Entry pengembaliannya, voucher hasil impor, dan dokumen hasil di OPENING_PARTY_LINE. Koreksi: ditolak dulu (REJECTED), kembali ke DRAFT, lalu diajukan ulang; yang sudah APPROVED dikoreksi lewat versi atau pengajuan baru, kecuali UNIT_OPENING_COST (DR-OPS-051). Impor saldo awal terkunci sejak PENDING_APPROVAL, dan setelah POSTED hanya dapat menjadi REVERSED. Status disetujui dan sesudahnya wajib punya `workflow_instance_id`, supaya penyetujunya selalu dapat dilihat. PROPERTY_SALE tidak termasuk, karena tahapnya terus berjalan; harganya dijaga layanan. | Trigger `tg_draft_guard` dan `tg_opening_guard`, serta CHECK `riwayat`. Kecocokan riwayat dengan dokumennya diperiksa layanan. | DR-OPS-006, DR-OPS-055; DOC-25 K50 |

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
| SALES_INVOICE / PURCHASE_INVOICE | partial `(company_id, customer_id / supplier_id) WHERE outstanding_amount <> 0`; dua UK nomor faktur pemasok `WHERE NOT is_opening` (DR-OPS-063); untuk saldo awal lihat DR-OPS-058 | Aging piutang/utang, cegah faktur ganda |
| DISBURSEMENT_VOUCHER | UK `(company_id, purchase_invoice_id, disbursement_voucher_id)`; indeks tagihan `(company_id, contract_no_key)` partial `WHERE contract_no_key IS NOT NULL` di PURCHASE_INVOICE | Tujuan FK gabungan dari pembayaran; hitung total tagihan per SPK |
| EXPENSE_TYPE_CHANGE | UK partial `(expense_type_id) WHERE status = 'PENDING_APPROVAL'` | Satu usulan menunggu per jenis biaya |
| PROPERTY_SALE | UK partial `(property_unit_id) WHERE status IN (RESERVED, PPJB_SUBMITTED, CONTRACT_SIGNED, PAID_OFF)`; `(reserved_until)` partial `WHERE status = RESERVED` | Cegah unit dijual dua kali; job lepas otomatis |
| PAYMENT_PROOF | `(status, paid_at)` partial `WHERE status = PENDING`; UK `payment_entry_id` | Antrean bukti bayar Finance |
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
| TAX_RATE | Tax Withholding Rate (PPh); tarif di Item Tax Template (PPN) | `account.tax` |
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
| WORKFLOW_* (DOC-06 §5.4A) | Workflow / Authorization Rule | `approval.request` / tier validation |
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
| D-OPS-DM-07 | Referensi ke beberapa jenis induk | FK eksplisit nullable + CHECK tepat satu untuk ≤ 4 jenis induk (pihak, PAYMENT_ENTRY_REFERENCE, PAYMENT_SCHEDULE; dua yang terakhir menjadi 5 jenis sejak SA-20); polimorfik `type` + `id` untuk entitas generik (DOCUMENT_TAX_LINE, WORKFLOW_INSTANCE, SLE, MASTER_COMPANY_RESTRICTION, PARTY_ADDRESS_LINK). | Ditetapkan (7 Des 2026, penerapan usulan) | FK nyata di tempat paling kritis (uang); fleksibel di entitas generik. DOC-19 v0.2 §4.9 sudah diselaraskan (`party_type` + `customer_id`/`supplier_id`, QD-OPS-13 ditutup). |
| D-OPS-DM-08 | Model status dokumen | `status` DRAFT/SUBMITTED/CANCELLED + kolom status turunan per dokumen; perubahan setelah submit lewat cancel + amend (`amended_from`). | Ditetapkan (7 Des 2026, penerapan usulan; pola ERPNext) | Riwayat tidak pernah ditimpa; nomor amend mengikuti series (mis. sufiks `-1`). |
| D-OPS-DM-09 | Valuasi | Rata-rata bergerak per item + gudang + project dihitung di SLE; FIFO opsional per item dengan STOCK_VALUATION_LAYER pada kunci yang sama. | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-04, OQ-OPS-01 ditutup) | Satu library valuasi untuk posting dan repost. |
| D-OPS-DM-10 | Transaksi mundur tanggal | Kolom fakta SLE immutable; kolom turunan dihitung ulang asinkron oleh repost (STOCK_REPOST_REQUEST); selisih GL diposting sebagai **voucher penyesuaian** (GL tetap immutable), bukan menghapus GL lama seperti ERPNext. | Ditetapkan (7 Des 2026, penerapan usulan; QD-OPS-06 ditutup) | Konsisten dengan GL append-only Accounting. SLE tidak append-only murni untuk kolom turunan; dibatasi column-level grant dan diaudit lewat `recalc_version`. |
| D-OPS-DM-11 | Antar-PT | Dokumen berpasangan DN ↔ PR dan SI ↔ PI dengan `inter_company_ref_id` + `counterparty_company_id`, GL 1130/2140 senilai harga pokok. | Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-09, OQ-OPS-04 ditutup) | Buku tiap PT seimbang; eliminasi tetap fase berikutnya (D-ORG-04). |
| D-OPS-DM-12 | Grain saldo dan valuasi stok | **Per item + gudang + project** (BR-OPS-004 DOC-18). STOCK_BALANCE, STOCK_LEDGER_ENTRY, STOCK_VALUATION_LAYER (dan STOCK_REPOST_REQUEST) memakai kunci `(item_id, warehouse_id, project_id)`; batch/serial dilacak sebagai rincian di dalam kunci. Perpindahan antar-project dalam gudang yang sama = Stock Entry transfer project dengan 1190. | **Ditetapkan (7 Des 2026)**, mengganti usulan v0.1 "per item+gudang" (QD-OPS-02 ditutup) | Saldo GL 1150 per project selalu sama dengan buku stok per project dan tidak negatif; rate valuasi dapat berbeda antar-project dalam satu gudang; jumlah baris STOCK_BALANCE bertambah sebanding jumlah project per gudang. |
| D-OPS-DM-13 | Barang ber-serial | Satu baris dokumen/SLE per serial (`stock_qty = 1`), bukan *Serial and Batch Bundle*. | Ditetapkan (7 Des 2026, penerapan usulan; serial P2) | Sederhana; dokumen dengan banyak serial menjadi banyak baris (QD-OPS-09). |
| D-OPS-DM-14 | `company_id` di baris dokumen | Disalin dari header untuk FK komposit baris ke gudang/akun PT. | Ditetapkan (7 Des 2026, penerapan usulan; MT-07) | Redundansi kecil, integritas lintas PT ditegakkan database. |
| D-OPS-DM-15 | Unit properti | Unit punya tabel sendiri (PROPERTY_UNIT), bukan ITEM dan bukan dimensi GL. Uang pembeli memakai PAYMENT_ENTRY yang sudah ada, bukan tabel uang baru. | **Usulan** (25 Des 2026, DOC-25 K30), menunggu telaah Tech Lead | Setiap unit unik dan tidak punya kuantitas. Saldo per pembeli dibaca dari PAYMENT_ENTRY_REFERENCE dan dicocokkan dengan GL 2121 dan 2122 lewat laporan. |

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
| QD-OPS-12 | Approval memakai DOCUMENT_APPROVAL tersendiri atau APPROVAL_RULE Accounting? Siapa penyetuju? | DOCUMENT_APPROVAL | **Ditutup (7 Des 2026):** DOCUMENT_APPROVAL dengan aturan serupa APPROVAL_RULE; penyetuju per OQ-OPS-10 (pemegang permission per PT). Diubah 15 Des 2026 (DOC-26): MR disetujui PM; PO dua tingkat (SPV, Kepala Procurement ≥ CFG-PU10 = Rp 5.000.000); CFG-PU07 = Rp 50.000.000 kini untuk SPK. DOCUMENT_APPROVAL juga dipakai SPK dan Voucher Pengeluaran (usulan). **Diganti 17 dan 28 Des 2026 (DOC-25 K5, K50):** semua persetujuan memakai `WORKFLOW_*`. |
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
