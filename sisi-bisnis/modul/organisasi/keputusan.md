# Struktur organisasi dan PT baru (M9): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Cabang adalah penanda wajib di setiap transaksi, bukan PT. Cabang menjadi PT hanya bila punya badan hukum sendiri | 16 Des 2026 | DOC-25 B4 |
| Penanda transaksi yang dipakai sementara: Cabang, Project, Cost Center, dan Unit Bisnis | 16 Des 2026 | DOC-25 A4 |
| NPWP memakai format 16 digit | 16 Des 2026 | DOC-25 A6 |
| Gym menjadi BU tersendiri | 12 Des 2026 | OQ-FIN-02 |
| DBO adalah peran, bukan tingkat dalam susunan organisasi. DBO memegang BU atau project tertentu | 8 Des 2026 | D-ORG-19 |
| Sub-project tetap dipakai. PT ditugaskan ke sub-project bila sub-projectnya sudah ada | 7 Des 2026 | OQ-IKG-02, OQ-IKG-11 |
| Susunan menjadi Organisasi, BU, project, dan sub-project, tanpa Sub BU | 5 Des 2026 | D-ORG-16 |
| Satu daftar akun dipakai semua PT | 3 Des 2026 | D-ORG-13 |
| PT adalah badan hukum, dan manajemen bebas memilih PT untuk tiap project | 1 Des 2026 | D-ORG-01, D-ORG-05 |
| Transaksi antar-PT diberi penanda sejak awal | 1 Des 2026 | D-ORG-08 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Apa daftar resmi PT (nama legal, NPWP, status PKP) dan daftar cabang beserta kode dan areanya? (TA-13) | PT dan cabang belum bisa diisi. Nama PT di rancangan sekarang hanya contoh | Manajemen, Finance, Procurement |
| 2 | Apakah Unit Bisnis sama dengan BU di susunan organisasi, atau daftar tersendiri? Apakah cabang perlu dikelompokkan per area? (TA-17). Tim System Analyst akan menjelaskan konsepnya dulu | Daftar cabang dan Unit Bisnis tidak dibangun, dan laporan per cabang ikut tertunda | Finance, Accounting |
| 3 | Apa daftar final BU, project, dan sub-project, dan PT mana bekerja di project mana? (CFG-Q01, CFG-Q02) | Susunan yang ada baru contoh, dan transaksi belum bisa dicatat ke project yang benar | Sponsor bisnis, Finance Controller |
| 4 | DBO siapa memegang BU atau project mana? | Permintaan yang perlu persetujuan DBO belum bisa diarahkan ke orangnya | Manajemen |
| 5 | Apa isi template untuk PT baru: kebijakan, jenis voucher, format nomor, aturan persetujuan, dan daftar periksa tutup buku? (CFG-Q07) | PT baru tidak bisa dibuat dari template dan harus diisi satu per satu | Finance Controller |
| 6 | Siapa yang boleh mengubah parameter grup: Finance Administrator atau Treasury Grup? Dokumen yang ada berbeda (DOC-22 F-09) | Sementara dipegang Finance Administrator | Finance Controller |
| 7 | Siapa yang menyetujui PT baru dan perubahan susunan organisasi, dan apakah persetujuannya lewat sistem? | Sementara persetujuan tertulis di luar sistem, dan sistem hanya mencatat siapa yang mengubah | Finance Controller, Manajemen |
| 8 | Apakah setiap PT punya project "Umum" untuk biaya bersama? Biaya itu dibagi ke project dengan dasar apa: pendapatan, jam kerja, atau angka tetap? (CFG-Q06, SOP-24) | Biaya bersama tertahan di project "Umum", sehingga laba per project terlihat lebih besar dari sebenarnya | Finance Controller |
| 9 | Apakah nilai berstatus *Rekomendasi* untuk parameter grup di [aturan.md](aturan.md) disetujui? (CFG-P01, CFG-P02, CFG-P03) | Sistem memakai nilai rekomendasi | Finance Controller |

Nomor 4 dan 7 ditemukan saat menyusun modul ini dan belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan: pembuatan PT baru memakai bagian yang dibangun belakangan, seperti rekening bank dan aturan persetujuan | Pada tahap awal, PT baru tersimpan sebagai draft dan dilengkapi manual |
| Cara menyimpan template PT grup | Menahan layar penyusunan template, bukan isinya. Isi template tetap bisa disiapkan Finance sekarang |
| Cara menyimpan riwayat project yang pindah BU lalu kembali | Tidak mengubah aturan. Laporan lama tetap memakai susunan lama |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/organisasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.P dan §2.Q.
