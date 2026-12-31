# Sisi Bisnis

Dokumen bisnis Alirgo untuk Finance, Accounting, Manajemen, dan kepala divisi. Dokumen teknis (ERD, spesifikasi, arsitektur) ada di branch [`functional-architectures`](https://github.com/itdepartementisykariman/Alirgo/tree/functional-architectures/sisi-teknis).

Untuk mereview dokumen ini, ikuti [Panduan review](PANDUAN-REVIEW.md). Di dalamnya ada modul untuk tiap divisi.

Sampai go-live 29 Maret 2027, Alirgo dibangun hanya untuk kebutuhan Isykariman di Finance & Accounting, Procurement, Sales, dan Inventory ([DOC-25](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 K29). Untuk Sales, yang ikut go-live hanya **penjualan unit properti** (K30). Penjualan barang dan jasa umum menyusul setelah go-live (K35). Konfirmasi manajemen atas K30 dan K35 belum tercatat.

Sejak 31 Desember 2026 pekerjaan tidak menunggu jawaban (K98). Sebagian pertanyaan **diputuskan tim proyek, terbuka untuk koreksi**. Artinya Finance, Accounting, atau PM belum tentu menyetujuinya. Bila ada yang tidak cocok, sampaikan sebelum desain dikunci 15 Januari 2027.

Bagian core yang belum lengkap, keputusan yang ditunggu, dan dampaknya bagi bisnis dirangkum di [CORE-BELUM-LENGKAP.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/CORE-BELUM-LENGKAP.md) di branch `functional-architectures`.

## Per modul

Mulai dari modul yang berhubungan dengan pekerjaan Anda. Kolom **Perlu dijawab** menunjukkan pertanyaan yang dibutuhkan sekarang. Kolom **Setelah development** menunjukkan data yang dikumpulkan belakangan.

| Modul | Buka | Perlu dijawab | Setelah development |
|---|---|---|---|
| Platform: audit, bahasa, dan akses dukungan | [alur](modul/platform/alur.md) · [aturan](modul/platform/aturan.md) · [keputusan](modul/platform/keputusan.md) | 0 | 1 |
| Fondasi: login, setup awal, PT, tahun buku, dan akses user | [alur](modul/fondasi/alur.md) · [aturan](modul/fondasi/aturan.md) · [keputusan](modul/fondasi/keputusan.md) | 0 | 3 |
| Akun, Cost Center, dimensi, dan penomoran | [alur](modul/akun-dimensi/alur.md) · [aturan](modul/akun-dimensi/aturan.md) · [keputusan](modul/akun-dimensi/keputusan.md) | 0 | 1 |
| Struktur organisasi dan PT baru | [alur](modul/organisasi/alur.md) · [aturan](modul/organisasi/aturan.md) · [keputusan](modul/organisasi/keputusan.md) | 0 | 2 |
| Voucher, persetujuan, dan posting | [alur](modul/voucher/alur.md) · [aturan](modul/voucher/aturan.md) · [keputusan](modul/voucher/keputusan.md) | 0 | 1 |
| Laporan dan dashboard | [alur](modul/laporan/alur.md) · [aturan](modul/laporan/aturan.md) · [keputusan](modul/laporan/keputusan.md) | 0 | 3 |
| Saldo awal dan tutup buku | [alur](modul/tutup-buku/alur.md) · [aturan](modul/tutup-buku/aturan.md) · [keputusan](modul/tutup-buku/keputusan.md) | 1 | 6 |
| Integrasi dan rekonsiliasi transaksi | [alur](modul/integrasi/alur.md) · [aturan](modul/integrasi/aturan.md) · [keputusan](modul/integrasi/keputusan.md) | 2 | 0 |
| Rekening bank dan rekonsiliasi | [alur](modul/bank/alur.md) · [aturan](modul/bank/aturan.md) · [keputusan](modul/bank/keputusan.md) | 1 | 2 |
| Master data operasional | [alur](modul/master-data/alur.md) · [aturan](modul/master-data/aturan.md) · [keputusan](modul/master-data/keputusan.md) | 0 | 4 |
| Stok, opname, dan valuasi | [alur](modul/stok/alur.md) · [aturan](modul/stok/aturan.md) · [keputusan](modul/stok/keputusan.md) | 0 | 4 |
| Pembelian | [alur](modul/pembelian/alur.md) · [aturan](modul/pembelian/aturan.md) · [keputusan](modul/pembelian/keputusan.md) | 0 | 5 |
| Penjualan unit properti | [alur](modul/penjualan-unit/alur.md) · [aturan](modul/penjualan-unit/aturan.md) · [keputusan](modul/penjualan-unit/keputusan.md) | 7 | 4 |
| Faktur dan pembayaran | [alur](modul/faktur-pembayaran/alur.md) · [aturan](modul/faktur-pembayaran/aturan.md) · [keputusan](modul/faktur-pembayaran/keputusan.md) | 1 | 4 |
| Voucher Pengeluaran dan SPK (SPK setelah go-live) | [alur](modul/spk-pengeluaran/alur.md) · [aturan](modul/spk-pengeluaran/aturan.md) · [keputusan](modul/spk-pengeluaran/keputusan.md) | 3 | 3 |
| Penjualan umum (setelah go-live) | [alur](modul/penjualan/alur.md) · [aturan](modul/penjualan/aturan.md) · [keputusan](modul/penjualan/keputusan.md) | 3 | 0 |

| File | Menjawab |
|---|---|
| `alur.md` | Siapa melakukan apa, dan urutannya |
| `aturan.md` | Aturan yang dijalankan sistem dan nilai yang perlu ditetapkan |
| `keputusan.md` | Apa yang sudah diputuskan dan apa yang masih perlu dijawab |

Beberapa pertanyaan muncul di lebih dari satu modul karena jawabannya dipakai bersama. Cukup dijawab sekali. Hal yang punya usulan dan tidak perlu dijawab ada di bagian **Dipakai sebagai usulan**.

## Nilai rekomendasi

Banyak nilai di `aturan.md` berstatus *Rekomendasi*. Sistem dibangun dengan nilai itu, dan persetujuannya diminta **sekali untuk semua modul** kepada Finance Controller, sebelum PT pertama diaktifkan (**Perlu konfirmasi**). Dahulukan yang bertanda 🔒, karena sulit atau tidak bisa diubah setelah dipakai.

## Isi folder

| Folder | Isi |
|---|---|
| [modul](modul) | Satu folder per modul, seperti tabel di atas |
| [alur-proses](alur-proses) | Alur lama dan baru, enam Kartu Alur (termasuk penjualan unit properti), perbandingan alur procurement, kartu alur GFC |
| [hasil-meeting](hasil-meeting) | Review proses Finance, notulen Procurement, daftar keputusan dan pertanyaan terbuka |
| [panduan](panduan) | SOP dan panduan pengguna, buku kerja konfigurasi, [daftar pengaturan yang dibuat masternya dulu](panduan/Daftar-Pengaturan-Master-Dulu.md), glosarium, daftar versi dokumen |
| [ringkasan-awam](ringkasan-awam) | Ringkasan untuk pembaca non-teknis, diperbarui 29 Desember 2026. Isinya berpatokan pada DOC-25 versi 0.18, jadi sebagian keputusan sesudahnya **belum masuk**. Bila berbeda, ikuti folder `modul`. Tiap halaman ada dalam Markdown dan PDF; mulai dari [00-Mulai-di-Sini](ringkasan-awam/00-Mulai-di-Sini.md). Sumbernya disalin dari ERP_Architectures `User Side (Versi Awam)`, jadi ubah di sana lalu salin ulang |
| [acuan](acuan/README.md) | Kebutuhan bisnis, struktur organisasi, bahan dari tim Procurement, dan daftar asal dokumen |
| [rencana-kerja](rencana-kerja) | Daftar tugas Alirgo |

Keputusan terbaru lintas modul ada di [Keputusan dan Pertanyaan Terbuka](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 dan §7. File HTML perlu diunduh dulu, lalu dibuka di browser. Kartu Alur memerlukan `kartu-glosarium.js` di folder yang sama.
