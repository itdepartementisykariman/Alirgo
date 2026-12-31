# Penjualan umum (M15): keputusan

> **Setelah go-live** (DOC-25 K35). Tidak ada jawaban di file ini yang menahan go-live, kecuali nomor 10.

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Penjualan barang dan jasa umum ditunda sampai setelah go-live 29 Maret 2027. Saat go-live hanya wadah datanya yang disiapkan. Diputuskan tim proyek, terbuka untuk koreksi manajemen | 26 dan 31 Des 2026 | DOC-25 K35, K98 |
| Harga di bawah daftar, barang kembali, dan penutupan pesanan diputuskan Supervisor Lokasi, menggantikan Manajer Penjualan. Diskon di atas batas dan pelampauan batas kredit naik ke DBO | 26 Des 2026 | DOC-25 K32, CFG-SL08 |
| Batas diskon Supervisor diatur per lokasi dan boleh diganti kapan saja. Selama kosong, Supervisor memutuskan dan DBO diberi tahu | 26 Des 2026 | DOC-25 K32, CFG-SL08 |
| Stok gym tetap dicatat di sistem GFC sampai ringkasan kasir hariannya siap | 27 Des 2026 | DOC-25 K43 |
| Barang boleh dikirim sebelum atau sesudah pelanggan membayar. Uang yang masuk lebih dulu dicatat sebagai uang muka, dan faktur barang terbit setelah barang dikirim. Menggantikan aturan 11 Des 2026 | 17 Des 2026 | DOC-25 K22, BR-OPS-024 |
| Pendapatan diakui saat barang dikirim. Untuk PT yang PKP, PPN mengikuti saat uang diterima | 17 Des 2026 | DOC-25 K22 |
| Pesanan yang sudah disetujui dibatalkan lewat pengajuan pembuatnya dengan alasan, lalu disetujui penyetuju terakhir | 17 Des 2026 | DOC-25 K9 |
| Barang ke PT lain dalam grup dipindahkan senilai harga pokok. Penjualan antar-PT dengan untung tidak masuk go-live | 7 Des 2026 | OQ-OPS-04 |
| Penjualan unit properti, PPJB, dan jadwal angsuran **ikut** go-live, di modul [Penjualan unit](../penjualan-unit/keputusan.md). Mengubah keputusan 16 Des 2026. Konfirmasi manajemen belum tercatat | 25 Des 2026 | DOC-25 K30 |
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
| 10 | Adakah sewa kost atau penjualan jasa di luar unit properti saat go-live, dan apakah Accounting perlu menerbitkan faktur langsung tanpa pesanan? (K35) | Cara membuat faktur pelanggan saat go-live belum bisa dipastikan | Accounting, Penjualan |
| 11 | Unit bisnis mana yang nantinya memakai penjualan barang: gym, kafe, toko, atau lainnya? (K35) Dijawab setelah go-live | Urutan pengerjaannya belum bisa ditentukan | Manajemen, Penjualan |
| 9 | Seperti apa bentuk cetak penawaran, pesanan, dan surat jalan per PT? (DOC-22 F-08) Dijawab setelah go-live | Dokumennya belum bisa dicetak dari sistem | Product Owner, Finance |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Data dari sistem gym: [Integrasi](../integrasi/keputusan.md#perlu-dijawab) nomor 2

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Diskon | Sistem memeriksa apakah harga akhir di bawah daftar harga. Tidak ada batas diskon tersendiri |
| Batas kredit (CFG-SL03) | Semua PT hanya mendapat peringatan |
| Barang kembali dari pelanggan | Dicatat Supervisor Lokasi atau Kepala Gudang. Barang pengganti memakai pesanan baru |
| Pembatalan surat jalan | Disetujui atasan di modulnya, misalnya Kepala Gudang, karena surat jalan tidak punya penyetuju (DOC-25 K9) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Layar penawaran, pesanan, dan surat jalan | Dibangun setelah go-live. Kerangka datanya sudah disiapkan, jadi tidak perlu memindahkan data nanti |
| Faktur penjualan tanpa pesanan | Menunggu jawaban nomor 10 |
| Tempat data untuk ringkasan harian kasir gym | Menahan penjualan kasir gym dan pemindahan stok gym dari GFC |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/penjualan/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md), [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §13, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
