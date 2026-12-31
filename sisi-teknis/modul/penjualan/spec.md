# Penjualan umum (M15)

> **Ditunda sampai setelah go-live 29 Maret 2027 (DOC-25 K35, 26 Des 2026).** Penjualan barang dan jasa di luar unit properti tidak dibangun untuk go-live: SCR-46 sampai SCR-48, FR-SL-001–008, 010, 012–015, CFG-SL, dan WFT-06. Jangan membuat layar, menu, atau alurnya. **Penjualan unit properti** adalah satu-satunya isi Sales saat go-live dan ada di [penjualan-unit](../penjualan-unit/spec.md) (M18, DOC-25 K30).

| | |
|---|---|
| Status | **Ditahan sampai setelah go-live** (DOC-25 K35). Untuk go-live hanya tabelnya yang dibuat lewat migrasi dan dibiarkan kosong. Isi halaman ini dipertahankan sebagai rancangan untuk tahap berikutnya |
| Milestone | M15, **setelah go-live**. Saat dibangun butuh M13 (buku stok), M12 (pelanggan, barang, price list, batas kredit), M8 (posting lewat FD-17), dan M3–M4 (voucher, persetujuan) |
| Cakupan | FD-35 |
| Kebutuhan | FR-SL-001 … (lihat tabel Kebutuhan). FR-SL-009 dan FR-SL-011 tetap ikut go-live lewat [faktur-pembayaran](../faktur-pembayaran/spec.md) |
| Selesai bila | **HPP dibukukan saat DN** (D 5120 / K 1150 pada rate berjalan); SI membukukan pendapatan 4130. Qty DN ≤ sisa SO (OPS-VAL-018). Batas kredit WARNED/BLOCKED sesuai CFG-SL03. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/penjualan) |

## Kesiapan per bagian

**Yang dikerjakan untuk go-live:**

| Bagian | Status | Catatan |
|---|---|---|
| Enam tabel SA-16 (`QUOTATION` sampai `DELIVERY_NOTE_ITEM`) | Siap dibangun | Dibuat lewat migrasi dan dibiarkan kosong, karena faktur, jadwal bayar, dan pembayaran punya kunci asing opsional ke sini. Lihat [data.md](data.md) |
| `DELIVERY_NOTE` untuk transfer antar-PT (FR-ST-007, P1) | Siap dibangun | Layar dan alurnya di [stok](../stok/spec.md), mengikuti jadwal modul itu ([terbuka 6](terbuka.md#2-ketergantungan-antar-milestone)) |
| Faktur dan penerimaan uang (FR-SL-009, FR-SL-011) | Siap dibangun | Di [faktur-pembayaran](../faktur-pembayaran/spec.md). Faktur jasa atau sewa langsung tanpa SO belum diputuskan ([terbuka 18](terbuka.md#1-keputusan-yang-memblokir)) |

**Yang menunggu setelah go-live:**

| Bagian | Status | Catatan |
|---|---|---|
| Quotation (SCR-46, P1) | **Ditahan** | K35. Saat dibuka: cetak PDF menunggu format ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)); calon pelanggan [terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Sales Order: isi, harga, pajak, batas kredit (SCR-47) | **Ditahan** | K35. Status memakai default ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)) |
| Sales Order: persetujuan harga dan kredit (WFT-06) | **Ditahan** | K35. Penyetujunya sudah diputuskan: Supervisor Lokasi, lalu DBO (K32). WFT-06 tidak disiapkan untuk go-live |
| Delivery Note ke pelanggan dan HPP (SCR-48) | **Ditahan** | K35 |
| Retur penjualan | **Ditahan** | K35. Pelaku dan sisa SO memakai default ([terbuka 12](terbuka.md#3-pertentangan-antar-dokumen), [15](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Close dan Cancel SO, Cancel DN | **Ditahan** | K35. Permission untuk membatalkan DN belum ada ([terbuka 2](terbuka.md#sudah-dijawab)) |
| SI dengan update stok, kasir gym (P1) | **Ditahan** | K35 dan K43: stok gym tetap di sistem GFC sampai ringkasan kasirnya siap ([terbuka 5](terbuka.md#1-keputusan-yang-memblokir), [14](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| SI barang stok sebelum DN | Tidak dibangun | SI selalu setelah DN. Uang yang masuk lebih dulu dicatat sebagai uang muka (DOC-25 K22) |
| Penjualan antar-PT dengan margin (FR-SL-015) | Tidak dibangun | P2, di luar baseline (OQ-OPS-04) |

**Di luar modul ini:** penjualan unit properti: booking, PPJB, jadwal bayar, bukti bayar, pembatalan ([penjualan-unit](../penjualan-unit/spec.md)); Sales Invoice, credit note, uang muka, dan penerimaan uang ([faktur-pembayaran](../faktur-pembayaran/spec.md)); transfer barang antar-PT senilai harga pokok dan valuasi ([stok](../stok/spec.md)); pelanggan, price list, pricing rule, batas kredit, dan layar parameter SCR-56 ([master-data](../master-data/spec.md)); laporan laba kotor dan piutang ([laporan](../laporan/spec.md)). FR-SL-006, 009, 010, dan 011 tetap dicantumkan di sini karena alurnya satu, tetapi dibangun di faktur-pembayaran.

## Kebutuhan

Semua kebutuhan di bawah menunggu setelah go-live, kecuali FR-SL-009 dan FR-SL-011.

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-SL-001 | P1 | QUOTATION untuk Customer dengan masa berlaku, cetak PDF, konversi ke SO; status Open / Ordered / Lost / Expired. [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-SL-002 | P0 | SALES_ORDER dengan header PT, project, pelanggan, tanggal kirim, gudang, price list, syarat bayar; harga, pajak (TAX_TEMPLATE, ITEM_TAX_TEMPLATE), dan PAYMENT_SCHEDULE terisi otomatis. |
| FR-SL-003 | P0 | Validasi header: project ditugaskan ke PT pada tanggal dokumen, gudang milik PT dan mengizinkan project, pihak/barang diizinkan untuk PT. |
| FR-SL-004 | P0 | Harga di bawah price list atau diskon di atas batas memerlukan persetujuan `price.override` sebelum submit (CFG-SL04). Sampai batas CFG-SL08 cukup Supervisor Lokasi; di atasnya dilanjutkan ke DBO. Bila batas kosong, Supervisor Lokasi memutuskan dan DBO diberi tahu (DOC-25 K32). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-SL-005 | P1 | Cek batas kredit per PT (CUSTOMER_CREDIT_LIMIT): piutang terbuka + SO belum ditagih + SO baru dibandingkan batas; mode peringatan atau blokir (CFG-SL03); override `credit_limit.override`. [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-SL-006 | P1 | Uang muka pelanggan: PAYMENT_ENTRY terhadap SO dicatat ke 2123, lalu dialokasikan saat Sales Invoice. Berlaku juga untuk pelanggan yang membayar penuh sebelum barang dikirim; untuk PT berstatus PKP, PPN dicatat saat uang diterima (17 Des 2026, DOC-25 K22). Tidak ikut go-live (17 Des 2026, DOC-25 K24); sementara dicatat lewat voucher jurnal. Uang muka penjualan unit properti tidak memakai FR ini (DOC-25 K30, FR-PROP-23). Kelebihan bayar pelanggan mengikuti BR-OPS-041 selama fitur ini ditunda (29 Des 2026, DOC-25 K64). |
| FR-SL-007 | P0 | DELIVERY_NOTE dari SO (boleh parsial dan dari beberapa SO pelanggan sama), memotong stok dan membentuk HPP pada rate valuasi saat posting. |
| FR-SL-008 | P0 | Qty DN tidak melebihi sisa SO + toleransi CFG-SL06; stok tidak cukup ditolak bila CFG-ST02 = Tidak. |
| FR-SL-009 | P0 | SALES_INVOICE (Accounting) dibuat dari DN atau SO, boleh tagih parsial; barang STOCK wajib lewat DN bila CFG-SL02 = Ya, juga bila pelanggan sudah membayar (17 Des 2026, DOC-25 K22); jasa/NON_STOCK langsung dari SO. [⚠18](terbuka.md#1-keputusan-yang-memblokir) |
| FR-SL-010 | P1 | Sales Invoice dengan update stok (penjualan kounter, tanpa DN) bila CFG-SL07 = Ya; membentuk HPP seperti DN. [⚠5](terbuka.md#1-keputusan-yang-memblokir) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-SL-011 | P0 | PAYMENT_ENTRY penerimaan (dibuat Finance) dialokasikan ke satu atau beberapa SI (PAYMENT_ENTRY_REFERENCE); status SI Unpaid → Partly Paid → Paid; rekening milik PT dan terdaftar untuk project (FD-33). |
| FR-SL-012 | P0 | Retur penjualan: DN retur merujuk DN asal (stok masuk pada rate keluar asal), SI retur (credit note) merujuk SI asal; gudang tujuan boleh tipe DAMAGED. [⚠12](terbuka.md#3-pertentangan-antar-dokumen) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-SL-013 | P0 | Penutupan dan pembatalan SO: Close menghentikan sisa qty; Cancel hanya bila tidak ada DN/SI aktif. |
| FR-SL-014 | P1 | Pemilihan batch saat DN dengan saran FEFO (kedaluwarsa terdekat lebih dulu); batch kedaluwarsa diblokir sesuai CFG-ST06. |
| FR-SL-015 | P2 | Penjualan antar-PT dengan margin melalui pelanggan internal (`represents_company`) yang otomatis membentuk Purchase Receipt/Invoice di PT lawan. OQ-OPS-04 ditutup (7 Des 2026) dengan baseline senilai harga pokok; fitur margin tetap P2 dan di luar baseline. |

## Layar dan hak akses

Ketiga layar dibangun setelah go-live (DOC-25 K35). Menu Sales saat go-live hanya memuat layar penjualan unit.

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-46 | Quotation | Penawaran | Sales › Quotation | FD-35 |
| SCR-47 | Sales Order | Pesanan Penjualan | Sales › Sales Order | FD-35 |
| SCR-48 | Delivery Note | Surat Jalan | Sales › Delivery Note | FD-35, FD-38 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `quotation.manage` | Buat, ubah, submit Quotation | `SALES_USER`, `SALES_MANAGER` |
| `sales_order.create` | Buat draft Sales Order | `SALES_USER`, `SALES_MANAGER` |
| `sales_order.submit` | Submit Sales Order | `SALES_USER`, `SALES_MANAGER` |
| `sales_order.close` | Menutup sisa SO, membatalkan SO | `SALES_MANAGER` |
| `price.override` | Menyetujui harga jual di bawah price list atau diskon di atas batas (CFG-SL04). Sampai batas CFG-SL08: Supervisor Lokasi; di atasnya: DBO | `SALES_MANAGER` (sampai batas CFG-SL08), `BU_APPROVER` (di atasnya) |
| `credit_limit.override` | Meloloskan SO yang melampaui batas kredit (CFG-SL03) | `BU_APPROVER` |
| `delivery_note.submit` | Submit Delivery Note | `STOCK_USER`, `STOCK_MANAGER` |
| `sales_return.submit` | Submit DN retur dan meminta credit note | `SALES_MANAGER`, `STOCK_MANAGER` [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| `sales_invoice.submit` | Submit Sales Invoice (Accounting) | `ACCOUNTANT` |

Role `SALES_MANAGER` tampil di layar sebagai **Supervisor Lokasi (Sales Manager)**, dan `BU_APPROVER` sebagai **DBO** (DOC-25 K32, K77). Server memeriksa **permission**, bukan nama role.

---

## A. Penjualan (SCR-46, SCR-47, SCR-48)

_FD-35_

> **Setelah go-live (26 Des 2026, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** FD-35 dan layar SCR-46–SCR-48 tidak dibangun untuk go-live. Tabelnya tetap ada di ERD. Penjualan unit properti bukan bagian FD ini.

**Referensi:** FR-SL-001–FR-SL-015 (DOC-18 §6.2), DOC-18 §5.1–§5.2, BR-OPS-006, BR-OPS-008, BR-OPS-010, BR-OPS-023, BR-OPS-030, OPS-SOD-06, OPS-SOD-07, D-OPS-07, FD-33. Acuan perilaku: ERPNext Quotation → Sales Order → Delivery Note → Sales Invoice.

**Tujuan:** mencatat penawaran, pesanan, dan pengiriman barang per PT dan project, dengan pengendalian harga dan batas kredit, serta membentuk HPP saat barang keluar; penagihan dan penerimaan kas dilanjutkan di FD-33 (SCR-37, SCR-39).

**Layar dan aktor:**

| Layar | Aktor | Permission |
|---|---|---|
| SCR-46 Quotation (P1) | `SALES_USER` | `quotation.manage` |
| SCR-47 Sales Order | `SALES_USER` (buat, submit); `SALES_MANAGER` (persetujuan harga sampai batas, close); DBO = `BU_APPROVER` (harga di atas batas, override kredit) | `sales_order.create`, `sales_order.submit`, `sales_order.close`, `price.override`, `credit_limit.override` |
| SCR-48 Delivery Note (termasuk retur penjualan) | `STOCK_USER` (kirim); `SALES_MANAGER` (retur) | `delivery_note.submit`, `sales_return.submit` |
| SCR-37 Sales Invoice (FD-33) | `ACCOUNTANT` | `sales_invoice.submit` |

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | (P1) `SALES_USER` membuat Quotation untuk Customer dengan masa berlaku, mencetak PDF, lalu mengonversinya ke SO. Quotation lewat masa berlaku berstatus Expired dan harus diperpanjang sebelum dikonversi. [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 2 | Sales Order diisi header PT, project, pelanggan, tanggal kirim, gudang, price list, dan syarat bayar. Harga, pajak (tarif PPN dari CFG-P07), dan jadwal bayar terisi otomatis dari master (FD-34). |
| 3 | Saat submit, sistem memeriksa harga terhadap price list (CFG-SL04) dan batas kredit per PT (CFG-SL03). Harga di bawah price list membuat SO berstatus Menunggu Persetujuan sampai pemegang `price.override` selain pembuat menyetujui. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| 4 | Delivery Note dibuat dari satu atau beberapa SO pelanggan yang sama (boleh parsial). Saat submit, stok keluar dari kunci item + gudang + project dan HPP dibentuk pada rate valuasi saat posting. |
| 5 | Sales Invoice (Accounting) dibuat dari DN, atau langsung dari SO untuk jasa/NON_STOCK (FD-33). Penjualan kounter dengan update stok hanya bila CFG-SL07 = Ya. [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 6 | Retur: DN retur merujuk DN asal (stok masuk pada rate keluar asal; gudang tujuan boleh tipe DAMAGED), SI retur (credit note) merujuk SI asal. [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 7 | Status turunan SO diperbarui otomatis dari qty terkirim dan tertagih: To Deliver and Bill → To Deliver / To Bill → Completed; Close menghentikan sisa qty. |

**Jurnal GL** (DOC-18 §8; dibentuk lewat FD-41):

| Dokumen | Jurnal |
|---|---|
| Quotation, Sales Order | Tidak ada |
| Delivery Note | D 5120 HPP · K 1150 Persediaan (rate valuasi), project header DN |
| SI dengan update stok (CFG-SL07) | Pendapatan dan HPP dalam satu voucher |
| DN retur | D 1150 · K 5120 pada rate DN asal, project DN asal |
| SI dan SI retur | FD-33 (D 1120 · K 4130 · K 2130; credit note kebalikannya) |

**Contoh:** SO PT C1a project C1, 100 BTL `MNM-0001` @ Rp 5.000 dari `C1A-UTAMA`. DN 60 BTL dengan rate valuasi Rp 3.200 → stok berkurang 60, D 5120 / K 1150 Rp 192.000 project C1, status SO To Deliver and Bill (60% terkirim).

| ID | Aturan |
|---|---|
| R-35.1 | Header SO/DN wajib PT dan project; project ditugaskan ke PT pada tanggal dokumen (OPS-VAL-015). Gudang harus milik PT dokumen dan mengizinkan project (OPS-VAL-007, OPS-VAL-028); pelanggan dan barang harus diizinkan untuk PT (OPS-VAL-014). |
| R-35.2 | Dokumen turunan (DN dari SO, SI dari DN) wajib ber-PT dan ber-project sama dengan dokumen asal (BR-OPS-001, BR-OPS-002). |
| R-35.3 | Rate di bawah price list atau diskon di atas batas memerlukan persetujuan `price.override` sebelum SO Submitted (CFG-SL04, OPS-VAL-021). Sampai batas CFG-SL08 cukup Supervisor Lokasi, di atasnya dilanjutkan ke DBO (DOC-25 K32, DOC-24 WFT-06). Pembuat SO tidak dapat menyetujui harga SO-nya sendiri (OPS-SOD-06, ACC-VAL-013). Persetujuan tercatat di modul workflow (DOC-25 K5). |
| R-35.4 | Batas kredit dihitung per PT: piutang terbuka + nilai SO belum ditagih + SO baru dibandingkan Credit Limit (BR-OPS-030). CFG-SL03 = Peringatan (default) menampilkan peringatan; Blokir menolak submit (OPS-VAL-022) kecuali disetujui pemegang `credit_limit.override` selain pembuat SO, yaitu DBO (OPS-SOD-07). Bila `bypass_credit_limit_check_at_sales_order` = Ya, cek dipindah ke Sales Invoice. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| R-35.5 | DN wajib merujuk SO bila CFG-SL01 = Ya (OPS-VAL-025). Qty DN ≤ sisa SO + toleransi CFG-SL06 (default 0%; OPS-VAL-018). |
| R-35.6 | Stok keluar tidak boleh melebihi saldo kunci item + gudang + project pada tanggal posting maupun tanggal sesudahnya bila CFG-ST02 = Tidak (OPS-VAL-017). |
| R-35.7 | HPP diakui saat DN di-submit, bukan saat faktur (BR-OPS-006); nilai HPP disimpan di baris DN dan SLE untuk laporan laba kotor (FD-40). |
| R-35.8 | Barang ber-batch wajib memilih batch; sistem menyarankan FEFO, batch kedaluwarsa diperingatkan atau diblokir sesuai CFG-ST06 (OPS-VAL-030). |
| R-35.9 | Sales Invoice barang STOCK wajib melalui DN bila CFG-SL02 = Ya (OPS-VAL-025), **juga bila pelanggan sudah membayar**; jasa/NON_STOCK dapat ditagih langsung dari SO. **Urutan bayar dan barang (diputuskan 17 Des 2026, DOC-25 K22, OQ-FIN-35 ditutup; menggantikan aturan 11 Des 2026):** barang boleh dikirim sebelum atau sesudah pembayaran. Uang yang diterima sebelum barang dikirim, sebagian maupun penuh, dicatat sebagai uang muka (2123; FD-33 R-33.3) dan dialokasikan saat SI terbit. Pendapatan diakui saat barang dikirim lewat DN lalu SI. Untuk PT berstatus PKP, PPN mengikuti saat uang diterima. Pembayaran setelah SI terbit melunasi piutang langsung (D bank / K 1120). [⚠18](terbuka.md#1-keputusan-yang-memblokir) |
| R-35.10 | Retur wajib merujuk dokumen asal; qty retur ≤ qty asal − retur sebelumnya; nilai memakai rate dokumen asal (BR-OPS-023, OPS-VAL-034). DN asal berstatus Return Issued. [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-35.11 | SO dapat di-Close (sisa qty dihentikan, alasan wajib) kapan saja; Cancel hanya bila tidak ada DN/SI aktif (OPS-VAL-026). DN Submitted tidak dapat diubah (OPS-VAL-027); koreksi lewat Cancel + Amend dalam periode terbuka atau lewat retur. |
| R-35.12 | Penjualan antar-PT dengan margin (FR-SL-015) di luar baseline (P2); pengiriman barang ke PT lain dalam grup memakai FD-38 senilai harga pokok. |

**Validasi:** OPS-VAL-014–018, 021, 022, 025–028, 030, 034, 037; ACC-VAL-013, ACC-VAL-033.

**Kriteria penerimaan (contoh):** Given sisa SO 40 BTL, when DN 45 BTL di-submit dengan CFG-SL06 = 0%, then ditolak OPS-VAL-018. Given rate Rp 4.200 < Rp 5.000, when `SALES_USER` men-submit SO, then status Menunggu Persetujuan; when `SALES_MANAGER` lain menyetujui, then SO Submitted.

### Alur persetujuan harga dan kredit (WFT-06)

Tidak disiapkan untuk go-live. Alur lengkapnya di [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §10.7. Ringkasnya:

| Keadaan SO | Yang memutuskan |
|---|---|
| Harga sesuai daftar dan kredit cukup | Tidak ada; langsung Submitted |
| Diskon sampai batas CFG-SL08, atau batasnya kosong | Supervisor Lokasi (`price.override`). Bila batasnya kosong, DBO diberi tahu |
| Diskon di atas batas CFG-SL08 | Supervisor Lokasi, lalu DBO |
| Kredit diblokir (CFG-SL03 = Blokir) | DBO (`credit_limit.override`) |
| Pembuatnya Supervisor Lokasi, atau lokasinya tidak punya Supervisor | Langsung ke DBO |

Tidak ada yang menyetujui SO buatannya sendiri, termasuk DBO: SO buatan DBO diputuskan DBO lain pada project atau node induknya.

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-033 | Project tidak ditugaskan ke PT pada tanggal posting | "Baris {n}: {project} tidak ditugaskan ke {PT} pada {tanggal}." |
| ACC-VAL-035 | Baris bank tanpa rekening, atau project tidak terdaftar di rekening | "Baris {n}: pilih rekening bank milik {PT}, dan pastikan {project} terdaftar sebagai pemakai rekening tersebut." |
| OPS-VAL-007 | Gudang, rekening, dan akun di satu dokumen harus milik PT dokumen (padanan ACC-VAL-039) | — |
| OPS-VAL-014 | Barang/pihak/price list yang dibatasi ke PT tertentu tidak dapat dipakai PT lain | — |
| OPS-VAL-015 | Header wajib PT dan project; project ditugaskan ke PT pada tanggal dokumen (padanan ACC-VAL-033) | — |
| OPS-VAL-016 | Qty > 0, rate ≥ 0; UOM punya konversi ke UOM stok; qty bilangan bulat bila UOM `must_be_whole_number` | — |
| OPS-VAL-017 | Stok tidak cukup: qty keluar melebihi saldo kunci valuasi pada tanggal posting atau membuat saldo tanggal sesudahnya negatif (CFG-ST02) | — |
| OPS-VAL-018 | Qty kirim melebihi sisa SO + CFG-SL06 | — |
| OPS-VAL-021 | Harga di bawah price list / diskon di atas batas tanpa persetujuan `price.override` | — |
| OPS-VAL-022 | Batas kredit pelanggan di PT terlampaui (blokir bila CFG-SL03 = Blokir, peringatan bila tidak) | — |
| OPS-VAL-025 | Dokumen pendahulu wajib tidak ada: SI barang stok tanpa DN (CFG-SL02), juga bila pelanggan sudah membayar; PI barang stok tanpa PR (CFG-PU03) kecuali PO bertermin CBD, DN tanpa SO (CFG-SL01) | — |
| OPS-VAL-026 | Dokumen tidak dapat dibatalkan karena ada dokumen turunan aktif | — |
| OPS-VAL-027 | Dokumen Submitted/Cancelled tidak dapat diubah; gunakan Cancel + Amend atau dokumen retur | — |
| OPS-VAL-028 | Gudang bukan node daun, nonaktif, atau project dokumen tidak diizinkan di gudang (MD-086) | — |
| OPS-VAL-030 | Batch/serial wajib kosong, tidak dikenal, sudah terpakai, atau kedaluwarsa (blokir bila CFG-ST06) | — |
| OPS-VAL-034 | Retur tanpa rujukan dokumen asal, atau qty retur melebihi qty asal − retur sebelumnya | — |
| OPS-VAL-037 | Posting GL ditolak Accounting; dokumen tetap Draft, kode ACC-VAL asal ditampilkan | — |
| OPS-VAL-038 | Alokasi Payment Entry melebihi outstanding faktur atau sisa uang muka | — |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-SL-001a | FR-SL-001, P1 | Given Quotation berlaku s.d. 15 Des 2026, when dibuka 16 Des, then status Expired dan konversi ke SO membutuhkan perpanjangan masa berlaku. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-SL-001b | FR-SL-001, P1 | Given Quotation Open, when dikonversi ke SO, then status Ordered dan SO merujuk Quotation. |
| AC-SL-002a | FR-SL-002, P0 | Given PT C1a, project "Sub BU 2.1 - Project C1", gudang `C1A-UTAMA`, when SO 100 BTL `MNM-0001` dibuat, then harga Rp 5.000, PPN dari CFG-P07, total dan PAYMENT_SCHEDULE sesuai Payment Terms pelanggan. |
| AC-SL-002b | FR-SL-002, P0 | Given SO di-submit, then status To Deliver and Bill; nomornya sudah diambil dari seri SO PT C1a saat SO pertama kali disimpan (`ON_SAVE`, CFG-SL05). |
| AC-SL-003a | FR-SL-003, P0 | Given SO PT C1a memilih gudang `C1B-UTAMA` milik PT C1b, when disimpan, then ditolak (OPS-VAL-007). |
| AC-SL-003b | FR-SL-003, P0 | Given SO PT C1a memilih project "Sub BU 3.2 - Project E2" yang tidak ditugaskan ke PT C1a, when disimpan, then ditolak (OPS-VAL-015). |
| AC-SL-004a | FR-SL-004, P0 | Given diskon sampai batas CFG-SL08 dan rate Rp 4.200 < Rp 5.000, when `SALES_USER` submit, then SO berstatus Menunggu Persetujuan Harga; when `SALES_MANAGER` lain menyetujui, then SO Submitted dan keputusannya tercatat di modul workflow. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-SL-004b | FR-SL-004, P0 | Given pembuat SO juga memegang `price.override`, when menyetujui SO-nya sendiri, then ditolak (ACC-VAL-013, OPS-SOD-06). |
| AC-SL-004c | FR-SL-004, P0 | Given diskon di atas batas CFG-SL08, when Supervisor Lokasi menyetujui, then SO menunggu DBO (`BU_APPROVER` pada project itu) dan baru Submitted setelah DBO menyetujui. |
| AC-SL-004d | FR-SL-004, P0 | Given CFG-SL08 kosong, when Supervisor Lokasi menyetujui, then SO Submitted dan DBO menerima pemberitahuan. |
| AC-SL-004e | FR-SL-004, P0 | Given SO dibuat Supervisor Lokasi, atau lokasinya belum punya Supervisor, when harga di bawah price list, then langsung menunggu DBO. |
| AC-SL-005a | FR-SL-005, P1 | Given batas Rp 10.000.000 di PT C1a, eksposur Rp 9.500.000, dan CFG-SL03 = Blokir, when SO Rp 1.000.000 di-submit, then ditolak (OPS-VAL-022) kecuali disetujui pemegang `credit_limit.override` selain pembuat (OPS-SOD-07). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-SL-005b | FR-SL-005, P1 | Given CFG-SL03 = Peringatan, when kondisi sama, then SO tetap Submitted dengan peringatan tercatat. |
| AC-SL-006a | FR-SL-006, P1 | Given Payment Entry DP Rp 2.000.000 terhadap SO, when diposting, then D Bank / K 2123. |
| AC-SL-006b | FR-SL-006, P1 | Given SI Rp 5.550.000 dari SO itu, when DP dialokasikan, then outstanding SI Rp 3.550.000 dan GL D 2123 / K 1120 Rp 2.000.000. |
| AC-SL-006c | FR-SL-006, P1 | Given PT berstatus PKP dan tarif PPN 11%, when pelanggan membayar uang muka Rp 2.220.000 termasuk PPN, then D Bank Rp 2.220.000 / K 2123 Rp 2.000.000 / K 2130 Rp 220.000; when dialokasikan ke SI, then D 2123 Rp 2.000.000 dan D 2130 Rp 220.000 / K 1120 Rp 2.220.000 sehingga PPN tidak tercatat dua kali (DOC-25 K22). |
| AC-SL-007a | FR-SL-007, P0 | Given SO 100 BTL dan rate valuasi Rp 3.200, when DN 60 BTL di-submit, then stok `C1A-UTAMA` project C1 berkurang 60, GL D 5120 / K 1150 Rp 192.000 bertanda project C1, dan SO 60% terkirim. |
| AC-SL-007b | FR-SL-007, P0 | Given dua SO pelanggan yang sama, when satu DN dibuat dari keduanya, then setiap baris DN merujuk baris SO asalnya. |
| AC-SL-008a | FR-SL-008, P0 | Given sisa SO 40 BTL dan CFG-SL06 = 0%, when DN 45 BTL di-submit, then ditolak (OPS-VAL-018). |
| AC-SL-008b | FR-SL-008, P0 | Given saldo 30 BTL dan CFG-ST02 = Tidak, when DN 40 BTL di-submit, then ditolak (OPS-VAL-017). |
| AC-SL-009a | FR-SL-009, P0 | Given DN 60 BTL, when SI dibuat dari DN dan diposting, then qty 60 dan GL D 1120 / K 4130 / K 2130 bertanda project C1, tanpa approval voucher (BR-OPS-012). |
| AC-SL-009b | FR-SL-009, P0 | Given SI barang stok tanpa DN dan CFG-SL02 = Ya, when di-submit, then ditolak (OPS-VAL-025); given SI jasa dari SO, then diterima tanpa DN. |
| AC-SL-009c | FR-SL-009, P0 | Given pelanggan membayar penuh sebelum barang dikirim, when penerimaan diposting, then dicatat sebagai uang muka (K 2123), bukan piutang atau pendapatan; when SI barang stok dibuat sebelum DN, then ditolak (OPS-VAL-025) walaupun sudah dibayar; when DN lalu SI terbit, then HPP terbentuk saat DN (D 5120 / K 1150), pendapatan diakui di SI, dan uang muka dialokasikan (17 Des 2026, DOC-25 K22, menggantikan aturan 11 Des 2026). Bagian pencatatan uang muka diuji bersama FR-SL-006 (P1, DOC-25 K24). |
| AC-SL-010a | FR-SL-010, P1 | Given CFG-SL07 = Ya di PT A1, when SI kounter 2 BTL di gudang `A1-UTAMA` di-submit, then stok berkurang 2 dan satu voucher memuat pendapatan dan HPP. [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-SL-010b | FR-SL-010, P1 | Given CFG-SL07 = Tidak, when SI dengan update stok di-submit, then ditolak. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-SL-011a | FR-SL-011, P0 | Given dua SI Rp 3.000.000 dan Rp 2.000.000, when PE Rp 4.000.000 dialokasikan berurutan, then SI pertama Paid dan kedua Partly Paid sisa Rp 1.000.000. |
| AC-SL-011b | FR-SL-011, P0 | Given rekening penerima milik PT lain atau tidak terdaftar untuk project, when PE disubmit, then ditolak (ACC-VAL-035); PE mengikuti approval tipe voucher (BR-OPS-012) dan alokasi melebihi outstanding ditolak (OPS-VAL-038). |
| AC-SL-012a | FR-SL-012, P0 | Given DN asal 60 BTL @ Rp 3.200, when retur 5 BTL ke `C1A-RUSAK`, then D 1150 / K 5120 Rp 16.000 dan status DN asal "Return Issued". |
| AC-SL-012b | FR-SL-012, P0 | Given retur 70 BTL atas DN 60 BTL, when di-submit, then ditolak (OPS-VAL-034); given SI asal ada, then credit note D 4130, D 2130 / K 1120 merujuk SI asal. |
| AC-SL-013a | FR-SL-013, P0 | Given SO punya DN Submitted, when Cancel, then ditolak (OPS-VAL-026). |
| AC-SL-013b | FR-SL-013, P0 | Given SO yang sama, when Close dengan alasan, then status Closed dan sisa qty tidak muncul di laporan SO outstanding. |
| AC-SL-014a | FR-SL-014, P1 | Given batch B-01 kedaluwarsa 31 Des dan B-02 31 Jan, when DN dibuat 10 Des, then sistem menyarankan B-01. |
| AC-SL-014b | FR-SL-014, P1 | Given batch kedaluwarsa dan CFG-ST06 = Blokir, when dipilih di DN, then ditolak (OPS-VAL-030). |

Belum punya kriteria uji di DOC-03: FR-SL-015.

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-OPS-001 | **Satu dokumen satu PT** (D-OPS-08). Dokumen turunan (DN dari SO, PR dari PO, SI dari DN, dst.) wajib ber-PT sama dengan dokumen asal. |
| BR-OPS-002 | Project di header wajib dan ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Dokumen turunan mewarisi project dokumen asal; penggantian project hanya bila parameter mengizinkan dan jurnal tetap seimbang per project (FD-33 R-33.1). |
| BR-OPS-006 | HPP diakui saat barang keluar (DN atau SI update stok), bukan saat faktur. |
| BR-OPS-008 | Qty terima ≤ qty PO − diterima + toleransi CFG-PU04; qty kirim ≤ qty SO − dikirim + toleransi CFG-SL06. |
| BR-OPS-010 | Harga jual di bawah price list atau diskon di atas batas butuh persetujuan `price.override` (CFG-SL04): Supervisor Lokasi sampai batas CFG-SL08, lalu DBO di atasnya. |
| BR-OPS-012 | **Ditetapkan (7 Des 2026):** dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09 (persetujuan sudah terjadi di dokumen); Payment Entry tetap mengikuti aturan approval tipe voucher. |
| BR-OPS-023 | Retur merujuk dokumen asal; qty retur ≤ qty asal − retur sebelumnya; nilai retur memakai rate dokumen asal. |
| BR-OPS-030 | Batas kredit dihitung per PT: piutang terbuka + nilai SO belum ditagih (CUSTOMER_CREDIT_LIMIT). |
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut, termasuk bila pembuatnya Supervisor Lokasi atau DBO |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P07 | Tarif PPN default untuk faktur grup | 11% efektif, yaitu 12% × 11/12 — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05). Dipakai hanya untuk PT yang sudah PKP pada tanggal transaksi; status PKP diisi di data PT (DOC-25 K68). Berlaku juga untuk uang pembeli unit bila pengaturan P-16 menyala (DOC-25 K71). Diisi di SCR-58 tab Tarif pajak dan disetujui Finance Controller; jenis bertarif khusus menjadi kelas tersendiri (DOC-25 K75) |
| CFG-SL01 | Sales Order wajib sebelum Delivery Note | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus |
| CFG-SL03 | Cek batas kredit di Sales Order | Peringatan; blokir opsional per PT — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-09) |
| CFG-SL04 | Jual di bawah harga price list / diskon di atas batas | Tidak tanpa persetujuan `price.override` — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-SL05 | Penomoran Sales Order dan Delivery Note | `SO/{FY}/{#####}` saat simpan (ON_SAVE); `DN/{FY}/{#####}` saat submit (ON_POST) — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-OPS-11) |
| CFG-SL06 | Toleransi lebih kirim terhadap SO | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-SL07 | Sales Invoice dengan update stok (penjualan kounter) | Tidak; Ya untuk PT unit gym bila POS terintegrasi (ringkasan harian per gudang, OQ-OPS-20) — **Ditetapkan (7 Des 2026, penerapan usulan)**. Untuk PT Gym diubah ke Ya saat stok gym pindah dari GFC (DOC-25 K43) [⚠5](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-SL08 | Batas diskon Supervisor Lokasi | Kosong: Supervisor Lokasi memutuskan dan DBO diberi tahu. Bila diisi, diskon di atas batas dilanjutkan ke DBO — **Ditetapkan (26 Des 2026, DOC-25 K32)**; angkanya menyusul dan dapat diubah kapan saja |
| CFG-ST02 | Izinkan stok negatif | Tidak — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-06) |
| CFG-ST06 | Lacak batch dan serial | Batch mulai P1, serial P2, baris per serial (OQ-OPS-03, QD-OPS-09) — **Ditetapkan (7 Des 2026, penerapan usulan)**; batch kedaluwarsa memblokir pengeluaran |

## Sumber

| Isi | Dokumen |
|---|---|
| Penundaan, penyetuju, dan stok gym | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K32, K35, K43 |
| Desain fungsional FD-35 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Alur persetujuan WFT-06 | [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §10.7 |
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
