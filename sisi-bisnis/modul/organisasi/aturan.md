# Struktur organisasi dan PT baru (M9): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Susunannya Organisasi, BU, project, lalu sub-project. Tidak ada tingkat Sub BU; nama kelompoknya ditulis di depan nama project | Susunan sederhana dan laporan mudah dijumlahkan | D-ORG-16, R-22.7 |
| Satu project hanya punya satu induk pada satu tanggal | Angka project tidak terhitung dua kali | R-22.9 |
| Satu PT boleh bekerja di banyak project, juga lintas BU. Jumlah PT per project bebas | Manajemen bebas memilih PT untuk tiap project | R-22.1, D-ORG-05 |
| PT hanya bisa mencatat transaksi untuk project yang ditugaskan kepadanya pada tanggal itu | Biaya dan pendapatan tidak masuk ke project yang salah | R-22.2, BR-018 |
| Penugasan yang sudah dipakai transaksi tidak bisa dihapus, hanya diakhiri | Transaksi lama tetap punya dasar | R-22.3 |
| Bila project pindah BU, laporan lama tetap memakai susunan lama. Susunan baru berlaku sejak tanggal pindah | Laporan yang sudah dibagikan tidak berubah | R-22.4 |
| PT baru disalin dari template grup. Perbedaan dari template ditandai dan tercatat | Semua PT memakai aturan yang sama dan mudah dibandingkan | R-23.2 |
| Akun tambahan milik satu PT wajib dihubungkan ke akun grup | Laporan gabungan beberapa PT tetap bisa dibaca | R-23.3 |
| PT tetap aktif setelah project selesai dan bisa dipakai di project lain | PT adalah badan hukum, bukan bagian dari satu project | R-23.4 |
| Parameter grup berlaku untuk semua PT. Perubahannya tidak mengubah transaksi lama, dan alasannya dicatat | Aturan yang dipakai pada setiap tanggal bisa ditelusuri | R-24.1, R-24.2, R-24.3 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-J07 | Penugasan role bertingkat dengan scope **ORG_UNIT** (Organisasi, BU, Project) | `GROUP_TREASURY` (scope Organisasi); `BU_HEAD`, `PROJECT_FINANCE` (scope node masing-masing, hak baca laporan). Pengawas beberapa project memakai `PROJECT_FINANCE` dengan beberapa baris scope, satu per project; pengawas satu BU utuh memakai `BU_HEAD` (D-ORG-16) | Isi template §3.4 kolom `org_unit_code`, satu baris per node | Rekomendasi | Tenant Administrator + Finance Controller |
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` (Treasury Grup menyiapkan draft, Finance PT memposting) / `PREPARE_POST` (Treasury Grup menyiapkan dan memposting) | `PREPARE` | Rekomendasi | Finance Controller grup |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Ya / Tidak | Tidak (SOD-08 aktif) | Rekomendasi | Finance Controller grup |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Ya / Tidak | Tidak (SOD-09 aktif) | Rekomendasi | Finance Controller grup |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Nominal (Rp); nilai grup + opsi nilai khusus per rekening | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Treasury Grup |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Ya / Tidak | Tidak (cukup peringatan) | Ditetapkan 1 Des 2026 | Finance Controller grup |
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya / Tidak | Ya | Ditetapkan 1 Des 2026 | Finance Controller grup |
| CFG-P07 | Tarif PPN default untuk faktur grup | Persentase + tanggal berlaku | 11% — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05) | Ditetapkan 7 Des 2026 | Finance Controller grup + tim pajak |
| CFG-Q01 | Struktur BU, Project, dan sub-project | Hierarki pohon dengan masa berlaku: ORG › BU; BU › Project; Project › sub-project (DR-026). Tidak ada tingkat Sub BU; pengelompokan setara Sub BU ditulis di nama project dengan format `<Sub BU> - <Project>`, mis. `Sub BU 2.1 - Project C1` | Isi template §3.8; contoh ISYKARIMAN di §5.15 | Rekomendasi | Sponsor bisnis + Finance Controller grup |
| CFG-Q02 | Penugasan PT–Project | Daftar (PT, project, mulai, selesai); satu PT boleh di banyak project, lintas BU | Isi template §3.9; dibuat saat project dimulai | Rekomendasi | Finance Controller grup |
| CFG-Q07 | Template PT grup | COA grup (§2.D.1), kebijakan Company (CFG-B), fiscal year, tipe voucher dan series (CFG-G), aturan approval (CFG-H), checklist (CFG-I) | Satu template grup; penyimpangan per PT tercatat | Rekomendasi | Finance Controller grup |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-08 | Pembuat draft jurnal dari baris rekening koran tidak dapat memposting jurnal yang sama. Aktif bila CFG-P02 = Tidak. |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
