# Requirement Traceability Matrix (RTM)

| Atribut | Nilai |
|---|---|
| Status | Draft |
| Versi | 0.8.53 |
| Tanggal | 31 Desember 2026 |

## 1. Tujuan dan aturan pemetaan

RTM menghubungkan tujuan/kebutuhan bisnis, kebutuhan fungsional (FR), user stories (US), acceptance criteria (AC), entitas data, desain, dan verifikasi. ID FR/BR/NFR mengacu pada `Kebutuhan-Sistem-Accounting_DOC-02.md`; BREQ mengacu pada `Kebutuhan-Bisnis_DOC-01.md`; US/AC mengacu pada `User-Story-dan-Kriteria-Uji_DOC-03.md`; entitas dan aturan DR/RP/VN mengacu pada `Model-Data-Accounting_DOC-06.md`. Modul operasional: FR-MD/SL/PU/ST/IN mengacu pada `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), master pada `Katalog-Master-Data_DOC-19.md` (DOC-19), entitas pada `Model-Data-Operasional_DOC-20.md` (DOC-20), desain FD-34–FD-41 dan SCR-40–SCR-57 pada `Spesifikasi-Fungsional_DOC-09.md`.

- **Covered** berarti ada cerita dan acceptance criteria yang direncanakan; bukan bukti implementasi atau hasil test.
- **Pending validation** berarti requirement bergantung pada keputusan bisnis atau discovery.
- Satu requirement dapat ditautkan ke lebih dari satu kebutuhan bisnis.
- Status implementasi semua requirement saat dokumen dibuat: **Not assessed**.

## 2. Business objective traceability

| Business Objective | Hasil bisnis | BREQ terkait | Kebutuhan sistem terkait |
|---|---|---|---|
| BIZ-001 — Isolasi dan akses | Data terisolasi per tenant/Company | BREQ-001, BREQ-012 | FR-001–FR-005; BR-016; NFR-001–NFR-003 |
| BIZ-002 — Integritas ledger | Posting akurat, immutable, auditable | BREQ-002, BREQ-004, BREQ-005 | FR-014–FR-023, FR-027, FR-037, FR-039; BR-003–BR-006, BR-010, BR-012–BR-013; NFR-003–NFR-004, NFR-008 |
| BIZ-003 — Analisis fleksibel | Cost Center/dimensi terkontrol | BREQ-003, BREQ-011 | FR-009–FR-013, FR-031, FR-038; BR-008–BR-009, BR-014–BR-015; NFR-016 |
| BIZ-004 — Pelaporan konsisten | Laporan bisa direkonsiliasi ke GL | BREQ-007, BREQ-028 | FR-028–FR-032, FR-067; BR-013; NFR-008 |
| BIZ-005 — Integrasi andal | Source-to-ledger dapat direkonsiliasi | BREQ-008 | FR-014, FR-019–FR-020, FR-033–FR-036; BR-012; NFR-004, NFR-009, NFR-013 |
| BIZ-006 — Tutup buku terkendali | Close/reopen dan koreksi diaudit | BREQ-006 | FR-021, FR-024–FR-027, FR-066; BR-006–BR-007; NFR-003–NFR-004 |
| BIZ-007 — Traceability berjenjang (baru v0.3) | Laporan per Organisasi/BU/Project (termasuk sub-project)/PT dan penelusuran sampai rekening koran | BREQ-013–BREQ-018 | FR-040–FR-059; BR-017–BR-023; NFR-017–NFR-018 |
| BIZ-008 — Operasional terintegrasi (baru v0.7) | Penjualan, pembelian, dan persediaan langsung tercatat di GL per PT dan project; nilai persediaan GL = buku stok; kontrol pengadaan setara GFC | BREQ-019–BREQ-024 | FR-MD-001–009, FR-SL-001–015, FR-PU-001–015, FR-ST-001–015, FR-IN-001–012 (DOC-18); BR-OPS-001–030; NFR-OPS-01–12 |

## 3. Functional requirement → story → acceptance criteria

| FR | BREQ/BIZ | User Story | Acceptance Criteria | Verifikasi utama | Status |
|---|---|---|---|---|---|
| FR-001 | BREQ-001 / BIZ-001 | US-001 | AC-001a–AC-001b | Uji akses lintas tenant pada UI/API/job/export | Not assessed |
| FR-002 | BREQ-001, BREQ-002 / BIZ-001 | US-002 | AC-002a–AC-002b | Uji validasi Company-terhadap-tenant | Not assessed |
| FR-003 | BREQ-001 / BIZ-001 | US-003 | AC-003a–AC-003h | Uji role dan Company scope server-side; cakupan per role (ACC-VAL-048); pengganti sementara (ACC-VAL-050, DR-037); DBO tanpa hak otorisasi pembayaran | Not assessed |
| FR-004 | BREQ-012 / BIZ-001, BIZ-006 | US-004 | AC-004a–AC-004b | Review audit perubahan hak akses | Not assessed |
| FR-005 | BREQ-012 / BIZ-001 | US-005 | AC-005a–AC-005b | Uji approval dan audit sesi dukungan | Not assessed |
| FR-006 | BREQ-002 / BIZ-002 | US-006 | AC-006a–AC-006b | Uji kalender fiskal dan tanggal posting | Not assessed |
| FR-007 | BREQ-002 / BIZ-002 | US-007 | AC-007a–AC-007b | Uji akun grup vs akun posting | Not assessed |
| FR-008 | BREQ-002 / BIZ-002 | US-008 | AC-008a–AC-008b | Uji duplikasi, status, dan histori akun | Not assessed |
| FR-009 | BREQ-003 / BIZ-003 | US-009 | AC-009a–AC-009b | Uji hierarki/status Cost Center | Not assessed |
| FR-010 | BREQ-003 / BIZ-003 | US-010 | AC-010a–AC-010b | Uji tambah dimensi dan scope nilai | Not assessed |
| FR-011 | BREQ-003 / BIZ-003 | US-011 | AC-011a–AC-011b | Uji required/optional dimension rules | Not assessed |
| FR-012 | BREQ-003 / BIZ-003 | US-012 | AC-012a–AC-012b | Uji valid/invalid combination | Not assessed |
| FR-013 | BREQ-003 / BIZ-003 | US-013 | AC-013a–AC-013b | Uji effective date dan migrasi terotorisasi | Not assessed |
| FR-014 | BREQ-004, BREQ-008 / BIZ-002, BIZ-005 | US-014 | AC-014a–AC-014b | Uji create draft manual dan source | Not assessed |
| FR-015 | BREQ-004 / BIZ-002 | US-015 | AC-015a–AC-015b | Uji balance dan rounding policy | Not assessed |
| FR-016 | BREQ-004 / BIZ-002 | US-016 | AC-016a–AC-016b | Uji seluruh validasi pra-posting | Not assessed |
| FR-017 | BREQ-005 / BIZ-002 | US-017 | AC-017a–AC-017b | Uji state transition dan riwayat status | Not assessed |
| FR-018 | BREQ-005 / BIZ-001, BIZ-006 | US-018 | AC-018a–AC-018b | Uji SoD, role poster/closer | Not assessed |
| FR-019 | BREQ-004, BREQ-008 / BIZ-002, BIZ-005 | US-019 | AC-019a–AC-019b | Uji duplicate retry dan concurrency | Not assessed |
| FR-020 | BREQ-004 / BIZ-002 | US-020 | AC-020a–AC-020b | Uji drill-down GL ke source dengan izin | Not assessed |
| FR-021 | BREQ-004, BREQ-005 / BIZ-002, BIZ-006 | US-021 | AC-021a–AC-021b | Uji immutability dan reversal linkage | Not assessed |
| FR-022 | BREQ-010 / BIZ-002 | US-022, US-WF-01–03 | AC-022a–AC-022b, AC-WF-01a–03c | Uji routing, aturan konflik, dan perubahan batas nilai | Not assessed |
| FR-023 | BREQ-005 / BIZ-002 | US-023 | AC-023a–AC-023b | Uji lampiran, scope, dan akses langsung | Not assessed |
| FR-024 | BREQ-002, BREQ-006 / BIZ-002, BIZ-006 | US-024 | AC-024a–AC-024b | Uji open/closed period | Not assessed |
| FR-025 | BREQ-006 / BIZ-006 | US-025 | AC-025a–AC-025b | Uji close/reopen, role, reason, audit | Not assessed |
| FR-026 | BREQ-009 / BIZ-002 | US-026 | AC-026a–AC-026b | Uji preview, unbalanced/invalid import | Not assessed |
| FR-027 | BREQ-006 / BIZ-002, BIZ-006 | US-027 | AC-027a–AC-027b | Uji historical integrity dan authorization | Not assessed |
| FR-028 | BREQ-007 / BIZ-004 | US-028 | AC-028a–AC-028b | Rekonsiliasi GL dan Trial Balance | Not assessed |
| FR-029 | BREQ-007 / BIZ-004 | US-029 | AC-029a–AC-029c | Uji mapping dan tie-out laporan; Neraca sebelum tahun lalu ditutup | Not assessed |
| FR-030 | BREQ-007 / BIZ-004 | US-030 | AC-030a–AC-030b | Uji drill-down dan authorization | Not assessed |
| FR-031 | BREQ-011 / BIZ-003, BIZ-004 | US-031 | AC-031a–AC-031b | Uji filter/grouping dan rekonsiliasi total | Not assessed |
| FR-032 | BREQ-007 / BIZ-001, BIZ-004 | US-032 | AC-032a–AC-032c | Uji ekspor terhadap filter dan scope; umur piutang dan utang (RPT-OPS-09) | Not assessed |
| FR-033 | BREQ-008 / BIZ-005 | US-033 | AC-033a–AC-033b | Contract test valid/invalid integration payload | Not assessed |
| FR-034 | BREQ-008 / BIZ-005 | US-034 | AC-034a–AC-034b | Uji status/error API dan success semantics | Not assessed |
| FR-035 | BREQ-008 / BIZ-005 | US-035 | AC-035a–AC-035b | Uji retry sementara/permanen tanpa duplicate | Not assessed |
| FR-036 | BREQ-008 / BIZ-005 | US-036 | AC-036a–AC-036b | Rekonsiliasi batch source ke hasil ledger | Not assessed |
| FR-037 | BREQ-002, BREQ-004 / BIZ-002 | US-037 | AC-037a–AC-037d | Uji pembulatan HALF_UP/HALF_EVEN, round-off otomatis, penguncian parameter | Not assessed |
| FR-038 | BREQ-003 / BIZ-003 | US-038 | AC-038a–AC-038e | Uji provisioning kolom dimensi per database tenant, kegagalan atomik, filter laporan | Not assessed |
| FR-039 | BREQ-004, BREQ-005 / BIZ-002 | US-039 | AC-039a–AC-039e | Uji format, reset, konkurensi, dan tanpa celah nomor | Not assessed |
| FR-040 | BREQ-013 / BIZ-007 | US-040 | AC-040a–AC-040b | Struktur Organisasi → BU → Project (→ sub-project) dengan masa berlaku (D-ORG-12, D-ORG-16); node di bawah induk tidak sah ditolak (ACC-VAL-040); sub-project ter-rollup; laporan historis memakai struktur lama | Not assessed |
| FR-041 | BREQ-013, BREQ-016 / BIZ-007 | US-041 | AC-041a–AC-041b | Penugasan PT lintas BU; posting di luar masa penugasan ditolak | Not assessed |
| FR-042 | BREQ-013 / BIZ-007 | US-042 | AC-042a–AC-042b | Project wajib di semua akun; seimbang per project | Not assessed |
| FR-043 | BREQ-013 / BIZ-007 | US-043 | AC-043a–AC-043c | Total node = jumlah anak; Neraca seimbang setiap node; label laporan manajemen | Not assessed |
| FR-044 | BREQ-013 / BIZ-007 | US-044 | AC-044a–AC-044b | Uji akses negatif node atas/saudara via UI, API, ekspor; penyamaran mutasi | Not assessed |
| FR-045 | BREQ-014 / BIZ-007 | US-045 | AC-045a–AC-045b | Baris bank wajib rekening dan project terdaftar | Not assessed |
| FR-046 | BREQ-014, BREQ-015 / BIZ-007 | US-046 | AC-046a–AC-046m | Impor CSV, pencocokan otomatis, mode CFG-P01, SOD-08; tumpang tindih, baris mirip, saldo, dan pembatalan impor (ACC-VAL-045, ACC-VAL-046, ACC-WARN-003); satu mutasi untuk beberapa jurnal (ACC-VAL-047) | Not assessed |
| FR-047 | BREQ-015 / BIZ-007 | US-047 | AC-047a–AC-047c | Tanda tangan ditolak bila ada UNMATCHED; SOD-09; rincian per project | Not assessed |
| FR-048 | BREQ-013 / BIZ-007 | US-048 | AC-048a–AC-048b | PT lawan wajib dan berbeda dari PT pencatat | Not assessed |
| FR-049 | BREQ-016 / BIZ-007 | US-049 | AC-049a–AC-049b | PT baru dari template siap posting | Not assessed |
| FR-050 | BREQ-014 / BIZ-007 | US-050 | AC-050a–AC-050b | Saldo per project berpindah; akun antar-project nol di PT | Not assessed |
| FR-051 | BREQ-014 / BIZ-007 | US-051 | AC-051a–AC-051c | ACC-WARN-001/002; blokir bila CFG-P05 = Ya | Not assessed |
| FR-052 | BREQ-015 / BIZ-007 | US-052 | AC-052a–AC-052e | Parameter grup berlaku dan teraudit; hanya scope Organisasi; yang melonggarkan pemeriksaan disetujui orang kedua (SOD-16) | Not assessed |
| FR-053 | BREQ-017 / BIZ-007 | US-053 | AC-053a–AC-053e | Dashboard per role scope; aksi rekonsiliasi hanya Treasury Grup; label laporan manajemen; penyamaran | Not assessed |
| FR-054 | BREQ-017 / BIZ-007 | US-054 | AC-054a–AC-054d | Neraca YTD = saldo per tanggal; pembanding periode sebelumnya; waktu data; seimbang dari data | Not assessed |
| FR-055 | BREQ-014, BREQ-017 / BIZ-007 | US-055 | AC-055a–AC-055d | Auto-match nominal sama ± 3 hari; nominal berbeda tetap UNMATCHED; 1:N/N:1 | Not assessed |
| FR-056 | BREQ-018 / BIZ-007 | US-056 | AC-056a–AC-056e | Transfer PT A1→PT B1a menghasilkan dua voucher bertaut; akun PT lain dalam satu voucher ditolak (ACC-VAL-039); reversal berpasangan; pasangan Posted tanpa approval PT lawan dan terlihat di buku PT lawan (D-ORG-18) | Not assessed |
| FR-057 | BREQ-017 / BIZ-007 | US-057 | AC-057a–AC-057e | Saldo penjelajah COA = laporan; slicer Project × PT; scope beberapa project; filter PT/project/BU dan kombinasinya, PT terisi otomatis dari header (D-ORG-17, FD-31) | Not assessed |
| FR-058 | BREQ-018 / BIZ-007 | US-058 | AC-058a–AC-058c | Alokasi E2 60/40 lintas PT; validasi sebelum posting; recurring terjadwal tetap P2 (GAP-03) | Not assessed |
| FR-059 | BREQ-018, BREQ-024 / BIZ-007, BIZ-008 | US-059 | AC-059a–AC-059f | SI → piutang + PPN keluaran (CFG-P07 default 11%); PE melunasi; rekonsiliasi bank tetap di Treasury; PI → utang + PPN masukan; PR → 2150 lalu PI mendebit 2150 (D-OPS-06/07) | Not assessed |
| FR-060 | BREQ-025 / BIZ-004* | US-060 | AC-060a–AC-060c | Default tenant, ganti bahasa tanpa logout, locale tidak aktif ditolak ACC-VAL-041 | Not assessed |
| FR-061 | BREQ-025 / BIZ-004* | US-061 | AC-061a–AC-061c | Kode pesan sama di semua bahasa; audit dirender dari kode | Not assessed |
| FR-062 | BREQ-025 / BIZ-004* | US-062 | AC-062a–AC-062b | Angka ekspor identik lintas bahasa | Not assessed |
| FR-063 | BREQ-025 / BIZ-004* | US-063 | AC-063a–AC-063c | Rilis gagal bila cakupan P0 < 100%; fallback en-US | Not assessed |
| FR-064 | BREQ-025 / BIZ-004* | US-064 | AC-064a–AC-064c | P1; daftar master perlu konfirmasi | Not assessed |
| FR-065 | BREQ-025 / BIZ-004* | US-065 | AC-065a–AC-065b | P1; `print_locale` Customer/Supplier | Not assessed |
| FR-066 | BREQ-006 / BIZ-006 | US-066 | AC-066a–AC-066f | P1, sebelum Desember 2027. Uji jurnal penutup per project, Laba Rugi tahun lama, dan koreksi setelah tutup tahun | Not assessed |
| FR-067 | BREQ-007, BREQ-028 / BIZ-004 | US-067 | AC-067a–AC-067i | Uji nilai per baris, pindah dana, pembatalan, saldo awal, dan kecocokan dengan Neraca | Not assessed |

\* BREQ-025 belum punya tujuan bisnis (BIZ) khusus; sementara dipetakan ke BIZ-004 (laporan dapat dipakai pengguna). **Perlu konfirmasi** sponsor apakah perlu BIZ adopsi pengguna tersendiri.

## 3A. Modul operasional: BREQ → FR → story → entitas → desain → verifikasi

Baru v0.7. FR dan kriteria rinci di DOC-18 §6; story di User Stories §I; entitas di DOC-20 §4; desain sesuai alokasi FSD v0.6 (FD-34–FD-41, SCR-40–SCR-57; SI/PI/PE memakai FD-33 dan layar Accounting SCR-37–SCR-39). Story P2 tidak punya AC (dicatat di User Stories §I.1).

| FR | Prio | BREQ / BIZ | User Story / AC | Entitas DOC-20 | Desain (FD / SCR) | Verifikasi utama | Status |
|---|---|---|---|---|---|---|---|
| FR-MD-001 | P0 | BREQ-019 / BIZ-008 | US-MD-001 / AC-MD-001a–b | ITEM, CUSTOMER, SUPPLIER (master SA-12–SA-15) | FD-34 / SCR-40–SCR-45 | Audit sebelum/sesudah; akses master ditolak ACC-VAL-014 | Not assessed |
| FR-MD-002 | P0 | BREQ-019 / BIZ-008 | US-MD-002 / AC-MD-002a–b | ITEM, STOCK_LEDGER_ENTRY | FD-34 / SCR-40 | Ubah `stock_uom` ditolak OPS-VAL-003; hapus ditolak OPS-VAL-002 | Not assessed |
| FR-MD-003 | P0 | BREQ-019, BREQ-024 / BIZ-008 | US-MD-003 / AC-MD-003a–b | ITEM_DEFAULT, ITEM_GROUP_DEFAULT, PARTY_ACCOUNT | FD-34 / SCR-40, SCR-41 | Default bertingkat menghasilkan akun 4130 | Not assessed |
| FR-MD-004 | P0 | BREQ-019 / BIZ-008 | US-MD-004 / AC-MD-004a–b | MASTER_COMPANY_RESTRICTION | FD-34 / SCR-40, SCR-42–SCR-44 | Pihak terbatas PT ditolak OPS-VAL-014 | Not assessed |
| FR-MD-005 | P0 | BREQ-019 / BIZ-008 | US-MD-005 / AC-MD-005a–c | Master SA-12–SA-15, IMPORT_BATCH, AUDIT_EVENT | FD-34 / SCR-57 | Mode uji tanpa simpan; semua-atau-tidak; file yang sama disimpan sekali (OPS-VAL-068) | Not assessed |
| FR-MD-006 | P0 | BREQ-019, BREQ-023, BREQ-024 / BIZ-008 | US-MD-006 / AC-MD-006a–b | STOCK_RECONCILIATION (Opening), STOCK_LEDGER_ENTRY, STOCK_BALANCE | FD-39 / SCR-54, SCR-57 | STOCK_BALANCE = GL 1150 = Rp 45 jt; K 3900; 1150 di impor GL ditolak | Not assessed |
| FR-MD-007 | P0 | BREQ-019 / BIZ-008 | US-MD-007 / AC-MD-007a–b | ITEM, SUPPLIER, WAREHOUSE, STOCK_RECONCILIATION | FD-34 / SCR-57 | Pemetaan GFC; laporan duplikasi NPWP | Not assessed |
| FR-MD-008 | P1 | BREQ-019, BREQ-020 / BIZ-008 | US-MD-008 / AC-MD-008a–b | PRICING_RULE, ITEM_PRICE, PRICE_LIST, ITEM_UOM | FD-34 / SCR-44 | Harga 24 × 4.500 = Rp 108.000 | Not assessed |
| FR-MD-009 | P1 | BREQ-019 / BIZ-008 | US-MD-009 / AC-MD-009a–b | CUSTOMER, SUPPLIER (status draft) | FD-34 / SCR-42, SCR-43 | Pihak draft ditolak di SO Submitted | Not assessed |
| FR-MD-010 | P0 | BREQ-019, BREQ-024 / BIZ-008 | US-MD-010 / AC-MD-010a–e | UNIT_OPENING_COST, PROPERTY_UNIT | FD-13 / SCR-14 | Tanpa voucher; selisih terhadap 146x diperingatkan; 2156 menurut yang sudah ditagih (BR-OPS-048) | Not assessed |
| FR-MD-011 | P0 | BREQ-009, BREQ-019 / BIZ-008 | US-MD-011 / AC-MD-011a–i | OPENING_PARTY_LINE, SALES_INVOICE, PURCHASE_INVOICE, PAYMENT_SCHEDULE, PAYMENT_ENTRY | FD-13 / SCR-14 | OPS-VAL-057, 069; 3900 nol setelah seluruh saldo awal dimuat | Not assessed |
| FR-MD-012 | P0 | BREQ-009, BREQ-019 / BIZ-008 | US-MD-012 / AC-MD-012a–e | OPENING_BALANCE_IMPORT, OPENING_BALANCE_IMPORT_LINE, OPENING_PARTY_LINE | FD-13 / SCR-14 | OPS-VAL-065–067; saldo tidak berubah setelah impor kedua ditolak | Not assessed |
| FR-MD-013 | P0 | BREQ-019 / BIZ-008 | US-MD-013 / AC-MD-013a–h | SETTING_DEFINITION, SETTING_VALUE (DOC-06) | FD-34 / SCR-56 | OPS-VAL-074; ACC-VAL-014; nilai bertingkat; persetujuan orang kedua; hak ubah per pengelola; saldo 2150 nol setelah faktur | Not assessed |
| FR-MD-014 | P0 | DOC-25 K75 | US-MD-014 / AC-MD-014a–d | TAX_RATE, TAX_TEMPLATE_LINE | FD-34 (R-34.22) / SCR-58 | OPS-VAL-075; SOD-16; tarif menurut tanggal pajak | Not assessed |
| FR-SL-001 | P1 | BREQ-020 / BIZ-008 | US-SL-001 / AC-SL-001a–b | QUOTATION, QUOTATION_ITEM | FD-35 / SCR-46 | Status Expired; konversi ke SO | Setelah go-live (K35) |
| FR-SL-002 | P0 | BREQ-020 / BIZ-008 | US-SL-002 / AC-SL-002a–b | SALES_ORDER, SALES_ORDER_ITEM, DOCUMENT_TAX_LINE, PAYMENT_SCHEDULE | FD-35 / SCR-47 | Harga, PPN CFG-P07, jadwal bayar | Setelah go-live (K35) |
| FR-SL-003 | P0 | BREQ-020 / BIZ-008 | US-SL-003 / AC-SL-003a–b | SALES_ORDER, WAREHOUSE | FD-35 / SCR-47 | OPS-VAL-007, OPS-VAL-015 | Setelah go-live (K35) |
| FR-SL-004 | P0 | BREQ-020 / BIZ-008 | US-SL-004 / AC-SL-004a–e | SALES_ORDER, WORKFLOW_INSTANCE | FD-35 / SCR-47, SCR-56 | Menunggu Persetujuan Harga; OPS-SOD-06 | Setelah go-live (K35) |
| FR-SL-005 | P1 | BREQ-020 / BIZ-008 | US-SL-005 / AC-SL-005a–b | CUSTOMER_CREDIT_LIMIT, SALES_ORDER | FD-35 / SCR-47, SCR-56 | Blokir/peringatan CFG-SL03; OPS-VAL-022; OPS-SOD-07 | Setelah go-live (K35) |
| FR-SL-006 | P1 | BREQ-020, BREQ-024 / BIZ-008 | US-SL-006 / AC-SL-006a–c | PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE | FD-33 / SCR-37–SCR-39 | D 2123 / K 1120 saat alokasi; PPN 2130 saat uang diterima (DOC-25 K22) | Setelah go-live (K24, K35) |
| FR-SL-007 | P0 | BREQ-020, BREQ-024 / BIZ-008 | US-SL-007 / AC-SL-007a–b | DELIVERY_NOTE, DELIVERY_NOTE_ITEM, STOCK_LEDGER_ENTRY | FD-35, FD-41 / SCR-48 | D 5120 / K 1150 Rp 192.000 project C1 | Setelah go-live (K35) |
| FR-SL-008 | P0 | BREQ-020, BREQ-022 / BIZ-008 | US-SL-008 / AC-SL-008a–b | DELIVERY_NOTE_ITEM, STOCK_BALANCE | FD-35 / SCR-48 | OPS-VAL-018, OPS-VAL-017 | Setelah go-live (K35) |
| FR-SL-009 | P0 | BREQ-020, BREQ-024 / BIZ-008 | US-SL-009 / AC-SL-009a–c | SALES_INVOICE, SALES_INVOICE_ITEM | FD-33, FD-41 / SCR-37–SCR-39 | D 1120 / K 4130 / K 2130; OPS-VAL-025 | Not assessed |
| FR-SL-010 | P1 | BREQ-020, BREQ-024 / BIZ-008 | US-SL-010 / AC-SL-010a–b | SALES_INVOICE (update stok), STOCK_LEDGER_ENTRY | FD-33, FD-41 / SCR-37–SCR-39, SCR-56 | Pendapatan + HPP satu voucher (CFG-SL07) | Setelah go-live (K35) |
| FR-SL-011 | P0 | BREQ-020, BREQ-024 / BIZ-008 | US-SL-011 / AC-SL-011a–b | PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE | FD-33 / SCR-37–SCR-39 | Paid/Partly Paid; ACC-VAL-035; OPS-VAL-038 | Not assessed |
| FR-SL-012 | P0 | BREQ-020, BREQ-024 / BIZ-008 | US-SL-012 / AC-SL-012a–b | DELIVERY_NOTE (retur), SALES_INVOICE (credit note) | FD-35 / SCR-48 | D 1150 / K 5120 Rp 16.000; OPS-VAL-034 | Setelah go-live (K35) |
| FR-SL-013 | P0 | BREQ-020 / BIZ-008 | US-SL-013 / AC-SL-013a–b | SALES_ORDER | FD-35 / SCR-47 | Cancel ditolak OPS-VAL-026; Close | Setelah go-live (K35) |
| FR-SL-014 | P1 | BREQ-020, BREQ-022 / BIZ-008 | US-SL-014 / AC-SL-014a–b | BATCH, DELIVERY_NOTE_ITEM | FD-35 / SCR-48 | Saran FEFO; OPS-VAL-030 | Setelah go-live (K35) |
| FR-SL-015 | P2 | BREQ-020 / BIZ-008 | US-SL-015 (tanpa AC) | SALES_ORDER, PURCHASE_RECEIPT, CUSTOMER (`represents_company_id`) | FD-35 (P2) | Ditetapkan bila opsi jual-beli dipilih | Pending scope; setelah go-live (K35) |
| FR-PU-001 | P0 | BREQ-021 / BIZ-008 | US-PU-001 / AC-PU-001a–b | MATERIAL_REQUEST, MATERIAL_REQUEST_ITEM | FD-36 / SCR-49 | Nomor seri PT A1; OPS-VAL-015/028 | Not assessed |
| FR-PU-002 | P0 | BREQ-021 / BIZ-008 | US-PU-002 / AC-PU-002a–c | MATERIAL_REQUEST, WORKFLOW_INSTANCE | FD-36 / SCR-49 | OPS-SOD-01 (ACC-VAL-013) | Not assessed |
| FR-PU-003 | P0 | BREQ-021 / BIZ-008 | US-PU-003 / AC-PU-003a–b | SUPPLIER_QUOTATION, SUPPLIER_QUOTATION_ITEM | FD-36 / SCR-50 | Pembanding dan konversi ke PO | Not assessed |
| FR-PU-004 | P0 | BREQ-021 / BIZ-008 | US-PU-004 / AC-PU-004a–b | PURCHASE_ORDER, PURCHASE_ORDER_ITEM, PAYMENT_SCHEDULE | FD-36 / SCR-50 | CBD/COD/TOP tanpa DP; OPS-VAL-041 | Not assessed |
| FR-PU-005 | P0 | BREQ-021 / BIZ-008 | US-PU-005 / AC-PU-005a–b | PURCHASE_ORDER, MATERIAL_REQUEST | FD-36 / SCR-50, SCR-56 | OPS-VAL-024, OPS-VAL-023 | Not assessed |
| FR-PU-006 | P0 | BREQ-021 / BIZ-008 | US-PU-006 / AC-PU-006a–d | PURCHASE_ORDER, WORKFLOW_INSTANCE, SUPPLIER (`on_hold`) | FD-36 / SCR-50 | Dua tingkat, CFG-PU10; OPS-SOD-02; OPS-VAL-035 | Not assessed |
| FR-PU-007 | P1 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-007 / AC-PU-007a–b | PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE | FD-33 / SCR-37–SCR-39 | DP SPK: D 1161 / K bank; alokasi D 2110 / K 1161 | Not assessed |
| FR-PU-008 | P0 | BREQ-021, BREQ-022, BREQ-024 / BIZ-008 | US-PU-008 / AC-PU-008a–b | PURCHASE_RECEIPT, PURCHASE_RECEIPT_ITEM, ATTACHMENT, STOCK_LEDGER_ENTRY | FD-36, FD-41 / SCR-51 | D 1150 / K 2150; OPS-VAL-036, OPS-VAL-019 | Not assessed |
| FR-PU-009 | P0 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-009 / AC-PU-009a–b | PURCHASE_RECEIPT_ITEM, ITEM (`item_kind`) | FD-36, FD-41 / SCR-51 | D 1210 / K 2155; di bawah ambang D beban / K 2150 | Not assessed |
| FR-PU-010 | P0 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-010 / AC-PU-010a–e | PURCHASE_INVOICE, PURCHASE_INVOICE_ITEM, ATTACHMENT | FD-33, FD-41 / SCR-37–SCR-39 | Tiga arah OPS-VAL-020; nomor faktur OPS-VAL-079; OPS-SOD-03; D 2150 / D 1140 / K 2110 | Not assessed |
| FR-PU-011 | P0 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-011 / AC-PU-011a–b | PURCHASE_INVOICE | FD-33 / SCR-37–SCR-39, SCR-56 | D 5210 / D 1140 / K 2110 (CFG-PU08) | Not assessed |
| FR-PU-012 | P0 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-012 / AC-PU-012a–d | PURCHASE_INVOICE (Belanja Langsung), STOCK_LEDGER_ENTRY, ATTACHMENT | FD-37 / SCR-52 | K 2160 (uang pribadi) / K 1111 (kas kecil); OPS-VAL-023, OPS-VAL-080; RPT-OPS-26; OPS-SOD-04 | Not assessed |
| FR-PU-013 | P0 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-013 / AC-PU-013a–e | PAYMENT_ENTRY, PAYMENT_SCHEDULE | FD-33, FD-43 / SCR-37–SCR-39, SCR-66 | Partly Paid → Paid; OPS-VAL-035, OPS-VAL-050, OPS-VAL-093; OPS-SOD-11; verifikasi Accounting sebelum bayar (R-33.7, SOD-10) | Not assessed |
| FR-PU-014 | P0 | BREQ-021, BREQ-024 / BIZ-008 | US-PU-014 / AC-PU-014a–b | PURCHASE_RECEIPT (retur), PURCHASE_INVOICE (debit note) | FD-36 / SCR-51 | D 2150 / K 1150 Rp 250.000; OPS-VAL-034 | Not assessed |
| FR-PU-015 | P1 | BREQ-021 / BIZ-008 | US-PU-015 / AC-PU-015a–b | PURCHASE_ORDER, MATERIAL_REQUEST | FD-36 / SCR-49, SCR-50 | Close dengan alasan; laporan outstanding | Not assessed |
| FR-PU-016 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-016 / AC-PU-016a–b | PURCHASE_ORDER (`dispatch_status`), PURCHASE_RECEIPT | Belum dialokasikan | Status Di Vendor → Delivery → On-Site % | Not assessed |
| FR-PU-017 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-017 / AC-PU-017a–b | PURCHASE_RECEIPT, ATTACHMENT (watermark) | Belum dialokasikan | OPS-VAL-036 | Not assessed |
| FR-PU-018 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-018 / AC-PU-018a–b | SUPPLIER (jenis Perorangan) | Belum dialokasikan | PO tanpa NPWP badan; Hold OQ-PRC-05 | Not assessed |
| FR-PU-019 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-019 / AC-PU-019a–b | ITEM_PRICE per kota (usulan) | Belum dialokasikan | Laporan HSP RPT-OPS-19 | Not assessed |
| FR-PU-020 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-020 / AC-PU-020a–d | NUMBERING_SERIES (DOC-06 VN-009, VN-010) | Belum dialokasikan | Format diputuskan tim proyek (DOC-25 K98) | Not assessed |
| FR-PU-021 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-021 / AC-PU-021a–k | DISBURSEMENT_VOUCHER, DISBURSEMENT_VOUCHER_ALLOCATION, PURCHASE_INVOICE_ITEM_ALLOCATION | FD-43 / SCR-66; SOP-41 | OPS-VAL-042, OPS-VAL-047, OPS-VAL-049–053, OPS-VAL-055, OPS-VAL-093, OPS-SOD-09, OPS-SOD-11, BR-OPS-031, BR-OPS-036; DOC-24 WFT-08 | Not assessed |
| FR-PU-022 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-022 / AC-PU-022a–b | MATERIAL_REQUEST (jenis SPK), ATTACHMENT | Belum dialokasikan | OPS-VAL-039 | Setelah go-live (K66) |
| FR-PU-023 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-023 / AC-PU-023a–b | VENDOR_VERIFICATION | Belum dialokasikan | OPS-VAL-043 | Setelah go-live (K66) |
| FR-PU-024 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-024 / AC-PU-024a–b | SERVICE_CONTRACT | Belum dialokasikan | CFG-PU07, OPS-SOD-10 | Setelah go-live (K66) |
| FR-PU-025 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-025 / AC-PU-025a–b | SERVICE_CONTRACT, ATTACHMENT | Belum dialokasikan | OPS-VAL-036 | Setelah go-live (K66) |
| FR-PU-026 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-026 / AC-PU-026a–b | PROGRESS_OPNAME, SERVICE_CONTRACT | Belum dialokasikan | OPS-VAL-044, OPS-SOD-10 | Setelah go-live (K66) |
| FR-PU-027 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-027 / AC-PU-027a–b | SERVICE_CONTRACT_ADDENDUM | Belum dialokasikan | Persetujuan sesuai nilai baru | Setelah go-live (K66) |
| FR-PU-028 | P0 | DOC-26 (meeting 15 Des 2026) | US-PU-028 / AC-PU-028a–b | HANDOVER_CERTIFICATE (BAST) | Belum dialokasikan | SPK Completed | Setelah go-live (K66) |
| FR-PU-029 | P1 | DOC-26 (meeting 15 Des 2026) | US-PU-029 / AC-PU-029a–b | SERVICE_CONTRACT, PROGRESS_OPNAME | Belum dialokasikan | Laporan sisa SPK | Setelah go-live (K66) |
| FR-PU-030 | P1 | DOC-26 (meeting 15 Des 2026) | US-PU-030 / AC-PU-030a–d, AC-PU-032a–b | BUDGET_OVERRUN_LOG (DOC-20 §4.6B) | FD-36 (R-36.14), FD-48 / SCR-74 | Peringatan dan alasan wajib, tidak memblokir (TA-12, K34); level project per kategori pekerjaan (DOC-25 K21, K72) | Not assessed |
| FR-PU-031 | P0 | DOC-25 §5 B6 | US-PU-031 / AC-PU-031a–l | PURCHASE_INVOICE (Belanja Langsung), DISBURSEMENT_VOUCHER; EXPENSE_TYPE, EXPENSE_TYPE_ACCOUNT, EXPENSE_TYPE_DOCUMENT, EXPENSE_TYPE_CHANGE; master Kontrak belum dimodelkan (DOC-25 HD-07) | FD-37, FD-44 / SCR-52, SCR-67; SOP-41 | OPS-VAL-045, OPS-VAL-046, OPS-VAL-070, OPS-VAL-088, OPS-VAL-092; BR-OPS-051; DOC-24 WFT-05 | Not assessed |
| FR-PU-032 | P0 (usulan) | DOC-25 K47, K72 | US-PU-032 / AC-PU-032c–g | BUDGET_CATEGORY, BUDGET_VERSION, BUDGET_LINE, BUDGET_MANUAL_USAGE | FD-48, FD-36 (R-36.14) / SCR-74 | OPS-VAL-054, 072, 073; DR-OPS-052; sisa RAB menurut BR-OPS-036 | Not assessed |
| FR-PU-033 | P0 (usulan) | DOC-25 K48 | US-PU-033 / AC-PU-033a–g | PAYMENT_ENTRY_DEDUCTION, SUPPLIER_CERTIFICATE, TAX_RATE | FD-33 (R-33.9) / SCR-39 | OPS-VAL-056; daftar PPh = saldo utang PPh | Not assessed |
| FR-PU-034 | P0 | DOC-25 K75 | US-PU-034 / AC-PU-034a–e | PURCHASE_INVOICE, DOCUMENT_TAX_LINE, TAX_RATE | FD-33 (R-33.10, R-33.11) / SCR-38 | OPS-VAL-076; 1140 hanya untuk PT yang sudah PKP dengan faktur pajak | Not assessed |
| FR-ST-001 | P0 | BREQ-022 / BIZ-008 | US-ST-001 / AC-ST-001a–b | WAREHOUSE, WAREHOUSE_TYPE | FD-34 / SCR-45 | OPS-VAL-005, OPS-VAL-028 | Not assessed |
| FR-ST-002 | P0 | BREQ-022, BREQ-023 / BIZ-008 | US-ST-002 / AC-ST-002a–b | STOCK_LEDGER_ENTRY, STOCK_BALANCE (kunci item + gudang + project) | FD-38 / SCR-55 | Baris pembalik; UPDATE/DELETE ditolak | Not assessed |
| FR-ST-003 | P0 | BREQ-022, BREQ-024 / BIZ-008 | US-ST-003 / AC-ST-003a–b | STOCK_ENTRY, STOCK_ENTRY_ITEM, STOCK_ENTRY_TYPE | FD-38 / SCR-53 | D 1150 / K 5230 Rp 200.000 | Not assessed |
| FR-ST-004 | P0 | BREQ-022, BREQ-024 / BIZ-008 | US-ST-004 / AC-ST-004a–b | STOCK_ENTRY, STOCK_ENTRY_ITEM | FD-38 / SCR-53 | D 5210 / K 1150 Rp 60.000 project A1 | Not assessed |
| FR-ST-005 | P0 | BREQ-022 / BIZ-008 | US-ST-005 / AC-ST-005a–b | STOCK_ENTRY, STOCK_LEDGER_ENTRY | FD-38 / SCR-53 | Dua SLE tanpa voucher | Not assessed |
| FR-ST-006 | P0 | BREQ-022, BREQ-024 / BIZ-008 | US-ST-006 / AC-ST-006a–b | STOCK_ENTRY, STOCK_BALANCE, VOUCHER | FD-38, FD-41 / SCR-53 | 1190 seimbang per project (ACC-VAL-034) | Not assessed |
| FR-ST-007 | P1 | BREQ-022, BREQ-024 / BIZ-008 | US-ST-007 / AC-ST-007a–b | STOCK_ENTRY (pasangan), VOUCHER (`inter_company_ref_id`) | FD-38, FD-41 / SCR-53 | 1130/2140 bertaut tanpa approval PT tujuan (D-ORG-18); OPS-VAL-029 | Not assessed |
| FR-ST-008 | P2 | BREQ-022 / BIZ-008 | US-ST-008 (tanpa AC) | STOCK_ENTRY, WAREHOUSE (transit) | FD-38 (P2) | — | Pending scope |
| FR-ST-009 | P0 | BREQ-022, BREQ-024 / BIZ-008 | US-ST-009 / AC-ST-009a–b | STOCK_RECONCILIATION, STOCK_RECONCILIATION_ITEM, STOCK_ADJUSTMENT_REASON | FD-39 / SCR-54 | D 5230 / K 1150 Rp 9.600; OPS-VAL-032; OPS-SOD-05 | Not assessed |
| FR-ST-010 | P1 | BREQ-022 / BIZ-008 | US-ST-010 / AC-ST-010a–b | STOCK_RECONCILIATION, WAREHOUSE (beku) | FD-39 / SCR-54, SCR-56 | Gudang beku menolak DN; hitung buta | Not assessed |
| FR-ST-011 | P0 | BREQ-022, BREQ-023 / BIZ-008 | US-ST-011 / AC-ST-011a–b | STOCK_BALANCE, STOCK_LEDGER_ENTRY | FD-38, FD-40 / SCR-53 | Saldo masa depan negatif ditolak; 50 DN paralel (NFR-OPS-01) | Not assessed |
| FR-ST-012 | P1 | BREQ-022 / BIZ-008 | US-ST-012 / AC-ST-012a–b | BATCH | FD-38 / SCR-51, SCR-53 | OPS-VAL-030 | Not assessed |
| FR-ST-013 | P1 | BREQ-022, BREQ-021 / BIZ-008 | US-ST-013 / AC-ST-013a–b | ITEM_REORDER, MATERIAL_REQUEST | FD-38, FD-36 / SCR-49 | Satu MR Draft per item/gudang | Not assessed |
| FR-ST-014 | P1 | BREQ-022 / BIZ-008 | US-ST-014 / AC-ST-014a–b | WAREHOUSE (pinjaman), STOCK_ENTRY | FD-38 / SCR-45, SCR-53 | Pemakaian alasan "Rusak" | Not assessed |
| FR-ST-015 | P2 | BREQ-022 / BIZ-008 | US-ST-015 (tanpa AC) | SERIAL_NO | FD-38 (P2) | — | Pending scope |
| FR-ST-016 | P0 | BREQ-022 / BIZ-008 | US-ST-016 / AC-ST-016a–c | STOCK_ENTRY_ITEM_ALLOCATION, PROPERTY_UNIT | FD-38 / SCR-53 | Stok dan voucher tidak berubah; OPS-VAL-048; CL-13 | Not assessed |
| FR-IN-001 | P0 | BREQ-023 / BIZ-008 | US-IN-001 / AC-IN-001a–b | STOCK_LEDGER_ENTRY, STOCK_BALANCE (kunci item + gudang + project) | FD-40 / SCR-55 | Rate Rp 3.200; rate per project berbeda | Not assessed |
| FR-IN-002 | P1 | BREQ-023 / BIZ-008 | US-IN-002 / AC-IN-002a–b | STOCK_VALUATION_LAYER, ITEM | FD-40 / SCR-40 | HPP FIFO Rp 372.000; OPS-VAL-003 | Not assessed |
| FR-IN-003 | P0 | BREQ-023, BREQ-024 / BIZ-008 | US-IN-003 / AC-IN-003a–b | DELIVERY_NOTE_ITEM, STOCK_LEDGER_ENTRY | FD-40 / SCR-48, SCR-55 | Laba kotor dari HPP DN; SI tanpa HPP ganda | Setelah go-live, mengikuti DN penjualan (K35) |
| FR-IN-004 | P0 | BREQ-024 / BIZ-008 | US-IN-004 / AC-IN-004a–b | STOCK_LEDGER_ENTRY, INTEGRATION_MESSAGE, VOUCHER, GL_ENTRY | FD-41 | Periode tertutup ACC-VAL-003/OPS-VAL-037 tanpa SLE; auto-post BR-OPS-012 | Not assessed |
| FR-IN-005 | P0 | BREQ-023, BREQ-024 / BIZ-008 | US-IN-005 / AC-IN-005a–b | WAREHOUSE, ITEM_DEFAULT, ITEM_GROUP_DEFAULT | FD-40, FD-41 / SCR-45, SCR-56 | Akun 1150 dari default PT; OPS-VAL-033 | Not assessed |
| FR-IN-006 | P0 | BREQ-023, BREQ-024 / BIZ-008 | US-IN-006 / AC-IN-006a–b | STOCK_REPOST_REQUEST, STOCK_LEDGER_ENTRY, VOUCHER | FD-40 / SCR-55 | Jurnal penyesuaian baru; periode tertutup dihentikan; OPS-VAL-031 | Not assessed |
| FR-IN-007 | P1 | BREQ-023, BREQ-024 / BIZ-008 | US-IN-007 / AC-IN-007a–b | PURCHASE_INVOICE_ITEM, STOCK_LEDGER_ENTRY | FD-40, FD-41 | 1150 +Rp 10.000, 5120 Rp 20.000 | Not assessed |
| FR-IN-008 | P0 | BREQ-023, BREQ-024 / BIZ-008 | US-IN-008 / AC-IN-008a–b | STOCK_BALANCE, GL_ENTRY | FD-40, FD-41 / SCR-55 | Nilai stok = GL 1150 per project (NFR-OPS-04); checklist FD-14 | Not assessed |
| FR-IN-009 | P0 | BREQ-023 / BIZ-008 | US-IN-009 / AC-IN-009a–b | STOCK_LEDGER_ENTRY, STOCK_BALANCE | FD-40 / SCR-55 | Kartu stok = STOCK_BALANCE; scope NFR-017; filter D-ORG-17 | Not assessed |
| FR-IN-010 | P1 | BREQ-023, BREQ-020 / BIZ-008 | US-IN-010 / AC-IN-010a–b | SALES_INVOICE_ITEM, DELIVERY_NOTE_ITEM | FD-40 / SCR-55 | Laba kotor Rp 108.000 (36%) | Not assessed |
| FR-IN-011 | P1 | BREQ-023 / BIZ-008 | US-IN-011 / AC-IN-011a–b | STOCK_VALUATION_LAYER, BATCH | FD-40 / SCR-55 | Kelompok > 180 hari | Not assessed |
| FR-IN-012 | P0 | BREQ-023 / BIZ-008 | US-IN-012 / AC-IN-012a–b | ITEM_UOM, UOM (`must_be_whole_number`) | FD-40 | OPS-VAL-016; decimal(24,6); round-off 5240 | Not assessed |
| FR-WF-001–FR-WF-007, FR-WF-019, FR-WF-027 (DOC-24) | P0 | BREQ-005, BREQ-010 / BIZ-002 | US-WF-01, US-WF-02 / AC-WF-01a–d, AC-WF-02a–c | WORKFLOW, WORKFLOW_STATE, WORKFLOW_TRANSITION (DOC-06 §5.4A) | FD-49 / SCR-59 | WF-VAL-012, WF-VAL-013; dokumen berjalan memakai batas lama (BR-WF-08) | Not assessed |
| FR-WF-008–FR-WF-013, FR-WF-015, FR-WF-017 (DOC-24) | P0 | BREQ-005, BREQ-010 / BIZ-002 | US-WF-04 / AC-WF-04a–c | WORKFLOW_INSTANCE, WORKFLOW_TASK | FD-09 / SCR-13 | SoD dan aksi bersamaan (WF-VAL-008) | Not assessed |
| FR-WF-014, FR-WF-018 (DOC-24) | P0 | BREQ-005 / BIZ-002 | US-WF-06 / AC-WF-06a–b | WORKFLOW_ACTION_LOG, AUDIT_EVENT | FD-09, FD-49 / SCR-13, SCR-59 | Riwayat memuat nilai dan batas yang dipakai | Not assessed |
| FR-WF-028 (DOC-24) | P0 | BREQ-010 / BIZ-002 | US-WF-03 / AC-WF-03a–c | WORKFLOW (`submitted_by`, `published_by`) | FD-49 / SCR-59 | SOD-15, DR-WF-08 | Not assessed |
| FR-WF-029 (DOC-24) | P0 | BREQ-010 / BIZ-002 | US-WF-05 / AC-WF-05a–b | WORKFLOW_TASK, USER_ROLE_ASSIGNMENT | FD-49 / SCR-13 | Langkah wajib menunggu; langkah lain dilewati dan tercatat | Not assessed |

## 4. Business rule traceability

| Business Rule | BREQ/BIZ | FR terkait | Cerita/AC | Catatan verifikasi |
|---|---|---|---|---|
| BR-001 Tenant boundary | BREQ-001 / BIZ-001 | FR-001, FR-003, FR-033 | US-001, US-003, US-033 | Uji negatif lintas tenant di semua permukaan |
| BR-002 Satu tenant dan Company per voucher/GL | BREQ-001, BREQ-002 / BIZ-001 | FR-002, FR-016, FR-020 | US-002, US-016, US-020 | Referential/scope integrity |
| BR-003 Akun posting aktif | BREQ-002, BREQ-004 / BIZ-002 | FR-007, FR-008, FR-016 | US-007, US-008, US-016 | Tolak group/inactive account |
| BR-004 Debit = kredit setelah pembulatan initial setup | BREQ-004 / BIZ-002 | FR-015, FR-016, FR-037 | US-015, US-016, US-037 | Uji presisi, metode pembulatan, toleransi, dan round-off (ERD RP-001–RP-008) |
| BR-005 Kebijakan multi-currency | BREQ-002 / BIZ-002 | FR-006, FR-014–FR-016 | US-006, US-014–US-016 | Pending: kurs/FX belum diputuskan; rounding sudah diatur FR-037 |
| BR-006 Koreksi tanpa edit posted | BREQ-004, BREQ-006 / BIZ-002, BIZ-006 | FR-021, FR-027 | US-021, US-027 | Uji immutability dan reference reversal |
| BR-007 Closed period/reopen | BREQ-006 / BIZ-006 | FR-024, FR-025, FR-066 | US-024, US-025, US-066 | Uji izin, alasan, audit; hanya jurnal penutup tahun yang dikecualikan |
| BR-008 Cost Center dan dimensi terpisah | BREQ-003 / BIZ-003 | FR-009–FR-012 | US-009–US-012 | Uji field/rules masing-masing |
| BR-009 Inactive master menjaga histori | BREQ-002, BREQ-003 / BIZ-002, BIZ-003 | FR-008, FR-009, FR-013 | US-008, US-009, US-013 | Uji transaksi historis dan transaksi baru |
| BR-010 Nomor voucher per series, tanpa celah | BREQ-005 / BIZ-002 | FR-014, FR-039 | US-014, US-039 | Uji keunikan per Company, reset, dan konkurensi (ERD VN-001–VN-008); default pattern pending |
| BR-011 Segregation of duties | BREQ-010 / BIZ-002 | FR-018, FR-022, FR-025 | US-018, US-022, US-025 | Uji kombinasi role dan self-approval |
| BR-012 Identitas proses otomatis | BREQ-008, BREQ-012 / BIZ-001, BIZ-005 | FR-004, FR-020, FR-033–FR-036 | US-004, US-020, US-033–US-036 | Audit actor/service, source, correlation |
| BR-013 Saldo hanya dari posting efektif | BREQ-004, BREQ-007 / BIZ-002, BIZ-004 | FR-017, FR-020, FR-028–FR-030 | US-017, US-020, US-028–US-030 | Rekonsiliasi status dan laporan |
| BR-014 Scope/tanggal efektif dimensi | BREQ-003 / BIZ-003 | FR-010–FR-013 | US-010–US-013 | Uji Company scope dan effective date |
| BR-015 Dimensi sebagai kolom key ke master | BREQ-003 / BIZ-003 | FR-010–FR-012, FR-031, FR-038 | US-010–US-012, US-031, US-038 | Uji FK ke master, satu nilai per dimensi, filter berbasis key |
| BR-016 Database per tenant | BREQ-001 / BIZ-001 | FR-001, FR-003, FR-033 | US-001, US-003, US-033 | Uji routing database tenant dari `erp_master`, request tanpa konteks tenant atau tenant tidak aktif, kredensial lintas tenant ditolak, connection pool reuse |
| BR-017 Seimbang per project | BREQ-013 / BIZ-007 | FR-042, FR-050 | US-042, US-050 | Voucher dua project tidak seimbang ditolak; akun antar-project nol di PT |
| BR-018 Project sesuai penugasan PT | BREQ-013 / BIZ-007 | FR-041 | US-041 | Posting di luar masa penugasan ditolak |
| BR-019 Scope ORG_UNIT hanya baca | BREQ-013 / BIZ-007 | FR-044 | US-044 | Pengguna scope BU tidak dapat posting tanpa role Company; DBO (`BU_APPROVER`) menyetujui hanya di BU atau project-nya |
| BR-020 Label laporan manajemen | BREQ-013 / BIZ-007 | FR-043 | US-043 | Label tampil di layar dan ekspor |
| BR-021 Rekonsiliasi di tingkat Organisasi | BREQ-015 / BIZ-007 | FR-046, FR-047 | US-046, US-047 | Hanya role scope Organisasi yang dapat menandatangani |
| BR-022 Rekening dan project pada baris bank | BREQ-014 / BIZ-007 | FR-045 | US-045 | Baris bank tanpa rekening atau project tak terdaftar ditolak |
| BR-023 PT lawan transaksi antar-PT | BREQ-013 / BIZ-007 | FR-048 | US-048 | PT lawan wajib dan berbeda |
| BR-024 Bahasa tidak memengaruhi data | BREQ-025 / BIZ-004 | FR-060–FR-063 | US-060–US-063 | Ekspor dan posting identik di kedua bahasa |

## 5. Non-functional requirement traceability

| NFR | Area | Cerita/AC terkait | Verifikasi/quality gate | Status |
|---|---|---|---|---|
| NFR-001 | Tenant isolation | US-001, US-002, US-003, US-023, US-030, US-032, US-033; AC-X01 | Security test UI/API/job/report/export/file/cache | Not assessed |
| NFR-002 | Authorization/least privilege | US-003–US-005, US-018, US-020, US-025, US-030 | Positive/negative role-scope test | Not assessed |
| NFR-003 | Auditability | US-004, US-005, US-017, US-020–US-021, US-025, US-027; AC-X02 | Audit completeness and access review | Not assessed |
| NFR-004 | Atomic/integrity | US-015–US-016, US-019–US-021, US-026; AC-X03 | Fault injection, duplicate, concurrency, ledger reconciliation | Not assessed |
| NFR-005 | Availability | All production journeys | Monitoring against approved monthly SLA | Pending target |
| NFR-006 | Performance | US-014, US-019, US-028–US-032, US-033–US-036 | Load test against agreed volume and P95 target | Pending workload |
| NFR-007 | Scalability | US-001, US-019, US-028, US-033–US-036 | Capacity test across tenant/Company/ledger growth | Pending workload |
| NFR-008 | Report consistency | US-028–US-031; AC-X03 | Trial Balance/GL/P&L/Balance Sheet tie-out | Not assessed |
| NFR-009 | Reliability/retry | US-019, US-033–US-036 | Dependency failure, retry, dead-letter, replay test | Not assessed |
| NFR-010 | Encryption/privacy | US-005, US-023, US-032–US-035; AC-X05 | TLS/storage configuration and log scan | Not assessed |
| NFR-011 | Backup/recovery | No single story; platform operational requirement | Restore exercise against approved RPO/RTO | Pending target |
| NFR-012 | Retention | US-023, US-032; AC-X04 | Retention/legal-hold and export/delete policy test | Pending policy |
| NFR-013 | Observability | US-005, US-019, US-033–US-036; AC-X05 | Correlation ID, logs, metrics, alerts, operational runbook | Not assessed |
| NFR-014 | Usability | US-006–US-016, US-024, US-026, US-034 | Finance/UAT review of actionable errors | Not assessed |
| NFR-015 | Localization/accessibility | US-006, US-014–US-016, US-028–US-032, US-060–US-062 | Locale, numeric/date format, accessibility test | Locales ditetapkan: en-US, id-ID |
| NFR-016 | Maintainable dimensions (direvisi v0.2) | US-010–US-013, US-031, US-038 | Add new dimension end-to-end tanpa perubahan kode/rilis; kolom dibuat otomatis dan teraudit | Not assessed |
| NFR-017 | Keamanan scope organisasi | US-044, AC-X06 | Uji negatif node atas/saudara via UI, API, ekspor, job | Not assessed |
| NFR-018 | Performa laporan berjenjang | US-043 | Load test laporan Organisasi dengan seluruh PT | Not assessed |
| NFR-019 | Internasionalisasi | US-060–US-063 | Lint teks hard-coded, laporan cakupan terjemahan, uji pseudo-locale | Not assessed |

## 6. Traceability ke alur proses

| Process flow | Kebutuhan/stories utama |
|---|---|
| Setup accounting | FR-002, FR-006–FR-013, FR-026, FR-037–FR-039; US-002, US-006–US-013, US-026, US-037–US-039 |
| Source/manual transaction to GL | FR-001–FR-003, FR-014–FR-020, FR-033–FR-035, FR-039; US-001–US-003, US-014–US-020, US-033–US-035, US-039 |
| Approval/rejection | FR-017–FR-018, FR-022–FR-023; US-017–US-018, US-022–US-023 |
| Correction/reversal | FR-021, FR-024–FR-025, FR-027; US-021, US-024–US-025, US-027 |
| Close/reopen | FR-024–FR-025, FR-027, FR-066; US-024–US-025, US-027, US-066 |
| Reporting/reconciliation | FR-028–FR-032, FR-036, FR-067; US-028–US-032, US-036, US-067 |
| Pelaporan berjenjang | FR-043–FR-044; US-043–US-044 |
| Rekonsiliasi bank tingkat Organisasi | FR-045–FR-047, FR-050–FR-052; US-045–US-047, US-050–US-052 |
| Inisiasi PT untuk project baru | FR-040–FR-041, FR-049; US-040–US-041, US-049 |
| Dashboard konsol grup | FR-043–FR-044, FR-053–FR-055; US-043–US-044, US-053–US-055 |
| Jurnal antar-PT dan template jurnal | FR-056, FR-058; US-056, US-058 |
| Penjelajah COA | FR-057; US-057 |
| Alur AR/AP (SO→SI→PE; PO→PR→PI→PE) | FR-059; US-059 |
| Bahasa antarmuka dan lokalisasi (FD-42) | FR-060–FR-065; US-060–US-065 |
| Penjualan (DOC-18 §5.1–5.2, SOP-28) | FR-SL-001–014, FR-IN-003; US-SL-001–014, US-IN-003 |
| Pembelian (DOC-18 §5.3, §5.5, SOP-29) | FR-PU-001–011, FR-PU-013–031; US-PU-001–011, US-PU-013–031 |
| Belanja langsung (DOC-18 §5.4, SOP-30) | FR-PU-012; US-PU-012 |
| Penerimaan dan mutasi stok (DOC-18 §5.6, SOP-31) | FR-ST-001–007, FR-ST-011–014, FR-ST-016; US-ST-001–007, US-ST-011–014, US-ST-016 |
| Opname, saldo awal, dan penyesuaian stok (DOC-18 §5.6, SOP-32) | FR-MD-006, FR-ST-009–010; US-MD-006, US-ST-009–010 |
| Pengelolaan master data (DOC-19, SOP-27) | FR-MD-001–009; US-MD-001–009 |
| Valuasi, repost, dan rekonsiliasi persediaan | FR-IN-001–012; US-IN-001–012 |

## 6A. Traceability ke model data (ERD)

Rincian per entitas terdapat pada `Model-Data-Accounting_DOC-06.md` §13. Ringkasan per kelompok kebutuhan:

| Kelompok FR | Entitas data utama | Aturan integritas ERD |
|---|---|---|
| FR-001–FR-005 | erp_master: TENANTS (`schema_version`), TENANT_DB_ROUTES, PROVISIONING_AND_MIGRATION_LOGS, SUPPORT_ACCESS_SESSION; database tenant: APP_USER, ROLE, PERMISSION (salinan katalog), USER_ROLE_ASSIGNMENT | MT-01–MT-10, DR-001 |
| FR-006, FR-024–FR-027, FR-066 | COMPANY, ACCOUNTING_POLICY, FISCAL_YEAR, ACCOUNTING_PERIOD, PERIOD_STATUS_EVENT, PERIOD_CLOSE_*, OPENING_BALANCE_IMPORT* | DR-008, DR-009, DR-035 |
| FR-007–FR-009 | ACCOUNT, COST_CENTER | DR-003–DR-005, DR-019 |
| FR-010–FR-013, FR-038 | DIMENSION_DEFINITION, DIMENSION_COMPANY_SETTING, DIMENSION_VALUE, DIMENSION_FILTER*, DIMENSION_COLUMN_TARGET; kolom `<fieldname>` | DR-015–DR-017, D-01a–D-01d |
| FR-014–FR-023, FR-039 | VOUCHER_TYPE, NUMBERING_SERIES, NUMBERING_SEQUENCE, VOUCHER, VOUCHER_LINE, VOUCHER_STATUS_HISTORY, APPROVAL_*, ATTACHMENT | DR-006, DR-007, DR-010–DR-014, DR-018, DR-020, VN-001–VN-008 |
| FR-037 | ACCOUNTING_SETUP, COMPANY (akun round-off) | RP-001–RP-008 |
| FR-028–FR-032, FR-067 | GL_ENTRY, ACCOUNT_BALANCE, REPORT_*, REPORT_EXPORT_JOB | DR-012, DR-036 |
| FR-033–FR-036 | SOURCE_SYSTEM, INTEGRATION_MESSAGE, INTEGRATION_ATTEMPT, RECONCILIATION_*, INTEGRATION_QUARANTINE (`erp_master`) | DR-011 |
| FR-040–FR-044, FR-049 | ORG_UNIT, ORG_UNIT_CLOSURE, PT_PROJECT_ASSIGNMENT, USER_ROLE_ASSIGNMENT (scope ORG_UNIT), ACCOUNT_BALANCE (grain project) | DR-021–DR-025 (lihat ERD) |
| FR-045–FR-047, FR-050–FR-051 | BANK_ACCOUNT, BANK_STATEMENT, BANK_STATEMENT_LINE, BANK_RECON_MATCH, BANK_RECONCILIATION; kolom `bank_account_id` | DR-021–DR-025 (lihat ERD) |
| FR-048, FR-052 | ACCOUNT.is_intercompany, kolom `counterparty_company_id`; parameter grup CFG-P | DR-021–DR-025 (lihat ERD) |
| FR-053–FR-054 | GL_ENTRY, ACCOUNT_BALANCE (grain + project), ORG_UNIT_CLOSURE, PT_PROJECT_ASSIGNMENT, ACCOUNTING_PERIOD | DR-021, DR-022 |
| FR-055 | BANK_STATEMENT_LINE, BANK_RECON_MATCH (1:N / N:1), GL_ENTRY (`bank_account_id`) | DR-023, DR-025, DR-031 |
| FR-040 (revisi) | ORG_UNIT (`unit_type` = ORG/BU/PROJECT, D-ORG-16; project boleh berinduk project), ORG_UNIT_CLOSURE | DR-026 (aturan induk ORG_UNIT) |
| FR-056, FR-058 | VOUCHER.`inter_company_ref_id`, JOURNAL_TEMPLATE, VOUCHER_LINE (`counterparty_company_id`) | DR-027 (konsistensi pasangan antar-PT); ERD D-13 |
| FR-057 | ACCOUNT (COA tunggal grup), ACCOUNT_BALANCE (grain project × PT) | DR-021, DR-022 |
| FR-059 | VOUCHER (SI/PI/PE), VOUCHER_LINE, GL_ENTRY (`bank_account_id`); dokumen sumber SALES_INVOICE, PURCHASE_INVOICE, PAYMENT_ENTRY (DOC-20 SA-18) | DR-023; SI/PI/PE milik Accounting (D-OPS-07, Ditetapkan 7 Des 2026) |
| FR-060–FR-065 | LOCALE (katalog global, disalin ke database tenant), `erp_master`.TENANTS (`default_locale`), APP_USER (`preferred_locale`), TRANSLATION (P1); CUSTOMER/SUPPLIER `print_locale` (P1, DOC-20) | MT-01, MT-09 (LOCALE katalog global) |
| FR-MD/SL/PU/ST/IN (DOC-18) | Entitas SA-12–SA-19 DOC-20 (rinci per FR di §3A); kunci STOCK_BALANCE, STOCK_LEDGER_ENTRY, STOCK_VALUATION_LAYER = (item_id, warehouse_id, project_id) | DR-OPS-001–037 (DOC-20 §5) |
| FR-PROP-03, 09, 21–23, 25, 30, 31, 35, 42, 44 ([Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md); go-live, DOC-25 K30) | BREQ-026; entitas SA-20 DOC-20 §4.9 dan PAYMENT_SCHEDULE, PAYMENT_ENTRY_REFERENCE | DR-OPS-026, 027, 038–042, 056, 057, 060, 065–069, 074; OPS-VAL-081–087, 089–091, 094, 095. Cerita: US-PROP-01–10 (DOC-03 §I.7). Uji: seri UAT-PROP nomor 07–17, 29–43, dan 48–78 ([Property Modul 01](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md) §10). Desain: FD-45–FD-47, SCR-68–SCR-73, serta FD-13 (SCR-14) dan FD-34 (SCR-57) untuk memuat data (DOC-09) |

## 7. Gap, keputusan, dan status

| Gap/keputusan | Requirement terdampak | Owner yang disarankan | Status |
|---|---|---|---|
| As-Is actual process belum didokumentasikan | Seluruh alur; khusus FR-014–FR-036 | Finance Process Owner | Open |
| Isolasi teknis tenant | FR-001–FR-005; NFR-001–NFR-002; BR-016 | Architecture + Security | **Decided (DOC-25 K28, menggantikan D-02):** satu database per tenant + `erp_master`; jumlah database tenant per server PostgreSQL dan batas koneksi per database masih open |
| Model holding/grup di atas Tenant/Company | FR-001–FR-005, FR-040–FR-044 | Product + Architecture | **Decided (D-ORG-01, D-ORG-09):** satu tenant; PT = Company; BU/Project struktur manajemen (tingkat Sub BU dihapus, D-ORG-16) |
| Yurisdiksi/standar akuntansi/tax | FR-006, FR-014–FR-016, FR-028–FR-029; NFR-012, NFR-015 | Finance + Legal/Tax | Open |
| Multi-currency/kurs/FX | FR-006, FR-014–FR-016, FR-026, FR-028–FR-029 | Finance Controller | Open |
| Presisi dan pembulatan | FR-015, FR-037; BR-004 | Finance Controller | **Decided (QD-003):** parameter initial setup; batas round-off otomatis ditetapkan 7 Des 2026 (CFG-A05: 1 unit terkecil × jumlah baris) |
| Cakupan AR/AP, tax, assets, banking, consolidation | FR-014, FR-033–FR-036, FR-045–FR-048 | Product + Module Owners | **Partially decided:** rekonsiliasi bank masuk (D-ORG-03); tanpa eliminasi fase 1, penanda antar-PT sejak awal (D-ORG-04, D-ORG-08); AR/AP, tax, assets open |
| COA per Company atau grup | FR-007–FR-008, FR-043, FR-049, FR-057 | Finance Controller | **Decided (D-ORG-09, D-ORG-13):** COA tunggal grup dipakai semua PT; satu akun GL per rekening bank di bawah 1112 |
| Kepemilikan dokumen AR/AP (SI/PI/PE) | FR-059, FR-SL-009, FR-SL-011, FR-PU-010, FR-PU-013 | Product + Finance | **Decided (D-ORG-14, D-OPS-07; 7 Des 2026, penerapan usulan):** alur pola ERPNext/Odoo; SI/PI/PE milik Accounting (OQ-IKG-06 ditutup); Purchase Receipt → 2150 (aset 2155); tarif PPN = CFG-P07 default 11%, nilai efektif diubah tim pajak tanpa perubahan sistem (OQ-IKG-05 ditutup) |
| Jurnal antar-PT berpasangan | FR-048, FR-056, FR-058 | Finance Controller + Architecture | **Decided (D-ORG-15):** satu voucher per PT; pasangan dibuat otomatis dan ditautkan |
| Data struktur ISYKARIMAN GROUP | FR-040–FR-041 | Finance Controller | **Decided (7 Des 2026, penerapan usulan):** struktur mengikuti bagan stakeholder (REF-03); OQ-IKG-01, 04, 07, 09 sudah ditutup sebelumnya. Ditutup v0.7: OQ-IKG-02 (PT ditugaskan ke sub-project bila sudah ada), OQ-IKG-03 (akhiran pembeda nama dipertahankan), OQ-IKG-08 (kotak "Project" tingkat 5 = sub-project tanpa PT), OQ-IKG-10 (tanpa subtotal kelompok; `project_group` tidak dibuat), OQ-IKG-11 (sub-project tetap dipakai). Tidak ada OQ-IKG yang tersisa terbuka |
| Modul operasional Sales, Purchase, Gudang/Stok, Inventory | FR-MD/SL/PU/ST/IN (DOC-18), FR-059 | Product + Finance + Module Owners | **Decided (D-OPS-01–D-OPS-10; 7 Des 2026, penerapan usulan):** master grup, pengaturan per PT, gudang milik satu PT, rata-rata bergerak, perpetual, penampung 2150, kepemilikan dokumen, satu dokumen satu PT, antar-PT berpasangan harga pokok, master hanya dinonaktifkan. QD-OPS-01–16 (kecuali QD-OPS-02 → kunci item + gudang + project) dan D-OPS-DM-01–14 ditetapkan |
| Kunci saldo dan valuasi stok | FR-ST-002, FR-ST-006, FR-IN-001, FR-IN-008 | Finance Controller + Architecture | **Decided (BR-OPS-004, 7 Des 2026):** kunci = item + gudang + project; perpindahan antar-project dalam gudang yang sama lewat Stock Entry transfer project dengan 1190 (menutup OQ-OPS-13, QD-OPS-02) |
| Approval voucher dokumen operasional | FR-IN-004, FR-SL-009, FR-PU-008, FR-PU-010 | Finance Controller | **Decided (BR-OPS-012, 7 Des 2026):** DN, PR, SI, PI, Stock Entry, Stock Reconciliation memposting voucher otomatis tanpa approval FD-09; Payment Entry tetap mengikuti approval tipe voucher |
| COA tambahan operasional | FR-MD-006, FR-PU-008–FR-PU-012, FR-ST-003–FR-ST-009, FR-IN-001–FR-IN-008 | Finance Controller | **Usulan (sejak 16 Des 2026 seluruh kode akun Usulan sampai workshop COA, DOC-25 §5):** 1111, 1150, 1160, 2150, 2155 (aset diterima belum ditagih), 2160, 3900 (wajib nol setelah cut-over), 4130, 5120, 5230, 5240 (menutup OQ-OPS-07, OQ-OPS-17) |
| Pertanyaan terbuka modul operasional (OQ-OPS) | FR-MD/SL/PU/ST/IN | Product + Finance | **Ditutup dengan usulan default DOC-19/DOC-18 (7 Des 2026):** OQ-OPS-01–10 dan OQ-OPS-12–22 (antara lain OQ-OPS-10 penyetuju MR/PO = Kepala BU atau pemegang approve per PT dengan ambang CFG-PU02; OQ-OPS-18 transfer antar-PT tanpa persetujuan PT tujuan, selaras D-ORG-18; OQ-OPS-22 CFG-ST07 = 7 hari, `stock.backdate` STOCK_MANAGER). OQ-OPS-11 format NPWP/NIK/NITKU **ditutup 16 Des 2026** (standar DJP, DOC-25 A6) |
| PT sebagai dimensi laporan | FR-028, FR-043, FR-057, FR-IN-009 | Finance Controller + Product | **Decided (D-ORG-17, 7 Des 2026):** PT tetap Company; juga dimensi laporan/filter terisi otomatis dari header; filter per PT, project, BU, dan kombinasinya (FD-31) |
| Approval voucher pasangan di PT lawan | FR-056, FR-058, FR-ST-007 | Finance Controller | **Decided (D-ORG-18, 7 Des 2026):** pasangan diposting otomatis tanpa approval PT lawan, terlihat di buku PT lawan, dibatalkan berpasangan (menutup R-30.2) |
| Saldo ringkasan dan freshness laporan | FR-028–FR-032, FR-IN-009; NFR-006, NFR-018 | Architecture | **Decided (Solution Blueprint T6, menutup QD-008):** saldo ringkasan diperbarui sinkron saat posting; GL tetap sumber kebenaran (SRS Q-015) |
| Penghapusan tingkat Sub BU | FR-040, FR-043–FR-044, FR-053, FR-057 | Finance Controller + Product | **Decided (D-ORG-16):** Organisasi → BU → Project (→ sub-project); `unit_type` ORG/BU/PROJECT; role SUB_BU_CONTROLLER dihapus (pengawas beberapa project = PROJECT_FINANCE/BU_HEAD dengan beberapa scope); laporan tanpa subtotal Sub BU |
| Parameter pemisahan tugas dan peringatan saldo | FR-046–FR-047, FR-051–FR-052 | Finance Controller | **Decided (D-ORG-06, D-ORG-07):** diatur lewat CFG-P01–P05; nilai batas peringatan dapat diubah |
| Approval, limits, delegation, self-approval | FR-018, FR-022, FR-025 | Finance Controller | Open |
| Model dimension dan rules mandatory | FR-010–FR-013, FR-031, FR-038; BR-015 | Finance + Data Owners | **Partially decided (D-01):** kolom key pola ERPNext; daftar dimensi, master rujukan, uuid vs kode, dan batas jumlah dimensi pending |
| Numbering scheme/source uniqueness | FR-014, FR-019, FR-033–FR-035, FR-039; BR-010 | Finance + Architecture | **Decided (QD-005):** series ERPNext/Odoo, nomor saat posting; default pattern dan series reversal pending |
| SLA, volume, RPO/RTO, retention | NFR-005–NFR-007, NFR-011–NFR-012 | Service Owner + Operations + Legal | Open |
| Saldo awal/migrasi/cutover | FR-026–FR-027 | Finance + Data Migration Lead | Open |

## 8. Definition of coverage dan test readiness

Requirement dianggap siap diuji jika:

1. Source requirement dan prioritas disetujui.
2. User story mempunyai aktor, manfaat, scope, precondition, dan acceptance criteria yang observable.
3. Test data mencakup lebih dari satu tenant dan Company, akun valid/tidak valid, periode terbuka/tertutup, serta variasi dimensi.
4. Negative test mencakup authorization, validation failure, retry, concurrency, dan direct API access.
5. Nilai expected untuk currency/rounding, period dates, report mapping, SLA, dan retention sudah ditetapkan.
6. Evidence hasil test tersimpan dan dapat ditautkan ke requirement, build/version, serta environment.

## 9. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | Versi awal: FR-001–FR-036, BR, NFR, alur proses, gap. |
| 0.2 | 28 November 2026 | FR-037–FR-039, BR-015–BR-016, revisi NFR-016, §6A keterlacakan ke ERD, status gap Decided/Partially decided. |
| 0.3 | 1 Desember 2026 | BIZ-007; FR-040–FR-052, BR-017–BR-023, NFR-017–NFR-018; alur proses dan entitas ERD baru; status gap holding, banking, COA, dan parameter diperbarui. Metadata dokumen ditambahkan. |
| 0.4 | 2 Desember 2026 | FR-053–FR-055 (BREQ-017) ke US-053–US-055; alur proses "Dashboard konsol grup"; entitas ERD untuk dashboard dan pencocokan 1:N/N:1. |
| 0.5 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP: FR-056–FR-059 (BREQ-018/BREQ-017) ke US-056–US-059; FR-040 direvisi (D-ORG-12); entitas ERD JOURNAL_TEMPLATE, VOUCHER.inter_company_ref_id, unit_type SUB_BU, DR-026–DR-027; gap AR/AP (OQ-IKG-05–06) dan data struktur (OQ-IKG-01–04). Istilah BDO diganti Sub BU. |
| 0.5.1 | 3 Desember 2026 | Gap data struktur diperbarui sesuai bagan stakeholder (REF-03): OQ-IKG-01/04 ditutup, OQ-IKG-07–09 ditambahkan. |
| 0.5.2 | 3 Desember 2026 | OQ-IKG-09 ditutup (PT–Project many-to-many dikonfirmasi). |
| 0.6 | 5 Desember 2026 | Menerapkan D-ORG-16 (tingkat Sub BU dihapus; Organisasi → BU → Project → sub-project; pengelompokan di nama project). BIZ-007, FR-040, FR-057, keterlacakan ERD (`unit_type` ORG/BU/PROJECT), dan gap holding disesuaikan; gap baru "Penghapusan tingkat Sub BU"; OQ-IKG-07 ditutup; OQ-IKG-10–11 ditambahkan. Acuan versi dokumen di §1 diperbarui. |
| 0.7 | 7 Desember 2026 | Penerapan usulan 7 Des 2026: BIZ-008 (BREQ-019–024); §3A baru dengan 66 baris keterlacakan FR-MD/SL/PU/ST/IN → US/AC → entitas DOC-20 → desain FD-34–FD-41/SCR-40–SCR-57 (SI/PI/PE: FD-33/SCR-37–39) → verifikasi; 7 baris alur proses operasional; §6A ditambah baris DOC-20. FR-056 (D-ORG-18), FR-057 (D-ORG-17), FR-059 (D-OPS-07, PR → 2150) diperbarui. Gap: AR/AP dan data struktur menjadi Decided (OQ-IKG-02/03/05/06/08/10/11 ditutup); gap baru Decided untuk D-OPS-01–10, kunci valuasi, BR-OPS-012, COA tambahan, OQ-OPS (tersisa OQ-OPS-11), D-ORG-17, D-ORG-18, T6/QD-008. Acuan versi di §1 diperbarui. |
| 0.8 | 8 Desember 2026 | Multi-bahasa: FR-060–FR-065 → US-060–US-065, BR-024, NFR-019, NFR-015 (locale ditetapkan), alur dan entitas ERD; catatan BIZ untuk BREQ-025. |
| 0.8.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (§1 aturan pemetaan, §6A "lihat ERD"); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.8.2 | 11 Desember 2026 | RTM FR-PU-002 (AC-PU-002a–c) dan FR-PU-006 (AC-PU-006a–d; CFG-PU10, CFG-PU07) diselaraskan (DOC-14 §3.31). |
| 0.8.3 | 11 Desember 2026 | RTM FR-SL-009 (AC-SL-009a–c) dan FR-PU-010 (AC-PU-010a–c) diselaraskan (DOC-14 §3.32). |
| 0.8.4 | 13 Desember 2026 | RTM FR-PU-013: AC-PU-013a–c dan verifikasi Accounting sebelum bayar. |
| 0.8.5 | 16 Desember 2026 | OQ-OPS-11 ditutup (audit 16 Des 2026). |
| 0.8.6 | 16 Desember 2026 | §3A: baris FR-PU-016–FR-PU-031 (US-PU-016–031); cakupan alur pembelian; status COA tambahan menjadi Usulan (DOC-25 §8). |
| 0.8.7 | 17 Desember 2026 | RTM FR-PU-003, 004, 006, 007 dan batas round-off mengikuti keputusan terbaru (DOC-14 §3.68). |
| 0.8.8 | 17 Desember 2026 | Catatan FR-PU-030: level kontrol RAB (usulan) (DOC-14 §3.70). |
| 0.8.9 | 17 Desember 2026 | FR-SL-006 (AC-SL-006a–c, PPN saat uang diterima); FR-PU-030 level RAB diputuskan (DOC-14 §3.71). |
| 0.8.10 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). |
| 0.8.11 | 25 Desember 2026 | Baris penelusuran FR-PROP penjualan unit properti dan SA-20 (DOC-25 K30; DOC-14 §3.82). |
| 0.8.12 | 26 Desember 2026 | FR-SL-004: rujukan AC-SL-004a–e; FR-PU-030: rujukan AC-PU-030a–c (DOC-25 K32, K34; DOC-14 §3.84). |
| 0.8.13 | 26 Desember 2026 | Status FR-SL-001–008, 010, 012–015 dan FR-IN-003 menjadi "Setelah go-live"; FR-SL-009 dan 011 tetap (DOC-25 K35; DOC-14 §3.85). |
| 0.8.14 | 28 Desember 2026 | Baris FR-ST-016 pembagian bahan bangunan ke unit (DOC-25 K44; DOC-14 §3.94). |
| 0.8.15 | 28 Desember 2026 | Baris FR-MD-010 biaya awal unit (DOC-25 K46; DOC-14 §3.96). |
| 0.8.16 | 28 Desember 2026 | Baris FR-PU-032 tempat menyimpan RAB; FR-PU-030 (DOC-25 K47; DOC-14 §3.97). |
| 0.8.17 | 28 Desember 2026 | Baris FR-PU-033 potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). |
| 0.8.18 | 28 Desember 2026 | Baris FR-MD-011 saldo awal per faktur (DOC-25 K49; DOC-14 §3.99). |
| 0.8.19 | 28 Desember 2026 | FR-SL-004, FR-PU-002, FR-PU-006: tabel persetujuan (DOC-25 K50; DOC-14 §3.100). |
| 0.8.20 | 28 Desember 2026 | FR-PROP penjualan unit: FD-45–FD-47, SCR-68–SCR-73 (DOC-25 K53; DOC-14 §3.103). |
| 0.8.21 | 28 Desember 2026 | FR-PROP: FR-PROP-35 (K39) dan FR-PROP-42 ditambahkan; cerita US-PROP dan kasus UAT-PROP (DOC-25 K54; DOC-14 §3.104). |
| 0.8.22 | 29 Desember 2026 | FR-PROP: DR-OPS-057 dan kasus uji HPP anggaran (DOC-25 K56; DOC-14 §3.106). |
| 0.8.23 | 29 Desember 2026 | FR-MD-012 (DOC-25 K57; DOC-14 §3.108). |
| 0.8.24 | 29 Desember 2026 | FR-046: AC-046d–AC-046i (DOC-25 K58; DOC-14 §3.109). |
| 0.8.25 | 29 Desember 2026 | FR-032: AC-032c; FR-046: AC-046j–AC-046l; FR-MD-005: AC-MD-005c; FR-055: DR-031 (DOC-25 K59–K61; DOC-14 §3.111). |
| 0.8.26 | 29 Desember 2026 | FR-MD-011: AC-MD-011e–h, OPS-VAL-069 (DOC-25 K63; DOC-14 §3.116). |
| 0.8.27 | 29 Desember 2026 | FR-MD-011: AC-MD-011i (DOC-25 K64; DOC-14 §3.117). |
| 0.8.28 | 29 Desember 2026 | FR-PU-022–029 setelah go-live; FR-PU-031: AC-PU-031e–f (DOC-25 K66; DOC-14 §3.122). |
| 0.8.29 | 29 Desember 2026 | FR-PU-013: AC-PU-013d–e (DOC-25 K67; DOC-14 §3.123). |
| 0.8.30 | 29 Desember 2026 | FR-PROP-44, DR-OPS-060, dan tiga kasus uji PPN uang pembeli (DOC-25 K71; DOC-14 §3.127). |
| 0.8.31 | 29 Desember 2026 | FR-PU-030, FR-PU-032: FD-48, SCR-74, kriteria dan validasi baru (DOC-25 K72; DOC-14 §3.128). |
| 0.8.32 | 29 Desember 2026 | §3A: FR-WF-001–029 (US-WF, FD-49, SCR-59); FR-022 (DOC-25 K73; DOC-14 §3.129). |
| 0.8.33 | 30 Desember 2026 | §3A: FR-MD-013 (DOC-25 K74; DOC-14 §3.130). |
| 0.8.34 | 30 Desember 2026 | §3A: FR-MD-014, FR-PU-034 (DOC-25 K75; DOC-14 §3.131). |
| 0.8.35 | 30 Desember 2026 | FR-MD-013: AC-MD-013f–h (DOC-25 K76; DOC-14 §3.132). |
| 0.8.36 | 30 Desember 2026 | FR-003: AC-003c–e; BR-019 (DOC-25 K77; DOC-14 §3.133). |
| 0.8.37 | 30 Desember 2026 | FR-066 (US-066, AC-066a–f), AC-029c, BR-007, DR-035 (DOC-25 K78; DOC-14 §3.134). |
| 0.8.38 | 30 Desember 2026 | FR-067 (US-067, AC-067a–h), DR-036 (DOC-25 K79; DOC-14 §3.135). |
| 0.8.39 | 30 Desember 2026 | FR-MD-010: AC-MD-010c dan AC-MD-010d (DOC-25 K81; DOC-14 §3.137). |
| 0.8.40 | 31 Desember 2026 | AC-067i, AC-MD-010e, AC-PU-010d, AC-PU-010e (DOC-25 K84; DOC-14 §3.140). |
| 0.8.41 | 31 Desember 2026 | FR-PU-012: AC-PU-012c, AC-PU-012d, OPS-VAL-080, RPT-OPS-26 (DOC-25 K85; DOC-14 §3.142). |
| 0.8.42 | 31 Desember 2026 | FR-PROP: DR-OPS-065, OPS-VAL-081, OPS-VAL-082, dan kasus uji ganti nama serta pindah unit (DOC-25 K86; DOC-14 §3.143). |
| 0.8.43 | 31 Desember 2026 | FR-003: AC-003f sampai AC-003h, DR-037, ACC-VAL-050 (DOC-25 K87; DOC-14 §3.144). |
| 0.8.44 | 31 Desember 2026 | FR-PROP: DR-OPS-066, OPS-VAL-083, OPS-VAL-084, dan kasus uji pembeli menunggak (DOC-25 K88; DOC-14 §3.145). |
| 0.8.45 | 31 Desember 2026 | FR-PROP: DR-OPS-067, OPS-VAL-085, OPS-VAL-086, dan kasus uji titik impas (DOC-25 K89; DOC-14 §3.146). |
| 0.8.46 | 31 Desember 2026 | FR-PROP: DR-OPS-068, OPS-VAL-087, UAT-PROP-67–69; FR-PU-020: AC-PU-020c; FR-PU-031: AC-PU-031g, OPS-VAL-088 (DOC-25 K90; DOC-14 §3.147). |
| 0.8.47 | 31 Desember 2026 | FR-PROP: DR-OPS-069, OPS-VAL-089–091, UAT-PROP-70–73; FR-PU-033: AC-PU-033e–f (DOC-25 K91; DOC-14 §3.148). |
| 0.8.48 | 31 Desember 2026 | FR-046: AC-046m; FR-PU-033: AC-PU-033g (DOC-25 K92; DOC-14 §3.149). |
| 0.8.49 | 31 Desember 2026 | FR-052: AC-052d dan AC-052e (DOC-25 K93; DOC-14 §3.150). |
| 0.8.50 | 31 Desember 2026 | FR-PU-021 dan FR-PU-031: tabel DOC-20 §4.7C dan kriteria baru (DOC-25 K94; DOC-14 §3.151). |
| 0.8.51 | 31 Desember 2026 | FR-PU-021 dan FR-PU-031: layar, desain fungsional, dan validasinya sudah dialokasikan (DOC-25 K96; DOC-14 §3.153). |
| 0.8.52 | 31 Desember 2026 | FR-PROP-42: DR-OPS-074, OPS-VAL-094 dan 095, FD-13, FD-34, UAT-PROP-74–78 (DOC-25 K97; DOC-14 §3.154). |
| 0.8.53 | 31 Desember 2026 | FR-PU-020: AC-PU-020d dan VN-010 (DOC-25 K98; DOC-14 §3.155). |

## 10. Approval dan baseline

| Peran | Nama | Status | Tanggal |
|---|---|---|---|
| Business/Product Owner | Belum ditetapkan | Pending | — |
| Finance Controller | Belum ditetapkan | Pending | — |
| QA/Test Lead | Belum ditetapkan | Pending | — |
| Architecture/Security | Belum ditetapkan | Pending | — |
