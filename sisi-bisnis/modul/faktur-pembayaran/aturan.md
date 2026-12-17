# Faktur dan pembayaran (M14, M15): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Satu faktur dan satu pembayaran hanya untuk satu PT. Rekening yang dipakai harus milik PT itu dan terdaftar untuk project-nya | Uang satu PT tidak dipakai membayar urusan PT lain | R-33.1, R-33.5 |
| Faktur pemasok dicocokkan dengan pesanan dan barang yang diterima, lalu disahkan orang selain yang memasukkannya. Foto faktur wajib | Yang dibayar hanya barang yang benar datang, dengan harga yang disepakati | FR-PU-010, OPS-SOD-03 |
| Semua pengeluaran diperiksa Accounting sebelum dibayar. Yang membuat pembayaran tidak bisa memeriksa pembayarannya sendiri | Uang keluar selalu dilihat dua bagian | R-33.7, SOD-10 |
| Faktur dan surat jalan langsung masuk jurnal. Uang masuk dan uang keluar harus disetujui dulu | Persetujuan faktur sudah terjadi di pesanannya, sedangkan uang tidak bisa ditarik kembali | BR-OPS-012 |
| Satu pembayaran boleh melunasi beberapa faktur, dan satu faktur boleh dibayar bertahap. Jumlah yang dipakai tidak boleh melebihi sisa fakturnya | Sisa piutang dan utang selalu benar | R-33.3, OPS-VAL-038 |
| Pemasok yang sedang ditahan tidak bisa dibayar | Masalah dengan pemasok selesai dulu | OPS-VAL-035 |
| Pembayaran baru dianggap cocok dengan bank setelah Treasury Grup mencocokkannya dengan rekening koran | Catatan Finance tidak memeriksa dirinya sendiri | R-33.4 |
| Uang pelanggan yang masuk sebelum barang dikirim, sebagian atau penuh, dicatat sebagai uang muka, bukan pendapatan | Pendapatan tidak diakui terlalu cepat | FR-SL-006, DOC-25 K22 |
| Faktur barang terbit setelah barangnya dikirim, juga bila pelanggan sudah membayar | Yang ditagih sama dengan yang dikirim | CFG-SL02 |
| Uang pembeli properti yang batal dikembalikan dengan potongan sesuai PP 12/2021 | Mengikuti aturan yang berlaku | DOC-25 K19 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-P07 | Tarif PPN default untuk faktur grup | Persentase + tanggal berlaku | 11% — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05) | Ditetapkan 7 Des 2026 | Finance Controller grup + tim pajak |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya / Tidak | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus | Ditetapkan 11 Des 2026 | Finance Controller |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
