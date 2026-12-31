# Pembelian (M14): alur

Modul ini mengurus barang sejak diminta cabang sampai diterima di lokasi: permintaan, penawaran, pesanan, dan penerimaan. Tujuannya supaya setiap barang punya persetujuan, bukti datang, dan faktur yang cocok. Belanja kecil tanpa pesanan juga dicatat di sini, dengan foto nota. Anggaran tiap proyek (RAB) disimpan di modul ini, supaya belanja bisa dibandingkan dengan rencananya.

| | |
|---|---|
| Dipakai oleh | Pemohon di cabang, PM project, Staf dan SPV Procurement, Kepala Procurement, QC, Admin Logistik, Staf Gudang, serta Accounting untuk faktur. Untuk RAB: Tim Proyek, Finance, dan DBO |
| Kapan | Setiap cabang butuh barang, setiap barang datang, setiap ada belanja kecil, dan setiap RAB atau nilai SPK dibuat atau berubah |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Pemohon<br/>Ajukan Purchase Request"] --> B{"PM project<br/>setuju?"}
    B -->|Tidak| A
    B -->|Ya| C["Staf Procurement<br/>Minimal 3 penawaran bila vendor baru,<br/>lalu buat PO per vendor"]
    C --> D["SPV Procurement<br/>Setujui PO"]
    D -->|"Mulai Rp 5 juta"| E["Kepala Procurement<br/>Setujui PO"]
    D -->|"Di bawah Rp 5 juta"| F["Vendor mengirim<br/>dengan Surat Jalan"]
    E --> F
    F --> G["QC, Admin Logistik, atau Staf Gudang<br/>Catat penerimaan dan foto barang"]
    G --> H["Accounting<br/>Cocokkan pesanan, penerimaan, dan faktur"]
    H --> I["Finance membayar<br/>(modul lain)"]
```

Untuk termin CBD, faktur dan pembayaran terjadi lebih dulu, lalu barang dikirim dan penerimaannya dicatat. Dirut Grup tidak menyetujui PO sejak 15 Des 2026.

Langkah di bawah disalin dari SOP. Di sana PR berarti catatan penerimaan barang (Purchase Receipt), bukan permintaan pembelian. Rancangan yang masih menunggu konfirmasi ditandai di langkahnya. Lihat [keputusan.md](keputusan.md#perlu-dijawab).

Belanja langsung yang sudah telanjur dibayar tidak ditolak walau di atas batas PO (31 Des 2026):

```mermaid
flowchart TD
    A["Staf<br/>Catat belanja barang dan foto nota"] --> B{"Di atas batas<br/>wajib PO?"}
    B -->|Tidak| F["Kepala Procurement<br/>Mengetahui"]
    B -->|Ya| C{"Sudah dibayar kas kecil<br/>atau uang pribadi?"}
    C -->|"Belum, vendor akan ditransfer"| D["Ditolak<br/>Ajukan Purchase Request dan PO"]
    C -->|Sudah| E["Peringatan<br/>Staf wajib mengisi alasan"]
    E --> F
    F --> G["Stok bertambah,<br/>penggantian diproses"]
```

Anggaran proyek (RAB), di project properti:

```mermaid
flowchart TD
    A["Tim Proyek<br/>Jumlahkan RAB ke kategori pekerjaan"] --> B["Finance<br/>Isi nilainya di Anggaran Proyek"]
    B --> C{"DBO<br/>setuju?"}
    C -->|Tidak| B
    C -->|Ya| D["RAB aktif"]
    D --> E["Pemohon memilih kategori<br/>di tiap baris permintaan"]
    E --> F["Yang melebihi sisa RAB diperingatkan<br/>dan wajib diberi alasan (menyusul)"]
    D --> G["Berubah: buat revisi<br/>dengan alasan"]
    G --> C
```

## Pembelian

_SOP-29_

| Item | Isi |
|---|---|
| Tujuan | Mengadakan barang/jasa di atas batas CFG-PU02 lewat permintaan, persetujuan, pesanan, penerimaan, faktur, dan pembayaran yang terkendali. |
| Pelaksana | Pemohon (`material_request.create`); PM (`PROJECT_MANAGER`, persetujuan Purchase Request); `PURCHASE_USER` (sourcing, PO); `PURCHASE_SUPERVISOR` dan Kepala Procurement (`PURCHASE_MANAGER`) (persetujuan PO); QC/Admin Logistik (Material On-Site); `ACCOUNTANT` (input dan verifikasi Purchase Invoice, verifikasi Voucher Pengeluaran); `APPROVER` (otorisasi Voucher Pengeluaran); `FINANCE_OFFICER` (Payment Entry). Jasa/kontraktor memakai SPK (DOC-18 §5.3A; SOP SPK **belum disusun**) |
| Frekuensi/pemicu | Setiap kebutuhan di atas CFG-PU02 (default Rp 500.000); MR otomatis dari pesan ulang (P1). |
| Prasyarat | Supplier aktif dan tidak on hold; Item dan Buying Price List tersedia; project ditugaskan ke PT; gudang tujuan milik PT. |
| Menu | Purchasing → Material Request (SCR-49), Purchase Order (SCR-50), Purchase Receipt (SCR-51); Accounting → Purchase Invoice (SCR-38), Payment Entry (SCR-39) |

**Langkah**

*A. Material Request*

1. Pemohon (mis. Supervisor PT A1): **Purchasing → Material Request → Baru**. Isi project ("Project A1 (GYM)"), gudang tujuan (`A1-UTAMA`), tanggal dibutuhkan, alasan, barang, qty, dan perkiraan harga (terisi otomatis dari harga beli terakhir, dapat diubah, tidak wajib; DOC-25 K15); lampirkan bukti bila ada. Submit. Di project properti pilih juga **kategori pekerjaan** tiap baris; barang untuk beberapa kategori dipecah menjadi beberapa baris (DOC-25 K47).
2. Purchase Request masuk **Menunggu Persetujuan**. PM project (bukan pengaju) menyetujui atau menolak dengan alasan di Approval Inbox (diubah 15 Des 2026). Purchase Request departemen HO disetujui SPV, lalu Manager departemen (17 Des 2026, DOC-25 K7).

*B. Purchase Order*

3. Purchasing: bila vendor belum terdaftar, kumpulkan minimal 3 penawaran (Supplier Quotation, CFG-PU11), kecuali material alam dari warga atau alasan pengecualian yang disetujui Kepala Procurement (DOC-25 K15). Dari Purchase Request klik **Buat Purchase Order**, satu PO per vendor. Nomor PO mengikuti nomor Purchase Request (`001/7/PO/ABC/2026-1`, lalu `-2`). PO tanpa Purchase Request memakai urutan sendiri (`L001/7/PO/ABC/2026`, **Usulan**, DOC-25 K90). Pilih Payment Terms **CBD, COD, atau TOP** (tanpa DP, CFG-PU12) dan tanggal terima.
4. Ajukan. SPV Procurement menyetujui; PO di bawah CFG-PU10 (Rp 5.000.000) selesai di SPV. PO ≥ Rp 5.000.000 dilanjutkan ke Kepala Procurement. Tidak ada tingkat Dirut untuk PO (15 Des 2026). Satu orang tidak menyetujui dua tingkat (OPS-SOD-02).
5. Kirim PO ke vendor; perbarui status kirim **Di Vendor → Delivery** (nomor Surat Jalan).

*C. Purchase Receipt*

6. QC, Admin Logistik, Staf Gudang, atau staf procurement cabang: saat barang datang, dari PO klik **Buat Purchase Receipt** (Material On-Site). Isi qty yang benar-benar diterima (boleh bertahap), batch bila perlu, dan **unggah foto ber-watermark**. Isi **rencana** unit/blok bila sudah diketahui; pembagian yang dihitung dilakukan saat bahan dipakai (SOP-31 langkah 3a). Submit.
7. Sistem memposting: barang stok D 1150 / K 2150; barang aset dengan nilai per unit ≥ CFG-ST04 (Rp 500.000) D 1210 / K 2155; barang non-stok dan aset di bawah ambang D beban / K 2150 (CFG-PU08).

*D. Purchase Invoice (Accounting) dan pembayaran (Finance)*

8. Accountant penginput: dari PR (atau dari PO untuk jasa bila CFG-PU08 = Tidak) klik **Buat Purchase Invoice**, isi nomor dan tanggal faktur pemasok, isi nomor dan tanggal **faktur pajak** bila ada, **unggah foto faktur**, simpan. PPN terisi dari tarif pada tanggal faktur pajak. Bila berbeda, pakai angka di faktur vendor. Status **Menunggu Verifikasi**.
9. Accountant pemeriksa (bukan penginput): cocokkan PO, PR, dan faktur (qty ≤ diterima belum ditagih; harga dalam toleransi CFG-PU06), lalu klik **Verifikasi dan Submit**. Jurnal D 2150 atau 2155, D 1140 / K 2110. Bila PT belum PKP atau faktur pajaknya tidak ada, PPN menjadi biaya barang atau beban, bukan 1140 (DOC-25 K75). Uang muka hanya ada pada SPK dan dialokasikan saat PI termin: D 2110 / K 1161 (kode usulan).
10. Finance membayar sesuai jadwal (boleh bertahap) lewat Payment Entry dari rekening PT pembayar. Untuk PO bertermin **CBD**, pembayaran dilakukan sebelum barang dikirim: Accountant membuat PI dari PO tanpa menunggu PR, Finance membayar, dan PR dibuat saat barang datang (2150 menjadi nol). COD dan TOP menunggu PR. Sebelum Payment Entry, tagihan dibuatkan **Voucher Pengeluaran** (diketahui Kepala Procurement, diverifikasi Accounting, diotorisasi Finance; SOP-41), dan Payment Entry dibuat dari voucher itu. Material tidak memakai DP (CFG-PU12); DP hanya untuk termin SPK; ajukan approval (SOP-06) dan posting. Rekonsiliasi oleh Treasury Grup. Siklus harian dan verifikasi pengeluaran: SOP-34 (draft).

*E. Retur dan penutupan*

11. Barang dikembalikan ke pemasok: dari PR asal klik **Buat Retur** (D 2150 / K 1150 pada rate asal); bila sudah difaktur, buat Debit Note dari PI asal.
12. Sisa PO yang tidak akan diterima: **Close** dengan alasan.

| Item | Isi |
|---|---|
| Kontrol | PO > CFG-PU02 wajib MR disetujui (CFG-PU01, OPS-VAL-024); pemasok on hold diblokir (OPS-VAL-035); qty terima ≤ sisa PO + CFG-PU04 (OPS-VAL-019); foto bukti PR dan foto faktur PI wajib (OPS-VAL-036); PR wajib sebelum PI barang stok (CFG-PU03, OPS-VAL-025), kecuali PO bertermin CBD; pencocokan tiga arah (OPS-VAL-020). Pemisahan tugas: pengaju ≠ penyetuju MR (OPS-SOD-01), pembuat ≠ penyetuju PO (OPS-SOD-02), penginput ≠ pemeriksa PI (OPS-SOD-03); OPS-SOD-08 berlaku hanya bila CFG-PU09 = Tidak. Saldo 2150/2155 dipantau di laporan diterima belum ditagih (RPT-OPS-08). |
| Hasil | Barang diterima dan tercatat, utang diakui setelah verifikasi, pembayaran tercatat per project. |
| Referensi | FD-36, FD-41, FD-33; SCR-49–SCR-51, SCR-38, SCR-39; FR-PU-001–FR-PU-011, FR-PU-013–FR-PU-020, FR-PU-028–030; BR-OPS-014–BR-OPS-017, BR-OPS-031–033; CFG-PU01–PU12, CFG-ST04; D-OPS-06; Process Flow §6C.3; DOC-26 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-024 | PO di atas batas tanpa MR disetujui. Buat MR dan minta persetujuan dulu. |
| OPS-VAL-019 | Qty terima melebihi sisa PO. Terima sesuai PO; kelebihan dikembalikan atau dibuat PO tambahan. |
| OPS-VAL-020 | Qty atau harga faktur tidak cocok. Kembalikan ke penginput atau minta koreksi faktur pemasok. |
| OPS-VAL-079 | Faktur dengan nomor yang sama atau mirip sudah dicatat. Buka faktur yang disebut dan pastikan bukan faktur yang sama. |
| OPS-VAL-036 | Foto bukti atau faktur belum diunggah. |
| ACC-VAL-013 | Anda pengaju/pembuat/penginput dokumen tersebut. Serahkan ke penyetuju atau pemeriksa lain. |

## Belanja langsung

_SOP-30_

| Item | Isi |
|---|---|
| Tujuan | Mencatat pengeluaran non-PO (pembelian kecil barang, atau barang di atas batas yang sudah telanjur dibayar, reimburse, petty cash, dan pembayaran recurring/kontrak seperti sewa) yang dibayar dari kas kecil, transfer, atau uang pribadi staf, lengkap dengan bukti, disetujui menurut jenisnya (barang: Kepala Procurement; biaya: SPV lalu DBO, atau SPV lalu Manager departemen untuk HO), dan diganti lewat Voucher Pengeluaran. |
| Pelaksana | Staf pembelanja (`direct_purchase.create`); Kepala Procurement (`direct_purchase.approve`, mengetahui belanja barang); SPV pengaju, lalu DBO sesuai BU/project atau Manager departemen untuk HO (jenis biaya, DOC-24 WFT-05); Finance termasuk Finance cabang (`FINANCE_OFFICER`, membuat Voucher Pengeluaran); `ACCOUNTANT` (verifikasi Voucher Pengeluaran); `APPROVER` (otorisasi); `FINANCE_OFFICER` (Payment Entry) |
| Frekuensi/pemicu | Setiap belanja kecil. |
| Prasyarat | Nota/kuitansi tersedia; Item tersedia (barang stok atau jasa/beban); gudang dan project milik PT. |
| Menu | Purchasing → Direct Purchase (SCR-52); Accounting → Disbursement Voucher (SCR-66) dan Payment Entry (SCR-39) |

**Langkah**

1. Pilih Company, buka **Belanja Langsung → Baru**.
2. Isi project, gudang (untuk barang stok, mis. `A1-UTAMA`), pemasok, barang, qty, harga, dan PPN bila ada faktur pajak.
3. Pilih **Sumber dana**: Kas kecil, Transfer (dibayar Finance lewat Voucher Pengeluaran dan Payment Entry), atau Uang pribadi (isi karyawan penerima penggantian).
4. Unggah **foto nota**, lalu klik **Ajukan**. Bila barangnya di atas batas wajib PO dan sudah dibayar dengan kas kecil atau uang pribadi, sistem memperingatkan. Isi **alasannya**, misalnya "pompa rusak di hari libur", lalu ajukan lagi (DOC-25 K85). Bila sumber dananya Transfer, ajukan Purchase Request dulu (SOP-29).
5. Penyetuju (bukan pembelanja) memeriksa nota dan nilai, lalu **Ketahui/Setujui** atau **Kembalikan** dengan alasan: barang → Kepala Procurement; jenis biaya → SPV pengaju, lalu DBO sesuai BU/project, atau Manager departemen untuk HO. Untuk barang bertanda **di atas batas PO**, Kepala Procurement membaca alasannya dulu.
6. Setelah disetujui, stok bertambah dan sistem memposting D 1150 atau beban, D 1140 bila PT sudah PKP dan ada faktur pajak / K **1111 Kas kecil**, K **2160 Utang penggantian karyawan**, atau K **2110 Utang usaha** untuk transfer (menunggu Accounting). Untuk biaya upah, kontraktor, dan alat di project properti, Admin Logistik memilih **Bagi ke unit** pada barisnya, termasuk yang dibayar dari kas kecil (DOC-25 K96). Contoh: sabun Rp 300.000 dengan uang pribadi di PT A1 → D 1150 / K 2160.
7. Penggantian uang pribadi atau isi ulang kas kecil: Finance (`FINANCE_OFFICER`, termasuk Finance cabang) membuat **Voucher Pengeluaran** (diverifikasi Accounting, diotorisasi `APPROVER`; tanpa langkah Kepala Procurement untuk sumber non-PO, DOC-24 WFT-08; caranya di SOP-41), lalu Finance membuat Payment Entry (D 2160 / K 1112.nn).
8. **Tagihan kontraktor, selama SPK belum dibuat di sistem** (DOC-25 K66, menunggu konfirmasi PM, Finance, dan Procurement):
   - Saat SPK ditandatangani, Finance mencatat nomor, nilai, dan kategori pekerjaannya di **Anggaran Proyek** (SCR-74, SOP-38). Bila ada addendum, nilainya diperbarui dengan alasan.
   - Untuk setiap termin, pilih jenis biaya kontraktor, lalu isi nomor SPK dan periode opnamenya. Lampirkan SPK bertanda tangan, invoice, dan opname progres yang ditandatangani QC dan PM. Tagihan DP tidak perlu opname.
   - **Tagihan pertama setelah 1 April** (DOC-25 K81): bila kontraknya masih punya saldo 2156, pecah tagihannya menjadi dua baris. Baris pertama memakai jenis biaya "Pekerjaan sebelum go-live", paling banyak sebesar saldonya dan tanpa rincian unit. Sisanya memakai jenis biaya kontraktor seperti biasa.
   - **Potongan uang muka dan retensi** (DOC-25 K84, menunggu Accounting): catat nilai pekerjaan penuh, lalu tambahkan baris potongan bernilai minus untuk uang muka (1161) dan retensi (2165). Contoh: pekerjaan Rp 40 juta, potongan Rp 4 juta dan Rp 2 juta, utang Rp 34 juta. Jangan mencatat Rp 34 juta saja, karena biaya unitnya menjadi kurang.
   - Bila muncul peringatan bahwa total tagihan melebihi nilai SPK, periksa dulu apakah ada addendum yang belum dicatat. Bila memang melebihi, isi alasannya.
   - Finance membuat Voucher Pengeluaran. Kepala Procurement mengetahuinya, lalu Accounting memverifikasi dan Finance mengotorisasi.
   - Sebaiknya pencatat nilai SPK **bukan** orang yang membuat tagihannya. Bila sama, sistem memperingatkan, dan tagihannya tetap dapat diajukan (DOC-25 K90).
   - **Yang dicocokkan Kepala Procurement** dengan SPK di kertas (DOC-25 K90): (a) nomor SPK, nama kontraktor, dan tanda tangannya; (b) nilai SPK di sistem sama dengan SPK ditambah addendumnya; (c) nilai pekerjaan yang ditagih sampai sekarang tidak melebihi progres opname × nilai SPK; (d) rekening tujuan atas nama kontraktor. Bila ada yang tidak cocok, voucher dikembalikan dengan alasan. Bila Kepala Procurement berhalangan, penggantinya yang memeriksa; namanya **perlu konfirmasi** Procurement.

| Item | Isi |
|---|---|
| Kontrol | Barang/material > CFG-PU02 yang sudah dibayar diperingatkan dan wajib diberi alasan (OPS-VAL-080); yang vendornya belum dibayar ditolak dan wajib lewat PO (OPS-VAL-023). Finance Controller membaca laporan belanja di atas batas PO tiap bulan (RPT-OPS-26). Jenis biaya tanpa batas nominal; di atas estimasi CFG-PU13 muncul peringatan dan alasan wajib (OPS-VAL-045). Jenis biaya berbasis kontrak wajib nomor kontrak dan periode (OPS-VAL-046). Foto nota wajib (OPS-VAL-036). Pembelanja tidak dapat mengetahui belanjanya sendiri (OPS-SOD-04, ACC-VAL-013). Penggantian lewat Voucher Pengeluaran (FR-PU-021). OQ-PRC-06 ditutup 16 Des 2026. |
| Hasil | Belanja kecil tercatat dengan bukti; stok dan beban per project tepat; utang penggantian karyawan terpantau di 2160. |
| Referensi | FD-37; SCR-52, SCR-39; FR-PU-012; BR-OPS-016, BR-OPS-017; CFG-PU02; OPS-SOD-04; Process Flow §6C.4 |

## Anggaran proyek dan nilai SPK

_SOP-38_

> Rancangan 29 Des 2026 (DOC-25 K72). Jadwalnya mengikuti usulan yang diputuskan tim proyek (K98).

| Item | Isi |
|---|---|
| Tujuan | Anggaran proyek dan nilai SPK tercatat, supaya pemakaiannya dapat dibandingkan. |
| Pelaksana | Tim Proyek (menyiapkan file dan jumlah per kategori); Finance (`FINANCE_OFFICER`, mengisi); DBO (`BU_APPROVER`, menyetujui) |
| Pemicu | Proyek baru, revisi RAB, SPK baru, atau addendum. |
| Prasyarat | Tim Proyek sudah menghitung ulang total RAB dan menjumlahkannya ke kategori pekerjaan. |
| Menu | Purchasing → Project Budget (SCR-74) |

**A. Mengisi RAB**

1. Buka **Anggaran Proyek**, lalu pilih PT dan project.
2. Di tab **RAB**, ketik nilai tiap kategori **sebelum PPN**. Ketik juga total di file asli, lalu lampirkan filenya.
3. Bandingkan jumlahnya. Bila muncul peringatan selisih, minta Tim Proyek memeriksa dulu; biasanya ada baris yang tidak ikut dijumlahkan.
4. Klik **Ajukan**. DBO menyetujui atau menolak dari Approval Inbox.
5. Bila RAB berubah, klik **Buat revisi**, isi alasannya, lalu ubah angkanya. RAB lama tetap berlaku sampai revisinya disetujui.

**B. Mencatat SPK dan belanja lama**

1. Di tab **SPK dan belanja lama**, klik **Tambah**. Isi nomor SPK, kontraktor, kategori, dan nilai penuhnya, lalu lampirkan SPK yang sudah ditandatangani. Bila SPK mencakup beberapa kategori, buat satu baris per kategori. **Harga bersih** (DOC-25 K92, menunggu tim pajak): bila SPK menyebut jumlah yang harus diterima kontraktor, catat nilai sebelum potongan pajak, yaitu nilai bersih ÷ (1 − tarif), dan tulis nilai bersihnya di keterangan. Contoh: Rp 100.000.000 dengan tarif 4% dicatat Rp 104.166.667. Invoice kontraktor juga memakai nilai itu.
2. Untuk SPK yang sudah berjalan saat go-live, buat dua baris: yang sudah ditagih sebagai **belanja sebelum go-live**, dan sisanya sebagai **SPK**.
3. Bila ada addendum atau salah ketik, pilih **Ubah nilai**, isi alasannya, dan lampirkan addendumnya. Nama pengubahnya tampil di voucher, dan sebaiknya ia bukan pembuat tagihannya (DOC-25 K90).

Kontrol: Finance tidak dapat menyetujui RAB yang diajukannya (SOD-13). SPK tanpa lampiran dan perubahan nilai tanpa alasan ditolak (OPS-VAL-073). Referensi: FD-48; SCR-74; FR-PU-032; DOC-24 WFT-15.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Pekerjaan jasa dan kontraktor (SPK), Voucher Pengeluaran, daftar jenis biaya, dan pembagian upah serta kontraktor ke unit | [SPK dan Voucher Pengeluaran](../spk-pengeluaran/alur.md) (M17) |
| Pemeriksaan faktur, PPN pembelian, dan pembayaran ke pemasok | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Daftar pemasok, barang, harga beli, dan gudang | [Master data](../master-data/alur.md) (M12) |
| Pemakaian barang, pembagian bahan ke unit, pindah gudang, dan opname | [Stok](../stok/alur.md) (M13, M16) |
| Batas nilai dan urutan persetujuan PO | [Persetujuan](../voucher/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-29, SOP-30, SOP-38. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/pembelian/spec.md).

Hasil meeting Procurement 15 Des 2026 ada di [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §2. Versi bergambar: [Kartu P2P](../../alur-proses/Kartu-Alur-P2P-MR-to-Accounting.html).
