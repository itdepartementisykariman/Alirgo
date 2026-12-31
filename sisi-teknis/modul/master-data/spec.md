# Master data operasional (M12)

| | |
|---|---|
| Status | **Sebagian.** Lihat tabel kesiapan di bawah |
| Milestone | M12. Butuh M2 (COA, Cost Center) dan M9 (penugasan PT–Project, parameter grup). Akun per PT di Mode of Payment butuh M11 (rekening bank). SCR-58 belum tercantum di baris M12 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-34 |
| Kebutuhan | FR-MD-001 … (lihat tabel Kebutuhan) |
| Selesai bila | Item/Customer/Supplier grup dapat dibatasi ke PT (OPS-VAL-014). Pengaturan per PT (ITEM_DEFAULT, PARTY_ACCOUNT) unik per PT. Master terpakai tidak bisa dihapus, field kunci terkunci. Impor master melaporkan duplikasi. Nilai pengaturan dibaca project → PT → grup → bawaan, dan perubahan yang dijaga berlaku setelah disetujui orang kedua (DOC-25 K74). Server memeriksa hak ubah tiap pengaturan menurut pengelolanya dan cakupan project-nya, bukan menurut menu yang dibuka (DOC-25 K76). |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/master-data) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Barang, kelompok, dan satuan (SCR-40, SCR-41) | Siap dibangun | Kode barang memakai nomor urut, mis. `MAT-000123` (DOC-25 K80, K98). DOC-19 §7 masih memuat pola lama ([terbuka 20](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Pelanggan (SCR-42) | Siap dibangun | Draft pelanggan belum dibangun ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Pemasok (SCR-43) | **Sebagian** | Data wajib per jenis pemasok sudah diputuskan dan hanya memperingatkan (R-34.27, DOC-25 K98). Kolom NIK dan tanda "tidak punya sertifikat" belum ada ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen), [terbuka 21](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Daftar harga (SCR-44) | Siap dibangun | Pricing Rule P1. Harga per kota menyusul ([terbuka 18](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Gudang (SCR-45) | Siap dibangun | Ditambah master alasan penyesuaian ([terbuka 11](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Pengaturan operasional (SCR-56) | Siap dibangun | Dua belas nilai pembelian dan stok, pengaturan properti P-01 sampai P-24, dan persetujuan orang kedua. Halaman depan menu Settings (R-34.25) masih usulan dan jadwalnya belum ada ([terbuka 22](terbuka.md#2-ketergantungan-antar-milestone)) |
| A. Impor master (SCR-57) | **Sebagian** | Mesin impor, pemetaan GFC, dan impor tipe unit siap. Pemetaan sumber selain GFC menunggu datanya ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)) |
| A. Akun default dan pengaturan keuangan (SCR-58) | **Sebagian** | Tab Company Accounts dibutuhkan sebelum M3 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)). Akun per Item Group bertentangan ([terbuka 7](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Tarif pajak (SCR-58, tab Tarif pajak) | Siap dibangun | Tabelnya ada (`TAX_RATE`). Isi awalnya posisi aman sampai konsultan pajak menjawab (TA-47, DOC-25 K98) |
| Master Jenis Biaya (SCR-67) | Tidak dibangun di sini | Sudah dimodelkan (DOC-20 §4.7C, DOC-25 K94, K96). Dibangun di [spk-pengeluaran](../spk-pengeluaran/spec.md) |

**Di luar modul ini:** COA dan Cost Center (M2, [akun-dimensi](../akun-dimensi/spec.md)); penugasan PT–Project (M9, [organisasi](../organisasi/spec.md)); rekening bank milik PT (M11, [bank](../bank/spec.md)); saldo awal stok dan opname (M16, [stok](../stok/spec.md)); saldo awal rinci, biaya awal unit, dan pembeli berjalan (FR-MD-010–012, [tutup-buku](../tutup-buku/spec.md)); pemakaian tarif pajak di faktur dan pembayaran (FR-PU-033, FR-PU-034, [faktur-pembayaran](../faktur-pembayaran/spec.md)); batas nilai persetujuan (SCR-59, [voucher](../voucher/spec.md)); arti tiap pengaturan properti P-01 sampai P-24 ([penjualan-unit](../penjualan-unit/spec.md)); pesan ulang otomatis (FR-ST-013, stok); Jenis Biaya dan verifikasi vendor (M17, [spk-pengeluaran](../spk-pengeluaran/spec.md)); cabang dan Unit Bisnis (node `ORG_UNIT`, DOC-25 K14, K27; [organisasi](../organisasi/spec.md)); register aset dan Master Kontrak (di luar go-live, DOC-25 K1).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-MD-001 | P0 | Pengelolaan master sesuai katalog DOC-19 (MD-001–MD-087) dengan hak akses DOC-19 §8 dan audit perubahan (siapa, kapan, nilai sebelum/sesudah). |
| FR-MD-002 | P0 | Master yang sudah dipakai hanya dapat dinonaktifkan; field kunci terkunci (D-OPS-10). |
| FR-MD-003 | P0 | Pengambilan default bertingkat saat transaksi: akun dan gudang dari ITEM_DEFAULT (PT) → ITEM_GROUP_DEFAULT (PT) → default modul PT; syarat bayar dan price list dari pihak → kelompok pihak. [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-MD-004 | P0 | Pembatasan PT pada Item, pihak, dan Price List (MASTER_COMPANY_RESTRICTION) ditegakkan di semua dokumen. |
| FR-MD-005 | P0 | Impor master lewat template CSV dengan mode uji (validasi tanpa simpan), laporan error per baris, simpan semua-atau-tidak per berkas, audit; urutan impor DOC-19 §9. Isi file yang sama hanya dapat disimpan sekali per PT dan jenis master; mode uji boleh diulang (29 Des 2026, DOC-25 K60). Tipe unit, cara bayar, dan daftar unit properti juga dimuat di sini, sedangkan pembeli berjalan lewat impor saldo awal (31 Des 2026, DOC-25 K97). |
| FR-MD-007 | P0 | Pemetaan migrasi dari GFC (`products`, `supplier`, saldo persediaan) sesuai DOC-19 §9.1 dengan laporan duplikasi kode/nama/NPWP. Saldo persediaan gym dipindah setelah ringkasan kasir harian siap, tidak otomatis saat go-live (28 Des 2026, DOC-25 K43). [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| FR-MD-008 | P1 | Resolusi harga: PRICING_RULE yang berlaku → ITEM_PRICE khusus pihak → ITEM_PRICE price list pihak → price list default PT; memperhatikan tanggal berlaku dan konversi UOM (ITEM_UOM). |
| FR-MD-009 | P1 | Pengguna transaksi dapat membuat Customer/Supplier baru sebagai draft bila parameter mengizinkan; draft hanya aktif setelah disetujui pengelola master. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-MD-013 | P0 | Pengaturan operasional disimpan per grup, PT, atau project, dan sistem membaca nilai yang paling khusus lebih dulu (30 Des 2026, DOC-25 K74). Perubahan yang melonggarkan pemeriksaan atau mengubah jurnal berlaku setelah disetujui orang kedua. Setiap perubahan menjadi baris riwayat dengan pengaju, penyetuju, waktu, dan alasannya. Setiap pengaturan punya pengelola, dan hanya pengelolanya atau Finance Administrator yang dapat mengubahnya (DOC-25 K76). |
| FR-MD-014 | P0 | Tarif PPN dan PPh disimpan menurut jenis, kelas, dan masa berlaku, lengkap dengan pengali dasar pajak dan dasar hukumnya (30 Des 2026, DOC-25 K75). Tarif baru dapat diisi sebelum tanggal berlakunya dan dipakai setelah disetujui orang kedua. Tarif lama tetap tersimpan untuk dokumen bertanggal lama. |
| FR-ST-001 | P0 | WAREHOUSE berbentuk pohon milik satu PT, bertipe (WAREHOUSE_TYPE), dengan akun persediaan dan project default/diizinkan (MD-080, MD-086); stok hanya di node daun. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-40 | Item | Barang | Inventory › Item | FD-34 |
| SCR-41 | Item Group & UOM | Kelompok Barang & Satuan | Inventory › Item Group & UOM | FD-34 |
| SCR-42 | Customer | Pelanggan | Sales › Customer | FD-34 |
| SCR-43 | Supplier | Pemasok | Purchasing › Supplier | FD-34 |
| SCR-44 | Price List & Item Price | Daftar Harga & Harga Barang | Sales › Price List & Item Price; Purchasing › Price List & Item Price | FD-34 |
| SCR-45 | Warehouse | Gudang | Inventory › Warehouse | FD-34 |
| SCR-56 | Operations Settings | Pengaturan Operasional | Settings › Operations Settings; pintasan di Sales, Purchasing, dan Inventory | FD-34 |
| SCR-57 | Master Data Import | Impor Master Data | Settings › Master Data Import | FD-34 |
| SCR-58 | Default Accounts & Finance Settings | Akun Default & Pengaturan Keuangan | Settings › Default Accounts & Finance Settings | FD-34 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `ops_settings.manage` | Mengubah semua pengaturan operasional dan properti di SCR-56, untuk grup, PT, dan project | `FIN_ADMIN` |
| `ops_settings.approve` | Menyetujui perubahan pengaturan yang dijaga di SCR-56, parameter grup di SCR-29, kebijakan PT di SCR-02, dan tarif pajak di SCR-58 (DOC-25 K74, K75, K93) | `CONTROLLER` |
| `ops_settings.view` | Melihat pengaturan pembelian dan stok di SCR-56 tanpa hak ubah (DOC-25 K76; nama kode **Usulan**) | `PURCHASE_MANAGER`, `AUDITOR` |
| `property_settings.view` | Melihat pengaturan properti di SCR-56 (**Usulan** nama, DOC-25 K76) | `BU_APPROVER` (DBO), `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR` |
| `property_settings.manage` | Mengubah pengaturan yang dikelola Properti, hanya untuk project yang dipegang (**Usulan** nama, DOC-25 K76) | `BU_APPROVER` (DBO) |
| `master_data.view` | Membaca master data operasional (Item, pihak, price list, gudang) yang diizinkan untuk PT dalam scope | `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER`, `STOCK_MANAGER`, `FIN_ADMIN`, `SALES_USER`, `PURCHASE_USER`, `Role operasional lain`, `ACCOUNTANT`, `APPROVER`, `BU_APPROVER`, `CONTROLLER`, `AUDITOR` |
| `item.manage` | Kelola Item, Item Group, Brand, UOM, Item Price, Batch | `ITEM_MANAGER` |
| `customer.manage` | Kelola Customer, Customer Group, Territory, Sales Person; menyetujui draft pelanggan | `SALES_MASTER_MANAGER` |
| `customer.draft` | Membuat pelanggan baru berstatus draft (bila CFG mengizinkan) | `SALES_USER` [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `sales_price.manage` | Kelola Price List jual dan Pricing Rule | `SALES_MASTER_MANAGER` |
| `supplier.manage` | Kelola Supplier, Supplier Group, Item Supplier; menyetujui draft pemasok | `PURCHASE_MASTER_MANAGER` |
| `supplier.draft` | Membuat pemasok baru berstatus draft (bila CFG mengizinkan) | `PURCHASE_USER` [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `supplier.identity` | Membuka NIK pemasok perorangan; setiap pembukaan dicatat (**Usulan**, DOC-25 K91) | `PURCHASE_MASTER_MANAGER`, `FIN_ADMIN`, `ACCOUNTANT` |
| `purchase_price.manage` | Kelola Price List beli | `PURCHASE_MASTER_MANAGER` |
| `warehouse.manage` | Kelola Warehouse, Warehouse Type, Stock Entry Type, Item Reorder (scope Company) | `STOCK_MANAGER` [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| `finance_default.manage` | Kelola akun default PT dan Cost Center default, Item Default dan Item Group Default (akun), Party Account, Mode of Payment, template pajak, Payment Terms per PT, serta pengajuan tarif pajak (SCR-58) | `FIN_ADMIN` |

Server memeriksa **permission**, bukan nama role.

---

## A. Master data operasional (SCR-40–SCR-45, SCR-56–SCR-58)

_FD-34_

**Referensi:** FR-MD-001–FR-MD-009 (DOC-18 §6.1), DOC-19 §2–§5, §8–§9, D-OPS-01, D-OPS-02, D-OPS-03, D-OPS-10, DOC-20 OC-01 (MASTER_COMPANY_RESTRICTION). Acuan perilaku: ERPNext *Item Default*, *Party Account*, *Customer Credit Limit*, *Data Import*.

**Tujuan:** satu kode barang, pihak, dan price list untuk seluruh grup, dengan pengaturan akuntansi per PT dan pembatasan pemakaian per PT, sehingga dokumen operasional selalu mendapat akun, gudang, harga, dan syarat bayar yang benar.

**Layar dan aktor:**

| Layar | Isi | Aktor (ubah) | Scope |
|---|---|---|---|
| SCR-40 Item | Item (STOCK / NON_STOCK / FIXED_ASSET), barcode, konversi UOM per item, Item Supplier; tab Item Default per PT (baca; diubah di SCR-58) | `item.manage` (default `ITEM_MANAGER`) | Grup; Item Default per PT |
| SCR-41 Item Group & UOM | Pohon Item Group, Brand, UOM, UOM Category, konversi global; Item Group Default per PT (baca; diubah di SCR-58) | `item.manage` | Grup |
| SCR-42 Customer | Customer, Customer Group, Territory, Sales Person; Credit Limit per PT; tab Party Account (baca; diubah di SCR-58) | `customer.manage` (default `SALES_MASTER_MANAGER`); draft: `customer.draft` (default `SALES_USER`) | Grup; anak per PT |
| SCR-43 Supplier | Supplier, Supplier Group, rekening pemasok, `on_hold`; tab Party Account (baca; diubah di SCR-58) | `supplier.manage` (default `PURCHASE_MASTER_MANAGER`); draft: `supplier.draft` (default `PURCHASE_USER`) | Grup; anak per PT |
| SCR-44 Price List & Item Price | Price List jual/beli, Item Price (per UOM, masa berlaku, harga khusus pihak), Pricing Rule (P1) | Item Price: `item.manage`; jual + Pricing Rule: `sales_price.manage`; beli: `purchase_price.manage` | Grup |
| SCR-45 Warehouse | Pohon gudang per PT, Warehouse Type, akun persediaan, project default/diizinkan, Stock Entry Type, Item Reorder | `warehouse.manage` (default `STOCK_MANAGER`) | Company |
| SCR-56 Operations Settings | **Pembelian dan stok:** CFG-PU01–PU04, PU06, PU08, PU09, PU11, PU13, serta CFG-ST02, ST04, ST07. **Properti:** P-01 sampai P-24 (R-34.21). Setiap nilai dapat diisi untuk grup atau per PT, dan pengaturan properti juga per project; kosong = mengikuti tingkat di atasnya (DOC-25 K74). Batas persetujuan CFG-PU07, CFG-PU10, dan CFG-ST08 hanya diubah di SCR-59 (DOC-25 K73). CFG-SL menyusul setelah go-live (DOC-25 K35) | `ops_settings.manage` (default `FIN_ADMIN`); menyetujui: `ops_settings.approve` (default `CONTROLLER`); melihat dan mengubah per pengelola: R-34.23, R-34.24 | Grup, Company, project |
| SCR-57 Master Data Import | Unggah CSV per jenis master, mode uji, laporan error, simpan | Permission kelola master sesuai jenis yang diimpor; tipe unit, cara bayar, dan unit: `project_sales.submit`, kolom biayanya `unit_floor_price.manage` (DOC-25 K97) | Sesuai master |
| SCR-58 Default Accounts & Finance Settings | Satu layar per PT untuk akun default PT per peran dan Cost Center default (tab **Company Accounts**, v0.9, R-03.6; peran kosong ditandai), Item Default dan Item Group Default (akun pendapatan, HPP/beban, persediaan), Party Account pelanggan/pemasok, Mode of Payment, template pajak, Payment Terms; tab **Tarif pajak** tingkat grup untuk PPN dan PPh dengan masa berlaku dan persetujuan orang kedua (R-34.22, DOC-25 K75); daftar Item/pihak tanpa akun yang dapat ditentukan | `finance_default.manage` (default `FIN_ADMIN`) | Company [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |

Semua role pemegang `master_data.view` dapat melihat master yang diizinkan untuk PT dalam scope-nya. Server memeriksa **permission**, bukan nama role (ditetapkan 8 Des 2026); role kustom dapat diberi permission kelola master yang sama.

**Field dan aksi utama:** daftar dengan filter (kode, nama, kelompok, status aktif, PT diizinkan); form dengan tab Umum, Pengaturan per PT, PT diizinkan (`allowed_company_ids`; kosong = semua PT), Riwayat. Aksi: Simpan, Nonaktifkan/Aktifkan, Setujui draft (Customer/Supplier), Duplikat. Field rinci per master mengikuti DOC-19 §4.

**Alur impor (SCR-57):**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna memilih jenis master dan mengunduh template CSV. Urutan impor yang dianjurkan mengikuti DOC-19 §9 (UOM → kelompok → gudang → syarat bayar/pajak → Item → pihak → harga → saldo awal stok → tipe unit → unit). [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 2 | Pengguna mengunggah berkas dan menjalankan **mode uji**: seluruh validasi OPS-VAL dijalankan tanpa menyimpan data; laporan error per baris (nomor baris, kolom, kode, pesan) dapat diunduh. |
| 3 | Laporan duplikasi menandai kode sama, nama mirip, atau NPWP sama terhadap data yang ada dan antarbaris berkas (OPS-VAL-001, OPS-VAL-011). |
| 4 | Bila tidak ada error, pengguna menjalankan Simpan. Penyimpanan **semua-atau-tidak per berkas**; satu baris gagal membatalkan seluruh berkas. |
| 5 | Hasil impor (pengunggah, waktu, jumlah baris, berkas asli) tercatat di audit trail. Saldo awal stok tidak diimpor di sini, melainkan lewat Stock Reconciliation Opening (FD-39). |

| ID | Aturan |
|---|---|
| R-34.1 | Master tingkat grup (Item, Item Group, Brand, UOM, Customer, Supplier, kelompok, Price List, Item Price, Payment Terms, template pajak) tidak memiliki `company_id`; pembatasan ke PT tertentu lewat daftar PT diizinkan (MASTER_COMPANY_RESTRICTION). Tanpa pembatasan = berlaku untuk semua PT (D-OPS-01). |
| R-34.2 | Master yang dibatasi ke PT tertentu tidak dapat dipakai dokumen PT lain (OPS-VAL-014). Contoh: Customer `CUST-00045` hanya untuk PT A1; Sales Order PT C1a yang memilihnya ditolak. |
| R-34.3 | Pengaturan per PT disimpan sebagai baris anak (D-OPS-02): Item Default (gudang, akun pendapatan, akun HPP/beban, project default), Party Account (akun piutang/utang; `party_type` + tepat satu `customer_id`/`supplier_id`), dan Credit Limit pelanggan. Kosong = default kelompok, lalu akun default PT (COMPANY_DEFAULT_ACCOUNT, R-03.6). Credit Limit dikecualikan: hanya per pelanggan per PT, tanpa default kelompok (QD-OPS-16, 7 Des 2026). [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-34.4 | Pengambilan default bertingkat saat transaksi: akun dan gudang dari Item Default (PT) → Item Group Default (PT) → akun default PT (COMPANY_DEFAULT_ACCOUNT, R-03.6; untuk piutang/utang: Party Account → akun default PT); syarat bayar dan price list dari pihak → kelompok pihak (FR-MD-003). Tidak ada akun di semua tingkat menolak submit dokumen (OPS-VAL-033). [⚠7](terbuka.md#3-pertentangan-antar-dokumen) [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-34.5 | Akun di Item Default dan Party Account harus akun posting dengan tipe sesuai (Income, COGS/Expense, Stock, Receivable, Payable) (OPS-VAL-006). Akun antar-PT 1130/2140 hanya untuk pihak internal. |
| R-34.6 | Kode master unik di tenant (OPS-VAL-001); barcode unik (OPS-VAL-010). Customer dan Supplier dengan nama mirip atau NPWP sama memunculkan peringatan duplikat yang dapat dilanjutkan dengan konfirmasi (OPS-VAL-011). Format NPWP 16 digit/NITKU 22 digit (OQ-OPS-11 ditutup 16 Des 2026). [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-34.7 | Master yang sudah dipakai transaksi tidak dapat dihapus, hanya dinonaktifkan (D-OPS-10, OPS-VAL-002). Master nonaktif tidak muncul di pilihan dokumen baru, tetapi tetap tampil di dokumen dan laporan lama. |
| R-34.8 | Field kunci terkunci setelah ada transaksi (OPS-VAL-003): `item_kind`, UOM stok, metode valuasi, `has_batch_no`, `has_serial_no` pada Item; PT pemilik pada Warehouse. Form menampilkan field tersebut read-only dengan keterangan alasannya. |
| R-34.9 | Konversi UOM harus > 0 dan dalam kategori UOM yang sama (OPS-VAL-004). Item FIXED_ASSET wajib Asset Category; Item STOCK wajib memiliki akun persediaan yang dapat ditentukan (OPS-VAL-008). [⚠12](terbuka.md#3-pertentangan-antar-dokumen) [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| R-34.10 | Node grup (Item Group, Customer/Supplier Group, Territory, gudang grup) tidak dapat dipilih di dokumen (OPS-VAL-005). Gudang milik satu PT, stok hanya di node daun, dan project dokumen harus termasuk project yang diizinkan gudang (D-OPS-03, OPS-VAL-028). |
| R-34.11 | Gudang dengan saldo stok ≠ 0 tidak dapat dinonaktifkan (OPS-VAL-012). Pihak internal (`represents_company`) tidak boleh mewakili PT pemilik dokumen itu sendiri (OPS-VAL-013). |
| R-34.12 | Item Price tidak boleh tumpang tindih masa berlakunya untuk kombinasi item + price list + UOM + pihak yang sama (OPS-VAL-009). Resolusi harga (P1): Pricing Rule → Item Price khusus pihak → price list pihak → price list default PT (FR-MD-008). |
| R-34.13 | Customer/Supplier baru yang dibuat pengguna transaksi berstatus draft bila parameter mengizinkan, dan tidak dapat dipakai pada dokumen yang di-submit sebelum disetujui pengelola master (FR-MD-009). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-34.14 | Setiap perubahan master dan parameter CFG-SL/PU/ST tercatat di audit trail dengan nilai sebelum dan sesudah (FR-MD-001). Perubahan parameter berlaku untuk dokumen yang di-submit setelahnya, tidak mengubah dokumen yang sudah Submitted. |
| R-34.15 | Pengaturan akun per PT (akun default PT, Item Default, Item Group Default, Party Account) hanya dapat diubah di SCR-58 oleh pemegang `finance_default.manage`; tab di SCR-40–SCR-43 menampilkannya read-only beserta tautan ke SCR-58, sehingga pengelola master barang/pihak tidak dapat mengubah akun GL (ditetapkan 8 Des 2026, DOC-22 F-07). |
| R-34.16 | **File yang sama hanya disimpan sekali** (DOC-25 K60). Sistem membandingkan isi baris, tanpa melihat nama berkas. Isi yang sudah pernah disimpan untuk PT dan jenis master yang sama ditolak saat Simpan (OPS-VAL-068). Mode uji boleh diulang tanpa batas, juga untuk file yang sama. |
| R-34.17 | **Nilai dibaca bertingkat** (DOC-25 K74, BR-OPS-044): project → PT → grup → nilai bawaan. Layar menampilkan nilai yang berlaku beserta asalnya, misalnya "Rp500.000, ikut grup". Tombol **Ikuti tingkat di atasnya** menghapus perbedaan tanpa menghapus riwayat. |
| R-34.18 | **Perubahan yang dijaga disetujui orang kedua** (DOC-25 K74, SOD-16). Berlaku untuk CFG-PU01–PU04, PU06, PU08, PU09, PU11, CFG-ST02, ST04, ST07, P-12 (DOC-25 K86), P-16, serta P-22 dan P-23 (DOC-25 K91, **Usulan**). Pengaju wajib mengisi alasan. Nilai lama tetap dipakai sampai perubahan disetujui. Selama satu perubahan menunggu, perubahan lain untuk pengaturan dan tempat yang sama belum dapat diajukan. Pengaturan lain langsung berlaku saat disimpan. |
| R-34.19 | **Nilai dibaca saat dokumen diajukan**, dan dokumen yang sudah diajukan tidak berubah (R-34.14). Pada PO jasa dan barang non-stok, Purchase Invoice mengikuti penerimaannya, bukan nilai CFG-PU08 terbaru: bila PR-nya sudah menjurnal ke 2150, faktur dibuat dari PR itu dan mendebit 2150 (BR-OPS-043). |
| R-34.20 | Isi yang tidak sesuai jenisnya, tingkat yang tidak diizinkan, dan perubahan yang dijaga tanpa alasan ditolak (OPS-VAL-074). P-15 tidak dapat diisi lebih dari 80, karena itu batas undang-undang (DOC-25 K91). Nilai kosong diterima dengan peringatan (DOC-25 K17). |
| R-34.21 | **Pengaturan yang disimpan di tempat lain** tampil baca saja di SCR-56 dengan tautan ke tempatnya: CFG-PU05 di seri nomor, CFG-PU07, CFG-PU10, dan CFG-ST08 di alur persetujuan (SCR-59), CFG-PU12 di Payment Terms, CFG-ST01 di barang, P-05 di alasan batal, P-06 di alur persetujuan, P-09, P-10, dan P-14 di master pilihan properti. CFG-ST03 aturan tetap. CFG-ST05 dan CFG-ST06 menyusul setelah go-live. |
| R-34.22 | **Tarif pajak** (DOC-25 K75) dikelola di tab **Tarif pajak** SCR-58 untuk seluruh grup. Satu baris memuat jenis pajak, kelas, tarif, pengali dasar pajak, masa berlaku, dan dasar hukum. Tarif baru selalu menjadi baris baru, boleh diisi sebelum tanggal berlakunya, dan diajukan pemegang `finance_default.manage` dengan alasan. Setelah disetujui pemegang `ops_settings.approve` (SOD-16), tanggal akhir tarif lama terisi otomatis. Dokumen yang sudah diposting tidak berubah. Masa berlaku yang bertumpuk ditolak (OPS-VAL-075). |
| R-34.23 | **Hak ubah mengikuti pengelola** (DOC-25 K76, BR-OPS-047). Setiap pengaturan menyimpan kode hak akses pengelolanya. Pemegang `ops_settings.manage` dapat mengubah semua pengaturan di semua tingkat. Pemegang `property_settings.manage` hanya dapat mengubah P-01, P-02, P-03, dan P-13 (P-12 pindah ke Finance, K86), dan hanya untuk project dalam cakupan BU atau project-nya. Hak ini ada di role DBO (`BU_APPROVER`), yang tidak dapat diberikan untuk satu PT (DOC-25 K77). Pengaturan lain, nilai grup, dan nilai PT tampil baca saja dengan keterangan pengelolanya, misalnya "Diubah oleh Finance". Perubahan di luar hak ditolak server (ACC-VAL-014). Pengaturan yang dijaga selalu dikelola Finance Administrator: `ops_settings.manage` di layar ini, `group_param.manage` di SCR-29, dan `company.manage` untuk kebijakan PT di SCR-02 (DOC-25 K93). |
| R-34.24 | **Yang tampil mengikuti hak lihat** (DOC-25 K76). `property_settings.view` membuka kelompok Properti, dan `ops_settings.view` membuka kelompok Pembelian dan Stok. Pemegang `ops_settings.manage` atau `ops_settings.approve` melihat semuanya. Pintasan di menu Sales, Purchasing, dan Inventory membuka layar yang sama, tersaring menurut kelompoknya, dan tidak memberi hak tambahan. Pengguna tanpa hak tidak melihat pintasannya. |
| R-34.25 | **Halaman depan menu Settings** (**Usulan**, DOC-25 K76; jadwalnya diputuskan PM): kotak pencarian pengaturan, kartu per kelompok menu, dan jumlah pengaturan yang masih kosong. Isinya hanya layar dan pengaturan yang boleh dilihat pengguna. |
| R-34.26 | **Angka usulan tidak ditulis tetap di dalam program** (DOC-25 K80). Setiap batas nilai, persen, dan jumlah hari dibaca dari pengaturan, alur persetujuan, atau tarif pajak. Mengubahnya tidak memengaruhi dokumen yang sudah diajukan (R-34.19) dan batas waktu keep yang sudah berjalan, karena batas itu tersimpan di penjualannya. Nilai P-18 di atas 30 hari ditolak untuk pembatalan sebelum PPJB (**Usulan**). |
| R-34.27 | **Data pemasok menurut jenisnya** (DOC-25 K91; DOC-18 BR-OPS-050). SCR-43 menandai data yang kurang sesuai jenis pemasok: badan usaha, perorangan, atau kontraktor. Simpan tetap dapat dilakukan. NIK tampil tertutup, dan dibuka pemegang `supplier.identity`; setiap pembukaan masuk audit trail. Perubahan rekening diperiksa orang selain penginputnya. |

**Validasi:** OPS-VAL-001–014, OPS-VAL-068, OPS-VAL-074; ACC-VAL-013 untuk menyetujui perubahan sendiri; ACC-VAL-014 untuk aksi tanpa hak. **Jurnal GL:** tidak ada; master hanya menyediakan akun untuk FD-35–FD-41.

**Kriteria penerimaan (contoh):** Given Item `MNM-0001` sudah memiliki transaksi stok, when `ITEM_MANAGER` mengubah UOM stok, then ditolak OPS-VAL-003. Given berkas impor 500 Item dengan 3 baris UOM tidak dikenal, when mode uji dijalankan, then laporan memuat 3 error berikut nomor barisnya dan tidak ada data tersimpan. Given batas wajib PO grup Rp500.000 dan satu PT Rp1.000.000, when PT lain membuka SCR-56, then nilainya Rp500.000 dengan keterangan ikut grup. Given DBO memegang satu project, when membuka SCR-56 dari menu Sales, then hanya kelompok Properti yang tampil, masa keep project itu dapat diubah, dan PPN uang pembeli hanya dapat dibaca.

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| OPS-VAL-001 | Kode master (item, customer, supplier, warehouse, price list) unik di tenant | — |
| OPS-VAL-002 | Master yang sudah dipakai transaksi tidak dapat dihapus; gunakan nonaktif | — |
| OPS-VAL-003 | Field terkunci (UOM stok, jenis barang, metode valuasi, batch/serial, PT gudang) tidak dapat diubah setelah ada transaksi | — |
| OPS-VAL-004 | Faktor konversi UOM harus > 0 dan dalam kategori UOM yang sama | — [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| OPS-VAL-005 | Node grup (Item Group, Customer/Supplier Group, Territory, Warehouse grup) tidak dapat dipilih di dokumen | — |
| OPS-VAL-006 | Akun di Item Default / Party Account harus bertipe sesuai (Income, Expense/COGS, Stock, Receivable, Payable) dan akun posting | — |
| OPS-VAL-007 | Gudang, rekening, dan akun di satu dokumen harus milik PT dokumen (padanan ACC-VAL-039) | — |
| OPS-VAL-008 | Barang jenis FIXED_ASSET wajib Asset Category; barang STOCK wajib akun persediaan (dari gudang/Item Group/PT) | — [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| OPS-VAL-009 | Harga pada Item Price tidak tumpang tindih untuk kombinasi yang sama | — |
| OPS-VAL-010 | Barcode unik di tenant | — |
| OPS-VAL-011 | Peringatan kemungkinan duplikat pihak bila nama mirip atau NPWP sama | — |
| OPS-VAL-012 | Gudang dengan saldo stok ≠ 0 tidak dapat dinonaktifkan | — |
| OPS-VAL-013 | Pihak internal (represents_company) tidak boleh mewakili PT pemilik dokumen itu sendiri | — |
| OPS-VAL-014 | Barang/pihak/price list yang dibatasi ke PT tertentu tidak dapat dipakai PT lain | — |
| OPS-VAL-028 | Gudang bukan node daun, nonaktif, atau project dokumen tidak diizinkan di gudang (MD-086) | — |
| OPS-VAL-033 | Akun persediaan, HPP, beban, pendapatan, atau penampung tidak ditemukan di semua tingkat default | — |
| OPS-VAL-068 | Isi file master sudah pernah disimpan untuk PT dan jenis yang sama (29 Des 2026, DOC-25 K60) | "Isi file ini sudah disimpan pada {tanggal} oleh {pengguna}." |
| OPS-VAL-074 | Nilai pengaturan tidak sesuai jenisnya, diisi di tingkat yang tidak diizinkan, atau perubahan yang dijaga tanpa alasan (30 Des 2026, DOC-25 K74) | "Isi angka 0 atau lebih." / "Pengaturan ini tidak dapat dibedakan per project." / "Isi alasan perubahan." |
| OPS-VAL-075 | Masa berlaku tarif pajak bertumpuk, atau tidak ada tarif yang berlaku pada tanggal pajak dokumen (30 Des 2026, DOC-25 K75) | "Masa berlaku tarif ini bertumpuk dengan tarif lain." / "Belum ada tarif PPN untuk tanggal ini. Hubungi Finance." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-MD-001a | FR-MD-001, P0 | Given `ITEM_MANAGER` mengubah nama Item `MNM-0001`, when disimpan, then AUDIT_EVENT mencatat pelaku, waktu, nama lama, dan nama baru. |
| AC-MD-001b | FR-MD-001, P0 | Given `SALES_USER` tanpa hak master barang, when mencoba mengubah Item lewat UI atau API, then ditolak (ACC-VAL-014). |
| AC-MD-002a | FR-MD-002, P0 | Given Item `MNM-0001` sudah punya STOCK_LEDGER_ENTRY, when `stock_uom` diubah, then ditolak (OPS-VAL-003). [⚠6](terbuka.md#2-ketergantungan-antar-milestone) |
| AC-MD-002b | FR-MD-002, P0 | Given Item yang sama, when dihapus, then ditolak (OPS-VAL-002); when dinonaktifkan, then Item tidak dapat dipilih di dokumen baru tetapi tetap tampil di dokumen lama. |
| AC-MD-003a | FR-MD-003, P0 | Given `MNM-0001` tanpa Item Default untuk PT C1a dan Item Group "Minuman" berakun pendapatan 4130 untuk PT C1a, when Sales Invoice PT C1a dibuat, then akun pendapatan baris = 4130. [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-MD-003b | FR-MD-003, P0 | Given pelanggan tanpa Payment Terms tetapi Customer Group-nya punya, when SO dibuat, then syarat bayar diambil dari Customer Group. |
| AC-MD-004a | FR-MD-004, P0 | Given Customer `CUST-00045` hanya diizinkan untuk PT A1, when SO PT C1a memilihnya, then ditolak (OPS-VAL-014). |
| AC-MD-004b | FR-MD-004, P0 | Given master tanpa pembatasan PT, when dipakai PT mana pun dalam tenant, then diterima. |
| AC-MD-005a | FR-MD-005, P0 | Given berkas 500 Item dengan 3 baris UOM tidak dikenal, when mode uji dijalankan, then laporan menampilkan 3 error dengan nomor baris dan tidak ada data tersimpan. |
| AC-MD-005b | FR-MD-005, P0 | Given berkas valid, when impor dijalankan, then semua baris tersimpan dalam satu transaksi dan AUDIT_EVENT mencatat berkas, pelaku, dan jumlah baris; bila satu baris gagal saat simpan, then tidak ada baris yang tersimpan. |
| AC-MD-005c | FR-MD-005, P0 | Given file 500 Item sudah disimpan, when file yang sama disimpan ulang dengan nama lain lalu diimpor lagi, then mode uji tetap dapat dijalankan tetapi Simpan ditolak (OPS-VAL-068). |
| AC-MD-007a | FR-MD-007, P0 | Given produk GFC berjenis "pinjaman", when dimigrasi, then menjadi Item STOCK dengan saldo di gudang barang pinjaman PT A1 (mis. `A1-PINJAMAN`). [⚠6](terbuka.md#2-ketergantungan-antar-milestone) |
| AC-MD-007b | FR-MD-007, P0 | Given dua pemasok GFC dengan NPWP sama, when pemetaan dijalankan, then laporan duplikasi menandai keduanya untuk diputuskan sebelum impor. |
| AC-MD-008a | FR-MD-008, P1 | Given Item Price `JUAL-UMUM` Rp 5.000/BTL dan Pricing Rule diskon 10% untuk Customer Group "Member", when SO pelanggan Member 1 DUS (24 BTL), then harga 24 × Rp 4.500 = Rp 108.000. |
| AC-MD-008b | FR-MD-008, P1 | Given Item Price dengan tanggal berlaku sudah lewat, when dokumen dibuat, then harga itu tidak dipakai dan sistem jatuh ke tingkat berikutnya. |
| AC-MD-009a | FR-MD-009, P1 | Given `SALES_USER` membuat pelanggan baru, when belum disetujui `SALES_MASTER_MANAGER`, then pelanggan tidak dapat dipakai di SO yang di-submit. |
| AC-MD-009b | FR-MD-009, P1 | Given pelanggan draft disetujui, when SO di-submit, then pelanggan diterima dan persetujuan tercatat. |
| AC-MD-013a | FR-MD-013, P0 | Given batas wajib PO grup Rp 500.000 dan PT A1 Rp 1.000.000, when PT B1 membuka pengaturannya, then nilainya Rp 500.000 dengan keterangan ikut grup. |
| AC-MD-013b | FR-MD-013, P0 | Given Finance Administrator mengajukan batas grup menjadi Rp 2.000.000 dengan alasan, when belum disetujui, then batas yang dipakai tetap Rp 500.000; when Finance Controller menyetujui, then dokumen yang diajukan sesudahnya memakai Rp 2.000.000. |
| AC-MD-013c | FR-MD-013, P0 | Given pengguna mengajukan perubahan itu, when pengguna yang sama mencoba menyetujuinya, then ditolak ACC-VAL-013. |
| AC-MD-013d | FR-MD-013, P0 | Given jasa Rp 2.000.000 sudah diterima saat akrual menyala, when akrual dimatikan lalu fakturnya dibuat, then faktur mendebit 2150 dan beban tetap Rp 2.000.000, bukan Rp 4.000.000. |
| AC-MD-013e | FR-MD-013, P0 | Given toleransi lebih terima diisi huruf, atau perubahan yang dijaga tanpa alasan, when diajukan, then ditolak OPS-VAL-074. |
| AC-MD-013f | FR-MD-013, P0 | Given DBO memegang project A saja, when ia mengubah masa keep project A dari 3 menjadi 5 hari, then nilainya berlaku untuk project A dan project lain tetap 3 hari; when ia mencoba mengubah project B atau nilai grup, then ditolak ACC-VAL-014 (DOC-25 K76). |
| AC-MD-013g | FR-MD-013, P0 | Given DBO membuka pengaturan properti, when ia melihat PPN uang pembeli (P-16), then nilainya terbaca dengan keterangan "Diubah oleh Finance" tanpa tombol ubah, dan pengaturan pembelian tidak tampil. |
| AC-MD-013h | FR-MD-013, P0 | Given Sales tidak punya hak lihat pengaturan, when membuka menu Penjualan, then pintasannya tidak tampil; when ia membuka alamat layarnya langsung, then ditolak ACC-VAL-014. |
| AC-MD-014a | FR-MD-014, P0 | Given tarif PPN 12% dengan pengali 11/12, when Sales Invoice Rp 120.000.000 dibuat, then dasar pajak Rp 110.000.000 dan PPN Rp 13.200.000. |
| AC-MD-014b | FR-MD-014, P0 | Given tarif baru berlaku 1 Juli 2027 sudah disetujui, when faktur vendor bertanggal pajak 28 Juni dicatat 3 Juli, then tarif lama yang dipakai; when tanggal pajaknya 1 Juli, then tarif baru yang dipakai. |
| AC-MD-014c | FR-MD-014, P0 | Given Finance Administrator mengajukan tarif, when ia mencoba menyetujuinya sendiri, then ditolak ACC-VAL-013; when belum disetujui, then tarif lama tetap dipakai. |
| AC-MD-014d | FR-MD-014, P0 | Given tarif yang masa berlakunya bertumpuk dengan tarif lain, when diajukan, then ditolak OPS-VAL-075. |
| AC-ST-001a | FR-ST-001, P0 | Given gudang grup `C1A-SEMUA`, when dipilih di dokumen, then ditolak (OPS-VAL-005). |
| AC-ST-001b | FR-ST-001, P0 | Given gudang `C1A-UTAMA` hanya mengizinkan project C1 dan C2, when dokumen project lain memakainya, then ditolak (OPS-VAL-028). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-OPS-043 | Purchase Invoice mengikuti jurnal Purchase Receipt-nya, bukan nilai pengaturan saat faktur dibuat. **Contoh:** servis AC Rp 2.000.000 diterima saat akrual menyala (D 5210 / K 2150). Akrual lalu dimatikan. Fakturnya tetap D 2150, sehingga beban tidak tercatat dua kali (30 Des 2026, DOC-25 K74). |
| BR-OPS-044 | Nilai pengaturan dibaca berurutan: project, PT, grup, lalu nilai bawaan. Nilai yang dipakai adalah nilai yang berlaku saat dokumen diajukan (30 Des 2026, DOC-25 K74). |
| BR-OPS-045 | Tarif pajak dibaca menurut tanggal pajak, bukan tanggal pengajuan: tanggal faktur untuk penjualan, tanggal faktur pajak vendor untuk pembelian, dan tanggal uang diterima atau dibayar untuk uang muka dan potongan PPh. Tarif efektif = tarif × pengali dasar pajak (30 Des 2026, DOC-25 K75). |
| BR-OPS-047 | Setiap pengaturan punya satu pengelola. Pemilik modul hanya mengubah pengaturan yang ia kelola, dan hanya untuk project yang dipegangnya. Pengaturan yang melonggarkan pemeriksaan atau mengubah jurnal selalu dikelola Finance Administrator. P-01, P-02, P-03, dan P-13 dikelola Properti (30 Des 2026, DOC-25 K76). P-12 dikelola Finance dan perubahannya disetujui Finance Controller (31 Des 2026, DOC-25 K86; diputuskan tim proyek 31 Des 2026, K98, terbuka untuk koreksi Properti dan Finance Controller). |
| BR-OPS-050 | Data wajib pemasok dibedakan menurut jenisnya (31 Des 2026, DOC-25 K91). **Badan usaha:** nama, kategori, NPWP 16 digit, status PKP, termin, dan rekening bila ditransfer. **Perorangan:** nama, kategori, NIK sebagai nomor pajak, dan rekening bila ditransfer; termin kosong berarti tunai. **Kontraktor:** ditambah sertifikat SBU atau SKK, atau tanda "tidak punya", dan jenis kontraktornya. Yang kurang hanya memunculkan peringatan. NIK hanya terbuka untuk pemegang `supplier.identity` (**Usulan**). |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode. Daftar kunci (`setting_key`), jenis nilai, dan tingkatnya ada di DOC-10 §2.R.

| Kode | Parameter | Default |
|---|---|---|
| CFG-PU01 | Material Request wajib sebelum Purchase Order | Ya, untuk PO di atas CFG-PU02 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-P07 | Tarif PPN default untuk faktur grup | 11% efektif, yaitu 12% × 11/12 — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05). Dipakai hanya untuk PT yang sudah PKP pada tanggal transaksi; status PKP diisi di data PT (DOC-25 K68). Berlaku juga untuk uang pembeli unit bila pengaturan P-16 menyala (DOC-25 K71). Diisi di SCR-58 tab Tarif pajak dan disetujui Finance Controller; jenis bertarif khusus menjadi kelas tersendiri (DOC-25 K75) |
| CFG-P09 | Tarif PPh jasa konstruksi (pelaksana) | 1,75% SBU kecil atau SKK perorangan; 2,65% SBU menengah, besar, atau spesialis; 4% tanpa sertifikat (PP 9/2022). Jasa perencana dan pengawas: 3,5% bersertifikat, 6% tanpa sertifikat (**Usulan**, DOC-25 K91). Hasil potongan dibulatkan ke rupiah terdekat. **Perlu konfirmasi** tim pajak. Tempat dan persetujuannya sama dengan CFG-P07 (DOC-25 K75) |
| CFG-SL01 | Sales Order wajib sebelum Delivery Note | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-ST01 🔒 | Metode valuasi default | Rata-rata bergerak; FIFO boleh per barang sebelum transaksi pertama (P1) — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-01). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004) |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-34 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Keputusan 28–31 Des 2026 | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 K60, K74–K77, K80, K84, K86, K91, K93, K97, K98 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
