# Panduan review: sisi teknis

Untuk developer dan reviewer tim IT. Panduan untuk Finance, Accounting, dan divisi lain ada di [branch bisnis](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/PANDUAN-REVIEW.md).

## Yang perlu diketahui dulu

- Review dilakukan **per modul**, bukan lewat tab *Files changed*. Hampir semua file masih baru, jadi tampilan itu tidak membantu.
- Yang direview adalah tiga file di folder modul. Dokumen di `acuan/` adalah sumbernya, buka hanya bila perlu.
- Pertanyaan bisnis tidak dijawab di sini. Catat saja, nanti diteruskan ke divisi yang bersangkutan.

## Langkah

1. Pilih modul di tabel **Status modul** pada [README](README.md#status-modul). Dahulukan M0 dan M1, karena modul lain bergantung padanya.
2. Baca `spec.md`, lalu `data.md`, lalu `terbuka.md`. Periksa dengan daftar di bawah.
3. Catat temuan dengan format di bagian [Cara mencatat temuan](#cara-mencatat-temuan).
4. Beri hasil untuk modul itu: **Setuju**, **Setuju dengan catatan**, atau **Perlu perbaikan**.

## Yang diperiksa

| File | Pertanyaan untuk reviewer |
|---|---|
| `spec.md` | Apakah bagian berstatus **Siap dibangun** bisa dikerjakan tanpa bertanya lagi? |
| | Apakah tiap kebutuhan P0 punya kriteria uji yang bisa dijadikan tes? |
| | Apakah layar, hak akses, dan pesan kesalahannya cukup jelas? |
| `data.md` | Apakah tabel dan kolomnya cukup untuk menjalankan `spec.md`? |
| | Apakah constraint wajibnya bisa diterapkan di PostgreSQL? |
| `terbuka.md` | Apakah default sementaranya aman dipakai sampai ada jawaban? |
| | Adakah hal yang menahan pekerjaan Anda tetapi belum tercatat? |

Untuk [keputusan arsitektur](keputusan/README.md), dahulukan dua yang terbaru: [ADR-008 login di aplikasi](keputusan/ADR-008_Login-dan-IAM.md) dan [ADR-009 stack Go](keputusan/ADR-009_Stack-Go.md). Periksa juga usulan yang sudah dipakai tetapi masih terbuka untuk koreksi (DOC-25 K98), terutama bentuk tabel di `data.md`. Koreksinya perlu masuk sebelum desain dikunci 15 Januari 2027.

## Cara mencatat temuan

Buat satu Issue per modul dengan judul `Review: <nama modul>`, lalu isi tabel seperti contoh di bawah. Jangan menulis data pribadi, nomor rekening, atau harga vendor di Issue.

Contoh pengisian (temuannya hanya contoh):

| File dan kode | Temuan | Usulan perbaikan | Jenis |
|---|---|---|---|
| `pembelian/spec.md`, FR-PU-008 | Ukuran foto maksimal belum disebut | Tambahkan batas ukuran | Kurang |

Jenis temuan: **Salah**, **Kurang**, **Bertentangan**, atau **Pertanyaan**. Selalu tulis kodenya (`FR-…`, `AC-…`, nomor di `terbuka.md`), supaya bisa dicari di semua dokumen.

## Setelah review

1. System Analyst memperbaiki dokumen sumber dulu, lalu file modulnya.
2. Issue ditutup dengan tautan ke commit perbaikannya.
3. Reviewer cukup memeriksa perubahan itu, tidak mengulang seluruh modul.

Penggabungan ke `main` lewat pull request dan disetujui PM (`@isnaenihidayat`), sesuai aturan repo.

> **Usulan:** alur review ini disusun System Analyst dan bisa disesuaikan PM.
