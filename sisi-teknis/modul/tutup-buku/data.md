# Data: Saldo awal dan tutup buku (M7)

Modul ini membuat tabel checklist, hasil tutup periode, riwayat status periode, dan impor saldo awal, termasuk saldo awal rinci per pihak dan biaya awal unit. `FISCAL_YEAR` dan `ACCOUNTING_PERIOD` sudah dibuat di [fondasi](../fondasi/data.md); jurnal saldo awal masuk ke tabel [voucher](../voucher/data.md). Kolom yang masih kurang dicatat di [terbuka 13 dan 16](terbuka.md#4-yang-belum-ada-di-dokumen).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Tutup buku

```mermaid
erDiagram
    FISCAL_YEAR {
        uuid fiscal_year_id PK
        uuid company_id FK
        string code UK "unik per Company, mis. 2026 atau 2026-2027"
        date start_date
        date end_date
        string status "OPEN|CLOSED"
        timestamptz closed_at "terisi saat CLOSED (DR-035)"
        uuid closed_by FK
    }
    ACCOUNTING_PERIOD {
        uuid period_id PK
        uuid company_id FK
        uuid fiscal_year_id FK
        string period_code UK "mis. 2026-11"
        date start_date
        date end_date
        string status "OPEN|CLOSED"
        timestamptz closed_at
        uuid closed_by FK
    }
    PERIOD_STATUS_EVENT {
        uuid period_status_event_id PK
        uuid period_id FK
        string from_status
        string to_status
        uuid actor_id FK
        text reason "wajib untuk reopen"
        uuid close_run_id FK
        timestamptz occurred_at
        string correlation_id
    }
    CLOSE_CHECKLIST_TEMPLATE {
        uuid close_checklist_template_id PK
        uuid company_id FK
        string name
        string status
    }
    CLOSE_CHECKLIST_ITEM {
        uuid close_checklist_item_id PK
        uuid close_checklist_template_id FK
        string code
        string description
        string check_type "AUTOMATED|MANUAL"
        boolean is_blocking
        int sort_order
    }
    PERIOD_CLOSE_RUN {
        uuid close_run_id PK
        uuid period_id FK
        uuid close_checklist_template_id FK
        uuid started_by FK
        string status "IN_PROGRESS|READY|BLOCKED|COMPLETED|ABORTED"
        timestamptz started_at
        timestamptz completed_at
    }
    PERIOD_CLOSE_RESULT {
        uuid result_id PK
        uuid close_run_id FK
        uuid close_checklist_item_id FK
        string result "PASS|FAIL|ACCEPTED_EXCEPTION"
        text note
        uuid reviewed_by FK
        timestamptz reviewed_at
    }
    FISCAL_YEAR ||--|{ ACCOUNTING_PERIOD : terdiri
    ACCOUNTING_PERIOD ||--o{ PERIOD_STATUS_EVENT : "riwayat status"
    CLOSE_CHECKLIST_TEMPLATE ||--|{ CLOSE_CHECKLIST_ITEM : berisi
    ACCOUNTING_PERIOD ||--o{ PERIOD_CLOSE_RUN : "pre-close"
    CLOSE_CHECKLIST_TEMPLATE ||--o{ PERIOD_CLOSE_RUN : dipakai
    PERIOD_CLOSE_RUN ||--|{ PERIOD_CLOSE_RESULT : menghasilkan
    CLOSE_CHECKLIST_ITEM ||--o{ PERIOD_CLOSE_RESULT : dinilai
    PERIOD_CLOSE_RUN |o--o{ PERIOD_STATUS_EVENT : "dasar close"
```

Tutup tahun (DOC-25 K78) tidak menambah tabel. Statusnya di `FISCAL_YEAR`, dan jurnalnya `VOUCHER` tipe CLOSING dengan baris GL bertanda `is_closing` ([voucher](../voucher/data.md)).

## Saldo awal

```mermaid
erDiagram
    OPENING_BALANCE_IMPORT {
        uuid ob_import_id PK
        uuid company_id FK
        uuid source_attachment_id FK
        string import_kind "GL|PARTY|BUYER; PARTY = rinci per pihak (DOC-20 §4.7B), BUYER = pembeli unit berjalan (K97)"
        string variance_reason "alasan bila berbeda dari buku lama"
        string additional_reason "alasan impor kedua dan seterusnya (R-13.4)"
        string content_hash "sidik isi baris, bukan berkas (K57)"
        date as_of_date
        uuid period_id FK
        string status "UPLOADED|VALIDATED|INVALID|PENDING_APPROVAL|APPROVED|POSTED|REJECTED|REVERSED"
        int line_count
        int error_count
        decimal total_debit
        decimal total_credit
        uuid voucher_id FK "voucher OPENING hasil posting"
        uuid created_by FK "penyetuju ada di WORKFLOW_ACTION_LOG"
    }
    OPENING_BALANCE_IMPORT_LINE {
        uuid ob_line_id PK
        uuid ob_import_id FK
        int row_no
        string account_code_raw
        uuid account_id FK
        string cost_center_code_raw
        uuid cost_center_id FK
        uuid dim_fieldname FK "kolom dinamis per dimensi"
        decimal debit
        decimal credit
        string overlap_reason "alasan bila akun dan project sudah berisi (K57)"
        string validation_status "VALID|INVALID"
        text validation_errors
    }
    OPENING_BALANCE_IMPORT ||--|{ OPENING_BALANCE_IMPORT_LINE : berisi
```

## Saldo awal rinci dan biaya awal unit

Dari [DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 (DOC-25 K46, K49, K63). Pembeli unit berjalan (`import_kind` = BUYER) langsung membentuk `PROPERTY_SALE` dan `PAYMENT_SCHEDULE`, tanpa tabel baris sendiri (DR-OPS-074).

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
    OPENING_BALANCE_IMPORT ||--o{ OPENING_PARTY_LINE : "rinci per pihak"
```

## Hubungan ke tabel modul lain

| Tabel | Modul | Terhubung ke |
|---|---|---|
| `COMPANY` | [fondasi](../fondasi/data.md) | `FISCAL_YEAR`, `CLOSE_CHECKLIST_TEMPLATE`, `OPENING_PARTY_LINE`, `UNIT_OPENING_COST` |
| `CUSTOMER`, `SUPPLIER` | [master-data](../master-data/data.md) | `OPENING_PARTY_LINE` |
| `SALES_INVOICE`, `PURCHASE_INVOICE`, `PAYMENT_ENTRY` | [faktur-pembayaran](../faktur-pembayaran/data.md) | `OPENING_PARTY_LINE` (dokumen hasil) |
| `ORG_UNIT` | [organisasi](../organisasi/data.md) | `OPENING_PARTY_LINE`, `UNIT_OPENING_COST` |
| `PROPERTY_UNIT`, `PROPERTY_SALE` | [penjualan-unit](../penjualan-unit/data.md) | `UNIT_OPENING_COST`, `OPENING_BALANCE_IMPORT` (pembeli berjalan) |
| `GL_ENTRY` | [voucher](../voucher/data.md) | `ACCOUNTING_PERIOD` |
| `ACCOUNT_BALANCE` | [voucher](../voucher/data.md) | `ACCOUNTING_PERIOD` |
| `VOUCHER` | [voucher](../voucher/data.md) | `OPENING_BALANCE_IMPORT` |
| `ATTACHMENT` | [voucher](../voucher/data.md) | `OPENING_BALANCE_IMPORT` |

## Constraint wajib

| Kode | Aturan | Penegakan |
|---|---|---|
| DR-008 | `posting_date` berada di ACCOUNTING_PERIOD `OPEN` milik Company yang sama. Satu pengecualian: voucher CLOSING boleh masuk ke periode terakhir yang sudah CLOSED selama FISCAL_YEAR-nya masih `OPEN` (DR-035). | Lock baris periode saat posting agar tidak bertabrakan dengan close. |
| DR-OPS-019 | Persediaan perpetual: per PT per akun persediaan per project, Σ `stock_value_difference` SLE (gudang dengan `stock_account_id` tersebut, `project_id` sama) = saldo GL akun itu pada project tersebut, setelah repost selesai. | Butir checklist tutup periode otomatis (CLOSE_CHECKLIST_ITEM `AUTOMATED`); selisih hanya peringatan, tidak menahan (17 Des 2026, DOC-25 K11). |
| DR-035 | **Jurnal penutup tahun** (struktur **Usulan**). Voucher tipe CLOSING, origin SYSTEM, bertanggal hari terakhir tahun buku. Isinya menolkan saldo akun INCOME dan EXPENSE satu `fiscal_year_id` per akun, Cost Center, dan project, dengan lawan akun peran RETAINED_EARNINGS pada project yang sama. Baris GL-nya bertanda `is_closing` dan dijumlahkan di `closing_debit` dan `closing_credit`, terpisah dari mutasi biasa. Satu tahun boleh memiliki lebih dari satu jurnal penutup; yang berikutnya hanya memuat sisa saldo. | CHECK: FISCAL_YEAR CLOSED wajib berisi `closed_at` dan `closed_by`; baris `is_closing` tidak boleh berupa reversal; `closing_debit` dan `closing_credit` tidak negatif. Sisanya service: baris FISCAL_YEAR dikunci, saldo dihitung ulang saat posting (ACC-VAL-049), dan akun nonaktif, penugasan project yang berakhir, serta dimensi lain yang wajib tidak diperiksa, karena jurnal ini menyalin saldo yang sudah ada. |
| DR-OPS-037 | `posting_date` dokumen yang membentuk GL berada di ACCOUNTING_PERIOD `OPEN` PT dokumen saat submit, cancel, dan repost; dokumen non-GL bebas tanggal. | Lock periode saat posting (DR-008). |
| DR-OPS-051 | UNIT_OPENING_COST: UK `(company_id, project_id, property_unit_id)` dengan NULLS NOT DISTINCT, karena satu project dapat dipakai beberapa PT (DOC-25 K84). Unit milik PT dan project yang sama. Σ biaya baris per project dan PT dibandingkan dengan saldo awal 146x; bila berbeda, `variance_reason` wajib sebelum diajukan dan tidak memblokir. Isinya terkunci sejak diajukan (DR-OPS-075); koreksi sebelum cut-over ditutup lewat pembukaan kembali oleh penyetuju: APPROVED → REJECTED → DRAFT (DOC-25 K98). | UK + validasi service. |
| DR-OPS-054 | OPENING_PARTY_LINE: tepat satu pihak terisi sesuai `balance_kind`; `outstanding_amount` lebih dari 0; `tax_in_outstanding` < `outstanding_amount`. Kecuali `is_summary`: `original_no`, `original_date`, dan `due_date` wajib, dan `outstanding_amount` ≤ `original_amount`. CHECK ini hanya berlaku untuk baris VALID, supaya baris yang salah tetap terlihat di pratinjau. Dokumen hasil sesuai `balance_kind`; EMPLOYEE menjadi PURCHASE_INVOICE dengan `paid_by_employee` dan `payee_user_id`, tanpa pemasok. Dokumen `is_opening` tidak membentuk SLE dan DOCUMENT_TAX_LINE, tidak merujuk DN, PR, atau PO, dan bertanggal CFG-M01. Semua dokumen satu impor terbentuk dalam satu transaksi. | CHECK + validasi service. |
| DR-OPS-055 | Dokumen ber-workflow (DOC-24 §10.1) punya kolom `workflow_state` (kode state) dan `workflow_instance_id`. Kolom status persetujuan (`status`, `approval_status`, `discount_status`) hanya diubah layanan domain saat transisi workflow dijalankan, dalam transaksi yang sama. Penyetuju, waktu, dan alasan keputusan dibaca dari WORKFLOW_ACTION_LOG (DOC-06 §5.4A), tidak disalin ke dokumen. `workflow_instance_id` menunjuk instance terakhir. PROPERTY_SALE dapat punya dua (diskon dan PPJB); yang lama dicari lewat `document_type` dan `document_id`. Untuk UNIT_OPENING_COST, satu pengajuan mencakup seluruh baris satu project **di satu PT** (DOC-25 K84), disetujui Finance Controller, dan semua barisnya menunjuk instance yang sama (**Usulan**). | FK komposit ke WORKFLOW_INSTANCE + validasi service; satu transaksi. |
| DR-OPS-058 | **Saldo awal tidak dimuat dua kali.** Kunci unik parsial untuk baris `is_opening` yang bukan CANCELLED dan bukan `is_opening_summary`: PURCHASE_INVOICE `(company_id, supplier_id, project_id, account_id, bill_no)` dan SALES_INVOICE `(company_id, customer_id, project_id, original_invoice_no)`. `account_id` ikut supaya sisa utang dan retensi dari satu faktur tidak dianggap ganda. Nomor dibandingkan tanpa spasi dan tanpa membedakan huruf besar. Kolom pembentuk kunci wajib terisi di baris itu (kecuali pemasok pada utang karyawan), karena nilai kosong tidak tertangkap kunci unik. Utang karyawan dan uang muka vendor diperiksa di service dengan pihak, project, akun, dan `original_no`. PURCHASE_INVOICE baru ditolak bila `bill_no`-nya sudah ada di saldo awal pemasok yang sama. Membatalkan impor membatalkan semua dokumen hasilnya dalam satu transaksi, dan ditolak bila ada yang sudah dialokasikan. | UK parsial + validasi service. |
| DR-OPS-059 | **Faktur lama yang dicicil.** `installment_no` hanya untuk RECEIVABLE dan PAYABLE. Baris dengan jenis saldo, pihak, `original_no`, dan project yang sama dalam satu impor membentuk satu SALES_INVOICE atau PURCHASE_INVOICE. Bila lebih dari satu baris, `installment_no` wajib dan unik (kunci unik per impor, jenis saldo, pihak, project, nomor faktur, dan angsuran), `original_date`, `original_amount`, dan `contract_no` sama, dan Σ `outstanding_amount` ≤ `original_amount`. Setiap baris menjadi satu PAYMENT_SCHEDULE: `payment_amount` = `outstanding_amount`, `line_no` = `installment_no` (1 bila kosong). `invoice_portion` dihitung dari total sisa, sehingga DR-OPS-027 tetap berlaku. Kunci faktur di DR-OPS-058 tidak berubah. | UK parsial + validasi service. |
| DR-OPS-074 | **Pembeli berjalan** (DOC-25 K97; nama kolom **Usulan**). Penjualan `is_opening` lahir dari OPENING_BALANCE_IMPORT berjenis BUYER, satu impor per PT, dalam satu transaksi saat disetujui. Tidak ada voucher. Uang lama disimpan per angsuran: `opening_paid_amount` tanpa PPN dan `opening_paid_vat_amount` untuk PPN-nya, hanya untuk jadwal PROPERTY_SALE, dan tidak melebihi tagihannya. `paid_amount` = keduanya + alokasi Payment Entry, jadi hitung ulang tidak menghilangkan uang lama. Uang masuk penjualan, dasar potongan batal, dan RPT-OPS-24 ikut memuat uang lama. **Sesudah dimuat berlaku seperti penjualan biasa:** saat PPJB ditandatangani, seluruh uangnya, termasuk uang lama, pindah dari 2121 ke 2122. Membatalkan impor membuat penjualannya CANCELLED, jadwalnya VOID, dan unitnya kembali HOLD; ditolak bila sudah ada penerimaan, PPJB baru, addendum, atau pengajuan batal. | CHECK untuk pasangan `is_opening` dan `ob_import_id`, induk jadwal, dan batas nilai; sisanya validasi service. |
| DR-OPS-075 | **Yang disetujui sama dengan yang tersimpan** (DOC-25 K98). Tujuh dokumen beserta barisnya terkunci sejak diajukan: BUDGET_VERSION, UNIT_OPENING_COST, PROJECT_SALES_APPROVAL, UNIT_CHANGE_REQUEST, SALE_ADDENDUM, SALE_CANCELLATION, dan OPENING_BALANCE_IMPORT. Yang tetap boleh berubah hanya kolom alur dan audit, serta: bukti pajak addendum **selama SUBMITTED**, `tax_reported_at`, potongan pembatalan **selama APPROVED** (Finance proyek menetapkannya setelah DBO menyetujui, R-47.2) beserta voucher dan Payment Entry pengembaliannya, voucher hasil impor, dan dokumen hasil di OPENING_PARTY_LINE. Koreksi: ditolak dulu (REJECTED), kembali ke DRAFT, lalu diajukan ulang; yang sudah APPROVED dikoreksi lewat versi atau pengajuan baru, kecuali UNIT_OPENING_COST (DR-OPS-051). Impor saldo awal terkunci sejak PENDING_APPROVAL, dan setelah POSTED hanya dapat menjadi REVERSED. Status disetujui dan sesudahnya wajib punya `workflow_instance_id`, supaya penyetujunya selalu dapat dilihat. PROPERTY_SALE tidak termasuk, karena tahapnya terus berjalan; harganya dijaga layanan. | Trigger `tg_draft_guard` dan `tg_opening_guard`, serta CHECK `riwayat`. Kecocokan riwayat dengan dokumennya diperiksa layanan. |

## Sumber

[DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5 dan §10, serta [DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
