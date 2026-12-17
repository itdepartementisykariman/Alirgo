# Matriks ketertelusuran kebutuhan

[Indeks](README.md) · [Pengujian](14-Testing-and-Acceptance-Criteria.md) · [Status keputusan](README.md#status-keputusan)

**Indeks konsolidasi** · 14 sasaran bisnis, 42 fitur, 15 kelompok API, 25 kelompok penerimaan PM dan kontrol pendukung.

## Cara menelusuri satu transaksi

Mulai dari AL-24. [B-04](01-BRD.md#b-04) menjelaskan sasaran pengadaan, [F-24](02-FRD.md#f-24) menetapkan kontrol penerimaan, [UC-04](06-Use-Case-Diagram.md#uc-04) menunjukkan pelaku, dan [ERD pengadaan](04-ERD.md#pengadaan) menghubungkan baris PO, PR dan PI. Dari SCR-51 gunakan [API-08](09-API-Architecture.md#api-08) lalu periksa [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13), PU-REF-01 dan FIN-07. Periksa rollback meskipun jalur berhasil sudah lulus.

Tabel menyebut satu titik masuk API dan entitas yang paling menentukan per fitur. Buka ID API untuk operasi lain dan nama layar untuk rute lengkap. Tanda **(U)** berarti tabel usulan. Entitas tanpa tanda mengikuti kamus DOC dan tetap memerlukan persetujuan DDL. Kode D adalah keputusan produk PM. **Status dan bukti T/P/U** tercantum pada setiap tautan F. Semua QA di sini menunjuk skenario, tanpa klaim kelulusan.

## Pemetaan seluruh fitur

### Ruang kerja dan pengaturan

| AL dan tahap | Bisnis dan fungsi | Data utama | Kontrak dan titik masuk | Layar | QA | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| **AL-01** · W0 | [B-01](01-BRD.md#b-01) · [F-01](02-FRD.md#f-01) · [UC-01](06-Use-Case-Diagram.md#uc-01) | `APP_USER`, `TENANT_DOMAINS` | [API-01](09-API-Architecture.md#api-01) `/sessions` | [Masuk dan pilih usaha](10-UI-UX-Architecture.md#matriks-layar) | [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) | D-08 |
| **AL-02** · W2 | [B-10](01-BRD.md#b-10) · [F-02](02-FRD.md#f-02) · [UC-10](06-Use-Case-Diagram.md#uc-10) | `GL_ENTRY`, `STOCK_BALANCE`, `SALES_INVOICE` | [API-02](09-API-Architecture.md#api-02) `/dashboard` | [Ringkasan grup](10-UI-UX-Architecture.md#matriks-layar) | [QA-02](14-Testing-and-Acceptance-Criteria.md#qa-02) | D-01 |
| **AL-03** · W0 | [B-01](01-BRD.md#b-01) · [F-03](02-FRD.md#f-03) · [UC-01](06-Use-Case-Diagram.md#uc-01) | `USER_ROLE_ASSIGNMENT`, `MODULE_PREFERENCE` (U) | [API-01](09-API-Architecture.md#api-01) `/search` | [Navigasi](10-UI-UX-Architecture.md#matriks-layar) | [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) | D-08 |
| **AL-04** · W0 | [B-01](01-BRD.md#b-01) · [F-04](02-FRD.md#f-04) · [UC-01](06-Use-Case-Diagram.md#uc-01) | `COMPANY`, `ORG_UNIT`, `PT_PROJECT_ASSIGNMENT`, `OUTLET` (U) | [API-03](09-API-Architecture.md#api-03) `/settings/{section}` | [Profil usaha](10-UI-UX-Architecture.md#matriks-layar) | [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) | D-01, D-05 |
| **AL-05** · W0 | [B-01](01-BRD.md#b-01) · [F-05](02-FRD.md#f-05) · [UC-01](06-Use-Case-Diagram.md#uc-01) | `APP_USER`, `ROLE_PERMISSION`, `USER_ROLE_ASSIGNMENT` | [API-01](09-API-Architecture.md#api-01) `/memberships` | [Profil dan akses SCR-23](10-UI-UX-Architecture.md#matriks-layar) | [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) | D-08 |
| **AL-06** · W0 | [B-02](01-BRD.md#b-02) · [F-06](02-FRD.md#f-06) · [UC-02](06-Use-Case-Diagram.md#uc-02) | `APPROVAL_RULE`, `APPROVAL_REQUEST`, `APPROVAL_ACTION`, `DOCUMENT_APPROVAL` | [API-03](09-API-Architecture.md#api-03) `/approvals` | [Persetujuan dan audit](10-UI-UX-Architecture.md#matriks-layar) | [QA-03](14-Testing-and-Acceptance-Criteria.md#qa-03) | OQ-FIN-34 |
| **AL-07** · W4 | [B-12](01-BRD.md#b-12) · [F-07](02-FRD.md#f-07) · [UC-12](06-Use-Case-Diagram.md#uc-12) | `WEBHOOK_INBOX` (U), `CREDIT_LEDGER` (U) | [API-03](09-API-Architecture.md#api-03) `/billing/checkouts` | [Langganan](10-UI-UX-Architecture.md#matriks-layar) | [QA-04](14-Testing-and-Acceptance-Criteria.md#qa-04) | D-07 |
| **AL-08** · W0 | [B-01](01-BRD.md#b-01) · [F-08](02-FRD.md#f-08) · [UC-01](06-Use-Case-Diagram.md#uc-01) | `SUPPORT_TICKET` (U), `ATTACHMENT`, `SUPPORT_ACCESS_SESSION` | [API-03](09-API-Architecture.md#api-03) `/support/tickets` | [Bantuan](10-UI-UX-Architecture.md#matriks-layar) | [QA-05](14-Testing-and-Acceptance-Criteria.md#qa-05) | D-08 |

### Penjualan dan toko

| AL dan tahap | Bisnis dan fungsi | Data utama | Kontrak dan titik masuk | Layar | QA | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| **AL-10** · W2 | [B-06](01-BRD.md#b-06) · [F-10](02-FRD.md#f-10) · [UC-06](06-Use-Case-Diagram.md#uc-06) | `POS_SHIFT` (U), `POS_CART` (U), `POS_ORDER` (U) | [API-04](09-API-Architecture.md#api-04) `/pos/checkouts` | [Kasir dan shift](10-UI-UX-Architecture.md#matriks-layar) | [QA-06](14-Testing-and-Acceptance-Criteria.md#qa-06) | D-01, D-04, D-05 |
| **AL-11** · W2 | [B-06](01-BRD.md#b-06) · [F-11](02-FRD.md#f-11) · [UC-06](06-Use-Case-Diagram.md#uc-06) | `POS_TENDER` (U), `MODE_OF_PAYMENT_ACCOUNT`, `EDC_TERMINAL` (U) | [API-04](09-API-Architecture.md#api-04) `/pos/orders` | [Riwayat kasir](10-UI-UX-Architecture.md#matriks-layar) | [QA-06](14-Testing-and-Acceptance-Criteria.md#qa-06) | D-04 |
| **AL-12** · W3 | [B-06](01-BRD.md#b-06) · [F-12](02-FRD.md#f-12) · [UC-06](06-Use-Case-Diagram.md#uc-06) | `SERVICE_TABLE` (U), `KITCHEN_TICKET` (U) | [API-04](09-API-Architecture.md#api-04) `/pos/kitchen-tickets` | [Meja dan dapur](10-UI-UX-Architecture.md#matriks-layar) | [QA-07](14-Testing-and-Acceptance-Criteria.md#qa-07) | D-05 |
| **AL-13** · W2 | [B-05](01-BRD.md#b-05) · [F-13](02-FRD.md#f-13) · [UC-05](06-Use-Case-Diagram.md#uc-05) | `QUOTATION`, `SALES_ORDER`, `DELIVERY_NOTE` | [API-05](09-API-Architecture.md#api-05) `/sales-orders` | [Penawaran dan SO SCR-47](10-UI-UX-Architecture.md#matriks-layar) | [QA-08](14-Testing-and-Acceptance-Criteria.md#qa-08) | D-05 |
| **AL-14** · W2 | [B-05](01-BRD.md#b-05) · [F-14](02-FRD.md#f-14) · [UC-05](06-Use-Case-Diagram.md#uc-05) | `DELIVERY_NOTE`, `SALES_INVOICE` | [API-05](09-API-Architecture.md#api-05) `/invoices` | [Faktur SCR-37 dan retur](10-UI-UX-Architecture.md#matriks-layar) | [QA-08](14-Testing-and-Acceptance-Criteria.md#qa-08) | D-01, D-05 |
| **AL-15** · W3 | [B-07](01-BRD.md#b-07) · [F-15](02-FRD.md#f-15) · [UC-07](06-Use-Case-Diagram.md#uc-07) | `CHANNEL_ORDER` (U), `STOCK_RESERVATION` (U), `SALES_ORDER` | [API-06](09-API-Architecture.md#api-06) `/online-orders` | [Pesanan toko](10-UI-UX-Architecture.md#matriks-layar) | [QA-09](14-Testing-and-Acceptance-Criteria.md#qa-09) | D-04, D-05 |
| **AL-16** · W3 | [B-07](01-BRD.md#b-07) · [F-16](02-FRD.md#f-16) · [UC-07](06-Use-Case-Diagram.md#uc-07) | `STOREFRONT_REVISION` (U), `SHIPMENT` (U), `DELIVERY_NOTE` | [API-06](09-API-Architecture.md#api-06) `/shipping/quotes` | [CMS dan pengiriman](10-UI-UX-Architecture.md#matriks-layar) | [QA-09](14-Testing-and-Acceptance-Criteria.md#qa-09) | D-04, D-05 |
| **AL-17** · W3 | [B-07](01-BRD.md#b-07) · [F-17](02-FRD.md#f-17) · [UC-07](06-Use-Case-Diagram.md#uc-07) | `BOOKING_SLOT` (U), `SERVICE_BOOKING` (U), `SERVICE_ORDER` (U) | [API-06](09-API-Architecture.md#api-06) `/bookings` | [Jasa](10-UI-UX-Architecture.md#matriks-layar) | [QA-07](14-Testing-and-Acceptance-Criteria.md#qa-07) | D-05 |
| **AL-18** · W2 | [B-05](01-BRD.md#b-05) · [F-18](02-FRD.md#f-18) · [UC-05](06-Use-Case-Diagram.md#uc-05) | `CUSTOMER`, `LOYALTY_LEDGER` (U), `PROMOTION_REDEMPTION` (U) | [API-05](09-API-Architecture.md#api-05) `/loyalty/ledger` | [Pelanggan](10-UI-UX-Architecture.md#matriks-layar) | [QA-10](14-Testing-and-Acceptance-Criteria.md#qa-10) | D-05 |

### Katalog, stok, pembelian, produksi

| AL dan tahap | Bisnis dan fungsi | Data utama | Kontrak dan titik masuk | Layar | QA | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| **AL-20** · W1 | [B-03](01-BRD.md#b-03) · [F-20](02-FRD.md#f-20) · [UC-03](06-Use-Case-Diagram.md#uc-03) | `ITEM`, `ITEM_UOM`, `ITEM_BARCODE` | [API-07](09-API-Architecture.md#api-07) `/items` | [Item SCR-40/41](10-UI-UX-Architecture.md#matriks-layar) | [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11) | D-01, D-05 |
| **AL-21** · W1 | [B-03](01-BRD.md#b-03) · [F-21](02-FRD.md#f-21) · [UC-03](06-Use-Case-Diagram.md#uc-03) | `ITEM`, `ITEM_SUPPLIER`, `BOM_ITEM` (U) | [API-07](09-API-Architecture.md#api-07) `/items` | [Bahan](10-UI-UX-Architecture.md#matriks-layar) | [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11) | D-01 |
| **AL-22** · W1 | [B-03](01-BRD.md#b-03) · [F-22](02-FRD.md#f-22) · [UC-03](06-Use-Case-Diagram.md#uc-03) | `STOCK_BALANCE`, `STOCK_LEDGER_ENTRY`, `WAREHOUSE` | [API-07](09-API-Architecture.md#api-07) `/stock/balances` | [Saldo SCR-45/55](10-UI-UX-Architecture.md#matriks-layar) | [QA-12](14-Testing-and-Acceptance-Criteria.md#qa-12) | D-01 |
| **AL-23** · W2 | [B-03](01-BRD.md#b-03) · [F-23](02-FRD.md#f-23) · [UC-03](06-Use-Case-Diagram.md#uc-03) | `STOCK_ENTRY`, `STOCK_RECONCILIATION`, `STOCK_TRANSFER` (U) | [API-07](09-API-Architecture.md#api-07) `/stock/transfers` | [Transfer dan opname SCR-53/54](10-UI-UX-Architecture.md#matriks-layar) | [QA-12](14-Testing-and-Acceptance-Criteria.md#qa-12) | D-01 |
| **AL-24** · W1 | [B-04](01-BRD.md#b-04) · [F-24](02-FRD.md#f-24) · [UC-04](06-Use-Case-Diagram.md#uc-04) | `PURCHASE_ORDER`, `PURCHASE_RECEIPT`, `STOCK_LEDGER_ENTRY` | [API-08](09-API-Architecture.md#api-08) `/goods-receipts` | [Pembelian SCR-50/51](10-UI-UX-Architecture.md#matriks-layar) | [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13) | D-01 |
| **AL-25** · W1 | [B-04](01-BRD.md#b-04) · [F-25](02-FRD.md#f-25) · [UC-04](06-Use-Case-Diagram.md#uc-04) | `PURCHASE_INVOICE`, `PURCHASE_RECEIPT`, `PAYMENT_ENTRY` | [API-08](09-API-Architecture.md#api-08) `/vendor-bills` | [Tagihan SCR-38](10-UI-UX-Architecture.md#matriks-layar) | [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13) | OQ-FIN-08 |
| **AL-26** · W2 | [B-08](01-BRD.md#b-08) · [F-26](02-FRD.md#f-26) · [UC-08](06-Use-Case-Diagram.md#uc-08) | `BOM_VERSION` (U), `PRODUCTION_ORDER` (U), `JOB_CARD` (U), `PRODUCTION_OUTPUT` (U) | [API-08](09-API-Architecture.md#api-08) `/production-orders` | [Produksi](10-UI-UX-Architecture.md#matriks-layar) | [QA-14](14-Testing-and-Acceptance-Criteria.md#qa-14) | D-01, D-05 |
| **AL-27** · W1 | [B-03](01-BRD.md#b-03) · [F-27](02-FRD.md#f-27) · [UC-03](06-Use-Case-Diagram.md#uc-03) | `OPENING_BALANCE_IMPORT`, `IMPORT_BATCH` (U), `IMPORT_ERROR` (U) | [API-09](09-API-Architecture.md#api-09) `/imports` | [Impor](10-UI-UX-Architecture.md#matriks-layar) | [QA-15](14-Testing-and-Acceptance-Criteria.md#qa-15) | D-01, D-08 |
| **AL-28** · W1 | [B-08](01-BRD.md#b-08) · [F-28](02-FRD.md#f-28) · [UC-08](06-Use-Case-Diagram.md#uc-08) | `COST_RATE` (U), `COST_SCENARIO` (U), `COST_CALCULATION` (U) | [API-09](09-API-Architecture.md#api-09) `/costing/calculations` | [Kalkulator](10-UI-UX-Architecture.md#matriks-layar) | [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11) | D-01 |

### Keuangan, akuntansi, dan laporan

| AL dan tahap | Bisnis dan fungsi | Data utama | Kontrak dan titik masuk | Layar | QA | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| **AL-30** · W1 dasar → W2 | [B-09](01-BRD.md#b-09) · [F-30](02-FRD.md#f-30) · [UC-09](06-Use-Case-Diagram.md#uc-09) | `BANK_ACCOUNT`, `PAYMENT_ENTRY`, `COMPANY_DEFAULT_ACCOUNT` | [API-10](09-API-Architecture.md#api-10) `/cash-movements` | [Kas dan rekening SCR-30/39](10-UI-UX-Architecture.md#matriks-layar) | [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16) | D-01, OQ-FIN-08 |
| **AL-31** · W2 | [B-09](01-BRD.md#b-09) · [F-31](02-FRD.md#f-31) · [UC-09](06-Use-Case-Diagram.md#uc-09) | `PAYMENT_ENTRY_REFERENCE`, `SALES_INVOICE`, `PURCHASE_INVOICE` | [API-10](09-API-Architecture.md#api-10) `/receivables` | [Aging](10-UI-UX-Architecture.md#matriks-layar) | [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16) | D-01 |
| **AL-32** · W3 | [B-09](01-BRD.md#b-09) · [F-32](02-FRD.md#f-32) · [UC-09](06-Use-Case-Diagram.md#uc-09) | `SETTLEMENT` (U), `PAYOUT` (U), `EXTERNAL_BALANCE` (U) | [API-10](09-API-Architecture.md#api-10) `/payouts` | [Settlement dan payout](10-UI-UX-Architecture.md#matriks-layar) | [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16) | D-01, D-04 |
| **AL-33** · W1 dasar → W2 | [B-09](01-BRD.md#b-09) · [F-33](02-FRD.md#f-33) · [UC-09](06-Use-Case-Diagram.md#uc-09) | `VOUCHER`, `VOUCHER_LINE`, `POSTING_BATCH`, `GL_ENTRY` | [API-11](09-API-Architecture.md#api-11) `/journals` | [Jurnal SCR-11/12](10-UI-UX-Architecture.md#matriks-layar) | [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17) | D-01 |
| **AL-34** · W2 | [B-09](01-BRD.md#b-09) · [F-34](02-FRD.md#f-34) · [UC-09](06-Use-Case-Diagram.md#uc-09) | `BANK_STATEMENT_LINE`, `BANK_RECON_MATCH`, `ACCOUNT_BALANCE` | [API-11](09-API-Architecture.md#api-11) `/reconciliation-matches` | [Bank SCR-31/32](10-UI-UX-Architecture.md#matriks-layar) | [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17) | D-01 |
| **AL-35** · W2 | [B-10](01-BRD.md#b-10) · [F-35](02-FRD.md#f-35) · [UC-10](06-Use-Case-Diagram.md#uc-10) | `REPORT_DEFINITION`, `REPORT_EXPORT_JOB`, `GL_ENTRY` | [API-02](09-API-Architecture.md#api-02) `/reports/{kind}` | [Laporan](10-UI-UX-Architecture.md#matriks-layar) | [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17) | D-01, D-02 |

### Operasi, kanal, dan komunikasi

| AL dan tahap | Bisnis dan fungsi | Data utama | Kontrak dan titik masuk | Layar | QA | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| **AL-40** · W3 | [B-11](01-BRD.md#b-11) · [F-40](02-FRD.md#f-40) · [UC-11](06-Use-Case-Diagram.md#uc-11) | `ORG_UNIT`, `PROJECT_TASK` (U), `CALENDAR_EVENT` (U) | [API-12](09-API-Architecture.md#api-12) `/tasks` | [Proyek](10-UI-UX-Architecture.md#matriks-layar) | [QA-18](14-Testing-and-Acceptance-Criteria.md#qa-18) | D-04 |
| **AL-41** · W3 | [B-11](01-BRD.md#b-11) · [F-41](02-FRD.md#f-41) · [UC-11](06-Use-Case-Diagram.md#uc-11) | `CONTENT_POST` (U), `INTEGRATION` (U) | [API-12](09-API-Architecture.md#api-12) `/social/posts` | [Pemasaran](10-UI-UX-Architecture.md#matriks-layar) | [QA-19](14-Testing-and-Acceptance-Criteria.md#qa-19) | D-04, D-06 |
| **AL-42** · W3 | [B-11](01-BRD.md#b-11) · [F-42](02-FRD.md#f-42) · [UC-11](06-Use-Case-Diagram.md#uc-11) | `COMMUNICATION_DELIVERY` (U), `INTEGRATION` (U) | [API-12](09-API-Architecture.md#api-12) `/broadcasts` | [Komunikasi](10-UI-UX-Architecture.md#matriks-layar) | [QA-19](14-Testing-and-Acceptance-Criteria.md#qa-19) | D-04 |
| **AL-43** · W3 | [B-11](01-BRD.md#b-11) · [F-43](02-FRD.md#f-43) · [UC-11](06-Use-Case-Diagram.md#uc-11) | `CHANNEL_LISTING` (U), `CHANNEL_ORDER` (U), `INTEGRATION_MESSAGE` | [API-13](09-API-Architecture.md#api-13) `/channel-orders` | [Kanal](10-UI-UX-Architecture.md#matriks-layar) | [QA-20](14-Testing-and-Acceptance-Criteria.md#qa-20) | D-04 |
| **AL-44** · W4 | [B-12](01-BRD.md#b-12) · [F-44](02-FRD.md#f-44) · [UC-12](06-Use-Case-Diagram.md#uc-12) | `COMMUNITY_EVENT` (U), `EVENT_TICKET` (U) | [API-13](09-API-Architecture.md#api-13) `/community/tickets` | [Komunitas](10-UI-UX-Architecture.md#matriks-layar) | [QA-21](14-Testing-and-Acceptance-Criteria.md#qa-21) | D-04, D-07 |

### SDM dan AI

| AL dan tahap | Bisnis dan fungsi | Data utama | Kontrak dan titik masuk | Layar | QA | Keputusan |
| --- | --- | --- | --- | --- | --- | --- |
| **AL-50** · W4 | [B-13](01-BRD.md#b-13) · [F-50](02-FRD.md#f-50) · [UC-13](06-Use-Case-Diagram.md#uc-13) | `EMPLOYEE` (U), `ROSTER` (U) | [API-14](09-API-Architecture.md#api-14) `/rosters` | [SDM](10-UI-UX-Architecture.md#matriks-layar) | [QA-22](14-Testing-and-Acceptance-Criteria.md#qa-22) | D-02, D-03 |
| **AL-51** · W4 | [B-13](01-BRD.md#b-13) · [F-51](02-FRD.md#f-51) · [UC-13](06-Use-Case-Diagram.md#uc-13) | `ATTENDANCE_EVENT` (U), `ATTENDANCE_CORRECTION` (U) | [API-14](09-API-Architecture.md#api-14) `/attendance/events` | [Presensi dan portal](10-UI-UX-Architecture.md#matriks-layar) | [QA-22](14-Testing-and-Acceptance-Criteria.md#qa-22) | D-03 |
| **AL-52** · W4 | [B-13](01-BRD.md#b-13) · [F-52](02-FRD.md#f-52) · [UC-13](06-Use-Case-Diagram.md#uc-13) | `PAYROLL_BATCH` (U), `PAYROLL_ITEM` (U), `LOAN_INSTALLMENT` (U) | [API-14](09-API-Architecture.md#api-14) `/payroll-batches` | [Payroll](10-UI-UX-Architecture.md#matriks-layar) | [QA-23](14-Testing-and-Acceptance-Criteria.md#qa-23) | D-02, D-03 |
| **AL-60** · W4 | [B-14](01-BRD.md#b-14) · [F-60](02-FRD.md#f-60) · [UC-14](06-Use-Case-Diagram.md#uc-14) | `AI_PROPOSAL` (U), `AUDIT_EVENT` | [API-15](09-API-Architecture.md#api-15) `/ai/proposals` | [Asisten](10-UI-UX-Architecture.md#matriks-layar) | [QA-24](14-Testing-and-Acceptance-Criteria.md#qa-24) | D-06 |
| **AL-61** · W4 | [B-14](01-BRD.md#b-14) · [F-61](02-FRD.md#f-61) · [UC-14](06-Use-Case-Diagram.md#uc-14) | `STUDIO_ASSET` (U), `CREDIT_LEDGER` (U) | [API-15](09-API-Architecture.md#api-15) `/studio/assets` | [Studio](10-UI-UX-Architecture.md#matriks-layar) | [QA-25](14-Testing-and-Acceptance-Criteria.md#qa-25) | D-06, D-07 |

## Kontrol lintas fitur

| FRD | Keputusan dan proses | Data atau operasi | Pengujian |
| --- | --- | --- | --- |
| X-01 | ADR-001 dan D-08 PM | TENANTS, TENANT_DOMAINS, TENANT_DB_ROUTES, versi, pekerjaan, ekspor dan restore | TEN-01–07 |
| X-02 | DOC-13, penugasan dan antar-PT | COMPANY, PT_PROJECT_ASSIGNMENT, GL_ENTRY.project | TEN-03, ACC-REF-03, FIN-01/02 |
| X-03 | FD-09, OQ-FIN-34, DOC-24 usulan | APPROVAL_REQUEST, DOCUMENT_APPROVAL, /approvals | QA-03, WF-REF-01–04 |
| X-04 | AL-24, integrasi FD-17 | PURCHASE_RECEIPT, STOCK_LEDGER_ENTRY, POSTING_BATCH, INTEGRATION_MESSAGE | FIN-06/07, PU-REF-01 |
| X-05 | Pembukaan, PE, rekonsiliasi dan tutup buku | OPENING_BALANCE_IMPORT, PAYMENT_ENTRY_REFERENCE, PERIOD_CLOSE_RUN | FIN-03/04, PU-REF-02, QA-17 |
| X-06 | DOC-15 dan D-01 PM | REPORT_DEFINITION, REPORT_EXPORT_JOB, /dashboard | QA-02, SL-REF-03 |
| X-07 | Payout, webhook dan integrasi | PAYOUT (U), WEBHOOK_INBOX (U), INTEGRATION_ATTEMPT | FIN-05, ACC-REF-01/02/04 |

## Perubahan dan bukti

Jika aturan berubah, identifikasi semua fitur yang memakai keputusan atau tabel itu, tinjau ulang kontrak, izin dan dampak jurnal, lalu jalankan kasus terkait pada versi baru. Simpan bukti dengan `case_id` dan `feature_id`. Satu kelompok QA dapat meliputi beberapa fitur. Kegagalan satu skenario tetap terlihat per ID terkait.

---

**Acuan**  [01-katalog-fitur](../01-katalog-fitur.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [04-kontrak-api](../04-kontrak-api.md) · [05-desain-ui](../05-desain-ui.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md) · [07-monitoring-finance-accounting](../07-monitoring-finance-accounting.md)

[Sebelumnya](12-Deployment-Architecture.md) · [Berikutnya](14-Testing-and-Acceptance-Criteria.md)
