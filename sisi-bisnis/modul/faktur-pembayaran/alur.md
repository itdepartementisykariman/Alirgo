# Faktur dan pembayaran (M14, M15): alur

Modul ini mengurus tagihan dan uangnya: faktur ke pelanggan, faktur dari pemasok, uang masuk, dan uang keluar. Setiap pembayaran menunjuk faktur yang dilunasi, sehingga sisa piutang dan utang per PT selalu terlihat. Tidak ada uang keluar sebelum diperiksa Accounting dan disetujui.

| | |
|---|---|
| Dipakai oleh | Accountant, Finance/Kasir, Finance Manager sebagai penyetuju, Staf dan SPV Procurement yang memasukkan faktur pemasok, serta Treasury Grup untuk pencocokan bank |
| Kapan | Setiap barang atau jasa ditagih, setiap faktur pemasok datang, dan setiap uang masuk atau keluar. Pembayaran berjalan dalam siklus harian |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Accountant<br/>Terbitkan faktur ke pelanggan"] --> B["Finance<br/>Catat uang masuk dan pilih fakturnya"]
    C["Procurement atau Accountant<br/>Masukkan faktur pemasok dan fotonya"] --> D["Accountant lain<br/>Cocokkan dan sahkan faktur"]
    D --> E["Finance<br/>Buat pembayaran"]
    E --> F{"Semua dari faktur<br/>yang sudah disahkan?"}
    F -->|Tidak| G["Accounting<br/>Periksa pembayarannya"]
    G --> H["Finance Manager<br/>Setujui"]
    F -->|Ya| H
    B --> H
    H --> I["Finance transfer dan unggah bukti.<br/>Accounting mencatat di jurnal"]
    I --> J["Treasury Grup<br/>Cocokkan dengan rekening koran"]
```

Untuk uang masuk, langkah transfer dilewati karena uangnya sudah ada di rekening. Pembayaran boleh bertahap.

Langkah di bawah disalin dari SOP, dan keempatnya masih **draft**. Yang belum final: penyetuju per nilai, nomor akun untuk booking fee, DP, dan uang masuk yang belum dikenal. Lihat [keputusan.md](keputusan.md#perlu-dijawab).

## Siklus pembayaran harian (DRAFT)

_SOP-34_

> **Status: Draft dari discovery Finance 8 Des 2026** (DOC-23 §3.2). Jam di bawah adalah **praktik berjalan**. Jam 10.00 hanya pengingat yang bisa diatur, bukan batas yang menolak (17 Des 2026, DOC-25 K16). Pembuat Payment Entry: **Finance** (`FINANCE_OFFICER`, ditetapkan 12 Des 2026, OQ-FIN-08; nama role Perlu konfirmasi).

| Item | Isi |
|---|---|
| Tujuan | Memproses pengajuan pembayaran dari cabang, Purchasing, dan departemen dalam satu siklus harian yang terdokumentasi lengkap. |
| Pelaksana | Pengaju (cabang/store, Purchasing, departemen); Finance HO (merangkum, memeriksa kelengkapan, membayar); Approver sesuai Approval Rule (praktik berjalan: Pak Bun); Accounting (mencatat dan memverifikasi dokumen). |
| Frekuensi/pemicu | Setiap hari kerja. |
| Prasyarat | Dokumen dasar sudah ada di sistem: Purchase Invoice terverifikasi (utang vendor, SOP-29), Belanja Langsung (SOP-30), atau dokumen lain yang disepakati. Rekening pembayar milik PT yang sama. |
| Menu | Home → Approval Inbox (SCR-13); Accounting → Payment Entry (SCR-39) |

**Langkah**

| Waktu (praktik berjalan) | Langkah |
|---|---|
| Sebelum 10.00 | 1. Pengaju melengkapi dokumen dasar di sistem dan **mengunggah semua lampiran** (voucher, PO, invoice, bukti pendukung) pada dokumen yang sama. Pengajuan setelah jam itu tetap diterima; sistem hanya mengingatkan. |
| ±10.30 | 2. Finance HO memeriksa kelengkapan lampiran dan merangkum daftar bayar hari itu. Dokumen tidak lengkap dikembalikan dengan alasan. Untuk yang lengkap, Finance (`FINANCE_OFFICER`) membuat Payment Entry dari dokumen dasar, memilih rekening PT pembayar, lalu mengajukannya. |
| Sebelum approval | 3. **Accounting memverifikasi semua pengeluaran:** utang pemasok sudah terverifikasi di Purchase Invoice; selainnya Accounting memverifikasi Payment Entry (`payment_entry.verify`). Payment Entry dari Voucher Pengeluaran yang sudah diverifikasi tidak diperiksa lagi (DOC-25 K6). Tidak ada batas waktu pemeriksaan yang mengunci (OQ-FIN-25 ditutup 17 Des 2026). |
| ±30 menit | 4. Approver membuka **Approval Inbox**, menyetujui atau menolak **dengan alasan**. Pengaju tidak boleh menyetujui pengajuannya sendiri (SOD-01), kecuali DBO: pengajuan DBO otomatis disetujui pada langkah DBO. |
| 11.00–12.00 | 5. Finance mentransfer hanya pengeluaran yang sudah diverifikasi dan disetujui. |
| Setelah bayar | 6. Unggah bukti transfer ke Payment Entry. Accounting mencatat (posting). Rekonsiliasi bank oleh Treasury Grup (SOP-21). |

| Item | Isi |
|---|---|
| Kontrol | Satu Payment Entry hanya untuk satu PT; rekening PT lain ditolak (ACC-VAL-039). Approval tidak boleh menambah tahap yang tidak perlu karena siklus harian ketat. |
| Hasil | Setiap pembayaran punya dokumen dasar, lampiran, keputusan approval beralasan, dan bukti bayar di satu tempat. |
| Belum tersedia | Payment Request umum untuk pengeluaran non-PO (operasional, reimbursement) dan jadwal bayar per kategori: usulan BREQ-027, belum di baseline. Sementara gunakan dokumen yang ada (Purchase Invoice, Belanja Langsung). |
| Referensi | DOC-23 §3.2, FIN-G-01–04; FD-09; SOP-06, SOP-21, SOP-29, SOP-30 |

## Penerimaan booking fee dan DP sebelum PPJB (DRAFT)

_SOP-35_

> **Status: Draft dari discovery Finance 8 Des 2026** (DOC-23 §3.1). Prinsipnya sudah jelas: **booking fee dan DP belum pendapatan selama PPJB belum ditandatangani**. Penerimaan dicatat langsung di ERP per pelanggan: sebelum PPJB ke akun titipan **2121**, setelah PPJB ke uang muka **2122** (diputuskan 17 Des 2026, DOC-25 K19; kode akun usulan). Bila pembeli batal, uangnya dikembalikan dengan potongan. Pemicu pengakuan pendapatan dan status PPJB di sistem masih menunggu Accounting (OQ-FIN-07, BREQ-026).
>
> **Saat go-live (DOC-25 K24):** fitur uang muka di Payment Entry belum ada. Sebagai ganti langkah 2, Accounting membuat voucher jurnal D Bank / K 2121 atau 2122 dengan nama pelanggan dan nomor unit di keterangan, dan rincian per pelanggan tetap dicatat di buku piutang (**Usulan**).

| Item | Isi |
|---|---|
| Tujuan | Mencatat penerimaan pelanggan sebelum PPJB tanpa mengakuinya sebagai pendapatan. |
| Pelaksana | Finance HO (verifikasi dan pencatatan penerimaan); Sales Admin (identifikasi pelanggan); Accounting (pengakuan setelah PPJB). |
| Frekuensi/pemicu | Setiap penerimaan booking fee, DP, atau angsuran. |
| Prasyarat | Pelanggan terdaftar (SOP-27); Sales Order atau dokumen penjualan tersedia. |
| Menu | Accounting → Payment Entry (SCR-39) |

**Langkah (interim, memakai fitur baseline)**

1. Cocokkan bukti transfer dengan mutasi bank. Bila pengirim tidak jelas, ikuti SOP-36.
2. Buat **Payment Entry penerimaan uang muka** terhadap dokumen penjualan pelanggan. Sistem mencatat D Bank / K **2121** sebelum PPJB, atau K **2122** setelah PPJB (FR-SL-006; kode usulan). Jangan membuat Sales Invoice sebelum PPJB ditandatangani.
3. Catat di keterangan: jenis penerimaan (booking fee / DP / angsuran), nomor unit/blok, dan status PPJB.
4. Setelah PPJB ditandatangani, Accounting memproses penjualan sesuai kebijakan yang disepakati, dan uang muka dialokasikan ke faktur.

| Item | Isi |
|---|---|
| Belum tersedia | Status booking/PPJB di sistem dan cetak kuitansi (DOC-22 F-08). Sementara status PPJB tetap dipantau di buku piutang yang berjalan. |
| Referensi | DOC-23 §3.1, FIN-G-05, FIN-G-07; FR-SL-006, BR-OPS-024 |

### Bila pembelian dibatalkan

Dasarnya PP 12/2021 Pasal 22H dan 22L (DOC-25 K19).

| Keadaan | Yang dikembalikan ke pembeli |
|---|---|
| Developer lalai memenuhi jadwal | Seluruhnya |
| Sebelum PPJB, pembeli batal sendiri | Yang diterima dikurangi potongan **paling rendah 20%** dan pajak yang sudah diperhitungkan |
| Sebelum PPJB, KPR ditolak bank | Yang diterima dikurangi potongan **10%** dan pajak yang sudah diperhitungkan |
| Setelah PPJB karena kelalaian pembeli, sudah bayar sampai 10% harga | Tidak ada; seluruhnya menjadi hak developer |
| Setelah PPJB karena kelalaian pembeli, sudah bayar lebih dari 10% harga | Yang diterima dikurangi 10% dari harga transaksi |

1. Minta surat pembatalan tertulis dari pembeli. Pengembalian sebelum PPJB paling lambat **30 hari kalender** sejak surat itu ditandatangani; terlambat dikenai denda 1 per mil per hari.
2. Finance menetapkan persen potongan sesuai tabel dan perjanjian dengan pembeli, lalu membuat Payment Entry refund. Tulis alasan batal dan potongannya di keterangan.
3. Accounting memverifikasi (`payment_entry.verify`), lalu pembayaran disetujui dan ditransfer (FSD R-33.7).
4. Accounting mencatat potongannya: D 2121 atau 2122 / K pendapatan lain-lain (akun ditetapkan di workshop COA).

**Contoh:** booking fee Rp 5.000.000, pembeli batal sendiri sebelum PPJB. Potongan 20% = Rp 1.000.000, dikembalikan Rp 4.000.000 (belum termasuk pajak).

> **Perlu konfirmasi Legal:** PP 12/2021 mengatur rumah tunggal, rumah deret, dan rumah susun. Pastikan aturan yang dipakai untuk unit selain rumah (mis. wisata dan makam), dan samakan klausul pembatalan di formulir booking dan PPJB.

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
| Pesanan pelanggan, pengiriman, dan barang kembali | [Penjualan](../penjualan/alur.md) (M15) |
| Pesanan ke pemasok, penerimaan barang, dan belanja langsung | [Pembelian](../pembelian/alur.md) (M14) |
| Pembayaran kontraktor, Voucher Pengeluaran, dan biaya tanpa PO seperti sewa, listrik, dan setoran pajak | [SPK dan Voucher Pengeluaran](../spk-pengeluaran/alur.md) (M17) |
| Daftar rekening, impor rekening koran, dan rekonsiliasi | [Bank](../bank/alur.md) (M11) |
| Pencatatan PPh dan BPJS | Jurnal manual oleh Accounting, di [Voucher](../voucher/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-34, SOP-35, SOP-36, SOP-37. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/faktur-pembayaran/spec.md).
