# Master data operasional (M12): alur

Modul ini menyimpan daftar barang, satuan, pelanggan, pemasok, harga, dan gudang yang dipakai semua PT. Satu barang atau satu pemasok cukup didaftarkan sekali untuk seluruh grup, lalu Finance mengatur akunnya untuk tiap PT. Pembelian, penjualan, dan stok baru bisa berjalan setelah daftar ini terisi.

| | |
|---|---|
| Dipakai oleh | Pengelola barang (`ITEM_MANAGER`), pengelola data pelanggan (`SALES_MASTER_MANAGER`), pengelola data pemasok (`PURCHASE_MASTER_MANAGER`), Kepala Gudang (`STOCK_MANAGER`), Finance Administrator (`FIN_ADMIN`), Finance Controller (`CONTROLLER`, menyetujui perubahan pengaturan dan tarif pajak), dan DBO (empat pengaturan properti project-nya) |
| Kapan | Sekali saat data awal dimuat, lalu setiap ada barang, pelanggan, pemasok, harga, atau gudang baru. Pengaturan operasional dan tarif pajak diubah bila perlu |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Ada barang, pelanggan,<br/>pemasok, atau gudang baru"] --> B["Pengelola data<br/>Cari dulu di daftar yang ada"]
    B --> C{"Sudah<br/>terdaftar?"}
    C -->|Ya| D["Pakai data yang ada"]
    C -->|Belum| E["Pengelola data<br/>Daftarkan sekali untuk seluruh grup"]
    E --> F["Pengelola data<br/>Tentukan PT yang boleh memakai"]
    F --> G["Finance Administrator<br/>Atur akun untuk tiap PT"]
    G --> H["Siap dipakai di pembelian,<br/>penjualan, dan stok"]
    H --> I["Tidak dipakai lagi:<br/>dinonaktifkan, tidak dihapus"]
```

Bila PT tidak diisi, data boleh dipakai semua PT. Data awal dalam jumlah besar dimuat lewat berkas, dan diuji dulu sebelum disimpan. Uji boleh diulang berkali-kali, tetapi isi berkas yang sama hanya bisa disimpan sekali (29 Des 2026). Pada langkah B.2 di bawah, akun diatur Finance di menu **Default Accounts & Finance Settings**, bukan oleh pengelola barang (ditetapkan 8 Des 2026).

Pengaturan operasional, misalnya batas wajib PO dan batas transaksi mundur, juga disimpan di modul ini:

```mermaid
flowchart TD
    A["Finance Administrator<br/>Ubah pengaturan untuk grup, PT, atau project"] --> B{"Pengaturan<br/>dijaga?"}
    B -->|Tidak| C["Langsung berlaku<br/>untuk dokumen berikutnya"]
    B -->|Ya| D["Isi alasan, lalu ajukan"]
    D --> E{"Finance Controller<br/>setuju?"}
    E -->|Tidak| F["Nilai lama tetap dipakai"]
    E -->|Ya| C
```

Pengaturan dijaga bila perubahannya melonggarkan pemeriksaan atau mengubah jurnal. Tarif pajak memakai cara yang sama.

## Pengelolaan master data

_SOP-27_

| Item | Isi |
|---|---|
| Tujuan | Menjaga satu katalog barang, pelanggan, pemasok, harga, dan gudang untuk seluruh grup dengan pengaturan akun per PT, serta memuat master awal lewat impor. |
| Pelaksana | `ITEM_MANAGER` (Item, Item Group, Brand, UOM, Item Price, Batch); `SALES_MASTER_MANAGER` (Customer, kelompok, Territory, Price List jual, Pricing Rule); `PURCHASE_MASTER_MANAGER` (Supplier, kelompok, Item Supplier, Price List beli); `STOCK_MANAGER` PT (Warehouse); `FIN_ADMIN` PT (akun Item Default, Party Account, Mode of Payment, template pajak, Payment Terms, parameter `ops_settings.manage`); `CONTROLLER` (menyetujui perubahan pengaturan, `ops_settings.approve`); DBO (empat pengaturan properti untuk project-nya, `property_settings.manage`) |
| Frekuensi/pemicu | Setup awal (impor); ada barang, pihak, harga, atau gudang baru; perubahan data master. |
| Prasyarat | COA PT memuat akun tambahan modul operasional (Workbook §2.D.1: 1150, 2150, 2155, 4130, 5120, 5230, dst.); PT ACTIVE dan ditugaskan ke project; parameter CFG-PU/ST terisi (SCR-56, langkah C). |
| Menu | Inventory → Item (SCR-40), Item Group & UOM (SCR-41), Customer (SCR-42), Supplier (SCR-43), Price List & Item Price (SCR-44), Warehouse (SCR-45), Master Data Import (SCR-57); Settings → Operations Settings (SCR-56) |

**Langkah A: impor master awal**

1. Siapkan berkas CSV sesuai template Workbook §3.12–§3.19.
2. Impor berurutan (DOC-19 §9): (1) UOM dan konversi → (2) pohon Item Group, Brand, Customer/Supplier Group, Territory, Warehouse Type, Stock Entry Type → (3) Warehouse per PT → (4) Payment Terms, Mode of Payment, template pajak → (5) Item + Item Default → (6) Customer dan Supplier → (7) Price List + Item Price. Saldo awal stok (urutan 8) mengikuti SOP-32.
3. Buka **Impor Master Data**, pilih jenis master, unggah berkas, klik **Uji** (validasi tanpa simpan).
4. Perbaiki semua error per baris lalu unggah ulang sampai bersih. Satu berkas disimpan semua-atau-tidak.
5. Klik **Simpan**. Untuk Item, Customer, dan Supplier, jalankan **Laporan duplikasi** (kode, nama, NPWP) dan tindak lanjuti sebelum go-live.

**Langkah B: menambah atau mengubah master**

1. **Barang baru:** Item → Baru. Isi kode (mis. `MNM-0001`), nama, Item Group (node daun), jenis (STOCK / NON_STOCK / FIXED_ASSET), satuan stok, konversi satuan beli/jual, batch/serial bila perlu. FIXED_ASSET wajib Asset Category.
2. Tab **Default per PT** di layar Item hanya baca. Minta `FIN_ADMIN` mengisinya di layar default akun (SCR-58, `finance_default.manage`): gudang default, akun pendapatan (4130 barang / 4110 jasa), akun HPP/beban (5120 / 5210), project default. Kosong = mengikuti Item Group, lalu default PT.
3. Bila barang hanya untuk PT tertentu, isi **PT yang diizinkan**; kosong = semua PT.
4. **Pelanggan/pemasok baru:** perhatikan peringatan duplikat nama/NPWP sebelum menyimpan. Isi kelompok, syarat bayar, price list, akun per PT (default 1120 / 2110), batas kredit per PT (P1), dan rekening pemasok. Pihak yang mewakili PT lain dalam grup ditandai **Internal**.
5. **Gudang baru** (Kepala Gudang PT): kode `<kode PT>-<nama>` (mis. `C1A-UTAMA`), induk gudang grup PT (mis. `C1A-SEMUA`), tipe (Penyimpanan, Barang Rusak, Transit), akun persediaan (default 1150), project default. Project yang boleh memakai gudang mengikuti penugasan PT–Project secara otomatis.
6. **Harga:** tambah Item Price per price list, satuan, dan tanggal berlaku tanpa tumpang tindih.
7. Master yang tidak dipakai lagi: klik **Nonaktifkan**, jangan dihapus.

**Langkah C: mengubah pengaturan operasional** (DOC-25 K74) [Tangkapan layar SCR-56 menyusul]

1. `FIN_ADMIN`: buka **Pengaturan → Pengaturan Operasional**. Pilih **Grup**, satu PT, atau satu project. Setiap baris menampilkan nilai yang berlaku dan asalnya, misalnya "ikut grup".
2. Ubah nilainya. Isi nilai PT hanya bila memang berbeda dari grup. Untuk kembali seragam, klik **Ikuti tingkat di atasnya**.
3. Bila pengaturannya bertanda **dijaga**, isi alasan lalu klik **Ajukan**. Nilai lama tetap dipakai sampai disetujui. Pengaturan lain langsung berlaku saat disimpan.
4. `CONTROLLER`: buka perubahan yang menunggu, bandingkan nilai lama dan baru beserta alasannya, lalu **Setujui** atau **Tolak**.
5. Nilai baru berlaku untuk dokumen yang diajukan sesudahnya. Riwayatnya dapat dibuka di baris pengaturan itu.
6. DBO (DOC-25 K76): buka **Penjualan → Pengaturan Operasional (properti)**, lalu pilih project. Yang dapat diubah hanya masa keep, masa booking, pengingat, dan tampilan stok publik. Aturan ganti nama dan pindah unit (P-12) diusulkan ke Finance Administrator dan disetujui Finance Controller (DOC-25 K86). Pengaturan lain tampil baca saja dengan keterangan pengelolanya.
7. **Parameter grup dan kebijakan PT** (DOC-25 K93): caranya sama, tetapi layarnya **Pengaturan → Parameter Grup** (SCR-29) dan **Pengaturan → Company** (SCR-02). Sebelum menyetujui, Finance Controller memeriksa siapa yang diuntungkan oleh perubahannya. Contoh: bila pembuat dan pemosting jurnal rekening koran boleh orang yang sama, tidak ada lagi orang kedua yang memeriksa jurnal itu.

**Langkah D: mengubah tarif pajak** (DOC-25 K75) [Tangkapan layar SCR-58 menyusul]

1. `FIN_ADMIN`: buka **Pengaturan → Akun Default & Pengaturan Keuangan → Tarif pajak**, lalu klik **Tambah tarif**. Jangan mengubah baris lama.
2. Isi jenis pajak, kelas, tarif resmi, pengali dasar pajak, tanggal mulai, dan dasar hukumnya. PPN umum saat ini 12% dengan pengali 11/12. Tanggal mulai boleh di masa depan.
3. Isi alasan, lalu klik **Ajukan**. Tarif yang sedang berlaku belum berubah.
4. `CONTROLLER`: cocokkan dengan peraturannya, lalu **Setujui** atau **Tolak**. Setelah disetujui, tanggal akhir tarif lama terisi otomatis.
5. Dokumen yang sudah diposting tidak berubah. Faktur bertanggal pajak lama tetap memakai tarif lama.

| Item | Isi |
|---|---|
| Kontrol | Kode unik di tenant (OPS-VAL-001). Master yang sudah dipakai tidak dapat dihapus (OPS-VAL-002). UOM stok, jenis barang, metode valuasi, batch/serial, dan PT gudang terkunci setelah ada transaksi (OPS-VAL-003). Akun default harus bertipe sesuai dan akun posting (OPS-VAL-006). Node grup tidak dapat dipilih di dokumen (OPS-VAL-005). Gudang bersaldo tidak dapat dinonaktifkan (OPS-VAL-012). Pembatasan PT ditegakkan di semua dokumen (OPS-VAL-014). Setiap perubahan tercatat di audit trail dengan nilai sebelum/sesudah. Format NPWP/NIK/NITKU mengikuti standar DJP: NPWP 16 digit, NITKU 22 digit (OQ-OPS-11 ditutup 16 Des 2026). |
| Hasil | Master tersedia untuk semua PT yang diizinkan, dengan akun dan gudang benar per PT. |
| Referensi | FD-34; SCR-40–SCR-45, SCR-56, SCR-57; FR-MD-001–FR-MD-009, FR-MD-013, FR-MD-014; D-OPS-01–D-OPS-03, D-OPS-10; OPS-VAL-001–014; DOC-19 §4, §8, §9; Workbook §3.12–§3.19, §4.5 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-003 | Field terkunci karena master sudah dipakai. Buat master baru atau hubungi pengelola master. |
| OPS-VAL-005 | Anda memilih node grup. Pilih node daun (mis. Item Group "Minuman", bukan "Semua Barang"). |
| OPS-VAL-011 | Kemungkinan duplikat. Cari pihak yang sudah ada sebelum membuat baru. |
| OPS-VAL-074 | Isi pengaturan sesuai jenisnya, di tingkat yang diizinkan, dan isi alasannya. |
| OPS-VAL-068 | File dengan isi yang sama sudah pernah disimpan. Perbaiki data lewat layar masternya, atau unggah file yang hanya berisi data baru. |
| ACC-VAL-014 | Anda bukan pengelola master tersebut. Ajukan perubahan ke pemilik master (DOC-19 §8). |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Daftar akun dan Cost Center | [Akun dan dimensi](../akun-dimensi/alur.md) |
| PT mana mengerjakan project apa | [Organisasi](../organisasi/alur.md) |
| Rekening bank milik PT | [Bank](../bank/alur.md) |
| Saldo awal stok, opname, dan mutasi barang | [Stok](../stok/alur.md) |
| Penawaran, pesanan, dan batas kredit saat menjual | [Penjualan](../penjualan/alur.md) |
| Permintaan dan pesanan pembelian | [Pembelian](../pembelian/alur.md) |
| Verifikasi vendor jasa dan daftar jenis biaya | [SPK dan pengeluaran](../spk-pengeluaran/alur.md) |
| Daftar aset tetap dan penyusutan, Master Kontrak | Tidak ikut go-live (16 Des 2026) |
| Batas nilai persetujuan PO, SPK, dan opname | [Persetujuan](../voucher/alur.md) |
| Cara tarif pajak dipakai di faktur dan pembayaran | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Daftar unit, tipe unit, dan pengaturan masa keep serta booking | [Penjualan unit](../penjualan-unit/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-27. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/master-data/spec.md).
