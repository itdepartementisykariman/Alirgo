# Panduan review: sisi bisnis

Untuk Finance, Accounting, Procurement, kepala divisi, dan PM. Panduan untuk developer ada di [branch teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/PANDUAN-REVIEW.md).

## Yang perlu diketahui dulu

- Cukup baca modul yang berhubungan dengan pekerjaan Anda. Tiap modul hanya tiga file pendek.
- Yang diminta: apakah **cara kerjanya sudah benar**. Istilah teknis dan tabel database tidak perlu diperiksa.
- Data seperti daftar vendor, barang, dan rekening belum dikumpulkan sekarang. Itu dilakukan setelah development.

## Modul untuk tiap divisi

| Divisi | Modul yang direview |
|---|---|
| Accounting | [Akun dan dimensi](modul/akun-dimensi/alur.md), [voucher](modul/voucher/alur.md), [tutup buku](modul/tutup-buku/alur.md), [laporan](modul/laporan/alur.md) |
| Finance dan Treasury | [Faktur dan pembayaran](modul/faktur-pembayaran/alur.md), [Voucher Pengeluaran](modul/spk-pengeluaran/alur.md), [bank](modul/bank/alur.md), [integrasi](modul/integrasi/alur.md) |
| Procurement | [Pembelian](modul/pembelian/alur.md), [Voucher Pengeluaran dan SPK](modul/spk-pengeluaran/alur.md), [master data](modul/master-data/alur.md) |
| Gudang | [Stok dan opname](modul/stok/alur.md), [master data](modul/master-data/alur.md) |
| Sales dan Properti | [Penjualan unit properti](modul/penjualan-unit/alur.md). [Penjualan umum](modul/penjualan/alur.md) dibangun setelah go-live, jadi belum perlu direview |
| Manajemen dan PM | [Keputusan lintas modul](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 dan §7, [struktur organisasi](modul/organisasi/alur.md) |

## Langkah

1. Buka `alur.md`. Apakah urutan kerja dan orang yang mengerjakan sudah benar?
2. Buka `aturan.md`. Apakah ada aturan yang tidak bisa dijalankan di lapangan? Periksa nilai berstatus *Rekomendasi*, terutama yang bertanda 🔒 karena sulit diubah setelah dipakai.
3. Buka `keputusan.md`. Apakah bagian **Sudah diputuskan** sesuai dengan yang disepakati? Jawab bagian **Perlu dijawab** bila ada.
4. Lihat **Dipakai sebagai usulan**, juga keputusan bertanda "diputuskan tim proyek, terbuka untuk koreksi" (DOC-25 K98). Bila tidak ada keberatan sampai desain dikunci 15 Januari 2027, sistem dibangun dengan cara itu.

## Cara mengirim hasil

Kirim ke System Analyst dengan format ini. Tidak perlu akun GitHub.

| Modul dan kode | Yang tertulis | Seharusnya |
|---|---|---|
| Pembelian, CFG-PU10 | PO mulai Rp 5 juta disetujui Kepala Procurement | (tulis koreksi Anda, atau "Setuju") |

Di akhir, tulis satu hasil untuk tiap modul: **Setuju**, **Setuju dengan catatan**, atau **Perlu perbaikan**, beserta nama dan tanggal. System Analyst memperbaiki dokumennya dan mencatat keputusannya di DOC-25.

## Untuk Pak Isnaeni (PM): review tugas 1.2.1

Pak, mohon bantuannya untuk mereview hasil tugas 1.2.1, yaitu inventaris kebutuhan Finance dan sumber master. Hasilnya sudah kami rangkum di [DOC-25](hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md). Bapak cukup melihat bagian berikut:

| Checklist di Work Order | Bagian | Kondisinya sekarang |
|---|---|---|
| Telaah AL-20 sampai AL-35 | §2 | Ke-15 ID sudah punya status: tercakup, sebagian, atau di luar lingkup. AL-29 tidak ada di katalog PM |
| Inventaris 7 objek data | §3 dan §3.1 | Tempat datanya sudah disiapkan. Yang masih menunggu format: field wajib vendor dan kode material |
| Sumber dan pemilik | §3 | Role di sistem sudah ada. Nama orang dan sumber data unit lain belum |
| Verifikasi | §3 | Ketujuh objek masih **Belum Diverifikasi** |

Ada dua hal yang kami mohon arahannya, Pak:

1. Apakah 1.2.1 boleh ditutup dengan batas "tempat datanya siap"? Usulan kami, nama pemilik, pengumpulan data, dan verifikasi Finance dikerjakan di tahap migrasi (**Usulan**).
2. Apakah produksi (AL-26), kalkulator biaya (AL-28), dan pencairan/EDC (AL-32) memang tidak ikut go-live Maret? Jawaban Bapak akan kami bawa ke tugas 1.3.1.

Jika ada yang perlu diperbaiki, silakan sampaikan ke System Analyst dengan format di atas. Terima kasih, Pak.

> **Usulan:** pembagian modul per divisi dan alur review ini disusun System Analyst dan bisa disesuaikan PM.
