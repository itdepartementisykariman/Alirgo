# Rekening bank dan rekonsiliasi (M11): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Satu rekening hanya milik satu PT. PT boleh punya beberapa rekening | Setiap PT adalah badan hukum dengan pembukuan dan pajak sendiri | DOC-25 A5, CFG-D08 |
| Setiap rekening punya satu akun sendiri di pembukuan, dengan kode 1112 diikuti nomor urut, misalnya 1112.01 | Saldo tiap rekening bisa langsung dicocokkan dengan bank | CFG-D02, CFG-D08 |
| Setiap transaksi bank wajib menyebut rekening dan project | Saldo rekening selalu bisa dirinci per project | BR-022, R-25.1 |
| Pemindahan dana antar-project di rekening yang sama tetap dicatat, walau tidak ada mutasi di bank | Terlihat project mana yang memakai uang project lain | R-25.2 |
| Sistem memberi peringatan bila saldo sebuah project menipis atau minus. Transaksinya tetap bisa jalan, kecuali Finance Controller menyalakan larangannya | Pembayaran mendesak tidak terhenti, tetapi kekurangannya terlihat | R-25.3, R-25.4 |
| Pencocokan dan rekonsiliasi semua rekening dikerjakan Treasury Grup, bukan masing-masing PT. Di Isykariman Treasury Grup dipegang Finance HO; Finance BU dan Finance project tidak merekonsiliasi, tetapi menjelaskan dan melengkapi bukti mutasi yang belum cocok | Satu tim memeriksa semua rekening dengan cara yang sama. Pencatat pembayaran tidak memeriksa pekerjaannya sendiri, dan rekening yang dipakai beberapa project dilihat utuh | R-26.1, BR-021, DOC-25 K25 |
| Mutasi bank dengan nominal berbeda tidak pernah dicocokkan otomatis | Selisih tidak tersembunyi | R-29.3 |
| Isi rekening koran yang sama tidak bisa dimuat dua kali. Bila sebagian isinya sudah ada, baris lama dilewati dan baris baru dimuat. Baris yang mirip ditanyakan dulu | Mutasi mingguan dan koran bulanan bisa dimuat dua-duanya tanpa tercatat ganda | R-26.7–R-26.9, DOC-25 K58 |
| Saldo awal ditambah semua mutasi harus sama dengan saldo akhir di file. Bila tidak, file ditolak | File yang terpotong langsung ketahuan | R-26.10 |
| Bila ada tanggal yang terlewat, file tetap masuk, tetapi rekonsiliasinya belum bisa ditandatangani | Tidak ada mutasi yang hilang tanpa disadari | R-26.11 |
| Salah rekening dibetulkan dengan membatalkan seluruh file, dengan alasan, selama belum ada mutasinya yang dicocokkan | Data rekening lain tidak tercampur | R-26.12 |
| Satu mutasi boleh dicocokkan dengan beberapa jurnal, atau sebaliknya, bila totalnya sama persis | Satu transfer untuk dua unit tetap bisa dicocokkan | R-26.13, DOC-25 K59 |
| Rekonsiliasi tidak bisa ditandatangani bila masih ada mutasi yang belum ditindaklanjuti, belum punya project, atau masih ada selisih | Tanda tangan berarti semua angka sudah jelas | R-27.1, R-27.2 |
| Buku PT tidak bisa ditutup sebelum semua rekeningnya ditandatangani | Laporan bulanan memakai saldo bank yang sudah diperiksa | R-27.6 |
| Kepala BU dan Finance Project hanya melihat mutasi project yang dipegangnya. Mutasi lain disamarkan | Data keuangan project lain tidak terbuka | R-26.6, D-ORG-09 |
| Pengecualiannya saat memeriksa bukti bayar unit: Finance project melihat uang masuk yang belum dicatat. Semuanya bila rekening itu hanya dipakai project-nya, atau hanya yang nominalnya sama bila rekeningnya dipakai beberapa project | Bukti bayar bisa dicek ke bank tanpa menunggu Finance HO | R-26.6, DOC-25 K37 |
| Bukti bayar tetap bisa diterima walau rekening korannya belum dimuat. Tandanya "belum cocok bank" | Rekening koran sekarang datang sekitar sebulan sekali | DOC-25 K37 |
| Pengaturan yang melonggarkan pemeriksaan (CFG-P01, P02, P03, P05) diajukan Finance Administrator dan baru berlaku setelah disetujui Finance Controller | Satu orang tidak bisa mematikan pemisahan tugas | SOD-16, DOC-25 K93 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` (Treasury Grup menyiapkan draft, Finance PT memposting) / `PREPARE_POST` (Treasury Grup menyiapkan dan memposting) | `PREPARE` | Rekomendasi | Finance Controller grup |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Ya / Tidak | Tidak (SOD-08 aktif) | Ditetapkan 18 Des 2026 (DOC-25 K25) | Finance Controller grup |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Ya / Tidak | Tidak (SOD-09 aktif). Staf Finance HO menyiapkan, atasannya di Finance HO menandatangani | Ditetapkan 18 Des 2026 (DOC-25 K25) | Finance Controller grup |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Nominal (Rp); nilai grup + opsi nilai khusus per rekening | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Treasury Grup |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Ya / Tidak | Tidak (cukup peringatan) | Ditetapkan 1 Des 2026 | Finance Controller grup |
| CFG-Q03 | Rekening bank per PT dan project pemakainya | Daftar rekening per PT; setiap rekening memiliki satu akun GL `1112.nn` (CFG-D08); satu rekening boleh dipakai beberapa project yang ditugaskan ke PT tersebut | Isi template §3.10 | Rekomendasi | Treasury Grup |
| CFG-Q04 | Aturan pencocokan otomatis rekening koran | Kombinasi nominal, tanggal (± n hari), referensi bank, kode project | Nominal sama + tanggal ± 3 hari + referensi bila ada — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Treasury Grup |
| CFG-Q05 | Format impor rekening koran per bank | CSV per bank / MT940 / API | CSV per bank (D-ORG-09); MT940/API menyusul. Kolom tanggal, nominal, keterangan, referensi, dan saldo dipetakan per bank; bila saldo tidak ada, diisi saat impor (DOC-25 K58) | Rekomendasi | Treasury Grup + Solution Architect |
| CFG-Q06 | Project default per rekening dan dasar alokasi mutasi tanpa project | Project default / pro-rata saldo project | Project default bila rekening dipakai satu project; pro-rata saldo untuk rekening bersama | Rekomendasi | Treasury Grup |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-08 | Pembuat draft jurnal dari baris rekening koran tidak dapat memposting jurnal yang sama. Aktif bila CFG-P02 = Tidak. |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
