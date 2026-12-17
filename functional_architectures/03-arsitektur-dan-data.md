# 03 · Arsitektur dan model data

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [03-arsitektur-dan-data](../Reference%20PM/03-arsitektur-dan-data) · [DOC-06](../DOC/DOC-06_ERD_Accounting-Data-Model.md) · [DOC-12](../DOC/DOC-12_EHG_Engineering-Handover-Guide.md) · [DOC-13](../DOC/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) · [DOC-17](../DOC/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md) · [DOC-19](../DOC/DOC-19_MDC_Master-Data-Catalog.md) · [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md) · [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md)

## Keputusan desain

| Pokok | Referensi PM | Penerapan di ERP Isykariman |
|---|---|---|
| Batas data | Basis bersama dengan tenant_id | ADR-001 memisahkan database tiap tenant. `erp_master` hanya menyimpan kendali platform. Satu tenant grup memuat semua PT grup tersebut di skema lokal `erp`. |
| Organisasi | Usaha, cabang dan lokasi | PT = COMPANY. ORG → BU → Project → subproject mengikuti ORG_UNIT. Project dan subproject bertipe PROJECT. DBO adalah peran. PT_PROJECT_ASSIGNMENT menghubungkan PT dan project berdasarkan tanggal. Outlet diterjemahkan menjadi lokasi operasional, gudang mempunyai satu pemilik PT. |
| Integritas | Validasi di service tanpa FK | Pertahankan FK lokal dan FK komposit untuk PT sesuai DOC-06/20. Tambahkan cek hak, penugasan efektif, saldo, status dan pemeriksaan orphan. Dilarang membuat FK lintas database. |
| Aplikasi | Bun, Hono dan Drizzle diusulkan | DOC-17 menetapkan TypeScript, NestJS, Kysely dan PostgreSQL. Pakai susunan frontend PM yang kompatibel dan usulkan struktur direktori di bawah untuk W0. |
| Angka | Money bigint dan kuantitas numeric(20,6) | Gunakan decimal(24,6) untuk nominal, nilai stok dan kuantitas, decimal(24,9) untuk kurs, faktor UOM dan tarif valuasi. Konversi `Minor` di API. Jangan gunakan floating point untuk nilai buku. |
| Persetujuan | Aturan umum dan antrean | FD-09 dan DOCUMENT_APPROVAL menjadi acuan. DOC-24 adalah calon pengganti per jenis dokumen sesudah persetujuan. |

## Topologi

Frontend wajib React + TypeScript + Vite SPA, TanStack Router, TanStack Query, shadcn/ui dan AG Grid Community. Pakai TanStack Router file-based untuk rute publik/privat, validasi search params, lazy load, dan not-found/error boundary. Route loader mengisi cache dari query options yang dipakai layar. TanStack Query memiliki data remote, URL memiliki filter/sort/paging, form memiliki draft, dan komponen memiliki state interaksi lokal. Query key diawali identitas konteks tenant, PT, cakupan izin dan lokasi yang relevan. Saat ganti bisnis atau logout, batalkan request lama dan bersihkan cache serta draft sensitif.

API NestJS memakai Kysely untuk transaksi di PostgreSQL. Sajikan SPA statis dan API/attachment download melalui reverse proxy origin yang sama. Deep-link jatuh ke SPA kecuali namespace API dan aset. Gunakan modular monolith dan proses worker dengan artefak rilis sama. Pilih proses worker ketika mulai menjalankan pekerjaan asinkron. Berkas privat pada object storage, akses via URL bertanda tangan dengan expiry singkat. Email, storage, payment, hardware, dan kanal memakai adapter yang diaktifkan per capability. Lockfile dan versi runtime dipatok di W0 sesudah uji kompatibilitas.

| Lokasi | Tanggung jawab |
| --- | --- |
| apps/web/src/routes | Shell publik/privat dan route loader, satu adapter navigasi per rute |
| apps/web/src/features/{domain} | Query keys, form, kolom grid, komponen domain dan halaman |
| apps/web/src/components/ui | Primitif shadcn/ui dan wrapper aksesibel yang dipakai lintas domain |
| apps/web/src/lib | Klien HTTP, session boundary, i18n, formatter |
| apps/api/src/modules/{domain} | Rute → service → repository. Service mengatur transaksi dan otorisasi aksi. |
| apps/api/src/db | Skema, migrasi, seed, transaction helper |
| apps/api/src/worker | Klaim job, dispatch, polling, retry, dead letter |
| packages/contracts | Zod DTO, status dan error code untuk API/UI, diimpor langsung |
| config, scripts, docs | Manifest env, struktur, kontrak OpenAPI, UI memory, runbook |

Batas modul adalah identity, catalog, inventory, sales, purchasing, finance, reporting, storefront, channels, operations, HR, AI, billing, support dan community. Operasi lintas modul berangkat dari service pemilik use case dan transaksi bersama. Query lintas modul untuk laporan memakai read model terotorisasi. Jangan membuat impor melingkar atau barrel ekspor. Bidik komponen ≤250 baris, rute ≤150, util ≤200, dengan pengecualian terdokumentasi untuk kode generator. Registrasikan gate structure:check.

## Pemetaan agregat

Kunci lokal berlaku di dalam satu database tenant. Aplikasi mengisi `company_id` pada dokumen PT. Project wajib pada setiap baris jurnal, dengan nama `project` pada VOUCHER_LINE dan GL_ENTRY. BU diturunkan dari jalur organisasi. Master grup seperti ITEM memakai pembatasan PT bila diperlukan. Identitas dari IAM dipetakan melalui `APP_USER.identity_ref`.

| Agregat PM | Tabel atau padanan yang digunakan | Kunci dan kendala |
|---|---|---|
| Identitas | APP_USER, ROLE, USER_ROLE_ASSIGNMENT, ROLE_PERMISSION. Sesi, undangan dan keanggotaan tenant di IAM. | identity_ref unik, role aktif dalam lingkup dan waktu penugasan. |
| Master | ITEM, ITEM_GROUP, UOM, ITEM_UOM, UOM_CONVERSION, ITEM_PRICE, SUPPLIER, CUSTOMER | item_code unik dalam grup, barcode ternormalisasi unik bila diisi. Jangan hapus master terpakai. |
| BOM dan costing | BOM_VERSION, BOM_ITEM, BOM_OPERATION, COST_RATE dan COST_SCENARIO | Satu revisi aktif per produk dan lingkup efektif. Tolak siklus dan interval tarif bertumpuk. |
| Stok | STOCK_BALANCE, STOCK_LEDGER_ENTRY, STOCK_ENTRY, STOCK_RECONCILIATION dan baris | Saldo unik per PT, gudang, item, project. Urutan kartu berdasarkan posting_datetime dan sle_seq. Kunci sumber per baris, jenis efek, sisi mutasi dan versi posting. |
| Penjualan | QUOTATION → SALES_ORDER → DELIVERY_NOTE → SALES_INVOICE. POS terhubung ke jalur ini. | Nomor final sesuai seri. Indeks PT, pelanggan dan jatuh tempo. Retur melalui is_return dan return_against. |
| Pengadaan | MATERIAL_REQUEST, SUPPLIER_QUOTATION, PURCHASE_ORDER, PURCHASE_RECEIPT, PURCHASE_INVOICE, PAYMENT_ENTRY | Cek nomor faktur pemasok per PT, sisa kuantitas per baris, supplier hold, jenis belanja dan bukti. |
| Kas dan buku | ACCOUNT, BANK_ACCOUNT, PAYMENT_ENTRY_REFERENCE, VOUCHER, POSTING_BATCH, GL_ENTRY, BANK_RECON_MATCH | Kode akun unik per PT. Satu dampak per sumber/peristiwa. Kelompok pencocokan 1:1 atau 1:N tidak boleh menggunakan nilai dua kali. |
| Toko dan CRM | CHANNEL_ORDER, SHIPMENT, SERVICE_BOOKING, CUSTOMER dan poin | Slug unik pada domain, token publik terbatas, kontrol kuota dan slot atomik. |
| Kanal dan operasi | INTEGRATION_MESSAGE, INTEGRATION_ATTEMPT, ORG_UNIT dan tugas | Per koneksi dan ID eksternal. Indeks status/jadwal dan pelaksana/tenggat. |
| SDM | Pegawai, roster, kehadiran, koreksi, batch dan slip | Satu final per PT, karyawan dan periode. Satu pengurangan per angsuran. |
| Platform dan layanan | Metadata di erp_master. Workflow, audit bisnis, impor, outbox dan pekerjaan bisnis tetap lokal. Billing layanan tersendiri. | Unik berdasarkan penyedia/akun/event dan PT/aktor/operasi/kunci. Pisahkan permintaan AI dari aksi aplikasi. |

## Resolusi tenant dan operasi database

1. Autentikasi aktor atau layanan. Validasi hubungan identitas dengan tenant dan domain. Gunakan koneksi kontrol terpisah ke `erp_master` atau cache yang masih sah. Jangan menerima rute atau kredensial dari klien.
2. Baca TENANTS dan rute primer tunggal TENANT_DB_ROUTES. Hanya `ACTIVE` dengan `migration_status = READY`, versi kompatibel dan rute valid yang melanjutkan permintaan bisnis. Bekukan saat status tidak dapat dibuktikan. Batalkan cache dan pool lama pada perubahan status, rute atau kredensial.
3. Ambil rahasia melalui `secret_ref`. Gunakan pool terbatas per tenant dan versi rute. Role tenant hanya boleh terhubung ke database sendiri. Sisakan kapasitas untuk kendali, migrasi dan pemulihan. Jumlah batas pool seluruh replika harus sesuai anggaran node.
4. Terapkan izin aksi dan scope PT, project, tanggal, gudang dan pemilik objek di layanan. Kunci saldo dalam urutan tetap. Tulis fakta, nomor, audit dan outbox pada satu transaksi lokal. Transaksi antar-PT dalam grup memakai dua sisi di database yang sama.
5. Worker, ekspor, webhook dan percobaan ulang menjalankan resolusi yang sama sebelum mengakses data. Pisahkan namespace objek dan cache. Catat tenant dan ID korelasi di log operasional tanpa menambah tenant_id ke tabel bisnis.
6. Dukungan operator memerlukan persetujuan tenant, alasan, masa berlaku, mode dan cakupan. Periksa ulang setiap aksi dan korelasikan audit platform dengan audit lokal. Saat akses dicabut, hentikan sesi.

| Operasi | Urutan dan bukti |
|---|---|
| Provisioning | Daftarkan sebagai PROVISIONING, klon `erp_tenant_template` mutakhir, buat role terisolasi, sinkronkan katalog dan seed. Uji integritas dan koneksi sebelum ACTIVE/READY. Catat setiap langkah. |
| Katalog | Runner resmi menyelaraskan CURRENCY, LOCALE, PERMISSION dan SYSTEM_MODULE dengan versi global. Verifikasi checksum dan LOCAL_CATALOG_VERSION. Aplikasi tenant hanya membaca katalog hasil sinkronisasi. |
| Migrasi | Uji template dahulu, lalu kelompok kecil tenant ACTIVE. Tandai MIGRATING, kunci eksekusi, migrasikan, verifikasi dan majukan schema_version hanya sesudah sukses. Kegagalan menyimpan versi sukses terakhir, menandai MIGRATION_FAILED dan menahan operasi bisnis tenant itu sampai pemulihan. |
| Pemulihan | Uji pemulihan ke tujuan terisolasi. Bila menggunakan arsip WAL fisik, pulihkan klaster terpisah ke titik waktu, lalu pindahkan hanya database target. Periksa checksum, versi, role, ledger dan akses. Tutup koneksi lama sebelum mengganti rute. |
| Pindah node | Hentikan tulisan secara terkendali, sinkronkan selisih akhir, cocokkan jumlah dan nilai kendali, ganti rute primer, kosongkan cache/pool, uji dan buka kembali. Rute lama tidak boleh menerima tulisan paralel. |

## Akses dan keamanan

| Peran awal | Usulan kemampuan yang perlu dipetakan ke DOC-22 |
| --- | --- |
| Pemilik | Pengaturan, akses, paket, supervisi, laporan. Tetap tunduk pada maker-checker. |
| Admin operasional | Katalog, outlet, kontak, proyek dan konfigurasi non-sensitif sesuai cabang. |
| Manajer/supervisor | Review exception, otorisasi sesuai kebijakan, laporan operasional cabang. |
| Kasir/sales | Register yang ditugaskan, penjualan dan kontak minimum. Akses harga biaya, refund, dan void merupakan izin terpisah. |
| Gudang | Stok, transfer, penerimaan, produksi dan opname sesuai lokasi. |
| Keuangan | Pisahkan ACCOUNTANT untuk PE, GROUP_TREASURY untuk rekonsiliasi dan FIN_ADMIN untuk konfigurasi. Payout dan ekspor berizin terpisah. |
| HR/operasional | Lokasi/shift/roster. HR mendapat izin eksplisit untuk gaji, bukti, dan enrollment. |
| Viewer dan pegawai | Viewer baca sesuai scope. Pegawai melihat portal dan dokumen sendiri. |

Contoh izin tambahan yang perlu diselaraskan dengan DOC-22 meliputi inventory.transfer.ship, accounting.invoice.issue, payroll.finalize, finance.payout.request serta hak read-cost/export terpisah. Identitas dan tenant dari sesi server, cabang dari membership yang valid. Default deny, query per tenant, uji setiap kombinasi izin kritis. Usulan integrasi IAM menyimpan hash sesi opaque di server dan cookie __Host-alirgo dengan Secure, HttpOnly, Path=/, SameSite=Lax. Argon2id, rate limit, rotasi sesi setelah login/perubahan hak, verifikasi Origin/CSRF, step-up untuk rekening payout, perubahan identitas, dan tindakan sensitif.

Atur CSP dan header keamanan, TLS, penyimpanan rahasia di server, versi/rotasi credential konektor, validasi unggahan dan pemeriksaan file sebelum unduh. OAuth memakai state dan PKCE jika didukung, scope minimum, penyimpanan token terenkripsi dan revoke saat disconnect. Outbound hanya menuju tujuan terotorisasi dengan validasi skema, DNS, redirect, timeout, dan batas ukuran. Log menyimpan actor ID, resource ID, action, requestId, status, versi dan diff teredaksi. Pisahkan cakupan audit, HR, dan dokumen transaksi.

## Operasi dan konfigurasi

- Posting menulis data domain dan outbox dalam transaksi sama. Worker mengklaim dengan FOR UPDATE SKIP LOCKED, lease dan heartbeat. Retry jitter dengan batas, dead letter, pemulihan manual yang diaudit, dan kunci unik dedupe. Ukur umur antrean dan jumlah gagal.
- Cache agregat dashboard menurut tenant/PT/scope/cabang/rentang, dengan coalescing per key bila pengukuran membuktikan perlu. Invalidasi atau naikkan versi setelah commit. Saldo dan izin operasi memakai sumber primer.
- config/env.manifest.json memuat nama, scope, secret, required dan default. Usulan kunci awal MASTER_DATABASE_URL untuk resolver saja, referensi rahasia per rute, SESSION_SECRET, APP_ORIGIN, STORAGE_BUCKET dan storage credentials. Client hanya menerima konfigurasi publik Vite. CI memeriksa drift, key yatim, duplikasi dan kebocoran.
- Seed lokal oleh runner berupa satuan, role awal dan COA. Demo/QA dipisah, deterministik, idempotent, transaksional, tanpa ketergantungan eksternal, dan ditolak produksi. Jalankan dataset dua tenant dengan cabang, stok, dokumen dan variasi izin.
- /healthz menguji proses, /readyz dependensi. Catat requestId dan release di API/worker. Pantau p95 latensi, error rate, koneksi DB, backlog, mismatch settlement, hasil impor, serta penolakan presensi. Lindungi log dari PII dan redaksi payload. Gunakan alert berdasarkan dampak dan runbook. Konfigurasi SPF/DKIM/DMARC bila kanal email diaktifkan.
- CI frozen lockfile lalu lint, typecheck, unit, integrasi DB, security, env/structure/ui check, build dan E2E. Promosikan artefak yang sama. Migrasi expand → batch backfill → verify → contract dengan lock dan uji data lama. Catat backup/restore, rollback kode yang kompatibel, smoke dan metrik pascarilis.

## Kamus entitas DOC

DOC-06 dan DOC-20 memuat 149 entitas termasuk `TENANT_DATABASE` sebagai batas konseptual. Tabel di bawah merangkum 148 entitas beratribut dan memisahkan sembilan usulan workflow DOC-24. Baca rincian tipe, kardinalitas dan kebijakan di ERD sumber. Kolom FK menunjukkan nama medan lokal. Untuk daftar berpasangan, periksa aturan komposit di DOC. Tanda * pada kunci berarti rekomendasi gabungan ketika diagram tidak menandai PK.

### Kendali platform di erp_master (8)

| Entitas | Kunci primer | Referensi lokal (FK) | Atribut lain yang ditandai unik dalam ERD |
|---|---|---|---|
| `TENANTS` | tenant_id | — | tenant_code |
| `TENANT_DB_ROUTES` | route_id | tenant_id | db_name |
| `TENANT_DOMAINS` | domain_id | tenant_id | domain_name |
| `PROVISIONING_AND_MIGRATION_LOGS` | log_id | tenant_id | — |
| `GLOBAL_CATALOG_VERSION` | catalog_code, version | — | — |
| `PLATFORM_ADMIN` | admin_id | — | identity_ref |
| `SUPPORT_ACCESS_SESSION` | session_id | tenant_id, platform_operator_id | — |
| `PLATFORM_AUDIT_EVENT` | event_id | tenant_id, support_session_id | — |

### Aplikasi, organisasi dan pembukuan lokal (68)

| Entitas | Kunci primer | Referensi lokal (FK) | Atribut lain yang ditandai unik dalam ERD |
|---|---|---|---|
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

### Operasional dan dokumen keuangan lokal (72)

| Entitas | Kunci primer | Referensi lokal (FK) | Atribut lain yang ditandai unik dalam ERD |
|---|---|---|---|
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

### Workflow lokal usulan DOC-24 (9)

| Entitas | Kunci primer | Referensi lokal (FK) | Atribut lain yang ditandai unik dalam ERD |
|---|---|---|---|
| `WORKFLOW_STATE_MASTER` | state_master_id | — | code |
| `WORKFLOW_ACTION_MASTER` | action_master_id | — | code |
| `WORKFLOW` | workflow_id | company_id, supersedes_workflow_id, published_by | — |
| `WORKFLOW_STATE` | workflow_state_id | workflow_id, state_master_id, escalation_role_id | — |
| `WORKFLOW_TRANSITION` | transition_id | workflow_id, from_state_id, action_master_id, to_state_id, allowed_role_id | — |
| `WORKFLOW_INSTANCE` | instance_id | company_id, project_id, workflow_id, current_state_id, initiator_id | — |
| `WORKFLOW_TASK` | task_id | instance_id, workflow_state_id, allowed_role_id, closed_by | — |
| `WORKFLOW_ACTION_LOG` | log_id | instance_id, transition_id, from_state_id, to_state_id, actor_id, acting_role_id, on_behalf_of | — |
| `WORKFLOW_DELEGATION` | delegation_id | company_id, delegator_id, delegate_id | — |


## Rancangan tabel tambahan

Seluruh tabel berikut merupakan **usulan** untuk melengkapi alur PM. Ini kamus logis untuk peninjauan skema. Jumlah tabel fisik, pemisahan layanan dan DDL perlu persetujuan teknis. Layanan tagihan langganan menyimpan paket, order dan pembayaran platform di penyimpanan tersendiri. Hak baca pengguna diperoleh dari layanan tersebut. CREDIT_LEDGER di tenant digunakan untuk pemakaian lokal dan rekonsiliasi.

| Konvensi | Ketentuan rancangan |
|---|---|
| Identitas | Setiap entitas baru memiliki PK UUID `<nama_tabel>_id`. ID referensi lokal UUID memakai FK ke PK terkait. Nama ringkas seperti register_id, transfer_item_id, scenario_id dan baseline_id merujuk POS_REGISTER, STOCK_TRANSFER_ITEM, COST_SCENARIO dan PROJECT_COST_BASELINE. |
| Lingkup | Dokumen dan master PT mempunyai company_id wajib meski tidak diulang di daftar. Baris anak mengikuti header dengan FK komposit bila membawa PT. ID sumber polimorfik, ID eksternal dan `*_ref` diperiksa adapter atau layanan pemilik. |
| Kontrol | `U(...)` berarti UNIQUE gabungan di dalam database. Indeks FK dan kolom filter utama. Cek status dengan daftar nilai. Kolom wajib NOT NULL, kecuali relasi bersyarat, bukti opsional atau hasil tahap yang belum berjalan. Gunakan RESTRICT untuk data yang telah dirujuk. |
| Tipe | Tanggal bisnis date, waktu kejadian timestamptz, kode text, snapshot jsonb tervalidasi, versi integer positif, penghitung integer, nilai dan kuantitas sesuai DOC-20. Tarif dan rasio memakai decimal presisi tetap. |
| Histori | Catat created_by, created_at, status jika bertahap, updated_by, updated_at dan row_version untuk data yang dapat diubah. Fakta ledger dan event hanya ditambahkan. Master terpakai dinonaktifkan. Hubungkan efek posting ke voucher atau posting batch dan simpan korelasi audit. |


### Konteks antarmuka dan operasi bersama

| AL | Tabel usulan | Kolom khusus | Kendala dan aturan |
|---|---|---|---|
| 01/04 | `OUTLET` | code, name, project_id, warehouse_id, timezone | U(company_id,code). Periksa project berlaku dan gudang se-PT. |
| 03/05 | `MODULE_PREFERENCE` | user_id, module_code, visible | U(user_id,company_id,module_code). Tidak memberi hak. |
| 08 | `SUPPORT_TICKET` | user_id, category, severity, steps, expected, actual, attachment_id | Batasi pembaca dan bukti. Indeks status/waktu. |
| 27 | `IMPORT_BATCH` | kind, attachment_id, file_hash, template_version, preview_version, actor_id | U(company_id,kind,file_hash,preview_version). Kunci commit. |
| 27 | `IMPORT_ERROR` | import_batch_id, row_no, column_key, error_code, safe_value | U(import_batch_id,row_no,column_key,error_code). Redaksi data sensitif. |
| 06/27 | `IDEMPOTENCY_KEY` | actor_id, operation, request_key, request_hash, result_ref | U(company_id,actor_id,operation,request_key). Pisahkan tahap pra-PT. |
| 06/43 | `OUTBOX_EVENT` | event_key, source_type, source_id, payload_version, available_at | U(event_key). Indeks status/available_at. |
| 27/43 | `ASYNC_JOB` | outbox_event_id, kind, attempt, lease_until, run_after, owner_id | U(outbox_event_id,kind). Batas percobaan dan periksa izin ulang. |
| 07/32/43 | `WEBHOOK_INBOX` | integration_id, external_event_id, payload_hash, received_at | U(integration_id,external_event_id). Verifikasi sebelum proses. |

### Stok, pengadaan dan distribusi

| AL | Tabel usulan | Kolom khusus | Kendala dan aturan |
|---|---|---|---|
| 20/21 | `ITEM_OPTION` | item_id, option_group, option_code, mapped_item_id, price_delta | U(item_id,option_group,option_code). Periksa siklus komponen. |
| 20 | `BUNDLE_COMPONENT` | item_id, component_item_id, qty, uom_id | U(item_id,component_item_id). Cegah referensi diri dan siklus. |
| 15/22 | `STOCK_RESERVATION` | stock_balance_id, source_line_id, qty, expires_at | U(stock_balance_id,source_line_id). Lepaskan sekali saat batal atau terpenuhi. |
| 23 | `STOCK_TRANSFER` | source_warehouse_id, transit_warehouse_id, target_warehouse_id, project_id, document_no | U(company_id,document_no). Tiga lokasi berbeda, satu PT. |
| 23 | `STOCK_TRANSFER_ITEM` | stock_transfer_id, line_no, item_id, shipped_qty, batch_id, stock_entry_item_id | U(stock_transfer_id,line_no). Jumlah dikirim positif saat ship. |
| 23 | `STOCK_TRANSFER_RECEIPT` | transfer_item_id, stock_entry_item_id, received_qty, damaged_qty, reason | U(stock_entry_item_id). Total diterima dan kerusakan disetujui ≤ dikirim. |
| 24/25 | `LANDED_COST_VOUCHER` | project_id, document_no, currency_code, basis, preview_hash, voucher_id | U(company_id,document_no). Tolak basis nol dan versi usang. |
| 24/25 | `LANDED_COST_CHARGE` | landed_cost_voucher_id, purchase_invoice_item_id, allocated_amount, evidence_id | Kunci sisa bukti agar biaya yang dikapitalisasi tidak ganda. |
| 24/25 | `LANDED_COST_ALLOCATION` | charge_id, purchase_receipt_item_id, weight, stock_amount, cogs_amount, wip_amount | U(charge_id,purchase_receipt_item_id). Total alokasi sama dengan biaya. |

### Penjualan, layanan dan kanal

| AL | Tabel usulan | Kolom khusus | Kendala dan aturan |
|---|---|---|---|
| 10 | `POS_REGISTER` | outlet_id, code, printer_ref | U(outlet_id,code). Perangkat harus ditugaskan. |
| 10 | `POS_SHIFT` | register_id, opened_by, opened_at, opening_amount, counted_amount, closed_at | U(register_id) saat OPEN. Hitung fisik wajib sebelum tutup. |
| 10 | `POS_CART` | shift_id, cart_no, cart_version, snapshot, held_at | U(shift_id,cart_no). Lindungi versi saat resume. |
| 10/11 | `POS_ORDER` | shift_id, cart_id, customer_id, receipt_no, sales_invoice_id, total_amount | U(cart_id) dan U(company_id,receipt_no). Piutang wajib pelanggan. |
| 10 | `POS_ORDER_ITEM` | pos_order_id, line_no, item_id, uom_id, qty, unit_price, discount_amount, tax_amount | U(pos_order_id,line_no). Bekukan harga saat checkout. |
| 11 | `POS_TENDER` | pos_order_id, line_no, mode_of_payment_id, amount, payment_entry_id | U(pos_order_id,line_no). Bandingkan total dengan tagihan dan kembalian. |
| 12 | `SERVICE_TABLE` | outlet_id, code, active_cart_id | U(outlet_id,code). Klaim dengan versi. |
| 12 | `KITCHEN_TICKET` | cart_id, cart_line_ref, revision, station_code, issued_at | U(cart_id,cart_line_ref,revision,station_code). |
| 15/16 | `STOREFRONT_REVISION` | outlet_id, slug, revision, content_snapshot, published_at | U(outlet_id,revision). Satu publikasi aktif per domain/slug. |
| 15/43 | `CHANNEL_ORDER` | integration_id, external_order_id, sales_order_id, last_event_at, expires_at | U(integration_id,external_order_id). Konektor internal untuk toko sendiri. |
| 16 | `SHIPMENT` | delivery_note_id, provider_code, awb, quote_ref, quote_expires_at | U(provider_code,awb) bila tersedia. Tarif aktif saat pilih. |
| 17 | `BOOKING_SLOT` | resource_ref, starts_at, ends_at, capacity | Akhir sesudah awal. Cegah tumpang tindih sumber tunggal. |
| 17 | `SERVICE_BOOKING` | booking_slot_id, customer_id, seats, expires_at, project_id | Kunci slot. Jumlah aktif ≤ kapasitas. |
| 17 | `SERVICE_ORDER` | booking_id, assignee_id, evidence_id, completed_at, sales_invoice_id | Bukti sebelum selesai. Cegah tagihan ganda. |
| 18 | `LOYALTY_LEDGER` | customer_id, source_event, points_delta, reverses_id | U(customer_id,source_event). Pembalikan merujuk entri lama. |
| 18 | `PROMOTION` | code, valid_from, valid_to, quota, customer_limit | U(company_id,code). Periksa periode dan kuota. |
| 18 | `PROMOTION_REDEMPTION` | promotion_id, customer_id, source_order_id, redeemed_at | U(promotion_id,source_order_id). Kurangi kuota secara atomik. |

### Kas, pembayaran eksternal dan rekonsiliasi

| AL | Tabel usulan | Kolom khusus | Kendala dan aturan |
|---|---|---|---|
| 11/32 | `PROVIDER_ACCOUNT` | integration_id, external_ref, currency_code, clearing_account_id | U(integration_id,external_ref,currency_code). Akun posting lokal. |
| 11/32 | `EDC_TERMINAL` | provider_account_id, terminal_no, outlet_id | U(provider_account_id,terminal_no). Verifikasi outlet. |
| 30/32 | `CLEARING_PAYMENT` | provider_account_id, external_payment_id, terminal_id, payment_entry_id, gross_amount | U(provider_account_id,external_payment_id). Cocokkan mata uang. |
| 32 | `SETTLEMENT` | provider_account_id, external_batch_id, settled_on, currency_code, net_amount, difference_amount | U(provider_account_id,external_batch_id). Tahan selisih. |
| 32 | `SETTLEMENT_LINE` | settlement_id, external_line_ref, clearing_payment_id, gross_amount, fee_amount, refund_amount, hold_amount, adjustment_amount | U(settlement_id,external_line_ref). Pisahkan koreksi bertanda. |
| 32 | `PAYOUT_ACCOUNT` | bank_account_id, provider_account_id, verified_version, verified_by, verified_at | Verifikasi gugur bila rekening berubah. Pemeriksa independen. |
| 32 | `PAYOUT` | payout_account_id, verified_version, request_ref, currency_code, amount, voucher_id | U(company_id,request_ref). Nominal positif, cek saldo sebelum kirim. |
| 32 | `PAYOUT_ALLOCATION` | payout_id, settlement_id, amount | U(payout_id,settlement_id). Satu PT, akun penyedia dan mata uang. |
| 32 | `PAYOUT_EVENT` | payout_id, provider_event_ref, occurred_at, event_type | U(payout_id,provider_event_ref). Riwayat tak diubah. |
| 32 | `EXTERNAL_BALANCE` | provider_account_id, business_date, currency_code, opening_amount, closing_amount, evidence_id | U(provider_account_id,business_date,currency_code). Hitung ulang ekspektasi. |

### Produksi dan biaya

| AL | Tabel usulan | Kolom khusus | Kendala dan aturan |
|---|---|---|---|
| 26 | `WORKSTATION` | code, warehouse_id, capacity, calendar_ref | U(company_id,code). Periksa ketersediaan saat release. |
| 26/28 | `BOM_VERSION` | item_id, revision, valid_from, valid_to, target_qty, uom_id | U(company_id,item_id,revision). Jangan ubah revisi terpakai. |
| 26 | `BOM_ITEM` | bom_version_id, line_no, item_id, qty, uom_id, yield_ratio | U(bom_version_id,line_no). Hasil lebih dari nol dan maksimal satu. |
| 26 | `BOM_OPERATION` | bom_version_id, step_no, workstation_id, labor_seconds, machine_seconds | U(bom_version_id,step_no). Durasi nonnegatif. |
| 26 | `PRODUCTION_ORDER` | project_id, document_no, bom_version_id, baseline_id, target_qty, source_warehouse_id, wip_warehouse_id, target_warehouse_id, planned_start_at, planned_end_at | U(company_id,document_no). Kunci revisi dan jadwal. |
| 26 | `PRODUCTION_MATERIAL` | production_order_id, bom_item_id, stock_entry_item_id, movement_kind, qty, batch_id | U(stock_entry_item_id). ISSUE atau RETURN, batasi pengembalian. |
| 26 | `PRODUCTION_OUTPUT` | production_order_id, output_ref, stock_entry_item_id, batch_id, accepted_qty, rejected_qty, recovered_amount | U(production_order_id,output_ref). Pisahkan hasil utama, hasil samping dan scrap. |
| 26 | `JOB_CARD` | production_order_id, bom_operation_id, run_no, workstation_id, operator_id | U(production_order_id,bom_operation_id,run_no). Catat pengerjaan ulang. |
| 26/28 | `JOB_TIME_LOG` | job_card_id, resource_ref, starts_at, ends_at, break_seconds, cost_rate_id, applied_rate | Waktu bersih positif dan tanpa tumpang tindih untuk sumber eksklusif. |
| 28 | `COST_RATE` | resource_ref, cost_kind, valid_from, valid_to, hourly_rate, currency_code | U(company_id,resource_ref,cost_kind,valid_from). Periode tidak bertumpuk. |
| 28 | `COST_SCENARIO` | project_id, bom_version_id, revision, target_qty, as_of, target_margin | Kunci versi input. Target margin di bawah satu. |
| 28 | `COST_CALCULATION` | scenario_id, input_hash, material_amount, operation_amount, overhead_amount, recovered_amount, unit_cost | U(scenario_id,input_hash). Simulasi tanpa efek buku. |
| 28/40 | `PROJECT_COST_BASELINE` | project_id, item_id, calculation_id, revision, approved_by, approved_at | U(company_id,project_id,item_id,revision). Simpan riwayat acuan. |

### Operasi, SDM dan layanan tambahan

| AL | Tabel usulan | Kolom khusus | Kendala dan aturan |
|---|---|---|---|
| 40 | `PROJECT_TASK` | project_id, assignee_id, due_at, priority, completed_at | Indeks assignee_id,due_at. Cek akses ke project. |
| 40 | `CALENDAR_EVENT` | owner_id, project_id, starts_at, ends_at, visibility, external_ref | Acara pribadi dibatasi ke pemilik. Putus koneksi menghentikan sinkronisasi. |
| 41/42/43 | `INTEGRATION` | kind, provider, external_account_ref, secret_ref | U(company_id,provider,external_account_ref). Simpan referensi rahasia. |
| 41 | `CONTENT_POST` | integration_id, revision, scheduled_at, approved_version, provider_post_ref | Terbitkan hanya versi disetujui. Indeks status dan jadwal. |
| 42 | `COMMUNICATION_DELIVERY` | integration_id, template_ref, recipient_ref, source_event, sent_at | U(integration_id,source_event,recipient_ref). Cek opt-out saat pengiriman. |
| 43 | `CHANNEL_LISTING` | integration_id, external_sku, item_id, warehouse_id | U(integration_id,external_sku). Tolak pemetaan ambigu. |
| 44 | `COMMUNITY_EVENT` | starts_at, capacity, organizer_id | Kunci kapasitas selama pemesanan. |
| 44 | `EVENT_TICKET` | community_event_id, registration_ref, ticket_hash, checked_in_at | U(ticket_hash). Satu check-in setelah pembayaran. |
| 50 | `EMPLOYEE` | user_id, employee_no, effective_from, effective_to | U(company_id,employee_no). Batasi akses payroll. |
| 50 | `ROSTER` | employee_id, work_date, shift_ref, starts_at, ends_at, location_ref | U(employee_id,work_date,shift_ref). Ikat shift malam ke tanggal mulai. |
| 51 | `ATTENDANCE_EVENT` | roster_id, external_ref, occurred_at, event_type, evidence_id | U(roster_id,external_ref). Pisahkan bukti biometrik sesuai D-03. |
| 51 | `ATTENDANCE_CORRECTION` | attendance_event_id, proposed_at, reason, approved_by | Perubahan efektif setelah persetujuan. Pertahankan asli. |
| 52 | `PAYROLL_BATCH` | period_start, period_end, rule_version, posting_batch_id | Periksa periode dan versi rumus sebelum finalisasi. |
| 52 | `PAYROLL_ITEM` | payroll_batch_id, employee_id, period_start, period_end, gross_amount, deduction_amount, net_amount | U(company_id,employee_id,period_start,period_end) ketika final. |
| 52 | `LOAN_INSTALLMENT` | loan_ref, employee_id, installment_no, payroll_item_id, amount | U(loan_ref,installment_no). Potong satu kali. |
| 60 | `AI_PROPOSAL` | actor_id, target_ref, snapshot_hash, expires_at, approved_by, execution_ref | U(execution_ref) jika terisi. Validasi hak dan versi ulang. |
| 61 | `STUDIO_ASSET` | owner_id, job_id, attachment_id, license_ref | U(job_id,attachment_id). Privat sampai disetujui terbit. |
| 07/61 | `CREDIT_LEDGER` | account_ref, source_event, kind, delta, occurred_at | U(account_ref,source_event,kind). Reservasi wajib berujung debit atau pelepasan. |

---

[Sebelumnya](02-alur-dan-aturan.md) · [Indeks](README.md) · [Berikutnya](04-kontrak-api.md)
