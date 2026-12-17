# ADR-005: Pembulatan dari setup awal, nomor voucher saat posting

| | |
|---|---|
| Status | **Ditetapkan.** Sebagian nilai default masih Perlu konfirmasi |
| Kode | QD-003, QD-005, D-05, D-08, D-03, T6 |

## Keputusan

- Jumlah desimal dan metode pembulatan ditetapkan sekali per tenant, lalu terkunci setelah posting pertama. Jumlah desimal hanya boleh dinaikkan.
- Nominal disimpan sebagai `decimal(24,6)` dan kurs sebagai `decimal(24,9)`, berapa pun presisi yang dipilih.
- Nomor voucher diberikan di dalam transaksi posting, unik per PT, dan tanpa celah. Draft belum punya nomor final.
- Saldo ringkasan (`ACCOUNT_BALANCE`, `STOCK_BALANCE`) diperbarui di transaksi yang sama dengan posting.

## Alasan

Angka lama harus selalu bisa dihitung ulang dengan hasil yang sama. Nomor yang diambil saat posting tidak meninggalkan lubang ketika draft dibatalkan.

## Akibat

- Satu library pembulatan dipakai seluruh aplikasi, termasuk integrasi dan stok.
- Penomoran mengunci baris counter, jadi posting pada seri yang sama berjalan bergantian. Uji dengan 50 posting bersamaan.
- Dokumen operasional bisa memakai waktu penomoran berbeda. Lihat modul [akun-dimensi](../modul/akun-dimensi/spec.md).

## Sumber

[DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §8, §9, dan §12; [DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §11. Dipakai di modul [fondasi](../modul/fondasi/spec.md) dan [voucher](../modul/voucher/spec.md).
