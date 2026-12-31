# Laporan dan dashboard (M5, M10): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Dana yang dipinjamkan ke PT lain masuk kelompok Investasi, dan yang dipinjam masuk Pendanaan. Diputuskan tim proyek (K98), terbuka untuk koreksi Accounting dan auditor | 31 Des 2026 | DOC-25 K84, TA-51 |
| Arus kas memakai metode langsung: uang yang benar-benar masuk dan keluar, per PT, BU, project, dan cabang. Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Accounting dan auditor | 30 Des 2026 | DOC-25 K79, TA-51 |
| Neraca menampilkan laba tahun lalu yang belum ditutup di baris tersendiri sejak go-live. Laba Rugi tidak menghitung jurnal penutup | 30 Des 2026 | DOC-25 K78 |
| DBO bisa membaca laporan untuk BU atau project yang dipegangnya | 30 Des 2026 | DOC-25 K77 |
| Laporan yang bisa diekspor saat go-live: enam laporan akuntansi, 13 laporan operasional, daftar PPh dipotong, dan laporan unit properti | 29 Des 2026 | DOC-25 K61 |
| Cabang adalah sub-project di bawah project. Laporan per cabang disusun dengan memilih project-nya beserta sub-project di bawahnya, tanpa penanda cabang di setiap baris | 18 Des 2026 | DOC-25 K27 (menggantikan A4, B4) |
| Rekonsiliasi bank dan tanda tangannya untuk semua rekening dikerjakan Finance HO sebagai Treasury Grup. Finance BU dan Finance project tidak merekonsiliasi; mereka melihat hasilnya dan menjelaskan mutasi yang belum cocok | 18 Des 2026 | DOC-25 K25 |
| Saat go-live cukup laporan gabungan untuk manajemen, berlabel "belum dieliminasi antar-PT". Transaksi antar-PT masih terhitung di kedua sisi. Laporan konsolidasi resmi menyusul, dan wajib bila ada PT induk yang mengendalikan PT lain | 17 Des 2026 | DOC-25 K23 |
| Laporan arus kas aktual ada saat go-live. Perkiraan kas menyusul. Rinciannya di K79 | 17 Des 2026 | DOC-25 K13 |
| Laporan per Unit Bisnis memakai BU di struktur organisasi | 17 Des 2026 | DOC-25 K14 |
| Tidak ada jabatan atau role CFO. Penggantinya Treasury / Finance Grup, yang di Isykariman dipegang Finance HO. Tanda tangan rekonsiliasi bank sudah diputuskan (DOC-25 K25, 18 Des 2026); pemegang laporan tingkat grup masih usulan | 17 Des 2026 | DOC-14 §3.69 |
| Umur piutang dikelompokkan: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari. Kelompoknya bisa diubah | 16 Des 2026 | DOC-25 B9 |
| Laba Rugi dan Neraca disusun mengikuti urutan daftar akun. Susunan buatan sendiri menyusul di tahap berikutnya | 7 Des 2026 | FDD-08 |
| Ekspor ke Excel dan CSV. File hanya bisa diunduh pemintanya dan berlaku 7 hari | 7 Des 2026 | FDD-09 |
| Laporan yang butuh lebih dari 30 detik dikirim sebagai file | 7 Des 2026 | CFG-L04 |
| PT bisa dipakai sebagai filter di semua laporan berjenjang, tanpa diisi pengguna | 7 Des 2026 | D-ORG-17 |
| Tidak ada subtotal untuk kelompok bekas Sub BU | 7 Des 2026 | OQ-IKG-10 |
| Peringatan muncul bila saldo satu project di rekening bersama di bawah Rp 100.000.000 | 7 Des 2026 | CFG-P04 |
| Angka di dashboard dibandingkan dengan periode sebelumnya. Ekspor dashboard ke Excel dulu | 2 Des 2026 | D-ORG-11 |
| Tahap pertama tanpa eliminasi transaksi antar-PT. Laporan gabungan diberi label laporan manajemen | 1 Des 2026 | D-ORG-04 |

## Perlu dijawab

Tidak ada keputusan yang ditunggu. Metode langsung, letak dana antar-PT, serta pembayaran tanah dan pembangunan unit di kelompok Operasi sudah diputuskan tim proyek (K98). Koreksi Accounting dan auditor sebaiknya datang sebelum 15 Januari 2027, saat desain dikunci (TA-51).

### Dikumpulkan setelah fase development

Data ini tidak menahan pembangunan sistem.

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Tanda baris arus kas untuk tiap akun, dicek di workshop akun. Usulannya di [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.D.2 (CFG-D10, TA-51) | Uangnya masuk baris "Belum dikelompokkan" dengan peringatan | Accounting |
| 2 | PT mana yang punya pinjaman atau pembiayaan bank? (TA-51) | Akun usulannya sudah ada (2210, 2220, 2230), tetapi belum diketahui PT mana yang memakainya | Finance Controller |
| 3 | Angka arus kas Januari–Maret 2027 dari catatan lama (TA-51) | Laporan setahun 2027 hanya memuat transaksi sejak April | Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 dan 31 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Kepala BU dan Finance Project membuka isi voucher | Boleh melihat tanpa bisa mengubah. Baris milik project lain disembunyikan |
| Pembanding angka Januari sampai bulan ini | Rentang tepat sebelumnya |
| Data lama project yang pindah BU | Kepala BU lama melihat data sampai tanggal pindah, Kepala BU baru melihat data sesudahnya |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan | Dashboard muncul bertahap. Bagian rekonsiliasi bank dan peringatan saldo project baru terisi setelah modul bank jadi. Analisis per dimensi menyusul setelah modul dimensi |
| Cara menyimpan hak akses di file ekspor | Tidak mengubah isi laporan. File tetap hanya berisi data yang boleh dilihat pemintanya |
| Keterlambatan data di laporan besar | Transaksi yang baru diposting mungkin belum langsung terlihat. Layar selalu menampilkan waktu datanya |
| Tempat laporan penjualan, pembelian, persetujuan, serta umur piutang dan utang (GAP-11) | Sudah diputuskan ikut go-live (K61), tetapi letaknya di menu belum ditetapkan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/laporan/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §2 dan §12, [DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-15](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Analisis-Dashboard-Grup_DOC-15.md), dan [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) untuk arus kas.
