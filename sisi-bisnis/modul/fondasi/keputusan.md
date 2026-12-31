# Fondasi (M1): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Login dua langkah wajib untuk role keuangan dan admin sejak go-live, dengan kode dari aplikasi autentikator di HP, bukan SMS. Bila fiturnya terlambat, dinyalakan per role. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K84, K98, TA-27 |
| Empat kebijakan PT (persetujuan bawaan, tanggal mundur, urutan tutup buku, batas selisih pelunasan) diajukan Finance Administrator dan berlaku setelah disetujui Finance Controller. Penunjukan Finance Controller sebagai penyetuju diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K93, K98, TA-60 |
| Pengganti DBO: satu orang per lokasi, dengan tanggal mulai dan berakhir. Hak DBO tetap tidak dicabut, dan pengajuan milik pengganti diputuskan DBO tetap | 31 Des 2026 | DOC-25 K87 |
| DBO Muda hanya melihat, dan menyetujui hanya saat ditunjuk sebagai pengganti DBO. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K98, TA-49, TA-54 |
| DBO punya role sendiri, yang hanya bisa diberikan untuk BU atau project. Role Finance Manager hanya untuk PT | 30 Des 2026 | DOC-25 K77 |
| Status PKP dan tanggal mulainya dicatat di data tiap PT | 29 Des 2026 | DOC-25 K68 |
| Menyetujui voucher sendiri selalu dilarang dan tidak bisa dinyalakan. Alur dan batas persetujuan diatur di satu layar tersendiri | 29 Des 2026 | DOC-25 K73 |
| Login dibuat di dalam aplikasi ini, tanpa sistem login terpisah | 20 Des 2026 | DOC-25 K51 |
| Data tiap grup perusahaan disimpan di database sendiri | 19 Des 2026 | DOC-25 K28 |
| Periode akuntansi bulanan, Januari–Desember. Pola lain tetap tersedia dan diatur Accounting sebelum tahun buku dibuka | 16 Des 2026 | DOC-25 A11 |
| Setiap PT punya satu akun default pendapatan dan satu akun default beban, diisi Accounting sesuai jenis usahanya | 16 Des 2026 | DOC-25 A2 |
| NPWP memakai format 16 digit sesuai standar DJP | 16 Des 2026 | DOC-25 A6 |
| Manager Accounting dan Kepala Gudang tidak boleh dipegang orang yang sama | 16 Des 2026 | CFG-J04 |
| Bila DBO mengajukan sendiri, langkah persetujuan DBO disetujui otomatis. Langkah persetujuan berikutnya tetap berjalan. Sejak 31 Des 2026 hanya untuk DBO tetap, bukan penggantinya (K87) | 11 Des 2026 | SOD-01, OQ-FIN-34 |
| Batas selisih pembulatan otomatis: 1 satuan terkecil × jumlah baris | 7 Des 2026 | CFG-A05 |
| Tanggal mundur boleh selama periode terbuka, dengan peringatan | 7 Des 2026 | CFG-B08 |
| Akses user ditinjau setiap kuartal | 7 Des 2026 | CFG-J05 |

## Perlu dijawab

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 4 | Siapa memegang role apa, di PT mana? (CFG-J03) | User belum bisa dibuatkan akses | Tenant Administrator dengan kepala tiap divisi |
| 5 | Siapa pengganti DBO di tiap lokasi? (TA-54) | Saat DBO berhalangan, pengajuan di lokasinya menunggu | DBO |
| 6 | Status PKP tiap PT dan tanggal mulainya (TA-13, TA-59) | PT dianggap belum PKP, sehingga PPN keluarannya tidak dicatat | Finance Controller |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Workshop COA, 20 dan 27 Januari 2027: [Akun dan dimensi](../akun-dimensi/keputusan.md#perlu-dijawab) nomor 1
- Daftar resmi PT: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 1

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Cost Center untuk selisih pembulatan | Selalu wajib diisi |
| Menonaktifkan PT | Tombolnya tidak dibuat dulu |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Cara karyawan baru mendapat akun, dan cara mengganti sandi yang lupa: undangan lewat email atau dibuat admin | Menentukan langkah pertama karyawan baru. Aturan role dan hak aksesnya tidak berubah |
| Urutan pembangunan akun default dan rekening bank | PT baru bisa diaktifkan penuh setelah bagian itu jadi |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/fondasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
