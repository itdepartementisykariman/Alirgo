# Faktur dan pembayaran (M14, M15)

| | |
|---|---|
| Status | **Sebagian.** Faktur bisa dibangun. Pembayaran menunggu daftar penyetuju. Uang muka properti, refund, dan write-off ditahan. Lihat tabel di bawah |
| Milestone | M14, M15. Butuh M3–M4 (voucher, persetujuan), M8 (posting lewat FD-17), M11 (rekening bank per PT), dan M12 (pelanggan, pemasok, pajak, syarat bayar). Pembagian isinya per milestone ada di [terbuka 6](terbuka.md#2-ketergantungan-antar-milestone) |
| Cakupan | FD-33 |
| Kebutuhan | FR-059 … (lihat tabel Kebutuhan) |
| Selesai bila | **M14:** **Three-way match PO–PR–PI**: qty PI ≤ qty diterima belum ditagih, rate dalam toleransi CFG-PU06 (OPS-VAL-020). PR membukukan D 1150 / K 2150; PI menutup 2150. Belanja langsung disetujui selain pembelanja (OPS-SOD-04).<br>**M15:** **HPP dibukukan saat DN** (D 5120 / K 1150 pada rate berjalan); SI membukukan pendapatan 4130. Qty DN ≤ sisa SO (OPS-VAL-018). Batas kredit WARNED/BLOCKED sesuai CFG-SL03. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/faktur-pembayaran) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| Sales Invoice dari DN, SI jasa dari SO, dan credit note (SCR-37) | Siap dibangun | M15. Akun pendapatan memakai default ([terbuka 13](terbuka.md#3-pertentangan-antar-dokumen)) |
| SI barang stok sebelum DN | Tidak dibangun | SI selalu setelah DN (DOC-25 K22, [terbuka 1](terbuka.md#1-keputusan-yang-memblokir)) |
| Purchase Invoice dan verifikasinya (SCR-38) | Siap dibangun | M14. Tambahkan kolom verifikasi dan lampiran dulu ([terbuka 17](terbuka.md#4-yang-belum-ada-di-dokumen)). PI sebelum PR hanya untuk termin CBD (DOC-26 M-06) |
| Payment Entry pembayaran dari PI terverifikasi (SCR-39) | **Sebagian** | Form, alokasi, dan verifikasi siap. Persetujuan dijalankan modul workflow ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)). Tempat persetujuan memakai default ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)). Diposting Accounting setelah disetujui dan uang berpindah (FDD-01, SOP-34) |
| Payment Entry penerimaan atas SI (SCR-39) | **Sebagian** | Sama seperti di atas. Uang tunai belum diatur ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Uang muka pelanggan selain properti (P1) | **Sebagian** | Ditunda, tidak ikut go-live (DOC-25 K24). Saat go-live dicatat lewat voucher jurnal ([voucher](../voucher/spec.md)). PPN atas uang muka belum punya tempat ([terbuka 15](terbuka.md#4-yang-belum-ada-di-dokumen)). Akun dan cara alokasi memakai default ([terbuka 8](terbuka.md#3-pertentangan-antar-dokumen), [14](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Payment Entry dari Voucher Pengeluaran | **Ditahan** | Menunggu M17 ([terbuka 5](terbuka.md#1-keputusan-yang-memblokir), [7](terbuka.md#2-ketergantungan-antar-milestone)) |
| Booking fee, DP, dan angsuran properti | **Sebagian** | Ditunda bersama uang muka (DOC-25 K24); saat go-live lewat voucher jurnal. Aturan penerimaan dan pembatalannya sudah jelas (DOC-25 K19). Peran akun 2121 dan 2122 perlu ditambahkan ([terbuka 8](terbuka.md#3-pertentangan-antar-dokumen)). Pengakuan pendapatannya belum ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)) |
| Refund ke pelanggan | **Sebagian** | Pembatalan properti sudah punya aturan dan jurnal (DOC-25 K19). Refund atas credit note belum ([terbuka 14](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Pelunasan dengan selisih (write-off) | **Sebagian** | Batasnya isian CFG-B13. Kolom selisih di `PAYMENT_ENTRY` belum ada ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)) |
| Pembatalan SI, PI, dan PE | **Ditahan** | [terbuka 18](terbuka.md#4-yang-belum-ada-di-dokumen) |

**Di luar modul ini:** pesanan, surat jalan, dan batas kredit ([penjualan](../penjualan/spec.md)); pesanan, penerimaan barang, dan alur belanja langsung SCR-52 ([pembelian](../pembelian/spec.md)), walaupun belanja langsung disimpan di `PURCHASE_INVOICE`; SPK, Voucher Pengeluaran, uang muka kontraktor, dan pengeluaran jenis biaya ([spk-pengeluaran](../spk-pengeluaran/spec.md)); master rekening, rekening koran, rekonsiliasi, dan pindah dana antar-project ([bank](../bank/spec.md)); aturan approval dan pembalikan voucher ([voucher](../voucher/spec.md)); umur piutang dan utang ([laporan](../laporan/spec.md)).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-059 | P0 | Alur dokumen AR/AP pola ERPNext/Odoo (D-ORG-14): Sales Invoice, Purchase Invoice, dan Payment Entry memposting jurnal berpasangan lengkap, dengan PT dan project diwariskan dari header dokumen. Kepemilikan: SI, PI, dan PE milik **Accounting** (D-OPS-07, Ditetapkan (7 Des 2026, penerapan usulan)); Purchase Receipt (modul Purchase/Stok) mengkredit akun penampung **2150** (aset: 2155), dan PI atas PR mendebit akun penampung tersebut (D-OPS-06). PPN dari parameter CFG-P07 (default 11%). Rincian alur operasional di §6.8 dan DOC-18. |
| FR-PU-010 | P0 | PURCHASE_INVOICE (Accounting) dari PR/PO dengan foto faktur, pencocokan tiga arah (qty PI ≤ qty diterima belum ditagih, atau ≤ sisa PO belum ditagih bila PO bertermin CBD sehingga PI terbit sebelum PR; rate dalam toleransi CFG-PU06), diverifikasi `purchase_invoice.verify` oleh pemeriksa ≠ penginput (OPS-SOD-03). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-011 | P0 | PI untuk jasa/NON_STOCK dari PO tanpa PR bila CFG-PU08 = Tidak, atau dari PR bila CFG-PU08 = Ya. Faktur termin SPK tidak memakai PO atau PR: dasarnya Opname Progres (DOC-26 S-09, FR-PU-026), sehingga tidak terkena CFG-PU08. |
| FR-PU-013 | P0 | PAYMENT_ENTRY pembayaran (dibuat Finance **dari Voucher Pengeluaran yang sudah diotorisasi**, FR-PU-021; semua pengeluaran diverifikasi Accounting sebelum dibayar, FSD R-33.7) bertahap sesuai PAYMENT_SCHEDULE, dari rekening PT pembayar; pemasok `on_hold` jenis pembayaran diblokir; rekonsiliasi lewat Treasury (FD-33 R-33.4). [⚠7](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-SL-006 | P1 | Uang muka pelanggan: PAYMENT_ENTRY terhadap SO dicatat ke 2120, lalu dialokasikan saat Sales Invoice. Berlaku juga untuk pelanggan yang membayar penuh sebelum barang dikirim; untuk PT berstatus PKP, PPN dicatat saat uang diterima (17 Des 2026, DOC-25 K22). Tidak ikut go-live (17 Des 2026, DOC-25 K24); sementara dicatat lewat voucher jurnal. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-SL-009 | P0 | SALES_INVOICE (Accounting) dibuat dari DN atau SO, boleh tagih parsial; barang STOCK wajib lewat DN bila CFG-SL02 = Ya, juga bila pelanggan sudah membayar (17 Des 2026, DOC-25 K22); jasa/NON_STOCK langsung dari SO. |
| FR-SL-011 | P0 | PAYMENT_ENTRY penerimaan (dibuat Finance) dialokasikan ke satu atau beberapa SI (PAYMENT_ENTRY_REFERENCE); status SI Unpaid → Partly Paid → Paid; rekening milik PT dan terdaftar untuk project (FD-33). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |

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
| `purchase_invoice.verify` | Verifikasi dan submit faktur (Accounting) | `ACCOUNTANT` [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `payment_entry.create` | Membuat Payment Entry (Finance) | `FINANCE_OFFICER` |
| `payment_entry.submit` | Submit Payment Entry (Finance; persetujuan mengikuti FD-09) | `FINANCE_OFFICER` |
| `payment_entry.verify` | Verifikasi pengeluaran sebelum dibayar (Accounting) | `ACCOUNTANT` [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |

Server memeriksa **permission**, bukan nama role.

---

## A. Alur dokumen AR/AP (SCR-37, SCR-38, SCR-39)

_FD-33_

**Referensi:** FR-059, FR-033–FR-035 (integrasi modul), FD-17, FD-26, FD-27, D-ORG-14, D-OPS-06, D-OPS-07, OQ-IKG-05, OQ-IKG-06 (ditutup). Acuan perilaku: ERPNext/Odoo (SO → SI → PE; PO → PR → PI → PE).

**Posting per dokumen** (PT dan project diwariskan dari header ke semua baris GL):

| Dokumen | Layar | Jurnal |
|---|---|---|
| Sales Invoice | SCR-37 | Dr 1120 Piutang usaha / Cr 4130 Pendapatan penjualan barang, 4110 Pendapatan jasa & operasional, atau 4120 Pendapatan kontrak & termin proyek (akun dari Item Default) / Cr 2130 PPN keluaran [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| Payment Entry penerimaan | SCR-39 | Dr 1112.nn Bank PT / Cr 1120 Piutang usaha [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Purchase Receipt barang STOCK (modul Pembelian/Stok) | SCR-51 | Dr 1150 Persediaan barang / Cr 2150 Barang diterima belum ditagih (D-OPS-06) |
| Purchase Receipt aset tetap | SCR-51 | Dr 1210 Aset tetap / Cr 2155 Aset diterima belum ditagih (bukan 2150; D-OPS-06) |
| Purchase Invoice atas PR barang / aset | SCR-38 | Dr 2150 (barang) atau 2155 (aset) / Dr 1140 PPN masukan / Cr 2110 Utang usaha |
| Purchase Invoice tanpa PR (jasa/beban) | SCR-38 | Dr 5110 atau 5210 Beban / Dr 1140 PPN masukan / Cr 2110 Utang usaha |
| Payment Entry pembayaran | SCR-39 | Dr 2110 Utang usaha / Cr 1112.nn Bank PT |

| ID | Aturan |
|---|---|
| R-33.1 | Header dokumen wajib berisi PT dan project; project harus ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Baris boleh mengganti project hanya bila CFG mengizinkan dan voucher tetap seimbang per project (BR-017). |
| R-33.2 | Tarif PPN adalah parameter CFG-P07 dengan default 11%; nilai efektif dapat diubah tim pajak tanpa perubahan sistem (OQ-IKG-05 ditutup, K-08). **Ditetapkan (7 Des 2026, penerapan usulan)**. [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-33.3 | Payment Entry dialokasikan ke satu atau beberapa faktur; sisa menjadi uang muka (2120 untuk penerimaan). Untuk PT berstatus PKP, PPN atas uang muka pelanggan dicatat saat uang diterima (K 2130) dan dibalik saat uang muka dialokasikan ke SI (17 Des 2026, DOC-25 K22). Status faktur: Unpaid → Partly Paid → Paid. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-33.4 | Payment Entry tidak mengubah status rekonsiliasi bank. Status Reconciled hanya diberikan lewat rekonsiliasi bank oleh GROUP_TREASURY (FD-26, FD-27; K-07). |
| R-33.5 | Rekening bank pada Payment Entry harus milik PT dokumen (ACC-VAL-039) dan project harus terdaftar sebagai pemakai rekening (ACC-VAL-035). |
| R-33.6 | Sales Invoice, Purchase Invoice, dan Payment Entry dimiliki modul Accounting (D-OPS-07; OQ-IKG-06 ditutup). Quotation/SO/DN milik Sales/Stock; MR/PO/PR milik Purchase/Stock; dokumen operasional tersebut memposting jurnal lewat integrasi FD-17 dengan aturan yang sama (FD-41). SI/PI dibuat dari DN/PR/PO; Payment Entry tetap mengikuti aturan approval tipe voucher FD-09 (BR-OPS-012). **Ditetapkan (7 Des 2026, penerapan usulan)**. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-33.7 | **Semua pengeluaran diverifikasi Accounting sebelum dibayar** (ditetapkan 12 Des 2026, OQ-FIN-08). Berlaku untuk Payment Entry jenis `PAY`. Utang pemasok: verifikasi Purchase Invoice (R-36.10) sudah memenuhi syarat ini dan tidak diulang, selama Payment Entry hanya dialokasikan ke PI terverifikasi. Selainnya (uang muka pemasok, penggantian karyawan, refund pelanggan, pengeluaran lain) **yang tidak berasal dari Voucher Pengeluaran yang sudah diotorisasi** (17 Des 2026, OQ-WF-11 ditutup, DOC-25 K6: verifikasi di voucher sudah cukup): Payment Entry diverifikasi pemegang `payment_entry.verify` (default `ACCOUNTANT`), bukan pembuatnya (SOD-10), **sebelum** disetujui; tanpa verifikasi tidak dapat disetujui, diposting, atau dibayar. Penerimaan uang dan pindah dana antar-rekening bukan pengeluaran. Mekanisme (verifikasi pada Payment Entry, sebelum persetujuan) adalah usulan pemodelan, **Perlu konfirmasi**. [⚠7](terbuka.md#2-ketergantungan-antar-milestone) [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| R-33.8 | Purchase Receipt memakai akun penampung 2150 Barang diterima belum ditagih untuk barang STOCK dan 2155 Aset diterima belum ditagih untuk aset tetap; Purchase Invoice mendebit akun penampung yang sama sehingga saldo 2150/2155 per PR menjadi nol setelah ditagih penuh (D-OPS-06). Contoh: PR PT C1a di "Sub BU 2.1 - Project C1" ke gudang `C1A-UTAMA` 60 PCS @ Rp 50.000 → D 1150 / K 2150 Rp 3.000.000; PI → D 2150 Rp 3.000.000, D 1140, K 2110. **Ditetapkan (7 Des 2026, penerapan usulan)**. |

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
| OPS-VAL-036 | Lampiran wajib tidak ada (foto bukti PR, foto faktur PI, foto nota belanja langsung) | — [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| OPS-VAL-038 | Alokasi Payment Entry melebihi outstanding faktur atau sisa uang muka | — |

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
| AC-SL-006a | FR-SL-006, P1 | Given Payment Entry DP Rp 2.000.000 terhadap SO, when diposting, then D Bank / K 2120. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-SL-006b | FR-SL-006, P1 | Given SI Rp 5.550.000 dari SO itu, when DP dialokasikan, then outstanding SI Rp 3.550.000 dan GL D 2120 / K 1120 Rp 2.000.000. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-SL-006c | FR-SL-006, P1 | Given PT berstatus PKP dan tarif PPN 11%, when pelanggan membayar uang muka Rp 2.220.000 termasuk PPN, then D Bank Rp 2.220.000 / K 2120 Rp 2.000.000 / K 2130 Rp 220.000; when dialokasikan ke SI, then D 2120 Rp 2.000.000 dan D 2130 Rp 220.000 / K 1120 Rp 2.220.000 sehingga PPN tidak tercatat dua kali (DOC-25 K22). [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-SL-009a | FR-SL-009, P0 | Given DN 60 BTL, when SI dibuat dari DN dan diposting, then qty 60 dan GL D 1120 / K 4130 / K 2130 bertanda project C1, tanpa approval voucher (BR-OPS-012). |
| AC-SL-009b | FR-SL-009, P0 | Given SI barang stok tanpa DN dan CFG-SL02 = Ya, when di-submit, then ditolak (OPS-VAL-025); given SI jasa dari SO, then diterima tanpa DN. |
| AC-SL-009c | FR-SL-009, P0 | Given pelanggan membayar penuh sebelum barang dikirim, when penerimaan diposting, then dicatat sebagai uang muka (K 2120), bukan piutang atau pendapatan; when SI barang stok dibuat sebelum DN, then ditolak (OPS-VAL-025) walaupun sudah dibayar; when DN lalu SI terbit, then HPP terbentuk saat DN (D 5120 / K 1150), pendapatan diakui di SI, dan uang muka dialokasikan (17 Des 2026, DOC-25 K22, menggantikan aturan 11 Des 2026). Bagian pencatatan uang muka diuji bersama FR-SL-006 (P1, DOC-25 K24). |
| AC-SL-011a | FR-SL-011, P0 | Given dua SI Rp 3.000.000 dan Rp 2.000.000, when PE Rp 4.000.000 dialokasikan berurutan, then SI pertama Paid dan kedua Partly Paid sisa Rp 1.000.000. |
| AC-SL-011b | FR-SL-011, P0 | Given rekening penerima milik PT lain atau tidak terdaftar untuk project, when PE disubmit, then ditolak (ACC-VAL-035); PE mengikuti approval tipe voucher (BR-OPS-012) dan alokasi melebihi outstanding ditolak (OPS-VAL-038). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PU-010a | FR-PU-010, P0 | Given PR 60 PCS @ Rp 50.000 dan CFG-PU06 = 0%, when PI 60 PCS @ Rp 52.000, then ditolak (OPS-VAL-020); when sesuai, then GL D 2150 Rp 3.000.000, D 1140 / K 2110. |
| AC-PU-010c | FR-PU-010, P0 | Given PO bertermin CBD, when PI terbit dari PO sebelum PR, then diterima (qty PI ≤ sisa PO), PE melunasi utang (D 2110 / K bank), dan saat PR menyusul 2150 menjadi nol; given PO bertermin COD atau TOP yang barangnya belum datang, when PI dibuat tanpa PR, then ditolak (OPS-VAL-025) (DOC-26 M-06). |
| AC-PU-010b | FR-PU-010, P0 | Given penginput PI mencoba memverifikasinya, then ditolak (ACC-VAL-013, OPS-SOD-03); given foto faktur tidak ada, then ditolak (OPS-VAL-036). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-PU-011a | FR-PU-011, P0 | Given jasa servis AC dengan PO dan CFG-PU08 = Tidak, when PI dibuat, then GL D 5210 / D 1140 / K 2110 dengan project dari PO. |
| AC-PU-011b | FR-PU-011, P0 | Given CFG-PU08 = Ya, when PI non-stok dari PO dibuat tanpa PR, then ditolak (OPS-VAL-025); given faktur termin SPK dengan Opname Progres yang disetujui, then diterima tanpa PR (FR-PU-011). |
| AC-PU-013a | FR-PU-013, P0 | Given PI Rp 3.330.000, when dibayar Rp 2.000.000, then status Partly Paid; when PE kedua Rp 1.330.000, then Paid. |
| AC-PU-013b | FR-PU-013, P0 | Given pemasok `on_hold` jenis pembayaran, when PE disubmit, then ditolak (OPS-VAL-035); PE tidak mengubah status rekonsiliasi bank (BR-OPS-029). |
| AC-PU-013c | FR-PU-013, P0 | Given pengeluaran tanpa PI terverifikasi (uang muka, penggantian, refund), when belum diverifikasi Accounting, then tidak dapat disetujui atau diposting; given verifikator = pembuat PE, then ditolak (ACC-VAL-013, SOD-10) (12 Des 2026). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-016 | Data bisnis setiap tenant disimpan pada schema database tersendiri dalam satu database bersama. Konteks schema ditentukan server untuk setiap transaksi; permintaan atau job tanpa konteks tenant yang sah ditolak. |
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-OPS-011 | Buku stok dan jurnal GL dibentuk dalam **satu transaksi DB**; tidak ada SLE tanpa voucher atau voucher tanpa SLE untuk mutasi bernilai. |
| BR-OPS-012 | **Ditetapkan (7 Des 2026):** dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09 (persetujuan sudah terjadi di dokumen); Payment Entry tetap mengikuti aturan approval tipe voucher. |
| BR-OPS-029 | Payment Entry tidak mengubah status rekonsiliasi bank (FD-33 R-33.4). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P07 | Tarif PPN default untuk faktur grup | 11% — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150) | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-33 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 dan [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
