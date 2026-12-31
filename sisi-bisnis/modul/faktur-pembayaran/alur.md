# Faktur dan pembayaran (M14): alur

Modul ini mengurus tagihan dan uangnya: faktur ke pelanggan, faktur dari pemasok, uang masuk, dan uang keluar. Setiap pembayaran menunjuk faktur yang dilunasi, sehingga sisa piutang dan utang per PT selalu terlihat. Tidak ada uang keluar sebelum diperiksa Accounting dan disetujui. Tagihan pemasok, kontraktor, dan biaya hanya dibayar dari Voucher Pengeluaran yang sudah diotorisasi.

| | |
|---|---|
| Dipakai oleh | Accountant, Finance/Kasir, Finance Manager dan Finance Controller sebagai penyetuju, Staf dan SPV Procurement yang memasukkan faktur pemasok, serta Treasury Grup (dipegang Finance HO) untuk pencocokan bank |
| Kapan | Setiap barang atau jasa ditagih, setiap faktur pemasok datang, dan setiap uang masuk atau keluar. Pembayaran berjalan dalam siklus harian |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Accountant<br/>Terbitkan faktur ke pelanggan"] --> B["Finance<br/>Catat uang masuk dan pilih fakturnya"]
    B --> B3["Finance Manager<br/>Setujui"]
    C["Procurement atau Accountant<br/>Masukkan faktur pemasok dan fotonya"] --> D["Accountant lain<br/>Cocokkan dan sahkan faktur"]
    D --> E["Voucher Pengeluaran<br/>Diperiksa Accounting, diotorisasi Finance"]
    E --> F["Finance<br/>Buat pembayaran dari voucher,<br/>potong PPh bila kontraktor"]
    F --> I["Finance transfer dan unggah bukti.<br/>Accounting mencatat di jurnal"]
    P["Finance<br/>Kembalikan uang pelanggan"] --> Q["Accounting periksa,<br/>Finance Manager setujui"]
    Q --> I
    B3 --> J["Treasury Grup (Finance HO)<br/>Cocokkan dengan rekening koran"]
    I --> J
```

Pembayaran boleh bertahap. Tagihan dan pengembalian uang mulai Rp 50.000.000 juga disetujui Finance Controller. Cara membuat vouchernya ada di [Voucher Pengeluaran](../spk-pengeluaran/alur.md).

Langkah di bawah disalin dari SOP yang masih **draft**. Yang belum final: faktur jasa tanpa pesanan, tarif pajak dari konsultan, dan nama penyetuju tiap PT. Nomor akunnya masih dapat diganti Accounting sebelum 1 April 2027. Lihat [keputusan.md](keputusan.md#perlu-dijawab).

## Siklus pembayaran harian (DRAFT)

_SOP-34_

> **Status: Draft dari discovery Finance 8 Des 2026** ([DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) §3.2). Jam di bawah adalah **praktik berjalan**, bukan aturan yang menolak: jam 10.00 hanya pengingat yang dapat diatur (CFG-B15, OQ-FIN-11 ditutup 17 Des 2026, DOC-25 K16). Pembuat Payment Entry: **Finance** (`FINANCE_OFFICER`, ditetapkan 12 Des 2026, OQ-FIN-08; nama role Perlu konfirmasi).

| Item | Isi |
|---|---|
| Tujuan | Memproses pengajuan pembayaran dari cabang, Purchasing, dan departemen dalam satu siklus harian yang terdokumentasi lengkap. |
| Pelaksana | Pengaju (cabang/store, Purchasing, departemen); Finance HO (merangkum, memeriksa kelengkapan, membayar); Approver sesuai alur persetujuan (praktik berjalan: penyetuju Finance); Accounting (mencatat dan memverifikasi dokumen). |
| Frekuensi/pemicu | Setiap hari kerja. |
| Prasyarat | Dokumen dasar sudah ada di sistem: Purchase Invoice terverifikasi (utang vendor, SOP-29), Belanja Langsung (SOP-30), atau dokumen lain yang disepakati. Rekening pembayar milik PT yang sama. |
| Menu | Home → Approval Inbox (SCR-13); Accounting → Payment Entry (SCR-39) |

**Langkah**

| Waktu (praktik berjalan) | Langkah |
|---|---|
| Sebelum 10.00 | 1. Pengaju melengkapi dokumen dasar di sistem dan **mengunggah semua lampiran** (voucher, PO, invoice, bukti pendukung) pada dokumen yang sama. Pengajuan setelah jam itu tetap diterima; sistem hanya mengingatkan. |
| ±10.30 | 2. Finance HO memeriksa kelengkapan lampiran dan merangkum daftar bayar hari itu. Dokumen tidak lengkap dikembalikan dengan alasan. Untuk yang lengkap, Finance (`FINANCE_OFFICER`) membuat Payment Entry dari tab **Siap dibayar** di Voucher Pengeluaran (SOP-41), memilih rekening PT pembayar, lalu mengajukannya. Untuk **kontraktor**, periksa jenis jasa (pelaksana, atau perencana dan pengawas) serta baris potongan PPh: tarif mengikuti sertifikat yang masih berlaku, dan dasarnya uang yang dibayar sebelum PPN. Transfer sebesar jumlah setelah potongan (DOC-25 K48). |
| Sebelum approval | 3. **Accounting memverifikasi semua pengeluaran:** tagihan dan belanja langsung diverifikasi di Voucher Pengeluaran (SOP-41); selainnya, misalnya pengembalian uang pelanggan, Accounting memverifikasi Payment Entry (`payment_entry.verify`). Payment Entry dari Voucher Pengeluaran yang sudah diverifikasi tidak diperiksa lagi (DOC-25 K6). Tidak ada batas waktu pemeriksaan yang mengunci (OQ-FIN-25 ditutup 17 Des 2026). |
| ±30 menit | 4. Approver membuka **Approval Inbox**, menyetujui atau menolak **dengan alasan**. Pengaju tidak boleh menyetujui pengajuannya sendiri (SOD-01), kecuali DBO: pengajuan DBO otomatis disetujui pada langkah DBO. Tagihan **mulai Rp 50.000.000** termasuk PPN juga menunggu **Finance Controller** (DOC-25 K67, K98), jadi ajukan lebih pagi. |
| 11.00–12.00 | 5. Finance mentransfer hanya pengeluaran yang sudah diverifikasi dan disetujui. |
| Setelah bayar | 6. Unggah bukti transfer ke Payment Entry. Accounting mencatat (posting). Rekonsiliasi bank oleh Treasury Grup (SOP-21). Untuk kontraktor, isi nomor bukti potong setelah terbit. Setiap bulan cocokkan **Daftar PPh dipotong** dengan saldo akun utang PPh sebelum disetor. |

| Item | Isi |
|---|---|
| Kontrol | Satu Payment Entry hanya untuk satu PT; rekening PT lain ditolak (ACC-VAL-039). Approval tidak boleh menambah tahap yang tidak perlu karena siklus harian ketat. |
| Hasil | Setiap pembayaran punya dokumen dasar, lampiran, keputusan approval beralasan, dan bukti bayar di satu tempat. |
| Belum tersedia | Jadwal bayar per kategori: usulan BREQ-027, belum di baseline. Pengeluaran tanpa PO memakai Belanja Langsung dan Voucher Pengeluaran (SOP-30, SOP-41). |
| Referensi | DOC-23 §3.2, FIN-G-01–04; FD-09; SOP-06, SOP-21, SOP-29, SOP-30, SOP-41 |

## Mengembalikan uang pelanggan

_Dari FSD R-33.7 dan DOC-25 K64, K67. Belum ada SOP tersendiri._

Dipakai bila pelanggan lebih bayar. Uang pembeli unit yang batal mengikuti SOP-35 di [Penjualan unit](../penjualan-unit/alur.md).

1. Finance membuat Payment Entry pengembalian dengan pelanggan, akun 2123, jumlah, dan alasannya.
2. Accounting memeriksa, lalu Finance Manager menyetujui. Mulai Rp 50.000.000, Finance Controller juga menyetujui.
3. Finance mentransfer dan mengunggah buktinya. Accounting mempostingnya.

**Contoh (karangan):** pelanggan membayar Rp 12.000.000 untuk faktur Rp 10.000.000. Rp 10.000.000 melunasi fakturnya, dan Rp 2.000.000 tercatat di 2123 sampai dikembalikan.

## Memuat faktur yang belum lunas saat go-live

_Dari DOC-25 K49, K57, K63, dan K64._

| Keadaan | Cara memuatnya |
|---|---|
| Faktur pemasok atau pelanggan yang belum lunas | Satu per satu sebesar sisanya, bukan total. Faktur yang sama ditolak bila dimuat dua kali |
| Faktur yang dicicil | Satu baris per angsuran yang belum lunas. Pembayaran berikutnya masuk ke angsuran tertua dulu |
| Pelanggan yang lebih bayar | Dibereskan dulu di buku lama. Sisanya dimuat sebagai total di akun 2123 |
| Salah impor | Dibatalkan utuh dengan alasan dan persetujuan Finance Controller, lalu dimuat ulang |

## Penerimaan yang pengirimnya belum teridentifikasi (DRAFT)

_SOP-36_

> **Status: Draft** (DOC-23 FIN-AS-14, FIN-G-06). Akun penampung **2170 Penerimaan belum teridentifikasi** disetujui 16 Des 2026 (DOC-25 TA-02), tetapi kodenya masih usulan sampai workshop COA. Lama maksimalnya diisi Finance di CFG-B14 dan hanya memunculkan peringatan (DOC-25 K17, OQ-FIN-32). Sampai akunnya ditetapkan, langkah di bawah tetap berlaku. Jangan memposting penerimaan ke project atau pelanggan tebakan.

**Langkah**

1. Pada **Cash & Bank → Bank Statement & Matching** (SOP-21), biarkan mutasi masuk yang belum dikenali berstatus **UNMATCHED**.
2. Kirim rincian mutasi (tanggal, nominal, berita transfer) ke Sales Admin untuk diidentifikasi dari invoice atau data transaksi.
3. Setelah pelanggan dan project jelas, catat penerimaan (SOP-35 atau Payment Entry piutang) lalu **Cocokkan** dengan baris rekening koran.
4. Mutasi yang belum teridentifikasi menahan tanda tangan rekonsiliasi (ACC-VAL-038). Laporkan ke Finance HO sebelum tutup buku.

## Transaksi pribadi di lokasi unit bisnis (KEBIJAKAN, DRAFT)

_SOP-37_

> Dari discovery Finance (FIN-AS-83). Perlu disahkan sebagai kebijakan tertulis.

1. Transaksi dicatat untuk PT yang **secara ekonomi** bertransaksi, bukan berdasarkan lokasi. Penjualan pribadi di lokasi Gym (mis. vitamin, dana masuk rekening pribadi) **bukan** pendapatan PT Gym dan tidak dicatat di buku PT.
2. Hanya dana yang masuk ke rekening PT yang dicatat sebagai penerimaan PT. Satu voucher hanya untuk satu PT (D-ORG-15).
3. Temuan transaksi pribadi yang tercampur dilaporkan ke Finance HO.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Penjualan unit properti: booking, uang muka, angsuran, dan pembatalan | [Penjualan unit](../penjualan-unit/alur.md) (M18) |
| Pesanan pelanggan, pengiriman, dan barang kembali | [Penjualan umum](../penjualan/alur.md) (M15), setelah go-live |
| Pesanan ke pemasok, penerimaan barang, dan belanja langsung | [Pembelian](../pembelian/alur.md) (M14) |
| Voucher Pengeluaran, tagihan kontraktor, dan biaya tanpa PO seperti sewa, listrik, dan setoran pajak | [Voucher Pengeluaran dan SPK](../spk-pengeluaran/alur.md) (M17) |
| Daftar rekening, impor rekening koran, dan rekonsiliasi | [Bank](../bank/alur.md) (M11) |
| BPJS, dan PPh selain kontraktor | Jurnal manual oleh Accounting, di [Voucher](../voucher/alur.md) |
| Bukti potong PPh dan pelaporan ke Coretax | Setelah go-live. Sementara dibuat Accounting di luar sistem |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-34, SOP-36, SOP-37. SOP-35 ada di [Penjualan unit](../penjualan-unit/alur.md). Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/faktur-pembayaran/spec.md).
