# Terbuka: Laporan dan dashboard (M5, M10)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/laporan/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 2 | Laporan operasional penjualan, pembelian, dan persetujuan memakai satu layar bersama atau layar per modul? (DOC-09 GAP-11, DOC-22 F-10) | RPT-OPS-04–10, 12, 13, dan 18 tidak punya kode layar | M14, M15 *(usulan; DOC-12 §11.2 menulis M11, M15, M16)* | Product Owner, Finance |

**Catatan nomor 2.** Daftar di GAP-11 belum cocok dengan dokumen lain:

- DOC-09 FD-40 memasukkan RPT-OPS-08, 10, dan 18 ke SCR-55, sedangkan GAP-11 menyebutnya belum punya layar.
- RPT-OPS-19 (HSP), RPT-OPS-20 (tracking pesanan cabang), dan RPT-OPS-21 (daftar PPh dipotong, prioritasnya masih usulan) masuk daftar laporan yang dapat diekspor saat go-live (R-16.5, DOC-25 K61), tetapi belum punya layar dan tidak disebut di GAP-11.
- RPT-OPS-09 (umur piutang dan utang, P0) tidak ada di menu Sales Reports maupun Purchasing Reports. Kelompok umurnya sudah diputuskan sebagai parameter (DOC-25 B9, 16 Des 2026), tetapi belum punya kode CFG.
- Laporan unit properti RPT-OPS-22–25 sudah punya layar sendiri, SCR-73 (FD-47), dan RPT-OPS-26 memakai SCR-55 (R-37.9).

Laporan keuangan di modul ini tidak bergantung pada nomor 2.

### Sudah dijawab (30–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 18 | Neraca memuat baris "Laba tahun lalu yang belum ditutup" sejak go-live, dan Laba Rugi mengabaikan jurnal penutup lewat tanda `is_closing` (K78; R-15.4, R-15.5, DR-035). GAP-01 ditutup | Kolom tabel sebelum 15 Januari 2027. Rumusnya dikerjakan di M5 |
| 20 | Laporan arus kas memakai metode langsung, dengan satu tanda baris per akun lawan (K13, K79, K84; FR-067, R-15.6–R-15.14, DR-036). Diputuskan tim proyek (K98), terbuka untuk koreksi Accounting dan auditor (TA-51) | Tanda tiap akun dicek di workshop COA (CFG-D10). Angka Januari–Maret 2027 ditambahkan Accounting di file ekspor |

## 2. Ketergantungan antar-milestone

**3. Sebagian isi laporan memakai data dari milestone yang bisa selesai lebih lambat.**

| Isi | Data berasal dari |
|---|---|
| Dimension Analysis (SCR-19), dibangun di M5 | M6 (FD-06) |
| Jumlah PT yang sudah tutup buku (R-28.5, AC-054c) | M7 |
| Rekonsiliasi SIGNED (R-28.5), Tab 2 dan kartu rekening SCR-35 (R-29.12), KPI item rekonsiliasi dan peringatan saldo project, "Bank & Rekening Koran" di SCR-33 | M11 |
| Pembagian pembayaran menurut isi faktur di Arus Kas (R-15.8) | M12. Sebelum itu dipakai tanda akun 2110 |
| Pencocokan otomatis (R-29.3–R-29.5, FR-055) | M11. FR-055 tidak disebut di milestone mana pun di DOC-12 §9 |

Graf DOC-12 §9 tidak mewajibkan M6 sebelum M5, atau M7 dan M11 sebelum M10.

**Saran:** bangun pencocokan FR-055 bersama FD-26 di [bank](../bank/spec.md), dan dashboard hanya memanggilnya. **Default sementara:** M5 selesai tanpa SCR-19. M10 selesai dengan Tab 1 dan Tab 3. Bagian lain menampilkan "belum tersedia", bukan angka nol. AC-053b, AC-053e, dan AC-055a–AC-055d diuji setelah M11.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68 dan §3.69).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 5 | Layar yang punya pemilih node | DOC-09 §4.2: SCR-16–SCR-19 dan SCR-33 | DOC-09 FDD-10: SCR-33. FD-15: filter Company aktif | Pemilih node di SCR-33 dan SCR-35. SCR-16–SCR-19 memakai Company aktif, tetapi menerima filter node saat dibuka lewat drill-down, karena Kepala BU tidak punya scope Company |
| 8 | Snapshot untuk laporan besar | R-29.9, D-ORG-11, Q-015: laporan besar boleh dari snapshot berkala | DOC-06 dan DOC-17 §5.3: tidak ada tabel snapshot. Saldo ringkasan diperbarui saat posting, dengan grain termasuk Cost Center | Tanpa snapshot. "Data per" berisi waktu data dibaca |
| 9 | Kepala BU dan Finance Project membuka voucher | DOC-09 §3.3 dan DOC-22 §E.4: punya `voucher.view` | BR-019: scope ini hanya hak baca laporan. DBO (`BU_APPROVER`) juga punya `voucher.view` (DOC-25 K77). Tabel role DOC-10 §2.J: hanya `report.view` dan `report.export` | Boleh membuka voucher, hanya baca. Baris project di luar scope disembunyikan dan diberi keterangan (AC-030b) |
| 19 | Laporan operasional yang dapat diekspor saat go-live | DOC-09 R-16.5: RPT-OPS-01–09, 16, 17, 19–24 | DOC-06 `REPORT_EXPORT_JOB.report_type` dan DOC-18 §12: ditambah RPT-OPS-25 dan RPT-OPS-26 (DOC-25 K71, K85), yang dibuat setelah R-16.5 ditulis | Pakai daftar DOC-06. Minta System Analyst memperbarui R-16.5 |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 13 | `REPORT_EXPORT_JOB` belum cukup untuk FD-28 dan FD-29:<br>• `report_type` sudah memuat Arus Kas dan laporan operasional (K61, K79), tetapi belum memuat laporan berjenjang dan tab dashboard<br>• scope yang disimpan hanya daftar Company, padahal scope node juga berlaku untuk job (R-28.2, NFR-017)<br>• tidak ada kolom format (XLSX atau CSV) dan bahasa (R-42.8) | Tambah nilai jenis laporan, daftar node yang boleh dibaca, format, dan bahasa. Hak akses diperiksa lagi saat job berjalan |
| 14 | Neraca per tanggal di tengah bulan (pilihan "Rentang bebas"). `ACCOUNT_BALANCE` hanya menyimpan mutasi per periode | Jumlah periode yang sudah penuh dari `ACCOUNT_BALANCE`, ditambah `GL_ENTRY` untuk sisa harinya |
| 15 | Project yang punya transaksi sendiri dan juga punya sub-project. Bila kolomnya hanya sub-project, total anak tidak sama dengan total node (R-28.1, AC-053a) | Tambah kolom "Langsung di project ini" |
| 16 | Project yang pindah BU. R-22.4 menetapkan struktur per tanggal laporan dengan opsi "struktur saat ini", tetapi opsinya tidak ada di FD-28 dan FD-29. Hak baca Kepala BU lama dan baru atas data lama juga tidak ditulis | Angka dan hak baca sama-sama memakai struktur per tanggal akhir laporan, agar total BU tetap sama dengan jumlah project-nya |
| 17 | Pembanding KPI untuk YTD dan rentang bebas. AC-054b hanya memberi contoh satu bulan. "Periode sebelumnya dengan panjang sama" untuk Januari–November berarti rentang yang melintasi tahun buku | Rentang tepat sebelumnya dengan panjang sama. Tulis tanggal pembandingnya di layar |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Laporan dibaca dari primary atau read replica, dan berapa lama keterlambatan data yang boleh diterima | M10 *(usulan)* | DOC-17 §12.1 no. 3 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
