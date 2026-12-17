# Saldo awal dan tutup buku (M7): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Biaya dibayar di muka, misalnya sewa, dibebankan per bulan secara otomatis lewat jadwal di sistem | 16 Des 2026 | DOC-25 K2 |
| Saldo awal aset tetap masuk sebagai saldo akun. Penyusutan serta utang PPh dan BPJS dijurnal manual saat go-live | 16 Des 2026 | DOC-25 K1 |
| Periode akuntansi bulanan, Januari–Desember | 16 Des 2026 | DOC-25 A11 |
| Target tutup buku: hari kerja ke-5 setelah bulan berakhir (H+5) | 7 Des 2026 | CFG-I09 |
| Periode ditutup berurutan. Aturan ini bisa dimatikan per PT | 7 Des 2026 | FDD-11 |
| Yang dipindahkan dari sistem lama hanya saldo, bukan riwayat transaksi | 7 Des 2026 | CFG-M04 |
| Selisih sementara saat memasukkan saldo awal ditampung di akun 3900, dan akun itu wajib nol setelah cut-over | 7 Des 2026 | CFG-M02 |
| Saldo awal stok masuk lewat hitung fisik pembukaan, tidak lewat file saldo awal | 7 Des 2026 | BR-OPS-028 |
| Checklist tutup buku ditambah empat pemeriksaan untuk penjualan, pembelian, dan stok | 7 Des 2026 | DOC-18 §13 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Kapan tanggal cut-over setiap PT, dan siapa yang menandatangani saldo awalnya? (CFG-M01, CFG-M05) | Data saldo awal belum bisa disiapkan. Target go-live 29 Maret 2027 | Finance Controller, Manajemen |
| 2 | Bila ada dokumen penjualan, pembelian, atau stok yang belum selesai, hitung ulang nilai stok yang gagal, atau nilai stok yang berbeda dari akun persediaan: tutup buku ditahan, atau cukup diperingatkan? (CFG-I11–I13) | Sementara ditahan. Satu dokumen gudang yang tertinggal bisa menunda tutup buku satu PT | Controller |
| 3 | Berapa hari barang yang sudah diterima tetapi belum ditagih pemasok dianggap terlalu lama? (CFG-I14) | Pemeriksaan ini belum bisa dinyalakan | Controller |
| 4 | Bila akun 3900 belum nol, bulan go-live boleh ditutup? Dokumen yang ada berbeda | Sementara boleh, dengan peringatan. Selisih saldo awal bisa terbawa ke bulan berikutnya | Controller |
| 5 | Di akhir tahun, laba rugi dipindahkan ke laba ditahan dengan jurnal manual atau otomatis? Apakah tahun buku ditutup tersendiri? (GAP-01) | Sementara dijurnal manual di bulan terakhir tahun buku, dan cukup menutup 12 periodenya | Finance Controller, Product Owner |
| 6 | Perlu status di antara terbuka dan tertutup? Contohnya gudang sudah tidak bisa mencatat, tetapi Accounting masih bisa (QD-007) | Hanya ada terbuka dan tertutup. Selama terbuka, semua bagian masih bisa mencatat di bulan itu | Finance Controller |
| 7 | Siapa yang menyetujui pembukaan kembali periode, dan apa buktinya? (SOP-11) | Sistem hanya meminta alasan dari Controller, tanpa persetujuan orang kedua | Finance Controller, Manajemen |
| 8 | Saldo awal piutang dan utang dimasukkan per faktur, atau cukup total per akun? | Sementara total per akun. Umur tagihan lama tidak terlihat, dan pelunasannya tidak bisa dikaitkan ke faktur lama | Accounting, Finance |
| 9 | Bagaimana jurnal dan tutup buku bulanan berjalan sekarang? (OQ-FIN-22) | Checklist belum dicocokkan dengan kebiasaan tim, sehingga ada langkah yang mungkin terlewat | Accounting |
| 10 | Apakah semua nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui? | Sistem memakai nilai rekomendasi | Controller, Finance Controller |

Nomor 4 dan 8 ditemukan saat menyusun modul ini. Nomor 2, 3, 6, dan 7 sudah tertulis di dokumen lain, tetapi belum masuk daftar di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan | Checklist baru lengkap setelah modul integrasi, bank, pembelian, penjualan, dan stok jadi. Sebelum itu, sebagian pemeriksaan dilakukan manual |
| Pembebanan otomatis biaya dibayar di muka | Sudah diputuskan, rancangannya belum ada. Sampai jadi, dijurnal manual setiap bulan |
| Kolom file saldo awal | Contoh file di [alur.md](alur.md) akan bertambah, antara lain rekening bank dan PT lawan. Tunggu versi akhirnya sebelum mengisi data |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/tutup-buku/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §4, §5, dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5 dan §12.
