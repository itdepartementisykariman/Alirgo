# Akun, Cost Center, dimensi, dan penomoran (M2, M6): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Dimensi standar sementara: Cabang (wajib di semua baris), Project, Cost Center, dan Unit Bisnis (opsional). Daftarnya dikunci sebelum go-live | 16 Des 2026 | DOC-25 A4, TA-03 |
| Cabang adalah dimensi. Cabang menjadi PT tersendiri hanya bila berbadan hukum sendiri | 16 Des 2026 | DOC-25 B4 |
| Accounting dan Finance boleh menambah akun kapan saja, termasuk setelah go-live. Akun yang sudah dipakai tidak dihapus atau dipindah, hanya dinonaktifkan | 16 Des 2026 | FR-008, TA-02 |
| Sembilan akun tambahan disetujui fungsinya, misalnya cadangan kerugian piutang, uang muka kontraktor, dan biaya dibayar di muka. Kodenya masih usulan | 16 Des 2026 | DOC-25 §5.2, TA-02 |
| Akun rekening bank memakai kode induk ditambah dua angka, misalnya 1112.01. Satu rekening satu akun, dan satu rekening milik satu PT | 16 Des 2026 | DOC-25 A1, A5 |
| Nomor dokumen memakai seri per PT, berurutan, memuat tahun, dan tidak bisa diubah manual. Kode cabang boleh menjadi bagian nomor kuitansi | 16 Des 2026 | DOC-25 B3 |
| Semua PT memakai satu daftar akun grup. Tidak ada daftar akun terpisah per PT | 9 Des 2026 | D-ORG-13, DOC-23 FIN-G-13 |
| Format nomor: jurnal `JV/2026/00001`, saldo awal `OB/2026/001`, jurnal pembalik `RV/2026/00001` dengan seri sendiri | 7 Des 2026 | CFG-G04, CFG-G07 |
| Paling banyak 15 dimensi aktif | 7 Des 2026 | CFG-F08 |
| PT tampil sebagai pilihan filter laporan dan terisi otomatis, tidak diketik di baris jurnal | 7 Des 2026 | D-ORG-17 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Kapan workshop COA, dan siapa yang menyetujui daftar akun final? (TA-01) | Sistem tetap bisa dibangun, tetapi daftar akun yang dimuat masih usulan. Uji dengan data nyata dan saldo awal tertunda | Finance, Accounting |
| 2 | Apakah Unit Bisnis sama dengan BU di struktur organisasi, atau daftar tersendiri? Apakah cabang perlu dikelompokkan per area? (TA-17) | Dimensi Cabang dan Unit Bisnis belum bisa dibuat. Menambahkannya setelah ada transaksi membuat data lama tidak lengkap. System Analyst akan menjelaskan dulu konsep dimensi sebelum pertanyaan ini dijawab | Finance, Accounting |
| 3 | Apa daftar resmi cabang beserta kode dan areanya? (TA-13) | Pilihan Cabang kosong, padahal wajib diisi di setiap baris jurnal | Manajemen, Finance, Procurement |
| 4 | Selain Cabang, Project, dan Unit Bisnis, data apa lagi yang boleh dijadikan dimensi? (QD-009) | Sementara hanya yang disebut di atas | Finance, pemilik data |
| 5 | Akun apa untuk uang muka pelanggan di luar properti, misalnya gym dan penjualan barang? (TA-16) | Sementara memakai usulan 2123, di bawah 2120. Pengelompokan 2120 tidak bisa diubah lagi setelah ada transaksi | Accounting |
| 6 | Apakah semua nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui? Dahulukan yang bertanda 🔒 | Sistem memakai nilai rekomendasi. Yang bertanda 🔒 sulit atau tidak bisa diubah setelah dipakai | Finance Controller |
| 7 | Siapa yang menyetujui akun baru, dan apakah persetujuannya harus tercatat di sistem? DOC-25 menyebut Controller, sedangkan rancangan layar tidak punya langkah persetujuan | Sementara persetujuan dilakukan di luar sistem, lalu Finance Administrator menambahkan akunnya | Finance Controller |
| 8 | Nomor Quotation, Sales Order, Purchase Request, dan Purchase Order diberikan saat disimpan atau saat diajukan? Dokumen yang ada berbeda | Sementara saat disimpan. Akibatnya, draft yang dibatalkan meninggalkan nomor kosong. Nomor voucher di buku besar tidak terpengaruh | Finance, Sales, Procurement |
| 9 | Apakah sebuah dimensi pernah perlu diwajibkan hanya pada periode tertentu? | Sementara cukup tanggal mulai dan tanggal akhir berlakunya aturan | Finance Controller |

Nomor 7 dan 8 ditemukan saat menyusun modul ini. Nomor 4 dan 9 sudah tercatat terbuka di dokumen teknis. Keempatnya belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Cara menyalin akun baru ke semua PT sekaligus | Sampai jadi, akun baru ditambahkan satu per satu di tiap PT |
| Urutan pembangunan dimensi | Sebagian dimajukan, karena Project dan Cabang sudah wajib sejak jurnal pertama. Alur kerja tidak berubah |
| Jadwal tampilan saldo per Project dan PT di layar daftar akun | Belum dijadwalkan. Sementara itu saldo dilihat lewat laporan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/akun-dimensi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.D–2.G, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md).
