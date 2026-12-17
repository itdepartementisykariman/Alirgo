# Master data operasional (M12): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Setiap PT punya satu akun default pendapatan dan satu akun default beban. Akun default per kelompok barang menjadi usulan pengembangan | 16 Des 2026 | DOC-25 A2 |
| NPWP memakai 16 digit, orang pribadi memakai NIK, dan kode tempat usaha (NITKU) memakai 22 digit, sesuai standar DJP | 16 Des 2026 | DOC-25 A6 |
| Daftar satuan standar awal sudah ada dan bisa ditambah kapan saja | 16 Des 2026 | DOC-25 A9 |
| Rating pemasok diperbarui tim Procurement. Penilaian pemasok dengan bobot dikerjakan setelah go-live | 16 Des 2026 | DOC-25 TA-10b, B7 |
| Master Kontrak tidak ikut go-live. Nomor kontrak dan periodenya diisi sebagai teks | 16 Des 2026 | DOC-25 K1 |
| Akun untuk barang, pelanggan, dan pemasok hanya bisa diubah Finance | 8 Des 2026 | R-34.15, DOC-22 F-07 |
| Barang, pelanggan, dan pemasok didaftarkan sekali untuk seluruh grup; akunnya diatur per PT | 7 Des 2026 | D-OPS-01, D-OPS-02 |
| Satu gudang milik satu PT | 7 Des 2026 | D-OPS-03 |
| Data yang sudah dipakai tidak dihapus, hanya dinonaktifkan | 7 Des 2026 | D-OPS-10 |
| Batas kredit ditetapkan per pelanggan, bukan per kelompok pelanggan | 7 Des 2026 | QD-OPS-16 |

## Perlu dijawab

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Data apa yang wajib diisi saat mendaftarkan pemasok: kategori, status, rating, termin, lama pengiriman, rekening bank? (TA-10) | Pemasok bisa tersimpan dengan data yang kurang, dan template datanya belum bisa dibagikan | Procurement |
| 2 | Kode barang memakai nomor urut (`MAT-000123`) atau kode kelompok (`MNM-0001`)? Siapa wakil Accounting yang ikut menyepakati? (TA-11) | Barang belum bisa dimuat dalam jumlah besar. Kode yang sudah dipakai tidak bisa diganti | Procurement, Accounting |
| 3 | Kapan 23 spreadsheet Procurement dan data unit selain GFC dipetakan, dan siapa yang bertanggung jawab? (TA-13) | Hanya data GFC yang bisa dipindahkan | Manajemen, Finance, Procurement |
| 4 | Apa saja jenis biaya yang dibayar tanpa pesanan pembelian, akunnya, dan bukti wajibnya? (TA-09) | Pembayaran rutin seperti listrik dan sewa belum bisa dikelompokkan | Finance, Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Harga barang | Diisi pengelola barang |
| Barang habis pakai dan jasa tanpa akun beban sendiri | Akun bebannya wajib diisi per barang |
| Daftar alasan selisih stok | Dikelola Kepala Gudang |
| Pelanggan dan pemasok baru (OQ-WF-02) | Didaftarkan langsung oleh pengelola data, tanpa langkah persetujuan |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan layar akun default | PT baru bisa diaktifkan setelah layar ini jadi, jadi sebagian dikerjakan lebih awal |
| Tempat menyimpan NIK pemasok perorangan | Pemasok perorangan bisa didaftarkan, tetapi NIK-nya belum punya kolom sendiri |
| Harga beli per kota | Belum tersedia di modul ini. Dikerjakan bersama modul SPK dan pengeluaran |
| Pengelompokan satuan panjang dan luas | Mencegah meter dikonversi ke meter persegi |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/master-data/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-19](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Katalog-Master-Data_DOC-19.md) §1, §4, dan §8, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
