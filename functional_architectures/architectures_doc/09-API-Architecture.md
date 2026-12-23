# Arsitektur API dan kontrak transaksi

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Rancangan W0** · Operasi berikut memetakan kebutuhan PM ke pemilik layanan. Dokumentasi ini tidak menyatakan endpoint telah tersedia di produksi.

## Batas permintaan

Gunakan basis `/api/v1`, JSON UTF-8, nama rute kebab-case dan DTO camelCase. Dokumentasikan OpenAPI dan validasi skema Zod di W0. Penambahan minor hanya memperluas field opsional. Perubahan yang mematahkan klien memerlukan versi baru. Kontrak eksternal memerlukan persetujuan terpisah.

- Web memakai sesi cookie dan verifikasi CSRF serta Origin pada mutasi. `POST /sessions/active-company` dengan `companyId` dan `projectId` opsional adalah usulan untuk berganti PT di dalam tenant. `/sessions/active-tenant` melalui IAM dengan pembentukan konteks ulang. `POST /tenants` dibatasi untuk operator platform.
- Server menentukan rute dari identitas, domain serta `erp_master` atau cache tervalidasi. Jangan terima host, kredensial, dbName atau rahasia dari DTO. Periksa `branchId` terhadap PT, project bertanggal dan gudang. Jangan perluas scope ketika filter hilang.
- Tanggal bisnis `YYYY-MM-DD` dan waktu kejadian RFC 3339. Nilai `Minor` berupa string integer satuan minimum mata uang. Tarif dan kuantitas berupa string desimal. Konversi sekali menurut skala mata uang dan tolak kehilangan presisi.
- Gunakan `page` mulai 1, `pageSize` 25 dan maksimum 100, `q` maksimum 120 karakter, filter yang diizinkan dan ID sebagai pengurut akhir. Kembalikan `data` dan `meta` dengan page, pageSize, total. Ringkasan dan ekspor mengikuti keseluruhan filter.
- Detail 200 membawa data dan versi. Pembuatan 201. Pekerjaan 202 mengembalikan jobId dan tautan status. Lampiran berstatus scanning, ready atau rejected. Cek ulang akses saat mengunduh.
- Master mengikuti GET/POST koleksi, GET/PATCH detail serta archive dan restore berizin. Perintah dokumen menggunakan `POST /{id}/actions/{action}`. Daftar aksi di bawah menunjukkan pilihan terpisah.

## Satu efek per perintah

```mermaid
flowchart TD
    A["Verifikasi sesi, tenant dan izin"] --> B{"Kunci sudah selesai?"}
    B -->|Ya| C{"Hash identik?"}
    C -->|Ya| D["Kembalikan respons tersimpan"]
    C -->|Tidak| E["409 IDEMPOTENCY_CONFLICT"]
    B -->|Belum| F["Periksa versi dan kunci sumber"]
    F --> G{"Validasi ulang lolos?"}
    G -->|Tidak| H["Batalkan transaksi"]
    G -->|Ya| I["Commit efek, respons dan outbox"]
```

PATCH dan perintah dokumen membawa `If-Match` berisi ETag. Posting, bayar, checkout, refund, commit, payout dan publish juga memerlukan `Idempotency-Key`. Pisahkan kunci menurut tenant, PT, aktor dan operasi. Kunci sumber unik mencegah efek kedua saat aktor berganti. Akses selalu diperiksa sebelum replay. Replay identik yang sudah selesai mendahului penolakan ETag lama. Permintaan baru dengan versi basi harus berhenti.

## Contoh PR parsial

Draf PR versi 3 sudah menyimpan purchaseOrderId, locationId, receivedOn dan satu baris 6 dari PO 10. Perintah posting merujuk draf. Data berikut bersifat ilustratif.

```http
POST /api/v1/goods-receipts/2ffbd891-0629-4726-93cc-f57347ce8051/actions/post HTTP/1.1
If-Match: "3"
Idempotency-Key: receipt-001-post
```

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

Server mengembalikan 200. Periksa satu mutasi masuk, satu voucher dan sisa PO empat. Untuk PR baru lima unit dengan toleransi nol gunakan 422. Contoh struktur kesalahan validasi kuantitas berikut memakai indeks baris mulai nol.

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

| Kondisi | Kode dan tindakan |
| --- | --- |
| Bentuk atau isi gagal | 400 INVALID_REQUEST atau 422 VALIDATION_FAILED. Kembalikan field yang relevan dan requestId. |
| Sesi, hak, objek | 401 SESSION_REQUIRED, 403 FORBIDDEN atau ENTITLEMENT_REQUIRED, 404 RESOURCE_NOT_FOUND untuk objek di luar lingkup. |
| Versi, transisi, stok atau replay | 409 VERSION_CONFLICT, INVALID_TRANSITION, INSUFFICIENT_STOCK atau IDEMPOTENCY_CONFLICT. Baca keadaan terbaru sebelum tindakan baru. |
| Laju dan ketersediaan | 429 RATE_LIMITED, 503 SERVICE_UNAVAILABLE untuk rute yang tidak dapat diverifikasi. Ulang otomatis hanya baca yang aman. Mutasi tanpa hasil pasti perlu cek status atau pengulangan terkontrol memakai kunci asal. |

## Katalog operasi

### API-01

**AL-01, AL-03, AL-05** · [F-01](02-FRD.md#f-01) · [F-03](02-FRD.md#f-03) · [F-05](02-FRD.md#f-05)

POST /sessions dan /sessions/active-tenant, GET /session, DELETE /session, GET/POST /tenants, PATCH /module-preferences, GET /search dan /notifications, PATCH /profile, POST /profile/contact-verifications, /profile/password-change dan /invitations, /roles dan /memberships sebagai master berizin.

**Platform**. APP_USER, ROLE, USER_ROLE_ASSIGNMENT. Keanggotaan dan profil terikat identitas tepercaya. Operasi tenant hanya melalui service kontrol.

### API-02

**AL-02, AL-35** · [F-02](02-FRD.md#f-02) · [F-35](02-FRD.md#f-35)

GET /dashboard, /reports/{kind}. Parameter from, to, branchId, channel, cashierId sesuai jenis. POST /exports dengan kind, filter dan format.

**Laporan**. REPORT_DEFINITION, REPORT_EXPORT_JOB dan GL_ENTRY. Filter PT dan ORG_UNIT berlaku sebelum agregasi atau ekspor.

### API-03

**AL-04, AL-06, AL-07, AL-08** · [F-04](02-FRD.md#f-04) · [F-06](02-FRD.md#f-06) · [F-07](02-FRD.md#f-07) · [F-08](02-FRD.md#f-08)

GET/PATCH /settings/{section}, master /branches, /approval-rules, GET /approvals, POST /approvals/{id}/actions/{approve,reject}, GET /audit-events, /plans, /entitlements, /billing/orders, /storage/usage, POST /billing/checkouts, GET /storage/prune-preview, GET /help/articles, GET/POST /support/tickets.

**Akses dan dukungan**. CFG, APPROVAL_REQUEST, AUDIT_EVENT dan SUPPORT_ACCESS_SESSION. Paket, tagihan langganan dan helpdesk diusulkan sebagai layanan terpisah, tanpa transaksi bisnis di master.

### API-04

**AL-10, AL-11, AL-12** · [F-10](02-FRD.md#f-10) · [F-11](02-FRD.md#f-11) · [F-12](02-FRD.md#f-12)

GET/POST /pos/shifts, POST /pos/shifts/{id}/actions/{cash-in,cash-out,close}. /pos/carts dengan hold/resume. POST /pos/checkouts, GET /pos/orders, POST /pos/orders/{id}/actions/{void,reprint}, master /pos/payment-methods dan /pos/printers. /pos/tables dan /pos/kitchen-tickets dengan transition.

**Sales tambahan**. POS_SHIFT, POS_ORDER, POS_ORDER_ITEM dan POS_TENDER. Meja, dapur dan printer adalah perluasan outlet.

### API-05

**AL-13, AL-14, AL-18** · [F-13](02-FRD.md#f-13) · [F-14](02-FRD.md#f-14) · [F-18](02-FRD.md#f-18)

/quotes dengan issue/accept/reject/convert, /sales-orders dengan confirm/cancel, /fulfillments dengan post, /invoices dengan issue/send/void, /sales-returns dengan submit/post, /customers dan /vouchers sebagai master, GET /loyalty/ledger.

**Sales dan Accounting**. QUOTATION → SALES_ORDER → DELIVERY_NOTE → SALES_INVOICE. /vouchers pada bagian Sales merujuk promosi. Pisahkan izin dari jurnal.

### API-06

**AL-15, AL-16, AL-17** · [F-15](02-FRD.md#f-15) · [F-16](02-FRD.md#f-16) · [F-17](02-FRD.md#f-17)

GET /public/storefronts/{slug}, POST /public/storefronts/{slug}/orders, GET /public/order-status/{token}, /online-orders dengan verify/fulfill/cancel, /storefront/revisions dengan publish, /shipping/origins sebagai master, POST /shipping/quotes, /shipments dengan dispatch, /bookings dengan confirm/cancel, /service-orders dengan assign/complete.

**Sales tambahan**. CHANNEL_ORDER, SHIPMENT dan SERVICE_BOOKING. Validasi slug, token publik dan kuota. Tarif kirim berasal dari adapter.

### API-07

**AL-20, AL-21, AL-22, AL-23** · [F-20](02-FRD.md#f-20) · [F-21](02-FRD.md#f-21) · [F-22](02-FRD.md#f-22) · [F-23](02-FRD.md#f-23)

/items, /categories, /units, /unit-conversions, /modifier-groups, /bom-versions, /locations. GET /stock/balances dan /stock/movements, POST /stock/adjustments, /stock/transfers dengan ship/receive, /stock/counts dengan submit/post.

**Stok dan produksi**. ITEM, ITEM_GROUP, UOM, UOM_CONVERSION, BOM_VERSION, WAREHOUSE, STOCK_BALANCE, STOCK_ENTRY dan STOCK_RECONCILIATION. Modifier opsional untuk POS.

### API-08

**AL-24, AL-25, AL-26** · [F-24](02-FRD.md#f-24) · [F-25](02-FRD.md#f-25) · [F-26](02-FRD.md#f-26)

/suppliers, /purchase-orders dengan issue/approve/cancel, /goods-receipts dengan post, POST /stock/direct-purchases, /vendor-bills dengan post, /purchase-returns dengan submit/post, /production-orders dengan start/complete/cancel.

**Purchase dan produksi**. SUPPLIER, PURCHASE_ORDER, PURCHASE_RECEIPT, PURCHASE_INVOICE, PRODUCTION_ORDER. Aksi vendor bill melalui verifikasi terpisah.

### API-09

**AL-27, AL-28** · [F-27](02-FRD.md#f-27) · [F-28](02-FRD.md#f-28)

GET /import-templates/{kind}, POST /imports, GET /imports/{id} dan /imports/{id}/errors, POST /imports/{id}/actions/commit, POST /costing/calculations, /costing/scenarios, master /costing/rates.

**Impor dan biaya**. IMPORT_BATCH, IMPORT_ERROR, COST_SCENARIO, COST_RATE dan COST_CALCULATION. Simulasi tidak memposting.

### API-10

**AL-30, AL-31, AL-32** · [F-30](02-FRD.md#f-30) · [F-31](02-FRD.md#f-31) · [F-32](02-FRD.md#f-32)

/financial-accounts dan /edc-terminals, GET /cash-ledger, POST /cash-movements, /expenses, /payment-allocations, GET /receivables, /payables, /settlements, POST /payouts, /payout-accounts, GET/POST /external-balances.

**Accounting tambahan**. BANK_ACCOUNT, PAYMENT_ENTRY, EDC_TERMINAL, SETTLEMENT, PAYOUT dan EXTERNAL_BALANCE. Periksa mata uang dan rekening.

### API-11

**AL-33, AL-34** · [F-33](02-FRD.md#f-33) · [F-34](02-FRD.md#f-34)

/accounts sebagai master, GET /journals, /general-ledger, /trial-balance, /balance-sheet, POST /bank-statements, GET /bank-statements/{id}/candidates, POST /reconciliation-matches dengan reverse via aksi.

**Accounting**. ACCOUNT, VOUCHER, GL_ENTRY, BANK_STATEMENT dan BANK_RECON_MATCH. Reversal memakai alasan dan hak yang sah.

### API-12

**AL-40, AL-41, AL-42** · [F-40](02-FRD.md#f-40) · [F-41](02-FRD.md#f-41) · [F-42](02-FRD.md#f-42)

/projects, /tasks, /calendar/events dengan mutasi berizin, /calendar/connections. GET/POST /social/posts dengan submit/schedule/publish, GET /social/metrics, /conversations, POST /conversations/{id}/messages, /communication/accounts dan /communication/templates, POST /broadcasts, GET /deliveries.

**Perluasan kolaborasi**. Project tetap ORG_UNIT. Tugas, kalender, sosial dan pesan memakai adapter, persetujuan publikasi, kontrol penerima dan histori pengiriman.

### API-13

**AL-43, AL-44** · [F-43](02-FRD.md#f-43) · [F-44](02-FRD.md#f-44)

/integrations/{kind}/authorize, /callback, /disconnect, POST /channel-sync-jobs, GET /channel-orders, /channel-settlements, /channel-metrics, /channel-sync-logs dan /channel-chat, GET/POST /channel-listings, /community/posts, GET /community/events, POST /community/events/{id}/registrations, GET /community/tickets.

**Perluasan kanal**. CHANNEL_ORDER, SETTLEMENT dan INTEGRATION_MESSAGE. Izinkan hanya koneksi yang disetujui. Komunitas dan tiket dipisahkan dari ledger.

### API-14

**AL-50, AL-51, AL-52** · [F-50](02-FRD.md#f-50) · [F-51](02-FRD.md#f-51) · [F-52](02-FRD.md#f-52)

/employees, /attendance-locations, /work-shifts, /rosters, POST /attendance/events dan /attendance/corrections, POST /attendance/corrections/{id}/actions/{approve,reject}, /payroll-batches dengan calculate/finalize/pay, /employee-loans, GET /me/payslips dan /me/attendance.

**Perluasan SDM**. Kehadiran tervalidasi dapat memasok waktu kerja. Payroll final membentuk sumber FD-17 unik per PT dan periode. Batasi slip ke pemilik.

### API-15

**AL-60, AL-61** · [F-60](02-FRD.md#f-60) · [F-61](02-FRD.md#f-61)

POST /ai/tasks, GET /ai/tasks/{id} dan /ai/proposals, POST /ai/proposals/{id}/actions/{approve,reject,execute}, /ai/providers, /studio/projects dengan generate, GET /studio/assets, /studio/inspiration, /studio/credit-ledger, POST /studio/top-ups.

**Perluasan AI**. Pisahkan usulan dan eksekusi. Validasi ulang izin serta keputusan manusia sebelum eksekusi yang berdampak. Tidak ada akses langsung ke tabel posting.

## Lintas modul

`GET /jobs/{id}`, `POST /attachments`, `GET /attachments/{id}/download` dan `POST /webhooks/{provider}` menggunakan otorisasi sumber masing-masing. Verifikasi tanda tangan atas raw body, waktu, akun, event ID dan hash. Simpan inbox dulu, lalu jawab dan proses asinkron. Event lama memerlukan status penyedia yang terverifikasi. Nilai atau mata uang berbeda masuk peninjauan. Pisahkan antrean per akun, terapkan timeout, jeda acak berbatas dan satu tes kontrak per provider di sandbox.

## Masukan dan hasil

| Perintah | Masukan dan kontrol | Hasil |
| --- | --- | --- |
| `POST /pos/shifts` | registerId, openingCashMinor. Server memilih tanggal dan outlet dari register. | id, status OPEN, version, openedAt |
| `POST /pos/checkouts` | shiftId, cartId, cartVersion, payments[{methodId, amountMinor}], customerId jika piutang. Server menghitung harga/pajak, memeriksa jumlah dan izin. | orderId, totals, paymentState, receiptId nullable |
| `POST /goods-receipts/{id}/actions/post` | Draft tersimpan memuat purchaseOrderId, locationId, receivedOn, lines[{orderLineId, quantity, unitId, lotNo?}]. | receiptId, status POSTED, postedAt, version |
| `POST /stock/transfers/{id}/actions/receive` | lines[{transferLineId, quantity}], receivedOn, reason bila selisih. | id, state RECEIVED atau PARTIAL, version |
| `POST /invoices/{id}/actions/issue` | Draft dengan customerId, issuedOn, dueOn, currency, sourceFulfillmentIds opsional, lines[{itemId, unitId, quantity, unitPriceMinor, discountMinor?}]. | invoiceId, number, totals, status ISSUED, version |
| `POST /payment-allocations` | side RECEIVABLE/PAYABLE, documentId, accountId, amountMinor, occurredOn, reference opsional. Cek open amount dan currency. | paymentId, remainingMinor, documentStatus |
| `POST /imports/{id}/actions/commit` | previewVersion. Keberhasilan preview, izin sekarang, kuota, dan hash berkas harus valid. | jobId, state QUEUED, statusUrl |
| `POST /payroll-batches/{id}/actions/finalize` | Draft dengan period, employeeIds, wageProfileSnapshots, variabel yang disetujui, ruleSetVersion. | batchId, status FINAL, totals, version |
| `POST /settlements` | providerAccountId, externalBatchId, currency, settledOn, lines berisi externalPaymentId, grossMinor, feeMinor, refundMinor, holdMinor dan adjustmentMinor. Validasi jumlah per transaksi. | settlementId, netMinor, differenceMinor, status, version |
| `POST /payouts` | payoutAccountId, verifiedVersion, currency, allocations berisi settlementId dan amountMinor. Kunci saldo dan verifikasi ulang sebelum kirim. | payoutId, state, requestId, version |
| `POST /external-balances` | providerAccountId, businessDate, currency, openingMinor, closingMinor dan bukti. Hitung nilai ekspektasi di server. | expectedMinor, differenceMinor, status |
| `POST /landed-cost-vouchers` | companyId, projectId, chargeLines, receiptItemIds dan basis. Preview harus mendahului posting. | id, allocations, totalMinor, version |
| `POST /production-orders` | companyId, projectId, bomVersionId, targetQty, unitId, sourceWarehouseId, wipWarehouseId, targetWarehouseId, plannedStartAt, plannedEndAt, baselineId. | orderId, number, status, estimatedCostMinor, version |
| `POST /production-orders/{id}/actions/release` | Verifikasi BOM, kapasitas dan persetujuan. Konversi satuan sekali. | orderId, status, jobCardIds, version |
| `POST /production-orders/{id}/actions/start` | startedAt, operatorId, jobCardId. Batasi operator ke stasiun yang sah. | orderId, state, version |
| `POST /production-orders/{id}/material-movements` | kind ISSUE atau RETURN, warehouseId, stockItems berisi itemId, quantity, unitId dan batchId bila diwajibkan. | stockEntryId, postingBatchId, wipMinor |
| `POST /job-cards/{id}/time-logs` | resourceId, startedAt, endedAt, breakSeconds. Tolak tumpang tindih dan jeda di luar durasi. | timeLogId, netSeconds, appliedRate, costMinor |
| `POST /production-orders/{id}/actions/complete` | acceptedQty, rejectedQty, scrapLines, batchNo, producedOn, expiryDate sesuai produk dan isFinal. Periksa mutu serta sisa. | receiptId, state, wipMinor, actualCostMinor, unitCost, varianceMinor |
| `POST /production-orders/{id}/actions/close` | reviewVersion, varianceReason bila diwajibkan. Semua WIP selesai atau diselesaikan melalui persetujuan. | orderId, state, version |
| `POST /costing/calculations` | scenarioId, bomVersionId, targetQty, asOf, rateVersion, currency. | calculationId, materialCostMinor, operationCostMinor, overheadMinor, recoveredMinor, unitCost |
| `POST /approvals/{id}/actions/approve` | taskId, documentVersion, remark. Server menilai role, pengguna pengaju, delegasi dan scope. | taskId, documentStatus, nextTaskIds, version |

## Transisi khusus

| Resource | Aksi | Batas |
| --- | --- | --- |
| `/settlements` | GET daftar/detail, POST draft, actions/validate, actions/reconcile | Selisih yang belum terselesaikan memblokir rekonsiliasi. |
| `/payout-accounts, /payouts` | POST akun, actions/verify, actions/suspend. POST payout, actions/approve, actions/submit. GET detail dan /events. | Verifikator independen. Jangan mengirim ulang saat hasil penyedia belum diketahui. |
| `/landed-cost-vouchers` | POST draft, actions/preview, actions/post, actions/reverse | Bukti dan hash preview harus sama. |
| `/bom-versions, /production-orders` | BOM actions/approve, actions/retire. SPKP actions/release, start, hold, resume, complete, close, cancel | Versi yang dipakai tidak diedit. Periksa referensi pembalik sebelum cancel. |
| `/costing/scenarios, /projects/{id}/cost-baselines` | POST simulasi, POST acuan, actions/approve | Acuan hanya dikunci setelah approval. Tidak ada jurnal akibat simulasi. |
| `/workflows` | GET, POST draft, PATCH draft, actions/simulate, actions/publish, actions/deactivate | Usulan DOC-24. Terbitkan hanya definisi tanpa jalur buntu. |

## Operasi internal usulan

| Perintah | Masukan dan izin | Efek tunggal |
| --- | --- | --- |
| `POST /material-requests dan /supplier-quotes` | PT, project, tanggal, UOM, jumlah, pemasok untuk penawaran, hak pengadaan | Referensi kebutuhan dan pembanding harga tanpa GL. |
| `POST /vendor-bills/{id}/actions/verify` | Versi PI, nomor pemasok, PO, baris PR, selisih dan bukti. Verifikator independen. | Hasil pemeriksaan sebelum posting dan pembayaran. |
| `POST /journals/{id}/actions/post` | PT, tanggal, tipe, baris akun/project/debit/kredit, persetujuan sesuai aturan. | Nomor final, postingBatchId dan GL. Ketidakseimbangan per project ditolak. |
| `POST /journals/{id}/actions/reverse` | originalId konsisten dengan path, tanggal periode terbuka dan alasan. | Voucher pembalik dan tautan dua arah, tanpa perubahan fakta lama. |
| `POST /periods/{id}/close-runs` | PT, periode, versi checklist dan hasil rekonsiliasi. | Hasil per kontrol. Tutup hanya setelah kontrol wajib lolos dan persetujuan tersimpan. |
| `POST /stock/transfers/{id}/actions/ship` | Gudang asal, transit, tujuan, kuantitas, project, bukti. | SLE berpasangan, kuantitas transit dan versi baru. |
| `GET /integration-messages dan POST /integration-messages/{id}/actions/retry` | Filter status/sumber, izin pemulihan, alasan dan versi. | Audit percobaan dengan kunci sumber yang sama. Dilarang membuat voucher kedua. |

Lihat [urutan transaksi](07-Sequence-Diagram.md) dan [pengujian](14-Testing-and-Acceptance-Criteria.md). `/vouchers` pada promosi dipisahkan dari jurnal `/journals`. `/workflows` tetap usulan DOC-24.

---

**Acuan**  [04-kontrak-api](../04-kontrak-api.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](08-Data-Flow-Diagram.md) · [Berikutnya](10-UI-UX-Architecture.md)
