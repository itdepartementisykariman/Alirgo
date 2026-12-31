# Laporan dan dashboard (M5, M10): alur

Modul ini mengubah transaksi yang sudah dicatat menjadi laporan: Buku Besar, Neraca Saldo, Laba Rugi, Neraca, dan Arus Kas. Laporan bisa dilihat per PT, per Project, per BU, atau untuk seluruh grup. Setiap angka bisa diklik sampai ke transaksi asalnya, dan setiap orang hanya melihat bagian yang menjadi tanggung jawabnya.

| | |
|---|---|
| Dipakai oleh | Accountant, Finance Manager (Approver), Controller, Finance Administrator, Auditor, Treasury Grup (dipegang Finance HO), Kepala BU, DBO, dan Finance Project |
| Kapan | Kapan saja saat perlu memeriksa angka. Wajib saat tutup buku bulanan |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Buka laporan<br/>atau dashboard grup"] --> B["Sistem hanya menampilkan PT, BU,<br/>dan Project yang boleh dilihat"]
    B --> C["Pilih tingkat, periode,<br/>dan akun"]
    C --> D{"Perhitungannya<br/>terlalu lama?"}
    D -->|Ya| E["Laporan dibuat sebagai file<br/>di menu My Exports"]
    D -->|Tidak| F["Angka tampil di layar"]
    F --> G{"Ada angka yang<br/>perlu diperiksa?"}
    G -->|Ya| H["Klik angkanya:<br/>daftar transaksi, lalu voucher,<br/>lalu dokumen asal"]
    G -->|Tidak| I["Ekspor ke Excel atau CSV<br/>bila perlu"]
    I --> E
```

## Menjalankan laporan dan drill-down

_SOP-12_

| Item | Isi |
|---|---|
| Tujuan | Meninjau saldo dan kinerja keuangan serta menelusuri angka sampai voucher sumber. |
| Pelaksana | Accountant, Finance Manager/Approver, Controller, Auditor (`report.view`) |
| Frekuensi/pemicu | Harian/bulanan sesuai kebutuhan; wajib saat tutup buku. |
| Prasyarat | Company aktif yang benar di header. |
| Menu | Reports → General Ledger (SCR-16), Trial Balance (SCR-17), Profit & Loss and Balance Sheet (SCR-18), Dimension Analysis (SCR-19) |

**Langkah**

1. Buka laporan yang dibutuhkan.
2. Isi filter: periode atau rentang tanggal, akun (opsi termasuk turunan), Cost Center, dimensi (ketik kode/nama seperti tag, boleh lebih dari satu nilai, opsi termasuk turunan), tipe voucher.
3. Klik **Jalankan**.
4. **General Ledger:** periksa saldo awal, baris transaksi, saldo berjalan, dan saldo akhir per akun. Klik nomor voucher untuk membuka voucher.
5. **Trial Balance:** pastikan total debit sama dengan total kredit. Atur opsi tampilkan saldo nol dan tingkat hierarki.
6. **Laba Rugi dan Neraca:** baca nilai per hierarki akun. Neraca memuat laba tahun berjalan dan laba tahun lalu yang belum ditutup.
7. **Arus Kas** (tab di layar yang sama): baca uang masuk dan keluar menurut Operasi, Investasi, dan Pendanaan. Saldo akhirnya harus sama dengan kas dan bank di Neraca. Bila ada baris "Belum dikelompokkan", minta Finance Administrator mengisi baris arus kas di akunnya (SCR-04).
8. **Analisis Dimensi:** pilih dimensi/Cost Center sebagai baris dan akun/kelompok akun sebagai kolom.
9. **Drill-down:** klik angka mana pun untuk melihat daftar GL entry dengan filter yang sama, lalu klik nomor voucher untuk membuka voucher, lalu tautan sumber bila Anda punya izin di modul operasional ERP.

**Laporan berjenjang (Kepala BU, Finance Project, Treasury Grup)**

1. Buka **Reports → Hierarchical Reports** (SCR-33). Node switcher hanya berisi node scope Anda dan turunannya. Finance Project yang mengawasi beberapa project melihat setiap project yang menjadi scope-nya.
2. Pilih node: Organisasi, BU, Project, PT utuh, atau porsi PT di satu project.
3. Pilih laporan (Neraca, Laba Rugi, Arus Kas, Neraca Saldo). Kolom menampilkan tingkat di bawah node (Organisasi › BU › Project › sub-project, tanpa subtotal Sub BU); klik nama kolom untuk turun satu tingkat.
4. Gunakan **Matriks PT × Project** untuk melihat PT yang ikut beberapa project.
5. Klik angka untuk drill-down sampai jurnal dan, untuk akun bank, sampai mutasi rekening koran.
6. Saldo sub-project selalu ikut dijumlahkan ke project induknya (R-22.8). Untuk melihat satu sub-project saja, pilih node sub-project itu. Cabang adalah sub-project, jadi laporan per cabang dilihat dengan cara yang sama (DOC-25 K27).

**Saldo akun per Project dan PT dari Chart of Accounts**

1. Buka **Settings → Chart of Accounts** (SCR-04), pilih tampilan **Tree** atau **Tabel**.
2. Isi slicer: node struktur (Organisasi/BU/Project), PT, dan periode. Slicer Project dan PT adalah filter terpisah.
3. Klik saldo akun untuk membuka General Ledger (SCR-16) dengan filter yang sama.

| Item | Isi |
|---|---|
| Kontrol | Laporan hanya memuat voucher POSTED dan REVERSED (draft tidak ikut). Filter Company/periode/dimensi tetap terbawa di setiap tingkat drill-down. Laporan yang terlalu besar dialihkan ke ekspor latar belakang (SOP-13). Total Analisis Dimensi tanpa filter nilai harus sama dengan Trial Balance. Perbandingan periode di Laba Rugi tersedia pada fase P1. Pada laporan berjenjang: node di atas scope Anda terkunci; porsi PT di project di luar scope tidak dihitung; laporan Project ke atas berlabel **"Laporan manajemen, belum dieliminasi antar-PT"** karena transaksi antar-PT belum dieliminasi (BR-020). |
| Hasil | Informasi saldo yang dapat ditelusuri. |
| Referensi | FD-15, FD-28, FD-31; FR-028–FR-031, FR-067, FR-043, FR-044, FR-057; SWL-09, SD-07, SD-09 |

**Masalah umum**

| Kondisi | Tindakan |
|---|---|
| Angka tidak sesuai harapan | Periksa Company aktif dan filter; drill-down ke GL entry. |
| Pemberitahuan dialihkan ke ekspor | Pantau di **My Exports** (SOP-13). |
| Detail sumber tidak tampil | Anda tidak punya izin di modul operasional ERP; hanya referensi sumber yang ditampilkan. |
| ACC-WARN-004 | Ada uang yang belum dikelompokkan di Arus Kas. Isi baris arus kas di akun yang disebut (SCR-04), lalu jalankan ulang. |
| ACC-WARN-005 | Saldo akhir Arus Kas berbeda dari Neraca. Jangan mengoreksi dengan jurnal; laporkan ke tim IT. |
| Arus Kas setahun 2027 tidak memuat Januari–Maret | Transaksinya ada di catatan lama. Ekspor laporannya, lalu tambahkan angka tiga bulan itu di file Excel (DOC-25 K79). |
| ACC-VAL-001 | Company di luar akses Anda. Ganti Company melalui switcher. |

## Ekspor laporan

_SOP-13_

| Item | Isi |
|---|---|
| Tujuan | Mengambil file laporan untuk analisis atau arsip secara terkendali. |
| Pelaksana | Pengguna laporan dengan `report.export` |
| Frekuensi/pemicu | Sesuai kebutuhan; tutup buku bulanan. |
| Prasyarat | Laporan sudah dijalankan dengan filter yang benar. |
| Menu | Reports → (laporan apa pun) → **Ekspor**; Reports → My Exports (SCR-20) |

**Langkah**

1. Jalankan laporan dengan filter yang diinginkan (SOP-12).
2. Klik **Ekspor**, pilih format **XLSX** atau **CSV**.
3. Buka **Reports → My Exports**, pantau status: QUEUED → RUNNING → COMPLETED.
4. Setelah COMPLETED (Anda juga mendapat notifikasi), klik **Unduh**.
5. Periksa header file (nama laporan, Company, filter, pembuat, waktu, presisi) dan pastikan baris total sama dengan tampilan layar.

| Item | Isi |
|---|---|
| Kontrol | File hanya dapat diunduh oleh peminta dan kedaluwarsa setelah 7 hari (status EXPIRED). Bila akses Company Anda dicabut sebelum job selesai, ekspor gagal. Jangan meneruskan file ke pihak yang tidak berwenang. Format PDF tersedia pada fase P1. |
| Hasil | File XLSX/CSV sesuai filter dan hak akses. |
| Referensi | FD-16; FR-032; SWL-09 |

**Masalah umum**

| Kondisi | Tindakan |
|---|---|
| Status FAILED karena izin | Hubungi Tenant Administrator untuk memeriksa akses. |
| Status EXPIRED | Jalankan ekspor ulang. |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Tutup buku dan buka kembali periode | M7 |
| Susunan BU dan Project, serta PT yang ikut di dalamnya | M9 |
| Rekonsiliasi rekening bank. Dashboard hanya menampilkan hasilnya | M11 |
| Laporan stok dan nilai persediaan | M16 |
| Laporan stok unit, umur tagihan unit, uang pembeli, dan PPN uang pembeli | M18 |
| Laporan penjualan, pembelian, serta umur piutang dan utang | Masuk go-live dan bisa diekspor, tetapi layarnya belum ditetapkan, lihat [keputusan.md](keputusan.md) |
| Perkiraan kas ke depan | Menyusul setelah go-live ([keputusan.md](keputusan.md)) |
| Konsolidasi resmi antar-PT | Menyusul setelah go-live ([keputusan.md](keputusan.md)) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-12, SOP-13. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/laporan/spec.md).
