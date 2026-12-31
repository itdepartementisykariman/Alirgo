# Penjualan unit properti (M18)

| | |
|---|---|
| Status | **Sebagian.** Ikut go-live 29 Maret 2027 (DOC-25 K30, K35). Daftar unit, persetujuan proyek, keep, booking, diskon, jadwal bayar, dan laporan bisa dibangun. Bukti bayar, PPJB, PPN, dan pembatalan bisa dibangun, tetapi sebagian isinya menunggu Accounting, Legal, DPS, dan konsultan pajak |
| Milestone | M18. Butuh M12 (master data), M4 (persetujuan), dan Payment Entry FD-33 ([terbuka 14](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-45, FD-46, FD-47 |
| Kebutuhan | FR-PROP-03, 09, 21–23, 25, 30, 31, 35, 42, 44 (lihat tabel Kebutuhan) |
| Selesai bila | Dua pengguna membooking unit yang sama: hanya satu berhasil (DR-OPS-038). Penerimaan sebelum PPJB masuk 2121, sesudahnya 2122. **Saldo per pembeli tanpa PPN = saldo GL 2121 + 2122.** Pembeli berjalan dimuat tanpa jurnal, uang lamanya tetap terbaca setelah hitung ulang, dan PPJB-nya tetap dijurnal bila ditandatangani setelah go-live (DR-OPS-074). PPN dipungut masuk 2130 (DR-OPS-060). Pembatalan menghitung potongan K19 dan melepas unit setelah disetujui. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/penjualan-unit) |

## Kesiapan per bagian

Struktur tabelnya masih usulan yang dipakai menurut DOC-25 K98 dan dikunci 15 Januari 2027 ([terbuka 9](terbuka.md#sudah-dijawab-31-des-2026)). Kasus uji kelompok uang, jurnal, dan hak akses wajib lulus; bila gagal, modul ini tidak ikut go-live (DOC-25 K52, K54).

| Bagian | Status | Catatan |
|---|---|---|
| A. Daftar unit, keep, booking, dan perpanjangan | Siap dibangun | Nyaman dipakai di HP. Unit yang HPP-nya kosong tidak dapat dijual (K83) |
| A. Persetujuan proyek | Siap dibangun | Satu kali per proyek atau tahap, oleh DBO (WFT-09) |
| A. Perubahan harga, tahan, dan lepas unit | Siap dibangun | Lewat pengajuan ke DBO (WFT-10) |
| A. Penjualan kavling tanpa rumah dan petak makam | **Ditahan** | Penolakannya tetap dibangun. P-22 dan P-23 mati sampai Legal menjawab ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Jadwal bayar, cara bayar, dan diskon | Siap dibangun | Diskon diputuskan DBO sebelum booking (WFT-11) |
| B. Bukti bayar dan penerimaan uang | **Sebagian** | Menunggu PE ([terbuka 14](terbuka.md#2-ketergantungan-antar-milestone)), kepastian kapan jurnalnya diposting ([terbuka 17](terbuka.md#3-pertentangan-antar-dokumen)), dan format kuitansi ([terbuka 26](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| B. PPJB dan addendum | **Sebagian** | Alur dan jurnalnya bisa dibangun. Isi akad dan daftar periksanya menunggu DPS dan Legal ([terbuka 2, 6](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Ganti nama pembeli dan pindah unit | **Sebagian** | Pindah unit bisa dibangun. Daftar alasan ganti nama dan bukti pajaknya menunggu konsultan pajak dan Legal ([terbuka 5](terbuka.md#1-keputusan-yang-memblokir)) |
| B. PPN uang pembeli | **Sebagian** | Dibangun, tetapi P-16 mati sampai konsultan pajak menjawab ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)) |
| C. Pembatalan dan pengembalian uang | **Sebagian** | Alur dan usulan potongan rumah bisa dibangun. Jurnal denda dan pengembalian uang booking yang habis masanya belum pasti ([terbuka 7](terbuka.md#1-keputusan-yang-memblokir), [terbuka 27](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Tanda menunggak dan batal karena lalai | Siap dibangun | Pembeli berjalan tidak dibatalkan sebelum PPJB-nya diperiksa Legal ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)) |
| C. Laporan properti (empat laporan) | Siap dibangun | RPT-OPS-22 sampai RPT-OPS-25 |
| D. Pembeli berjalan | Siap dibangun | Layar muatnya di [tutup-buku](../tutup-buku/spec.md). Datanya syarat go-live, paling lambat 26 Februari 2027 (DOC-25 K92) |
| Pemberitahuan dan pengingat otomatis | **Ditahan** | Tabel notifikasi menyusul (DOC-25 K84, [terbuka 18](terbuka.md#3-pertentangan-antar-dokumen)) |
| Bagian properti yang menyusul (lihat di bawah) | **Tidak dibangun** | Sengaja ditunda sampai setelah go-live (DOC-25 K30, K36, K70) |

**Menyusul setelah go-live, jangan dibangun sekarang:** Skema Produk; lahan dan site plan; RAB rinci; SPK (paket pertama setelah go-live, DOC-25 K98); HPP per unit; serah terima dan pengakuan pendapatan otomatis; Rencana Harga (DOC-25 K36, K42); pengajuan harga terpusat (DOC-25 K70); pencatatan margin cicilan (DOC-25 K69); modul keluhan pembeli (DOC-25 K90); denda otomatis; perhitungan rentback; dan jatuh tempo yang mengikuti progres. Kolomnya sebagian sudah disiapkan, misalnya `trigger_type` dan `has_rentback`, tetapi belum dipakai.

**Di luar modul ini:** Payment Entry, verifikasi pengeluaran, dan PPN lainnya ([faktur-pembayaran](../faktur-pembayaran/spec.md)); mesin alur persetujuan dan Approval Inbox ([voucher](../voucher/spec.md)); impor tipe dan unit di SCR-57 serta pengaturan P-01 sampai P-24 di SCR-56 (M12, [master-data](../master-data/spec.md)); saldo awal 2121 dan 2122, pembeli berjalan di SCR-14, dan biaya awal unit ([tutup-buku](../tutup-buku/spec.md)); impor rekening koran dan rekonsiliasi (M11, [bank](../bank/spec.md)); biaya unit sebagai persediaan dan pembagian bahan ke unit ([stok](../stok/spec.md)); RAB per project di SCR-74 ([pembelian](../pembelian/spec.md)); role DBO dan penggantinya ([fondasi](../fondasi/spec.md)); penjualan barang dan jasa, yang ditunda sampai setelah go-live ([penjualan](../penjualan/spec.md)).

## Kebutuhan

Teks lengkap FR-PROP tidak ada di dokumen Alirgo [⚠25](terbuka.md#4-yang-belum-ada-di-dokumen). Kolom **Kebutuhan** meringkas cerita US-PROP di DOC-03 dan cakupan M18.

| Kode | Prioritas | Kebutuhan | Cerita |
|---|---|---|---|
| FR-PROP-03 | P0 | Jadwal bayar terbentuk otomatis dari cara bayar yang dipilih, dan dihitung ulang bila cara bayarnya diganti sebelum PPJB | US-PROP-05 |
| FR-PROP-09 | P0 | Daftar unit per tahap dengan status, harga, dan sisa masa, yang dimuat lewat impor | US-PROP-01 |
| FR-PROP-21 | P0 | Keep dan booking yang mengunci unit untuk satu pembeli, dengan masa berlaku dan perpanjangan satu kali | US-PROP-04 |
| FR-PROP-22 | P0 | Diskon sebelum booking, PPJB yang diperiksa Finance proyek, dan perubahan sesudahnya lewat addendum | US-PROP-06, US-PROP-07 |
| FR-PROP-23 | P0 | Bukti bayar yang diperiksa Finance proyek sebelum mengurangi tagihan | US-PROP-08 |
| FR-PROP-25 | P0 | Pembatalan dengan alasan, penyetuju, usulan potongan, dan pengembalian uang | US-PROP-09 |
| FR-PROP-30 | P0 | Uang tiap pembeli dibandingkan dengan buku besar | US-PROP-10 |
| FR-PROP-31 | P0 | DBO menyetujui proyek satu kali sebelum unitnya dijual | US-PROP-02 |
| FR-PROP-35 | P0 | Harga berubah lewat pengajuan, dan hanya untuk pembeli berikutnya | US-PROP-03 |
| FR-PROP-42 | P0 | Pembeli yang sudah berjalan saat go-live dimuat tanpa jurnal | US-PROP-10 |
| FR-PROP-44 | – [⚠25](terbuka.md#4-yang-belum-ada-di-dokumen) | PPN atas uang pembeli unit (DOC-25 K71) | US-PROP-08, US-PROP-09, US-PROP-10 |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-68 | Unit Stock | Stok Unit | Sales › Unit Stock | FD-45 |
| SCR-69 | Project Sales Approval | Persetujuan Proyek | Sales › Project Sales Approval | FD-45 |
| SCR-70 | Unit Sale | Penjualan Unit | Sales › Unit Sale | FD-46 |
| SCR-71 | Payment Proof Review | Pemeriksaan Bukti Bayar | Sales › Payment Proof Review | FD-46 |
| SCR-72 | Unit Cancellation | Pembatalan Unit | Sales › Unit Cancellation | FD-47 |
| SCR-73 | Property Reports | Laporan Properti | Sales › Property Reports | FD-47 |

Layar lain yang dipakai: Master Data Import (SCR-57), Operations Settings (SCR-56), Opening Balance Import (SCR-14), Payment Entry (SCR-39), dan Approval Inbox (SCR-13).

Nama permission dan role `SALES_ADMIN` berstatus **Usulan** (DOC-25 K53). Pembagian tugasnya sudah disetujui.

| Permission | Arti | Pemegang default |
|---|---|---|
| `property_sale.view` | Melihat stok unit, harga, dan penjualan; pembeli hanya pada penjualan miliknya (DOC-25 K53) | `SALES_USER`, `SALES_ADMIN`, `SALES_MANAGER`, Finance proyek, DBO, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR` |
| `property_buyer.view` | Melihat data pembeli semua penjualan di project-nya (DOC-25 K53) | `SALES_ADMIN`, `SALES_MANAGER`, Finance proyek, DBO |
| `property_buyer.identity` | Membuka NIK dan berkas PPJB; setiap pembukaan dicatat (DOC-25 K53) | `SALES_ADMIN`, Finance proyek |
| `property_sale.reserve` | Keep, booking, menaikkan keep, dan mengganti cara bayar sebelum PPJB (DOC-25 K53) | `SALES_USER`, `SALES_ADMIN` |
| `property_sale.extend` | Memperpanjang masa keep dan booking (DOC-25 K90) | `SALES_MANAGER`, DBO |
| `unit_discount.request` | Mengajukan diskon satu pembeli (DOC-25 K53) | `SALES_USER`, DBO |
| `payment_proof.upload` | Mengunggah bukti bayar (DOC-25 K53) | `SALES_ADMIN` |
| `payment_proof.verify` | Menerima, menolak, atau membatalkan penerimaan bukti bayar (DOC-25 K53) | Finance proyek |
| `property_sale.manage` | Mengajukan PPJB, addendum, dan pembatalan; menandai PPJB ditandatangani (DOC-25 K53) | `SALES_ADMIN` |
| `project_sales.submit` | Mengisi tipe, unit, dan butir periksa; mengajukan persetujuan proyek (DOC-25 K53) | `SALES_ADMIN` |
| `unit_change.request` | Mengajukan perubahan harga jual, tahan, dan lepas unit (DOC-25 K53) | `SALES_ADMIN` |
| `unit_floor_price.manage` | Mengisi harga terendah, HPP anggaran, dan titik impas (K89), serta mengajukan perubahannya (DOC-25 K53) | Finance proyek (`PROJECT_FINANCE`) |
| `ppjb.verify` | Memeriksa PPJB sebelum ditandatangani, dan bukti pajak ganti nama pembeli (DOC-25 K53, K86) | Finance proyek |
| `unit_cancellation.settle` | Menetapkan potongan dan memulai pengembalian uang (DOC-25 K53) | Finance proyek |
| `project_sales.approve` | Menyetujui proyek untuk dijual (DOC-25 K53) | DBO |
| `unit_change.approve` | Menyetujui perubahan harga, tahan, dan lepas (DOC-25 K53) | DBO |
| `unit_discount.approve` | Menyetujui diskon unit (DOC-25 K53) | DBO |
| `sale_addendum.approve` | Menyetujui addendum setelah PPJB, serta ganti nama dan pindah unit sejak booking (DOC-25 K53, K86) | DBO |
| `unit_cancellation.approve` | Menyetujui pembatalan unit (DOC-25 K53) | `SALES_MANAGER` (sebelum PPJB), DBO (setelah PPJB) |

Server memeriksa **permission**, bukan nama role. Semua hak dibatasi project (lokasi) yang dipegang [⚠21](terbuka.md#3-pertentangan-antar-dokumen). `SALES_MANAGER` tampil sebagai Supervisor Lokasi, DBO adalah `BU_APPROVER` dengan cakupan project, dan Finance proyek memegang `FINANCE_OFFICER` ditambah `PROJECT_FINANCE`. `SALES_ADMIN` juga memegang `master_data.view` dan `customer.draft`. SCR-73 memakai `report.view`.

**Aturan bersama ketiga fitur**

- **Akun tidak dipilih pengguna.** Uang masuk sebelum PPJB ditandatangani ke 2121, sesudahnya ke 2122 (DOC-25 K19).
- **Hitungan uang dibuat di server.** Layar hanya menampilkan hasilnya.
- **Tombol yang tidak sesuai status atau hak akses tidak ditampilkan**, dan server tetap menolaknya (ACC-VAL-014).
- **Persetujuan tetap di Approval Inbox (SCR-13)** dan mengikuti tabel [Persetujuan](#persetujuan). Layar asal menampilkan statusnya. [⚠16](terbuka.md#2-ketergantungan-antar-milestone)
- **Pengaturan** P-01 sampai P-24 ada di Operations Settings (SCR-56). DBO melihat semuanya dan mengubah P-01, P-02, P-03, dan P-13 untuk project-nya.
- **HP:** SCR-68 dan langkah keep harus nyaman dipakai di HP, karena Sales bekerja di lokasi. Layar lain dirancang untuk laptop.

**Data pembeli**

| ID | Aturan |
|---|---|
| R-45.1 | Status, harga, dan sisa masa unit terlihat oleh semua pemegang `property_sale.view` di project itu. |
| R-45.2 | Tanpa `property_buyer.view`, pengguna hanya melihat pembeli pada penjualan **miliknya sendiri**. Penjualan disebut milik seorang Sales bila `PROPERTY_SALE.sales_person_id` terhubung ke user itu, atau ia yang membuatnya. Admin dapat mengganti Sales penanggung jawab, misalnya saat Sales berhenti. |
| R-45.3 | NIK dan berkas PPJB hanya terbuka untuk pemegang `property_buyer.identity`. Pengguna lain melihat NIK tertutup (`3275********0001`), termasuk di SCR-42 dan hasil ekspor. Setiap kali dibuka, sistem mencatat siapa, kapan, dan penjualan mana di audit trail. |

---

## A. Stok unit dan persetujuan proyek (SCR-68, SCR-69)

_FD-45_

**Referensi:** FR-PROP-09, FR-PROP-21, FR-PROP-31, FR-PROP-35; BR-PROP-12, 20, 21, 24, 25; DR-OPS-038, 039, 044, 047, 048; DOC-24 WFT-09, WFT-10; DOC-25 K36, K39.

**Tujuan:** satu daftar unit untuk Sales, Admin, dan Finance proyek, dan unit hanya dijual setelah DBO menyetujui proyeknya.

**Layar dan aktor:** SCR-68 Unit Stock dipakai `SALES_USER`, `SALES_ADMIN`, dan Finance proyek; Supervisor Lokasi dan DBO melihat. SCR-69 Project Sales Approval diisi `SALES_ADMIN` dan Finance proyek, lalu disetujui DBO.

| Layar | Field utama | Aksi |
|---|---|---|
| SCR-68 | Saringan project, tahap, tipe, dan status. Daftar blok, nomor, tipe, luas, harga tunai, harga per cara bayar, status, sisa masa, nama Sales | **Keep**, **Booking**, **Perpanjang** (Supervisor Lokasi atau DBO), **Ajukan ubah harga**, **Ajukan tahan**, **Ajukan lepas** (tiga pengajuan ini untuk banyak unit sekaligus) |
| SCR-69 | Project dan tahap, tujuh butir periksa (P-09), harga jual dan harga terendah per tipe dan cara bayar, HPP anggaran, titik impas, dan perlakuan PPN per tipe, lampiran hitungan, riwayat versi | **Simpan**, **Ajukan** |

**Alur persetujuan proyek**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Admin memuat tipe dan daftar unit (SCR-57), lalu mengisi butir periksa. Unit baru berstatus PLANNED dan belum dapat dipilih Sales. Unit yang sudah terjual saat go-live masuk sebagai HOLD (R-45.19). |
| 2 | Finance proyek mengisi harga terendah, HPP anggaran, dan titik impas per tipe, lalu melampirkan hitungannya (R-45.16). |
| 3 | Admin mengajukan. Butir periksa, harga terendah, atau HPP anggaran yang kosong memunculkan peringatan dan tetap dapat diajukan. Tipe yang HPP anggarannya kosong belum dapat dijual walaupun project disetujui (R-45.13). |
| 4 | DBO menyetujui di SCR-13. Unit pada tahap itu menjadi AVAILABLE dalam transaksi yang sama, kecuali unit yang harga daftarnya di bawah HPP anggaran: statusnya HOLD (R-45.12). Direktur Utama menerima pemberitahuan HPP anggaran yang ditetapkan. |
| 5 | Tahap berikutnya diajukan sebagai versi baru. Unit tahap lama tetap dapat dijual. |

**Alur keep dan booking**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Sales memilih unit AVAILABLE yang HPP anggarannya sudah ditetapkan (R-45.13), lalu mengisi pembeli, jenis (keep atau booking), dan cara bayar. Harga mengikuti cara bayar (DR-OPS-045). |
| 2 | Sistem mengunci unit, mengisi batas waktu dari P-01 atau P-02, dan membuka halaman SCR-70. |
| 3 | Bila unit baru saja diambil orang lain, muncul pesan OPS-VAL-058 dan daftar dimuat ulang. Isian pembeli tidak hilang. |
| 4 | Saat batas waktu habis, sistem melepas unit otomatis dan mengirim pemberitahuan ke Sales dan Admin. [⚠18](terbuka.md#3-pertentangan-antar-dokumen) |

| ID | Aturan |
|---|---|
| R-45.4 | Keep dan booking hanya untuk unit AVAILABLE (OPS-VAL-058). Satu unit hanya punya satu penjualan aktif, dijaga indeks unik di database, bukan pengecekan layar (DR-OPS-038). |
| R-45.5 | Unit **tidak** dilepas otomatis bila PPJB sudah diajukan, ada bukti bayar yang belum diperiksa, atau masa berlakunya belum diatur. Unit seperti ini diberi tanda di SCR-68. |
| R-45.6 | Melepas unit tidak menghapus uang yang sudah diterima. Uangnya tetap di 2121 dan masuk daftar pengembalian Finance proyek (BR-PROP-13). [⚠27](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-45.7 | Setelah project disetujui, harga serta status tahan dan lepas hanya berubah lewat pengajuan (OPS-VAL-061). Harga jual, tahan, dan lepas diajukan `SALES_ADMIN`; harga terendah, HPP anggaran, dan titik impas diajukan Finance proyek; semuanya disetujui DBO. Harga jual yang di bawah HPP anggaran ditolak (R-45.12). |
| R-45.8 | Harga baru hanya untuk pembeli berikutnya. Bila harga sudah berubah sejak pengajuan dibuat, persetujuannya ditolak dan pengajuan diperbarui (DR-OPS-048). |
| R-45.9 | Harga jual di bawah harga terendah ditandai kuning bagi DBO dan tidak menahan. Di bawah titik impas, tandanya dibedakan (R-45.14). Harga jual di bawah HPP anggaran ditolak (R-45.12). |
| R-45.10 | **Usulan:** pelanggan baru yang masih draft boleh dipakai untuk keep dan booking supaya pembeli tidak menunggu, tetapi harus sudah disetujui sebelum PPJB diajukan. |
| R-45.11 | **HPP anggaran** adalah tanah, bangunan, izin, dan sarana per tipe unit, tanpa operasional, fee, pajak, dan laba (diputuskan tim proyek 31 Des 2026, DOC-25 K98, terbuka untuk koreksi Accounting). Bila kosong, unitnya belum dapat dijual (R-45.13). Bila lebih besar dari harga terendah, muncul peringatan kemungkinan salah ketik. Setelah project disetujui, HPP hanya berubah lewat pengajuan beralasan yang disetujui DBO, dan Direktur Utama diberi tahu angka lama serta barunya (DOC-25 K56). [⚠23](terbuka.md#3-pertentangan-antar-dokumen) |
| R-45.12 | **Harga di bawah HPP anggaran ditolak** (OPS-VAL-077), tanpa jalur persetujuan (DOC-25 K82). Harga yang sama dengan HPP diterima. **Usulan:** (a) pemeriksaannya saat mengajukan harga jual atau lepas unit, dan saat keep atau booking baru; (b) saat project disetujui, unit yang harga daftarnya di bawah HPP berstatus HOLD, lalu Admin mengajukan kenaikan harga dan lepas unit ke DBO; (c) bila satu pengajuan memuat beberapa unit dan salah satunya di bawah HPP, pengajuan belum dapat dikirim dan sistem menunjukkan unitnya. |
| R-45.13 | **Unit tanpa HPP anggaran belum dapat dijual** (OPS-VAL-078, DOC-25 K83). Keep dan booking ditolak selama `budget_cost` tipe itu kosong, tanpa jalur persetujuan. **Usulan:** (a) status unit tidak berubah; SCR-68 menampilkan tanda "HPP belum diisi" dan tombol Keep serta Booking tidak aktif; (b) tandanya hilang sendiri setelah HPP ditetapkan DBO, tanpa pengajuan lepas; (c) HPP yang sudah ditetapkan tidak dapat dikosongkan; (d) pembeli berjalan (`is_opening`) tetap diproses, kecuali diskon baru dan addendum yang menurunkan harga. |
| R-45.14 | **Titik impas** (DOC-25 K89) adalah harga jual saat labanya nol: HPP anggaran ditambah operasional, fee, dan PPh. Finance proyek mengisinya satu angka per tipe, untuk semua cara bayar. Harga jual atau harga setelah diskon di bawahnya memunculkan OPS-VAL-085 bagi pengaju dan DBO, beserta selisihnya. Tidak ada yang ditolak, dan alasannya wajib seperti pengajuan lain. Harga yang sama dengan titik impas tidak diperingatkan. Bila titik impas kosong, atau tidak berada di antara HPP anggaran dan harga terendah, muncul OPS-VAL-086. Urutan pemeriksaannya: HPP anggaran (ditolak), titik impas (rugi), lalu harga terendah (laba di bawah target); hanya tanda yang paling berat yang tampil (**Usulan**). |
| R-45.15 | **Harga terendah cicilan yang kosong** dihitung otomatis: harga terendah tunai ditambah kenaikan cara bayar itu (DOC-25 K89). SCR-69 menampilkannya dengan keterangan "dihitung". Angka yang diketik tetap dipakai. Bila harga terendah tunainya juga kosong, sistem hanya memperingatkan (K36). |
| R-45.16 | **Lampiran hitungan** memakai satu format untuk semua project (DOC-11 SOP-35). Angkanya ditinjau ulang saat RAB direvisi, sebelum tahap baru dibuka, dan paling lama tiap 6 bulan; sistem belum mengingatkannya. Unit sudut atau bertanah lebih dibuat sebagai tipe tersendiri supaya HPP, titik impas, dan harga terendahnya benar (DOC-25 K89). |
| R-45.17 | **Perpanjangan** (DOC-25 K90). Supervisor Lokasi boleh memperpanjang keep atau booking satu kali, dengan alasan, dari SCR-68 atau SCR-70. Tidak ada pengajuan atau langkah persetujuan. Bila Supervisor sendiri penjualnya (SOD-17), atau lokasinya belum punya Supervisor, DBO yang memperpanjang. Batas baru = batas lama + P-01 atau P-02, dan harganya tidak berubah. Contoh: booking 5 April habis 19 April, lalu diperpanjang sampai 3 Mei. Perpanjangan kedua ditolak OPS-VAL-087. Riwayatnya mencatat batas lama, batas baru, alasan, dan pelakunya. **Usulan:** (a) batasnya diatur di P-21, isian awal 1, dan 0 berarti tidak boleh diperpanjang; (b) hitungannya kembali nol saat keep naik ke booking; (c) tombolnya tidak tampil bila unit tidak punya batas waktu atau PPJB-nya sudah diajukan; (d) Sales dan Admin penjualan itu diberi tahu. |
| R-45.18 | **Kavling tanpa rumah dan petak makam** (DOC-25 K91). Selama P-22 (kavling) atau P-23 (makam) mati, tipe unit berjenis itu tidak dapat disetujui untuk dijual, di-keep, atau di-booking (OPS-VAL-089). Keduanya dinyalakan per project setelah jawaban tertulis Legal, dengan nomor suratnya di alasan, dan disetujui orang kedua. Pembeli berjalan (`is_opening`) tetap dapat dimuat dan ditagih, supaya buku besarnya cocok. Jenis lain tidak terpengaruh. [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| R-45.19 | **Unit yang sudah terjual saat go-live** (DOC-25 K97) masuk berstatus HOLD sampai pembelinya dimuat (R-13.16), sehingga persetujuan proyek tidak menjadikannya AVAILABLE dan terjual dua kali. Setelah pembelinya dimuat, statusnya RESERVED (masih booking) atau SOLD (sudah PPJB). Unit yang sudah diserahkan dan lunas langsung SOLD tanpa data pembeli. Contoh (karangan): 40 unit, 12 sudah terjual; saat DBO menyetujui, hanya 28 yang tersedia. [⚠15](terbuka.md#2-ketergantungan-antar-milestone) |

**Validasi:** OPS-VAL-058, OPS-VAL-061; ACC-VAL-013 (SOD-11, SOD-12), ACC-VAL-014; OPS-VAL-077, OPS-VAL-078, OPS-VAL-087 (dan SOD-17), OPS-VAL-089; OPS-VAL-085 dan OPS-VAL-086 (peringatan).

**Kriteria penerimaan (contoh):** Given HPP anggaran Rp 200.000.000, when Admin mengajukan harga Rp 195.000.000, then ditolak OPS-VAL-077. Given titik impas Rp 221.052.632, when Admin mengajukan harga Rp 215.000.000, then muncul OPS-VAL-085 dan DBO tetap dapat menyetujui. Given HPP anggaran tipe itu belum diisi, when Sales menekan Keep, then ditolak OPS-VAL-078. Given dua Sales membuka unit C/05, when keduanya menekan Booking bersamaan, then satu berhasil dan yang lain mendapat "Unit C/05 baru saja dibooking." Given masa booking C/05 habis dan bukti bayarnya belum diperiksa, when job pelepasan berjalan, then C/05 tetap terkunci dan ditandai. Given project belum disetujui DBO, when Sales memilih unitnya, then tombol Keep tidak tampil dan permintaan lewat API ditolak OPS-VAL-058.

---

## B. Penjualan unit dan bukti bayar (SCR-70, SCR-71)

_FD-46_

**Referensi:** FR-PROP-03, FR-PROP-21–FR-PROP-23; BR-PROP-07, 11, 14–19, 22, 23; DR-OPS-040, 041, 043, 045, 046, 057, 060, 065; DOC-24 WFT-11, WFT-12, WFT-14; DOC-25 K19, K31, K37, K38, K40, K56, K71, K82, K83, K86; FD-26, FD-33.

**Tujuan:** satu halaman untuk satu pembelian, dari keep sampai lunas, dan setiap uang masuk diperiksa Finance proyek sebelum mengurangi tagihan.

**Layar dan aktor:** SCR-70 Unit Sale dipakai `SALES_USER` (miliknya), `SALES_ADMIN`, dan Finance proyek. SCR-71 Payment Proof Review dipakai Finance proyek.

| Layar | Field utama | Aksi |
|---|---|---|
| SCR-70, bagian atas | Unit, pembeli utama, status, sisa masa, harga, diskon, perlakuan PPN (diisi Finance proyek), uang masuk, sisa, tanda "Menunggak" (R-47.11) | **Naikkan ke booking**, **Perpanjang**, **Ganti cara bayar**, **Ajukan diskon**, **Unggah bukti**, **Ajukan PPJB**, **Tandai PPJB ditandatangani**, **Buat addendum**, **Ganti nama pembeli**, **Pindah unit** (sejak booking), **Catat tindak lanjut**, **Ajukan batal** |
| SCR-70, tab | Jadwal bayar · Bukti bayar · Pembeli · Dokumen · Perubahan · Riwayat | Sesuai tab |
| SCR-71 | Kiri: gambar bukti, nominal, tanggal, nama pengirim. Kanan: mutasi bank yang nominalnya sama, dan tagihan pembeli yang belum lunas | **Terima**, **Tolak**, **Batalkan penerimaan**, **Pindahkan ke penjualan lain** (selama bukti belum diterima) |

**Alur**

| Langkah | Pelaku | Perilaku sistem |
|---|---|---|
| 1. Ajukan diskon (bila perlu) | Sales atau DBO | Hanya saat keep, dengan nilai dan alasan. Unit belum dapat naik ke booking sampai diskonnya diputuskan DBO. Harga di bawah HPP anggaran ditolak saat diajukan (R-46.4). |
| 2. Unggah bukti bayar | Admin | Tagihan belum berkurang dan belum ada jurnal. Bukti masuk antrean SCR-71. |
| 3. Terima bukti | Finance proyek | Payment Entry terbentuk dan dialokasikan ke jadwal bayar tertua. Kuitansi bernomor dapat dicetak. [⚠17](terbuka.md#3-pertentangan-antar-dokumen) [⚠26](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 4. Ajukan PPJB | Admin | Butir periksa P-14 yang belum lengkap hanya diperingatkan. Penjualan tidak lagi lepas otomatis. [⚠2](terbuka.md#1-keputusan-yang-memblokir) |
| 5. Periksa PPJB | Finance proyek | Memeriksa harga, diskon, jadwal, dan perlakuan PPN. Bila dikembalikan, alasan wajib diisi. |
| 6. Tandai ditandatangani | Admin | Nomor, tanggal, dan scan wajib. Status berubah dan saldo 2121 pindah ke 2122 dalam satu transaksi. |
| 7. Lunas | Sistem | Status PAID_OFF saat seluruh jadwal terbayar. Belum ada pengakuan pendapatan (OQ-FIN-07). [⚠8](terbuka.md#1-keputusan-yang-memblokir) |
| 8. Ganti nama atau pindah unit (bila perlu) | Admin, DBO, Finance proyek | Sejak booking. DBO menyetujui. Untuk ganti nama selain koreksi, Finance proyek lalu memeriksa bukti pajak sebelum nama baru berlaku (R-46.24–R-46.27). |

**Jurnal GL**

| Kejadian | Jurnal |
|---|---|
| Uang diterima sebelum PPJB ditandatangani | D Bank · K 2121 |
| PPJB ditandatangani | D 2121 · K 2122 sebesar uang yang sudah diterima |
| Uang diterima setelah PPJB ditandatangani | D Bank · K 2122 |
| PPN dipungut (R-46.21) | K 2121 atau 2122 hanya sebesar nilai tanpa PPN, ditambah K 2130 sebesar PPN |
| Penerimaan dibatalkan, PPJB belum ditandatangani | D 2121 · K Bank |
| Penerimaan dibatalkan, PPJB sudah ditandatangani | D 2122 · K Bank. Bila uangnya diterima sebelum PPJB, pemindahan 2121 ke 2122 sebesar itu ikut dibalik |

**Contoh** (belum termasuk pajak): harga cicilan 12 bulan Rp 300.000.000.

| Kejadian | Uang masuk | 2121 | 2122 |
|---|---|---|---|
| Keep | Rp 200.000 | Rp 200.000 | 0 |
| Naik ke booking Rp 5.000.000 | Rp 4.800.000 | Rp 5.000.000 | 0 |
| PPJB ditandatangani | – | 0 | Rp 5.000.000 |
| DP | Rp 55.000.000 | 0 | Rp 60.000.000 |

Sisanya Rp 240.000.000 menjadi 12 angsuran Rp 20.000.000.

**Contoh yang sama bila PPN dipungut** (tarif 11%, DOC-25 K71). Pembeli membayar seluruhnya Rp 333.000.000.

| Kejadian | Uang masuk | 2121 atau 2122 | 2130 |
|---|---|---|---|
| Booking | Rp 5.550.000 | Rp 5.000.000 | Rp 550.000 |
| DP | Rp 61.050.000 | Rp 55.000.000 | Rp 6.050.000 |
| 12 angsuran Rp 22.200.000 | Rp 266.400.000 | Rp 240.000.000 | Rp 26.400.000 |

Bila PPN ditanggung pemerintah atau dibebaskan, pembeli membayar Rp 300.000.000 dan 2130 tidak terpakai.

| ID | Aturan |
|---|---|
| R-46.1 | Satu halaman memuat satu unit. Pembeli yang membeli beberapa unit punya beberapa penjualan yang dihubungkan `sale_group_no`. |
| R-46.2 | Jumlah jadwal bayar aktif harus sama dengan harga setelah diskon, dan setiap baris punya jatuh tempo (DR-OPS-040). Selisih pembulatan masuk ke angsuran terakhir. |
| R-46.3 | Cara bayar boleh diganti sampai PPJB diajukan; harga dan jadwalnya dihitung ulang. Setelah itu hanya lewat addendum. |
| R-46.4 | Diskon mengurangi harga setelah disetujui DBO. Diskon yang diajukan DBO disetujui otomatis atas namanya, dengan alasan tetap wajib (K40). Accounting diberi tahu. Bila harga setelah diskon di bawah **HPP anggaran**, pengajuannya **ditolak** (OPS-VAL-077) dan tidak dapat disetujui siapa pun, termasuk bila pengajunya DBO (DOC-25 K82). Harga yang sama dengan HPP diterima. Di atas HPP tetapi di bawah **titik impas**, DBO melihat peringatan bahwa penjualannya rugi (OPS-VAL-085, R-45.14, K89). **Usulan:** diskon untuk pembeli berjalan yang HPP unitnya belum diisi ditolak sampai HPP-nya ditetapkan (OPS-VAL-078, K83). |
| R-46.5 | Mutasi yang tampil di SCR-71 mengikuti DOC-25 K37: semua uang masuk bila rekeningnya hanya dipakai project itu, atau hanya yang nominalnya sama bila rekeningnya dipakai beberapa project. [⚠16](terbuka.md#2-ketergantungan-antar-milestone) [⚠21](terbuka.md#3-pertentangan-antar-dokumen) |
| R-46.6 | Bukti dapat diterima walau mutasinya belum diimpor. Sistem memberi tanda **"belum cocok bank"** sampai Finance HO mencocokkannya (FD-26). Alasan wajib bila mutasi tanggal itu sudah diimpor tetapi tidak ada yang cocok (OPS-VAL-060). [⚠16](terbuka.md#2-ketergantungan-antar-milestone) |
| R-46.7 | Menolak bukti wajib beralasan, dan Admin mendapat pemberitahuan. Bukti yang ditolak tetap tersimpan. [⚠18](terbuka.md#3-pertentangan-antar-dokumen) |
| R-46.8 | Tombol Terima memakai kunci idempotensi. Ditekan dua kali tetap menghasilkan satu Payment Entry. |
| R-46.9 | Pengunggah bukti tidak dapat menerima bukti yang sama, dan pengaju PPJB tidak dapat memeriksanya (SOD-14, **Usulan**). |
| R-46.10 | PPJB hanya dapat ditandai ditandatangani setelah diperiksa Finance proyek serta nomor, tanggal, dan scan terisi (OPS-VAL-059). Bila jurnal pemindahan gagal, status tidak berubah. |
| R-46.11 | Setelah ditandatangani, harga, jadwal, pembeli, unit, perlakuan PPN, dan akad (DOC-25 K84) hanya berubah lewat addendum yang disetujui DBO. Ganti nama pembeli dan pindah unit sudah memakai jalur ini sejak booking (R-46.24, R-46.27). Nilai sebelum dan sesudahnya tersimpan. **Usulan:** addendum yang menurunkan harga ke bawah HPP anggaran ditolak (OPS-VAL-077, DOC-25 K82), dan yang menurunkan harga saat HPP masih kosong menunggu HPP ditetapkan (OPS-VAL-078, K83). |
| R-46.12 | Pembeli berjalan yang dimuat saat go-live (`is_opening`) dimuat **tanpa jurnal** (R-13.16). Sesudah itu berlaku seperti pembeli biasa. Yang masih booking tetap dipindahkan dari 2121 ke 2122 saat PPJB-nya ditandatangani, termasuk uang yang dibayar sebelum go-live. Yang PPJB-nya sudah ditandatangani sebelum go-live tidak dijurnal lagi, karena uangnya sudah di 2122. Contoh (karangan): booking Rp 5.000.000 di saldo awal 2121, PPJB 10 April: D 2121 / K 2122 Rp 5.000.000. Uang lama ikut dihitung di uang masuk dan dasar potongan batal. Masa booking yang kosong berarti unitnya tidak lepas otomatis dan diberi tanda (R-45.5) (DOC-25 K97). |
| R-46.13 | Uang tanpa identitas masuk 2170 dan diproses lewat FD-26, bukan dari layar ini. |
| R-46.14 | **Bayar lebih.** Penerimaan dibagi ke jadwal tertua dulu, lalu kelebihannya ke jadwal berikutnya (BR-PROP-33). Bila semua jadwal lunas, sisanya tetap di saldo pembeli dan dikembalikan lewat Payment Entry `PAY` yang diverifikasi Accounting (R-33.7). |
| R-46.15 | **Satu transfer untuk beberapa unit.** Bukti diunggah di tiap penjualan dengan bagiannya, ditambah **nilai transfer penuh** (`transfer_amount`). Tiap bagian menjadi Payment Entry sendiri, dan satu mutasi bank dicocokkan dengan semuanya. Bila jumlah bagiannya melebihi nilai transfer, sistem mengingatkan (OPS-VAL-064). |
| R-46.16 | **Uang masuk setelah unit lepas.** Bukti tetap dapat diunggah pada penjualan yang sudah lepas, dan uangnya dicatat ke 2121. Bila pembeli booking lagi, Finance proyek memindahkan alokasinya ke penjualan baru. Tidak ada jurnal selama pelanggan, PT, dan project-nya sama. Harganya mengikuti harga saat booking baru (BR-PROP-25). Bila tidak jadi membeli, uang ini dikembalikan penuh. Uang yang diterima **sebelum** unit lepas mengikuti usulan UJ-02. [⚠27](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-46.17 | **Bukti mirip.** Nominal, tanggal, dan nama pengirim yang sama di PT yang sama memunculkan OPS-VAL-064 saat unggah dan saat diperiksa. Bukti yang ditolak tidak ikut dibandingkan, begitu juga bagian dari transfer yang sama (R-46.15) selama jumlahnya tidak melebihi nilai transfer. |
| R-46.18 | **Bukti diterima di pembeli yang salah.** Finance proyek membatalkan penerimaan dengan alasan (OPS-VAL-063). Payment Entry dibalik, tagihan kembali terbuka, dan bukti kembali ke antrean untuk dipindahkan ke penjualan yang benar. Accounting diberi tahu. Akun pembaliknya mengikuti tempat uang itu berada sekarang: 2121 sebelum PPJB ditandatangani, 2122 sesudahnya. |
| R-46.19 | Bila mutasi banknya sudah masuk rekonsiliasi bertanda SIGNED, Payment Entry tidak dibalik. Accounting memindahkan saldonya antar-pembeli lewat jurnal tanpa menyentuh akun bank (**Usulan**). [⚠29](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-46.20 | **Bayar tunai di lokasi** (diputuskan tim proyek 31 Des 2026, DOC-25 K80, K98, terbuka untuk koreksi Properti). Transfer didahulukan. Uang tunai diterima admin yang ditunjuk, atau Supervisor Lokasi bila adminnya merangkap Sales, lalu diberi kuitansi. Uangnya disetor ke rekening proyek paling lama sesuai P-17 (isian awal 1 hari kerja), dan bukti setornya diunggah seperti bukti lain. Sales tidak menyimpan uang pembeli. [⚠23](terbuka.md#3-pertentangan-antar-dokumen) [⚠28](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-46.21 | **PPN uang pembeli** (DOC-25 K71). Bila PT sudah PKP pada tanggal terima (FD-03), pengaturan P-16 menyala, dan perlakuannya **dipungut**, sistem memisahkan PPN dari uang masuk memakai tarif efektif CFG-P07 pada tanggal itu, kini 11%: PPN = uang masuk × tarif efektif ÷ (100 + tarif efektif), dibulatkan ke rupiah penuh (**perlu konfirmasi** konsultan). PPN masuk ke 2130 dan sisanya ke 2121 atau 2122 (DR-OPS-060). Jadwal bayar menampilkan harga, PPN, dan jumlah yang dibayar. [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| R-46.22 | **Perlakuan PPN** dipilih Finance proyek: dipungut, ditanggung pemerintah, atau dibebaskan. Nilai awalnya dari tipe unit. Untuk serah terima 2027 nilai awalnya **dipungut** sampai peraturannya terbit (DOC-25 K90). "Ditanggung pemerintah" tidak ditawarkan sebagai isian awal di tipe unit, dan hanya dipilih di penjualannya setelah syaratnya diperiksa. Bila kosong saat uang diterima, sistem hanya mengingatkan (OPS-VAL-071). Bila masih kosong saat PPJB diperiksa, pemeriksaan ditahan (OPS-VAL-059), hanya untuk PT yang sudah PKP dengan P-16 menyala. Setelah PPJB ditandatangani, perlakuan hanya berubah lewat addendum. PPN atas uang yang sudah diterima dijurnal Accounting (**Usulan**). [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| R-46.23 | Faktur pajak dibuat di Coretax, di luar sistem. Accounting mengetik nomornya di Payment Entry (SCR-39) supaya muncul di RPT-OPS-25. Nomor yang belum terisi tidak menahan penerimaan. Pembeli berjalan (`is_opening`) dihitung hanya dari uang yang masuk setelah go-live; PPN sebelumnya sudah ada di saldo awal 2130. Pembayaran yang PPN-nya **ditanggung pemerintah** juga dibuatkan faktur pajak, satu untuk tiap pembayaran, walaupun tidak ada jurnal PPN-nya (PMK 90/2025, lampiran, Transaksi 1; DOC-25 K95). Aturan itu untuk serah terima 2026. |
| R-46.24 | **Ganti nama pembeli ditahan sampai bukti pajaknya ada** (DOC-25 K86). Berlaku sejak booking. Setelah DBO menyetujui, pengajuan menunggu Finance proyek memeriksa bukti pajak pembeli lama (OPS-VAL-081). Selama menunggu, nama lama tetap berlaku dan uang tetap diterima. Setelah diverifikasi, pembeli utama diganti, sedangkan uang, jadwal bayar, dan kuitansi lama tetap di penjualan yang sama tanpa jurnal. Penjualan yang masih keep dilepas lalu di-keep ulang (**Usulan**). |
| R-46.25 | **Alasan dan dokumennya.** Koreksi ejaan atau nomor identitas orang yang sama: KTP, tanpa bukti pajak (**Asumsi**). Ahli waris: surat kematian, keterangan waris, dan Surat Keterangan Bebas (SKB). Orang tua–anak tanpa bayaran: kartu keluarga, surat hibah, dan SKB. Keluarga lain atau ada bayaran: kartu keluarga, pernyataan, dan bukti setor yang sudah diteliti kantor pajak. Orang lain di luar keluarga dicatat sebagai batal lalu penjualan baru (OPS-VAL-082). Menambah pembeli pendamping setelah booking sementara diperlakukan sebagai ganti nama keluarga (**Usulan**). Semuanya **perlu konfirmasi** konsultan pajak dan Legal (TA-53). [⚠5](terbuka.md#1-keputusan-yang-memblokir) |
| R-46.26 | **Tenggat lapor.** SCR-73 menampilkan ganti nama yang belum dilaporkan ke kantor pajak beserta tenggatnya, yaitu 20 hari setelah akhir bulan ganti nama berlaku. Accounting mengisi tanggal lapornya, dan tandanya hilang (letaknya **Usulan**). Koreksi ejaan tidak ikut dihitung. |
| R-46.27 | **Pindah unit** (DOC-25 K86). Disetujui DBO, sejak booking, dan hanya untuk pembeli, PT, dan project yang sama (OPS-VAL-082). Uang terbawa utuh. Harga memakai harga unit tujuan pada hari disetujui untuk cara bayar yang sama, lalu jadwal bayar dihitung ulang. Harga di bawah HPP anggaran tetap ditolak (OPS-VAL-077, 078). **Usulan:** diskon lama tidak ikut dan diajukan lagi bila perlu; bila unit tujuan sudah diambil atau harganya berubah sejak diajukan, persetujuannya ditolak dan pengajuan diperbarui. |
| R-46.28 | **Batas uang masuk sebelum syarat PPJB lengkap** (DOC-25 K91; P-15). Selama ada butir P-14 yang belum terpenuhi, sistem memperingatkan (OPS-VAL-090) bila jadwal sebelum PPJB, atau jumlah uang masuk, melebihi P-15 dari harga setelah diskon. Keduanya dihitung tanpa PPN (**perlu konfirmasi** Legal). Uang yang sudah ditransfer tetap dicatat; Legal dan Finance proyek diberi tahu. Jadwal bawaan pembeli tunai paling banyak sebesar P-15 di awal, dan sisanya setelah PPJB. Contoh: harga tunai Rp 285.000.000, batasnya Rp 228.000.000. [⚠6](terbuka.md#1-keputusan-yang-memblokir) |
| R-46.29 | **Daftar periksa PPJB** (P-14, DOC-25 K91) berisi 11 butir ([daftar pengaturan](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Daftar-Pengaturan-Master-Dulu.md)). Butir tingkat proyek terisi dari penjualan terakhir di project yang sama, dengan tanda "disalin" beserta tanggal dan pemeriksanya, sampai Admin memeriksanya lagi. Butir tingkat pembeli mulai kosong. Yang belum lengkap hanya memunculkan peringatan. [⚠6](terbuka.md#1-keputusan-yang-memblokir) |
| R-46.30 | **Jadwal diperpanjang, harga tetap** (DOC-25 K91). Addendum setelah PPJB yang menambah lama cicilan **dan** menaikkan harga memunculkan OPS-VAL-091 kepada pengaju dan DBO. Contoh: sisa Rp 240.000.000 dalam 12 bulan menjadi 24 bulan, angsurannya turun dari Rp 20.000.000 ke Rp 10.000.000. **Perlu konfirmasi** DPS. [⚠2](terbuka.md#1-keputusan-yang-memblokir) |

**Validasi:** OPS-VAL-059, OPS-VAL-060, OPS-VAL-063, OPS-VAL-077, OPS-VAL-078, OPS-VAL-081, OPS-VAL-082, OPS-VAL-064, OPS-VAL-071, OPS-VAL-085, OPS-VAL-090, dan OPS-VAL-091 (peringatan); ACC-VAL-003, ACC-VAL-013 (SOD-14), ACC-VAL-014.

**Kriteria penerimaan (contoh):** Given bukti Rp 20.000.000 diunggah, when Finance proyek belum menerimanya, then tagihan tetap dan tidak ada voucher. Given diskon masih menunggu DBO, when Sales menekan Naikkan ke booking, then ditolak OPS-VAL-059. Given PPJB belum diperiksa Finance proyek, when Admin menandainya ditandatangani, then ditolak OPS-VAL-059 dan saldo 2121 tidak berubah.

---

## C. Pembatalan unit dan laporan properti (SCR-72, SCR-73)

_FD-47_

**Referensi:** FR-PROP-25, FR-PROP-30; BR-PROP-13, 15; DR-OPS-042, DR-OPS-066; DOC-24 WFT-13; DOC-25 K19, K33, K88; DOC-11 SOP-35; FD-33 (R-33.7).

**Tujuan:** pembatalan punya alasan, penyetuju, dan hitungan yang jelas, dan uang pembeli selalu dapat dicocokkan dengan buku besar.

**Layar dan aktor:** SCR-72 Unit Cancellation diajukan `SALES_ADMIN`, disetujui Supervisor Lokasi atau DBO, lalu diselesaikan Finance proyek. SCR-73 Property Reports dibaca Finance, DBO, dan manajemen.

| Layar | Field utama | Aksi |
|---|---|---|
| SCR-72 | Penjualan, alasan batal, tanggal dan scan surat batal, tanggal peringatan terakhir beserta bukti kirim (bila pembeli menunggak), uang diterima, potongan usulan dan yang ditetapkan, jumlah kembali, batas pengembalian, hari telat dan perkiraan denda (R-47.17) | **Ajukan**, **Tetapkan potongan**, **Buat pengembalian** |
| SCR-73 | Empat laporan pada tabel di bawah, dengan saringan PT, project, tahap, dan tanggal | **Ekspor** |

**Alur pembatalan**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Admin memilih alasan dan mengunggah surat batal. Untuk pembeli yang menunggak setelah PPJB, suratnya dari perusahaan (R-47.13). Sistem menampilkan uang yang sudah diterima dan usulan potongan dari alasannya. |
| 2 | Sebelum PPJB ditandatangani, penyetujunya Supervisor Lokasi; sesudahnya DBO. Langsung ke DBO bila Supervisor yang mengajukan atau lokasinya belum punya Supervisor. |
| 3 | Setelah disetujui, unit kembali AVAILABLE dan sisa jadwal bayar dibatalkan. Finance proyek mendapat tugas pengembalian. |
| 4 | Finance proyek menetapkan potongan dan membuat Payment Entry pengembalian. Accounting memverifikasi seperti pengeluaran lain. [⚠20](terbuka.md#3-pertentangan-antar-dokumen) |

**Jurnal GL:** D 2121 atau 2122 sebesar uang yang diterima · K Bank sebesar yang dikembalikan · K 4190 Pendapatan lain-lain sebesar potongan (peran akun `UNIT_CANCELLATION_INCOME`, DOC-25 K98). Bila PPN dipungut, ditambah D 2130 sebesar PPN atas uang yang dikembalikan (R-47.9). [⚠20](terbuka.md#3-pertentangan-antar-dokumen)

**Contoh:** pembeli dengan uang masuk Rp 60.000.000 dari harga Rp 300.000.000 batal setelah PPJB karena kelalaiannya. Potongan 10% dari harga = Rp 30.000.000, jadi yang kembali Rp 30.000.000. Jurnal: D 2122 Rp 60.000.000 · K Bank Rp 30.000.000 · K pendapatan lain-lain Rp 30.000.000.

| Laporan | Isi | Dipakai untuk |
|---|---|---|
| Stok unit (RPT-OPS-22) | Jumlah dan nilai unit per status, tahap, dan tipe | DBO dan manajemen memantau penjualan |
| Umur tagihan (RPT-OPS-23) | Tagihan per pembeli: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari | Finance proyek menagih |
| Uang pembeli vs buku besar (RPT-OPS-24) | Total uang per pembeli, tanpa PPN dan termasuk yang dibayar sebelum go-live, dibandingkan saldo 2121 dan 2122 per PT dan project, beserta selisihnya | Accounting mencocokkan tiap bulan dan saat go-live (DOC-10 §6.1 butir 35) |
| PPN uang pembeli (RPT-OPS-25) | Per PT dan bulan: pembeli, tanggal terima, perlakuan PPN, nilai tanpa PPN, dasar pajak, PPN, dan nomor faktur pajak. Yang perlakuannya belum diisi ditandai | Accounting mencocokkan dengan 2130, lalu membuat faktur pajak dan melapor di Coretax |

| ID | Aturan |
|---|---|
| R-47.1 | Alasan dan surat batal wajib. Suratnya dari pembeli, kecuali pembeli menunggak setelah PPJB (R-47.13, DOC-25 K88). Potongan tidak boleh melebihi uang yang diterima (OPS-VAL-062). |
| R-47.2 | Penyetuju pembatalan tidak menentukan potongan. Angkanya ditetapkan Finance proyek; bila berbeda dari usulan sistem, alasannya wajib diisi. |
| R-47.3 | Batas pengembalian = tanggal surat batal (surat pembeli atau surat perusahaan) ditambah jumlah hari di P-18 (isian awal 30, DOC-25 K80). Sistem mengingatkan Finance proyek sebelum lewat. [⚠18](terbuka.md#3-pertentangan-antar-dokumen) |
| R-47.4 | Unit dapat dijual lagi setelah pembatalan **disetujui**, tanpa menunggu uangnya dikembalikan. |
| R-47.5 | Membatalkan satu unit tidak mengubah unit lain milik pembeli yang sama. |
| R-47.6 | Penjualan dengan bukti bayar yang belum diperiksa tidak dapat diajukan batal sampai buktinya diterima atau ditolak, supaya jumlah yang dikembalikan benar (**Usulan**). |
| R-47.7 | Nama pembeli di SCR-73 mengikuti R-45.2. Tanpa hak itu, laporan menampilkan nomor unit dan nomor penjualan saja. |
| R-47.8 | Selisih pada laporan uang pembeli vs buku besar hanya diperingatkan dan tidak menahan tutup periode. |
| R-47.9 | **PPN saat batal** (DOC-25 K71). Uang diterima, potongan, dan jumlah kembali dihitung tanpa PPN. PPN atas jumlah yang kembali ikut dikembalikan dan mengurangi 2130. PPN atas potongan tetap terutang (**perlu konfirmasi** konsultan). Accounting membatalkan atau mengganti faktur pajaknya di Coretax. Contoh: uang masuk Rp 60.000.000 ditambah PPN Rp 6.600.000, potongan Rp 30.000.000. Ditransfer Rp 33.300.000. Jurnal: D 2122 Rp 60.000.000 · D 2130 Rp 3.300.000 · K Bank Rp 33.300.000 · K pendapatan lain-lain Rp 30.000.000. [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| R-47.10 | Selama tabel notifikasi belum ada, Finance proyek membuka laporan umur tagihan unit (RPT-OPS-23) **tiap minggu** untuk menemukan angsuran yang terlambat (DOC-25 K84). [⚠18](terbuka.md#3-pertentangan-antar-dokumen) |
| R-47.11 | **Tanda "Menunggak"** (DOC-25 K88) tampil di SCR-70 sejak satu hari setelah jatuh tempo, beserta jumlah tunggakan dan umur tagihan tertuanya. Daftarnya dapat disaring. Bila masih ada bukti bayar yang belum diperiksa, tandanya "Menunggu pemeriksaan bukti" (**Usulan**). Hak `report.view` tidak diberikan ke admin dan Supervisor, karena hak itu juga membuka laporan keuangan. |
| R-47.12 | **Yang menangani** mengikuti umur tagihan tertua: 1–30 hari Sales dan admin, 31–60 hari Supervisor Lokasi dengan surat peringatan pertama, 61–90 hari DBO dengan jadwal ulang atau peringatan terakhir, lebih dari 90 hari DBO memutuskan. Hasil menghubungi pembeli ditulis lewat **Catat tindak lanjut** dan masuk ke tab Riwayat (**Usulan**). Tidak ada langkah yang berjalan otomatis. Jadwal ulang memakai addendum, dan harganya tidak naik. |
| R-47.13 | **Batal karena menunggak** hanya untuk penjualan yang PPJB-nya sudah ditandatangani dan unitnya belum diserahkan. Yang dilampirkan: surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirim keduanya (OPS-VAL-083). Umur tunggakan di bawah P-19, atau tenggat P-20 yang belum lewat, hanya memunculkan OPS-VAL-084. Penyetujunya DBO. Pembeli yang lalai tetapi menulis surat sendiri memakai alasan lain dengan potongan yang sama (**Usulan**). Tahapnya harus tertulis di PPJB (**perlu konfirmasi** Legal, TA-55). [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| R-47.14 | **Uang kembali yang tidak dapat dikirim** tetap di 2121 atau 2122 atas nama pembeli sampai dibayar, dan tampil di RPT-OPS-24. Hanya potongannya yang menjadi pendapatan. Status pembatalan tetap APPROVED. |
| R-47.15 | **Pembeli berjalan** (`is_opening`) yang sudah lama menunggak saat go-live tetap melewati tahap di R-47.12. Peringatan yang dikirim sebelum go-live dihitung bila surat dan bukti kirimnya ada. Legal memeriksa dulu apakah PPJB lamanya memuat tahap ini. [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| R-47.16 | **Batal unit selain rumah** (DOC-25 K91). Untuk wisata, makam, kios, dan kavling, usulan potongan dikosongkan, karena PP 12/2021 hanya mengatur rumah tunggal, rumah deret, dan rumah susun. Finance proyek mengisi angkanya beserta pasal di formulir booking atau PPJB pembeli itu, dan keterangannya masuk riwayat penjualan. Bila pasalnya tidak ada, uang dikembalikan penuh dan Legal ditanya. Rukos sementara memakai aturan rumah (**Usulan**; **perlu konfirmasi** Legal). [⚠6](terbuka.md#1-keputusan-yang-memblokir) |
| R-47.17 | **Perkiraan denda telat mengembalikan** (DOC-25 K95). Berlaku untuk pembatalan **sebelum PPJB**, baik pembeli batal sendiri maupun developer yang lalai. Bila uang belum ditransfer setelah **30 hari kalender** sejak surat batal ditandatangani, SCR-72 menampilkan hari telat dan perkiraan dendanya: P-24 × jumlah yang harus dikembalikan × hari telat (PP 12/2021 Pasal 22H ayat 7). Hari telat berhenti dihitung pada tanggal transfer. **Tidak ada jurnal otomatis:** Finance proyek yang memutuskan, dan akunnya ditetapkan Accounting (TA-62). Contoh: yang dikembalikan Rp 30.000.000, telat 10 hari, perkiraannya Rp 300.000. Untuk pembatalan **setelah PPJB**, sistem hanya menampilkan hari lewat dari target, tanpa denda, karena Pasal 22L tidak menyebutnya. **Usulan:** (a) hitungannya dimulai dari hari ke-31, walaupun P-18 diisi lebih kecil; (b) PPN yang ikut dikembalikan masuk hitungan; (c) hanya untuk rumah dan rukos, seperti R-47.16. [⚠7](terbuka.md#1-keputusan-yang-memblokir) |

**Validasi:** OPS-VAL-062, OPS-VAL-083, OPS-VAL-084; ACC-VAL-003, ACC-VAL-013 (SOD-13), ACC-VAL-014.

**Kriteria penerimaan (contoh):** Given PPJB sudah ditandatangani, when Admin mengajukan batal, then pengajuan masuk ke DBO dan unit tetap SOLD sampai disetujui. Given uang masuk Rp 60.000.000, when Finance proyek mengisi potongan Rp 70.000.000, then ditolak OPS-VAL-062. Given total uang pembeli Rp 500.000.000 dan saldo 2121 ditambah 2122 Rp 495.000.000, then laporan menampilkan selisih Rp 5.000.000.

---

## D. Pembeli berjalan (SCR-14)

_FD-13, sebagian_

Layarnya dibangun di [tutup-buku](../tutup-buku/spec.md). Aturan yang membentuk data modul ini disalin di sini. [⚠15](terbuka.md#2-ketergantungan-antar-milestone)

| ID | Aturan |
|---|---|
| R-13.16 | **Pembeli unit berjalan** (DOC-25 K97, templat DOC-10 §3.22 dan §3.23) dimuat di layar ini, karena isinya uang. Satu berkas Excel per PT dengan dua lembar: Pembeli dan Jadwal bayar. Alurnya sama: preview, ajukan, setujui. Tidak ada voucher, karena uangnya sudah ada di saldo awal 2121 dan 2122. Pelanggan (SCR-42) dan unit (SCR-57) harus sudah dimuat. Setelah disetujui, penjualan, jadwal, dan status unitnya dibuat dalam satu transaksi (DR-OPS-074). Uang yang dibayar sebelum go-live disimpan per angsuran, sehingga angsuran yang sudah lunas tidak terbaca menunggak. |
| R-13.17 | **Berkas pembeli ditolak** (OPS-VAL-094) bila: (a) jumlah angsuran, tanpa PPN, tidak sama dengan harga setelah diskon; (b) yang sudah dibayar, atau PPN-nya, melebihi tagihan angsuran itu; (c) satu unit punya dua pembeli aktif, atau unitnya tidak berstatus HOLD; (d) PPJB sudah ditandatangani tetapi nomor atau tanggalnya kosong; (e) kode pelanggan tidak dikenal. NIK tidak punya kolom di berkas ini. Preview juga menampilkan unit HOLD yang belum punya pembeli, supaya unit terjual yang tertinggal terlihat. |
| R-13.18 | **Total uang dibandingkan dengan buku besar.** Total yang sudah dibayar, tanpa PPN, dibandingkan dengan saldo awal 2121 (belum PPJB) dan 2122 (sudah PPJB) per PT dan project. Bila berbeda, muncul OPS-VAL-095 dan alasan wajib diisi, tetapi tidak menahan. Syarat go-live tetap: selisihnya nol, atau seluruhnya dijelaskan oleh daftar pembeli batal yang uangnya belum kembali (DOC-10 §6.1 butir 35). Membatalkan impor ini (R-13.11) mengembalikan unitnya ke HOLD, dan ditolak bila penjualannya sudah dipakai: ada penerimaan, PPJB baru, addendum, atau pengajuan batal (**Usulan**). |

---

## Persetujuan

Disalin dari DOC-24 §10.11. Kode bertanda * adalah **Usulan**. Transisi lengkapnya ada di dokumen itu.

| Template | Jenis dokumen | Pengaju | Penyetuju | Status inti yang berubah saat disetujui |
|---|---|---|---|---|
| WFT-09 | PROJECT_SALES_APPROVAL | Admin properti | DBO (`project_sales.approve`*), bukan pengisi harga terendah, HPP anggaran, atau titik impas (SOD-11) | `status` = APPROVED; unit di tahapnya menjadi AVAILABLE, atau HOLD bila harganya di bawah HPP anggaran (DR-OPS-044) |
| WFT-10 | UNIT_CHANGE_REQUEST | Admin (harga jual, tahan, lepas) atau Finance proyek (harga terendah, HPP anggaran, titik impas) | DBO (`unit_change.approve`*), bukan pengaju (SOD-12). Harga jual di bawah HPP anggaran ditolak saat Submit (K82) | `status` = APPROVED; harga atau status unit berubah (DR-OPS-047, DR-OPS-048) |
| WFT-11 | PROPERTY_SALE_DISCOUNT | Staf sales | DBO (`unit_discount.approve`*). Bila pengajunya DBO, disetujui otomatis atas namanya (K40, BR-WF-05), kecuali ia pengganti (K87). Di bawah HPP anggaran ditolak saat Submit (K82) | `discount_status` = APPROVED; `discount` terisi (DR-OPS-043) |
| WFT-12 | PROPERTY_SALE_PPJB | Admin properti | Finance proyek **memeriksa** (`FINANCE_OFFICER`, `ppjb.verify`*, scope PROJECT, CFG-P08), bukan pengaju (SOD-14) | Tidak berubah. PPJB baru dapat ditandai ditandatangani bila state-nya Verified |
| WFT-13 | SALE_CANCELLATION | Admin properti | Sebelum PPJB ditandatangani Supervisor Lokasi, sesudahnya DBO (`unit_cancellation.approve`*); langsung ke DBO bila pengajunya Supervisor atau lokasinya belum punya Supervisor. Bukan pengaju (SOD-13) | `status` = APPROVED; Finance lalu menetapkan potongan dan mengembalikan uang (K19, K33) |
| WFT-14 | SALE_ADDENDUM | Admin properti | DBO (`sale_addendum.approve`*), untuk semua jenis: harga, jadwal, pembeli, dan pindah unit; bukan pengaju (SOD-13). Ganti nama selain koreksi dilanjutkan pemeriksaan bukti pajak oleh Finance proyek (`FINANCE_OFFICER`, `ppjb.verify`*, SOD-14; K86). **Usulan:** harga yang turun ke bawah HPP anggaran ditolak saat Submit (K82) | `status` = APPROVED; nilai baru berlaku |

Yang ditolak kembali ke pengaju dengan alasan, lalu dapat direvisi [⚠19](terbuka.md#3-pertentangan-antar-dokumen). Dokumen yang sudah disetujui tidak dibatalkan; koreksinya lewat pengajuan atau versi baru. Pengganti DBO tidak dapat menyetujui pengajuannya sendiri, dan persetujuan otomatis tidak berlaku baginya (DOC-25 K87).

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-003 | Periode tertutup | "Periode {periode} sudah ditutup. Pilih tanggal di periode terbuka atau ajukan reopen." |
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| OPS-VAL-058 | Unit tidak dapat di-keep atau dibooking. | "Unit {unit} baru saja dibooking." / "Proyek ini belum disetujui DBO." / "Unit {unit} sedang ditahan." |
| OPS-VAL-059 | Syarat tahap penjualan belum terpenuhi. | "Diskon masih menunggu keputusan DBO." / "PPJB belum diperiksa Finance proyek." / "Isi nomor, tanggal, dan scan PPJB." |
| OPS-VAL-060 | Bukti bayar diterima tanpa mutasi yang cocok, atau ditolak, tanpa alasan. | "Isi alasan: tidak ada mutasi bank yang cocok." / "Isi alasan penolakan." |
| OPS-VAL-061 | Harga atau status unit diubah langsung setelah proyek disetujui, atau harga sudah berubah sejak diajukan. | "Harga unit hanya berubah lewat pengajuan." / "Harga {unit} sudah berubah. Perbarui pengajuan." |
| OPS-VAL-062 | Pembatalan tanpa alasan atau surat batal, atau potongan melebihi uang yang diterima. | "Lampirkan surat batal." / "Potongan melebihi uang yang diterima ({nilai})." |
| OPS-VAL-063 | Penerimaan bukti bayar dibatalkan tanpa alasan. | "Isi alasan pembatalan penerimaan." |
| OPS-VAL-064 | **Peringatan, tidak memblokir.** Bukti bayar mirip bukti lain, atau jumlah pembagiannya melebihi nilai transfer. | "Bukti ini mirip {nomor}. Pastikan bukan bukti yang sama." / "Jumlah pembagian melebihi nilai transfer ({nilai})." |
| OPS-VAL-071 | **Peringatan:** PT sudah PKP dan P-16 menyala, tetapi perlakuan PPN penjualannya belum diisi. Uang tetap diterima tanpa baris PPN dan muncul di RPT-OPS-25 sebagai "belum ditetapkan" (29 Des 2026, DOC-25 K71) | — |
| OPS-VAL-077 | Harga unit di bawah HPP anggaran (R-45.12, R-46.4, R-46.11). | "Harga {unit} di bawah HPP anggaran. Naikkan harganya." |
| OPS-VAL-078 | HPP anggaran tipe unit belum ditetapkan (R-45.13, R-46.4, R-46.11). | "HPP anggaran {tipe} belum diisi. Unit ini belum dapat dijual. Hubungi Finance proyek." |
| OPS-VAL-081 | Bukti pajak ganti nama belum lengkap (R-46.24). | "Isi jenis dan nomor bukti pajak pembeli lama. Tanpa itu nama baru belum berlaku." |
| OPS-VAL-082 | Ganti nama atau pindah unit tidak memenuhi syarat (R-46.25, R-46.27). | "Pilih alasan ganti nama." / "Unit tujuan harus di PT dan project yang sama." / "Unit {unit} sudah tidak tersedia." / "Ganti nama dan pindah unit tidak diizinkan di project ini." |
| OPS-VAL-083 | Batal karena menunggak belum lengkap (R-47.13). | "Lampirkan surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirimnya." / "Isi tanggal surat peringatan terakhir." / "Alasan ini hanya untuk PPJB yang sudah ditandatangani." |
| OPS-VAL-084 | **Peringatan** (R-47.13). | "Tunggakan tertua baru {n} hari, batasnya {batas} hari." / "Tenggat peringatan terakhir baru lewat pada {tanggal}." |
| OPS-VAL-085 | **Peringatan** (R-45.14, R-46.4). | "Harga ini di bawah titik impas {selisih}. Penjualan ini rugi." |
| OPS-VAL-086 | **Peringatan** (R-45.14). | "Titik impas {tipe} belum diisi." / "Titik impas {tipe} lebih kecil dari HPP anggaran. Periksa hitungannya." / "Titik impas {tipe} lebih besar dari harga terendah. Periksa hitungannya." |
| OPS-VAL-087 | Perpanjangan ditolak (R-45.17). | "Masa {keep/booking} unit {unit} sudah pernah diperpanjang." / "Isi alasan perpanjangan." |
| OPS-VAL-089 | Jenis produk belum boleh dijual (R-45.18). | "{Kavling tanpa rumah/Petak makam} belum dapat dijual di project ini. Tunggu jawaban Legal." |
| OPS-VAL-090 | **Peringatan** (R-46.28). | "Uang masuk {persen}% dari harga, sedangkan syarat PPJB belum lengkap. Batasnya {P-15}%." |
| OPS-VAL-091 | **Peringatan** (R-46.30). | "Jadwal diperpanjang dan harga naik {selisih}. Perpanjangan seharusnya memakai harga tetap." |

## Kriteria uji

Contoh memakai unit C/05 seharga Rp 285.000.000 tunai atau Rp 300.000.000 dicicil 12 bulan, belum termasuk pajak.

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-PROP-01a | FR-PROP-09, P0 | Given file berisi 50 unit dan satu nomor unit ganda, when mode uji dijalankan, then baris yang ganda ditunjuk dan belum ada unit yang tersimpan. |
| AC-PROP-01b | FR-PROP-09, P0 | Given unit C/05 sudah dibooking, when file lama diimpor ulang, then status dan harga C/05 tidak berubah. |
| AC-PROP-01c | FR-PROP-09, P0 | Given unit C/05 sedang di-keep, when Stok Unit dibuka, then sisa masa keep dan nama Sales tampil. |
| AC-PROP-02a | FR-PROP-31, P0 | Given proyek belum disetujui, when Sales melakukan keep, then ditolak OPS-VAL-058. |
| AC-PROP-02b | FR-PROP-31, P0 | Given Tahap 1 sedang dijual, when Tahap 2 diajukan, then unit Tahap 1 tetap dapat dibooking dan unit Tahap 2 baru tersedia setelah disetujui. |
| AC-PROP-02c | FR-PROP-31, P0 | Given harga terendah atau HPP anggaran satu tipe belum diisi, when proyek diajukan, then DBO melihat peringatan dan tetap dapat menyetujui. Tipe yang HPP anggarannya kosong belum dapat dijual (AC-PROP-02e). |
| AC-PROP-02d | FR-PROP-31, P0 | Given harga daftar satu tipe di bawah HPP anggaran, when proyek disetujui DBO, then unit tipe itu berstatus ditahan sampai harganya dinaikkan, dan tipe lain dapat dijual (**Usulan**, DOC-25 K82). |
| AC-PROP-02e | FR-PROP-31, P0 | Given proyek sudah disetujui dan HPP anggaran satu tipe belum diisi, when Sales melakukan keep atau booking unit tipe itu, then ditolak OPS-VAL-078; when Finance proyek mengisi HPP dan DBO menyetujuinya, then unit itu dapat di-keep (DOC-25 K83). |
| AC-PROP-02f | FR-PROP-31, P0 | Given titik impas satu tipe belum diisi, atau lebih kecil dari HPP anggaran, when proyek diajukan, then muncul OPS-VAL-086 dan proyek tetap dapat disetujui (DOC-25 K89). |
| AC-PROP-02g | FR-PROP-31, P0 | Given P-22 mati, when unit kavling tanpa rumah hendak di-keep, then ditolak OPS-VAL-089; when pembeli lama unit itu dimuat sebagai pembeli berjalan, then diterima (DOC-25 K91). [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| AC-PROP-03a | FR-PROP-35, P0 | Given proyek sudah disetujui, when harga unit diubah langsung, then ditolak OPS-VAL-061. |
| AC-PROP-03b | FR-PROP-35, P0 | Given pengajuan naik dari Rp 285.000.000 ke Rp 295.000.000 untuk dua unit dan satu di antaranya sudah dibooking, when DBO menyetujui, then unit kosong menjadi Rp 295.000.000 dan pembeli yang booking tetap Rp 285.000.000. |
| AC-PROP-03c | FR-PROP-35, P0 | Given DBO membuat pengajuan sendiri, when ia menyetujuinya, then ditolak ACC-VAL-013. |
| AC-PROP-03d | FR-PROP-35, P0 | Given HPP anggaran Rp 200.000.000, when harga unit diajukan turun menjadi Rp 195.000.000, then ditolak OPS-VAL-077 dan pengajuan tidak terkirim. |
| AC-PROP-03e | FR-PROP-35, P0 | Given titik impas Rp 221.052.632, when harga unit diajukan turun menjadi Rp 215.000.000, then DBO melihat OPS-VAL-085 dan tetap dapat menyetujui (DOC-25 K89). |
| AC-PROP-04a | FR-PROP-21, P0 | Given dua Sales menekan Booking untuk unit C/05 pada saat yang sama, then satu berhasil dan yang lain ditolak OPS-VAL-058. |
| AC-PROP-04b | FR-PROP-21, P0 | Given masa keep habis dan PPJB belum diajukan, when job pelepasan berjalan, then unit kembali tersedia dan uangnya tetap di 2121. |
| AC-PROP-04c | FR-PROP-21, P0 | Given penjualan milik Sales lain, when saya membuka Penjualan Unit, then nama, telepon, dan dokumen pembelinya tidak tampil. |
| AC-PROP-04d | FR-PROP-21, P0 | Given booking habis 19 April 2027 dan P-02 = 14 hari, when Supervisor Lokasi menekan Perpanjang dengan alasan, then batasnya menjadi 3 Mei 2027, harganya tetap, dan riwayatnya mencatat batas lama, batas baru, serta alasannya (DOC-25 K90). |
| AC-PROP-04e | FR-PROP-21, P0 | Given booking itu sudah diperpanjang satu kali dan P-21 = 1, when diperpanjang lagi, then ditolak OPS-VAL-087. |
| AC-PROP-04f | FR-PROP-21, P0 | Given Supervisor Lokasi tercatat sebagai penjual unit itu, when ia memperpanjang, then ditolak ACC-VAL-013 (SOD-17); when DBO memperpanjang, then diterima. |
| AC-PROP-04g | FR-PROP-21, P0 | Given keep sudah diperpanjang satu kali, when naik ke booking, then booking memakai masa P-02 yang baru dan boleh diperpanjang satu kali (**Usulan**). |
| AC-PROP-05a | FR-PROP-03, P0 | Given harga cicilan 12 bulan Rp 300.000.000, booking fee Rp 5.000.000, dan DP 20%, when jadwal dibuat, then DP tersisa Rp 55.000.000 dan ada 12 angsuran Rp 20.000.000. |
| AC-PROP-05b | FR-PROP-03, P0 | Given pembeli masih booking, when cara bayar diganti ke tunai, then harga menjadi Rp 285.000.000 dan jadwalnya dihitung ulang. |
| AC-PROP-05c | FR-PROP-03, P0 | Given PPJB sudah diajukan, when cara bayar diganti langsung, then ditolak dan pengguna diarahkan ke addendum. |
| AC-PROP-05d | FR-PROP-03, P0 | Given harga tunai Rp 285.000.000, P-15 = 80%, dan daftar periksa PPJB belum lengkap, when jadwal atau uang masuk melebihi Rp 228.000.000 tanpa PPN, then muncul OPS-VAL-090 dan uangnya tetap dicatat (DOC-25 K91). |
| AC-PROP-05e | FR-PROP-03, P0 | Given P-15 = 80%, when diubah menjadi 90%, then ditolak OPS-VAL-074; when diubah menjadi 70%, then diterima. |
| AC-PROP-06a | FR-PROP-22, P0 | Given diskon menunggu DBO, when saya menaikkan keep ke booking, then ditolak OPS-VAL-059. |
| AC-PROP-06b | FR-PROP-22, P0 | Given diskon diajukan DBO dengan alasan, when dikirim, then langsung disetujui atas nama DBO dan Accounting diberi tahu. |
| AC-PROP-06c | FR-PROP-22, P0 | Given harga setelah diskon di bawah harga terendah, when DBO membuka pengajuan, then peringatan dan selisihnya tampil dan DBO tetap dapat memutuskan. |
| AC-PROP-06d | FR-PROP-22, P0 | Given HPP anggaran Rp 200.000.000, when harga setelah diskon Rp 195.000.000 diajukan oleh Sales atau DBO, then ditolak OPS-VAL-077; when harganya Rp 200.000.000, then pengajuan terkirim. |
| AC-PROP-06e | FR-PROP-22, P0 | Given pembeli berjalan di unit yang HPP anggarannya belum diisi, when diskon baru diajukan, then ditolak OPS-VAL-078 (**Usulan**, DOC-25 K83). |
| AC-PROP-06f | FR-PROP-22, P0 | Given HPP anggaran Rp 200.000.000 dan titik impas Rp 221.052.632, when harga setelah diskon Rp 215.000.000 diajukan, then DBO melihat "di bawah titik impas Rp 6.052.632, penjualan ini rugi" dan tetap dapat memutuskan (DOC-25 K89). |
| AC-PROP-06g | FR-PROP-22, P0 | Given harga terendah tunai Rp 262.500.000, kenaikan cicilan Rp 15.000.000, dan harga terendah cicilannya kosong, when cicilan didiskon menjadi Rp 270.000.000, then peringatan membandingkannya dengan Rp 277.500.000. |
| AC-PROP-07a | FR-PROP-22, P0 | Given PPJB belum diperiksa Finance proyek, when saya menandainya ditandatangani, then ditolak OPS-VAL-059. |
| AC-PROP-07b | FR-PROP-22, P0 | Given uang masuk Rp 5.000.000 dan PPJB sudah diperiksa, when ditandai ditandatangani, then D 2121 / K 2122 Rp 5.000.000 dan unit berstatus SOLD. |
| AC-PROP-07c | FR-PROP-22, P0 | Given PPJB sudah ditandatangani, when harga perlu berubah, then perubahan berlaku setelah addendum disetujui DBO dan nilai lamanya tetap terlihat. |
| AC-PROP-07d | FR-PROP-22, P0 | Given pembeli booking diganti saudaranya dan bukti setor pajaknya belum ada, when DBO menyetujui, then pengajuan menunggu bukti pajak, nama lama tetap berlaku, dan cicilan atas nama lama tetap dapat diterima; when Finance proyek memverifikasi tanpa bukti, then ditolak OPS-VAL-081 (DOC-25 K86). |
| AC-PROP-07e | FR-PROP-22, P0 | Given alasannya koreksi ejaan nama, when DBO menyetujui, then nama baru langsung berlaku tanpa bukti pajak. |
| AC-PROP-07f | FR-PROP-22, P0 | Given uang masuk Rp 60.000.000 dan unit tujuan di project yang sama seharga Rp 330.000.000, when pindah unit disetujui DBO, then sisa tagihan Rp 270.000.000, unit lama kembali tersedia, dan tidak ada jurnal baru. |
| AC-PROP-07g | FR-PROP-22, P0 | Given unit tujuan milik PT atau project lain, when pindah unit diajukan, then ditolak OPS-VAL-082. |
| AC-PROP-07h | FR-PROP-22, P0 | Given sisa Rp 240.000.000 dalam 12 bulan, when addendum memperpanjangnya menjadi 24 bulan dengan harga tetap, then angsurannya Rp 10.000.000 tanpa peringatan; when harganya ikut dinaikkan, then DBO melihat OPS-VAL-091 (DOC-25 K91). |
| AC-PROP-08a | FR-PROP-23, P0 | Given bukti Rp 20.000.000 belum diperiksa, then tagihan tetap dan belum ada voucher. |
| AC-PROP-08b | FR-PROP-23, P0 | Given saya mengunggah bukti itu sendiri, when saya menerimanya, then ditolak ACC-VAL-013. |
| AC-PROP-08c | FR-PROP-23, P0 | Given tagihan Rp 20.000.000 dibayar Rp 25.000.000, when bukti diterima, then angsuran berikutnya tersisa Rp 15.000.000. [⚠17](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PROP-08d | FR-PROP-23, P0 | Given satu transfer Rp 10.000.000 untuk C/05 dan C/06, when bukti di tiap unit berisi Rp 5.000.000 dan nilai transfer Rp 10.000.000, then keduanya diterima tanpa peringatan bukti mirip; when bagian C/06 diisi Rp 6.000.000, then muncul OPS-VAL-064. |
| AC-PROP-08e | FR-PROP-23, P0 | Given bukti dengan nominal, tanggal, dan pengirim yang sama sudah ada, when bukti kedua diunggah, then muncul OPS-VAL-064 dan bukti tetap dapat dikirim. |
| AC-PROP-08f | FR-PROP-23, P0 | Given Rp 5.000.000 milik C/07 sudah diterima di C/05 yang PPJB-nya ditandatangani, when penerimaan dibatalkan dengan alasan, then D 2122 / K Bank Rp 5.000.000, saldo 2121 tidak berubah, dan bukti kembali ke antrean. |
| AC-PROP-08g | FR-PROP-23, P0 | Given penerimaan dibatalkan tanpa alasan, then ditolak OPS-VAL-063. |
| AC-PROP-08h | FR-PROP-23, P0 | Given PT sudah PKP, PPN dipungut 11%, dan PPJB sudah ditandatangani, when bukti Rp 61.050.000 diterima, then D Bank Rp 61.050.000 / K 2122 Rp 55.000.000 / K 2130 Rp 6.050.000 (DOC-25 K71). [⚠4](terbuka.md#1-keputusan-yang-memblokir) [⚠17](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PROP-08i | FR-PROP-23, P0 | Given perlakuan PPN ditanggung pemerintah, when bukti Rp 55.000.000 diterima, then K 2122 Rp 55.000.000 tanpa baris 2130, dan penerimaannya tetap muncul di laporan PPN. |
| AC-PROP-08j | FR-PROP-23, P0 | Given peraturan PPN rumah 2027 belum terbit, when tipe unit diisi, then "ditanggung pemerintah" tidak ada di pilihan isian awal; when Finance proyek memilihnya di satu penjualan, then tersimpan setelah syaratnya diperiksa (DOC-25 K90). |
| AC-PROP-09a | FR-PROP-25, P0 | Given uang masuk Rp 5.000.000 dan PPJB belum ditandatangani, when pembeli batal sendiri dan Supervisor Lokasi menyetujui, then potongan usulan Rp 1.000.000 dan yang dikembalikan Rp 4.000.000. |
| AC-PROP-09b | FR-PROP-25, P0 | Given uang masuk Rp 60.000.000 dari harga Rp 300.000.000 dan PPJB sudah ditandatangani, when pembeli lalai dan DBO menyetujui, then potongan usulan Rp 30.000.000 dan yang dikembalikan Rp 30.000.000. |
| AC-PROP-09c | FR-PROP-25, P0 | Given masih ada bukti yang belum diperiksa, when pembatalan diajukan, then ditolak sampai bukti itu diterima atau ditolak. |
| AC-PROP-09d | FR-PROP-25, P0 | Given uang Rp 5.000.000 ditransfer sebelum unit lepas tetapi buktinya baru dikirim sesudahnya, when unit masih kosong, then pembeli dapat booking lagi dan uangnya dibawa; when unit sudah diambil orang lain, then ia memilih unit lain atau uangnya dikembalikan penuh. |
| AC-PROP-09e | FR-PROP-25, P0 | Given uang masuk Rp 60.000.000 ditambah PPN Rp 6.600.000 dan potongan Rp 30.000.000, when pengembalian dibuat, then yang ditransfer Rp 33.300.000 dan 2130 berkurang Rp 3.300.000 (DOC-25 K71). |
| AC-PROP-09f | FR-PROP-25, P0 | Given PPJB sudah ditandatangani dan pembeli tidak membayar lebih dari 90 hari, when batal diajukan dengan alasan menunggak, surat peringatan terakhir, surat perusahaan, dan bukti kirim keduanya, then pengajuan masuk ke DBO tanpa surat dari pembeli (DOC-25 K88). |
| AC-PROP-09g | FR-PROP-25, P0 | Given bukti kirimnya belum dilampirkan, when diajukan, then ditolak OPS-VAL-083. |
| AC-PROP-09h | FR-PROP-25, P0 | Given tunggakan tertua baru 70 hari, when diajukan dengan lampiran lengkap, then muncul OPS-VAL-084 dan pengajuan tetap dapat dikirim. |
| AC-PROP-09i | FR-PROP-25, P0 | Given yang kembali Rp 85.000.000 dan rekening pembeli tidak dapat dihubungi, when pembatalan sudah disetujui, then Rp 85.000.000 tetap tercatat di 2122 atas nama pembeli dan tidak menjadi pendapatan. |
| AC-PROP-09j | FR-PROP-25, P0 | Given unit wisata dibatalkan, when Finance proyek membuka pembatalannya, then usulan potongan kosong, dan ia mengisi angka beserta pasal PPJB-nya sebelum pengembalian dibuat (DOC-25 K91). |
| AC-PROP-09k | FR-PROP-25, P0 | Given rumah batal sebelum PPJB dan yang harus dikembalikan Rp 30.000.000, when uangnya belum ditransfer pada hari ke-40 sejak surat batal, then SCR-72 menampilkan telat 10 hari dengan perkiraan denda Rp 300.000, dan tidak ada jurnal yang terbentuk (DOC-25 K95). [⚠7](terbuka.md#1-keputusan-yang-memblokir) |
| AC-PROP-09l | FR-PROP-25, P0 | Given rumah batal setelah PPJB, when uangnya belum ditransfer pada hari ke-40, then sistem menampilkan lewat target 10 hari tanpa perkiraan denda. |
| AC-PROP-10a | FR-PROP-30, FR-PROP-42, P0 | Given pembeli lama dengan uang masuk Rp 60.000.000, when dimuat sebagai data awal, then tidak ada voucher baru dan jadwal bayarnya tampil seperti penjualan biasa. |
| AC-PROP-10b | FR-PROP-30, FR-PROP-42, P0 | Given total uang pembeli Rp 500.000.000 dan saldo 2121 ditambah 2122 Rp 495.000.000, when laporan dibuka, then selisih Rp 5.000.000 tampil. |
| AC-PROP-10c | FR-PROP-30, FR-PROP-42, P0 | Given PPN dipungut, when laporan uang pembeli dibuka, then yang dibandingkan dengan 2121 dan 2122 adalah nilai tanpa PPN, dan PPN-nya ada di laporan PPN uang pembeli. |
| AC-PROP-10d | FR-PROP-30, FR-PROP-42, P0 | Given angsuran Rp 20.000.000 dibayar Rp 15.000.000, when lewat jatuh tempo, then sisa Rp 5.000.000 tampil di umur tagihan. |
| AC-PROP-10e | FR-PROP-30, FR-PROP-42, P0 | Given pembeli lama sudah membayar DP Rp 60.000.000 dan satu angsuran Rp 20.000.000 dari harga Rp 300.000.000, when dimuat, then kedua baris itu tampil lunas, sisanya Rp 220.000.000, dan tidak ada tanda menunggak. |
| AC-PROP-10f | FR-PROP-30, FR-PROP-42, P0 | Given pembeli lama masih booking dengan uang Rp 5.000.000 di saldo awal 2121, when PPJB-nya ditandatangani 10 April, then sistem menjurnal D 2121 / K 2122 Rp 5.000.000. |
| AC-PROP-10g | FR-PROP-30, FR-PROP-42, P0 | Given jumlah angsuran Rp 290.000.000 sedangkan harganya Rp 300.000.000, when berkas diajukan, then ditolak OPS-VAL-094; hal yang sama terjadi bila yang dibayar melebihi tagihannya, satu unit punya dua pembeli, atau PPJB tanpa nomor atau tanggal. |
| AC-PROP-10h | FR-PROP-30, FR-PROP-42, P0 | Given 40 unit dengan 12 ditulis TERJUAL dan 28 RENCANA, when DBO menyetujui proyek, then 28 unit menjadi tersedia dan 12 tetap ditahan sampai pembelinya dimuat. |
| AC-PROP-10i | FR-PROP-30, FR-PROP-42, P0 | Given total uang pembeli berbeda dari saldo 2121 atau 2122, when berkas diajukan tanpa alasan, then OPS-VAL-095 meminta alasan; when alasan diisi, then berkas dapat diajukan. |
| AC-PROP-10j | FR-PROP-30, FR-PROP-42, P0 | Given berkas pembeli yang sudah disetujui, when isi yang sama diunggah lagi, then ditolak OPS-VAL-065 (DOC-25 K97). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |
| SOD-11 | Pengisi harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui proyek yang memuat harga itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). [⚠24](terbuka.md#3-pertentangan-antar-dokumen) |
| SOD-12 | Pengaju perubahan harga jual, harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui pengajuan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). |
| SOD-13 | Pengaju pembatalan unit, addendum (termasuk ganti nama dan pindah unit sebelum PPJB, K86), RAB, dan biaya awal unit tidak dapat menyetujui pengajuannya. Pengecualian DBO di SOD-01 **tidak berlaku** (28 Des 2026; untuk addendum dan RAB **Usulan**). |
| SOD-14 | Pengunggah bukti bayar unit tidak dapat menerima bukti yang sama, dan pengaju PPJB atau ganti nama tidak dapat memeriksanya (28 dan 31 Des 2026, **Usulan**). |
| SOD-17 | Penjual unit (Sales penanggung jawab atau pembuat penjualannya) tidak dapat memperpanjang keep atau booking-nya sendiri. Pengecualian DBO di SOD-01 **tidak berlaku** (31 Des 2026). |
| R-33.7 | Semua pengeluaran diverifikasi Accounting sebelum dibayar. Pengembalian uang pelanggan mulai Rp 50.000.000 disetujui Finance lalu Finance Controller (DOC-25 K67). Teks lengkapnya di [faktur-pembayaran](../faktur-pembayaran/spec.md) |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode. [⚠31](terbuka.md#4-yang-belum-ada-di-dokumen)

| Kode | Parameter | Default |
|---|---|---|
| P-01 | Masa berlaku keep | 3 hari; kosong berarti tidak lepas otomatis |
| P-02 | Masa berlaku booking | 14 hari kalender; kosong berarti tidak lepas otomatis |
| P-03 | Pengingat sebelum masa habis | 1 hari untuk keep, 3 hari untuk booking [⚠18](terbuka.md#3-pertentangan-antar-dokumen) |
| P-04 | Uang saat masa keep atau booking habis | Keep dikembalikan penuh; booking dihitung sesuai K19 dan ditetapkan Finance [⚠27](terbuka.md#4-yang-belum-ada-di-dokumen) |
| P-05 | Potongan saat batal | Usulan sistem sesuai K19, ditetapkan Finance |
| P-06 | Penyetuju diskon | DBO, untuk semua diskon |
| P-08 | Accounting pada diskon | Diberi tahu |
| P-09 | Daftar periksa persetujuan proyek | Tujuh butir; yang belum lengkap hanya peringatan |
| P-10 | Jenis akad di PPJB | Kosong dengan peringatan [⚠2](terbuka.md#1-keputusan-yang-memblokir) |
| P-11 | Denda telat bayar | Tidak |
| P-12 | Ganti nama dan pindah unit | Boleh dengan persetujuan DBO sejak booking |
| P-13 | Stok tampil publik | Tidak (P1) |
| P-14 | Daftar periksa sebelum PPJB | 11 butir; yang belum lengkap hanya peringatan [⚠6](terbuka.md#1-keputusan-yang-memblokir) |
| P-15 | Batas uang masuk sebelum syarat PPJB lengkap | 80%, hanya peringatan. Boleh diturunkan, tidak dapat dinaikkan [⚠6](terbuka.md#1-keputusan-yang-memblokir) |
| P-16 | PPN uang pembeli dihitung otomatis | Mati, per PT [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| P-17 | Batas setor uang tunai pembeli | 1 hari kerja, hanya peringatan [⚠28](terbuka.md#4-yang-belum-ada-di-dokumen) |
| P-18 | Batas pengembalian uang pembeli setelah batal | 30 hari kalender |
| P-19 | Umur tunggakan sebelum batal karena lalai | 90 hari, hanya peringatan [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| P-20 | Tenggat surat peringatan terakhir | 14 hari, hanya peringatan [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| P-21 | Batas perpanjangan keep dan booking | 1 kali, masing-masing |
| P-22 | Kavling tanpa rumah boleh dijual | Mati, per project [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| P-23 | Petak makam boleh dijual | Mati, per project [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| P-24 | Denda telat mengembalikan uang pembeli | 1 per mil per hari kalender, hanya perkiraan [⚠7](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-P07 | Tarif PPN default untuk faktur grup | 11% efektif, hanya untuk PT yang sudah PKP pada tanggal transaksi |
| CFG-P08 | Batasi transaksi user ber-scope BU atau Project ke project dalam scope-nya | Tidak; untuk Isykariman diusulkan Ya [⚠21](terbuka.md#3-pertentangan-antar-dokumen) |
| CFG-G03 | Auto-post setelah approval per tipe | Payment Entry: Tidak [⚠17](terbuka.md#3-pertentangan-antar-dokumen) |

P-07 tidak dipakai lagi (DOC-25 K31). Perubahan P-12, P-16, P-22, dan P-23 berlaku setelah disetujui orang kedua (R-34.18).

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-45, FD-46, FD-47, dan FD-13 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Validasi dan laporan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) |
| Cerita dan kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) §I.7 |
| Alur persetujuan | [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §10.11 |
| Milestone dan yang belum boleh dibangun | [DOC-12](../../arsitektur/Panduan-Engineering_DOC-12.md) §9 dan §11.1 |
| Keputusan | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 |
| Pengaturan P-01 sampai P-24 | [Daftar pengaturan](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Daftar-Pengaturan-Master-Dulu.md) §3 |
| Parameter dan templat impor | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan §3.20–§3.23 |
| Gambar alur | [Kartu alur penjualan unit](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/alur-proses/Kartu-Alur-Properti-Penjualan-Unit.html) |
