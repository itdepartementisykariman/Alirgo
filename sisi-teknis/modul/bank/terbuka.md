# Terbuka: Rekening bank dan rekonsiliasi (M11)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/bank/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **Seperti apa file CSV rekening koran dari tiap bank?** Belum ada satu contoh file pun (CFG-Q05, GAP-09, DOC-12 §11.2) | Pembaca file CSV | M11 | Treasury Grup + Engineering |
| 2 | **Apakah bank menyediakan virtual account per project, atau cukup kode di berita transfer?** (R-BANK-05, DOC-12 §11.2). Kode referensi project juga belum punya kolom di DOC-06 | Pengenalan project otomatis dari mutasi masuk (R-25.5) | M11 | Treasury Grup + Engineering |
| 3 | **Model kas kecil per cabang:** imprest atau bukan, plafon, dan sub-akun per cabang (TA-18, HD-11, di-hold 16 Des 2026) | Hanya kas kecil. Belum ada entitas dan layarnya | M11 | Finance |

## 2. Ketergantungan antar-milestone

**4. Rekening bank dibutuhkan sebelum M11.**

| Yang memakai `BANK_ACCOUNT` | Milestone |
|---|---|
| Baris jurnal akun bank (R-08.7, DR-023) | M3 |
| `DEFAULT_BANK` dan langkah 4 wizard PT baru (DR-028, FD-23) | M9 |
| Akun per Mode of Payment | M12 |

Peringatan dan blokir saldo project (R-25.3, R-25.4) juga berjalan di proses posting yang dibangun di M3.

**Saran:** buat tabel `BANK_ACCOUNT` dan SCR-30 tanpa rekening koran di M9, sama dengan [Fondasi butir 5](../fondasi/terbuka.md#2-ketergantungan-antar-milestone). **Default sementara:** M3 memakai rekening dari data seed. Posting menyediakan satu titik sambungan untuk pemeriksaan saldo project, yang diisi di M11.

**5. Pencocokan otomatis dan syarat tutup buku tersebar di modul lain.**

| Hal | Tertulis di | Dibutuhkan di |
|---|---|---|
| Aturan pencocokan otomatis FR-055 (R-29.3, R-29.4) | [laporan](../laporan/spec.md), FD-29, M10 | SCR-31, M11 |
| CL-07 (menahan tutup buku) dan CL-08 | [tutup-buku](../tutup-buku/spec.md), M7 | Status `SIGNED` dan saldo project dari M11 |

Diagram DOC-12 §9 tidak punya panah dari M11 ke M7 atau dari M11 ke M10. **Saran:** mesin pencocokan dibangun di M11, M10 hanya menampilkan hasilnya. **Default sementara:** sebelum M11 selesai, CL-07 dimatikan di template checklist dan tidak dianggap lulus, sama dengan [tutup-buku butir 4](../tutup-buku/terbuka.md#2-ketergantungan-antar-milestone).

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 6 | Nomor rekening unik di mana | DOC-09 FD-25: unik per Company | DOC-06 §5.11: unik per bank. DOC-25 A5 (16 Des 2026): 1 rekening = 1 PT | Unik per bank dan nomor rekening untuk seluruh grup |
| 7 | Pemegang hak | DOC-09 §3.3, DOC-22 §E.4: `bank_account.manage` di `FIN_ADMIN`, `bank.internal_transfer` di `ACCOUNTANT` | DOC-10 §2.J: keduanya di `GROUP_TREASURY`, dan `bank_account.manage` juga di `FIN_ADMIN`. DOC-11 SOP-22: `GROUP_TREASURY`. DOC-07 SWL-15: pemindahan dana diajukan Finance PT | Ikut DOC-09 §3.3 lewat seed yang mudah diubah. Masih terbuka di DOC-22 F-09 dan DOC-09 GAP-12 |
| 8 | Penanda tangan rekonsiliasi | DOC-09 FD-27, DOC-06 §5.11: satu tanda tangan oleh `GROUP_TREASURY` | DOC-17 §4.3 dan §6: dua tingkat, Treasury dan CFO. [Kartu Treasury](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/alur-proses/Kartu-Alur-Treasury-Kas-Bank.html): `GROUP_TREASURY` atau `CONTROLLER` | Satu tanda tangan oleh `GROUP_TREASURY` yang bukan penyiap. Tabelnya hanya punya satu kolom `signed_by` |
| 9 | Penyusun jurnal biaya dan bunga bank | DOC-09 R-26.1–R-26.3, DOC-11 SOP-21: `GROUP_TREASURY` menyusun draft, Finance PT memposting | [Kartu Treasury](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/alur-proses/Kartu-Alur-Treasury-Kas-Bank.html): `ACCOUNTANT` yang membuat jurnalnya | Ikut DOC-09 |
| 10 | Project pemakai rekening | DOC-09 FD-25, DOC-10 §3.10, AC-045b: tiap rekening punya daftar project sendiri | DOC-06 §5.11, DR-023: semua project yang ditugaskan ke PT pemilik. Tidak ada tabel rekening–project | Tambah tabel penghubung rekening dan project. Isi awalnya semua project PT itu. Minta System Analyst memperbarui ERD |
| 11 | Kunci pencocokan otomatis | CFG-Q04 (7 Des 2026): nominal sama, ± 3 hari, referensi bila ada. R-29.3 dan AC-055a: tanpa referensi | AC-046a: referensi ikut dicocokkan. DOC-11 SOP-21: ditambah kode project | Nominal, rekening, dan ± 3 hari wajib sama. Referensi dan kode project hanya untuk memilih di antara beberapa kandidat. Bila tetap lebih dari satu, biarkan `UNMATCHED` dan tampilkan kandidatnya |
| 12 | Satu jurnal untuk beberapa mutasi | R-26.5: satu baris jurnal hanya satu kali dicocokkan | R-29.4, AC-055c, DOC-06 §5.11: boleh N:1 bila total kedua sisi sama | Boleh N:1 dalam satu kali konfirmasi. Setelah itu baris jurnalnya tidak bisa dicocokkan lagi |
| 13 | Rumus rekonsiliasi | DOC-11 SOP-21 langkah 5: saldo buku + item dalam perjalanan − mutasi belum dicatat | DOC-09 R-27.1: saldo buku ± item rekonsiliasi. DOC-06: nominal masuk positif, keluar negatif | Saldo buku − `outstanding_book` + `outstanding_bank` = saldo rekening koran, dengan nominal bertanda |
| 14 | Penerimaan yang belum dikenali | DOC-11 SOP-36 (draft): tidak ada akun penampung, biarkan `UNMATCHED` | DOC-25 §5.2, TA-02 (16 Des 2026): akun penampung 2170 disetujui, kodenya masih usulan. Batas waktunya terbuka (OQ-FIN-32) | Sediakan jurnal ke 2170. Project yang dipakai mengikuti project default rekening; bila kosong, pengguna wajib memilih |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 15 | Akun `1112.nn` (DOC-25 A1):<br>• Nomor urutnya per PT atau untuk seluruh grup? COA sama di semua PT, dan `.nn` hanya sampai 99<br>• Siapa yang membuat akun saat rekening baru didaftarkan<br>• R-04.7 masih menulis induknya 1110, sedangkan DOC-25 A1 (16 Des 2026) menulis 1112 | Induk 1112. Nomor urut per PT. Akun dipilih dari COA, tidak dibuat otomatis |
| 16 | Jurnal dari baris rekening koran:<br>• `GROUP_TREASURY` boleh membuat dan memposting, tetapi tidak punya `voucher.submit`<br>• Apakah `PREPARE_POST` melewati approval FD-09<br>• Status baris selama jurnalnya masih draft, dan bila draftnya ditolak | Treasury boleh submit khusus jurnal ini. Approval tetap berjalan. Baris tetap `UNMATCHED` sampai jurnalnya `POSTED` |
| 17 | Penolakan impor ganda (R-26.7): tidak ada kolom hash di `BANK_STATEMENT`, "baris duplikat" belum didefinisikan, dan belum ada kode pesannya. Dua transaksi sah bernominal sama di hari yang sama bisa ikut tertolak | Simpan hash file. Periode yang tumpang tindih hanya diberi peringatan, baris tidak ditolak otomatis. Minta kode pesan ke System Analyst |
| 18 | Reversal voucher yang baris banknya sudah `MATCHED`, atau sudah masuk rekonsiliasi `SIGNED` | Tolak reversal sampai pencocokan dibatalkan. Bila sudah `SIGNED`, rekonsiliasinya dibuka dulu |
| 19 | Rekening bank di impor saldo awal (FD-13):<br>• Transfer atau cek yang belum cair saat go-live tidak disebut, jadi rekonsiliasi pertama tidak punya rinciannya<br>• Template impornya tidak punya kolom rekening, padahal DR-023 mewajibkannya | Tiap item yang belum cair ditulis di baris tersendiri, dengan keterangan. Rekening dibaca dari akun `1112.nn`, karena satu akun hanya untuk satu rekening |
| 20 | SCR-30 belum memuat format rekening koran (wajib di DOC-10 §3.10), kode bank, cabang bank, dan nama pemilik (usulan di DOC-06). Syarat menonaktifkan rekening juga belum ada | Tampilkan keempatnya. Tolak nonaktif bila saldo buku belum nol atau masih ada baris `UNMATCHED` |
| 21 | Persetujuan pemindahan dana antar-project (SOP-22, **Perlu konfirmasi**) dan tipe voucher yang dipakai | Voucher biasa tipe `JOURNAL` dengan `is_internal_transfer = true`, mengikuti aturan approval PT |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Format CSV per bank sebagai konfigurasi pemetaan kolom, atau satu pembaca di kode untuk tiap bank | M11, setelah contoh file terkumpul | CFG-Q05, DOC-10 §7.2 no. 25 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
