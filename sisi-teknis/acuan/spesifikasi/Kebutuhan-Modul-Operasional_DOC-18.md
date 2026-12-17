# Spesifikasi Kebutuhan Modul Operasional — Sales, Purchase, Warehouse/Stock, dan Inventory

## ERP ISYKARIMAN GROUP (monolith custom, perilaku mengikuti ERPNext/Odoo)

| Atribut | Nilai |
|---|---|
| ID dokumen | DOC-18 |
| Status | Ditetapkan (7 Des 2026, penerapan usulan); butir tanpa nilai usulan tetap Perlu konfirmasi (§14.3) |
| Versi | 0.9.2 |
| Tanggal | 17 Desember 2026 |
| Pemilik | System Analyst |
| Pembaca | Product Owner, Finance/Accounting, tim Sales, Purchasing, dan Gudang, Engineering Lead, QA |
| Sumber | `Katalog-Master-Data_DOC-19.md` (D-OPS-01–10, MD-xxx, CFG-SL/PU/ST, OPS-VAL-001–014, OQ-OPS-01–12), `Spesifikasi-Fungsional_DOC-09.md` (FD-17, FD-30, FD-33, FD-34–FD-41, §3), `Kebutuhan-Sistem-Accounting_DOC-02.md`, `Alur-Proses-Lama-dan-Baru_DOC-05.md` §6B, `Struktur-Organisasi_DOC-13.md` (D-ORG-01–18), `Penyelarasan-Mockup_DOC-16.md` (§4.1, §4.2), `SOP-dan-Panduan-Pengguna_DOC-11.md` (SOP-27–SOP-32), paket keputusan penerapan usulan 7 Des 2026, dokumen tim sistem GFC (AS-IS pengadaan, belanja langsung, pemakaian barang), `Notulen-Procurement-15-Des-2026_DOC-26.md` (alur procurement material dan SPK, 15 Des 2026) |
| Dokumen terkait | `Katalog-Master-Data_DOC-19.md` (DOC-19, master data), `Model-Data-Operasional_DOC-20.md` (DOC-20, model data) |

> Dokumen ini menetapkan kebutuhan modul **Sales, Purchase, Warehouse/Stock, dan Inventory**. Master data tidak didefinisikan ulang di sini; rujukannya ke MD-xxx di DOC-19. Nama entitas mengikuti ERD DOC-20 (huruf kapital, mis. `SALES_ORDER`). ERPNext dan Odoo hanya **acuan perilaku** (D-ORG-10).
>
> Penanda: **Ditetapkan** = sudah diputuskan stakeholder (sejak v0.2 seluruh usulan di dokumen ini ditetapkan pada 7 Des 2026, penerapan usulan). **Asumsi** dan **Perlu konfirmasi** = belum diputuskan.

---

## 1. Ringkasan

| Hal | Isi |
|---|---|
| Tujuan | Satu alur end-to-end penjualan, pembelian, dan persediaan yang langsung membentuk jurnal GL per PT dan per project, menggantikan modul inventory terpisah di unit (mis. GFC), dengan kontrol pengadaan minimal setara praktik GFC |
| Yang masuk | Quotation → Sales Order → Delivery Note → Sales Invoice → Payment Entry; Material Request → Supplier Quotation → Purchase Order → Purchase Receipt → Purchase Invoice → Payment Entry; belanja langsung; retur jual dan beli; Stock Entry (penerimaan lain, pemakaian, transfer intra-PT dan antar-PT); Stock Reconciliation (opname dan saldo awal); valuasi, HPP, repost; laporan |
| Jumlah kebutuhan | 82 FR (MD 9, SL 15, PU 31, ST 15, IN 12), 33 BR-OPS, 33 validasi baru (OPS-VAL-015–047), 10 OPS-SOD, 12 NFR-OPS, 20 laporan |
| Prinsip 1 | **Satu dokumen satu PT** (D-OPS-08, D-ORG-15). PT dan project diisi di **header** dan diwariskan ke baris, buku stok, dan GL (D-ORG-14) |
| Prinsip 2 | **Persediaan perpetual** (D-OPS-05): setiap mutasi stok bernilai langsung membentuk jurnal lewat kontrak FD-17, atomik dan idempotent |
| Prinsip 3 | Setiap jurnal **seimbang per project** (BR-017); perpindahan nilai antar-project memakai 1190, antar-PT memakai pasangan 1130/2140 (FD-30) |
| Prinsip 4 | Dokumen ber-status **Draft / Submitted / Cancelled**; dokumen Submitted tidak diubah, koreksi lewat pembatalan (jurnal dibalik) atau dokumen retur/penyesuaian |
| Acuan perilaku | ERPNext (Selling, Buying, Stock: Delivery Note memotong stok dan membentuk HPP; Purchase Receipt memakai akun *Stock Received But Not Billed*) dan Odoo (Sales, Purchase, Inventory dengan *automated valuation*) |

### 1.1 Istilah pembelian (15 Des 2026)

| Istilah di lapangan | Arti | Di dokumen ini | Label UI (**Usulan**) |
|---|---|---|---|
| **PR** (Purchase Request) | Permintaan pembelian dari cabang | `MATERIAL_REQUEST` (MR) | "Purchase Request (PR)" |
| Penerimaan barang / Material On-Site | Barang tiba di lokasi, dibuktikan Surat Jalan dan foto | `PURCHASE_RECEIPT`; **singkatan "PR" di dokumen ini tetap berarti Purchase Receipt** | "Penerimaan Barang (GR)" |
| Purchase Invoice | Tagihan dari vendor | `PURCHASE_INVOICE` (PI) | "Tagihan Vendor" |
| **Voucher Pengeluaran** (Payment/Disbursement Voucher) | Dokumen internal Finance untuk memverifikasi tagihan dan mengotorisasi pengeluaran kas/bank; **bukan** Purchase Invoice dan **bukan** voucher GL (FD-09) | `DISBURSEMENT_VOUCHER` (DV), **Usulan pemodelan**, belum ada di DOC-20 | "Voucher Pengeluaran" |
| **SPK** | Surat Perintah Kerja untuk jasa/kontraktor | `SERVICE_CONTRACT`, **Usulan pemodelan**, belum ada di DOC-20 | "SPK" |
| HSP | Harga Satuan Pokok per item per wilayah dari riwayat PO (bukan AHSP: tanpa koefisien) | Laporan RPT-OPS-19 | "HSP" |

Karena singkatan PR bentrok, penggantian singkatan Purchase Receipt menjadi GR di seluruh dokumen dicatat sebagai tindak lanjut (DOC-26 T-02). Sampai itu dilakukan, "PR" di DOC-18 berarti Purchase Receipt, kecuali disebut "Purchase Request" atau "PR SPK".

---

## 2. Tujuan dan ruang lingkup

### 2.1 Tujuan bisnis

| ID | Tujuan | Indikator keberhasilan |
|---|---|---|
| TB-OPS-01 | Transaksi operasional langsung tercatat di GL PT dan project tanpa input ulang | 100% dokumen Submitted punya voucher POSTED tertaut; 0 jurnal manual untuk transaksi yang ada dokumennya |
| TB-OPS-02 | Saldo persediaan di GL sama dengan buku stok | Selisih laporan Nilai Persediaan vs GL = 0 per PT, akun, dan project pada tutup bulan |
| TB-OPS-03 | Kontrol pengadaan: tidak ada pembelian di atas batas tanpa permintaan dan persetujuan; tidak ada utang tanpa pencocokan PO–penerimaan–faktur | 0 Purchase Invoice di atas CFG-PU02 tanpa PO; 100% faktur diverifikasi oleh pemeriksa ≠ pembuat |
| TB-OPS-04 | Laba kotor per barang, pelanggan, dan project tersedia | Laporan laba kotor dapat ditarik per project tanpa olahan spreadsheet |
| TB-OPS-05 | Satu katalog barang, pelanggan, dan pemasok untuk grup (D-OPS-01) | Tidak ada kode ganda untuk barang yang sama lintas PT |

### 2.2 Dalam lingkup

| Modul | P0 (go-live operasional) | P1 (segera setelah go-live) | P2 (berikutnya) |
|---|---|---|---|
| **Sales** | Sales Order, Delivery Note, Sales Invoice*, Payment Entry penerimaan*, retur penjualan (DN retur, credit note), harga dari price list dengan persetujuan harga di bawah daftar, penjualan jasa tanpa DN | Quotation, cek batas kredit, Pricing Rule, uang muka pelanggan, Sales Invoice dengan update stok (penjualan kounter), pemilihan batch | Product Bundle, komisi Sales Person/Partner, target Territory, penjualan antar-PT dengan margin |
| **Purchase** | Purchase Request (Material Request) dan persetujuannya, Supplier Quotation/komparasi minimal 3 vendor, Purchase Order dan persetujuannya, tracking status untuk cabang, Purchase Receipt bertahap dengan foto ber-watermark (Material On-Site), Purchase Invoice* dengan pencocokan tiga arah, Voucher Pengeluaran*, belanja langsung, Payment Entry pembayaran*, retur pembelian; **jalur Jasa/Kontraktor (SPK)**: PR SPK, verifikasi vendor, SPK dari template, termin dan Opname Progres, Addendum, BAST (§5.3A, 15 Des 2026) | Laporan HSP per wilayah, uang muka kontraktor SPK (1161, kode usulan), Material Request otomatis dari pesan ulang, Item Supplier, penutupan PO | Landed cost, Supplier Scorecard, blanket order |
| **Warehouse/Stock** | Gudang per PT, buku stok (Stock Ledger), Stock Entry penerimaan lain, pemakaian, transfer intra-PT (sama/beda project), Stock Reconciliation (opname dan saldo awal), pencegahan stok negatif | Transfer antar-PT berpasangan (D-OPS-09), pembekuan dan hitung buta saat opname, batch dan kedaluwarsa, pesan ulang otomatis, gudang barang pinjaman | Transfer dua langkah lewat gudang transit, serial number, putaway, quality inspection, delivery trip |
| **Inventory** | Penggunaan master barang (MD-060), valuasi rata-rata bergerak, HPP saat Delivery Note, integrasi GL perpetual, repost transaksi mundur tanggal, kartu stok, saldo dan nilai persediaan, rekonsiliasi persediaan vs GL | FIFO per barang, penyesuaian selisih harga faktur, umur stok, laba kotor per barang/project | Varian barang, landed cost dalam valuasi |

\* Milik modul **Accounting** (D-OPS-07 ditetapkan, FD-33). Kebutuhannya ditulis di sini karena bagian alur end-to-end; implementasi dan layar mengikuti SCR-37–SCR-39.

### 2.3 Di luar lingkup

| Area | Keterangan |
|---|---|
| CRM (lead, opportunity, kampanye) | Quotation dibuat langsung untuk Customer |
| Manufaktur, BoM, work order | Tidak ada proses produksi yang teridentifikasi |
| POS kasir gym | Hanya **integrasi** penjualan/pemakaian ke modul ini (§13); aplikasi kasir di luar lingkup (OQ-OPS-20) |
| e-Faktur / Coretax DJP, PPh | Hanya PPN tarif parameter (CFG-P07, OQ-IKG-05); format NPWP/NITKU standar DJP (OQ-OPS-11 ditutup 16 Des 2026); pencatatan dan setoran PPh/BPJS oleh sistem tidak masuk go-live (DOC-25 K1): utangnya dicatat jurnal manual, setorannya lewat non-PO |
| Landed cost | P2; sampai tersedia, biaya angkut dibebankan langsung atau ditambahkan ke harga barang di PO |
| Multi-currency | Baseline IDR (A-ORG-06) |
| Aset tetap penuh (register, penyusutan, pelepasan) | Hanya pengakuan awal ke 1210 (lawan 2155) saat penerimaan barang FIXED_ASSET (FR-PU-009) dan daftar aset dari PR untuk migrasi ke modul aset P2 (MD-072, OQ-OPS-19) |
| Peminjaman barang ke member | Barang pinjaman hanya dicatat sebagai stok gudang khusus (OQ-OPS-08) |

### 2.4 Pembagian Warehouse/Stock dan Inventory

| Modul | Tanggung jawab | Dokumen/entitas utama |
|---|---|---|
| **Warehouse/Stock** | Di mana barang berada dan bagaimana berpindah: gudang, mutasi fisik, transfer, opname, buku stok per gudang | WAREHOUSE, STOCK_ENTRY, STOCK_RECONCILIATION, STOCK_LEDGER_ENTRY, STOCK_BALANCE |
| **Inventory** | Apa barangnya dan berapa nilainya: master barang dan UOM, metode valuasi, HPP, repost, akun persediaan, laporan nilai dan analisis | ITEM dan turunannya, STOCK_VALUATION_LAYER, nilai pada STOCK_LEDGER_ENTRY, laporan persediaan |

Kedua modul memakai buku stok yang sama; batasnya adalah kepemilikan fitur dan layar, bukan data terpisah.

---

## 3. Aktor dan role

### 3.1 Role

| Kode role | Nama | Tanggung jawab | Scope |
|---|---|---|---|
| `SALES_USER` | Staf Penjualan | Quotation, Sales Order, permintaan pengiriman | Company |
| `SALES_MANAGER` | Manajer Penjualan | Menyetujui harga di bawah daftar, override batas kredit (bersama Finance), menutup SO, retur penjualan | Company |
| `PURCHASE_USER` | Staf Purchasing (administratif) | Supplier Quotation, membuat dan men-submit Purchase Order (tanpa hak menyetujui), input faktur pemasok | Company |
| `PURCHASE_SUPERVISOR` | SPV Procurement | Menyetujui PO tingkat 1; PO **di bawah** CFG-PU10 selesai di sini (ditetapkan 11 Des 2026, ditegaskan 15 Des 2026) | Company |
| `PURCHASE_MANAGER` | Kepala / GM Procurement (satu jabatan) | Menyetujui PO tingkat 2 (PO **≥** CFG-PU10); menyetujui SPK bersama Bu Meta; "mengetahui" Voucher Pengeluaran dan belanja langsung; memfinalisasi harga hasil sourcing (15 Des 2026). Tidak lagi menyetujui MR (dipindah ke `PROJECT_MANAGER`) | Company |
| `SPK_APPROVER` (usulan) | Manager Finance (Bu Meta) | Menyetujui semua SPK bersama Kepala Procurement (15 Des 2026). Jabatan dipastikan 17 Des 2026 (OQ-PRC-08 ditutup, DOC-25 K10); nama role masih usulan | Grup (tenant) |
| `GROUP_DIRECTOR` | Dirut Grup (Pak Gun) | Persetujuan **tambahan** untuk SPK **≥** CFG-PU07 (Rp 50.000.000), setelah Kepala Procurement dan Bu Meta. **Tidak lagi menyetujui PO material** (15 Des 2026, DOC-26 S-06). Nama role dan scope Grup tetap **Usulan pemodelan** | Grup (tenant) |
| `PROJECT_MANAGER` (usulan) | PM proyek/cabang | Menyetujui Purchase Request material dan PR SPK; menandatangani Opname Progres bersama QC (15 Des 2026) | Company |
| `DEPT_SUPERVISOR` (usulan nama role) | SPV departemen | Tingkat 1 untuk pengajuan departemennya: Purchase Request HO dan pengeluaran non-PO jenis biaya (17 Des 2026, DOC-25 K7) | Company, dibatasi Cost Center departemen (**Usulan**) |
| `DEPT_MANAGER` (usulan nama role) | Manager departemen | Tingkat 2 untuk pengajuan HO. Di BU/project, tingkat 2 tetap DBO (17 Des 2026, DOC-25 K7) | Company, dibatasi Cost Center departemen (**Usulan**) |
| `QC` (usulan) | Quality Control proyek | Mengunggah foto Material On-Site; memeriksa progres lapangan dan menandatangani Opname Progres | Company |
| `LOGISTICS_ADMIN` (usulan) | Admin Logistik / Admin Teknik cabang | Mengunggah foto Material On-Site; mengisi alokasi material per unit/blok; stock opname (15 Des 2026, DOC-26 X-06) | Company |
| `STOCK_USER` | Staf Gudang | Purchase Receipt, Delivery Note, Stock Entry, input hitung opname | Company (pembatasan gudang per pengguna opsional P1, OQ-OPS-14) |
| `STOCK_MANAGER` | Kepala Gudang | Master gudang, memverifikasi hasil hitung opname (tanpa posting), transfer antar-PT, transaksi mundur tanggal, repost | Company |
| `ITEM_MANAGER` | Pengelola Master Barang | Item, Item Group, Brand, UOM, Item Price, Batch (DOC-19 §8) | Grup |
| `SALES_MASTER_MANAGER` | Pengelola Master Penjualan | Customer, kelompok, Territory, Sales Person, Price List jual, Pricing Rule | Grup |
| `PURCHASE_MASTER_MANAGER` | Pengelola Master Pembelian | Supplier, kelompok, Item Supplier, Price List beli | Grup |
| `ACCOUNTANT` (ada) | Accountant | Membuat dan memverifikasi Sales/Purchase Invoice; memposting; memeriksa uang muka | Company |
| `FINANCE_OFFICER` (usulan) | Finance / Kasir | Membuat dan mengajukan Payment Entry, mengunggah bukti transfer (ditetapkan 12 Des 2026, OQ-FIN-08) | Company |
| `APPROVER` (ada) | Finance Manager | Mengotorisasi Voucher Pengeluaran (termasuk penggantian belanja langsung) dan Payment Entry sesuai aturan approval FD-09, override batas kredit | Company |
| `FIN_ADMIN` (ada) | Finance Administrator | Akun default barang/pihak, Mode of Payment, template pajak, parameter CFG-SL/PU/ST | Company |
| `CONTROLLER` (ada) | Controller | Rekonsiliasi persediaan vs GL, tutup periode | Company |
| `ACCOUNTING_MANAGER` (baru, 16 Des 2026) | Manager Accounting | Menyetujui dan memposting opname (DOC-25 TA-07b) | Company |
| `GROUP_TREASURY` (ada) | Treasury Grup | Rekonsiliasi bank Payment Entry (BR-021) | Organisasi |
| `AUDITOR` (ada) | Auditor | Baca semua dokumen operasional dan laporan | Company |
| Pemohon (role mana pun dengan `material_request.create`) | Requestor di cabang/lapangan | Mengajukan Purchase Request (Material Request) material dan PR SPK | Company |

Hak transaksi berlaku per Company (BR-019). Scope ORG_UNIT tetap hanya memberi hak baca laporan. Pembatasan transaksi per gudang untuk staf operasional tersedia sebagai opsi P1 (OQ-OPS-14 ditutup, 7 Des 2026); pembatasan per project tidak diterapkan.

### 3.2 Permission baru (resmi sejak 7 Des 2026; disinkronkan ke DOC-19 §8.1)

| Permission | Deskripsi | Sensitif |
|---|---|---|
| `quotation.manage` | Buat, ubah, submit Quotation | Tidak |
| `sales_order.create` / `sales_order.submit` | Buat draft / submit Sales Order | Tidak |
| `sales_order.close` | Menutup sisa SO, membatalkan SO | Tidak |
| `price.override` | Menyetujui harga jual di bawah price list atau diskon di atas batas | Ya |
| `credit_limit.override` | Meloloskan SO yang melampaui batas kredit | Ya |
| `delivery_note.submit` | Submit Delivery Note | Tidak |
| `sales_return.submit` | Submit DN retur dan meminta credit note | Ya |
| `sales_invoice.submit` | Submit Sales Invoice (Accounting) | Tidak |
| `material_request.create` / `material_request.approve` | Ajukan / setujui MR | Tidak / Ya |
| `supplier_quotation.manage` | Kelola Supplier Quotation | Tidak |
| `purchase_order.create` / `purchase_order.approve` | Buat dan submit / setujui PO | Tidak / Ya |
| `purchase_receipt.submit` | Submit Purchase Receipt dan retur | Tidak |
| `purchase_invoice.create` / `purchase_invoice.verify` | Input faktur / verifikasi dan submit faktur (Accounting) | Tidak / Ya |
| `direct_purchase.create` / `direct_purchase.approve` | Ajukan / setujui belanja langsung | Tidak / Ya |
| `payment_entry.create` / `payment_entry.submit` | Buat / submit Payment Entry (Finance; approval mengikuti FD-09) | Tidak / Ya |
| `payment_entry.verify` | Verifikasi pengeluaran sebelum dibayar (Accounting) | Ya |
| `disbursement_voucher.create` / `.acknowledge` / `.verify` / `.authorize` (usulan) | Buat / mengetahui (Kepala Procurement) / verifikasi (Accounting) / otorisasi (Finance) Voucher Pengeluaran | Tidak / Ya / Ya / Ya |
| `material_onsite.upload` (usulan) | Unggah foto Material On-Site ber-watermark pada Purchase Receipt | Tidak |
| `po.dispatch_status` (usulan) | Mengubah status kirim PO (Di Vendor, Delivery) | Tidak |
| `vendor_verification.manage` (usulan) | Kelola form verifikasi vendor jasa dan hasil kunjungan | Ya |
| `spk.create` / `spk.approve` (usulan) | Buat SPK dan addendum dari template / setujui SPK | Tidak / Ya |
| `spk.clause_override` (usulan) | Mengubah pasal fleksibel SPK; pasal mutlak tidak dapat diubah siapa pun | Ya |
| `progress_opname.submit` (usulan) | Submit Opname Progres dan BAST | Tidak |
| `stock_entry.create` / `stock_entry.submit` | Buat / submit Stock Entry intra-PT | Tidak |
| `stock_transfer.intercompany` | Submit transfer antar-PT | Ya |
| `stock_reconciliation.create` / `stock_reconciliation.verify` / `stock_reconciliation.approve` | Input hitung / verifikasi hitung (kepala gudang, tanpa posting) / setujui dan posting opname | Tidak / Ya / Ya |
| `stock.backdate` | Submit transaksi stok lebih mundur dari CFG-ST07 | Ya |
| `stock.repost` | Menjalankan ulang repost valuasi secara manual | Ya |
| `ops_settings.manage` | Mengubah parameter CFG-SL/PU/ST | Ya |

### 3.3 Matriks role × permission default (ditetapkan)

`Y` = diberikan default. Matriks final ditetapkan di Configuration Workbook (CFG-J).

| Permission | SALES_USER | SALES_MANAGER | PURCHASE_USER | PURCHASE_SUPERVISOR | PURCHASE_MANAGER | GROUP_DIRECTOR | STOCK_USER | STOCK_MANAGER | FINANCE_OFFICER | ACCOUNTANT | APPROVER | ACCOUNTING_MANAGER |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| quotation.manage | Y | Y | |  | |  | | | | | | |
| sales_order.create / submit | Y | Y | |  | |  | | | | | | |
| sales_order.close | | Y | |  | |  | | | | | | |
| price.override | | Y | |  | |  | | | | | | |
| credit_limit.override | | Y | |  | |  | | | | | Y | |
| delivery_note.submit | | | |  | |  | Y | Y | | | | |
| sales_return.submit | | Y | |  | |  | | Y | | | | |
| sales_invoice.submit | | | |  | |  | | | | Y | | |
| material_request.create | Y | Y | Y | Y | Y |  | Y | Y | | | | |
| material_request.approve | | | |  | |  | | | | | | |
| supplier_quotation.manage | | | Y | Y | Y |  | | | | | | |
| purchase_order.create | | | Y | Y | Y |  | | | | | | |
| purchase_order.approve | | | | Y | Y |  | | | | | | |
| purchase_receipt.submit | | | Y | Y | |  | Y | Y | | | | |
| purchase_invoice.create | | | Y | Y | |  | | | | Y | | |
| purchase_invoice.verify | | | |  | |  | | | | Y | | |
| direct_purchase.create | Y | | Y | Y | |  | Y | Y | | | | |
| direct_purchase.approve | | | |  | Y |  | | | | | Y¹ | |
| payment_entry.create / submit | | | |  | |  | | | Y | | | |
| payment_entry.verify | | | |  | |  | | | | Y | | |
| stock_entry.create / submit | | | |  | |  | Y | Y | | | | |
| stock_transfer.intercompany | | | |  | |  | | Y | | | | |
| stock_reconciliation.create | | | |  | |  | Y | Y | | | | |
| stock_reconciliation.verify | | | | | | | | Y | | | | |
| stock_reconciliation.approve | | | |  | |  | | | | | Y | Y |
| stock.backdate, stock.repost | | | |  | |  | | Y | | | | |
| ops_settings.manage | | | |  | |  | | | | | | |

¹ `APPROVER` memegang `direct_purchase.approve` khusus untuk langkah DBO pada pengeluaran non-PO jenis biaya (staf → SPV → DBO, DOC-25 K4, 16 Des 2026; DBO = `APPROVER` scope BU/project, D-ORG-19). Belanja barang tetap diketahui `PURCHASE_MANAGER`.

**Perubahan 15 Des 2026 (DOC-26):** `material_request.approve` dipegang `PROJECT_MANAGER`; `purchase_order.approve` tidak lagi diberikan ke `GROUP_DIRECTOR`; `direct_purchase.approve` ("mengetahui") dipegang `PURCHASE_MANAGER`, sedangkan otorisasi dana tetap di `APPROVER` lewat Voucher Pengeluaran. Hak role baru diatur di §3.4.

`ops_settings.manage` default diberikan ke `FIN_ADMIN`. Payment Entry dibuat dan diajukan `FINANCE_OFFICER` (ditetapkan 12 Des 2026, OQ-FIN-08). `APPROVER` tidak membuat atau mengajukan Payment Entry; persetujuannya lewat `voucher.approve` sesuai FD-09 (ditetapkan 8 Des 2026, FSD §3.3). Hak master data memakai permission `item.manage`, `customer.manage`, `customer.draft`, `sales_price.manage`, `supplier.manage`, `supplier.draft`, `purchase_price.manage`, `warehouse.manage`, `finance_default.manage`, dan `master_data.view` (ditetapkan 8 Des 2026; definisi FSD §3.2, pemetaan default DOC-19 §8). Hak baca dokumen operasional bagi `AUDITOR`, `CONTROLLER`, `ACCOUNTANT`, `APPROVER`, dan `FIN_ADMIN` memakai `ops_document.view`. `AUDITOR` dan `CONTROLLER` mendapat hak baca semua dokumen operasional; `INTEGRATION_SERVICE` dipakai bila POS atau sistem luar mengirim transaksi (§13).

### 3.4 Role dan permission procurement baru (usulan, 15 Des 2026)

| Permission | PURCHASE_USER | PURCHASE_SUPERVISOR | PURCHASE_MANAGER | SPK_APPROVER | GROUP_DIRECTOR | PROJECT_MANAGER | QC | LOGISTICS_ADMIN | ACCOUNTANT | APPROVER |
|---|---|---|---|---|---|---|---|---|---|---|
| material_request.approve | | | | | | Y | | | | |
| po.dispatch_status | Y | Y | | | | | | | | |
| material_onsite.upload / purchase_receipt.submit | Y | | | | | | Y | Y | | |
| vendor_verification.manage | Y | Y | Y | | | | | | | |
| spk.create | Y | Y | | | | | | | | |
| spk.approve | | | Y | Y | Y | | | | | |
| spk.clause_override | | | Y | | | | | | | |
| progress_opname.submit | | | | | | Y | Y | | | |
| disbursement_voucher.create | Y | Y | | | | | | | | |
| disbursement_voucher.acknowledge | | | Y | | | | | | | |
| disbursement_voucher.verify | | | | | | | | | Y | |
| disbursement_voucher.authorize | | | | | | | | | | Y |

> `disbursement_voucher.create` juga diberikan ke `FINANCE_OFFICER` (Finance HO dan Finance cabang di bawah HO) untuk voucher penggantian non-PO (16 Des 2026, DOC-25 K3); voucher sumber PO/SPK tetap dibuat staf Procurement.

Matriks ini **Usulan**; sudah disalin ke DOC-10 CFG-J dan DOC-19 §8, sedangkan DOC-22 merujuk ke sini.

---

## 4. AS-IS (GFC) dan TO-BE

### 4.1 AS-IS sistem unit GFC

Sumber: dokumen tim sistem Granada Fitness Center (GFC) yang sudah berjalan. GFC adalah unit gym grup milik **PT Sinergi Pratama (GYM)** (dikonfirmasi 8 Des 2026); di contoh dokumen ditulis Project A1 (GYM) milik PT A1 (DOC-19 §9.1, posisi struktur **Perlu konfirmasi**).

| Proses | Praktik AS-IS |
|---|---|
| Pengadaan resmi | Request Order/PR (pemohon: Admin Ops, Manager, Supervisor, Purchasing) → persetujuan **DBO** (penyetuju ≠ pengaju) → PO oleh Purchasing (syarat bayar Lunas/DP/Tempo; DP lewat voucher yang diperiksa Accounting) → Penerimaan Barang (LPB) dengan foto bukti, boleh bertahap; barang diarahkan sesuai jenis: stok, aset (aset tetap bila ≥ Rp 500.000), pinjaman, beban; jurnal D Persediaan/Aset/Beban · K GR/IR → voucher tagihan dengan foto faktur → Accounting memverifikasi kecocokan dengan PO dan LPB (pemeriksa ≠ pembuat) → utang diakui D GR/IR · K Utang → Finance membayar (boleh bertahap) D Utang · K Bank |
| Batas PO | PO wajib bila belanja > Rp 500.000 |
| Belanja langsung | Di bawah batas: staf belanja dengan kas kecil/uang pribadi → catat + foto nota → ajukan ke Finance → Finance setujui (penyetuju ≠ pembelanja) → barang masuk + jurnal; uang pribadi diganti Finance |
| Pemakaian barang | Stok keluar untuk operasional, nilai rata-rata bergerak, jurnal D Beban · K Persediaan |
| Master barang | Satu tabel dengan jenis dijual / habis pakai / aset / pinjaman |

```mermaid
flowchart TD
    A["Request Order / PR<br/>Admin Ops, Manager, Supervisor, Purchasing"] --> B{"Disetujui DBO?<br/>penyetuju bukan pengaju"}
    B -- Tidak --> X1["Ditolak, kembali ke pemohon"]
    B -- Ya --> C["PO oleh Purchasing<br/>Lunas, DP, atau Tempo"]
    C --> D["DP lewat voucher<br/>diperiksa Accounting"]
    C --> E["LPB bertahap dengan foto bukti"]
    D --> E
    E --> F["Jurnal: D Persediaan, Aset, atau Beban<br/>K GR/IR"]
    F --> G["Voucher tagihan dengan foto faktur"]
    G --> H{"Accounting: cocok PO dan LPB?<br/>pemeriksa bukan pembuat"}
    H -- Tidak --> X2["Dikembalikan untuk koreksi"]
    H -- Ya --> I["Utang diakui: D GR/IR, K Utang"]
    I --> J["Finance membayar, boleh bertahap<br/>D Utang, K Bank"]
    K["Belanja langsung di bawah Rp 500.000<br/>kas kecil atau uang pribadi"] --> L["Catat dan foto nota, ajukan ke Finance"]
    L --> M{"Finance menyetujui?<br/>penyetuju bukan pembelanja"}
    M -- Tidak --> X3["Ditolak"]
    M -- Ya --> N["Barang masuk dan jurnal<br/>uang pribadi diganti Finance"]
    P["Pemakaian barang"] --> Q["Stok keluar rata-rata bergerak<br/>D Beban, K Persediaan"]
```

### 4.2 Perbandingan AS-IS → TO-BE

| Area | AS-IS (GFC) | TO-BE (grup) | Referensi |
|---|---|---|---|
| Lingkup sistem | Modul inventory sendiri per unit | Modul Sales/Purchase/Stock/Inventory di core monolith yang sama dengan Accounting | D-ORG-10 |
| Struktur | Cabang (`clubs`), DBO | PT (Company) + project (ORG_UNIT); tingkat DBO/Sub BU dihapus | D-ORG-16 |
| Permintaan | Request Order/PR | Material Request (MATERIAL_REQUEST) dengan PT, project, gudang | FR-PU-001 |
| Persetujuan permintaan | DBO, penyetuju ≠ pengaju | `material_request.approve` oleh PM (`PROJECT_MANAGER`), penyetuju ≠ pengaju (OPS-SOD-01; diubah 15 Des 2026, §4.3) | OQ-OPS-10 (ditutup), DOC-26 |
| Batas wajib PO | Rp 500.000 | Parameter CFG-PU02 khusus barang/material (acuan Rp 500.000, diatur Finance); pengeluaran non-PO tanpa batas pengunci (CFG-PU13 estimasi) | FR-PU-005, FR-PU-031 |
| Penawaran pemasok | Tidak formal | Supplier Quotation (P0 sejak 15 Des 2026), minimal 3 pembanding untuk vendor baru | FR-PU-003 |
| PO dan DP | PO Lunas/DP/Tempo; DP lewat voucher | PO dengan Payment Terms (MD-004): material CBD/COD/TOP tanpa DP (15 Des 2026); DP hanya untuk termin SPK, lewat Payment Entry uang muka, diperiksa Accounting | FR-PU-004, FR-PU-007 |
| Penerimaan | LPB bertahap + foto; diarahkan per jenis | Purchase Receipt bertahap, foto wajib; arah ditentukan `item_kind` (STOCK/NON_STOCK/FIXED_ASSET) dan ambang CFG-ST04 | FR-PU-008, FR-PU-009 |
| Akun penampung | GR/IR | 2150 Barang diterima belum ditagih (stok/non-stok); 2155 Aset diterima belum ditagih (aset tetap) | D-OPS-06 |
| Faktur | Voucher tagihan + foto, diverifikasi Accounting | Purchase Invoice (Accounting) dengan pencocokan tiga arah otomatis dan verifikasi pemeriksa ≠ pembuat | FR-PU-010, OPS-SOD-03 |
| Pembayaran | Finance, bertahap | Payment Entry (Finance), bertahap, lalu dicocokkan ke rekening koran oleh Treasury Grup | FR-PU-013, FD-33 |
| Belanja langsung | Kas kecil/uang pribadi, disetujui Finance | Purchase Invoice jenis Belanja Langsung dengan update stok, disetujui `direct_purchase.approve`; kas kecil K 1111, uang pribadi K 2160 Utang penggantian karyawan | FR-PU-012 |
| Pemakaian | Stok keluar rata-rata bergerak | Stock Entry jenis Pemakaian dengan project dan akun beban dari Item Default | FR-ST-004 |
| Penjualan | Tidak dijelaskan di dokumen GFC | SO → DN → SI → PE dengan HPP saat DN | §5.1 |
| Master barang | Satu tabel, jenis dijual/habis pakai/aset/pinjaman | ITEM (MD-060) dengan `item_kind` + flag jual/beli; barang pinjaman = STOCK di gudang khusus | DOC-19 §9.1 |
| Valuasi | Rata-rata bergerak (`hpp_stok`) | Rata-rata bergerak default per item + gudang + project, FIFO per barang (P1) | D-OPS-04, BR-OPS-004 |
| Jurnal | Dibuat sistem unit | Dibuat lewat FD-17, seimbang per project, satu dokumen satu PT | D-OPS-05, D-OPS-08 |

### 4.3 AS-IS Procurement proyek properti (meeting 15 Des 2026)

Rincian dan sumber ada di [Notulen-Procurement-15-Des-2026_DOC-26.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md). Perbedaan terhadap rancangan sebelumnya (berbasis GFC):

| Area | Rancangan sebelumnya | Hasil meeting (berlaku) | Diterapkan di |
|---|---|---|---|
| Jalur | Satu alur pembelian | Dua jalur: Material dan Jasa/Kontraktor (SPK) | §5.3, §5.3A |
| Persetujuan permintaan | `PURCHASE_MANAGER`/Kepala BU bila > CFG-PU02 | Requestor, lalu PM, untuk semua PR | FR-PU-002 |
| Persetujuan PO | 3 tingkat: SPV, Manager (≥ Rp5 jt), Dirut (> Rp50 jt) | 2 tingkat: SPV (< Rp5 jt); SPV → Kepala Procurement (≥ Rp5 jt) | FR-PU-006, CFG-PU10 |
| Ambang Rp50 jt | PO; nilai tepat Rp50 jt berhenti di Manager | **SPK**; nilai tepat Rp50 jt naik ke Dirut; Dirut adalah penyetuju **tambahan** | FR-PU-024, CFG-PU07 |
| Sourcing | Supplier Quotation P1, tanpa jumlah minimum | Minimal 3 pembanding untuk vendor baru, harga final di HQ | FR-PU-003, CFG-PU11 |
| Termin material | Lunas / DP / Tempo | CBD / COD / TOP, tanpa DP | FR-PU-004, CFG-PU12 |
| Penomoran | `MR/2026/#####` per PT | `001/7/PR/GKJ/2026`; nomor PO mengikuti PR | FR-PU-001, FR-PU-020 |
| Bukti penerimaan | Foto wajib | Foto **ber-watermark** oleh QC, Admin Logistik, atau staf procurement cabang | FR-PU-008, FR-PU-017 |
| Tracking | Status PO To Receive / To Bill | Status cabang: PR disetujui → PO disetujui → Di Vendor → Delivery → On-Site | FR-PU-016 |
| Pembayaran | PI → Payment Entry | PI → **Voucher Pengeluaran** (diketahui Kepala Procurement, verifikasi Accounting, otorisasi Finance) → Payment Entry | FR-PU-021, §5.3 |
| Belanja langsung | PI Belanja Langsung disetujui Finance | Tetap ada; barang diketahui Kepala Procurement, jenis biaya disetujui SPV lalu DBO; penggantian lewat Voucher Pengeluaran | FR-PU-012, §5.4 |
| Jasa/kontraktor | Hanya PI jasa dari PO (FR-PU-011) | Alur SPK lengkap: PR SPK, verifikasi vendor, template, termin, Opname Progres, Addendum, BAST | FR-PU-022–029 |
| Harga acuan | Buying Price List | HSP per item per wilayah; master price per kota bertanggal | FR-PU-019 |

---

## 5. Alur proses TO-BE

Semua alur: PT dan project diisi di header dan diwariskan; jurnal dikirim lewat FD-17 dalam transaksi yang sama dengan buku stok (BR-OPS-011). Kode penolakan merujuk §9 (OPS-VAL), FSD §6 (ACC-VAL).

### 5.1 Penjualan

```mermaid
flowchart TD
    A0["Quotation (P1)<br/>PT, project, pelanggan"] --> B["Sales Order<br/>header: PT, project, gudang, price list"]
    A1["Pesanan tanpa Quotation"] --> B
    B --> C{"PT, project, gudang, dan pihak valid?"}
    C -- Tidak --> X1["Ditolak: project tidak ditugaskan ke PT atau gudang tidak sah (OPS-VAL-015, OPS-VAL-028)"]
    C -- Ya --> D{"Harga di bawah price list?"}
    D -- Ya --> D1{"Disetujui pemegang price.override?"}
    D1 -- Tidak --> X2["Ditolak: harga di bawah price list tanpa persetujuan (OPS-VAL-021)"]
    D1 -- Ya --> E
    D -- Tidak --> E{"Batas kredit PT terlampaui?"}
    E -->|"Ya, mode blokir tanpa override"| X3["Ditolak: batas kredit terlampaui (OPS-VAL-022)"]
    E -->|"Tidak, peringatan, atau override"| F["SO Submitted<br/>status To Deliver and Bill"]
    F --> G["Delivery Note dari SO<br/>boleh parsial"]
    G --> H{"Stok cukup di gudang dan project?"}
    H -- Tidak --> X4["Ditolak: stok tidak cukup (OPS-VAL-017)"]
    H -- Ya --> I["Posting DN: stok keluar<br/>D 5120 HPP, K 1150 Persediaan"]
    I --> J["Sales Invoice, milik Accounting<br/>dari DN"]
    F -->|"Barang non-stok atau jasa"| J
    F -->|"Pelanggan bayar sebelum barang dikirim"| N["Payment Entry uang muka<br/>D 1112.nn, K 2120, K 2130 bila PT PKP"]
    N --> G
    J --> K["Posting SI<br/>D 1120, K 4130 atau 4110, K 2130"]
    K --> L["Alokasi uang muka bila ada<br/>sisanya Payment Entry<br/>D 1112.nn, K 1120"]
    L --> M["Pencocokan rekening koran<br/>oleh Treasury Grup"]
```

### 5.2 Retur penjualan

```mermaid
flowchart TD
    A["Pelanggan mengembalikan barang"] --> B["Delivery Note retur<br/>merujuk DN asal"]
    B --> C{"Qty retur tidak melebihi qty dikirim<br/>dikurangi retur sebelumnya?"}
    C -- Tidak --> X1["Ditolak: qty retur melebihi qty asal (OPS-VAL-034)"]
    C -- Ya --> D{"Kondisi barang?"}
    D -->|"Layak jual"| E["Masuk gudang asal"]
    D -->|"Rusak"| F["Masuk gudang tipe DAMAGED"]
    E --> G["Posting DN retur: D 1150, K 5120<br/>pada rate keluar DN asal"]
    F --> G
    G --> H{"SI asal sudah dibuat?"}
    H -- Ya --> I["Credit Note: SI retur<br/>D 4130, D 2130, K 1120"]
    H -- Tidak --> J["Sisa DN untuk ditagih berkurang"]
    I --> K{"SI asal sudah lunas?"}
    K -- Ya --> L["Refund lewat Payment Entry<br/>atau saldo kredit pelanggan"]
    K -- Tidak --> M["Mengurangi piutang terbuka SI asal"]
```

### 5.3 Pembelian material (direvisi 15 Des 2026, DOC-26)

```mermaid
flowchart TD
    A["Purchase Request (MR) dari cabang<br/>PT, project, gudang, kebutuhan; impor Form PR/KomPIA"] --> C{"Disetujui PM<br/>yang bukan pengaju?"}
    C -->|"Penyetuju sama dengan pengaju"| X1["Ditolak: pelanggaran pemisahan tugas (ACC-VAL-013)"]
    C -->|"Tidak disetujui"| X0["Ditolak dengan alasan, kembali ke pemohon"]
    C -- Ya --> D["Purchase Request siap dipesan"]
    D --> V{"Vendor sudah terdaftar?"}
    V -- Tidak --> E["Supplier Quotation<br/>minimal CFG-PU11 (3) pembanding, harga final di HQ"]
    V -- Ya --> F
    E --> F["Purchase Order per vendor oleh Staf Procurement<br/>1 Purchase Request bisa beberapa PO; termin CBD, COD, atau TOP"]
    F --> G{"Pemasok diblokir atau Purchase Request wajib tidak ada?"}
    G -- Ya --> X2["Ditolak (OPS-VAL-035, OPS-VAL-024)"]
    G -- Tidak --> I{"Disetujui SPV Procurement?"}
    I -- Tidak --> X3["Ditolak: PO tidak disetujui, kembali ke Draft"]
    I -- "Ya, di bawah CFG-PU10 (Rp 5.000.000)" --> J
    I -- "Ya, ≥ CFG-PU10" --> I2{"Disetujui Kepala Procurement?"}
    I2 -- Tidak --> X3
    I2 -- Ya --> J["PO Submitted; Form PO dikirim ke vendor<br/>status cabang: Di Vendor"]
    J -- "CBD: bayar dulu" --> O
    J --> L["Vendor kirim dengan Surat Jalan<br/>status cabang: Delivery"]
    L --> M{"Qty terima tidak melebihi sisa PO + CFG-PU04<br/>dan foto ber-watermark ada?"}
    M -- Tidak --> X4["Ditolak (OPS-VAL-019, OPS-VAL-036)"]
    M -- Ya --> N["Purchase Receipt = Material On-Site<br/>oleh QC, Admin Logistik, atau staf procurement cabang<br/>stok: D 1150, K 2150; aset: D 1210, K 2155; non-stok: D beban, K 2150"]
    N --> O["Purchase Invoice (tagihan vendor), foto faktur wajib"]
    O --> O1{"COA tersedia di COA Grup?"}
    O1 -- "Tidak (COA dadakan)" --> O2["Controller setujui & FIN_ADMIN tambah COA Grup (FD-04 R-04.6)"]
    O2 --> P
    O1 -- Ya --> P{"Accounting: pemeriksa bukan pembuat<br/>dan cocok PO, PR (bila sudah datang), faktur?"}
    P -- Tidak --> X5["Dikembalikan (OPS-VAL-020)"]
    P -- Ya --> Q["Posting PI: D 2150 atau 2155, D 1140, K 2110"]
    Q --> DV["Voucher Pengeluaran dibuat Staf Procurement<br/>lampiran invoice + SJ + foto<br/>alokasi per PT (wajib bila >1 PT) dan per unit (opsional)"]
    DV --> DV1{"PO sumber sudah approved di sistem?"}
    DV1 -- Tidak --> X6["Ditolak (OPS-SOD-09)"]
    DV1 -- Ya --> DV2["Diketahui Kepala Procurement<br/>diverifikasi Accounting, diotorisasi Finance"]
    DV2 --> R["Payment Entry (Finance), boleh bertahap<br/>D 2110, K 1112.nn"]
    R --> S["Pencocokan rekening koran oleh Treasury Grup"]
    R -. "CBD: barang menyusul, PR menutup 2150" .-> L
```

Status pembayaran tidak ditampilkan di tracking cabang; Finance melihat status bayar di PI dan Voucher Pengeluaran (DOC-26 M-09).

### 5.3A Jasa / kontraktor (SPK) (baru 15 Des 2026, DOC-26)

```mermaid
flowchart TD
    A["PR SPK dari cabang<br/>lampiran wajib RAB, BOQ, Gambar Kerja/DED<br/>SPH bila cabang merekomendasikan vendor"] --> B{"Lampiran lengkap dan disetujui PM?"}
    B -- Tidak --> X1["Dikembalikan ke pemohon (OPS-VAL-039)"]
    B -- Ya --> C["Sourcing dan negosiasi oleh Procurement<br/>minimal CFG-PU11 pembanding bila vendor belum terdaftar"]
    C --> D{"Vendor sudah lolos verifikasi offline?"}
    D -- Tidak --> D1["Verifikasi vendor: form + pernyataan,<br/>NIB, NPWP, akta, KTP/KK, kunjungan kantor + foto"]
    D1 --> D2{"Lolos?"}
    D2 -- Tidak --> X2["Vendor ditolak atau on hold"]
    D2 -- Ya --> E
    D -- Ya --> E["SPK dari template<br/>pasal mutlak terkunci; termin dan jumlah pekerja fleksibel"]
    E --> F{"Disetujui Kepala Procurement dan Bu Meta?"}
    F -- Tidak --> X3["Kembali ke Draft"]
    F -- "Ya, di bawah CFG-PU07 (Rp 50.000.000)" --> H
    F -- "Ya, ≥ CFG-PU07" --> G{"Disetujui tambahan Pak Gun (Dirut)?"}
    G -- Tidak --> X3
    G -- Ya --> H["Tanda tangan basah: Pihak 1, Pihak 2, DBO, PM, Pak Gun/Bu Meta<br/>scan wajib diunggah, SPK Aktif"]
    H --> I["Pelaksanaan; Opname Progres oleh QC + PM<br/>per persentase atau per 2 minggu"]
    I --> J["Tagihan kontraktor (PI jasa) + Voucher Pengeluaran<br/>lampiran SPK, invoice, Opname Progres"]
    J --> K["Payment Entry termin (Finance)"]
    K --> L{"Pekerjaan tambah/kurang?"}
    L -- Ya --> M["Addendum, disetujui sesuai nilai baru"]
    M --> I
    L -- "Tidak, pekerjaan selesai" --> N["BAST, SPK Completed"]
```

Jurnal PI jasa mengikuti FR-PU-011 (D 5110 Beban pokok proyek & subkontraktor · D 1140 · K 2110). DP termin SPK memakai Payment Entry uang muka ke akun terpisah **1161 Uang muka kontraktor** (OQ-PRC-10 ditutup 16 Des 2026; kode masih usulan sampai workshop COA).

> Kartu visual: [Kartu-Alur-P2P-MR-to-Accounting.html](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/alur-proses/Kartu-Alur-P2P-MR-to-Accounting.html) (PO dua tingkat).

### 5.4 Belanja langsung (disesuaikan 15 Des 2026, DOC-26 X-07)

```mermaid
flowchart TD
    A["Staf membeli barang atau jasa kecil<br/>kas kecil atau uang pribadi"] --> B["Draft Belanja Langsung (PI jenis Belanja Langsung)<br/>update stok, foto nota wajib"]
    B --> C{"Total tidak melebihi CFG-PU02?"}
    C -- Tidak --> X1["Ditolak: di atas batas, wajib lewat Purchase Request dan PO (OPS-VAL-023)"]
    C -- Ya --> D{"Diketahui Kepala Procurement<br/>yang bukan pembelanja?"}
    D -- Tidak --> X2["Ditolak atau dikembalikan (ACC-VAL-013)"]
    D -- Ya --> E["Posting: D 1150 atau beban, D 1140 bila ada faktur pajak<br/>K 1111 Kas kecil atau K 2160 Utang penggantian karyawan"]
    E --> K["Stok bertambah di gudang dokumen"]
    E --> F["Voucher Pengeluaran penggantian atau isi ulang kas kecil<br/>lampiran nota + foto"]
    F --> G["Verifikasi Accounting, otorisasi Finance"]
    G --> J["Payment Entry: D 2160 atau isi ulang 1111, K 1112.nn"]
```

Ambang belanja langsung (OQ-PRC-06) **ditutup 16 Des 2026** (DOC-25 §5 B6): pengeluaran non-PO tidak dibatasi nominal; Rp 500.000 hanya estimasi (CFG-PU13, peringatan). Barang/material di atas CFG-PU02 tetap wajib PO.

### 5.5 Retur pembelian

```mermaid
flowchart TD
    A["Barang dikembalikan ke pemasok"] --> B{"Purchase Invoice sudah dibuat?"}
    B -- Belum --> C["Purchase Receipt retur<br/>merujuk PR asal"]
    B -- Sudah --> D["Purchase Receipt retur<br/>lalu Debit Note: PI retur"]
    C --> E{"Qty retur tidak melebihi qty diterima<br/>dan stok cukup?"}
    D --> E
    E -- Tidak --> X1["Ditolak: qty retur melebihi penerimaan atau stok tidak cukup (OPS-VAL-034, OPS-VAL-017)"]
    E -- Ya --> F["Posting PR retur<br/>D 2150, K 1150 pada rate penerimaan asal"]
    F --> G{"Ada Debit Note?"}
    G -- Ya --> H["Posting PI retur<br/>D 2110, K 2150, K 1140"]
    G -- Tidak --> I["Sisa PO untuk diterima bertambah<br/>bila barang akan diganti"]
    H --> J["Dipotong dari pembayaran berikutnya<br/>atau pengembalian dana lewat PE"]
```

### 5.6 Mutasi stok, opname, dan saldo awal

```mermaid
flowchart TD
    A["Stock Entry<br/>header: PT, project, jenis mutasi"] --> B{"Stock Entry Type"}
    B -->|"Penerimaan lain"| C["D 1150, K akun lawan jenis mutasi"]
    B -->|"Pemakaian"| D{"Stok cukup?"}
    D -- Tidak --> X1["Ditolak: stok tidak cukup (OPS-VAL-017)"]
    D -- Ya --> E["D beban dari Item Default, K 1150<br/>rate rata-rata bergerak"]
    B -->|"Transfer intra-PT atau transfer project"| F{"Project asal sama dengan tujuan?"}
    F -- Ya --> G["Tanpa jurnal bila akun persediaan sama<br/>hanya buku stok"]
    F -- Tidak --> H["Boleh dalam gudang yang sama<br/>Project asal: D 1190, K 1150<br/>Project tujuan: D 1150, K 1190"]
    B -->|"Transfer antar-PT (P1), pintasan UI"| I{"Gudang tujuan milik PT tujuan<br/>dan project ditugaskan ke PT tujuan?"}
    I -- Tidak --> X2["Ditolak: gudang atau project tujuan tidak sah (OPS-VAL-029)"]
    I -- Ya --> J["Pasangan DN di PT asal dan PR di PT tujuan<br/>PT asal: D 1130, K 1150<br/>PT tujuan otomatis: D 1150, K 2140<br/>senilai harga pokok, tanpa approval PT tujuan"]
    C --> K["Buku stok dan GL<br/>dalam satu transaksi"]
    E --> K
    G --> K
    H --> K
    J --> K
```

```mermaid
flowchart TD
    A["Stock Manager menjadwalkan opname<br/>gudang dan tanggal"] --> B{"Pembekuan gudang aktif? CFG-ST05"}
    B -- Ya --> C["Transaksi stok ke gudang ditahan"]
    B -- Tidak --> D["Snapshot qty sistem pada jam opname"]
    C --> D
    D --> E["Penghitung memasukkan qty fisik<br/>hitung buta bila diaktifkan"]
    E --> F["Sistem menghitung selisih qty dan nilai"]
    F --> G{"Ada selisih?"}
    G -- Ya --> H{"Alasan selisih diisi?"}
    H -- Tidak --> X1["Ditolak: alasan selisih wajib (OPS-VAL-032)"]
    H -- Ya --> I
    G -- Tidak --> I{"Penyetuju bukan penghitung?"}
    I -- Tidak --> X2["Ditolak: penyetuju sama dengan penghitung (ACC-VAL-013)"]
    I -- Ya --> J["Posting: lebih D 1150, K 5230<br/>kurang D 5230, K 1150"]
    J --> K["Pembekuan gudang dibuka"]
    L["Saldo awal stok saat cut-over"] --> M["Stock Reconciliation jenis Opening<br/>qty dan nilai per gudang dan project"]
    M --> N["D 1150, K 3900 Saldo awal sementara<br/>FD-13 R-13.3"]
```

### 5.7 Pesan ulang otomatis

```mermaid
flowchart TD
    A["Job terjadwal harian"] --> B["Hitung proyeksi qty per item dan gudang<br/>dijumlah dari semua project di gudang<br/>tersedia + dipesan + diminta - dicadangkan"]
    B --> C{"Proyeksi di bawah titik pesan ulang?"}
    C -- Tidak --> D["Tidak ada tindakan"]
    C -- Ya --> E{"Sudah ada MR terbuka<br/>untuk item dan gudang yang sama?"}
    E -- Ya --> D
    E -- Tidak --> F["Buat MR Draft<br/>qty pesan ulang, project default gudang"]
    F --> G["Notifikasi ke Purchasing dan Stock Manager"]
    G --> H["Lanjut alur 5.3 sejak persetujuan MR"]
```

---

## 6. Kebutuhan fungsional

Contoh dalam kriteria penerimaan memakai struktur mockup (`Penyelarasan-Mockup_DOC-16.md` §4.1): PT C1a ditugaskan ke "Sub BU 2.1 - Project C1" dan "Sub BU 2.1 - Project C2"; PT C1b ditugaskan ke Project C1; PT A1 ke "Project A1 (GYM)". Nama gudang ilustratif.

### 6.1 Master data dan impor (FR-MD)

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-MD-001 | P0 | Pengelolaan master sesuai katalog DOC-19 (MD-001–MD-087) dengan hak akses DOC-19 §8 dan audit perubahan (siapa, kapan, nilai sebelum/sesudah). | Given `ITEM_MANAGER` mengubah nama Item `MNM-0001`, when disimpan, then AUDIT_EVENT mencatat nama lama dan baru; Given `SALES_USER` mencoba mengubah Item, then ditolak (ACC-VAL-014). |
| FR-MD-002 | P0 | Master yang sudah dipakai hanya dapat dinonaktifkan; field kunci terkunci (D-OPS-10). | Given Item `MNM-0001` sudah punya STOCK_LEDGER_ENTRY, when `stock_uom` diubah, then ditolak OPS-VAL-003; when dihapus, then ditolak OPS-VAL-002. |
| FR-MD-003 | P0 | Pengambilan default bertingkat saat transaksi: akun dan gudang dari ITEM_DEFAULT (PT) → ITEM_GROUP_DEFAULT (PT) → default modul PT; syarat bayar dan price list dari pihak → kelompok pihak. | Given `MNM-0001` tanpa Item Default untuk PT C1a dan Item Group "Minuman" punya akun pendapatan 4130 untuk PT C1a, when Sales Invoice PT C1a dibuat, then akun pendapatan baris = 4130. |
| FR-MD-004 | P0 | Pembatasan PT pada Item, pihak, dan Price List (MASTER_COMPANY_RESTRICTION) ditegakkan di semua dokumen. | Given Customer `CUST-00045` hanya diizinkan untuk PT A1, when SO PT C1a memilihnya, then ditolak OPS-VAL-014. |
| FR-MD-005 | P0 | Impor master lewat template CSV dengan mode uji (validasi tanpa simpan), laporan error per baris, simpan semua-atau-tidak per berkas, audit; urutan impor DOC-19 §9. | Given berkas 500 Item dengan 3 baris UOM tidak dikenal, when mode uji dijalankan, then laporan menampilkan 3 error dengan nomor baris dan tidak ada data tersimpan. |
| FR-MD-006 | P0 | Saldo awal stok diimpor sebagai STOCK_RECONCILIATION jenis Opening per gudang (qty, nilai/rate, batch), membentuk jurnal D 1150 / K 3900 Saldo awal sementara (FD-13 R-13.3; 3900 wajib nol setelah cut-over). Akun 1150 tidak boleh diisi lewat impor saldo awal GL agar tidak ganda (BR-OPS-028). | Given 120 baris saldo gudang `C1A-UTAMA` bernilai total Rp 45.000.000, when disetujui, then STOCK_BALANCE dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000. |
| FR-MD-007 | P0 | Pemetaan migrasi dari GFC (`products`, `supplier`, saldo persediaan) sesuai DOC-19 §9.1 dengan laporan duplikasi kode/nama/NPWP. | Given produk GFC berjenis "pinjaman", when dimigrasi, then menjadi Item STOCK dengan saldo di gudang barang pinjaman PT A1 (mis. `A1-PINJAMAN`). |
| FR-MD-008 | P1 | Resolusi harga: PRICING_RULE yang berlaku → ITEM_PRICE khusus pihak → ITEM_PRICE price list pihak → price list default PT; memperhatikan tanggal berlaku dan konversi UOM (ITEM_UOM). | Given Item Price `JUAL-UMUM` Rp 5.000/BTL dan Pricing Rule diskon 10% untuk Customer Group "Member", when SO untuk pelanggan Member 1 DUS (24 BTL), then harga 24 × 4.500 = Rp 108.000. |
| FR-MD-009 | P1 | Pengguna transaksi dapat membuat Customer/Supplier baru sebagai draft bila parameter mengizinkan; draft hanya aktif setelah disetujui pengelola master. | Given `SALES_USER` membuat pelanggan baru, when belum disetujui `SALES_MASTER_MANAGER`, then pelanggan tidak dapat dipakai di SO yang di-submit. |

### 6.2 Sales (FR-SL)

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-SL-001 | P1 | QUOTATION untuk Customer dengan masa berlaku, cetak PDF, konversi ke SO; status Open / Ordered / Lost / Expired. | Given Quotation berlaku s.d. 15 Des 2026, when dibuka 16 Des, then status Expired dan konversi ke SO membutuhkan perpanjangan masa berlaku. |
| FR-SL-002 | P0 | SALES_ORDER dengan header PT, project, pelanggan, tanggal kirim, gudang, price list, syarat bayar; harga, pajak (TAX_TEMPLATE, ITEM_TAX_TEMPLATE), dan PAYMENT_SCHEDULE terisi otomatis. | Given PT C1a, project "Sub BU 2.1 - Project C1", gudang `C1A-UTAMA`, when SO 100 BTL `MNM-0001` dibuat, then harga Rp 5.000, PPN dari CFG-P07, total dan jadwal bayar sesuai Payment Terms pelanggan. |
| FR-SL-003 | P0 | Validasi header: project ditugaskan ke PT pada tanggal dokumen, gudang milik PT dan mengizinkan project, pihak/barang diizinkan untuk PT. | Given SO PT C1a memilih gudang `C1B-UTAMA` (milik PT C1b), when disimpan, then ditolak OPS-VAL-007; Given project "Sub BU 3.2 - Project E2", then ditolak OPS-VAL-015. |
| FR-SL-004 | P0 | Harga di bawah price list atau diskon di atas batas memerlukan persetujuan `price.override` sebelum submit (CFG-SL04). | Given rate Rp 4.200 < Rp 5.000, when `SALES_USER` submit, then SO masuk status Menunggu Persetujuan Harga; when `SALES_MANAGER` lain menyetujui, then SO Submitted dan keputusannya tercatat di modul workflow. |
| FR-SL-005 | P1 | Cek batas kredit per PT (CUSTOMER_CREDIT_LIMIT): piutang terbuka + SO belum ditagih + SO baru dibandingkan batas; mode peringatan atau blokir (CFG-SL03); override `credit_limit.override`. | Given batas Rp 10.000.000 di PT C1a dan eksposur Rp 9.500.000, when SO Rp 1.000.000 di-submit dan CFG-SL03 = Blokir, then ditolak OPS-VAL-022 kecuali disetujui pemegang `credit_limit.override`. |
| FR-SL-006 | P1 | Uang muka pelanggan: PAYMENT_ENTRY terhadap SO dicatat ke 2120, lalu dialokasikan saat Sales Invoice. Berlaku juga untuk pelanggan yang membayar penuh sebelum barang dikirim; untuk PT berstatus PKP, PPN dicatat saat uang diterima (17 Des 2026, DOC-25 K22). Tidak ikut go-live (17 Des 2026, DOC-25 K24); sementara dicatat lewat voucher jurnal. | Given DP Rp 2.000.000 untuk SO, when SI Rp 5.550.000 dibuat, then DP ditawarkan untuk dialokasikan dan outstanding SI menjadi Rp 3.550.000; GL D 2120 / K 1120. |
| FR-SL-007 | P0 | DELIVERY_NOTE dari SO (boleh parsial dan dari beberapa SO pelanggan sama), memotong stok dan membentuk HPP pada rate valuasi saat posting. | Given SO 100 BTL dan rate valuasi Rp 3.200, when DN 60 BTL di-submit, then stok `C1A-UTAMA` berkurang 60, GL D 5120 / K 1150 Rp 192.000 project C1, status SO To Deliver and Bill dengan 60% terkirim. |
| FR-SL-008 | P0 | Qty DN tidak melebihi sisa SO + toleransi CFG-SL06; stok tidak cukup ditolak bila CFG-ST02 = Tidak. | Given sisa SO 40 BTL, when DN 45 BTL, then ditolak OPS-VAL-018; Given saldo 30 BTL, when DN 40 BTL, then ditolak OPS-VAL-017. |
| FR-SL-009 | P0 | SALES_INVOICE (Accounting) dibuat dari DN atau SO, boleh tagih parsial; barang STOCK wajib lewat DN bila CFG-SL02 = Ya, juga bila pelanggan sudah membayar (17 Des 2026, DOC-25 K22); jasa/NON_STOCK langsung dari SO. | Given DN 60 BTL, when SI dibuat dari DN, then qty 60 dan GL D 1120 / K 4130 / K 2130 project C1; Given SI barang stok tanpa DN dan CFG-SL02 = Ya, then ditolak OPS-VAL-025; Given pelanggan membayar penuh sebelum DN, when penerimaan diposting, then masuk uang muka 2120; when SI dibuat sebelum DN, then tetap ditolak OPS-VAL-025. |
| FR-SL-010 | P1 | Sales Invoice dengan update stok (penjualan kounter, tanpa DN) bila CFG-SL07 = Ya; membentuk HPP seperti DN. | Given CFG-SL07 = Ya di PT A1, when SI kounter 2 BTL di gudang `A1-UTAMA` di-submit, then stok berkurang 2 dan GL memuat pendapatan dan HPP dalam satu voucher. |
| FR-SL-011 | P0 | PAYMENT_ENTRY penerimaan (dibuat Finance) dialokasikan ke satu atau beberapa SI (PAYMENT_ENTRY_REFERENCE); status SI Unpaid → Partly Paid → Paid; rekening milik PT dan terdaftar untuk project (FD-33). | Given dua SI Rp 3.000.000 dan Rp 2.000.000, when PE Rp 4.000.000 dialokasikan berurutan, then SI pertama Paid, kedua Partly Paid sisa Rp 1.000.000. |
| FR-SL-012 | P0 | Retur penjualan: DN retur merujuk DN asal (stok masuk pada rate keluar asal), SI retur (credit note) merujuk SI asal; gudang tujuan boleh tipe DAMAGED. | Given DN asal 60 BTL @ Rp 3.200, when retur 5 BTL ke `C1A-RUSAK`, then D 1150 / K 5120 Rp 16.000 dan status DN asal "Return Issued". |
| FR-SL-013 | P0 | Penutupan dan pembatalan SO: Close menghentikan sisa qty; Cancel hanya bila tidak ada DN/SI aktif. | Given SO punya DN Submitted, when Cancel, then ditolak OPS-VAL-026; when Close, then status Closed dan sisa tidak muncul di laporan outstanding. |
| FR-SL-014 | P1 | Pemilihan batch saat DN dengan saran FEFO (kedaluwarsa terdekat lebih dulu); batch kedaluwarsa diblokir sesuai CFG-ST06. | Given batch B-01 kedaluwarsa 31 Des dan B-02 31 Jan, when DN dibuat 10 Des, then sistem menyarankan B-01. |
| FR-SL-015 | P2 | Penjualan antar-PT dengan margin melalui pelanggan internal (`represents_company`) yang otomatis membentuk Purchase Receipt/Invoice di PT lawan. OQ-OPS-04 ditutup (7 Des 2026) dengan baseline senilai harga pokok; fitur margin tetap P2 dan di luar baseline. | Kriteria rinci disusun saat fitur P2 dijadwalkan. |

### 6.3 Purchase (FR-PU)

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-PU-001 | P0 | MATERIAL_REQUEST (label "Purchase Request") jenis Pembelian Material, **SPK**, atau Transfer dengan header PT, project, gudang tujuan, tanggal dibutuhkan, alasan, perkiraan harga per item (terisi otomatis dari harga beli terakhir, dapat diubah, tidak wajib; 17 Des 2026, DOC-25 K15), lampiran; dapat diimpor dari Form PR/KomPIA cabang; nomor mengikuti FR-PU-020. | Given requestor cabang GKJ mengajukan Purchase Request material, when disimpan, then status Draft dan nomor berpola `001/7/PR/GKJ/2026`; Given berkas Form PR diimpor, then setiap baris item divalidasi terhadap master material. |
| FR-PU-002 | P0 | Setiap Purchase Request (material dan SPK) disetujui **PM** (`PROJECT_MANAGER`, `material_request.approve`) selain pengaju (OPS-SOD-01), tanpa ambang nilai (15 Des 2026). Purchase Request departemen HO yang tidak punya PM: `DEPT_SUPERVISOR`, lalu `DEPT_MANAGER` (17 Des 2026, DOC-25 K7). | Given Purchase Request diajukan requestor, when PM project yang sama menyetujui, then status Pending; Given PM mengajukan Purchase Request sendiri, when ia menyetujui, then ditolak ACC-VAL-013. |
| FR-PU-003 | **P0** | SUPPLIER_QUOTATION (RFQ/komparasi) dari Purchase Request ke beberapa pemasok, dapat difilter per kota; PO ke pemasok yang **belum terdaftar** wajib punya minimal CFG-PU11 penawaran, atau alasan pengecualian yang disetujui Kepala Procurement. Material alam dari warga dikecualikan (FR-PU-018); alasan lain dipilih dari daftar yang dapat ditambah user (17 Des 2026, DOC-25 K15); harga pemenang difinalisasi `PURCHASE_MANAGER` di pusat (15 Des 2026). | Given vendor baru dengan 2 penawaran dan CFG-PU11 = 3, when PO di-submit tanpa pengecualian, then ditolak OPS-VAL-040; Given 3 penawaran, then pembanding menandai harga terendah dan pemenang dapat dikonversi ke PO. |
| FR-PU-004 | P0 | PURCHASE_ORDER dari Purchase Request, SQ, atau manual, **satu PO per pemasok** (satu Purchase Request boleh menjadi beberapa PO): header PT, project, pemasok, Payment Terms material **CBD / COD / TOP (n hari)** (CFG-PU12), gudang, tanggal terima; harga dari master price per kota (FR-PU-019)/ITEM_SUPPLIER; pajak pembelian; cetak Form PO (PDF) untuk dikirim ke vendor. Material **tidak memakai DP** (15 Des 2026). | Given Purchase Request berisi semen dan besi dari dua vendor, when dikonversi, then terbentuk 2 PO yang merujuk Purchase Request yang sama; Given PO TOP 30 hari, then PAYMENT_SCHEDULE jatuh tempo 30 hari setelah faktur; Given Payment Terms ber-DP pada PO material, then ditolak OPS-VAL-041. |
| FR-PU-005 | P0 | Kewajiban dokumen: pembelian **barang/material** (item STOCK/FIXED_ASSET) > CFG-PU02 wajib PO (16 Des 2026: pengeluaran non-PO jenis biaya tidak terkena, lihat FR-PU-031); PO > CFG-PU02 wajib MR bila CFG-PU01 = Ya. | Given PO Rp 3.000.000 tanpa MR dan CFG-PU01 = Ya, when submit, then ditolak OPS-VAL-024. |
| FR-PU-006 | P0 | Persetujuan PO material oleh pemegang `purchase_order.approve` secara bertingkat (pembuat ≠ penyetuju, satu user tidak menyetujui dua tingkat, OPS-SOD-02): tingkat 1 SPV Procurement; tingkat 2 Kepala Procurement bila nilai **≥** CFG-PU10 (Rp 5.000.000). **Tidak ada tingkat Dirut untuk PO** (15 Des 2026); pemasok `on_hold` diblokir. | Given PO Rp 4.999.999, when SPV menyetujui, then PO Submitted. Given PO Rp 5.000.000, when SPV menyetujui, then status Menunggu Persetujuan sampai Kepala Procurement menyetujui. Given PO Rp 60.000.000, when Kepala Procurement menyetujui, then PO Submitted tanpa persetujuan Dirut. |
| FR-PU-007 | P1 | Uang muka kontraktor: PAYMENT_ENTRY terhadap **SPK** (PO material tidak ber-DP sejak 15 Des 2026) ke akun terpisah **1161** (OQ-PRC-10 ditutup 16 Des 2026; kode usulan), diperiksa Accounting, dialokasikan saat PI termin. | Given DP SPK Rp 900.000, when PI termin Rp 3.330.000 dibuat, then DP dialokasikan dan GL D 2110 / K 1161 Rp 900.000. |
| FR-PU-008 | P0 | PURCHASE_RECEIPT (Material On-Site) dari PO, bertahap, merujuk nomor Surat Jalan, foto bukti **ber-watermark** wajib (ATTACHMENT, FR-PU-017), qty ≤ sisa PO + CFG-PU04; pembentukan stok dan GL sesuai jenis barang (BR-OPS-014). | Given PO 100 PCS, when PR pertama 60 PCS dengan foto, then stok bertambah 60, GL D 1150 / K 2150, status PO To Receive and Bill (60%); Given PR tanpa foto, then ditolak OPS-VAL-036. |
| FR-PU-009 | P0 | Barang FIXED_ASSET dengan nilai per unit ≥ CFG-ST04 diakui ke 1210 saat penerimaan dengan lawan 2155 Aset diterima belum ditagih (bukan 2150); di bawah ambang diperlakukan beban (akun beban Item Default) dengan lawan 2150. PR aset membentuk daftar aset untuk dimigrasi ke modul aset P2 (OQ-OPS-19). | Given treadmill Rp 25.000.000 per unit, when diterima PT A1, then D 1210 / K 2155 project A1 dan saat PI D 2155 / D 1140 / K 2110; Given kursi Rp 350.000, then D 5210 / K 2150. |
| FR-PU-010 | P0 | PURCHASE_INVOICE (Accounting) dari PR/PO dengan foto faktur, pencocokan tiga arah (qty PI ≤ qty diterima belum ditagih, atau ≤ sisa PO belum ditagih bila PO bertermin CBD sehingga PI terbit sebelum PR; rate dalam toleransi CFG-PU06), diverifikasi `purchase_invoice.verify` oleh pemeriksa ≠ penginput (OPS-SOD-03). | Given PR 60 PCS @ Rp 50.000, when PI 60 PCS @ Rp 52.000 dan CFG-PU06 = 0%, then ditolak OPS-VAL-020; when sesuai, then GL D 2150 Rp 3.000.000, D 1140, K 2110; Given PO bertermin CBD, when PI terbit sebelum PR lalu PR menyusul, then 2150 nol setelah PR (D 1150 / K 2150). |
| FR-PU-011 | P0 | PI untuk jasa/NON_STOCK dari PO tanpa PR bila CFG-PU08 = Tidak, atau dari PR bila CFG-PU08 = Ya. Faktur termin SPK tidak memakai PO atau PR: dasarnya Opname Progres (DOC-26 S-09, FR-PU-026), sehingga tidak terkena CFG-PU08. | Given jasa servis AC dengan PO dan CFG-PU08 = Tidak, when PI dibuat, then GL D 5210 / D 1140 / K 2110 project dari PO. |
| FR-PU-012 | P0 | Belanja Langsung: PI jenis Belanja Langsung dengan update stok; barang/material tetap ≤ CFG-PU02, pengeluaran jenis biaya tanpa batas pengunci (peringatan di atas estimasi CFG-PU13, DOC-25 §5 B6), foto nota wajib; penyetuju selalu selain pembelanja (OPS-SOD-04): barang/material **diketahui Kepala Procurement** (`direct_purchase.approve`), jenis biaya disetujui SPV lalu DBO (FR-PU-031); sumber dana kas kecil, transfer, atau uang pribadi; penggantian uang pribadi atau isi ulang kas kecil lewat Voucher Pengeluaran (FR-PU-021) yang diverifikasi Accounting dan diotorisasi Finance (15 Des 2026). | Given staf PT A1 membeli sabun Rp 300.000 dengan uang pribadi, when diketahui Kepala Procurement, then stok `A1-UTAMA` bertambah, GL D 1150 / K 2160 Utang penggantian karyawan, dan muncul tagihan penggantian yang dilunasi lewat PE D 2160 / K 1112.nn; Given sumber dana kas kecil, then GL D 1150 / K 1111. Given nilai Rp 600.000, then ditolak OPS-VAL-023. |
| FR-PU-013 | P0 | PAYMENT_ENTRY pembayaran (dibuat Finance **dari Voucher Pengeluaran yang sudah diotorisasi**, FR-PU-021; semua pengeluaran diverifikasi Accounting sebelum dibayar, FSD R-33.7) bertahap sesuai PAYMENT_SCHEDULE, dari rekening PT pembayar; pemasok `on_hold` jenis pembayaran diblokir; rekonsiliasi lewat Treasury (FD-33 R-33.4). | Given PI Rp 3.330.000, when dibayar Rp 2.000.000, then status Partly Paid; when PE kedua Rp 1.330.000, then Paid. |
| FR-PU-014 | P0 | Retur pembelian: PR retur merujuk PR asal (stok keluar pada rate penerimaan asal); PI retur (debit note) merujuk PI asal. | Given PR asal 60 PCS @ Rp 50.000, when retur 5 PCS sebelum PI, then D 2150 / K 1150 Rp 250.000 dan sisa yang dapat ditagih 55 PCS. |
| FR-PU-015 | P1 | Penutupan PO (sisa tidak akan diterima) dan MR (dihentikan), dengan alasan; status turunan diperbarui. | Given PO 100 PCS, diterima 60, when Close dengan alasan, then status Closed dan 40 PCS tidak muncul di laporan PO outstanding. |
| FR-PU-016 | P0 | Tracking pesanan untuk cabang: status per Purchase Request/PO **PR Disetujui → PO Disetujui → Di Vendor → Delivery → On-Site (sebagian/penuh)**. Status Di Vendor dan Delivery diubah staf procurement (`po.dispatch_status`) saat PO dikirim dan saat vendor mengonfirmasi pengiriman; status On-Site berasal dari Purchase Receipt. Status bayar tidak ditampilkan di tracking cabang. | Given PO Submitted dan dikirim ke vendor, then status Di Vendor; when vendor mengonfirmasi kirim, then Delivery; when Purchase Receipt 60 dari 100 PCS, then On-Site sebagian 60%. |
| FR-PU-017 | P0 | Foto Material On-Site wajib **ber-watermark** (tanggal-jam, lokasi/koordinat, nama pengunggah), diambil dari kamera aplikasi atau divalidasi dari metadata; pengunggah `QC`, `LOGISTICS_ADMIN`, atau staf procurement cabang. Metode watermark **Usulan**. | Given foto tanpa watermark/metadata, when Purchase Receipt di-submit, then ditolak OPS-VAL-036. |
| FR-PU-018 | P0 | Pemasok perorangan (material alam, jatah warga): SUPPLIER jenis Perorangan dengan nama dan KTP; bukti transaksi berupa nota atau kuitansi. Kontrol tambahan **Hold** (OQ-PRC-05). | Given pemasok warga "Ayi" berjenis Perorangan, when PO pasir dibuat, then PO dapat di-submit tanpa NPWP badan. |
| FR-PU-019 | P0 | Master price beli per item **per kota** dengan tanggal berlaku dan harga min/maks, diperbarui otomatis dari PO yang disetujui; laporan **HSP** (Harga Satuan Pokok) per item per wilayah sebagai acuan RAB tim teknis (RPT-OPS-19). | Given PO pasir Jatinangor 10 Des @ Rp 250.000 dan 14 Des @ Rp 270.000, when HSP dibuka per 15 Des, then harga terakhir Rp 270.000, min Rp 250.000, maks Rp 270.000, dengan riwayat bertanggal. |
| FR-PU-020 | P0 | Penomoran Purchase Request dan PO: pola `<urut>/<bulan>/PR/<kode cabang>/<tahun>`; nomor PO = nomor Purchase Request dengan kode `PO`, ditambah akhiran urut bila satu Purchase Request menjadi beberapa PO. Format final **Perlu konfirmasi** (OQ-PRC-04). | Given Purchase Request `001/7/PR/GKJ/2026` menjadi 2 PO, then `001/7/PO/GKJ/2026-1` dan `-2` (**Usulan**). |
| FR-PU-021 | P0 | DISBURSEMENT_VOUCHER (Voucher Pengeluaran, **Usulan pemodelan**): dokumen internal Finance untuk memverifikasi tagihan dan mengotorisasi pengeluaran. Header = satu tagihan (PI/invoice, satu pemasok, satu PO atau SPK). Lampiran wajib material: invoice, SJ, foto; SPK: SPK bertanda tangan lengkap, invoice, Opname Progres. Baris alokasi per PT/sumber dana (**wajib** bila >1 PT; saat otorisasi sistem membentuk jurnal per PT dan pasangan antar-PT 1130/2140 otomatis, BR-OPS-031, diputuskan 16 Des 2026) dan per unit/blok (**opsional**, dapat dilengkapi kemudian oleh Admin Logistik). Urutan untuk tagihan PO/SPK: dibuat Staf Procurement → diketahui Kepala Procurement → diverifikasi Accounting → diotorisasi Finance → Payment Entry. Voucher penggantian non-PO: dibuat Finance (DOC-25 K3) → diverifikasi Accounting → diotorisasi Finance, tanpa langkah Kepala Procurement karena pengajuannya sudah disetujui di Belanja Langsung (jenis biaya: DOC-25 B6, K4; barang: **Usulan**, DOC-24 WFT-08). Template mengikuti format Finance (OQ-PRC-07). | Given voucher Rp 10.000.000 dengan alokasi PT A Rp 6.000.000 dan PT B Rp 4.000.000, when disimpan, then jumlah alokasi harus sama dengan total; Given alokasi unit kosong, then voucher tetap dapat diotorisasi; Given lampiran Opname Progres tidak ada pada voucher SPK, then ditolak OPS-VAL-042. |
| FR-PU-022 | P0 | PR SPK: jenis SPK pada Purchase Request dengan lampiran wajib RAB, BOQ, dan Gambar Kerja/DED; SPH opsional bila cabang merekomendasikan vendor; disetujui PM. | Given PR SPK tanpa DED, when diajukan, then ditolak OPS-VAL-039. |
| FR-PU-023 | P0 | VENDOR_VERIFICATION untuk vendor jasa: form verifikasi + surat pernyataan, dokumen NIB, NPWP, akta PT, KTP direktur (KK bila diminta), foto kunjungan kantor, tanggal dan petugas kunjungan, hasil Lolos/Ditolak. SPK hanya untuk vendor Lolos. Verifikasi wajib offline. | Given vendor belum Lolos, when SPK dibuat, then ditolak OPS-VAL-043. |
| FR-PU-024 | P0 | SERVICE_CONTRACT (SPK, **Usulan pemodelan**) dari template: input daerah, nilai, vendor, lingkup (per unit atau per pekerjaan), dan termin. Pasal mutlak terkunci; pasal fleksibel (termin, jumlah minimal pekerja) dapat diubah pemegang `spk.clause_override`. Persetujuan **Kepala Procurement + Bu Meta**, ditambah **Pak Gun (Dirut)** bila nilai **≥** CFG-PU07; OPS-SOD-10 berlaku. | Given SPK Rp 49.999.999, when Kepala Procurement dan Bu Meta menyetujui, then status Menunggu Tanda Tangan; Given SPK Rp 50.000.000, then tetap Menunggu Persetujuan sampai Pak Gun menyetujui; Given pengguna mengubah pasal mutlak, then ditolak. |
| FR-PU-025 | P0 | Tanda tangan basah SPK (Pihak 1, Pihak 2, DBO, PM, Pak Gun/Bu Meta): scan SPK bertanda tangan wajib diunggah sebelum status SPK menjadi Aktif; dokumen fisik tetap diarsipkan. | Given SPK disetujui tanpa scan, when diaktifkan, then ditolak OPS-VAL-036. |
| FR-PU-026 | P0 | Termin SPK berdasarkan persentase progres atau periode opname (misalnya 2 minggu), dengan atau tanpa DP. PROGRESS_OPNAME berisi persentase progres, foto, serta tanda tangan QC dan PM. Tagihan termin kumulatif tidak boleh melebihi progres kumulatif × nilai SPK (termasuk addendum). | Given SPK Rp 100.000.000, progres kumulatif 30%, dan termin terbayar Rp 20.000.000, when tagihan Rp 15.000.000 diajukan, then ditolak OPS-VAL-044 (maksimal Rp 10.000.000). |
| FR-PU-027 | P0 | Addendum SPK untuk pekerjaan tambah/kurang: merujuk SPK asal, mengubah nilai dan lingkup, disetujui dengan tingkat sesuai nilai SPK setelah addendum. Setelah aktif, addendum menjadi dasar termin. | Given SPK Rp 45.000.000 ditambah Rp 10.000.000, then addendum memerlukan persetujuan Pak Gun (nilai baru Rp 55.000.000). |
| FR-PU-028 | P0 | BAST menutup SPK (status Completed) setelah progres 100%; BAST ditandatangani para pihak dan scan-nya diunggah. | Given progres 100% dan scan BAST diunggah, then SPK Completed dan tidak dapat ditagih melebihi nilai. |
| FR-PU-029 | P1 | Laporan SPK per project/vendor: nilai, addendum, progres, termin dibayar, dan sisa. | Given 3 SPK di project X, when laporan dibuka, then sisa nilai per SPK tampil. |
| FR-PU-030 | P1 | Pengecekan anggaran RAB pada Purchase Request, PO, dan SPK terhadap sisa RAB project: **peringatan saja, tidak memblokir** (diputuskan 16 Des 2026, DOC-25 TA-12). Pemilik kontrol Finance/Accounting; level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka diimpor dari RAB tim proyek (diputuskan 17 Des 2026, DOC-25 K21). | Given sisa RAB item Rp 5.000.000 dan PO Rp 7.000.000, when PO diajukan, then muncul peringatan melebihi RAB dan PO tetap dapat diajukan. |
| FR-PU-031 | P0 | Pengeluaran non-PO (16 Des 2026, DOC-25 §5 B6): reimburse, petty cash, dan pembayaran recurring/berbasis kontrak (mis. sewa PT) memakai **satu kategori dokumen** (Belanja Langsung + Voucher Pengeluaran), termasuk pembayaran rutin (listrik, air, internet, sewa, setoran pajak, BPJS). Untuk setoran pajak/BPJS, akun default jenis biaya adalah akun utang pajak/BPJS (bukan beban) dan bukti wajibnya kode billing/NTPN atau tagihan BPJS. Jenisnya dibedakan oleh **Jenis Biaya** (usulan master: nama, akun beban default, bukti wajib, penanda berbasis kontrak). Akun kredit mengikuti cara bayar: tunai 1111, transfer 1112.nn, uang pribadi 2160. Jenis biaya berbasis kontrak wajib nomor kontrak dan periode (OPS-VAL-046). Tanpa batas nominal pengunci; peringatan di atas estimasi CFG-PU13 (OPS-VAL-045). Master kontrak (vendor, nominal, periode, jatuh tempo) = P1/P2. Penyetuju (diubah 16 Des 2026, DOC-25 K4): staf pengaju → SPV → DBO (scope BU/project, D-ORG-19) → verifikasi Accounting → otorisasi Finance → Payment Entry; standar sementara mengikuti alur departemen lain; pengajuan HO: staf → SPV → Manager departemen (DOC-25 K7). Voucher Pengeluaran penggantiannya dibuat Finance, termasuk Finance cabang (`FINANCE_OFFICER`, DOC-25 K3). Sewa dibayar di muka beberapa periode: D 1170 (usulan), diamortisasi bulanan otomatis (DOC-25 K2). | Given sewa kantor Jan 2027 Rp 15.000.000 dengan jenis biaya "Sewa" (berbasis kontrak), when diajukan dengan nomor kontrak dan periode Jan 2027, then tidak diblokir nominal, muncul peringatan estimasi, dan pengajuan kedua untuk kontrak + periode yang sama ditolak (OPS-VAL-046). |

### 6.4 Warehouse/Stock (FR-ST)

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-ST-001 | P0 | WAREHOUSE berbentuk pohon milik satu PT, bertipe (WAREHOUSE_TYPE), dengan akun persediaan dan project default/diizinkan (MD-080, MD-086); stok hanya di node daun. | Given gudang grup `C1A-SEMUA`, when dipilih di dokumen, then ditolak OPS-VAL-005. |
| FR-ST-002 | P0 | Setiap mutasi menghasilkan STOCK_LEDGER_ENTRY append-only (item, gudang, project, batch, qty, rate masuk/keluar, nilai, saldo qty dan nilai setelah transaksi, dokumen sumber) dan memperbarui STOCK_BALANCE secara atomik. | Given DN 60 BTL di-submit, when kartu stok dibuka, then ada satu baris −60 dengan saldo setelah transaksi; when DN dibatalkan, then ada baris pembalik +60, baris asal tidak dihapus. |
| FR-ST-003 | P0 | STOCK_ENTRY Penerimaan Lain (Material Receipt) dengan alasan dan akun lawan dari STOCK_ENTRY_TYPE. | Given barang hibah 10 PCS @ Rp 20.000, when di-submit, then D 1150 / K akun lawan jenis mutasi Rp 200.000. |
| FR-ST-004 | P0 | Stock Entry Pemakaian (Material Issue) untuk operasional: akun beban dari Item Default/Stock Entry Type, project dari header, nilai rate rata-rata bergerak (setara Pemakaian Barang GFC). | Given 5 BTL pembersih @ Rp 12.000 dipakai di Project A1 (GYM), when di-submit, then D 5210 / K 1150 Rp 60.000 project A1. |
| FR-ST-005 | P0 | Transfer intra-PT dalam project yang sama: hanya buku stok; jurnal dibentuk hanya bila akun persediaan gudang asal dan tujuan berbeda. | Given transfer 20 BTL `C1A-UTAMA` → `C1A-KANTIN`, keduanya akun 1150 dan project C1, when di-submit, then dua SLE dan tidak ada voucher. |
| FR-ST-006 | P0 | Transfer intra-PT beda project (termasuk **transfer project dalam gudang yang sama**, karena saldo dipisah per project, BR-OPS-004) memakai 1190 agar seimbang per project (BR-017). | Given transfer 20 BTL @ Rp 3.200 dari project C1 ke project C2 di gudang `C1A-UTAMA` PT C1a, when di-submit, then saldo kunci (MNM-0001, C1A-UTAMA, C1) berkurang 20 dan (MNM-0001, C1A-UTAMA, C2) bertambah 20; voucher: project C1 D 1190 / K 1150 Rp 64.000; project C2 D 1150 / K 1190 Rp 64.000. |
| FR-ST-007 | P1 | Transfer antar-PT berpasangan (D-OPS-09): Stock Entry Type "Transfer antar-PT" adalah pintasan UI yang membentuk pasangan Delivery Note di PT asal dan Purchase Receipt di PT tujuan dalam satu transaksi (QD-OPS-04, DOC-20 DR-OPS-023), senilai harga pokok, jurnal 1130/2140 lewat FD-30, diposting otomatis tanpa persetujuan PT tujuan (D-ORG-18); pembatalan membalik keduanya. | Given 10 PCS @ Rp 50.000 dari `C1A-UTAMA` (PT C1a, project C1) ke `C1B-UTAMA` (PT C1b, project C1), when di-submit, then PT C1a D 1130 (PT lawan C1b) / K 1150 Rp 500.000 dan PT C1b D 1150 / K 2140 (PT lawan C1a) Rp 500.000, kedua dokumen bertaut. |
| FR-ST-008 | P2 | Transfer dua langkah lewat gudang transit (kirim, lalu terima) untuk jarak jauh. | Given kirim ke transit, when belum diterima, then stok tampil di gudang transit PT asal. |
| FR-ST-009 | P0 | STOCK_RECONCILIATION (opname): snapshot qty sistem, input qty hitung, selisih qty/nilai, alasan (STOCK_ADJUSTMENT_REASON) wajib bila ada selisih, persetujuan `stock_reconciliation.approve` oleh selain penghitung (OPS-SOD-05). **Diputuskan 16 Des 2026:** penghitung = petugas gudang, verifikasi hitung = kepala gudang (tanpa posting), penyetuju dan posting = **Manager Accounting**; role `ACCOUNTING_MANAGER` (`stock_reconciliation.approve`), verifikasi kepala gudang `stock_reconciliation.verify` (DOC-25 TA-07b, DOC-24 WFT-07). | Given sistem 100, hitung 97 @ Rp 3.200, when disetujui, then D 5230 / K 1150 Rp 9.600 dengan alasan "Hilang". |
| FR-ST-010 | P1 | Pembekuan gudang selama opname (CFG-ST05), lembar hitung (cetak/ekspor), hitung buta (qty sistem disembunyikan dari penghitung). | Given gudang `A1-UTAMA` dibekukan, when DN ke gudang itu di-submit, then ditolak OPS-VAL-032. |
| FR-ST-011 | P0 | Pencegahan stok negatif (CFG-ST02 = Tidak) pada tanggal posting dan pada setiap tanggal sesudahnya (transaksi mundur tanggal tidak boleh membuat saldo masa depan negatif). | Given saldo 10 pada 5 Des dan DN 8 pada 6 Des, when Stock Entry pemakaian 5 bertanggal 4 Des, then ditolak OPS-VAL-017 karena saldo 6 Des menjadi −3. |
| FR-ST-012 | P1 | Batch dan kedaluwarsa (BATCH, MD-070): wajib untuk barang ber-batch; peringatan/blokir kedaluwarsa (CFG-ST06). | Given barang ber-batch, when PR tanpa nomor batch, then ditolak OPS-VAL-030. |
| FR-ST-013 | P1 | Pesan ulang otomatis (ITEM_REORDER) membentuk MR Draft per gudang (§5.7). | Given titik pesan ulang 50 dan proyeksi 40, when job harian berjalan, then MR Draft dengan qty pesan ulang dibuat sekali saja. |
| FR-ST-014 | P1 | Gudang barang pinjaman (handuk, kunci loker) sebagai gudang khusus; pemakaian/kerusakan lewat Stock Entry. | Given 5 handuk rusak di `A1-PINJAMAN`, when Stock Entry Pemakaian alasan "Rusak", then stok berkurang dan beban tercatat. |
| FR-ST-015 | P2 | Nomor seri (SERIAL_NO) untuk barang bernilai: qty per serial = 1, status dan lokasi terkini. | Given serial `TRD-001` sudah terkirim, when dikirim lagi, then ditolak OPS-VAL-030. |

### 6.5 Inventory (FR-IN)

| ID | Prioritas | Kebutuhan | Kriteria penerimaan |
|---|---|---|---|
| FR-IN-001 | P0 | Valuasi rata-rata bergerak per kunci valuasi (BR-OPS-004): rate baru = (nilai lama + nilai masuk) / (qty lama + qty masuk); pengeluaran memakai rate berjalan. | Given saldo 100 @ Rp 3.000, when masuk 50 @ Rp 3.600, then rate menjadi Rp 3.200 dan DN 60 bernilai Rp 192.000. |
| FR-IN-002 | P1 | FIFO per barang (D-OPS-04) memakai STOCK_VALUATION_LAYER; metode dikunci setelah transaksi pertama (OPS-VAL-003). | Given layer 100 @ 3.000 dan 50 @ 3.600, when keluar 120, then HPP = 100 × 3.000 + 20 × 3.600 = Rp 372.000. |
| FR-IN-003 | P0 | HPP dibentuk saat DN (atau SI update stok) pada rate valuasi; nilai HPP tersimpan di DELIVERY_NOTE_ITEM dan SLE untuk laba kotor. | Given DN 60 BTL rate Rp 3.200, when SI dibuat, then laporan laba kotor baris itu = pendapatan − Rp 192.000. |
| FR-IN-004 | P0 | Persediaan perpetual: setiap SLE bernilai membentuk jurnal lewat FD-17 dalam transaksi DB yang sama; bila Accounting menolak, dokumen tetap Draft dan pesan ACC-VAL ditampilkan (OPS-VAL-037). | Given periode Desember PT C1a ditutup, when DN bertanggal 5 Des di-submit, then ditolak dengan ACC-VAL-003 dan tidak ada SLE tersimpan. |
| FR-IN-005 | P0 | Penentuan akun persediaan bertingkat: gudang → Item Group default (PT) → default PT; akun HPP/beban dari Item Default → Item Group → default PT. | Given gudang `C1A-UTAMA` tanpa akun dan default PT 1150, when PR, then akun persediaan 1150; Given tidak ada akun di semua tingkat, then ditolak OPS-VAL-033. |
| FR-IN-006 | P0 | Repost untuk transaksi mundur tanggal: valuasi SLE setelah tanggal tersebut dihitung ulang secara asinkron; selisih nilai dokumen terdampak dibukukan sebagai jurnal penyesuaian baru (GL append-only), tidak melewati periode tertutup. | Given PR bertanggal 3 Des disisipkan setelah DN 5 Des, when repost selesai, then rate DN berubah, jurnal penyesuaian D/K 5120 dan 1150 sebesar selisih diposting dengan rujukan DN, dan status repost "Selesai". |
| FR-IN-007 | P1 | Selisih harga PI vs PR (dalam toleransi CFG-PU06): menyesuaikan nilai persediaan bila barang masih ada, sisanya ke 5120 (pola ERPNext; OQ-OPS-16 ditutup 7 Des 2026). | Given PR 60 @ 50.000, PI @ 50.500, sisa stok 20, when PI diposting, then 1150 naik Rp 10.000 dan 5120 Rp 20.000. |
| FR-IN-008 | P0 | Rekonsiliasi nilai persediaan vs GL per PT, akun, dan project; selisih ditandai dan menjadi item checklist tutup buku. | Given semua dokumen POSTED, when laporan dijalankan per 31 Des, then nilai STOCK_LEDGER_ENTRY = saldo GL 1150 per project; selisih ≠ 0 ditandai merah. |
| FR-IN-009 | P0 | Kartu stok (Stock Ledger) dan saldo stok per gudang/PT/project/item dengan drill-down ke dokumen sumber dan voucher. | Given filter PT C1a, project C1, `MNM-0001`, when dibuka, then tampil saldo awal, mutasi, dan saldo akhir yang sama dengan STOCK_BALANCE. |
| FR-IN-010 | P1 | Laba kotor per barang, pelanggan, project, dan PT (pendapatan SI − HPP DN, setelah retur). | Given SI 60 BTL @ 5.000 dan HPP 192.000, then laba kotor Rp 108.000 (36%). |
| FR-IN-011 | P1 | Umur stok dan barang lambat bergerak berdasarkan tanggal masuk (layer/batch). | Given barang masuk 200 hari lalu tanpa keluar, then tampil di kelompok > 180 hari. |
| FR-IN-012 | P0 | Presisi: qty mengikuti UOM (`must_be_whole_number`), nilai decimal(24,6), pembulatan lewat library bersama (aturan emas no. 4–5). | Given UOM PCS bilangan bulat, when qty 1,5 PCS, then ditolak OPS-VAL-016. |

---

## 7. Aturan bisnis

| ID | Aturan |
|---|---|
| BR-OPS-001 | **Satu dokumen satu PT** (D-OPS-08). Dokumen turunan (DN dari SO, PR dari PO, SI dari DN, dst.) wajib ber-PT sama dengan dokumen asal. |
| BR-OPS-002 | Project di header wajib dan ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Dokumen turunan mewarisi project dokumen asal; penggantian project hanya bila parameter mengizinkan dan jurnal tetap seimbang per project (FD-33 R-33.1). |
| BR-OPS-003 | Gudang, rekening, dan akun di satu dokumen milik PT dokumen (OPS-VAL-007); project dokumen harus termasuk project yang diizinkan gudang (MD-086). |
| BR-OPS-004 | **Ditetapkan (7 Des 2026):** kunci saldo dan valuasi stok = **item + gudang + project**; batch/serial dilacak sebagai rincian di dalam kunci itu (bukan bagian kunci valuasi). STOCK_BALANCE, STOCK_LEDGER_ENTRY, dan STOCK_VALUATION_LAYER memakai kunci `(item_id, warehouse_id, project_id)` (DOC-20 D-OPS-DM-12); rata-rata bergerak dihitung per kombinasi itu. Perpindahan antar-project dalam gudang yang sama = Stock Entry transfer project dengan 1190 (FR-ST-006). Tujuannya agar saldo 1150 per project tidak negatif dan sama dengan buku stok (OQ-OPS-13 ditutup). |
| BR-OPS-005 | Valuasi default rata-rata bergerak (CFG-ST01); FIFO per barang bila dipilih sebelum transaksi pertama. |
| BR-OPS-006 | HPP diakui saat barang keluar (DN atau SI update stok), bukan saat faktur. |
| BR-OPS-007 | Stok tidak boleh negatif pada tanggal mana pun bila CFG-ST02 = Tidak. |
| BR-OPS-008 | Qty terima ≤ qty PO − diterima + toleransi CFG-PU04; qty kirim ≤ qty SO − dikirim + toleransi CFG-SL06. |
| BR-OPS-009 | Qty tagih PI barang STOCK ≤ qty diterima − ditagih; rate PI dalam toleransi CFG-PU06 terhadap PO/PR. |
| BR-OPS-010 | Harga jual di bawah price list atau diskon di atas batas butuh persetujuan `price.override` (CFG-SL04). |
| BR-OPS-011 | Buku stok dan jurnal GL dibentuk dalam **satu transaksi DB**; tidak ada SLE tanpa voucher atau voucher tanpa SLE untuk mutasi bernilai. |
| BR-OPS-012 | **Ditetapkan (7 Des 2026):** dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09 (persetujuan sudah terjadi di dokumen); Payment Entry tetap mengikuti aturan approval tipe voucher. |
| BR-OPS-013 | **Pembatalan tidak menghapus.** Pembatalan dokumen yang sudah disetujui diajukan pembuat dengan alasan, lalu disetujui penyetuju terakhir dokumen itu (17 Des 2026, OQ-WF-07 ditutup, DOC-25 K9); dokumen tanpa penyetuju (Delivery Note, Purchase Receipt): atasan modulnya, mis. Kepala Gudang (**Usulan**). Cancel membuat SLE pembalik dan jurnal reversal (FD-11) tertaut ke dokumen asal; hanya boleh bila periode terbuka dan tidak ada dokumen turunan aktif. Bila periode asal tertutup, koreksi lewat retur/penyesuaian di periode berjalan. |
| BR-OPS-014 | Arah penerimaan per `item_kind`: STOCK → D 1150 / K 2150; FIXED_ASSET ≥ CFG-ST04 per unit → D 1210 / K 2155; FIXED_ASSET < CFG-ST04 dan NON_STOCK → akun beban Item Default (dengan K 2150 bila CFG-PU08 = Ya). |
| BR-OPS-015 | PR mengkredit 2150 (stok/non-stok) atau 2155 (aset tetap); PI barang yang sudah diterima mendebit akun penampung yang sama (D-OPS-06). Saldo 2150/2155 per PO = nilai diterima belum ditagih. |
| BR-OPS-016 | Pembelian barang/material (STOCK/FIXED_ASSET) > CFG-PU02 wajib PO; PO > CFG-PU02 wajib MR bila CFG-PU01 = Ya; belanja langsung barang/material hanya ≤ CFG-PU02. Pengeluaran non-PO jenis biaya (reimburse, petty cash, recurring/kontrak) tidak dibatasi nominal (16 Des 2026, DOC-25 §5 B6). |
| BR-OPS-017 | Foto bukti wajib untuk PR, PI (faktur), dan belanja langsung (nota) — praktik GFC. |
| BR-OPS-018 | Transfer beda project dalam satu PT memakai 1190 Rekening antar-project; saldo 1190 nol di tingkat PT. |
| BR-OPS-019 | Transfer antar-PT berpasangan DN ↔ PR dengan 1130/2140 senilai harga pokok (D-OPS-09, OQ-OPS-04), dibuat, diposting otomatis tanpa approval PT tujuan (D-ORG-18, OQ-OPS-18), dan dibatalkan bersama (aturan emas no. 14). |
| BR-OPS-020 | Opname dan penyesuaian membukukan selisih ke 5230 (atau akun dari STOCK_ADJUSTMENT_REASON). |
| BR-OPS-021 | Transaksi stok bertanggal masa depan ditolak; mundur lebih dari CFG-ST07 hari butuh `stock.backdate`; transaksi mundur memicu repost. |
| BR-OPS-022 | Repost tidak mengubah GL lama; selisih dibukukan sebagai jurnal penyesuaian baru. Repost yang mengenai periode tertutup dihentikan dan dilaporkan ke Controller. |
| BR-OPS-023 | Retur merujuk dokumen asal; qty retur ≤ qty asal − retur sebelumnya; nilai retur memakai rate dokumen asal. |
| BR-OPS-024 | Uang muka pelanggan ke 2120, uang muka kontraktor (SPK) ke 1161; keduanya dialokasikan ke faktur, bukan dihapus. Urutan bayar dan barang. **Pembelian (15 Des 2026):** hanya termin CBD yang dibayar sebelum barang dikirim; COD dan TOP menunggu barang datang; PO material tidak memakai DP. **Penjualan (17 Des 2026, DOC-25 K22):** barang boleh dikirim sebelum maupun sesudah pembayaran. Uang yang diterima sebelum barang dikirim, sebagian atau penuh, adalah uang muka; faktur terbit setelah barang dikirim. Pembayaran setelah faktur terbit (dan pembayaran CBD ke vendor) dicatat langsung ke piutang 1120 atau utang 2110. |
| BR-OPS-025 | Pemasok `on_hold` tidak dapat menerima PO dan/atau pembayaran sesuai `hold_type`. |
| BR-OPS-026 | Status dokumen: `docstatus` Draft / Submitted / Cancelled; status turunan dihitung sistem (tabel di bawah). |
| BR-OPS-027 | Nomor dokumen dari seri per PT (NUMBERING_SERIES, DOC-19 §7). Waktu pengambilan diatur per seri: **saat disimpan** (`ON_SAVE`) untuk Quotation, SO, PO, dan MR; **saat submit** (`ON_POST`) untuk dokumen yang membentuk GL (QD-OPS-11, 7 Des 2026). |
| BR-OPS-028 | Saldo awal persediaan hanya lewat Stock Reconciliation Opening (D 1150 / K 3900); impor saldo awal GL (FD-13) tidak boleh berisi akun persediaan; saldo 3900 wajib nol setelah cut-over. |
| BR-OPS-029 | Payment Entry tidak mengubah status rekonsiliasi bank (FD-33 R-33.4). |
| BR-OPS-030 | Batas kredit dihitung per PT: piutang terbuka + nilai SO belum ditagih (CUSTOMER_CREDIT_LIMIT). |
| BR-OPS-031 | **Diputuskan 16 Des 2026 (DOC-25 TA-08, OQ-PRC-01 ditutup):** Voucher Pengeluaran adalah pengecualian BR-OPS-001. Satu voucher boleh memuat alokasi ke beberapa PT/sumber dana; jurnal tetap dibuat per PT. Saat diotorisasi, layanan domain memecah voucher per PT dari baris alokasi: PT pembayar (PT yang tertera di invoice/kontrak) mencatat seluruh utang/pembayaran ke vendor; porsi PT lain dipindahkan dengan pasangan jurnal antar-PT otomatis (FR-056, D-ORG-18): di PT pembayar D 1130 Piutang antar-PT (PT lawan) / K akun porsi, di PT lain D akun porsi / K 2140 Utang antar-PT (PT pembayar). Pelunasan antar-PT lewat Payment Entry antar-PT. Alokasi ke PT lain hanya untuk beban/jasa/non-stok; barang STOCK yang dipakai PT lain dipindah lewat transfer antar-PT (FR-ST-007), bukan jurnal (OPS-VAL-047, **Usulan**). |
| BR-OPS-032 | Tanda tangan atau nama penyetuju pada Form PO, Voucher Pengeluaran, dan SPK hanya dicetak bila langkah persetujuan yang sesuai sudah tercatat di modul workflow (15 Des 2026). |
| BR-OPS-033 | Ambang persetujuan memakai aturan **"di bawah ambang = tingkat bawah"**: nilai yang tepat sama dengan ambang naik ke tingkat berikutnya (CFG-PU07, CFG-PU10; 15 Des 2026). |

**Status turunan (BR-OPS-026)** mengikuti pola ERPNext:

| Dokumen | Status turunan |
|---|---|
| QUOTATION | Open, Ordered, Partially Ordered, Lost, Expired, Cancelled |
| SALES_ORDER | Draft, Menunggu Persetujuan, To Deliver and Bill, To Deliver, To Bill, Completed, On Hold, Closed, Cancelled |
| DELIVERY_NOTE | Draft, To Bill, Completed, Return Issued, Closed, Cancelled |
| MATERIAL_REQUEST | Draft, Menunggu Persetujuan, Pending, Partially Ordered, Ordered, Transferred, Stopped, Cancelled |
| Status kirim PO (tracking cabang, FR-PU-016) | Di Vendor, Delivery, On-Site Sebagian, On-Site |
| SERVICE_CONTRACT (SPK, usulan) | Draft, Menunggu Persetujuan, Menunggu Tanda Tangan, Aktif, Completed (BAST), Terminated, Cancelled |
| DISBURSEMENT_VOUCHER (usulan) | Draft, Menunggu Diketahui, Menunggu Verifikasi, Menunggu Otorisasi, Diotorisasi, Dibayar Sebagian, Dibayar, Ditolak, Cancelled |
| PURCHASE_ORDER | Draft, Menunggu Persetujuan, To Receive and Bill, To Receive, To Bill, Completed, On Hold, Closed, Cancelled |
| PURCHASE_RECEIPT | Draft, To Bill, Completed, Return Issued, Cancelled |
| SALES_INVOICE / PURCHASE_INVOICE | Draft, Menunggu Verifikasi (PI), Unpaid, Overdue, Partly Paid, Paid, Return, Credit/Debit Note Issued, Cancelled |
| STOCK_ENTRY / STOCK_RECONCILIATION | Draft, Menunggu Persetujuan, Submitted, Cancelled |

### 7.1 Parameter tambahan (resmi sejak 7 Des 2026; disalin ke DOC-19 §3.6)

| Kode | Parameter | Default ditetapkan |
|---|---|---|
| CFG-SL06 | Toleransi lebih kirim terhadap SO | 0% |
| CFG-SL07 | Sales Invoice dengan update stok diizinkan (penjualan kounter) | Tidak (Ya untuk PT unit gym bila POS terintegrasi) |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | 0% |
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | **Diubah 15 Des 2026 (DOC-26):** berlaku untuk SPK, bukan PO. Rp 50.000.000: SPK **≥** nilai ini memerlukan persetujuan **tambahan** Pak Gun (Dirut) setelah Kepala Procurement dan Bu Meta; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033) |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres) | Ya, mengikuti GFC (OQ-OPS-15) |
| CFG-PU09 | Pembuat PO boleh men-submit PR untuk PO yang sama | Ya (OPS-SOD-08 nonaktif) |
| CFG-PU10 | Ambang persetujuan PO tingkat Kepala Procurement | Rp 5.000.000 (ditetapkan 11 Des 2026, ditegaskan 15 Des 2026): PO di bawah ambang selesai di SPV Procurement; PO ≥ ambang dilanjutkan ke Kepala Procurement. Ini tingkat tertinggi PO material |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | 3 (ditetapkan 15 Des 2026); pengecualian: material alam dari warga, atau alasan dari daftar yang disetujui Kepala Procurement (DOC-25 K15) |
| CFG-PU12 | Termin PO material yang diizinkan | CBD, COD, TOP (n hari); DP tidak diizinkan untuk PO material (15 Des 2026) |
| CFG-ST07 | Batas hari transaksi stok mundur tanggal tanpa `stock.backdate` | 7 hari (OQ-OPS-22) |
| CFG-ST08 | Ambang nilai selisih opname yang butuh persetujuan `APPROVER` tambahan | Wadah eskalasi di atas Manager Accounting (16 Des 2026); nilai diisi user, boleh kosong (DOC-25 K17) |

---

## 8. Matriks integrasi GL (perpetual)

Semua jurnal dikirim lewat kontrak **FD-17** (in-process dalam monolith dengan kontrak sama): `source_system` = modul, `source_document_type/id` = dokumen, `idempotency_key` = `<document_type>:<document_id>:<EVENT>:<posting_version>` (mis. `DELIVERY_NOTE:<uuid>:SUBMIT:1`; `document_id` = uuid, bukan nomor; disatukan 17 Des 2026 dengan DOC-20 DR-OPS-020), status INTEGRATION_MESSAGE, `dimensions.project` di setiap baris. Pratinjau jurnal di dokumen identik dengan hasil posting (koreksi K-06). Voucher dokumen operasional diposting otomatis tanpa approval FD-09, kecuali Payment Entry (BR-OPS-012). Akun mengikuti COA usulan DOC-19 §6 (menunggu workshop COA): kas kecil **1111** (di bawah 1110), utang penggantian karyawan **2160**, aset diterima belum ditagih **2155**, saldo awal sementara **3900**, selisih pembulatan **5240** (OQ-OPS-17 ditutup). Selisih pembulatan yang timbul saat membentuk voucher (mis. pembagian nilai per baris atau per project) dibukukan ke 5240 akun round-off Company pada project header, lewat library pembulatan bersama.

| Dokumen | Kapan | Jurnal | Project | Catatan |
|---|---|---|---|---|
| Sales Invoice barang/jasa (Accounting) | Submit | D 1120 · K 4130 (barang) / 4110 (jasa) · K 2130 | Header SI | FD-33; akun pendapatan dari Item Default |
| Delivery Note | Submit | D 5120 · K 1150 (rate valuasi) | Header DN | HPP saat kirim (BR-OPS-006) |
| SI dengan update stok (P1) | Submit | Gabungan dua baris di atas dalam satu voucher | Header SI | CFG-SL07 |
| Payment Entry terima | Diposting Accounting (`voucher.post`) setelah persetujuan FD-09 (FDD-01) | D 1112.nn · K 1120 | Header PE (dari SI) | Rekening milik PT dan terdaftar untuk project (ACC-VAL-035) |
| Uang muka pelanggan / alokasi | Posting PE / submit SI | D 1112.nn · K 2120 (dan K 2130 bila PT PKP); saat alokasi D 2120 (dan D 2130) · K 1120 | Header | FR-SL-006 |
| Purchase Receipt barang STOCK | Submit | D 1150 · K 2150 | Header PR | D-OPS-06 |
| PR barang FIXED_ASSET ≥ CFG-ST04 | Submit | D 1210 · K 2155 | Header PR | Daftar aset dari PR, register aset P2 (OQ-OPS-19) |
| PR NON_STOCK / aset < ambang (CFG-PU08 = Ya) | Submit | D beban (5210/5110) · K 2150 | Header PR | Bila CFG-PU08 = Tidak, tidak ada jurnal di PR |
| Purchase Invoice atas PR | Submit (setelah verifikasi) | D 2150 (stok/non-stok) atau D 2155 (aset) · D 1140 · K 2110; selisih harga D/K 1150 atau 5120 (aset: D/K 1210) | Header PI | FR-IN-007 |
| PI non-stok tanpa PR | Submit | D 5210/5110 · D 1140 · K 2110 | Header PI | CFG-PU08 = Tidak |
| PI Belanja Langsung | Setelah disetujui | D 1150 (stok) / beban (non-stok) · D 1140 bila ada faktur pajak · K 1111 Kas kecil (sumber kas kecil) atau K 2160 Utang penggantian karyawan (uang pribadi) | Header PI | FR-PU-012; buku stok dibentuk bersamaan |
| Payment Entry penggantian karyawan | Diposting Accounting setelah disetujui dan uang ditransfer | D 2160 · K 1112.nn | Header PE (dari PI) | Approval mengikuti FD-09 (BR-OPS-012) |
| Payment Entry bayar | Diposting Accounting setelah disetujui dan uang ditransfer (FDD-01, SOP-34) | D 2110 · K 1112.nn | Header PE (dari PI) | FD-33; peringatan saldo project ACC-WARN-001 |
| Uang muka kontraktor (SPK) / alokasi | Posting PE / submit PI termin | D 1161 · K 1112.nn; saat alokasi D 2110 · K 1161 | Header | FR-PU-007 |
| Retur penjualan: DN retur | Submit | D 1150 · K 5120 (rate DN asal) | Project DN asal | |
| Retur penjualan: SI retur | Submit | D 4130 · D 2130 · K 1120 | Project SI asal | Credit note |
| Retur pembelian: PR retur | Submit | D 2150 · K 1150 (rate PR asal) | Project PR asal | |
| Retur pembelian: PI retur | Submit | D 2110 · K 2150 · K 1140 | Project PI asal | Debit note |
| Stock Entry penerimaan lain | Submit | D 1150 · K akun lawan Stock Entry Type (default 5230 dengan alasan, OQ-OPS-21 ditutup) | Header | |
| Stock Entry pemakaian | Submit | D beban (Item Default; 5210 operasional / 5110 proyek) · K 1150 | Header | Setara pemakaian GFC |
| Transfer intra-PT sama project | Submit | Tidak ada, kecuali akun persediaan gudang berbeda: D 1150 (tujuan) · K 1150 (asal) | Sama | |
| Transfer intra-PT beda project (termasuk transfer project dalam gudang yang sama) | Submit | Project asal: D 1190 · K 1150; project tujuan: D 1150 · K 1190 | Asal dan tujuan | Seimbang per project (BR-017, ACC-VAL-034); kunci stok berpindah antar-project (BR-OPS-004) |
| Transfer antar-PT (P1), pasangan DN ↔ PR | Submit | PT asal: D 1130 (PT lawan) · K 1150; PT tujuan: D 1150 · K 2140 (PT lawan) | Project masing-masing PT | FD-30; dua voucher bertaut, satu transaksi, tanpa approval PT tujuan (D-ORG-18) |
| Stock Reconciliation (opname) | Disetujui | Lebih: D 1150 · K 5230; kurang: D 5230 · K 1150 | Header | Akun alasan bila diatur |
| Stock Reconciliation Opening | Disetujui | D 1150 · K 3900 Saldo awal sementara (FD-13 R-13.3) | Header | BR-OPS-028; 3900 wajib nol setelah cut-over |
| Selisih pembulatan voucher | Saat posting dokumen mana pun | D/K 5240 Selisih pembulatan sebesar selisih | Header | Akun round-off Company |
| Repost valuasi | Selesai repost | D/K 5120, beban, atau 5230 · K/D 1150 sebesar selisih | Project dokumen terdampak | Jurnal penyesuaian baru (BR-OPS-022) |
| Pembatalan dokumen apa pun | Cancel | Reversal penuh voucher asal (FD-11), `idempotency_key` event CANCEL | Sama dengan asal | BR-OPS-013 |

Dokumen tanpa nilai GL (Quotation, SO, MR, SQ, PO) tidak mengirim jurnal.

---

## 9. Validasi lanjutan

Melanjutkan OPS-VAL-001–014 (DOC-19 §5). Pelanggaran SoD memakai **ACC-VAL-013** seperti modul Accounting; kegagalan di sisi GL meneruskan kode ACC-VAL aslinya.

| Kode | Aturan | Pemicu |
|---|---|---|
| OPS-VAL-015 | Header wajib PT dan project; project ditugaskan ke PT pada tanggal dokumen (padanan ACC-VAL-033) | Simpan, submit semua dokumen |
| OPS-VAL-016 | Qty > 0, rate ≥ 0; UOM punya konversi ke UOM stok; qty bilangan bulat bila UOM `must_be_whole_number` | Simpan dokumen |
| OPS-VAL-017 | Stok tidak cukup: qty keluar melebihi saldo kunci valuasi pada tanggal posting atau membuat saldo tanggal sesudahnya negatif (CFG-ST02) | Submit DN, SI update stok, Stock Entry, retur beli |
| OPS-VAL-018 | Qty kirim melebihi sisa SO + CFG-SL06 | Submit DN |
| OPS-VAL-019 | Qty terima melebihi sisa PO + CFG-PU04 | Submit PR |
| OPS-VAL-020 | Qty tagih melebihi qty diterima belum ditagih, atau rate di luar toleransi CFG-PU06 | Verifikasi/submit PI |
| OPS-VAL-021 | Harga di bawah price list / diskon di atas batas tanpa persetujuan `price.override` | Submit SO, SI |
| OPS-VAL-022 | Batas kredit pelanggan di PT terlampaui (blokir bila CFG-SL03 = Blokir, peringatan bila tidak) | Submit SO (atau SI bila cek dialihkan) |
| OPS-VAL-023 | Pembelian barang/material (STOCK/FIXED_ASSET) > CFG-PU02 tanpa PO, termasuk lewat Belanja Langsung | Submit PI |
| OPS-VAL-024 | PO > CFG-PU02 tanpa MR disetujui (CFG-PU01) | Submit PO |
| OPS-VAL-025 | Dokumen pendahulu wajib tidak ada: SI barang stok tanpa DN (CFG-SL02), juga bila pelanggan sudah membayar; PI barang stok tanpa PR (CFG-PU03) kecuali PO bertermin CBD, DN tanpa SO (CFG-SL01) | Submit SI, PI, DN |
| OPS-VAL-026 | Dokumen tidak dapat dibatalkan karena ada dokumen turunan aktif | Cancel |
| OPS-VAL-027 | Dokumen Submitted/Cancelled tidak dapat diubah; gunakan Cancel + Amend atau dokumen retur | Edit |
| OPS-VAL-028 | Gudang bukan node daun, nonaktif, atau project dokumen tidak diizinkan di gudang (MD-086) | Simpan, submit |
| OPS-VAL-029 | Transfer tidak sah: gudang **dan** project asal = tujuan (gudang sama boleh bila project berbeda, FR-ST-006); transfer intra-PT dengan gudang PT lain; transfer antar-PT dengan gudang tujuan bukan milik PT tujuan atau project tidak ditugaskan ke PT tujuan | Submit Stock Entry |
| OPS-VAL-030 | Batch/serial wajib kosong, tidak dikenal, sudah terpakai, atau kedaluwarsa (blokir bila CFG-ST06) | Submit dokumen stok |
| OPS-VAL-031 | Tanggal posting stok di masa depan, atau mundur lebih dari CFG-ST07 hari tanpa `stock.backdate` | Submit dokumen stok |
| OPS-VAL-032 | Opname: alasan selisih wajib; gudang sedang dibekukan menolak transaksi lain; qty hitung ≥ 0 | Submit opname, dokumen stok lain |
| OPS-VAL-033 | Akun persediaan, HPP, beban, pendapatan, atau penampung tidak ditemukan di semua tingkat default | Submit |
| OPS-VAL-034 | Retur tanpa rujukan dokumen asal, atau qty retur melebihi qty asal − retur sebelumnya | Submit retur |
| OPS-VAL-035 | Pemasok `on_hold` untuk PO atau pembayaran | Submit PO, PE |
| OPS-VAL-036 | Lampiran wajib tidak ada (foto bukti PR, foto faktur PI, foto nota belanja langsung) | Submit PR, PI |
| OPS-VAL-039 | PR SPK tanpa lampiran wajib (RAB, BOQ, DED) | Ajukan PR SPK |
| OPS-VAL-040 | PO/SPK ke pemasok belum terdaftar dengan penawaran kurang dari CFG-PU11 tanpa pengecualian yang disetujui | Submit PO, SPK |
| OPS-VAL-041 | Payment Terms ber-DP pada PO material | Submit PO |
| OPS-VAL-042 | Lampiran wajib Voucher Pengeluaran tidak ada, atau jumlah alokasi tidak sama dengan total | Ajukan Voucher Pengeluaran |
| OPS-VAL-043 | SPK untuk vendor jasa yang belum Lolos verifikasi | Submit SPK |
| OPS-VAL-044 | Tagihan termin SPK melebihi progres kumulatif × nilai SPK (termasuk addendum) | Ajukan Voucher Pengeluaran SPK |
| OPS-VAL-045 | **Peringatan, bukan blokir:** total pengeluaran non-PO melebihi estimasi CFG-PU13; alasan wajib diisi (16 Des 2026) | Ajukan Belanja Langsung / pengeluaran non-PO |
| OPS-VAL-046 | Jenis biaya berbasis kontrak tanpa nomor kontrak dan periode, atau kontrak + periode yang sama sudah pernah dibayar (16 Des 2026). Selama Master Kontrak di luar go-live (DOC-25 K1), nomor kontrak dan periode berupa field teks dan cek ganda memakai kombinasi jenis biaya + nomor kontrak + periode | Ajukan pengeluaran non-PO |
| OPS-VAL-047 | Baris alokasi Voucher Pengeluaran ke PT selain PT pembayar untuk item STOCK (barang persediaan harus dipindah lewat transfer antar-PT) — **Usulan** 16 Des 2026 | Ajukan Voucher Pengeluaran |
| OPS-VAL-037 | Posting GL ditolak Accounting; dokumen tetap Draft, kode ACC-VAL asal ditampilkan | Submit, cancel |
| OPS-VAL-038 | Alokasi Payment Entry melebihi outstanding faktur atau sisa uang muka | Submit PE |

---

## 10. Persetujuan dan SoD

### 10.1 Aturan SoD operasional

| ID | Aturan | Penegakan | Referensi |
|---|---|---|---|
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup, DOC-23):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju; langkah persetujuan berikutnya tetap berjalan. | Blokir, ACC-VAL-013 | FR-PU-002 |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama | Blokir, ACC-VAL-013 | FR-PU-006 |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama (setara pemeriksa ≠ pembuat GFC) | Blokir, ACC-VAL-013 | FR-PU-010 |
| OPS-SOD-04 | Pembelanja (pembuat belanja langsung) tidak dapat menyetujuinya | Blokir, ACC-VAL-013 | FR-PU-012 |
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026) | Blokir, ACC-VAL-013 | FR-ST-009 |
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut | Blokir, ACC-VAL-013 | FR-SL-004 |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut | Blokir, ACC-VAL-013 | FR-SL-005 |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama, aktif bila CFG-PU09 = Tidak | Blokir, ACC-VAL-013 | FR-PU-008 |
| OPS-SOD-09 | Voucher Pengeluaran tidak dapat diajukan bila PO/SPK sumber belum approved di sistem; pembuat voucher, yang mengetahui, verifikator, dan pengotorisasi harus orang yang berbeda (15 Des 2026) | Blokir, ACC-VAL-013 | FR-PU-021, BR-OPS-032 |
| OPS-SOD-10 | Pembuat SPK tidak dapat menyetujui SPK yang sama; penandatangan Opname Progres (QC/PM) bukan staf procurement pembuat tagihan | Blokir, ACC-VAL-013 | FR-PU-024, FR-PU-026 |

Pembayaran mengikuti SOD-01/SOD-02 Accounting. SOD-05 dan SOD-06 FSD juga berlaku (service account dan sesi dukungan tidak dapat menyetujui dokumen operasional). Setiap persetujuan dan penolakan tercatat di modul workflow dan AUDIT_EVENT.

### 10.2 Siapa menyetujui apa

| Dokumen | Kapan perlu persetujuan | Penyetuju (permission) | Ambang | SoD |
|---|---|---|---|---|
| Purchase Request (MR), material dan SPK | Selalu | `material_request.approve` oleh PM (`PROJECT_MANAGER`) (15 Des 2026); departemen HO: `DEPT_SUPERVISOR` lalu `DEPT_MANAGER` (17 Des 2026) | — | OPS-SOD-01 |
| Purchase Order material | Selalu; tingkat 2 bila ≥ CFG-PU10 | `purchase_order.approve`; tingkat 1 SPV Procurement, tingkat 2 Kepala Procurement (15 Des 2026) | CFG-PU10 | OPS-SOD-02 |
| SPK dan Addendum | Selalu; tambahan Dirut bila ≥ CFG-PU07 | `spk.approve`: Kepala Procurement + Manager Finance (Bu Meta); tambahan Pak Gun (Dirut) bila ≥ Rp 50.000.000 | CFG-PU07 | OPS-SOD-10; DBO cukup tanda tangan di dokumen SPK, tidak menyetujui di sistem (**Usulan**, DOC-25 K10) |
| Opname Progres | Selalu | QC + PM (`progress_opname.submit`) | — | OPS-SOD-10 |
| Voucher Pengeluaran | Selalu | Diketahui Kepala Procurement (hanya sumber PO/SPK) → verifikasi ACCOUNTANT → otorisasi APPROVER (FD-09) | — | OPS-SOD-09 |
| Purchase Invoice | Selalu (verifikasi tiga arah) | `purchase_invoice.verify` (ACCOUNTANT) | — | OPS-SOD-03 |
| Belanja langsung | Selalu | `direct_purchase.approve`: barang oleh Kepala Procurement ("mengetahui"), jenis biaya oleh SPV lalu DBO (DOC-25 K4); penggantian lewat Voucher Pengeluaran | Barang/material ≤ CFG-PU02; jenis biaya tanpa batas (peringatan CFG-PU13) | OPS-SOD-04 |
| Uang muka pemasok | Selalu | Diperiksa ACCOUNTANT, disetujui sesuai aturan PE (FD-09) | — | SOD-01 |
| Sales Order harga khusus | Rate < price list / diskon > batas | `price.override` | CFG-SL04 | OPS-SOD-06 |
| Sales Order kredit | Batas kredit terlampaui | `credit_limit.override` | CFG-SL03 | OPS-SOD-07 |
| Stock Reconciliation | Selalu; tingkat tambahan bila selisih > CFG-ST08 | `stock_reconciliation.verify` (STOCK_MANAGER), lalu `stock_reconciliation.approve` (ACCOUNTING_MANAGER); tambahan APPROVER | CFG-ST08 | OPS-SOD-05 |
| Transfer antar-PT | Selalu | `stock_transfer.intercompany` di PT asal; tanpa persetujuan PT tujuan, pasangan diposting otomatis (OQ-OPS-18 ditutup, D-ORG-18) | — | — |
| Transaksi stok mundur tanggal | > CFG-ST07 hari | `stock.backdate` | CFG-ST07 | — |

---

## 11. Kebutuhan nonfungsional

| ID | Kategori | Kebutuhan | Verifikasi |
|---|---|---|---|
| NFR-OPS-01 | Konkurensi | Pembaruan saldo per kunci valuasi (item + gudang + project, BR-OPS-004; batch/serial hanya rincian) diserialkan dengan penguncian baris STOCK_BALANCE `SELECT … FOR UPDATE` per `(item_id, warehouse_id, project_id)`; dua pengeluaran bersamaan tidak boleh membuat stok negatif. | Uji 50 DN paralel atas saldo 10; tepat 10 unit keluar, sisanya ditolak OPS-VAL-017. |
| NFR-OPS-02 | Atomisitas | SLE, STOCK_BALANCE, status dokumen, voucher GL, dan AUDIT_EVENT di-commit dalam satu transaksi DB (aturan emas no. 8); gagal = tidak ada data parsial. | Injeksi kegagalan setelah SLE ditulis; tidak ada SLE atau GL tersisa. |
| NFR-OPS-03 | Idempotensi | Submit/cancel/repost memakai `idempotency_key` unik (FD-17 R-17.1); pengulangan permintaan tidak menggandakan SLE atau GL. | Kirim ulang submit yang sama 3×; satu SLE dan satu voucher. |
| NFR-OPS-04 | Akurasi valuasi | Nilai buku stok = saldo GL persediaan per PT, akun, project setiap saat setelah repost selesai; pembulatan lewat library bersama. | Laporan rekonsiliasi FR-IN-008 = 0 pada data uji 10.000 transaksi. |
| NFR-OPS-05 | Repost asinkron | Repost berjalan di antrean per kunci valuasi, berurutan, dapat dilanjutkan setelah gagal; status terlihat (Antre/Berjalan/Selesai/Gagal); dokumen baru pada kunci yang sedang di-repost tetap diterima dan diproses berurutan. | Uji transaksi mundur tanggal dengan 5.000 SLE sesudahnya selesai < 5 menit (target awal ditetapkan 7 Des 2026; ditinjau ulang setelah uji beban). |
| NFR-OPS-06 | Kinerja transaksi | Submit dokumen ≤ 50 baris selesai p95 < 2 detik termasuk posting GL. | Uji beban. |
| NFR-OPS-07 | Kinerja laporan | Saldo stok dibaca dari STOCK_BALANCE (bukan agregasi SLE penuh); kartu stok 1 tahun untuk satu item p95 < 3 detik; laporan besar dari snapshot (D-ORG-11). | Uji dengan 1 juta SLE. |
| NFR-OPS-08 | Audit | Submit, cancel, approve/reject, override harga/kredit, backdate, repost manual, dan perubahan parameter tercatat di AUDIT_EVENT (siapa, kapan, nilai sebelum/sesudah, alasan). | Review jejak audit untuk setiap aksi sensitif §3.2. |
| NFR-OPS-09 | Imutabilitas | STOCK_LEDGER_ENTRY dan STOCK_VALUATION_LAYER append-only (hanya INSERT/SELECT bagi role DB aplikasi), seperti GL_ENTRY. | Uji hak DB: UPDATE/DELETE ditolak. |
| NFR-OPS-10 | Keamanan | Otorisasi dicek di server per aksi (aturan emas no. 10); hak transaksi per Company; filter scope project untuk laporan (NFR-017). | Uji API tanpa permission ditolak ACC-VAL-014. |
| NFR-OPS-11 | Lampiran | Foto bukti disimpan di ATTACHMENT dengan batas tipe/ukuran (ACC-VAL-028), dapat diunggah dari ponsel. | Uji unggah JPG/PNG/PDF dari perangkat seluler. |
| NFR-OPS-12 | Ketersediaan data | Laporan stok menampilkan waktu data dan status repost yang masih berjalan agar pengguna tahu angka belum final. | Uji tampilan saat repost aktif. |

---

## 12. Laporan

| ID | Laporan | Modul | Isi utama | Prioritas |
|---|---|---|---|---|
| RPT-OPS-01 | Kartu stok (Stock Ledger) | Stock | Mutasi per item/gudang/project/batch dengan saldo berjalan, drill-down ke dokumen dan voucher | P0 |
| RPT-OPS-02 | Saldo stok (Stock Balance) | Stock | Qty dan nilai per item × gudang × PT × project pada tanggal | P0 |
| RPT-OPS-03 | Nilai persediaan vs GL | Inventory | Nilai buku stok dibandingkan saldo 1150 per PT, akun, project; selisih | P0 |
| RPT-OPS-04 | Sales Register | Sales/Accounting | Daftar SI per periode, pelanggan, PT, project, pajak | P0 |
| RPT-OPS-05 | Purchase Register | Purchase/Accounting | Daftar PI per periode, pemasok, PT, project, pajak | P0 |
| RPT-OPS-06 | SO outstanding | Sales | SO belum dikirim/belum ditagih per pelanggan dan tanggal kirim | P0 |
| RPT-OPS-07 | PO outstanding | Purchase | PO belum diterima/belum ditagih per pemasok dan tanggal | P0 |
| RPT-OPS-08 | Diterima belum ditagih (2150, 2155) | Purchase/Accounting | Saldo 2150 dan 2155 per PR/PO, umur; cocok dengan GL 2150/2155 | P0 |
| RPT-OPS-09 | Umur piutang dan utang | Accounting | Berdasarkan PAYMENT_SCHEDULE | P0 |
| RPT-OPS-10 | Laba kotor | Inventory/Sales | Pendapatan − HPP per barang, pelanggan, project, PT | P1 |
| RPT-OPS-11 | Umur stok dan barang lambat bergerak | Inventory | Kelompok umur 0–30, 31–90, 91–180, > 180 hari | P1 |
| RPT-OPS-12 | Analisis pembelian per pemasok | Purchase | Nilai, qty, harga rata-rata, ketepatan waktu terima | P1 |
| RPT-OPS-13 | Analisis penjualan per pelanggan/barang/Sales Person | Sales | Tren dan perbandingan periode | P1 |
| RPT-OPS-14 | Saran pesan ulang | Stock | Item di bawah titik pesan ulang, MR yang terbentuk | P1 |
| RPT-OPS-15 | Batch kedaluwarsa | Stock | Batch yang akan/sudah kedaluwarsa per gudang | P1 |
| RPT-OPS-16 | Selisih opname | Stock | Selisih qty/nilai per opname, alasan, penyetuju | P0 |
| RPT-OPS-17 | Pemakaian barang per project | Stock | Nilai pemakaian per project dan akun beban | P0 |
| RPT-OPS-18 | Persetujuan dan pengecualian | Semua | Dokumen menunggu persetujuan, override harga/kredit, backdate, repost gagal | P1 |
| RPT-OPS-19 | HSP (Harga Satuan Pokok) per item per wilayah | Purchase | Harga terakhir, minimum, maksimum, dan riwayat bertanggal dari PO yang disetujui, per kota; acuan RAB tim teknis (FR-PU-019) | P0 |
| RPT-OPS-20 | Tracking pesanan cabang | Purchase | Status PR/PO per cabang: PR Disetujui, PO Disetujui, Di Vendor, Delivery, On-Site (FR-PU-016) | P0 |

Semua laporan mengikuti scope pengguna (Company untuk transaksi, ORG_UNIT untuk baca, BR-019/BR-020) dan dapat diekspor (FD-16).

---

## 13. Integrasi dan dependensi

| Pihak/komponen | Arah | Isi | Ketergantungan |
|---|---|---|---|
| Accounting FD-17 | Operasional → Accounting | Jurnal semua dokumen bernilai (§8); status POSTED/VALIDATION_FAILED kembali ke dokumen | Tipe voucher per dokumen didaftarkan di FD-07; aturan approval voucher otomatis (BR-OPS-012) |
| Accounting FD-30 | Operasional → Accounting | Pasangan voucher antar-PT untuk transfer antar-PT | Diposting otomatis tanpa approval PT lawan (D-ORG-18 menutup R-30.2; OQ-OPS-18 ditutup) |
| Accounting FD-33 | Bagian alur | Sales Invoice, Purchase Invoice, Payment Entry milik Accounting (D-OPS-07) | OQ-IKG-06 ditutup |
| Rekonsiliasi bank FD-26/FD-27 | Accounting | Payment Entry dicocokkan ke rekening koran oleh Treasury Grup | BR-021 |
| Monitor integrasi FD-18 | Accounting | Pesan gagal dari modul operasional dapat dilihat dan dicoba ulang; rekonsiliasi dokumen sumber vs voucher | Daftar dokumen pembanding disediakan modul ini |
| Struktur organisasi FD-22 | Rujukan | PT_PROJECT_ASSIGNMENT untuk validasi project; daftar project gudang (MD-086) | D-ORG-05 |
| Penomoran QD-005 | Rujukan | NUMBERING_SERIES per PT untuk SO/DN/MR/PO/PR/SE | |
| Tutup periode FD-14 | Accounting | Checklist: dokumen Draft/Menunggu Persetujuan, repost gagal, selisih persediaan vs GL, saldo 2150/2155 lama, saldo 3900 ≠ 0 setelah cut-over | Item checklist baru ditetapkan (7 Des 2026) dan semuanya hanya peringatan (17 Des 2026, DOC-25 K11); FSD FD-14 CL-09–CL-12, saldo 3900 pada CL-05 |
| POS kasir gym (bila ada) | POS → Operasional | Penjualan kounter sebagai SI update stok, ringkasan harian per gudang lewat `INTEGRATION_SERVICE` | OQ-OPS-20 ditutup |
| Impor data | Berkas → Operasional | Master dan saldo awal (FR-MD-005, FR-MD-006) | Urutan DOC-19 §9; saldo awal GL FD-13 |
| Modul aset (P2) | Operasional → Aset | Penerimaan FIXED_ASSET (D 1210 / K 2155) membentuk daftar aset untuk dimigrasi ke register aset | OQ-OPS-19 ditutup |

---

## 14. Asumsi, risiko, dan pertanyaan terbuka

### 14.1 Asumsi

| ID | Asumsi |
|---|---|
| A-OPS-01 | D-OPS-01–10 (DOC-19) **ditetapkan 7 Des 2026**; asumsi ini terpenuhi. |
| A-OPS-02 | PT legal unit gym (GFC) adalah **PT Sinergi Pratama (GYM)** (dikonfirmasi pengguna 8 Des 2026). Di mockup dan contoh dokumen, PT ini masih ditulis dengan nama contoh **PT A1** di "Project A1 (GYM)"; **Gym adalah BU tersendiri** (ditetapkan 12 Des 2026, OQ-FIN-02 ditutup); project Gym berikutnya berada di BU yang sama. Struktur contoh "BU 1 → Project A1 (GYM)" hanya data ilustrasi (DOC-19 §9.1). |
| A-OPS-03 | Akun COA 1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, 5240 **ditetapkan 7 Des 2026** (DOC-19 §6, OQ-OPS-07 ditutup); asumsi ini terpenuhi. |
| A-OPS-04 | Satu mata uang IDR; PPN satu tarif parameter CFG-P07. |
| A-OPS-05 | **Diubah 15 Des 2026:** belanja langsung "diketahui" Kepala Procurement (`PURCHASE_MANAGER`); otorisasi dana penggantian oleh `APPROVER` PT lewat Voucher Pengeluaran. |

### 14.2 Risiko

| ID | Risiko | Mitigasi |
|---|---|---|
| R-OPS-01 | Gudang dipakai beberapa project membuat saldo 1150 per project negatif bila valuasi hanya per item + gudang | Dimitigasi: BR-OPS-004 ditetapkan (kunci valuasi item + gudang + project, OQ-OPS-13 ditutup) |
| R-OPS-02 | Transaksi mundur tanggal memicu repost besar dan jurnal penyesuaian banyak | CFG-ST07, `stock.backdate`, repost asinkron, laporan pengecualian |
| R-OPS-03 | Disiplin input di unit (foto, PR sebelum PI) menurun dibanding sistem GFC | Validasi wajib (OPS-VAL-025, OPS-VAL-036) dan pelatihan SOP |
| R-OPS-04 | Saldo awal stok dan GL 1150 ganda saat migrasi | BR-OPS-028, rekonsiliasi FR-IN-008 sebelum go-live |
| R-OPS-05 | Role `GROUP_DIRECTOR` dan `SPK_APPROVER` (scope Grup) masih usulan pemodelan (nama role dan scope) | Sejak 15 Des 2026 Dirut hanya untuk SPK ≥ CFG-PU07 dan PO cukup dua tingkat; pemegang `SPK_APPROVER` = Manager Finance (OQ-PRC-08 ditutup 17 Des 2026) |
| R-OPS-06 | Dokumen turunan sudah diselaraskan 15 Des 2026 (DOC-14 §3.55), tetapi layar, SOP, workflow, dan DDL untuk SPK serta Voucher Pengeluaran belum ada | Rancang SCR/SOP/WFT dan tetapkan entitas DOC-20 §4.6A sebelum handover ke developer |
| R-OPS-07 | Risiko fraud material alam (vendor warga, harga per desa) | Pemasok perorangan dan foto on-site (FR-PU-017, FR-PU-018); kontrol tambahan Hold (OQ-PRC-05); pemeriksaan oleh Internal Audit |

### 14.3 Keputusan yang ditutup dan pertanyaan yang masih terbuka

OQ-OPS-01–10 dan OQ-OPS-12 (DOC-19 §10.1), OQ-IKG-05 (PPN = CFG-P07 default 11%), dan OQ-IKG-06 (SI/PI/PE milik Accounting) **ditutup 7 Des 2026**. OQ-OPS-13–22 ditutup sebagai berikut:

| ID | Pertanyaan | Keputusan akhir | Dampak |
|---|---|---|---|
| OQ-OPS-13 | Apakah kunci saldo dan valuasi stok mencakup project, atau satu gudang hanya untuk satu project? | **Ditutup (7 Des 2026):** kunci item + gudang + project (BR-OPS-004, DOC-20 D-OPS-DM-12) | Valuasi, BR-017, ERD STOCK_BALANCE |
| OQ-OPS-14 | Perlukah hak transaksi operasional dibatasi per project atau per gudang? | **Ditutup (7 Des 2026):** pembatasan gudang per pengguna opsional (P1); tanpa pembatasan per project | Hak akses |
| OQ-OPS-15 | Beban non-stok diakui saat barang/jasa diterima atau saat faktur? | **Ditutup (7 Des 2026):** saat diterima (CFG-PU08 = Ya, D beban / K 2150) | Akrual, saldo 2150 |
| OQ-OPS-16 | Perlakuan selisih harga faktur vs penerimaan dalam toleransi | **Ditutup (7 Des 2026):** sesuaikan persediaan untuk barang yang masih ada, sisa ke 5120 (FR-IN-007) | Valuasi |
| OQ-OPS-17 | Kode akun kas kecil per PT dan perlakuan uang pribadi karyawan | **Ditutup (7 Des 2026):** kas kecil **1111** di bawah 1110; uang pribadi dicatat ke **2160** Utang penggantian karyawan (bukan 2110) dengan `payee_user_id`/`payee_name` (DOC-20 DR-OPS-028); usulan lama "Supplier grup Karyawan – Reimburse" tidak dipakai karena COA A.6 menetapkan akun tersendiri | COA, belanja langsung |
| OQ-OPS-18 | Transfer antar-PT: perlu persetujuan PT tujuan sebelum pasangan diposting? | **Ditutup (7 Des 2026):** tidak; pasangan diposting otomatis bersama (D-ORG-18), konfirmasi fisik P2 | Alur antar-PT |
| OQ-OPS-19 | Barang FIXED_ASSET sebelum modul aset ada | **Ditutup (7 Des 2026):** langsung D 1210 dari PR dengan penampung **2155** (bukan 2150); daftar aset dari PR dimigrasi ke modul aset P2 | Aset tetap |
| OQ-OPS-20 | POS kasir unit gym: integrasi per transaksi atau ringkasan harian? | **Ditutup (7 Des 2026):** ringkasan harian per gudang sebagai SI update stok (CFG-SL07) | Integrasi |
| OQ-OPS-21 | Akun lawan default Stock Entry penerimaan lain | **Ditutup (7 Des 2026):** 5230 dengan alasan | GL |
| OQ-OPS-22 | Batas hari transaksi stok mundur tanggal dan pemegang `stock.backdate` | **Ditutup (7 Des 2026):** 7 hari (CFG-ST07), pemegang STOCK_MANAGER | Repost, kontrol |

**Procurement (15 Des 2026):** OQ-PRC-01–10 di [DOC-26 §6](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md): struktur Voucher Pengeluaran dan pengecualian BR-OPS-001, kontrol RAB, kode material/proyek, format nomor PO, material alam (Hold), ambang belanja langsung, template voucher, jabatan Bu Meta, format KomPIA, dan akun DP kontraktor.

**Masih terbuka (tidak ada nilai usulan di dokumen):** tidak ada. OQ-FIN-35 ditutup 17 Des 2026 (DOC-25 K22): uang muka dulu, pendapatan saat barang dikirim, PPN saat uang diterima. CFG-ST08 bukan pertanyaan lagi: nilainya diisi user; A-OPS-02: PT legal Gym dikonfirmasi PT Sinergi Pratama (GYM); posisi struktur ditetapkan BU tersendiri (OQ-FIN-02 ditutup 12 Des 2026).

---

## 15. Keterlacakan ringkas

Kolom **Desain fungsional** merujuk alokasi ID FSD (FD-34–FD-41, SCR-40–SCR-57) dan SOP (SOP-27–SOP-32). User story mengikuti seri FR (US-MD-, US-SL-, US-PU-, US-ST-, US-IN-).

| FR | Master (DOC-19) | Entitas utama (DOC-20) | Desain fungsional (FSD / SOP) | Keputusan terkait |
|---|---|---|---|---|
| FR-MD-001–005, 008–009 | MD-001–MD-087 | ITEM, ITEM_DEFAULT, ITEM_GROUP_DEFAULT, CUSTOMER, SUPPLIER, PRICE_LIST, ITEM_PRICE, PRICING_RULE, MASTER_COMPANY_RESTRICTION | FD-34; SCR-40–SCR-45, SCR-56 (CFG-SL/PU/ST), SCR-57; SOP-27 | D-OPS-01, D-OPS-02, D-OPS-10 |
| FR-MD-006–007 | MD-060, MD-080 | STOCK_RECONCILIATION, STOCK_LEDGER_ENTRY | FD-34 (migrasi), FD-39 (saldo awal); SCR-54, SCR-57; SOP-27, SOP-32 | D-OPS-05, FD-13, BR-OPS-028 (K 3900) |
| FR-SL-001–004 | MD-020, MD-029, MD-030, MD-064, MD-007 | QUOTATION, SALES_ORDER, DOCUMENT_TAX_LINE, PAYMENT_SCHEDULE, DOCUMENT_APPROVAL | FD-35; SCR-46, SCR-47; SOP-28 | D-OPS-08, D-ORG-14 |
| FR-SL-005–006 | MD-026, MD-025 | CUSTOMER_CREDIT_LIMIT, PAYMENT_ENTRY | FD-35, FD-33; SCR-47; SOP-28 | D-OPS-02 |
| FR-SL-007–010, 014 | MD-060, MD-080, MD-070 | DELIVERY_NOTE, SALES_INVOICE, STOCK_LEDGER_ENTRY | FD-35, FD-41; SCR-48; SOP-28, SOP-31 | D-OPS-05, D-OPS-07, BR-OPS-012 |
| FR-SL-011–013 | MD-004, MD-005 | PAYMENT_ENTRY, PAYMENT_ENTRY_REFERENCE, SALES_INVOICE | FD-35, FD-33; SCR-47, SCR-48; SOP-28 | D-OPS-07, FD-33 |
| FR-SL-015 | MD-020 (pelanggan internal) | SALES_ORDER, PURCHASE_RECEIPT | FD-35 (P2) | D-OPS-09 |
| FR-PU-001–006, 015 | MD-040, MD-042, MD-043, MD-004 | MATERIAL_REQUEST, SUPPLIER_QUOTATION, PURCHASE_ORDER, DOCUMENT_APPROVAL | FD-36; SCR-49, SCR-50; SOP-29 | D-OPS-08, D-ORG-16 |
| FR-PU-007, 013 | MD-005, MD-027 | PAYMENT_ENTRY, PAYMENT_SCHEDULE | FD-36, FD-33; SCR-50; SOP-29 | D-OPS-07 |
| FR-PU-008–011, 014 | MD-060, MD-072, MD-008 | PURCHASE_RECEIPT, PURCHASE_INVOICE, ATTACHMENT | FD-36, FD-41; SCR-51; SOP-29, SOP-31 | D-OPS-06 (2150/2155), D-OPS-07 |
| FR-PU-012 | MD-060, MD-005 | PURCHASE_INVOICE (`update_stock`, `paid_by_employee`), ATTACHMENT | FD-37; SCR-52; SOP-30 | D-OPS-06, akun 1111/2160 |
| FR-PU-016–031 | MD-040, MD-042, MD-043 (perlu master kota dan template SPK); FR-PU-031 perlu master Jenis Biaya dan Kontrak (belum dimodelkan) | MATERIAL_REQUEST, PURCHASE_ORDER, PURCHASE_RECEIPT, SUPPLIER_QUOTATION; **usulan baru** SERVICE_CONTRACT, SERVICE_CONTRACT_ADDENDUM, PROGRESS_OPNAME, HANDOVER_CERTIFICATE (BAST), VENDOR_VERIFICATION, DISBURSEMENT_VOUCHER, DISBURSEMENT_VOUCHER_ALLOCATION | FD, SCR, dan SOP **belum dialokasikan** (DOC-26 T-02) | DOC-26 |
| FR-ST-001–006 | MD-080–MD-082, MD-086 | WAREHOUSE, STOCK_ENTRY, STOCK_LEDGER_ENTRY, STOCK_BALANCE | FD-34 (gudang), FD-38; SCR-45, SCR-53; SOP-31 | D-OPS-03, D-ORG-01, BR-017, BR-OPS-004 |
| FR-ST-007–008 | MD-080 | DELIVERY_NOTE ↔ PURCHASE_RECEIPT (pasangan), STOCK_ENTRY (transit), VOUCHER | FD-38; SCR-53, SCR-48, SCR-51; SOP-31 | D-OPS-09, D-ORG-15, D-ORG-18 |
| FR-ST-009–011 | MD-087 | STOCK_RECONCILIATION, STOCK_ADJUSTMENT_REASON | FD-39; SCR-54; SOP-32 | D-OPS-05 |
| FR-ST-012–015 | MD-069–MD-071 | BATCH, SERIAL_NO, ITEM_REORDER, MATERIAL_REQUEST | FD-38, FD-36; SCR-53, SCR-49; SOP-31 | D-OPS-04 |
| FR-IN-001–007 | MD-060, MD-063 | STOCK_LEDGER_ENTRY, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST, INTEGRATION_MESSAGE, GL_ENTRY | FD-40, FD-41; SCR-55; SOP-31 | D-OPS-04, D-OPS-05, BR-OPS-004 |
| FR-IN-008–012 | MD-001, MD-060 | STOCK_BALANCE, GL_ENTRY | FD-40; SCR-55; SOP-32 | D-OPS-05, D-ORG-13 |

---

## 16. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 7 Desember 2026 | Versi awal: ruang lingkup P0/P1/P2 per modul, role dan permission, AS-IS GFC dan TO-BE, tujuh alur Mermaid, 66 FR (FR-MD/SL/PU/ST/IN), BR-OPS-001–030, parameter usulan CFG-SL06–07/B06–09/I07–08, matriks integrasi GL perpetual, OPS-VAL-015–038, OPS-SOD-01–08, NFR-OPS-01–12, RPT-OPS-01–18, OQ-OPS-13–22. |
| 0.2 | 7 Desember 2026 | Penerapan usulan: status Ditetapkan; BR-OPS-004 (kunci item + gudang + project) dan BR-OPS-012 ditetapkan; permission §3.2 dan parameter §7.1 resmi; matriks GL §8 diselaraskan dengan COA DOC-19 §6 (aset D 1210 / K 2155, uang pribadi K 2160 dan penggantian D 2160, kas kecil 1111, saldo awal stok K 3900, selisih pembulatan 5240); transfer project dalam gudang yang sama (FR-ST-006); transfer antar-PT sebagai pasangan DN ↔ PR tanpa approval PT tujuan (FR-ST-007, D-ORG-18, selaras DOC-20 QD-OPS-04); OQ-OPS-13–22 ditutup (OQ-OPS-18 = otomatis); §15 tambah kolom Desain fungsional (FD-34–FD-41, SCR-40–SCR-57, SOP-27–SOP-32). Sisa terbuka: OQ-OPS-11, CFG-PU07, CFG-ST08. |
| 0.3 | 8 Desember 2026 | Penerapan saran DOC-22: Payment Entry `create/submit` hanya ACCOUNTANT (APPROVER menyetujui lewat FD-09); hak master data memakai permission baru FSD §3.2 dan `ops_document.view` untuk hak baca dokumen operasional (§3.3). |
| 0.3.1 | 8 Desember 2026 | A-OPS-02: PT legal Gym = PT Sinergi Pratama (GYM); PT A1 tetap nama contoh; posisi struktur OQ-FIN-02. |
| 0.3.2 | 9 Desember 2026 | OPS-SOD-01: pengecualian untuk DBO ditahan (OQ-FIN-34). |
| 0.3.3 | 9 Desember 2026 | Matriks §3.3: penanda **Perlu konfirmasi** OQ-FIN-08 pada Payment Entry (DOC-23). |
| 0.3.4 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber dan Dokumen terkait, §15); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.4 | 11 Desember 2026 | §5.3 flowchart pembelian: PO disetujui DBO, lalu Dirut Grup bila di atas `CFG-PU07`; cabang COA dadakan pada Purchase Invoice (FD-04 R-04.6); Payment Entry di Finance; tautan ke Kartu Alur P2P. Isi ini masuk 10 Des 2026 tanpa kenaikan versi; versi dan riwayat dicatat 11 Des 2026 (DOC-14 §3.29). §7.1 CFG-PU07, §10.2 (Purchase Order), dan §14.2 R-OPS-05 diselaraskan: penyetuju tingkat dua Dirut Grup setelah DBO; yang masih **Perlu konfirmasi** hanya nominal ambang. |
| 0.5 | 11 Desember 2026 | §3.1 role PURCHASE_SUPERVISOR; FR-PU-006 dan AC; §5.3 flowchart PO tiga tingkat; §7.1 CFG-PU07 Ditahan dan CFG-PU10 baru; §10.1 OPS-SOD-01 pengecualian DBO; §10.2; §14.2 R-OPS-05 (DOC-14 §3.31). |
| 0.6 | 11 Desember 2026 | FR-SL-009, FR-PU-010 dan AC, BR-OPS-024, OPS-VAL-025; flowchart §5.1 dan §5.3 diberi jalur bayar dulu (DOC-14 §3.32). |
| 0.6.1 | 11 Desember 2026 | §7.1 CFG-PU07 = Rp 50.000.000, FR-PU-006 dan AC, §5.3, §10.2, R-OPS-05 (kini soal role Dirut Grup), butir terbuka (DOC-14 §3.33). |
| 0.6.2 | 11 Desember 2026 | §3.1 role GROUP_DIRECTOR, §3.3 matriks dengan kolom PURCHASE_SUPERVISOR dan GROUP_DIRECTOR, R-OPS-05, butir terbuka OQ-FIN-35 (DOC-14 §3.34). |
| 0.7 | 12 Desember 2026 | Role FINANCE_OFFICER dan matriks §3.3: Payment Entry dibuat Finance. |
| 0.7.1 | 12 Desember 2026 | payment_entry.verify dan FR-PU-013. |
| 0.7.2 | 12 Desember 2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| 0.7.3 | 13 Desember 2026 | FR-SL-011: Payment Entry penerimaan dibuat Finance. |
| 0.7.4 | 13 Desember 2026 | Matriks permission: payment_entry.create/submit dicabut dari ACCOUNTANT. |
| 0.7.5 | 13 Desember 2026 | Matriks permission: Hak stock_reconciliation.approve untuk APPROVER (tingkat tambahan di atas CFG-ST08). |
| 0.7.6 | 14 Desember 2026 | §13: rujukan checklist ke FSD CL-09–CL-12. |
| 0.8 | 15 Desember 2026 | Revisi hasil meeting Procurement (DOC-26): §1.1 istilah (PR = Purchase Request di lapangan, Voucher Pengeluaran ≠ PI, SPK, HSP); role PURCHASE_MANAGER, SPK_APPROVER, GROUP_DIRECTOR (hanya SPK), PROJECT_MANAGER, QC, LOGISTICS_ADMIN; permission baru dan §3.4; §4.3 perbandingan; §5.3 alur material (PO dua tingkat, CBD/COD/TOP, tracking, Voucher Pengeluaran); §5.3A alur SPK baru; §5.4 belanja langsung lewat Voucher Pengeluaran; FR-PU-001–008 dan 012–013 direvisi, FR-PU-016–030 baru; BR-OPS-031–033; CFG-PU07 (kini SPK, tepat Rp50 jt naik), CFG-PU10, CFG-PU11–12 baru; OPS-VAL-039–044; OPS-SOD-09–10; §10.2; R-OPS-05–07. |
| 0.8.1 | 16 Desember 2026 | FR-ST-009 dan CFG-ST08: penyetuju opname Manager Accounting, kepala gudang memverifikasi hitung; CFG-ST08 menjadi ambang eskalasi (DOC-25 §5). |
| 0.8.2 | 16 Desember 2026 | CFG-PU02 khusus barang/material; FR-PU-005, FR-PU-012, BR-OPS-016, OPS-VAL-023 disesuaikan; FR-PU-031 pengeluaran non-PO satu kategori dengan Jenis Biaya (termasuk pembayaran rutin, pajak, BPJS); OPS-VAL-045–046; OQ-PRC-06 ditutup (DOC-25 §5 B6). |
| 0.8.3 | 16 Desember 2026 | FR-PU-030: melebihi RAB hanya peringatan (TA-12); FR-PU-031: rute penyetuju non-PO (TA-09b). |
| 0.8.4 | 16 Desember 2026 | Role ACCOUNTING_MANAGER, permission stock_reconciliation.verify, OPS-SOD-05 (DOC-25 TA-07b); BR-OPS-031 diputuskan, FR-PU-021, OPS-VAL-047 (DOC-25 TA-08). |
| 0.8.5 | 16 Desember 2026 | Penyelarasan audit 16 Des 2026: jumlah FR/validasi, OQ-OPS-11 ditutup, catatan matriks dan kartu, COA usulan, pemetaan FR-PU-031. |
| 0.8.6 | 16 Desember 2026 | FR-PU-031 penyetuju SPV → DBO dan pembuat voucher Finance; amortisasi otomatis; OPS-VAL-046 field teks; PPh/BPJS di luar go-live; §3.4 FINANCE_OFFICER membuat voucher non-PO (jawaban 16 Des 2026, DOC-25 K1–K4) |
| 0.8.7 | 17 Desember 2026 | Audit arsitektur: `direct_purchase.approve` untuk APPROVER pada langkah DBO non-PO (K4); format kunci idempotensi §8 disatukan dengan DOC-20 DR-OPS-020. |
| 0.8.8 | 17 Desember 2026 | Uang muka kontraktor ke 1161 (OQ-PRC-10 ditutup): FR-PU-007, §5.3A, BR-OPS-024, §8; BR-OPS-027 waktu penomoran; OPS-VAL-029; FR-PU-012 penyetuju per jenis dan sumber dana transfer (DOC-14 §3.68). |
| 0.8.9 | 17 Desember 2026 | FR-PU-010, BR-OPS-024, OPS-VAL-025 (hanya CBD); FR-PU-011 dan CFG-PU08 (termin SPK); FR-PU-021 dan §10.2 (voucher non-PO tanpa langkah Kepala Procurement); §5.3A pembanding; §8 pemicu Payment Entry; OPS-SOD-05 (DOC-14 §3.69). |
| 0.9 | 17 Desember 2026 | Role DEPT_SUPERVISOR/DEPT_MANAGER, SPK_APPROVER = Manager Finance; FR-PU-001, 002, 003, 030, 031; BR-OPS-013 pembatalan; CFG-PU11, CFG-ST08; §10.2, §13, §14 (DOC-14 §3.70). |
| 0.9.1 | 17 Desember 2026 | FR-SL-006, FR-SL-009, FR-PU-030, BR-OPS-024, OPS-VAL-025, diagram §5.1, pemetaan jurnal uang muka (DOC-14 §3.71). |
| 0.9.2 | 17 Desember 2026 | FR-SL-006 tetap P1, tidak ikut go-live (DOC-14 §3.72). |
