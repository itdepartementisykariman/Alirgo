# Faktur dan pembayaran (M14, dan FD-33 untuk go-live)

| | |
|---|---|
| Status | **Sebagian.** Faktur, pembayaran pemasok dari Voucher Pengeluaran, penerimaan uang, potongan PPh, dan PPN pembelian bisa dibangun. Faktur jasa tanpa pesanan belum diputuskan, uang muka barang ditunda, dan refund atas credit note belum punya jurnal. Lihat tabel di bawah |
| Milestone | M14 untuk sisi pembelian. SI dan penerimaan **tetap ikut go-live** walaupun M15 ditunda (DOC-25 K35). Dibutuhkan juga oleh M18 (penjualan unit). Butuh M3–M4 (voucher, persetujuan), M8 (posting lewat FD-17), M11 (rekening bank per PT), dan M12 (pelanggan, pemasok, pajak, syarat bayar). Pembagiannya di [terbuka 6](terbuka.md#2-ketergantungan-antar-milestone) |
| Cakupan | FD-33 |
| Kebutuhan | FR-059 … (lihat tabel Kebutuhan) |
| Selesai bila | **M14:** **Three-way match PO–PR–PI**: qty PI ≤ qty diterima belum ditagih, rate dalam toleransi CFG-PU06 (OPS-VAL-020). PR membukukan D 1150 / K 2150; PI menutup 2150. Belanja langsung disetujui selain pembelanja (OPS-SOD-04).<br>**Go-live:** SI dan PE (FR-SL-009, FR-SL-011) berjalan tanpa Sales Order. Tagihan hanya dibayar dari Voucher Pengeluaran yang sudah diotorisasi (OPS-VAL-050) |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/faktur-pembayaran) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| Purchase Invoice dan verifikasinya (SCR-38) | Siap dibangun | M14. Termasuk baris potongan uang muka dan retensi (DOC-25 K84) dan nomor faktur yang mirip (OPS-VAL-079). Verifikasi lewat WFT-04. PI sebelum PR hanya untuk termin CBD (DOC-26 M-06) |
| PPN pembelian dan tarif pajak menurut tanggal (R-33.10, R-33.11) | Siap dibangun | DOC-25 K75. PPN menjadi biaya bila PT belum PKP (K98). Tarif diisi di SCR-58, jadi jangan ditulis di program. Status PKP tiap PT masih ditagih ([terbuka 22](terbuka.md#1-keputusan-yang-memblokir)) |
| Payment Entry pembayaran dari Voucher Pengeluaran (SCR-39) | Siap dibangun | Bersama [Voucher Pengeluaran](../spk-pengeluaran/spec.md) (DOC-25 K96). Satu PE boleh melunasi beberapa voucher bila PT, project, penerima, dan rekeningnya sama. Langsung Approved, lalu diposting Accounting setelah uang berpindah (FDD-01, SOP-34) |
| Potongan PPh kontraktor (R-33.9) | Siap dibangun | DOC-25 K48. Tarifnya **posisi aman** sampai dijawab tim pajak ([terbuka 21](terbuka.md#1-keputusan-yang-memblokir)), dan dapat diubah di pengaturan. Bukti potong dan Coretax di luar sistem |
| Payment Entry penerimaan atas SI (SCR-39) | Siap dibangun | Alokasi ke jatuh tempo tertua lebih dulu (K63). Uang tunai: [terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Sales Invoice dan credit note (SCR-37) | **Sebagian** | Layar dan jurnalnya dibangun untuk go-live, tetapi SO dan DN belum ada (K35). Faktur jasa atau sewa **tanpa** SO belum diputuskan ([terbuka 20](terbuka.md#1-keputusan-yang-memblokir)). Akun pendapatan memakai default ([terbuka 13](terbuka.md#3-pertentangan-antar-dokumen)) |
| Payment Entry pengeluaran tanpa tagihan (uang muka vendor, refund, pengeluaran lain) | **Sebagian** | Diverifikasi Accounting, lalu disetujui Finance, dan Finance Controller mulai Rp 50.000.000 (K67). Tahap verifikasi di PE masih **Perlu konfirmasi** ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)) |
| Pengembalian kelebihan bayar pelanggan (akun 2123) | Siap dibangun | PE `PAY` ke pelanggan (K64). Memakainya untuk faktur berikutnya ditunda bersama FR-SL-006 |
| Refund atas credit note | **Sebagian** | Jurnal dan rujukannya belum ditulis ([terbuka 14](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Pelunasan dengan selisih (write-off) | **Sebagian** | Batasnya isian CFG-B13, kosong dulu (K93). Kolom selisih di `PAYMENT_ENTRY` belum ada ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Saldo awal utang dan piutang per faktur | Siap dibangun | Impornya di [tutup-buku](../tutup-buku/spec.md) (SCR-14). Modul ini menyediakan dokumen hasilnya: PI, SI, dan PE bertanda `is_opening` (K49, K63) |
| Uang muka pelanggan untuk penjualan barang (FR-SL-006, P1) | **Ditahan** | Ditunda, tidak ikut go-live (K24, K35). Saat go-live dicatat lewat voucher jurnal ke 2123 ([voucher](../voucher/spec.md)) |
| Pembatalan SI, PI, dan PE | **Ditahan** | [terbuka 18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| SI barang stok sebelum DN | Tidak dibangun | SI selalu setelah DN (DOC-25 K22) |

**Di luar modul ini:** uang keep, booking, DP, angsuran, bukti bayar, PPN uang pembeli, dan pengembalian saat batal untuk unit properti ([penjualan-unit](../penjualan-unit/spec.md)), walaupun semuanya disimpan di `PAYMENT_ENTRY`; pesanan, surat jalan, dan batas kredit ([penjualan](../penjualan/spec.md), setelah go-live); pesanan, penerimaan barang, belanja langsung SCR-52, dan RAB ([pembelian](../pembelian/spec.md)), walaupun belanja langsung disimpan di `PURCHASE_INVOICE`; Voucher Pengeluaran, jenis biaya, dan SPK ([spk-pengeluaran](../spk-pengeluaran/spec.md)); layar tarif pajak SCR-58 dan sertifikat vendor di SCR-43 ([master-data](../master-data/spec.md)); impor saldo awal ([tutup-buku](../tutup-buku/spec.md)); master rekening, rekening koran, rekonsiliasi, dan pindah dana antar-project ([bank](../bank/spec.md)); aturan approval dan pembalikan voucher ([voucher](../voucher/spec.md)); umur piutang dan utang ([laporan](../laporan/spec.md)).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-059 | P0 | Alur dokumen AR/AP pola ERPNext/Odoo (D-ORG-14): Sales Invoice, Purchase Invoice, dan Payment Entry memposting jurnal berpasangan lengkap, dengan PT dan project diwariskan dari header dokumen. Kepemilikan: SI, PI, dan PE milik **Accounting** (D-OPS-07, Ditetapkan (7 Des 2026, penerapan usulan)); Purchase Receipt (modul Purchase/Stok) mengkredit akun penampung **2150** (aset: 2155), dan PI atas PR mendebit akun penampung tersebut (D-OPS-06). PPN dari parameter CFG-P07 (default 11%), dibaca menurut tanggal pajak (FR-MD-014). Rincian alur operasional di §6.8 dan DOC-18. |
| FR-PU-010 | P0 | PURCHASE_INVOICE (Accounting) dari PR/PO dengan foto faktur, pencocokan tiga arah (qty PI ≤ qty diterima belum ditagih, atau ≤ sisa PO belum ditagih bila PO bertermin CBD sehingga PI terbit sebelum PR; rate dalam toleransi CFG-PU06), diverifikasi `purchase_invoice.verify` oleh pemeriksa ≠ penginput (OPS-SOD-03). Tagihan termin kontraktor memuat nilai pekerjaan penuh dan baris potongan uang muka serta retensi bernilai minus (DOC-25 K84). |
| FR-PU-011 | P0 | PI untuk jasa/NON_STOCK dari PO tanpa PR bila CFG-PU08 = Tidak, atau dari PR bila CFG-PU08 = Ya. Faktur termin SPK tidak memakai PO atau PR: dasarnya Opname Progres (DOC-26 S-09, FR-PU-026), sehingga tidak terkena CFG-PU08. PO yang penerimaannya sudah menjurnal ke 2150 ditagih dari PR itu, walaupun CFG-PU08 sesudahnya dimatikan (BR-OPS-043). |
| FR-PU-013 | P0 | PAYMENT_ENTRY pembayaran (dibuat Finance **dari Voucher Pengeluaran yang sudah diotorisasi**, FR-PU-021; semua pengeluaran diverifikasi Accounting sebelum dibayar, FSD R-33.7) bertahap sesuai PAYMENT_SCHEDULE, dari rekening PT pembayar; pemasok `on_hold` jenis pembayaran diblokir; rekonsiliasi lewat Treasury (FD-33 R-33.4). |
| FR-PU-033 | P0 (usulan) | Potongan PPh saat membayar kontraktor (28 Des 2026, DOC-25 K48): data sertifikat di master pemasok, tarif di pengaturan dengan tanggal berlaku, baris potongan di Payment Entry yang tarifnya terisi dari sertifikat dan dapat diubah dengan alasan, nomor bukti potong yang diisi kemudian, serta daftar potongan bulanan (RPT-OPS-21). [⚠21](terbuka.md#1-keputusan-yang-memblokir) |
| FR-PU-034 | P0 | PPN pembelian (30 Des 2026, DOC-25 K75). Purchase Invoice memuat nomor dan tanggal faktur pajak. PPN masuk 1140 hanya bila PT sudah PKP dan faktur pajaknya ada; selain itu menjadi biaya barang, aset, atau beban. Angkanya mengikuti faktur vendor, dengan peringatan bila berbeda dari hitungan sistem. [⚠22](terbuka.md#1-keputusan-yang-memblokir) |
| FR-SL-006 | P1 | Uang muka pelanggan: PAYMENT_ENTRY terhadap SO dicatat ke 2123, lalu dialokasikan saat Sales Invoice. Berlaku juga untuk pelanggan yang membayar penuh sebelum barang dikirim; untuk PT berstatus PKP, PPN dicatat saat uang diterima (17 Des 2026, DOC-25 K22). Tidak ikut go-live (17 Des 2026, DOC-25 K24); sementara dicatat lewat voucher jurnal. Uang muka penjualan unit properti tidak memakai FR ini (DOC-25 K30, FR-PROP-23). Kelebihan bayar pelanggan mengikuti BR-OPS-041 selama fitur ini ditunda (29 Des 2026, DOC-25 K64). [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-SL-009 | P0 | SALES_INVOICE (Accounting) dibuat dari DN atau SO, boleh tagih parsial; barang STOCK wajib lewat DN bila CFG-SL02 = Ya, juga bila pelanggan sudah membayar (17 Des 2026, DOC-25 K22); jasa/NON_STOCK langsung dari SO. [⚠20](terbuka.md#1-keputusan-yang-memblokir) |
| FR-SL-011 | P0 | PAYMENT_ENTRY penerimaan (dibuat Finance) dialokasikan ke satu atau beberapa SI (PAYMENT_ENTRY_REFERENCE); status SI Unpaid → Partly Paid → Paid; rekening milik PT dan terdaftar untuk project (FD-33). [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |

Terkait dan ditulis di modul lain: FR-MD-011 (saldo awal per pihak, [tutup-buku](../tutup-buku/spec.md)), FR-MD-014 (tarif pajak, [master-data](../master-data/spec.md)), FR-PU-021 (Voucher Pengeluaran, [spk-pengeluaran](../spk-pengeluaran/spec.md)), dan FR-PROP-23 serta FR-PROP-44 (uang pembeli unit, [penjualan-unit](../penjualan-unit/spec.md)).

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-37 | Sales Invoice | Faktur Penjualan | Sales › Sales Invoice; Accounting › Sales Invoice | FD-33 |
| SCR-38 | Purchase Invoice | Faktur Pembelian | Purchasing › Purchase Invoice; Accounting › Purchase Invoice | FD-33 |
| SCR-39 | Payment Entry | Pembayaran | Sales › Payment Entry; Purchasing › Payment Entry; Accounting › Payment Entry | FD-33 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `sales_invoice.submit` | Submit Sales Invoice (Accounting) | `ACCOUNTANT` |
| `purchase_invoice.create` | Input faktur pemasok | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `ACCOUNTANT` |
| `purchase_invoice.verify` | Verifikasi dan submit faktur (Accounting) | `ACCOUNTANT` |
| `purchase_invoice.allocate_unit` | Membagi biaya upah, kontraktor, dan alat di tagihan ke unit properti atau Kawasan (DOC-25 K96; nama **Usulan**) | `LOGISTICS_ADMIN` |
| `payment_entry.create` | Membuat Payment Entry (Finance) | `FINANCE_OFFICER` |
| `payment_entry.submit` | Submit Payment Entry (Finance; persetujuan mengikuti FD-09) | `FINANCE_OFFICER` |
| `payment_entry.verify` | Verifikasi pengeluaran sebelum dibayar (Accounting) | `ACCOUNTANT` [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |

Persetujuan Payment Entry yang tidak berasal dari voucher memakai `voucher.approve`: `APPROVER` di langkah 1 dan `CONTROLLER` di langkah 2 (CFG-H01–H03, WFT-01). Finance proyek mencatat penerimaan dan pengembalian untuk proyek yang dipegangnya (DOC-25 K37), lihat [penjualan-unit](../penjualan-unit/spec.md). Server memeriksa **permission**, bukan nama role.

---

## A. Alur dokumen AR/AP (SCR-37, SCR-38, SCR-39)

_FD-33_

> **Saat go-live (26 Des 2026, DOC-25 K35):** Sales umum ditunda, jadi belum ada SO dan DN penjualan. Sales Invoice, Payment Entry, dan aturannya tetap dibangun di Accounting. Faktur jasa atau sewa **tanpa** Sales Order belum diputuskan (**Pertanyaan terbuka**, K35).

**Referensi:** FR-059, FR-033–FR-035 (integrasi modul), FD-17, FD-26, FD-27, D-ORG-14, D-OPS-06, D-OPS-07, OQ-IKG-05, OQ-IKG-06 (ditutup). Acuan perilaku: ERPNext/Odoo (SO → SI → PE; PO → PR → PI → PE).

**Posting per dokumen** (PT dan project diwariskan dari header ke semua baris GL):

| Dokumen | Layar | Jurnal |
|---|---|---|
| Sales Invoice | SCR-37 | Dr 1120 Piutang usaha / Cr 4130 Pendapatan penjualan barang, 4110 Pendapatan jasa & operasional, atau 4120 Pendapatan kontrak & termin proyek (akun dari Item Default) / Cr 2130 PPN keluaran |
| Payment Entry penerimaan | SCR-39 | Dr 1112.nn Bank PT / Cr 1120 Piutang usaha |
| Purchase Receipt barang STOCK (modul Pembelian/Stok) | SCR-51 | Dr 1150 Persediaan barang / Cr 2150 Barang diterima belum ditagih (D-OPS-06) |
| Purchase Receipt aset tetap | SCR-51 | Dr 1210 Aset tetap / Cr 2155 Aset diterima belum ditagih (bukan 2150; D-OPS-06) |
| Purchase Invoice atas PR barang / aset | SCR-38 | Dr 2150 (barang) atau 2155 (aset) / Dr 1140 PPN masukan / Cr 2110 Utang usaha |
| Purchase Invoice tanpa PR (jasa/beban) | SCR-38 | Dr 5110 atau 5210 Beban, atau Dr 1462–1464 untuk pembangunan unit yang dijual (**Usulan** K45) / Dr 1140 PPN masukan / Cr 2110 Utang usaha |
| Payment Entry pembayaran | SCR-39 | Dr 2110 Utang usaha / Cr 1112.nn Bank PT |

| ID | Aturan |
|---|---|
| R-33.1 | Header dokumen wajib berisi PT dan project; project harus ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Baris boleh mengganti project hanya bila CFG mengizinkan dan voucher tetap seimbang per project (BR-017). |
| R-33.2 | Tarif PPN adalah parameter CFG-P07 dengan default 11%; nilai efektif dapat diubah tim pajak tanpa perubahan sistem (OQ-IKG-05 ditutup, K-08). **Ditetapkan (7 Des 2026, penerapan usulan)**. Sejak 30 Des 2026 disimpan sebagai tarif resmi dan pengali dasar pajak, 12% × 11/12 (R-34.22, DOC-25 K75). **Contoh:** harga Rp 120.000.000, dasar pajak Rp 110.000.000, PPN Rp 13.200.000. [⚠22](terbuka.md#1-keputusan-yang-memblokir) |
| R-33.3 | Payment Entry dialokasikan ke satu atau beberapa faktur; sisa menjadi uang muka (2123 untuk penerimaan). Bila faktur punya beberapa jatuh tempo, pembayaran masuk ke yang tertua dulu, kecuali pengguna memilih yang lain (29 Des 2026, DOC-25 K63). Kelebihan bayar dikembalikan lewat Payment Entry `PAY` ke pelanggan dengan akun 2123 (29 Des 2026, DOC-25 K64); memakainya untuk faktur berikutnya ikut FR-SL-006 yang ditunda. Untuk PT berstatus PKP, PPN atas uang muka pelanggan dicatat saat uang diterima (K 2130) dan dibalik saat uang muka dialokasikan ke SI (17 Des 2026, DOC-25 K22). Baris pajaknya memakai rancangan R-46.21 (DOC-25 K71). Status faktur: Unpaid → Partly Paid → Paid. [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-33.4 | Payment Entry tidak mengubah status rekonsiliasi bank. Status Reconciled hanya diberikan lewat rekonsiliasi bank oleh GROUP_TREASURY (FD-26, FD-27; K-07). |
| R-33.5 | Rekening bank pada Payment Entry harus milik PT dokumen (ACC-VAL-039) dan project harus terdaftar sebagai pemakai rekening (ACC-VAL-035). |
| R-33.6 | Sales Invoice, Purchase Invoice, dan Payment Entry dimiliki modul Accounting (D-OPS-07; OQ-IKG-06 ditutup). Quotation/SO/DN milik Sales/Stock; MR/PO/PR milik Purchase/Stock; dokumen operasional tersebut memposting jurnal lewat integrasi FD-17 dengan aturan yang sama (FD-41). SI/PI dibuat dari DN/PR/PO; Payment Entry tetap mengikuti aturan approval tipe voucher FD-09 (BR-OPS-012). **Ditetapkan (7 Des 2026, penerapan usulan)**. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-33.7 | **Semua pengeluaran diverifikasi Accounting sebelum dibayar** (ditetapkan 12 Des 2026, OQ-FIN-08). Berlaku untuk Payment Entry jenis `PAY`. **Purchase Invoice dan Belanja Langsung hanya dibayar dari Voucher Pengeluaran yang sudah diotorisasi** (OPS-VAL-050, FD-43; 31 Des 2026, DOC-25 K96), dan verifikasi di voucher itu sudah memenuhi syarat ini. Selainnya (uang muka tanpa tagihan, refund pelanggan, pengeluaran lain) **yang tidak berasal dari Voucher Pengeluaran yang sudah diotorisasi** (17 Des 2026, OQ-WF-11 ditutup, DOC-25 K6: verifikasi di voucher sudah cukup): Payment Entry diverifikasi pemegang `payment_entry.verify` (default `ACCOUNTANT`), bukan pembuatnya (SOD-10), **sebelum** disetujui; tanpa verifikasi tidak dapat disetujui, diposting, atau dibayar. Penerimaan uang dan pindah dana antar-rekening bukan pengeluaran. Mekanisme (verifikasi pada Payment Entry, sebelum persetujuan) adalah usulan pemodelan, **Perlu konfirmasi**. Pengembalian uang pelanggan mulai Rp 50.000.000 disetujui Finance lalu Finance Controller (DOC-25 K67, menunggu Finance). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| R-33.8 | Purchase Receipt memakai akun penampung 2150 Barang diterima belum ditagih untuk barang STOCK dan 2155 Aset diterima belum ditagih untuk aset tetap; Purchase Invoice mendebit akun penampung yang sama sehingga saldo 2150/2155 per PR menjadi nol setelah ditagih penuh (D-OPS-06). Contoh: PR PT C1a di "Sub BU 2.1 - Project C1" ke gudang `C1A-UTAMA` 60 PCS @ Rp 50.000 → D 1150 / K 2150 Rp 3.000.000; PI → D 2150 Rp 3.000.000, D 1140, K 2110. **Ditetapkan (7 Des 2026, penerapan usulan)**. |
| R-33.9 | **Potongan PPh kontraktor** (DOC-25 K48): Payment Entry `PAY` ke pemasok jasa konstruksi punya baris potongan. Dasarnya uang yang dilunasi sebelum PPN; tarifnya terisi dari sertifikat yang berlaku pada tanggal bayar dan dapat diubah dengan alasan (OPS-VAL-056). Hasilnya dibulatkan ke rupiah terdekat (DOC-25 K91). Jenis jasanya dipilih di baris potongan: pelaksana konstruksi (bawaan) atau konsultansi konstruksi, yaitu perencana dan pengawas, dengan tarif sendiri (**Usulan**). Layar menampilkan tagihan, potongan, dan jumlah yang ditransfer. Accounting memeriksanya bersama verifikasi pembayaran (R-33.7). Nomor bukti potong diisi setelah terbit. Salah potong diperbaiki dengan membatalkan dan membuat ulang Payment Entry. Bila SPK memakai harga bersih, tagihannya sudah dihitung sebelum potongan (R-48.12), jadi dasar potongannya nilai tagihan itu. [⚠21](terbuka.md#1-keputusan-yang-memblokir) |
| R-33.10 | **Tanggal yang menentukan tarif** (DOC-25 K75, BR-OPS-045): Sales Invoice memakai tanggal fakturnya; Purchase Invoice memakai tanggal faktur pajak vendor, atau tanggal faktur vendor bila kosong; uang pembeli unit dan uang muka pelanggan memakai tanggal uang diterima. PPN di PO dan Purchase Receipt hanya perkiraan. **Contoh:** faktur 28 Juni yang dicatat 3 Juli tetap memakai tarif Juni. |
| R-33.11 | **PPN pembelian** (DOC-25 K75, BR-OPS-046). PPN masuk 1140 hanya bila PT sudah PKP pada tanggal faktur pajak dan nomor faktur pajaknya diisi. Selain itu PPN menambah persediaan, aset, atau beban. Accounting juga boleh menandai PPN sebagai biaya dengan alasan (**Usulan**). Sistem mengisi PPN dari tarif, dan Accounting mengikuti angka di faktur vendor. Beda lebih dari Rp 1 per baris (**Usulan**), PPN pada vendor yang belum PKP, dan faktur pajak yang kosong memunculkan peringatan (OPS-VAL-076). Nomor dan tanggal faktur pajak tampil di daftar Purchase Invoice untuk dicocokkan dengan Coretax. **Contoh PT belum PKP:** bahan Rp 120.000.000 ditambah PPN Rp 13.200.000. Penerimaan D 1150 / K 2150 Rp 133.200.000; faktur D 2150 / K 2110 Rp 133.200.000. [⚠22](terbuka.md#1-keputusan-yang-memblokir) |

### Dari mana Payment Entry dibuat

| Uang | Sumber Payment Entry | Verifikasi dan persetujuan |
|---|---|---|
| Membayar tagihan pemasok, kontraktor, jenis biaya, atau penggantian karyawan | Voucher Pengeluaran yang sudah diotorisasi (OPS-VAL-050) | Sudah di voucher (WFT-08). PE langsung Approved. Pembuat PE bukan pengotorisasi vouchernya (OPS-SOD-11) |
| Uang muka vendor tanpa tagihan, refund, pengeluaran lain | Dibuat langsung oleh Finance | Accounting memverifikasi, lalu Finance menyetujui. Mulai Rp 50.000.000 dilanjutkan ke Finance Controller (WFT-01) |
| Penerimaan atas faktur | Dibuat Finance dari SI | Mengikuti persetujuan tipe voucher (BR-OPS-012) |
| Penerimaan dan pengembalian uang pembeli unit | Bukti bayar atau pembatalan di [penjualan-unit](../penjualan-unit/spec.md) | Aturan di modul itu |

Batas Rp 50.000.000 **diputuskan tim proyek** (DOC-25 K67, K98) dan terbuka untuk koreksi Finance. Angkanya disimpan di alur persetujuan (SCR-59), jadi jangan ditulis di program.

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-033 | Project tidak ditugaskan ke PT pada tanggal posting | "Baris {n}: {project} tidak ditugaskan ke {PT} pada {tanggal}." |
| ACC-VAL-035 | Baris bank tanpa rekening, atau project tidak terdaftar di rekening | "Baris {n}: pilih rekening bank milik {PT}, dan pastikan {project} terdaftar sebagai pemakai rekening tersebut." |
| ACC-VAL-039 | Voucher memuat akun atau rekening milik PT lain | "Baris {n}: {akun/rekening} milik {PT lain}. Satu voucher hanya untuk {PT}. Gunakan akun antar-PT (1130/2140) dan isi pasangan di PT lawan." |
| OPS-VAL-020 | Qty tagih melebihi qty diterima belum ditagih, atau rate di luar toleransi CFG-PU06 | — |
| OPS-VAL-025 | Dokumen pendahulu wajib tidak ada: SI barang stok tanpa DN (CFG-SL02), juga bila pelanggan sudah membayar; PI barang stok tanpa PR (CFG-PU03) kecuali PO bertermin CBD, DN tanpa SO (CFG-SL01) | — |
| OPS-VAL-035 | Pemasok `on_hold` untuk PO atau pembayaran | — |
| OPS-VAL-036 | Lampiran wajib tidak ada (foto bukti PR, foto faktur PI, foto nota belanja langsung) | — |
| OPS-VAL-038 | Alokasi Payment Entry melebihi outstanding faktur atau sisa uang muka | — |
| OPS-VAL-050 | Payment Entry membayar tagihan tanpa voucher yang sudah diotorisasi, atau melebihi sisa voucher (31 Des 2026, DOC-25 K96) | "Tagihan ini belum punya voucher yang diotorisasi." / "Nilai melebihi sisa voucher {sisa}." |
| OPS-VAL-051 | Tagihan dibatalkan padahal masih punya voucher aktif (31 Des 2026, DOC-25 K96) | "Tagihan ini masih punya voucher {nomor}. Batalkan vouchernya dulu." |
| OPS-VAL-054 | Baris Purchase Request, PO, atau tagihan tanpa PO di project properti tanpa kategori pekerjaan (28 Des 2026, DOC-25 K47). Nomor 049–053 dipakai Voucher Pengeluaran | — |
| OPS-VAL-056 | Tarif potongan berbeda dari tarif sertifikat tanpa alasan, atau potongan melebihi nilai yang dibayar. Sertifikat kedaluwarsa hanya peringatan (28 Des 2026, DOC-25 K48) | — |
| OPS-VAL-075 | Masa berlaku tarif pajak bertumpuk, atau tidak ada tarif yang berlaku pada tanggal pajak dokumen (30 Des 2026, DOC-25 K75) | "Masa berlaku tarif ini bertumpuk dengan tarif lain." / "Belum ada tarif PPN untuk tanggal ini. Hubungi Finance." |
| OPS-VAL-076 | **Peringatan:** PPN diisi untuk vendor yang belum PKP, faktur pajak kosong, atau PPN berbeda dari hitungan sistem (30 Des 2026, DOC-25 K75) | "Vendor ini belum PKP. Periksa apakah PPN memang ditagih." / "Faktur pajak belum diisi. PPN akan menjadi biaya." / "PPN berbeda dari hitungan sistem. Pastikan angkanya sama dengan faktur vendor." |
| OPS-VAL-079 | Nomor faktur pemasok sudah ada atau mirip; bila bedanya hanya ada atau tidaknya tanda baca, berupa peringatan (31 Des 2026, DOC-25 K84) | "Faktur {nomor} dari {pemasok} sudah dicatat di {dokumen}." **Peringatan** bila bedanya hanya ada atau tidaknya tanda baca: "Mirip dengan faktur {nomor}. Pastikan bukan faktur yang sama." |
| OPS-VAL-093 | Voucher yang digabung dalam satu Payment Entry berbeda PT, project, penerima, atau rekening tujuan (31 Des 2026, DOC-25 K96) | "PT, project, penerima, dan rekening tujuan harus sama. Buat pembayaran terpisah." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-059a | FR-059, P0 | Given Sales Invoice PT A1 untuk Project A1 dengan DPP Rp 25 jt dan PPN sesuai parameter, when diposting, then Dr Piutang usaha (DPP + PPN) / Cr Pendapatan (DPP) + Cr Utang pajak PPN keluaran, semua baris bertanda PT A1 dan Project A1. |
| AC-059b | FR-059, P0 | Given Payment Entry pelunasan faktur tersebut, when diposting, then Dr Bank PT A1 / Cr Piutang usaha dan saldo piutang faktur menjadi nol. |
| AC-059c | FR-059, P0 | Given Payment Entry diposting, when tab rekonsiliasi dibuka, then baris bank berstatus "dalam perjalanan" sampai Treasury Grup mencocokkan mutasi rekening koran (tidak otomatis "Reconciled"). |
| AC-059d | FR-059, P0 | Given Purchase Invoice PT C3a untuk Project E2, when diposting, then Dr Beban pokok (DPP) + Dr PPN masukan / Cr Utang usaha. |
| AC-059e | FR-059, P0 | Given project dokumen tidak ditugaskan ke PT dokumen, when diposting, then ditolak (ACC-VAL-033). |
| AC-059f (D-OPS-06/07) | FR-059, P0 | Given Purchase Receipt PT A1 barang stok Rp 3 jt untuk "Project A1 (GYM)", when disubmit modul Purchase/Stok, then D 1150 / K 2150; when Purchase Invoice (milik Accounting) atas PR itu diverifikasi dan diposting, then D 2150 Rp 3 jt + D PPN masukan / K Utang usaha dan saldo 2150 untuk PR tersebut menjadi nol. |
| AC-X01 — Tenant boundary | FR-059, P0 | semua test case di atas harus diuji positif/negatif pada tenant scope; tidak cukup hanya menyembunyikan data di UI. Dengan model database per tenant (BR-016), pengujian mencakup minimal dua database tenant, request/job tanpa konteks tenant atau dengan tenant tidak aktif (harus ditolak), kredensial tenant A yang mencoba masuk ke database tenant B (harus gagal), dan penggunaan ulang koneksi pool antar-tenant. |
| AC-X02 — Audit | FR-059, P0 | perubahan konfigurasi dan tindakan finansial kritis mencatat actor/service, waktu, objek, hasil, alasan bila diwajibkan, dan correlation ID. |
| AC-X03 — Atomicity | FR-059, P0 | validasi atau posting gagal tidak boleh meninggalkan GL entry/saldo parsial. |
| AC-X04 — Historical integrity | FR-059, P0 | perubahan master tidak menghapus atau mengubah referensi historis tanpa proses migrasi terotorisasi. |
| AC-X05 — Observability | FR-059, P0 | error integrasi/posting dapat dicari melalui correlation ID tanpa membocorkan secret atau data tenant lain. |
| AC-X06 — Scope organisasi | FR-059, P0 | semua laporan, drill-down, ekspor, dan tampilan rekening koran diuji dengan minimal tiga scope (Organisasi, BU, Project) dan satu PT yang ikut project lintas BU. Data di luar scope tidak boleh terhitung maupun terlihat (NFR-017). |
| AC-X07 — Dokumen operasional (§I) | FR-059, P0 | setiap dokumen bernilai diuji bahwa buku stok, STOCK_BALANCE, status dokumen, voucher GL, dan audit di-commit dalam satu transaksi (BR-OPS-011, NFR-OPS-02); submit ulang dengan `idempotency_key` sama tidak menggandakan SLE atau voucher (NFR-OPS-03); voucher dari DN, PR, SI, PI, Stock Entry, dan Stock Reconciliation diposting otomatis tanpa approval voucher FD-09, sedangkan Payment Entry tetap mengikuti approval tipe voucher (BR-OPS-012); setiap baris GL membawa PT dan project dari header (D-OPS-08). |
| AC-SL-006a | FR-SL-006, P1 | Given Payment Entry DP Rp 2.000.000 terhadap SO, when diposting, then D Bank / K 2123. |
| AC-SL-006b | FR-SL-006, P1 | Given SI Rp 5.550.000 dari SO itu, when DP dialokasikan, then outstanding SI Rp 3.550.000 dan GL D 2123 / K 1120 Rp 2.000.000. |
| AC-SL-006c | FR-SL-006, P1 | Given PT berstatus PKP dan tarif PPN 11%, when pelanggan membayar uang muka Rp 2.220.000 termasuk PPN, then D Bank Rp 2.220.000 / K 2123 Rp 2.000.000 / K 2130 Rp 220.000; when dialokasikan ke SI, then D 2123 Rp 2.000.000 dan D 2130 Rp 220.000 / K 1120 Rp 2.220.000 sehingga PPN tidak tercatat dua kali (DOC-25 K22). [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-SL-009a | FR-SL-009, P0 | Given DN 60 BTL, when SI dibuat dari DN dan diposting, then qty 60 dan GL D 1120 / K 4130 / K 2130 bertanda project C1, tanpa approval voucher (BR-OPS-012). |
| AC-SL-009b | FR-SL-009, P0 | Given SI barang stok tanpa DN dan CFG-SL02 = Ya, when di-submit, then ditolak (OPS-VAL-025); given SI jasa dari SO, then diterima tanpa DN. [⚠20](terbuka.md#1-keputusan-yang-memblokir) |
| AC-SL-009c | FR-SL-009, P0 | Given pelanggan membayar penuh sebelum barang dikirim, when penerimaan diposting, then dicatat sebagai uang muka (K 2123), bukan piutang atau pendapatan; when SI barang stok dibuat sebelum DN, then ditolak (OPS-VAL-025) walaupun sudah dibayar; when DN lalu SI terbit, then HPP terbentuk saat DN (D 5120 / K 1150), pendapatan diakui di SI, dan uang muka dialokasikan (17 Des 2026, DOC-25 K22, menggantikan aturan 11 Des 2026). Bagian pencatatan uang muka diuji bersama FR-SL-006 (P1, DOC-25 K24). |
| AC-SL-011a | FR-SL-011, P0 | Given dua SI Rp 3.000.000 dan Rp 2.000.000, when PE Rp 4.000.000 dialokasikan berurutan, then SI pertama Paid dan kedua Partly Paid sisa Rp 1.000.000. |
| AC-SL-011b | FR-SL-011, P0 | Given rekening penerima milik PT lain atau tidak terdaftar untuk project, when PE disubmit, then ditolak (ACC-VAL-035); PE mengikuti approval tipe voucher (BR-OPS-012) dan alokasi melebihi outstanding ditolak (OPS-VAL-038). |
| AC-PU-010a | FR-PU-010, P0 | Given PR 60 PCS @ Rp 50.000 dan CFG-PU06 = 0%, when PI 60 PCS @ Rp 52.000, then ditolak (OPS-VAL-020); when sesuai, then GL D 2150 Rp 3.000.000, D 1140 / K 2110. |
| AC-PU-010b | FR-PU-010, P0 | Given penginput PI mencoba memverifikasinya, then ditolak (ACC-VAL-013, OPS-SOD-03); given foto faktur tidak ada, then ditolak (OPS-VAL-036). |
| AC-PU-010c | FR-PU-010, P0 | Given PO bertermin CBD, when PI terbit dari PO sebelum PR, then diterima (qty PI ≤ sisa PO), PE melunasi utang (D 2110 / K bank), dan saat PR menyusul 2150 menjadi nol; given PO bertermin COD atau TOP yang barangnya belum datang, when PI dibuat tanpa PR, then ditolak (OPS-VAL-025) (DOC-26 M-06). |
| AC-PU-010d | FR-PU-010, P0 | Given pekerjaan Rp 40.000.000 dengan potongan uang muka Rp 4.000.000 dan retensi Rp 2.000.000, when tagihan kontraktor disubmit, then D 1463 Rp 40.000.000 / K 1161 Rp 4.000.000, K 2165 Rp 2.000.000, K 2110 Rp 34.000.000 (DOC-25 K84). |
| AC-PU-010e | FR-PU-010, P0 | Given faktur `INV-01` sudah dicatat, when `inv 01` dari pemasok dan PT yang sama disimpan, then ditolak (OPS-VAL-079); when `INV01` disimpan, then muncul peringatan. |
| AC-PU-011a | FR-PU-011, P0 | Given jasa servis AC dengan PO dan CFG-PU08 = Tidak, when PI dibuat, then GL D 5210 / D 1140 / K 2110 dengan project dari PO. |
| AC-PU-011b | FR-PU-011, P0 | Given CFG-PU08 = Ya, when PI non-stok dari PO dibuat tanpa PR, then ditolak (OPS-VAL-025); given faktur termin SPK dengan Opname Progres yang disetujui, then diterima tanpa PR (FR-PU-011). |
| AC-PU-013a | FR-PU-013, P0 | Given PI Rp 3.330.000, when dibayar Rp 2.000.000, then status Partly Paid; when PE kedua Rp 1.330.000, then Paid. |
| AC-PU-013b | FR-PU-013, P0 | Given pemasok `on_hold` jenis pembayaran, when PE disubmit, then ditolak (OPS-VAL-035); PE tidak mengubah status rekonsiliasi bank (BR-OPS-029). |
| AC-PU-013c | FR-PU-013, P0 | Given pengeluaran tanpa PI terverifikasi (uang muka, refund; penggantian karyawan lewat Voucher Pengeluaran sejak DOC-25 K96), when belum diverifikasi Accounting, then tidak dapat disetujui atau diposting; given verifikator = pembuat PE, then ditolak (ACC-VAL-013, SOD-10) (12 Des 2026). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PU-013d | FR-PU-013, P0 | Given batas Rp 50.000.000 dan pengembalian uang pelanggan Rp 50.000.000 yang sudah diverifikasi Accounting, when Finance menyetujui, then dokumen menunggu Finance Controller dan belum dapat diposting; given Rp 49.999.999, then langsung Approved; given penyetuju pertama juga memegang role `CONTROLLER`, then orang itu tidak dapat memberi persetujuan kedua (DOC-25 K67, menunggu Finance). |
| AC-PU-013e | FR-PU-013, P0 | Given satu pembatalan dengan pengembalian Rp 60.000.000 yang dibayar dua kali Rp 30.000.000, when Payment Entry pertama disetujui Finance, then tetap menunggu Finance Controller (**Usulan**, DOC-25 K67). |
| AC-PU-033a | FR-PU-033, P0 usulan | Given SPK Rp 100.000.000, DP Rp 20.000.000, dan kontraktor ber-SBU kecil, when DP dibayar, then PPh Rp 350.000 dan transfer Rp 19.650.000. |
| AC-PU-033b | FR-PU-033, P0 usulan | Given termin Rp 40.000.000 dengan potongan DP Rp 8.000.000 dan retensi Rp 2.000.000, when dibayar, then dasar Rp 30.000.000, PPh Rp 525.000, transfer Rp 29.475.000, dan sisa utang usaha tagihan itu nol. |
| AC-PU-033c | FR-PU-033, P0 usulan | Given sertifikat kontraktor sudah kedaluwarsa pada tanggal bayar, when pembayaran dibuat, then muncul peringatan dan tarif terisi 4%; when tarif diubah tanpa alasan, then ditolak OPS-VAL-056. |
| AC-PU-033d | FR-PU-033, P0 usulan | Given pembayaran satu bulan, when Daftar PPh dipotong dibuka, then totalnya sama dengan mutasi kredit akun utang PPh PT itu pada bulan yang sama. |
| AC-PU-033e | FR-PU-033, P0 usulan | Given pembayaran sebelum PPN Rp 123.456.789 dengan tarif 2,65%, when dibayar, then PPh Rp 3.271.605, yaitu 3.271.604,91 dibulatkan ke rupiah terdekat (DOC-25 K91). |
| AC-PU-033f | FR-PU-033, P0 usulan | Given pembayaran jasa pengawas, when Finance memilih jenis jasa konsultansi konstruksi, then tarif terisi 3,5% bila bersertifikat dan 6% bila tidak (**Usulan**, menunggu tim pajak). |
| AC-PU-033g | FR-PU-033, P0 usulan | Given kontraktor harus menerima bersih Rp 100.000.000 dengan tarif 4%, when nilai SPK dan tagihannya dicatat Rp 104.166.667 lalu dibayar penuh, then PPh Rp 4.166.667, transfer Rp 100.000.000, dan OPS-VAL-070 tidak muncul (DOC-25 K92; **Perlu konfirmasi** tim pajak). [⚠21](terbuka.md#1-keputusan-yang-memblokir) |
| AC-PU-034a | FR-PU-034, P0 | Given PT sudah PKP, bahan Rp 120.000.000, dan PPN Rp 13.200.000 dengan faktur pajak, when faktur diverifikasi, then D 2150 Rp 120.000.000, D 1140 Rp 13.200.000 / K 2110 Rp 133.200.000. |
| AC-PU-034b | FR-PU-034, P0 | Given PT belum PKP dan pembelian yang sama, when barang diterima lalu ditagih, then persediaan Rp 133.200.000, 2150 nol, dan 1140 nol. |
| AC-PU-034c | FR-PU-034, P0 | Given vendor belum PKP, when faktur dibuat, then PPN terisi nol; when PPN diisi, then muncul peringatan OPS-VAL-076 dan faktur tetap dapat disimpan. |
| AC-PU-034d | FR-PU-034, P0 | Given PT sudah PKP tetapi nomor faktur pajak kosong, when faktur disimpan, then muncul peringatan; when dilanjutkan, then PPN menjadi biaya. |
| AC-PU-034e | FR-PU-034, P0 | Given PPN di faktur vendor berbeda dari hitungan sistem, when Accountant memakai angka vendor, then muncul peringatan dan angka vendor yang dijurnal. |

AC-SL-006 diuji bersama FR-SL-006 setelah go-live. AC-SL-009a dan 009c butuh Delivery Note, jadi diuji saat M15 dibuka; bagian penolakan SI barang stok tanpa DN tetap diuji untuk go-live. Bagian "termin SPK dengan Opname Progres" di AC-PU-011b menunggu modul SPK (DOC-25 K66).

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-016 | Data bisnis setiap tenant disimpan pada database tersendiri. Database pusat `erp_master` hanya menyimpan data platform (registri dan rute tenant). Server menentukan database tenant untuk setiap request atau job dari `erp_master`; permintaan atau job tanpa konteks tenant yang sah, atau tenant yang tidak aktif, ditolak. |
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-OPS-011 | Buku stok dan jurnal GL dibentuk dalam **satu transaksi DB**; tidak ada SLE tanpa voucher atau voucher tanpa SLE untuk mutasi bernilai. |
| BR-OPS-012 | **Ditetapkan (7 Des 2026):** dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09 (persetujuan sudah terjadi di dokumen); Payment Entry tetap mengikuti aturan approval tipe voucher. |
| BR-OPS-024 | Uang muka pelanggan ke 2123, uang muka kontraktor (SPK) ke 1161; keduanya dialokasikan ke faktur, bukan dihapus. Urutan bayar dan barang. **Pembelian (15 Des 2026):** hanya termin CBD yang dibayar sebelum barang dikirim; COD dan TOP menunggu barang datang; PO material tidak memakai DP. **Penjualan (17 Des 2026, DOC-25 K22):** barang boleh dikirim sebelum maupun sesudah pembayaran. Uang yang diterima sebelum barang dikirim, sebagian atau penuh, adalah uang muka; faktur terbit setelah barang dikirim. Pembayaran setelah faktur terbit (dan pembayaran CBD ke vendor) dicatat langsung ke piutang 1120 atau utang 2110. |
| BR-OPS-029 | Payment Entry tidak mengubah status rekonsiliasi bank (FD-33 R-33.4). |
| BR-OPS-037 | PPh jasa konstruksi dihitung dari uang yang dibayar sebelum PPN, termasuk DP dan retensi, pada saat dibayar (28 Des 2026, DOC-25 K48; DP dan retensi **Perlu konfirmasi** tim pajak, TA-26). Potongan mengurangi transfer, bukan nilai tagihan atau biaya. Jurnal: D 2110, 1161, atau 2165 sebesar nilai yang dilunasi · K 1112.nn sebesar transfer · K utang PPh (usulan 2135) sebesar potongan. Hasilnya dibulatkan ke rupiah terdekat (DOC-25 K91). Jasa perencana dan pengawas memakai tarif jasa konsultansi konstruksi, bukan tarif pelaksana. Bila SPK memakai **harga bersih**, tagihannya = nilai bersih ÷ (1 − tarif), dibulatkan ke rupiah terdekat, dan PPh-nya menjadi biaya proyek (DOC-25 K92, **Perlu konfirmasi** tim pajak). |
| BR-OPS-038 | Akun 1120, 1160, 1161, 2110, 2160, dan 2165 hanya dimuat lewat saldo awal rinci (FR-MD-011), tidak lewat impor saldo awal GL (FD-13), dengan pola yang sama seperti persediaan di BR-OPS-028. Dokumen bertanda saldo awal tidak membentuk SLE, tidak mencatat PPN, dan tidak dihitung ke sisa RAB (28 Des 2026, DOC-25 K49). |
| BR-OPS-039 | Satu faktur lama hanya boleh dimuat sekali per PT, jenis saldo, pihak, nomor, dan project. Impor yang dibatalkan tidak dihitung, sehingga datanya boleh dimuat ulang. Faktur baru setelah go-live ditolak bila nomornya sudah ada di saldo awal vendor yang sama (29 Des 2026, DOC-25 K57). |
| BR-OPS-040 | Faktur lama yang dicicil dimuat satu baris per angsuran yang belum lunas, semuanya dalam satu file, lalu digabung menjadi satu faktur dengan satu jatuh tempo per angsuran. Total sisanya tidak melebihi nilai asli faktur. Dipakai untuk piutang dan utang usaha (29 Des 2026, DOC-25 K63). |
| BR-OPS-041 | Kelebihan bayar pelanggan adalah utang, bukan piutang minus. Saldo lamanya dibereskan di buku lama sebelum cut-over; sisanya dimuat sebagai total di akun 2123 per PT dan project, dan Accounting menyimpan daftar namanya. Setelah go-live, kelebihan lama maupun baru dikembalikan lewat Payment Entry yang diverifikasi Accounting (R-33.7). Jurnal D 2123 / K 1120 hanya dipakai bila terpaksa dan tidak mengurangi sisa faktur di sistem. Uang pembeli unit tidak memakai aturan ini (29 Des 2026, DOC-25 K64). |
| BR-OPS-043 | Purchase Invoice mengikuti jurnal Purchase Receipt-nya, bukan nilai pengaturan saat faktur dibuat. **Contoh:** servis AC Rp 2.000.000 diterima saat akrual menyala (D 5210 / K 2150). Akrual lalu dimatikan. Fakturnya tetap D 2150, sehingga beban tidak tercatat dua kali (30 Des 2026, DOC-25 K74). |
| BR-OPS-045 | Tarif pajak dibaca menurut tanggal pajak, bukan tanggal pengajuan: tanggal faktur untuk penjualan, tanggal faktur pajak vendor untuk pembelian, dan tanggal uang diterima atau dibayar untuk uang muka dan potongan PPh. Tarif efektif = tarif × pengali dasar pajak (30 Des 2026, DOC-25 K75). |
| BR-OPS-046 | PPN pembelian hanya masuk 1140 bila PT sudah PKP pada tanggal faktur pajak dan faktur pajaknya ada. Selain itu PPN menjadi biaya, dan di PT yang belum PKP sudah dihitung sejak Purchase Receipt. RAB tetap dibandingkan sebelum PPN (30 Des 2026, DOC-25 K75; PPN menjadi biaya di PT yang belum PKP diputuskan tim proyek 31 Des 2026, K98, terbuka untuk koreksi Accounting). |
| BR-OPS-049 | Satu faktur pemasok hanya dicatat sekali per PT. Nomor yang hanya berbeda huruf besar, spasi, atau jenis tanda baca dianggap sama (31 Des 2026, DOC-25 K84; cara membandingkannya **Usulan**). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). |
| SOD-02 | Pada approval bertingkat, satu user tidak dapat menyetujui lebih dari satu step pada voucher yang sama. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P07 | Tarif PPN default untuk faktur grup | 11% efektif, yaitu 12% × 11/12 — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05). Dipakai hanya untuk PT yang sudah PKP pada tanggal transaksi; status PKP diisi di data PT (DOC-25 K68). Berlaku juga untuk uang pembeli unit bila pengaturan P-16 menyala (DOC-25 K71). Diisi di SCR-58 tab Tarif pajak dan disetujui Finance Controller; jenis bertarif khusus menjadi kelas tersendiri (DOC-25 K75) [⚠22](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-P09 | Tarif PPh jasa konstruksi (pelaksana) | 1,75% SBU kecil atau SKK perorangan; 2,65% SBU menengah, besar, atau spesialis; 4% tanpa sertifikat (PP 9/2022). Jasa perencana dan pengawas: 3,5% bersertifikat, 6% tanpa sertifikat (**Usulan**, DOC-25 K91). Hasil potongan dibulatkan ke rupiah terdekat. **Perlu konfirmasi** tim pajak. Tempat dan persetujuannya sama dengan CFG-P07 (DOC-25 K75) [⚠21](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus |
| CFG-B13 | Batas selisih pelunasan yang boleh dihapus tanpa persetujuan (v0.20) | Kosong: setiap penghapusan perlu persetujuan. **Usulan:** diisi setelah satu bulan berjalan, supaya angkanya memakai data nyata (DOC-25 K17, K93, TA-04) |
| CFG-B14 | Batas hari penerimaan yang belum teridentifikasi (v0.20) | Kosong: tanpa peringatan. Lewat batas hanya memperingatkan (DOC-25 K17, OQ-FIN-32) |
| CFG-B15 | Jam batas pengajuan pembayaran (v0.20) | 10.00 sebagai pengingat; pengajuan setelahnya tidak ditolak (DOC-25 K16, OQ-FIN-11) |
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | **Rp 50.000.000**, sama untuk semua PT di awal (DOC-25 K67; diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi); nilai tepat ikut naik. Voucher Pengeluaran selalu diotorisasi Finance setelah diverifikasi Accounting (K6), dibandingkan dari nilai tagihan penuh termasuk PPN. Ditinjau setelah satu bulan pemakaian |
| CFG-H02 | Jumlah step per rentang | 1 step di bawah batas; 2 step mulai batas CFG-H01 (DOC-25 K67) |
| CFG-H03 | Role approver per step | Step 1 `APPROVER` (Finance); step 2 `CONTROLLER` (Finance Controller), orang yang berbeda (DOC-25 K67) |

## Sumber

| Isi | Dokumen |
|---|---|
| Keputusan pembayaran dan pajak | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K24, K35, K48, K49, K63, K64, K67, K68, K71, K75, K84, K91, K92, K96, K98 |
| Desain fungsional FD-33 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Alur persetujuan WFT-01 dan WFT-04 | [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §10 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 dan [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
