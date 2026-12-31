# Stok, opname, dan valuasi (M13, M16): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Selisih opname di atas batas cukup disetujui Finance Controller, tanpa Direksi. Batasnya dikosongkan dulu dan diisi setelah opname pertama. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K98 |
| Biaya membangun unit yang akan dijual dicatat sebagai persediaan: bahan (1461), upah (1462), kontraktor (1463), alat dan overhead (1464). Diputuskan tim proyek, terbuka untuk koreksi Accounting | 31 Des 2026 | DOC-25 K45, K98 |
| Nilai stok gym selama masih di sistem GFC dicatat di akun tersendiri, 1151, per PT dan project | 31 Des 2026 | DOC-25 K43, K91 |
| Penerimaan lain, pemakaian, dan perpindahan barang tidak memakai persetujuan (OQ-WF-02 ditutup) | 28 Des 2026 | DOC-25 K50 |
| Bahan bangunan dibagi ke unit atau Kawasan dari pemakaiannya. Admin Logistik yang membagi, boleh menyusul, dan yang belum dibagi hanya diperingatkan saat tutup buku | 28 Des 2026 | DOC-25 K44 |
| Stok gym tetap di sistem GFC sampai ringkasan kasir harian siap. Stok proyek properti dan HO berjalan lebih dulu | 28 Des 2026 | DOC-25 K43 |
| Pengiriman ke pelanggan dan retur jual dibangun setelah go-live. Pemakaian, transfer, dan opname tetap ikut go-live | 26 Des 2026 | DOC-25 K35 |
| Batas selisih opname yang naik ke tingkat dua adalah isian pengaturan (CFG-ST08). Selama kosong, persetujuan Manager Accounting sudah cukup. Penyetuju tingkat duanya diganti 30 Des 2026 | 17 Des 2026 | DOC-25 K17, K77 |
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

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Apakah tiap proyek punya staf gudang sendiri? (K44) | Hak mencatat pemakaian per proyek belum bisa dibagikan | Properti |
| 2 | Berapa kali bekisting (kaso, balok, multiplek) dipakai ulang? (K44) | Dibagi rata ke unit yang direncanakan memakainya | Tim Teknik |
| 3 | Kapan ringkasan kasir harian gym siap, dan bagaimana dikirim? (K43, OQ-FIN-12) | Stok gym tetap di sistem GFC | Tim gym |
| 4 | Kode akun persediaan tanah dan unit siap jual (K45) | Unit yang selesai belum bisa dipindah dari akun bahan, upah, dan kontraktor | Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Jadwal opname (CFG-ST05) | Belum ada jadwal dan pengingat. Opname berjalan bila ada yang membuatnya |
| Kepala Gudang yang membuat jadwal opname | Boleh memeriksa hasil hitung, asalkan bukan dia yang mengisinya |
| Gudang yang tidak dibekukan saat opname | Selisih dihitung terhadap stok pada jam opname |
| Tanggal jurnal koreksi dari transaksi susulan | Mengikuti tanggal transaksi lama |
| Koreksi yang mengenai bulan yang sudah ditutup | Controller menandainya sudah dikoreksi, dengan alasan dan rujukan jurnalnya |
| Koreksi jurnal stok | Hanya lewat dokumen stoknya |
| Barang gym yang dibeli selama masa tunggu | Tetap diterima di sistem GFC. Accounting HO menjurnal rekap persediaannya tiap bulan (DOC-25 K43) |
| Bekisting yang dipakai berulang | Dibagi rata ke unit yang direncanakan memakainya (DOC-25 K44) |
| Biaya Kawasan | Dibagi ke unit saat HPP dihitung (DOC-25 K44) |
| Gaji pengawas lapangan dan biaya izin | Persediaan bila hanya untuk satu proyek (DOC-25 K45) |
| Jurnal saat unit selesai dan saat menjadi HPP | Dijurnal manual oleh Accounting sampai modul HPP ada (DOC-25 K45) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Tempat menyimpan hasil pemeriksaan opname | Langkah persetujuannya sudah punya tabel. Kolom siapa yang memeriksa dan menyetujui di dokumen opname belum ada |
| Urutan pembangunan transfer barang antar-PT | Baru tersedia setelah modul pembelian dan penjualan jadi |
| Hitung ulang nilai stok untuk transaksi bertanggal mundur | Sebelum bagian ini jadi, transaksi yang mendahului mutasi terakhir barang itu ditolak |
| Bentuk tabel pembagian bahan ke unit | Usulannya dipakai dan dikunci 15 Januari 2027. Cara kerjanya tidak berubah |
| Pencatatan alasan selisih per barang | Tabel saat ini hanya menampung satu alasan untuk satu dokumen opname |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/stok/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) FD-38 sampai FD-41, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [Kartu alur persediaan](../../alur-proses/Kartu-Alur-Inventory-Persediaan.html).
