# Struktur organisasi dan PT baru (M9): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Unit Bisnis sama dengan BU di struktur organisasi. Pengelompokan cabang per area menyusul setelah go-live | 17 Des 2026 | DOC-25 K14 |
| Finance mengubah parameter grup | 17 Des 2026 | DOC-25 K8 |
| Cabang adalah penanda wajib di setiap transaksi, bukan PT. Cabang menjadi PT hanya bila punya badan hukum sendiri | 16 Des 2026 | DOC-25 B4 |
| Penanda transaksi yang dipakai sementara: Cabang, Project, Cost Center, dan Unit Bisnis | 16 Des 2026 | DOC-25 A4 |
| NPWP memakai format 16 digit | 16 Des 2026 | DOC-25 A6 |
| Gym menjadi BU tersendiri | 12 Des 2026 | OQ-FIN-02 |
| DBO adalah peran, bukan tingkat dalam susunan organisasi. DBO memegang BU atau project tertentu | 8 Des 2026 | D-ORG-19 |
| Sub-project tetap dipakai. PT ditugaskan ke sub-project bila sub-projectnya sudah ada | 7 Des 2026 | OQ-IKG-02, OQ-IKG-11 |
| Susunan menjadi Organisasi, BU, project, dan sub-project, tanpa Sub BU | 5 Des 2026 | D-ORG-16 |
| Satu daftar akun dipakai semua PT | 3 Des 2026 | D-ORG-13 |
| PT adalah badan hukum, dan manajemen bebas memilih PT untuk tiap project | 1 Des 2026 | D-ORG-01, D-ORG-05 |
| Transaksi antar-PT diberi penanda sejak awal | 1 Des 2026 | D-ORG-08 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 8 | **Setuju dengan usulan ini?** Tiap PT punya project "Umum" untuk biaya bersama. Biayanya dibagi ke project memakai persentase yang diisi Finance dan bisa diubah tiap bulan. Contoh: sewa kantor HO dibagi ke tiga project (CFG-Q06, SOP-24, DOC-25 K18) | Rancangan memakai usulan ini. Pembagiannya dijurnal manual dulu | Finance Controller |

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Apa daftar resmi PT (nama legal, NPWP, status PKP) dan daftar cabang beserta kode dan areanya? (TA-13) | PT dan cabang belum bisa diisi. Nama PT di rancangan sekarang hanya contoh | Manajemen, Finance, Procurement |
| 3 | Apa daftar final BU, project, dan sub-project, PT mana bekerja di project mana, dan DBO siapa memegangnya? (CFG-Q01, CFG-Q02) | Susunan yang ada baru contoh. Transaksi belum bisa dicatat ke project yang benar, dan permintaan belum bisa diarahkan ke DBO-nya | Manajemen, Finance Controller |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Persetujuan PT baru dan perubahan susunan organisasi | Tertulis di luar sistem. Sistem mencatat siapa yang mengubah |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan: pembuatan PT baru memakai bagian yang dibangun belakangan, seperti rekening bank dan aturan persetujuan | Pada tahap awal, PT baru tersimpan sebagai draft dan dilengkapi manual |
| Cara menyimpan template PT grup | Menahan layar penyusunan template, bukan isinya. Isi template tetap bisa disiapkan Finance sekarang |
| Cara menyimpan riwayat project yang pindah BU lalu kembali | Tidak mengubah aturan. Laporan lama tetap memakai susunan lama |
| Isi template untuk PT baru: kebijakan, jenis voucher, format nomor, aturan persetujuan, dan daftar periksa tutup buku (CFG-Q07) | Sampai disusun, PT baru diisi satu per satu |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/organisasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.P dan §2.Q.
