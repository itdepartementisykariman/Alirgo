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
| 1 | Siapa menyetujui voucher dan pembayaran, untuk nilai berapa, untuk jenis transaksi apa, dan siapa penggantinya bila berhalangan? (OQ-FIN-10, OQ-FIN-26, CFG-H01) | Voucher dan pembayaran yang perlu persetujuan tidak bisa diajukan sama sekali | Manajemen, Finance |
| 2 | Apakah persetujuan semua dokumen memakai satu modul yang alurnya bisa diatur sendiri, atau cukup model sederhana yang sudah ada? (OQ-WF-01) | Bagian persetujuan belum bisa dibangun | Product Owner, Finance, tim teknis |
| 3 | Verifikasi Accounting sudah wajib sebelum Payment Entry disetujui. Apakah verifikasi itu menjadi tahap tersendiri di sistem, dan apakah Payment Entry dari Voucher Pengeluaran yang sudah diverifikasi perlu diverifikasi lagi? (R-33.7, OQ-WF-11) | Pembayaran uang muka, penggantian karyawan, dan refund belum bisa diproses di sistem | Finance, Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Daftar cabang dan pengelompokan area: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 2
- Dasar pembagian biaya bersama ke project: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 8
- Lama penyimpanan lampiran: [Platform](../platform/keputusan.md#perlu-dijawab) nomor 1

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| DBO mengajukan voucher dan tidak ada penyetuju lain setelahnya | Persetujuan otomatis hanya bila masih ada langkah berikutnya oleh orang lain |
| Pembuat voucher yang juga memposting | Boleh, setelah voucher disetujui orang lain |
| Voucher disetujui tetapi gagal diposting | Penyetuju mengembalikannya dengan alasan |
| Jurnal yang berasal dari dokumen gudang, pembelian, atau penjualan (R-41.9) | Dibalik lewat dokumen asalnya |
| Membalik sebagian nilai voucher (QD-006) | Selalu dibalik penuh, lalu dibuat voucher koreksi |
| Pemberitahuan (CFG-N04) | Hanya di aplikasi, belum lewat email |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Aturan persetujuan dua tingkat di dokumen saling bertentangan | Persetujuan bertingkat baru bisa diuji setelah dirapikan |
| Tempat menyimpan isian PT lawan pada jurnal antar-PT | Sementara satu voucher hanya untuk satu PT lawan. Bila ada dua PT lawan, buat dua voucher |
| Selisih pembulatan pada voucher yang memuat beberapa project | Nilainya kecil. Keputusan ini menentukan project mana yang menanggung selisihnya |
| Contoh jurnal sewa di [alur.md](alur.md) memakai kode akun data uji | Ikuti langkahnya, jangan meniru kode akunnya |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/voucher/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan §7, [DOC-12](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Panduan-Engineering_DOC-12.md) §11, [DOC-24](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Usulan-Modul-Workflow_DOC-24.md) §18.
