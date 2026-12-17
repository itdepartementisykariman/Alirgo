# Laporan dan dashboard (M5, M10): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Umur piutang dikelompokkan: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari. Kelompoknya bisa diubah | 16 Des 2026 | DOC-25 B9 |
| Cabang dicatat di setiap baris transaksi, sehingga laporan per cabang bisa disusun. Susunan dimensinya masih standar sementara | 16 Des 2026 | DOC-25 A4, B4 |
| Laba Rugi dan Neraca disusun mengikuti urutan daftar akun. Susunan buatan sendiri menyusul di tahap berikutnya | 7 Des 2026 | FDD-08 |
| Ekspor ke Excel dan CSV. File hanya bisa diunduh pemintanya dan berlaku 7 hari | 7 Des 2026 | FDD-09 |
| Laporan yang butuh lebih dari 30 detik dikirim sebagai file | 7 Des 2026 | CFG-L04 |
| PT bisa dipakai sebagai filter di semua laporan berjenjang, tanpa diisi pengguna | 7 Des 2026 | D-ORG-17 |
| Tidak ada subtotal untuk kelompok bekas Sub BU | 7 Des 2026 | OQ-IKG-10 |
| Peringatan muncul bila saldo satu project di rekening bersama di bawah Rp 100.000.000 | 7 Des 2026 | CFG-P04 |
| Angka di dashboard dibandingkan dengan periode sebelumnya. Ekspor dashboard ke Excel dulu | 2 Des 2026 | D-ORG-11 |
| Tahap pertama tanpa eliminasi transaksi antar-PT. Laporan gabungan diberi label laporan manajemen | 1 Des 2026 | D-ORG-04 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Unit Bisnis sama dengan BU di struktur organisasi, atau daftar tersendiri? Apakah cabang perlu dikelompokkan per area? (TA-17) | Laporan per cabang dan per unit bisnis belum bisa dirancang. System Analyst perlu menjelaskan ulang konsepnya lebih dulu | Finance, Accounting |
| 2 | Apakah laporan arus kas dan perkiraan kas harus ada saat go-live? Dokumen yang ada berbeda (BREQ-028) | Tidak dibangun. Arus kas tetap disusun di Excel | Finance, Accounting, Manajemen |
| 3 | Laporan penjualan, pembelian, dan persetujuan ada di satu layar bersama, atau di menu masing-masing? Di mana laporan umur piutang dan utang dibuka? (GAP-11) | Laporan itu belum bisa dirancang | Product Owner, Finance |
| 4 | Apakah Kepala BU dan Finance Project boleh membuka isi voucher, atau hanya melihat angka laporan? | Sementara boleh membuka tanpa bisa mengubah. Baris milik project lain disembunyikan | Finance Controller, Manajemen |
| 5 | Siapa yang memegang peran CFO Grup, dan apakah ia ikut menandatangani rekonsiliasi bank? | Sementara hanya bisa melihat. Tanda tangan tetap di Treasury Grup | Manajemen, Finance Controller |
| 6 | Untuk angka Januari sampai bulan ini, pembandingnya rentang tepat sebelumnya, atau rentang yang sama tahun lalu? | Sementara rentang tepat sebelumnya, sehingga pembandingnya bisa melintasi dua tahun buku dan sulit dibaca | Finance Controller |
| 7 | Bagaimana laba tahun lalu ditampilkan di Neraca bila belum dipindahkan ke laba ditahan? (GAP-01) | Sementara tampil sebagai baris tersendiri | Finance Controller |
| 8 | Bila sebuah project pindah BU, siapa yang boleh melihat data lamanya: Kepala BU lama, Kepala BU baru, atau keduanya? | Sementara Kepala BU lama tetap melihat data sampai tanggal pindah, dan Kepala BU baru melihat data sesudahnya | Manajemen |
| 9 | Setelah go-live, apakah grup perlu laporan konsolidasi resmi, atau cukup laporan manajemen? (OQ-FIN-21) | Pendapatan dan beban antar-PT tetap terhitung dua kali di laporan gabungan | Manajemen |
| 10 | Apakah nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui? | Sistem memakai nilai rekomendasi | Finance Controller, Finance Administrator |

Nomor 4, 5, 6, dan 8 ditemukan saat menyusun modul ini. Nomor 2 dan 3 sudah tertulis di dokumen lain, tetapi belum masuk daftar di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan | Dashboard muncul bertahap. Bagian rekonsiliasi bank dan peringatan saldo project baru terisi setelah modul bank jadi. Analisis per dimensi menyusul setelah modul dimensi |
| Cara menyimpan hak akses di file ekspor | Tidak mengubah isi laporan. File tetap hanya berisi data yang boleh dilihat pemintanya |
| Keterlambatan data di laporan besar | Transaksi yang baru diposting mungkin belum langsung terlihat. Layar selalu menampilkan waktu datanya |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/laporan/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §2 dan §12, [DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-15](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Analisis-Dashboard-Grup_DOC-15.md), dan [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) untuk arus kas.
