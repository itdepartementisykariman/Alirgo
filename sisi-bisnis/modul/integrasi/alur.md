# Integrasi dan rekonsiliasi transaksi (M8): alur

Dokumen di gudang, pembelian, dan penjualan harus ikut tercatat di pembukuan tanpa diketik ulang. Modul ini menghubungkan keduanya, menjaga agar satu dokumen tidak tercatat dua kali, dan mencocokkan hasilnya sebelum tutup buku.

| | |
|---|---|
| Dipakai oleh | Finance Administrator (memantau transaksi yang gagal) dan Controller (mencocokkan dokumen dengan pembukuan). Accountant dan auditor bisa melihat |
| Kapan | Otomatis setiap dokumen operasional diajukan atau dibatalkan. Pemantauan setiap hari. Pencocokan minimal sebulan sekali sebelum tutup buku |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Staf gudang, pembelian, atau penjualan<br/>Ajukan dokumen"] --> B{"Data lolos<br/>pemeriksaan pembukuan?"}
    B -->|Tidak| C["Dokumen tetap draft,<br/>pesan kesalahan tampil"]
    C --> A
    B -->|Ya| D["Sistem mencatat stok dan jurnal<br/>pada saat yang sama"]
    D --> E["Controller<br/>Cocokkan dokumen dengan pembukuan"]
    E --> F{"Ada yang hilang<br/>atau beda nilai?"}
    F -->|Ya| G["Pemilik modul<br/>Perbaiki dokumen asalnya"]
    G --> E
    F -->|Tidak| H["Siap tutup buku"]
```

Diagram ini untuk modul di dalam ERP. Transaksi dari sistem luar, bila nanti ada, masuk lewat jalur terpisah yang bisa gagal dan dicoba ulang. Langkah penanganan pesan gagal di bawah berlaku untuk jalur itu. Sistem luar mana yang dipakai belum diputuskan. Lihat [keputusan.md](keputusan.md) nomor 1 dan 2.

Saat go-live, dokumen penjualan yang masuk adalah faktur penjualan dan penjualan unit. Surat jalan ke pelanggan menyusul (DOC-25 K35). Stok gym tetap dicatat di sistem GFC sampai ringkasan kasir hariannya siap. Usulannya, selama masa itu Accounting HO menjurnal rekap persediaan gym sebulan sekali ke akun 1151 (DOC-25 K43, K91).

## Monitoring dan penanganan pesan integrasi

_SOP-14_

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap transaksi yang masuk lewat integrasi berhasil diposting atau ditindaklanjuti. Status gagal dan **Coba Ulang** hanya muncul untuk sumber luar (API). Dokumen modul ERP yang ditolak Accounting langsung dibatalkan dan tetap Draft, lalu diperbaiki di dokumennya (DOC-09 R-17.7). |
| Pelaksana | Finance Administrator (`integration.monitor`, `integration.retry`) |
| Frekuensi/pemicu | Harian; segera saat ada notifikasi pesan gagal melebihi ambang. |
| Prasyarat | — |
| Menu | Integration → Integration Monitor (SCR-21) |

**Langkah**

1. Buka **Integration → Integration Monitor**.
2. Filter **Status** = TECHNICAL_FAILURE, QUARANTINED, VALIDATION_FAILED, lalu rentang tanggal terima.
3. Buka pesan untuk melihat payload ringkas, riwayat percobaan, error, dan correlation ID.
4. Tindakan sesuai status:

| Status | Arti | Tindakan |
|---|---|---|
| RECEIVED | Diterima, sedang diproses | Pantau; bila lama tidak berubah, laporkan ke Service Desk |
| PENDING_APPROVAL | Voucher menunggu approval | Ingatkan approver (SOP-06) |
| POSTED | Berhasil | Tidak perlu tindakan |
| VALIDATION_FAILED | Data dari modul operasional ERP tidak valid | Beri tahu pemilik modul operasional ERP untuk memperbaiki data dan mengirim ulang dengan idempotency key baru; klik **Tandai Ditindaklanjuti** dengan catatan |
| TECHNICAL_FAILURE | Gangguan teknis | Klik **Coba Ulang**; bila tetap gagal, laporkan correlation ID ke Service Desk |
| QUARANTINED | Company/sumber tidak sah | Laporkan ke pemilik modul operasional ERP dan Service Desk; klik **Tandai Ditindaklanjuti** |
| REJECTED | Ditolak approver | Koordinasikan dengan pemilik modul operasional ERP |

| Item | Isi |
|---|---|
| Kontrol | **Coba Ulang** hanya untuk TECHNICAL_FAILURE dan tidak menggandakan posting. Pesan VALIDATION_FAILED tidak dapat dicoba ulang dari sini; perbaikan harus dari modul operasional ERP. Pesan yang belum selesai akan menahan tutup buku (CL-02). |
| Hasil | Tidak ada pesan gagal yang tertinggal tanpa tindak lanjut. |
| Referensi | FD-17, FD-18; FR-033–FR-035; SWL-05, SWL-10, SD-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-026 | Modul operasional ERP mengirim ulang dengan idempotency key sama tetapi isi berbeda. Minta modul operasional ERP memakai key baru. |
| ACC-VAL-004–012 pada pesan | Kesalahan data akun/Cost Center/dimensi dari modul operasional ERP. Teruskan ke pemilik modul operasional ERP. |

## Rekonsiliasi transaksi sumber

_SOP-15_

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap dokumen sumber memiliki hasil pembukuan dan nilainya cocok. |
| Pelaksana | Controller (`integration.reconcile`) |
| Frekuensi/pemicu | Minimal bulanan sebelum tutup buku (H+2 di SOP-17); disarankan mingguan untuk volume tinggi. |
| Prasyarat | Daftar dokumen pembanding dari modul operasional ERP tersedia sesuai kontrak per modul **(Perlu konfirmasi)**. |
| Menu | Integration → Integration Reconciliation (SCR-22) |

**Langkah**

1. Buka **Integration → Integration Reconciliation**.
2. Pilih **Source system** (mis. SALES) dan rentang tanggal (mis. 1–30 November 2026).
3. Klik **Jalankan**.
4. Baca ringkasan: jumlah POSTED, PENDING, REJECTED, FAILED, MISSING, AMOUNT_MISMATCH.
5. Buka daftar item pengecualian. Untuk setiap item, catat tindak lanjut:
   - **MISSING**: dokumen sumber tidak punya hasil pembukuan. Minta modul operasional ERP mengirim ulang.
   - **AMOUNT_MISMATCH**: nilai berbeda. Telusuri voucher dan dokumen sumber; koreksi via SOP-08 bila kesalahan di Accounting.
   - **FAILED/PENDING/REJECTED**: tangani lewat SOP-14 atau SOP-06.
6. Ekspor hasil rekonsiliasi sebagai bukti tutup buku.
7. Jalankan ulang hingga tidak ada item MISSING (syarat CL-04).

| Item | Isi |
|---|---|
| Kontrol | Item MISSING menahan tutup buku (CL-04). Simpan bukti ekspor rekonsiliasi. |
| Hasil | Laporan rekonsiliasi tanpa pengecualian yang belum ditindaklanjuti. |
| Referensi | FD-18; FR-036; SWL-10 |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Jurnal manual, persetujuan voucher, dan jurnal pembalik | [Voucher, persetujuan, dan posting](../voucher/alur.md) |
| Dokumen gudang, opname, dan hitung ulang nilai stok | [Stok, opname, dan valuasi](../stok/alur.md) |
| Dokumen pembelian | [Pembelian](../pembelian/alur.md) |
| Dokumen penjualan barang dan jasa, setelah go-live | [Penjualan](../penjualan/alur.md) |
| Penjualan unit properti | [Penjualan unit](../penjualan-unit/alur.md) |
| Faktur dan Payment Entry | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Pencocokan dengan rekening koran bank | [Rekening bank dan rekonsiliasi](../bank/alur.md) |
| Daftar syarat tutup buku | [Saldo awal dan tutup buku](../tutup-buku/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-14, SOP-15. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/integrasi/spec.md).
