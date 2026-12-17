# ADR-001: Isolasi data antar-tenant

| | |
|---|---|
| Status | **Perlu diputuskan.** Dua dokumen yang ada bertentangan |
| Menahan | M0 (middleware tenant, migrasi, pembuatan tenant) |
| Yang memutuskan | Belum ditetapkan |

## Masalah

Satu tenant adalah satu grup perusahaan. Data satu tenant tidak boleh terbaca oleh tenant lain. Dua cara sudah ditulis, dan masing-masing menyatakan diri sebagai yang berlaku:

| | Pilihan A | Pilihan B |
|---|---|---|
| Isi | Satu database, satu schema per tenant | Satu database per tenant, ditambah database pusat `erp_master` |
| Sumber | D-02 dan MT-01–MT-08 di [DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §3 | ADR-001 di branch `miftah_branch`, repo ERP_Architectures |
| Status di sumbernya | Ditetapkan | "DISETUJUI & WAJIB DITERAPKAN", menggantikan D-02; belum digabung ke dokumen utama |

## Perbandingan

| Hal | A. Schema per tenant | B. Database per tenant |
|---|---|---|
| Memilih tenant saat request | `SET LOCAL search_path` di awal setiap transaksi | Pilih koneksi database dari `erp_master` |
| Katalog `PERMISSION`, `CURRENCY`, `LOCALE` | Satu salinan, FK langsung | Disalin ke setiap database, karena FK lintas database tidak bisa |
| Bila kode lupa memasang konteks | Risiko membaca schema yang salah; dicegah middleware dan uji | Koneksi memang hanya ke satu database |
| Koneksi | Satu pool untuk semua tenant | Pool per database; jumlah total harus dibatasi |
| Migrasi | Dijalankan per schema | Dijalankan per database |
| Backup dan pemulihan satu tenant | Per schema | Per database, berdiri sendiri |
| Memindahkan tenant ke server lain | Perlu ekspor schema | Pindahkan database, ubah rute di `erp_master` |
| Tabel bisnis | Sama | Sama |

Tabel, aturan bisnis, dan layar di folder `modul/` tidak berubah dengan pilihan mana pun. Yang berubah hanya lapisan koneksi, katalog, migrasi, dan operasional.

## Hal yang membantu keputusan

- Berapa tenant yang direncanakan (QD-014). Seluruh ISYKARIMAN GROUP adalah satu tenant (D-ORG-09). Jawabannya bergantung pada rencana melayani grup lain.
- Kebutuhan pemulihan per tenant: RPO, RTO, dan retensi belum ditetapkan (Q-014).
- Pilihan ini jauh lebih murah diambil sebelum M0 daripada sesudahnya.

## Bila memilih B

Beberapa bagian ADR di `miftah_branch` perlu dirapikan dulu: nama tabelnya tidak seragam (`TENANT_REGISTRY` dan `TENANT_DB_ROUTE` di aturan, `TENANTS` dan `TENANT_DB_ROUTES` di skema), dan daftar periksanya meminta DOC-06 dan DOC-09 diperbarui. DOC-07, DOC-12, dan DOC-17 juga memakai `search_path`.

## Setelah diputuskan

Ubah status di atas, isi tanggal dan pemutusnya, lalu hapus butir 1 di [terbuka.md Fondasi](../modul/fondasi/terbuka.md).
