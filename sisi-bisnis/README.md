# Sisi Bisnis

Dokumen bisnis Alirgo untuk Finance, Accounting, Manajemen, dan kepala divisi. Dokumen teknis (ERD, spesifikasi, arsitektur) ada di branch [`functional-architectures`](https://github.com/itdepartementisykariman/Alirgo/tree/functional-architectures/sisi-teknis).

Untuk mereview dokumen ini, ikuti [Panduan review](PANDUAN-REVIEW.md). Di dalamnya ada modul untuk tiap divisi.

Sampai go-live 29 Maret 2027, Alirgo dibangun hanya untuk kebutuhan Isykariman di Finance & Accounting, Procurement, Sales, dan Inventory ([DOC-25](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 K29). Bagian core yang belum lengkap, keputusan yang ditunggu, dan dampaknya bagi bisnis dirangkum di [CORE-BELUM-LENGKAP.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/CORE-BELUM-LENGKAP.md) di branch `functional-architectures`.

## Per modul

Mulai dari modul yang berhubungan dengan pekerjaan Anda. Kolom **Perlu dijawab** menunjukkan pertanyaan yang dibutuhkan sekarang. Kolom **Setelah development** menunjukkan data yang dikumpulkan belakangan.

| Modul | Buka | Perlu dijawab | Setelah development |
|---|---|---|---|
| Platform: audit, bahasa, dan akses dukungan | [alur](modul/platform/alur.md) · [aturan](modul/platform/aturan.md) · [keputusan](modul/platform/keputusan.md) | 0 | 1 |
| Fondasi: login, setup awal, PT, tahun buku, dan akses user | [alur](modul/fondasi/alur.md) · [aturan](modul/fondasi/aturan.md) · [keputusan](modul/fondasi/keputusan.md) | 0 | 1 |
| Akun, Cost Center, dimensi, dan penomoran | [alur](modul/akun-dimensi/alur.md) · [aturan](modul/akun-dimensi/aturan.md) · [keputusan](modul/akun-dimensi/keputusan.md) | 0 | 2 |
| Struktur organisasi dan PT baru | [alur](modul/organisasi/alur.md) · [aturan](modul/organisasi/aturan.md) · [keputusan](modul/organisasi/keputusan.md) | 0 | 2 |
| Voucher, persetujuan, dan posting | [alur](modul/voucher/alur.md) · [aturan](modul/voucher/aturan.md) · [keputusan](modul/voucher/keputusan.md) | 0 | 0 |
| Laporan dan dashboard | [alur](modul/laporan/alur.md) · [aturan](modul/laporan/aturan.md) · [keputusan](modul/laporan/keputusan.md) | 0 | 0 |
| Saldo awal dan tutup buku | [alur](modul/tutup-buku/alur.md) · [aturan](modul/tutup-buku/aturan.md) · [keputusan](modul/tutup-buku/keputusan.md) | 0 | 2 |
| Integrasi dan rekonsiliasi transaksi | [alur](modul/integrasi/alur.md) · [aturan](modul/integrasi/aturan.md) · [keputusan](modul/integrasi/keputusan.md) | 2 | 0 |
| Rekening bank dan rekonsiliasi | [alur](modul/bank/alur.md) · [aturan](modul/bank/aturan.md) · [keputusan](modul/bank/keputusan.md) | 1 | 3 |
| Master data operasional | [alur](modul/master-data/alur.md) · [aturan](modul/master-data/aturan.md) · [keputusan](modul/master-data/keputusan.md) | 0 | 4 |
| Stok, opname, dan valuasi | [alur](modul/stok/alur.md) · [aturan](modul/stok/aturan.md) · [keputusan](modul/stok/keputusan.md) | 0 | 0 |
| Pembelian | [alur](modul/pembelian/alur.md) · [aturan](modul/pembelian/aturan.md) · [keputusan](modul/pembelian/keputusan.md) | 0 | 1 |
| Penjualan | [alur](modul/penjualan/alur.md) · [aturan](modul/penjualan/aturan.md) · [keputusan](modul/penjualan/keputusan.md) | 1 | 0 |
| Faktur dan pembayaran | [alur](modul/faktur-pembayaran/alur.md) · [aturan](modul/faktur-pembayaran/aturan.md) · [keputusan](modul/faktur-pembayaran/keputusan.md) | 1 | 0 |
| SPK dan Voucher Pengeluaran | [alur](modul/spk-pengeluaran/alur.md) · [aturan](modul/spk-pengeluaran/aturan.md) · [keputusan](modul/spk-pengeluaran/keputusan.md) | 3 | 0 |

| File | Menjawab |
|---|---|
| `alur.md` | Siapa melakukan apa, dan urutannya |
| `aturan.md` | Aturan yang dijalankan sistem dan nilai yang perlu ditetapkan |
| `keputusan.md` | Apa yang sudah diputuskan dan apa yang masih perlu dijawab |

Setiap pertanyaan ditanyakan di satu modul saja. Modul lain yang terpengaruh menautkannya. Hal yang punya usulan dan tidak perlu dijawab ada di bagian **Dipakai sebagai usulan**.

## Nilai rekomendasi

Banyak nilai di `aturan.md` berstatus *Rekomendasi*. Sistem dibangun dengan nilai itu, dan persetujuannya diminta **sekali untuk semua modul** kepada Finance Controller, sebelum PT pertama diaktifkan (**Perlu konfirmasi**). Dahulukan yang bertanda 🔒, karena sulit atau tidak bisa diubah setelah dipakai.

## Isi folder

| Folder | Isi |
|---|---|
| [modul](modul) | Satu folder per modul, seperti tabel di atas |
| [alur-proses](alur-proses) | Alur lama dan baru, lima Kartu Alur, perbandingan alur procurement, kartu alur GFC |
| [hasil-meeting](hasil-meeting) | Review proses Finance, notulen Procurement, daftar keputusan dan pertanyaan terbuka |
| [panduan](panduan) | SOP dan panduan pengguna, buku kerja konfigurasi, glosarium, daftar versi dokumen |
| [ringkasan-awam](ringkasan-awam) | Ringkasan PDF per 31 Desember 2026. Dua PDF masih per 9 Desember: Gambaran Sistem ERP dan Peta Dokumen. Isi ringkasan lebih baru daripada dokumen lain di folder ini |
| [acuan](acuan/README.md) | Kebutuhan bisnis, struktur organisasi, bahan dari tim Procurement, dan daftar asal dokumen |
| [rencana-kerja](rencana-kerja) | Daftar tugas Alirgo |

Keputusan terbaru lintas modul ada di [Keputusan dan Pertanyaan Terbuka](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 dan §7. File HTML perlu diunduh dulu, lalu dibuka di browser. Kartu Alur memerlukan `kartu-glosarium.js` di folder yang sama.
