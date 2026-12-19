# Register Telaah Kebutuhan (AL-20 s.d. AL-35) & Inventaris Sumber Data

## ERP ISYKARIMAN GROUP — Subtugas 1.2.1 (Inventaris Master & Verifikasi Kesenjangan Reference PM)

| Atribut | Nilai |
|---|---|
| ID dokumen | DOC-25 |
| Status | **Siap Review (`1.2.1`)** — Cakupan 1.2.1 = **wadah** data (struktur, field, format, template), bukan isi data. Gap wadah ditelaah 16 Des 2026 (§5): sebagian diputuskan, sisanya hold (§6) dan pertanyaan ke atasan (§7). Pengumpulan dataset riil, PIC bisnis, *control total*, dan sign-off Finance masuk tahap migrasi (`2.4.1` / `4.3.1` / `5.3.1` / `6.1.1`) |
| Versi | 0.18 |
| Tanggal | 19 Desember 2026 |
| Pemilik tugas | Konsultan Senior & Konsultan Junior (`Miftahullafid` & `Ahmad Maulana Shibghotulloh`) |
| Rujukan PM | [01-Katalog-fitur](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Reference%20PM/01-Katalog-fitur), [02-alur-dan-aturan](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Reference%20PM/02-alur-dan-aturan), [06-backlog-dan-qa](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Reference%20PM/06-backlog-dan-qa), [Monitoring Go-Live 29 Maret](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Reference%20PM/Monitoring%20Finance%20Accounting%20Go%20Lice%2029%20Maret) (Tugas `1.2.1`, Risiko `R-01`, Keputusan `D-01`/`D-08`) |
| Rujukan DOC | `DOC-01` s.d. `DOC-24`, `Buku-Kerja-Konfigurasi_DOC-10.md`, `Katalog-Master-Data_DOC-19.md`, `Kebutuhan-Modul-Operasional_DOC-18.md`, `Spesifikasi-Fungsional_DOC-09.md`, `Review-Proses-Finance_DOC-23.md` |

> **Tujuan dokumen:** Memenuhi output subtugas PM: **(1) Register kebutuhan** hasil telaah `AL-20` s.d. `AL-35` terhadap baseline `DOC`, dan **(2) Inventaris sumber data** untuk COA, rekening, mitra, barang, satuan, stok, dan saldo awal lengkap dengan **sumber**, **pemilik data**, serta **status verifikasi**.

---

## 1. Ringkasan Eksekutif

- **Cakupan `AL-20` s.d. `AL-35`:** Dari **15 ID aktif** (`AL-20`–`AL-28`, `AL-30`–`AL-35`; `AL-29` tidak ada di katalog PM):
  - **9 ID Tercakup Penuh / Mayoritas** di baseline `DOC` (P0/P1).
  - **3 ID Tercakup Sebagian** (memiliki gap spesifik yang perlu diputuskan lingkupnya: `AL-20`, `AL-21`, `AL-35`).
  - **3 ID Di Luar Lingkup Baseline `DOC` saat ini** (`AL-26` Produksi/SPKP, `AL-28` Kalkulator Biaya/BEP, `AL-32` Kliring EDC/Settlement).
- **Inventaris 7 Objek Data:** Struktur skema, aturan validasi, template impor CSV (`SCR-57`, `FD-13`), dan *role* pengelola di sistem **sudah selesai** di `DOC-19` & `DOC-10`. Untuk **pengumpulan dataset riil dari unit non-GFC**, **penetapan nama PIC bisnis**, **angka pembanding (*control total*)**, dan **sign-off verifikasi Finance** (`R-01`), eksekusinya **di-hold** dulu karena masuk ke phase-phase selanjutnya pada Task List (`2.2.1`, `2.4.1`, `4.3.1`, `5.3.1`, `6.1.1`).
- **Jawaban 17 Des 2026 (§5.1 K5–K24):** 20 keputusan; K18, K19, K21, K22, dan K23 mengikuti standar industri. Pengumpulan data dilakukan setelah fase development (K17).
- **Keputusan 18 Des 2026 (§5.1 K25–K27):** Treasury Grup adalah role wadah yang di Isykariman dipegang Finance HO (K25); transaksi staf Finance BU dan project dapat dibatasi ke project-nya lewat parameter CFG-P08 (K26, rincian Usulan); cabang adalah sub-project di bawah Project (K27).
- **Keputusan 19 Des 2026 (§5.1 K28):** isolasi tenant memakai satu database per tenant ditambah `erp_master`, mengikuti ADR-001 di `miftah_branch`.
- **Keputusan 19 Des 2026 (§5.1 K29):** sampai go-live 29 Maret 2027, lingkupnya hanya kebutuhan Isykariman di Finance & Accounting, Procurement, Sales, dan Inventory. Core platform dan core bisnis yang dipakai keempat modul tetap dibangun dari awal; core khusus fitur produk untuk lini bisnis lain dikembangkan setelah go-live.
- **Telaah gap wadah (16 Des 2026, §5):** 17 butir ditelaah: 15 diputuskan (format rekening, 1 rekening = 1 PT, NPWP/NITKU, UOM, periode, opname beserta role Manager Accounting, penomoran, cabang, backlog vendor, aging, status COA, kategori non-PO, pemisahan batas PO, dimensi standar sementara, alokasi antar-PT otomatis), 2 masih usulan/menunggu (default per Item Group untuk pengembangan, nilai batas write-off); slot akun §5.2 disetujui (TA-02); 5 butir hold aktif (`HD-04` dibuka 16 Des 2026) (§6); 13 pertanyaan ke atasan `TA-01`–`TA-13` (§7). **Seluruh kode akun di DOC kini berstatus Usulan** sampai workshop COA.

---

## 2. Register Kebutuhan: Telaah `AL-20` s.d. `AL-35` terhadap Baseline `DOC`

Keterangan status:
- **Tercakup (P0/P1)** = Spesifikasi, ERD, layar (`SCR`), dan aturan sudah ada di `DOC`.
- **Sebagian** = Inti sudah ada di `DOC`, namun ada fitur turunan di `Reference PM` yang belum masuk atau masih *Perlu konfirmasi*.
- **Di Luar Lingkup** = Dinyatakan eksplisit di luar lingkup `DOC-18 §2.3` atau belum dibahas di `DOC`.

| ID PM | Rute / Modul PM | Cakupan di `Reference PM` (`01-Katalog-fitur`) | Padanan di `DOC` | Status Verifikasi `DOC` | Kesenjangan / Catatan Keputusan |
|---|---|---|---|---|---|
| **AL-20** | `/katalog/produk`, `/varian`, `/kategori`, `/satuan` | Barang/jasa, SKU/barcode, satuan & konversi, kategori, 3 skema stok/BOM, bundel, harga grosir, HPP, stok min, foto, publikasi kanal, varian/modifier | `DOC-19 §4.1–4.5` (`MD-060–064`, `MD-001–003`), `DOC-18 §6.1`, `SCR-40–41`, `SCR-44` | **Sebagian** | Inti Item, UOM, konversi, HPP, stok min, & Price List sudah **P0**; Product Bundle & varian barang di **P2**. **Gap:** skema BOM (*Made-to-Order / Make-to-Stock*), taksonomi kanal omnichannel, bobot/dimensi, pre-order, & modifier **tidak masuk lingkup `DOC-18 §2.3`**. |
| **AL-21** | `/katalog/bahan`, `/katalog/kategori-bahan` | Bahan baku, SKU, satuan beli, kategori, pemasok utama, harga, ongkir, diskon, *yield/waste*, biaya efektif, stok min & histori | `DOC-19 §4.1` (`MD-060`, `MD-062`), `DOC-18 §2.2` (*Item Supplier* P1, *Landed Cost* P2) | **Sebagian** | Bahan dapat dicatat sebagai Item `STOCK` + *Item Group* + *Item Supplier* (P1). **Gap:** atribut khusus *yield/waste* bahan & biaya efektif produksi belum ada karena manufaktur di luar lingkup (`DOC-18 §2.3`). |
| **AL-22** | `/stok/saldo`, `/stok/lokasi`, `/stok/mutasi` | Fisik/min, HPP, valuasi, outlet & gudang logistik, kartu stok, filter jenis, penyesuaian cepat, SOP penerimaan | `DOC-18 §5.6–5.7`, `§6.4–6.5`, `§12` (`SCR-53`, `SCR-55`, `FD-38`, `FD-40`), `DOC-19 §4.10` | **Tercakup (P0)** | Kunci saldo `item + gudang + project` (`BR-OPS-004`), rata-rata bergerak, anti stok negatif (`OPS-VAL-017`), kartu stok, & rekonsiliasi `1150` vs GL sudah ditetapkan. |
| **AL-23** | `/stok/transfer`, `/stok/opname` | Transfer asal/tujuan, bukti kirim/terima, scan; opname tanpa saldo sistem (hitung buta), template Excel, review selisih & posting | `DOC-18 §5.6–5.7` (`SCR-53`, `SCR-54`, `FD-38`, `FD-39`), `Kartu-Alur-Inventory` | **Tercakup (P0/P1)** | Transfer intra-PT (`1190`) **P0**; transfer antar-PT berpasangan `DN ↔ PR` (`1130/2140`) **P1**; opname (`OPS-SOD-05`, tambahan `APPROVER` > `CFG-ST08`) **P0**; hitung buta & pembekuan stok **P1**. |
| **AL-24** | `/pembelian/pesanan`, `/penerimaan`, `/pemasok` | PO pemasok, termin, DP, item, pajak, terima bertahap, beli langsung, direktori pemasok, impor/ekspor | `DOC-18 §5.3–5.4`, `DOC-19 §4.7`, `DOC-24 §10.4` (`SCR-43`, `SCR-49–52`), `Kartu-Alur-P2P` | **Tercakup (P0/P1)** | MR, PO 3 tingkat (SPV → Manager `≥ 5 jt` → Dirut `> 50 jt`), PR bertahap + foto wajib, & pengeluaran non-PO (barang `≤ CFG-PU02`; jenis biaya tanpa batas, `CFG-PU13` hanya estimasi, B6a) sudah ditetapkan. *(Catatan audit 16 Des 2026: PO kini dua tingkat, SPV → Kepala Procurement `≥ CFG-PU10`, tanpa Dirut sejak 15 Des 2026.)* DP pemasok (`1160`) di **P1**. |
| **AL-25** | `/pembelian/tagihan`, `/pembelian/retur` | Tagihan, jatuh tempo, pembayaran parsial/penuh, retur dari penerimaan, alasan, status draft/disetujui/selesai | `DOC-18 §5.3`, `§5.5`, `DOC-09 FD-33`, `R-33.7` (`SCR-38`, `SCR-39`), `Kartu-Alur-P2P` | **Tercakup (P0)** | Verifikasi 3 arah (`OPS-SOD-03`), PR Retur → Debit Note (`PI Retur`), serta keputusan terbaru: **PE dibuat `FINANCE_OFFICER` dan diverifikasi Accounting sebelum bayar (`SOD-10`)**. |
| **AL-26** | `/produksi/perintah-kerja` | SPKP, target hasil, gudang bahan/hasil, jadwal, batch/kedaluwarsa, BOM/alokasi, tenaga kerja/mesin, status WIP, hasil aktual & varians | `DOC-18 §2.3` (*Di luar lingkup*) | **Di Luar Lingkup** | `DOC-18 §2.3` menyatakan **Manufaktur, BoM, dan Work Order di luar lingkup** karena tidak ada proses produksi teridentifikasi di grup. Jika bisnis membutuhkan WIP/SPKP, perlu keputusan perubahan lingkup (`CR`). |
| **AL-27** | `/data/impor` | Template, unggah, preview, error per baris, commit untuk bahan/produk/BOM/stok awal, COA, saldo awal AR/AP/neraca, SDM | `DOC-09 FD-13`, `DOC-10 §3`, `DOC-19 §9`, `DOC-18 §6.1` (`SCR-14`, `SCR-57`) | **Tercakup (P0)** | Template CSV, mode uji (*dry-run* tanpa simpan), laporan error per baris, & commit atomik tersedia untuk COA, saldo awal (`FD-13`), stok (`Stock Reconciliation Opening`), serta master operasional (`SCR-57`). *(Catatan: impor BOM & SDM di luar lingkup).* |
| **AL-28** | `/biaya/kalkulator`, `/simulasi`, `/sumber-daya`, `/bep` | Kalkulator mode cepat/BOM, upah, mesin, overhead, target margin, simpan produk, what-if, BEP | Tidak ada di `DOC` | **Di Luar Lingkup** | Belum ada modul kalkulator HPP/simulasi margin/BEP di `DOC-01`–`DOC-24`. Harga jual saat ini memakai `Price List` + `Item Price` (`DOC-19 §4.5`). |
| **AL-30** | `/keuangan/rekening`, `/buku-kas`, `/beban` | Kas masuk/keluar, transfer, saldo berjalan, pemetaan POS, beban per kategori/cabang/rekening/bukti | `DOC-09 FD-25`, `FD-33`, `DOC-18 §5.4`, `§13`, `DOC-23 §3.2` (`SCR-30`, `SCR-39`, `SCR-52`) | **Tercakup (P0)** | Rekening per PT (`1112.nn`), kas kecil (`1111`), Belanja Langsung, & pemindahan dana antar-project (`1190`) tercakup. **Catatan:** `Payment Request` non-PO (`BREQ-027`) di `DOC-23` masih menunggu persetujuan final. |
| **AL-31** | `/keuangan/piutang`, `/keuangan/utang` | Pelunasan & aging (belum jatuh tempo, 1–30, >30 hari), saldo awal, ekspor, tautan dokumen | `DOC-09 FD-15`, `FD-33`, `DOC-10 §3.7`, `DOC-23 §3.4` (`SCR-16–19`, `SCR-37–39`) | **Tercakup (P0)** | Subledger AR/AP, pelunasan bertahap, alokasi DP (`2120`/`1160`), & saldo awal AR/AP tersedia. **Catatan:** bucket aging diputuskan 16 Des 2026 (B9, `OQ-FIN-33` ditutup); pemicu pendapatan PPJB (`OQ-FIN-07`) masih terbuka (TA-21); `OQ-FIN-35` ditutup 17 Des 2026 (K22). |
| **AL-32** | `/keuangan/pencairan`, `/rekening-pencairan`, `/edc`, `/likuiditas` | Kliring/settlement bruto/potongan/neto, rekening pencairan terverifikasi, EDC, selisih payout | Tidak ada di `DOC` (hanya singgung POS Gym `DOC-18 §13` & `DOC-23 §3.8`) | **Di Luar Lingkup** | Modul rekonsiliasi settlement EDC & payout marketplace tidak ada di `DOC-09`/`DOC-18`. Saat ini penerimaan Gym direkonsiliasi Finance HO melawan mutasi bank PT Gym (`DOC-23 §3.8`). |
| **AL-33** | `/akuntansi/akun`, `/jurnal`, `/buku-besar` | Pohon COA, saldo normal, subakun, impor/ekspor, jurnal otomatis dengan sumber, buku besar per akun/periode & cetak | `DOC-09 FD-04`, `FD-08–12`, `FD-17`, `DOC-06 ERD` (`SCR-04`, `SCR-11–12`, `SCR-16`), `Kartu-Alur-R2R` | **Tercakup (P0)** | **COA Tunggal Grup (`D-ORG-13`)** ditetapkan 9 Des 2026; seluruh jurnal operasional lewat kontrak `FD-17` (*immutable* `MC-06`, koreksi lewat Reversal `FD-11`). |
| **AL-34** | `/akuntansi/neraca-saldo`, `/neraca`, `/rekonsiliasi` | Saldo awal/mutasi/akhir, neraca aset/utang/ekuitas, impor saldo awal, rekening koran & pencocokan | `DOC-09 FD-13–15`, `FD-26–27` (`SCR-14–19`, `SCR-31–32`), `Kartu-Alur-Treasury` | **Tercakup (P0)** | Neraca Saldo, Neraca, Tutup Periode (`FD-14` checklist blocking), Impor Saldo Awal (`FD-13`), & Rekonsiliasi Bank oleh `GROUP_TREASURY` (`SOD-09`) sudah ditetapkan. |
| **AL-35** | `/laporan`, `/analitik`, `/kasir`, `/pajak` | Laba rugi, arus kas, aging, valuasi/perputaran stok, HPP, laporan POS; simulasi PPh 21/TER, final UMKM, payroll/BPJS/THR, NPPN | `DOC-09 FD-15`, `FD-31`, `DOC-18 §12` (`SCR-16–19`, `SCR-33`, `SCR-55`), `DOC-18 §2.3` | **Sebagian** | Laba Rugi, Valuasi Stok, Laba Kotor, & Laporan Berjenjang PT/Project/BU/Grup sudah **P0**. **Gap:** laporan arus kas aktual masuk go-live (17 Des 2026, K13), FR-nya belum ditulis (BREQ-028); simulasi PPh 21/TER, UMKM, payroll/BPJS/THR, e-Faktur/Coretax, & laporan kasir POS **di luar lingkup `DOC-18 §2.3`**. |

---

## 3. Inventaris Sumber Data (7 Objek Wajib Tugas `1.2.1`)

Tabel di bawah memetakan 7 objek data yang diminta pada subtugas PM beserta **sumber data yang sudah teridentifikasi vs yang masih kosong**, **pemilik peran di sistem & PIC bisnis**, serta **status verifikasi**.

| No | Objek Data | Sumber Data Teridentifikasi (Di `DOC`) | Sumber Data Belum Terinventarisasi | Pemilik Role Sistem (`DOC`) | PIC Pemilik Data Bisnis (Perlu Diisi) | Target Template / Layar | Status Verifikasi |
|---|---|---|---|---|---|---|---|
| **1** | **COA (Chart of Accounts)** | Master COA Tunggal Grup (`DOC-19 §6`, `DOC-10 §2.D.1`, `D-ORG-13` ditetapkan 9 Des 2026) | Daftar akun final hasil workshop COA (`CFG-D`) & konfirmasi akun pendapatan/beban per jenis PT (`QD-022`) | `FIN_ADMIN` (setup `SCR-04`/`SCR-58`) · `CONTROLLER` (persetujuan akun baru) | *Isi nama PIC Accounting HO / Finance Controller* | `DOC-10 §3.1` · `SCR-04` | **Belum Diverifikasi** *(Struktur tunggal ditetapkan; daftar final menunggu sign-off workshop COA)* |
| **2** | **Rekening Bank & Kas** | GFC: `payment_accounts` (`DOC-19 §9.1`); PT Gym: **PT Sinergi Pratama (GYM)** (`DOC-23 §3.8`) | Daftar lengkap seluruh rekening bank per PT non-GFC, nomor rekening, & batas rekening bersama (`OQ-FIN-23`) | `FIN_ADMIN` (master `SCR-30`) · `GROUP_TREASURY` (rekonsiliasi `SCR-31–32`) | *Isi nama PIC Finance HO / Treasury* | `DOC-10 §3.10` · `SCR-30` | **Belum Diverifikasi** *(Menunggu daftar rekening resmi seluruh PT)* |
| **3** | **Mitra (Customer & Supplier)** | GFC: `supplier` (`DOC-19 §9.1`) | Daftar Customer & Supplier dari seluruh unit/PT non-GFC (Excel/sistem berjalan), data NPWP/NIK/NITKU (`OQ-OPS-11`), & status kredit | `SALES_MASTER_MANAGER` (Customer) · `PURCHASE_MASTER_MANAGER` (Supplier) · `FIN_ADMIN` (Party Account) | *Isi nama PIC Sales Admin & Purchasing* | `DOC-10 §3.12–3.19` · `SCR-42–43`, `SCR-57` | **Belum Diverifikasi** *(Menunggu pengumpulan daftar unit & dedup NPWP)* |
| **4** | **Barang / Katalog (Item)** | GFC: `products` — dijual, habis_pakai, aset, pinjaman (`DOC-19 §9.1`) | Daftar barang/jasa dari spreadsheet & sistem unit non-GFC ("unit lain" belum dirinci) beserta pemetaan akun default PT | `ITEM_MANAGER` (master `SCR-40`) · `FIN_ADMIN` (Item Default `SCR-58`) | *Isi nama PIC Gudang / Operasional & Purchasing* | `DOC-10 §3.12–3.19` · `SCR-40`, `SCR-57` | **Belum Diverifikasi** *(Baru GFC yang terpetakan; unit lain belum terinventarisasi)* |
| **5** | **Satuan (UOM & Konversi)** | Daftar baku dari *Workshop* (`DOC-19 §9` urutan 1) | Daftar aktual UOM & faktor konversi per item/kemasan dari masing-masing unit (termasuk satuan beli vs satuan stok) | `ITEM_MANAGER` (`SCR-41`) | *Isi nama PIC Gudang / Purchasing* | `DOC-10 §3.12–3.19` · `SCR-41`, `SCR-57` | **Belum Diverifikasi** *(Belum ada daftar UOM aktual hasil workshop)* |
| **6** | **Stok (Gudang & Saldo Fisik)** | GFC: `clubs` → Gudang (`A1-UTAMA`, `A1-PINJAMAN`), `persediaan_produk`, `stock_movements`, `hpp_stok` (`DOC-19 §9.1`) | Daftar gudang & sumber saldo stok unit non-GFC, serta metode/tanggal opname cut-over per PT | `STOCK_MANAGER` (master gudang `SCR-45` & verifikasi hitung opname `SCR-54`; persetujuan oleh `ACCOUNTING_MANAGER`, A10) | *Isi nama PIC Kepala Gudang per PT* | `DOC-10 §3.12–3.19` · `SCR-45`, `SCR-54` | **Belum Diverifikasi** *(Menunggu daftar gudang & jadwal opname cut-over)* |
| **7** | **Saldo Awal (Neraca, AR, AP, Stok)** | Mekanisme sudah ditetapkan: `FD-13` untuk Neraca/AR/AP (`SCR-14`) & `Stock Reconciliation Opening` (`3900`, `DOC-19 §9`) untuk stok | Sumber data saldo awal per PT (neraca tutup buku terakhir, aging piutang/utang, daftar aset awal P2) + **angka pembanding (*control total*)** | `FIN_ADMIN` (impor `SCR-14`) · `CONTROLLER` (approve `SCR-14` & cek `3900 = 0`) · `STOCK_MANAGER` (stok awal) | *Isi nama PIC Accounting HO & Finance Controller* | `DOC-10 §3.7` · `SCR-14`, `SCR-54` | **Belum Diverifikasi** *(Menunggu cut-off date, dataset saldo awal, & total kendali Finance `R-01`)* |

> Kolom **Sumber Data Belum Terinventarisasi** dan **PIC Pemilik Data Bisnis** adalah pekerjaan tahap migrasi; tidak menjadi syarat selesai `1.2.1`. Syarat selesai `1.2.1` adalah **status wadah** pada tabel §3.1.

### 3.1 Status wadah per objek (16 Desember 2026)

| No | Objek | Status wadah | Gap tersisa | Rujukan |
|---|---|---|---|---|
| 1 | COA | **Siap, isi Usulan** | Kode dan nama akun menunggu workshop COA (TA-01); slot akun §5.2 disetujui 16 Des 2026 (TA-02); COA tetap dapat ditambah/diubah Accounting & Finance | DOC-10 §2.D.1, §2.B.1 |
| 2 | Rekening bank & kas | **Siap** | — (1 rekening = 1 PT; format `1112.nn`) | DOC-10 CFG-D02, CFG-D08 |
| 3 | Mitra | **Siap, sebagian hold** | Field wajib master vendor (HD-01) | DOC-19 §4.7, OQ-OPS-11 ditutup |
| 4 | Barang | **Hold** | Format kode material (HD-02) | DOC-19 §4.1 |
| 5 | Satuan | **Siap** | — (daftar UOM standar awal, dapat ditambah) | DOC-19 §4.3 |
| 6 | Stok / gudang | **Siap** | Nilai ambang eskalasi opname (TA-07a); role Manager Accounting = `ACCOUNTING_MANAGER` (16 Des 2026) | DOC-18 FR-ST-009, DOC-10 CFG-ST08 |
| 7 | Saldo awal | **Siap** | — (periode bulanan; wadah diatur Accounting) | DOC-10 CFG-C03, FD-13 |

---

## 4. Daftar Tindak Lanjut (`1.2.1` & Item yang Di-Hold ke Phase Selanjutnya)

1. **Keputusan Lingkup PM (`AL-20..35` — Tugas `1.3.1`):** **Terjawab 19 Des 2026 (K29):** `AL-26` dan `AL-28` tetap di luar go-live karena di luar keempat modul; simulasi PPh, payroll, dan BPJS pada `AL-35` tetap di luar go-live (PPh di luar lingkup `DOC-01`, K1; payroll di luar keempat modul). `AL-32` berada di wilayah Finance, tetapi sampai ada CR tetap di luar go-live sesuai §2: penerimaan Gym direkonsiliasi Finance HO terhadap mutasi bank PT Gym (`DOC-23 §3.8`). Pertanyaan awal: Konfirmasi kepada PM (`Isnaeni Hidayat`) dan manajemen apakah fitur **Di Luar Lingkup** (`AL-26` Produksi/SPKP, `AL-28` Kalkulator BEP, `AL-32` Settlement EDC, serta simulasi PPh 21/UMKM pada `AL-35`) memang **tetap di luar fase go-live 29 Maret 2027** atau ada yang harus ditarik masuk.
2. **[HOLD — Phase Selanjutnya] Pengumpulan Dataset Riil Non-GFC & Penetapan PIC Bisnis:** Pengisian kolom **Sumber Data Belum Terinventarisasi** dan **PIC Pemilik Data Bisnis** di Tabel §3 untuk seluruh PT/unit selain GFC (`PT Sinergi Pratama`) ditahan sampai fase penyusunan format/persiapan migrasi (`2.2.1` / `4.3.1` / `6.1.1`).
3. **[HOLD — Phase Selanjutnya] Verifikasi Finance & Angka Pembanding / *Control Total* (`R-01`):** Persetujuan daftar COA final, daftar rekening per PT, tanggal *cut-off* saldo awal, *control total* (Neraca, AR, AP, Stok), dan sign-off verifikasi Finance ditahan untuk dieksekusi pada tugas `2.4.1`, `4.3.1`, `5.3.1`, dan `6.1.1`.
4. **Gap wadah:** keputusan di §5, hold di §6, pertanyaan ke atasan di §7, dokumen turunan yang belum diselaraskan di §8.

---

## 5. Telaah Gap Wadah dan Keputusan (16–17 Desember 2026)

ID lokal dokumen ini: `A1`–`B9` = butir telaah gap wadah, `HD-nn` = butir hold, `TA-nn` = pertanyaan ke atasan.

Penanda: **Diputuskan** = disepakati System Analyst pada telaah 16 Des 2026 atau jawaban 17 Des 2026 (K5–K24), atau keputusan 18–19 Des 2026 (K25–K28) (dapat dikoreksi atasan lewat §7). **Usulan** = rancangan yang menunggu persetujuan Finance/Accounting.

### 5.1 Keputusan

| ID | Topik | Keputusan | Status | Dokumen diubah |
|---|---|---|---|---|
| A1 | Format kode rekening bank | `1112` akun grup non-posting; akun anak = induk + `.nn` (01–99), satu per rekening | Diputuskan | DOC-10 CFG-D02, §2.D.1 |
| A2 | Akun default pendapatan/beban | Standar saat ini **satu default per PT**, diisi Accounting sesuai jenis usaha PT. Default per Item Group (Jasa/Proyek/Barang) menjadi usulan pengembangan | Diputuskan (default per PT); Usulan (Item Group) | DOC-10 §2.B.1 |
| A3 | Write-off | Slot akun Selisih pelunasan, Cadangan kerugian piutang, dan Beban kerugian piutang diperlukan | Slot disetujui 16 Des 2026; kode menunggu workshop COA; batas: CFG-B13, diisi user (K17) | DOC-10 §2.B.1, §2.D.1 |
| A4 | Dimensi akuntansi | Standar usulan: ~~**Cabang** (wajib semua baris)~~, **Project** (bertingkat), **Cost Center**, ~~**Unit Bisnis** (opsional)~~. Cabang dan Unit Bisnis bukan dimensi lagi: keduanya dibaca dari posisi project di pohon organisasi (K14, K27). Nilai dipilih dari master, wajib/opsional diatur per akun, diturunkan otomatis dari dokumen sumber, dikunci sebelum go-live; PT bukan dimensi. **Catatan (16 Des 2026):** dipakai sebagai standar sementara; dimensi baru dapat ditambah tanpa perubahan kode (FR-010), tetapi menghapus dimensi atau mengubahnya menjadi wajib setelah ada transaksi berdampak ke data historis (FR-013), sehingga daftar sebaiknya dikunci sebelum go-live | Diputuskan sebagai standar sementara (16 Des 2026) | DOC-10 CFG-F01, CFG-F03 |
| A5 | Rekening bank per PT | **1 rekening = 1 PT.** Rekening yang kini dipakai bersama wajib dipisah sebelum go-live (opsi 1). PT boleh punya lebih dari satu rekening | Diputuskan | DOC-10 CFG-D08; DOC-23 OQ-FIN-23 ditutup |
| A6 | NPWP/NIK/NITKU | Standar DJP (PMK 136/2023): NPWP 16 digit, NIK untuk orang pribadi, NITKU 22 digit per alamat pihak | Diputuskan | DOC-19 §4 (field pajak pihak), OQ-OPS-11 ditutup; DOC-10 template |
| A9 | Satuan (UOM) | Daftar UOM standar awal; master dapat ditambah kapan saja | Diputuskan | DOC-19 §4.3 |
| A10 | Approval opname | Petugas gudang menghitung → kepala gudang memverifikasi hitung (tanpa posting) → **Manager Accounting** menyetujui dan memposting. CFG-ST08 menjadi ambang eskalasi ke Controller/Direksi (nilai boleh kosong). Role sistem baru `ACCOUNTING_MANAGER`; kepala gudang memegang `stock_reconciliation.verify` (16 Des 2026, TA-07b) | Diputuskan (nilai ambang diisi user, K17) | DOC-18 FR-ST-009, DOC-09 R-39.6, DOC-24, DOC-19, DOC-10 CFG-ST08 |
| A11 | Periode akuntansi | Wadah pola periode tersedia; default bulanan Jan–Des; Accounting mengatur sebelum tahun buku dibuka | Diputuskan | DOC-10 CFG-C03 |
| B2 | Alokasi antar-PT pada voucher | Satu layar voucher dengan baris alokasi; sistem memecah menjadi jurnal per PT + pasangan antar-PT 1130/2140 (BR-OPS-001 tetap terpenuhi). PT pembayar = PT yang namanya tertera di invoice/kontrak. **Diputuskan 16 Des 2026 (TA-08): opsi otomatis.** Catatan SA: item persediaan (STOCK) yang dipakai PT lain dipindah lewat transfer antar-PT, bukan alokasi voucher (OPS-VAL-047, usulan) | Diputuskan | DOC-18 BR-OPS-031, FR-PU-021; DOC-24 WFT-08; DOC-20; DOC-22; Kartu P2P; DOC-26 OQ-PRC-01 ditutup |
| B3 | Penomoran dokumen | Seri unik per PT, berurutan, mengandung tahun, tidak dapat diedit manual; kuitansi per PT, kode cabang boleh menjadi bagian nomor | Diputuskan | DOC-23 OQ-FIN-31 ditutup |
| B4 | Pemodelan cabang | ~~Cabang = dimensi wajib~~ Cabang = sub-project di bawah Project (K27); menjadi Company hanya bila berbadan hukum sendiri | Diputuskan (diubah K27, 18 Des 2026) | DOC-23 OQ-FIN-05 (sebagian) |
| B6 | Pengeluaran non-PO | Jalur pembayaran ada tiga: lewat PO, reimburse/petty cash, dan recurring/berbasis kontrak (mis. sewa PT). Reimburse, petty cash, dan recurring/kontrak masuk **satu kategori** (Belanja Langsung + Voucher Pengeluaran) dan dibedakan oleh **Jenis Biaya/COA**. Cara bayar (tunai 1111, transfer 1112.nn, uang pribadi 2160) juga hanya membedakan akun, bukan kategori. Usulan master Jenis Biaya (nama, akun beban default, bukti wajib, penanda berbasis kontrak). **Pembayaran rutin** (listrik, air, internet, sewa, setoran pajak, BPJS) juga masuk kategori ini (16 Des 2026, TA-09). Catatan: setoran pajak dan BPJS melunasi utang, sehingga akun default jenis biayanya adalah akun utang pajak/BPJS, bukan beban, dan buktinya kode billing/NTPN atau tagihan BPJS. **Penyetuju (diubah 16 Des 2026, TA-14/K4, menggantikan TA-09b):** staf pengaju → **SPV** → **DBO** (penyetuju DBO dengan scope BU/project dokumen, D-ORG-19) → verifikasi Accounting → otorisasi Finance → Payment Entry; standar sementara mengikuti alur departemen lain. Langkah "penyetuju area cabang" digantikan DBO sehingga scope Cabang tidak diperlukan; pengajuan HO disetujui SPV lalu Manager departemen (K7). Voucher Pengeluaran penggantiannya dibuat Finance, termasuk Finance cabang (K3). Jenis biaya berbasis kontrak wajib nomor kontrak + periode dan dicegah dibayar dua kali (OPS-VAL-046); master kontrak di luar go-live (K1), go-live memakai field teks nomor kontrak + periode; sewa dibayar di muka → 1170 (usulan) diamortisasi bulanan otomatis (K2) | Diputuskan (daftar jenis biaya & pajak/BPJS: TA-09) | DOC-18 FR-PU-031, OPS-VAL-046; DOC-23 FIN-G-03, OQ-FIN-27 |
| B6a | Batas belanja langsung (CFG-PU02) | Parameter dipisah: **CFG-PU02** tetap batas wajib PO untuk barang/material (STOCK/FIXED_ASSET) dan ambang approval MR, nilainya diatur Finance; **CFG-PU13** baru = estimasi pengeluaran non-PO, Rp 500.000 **hanya estimasi, tidak memblokir** (di atas estimasi: peringatan + alasan wajib, OPS-VAL-045). Kewajiban PO barang tetap dijaga (TB-OPS-03) | Diputuskan | DOC-10, DOC-18 (FR-PU-005/012, BR-OPS-016, OPS-VAL-023), DOC-09 R-37.1, DOC-03, DOC-11, DOC-22, DOC-24, DOC-01, DOC-05, DOC-19, Kartu P2P; DOC-26 OQ-PRC-06 ditutup |
| B7 | Evaluasi vendor & log negosiasi | Go-live: alasan pemilihan vendor + harga awal vs final di komparasi; evaluasi berbobot dan log negosiasi penuh = backlog P2 | Diputuskan | DOC-26 OQ-PRC-16, 17 |
| B9 | Aging piutang | Bucket aging = parameter yang dapat diatur; default Belum jatuh tempo, 1–30, 31–60, 61–90, > 90 hari | Diputuskan | DOC-23 OQ-FIN-33 ditutup |
| K1 | Lingkup go-live | Tidak masuk go-live (16 Des 2026): (a) pencatatan dan setoran PPh/BPJS oleh sistem (TA-15): utang PPh/BPJS dicatat Accounting dengan jurnal manual, setorannya tetap lewat kategori non-PO (B6); (b) Master Kontrak (TA-20): go-live memakai field teks nomor kontrak + periode, OPS-VAL-046 tetap berlaku pada kombinasi jenis biaya + nomor kontrak + periode; (c) modul unit properti/PPJB/jadwal angsuran (TA-21): pencatatan sementara: K19; (d) register aset tetap dan penyusutan otomatis (TA-23): saldo awal aset tetap diimpor sebagai saldo GL, penyusutan dijurnal manual. Catatan SA: dengan field teks, salah ketik nomor kontrak dapat lolos dari cek bayar ganda; mitigasi format nomor kontrak dan peringatan kemiripan (**Usulan**) | Diputuskan | DOC-18 §2, FR-PU-031, OPS-VAL-046; HD-07, HD-09 |
| K2 | Amortisasi biaya dibayar di muka | Otomatis lewat jadwal amortisasi di sistem (TA-19; "itu tujuan ERP"). Batas materialitas tidak ditetapkan: semua pembayaran yang dicatat ke 1170 dijadwalkan (**Asumsi**). FR dan entitas jadwal belum ada (§8) | Diputuskan | §8 |
| K3 | Pembuat Voucher Pengeluaran non-PO | Finance, termasuk Finance cabang yang berada di bawah HO, memakai role `FINANCE_OFFICER` dengan `disbursement_voucher.create` (TA-22). Voucher sumber PO/SPK tetap dibuat staf Procurement. Catatan SA: Finance pembuat voucher juga membuat Payment Entry; OPS-SOD-09 tetap memisahkan pembuat dari verifikator (Accounting) dan pengotorisasi (APPROVER) | Diputuskan | DOC-18 §3.4, DOC-10 CFG-J, DOC-24 WFT-08, DOC-11 SOP-30 |
| K4 | Penyetuju non-PO jenis biaya | Standar: staf → SPV → DBO, sementara mengikuti alur departemen lain (TA-14); menggantikan "penyetuju area cabang" (TA-09b). DBO memakai role penyetuju DBO dengan scope BU/project dokumen (D-ORG-19), sehingga scope Cabang tidak diperlukan; pengajuan oleh DBO sendiri disetujui otomatis pada langkah DBO. Role SPV dan pengajuan HO dijawab 17 Des 2026 (K7) | Diputuskan | DOC-24 WFT-05, WF-GAP-10, OQ-WF-09; DOC-18 FR-PU-031; DOC-01, 03, 09, 11; Kartu P2P |
| K5 | Modul persetujuan | Semua persetujuan memakai **satu modul workflow** (DOC-24). Alurnya mengikuti yang sudah dijelaskan di dokumen ini dan DOC-26, dan dapat diatur ulang kemudian. OQ-WF-01 ditutup; D-WF-01 berlaku. Keputusan ini dibuat System Analyst dan dapat dikoreksi Product Owner | **Diputuskan** (17 Des 2026) | DOC-24, DOC-12, DOC-17, DOC-20, DOC-07 |
| K6 | Penyetuju voucher dan pembayaran | Voucher Pengeluaran diverifikasi Accounting, lalu diotorisasi **Finance**. Payment Entry dari voucher itu **tidak diverifikasi atau disetujui ulang** (OQ-WF-11 ditutup). Batas nilai dan nama orang adalah isian CFG-H01 (OQ-FIN-10). Pengganti penyetuju tetap P1 (CFG-H06, OQ-FIN-26) | **Diputuskan** (17 Des 2026) | DOC-24 WFT-01/08, DOC-09 R-33.7, DOC-10 CFG-H01, DOC-11 SOP-34 |
| K7 | Penyetuju departemen | HO mengikuti struktur departemennya: staf → **SPV** → **Manager departemen** (contoh IT: pengajuan oleh staf IT, disetujui SPV lalu Manager IT). BU: staf → SPV/PM → DBO (K4). Nama role dapat diatur; nama sementara `DEPT_SUPERVISOR` dan `DEPT_MANAGER` (**Usulan**). Berlaku untuk Purchase Request HO dan pengeluaran non-PO jenis biaya. Purchase Request **project tetap cukup PM** (DOC-26 M-01). Bila Manager sendiri yang mengajukan, langkahnya disetujui otomatis seperti DBO (**Usulan**). Pengajuan HO memakai project penampung "Umum – PT x" dan Cost Center departemen (**Usulan**). TA-14 dan OQ-WF-09 ditutup | **Diputuskan** (17 Des 2026) | DOC-24 WFT-02/05, WF-GAP-10; DOC-18 §3.1, FR-PU-002/031; DOC-09, 10, 11, 12, 22 |
| K8 | Pengelola rekening dan parameter grup | Mendaftarkan rekening, memindahkan dana antar-project, dan mengubah parameter grup adalah tugas **departemen Finance**. Default mengikuti FSD §3.3: `FIN_ADMIN` untuk rekening dan parameter, `ACCOUNTANT` untuk pemindahan dana (pembagian role **Usulan**). DOC-22 F-09 dan GAP-12 ditutup | **Diputuskan** (17 Des 2026) | DOC-10 CFG-J, DOC-09 GAP-12, DOC-11 SOP-22, DOC-22 F-09 |
| K9 | Pembatalan dokumen yang sudah disetujui | **Tolak** = sebelum disetujui, dokumen kembali ke pembuat. **Batal** = setelah disetujui: pembuat mengajukan dengan alasan, lalu **penyetuju terakhir** menyetujui. Bila sudah ada dokumen turunan, tidak bisa dibatalkan; sisanya ditutup atau barangnya diretur. Dokumen tidak dihapus dan jurnalnya dibalik. OQ-WF-07 ditutup | **Diputuskan** (17 Des 2026) | DOC-24 §7.1, §10.0, BR-WF-09; DOC-18 BR-OPS-013 |
| K10 | Penyetuju SPK | Bu Meta = **Manager Finance** (OQ-PRC-08 ditutup). DBO cukup menandatangani dokumen SPK (DOC-26 S-07), tidak menyetujui di sistem (**Usulan**). Catatan SA: bila Bu Meta juga mengotorisasi voucher SPK yang sama, pemeriksaan di antaranya dilakukan Accounting; belum ada aturan yang melarangnya | **Diputuskan** (17 Des 2026) | DOC-09 §3.1, DOC-18 §3.1, DOC-10 CFG-J08, DOC-26 |
| K11 | Pemeriksaan stok dan dokumen saat tutup buku | CL-09 sampai CL-12 **hanya peringatan**, tidak menahan tutup buku. Sifatnya dapat diubah di CFG-I11–I14, dan batas umur CL-12 diisi user. Catatan SA: bulan yang sudah ditutup bisa saja masih punya dokumen belum selesai atau selisih stok; hasil pemeriksaannya tetap tersimpan | **Diputuskan** (17 Des 2026) | DOC-10 CFG-I11–I14, DOC-09 FD-14, DOC-11, DOC-12, Kartu P2P dan R2R |
| K12 | Laba rugi akhir tahun | Dipindahkan ke laba ditahan **secara otomatis**. Controller memeriksa lalu memposting (**Usulan**). Keputusan GAP-01 ditutup; FR belum ditulis (§8) | **Diputuskan** (17 Des 2026) | DOC-09 GAP-01, R-14.5; DOC-10, DOC-11 |
| K13 | Laporan arus kas | Laporan arus kas aktual **masuk go-live**. Perkiraan kas menyusul setelah go-live (**Usulan**). FR belum ditulis (§8) | **Diputuskan** (17 Des 2026) | DOC-01 BREQ-028, DOC-23 FIN-G-08 |
| K14 | Unit Bisnis dan cabang | **Unit Bisnis = BU** di struktur organisasi (`ORG_UNIT`), tanpa master tersendiri. Pengelompokan cabang per area setelah go-live. TA-17 ditutup | **Diputuskan** (17 Des 2026) | A4, DOC-17, DOC-09 FD-17, HD-08 |
| K15 | Pembelian | (a) Satu alur untuk semua PO; kolom Order By hanya keterangan (OQ-PRC-13). (b) Purchase Request punya kolom perkiraan harga yang terisi otomatis dari harga beli terakhir, dapat diubah, dan tidak wajib (OQ-PRC-12; kolomnya sudah ada di DOC-20). (c) Syarat 3 penawaran dikecualikan untuk material alam dari warga (DOC-26 M-14). Alasan lain dipilih dari daftar yang dapat ditambah user dan disetujui Kepala Procurement (OQ-PRC-15; jalur pengecualiannya sudah ada di FR-PU-003). Form komparasi tetap lampiran PO (OQ-PRC-14) | **Diputuskan** (17 Des 2026) | DOC-18 FR-PU-001/003, DOC-10 CFG-PU11, DOC-11 SOP-29, DOC-26 |
| K16 | Jam pengajuan pembayaran | Jam 10.00 hanya **pengingat** yang dapat diatur; pengajuan setelahnya tetap diterima. Tidak ada batas waktu pemeriksaan Accounting yang mengunci. OQ-FIN-25 ditutup; OQ-FIN-11 tersisa jadwal bayar per kategori (BREQ-027) | **Diputuskan** (17 Des 2026) | DOC-10 CFG-B15, DOC-11 SOP-34 |
| K17 | Wadah dulu, isi menyusul | Fase development hanya membangun wadahnya. **Pengumpulan dan migrasi data dilakukan setelah fase development**, dan penyetujunya ditetapkan saat itu. Semua akun tetap contoh (Usulan); user dapat menambah akun sendiri (FR-008). Catatan SA: akun final perlu dimuat sebelum transaksi pertama, karena akun yang sudah dipakai tidak dapat dipindah induknya. Nilai yang diisi user: batas selisih pelunasan (CFG-B13, TA-04), batas hari penerimaan belum teridentifikasi (CFG-B14, OQ-FIN-32), ambang selisih opname (CFG-ST08, TA-07a). Cut-over berlaku untuk setiap PT: PT lama membawa saldo awal, PT baru mulai dari nol; tanggal dan penanda tangannya ditetapkan menjelang go-live | **Diputuskan** (17 Des 2026) | §7.2, DOC-10 CFG-B13–B15, CFG-M01; DOC-06 ACCOUNTING_POLICY |
| K18 | Pembagian biaya bersama | Persentase per project yang diisi Finance. **Totalnya harus 100%** dan tiap perubahan punya **tanggal mulai berlaku**, sehingga bulan yang lalu tidak ikut berubah. Contoh: sewa kantor HO dibagi ke tiga project 50%, 30%, dan 20%. Saat go-live dijurnal manual (SOP-24) | **Diputuskan** (17 Des 2026, standar industri) | DOC-11 SOP-24, DOC-09 GAP-10 |
| K19 | Penerimaan properti saat go-live | Booking fee, DP, dan angsuran dicatat langsung di ERP per pelanggan: sebelum PPJB ke akun titipan 2121, setelah PPJB ke uang muka 2122. **Bila batal, uang dikembalikan dengan potongan** mengikuti PP 12/2021 (tabel di bawah). Ini menggantikan asumsi sebelumnya bahwa booking fee tidak dikembalikan. Persen potongan diisi Finance pada tiap pembatalan | **Diputuskan** (17 Des 2026, standar industri) | TA-06, TA-24, DOC-11 SOP-35, DOC-10 2121 |
| K20 | Waktu jurnal alokasi antar-PT | Bagian biaya PT lain dicatat saat **voucher diotorisasi**, sehingga bebannya masuk bulan yang benar walaupun dibayar bulan berikutnya. Menegaskan B2 dan BR-OPS-031; pernyataan "Perlu konfirmasi" di DOC-12 dan DOC-20 dicabut | **Diputuskan** (17 Des 2026) | DOC-12 §6.7, §11; DOC-20 §4.6A |
| K21 | Kontrol RAB | Dikontrol di tingkat **project per kategori pekerjaan**; cluster atau blok opsional. Angka diimpor dari RAB tim proyek dan dipantau Finance/Accounting. Dicek sejak Purchase Request, PO, dan SPK; melebihi RAB tetap hanya peringatan | **Diputuskan** (17 Des 2026, standar industri) | TA-12, HD-10, DOC-18 FR-PU-030, DOC-26 X-05 |
| K22 | Pelanggan membayar sebelum barang dikirim | Uang dicatat sebagai **uang muka**, pendapatan diakui **saat barang dikirim**, dan untuk PT berstatus PKP PPN dicatat **saat uang diterima**. Faktur (SI) barang stok **selalu** setelah surat jalan (DN), juga bila pelanggan sudah membayar. Menggantikan pengecualian 11 Des 2026 (SI sebelum DN). OQ-FIN-35 ditutup | **Diputuskan** (17 Des 2026, standar industri) | OQ-FIN-35, DOC-09 R-35.9, DOC-12 §11 |
| K23 | Konsolidasi | Saat go-live cukup laporan gabungan untuk manajemen, berlabel "belum dieliminasi antar-PT" (D-ORG-04, BR-020). Laporan konsolidasi resmi, yang menghapus transaksi antar-PT, menyusul dan **wajib bila ada PT induk yang mengendalikan PT lain**. OQ-FIN-21 ditutup; ada tidaknya PT induk masuk data TA-13 | **Diputuskan** (17 Des 2026, standar industri) | OQ-FIN-21 |
| K24 | Fitur uang muka pelanggan | **Ditunda**: FR-SL-006 tetap P1, tidak ikut go-live. Aturan K19 dan K22 tetap berlaku. Cara sementaranya (**Usulan**): (1) uang yang masuk dicatat Accounting lewat voucher jurnal, D bank / K 2120 (properti: 2121 atau 2122), dengan nama pelanggan dan nomor pesanan di keterangan; (2) setelah faktur terbit, voucher D 2120 / K 1120 dengan nomor faktur di keterangan. Voucher tidak punya kolom pelanggan, jadi rincian saldo per pelanggan tetap dijaga di buku piutang yang berjalan, dan sisa faktur di layar tidak berkurang otomatis | **Diputuskan** (17 Des 2026); cara sementara: Usulan | DOC-18 FR-SL-006, DOC-11 SOP-35, DOC-12 §11 |
| K25 | Treasury Grup | `GROUP_TREASURY` adalah **role wadah** standar produk, bukan departemen. **Di Isykariman role ini dipegang Finance HO**: impor rekening koran, pencocokan, jurnal dari rekening koran, serta rekonsiliasi dan tanda tangannya untuk semua rekening semua PT (D-ORG-03 tetap berlaku). Staf Finance HO menyiapkan, atasannya di Finance HO menandatangani, sehingga CFG-P02 dan CFG-P03 tetap Tidak (SOD-08 dan SOD-09 aktif). Finance BU dan Finance project tidak merekonsiliasi; mereka menjelaskan dan melengkapi bukti mutasi yang belum cocok. Alasan: pencatat pembayaran tidak memeriksa pekerjaannya sendiri, dan rekening yang dipakai beberapa project dilihat utuh. Perusahaan lain yang memakai ERP ini dapat memberikan role ini ke tim treasury tersendiri | **Diputuskan** (18 Des 2026) | DOC-09 §3.1, DOC-10 §2.P, §6.2, DOC-13 §3.6 |
| K26 | Pembatasan transaksi per project | Satu PT dapat memegang beberapa project yang dipegang staf Finance berbeda, padahal hak transaksi diberikan per PT. Parameter grup baru **CFG-P08**: bila Ya, user yang punya penugasan role ber-scope BU atau Project hanya dapat membuat, mengubah, dan melihat dokumen transaksi yang **setiap barisnya** ber-project di dalam scope tersebut beserta turunannya; baris di luar scope ditolak (ACC-VAL-044, blokir karena menyangkut hak akses). User tanpa scope BU atau Project, mis. Finance HO, tetap bertransaksi untuk semua project PT-nya. Default produk Tidak; **nilai Isykariman Ya**. Contoh: PT A memegang Griya 1 dan Griya 2; Finance Griya 1 hanya dapat membuat voucher dan pembayaran untuk Griya 1 | **Diputuskan** (18 Des 2026); rincian penerapan: **Usulan**, menunggu persetujuan Finance | DOC-09 §3.1, §6 ACC-VAL-044; DOC-10 CFG-P08; DOC-13 §3.6, §3.13 |
| K27 | Cabang | **Cabang = sub-project di bawah Project** di struktur organisasi (`ORG_UNIT` tipe PROJECT), bukan dimensi atau master tersendiri. Contoh: BU Gym → Project Gym Reguler → Cabang 1 dan Cabang 2; gym franchise yang direncanakan menjadi project baru dengan cabangnya sendiri. Hanya project yang memang punya cabang yang memakainya. PT, laporan bertingkat (FD-28), dan pembatasan akses (K26) mengikuti project induk tanpa aturan baru. Di layar, sub-project dapat diberi label tampilan "Cabang" (**Usulan**: label per node). Dimensi standar tinggal **Project** (wajib) dan **Cost Center**; Unit Bisnis (K14) dan Cabang dibaca dari posisi project di pohon. Perusahaan lain yang memakai ERP ini tetap dapat menambah dimensi Cabang sendiri bila strukturnya berbeda (FR-010). Menggantikan A4 (bagian Cabang dan Unit Bisnis) dan B4; HD-08 ditutup | **Diputuskan** (18 Des 2026) | DOC-10 CFG-F01, F03; DOC-12 §2, §11; DOC-13 A-ORG-04; DOC-17; DOC-19 §9.1; DOC-23 FIN-G-15, OQ-FIN-05 |
| K28 | Isolasi data antar-tenant | **Satu database per tenant** ditambah database pusat `erp_master` untuk registri, rute, dan siklus hidup tenant. Mengikuti ADR-001 di branch `miftah_branch` repo ERP_Architectures, `DOC/ADR-001_Database-per-Tenant.md`, commit `a44b369`, Miftahullafid, 16 Des 2026 (status di sumbernya: disetujui dan wajib diterapkan). Menggantikan D-02 (satu database, schema per tenant) di DOC-06. Alasan: ERP dijual ke grup perusahaan lain, sehingga pemisahan fisik, backup dan restore per pelanggan, dan pemindahan pelanggan ke server sendiri lebih mudah; pola yang sama dipakai ERPNext/Frappe. Biaya: katalog disalin ke setiap database, migrasi ke banyak database, pool koneksi per database. Tabel, aturan bisnis, dan layar tidak berubah. ADR-001 di Alirgo ditetapkan | **Diputuskan** (19 Des 2026) | DOC-06 §3, D-02, DR-001 |
| K29 | Lingkup sampai go-live dan core produk | Sampai go-live 29 Maret 2027, Alirgo dibangun **hanya untuk kebutuhan Isykariman**: Finance & Accounting, Procurement, Sales, dan Inventory beserta pendukungnya, dari core sampai go-live. **Core yang tetap dibangun dari awal** karena dipakai keempat modul: core platform (tenant, user, role, hak akses, audit, status dokumen, penomoran, modul workflow, multi-bahasa, impor/ekspor, job terjadwal) dan core bisnis (struktur organisasi, master data grup, mesin posting GL FD-17, buku stok, PPN). **Core khusus fitur produk** untuk lini bisnis lain, setara aplikasi Odoo di luar keempat modul (mis. aktivasi modul per tenant dan paket langganan; master karyawan terpisah dari user login; model kontak umum untuk lead, member, dan CRM; modul Project untuk tugas, timesheet, dan progres; aplikasi POS; modul HR/payroll; CRM; manufaktur), **dikembangkan setelah go-live**; analisisnya mengikuti tugas `2.1.2` dan `2.2.2` (April 2027). Yang **tidak** ikut ditunda oleh K29 (tetap mengikuti status masing-masing): `CONTACT` pelanggan dan pemasok (DOC-20), project sebagai node `ORG_UNIT` dan dimensi wajib, kontrol RAB per project (K21), serta integrasi ringkasan payroll dan POS kasir gym (DOC-01 §10). Alasan: melindungi go-live; tujuan jangka panjang menjual Alirgo untuk semua lini bisnis tetap berlaku. Konsekuensi: core produk yang ditambahkan setelah Maret dapat menyentuh kode yang dibangun Januari–Februari. Biayanya ditekan oleh aturan yang sudah berlaku: batas modul (DOC-17 P1), akun dibaca lewat peran akun (DOC-12 aturan emas 22), dan teks UI lewat kunci terjemahan (aturan emas 20). Aturan emas yang khas Isykariman, mis. voucher seimbang per project (aturan emas 11), tetap berlaku untuk go-live; menjadikannya pengaturan per tenant untuk pelanggan lain dinilai setelah go-live (**Usulan** SA; bentuk teknisnya diputuskan tim developer) | **Diputuskan** (19 Des 2026, dikonfirmasi ke manajemen) | DOC-01 §5.3, DOC-12 §11.1 |
| — | Status COA | Label "Ditetapkan" pada akun di DOC-10 §2.D.1, DOC-16 §4.2, dan DOC-19 §6 diubah menjadi **Usulan**: belum ada COA yang disepakati Accounting; isi mockup hanya contoh | Diputuskan | DOC-10, DOC-16, DOC-19 |

#### Dasar standar K18–K23

| Keputusan | Standar yang diikuti | Sumber |
|---|---|---|
| K18 | Pembagian biaya bersama memakai persentase yang totalnya 100% dan berlaku mulai tanggal tertentu | [ERPNext, Cost Center Allocation](https://docs.frappe.io/erpnext/cost-center-allocation) |
| K19 | Titipan dan uang muka belum pendapatan. Aturan batal: PP 12/2021 Pasal 22H dan 22L. Permen PUPR 11/PRT/M/2019, yang dulu mengatur hal ini, sudah dicabut oleh PP tersebut | [PP 12/2021](https://peraturan.go.id/files/pp12-2021bt.pdf) |
| K21 | Anggaran dicek per project sejak permintaan atau PO, dengan pilihan tolak, peringatkan, atau abaikan | [ERPNext, Budgeting](https://docs.frappe.io/erpnext/budgeting) |
| K22 | PPN terutang saat pembayaran diterima bila uang masuk sebelum barang diserahkan. Pendapatan diakui saat barang diserahkan (PSAK 115, **praktik umum**, belum dicek ke teks standarnya) | [DJP, faktur pajak uang muka](https://pajak.go.id/id/artikel/cara-membuat-faktur-pajak-uang-muka-dan-pelunasan-di-coretax-djp) |
| K23 | Entitas induk menyajikan laporan konsolidasian dan menghapus transaksi di dalam grup | [PSAK Pocket Guide 2026](https://www.pwc.com/id/en/publications/assurance/psak-pocket-guide-2026.pdf) |

**Pembatalan properti (K19, PP 12/2021):**

| Keadaan | Perlakuan |
|---|---|
| Developer lalai | Dikembalikan seluruhnya |
| Sebelum PPJB, pembeli batal sendiri | Dikembalikan, boleh dipotong paling rendah 20% dari yang diterima ditambah pajak yang sudah diperhitungkan |
| Sebelum PPJB, KPR ditolak bank | Dikembalikan, boleh dipotong 10% dari yang diterima ditambah pajak yang sudah diperhitungkan |
| Setelah PPJB, kelalaian pembeli, sudah bayar sampai 10% harga | Seluruhnya menjadi hak developer |
| Setelah PPJB, kelalaian pembeli, sudah bayar lebih dari 10% harga | Dipotong 10% dari harga transaksi, sisanya dikembalikan |

Pengembalian sebelum PPJB paling lambat 30 hari kalender sejak surat pembatalan ditandatangani. **Perlu konfirmasi Legal:** PP ini mengatur rumah tunggal, rumah deret, dan rumah susun; untuk unit lain (mis. wisata dan makam) aturan yang dipakai perlu dipastikan. Cek juga apakah PP ini sudah diubah setelah 2021, dan klausul di formulir booking serta PPJB disamakan.

### 5.2 Slot akun usulan (A2, A3, B8, B9)

Nomor mengikuti pola COA usulan dan dapat diubah di workshop COA. **Slot/perannya disetujui 16 Des 2026 (TA-02)**, termasuk B6 (1170). COA tetap dapat ditambah dan diubah oleh Accounting & Finance lewat layar COA tanpa perubahan kode program: akun baru dapat ditambahkan kapan saja (juga setelah go-live) di COA grup dan disalin ke semua PT; nama akun dapat diganti dengan jejak audit; akun yang sudah memiliki transaksi tidak dihapus atau diubah tipe/induknya, melainkan dinonaktifkan dan diganti akun baru dengan jurnal reklasifikasi (FR-008, BR-009). Slot 2165 tetap disiapkan walaupun retensi SPK (TA-06) belum dikonfirmasi; bila tidak dipakai, akun cukup dinonaktifkan.

| Usulan kode | Akun | Jenis | Asal | Fungsi |
|---|---|---|---|---|
| 1121 | Cadangan kerugian piutang | Kontra aset (mengurangi 1120) | A3 | Piutang yang kemungkinan tidak tertagih (PSAK 71) |
| 1161 | Uang muka kontraktor | Aset lancar | B8 | DP SPK kontraktor, dipotong di setiap termin (OQ-PRC-10) |
| 2121 | Titipan booking fee | Liabilitas | B9 | Booking fee dan DP sebelum PPJB (K19). Bila batal, dikembalikan dengan potongan |
| 2122 | Uang muka pelanggan (PPJB) | Liabilitas | B9 | DP dan angsuran setelah PPJB, sebelum pendapatan diakui (PSAK 72) |
| 2165 | Utang retensi kontraktor | Liabilitas | B8 | Bagian termin SPK yang ditahan sampai masa pemeliharaan selesai |
| 2170 | Penerimaan belum teridentifikasi | Liabilitas (penampung) | B8 | Uang masuk yang belum diketahui pengirim/tujuannya (OQ-FIN-32) |
| 5250 | Selisih pelunasan | Beban lain-lain | A3 | Sisa kecil pelunasan di bawah batas write-off (QD-021) |
| 5260 | Beban kerugian piutang | Beban | A3 | Pasangan pembentukan cadangan 1121 |
| 1170 | Biaya dibayar di muka | Aset lancar | B6 | Sewa/kontrak dibayar di muka beberapa periode, diamortisasi per bulan |

Alur B9: booking fee → 2121; saat PPJB ditandatangani saldo dipindah ke 2122; DP/angsuran berikutnya → 2122; saat syarat pengakuan pendapatan terpenuhi (OQ-FIN-07) → 4120. Bila batal sebelum PPJB, uang **dikembalikan dengan potongan** (K19): D 2121 sebesar seluruh titipan / K bank sebesar yang dikembalikan / K pendapatan lain-lain sebesar potongan. Akun potongannya ditetapkan Accounting di workshop COA (TA-01).

---

## 6. Butir Hold

Hold = wadah atau isi yang sengaja ditunda karena menunggu jawaban di §7. Kolom **Jenis** memakai pemisahan §7: **Data** = isi/nilai/daftar/jadwal yang mengisi wadah; **Keputusan** = kebijakan yang mengubah perilaku atau struktur sistem.

| ID | Butir | Jenis | Menunggu | Ditunda ke |
|---|---|---|---|---|
| HD-01 | A7 Field wajib master vendor | Keputusan | TA-10 (OQ-PRC-19) | Setelah konfirmasi Procurement |
| HD-02 | A8 Format kode material | Data | TA-11 (OQ-PRC-03) | Workshop kode |
| HD-03 | B5 Daftar PT resmi. Wadah sudah ada (template PT grup CFG-Q07: satu PT berbadan hukum = satu Company; unit tanpa PT = dimensi/cabang) | Data | TA-13 | Phase migrasi |
| HD-04 | B6 Kategori pengeluaran non-PO (selesai) | — | Dibuka 16 Des 2026 menjadi B6 dan B6a | — |
| HD-05 | C Pemetaan sumber data (23 Data Link Procurement, sistem unit non-GFC) | Data | TA-13 (OQ-PRC-20) | Persiapan migrasi |
| HD-06 | B1 Struktur proyek & level kontrol RAB. Hierarki proyek fleksibel (cluster, blok, atau tahap); melebihi RAB = peringatan (TA-12, 16 Des 2026) . **Level kontrol diputuskan 17 Des 2026 (K21)** | — | Ditutup | — |
| HD-07 | Entitas Master Jenis Biaya (FR-PU-031) di DOC-19/DOC-20/DOC-22; Master Kontrak di luar go-live (K1) | Data | TA-09 (daftar jenis biaya) | Setelah TA-09; Master Kontrak pasca go-live |
| ~~HD-08~~ | ~~Master Cabang untuk dimensi CFG-F03.~~ **Ditutup 18 Des 2026 (K27):** cabang = sub-project di bawah Project, tanpa master tersendiri; Unit Bisnis memakai node BU (K14) | Data | — | — |
| HD-09 | Wadah unit properti, PPJB, dan jadwal angsuran; akun persediaan real estat | Keputusan | Di luar go-live (K1); pencatatan sementara: K19 | Pasca go-live |
| HD-10 | Wadah anggaran/RAB (entitas BUDGET) sebagai sumber peringatan FR-PU-030 | Keputusan | Rancangan entitas oleh System Analyst (K21 diputuskan) | Sebelum M17 |
| HD-11 | Model kas kecil per cabang (imprest, plafon, sub-akun per cabang) | Keputusan | TA-18 (di-hold 16 Des 2026) | Setelah pembahasan Finance |

---

## 7. Pertanyaan ke Atasan

Daftar ini disusun ulang setelah audit menyeluruh 16 Des 2026. Nomor TA lama dipertahankan agar rujukan di dokumen lain tetap berlaku; TA-14–TA-23 baru dari audit. Pertanyaan dibagi menjadi **Keputusan** (jawaban mengubah rancangan) dan **Data** (jawaban mengisi wadah yang sudah ada, tidak mengubah rancangan).

### 7.1 Keputusan

Diurutkan per divisi. **Catatan 16 Des 2026:** seluruh kode akun masih Usulan sampai workshop COA dan akun dapat ditambah kapan saja tanpa perubahan program (FR-008), sehingga pertanyaan yang hanya menyangkut akun dipindah ke Data (TA-01, TA-16). Bagian Keputusan hanya memuat hal yang mengubah perilaku atau lingkup sistem.

Keputusan dibagi dua: **7.1.1 Lingkup go-live** (fitur/modul apa yang harus siap saat go-live dan prioritasnya) dan **7.1.2 Alur dan aturan proses** (bagaimana proses berjalan di sistem: urutan, penyetuju, perlakuan, struktur master). Di dalam tiap bagian, butir diurutkan per divisi.

#### 7.1.1 Lingkup go-live

**Terjawab 16 Des 2026 (K1):** TA-15, TA-20, TA-21, dan TA-23 tidak masuk go-live (lihat §5.1 K1 dan §7.3). Turunannya menjadi TA-24 di 7.1.2.

#### 7.1.2 Alur dan aturan proses

##### Finance / Accounting

| ID | Pertanyaan | Ke | Terkait / duplikat |
|---|---|---|---|
| TA-06 | Apakah SPK kontraktor memakai retensi, berapa persen, dan kapan dilepas? Kapan DP kontraktor boleh dibayar dan bagaimana dipotong dari termin? *17 Des 2026: retensi masih dikonfirmasi, DP ditahan. Bagian booking fee sudah dijawab (K19).* | Finance / Accounting, Procurement | §5.2 (slot 1161, 2165) |
| TA-18 | Kas kecil per cabang memakai model imprest (plafon tetap, diisi ulang lewat Voucher Pengeluaran)? *Sub-akun 1111.nn per cabang/pemegang kas dibahas di workshop COA (TA-01).* **Hold 16 Des 2026 (HD-11).** | Finance | B6, DOC-10 1111 |

*Konfirmasi usulan K18, K19, K21, K22, dan K23 ditutup 17 Des 2026: semuanya mengikuti standar industri (§5.1).*

##### Procurement

| ID | Pertanyaan | Ke | Terkait / duplikat |
|---|---|---|---|
| TA-10 | Field apa yang wajib di master vendor (kategori, status, rating, termin, lead time, rekening bank)? *Sebagian terjawab 16 Des 2026 (TA-10b): rating vendor diperbarui tim Procurement (fitur evaluasi P2, B7).* | Procurement | HD-01, OQ-PRC-19 |

### 7.2 Data

**17 Des 2026 (K17):** pengumpulan data dilakukan **setelah fase development**. Yang tetap dibutuhkan selama development hanya contoh atau informasi berikut, karena layar dan integrasinya dirancang dari sana:

| Yang dibutuhkan | ID | Dari |
|---|---|---|
| Template SPK, form verifikasi vendor, Opname Progres, dan Voucher Pengeluaran | OQ-PRC-07, DOC-26 T-04 | Procurement, Finance |
| Contoh cetak penawaran, pesanan, dan surat jalan | DOC-22 F-08 | Product Owner, Finance |
| Contoh file rekening koran tiap bank | CFG-Q05 | Finance |
| Satu contoh perhitungan PPh yang dipotong | K1 | Accounting |
| Daftar sistem yang mengirim transaksi ke pembukuan | Q-005, CFG-K01 | Product Owner |
| Kemampuan sistem gym mengirim data | OQ-FIN-12 | IT Gym |

#### Finance / Accounting

| ID | Data yang dibutuhkan | Ke | Terkait / duplikat |
|---|---|---|---|
| TA-01 | Jadwal workshop COA dan siapa yang menyetujui daftar final. Seluruh kode dan nama akun di DOC masih **Usulan**, termasuk slot yang disetujui TA-02 (yang disetujui hanya fungsinya). Agenda: (1) kode dan nama seluruh akun usulan dan slot §5.2; (2) akun uang muka pelanggan non-properti (TA-16); (3) akun utang PPh/BPJS dan beban gaji (tetap perlu walau PPh/BPJS di luar go-live: utangnya dicatat jurnal manual dan setorannya lewat non-PO, K1); (4) akumulasi dan beban penyusutan (saldo awal aset tetap dan jurnal penyusutan manual, K1); (5) akun persediaan real estat (TA-21; dapat ditunda bersama modul unit/PPJB); (6) sub-akun kas kecil per cabang (TA-18) | Finance / Accounting | Status COA, §5.2, TA-15, TA-16, TA-18, TA-21, TA-23 |
| TA-04 | Nilai batas selisih pelunasan yang boleh dihapus tanpa approval (isian CFG-B13, K17) | Finance / Accounting | A3, QD-021 |
| TA-05 | Daftar rekening bank yang kini dipakai lebih dari satu PT dan jadwal pemisahannya sebelum go-live | Finance | A5 |
| TA-07a | Nilai ambang eskalasi selisih opname (Rp dan/atau %) ke Controller/Direksi setelah Manager Accounting (isian CFG-ST08, K17) | Finance / Accounting | A10, CFG-ST08, DOC-10 butir #35, DOC-01 Q6 |
| TA-09 | (Diperbarui 16 Des 2026) Daftar jenis biaya non-PO beserta akun default dan bukti wajib per jenis. *Sebagian terjawab: pembayaran rutin, termasuk setoran pajak dan BPJS, lewat kategori non-PO; penyetuju mengikuti alur normal (TA-09b). Pertanyaan penyetuju dipindah ke TA-14, slot Utang BPJS ke TA-15* | Finance / Accounting | B6, HD-07 |
| TA-16 | Akun uang muka pelanggan non-properti (mis. gym, penjualan barang). Karena 2121/2122 disetujui, 2120 menjadi akun grup; usulan anak akun 2123 Uang muka pelanggan lainnya. Dibahas di workshop COA (TA-01) (dipindah dari Keputusan 16 Des 2026: hanya penambahan akun, alur tidak berubah) | Accounting | §5.2, DOC-10 §2.D.1, DOC-19 §6 |

#### Procurement

| ID | Data yang dibutuhkan | Ke | Terkait / duplikat |
|---|---|---|---|
| TA-11 | Format kode material (nomor urut sederhana mis. `MAT-000123` dengan klasifikasi lewat kategori, atau kode bermakna) dan wakil Accounting yang ikut menyepakati | Procurement, Accounting | HD-02, OQ-PRC-03 |

#### Manajemen

| ID | Data yang dibutuhkan | Ke | Terkait / duplikat |
|---|---|---|---|
| TA-13 | Daftar resmi PT (nama legal, NPWP, status PKP, PT induk atau pemegang sahamnya untuk K23), daftar cabang per project (dimuat sebagai sub-project, K27), serta jadwal pemetaan sumber data (23 spreadsheet Procurement, sistem unit non-GFC) | Manajemen, Finance, Procurement | HD-03, HD-05, OQ-FIN-01, OQ-PRC-20 |

### 7.3 Sudah terjawab (16–17 Des 2026)

| ID | Jawaban | Diterapkan di |
|---|---|---|
| TA-02 | Slot akun §5.2 disetujui; COA tetap dapat ditambah/diubah Accounting & Finance | §5.2, DOC-02 FR-008, DOC-10 |
| TA-03 | Dimensi usulan dipakai sebagai standar sementara | A4 |
| TA-07b | Role baru `ACCOUNTING_MANAGER` menyetujui dan memposting opname | A10 |
| TA-08 | Voucher boleh dialokasikan ke beberapa PT dengan jurnal antar-PT otomatis | B2, BR-OPS-031 |
| TA-09b, TA-10b | Penyetuju non-PO mengikuti alur normal; rating vendor oleh tim Procurement | B6, TA-10 |
| TA-12 | RAB dikontrol per project dan kategori pekerjaan, angkanya diimpor dari tim proyek, dan melebihi RAB hanya diperingatkan | §5.1 K21, DOC-18 FR-PU-030 |
| TA-24, TA-06 (booking fee) | Penerimaan properti dicatat per pelanggan ke 2121/2122; bila batal dikembalikan dengan potongan | §5.1 K19, DOC-11 SOP-35 |
| TA-15, TA-20, TA-21, TA-23 | Tidak masuk go-live: PPh/BPJS oleh sistem, Master Kontrak, unit/PPJB, register aset tetap | §5.1 K1 |
| TA-19 | Amortisasi biaya dibayar di muka berjalan otomatis | §5.1 K2 |
| TA-22 | Voucher Pengeluaran non-PO dibuat Finance, termasuk Finance cabang di bawah HO | §5.1 K3, DOC-24 WFT-08 |
| TA-14 | Penyetuju non-PO jenis biaya: staf → SPV → DBO (16 Des 2026); HO: staf → SPV → Manager departemen (17 Des 2026). Belanja barang tetap cukup diketahui Kepala Procurement (**Usulan**) | §5.1 K4, K7, DOC-24 WFT-05 |
| TA-17 | Unit Bisnis = BU; area cabang setelah go-live | §5.1 K14 |
| OQ-WF-01, OQ-WF-07, OQ-WF-09, OQ-WF-11 | Satu modul workflow; pembatalan disetujui penyetuju terakhir; penyetuju departemen; pembayaran tidak diperiksa dua kali | §5.1 K5, K6, K7, K9 |
| OQ-FIN-10, OQ-FIN-11, OQ-FIN-25, OQ-FIN-32 | Penyetuju voucher = Finance; jam 10.00 hanya pengingat; batas waktu diisi user | §5.1 K6, K16, K17 |
| OQ-PRC-08, OQ-PRC-12, OQ-PRC-13, OQ-PRC-14, OQ-PRC-15 | Bu Meta = Manager Finance; perkiraan harga tidak wajib; satu alur PO; komparasi tetap lampiran; pengecualian 3 penawaran | §5.1 K10, K15 |
| GAP-01, DOC-22 F-09, CFG-I11–I14 | Penutup tahun otomatis; rekening dikelola Finance; pemeriksaan stok hanya peringatan | §5.1 K8, K11, K12 |

### 7.4 Pertanyaan terbuka lain di dokumen (rujukan)

Hasil inventaris audit 16 Des 2026 atas seluruh dokumen. Butir di bawah tidak termasuk wadah 1.2.1, tetapi masih terbuka dan dicatat di sini agar ada satu daftar. Butir yang sama di beberapa dokumen dikelompokkan dalam satu baris.

| Topik | ID di dokumen | Jenis | Pemilik |
|---|---|---|---|
| Delegasi penyetuju saat berhalangan | OQ-FIN-26, Q-006 (sisa), WF-GAP-07 | Keputusan | Finance, Manajemen |
| Konsolidasi formal setelah go-live (K23 diputuskan: go-live cukup laporan manajemen). Sisa: kapan laporan konsolidasi resmi dibutuhkan, menurut ada tidaknya PT induk | Q-012 (sisa), GAP-04 | Data | Manajemen |
| Stock Entry dan impor saldo awal GL: ikut modul workflow atau tidak | OQ-WF-02 | Keputusan | Product Owner, Finance, Operasional |
| Persetujuan lewat email tanpa login (rekomendasi: tidak) | OQ-WF-05 | Keputusan | Finance, IT/Security |
| Override workflow per PT | OQ-WF-08 | Keputusan | Finance grup |
| Biaya aktual cost control termasuk AP belum dibayar | OQ-FIN-15 | Keputusan | Finance, Accounting |
| Penyimpanan bukti transfer dan dokumen fisik | OQ-FIN-28 | Keputusan | Finance, Accounting |
| Struktur transaksi PT Export | OQ-FIN-13 | Keputusan | Finance, Export |
| Penyetuju perubahan site plan | OQ-FIN-17 | Keputusan | Operasional, Manajemen |
| Yurisdiksi/standar akuntansi dan multi-currency | Q-003, Q-004 | Keputusan | Manajemen, Finance |
| KPI dashboard Procurement sebagai laporan atau target | OQ-PRC-18 | Keputusan | Procurement |
| Template Form PR diganti ke format nomor meeting | OQ-PRC-11 | Keputusan | Procurement |
| Kontrol tambahan material alam | OQ-PRC-05 (Hold) | Keputusan | Procurement, Internal Audit |
| Jadwal bayar per kategori | OQ-FIN-11 (sisa), BREQ-027 | Keputusan | Finance |
| SLA per dokumen | OQ-WF-06 | Data | Finance, Accounting |
| Batas waktu identifikasi penerimaan belum teridentifikasi (akun 2170 sudah disetujui) | OQ-FIN-32 (sisa: nilai CFG-B14) | Data | Finance, Accounting |
| Mekanisme transaksi antar-PT dan alur closing yang berjalan sekarang | OQ-FIN-03, OQ-FIN-22 | Data (as-is) | Accounting |
| Klarifikasi nama di notulen ("Skarima", "DPO") | OQ-FIN-24 | Data | Penyusun notulen |
| Format nomor PO final dan contoh dokumen | OQ-PRC-04 | Data | Procurement |
| Kolom template Voucher Pengeluaran yang berlaku | OQ-PRC-07 | Data | Finance |
| Format impor KomPIA (Form PR cabang) | OQ-PRC-09 | Data | Procurement |

---

## 8. Penyelarasan Dokumen Turunan yang Belum Dikerjakan

- **Sudah diselaraskan (16 Des 2026):** Kartu Alur Inventory kartu C (swimlane opname), DOC-11 SOP opname, DOC-22 §D, DOC-12, DOC-01 R-BRD-OPS-07, glosarium Kartu, peta pengetahuan dan peta koneksi repo (dibangun ulang).
- **Matriks permission opname (A10):** selesai 16 Des 2026: role `ACCOUNTING_MANAGER` dan permission `stock_reconciliation.verify` di DOC-09, DOC-10 (CFG-J), DOC-18 §3, DOC-19, DOC-22; WFT-07 direvisi di DOC-24.
- **Audit menyeluruh 16 Des 2026 (v0.7), sudah diperbaiki:** teks yang bertentangan dengan keputusan §5 (penyetuju opname, penyetuju belanja langsung, batas Rp 500 rb, OQ-OPS-11 NPWP/NITKU, label COA "Ditetapkan") di DOC-01, 02, 04, 05, 09, 10, 11, 12, 13, 18, 19, 20, 21, 22, 23, 26, Kartu P2P, glosarium Kartu, dan register DOC-14; tabel DOC-22 §B.3 yang rusak (Direct Purchase/Voucher Pengeluaran) dan rujukan FR SPK/Voucher; matriks akses DOC-22 §C; urutan riwayat DOC-21; AC-ST-009c dan AC-PU-031d di DOC-03; catatan slot di DOC-16 §4.2; OQ-PRC-10 ditutup (1161); OQ-FIN-32 sebagian terjawab (2170).
- **Dikerjakan 16 Des 2026 (v0.8):** DOC-04 RTM baris FR-PU-016–031; DOC-03 US-PU-016–US-PU-030 (Usulan); DOC-22 §C kolom `ACCOUNTING_MGR`, `PURCH_SPV`, `PROJECT_MGR` beserta koreksi sel MR/PO/opname; data role Mockup-Menu.html (role `ACCOUNTING_MANAGER`, `FINANCE_OFFICER`, `PURCHASE_SUPERVISOR`, `PROJECT_MANAGER`; izin opname, belanja langsung, dan Payment Entry diselaraskan; diubah manual karena TOOL-07 tidak ada di repo); DOC-06 BANK_ACCOUNT atribut `bank_code`, `bank_branch`, `account_holder_name`.
- **Belum dikerjakan dari jawaban 17 Des 2026 (K5–K24):**
  - `WORKFLOW_*` (DOC-24 §11) belum masuk ERD DOC-06 dan FSD. `APPROVAL_*` dan `DOCUMENT_APPROVAL` masih tergambar di ERD; di DOC-06 0.8.6 sudah ditandai tidak dibangun, dan baru dihapus setelah `WORKFLOW_*` masuk (K5).
  - FR dan rancangan jurnal penutup tahun otomatis (K12) dan laporan arus kas aktual (K13) belum ditulis.
  - Entitas anggaran RAB dan impornya (K21) belum dirancang.
  - PPN atas uang muka (K22): `PAYMENT_ENTRY` belum punya baris pajak (`DOCUMENT_TAX_LINE` baru untuk dokumen penjualan dan pembelian), dan status PKP belum menjadi kolom di Company. Perlakuan PPN atas titipan booking fee (2121) perlu dipastikan tim pajak.
  - Uang muka pelanggan (FR-SL-006) ditunda (K24). Selama itu saldo uang muka per pelanggan tidak bisa dilihat di sistem.
  - Persentase alokasi biaya bersama beserta tanggal berlakunya (K18) belum punya tabel; saat go-live dihitung di luar sistem dan dijurnal manual.
  - Potongan pembatalan properti (K19) belum punya kolom; saat go-live dicatat di keterangan Payment Entry.
  - Kolom `DEPT_SUPERVISOR` dan `DEPT_MANAGER` belum ada di matriks permission DOC-09 §3.3, DOC-10 CFG-J, DOC-18 §3, dan DOC-22 (K7).
  - Kolom posting di `DISBURSEMENT_VOUCHER` dan akun kredit PT pembayar untuk voucher tanpa Purchase Invoice (K20).
  - Daftar alasan pengecualian 3 penawaran belum punya master (K15).
- **Belum dikerjakan dari keputusan 18 Des 2026 (K25–K27):**
  - Rincian CFG-P08 (K26) belum dirancang: daftar layar dokumen yang dibatasi (voucher, Voucher Pengeluaran, Payment Entry, PO, SPK, dokumen stok dan penjualan), filter daftar dokumen dan pencarian, dan perlakuan dokumen yang dibuat Finance HO untuk project tersebut.
  - Teks yang masih menyebut "Treasury Grup" sebagai pelaksana di DOC-11 (SOP-21, SOP-22), DOC-22, dan Kartu Alur R2R tidak diubah: tetap benar sebagai nama role (K25).
  - DOC-12 rujukan rentang ACC-VAL-001–043 belum mencakup ACC-VAL-044.
  - Label tampilan "Cabang" untuk sub-project (K27) belum punya kolom di `ORG_UNIT` (DOC-06) dan field di SCR-27.
  - Gym franchise dengan konsep partnership (K27): bila gym dimiliki badan usaha partner di luar grup, transaksinya tidak masuk buku Isykariman dan yang dicatat hanya royalti atau bagi hasil. Ditanyakan saat project franchise dimulai.
- **Belum dikerjakan dari keputusan 19 Des 2026 (K28):**
  - Kolom dimensi dibuat saat runtime per tenant (D-01, FR-038, DOC-12 §3.2) bisa bertentangan dengan MT-02 (schema standar yang sama untuk semua tenant) dan MT-06 (migrasi lewat template). Perlu dipastikan: kolom dimensi tambahan tetap boleh berbeda per database tenant, atau ikut template.
  - Tabel antrean job (pg-boss/Graphile, T5) disimpan di `erp_master` atau di setiap database tenant: **Perlu konfirmasi** (DOC-12 T5, DOC-17 §7.3, §11.1).
  - Katalog Country dan State/Province (DOC-20 `ADDRESS`) belum masuk daftar katalog global MT-09.
  - Pemulihan PITR tetap per cluster PostgreSQL; pemulihan satu tenant memakai `pg_restore` database tenant itu, atau PITR ke instance terpisah lalu menyalin database-nya (DOC-17 §12.1).
  - ADR-001 di `miftah_branch` memakai dua penamaan tabel: `TENANT_REGISTRY` dan `TENANT_DB_ROUTE` di aturannya, `TENANTS` dan `TENANT_DB_ROUTES` di skemanya. DOC-06 mengikuti skemanya.
- **Belum dikerjakan (temuan audit):**
  - Amortisasi otomatis (K2): FR di DOC-02 dan entitas jadwal amortisasi di DOC-06 belum ada.
  - Mitigasi cek bayar ganda dengan nomor kontrak berupa teks (K1) belum dirancang (format nomor, peringatan kemiripan).
  - ERD-Viewer.html belum dibangun ulang untuk atribut BANK_ACCOUNT baru (perlu Python, `tools/build_erd_viewer.py`).
  - Mockup: menu Voucher Pengeluaran, SPK, dan BAST belum ada karena layarnya belum dialokasikan (SCR belum ada).
  - Kartu P2P kartu B (swimlane) dan kolom perbandingan baru menampilkan Kepala Procurement; rute jenis biaya (SPV → DBO, K4) belum digambar.
  - DOC-20 STOCK_RECONCILIATION belum punya field `verified_by`/`approved_by` (atau dinyatakan disimpan di instance workflow).
  - DOC-21 §3.9 penomoran lokal belum memuat ID DOC-25 (A1–B9, HD, TA) dan DOC-26 (M-, S-, X-, T-); catatan tabrakan A1 vs kode PT `A1`.
  - DOC-10 §3 contoh user ACCOUNTING_MANAGER hanya satu (PT-C1a).
- **Penyetuju departemen (TA-14):** ditutup 17 Des 2026 (K4, K7).
- **Master Jenis Biaya dan master kontrak (HD-07):** baru berupa usulan di DOC-18 FR-PU-031; entitas di DOC-19/DOC-20 dan layar menyusul setelah TA-09 dan TA-20 terjawab.
- **DOC-19 §4.4 Item Default:** contoh akun default masih memakai kode usulan; tidak berubah karena default tetap per PT.

---

## Riwayat Versi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 14 Desember 2026 | Register telaah AL-20..35 dan inventaris 7 objek data. |
| 0.2 | 16 Desember 2026 | Cakupan 1.2.1 ditegaskan sebagai wadah; §3.1 status wadah; §5 keputusan gap wadah dan slot akun usulan; §6 hold HD-01–HD-06; §7 pertanyaan ke atasan TA-01–TA-13; §8 penyelarasan tertunda. Dokumen turunan diselaraskan: DOC-09, DOC-10, DOC-16, DOC-18, DOC-19, DOC-23, DOC-24, DOC-26. |
| 0.3 | 16 Desember 2026 | B6 kategori non-PO (satu kategori, dibedakan Jenis Biaya/COA; kontrol kontrak) dan B6a pemisahan CFG-PU02/CFG-PU13; slot akun 1170; HD-04 dibuka; TA-09 diperbarui. Dokumen turunan: DOC-01, 03, 05, 09, 10, 11, 18, 19, 22, 23, 24, 26, Kartu P2P, glosarium Kartu. |
| 0.4 | 16 Desember 2026 | TA-02 terjawab (slot §5.2 disetujui; aturan perubahan COA), TA-03 terjawab (dimensi standar sementara + catatan di A4), TA-09 sebagian terjawab (pembayaran rutin termasuk pajak/BPJS masuk non-PO). Dokumen turunan: DOC-02 FR-008, DOC-10, DOC-18 FR-PU-031, DOC-23 OQ-FIN-27. |
| 0.5 | 16 Desember 2026 | TA-09b (penyetuju non-PO mengikuti alur normal: SPV, lalu area cabang bila dari cabang), TA-12 (melebihi RAB = peringatan), TA-10b (rating vendor oleh tim Procurement) sebagian terjawab. Dokumen turunan: DOC-18 FR-PU-030/031, DOC-24 WF-GAP-10 & OQ-WF-09, DOC-26 OQ-PRC-02/19. |
| 0.6 | 16 Desember 2026 | TA-07b (role baru ACCOUNTING_MANAGER) dan TA-08 (voucher alokasi antar-PT otomatis) terjawab; A10, B2, §3.1, §8. Dokumen turunan: DOC-09, 10, 11, 12, 18, 19, 20, 22, 24 (WFT-05, WFT-07, WFT-08), 26, Kartu Inventory, Kartu P2P, glosarium. |
| 0.7 | 16 Desember 2026 | Audit menyeluruh: §6 hold diberi kolom Jenis dan Menunggu, HD-07–HD-10 baru; §7 disusun ulang menjadi Keputusan (7.1), Data (7.2), Sudah terjawab (7.3), dan rujukan pertanyaan terbuka lain di dokumen (7.4) dengan duplikat digabung; TA-14–TA-23 baru; TA-09 dipecah (penyetuju → TA-14, slot BPJS → TA-15); §8 temuan audit; baris AL-24, AL-31, dan inventaris #6 diselaraskan. |
| 0.8 | 16 Desember 2026 | §8: empat temuan audit dikerjakan (RTM FR-PU-016–031, US-PU-016–030, matriks akses DOC-22 §C, data role Mockup, atribut BANK_ACCOUNT DOC-06). |
| 0.9 | 16 Desember 2026 | §7.1/§7.2 diurutkan per divisi. Seluruh akun Usulan sampai workshop COA: TA-16 dipindah ke Data; slot akun di TA-15, TA-18, TA-21, TA-23 dipindah ke agenda workshop COA (TA-01); bagian Keputusan hanya lingkup/perilaku sistem. |
| 0.10 | 16 Desember 2026 | §7.1 dipecah menjadi 7.1.1 Lingkup go-live (TA-15, TA-20, TA-21, TA-23) dan 7.1.2 Alur dan aturan proses (TA-06, TA-10, TA-12, TA-14, TA-17, TA-18, TA-19, TA-22), tetap per divisi. |
| 0.11 | 16 Desember 2026 | Jawaban atasan: K1 lingkup go-live (TA-15, 20, 21, 23 di luar go-live), K2 amortisasi otomatis (TA-19), K3 pembuat voucher non-PO = Finance (TA-22), K4 penyetuju non-PO staf → SPV → DBO (TA-14 sebagian); TA-06 sedang ditanyakan; TA-17 perlu penjelasan ulang; TA-18 di-hold (HD-11); TA-24 baru; agenda workshop COA disesuaikan; §8 |
| 0.11.1 | 17 Desember 2026 | AL-35: laporan arus kas belum ada di baseline (sebelumnya tertulis P0) (DOC-14 §3.68). |
| 0.12 | 17 Desember 2026 | §5.1 K5–K23 dari jawaban 17 Des 2026; §5.2, §6, §7 disusun ulang (konfirmasi usulan, contoh yang dibutuhkan), §8 (DOC-14 §3.70). |
| 0.13 | 17 Desember 2026 | K18, K19, K21, K22, K23 diputuskan mengikuti standar industri; §5.1 dasar standar dan aturan pembatalan properti; TA-12, TA-24 dan bagian booking fee TA-06 ditutup; §8 (DOC-14 §3.71). |
| 0.14 | 17 Desember 2026 | K24: fitur uang muka pelanggan ditunda, beserta cara sementara (usulan) (DOC-14 §3.72). |
| 0.14.1 | 17 Desember 2026 | §2 AL-31: OQ-FIN-35 sudah ditutup (DOC-14 §3.73). |
| 0.14.2 | 18 Desember 2026 | §7.4: WF-GAP-06 dihapus karena tidak relevan lagi sejak semua MR disetujui PM (DOC-24); §8 mencakup K24 dan status penanda `APPROVAL_*` di DOC-06 (DOC-14 §3.75). |
| 0.15 | 18 Desember 2026 | K25: Treasury Grup adalah role wadah, di Isykariman dipegang Finance HO; K26: pembatasan transaksi per project lewat CFG-P08 (rincian Usulan); §8 (DOC-14 §3.76). |
| 0.16 | 18 Desember 2026 | K27: cabang = sub-project di bawah Project; A4, B4 diubah; HD-08 ditutup; TA-13 dan §8 (DOC-14 §3.77). |
| 0.17 | 19 Desember 2026 | K28: satu database per tenant + `erp_master` (ADR-001 `miftah_branch`); §8 daftar penyelarasan (DOC-14 §3.78). |
| 0.17.1 | 19 Desember 2026 | §8: penyelarasan K28 selesai di 18 dokumen; sisa pertanyaan teknis dicatat (DOC-14 §3.79). |
| 0.18 | 19 Desember 2026 | K29: lingkup sampai go-live hanya F&A, Procurement, Sales, Inventory untuk Isykariman; core fitur produk lini bisnis lain setelah go-live; §1; §4 butir 1 terjawab (DOC-14 §3.80). |
