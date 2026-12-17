# Pembelian (M14): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Setiap permintaan pembelian disetujui PM, berapa pun nilainya. Pengaju tidak bisa menyetujui permintaannya sendiri | Barang dibeli karena dibutuhkan project | FR-PU-002, OPS-SOD-01 |
| Barang di atas Rp 500.000 wajib lewat PO | Belanja besar tidak bisa lewat jalur nota | FR-PU-005, CFG-PU02 |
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

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Sebagian ditetapkan* berarti baru sebagian isinya yang diputuskan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-PU01 | Material Request wajib sebelum Purchase Order | Ya / Tidak | Ya, untuk PO di atas CFG-PU02 — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Purchasing Manager + Finance Controller |
| CFG-PU02 | Batas nilai wajib PO untuk pembelian **barang/material** (item STOCK dan FIXED_ASSET). Bukan lagi ambang persetujuan MR: semua MR disetujui PM (15 Des 2026) | Nominal (Rp) | Wadah parameter, nilai diatur Finance; Rp 500.000 (warisan GFC) sebagai acuan awal. **Diubah 16 Des 2026 (DOC-25 §5 B6):** tidak lagi menjadi batas atas pengeluaran non-PO; batas itu dipindah ke CFG-PU13 yang tidak memblokir | Sebagian ditetapkan | Finance Controller |
| CFG-PU03 | Purchase Receipt wajib sebelum Purchase Invoice barang stok | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; kecuali belanja langsung dan PO bertermin CBD, yang dibayar sebelum barang dikirim (PI boleh terbit sebelum PR; DOC-26 M-06, 15 Des 2026) | Ditetapkan 15 Des 2026 | Finance Controller |
| CFG-PU04 | Toleransi lebih terima terhadap PO | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Purchasing Manager |
| CFG-PU05 | Penomoran MR, PO, dan PR | Pattern dan waktu nomor per seri, per PT | **Diubah 15 Des 2026 (DOC-26 M-02, FR-PU-020):** Purchase Request `{###}/{MM}/PR/{kode cabang}/{FY}`; PO mengikuti nomor Purchase Request dengan kode `PO` (+ akhiran urut bila satu PR menjadi beberapa PO); format final **Perlu konfirmasi** (OQ-PRC-04). Purchase Receipt `PR/{FY}/{#####}` ON_POST tetap (QD-OPS-11) | Perlu konfirmasi | Finance Administrator |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | Nominal (Rp) | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Pak Gun setelah Kepala Procurement dan Bu Meta; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033) | Ditetapkan 15 Des 2026 | Kepala Procurement + Dirut Grup |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya / Tidak | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-PU10 | Ambang persetujuan PO tingkat Kepala Procurement | Nominal (Rp) | **Rp 5.000.000 — Ditetapkan 11 Des 2026, ditegaskan 15 Des 2026**: PO di bawah ambang selesai di SPV Procurement; PO ≥ ambang dilanjutkan ke Kepala Procurement; ini tingkat tertinggi PO material | Ditetapkan 15 Des 2026 | Kepala Procurement |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | Bilangan ≥ 1 | **3 — Ditetapkan 15 Des 2026** (DOC-26 M-03) | Ditetapkan 15 Des 2026 | Kepala Procurement |
| CFG-PU12 | Termin PO material yang diizinkan | Daftar Payment Terms | **CBD, COD, TOP (n hari); tanpa DP — Ditetapkan 15 Des 2026** (DOC-26 M-06) | Ditetapkan 15 Des 2026 | Kepala Procurement + Finance Controller |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | Nominal (Rp), boleh kosong | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) | Ditetapkan 16 Des 2026 | Finance Controller |
| CFG-PU09 | Pembuat PO boleh men-submit PR untuk PO yang sama | Ya / Tidak | Ya (OPS-SOD-08 nonaktif) — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Finance Controller |

CFG-PU07 hanya berlaku untuk SPK, bukan PO. Penjelasannya di [aturan SPK](../spk-pengeluaran/aturan.md). Untuk CFG-PU02, yang sudah ditetapkan adalah fungsinya. Angka Rp 500.000 masih acuan awal dan diatur Finance. Sejak 15 Des 2026 angka itu tidak lagi menentukan persetujuan permintaan, karena semua permintaan disetujui PM.

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju; langkah persetujuan berikutnya tetap berjalan. |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama; aktif bila CFG-PU09 = Tidak. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.

Keputusan terbaru: [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §2 dan [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.
