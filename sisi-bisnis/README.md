# Sisi Bisnis

Dokumen bisnis Alirgo untuk Finance, Accounting, Manajemen, dan kepala divisi. Dokumen teknis (ERD, spesifikasi, arsitektur) ada di branch [`functional-architectures`](https://github.com/itdepartementisykariman/Alirgo/tree/functional-architectures/sisi-teknis).

## Per modul

Mulai dari modul yang berhubungan dengan pekerjaan Anda. Kolom terakhir menunjukkan berapa pertanyaan yang masih menunggu jawaban bisnis.

| Modul | Buka | Perlu dijawab |
|---|---|---|
| Platform: audit, bahasa, dan akses dukungan | [alur](modul/platform/alur.md) · [aturan](modul/platform/aturan.md) · [keputusan](modul/platform/keputusan.md) | 8 |
| Fondasi: login, setup awal, PT, tahun buku, dan akses user | [alur](modul/fondasi/alur.md) · [aturan](modul/fondasi/aturan.md) · [keputusan](modul/fondasi/keputusan.md) | 6 |
| Akun, Cost Center, dimensi, dan penomoran | [alur](modul/akun-dimensi/alur.md) · [aturan](modul/akun-dimensi/aturan.md) · [keputusan](modul/akun-dimensi/keputusan.md) | 8 |
| Struktur organisasi dan PT baru | [alur](modul/organisasi/alur.md) · [aturan](modul/organisasi/aturan.md) · [keputusan](modul/organisasi/keputusan.md) | 9 |
| Voucher, persetujuan, dan posting | [alur](modul/voucher/alur.md) · [aturan](modul/voucher/aturan.md) · [keputusan](modul/voucher/keputusan.md) | 13 |
| Laporan dan dashboard | [alur](modul/laporan/alur.md) · [aturan](modul/laporan/aturan.md) · [keputusan](modul/laporan/keputusan.md) | 10 |
| Saldo awal dan tutup buku | [alur](modul/tutup-buku/alur.md) · [aturan](modul/tutup-buku/aturan.md) · [keputusan](modul/tutup-buku/keputusan.md) | 10 |
| Integrasi dan rekonsiliasi transaksi | [alur](modul/integrasi/alur.md) · [aturan](modul/integrasi/aturan.md) · [keputusan](modul/integrasi/keputusan.md) | 8 |
| Rekening bank dan rekonsiliasi | [alur](modul/bank/alur.md) · [aturan](modul/bank/aturan.md) · [keputusan](modul/bank/keputusan.md) | 12 |
| Master data operasional | [alur](modul/master-data/alur.md) · [aturan](modul/master-data/aturan.md) · [keputusan](modul/master-data/keputusan.md) | 8 |
| Stok, opname, dan valuasi | [alur](modul/stok/alur.md) · [aturan](modul/stok/aturan.md) · [keputusan](modul/stok/keputusan.md) | 8 |
| Pembelian | [alur](modul/pembelian/alur.md) · [aturan](modul/pembelian/aturan.md) · [keputusan](modul/pembelian/keputusan.md) | 14 |
| Penjualan | [alur](modul/penjualan/alur.md) · [aturan](modul/penjualan/aturan.md) · [keputusan](modul/penjualan/keputusan.md) | 9 |
| Faktur dan pembayaran | [alur](modul/faktur-pembayaran/alur.md) · [aturan](modul/faktur-pembayaran/aturan.md) · [keputusan](modul/faktur-pembayaran/keputusan.md) | 13 |
| SPK dan Voucher Pengeluaran | [alur](modul/spk-pengeluaran/alur.md) · [aturan](modul/spk-pengeluaran/aturan.md) · [keputusan](modul/spk-pengeluaran/keputusan.md) | 15 |

| File | Menjawab |
|---|---|
| `alur.md` | Siapa melakukan apa, dan urutannya |
| `aturan.md` | Aturan yang dijalankan sistem dan nilai yang perlu ditetapkan |
| `keputusan.md` | Apa yang sudah diputuskan dan apa yang masih perlu dijawab |

Satu pertanyaan bisa muncul di beberapa modul bila jawabannya memengaruhi semuanya.

## Isi folder

| Folder | Isi |
|---|---|
| [modul](modul) | Satu folder per modul, seperti tabel di atas |
| [alur-proses](alur-proses) | Alur lama dan baru, lima Kartu Alur, perbandingan alur procurement, kartu alur GFC |
| [hasil-meeting](hasil-meeting) | Review proses Finance, notulen Procurement, daftar keputusan dan pertanyaan terbuka |
| [panduan](panduan) | SOP dan panduan pengguna, buku kerja konfigurasi, glosarium, daftar versi dokumen |
| [ringkasan-awam](ringkasan-awam) | Ringkasan PDF per 9 Desember 2026. Sebagian keputusan sesudah tanggal itu belum masuk, jadi pakai `keputusan.md` untuk yang terbaru |
| [acuan](acuan/README.md) | Kebutuhan bisnis, struktur organisasi, bahan dari tim Procurement, dan daftar asal dokumen |
| [rencana-kerja](rencana-kerja) | Daftar tugas Alirgo |

Keputusan terbaru lintas modul ada di [Keputusan dan Pertanyaan Terbuka](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 dan §7. File HTML perlu diunduh dulu, lalu dibuka di browser. Kartu Alur memerlukan `kartu-glosarium.js` di folder yang sama.
