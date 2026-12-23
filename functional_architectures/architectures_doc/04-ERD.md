# ERD · Model data dan integritas

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Model logis** · ADR-001 wajib. Struktur organisasi mengikuti keputusan DOC-13. Model rinci DOC-06/20 masih draf. DOC-24 dan 76 tambahan PM berstatus usulan.

[ADR-001](../../DOC/ADR-001_Database-per-Tenant.md) memisahkan kendali platform dari transaksi. Setiap grup tenant memiliki database operasional PostgreSQL tersendiri dengan skema `erp`. `TENANT_DATABASE` menggambarkan batas itu. Satu grup dapat memuat beberapa PT. Tidak ada FK lintas database atau tambahan `tenant_id` pada setiap tabel bisnis.

**Cara membaca** · Garis pada diagram menunjukkan hubungan bisnis yang dipilih. Bentuk `||` berarti tepat satu, `o|` nol atau satu, `o{` nol atau banyak dan `|{` satu atau banyak. Kardinalitas baris berlaku untuk dokumen lengkap. Referensi sumber yang opsional menjadi wajib pada jalur yang memerlukannya. Periksa kolom FK pada kamus sebelum membuat migrasi, khususnya untuk agregasi saldo dan referensi polimorfik.

[Kendali](#kendali-platform) · [Organisasi](#organisasi-dan-akses) · [Jurnal](#posting-dan-pembalikan) · [Beli](#pengadaan) · [Jual](#penjualan) · [Stok](#persediaan) · [Kas](#pelunasan-dan-bank) · [Persetujuan](#persetujuan) · [Perluasan](#perluasan-pm) · [Kamus DOC](#kamus-kunci) · [Kamus PM](#kamus-usulan-pm)

## Kendali platform

`erp_master.TENANT_DOMAINS` mengaitkan **nama domain web** yang tervalidasi dengan tenant. Misalnya, `usaha.example` dan `portal.usaha.example` dapat menuju grup yang sama. Nama domain membantu memilih konteks awal. Layanan tetap memeriksa identitas dan keanggotaan. Hanya resolver yang boleh mengambil rute koneksi.

```mermaid
erDiagram
    TENANTS ||--o{ TENANT_DOMAINS : "memetakan nama web"
    TENANTS ||--o| TENANT_DB_ROUTES : "rute primer"
    TENANTS ||--o{ PROVISIONING_AND_MIGRATION_LOGS : "riwayat operasi"
    TENANTS {
        uuid tenant_id PK
        varchar tenant_code UK
        varchar tenant_name
        varchar status
        varchar schema_version
        varchar migration_status
        varchar default_locale
        timestamptz created_at
        timestamptz updated_at
    }
    TENANT_DOMAINS {
        uuid domain_id PK
        uuid tenant_id FK
        varchar domain_name UK
        boolean is_primary
    }
    TENANT_DB_ROUTES {
        uuid route_id PK
        uuid tenant_id FK
        varchar db_host
        int db_port
        varchar db_name UK
        varchar db_user
        varchar secret_ref
        int pool_max_size
        boolean is_primary
    }
    PROVISIONING_AND_MIGRATION_LOGS {
        uuid log_id PK
        uuid tenant_id FK
        varchar operation_type
        varchar target_version
        varchar status
        text error_detail
        timestamptz executed_at
    }
```

Normalisasikan `domain_name` sebelum uji unik. Indeks unik bersyarat pada `tenant_id` untuk `is_primary` membatasi setiap jenis pemetaan ke paling banyak satu primer. Periksa juga keberadaan satu domain utama jika domain tersedia. Saat provisioning, rute boleh belum tersedia. Aktivasi memerlukan tepat satu rute primer. Batasi port ke 1–65535 dan ukuran pool ke bilangan positif. Simpan rujukan rahasia. Sanitasi rincian kegagalan.

```mermaid
erDiagram
    TENANTS ||--o{ SUPPORT_ACCESS_SESSION : "mengizinkan"
    PLATFORM_ADMIN ||--o{ SUPPORT_ACCESS_SESSION : "mengajukan"
    SUPPORT_ACCESS_SESSION |o--o{ PLATFORM_AUDIT_EVENT : "sesi terkait"
    TENANTS |o--o{ PLATFORM_AUDIT_EVENT : "konteks"
```

Kaitkan audit dukungan dengan `AUDIT_EVENT` di tenant melalui korelasi layanan. Izin dukungan berakhir jika dicabut atau kedaluwarsa. Versi katalog global dipublikasikan dengan checksum. `LOCAL_CATALOG_VERSION` menunjukkan versi yang telah diterapkan di tenant.

## Organisasi dan akses

```mermaid
erDiagram
    ORG_UNIT |o--o{ ORG_UNIT : "induk"
    ORG_UNIT ||--o{ ORG_UNIT_PARENT_HISTORY : "periode struktur"
    ORG_UNIT ||--o{ PT_PROJECT_ASSIGNMENT : "project"
    COMPANY ||--o{ PT_PROJECT_ASSIGNMENT : "PT"
    ORG_UNIT |o--o{ USER_ROLE_ASSIGNMENT : "lingkup"
    COMPANY |o--o{ USER_ROLE_ASSIGNMENT : "batas PT"
    APP_USER ||--o{ USER_ROLE_ASSIGNMENT : "menerima"
    ROLE ||--o{ USER_ROLE_ASSIGNMENT : "memberi peran"
    ROLE ||--o{ ROLE_PERMISSION : "memuat"
    PERMISSION ||--o{ ROLE_PERMISSION : "aksi"
```

- Ikuti ORG → BU → project → subproject. Dua tingkat terakhir menggunakan tipe PROJECT. DBO adalah peran. Cegah siklus dan periksa histori induk untuk tanggal laporan.
- `APP_USER.identity_ref` memetakan identitas eksternal. Hitung lingkup dari peran aktif, PT, unit beserta turunan yang diizinkan dan pembatasan objek. Hak baca tidak memberikan hak posting.
- Saat posting, cocokkan PT dengan project efektif pada tanggal transaksi. Pada `VOUCHER_LINE` dan `GL_ENTRY` nama kolomnya `project`. Turunkan BU dari hierarki. Perubahan induk tidak menulis ulang histori jurnal.
- `ITEM` dapat dipakai bersama sesuai pembatasan master. Gudang dan akun posting memiliki PT pemilik. Periksa pasangan PT dan ID lokal, termasuk referensi header ke detail, melalui kunci komposit yang sesuai.

## Posting dan pembalikan

```mermaid
erDiagram
    COMPANY ||--o{ ACCOUNT : "memiliki"
    COMPANY ||--o{ ACCOUNTING_PERIOD : "menetapkan"
    ACCOUNTING_PERIOD ||--o{ VOUCHER : "periode buku"
    VOUCHER ||--|{ VOUCHER_LINE : "berisi"
    ACCOUNT ||--o{ VOUCHER_LINE : "akun posting"
    VOUCHER |o--o| POSTING_BATCH : "sekali"
    POSTING_BATCH ||--|{ GL_ENTRY : "menghasilkan"
    VOUCHER_LINE ||--o{ GL_ENTRY : "asal"
    GL_ENTRY |o--o| GL_ENTRY : "membalik"
```

Nomor dokumen mengikuti seri dan bucket. Periksa periode terbuka, dimensi, akun yang dapat diposting, persetujuan dan keseimbangan debit–kredit. Simpan batch, jurnal, audit dan efek sumber dalam transaksi yang sama. Kunci unik voucher dan idempotensi mencegah posting ulang. Koreksi menyimpan tautan ke voucher sebelumnya dan jurnal pembalik. Hitung ulang saldo dari fakta dan bandingkan dengan `ACCOUNT_BALANCE`.

Gunakan `decimal(24,6)` untuk nominal, nilai stok dan kuantitas. Gunakan `decimal(24,9)` untuk kurs, faktor UOM dan tarif valuasi. Lakukan konversi `Minor` di batas API menurut mata uang. Pembulatan akhir mengikuti kebijakan PT. Rekonsiliasi nilai buku tanpa floating point.

## Pengadaan

```mermaid
erDiagram
    MATERIAL_REQUEST ||--|{ MATERIAL_REQUEST_ITEM : "kebutuhan"
    MATERIAL_REQUEST_ITEM |o--o{ SUPPLIER_QUOTATION_ITEM : "ditawarkan"
    SUPPLIER_QUOTATION ||--|{ SUPPLIER_QUOTATION_ITEM : "rincian"
    MATERIAL_REQUEST_ITEM |o--o{ PURCHASE_ORDER_ITEM : "dipesan"
    SUPPLIER_QUOTATION_ITEM |o--o{ PURCHASE_ORDER_ITEM : "dipilih"
    PURCHASE_ORDER ||--|{ PURCHASE_ORDER_ITEM : "rincian"
    PURCHASE_ORDER_ITEM |o--o{ PURCHASE_RECEIPT_ITEM : "diterima"
    PURCHASE_RECEIPT ||--|{ PURCHASE_RECEIPT_ITEM : "rincian"
    PURCHASE_RECEIPT_ITEM |o--o{ PURCHASE_INVOICE_ITEM : "ditagih"
    PURCHASE_ORDER_ITEM |o--o{ PURCHASE_INVOICE_ITEM : "acuan harga"
    PURCHASE_INVOICE ||--|{ PURCHASE_INVOICE_ITEM : "rincian"
```

Kunci baris PO sebelum menghitung kuantitas tersisa dalam UOM stok. Jika PO berisi 10 dan PR menerima 6, maka sisa 4 melekat pada baris PO tersebut. Dua tagihan atas penerimaan yang sama tidak boleh bersama-sama melampaui kuantitas yang layak ditagih. Tautkan retur ke baris asli. Pada pembelian langsung yang memperbarui stok, cegah posting PR kedua untuk peristiwa yang sama.

## Penjualan

```mermaid
erDiagram
    QUOTATION ||--|{ QUOTATION_ITEM : "rincian"
    QUOTATION_ITEM |o--o{ SALES_ORDER_ITEM : "disepakati"
    SALES_ORDER ||--|{ SALES_ORDER_ITEM : "dipesan"
    SALES_ORDER_ITEM |o--o{ DELIVERY_NOTE_ITEM : "dipenuhi"
    DELIVERY_NOTE ||--|{ DELIVERY_NOTE_ITEM : "dikirim"
    DELIVERY_NOTE_ITEM |o--o{ SALES_INVOICE_ITEM : "ditagih"
    SALES_ORDER_ITEM |o--o{ SALES_INVOICE_ITEM : "asal pesanan"
    SALES_INVOICE ||--|{ SALES_INVOICE_ITEM : "rincian"
```

Telusuri kuantitas pesanan, pengiriman, retur dan tagihan di tingkat baris. Penjualan jasa mengikuti bukti penyelesaian. Pada alur antar-PT satu grup, hubungkan pengiriman dengan penerimaan dan invoice jual dengan invoice beli melalui pasangan seimbang di database yang sama. Periksa kedua scope dan batalkan seluruh pasangan bila satu sisi gagal.

## Persediaan

```mermaid
erDiagram
    ITEM ||--o{ ITEM_UOM : "satuan"
    UOM ||--o{ ITEM_UOM : "konversi item"
    ITEM ||--o{ STOCK_LEDGER_ENTRY : "pergerakan"
    WAREHOUSE ||--o{ STOCK_LEDGER_ENTRY : "lokasi"
    STOCK_LEDGER_ENTRY }o--|| STOCK_BALANCE : "agregasi"
    STOCK_LEDGER_ENTRY |o--o| STOCK_VALUATION_LAYER : "lapisan FIFO"
    STOCK_LEDGER_ENTRY |o--o| STOCK_LEDGER_ENTRY : "pembalikan"
```

Kunci saldo secara konsisten menurut PT, item, gudang dan project. Periksa lot dan serial bila diwajibkan. Rekonsiliasi saldo kuantitas dan nilai dengan mutasi bertanda. Penyesuaian opname membuat mutasi selisih. Catat permintaan hitung ulang valuasi untuk perubahan historis sesuai kebijakan periode. Bedakan pergerakan stok dari reservasi yang hanya mengurangi ketersediaan.

## Pelunasan dan bank

```mermaid
erDiagram
    PAYMENT_ENTRY ||--o{ PAYMENT_ENTRY_REFERENCE : "alokasi"
    SALES_INVOICE |o--o{ PAYMENT_ENTRY_REFERENCE : "piutang"
    PURCHASE_INVOICE |o--o{ PAYMENT_ENTRY_REFERENCE : "utang"
    PAYMENT_SCHEDULE |o--o{ PAYMENT_ENTRY_REFERENCE : "termin"
    PAYMENT_ENTRY |o--o| VOUCHER : "posting"
    VOUCHER ||--o{ GL_ENTRY : "jejak buku"
    GL_ENTRY ||--o{ BANK_RECON_MATCH : "dicocokkan"
    BANK_STATEMENT_LINE ||--o{ BANK_RECON_MATCH : "mutasi"
    BANK_STATEMENT ||--|{ BANK_STATEMENT_LINE : "rincian"
```

Kunci outstanding sebelum alokasi. Cocokkan pihak, mata uang dan PT. DP dapat merujuk pesanan. Simpan sisa belum teralokasi sesuai kebijakan. Gunakan jumlah yang dicocokkan untuk rekonsiliasi parsial dan cegah pemakaian ganda baris rekening koran. Pisahkan petugas penyusun dari penandatangan rekonsiliasi bank.

## Persetujuan

```mermaid
erDiagram
    VOUCHER ||--o{ APPROVAL_REQUEST : "diajukan"
    APPROVAL_RULE |o--o{ APPROVAL_REQUEST : "menentukan tahap"
    APPROVAL_REQUEST ||--o{ APPROVAL_ACTION : "keputusan"
    APP_USER ||--o{ APPROVAL_ACTION : "memutuskan"
    APP_USER ||--o{ DOCUMENT_APPROVAL : "operasional"
```

FD-09 menjadi acuan untuk voucher. `DOCUMENT_APPROVAL` menangani dokumen operasional melalui referensi yang divalidasi pemilik dokumen. Evaluasi ulang hak, pemisahan tugas, versi dan status sebelum menerima keputusan.

### Usulan pengganti DOC-24

```mermaid
erDiagram
    WORKFLOW ||--|{ WORKFLOW_STATE : "status"
    WORKFLOW ||--o{ WORKFLOW_TRANSITION : "aturan"
    WORKFLOW_STATE ||--o{ WORKFLOW_TRANSITION : "asal atau tujuan"
    WORKFLOW ||--o{ WORKFLOW_INSTANCE : "versi terikat"
    WORKFLOW_INSTANCE ||--o{ WORKFLOW_TASK : "antrean"
    WORKFLOW_INSTANCE ||--o{ WORKFLOW_ACTION_LOG : "riwayat"
    WORKFLOW_TRANSITION |o--o{ WORKFLOW_ACTION_LOG : "langkah"
```

Aktivasi menunggu persetujuan per jenis dokumen. Ikat instance ke versi terbit, validasi delegasi dan simpan peran serta aktor aktual. Gunakan satu mesin untuk satu dokumen. Tentukan nasib permintaan berjalan sebelum migrasi. Uji pembandingan keputusan tanpa menggandakan efek.

## Perluasan PM

Semua perluasan pada bagian ini berstatus **usulan**. Entitas DOC yang muncul kembali menjadi titik hubungan dengan rancangan dasar. Lihat kamus di bawah untuk kolom dan batas unik. Tinjau jumlah tabel fisik bersama pemilik proses sebelum persetujuan DDL.

### Transit dan biaya perolehan

```mermaid
erDiagram
    STOCK_TRANSFER ||--|{ STOCK_TRANSFER_ITEM : "dikirim"
    STOCK_TRANSFER_ITEM ||--o{ STOCK_TRANSFER_RECEIPT : "diterima per tahap"
    STOCK_ENTRY_ITEM |o--o| STOCK_TRANSFER_RECEIPT : "mutasi tujuan"
    STOCK_ENTRY_ITEM |o--o{ STOCK_TRANSFER_ITEM : "mutasi asal"
```

Pastikan asal, transit dan tujuan berbeda dan milik satu PT. Kunci baris kirim saat menerima. Hitung sisa dalam perjalanan dari kuantitas dikirim dikurangi penerimaan dan kerusakan disetujui. Tolak hasil negatif dan tutup hanya sesudah selisih diselesaikan.

```mermaid
erDiagram
    LANDED_COST_VOUCHER ||--|{ LANDED_COST_CHARGE : "biaya"
    PURCHASE_INVOICE_ITEM |o--o{ LANDED_COST_CHARGE : "bukti"
    LANDED_COST_CHARGE ||--|{ LANDED_COST_ALLOCATION : "disalurkan"
    PURCHASE_RECEIPT_ITEM ||--o{ LANDED_COST_ALLOCATION : "penerima"
```

Kunci sisa bukti dan periksa versi pratinjau. Jumlah alokasi ke stok, HPP dan WIP harus sama dengan biaya yang diakui. Jangan mengalokasikan lagi nominal yang sudah dikapitalisasi.

### Kasir dan pembayaran

```mermaid
erDiagram
    OUTLET ||--o{ POS_REGISTER : "perangkat"
    POS_REGISTER ||--o{ POS_SHIFT : "sesi kasir"
    POS_SHIFT ||--o{ POS_CART : "keranjang"
    POS_CART ||--o| POS_ORDER : "checkout"
    POS_ORDER ||--|{ POS_ORDER_ITEM : "produk"
    POS_ORDER ||--o{ POS_TENDER : "cara bayar"
    PAYMENT_ENTRY |o--o{ POS_TENDER : "pelunasan"
    SALES_INVOICE |o--o{ POS_ORDER : "tagihan"
```

Satu shift terbuka per register dan satu checkout per keranjang. Pertahankan harga dan pajak saat checkout. Pisahkan nilai tunai, kembalian, pembayaran nontunai dan sisa piutang. Hubungkan piutang dengan pelanggan teridentifikasi.

### Kliring dan pencairan

```mermaid
erDiagram
    PROVIDER_ACCOUNT ||--o{ CLEARING_PAYMENT : "transaksi"
    PROVIDER_ACCOUNT ||--o{ SETTLEMENT : "rekap"
    CLEARING_PAYMENT |o--o{ SETTLEMENT_LINE : "rekonsiliasi"
    SETTLEMENT ||--o{ SETTLEMENT_LINE : "rincian"
    SETTLEMENT ||--o{ PAYOUT_ALLOCATION : "sumber saldo"
    PAYOUT_ACCOUNT ||--o{ PAYOUT : "tujuan terverifikasi"
    PAYOUT ||--o{ PAYOUT_ALLOCATION : "menggunakan saldo"
    PAYOUT ||--o{ PAYOUT_EVENT : "status penyedia"
```

Bandingkan bruto dikurangi biaya, pengembalian dan penahanan, lalu tambahkan koreksi bertanda. Tahan selisih sebelum pencairan. Periksa versi rekening dan alokasi saldo di bawah kunci. Bila penyedia belum memberi hasil pasti, baca status permintaan semula sebelum mencoba kembali.

### Produksi

```mermaid
erDiagram
    BOM_VERSION ||--|{ BOM_ITEM : "kebutuhan"
    BOM_VERSION ||--o{ BOM_OPERATION : "tahap kerja"
    BOM_VERSION ||--o{ PRODUCTION_ORDER : "acuan"
    PRODUCTION_ORDER ||--o{ PRODUCTION_MATERIAL : "pakai atau retur"
    PRODUCTION_ORDER ||--o{ PRODUCTION_OUTPUT : "hasil"
    PRODUCTION_ORDER ||--o{ JOB_CARD : "pelaksanaan"
    BOM_OPERATION ||--o{ JOB_CARD : "operasi"
    JOB_CARD ||--o{ JOB_TIME_LOG : "waktu"
    COST_RATE ||--o{ JOB_TIME_LOG : "tarif berlaku"
```

SPKP mengikat revisi BOM dan acuan biaya. Pisahkan hasil diterima dan ditolak. Hitung tenaga dan mesin dari durasi bersih serta tarif yang berlaku. Biaya simulasi disimpan per hash input. Hanya aktual yang lolos aturan posting dapat memengaruhi nilai WIP dan buku besar.

### SDM dan payroll

```mermaid
erDiagram
    EMPLOYEE ||--o{ ROSTER : "jadwal"
    ROSTER ||--o{ ATTENDANCE_EVENT : "catatan asli"
    ATTENDANCE_EVENT ||--o{ ATTENDANCE_CORRECTION : "koreksi"
    EMPLOYEE ||--o{ PAYROLL_ITEM : "rincian gaji"
    PAYROLL_BATCH ||--|{ PAYROLL_ITEM : "periode"
    PAYROLL_ITEM |o--o{ LOAN_INSTALLMENT : "potongan"
    POSTING_BATCH |o--o{ PAYROLL_BATCH : "efek buku"
```

Shift malam mengacu tanggal mulai. Pertahankan kejadian asli dan perhitungkan hanya koreksi yang disetujui. Lindungi keunikan final per PT, pegawai dan periode serta angsuran per pinjaman. Akses slip dan bukti mengikuti izin yang terpisah.

## Kamus kunci

Kamus berikut merangkum 148 entitas beratribut dari [DOC-06](../../DOC/DOC-06_ERD_Accounting-Data-Model.md) dan [DOC-20](../../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md), kemudian sembilan usulan [DOC-24](../../DOC/DOC-24_WFL_Workflow-Module-Design.md). Kolom FK memuat nama medan lokal. Atribut unik mengikuti anotasi model. Lingkup gabungan seperti PT, nomor dokumen, header dan nomor baris mengikuti aturan entitas masing-masing. Kolom bertanda unik tidak otomatis unik secara global. Tanda `—` berarti tidak ada anotasi pada ringkasan.

### Kendali platform · 8

| Entitas | PK | FK lokal | Atribut unik |
| --- | --- | --- | --- |
| `TENANTS` | tenant_id | — | tenant_code |
| `TENANT_DB_ROUTES` | route_id | tenant_id | db_name |
| `TENANT_DOMAINS` | domain_id | tenant_id | domain_name |
| `PROVISIONING_AND_MIGRATION_LOGS` | log_id | tenant_id | — |
| `GLOBAL_CATALOG_VERSION` | catalog_code, version | — | — |
| `PLATFORM_ADMIN` | admin_id | — | identity_ref |
| `SUPPORT_ACCESS_SESSION` | session_id | tenant_id, platform_operator_id | — |
| `PLATFORM_AUDIT_EVENT` | event_id | tenant_id, support_session_id | — |

### Organisasi dan Accounting · 68

| Entitas | PK | FK lokal | Atribut unik |
| --- | --- | --- | --- |
| `ACCOUNTING_SETUP` | setup_id | completed_by | — |
| `COMPANY` | company_id | base_currency, round_off_account_id, round_off_cost_center_id, default_cost_center_id | code |
| `APP_USER` | user_id | preferred_locale | identity_ref |
| `DIMENSION_DEFINITION` | dimension_id | — | fieldname |
| `USER_ROLE_ASSIGNMENT` | assignment_id | user_id, role_id, company_id, org_unit_id | — |
| `FISCAL_YEAR` | fiscal_year_id | company_id | code |
| `ACCOUNTING_PERIOD` | period_id | company_id, fiscal_year_id, closed_by | period_code |
| `ACCOUNT` | account_id | company_id, parent_account_id, account_currency | code |
| `COST_CENTER` | cost_center_id | company_id, parent_cost_center_id | code |
| `DIMENSION_COMPANY_SETTING` | setting_id | dimension_id, company_id | — |
| `DIMENSION_FILTER` | filter_id | company_id, dimension_id, voucher_type_id | — |
| `NUMBERING_SERIES` | series_id | company_id, voucher_type_id | — |
| `NUMBERING_SEQUENCE` | sequence_id | series_id | bucket_key |
| `VOUCHER` | voucher_id | company_id, voucher_type_id, series_id, fiscal_year_id, period_id, currency_code, source_system_id, integration_message_id, reversal_of_voucher_id, corrects_voucher_id, inter_company_ref_id, journal_template_id, created_by, submitted_by, posted_by | voucher_number |
| `VOUCHER_LINE` | voucher_line_id | company_id, voucher_id, account_id, cost_center_id, dim_fieldname, project, bank_account_id, counterparty_company_id, txn_currency | line_no |
| `APPROVAL_REQUEST` | approval_request_id | voucher_id, approval_rule_id, assigned_role_id, assigned_user_id | — |
| `POSTING_BATCH` | posting_batch_id | company_id, voucher_id, posted_by | voucher_id, idempotency_key |
| `GL_ENTRY` | gl_entry_id | company_id, posting_batch_id, voucher_id, voucher_line_id, account_id, cost_center_id, dim_fieldname, project, bank_account_id, counterparty_company_id, fiscal_year_id, period_id, currency_code, txn_currency, reverses_gl_entry_id | gl_seq |
| `SOURCE_SYSTEM` | source_system_id | service_user_id | code |
| `INTEGRATION_MESSAGE` | message_id | company_id, source_system_id, voucher_id | idempotency_key |
| `GROUP_PARAMETER` | parameter_id | — | — |
| `ORG_UNIT` | org_unit_id | parent_id | code |
| `PT_PROJECT_ASSIGNMENT` | assignment_id | company_id, project_id, created_by | — |
| `BANK_ACCOUNT` | bank_account_id | company_id, gl_account_id, currency_code, default_project_id | account_no |
| `BANK_STATEMENT` | statement_id | bank_account_id, imported_by | — |
| `BANK_STATEMENT_LINE` | statement_line_id | statement_id, created_voucher_id | — |
| `BANK_RECON_MATCH` | match_id | statement_line_id, gl_entry_id, matched_by | — |
| `SYSTEM_MODULE` | module_code | — | — |
| `LOCAL_CATALOG_VERSION` | catalog_code | — | — |
| `PERMISSION` | permission_code | — | — |
| `CURRENCY` | currency_code | — | — |
| `LOCALE` | locale_code | — | — |
| `ROLE` | role_id | — | code |
| `ROLE_PERMISSION` | role_id, permission_code | role_id, permission_code | — |
| `TRANSLATION` | translation_id | locale_code | — |
| `COMPANY_DEFAULT_ACCOUNT` | company_default_account_id | company_id, account_id, updated_by | account_role |
| `ACCOUNTING_POLICY` | policy_id | company_id | — |
| `PERIOD_STATUS_EVENT` | event_id | period_id, actor_id, close_run_id | — |
| `CLOSE_CHECKLIST_TEMPLATE` | template_id | company_id | — |
| `CLOSE_CHECKLIST_ITEM` | item_id | template_id | — |
| `PERIOD_CLOSE_RUN` | close_run_id | period_id, template_id, started_by | — |
| `PERIOD_CLOSE_RESULT` | result_id | close_run_id, item_id, reviewed_by | — |
| `DIMENSION_VALUE` | value_id | dimension_id, company_id, parent_value_id | code |
| `DIMENSION_FILTER_ACCOUNT` | filter_id, account_id | filter_id, account_id | — |
| `DIMENSION_FILTER_VALUE` | filter_id, value_key | filter_id | — |
| `DIMENSION_COLUMN_TARGET` | table_name | — | — |
| `VOUCHER_TYPE` | voucher_type_id | — | code |
| `VOUCHER_STATUS_HISTORY` | history_id | voucher_id, actor_id | — |
| `APPROVAL_RULE` | approval_rule_id | company_id, voucher_type_id, account_id, approver_role_id | — |
| `APPROVAL_ACTION` | approval_action_id | approval_request_id, voucher_id, actor_id, delegated_to | — |
| `ATTACHMENT` | attachment_id | company_id, uploaded_by | — |
| `VOUCHER_COMMENT` | comment_id | voucher_id, author_id | — |
| `ACCOUNT_BALANCE` | balance_id | company_id, period_id, account_id, cost_center_id, project, currency_code | — |
| `INTEGRATION_ATTEMPT` | attempt_id | message_id | — |
| `RECONCILIATION_RUN` | recon_run_id | company_id, source_system_id, started_by | — |
| `RECONCILIATION_ITEM` | recon_item_id | recon_run_id, message_id, voucher_id | — |
| `OPENING_BALANCE_IMPORT` | ob_import_id | company_id, source_attachment_id, period_id, voucher_id, created_by, approved_by | — |
| `OPENING_BALANCE_IMPORT_LINE` | ob_line_id | ob_import_id, account_id, cost_center_id, dim_fieldname | — |
| `REPORT_DEFINITION` | report_def_id | company_id, approved_by | — |
| `REPORT_LINE` | report_line_id | report_def_id, parent_line_id | — |
| `REPORT_LINE_ACCOUNT_MAP` | map_id | report_line_id, account_id | — |
| `REPORT_EXPORT_JOB` | export_job_id | requested_by, result_attachment_id | — |
| `AUDIT_EVENT` | audit_event_id | company_id | — |
| `ORG_UNIT_PARENT_HISTORY` | history_id | org_unit_id, parent_id | — |
| `ORG_UNIT_CLOSURE` | ancestor_id, descendant_id | ancestor_id, descendant_id | — |
| `JOURNAL_TEMPLATE` | template_id | company_id, created_by | code |
| `JOURNAL_TEMPLATE_LINE` | template_line_id | template_id, account_id, project_id, counterparty_company_id, counterparty_account_id, counterparty_project_id | — |
| `BANK_RECONCILIATION` | reconciliation_id | bank_account_id, period_id, prepared_by, signed_by | — |

### Operasional dan dokumen keuangan · 72

| Entitas | PK | FK lokal | Atribut unik |
| --- | --- | --- | --- |
| `WAREHOUSE` | warehouse_id | company_id, parent_id, warehouse_type_id, stock_account_id, default_project_id, in_transit_warehouse_id, address_id | warehouse_code |
| `ITEM_DEFAULT` | item_default_id | item_id, company_id, default_warehouse_id, income_account_id, expense_account_id, default_price_list_id, default_supplier_id, default_project_id | — |
| `PARTY_ACCOUNT` | party_account_id | customer_id, supplier_id, customer_group_id, supplier_group_id, company_id, account_id | — |
| `MASTER_COMPANY_RESTRICTION` | master_company_restriction_id | company_id | — |
| `ITEM_GROUP` | item_group_id | parent_id, item_tax_template_id | code |
| `ITEM` | item_id | item_group_id, stock_uom_id, purchase_uom_id, sales_uom_id, brand_id, item_tax_template_id, attachment_id | item_code |
| `UOM` | uom_id | uom_category_id | code |
| `ITEM_PRICE` | item_price_id | item_id, price_list_id, uom_id, customer_id, supplier_id, batch_id | — |
| `PRICE_LIST` | price_list_id | currency_code | code |
| `CUSTOMER` | customer_id | customer_group_id, territory_id, tax_template_id, payment_terms_template_id, default_price_list_id, default_sales_person_id, represents_company_id, primary_address_id, primary_contact_id, print_locale | customer_code |
| `SUPPLIER` | supplier_id | supplier_group_id, tax_template_id, payment_terms_template_id, default_price_list_id, represents_company_id, primary_address_id, primary_contact_id, print_locale | supplier_code |
| `QUOTATION` | quotation_id | company_id, project_id, series_id, customer_id, price_list_id, currency_code, tax_template_id, payment_terms_template_id, sales_person_id, territory_id, amended_from, created_by, submitted_by | document_number |
| `SALES_ORDER` | sales_order_id | company_id, project_id, series_id, customer_id, price_list_id, currency_code, tax_template_id, payment_terms_template_id, sales_person_id, territory_id, warehouse_id, shipping_address_id, amended_from, created_by, submitted_by | document_number |
| `DELIVERY_NOTE` | delivery_note_id | company_id, project_id, series_id, customer_id, shipping_address_id, price_list_id, currency_code, tax_template_id, warehouse_id, return_against, counterparty_company_id, inter_company_ref_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `SALES_INVOICE` | sales_invoice_id | company_id, project_id, series_id, customer_id, account_id, price_list_id, currency_code, tax_template_id, payment_terms_template_id, sales_person_id, return_against, counterparty_company_id, inter_company_ref_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `MATERIAL_REQUEST` | material_request_id | company_id, project_id, series_id, warehouse_id, amended_from, created_by, submitted_by | document_number |
| `PURCHASE_ORDER` | purchase_order_id | company_id, project_id, series_id, supplier_id, price_list_id, currency_code, tax_template_id, payment_terms_template_id, warehouse_id, shipping_address_id, amended_from, created_by, submitted_by | document_number |
| `PURCHASE_RECEIPT` | purchase_receipt_id | company_id, project_id, series_id, supplier_id, currency_code, tax_template_id, warehouse_id, return_against, counterparty_company_id, inter_company_ref_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `PURCHASE_INVOICE` | purchase_invoice_id | company_id, project_id, series_id, supplier_id, account_id, currency_code, tax_template_id, payment_terms_template_id, payee_user_id, mode_of_payment_id, bank_account_id, warehouse_id, return_against, counterparty_company_id, inter_company_ref_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `PAYMENT_ENTRY` | payment_entry_id | company_id, project_id, series_id, customer_id, supplier_id, payee_user_id, account_id, mode_of_payment_id, bank_account_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `STOCK_LEDGER_ENTRY` | stock_ledger_entry_id | company_id, item_id, warehouse_id, project_id, batch_id, serial_no_id, reverses_stock_ledger_entry_id | sle_seq |
| `STOCK_ENTRY` | stock_entry_id | company_id, project_id, target_project_id, series_id, stock_entry_type_id, source_warehouse_id, target_warehouse_id, stock_adjustment_reason_id, material_request_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `STOCK_RECONCILIATION` | stock_reconciliation_id | company_id, project_id, series_id, stock_adjustment_reason_id, account_id, cost_center_id, voucher_id, integration_message_id, amended_from, created_by, submitted_by | document_number |
| `STOCK_BALANCE` | stock_balance_id | company_id, item_id, warehouse_id, project_id | — |
| `UOM_CATEGORY` | uom_category_id | — | code |
| `UOM_CONVERSION` | uom_conversion_id | from_uom_id, to_uom_id | — |
| `ITEM_GROUP_DEFAULT` | item_group_default_id | item_group_id, company_id, default_warehouse_id, income_account_id, expense_account_id, stock_account_id | — |
| `BRAND` | brand_id | — | code |
| `ITEM_UOM` | item_uom_id | item_id, uom_id | — |
| `ITEM_BARCODE` | item_barcode_id | item_id, uom_id | barcode |
| `ITEM_SUPPLIER` | item_supplier_id | item_id, supplier_id | — |
| `BATCH` | batch_id | item_id, supplier_id | batch_no |
| `SERIAL_NO` | serial_no_id | item_id, company_id, warehouse_id, batch_id | serial_no |
| `ITEM_TAX_TEMPLATE` | item_tax_template_id | — | code |
| `CUSTOMER_GROUP` | customer_group_id | parent_id, default_price_list_id, payment_terms_template_id | code |
| `TERRITORY` | territory_id | parent_id | code |
| `SALES_PERSON` | sales_person_id | parent_id, user_id | code |
| `SUPPLIER_GROUP` | supplier_group_id | parent_id, payment_terms_template_id | code |
| `CUSTOMER_CREDIT_LIMIT` | customer_credit_limit_id | customer_id, company_id | — |
| `PARTY_BANK_ACCOUNT` | party_bank_account_id | customer_id, supplier_id | — |
| `ADDRESS` | address_id | — | — |
| `CONTACT` | contact_id | — | — |
| `PARTY_ADDRESS_LINK` | party_address_link_id | address_id, contact_id | — |
| `PAYMENT_TERMS_TEMPLATE` | payment_terms_template_id | — | code |
| `TAX_TEMPLATE` | tax_template_id | — | code |
| `PRICING_RULE` | pricing_rule_id | item_id, item_group_id, brand_id, customer_id, customer_group_id, territory_id, supplier_id, supplier_group_id | code |
| `PAYMENT_TERMS_LINE` | payment_terms_line_id | payment_terms_template_id, mode_of_payment_id | — |
| `MODE_OF_PAYMENT` | mode_of_payment_id | — | code |
| `MODE_OF_PAYMENT_ACCOUNT` | mode_of_payment_account_id | mode_of_payment_id, company_id, bank_account_id, account_id | — |
| `TAX_TEMPLATE_LINE` | tax_template_line_id | tax_template_id | — |
| `WAREHOUSE_TYPE` | warehouse_type_id | — | code |
| `STOCK_ENTRY_TYPE` | stock_entry_type_id | — | code |
| `STOCK_ADJUSTMENT_REASON` | stock_adjustment_reason_id | — | code |
| `ITEM_REORDER` | item_reorder_id | item_id, company_id, warehouse_id | — |
| `QUOTATION_ITEM` | quotation_item_id | company_id, quotation_id, item_id, uom_id, item_tax_template_id, pricing_rule_id, warehouse_id | — |
| `SALES_ORDER_ITEM` | sales_order_item_id | company_id, sales_order_id, quotation_item_id, item_id, uom_id, item_tax_template_id, pricing_rule_id, warehouse_id | — |
| `DELIVERY_NOTE_ITEM` | delivery_note_item_id | company_id, delivery_note_id, sales_order_item_id, item_id, uom_id, warehouse_id, batch_id, serial_no_id, account_id, cost_center_id, return_against_item_id | — |
| `DOCUMENT_TAX_LINE` | document_tax_line_id | company_id, tax_template_line_id, account_id, cost_center_id | — |
| `PAYMENT_SCHEDULE` | payment_schedule_id | company_id, sales_order_id, sales_invoice_id, purchase_order_id, purchase_invoice_id, payment_terms_line_id | — |
| `MATERIAL_REQUEST_ITEM` | material_request_item_id | company_id, material_request_id, item_id, uom_id, warehouse_id, item_reorder_id | — |
| `SUPPLIER_QUOTATION` | supplier_quotation_id | company_id, project_id, series_id, supplier_id, price_list_id, currency_code, tax_template_id, amended_from, created_by, submitted_by | document_number |
| `SUPPLIER_QUOTATION_ITEM` | supplier_quotation_item_id | company_id, supplier_quotation_id, material_request_item_id, item_id, uom_id, item_tax_template_id, warehouse_id | — |
| `PURCHASE_ORDER_ITEM` | purchase_order_item_id | company_id, purchase_order_id, material_request_item_id, supplier_quotation_item_id, item_id, uom_id, item_tax_template_id, warehouse_id | — |
| `PURCHASE_RECEIPT_ITEM` | purchase_receipt_item_id | company_id, purchase_receipt_id, purchase_order_item_id, item_id, uom_id, warehouse_id, batch_id, serial_no_id, item_tax_template_id, cost_center_id, return_against_item_id | — |
| `DOCUMENT_APPROVAL` | document_approval_id | company_id, approver_user_id | — |
| `SALES_INVOICE_ITEM` | sales_invoice_item_id | company_id, sales_invoice_id, sales_order_item_id, delivery_note_item_id, item_id, uom_id, item_tax_template_id, warehouse_id, account_id, cost_center_id | — |
| `PURCHASE_INVOICE_ITEM` | purchase_invoice_item_id | company_id, purchase_invoice_id, purchase_order_item_id, purchase_receipt_item_id, item_id, uom_id, item_tax_template_id, warehouse_id, batch_id, serial_no_id, account_id, cost_center_id | — |
| `PAYMENT_ENTRY_REFERENCE` | payment_entry_reference_id | company_id, payment_entry_id, sales_invoice_id, purchase_invoice_id, sales_order_id, purchase_order_id, payment_schedule_id | — |
| `STOCK_ENTRY_ITEM` | stock_entry_item_id | company_id, stock_entry_id, material_request_item_id, item_id, uom_id, source_warehouse_id, target_warehouse_id, batch_id, serial_no_id, account_id, cost_center_id | — |
| `STOCK_RECONCILIATION_ITEM` | stock_reconciliation_item_id | company_id, stock_reconciliation_id, item_id, warehouse_id, batch_id, serial_no_id | — |
| `STOCK_VALUATION_LAYER` | stock_valuation_layer_id | company_id, item_id, warehouse_id, project_id, batch_id, stock_ledger_entry_id | — |
| `STOCK_REPOST_REQUEST` | stock_repost_request_id | company_id, item_id, warehouse_id, project_id | — |

### Usulan workflow · 9

| Entitas | PK | FK lokal | Atribut unik |
| --- | --- | --- | --- |
| `WORKFLOW_STATE_MASTER` | state_master_id | — | code |
| `WORKFLOW_ACTION_MASTER` | action_master_id | — | code |
| `WORKFLOW` | workflow_id | company_id, supersedes_workflow_id, published_by | — |
| `WORKFLOW_STATE` | workflow_state_id | workflow_id, state_master_id, escalation_role_id | — |
| `WORKFLOW_TRANSITION` | transition_id | workflow_id, from_state_id, action_master_id, to_state_id, allowed_role_id | — |
| `WORKFLOW_INSTANCE` | instance_id | company_id, project_id, workflow_id, current_state_id, initiator_id | — |
| `WORKFLOW_TASK` | task_id | instance_id, workflow_state_id, allowed_role_id, closed_by | — |
| `WORKFLOW_ACTION_LOG` | log_id | instance_id, transition_id, from_state_id, to_state_id, actor_id, acting_role_id, on_behalf_of | — |
| `WORKFLOW_DELEGATION` | delegation_id | company_id, delegator_id, delegate_id | — |

## Kamus usulan PM

Untuk setiap usulan gunakan PK UUID `<nama_tabel>_id`. Dokumen dan master milik PT memerlukan `company_id` meskipun tidak diulang. Detail mewarisi cakupan header. Catat pembuat, tanggal, perubahan, status dan versi baris bila relevan. Ledger dan event hanya bertambah. Nonaktifkan master terpakai dan batasi penghapusan dengan RESTRICT.

`U(...)` menandai kunci unik gabungan. Beri indeks pada FK dan filter utama. Kolom wajib terisi kecuali relasi bersyarat, bukti opsional atau hasil tahap mendatang. Gunakan `date` untuk tanggal bisnis, `timestamptz` untuk waktu kejadian, bilangan bulat positif untuk versi dan `jsonb` tervalidasi untuk snapshot.

`register_id` mengarah ke POS_REGISTER, `transfer_item_id` ke STOCK_TRANSFER_ITEM, `scenario_id` ke COST_SCENARIO dan `baseline_id` ke PROJECT_COST_BASELINE. Periksa ID eksternal, rujukan polimorfik dan `*_ref` di layanan pemilik. Paket, order serta pembayaran langganan platform berada di penyimpanan layanan tagihan tersendiri. Pemakaian lokal tercermin di CREDIT_LEDGER.

### Konteks antarmuka dan operasi bersama · 9

| Tabel usulan | Fitur AL | Kolom khusus | Kontrol |
| --- | --- | --- | --- |
| `OUTLET` | [AL-01](02-FRD.md#f-01) / [AL-04](02-FRD.md#f-04) | code, name, project_id, warehouse_id, timezone | U(company_id,code). Periksa project berlaku dan gudang se-PT. |
| `MODULE_PREFERENCE` | [AL-03](02-FRD.md#f-03) / [AL-05](02-FRD.md#f-05) | user_id, module_code, visible | U(user_id,company_id,module_code). Tidak memberi hak. |
| `SUPPORT_TICKET` | [AL-08](02-FRD.md#f-08) | user_id, category, severity, steps, expected, actual, attachment_id | Batasi pembaca dan bukti. Indeks status/waktu. |
| `IMPORT_BATCH` | [AL-27](02-FRD.md#f-27) | kind, attachment_id, file_hash, template_version, preview_version, actor_id | U(company_id,kind,file_hash,preview_version). Kunci commit. |
| `IMPORT_ERROR` | [AL-27](02-FRD.md#f-27) | import_batch_id, row_no, column_key, error_code, safe_value | U(import_batch_id,row_no,column_key,error_code). Redaksi data sensitif. |
| `IDEMPOTENCY_KEY` | [AL-06](02-FRD.md#f-06) / [AL-27](02-FRD.md#f-27) | actor_id, operation, request_key, request_hash, result_ref | U(company_id,actor_id,operation,request_key). Pisahkan tahap pra-PT. |
| `OUTBOX_EVENT` | [AL-06](02-FRD.md#f-06) / [AL-43](02-FRD.md#f-43) | event_key, source_type, source_id, payload_version, available_at | U(event_key). Indeks status/available_at. |
| `ASYNC_JOB` | [AL-27](02-FRD.md#f-27) / [AL-43](02-FRD.md#f-43) | outbox_event_id, kind, attempt, lease_until, run_after, owner_id | U(outbox_event_id,kind). Batas percobaan dan periksa izin ulang. |
| `WEBHOOK_INBOX` | [AL-07](02-FRD.md#f-07) / [AL-32](02-FRD.md#f-32) / [AL-43](02-FRD.md#f-43) | integration_id, external_event_id, payload_hash, received_at | U(integration_id,external_event_id). Verifikasi sebelum proses. |

### Stok, pengadaan dan distribusi · 9

| Tabel usulan | Fitur AL | Kolom khusus | Kontrol |
| --- | --- | --- | --- |
| `ITEM_OPTION` | [AL-20](02-FRD.md#f-20) / [AL-21](02-FRD.md#f-21) | item_id, option_group, option_code, mapped_item_id, price_delta | U(item_id,option_group,option_code). Periksa siklus komponen. |
| `BUNDLE_COMPONENT` | [AL-20](02-FRD.md#f-20) | item_id, component_item_id, qty, uom_id | U(item_id,component_item_id). Cegah referensi diri dan siklus. |
| `STOCK_RESERVATION` | [AL-15](02-FRD.md#f-15) / [AL-22](02-FRD.md#f-22) | stock_balance_id, source_line_id, qty, expires_at | U(stock_balance_id,source_line_id). Lepaskan sekali saat batal atau terpenuhi. |
| `STOCK_TRANSFER` | [AL-23](02-FRD.md#f-23) | source_warehouse_id, transit_warehouse_id, target_warehouse_id, project_id, document_no | U(company_id,document_no). Tiga lokasi berbeda, satu PT. |
| `STOCK_TRANSFER_ITEM` | [AL-23](02-FRD.md#f-23) | stock_transfer_id, line_no, item_id, shipped_qty, batch_id, stock_entry_item_id | U(stock_transfer_id,line_no). Jumlah dikirim positif saat ship. |
| `STOCK_TRANSFER_RECEIPT` | [AL-23](02-FRD.md#f-23) | transfer_item_id, stock_entry_item_id, received_qty, damaged_qty, reason | U(stock_entry_item_id). Total diterima dan kerusakan disetujui ≤ dikirim. |
| `LANDED_COST_VOUCHER` | [AL-24](02-FRD.md#f-24) / [AL-25](02-FRD.md#f-25) | project_id, document_no, currency_code, basis, preview_hash, voucher_id | U(company_id,document_no). Tolak basis nol dan versi usang. |
| `LANDED_COST_CHARGE` | [AL-24](02-FRD.md#f-24) / [AL-25](02-FRD.md#f-25) | landed_cost_voucher_id, purchase_invoice_item_id, allocated_amount, evidence_id | Kunci sisa bukti agar biaya yang dikapitalisasi tidak ganda. |
| `LANDED_COST_ALLOCATION` | [AL-24](02-FRD.md#f-24) / [AL-25](02-FRD.md#f-25) | charge_id, purchase_receipt_item_id, weight, stock_amount, cogs_amount, wip_amount | U(charge_id,purchase_receipt_item_id). Total alokasi sama dengan biaya. |

### Penjualan, layanan dan kanal · 17

| Tabel usulan | Fitur AL | Kolom khusus | Kontrol |
| --- | --- | --- | --- |
| `POS_REGISTER` | [AL-10](02-FRD.md#f-10) | outlet_id, code, printer_ref | U(outlet_id,code). Perangkat harus ditugaskan. |
| `POS_SHIFT` | [AL-10](02-FRD.md#f-10) | register_id, opened_by, opened_at, opening_amount, counted_amount, closed_at | U(register_id) saat OPEN. Hitung fisik wajib sebelum tutup. |
| `POS_CART` | [AL-10](02-FRD.md#f-10) | shift_id, cart_no, cart_version, snapshot, held_at | U(shift_id,cart_no). Lindungi versi saat resume. |
| `POS_ORDER` | [AL-10](02-FRD.md#f-10) / [AL-11](02-FRD.md#f-11) | shift_id, cart_id, customer_id, receipt_no, sales_invoice_id, total_amount | U(cart_id) dan U(company_id,receipt_no). Piutang wajib pelanggan. |
| `POS_ORDER_ITEM` | [AL-10](02-FRD.md#f-10) | pos_order_id, line_no, item_id, uom_id, qty, unit_price, discount_amount, tax_amount | U(pos_order_id,line_no). Bekukan harga saat checkout. |
| `POS_TENDER` | [AL-11](02-FRD.md#f-11) | pos_order_id, line_no, mode_of_payment_id, amount, payment_entry_id | U(pos_order_id,line_no). Bandingkan total dengan tagihan dan kembalian. |
| `SERVICE_TABLE` | [AL-12](02-FRD.md#f-12) | outlet_id, code, active_cart_id | U(outlet_id,code). Klaim dengan versi. |
| `KITCHEN_TICKET` | [AL-12](02-FRD.md#f-12) | cart_id, cart_line_ref, revision, station_code, issued_at | U(cart_id,cart_line_ref,revision,station_code). |
| `STOREFRONT_REVISION` | [AL-15](02-FRD.md#f-15) / [AL-16](02-FRD.md#f-16) | outlet_id, slug, revision, content_snapshot, published_at | U(outlet_id,revision). Satu publikasi aktif per domain/slug. |
| `CHANNEL_ORDER` | [AL-15](02-FRD.md#f-15) / [AL-43](02-FRD.md#f-43) | integration_id, external_order_id, sales_order_id, last_event_at, expires_at | U(integration_id,external_order_id). Konektor internal untuk toko sendiri. |
| `SHIPMENT` | [AL-16](02-FRD.md#f-16) | delivery_note_id, provider_code, awb, quote_ref, quote_expires_at | U(provider_code,awb) bila tersedia. Tarif aktif saat pilih. |
| `BOOKING_SLOT` | [AL-17](02-FRD.md#f-17) | resource_ref, starts_at, ends_at, capacity | Akhir sesudah awal. Cegah tumpang tindih sumber tunggal. |
| `SERVICE_BOOKING` | [AL-17](02-FRD.md#f-17) | booking_slot_id, customer_id, seats, expires_at, project_id | Kunci slot. Jumlah aktif ≤ kapasitas. |
| `SERVICE_ORDER` | [AL-17](02-FRD.md#f-17) | booking_id, assignee_id, evidence_id, completed_at, sales_invoice_id | Bukti sebelum selesai. Cegah tagihan ganda. |
| `LOYALTY_LEDGER` | [AL-18](02-FRD.md#f-18) | customer_id, source_event, points_delta, reverses_id | U(customer_id,source_event). Pembalikan merujuk entri lama. |
| `PROMOTION` | [AL-18](02-FRD.md#f-18) | code, valid_from, valid_to, quota, customer_limit | U(company_id,code). Periksa periode dan kuota. |
| `PROMOTION_REDEMPTION` | [AL-18](02-FRD.md#f-18) | promotion_id, customer_id, source_order_id, redeemed_at | U(promotion_id,source_order_id). Kurangi kuota secara atomik. |

### Kas, pembayaran eksternal dan rekonsiliasi · 10

| Tabel usulan | Fitur AL | Kolom khusus | Kontrol |
| --- | --- | --- | --- |
| `PROVIDER_ACCOUNT` | [AL-11](02-FRD.md#f-11) / [AL-32](02-FRD.md#f-32) | integration_id, external_ref, currency_code, clearing_account_id | U(integration_id,external_ref,currency_code). Akun posting lokal. |
| `EDC_TERMINAL` | [AL-11](02-FRD.md#f-11) / [AL-32](02-FRD.md#f-32) | provider_account_id, terminal_no, outlet_id | U(provider_account_id,terminal_no). Verifikasi outlet. |
| `CLEARING_PAYMENT` | [AL-30](02-FRD.md#f-30) / [AL-32](02-FRD.md#f-32) | provider_account_id, external_payment_id, terminal_id, payment_entry_id, gross_amount | U(provider_account_id,external_payment_id). Cocokkan mata uang. |
| `SETTLEMENT` | [AL-32](02-FRD.md#f-32) | provider_account_id, external_batch_id, settled_on, currency_code, net_amount, difference_amount | U(provider_account_id,external_batch_id). Tahan selisih. |
| `SETTLEMENT_LINE` | [AL-32](02-FRD.md#f-32) | settlement_id, external_line_ref, clearing_payment_id, gross_amount, fee_amount, refund_amount, hold_amount, adjustment_amount | U(settlement_id,external_line_ref). Pisahkan koreksi bertanda. |
| `PAYOUT_ACCOUNT` | [AL-32](02-FRD.md#f-32) | bank_account_id, provider_account_id, verified_version, verified_by, verified_at | Verifikasi gugur bila rekening berubah. Pemeriksa independen. |
| `PAYOUT` | [AL-32](02-FRD.md#f-32) | payout_account_id, verified_version, request_ref, currency_code, amount, voucher_id | U(company_id,request_ref). Nominal positif, cek saldo sebelum kirim. |
| `PAYOUT_ALLOCATION` | [AL-32](02-FRD.md#f-32) | payout_id, settlement_id, amount | U(payout_id,settlement_id). Satu PT, akun penyedia dan mata uang. |
| `PAYOUT_EVENT` | [AL-32](02-FRD.md#f-32) | payout_id, provider_event_ref, occurred_at, event_type | U(payout_id,provider_event_ref). Riwayat tak diubah. |
| `EXTERNAL_BALANCE` | [AL-32](02-FRD.md#f-32) | provider_account_id, business_date, currency_code, opening_amount, closing_amount, evidence_id | U(provider_account_id,business_date,currency_code). Hitung ulang ekspektasi. |

### Produksi dan biaya · 13

| Tabel usulan | Fitur AL | Kolom khusus | Kontrol |
| --- | --- | --- | --- |
| `WORKSTATION` | [AL-26](02-FRD.md#f-26) | code, warehouse_id, capacity, calendar_ref | U(company_id,code). Periksa ketersediaan saat release. |
| `BOM_VERSION` | [AL-26](02-FRD.md#f-26) / [AL-28](02-FRD.md#f-28) | item_id, revision, valid_from, valid_to, target_qty, uom_id | U(company_id,item_id,revision). Jangan ubah revisi terpakai. |
| `BOM_ITEM` | [AL-26](02-FRD.md#f-26) | bom_version_id, line_no, item_id, qty, uom_id, yield_ratio | U(bom_version_id,line_no). Hasil lebih dari nol dan maksimal satu. |
| `BOM_OPERATION` | [AL-26](02-FRD.md#f-26) | bom_version_id, step_no, workstation_id, labor_seconds, machine_seconds | U(bom_version_id,step_no). Durasi nonnegatif. |
| `PRODUCTION_ORDER` | [AL-26](02-FRD.md#f-26) | project_id, document_no, bom_version_id, baseline_id, target_qty, source_warehouse_id, wip_warehouse_id, target_warehouse_id, planned_start_at, planned_end_at | U(company_id,document_no). Kunci revisi dan jadwal. |
| `PRODUCTION_MATERIAL` | [AL-26](02-FRD.md#f-26) | production_order_id, bom_item_id, stock_entry_item_id, movement_kind, qty, batch_id | U(stock_entry_item_id). ISSUE atau RETURN, batasi pengembalian. |
| `PRODUCTION_OUTPUT` | [AL-26](02-FRD.md#f-26) | production_order_id, output_ref, stock_entry_item_id, batch_id, accepted_qty, rejected_qty, recovered_amount | U(production_order_id,output_ref). Pisahkan hasil utama, hasil samping dan scrap. |
| `JOB_CARD` | [AL-26](02-FRD.md#f-26) | production_order_id, bom_operation_id, run_no, workstation_id, operator_id | U(production_order_id,bom_operation_id,run_no). Catat pengerjaan ulang. |
| `JOB_TIME_LOG` | [AL-26](02-FRD.md#f-26) / [AL-28](02-FRD.md#f-28) | job_card_id, resource_ref, starts_at, ends_at, break_seconds, cost_rate_id, applied_rate | Waktu bersih positif dan tanpa tumpang tindih untuk sumber eksklusif. |
| `COST_RATE` | [AL-28](02-FRD.md#f-28) | resource_ref, cost_kind, valid_from, valid_to, hourly_rate, currency_code | U(company_id,resource_ref,cost_kind,valid_from). Periode tidak bertumpuk. |
| `COST_SCENARIO` | [AL-28](02-FRD.md#f-28) | project_id, bom_version_id, revision, target_qty, as_of, target_margin | Kunci versi input. Target margin di bawah satu. |
| `COST_CALCULATION` | [AL-28](02-FRD.md#f-28) | scenario_id, input_hash, material_amount, operation_amount, overhead_amount, recovered_amount, unit_cost | U(scenario_id,input_hash). Simulasi tanpa efek buku. |
| `PROJECT_COST_BASELINE` | [AL-28](02-FRD.md#f-28) / [AL-40](02-FRD.md#f-40) | project_id, item_id, calculation_id, revision, approved_by, approved_at | U(company_id,project_id,item_id,revision). Simpan riwayat acuan. |

### Operasi, SDM dan layanan tambahan · 18

| Tabel usulan | Fitur AL | Kolom khusus | Kontrol |
| --- | --- | --- | --- |
| `PROJECT_TASK` | [AL-40](02-FRD.md#f-40) | project_id, assignee_id, due_at, priority, completed_at | Indeks assignee_id,due_at. Cek akses ke project. |
| `CALENDAR_EVENT` | [AL-40](02-FRD.md#f-40) | owner_id, project_id, starts_at, ends_at, visibility, external_ref | Acara pribadi dibatasi ke pemilik. Putus koneksi menghentikan sinkronisasi. |
| `INTEGRATION` | [AL-41](02-FRD.md#f-41) / [AL-42](02-FRD.md#f-42) / [AL-43](02-FRD.md#f-43) | kind, provider, external_account_ref, secret_ref | U(company_id,provider,external_account_ref). Simpan referensi rahasia. |
| `CONTENT_POST` | [AL-41](02-FRD.md#f-41) | integration_id, revision, scheduled_at, approved_version, provider_post_ref | Terbitkan hanya versi disetujui. Indeks status dan jadwal. |
| `COMMUNICATION_DELIVERY` | [AL-42](02-FRD.md#f-42) | integration_id, template_ref, recipient_ref, source_event, sent_at | U(integration_id,source_event,recipient_ref). Cek opt-out saat pengiriman. |
| `CHANNEL_LISTING` | [AL-43](02-FRD.md#f-43) | integration_id, external_sku, item_id, warehouse_id | U(integration_id,external_sku). Tolak pemetaan ambigu. |
| `COMMUNITY_EVENT` | [AL-44](02-FRD.md#f-44) | starts_at, capacity, organizer_id | Kunci kapasitas selama pemesanan. |
| `EVENT_TICKET` | [AL-44](02-FRD.md#f-44) | community_event_id, registration_ref, ticket_hash, checked_in_at | U(ticket_hash). Satu check-in setelah pembayaran. |
| `EMPLOYEE` | [AL-50](02-FRD.md#f-50) | user_id, employee_no, effective_from, effective_to | U(company_id,employee_no). Batasi akses payroll. |
| `ROSTER` | [AL-50](02-FRD.md#f-50) | employee_id, work_date, shift_ref, starts_at, ends_at, location_ref | U(employee_id,work_date,shift_ref). Ikat shift malam ke tanggal mulai. |
| `ATTENDANCE_EVENT` | [AL-51](02-FRD.md#f-51) | roster_id, external_ref, occurred_at, event_type, evidence_id | U(roster_id,external_ref). Pisahkan bukti biometrik sesuai D-03. |
| `ATTENDANCE_CORRECTION` | [AL-51](02-FRD.md#f-51) | attendance_event_id, proposed_at, reason, approved_by | Perubahan efektif setelah persetujuan. Pertahankan asli. |
| `PAYROLL_BATCH` | [AL-52](02-FRD.md#f-52) | period_start, period_end, rule_version, posting_batch_id | Periksa periode dan versi rumus sebelum finalisasi. |
| `PAYROLL_ITEM` | [AL-52](02-FRD.md#f-52) | payroll_batch_id, employee_id, period_start, period_end, gross_amount, deduction_amount, net_amount | U(company_id,employee_id,period_start,period_end) ketika final. |
| `LOAN_INSTALLMENT` | [AL-52](02-FRD.md#f-52) | loan_ref, employee_id, installment_no, payroll_item_id, amount | U(loan_ref,installment_no). Potong satu kali. |
| `AI_PROPOSAL` | [AL-60](02-FRD.md#f-60) | actor_id, target_ref, snapshot_hash, expires_at, approved_by, execution_ref | U(execution_ref) jika terisi. Validasi hak dan versi ulang. |
| `STUDIO_ASSET` | [AL-61](02-FRD.md#f-61) | owner_id, job_id, attachment_id, license_ref | U(job_id,attachment_id). Privat sampai disetujui terbit. |
| `CREDIT_LEDGER` | [AL-07](02-FRD.md#f-07) / [AL-61](02-FRD.md#f-61) | account_ref, source_event, kind, delta, occurred_at | U(account_ref,source_event,kind). Reservasi wajib berujung debit atau pelepasan. |

## Pemeriksaan sebelum migrasi

1. Untuk dua tenant, gunakan ID lokal yang sama dan pastikan jalur database, objek dan pemulihan tetap terpisah. Periksa [TEN-01 sampai TEN-07](14-Testing-and-Acceptance-Criteria.md#isolasi-dan-pemulihan).
2. Periksa duplikasi calon kunci, referensi yatim, kepemilikan PT, penugasan project kedaluwarsa dan selisih saldo sebelum mengaktifkan constraint.
3. Rekonsiliasi jumlah dokumen, mutasi dan nilai per PT, periode dan project sebelum serta sesudah migrasi. Periksa rollover transaksi lama, efek percobaan ulang dan pembalikan.
4. Simpan versi skema, hasil pemeriksaan, bukti pemulihan dan keputusan lanjut atau tunda. Ikuti [urutan deployment](12-Deployment-Architecture.md) untuk pembaruan bertahap.

---

**Acuan**  [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [04-kontrak-api](../04-kontrak-api.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](03-System-Architecture.md) · [Berikutnya](05-Business-Process-Diagram.md)
