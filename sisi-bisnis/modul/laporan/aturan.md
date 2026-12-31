# Laporan dan dashboard (M5, M10): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Laporan hanya menghitung transaksi yang sudah diposting. Draf, yang ditolak, dan yang dibatalkan tidak ikut | Angka laporan sama dengan pembukuan | BR-013 |
| Setiap orang melihat tingkatnya sendiri dan yang di bawahnya. Kepala BU 2 tidak bisa melihat BU 3 atau laporan grup | Data BU lain tetap terlindungi | FR-044 |
| PT yang ikut project di BU lain hanya dihitung sebatas project yang boleh dilihat, dan layar memberi tahu hal itu | Pembaca tahu bahwa angkanya bukan PT utuh | R-28.3 |
| Total satu tingkat selalu sama dengan jumlah bagian di bawahnya, dan Neraca seimbang di setiap tingkat | Laporan BU dan laporan project tidak saling berbeda | R-28.1, BR-017 |
| Laporan Project, BU, dan grup berlabel "Laporan manajemen, belum dieliminasi antar-PT" | Transaksi antar-PT masih terhitung di kedua sisi, jadi laporan ini bukan konsolidasi resmi | BR-020, R-28.4 |
| Laba Rugi menjumlahkan transaksi selama rentang tanggal. Neraca dan saldo kas menunjukkan posisi pada tanggal akhir | Neraca Januari–November sama dengan Neraca per 30 November, bukan jumlah sebelas Neraca | R-29.7 |
| Laba Rugi tidak menghitung jurnal penutup tahun, dan Neraca menampilkan laba tahun lalu yang belum ditutup di baris sendiri | Angka tahun lama tetap terbaca, dan Neraca tetap seimbang | R-15.4, R-15.5, DOC-25 K78 |
| Arus Kas memuat uang yang benar-benar masuk dan keluar, sebesar uang yang pindah. Tagihan 100 yang dipotong PPh 3 tampil 97 | Angkanya bisa dicocokkan dengan rekening koran | R-15.6, R-15.7, DOC-25 K79 |
| Pindah dana antar-rekening di PT yang sama dan isi kas kecil tidak tampil di Arus Kas. Antar-project tampil di baris sendiri. Antar-PT tampil sebagai dipinjamkan (Investasi) atau dipinjam (Pendanaan) | Pindah dana tidak terlihat seperti pendapatan atau biaya | R-15.9, DOC-25 K84, K98 (terbuka untuk koreksi, TA-51) |
| Uang yang akun lawannya belum diberi tanda masuk ke baris "Belum dikelompokkan" dan diberi peringatan | Tidak ada uang yang hilang dari laporan | R-15.8, CFG-D10 |
| Saldo akhir Arus Kas dibandingkan dengan kas dan bank di Neraca. Bila berbeda, muncul peringatan | Kesalahan hitung langsung terlihat | R-15.12 |
| Setiap angka bisa diklik sampai ke vouchernya | Angka bisa diperiksa tanpa meminta data terpisah | FR-030 |
| Laporan yang terlalu lama dihitung dikirim sebagai file, tidak pernah dipotong | Tidak ada laporan yang tampak lengkap padahal tidak | R-15.2 |
| Isi file ekspor sama dengan layar, hanya bisa diunduh pemintanya, dan tidak bisa diunduh lagi setelah 7 hari | Data keuangan tidak tersimpan tanpa batas waktu | R-16.2, R-16.3 |
| Rekonsiliasi bank dari dashboard hanya bisa dikerjakan Treasury Grup, yang di Isykariman dipegang Finance HO. Yang lain, termasuk Finance BU dan Finance project, hanya melihat | Satu pihak yang bertanggung jawab atas rekonsiliasi seluruh PT | R-29.2, BR-021, DOC-25 K25 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-D10 | Baris arus kas per akun | Pilihan tetap di [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.D.2; kosong = "Belum dikelompokkan" | Isi §2.D.2, dikonfirmasi di workshop akun (TA-51) | Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Finance Controller |
| CFG-L01 | Sumber struktur Laba Rugi dan Neraca | Hierarki COA / Definisi Laporan kustom (P1) | Hierarki COA | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-L02 | Format ekspor | XLSX, CSV (PDF P1) | XLSX dan CSV | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-L03 | Masa kedaluwarsa file ekspor | Hari | 7 hari | Ditetapkan 7 Des 2026 | Security |
| CFG-L04 | Batas waktu laporan interaktif sebelum dialihkan ke ekspor | Detik | 30 detik — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Solution Architect |
| CFG-L05 | Tampilkan akun bersaldo nol di Trial Balance (default) | Ya / Tidak | Tidak | Rekomendasi | Finance Administrator |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
