# Terbuka: Laporan dan dashboard (M5, M10)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/laporan/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | Unit Bisnis memakai node BU atau master tersendiri? Master Cabang perlu tingkat Area? Cabang masuk grain `ACCOUNT_BALANCE`? (TA-17, HD-08, DOC-12 §11.2) | Laporan per Cabang dan per Unit Bisnis, filter Cabang di SCR-16–SCR-19 | M6, M9, dan laporan per cabang | Finance, Accounting, System Analyst |
| 2 | Laporan operasional penjualan, pembelian, dan persetujuan memakai satu layar bersama atau layar per modul? (DOC-09 GAP-11, DOC-22 F-10) | RPT-OPS-04–10, 12, 13, dan 18 tidak punya kode layar | M14, M15 *(usulan; DOC-12 §11.2 menulis M11, M15, M16)* | Product Owner, Finance |

**Catatan nomor 2.** Daftar di GAP-11 belum cocok dengan dokumen lain:

- DOC-09 FD-40 memasukkan RPT-OPS-08, 10, dan 18 ke SCR-55, sedangkan GAP-11 menyebutnya belum punya layar.
- RPT-OPS-19 (HSP) dan RPT-OPS-20 (tracking pesanan cabang) berprioritas P0 di DOC-18 §12, tetapi tidak disebut di GAP-11, DOC-09, maupun DOC-22.
- RPT-OPS-09 (umur piutang dan utang, P0) tidak ada di menu Sales Reports maupun Purchasing Reports. Kelompok umurnya sudah diputuskan sebagai parameter (DOC-25 B9, 16 Des 2026), tetapi belum punya kode CFG.

Laporan keuangan di modul ini tidak bergantung pada nomor 2.

## 2. Ketergantungan antar-milestone

**3. Sebagian isi laporan memakai data dari milestone yang bisa selesai lebih lambat.**

| Isi | Data berasal dari |
|---|---|
| Dimension Analysis (SCR-19), dibangun di M5 | M6 (FD-06) |
| Jumlah PT yang sudah tutup buku (R-28.5, AC-054c) | M7 |
| Rekonsiliasi SIGNED (R-28.5), Tab 2 dan kartu rekening SCR-35 (R-29.12), KPI item rekonsiliasi dan peringatan saldo project, "Bank & Rekening Koran" di SCR-33 | M11 |
| Pencocokan otomatis (R-29.3–R-29.5, FR-055) | M11. FR-055 tidak disebut di milestone mana pun di DOC-12 §9 |

Graf DOC-12 §9 tidak mewajibkan M6 sebelum M5, atau M7 dan M11 sebelum M10.

**Saran:** bangun pencocokan FR-055 bersama FD-26 di [bank](../bank/spec.md), dan dashboard hanya memanggilnya. **Default sementara:** M5 selesai tanpa SCR-19. M10 selesai dengan Tab 1 dan Tab 3. Bagian lain menampilkan "belum tersedia", bukan angka nol. AC-053b, AC-053e, dan AC-055a–AC-055d diuji setelah M11.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 4 | Status voucher yang dihitung | DOC-09 FD-15: status = `POSTED` (tetap) | DOC-09 R-10.4 dan DOC-11 SOP-12: `POSTED` dan `REVERSED` | Keduanya dihitung. Bila hanya `POSTED`, voucher yang sudah dibalik hilang dari laporan sedangkan pembaliknya tetap masuk, sehingga saldonya salah |
| 5 | Layar yang punya pemilih node | DOC-09 §4.2: SCR-16–SCR-19 dan SCR-33 | DOC-09 FDD-10: SCR-33. FD-15: filter Company aktif | Pemilih node di SCR-33 dan SCR-35. SCR-16–SCR-19 memakai Company aktif, tetapi menerima filter node saat dibuka lewat drill-down, karena Kepala BU tidak punya scope Company |
| 6 | Saldo sub-project | DOC-09 R-22.8 dan FD-28: selalu ikut project induk | DOC-11 SOP-12: pengguna mencentang "termasuk sub-project" | Selalu ikut. Pilihan centang hanya di penjelajah COA (FD-31) |
| 7 | Susunan Laba Rugi dan Neraca | DOC-09 FDD-08 (ditetapkan 7 Des 2026): dari hierarki COA. Definisi Laporan kustom (SCR-26) P1 | DOC-06 §14.2 QD-011: masih Open. AC-029a: "baris laporan yang telah disetujui". DOC-12 §5 memasukkan SCR-26 ke FD-15, padahal SCR-26 belum punya FD | Hierarki COA. Dari tabel di [data.md](data.md), buat `REPORT_EXPORT_JOB` saja. Tiga tabel definisi laporan ditunda ke P1 |
| 8 | Saldo ringkasan dan waktu data | DOC-09 R-28.7 dan DOC-13 §3.11: grain tanpa Cost Center. R-29.9: laporan besar memakai snapshot berkala | DOC-06 D-03 dan DOC-17 §5.3: grain dengan Cost Center, diperbarui saat posting (7 Des 2026). Tidak ada tabel snapshot | Ikuti DOC-06. Tanpa snapshot. "Data per" berisi waktu data dibaca |
| 9 | Kepala BU dan Finance Project membuka voucher | DOC-09 §3.3 dan DOC-22 §E.4: punya `voucher.view` | BR-019: scope ini hanya hak baca laporan. Tabel role DOC-10 §2.J: hanya `report.view` dan `report.export` | Boleh membuka voucher, hanya baca. Baris project di luar scope disembunyikan dan diberi keterangan (AC-030b) |
| 10 | Role CFO Grup | DOC-09 FD-29: ada, dan dapat menandatangani rekonsiliasi bila ditunjuk. DOC-15 §4.2: hanya melihat | DOC-09 §3.1 dan CFG-J07: tidak ada role ini. `bank.reconciliation.sign` hanya milik `GROUP_TREASURY` | Pakai `BU_HEAD` dengan scope node Organisasi, hanya baca, tanpa tanda tangan |
| 11 | Laporan arus kas | DOC-25 §2 AL-35: arus kas sudah P0 | DOC-23 FIN-G-08: tidak ada laporan arus kas. DOC-01 BREQ-028: Should, masih usulan. FD-15 tidak memuatnya | Tidak dibangun sampai ada keputusan |
| 12 | Teks label laporan manajemen | DOC-09 R-28.4 dan R-29.8, AC-053c: "Laporan manajemen, belum dieliminasi antar-PT" | DOC-03 AC-043c dan DOC-11 SOP-12: "laporan manajemen, belum dieliminasi" | Teks R-28.4 |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 13 | `REPORT_EXPORT_JOB` belum cukup untuk FD-28 dan FD-29:<br>• `report_type` tidak memuat laporan berjenjang dan tab dashboard<br>• scope yang disimpan hanya daftar Company, padahal scope node juga berlaku untuk job (R-28.2, NFR-017)<br>• tidak ada kolom format (XLSX atau CSV) dan bahasa (R-42.8) | Tambah nilai jenis laporan, daftar node yang boleh dibaca, format, dan bahasa. Hak akses diperiksa lagi saat job berjalan |
| 14 | Neraca per tanggal di tengah bulan (pilihan "Rentang bebas"). `ACCOUNT_BALANCE` hanya menyimpan mutasi per periode | Jumlah periode yang sudah penuh dari `ACCOUNT_BALANCE`, ditambah `GL_ENTRY` untuk sisa harinya |
| 15 | Project yang punya transaksi sendiri dan juga punya sub-project. Bila kolomnya hanya sub-project, total anak tidak sama dengan total node (R-28.1, AC-053a) | Tambah kolom "Langsung di project ini" |
| 16 | Project yang pindah BU. R-22.4 menetapkan struktur per tanggal laporan dengan opsi "struktur saat ini", tetapi opsinya tidak ada di FD-28 dan FD-29. Hak baca Kepala BU lama dan baru atas data lama juga tidak ditulis | Angka dan hak baca sama-sama memakai struktur per tanggal akhir laporan, agar total BU tetap sama dengan jumlah project-nya |
| 17 | Pembanding KPI untuk YTD dan rentang bebas. AC-054b hanya memberi contoh satu bulan. "Periode sebelumnya dengan panjang sama" untuk Januari–November berarti rentang yang melintasi tahun buku | Rentang tepat sebelumnya dengan panjang sama. Tulis tanggal pembandingnya di layar |
| 18 | Laba tahun-tahun sebelumnya di Neraca. Jurnal penutup belum ada (GAP-01), sedangkan FD-15 hanya menyebut "laba berjalan tahun ini". Di tahun kedua, Neraca tidak seimbang bila laba tahun lalu belum dijurnal. Sebaliknya, jurnal penutup manual bertipe `JOURNAL` membuat Laba Rugi periode terakhir menjadi nol | Tampilkan laba tahun lalu yang belum dipindahkan sebagai baris tersendiri. Minta penanda jurnal penutup ke System Analyst agar bisa dikecualikan dari Laba Rugi |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Laporan dibaca dari primary atau read replica, dan berapa lama keterlambatan data yang boleh diterima | M10 *(usulan)* | DOC-17 §12.1 no. 3 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
