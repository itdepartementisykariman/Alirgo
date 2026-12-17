# 04 · Kontrak API

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [04-kontrak-api](../Reference%20PM/04-kontrak-api) · [DOC-02](../DOC/DOC-02_SRS_Accounting-System-Requirements.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-12](../DOC/DOC-12_EHG_Engineering-Handover-Guide.md) · [DOC-17](../DOC/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md) · [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md) · [DOC-22](../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md) · [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md)

Rancangan untuk W0. Tabel kelompok mengikuti 15 kelompok AL dan operasi lintas modul PM. Delapan bentuk awal dilengkapi kontrak penyelesaian dana, persediaan, biaya, produksi dan persetujuan.

Base /api/v1. JSON UTF-8, OpenAPI dan skema Zod menjadi target validasi W0. Path di bawah relatif terhadap base. Semua nama teknis memakai kebab-case untuk path dan camelCase untuk DTO. Waktu berupa RFC 3339, tanggal bisnis YYYY-MM-DD, uang dan kuantitas presisi berupa string angka. Publikasi kontrak eksternal memerlukan persetujuan. Versi minor menambah field opsional, perubahan yang mematahkan klien memakai versi baru.

## Aturan request dan respons

| Hal | Kontrak |
| --- | --- |
| Akses | Cookie sesi + CSRF/Origin untuk mutasi first-party. Cabang pada query/body merupakan pilihan operasi yang diperiksa terhadap membership. Ganti usaha lintas tenant memerlukan keanggotaan yang sah dan pembentukan ulang konteks melalui IAM. Rotasi sesi, validasi ulang rute dan hapus konteks lama. Switcher standar ERP hanya memilih Company di dalam tenant. |
| Daftar | page ≥ 1, pageSize default 25 maksimum 100, q maksimum 120 karakter, sort allowlist misalnya -issuedAt, filter scalar terdefinisi per rute. ID sebagai tie-breaker. Daftar mengembalikan data dan meta page/pageSize/total. Ringkasan dan ekspor diterapkan terhadap seluruh hasil yang lolos filter. |
| Detail | 200 dengan data dan version. Create 201. Pekerjaan async 202 dengan jobId dan URL pemantauan. |
| Versi dan idempotensi | PATCH dan perintah dokumen membawa If-Match dengan ETag resource. Posting, bayar, checkout, refund, commit, payout dan publish perlu Idempotency-Key. Kunci dipisahkan per tenant, PT, aktor dan operasi serta diikat ke hash payload. Dokumen sumber memiliki kunci unik tambahan agar pergantian aktor tidak menggandakan efek. Replay payload sama mengembalikan hasil asli sebelumnya. Payload berbeda menghasilkan 409. Hasil persisten dicatat atomik dengan efek lokal dan outbox. |
| Kesalahan | 400 INVALID_REQUEST, 401 SESSION_REQUIRED, 403 FORBIDDEN/ENTITLEMENT_REQUIRED, 404 RESOURCE_NOT_FOUND, 409 VERSION_CONFLICT/INVALID_TRANSITION/INSUFFICIENT_STOCK/IDEMPOTENCY_CONFLICT, 422 VALIDATION_FAILED, 429 RATE_LIMITED, 503 SERVICE_UNAVAILABLE. Resource tenant lain menghasilkan 404. |
| File | Upload memberi attachmentId berstatus scanning/ready/rejected. Allowlist mime dan size per operasi, periksa isi file. Akses objek privat terikat izin dan expiry. Ekspor besar menghasilkan job dan file sementara. |

Jika validasi gagal, arahkan fokus ke isian pertama yang perlu diperbaiki.


```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Periksa jumlah barang.",
    "fields": [{"path":"lines.0.quantity","code":"POSITIVE_REQUIRED"}],
    "requestId": "req_01"
  }
}
```

**Konteks server.** Kontrol autentikasi menggunakan koneksi terpisah. Untuk data bisnis, validasi tenant ACTIVE dan migrasi READY melalui `erp_master` atau cache tervalidasi sebelum koneksi. Jika status atau rute tidak dapat diverifikasi, hentikan eksekusi. Pilihan `branchId` diperiksa terhadap PT dan scope terotorisasi. Cabang tidak menjadi tenant baru. Sistem tidak menerima host, dbName, dbUser atau secret dari DTO bisnis. Job, ekspor dan log membawa identitas tenant.

**Representasi uang.** Field berakhiran `Minor` adalah string bilangan bulat satuan minimum mata uang sesuai metadata kontrak, kuantitas dan tarif presisi adalah string desimal. Konversi tepat satu kali di batas API menggunakan skala mata uang. Jangan menafsirkan presisi tampilan sebagai skala minor. Simpan nilai transaksi dalam numeric sesuai ACCOUNTING_SETUP.

## Batas otorisasi dan pemetaan

| Permintaan | Kontrak penerapan |
|---|---|
| Login dan konteks | Usulan `POST /sessions/active-company` dengan `companyId` dan `projectId` opsional mengubah konteks di tenant yang sama. `/sessions/active-tenant` hanya berlaku pada jalur IAM berizin. `POST /tenants` adalah aksi operator platform. Endpoint ini tidak menerima parameter koneksi dari aplikasi bisnis. |
| Cabang | `branchId` merujuk lokasi terdaftar. Periksa pemetaan PT, project efektif dan gudang. Dokumen lintas project memeriksa setiap baris. UI tidak boleh memperluas scope dengan menghilangkan filter. |
| Pembayaran dan tagihan | `/invoices` → SI, `/vendor-bills` → PI, `/payment-allocations` → PE dan referensi. Otorisasi di Accounting. `void` pada faktur terposting memerlukan pembalik yang sah. |
| Posting | Periksa izin dan scope sebelum replay. Jika hash cocok dan sudah selesai, kembalikan respons tersimpan sebelum mengecek ulang versi lama. Jika baru, cek If-Match, kunci sumber dan validasi lagi. Simpan efek, respons serta outbox dalam satu transaksi. |
| Identitas eksternal | Untuk webhook, cocokkan akun integrasi dan tenant dari registrasi tepercaya. Etalase memakai host/slug terdaftar dan token terbatas. Jangan gunakan tenant dari payload sebagai otoritas. |
| Gangguan | Saat rute tidak terverifikasi, tahan akses dan kembalikan 503 tanpa rincian koneksi. Tolak sesi tidak sah dengan 401, larang aksi di luar peran dengan 403, sembunyikan objek di luar lingkup dengan 404. |

## Endpoint dan tindakan


Pola master yang diizinkan memakai GET/POST collection, GET/PATCH detail, POST detail/archive dan restore jika kebijakan mengizinkan. Dokumen memakai POST /{id}/actions/{action} dengan validasi transisi. Operasi di bawah merupakan permintaan acuan PM. Operasi berlabel perluasan masih berupa rancangan, belum menjadi kontrak produksi.

| Kelompok asli | Resource dan operasi | Pemetaan desain |
|---|---|---|
| AL-01/03/05 | POST /sessions dan /sessions/active-tenant, GET /session, DELETE /session, GET/POST /tenants, PATCH /module-preferences, GET /search dan /notifications, PATCH /profile, POST /profile/contact-verifications, /profile/password-change dan /invitations, /roles dan /memberships sebagai master berizin. | **Platform**. APP_USER, ROLE, USER_ROLE_ASSIGNMENT. Keanggotaan dan profil terikat identitas tepercaya. Operasi tenant hanya melalui service kontrol. |
| AL-02/35 | GET /dashboard, /reports/{kind}. Parameter from, to, branchId, channel, cashierId sesuai jenis. POST /exports dengan kind, filter dan format. | **Laporan**. REPORT_DEFINITION, REPORT_EXPORT_JOB dan GL_ENTRY. Filter PT dan ORG_UNIT berlaku sebelum agregasi atau ekspor. |
| AL-04/06/07/08 | GET/PATCH /settings/{section}, master /branches, /approval-rules, GET /approvals, POST /approvals/{id}/actions/{approve,reject}, GET /audit-events, /plans, /entitlements, /billing/orders, /storage/usage, POST /billing/checkouts, GET /storage/prune-preview, GET /help/articles, GET/POST /support/tickets. | **Akses dan dukungan**. CFG, APPROVAL_REQUEST, AUDIT_EVENT dan SUPPORT_ACCESS_SESSION. Paket, tagihan langganan dan helpdesk diusulkan sebagai layanan terpisah, tanpa transaksi bisnis di master. |
| AL-10/11/12 | GET/POST /pos/shifts, POST /pos/shifts/{id}/actions/{cash-in,cash-out,close}. /pos/carts dengan hold/resume. POST /pos/checkouts, GET /pos/orders, POST /pos/orders/{id}/actions/{void,reprint}, master /pos/payment-methods dan /pos/printers. /pos/tables dan /pos/kitchen-tickets dengan transition. | **Sales tambahan**. POS_SHIFT, POS_ORDER, POS_ORDER_ITEM dan POS_TENDER. Meja, dapur dan printer adalah perluasan outlet. |
| AL-13/14/18 | /quotes dengan issue/accept/reject/convert, /sales-orders dengan confirm/cancel, /fulfillments dengan post, /invoices dengan issue/send/void, /sales-returns dengan submit/post, /customers dan /vouchers sebagai master, GET /loyalty/ledger. | **Sales dan Accounting**. QUOTATION → SALES_ORDER → DELIVERY_NOTE → SALES_INVOICE. /vouchers pada bagian Sales merujuk promosi. Pisahkan izin dari jurnal. |
| AL-15/16/17 | GET /public/storefronts/{slug}, POST /public/storefronts/{slug}/orders, GET /public/order-status/{token}, /online-orders dengan verify/fulfill/cancel, /storefront/revisions dengan publish, /shipping/origins sebagai master, POST /shipping/quotes, /shipments dengan dispatch, /bookings dengan confirm/cancel, /service-orders dengan assign/complete. | **Sales tambahan**. CHANNEL_ORDER, SHIPMENT dan SERVICE_BOOKING. Validasi slug, token publik dan kuota. Tarif kirim berasal dari adapter. |
| AL-20/21/22/23 | /items, /categories, /units, /unit-conversions, /modifier-groups, /bom-versions, /locations. GET /stock/balances dan /stock/movements, POST /stock/adjustments, /stock/transfers dengan ship/receive, /stock/counts dengan submit/post. | **Stok dan produksi**. ITEM, ITEM_GROUP, UOM, UOM_CONVERSION, BOM_VERSION, WAREHOUSE, STOCK_BALANCE, STOCK_ENTRY dan STOCK_RECONCILIATION. Modifier opsional untuk POS. |
| AL-24/25/26 | /suppliers, /purchase-orders dengan issue/approve/cancel, /goods-receipts dengan post, POST /stock/direct-purchases, /vendor-bills dengan post, /purchase-returns dengan submit/post, /production-orders dengan start/complete/cancel. | **Purchase dan produksi**. SUPPLIER, PURCHASE_ORDER, PURCHASE_RECEIPT, PURCHASE_INVOICE, PRODUCTION_ORDER. Aksi vendor bill melalui verifikasi terpisah. |
| AL-27/28 | GET /import-templates/{kind}, POST /imports, GET /imports/{id} dan /imports/{id}/errors, POST /imports/{id}/actions/commit, POST /costing/calculations, /costing/scenarios, master /costing/rates. | **Impor dan biaya**. IMPORT_BATCH, IMPORT_ERROR, COST_SCENARIO, COST_RATE dan COST_CALCULATION. Simulasi tidak memposting. |
| AL-30/31/32 | /financial-accounts dan /edc-terminals, GET /cash-ledger, POST /cash-movements, /expenses, /payment-allocations, GET /receivables, /payables, /settlements, POST /payouts, /payout-accounts, GET/POST /external-balances. | **Accounting tambahan**. BANK_ACCOUNT, PAYMENT_ENTRY, EDC_TERMINAL, SETTLEMENT, PAYOUT dan EXTERNAL_BALANCE. Periksa mata uang dan rekening. |
| AL-33/34 | /accounts sebagai master, GET /journals, /general-ledger, /trial-balance, /balance-sheet, POST /bank-statements, GET /bank-statements/{id}/candidates, POST /reconciliation-matches dengan reverse via aksi. | **Accounting**. ACCOUNT, VOUCHER, GL_ENTRY, BANK_STATEMENT dan BANK_RECON_MATCH. Reversal memakai alasan dan hak yang sah. |
| AL-40/41/42 | /projects, /tasks, /calendar/events dengan mutasi berizin, /calendar/connections. GET/POST /social/posts dengan submit/schedule/publish, GET /social/metrics, /conversations, POST /conversations/{id}/messages, /communication/accounts dan /communication/templates, POST /broadcasts, GET /deliveries. | **Perluasan kolaborasi**. Project tetap ORG_UNIT. Tugas, kalender, sosial dan pesan memakai adapter, persetujuan publikasi, kontrol penerima dan histori pengiriman. |
| AL-43/44 | /integrations/{kind}/authorize, /callback, /disconnect, POST /channel-sync-jobs, GET /channel-orders, /channel-settlements, /channel-metrics, /channel-sync-logs dan /channel-chat, GET/POST /channel-listings, /community/posts, GET /community/events, POST /community/events/{id}/registrations, GET /community/tickets. | **Perluasan kanal**. CHANNEL_ORDER, SETTLEMENT dan INTEGRATION_MESSAGE. Izinkan hanya koneksi yang disetujui. Komunitas dan tiket dipisahkan dari ledger. |
| AL-50/51/52 | /employees, /attendance-locations, /work-shifts, /rosters, POST /attendance/events dan /attendance/corrections, POST /attendance/corrections/{id}/actions/{approve,reject}, /payroll-batches dengan calculate/finalize/pay, /employee-loans, GET /me/payslips dan /me/attendance. | **Perluasan SDM**. Kehadiran tervalidasi dapat memasok waktu kerja. Payroll final membentuk sumber FD-17 unik per PT dan periode. Batasi slip ke pemilik. |
| AL-60/61 | POST /ai/tasks, GET /ai/tasks/{id} dan /ai/proposals, POST /ai/proposals/{id}/actions/{approve,reject,execute}, /ai/providers, /studio/projects dengan generate, GET /studio/assets, /studio/inspiration, /studio/credit-ledger, POST /studio/top-ups. | **Perluasan AI**. Pisahkan usulan dan eksekusi. Validasi ulang izin serta keputusan manusia sebelum eksekusi yang berdampak. Tidak ada akses langsung ke tabel posting. |
| Lintas modul | GET /jobs/{id}, POST /attachments, GET /attachments/{id}/download, POST /webhooks/{provider}. Job privat terikat usaha dan izin sumber saat dipantau/diunduh. | **Lintas modul**. ATTACHMENT, INTEGRATION_MESSAGE, INTEGRATION_ATTEMPT dan REPORT_EXPORT_JOB. Revalidasi izin sumber pada pengunduhan dan retry. |

## Bentuk data alur awal
| Perintah | Input wajib dan aturan penting | Output |
| --- | --- | --- |
| POST /pos/shifts | registerId, openingCashMinor. Server memilih tanggal dan outlet dari register. | id, status OPEN, version, openedAt |
| POST /pos/checkouts | shiftId, cartId, cartVersion, payments[{methodId, amountMinor}], customerId jika piutang. Server menghitung harga/pajak, memeriksa jumlah dan izin. | orderId, totals, paymentState, receiptId nullable |
| POST /goods-receipts/{id}/actions/post | Draft tersimpan memuat purchaseOrderId, locationId, receivedOn, lines[{orderLineId, quantity, unitId, lotNo?}]. | receiptId, status POSTED, postedAt, version |
| POST /stock/transfers/{id}/actions/receive | lines[{transferLineId, quantity}], receivedOn, reason bila selisih. | id, state RECEIVED atau PARTIAL, version |
| POST /invoices/{id}/actions/issue | Draft dengan customerId, issuedOn, dueOn, currency, sourceFulfillmentIds opsional, lines[{itemId, unitId, quantity, unitPriceMinor, discountMinor?}]. | invoiceId, number, totals, status ISSUED, version |
| POST /payment-allocations | side RECEIVABLE/PAYABLE, documentId, accountId, amountMinor, occurredOn, reference opsional. Cek open amount dan currency. | paymentId, remainingMinor, documentStatus |
| POST /imports/{id}/actions/commit | previewVersion. Keberhasilan preview, izin sekarang, kuota, dan hash berkas harus valid. | jobId, state QUEUED, statusUrl |
| POST /payroll-batches/{id}/actions/finalize | Draft dengan period, employeeIds, wageProfileSnapshots, variabel yang disetujui, ruleSetVersion. | batchId, status FINAL, totals, version |
| POST /settlements | providerAccountId, externalBatchId, currency, settledOn, lines berisi externalPaymentId, grossMinor, feeMinor, refundMinor, holdMinor dan adjustmentMinor. Validasi jumlah per transaksi. | settlementId, netMinor, differenceMinor, status, version |
| POST /payouts | payoutAccountId, verifiedVersion, currency, allocations berisi settlementId dan amountMinor. Kunci saldo dan verifikasi ulang sebelum kirim. | payoutId, state, requestId, version |
| POST /external-balances | providerAccountId, businessDate, currency, openingMinor, closingMinor dan bukti. Hitung nilai ekspektasi di server. | expectedMinor, differenceMinor, status |
| POST /landed-cost-vouchers | companyId, projectId, chargeLines, receiptItemIds dan basis. Preview harus mendahului posting. | id, allocations, totalMinor, version |
| POST /production-orders | companyId, projectId, bomVersionId, targetQty, unitId, sourceWarehouseId, wipWarehouseId, targetWarehouseId, plannedStartAt, plannedEndAt, baselineId. | orderId, number, status, estimatedCostMinor, version |
| POST /production-orders/{id}/actions/release | Verifikasi BOM, kapasitas dan persetujuan. Konversi satuan sekali. | orderId, status, jobCardIds, version |
| POST /production-orders/{id}/actions/start | startedAt, operatorId, jobCardId. Batasi operator ke stasiun yang sah. | orderId, state, version |
| POST /production-orders/{id}/material-movements | kind ISSUE atau RETURN, warehouseId, stockItems berisi itemId, quantity, unitId dan batchId bila diwajibkan. | stockEntryId, postingBatchId, wipMinor |
| POST /job-cards/{id}/time-logs | resourceId, startedAt, endedAt, breakSeconds. Tolak tumpang tindih dan jeda di luar durasi. | timeLogId, netSeconds, appliedRate, costMinor |
| POST /production-orders/{id}/actions/complete | acceptedQty, rejectedQty, scrapLines, batchNo, producedOn, expiryDate sesuai produk dan isFinal. Periksa mutu serta sisa. | receiptId, state, wipMinor, actualCostMinor, unitCost, varianceMinor |
| POST /production-orders/{id}/actions/close | reviewVersion, varianceReason bila diwajibkan. Semua WIP selesai atau diselesaikan melalui persetujuan. | orderId, state, version |
| POST /costing/calculations | scenarioId, bomVersionId, targetQty, asOf, rateVersion, currency. | calculationId, materialCostMinor, operationCostMinor, overheadMinor, recoveredMinor, unitCost |
| POST /approvals/{id}/actions/approve | taskId, documentVersion, remark. Server menilai role, pengguna pengaju, delegasi dan scope. | taskId, documentStatus, nextTaskIds, version |

## Aksi tambahan dan transisi

| Resource | Aksi yang diizinkan dalam rancangan | Batasan |
|---|---|---|
| /settlements | GET daftar/detail, POST draft, actions/validate, actions/reconcile | Selisih yang belum terselesaikan memblokir rekonsiliasi. |
| /payout-accounts, /payouts | POST akun, actions/verify, actions/suspend. POST payout, actions/approve, actions/submit. GET detail dan /events. | Verifikator independen. Jangan mengirim ulang saat hasil penyedia belum diketahui. |
| /landed-cost-vouchers | POST draft, actions/preview, actions/post, actions/reverse | Bukti dan hash preview harus sama. |
| /bom-versions, /production-orders | BOM actions/approve, actions/retire. SPKP actions/release, start, hold, resume, complete, close, cancel | Versi yang dipakai tidak diedit. Periksa referensi pembalik sebelum cancel. |
| /costing/scenarios, /projects/{id}/cost-baselines | POST simulasi, POST acuan, actions/approve | Acuan hanya dikunci setelah approval. Tidak ada jurnal akibat simulasi. |
| /workflows | GET, POST draft, PATCH draft, actions/simulate, actions/publish, actions/deactivate | Usulan DOC-24. Terbitkan hanya definisi tanpa jalur buntu. |

## Integrasi dan kegagalan


Webhook diverifikasi sebelum efek dengan tanda tangan raw body, batas replay sesuai kontrak provider, event ID dan kunci unik. Jangan menerima settlement jika mata uang atau nilai berbeda. Event ganda memberi respons hasil terdahulu. Reconcile event yang datang terbalik melalui status provider terverifikasi. Balas cepat sesudah inbox persisten, lalu proses via worker. Adapter punya normalisasi, timeout, backoff berjitter, queue per akun, dan dashboard gagal. Kredensial koneksi tidak muncul di UI, log, atau respons.

Retry otomatis frontend hanya pembacaan yang aman saat gangguan sementara. Pada mutasi dengan hasil tidak diketahui, cari status dengan ID transaksi atau ulang terkontrol dengan key sama. Gunakan test fixture sandbox dan satu contract test per provider yang diaktifkan.


**Uji kontrak.** Kirim perintah sama dua kali, lalu ubah payload dengan kunci lama. Harapkan hasil sama untuk pengulangan identik dan 409 untuk konflik. Uji versi basi, peran dicabut, sumber berbeda PT, event tiba terbalik, dan respons penyedia hilang. Untuk sumber tanpa tenant terverifikasi, tolak sebelum akses bisnis dan simpan hanya metadata penolakan di audit platform.
## Transaksi internal yang melengkapi katalog PM

Nama rute tambahan merupakan usulan. Gunakan pola aksi di atas. ID dokumen harus dapat ditelusuri ke pemilik dan project pada server.

| Rute relatif | Masukan dan otorisasi | Efek yang boleh terjadi satu kali |
|---|---|---|
| POST /material-requests dan /supplier-quotes | PT, project, tanggal, UOM, jumlah, pemasok untuk penawaran, hak pengadaan | Referensi kebutuhan dan pembanding harga tanpa GL. |
| POST /vendor-bills/{id}/actions/verify | Versi PI, nomor pemasok, PO, baris PR, selisih dan bukti. Verifikator independen. | Hasil pemeriksaan sebelum posting dan pembayaran. |
| POST /journals/{id}/actions/post | PT, tanggal, tipe, baris akun/project/debit/kredit, persetujuan sesuai aturan. | Nomor final, postingBatchId dan GL. Ketidakseimbangan per project ditolak. |
| POST /journals/{id}/actions/reverse | originalId konsisten dengan path, tanggal periode terbuka dan alasan. | Voucher pembalik dan tautan dua arah, tanpa perubahan fakta lama. |
| POST /periods/{id}/close-runs | PT, periode, versi checklist dan hasil rekonsiliasi. | Hasil per kontrol. Tutup hanya setelah kontrol wajib lolos dan persetujuan tersimpan. |
| POST /stock/transfers/{id}/actions/ship | Gudang asal, transit, tujuan, kuantitas, project, bukti. | SLE berpasangan, kuantitas transit dan versi baru. |
| GET /integration-messages dan POST /integration-messages/{id}/actions/retry | Filter status/sumber, izin pemulihan, alasan dan versi. | Audit percobaan dengan kunci sumber yang sama. Dilarang membuat voucher kedua. |

## Contoh uji kontrak penerimaan

PO 10 unit, belum ada PR. Draf PR memuat 6 unit. Kirim `POST /api/v1/goods-receipts/{id}/actions/post` dengan `If-Match: "3"` dan `Idempotency-Key: receipt-001-post`. Contoh tubuh respons 200 berikut menggunakan data uji.

```json
{
  "data": {
    "receiptId": "2ffbd891-0629-4726-93cc-f57347ce8051",
    "status": "POSTED",
    "postedAt": "2026-12-16T03:15:00Z",
    "version": 4
  }
}
```

Pastikan sisa PO empat unit, satu mutasi masuk dan satu jurnal D 1150 / K 2150. Ulangi permintaan yang sama sesudah koneksi terputus. ID dan versi hasil harus sama. Gunakan kunci lama untuk payload berbeda dan harapkan 409. Kirim PR baru lima unit dengan toleransi nol dan harapkan 422 tanpa perubahan saldo.

---

[Sebelumnya](03-arsitektur-dan-data.md) · [Indeks](README.md) · [Berikutnya](05-desain-ui.md)
