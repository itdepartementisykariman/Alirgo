# Voucher, persetujuan, dan posting (M3, M4): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Biaya dalam satu Voucher Pengeluaran boleh dibagi ke beberapa PT. Sistem membuat jurnal antar-PT secara otomatis | 16 Des 2026 | DOC-25 TA-08 |
| Nomor dokumen berurutan per PT, memuat tahun, dan tidak bisa diubah manual | 16 Des 2026 | DOC-25 B3 |
| Setiap baris jurnal wajib diberi cabang. Daftar cabangnya sendiri belum siap | 16 Des 2026 | DOC-25 A4, B4 |
| Satu rekening bank hanya milik satu PT. Rekening yang sekarang dipakai bersama harus dipisah sebelum go-live | 16 Des 2026 | DOC-25 A5 |
| Finance membuat Payment Entry. Accounting memverifikasi semua pengeluaran sebelum dibayar | 12 Des 2026 | OQ-FIN-08, R-33.7 |
| Bila DBO mengajukan sendiri, langkah persetujuan DBO disetujui otomatis. Langkah berikutnya tetap berjalan | 11 Des 2026 | SOD-01, OQ-FIN-34 |
| Semua persetujuan dikumpulkan di satu Kotak Persetujuan | 8 Des 2026 | DOC-22 F-05 |
| Jurnal umum dan jurnal pembalik disetujui dulu, lalu diposting manual | 7 Des 2026 | CFG-G03 |
| Jurnal dari dokumen gudang, pembelian, dan penjualan diposting otomatis tanpa persetujuan voucher. Payment Entry tetap perlu disetujui | 7 Des 2026 | BR-OPS-012 |
| Jurnal pasangan di PT lawan diposting otomatis, tanpa persetujuan PT lawan | 7 Des 2026 | D-ORG-18 |
| Jurnal pembalik memakai seri nomor sendiri | 7 Des 2026 | CFG-G07 |
| Voucher yang sudah diajukan tidak bisa ditarik kembali. Penyetuju menolaknya agar kembali ke pembuat | 7 Des 2026 | FDD-04 |
| Delegasi persetujuan belum tersedia saat go-live | 7 Des 2026 | CFG-H06, SOP-06 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Siapa menyetujui voucher, untuk nilai berapa, dan untuk jenis transaksi apa? (OQ-FIN-10, CFG-H01) | Voucher yang perlu persetujuan tidak bisa diajukan sama sekali | Manajemen, Finance |
| 2 | Apakah persetujuan semua dokumen memakai satu modul yang alurnya bisa diatur sendiri, atau cukup model sederhana yang sudah ada? (OQ-WF-01) | Bagian persetujuan belum bisa dibangun | Product Owner, Finance, tim teknis |
| 3 | Verifikasi Accounting sudah wajib sebelum Payment Entry disetujui. Apakah verifikasi itu menjadi tahap tersendiri di sistem, dan apakah Payment Entry dari Voucher Pengeluaran yang sudah diverifikasi perlu diverifikasi lagi? (R-33.7, OQ-WF-11) | Pembayaran uang muka, penggantian karyawan, dan refund belum bisa diproses di sistem | Finance, Accounting |
| 4 | Cabang apa saja yang terdaftar, dan apakah dikelompokkan per area? (TA-17) | Jurnal belum bisa dipisah per cabang. Menambahkannya setelah ada transaksi berdampak ke data lama | Finance, Accounting |
| 5 | Bila DBO mengajukan voucher dan tidak ada penyetuju lain setelahnya, siapa yang memeriksa? | Voucher itu bisa lolos tanpa dilihat orang lain. Sementara: persetujuan otomatis hanya bila masih ada langkah berikutnya | Manajemen, Finance |
| 6 | Bolehkah orang yang membuat voucher juga mempostingnya, setelah disetujui orang lain? | Sementara dianggap boleh | Finance Controller |
| 7 | Voucher sudah disetujui, tetapi gagal diposting karena salah isi atau periodenya tutup. Siapa yang boleh mengembalikannya? | Voucher tertahan dan menahan tutup buku | Finance Controller |
| 8 | Bolehkah Accounting membalik langsung jurnal yang berasal dari dokumen gudang, pembelian, atau penjualan? Usulan: tidak, harus lewat dokumen asalnya (R-41.9) | Sementara memakai usulan | Finance, Accounting |
| 9 | Perlukah membalik sebagian nilai voucher? (QD-006) | Pembalikan selalu penuh, lalu dibuat voucher koreksi | Finance, Accounting |
| 10 | Siapa pengganti bila penyetuju berhalangan? (OQ-FIN-26) | Voucher menunggu sampai penyetuju kembali | Finance, Manajemen |
| 11 | Biaya bersama dibagi ke project dengan dasar apa: pendapatan, jam kerja, atau persentase tetap? (GAP-10, CFG-Q06) | Pembagian dihitung sendiri oleh Accounting setiap bulan | Finance Controller grup |
| 12 | Apakah nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui, termasuk batas ukuran lampiran? | Sistem memakai nilai rekomendasi | Pemilik keputusan di tabel |
| 13 | Berapa lama lampiran disimpan, dan apakah pemberitahuan juga dikirim lewat email? (CFG-N05, CFG-N04) | Lampiran tidak dihapus. Pemberitahuan hanya di aplikasi | Legal, Finance, Product Owner |

Nomor 5 sampai 7 ditemukan saat menyusun modul ini dan belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Aturan persetujuan dua tingkat di dokumen saling bertentangan | Persetujuan bertingkat baru bisa diuji setelah dirapikan |
| Tempat menyimpan isian PT lawan pada jurnal antar-PT | Sementara satu voucher hanya untuk satu PT lawan. Bila ada dua PT lawan, buat dua voucher |
| Selisih pembulatan pada voucher yang memuat beberapa project | Nilainya kecil. Keputusan ini menentukan project mana yang menanggung selisihnya |
| Contoh jurnal sewa di [alur.md](alur.md) memakai kode akun data uji, dan baris banknya belum diberi project | Ikuti langkahnya, jangan meniru kode akunnya. Semua baris tetap wajib diberi project |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/voucher/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan §7, [DOC-12](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Panduan-Engineering_DOC-12.md) §11, [DOC-24](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Usulan-Modul-Workflow_DOC-24.md) §18.
