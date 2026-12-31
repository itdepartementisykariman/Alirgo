# ADR-007: Model persetujuan dokumen

| | |
|---|---|
| Status | **Ditetapkan** 17 Des 2026 (OQ-WF-01 ditutup, D-WF-01, DOC-25 K5) |
| Yang memutuskan | System Analyst; dapat dikoreksi Product Owner |
| Dipakai mulai | M4, lalu M14, M16, M17 |

## Masalah

Sebelumnya ada dua mekanisme persetujuan, dan keduanya tidak mencakup semua dokumen:

| Dokumen | Mekanisme lama |
|---|---|
| Voucher dan Payment Entry | `APPROVAL_RULE`, `APPROVAL_REQUEST`, `APPROVAL_ACTION` (FD-09) |
| MR, PO, SO, PI | `DOCUMENT_APPROVAL`, aturannya tersebar di parameter |
| SPK, Voucher Pengeluaran, verifikasi dan persetujuan opname, non-PO dua tingkat | **Belum ada tempatnya** |

## Keputusan

Semua persetujuan memakai **satu modul workflow** ([DOC-24](../arsitektur/Usulan-Modul-Workflow_DOC-24.md), tabel `WORKFLOW_*`). Alurnya dapat diatur ulang lewat konfigurasi. `APPROVAL_*`, `DOCUMENT_APPROVAL`, dan layar SCR-09 **tidak dibangun**.

## Alasan

Bisnis ingin alur persetujuan bisa diubah di kemudian hari. Satu modul memberi satu aturan pemisahan tugas, satu kotak persetujuan, dan satu jejak audit. Penyetuju per BU, project, atau departemen juga bisa ditampung.

Pilihan yang tidak diambil: mempertahankan dua mekanisme dan memperluas `DOCUMENT_APPROVAL`. Pekerjaan M4 lebih kecil, tetapi tetap perlu tabel baru untuk dokumen yang belum tertampung.

## Akibat

- M4 lebih besar, karena inti mesin workflow dibangun di sana.
- Rancangan rinci DOC-24 masih ditinjau. Butir bertanda **Usulan** di dalamnya belum final.
- Pembuat tidak boleh menyetujui dokumennya sendiri, kecuali pengecualian DBO (SOD-01, OPS-SOD-01).
- Efek jurnal, stok, dan nomor tetap dijalankan layanan masing-masing, bukan oleh konfigurasi persetujuan.

## Perkembangan sampai 31 Des 2026

| Hal | Keadaan | Rujukan |
|---|---|---|
| Tabel | Sembilan tabel `WORKFLOW_*` sudah masuk ERD, dan empat tabel persetujuan lama dihapus | DOC-25 K50, [DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §5.4A |
| Layar | Satu daftar langkah per jenis dokumen di layar Alur Persetujuan (SCR-59, FD-49) | DOC-25 K73 |
| Batas nilai | Disimpan di langkahnya dan ikut versi alur, bukan di parameter CFG | DOC-25 K73, D-WF-07 |
| Langkah wajib | Pemeriksaan Accounting dan otorisasi Finance tidak dapat dihapus, dilewati, atau diganti penyetujunya | DOC-25 K73, D-WF-14 |
| Penerbitan alur | Diubah Finance Administrator, disetujui Finance Controller | DOC-25 K73, D-WF-12 |
| Stock Entry | Tanpa persetujuan, dapat diubah | DOC-25 K50 |
| Impor saldo awal | Disetujui Controller | DOC-25 K50 |

## Yang masih perlu dikerjakan

| Pekerjaan | Rujukan |
|---|---|
| Telaah Tech Lead atas tabel `WORKFLOW_*` | DOC-12 §11.2 |
| Rancang template persetujuan SPK; berurutan atau bersamaan menunggu Procurement | WFT-SPK, OQ-WF-10, DOC-25 K95 |
| Tambah basis scope Cost Center untuk penyetuju departemen | DOC-25 K7, DOC-12 §11.3 |

## Dipakai di

Modul [voucher](../modul/voucher/terbuka.md), [pembelian](../modul/pembelian/terbuka.md), [penjualan](../modul/penjualan/terbuka.md), [faktur-pembayaran](../modul/faktur-pembayaran/terbuka.md), [stok](../modul/stok/terbuka.md), [spk-pengeluaran](../modul/spk-pengeluaran/terbuka.md), dan [penjualan-unit](../modul/penjualan-unit/terbuka.md).
