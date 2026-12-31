# Platform: audit, bahasa, dan akses dukungan (M0): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Membuka NIK pemasok perorangan dicatat di jejak audit, dan hanya untuk pemegang haknya. Diputuskan pengguna sebagai pegangan sementara; nama hak aksesnya **Usulan** | 31 Des 2026 | DOC-25 K91 |
| Membuka NIK dan berkas PPJB pembeli unit dicatat di jejak audit, dan hanya untuk pemegang haknya. Nama hak aksesnya **Usulan** | 28 Des 2026 | DOC-25 K53 |
| Sistem tersedia dalam bahasa Inggris dan Indonesia. Setiap orang memilih bahasanya sendiri. Nama resmi menu dan layar memakai bahasa Inggris | 8 Des 2026 | BREQ-025, FD-42 |
| Sesi dukungan paling lama 4 jam. Security boleh meninjaunya | 7 Des 2026 | CFG-O01, FD-20 |

## Perlu dijawab

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Berapa lama jejak audit dan lampiran harus disimpan, dan adakah kewajiban menghapus atau menyerahkan data? (Q-014) | Sementara semua disimpan dan tidak ada yang dihapus. Biaya penyimpanan terus naik, dan kesesuaian dengan aturan hukum belum dipastikan | Legal, Finance, Security |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Persetujuan akses dukungan saat Tenant Administrator tidak bisa dihubungi (CFG-O04) | Menunggu Tenant Administrator kembali |
| Perubahan oleh tim dukungan | Tidak boleh mengubah user dan hak akses. Perubahan lain hanya dengan izin baca-tulis, dan semuanya tercatat |
| Data yang disamarkan di jejak audit | Nomor rekening, NPWP, dan NIK. Tenant Administrator tidak melihat nilai jurnal |
| Treasury Grup (dipegang Finance HO) melihat jejak audit | Boleh |
| Pemberitahuan akses dukungan (GAP-05) | Hanya di aplikasi, belum lewat email |
| Nama data dalam dua bahasa (FR-064) | Nama tampil apa adanya di kedua bahasa |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Jadwal pembangunan layar jejak audit dan akses dukungan | Pencatatannya dibangun sejak awal, jadi tidak ada riwayat yang hilang. Layar untuk membacanya menyusul |
| Cara tim dukungan mengajukan dan memulai sesi | Sampai jadi, belum ada cara resmi bagi tim dukungan untuk masuk ke data perusahaan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/platform/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.A dan §2.O, [DOC-02](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6.9 dan §13, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5, dan [DOC-12](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Panduan-Engineering_DOC-12.md) §11.
