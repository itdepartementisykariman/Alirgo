# Faktur dan pembayaran (M14, M15): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Fitur uang muka pelanggan **tidak ikut go-live**. Aturan pencatatannya tetap berlaku | 17 Des 2026 | DOC-25 K24 |
| Booking fee, DP, dan angsuran properti dicatat langsung di ERP per pelanggan. Sebelum PPJB menjadi titipan (2121), setelah PPJB menjadi uang muka (2122). Nomor akunnya masih usulan | 17 Des 2026 | DOC-25 K19, SOP-35 |
| Bila pembelian properti batal, uang **dikembalikan dengan potongan** mengikuti PP 12/2021. Menggantikan anggapan lama bahwa booking fee tidak dikembalikan. Rinciannya di [alur.md](alur.md#bila-pembelian-dibatalkan) | 17 Des 2026 | DOC-25 K19 |
| Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka. Untuk PT yang PKP, PPN dicatat saat uang diterima | 17 Des 2026 | DOC-25 K22 |
| Batas selisih pelunasan yang boleh dihapus tanpa persetujuan adalah isian pengaturan (CFG-B13). Nilainya menyusul dari Finance | 17 Des 2026 | DOC-25 K17 |
| Jam 10.00 hanya pengingat yang bisa diatur. Pengajuan setelahnya tetap diterima, dan pemeriksaan Accounting tidak diberi batas waktu yang mengunci | 17 Des 2026 | DOC-25 K16 |
| Pembayaran dari Voucher Pengeluaran yang sudah diotorisasi tidak diperiksa dan tidak disetujui lagi | 17 Des 2026 | DOC-25 K6 |
| Pembayaran yang sudah disetujui tidak otomatis masuk jurnal. Accounting yang mempostingnya. Waktunya setelah uang ditransfer, sesuai SOP-34 yang masih draft | 7 Des 2026 | DOC-09 FDD-01 |
| Satu rekening bank hanya untuk satu PT. Rekening yang dipakai bersama dipisah sebelum go-live | 16 Des 2026 | DOC-25 A5 |
| Disediakan akun terpisah untuk titipan booking fee, uang muka PPJB, uang masuk yang belum dikenal, dan selisih pelunasan. Nomor akunnya menunggu workshop COA | 16 Des 2026 | DOC-25 TA-02, A3 |
| PPh dan BPJS dicatat Accounting dengan jurnal manual. Modul properti, PPJB, dan angsuran tidak masuk go-live | 16 Des 2026 | DOC-25 K1 |
| Nomor kuitansi berurutan per PT dan tidak bisa diubah manual | 16 Des 2026 | DOC-25 B3 |
| Umur piutang dibagi: belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari | 16 Des 2026 | DOC-25 B9 |
| Pembelian barang tanpa DP. DP hanya untuk kontraktor | 15 Des 2026 | DOC-26 M-06, CFG-PU12 |
| Finance yang membuat pembayaran. Accounting memeriksa semua pengeluaran sebelum dibayar | 12 Des 2026 | OQ-FIN-08, R-33.7 |
| Pembelian barang dibayar setelah barang datang, kecuali termin CBD | 15 Des 2026 | BR-OPS-024, DOC-26 M-06 |
| Bila DBO mengajukan sendiri, langkah persetujuan DBO disetujui otomatis | 11 Des 2026 | SOD-01, OQ-FIN-34 |
| Tarif PPN 11% dan bisa diubah tim pajak tanpa mengubah sistem | 7 Des 2026 | CFG-P07 |
| Faktur penjualan, faktur pembelian, dan pembayaran dikelola Accounting. Faktur langsung masuk jurnal, pembayaran harus disetujui dulu | 7 Des 2026 | D-OPS-07, BR-OPS-012 |
| Harga di faktur pemasok harus sama dengan harga pesanan, tanpa toleransi | 7 Des 2026 | CFG-PU06 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 9 | Bila pajak penghasilan dipotong, baik oleh pelanggan dari pembayaran ke kita maupun oleh kita dari tagihan kontraktor, bagaimana sisanya dicatat? Mohon satu contoh perhitungan | Sementara sisa sebesar PPh dikurangi lewat jurnal manual. Sisa faktur kontraktor bisa tampak belum lunas padahal sudah dibayar | Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- PT mana yang PKP: [Struktur organisasi](../organisasi/keputusan.md#perlu-dijawab) nomor 1

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Mencatat uang muka, booking fee, dan DP selama fiturnya belum ada | Accounting membuat voucher jurnal, dengan nama pelanggan dan nomor pesanan atau unit di keterangan. Rincian per pelanggan tetap dijaga di buku piutang yang berjalan |
| Pembatalan unit selain rumah, misalnya wisata dan makam | Memakai aturan PP 12/2021 yang sama, sampai Legal menyatakan lain. PP itu hanya mengatur rumah tunggal, rumah deret, dan rumah susun |
| Pembatalan faktur dan pembayaran yang sudah disahkan | Tidak ada tombol batal. Faktur dikoreksi lewat nota retur, pembayaran lewat jurnal balik |
| Pelanggan yang membayar tunai | Yang dicatat hanya uang yang masuk lewat rekening bank |
| Bukti transfer (OQ-FIN-28) | Diunggah Finance |
| SOP-34 sampai SOP-37 | Dipakai sebagai acuan langkah. Statusnya masih draft |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Fitur uang muka pelanggan, termasuk PPN-nya (menyusul setelah go-live) | Dijurnal manual oleh Accounting. Saldo uang muka per pelanggan belum bisa dilihat di sistem |
| Kolom potongan pembatalan properti | Sementara ditulis di keterangan pembayaran |
| Voucher Pengeluaran baru ada setelah tahap SPK | Sementara itu pembayaran pemasok dibuat langsung dari faktur yang sudah diperiksa Accounting |
| Urutan pembangunan faktur dan rekening bank | Pembayaran baru bisa dipakai setelah daftar rekening per PT selesai |
| Jurnal pengembalian uang ke pelanggan | Menahan pengembalian uang setelah barang diretur. Potong piutang tetap bisa |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/faktur-pembayaran/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md), [DOC-24](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/arsitektur/Usulan-Modul-Workflow_DOC-24.md) §18, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
