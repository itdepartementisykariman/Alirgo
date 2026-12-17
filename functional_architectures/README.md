# As Reference · ERP Isykariman

**Revisi 16 Desember 2026** · [Reference PM](../Reference%20PM) · [README PM](../Reference%20PM/README) · [Dokumen sumber ERP](../DOC) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md)

Panduan ini menyatukan kebutuhan Alirgo dari PM dengan rancangan ERP Isykariman. Mulai dari nomor AL untuk menelusuri fitur hingga kontrak dan pengujiannya. Untuk persiapan rilis Finance, mulai dari [monitoring](07-monitoring-finance-accounting.md) dan [kriteria penerimaan](06-backlog-dan-qa.md#kriteria-penerimaan).

| Urutan PM | Isi | Kapan digunakan |
|---|---|---|
| [01 · Katalog fitur](01-katalog-fitur.md) | 42 ID AL beserta rute, bukti, keputusan dan tahap. Pemetaan awal terdiri dari 10 fitur inti, 12 adaptasi dan 20 perluasan. | Menetapkan cakupan dan memilih tiket. |
| [02 · Alur dan aturan](02-alur-dan-aturan.md) | Status, formula, jurnal, efek pada stok dan kas, contoh hitung serta enam modul terperinci. | Memeriksa proses, pengecualian dan pemilik dokumen. |
| [03 · Arsitektur dan data](03-arsitektur-dan-data.md) | Keputusan lintas acuan, resolusi tenant, struktur aplikasi, akses, operasi, kamus entitas dan usulan tabel. | Meninjau batas modul, relasi dan integritas transaksi. |
| [04 · Kontrak API](04-kontrak-api.md) | 15 kelompok AL dan operasi lintas modul, permintaan, respons, versi, idempotensi dan integrasi. | Menyelaraskan frontend, backend dan tes kontrak. |
| [05 · Desain UI](05-desain-ui.md) | Navigasi, shadcn/ui, AG Grid, formulir, tindakan dan kondisi pemulihan untuk seluruh ID AL. | Meninjau rancangan layar dan akses per peran. |
| [06 · Backlog dan QA](06-backlog-dan-qa.md) | W0–W5, 25 kelompok penerimaan PM, keputusan D-01–08, tujuh uji isolasi dan sembilan uji Finance tambahan. | Menyusun tiket, menerima hasil dan memeriksa bukti. |
| [07 · Monitoring Finance & Accounting](07-monitoring-finance-accounting.md) | Jam per PIC, batas waktu, jalur kritis, risiko dan bukti cutover. | Meninjau target 29 Maret dan checkpoint 31 Maret 2027. |

### Akses langsung ke enam modul

Rincian dari enam berkas awal berada di bagian 02. Gunakan tautan baru berikut saat merujuk dari tiket.

| Modul | Rujukan cepat |
|---|---|
| [Accounting](02-alur-dan-aturan.md#accounting) | Voucher, AR/AP, bank, tutup buku, EDC, settlement, pencairan dan akuntansi produksi. |
| [Sales](02-alur-dan-aturan.md#sales) | Penawaran sampai pelunasan, retur, POS, penjualan daring dan pemesanan jasa. |
| [Purchase](02-alur-dan-aturan.md#purchase) | MR, PO, penerimaan, verifikasi tagihan, belanja langsung dan biaya perolehan. |
| [Inventory / Stock / Warehouse](02-alur-dan-aturan.md#inventory) | Saldo, mutasi, transit, batch, valuasi, opname serta transfer antar-project dan antar-PT. |
| [Workflow](02-alur-dan-aturan.md#workflow) | Persetujuan bertingkat, pemisahan peran dan migrasi bertahap menuju usulan DOC-24. |
| [Manufacture](02-alur-dan-aturan.md#manufacture) | BOM, SPKP, jam mesin dan tenaga kerja, WIP, kalkulasi HPP dan varians. |

## Batas validasi

Acuan PM pada [revisi d514031](https://github.com/itdepartementisykariman/ERP_Architectures/tree/d5140315692c1c6305bffcc3a93186ed6840186a/Reference%20PM) merekam observasi satu sesi pada 11 Desember 2026. **T** menunjukkan kontrol atau layar terlihat. **P** menunjukkan cakupan parsial dari panduan atau akses terbatas. **U** adalah usulan. Bukti tersebut belum memastikan keberhasilan simpan, rumus, perangkat, hak peran lain, integrasi eksternal atau alur berbayar. Seluruh ID masuk cakupan. Fitur P memerlukan konfirmasi aturan dan akses sebelum aktivasi.

- [05-desain-ui milik PM](../Reference%20PM/05-desain-ui) berisi salinan kontrak API yang identik dengan [04-kontrak-api](../Reference%20PM/04-kontrak-api) saat revisi ini disusun. Karena itu, spesifikasi UI di sini merupakan usulan berdasarkan README, katalog, alur, QA dan DOC-09/15/16/22.
- ADR-001 menentukan isolasi dan pemulihan. Keputusan DOC menentukan stack, kepemilikan dokumen, struktur organisasi, presisi dan relasi lokal. [Daftar keputusan](03-arsitektur-dan-data.md#keputusan-desain) menjelaskan penyesuaian terhadap contoh PM. Gunakan DOC-14 untuk memeriksa status persetujuan dokumen.
- [Kamus entitas](03-arsitektur-dan-data.md#kamus-entitas-doc) membedakan 148 entitas beratribut serta satu batas konseptual dari sembilan tabel usulan workflow. [76 tabel tambahan](03-arsitektur-dan-data.md#rancangan-tabel-tambahan) adalah rancangan logis untuk menutup kebutuhan PM. Persetujuan DDL dan implementasi tetap terpisah.
- Mulai dari W0 lalu W1. Satu alur harus bisa ditelusuri dari izin dan sumber data ke UI, jurnal bila relevan, serta hasil uji. Progres Finance yang tersedia berlaku per 11 Desember 2026. Tidak ada perubahan baseline Gantt atau keputusan go-live dalam revisi ini.

## Contoh penelusuran tiket

**AL-24 · Penerimaan parsial.** Dari [katalog](01-katalog-fitur.md#katalog-stok-pembelian-produksi) pilih proses penerimaan. Tinjau [alur pengadaan](02-alur-dan-aturan.md#alur-pengadaan), cek PURCHASE_RECEIPT dan dampak ke stok pada [model data](03-arsitektur-dan-data.md#pemetaan-agregat), lalu gunakan [contoh kontrak](04-kontrak-api.md#contoh-uji-kontrak-penerimaan) untuk layar SCR-51 pada [matriks UI](05-desain-ui.md#matriks-layar). [Kriteria uji](06-backlog-dan-qa.md#cara-memecah-tiket) memeriksa sisa PO empat unit setelah enam dari sepuluh diterima, termasuk saat permintaan diulang.

## Peran dan prioritas tinjauan

| Tim | Tanggung jawab |
|---|---|
| Pemilik, PM dan manajemen | Tetapkan peran, cakupan modul dan keputusan D-01–08. Periksa bukti Finance dan kapasitas PIC. |
| Sales dan kasir | Kelola pelanggan, penawaran, pesanan, shift, pembayaran dan retur sesuai otorisasi. Lihat status faktur dari Accounting. |
| Purchasing, gudang dan produksi | Pastikan kebutuhan, pemilihan pemasok, penerimaan, pengiriman, opname, WIP dan hasil dapat ditelusuri. |
| Finance, Accounting dan Treasury | Tinjau pembuat Payment Entry (OQ-FIN-08), pemisahan persetujuan DBO (OQ-FIN-34), akun default, saldo pembuka dan rekonsiliasi. |
| Operator kanal, HR dan pegawai | Uji koneksi dan persetujuan penerima, pembatasan portal, koreksi presensi serta hak akses slip. |
| Engineering dan QA | Uji dua tenant terisolasi, dua PT dalam satu tenant, idempotensi, perubahan hak dan pemulihan sebelum pelepasan. |

## Peta seluruh DOC

Versi mengikuti kepala dokumen saat penyusunan. Angka di kolom terakhir menautkan penerapan utama di folder ini.

| Sumber | Versi | Pokok yang digunakan | Bagian |
|---|---|---|---|
| [DOC-01](../DOC/DOC-01_BRD_Business-Requirements.md) | 0.9 | Kebutuhan bisnis grup, masalah Finance dan batas tujuan hasil. | [01](01-katalog-fitur.md), [02](02-alur-dan-aturan.md), [06](06-backlog-dan-qa.md) |
| [DOC-02](../DOC/DOC-02_SRS_Accounting-System-Requirements.md) | 0.9 | Persyaratan akuntansi, kontrol saldo, isolasi dan operasi nonfungsional. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md), [06](06-backlog-dan-qa.md) |
| [DOC-03](../DOC/DOC-03_US_User-Stories-Acceptance-Criteria.md) | 0.9 | Cerita pengguna menurut peran dan kondisi penerimaan. | [01](01-katalog-fitur.md), [05](05-desain-ui.md), [06](06-backlog-dan-qa.md) |
| [DOC-04](../DOC/DOC-04_RTM_Requirement-Traceability-Matrix.md) | 0.9 | Penelusuran kebutuhan bisnis, fitur dan skenario uji. | [01](01-katalog-fitur.md), [06](06-backlog-dan-qa.md) |
| [DOC-05](../DOC/DOC-05_PF_Process-Flow-As-Is-To-Be.md) | 0.6.1 | Alur berjalan dan target untuk membedakan langkah manual dari proses usulan. | [02](02-alur-dan-aturan.md), [06](06-backlog-dan-qa.md) |
| [DOC-06](../DOC/DOC-06_ERD_Accounting-Data-Model.md) | 0.9 | Entitas kendali, organisasi, GL, kalender, audit, pelaporan dan rekonsiliasi. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md) |
| [DOC-07](../DOC/DOC-07_DIAG_System-Diagrams.md) | 0.6 | Urutan interaksi aktor, layanan, persetujuan dan integrasi. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md) |
| [DOC-08](../DOC/DOC-08_DIAG_System-Diagrams-Simple.md) | 0.5.2 | Diagram ringkas untuk memeriksa batas peran dan serah terima antarproses. | [02](02-alur-dan-aturan.md), [05](05-desain-ui.md) |
| [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) | 0.10 | Spesifikasi FD-01–41, layar, validasi dan pemilik posting. | [01](01-katalog-fitur.md), [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md), [05](05-desain-ui.md) |
| [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) | 0.9 | Parameter CFG, akun bawaan, pembulatan, toleransi dan pembatasan. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [06](06-backlog-dan-qa.md), [07](07-monitoring-finance-accounting.md) |
| [DOC-11](../DOC/DOC-11_SOP_User-Manual.md) | 0.8 | Langkah operator, penanganan pengecualian dan bahan UAT. | [02](02-alur-dan-aturan.md), [05](05-desain-ui.md), [06](06-backlog-dan-qa.md) |
| [DOC-12](../DOC/DOC-12_EHG_Engineering-Handover-Guide.md) | 0.8 | Serah terima teknis, pola transaksi, operasi dan tes TEN-01–07. | [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md), [06](06-backlog-dan-qa.md), [07](07-monitoring-finance-accounting.md) |
| [DOC-13](../DOC/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) | 1.5.3 | Hierarki ORG, BU, project, PT, penugasan efektif dan cakupan laporan. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [05](05-desain-ui.md) |
| [DOC-14](../DOC/DOC-14_REG_Document-Register.md) | 2.19 | Register versi dan status dokumen yang mengatur rujukan desain. | [01](01-katalog-fitur.md), [06](06-backlog-dan-qa.md) |
| [DOC-15](../DOC/DOC-15_DASH_Dashboard-Gap-Analysis.md) | 1.3 | Dashboard grup, konsistensi indikator, cakupan dan drill-down. | [01](01-katalog-fitur.md), [05](05-desain-ui.md) |
| [DOC-16](../DOC/DOC-16_MOCK_Mockup-Isykariman-Alignment.md) | 1.4 | Penyelarasan mockup dengan struktur organisasi dan navigasi. | [03](03-arsitektur-dan-data.md), [05](05-desain-ui.md) |
| [DOC-17](../DOC/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md) | 0.4 | Stack TypeScript, NestJS, Kysely, React, PostgreSQL, deployment dan pool. | [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md) |
| [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) | 0.3.3 | Kebutuhan bisnis Sales, Purchase dan persediaan, termasuk kontrol pemisahan tugas. | [01](01-katalog-fitur.md), [02](02-alur-dan-aturan.md), [04](04-kontrak-api.md), [06](06-backlog-dan-qa.md) |
| [DOC-19](../DOC/DOC-19_MDC_Master-Data-Catalog.md) | 0.3.3 | Katalog master barang, satuan, mitra, harga, akun dan lokasi. | [01](01-katalog-fitur.md), [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md) |
| [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md) | 0.3 | ERD operasional, baris dokumen, pembayaran, valuasi dan relasi ke GL. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md) |
| [DOC-21](../DOC/DOC-21_GLOS_Glossary-ID-dan-Peta-Dokumen.md) | 1.6 | Glosarium istilah lintas dokumen dan pemetaan istilah organisasi. | [01](01-katalog-fitur.md), [02](02-alur-dan-aturan.md) |
| [DOC-22](../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md) | 0.3.3 | Menu, matriks akses, pintasan, hak granular dan integrasi. | [01](01-katalog-fitur.md), [04](04-kontrak-api.md), [05](05-desain-ui.md), [06](06-backlog-dan-qa.md) |
| [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md) | 0.4 | Review proses Finance, kesenjangan, pertanyaan terbuka dan kebutuhan bukti. | [02](02-alur-dan-aturan.md), [06](06-backlog-dan-qa.md), [07](07-monitoring-finance-accounting.md) |
| [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md) | 0.2 | Usulan aturan, transisi, delegasi, tabel dan migrasi workflow lintas modul. | [02](02-alur-dan-aturan.md), [03](03-arsitektur-dan-data.md), [04](04-kontrak-api.md), [06](06-backlog-dan-qa.md) |

Untuk meninjau model sumber, buka [register dokumen](../DOC/DOC-14_REG_Document-Register.md), [ERD Viewer](../DOC/ERD-Viewer.html) atau [peta arsitektur](../DOC/20261209-PETA-ARSITEKTUR-ERD-AKUNTING-ISYKARIMAN.html). Berkas HTML interaktif dapat diunduh dan dibuka secara lokal.
