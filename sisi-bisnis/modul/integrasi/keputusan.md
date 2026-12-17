# Integrasi dan rekonsiliasi transaksi (M8): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Pencatatan dan setoran PPh/BPJS oleh sistem tidak masuk go-live. Accounting mencatat utangnya dengan jurnal manual | 16 Des 2026 | DOC-25 K1 |
| Dokumen gudang, pembelian, dan penjualan langsung membentuk jurnal, tanpa persetujuan voucher. Payment Entry tetap perlu disetujui | 7 Des 2026 | BR-OPS-012 |
| Nilai persediaan di pembukuan ikut berubah setiap ada barang masuk atau keluar | 7 Des 2026 | D-OPS-05 |
| Faktur penjualan, faktur pembelian, dan Payment Entry menjadi tanggung jawab Accounting | 7 Des 2026 | D-OPS-07 |
| Penjualan kasir gym masuk sebagai ringkasan harian per gudang, bukan per transaksi | 7 Des 2026 | OQ-OPS-20 |
| Finance Administrator dan Controller diberi tahu bila ada minimal 1 transaksi dari sumber tidak sah, minimal 5 gagal karena gangguan teknis, atau transaksi tertunda lebih dari 60 menit | 7 Des 2026 | CFG-K06 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Sistem apa saja yang mengirim transaksi ke pembukuan saat go-live? Adakah yang di luar ERP, misalnya penggajian? (Q-005, CFG-K01) | Hanya modul ERP sendiri yang disiapkan. Transaksi dari sistem lain dicatat manual | Product Owner |
| 2 | Apakah sistem gym bisa mengirim data otomatis, atau hanya bisa diekspor ke file? (OQ-FIN-12) | Penerimaan gym tetap diinput ulang dan dicocokkan manual oleh Finance | IT Gym |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Siapa yang menjalankan pencocokan | Controller |
| Nilai di pembukuan berbeda dari dokumen asal (R-41.9) | Diperbaiki lewat dokumen asal, bukan dengan membalik jurnalnya langsung |
| Transaksi yang ditolak karena datanya salah | Menjadi peringatan dan tidak menahan tutup buku. Risikonya, ada transaksi yang terlewat dari pembukuan bulan itu |
| Pemberitahuan (GAP-05) | Hanya di aplikasi, belum lewat email |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Tempat mencatat tindak lanjut pada transaksi yang gagal | Catatan tindak lanjut baru bisa disimpan setelah bagian ini dirancang |
| Layar untuk mendaftarkan sistem pengirim | Pendaftaran awal dilakukan tim teknis |
| Data apa dari tiap modul yang dicocokkan dengan pembukuan, dan berapa selisih yang masih boleh (GAP-07) | Pencocokan sebelum tutup buku belum bisa dijalankan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/integrasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan §7, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §12, [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §13.
