# ADR-003: PT sebagai Company, BU dan Project sebagai struktur manajemen

| | |
|---|---|
| Status | **Ditetapkan** |
| Kode | D-09, D-10, D-13, D-14, D-ORG-01, D-ORG-13, D-ORG-15–D-ORG-18 |

## Keputusan

Ada dua sumbu yang dipisahkan:

| Sumbu | Isi | Punya buku besar? | Tabel |
|---|---|---|---|
| Hukum | PT | Ya, termasuk rekening bank dan pajak sendiri | `COMPANY` |
| Manajemen | Organisasi → BU → Project → sub-project | Tidak | `ORG_UNIT` |

- Satu PT boleh bekerja di banyak project, dan satu project boleh dikerjakan banyak PT.
- Project wajib di setiap baris jurnal, termasuk akun neraca. Jurnal harus seimbang per project.
- Satu voucher hanya untuk satu PT. Transaksi antar-PT dicatat sebagai dua voucher berpasangan yang dibuat otomatis, tanpa persetujuan terpisah di PT lawan.
- Semua PT memakai satu COA grup.

## Alasan

Laporan pajak dibaca per PT, sedangkan kinerja dibaca per BU dan project. Karena setiap baris punya tepat satu PT dan satu project, tidak ada angka yang terhitung dua kali.

## Akibat

- Laporan BU dan grup adalah penjumlahan lintas PT, tanpa eliminasi antar-PT pada fase pertama. Labelnya "laporan manajemen".
- PT tidak diinput per baris. Nilainya diambil dari header voucher.
- Tidak ada COA terpisah per PT.

## Cabang dan Unit Bisnis

Sudah diputuskan di [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1: Unit Bisnis sama dengan BU (K14), dan cabang adalah sub-project di bawah Project (K27). Keduanya tidak menjadi dimensi atau master tersendiri.

## Sumber

[DOC-13](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A, [DOC-06](../acuan/erd/Model-Data-Accounting_DOC-06.md) §5.10 dan §12, [DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §3. Dipakai di modul [organisasi](../modul/organisasi/spec.md) dan [voucher](../modul/voucher/spec.md).
