# Laporan dan dashboard (M5, M10): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Tidak ada jabatan atau role CFO. Laporan tingkat grup dan tanda tangan rekonsiliasi bank dipegang Treasury / Finance Grup (pengganti role ini masih usulan) | 17 Des 2026 | DOC-14 §3.69 |
| Umur piutang dikelompokkan: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari. Kelompoknya bisa diubah | 16 Des 2026 | DOC-25 B9 |
| Cabang dicatat di setiap baris transaksi, sehingga laporan per cabang bisa disusun. Susunan dimensinya masih standar sementara | 16 Des 2026 | DOC-25 A4, B4 |
| Laba Rugi dan Neraca disusun mengikuti urutan daftar akun. Susunan buatan sendiri menyusul di tahap berikutnya | 7 Des 2026 | FDD-08 |
| Ekspor ke Excel dan CSV. File hanya bisa diunduh pemintanya dan berlaku 7 hari | 7 Des 2026 | FDD-09 |
| Laporan yang butuh lebih dari 30 detik dikirim sebagai file | 7 Des 2026 | CFG-L04 |
| PT bisa dipakai sebagai filter di semua laporan berjenjang, tanpa diisi pengguna | 7 Des 2026 | D-ORG-17 |
| Tidak ada subtotal untuk kelompok bekas Sub BU | 7 Des 2026 | OQ-IKG-10 |
| Peringatan muncul bila saldo satu project di rekening bersama di bawah Rp 100.000.000 | 7 Des 2026 | CFG-P04 |
| Angka di dashboard dibandingkan dengan periode sebelumnya. Ekspor dashboard ke Excel dulu | 2 Des 2026 | D-ORG-11 |
| Tahap pertama tanpa eliminasi transaksi antar-PT. Laporan gabungan diberi label laporan manajemen | 1 Des 2026 | D-ORG-04 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 2 | Apakah laporan arus kas dan perkiraan kas harus ada saat go-live? Sekarang baru usulan (BREQ-028) | Tidak dibangun. Arus kas tetap disusun di Excel | Finance, Accounting, Manajemen |
| 9 | Setelah go-live, apakah grup perlu laporan konsolidasi resmi, atau cukup laporan manajemen? (OQ-FIN-21) | Pendapatan dan beban antar-PT tetap terhitung dua kali di laporan gabungan | Manajemen |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Cabang, area, dan hubungan Unit Bisnis dengan BU: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 2
- Laba tahun lalu yang belum dipindahkan ke laba ditahan: [Tutup buku](../tutup-buku/keputusan.md#perlu-dijawab) nomor 5

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Kepala BU dan Finance Project membuka isi voucher | Boleh melihat tanpa bisa mengubah. Baris milik project lain disembunyikan |
| Pembanding angka Januari sampai bulan ini | Rentang tepat sebelumnya |
| Data lama project yang pindah BU | Kepala BU lama melihat data sampai tanggal pindah, Kepala BU baru melihat data sesudahnya |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan | Dashboard muncul bertahap. Bagian rekonsiliasi bank dan peringatan saldo project baru terisi setelah modul bank jadi. Analisis per dimensi menyusul setelah modul dimensi |
| Cara menyimpan hak akses di file ekspor | Tidak mengubah isi laporan. File tetap hanya berisi data yang boleh dilihat pemintanya |
| Keterlambatan data di laporan besar | Transaksi yang baru diposting mungkin belum langsung terlihat. Layar selalu menampilkan waktu datanya |
| Tempat laporan penjualan, pembelian, persetujuan, serta umur piutang dan utang (GAP-11) | Laporannya menyusul setelah letaknya ditetapkan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/laporan/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §2 dan §12, [DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-15](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Analisis-Dashboard-Grup_DOC-15.md), dan [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) untuk arus kas.
