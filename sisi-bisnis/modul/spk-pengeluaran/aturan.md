# Voucher Pengeluaran dan SPK (M17): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Tagihan hanya dibayar lewat Voucher Pengeluaran yang sudah diotorisasi. Pembuat, yang mengetahui, pemeriksa, dan semua pengotorisasi adalah orang yang berbeda | Tidak ada satu orang yang bisa mengeluarkan uang sendiri | FR-PU-021, OPS-SOD-09, OPS-VAL-050 |
| Tagihan mulai Rp 50.000.000 termasuk PPN juga diotorisasi Finance Controller. Yang dihitung nilai tagihannya, bukan nilai voucher | Memecah voucher tidak menghindari pemeriksaan | CFG-H01, DOC-25 K67, K98 |
| Satu voucher untuk satu tagihan yang sudah disahkan atau disetujui. Satu tagihan boleh punya beberapa voucher, asal jumlahnya tidak melebihi tagihan | Tagihan yang sama tidak dibayar dua kali | OPS-VAL-049, OPS-VAL-055 |
| Voucher dari PO hanya bisa diajukan bila PO-nya sudah disetujui di sistem | Tanda tangan di kertas tidak menggantikan persetujuan | OPS-SOD-09 |
| Bukti yang wajib saat diajukan harus lengkap dulu. Bukti yang baru ada setelah dibayar, misalnya NTPN, boleh menyusul dan dipantau | Pembayaran tidak tertahan, tetapi buktinya tidak terlupa | OPS-VAL-042, OPS-VAL-092 |
| Bila rekening pemasok berubah setelah voucher diajukan, pemeriksa diperingatkan | Mencegah uang terkirim ke rekening yang salah | OPS-VAL-053 |
| Biaya yang ditanggung PT lain ditulis sebesar bagian yang dipindah saja. Sisanya ditanggung PT pembayar | Setiap PT mencatat bagiannya sendiri | BR-OPS-031, DOC-25 K94 |
| Beberapa voucher boleh dibayar sekali transfer bila PT, project, penerima, dan rekeningnya sama | Uang keluar tercatat di project yang benar | OPS-VAL-093, DOC-25 K96 |
| Biaya tanpa PO dari BU disetujui SPV atau PM, lalu DBO. Dari HO disetujui SPV, lalu Manager departemen | Biaya tetap dilihat atasan walaupun tanpa PO | FR-PU-031, DOC-25 K4, K7 |
| Biaya berbasis kontrak wajib nomor kontrak, dan periode bila jenisnya memintanya | Sewa atau langganan yang sama tidak dibayar dua kali | OPS-VAL-046, OPS-VAL-052 |
| Selama SPK di kertas, Finance mencatat nilai SPK satu kali. Total tagihan yang melebihi nilai itu diperingatkan dan wajib beralasan | Kelebihan tagihan terlihat sebelum dibayar | BR-OPS-042, OPS-VAL-070, DOC-25 K66 |
| Tagihan kontraktor wajib melampirkan SPK bertanda tangan, invoice, dan opname progres yang ditandatangani QC dan PM. Kepala Procurement mencocokkannya dengan SPK di kertas | Pembayaran tidak mendahului pekerjaan | DOC-25 K66, K90 |
| Pencatat nilai SPK sebaiknya bukan pembuat tagihannya. Bila sama, sistem memperingatkan | Nilai SPK dan tagihannya dilihat dua orang | OPS-VAL-088, DOC-25 K90 |
| Jenis biaya diisi Finance Administrator. Perubahan akun, bukti, dan syaratnya disetujui Finance Controller | Pemeriksaan tidak bisa dimatikan satu orang | BR-OPS-051, SOD-16, DOC-25 K96 |

**Setelah go-live, saat SPK dibuat di sistem:**

| Aturan | Kenapa | Kode |
|---|---|---|
| Permintaan SPK wajib berisi RAB, BOQ, dan gambar kerja, lalu disetujui PM | Nilai dan lingkup pekerjaan jelas sebelum dinegosiasikan | FR-PU-022 |
| SPK hanya untuk vendor yang lolos verifikasi langsung | Mencegah vendor fiktif | FR-PU-023 |
| Semua SPK disetujui Kepala Procurement dan Manager Finance. Mulai Rp 50.000.000 ditambah Dirut Grup. Pembuat SPK tidak bisa menyetujuinya | Kontrak besar dilihat pimpinan, tanpa menggantikan penyetuju lain | FR-PU-024, CFG-PU07, OPS-SOD-10 |
| SPK baru aktif setelah hasil scan yang ditandatangani lengkap diunggah | Termin hanya dibayar untuk kontrak yang sah | FR-PU-025 |
| Total tagihan termin tidak boleh melebihi progres dikali nilai SPK, termasuk addendum. Progres ditandatangani QC dan PM, bukan Procurement yang membuat tagihan | Pembayaran tidak mendahului pekerjaan | FR-PU-026, OPS-SOD-10 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | Rentang nominal | **Rp 50.000.000**, sama untuk semua PT di awal (DOC-25 K67; diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi); nilai tepat ikut naik. Voucher Pengeluaran selalu diotorisasi Finance setelah diverifikasi Accounting (K6), dibandingkan dari nilai tagihan penuh termasuk PPN. Ditinjau setelah satu bulan pemakaian | Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi | Finance Controller |
| CFG-H02 | Jumlah step per rentang | 1–n | 1 step di bawah batas; 2 step mulai batas CFG-H01 (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi | Finance Controller |
| CFG-H03 | Role approver per step | Role | Step 1 `APPROVER` (Finance); step 2 `CONTROLLER` (Finance Controller), orang yang berbeda (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi. Nama orangnya masih ditagih | Finance Controller |
| CFG-B15 | Jam batas pengajuan pembayaran (v0.20) | Jam, boleh kosong | 10.00 sebagai pengingat; pengajuan setelahnya tidak ditolak (DOC-25 K16, OQ-FIN-11) | Ditetapkan 17 Des 2026 | Finance Controller |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | Nominal (Rp), boleh kosong | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) | Ditetapkan 16 Des 2026 | Finance Controller |
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | Nominal (Rp) | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Dirut Grup setelah Kepala Procurement dan Manager Finance; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033). Diubah di SCR-59 (DOC-25 K73) | Ditetapkan 15 Des 2026; dipakai setelah go-live | Kepala Procurement + Dirut Grup |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | Bilangan ≥ 1 | **3 — Ditetapkan 15 Des 2026** (DOC-26 M-03). Pengecualian: material alam dari warga (DOC-26 M-14). Alasan lain dipilih dari daftar yang dapat ditambah user dan disetujui Kepala Procurement (DOC-25 K15) | Ditetapkan 15 Des 2026 | Kepala Procurement |

CFG-H01 sampai H03 dan CFG-PU07 diubah di layar Alur Persetujuan (DOC-25 K73). Batas untuk PO barang ada di [aturan Pembelian](../pembelian/aturan.md).

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-09 | Pembuat, yang mengetahui, verifikator, dan semua pengotorisasi Voucher Pengeluaran adalah orang berbeda. |
| OPS-SOD-10 | Pembuat SPK tidak dapat menyetujui SPK yang sama; penandatangan Opname Progres (QC/PM) bukan staf procurement pembuat tagihan |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.

Keputusan terbaru: [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §3–§5 dan [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.
