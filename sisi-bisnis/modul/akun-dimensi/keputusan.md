# Akun, Cost Center, dimensi, dan penomoran (M2, M6): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Daftar akun final diisi setelah fase development. Semua akun sekarang hanya contoh, dan user bisa menambah akun sendiri | 17 Des 2026 | DOC-25 K17 |
| Unit Bisnis sama dengan BU di struktur organisasi | 17 Des 2026 | DOC-25 K14 |
| Dimensi standar sementara: Cabang (wajib di semua baris), Project, Cost Center, dan Unit Bisnis (opsional). Daftarnya dikunci sebelum go-live | 16 Des 2026 | DOC-25 A4, TA-03 |
| Cabang adalah dimensi. Cabang menjadi PT tersendiri hanya bila berbadan hukum sendiri | 16 Des 2026 | DOC-25 B4 |
| Accounting dan Finance boleh menambah akun kapan saja, termasuk setelah go-live. Akun yang sudah dipakai tidak dihapus atau dipindah, hanya dinonaktifkan | 16 Des 2026 | FR-008, TA-02 |
| Sembilan akun tambahan disetujui fungsinya, misalnya cadangan kerugian piutang, uang muka kontraktor, dan biaya dibayar di muka. Kodenya masih usulan | 16 Des 2026 | DOC-25 §5.2, TA-02 |
| Akun rekening bank memakai kode induk ditambah dua angka, misalnya 1112.01. Satu rekening satu akun, dan satu rekening milik satu PT | 16 Des 2026 | DOC-25 A1, A5 |
| Nomor dokumen memakai seri per PT, berurutan, memuat tahun, dan tidak bisa diubah manual. Kode cabang boleh menjadi bagian nomor kuitansi | 16 Des 2026 | DOC-25 B3 |
| Semua PT memakai satu daftar akun grup. Tidak ada daftar akun terpisah per PT | 9 Des 2026 | D-ORG-13, DOC-23 FIN-G-13 |
| Format nomor: jurnal `JV/2026/00001`, saldo awal `OB/2026/001`, jurnal pembalik `RV/2026/00001` dengan seri sendiri | 7 Des 2026 | CFG-G04, CFG-G07 |
| Nomor Quotation, Sales Order, Purchase Request, dan Purchase Order diberikan saat disimpan, jadi draft yang dibatalkan meninggalkan nomor kosong. Nomor dokumen yang membentuk jurnal diberikan saat diajukan | 7 Des 2026 | QD-OPS-11, CFG-SL05, CFG-PU05 |
| Paling banyak 15 dimensi aktif | 7 Des 2026 | CFG-F08 |
| PT tampil sebagai pilihan filter laporan dan terisi otomatis, tidak diketik di baris jurnal | 7 Des 2026 | D-ORG-17 |

## Perlu dijawab

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Kapan workshop COA, dan siapa yang menyetujui daftar akun final? Dua hal ikut dibahas: apakah akun 1160 masih dipakai setelah uang muka kontraktor pindah ke 1161, dan akun apa yang dikredit untuk biaya transfer sebelum uangnya keluar (TA-01) | Sistem tetap bisa dibangun, tetapi daftar akun yang dimuat masih usulan. Uji dengan data nyata dan saldo awal tertunda | Finance, Accounting |
| 5 | Akun apa untuk uang muka pelanggan di luar properti, misalnya gym dan penjualan barang? (TA-16) | Sementara memakai usulan 2123, di bawah 2120. Pengelompokan 2120 tidak bisa diubah lagi setelah ada transaksi | Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Daftar resmi cabang: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 1

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Data yang boleh dijadikan dimensi (QD-009) | Cabang, Project, Cost Center, dan Unit Bisnis |
| Persetujuan akun baru | Disetujui di luar sistem, lalu Finance Administrator menambahkan akunnya |
| Dimensi yang wajib hanya pada periode tertentu | Cukup tanggal mulai dan tanggal akhir berlakunya aturan |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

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
