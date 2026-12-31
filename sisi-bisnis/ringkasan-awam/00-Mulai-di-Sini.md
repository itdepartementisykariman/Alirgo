# Mulai di Sini: Panduan Membaca Ringkasan Proyek ERP Grup

_Diperbarui 29 Desember 2026 (letak file) · isi berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18_

Untuk owner, manajemen, Finance, Accounting, dan kepala divisi yang bukan orang IT.

## Intinya

- Grup membangun satu sistem ERP bernama **Alirgo** untuk seluruh grup: Finance & Accounting, Procurement, Sales, dan Inventory dalam satu aplikasi. Target go-live **29 Maret 2027** (K29).
- Susunan resmi: **Organisasi › BU › Project › sub-project**. Cabang adalah sub-project. PT adalah badan hukum yang ditugaskan ke project, boleh dipakai beberapa project, juga lintas BU (D-ORG-16, K27).
- Seluruh grup memakai **satu daftar akun** (COA tunggal). Buku, saldo, rekening, dan laporan resmi tetap terpisah per PT (D-ORG-13).
- HO dan DBO bukan tingkat struktur. Finance HO memegang rekonsiliasi bank semua PT; DBO adalah role yang mengajukan dan menyetujui untuk BU atau project yang dipegangnya (K25, D-ORG-19).
- Semua angka di contoh tampilan adalah data simulasi. Sistemnya dibangun sendiri, bukan memakai ERPNext atau Odoo; keduanya hanya acuan perilaku (D-ORG-10).

> **Catatan:** penjualan unit properti ikut go-live 29 Maret 2027 bersama empat modul tersebut (K30, 25 Des 2026). Penjualan barang (toko) **ditunda sampai setelah go-live** (K35, 26 Des 2026), jadi menu Sales saat go-live berisi penjualan unit properti. Konfirmasi manajemen atas kedua perubahan lingkup ini belum tercatat (**Perlu konfirmasi**).

## Dari mana isi folder ini

Folder ini adalah olahan folder `DOC` agar mudah dibaca. Sumber setiap halaman adalah file Markdown di sebelah PDF-nya, dibangun ulang dengan satu perintah (TOOL-10), dan salinannya ada di repo Alirgo `sisi-bisnis/ringkasan-awam`. Bila ada yang berbeda, **folder DOC yang berlaku**. Keputusan terbaru selalu ada di DOC-25 §5.1 (K1–K39) dan §7.

Untuk rincian per pekerjaan, halaman modul di repo Alirgo (`sisi-bisnis/modul/<modul>/alur.md`, `aturan.md`, `keputusan.md`) adalah bacaan berikutnya. Panduan review per divisi ada di `sisi-bisnis/PANDUAN-REVIEW.md`.

## Urutan membaca yang disarankan

| Urutan | Halaman | Isinya |
|---|---|---|
| 1 | 03 · Perbandingan Struktur Organisasi - Konvensional vs Usulan Isykariman | Organisasi, BU, project, cabang, PT, HO, DBO, dan skenario rekening bank |
| 2 | 01 · Rencana Struktur Akuntansi Grup - Keputusan Utama | Keputusan utama akuntansi grup dan artinya bagi pengguna |
| 3 | 05 · Proses Finance dan Accounting | Siapa mengerjakan apa di Finance dan Accounting sekarang |
| 4 | 03 · Diagram Alur Sistem Akuntansi - Penjelasan Bergambar | Alur beli sampai bayar, pengeluaran non-PO, jual sampai terima uang, bank, tutup buku |
| 5 | 01 · Gambaran Sistem ERP - Cara Kerjanya | Modul, menu, peran, dan cara sistem bekerja |
| 6 | 03 · Contoh Tampilan Laporan dan Dashboard Keuangan | Laporan per PT, BU, project, dan grup |
| 7 | 03 · Apa yang Berubah di Rancangan Desember 2026 | Urutan keputusan 1–25 Desember 2026 |
| 8 | 02 · Cara Menyambungkan Pembukuan Gym ke Sistem Grup | Khusus Gym (PT A1) |

## Isi tiap folder

| Folder | Halaman | Cocok untuk |
|---|---|---|
| 01 Kondisi Sistem ERP Grup | Profil Bisnis Isykariman - Versi Ringkas | Semua |
| | Gambaran Sistem ERP - Cara Kerjanya | Semua |
| | Rencana Struktur Akuntansi Grup - Keputusan Utama | Owner, kepala BU, Finance, Accounting |
| 02 Penyambungan Sistem Gym GFC | Cara Menyambungkan Pembukuan Gym ke Sistem Grup | Manajemen Gym, Finance HO, Accounting |
| 03 Rancangan dan Contoh Tampilan | Apa yang Berubah di Rancangan Desember 2026 | Owner, manajemen |
| | Contoh Tampilan Laporan dan Dashboard Keuangan | Owner, kepala BU, Finance |
| | Diagram Alur Sistem Akuntansi - Penjelasan Bergambar | Semua |
| | Perbandingan Struktur Organisasi - Konvensional vs Usulan Isykariman | Owner, kepala BU, DBO, Finance |
| 04 Bahan Referensi | Peta Dokumen DOC Menurut Peran | Tim proyek, kepala divisi |
| 05 Finance dan Accounting | Proses Finance dan Accounting | Finance, Accounting, kepala BU |

## File di folder DOC yang paling sering dibuka

Sejak 29 Desember 2026 isi folder `DOC` dibagi ke folder bernomor 00 sampai 07. Daftar lengkapnya ada di halaman Peta Dokumen DOC Menurut Peran.

| Ingin… | Buka | Folder di `DOC` |
|---|---|---|
| Mencoba simulasi akuntansi grup per PT, BU, dan project | `Mockup-Organisasi-dan-Accounting.html` | `04-Rancangan-Fungsional` |
| Melihat menu dan hak akses per peran | `Mockup-Menu.html` | `04-Rancangan-Fungsional` |
| Melihat alur kerja per divisi | `Kartu-Alur-*.html` (beli sampai bayar, penjualan barang, penjualan unit properti, persediaan, akuntansi, kas dan bank) | `03-Proses-dan-Alur`, subfolder `Kartu-Alur` |
| Mencari versi terbaru setiap dokumen | DOC-14 §1 | `00-Register-dan-Peta` |
| Melihat keputusan dan pertanyaan terbaru | DOC-25 §5.1 dan §7 | `01-Keputusan-dan-Pertanyaan` |
| Mencari arti kode (FR, SCR, ACC-VAL, D-ORG, K…) | DOC-21 | `00-Register-dan-Peta` |

## Kamus singkat

| Istilah | Arti |
|---|---|
| ERP | Satu aplikasi untuk keuangan, pembelian, penjualan, dan gudang sekaligus |
| Alirgo | Nama sistem ERP yang dibangun |
| BU | Bisnis Unit, kelompok usaha langsung di bawah grup |
| Project | Unit kerja di bawah BU. Setiap baris jurnal wajib diberi label project |
| Sub-project / cabang | Project di bawah project lain. Cabang ditempatkan di sini |
| PT | Badan hukum dengan buku, rekening, dan pajak sendiri. Satu PT boleh dipakai beberapa project |
| COA tunggal | Satu daftar kode akun untuk semua PT; buku tiap PT tetap terpisah |
| HO | Head Office, tim kantor pusat (Finance HO, Accounting HO) yang bekerja untuk seluruh grup |
| DBO | Director Business Operation. Di sistem adalah role: mengajukan sebagai staf dan menyetujui sebagai DBO |
| Treasury Grup | Role rekonsiliasi bank semua PT, di Isykariman dipegang Finance HO |
| GFC | Granada Fitness Center, gym milik PT A1 (GYM) |
| Mockup | Contoh tampilan dengan data simulasi, bukan sistem jadi |

## Sumber

README repo · DOC-13 §1A · DOC-14 §1, §3 · DOC-21 · DOC-23 · DOC-25 §5.1 (K25, K27, K29, K30, K35), §7 · Alirgo `sisi-bisnis/README.md`, `PANDUAN-REVIEW.md`
