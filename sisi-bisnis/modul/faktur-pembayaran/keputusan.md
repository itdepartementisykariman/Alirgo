# Faktur dan pembayaran (M14, M15): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Satu rekening bank hanya untuk satu PT. Rekening yang dipakai bersama dipisah sebelum go-live | 16 Des 2026 | DOC-25 A5 |
| Disediakan akun terpisah untuk titipan booking fee, uang muka PPJB, uang masuk yang belum dikenal, dan selisih pelunasan. Nomor akunnya menunggu workshop COA | 16 Des 2026 | DOC-25 TA-02, A3 |
| PPh dan BPJS dicatat Accounting dengan jurnal manual. Modul properti, PPJB, dan angsuran tidak masuk go-live | 16 Des 2026 | DOC-25 K1 |
| Nomor kuitansi berurutan per PT dan tidak bisa diubah manual | 16 Des 2026 | DOC-25 B3 |
| Umur piutang dibagi: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari | 16 Des 2026 | DOC-25 B9 |
| Pembelian barang tanpa DP. DP hanya untuk kontraktor | 15 Des 2026 | DOC-26 M-06, CFG-PU12 |
| Finance yang membuat pembayaran. Accounting memeriksa semua pengeluaran sebelum dibayar | 12 Des 2026 | OQ-FIN-08, R-33.7 |
| Tanpa DP, barang boleh datang sebelum atau sesudah dibayar penuh | 11 Des 2026 | BR-OPS-024 |
| Bila DBO mengajukan sendiri, langkah persetujuan DBO disetujui otomatis | 11 Des 2026 | SOD-01, OQ-FIN-34 |
| Tarif PPN 11% dan bisa diubah tim pajak tanpa mengubah sistem | 7 Des 2026 | CFG-P07 |
| Faktur penjualan, faktur pembelian, dan pembayaran dikelola Accounting. Faktur langsung masuk jurnal, pembayaran harus disetujui dulu | 7 Des 2026 | D-OPS-07, BR-OPS-012 |
| Harga di faktur pemasok harus sama dengan harga pesanan, tanpa toleransi | 7 Des 2026 | CFG-PU06 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Siapa penyetuju pembayaran per nilai dan jenis transaksi, dan siapa penggantinya bila berhalangan? (OQ-FIN-10, OQ-FIN-26) | Pembayaran tidak bisa diajukan, karena sistem tidak tahu harus meminta persetujuan siapa | Manajemen, Finance |
| 2 | Selama modul properti belum ada, booking fee, DP, dan angsuran dicatat langsung di ERP per pelanggan, atau tetap di sistem unit lalu dijurnal berkala? DP yang masuk sebelum PPJB dianggap titipan atau uang muka? (TA-24, OQ-FIN-07) | Penerimaan properti tidak dicatat lewat modul ini | Finance, Accounting, Sales |
| 3 | Apakah booking fee bisa dikembalikan bila pembeli batal? (TA-06) | Pengembalian booking fee tidak bisa diproses di sistem | Finance, Accounting |
| 4 | Pelanggan membayar penuh sebelum barang dikirim. Kapan pendapatan dan PPN diakui? (OQ-FIN-35, ditahan) | Faktur barang baru terbit setelah barang dikirim. Uang yang masuk lebih dulu menjadi uang muka | Finance, Accounting |
| 5 | Sampai berapa rupiah selisih pelunasan boleh dihapus tanpa persetujuan? (TA-04) | Faktur yang kurang bayar sedikit tetap muncul sebagai piutang | Finance |
| 6 | Berapa lama uang masuk yang belum dikenal boleh menunggu, dan apa yang dilakukan setelah lewat? (OQ-FIN-32) | Rekonsiliasi bank tidak bisa ditandatangani selama masih ada uang masuk yang belum dikenal | Finance, Accounting |
| 7 | Kapan pembayaran dicatat di jurnal: saat disetujui, atau setelah uang benar-benar ditransfer? Dokumen yang ada berbeda | Sementara dicatat Accounting setelah uang ditransfer | Finance, Accounting |
| 8 | Siapa boleh membatalkan faktur dan pembayaran yang sudah disahkan? Pertanyaan OQ-WF-07 baru menyebut permintaan, pesanan pembelian, dan pesanan penjualan | Tombol batal tidak dibuat. Faktur dikoreksi lewat nota retur, pembayaran lewat jurnal balik | Finance Controller |
| 9 | PT mana yang PKP? (TA-13) Bagaimana faktur dianggap lunas bila pelanggan memotong PPh? | Sementara Accounting memilih sendiri faktur dengan atau tanpa PPN. Sisa sebesar PPh dikurangi lewat jurnal manual | Finance, Accounting |
| 10 | Apakah ada pelanggan yang membayar tunai, di PT dan cabang mana? | Sementara hanya uang yang masuk lewat rekening bank yang bisa dicatat | Finance |
| 11 | Apakah jam 10.00 menjadi batas pengajuan di sistem, dan berapa lama Accounting boleh memeriksa? (OQ-FIN-11, OQ-FIN-25) | Sistem tidak menolak pengajuan yang terlambat dan tidak mengingatkan pemeriksaan yang lama | Finance, Accounting |
| 12 | Siapa yang mengunggah bukti transfer, dan apakah dokumen kertas tetap disimpan? (OQ-FIN-28) | Sementara Finance yang mengunggah | Finance, Accounting |
| 13 | Apakah SOP-34 sampai SOP-37 disahkan? Semuanya masih draft | Langkahnya dipakai sebagai acuan, belum sebagai aturan sistem | Finance Controller |

Nomor 7, 8, 10, 13, dan soal potongan PPh di nomor 9 ditemukan saat menyusun modul ini. Nomor 4 sudah tercatat di DOC-23. Semuanya belum ada di DOC-25 §7.

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Voucher Pengeluaran baru ada setelah tahap SPK | Sementara itu pembayaran pemasok dibuat langsung dari faktur yang sudah diperiksa Accounting |
| Apakah pembayaran dari Voucher Pengeluaran diperiksa dan disetujui lagi (OQ-WF-11) | Bila ya, satu pengeluaran diperiksa dua kali dan siklus harian bisa terlambat |
| Urutan pembangunan faktur dan rekening bank | Pembayaran baru bisa dipakai setelah daftar rekening per PT selesai |
| Jurnal pengembalian uang ke pelanggan | Menahan pengembalian uang setelah barang diretur. Potong piutang tetap bisa |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/faktur-pembayaran/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md), [DOC-24](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Usulan-Modul-Workflow_DOC-24.md) §18, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
