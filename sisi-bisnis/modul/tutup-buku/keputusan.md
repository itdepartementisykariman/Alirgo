# Saldo awal dan tutup buku (M7): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Dokumen yang belum selesai, hitung ulang stok yang gagal, dan selisih nilai stok hanya menjadi peringatan. Tutup buku tetap bisa jalan | 17 Des 2026 | DOC-25 K11 |
| Laba rugi akhir tahun dipindahkan ke laba ditahan secara otomatis | 17 Des 2026 | DOC-25 K12 |
| Cut-over berlaku untuk setiap PT. PT lama membawa saldo awal, PT baru mulai dari nol. Tanggalnya ditetapkan menjelang go-live | 17 Des 2026 | DOC-25 K17 |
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

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Kapan tanggal cut-over setiap PT, siapa yang menandatangani saldo awalnya, dan apakah saldo awal piutang dan utang dimasukkan per faktur atau cukup total per akun? (CFG-M01, CFG-M05) | Data saldo awal belum bisa disiapkan. Target go-live 29 Maret 2027. Bila hanya total per akun, umur tagihan lama tidak terlihat | Finance Controller, Manajemen, Accounting |
| 9 | Bagaimana jurnal dan tutup buku bulanan berjalan sekarang? (OQ-FIN-22) | Checklist belum dicocokkan dengan kebiasaan tim, sehingga ada langkah yang mungkin terlewat | Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Akun 3900 yang belum nol saat bulan go-live ditutup | Boleh ditutup dengan peringatan (CFG-I05). Setelah cut-over akun ini tetap wajib nol |
| Status di antara terbuka dan tertutup (QD-007) | Tidak ada. Selama terbuka, semua bagian masih bisa mencatat di bulan itu |
| Pembukaan kembali periode (SOP-11) | Controller mengisi alasan, tanpa persetujuan orang kedua |
| Jurnal penutup tahun | Dibuat sistem, diperiksa Controller, lalu diposting (DOC-25 K12) |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Jurnal penutup tahun otomatis | Sudah diputuskan, kebutuhan rincinya belum ditulis. Harus jadi sebelum tutup tahun buku pertama |
| Urutan pembangunan | Checklist baru lengkap setelah modul integrasi, bank, pembelian, penjualan, dan stok jadi. Sebelum itu, sebagian pemeriksaan dilakukan manual |
| Pembebanan otomatis biaya dibayar di muka | Sudah diputuskan, rancangannya belum ada. Sampai jadi, dijurnal manual setiap bulan |
| Kolom file saldo awal | Contoh file di [alur.md](alur.md) akan bertambah, antara lain rekening bank dan PT lawan. Tunggu versi akhirnya sebelum mengisi data |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/tutup-buku/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §4, §5, dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5 dan §12.
