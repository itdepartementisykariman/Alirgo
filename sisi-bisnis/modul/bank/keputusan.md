# Rekening bank dan rekonsiliasi (M11): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Satu rekening hanya untuk satu PT. Rekening yang sekarang dipakai bersama beberapa PT dipisah sebelum go-live | 16 Des 2026 | DOC-25 A5 |
| Kode akun rekening bank: 1112 diikuti nomor urut 01 sampai 99 | 16 Des 2026 | DOC-25 A1 |
| Uang masuk yang belum diketahui pengirimnya punya akun penampung sendiri. Nomor akunnya dibahas di workshop COA | 16 Des 2026 | DOC-25 TA-02 |
| Peringatan muncul bila saldo project di rekening bersama di bawah Rp 100.000.000. Batasnya bisa dibedakan per rekening | 7 Des 2026 | CFG-P04 |
| Pencocokan otomatis: nominal sama, selisih tanggal paling lama 3 hari, dan nomor referensi bila ada | 7 Des 2026 | CFG-Q04 |
| Satu rekening boleh dipakai beberapa project dalam PT yang sama | 1 Des 2026 | D-ORG-02 |
| Rekonsiliasi dilakukan di tingkat grup | 1 Des 2026 | D-ORG-03 |
| Saldo project yang minus cukup diberi peringatan, tidak diblokir | 1 Des 2026 | D-ORG-07 |
| Rekening koran diunggah dalam bentuk file CSV dulu. Sambungan langsung ke bank menyusul | 1 Des 2026 | D-ORG-09 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Bank apa saja yang dipakai, dan bisakah kami mendapat contoh file rekening koran (CSV) dari tiap bank? (CFG-Q05) | Unggah rekening koran belum bisa dibangun, sehingga pencocokan masih manual | Treasury Grup |
| 2 | Apa daftar semua rekening per PT, dan project mana yang memakai tiap rekening? (CFG-Q03) | Rekening belum bisa diisi dan PT belum bisa diaktifkan | Treasury Grup |
| 3 | Rekening mana yang sekarang dipakai lebih dari satu PT, dan kapan dipisah? (TA-05) | Rekening itu tidak bisa dimasukkan ke sistem saat go-live | Finance |
| 4 | Apakah bank menyediakan virtual account per project? Bila tidak, apakah pelanggan diminta menulis kode project di berita transfer? (R-BANK-05) | Treasury memilih project satu per satu untuk setiap uang masuk yang belum jelas | Treasury Grup |
| 5 | Kas kecil cabang memakai jumlah tetap yang diisi ulang, atau cara lain? Berapa batasnya per cabang? (TA-18, ditunda 16 Des 2026) | Kas kecil per cabang tidak dibangun | Finance |
| 6 | Siapa yang mendaftarkan rekening, mencatat pemindahan dana antar-project, dan menyiapkan jurnal biaya admin serta bunga bank: Treasury Grup, Finance Administrator, atau Accounting? Dokumen yang ada berbeda (DOC-22 F-09) | Sementara: Finance Administrator mendaftarkan rekening, Accounting mencatat pemindahan dana, Treasury menyiapkan jurnal biaya dan bunga | Finance Controller |
| 7 | Rekonsiliasi cukup ditandatangani Treasury, atau juga oleh Controller atau CFO? | Sementara satu tanda tangan Treasury. Menambah tanda tangan kedua setelah dibangun berarti mengubah layar dan data | Finance Controller, Manajemen |
| 8 | Adakah minimal dua orang di Treasury? Penyiap dan penanda tangan rekonsiliasi harus berbeda. Bila hanya satu orang, Finance Controller perlu menyetujui pengecualiannya (CFG-P02, CFG-P03) | Rekonsiliasi tidak bisa ditandatangani, dan tutup buku ikut tertahan | Finance Controller, Treasury Grup |
| 9 | Siapa yang menyetujui pemindahan dana antar-project, dan dalam bentuk apa? (SOP-22) | Sementara mengikuti aturan persetujuan jurnal di PT itu | Finance Controller |
| 10 | Berapa lama uang masuk boleh tetap di akun penampung sebelum harus jelas pengirimnya? (OQ-FIN-32) | Uang itu bisa mengendap tanpa ada yang menindaklanjuti | Finance, Accounting |
| 11 | Apa daftar transfer atau cek yang belum cair pada tanggal go-live? | Rekonsiliasi bulan pertama akan selisih dan tidak bisa ditandatangani | Finance, Treasury Grup |
| 12 | Apakah nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui? | Sistem memakai nilai rekomendasi | Finance Controller, Treasury Grup |

Nomor 7, 8, dan 11 ditemukan saat menyusun modul ini dan belum ada di DOC-25 §7. Nomor 9 tertulis di SOP-22, tetapi juga belum ada di sana.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan: data rekening dibutuhkan lebih awal daripada rekonsiliasinya | Pendaftaran rekening kemungkinan siap lebih dulu. Unggah rekening koran menyusul |
| Membatasi project per rekening | Sementara semua project milik PT itu boleh memakai rekeningnya |
| Pembatalan jurnal yang mutasi banknya sudah dicocokkan | Sementara pencocokannya dibatalkan dulu. Bila sudah ditandatangani, rekonsiliasinya dibuka kembali dengan alasan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/bank/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A dan §3.5, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.P dan §2.Q, [Kartu Treasury](../../alur-proses/Kartu-Alur-Treasury-Kas-Bank.html).
