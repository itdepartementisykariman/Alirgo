# Pembelian (M14): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Setiap permintaan pembelian disetujui PM, berapa pun nilainya. Pengaju tidak bisa menyetujui permintaannya sendiri | Barang dibeli karena dibutuhkan project | FR-PU-002, OPS-SOD-01 |
| Barang di atas Rp 500.000 wajib lewat PO. Tagihan vendor yang belum dibayar ditolak tanpa PO | Belanja besar disetujui sebelum uangnya keluar | FR-PU-005, CFG-PU02, OPS-VAL-023 |
| Barang di atas batas yang sudah dibayar kas kecil atau uang pribadi diperingatkan dan wajib diberi alasan, lalu diputuskan Kepala Procurement. Finance Controller membaca laporannya tiap bulan | Uangnya sudah keluar. Bila ditolak, utang ke staf dan stoknya tidak tercatat | OPS-VAL-080, RPT-OPS-26, DOC-25 K85 |
| Purchase Request project disetujui PM. Purchase Request departemen HO disetujui SPV lalu Manager departemen | Kebutuhan diperiksa oleh yang bertanggung jawab atas pekerjaannya | FR-PU-002, DOC-25 K7 |
| Dokumen yang sudah disetujui dibatalkan lewat pengajuan pembuatnya, lalu disetujui penyetuju terakhir | Pembatalan tercatat dan diketahui orang yang menyetujuinya | BR-OPS-013, DOC-25 K9 |
| PO disetujui SPV Procurement. Mulai Rp 5.000.000, dilanjutkan ke Kepala Procurement. Pembuat PO tidak bisa menyetujui, dan satu orang tidak bisa menyetujui dua tingkat | Komitmen ke vendor selalu dilihat orang kedua | FR-PU-006, OPS-SOD-02 |
| Vendor yang belum terdaftar butuh minimal 3 penawaran. Harga final ditetapkan di pusat | Vendor baru dipakai setelah ada pembanding harga | FR-PU-003, CFG-PU11 |
| Pembayaran barang hanya CBD, COD, atau TOP. Tidak ada DP | Tidak ada uang muka yang harus dipotong dari faktur berikutnya | FR-PU-004, CFG-PU12 |
| Penerimaan tanpa foto ditolak. Jumlahnya tidak boleh melebihi sisa pesanan | Barang terbukti datang, dan tidak ada barang titipan | FR-PU-008, CFG-PU04 |
| Faktur dicocokkan dengan pesanan dan penerimaan, lalu diperiksa orang selain penginputnya | Yang dibayar hanya barang yang benar diterima, dengan harga yang disepakati | FR-PU-010, OPS-SOD-03 |
| Belanja langsung wajib foto nota. Belanja barang diketahui Kepala Procurement, dan pembelanja tidak bisa menyetujui belanjanya sendiri | Uang tunai paling mudah dipakai tanpa jejak | FR-PU-012, OPS-SOD-04 |
| Pemasok yang sedang ditahan tidak bisa dipesan atau dibayar | Masalah dengan pemasok selesai dulu | BR-OPS-025 |
| Barang yang dikembalikan selalu merujuk penerimaan asalnya, dengan harga saat diterima | Nilai stok dan utang tetap cocok | FR-PU-014 |
| Satu faktur pemasok hanya dicatat sekali per PT. Nomor yang hanya berbeda huruf besar, spasi, atau tanda baca dianggap sama | Faktur tidak dibayar dua kali | BR-OPS-049, OPS-VAL-079 |
| Faktur mengikuti jurnal penerimaannya, bukan pengaturan terbaru | Beban tidak tercatat dua kali bila pengaturan akrual diganti | BR-OPS-043 |
| Di project properti, tiap baris permintaan, PO, dan belanja tanpa PO wajib memilih kategori pekerjaan. Barang untuk beberapa kategori dipecah menjadi beberapa baris | Belanja bisa dibandingkan dengan RAB | FR-PU-032, OPS-VAL-054 |
| Satu RAB aktif per PT per project, nilainya sebelum PPN, dan disetujui DBO. Perubahan membuat versi baru dengan alasan | Angka lama tetap bisa dilihat | R-48.1, R-48.4, DR-OPS-052 |
| Sisa RAB = RAB − belanja lama dan nilai SPK − PO − belanja tanpa PO. Purchase Request dicek, tetapi belum mengurangi sisa | Bahan dihitung saat dipesan, jadi kelebihannya terlihat lebih awal | BR-OPS-036 |
| Belanja yang melebihi sisa RAB diperingatkan dan wajib diberi alasan, tetapi tidak ditahan. Menyusul setelah tab Sisa ada | Pekerjaan tetap jalan, dan kelebihannya tercatat | FR-PU-030, DOC-25 K34 |
| Nilai SPK wajib dilampiri SPK bertanda tangan. Perubahannya wajib beralasan | Selama SPK belum dibuat di sistem, nilai ini menjadi batas tagihan kontraktor | OPS-VAL-073, BR-OPS-042 |
| Pencatat nilai SPK sebaiknya bukan pembuat tagihannya. Bila sama, sistem memperingatkan | Nilai SPK bisa diubah supaya tagihan lolos | OPS-VAL-088, DOC-25 K90 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Sebagian ditetapkan* berarti baru sebagian isinya yang diputuskan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-PU01 | Material Request wajib sebelum Purchase Order | Ya / Tidak | Ya, untuk PO di atas CFG-PU02 — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Purchasing Manager + Finance Controller |
| CFG-PU02 | Batas nilai wajib PO untuk pembelian **barang/material** (item STOCK dan FIXED_ASSET). Bukan lagi ambang persetujuan MR: semua MR disetujui PM (15 Des 2026) | Nominal (Rp) | Wadah parameter, nilai diatur Finance; Rp 500.000 (warisan GFC) sebagai acuan awal. **Diubah 16 Des 2026 (DOC-25 §5 B6):** tidak lagi menjadi batas atas pengeluaran non-PO; batas itu dipindah ke CFG-PU13 yang tidak memblokir. **Diubah 31 Des 2026 (DOC-25 K85):** barang di atas batas yang sudah dibayar dengan kas kecil atau uang pribadi diperingatkan dan wajib diberi alasan; tagihan vendor yang belum dibayar tetap ditolak | Sebagian ditetapkan | Finance Controller |
| CFG-PU03 | Purchase Receipt wajib sebelum Purchase Invoice barang stok | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; kecuali belanja langsung dan PO bertermin CBD, yang dibayar sebelum barang dikirim (PI boleh terbit sebelum PR; DOC-26 M-06, 15 Des 2026) | Ditetapkan 15 Des 2026 | Finance Controller |
| CFG-PU04 | Toleransi lebih terima terhadap PO | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Purchasing Manager |
| CFG-PU05 | Penomoran MR, PO, dan PR | Pattern dan waktu nomor per seri, per PT | **Diubah 15 Des 2026 (DOC-26 M-02, FR-PU-020):** Purchase Request `{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}`; PO mengikuti nomor Purchase Request dengan kode `PO` (+ akhiran urut sejak PO pertama), pola `{SOURCE}-{SPLIT}`; contoh `001/7/PO/ABC/2026-1`, diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. PO tanpa Purchase Request: `L{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}`, misalnya `L001/7/PO/ABC/2026` (DOC-25 K90). **Urutannya per PT dan cabang, mulai ulang tiap tahun buku** (K98): `reset_policy = FISCAL_YEAR`. Purchase Receipt `PR/{FY}/{#####}` ON_POST tetap (QD-OPS-11) | Ditetapkan 31 Des 2026 (tim proyek) | Finance Administrator |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | Nominal (Rp) | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Dirut Grup setelah Kepala Procurement dan Manager Finance; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033). Diubah di SCR-59 (DOC-25 K73) | Ditetapkan 15 Des 2026 | Kepala Procurement + Dirut Grup |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya / Tidak | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-PU10 | Ambang persetujuan PO tingkat Kepala Procurement | Nominal (Rp) | **Rp 5.000.000 — Ditetapkan 11 Des 2026, ditegaskan 15 Des 2026**: PO di bawah ambang selesai di SPV Procurement; PO ≥ ambang dilanjutkan ke Kepala Procurement; ini tingkat tertinggi PO material. Diubah di SCR-59 (DOC-25 K73) | Ditetapkan 15 Des 2026 | Kepala Procurement |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | Bilangan ≥ 1 | **3 — Ditetapkan 15 Des 2026** (DOC-26 M-03). Pengecualian: material alam dari warga (DOC-26 M-14). Alasan lain dipilih dari daftar yang dapat ditambah user dan disetujui Kepala Procurement (DOC-25 K15) | Ditetapkan 15 Des 2026 | Kepala Procurement |
| CFG-PU12 | Termin PO material yang diizinkan | Daftar Payment Terms | **CBD, COD, TOP (n hari); tanpa DP — Ditetapkan 15 Des 2026** (DOC-26 M-06) | Ditetapkan 15 Des 2026 | Kepala Procurement + Finance Controller |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | Nominal (Rp), boleh kosong | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) | Ditetapkan 16 Des 2026 | Finance Controller |
| CFG-PU09 | Pembuat PO boleh men-submit PR untuk PO yang sama | Ya / Tidak | Ya (OPS-SOD-08 nonaktif) — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Finance Controller |

CFG-PU07 hanya berlaku untuk SPK, bukan PO. Penjelasannya di [aturan SPK](../spk-pengeluaran/aturan.md). Untuk CFG-PU02, yang sudah ditetapkan adalah fungsinya. Angka Rp 500.000 dipakai sebagai isian awal untuk semua PT (diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi) dan bisa dibedakan per PT. Sejak 15 Des 2026 angka itu tidak lagi menentukan persetujuan permintaan, karena semua permintaan disetujui PM.

Pengaturan ini tidak diubah satu orang. CFG-PU01–PU04, PU06, PU08, PU09, dan PU11 diajukan Finance Administrator dan disetujui Finance Controller di [pengaturan operasional](../master-data/aturan.md). CFG-PU07 dan CFG-PU10 diubah di layar alur persetujuan. CFG-PU13 langsung berlaku karena hanya peringatan.

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama; aktif bila CFG-PU09 = Tidak. |
| SOD-13 | Pengaju pembatalan unit, addendum (termasuk ganti nama dan pindah unit sebelum PPJB, K86), RAB, dan biaya awal unit tidak dapat menyetujui pengajuannya. Pengecualian DBO di SOD-01 **tidak berlaku** (28 Des 2026; untuk addendum dan RAB **Usulan**). |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.

Keputusan terbaru: [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §2 dan [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.
