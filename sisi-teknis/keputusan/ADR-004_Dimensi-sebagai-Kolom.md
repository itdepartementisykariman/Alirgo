# ADR-004: Accounting Dimension disimpan sebagai kolom

| | |
|---|---|
| Status | **Ditetapkan** |
| Kode | D-01 |

## Keputusan

Setiap dimensi aktif (mis. `project`, `branch`) menjadi satu kolom di baris voucher dan buku besar, mengikuti pola ERPNext. Kolom dibuat otomatis oleh sistem saat Finance menambah dimensi, tanpa rilis aplikasi. Isinya adalah ID dari master yang dirujuk.

## Alasan

- Laporan per dimensi menjadi query sederhana dan cepat.
- Nilai dimensi dijaga foreign key ke masternya.

## Akibat

- Struktur tabel bisa berbeda antar-tenant. Kode tidak boleh menuliskan daftar kolom dimensi; baca dari `DIMENSION_DEFINITION`.
- Penambahan dimensi menjalankan DDL di latar belakang dan harus aman bila gagal di tengah jalan.
- Jumlah dimensi aktif perlu dibatasi. Batasnya belum ditetapkan (QD-013).

## Sumber

[DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §5.3, §6, dan §12. Dipakai di modul [akun-dimensi](../modul/akun-dimensi/spec.md).
