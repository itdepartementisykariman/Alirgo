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

## Yang masih perlu dikerjakan

| Pekerjaan | Rujukan |
|---|---|
| Masukkan `WORKFLOW_*` ke ERD DOC-06 dan ganti FD-09 di DOC-09 | DOC-24 §11, §17 |
| Tetapkan apakah Stock Entry dan impor saldo awal GL ikut | OQ-WF-02 |
| Rancang template persetujuan SPK; berurutan atau bersamaan | WFT-SPK, OQ-WF-10 |
| Tambah `scope_basis` COST_CENTER untuk penyetuju departemen (**Usulan**) | DOC-25 K7 |

## Dipakai di

Modul [voucher](../modul/voucher/terbuka.md), [pembelian](../modul/pembelian/terbuka.md), [penjualan](../modul/penjualan/terbuka.md), [faktur-pembayaran](../modul/faktur-pembayaran/terbuka.md), [stok](../modul/stok/terbuka.md), dan [spk-pengeluaran](../modul/spk-pengeluaran/terbuka.md).
