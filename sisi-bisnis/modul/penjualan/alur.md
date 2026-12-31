# Penjualan umum (M15): alur

> **Setelah go-live.** Penjualan barang dan jasa umum ditunda sampai sesudah 29 Maret 2027 (DOC-25 K35 dan K98; diputuskan tim proyek, terbuka untuk koreksi manajemen). Alur di bawah belum dipakai dan layarnya belum dibangun.
>
> **Yang dipakai saat go-live:** penjualan unit properti di [Penjualan unit](../penjualan-unit/alur.md). Faktur ke pelanggan dan penerimaan uang tetap dikerjakan Accounting dan Finance di [Faktur dan pembayaran](../faktur-pembayaran/alur.md).

Modul ini mengurus penjualan sejak pelanggan memesan sampai barang dikirim: penawaran, pesanan, surat jalan, dan barang kembali. Harga dan batas kredit diperiksa sebelum pesanan sah. Saat barang keluar, stok berkurang dan harga pokoknya langsung tercatat di PT dan project yang menjual.

| | |
|---|---|
| Dipakai oleh | Staf Penjualan, Supervisor Lokasi, DBO, Staf Gudang, Kepala Gudang, dan Accountant untuk faktur |
| Kapan | Setiap ada pesanan pelanggan, setiap barang dikirim, dan setiap ada barang kembali |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Staf Penjualan<br/>Buat pesanan"] --> B{"Harga di bawah daftar,<br/>atau batas kredit diblokir?"}
    B -->|"Harga"| C["Supervisor Lokasi<br/>Setujui atau tolak"]
    B -->|"Kredit"| K["DBO<br/>Setujui atau tolak"]
    C -->|"Diskon di atas batas"| K
    C -->|Ditolak| A
    K -->|Ditolak| A
    C -->|Disetujui| D["Pesanan sah,<br/>stok disisihkan"]
    K -->|Disetujui| D
    B -->|Tidak| D
    D --> E["Staf Gudang<br/>Kirim barang dan buat surat jalan"]
    E --> F["Accountant<br/>Buat faktur dari surat jalan"]
    F --> G["Finance<br/>Catat uang masuk (modul lain)"]
    E -->|"Barang kembali"| H["Supervisor Lokasi atau Kepala Gudang<br/>Catat retur dari surat jalan asal"]
```

Barang boleh dikirim bertahap, dan faktur mengikuti barang yang sudah dikirim. Jasa tidak punya surat jalan, jadi fakturnya langsung dari pesanan. Bila pembuat pesanannya Supervisor Lokasi, atau lokasinya tidak punya Supervisor, keputusannya langsung di DBO.

Langkah di bawah disalin dari SOP. Yang belum final: unit bisnis mana yang memakainya, penjualan kasir gym, dan bentuk cetak dokumennya. Lihat [keputusan.md](keputusan.md#perlu-dijawab).

## Penjualan

_SOP-28_

> **Setelah go-live (26 Des 2026, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** SOP ini belum dipakai saat go-live. Untuk penjualan unit properti pakai **SOP-35**; faktur dan penerimaan lain tetap dikerjakan Accounting dan Finance.

| Item | Isi |
|---|---|
| Tujuan | Mencatat pesanan, pengiriman, faktur, dan penerimaan pembayaran penjualan sehingga stok, HPP, piutang, dan pendapatan tercatat otomatis per PT dan project. |
| Pelaksana | `SALES_USER` (Sales Order); `SALES_MANAGER` = Supervisor Lokasi (Sales Manager) (persetujuan harga sampai batas, retur, tutup SO); `STOCK_USER` (Delivery Note); `ACCOUNTANT` (Sales Invoice); `FINANCE_OFFICER` (Payment Entry); `APPROVER` (persetujuan Payment Entry); `BU_APPROVER` (DBO: harga di atas batas dan override kredit) |
| Frekuensi/pemicu | Setiap pesanan pelanggan. |
| Prasyarat | Customer, Item, dan Price List aktif dan diizinkan untuk PT; project ditugaskan ke PT; gudang milik PT; periode OPEN. |
| Menu | Sales → Quotation (SCR-46, P1), Sales Order (SCR-47), Delivery Note (SCR-48); Accounting → Sales Invoice (SCR-37), Payment Entry (SCR-39) |

**Langkah**

*A. Sales Order*

1. Pilih Company (mis. PT C1a), buka **Sales → Sales Order → Baru**, atau **Buat SO** dari Quotation.
2. Isi header: pelanggan, project ("Sub BU 2.1 - Project C1"), gudang (`C1A-UTAMA`), tanggal kirim. Price list, syarat bayar, dan PPN (CFG-P07) terisi otomatis.
3. Isi barang dan qty. Harga di bawah price list membuat SO masuk status **Menunggu Persetujuan Harga**.
4. Klik **Submit**. Bila batas kredit terlampaui: mode Peringatan → baca peringatan lalu lanjutkan; mode Blokir → SO menunggu override.
5. Supervisor Lokasi (Sales Manager), bukan pembuat SO, membuka Approval Inbox lalu menyetujui atau menolak harga dengan alasan. Diskon di atas batas CFG-SL08 dan pelampauan batas kredit dilanjutkan ke **DBO**.

*B. Delivery Note*

6. Staf Gudang: dari SO klik **Buat Delivery Note**, ubah qty bila kirim parsial, pilih batch bila barang ber-batch (saran FEFO).
7. Klik **Submit**. Barang boleh dikirim sebelum atau sesudah pelanggan membayar. Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka (saat go-live lewat voucher jurnal, DOC-25 K24), dan Sales Invoice tetap terbit setelah DN (DOC-25 K22). Stok berkurang dan sistem memposting D 5120 HPP / K 1150 pada rate valuasi. Contoh: 60 BTL @ Rp 3.200 → Rp 192.000 project C1.

*C. Faktur (Accounting) dan pembayaran (Finance)*

8. Accountant: dari DN (barang stok) atau dari SO (jasa), klik **Buat Sales Invoice**. Periksa pratinjau jurnal D 1120 / K 4130 atau 4110 / K 2130, lalu submit. Voucher diposting otomatis.
9. Saat pelanggan membayar, buat **Payment Entry** penerimaan dari rekening PT yang terdaftar untuk project, alokasikan ke faktur, ajukan sesuai aturan approval (SOP-06), lalu posting. Rekonsiliasi dilakukan Treasury Grup (SOP-21).

*D. Retur dan penutupan*

10. Barang kembali: dari DN asal klik **Buat Retur**, pilih gudang asal (layak jual) atau gudang barang rusak (mis. `C1A-RUSAK`), submit (D 1150 / K 5120 pada rate DN asal). Bila sudah difaktur, Accountant membuat Credit Note dari SI asal.
11. **Refund** (hanya bila SI asal sudah lunas dan uang dikembalikan): Finance (`FINANCE_OFFICER`) membuat Payment Entry refund, Accounting memverifikasinya (`payment_entry.verify`), lalu disetujui dan dibayar (FSD R-33.7). Bila SI asal belum lunas, Credit Note cukup mengurangi piutang; bila dicatat sebagai saldo kredit pelanggan, tidak ada uang keluar.
12. Sisa SO yang tidak akan dikirim: **Close** dengan alasan. **Cancel** hanya bila belum ada DN/SI aktif.

| Item | Isi |
|---|---|
| Kontrol | Project ditugaskan ke PT (OPS-VAL-015); gudang milik PT dan mengizinkan project (OPS-VAL-007, OPS-VAL-028). Qty DN ≤ sisa SO + CFG-SL06 (OPS-VAL-018); stok tidak boleh negatif (OPS-VAL-017). DN wajib sebelum SI barang stok (CFG-SL02, OPS-VAL-025), juga bila pelanggan sudah membayar. Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka (DOC-25 K22). Pembuat SO tidak dapat menyetujui harga atau kredit SO sendiri (OPS-SOD-06, OPS-SOD-07, ACC-VAL-013). Koreksi dokumen Submitted lewat Cancel (buku stok dan jurnal dibalik) atau retur. |
| Hasil | Stok, HPP, piutang, pendapatan, dan kas tercatat per PT dan project; status SO berjalan dari To Deliver and Bill sampai Completed. |
| Referensi | FD-35, FD-41, FD-33; SCR-46–SCR-48, SCR-37, SCR-39; FR-SL-001–FR-SL-015; BR-OPS-001–BR-OPS-013; CFG-SL01–SL07; Process Flow §6C.2 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-017 | Stok di gudang dan project tidak cukup. Periksa kartu stok, tunggu penerimaan, atau kirim parsial. |
| OPS-VAL-021 | Harga di bawah price list belum disetujui. Minta Supervisor Lokasi menyetujui, atau DBO bila di atas batas. |
| OPS-VAL-022 | Batas kredit pelanggan di PT terlampaui (mode blokir). Minta override atau tagih piutang terbuka. |
| OPS-VAL-025 | Faktur barang stok harus dibuat dari Delivery Note (atau dari Purchase Receipt untuk pembelian). Pengecualian: PO bertermin CBD. Bila pelanggan sudah membayar, catat uangnya sebagai uang muka, kirim barang, lalu terbitkan faktur. |
| OPS-VAL-037 | Posting GL ditolak; baca kode ACC-VAL yang ditampilkan (mis. ACC-VAL-003 periode tertutup). |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Pemeriksaan faktur, uang muka, penerimaan uang, dan pengembalian uang ke pelanggan | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Penjualan unit properti, PPJB, dan angsuran | [Penjualan unit](../penjualan-unit/alur.md) (M18), ikut go-live |
| Pindah barang ke PT lain dalam grup, opname, dan barang rusak di gudang | [Stok](../stok/alur.md) (M13, M16) |
| Daftar pelanggan, barang, daftar harga, dan batas kredit | [Master data](../master-data/alur.md) (M12) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-28. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/penjualan/spec.md).
