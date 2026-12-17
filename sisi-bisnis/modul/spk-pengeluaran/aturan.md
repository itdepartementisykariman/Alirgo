# SPK dan Voucher Pengeluaran (M17): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Permintaan SPK wajib berisi RAB, BOQ, dan gambar kerja, lalu disetujui PM | Nilai dan lingkup pekerjaan jelas sebelum dinegosiasikan | FR-PU-022 |
| SPK hanya untuk vendor yang lolos verifikasi langsung | Mencegah vendor fiktif | FR-PU-023 |
| Semua SPK disetujui Kepala Procurement dan Bu Meta. Mulai Rp 50.000.000 ditambah Dirut Grup. Pembuat SPK tidak bisa menyetujuinya | Kontrak besar dilihat pimpinan, tanpa menggantikan penyetuju lain | FR-PU-024, CFG-PU07, OPS-SOD-10 |
| SPK baru aktif setelah hasil scan yang ditandatangani lengkap diunggah | Termin hanya dibayar untuk kontrak yang sah | FR-PU-025 |
| Total tagihan termin tidak boleh melebihi progres dikali nilai SPK, termasuk addendum. Progres ditandatangani QC dan PM, bukan Procurement yang membuat tagihan | Pembayaran tidak mendahului pekerjaan | FR-PU-026, OPS-SOD-10 |
| Pembayaran didahului Voucher Pengeluaran. Pembuat, yang mengetahui, pemeriksa, dan pengotorisasi adalah orang yang berbeda | Tidak ada satu orang yang bisa mengeluarkan uang sendiri | FR-PU-021, OPS-SOD-09 |
| Voucher hanya bisa diajukan bila PO atau SPK-nya sudah disetujui di sistem | Tanda tangan di kertas tidak menggantikan persetujuan | OPS-SOD-09 |
| Tagihan yang ditanggung beberapa PT dibagi di voucher. Jumlah pembagiannya harus sama dengan nilai voucher | Setiap PT mencatat bagiannya sendiri | BR-OPS-031 |
| Biaya tanpa PO dari BU disetujui SPV atau PM, lalu DBO. Dari HO disetujui SPV, lalu Manager departemen. Biaya berbasis kontrak wajib nomor kontrak dan periode | Sewa atau langganan yang sama tidak dibayar dua kali | FR-PU-031 |
| RAB diperiksa per project dan kategori pekerjaan. Melebihi RAB hanya memunculkan peringatan | Pekerjaan tidak berhenti, tetapi kelebihannya terlihat | FR-PU-030 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | Nominal (Rp) | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Pak Gun setelah Kepala Procurement dan Bu Meta; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033) | Ditetapkan 15 Des 2026 | Kepala Procurement + Dirut Grup |
| CFG-PU10 | Ambang persetujuan PO tingkat Kepala Procurement | Nominal (Rp) | **Rp 5.000.000 — Ditetapkan 11 Des 2026, ditegaskan 15 Des 2026**: PO di bawah ambang selesai di SPV Procurement; PO ≥ ambang dilanjutkan ke Kepala Procurement; ini tingkat tertinggi PO material | Ditetapkan 15 Des 2026 | Kepala Procurement |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | Bilangan ≥ 1 | **3 — Ditetapkan 15 Des 2026** (DOC-26 M-03) | Ditetapkan 15 Des 2026 | Kepala Procurement |
| CFG-PU12 | Termin PO material yang diizinkan | Daftar Payment Terms | **CBD, COD, TOP (n hari); tanpa DP — Ditetapkan 15 Des 2026** (DOC-26 M-06) | Ditetapkan 15 Des 2026 | Kepala Procurement + Finance Controller |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | Nominal (Rp), boleh kosong | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) | Ditetapkan 16 Des 2026 | Finance Controller |

CFG-PU10 dan CFG-PU12 hanya berlaku untuk PO barang. Penjelasannya di [aturan Pembelian](../pembelian/aturan.md).

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-09 | Voucher Pengeluaran tidak dapat diajukan bila PO/SPK sumber belum approved di sistem; pembuat voucher, yang mengetahui, verifikator, dan pengotorisasi harus orang yang berbeda (15 Des 2026) |
| OPS-SOD-10 | Pembuat SPK tidak dapat menyetujui SPK yang sama; penandatangan Opname Progres (QC/PM) bukan staf procurement pembuat tagihan |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.

Keputusan terbaru: [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §3–§5 dan [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.
