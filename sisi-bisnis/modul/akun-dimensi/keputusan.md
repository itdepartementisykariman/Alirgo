# Akun, Cost Center, dimensi, dan penomoran (M2, M6): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Daftar akun usulan dipakai, termasuk pajak penghasilan, cadangan wajib, dividen, pinjaman, gaji, dan penyusutan. Kode dan namanya masih bisa diganti sampai saldo awal dimuat, 1 April 2027. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K98, TA-01, TA-50 |
| Akun 2120 menjadi akun grup. Uang muka pelanggan di luar pembeli unit, dan kelebihan bayar pelanggan, memakai 2123. Diputuskan tim proyek, terbuka untuk koreksi sebelum saldo awal dimuat | 31 Des 2026 | DOC-25 K98, TA-16 |
| Biaya membangun unit yang akan dijual adalah persediaan (1461–1464), bukan beban. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K45, K98 |
| Setiap akun lawan kas atau bank diberi satu tanda baris arus kas. Isi tandanya memakai usulan DOC-10 §2.D.2. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K79, K98, TA-51 |
| Nomor PO mengikuti Purchase Request-nya, ditambah akhiran urut. Urutan dihitung per PT dan cabang, dan mulai ulang tiap tahun. PO tanpa Purchase Request memakai awalan L. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K90, K98, TA-57 |
| Stok yang belum masuk sistem, misalnya stok gym selama masih di GFC, dicatat di akun 1151. Diputuskan pengguna sebagai pegangan sementara | 31 Des 2026 | DOC-25 K91 |
| Jurnal penutup tahun memakai jenis voucher dan nomor sendiri, dan diaktifkan setelah go-live. Kode jenisnya **Usulan** | 30 Des 2026 | DOC-25 K78 |
| Perlu tidaknya persetujuan sebuah jenis voucher diatur di layar Alur Persetujuan, bukan di layar jenis voucher | 29 Des 2026 | DOC-25 K73 |
| Dimensi standar tinggal Project (wajib) dan Cost Center. Unit Bisnis dan Cabang bukan dimensi lagi: keduanya dibaca dari posisi project di struktur organisasi. Daftarnya dikunci sebelum go-live | 18 Des 2026 | DOC-25 K27 (menggantikan A4), TA-03 |
| Cabang adalah sub-project di bawah project, bukan dimensi dan bukan daftar tersendiri. Contoh: BU Gym → Project Gym Reguler → Cabang 1 dan Cabang 2. Cabang menjadi PT tersendiri hanya bila berbadan hukum sendiri. Perusahaan lain yang memakai ERP ini tetap bisa menambah dimensi Cabang sendiri bila strukturnya berbeda | 18 Des 2026 | DOC-25 K27 (menggantikan B4) |
| Daftar akun final diisi setelah fase development, dan user bisa menambah akun sendiri. Sejak 31 Des 2026 daftar usulannya sudah dipakai (K98) | 17 Des 2026 | DOC-25 K17 |
| Unit Bisnis sama dengan BU di struktur organisasi | 17 Des 2026 | DOC-25 K14 |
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
| 1 | Koreksi Accounting atas daftar akun: kode, nama, dan tanda baris arus kas. Workshop COA dijadwalkan 20 dan 27 Januari 2027, daftar final 3 Februari. Ikut dibahas: akun apa yang dikredit untuk biaya transfer sebelum uangnya keluar (TA-01, TA-51) | Daftar usulan tetap dipakai. Setelah saldo awal dimuat, kode dan pengelompokan akun sulit diubah | Finance, Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Daftar cabang per project, yang dimuat sebagai sub-project: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 1

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Data yang boleh dijadikan dimensi (QD-009) | Project, diambil dari struktur organisasi (termasuk cabang sebagai sub-project), dan Cost Center |
| Persetujuan akun baru | Disetujui di luar sistem, lalu Finance Administrator menambahkan akunnya |
| Dimensi yang wajib hanya pada periode tertentu | Cukup tanggal mulai dan tanggal akhir berlakunya aturan |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Cara menyalin akun baru ke semua PT sekaligus | Sampai jadi, akun baru ditambahkan satu per satu di tiap PT |
| Urutan pembangunan dimensi | Sebagian dimajukan, karena Project sudah wajib sejak jurnal pertama. Alur kerja tidak berubah |
| Jadwal tampilan saldo per Project dan PT di layar daftar akun | Belum dijadwalkan. Sementara itu saldo dilihat lewat laporan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/akun-dimensi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.D–2.G, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md).
