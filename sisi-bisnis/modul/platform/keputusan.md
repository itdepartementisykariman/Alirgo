# Platform: audit, bahasa, dan akses dukungan (M0): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Sistem tersedia dalam bahasa Inggris dan Indonesia. Setiap orang memilih bahasanya sendiri. Nama resmi menu dan layar memakai bahasa Inggris | 8 Des 2026 | BREQ-025, FD-42 |
| Sesi dukungan paling lama 4 jam. Security boleh meninjaunya | 7 Des 2026 | CFG-O01, FD-20 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Berapa lama jejak audit dan lampiran harus disimpan, dan adakah kewajiban menghapus atau menyerahkan data? (Q-014) | Sementara semua disimpan dan tidak ada yang dihapus. Biaya penyimpanan terus naik, dan kesesuaian dengan aturan hukum belum dipastikan | Legal, Finance, Security |
| 2 | Siapa yang boleh menyetujui akses dukungan bila Tenant Administrator tidak bisa dihubungi? (CFG-O04) | Bantuan teknis menunggu sampai Tenant Administrator kembali, termasuk saat tutup buku | Sponsor bisnis |
| 3 | Bolehkah tim dukungan mengubah pengaturan, misalnya daftar akun atau nomor voucher, saat diberi izin baca-tulis? Aturan yang ada hanya melarang tindakan pada jurnal dan periode | Sementara tidak boleh mengubah user dan hak akses. Perubahan lain boleh bila izin baca-tulis diberikan, dan semuanya tercatat | Security, Finance Controller |
| 4 | Data apa yang harus disamarkan di jejak audit, dan bolehkah Tenant Administrator melihat nilai jurnal di sana? | Sementara nomor rekening, NPWP, dan NIK disamarkan, dan Tenant Administrator tidak melihat nilai jurnal | Finance Controller, Security |
| 5 | Apakah Treasury Grup perlu melihat jejak audit? Dokumen yang ada berbeda | Sementara boleh | Finance Controller |
| 6 | Apakah permintaan akses dukungan juga dikirim lewat email? (GAP-05) | Sementara hanya muncul di aplikasi, jadi permintaan bisa terlambat terlihat | Product Owner, IT |
| 7 | Data mana yang perlu punya nama dalam dua bahasa, misalnya akun, barang, dan satuan? (FR-064) | Nama tampil apa adanya di kedua bahasa. Tidak menahan go-live | Finance |
| 8 | Apakah nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) disetujui, terutama bahasa Indonesia sebagai bahasa awal? | Sistem memakai nilai rekomendasi. Semuanya bisa diubah kemudian | Tenant Administrator, Product Owner, Finance Controller |

Nomor 3 sampai 5 ditemukan saat menyusun modul ini. Nomor lainnya sudah tercatat terbuka di dokumen teknis. Semuanya belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Jadwal pembangunan layar jejak audit dan akses dukungan | Pencatatannya dibangun sejak awal, jadi tidak ada riwayat yang hilang. Layar untuk membacanya menyusul |
| Cara tim dukungan mengajukan dan memulai sesi | Sampai jadi, belum ada cara resmi bagi tim dukungan untuk masuk ke data perusahaan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/platform/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.A dan §2.O, [DOC-02](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6.9 dan §13, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5, dan [DOC-12](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Panduan-Engineering_DOC-12.md) §11.
