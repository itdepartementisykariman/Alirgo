# Pembelian (M14)

| | |
|---|---|
| Status | **Sebagian.** Permintaan, pesanan, penerimaan, dan belanja barang bisa dibangun. Pengecualian 3 penawaran, jenis biaya, dan anggaran proyek masih punya butir terbuka. Lihat tabel di bawah |
| Milestone | M14. Butuh M13 (buku stok), M12 (barang, pemasok, harga, gudang, pengaturan), M8 (posting lewat FD-17), dan M3–M4 (voucher, persetujuan) |
| Cakupan | FD-36, FD-37, FD-48 (dua tab pertama; DOC-25 K72, K98) |
| Kebutuhan | FR-PU-001 … (lihat tabel Kebutuhan) |
| Selesai bila | **Three-way match PO–PR–PI**: qty PI ≤ qty diterima belum ditagih, rate dalam toleransi CFG-PU06 (OPS-VAL-020). PR membukukan D 1150 / K 2150; PI menutup 2150. Belanja langsung disetujui selain pembelanja (OPS-SOD-04). **Satu RAB aktif per PT per project** (DR-OPS-052); nilai SPK hanya berubah dengan alasan dan tercatat di audit (OPS-VAL-073). |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/pembelian) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Material Request (SCR-49) | Siap dibangun | Persetujuan WFT-02 memakai modul workflow; tabelnya ada di DOC-06 §5.4A (DOC-25 K50). Jenis SPK ikut [M17](../spk-pengeluaran/spec.md) ([terbuka 12](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Penawaran dan Purchase Order (SCR-50) | **Sebagian** | Persetujuan WFT-03 dan nomor PO sudah jelas (DOC-25 K98). Cara mengenali vendor "belum terdaftar" dan daftar alasan pengecualian belum ada ([terbuka 15](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Purchase Receipt dan retur (SCR-51) | Siap dibangun | Setelah M13. Watermark foto menyusul ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| A. Batalkan MR atau PO yang sudah disetujui | Siap dibangun | State Pending Cancellation di DOC-24 §7.1 |
| B. Belanja langsung, barang (SCR-52) | Siap dibangun | Satu penyetuju: Kepala Procurement. Di atas batas PO hanya diperingatkan bila sudah dibayar (DOC-25 K85). Penggantiannya butuh Voucher Pengeluaran ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| B. Belanja langsung, jenis biaya (SCR-52) | **Sebagian** | Penyetuju, tabel, dan layar master Jenis Biaya sudah ada (DOC-25 K94, K96, K98). Pembayarannya butuh Voucher Pengeluaran dari M17 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| C. Anggaran Proyek: tab RAB, tab SPK dan belanja lama (SCR-74) | **Sebagian** | Wajib untuk go-live (DOC-25 K72). Prioritas P0, penyetuju, dan kode hak aksesnya masih usulan ([terbuka 20](terbuka.md#1-keputusan-yang-memblokir)) |
| C. Anggaran Proyek: tab Sisa dan Kelebihan, peringatan melebihi RAB (P1) | **Ditahan** | Menyusul setelah dua tab pertama. FR-PU-030 tercatat di M17 ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |

**Di luar modul ini:** input dan verifikasi Purchase Invoice, uang muka, dan Payment Entry ([faktur-pembayaran](../faktur-pembayaran/spec.md)); PPN pembelian dan PPh kontraktor (FR-PU-033, FR-PU-034, faktur-pembayaran); SPK, verifikasi vendor jasa, Voucher Pengeluaran, master Jenis Biaya, dan pembagian upah serta kontraktor ke unit ([spk-pengeluaran](../spk-pengeluaran/spec.md)); alur dan batas nilai persetujuan (SCR-59, SCR-60, [voucher](../voucher/spec.md)); master pemasok, harga beli, gudang, dan layar parameter SCR-56 ([master-data](../master-data/spec.md)); pesan ulang otomatis, transfer antar-PT, dan valuasi ([stok](../stok/spec.md)). FR-PU-007, 010, 011, dan 013 tetap dicantumkan di sini karena alurnya satu, tetapi dibangun di faktur-pembayaran.

**Singkatan:** MR = permintaan pembelian (label layar "Purchase Request"). PR = Purchase Receipt. PI = Purchase Invoice.

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-PU-001 | P0 | MATERIAL_REQUEST (label "Purchase Request") jenis Pembelian Material, **SPK**, atau Transfer dengan header PT, project, gudang tujuan, tanggal dibutuhkan, alasan, perkiraan harga per item (terisi otomatis dari harga beli terakhir, dapat diubah, tidak wajib; 17 Des 2026, DOC-25 K15), lampiran; dapat diimpor dari Form PR/KomPIA cabang; nomor mengikuti FR-PU-020. [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-PU-002 | P0 | Setiap Purchase Request (material dan SPK) disetujui **PM** (`PROJECT_MANAGER`, `material_request.approve`) selain pengaju (OPS-SOD-01), tanpa ambang nilai (15 Des 2026). Purchase Request departemen HO yang tidak punya PM: `DEPT_SUPERVISOR`, lalu `DEPT_MANAGER` (17 Des 2026, DOC-25 K7). [⚠6](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-PU-003 | **P0** | SUPPLIER_QUOTATION (RFQ/komparasi) dari Purchase Request ke beberapa pemasok, dapat difilter per kota; PO ke pemasok yang **belum terdaftar** wajib punya minimal CFG-PU11 penawaran, atau alasan pengecualian yang disetujui Kepala Procurement. Material alam dari warga dikecualikan (FR-PU-018); alasan lain dipilih dari daftar yang dapat ditambah user (17 Des 2026, DOC-25 K15); harga pemenang difinalisasi `PURCHASE_MANAGER` di pusat (15 Des 2026). [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-004 | P0 | PURCHASE_ORDER dari Purchase Request, SQ, atau manual, **satu PO per pemasok** (satu Purchase Request boleh menjadi beberapa PO): header PT, project, pemasok, Payment Terms material **CBD / COD / TOP (n hari)** (CFG-PU12), gudang, tanggal terima; harga dari master price per kota (FR-PU-019)/ITEM_SUPPLIER; pajak pembelian; cetak Form PO (PDF) untuk dikirim ke vendor. Material **tidak memakai DP** (15 Des 2026). [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-005 | P0 | Kewajiban dokumen: pembelian **barang/material** (item STOCK/FIXED_ASSET) > CFG-PU02 wajib PO (16 Des 2026: pengeluaran non-PO jenis biaya tidak terkena, lihat FR-PU-031; 31 Des 2026: barang yang sudah dibayar dengan kas kecil atau uang pribadi mengikuti FR-PU-012, DOC-25 K85); PO > CFG-PU02 wajib MR bila CFG-PU01 = Ya. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-006 | P0 | Persetujuan PO material oleh pemegang `purchase_order.approve` secara bertingkat (pembuat ≠ penyetuju, satu user tidak menyetujui dua tingkat, OPS-SOD-02): tingkat 1 SPV Procurement; tingkat 2 Kepala Procurement bila nilai **≥** CFG-PU10 (Rp 5.000.000). **Tidak ada tingkat Dirut untuk PO** (15 Des 2026); pemasok `on_hold` diblokir. |
| FR-PU-007 | P1 | Uang muka kontraktor: PAYMENT_ENTRY terhadap **SPK** (PO material tidak ber-DP sejak 15 Des 2026) ke akun terpisah **1161** (OQ-PRC-10 ditutup 16 Des 2026; kode usulan), diperiksa Accounting, dialokasikan saat PI termin. |
| FR-PU-008 | P0 | PURCHASE_RECEIPT (Material On-Site) dari PO, bertahap, merujuk nomor Surat Jalan, foto bukti **ber-watermark** wajib (ATTACHMENT, FR-PU-017), qty ≤ sisa PO + CFG-PU04; pembentukan stok dan GL sesuai jenis barang (BR-OPS-014). [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-009 | P0 | Barang FIXED_ASSET dengan nilai per unit ≥ CFG-ST04 diakui ke 1210 saat penerimaan dengan lawan 2155 Aset diterima belum ditagih (bukan 2150); di bawah ambang diperlakukan beban (akun beban Item Default) dengan lawan 2150. PR aset membentuk daftar aset untuk dimigrasi ke modul aset P2 (OQ-OPS-19). |
| FR-PU-010 | P0 | PURCHASE_INVOICE (Accounting) dari PR/PO dengan foto faktur, pencocokan tiga arah (qty PI ≤ qty diterima belum ditagih, atau ≤ sisa PO belum ditagih bila PO bertermin CBD sehingga PI terbit sebelum PR; rate dalam toleransi CFG-PU06), diverifikasi `purchase_invoice.verify` oleh pemeriksa ≠ penginput (OPS-SOD-03). Tagihan termin kontraktor memuat nilai pekerjaan penuh dan baris potongan uang muka serta retensi bernilai minus (DOC-25 K84). |
| FR-PU-011 | P0 | PI untuk jasa/NON_STOCK dari PO tanpa PR bila CFG-PU08 = Tidak, atau dari PR bila CFG-PU08 = Ya. Faktur termin SPK tidak memakai PO atau PR: dasarnya Opname Progres (DOC-26 S-09, FR-PU-026), sehingga tidak terkena CFG-PU08. PO yang penerimaannya sudah menjurnal ke 2150 ditagih dari PR itu, walaupun CFG-PU08 sesudahnya dimatikan (BR-OPS-043). |
| FR-PU-012 | P0 | Belanja Langsung: PI jenis Belanja Langsung dengan update stok; barang/material di atas CFG-PU02 diperingatkan dan wajib diberi alasan bila sudah dibayar dengan kas kecil atau uang pribadi, dan ditolak bila sumber dananya transfer (DOC-25 K85), pengeluaran jenis biaya tanpa batas pengunci (peringatan di atas estimasi CFG-PU13, DOC-25 §5 B6), foto nota wajib; penyetuju selalu selain pembelanja (OPS-SOD-04): barang/material **diketahui Kepala Procurement** (`direct_purchase.approve`), jenis biaya disetujui SPV lalu DBO (FR-PU-031); sumber dana kas kecil, transfer, atau uang pribadi; penggantian uang pribadi atau isi ulang kas kecil lewat Voucher Pengeluaran (FR-PU-021) yang diverifikasi Accounting dan diotorisasi Finance (15 Des 2026). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-013 | P0 | PAYMENT_ENTRY pembayaran (dibuat Finance **dari Voucher Pengeluaran yang sudah diotorisasi**, FR-PU-021; semua pengeluaran diverifikasi Accounting sebelum dibayar, FSD R-33.7) bertahap sesuai PAYMENT_SCHEDULE, dari rekening PT pembayar; pemasok `on_hold` jenis pembayaran diblokir; rekonsiliasi lewat Treasury (FD-33 R-33.4). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-014 | P0 | Retur pembelian: PR retur merujuk PR asal (stok keluar pada rate penerimaan asal); PI retur (debit note) merujuk PI asal. |
| FR-PU-015 | P1 | Penutupan PO (sisa tidak akan diterima) dan MR (dihentikan), dengan alasan; status turunan diperbarui. [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-020 | P0 | Penomoran Purchase Request dan PO: pola `<urut>/<bulan>/PR/<kode cabang>/<tahun>`; nomor PO = nomor Purchase Request dengan kode `PO`, ditambah akhiran urut sejak PO pertama. PO tanpa Purchase Request memakai urutan sendiri, misalnya `L001/7/PO/GKJ/2026` (DOC-25 K90; DOC-06 VN-009). Urutannya dihitung per PT dan cabang, dan dimulai ulang tiap tahun buku (DOC-06 VN-010). Bentuk ini diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-030 | P1 | Pengecekan anggaran RAB pada Purchase Request, PO, dan SPK terhadap sisa RAB project: **peringatan dan alasan wajib diisi, tidak memblokir** (diputuskan 16 dan 26 Des 2026, DOC-25 TA-12, K34). Pemilik kontrol Finance/Accounting; level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka dari RAB tim proyek (diputuskan 17 Des 2026, DOC-25 K21). Sisa dan daftar kelebihannya tampil di SCR-74, dengan lima pilihan alasan (29 Des 2026, DOC-25 K72). Penyimpanan dan rumus sisanya di FR-PU-032 dan BR-OPS-036. [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-032 | P0 (usulan) | Penyimpanan RAB (28 Des 2026, DOC-25 K47): master kategori pekerjaan yang dapat ditambah, RAB berversi per PT per project yang nilainya **diketik per kategori** dan dicocokkan dengan total di file aslinya, pemakaian manual (belanja sebelum go-live dan nilai SPK beserta lampirannya), serta kolom kategori di baris Purchase Request, PO, dan tagihan tanpa PO. Kategori wajib di project properti walau RAB-nya belum diisi. Perubahan RAB yang sudah disetujui membuat versi baru dengan alasan. Semuanya di satu layar, SCR-74 (DOC-25 K72); impor per cluster menyusul. [⚠20](terbuka.md#1-keputusan-yang-memblokir) |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-49 | Material Request | Permintaan Barang | Purchasing › Material Request | FD-36 |
| SCR-50 | Purchase Order | Pesanan Pembelian | Purchasing › Purchase Order | FD-36 |
| SCR-51 | Purchase Receipt | Penerimaan Barang | Purchasing › Purchase Receipt | FD-36, FD-38 |
| SCR-52 | Direct Purchase | Belanja Langsung | Purchasing › Direct Purchase | FD-37 |
| SCR-74 | Project Budget | Anggaran Proyek | Purchasing › Project Budget | FD-48 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `material_request.create` | Mengajukan Material Request | `SALES_USER`, `SALES_MANAGER`, `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER`, `STOCK_USER`, `STOCK_MANAGER`, `BU_APPROVER` |
| `material_request.approve` | Menyetujui Material Request | `PROJECT_MANAGER`; departemen HO: `DEPT_SUPERVISOR`, lalu `DEPT_MANAGER` (nama role **Usulan**) [⚠6](terbuka.md#3-pertentangan-antar-dokumen) |
| `supplier_quotation.manage` | Kelola Supplier Quotation | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER` |
| `purchase_order.create` | Membuat dan submit Purchase Order | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER` |
| `purchase_order.approve` | Menyetujui Purchase Order | `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER` [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `purchase_order.dispatch_status` | Mengubah status kirim PO (Di Vendor, Delivery) (**Usulan**) | `PURCHASE_USER`, `PURCHASE_SUPERVISOR` |
| `purchase_receipt.submit` | Submit Purchase Receipt dan retur pembelian | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `STOCK_USER`, `STOCK_MANAGER`, `QC`, `LOGISTICS_ADMIN` |
| `direct_purchase.create` | Mengajukan belanja langsung | `SALES_USER`, `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `STOCK_USER`, `STOCK_MANAGER`, `BU_APPROVER` |
| `direct_purchase.approve` | Menyetujui belanja langsung | Barang: `PURCHASE_MANAGER`. Jenis biaya: `DEPT_SUPERVISOR`, lalu `BU_APPROVER` (DBO) atau `DEPT_MANAGER` [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `purchase_invoice.create` | Input faktur pemasok | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `ACCOUNTANT` |
| `purchase_invoice.verify` | Verifikasi dan submit faktur (Accounting) | `ACCOUNTANT` |
| `budget.view` | Melihat RAB, nilai SPK, sisa, dan kelebihan di project yang dipegang (**Usulan**, DOC-25 K72). Tidak diberikan ke role penjualan | `PROJECT_MANAGER`, `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER`, `FINANCE_OFFICER`, `PROJECT_FINANCE`, `ACCOUNTANT`, `CONTROLLER`, `AUDITOR`, `APPROVER`, `BU_APPROVER`, `GROUP_DIRECTOR` |
| `budget.manage` | Mengisi dan merevisi RAB, kategori pekerjaan, nilai SPK dan belanja lama (**Usulan**, DOC-25 K47) | `FINANCE_OFFICER` |
| `budget.approve` | Menyetujui versi RAB (**Usulan**, DOC-25 K47) | `BU_APPROVER` (DBO) |

Server memeriksa **permission**, bukan nama role.

---

## A. Pembelian (SCR-49, SCR-50, SCR-51)

_FD-36_

**Referensi:** FR-PU-001–FR-PU-011, FR-PU-013–FR-PU-015 (DOC-18 §6.3), DOC-18 §5.3, §5.5, BR-OPS-008, BR-OPS-009, BR-OPS-014–BR-OPS-017, BR-OPS-025, OPS-SOD-01–03, OPS-SOD-08, D-OPS-06, FD-33. Acuan perilaku: ERPNext Material Request → Supplier Quotation → Purchase Order → Purchase Receipt → Purchase Invoice.

**Tujuan:** mengendalikan pengadaan per PT dan project dari permintaan sampai faktur dengan pemisahan tugas pengaju, penyetuju, penerima, dan pemeriksa faktur, serta membentuk persediaan dan utang yang benar lewat akun penampung 2150/2155.

**Layar dan aktor:**

| Layar | Aktor | Permission |
|---|---|---|
| SCR-49 Material Request | Pemohon (supervisor/staf); `PROJECT_MANAGER` menyetujui; pengajuan HO oleh SPV lalu Manager departemen (R-36.2, 17 Des 2026) | `material_request.create`, `material_request.approve` |
| SCR-50 Purchase Order (termasuk Supplier Quotation, P0 sejak 15 Des 2026) | `PURCHASE_USER` (buat, submit); `PURCHASE_SUPERVISOR` dan `PURCHASE_MANAGER` (setujui bertingkat; Dirut tidak lagi, 15 Des 2026) | `supplier_quotation.manage`, `purchase_order.create`, `purchase_order.approve` |
| SCR-51 Purchase Receipt (termasuk retur pembelian) | `STOCK_USER`, `STOCK_MANAGER`, `QC`, `LOGISTICS_ADMIN`, atau staf procurement (`PURCHASE_USER`, `PURCHASE_SUPERVISOR`) (DOC-18 §3.3–§3.4, DOC-26 M-08). Pembuat PO boleh menerima barangnya bila CFG-PU09 = Ya; foto ber-watermark tetap wajib | `purchase_receipt.submit` |
| SCR-38 Purchase Invoice (FD-33) | `PURCHASE_USER` atau `ACCOUNTANT` input; `ACCOUNTANT` lain verifikasi | `purchase_invoice.create`, `purchase_invoice.verify` |

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pemohon membuat Material Request (jenis Pembelian atau Transfer) dengan header PT, project, gudang tujuan, tanggal dibutuhkan, alasan, dan lampiran. Nomor dari seri PT diambil saat disimpan (`ON_SAVE`, QD-OPS-11). [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| 2 | Semua MR masuk Menunggu Persetujuan tanpa ambang nilai (diubah 15 Des 2026, R-36.2); PM pemegang `material_request.approve` selain pemohon menyetujui → status Pending (siap dipesan). |
| 3 | Purchasing meminta Supplier Quotation ke beberapa pemasok; tabel pembanding menampilkan harga dan lead time per item; pemenang dikonversi ke PO. |
| 4 | Purchase Order dibuat dari MR, SQ, atau manual dengan Payment Terms material CBD/COD/TOP tanpa DP (CFG-PU12), gudang, dan tanggal terima; satu PO per vendor; harga dari Buying Price List/Item Supplier. PO di-submit lalu disetujui SPV; tingkat Kepala Procurement bila nilai ≥ CFG-PU10 (diubah 15 Des 2026). |
| 5 | Purchase Receipt dibuat dari PO secara bertahap dengan foto bukti; stok dan jurnal penerimaan dibentuk saat submit. |
| 6 | Purchase Invoice (Accounting) dibuat dari PR/PO dengan foto faktur, diinput lalu diverifikasi pemeriksa ≠ penginput dengan pencocokan tiga arah PO–PR–PI; jurnal dibentuk setelah verifikasi (FD-33). Pembayaran lewat Payment Entry (FD-33). |
| 7 | Retur: PR retur merujuk PR asal (stok keluar pada rate penerimaan asal); PI retur (debit note) merujuk PI asal. |
| 8 | Status turunan PO: To Receive and Bill → To Receive / To Bill → Completed; Close menghentikan sisa qty dengan alasan. |

**Jurnal GL** (DOC-18 §8; dibentuk lewat FD-41):

| Dokumen | Jurnal |
|---|---|
| MR, SQ, PO | Tidak ada |
| PR barang STOCK | D 1150 · K 2150 Barang diterima belum ditagih |
| PR FIXED_ASSET ≥ CFG-ST04 per unit | D 1210 Aset tetap · K 2155 Aset diterima belum ditagih (bukan 2150) |
| PR NON_STOCK / aset < CFG-ST04 (CFG-PU08 = Ya) | D beban (5210/5110) · K 2150; bila CFG-PU08 = Tidak tidak ada jurnal di PR |
| PI atas PR | D 2150 atau 2155 · D 1140 PPN masukan · K 2110; selisih harga dalam toleransi: D/K 1150 bila barang masih ada, sisanya 5120 (aset: 1210) |
| PI non-stok tanpa PR | D 5210/5110 · D 1140 · K 2110 |
| PR retur | D 2150 · K 1150 pada rate PR asal |
| PI retur | D 2110 · K 2150 · K 1140 |

**Contoh:** PO PT C1a project C1 100 PCS @ Rp 50.000. PR pertama 60 PCS ke `C1A-UTAMA` dengan foto → D 1150 / K 2150 Rp 3.000.000; status PO To Receive and Bill (60%). PI 60 PCS @ Rp 50.000 diverifikasi → D 2150 Rp 3.000.000, D 1140, K 2110.

| ID | Aturan |
|---|---|
| R-36.1 | Header MR/PO/PR wajib PT dan project yang ditugaskan ke PT (OPS-VAL-015); gudang milik PT dan mengizinkan project (OPS-VAL-007, OPS-VAL-028). Dokumen turunan mewarisi PT dan project dokumen asal (BR-OPS-001, BR-OPS-002). |
| R-36.2 | Purchase Request (MR) material atau SPK wajib disetujui PM (`material_request.approve`) selain pemohon, tanpa ambang nilai (OPS-SOD-01, ACC-VAL-013; diubah 15 Des 2026, DOC-26). Purchase Request departemen HO yang tidak punya PM: SPV lalu Manager departemen (17 Des 2026, DOC-25 K7). [⚠6](terbuka.md#3-pertentangan-antar-dokumen) |
| R-36.3 | Pembelian > CFG-PU02 wajib PO, kecuali barang yang sudah dibayar staf (R-37.8); PO > CFG-PU02 wajib MR disetujui bila CFG-PU01 = Ya (BR-OPS-016, OPS-VAL-024). |
| R-36.4 | PO dibuat Staf Purchasing (administratif) lalu disetujui bertingkat oleh pemegang `purchase_order.approve` selain pembuat (**diubah 15 Des 2026**, DOC-26): tingkat 1 **SPV Procurement**; tingkat 2 **Kepala Procurement** bila nilai ≥ `CFG-PU10` (Rp 5.000.000), sedangkan PO di bawahnya selesai di SPV. Tidak ada tingkat Dirut untuk PO; `CFG-PU07` kini ambang SPK (DOC-18 §5.3A, FR-PU-024). Satu user tidak menyetujui dua tingkat pada PO yang sama (OPS-SOD-02). [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-36.5 | Pemasok `on_hold` tidak dapat menerima PO dan/atau pembayaran sesuai `hold_type` (BR-OPS-025, OPS-VAL-035). |
| R-36.6 | Qty PR ≤ sisa PO + toleransi CFG-PU04 (default 0%; OPS-VAL-019). Foto bukti penerimaan wajib (OPS-VAL-036). Barang ber-batch wajib nomor batch (OPS-VAL-030). [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| R-36.7 | Arah jurnal PR mengikuti `item_kind` (BR-OPS-014): STOCK → 1150/2150; FIXED_ASSET ≥ CFG-ST04 (default Rp 500.000) → 1210/2155; FIXED_ASSET < CFG-ST04 dan NON_STOCK → beban Item Default dengan K 2150 bila CFG-PU08 = Ya. PR aset membentuk daftar aset untuk modul aset P2. Faktur untuk PO yang sudah diterima mengikuti jurnal penerimaannya (R-34.19). |
| R-36.8 | Pembuat PO boleh men-submit PR untuk PO yang sama selama CFG-PU09 = Ya (default); bila CFG-PU09 = Tidak, OPS-SOD-08 aktif (ACC-VAL-013). |
| R-36.9 | PI barang STOCK wajib merujuk PR bila CFG-PU03 = Ya (OPS-VAL-025). Pencocokan tiga arah: qty PI ≤ qty diterima belum ditagih dan rate PI dalam toleransi CFG-PU06 (default 0%) terhadap PO/PR (BR-OPS-009, OPS-VAL-020). **Urutan bayar dan barang (DOC-26 M-06, 15 Des 2026):** hanya termin **CBD** yang dibayar sebelum vendor mengirim. Untuk CBD, PI terbit dari PO sebelum PR (pengecualian CFG-PU03; qty PI ≤ sisa PO belum ditagih), posting D 2150 (aset 2155) / D 1140 / K 2110, PE melunasi utang langsung (D 2110 / K bank), dan PR yang menyusul menutup 2150 (D persediaan / K 2150). Termin COD dan TOP wajib PR lebih dulu. PO material tidak memakai DP sejak 15 Des 2026 (CFG-PU12, OPS-VAL-041). Foto faktur wajib (OPS-VAL-036). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-36.10 | PI berstatus Menunggu Verifikasi sampai pemegang `purchase_invoice.verify` selain penginput memverifikasi (OPS-SOD-03, ACC-VAL-013); jurnal dibentuk saat verifikasi/submit. Akun COA terisi otomatis dari default bertingkat (`FR-MD-003` / `SCR-58`); bila muncul biaya/COA dadakan (mis. *fee bea cukai*) yang belum ada di COA Tunggal Grup, PI ditahan di status `Draft` sampai `CONTROLLER` menyetujui dan `FIN_ADMIN` menambahkannya ke Template COA Grup (`FD-04 R-04.6`). PI jasa/NON_STOCK dibuat dari PO tanpa PR bila CFG-PU08 = Tidak, atau dari PR bila CFG-PU08 = Ya. |
| R-36.11 | Saldo 2150/2155 per PR menjadi nol setelah ditagih penuh (D-OPS-06, R-33.8); laporan "diterima belum ditagih" per PO tersedia di FD-40. Uang muka kontraktor (SPK) dicatat ke 1161 (kode usulan) dan dipotong di PI termin lewat baris potongan (R-36.15). |
| R-36.12 | Retur wajib merujuk dokumen asal dengan qty ≤ qty asal − retur sebelumnya dan rate dokumen asal (BR-OPS-023, OPS-VAL-034); stok keluar tunduk pada OPS-VAL-017. |
| R-36.13 | Close PO/MR wajib alasan dan memperbarui status turunan; Cancel hanya bila tidak ada dokumen turunan aktif (OPS-VAL-026). [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-36.14 | **Kategori pekerjaan** (DOC-25 K47): di project properti setiap baris MR dan PO wajib berkategori (OPS-VAL-054). Kategori baris pertama menjadi isian awal baris berikutnya, dan PO mengikuti MR. Setelah tab Sisa ada (P1) dan RAB project disetujui, baris menampilkan sisa RAB kategori yang dipilih. Melebihi sisa: peringatan dan alasan wajib, tidak memblokir (FR-PU-030). Alasannya dipilih dari lima pilihan di R-48.9. RAB diisi di SCR-74 (FD-48). |
| R-36.15 | **Tagihan termin kontraktor** (DOC-25 K84, DR-OPS-008) memuat nilai pekerjaan penuh, lalu baris potongan bernilai minus untuk uang muka (1161) dan retensi (2165). Baris minus dengan akun lain ditolak, kecuali di dokumen retur. **Contoh:** pekerjaan Rp 40.000.000, potongan uang muka Rp 4.000.000 dan retensi Rp 2.000.000 → D 1463 Rp 40.000.000 / K 1161 Rp 4.000.000, K 2165 Rp 2.000.000, K 2110 Rp 34.000.000. Persentasenya mengikuti kontrak (TA-06, masih ditahan). Cara mencatatnya diputuskan tim proyek 31 Des 2026 (DOC-25 K84, K98), terbuka untuk koreksi Accounting. |
| R-36.16 | **Nomor faktur pemasok yang mirip ditolak** (OPS-VAL-079, DOC-25 K84). Dalam satu PT dan pemasok, huruf besar, spasi, dan jenis tanda baca diabaikan, jadi `INV-01` sama dengan `inv 01`. Angka tidak digabung, jadi `1/12` dan `11/2` berbeda. Bila bedanya hanya ada atau tidaknya tanda baca (`INV01` dan `INV-01`), sistem memperingatkan (**Usulan**). |

**Validasi:** OPS-VAL-015, 017, 019, 020, 023–028, 030, 034–037; ACC-VAL-013.

**Kriteria penerimaan (contoh):** Given MR Rp 2.000.000 diajukan Manajer X yang juga memegang `material_request.approve`, when X menyetujui, then ditolak ACC-VAL-013. Given PR 60 PCS @ Rp 50.000 dan CFG-PU06 = 0%, when PI 60 PCS @ Rp 52.000 diverifikasi, then ditolak OPS-VAL-020.

## B. Belanja langsung (SCR-52)

_FD-37_

**Referensi:** FR-PU-012 (DOC-18 §6.3), DOC-18 §5.4, BR-OPS-016, BR-OPS-017, OPS-SOD-04, BR-OPS-012, FD-33. Setara belanja langsung sistem GFC.

**Tujuan:** mencatat pembelian kecil yang dibayar tunai oleh staf (kas kecil atau uang pribadi) tanpa MR/PO, dengan bukti nota dan persetujuan sesuai jenis (barang: Kepala Procurement; jenis biaya: SPV lalu DBO, DOC-24 WFT-05), sekaligus menambah stok dan membentuk utang penggantian bila memakai uang pribadi.

**Layar dan aktor:** SCR-52 Belanja Langsung adalah Purchase Invoice jenis Belanja Langsung dengan update stok. Pembelanja (staf mana pun yang memegang `direct_purchase.create`) mengajukan; Kepala Procurement (`PURCHASE_MANAGER`) memegang `direct_purchase.approve` sebagai pihak yang "mengetahui" (diubah 15 Des 2026). **Jenis biaya** dipilih per baris (FD-44) bila yang dicatat bukan barang. Penggantian uang pribadi atau isi ulang kas kecil lewat Voucher Pengeluaran (verifikasi Accounting, otorisasi `APPROVER`), lalu dibayar `FINANCE_OFFICER` lewat Payment Entry (SCR-39).

**Field utama:** PT, project, gudang (untuk barang STOCK), pemasok/toko (boleh pemasok umum), tanggal nota, baris barang/jasa (qty, rate, PPN bila ada, R-33.11), **sumber dana** (Kas kecil / Transfer / Uang pribadi; DOC-25 B6), karyawan pembelanja (untuk uang pribadi), lampiran foto nota. Untuk jenis biaya: jenis biaya, nomor kontrak (satu per tagihan), periode awal dan akhir. Untuk kontraktor juga tampil nilai SPK, yang sudah ditagih, dan sisanya. Tombol setelah disetujui: **Buat Voucher Pengeluaran** (selain kas kecil) dan **Bagi ke unit** (R-37.10).

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pembelanja membuat draft Belanja Langsung, memilih sumber dana, dan melampirkan foto nota. |
| 2 | Saat diajukan, sistem memeriksa kelengkapan lampiran; barang/material di atas CFG-PU02 diperingatkan dan wajib diberi alasan bila sudah dibayar (OPS-VAL-080), atau ditolak bila sumber dananya transfer (OPS-VAL-023); jenis biaya tanpa batas, peringatan bila melebihi estimasi CFG-PU13 (OPS-VAL-045); jenis biaya berbasis kontrak wajib nomor kontrak dan periode (OPS-VAL-046). |
| 3 | Penyetuju menurut jenisnya, selalu bukan pembelanja, menyetujui atau mengembalikan dengan alasan: **barang/material** → Kepala Procurement (`direct_purchase.approve`), yang melihat tanda "di atas batas PO" beserta selisih dan alasannya; **jenis biaya** → SPV pengaju, lalu DBO sesuai BU/project; untuk pengajuan HO, SPV lalu Manager departemen (DOC-25 K4, K7, DOC-24 WFT-05). |
| 4 | Saat disetujui, buku stok dan voucher GL dibentuk dalam satu transaksi (FD-41); dokumen berstatus Paid (kas kecil) atau Unpaid terhadap karyawan (uang pribadi). |
| 5 | Untuk uang pribadi dan transfer, Finance membuat Voucher Pengeluaran (FD-43). Setelah diotorisasi, Finance membuat Payment Entry dari voucher itu. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |

**Jurnal GL** (DOC-18 §8):

| Kejadian | Jurnal |
|---|---|
| Disetujui, sumber kas kecil | D 1150 (stok) atau beban (non-stok) · D 1140 bila PPN-nya dapat dikreditkan (R-33.11) · K 1111 Kas kecil |
| Disetujui, sumber uang pribadi | D 1150 atau beban · D 1140 bila PPN-nya dapat dikreditkan (R-33.11) · K 2160 Utang penggantian karyawan |
| Disetujui, sumber transfer (jenis biaya) | D akun jenis biaya · D 1140 bila PPN-nya dapat dikreditkan (R-33.11) · K 2110 Utang usaha (**Perlu konfirmasi** Accounting) |
| Payment Entry dari voucher yang sudah diotorisasi | D 2160 (uang pribadi) atau D 2110 (transfer) · K 1112.nn Bank PT |

**Contoh:** staf PT A1 membeli sabun Rp 300.000 dengan uang pribadi untuk "Project A1 (GYM)" → setelah diketahui Kepala Procurement, stok `A1-UTAMA` bertambah, D 1150 / K 2160 Rp 300.000; Payment Entry penggantian D 2160 / K 1112.nn. Pompa Rp 600.000 dengan uang pribadi: muncul peringatan, staf mengisi alasan "rusak di hari libur", lalu Kepala Procurement memutuskan. Bila sumber dananya transfer, ditolak OPS-VAL-023.

| ID | Aturan |
|---|---|
| R-37.1 | Belanja Langsung **barang/material** di atas CFG-PU02 wajib lewat PO, kecuali yang sudah dibayar (R-37.8, BR-OPS-016). Yang tepat sama dengan batas belum dianggap melewati. Pengeluaran jenis biaya (reimburse, petty cash, recurring/kontrak) tidak dibatasi nominal; CFG-PU13 hanya estimasi (16 Des 2026, DOC-25 §5 B6, FR-PU-031). [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-37.2 | Foto nota wajib sebelum diajukan (BR-OPS-017, OPS-VAL-036). |
| R-37.3 | Penyetuju wajib memegang `direct_purchase.approve` dan bukan pembelanja (OPS-SOD-04, ACC-VAL-013). Penolakan wajib alasan (ACC-VAL-022). |
| R-37.4 | Jurnal dan buku stok dibentuk saat disetujui, bukan saat draft diajukan; voucher diposting otomatis tanpa approval FD-09 (BR-OPS-012). Draft yang ditolak tidak membentuk SLE maupun voucher. |
| R-37.5 | Sumber dana kas kecil mengkredit 1111 Kas kecil milik PT dokumen; sumber dana uang pribadi mengkredit 2160 Utang penggantian karyawan dengan karyawan sebagai rincian penagih. Sumber dana transfer: bank 1112.nn hanya dikredit oleh Payment Entry setelah Voucher Pengeluaran diotorisasi; saat disetujui yang dikredit 2110 Utang usaha (DOC-25 K96, **Perlu konfirmasi** Accounting). |
| R-37.6 | Utang 2160 dan 2110 dari Belanja Langsung hanya dilunasi lewat Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi (OPS-VAL-050). Payment Entry itu tidak disetujui ulang (DOC-25 K6) dan mengikuti aturan rekening FD-33 (R-33.5). Alokasi tidak boleh melebihi outstanding (OPS-VAL-038). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| R-37.7 | Header, gudang, dan barang tunduk pada aturan umum: OPS-VAL-014, 015, 028; barang STOCK menambah saldo kunci item + gudang + project. |
| R-37.8 | **Barang di atas batas yang sudah dibayar** (DOC-25 K85). Bila sumber dananya kas kecil atau uang pribadi, sistem menampilkan batas, nilai, dan selisihnya, lalu alasan wajib diisi (OPS-VAL-080). Dokumen tetap dapat diajukan dan penyetujunya tidak berubah. Sumber dana transfer berarti vendor belum dibayar, jadi tetap wajib PO (OPS-VAL-023; **Usulan**). Alasan untuk jenis biaya di atas CFG-PU13 memakai kolom yang sama (DR-OPS-064). |
| R-37.9 | **Laporan bulanan** (RPT-OPS-26, SCR-55) menampilkan belanja di atas batas per pembelanja dan per toko, dengan alasan dan penyetujunya. Beberapa nota orang yang sama, di toko dan tanggal yang sama, ikut ditandai bila jumlahnya melewati batas (**Usulan**). Penandaan ini tidak menahan dokumen. |
| R-37.10 | **Bagi ke unit** (DOC-25 K45, K94, K96). Baris biaya 1462–1464 di project properti punya tombol **Bagi ke unit** (`purchase_invoice.allocate_unit`, default `LOGISTICS_ADMIN`), apa pun sumber dananya, termasuk kas kecil. Yang dibagi nilai biaya baris itu ke unit atau Kawasan milik PT dan project penanggungnya. Boleh dilakukan setelah disetujui dan tidak membentuk jurnal. Yang belum dibagi hanya diperingatkan sebelum tutup buku. Tagihan jasa dari PO memakai tombol yang sama di SCR-38 (**Usulan**). |

**Validasi:** OPS-VAL-014, 015, 023, 028, 036–038, 045, 046, 070, 080, 088; ACC-VAL-013, ACC-VAL-022.

**Kriteria penerimaan (contoh):** Given staf X membuat Belanja Langsung Rp 300.000 dan juga memegang `direct_purchase.approve`, when X menyetujui, then ditolak ACC-VAL-013. Given Belanja Langsung sumber kas kecil disetujui, then voucher D 1150 / K 1111 POSTED tanpa melalui Approval Inbox (SCR-13).

---

## C. Anggaran Proyek (SCR-74)

_FD-48_

**Referensi:** FR-PU-030, FR-PU-032; BR-OPS-036, BR-OPS-042; DOC-20 §4.6B, DR-OPS-052; DOC-24 WFT-15; DOC-25 K21, K34, K47, K66, K72; DOC-11 SOP-38. **Disetujui pengguna** 29 Des 2026; nama kode permission dan kode validasi **Usulan**.

**Tujuan:** anggaran tiap proyek, nilai SPK, dan pemakaiannya terlihat di satu tempat, sehingga belanja yang melebihi RAB diketahui sejak diajukan.

**Layar dan aktor:** Finance (`FINANCE_OFFICER`) mengisi dari file Tim Proyek, dan DBO (`BU_APPROVER`) menyetujui RAB. PM proyek, Procurement, Accounting, dan Direktur Utama hanya melihat.

| Tab di SCR-74 | Field utama | Aksi | Kapan |
|---|---|---|---|
| RAB | Kategori pekerjaan, nilai, cluster (opsional); total di file asli, tanda termasuk PPN, file RAB asli, nomor versi, alasan revisi | **Simpan**, **Ajukan**, **Buat revisi**, **Kategori** | Wajib go-live |
| SPK dan belanja lama | Jenis (SPK atau belanja sebelum go-live), nomor SPK, kontraktor, kategori, nilai, tanggal, lampiran, riwayat perubahan | **Tambah**, **Ubah nilai** | Wajib go-live |
| Sisa | Per kategori: RAB, belanja lama, SPK, PO, tanpa PO, sisa | **Buka dokumen** | Menyusul (P1) |
| Kelebihan | Dokumen, kategori, sisa saat diajukan, nilai dokumen, kelebihan, alasan, pengisi | **Buka dokumen** | Menyusul (P1) |

**Alur RAB**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Finance memilih PT dan project. Delapan kategori sudah tampil; Finance mengetik nilainya, total di file asli, lalu melampirkan filenya. |
| 2 | Sistem menampilkan jumlah semua kategori di sebelah total file asli. Bila berbeda, selisihnya diperingatkan (OPS-VAL-072) dan RAB tetap dapat diajukan. |
| 3 | DBO membuka pengajuan dari Approval Inbox (SCR-13), lalu menyetujui atau menolak dengan alasan (WFT-15). |
| 4 | Setelah disetujui, RAB aktif dan tidak dapat diedit. Perubahan dimulai dari **Buat revisi**. |

**Contoh.** RAB struktur beton Rp 500.000.000. Belanja sebelum go-live Rp 120.000.000, SPK Rp 150.000.000, dan PO Rp 130.000.000. Sisanya Rp 100.000.000. Purchase Request Rp 140.000.000 tetap dapat diajukan, tetapi muncul peringatan lebih Rp 40.000.000 dan alasannya wajib dipilih.

| ID | Aturan |
|---|---|
| R-48.1 | Satu RAB aktif per PT per project (DR-OPS-052). RAB dibuat di project induk; dokumen di tahap, cluster, atau blok dihitung ke project induknya. |
| R-48.2 | Nilai RAB diketik per kategori dan selalu **sebelum PPN**, sama dengan nilai PO sebelum pajak. Bila file aslinya termasuk PPN, tandanya dinyalakan dan yang diketik tetap nilai sebelum PPN. |
| R-48.3 | Satu kategori boleh dirinci per cluster atau blok. Nilai kategori = jumlah semua barisnya. Impor file untuk rincian ini menyusul. |
| R-48.4 | **Buat revisi** menyalin versi aktif ke versi baru dan mewajibkan alasan. DBO melihat angka lama, angka baru, dan selisihnya; setelah tab Sisa ada, juga angka yang sudah terpakai. Versi lama tetap dapat dibuka. |
| R-48.5 | Satu SPK boleh dibagi ke beberapa kategori, satu baris per kategori. Lampiran SPK wajib (OPS-VAL-073); satu lampiran cukup untuk semua baris dengan PT dan nomor SPK yang sama. |
| R-48.6 | Nilai SPK berubah karena addendum atau salah ketik: pilih **Ubah nilai**, isi alasan (OPS-VAL-073), dan lampirkan addendumnya bila ada. Nilai lama, nilai baru, alasan, dan pengubahnya tampil di riwayat. Baris tidak dapat dihapus; baris yang salah diubah menjadi nol. Tidak perlu persetujuan, karena SPK-nya sudah disetujui di luar sistem (K66). |
| R-48.7 | SPK yang sudah berjalan saat go-live dicatat dua baris: yang sudah ditagih sebagai belanja sebelum go-live, dan sisanya sebagai nilai SPK (BR-OPS-042). |
| R-48.8 | Sisa dihitung menurut BR-OPS-036 saat layar dibuka dan tidak disimpan. Setiap angka dapat dibuka sampai ke dokumennya, sesuai hak akses. |
| R-48.9 | Alasan melebihi RAB: harga naik, volume bertambah, pekerjaan tambahan, RAB belum direvisi, atau lainnya. **Lainnya** wajib disertai catatan. |
| R-48.10 | Layar ini membutuhkan `budget.view` untuk PT dan project-nya (DOC-18 §3.2). Role penjualan tidak memilikinya. Pemohon tanpa hak itu hanya melihat sisa kategori yang ia pilih di dokumennya sendiri. |
| R-48.11 | **Pencatat nilai SPK dan pembuat tagihan** (DOC-25 K90). Bila orang yang mencatat atau terakhir mengubah nilai SPK juga mengajukan tagihan dengan nomor SPK itu, muncul OPS-VAL-088. Tagihannya tetap dapat diajukan, karena Finance di satu lokasi bisa hanya satu orang. Voucher Pengeluaran menampilkan tanda itu kepada Kepala Procurement, beserta nilai SPK, pengubah terakhir dan waktunya, total yang sudah ditagih, dan sisanya. Data ini diambil dari kolom audit dan AUDIT_EVENT, tanpa kolom baru. |
| R-48.12 | **SPK dengan harga bersih** (DOC-25 K92). Finance mencatat nilai SPK sebelum potongan PPh: nilai bersih ÷ (1 − tarif), dibulatkan ke rupiah terdekat, dan menulis nilai bersihnya di keterangan. Tagihannya memakai dasar yang sama. Contoh: bersih Rp 100.000.000 dengan tarif 4% dicatat Rp 104.166.667. **Usulan:** bila tarifnya berubah, nilai SPK diperbarui dengan alasan. **Perlu konfirmasi** tim pajak (TA-26). |

**Validasi:** OPS-VAL-054 di dokumen pembelian; OPS-VAL-072 (peringatan), OPS-VAL-073; ACC-VAL-003, ACC-VAL-013 (SOD-13), ACC-VAL-014. **Jurnal GL:** tidak ada.

**Kriteria penerimaan (contoh):** Given jumlah kategori Rp 1.450.000.000 dan total file asli Rp 1.500.000.000, when RAB diajukan, then muncul peringatan selisih Rp 50.000.000 dan RAB tetap terkirim ke DBO. Given nilai SPK Rp 150.000.000 sudah tersimpan, when diubah menjadi Rp 170.000.000 tanpa alasan, then ditolak OPS-VAL-073. Given staf sales membuka menu Purchasing, then Project Budget tidak tampil.

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." |
| OPS-VAL-007 | Gudang, rekening, dan akun di satu dokumen harus milik PT dokumen (padanan ACC-VAL-039) | — |
| OPS-VAL-014 | Barang/pihak/price list yang dibatasi ke PT tertentu tidak dapat dipakai PT lain | — |
| OPS-VAL-015 | Header wajib PT dan project; project ditugaskan ke PT pada tanggal dokumen (padanan ACC-VAL-033) | — |
| OPS-VAL-017 | Stok tidak cukup: qty keluar melebihi saldo kunci valuasi pada tanggal posting atau membuat saldo tanggal sesudahnya negatif (CFG-ST02) | — |
| OPS-VAL-019 | Qty terima melebihi sisa PO + CFG-PU04 | — |
| OPS-VAL-020 | Qty tagih melebihi qty diterima belum ditagih, atau rate di luar toleransi CFG-PU06 | — |
| OPS-VAL-023 | Pembelian barang/material (STOCK/FIXED_ASSET) > CFG-PU02 tanpa PO, termasuk Belanja Langsung dengan sumber dana transfer. Yang sudah dibayar memakai OPS-VAL-080 (DOC-25 K85) | — |
| OPS-VAL-024 | PO > CFG-PU02 tanpa MR disetujui (CFG-PU01) | — |
| OPS-VAL-025 | Dokumen pendahulu wajib tidak ada: SI barang stok tanpa DN (CFG-SL02), juga bila pelanggan sudah membayar; PI barang stok tanpa PR (CFG-PU03) kecuali PO bertermin CBD, DN tanpa SO (CFG-SL01) | — |
| OPS-VAL-026 | Dokumen tidak dapat dibatalkan karena ada dokumen turunan aktif | — |
| OPS-VAL-027 | Dokumen Submitted/Cancelled tidak dapat diubah; gunakan Cancel + Amend atau dokumen retur | — |
| OPS-VAL-028 | Gudang bukan node daun, nonaktif, atau project dokumen tidak diizinkan di gudang (MD-086) | — |
| OPS-VAL-030 | Batch/serial wajib kosong, tidak dikenal, sudah terpakai, atau kedaluwarsa (blokir bila CFG-ST06) | — |
| OPS-VAL-034 | Retur tanpa rujukan dokumen asal, atau qty retur melebihi qty asal − retur sebelumnya | — |
| OPS-VAL-035 | Pemasok `on_hold` untuk PO atau pembayaran | — |
| OPS-VAL-036 | Lampiran wajib tidak ada (foto bukti PR, foto faktur PI, foto nota belanja langsung) | — |
| OPS-VAL-037 | Posting GL ditolak Accounting; dokumen tetap Draft, kode ACC-VAL asal ditampilkan | — |
| OPS-VAL-038 | Alokasi Payment Entry melebihi outstanding faktur atau sisa uang muka | — |
| OPS-VAL-045 | **Peringatan, bukan blokir:** total pengeluaran non-PO melebihi estimasi CFG-PU13; alasan wajib diisi (16 Des 2026) | — |
| OPS-VAL-046 | Jenis biaya berbasis kontrak tanpa nomor kontrak, tanpa periode padahal jenisnya meminta periode, atau kontrak + periode yang sama sudah pernah dibayar (16 Des 2026). Selama Master Kontrak di luar go-live (DOC-25 K1), nomor kontrak dan periode berupa field teks dan cek ganda memakai kombinasi jenis biaya + nomor kontrak + periode. Jenis yang tidak meminta periode hanya dapat diajukan sekali per nomor kontrak (DOC-25 K94) | — |
| OPS-VAL-050 | Payment Entry membayar tagihan tanpa voucher yang sudah diotorisasi, atau melebihi sisa voucher (31 Des 2026, DOC-25 K96) | "Tagihan ini belum punya voucher yang diotorisasi." / "Nilai melebihi sisa voucher {sisa}." |
| OPS-VAL-054 | Baris Purchase Request, PO, atau tagihan tanpa PO di project properti tanpa kategori pekerjaan (28 Des 2026, DOC-25 K47). Nomor 049–053 dipakai Voucher Pengeluaran | — |
| OPS-VAL-070 | **Peringatan, alasan wajib:** total tagihan dengan nomor SPK yang sama melebihi nilai SPK yang dicatat Finance, atau nilai SPK-nya belum dicatat (29 Des 2026, DOC-25 K66) | "Total tagihan SPK {nomor} lebih {selisih} dari nilai SPK. Isi alasannya." / "Nilai SPK {nomor} belum dicatat." |
| OPS-VAL-072 | **Peringatan:** jumlah RAB berbeda dari total di file aslinya, file aslinya belum dilampirkan, atau nilai kategori lebih kecil dari yang sudah terpakai. Yang terakhir berlaku setelah tab Sisa ada (29 Des 2026, DOC-25 K72) | "Jumlah RAB {jumlah} berbeda dari total file {total}. Selisih {nilai}." / "File RAB asli belum dilampirkan." / "Nilai {kategori} lebih kecil dari yang sudah terpakai ({nilai})." |
| OPS-VAL-073 | Nilai SPK disimpan tanpa lampiran SPK, atau nilai yang sudah tersimpan diubah tanpa alasan (29 Des 2026, DOC-25 K72) | "Lampirkan SPK bertanda tangan." / "Isi alasan perubahan nilai SPK." |
| OPS-VAL-079 | Nomor faktur pemasok sudah ada atau mirip; bila bedanya hanya ada atau tidaknya tanda baca, berupa peringatan (31 Des 2026, DOC-25 K84) | "Faktur {nomor} dari {pemasok} sudah dicatat di {dokumen}." **Peringatan** bila bedanya hanya ada atau tidaknya tanda baca: "Mirip dengan faktur {nomor}. Pastikan bukan faktur yang sama." |
| OPS-VAL-080 | **Peringatan, bukan blokir:** Belanja Langsung barang/material di atas CFG-PU02 yang sudah dibayar dengan kas kecil atau uang pribadi; alasan wajib diisi (31 Des 2026, DOC-25 K85) | "Nilai {nilai} melewati batas wajib PO {batas}. Isi alasannya. Lain kali ajukan Purchase Request dulu." |
| OPS-VAL-088 | **Peringatan.** Pembuat tagihan kontraktor sama dengan pencatat atau pengubah terakhir nilai SPK-nya (31 Des 2026, DOC-25 K90) | "Pencatat nilai SPK sama dengan pembuat tagihan." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-PU-001a | FR-PU-001, P0 | Given Supervisor PT A1 mengajukan MR 10 botol pembersih untuk "Project A1 (GYM)", when disimpan, then status Draft dan nomor diambil dari seri MR PT A1 (`ON_SAVE`, QD-OPS-11) dengan pola CFG-PU05. |
| AC-PU-001b | FR-PU-001, P0 | Given MR tanpa project atau gudang tujuan, when disimpan, then ditolak (OPS-VAL-015/OPS-VAL-028). |
| AC-PU-002a | FR-PU-002, P0 | Given MR Rp 2.000.000 diajukan Manajer X (bukan DBO) yang juga memegang `material_request.approve`, when X menyetujui, then ditolak (ACC-VAL-013, OPS-SOD-01). |
| AC-PU-002c [⚠6](terbuka.md#3-pertentangan-antar-dokumen) | FR-PU-002, P0 | Given MR Rp 2.000.000 diajukan DBO yang memegang role penyetuju DBO pada project itu (OQ-FIN-34, 11 Des 2026), when MR di-submit, then langkah persetujuan DBO otomatis disetujui dan riwayat approval menandainya sebagai persetujuan otomatis; MR tetap menunggu langkah berikutnya sebelum siap dipesan. *(Hanya berlaku bila alur MR memuat langkah DBO. Sejak 15 Des 2026 alur MR hanya berisi langkah PM, sehingga MR dari DBO tetap menunggu PM.)* |
| AC-PU-002b [⚠6](terbuka.md#3-pertentangan-antar-dokumen) | FR-PU-002, P0 | Given PM project (`PROJECT_MANAGER`, pemegang `material_request.approve`) selain pengaju, when menyetujui MR berapa pun nilainya (FR-PU-002, 15 Des 2026), then status Pending (siap dipesan) dan keputusannya tercatat di modul workflow. |
| AC-PU-003a | FR-PU-003, P0 | Given 3 Supplier Quotation untuk MR yang sama, when pembanding dibuka, then harga dan lead time per item per pemasok tampil. |
| AC-PU-003b | FR-PU-003, P0 | Given pemenang dipilih, when dikonversi, then PO terbentuk merujuk SQ dan MR. |
| AC-PU-004a | FR-PU-004, P0 | Given PO PT A1 ke `SUP-00007` dengan Payment Terms TOP 30 hari, when di-submit, then PAYMENT_SCHEDULE jatuh tempo 30 hari setelah faktur; given Payment Terms ber-DP pada PO material, then ditolak (OPS-VAL-041, CFG-PU12). |
| AC-PU-004b | FR-PU-004, P0 | Given PO dibuat dari MR, then PT, project, dan gudang diwarisi dari MR dan qty MR yang dipesan diperbarui. |
| AC-PU-005a | FR-PU-005, P0 | Given PO Rp 3.000.000 tanpa MR dan CFG-PU01 = Ya, when submit, then ditolak (OPS-VAL-024). |
| AC-PU-005b | FR-PU-005, P0 | Given PI barang/material (STOCK atau FIXED_ASSET) Rp 800.000 tanpa PO (CFG-PU02 = Rp 500.000), when submit, then ditolak (OPS-VAL-023). Barang yang sudah dibayar staf mengikuti AC-PU-012b. Pengeluaran jenis biaya mengikuti AC-PU-012b dan US-PU-031. |
| AC-PU-006a | FR-PU-006, P0 | Given PO Rp 4.000.000 (di bawah CFG-PU10 = Rp 5.000.000), when SPV menyetujui, then PO Submitted (To Receive and Bill) tanpa persetujuan Kepala Procurement. |
| AC-PU-006c | FR-PU-006, P0 | Given PO Rp 8.000.000, atau tepat Rp 5.000.000, when SPV menyetujui, then status tetap Menunggu Persetujuan sampai Kepala Procurement (pengguna lain) menyetujui. |
| AC-PU-006d | FR-PU-006, P0 | Given PO Rp 60.000.000, when Kepala Procurement menyetujui, then PO Submitted tanpa persetujuan Dirut (15 Des 2026, DOC-26 M-05; CFG-PU07 hanya berlaku untuk SPK). |
| AC-PU-006b | FR-PU-006, P0 | Given pemasok `on_hold` untuk PO, when PO di-submit, then ditolak (OPS-VAL-035); given pembuat PO menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-02). |
| AC-PU-007a | FR-PU-007, P1 | Given PE DP Rp 900.000 terhadap SPK, when diposting setelah approval tipe voucher, then D 1161 / K 1112.nn. |
| AC-PU-007b | FR-PU-007, P1 | Given PI termin Rp 3.330.000 dari SPK itu, when DP dialokasikan, then GL D 2110 / K 1161 Rp 900.000. |
| AC-PU-008a | FR-PU-008, P0 | Given PO 100 PCS, when PR pertama 60 PCS dengan foto di-submit, then stok bertambah 60, GL D 1150 / K 2150 tanpa approval voucher, dan PO To Receive and Bill (60%). |
| AC-PU-008b | FR-PU-008, P0 | Given PR tanpa foto, when di-submit, then ditolak (OPS-VAL-036); given qty melebihi sisa PO + CFG-PU04, then ditolak (OPS-VAL-019). |
| AC-PU-009a | FR-PU-009, P0 | Given treadmill Rp 25.000.000 per unit, when diterima PT A1, then D 1210 / K 2155 Aset diterima belum ditagih, project A1. |
| AC-PU-009b | FR-PU-009, P0 | Given kursi Rp 350.000 di bawah ambang, when diterima, then D beban Item Default (mis. 5210) / K 2150. |
| AC-PU-010a | FR-PU-010, P0 | Given PR 60 PCS @ Rp 50.000 dan CFG-PU06 = 0%, when PI 60 PCS @ Rp 52.000, then ditolak (OPS-VAL-020); when sesuai, then GL D 2150 Rp 3.000.000, D 1140 / K 2110. |
| AC-PU-010c | FR-PU-010, P0 | Given PO bertermin CBD, when PI terbit dari PO sebelum PR, then diterima (qty PI ≤ sisa PO), PE melunasi utang (D 2110 / K bank), dan saat PR menyusul 2150 menjadi nol; given PO bertermin COD atau TOP yang barangnya belum datang, when PI dibuat tanpa PR, then ditolak (OPS-VAL-025) (DOC-26 M-06). |
| AC-PU-010b | FR-PU-010, P0 | Given penginput PI mencoba memverifikasinya, then ditolak (ACC-VAL-013, OPS-SOD-03); given foto faktur tidak ada, then ditolak (OPS-VAL-036). |
| AC-PU-010d | FR-PU-010, P0 | Given pekerjaan Rp 40.000.000 dengan potongan uang muka Rp 4.000.000 dan retensi Rp 2.000.000, when tagihan kontraktor disubmit, then D 1463 Rp 40.000.000 / K 1161 Rp 4.000.000, K 2165 Rp 2.000.000, K 2110 Rp 34.000.000 (DOC-25 K84). |
| AC-PU-010e | FR-PU-010, P0 | Given faktur `INV-01` sudah dicatat, when `inv 01` dari pemasok dan PT yang sama disimpan, then ditolak (OPS-VAL-079); when `INV01` disimpan, then muncul peringatan. |
| AC-PU-011a | FR-PU-011, P0 | Given jasa servis AC dengan PO dan CFG-PU08 = Tidak, when PI dibuat, then GL D 5210 / D 1140 / K 2110 dengan project dari PO. |
| AC-PU-011b | FR-PU-011, P0 | Given CFG-PU08 = Ya, when PI non-stok dari PO dibuat tanpa PR, then ditolak (OPS-VAL-025); given faktur termin SPK dengan Opname Progres yang disetujui, then diterima tanpa PR (FR-PU-011). |
| AC-PU-012a | FR-PU-012, P0 | Given staf PT A1 membeli sabun Rp 300.000 dengan uang pribadi, when disetujui pemegang `direct_purchase.approve` selain pembelanja, then stok `A1-UTAMA` bertambah, GL D 1150 / K 2160 Utang penggantian karyawan, dan muncul tagihan penggantian. |
| AC-PU-012b | FR-PU-012, P0 | Given sumber dana kas kecil, when disetujui, then K 1111 Kas kecil; given barang stok Rp 600.000 (> CFG-PU02) yang dibayar kas kecil atau uang pribadi, then muncul peringatan dan alasan wajib (OPS-VAL-080), dan dokumen dapat diajukan setelah alasan terisi (DOC-25 K85); given jenis biaya Rp 600.000 (> estimasi CFG-PU13), then tidak ditolak tetapi muncul peringatan dan alasan wajib (OPS-VAL-045); given pembelanja menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-04). |
| AC-PU-012c | FR-PU-012, P0 | Given barang stok Rp 600.000 dengan sumber dana transfer (vendor belum dibayar), when diajukan, then ditolak (OPS-VAL-023) dan pesannya mengarahkan ke Purchase Request. |
| AC-PU-012d | FR-PU-012, P0 | Given dua nota Rp 300.000 dari orang, toko, dan tanggal yang sama dengan batas Rp 500.000, when keduanya diajukan, then keduanya diterima dan muncul bertanda di RPT-OPS-26 (Usulan). |
| AC-PU-013a | FR-PU-013, P0 | Given PI Rp 3.330.000, when dibayar Rp 2.000.000, then status Partly Paid; when PE kedua Rp 1.330.000, then Paid. |
| AC-PU-013b | FR-PU-013, P0 | Given pemasok `on_hold` jenis pembayaran, when PE disubmit, then ditolak (OPS-VAL-035); PE tidak mengubah status rekonsiliasi bank (BR-OPS-029). |
| AC-PU-013c | FR-PU-013, P0 | Given pengeluaran tanpa PI terverifikasi (uang muka, refund; penggantian karyawan lewat Voucher Pengeluaran sejak DOC-25 K96), when belum diverifikasi Accounting, then tidak dapat disetujui atau diposting; given verifikator = pembuat PE, then ditolak (ACC-VAL-013, SOD-10) (12 Des 2026). |
| AC-PU-014a | FR-PU-014, P0 | Given PR asal 60 PCS @ Rp 50.000, when retur 5 PCS sebelum PI, then D 2150 / K 1150 Rp 250.000 dan sisa yang dapat ditagih 55 PCS. |
| AC-PU-014b | FR-PU-014, P0 | Given PI asal sudah ada, when debit note dibuat, then D 2110 / K 2150 / K 1140 merujuk PI asal; given qty retur melebihi qty diterima, then ditolak (OPS-VAL-034). |
| AC-PU-015a [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) | FR-PU-015, P1 | Given PO 100 PCS, diterima 60, when Close dengan alasan, then status Closed dan 40 PCS tidak muncul di laporan PO outstanding. |
| AC-PU-015b | FR-PU-015, P1 | Given Close tanpa alasan, when disimpan, then ditolak. |
| AC-PU-020a | FR-PU-020, P0 | Given PR `001/7/PR/GKJ/2026` menjadi 2 PO, then nomor PO `001/7/PO/GKJ/2026-1` dan `-2`. |
| AC-PU-020b | FR-PU-020, P0 | Given nomor sudah dipakai, when pengguna mencoba mengubah nomor manual, then ditolak (seri per PT, DOC-25 B3). |
| AC-PU-020c | FR-PU-020, P0 | Given PO dibuat tanpa Purchase Request di cabang GKJ, when disimpan, then nomornya `L001/7/PO/GKJ/2026` dari urutan sendiri dan tidak bertabrakan dengan `001/7/PO/GKJ/2026-1` (**Usulan**, DOC-25 K90). |
| AC-PU-020d | FR-PU-020, P0 | Given cabang ABC sudah memakai `002/6/PR/ABC/2027` pada bulan Juni, when Purchase Request berikutnya diajukan pada bulan Juli, then nomornya `003/7/PR/ABC/2027`. Given tahun buku 2028 dimulai, then urutannya kembali ke `001` (DOC-25 K98). |
| AC-PU-030a | FR-PU-030, P1 | Given sisa RAB kategori Rp 5.000.000 dan PO Rp 7.000.000, when PO diajukan, then muncul peringatan melebihi RAB dan alasan wajib diisi; setelah terisi, PO dapat diajukan (DOC-25 TA-12, K34). |
| AC-PU-030b | FR-PU-030, P1 | Level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka RAB dari tim proyek, diketik Finance (K72). Diputuskan 17 Des 2026 (DOC-25 K21); penyimpanannya di US-PU-032. |
| AC-PU-030c | FR-PU-030, P1 | Given PO melebihi sisa RAB, when diajukan tanpa alasan, then sistem meminta alasan dan PO belum terkirim; penyetuju melihat angka kelebihan dan alasannya (DOC-25 K34). |
| AC-PU-030d | FR-PU-030, P1 | Given alasan yang dipilih "Lainnya", when catatannya kosong, then PO belum terkirim sampai catatan diisi (DOC-25 K72). |
| AC-PU-032a | P1, bersama FR-PU-030 | Given RAB Struktur beton Rp 500.000.000, pemakaian sebelum go-live Rp 120.000.000, SPK Rp 150.000.000, dan PO Rp 130.000.000, when sisa RAB dibuka, then terbaca Rp 100.000.000. |
| AC-PU-032b | P1, bersama FR-PU-030 | Given SPK itu sudah dihitung penuh, when tagihan termin Rp 60.000.000 dengan nomor SPK yang sama disetujui, then sisa RAB tidak berubah. |
| AC-PU-032c | FR-PU-032, P0 usulan | Given project properti, when Purchase Request diajukan tanpa kategori pekerjaan, then ditolak OPS-VAL-054. |
| AC-PU-032d | FR-PU-032, P0 usulan | Given jumlah kategori Rp 1.450.000.000 dan total file asli Rp 1.500.000.000, when RAB diajukan, then muncul peringatan OPS-VAL-072 dengan selisih Rp 50.000.000 dan RAB tetap terkirim ke DBO (DOC-25 K72). |
| AC-PU-032e | FR-PU-032, P0 usulan | Given dua PT bekerja di project yang sama, when RAB masing-masing disetujui, then keduanya aktif, dan belanja PT pertama tidak mengurangi RAB PT kedua. |
| AC-PU-032f | FR-PU-032, P0 usulan | Given SPK Rp 150.000.000, when disimpan tanpa lampiran SPK, atau nilainya diubah tanpa alasan, then ditolak OPS-VAL-073. Setelah alasan diisi, nilai lama dan baru tampil di riwayat. |
| AC-PU-032g | FR-PU-032, P0 usulan | Given pengguna hanya memegang role penjualan, when membuka alamat layar anggaran langsung, then ditolak ACC-VAL-014. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-OPS-001 | **Satu dokumen satu PT** (D-OPS-08). Dokumen turunan (DN dari SO, PR dari PO, SI dari DN, dst.) wajib ber-PT sama dengan dokumen asal. |
| BR-OPS-002 | Project di header wajib dan ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Dokumen turunan mewarisi project dokumen asal; penggantian project hanya bila parameter mengizinkan dan jurnal tetap seimbang per project (FD-33 R-33.1). |
| BR-OPS-008 | Qty terima ≤ qty PO − diterima + toleransi CFG-PU04; qty kirim ≤ qty SO − dikirim + toleransi CFG-SL06. |
| BR-OPS-009 | Qty tagih PI barang STOCK ≤ qty diterima − ditagih; rate PI dalam toleransi CFG-PU06 terhadap PO/PR. |
| BR-OPS-012 | **Ditetapkan (7 Des 2026):** dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09 (persetujuan sudah terjadi di dokumen); Payment Entry tetap mengikuti aturan approval tipe voucher. |
| BR-OPS-014 | Arah penerimaan per `item_kind`: STOCK → D 1150 / K 2150; FIXED_ASSET ≥ CFG-ST04 per unit → D 1210 / K 2155; FIXED_ASSET < CFG-ST04 dan NON_STOCK → akun beban Item Default (dengan K 2150 bila CFG-PU08 = Ya). |
| BR-OPS-015 | PR mengkredit 2150 (stok/non-stok) atau 2155 (aset tetap); PI barang yang sudah diterima mendebit akun penampung yang sama (D-OPS-06). Saldo 2150/2155 per PO = nilai diterima belum ditagih. |
| BR-OPS-016 | Pembelian barang/material (STOCK/FIXED_ASSET) > CFG-PU02 wajib PO; PO > CFG-PU02 wajib MR bila CFG-PU01 = Ya; belanja langsung barang/material di atas CFG-PU02 hanya untuk yang sudah dibayar dengan kas kecil atau uang pribadi, dengan alasan wajib (31 Des 2026, DOC-25 K85). Pengeluaran non-PO jenis biaya (reimburse, petty cash, recurring/kontrak) tidak dibatasi nominal (16 Des 2026, DOC-25 §5 B6). |
| BR-OPS-017 | Foto bukti wajib untuk PR, PI (faktur), dan belanja langsung (nota) — praktik GFC. |
| BR-OPS-020 | Opname dan penyesuaian membukukan selisih ke 5230 (atau akun dari STOCK_ADJUSTMENT_REASON). |
| BR-OPS-023 | Retur merujuk dokumen asal; qty retur ≤ qty asal − retur sebelumnya; nilai retur memakai rate dokumen asal. |
| BR-OPS-024 | Uang muka pelanggan ke 2123, uang muka kontraktor (SPK) ke 1161; keduanya dialokasikan ke faktur, bukan dihapus. Urutan bayar dan barang. **Pembelian (15 Des 2026):** hanya termin CBD yang dibayar sebelum barang dikirim; COD dan TOP menunggu barang datang; PO material tidak memakai DP. **Penjualan (17 Des 2026, DOC-25 K22):** barang boleh dikirim sebelum maupun sesudah pembayaran. Uang yang diterima sebelum barang dikirim, sebagian atau penuh, adalah uang muka; faktur terbit setelah barang dikirim. Pembayaran setelah faktur terbit (dan pembayaran CBD ke vendor) dicatat langsung ke piutang 1120 atau utang 2110. |
| BR-OPS-025 | Pemasok `on_hold` tidak dapat menerima PO dan/atau pembayaran sesuai `hold_type`. |
| BR-OPS-029 | Payment Entry tidak mengubah status rekonsiliasi bank (FD-33 R-33.4). |
| BR-OPS-036 | Sisa RAB per PT per project per kategori = RAB versi aktif − pemakaian manual − PO yang disetujui − pengeluaran tanpa PO (28 Des 2026, DOC-25 K47). PO yang batal atau ditutup dihitung sebesar yang sudah diterima. Tagihan dengan nomor SPK yang sudah ada di pemakaian manual tidak dihitung lagi. Pemakaian barang dari gudang tidak mengurangi sisa. Purchase Request dicek, tetapi tidak mengurangi sisa. Dokumen di sub-project (tahap, cluster) dihitung ke project induknya. Semua angka sebelum PPN (29 Des 2026, DOC-25 K72). Biaya yang dipindah lewat Voucher Pengeluaran mengurangi sisa project tujuan dan dikembalikan ke project asal, sejak voucher diotorisasi (31 Des 2026, DOC-25 K94). Bila sisa project tujuan terlampaui, alasannya dicatat dari voucher. |
| BR-OPS-042 | Selama SPK belum dibuat di sistem, tagihan kontraktor memakai jenis biaya kontraktor dengan nomor SPK (FR-PU-031). Σ tagihan dengan PT dan nomor SPK yang sama dibandingkan dengan nilai SPK di pemakaian manual RAB. Yang dijumlahkan nilai sebelum PPN sebesar yang diminta dibayar, termasuk DP dan retensi; tagihan batal dan tagihan bertanda saldo awal tidak dihitung. Addendum memperbarui nilai SPK. SPK yang sudah berjalan saat go-live dicatat sebagai belanja sebelum go-live (yang sudah ditagih) dan nilai SPK (sisanya) (29 Des 2026, DOC-25 K66, **Usulan** rinciannya). Nilai SPK dan perubahannya dicatat di SCR-74 dengan lampiran dan alasan (DOC-25 K72). Pencatat atau pengubah terakhir nilai SPK sebaiknya bukan pembuat tagihannya; bila sama, sistem memperingatkan (OPS-VAL-088). Kepala Procurement mencocokkan nomor, nilai, progres, dan rekening tujuan dengan SPK di kertas (DOC-25 K90). SPK dengan harga bersih dicatat dengan nilai **sebelum potongan PPh**, sama dengan dasar tagihannya, supaya OPS-VAL-070 tidak muncul keliru (DOC-25 K92). |
| BR-OPS-043 | Purchase Invoice mengikuti jurnal Purchase Receipt-nya, bukan nilai pengaturan saat faktur dibuat. **Contoh:** servis AC Rp 2.000.000 diterima saat akrual menyala (D 5210 / K 2150). Akrual lalu dimatikan. Fakturnya tetap D 2150, sehingga beban tidak tercatat dua kali (30 Des 2026, DOC-25 K74). |
| BR-OPS-049 | Satu faktur pemasok hanya dicatat sekali per PT. Nomor yang hanya berbeda huruf besar, spasi, atau jenis tanda baca dianggap sama (31 Des 2026, DOC-25 K84; cara membandingkannya **Usulan**). |
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. [⚠6](terbuka.md#3-pertentangan-antar-dokumen) |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama; aktif bila CFG-PU09 = Tidak. |
| SOD-13 | Pengaju pembatalan unit, addendum (termasuk ganti nama dan pindah unit sebelum PPJB, K86), RAB, dan biaya awal unit tidak dapat menyetujui pengajuannya. Pengecualian DBO di SOD-01 **tidak berlaku** (28 Des 2026; untuk addendum dan RAB **Usulan**). |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-PU01 | Material Request wajib sebelum Purchase Order | Ya, untuk PO di atas CFG-PU02 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-PU02 | Batas nilai wajib PO untuk pembelian **barang/material** (item STOCK dan FIXED_ASSET). Bukan lagi ambang persetujuan MR: semua MR disetujui PM (15 Des 2026) | Wadah parameter, nilai diatur Finance; Rp 500.000 (warisan GFC) sebagai acuan awal. **Diubah 16 Des 2026 (DOC-25 §5 B6):** tidak lagi menjadi batas atas pengeluaran non-PO; batas itu dipindah ke CFG-PU13 yang tidak memblokir. **Diubah 31 Des 2026 (DOC-25 K85):** barang di atas batas yang sudah dibayar dengan kas kecil atau uang pribadi diperingatkan dan wajib diberi alasan; tagihan vendor yang belum dibayar tetap ditolak [⚠6](terbuka.md#3-pertentangan-antar-dokumen) [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CFG-PU03 | Purchase Receipt wajib sebelum Purchase Invoice barang stok | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; kecuali belanja langsung dan PO bertermin CBD, yang dibayar sebelum barang dikirim (PI boleh terbit sebelum PR; DOC-26 M-06, 15 Des 2026) |
| CFG-PU04 | Toleransi lebih terima terhadap PO | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-PU05 | Penomoran MR, PO, dan PR | **Diubah 15 Des 2026 (DOC-26 M-02, FR-PU-020):** Purchase Request `{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}`; PO mengikuti nomor Purchase Request dengan kode `PO` (+ akhiran urut sejak PO pertama), pola `{SOURCE}-{SPLIT}`; contoh `001/7/PO/ABC/2026-1`, diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. PO tanpa Purchase Request: `L{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}`, misalnya `L001/7/PO/ABC/2026` (DOC-25 K90). **Urutannya per PT dan cabang, mulai ulang tiap tahun buku** (K98): `reset_policy = FISCAL_YEAR`. Purchase Receipt `PR/{FY}/{#####}` ON_POST tetap (QD-OPS-11) |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) |
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Dirut Grup setelah Kepala Procurement dan Manager Finance; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033). Diubah di SCR-59 (DOC-25 K73) |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) |
| CFG-PU09 | Pembuat PO boleh men-submit PR untuk PO yang sama | Ya (OPS-SOD-08 nonaktif) — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-PU10 | Ambang persetujuan PO tingkat Kepala Procurement | **Rp 5.000.000 — Ditetapkan 11 Des 2026, ditegaskan 15 Des 2026**: PO di bawah ambang selesai di SPV Procurement; PO ≥ ambang dilanjutkan ke Kepala Procurement; ini tingkat tertinggi PO material. Diubah di SCR-59 (DOC-25 K73) |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | **3 — Ditetapkan 15 Des 2026** (DOC-26 M-03). Pengecualian: material alam dari warga (DOC-26 M-14). Alasan lain dipilih dari daftar yang dapat ditambah user dan disetujui Kepala Procurement (DOC-25 K15) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CFG-PU12 | Termin PO material yang diizinkan | **CBD, COD, TOP (n hari); tanpa DP — Ditetapkan 15 Des 2026** (DOC-26 M-06) |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CFG-ST04 | Batas kapitalisasi barang FIXED_ASSET per unit | **Rp 500.000 — Ditetapkan (7 Des 2026, penerapan usulan)**, mengikuti praktik GFC; boleh diubah klien. ≥ batas: D 1210 / K 2155; < batas: beban |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-36, FD-37, FD-48 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Keputusan 15–16 Des 2026 | [DOC-26](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §2, §5, §6; [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 |
| Keputusan 26–31 Des 2026 | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 K34, K47, K50, K66, K72, K84, K85, K87, K90, K92, K98 |
| Alur persetujuan | [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) WFT-02, WFT-03, WFT-05, WFT-15 |
| Alur bergambar | [Kartu P2P](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/alur-proses/Kartu-Alur-P2P-MR-to-Accounting.html); [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §5.3, §5.4, §5.5 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
