# Penjualan (M15): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Pesanan yang sudah disetujui dibatalkan lewat pengajuan pembuatnya dengan alasan, lalu disetujui penyetuju terakhir | 17 Des 2026 | DOC-25 K9 |
| Barang ke PT lain dalam grup dipindahkan senilai harga pokok. Penjualan antar-PT dengan untung tidak masuk go-live | 7 Des 2026 | OQ-OPS-04 |
| Penjualan unit properti, PPJB, dan jadwal angsuran tidak masuk go-live | 16 Des 2026 | DOC-25 K1 |
| Tanpa DP, barang boleh dikirim sebelum atau sesudah pelanggan membayar penuh. Dengan DP, urutannya DP, kirim, lalu pelunasan | 11 Des 2026 | BR-OPS-024 |
| Barang tidak bisa dikirim tanpa pesanan penjualan | 7 Des 2026 | CFG-SL01 |
| Harga di bawah daftar harga harus disetujui lebih dulu | 7 Des 2026 | CFG-SL04 |
| Batas kredit berupa peringatan. PT tertentu boleh memilih blokir | 7 Des 2026 | CFG-SL03, OQ-OPS-09 |
| Barang yang dikirim tidak boleh melebihi pesanan | 7 Des 2026 | CFG-SL06 |
| Stok tidak boleh minus | 7 Des 2026 | CFG-ST02 |
| Penjualan kasir gym masuk sebagai ringkasan harian per gudang | 7 Des 2026 | OQ-OPS-20, CFG-SL07 |
| Barang yang berpindah ke PT lain dalam grup dicatat senilai harga pokok, tanpa persetujuan PT tujuan | 7 Des 2026 | OQ-OPS-04, OQ-OPS-18 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | **Setuju dengan usulan ini?** Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka. Pendapatan diakui saat barang dikirim, dan PPN mengikuti saat uang diterima (OQ-FIN-35, DOC-25 K22) | Rancangan memakai usulan ini. Faktur barang baru terbit setelah barang dikirim | Accounting |
| 9 | Seperti apa bentuk cetak penawaran, pesanan, dan surat jalan per PT? (DOC-22 F-08) | Penawaran belum bisa dicetak dari sistem | Product Owner, Finance |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Booking fee, DP, dan angsuran properti selama go-live: [Faktur dan pembayaran](../faktur-pembayaran/keputusan.md#perlu-dijawab) nomor 2
- Data dari sistem gym: [Integrasi](../integrasi/keputusan.md#perlu-dijawab) nomor 2

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Diskon | Sistem memeriksa apakah harga akhir di bawah daftar harga. Tidak ada batas diskon tersendiri |
| Batas kredit (CFG-SL03) | Semua PT hanya mendapat peringatan |
| Barang kembali dari pelanggan | Dicatat Manajer Penjualan atau Kepala Gudang. Barang pengganti memakai pesanan baru |
| Pembatalan surat jalan | Disetujui atasan di modulnya, misalnya Kepala Gudang, karena surat jalan tidak punya penyetuju (DOC-25 K9) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Rancangan rinci modul persetujuan | Tombol setuju, tolak, dan batal menunggu modul ini jadi. Siapa yang menyetujui tidak berubah |
| Urutan pembangunan faktur, pembelian, dan penjualan | Hitungan batas kredit baru lengkap setelah faktur penjualan jadi |
| Tempat data untuk ringkasan harian kasir gym | Menahan penjualan kasir gym, walaupun sistem gym sudah bisa mengirim data |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/penjualan/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md), [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §13, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
