# Penjualan unit properti (M18): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Unit baru boleh ditawarkan setelah DBO menyetujui proyeknya satu kali. Tahap baru diajukan terpisah | Sales hanya menjual unit yang sudah siap | DOC-25 K36, R-45.4 |
| Satu unit hanya punya satu pembeli aktif. Bila dua Sales memilihnya bersamaan, satu berhasil dan yang lain ditolak | Unit tidak terjual dua kali | DR-OPS-038 |
| Harga setelah diskon tidak boleh di bawah HPP anggaran. Tidak ada yang dapat menyetujuinya, termasuk DBO dan Direktur Utama. Harga yang sama dengan HPP diterima | Unit tidak dijual di bawah biayanya | DOC-25 K82, R-45.12 |
| Unit yang HPP anggarannya belum diisi belum dapat di-keep atau dibooking | Tanpa angka itu, larangan di atas bisa terlewati | DOC-25 K83, R-45.13 |
| Harga di bawah titik impas atau harga terendah hanya diberi peringatan, dan DBO yang memutuskan | DBO bisa membedakan laba yang berkurang dari kerugian | DOC-25 K36, K89, R-45.14 |
| Harga cicilan boleh lebih tinggi dari tunai, tetapi tetap sejak awal. Tidak ada bunga dan tidak ada denda telat bayar | Menghindari riba | DOC-25 K38, P-11 |
| Diskon untuk satu pembeli diputuskan DBO sebelum booking. Diskon yang diajukan DBO sendiri disetujui otomatis, dengan alasan tetap wajib | Potongan harga selalu punya alasan dan penyetuju | DOC-25 K31, K40, R-46.4 |
| Setelah proyek disetujui, harga hanya berubah lewat pengajuan ke DBO. Harga baru hanya untuk pembeli berikutnya | Pembeli yang sudah keep atau booking tidak dirugikan | DOC-25 K39, R-45.7, R-45.8 |
| Keep dan booking boleh diperpanjang satu kali oleh Supervisor Lokasi, dengan alasan. Harganya tetap | Pembeli serius mendapat waktu, tetapi unit tidak terkunci tanpa batas | DOC-25 K90, R-45.17 |
| Unit tidak lepas otomatis bila PPJB sudah diajukan atau masih ada bukti bayar yang belum diperiksa | Pembeli yang sudah membayar tidak kehilangan unitnya | R-45.5 |
| Bukti bayar baru mengurangi tagihan setelah diterima Finance proyek | Hanya uang yang benar-benar masuk yang dihitung | FD-46, R-46.8 |
| Sistem memilih akunnya: sebelum PPJB ke titipan 2121, sesudahnya ke uang muka 2122. Uang ini belum menjadi pendapatan | Pembukuan mengikuti keadaan kontraknya, bukan pilihan pengguna | DOC-25 K19 |
| Selama daftar periksa PPJB belum lengkap, uang masuk di atas 80% harga memunculkan peringatan. Uangnya tetap dicatat | Batas itu berasal dari undang-undang | DOC-25 K91, R-46.28 |
| PPJB baru dapat ditandai ditandatangani setelah diperiksa Finance proyek, dengan nomor, tanggal, dan scan | Kontrak dan pembukuan berubah bersamaan dan angkanya sudah diperiksa | R-46.10 |
| Setelah PPJB, harga, jadwal, pembeli, dan unit hanya berubah lewat addendum yang disetujui DBO | PPJB asli dan nilai lamanya tetap terlihat | R-46.11 |
| Ganti nama hanya untuk koreksi, ahli waris, atau keluarga. Selain koreksi, nama baru berlaku setelah bukti pajak pembeli lama ada. Orang lain dicatat sebagai batal lalu penjualan baru | Aturan pajak melarang perubahan ditandatangani sebelum bukti setornya ada | DOC-25 K86, R-46.24, R-46.25 |
| Pindah unit hanya untuk pembeli, PT, dan proyek yang sama. Uangnya terbawa utuh, dan harganya mengikuti hari itu | Tidak perlu jurnal baru, dan uang tidak berpindah PT | DOC-25 K86, R-46.27 |
| Pembatalan perlu surat batal dan alasan. Penyetujunya tidak menentukan potongan; sistem mengusulkan, Finance proyek menetapkan | Keputusan batal dan hitungan uangnya diperiksa orang berbeda | DOC-25 K19, K33, R-47.2 |
| Pembeli yang menunggak setelah PPJB tidak batal otomatis. Pembatalannya perlu surat peringatan terakhir, surat perusahaan, dan bukti kirim keduanya | Pembeli mendapat kesempatan, dan perusahaan punya bukti | DOC-25 K88, R-47.13 |
| Uang kembali yang tidak dapat dikirim tetap tercatat atas nama pembeli, bukan pendapatan | Uang itu masih milik pembeli | R-47.14 |
| Semua uang keluar diverifikasi Accounting. Pengembalian mulai Rp 50.000.000 juga disetujui Finance Controller | Uang tidak keluar atas keputusan satu orang | DOC-25 K67, R-33.7 |
| Sales hanya melihat pembelinya sendiri. NIK dan berkas PPJB hanya untuk Admin Properti dan Finance proyek, dan setiap pembukaan dicatat | Data pribadi pembeli terjaga | DOC-25 K53, R-45.2, R-45.3 |
| Kavling tanpa rumah dan petak makam belum dapat dijual. Pembeli lamanya tetap dapat dimuat dan ditagih | Menunggu jawaban Legal per proyek | DOC-25 K91, R-45.18 |

**Potongan saat batal** (PP 12/2021, DOC-25 K19). Usulan sistem hanya untuk rumah dan rukos. Untuk wisata, makam, kios, dan kavling kolomnya kosong dan diisi menurut pasal di formulir booking atau PPJB (DOC-25 K91).

| Keadaan | Yang dikembalikan ke pembeli |
|---|---|
| Developer lalai memenuhi jadwal | Seluruhnya |
| Sebelum PPJB, pembeli batal sendiri | Yang diterima dikurangi potongan **paling rendah 20%** dan pajak yang sudah diperhitungkan |
| Setelah PPJB karena kelalaian pembeli, sudah bayar sampai 10% harga | Tidak ada; seluruhnya menjadi hak developer |
| Setelah PPJB karena kelalaian pembeli, sudah bayar lebih dari 10% harga | Yang diterima dikurangi 10% dari harga transaksi |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai. *Diputuskan tim proyek* berarti dipakai lewat DOC-25 K98 dan terbuka untuk koreksi, bukan persetujuan pemilik keputusan.

Nilai ini diisi untuk grup, lalu hanya untuk PT atau proyek yang berbeda. DBO mengubah P-01, P-02, P-03, dan P-13 untuk proyeknya; sisanya diubah Finance Administrator. Kode P belum punya nomor CFG resmi.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| P-01 | Masa berlaku keep | Hari, boleh kosong | 3 hari | Diputuskan tim proyek 31 Des 2026 (DOC-25 K80, K98), terbuka untuk koreksi | Properti |
| P-02 | Masa berlaku booking | Hari, boleh kosong | 14 hari kalender | Diputuskan tim proyek 31 Des 2026 (DOC-25 K80, K98), terbuka untuk koreksi | Properti |
| P-03 | Pengingat sebelum masa habis | Hari, boleh kosong | 1 hari untuk keep, 3 hari untuk booking | Diputuskan tim proyek 31 Des 2026 (DOC-25 K80, K98), terbuka untuk koreksi | Properti |
| P-04 | Uang saat masa keep atau booking habis | Dikembalikan / dipotong / diperiksa Finance | Keep dikembalikan penuh. Booking dihitung sesuai K19, Finance yang menetapkan | Rekomendasi | Finance |
| P-05 | Potongan saat batal | Per alasan batal | Sistem menghitung usulan, Finance yang menetapkan | Ditetapkan 17 Des 2026 (DOC-25 K19) | Finance |
| P-06 | Penyetuju diskon | Role di alur persetujuan | DBO, untuk semua diskon | Ditetapkan 26 Des 2026 (DOC-25 K31) | Properti |
| P-08 | Accounting pada diskon | Diberi tahu / ikut menyetujui | Diberi tahu | Rekomendasi | Accounting |
| P-09 | Daftar periksa persetujuan proyek | Daftar butir, boleh kosong | Tujuh butir; yang belum lengkap hanya peringatan | Ditetapkan 26 Des 2026 (DOC-25 K36) | DBO |
| P-10 | Jenis akad di PPJB | Dari daftar jenis akad | Kosong dengan peringatan | Rekomendasi, menunggu DPS | Legal/syariah |
| P-11 | Denda telat bayar | Tidak / ya, dengan aturan | Tidak | Ditetapkan 31 Des 2026 (DOC-25 K38, K88), menunggu Legal dan DPS | Properti, Legal/syariah |
| P-12 | Ganti nama dan pindah unit | Tidak boleh / boleh dengan persetujuan | Boleh dengan persetujuan DBO sejak booking | Ditetapkan 31 Des 2026 (DOC-25 K86). Perubahannya disetujui Finance Controller | Finance, atas usul DBO |
| P-13 | Stok tampil publik | Ya / tidak | Tidak | Rekomendasi (P1) | Properti |
| P-14 | Daftar periksa sebelum PPJB | Daftar butir | 11 butir; yang belum lengkap hanya peringatan | Rekomendasi, menunggu Legal (DOC-25 K91) | Legal |
| P-15 | Batas uang masuk sebelum syarat PPJB lengkap | Persen dari harga; boleh diturunkan, tidak dapat dinaikkan | 80%, hanya peringatan | Rekomendasi, menunggu Legal (DOC-25 K91) | Legal, Finance |
| P-16 | PPN uang pembeli dihitung otomatis | Mati / menyala, per PT | Mati | Rekomendasi, menunggu konsultan pajak (DOC-25 K71) | Accounting |
| P-17 | Batas setor uang tunai pembeli | Hari kerja, boleh kosong | 1 hari kerja. Dijalankan sebagai aturan kerja sampai tanggal terimanya disimpan di sistem | Diputuskan tim proyek 31 Des 2026 (DOC-25 K80, K98) | Finance, Properti |
| P-18 | Batas pengembalian uang pembeli setelah batal | Hari kalender, paling lama 30 untuk batal sebelum PPJB | 30 hari sejak surat batal | Rekomendasi (DOC-25 K80) | Finance, Legal |
| P-19 | Umur tunggakan sebelum batal karena lalai | Hari kalender | 90 hari, hanya peringatan | Diputuskan tim proyek 31 Des 2026 (DOC-25 K88, K98) | Properti, Legal |
| P-20 | Tenggat surat peringatan terakhir | Hari kalender | 14 hari, hanya peringatan | Rekomendasi, menunggu Legal (DOC-25 K88) | Legal |
| P-21 | Batas perpanjangan keep dan booking | Angka kali; 0 = tidak boleh | 1 kali, masing-masing | Diputuskan tim proyek 31 Des 2026 (DOC-25 K90, K98) | Properti |
| P-22 | Kavling tanpa rumah boleh dijual | Mati / menyala, per proyek | Mati | Rekomendasi, menunggu Legal (DOC-25 K91) | Legal, manajemen |
| P-23 | Petak makam boleh dijual | Mati / menyala, per proyek | Mati | Rekomendasi, menunggu Legal (DOC-25 K91) | Legal, manajemen |
| P-24 | Denda telat mengembalikan uang pembeli | Per mil per hari kalender | 1 per mil mulai hari ke-31, untuk batal sebelum PPJB. Hanya perkiraan, tanpa jurnal | Rekomendasi, menunggu Legal (DOC-25 K95) | Finance, Legal |
| CFG-P08 | Batasi transaksi pengguna ke project yang dipegangnya, termasuk bukti bayar dan PPJB unit | Ya / Tidak | Ya untuk Isykariman | Rekomendasi (DOC-25 K37) | Finance Controller grup |

P-07 (batas diskon) tidak dipakai lagi, karena semua diskon diputuskan DBO.

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |
| SOD-11 | Pengisi harga terendah, HPP anggaran, atau titik impas tidak dapat menyetujui proyek yang memuat angka itu. Berlaku juga untuk DBO. |
| SOD-12 | Pengaju perubahan harga jual, harga terendah, HPP anggaran, atau titik impas tidak dapat menyetujui pengajuan itu. Berlaku juga untuk DBO. |
| SOD-13 | Pengaju pembatalan unit atau addendum, termasuk ganti nama dan pindah unit, tidak dapat menyetujui pengajuannya. Berlaku juga untuk DBO. |
| SOD-14 | Pengunggah bukti bayar tidak dapat menerima bukti yang sama, dan pengaju PPJB atau ganti nama tidak dapat memeriksanya (**Usulan**). |
| SOD-17 | Penjual unit tidak dapat memperpanjang keep atau booking-nya sendiri. Berlaku juga untuk DBO. |

Pengganti DBO tidak dapat menyetujui pengajuannya sendiri, dan diskon yang ia ajukan tidak disetujui otomatis (DOC-25 K87).

## Sumber

[Daftar pengaturan](../../panduan/Daftar-Pengaturan-Master-Dulu.md) §3, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1, dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §4 dan FD-45–FD-47.
