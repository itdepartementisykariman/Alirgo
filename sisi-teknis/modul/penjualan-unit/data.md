# Data: Penjualan unit properti (M18)

Tabel yang dibuat di M18: master unit dan harganya, persetujuan proyek, pengajuan perubahan harga, penjualan, bukti bayar, dan pembatalan. Uang pembeli tidak punya tabel saldo sendiri: jadwalnya di `PAYMENT_SCHEDULE` dan penerimaannya di `PAYMENT_ENTRY`, keduanya milik [faktur-pembayaran](../faktur-pembayaran/data.md). Unit **bukan** ITEM dan bukan dimensi GL.

Strukturnya **Usulan** yang dipakai menurut DOC-25 K98 dan dikunci 15 Januari 2027 ([terbuka 9](terbuka.md#sudah-dijawab-31-des-2026)). Yang belum ada di diagram: `workflow_state` dan `workflow_instance_id` ([terbuka 30](terbuka.md#4-yang-belum-ada-di-dokumen)), serta tanggal uang tunai diterima ([terbuka 28](terbuka.md#4-yang-belum-ada-di-dokumen)).

`UNIT_OPENING_COST`, yaitu biaya awal unit yang sedang dibangun, ada di SA-20 tetapi tidak dibahas di sini. Biaya itu dimuat bersama saldo awal ([tutup-buku](../tutup-buku/data.md)) dan menjadi dasar biaya unit di [stok](../stok/data.md). Tabel untuk Skema Produk, site plan, RAB rinci, SPK, dan serah terima belum dibuat (DOC-25 K30).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Master unit dan harga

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
    PROPERTY_REFERENCE |o--o{ UNIT_TYPE : "jenis hak"
    UNIT_TYPE ||--o{ PROPERTY_UNIT : tipe
    UNIT_TYPE ||--o{ UNIT_TYPE_PAYMENT_PLAN : "harga per cara bayar"
```

## Persetujuan proyek dan perubahan harga

```mermaid
erDiagram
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
    UNIT_CHANGE_REQUEST ||--|{ UNIT_CHANGE_REQUEST_LINE : baris
    PROPERTY_UNIT |o--o{ UNIT_CHANGE_REQUEST_LINE : "diubah lewat"
    UNIT_TYPE |o--o{ UNIT_CHANGE_REQUEST_LINE : "harga terendah"
    UNIT_TYPE_PAYMENT_PLAN |o--o{ UNIT_CHANGE_REQUEST_LINE : "harga cicilan"
```

## Penjualan

```mermaid
erDiagram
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
    UNIT_TYPE_PAYMENT_PLAN |o--o{ PROPERTY_SALE : "cara bayar"
    PROPERTY_UNIT ||--o{ PROPERTY_SALE : dijual
    PROPERTY_REFERENCE |o--o{ PROPERTY_SALE : akad
    PROPERTY_SALE ||--|{ SALE_BUYER : pembeli
    PROPERTY_SALE ||--o{ SALE_ADDENDUM : perubahan
    PROPERTY_SALE ||--o{ SALE_STAGE_LOG : riwayat
```

## Bukti bayar dan pembatalan

```mermaid
erDiagram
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
    PROPERTY_SALE ||--o{ PAYMENT_PROOF : "bukti bayar"
    PROPERTY_SALE ||--o{ SALE_CANCELLATION : dibatalkan
    CANCEL_REASON ||--o{ SALE_CANCELLATION : alasan
```

## Catatan per tabel

| Tabel | Isi | Aturan |
|---|---|---|
| `PROPERTY_REFERENCE` | Master pilihan tingkat grup: jenis hak, jenis akad, butir periksa persetujuan proyek dan PPJB. | UK `(kind, code)`. `check_scope` membedakan butir tingkat proyek dan tingkat pembeli (K91). Yang sudah dipakai dinonaktifkan, tidak dihapus. |
| `UNIT_TYPE` | Tipe unit per project beserta harga awal, harga terendah, HPP anggaran, dan titik impas. | UK `(project_id, code)`. `floor_price`, `budget_cost`, dan `break_even_price` diisi Finance proyek dan ditetapkan lewat persetujuan proyek (K36, K56, K89). Unit yang tanahnya lebih atau posisinya di sudut dibuat sebagai tipe tersendiri supaya HPP-nya benar. Kavling dan makam belum dibuka untuk dijual sampai Legal menjawab (UJ-12, UJ-13). |
| `UNIT_TYPE_PAYMENT_PLAN` | Kenaikan harga dan harga terendah per cara bayar selain tunai (DOC-25 K38). | UK `(unit_type_id, payment_terms_template_id)`. Harga jual = `PROPERTY_UNIT.price + price_addition`. Tidak ada kolom persen bunga. Yang sudah dipakai dinonaktifkan, tidak dihapus. |
| `PROPERTY_UNIT` | Satu unit yang dijual. Unit **bukan** ITEM dan bukan dimensi GL. | UK `(stage_project_id, block_no, unit_no)`. `status` mengikuti penjualannya (DR-OPS-039). |
| `PROJECT_SALES_APPROVAL` | Persetujuan DBO sebelum unit di project dapat dipesan. | Satu versi APPROVED per project; versi lama menjadi SUPERSEDED saat versi baru disetujui. Tahap baru diajukan sebagai versi baru dengan `stage_project_id` terisi (DR-OPS-044). Langkah persetujuannya memakai modul workflow (DOC-24 WFT-09). |
| `UNIT_CHANGE_REQUEST` | Pengajuan mengubah harga, menahan, atau melepas unit yang project-nya sudah disetujui (DOC-25 K39). | Satu pengajuan memuat satu jenis perubahan dan boleh banyak baris. Harga jual diajukan admin, harga terendah, HPP anggaran, dan titik impas diajukan Finance proyek, semuanya disetujui DBO (DR-OPS-047). Harga jual di bawah HPP anggaran ditolak (DR-OPS-057). |
| `UNIT_CHANGE_REQUEST_LINE` | Satu harga atau satu unit yang diubah. | Tepat satu sasaran terisi. `SELLING_PRICE` + unit = `PROPERTY_UNIT.price`; `SELLING_PRICE` + cara bayar = `price_addition`; `FLOOR_PRICE` + tipe atau cara bayar = `floor_price`-nya; `BUDGET_COST` + tipe = `budget_cost`; `BREAK_EVEN` + tipe = `break_even_price`. UK `(unit_change_request_id, property_unit_id, unit_type_id, unit_type_payment_plan_id)`. |
| `PROPERTY_SALE` | Satu pembelian satu unit, dari keep sampai lunas atau batal. | Satu penjualan aktif per unit (DR-OPS-038). Tidak membentuk Sales Order. `is_opening` = ya dimuat tanpa jurnal; sesudah itu berlaku seperti penjualan biasa, termasuk jurnal PPJB-nya (DR-OPS-074). Diskon baru masuk ke `discount` setelah disetujui DBO (DR-OPS-043). |
| `SALE_BUYER` | Seluruh pembeli pada satu penjualan. | Tepat satu pembeli utama, sama dengan `PROPERTY_SALE.customer_id`. |
| `SALE_ADDENDUM` | Perubahan penjualan yang disetujui. Ganti nama pembeli dan pindah unit boleh sejak booking; jenis lain setelah PPJB (DOC-25 K86). | UK `(property_sale_id, addendum_no)`. PPJB asli tidak diubah. Ganti nama baru APPROVED setelah bukti pajaknya terisi (DR-OPS-065). |
| `SALE_STAGE_LOG` | Riwayat status penjualan. | Append-only (MC-06). Perpanjangan masa dicatat sebagai baris RESERVED ke RESERVED dengan batas lama, batas baru, dan alasannya di `note` (K90). |
| `PAYMENT_PROOF` | Bukti bayar yang diunggah admin. | Bukan penerimaan. Tagihan berkurang setelah Finance menerima bukti dan Payment Entry terbentuk. Satu bukti menghasilkan satu Payment Entry. Satu transfer untuk beberapa unit menjadi satu bukti per penjualan (DR-OPS-056). "Belum cocok bank" dibaca dari baris bank Payment Entry-nya yang belum MATCHED, jadi tidak disimpan sebagai kolom (DR-OPS-046). |
| `CANCEL_REASON` | Alasan batal dan aturan potongannya, tingkat grup. | Isi awal mengikuti DOC-25 K19. Hanya alasan "kelalaian pembeli" setelah PPJB yang memakai `letter_source = COMPANY` (DR-OPS-066). |
| `SALE_CANCELLATION` | Pengajuan batal, hitungan potongan, dan pengembalian uang. | Satu pengajuan aktif per penjualan. Untuk `PERCENT_OF_PRICE`, potongan tidak melebihi uang yang diterima. |

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `PROJECT_SALES_APPROVAL`, `UNIT_TYPE`, `PROPERTY_UNIT`, `UNIT_CHANGE_REQUEST` |
| `COMPANY` | [fondasi](../fondasi/data.md) | `PROPERTY_UNIT` |
| `PAYMENT_TERMS_TEMPLATE` | [master-data](../master-data/data.md) | `UNIT_TYPE_PAYMENT_PLAN` |
| `CUSTOMER` | [master-data](../master-data/data.md) | `PROPERTY_SALE`, `SALE_BUYER` |
| `SALES_PERSON` | [master-data](../master-data/data.md) | `PROPERTY_SALE` |
| `NUMBERING_SERIES` | [akun-dimensi](../akun-dimensi/data.md) | `PROPERTY_SALE` |
| `OPENING_BALANCE_IMPORT` | [tutup-buku](../tutup-buku/data.md) | `PROPERTY_SALE` |
| `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PROPERTY_SALE` |
| `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PAYMENT_PROOF`, `SALE_CANCELLATION` |
| `PAYMENT_ENTRY_REFERENCE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `PROPERTY_SALE` |
| `VOUCHER` | [voucher](../voucher/data.md) | `PROPERTY_SALE`, `SALE_CANCELLATION` |

**Tabel modul lain yang ikut berubah**

| Tabel | Perubahan |
|---|---|
| PAYMENT_SCHEDULE (§4.7) | Induk baru PROPERTY_SALE, ditambah `line_type`, `trigger_type`, dan `line_status`. Angsuran penjualan yang batal menjadi `VOID`, tidak dihapus |
| PAYMENT_ENTRY_REFERENCE (§4.7) | Rujukan baru PROPERTY_SALE |
| PAYMENT_TERMS_LINE (§4.3) | `line_type` dan `fixed_amount`, supaya template dapat memuat booking fee bernominal tetap |
| ATTACHMENT (DOC-06 §5.4) | Pemilik lampiran baru: persetujuan proyek, bukti bayar, penjualan, addendum, pembatalan, serta SPK di pemakaian manual RAB (K72) |
| PAYMENT_SCHEDULE, PAYMENT_ENTRY, DOCUMENT_TAX_LINE (§4.7) | `vat_amount`, `tax_invoice_number`, dan jenis dokumen `PAYMENT_ENTRY` untuk PPN uang pembeli (DOC-25 K71) |
| PAYMENT_SCHEDULE (§4.7), OPENING_BALANCE_IMPORT (DOC-06 §5.7) | `opening_paid_amount`, `opening_paid_vat_amount`, dan jenis impor `BUYER` untuk pembeli berjalan (DOC-25 K97) |

Nomor penjualan unit memakai `VOUCHER_TYPE` dan `NUMBERING_SERIES` yang sudah ada. Pengaturan P-01 sampai P-24 disimpan di `SETTING_VALUE`, bukan di tabel sendiri (DOC-25 K74). `SALE_CANCELLATION.refund_due_date` dihitung dari P-18; angka 30 di diagram adalah isian awalnya (DOC-25 K80). Tiga peran akun baru: `UNIT_DEPOSIT`, `UNIT_ADVANCE`, dan `UNIT_CANCELLATION_INCOME`.

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-OPS-026 | Alokasi Payment Entry: tepat satu FK referensi terisi; `0 < allocated_amount ≤ outstanding_amount`; Σ alokasi ≤ `paid_amount` + Σ potongan (PAYMENT_ENTRY_DEDUCTION, DR-OPS-053); referensi PT dan pihak sama; `bank_account_id` milik PT dan project terdaftar sebagai pemakai rekening. | CHECK + lock baris faktur `FOR UPDATE` + ACC-VAL-035/039. |
| DR-OPS-027 | Σ `PAYMENT_TERMS_LINE.invoice_portion` = 100 per template; Σ `PAYMENT_SCHEDULE.payment_amount` = `grand_total` dan Σ `invoice_portion` = 100 per dokumen. Pengecualian (K30): template dengan `fixed_amount`, dan jadwal PROPERTY_SALE yang mengikuti DR-OPS-040. | Validasi service saat simpan. |
| DR-OPS-038 | Satu unit hanya punya satu PROPERTY_SALE berstatus RESERVED, PPJB_SUBMITTED, CONTRACT_SIGNED, atau PAID_OFF. | Unique index parsial pada `property_unit_id`. |
| DR-OPS-039 | `PROPERTY_UNIT.status` mengikuti penjualan aktifnya: RESERVED sampai PPJB ditandatangani, SOLD sesudahnya, AVAILABLE bila EXPIRED atau CANCELLED. Saat daftar unit dimuat, unit yang ditahan atau sudah terjual masuk sebagai HOLD, dan yang sudah diserahkan sebagai SOLD tanpa penjualan (DOC-25 K97). PT dan project penjualan = PT dan project induk unit. | Satu transaksi dengan perubahan status penjualan; FK komposit untuk PT. |
| DR-OPS-040 | Σ `PAYMENT_SCHEDULE.payment_amount` baris ACTIVE = `net_price`; `net_price = price - discount`; setiap baris jadwal unit punya `due_date`. | CHECK untuk harga dan tanggal; validasi service untuk total. |
| DR-OPS-041 | PPJB hanya CONTRACT_SIGNED bila nomor dan tanggalnya terisi serta sudah diperiksa Finance. Perubahan status dan jurnal 2121 ke 2122 terjadi dalam satu transaksi. | CHECK + transaksi posting. |
| DR-OPS-042 | `refund_amount = received_amount - deduction_amount` dan tidak negatif; satu pengajuan batal aktif per penjualan; unit baru dilepas setelah pembatalan disetujui. Penyetuju ditentukan oleh `PROPERTY_SALE.ppjb_signed_at`: kosong = Supervisor Lokasi, terisi = DBO; bukan pengajunya sendiri. | CHECK + unique index parsial + workflow. |
| DR-OPS-043 | `discount > 0` hanya bila `discount_status = APPROVED`, dan nilainya sama dengan `requested_discount`. Diskon yang disetujui punya alasan; penyetujunya ada di WORKFLOW_ACTION_LOG (WFT-11). Baris `is_opening` dikecualikan. Baris KEEP tidak naik menjadi BOOKING selama `discount_status = PENDING`. Harga di bawah `floor_price_snapshot` hanya memunculkan peringatan. Harga di bawah `budget_cost_snapshot` ditolak (DR-OPS-057). | CHECK; urutan booking dan peringatan dari service. |
| DR-OPS-044 | Keep dan booking hanya untuk unit AVAILABLE yang `budget_cost` tipenya terisi (DR-OPS-057). Unit PLANNED menjadi AVAILABLE hanya saat PROJECT_SALES_APPROVAL yang mencakup tahapnya menjadi APPROVED, kecuali unit yang harganya di bawah HPP anggaran: menjadi HOLD (DR-OPS-057); versi baru tidak mengubah status unit lain. Unit HOLD dan SOLD hasil impor tidak ikut dilepas (DOC-25 K97). `stage_project_id` berada di bawah `project_id`. Pengisi `floor_price` atau `budget_cost` bukan penyetuju versi itu. Baris `is_opening` dikecualikan. Harga terendah yang kosong hanya memunculkan peringatan. | Satu transaksi dengan perubahan status persetujuan; validasi service. |
| DR-OPS-045 | `price = cash_price + price_addition` cara bayar yang dipilih; tanpa cara bayar, `price = cash_price`. Cara bayar milik tipe unit yang sama. Harga boleh dihitung ulang selama RESERVED karena pembeli mengganti cara bayar; setelah PPJB diajukan hanya lewat SALE_ADDENDUM. Harga tidak bertambah karena keterlambatan, dan perubahan UNIT_TYPE_PAYMENT_PLAN tidak mengubah penjualan yang sudah ada. Harga terendah yang dibandingkan mengikuti cara bayar; bila kosong, memakai `UNIT_TYPE.floor_price + price_addition` (DOC-25 K89). Bila harga terendah tunainya juga kosong, tidak ada pembanding dan sistem memperingatkan. Baris `is_opening` dikecualikan. | CHECK bahwa `cash_price` terisi bila cara bayar terisi; sisanya validasi service. |
| DR-OPS-046 | Bukti bayar dapat diterima sebelum mutasinya diimpor. `accept_note` wajib bila mutasi rekening itu untuk tanggal bayarnya sudah diimpor tetapi tidak ada yang cocok. Pencocokan setelahnya mengikuti FD-26. | Validasi service. |
| DR-OPS-047 | Unit PLANNED dan tipe yang belum punya unit rilis diubah langsung atau lewat impor Excel. Selebihnya, `PROPERTY_UNIT.price`, `UNIT_TYPE.floor_price`, `UNIT_TYPE.budget_cost`, `UNIT_TYPE.break_even_price`, `price_addition`, dan `floor_price` cara bayar hanya berubah saat UNIT_CHANGE_REQUEST menjadi APPROVED. Pengaju bukan penyetuju, dan persetujuan otomatis untuk pengajuan DBO tidak berlaku. Baris hanya untuk unit, tipe, dan cara bayar di project pengajuan itu. Harga jual di bawah harga terendah hanya memunculkan peringatan. | CHECK satu sasaran per baris; sisanya validasi service. |
| DR-OPS-048 | `PROPERTY_UNIT.price` adalah harga untuk pembeli **berikutnya**. Persetujuan tidak mengubah `cash_price`, `price`, `floor_price_snapshot`, dan `budget_cost_snapshot` pada PROPERTY_SALE yang sudah ada; keep baru setelah masa sebelumnya habis memakai harga terbaru. Bila nilai sekarang sudah berbeda dari `old_amount`, persetujuan ditolak dan pengajuan diperbarui. | Satu transaksi dengan perubahan status pengajuan; baris unit dikunci. |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |
| DR-OPS-056 | `PAYMENT_PROOF.transfer_amount` bila terisi tidak kurang dari `amount`. Membatalkan penerimaan dilakukan dalam satu transaksi: Payment Entry dibalik, `payment_entry_id` dan `verified_by` dikosongkan, status kembali PENDING, dan alasannya masuk jejak audit. `property_sale_id` hanya dapat diganti selama PENDING. Alokasi Payment Entry hanya dapat dipindah antar-penjualan dengan pelanggan, PT, dan project yang sama. | CHECK untuk nilai transfer; validasi service; satu transaksi. |
| DR-OPS-057 | **HPP anggaran.** `UNIT_TYPE.budget_cost` boleh kosong dan berlaku untuk semua cara bayar. Diskon dengan `price − requested_discount` di bawah `budget_cost_snapshot`, dan pengajuan `SELLING_PRICE` atau `RELEASE` yang harga unitnya di bawah `budget_cost`, **ditolak** tanpa jalur persetujuan (OPS-VAL-077); nilai yang sama diterima. **Usulan:** keep dan booking baru pada unit seperti itu, serta addendum yang menurunkan harga ke bawahnya, juga ditolak. Bila `budget_cost` kosong, keep dan booking baru **ditolak** (OPS-VAL-078, K83); status unit tidak berubah, dan `budget_cost` yang sudah ditetapkan tidak dapat dikosongkan. Penetapan dan perubahan `budget_cost` memberi tahu `GROUP_DIRECTOR` angka lama dan barunya. Pengajuan yang sudah dikirim memakai angka saat dikirim. Baris `is_opening` dikecualikan. | CHECK `budget_cost > 0`; sisanya validasi service. |
| DR-OPS-060 | **PPN uang pembeli.** Baris `DOCUMENT_TAX_LINE` untuk `PAYMENT_ENTRY` hanya berjenis PPN dan hanya pada penerimaan. Baris itu dibuat bila PT sudah PKP pada `posting_date`, P-16 menyala, dan `vat_treatment` penjualannya `COLLECTED`. PPN = uang masuk × tarif efektif ÷ (100 + tarif efektif), dibulatkan ke rupiah penuh; `net_amount + tax_amount = paid_amount`. `tax_base_amount` memuat DPP di faktur pajak (K75). `vat_amount` hanya untuk jadwal PROPERTY_SALE. `tax_invoice_number` hanya untuk penerimaan. | CHECK untuk jenis pajak, jenis pembayaran, dan induk jadwal; validasi service untuk hitungannya. |
| DR-OPS-065 | **Ganti nama pembeli** (DOC-25 K86; nama kolom **Usulan**). `buyer_change_reason` terisi hanya untuk `change_type = BUYER`. Selain `CORRECTION`, status tidak dapat menjadi APPROVED sebelum `tax_doc_kind` dan `tax_doc_no` terisi. Selama itu status tetap SUBMITTED, dan `PROPERTY_SALE.customer_id` serta SALE_BUYER belum berubah. `tax_reported_at` baru boleh diisi setelah APPROVED. Uang yang sudah masuk tetap menunjuk PROPERTY_SALE yang sama, jadi tidak ada jurnal. | Empat CHECK di `sale_addendum`; kesesuaian jenis dokumen dengan alasannya diperiksa layanan |
| DR-OPS-066 | **Batal karena pembeli lalai** (DOC-25 K88; nama kolom **Usulan**). `CANCEL_REASON.letter_source` menentukan surat siapa yang dilampirkan. COMPANY hanya boleh untuk alasan yang dipakai setelah PPJB. Untuk alasan itu, `final_warning_date` terisi dan tidak lebih baru dari `letter_date`, serta lampirannya memuat surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirim keduanya. Umur tunggakan dan tenggat peringatan dibandingkan dengan P-19 dan P-20, dan hanya memunculkan peringatan. Catatan tindak lanjut ditulis di `SALE_STAGE_LOG.note` dengan status asal dan tujuan yang sama. | CHECK untuk jenis surat dan urutan tanggal; kelengkapan lampiran dan umur tunggakan diperiksa layanan (OPS-VAL-083, OPS-VAL-084) |
| DR-OPS-067 | **Titik impas** (DOC-25 K89; nama kolom **Usulan**). `UNIT_TYPE.break_even_price` satu angka per tipe untuk semua cara bayar, dan boleh kosong. Harga setelah diskon, tanpa PPN, yang lebih kecil dari `break_even_snapshot` hanya memunculkan peringatan rugi dan tidak ditolak. Harga yang sama dengan titik impas tidak diperingatkan. Nilainya semestinya di antara `budget_cost` dan `floor_price`; bila tidak, atau bila kosong, sistem memperingatkan pengisinya. Pengajuan yang sudah dikirim memakai angka saat dikirim. Baris `is_opening` dikecualikan. | CHECK `break_even_price > 0`; perbandingan dan peringatan dari layanan (OPS-VAL-085, OPS-VAL-086) |
| DR-OPS-068 | **Perpanjangan masa keep dan booking** (DOC-25 K90; nama kolom **Usulan**). Hanya untuk penjualan RESERVED yang `reserved_until`-nya terisi. `reserved_until` baru = batas lama + P-01 (keep) atau P-02 (booking), `extension_count` bertambah satu, dan satu baris SALE_STAGE_LOG tertulis dalam transaksi yang sama. `extension_count` tidak boleh melewati P-21. Saat keep naik ke booking, `reserved_until` dihitung ulang dari P-02 dan `extension_count` kembali 0. Harga tidak berubah. | CHECK `extension_count >= 0` dan nol bila `reserved_until` kosong; batas P-21 dari layanan (OPS-VAL-087) |
| DR-OPS-069 | **Butir periksa PPJB tingkat proyek** (DOC-25 K91; nama kolom **Usulan**). Saat pengajuan PPJB dibuat, butir `check_scope = PROJECT` disalin dari `ppjb_checklist` penjualan terakhir di project yang sama yang butir itu sudah diisi, beserta tanggal dan pemeriksanya. Hasil salinan bertanda "disalin" sampai diperiksa lagi. Butir tingkat pembeli selalu mulai kosong. | CHECK `check_scope` hanya terisi untuk `kind = PPJB_CHECK`; penyalinan oleh layanan |
| DR-OPS-074 | **Pembeli berjalan** (DOC-25 K97; nama kolom **Usulan**). Penjualan `is_opening` lahir dari OPENING_BALANCE_IMPORT berjenis BUYER, satu impor per PT, dalam satu transaksi saat disetujui. Tidak ada voucher. Uang lama disimpan per angsuran: `opening_paid_amount` tanpa PPN dan `opening_paid_vat_amount` untuk PPN-nya, hanya untuk jadwal PROPERTY_SALE, dan tidak melebihi tagihannya. `paid_amount` = keduanya + alokasi Payment Entry, jadi hitung ulang tidak menghilangkan uang lama. Uang masuk penjualan, dasar potongan batal, dan RPT-OPS-24 ikut memuat uang lama. **Sesudah dimuat berlaku seperti penjualan biasa:** saat PPJB ditandatangani, seluruh uangnya, termasuk uang lama, pindah dari 2121 ke 2122. Membatalkan impor membuat penjualannya CANCELLED, jadwalnya VOID, dan unitnya kembali HOLD; ditolak bila sudah ada penerimaan, PPJB baru, addendum, atau pengajuan batal. | CHECK untuk pasangan `is_opening` dan `ob_import_id`, induk jadwal, dan batas nilai; sisanya validasi service. |
| DR-OPS-075 | **Yang disetujui sama dengan yang tersimpan** (DOC-25 K98). Tujuh dokumen beserta barisnya terkunci sejak diajukan: BUDGET_VERSION, UNIT_OPENING_COST, PROJECT_SALES_APPROVAL, UNIT_CHANGE_REQUEST, SALE_ADDENDUM, SALE_CANCELLATION, dan OPENING_BALANCE_IMPORT. Yang tetap boleh berubah hanya kolom alur dan audit, serta: bukti pajak addendum **selama SUBMITTED**, `tax_reported_at`, potongan pembatalan **selama APPROVED** (Finance proyek menetapkannya setelah DBO menyetujui, R-47.2) beserta voucher dan Payment Entry pengembaliannya, voucher hasil impor, dan dokumen hasil di OPENING_PARTY_LINE. Koreksi: ditolak dulu (REJECTED), kembali ke DRAFT, lalu diajukan ulang; yang sudah APPROVED dikoreksi lewat versi atau pengajuan baru, kecuali UNIT_OPENING_COST (DR-OPS-051). Impor saldo awal terkunci sejak PENDING_APPROVAL, dan setelah POSTED hanya dapat menjadi REVERSED. Status disetujui dan sesudahnya wajib punya `workflow_instance_id`, supaya penyetujunya selalu dapat dilihat. PROPERTY_SALE tidak termasuk, karena tahapnya terus berjalan; harganya dijaga layanan. | Trigger `tg_draft_guard` dan `tg_opening_guard`, serta CHECK `riwayat`. Kecocokan riwayat dengan dokumennya diperiksa layanan. |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4.9, §4.7, dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
