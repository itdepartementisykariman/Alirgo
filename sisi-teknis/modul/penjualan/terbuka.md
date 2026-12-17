# Terbuka: Penjualan (M15)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance, Accounting, dan Penjualan juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/penjualan/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **OQ-FIN-35 (ditahan 11 Des 2026):** bila SI terbit sebelum DN karena pelanggan membayar dulu tanpa DP, pendapatan dan PPN keluaran diakui saat SI terbit atau menunggu DN? DOC-12 §11.2: belum boleh dibangun sebagai aturan final | SI barang stok langsung dari SO (R-35.9, AC-SL-009c). SI dari DN dan SI jasa tidak tertahan | M15 | Finance, Accounting |
| 2 | **OQ-WF-07:** siapa boleh membatalkan SO yang sudah Submitted, dan apakah perlu persetujuan? DOC-09 §3.2 sudah memberi hak itu ke `SALES_MANAGER` lewat `sales_order.close`, tetapi DOC-12 §11.3 (17 Des 2026) masih mencatatnya terbuka. Permission untuk membatalkan DN tidak ada sama sekali | Aksi Cancel pada SO dan DN (FR-SL-013, R-35.11). Close tidak tertahan | M15 | Finance, Operasional |
| 3 | **TA-24, TA-06, OQ-FIN-07:** bagaimana booking fee, DP, dan angsuran properti dicatat selama modul unit dan PPJB belum ada? Modul itu di luar go-live (DOC-25 K1, 16 Des 2026) | SO dan SI untuk unit properti, termasuk pendapatan 4120. Sisi pembayarannya di [terbuka.md faktur-pembayaran](../faktur-pembayaran/terbuka.md#1-keputusan-yang-memblokir) | M15 | Finance, Accounting, Sales |
| 4 | **OQ-WF-01, OQ-WF-02:** persetujuan harga dan kredit disimpan di `DOCUMENT_APPROVAL` yang ada, atau di modul workflow DOC-24 (`WORKFLOW_*`, WFT-06)? | Tempat menyimpan keputusan setuju dan tolak. Aturannya tidak berubah | M4, paling lambat M15 | Product Owner, System Analyst, Engineering Lead |
| 5 | **OQ-FIN-12:** sistem Gym menyediakan API atau hanya ekspor data? Bentuknya sudah diputuskan 7 Des 2026 (OQ-OPS-20): ringkasan harian per gudang | SI dengan update stok (FR-SL-010, P1), lihat juga nomor 14 | Sebelum CFG-SL07 = Ya | IT Gym |

## 2. Ketergantungan antar-milestone

**6. Penjualan memakai tabel yang dimiliki modul lain, dan sebagian tabelnya dibutuhkan lebih awal.** DOC-12 §9 hanya menulis M13 sebagai syarat M15 dan tidak mengatur urutan M14 dan M15.

| Yang dibutuhkan | Ada di | Dipakai untuk |
|---|---|---|
| `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE` | [faktur-pembayaran](../faktur-pembayaran/data.md) | Pajak dan jadwal bayar terisi saat SO dibuat (AC-SL-002a) |
| Outstanding SI | [faktur-pembayaran](../faktur-pembayaran/data.md) | Hitungan batas kredit (R-35.4) |
| `DOCUMENT_APPROVAL` | [pembelian](../pembelian/data.md) (M14) | Persetujuan harga dan kredit |
| Sebaliknya: `DELIVERY_NOTE` dari modul ini | Transfer antar-PT FD-38, [stok](../stok/spec.md) (M13) | DN di PT asal berpasangan dengan PR di PT tujuan (DR-OPS-023) |

**Saran:** buat `DOCUMENT_TAX_LINE`, `PAYMENT_SCHEDULE`, dan `DOCUMENT_APPROVAL` di milestone yang jalan lebih dulu antara M14 dan M15. Buat tabel dan layanan submit `DELIVERY_NOTE` di M13, lalu layarnya di M15. **Default sementara:** sebelum SI ada, eksposur kredit hanya dihitung dari SO yang belum ditagih.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Jalur bayar dulu: apa buktinya pelanggan sudah membayar | DOC-12 §10: SI tanpa DN yang belum dibayar ditolak OPS-VAL-025. Jadi uang harus masuk lebih dulu | R-35.9, BR-OPS-024: SI terbit dulu, lalu Payment Entry melunasi 1120 tanpa akun uang muka. Uang yang masuk sebelum SI hanya bisa dicatat terhadap SO, dan itu menjadi uang muka (FR-SL-006) | Matikan jalur ini: SI barang stok selalu wajib DN (CFG-SL02). Uang yang masuk lebih dulu dicatat sebagai uang muka terhadap SO. Jangan jalankan AC-SL-009c sampai nomor 1 dijawab |
| 8 | Penjualan ke PT sendiri (pelanggan internal) | FR-SL-015, R-35.12: margin antar-PT di luar baseline (P2), barang dikirim lewat FD-38 senilai harga pokok (OQ-OPS-04, 7 Des 2026) | DOC-20 §4: SO ke pelanggan internal menjadi transaksi antar-PT, dan DR-OPS-036 mewajibkan pasangannya. FR-SL-015 belum punya kriteria uji | Tolak SO dan SI ke pelanggan dengan `represents_company_id` terisi, dan arahkan ke transfer FD-38. Kode pesannya belum ada (nomor 17) |
| 9 | Status dan hasil cek SO | DOC-09 FD-35, DOC-18 §7: satu status Menunggu Persetujuan. DOC-20: `order_status` tidak punya nilai itu, dan `credit_check_result` = `PASSED`, `WARNED`, `BYPASSED`, `BLOCKED`. AC-SL-005a: SO yang melewati batas ditolak | DOC-24 WFT-06 dan AC-SL-004a: dua status, Menunggu Persetujuan Harga dan Menunggu Persetujuan Kredit; hasil cek `OK`, `WARNED`, `BLOCKED`. SOP-28: SO menunggu override | Dua status seperti WFT-06, dokumen tetap `DRAFT` sampai langkah terakhir. Nilai hasil cek memakai DOC-20 |
| 10 | Kapan nomor SO diberikan | CFG-SL05, QD-OPS-11 (7 Des 2026): saat simpan (`ON_SAVE`) | BR-OPS-027, AC-SL-002b, DOC-24 D-WF-09: saat submit | Ikuti CFG-SL05, sehingga nomor SO boleh berlubang. DN tetap saat submit di semua dokumen |
| 11 | Prioritas batas kredit | FR-SL-005: P1 | DOC-12 §9: menjadi syarat selesai M15 | Bangun di M15 dengan mode Peringatan dan Blokir |
| 12 | Siapa yang men-submit DN retur | DOC-09 FD-35, SOP-28: `SALES_MANAGER` | Matriks DOC-09 §3.3: `SALES_MANAGER` dan `STOCK_MANAGER`. Kartu O2C bagian C: lajur Gudang, `STOCK_USER` | Ikuti permission `sales_return.submit`. `STOCK_USER` tidak men-submit retur |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 13 | Batas diskon. FR-SL-004, R-35.3, dan CFG-SL04 menyebut "diskon di atas batas", tetapi tidak ada nilai, parameter, atau kolom untuk batas itu | Hanya periksa harga akhir terhadap price list. Diskon yang membuat harga di bawah price list ikut tertahan |
| 14 | SI dengan update stok tidak bisa dibangun dari model yang ada. `SALES_INVOICE` tidak punya `update_stock`, jam posting, batch, dan nilai pokok; `STOCK_LEDGER_ENTRY` tidak mengenal SI sebagai sumber; `customer_id` wajib padahal ringkasan harian tidak punya pelanggan; `INTEGRATION_SERVICE` tidak memegang `sales_invoice.submit` | Jangan dibangun dulu. CFG-SL07 tetap Tidak di semua PT. Usulkan pelanggan umum per PT untuk ringkasan harian |
| 15 | Pengaruh retur terhadap SO. `returned_qty` ada di DOC-20, tetapi tidak ada aturan apakah qty yang dikembalikan membuka lagi sisa SO | Sisa SO tidak terbuka lagi. Barang pengganti memakai SO baru |
| 16 | Quotation untuk calon pelanggan. DOC-20 menyediakan `prospect_name`, sedangkan SO wajib `customer_id` dan FR-SL-001 hanya menyebut Customer | Konversi ke SO ditolak sampai pelanggannya terdaftar di master |
| 17 | Kode dan daftar yang belum ada:<br>• Teks pesan semua OPS-VAL<br>• Kode untuk konversi Quotation kedaluwarsa (AC-SL-001a), SI update stok saat CFG-SL07 = Tidak (AC-SL-010b), dan pelanggan internal (nomor 8)<br>• Daftar field SCR-46, SCR-47, dan SCR-48<br>• Format cetak Quotation, SO, dan DN (DOC-22 F-08) | Minta kode dan teks ke System Analyst. Field layar mengikuti kolom di [data.md](data.md). Cetak PDF Quotation menunggu F-08 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
