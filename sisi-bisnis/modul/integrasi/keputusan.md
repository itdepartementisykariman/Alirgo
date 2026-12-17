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
| 3 | Data apa dari tiap modul yang dicocokkan dengan pembukuan, dan berapa selisih yang masih boleh? (GAP-07) | Pencocokan sebelum tutup buku belum bisa dijalankan | Pemilik tiap modul, Controller |
| 4 | Siapa yang menjalankan pencocokan: Controller saja, atau Accountant juga? Dokumen yang ada berbeda | Sementara hanya Controller | Finance Controller |
| 5 | Bila nilai di pembukuan berbeda dari dokumen asal, apakah selalu diperbaiki lewat dokumen asal? (R-41.9) | Sementara selalu lewat dokumen asal, tidak dengan membalik jurnalnya langsung | Finance, Accounting |
| 6 | Apakah transaksi yang ditolak karena datanya salah juga menahan tutup buku? Daftar syarat tutup buku belum menyebutnya | Sementara hanya menjadi peringatan. Risikonya, ada transaksi yang terlewat dari pembukuan bulan itu | Finance Controller |
| 7 | Apakah nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui, termasuk seberapa sering pencocokan dijalankan? (CFG-K07) | Sistem memakai nilai rekomendasi | Pemilik keputusan di tabel |
| 8 | Apakah pemberitahuan juga dikirim lewat email? (GAP-05, CFG-N04) | Pemberitahuan hanya di aplikasi | Product Owner |

Nomor 4 dan 6 ditemukan saat menyusun modul ini dan belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Transaksi dari modul ERP sendiri yang gagal tidak masuk antrean. Dokumennya tetap draft dan pesan salahnya langsung tampil | Pembuat dokumen memperbaiki saat itu juga. Langkah **Coba Ulang** di [alur.md](alur.md) hanya berlaku untuk sistem luar |
| Tempat mencatat tindak lanjut pada transaksi yang gagal | Catatan tindak lanjut baru bisa disimpan setelah bagian ini dirancang |
| Layar untuk mendaftarkan sistem pengirim | Pendaftaran awal dilakukan tim teknis |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/integrasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan §7, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §12, [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §13.
