# Master data operasional (M12)

| | |
|---|---|
| Status | **Sebagian.** Lihat tabel kesiapan di bawah |
| Milestone | M12. Butuh M2 (COA, Cost Center) dan M9 (penugasan PT–Project, parameter grup). Akun per PT di Mode of Payment butuh M11 (rekening bank) |
| Cakupan | FD-34 |
| Kebutuhan | FR-MD-001 … (lihat tabel Kebutuhan) |
| Selesai bila | Item/Customer/Supplier grup dapat dibatasi ke PT (OPS-VAL-014). Pengaturan per PT (ITEM_DEFAULT, PARTY_ACCOUNT) unik per PT. Master terpakai tidak bisa dihapus, field kunci terkunci. Impor master melaporkan duplikasi. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/master-data) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Barang, kelompok, dan satuan (SCR-40, SCR-41) | Siap dibangun | Format kode otomatis menunggu jawaban ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)). Kode diisi manual dulu |
| A. Pelanggan (SCR-42) | Siap dibangun | Draft pelanggan belum dibangun ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Pemasok (SCR-43) | **Sebagian** | Field wajib dan NIK pemasok perorangan ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir), [terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Daftar harga (SCR-44) | Siap dibangun | Pricing Rule P1. Harga per kota menyusul ([terbuka 18](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Gudang (SCR-45) | Siap dibangun | Ditambah master alasan penyesuaian ([terbuka 11](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Pengaturan operasional (SCR-56) | Siap dibangun | Tampilkan juga CFG-PU11–CFG-PU13 ([terbuka 13](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Impor master (SCR-57) | **Sebagian** | Mesin impor dan pemetaan GFC siap. Sumber selain GFC **ditahan** ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)) |
| A. Akun default dan pengaturan keuangan (SCR-58) | **Sebagian** | Tab Company Accounts dibutuhkan sebelum M3 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)). Akun per Item Group bertentangan ([terbuka 7](terbuka.md#3-pertentangan-antar-dokumen)) |
| Master Jenis Biaya | **Ditahan** | Belum dimodelkan, dibangun di M17 ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)) |

**Di luar modul ini:** COA dan Cost Center (M2, [akun-dimensi](../akun-dimensi/spec.md)); penugasan PT–Project (M9, [organisasi](../organisasi/spec.md)); rekening bank milik PT (M11, [bank](../bank/spec.md)); saldo awal stok dan opname (M16, [stok](../stok/spec.md)); pesan ulang otomatis (FR-ST-013, stok); Jenis Biaya dan verifikasi vendor (M17, [spk-pengeluaran](../spk-pengeluaran/spec.md)); Master Cabang dan Master Unit Bisnis (HD-08, dimensi); register aset dan Master Kontrak (di luar go-live, DOC-25 K1).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-MD-001 | P0 | Pengelolaan master sesuai katalog DOC-19 (MD-001–MD-087) dengan hak akses DOC-19 §8 dan audit perubahan (siapa, kapan, nilai sebelum/sesudah). |
| FR-MD-002 | P0 | Master yang sudah dipakai hanya dapat dinonaktifkan; field kunci terkunci (D-OPS-10). |
| FR-MD-003 | P0 | Pengambilan default bertingkat saat transaksi: akun dan gudang dari ITEM_DEFAULT (PT) → ITEM_GROUP_DEFAULT (PT) → default modul PT; syarat bayar dan price list dari pihak → kelompok pihak. [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-MD-004 | P0 | Pembatasan PT pada Item, pihak, dan Price List (MASTER_COMPANY_RESTRICTION) ditegakkan di semua dokumen. |
| FR-MD-005 | P0 | Impor master lewat template CSV dengan mode uji (validasi tanpa simpan), laporan error per baris, simpan semua-atau-tidak per berkas, audit; urutan impor DOC-19 §9. |
| FR-MD-007 | P0 | Pemetaan migrasi dari GFC (`products`, `supplier`, saldo persediaan) sesuai DOC-19 §9.1 dengan laporan duplikasi kode/nama/NPWP. [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| FR-MD-008 | P1 | Resolusi harga: PRICING_RULE yang berlaku → ITEM_PRICE khusus pihak → ITEM_PRICE price list pihak → price list default PT; memperhatikan tanggal berlaku dan konversi UOM (ITEM_UOM). |
| FR-MD-009 | P1 | Pengguna transaksi dapat membuat Customer/Supplier baru sebagai draft bila parameter mengizinkan; draft hanya aktif setelah disetujui pengelola master. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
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
| SCR-56 | Operations Settings | Pengaturan Operasional | Settings › Operations Settings | FD-34 |
| SCR-57 | Master Data Import | Impor Master Data | Settings › Master Data Import | FD-34 |
| SCR-58 | Default Accounts & Finance Settings | Akun Default & Pengaturan Keuangan | Settings › Default Accounts & Finance Settings | FD-34 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `ops_settings.manage` | Mengubah parameter modul operasional CFG-SL/PU/ST | `FIN_ADMIN` |
| `master_data.view` | Membaca master data operasional (Item, pihak, price list, gudang) yang diizinkan untuk PT dalam scope | `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER`, `STOCK_MANAGER`, `FIN_ADMIN`, `SALES_USER`, `PURCHASE_USER`, `Role operasional lain`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR` |
| `item.manage` | Kelola Item, Item Group, Brand, UOM, Item Price, Batch | `ITEM_MANAGER` [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| `customer.manage` | Kelola Customer, Customer Group, Territory, Sales Person; menyetujui draft pelanggan | `SALES_MASTER_MANAGER` |
| `customer.draft` | Membuat pelanggan baru berstatus draft (bila CFG mengizinkan) | `SALES_USER` [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `sales_price.manage` | Kelola Price List jual dan Pricing Rule | `SALES_MASTER_MANAGER` |
| `supplier.manage` | Kelola Supplier, Supplier Group, Item Supplier; menyetujui draft pemasok | `PURCHASE_MASTER_MANAGER` |
| `supplier.draft` | Membuat pemasok baru berstatus draft (bila CFG mengizinkan) | `PURCHASE_USER` [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `purchase_price.manage` | Kelola Price List beli | `PURCHASE_MASTER_MANAGER` |
| `warehouse.manage` | Kelola Warehouse, Warehouse Type, Stock Entry Type, Item Reorder (scope Company) | `STOCK_MANAGER` [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| `finance_default.manage` | Kelola akun default PT dan Cost Center default, Item Default dan Item Group Default (akun), Party Account, Mode of Payment, template pajak, Payment Terms per PT (SCR-58) | `FIN_ADMIN` |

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
| SCR-43 Supplier | Supplier, Supplier Group, rekening pemasok, `on_hold`; tab Party Account (baca; diubah di SCR-58) | `supplier.manage` (default `PURCHASE_MASTER_MANAGER`); draft: `supplier.draft` (default `PURCHASE_USER`) | Grup; anak per PT [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| SCR-44 Price List & Item Price | Price List jual/beli, Item Price (per UOM, masa berlaku, harga khusus pihak), Pricing Rule (P1) | Item Price: `item.manage`; jual + Pricing Rule: `sales_price.manage`; beli: `purchase_price.manage` | Grup |
| SCR-45 Warehouse | Pohon gudang per PT, Warehouse Type, akun persediaan, project default/diizinkan, Stock Entry Type, Item Reorder | `warehouse.manage` (default `STOCK_MANAGER`) | Company |
| SCR-56 Operations Settings | Parameter CFG-SL01–SL07, CFG-PU01–PU10, CFG-ST01–ST08 per PT (nilai default DOC-19 §3.6) | `ops_settings.manage` (default `FIN_ADMIN`) | Company [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| SCR-57 Master Data Import | Unggah CSV per jenis master, mode uji, laporan error, simpan | Permission kelola master sesuai jenis yang diimpor | Sesuai master |
| SCR-58 Default Accounts & Finance Settings | Satu layar per PT untuk akun default PT per peran dan Cost Center default (tab **Company Accounts**, v0.9, R-03.6; peran kosong ditandai), Item Default dan Item Group Default (akun pendapatan, HPP/beban, persediaan), Party Account pelanggan/pemasok, Mode of Payment, template pajak, Payment Terms; daftar Item/pihak tanpa akun yang dapat ditentukan | `finance_default.manage` (default `FIN_ADMIN`) | Company [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |

Semua role pemegang `master_data.view` dapat melihat master yang diizinkan untuk PT dalam scope-nya. Server memeriksa **permission**, bukan nama role (ditetapkan 8 Des 2026); role kustom dapat diberi permission kelola master yang sama.

**Field dan aksi utama:** daftar dengan filter (kode, nama, kelompok, status aktif, PT diizinkan); form dengan tab Umum, Pengaturan per PT, PT diizinkan (`allowed_company_ids`; kosong = semua PT), Riwayat. Aksi: Simpan, Nonaktifkan/Aktifkan, Setujui draft (Customer/Supplier), Duplikat. Field rinci per master mengikuti DOC-19 §4.

**Alur impor (SCR-57):**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna memilih jenis master dan mengunduh template CSV. Urutan impor yang dianjurkan mengikuti DOC-19 §9 (UOM → kelompok → gudang → syarat bayar/pajak → Item → pihak → harga → saldo awal stok). [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 2 | Pengguna mengunggah berkas dan menjalankan **mode uji**: seluruh validasi OPS-VAL dijalankan tanpa menyimpan data; laporan error per baris (nomor baris, kolom, kode, pesan) dapat diunduh. |
| 3 | Laporan duplikasi menandai kode sama, nama mirip, atau NPWP sama terhadap data yang ada dan antarbaris berkas (OPS-VAL-001, OPS-VAL-011). |
| 4 | Bila tidak ada error, pengguna menjalankan Simpan. Penyimpanan **semua-atau-tidak per berkas**; satu baris gagal membatalkan seluruh berkas. |
| 5 | Hasil impor (pengunggah, waktu, jumlah baris, berkas asli) tercatat di audit trail. Saldo awal stok tidak diimpor di sini, melainkan lewat Stock Reconciliation Opening (FD-39). |

| ID | Aturan |
|---|---|
| R-34.1 | Master tingkat grup (Item, Item Group, Brand, UOM, Customer, Supplier, kelompok, Price List, Item Price, Payment Terms, template pajak) tidak memiliki `company_id`; pembatasan ke PT tertentu lewat daftar PT diizinkan (MASTER_COMPANY_RESTRICTION). Tanpa pembatasan = berlaku untuk semua PT (D-OPS-01). |
| R-34.2 | Master yang dibatasi ke PT tertentu tidak dapat dipakai dokumen PT lain (OPS-VAL-014). Contoh: Customer `CUST-00045` hanya untuk PT A1; Sales Order PT C1a yang memilihnya ditolak. |
| R-34.3 | Pengaturan per PT disimpan sebagai baris anak (D-OPS-02): Item Default (gudang, akun pendapatan, akun HPP/beban, project default), Party Account (akun piutang/utang; `party_type` + tepat satu `customer_id`/`supplier_id`), dan Credit Limit pelanggan. Kosong = default kelompok, lalu akun default PT (COMPANY_DEFAULT_ACCOUNT, R-03.6). [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-34.4 | Pengambilan default bertingkat saat transaksi: akun dan gudang dari Item Default (PT) → Item Group Default (PT) → akun default PT (COMPANY_DEFAULT_ACCOUNT, R-03.6; untuk piutang/utang: Party Account → akun default PT); syarat bayar dan price list dari pihak → kelompok pihak (FR-MD-003). Tidak ada akun di semua tingkat menolak submit dokumen (OPS-VAL-033). [⚠7](terbuka.md#3-pertentangan-antar-dokumen) [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-34.5 | Akun di Item Default dan Party Account harus akun posting dengan tipe sesuai (Income, COGS/Expense, Stock, Receivable, Payable) (OPS-VAL-006). Akun antar-PT 1130/2140 hanya untuk pihak internal. |
| R-34.6 | Kode master unik di tenant (OPS-VAL-001); barcode unik (OPS-VAL-010). Customer dan Supplier dengan nama mirip atau NPWP sama memunculkan peringatan duplikat yang dapat dilanjutkan dengan konfirmasi (OPS-VAL-011). Format NPWP 16 digit/NITKU 22 digit (OQ-OPS-11 ditutup 16 Des 2026). [⚠2](terbuka.md#1-keputusan-yang-memblokir) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-34.7 | Master yang sudah dipakai transaksi tidak dapat dihapus, hanya dinonaktifkan (D-OPS-10, OPS-VAL-002). Master nonaktif tidak muncul di pilihan dokumen baru, tetapi tetap tampil di dokumen dan laporan lama. |
| R-34.8 | Field kunci terkunci setelah ada transaksi (OPS-VAL-003): `item_kind`, UOM stok, metode valuasi, `has_batch_no`, `has_serial_no` pada Item; PT pemilik pada Warehouse. Form menampilkan field tersebut read-only dengan keterangan alasannya. |
| R-34.9 | Konversi UOM harus > 0 dan dalam kategori UOM yang sama (OPS-VAL-004). Item FIXED_ASSET wajib Asset Category; Item STOCK wajib memiliki akun persediaan yang dapat ditentukan (OPS-VAL-008). [⚠12](terbuka.md#3-pertentangan-antar-dokumen) [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| R-34.10 | Node grup (Item Group, Customer/Supplier Group, Territory, gudang grup) tidak dapat dipilih di dokumen (OPS-VAL-005). Gudang milik satu PT, stok hanya di node daun, dan project dokumen harus termasuk project yang diizinkan gudang (D-OPS-03, OPS-VAL-028). |
| R-34.11 | Gudang dengan saldo stok ≠ 0 tidak dapat dinonaktifkan (OPS-VAL-012). Pihak internal (`represents_company`) tidak boleh mewakili PT pemilik dokumen itu sendiri (OPS-VAL-013). |
| R-34.12 | Item Price tidak boleh tumpang tindih masa berlakunya untuk kombinasi item + price list + UOM + pihak yang sama (OPS-VAL-009). Resolusi harga (P1): Pricing Rule → Item Price khusus pihak → price list pihak → price list default PT (FR-MD-008). |
| R-34.13 | Customer/Supplier baru yang dibuat pengguna transaksi berstatus draft bila parameter mengizinkan, dan tidak dapat dipakai pada dokumen yang di-submit sebelum disetujui pengelola master (FR-MD-009). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-34.14 | Setiap perubahan master dan parameter CFG-SL/PU/ST tercatat di audit trail dengan nilai sebelum dan sesudah (FR-MD-001). Perubahan parameter berlaku untuk dokumen yang di-submit setelahnya, tidak mengubah dokumen yang sudah Submitted. |
| R-34.15 | Pengaturan akun per PT (akun default PT, Item Default, Item Group Default, Party Account) hanya dapat diubah di SCR-58 oleh pemegang `finance_default.manage`; tab di SCR-40–SCR-43 menampilkannya read-only beserta tautan ke SCR-58, sehingga pengelola master barang/pihak tidak dapat mengubah akun GL (ditetapkan 8 Des 2026, DOC-22 F-07). [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |

**Validasi:** OPS-VAL-001–014; ACC-VAL-014 untuk aksi tanpa hak. **Jurnal GL:** tidak ada; master hanya menyediakan akun untuk FD-35–FD-41.

**Kriteria penerimaan (contoh):** Given Item `MNM-0001` sudah memiliki transaksi stok, when `ITEM_MANAGER` mengubah UOM stok, then ditolak OPS-VAL-003. Given berkas impor 500 Item dengan 3 baris UOM tidak dikenal, when mode uji dijalankan, then laporan memuat 3 error berikut nomor barisnya dan tidak ada data tersimpan.

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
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
| AC-MD-007a | FR-MD-007, P0 | Given produk GFC berjenis "pinjaman", when dimigrasi, then menjadi Item STOCK dengan saldo di gudang barang pinjaman PT A1 (mis. `A1-PINJAMAN`). [⚠6](terbuka.md#2-ketergantungan-antar-milestone) [⚠15](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-MD-007b | FR-MD-007, P0 | Given dua pemasok GFC dengan NPWP sama, when pemetaan dijalankan, then laporan duplikasi menandai keduanya untuk diputuskan sebelum impor. |
| AC-MD-008a | FR-MD-008, P1 | Given Item Price `JUAL-UMUM` Rp 5.000/BTL dan Pricing Rule diskon 10% untuk Customer Group "Member", when SO pelanggan Member 1 DUS (24 BTL), then harga 24 × Rp 4.500 = Rp 108.000. |
| AC-MD-008b | FR-MD-008, P1 | Given Item Price dengan tanggal berlaku sudah lewat, when dokumen dibuat, then harga itu tidak dipakai dan sistem jatuh ke tingkat berikutnya. |
| AC-MD-009a | FR-MD-009, P1 | Given `SALES_USER` membuat pelanggan baru, when belum disetujui `SALES_MASTER_MANAGER`, then pelanggan tidak dapat dipakai di SO yang di-submit. |
| AC-MD-009b | FR-MD-009, P1 | Given pelanggan draft disetujui, when SO di-submit, then pelanggan diterima dan persetujuan tercatat. |
| AC-ST-001a | FR-ST-001, P0 | Given gudang grup `C1A-SEMUA`, when dipilih di dokumen, then ditolak (OPS-VAL-005). |
| AC-ST-001b | FR-ST-001, P0 | Given gudang `C1A-UTAMA` hanya mengizinkan project C1 dan C2, when dokumen project lain memakainya, then ditolak (OPS-VAL-028). |

## Aturan yang dirujuk

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-PU01 | Material Request wajib sebelum Purchase Order | Ya, untuk PO di atas CFG-PU02 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-SL01 | Sales Order wajib sebelum Delivery Note | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-ST01 🔒 | Metode valuasi default | Rata-rata bergerak; FIFO boleh per barang sebelum transaksi pertama (P1) — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-01). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004) |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-34 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
