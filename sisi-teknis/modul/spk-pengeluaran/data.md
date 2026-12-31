# Data: Voucher Pengeluaran, Jenis Biaya, dan SPK (M17)

Untuk go-live dibuat **tujuh tabel** Voucher Pengeluaran dan Jenis Biaya (DOC-20 §4.7C, DOC-25 K94, K96). Strukturnya dikunci 15 Januari 2027 dan masih dapat dikoreksi Tech Lead (DOC-25 K98). Entitas SPK di bagian akhir **belum boleh dibangun** ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)).

Tagihannya sendiri adalah `PURCHASE_INVOICE` di [faktur-pembayaran](../faktur-pembayaran/data.md), termasuk kolom `expense_kind`, `contract_no`, `contract_no_key`, dan `over_contract_reason`. Nilai SPK selama SPK di kertas dicatat di pemakaian manual RAB ([pembelian](../pembelian/data.md)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar. `workflow_state` dan `workflow_instance_id` juga belum tergambar di `DISBURSEMENT_VOUCHER`; tambahkan sesuai DR-OPS-055 ([terbuka 27](terbuka.md#4-yang-belum-ada-di-dokumen)).

## Voucher Pengeluaran dan Jenis Biaya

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
| EXPENSE_TYPE | Jenis pengeluaran tanpa PO, sama untuk semua PT. | DR-OPS-072, DR-OPS-073. Jenis baru tersimpan INACTIVE sampai disetujui. Daftar awalnya di [spec.md](spec.md#daftar-awal) (K98). |
| EXPENSE_TYPE_ACCOUNT | Akun jenis biaya di satu PT. | Satu akun per jenis per PT. |
| EXPENSE_TYPE_DOCUMENT | Bukti yang diminta dan kapan harus ada. | SUBMIT: sebelum voucher diajukan. AFTER_PAYMENT: menyusul setelah dibayar, misalnya bukti setor pajak (NTPN). |
| EXPENSE_TYPE_CHANGE | Usulan perubahan jenis biaya, beserta pengaju, pemutus, dan alasannya (DOC-25 K96). | Isi EXPENSE_TYPE, EXPENSE_TYPE_ACCOUNT, dan EXPENSE_TYPE_DOCUMENT baru berubah saat disetujui. DR-OPS-073. |

**Contoh pembagian (karangan, juta rupiah).** Pekerjaan 100, potongan uang muka dan retensi −25, tagihan dan voucher 75. PT B menanggung 40. Yang ditulis hanya satu baris pembagian: PT B 40. PT pembayar menanggung sisanya, 60.

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `COMPANY` | [fondasi](../fondasi/data.md) | `DISBURSEMENT_VOUCHER`, `DISBURSEMENT_VOUCHER_ALLOCATION`, `PURCHASE_INVOICE_ITEM_ALLOCATION`, `EXPENSE_TYPE_ACCOUNT` |
| `APP_USER` | [fondasi](../fondasi/data.md) | `DISBURSEMENT_VOUCHER`, `PURCHASE_INVOICE_ITEM_ALLOCATION`, `EXPENSE_TYPE_CHANGE` |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `DISBURSEMENT_VOUCHER`, `DISBURSEMENT_VOUCHER_ALLOCATION`, `PURCHASE_INVOICE_ITEM_ALLOCATION` |
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `DISBURSEMENT_VOUCHER` |
| `ACCOUNT` | [akun-dimensi](../akun-dimensi/data.md) | `DISBURSEMENT_VOUCHER_ALLOCATION`, `EXPENSE_TYPE_ACCOUNT` |
| `COST_CENTER` | [akun-dimensi](../akun-dimensi/data.md) | `DISBURSEMENT_VOUCHER_ALLOCATION` |
| `PURCHASE_INVOICE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `DISBURSEMENT_VOUCHER` |
| `PURCHASE_INVOICE_ITEM` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `DISBURSEMENT_VOUCHER_ALLOCATION`, `PURCHASE_INVOICE_ITEM_ALLOCATION`, `EXPENSE_TYPE` |
| `PAYMENT_ENTRY_REFERENCE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `DISBURSEMENT_VOUCHER` |
| `PARTY_BANK_ACCOUNT` | [master-data](../master-data/data.md) | `DISBURSEMENT_VOUCHER` |
| `MODE_OF_PAYMENT` | [master-data](../master-data/data.md) | `DISBURSEMENT_VOUCHER` |
| `BUDGET_CATEGORY` | [pembelian](../pembelian/data.md) | `DISBURSEMENT_VOUCHER_ALLOCATION` |
| `PROPERTY_UNIT` | [penjualan-unit](../penjualan-unit/data.md) | `PURCHASE_INVOICE_ITEM_ALLOCATION` |
| `WORKFLOW_INSTANCE` | [voucher](../voucher/data.md) | `DISBURSEMENT_VOUCHER` (WFT-08) |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `DISBURSEMENT_VOUCHER` |
| `VOUCHER` | [voucher](../voucher/data.md) | `DISBURSEMENT_VOUCHER` (jurnal pemindahan, lewat `source_document_type`) |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-006 | Status dokumen `DRAFT → SUBMITTED → CANCELLED`. Dokumen SUBMITTED tidak dapat diubah kecuali kolom turunan (per_*, status turunan, outstanding, advance_paid) oleh sistem. Perubahan = batalkan lalu **amend** menjadi dokumen baru dengan `amended_from`. CANCELLED tidak dapat kembali. Baris baru juga tidak dapat ditambahkan ke dokumen di luar DRAFT (DOC-25 K98), jadi layanan menyimpan kepala sebagai DRAFT, menulis barisnya, lalu mengubah status dalam satu transaksi. | Trigger guard per kolom; role aplikasi tidak memiliki hak UPDATE kolom non-turunan bila status ≠ DRAFT. |
| DR-OPS-020 | Posting GL idempotent: idempotency key = `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan `document_id` = uuid dan `EVENT` = `SUBMIT`, `CANCEL`, atau `AUTHORIZE` (format disatukan 17 Des 2026 dengan FSD R-41.1, **Usulan standar SA**); `CANCEL` (pembatalan → voucher reversal dengan `reversal_of_voucher_id`). `voucher_id` diisi dalam transaksi yang sama saat VOUCHER POSTED (in-process untuk SI/PI/PE) atau saat INTEGRATION_MESSAGE POSTED (DN/PR/SE/SR). Dokumen tidak berstatus SUBMITTED final sebelum GL POSTED (R-17.5). | Unique `POSTING_BATCH (company_id, idempotency_key)` dan `INTEGRATION_MESSAGE (source_system_id, idempotency_key)`. |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). [⚠27](terbuka.md#4-yang-belum-ada-di-dokumen) | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |
| DR-OPS-070 | **Voucher Pengeluaran** (DOC-25 K94; struktur **Usulan**). Satu voucher menunjuk satu PURCHASE_INVOICE dari PT yang sama. `amount` lebih dari 0; `payee_name` terisi sebelum SUBMITTED. Baris PAYMENT_ENTRY_REFERENCE yang menunjuk voucher harus menunjuk tagihan milik voucher itu. Beberapa voucher dalam satu PAYMENT_ENTRY harus dari PT, project, penerima, dan rekening tujuan yang sama, karena PAYMENT_ENTRY hanya menyimpan satu project (OPS-VAL-093, DOC-25 K96). Setelah SUBMITTED isinya tidak berubah, kecuali kolom turunan dan penutupan sisa; `closed_at`, `closed_by`, dan `close_reason` terisi bersama. Σ voucher yang belum batal ≤ nilai tagihan; yang sisanya ditutup dihitung sebesar yang dibayar. Kunci idempotensi jurnal pemindahan: format DR-OPS-020 ditambah kode PT penanggung di belakangnya, karena satu voucher dapat menghasilkan beberapa pasang jurnal. | FK gabungan (PT, tagihan, voucher), CHECK, trigger penjaga draf; jumlah terhadap tagihan oleh service dengan baris tagihan dikunci. |
| DR-OPS-071 | **Pembagian biaya tagihan** (DOC-25 K94). (1) DISBURSEMENT_VOUCHER_ALLOCATION hanya memuat bagian yang **dipindah** ke PT atau project lain. Per baris tagihan, Σ bagian yang dipindah di semua voucher yang belum batal ≤ `cost_amount` baris itu, bukan nilai voucher. Baris potongan (1161, 2165) dan PPN yang dapat dikreditkan tidak dipindah. (2) PURCHASE_INVOICE_ITEM_ALLOCATION: Σ baris ACTIVE per PT dan project penanggung ≤ bagian yang ditanggungnya; sisanya dihitung "belum dibagi". Barisnya hanya ditambah atau diganti, seperti DR-OPS-050. (3) Akun, Cost Center, dan unit milik PT penanggung. (4) `cost_amount` = `amount` ditambah PPN dengan `is_in_cost` (DR-OPS-062), supaya total unit cocok dengan akun 146x. | FK gabungan ke PT penanggung, CHECK, trigger hanya-tambah; jumlah dan kesesuaian baris dengan tagihan vouchernya oleh service. |
| DR-OPS-072 | **Jenis biaya** (DOC-25 K94). `expense_type_id` hanya untuk baris tanpa barang, tanpa PO, dan tanpa penerimaan barang. `expense_kind` hanya untuk Belanja Langsung. Nomor kontrak disimpan di tagihan, jadi satu tagihan satu kontrak; `contract_no_key` dihitung seperti DR-OPS-052. Bila `requires_period` ya, kedua tanggal periode terisi. Jenis, nomor kontrak, dan periode yang sama ditolak di **tagihan lain** yang belum batal; periode kosong dianggap sama, sehingga jenis tanpa periode hanya dapat ditagih sekali per kontrak. `allow_prepaid` hanya untuk jenis yang meminta periode. | CHECK untuk isi baris dan kunci kontrak, UK akun per PT dan bukti per jenis; pemeriksaan ganda oleh service. |
| DR-OPS-073 | **Perubahan jenis biaya disetujui orang kedua** (DOC-25 K96; struktur **Usulan**). Jenis baru, pengaktifan kembali, serta perubahan akun, bukti, dan keempat penanda (berbasis kontrak, minta periode, boleh dibayar di muka, diketahui Procurement) disimpan sebagai EXPENSE_TYPE_CHANGE. Selama menunggu, isi lama tetap dipakai. `decided_by` bukan `submitted_by`. Satu jenis hanya punya satu usulan yang menunggu. Isi usulan tidak dapat diubah; yang salah ditarik lalu diajukan lagi. Menolak perlu catatan. Nama, urutan, dan penonaktifan langsung berlaku. | CHECK, unik partial, trigger hanya-tambah; penerapan ke tabel jenis biaya oleh service dalam satu transaksi. |

## Entitas usulan SPK (setelah go-live)

Sumber: DOC-26 dan DOC-18 FR-PU-016–030. Status **Usulan**; nama, kardinalitas, dan atribut **Perlu konfirmasi** sebelum DDL. Entitas di bawah baru berupa relasi dan daftar atribut utama (belum ada blok atribut lengkap, PK, dan status) dan **belum boleh dibangun** (DOC-12 M17, DOC-25 K66). Semua entitas akan memakai kolom standar (`company_id`, `project_id`, status dokumen, audit).

```mermaid
erDiagram
    MATERIAL_REQUEST ||--o{ SERVICE_CONTRACT : "PR SPK"
    SUPPLIER ||--o{ VENDOR_VERIFICATION : diverifikasi
    SUPPLIER ||--o{ SERVICE_CONTRACT : kontraktor
    SERVICE_CONTRACT ||--o{ SERVICE_CONTRACT_ADDENDUM : diubah
    SERVICE_CONTRACT ||--o{ PROGRESS_OPNAME : termin
    SERVICE_CONTRACT ||--o| HANDOVER_CERTIFICATE : ditutup
    PROGRESS_OPNAME ||--o| PURCHASE_INVOICE : ditagih
```

| Entitas | Arti | Atribut kunci (usulan) | Aturan |
|---|---|---|---|
| VENDOR_VERIFICATION | Hasil verifikasi vendor/kontraktor secara offline | `supplier_id`, `verified_by`, `verified_at`, `result`, lampiran | Wajib sebelum SPK (FR-PU-023) [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| SERVICE_CONTRACT | SPK jasa/kontraktor | `material_request_id`, `supplier_id`, `template_code`, `contract_value`, `scope`, `start_date`, `end_date`, `signed_scan_attachment_id`, `status` | Persetujuan Kepala Procurement + SPK_APPROVER; + GROUP_DIRECTOR bila `contract_value` ≥ CFG-PU07 (BR-OPS-033). Klausul mutlak tidak dapat diubah siapa pun; `spk.clause_override` hanya untuk klausul fleksibel (DOC-26 S-04, FR-PU-024) [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| SERVICE_CONTRACT_ADDENDUM | Perubahan nilai/waktu/lingkup SPK | `service_contract_id`, `addendum_no`, `value_delta`, `reason` | Mengikuti persetujuan SPK berdasarkan nilai baru |
| PROGRESS_OPNAME | Opname progres untuk termin | `service_contract_id`, `period`, `progress_pct`, `amount`, `qc_by`, `pm_by` | Disetujui QC dan PM; dasar tagihan termin (FR-PU-026) [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| HANDOVER_CERTIFICATE | BAST penutup SPK | `service_contract_id`, `handover_date`, lampiran | SPK selesai setelah BAST |
| Atribut usulan PURCHASE_ORDER | Status kirim dan nomor | `dispatch_status` (AT_VENDOR / DELIVERY / ON_SITE), `delivery_note_no` (SJ), nomor mengikuti PR (FR-PU-020) | Termin CBD/COD/TOP (CFG-PU12) [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| Atribut usulan PURCHASE_RECEIPT_ITEM | Material On-Site | foto ber-watermark (ATTACHMENT), `unit_code` alokasi Admin Logistik | Metode watermark **Perlu konfirmasi** [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |

Dua baris terakhir bukan bagian SPK dan tidak menunggu go-live; keduanya milik [pembelian](../pembelian/data.md).

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4.6A, §4.7C, dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
