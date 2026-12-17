# Stok, opname, dan valuasi (M13, M16): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Petugas gudang menghitung, Kepala Gudang memeriksa tanpa membukukan, lalu Manager Accounting menyetujui dan membukukan selisih opname | 16 Des 2026 | DOC-25 A10, TA-07b |
| Manager Accounting dan Kepala Gudang tidak boleh dipegang orang yang sama | 16 Des 2026 | CFG-J04 |
| Nilai stok memakai harga rata-rata yang berjalan, dihitung per barang, gudang, dan project | 7 Des 2026 | CFG-ST01, BR-OPS-004 |
| Stok tidak boleh minus | 7 Des 2026 | CFG-ST02 |
| Transaksi stok boleh mundur paling lama 7 hari. Lebih dari itu hanya oleh Kepala Gudang | 7 Des 2026 | CFG-ST07 |
| Barang pindah antar-PT dinilai sebesar harga pokok dan langsung tercatat di kedua PT, tanpa persetujuan PT tujuan | 7 Des 2026 | D-OPS-09, OQ-OPS-18 |
| Barang pinjaman (handuk, kunci loker) disimpan di gudang khusus | 7 Des 2026 | OQ-OPS-08 |
| Pelacakan nomor batch dan kedaluwarsa dikerjakan setelah modul inti, nomor seri pada tahap berikutnya | 7 Des 2026 | CFG-ST06, OQ-OPS-03 |
| Barang jenis aset seharga Rp 500.000 ke atas per unit dicatat sebagai aset, di bawahnya sebagai beban | 7 Des 2026 | CFG-ST04 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Berapa nilai atau persentase selisih opname yang harus naik ke Controller atau Direksi? (TA-07a) | Berapa pun selisihnya, persetujuan Manager Accounting sudah cukup | Finance, Accounting |
| 2 | Seberapa sering opname dilakukan di tiap gudang? (CFG-ST05) | Tidak ada jadwal dan pengingat. Opname hanya berjalan bila ada yang membuatnya | Kepala Gudang, Controller |
| 3 | Bolehkah Kepala Gudang yang membuat jadwal opname juga memeriksa hasil hitungnya? Aturan terbaru melarang pembuat memeriksa, sedangkan prosedurnya meminta Kepala Gudang melakukan keduanya | Sementara boleh, asalkan bukan dia yang mengisi hasil hitung | Accounting, Controller |
| 4 | Bila gudang tidak dibekukan saat opname, apakah selisih dihitung terhadap stok pada jam opname? | Sementara ya. Barang yang keluar sesudah jam opname tidak dianggap hilang | Kepala Gudang, Accounting |
| 5 | Bila transaksi susulan mengubah nilai barang yang sudah keluar, jurnal koreksinya bertanggal transaksi lama atau tanggal hari ini? | Sementara mengikuti tanggal transaksi lama | Controller |
| 6 | Bila koreksi itu mengenai bulan yang sudah ditutup, siapa yang menyatakan koreksinya selesai? | Tutup buku bulan berjalan bisa tertahan, karena sistem masih menganggap ada hitung ulang yang gagal | Controller |
| 7 | Apakah penerimaan lain, pemakaian, dan perpindahan barang perlu disetujui dulu? (OQ-WF-02) | Sementara tidak perlu. Petugas gudang langsung mencatat | Finance, Kepala Gudang |
| 8 | Apakah koreksi jurnal stok hanya boleh lewat dokumen stoknya, bukan langsung di jurnal? | Sementara ya, agar stok dan neraca tetap sama | Finance |

Nomor 3 sampai 8 ditemukan saat menyusun modul ini dan belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Tempat menyimpan langkah pemeriksaan dan persetujuan opname | Opname belum bisa disahkan di sistem sampai ini diputuskan. Alurnya tidak berubah |
| Urutan pembangunan transfer barang antar-PT | Baru tersedia setelah modul pembelian dan penjualan jadi |
| Hitung ulang nilai stok untuk transaksi bertanggal mundur | Sebelum bagian ini jadi, transaksi yang mendahului mutasi terakhir barang itu ditolak |
| Pencatatan alasan selisih per barang | Tabel saat ini hanya menampung satu alasan untuk satu dokumen opname |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/stok/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) FD-38 sampai FD-41, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [Kartu alur persediaan](../../alur-proses/Kartu-Alur-Inventory-Persediaan.html).
