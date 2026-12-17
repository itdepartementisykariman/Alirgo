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
| Setiap angka bisa diklik sampai ke vouchernya | Angka bisa diperiksa tanpa meminta data terpisah | FR-030 |
| Laporan yang terlalu lama dihitung dikirim sebagai file, tidak pernah dipotong | Tidak ada laporan yang tampak lengkap padahal tidak | R-15.2 |
| Isi file ekspor sama dengan layar, hanya bisa diunduh pemintanya, dan tidak bisa diunduh lagi setelah 7 hari | Data keuangan tidak tersimpan tanpa batas waktu | R-16.2, R-16.3 |
| Rekonsiliasi bank dari dashboard hanya bisa dikerjakan Treasury Grup. Yang lain hanya melihat | Satu pihak yang bertanggung jawab atas rekonsiliasi seluruh PT | R-29.2, BR-021 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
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
