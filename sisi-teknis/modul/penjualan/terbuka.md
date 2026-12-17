# Terbuka: Penjualan (M15)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance, Accounting, dan Penjualan juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/penjualan/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **OQ-FIN-35:** konfirmasi usulan 17 Des 2026 (DOC-25 K22): uang yang masuk sebelum barang dikirim dicatat sebagai uang muka, pendapatan diakui saat barang dikirim, dan PPN mengikuti saat uang diterima. Bila disetujui, jalur SI barang stok sebelum DN tidak diperlukan | SI barang stok langsung dari SO (R-35.9, AC-SL-009c). SI dari DN dan SI jasa tidak tertahan | M15 | Accounting |
| 3 | **TA-24, TA-06, OQ-FIN-07:** konfirmasi usulan 17 Des 2026 (DOC-25 K19): penerimaan properti dicatat langsung per pelanggan, sebelum PPJB ke 2121 dan setelah PPJB ke 2122. Booking fee dianggap tidak dikembalikan (**Asumsi**). Modul unit dan PPJB di luar go-live (DOC-25 K1) | SO dan SI untuk unit properti, termasuk pendapatan 4120. Sisi pembayarannya di [terbuka.md faktur-pembayaran](../faktur-pembayaran/terbuka.md#1-keputusan-yang-memblokir) | M15 | Finance, Accounting, Sales |
| 5 | **OQ-FIN-12:** sistem Gym menyediakan API atau hanya ekspor data? Bentuknya sudah diputuskan 7 Des 2026 (OQ-OPS-20): ringkasan harian per gudang | SI dengan update stok (FR-SL-010, P1), lihat juga nomor 14 | Sebelum CFG-SL07 = Ya | IT Gym |

### Sudah dijawab (17 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 2 | SO yang sudah disetujui dibatalkan lewat pengajuan pembuat dengan alasan, lalu disetujui penyetuju terakhir. DN tidak punya penyetuju: disetujui atasan modulnya, misalnya Kepala Gudang (**Usulan**). Ditolak bila sudah ada dokumen turunan (OQ-WF-07, K9) | Belum ada permission untuk membatalkan DN. SO tanpa langkah persetujuan: `SALES_MANAGER` lewat `sales_order.close` (**Usulan**) |
| 4 | Persetujuan harga dan kredit memakai modul workflow DOC-24, WFT-06 (K5) | Masukkan tabel `WORKFLOW_*` ([DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §11) ke ERD |

## 2. Ketergantungan antar-milestone

**6. Penjualan memakai tabel yang dimiliki modul lain, dan sebagian tabelnya dibutuhkan lebih awal.** DOC-12 §9 hanya menulis M13 sebagai syarat M15 dan tidak mengatur urutan M14 dan M15.

| Yang dibutuhkan | Ada di | Dipakai untuk |
|---|---|---|
| `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | Pajak dan jadwal bayar terisi saat SO dibuat (AC-SL-002a) |
| Outstanding SI | [faktur-pembayaran](../faktur-pembayaran/data.md) | Hitungan batas kredit (R-35.4) |
| Modul workflow (`WORKFLOW_*`) | [voucher](../voucher/spec.md) (M4) | Persetujuan harga dan kredit |
| Sebaliknya: `DELIVERY_NOTE` dari modul ini | Transfer antar-PT FD-38, [stok](../stok/spec.md) (M13) | DN di PT asal berpasangan dengan PR di PT tujuan (DR-OPS-023) |

**Saran:** buat `DOCUMENT_TAX_LINE` dan `PAYMENT_SCHEDULE` di milestone yang jalan lebih dulu antara M14 dan M15. Buat tabel dan layanan submit `DELIVERY_NOTE` di M13, lalu layarnya di M15. **Default sementara:** sebelum SI ada, eksposur kredit hanya dihitung dari SO yang belum ditagih.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68 dan §3.69).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Jalur bayar dulu: apa buktinya pelanggan sudah membayar | DOC-12 §10: SI tanpa DN yang belum dibayar ditolak OPS-VAL-025. Jadi uang harus masuk lebih dulu | R-35.9, BR-OPS-024: SI terbit dulu, lalu Payment Entry melunasi 1120 tanpa akun uang muka. Uang yang masuk sebelum SI hanya bisa dicatat terhadap SO, dan itu menjadi uang muka (FR-SL-006) | Matikan jalur ini: SI barang stok selalu wajib DN (CFG-SL02). Uang yang masuk lebih dulu dicatat sebagai uang muka terhadap SO. Jangan jalankan AC-SL-009c. Default ini sama dengan usulan nomor 1 |
| 9 | Status dan hasil cek SO | DOC-09 FD-35, DOC-18 §7: satu status Menunggu Persetujuan. DOC-20: `order_status` tidak punya nilai itu, dan `credit_check_result` = `PASSED`, `WARNED`, `BYPASSED`, `BLOCKED`. AC-SL-005a: SO yang melewati batas ditolak | DOC-24 WFT-06 dan AC-SL-004a: dua status, Menunggu Persetujuan Harga dan Menunggu Persetujuan Kredit; hasil cek `OK`, `WARNED`, `BLOCKED`. SOP-28: SO menunggu override | Dua status seperti WFT-06, dokumen tetap `DRAFT` sampai langkah terakhir. Nilai hasil cek memakai DOC-20 |
| 11 | Prioritas batas kredit | FR-SL-005: P1 | DOC-12 §9: menjadi syarat selesai M15 | Bangun di M15 dengan mode Peringatan dan Blokir |
| 12 | Siapa yang men-submit DN retur | DOC-09 FD-35, SOP-28: `SALES_MANAGER` | Matriks DOC-09 §3.3: `SALES_MANAGER` dan `STOCK_MANAGER`. Kartu O2C bagian C: lajur Gudang, `STOCK_USER` | Ikuti permission `sales_return.submit`. `STOCK_USER` tidak men-submit retur |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 13 | Batas diskon. FR-SL-004, R-35.3, dan CFG-SL04 menyebut "diskon di atas batas", tetapi tidak ada nilai, parameter, atau kolom untuk batas itu | Hanya periksa harga akhir terhadap price list. Diskon yang membuat harga di bawah price list ikut tertahan |
| 14 | SI dengan update stok tidak bisa dibangun dari model yang ada. `SALES_INVOICE` tidak punya `update_stock`, jam posting, batch, dan nilai pokok; `STOCK_LEDGER_ENTRY` tidak mengenal SI sebagai sumber; `customer_id` wajib padahal ringkasan harian tidak punya pelanggan; `INTEGRATION_SERVICE` tidak memegang `sales_invoice.submit` | Jangan dibangun dulu. CFG-SL07 tetap Tidak di semua PT. Usulkan pelanggan umum per PT untuk ringkasan harian |
| 15 | Pengaruh retur terhadap SO. `returned_qty` ada di DOC-20, tetapi tidak ada aturan apakah qty yang dikembalikan membuka lagi sisa SO | Sisa SO tidak terbuka lagi. Barang pengganti memakai SO baru |
| 16 | Quotation untuk calon pelanggan. DOC-20 menyediakan `prospect_name`, sedangkan SO wajib `customer_id` dan FR-SL-001 hanya menyebut Customer | Konversi ke SO ditolak sampai pelanggannya terdaftar di master |
| 17 | Kode dan daftar yang belum ada:<br>• Teks pesan semua OPS-VAL<br>• Kode untuk konversi Quotation kedaluwarsa (AC-SL-001a), SI update stok saat CFG-SL07 = Tidak (AC-SL-010b), dan penolakan SO/SI ke pelanggan internal (`represents_company_id` terisi, selama FR-SL-015 belum dibangun)<br>• Daftar field SCR-46, SCR-47, dan SCR-48<br>• Format cetak Quotation, SO, dan DN (DOC-22 F-08) | Minta kode dan teks ke System Analyst. Field layar mengikuti kolom di [data.md](data.md). Cetak PDF Quotation menunggu F-08 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
