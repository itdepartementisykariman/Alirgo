# Katalog Master Data — Sales, Purchase, Warehouse/Stock, dan Inventory

## ERP ISYKARIMAN GROUP (monolith custom, perilaku mengikuti ERPNext/Odoo)

| Atribut | Nilai |
|---|---|
| Status | Ditetapkan (7 Des 2026, penerapan usulan); kode akun §6 berstatus Usulan (16 Des 2026); OQ-OPS-11 ditutup 16 Des 2026 |
| Versi | 0.5.34 |
| Tanggal | 31 Desember 2026 |
| Pemilik | System Analyst / Functional Consultant |
| Pembaca | Product Owner, Finance, tim Sales/Purchasing/Gudang, Engineering, Data Owner |
| Sumber | `Struktur-Organisasi_DOC-13.md` (D-ORG-01–18), `Penyelarasan-Mockup_DOC-16.md` (COA tunggal, D-ORG-13/14), `Spesifikasi-Fungsional_DOC-09.md` (FD-17, FD-33, FD-34–FD-41), `Alur-Proses-Lama-dan-Baru_DOC-05.md` §6B, `Model-Data-Accounting_DOC-06.md`, paket keputusan penerapan usulan 7 Des 2026, acuan tim `20261203-PETA-ARSITEKTUR-ERD-AKUNTING-INVENTORY-GFC.html` |
| Dokumen terkait | `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18, kebutuhan modul), `Model-Data-Operasional_DOC-20.md` (DOC-20, model data) |

> Dokumen ini menetapkan **daftar master data** untuk modul Sales, Purchase, Warehouse/Stock, dan Inventory: apa saja, siapa pemiliknya, berlaku untuk seluruh grup atau per PT, padanannya di ERPNext dan Odoo, prioritas, serta field dan aturan untuk master inti. ERPNext dan Odoo hanya **acuan perilaku** (D-ORG-10); nama tabel dan field di sistem kita mengikuti ERD (DOC-20). Nama field ERPNext/Odoo dicantumkan sebagai pembanding dan dapat berbeda antar-versi kedua produk.
>
> Penanda: **Ditetapkan** = sudah diputuskan stakeholder (sejak v0.2 seluruh usulan D-OPS-01–10 dan OQ-OPS kecuali OQ-OPS-11 ditetapkan pada 7 Des 2026). **Perlu konfirmasi** = belum diputuskan.

---

## 0. Ringkasan

| Hal | Isi |
|---|---|
| Jumlah master | 54 master data (MD-001–MD-087, penomoran per kelompok) dalam 5 kelompok, ditambah 3 kelompok parameter modul (CFG-SL, CFG-PU, CFG-ST) |
| Prioritas | **P0** wajib untuk go-live operasional (25) · **P1** segera setelah go-live (12) · **P2** pengembangan berikutnya (14) |
| Prinsip utama | Master **dipakai bersama seluruh grup** (satu Item, satu Customer, satu Supplier untuk semua PT), sedangkan **pengaturan akuntansi per PT** disimpan sebagai baris anak per Company. Ini pola ERPNext (Item Defaults, Party Account per Company) dan sejalan dengan COA tunggal grup (D-ORG-13) |
| Gudang | **Milik satu PT** (seperti Company pada Warehouse ERPNext dan `company_id` pada `stock.warehouse` Odoo), boleh ditandai project default |
| Valuasi stok | **Ditetapkan:** rata-rata bergerak (Moving Average) per **barang + gudang + project** (BR-OPS-004 DOC-18, D-OPS-DM-12 DOC-20), pencatatan persediaan real-time ke GL (perpetual) |

---

## 1. Keputusan modul operasional (D-OPS)

| ID | Keputusan | Alasan | Status |
|---|---|---|---|
| D-OPS-01 | **Master data tingkat grup.** Item, Item Group, Brand, UOM, Customer, Supplier, kelompoknya, Territory, Price List, Payment Terms, dan template pajak berlaku untuk seluruh PT dalam tenant. Master dapat dibatasi ke PT tertentu lewat daftar "PT yang diizinkan" (kosong = semua PT). | Satu barang dan satu pelanggan tidak diinput ulang per PT; laporan lintas PT memakai kode yang sama (selaras D-ORG-13). ERPNext: Item dan Customer tidak terikat Company. Odoo: `company_id` kosong = dipakai bersama. | **Ditetapkan (7 Des 2026, penerapan usulan)** |
| D-OPS-02 | **Pengaturan per PT sebagai baris anak.** Akun default barang (pendapatan, HPP, persediaan), gudang default, akun piutang/utang pihak, dan batas kredit disimpan per PT. | PT = Company dengan buku sendiri (D-ORG-01). ERPNext: *Item Default*, *Party Account*, *Customer Credit Limit* per Company. Odoo: *company-dependent property*. | **Ditetapkan (7 Des 2026, penerapan usulan)** |
| D-OPS-03 | **Gudang milik satu PT**, berbentuk pohon (gudang grup → gudang → rak/lokasi). Gudang boleh punya project default dan boleh dipakai beberapa project yang ditugaskan ke PT; setiap mutasi stok membawa project di header dokumen dan saldo stok dipisah per project (BR-OPS-004). | Stok adalah aset PT pemilik. Project wajib di setiap baris GL (D-ORG-01, BR-017). | **Ditetapkan (7 Des 2026, penerapan usulan)** |
| D-OPS-04 | **Valuasi rata-rata bergerak** per barang + gudang + project (kunci valuasi BR-OPS-004), dapat diganti FIFO per barang sebelum transaksi pertama. | Default yang umum di ERPNext dan dipakai sistem GFC berjalan (`hpp_stok` rata-rata bergerak); kunci project menjaga saldo 1150 per project tidak negatif. | **Ditetapkan (7 Des 2026, penerapan usulan)**; OQ-OPS-01 ditutup |
| D-OPS-05 | **Persediaan perpetual.** Setiap penerimaan, pengeluaran, transfer antar-PT/project, dan opname langsung membentuk jurnal GL lewat kontrak FD-17, diposting otomatis tanpa approval voucher FD-09 (BR-OPS-012). | Saldo persediaan di GL selalu sama dengan buku stok. Pola *Perpetual Inventory* ERPNext dan *automated valuation* Odoo. | **Ditetapkan (7 Des 2026, penerapan usulan)** |
| D-OPS-06 | **Akun penampung barang diterima belum ditagih:** Purchase Receipt barang STOCK mendebit 1150 dan mengkredit **2150**; penerimaan aset tetap mendebit 1210 dan mengkredit **2155** Aset diterima belum ditagih; Purchase Invoice mendebit akun penampung dan mengkredit Utang usaha. | Menutup pertanyaan perlakuan GL Purchase Receipt (Process Flow §6B). Pola ERPNext (*Stock Received But Not Billed* / *Asset Received But Not Billed*); di Odoo setara *Stock Interim (Received)*. | **Ditetapkan (7 Des 2026, penerapan usulan)**; OQ-OPS-07 ditutup |
| D-OPS-07 | **Kepemilikan dokumen** mengikuti ERPNext: Quotation, Sales Order, Delivery Note milik Sales/Stock; Material Request, Purchase Order, Purchase Receipt milik Purchase/Stock; **Sales Invoice, Purchase Invoice, Payment Entry milik Accounting** (FD-33). | Menutup OQ-IKG-06. | **Ditetapkan (7 Des 2026, penerapan usulan)**; OQ-IKG-06 ditutup |
| D-OPS-08 | **Satu dokumen satu PT.** PT dan project diisi di header dokumen dan diwariskan ke baris dan GL (D-ORG-14). Gudang, rekening, dan akun di dokumen harus milik PT yang sama (padanan ACC-VAL-039). | Konsisten dengan jurnal manual (D-ORG-15). | **Ditetapkan (7 Des 2026, penerapan usulan)** |
| D-OPS-09 | **Perpindahan barang antar-PT** dicatat sebagai transaksi antar-PT berpasangan senilai harga pokok: pengiriman (DN) di PT asal dan penerimaan (PR) di PT tujuan, dengan piutang/utang antar-PT (1130/2140); pasangan diposting otomatis tanpa persetujuan PT tujuan (D-ORG-18). | Barang berpindah kepemilikan hukum; buku tiap PT harus seimbang (D-ORG-15). Pola ERPNext *inter-company* Delivery Note ↔ Purchase Receipt. | **Ditetapkan (7 Des 2026, penerapan usulan)**; OQ-OPS-04 ditutup |
| D-OPS-10 | **Master tidak dihapus setelah dipakai transaksi**, hanya dinonaktifkan (`disabled`). Perubahan field kunci (UOM stok, metode valuasi, PT gudang, jenis barang) dikunci setelah ada transaksi. | Integritas riwayat dan laporan; perilaku ERPNext/Odoo. | **Ditetapkan (7 Des 2026, penerapan usulan)** |

---

## 2. Tingkat kepemilikan data

| Tingkat | Arti | Master |
|---|---|---|
| **Platform** | Katalog bersama semua tenant, read-only bagi tenant | Currency, Country, State/Province |
| **Grup (tenant)** | Satu data untuk seluruh PT ISYKARIMAN; dapat dibatasi ke PT tertentu | Item, Item Group, Brand, UOM, UOM Category, Customer, Customer Group, Territory, Sales Person, Supplier, Supplier Group, Price List, Item Price, Payment Terms, Mode of Payment, template pajak, Incoterm, Address, Contact |
| **Per PT (Company)** | Melekat ke satu PT; tidak bisa dipakai PT lain | Warehouse, Item Default, Party Account, Customer Credit Limit, akun Mode of Payment, penomoran dokumen, Item Reorder (via gudang) |
| **Per project (dimensi)** | Bukan master baru; project adalah ORG_UNIT yang sudah ada | Project default di gudang dan dokumen |

---

## 3. Daftar master data

Kolom **Tingkat**: P = Platform, G = Grup, PT = per Company. Kolom **Prioritas**: P0 / P1 / P2.

**Penomoran:** setiap subbagian memakai blok nomor sendiri: §3.1 MD-001–013, §3.2 MD-020–031, §3.3 MD-040–047, §3.4 MD-060–072, §3.5 MD-080–087 (total 54 master). Nomor di antara blok sengaja dikosongkan sebagai cadangan; master baru memakai nomor kosong pada blok kelompoknya (ditetapkan 11 Des 2026).

### 3.1 Umum, satuan, pembayaran, dan pajak

| ID | Master | Pemilik | Tingkat | ERPNext | Odoo | Prior. | Fungsi |
|---|---|---|---|---|---|---|---|
| MD-001 | UOM (satuan) | Inventory | G | UOM | `uom.uom` | P0 | Satuan barang (pcs, botol, kg, unit, jam) dengan presisi desimal |
| MD-002 | Kategori UOM | Inventory | G | UOM Category (opsional) | `uom.category` | P1 | Mengelompokkan satuan yang dapat dikonversi (berat, volume, unit) |
| MD-003 | Konversi UOM | Inventory | G | UOM Conversion Factor / UOM Conversion Detail (per item) | rasio di `uom.uom` | P0 | Faktor konversi satuan beli/jual ke satuan stok, global dan per barang |
| MD-004 | Payment Terms Template + Payment Term | Accounting | G | Payment Terms Template, Payment Term | `account.payment.term` | P0 | Syarat bayar: tunai, tempo N hari, DP + pelunasan, termin |
| MD-005 | Mode of Payment | Accounting | G (+ akun per PT) | Mode of Payment (+ akun per Company) | Payment Method / Journal | P0 | Cara bayar (transfer, tunai, QRIS, giro) dengan rekening default per PT |
| MD-006 | Item Tax Template | Accounting | G | Item Tax Template | `account.tax` pada produk | P0 | Tarif pajak per barang (PPN normal, dibebaskan, tidak dipungut) |
| MD-007 | Template pajak penjualan | Accounting | G | Sales Taxes and Charges Template | `account.tax` (sale) / Fiscal Position | P0 | Pajak keluaran default di dokumen penjualan; tarif dari MD-046 (CFG-P07) |
| MD-008 | Template pajak pembelian | Accounting | G | Purchase Taxes and Charges Template | `account.tax` (purchase) / Fiscal Position | P0 | Pajak masukan default di dokumen pembelian |
| MD-009 | Country, State/Province | Platform | P | Country | `res.country`, `res.country.state` | P0 | Wilayah untuk alamat |
| MD-010 | Incoterm | Purchase/Sales | G | Incoterm | `account.incoterms` | P2 | Syarat penyerahan barang untuk impor/ekspor |
| MD-011 | Template syarat & ketentuan | Sales/Purchase | G | Terms and Conditions | catatan default dokumen | P2 | Teks syarat standar di penawaran, SO, PO |
| MD-012 | Address | Bersama | G | Address (Dynamic Link) | `res.partner` (alamat anak) | P0 | Alamat tagih/kirim pelanggan, pemasok, gudang, PT |
| MD-013 | Contact | Bersama | G | Contact | `res.partner` (kontak anak) | P0 | Orang yang dihubungi, email, telepon |

### 3.2 Pelanggan dan penjualan

| ID | Master | Pemilik | Tingkat | ERPNext | Odoo | Prior. | Fungsi |
|---|---|---|---|---|---|---|---|
| MD-020 | Customer | Sales | G | Customer | `res.partner` (customer_rank > 0) | P0 | Pelanggan perusahaan/perorangan; termasuk pelanggan internal yang mewakili PT lain |
| MD-021 | Customer Group | Sales | G | Customer Group (pohon) | `res.partner.category` / Pricelist | P0 | Segmentasi pelanggan (Korporat, Ritel, Member, Pemerintah) dengan default price list dan syarat bayar |
| MD-022 | Territory | Sales | G | Territory (pohon) | Sales Team / negara-wilayah | P1 | Wilayah penjualan untuk target dan laporan |
| MD-023 | Sales Person | Sales | G | Sales Person (pohon) | `res.users` + `crm.team` | P1 | Tenaga penjual dan atasannya, untuk komisi dan laporan |
| MD-024 | Sales Partner | Sales | G | Sales Partner | — | P2 | Agen/reseller dengan komisi |
| MD-025 | Party Account | Accounting | PT | Party Account (anak Customer/Supplier) | `property_account_receivable_id` / `payable` | P0 | Akun piutang/utang pihak per PT (default 1120/2110) |
| MD-026 | Customer Credit Limit | Sales/Finance | PT | Customer Credit Limit | `credit_limit` (Odoo 17+) | P1 | Batas kredit per PT; dicek saat Sales Order, jadi baru dipakai setelah go-live (DOC-25 K35) |
| MD-027 | Party Bank Account | Accounting | G | Bank Account (party) | `res.partner.bank` | P0 | Rekening pemasok/pelanggan untuk transfer |
| MD-028 | Label pihak (tag) | Sales/Purchase | G | — (pakai Customer Group) | `res.partner.category` | P2 | Penanda bebas untuk penyaringan |
| MD-029 | Price List | Sales/Purchase | G | Price List (Selling / Buying) | `product.pricelist` | P0 | Daftar harga jual/beli, mata uang, tanggal berlaku |
| MD-030 | Pricing Rule | Sales/Purchase | G | Pricing Rule | aturan `product.pricelist.item` | P1 | Diskon/harga khusus berdasar pelanggan, grup, qty, periode |
| MD-031 | Kode barang pelanggan | Sales | G | Item Customer Detail | — | P2 | Kode barang versi pelanggan di dokumen |

### 3.3 Pemasok dan pembelian

| ID | Master | Pemilik | Tingkat | ERPNext | Odoo | Prior. | Fungsi |
|---|---|---|---|---|---|---|---|
| MD-040 | Supplier | Purchase | G | Supplier | `res.partner` (supplier_rank > 0) | P0 | Pemasok/vendor, NPWP, rekening, syarat bayar; termasuk pemasok internal yang mewakili PT lain. Pemasok jasa konstruksi: sertifikat SBU atau SKK dan masa berlakunya, status PKP (DOC-25 K48) |
| MD-041 | Supplier Group | Purchase | G | Supplier Group (pohon) | `res.partner.category` | P0 | Kelompok pemasok (Bahan, Jasa, Peralatan, Utilitas) dengan default syarat bayar |
| MD-042 | Item Supplier | Purchase | G | Item Supplier / Supplier Items | `product.supplierinfo` | P1 | Kode barang pemasok, harga beli acuan, lead time, qty minimum |
| MD-043 | Buying Price List | Purchase | G | Price List (Buying) | Vendor pricelist | P1 | Harga beli standar per pemasok (bagian dari MD-029) |
| MD-044 | Supplier Scorecard | Purchase | G | Supplier Scorecard | — | P2 | Penilaian kinerja pemasok |
| MD-045 | Kategori pekerjaan (RAB) | Purchase | G | (custom) | (custom) | P0 (usulan) | Pengelompokan RAB dan belanja proyek, delapan isi awal (DOC-25 K47). Bangunan: persiapan dan pondasi, struktur beton, arsitektur, mekanikal dan elektrikal, lain-lain. Kawasan: jalan dan saluran, air dan listrik, pagar dan sarana. Kategori lain dapat ditambah, misalnya pematangan lahan bila proyeknya punya (DOC-25 K80). Dikelola lewat tombol Kategori di SCR-74 (DOC-25 K72) |
| MD-046 | Tarif pajak (PPN dan potongan PPh) | Accounting | G | Tax Withholding Category | Withholding tax | P0 (usulan) | Tarif PPN per kelas dan PPh jasa konstruksi per kelas sertifikat, dengan pengali dasar pajak dan tanggal berlaku (DOC-25 K48, K75; CFG-P07, CFG-P09) |
| MD-047 | Jenis Biaya | Accounting | G (akun per PT) | Expense Claim Type | `product.product` (can_be_expensed) | P0 | Jenis pengeluaran tanpa PO: akun per PT, syarat, dan bukti beserta waktunya. Perubahannya disetujui orang kedua (DOC-25 K94, K96; DOC-20 §4.7C). Daftar awalnya dipakai (K98); koreksi dan contoh bukti dari Finance menyusul (TA-09) |

### 3.4 Barang (Inventory)

| ID | Master | Pemilik | Tingkat | ERPNext | Odoo | Prior. | Fungsi |
|---|---|---|---|---|---|---|---|
| MD-060 | Item (Master Barang) | Inventory | G | Item | `product.template` + `product.product` | P0 | Satu daftar untuk semua barang dan jasa: stok, non-stok (jasa/habis pakai), aset |
| MD-061 | Item Group | Inventory | G | Item Group (pohon) | `product.category` | P0 | Kategori barang dengan default akun dan gudang |
| MD-062 | Brand | Inventory | G | Brand | atribut / `product.brand` (modul tambahan) | P1 | Merek barang |
| MD-063 | Item Default | Inventory/Accounting | PT | Item Default (anak Item) | property per company | P0 | Per PT: gudang default, akun pendapatan, akun beban/HPP, price list default, pemasok default |
| MD-064 | Item Price | Sales/Purchase | G | Item Price | `product.pricelist.item` | P0 | Harga barang per price list, satuan, dan tanggal berlaku |
| MD-065 | Item Barcode | Inventory | G | Item Barcode | `barcode` | P1 | Satu atau lebih barcode per barang/satuan |
| MD-066 | Item Attribute | Inventory | G | Item Attribute | `product.attribute` | P2 | Atribut varian (ukuran, warna) |
| MD-067 | Item Variant | Inventory | G | Item (variant_of) | `product.product` | P2 | Varian barang dari template |
| MD-068 | Product Bundle | Sales | G | Product Bundle | Kit (BoM phantom) | P2 | Paket barang yang dijual sebagai satu baris |
| MD-069 | Item Reorder | Inventory | PT (per gudang) | Item Reorder | `stock.warehouse.orderpoint` | P1 | Titik pesan ulang dan qty pesan per gudang; memicu Material Request |
| MD-070 | Batch | Inventory | G (stok per gudang) | Batch | `stock.lot` (lot) | P1 | Nomor batch dan tanggal kedaluwarsa untuk barang ber-batch |
| MD-071 | Serial No | Inventory | G | Serial No | `stock.lot` (serial) | P2 | Nomor seri per unit untuk barang bernilai |
| MD-072 | Asset Category | Accounting (aset) | G | Asset Category | `account.asset` model | P2 | Kelompok aset tetap, umur, akun aset/penyusutan; dipakai saat barang jenis aset diterima |

### 3.5 Gudang dan stok

| ID | Master | Pemilik | Tingkat | ERPNext | Odoo | Prior. | Fungsi |
|---|---|---|---|---|---|---|---|
| MD-080 | Warehouse | Stock | PT | Warehouse (pohon, is_group) | `stock.warehouse` + `stock.location` | P0 | Gudang dan lokasi penyimpanan milik satu PT; gudang grup sebagai pengelompok |
| MD-081 | Warehouse Type | Stock | G | Warehouse Type | `usage` pada `stock.location` | P0 | Jenis gudang: Penyimpanan, Transit, Barang Rusak, Konsinyasi |
| MD-082 | Stock Entry Type | Stock | G | Stock Entry Type | Operation Type (`stock.picking.type`) | P0 | Jenis mutasi: Penerimaan Lain, Pemakaian operasional, Pemakaian proyek properti (**Usulan**, DOC-25 K45), Transfer, Transfer antar-PT, Penyesuaian |
| MD-083 | Putaway Rule | Stock | PT | Putaway Rule | `stock.putaway.rule` | P2 | Aturan lokasi simpan otomatis saat penerimaan |
| MD-084 | Quality Inspection Template | Stock/Purchase | G | Quality Inspection Template | Quality Control Point (modul QC) | P2 | Parameter pemeriksaan mutu saat terima/kirim |
| MD-085 | Driver & Vehicle | Stock | G | Driver, Vehicle | Fleet | P2 | Pengemudi dan kendaraan untuk Delivery Trip |
| MD-086 | Gudang project (penanda) | Stock | PT | (custom) | (custom) | P0 | Daftar project yang boleh memakai gudang; diturunkan dari penugasan PT–Project (mirip R-BANK-02) |
| MD-087 | Alasan penyesuaian stok | Stock | G | — (pakai remarks) | Scrap reason / Inventory adjustment reason | P0 | Alasan opname/penyesuaian (hilang, rusak, kedaluwarsa, salah hitung) dengan akun beban terkait |

### 3.6 Parameter modul (konfigurasi, bukan master)

CFG-PU07, CFG-PU10, dan CFG-ST08 adalah **batas persetujuan**. Nilainya di bawah menjadi isian awal alur; perubahannya dilakukan di SCR-59 (DOC-25 K73).

Nilai di bawah adalah **default yang ditetapkan (7 Des 2026)**; pemegang `ops_settings.manage` dapat mengubahnya untuk grup atau per PT tanpa perubahan sistem. Perubahan yang melonggarkan pemeriksaan atau mengubah jurnal disetujui pemegang `ops_settings.approve` (DOC-25 K74). Kepala Procurement melihatnya tanpa hak ubah (DOC-25 K76).

| Kelompok | Padanan | Isi utama (default ditetapkan) |
|---|---|---|
| **CFG-SL** Pengaturan penjualan (**dipakai setelah go-live**, DOC-25 K35) | Selling Settings / Sales Settings | CFG-SL01 Sales Order wajib sebelum Delivery Note (Ya) · CFG-SL02 Delivery Note wajib sebelum Sales Invoice untuk barang stok (Ya, juga bila pelanggan sudah membayar) · CFG-SL03 cek batas kredit di Sales Order (Peringatan; blokir opsional per PT) · CFG-SL04 boleh jual di bawah harga price list (Tidak tanpa approval `price.override`) · CFG-SL05 penomoran SO/DN · CFG-SL06 toleransi lebih kirim terhadap SO (0%) · CFG-SL07 Sales Invoice dengan update stok / penjualan kounter (Tidak; Ya untuk PT unit gym bila POS terintegrasi) · CFG-SL08 batas diskon Supervisor Lokasi (kosong: Supervisor memutuskan, DBO diberi tahu) |
| **CFG-PU** Pengaturan pembelian | Buying Settings / Purchase Settings | CFG-PU01 Material Request wajib sebelum PO (Ya, di atas batas CFG-PU02) · CFG-PU02 batas nilai wajib PO barang/material (acuan Rp 500.000, diatur Finance; yang sudah dibayar staf diperingatkan, DOC-25 K85) · CFG-PU13 estimasi pengeluaran non-PO (Rp 500.000, tidak memblokir; 16 Des 2026) · CFG-PU03 Purchase Receipt wajib sebelum Purchase Invoice barang stok (Ya, kecuali PO bertermin CBD) · CFG-PU04 toleransi lebih terima (0%) · CFG-PU05 penomoran MR/PO/PR · CFG-PU06 toleransi selisih harga PI terhadap PO/PR (0%) · CFG-PU07 ambang persetujuan **SPK** tingkat Dirut Grup (Rp 50.000.000; SPK ≥ nilai ini mendapat persetujuan tambahan Pak Gun; diubah 15 Des 2026) · CFG-PU10 ambang persetujuan PO tingkat Kepala Procurement (Rp 5.000.000; di bawahnya selesai di SPV; tingkat tertinggi PO) · CFG-PU11 minimal 3 penawaran untuk vendor baru · CFG-PU12 termin material CBD/COD/TOP tanpa DP · CFG-PU08 akrual beban barang non-stok saat penerimaan, D beban / K 2150 (Ya, mengikuti GFC) · CFG-PU09 pembuat PO boleh men-submit PR untuk PO yang sama (Ya; OPS-SOD-08 nonaktif) |
| **CFG-ST** Pengaturan stok | Stock Settings / Inventory Settings | CFG-ST01 metode valuasi default (Moving Average, kunci item + gudang + project) · CFG-ST02 izinkan stok negatif (Tidak) · CFG-ST03 persediaan perpetual (Ya) · CFG-ST04 batas kapitalisasi barang jenis aset (Rp 500.000, mengikuti praktik GFC) · CFG-ST05 frekuensi opname dan pembekuan transaksi saat opname · CFG-ST06 lacak batch/serial aktif · CFG-ST07 batas hari transaksi stok mundur tanggal tanpa `stock.backdate` (7 hari) · CFG-ST08 ambang nilai selisih opname yang butuh persetujuan tambahan `CONTROLLER` (**Perlu konfirmasi**: belum ada nilai default) |

---

## 4. Spesifikasi master inti

Kolom **ERPNext** dan **Odoo** menunjukkan field pembanding. **W** = wajib.

### 4.1 Item (MD-060)

| Field | Tipe | W | Aturan | ERPNext | Odoo |
|---|---|---|---|---|---|
| item_code | teks, unik | W | Kode unik grup; manual atau penomoran per Item Group. Tidak dapat diubah setelah dipakai | item_code | default_code |
| item_name | teks | W | Nama tampil | item_name | name |
| item_group_id | FK MD-061 | W | Harus node daun (bukan grup) | item_group | categ_id |
| item_kind | pilihan | W | **STOCK** (dilacak di buku stok) · **NON_STOCK** (jasa atau habis pakai langsung dibebankan) · **FIXED_ASSET** (menjadi aset tetap saat diterima). Dikunci setelah transaksi. Bahan bangunan proyek properti selalu STOCK (DOC-25 K44) | is_stock_item, is_fixed_asset | type / detailed_type (consu, service, product) |
| is_sales_item / is_purchase_item | ya/tidak | W | Menentukan muncul di dokumen jual/beli | is_sales_item, is_purchase_item | sale_ok, purchase_ok |
| stock_uom_id | FK MD-001 | W | Satuan stok; dikunci setelah transaksi | stock_uom | uom_id |
| purchase_uom_id / sales_uom_id | FK MD-001 | | Default satuan beli/jual; wajib ada konversi ke stock_uom | purchase_uom, sales_uom | uom_po_id |
| uom_conversions | anak MD-003 | | Faktor > 0; satuan stok = 1 | uoms | — |
| brand_id | FK MD-062 | | | brand | — |
| valuation_method | pilihan | | MOVING_AVERAGE (default CFG-ST01) atau FIFO; dikunci setelah transaksi | valuation_method | cost_method (kategori) |
| has_batch_no / has_serial_no | ya/tidak | | Hanya untuk STOCK; dikunci setelah transaksi | has_batch_no, has_serial_no | tracking |
| shelf_life_days | angka | | Untuk batch kedaluwarsa | shelf_life_in_days | expiration_time |
| item_tax_template_id | FK MD-006 | | Bila kosong, ikut Item Group | taxes | taxes_id, supplier_taxes_id |
| asset_category_id | FK MD-072 | | Wajib bila FIXED_ASSET | asset_category | — |
| standard_selling_rate / last_purchase_rate | uang | | Informasi; harga resmi di Item Price | standard_rate, last_purchase_rate | list_price, standard_price |
| min_order_qty, safety_stock, lead_time_days | angka | | Untuk perencanaan pembelian | min_order_qty, safety_stock, lead_time_days | (supplierinfo) |
| allowed_company_ids | daftar PT | | Kosong = semua PT (D-OPS-01) | — | company_id |
| item_defaults | anak MD-063 | | Satu baris per PT | item_defaults | property per company |
| barcodes | anak MD-065 | | Unik di seluruh grup | barcodes | barcode |
| description, image | teks, file | | | description, image | description, image_1920 |
| disabled | ya/tidak | | Pengganti hapus (D-OPS-10) | disabled | active |

### 4.2 Item Group (MD-061)

| Field | Tipe | W | Aturan | ERPNext | Odoo |
|---|---|---|---|---|---|
| code, name | teks | W | Kode unik | item_group_name | name |
| parent_id | FK diri | | Pohon; akar "Semua Barang" | parent_item_group | parent_id |
| is_group | ya/tidak | W | Grup tidak dapat dipilih di Item | is_group | — |
| defaults per PT | anak | | Gudang default, akun pendapatan, akun beban/HPP, akun persediaan; diwarisi Item bila Item Default kosong | item_group_defaults | property_account_* |
| item_tax_template_id | FK MD-006 | | Diwarisi Item | taxes | — |

### 4.3 UOM dan konversi (MD-001–MD-003)

| Field | Tipe | W | Aturan |
|---|---|---|---|
| uom.code, name | teks | W | Unik (PCS, BTL, KG, UNIT, JAM, PAKET) |
| uom.must_be_whole_number | ya/tidak | W | Qty tidak boleh pecahan (pcs, unit) |
| uom.uom_category_id | FK MD-002 | | Konversi hanya dalam kategori yang sama (nama kolom mengikuti DOC-20) |
| conversion (global) | dari, ke, faktor | | Faktor > 0, mis. 1 LUSIN = 12 PCS |
| conversion (per item) | item, uom, faktor ke stock_uom | | Mengalahkan konversi global; mis. 1 DUS = 24 BTL untuk barang tertentu |

**Daftar UOM standar awal (16 Des 2026, DOC-25 §5 A9).** Master dapat ditambah kapan saja oleh `ITEM_MANAGER`; yang dikunci hanya kode dan aturan desimal.

| Kategori | UOM (kode) | Bilangan bulat? |
|---|---|---|
| Jumlah | PCS, UNIT, SET, BOX, PAK, DUS, LUSIN, LEMBAR, BATANG, ROLL, SAK, BTL | Ya |
| Berat | KG, TON, GRAM | Tidak (2–3 desimal) |
| Volume | LITER, M3 | Tidak (2–3 desimal) |
| Panjang / luas | M, M2 | Tidak (2 desimal) |
| Proyek / jasa | LS (lumpsum), TITIK, KAVLING, JAM, HARI, PAKET | LS, TITIK, KAVLING, PAKET: Ya; JAM, HARI: Tidak |

### 4.4 Item Default (MD-063), satu baris per PT

| Field | W | Aturan |
|---|---|---|
| company_id | W | Satu baris per PT per Item |
| default_warehouse_id | | Gudang milik PT yang sama |
| income_account_id | | Akun pendapatan (default 4130 Penjualan barang atau 4110 untuk jasa) |
| expense_account_id | | Untuk NON_STOCK: akun beban (5210 dsb.). Untuk STOCK: akun HPP (5120) |
| default_price_list_id / default_supplier_id | | Opsional |
| default_project_id | | Opsional; project harus ditugaskan ke PT (ACC-VAL-033) |

Urutan pengambilan akun saat transaksi: Item Default (PT) → Item Group default (PT) → akun default PT di pengaturan modul. Pola yang sama dipakai ERPNext.

### 4.5 Price List dan Item Price (MD-029, MD-064)

| Field | W | Aturan |
|---|---|---|
| price_list.code, name | W | Unik; mis. "Harga Jual Umum", "Harga Member", "Harga Beli Standar" |
| price_list.type | W | SELLING / BUYING (boleh keduanya) |
| price_list.currency | W | IDR (baseline single currency) |
| price_list.price_not_uom_dependent | | Bila Ya, harga dihitung per satuan stok lalu dikonversi |
| price_list.allowed_company_ids | | Kosong = semua PT |
| item_price.item_id, price_list_id, uom_id, rate | W | Rate ≥ 0 |
| item_price.valid_from / valid_to | | Tidak tumpang tindih untuk kombinasi item + price list + uom + pelanggan/pemasok yang sama |
| item_price.customer_id / supplier_id | | Harga khusus pihak tertentu (opsional) |

### 4.6 Customer (MD-020)

| Field | Tipe | W | Aturan | ERPNext | Odoo |
|---|---|---|---|---|---|
| customer_code | teks, unik | W | Penomoran CUST-.##### | name (naming series) | ref |
| customer_name | teks | W | Peringatan duplikat bila nama atau NPWP sama | customer_name | name |
| customer_type | pilihan | W | COMPANY / INDIVIDUAL | customer_type | company_type |
| customer_group_id | FK MD-021 | W | Node daun | customer_group | category_id |
| territory_id | FK MD-022 | | | territory | — |
| tax_id (NPWP) / national_id (NIK) | teks | | Standar DJP (PMK 136/2023): NPWP 16 digit numerik; orang pribadi penduduk memakai NIK; NITKU 22 digit (NPWP + 6 digit tempat usaha) disimpan per alamat pihak (`tax_location_code`). Diputuskan 16 Des 2026 (OQ-OPS-11) | tax_id | vat |
| tax_template_id | FK MD-007 | | Pajak penjualan default (nama kolom mengikuti DOC-20) | tax_category | property_account_position_id |
| payment_terms_template_id | FK MD-004 | | Default dari Customer Group | payment_terms | property_payment_term_id |
| default_price_list_id | FK MD-029 | | Default dari Customer Group | default_price_list | property_product_pricelist |
| default_sales_person_id | FK MD-023 | | | sales_team | user_id |
| accounts | anak MD-025 | | Akun piutang per PT; kosong = default PT (1120) | accounts | property_account_receivable_id |
| credit_limits | anak MD-026 | | Batas per PT | credit_limits | credit_limit |
| is_internal_customer / represents_company_id | ya/tidak, FK COMPANY | | Pelanggan yang mewakili PT lain dalam grup; transaksinya otomatis menjadi transaksi antar-PT (D-OPS-09) | is_internal_customer, represents_company | — |
| allowed_company_ids | daftar PT | | Kosong = semua PT | companies | company_id |
| primary_address_id / primary_contact_id | FK MD-012/013 | | | customer_primary_address | child_ids |
| print_locale | pilihan bahasa aktif (CFG-A08) | | Bahasa dokumen cetak dan email ke pelanggan; kosong = CFG-A09 (P1, FR-065) | language | lang |
| disabled | ya/tidak | | | disabled | active |

### 4.7 Supplier (MD-040)

| Field | Tipe | W | Aturan | ERPNext | Odoo |
|---|---|---|---|---|---|
| supplier_code | teks, unik | W | Penomoran SUP-.##### (GFC memakai SUP-001) | name | ref |
| supplier_name | teks | W | Peringatan duplikat nama/NPWP | supplier_name | name |
| supplier_type | pilihan | W | COMPANY / INDIVIDUAL | supplier_type | company_type |
| supplier_group_id | FK MD-041 | W | Node daun | supplier_group | category_id |
| tax_id (NPWP) | teks | | NPWP 16 digit; NITKU 22 digit per alamat pihak (standar DJP, diputuskan 16 Des 2026, OQ-OPS-11). Perorangan memakai NIK, yang hanya terbuka untuk pemegang `supplier.identity`. Data wajib tiap jenis pemasok: DOC-18 BR-OPS-050 (DOC-25 K91) | tax_id | vat |
| payment_terms_template_id | FK MD-004 | | Default dari Supplier Group | payment_terms | property_supplier_payment_term_id |
| default_price_list_id | FK MD-029 | | Buying price list | default_price_list | property_product_pricelist (vendor) |
| bank_accounts | anak MD-027 | | Bank, nomor rekening, atas nama; dipakai saat Payment Entry | Bank Account | bank_ids |
| accounts | anak MD-025 | | Akun utang per PT; kosong = default PT (2110) | accounts | property_account_payable_id |
| is_internal_supplier / represents_company_id | | | Pemasok yang mewakili PT lain (D-OPS-09) | is_internal_supplier, represents_company | — |
| on_hold / hold_type | ya/tidak, pilihan | | Blokir PO dan/atau pembayaran | on_hold, hold_type | — |
| allowed_company_ids | daftar PT | | Kosong = semua PT | companies | company_id |
| primary_address_id / primary_contact_id | | | | supplier_primary_address | child_ids |
| print_locale | pilihan bahasa aktif (CFG-A08) | | Bahasa PO yang dicetak/dikirim ke pemasok; kosong = CFG-A09 (P1, FR-065) | language | lang |
| disabled | ya/tidak | | | disabled | active |

### 4.8 Customer Group, Supplier Group, Territory, Sales Person (MD-021, MD-041, MD-022, MD-023)

Semuanya pohon (parent_id + is_group), node grup tidak dapat dipilih di dokumen. Default yang diwarisi ke pihak:

| Master | Default yang diwarisi |
|---|---|
| Customer Group | price list, payment terms, akun piutang per PT (batas kredit hanya per pelanggan per PT, tidak diwarisi; QD-OPS-16) |
| Supplier Group | payment terms, akun utang per PT |
| Territory | (tidak ada default akuntansi); target penjualan P2 |
| Sales Person | atasan (parent), persen komisi (P2), pengguna aplikasi terkait |

### 4.9 Party Account dan Credit Limit (MD-025, MD-026)

| Field | W | Aturan |
|---|---|---|
| party_type | W | CUSTOMER / SUPPLIER (untuk default kelompok: CUSTOMER_GROUP / SUPPLIER_GROUP, DOC-20) |
| customer_id / supplier_id | W (tepat satu) | FK eksplisit ke MD-020 atau MD-040 sesuai `party_type`; tepat satu terisi (CHECK, DR-OPS-031). Default kelompok memakai `customer_group_id` / `supplier_group_id`. Menggantikan `party_id` v0.1 (QD-OPS-13) |
| company_id | W | Satu baris per PT |
| account_id | W | Harus akun bertipe Receivable (pelanggan) atau Payable (pemasok) di COA tunggal; bukan akun antar-PT 1130/2140 kecuali pihak internal |
| credit_limit (khusus pelanggan) | | ≥ 0; 0 = tanpa batas |
| bypass_credit_limit_check_at_sales_order | | Bila Ya, cek hanya saat Sales Invoice |

### 4.10 Warehouse (MD-080) dan Warehouse Type (MD-081)

| Field | Tipe | W | Aturan | ERPNext | Odoo |
|---|---|---|---|---|---|
| warehouse_code | teks | W | Unik per tenant; format `<kode PT>-<nama>`, mis. `A1-UTAMA`, `C1A-UTAMA` (§7) | name (dengan singkatan company) | code |
| warehouse_name | teks | W | | warehouse_name | name |
| company_id | FK COMPANY | W | **Dikunci** setelah ada mutasi stok (D-OPS-03) | company | company_id |
| parent_id / is_group | | W | Gudang grup tidak menyimpan stok; stok hanya di node daun | parent_warehouse, is_group | location_id (parent), usage = view |
| warehouse_type_id | FK MD-081 | W | STORAGE / TRANSIT / DAMAGED / CONSIGNMENT / LOANABLE (barang pinjaman, OQ-OPS-08) | warehouse_type | usage (internal, transit, inventory) |
| stock_account_id | FK ACCOUNT | | Akun persediaan; default 1150 (dapat dipecah per gudang) | account | property_stock_valuation_account_id (kategori) |
| default_project_id | FK ORG_UNIT | | Project default untuk dokumen dari gudang ini | — (custom) | — |
| allowed_project_ids | turunan | | Project yang ditugaskan ke PT pemilik (MD-086) | — | — |
| in_transit_warehouse_id | FK diri | | Untuk transfer dua langkah | default_in_transit_warehouse | transit location |
| address_id | FK MD-012 | | | address | partner_id |
| disabled | | | Hanya bila saldo stok nol | disabled | active |

### 4.11 Payment Terms (MD-004), Mode of Payment (MD-005)

| Master | Field inti | Aturan |
|---|---|---|
| Payment Terms Template | code, name, baris termin: persen/porsi, due_days atau due_rule (setelah tanggal faktur / akhir bulan), diskon bayar cepat (P2) | Total porsi = 100%. Contoh: TUNAI (0 hari 100%), NET30, DP30-NET30 (30% di muka, 70% 30 hari) |
| Mode of Payment | code, name, type (BANK / CASH / GENERAL), akun default per PT | Akun default harus rekening 1112.nn (BANK) atau kas kecil 1111 (CASH) milik PT yang sama (ACC-VAL-039) |

### 4.12 Template pajak (MD-006–MD-008)

| Field | Aturan |
|---|---|
| tax_lines: jenis (PPN, PPh bila modul pajak aktif), akun, tarif, dasar (DPP / nilai lain) | Tarif PPN diambil dari daftar tarif pajak menurut kelas dan tanggal pajak (CFG-P07: 12% × 11/12 = 11%, DOC-25 K75); akun 2130 (keluaran) dan 1140 (masukan) |
| included_in_price | Harga termasuk pajak atau belum |
| Item Tax Template mengalahkan tarif template dokumen untuk barang tertentu (dibebaskan / tidak dipungut) | Pola ERPNext |

### 4.13 Batch dan Serial No (MD-070, MD-071)

| Field | Aturan |
|---|---|
| batch_no, item_id, manufacturing_date, expiry_date, supplier_id | Batch unik per item; kedaluwarsa memblokir pengeluaran (peringatan bila CFG-ST06) |
| serial_no, item_id, status (ACTIVE / DELIVERED / INACTIVE), warehouse saat ini | Unik per item; qty per serial = 1 |

---

## 5. Aturan dan validasi master data

Kode pesan baru untuk modul operasional memakai seri **OPS-VAL-xxx** (seri ACC-VAL tetap milik Accounting).

| Kode | Aturan | Pemicu |
|---|---|---|
| OPS-VAL-001 | Kode master (item, customer, supplier, warehouse, price list) unik di tenant | Simpan master |
| OPS-VAL-002 | Master yang sudah dipakai transaksi tidak dapat dihapus; gunakan nonaktif | Hapus master |
| OPS-VAL-003 | Field terkunci (UOM stok, jenis barang, metode valuasi, batch/serial, PT gudang) tidak dapat diubah setelah ada transaksi | Ubah master |
| OPS-VAL-004 | Faktor konversi UOM harus > 0 dan dalam kategori UOM yang sama | Simpan konversi |
| OPS-VAL-005 | Node grup (Item Group, Customer/Supplier Group, Territory, Warehouse grup) tidak dapat dipilih di dokumen | Simpan master/dokumen |
| OPS-VAL-006 | Akun di Item Default / Party Account harus bertipe sesuai (Income, Expense/COGS, Stock, Receivable, Payable) dan akun posting | Simpan master |
| OPS-VAL-007 | Gudang, rekening, dan akun di satu dokumen harus milik PT dokumen (padanan ACC-VAL-039) | Simpan dokumen |
| OPS-VAL-008 | Barang jenis FIXED_ASSET wajib Asset Category; barang STOCK wajib akun persediaan (dari gudang/Item Group/PT) | Simpan Item |
| OPS-VAL-009 | Harga pada Item Price tidak tumpang tindih untuk kombinasi yang sama | Simpan harga |
| OPS-VAL-010 | Barcode unik di tenant | Simpan Item |
| OPS-VAL-011 | Peringatan kemungkinan duplikat pihak bila nama mirip atau NPWP sama | Simpan Customer/Supplier |
| OPS-VAL-012 | Gudang dengan saldo stok ≠ 0 tidak dapat dinonaktifkan | Nonaktifkan gudang |
| OPS-VAL-013 | Pihak internal (represents_company) tidak boleh mewakili PT pemilik dokumen itu sendiri | Simpan Customer/Supplier |
| OPS-VAL-014 | Barang/pihak/price list yang dibatasi ke PT tertentu tidak dapat dipakai PT lain | Simpan dokumen |

---

## 6. Tambahan COA (D-OPS-05, D-OPS-06) — Usulan

Status: **Usulan** (diubah 16 Des 2026, DOC-25 §5). Perilaku sistem (peran akun penampung, persediaan, selisih) ditetapkan; kode dan nama akun belum disepakati Accounting dan dapat disesuaikan di workshop COA (Configuration Workbook §2.D.1) tanpa mengubah perilaku sistem.

| Kode | Akun | Tipe | Dipakai oleh |
|---|---|---|---|
| 1111 | Kas kecil (di bawah 1110) | Cash | Belanja langsung sumber dana kas kecil; Mode of Payment tipe CASH |
| 1150 | Persediaan barang | Stock | Gudang (akun persediaan default) |
| 1160 | Uang muka pembelian | Asset | Payment Entry uang muka ke pemasok (P1) |
| 2150 | Barang diterima belum ditagih | Stock Received But Not Billed | Purchase Receipt barang STOCK (dan non-stok bila CFG-PU08 = Ya) ↔ Purchase Invoice |
| 2155 | Aset diterima belum ditagih | Asset Received But Not Billed | Penerimaan barang FIXED_ASSET ≥ CFG-ST04: D 1210 / K 2155 (**bukan** 2150) ↔ Purchase Invoice D 2155 |
| 2160 | Utang penggantian karyawan | Payable | Belanja langsung dengan uang pribadi: K 2160; penggantian lewat Payment Entry D 2160 / K 1112.nn |
| 3900 | Saldo awal sementara | Equity | Lawan Stock Reconciliation Opening (D 1150 / K 3900) dan impor saldo awal GL; wajib nol setelah cut-over (FD-13) |
| 4130 | Pendapatan penjualan barang | Income | Sales Invoice barang |
| 5120 | Harga pokok penjualan barang | COGS | Delivery Note barang stok |
| 5230 | Selisih dan penyesuaian persediaan | Stock Adjustment | Opname, barang rusak/hilang, akun lawan default Stock Entry penerimaan lain |
| 5240 | Selisih pembulatan | Expense (round-off) | Akun round-off Company untuk selisih pembulatan voucher dokumen operasional |

Uang muka dari pelanggan, termasuk pembayaran penuh sebelum barang dikirim (DOC-25 K22), memakai **2123 Uang muka pelanggan lainnya** (DOC-25 K98; semula 2120, yang kini menjadi akun grup); untuk properti memakai 2121 Titipan booking fee dan 2122 Uang muka PPJB (slot disetujui 16 Des 2026). Kodenya masih dapat diganti di workshop COA (TA-16). Master penjualan unit properti (tipe unit, unit, jenis hak, jenis akad, alasan batal) dimodelkan di DOC-20 §4.9 dan didaftar di [daftar pengaturan](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Daftar-Pengaturan-Master-Dulu.md) §2; nomor MD-nya belum diberikan (DOC-25 K30).

---

## 7. Penomoran dan kode (ditetapkan sebagai default, 7 Des 2026)

| Objek | Pola | Contoh |
|---|---|---|
| Item | Nomor urut dengan awalan kelompok besar, `<awalan>-.######`; jenis barang dibaca dari kategorinya (DOC-25 K80, K98, terbuka untuk koreksi Procurement dan Accounting) | `MAT-000123` (material). Kode seperti `MNM-0001` di dokumen lain hanya contoh lama |
| Customer | `CUST-.#####` | `CUST-00045` |
| Supplier | `SUP-.#####` | `SUP-00007` |
| Warehouse | `<kode PT>-<nama>` | `A1-UTAMA`, `C3A-PROYEK-E2` |
| Price List | teks bebas unik | `JUAL-UMUM`, `JUAL-MEMBER`, `BELI-STD` |

Dokumen transaksi memakai seri per PT seperti voucher (NUMBERING_SERIES, QD-005), mis. `SO/{FY}/{#####}`, `PO/{FY}/{#####}`, `DN/…`, `PR/…`, `MR/…`, `SE/…`. **Diubah 15 Des 2026 untuk procurement (DOC-18 FR-PU-020, CFG-PU05):** Purchase Request `{###}/{MM}/PR/{kode cabang}/{FY}` dan PO mengikuti nomor Purchase Request; urutannya per PT dan cabang, dan mulai ulang tiap tahun buku (DOC-25 K98, terbuka untuk koreksi Procurement).

---

## 8. Hak akses master data (ditetapkan, pola ERPNext)

Sejak 8 Des 2026 hak master diberikan lewat **kode permission** (definisi FSD §3.2), bukan nama role, sehingga role kustom dapat diberi hak yang sama. Kolom role menunjukkan pemegang default.

| Role default | Hak master | Permission | Catatan |
|---|---|---|---|
| `ITEM_MANAGER` | Buat/ubah Item, Item Group, Brand, UOM, Item Price, Batch | `item.manage` | Grup |
| `SALES_MASTER_MANAGER` | Customer, Customer Group, Territory, Sales Person; menyetujui draft pelanggan | `customer.manage` | Grup |
| | Price List jual, Pricing Rule | `sales_price.manage` | Grup; sensitif |
| `PURCHASE_MASTER_MANAGER` | Supplier, Supplier Group, Item Supplier; menyetujui draft pemasok | `supplier.manage` | Grup |
| | Price List beli | `purchase_price.manage` | Grup; sensitif |
| `STOCK_MANAGER` | Warehouse, Warehouse Type, Stock Entry Type, Item Reorder | `warehouse.manage` | Per PT (scope Company) |
| `FIN_ADMIN` (sudah ada) | Item Default dan Item Group Default (akun), Party Account, Mode of Payment, template dan tarif pajak, Payment Terms — di layar SCR-58 | `finance_default.manage` | Per PT; sensitif |
| `SALES_USER` / `PURCHASE_USER` | Buat pelanggan / pemasok baru sebagai draft bila diizinkan CFG | `customer.draft` / `supplier.draft` | |
| Semua role operasional dan Accounting | Baca master yang diizinkan untuk PT dalam scope | `master_data.view` | |

Perubahan master tercatat di audit (siapa, kapan, nilai sebelum/sesudah), seperti AUDIT_EVENT Accounting.

### 8.1 Permission transaksi dan pengaturan modul operasional (resmi, 7 Des 2026)

Permission berikut didefinisikan di DOC-18 §3.2 dan ditetapkan resmi; matriks role × permission default mengikuti DOC-18 §3.3 dan Configuration Workbook (CFG-J). Sensitif = wajib tercatat di AUDIT_EVENT dengan alasan.

| Permission | Deskripsi | Sensitif | Role default |
|---|---|---|---|
| `quotation.manage` | Buat, ubah, submit Quotation | Tidak | SALES_USER, SALES_MANAGER |
| `sales_order.create` / `sales_order.submit` | Buat draft / submit Sales Order | Tidak | SALES_USER, SALES_MANAGER |
| `sales_order.close` | Menutup sisa SO, membatalkan SO | Tidak | SALES_MANAGER |
| `price.override` | Menyetujui harga jual di bawah price list atau diskon di atas batas | Ya | SALES_MANAGER (Supervisor Lokasi, sampai batas CFG-SL08); BU_APPROVER (DBO, di atas batas) |
| `credit_limit.override` | Meloloskan SO yang melampaui batas kredit | Ya | BU_APPROVER (DBO) |
| `delivery_note.submit` | Submit Delivery Note | Tidak | STOCK_USER, STOCK_MANAGER |
| `sales_return.submit` | Submit DN retur dan meminta credit note | Ya | SALES_MANAGER, STOCK_MANAGER |
| `sales_invoice.submit` | Submit Sales Invoice (Accounting) | Tidak | ACCOUNTANT |
| `material_request.create` / `material_request.approve` | Ajukan / setujui Purchase Request (MR) | Tidak / Ya | pemohon / PROJECT_MANAGER (diubah 15 Des 2026); departemen HO: DEPT_SUPERVISOR lalu DEPT_MANAGER (17 Des 2026, DOC-25 K7) |
| `supplier_quotation.manage` | Kelola Supplier Quotation | Tidak | PURCHASE_USER, PURCHASE_MANAGER |
| `purchase_order.create` / `purchase_order.approve` | Buat dan submit / setujui PO | Tidak / Ya | PURCHASE_USER / PURCHASE_SUPERVISOR (tingkat 1), PURCHASE_MANAGER (tingkat 2, ≥ CFG-PU10); GROUP_DIRECTOR tidak lagi (15 Des 2026) |
| `purchase_receipt.submit` | Submit Purchase Receipt dan retur | Tidak | PURCHASE_USER, PURCHASE_SUPERVISOR, STOCK_USER, STOCK_MANAGER, QC, LOGISTICS_ADMIN (DOC-18 §3.3–§3.4) |
| `purchase_invoice.create` / `purchase_invoice.verify` | Input faktur / verifikasi dan submit faktur (Accounting) | Tidak / Ya | PURCHASE_USER, ACCOUNTANT / ACCOUNTANT |
| `direct_purchase.create` / `direct_purchase.approve` | Ajukan / mengetahui belanja langsung | Tidak / Ya | staf dan DBO / PURCHASE_MANAGER (barang), BU_APPROVER pada langkah DBO jenis biaya (DOC-25 K4, K77) (diubah 15 Des 2026; dana diotorisasi APPROVER lewat Voucher Pengeluaran) |
| `purchase_order.dispatch_status`, `material_onsite.upload`, `vendor_verification.manage`, `spk.create`, `spk.approve`, `spk.clause_override`, `progress_opname.submit`, `disbursement_voucher.create/.acknowledge/.verify/.authorize` | Permission procurement baru (usulan 15 Des 2026) | lihat DOC-18 §3.2 | pemegang default di DOC-18 §3.4 |
| `payment_entry.create` / `payment_entry.submit` | Buat / submit Payment Entry (approval mengikuti FD-09) | Tidak / Ya | FINANCE_OFFICER (menyetujui: APPROVER lewat `voucher.approve`) |
| `payment_entry.verify` | Verifikasi pengeluaran sebelum dibayar (Accounting) | Ya | ACCOUNTANT |
| `stock_entry.create` / `stock_entry.submit` | Buat / submit Stock Entry intra-PT | Tidak | STOCK_USER, STOCK_MANAGER |
| `stock_entry.allocate_unit` | Membagi pemakaian bahan bangunan ke unit atau Kawasan (DOC-25 K44) | Tidak | LOGISTICS_ADMIN |
| `purchase_invoice.allocate_unit` (usulan) | Membagi biaya upah, kontraktor, dan alat ke unit atau Kawasan (DOC-25 K96) | Tidak | LOGISTICS_ADMIN |
| `expense_type.manage` (usulan) | Mengelola jenis biaya; perubahan yang dijaga disetujui CONTROLLER (DOC-25 K96) | Ya | FIN_ADMIN |
| `budget.manage` / `budget.approve` (usulan) | Mengisi dan merevisi RAB, kategori, nilai SPK dan belanja lama / menyetujui versi RAB (DOC-25 K47, K72) | Tidak / Ya | FINANCE_OFFICER / BU_APPROVER (DBO) |
| `stock_transfer.intercompany` | Submit transfer antar-PT | Ya | STOCK_MANAGER |
| `stock_reconciliation.create` / `stock_reconciliation.verify` / `stock_reconciliation.approve` | Input hitung / verifikasi hitung / setujui dan posting opname | Tidak / Ya / Ya | STOCK_USER / STOCK_MANAGER / ACCOUNTING_MANAGER; CONTROLLER (setujui, hanya tingkat tambahan di atas CFG-ST08, DOC-25 K77). **Diputuskan 16 Des 2026:** penyetuju tingkat pertama = Manager Accounting, kepala gudang hanya memverifikasi hitung; role `ACCOUNTING_MANAGER`, kepala gudang memegang `stock_reconciliation.verify` (DOC-25 TA-07b) |
| `stock.backdate` | Submit transaksi stok lebih mundur dari CFG-ST07 | Ya | STOCK_MANAGER |
| `stock.repost` | Menjalankan ulang repost valuasi secara manual | Ya | STOCK_MANAGER |
| `ops_settings.manage` | Mengubah semua pengaturan operasional dan properti | Ya | FIN_ADMIN |
| `ops_settings.approve` | Menyetujui perubahan pengaturan yang dijaga dan tarif pajak (DOC-25 K74, K75) | Ya | CONTROLLER |
| `ops_settings.view` | Melihat pengaturan pembelian dan stok tanpa hak ubah (DOC-25 K76; nama kode **Usulan**) | Tidak | PURCHASE_MANAGER, AUDITOR |

---

## 9. Migrasi dan impor master data

| Urutan | Master | Sumber awal | Catatan |
|---|---|---|---|
| 1 | UOM, kategori, konversi global | Workshop | Daftar baku |
| 2 | Item Group, Brand, Customer/Supplier Group, Territory, Warehouse Type, Stock Entry Type | Workshop | Pohon dibuat sebelum data anak |
| 3 | Warehouse per PT | Workshop + data PT | Setelah Company dan project ada |
| 4 | Payment Terms, Mode of Payment, template pajak | Finance | Akun per PT dari COA tunggal |
| 5 | Item + Item Default + konversi + barcode | Sistem berjalan (mis. GFC `products`) dan spreadsheet unit lain | Dedup kode dan nama |
| 6 | Customer, Supplier + alamat, kontak, rekening, akun | Sistem berjalan (GFC `supplier`) dan daftar unit | Dedup NPWP |
| 7 | Price List + Item Price | Daftar harga berjalan | |
| 8 | Saldo awal stok per gudang | Opname cut-over | Lewat Stock Reconciliation Opening (bukan input langsung) per gudang dan project, membentuk jurnal D 1150 / K 3900 Saldo awal sementara; impor saldo awal GL (FD-13) tidak boleh memuat akun 1150 (BR-OPS-028 DOC-18); 3900 wajib nol setelah cut-over |
| 9 | Unit properti, pembeli berjalan, dan biaya awal unit | Tim Properti, Tim Teknik, Accounting | Tanpa jurnal. Tipe unit lalu unit lewat SCR-57; pembeli berjalan dan jadwal bayarnya lewat SCR-14, setelah pelanggan (urutan 6) dan persetujuan proyek (DOC-25 K97, DOC-10 §3.20–§3.23). Dicocokkan dengan saldo awal 2121, 2122, dan 146x (DOC-25 K30, K46) |
| 10 | Faktur belum lunas, retensi, utang karyawan, dan uang muka vendor | Finance dan Accounting tiap PT | Dimuat rinci per pihak, lawan 3900 (DOC-25 K49, DOC-10 §3.7A). Pemasok dan pelanggan (urutan 6) harus sudah ada |

Setiap impor memakai template CSV, mode uji (validasi tanpa simpan), laporan error per baris, dan audit, mengikuti pola impor saldo awal (FD-13).

### 9.1 Pemetaan dari sistem GFC berjalan (AS-IS)

Dokumen acuan tim menunjukkan unit **Granada Fitness Center (GFC)** sudah memakai modul inventory sendiri. GFC adalah unit gym grup milik **PT A1 (GYM)** (nama dummy); contoh project-nya Project A1 (GYM). Gym adalah **BU tersendiri** (ditetapkan 12 Des 2026, OQ-FIN-02 ditutup); project Gym berikutnya berada di BU yang sama.

| Tabel GFC | Master tujuan | Catatan pemetaan |
|---|---|---|
| `products` (jenis: dijual / habis_pakai / aset / pinjaman, satuan, kelompok_aset, umur_bulan, akun_beban) | Item (MD-060) + Item Default (MD-063) | dijual → STOCK + is_sales_item; habis_pakai → STOCK atau NON_STOCK sesuai `lacak_stok`; aset → FIXED_ASSET + Asset Category dari `kelompok_aset`/`umur_bulan`; **pinjaman** → STOCK di gudang khusus barang pinjaman (OQ-OPS-08) |
| `supplier` (kode SUP-001, NPWP, rekening) | Supplier (MD-040) + Party Bank Account (MD-027) | Kode dipertahankan bila unik |
| `clubs` (cabang) | Sub-project di bawah project terkait (DOC-25 K27) dan Warehouse per cabang | Satu gudang utama per cabang |
| `payment_accounts` | Rekening PT (BANK_ACCOUNT) + Mode of Payment | Sudah di modul Accounting |
| `expense_categories.akun_kode` | Item NON_STOCK jasa/beban atau akun beban Item Group | |
| `assets`, `pinjam_barang` | Unit aset (modul aset, P2) dan stok barang pinjaman | Di luar master; dimigrasi sebagai saldo awal |
| `persediaan_produk`, `stock_movements`, `hpp_stok` | Saldo awal stok + nilai (Stock Reconciliation) | Hanya saldo per tanggal pindah, bukan riwayat. Dipindah setelah ringkasan kasir harian gym siap; sampai saat itu stok tetap di GFC (DOC-25 K43) |

---

## 10. Keputusan yang ditutup dan pertanyaan yang masih terbuka

### 10.1 Ditutup (7 Des 2026, penerapan usulan)

| ID | Pertanyaan | Keputusan akhir | Dampak |
|---|---|---|---|
| OQ-OPS-01 | Metode valuasi persediaan: rata-rata bergerak atau FIFO? Seragam atau per barang? | **Ditutup (7 Des 2026):** rata-rata bergerak default (CFG-ST01), FIFO boleh per barang sebelum transaksi pertama; kunci valuasi item + gudang + project (BR-OPS-004) | Valuasi, HPP |
| OQ-OPS-02 | Master tingkat grup (D-OPS-01) diterima? Ada PT yang perlu katalog barang/pelanggan terpisah? | **Ditutup (7 Des 2026):** master tingkat grup, dengan pembatasan per PT (MASTER_COMPANY_RESTRICTION) bila perlu | Struktur data |
| OQ-OPS-03 | Barang ber-batch/kedaluwarsa dan barang ber-serial? | **Ditutup (7 Des 2026):** batch P1, serial P2 | Lingkup P0 |
| OQ-OPS-04 | Perpindahan barang antar-PT: berpasangan senilai harga pokok atau jual-beli dengan margin? | **Ditutup (7 Des 2026):** senilai harga pokok, pasangan DN ↔ PR dengan 1130/2140 (D-OPS-09); margin tetap P2 (FR-SL-015) | Pendapatan antar-PT |
| OQ-OPS-05 | Gudang ↔ project: satu gudang per project, atau satu gudang PT dipakai beberapa project? | **Ditutup (7 Des 2026):** gudang milik PT, project dari header dokumen, gudang boleh punya project default dan dipakai beberapa project; saldo dan valuasi dipisah per project (kunci item + gudang + project) | Laporan stok per project |
| OQ-OPS-06 | Stok negatif diizinkan? | **Ditutup (7 Des 2026):** tidak (CFG-ST02 = Tidak) | Disiplin input |
| OQ-OPS-07 | Tambahan akun COA §6 disetujui? | **Ditutup (7 Des 2026):** ya, termasuk 1111, 2155, 2160, 3900, 5240 (§6) | COA tunggal |
| OQ-OPS-08 | Perlakuan "barang pinjaman" (handuk, kunci loker di gym) | **Ditutup (7 Des 2026):** stok di gudang khusus (mis. `A1-PINJAMAN`); peminjaman ke member di luar lingkup awal | Lingkup |
| OQ-OPS-09 | Penegakan batas kredit pelanggan: peringatan atau blokir? | **Ditutup (7 Des 2026):** peringatan, blokir opsional per PT (CFG-SL03) | Sales Order |
| OQ-OPS-10 | Penyetuju Material Request/PO setelah tingkat Sub BU dihapus (di GFC: DBO)? Ambang nilai? | **Ditutup (7 Des 2026):** pemegang `material_request.approve` / `purchase_order.approve` per PT (default PURCHASE_MANAGER; Kepala BU dapat diberi permission ini); ambang CFG-PU02. **Diubah 15 Des 2026 (DOC-26):** Purchase Request disetujui PM; PO disetujui SPV (tingkat 1) lalu Kepala Procurement bila ≥ CFG-PU10 = Rp 5.000.000 (tingkat 2); tidak ada tingkat Dirut untuk PO. CFG-PU07 = Rp 50.000.000 kini berlaku untuk SPK (Pak Gun sebagai penyetuju tambahan) | Alur pembelian |
| OQ-OPS-12 | Price list per PT/project, atau satu daftar harga grup? | **Ditutup (7 Des 2026):** satu daftar harga grup; harga khusus lewat Pricing Rule atau price list yang dibatasi ke PT | Harga |
| OQ-IKG-06 | Kepemilikan Sales/Purchase Invoice dan Payment Entry | **Ditutup (7 Des 2026):** milik Accounting (D-OPS-07) | Batas modul |

OQ-OPS-13–22 (DOC-18 §14.3) juga ditutup pada tanggal yang sama; lihat DOC-18.

### 10.2 Masih terbuka

| ID | Pertanyaan | Alasan masih terbuka | Dampak |
|---|---|---|---|
| OQ-OPS-11 | Format NPWP/NIK/NITKU untuk faktur pajak (Coretax DJP) | **Ditutup (16 Des 2026):** mengikuti standar DJP yang berlaku (NPWP 16 digit, NIK, NITKU 22 digit) | Validasi pihak (`tax_id`, `tax_location_code`) |
| CFG-PU07, CFG-ST08 | Ambang persetujuan SPK tingkat Dirut Grup; ambang selisih opname untuk persetujuan tambahan CONTROLLER | CFG-PU07 = Rp 50.000.000 untuk SPK (diubah 15 Des 2026); CFG-ST08: wadah parameter eskalasi di atas penyetuju **Manager Accounting** (16 Des 2026); nilai **Perlu konfirmasi** | Alur persetujuan |

---

## 11. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 7 Desember 2026 | Versi awal: usulan D-OPS-01–10, tingkat kepemilikan, katalog 51 master (MD-001–MD-087) dengan padanan ERPNext/Odoo dan prioritas, parameter CFG-SL/PU/ST, spesifikasi field master inti, OPS-VAL-001–014, usulan tambahan COA, penomoran, hak akses, urutan migrasi dan pemetaan dari GFC, OQ-OPS-01–12. |
| 0.2 | 7 Desember 2026 | Penerapan usulan: status dokumen Ditetapkan; D-OPS-01–10 Ditetapkan; valuasi per item + gudang + project; §3.6 parameter CFG-SL06–07, CFG-PU06–09, CFG-ST07–08 dari DOC-18; §4 nama field diselaraskan dengan DOC-20 (`payment_terms_template_id`, `uom_category_id`, `tax_template_id`, Party Account `party_type` + `customer_id`/`supplier_id`); §6 COA lengkap ditetapkan (tambah 1111, 2155, 2160, 3900, 5240); §8.1 permission transaksi resmi; §9 saldo awal stok K 3900; §10 menjadi tabel keputusan ditutup + sisa terbuka (OQ-OPS-11, CFG-PU07, CFG-ST08). |
| 0.3 | 8 Desember 2026 | §8 hak akses master data dipetakan ke kode permission (ditetapkan 8 Des 2026, FSD §3.2): `item.manage`, `customer.manage`/`customer.draft`, `sales_price.manage`, `supplier.manage`/`supplier.draft`, `purchase_price.manage`, `warehouse.manage`, `finance_default.manage` (layar SCR-58), `master_data.view`. |
| 0.3.1 | 8 Desember 2026 | Field `print_locale` (P1) pada Customer dan Supplier (FR-065). |
| 0.3.2 | 8 Desember 2026 | §9.1: PT legal Gym = PT A1 (GYM). |
| 0.3.3 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber dan Dokumen terkait); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.4 | 11 Desember 2026 | §7 CFG-PU07 Ditahan dan CFG-PU10; §8 permission PO per tingkat; OQ-OPS-10 dan §10.2 diselaraskan (DOC-14 §3.31). |
| 0.4.1 | 11 Desember 2026 | §7 CFG-SL02 dan CFG-PU03: pengecualian pembayaran lebih dulu tanpa DP (DOC-14 §3.32). |
| 0.4.2 | 11 Desember 2026 | §3.6, §7, dan CFG-PU07 = Rp 50.000.000 (DOC-14 §3.33). |
| 0.4.3 | 11 Desember 2026 | §8 pemegang permission purchase_order.approve: GROUP_DIRECTOR (DOC-14 §3.34). |
| 0.4.4 | 11 Desember 2026 | §3: catatan penomoran blok MD- per subbagian; celah antarblok sengaja dicadangkan (DOC-14 §3.35). |
| 0.4.5 | 11 Desember 2026 | OQ-OPS-10: sisa teks "nominal Ditahan" untuk CFG-PU07 diganti Rp 50.000.000 (DOC-14 §3.43). |
| 0.4.6 | 12 Desember 2026 | Pemegang permission payment_entry: FINANCE_OFFICER. |
| 0.4.7 | 12 Desember 2026 | Permission payment_entry.verify. |
| 0.4.8 | 12 Desember 2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| 0.4.9 | 13 Desember 2026 | Hak stock_reconciliation.approve untuk APPROVER (tingkat tambahan di atas CFG-ST08). |
| 0.5 | 15 Desember 2026 | Hasil meeting Procurement (DOC-26): §3.6 CFG-PU07 (SPK), CFG-PU10, CFG-PU11–12; §7 format nomor Purchase Request/PO; §8 permission MR, PO, belanja langsung, dan permission procurement baru; OQ-OPS-10 dan §10.2 diselaraskan. Pemasok warga memakai `supplier_type` = INDIVIDUAL yang sudah ada (FR-PU-018). |
| 0.5.1 | 16 Desember 2026 | Telaah gap wadah 1.2.1 (DOC-25 §5): §6 kode akun berstatus Usulan; OQ-OPS-11 ditutup (standar DJP); §4.3 daftar UOM standar awal; penyetuju opname Manager Accounting, CFG-ST08 sebagai eskalasi. |
| 0.5.2 | 16 Desember 2026 | §3.6 CFG-PU02 khusus barang/material; CFG-PU13 baru (DOC-25 §5 B6). |
| 0.5.3 | 16 Desember 2026 | §8 permission opname: ACCOUNTING_MANAGER dan stock_reconciliation.verify (DOC-25 TA-07b). |
| 0.5.4 | 16 Desember 2026 | Penyelarasan audit 16 Des 2026: pemetaan GFC clubs ke dimensi Cabang, catatan uang muka pelanggan. |
| 0.5.5 | 17 Desember 2026 | `direct_purchase.approve`: APPROVER pada langkah DBO non-PO jenis biaya (DOC-25 K4). |
| 0.5.6 | 17 Desember 2026 | MD-087 menjadi P0; batas kredit tidak diwarisi dari Customer Group; tipe gudang LOANABLE (DOC-14 §3.68). |
| 0.5.7 | 17 Desember 2026 | CFG-PU03 hanya CBD; pemegang `purchase_receipt.submit` mengikuti DOC-18 §3.3–§3.4 (DOC-14 §3.69). |
| 0.5.8 | 17 Desember 2026 | Penyetuju Purchase Request HO; akun uang muka non-properti (usulan 2123) (DOC-14 §3.70). |
| 0.5.9 | 17 Desember 2026 | CFG-SL02 dan catatan akun uang muka pelanggan (DOC-14 §3.71). |
| 0.5.10 | 18 Desember 2026 | Pemetaan GFC `clubs`: cabang = sub-project (DOC-25 K27; DOC-14 §3.77). |
| 0.5.11 | 25 Desember 2026 | §6: rujukan master penjualan unit properti (DOC-25 K30; DOC-14 §3.82). |
| 0.5.12 | 26 Desember 2026 | §2 CFG-SL08; §8 pemegang `price.override` dan `credit_limit.override` (DOC-25 K32; DOC-14 §3.84). |
| 0.5.13 | 26 Desember 2026 | MD-026 dan §3.6 CFG-SL: dipakai setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.5.14 | 28 Desember 2026 | §9.1: waktu pindah saldo persediaan GFC (DOC-25 K43; DOC-14 §3.93). |
| 0.5.15 | 28 Desember 2026 | `item_kind` bahan bangunan; permission `stock_entry.allocate_unit` (DOC-25 K44; DOC-14 §3.94). |
| 0.5.16 | 28 Desember 2026 | MD-082: jenis Pemakaian proyek properti, usulan (DOC-25 K45; DOC-14 §3.95). |
| 0.5.17 | 28 Desember 2026 | §9 urutan 9: data awal properti (DOC-25 K46; DOC-14 §3.96). |
| 0.5.18 | 28 Desember 2026 | MD-045 kategori pekerjaan (52 master); permission `budget.*` (DOC-25 K47; DOC-14 §3.97). |
| 0.5.19 | 28 Desember 2026 | MD-046 tarif potongan PPh (53 master); MD-040 sertifikat dan status PKP (DOC-25 K48; DOC-14 §3.98). |
| 0.5.20 | 28 Desember 2026 | §9 urutan 10: saldo awal rinci (DOC-25 K49; DOC-14 §3.99). |
| 0.5.21 | 29 Desember 2026 | MD-045 dan §8: dikelola di SCR-74 (DOC-25 K72; DOC-14 §3.128). |
| 0.5.22 | 29 Desember 2026 | §3.6: batas persetujuan diubah di SCR-59 (DOC-25 K73; DOC-14 §3.129). |
| 0.5.23 | 30 Desember 2026 | §3.6: nilai per grup, PT, atau project, dan persetujuan orang kedua; `ops_settings.approve` (DOC-25 K74; DOC-14 §3.130). |
| 0.5.24 | 30 Desember 2026 | MD-007, MD-008, MD-046, §4.12: tarif PPN dan PPh di satu daftar menurut tanggal (DOC-25 K75; DOC-14 §3.131). |
| 0.5.25 | 30 Desember 2026 | §3.6, §8.1: akses pengaturan per pengelola; `ops_settings.view` (DOC-25 K76; DOC-14 §3.132). |
| 0.5.26 | 30 Desember 2026 | §8.1: role DBO `BU_APPROVER`; CFG-ST08 ke `CONTROLLER` (DOC-25 K77; DOC-14 §3.133). |
| 0.5.27 | 30 Desember 2026 | MD-045: pematangan lahan sebagai kategori tambahan (DOC-25 K80; DOC-14 §3.136). |
| 0.5.28 | 31 Desember 2026 | §3.6 CFG-PU02: barang yang sudah dibayar diperingatkan (DOC-25 K85; DOC-14 §3.142). |
| 0.5.29 | 31 Desember 2026 | Data wajib pemasok menurut jenisnya; `purchase_order.dispatch_status` (DOC-25 K91; DOC-14 §3.148). |
| 0.5.30 | 31 Desember 2026 | MD-047 Jenis Biaya masuk katalog; hak `expense_type.manage` dan `purchase_invoice.allocate_unit` (DOC-25 K96; DOC-14 §3.153). |
| 0.5.31 | 31 Desember 2026 | §9 urutan 9: berkas unit dan pembeli berjalan beserta layarnya (DOC-25 K97; DOC-14 §3.154). |
| 0.5.32 | 31 Desember 2026 | §7: urutan nomor Purchase Request dan PO; §6: akun 2123 (DOC-25 K98; DOC-14 §3.155). |
| 0.5.33 | 31 Desember 2026 | Nama PT legal Gym diganti nama dummy PT A1 (GYM); data asli dimuat sesuai fasenya (DOC-14 §3.156). |
| 0.5.34 | 31 Desember 2026 | §7: kode barang memakai nomor urut (K80, K98); daftar awal jenis biaya dipakai (K98) (DOC-14 §3.157). |
