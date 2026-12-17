# ADR-006: Persediaan perpetual dan rata-rata bergerak

| | |
|---|---|
| Status | **Ditetapkan** 7 Des 2026 (penerapan usulan) |
| Kode | D-OPS-03–D-OPS-06, D-OPS-09, D-OPS-DM-01, D-OPS-DM-09, D-OPS-DM-10, D-OPS-DM-12 |

## Keputusan

- Setiap mutasi stok yang bernilai langsung membentuk jurnal, dalam satu transaksi dengan buku stok, tanpa persetujuan voucher terpisah.
- Nilai stok dihitung rata-rata bergerak per barang + gudang + project. FIFO boleh dipilih per barang sebelum transaksi pertama (P1).
- Buku stok (`STOCK_LEDGER_ENTRY`) adalah sumber kebenaran. Saldo stok adalah turunannya dan bisa dibangun ulang.
- Transaksi mundur tanggal dihitung ulang di latar belakang. Selisihnya dibukukan sebagai voucher penyesuaian; jurnal lama tidak diubah.
- Barang diterima sebelum faktur dicatat di akun penampung.

## Alasan

Nilai persediaan di buku besar harus selalu sama dengan buku stok. Kunci per project menjaga saldo persediaan setiap project tidak negatif.

## Akibat

- Memindahkan barang ke project lain di gudang yang sama tetap mutasi stok.
- Satu library valuasi dipakai untuk posting dan hitung ulang.
- Pengeluaran stok bersamaan harus dikunci. Uji 50 pengeluaran paralel atas saldo 10.

## Sumber

[DOC-19](../acuan/spesifikasi/Katalog-Master-Data_DOC-19.md) §1 dan [DOC-20](../acuan/erd/Model-Data-Operasional_DOC-20.md) §8. Dipakai di modul [stok](../modul/stok/spec.md).
