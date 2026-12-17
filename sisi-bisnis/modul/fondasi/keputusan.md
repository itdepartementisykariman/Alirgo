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

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 4 | Siapa memegang role apa, di PT mana? (CFG-J03) | User belum bisa dibuatkan akses | Tenant Administrator dengan kepala tiap divisi |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Workshop COA: [Akun dan dimensi](../akun-dimensi/keputusan.md#perlu-dijawab) nomor 1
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
| Cara memisahkan data antar-grup perusahaan di database | Menahan mulai pembangunan. Tidak mengubah alur atau aturan di modul ini |
| Sistem login yang dipakai | Menentukan cara karyawan baru mendapat akun |
| Urutan pembangunan akun default dan rekening bank | PT baru bisa diaktifkan penuh setelah bagian itu jadi |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/fondasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
