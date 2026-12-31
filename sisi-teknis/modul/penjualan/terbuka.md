# Terbuka: Penjualan umum (M15)

Modul ini **ditunda sampai setelah go-live** (DOC-25 K35), jadi tidak ada butir di halaman ini yang menahan pekerjaan go-live, kecuali nomor 18 yang memengaruhi faktur dan nomor 6 yang memengaruhi transfer antar-PT. Pertanyaan penjualan unit properti ada di [penjualan-unit](../penjualan-unit/terbuka.md).

Butir yang harus dijawab Finance, Accounting, dan Penjualan juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/penjualan/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 18 | **DOC-25 K35 butir 1:** adakah sewa kost atau penjualan jasa di luar unit properti, dan apakah Accounting perlu menerbitkan faktur langsung tanpa Sales Order? | Faktur jasa atau sewa saat go-live, karena Sales Order tidak dibangun ([faktur-pembayaran](../faktur-pembayaran/terbuka.md#1-keputusan-yang-memblokir)) | M14 | Accounting, Penjualan |
| 19 | **DOC-25 K35 butir 2:** unit yang menjual barang, misalnya gym, memakai apa sampai modul ini dibangun? **Usulan:** tetap memakai cara sekarang. Untuk stok gym sudah diputuskan di K43 | Tidak ada untuk go-live | Sebelum M15 dimulai | Manajemen, Penjualan |
| 5 | **OQ-FIN-12:** sistem Gym menyediakan API atau hanya ekspor data? Bentuknya sudah diputuskan 7 Des 2026 (OQ-OPS-20): ringkasan harian per gudang. Stok gym tetap di sistem GFC sampai ringkasan itu siap (K43) | SI dengan update stok (FR-SL-010, P1), lihat juga nomor 14 | Sebelum CFG-SL07 = Ya, setelah go-live | IT Gym |

### Sudah dijawab

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Uang yang masuk sebelum barang dikirim dicatat sebagai **uang muka** di akun **2123** (17 dan 31 Des 2026, K22, K98). Pendapatan diakui saat barang dikirim, dan untuk PT berstatus PKP PPN dicatat saat uang diterima. SI barang stok **selalu** setelah DN, juga bila pelanggan sudah membayar (OQ-FIN-35) | Fitur uang muka barang (FR-SL-006) ditunda (K24). Pembalikan PPN saat uang muka dialokasikan dirancang bersamanya |
| 2 | SO yang sudah disetujui dibatalkan lewat pengajuan pembuat dengan alasan, lalu disetujui penyetuju terakhir (17 Des 2026, OQ-WF-07, K9). DN tidak punya penyetuju: disetujui atasan modulnya, misalnya Kepala Gudang (**Usulan**). Ditolak bila sudah ada dokumen turunan. Menutup SO: Supervisor Lokasi (K32) | Belum ada permission untuk membatalkan DN. Dikerjakan saat M15 dibuka |
| 3 | Penjualan unit properti ikut go-live sebagai modul tersendiri (25 Des 2026, K30), jadi tidak lagi dibahas di sini. OQ-FIN-07, kapan pendapatannya diakui, dibahas di [penjualan-unit](../penjualan-unit/terbuka.md) | — |
| 4 | Persetujuan harga dan kredit memakai modul workflow, WFT-06 (17 Des 2026, K5). Tabel `WORKFLOW_*` sudah masuk ERD (DOC-06 §5.4A, 28 Des 2026, K50) | WFT-06 tidak disiapkan untuk go-live |
| 13 | Batas diskon punya parameter sendiri, **CFG-SL08** (26 Des 2026, K32). Sampai batas itu cukup Supervisor Lokasi, di atasnya DBO. Kosong berarti Supervisor Lokasi memutuskan dan DBO diberi tahu | Angkanya diisi DBO kapan saja |

## 2. Ketergantungan antar-milestone

**6. `DELIVERY_NOTE` dibutuhkan sebelum modul ini dibangun.** Transfer antar-PT (FR-ST-007, P1) tetap memakai `DELIVERY_NOTE` dan mengikuti jadwalnya sendiri (K35).

| Yang dibutuhkan | Ada di | Dipakai untuk |
|---|---|---|
| Tabel dan layanan submit `DELIVERY_NOTE` dari modul ini | Transfer antar-PT FD-38, [stok](../stok/spec.md) (M13) | DN di PT asal berpasangan dengan PR di PT tujuan (DR-OPS-023) |
| `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | Pajak dan jadwal bayar terisi saat SO dibuat (AC-SL-002a) |
| Outstanding SI | [faktur-pembayaran](../faktur-pembayaran/data.md) | Hitungan batas kredit (R-35.4) |
| Modul workflow (`WORKFLOW_*`) | [voucher](../voucher/spec.md) (M4) | Persetujuan harga dan kredit (WFT-06) |

**Saran:** migrasi enam tabel SA-16 dijalankan bersama tabel faktur, karena faktur menunjuk ke sana. Layanan submit `DELIVERY_NOTE` dibuat bersama transfer antar-PT di M13. Layar SCR-48 menyusul bersama M15.

## 3. Pertentangan antar-dokumen

Dibahas lagi saat modul ini dibuka. Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68, §3.69, dan §3.71).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 9 | Status dan hasil cek SO | DOC-09 FD-35, DOC-18 §7: satu status Menunggu Persetujuan. DOC-20: `order_status` tidak punya nilai itu, dan `credit_check_result` = `PASSED`, `WARNED`, `BYPASSED`, `BLOCKED`. AC-SL-005a: SO yang melewati batas ditolak | DOC-24 WFT-06: tiga status, Pending Price Approval, Pending Level 2 Approval, dan Pending Credit Approval; hasil cek `OK`, `WARNED`, `BLOCKED` | Status seperti WFT-06, dokumen tetap `DRAFT` sampai langkah terakhir. Nilai hasil cek memakai DOC-20 |
| 11 | Prioritas batas kredit | FR-SL-005: P1 | DOC-12 §9: menjadi syarat selesai M15 | Bangun di M15 dengan mode Peringatan dan Blokir |
| 12 | Siapa yang men-submit DN retur | DOC-09 FD-35, SOP-28: Supervisor Lokasi (`SALES_MANAGER`) | Matriks DOC-18 §3.3: `SALES_MANAGER` dan `STOCK_MANAGER`. Kartu O2C bagian C: lajur Gudang, `STOCK_USER` | Ikuti permission `sales_return.submit`. `STOCK_USER` tidak men-submit retur |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 14 | SI dengan update stok tidak bisa dibangun dari model yang ada. `SALES_INVOICE` tidak punya `update_stock`, jam posting, batch, dan nilai pokok; `STOCK_LEDGER_ENTRY` tidak mengenal SI sebagai sumber; `customer_id` wajib padahal ringkasan harian tidak punya pelanggan; `INTEGRATION_SERVICE` tidak memegang `sales_invoice.submit` | Jangan dibangun dulu. CFG-SL07 tetap Tidak di semua PT (K43). Usulkan pelanggan umum per PT untuk ringkasan harian |
| 15 | Pengaruh retur terhadap SO. `returned_qty` ada di DOC-20, tetapi tidak ada aturan apakah qty yang dikembalikan membuka lagi sisa SO | Sisa SO tidak terbuka lagi. Barang pengganti memakai SO baru |
| 16 | Quotation untuk calon pelanggan. DOC-20 menyediakan `prospect_name`, sedangkan SO wajib `customer_id` dan FR-SL-001 hanya menyebut Customer | Konversi ke SO ditolak sampai pelanggannya terdaftar di master |
| 17 | Kode dan daftar yang belum ada:<br>• Teks pesan OPS-VAL yang bertanda — di [spec.md](spec.md#pesan)<br>• Kode untuk konversi Quotation kedaluwarsa (AC-SL-001a), SI update stok saat CFG-SL07 = Tidak (AC-SL-010b), dan penolakan SO/SI ke pelanggan internal (`represents_company_id` terisi, selama FR-SL-015 belum dibangun)<br>• Daftar field SCR-46, SCR-47, dan SCR-48<br>• Format cetak Quotation, SO, dan DN (DOC-22 F-08) | Minta kode dan teks ke System Analyst. Field layar mengikuti kolom di [data.md](data.md). Cetak PDF Quotation menunggu F-08 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
