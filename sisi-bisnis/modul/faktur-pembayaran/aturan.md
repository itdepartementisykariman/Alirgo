# Faktur dan pembayaran (M14): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Satu faktur dan satu pembayaran hanya untuk satu PT. Rekening yang dipakai harus milik PT itu dan terdaftar untuk project-nya | Uang satu PT tidak dipakai membayar urusan PT lain | R-33.1, R-33.5 |
| Faktur pemasok dicocokkan dengan pesanan dan barang yang diterima, lalu disahkan orang selain yang memasukkannya. Foto faktur wajib | Yang dibayar hanya barang yang benar datang, dengan harga yang disepakati | FR-PU-010, OPS-SOD-03 |
| Tagihan hanya dibayar dari Voucher Pengeluaran yang sudah diotorisasi, dan jumlahnya tidak melebihi sisa voucher. Yang mengotorisasi voucher tidak membuat pembayarannya | Uang tidak bisa keluar lewat jalan lain | OPS-VAL-050, OPS-SOD-11, DOC-25 K96 |
| Tagihan mulai Rp 50.000.000 termasuk PPN disetujui dua orang: Finance Manager, lalu Finance Controller. Yang dihitung nilai tagihannya, bukan nilai voucher. Berlaku juga untuk pengembalian uang pelanggan | Memecah pembayaran tidak menghindari pemeriksaan | CFG-H01, DOC-25 K67, K98 |
| Semua pengeluaran diperiksa Accounting sebelum dibayar. Yang membuat pembayaran tidak bisa memeriksa pembayarannya sendiri | Uang keluar selalu dilihat dua bagian | R-33.7, SOD-10 |
| Faktur dan surat jalan langsung masuk jurnal. Uang masuk dan uang keluar harus disetujui dulu | Persetujuan faktur sudah terjadi di pesanannya, sedangkan uang tidak bisa ditarik kembali | BR-OPS-012 |
| Satu pembayaran boleh melunasi beberapa faktur, dan satu faktur boleh dibayar bertahap. Jumlah yang dipakai tidak boleh melebihi sisa fakturnya | Sisa piutang dan utang selalu benar | R-33.3, OPS-VAL-038 |
| Pemasok yang sedang ditahan tidak bisa dibayar | Masalah dengan pemasok selesai dulu | OPS-VAL-035 |
| Pembayaran baru dianggap cocok dengan bank setelah Treasury Grup (dipegang Finance HO) mencocokkannya dengan rekening koran. Finance BU dan Finance project tidak mencocokkan pembayarannya sendiri | Catatan Finance tidak memeriksa dirinya sendiri | R-33.4, DOC-25 K25 |
| Bila CFG-P08 = Ya, staf Finance yang memegang BU atau project tertentu hanya bisa membuat, mengubah, dan melihat faktur dan pembayaran yang setiap barisnya untuk project yang dipegangnya. Rincian penerapannya **Usulan** | Satu PT bisa memegang beberapa project yang dikerjakan staf Finance berbeda | DOC-25 K26, ACC-VAL-044 |
| PPN pembelian dicatat sebagai pajak masukan hanya bila PT sudah PKP dan faktur pajaknya ada. Selain itu PPN menjadi bagian harga barang atau biayanya | Pajak yang tidak bisa dikreditkan memang bagian dari biaya | FR-PU-034, DOC-25 K75, K98 |
| Tarif pajak mengikuti tanggalnya. Finance Administrator mengisi, dan Finance Controller menyetujui | Tarif baru tidak mengubah faktur lama | CFG-P07, CFG-P09, DOC-25 K75 |
| PPh kontraktor dipotong saat dibayar, dari uang yang dibayar sebelum PPN. Tarifnya mengikuti sertifikat yang masih berlaku, dan tagihannya langsung lunas | Potongan dan sisa tagihan terlihat di satu tempat | FR-PU-033, DOC-25 K48, K91 |
| Kelebihan bayar pelanggan dicatat di akun 2123 dan diutamakan untuk dikembalikan | Kelebihan bayar adalah utang ke pelanggan | DOC-25 K64, K98 |
| Faktur yang belum lunas saat go-live dimuat satu per satu. Faktur yang sama tidak bisa dimuat dua kali | Umur utang dan piutang langsung benar sejak hari pertama | DOC-25 K49, K57, K63 |
| Uang pelanggan yang masuk sebelum barang dikirim, sebagian atau penuh, dicatat sebagai uang muka, bukan pendapatan | Pendapatan tidak diakui terlalu cepat | FR-SL-006, DOC-25 K22 |
| Faktur barang terbit setelah barangnya dikirim, juga bila pelanggan sudah membayar | Yang ditagih sama dengan yang dikirim | CFG-SL02 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-P07 | Tarif PPN default untuk faktur grup | Persentase + tanggal berlaku | 11% efektif, yaitu 12% × 11/12 — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05). Dipakai hanya untuk PT yang sudah PKP pada tanggal transaksi; status PKP diisi di data PT (DOC-25 K68). Berlaku juga untuk uang pembeli unit bila pengaturan P-16 menyala (DOC-25 K71). Diisi di SCR-58 tab Tarif pajak dan disetujui Finance Controller; jenis bertarif khusus menjadi kelas tersendiri (DOC-25 K75) | Ditetapkan 7 Des 2026, diperbarui 29 Des 2026 | Finance Controller grup + tim pajak |
| CFG-P09 | Tarif PPh jasa konstruksi (pelaksana) | Persentase per kelas + tanggal berlaku | 1,75% SBU kecil atau SKK perorangan; 2,65% SBU menengah, besar, atau spesialis; 4% tanpa sertifikat (PP 9/2022). Jasa perencana dan pengawas: 3,5% bersertifikat, 6% tanpa sertifikat (**Usulan**, DOC-25 K91). Hasil potongan dibulatkan ke rupiah terdekat. **Perlu konfirmasi** tim pajak. Tempat dan persetujuannya sama dengan CFG-P07 (DOC-25 K75) | Usulan; posisi aman sampai konsultan pajak menjawab | Finance Controller grup + tim pajak |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya / Tidak | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus | Ditetapkan 17 Des 2026 | Finance Controller |
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | Rentang nominal | **Rp 50.000.000**, sama untuk semua PT di awal (DOC-25 K67; diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi); nilai tepat ikut naik. Voucher Pengeluaran selalu diotorisasi Finance setelah diverifikasi Accounting (K6), dibandingkan dari nilai tagihan penuh termasuk PPN. Ditinjau setelah satu bulan pemakaian | Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi | Finance Controller |
| CFG-H02 | Jumlah step per rentang | 1–n | 1 step di bawah batas; 2 step mulai batas CFG-H01 (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi | Finance Controller |
| CFG-H03 | Role approver per step | Role | Step 1 `APPROVER` (Finance); step 2 `CONTROLLER` (Finance Controller), orang yang berbeda (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026. Nama orangnya masih ditagih | Finance Controller |
| CFG-B13 | Batas selisih pelunasan yang boleh dihapus tanpa persetujuan (v0.20) | Nominal (Rp), boleh kosong | Kosong: setiap penghapusan perlu persetujuan. **Usulan:** diisi setelah satu bulan berjalan, supaya angkanya memakai data nyata (DOC-25 K17, K93, TA-04) | Dikosongkan dulu (tim proyek, 31 Des 2026) | Finance Controller |
| CFG-B14 | Batas hari penerimaan yang belum teridentifikasi (v0.20) | Hari, boleh kosong | Kosong: tanpa peringatan. Lewat batas hanya memperingatkan (DOC-25 K17, OQ-FIN-32) | Ditetapkan 17 Des 2026; angkanya menyusul | Finance Controller |
| CFG-B15 | Jam batas pengajuan pembayaran (v0.20) | Jam, boleh kosong | 10.00 sebagai pengingat; pengajuan setelahnya tidak ditolak (DOC-25 K16, OQ-FIN-11) | Ditetapkan 17 Des 2026 | Finance Controller |

CFG-H01 sampai H03 diubah di layar Alur Persetujuan, bukan di layar pengaturan (DOC-25 K73).

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
