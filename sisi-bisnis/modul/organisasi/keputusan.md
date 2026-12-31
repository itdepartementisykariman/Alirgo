# Struktur organisasi dan PT baru (M9): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Perubahan parameter grup yang melonggarkan pemeriksaan diajukan Finance Administrator dan berlaku setelah disetujui Finance Controller. Penunjukan Finance Controller sebagai penyetuju diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K93, K98, TA-60 |
| DBO Muda hanya melihat, dan menyetujui hanya saat ditunjuk sebagai pengganti DBO. Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K98, TA-49 |
| Saat DBO berhalangan, satu pengganti per lokasi diberi haknya dengan tanggal mulai dan berakhir | 31 Des 2026 | DOC-25 K87 |
| DBO punya role sendiri, yang hanya bisa diberikan untuk BU atau project. Satu baris hak untuk tiap BU atau project yang dipegang | 30 Des 2026 | DOC-25 K77, D-ORG-19 |
| Tarif PPN diisi di tab Tarif pajak, bukan di layar parameter grup, dan disetujui Finance Controller | 30 Des 2026 | DOC-25 K75 |
| Data PT mencatat status PKP dan tanggal mulainya. PPN keluaran hanya dicatat bila PT sudah PKP pada tanggal transaksi | 29 Des 2026 | DOC-25 K68 |
| Finance proyek properti memeriksa bukti bayar dan PPJB hanya untuk project yang dipegangnya. Satu orang boleh memegang beberapa project | 27 Des 2026 | DOC-25 K37 |
| Persetujuan di unit bisnis memakai tiga tingkat: DBO, Supervisor lokasi, dan Staf. Unit yang butuh lebih banyak tingkat menambah langkah | 26 Des 2026 | DOC-25 K32 |
| Cabang adalah sub-project di bawah project di struktur organisasi, bukan penanda transaksi dan bukan daftar tersendiri. Contoh: BU Gym → Project Gym Reguler → Cabang 1 dan Cabang 2. Hanya project yang punya cabang yang memakainya. PT, laporan berjenjang, dan pembatasan akses mengikuti project induknya. Cabang menjadi PT hanya bila punya badan hukum sendiri. Di layar, sub-project dapat diberi label "Cabang" (**Usulan**) | 18 Des 2026 | DOC-25 K27 (menggantikan B4) |
| Penanda transaksi standar tinggal Project (wajib) dan Cost Center. Unit Bisnis dan Cabang dibaca dari posisi project di struktur organisasi | 18 Des 2026 | DOC-25 K27 (menggantikan A4) |
| Staf Finance yang memegang BU atau project tertentu hanya bisa membuat, mengubah, dan melihat transaksi yang semua barisnya untuk project yang dipegangnya. Contoh: PT A memegang Griya 1 dan Griya 2; Finance Griya 1 hanya bisa membuat voucher dan pembayaran untuk Griya 1. Finance HO tetap bisa bertransaksi untuk semua project PT-nya. Rincian penerapannya masih **Usulan**, menunggu persetujuan Finance | 18 Des 2026 | DOC-25 K26, CFG-P08 |
| Treasury Grup dipegang Finance HO: unggah rekening koran, pencocokan, jurnal dari rekening koran, serta rekonsiliasi dan tanda tangannya untuk semua rekening semua PT. Staf Finance HO menyiapkan, atasannya di Finance HO menandatangani. Finance BU dan Finance project tidak merekonsiliasi; mereka menjelaskan dan melengkapi bukti mutasi yang belum cocok | 18 Des 2026 | DOC-25 K25 |
| Tiap PT punya project "Umum" untuk biaya bersama. Biayanya dibagi ke project memakai persentase yang diisi Finance. Totalnya harus 100%, dan perubahan punya tanggal mulai berlaku sehingga bulan lalu tidak berubah. Contoh: sewa kantor HO dibagi ke tiga project 50%, 30%, dan 20% | 17 Des 2026 | DOC-25 K18, SOP-24 |
| Unit Bisnis sama dengan BU di struktur organisasi. Pengelompokan cabang per area menyusul setelah go-live | 17 Des 2026 | DOC-25 K14 |
| Finance mengubah parameter grup. Sejak 31 Des 2026, yang melonggarkan pemeriksaan perlu persetujuan Finance Controller (K93) | 17 Des 2026 | DOC-25 K8 |
| NPWP memakai format 16 digit | 16 Des 2026 | DOC-25 A6 |
| Gym menjadi BU tersendiri | 12 Des 2026 | OQ-FIN-02 |
| DBO adalah peran, bukan tingkat dalam susunan organisasi. DBO memegang BU atau project tertentu | 8 Des 2026 | D-ORG-19 |
| Sub-project tetap dipakai. PT ditugaskan ke sub-project bila sub-projectnya sudah ada | 7 Des 2026 | OQ-IKG-02, OQ-IKG-11 |
| Susunan menjadi Organisasi, BU, project, dan sub-project, tanpa Sub BU | 5 Des 2026 | D-ORG-16 |
| Satu daftar akun dipakai semua PT | 3 Des 2026 | D-ORG-13 |
| PT adalah badan hukum, dan manajemen bebas memilih PT untuk tiap project | 1 Des 2026 | D-ORG-01, D-ORG-05 |
| Transaksi antar-PT diberi penanda sejak awal | 1 Des 2026 | D-ORG-08 |

## Perlu dijawab

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Apa daftar resmi PT (nama legal, NPWP, status PKP, dan PT induk bila ada) dan daftar cabang per project? Cabang dimasukkan sebagai sub-project di struktur organisasi (TA-13, DOC-25 K27). Status PKP dan tanggal mulainya dikumpulkan sampai 19 Februari 2027 (TA-59) | PT belum bisa diisi, dan cabang belum bisa dimuat sebagai sub-project. Nama PT di rancangan sekarang hanya contoh | Manajemen, Finance, Procurement |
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
| Tempat label "Cabang" untuk sub-project di layar struktur organisasi (DOC-25 K27, **Usulan**) | Tidak mengubah aturan. Sampai ada, cabang tampil dengan label sub-project |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/organisasi/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.P dan §2.Q.
