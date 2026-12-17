# Penjualan (M15): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Satu pesanan hanya untuk satu PT dan satu project. Surat jalan dan fakturnya mengikuti PT dan project itu | Pendapatan dan harga pokok jatuh di tempat yang sama | BR-OPS-001, BR-OPS-002 |
| Harga di bawah daftar harga harus disetujui Manajer Penjualan. Pembuat pesanan tidak bisa menyetujui pesanannya sendiri | Potongan harga selalu dilihat orang kedua | FR-SL-004, OPS-SOD-06 |
| Batas kredit dihitung per PT: piutang yang belum dibayar ditambah pesanan yang belum ditagih. Bila PT memakai mode blokir, harus ada orang lain yang meloloskan | Penjualan baru tidak menambah piutang yang sudah berat | FR-SL-005, OPS-SOD-07 |
| Barang dikirim berdasarkan pesanan, dan jumlahnya tidak boleh melebihi sisa pesanan | Tidak ada barang keluar tanpa pesanan | CFG-SL01, CFG-SL06 |
| Barang tidak bisa dikirim bila stok di gudang dan project itu tidak cukup | Stok di sistem sama dengan stok di rak | R-35.6, CFG-ST02 |
| Faktur barang terbit setelah barang dikirim, juga bila pelanggan sudah membayar. Uang yang masuk lebih dulu menjadi uang muka | Pendapatan diakui saat barang benar-benar diserahkan | CFG-SL02, DOC-25 K22 |
| Harga pokok dicatat saat barang keluar, bukan saat faktur terbit | Nilai stok selalu cocok dengan barangnya | BR-OPS-006 |
| Barang kembali selalu merujuk surat jalan asalnya, tidak melebihi yang dikirim, dan dinilai sama seperti saat keluar | Retur tidak bisa dipakai menambah stok atau mengubah nilainya | BR-OPS-023 |
| Sisa pesanan yang tidak jadi dikirim ditutup dengan alasan. Pesanan yang sudah punya surat jalan atau faktur tidak bisa dibatalkan | Riwayat penjualan tetap utuh | FR-SL-013 |
| Surat jalan yang sudah disahkan tidak bisa diubah | Stok dan jurnalnya sudah tercatat | R-35.11 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-SL01 | Sales Order wajib sebelum Delivery Note | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Sales Manager + Finance Controller |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus | Ditetapkan 11 Des 2026 | Finance Controller |
| CFG-SL03 | Cek batas kredit di Sales Order | Nonaktif / Peringatan / Blokir, per PT | Peringatan; blokir opsional per PT — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-09) | Ditetapkan 7 Des 2026 | Finance Controller + Sales Manager |
| CFG-SL04 | Jual di bawah harga price list / diskon di atas batas | Tidak boleh / Boleh dengan persetujuan `price.override` | Tidak tanpa persetujuan `price.override` — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Sales Manager |
| CFG-SL05 | Penomoran Sales Order dan Delivery Note | Pattern dan waktu nomor per seri, per PT | `SO/{FY}/{#####}` saat simpan (ON_SAVE); `DN/{FY}/{#####}` saat submit (ON_POST) — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-OPS-11) | Ditetapkan 7 Des 2026 | Finance Administrator |
| CFG-SL06 | Toleransi lebih kirim terhadap SO | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Sales Manager |
| CFG-SL07 | Sales Invoice dengan update stok (penjualan kounter) | Ya / Tidak, per PT | Tidak; Ya untuk PT unit gym bila POS terintegrasi (ringkasan harian per gudang, OQ-OPS-20) — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Finance Controller |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut. |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
