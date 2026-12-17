# ADR-007: Model persetujuan dokumen

| | |
|---|---|
| Status | **Perlu diputuskan** (OQ-WF-01, OQ-WF-02, D-WF-01) |
| Menahan | M4, M14, M16, M17 |
| Yang memutuskan | Product Owner, System Analyst, Engineering Lead (DOC-12 §11.2) |

## Masalah

Sekarang ada dua mekanisme persetujuan, dan keduanya tidak mencakup semua dokumen:

| Dokumen | Mekanisme yang ada |
|---|---|
| Voucher dan Payment Entry | `APPROVAL_RULE`, `APPROVAL_REQUEST`, `APPROVAL_ACTION` (FD-09) |
| MR, PO, SO, PI | `DOCUMENT_APPROVAL`, aturannya tersebar di parameter |
| SPK, Voucher Pengeluaran, verifikasi dan persetujuan opname, non-PO dua tingkat | **Belum ada tempatnya** |

## Pilihan

| | A. Pertahankan dua mekanisme | B. Satu modul workflow |
|---|---|---|
| Isi | FD-09 untuk voucher, `DOCUMENT_APPROVAL` diperluas untuk dokumen lain | Semua dokumen memakai tabel `WORKFLOW_*` berpola Frappe |
| Kelebihan | Lebih sedikit yang dibangun untuk M4 | Satu aturan pemisahan tugas, satu kotak persetujuan, satu audit. Alur baru cukup lewat konfigurasi |
| Kekurangan | Tetap perlu tabel baru untuk dokumen yang belum tertampung. Penyetuju per BU atau project belum didukung | Lebih besar di awal. Desainnya masih usulan |
| Sumber | [DOC-09](../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) FD-09, [DOC-20](../acuan/erd/Model-Data-Operasional_DOC-20.md) | [DOC-24](../arsitektur/Usulan-Modul-Workflow_DOC-24.md) |

DOC-24 mengusulkan pilihan B.

## Yang tidak berubah dengan pilihan mana pun

Pembuat tidak boleh menyetujui dokumennya sendiri, kecuali pengecualian DBO (SOD-01, OPS-SOD-01). Efek jurnal, stok, dan nomor tetap dijalankan layanan masing-masing, bukan oleh konfigurasi persetujuan.

## Dipakai di

Modul [voucher](../modul/voucher/terbuka.md), [pembelian](../modul/pembelian/terbuka.md), [penjualan](../modul/penjualan/terbuka.md), [faktur-pembayaran](../modul/faktur-pembayaran/terbuka.md), [stok](../modul/stok/terbuka.md), dan [spk-pengeluaran](../modul/spk-pengeluaran/terbuka.md).
