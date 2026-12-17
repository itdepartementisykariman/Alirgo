# Fondasi (M1): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Periode akuntansi bulanan, Januari–Desember. Pola lain tetap tersedia dan diatur Accounting sebelum tahun buku dibuka | 16 Des 2026 | DOC-25 A11 |
| Setiap PT punya satu akun default pendapatan dan satu akun default beban, diisi Accounting sesuai jenis usahanya | 16 Des 2026 | DOC-25 A2 |
| NPWP memakai format 16 digit sesuai standar DJP | 16 Des 2026 | DOC-25 A6 |
| Manager Accounting dan Kepala Gudang tidak boleh dipegang orang yang sama | 16 Des 2026 | CFG-J04 |
| Bila DBO mengajukan sendiri, langkah persetujuan DBO disetujui otomatis. Langkah persetujuan berikutnya tetap berjalan | 11 Des 2026 | SOD-01, OQ-FIN-34 |
| Batas selisih pembulatan otomatis: 1 satuan terkecil × jumlah baris | 7 Des 2026 | CFG-A05 |
| Tanggal mundur boleh selama periode terbuka, dengan peringatan | 7 Des 2026 | CFG-B08 |
| Akses user ditinjau setiap kuartal | 7 Des 2026 | CFG-J05 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Kapan workshop COA, dan siapa yang menyetujui daftar akun final? (TA-01) | Akun default dan akun selisih pembulatan masih kode usulan, jadi PT belum bisa diaktifkan dengan akun yang pasti | Finance, Accounting |
| 2 | Apa daftar resmi PT: nama legal, NPWP, dan status PKP? (TA-13) | Data PT belum bisa diisi | Manajemen, Finance |
| 3 | Apakah semua nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui? Dahulukan yang bertanda 🔒 | Sistem memakai nilai rekomendasi. Yang bertanda 🔒 sulit atau tidak bisa diubah setelah ada transaksi | Finance Controller |
| 4 | Siapa memegang role apa, di PT mana? (CFG-J03) | User belum bisa dibuatkan akses | Tenant Administrator dengan kepala tiap divisi |
| 5 | Apakah Cost Center untuk selisih pembulatan selalu wajib diisi, atau hanya bila akunnya mewajibkan? Dokumen yang ada berbeda | Sementara dianggap selalu wajib | Finance Controller |
| 6 | Siapa yang boleh menonaktifkan PT, kapan, dan apakah bisa diaktifkan lagi? | Tombol nonaktifkan PT tidak dibuat dulu | Finance Controller, Manajemen |
| 7 | Apakah tahun buku perlu ditutup tersendiri, atau cukup menutup 12 periodenya? | Sementara cukup status per periode | Finance Controller |

Nomor 5 sampai 7 ditemukan saat menyusun modul ini dan belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Cara memisahkan data antar-grup perusahaan di database | Menahan mulai pembangunan. Tidak mengubah alur atau aturan di modul ini |
| Sistem login yang dipakai | Menentukan cara karyawan baru mendapat akun |
| Urutan pembangunan akun default dan rekening bank | PT baru bisa diaktifkan penuh setelah bagian itu jadi |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/fondasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../03-hasil-meeting/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) §5 dan §7, [DOC-10](../../04-aturan-konfigurasi/DOC-10_CFG_Configuration-Workbook.md) §2.
