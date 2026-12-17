# Penjualan (M15): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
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
| 1 | Pelanggan membayar penuh sebelum barang dikirim. Apakah pendapatan dan PPN diakui saat faktur terbit, atau setelah barang dikirim? (OQ-FIN-35, ditahan) | Faktur barang baru bisa terbit setelah barang dikirim. Uang yang sudah masuk dicatat sebagai uang muka | Finance, Accounting |
| 2 | Siapa boleh membatalkan pesanan atau surat jalan yang sudah disahkan, dan apakah perlu persetujuan? (OQ-WF-07) | Tombol batal tidak dibuat. Pesanan hanya bisa ditutup sisanya, dan barang yang sudah dikirim dikoreksi lewat retur | Finance, Operasional |
| 3 | Selama modul properti belum ada, booking fee, DP, dan angsuran dicatat langsung di ERP per pelanggan, atau tetap di sistem unit lalu dijurnal berkala? (TA-24) | Penjualan unit properti tidak bisa dicatat di modul ini | Finance, Accounting, Sales |
| 4 | Apakah sistem Gym bisa mengirim data sendiri, atau hanya bisa diekspor? (OQ-FIN-12) | Penjualan kasir gym dicatat di luar modul ini, jadi stok gym tidak berkurang otomatis | IT Gym |
| 5 | Berapa diskon paling besar yang boleh diberikan tanpa persetujuan? | Sistem hanya memeriksa apakah harga akhir di bawah daftar harga | Manajer Penjualan |
| 6 | PT mana yang batas kreditnya memakai mode blokir? (CFG-SL03) | Semua PT hanya mendapat peringatan, jadi pesanan tetap bisa dikirim walau batas terlampaui | Finance Controller, Manajer Penjualan |
| 7 | Apakah ada PT yang menjual ke PT lain dalam grup dengan mengambil untung, dan apakah itu dibutuhkan saat go-live? | Penjualan ke PT sendiri ditolak. Barang dipindahkan senilai harga pokok | Finance Controller, Manajemen |
| 8 | Siapa yang mencatat barang kembali dari pelanggan: Manajer Penjualan, Kepala Gudang, atau Staf Gudang? Bila barangnya diganti, apakah memakai pesanan lama atau baru? | Sementara Manajer Penjualan atau Kepala Gudang, dan barang pengganti memakai pesanan baru | Manajer Penjualan, Kepala Gudang |
| 9 | Seperti apa bentuk cetak penawaran, pesanan, dan surat jalan per PT? (DOC-22 F-08) | Penawaran belum bisa dicetak dari sistem | Product Owner, Finance |

Nomor 5, 7, dan 8 ditemukan saat menyusun modul ini. Nomor 1, 4, 6, dan 9 sudah tercatat di dokumen lain. Ketujuhnya belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Tempat menyimpan persetujuan harga dan kredit | Menahan tombol setuju dan tolak. Siapa yang menyetujui tidak berubah |
| Urutan pembangunan faktur, pembelian, dan penjualan | Hitungan batas kredit baru lengkap setelah faktur penjualan jadi |
| Tempat data untuk ringkasan harian kasir gym | Menahan penjualan kasir gym, walaupun nomor 4 sudah dijawab |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/penjualan/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md), [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §13, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
