# Document Register dan Riwayat Versi

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Aktif. Diperbarui setiap kali dokumen atau file proyek berubah |
| Versi | 2.151 |
| Tanggal | 31 Desember 2026 |
| Pemilik | System Analyst / Functional Consultant |

> Register ini adalah **sumber tunggal** untuk mengetahui versi terkini setiap dokumen dan file proyek, apa yang berubah di setiap versi, dan di mana versi lama disimpan. Rincian perubahan per dokumen tetap ada di bagian "Riwayat perubahan" masing-masing dokumen.

---

## 1. Daftar dokumen dan file (versi terkini)

**Letak file** (sejak 29 Desember 2026, §3.110). Tabel di bawah menulis nama file saja; foldernya sebagai berikut.

| Folder | Isi |
|---|---|
| `DOC/00-Register-dan-Peta/` | DOC-14, DOC-21, Panduan Review (FILE-18), peta (FILE-16, FILE-17) |
| `DOC/01-Keputusan-dan-Pertanyaan/` | DOC-23, DOC-25, DOC-26, daftar pertanyaan, permintaan keputusan, lembar telaah SQL, usulan WO, FILE-09, FILE-10 |
| `DOC/02-Kebutuhan/` | DOC-01, DOC-02, DOC-03, DOC-04, DOC-18 |
| `DOC/03-Proses-dan-Alur/` | DOC-05, DOC-07, DOC-08; `Kartu-Alur/`: FILE-11–FILE-15, FILE-19, `kartu-glosarium.js`, `GFC/` |
| `DOC/04-Rancangan-Fungsional/` | DOC-09, DOC-13, DOC-15, DOC-16, DOC-22, DOC-24, mockup (FILE-02, FILE-08), usulan Voucher Pengeluaran |
| `DOC/05-Model-Data/` | DOC-06, DOC-19, DOC-20, ERD (FILE-04, FILE-05, FILE-07), FILE-06 |
| `DOC/06-Teknis/` | DOC-12, DOC-17, ADR-001, FILE-20 |
| `DOC/07-Konfigurasi-dan-SOP/` | DOC-10, DOC-11, Daftar Pengaturan |
| `DOC/` | DOC-00 dan `tools/` |
| `Arsip/` | FILE-01, `Technical Side/`. Berbeda dari folder `archive/` di §4, yang tidak ikut di repositori |

### 1.1 Dokumen

| ID | File | Judul | Versi | Tanggal | Status | Pembaca utama |
|---|---|---|---|---|---|---|
| DOC-00 | `README.md` | Panduan folder: mulai dari sini, file mana untuk kebutuhan apa | — | 29 Des 2026 | Aktif | Semua |
| DOC-01 | `Kebutuhan-Bisnis_DOC-01.md` | Business Requirements Document (BRD) — Akuntansi + Operasional (§6.2 usulan BREQ-026–033) | 0.8.30 | 31 Des 2026 | Draft | Sponsor, Finance, Product Owner |
| DOC-02 | `Kebutuhan-Sistem-Accounting_DOC-02.md` | Spesifikasi Kebutuhan Sistem (SRS, FRD induk; indeks FR operasional §6.8) | 0.8.30 | 31 Des 2026 | Draft | Product Owner, System Analyst, Engineering |
| DOC-03 | `User-Story-dan-Kriteria-Uji_DOC-03.md` | User Stories dan Acceptance Criteria (termasuk US-MD/SL/PU/ST/IN) | 0.13.38 | 31 Des 2026 | Draft | Product Owner, QA, Engineering |
| DOC-04 | `Matriks-Keterlacakan_DOC-04.md` | Requirement Traceability Matrix (RTM) | 0.8.53 | 31 Des 2026 | Draft | QA, System Analyst |
| DOC-05 | `Alur-Proses-Lama-dan-Baru_DOC-05.md` | Process Flow As-Is / To-Be (termasuk §6C modul operasional, §2.6 As-Is Finance) | 0.7.15 | 31 Des 2026 | Draft (As-Is Finance sebagian, belum divalidasi) | Finance, Product Owner |
| DOC-06 | `Model-Data-Accounting_DOC-06.md` | ERD dan Model Data Logis — Accounting | 0.9.29 | 31 Des 2026 | Draft. Versi draw.io: FILE-04 (dibangun ulang 17 Des 2026, §3.70) | Architecture, Engineering |
| DOC-07 | `Diagram-Sistem-Lengkap_DOC-07.md` | Diagram Sistem — Versi Detail | 0.6.10 | 31 Des 2026 | Draft | Engineering, System Analyst |
| DOC-08 | `Diagram-Sistem-Ringkas_DOC-08.md` | Diagram Sistem — Versi Ringkas (UML) | 0.6.2 | 30 Des 2026 | Draft | Semua pembaca |
| DOC-09 | `Spesifikasi-Fungsional_DOC-09.md` | Functional Specification (FSD) / Solution Design (termasuk FD-34–FD-41, SCR-40–SCR-58) | 0.61 | 31 Des 2026 | Draft | Product Owner, Finance, Engineering |
| DOC-10 | `Buku-Kerja-Konfigurasi_DOC-10.md` | Configuration Workbook / Setup Guide (termasuk §2.R CFG-SL/PU/ST) | 0.22.38 | 31 Des 2026 | Draft | Tim implementasi, Finance Admin |
| DOC-11 | `SOP-dan-Panduan-Pengguna_DOC-11.md` | SOP / User Manual (termasuk SOP-27–SOP-40; SOP-34–40 draft) | 0.13.55 | 31 Des 2026 | Draft | Pengguna Finance, Sales, Purchasing, Gudang |
| DOC-12 | `Panduan-Engineering_DOC-12.md` | Engineering Handover Guide (pintu masuk developer; §11 butir Perlu konfirmasi/Ditahan) | 0.11.23 | 31 Des 2026 | Draft, siap dibaca developer dengan catatan §11 | Tim Fullstack Engineering |
| DOC-13 | `Struktur-Organisasi_DOC-13.md` | Catatan Teknis Struktur Organisasi Berjenjang (D-ORG-01–19) | 1.7.6 | 31 Des 2026 | **Disetujui**, diterapkan ke baseline | Product Owner, Finance, Engineering |
| DOC-14 | `Daftar-Versi-Dokumen_DOC-14.md` | Document Register dan Riwayat Versi (dokumen ini) | 2.151 | 31 Des 2026 | Aktif | Semua |
| DOC-15 | `Analisis-Dashboard-Grup_DOC-15.md` | Analisis Kesenjangan dan Spesifikasi Dashboard Konsol Grup | 1.2.3 | 19 Des 2026 | **Disetujui**, diterapkan ke baseline | Product Owner, Finance, Engineering |
| DOC-16 | `Penyelarasan-Mockup_DOC-16.md` | Penyelarasan Mockup ISYKARIMAN GROUP dengan Rancangan (COA tunggal lengkap §4.2) | 1.4.4 | 17 Des 2026 | Diterapkan ke baseline. OQ-IKG tertutup | Product Owner, Finance, Engineering |
| DOC-17 | `Blueprint-dan-Tech-Stack_DOC-17.md` | Solution Blueprint dan Tech Stack (TRD utama) | 0.6.5 | 31 Des 2026 | Draft. T1–T7 ditetapkan sebagai baseline (dapat ditinjau TSE) | Technical Solution Engineer, Tech Lead |
| DOC-18 | `Kebutuhan-Modul-Operasional_DOC-18.md` | Spesifikasi Kebutuhan Modul Operasional: Sales, Purchase, Gudang/Stok, Inventory (87 FR, termasuk SPK, Voucher Pengeluaran, dan pengeluaran non-PO) | 0.9.48 | 31 Des 2026 | Draft, keputusan ditetapkan | Product Owner, Sales, Purchasing, Gudang, Finance, Engineering |
| DOC-19 | `Katalog-Master-Data_DOC-19.md` | Katalog Master Data (54 master, padanan ERPNext/Odoo, D-OPS-01–10) | 0.5.34 | 31 Des 2026 | Draft, keputusan ditetapkan | Product Owner, Data Owner, Finance, Engineering |
| DOC-20 | `Model-Data-Operasional_DOC-20.md` | ERD dan Model Data Logis — Modul Operasional (SA-12–SA-20, 103 entitas; §4.6A entitas usulan procurement) | 0.4.40 | 31 Des 2026 | Draft, baseline model logis. Versi draw.io: FILE-07 | Architecture, Engineering |
| DOC-21 | `Glosarium_DOC-21.md` | Glosarium kode ID (±80 awalan), peta dokumen BRD/FRD/TRD, konvensi nama file | 1.9.9 | 30 Des 2026 | Aktif | Semua |
| DOC-22 | `Peta-Menu-dan-Hak-Akses_DOC-22.md` | Peta menu, fitur per menu, kaitan antar modul, alur integrasi, matriks hak akses (acuan Odoo/ERPNext/Accurate) | 0.10.23 | 31 Des 2026 | Draft; usulan ditetapkan, F-08–F-10 terbuka | Product Owner, UI/UX, Finance, Engineering, QA |
| DOC-23 | `Review-Proses-Finance_DOC-23.md` | Finance & Accounting Business Process Review: As-Is Finance, masalah, kesenjangan terhadap baseline, usulan BREQ-026–033, OQ-FIN-01–34 | 0.8.8 | 31 Des 2026 | Draft discovery, **belum disetujui** | Finance, Accounting, Product Owner, Management |
| DOC-24 | `Usulan-Modul-Workflow_DOC-24.md` | Rancangan Modul Workflow berpola Frappe Workflow: celah rancangan persetujuan saat ini, keputusan usulan D-WF, FR-WF, template WFT-01–16, OQ-WF-01–12 | 0.9.20 | 31 Des 2026 | Draft; **modul dipilih 17 Des 2026**, rancangan rinci masih ditinjau | Product Owner, Finance, Engineering |
| DOC-25 | `Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md` | Register telaah AL-20..35, inventaris wadah 7 objek data, keputusan gap wadah, hold, dan pertanyaan ke atasan (subtugas 1.2.1) | 0.87 | 31 Des 2026 | Siap review | System Analyst, Finance |
| DOC-26 | `Notulen-Procurement-15-Des-2026_DOC-26.md` | Notulen Meeting Procurement 15 Des 2026: alur material dan SPK, matriks persetujuan, Voucher Pengeluaran, OQ-PRC-01–20 | 1.11 | 31 Des 2026 | Final notulen; butir Perlu konfirmasi/Hold belum mengikat | Procurement, Finance, Product Owner, System Analyst |
| — | `UAT-Test-Scripts.md` | UAT Test Scripts | — | — | **Ditunda** atas permintaan, belum dibuat | QA, Finance |

### 1.2 File presentasi, mockup, dan alat

| ID | File | Isi | Versi | Tanggal | Catatan |
|---|---|---|---|---|---|
| FILE-01 | `Client-Presentation-Accounting.html` | Deck presentasi untuk PIC Finance calon klien (21 slide) | 0.2 | 1 Des 2026 | **USANG** (ditandai 9 Des 2026, banner merah di slide sampul). Masih memuat Sub BU/BDO; belum memuat COA tunggal, jurnal antar-PT, modul operasional, multi-bahasa, DBO sebagai role. Jangan dipakai sebagai acuan build; pakai DOC-12 dan FILE-06 |
| FILE-02 | `Mockup-Organisasi-dan-Accounting.html` | Mockup interaktif ISYKARIMAN GROUP: dashboard konsol, COA tunggal, alur AR/AP, jurnal manual dan antar-PT, pengaturan (data simulasi) | 0.8.1 | 17 Des 2026 | Versi tercantum di banner dan `<meta name="version">` |
| FILE-03 | `System-Diagrams.html` | Viewer seluruh diagram, tabel kode ACC-VAL dan SoD | — | **Dihapus 8 Des 2026** atas permintaan pengguna | Diagram dibaca langsung di DOC-07/DOC-08. Salinan terakhir di `archive/2026-12-07_sebelum-rename-doc-prefix/`. TOOL-01/TOOL-02 tidak dipakai lagi; menjalankannya akan membuat file ini kembali |
| FILE-04 | `ERD-Accounting.drawio` | ERD Accounting untuk draw.io / diagrams.net: 13 halaman, satu per area data | *generated* | 17 Des 2026 (ERD 0.8.5) | **Jangan diedit manual** (perubahan akan tertimpa). Bangun ulang dengan TOOL-08 (`tools/build_erd_drawio.py`). **Belum memuat SA-20** (DOC-20 0.4, DOC-06 0.9.2; §3.82). |
| FILE-07 | `ERD-Operasional.drawio` | ERD modul operasional untuk draw.io: 10 halaman (SA-12–SA-19, tingkat tinggi, §4.6A usulan procurement) | *generated* | 17 Des 2026 (DOC-20 0.3.7) | **Jangan diedit manual.** TOOL-08: `python3 -I tools/build_erd_drawio.py Model-Data-Operasional_DOC-20.md ERD-Operasional.drawio <timestamp>`. **Belum memuat SA-20** (DOC-20 0.4, DOC-06 0.9.2; §3.82). |
| TOOL-01 | `tools/Build-DiagramViewer.ps1` | Script pembangun viewer | 0.5 | 7 Des 2026 | Sumber ditambah DOC-18 dan DOC-20 |
| FILE-05 | `ERD-Viewer.html` | Viewer ERD interaktif di browser, tanpa internet: Accounting 0.8.5 + Operasional 0.3.7, 23 area, 151 entitas (150 tabel + TENANT_SCHEMA konseptual), 455 relasi, pencarian tabel/kolom, panel kolom dan relasi | *generated* | 17 Des 2026 | **Jangan diedit manual.** Bangun ulang dengan TOOL-08 (`tools/build_erd_viewer.py`). Cara utama membaca ERD. **Belum memuat SA-20** (DOC-20 0.4, DOC-06 0.9.2; §3.82). |
| FILE-06 | `Peta-Arsitektur-dan-ERD-Accounting.html` | Presentasi sistem format standar tim: perubahan sejak 7 Des (DOC-22, multi-bahasa, DBO, DOC-23) dan riwayat 6→7 Des, flowchart alur dan persetujuan (6 alur + tabel siapa menyetujui apa, termasuk Payment Entry dan pengajuan DBO), papan ERD Akuntansi 0.7 + Operasional 0.2.1 (143 tabel, 569 FK, 0 FK tanpa tujuan), katalog, temuan, butir Perlu konfirmasi/Ditahan | *generated* + teks manual | 9 Des 2026 | Data tabel diperbarui dari ERD 0.7/0.2.1; teks bagian 00, 01-G, dan 04 diperbarui manual karena TOOL-06 tidak ada di repositori. Versi sebelumnya `20261207-…` ada di riwayat Git |
| TOOL-06 | `tools/Build-PetaArsitektur.ps1` + `tools/peta-arsitektur.template.html` | Script dan template pembangun FILE-06; template mengikuti dokumen acuan tim (Peta Arsitektur GFC, 3 Des 2026) | 0.2 | 7 Des 2026 | Membaca DOC-06 + DOC-20; FK berperan diselesaikan dari keterangan kolom. Script disimpan UTF-8 dengan BOM |
| TOOL-04 | `tools/Build-ErdViewer.ps1` + `tools/erd-viewer.template.html` | Script dan template pembangun ERD-Viewer.html | 0.2 | 7 Des 2026 | Membaca DOC-06 + DOC-20 |
| FILE-09 | `Review-Proses-Finance-8-Des-2026.html` | Versi bergambar DOC-23: swimlane Cash In, Cash Out, perubahan lahan, penerimaan Gym; siklus bayar harian; matriks kesenjangan dengan filter dan pop-up rincian; tanpa internet | 0.4 | 9 Des 2026 | Ditulis tangan dari DOC-23. Bila berbeda, DOC-23 yang berlaku |
| FILE-10 | `Daftar-Pertanyaan-Finance-8-Des-2026.html` | Lembar kerja meeting lanjutan Finance & Accounting: 32 pertanyaan (DOC-23 §7) di bagian A–E per prioritas, jawaban bisa diisi, disalin, dicetak; tanpa internet | 0.4 | 9 Des 2026 | Jawaban tersimpan di browser pengguna saja; hasil dicatat ke DOC-23 |
| FILE-11 | `Kartu-Alur-P2P-MR-to-Accounting.html` | Kartu alur Procure to Pay (5 kartu): A pengadaan dari Purchase Request (disetujui PM), PO (SPV, Kepala Procurement ≥ CFG-PU10), pengiriman vendor, Material On-Site, PI dengan COA dadakan, Voucher Pengeluaran, PE, bank, tutup buku; B belanja langsung / pengeluaran non-PO (barang di atas CFG-PU02 dan biaya di atas CFG-PU13 dengan alasan wajib, K85) dengan Voucher Pengeluaran; C retur pembelian dan debit note; D perbandingan alur procurement lama vs baru (meeting 15 Des 2026); E bayar termin kontraktor dan potong PPh (DOC-25 K48) | — | 31 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. Dirujuk DOC-10 (CFG-PU10–PU12) dan DOC-18 §5.3. |
| FILE-12 | `Kartu-Alur-O2C-Penjualan.html` | Kartu alur Order to Cash (3 kartu): A penjualan resmi Quotation, SO, DN, SI, PE, bank; B penjualan kounter dan uang muka pelanggan (2123); C retur penjualan dan credit note | — | 29 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-13 | `Kartu-Alur-Inventory-Persediaan.html` | Kartu alur persediaan (4 kartu): A pemakaian barang, penerimaan lain, pesan ulang otomatis; B transfer stok antar-project (1190) dan antar-PT berpasangan (P1); C stock opname, saldo awal (3900), repost valuasi mundur; D bahan bangunan dibagi ke unit (DOC-25 K44, K45) | — | 31 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-14 | `Kartu-Alur-R2R-Accounting.html` | Kartu alur Record to Report (4 kartu): A jurnal manual, approval FD-09, reversal; B jurnal antar-PT berpasangan (1130/2140) dan alokasi biaya bersama; C tutup periode bulanan dan reopen (FD-14); D saldo awal go-live (DOC-25 K46, K49) | — | 31 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-15 | `Kartu-Alur-Treasury-Kas-Bank.html` | Kartu alur treasury (2 kartu): A rekonsiliasi bank terpusat; B pemindahan dana antar-project di rekening bersama (1190) dan rekonsiliasi penerimaan unit/gym (discovery DOC-23) | — | 29 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-19 | `Kartu-Alur-Properti-Penjualan-Unit.html` | Kartu alur penjualan unit properti (5 kartu): A dari proyek disetujui sampai lunas; B keep, diskon, booking; C uang masuk; D pembatalan dan pengembalian uang; E perubahan harga | — | 31 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan: DOC-25 K19, K30–K40, K50, K53, K54, K56, K82 dan Property Modul 07. Layar SCR-68 sampai SCR-73. Memakai `kartu-glosarium.js`. |
| FILE-20 | `Alirgo-ERP-Isykariman.html` | Halaman arsitektur satu file, tanpa internet: ringkasan, fitur, penjualan unit, arsitektur, ERD, 12 alur bisnis, API, rancangan layar, go-live dan uji, keputusan K, pertanyaan terbuka, serta 20 dokumen yang dapat dibaca dan dicari | *generated* | 31 Des 2026 (sampai K98; K62 masih Usulan) | **Jangan diedit manual.** Bangun ulang dengan TOOL-11 setelah keputusan atau dokumen sumbernya berubah. |
| — | `kartu-glosarium.js` | Skrip bersama FILE-11–FILE-15 dan FILE-19: kamus kode rujukan (arti dan lokasi dokumen) untuk tooltip, serta pembagian kode umum lintas kartu dan kode khusus satu kartu | — | 31 Des 2026 | Tidak diberi versi. Arti dan lokasi kode ditulis manual di dalam skrip. |
| FILE-16 | `Peta-Pengetahuan-ERP.html` | Peta pengetahuan interaktif: konsep besar → seri kode → butir, definisi dan relasi antar-butir, istilah, entitas ERD, role, permission, akun; Kartu Alur sebagai swimlane; cek dukungan dokumen per langkah alur (12 jenis: kebutuhan, layar, aturan, validasi, data, akses, kontrol, konfigurasi, akun, uji, panduan, terbuka); audit otomatis | *generated* | 17 Des 2026 | **Jangan diedit manual.** TOOL-09. Satu file, data tertanam; buka langsung di browser tanpa server dan tanpa internet. |
| FILE-17 | `Peta-Koneksi-Repo.html` | Peta koneksi antar-file repo: siapa merujuk siapa, versi dan status tiap file dari register ini | *generated* | 17 Des 2026 | **Jangan diedit manual.** TOOL-09. |
| FILE-18 | `Panduan-Review.md` | Panduan review: pembagian dua repo, padanan file lama dan baru, urutan review, dan cara memasukkan hasilnya | 1.1 | 29 Des 2026 | Aktif, alur review berstatus usulan |
| FILE-08 | `Mockup-Menu.html` | Mockup interaktif menu dan layar sesuai DOC-22: 10 menu, 58 layar, 66 item menu; simulasi "lihat sebagai role" (22 role; data role diperbarui manual 16 Des 2026, §3.63) dengan menu tersaring permission; bahasa EN/ID; tingkat akses per layar; matriks role × menu; panel spesifikasi (fitur DOC-22, permission FSD §4.1) | *generated* | 26 Des 2026 | **Jangan diedit manual.** TOOL-07 tidak ada di repo, jadi tanda "setelah go-live" di SCR-46–SCR-48 ditambahkan langsung (§3.85). Data simulasi; bukan desain visual final. Buka langsung di browser tanpa internet; status bisa dibagikan lewat URL, mis. `#lang=id&role=STOCK_USER&scr=SCR-53` |
| TOOL-07 | `tools/Build-MenuMockup.ps1` + `tools/menu-mockup.template.html` | Script dan template pembangun FILE-08 | 0.2 | 8 Des 2026 | Membaca DOC-09 §3.1, §3.3, §4.0, §4.1; DOC-18 §3.3; DOC-22 §B. Script disimpan UTF-8 dengan BOM. v0.2: keterangan arti SCR/FD, panel "Referensi dokumen" dengan tautan ke DOC-09/18/21/22, tingkat akses dihitung dari semua permission role untuk objek layar |
| TOOL-03 | `tools/Build-ErdDrawio.ps1` | Script pembangun ERD draw.io dari blok `erDiagram` | 0.1 | 5 Des 2026 | Default DOC-06; parameter `-Source/-Output` untuk DOC-20 |
| TOOL-02 | `tools/diagram-viewer.template.html` | Template viewer (renderer swimlane, rujukan kode) | 0.3 | 1 Des 2026 | |
| REF-01 | `reference/user_mockup_frappe_erp_accounting_project_pt_traceability_dashboard.html` | Mockup dashboard dari stakeholder: acuan tampilan dashboard konsol grup | — (dari stakeholder) | 2 Des 2026 | Disimpan **tanpa perubahan**. Koreksi dicatat di DOC-15 |
| REF-02 | `reference/isykariman_group_frappe_erp_accounting_single_coa_suite.html` | Mockup kedua dari stakeholder: ISYKARIMAN GROUP, COA tunggal, alur AR/AP, jurnal manual | — (dari stakeholder) | 3 Des 2026 | Disimpan **tanpa perubahan**. Adopsi dan koreksi dicatat di DOC-16 |
| REF-03 | `reference/isykariman_org_structure_v2.png` | Bagan struktur organisasi ISYKARIMAN GROUP dari stakeholder (5 tingkat: Organisasi, BU, Sub BU, Project, PT) | — (dari stakeholder) | 3 Des 2026 | Disimpan **tanpa perubahan**. Sumber asli. Masih memuat tingkat Sub BU, yang dihapus oleh D-ORG-16. Bagan terkini: REF-04 |
| REF-04 | `reference/isykariman_org_structure_v3.png` | **Bagan struktur organisasi terkini** (v3): Organisasi → BU → Project → sub-project/PT, nama project berprefiks Sub BU, PT many-to-many ditandai | v3 | 5 Des 2026 | Diturunkan dari REF-03 sesuai revisi stakeholder (D-ORG-16, A-ORG-05). Dibuat dari TOOL-05; **jangan diedit manual** |
| TOOL-05 | `tools/org-structure-chart.html` + `tools/Export-OrgChart.ps1` | Sumber bagan struktur (data di dalam HTML) dan skrip ekspor PNG lewat Edge headless | 0.1 | 5 Des 2026 | |
| TOOL-08 | `tools/parse_erd.py` + `tools/build_erd_viewer.py` + `tools/build_erd_drawio.py` | Generator Python pengganti TOOL-03/TOOL-04: membaca blok `erDiagram` DOC-06 + DOC-20, memperbarui data tertanam ERD-Viewer.html dan menulis file `.drawio` dengan tata letak yang sama | 0.1 | 9 Des 2026 | Python 3 tanpa paket tambahan. Diverifikasi: hasil build ulang identik byte-per-byte dengan FILE-04/05/07 versi 9 Des, dan data 7 Des terbangun ulang sama dengan file lama kecuali perubahan ERD 0.7/0.2.1 |
| TOOL-09 | `tools/knowledge-map/` (`build.js`, `kg/`, `mm/`, `pdf-teks/`, `README.md`) | Generator Node.js FILE-16 dan FILE-17: membaca semua dokumen, register, Kartu Alur, dan teks PDF di repo; satu perintah `node DOC/tools/knowledge-map/build.js` | 0.1 | 11 Des 2026 | Node.js 18+ dan git, tanpa paket npm. Tidak mengubah dokumen; hanya menyalin versi dari §1 ke `mm/meta.js`. Cara kerja cek dukungan alur di README-nya. |
| TOOL-10 | `tools/user-side/` (`build.js`, `style.css`, `README.md`) | Pembangun PDF folder `User Side (Versi Awam)` dari sumber Markdown di sebelah setiap PDF; menulis teks polos ke `tools/knowledge-map/pdf-teks/` untuk TOOL-09 dan, dengan `--alirgo`, menyalin `.md` dan `.pdf` ke Alirgo `sisi-bisnis/ringkasan-awam/`. README-nya memuat standar isi halaman Versi Awam | 0.1 | 25 Des 2026 | Node.js 18+ dan Edge/Chrome, tanpa paket npm. Diagram Mermaid dimuat dari jsDelivr saat cetak (perlu internet). `node DOC/tools/user-side/build.js` dari folder root |
| TOOL-11 | `tools/blueprint/` (`build.js`, `sumber.js`, `isi.js`, `kerangka.html`, `README.md`) | Pembangun FILE-20 dari DOC-25, DOC-06, DOC-20, DOC-22, Daftar Pertanyaan, Final Architecture Doc, dan Property Modul. `isi.js` ditulis tangan dan perlu diperiksa setiap ada keputusan baru | 0.1 | 29 Des 2026 | Node.js 18+ dan Edge/Chrome, tanpa paket npm. Diagram perlu internet. `node DOC/tools/blueprint/build.js` dari folder root; `--cek` hanya memeriksa |
| — | `CLAUDE.md` (root repositori, bukan di `DOC/`) | Instruksi kerja Claude Code (persona Business Analyst & Functional Consultant) | — | 10 Des 2026 | Tidak diberi versi. **Tidak ikut di repositori Git** (diabaikan lewat `.gitignore`); hanya ada di komputer lokal. `DOC/CLAUDE.md` (persona System Analyst) dihapus 10 Des 2026 (§3.23) |

> **Catatan 9 Des 2026:** folder `tools/` berisi TOOL-08 saja. Skrip PowerShell TOOL-01–TOOL-07, folder `reference/` (REF-01–REF-04), dan folder `archive/` (§4) **tidak ikut di repositori Git**; barisnya dipertahankan sebagai catatan. Versi lama dokumen dapat dilacak lewat riwayat Git.

---

## 2. Aturan versi

| Aturan | Penjelasan |
|---|---|
| Format | `MAYOR.MINOR` atau `MAYOR.MINOR.PATCH`. |
| 0.x | Draft, belum disetujui. |
| 1.0 | Versi pertama yang disetujui pemilik dokumen. |
| Naik MINOR (mis. 0.2 → 0.3) | Ada isi baru atau perubahan makna: kebutuhan, aturan, layar, entitas, diagram, keputusan. |
| Naik PATCH (mis. 0.1 → 0.1.1) | Perbaikan tanpa isi baru: istilah, salah ketik, penomoran rujukan, perbaikan tampilan. |
| Setiap perubahan | (1) Perbarui baris Versi dan Tanggal di header dokumen. (2) Tambah baris di bagian "Riwayat perubahan" dokumen itu. (3) Tambah baris di §3 register ini dan perbarui §1. |
| Sebelum revisi besar | Salin seluruh dokumen dan file ke `archive/<YYYY-MM-DD>_<alasan>/` lalu catat di §4. |
| File generated | File hasil build (`ERD-Viewer.html`, `Mockup-Menu.html`, `.drawio`) tidak diberi nomor versi. Selalu dibangun ulang dari dokumen sumber. |
| Penggantian istilah massal | Wajib uji coba (dry-run) dan hitung jumlah penggantian per file sebelum diterapkan. Lihat catatan insiden di §3.2. |
| Rujukan antardokumen | Tulis rujukan ke dokumen lain **tanpa nomor versi**; versi terkini hanya dibaca di §1 register ini. Nomor versi hanya ditulis pada catatan sejarah: riwayat, catatan bertanggal, keputusan, "baru v0.x". Berlaku sejak 10 Des 2026 (§3.23). |

**Rekomendasi:** folder proyek ini belum memakai version control. Memakai Git akan mencatat setiap perubahan baris secara otomatis dan membuat arsip manual tidak diperlukan lagi. Register ini tetap berguna sebagai ringkasan untuk pembaca non-teknis.

---

## 3. Riwayat versi terpusat

### 3.1 28 November 2026 — Baseline awal

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| SRS (DOC-02) | 0.1 | Baseline kebutuhan awal. |
| BRD (DOC-01) | 0.1 | Kebutuhan bisnis awal. |
| User Stories (DOC-03) | 0.1 | US-001–US-036, AC-X01–AC-X05. |
| RTM (DOC-04) | 0.1 | Keterlacakan FR-001–FR-036. |
| Process Flow (DOC-05) | 0.1 | Status discovery As-Is dan alur To-Be. |
| ERD (DOC-06) | 0.1 | Draft ERD logis. |
| SRS (DOC-02) | 0.2 | Keputusan D-01 (dimensi pola ERPNext), D-02 (schema per tenant), QD-003 (presisi dan pembulatan), QD-005 (penomoran voucher). FR-037–FR-039, BR-015–BR-016. |
| BRD (DOC-01) | 0.1 | Tabel keputusan D-01, D-02, QD-003, QD-005 ditambahkan (tanpa naik versi). |
| User Stories (DOC-03) | 0.2 | US-037–US-039. |
| RTM (DOC-04) | 0.2 | FR-037–FR-039, §6A keterlacakan ke ERD. |
| ERD (DOC-06) | 0.2 | Keputusan D-01, D-02, QD-003, QD-005 diterapkan ke model. |
| ERD (DOC-06) | 0.2.1 | Atribut tambahan dari FSD (GAP-02). |
| System Diagrams (DOC-07) | 0.1 | Konteks, DFD, komponen, deployment, use case, sequence, 12 swimlane. |
| FSD (DOC-09) | 0.1 | Peran, navigasi, SCR-01–SCR-26, FD-01–FD-21, ACC-VAL-001–032. |
| Configuration Workbook (DOC-10) | 0.1 | 96 parameter CFG-A–CFG-O, template data, setup guide 17 langkah. |
| SOP (DOC-11) | 0.1 | SOP-01–SOP-20, glosarium, FAQ. |
| Engineering Handover (DOC-12) | 0.1 | Handover untuk tim Fullstack Engineering. |
| Deck klien (FILE-01) | 0.1 | 21 slide dengan 7 diagram. |
| Viewer (TOOL-01, TOOL-02) | 0.1 | Viewer diagram dari blok Mermaid di dokumen .md. |

### 3.2 30 November 2026 — Penyederhanaan diagram dan keterbacaan

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| System Diagrams Ringkas (DOC-08) | 0.1 | Versi ringkas baru: 14 diagram UML (Use Case, Activity, Sequence, Class). |
| System Diagrams (DOC-07) | 0.2 | ID dinomori ulang agar sejajar sub-bab, bab disusun bisnis → teknis. |
| System Diagrams Ringkas (DOC-08) | 0.2 | Pengantar dan lampiran tanpa nomor, bab diagram mulai dari 1. |
| Viewer (TOOL-01, TOOL-02) | 0.2 | Renderer swimlane dengan lane standar, label panah multi-baris, tabel rujukan kode ACC-VAL dan aturan SoD, versi ringkas di urutan pertama. |
| Engineering Handover (DOC-12) | 0.1.1 | Rujukan ID diagram baru, istilah diseragamkan, kamus istilah. |
| Banyak dokumen | patch tanpa naik versi | Label penolakan di diagram dibuat deskriptif ("alasan (kode)"). Istilah "modul operasional ERP" diseragamkan di 12 dokumen dan deck. Rujukan SD/SWL/UCD lama di FSD, SOP, Workbook diperbarui. |

**Catatan insiden 30 November 2026:** saat penyeragaman istilah, script penggantian massal merusak `Model-Data-Accounting_DOC-06.md` dan `Diagram-Sistem-Lengkap_DOC-07.md` (huruf tunggal terganti). Kedua file dipulihkan utuh dari snapshot otomatis yang sudah diverifikasi identik. Sejak itu, penggantian massal hanya dipakai dengan uji coba (dry-run) dan hitungan per file lebih dulu.

### 3.3 1 Desember 2026 — Struktur organisasi berjenjang

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Catatan Teknis (DOC-13) | 0.1 | Konsep dua sumbu (PT = Company, BU/BDO/Project = struktur manajemen), model data, kebutuhan draft, usulan revisi. |
| Mockup (FILE-02) | 0.1 | Mockup konsol akuntansi grup: laporan berjenjang, matriks PT × Project, rekening koran, jejak transaksi, simulasi akses. |
| Catatan Teknis (DOC-13) | 0.2 | Keputusan D-ORG-01–05: PT badan hukum, rekening bersama, rekonsiliasi di tingkat Organisasi, tanpa eliminasi, PT per project. |
| Mockup (FILE-02) | 0.2 | Rekening bersama, pemindahan dana antar-project, akun Rekening antar-project, rekonsiliasi di tingkat Organisasi. |
| Catatan Teknis (DOC-13) | 0.3 | Keputusan D-ORG-06–08: parameter pemisahan tugas, peringatan saldo mendekati negatif, penanda antar-PT. |
| Mockup (FILE-02) | 0.3 | Tab Parameter Setup, peringatan saldo dua tingkat, aksi jurnal dari rekening koran sesuai parameter. |
| Arsip | — | Snapshot seluruh dokumen dan file sebelum revisi baseline (§4). |
| Catatan Teknis (DOC-13) | 1.0 | Disetujui. D-ORG-09 (usulan default diterima), alokasi ID §11A. |
| BRD (DOC-01) | 0.2 | Keputusan D-ORG, BREQ-013–BREQ-016. |
| SRS (DOC-02) | 0.3 | §6.7 FR-040–FR-052, BR-017–BR-023, NFR-017–NFR-018, istilah, status Q-001/005/009/012. |
| User Stories (DOC-03) | 0.3 | US-040–US-052, AC-X06. |
| RTM (DOC-04) | 0.3 | BIZ-007, keterlacakan FR/BR/NFR baru ke US, proses, dan ERD. |
| Process Flow (DOC-05) | 0.2 | Alur To-Be pelaporan berjenjang dan rekonsiliasi bank, kolom Treasury Grup. |
| ERD (DOC-06) | 0.3 | SA-10 Struktur manajemen, SA-11 Bank dan rekonsiliasi, GROUP_PARAMETER, DR-021–DR-025, D-09–D-12. |
| System Diagrams (DOC-07) | 0.3 | UCD-03, SWL-13–SWL-15, SD-08–SD-09, UC-24–UC-30. |
| System Diagrams Ringkas (DOC-08) | 0.3 | Activity 2.6 dan 2.7, Class 4.4, use case baru. Total 17 diagram. |
| FSD (DOC-09) | 0.2 | Role dan permission baru, SOD-08/09, SCR-27–SCR-34, FD-22–FD-28, ACC-VAL-033–038, ACC-WARN-001/002. |
| Configuration Workbook (DOC-10) | 0.2 | CFG-P01–P06, CFG-Q01–Q07, setup grup dan inisiasi PT dari template, dataset UAT struktur organisasi. |
| SOP (DOC-11) | 0.2 | SOP-21–SOP-25, revisi SOP-10, SOP-16, SOP-17, SOP-18, glosarium. |
| Engineering Handover (DOC-12) | 0.2 | Keputusan D-ORG, aturan emas 11–12, milestone M9–M11, tes minimum baru. |
| Deck klien (FILE-01) | 0.2 | Laporan berjenjang dan rekonsiliasi bank masuk "Termasuk", eliminasi antar-PT di "Direncanakan". |
| Viewer (TOOL-01, TOOL-02) | 0.3 | Catatan teknis struktur organisasi ditambahkan ke daftar dokumen viewer. |
| Document Register (DOC-14) | 1.0 | Register dan riwayat versi terpusat dibuat. |

### 3.4 2 Desember 2026 — Tujuan sistem dan acuan dashboard

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Mockup acuan (REF-01) | — | Diterima dari stakeholder sebagai acuan tampilan dashboard. Tujuan sistem: organisasi multi-hierarki sesuai gambar struktur, menghasilkan dashboard seperti mockup acuan. |
| Analisis Dashboard (DOC-15) | 0.1 | Kesesuaian konsep, 18 temuan kesenjangan (5 tingkat Tinggi), spesifikasi SCR-35, FR-053–FR-055 draft, OQ-DASH-01–05 (termasuk keputusan platform Frappe/ERPNext). |
| Document Register (DOC-14) | 1.1 | DOC-15 dan REF-01 ditambahkan. |

### 3.5 2 Desember 2026 — Arsitektur dan dashboard konsol diterapkan

Keputusan stakeholder: **D-ORG-10** (monolith custom; ERPNext/Frappe/Odoo hanya acuan industri; perilaku core accounting mengikuti ERPNext/Odoo; modul Sales, Purchase, Item, dan modul inti lain di core yang sama) dan **D-ORG-11** (seluruh koreksi dashboard G-01–G-18 dan usulan OQ-DASH diterima).

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-02_sebelum-dashboard-konsol/` (§4). |
| Analisis Dashboard (DOC-15) | 1.0 | Disetujui. Status koreksi dan alokasi ID (§0). OQ-DASH-01–05 tertutup. |
| Catatan Teknis (DOC-13) | 1.1 | D-ORG-10 dan D-ORG-11 di §1A. |
| BRD (DOC-01) | 0.3 | D-ORG-10, D-ORG-11, BREQ-017. |
| SRS (DOC-02) | 0.4 | FR-053–FR-055 Dashboard Konsol Grup, baris Referensi pola dan §2.2. |
| User Stories (DOC-03) | 0.4 | US-053–US-055. |
| RTM (DOC-04) | 0.4 | FR-053–FR-055, alur "Dashboard konsol grup", entitas pencocokan 1:N/N:1. |
| FSD (DOC-09) | 0.3 | Prinsip DP-08, menu Dashboard, SCR-35, FD-29 (R-29.1–R-29.15). |
| Engineering Handover (DOC-12) | 0.3 | Peta modul dashboard, M10 mencakup dashboard, tes minimum dashboard dan rekonsiliasi. |
| Mockup (FILE-02) | 0.4 | Dashboard konsol: KPI dengan pembanding, periode NOV/OKT/YTD, Laba Rugi per rentang dan Neraca per tanggal, auto-match ± hari, pencocokan 1:N, tanda tangan CFO, mode porsi/konsolidasi PT. |

### 3.6 3 Desember 2026 — Penyelarasan mockup ISYKARIMAN GROUP

Mockup kedua dari stakeholder (REF-02) diselaraskan dengan rancangan. Keputusan: **D-ORG-12** (Sub BU menggantikan BDO, hierarki fleksibel, sub-project), **D-ORG-13** (COA tunggal grup, satu akun GL per rekening bank), **D-ORG-14** (alur AR/AP pola ERPNext/Odoo), **D-ORG-15** (PT tetap Company; transaksi antar-PT dengan voucher berpasangan otomatis). Koreksi atas mockup kedua (K-01–K-14) dicatat di DOC-16.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-03_sebelum-penyelarasan-mockup-isykariman/` (§4). |
| Mockup acuan kedua (REF-02) | — | Diterima dari stakeholder, disimpan tanpa perubahan. |
| Penyelarasan Mockup (DOC-16) | 1.0 | Adopsi dan koreksi, D-ORG-12–15, struktur dan COA yang diterapkan, OQ-IKG-01–06, alokasi ID. |
| Semua dokumen aktif | — | Istilah **BDO → Sub BU** (161 penggantian, diuji coba dulu, terverifikasi). |
| Catatan Teknis (DOC-13) | 1.2 | D-ORG-12–15, A-ORG-04 hierarki fleksibel, §3.7 jurnal antar-PT berpasangan, §3.8 COA tunggal grup, OQ-IKG-01–06. |
| BRD (DOC-01) | 0.4 | D-ORG-12–15, BREQ-018. |
| SRS (DOC-02) | 0.5 | FR-040 direvisi, FR-056–FR-059, istilah baru, §2.2 alur AR/AP. |
| User Stories (DOC-03) | 0.5 | US-056–US-059. |
| RTM (DOC-04) | 0.5 | FR-056–FR-059, FR-040 revisi, entitas ERD baru, gap OQ-IKG. |
| Process Flow (DOC-05) | 0.3 | §6B alur To-Be AR (SO → SI → PE → rekonsiliasi) dan AP (PO → PR → PI → PE). |
| ERD (DOC-06) | 0.4 | `ORG_UNIT.is_sub_project`, `VOUCHER.inter_company_ref_id`, JOURNAL_TEMPLATE, DR-026–DR-027, D-13. |
| System Diagrams (DOC-07) | 0.4 | UC-31, UC-32, SWL-16 jurnal antar-PT berpasangan. |
| System Diagrams Ringkas (DOC-08) | 0.4 | Activity 2.8, Activity 2.7 dan Class 4.4 diperbarui. Total 18 diagram. |
| FSD (DOC-09) | 0.4 | Role Accountant grup, SCR-36–SCR-39, FD-04/08/22 direvisi, FD-30–FD-33, ACC-VAL-039/040. |
| Configuration Workbook (DOC-10) | 0.3 | CFG-D08/D09, COA tunggal §2.D.1, CFG-P07 tarif PPN, CFG-Q08 template jurnal, contoh struktur ISYKARIMAN §5.15. |
| SOP (DOC-11) | 0.3 | SOP-26 jurnal antar-PT dan template, revisi SOP-12, SOP-16, SOP-25. |
| Engineering Handover (DOC-12) | 0.4 | Aturan emas 13–14, peta modul FD-30–FD-33, tes minimum, OQ-IKG sebagai keputusan terbuka. Rujukan versi sumber di header diperbarui. |
| Analisis Dashboard (DOC-15) | 1.1 | Catatan penyelarasan mockup kedua, istilah Sub BU. |
| Mockup (FILE-02) | 0.5 | Ditulis ulang untuk ISYKARIMAN GROUP: struktur 7 BU dengan Sub BU dan sub-project, COA tunggal (bank 1112.nn), 5 menu (Dashboard, COA, Alur AR & AP, Jurnal Manual, Pengaturan), voucher berpasangan antar-PT, 3 template terkoreksi, validasi ACC-VAL-003/006/033/034/036/039. |
| Viewer (FILE-03) | *generated* | Dibangun ulang dari dokumen 3 Desember. |
| Document Register (DOC-14) | 1.2 | DOC-16, REF-02, riwayat §3.5–§3.6, arsip lengkap. |

**Belum diperbarui:** deck klien (FILE-01) masih versi 0.2 dan belum memuat COA tunggal, jurnal antar-PT, serta alur AR/AP. Revisi deck menunggu jawaban OQ-IKG-01–06.

### 3.7 3 Desember 2026 — Struktur organisasi dari bagan stakeholder

Stakeholder menyerahkan bagan struktur ISYKARIMAN GROUP terbaru (REF-03) sebagai asumsi struktur yang dipakai. Garis tingkat 1–4 diikuti apa adanya; penugasan PT di tingkat 5 mengikuti nama PT karena garisnya tumpang-tindih. Tidak ada perubahan arsitektur, model data, atau kode validasi: aturan induk DR-026 sudah mendukung Sub BU kosong dan BU yang langsung membawahi project.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-03_sebelum-struktur-org-gambar-isykariman/` (§4). |
| Bagan struktur (REF-03) | — | Diterima dari stakeholder, disimpan tanpa perubahan. |
| Penyelarasan Mockup (DOC-16) | 1.1 | §4.1 struktur baru, tabel perubahan dari v0.5, cara membaca bagan. OQ-IKG-01/04 ditutup, OQ-IKG-07–09 baru. |
| Mockup (FILE-02) | 0.6 | Data struktur: Project B1 ke Sub BU 2.1, Project E1 kedua langsung di BU 5 (sub-project H2, J1), H2 pertama di bawah G1, L1 sub-project K1, M1/M2 langsung di BU 7, Sub BU 4.3/6.2/7.1 kosong. Penugasan PT tidak berubah. Uji ulang: neraca seimbang di 13 node (NOV/OKT/YTD), 17 rekening terjelaskan, 1130 = 2140, semua validasi lulus. |
| Catatan Teknis (DOC-13) | 1.2.1 | OQ-IKG §8 diperbarui; contoh rekening bersama §3.5 diganti PT C1c. |
| FSD (DOC-09) | 0.4.1 | R-22.9 (Sub BU kosong diizinkan), OQ-IKG-01/04 ditutup, OQ-IKG-07–09. |
| ERD (DOC-06) | 0.4.1 | QD-017 dan QD-018 diperbarui. |
| RTM (DOC-04) | 0.5.1 | Gap data struktur diperbarui. |
| Configuration Workbook (DOC-10) | 0.3.1 | §5.15 struktur dan aturan pemuatan; isu terbuka 27–28. |
| Engineering Handover (DOC-12) | 0.4.1 | Rujukan sumber dan keputusan terbuka struktur. |
| Document Register (DOC-14) | 1.3 | REF-03, riwayat §3.7, arsip keempat. |

### 3.8 3 Desember 2026 — Penugasan PT–Project many-to-many

Stakeholder mengonfirmasi: satu project dapat dikelola beberapa PT, dan PT yang sama dapat dipakai di project lain. Garis tumpang-tindih di bagan REF-03 ternyata disengaja. Model data dan aturan tidak berubah karena A-ORG-05 (many-to-many) dan D-ORG-02 (rekening bersama) sudah mendukungnya. Yang berubah hanya data penugasan.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-03_sebelum-penugasan-pt-many-to-many/` (§4). |
| Penyelarasan Mockup (DOC-16) | 1.2 | Penugasan PT §4.1 dibaca dari garis bagan; OQ-IKG-09 terjawab. |
| Mockup (FILE-02) | 0.7 | PT B1a/B1b juga di Project A1 (lintas BU), PT C1a/C1b juga di Project C2, PT C3a juga di Project E1, PT C1c hanya di Project C2. Pengguna contoh Finance PT diganti PT B1b (lintas BU). Tabel simulasi akses diperbarui. Uji ulang lulus: neraca seimbang di 13 node, 17 rekening terjelaskan, 1130 = 2140, semua validasi. |
| Catatan Teknis (DOC-13) | 1.2.2 | A-ORG-05 dikonfirmasi; OQ-IKG-09 ditutup; contoh rekening bersama PT B1b. |
| FSD (DOC-09) / ERD (DOC-06) / RTM (DOC-04) | 0.4.2 / 0.4.2 / 0.5.2 | OQ-IKG-09 ditutup. |
| Configuration Workbook (DOC-10) | 0.3.2 | §5.15 penugasan PT dan aturan pemuatan many-to-many. |
| Engineering Handover (DOC-12) | 0.4.2 | Rujukan sumber; tes PT lintas BU. |
| Document Register (DOC-14) | 1.4 | Riwayat §3.8, arsip kelima. |

### 3.9 3 Desember 2026 — Solution Blueprint

Atas permintaan stakeholder, disusun blueprint solusi dan rekomendasi tech stack untuk Technical Solution Engineer. Tidak ada dokumen lain yang berubah, sehingga tidak dibuat arsip.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Solution Blueprint (DOC-17) | 0.1 | Dokumen baru: kelayakan, pemetaan organisasi ke sistem, arsitektur, data, deployment, perbandingan stack, keputusan teknis T1–T7. |
| Document Register (DOC-14) | 1.5 | DOC-17 ditambahkan, riwayat §3.9. |

### 3.10 5 Desember 2026 — Tingkat Sub BU dihapus (D-ORG-16), panduan folder, ERD draw.io

Keputusan stakeholder **D-ORG-16**: struktur menjadi Organisasi → BU → Project (→ sub-project). Tingkat Sub BU dihapus; pengelompokan setara Sub BU dicatat di nama project (`Sub BU 2.1 - Project C1`). Role `SUB_BU_CONTROLLER` dihapus; pengawas beberapa project memakai beberapa baris scope. OQ-IKG-07 tertutup; OQ-IKG-10 (subtotal kelompok) dan OQ-IKG-11 (sub-project tetap dipakai) baru. Penugasan PT dan angka transaksi tidak berubah.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-05_sebelum-hapus-tingkat-sub-bu/` (§4). |
| BRD / SRS / User Stories / RTM | 0.5 / 0.6 / 0.6 / 0.6 | D-ORG-16; FR-040, FR-043, FR-053, US-040/043/053, AC terkait, gap struktur. |
| FSD | 0.5 | Role, node switcher, FD-22 (R-22.7–R-22.9), FD-28/29/31, ACC-VAL-040, OQ-IKG. Filter laporan Project mencakup sub-project (selaras R-22.8). |
| ERD | 0.5 | `unit_type` ORG/BU/PROJECT, DR-026, D-09, QD-017 ditutup, QD-020 baru. |
| System Diagrams / Ringkas | 0.5 / 0.5 | UCD-03, SWL-14, SD-09; diagram 1.1, 1.2, 2.7, 4.4. |
| Process Flow / Workbook / SOP / Dashboard | 0.4 / 0.4 / 0.4 / 1.2 | Alur, CFG-J07, CFG-Q01, template §3.8, dataset UAT §5.11/§5.14/§5.15, SOP-12/16/18/23/25, SCR-35. |
| Catatan Teknis / Handover / Blueprint / Penyelarasan | 1.3 / 0.5 / 0.2 / 1.3 | D-ORG-16 di tabel keputusan; struktur, role, dan OQ disesuaikan. Tabel keputusan terbuka Handover §11 yang terputus diperbaiki. |
| Mockup (FILE-02) | 0.8 | Node Sub BU dihapus, project langsung di BU dengan nama berprefiks; pengguna contoh Head of BU 2 dan Manager Sub BU 3.2 - Project E2. Uji ulang lulus, angka sama dengan v0.7. |
| README (DOC-00) | — | Baru: panduan folder dan peta BRD/FRD/TRD ke file. |
| ERD draw.io (FILE-04) dan TOOL-03 | *generated* / 0.1 | Baru: 13 halaman, dibangun otomatis dari ERD. |
| Viewer (FILE-03), TOOL-01 | *generated*, 0.4 | Dibangun ulang: 90 diagram (termasuk 4 dari Blueprint), 0 error render. |
| Document Register (DOC-14) | 1.6 | Semua versi diperbarui, README, FILE-04, TOOL-03, riwayat §3.10, arsip keenam. |
| ERD Viewer (FILE-05) dan TOOL-04 | *generated* / 0.1 | Baru (atas permintaan: file draw.io sulit dibuka): viewer ERD satu file HTML, dibangun otomatis dari ERD. README menjadikannya cara utama membaca ERD. |
| Document Register (DOC-14) | 1.7 | FILE-05, TOOL-04. |
| Bagan struktur v3 (REF-04) dan TOOL-05 | v3 / 0.1 | Baru (atas permintaan): bagan sesuai revisi terakhir stakeholder. Bagan v2 (REF-03) tetap tanpa perubahan. |
| Penyelarasan / Workbook / Handover / Blueprint | 1.3.1 / 0.4.1 / 0.5.1 / 0.2.1 | Rujukan bagan struktur dialihkan ke v3; Handover dan Blueprint juga merujuk ERD-Viewer.html. |
| Document Register (DOC-14) | 1.8 | REF-04, TOOL-05, versi patch empat dokumen. |

### 3.11 6 Desember 2026 — Presentasi sistem format standar tim

Atas permintaan stakeholder, rancangan disajikan dalam format standar presentasi sistem tim (acuan: dokumen Peta Arsitektur GFC 3 Des 2026). Tidak ada dokumen rancangan yang berubah.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Peta Arsitektur (FILE-06) dan TOOL-06 | *generated* / 0.1 | Baru. Flowchart disusun dari SWL-02, SWL-13, SWL-16, Process Flow §6 dan §6B; tabel persetujuan dari FSD §3 dan SOD-01–09. Resolusi FK otomatis diperiksa: 164 FK tersambung, 0 tanpa tujuan; rujukan mata uang (platform) dan kolom dimensi dinamis ditandai di luar ERD tenant. |
| README (DOC-00) | — | Baris presentasi sistem ditambahkan. |
| Document Register (DOC-14) | 1.9 | FILE-06, TOOL-06, riwayat §3.11. |

### 3.12 7 Desember 2026 — Modul operasional dan penerapan semua usulan

Atas permintaan stakeholder: (1) rancangan diperluas ke modul **Sales, Purchase, Gudang/Stok, Inventory** dengan master data padanan ERPNext/Odoo; (2) **semua usulan yang punya nilai default ditetapkan**; (3) BRD, FRD, dan TRD dilengkapi. Paket keputusan: D-OPS-01–10, D-OPS-DM-01–14, OQ-OPS-01–10/12–22, QD-OPS-01–16, BR-OPS-012, kunci stok barang + gudang + project, COA tambahan (1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, 5240), D-ORG-17 (PT sebagai dimensi laporan), D-ORG-18 (pasangan antar-PT tanpa approval PT lawan), OQ-IKG-02/03/05/06/08/10/11, FDD-01–12, QD-008/012/015/018/019/020, baseline teknis T1–T7. Parameter operasional dinamai **CFG-SL/CFG-PU/CFG-ST** (menggantikan CFG-S/B/I v0.1 yang bentrok dengan CFG-B Company dan CFG-I checklist; penggantian diuji coba dan dihitung per file: 56 di Workbook, 344 di 14 file lain).

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-07_sebelum-penerapan-usulan/` (§4). |
| SRS operasional (DOC-18), baru | 0.1 → 0.2 | 66 FR (FR-MD/SL/PU/ST/IN), BR-OPS-001–030, OPS-VAL-015–038, OPS-SOD-01–08, NFR-OPS, matriks GL perpetual, laporan; keputusan ditetapkan. |
| Katalog master data (DOC-19), baru | 0.1 → 0.2 | 51 master MD-001–087, D-OPS-01–10, parameter CFG-SL/PU/ST, spesifikasi field, OPS-VAL-001–014, COA tambahan, migrasi dan pemetaan GFC. |
| ERD operasional (DOC-20), baru | 0.1 → 0.2 | SA-12–SA-19, 72 entitas, DR-OPS-001–037, D-OPS-DM-01–14, kunci item + gudang + project. |
| BRD | 0.6 | Modul operasional: ruang lingkup, TB-OPS, BREQ-019–024, stakeholder, keputusan, risiko. **Catatan:** BRD 0.5 (5 Des, D-ORG-16) tercatat di register tetapi perubahannya tidak tersimpan di file; isinya kini tercakup di 0.6. |
| SRS / User Stories / RTM | 0.7 / 0.7 / 0.7 | §6.8 indeks FR operasional; 66 user story (63 dengan AC); 83 baris keterlacakan baru. |
| FSD | 0.6 | Role, permission, SoD operasional; menu SCR-40–57; FD-34–FD-41 (86 aturan); D-ORG-17/18; FDD-01–12 ditetapkan. |
| ERD Accounting | 0.6 | QD-008/012/015/018/019/020 ditutup; D-14/D-15; hubungan dengan DOC-20. |
| Blueprint / Handover | 0.3 / 0.6 | T1–T7 baseline; modul operasional di arsitektur, alur kritis stok, dev environment, M12–M16, aturan emas 15–19, tes minimum. |
| Workbook / Process Flow / SOP | 0.5 / 0.5 / 0.5 | COA, §2.R CFG-SL/PU/ST, CFG-J08, template CSV, setup gudang, go-live; §6C alur operasional; SOP-27–SOP-32. |
| Catatan Teknis / Penyelarasan | 1.4 / 1.4 | D-ORG-17/18; OQ-IKG ditutup; COA §4.2 lengkap. |
| System Diagrams | 0.5.1 | Catatan SWL-16 sesuai D-ORG-18. |
| Viewer, ERD-Viewer, draw.io, Peta Arsitektur | *generated* | Dibangun ulang: 112 diagram 0 error; 141 tabel; FILE-07 baru; FILE-06 `20261207-…` (566 FK, 0 tanpa tujuan). |
| Document Register | 2.0 | Semua versi, DOC-18–20, FILE-07, riwayat §3.12, arsip ketujuh. |

**Tetap terbuka (tidak ada nilai usulan):** OQ-OPS-11 format NPWP/NIK/NITKU; CFG-PU07 ambang PO tingkat dua; CFG-ST05 frekuensi opname; CFG-ST08 ambang selisih opname; QD-006/007/009/010/011/013/014/016; `max_auto_round_off` dan pola nomor per tipe voucher; penyedia cloud production (T3), ketersediaan IAM (T4), pg-boss vs Graphile Worker (T5); Q-014 RPO/RTO; asumsi GFC = Project A1 PT A1.

### 3.13 7 Desember 2026 — Nama file berawalan nomor DOC

Atas permintaan pengguna: pembaca sulit menelusuri rujukan "DOC-18" tanpa menghafal register. Semua dokumen DOC-01–DOC-21 di-rename menjadi `DOC-nn_‹AKRONIM›_‹Nama›.md` (aturan di DOC-21 §4). Isi dokumen dan **kode ID butir tidak berubah**; versi dokumen tidak dinaikkan, kecuali Register dan Glosarium.

| Dokumen / file | Perubahan |
|---|---|
| Arsip | `archive/2026-12-07_sebelum-rename-doc-prefix/` (§4). |
| 21 dokumen DOC-01–DOC-21 | Di-rename. Contoh: `Operations-Modules-Requirements.md` → `Kebutuhan-Modul-Operasional_DOC-18.md`. |
| Rujukan nama file | 516 rujukan diganti otomatis di 36 file aktif (`.md`, `.html`, `tools/`), termasuk tabel riwayat lama agar link tetap berfungsi. Diverifikasi: 0 nama file lama tersisa di luar `archive/`. |
| `tools/` (TOOL) | Path sumber di skrip build diperbarui. |
| Tidak berubah | `README.md`, `CLAUDE.md`, file FILE-xx (`.html`, `.drawio`), folder `archive/` dan `reference/`. |
| Glosarium (DOC-21) | 1.0 → 1.1: konvensi nama file, tabel akronim → file → kode ID. |

### 3.14 8 Desember 2026 — Penerapan saran DOC-22

Atas permintaan pengguna ("ubah sesuai saranmu"), seluruh usulan DOC-22 v0.1 ditetapkan dan diterapkan.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-08_sebelum-penerapan-doc22/` (§4). |
| FSD | 0.6 → 0.7 | 11 permission master data dan baca dokumen; matriks; Payment Entry hanya ACCOUNTANT; menu §4.1 per modul; Kotak Persetujuan terpadu (FD-09); SCR-58 dan R-34.15; FD-33 akun 4130; GAP-11, GAP-12. |
| SRS operasional (DOC-18) | 0.2 → 0.3 | Matriks Payment Entry; catatan permission master dan `ops_document.view`. |
| Katalog master (DOC-19) | 0.2 → 0.3 | §8 dipetakan ke kode permission. |
| Workbook | 0.5 → 0.6 | CFG-J04 tiga kombinasi baru; matriks default; 22 jalur menu setup guide. |
| SOP | 0.5 → 0.6 | Navigasi menu §1.3 sesuai menu baru. |
| DOC-22 | 0.1 → 0.2 | Status ditetapkan; F-03/F-04 dikoreksi; F-09, F-10 baru. |

**Tetap terbuka:** F-09/GAP-12 pemegang `group_param.manage`, `bank_account.manage`, `bank.internal_transfer` (FSD vs Workbook); F-10/GAP-11 layar laporan operasional; F-08 format cetak/email.

---

### 3.15 8 Desember 2026 — Nama resmi bahasa Inggris dan multi-bahasa

Keputusan pengguna: nama resmi layar dan menu memakai **bahasa Inggris**, dan sistem mendukung **multi-bahasa** (`en-US` sumber, `id-ID` terjemahan). Pemicu: judul layar yang sama ditulis berbeda di FSD, SOP, Workbook, dan DOC-22 (DOC-22 F-11).

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | `archive/2026-12-08_sebelum-multi-bahasa/` (§4). |
| BRD | 0.6 → 0.7 | BREQ-025 antarmuka multi-bahasa. |
| SRS | 0.7 → 0.8 | §6.9 FR-060–FR-065, BR-024, NFR-019, NFR-015. |
| User Stories / RTM | 0.7 → 0.8 / 0.7 → 0.8 | US-060–US-065 dan AC; baris keterlacakan; BREQ-025 sementara dipetakan ke BIZ-004 (**Perlu konfirmasi**). |
| ERD Accounting | 0.6 → 0.7 | platform.LOCALE, `TENANT.default_locale`, `APP_USER.preferred_locale`, TRANSLATION (P1). |
| ERD operasional / Katalog master | 0.2 → 0.2.1 / 0.3 → 0.3.1 | `print_locale` (P1) pada Customer dan Supplier. |
| FSD | 0.7 → 0.8 | §4.0 Katalog layar (58 layar, nama resmi en + label id-ID); §4.1 menu bahasa Inggris; §4.2 pemilih bahasa; FD-42 (R-42.1–R-42.12); ACC-VAL-041; NFR-019; keterlacakan; AS-04 ditutup. |
| Workbook | 0.6 → 0.7 | CFG-A07–A09; 28 jalur menu setup guide bahasa Inggris. |
| SOP | 0.6 → 0.7 | Tabel navigasi §1.3 dua bahasa; 76 jalur menu prosedur bahasa Inggris; SOP-33 Mengganti bahasa antarmuka. |
| DOC-22 / Glosarium | 0.2 → 0.3 / 1.2 → 1.3 | Pohon menu, tabel B dan E.3 memakai nama resmi + SCR; F-11. Definisi SCR di FSD §4.0. |

**Belum diseragamkan:** penyebutan nama layar di **teks bebas** dokumen lain (mis. "Form Voucher", "Kotak Persetujuan" dalam kalimat FD, SOP, Handover). Kode SCR tetap benar; nama resmi mengikuti FSD §4.0 (R-42.12). Viewer HTML belum dibangun ulang.

---

### 3.16 8 Desember 2026 — Penyeragaman nama layar dan mockup menu

| Dokumen / file | Perubahan |
|---|---|
| 12 dokumen (SRS, PF, DIAG, FSD, Workbook, SOP, Handover, ORG, DASH, MOCK, TRD, DOC-22) | 80 baris penyebutan layar di teks bebas diseragamkan ke nama resmi bahasa Inggris (mis. "Kotak Persetujuan" → Approval Inbox, "Monitor Pesan" → Integration Monitor, "Initial Setup Wizard" → Setup Wizard), ditambah 11 perbaikan manual. Judul bagian/FD, baris riwayat, kolom label Indonesia, dan Register tidak diubah. Versi dokumen tidak dinaikkan karena isi tidak berubah. |
| FSD §4.0 | Tabel label menu, kelompok, dan item tanpa layar (en → id-ID). |
| FILE-08, TOOL-07 | Mockup menu interaktif dibangun dari FSD, DOC-18, DOC-22 (lihat §1.2). |

**Temuan:** matriks yang dihitung dari FSD §3.3 berbeda dari DOC-22 §E.3 yang ditulis manual (mis. ACCOUNTANT/APPROVER/FIN_ADMIN dapat melihat dokumen operasional lewat `ops_document.view`). DOC-22 F-12.

---

### 3.17 8 Desember 2026 — Discovery Finance & Accounting

Notulen diskusi Finance & Accounting bersama Bu Meta diterima dan dianalisis terhadap baseline. Tidak ada keputusan baseline yang diubah; perbedaan dicatat sebagai kesenjangan FIN-G dan pertanyaan OQ-FIN.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Arsip | — | Folder `archive/` tidak ada di repositori; versi sebelumnya tersimpan di riwayat Git (commit sebelum perubahan ini). |
| DOC-23 (baru) | 0.1 | As-Is FIN-AS, masalah FIN-P-01–12, kesenjangan FIN-G-01–22, usulan BREQ-026–033, OQ-FIN-01–24. |
| FILE-09 (baru) | 0.1 | Versi bergambar DOC-23. |
| BRD | 0.7 → 0.8 | Pemangku kepentingan Finance HO/cabang, Sales/Legal, Operational, DBO; §6.2 usulan BREQ-026–033; pertanyaan terbuka 12. |
| Process Flow | 0.5 → 0.6 | §2.6 As-Is Finance. |
| SOP | 0.7 → 0.8 | SOP-34–SOP-37 (draft), catatan SOP-29, glosarium, FAQ. |
| Glosarium | 1.3 → 1.4 | DOC-23 (akronim FBR), awalan FIN-AS, FIN-P, FIN-G, OQ-FIN. |
| README | — | Baris DOC-23 dan FILE-09. |

**Bertentangan dengan baseline, perlu keputusan:** FIN-G-01 pembuat Payment Entry (baseline: hanya `ACCOUNTANT`, DOC-22 F-04; As-Is: Finance HO membayar), FIN-G-02 verifikasi Accounting sebelum bayar, FIN-G-13 COA tunggal vs COA terpisah bila perlu, FIN-G-14 DBO. **Belum diperbarui:** FSD, SRS, ERD, DOC-22, User Side; menunggu keputusan atas BREQ-026–033.

---

### 3.18 8 Desember 2026 — Keputusan DBO dan PT Gym, daftar pertanyaan Finance

Keputusan pengguna setelah discovery Finance: (1) **DBO adalah role**, struktur mengikuti DOC (D-ORG-19); (2) PT legal Gym = **PT A1 (GYM)**. Butir pembuat Payment Entry dan verifikasi Accounting sebelum bayar (FIN-G-01/02) **masih didiskusikan**; pertanyaannya disusun di FILE-10.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Catatan Teknis (DOC-13) | 1.4 → 1.5 | D-ORG-19 DBO adalah role. |
| FSD | 0.8 → 0.8.1 | Catatan DBO di §3.1 (pemetaan usulan `BU_HEAD`/`PROJECT_FINANCE`). |
| BRD / Process Flow / Workbook / DOC-18 / DOC-19 | 0.8.1 / 0.6.1 / 0.7.1 / 0.3.1 / 0.3.2 | A-OPS-02: nama PT legal Gym dikonfirmasi; di dokumen ditulis PT A1 (GYM), nama dummy di mockup dan contoh dokumen. BRD juga DBO = role. |
| DOC-23 | 0.1 → 0.2 | FIN-G-14 ditetapkan, FIN-G-17 dan OQ-FIN-02/04 dipersempit, OQ-FIN-25–33 baru. |
| FILE-09 | 0.1 → 0.2 | Status Ditetapkan untuk DBO, nama PT Gym. |
| FILE-10 (baru) | 0.1 | Daftar pertanyaan konfirmasi Finance & Accounting. |

**Belum diubah:** mockup dan contoh data masih memakai nama contoh PT A1 untuk Gym; folder User Side.

### 3.19 9 Desember 2026 — Hak akses DBO, topik COA ditahan

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Catatan Teknis (DOC-13) | 1.5 → 1.5.1 | D-ORG-19: DBO mengajukan (role staf) dan menyetujui (role DBO); satu user dua role, role tercatat di jejak audit. |
| FSD | 0.8.1 → 0.8.2 | §3.1: dua role pada satu user, label "Pengaju (Staf)" dan "Penyetuju (DBO)" di riwayat approval; SOD-01/OPS-SOD-01 tetap berlaku sampai OQ-FIN-34 diputuskan. |
| DOC-23 | 0.2 → 0.3 | OQ-FIN-04 terjawab; OQ-FIN-34 baru; FIN-G-13 dan OQ-FIN-09/29/30 (COA) ditahan sebagai notes. |
| FILE-09 / FILE-10 | 0.3 / 0.2 | Status DBO dan COA (ditahan); pertanyaan D1 diganti OQ-FIN-34. |

**Ditahan (hold):** OQ-FIN-34 dan aturan persetujuan atas pengajuan DBO sendiri (9 Des 2026). Selama ditahan, SOD-01/OPS-SOD-01 berlaku apa adanya (blokir). Versi: DOC-13 1.5.2, FSD 0.8.3, DOC-18 0.3.2, DOC-23 0.3.1, FILE-10 0.3.

### 3.20 9 Desember 2026 — User Side diselaraskan dengan DOC dan catatan Finance

Folder `User Side (Versi Awam)` adalah olahan DOC agar mudah dipahami, berpatokan pada DOC dan catatan Finance terbaru (DOC-23). Semua PDF dibangun ulang mengikuti Register v2.11: DBO sebagai role (pengaju dan penyetuju; persetujuan atas pengajuan sendiri ditahan), PT Gym = PT A1 (GYM), COA per PT ditahan, pelaku Payment Entry masih didiskusikan. PDF baru `05 Finance dan Accounting/Proses Finance dan Accounting - Hasil Diskusi 8 Desember 2026.pdf`. `Apa yang Berubah di Rancangan 1-8 Desember 2026.pdf` diganti nama menjadi `... 1-9 Desember 2026.pdf`. Butir yang tidak ada di DOC tetap ditandai "Hanya di User Side".

### 3.21 9 Desember 2026 — COA tunggal ditetapkan; isi User Side lama diturunkan

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-23 | 0.3.1 → 0.4 | FIN-G-13 ditetapkan: COA tunggal sesuai D-ORG-13. OQ-FIN-09 dan OQ-FIN-29 ditutup. OQ-FIN-30 dihapus karena bersumber dari bahan User Side lama. |
| BRD | 0.8.1 → 0.8.2 | §6.2: FIN-G-13 ditetapkan. |
| FILE-09 / FILE-10 | 0.4 / 0.4 | Status COA ditetapkan; bagian pertanyaan COA dihapus, bagian berikutnya diberi huruf ulang (C–E). |
| User Side | — | Seluruh isi yang berasal dari bahan User Side/Technical Side lama (blok "Hanya di User Side": data ERP lama, DBO Muda, omzet UMKM, PT dorman, rencana GFC V2, isi database GFC, konsep jembatan lama, perbandingan BA–FC) **diturunkan**. Isi kini hanya dari DOC dan DOC-23. PDF dihapus: Hasil Pemeriksaan ERP, Isi Database Akuntansi Gym, Kesiapan Peluncuran Sistem Gym Versi 2, Simulasi Aliran Data Gym (Konsep Lama), Beda BA dan FC. PDF baru: `04 Bahan Referensi/Peta Dokumen DOC Menurut Peran.pdf`. Isi migrasi dan cut-over Gym menurut DOC digabung ke `Cara Menyambungkan Pembukuan Gym ke Sistem Grup.pdf`. |

---

### 3.22 9 Desember 2026 — File developer dibangun ulang dan diperiksa

Pemeriksaan kesiapan serah terima ke developer. Semua file turunan ERD dibangun ulang dari ERD 0.7 + Operasional 0.2.1; butir yang belum diputuskan ditandai **Perlu konfirmasi** atau **Ditahan**, tidak diputuskan sepihak.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Handover (DOC-12) | 0.6 → 0.7 | Sumber ke versi 9 Des; urutan baca DOC-22/DOC-23; D-ORG-19, DOC-22, FD-42 di §3.2; §3.3 dan §11 header tabel ganda dihapus; OQ-FIN-08 (Perlu konfirmasi), OQ-FIN-34 (Ditahan), OQ-FIN-02/05/07, FR-064, DOC-22 F-08–F-12 di §11; aturan emas 20–21; peta modul bahasa dan Approval Inbox; tes minimum SoD DBO, multi-bahasa, hak Payment Entry; DoD. |
| FILE-05 `ERD-Viewer.html` | 9 Des 2026 | Dibangun ulang (TOOL-08): 143 entitas, 443 relasi; LOCALE, TRANSLATION, `default_locale`, `preferred_locale`, `print_locale`. |
| FILE-04 / FILE-07 `.drawio` | 9 Des 2026 | Dibangun ulang (TOOL-08): halaman SA-0/SA-1 Accounting dan halaman Customer/Supplier operasional berubah; halaman lain identik. |
| FILE-06 Peta Arsitektur | 20261207 → 20261209 | Rename. Data 143 tabel / 569 FK; bagian 00 perubahan 8–9 Des; tabel G: Payment Entry (Perlu konfirmasi OQ-FIN-08), pengajuan DBO (Ditahan OQ-FIN-34), jurnal antar-PT sesuai D-ORG-18; bagian 04: asumsi "GFC = PT A1" diganti OQ-FIN-02. |
| System Diagrams (DOC-07 / DOC-08) | 0.5.1 → 0.5.2 / 0.5 → 0.5.1 | Diperiksa: alur tetap berlaku. Catatan Approval Inbox dan SoD per user; DOC-08 class Tenant/AppUser memuat atribut locale; langkah build viewer lama dihapus dari DOC-07. |
| FILE-01 Client-Presentation | 0.2 | Ditandai **USANG** (banner di slide sampul). |
| BRD | 0.8.2 → 0.8.3 | §6.1 baris BREQ-025 dilengkapi (Pemilik bisnis Perlu konfirmasi, Rujukan); pertanyaan terbuka 12 memakai status OQ-FIN terkini. |
| DOC-13, DOC-23 | — | Tanggal header diselaraskan ke 9 Des 2026 sesuai baris riwayat terakhirnya (isi tidak berubah). |
| FSD / DOC-22 / DOC-18 / Workbook | 0.8.3 → 0.8.4 / 0.3.1 → 0.3.2 / 0.3.2 → 0.3.3 / 0.7.1 → 0.7.2 | Penanda **Perlu konfirmasi** OQ-FIN-08 pada hak Payment Entry (FSD §3.3, DOC-22 F-04 dan matriks E, DOC-18 §3.3, Workbook CFG-J). Matriks default tidak berubah. |
| TOOL-08 (baru) | 0.1 | Generator Python ERD-Viewer dan draw.io di `tools/`. |
| README, DOC-21 | — / 1.4 → 1.4.1 | Rujukan nama file FILE-06 dan cara build ulang; README menandai FILE-01 usang dan folder yang tidak ada di repositori. |

**Perlu konfirmasi / Ditahan (tidak diubah):** OQ-FIN-08 pelaku Payment Entry, OQ-FIN-34 persetujuan DBO atas pengajuan sendiri, OQ-FIN-02 posisi Gym, DOC-22 F-09.

### 3.23 10 Desember 2026 — Instruksi kerja Claude dipindah ke root dan tidak ikut Git

Atas permintaan pengguna: persona kerja diganti menjadi Business Analyst & Functional Consultant untuk seluruh repositori, dan file instruksinya tidak ikut repositori Git. Isi dokumen DOC-01–DOC-23 tidak berubah.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| `CLAUDE.md` (root, baru) | — | Persona Business Analyst & Functional Consultant: prinsip System Analyst sebelumnya ditambah analisis fit-gap, dampak akuntansi, konfigurasi/master data/hak akses, UAT; merujuk konvensi DOC-14, DOC-21, dan label status yang berlaku. |
| `DOC/CLAUDE.md` | — | Dihapus. Isinya (persona System Analyst) sudah termuat di `CLAUDE.md` root. File ini belum pernah di-commit, jadi tidak ada salinannya di riwayat Git. |
| `.gitignore` (root) | — | Ditambah `CLAUDE.md` dan `CLAUDE.local.md` (berlaku di semua folder). |
| Register (DOC-14) | 2.14 → 2.15 | Baris `CLAUDE.md` di §1 diperbarui; riwayat §3.23. Baris lama §3.13 ("Tidak berubah: … `CLAUDE.md`") tidak diubah karena mencatat kondisi 7 Des. |

### 3.24 10 Desember 2026 — Rancangan modul workflow

Atas permintaan pengguna: rancangan modul workflow untuk semua persetujuan dokumen, dengan Frappe/ERPNext Workflow sebagai acuan perilaku (aplikasi tetap dibangun sendiri, DOC-17 K8). Tidak ada keputusan baseline yang diubah; semua isi DOC-24 berstatus usulan.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-24 (baru) | 0.1 | Acuan Frappe dan pemetaannya; celah WF-GAP-01–09 (antara lain dua mekanisme approval: APPROVAL_* di DOC-06 dan DOCUMENT_APPROVAL di DOC-20); usulan D-WF-01–09; FR-WF-001–026; BR-WF-01–12; template WFT-01–07 dan ilustrasi Payment Request; model data WORKFLOW_*; SCR-59/60 dan CFG-WF01–04 (usulan); WF-VAL-001–011; OQ-WF-01–08. |
| Glosarium (DOC-21) | 1.4.1 → 1.5 | DOC-24 (akronim WFL) dan awalan TB-WF, FR-WF, BR-WF, NFR-WF, WFT, WF-VAL, WF-GAP, D-WF, A-WF, R-WF, OQ-WF, DR-WF, CFG-WF. |
| README | — | Baris DOC-24. |
| Register (DOC-14) | 2.15 → 2.16 | Baris DOC-24 di §1; versi DOC-21; riwayat §3.24. |

**Belum diperbarui (menunggu keputusan OQ-WF-01 dan OQ-WF-02):** FSD, ERD (DOC-06), DOC-20, Workbook, DOC-22, SOP, Handover, User Stories, RTM. Daftar perubahan yang diperlukan ada di DOC-24 §17.

### 3.25 10 Desember 2026 — Akun default per Company (ERD 0.8)

Atas permintaan pengguna: akun default di master Company mengikuti pola ERPNext *Company → Accounts*, diisi otomatis saat PT dibuat agar transaksi langsung berjalan. Menutup celah: fallback "default modul PT" pada FR-MD-003 dan FSD R-34.4 belum punya entitas.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| ERD (DOC-06) | 0.7 → 0.8 | SA-2: entitas COMPANY_DEFAULT_ACCOUNT dan `COMPANY.default_cost_center_id`; §5.2.1 pemetaan field ERPNext ke COA tunggal (14 peran aktif; write-off, selisih kurs, landed cost, aset tetap, penggajian belum aktif), aturan pengisian dari template PT dan urutan pengambilan akun; DR-028, DR-029; D-16 (usulan); QD-021, QD-022; keterlacakan §13. |
| Register (DOC-14) | 2.16 → 2.17 | Baris DOC-06; riwayat §3.25. |

**Belum dikerjakan:** FILE-04 (`.drawio`) dan FILE-05 (`ERD-Viewer.html`) belum dibangun ulang karena Python tidak tersedia di mesin penyusun; jalankan TOOL-08 (DOC/README §5). **Belum diperbarui (dampak ERD 0.8):** FSD R-03.1 (checklist aktivasi memuat akun default wajib), FD-23 langkah 2, SCR-58 (tab akun default PT), pesan validasi padanan *Mandatory Account Missing* (FSD §6); Workbook CFG-B/CFG-D (peta peran → kode akun template); DOC-18/DOC-19 (rujukan "default modul PT" → COMPANY_DEFAULT_ACCOUNT).

### 3.26 10 Desember 2026 — FSD dan Workbook diselaraskan dengan ERD 0.8 (akun default per Company)

Atas persetujuan pengguna, lanjutan §3.25.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| FSD (DOC-09) | 0.8.4 → 0.9 | FD-03: field Cost Center default dan Akun default, R-03.1 (checklist aktivasi memuat akun default wajib), R-03.6 baru; FD-23 langkah 2 dan 4, R-23.5 baru; SCR-58 tab Company Accounts; R-34.3, R-34.4, R-34.15 merujuk akun default PT; `finance_default.manage` diperluas; ACC-VAL-042 (padanan *Mandatory Account Missing*) dan ACC-VAL-043 baru. |
| Workbook (DOC-10) | 0.7.2 → 0.8 | CFG-B11 Cost Center default, CFG-B12 akun default per peran, §2.B.1 peta peran → akun template; ringkasan bagian B 10 → 12 (total 142); setup guide B1, B3, B7. |
| Register (DOC-14) | 2.17 → 2.18 | Baris DOC-09 dan DOC-10; riwayat §3.26. |

**Masih terbuka:** QD-021 (akun Write Off), QD-022 (default pendapatan/beban PT jasa/proyek). **Belum diperbarui:** DOC-18 FR-MD-003/FR-IN-005 dan DOC-19 §3 masih menyebut "default modul PT"/"default PT" (maknanya sama, kini = COMPANY_DEFAULT_ACCOUNT); FILE-04/FILE-05 belum dibangun ulang (§3.25).

### 3.27 10 Desember 2026 — Perbaikan hasil audit peta pengetahuan

Audit otomatis atas semua kode ID dan rujukan di repositori menemukan rujukan ke versi dokumen yang sudah usang (40 baris), jumlah aturan emas yang tidak sinkron, seri kode lokal yang belum tercatat di DOC-21, penanda celah DOC-22 tanpa keterangan, dan rujukan AC yang tidak spesifik. Penghapusan nomor versi dijalankan dengan uji coba lebih dulu: 126 penggantian di 19 file, hanya pada baris yang ditinjau satu per satu.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Glosarium (DOC-21) | 1.5 → 1.6 | Aturan emas 1–21; baris DOC-22 di §1.2; §3.9 penomoran lokal (K-1–K-5 DOC-13; G-1–G-3, F, AS-22-nn DOC-22; aturan emas) dan seri folder `Technical Side`; §4 rujukan antardokumen tanpa nomor versi. |
| Handover (DOC-12) | 0.7 → 0.7.1 | AC-037 diperjelas menjadi AC-037b (§9 M3) dan AC-037b–AC-037c (§10); Sumber diberi keterangan "Versi per 9 Des 2026"; versi dihapus dari rujukan mockup dan DOC-13. |
| DOC-22 | 0.3.2 → 0.3.3 | Keterangan penanda celah G-1–G-3 di §F; versi dihapus dari baris Sumber. |
| BRD / SRS / User Stories / RTM / Process Flow / FSD / Workbook / SOP | 0.8.3 → 0.8.4 / 0.8 → 0.8.1 / 0.8 → 0.8.1 / 0.8 → 0.8.1 / 0.6.1 → 0.6.2 / 0.9 → 0.9.1 / 0.8 → 0.8.1 / 0.8 → 0.8.1 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber/Dokumen terkait dan rujukan rincian). Isi tidak berubah. |
| ERD / DOC-20 / Blueprint / DOC-13 / DOC-15 / DOC-16 / DOC-18 / DOC-19 | 0.8 → 0.8.1 / 0.2.1 → 0.2.2 / 0.3 → 0.3.1 / 1.5.2 → 1.5.3 / 1.2 → 1.2.1 / 1.4 → 1.4.1 / 0.3.3 → 0.3.4 / 0.3.2 → 0.3.3 | Sama seperti baris di atas. Blok `erDiagram` DOC-06 (0.8) dan DOC-20 tidak berubah pada patch ini. |
| README (DOC-00) | — | Versi dihapus dari rujukan DOC-12. |
| Register (DOC-14) | 2.18 → 2.19 | §2 aturan rujukan antardokumen; §1 dan §3.27. |

**Tidak diubah (catatan sejarah):** rujukan versi pada baris keputusan dan catatan bertanggal, mis. D-ORG-11 "G-01–G-18 (DOC-15 v1.0)" di BRD dan FSD, catatan v1.1 DOC-15, catatan sinkronisasi DOC-20 di Blueprint, D-OPS-DM-07 dan QD-OPS-13 di DOC-20, baris Status dan F-03 di DOC-22, "Baru v0.7" di RTM.

**Dicek, bukan kesalahan dokumen:** US-SL-015, US-ST-008, dan US-ST-015 adalah story P2 yang sengaja tanpa AC (DOC-03 §I.1; RTM "tanpa AC"). UAT-BNK-01 di DOC-21 adalah contoh pola; UAT ditunda.

**Perlu konfirmasi (tidak diputuskan):** DOC-22 G-3, pemetaan pengelola master "Grup" ke scope TENANT. Workbook CFG-J08 sudah memakai TENANT untuk role master.

### 3.28 10 Desember 2026 — Rujukan versi di DOC-24

DOC-24 ditulis sebelum aturan rujukan antardokumen (§2) berlaku, sehingga baris Sumbernya masih mencantumkan nomor versi yang sudah usang (mis. FSD v0.8.4, sedangkan versi terkininya 0.9.1). Ditemukan pada pembaruan peta pengetahuan setelah pull 10 Des 2026.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Workflow (DOC-24) | 0.1 → 0.1.1 | 8 nomor versi dihapus dari baris Sumber. Isi tidak berubah. |
| Register (DOC-14) | 2.19 → 2.20 | §1 dan §3.28. |

**Tidak diubah:** SCR-59 dan SCR-60 masih hanya didefinisikan di DOC-24; sesuai DOC-24 §17, FSD diperbarui setelah usulan disetujui.

### 3.29 11 Desember 2026 — Versi dan register untuk Kartu Alur dan penyetuju PO tingkat dua

Commit 9ca1b51 (10 Des 2026) menambah empat Kartu Alur, memperbarui Kartu Alur P2P, dan mengubah isi DOC-09, DOC-10, DOC-18, dan DOC-24 tanpa menaikkan versi, tanpa baris riwayat, dan tanpa entri register (aturan §2). Commit fc7e473 menambah `kartu-glosarium.js`. Isi yang berubah: penyetuju PO tingkat dua di atas ambang `CFG-PU07` ditetapkan Dirut Grup setelah DBO (nominal ambang masih **Perlu konfirmasi**), dan biaya/COA dadakan pada Purchase Invoice ditangani lewat Template COA Grup (FD-04 R-04.6). Isi dokumen tidak diubah lagi; yang ditambahkan hanya versi, riwayat, dan register. Ditemukan pada pembaruan peta pengetahuan 10 Des 2026.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| FSD (DOC-09) | 0.9.1 → 0.10 | FD-36 R-36.4 (penyetuju tingkat dua) dan R-36.10 (COA otomatis dan COA dadakan). |
| Workbook (DOC-10) | 0.8.1 → 0.9 | §2.R CFG-PU07: penyetuju tingkat dua Dirut Grup. |
| SRS-OPS (DOC-18) | 0.3.4 → 0.4 | §5.3 flowchart pembelian dan tautan ke Kartu Alur P2P. Diselaraskan: §7.1 CFG-PU07, §10.2, §14.2 R-OPS-05. |
| Peta menu (DOC-22) | 0.3.3 → 0.4 | §B.3 Purchase Order (SCR-50) diselaraskan. |
| Workflow (DOC-24) | 0.1.1 → 0.2 | §10.4 WFT-03 dan OQ-WF-03. Diselaraskan: ringkasan keputusan, §3 WF-GAP-05, §10.1. Perubahan ini ikut masuk bersama 0.1.1, sehingga catatan "Isi tidak berubah" pada 0.1.1 dan §3.28 hanya berlaku untuk baris Sumber. |
| File (§1.2) | baru | FILE-11–FILE-15 (Kartu Alur P2P, O2C, Inventory, R2R, Treasury) dan `kartu-glosarium.js` dicatat. Kartu Alur P2P sudah ada sebelumnya tetapi belum pernah tercatat. |
| Register (DOC-14) | 2.20 → 2.21 | §1, §1.2, dan §3.29. |

**Penyelarasan (11 Des 2026):** penyetuju PO tingkat dua kini tertulis Dirut Grup setelah DBO di semua dokumen: DOC-18 §7.1 (CFG-PU07), §10.2, dan §14.2 (R-OPS-05); DOC-22 §B.3 (SCR-50); serta DOC-24 ringkasan keputusan, §3 (WF-GAP-05), dan §10.1. Yang masih **Perlu konfirmasi** hanya nominal ambang CFG-PU07 (OQ-WF-03; juga DOC-01, DOC-05, DOC-11, DOC-19). **Masih terbuka:** keputusan Dirut Grup belum punya kode keputusan (sumbernya Kartu Alur P2P dan baris di atas), dan belum ada role sistem untuk Dirut Grup di DOC-18 §3.1 sehingga permission tingkat dua belum dipetakan.

### 3.30 11 Desember 2026 — Generator peta pengetahuan dan peta koneksi repo masuk repositori

Peta pengetahuan dan peta koneksi repo sebelumnya hanya ada sebagai artifact di claude.ai, dibangun dari skrip di luar repositori. Skrip itu kini disimpan sebagai TOOL-09 agar peta bisa dibangun ulang oleh siapa pun (atau alat AI lain) tanpa bergantung pada satu sesi, dan hasilnya disimpan sebagai file HTML mandiri.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| `tools/knowledge-map/` (TOOL-09) | baru, 0.1 | Skrip pembangun, katalog file repo, aturan cek dukungan alur, dan cache teks PDF. |
| `Peta-Pengetahuan-ERP.html` (FILE-16) | baru, *generated* | Peta pengetahuan dengan tab Cek dukungan alur. |
| `Peta-Koneksi-Repo.html` (FILE-17) | baru, *generated* | Peta koneksi antar-file. |
| README (DOC-00) | — | §1 baris peta, §3 folder `tools/knowledge-map/`, §5 cara membangun ulang. |
| Register (DOC-14) | 2.21 → 2.22 | §1, §1.2, dan §3.30. |

### 3.31 11 Desember 2026 — Pengecualian DBO (OQ-FIN-34 ditutup) dan persetujuan PO tiga tingkat

Dua keputusan pengguna pada 11 Des 2026. **(1)** Bila DBO sendiri yang mengajukan voucher atau MR, langkah persetujuan DBO pada dokumen itu disetujui otomatis, karena persetujuan berikutnya (Procurement, Accounting, Finance) tetap berjalan. Pengecualian hanya untuk DBO; user lain tetap diblokir oleh SOD-01/OPS-SOD-01. Ini menutup OQ-FIN-34 yang Ditahan sejak 9 Des 2026. **(2)** Persetujuan PO tidak lagi kembali ke DBO pengaju MR. Staf Purchasing (administratif) membuat PO, lalu SPV Purchasing menyetujui; PO di bawah Rp 5.000.000 selesai di SPV, PO di atasnya dilanjutkan ke Manager Purchasing, dan PO di atas ambang Dirut Grup dilanjutkan ke Dirut Grup (Pak Gun).

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.4 → 0.8.5 | Diselaraskan dengan keputusan 11 Des 2026: OQ-FIN-34 ditutup (§12 butir 12); ambang persetujuan PO tingkat Dirut Grup CFG-PU07 Ditahan (§12 butir 6, R-BRD-OPS-07). |
| DOC-02 | 0.8.1 → 0.8.2 | Indeks FR-PU-006 (§6.8): persetujuan PO bertingkat SPV, Manager, Dirut Grup. |
| DOC-03 | 0.8.1 → 0.9 | AC-PU-002c baru (pengajuan DBO otomatis disetujui) dan AC-PU-002a dipersempit; US-PU-006 dan AC-PU-006a, 006c, 006d untuk persetujuan PO tiga tingkat. |
| DOC-04 | 0.8.1 → 0.8.2 | RTM FR-PU-002 (AC-PU-002a–c) dan FR-PU-006 (AC-PU-006a–d; CFG-PU10, CFG-PU07) diselaraskan. |
| DOC-07 | 0.5.2 → 0.5.3 | Catatan SoD (Approval Inbox): pengecualian DBO ditetapkan 11 Des 2026, OQ-FIN-34 ditutup. Diagram tidak berubah. |
| DOC-08 | 0.5.1 → 0.5.2 | Catatan SoD (Activity 2.2): pengecualian DBO ditetapkan 11 Des 2026, OQ-FIN-34 ditutup. Diagram tidak berubah. |
| DOC-09 | 0.10 → 0.11 | §3.1 DBO, SOD-01, OPS-SOD-01: pengecualian DBO ditetapkan (OQ-FIN-34 ditutup); role PURCHASE_SUPERVISOR; OPS-SOD-02; SCR-50 dan SCR-56 (CFG-PU01–PU10); FD-36 R-36.4 persetujuan PO tiga tingkat: SPV, Manager di atas CFG-PU10, Dirut Grup di atas CFG-PU07. |
| DOC-10 | 0.9 → 0.10 | §2.R CFG-PU07 Ditahan dan CFG-PU10 baru (Rp 5.000.000); CFG-J08 dan template §3.4 role PURCHASE_SUPERVISOR; catatan SoD pengecualian DBO; rentang CFG-PU01–PU10 dan butir terbuka 34. |
| DOC-11 | 0.8.1 → 0.8.2 | SOP-29 langkah 4 dan peran: persetujuan PO bertingkat; catatan pengajuan DBO otomatis disetujui di kontrol voucher, SOP persetujuan, dan pemecahan masalah. |
| DOC-12 | 0.7.1 → 0.8 | D-ORG-19, aturan emas 21, tabel uji M4, §11, dan butir OQ-FIN-34 diselaraskan: pengecualian DBO ditetapkan 11 Des 2026. |
| DOC-13 | 1.5.3 → 1.6 | D-ORG-19: aturan persetujuan atas pengajuan DBO sendiri ditetapkan 11 Des 2026 (OQ-FIN-34 ditutup): langkah persetujuan DBO otomatis disetujui, langkah berikutnya tetap berjalan. |
| DOC-18 | 0.4 → 0.5 | §3.1 role PURCHASE_SUPERVISOR; FR-PU-006 dan AC; §5.3 flowchart PO tiga tingkat; §7.1 CFG-PU07 Ditahan dan CFG-PU10 baru; §10.1 OPS-SOD-01 pengecualian DBO; §10.2; §14.2 R-OPS-05. |
| DOC-19 | 0.3.3 → 0.4 | §7 CFG-PU07 Ditahan dan CFG-PU10; §8 permission PO per tingkat; OQ-OPS-10 dan §10.2 diselaraskan. |
| DOC-20 | 0.2.2 → 0.2.3 | Rujukan CFG-PU01–PU10. Model data tidak berubah, sehingga file turunan ERD tidak perlu dibangun ulang. |
| DOC-21 | 1.6 → 1.6.1 | Contoh WFT-03 menjadi Purchase Order tiga tingkat. Isi lain tidak berubah. |
| DOC-22 | 0.4 → 0.5 | §B.3 Purchase Order (SCR-50): persetujuan bertingkat SPV, Manager, Dirut Grup; §E role PURCHASE_SUPERVISOR. |
| DOC-23 | 0.4 → 0.5 | FIN-G-14 dan OQ-FIN-34 ditutup 11 Des 2026: pengajuan DBO otomatis disetujui pada langkah DBO, langkah berikutnya tetap berjalan. |
| DOC-24 | 0.2 → 0.3 | WFT-03 tiga tingkat (state Pending Level 3 Approval); WFT-02 MR dengan transisi otomatis DBO; D-WF-05, BR-WF-05, FR-WF-004/007/010/014/024; WF-GAP-05; OQ-WF-03 Ditahan; OQ-FIN-34 ditutup. |
| Kartu Alur P2P (FILE-11) | — | Kartu A: lajur SPV Purchasing dan Manager Purchasing ditambah (10 lajur), langkah persetujuan PO 4–6, nomor langkah berikutnya bergeser satu; langkah DBO otomatis disetujui bila DBO mengajukan MR. |
| Generator peta (TOOL-09) | — | `kg/concepts.js`: deskripsi konsep DBO dan pertanyaan terbuka Finance. Peta dibangun ulang. |
| Register (DOC-14) | 2.22 → 2.23 | §1, §1.2 (FILE-11), §3.31, dan §6. |

**Parameter baru:** `CFG-PU10` ambang persetujuan Manager Purchasing = Rp 5.000.000 (ditetapkan). **Role baru:** `PURCHASE_SUPERVISOR` (SPV Purchasing, `purchase_order.approve` tingkat 1), nama role adalah usulan pemodelan.

**Masih terbuka:** (a) nominal `CFG-PU07` (ambang Dirut Grup) **Ditahan (hold) 11 Des 2026**; selama kosong, PO berhenti di tingkat Manager. (b) Nilai tepat Rp 5.000.000 belum ditegaskan; sementara **Asumsi** masuk tingkat Manager. (c) Dirut Grup belum punya role sistem di DOC-18 §3.1, sehingga permission tingkat 3 belum dipetakan (catatan §3.29 tetap berlaku). (d) Matriks permission di DOC-10 dan DOC-22 belum punya kolom `PURCHASE_SUPERVISOR`; sementara ditulis sebagai catatan di bawah matriks DOC-10.

### 3.32 11 Desember 2026 — Urutan bayar dan barang fleksibel tanpa DP

Keputusan pengguna 11 Des 2026. **Tanpa DP**, barang boleh datang (pembelian) atau dikirim (penjualan) sebelum maupun sesudah pembayaran penuh. Pembayaran dicatat langsung ke utang 2110 atau piutang 1120, tidak lewat akun uang muka. **Dengan DP**, urutan tetap: DP, barang, lalu pelunasan. Bila dibayar lebih dulu, pembelian membuat PI dari PO sebelum PR (pengecualian CFG-PU03): PI memposting D 2150 · D 1140 · K 2110 dan PR yang menyusul menutup 2150. Penjualan menerbitkan SI dari SO sebelum DN (pengecualian CFG-SL02), dan DN yang menyusul membentuk HPP. Tidak ada parameter atau kode aturan baru; yang berubah adalah pengecualian pada CFG-PU03, CFG-SL02, dan OPS-VAL-025.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.5 → 0.8.6 | R-BRD-OPS-02: validasi PR sebelum PI dikecualikan untuk PO tanpa DP yang dibayar lebih dulu. |
| DOC-03 | 0.9 → 0.10 | AC-SL-009c dan AC-PU-010c baru: urutan bayar dan barang fleksibel tanpa DP; dengan DP urutan tetap. |
| DOC-04 | 0.8.2 → 0.8.3 | RTM FR-SL-009 (AC-SL-009a–c) dan FR-PU-010 (AC-PU-010a–c) diselaraskan. |
| DOC-05 | 0.6.2 → 0.6.3 | Flowchart penjualan: DN wajib dikecualikan bila pelanggan membayar lebih dulu tanpa DP. |
| DOC-09 | 0.11 → 0.12 | FD-35 R-35.9 dan FD-36 R-36.9: urutan bayar dan barang fleksibel tanpa DP (SI sebelum DN, PI sebelum PR); pengakuan pendapatan saat SI sebelum DN Perlu konfirmasi. |
| DOC-10 | 0.10 → 0.11 | §2.R CFG-SL02 dan CFG-PU03: pengecualian untuk pembayaran lebih dulu tanpa DP. |
| DOC-11 | 0.8.2 → 0.8.3 | SOP-28 langkah 7, SOP-29 langkah 10, kontrol dan OPS-VAL-025: bayar lebih dulu tanpa DP. |
| DOC-18 | 0.5 → 0.6 | FR-SL-009, FR-PU-010 dan AC, BR-OPS-024, OPS-VAL-025; flowchart §5.1 dan §5.3 diberi jalur bayar dulu. |
| DOC-19 | 0.4 → 0.4.1 | §7 CFG-SL02 dan CFG-PU03: pengecualian pembayaran lebih dulu tanpa DP. |
| DOC-20 | 0.2.3 → 0.2.4 | Catatan SALES_INVOICE dan PURCHASE_RECEIPT: DN atau PR boleh menyusul bila dibayar lebih dulu tanpa DP. Model data tidak berubah, sehingga file turunan ERD tidak perlu dibangun ulang. |
| DOC-22 | 0.5 → 0.6 | Matriks integrasi: dokumen pendahulu wajib (OPS-VAL-025) dengan pengecualian dibayar lebih dulu tanpa DP. |
| Kartu Alur P2P (FILE-11) | — | Kartu A: jalur Purchasing langsung ke draft PI tanpa menunggu PR (tanpa DP); panah keluar PO Submitted dipisah (DP, bayar dulu, barang datang dulu); langkah 19 baru "Terima barang menyusul (PR)" setelah pembayaran; langkah berikutnya bergeser satu; teks langkah 7, 10, 12, 16, 18. |
| Kartu Alur O2C (FILE-12) | — | Kartu A: jalur SO langsung ke SI bila pelanggan bayar dulu; teks langkah 3, 4, 6, 8. |
| Register (DOC-14) | 2.23 → 2.24 | §1, §1.2 (FILE-12), §3.32, dan §6. |

**Masih terbuka:** (a) **Perlu konfirmasi** Finance: pada penjualan, SI yang terbit sebelum barang dikirim mengakui pendapatan dan PPN keluaran lebih awal dari penyerahan barang; belum diputuskan apakah itu diterima. (b) **Asumsi:** PI sebelum PR untuk barang aset memakai akun penampung 2155 seperti PR aset. (c) Bagan alur As-Is GFC, DOC-23, dan DOC-24 (WFT-05 pencocokan tiga arah) belum disentuh. (d) Kartu Alur B (belanja langsung) dan kartu O2C B (DP) tidak berubah karena urutan DP tetap.

### 3.33 11 Desember 2026 — Ambang persetujuan PO ditetapkan

Keputusan pengguna 11 Des 2026: **CFG-PU07 = Rp 50.000.000**. PO di atas nilai ini dilanjutkan ke Dirut Grup (Pak Gun) setelah Manager Purchasing; PO yang tepat Rp 50.000.000 atau lebih kecil berhenti di Manager. Nilai tepat **Rp 5.000.000 masuk tingkat Manager** (asumsi di §3.31 dikonfirmasi). Kondisi "CFG-PU07 kosong, PO berhenti di Manager" dihapus; OQ-WF-03 ditutup. Ringkasan tingkat: di bawah Rp 5.000.000 SPV; Rp 5.000.000 sampai Rp 50.000.000 Manager; di atas Rp 50.000.000 Dirut Grup.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.6 → 0.8.7 | Butir terbuka 6 dan R-BRD-OPS-07: CFG-PU10 = Rp 5.000.000 dan CFG-PU07 = Rp 50.000.000 ditetapkan. |
| DOC-03 | 0.10 → 0.10.1 | AC-PU-006d memakai nilai Rp 50.000.000. |
| DOC-05 | 0.6.3 → 0.6.4 | Ringkasan pembelian: ambang PO Rp 5.000.000 dan Rp 50.000.000 ditetapkan. |
| DOC-09 | 0.12 → 0.12.1 | FD-36 R-36.4: CFG-PU07 = Rp 50.000.000; nilai tepat Rp 5.000.000 masuk Manager. |
| DOC-10 | 0.11 → 0.11.1 | §2.R CFG-PU07 = Rp 50.000.000 (Ditetapkan), CFG-PU10 nilai tepat dikonfirmasi; butir terbuka 34. |
| DOC-11 | 0.8.3 → 0.8.4 | SOP-29 langkah 4: CFG-PU07 = Rp 50.000.000. |
| DOC-18 | 0.6 → 0.6.1 | §7.1 CFG-PU07 = Rp 50.000.000, FR-PU-006 dan AC, §5.3, §10.2, R-OPS-05 (kini soal role Dirut Grup), butir terbuka. |
| DOC-19 | 0.4.1 → 0.4.2 | §3.6, §7, dan CFG-PU07 = Rp 50.000.000. |
| DOC-20 | 0.2.4 → 0.2.5 | QD-OPS-12: nilai CFG-PU10 dan CFG-PU07. Model data tidak berubah. |
| DOC-22 | 0.6 → 0.6.1 | §B.3 Purchase Order: CFG-PU07 = Rp 50.000.000. |
| DOC-24 | 0.3 → 0.3.1 | WFT-03 dan OQ-WF-03 ditutup: ambang Dirut Rp 50.000.000; kondisi "CFG-PU07 kosong" dihapus. |
| README | — | Daftar butir Ditahan tidak lagi memuat CFG-PU07. |
| Kartu Alur P2P (FILE-11) | — | Kartu A: teks langkah 5 dan 6 serta legenda memuat Rp 50.000.000. |
| Register (DOC-14) | 2.24 → 2.25 | §1, §3.33, dan §6. |

**Masih terbuka:** (a) **Asumsi:** nilai tepat Rp 50.000.000 berhenti di Manager (mengikuti kata "di atas"). (b) Dirut Grup belum punya role dan permission sistem di DOC-18 §3.1 (R-OPS-05). (c) Matriks hak akses DOC-10 dan DOC-22 belum punya kolom `PURCHASE_SUPERVISOR`.

### 3.34 11 Desember 2026 — Role Dirut Grup, matriks permission, dan pertanyaan pendapatan

Tiga butir sisa dari §3.31–§3.33 ditindaklanjuti. (1) **OQ-FIN-35 Ditahan** (keputusan pengguna): pelanggan bayar dulu tanpa DP membuat SI terbit sebelum DN, sehingga pendapatan dan PPN keluaran diakui sebelum barang dikirim; boleh diakui saat SI atau menunggu DN belum diputuskan. Jalur SI sebelum DN tetap tertulis sementara, dan OQ-FIN-35 masuk DOC-23, DOC-12 §11, DOC-18 butir terbuka, serta README (daftar Ditahan). (2) **Role `GROUP_DIRECTOR`** (Dirut Grup, scope Grup/tenant, hanya `purchase_order.approve`) ditambahkan sebagai **usulan pemodelan**; nama role dan scope **Perlu konfirmasi** (R-OPS-05). (3) Matriks permission DOC-18 §3.3, DOC-10, dan DOC-22 E.4.2 mendapat kolom `PURCHASE_SUPERVISOR` (permission `PURCHASE_USER` ditambah `purchase_order.approve`) dan `GROUP_DIRECTOR` (hanya `purchase_order.approve`).

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-09 | 0.12.1 → 0.12.2 | Role GROUP_DIRECTOR (Dirut Grup, usulan) di §3.1 dan SCR-50; R-35.9 Ditahan OQ-FIN-35. |
| DOC-10 | 0.11.1 → 0.11.2 | CFG-J08, template §3.4 ops.dirut.grp, dan matriks permission: kolom PURCHASE_SUPERVISOR dan GROUP_DIRECTOR. |
| DOC-12 | 0.8 → 0.8.1 | §11: OQ-FIN-35 (pengakuan pendapatan SI sebelum DN) Ditahan. |
| DOC-18 | 0.6.1 → 0.6.2 | §3.1 role GROUP_DIRECTOR, §3.3 matriks dengan kolom PURCHASE_SUPERVISOR dan GROUP_DIRECTOR, R-OPS-05, butir terbuka OQ-FIN-35. |
| DOC-19 | 0.4.2 → 0.4.3 | §8 pemegang permission purchase_order.approve: GROUP_DIRECTOR. |
| DOC-22 | 0.6.1 → 0.6.2 | §E role Persetujuan grup dan matriks E.4.2 dengan kolom PURCH_SPV dan GROUP_DIR. |
| DOC-23 | 0.5 → 0.5.1 | OQ-FIN-35 baru, Ditahan: pengakuan pendapatan saat SI sebelum DN. |
| DOC-24 | 0.3.1 → 0.3.2 | WFT-03 tingkat 3: penyetuju GROUP_DIRECTOR. |
| README | — | Daftar Ditahan memuat OQ-FIN-35. |
| Register (DOC-14) | 2.25 → 2.26 | §1, §3.34, dan §6. |

**Masih terbuka:** (a) OQ-FIN-35 menunggu Finance. (b) Nama role `GROUP_DIRECTOR` dan scope Grup perlu dikonfirmasi. (c) **Asumsi:** `PURCHASE_SUPERVISOR` memegang semua permission `PURCHASE_USER` (sesuai catatan DOC-10) ditambah `purchase_order.approve`; OPS-SOD-02 tetap mencegah persetujuan atas PO buatannya sendiri.

### 3.35 11 Desember 2026 — Audit peta: gaps ditutup

Poin 1 audit peta (`gaps`, 36 nomor MD- hilang) diperiksa dan ditutup: tiap subbagian DOC-19 §3 memakai blok nomor sendiri (001–013, 020–031, 040–044, 060–072, 080–087; total 51 master), jadi celahnya disengaja. Catatan penomoran ditambahkan di DOC-19 §3 (0.4.3 → 0.4.4), dan `tools/knowledge-map/kg/build.js` mengecualikan seri MD- dari pemeriksaan `gaps`. Konsekuensi: celah baru di seri MD- tidak lagi ditandai otomatis.

### 3.36 11 Desember 2026 — Audit peta: offdoc ditutup

Poin 2 audit peta (`offdoc`): SCR-59 Workflow dan SCR-60 Approval Delegation sebelumnya hanya ada di DOC-24. Keduanya kini tercatat di FSD §4.0 (katalog layar) dan §4.1 (struktur menu) dengan tanda **usulan** dan menunggu persetujuan D-WF-01; permission `workflow.manage`, `workflow.view`, `workflow.delegate` ditandai usulan dan belum masuk FSD §3.3. Ini mengubah catatan §3.28 ("FSD diperbarui setelah usulan disetujui"); keputusan D-WF-01 sendiri tidak berubah dan tetap berstatus Usulan.

### 3.37 11 Desember 2026 — Audit peta: alur ditutup

Poin 3 audit peta (`alur`, 4 temuan). Tiga kotak akhir yang ada di diagram tetapi tidak di tabel keterangan kini punya baris tabel: "Mutasi stok selesai" (Kartu Alur Inventory A), "Sisa DN ditagih berkurang" (Kartu Alur O2C C), dan "Sisa PO terima bertambah" (Kartu Alur P2P C). Di Kartu Alur GFC A, langkah 5 "Bayar uang muka" kini punya panah keluar ke langkah 6 "Terima barang" (urutan DP, barang datang, pelunasan); panah di file itu tersimpan statis, jadi jalurnya digambar manual di SVG kartu A dan atribut `data-ke` ditambahkan agar audit membacanya. Tidak ada kode, versi dokumen, atau aturan bisnis yang berubah.

### 3.38 11 Desember 2026 — Audit peta: struck ditutup

Poin 4 audit peta (`struck`, 4 butir: K-2, K-6, R-02, R-09). Semuanya bersumber dari `Technical Side/` (Brief Gap Analysis dan CATATAN-PERUBAHAN), berupa log keputusan berurutan: teks lama dicoret dan penggantinya tertulis di baris yang sama (revisi G, 5 Des 2026: level Sub BU dihapus). Berkas sumber tidak diubah. `tools/knowledge-map/kg/build.js` kini mengecualikan seri `TS:` dari pemeriksaan `struck`; dokumen DOC tetap diperiksa. Konsekuensi: coretan baru di Technical Side tidak lagi ditandai otomatis.

### 3.39 11 Desember 2026 — Audit peta: fileorphan ditutup

Poin 5 audit peta (`fileorphan`, 8 file). Dua file liar dihapus dengan persetujuan pengguna: `DOC/tes` (file kosong, sisa uji coba) dan `DOC/Kartu Alur GFC` (salinan tanpa ekstensi dari `Kartu Alur GFC/Kartu-Alur-GFC.html`, sisa pemindahan dari `Core_Modules`; tidak ada file yang menautnya, tetap bisa dipulihkan dari riwayat git). Referensinya di `tools/knowledge-map` (kg/extract.js, mm/extract.js, mm/meta.js, mm/nodes.js) ikut dibersihkan. Enam file yang sah berdiri sendiri dikecualikan lewat daftar `STANDALONE` di `kg/build.js`: `.gitignore`, `README.md` akar repo, PDF Catatan Hasil Pengecekan, System-Diagrams versi lama berlabel, Tree Diagram Conventional.png, dan arsip zip. Konsekuensi: file baru yang yatim tetap ditandai; keenam file ini tidak.

### 3.40 11 Desember 2026 — Audit peta: entonly ditutup

Poin 6 audit peta (`entonly`, 12 tabel ERD yang namanya hanya ada di dokumen ERD). Setiap tabel diperiksa terhadap SRS, FSD, dan dokumen lain: kebutuhannya sudah tercakup lewat konsep induknya (Payment Terms, Tax Template, Journal Template, Mode of Payment, Sales Person, Contact/Address, Barcode, konversi UOM; riwayat induk organisasi lewat FR-040 dan FD-22 R-22.4). Yang khusus ERD hanya nama tabelnya. Keduabelas tabel dimasukkan ke daftar `ENT_COVERED` di `tools/knowledge-map/kg/build.js`. Konsekuensi: tabel ERD baru tanpa rujukan di luar ERD tetap ditandai; ke-12 tabel ini tidak.

### 3.41 11 Desember 2026 — Audit peta: terms ditutup

Poin 7 audit peta (`terms`, 19 istilah yang didefinisikan di dua atau tiga glosarium: DOC-02 §4, DOC-12 §2, DOC-11 §4). Definisinya dibandingkan satu per satu: tidak ada yang bertentangan; perbedaannya hanya gaya dan kedalaman per pembaca (SRS formal dengan kode keputusan dan akun, EHG teknis dengan kolom dan tabel, SOP bahasa awam). Glosarium tidak diubah. Satu catatan kata: SRS menyebut Project sebagai contoh Accounting Dimension ("bukan daftar wajib") padahal Project wajib (BR-017); dibiarkan karena bukan kontradiksi. Kesembilan belas istilah dimasukkan ke daftar `TERMS_REVIEWED` di `tools/knowledge-map/kg/build.js`. Konsekuensi: istilah baru yang didefinisikan di dua glosarium atau lebih tetap ditandai; ke-19 istilah ini tidak.

### 3.42 11 Desember 2026 — Audit peta: isolated ditinjau

Poin 8 audit peta (`isolated`, 93 butir tanpa relasi). Hampir semuanya wajar berdiri sendiri (asumsi dan prinsip, master katalog P1/P2, atribut NFR, istilah glosarium, catatan Technical Side) dan dibiarkan sebagai informasi. Tiga pertanyaan terbuka DOC-02 §13.2 diperiksa terhadap dokumen lain: **Q-006** diperbarui menjadi sebagian terjawab (approval hanya untuk tipe voucher `perlu approval = Ya`, limit lewat Approval Rule FD-09; sisa delegasi approver, masih usulan SCR-60/D-WF-01); **Q-007** diperbarui menjadi terjawab (kewajiban Cost Center per akun, FDD-12 dan R-05.4; satu Cost Center dan satu nilai per dimensi per baris, BR-015); **Q-003** (negara dan standar akuntansi rilis pertama) tetap terbuka karena belum ada keputusan di dokumen mana pun, **Perlu konfirmasi**. Empat butir berteks kosong (`AC-037`, `AS-22`, `K-6`, `UAT-BNK-01`) adalah baris induk dan tidak diubah. Tidak ada keputusan baru; hanya rujukan ke keputusan yang sudah ada.

### 3.43 11 Desember 2026 — Sisa teks Ditahan dan perbaikan daftar putih

Saat membuka poin 9 audit peta (`pending`) ditemukan satu sisa teks lama: DOC-19 baris OQ-OPS-10 masih menulis "nominal Ditahan" untuk CFG-PU07, padahal nilainya sudah Rp 50.000.000 sejak §3.33. Diperbaiki (DOC-19 0.4.4 → 0.4.5). Daftar putih `TERMS_REVIEWED` di §3.41 awalnya tidak mencocokkan kunci istilah yang berawalan `TERM:`; kini sudah benar dan temuan `terms` benar-benar 0.

---

### 3.44 12 Desember 2026 — Payment Entry dibuat Finance (OQ-FIN-08)

Keputusan pengguna: **Finance** yang membuat Payment Entry, sesuai praktik Finance HO yang memeriksa dan membayar; Accounting memverifikasi faktur dan mencatat. `payment_entry.create/submit` dipindah dari `ACCOUNTANT` ke role `FINANCE_OFFICER` (nama role usulan, **Perlu konfirmasi**). Berlaku untuk bayar maupun terima karena permission-nya satu. Verifikasi Accounting sebelum bayar tetap hanya utang pemasok lewat PI (FR-PU-010); jenis lain masih **Perlu konfirmasi** (sisa OQ-FIN-08). Kartu Alur sudah menunjukkan Finance sebagai pembayar; hanya kode role di legenda Kartu P2P A diganti dari `APPROVER` ke `FINANCE_OFFICER`.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.7 → 0.8.8 | Pelaku Payment Entry ditetapkan: Finance (FIN-G-01, OQ-FIN-08). |
| DOC-03 | 0.10.1 → 0.10.2 | Pelaku user story Payment Entry: staf Finance. |
| DOC-05 | 0.6.4 → 0.6.5 | To-Be: Payment Entry bertahap oleh Finance. |
| DOC-09 | 0.12.3 → 0.13 | Payment Entry dibuat Finance: role FINANCE_OFFICER (nama usulan) di §3.1, permission dan FD-37 (OQ-FIN-08). |
| DOC-10 | 0.11.2 → 0.12 | Kolom FINANCE_OFFICER di matriks CFG-J, payment_entry dipindah dari ACCOUNTANT; kombinasi role dan user UAT. |
| DOC-11 | 0.8.4 → 0.9 | SOP penjualan, pengadaan, belanja langsung, dan SOP-34: Payment Entry dibuat Finance. |
| DOC-12 | 0.8.1 → 0.8.2 | Pelaku Payment Entry ditetapkan; OQ-FIN-08 sebagian terjawab. |
| DOC-18 | 0.6.2 → 0.7 | Role FINANCE_OFFICER dan matriks §3.3: Payment Entry dibuat Finance. |
| DOC-19 | 0.4.5 → 0.4.6 | Pemegang permission payment_entry: FINANCE_OFFICER. |
| DOC-22 | 0.6.2 → 0.7 | FINANCE_OFFICER di katalog role, matriks menu dan permission; F-04 diperbarui. |
| DOC-23 | 0.5.1 → 0.6 | FIN-G-01 ditetapkan; OQ-FIN-08 sebagian terjawab (Finance membuat Payment Entry). |
| README.md | — | Butir Perlu konfirmasi disesuaikan. |

---

### 3.45 12 Desember 2026 — Semua pengeluaran diverifikasi Accounting (OQ-FIN-08 ditutup)

Keputusan pengguna: **semua pengeluaran** wajib diverifikasi Accounting sebelum dibayar. Utang pemasok dipenuhi verifikasi PI yang sudah ada; pengeluaran lain (uang muka, penggantian karyawan, refund, lainnya) diverifikasi pada Payment Entry dengan `payment_entry.verify` (FSD R-33.7, SOD-10). Mekanisme dan urutan (sebelum persetujuan) adalah usulan pemodelan, **Perlu konfirmasi**. Batas waktu pemeriksaan (OQ-FIN-25) masih terbuka. Kartu Alur P2P dan O2C: hanya teks tabel; diagram tidak ditambah node.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.8 → 0.8.9 | FIN-G-02 dan BREQ-027: semua pengeluaran diverifikasi Accounting. |
| DOC-03 | 0.10.2 → 0.10.3 | AC-PU-013c: verifikasi pengeluaran. |
| DOC-05 | 0.6.5 → 0.6.6 | To-Be: pengeluaran diverifikasi Accounting sebelum dibayar. |
| DOC-09 | 0.13 → 0.14 | R-33.7, SOD-10, payment_entry.verify: semua pengeluaran diverifikasi Accounting. |
| DOC-10 | 0.12 → 0.13 | Matriks CFG-J: payment_entry.verify untuk ACCOUNTANT. |
| DOC-11 | 0.9 → 0.9.1 | SOP-34, pengadaan, belanja langsung: verifikasi Accounting sebelum bayar. |
| DOC-12 | 0.8.2 → 0.8.3 | OQ-FIN-08 ditutup; uji verifikasi pengeluaran. |
| DOC-18 | 0.7 → 0.7.1 | payment_entry.verify dan FR-PU-013. |
| DOC-19 | 0.4.6 → 0.4.7 | Permission payment_entry.verify. |
| DOC-20 | 0.2.5 → 0.2.6 | PAYMENT_ENTRY: verified_by, verified_at. |
| DOC-22 | 0.7 → 0.7.1 | payment_entry.verify di matriks menu dan permission. |
| DOC-23 | 0.6 → 0.7 | OQ-FIN-08 ditutup; FIN-G-02 ditetapkan. |
| DOC-24 | 0.3.3 → 0.3.4 | WFT-04: verifikasi berlaku untuk semua pengeluaran. |
| README.md | — | Butir Perlu konfirmasi disesuaikan. |

---

### 3.46 12 Desember 2026 — Urutan SOP-34 dibetulkan

Di §3.45 verifikasi Payment Entry tertulis di slot bayar 11.00–12.00. Dibetulkan: Payment Entry dibuat saat Finance merangkum, diverifikasi Accounting sebelum approval, dan slot 11.00–12.00 hanya untuk transfer. Batas waktu pemeriksaan (OQ-FIN-25) belum diputuskan.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-11 | 0.9.1 → 0.9.2 | SOP-34: urutan langkah. |

---

### 3.47 12 Desember 2026 — Gym sebagai BU tersendiri (OQ-FIN-02 ditutup)

Keputusan pengguna: Gym adalah BU tersendiri karena ke depan akan ada project lain yang tetap di bawah BU Gym. PT legalnya PT A1 (GYM). Nama project belum ditentukan. Struktur contoh di DOC-10, DOC-16, dan mockup ("BU 1 → Project A1 (GYM)") **tidak** diubah; itu data ilustrasi.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.9 → 0.8.10 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| DOC-05 | 0.6.6 → 0.6.7 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| DOC-10 | 0.13 → 0.13.1 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| DOC-12 | 0.8.3 → 0.8.4 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| DOC-18 | 0.7.1 → 0.7.2 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| DOC-19 | 0.4.7 → 0.4.8 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| DOC-23 | 0.7 → 0.7.1 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |

---

### 3.48 13 Desember 2026 — Audit peta: multi dan selfonly ditinjau

Kelompok `multi` dibandingkan dengan skrip (pesan error, nominal, pelaku pembayaran): tidak ada pertentangan selain tiga sisa keputusan Payment Entry yang dibetulkan di bawah. Kelompok `selfonly` sebagian besar aturan FSD dan kriteria uji yang wajar hanya ada di satu dokumen; dibiarkan. Butir tidak dibaca satu per satu.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| DOC-04 | 0.8.3 → 0.8.4 | RTM FR-PU-013: AC-PU-013a–c dan verifikasi Accounting sebelum bayar. |
| DOC-18 | 0.7.2 → 0.7.3 | FR-SL-011: Payment Entry penerimaan dibuat Finance. |
| DOC-22 | 0.7.1 → 0.7.2 | Tabel SoD: SOD-10 dan pengecualian DBO pada SOD-01. |

---

### 3.49 13 Desember 2026 — Audit peta: butir tertutup dikeluarkan dari pending

`pending` turun dari 169 ke 134. Di `tools/knowledge-map/kg/build.js`: tag Usulan diabaikan bila statusnya sudah Closed, Ditetapkan, Sejalan, atau Terjawab (mis. judul kolom "Usulan awal / Status: Closed"); kata kerja "ditahan" di US-063, R-36.10, R-42.6, dan FD-42 bukan status Ditahan. Isi dokumen tidak diubah.

---

### 3.50 13 Desember 2026 — Kartu Alur: verifikasi Accounting di diagram dan panah dirapikan

Diagram disamakan dengan `R-33.7` (semua pengeluaran diverifikasi Accounting sebelum dibayar); tidak ada aturan baru.

| Kartu | Perubahan |
|---|---|
| P2P A | Kotak 7a **Verifikasi PE uang muka** (Accounting) sebelum bayar uang muka |
| P2P B | Lajur Accounting dan kotak 4a **Verifikasi PE penggantian**; kartu menjadi 5 peran |
| O2C C | Kotak 6 menjadi keputusan **Perlu refund?**, lalu 6a **Verifikasi PE refund** dan 6b **Bayar refund**; potong piutang dan saldo kredit tidak lewat verifikasi |

Selain itu, panah dan label yang bertabrakan di kartu P2P, O2C, Inventory, dan R2R diatur ulang tanpa mengubah isi alur.

---

### 3.51 13 Desember 2026 — Audit alur beli sampai bayar

Pemeriksaan keselarasan antar-dokumen; tidak ada keputusan baru.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-09 | 0.14 → 0.15 | Nomor aturan kembar: aturan 2150/2155 menjadi R-33.8 (R-33.7 tetap verifikasi pengeluaran) |
| DOC-01 | 0.8.10 → 0.8.11 | Peran Accountant terkait Payment Entry |
| DOC-05 | 0.6.7 → 0.6.8 | Tabel peran |
| DOC-11 | 0.9.2 → 0.9.3 | Peran dan pelaku Payment Entry |
| DOC-12 | 0.8.4 → 0.8.5 | Skenario uji verifikasi pengeluaran |
| DOC-24 | 0.3.4 → 0.3.5 | WFT-01: tahap Pending Verification (usulan) |

Belum diputuskan dan tidak diubah: penyetuju Material Request (DBO di Kartu Alur; default `PURCHASE_MANAGER` di DOC-18) dan penginput Purchase Invoice (Purchasing di Kartu Alur; Accountant di SOP-29).

---

### 3.52 13 Desember 2026 — Audit alur penjualan

Pemeriksaan keselarasan antar-dokumen; tidak ada keputusan baru.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-10 | 0.13.1 → 0.13.2 | Matriks CFG-J: `ACCOUNTANT` tidak lagi membuat/mengajukan Payment Entry (sesuai FSD §3.3) |
| DOC-18 | 0.7.3 → 0.7.4 | Matriks permission, sama |
| DOC-11 | 0.9.3 → 0.9.4 | SOP-28: langkah refund |
| DOC-12 | 0.8.5 → 0.8.6 | Skenario uji penjualan |
| DOC-05 | 0.6.8 → 0.6.9 | Diagram 6C.2: jalur bayar lebih dulu |

---

### 3.53 13 Desember 2026 — Audit alur persediaan (opname)

Pemeriksaan keselarasan antar-dokumen. Persetujuan tambahan `APPROVER` untuk selisih besar sudah ada di FSD R-39.6 dan DOC-18; yang dilengkapi adalah hak akses dan alurnya (disetujui pengguna).

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-09 | 0.15 → 0.16 | Hak `APPROVER` menyetujui opname tingkat tambahan |
| DOC-10 | 0.13.2 → 0.13.3 | Hak `APPROVER` menyetujui opname tingkat tambahan |
| DOC-12 | 0.8.6 → 0.8.7 | Skenario uji opname |
| DOC-18 | 0.7.4 → 0.7.5 | Hak `APPROVER` menyetujui opname tingkat tambahan |
| DOC-19 | 0.4.8 → 0.4.9 | Hak `APPROVER` menyetujui opname tingkat tambahan |
| DOC-22 | 0.7.2 → 0.7.3 | Hak `APPROVER` menyetujui opname tingkat tambahan |
| DOC-24 | 0.3.5 → 0.3.6 | WFT-07 tingkat kedua |
| Kartu Alur Persediaan | — | Penyetuju tambahan `APPROVER` (sebelumnya tertulis Controller) |

Nilai CFG-ST08 tetap **Perlu konfirmasi**.

---

### 3.54 14 Desember 2026 — Audit alur akuntansi: checklist tutup buku

Empat item yang ditetapkan 7 Des 2026 (DOC-18 §13) belum ada di FSD, Workbook, SOP, dan uji. Sifat menahan/peringatan adalah usulan, **Perlu konfirmasi**.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-09 | 0.16 → 0.17 | FD-14: CL-09–CL-12 |
| DOC-10 | 0.13.3 → 0.13.4 | CFG-I11–I14 |
| DOC-11 | 0.9.4 → 0.9.5 | SOP-10: empat item checklist |
| DOC-12 | 0.8.7 → 0.8.8 | Skenario uji checklist |
| DOC-18 | 0.7.5 → 0.7.6 | Rujukan ke CL-09–CL-12 |
| Kartu Alur R2R dan P2P | — | Keterangan syarat tutup buku disamakan |

### 3.55 15 Desember 2026 — Hasil meeting Procurement (material dan SPK)

Sumber: rekaman Procurement 1–6, catatan, whiteboard, dan tanggapan BA, dirangkum di DOC-26. Pokok perubahan: PO material dua tingkat (SPV, lalu Kepala Procurement ≥ Rp5 jt); ambang Rp50 jt dipindah ke SPK dengan Pak Gun sebagai penyetuju tambahan; alur SPK baru; Voucher Pengeluaran sebagai dokumen internal Finance yang berbeda dari Purchase Invoice; belanja langsung dipertahankan dengan istilah dan alur meeting; kontrol material alam di-hold.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-26 | baru → 1.0 | Notulen meeting Procurement |
| DOC-18 | 0.7.6 → 0.8 | §1.1, §3, §4.3, §5.3, §5.3A, §5.4, FR-PU-001–030, BR-OPS-031–033, CFG-PU07/10–12, OPS-VAL-039–044, OPS-SOD-09–10, §10.2, §12, §14 |
| DOC-05 | 0.6.9 → 0.7 | §6C.1, §6C.3, §6C.4, ringkasan pembelian, tabel peran |
| DOC-21 | 1.6.1 → 1.7 | DOC-26, akronim MOM, awalan OQ-PRC |
| DOC-09 | 0.17 → 0.18 | Role procurement, OPS-SOD-02, SCR-50, FD-36 R-36.2/R-36.4, FD-37 |
| DOC-10 | 0.13.4 → 0.14 | CFG-J08, matriks permission, template §3.4, CFG-PU05/07/10, CFG-PU11–12 |
| DOC-11 | 0.9.5 → 0.10 | SOP-29, SOP-30 |
| DOC-12 | 0.8.8 → 0.8.9 | M14 dan peta modul |
| DOC-19 | 0.4.9 → 0.5 | §3.6, §7, §8, OQ-OPS-10, §10.2 |
| DOC-20 | 0.2.6 → 0.3 | §4.6A entitas usulan, MATERIAL_REQUEST, QD-OPS-12 |
| DOC-22 | 0.7.3 → 0.8 | §B.3, §E.2, §E.4.2 |
| DOC-24 | 0.3.6 → 0.4 | WFT-02, WFT-03 dua tingkat, OQ-WF-03, WF-GAP-05 |
| FILE-11 | 15 Des 2026 | Kartu A dan B diselaraskan (lajur PM, Kepala Procurement, Vendor; tanpa DP; Voucher Pengeluaran); kartu D baru: perbandingan alur lama vs baru (material dan SPK) |

**Masih terbuka:** layar (SCR), SOP, dan workflow (WFT) untuk SPK dan Voucher Pengeluaran belum dirancang; entitas DOC-20 §4.6A masih usulan; DOC-25 belum tercatat di §1 (dicatat 16 Des 2026, §3.57).

### 3.56 15 Desember 2026 — Telaah folder Procurement Pak Yadi

Folder berisi flowchart dan jobdesc staf procurement, Form PR, form komparasi harga, dashboard komparasi, dan data link. Hasil meeting tetap berlaku bila berbeda; butir yang belum dibahas dijadikan pertanyaan lanjutan.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-26 | 1.0 → 1.1 | §6.1 OQ-PRC-11–20; catatan GM Procurement = Kepala Procurement; T-05 selesai, T-06 baru |
| DOC-18 | 0.8 (tanpa kenaikan) | Label role PURCHASE_MANAGER: Kepala / GM Procurement |

### 3.57 16 Desember 2026 — Telaah gap wadah subtugas 1.2.1

Cakupan 1.2.1 ditegaskan sebagai wadah data (struktur, field, format, template), bukan isi data. Isi COA di seluruh DOC berstatus Usulan sampai workshop COA. Rincian keputusan, hold, dan pertanyaan ke atasan: DOC-25 §5–§7.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.1 → 0.2 | §3.1 status wadah; §5 keputusan dan slot akun usulan; §6 hold HD-01–HD-06; §7 pertanyaan TA-01–TA-13; §8 penyelarasan tertunda; dicatat di §1 |
| DOC-10 | 0.14 → 0.15 | Label akun §2.D.1 menjadi Usulan; slot akun usulan; WRITE_OFF; CFG-C03, CFG-D02, CFG-D08, CFG-F01/F03, CFG-ST08; format NPWP/NITKU |
| DOC-16 | 1.4.1 → 1.4.2 | §4.2 label akun menjadi Usulan |
| DOC-19 | 0.5 → 0.5.1 | §6 Usulan; OQ-OPS-11 ditutup; daftar UOM standar; penyetuju opname |
| DOC-18 | 0.8 → 0.8.1 | FR-ST-009 dan CFG-ST08: penyetuju opname Manager Accounting |
| DOC-09 | 0.18 → 0.18.1 | R-39.6 penyetuju opname |
| DOC-24 | 0.4 → 0.4.1 | Catatan WFT opname |
| DOC-23 | 0.7.1 → 0.7.2 | OQ-FIN-23, 31, 33 ditutup; OQ-FIN-05, 07 sebagian |
| DOC-26 | 1.1 → 1.2 | Usulan SA OQ-PRC-01; OQ-PRC-16, 17 ditunda P2 |
| DOC-01 | 0.8.11 → 0.8.12 | R-BRD-OPS-07: CFG-ST08 sebagai ambang eskalasi; OQ-OPS-11 ditutup |
| DOC-11 | 0.10 → 0.10.1 | SOP opname: verifikasi kepala gudang, persetujuan Manager Accounting |
| DOC-12 | 0.8.9 → 0.8.10 | Uji persetujuan opname; OQ-OPS-11 ditutup |
| DOC-21 | 1.7 → 1.8 | DOC-25 dan ID lokal HD-/TA- |
| DOC-22 | 0.8 → 0.8.1 | Alur opname §D |
| FILE (Kartu Alur Inventory) | — | Kartu C: lajur Manager Accounting, langkah verifikasi dan eskalasi (7 langkah) |
| FILE-16 / FILE-17 | dibangun ulang | Peta pengetahuan dan peta koneksi repo; DOC-25 dan DOC-26 masuk katalog |

Rujukan OQ-OPS-11 di DOC-01, DOC-12, dan DOC-20 ditandai ditutup tanpa kenaikan versi. Alur opname (penyetuju Manager Accounting) diselaraskan di Kartu Alur Inventory kartu C, DOC-11, DOC-12, DOC-22, DOC-01, dan `kartu-glosarium.js`. DOC-21 1.8: DOC-25 dan ID lokal HD-/TA-. Peta pengetahuan (FILE-16) dan peta koneksi repo (FILE-17) dibangun ulang; DOC-25 dan DOC-26 ditambahkan ke katalog peta.

**Masih terbuka:** matriks permission opname (DOC-10 CFG-J, DOC-18 §3, DOC-22) menunggu role Manager Accounting (DOC-25 TA-07).

### 3.58 16 Desember 2026 — Kategori pengeluaran non-PO dan pemisahan batas PO

Jalur pembayaran: lewat PO, reimburse/petty cash, dan recurring/berbasis kontrak. Reimburse, petty cash, dan recurring/kontrak menjadi satu kategori non-PO yang dibedakan Jenis Biaya/COA. CFG-PU02 dibatasi untuk kewajiban PO barang/material; CFG-PU13 baru sebagai estimasi non-PO yang tidak memblokir. Rincian: DOC-25 §5 B6 dan B6a.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.2 → 0.3 | B6, B6a; slot akun 1170; HD-04 dibuka; TA-09 diperbarui |
| DOC-10 | 0.15 → 0.16 | CFG-PU02 khusus barang/material; CFG-PU13 baru; slot akun usulan 1170 |
| DOC-18 | 0.8.1 → 0.8.2 | FR-PU-005/012, BR-OPS-016, OPS-VAL-023 disesuaikan; FR-PU-031 baru; OPS-VAL-045–046 baru |
| DOC-09 | 0.18.1 → 0.18.2 | FD-37 langkah 2, R-37.1 |
| DOC-03 | 0.10.3 → 0.10.4 | AC-PU-012b |
| DOC-11 | 0.10.1 → 0.10.2 | SOP-30 dan glosarium SOP |
| DOC-22 | 0.8.1 → 0.8.2 | Direct Purchase sebagai kategori non-PO |
| DOC-24 | 0.4.1 → 0.4.2 | Syarat WFT Belanja Langsung |
| DOC-01 | 0.8.12 → 0.8.13 | Tabel kontrol pengadaan dan belanja langsung |
| DOC-05 | 0.7 → 0.7.1 | Tabel to-be belanja langsung |
| DOC-19 | 0.5.1 → 0.5.2 | §3.6 CFG-PU02, CFG-PU13 |
| DOC-23 | 0.7.2 → 0.7.3 | FIN-G-03, OQ-FIN-27 sebagian terjawab |
| DOC-26 | 1.2 → 1.3 | OQ-PRC-06 ditutup |
| FILE (Kartu Alur P2P) | — | Kartu B: Belanja Langsung / pengeluaran non-PO |
| `kartu-glosarium.js` | — | CFG-PU02, CFG-PU13, OPS-VAL-023, OPS-VAL-045, OPS-VAL-046 |
| FILE-16 / FILE-17 | dibangun ulang | Peta pengetahuan dan peta koneksi repo |

**Masih terbuka:** daftar Jenis Biaya, bukti wajib, jalur pajak/BPJS, dan penyetuju non-PO (DOC-25 TA-09); entitas master Jenis Biaya dan kontrak belum dimodelkan di DOC-19/DOC-20.

### 3.59 16 Desember 2026 — Jawaban TA-02, TA-03, TA-09

Slot akun hasil telaah 1.2.1 disetujui, dengan prinsip COA tetap dapat ditambah dan diubah oleh Accounting & Finance. Dimensi akuntansi dipakai sebagai standar sementara. Pembayaran rutin, termasuk setoran pajak dan BPJS, masuk kategori non-PO.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.3 → 0.4 | TA-02 dan TA-03 terjawab, TA-09 sebagian; A3, A4, B6, §3.1, §5.2 |
| DOC-02 | 0.8.3 → 0.8.4 | FR-008: tambah akun setelah go-live, ubah nama dengan audit, akun bertransaksi hanya dinonaktifkan |
| DOC-10 | 0.16 → 0.17 | §2.D.1 penanda slot disetujui dan aturan perubahan COA; CFG-F01 standar sementara |
| DOC-18 | 0.8.2 (tetap) | FR-PU-031: pembayaran rutin, pajak, BPJS |
| DOC-23 | 0.7.3 (tetap) | OQ-FIN-27 |
| FILE-16 / FILE-17 | dibangun ulang | Peta pengetahuan dan peta koneksi repo |

**Masih terbuka:** daftar Jenis Biaya, bukti wajib, penyetuju non-PO, dan slot Utang BPJS (TA-09); kode akun final (TA-01).

### 3.60 16 Desember 2026 — Jawaban TA-09b, TA-12, TA-10b

Penyetuju pengeluaran non-PO mengikuti alur normal (SPV, lalu area cabang bila dari cabang); melebihi RAB cukup peringatan; rating vendor diperbarui tim Procurement. Ditemukan celah workflow: scope Cabang dan penyetuju atasan pengaju belum ada.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.4 → 0.5 | B6, HD-06, TA-09, TA-10, TA-12, §8 |
| DOC-18 | 0.8.2 → 0.8.3 | FR-PU-030 peringatan RAB; FR-PU-031 rute penyetuju |
| DOC-24 | 0.4.2 → 0.4.3 | WF-GAP-10, OQ-WF-09 |
| DOC-26 | 1.3 → 1.4 | OQ-PRC-02, OQ-PRC-19 sebagian terjawab |
| FILE-16 / FILE-17 | dibangun ulang | Peta pengetahuan dan peta koneksi repo |

**Masih terbuka:** jabatan penyetuju area cabang dan sumber data atasan (OQ-WF-09); level kontrol RAB (OQ-FIN-14).

### 3.61 16 Desember 2026 — Role Manager Accounting dan voucher alokasi antar-PT

TA-07b: role baru `ACCOUNTING_MANAGER` menyetujui dan memposting opname; kepala gudang memverifikasi lewat permission baru `stock_reconciliation.verify`. TA-08: Voucher Pengeluaran boleh dialokasikan ke beberapa PT; saat otorisasi sistem membentuk jurnal per PT dan pasangan antar-PT otomatis. Modul workflow diselaraskan: WFT-05 (non-PO, termasuk TA-09b), WFT-07 (opname), dan WFT-08 baru (Voucher Pengeluaran).

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.5 → 0.6 | A10, B2, TA-07, TA-08, §3.1, §8 |
| DOC-24 | 0.4.3 → 0.5 | WFT-05, WFT-07, WFT-08 baru; §10.1; FR-WF-019 |
| DOC-18 | 0.8.3 → 0.8.4 | Role dan permission opname, OPS-SOD-05, matriks; BR-OPS-031 diputuskan, FR-PU-021, OPS-VAL-047 |
| DOC-09 | 0.18.2 → 0.18.3 | §3.1 role, permission, FD-39, R-39.6 |
| DOC-10 | 0.17 → 0.18 | CFG-J04, CFG-J08, matriks permission |
| DOC-19 | 0.5.2 → 0.5.3 | §8 permission opname |
| DOC-22 | 0.8.2 → 0.8.3 | Matriks permission, alur opname, Voucher Pengeluaran |
| DOC-20 | 0.3 → 0.3.1 | DISBURSEMENT_VOUCHER_ALLOCATION |
| DOC-11 | 0.10.2 → 0.10.3 | SOP opname |
| DOC-12 | 0.8.10 → 0.8.11 | Uji opname |
| DOC-26 | 1.4 → 1.5 | OQ-PRC-01 ditutup |
| FILE (Kartu Alur Inventory, Kartu Alur P2P) | — | Role opname; alokasi lintas PT |
| `kartu-glosarium.js` | — | OPS-VAL-047, ACCOUNTING_MANAGER |
| FILE-16 / FILE-17 | dibangun ulang | Peta pengetahuan dan peta koneksi repo |

**Masih terbuka:** nilai ambang eskalasi opname (TA-07a); WF-GAP-10 (scope Cabang, atasan pengaju); OQ-PRC-07 (hubungan approval voucher dan Payment Entry); OPS-VAL-047 masih usulan.

---

### 3.62 16 Desember 2026 — Audit menyeluruh dan daftar hold/pertanyaan baru

Audit oleh empat agen paralel (teks usang terhadap keputusan 16 Des, integritas rujukan dan register, inventaris pertanyaan terbuka, celah wadah Finance), lalu setiap temuan diverifikasi langsung. Teks yang bertentangan diperbaiki; DOC-25 §6/§7 disusun ulang dengan pemisahan Data vs Keputusan, duplikat lintas dokumen digabung, dan TA-14–TA-23 baru. Temuan yang belum dikerjakan dicatat di DOC-25 §8. Non-DOC: Kartu P2P, glosarium Kartu, baris register DOC-18/DOC-24/FILE-11.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.6 → 0.7 | §6 hold (Jenis, HD-07–10), §7 Keputusan/Data/terjawab/rujukan, TA-14–23, §8 |
| DOC-01 | 0.8.13 → 0.8.14 | OQ-OPS-11, penyetuju belanja langsung, COA Usulan |
| DOC-02 | 0.8.4 → 0.8.5 | Q-005 NPWP/NITKU |
| DOC-03 | 0.10.4 → 0.10.5 | AC-ST-009c, AC-PU-031d, catatan user story FR-PU-016 sampai 030 |
| DOC-04 | 0.8.4 → 0.8.5 | OQ-OPS-11 ditutup |
| DOC-05 | 0.7.1 → 0.7.2 | Opname, NPWP/NITKU, belanja langsung |
| DOC-09 | 0.18.3 → 0.18.4 | Penyetuju belanja langsung, verify di SCR-54/FD-39, OQ-OPS-11 |
| DOC-10 | 0.18 → 0.19 | CFG-J04, contoh user, fin.apr.a1, C10, butir #6, catatan 2120 |
| DOC-11 | 0.10.3 → 0.10.4 | SOP-30 rute jenis biaya, format NPWP/NITKU |
| DOC-12 | 0.8.11 → 0.8.12 | OQ-FIN-05 |
| DOC-13 | 1.6 → 1.6.1 | Label akun Usulan |
| DOC-16 | 1.4.2 → 1.4.3 | Catatan slot §4.2 |
| DOC-18 | 0.8.4 → 0.8.5 | Jumlah FR/validasi, OQ-OPS-11, catatan matriks/kartu, COA usulan, FR-PU-031 |
| DOC-19 | 0.5.3 → 0.5.4 | clubs → dimensi Cabang, uang muka pelanggan |
| DOC-20 | 0.3.1 → 0.3.2 | OQ-OPS-11 |
| DOC-21 | 1.8 → 1.9 | OPS-VAL-015–047, WFT-03, urutan riwayat |
| DOC-22 | 0.8.3 → 0.8.4 | Tabel §B.3, matriks §C, CFG-J04 |
| DOC-23 | 0.7.3 → 0.7.4 | OQ-FIN-07, OQ-FIN-32 |
| DOC-24 | 0.5 → 0.5.1 | §6 aktor, WFT-05 blokir terbit, WFT-08 pembuat |
| DOC-26 | 1.5 → 1.6 | X-02, X-05, X-07, OQ-PRC-10 |

### 3.63 16 Desember 2026 — Tindak lanjut temuan audit

Empat temuan audit di DOC-25 §8 yang tidak menunggu keputusan dikerjakan. FILE-08 Mockup-Menu.html diubah langsung pada data role tertanam karena pembangunnya (TOOL-07) tidak ada di repositori; perubahan akan tertimpa bila TOOL-07 dipulihkan dan dijalankan dengan sumber lama.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.7 → 0.8 | §8 diperbarui |
| DOC-03 | 0.10.5 → 0.11 | US-PU-016–US-PU-030 (Usulan) |
| DOC-04 | 0.8.5 → 0.8.6 | Baris FR-PU-016–031; cakupan pembelian; status COA Usulan |
| DOC-06 | 0.8.1 → 0.8.2 | BANK_ACCOUNT: bank_code, bank_branch, account_holder_name |
| DOC-22 | 0.8.4 → 0.8.5 | §C kolom ACCOUNTING_MGR, PURCH_SPV, PROJECT_MGR |
| FILE-08 | — | Data role: 22 role, izin opname/belanja langsung/Payment Entry diselaraskan |

### 3.64 16 Desember 2026 — Reklasifikasi pertanyaan akun

Seluruh kode akun masih Usulan sampai workshop COA dan akun dapat ditambah tanpa perubahan program (FR-008). DOC-25 §7: TA-16 dipindah ke Data; slot akun di TA-15, TA-18, TA-21, TA-23 menjadi agenda workshop COA (TA-01); §7.1/§7.2 diurutkan per divisi.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.8 → 0.9 | §7 per divisi; reklasifikasi pertanyaan akun |
| DOC-25 | 0.9 → 0.10 | §7.1 dipecah: 7.1.1 Lingkup go-live, 7.1.2 Alur dan aturan proses |

### 3.65 16 Desember 2026 — Jawaban lingkup go-live dan alur non-PO

K1: PPh/BPJS oleh sistem, Master Kontrak, modul unit/PPJB, dan register aset tetap tidak masuk go-live. K2: amortisasi biaya dibayar di muka otomatis. K3: Voucher Pengeluaran non-PO dibuat Finance, termasuk Finance cabang di bawah HO (`FINANCE_OFFICER`). K4: penyetuju non-PO jenis biaya staf → SPV → DBO (menggantikan area cabang; DBO memakai scope BU/project, D-ORG-19). TA-06 sedang ditanyakan, TA-17 perlu penjelasan ulang, TA-18 di-hold (HD-11), TA-24 baru.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.10 → 0.11 | §5.1 K1–K4, §6 HD-07/09/11, §7, §8 |
| DOC-24 | 0.5.1 → 0.5.2 | WFT-05, WF-GAP-10, OQ-WF-09, WFT-08 |
| DOC-18 | 0.8.5 → 0.8.6 | FR-PU-031, OPS-VAL-046, §2 PPh, §3.4 |
| DOC-10 | 0.19 → 0.19.1 | Matriks procurement: FINANCE_OFFICER |
| DOC-03 | 0.11 → 0.11.1 | AC-PU-031d |
| DOC-01 | 0.8.14 → 0.8.15 | Penyetuju jenis biaya |
| DOC-09 | 0.18.4 → 0.18.5 | Penyetuju jenis biaya, SOP-30 |
| DOC-11 | 0.10.4 → 0.10.5 | SOP-30 |
| DOC-22 | 0.8.5 → 0.8.6 | Catatan §C |

### 3.66 17 Desember 2026 — Audit arsitektur sebelum rilis ke tim developer

Empat area diaudit (TRD/handover, model data, diagram/workflow, kebersihan repositori). Butir yang tidak butuh keputusan diperbaiki: urutan lock posting disatukan (DOC-12 aturan emas 17 = DOC-17 §6.1 = DOC-20 §6.2), format kunci idempotensi disatukan (`<document_type>:<document_id>:<EVENT>:<posting_version>`, **Usulan standar SA**), nama PK yang bentrok di DOC-06 diganti, DOC-12 §11 disusun ulang, M17 (SPK dan Voucher Pengeluaran) dipisah dan diblokir, DOC-17 dan DOC-07/08 diperbarui, README root dan `Technical Side/README.md` ditulis, README DOC memperingatkan ERD-Viewer basi.

Belum dikerjakan karena menunggu keputusan: model persetujuan go-live (OQ-WF-01), dokumen pembentuk jurnal antar-PT dari Voucher Pengeluaran, nama orang di spesifikasi, status `Reference PM/` dan bahan Procurement, pelacakan `DOC/CLAUDE.md` di Git (baris FILE register di atas menyebutnya dihapus, padahal masih ter-track), dan pembangunan ulang ERD-Viewer/`.drawio` (perlu Python 3).

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-02 | 0.8.5 → 0.8.6 | FR-052 CFG-P01–P07 |
| DOC-03 | 0.11.1 → 0.11.2 | Rentang CFG-P01–P07 |
| DOC-06 | 0.8.2 → 0.8.3 | MC-11 nama PK unik (9 PK diganti), MC-12 kolom dimensi, tabel area subjek |
| DOC-07 | 0.5.3 → 0.6 | Cakupan; CMP-01 dan DEP-01 digambar ulang sesuai DOC-17; FINANCE_OFFICER; verifikasi Payment Entry; SWL-17 Voucher Pengeluaran (usulan) |
| DOC-08 | 0.5.2 → 0.6 | Cakupan; Finance Officer dan verifikasi; jalur Voucher lintas PT; cabang approval 3.2 |
| DOC-09 | 0.18.5 → 0.18.6 | SCR-49/FD-36 MR oleh PM tanpa ambang; izin Approval Inbox; R-41.1 kunci idempotensi |
| DOC-10 | 0.19.1 → 0.19.2 | `direct_purchase.approve` untuk APPROVER (langkah DBO) |
| DOC-12 | 0.8.12 → 0.9 | Sumber, urutan baca, kamus, aturan emas 13/17/19/22, §6.4, §6.7, M17, §11 disusun ulang |
| DOC-13 | 1.6.1 → 1.6.2 | §4 diagram lama diganti rujukan DOC-06 |
| DOC-17 | 0.3.1 → 0.4 | Lingkup 15–16 Des, dimensi Cabang, Workflow (usulan), §6.1 aturan baku posting, job terjadwal, keamanan, fase ↔ milestone, §12.1 catatan teknis |
| DOC-18 | 0.8.6 → 0.8.7 | `direct_purchase.approve` APPROVER (K4); §8 kunci idempotensi |
| DOC-19 | 0.5.4 → 0.5.5 | `direct_purchase.approve` APPROVER (K4) |
| DOC-20 | 0.3.2 → 0.3.3 | PO approval selalu wajib; DOCUMENT_APPROVAL dan DISBURSEMENT_VOUCHER Perlu konfirmasi; §4.6A belum boleh dibangun; DR-OPS-020 |
| DOC-22 | 0.8.6 → 0.8.7 | Matriks §E `direct_purchase.approve` APPROVER |
| DOC-21 | 1.9 → 1.9.1 | Rentang aturan emas 1–22 |
| DOC-24 | 0.5.2 → 0.6 | Catatan engineering, WF-GAP-11, §10.0 katalog state/aksi, actor_kind dan scope GROUP, DBO = APPROVER, OQ-WF-10/11, A-WF-04 |
| README root, DOC/README.md, Technical Side/README.md | — | Peta folder, status label, peringatan file ERD basi, DOC-24/25/26 dan Kartu Alur |
### 3.67 17 Desember 2026 — Pembangunan ulang file ERD hasil generator

Menutup butir "pembangunan ulang ERD-Viewer/`.drawio` (perlu Python 3)" di §3.66 dan §3.25. Butir ini hanya tertunda karena alat, bukan keputusan. Dibangun dengan TOOL-08 dari DOC-06 0.8.3 + DOC-20 0.3.3; tidak ada dokumen sumber yang berubah.

| Dokumen | Versi | Perubahan |
|---|---|---|
| FILE-05 `ERD-Viewer.html` | *generated* | 143 → 151 entitas, 22 → 23 area, 443 → 455 relasi. Baru tampil: `COMPANY_DEFAULT_ACCOUNT`, serta entitas usulan §4.6A `DISBURSEMENT_VOUCHER`, `DISBURSEMENT_VOUCHER_ALLOCATION`, `SERVICE_CONTRACT`, `SERVICE_CONTRACT_ADDENDUM`, `PROGRESS_OPNAME`, `HANDOVER_CERTIFICATE`, `VENDOR_VERIFICATION` (tetap **Usulan / Perlu konfirmasi**, belum boleh dibangun) |
| FILE-04 `ERD-Accounting.drawio` | *generated* | Dibangun ulang dari ERD 0.8.3 (13 halaman) |
| FILE-07 `ERD-Operasional.drawio` | *generated* | Dibangun ulang dari DOC-20 0.3.3 (10 halaman, termasuk §4.6A) |
| DOC/README.md | — | Peringatan file basi dipersempit ke Peta Arsitektur (FILE-06); contoh perintah §5 memakai label build 17 Des 2026 |

**Masih terbuka (tidak dikerjakan di sini):** FILE-06 Peta Arsitektur tetap snapshot 9 Des 2026 (diperbarui manual); status `Reference PM/` (isi `05-desain-ui` identik dengan `04-kontrak-api`, tautan di `Reference PM/README` tidak cocok dengan nama file); file 1 byte `Technical Side/Property` (commit 16 Des, maksud pembuat perlu dikonfirmasi); pelacakan `DOC/CLAUDE.md` di Git.

### 3.68 17 Desember 2026 — Koreksi pertentangan antar-dokumen

Saat dokumen disusun ulang per modul untuk tim developer (repo Alirgo), tercatat 120 pertentangan antar-dokumen. Di sini dikoreksi **64 butir** yang jawabannya sudah ada: (a) keputusan bertanggal yang lebih baru, (b) status **Perlu konfirmasi**/Open yang sebenarnya sudah ditutup, atau (c) kesalahan rujukan dan istilah. **Tidak ada keputusan baru** yang dibuat di sini; setiap koreksi menyebut keputusan sumbernya. Dari 64 butir itu, 44 tuntas dan 20 baru terkoreksi pada bagian yang sudah diputuskan; sisanya tetap terbuka.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.15 → 0.8.16 | Lingkup Purchase: Supplier Quotation P0 dan uang muka hanya untuk SPK (keputusan 15 Des 2026) |
| DOC-02 | 0.8.6 → 0.8.7 | Indeks FR-PU-003 (P0), 004, 006 (dua tingkat), 007 (1161); BR-010 dan Q-010 (pattern ditetapkan); BR-019 pengecualian DBO |
| DOC-03 | 0.11.2 → 0.12 | AC pembelian mengikuti keputusan 15–16 Des 2026 (AC-PU-001a, 002b–c, 004a, 005b, 006a/c/d, 007a–b, 010c; US-PU-003 P0); AC-SL-002b nomor saat simpan; AC-038a; AC-043c teks label |
| DOC-04 | 0.8.6 → 0.8.7 | RTM FR-PU-003, 004, 006, 007 dan batas round-off mengikuti keputusan terbaru |
| DOC-06 | 0.8.3 → 0.8.4 | Status COMPANY (+DRAFT) dan ORG_UNIT (ACTIVE/INACTIVE); indeks dimensi di luar transaksi; D-01b, QD-005, QD-011, QD-013, dan batas round-off ditutup sesuai keputusan 7 Des 2026; DR-018 dan scope ORG_UNIT memuat pengecualian DBO; `setup.manage`; RP-003 diperbaiki agar tabel terbaca |
| DOC-07 | 0.6 → 0.6.1 | SWL-01 pemosting; SWL-08 dan SD-04 mengikuti FD-14 (CL-07–CL-12, pengecualian hanya item manual, periode berurutan); label laporan manajemen |
| DOC-09 | 0.18.6 → 0.19 | Penyelarasan dengan keputusan terbaru: R-03.3, R-04.1, FD-08 submit, FD-10 urutan kunci, FD-15 status, FD-17 (R-17.7 baru) dan FD-18 jalur in-process, R-19.1, R-22.9, FD-23 NPWP, FD-25 keunikan rekening, FD-34, FD-36, FD-37 penyetuju per jenis dan sumber dana transfer, OPS-SOD-05, R-39.1, R-39.6, FD-41, R-42.4, §7 kanal notifikasi |
| DOC-10 | 0.19.2 → 0.19.3 | CFG-F06 dan langkah A6 (project bawaan dan selalu wajib), CFG-M03, CFG-PU02, rentang CFG-PU01–PU13, ACC-VAL-040, kategori satuan, tipe gudang LOANABLE, pengelola Item Price, §5.7 |
| DOC-11 | 0.10.5 → 0.10.6 | SOP-03 (project bawaan), contoh SOP-05, SOP-12, SOP-14 (sumber luar), SOP-19, SOP-25, SOP-27 langkah B.2, SOP-30 sumber dana transfer, SOP-36 akun 2170, ringkasan peran dan glosarium |
| DOC-12 | 0.9 → 0.9.1 | Aturan emas 15 (lapisan FIFO bukan append-only); SCR-26 P1; batas mundur tanggal CFG-ST07; urutan lock §6.2; QD-013 dihapus dari §11 karena sudah ditetapkan |
| DOC-13 | 1.6.2 → 1.6.3 | §3.11 grain ACCOUNT_BALANCE sesuai DOC-06 D-03 |
| DOC-17 | 0.4 → 0.4.1 | §12 batas transaksi mundur: CFG-ST07 dan periode tertutup, bukan CFG-ST05 |
| DOC-18 | 0.8.7 → 0.8.8 | Uang muka kontraktor ke 1161 (OQ-PRC-10 ditutup): FR-PU-007, §5.3A, BR-OPS-024, §8; BR-OPS-027 waktu penomoran; OPS-VAL-029; FR-PU-012 penyetuju per jenis dan sumber dana transfer |
| DOC-19 | 0.5.5 → 0.5.6 | MD-087 menjadi P0; batas kredit tidak diwarisi dari Customer Group; tipe gudang LOANABLE |
| DOC-20 | 0.3.3 → 0.3.4 | Komentar kolom UOM_CATEGORY, ITEM_GROUP_DEFAULT, MATERIAL_REQUEST, dan STOCK_RECONCILIATION_ITEM (qty pada jam snapshot); DR-OPS-018 batas mundur; §4.6A klausul mutlak dan rujukan FR. Struktur tabel tidak berubah |
| DOC-22 | 0.8.7 → 0.8.8 | §D.2 Procure to Pay: MR disetujui PM, PO tanpa DP, uang muka SPK ke 1161 |
| DOC-24 | 0.6 → 0.6.1 | D-WF-09: nomor dokumen mengikuti seri (QD-OPS-11) |
| DOC-25 | 0.11 → 0.11.1 | AL-35: laporan arus kas belum ada di baseline (sebelumnya tertulis P0) |
| FILE-04, FILE-05, FILE-07 | *generated* | Dibangun ulang dari DOC-06 0.8.4 + DOC-20 0.3.4. Jumlah tetap 151 entitas, 23 area, 455 relasi; yang berubah hanya komentar enam kolom. Python tidak tersedia di mesin penyusun, jadi dipakai padanan Node.js dari TOOL-08 yang lebih dulu diuji: dari sumber lama hasilnya identik byte-per-byte dengan file sebelumnya |
| DOC/README.md | — | Versi sumber ERD dan contoh perintah §5 |

> **Dikoreksi di §3.69:** pernyataan di bawah terlalu luas. Setelah dicocokkan dengan keputusan yang ada, sebagian besar butir ini sudah terjawab atau cukup diputuskan System Analyst.

**Masih terbuka: 56 butir yang belum punya keputusan**, ditambah sisa dari 20 butir di atas. Yang paling banyak menahan:

| Topik | Dokumen yang berbeda | Penjawab |
|---|---|---|
| Voucher APPROVED yang gagal diposting, aturan persetujuan dua tingkat, satu baris round-off untuk beberapa project | DOC-09 FD-09, DOC-11 SOP-07, DOC-06 §7.1 dan RP-004 | System Analyst, Accounting |
| PI sebelum barang datang: hanya termin CBD atau semua PO | DOC-18 §5.3, DOC-26 §2 vs FR-PU-010, R-36.9, CFG-PU03 | Procurement, Finance |
| Siapa yang mencatat Purchase Receipt, dan nilai CFG-PU09 | DOC-09 FD-36, DOC-19 §8 vs DOC-18 §3.3–§3.4, DOC-26 M-08 | Procurement |
| Penjualan bayar dulu tanpa DP: bukti pelanggan sudah membayar | DOC-12 §10 vs R-35.9, BR-OPS-024 (OQ-FIN-35) | Finance, Accounting |
| Faktur termin SPK tanpa penerimaan (CFG-PU08), dan kapan 3 pembanding wajib | DOC-18 §5.3A vs FR-PU-011, CFG-PU11 | Accounting, Procurement |
| Penanda tangan rekonsiliasi bank (satu atau dua tingkat) dan satu jurnal untuk beberapa mutasi | DOC-09 FD-27, R-26.5 vs DOC-17 §4.3, R-29.4 | Finance |
| Pemegang `group_param.manage`, `bank_account.manage`, `bank.internal_transfer`, `audit.view` | DOC-09 §3.3, DOC-22 vs DOC-10 §2.J (DOC-22 F-09, GAP-12) | Finance Controller |
| Saldo 3900 dan CL-11: menahan tutup buku atau hanya peringatan | DOC-09 FD-14 vs R-13.3, CFG-M02, DOC-20 DR-OPS-019 | Controller |
| Akun 1160 masih dibutuhkan atau tidak, dan peran akun default untuk 1161 (`ADVANCE_PAID` hanya satu) | DOC-06 §5.2.1, DOC-10 §2.D vs DOC-26 M-06, OQ-PRC-10 | Accounting (workshop COA) |

Daftar lengkap per modul ada di repo Alirgo, branch `functional-architectures`, file `sisi-teknis/modul/<modul>/terbuka.md`.

### 3.69 17 Desember 2026 — Penyaringan pertanyaan terbuka dan penghapusan role CFO

Daftar pertanyaan bisnis yang disusun dari §3.68 berisi 33 butir. Setelah dicocokkan dengan DOC-25, DOC-26, parameter berstatus Ditetapkan di DOC-10, dan DOC-23, **hanya 8 yang perlu dijawab bisnis**. Sisanya sudah terjawab, pilihan desain System Analyst, atau bahan workshop COA. **Tidak ada keputusan bisnis baru** di sini. Dua hal ditandai **Usulan**: pengganti role CFO, dan kepala gudang yang membuat jadwal opname boleh memverifikasi. Nilai yang masih rekomendasi disebut di kolom Dasar.

**Role CFO.** Jabatan CFO tidak ada di perusahaan dan tidak ada di katalog role (DOC-09 §3.1). Namanya terbawa dari mockup stakeholder. Semua penyebutannya diganti **Treasury / Finance Grup** (`GROUP_TREASURY`, scope Organisasi), yang memang satu-satunya pemegang `bank.reconciliation.sign` (**Usulan**, Perlu konfirmasi System Analyst). Penyebutan di riwayat register dan PDF `User Side (Versi Awam)` tidak diubah.

| Yang dikoreksi | Dasar |
|---|---|
| Faktur sebelum barang datang hanya untuk PO bertermin CBD | DOC-26 M-06, 15 Des 2026 |
| Pencatat Purchase Receipt: gudang, QC, Admin Logistik, staf procurement; CFG-PU09 = Ya | DOC-26 M-08; CFG-PU09, 7 Des 2026 |
| SPK: minimal 3 pembanding bila vendor belum terdaftar | CFG-PU11, DOC-26 M-03 |
| Voucher penggantian non-PO tanpa langkah Kepala Procurement; jenis biaya disetujui SPV lalu DBO | DOC-25 B6, K3, K4, 16 Des 2026. Untuk belanja barang masih **Usulan** |
| Rekonsiliasi bank satu tanda tangan Treasury Grup, bukan penyiap | D-ORG-03, FD-27, SOD-09; CFG-P03 masih rekomendasi |
| Jurnal biaya dan bunga bank: Treasury menyusun, Finance PT memposting | D-ORG-06; nilai CFG-P01 = `PREPARE` masih rekomendasi |
| Payment Entry diposting Accounting setelah disetujui, tidak otomatis | FDD-01, 7 Des 2026; SOP-34 |
| Saldo 3900 wajib nol setelah cut-over, tetapi CL-05 tidak menahan tutup buku | CFG-M02 ditetapkan 7 Des 2026; CFG-I05 (tidak menahan) masih rekomendasi |
| Faktur termin SPK berdasar Opname Progres, tidak terkena CFG-PU08 | DOC-26 S-09, FR-PU-026 |
| Opname: larangan berlaku untuk penghitung | DOC-25 A10, TA-07b |
| Penjualan ke PT sendiri dengan margin di luar baseline; barang lewat transfer antar-PT senilai harga pokok | OQ-OPS-04, 7 Des 2026 |

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-01 | 0.8.16 → 0.8.17 | R-BRD-OPS-02: faktur sebelum barang datang hanya untuk PO bertermin CBD |
| DOC-03 | 0.12 → 0.12.1 | CFO Grup diganti Treasury / Finance Grup (US-043, 053, 054); AC-PU-010c hanya CBD; AC-PU-011b faktur termin SPK |
| DOC-05 | 0.7.2 → 0.7.3 | Penyetuju belanja langsung per jenis: barang Kepala Procurement, biaya SPV lalu DBO |
| DOC-07 | 0.6.1 → 0.6.2 | Aktor UC-30: CFO Grup diganti Treasury / Finance Grup |
| DOC-09 | 0.19 → 0.19.1 | Baris CFO Grup di FD-29 dihapus; R-36.9 hanya CBD; pencatat Purchase Receipt; OPS-SOD-05 dan R-39.1 (penghitung); saldo 3900 hanya peringatan (R-13.3, R-39.7) |
| DOC-10 | 0.19.3 → 0.19.4 | CFG-PU03 pengecualian hanya CBD; CFG-PU08 tidak berlaku untuk termin SPK; CFG-G03 nilai Payment Entry |
| DOC-11 | 0.10.6 → 0.10.7 | SOP-29 (CBD, pencatat penerimaan), SOP-30 ringkasan penyetuju per jenis, OPS-VAL-025 |
| DOC-15 | 1.2.1 → 1.2.2 | §4.2: CFO Grup digabung ke Treasury / Finance Grup |
| DOC-16 | 1.4.3 → 1.4.4 | Catatan: role CFO di mockup tidak dipakai |
| DOC-17 | 0.4.1 → 0.4.2 | Rekonsiliasi bank satu tanda tangan Treasury Grup, penyiap ≠ penanda tangan (SOD-09) |
| DOC-18 | 0.8.8 → 0.8.9 | FR-PU-010, BR-OPS-024, OPS-VAL-025 (hanya CBD); FR-PU-011 dan CFG-PU08 (termin SPK); FR-PU-021 dan §10.2 (voucher non-PO tanpa langkah Kepala Procurement); §5.3A pembanding; §8 pemicu Payment Entry; OPS-SOD-05 |
| DOC-19 | 0.5.6 → 0.5.7 | CFG-PU03 hanya CBD; pemegang `purchase_receipt.submit` mengikuti DOC-18 §3.3–§3.4 |
| DOC-20 | 0.3.4 → 0.3.5 | PURCHASE_RECEIPT (CBD), SALES_INVOICE, DR-OPS-023, DR-OPS-036: pasangan SI ↔ PI antar-PT menunggu FR-SL-015 (P2). Struktur tabel tidak berubah |
| DOC-22 | 0.8.8 → 0.8.9 | Belanja langsung per jenis; dokumen pendahulu; 3900 dan 2150/2155 lama hanya peringatan |
| DOC-24 | 0.6.1 → 0.6.2 | WFT-08: voucher jenis biaya langsung ke verifikasi Accounting (DOC-25 B6, K4); untuk barang tetap usulan |
| FILE-02 Mockup | 0.8 → 0.8.1 | Pengguna simulasi "CFO Grup" menjadi "Treasury Grup (penanda tangan)"; perilaku sama |
| FILE-06 Peta Arsitektur | — | Penanda tangan rekonsiliasi: Treasury Grup, bukan penyiap. Isi lain tetap snapshot 9 Des 2026 |
| FILE-11 Kartu P2P, FILE-15 Kartu Treasury | — | Termin CBD, voucher non-PO, penyetuju per jenis; penyusun jurnal biaya bank dan penanda tangan |
| FILE-04, FILE-05, FILE-07 | *generated* | Dibangun ulang dari DOC-06 0.8.4 + DOC-20 0.3.5; jumlah entitas dan relasi tetap |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Pertanyaan bisnis yang tersisa (8, semuanya sudah terdaftar sebelumnya):**

| ID | Pertanyaan | Penjawab |
|---|---|---|
| OQ-PRC-04 | Format final nomor PO, dengan contoh PO asli | Procurement |
| OQ-PRC-12 | Perlukah perkiraan harga di Purchase Request | Procurement, Finance |
| TA-14 | Siapa yang menjadi SPV untuk pengeluaran non-PO | Finance, HR |
| DOC-22 F-09 / GAP-12 | Siapa yang mengelola rekening bank, pemindahan dana, dan parameter grup | Finance Controller |
| OQ-FIN-32 | Batas waktu penerimaan yang belum teridentifikasi | Finance, Accounting |
| OQ-FIN-35 | Kapan pendapatan diakui bila pelanggan bayar sebelum barang dikirim (Ditahan) | Finance, Accounting |
| CFG-I13 | Selisih persediaan terhadap buku besar menahan tutup buku atau tidak | Controller |
| TA-24 | Booking fee dan DP properti selama go-live | Finance, Accounting, Sales |

Di luar itu: **OQ-WF-01** (satu modul workflow, Product Owner dan Finance), serta dua bahan workshop COA, yaitu apakah akun 1160 masih dipakai dan akun lawan untuk biaya yang dibayar transfer sebelum uangnya keluar.

### 3.70 17 Desember 2026 — Jawaban pengguna atas pertanyaan 1–30

Pengguna (System Analyst) menjawab 30 pertanyaan keputusan dan menyetujui pencatatannya. Isinya ada di DOC-25 §5.1 **K5–K23**: 14 diputuskan, 5 berstatus **Usulan** yang menunggu konfirmasi Finance, Accounting, atau Manajemen (K18, K19, K21, K22, K23). Beberapa jawaban ternyata sudah ada di dokumen dan kini ditegaskan: kolom perkiraan harga (DOC-20 MATERIAL_REQUEST), jalur pengecualian 3 penawaran (FR-PU-003), ambang selisih opname (CFG-ST08), dan waktu jurnal alokasi antar-PT (BR-OPS-031).

**Yang paling mengubah rancangan:** modul workflow DOC-24 dipilih (OQ-WF-01 ditutup), CL-09–CL-12 tidak lagi menahan tutup buku, pembatalan dokumen punya alur persetujuan sendiri, dan pengajuan HO disetujui SPV lalu Manager departemen.

**Masih ditahan atau dikonfirmasi:** DP kontraktor (ditahan), retensi SPK dan pengembalian booking fee (TA-06), nilai CFG-B13, CFG-B14, dan CFG-ST08, serta tanggal cut-over.

**Belum dikerjakan:** lihat DOC-25 §8 (antara lain `WORKFLOW_*` di ERD, FR jurnal penutup tahun, FR laporan arus kas, entitas anggaran RAB).

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-10 | 0.19.4 → 0.20 | CFG-B13–B15 baru (total 145); CFG-I11–I14 tidak menahan; CFG-J rekening dan parameter grup ke Finance; CFG-H01, J08, M01, PU11; butir 21, 23, 26 |
| DOC-11 | 0.10.7 → 0.11 | CL-09–CL-12 peringatan; penutup tahun otomatis; SOP-22 (Finance), SOP-24 (persentase), SOP-29 (PR HO, perkiraan harga, pengecualian penawaran), SOP-34, SOP-35, SOP-36 |
| DOC-12 | 0.9.1 → 0.10 | §11 disusun ulang dari jawaban 17 Des; modul workflow dipilih; §6.7 jurnal alokasi saat otorisasi; tes checklist tutup buku; role kunci |
| DOC-17 | 0.4.2 → 0.5 | Modul workflow dipilih (P, §4.3, tahap 2); Unit Bisnis = node BU; penerimaan properti sementara (usulan) |
| DOC-18 | 0.8.9 → 0.9 | Role DEPT_SUPERVISOR/DEPT_MANAGER, SPK_APPROVER = Manager Finance; FR-PU-001, 002, 003, 030, 031; BR-OPS-013 pembatalan; CFG-PU11, CFG-ST08; §10.2, §13, §14 |
| DOC-19 | 0.5.7 → 0.5.8 | Penyetuju Purchase Request HO; akun uang muka non-properti (usulan 2123) |
| DOC-20 | 0.3.5 → 0.3.6 | DOCUMENT_APPROVAL digantikan WORKFLOW_*; DISBURSEMENT_VOUCHER membentuk jurnal antar-PT saat otorisasi. DR-OPS-019 hanya peringatan. Struktur tabel tidak berubah |
| DOC-21 | 1.9.1 → 1.9.2 | Contoh D-WF dan GAP mengikuti keputusan 17 Des 2026 |
| DOC-22 | 0.8.9 → 0.9 | F-09 ditutup; role departemen; item checklist tutup buku hanya peringatan |
| DOC-23 | 0.7.4 → 0.8 | OQ-FIN-11 dan OQ-FIN-25 ditutup; OQ-FIN-10, 14, 21, 32, 35 diperbarui; FIN-G-05, FIN-G-08, BREQ-028 |
| DOC-24 | 0.6.2 → 0.7 | D-WF-01 diputuskan; OQ-WF-01, 07, 09, 11 ditutup; state Pending Cancellation dan aksi batal (§7.1, §10.0); WFT-01, 02, 03, 05, 08; WF-GAP-10/11; `scope_basis` COST_CENTER (usulan) |
| DOC-25 | 0.11.1 → 0.12 | §5.1 K5–K23 dari jawaban 17 Des 2026; §5.2, §6, §7 disusun ulang (konfirmasi usulan, contoh yang dibutuhkan), §8 |
| DOC-26 | 1.6 → 1.7 | OQ-PRC-08, 12, 13, 14, 15 ditutup; X-05 dan OQ-PRC-02 (level RAB, usulan) |
| DOC-01 | 0.8.17 → 0.8.18 | BREQ-028: laporan arus kas aktual menjadi Must untuk go-live |
| DOC-02 | 0.8.7 → 0.8.8 | BR-019: persetujuan DBO lewat modul workflow DOC-24 |
| DOC-03 | 0.12.1 → 0.12.2 | AC-PU-030b (level RAB, usulan); AC-IN-008b (selisih persediaan hanya peringatan) |
| DOC-04 | 0.8.7 → 0.8.8 | Catatan FR-PU-030: level kontrol RAB (usulan) |
| DOC-05 | 0.7.3 → 0.7.4 | Arus kas aktual masuk go-live; catatan OQ-FIN-35 |
| DOC-06 | 0.8.4 → 0.8.5 | ACCOUNTING_POLICY + `write_off_limit`, `unidentified_receipt_days`, `payment_request_cutoff` (CFG-B13–B15); QD-021 ditutup; rujukan OQ-WF-01 |
| DOC-07 | 0.6.2 → 0.6.3 | Workflow engine dipilih; Payment Entry dari voucher tidak disetujui ulang |
| DOC-09 | 0.19.1 → 0.20 | CL-09–CL-12 hanya peringatan; role DEPT_SUPERVISOR/DEPT_MANAGER; SPK_APPROVER = Manager Finance; R-14.5, R-33.7, R-35.9, R-36.2; GAP-01, GAP-10, GAP-12; SCR-59/60 |
| README | — | Status DOC-24 dan butir OQ-FIN-35 |
| FILE-11 Kartu P2P, FILE-14 Kartu R2R | — | Perkiraan harga di Form PR selesai; CL-09–CL-12 hanya peringatan |
| FILE-04, FILE-05, FILE-07 | *generated* | Dibangun ulang dari DOC-06 0.8.5 + DOC-20 0.3.6; tiga kolom baru di ACCOUNTING_POLICY, jumlah entitas dan relasi tetap |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.71 17 Desember 2026 — Enam usulan diputuskan mengikuti standar industri

Pengguna (System Analyst) memutuskan enam butir mengikuti standar industri. Di DOC-25 §5.1 keenamnya menjadi lima keputusan, karena pencatatan penerimaan properti dan pengembalian booking fee sama-sama berada di K19:

- **K18** biaya bersama: persentase per project, total 100%, dengan tanggal mulai berlaku.
- **K19** penerimaan properti: dicatat per pelanggan; bila batal dikembalikan dengan potongan sesuai PP 12/2021. **Menggantikan** asumsi "booking fee tidak dikembalikan".
- **K21** RAB: per project dan kategori pekerjaan, hanya peringatan.
- **K22** bayar sebelum barang dikirim: uang muka dulu, pendapatan saat barang dikirim, PPN saat uang diterima. **Menggantikan** aturan 11 Des 2026 (§3.32) yang membolehkan faktur terbit sebelum surat jalan.
- **K23** konsolidasi: go-live cukup laporan gabungan manajemen; konsolidasi resmi menyusul.

**Ditutup:** OQ-FIN-14, OQ-FIN-21, OQ-FIN-35, OQ-PRC-02, TA-12, TA-24, dan bagian booking fee dari TA-06. **Tetap terbuka:** DP dan retensi SPK kontraktor (TA-06), pemicu pendapatan properti (OQ-FIN-07).

**Sisa pekerjaan:** lihat DOC-25 §8 (baris pajak pada Payment Entry, penanda PKP, tabel alokasi, kolom potongan, dan usulan FR-SL-006 naik ke P0). Penerapan PP 12/2021 untuk unit selain rumah perlu dikonfirmasi Legal.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-10 | 0.20 → 0.20.1 | CFG-SL02 tanpa pengecualian penjualan; akun 2121 dan ADVANCE_RECEIVED; butir 26 ditutup |
| DOC-11 | 0.11 → 0.12 | SOP-35: pembatalan dan pengembalian dana properti (PP 12/2021); SOP-24 total 100% dan tanggal berlaku; SOP-28 dan OPS-VAL-025 |
| DOC-12 | 0.10 → 0.10.1 | §11: OQ-FIN-35, OQ-FIN-21, TA-12, TA-24 ditutup; sisa PPN uang muka; tes bayar lebih dulu |
| DOC-17 | 0.5 → 0.5.1 | Penerimaan properti sementara (DOC-25 K19) diputuskan |
| DOC-18 | 0.9 → 0.9.1 | FR-SL-006, FR-SL-009, FR-PU-030, BR-OPS-024, OPS-VAL-025, diagram §5.1, pemetaan jurnal uang muka |
| DOC-19 | 0.5.8 → 0.5.9 | CFG-SL02 dan catatan akun uang muka pelanggan |
| DOC-20 | 0.3.6 → 0.3.7 | Catatan SALES_INVOICE: surat jalan selalu lebih dulu. Struktur tabel tidak berubah |
| DOC-22 | 0.9 → 0.9.1 | Dokumen pendahulu SI tanpa pengecualian penjualan |
| DOC-23 | 0.8 → 0.8.1 | OQ-FIN-14, OQ-FIN-21, OQ-FIN-35 ditutup; FIN-G-05 |
| DOC-25 | 0.12 → 0.13 | K18, K19, K21, K22, K23 diputuskan mengikuti standar industri; §5.1 dasar standar dan aturan pembatalan properti; TA-12, TA-24 dan bagian booking fee TA-06 ditutup; §8 |
| DOC-26 | 1.7 → 1.8 | OQ-PRC-02 ditutup; X-05 diputuskan |
| DOC-03 | 0.12.2 → 0.12.3 | AC-SL-009c diganti (bayar dulu = uang muka, faktur setelah surat jalan); AC-SL-006c baru (PPN uang muka); AC-PU-030b diputuskan |
| DOC-04 | 0.8.8 → 0.8.9 | FR-SL-006 (AC-SL-006a–c, PPN saat uang diterima); FR-PU-030 level RAB diputuskan |
| DOC-05 | 0.7.4 → 0.7.5 | §6C.2: pembayaran sebelum barang dikirim menjadi uang muka; jalur faktur sebelum surat jalan dihapus |
| DOC-09 | 0.20 → 0.20.1 | R-35.9 dan R-33.3 (uang muka, PPN saat uang diterima); GAP-10 dasar alokasi diputuskan |
| README | — | Contoh butir ditahan; versi ERD |
| FILE-12 Kartu O2C | — | Kartu A dan B: uang yang masuk sebelum barang dikirim menjadi uang muka |
| FILE-05, FILE-07 | *generated* | Dibangun ulang dari DOC-20 0.3.7; struktur tetap |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.72 17 Desember 2026 — Fitur uang muka pelanggan ditunda

Pengguna (System Analyst) memutuskan fitur uang muka pelanggan (FR-SL-006) **tidak ikut go-live** dan tetap P1 (DOC-25 **K24**). Ini menjawab usulan di §3.71 untuk menaikkannya ke P0. Aturan K19 dan K22 tidak berubah. Selama fiturnya belum ada, uang muka dicatat lewat voucher jurnal (**Usulan**).

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-11 | 0.12 → 0.12.1 | SOP-28 dan SOP-35: uang muka lewat voucher jurnal saat go-live |
| DOC-12 | 0.10.1 → 0.10.2 | §11: uang muka pelanggan ditunda, tidak memblokir go-live |
| DOC-18 | 0.9.1 → 0.9.2 | FR-SL-006 tetap P1, tidak ikut go-live |
| DOC-25 | 0.13 → 0.14 | K24: fitur uang muka pelanggan ditunda, beserta cara sementara (usulan) |
| DOC-03 | 0.12.3 → 0.12.4 | AC-SL-009c: bagian uang muka ikut FR-SL-006 (P1) |
| FILE-12 Kartu O2C | — | Catatan go-live di Kartu B |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.73 17 Desember 2026 — Panduan review

Panduan review dibuat karena dokumen kini berada di dua repo: `DOC/` (sumber) dan Alirgo (per modul, dua branch). Alur reviewnya usulan System Analyst.

| Dokumen | Versi | Perubahan |
|---|---|---|
| FILE-18 Panduan-Review.md (baru) | 1.0 | Panduan untuk System Analyst dan functional consultant; panduan developer dan divisi ada di Alirgo |
| DOC-25 | 0.14 → 0.14.1 | §2 AL-31: OQ-FIN-35 sudah ditutup |
| README | — | Tautan ke panduan review |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.74 17 Desember 2026 — Kartu Alur disamakan dengan keputusan terbaru

Beberapa bagian Kartu Alur masih memakai aturan sebelum 15–17 Des 2026. Tidak ada keputusan baru; isinya mengikuti DOC-25 K6, K7, K11, K15, DOC-26, dan DOC-10 CFG-I01–I14.

| Dokumen | Versi | Perubahan |
|---|---|---|
| FILE-11 Kartu P2P | — | Penyetuju Purchase Request dan jenis biaya untuk HO (SPV, lalu Manager departemen); pengantar Kartu A (PO dua tingkat, tanpa DP); Payment Entry dari voucher tidak disetujui ulang; status butir Kartu D |
| FILE-13 Kartu Inventory | — | Persetujuan permintaan pembelian; selisih 1150 hanya peringatan saat tutup periode |
| FILE-14 Kartu R2R | — | Daftar pemeriksaan yang menahan (CL-01–CL-04, CL-06, CL-07) dan yang hanya peringatan (CL-05, CL-09–CL-12) |
| kartu-glosarium.js | — | Arti CFG-PU02, CFG-PU07, FD-14, purchase_order.approve, PURCHASE_MANAGER, GROUP_TREASURY, OPS-SOD-04 |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.75 18 Desember 2026 — Butir yang sudah diputuskan tetapi masih tertulis terbuka

Hasil audit 18 Des 2026. Tidak ada keputusan baru; teks disamakan dengan keputusan yang sudah tercatat di DOC-10 CFG-B08, DOC-25 A2, K1, K5, K24, dan DOC-24 WF-GAP-06.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-02 | 0.8.8 → 0.8.9 | Q-011 (backdating) ditandai terjawab oleh CFG-B08 |
| DOC-06 | 0.8.5 → 0.8.6 | QD-022 ditutup (A2, satu default per PT). `APPROVAL_*` di §5.4 dan tabel area subjek ditandai tidak dibangun (K5); diagram belum diubah sampai `WORKFLOW_*` masuk ERD |
| DOC-17 | 0.5.1 → 0.5.2 | Rujukan DOC-25 mencakup K24; baris risiko mencatat modul workflow sudah dipilih (ADR-007) |
| DOC-23 | 0.8.1 → 0.8.2 | OQ-FIN-06, 18, 19, 20 diberi catatan lingkup go-live K1 |
| DOC-25 | 0.14.1 → 0.14.2 | WF-GAP-06 keluar dari §7.4; §8 mencakup K24 dan penanda `APPROVAL_*` |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.76 18 Desember 2026 — Treasury Grup dipegang Finance HO; pembatasan transaksi per project

Keputusan baru DOC-25 K25 dan K26. Di Isykariman tidak ada tim Treasury: role `GROUP_TREASURY` tetap ada sebagai wadah dan diberikan ke Finance HO; rekonsiliasi bank tetap di HO. Satu PT dapat memegang beberapa project yang dipegang staf Finance berbeda, sehingga transaksi dapat dibatasi per project lewat CFG-P08 (rincian Usulan).

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-09 | 0.20.1 → 0.21 | §3.1 catatan `GROUP_TREASURY` dan `PROJECT_FINANCE`; aturan pembatasan transaksi per project; ACC-VAL-044 baru |
| DOC-10 | 0.20.1 → 0.21 | CFG-P08 baru (total 146), nilai Isykariman Ya (Usulan); catatan §2.P; data UAT §5.14; checklist; §6.2 Treasury Grup = Finance HO |
| DOC-13 | 1.6.3 → 1.7 | §3.6 akses berjenjang dan §3.13 CFG-P08 |
| DOC-25 | 0.14.2 → 0.15 | K25, K26, ringkasan, §8 |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.77 18 Desember 2026 — Cabang adalah sub-project

Keputusan baru DOC-25 K27. Di Isykariman, cabang adalah turunan project (contoh: BU Gym → Project Gym Reguler → Cabang 1 dan Cabang 2). Cabang dimodelkan sebagai sub-project di `ORG_UNIT`, bukan dimensi wajib di setiap baris. Dimensi standar tinggal Project dan Cost Center. HD-08 ditutup.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-06 | 0.8.6 → 0.8.7 | MC-12 |
| DOC-09 | 0.21 → 0.21.1 | Payload FD-17: cabang dibaca dari `project` |
| DOC-10 | 0.21 → 0.21.1 | CFG-F01, CFG-F03, isu terbuka 6 |
| DOC-12 | 0.10.2 → 0.10.3 | §2 dimensi standar; HD-08 keluar dari §11 |
| DOC-13 | 1.7 → 1.7.1 | A-ORG-04: sub-project sebagai cabang |
| DOC-17 | 0.5.2 → 0.5.3 | Pendekatan data, K4, K10, §3.1 baris Cabang dan Unit Bisnis, §5, §6, risiko data struktur |
| DOC-19 | 0.5.9 → 0.5.10 | Pemetaan GFC `clubs` |
| DOC-23 | 0.8.2 → 0.8.3 | FIN-G-15 ditetapkan; OQ-FIN-05 diperbarui |
| DOC-25 | 0.15 → 0.16 | K27; A4, B4 diubah; HD-08 ditutup; TA-13; §8 |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.78 19 Desember 2026 — Satu database per tenant

Keputusan baru DOC-25 K28: isolasi tenant memakai satu database per tenant ditambah database pusat `erp_master`, mengikuti ADR-001 di branch `miftah_branch` repo ERP_Architectures, `DOC/ADR-001_Database-per-Tenant.md`, commit `a44b369`, Miftahullafid, 16 Des 2026. D-02 (satu database, schema per tenant) diganti. Aturan penyimpanan DOC-06 §3 ditulis ulang. Dokumen lain yang masih memakai model lama dicatat di DOC-25 §8 untuk diselaraskan.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-06 | 0.8.7 → 0.9 | §3 diagram dan MT-01–MT-10; D-02 diganti; DR-001; risiko; peta tabel |
| DOC-25 | 0.16 → 0.17 | K28; ringkasan; §8 |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.79 19 Desember 2026 — Penyelarasan satu database per tenant

Lanjutan §3.78. Semua dokumen yang masih memakai model lama (satu database bersama, schema per tenant, `SET LOCAL search_path`, schema `platform`) diselaraskan dengan DOC-06 §3 MT-01–MT-10 (DOC-25 K28). Riwayat versi lama tidak diubah. DOC-11 dan DOC-18 tidak menyebut model lama. Sisa pertanyaan teknis dicatat di DOC-25 §8.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-10 | 0.21.1 → 0.21.2 | Langkah A6; dataset UAT §5.1 nama database |
| DOC-12 | 0.10.3 → 0.10.4 | §1–§3, aturan emas, §6, §8, M0, checklist PR |
| DOC-13 | 1.7.1 → 1.7.2 | A-ORG-01, §4 |
| DOC-15 | 1.2.2 → 1.2.3 | G-01, OQ-DASH-01, §6 |
| DOC-17 | 0.5.3 → 0.5.4 | §2 K9, §4, §5.1, §5.4, §6, §7, §8.1, §9, §10, §11.1, §12 |
| DOC-20 | 0.3.7 → 0.3.8 | Header, §1.2 MT-01–MT-10, DR-OPS-001 |
| DOC-21 | 1.9.2 → 1.9.3 | §3.5 prefiks MT |
| DOC-22 | 0.9.1 → 0.9.2 | Catatan katalog PERMISSION |
| DOC-24 | 0.7 → 0.7.1 | DR-WF-06, NFR-WF-05 |
| DOC-25 | 0.17 → 0.17.1 | §8 sisa pekerjaan K28 |
| DOC-01 | 0.8.18 → 0.8.19 | D-02 diganti; pertanyaan kapasitas |
| DOC-02 | 0.8.9 → 0.8.10 | D-02 diganti; FR-038, BR-016, NFR-016, Q-002 |
| DOC-03 | 0.12.4 → 0.12.5 | AC-X01 uji lintas database tenant |
| DOC-04 | 0.8.9 → 0.8.10 | FR-038, BR-016, peta ERD §6A, gap isolasi tenant |
| DOC-06 | 0.9 → 0.9.1 | Diagram SA-0 §5.1 menjadi tabel `erp_master`; sisa rujukan schema `platform`; QD-014 |
| DOC-07 | 0.6.3 → 0.6.4 | SD-01–SD-09, CMP-01, DEP-01 |
| DOC-08 | 0.6 → 0.6.1 | Kelas Tenant 4.1 |
| DOC-09 | 0.21.1 → 0.21.2 | §2.1, §2.3 D-02 diganti; bahasa default di `erp_master` |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.80 19 Desember 2026 — Lingkup sampai go-live dan core produk

Keputusan baru DOC-25 K29: sampai go-live 29 Maret 2027, Alirgo dibangun hanya untuk kebutuhan Isykariman di Finance & Accounting, Procurement, Sales, dan Inventory. Core platform dan core bisnis yang dipakai keempat modul tetap dibangun dari awal. Core khusus fitur produk untuk lini bisnis lain (setara aplikasi Odoo di luar keempat modul, mis. aktivasi modul per tenant, master karyawan, aplikasi POS, modul HR/payroll, CRM, manufaktur) dikembangkan setelah go-live. Aturan emas DOC-12, termasuk seimbang per project, tetap berlaku. Pertanyaan lingkup tugas 1.3.1 di DOC-25 §4 butir 1 terjawab; `AL-32` settlement EDC tetap di luar go-live sampai ada CR.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.17.1 → 0.18 | K29; §1; §4 butir 1 terjawab |
| DOC-12 | 0.10.4 → 0.10.5 | §11.1 |
| DOC-01 | 0.8.19 → 0.8.20 | §5.3 |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.81 25 Desember 2026 — User Side dibangun ulang dari sumber Markdown

Ringkasan `User Side (Versi Awam)` terakhir dibangun 9 Des 2026 (Register v2.11), sebelum keputusan §3.22–§3.80, dan sumber HTML-nya tidak ada di repositori. Kesebelas halaman kini punya sumber **Markdown** di sebelah PDF-nya dan ditulis ulang dari DOC terkini (Register v2.73, DOC-25 0.18). PDF dibangun dengan TOOL-10, standar isinya di `tools/user-side/README.md`, sama dengan halaman modul Alirgo. Salinan `.md` dan `.pdf` disinkronkan ke Alirgo `sisi-bisnis/ringkasan-awam/`.

Keputusan pengguna yang belum ada di DOC ditulis di blok **Catatan** dan tidak diubah di DOC: modul properti ikut go-live (22 Des 2026; K29 masih empat modul, **Perlu konfirmasi** manajemen), penjualan unit tanpa KPR, serta role DBO Utama dan DBO Muda (23 Des 2026).

| File | Perubahan |
|---|---|
| `00 Mulai di Sini` | Ditulis ulang; urutan baca dan kamus disesuaikan |
| `01 …/Gambaran Sistem ERP - Cara Kerjanya`, `Profil Bisnis Isykariman - Versi Ringkas`, `Rencana Struktur Akuntansi Grup - Keputusan Utama` | Ditulis ulang dari DOC terkini |
| `02 …/Cara Menyambungkan Pembukuan Gym ke Sistem Grup` | Ditulis ulang dari DOC terkini |
| `03 …/Apa yang Berubah di Rancangan 1-9 Desember 2026` | **Diganti nama** menjadi `Apa yang Berubah di Rancangan Desember 2026`, mencakup 1–24 Des 2026 |
| `03 …/Contoh Tampilan Laporan dan Dashboard Keuangan`, `Diagram Alur Sistem Akuntansi - Penjelasan Bergambar` | Ditulis ulang dari DOC terkini |
| `03 …/Perbandingan Struktur Organisasi - Konvensional vs Usulan Isykariman` | Ditulis ulang; bagan baru Organisasi › BU › Project › cabang dengan PT, HO, DBO, DBO Muda, dan skenario rekening bank per PT (DOC-13 §3.5.1, DOC-25 A5) |
| `04 …/Peta Dokumen DOC Menurut Peran` | Ditulis ulang; DOC-01–DOC-26 dan nama padanannya di Alirgo |
| `05 …/Proses Finance dan Accounting - Hasil Diskusi 8 Desember 2026` | **Diganti nama** menjadi `Proses Finance dan Accounting`; hasil diskusi 8 Des beserta penyelesaiannya sampai K29 |
| TOOL-10 | Baru |
| TOOL-09 `mm/nodes.js`, `pdf-teks/` | Nama dua halaman yang diganti; teks PDF dari sumber Markdown |
| FILE-16, FILE-17 | Dibangun ulang dengan TOOL-09 (*generated*) |

### 3.82 25 Desember 2026 — K30: penjualan unit properti ikut go-live

Pengguna memutuskan penjualan unit properti masuk lingkup go-live 29 Maret 2027 (DOC-25 K30). K1(c) tidak berlaku lagi untuk unit dan PPJB, K24 mendapat pengecualian untuk Payment Entry uang muka penjualan unit, dan K29 ditambah lingkup ini. Jumlah developer diurus PM. **Konfirmasi manajemen belum tercatat.** Struktur tabelnya berstatus **Usulan** sampai ditelaah Tech Lead.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.18 → 0.19 | K30 baru; catatan pada K1, K19, K24, K29; HD-09, TA-21, §8 |
| DOC-20 | 0.3.8 → 0.4 | §4.9 SA-20: 13 entitas baru (total 85). PAYMENT_SCHEDULE, PAYMENT_ENTRY_REFERENCE, PAYMENT_TERMS_LINE bertambah kolom. DR-OPS-038–042, D-OPS-DM-15 |
| DOC-06 | 0.9.1 → 0.9.2 | §5.2.1 tiga peran akun; jenis pemilik ATTACHMENT |
| DOC-10 | 0.21.2 → 0.21.3 | Peran akun `UNIT_DEPOSIT`, `UNIT_ADVANCE`, `UNIT_CANCELLATION_INCOME` |
| DOC-11 | 0.12.1 → 0.13 | SOP-35 ditulis ulang; voucher jurnal menjadi cadangan |
| DOC-12 | 0.10.5 → 0.10.6 | Milestone M18, peta modul, §11.1, §11.2 |
| DOC-01, 17, 18, 23 | 0.8.21, 0.5.5, 0.9.3, 0.8.4 | Lingkup go-live, FR-SL-006, BREQ-026, OQ-FIN-06 |
| DOC-03, 04, 19, 21, 22 | 0.12.6, 0.8.11, 0.5.11, 1.9.4, 0.9.3 | Rujukan ke FR-PROP dan SA-20 |
| Usulan WO, Daftar Pengaturan | 0.3, 0.3 | Tugas N-07; KP-9 karena minggu 8–12 Maret libur; §6 no. 1 terjawab |
| Property Modul 01, 02, 04–08 | 01 v0.7, 02 v0.6, 06 v0.2, 07 v0.3, 08 v0.2 | Status diputuskan, nama kunci disamakan dengan DOC-20 |
| As Reference 01, 03, 06, README; Final Architecture Doc 01, 04, 15, README | — | Lingkup, kamus 161 entitas, diagram, dan matriks jurnal |
| Draf SQL | 0.2 | Berkas 00024; tenant kini 164 tabel dan 908 FK. Diuji di SQLite, **belum** di PGlite atau PostgreSQL |
| Pasca Go-Live, README repo, User Side | — | Lingkup diselaraskan |

**Belum dikerjakan:** FD dan nomor layar di DOC-09 dan DOC-22, template workflow di DOC-24, nomor MD di DOC-19, serta pembangunan ulang FILE-04, FILE-05, dan FILE-07 (TOOL-08 memerlukan Python). Sisa istilah KPR diselesaikan di §3.83.

### 3.83 25 Desember 2026 — Sisa KPR dihapus

Penjualan unit memakai skema syariah tanpa KPR (dikonfirmasi tim IT 23 Des 2026; penghapusan disetujui pengguna 25 Des 2026). Struktur tabel tidak berubah, karena SA-20 memang tidak memuat KPR.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.19 → 0.20 | K19: catatan tanpa KPR; baris "KPR ditolak bank" dihapus |
| DOC-11 | 0.13 → 0.13.1 | SOP-35: baris yang sama dihapus |
| As Reference 08 | — | Contoh "Nomor SP3K" diganti "Nomor referensi transfer" |
| Property Modul 05, User Side (4 halaman) | — | Catatan KPR diselaraskan |

Rancangan properti di `main` (commit `5be1ac9`) masih memuat KPR, antara lain FR-PROP-24. Bagian itu dibuang saat kedua versi digabung.

### 3.84 26 Desember 2026 — K31–K34: diskon unit, tingkat persetujuan, pembatalan, dan alasan RAB

Pengguna memutuskan diskon penjualan unit disetujui DBO sebagai tingkat tertinggi dan diputuskan sebelum booking (DOC-25 K31). Sales Manager tidak dipakai dalam proses persetujuan. Wadah bawaan unit bisnis adalah tiga tingkat: DBO (boleh dengan DBO Muda), Supervisor lokasi, dan staf (K32). Untuk penjualan barang, tugas Sales Manager dipindah ke Supervisor Lokasi, lalu DBO bila di atas batas. Kode role `SALES_MANAGER` tetap; hanya nama tampilannya yang menjadi "Supervisor Lokasi (Sales Manager)". Pembatalan unit disetujui Supervisor Lokasi sebelum PPJB dan DBO sesudahnya (K33). Pengajuan yang melebihi sisa RAB wajib disertai alasan, tetapi tetap tidak diblokir (K34). Sebutan DBO Utama berarti DBO, orang yang sama; dokumen aktif kini memakai "DBO".

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.20 → 0.21 | K31–K34 baru; §8 |
| DOC-20 | 0.4 → 0.4.1 | PROPERTY_SALE: lima kolom pengajuan diskon; DR-OPS-043; penyetuju pembatalan di DR-OPS-042 |
| DOC-01 | 0.8.21 → 0.8.22 | Tim Penjualan: Supervisor Lokasi (Sales Manager), lalu DBO |
| DOC-03 | 0.12.6 → 0.12.7 | US-SL-004: AC-SL-004c–e, batas diskon dan langkah DBO; US-PU-030: alasan wajib, AC-PU-030c |
| DOC-04 | 0.8.11 → 0.8.12 | FR-SL-004: rujukan AC-SL-004a–e; FR-PU-030: AC-PU-030a–c |
| DOC-05 | 0.7.5 → 0.7.6 | § matriks peran penjualan: Supervisor Lokasi dan DBO |
| DOC-09 | 0.21.2 → 0.21.3 | §3.1, SCR-47, R-35.3, R-35.4: Supervisor Lokasi dan DBO |
| DOC-11 | 0.13.1 → 0.13.2 | SOP-28 dan SOP-35: Supervisor Lokasi dan DBO |
| DOC-13 | 1.7.2 → 1.7.3 | D-ORG-19: tiga tingkat di unit bisnis dan DBO Muda |
| DOC-18 | 0.9.3 → 0.9.4 | §3.1, §3.3, FR-SL-004, BR-OPS-010, OPS-SOD-06: Supervisor Lokasi dan DBO; FR-PU-030: alasan wajib |
| DOC-19 | 0.5.11 → 0.5.12 | §2 CFG-SL08; §8 pemegang `price.override` dan `credit_limit.override` |
| DOC-22 | 0.9.3 → 0.9.4 | §E.4.2 dan alur penjualan: Supervisor Lokasi dan DBO |
| DOC-24 | 0.7.1 → 0.7.2 | WFT-06: Supervisor Lokasi lalu DBO, batas CFG-SL08; §6, §10.0 |
| DOC-12 | 0.10.6 → 0.10.7 | HD-10: alasan wajib saat melebihi RAB |
| DOC-23 | 0.8.4 → 0.8.5 | OQ-FIN-14: alasan wajib saat melebihi RAB |
| DOC-26 | 1.8 → 1.9 | X-05 dan OQ-PRC-02: alasan wajib saat melebihi RAB |
| Usulan WO | 0.3 → 0.4 | Kontrol RAB: alasan wajib |
| DOC-10 | 0.21.3 → 0.21.4 | CFG-SL08 baru (total 147); CFG-SL04, matriks CFG-J: Supervisor Lokasi dan DBO |
| Daftar Pengaturan | 0.3 → 0.4 | P-06 diputuskan; P-07 tidak dipakai |
| Property Modul 01, 02, 05–08 | 01 v0.8, 02 v0.7, 06 v0.3, 07 v0.4, 08 v0.3 | D-PROP-07, D-PROP-14, BR-PROP-19, FR-PROP-22, FR-PROP-25, tabel peran, OQ-PROP-09, UJ-03, dan UJ-08 terjawab, kolom diskon |
| Draf SQL | 0.3 | Berkas 00024: lima kolom, satu FK, dan CHECK diskon. Diuji di SQLite, **belum** di PGlite atau PostgreSQL |
| User Side (7 halaman), Kartu O2C, Kartu P2P, Mockup menu | — | Rentang keputusan K1–K34; alasan wajib saat melebihi RAB; tiga tingkat DBO; nama Supervisor Lokasi (Sales Manager) |

**Belum dikerjakan:** template workflow diskon dan pembatalan unit di DOC-24, wewenang DBO Muda, angka CFG-SL08, serta pembangunan ulang FILE-04, FILE-05, dan FILE-07 (TOOL-08 memerlukan Python). Rancangan di `main` masih menetapkan `SALES_MANAGER` sebagai penyetuju harga unit; bagian itu diganti saat kedua versi digabung.

### 3.85 26 Desember 2026 — K35: Sales umum (toko/barang) ditunda sampai setelah go-live

Pengguna memutuskan fokus Sales sampai go-live adalah penjualan unit properti (DOC-25 K35). Penjualan barang, yaitu penawaran, pesanan, surat jalan, retur jual, persetujuan harga, batas kredit, dan penjualan kounter, dikerjakan setelah go-live. Nomor kebutuhan, layar, dan tabelnya **tidak berubah**; tabel SA-16 tetap dibuat sebagai wadah kosong. Faktur penjualan (FR-SL-009) dan penerimaan (FR-SL-011) tetap ikut go-live. Keputusan ini mengubah K29; **konfirmasi manajemen belum tercatat**. Faktur jasa atau sewa kost tanpa Sales Order masih menunggu jawaban pengguna.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.21 → 0.22 | K35 baru; catatan di K22, K24, K29, K30, K32 |
| DOC-01 | 0.8.22 → 0.8.23 | §1, §5.3, §5.4, BREQ-020: Sales umum setelah go-live |
| DOC-02 | 0.8.10 → 0.8.11 | §6.8: FR-SL kecuali 009 dan 011 setelah go-live |
| DOC-03 | 0.12.7 → 0.12.8 | §I.1, §I.3: US-SL kecuali 009 dan 011 setelah go-live |
| DOC-04 | 0.8.12 → 0.8.13 | Status 14 baris (13 FR-SL dan FR-IN-003) menjadi "Setelah go-live" |
| DOC-05 | 0.7.6 → 0.7.7 | §6B.1, §6C.2 |
| DOC-09 | 0.21.3 → 0.21.4 | §4.0, FD-33, FD-35: SCR-46–SCR-48 setelah go-live |
| DOC-10 | 0.21.4 → 0.21.5 | CFG-SL tidak diisi untuk go-live; checklist 21 dan 27 |
| DOC-11 | 0.13.2 → 0.13.3 | SOP-28 dipakai setelah go-live |
| DOC-12 | 0.10.7 → 0.10.8 | §5, §9 M15 (diagram dan tabel), §11.1 |
| DOC-17 | 0.5.5 → 0.5.6 | §2, §5, §10: M15 setelah go-live |
| DOC-18 | 0.9.4 → 0.9.5 | §1, §2.2, §5.1, §6.2 |
| DOC-19 | 0.5.12 → 0.5.13 | MD-026, §3.6 CFG-SL |
| DOC-20 | 0.4.1 → 0.4.2 | §1.1, SA-16, §4.5: tabel menjadi wadah; struktur tidak berubah |
| DOC-22 | 0.9.4 → 0.9.5 | §A.2, §B.2, §D.1: SCR-46–SCR-48 tidak tampil saat go-live |
| DOC-24 | 0.7.2 → 0.7.3 | §6, FR-WF-019, §10.7 WFT-06 |
| Usulan WO | 0.4 → 0.5 | N-04 dicabut dari jendela go-live, M15 kembali ke 4.1.7; minggu 22–26 Februari di jalur B ditentukan PM |
| Property Modul 02 | 0.7 → 0.8 | Pilihan A (hanya penjualan unit) berlaku, menggantikan pilihan B |
| Pasca Go-Live | — | Berkas baru [07 · Sales umum](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md); indeks README |
| As Reference 01, 02, 04–06, README, Final Architecture Doc (README, 01, 15) | — | AL-13 dan retur AL-14 dipindah ke berkas 07; catatan dan tautan di tempat asalnya |
| User Side (7 halaman), Kartu O2C, Mockup menu | — | Tanda "setelah go-live"; rentang keputusan K1–K35 |

**Belum dikerjakan:** jalur faktur jasa langsung (menunggu jawaban sewa kost), serta pembangunan ulang FILE-04, FILE-05, dan FILE-07. Draf SQL tidak berubah.

### 3.86 26 Desember 2026 — K36: syarat unit boleh dijual dan pengisi harga terendah

Pengguna memutuskan DBO menyetujui proyek properti satu kali sebelum unitnya dijual, dan harga terendah per tipe unit diisi **Finance proyek**, bukan Finance pusat (DOC-25 K36). Finance pusat hanya melihat, karena dulu harga yang ditangani pusat membuat calon pembeli menunggu lama. Rencana Harga rancangan Miftah dibangun setelah go-live. Ini menyelesaikan pertentangan nomor 6 antara rancangan lokal dan `main`.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.22 → 0.23 | K36 baru; §1, §8 |
| DOC-09 | 0.21.4 → 0.21.5 | §3.1: tugas Finance proyek di penjualan unit. Susunan role **Usulan**, matriks permission belum berubah |
| DOC-10 | 0.21.5 → 0.21.6 | CFG-J07: susunan role Finance proyek properti |
| DOC-11 | 0.13.3 → 0.13.4 | SOP-35: prasyarat dan pelaksana |
| DOC-20 | 0.4.2 → 0.4.3 | `PROJECT_SALES_APPROVAL.stage_project_id`; DR-OPS-044 |
| DOC-22 | 0.9.5 → 0.9.6 | §E: scope ORG_UNIT |
| Draf SQL | — | Berkas 00024 dibangun ulang: satu kolom, satu FK, satu indeks (tenant 910 FK, 503 indeks). Diuji di SQLite, **belum** di PostgreSQL |
| Property Modul | 01 v0.9, 02 v0.9, 06 v0.4, 07 v0.5, 08 v0.4 | D-PROP-06, D-PROP-15, FR-PROP-31, BR-PROP-20–21, UAT-PROP-12–13; UJ-04 dan OQ-PROP-08 terjawab |
| Daftar pengaturan | 0.4 → 0.5 | P-09 diputuskan |
| Pasca Go-Live | — | Berkas baru [08 · Rencana Harga](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/08-Rencana-Harga-Properti.md) dan indeks README |
| User Side (5 halaman) | — | Aturan K36; rentang keputusan K1–K36 |

**Belum dikerjakan:** cara mengubah harga setelah proyek disetujui (menunggu jawaban harga cicilan dan akad), FD dan kode permission penjualan unit, template workflow persetujuan proyek di DOC-24, cara Finance proyek melihat mutasi rekening, serta pembangunan ulang FILE-04, FILE-05, dan FILE-07.

### 3.87 27 Desember 2026 — K37 dan K38: hak akses Finance proyek, bukti bayar, dan harga cicilan

Pengguna menyetujui usulan hak akses Finance proyek dan cara mengecek bukti bayar ke bank (DOC-25 K37), serta memastikan harga cicilan lebih tinggi dari harga tunai dengan cicilan tanpa bunga (K38). Rancangan sebelumnya hanya memuat **satu harga** per unit, sehingga ditambah satu tabel harga per cara bayar.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.23 → 0.24 | K37, K38, TA-25 (batas Rp4,8 miliar per PT); §1, §8 |
| DOC-09 | 0.21.5 → 0.21.6 | §3.1; SOD-11 baru; R-26.6 dan R-29.11 |
| DOC-10 | 0.21.6 → 0.21.7 | CFG-J07, CFG-P08 |
| DOC-11 | 0.13.4 → 0.13.5 | SOP-21, SOP-35 |
| DOC-20 | 0.4.3 → 0.4.4 | `UNIT_TYPE_PAYMENT_PLAN` (total 86 entitas); kolom baru di PROPERTY_SALE dan PAYMENT_PROOF; DR-OPS-045, 046 |
| Draf SQL | 0.4 | Berkas 00024 dibangun ulang: tenant 165 tabel, 916 FK. Diuji di SQLite, **belum** di PostgreSQL |
| Property Modul | 01 v0.10, 07 v0.6, 08 v0.5 | D-PROP-16, FR-PROP-03, FR-PROP-23, BR-PROP-22–23, UAT-PROP-14–15 |
| Daftar pengaturan | 0.5 → 0.6 | Master cara bayar per tipe unit |
| User Side (4 halaman) | — | Aturan K37 dan K38; rentang keputusan K1–K38 |

**Belum dikerjakan:** cara mengubah harga setelah proyek disetujui (Usulan di K38, menunggu persetujuan), besar kenaikan per lama cicilan, akad cicilan (DPS), FD dan kode permission penjualan unit, serta pembangunan ulang FILE-04, FILE-05, dan FILE-07.

### 3.88 27 Desember 2026 — K39: mengubah harga setelah proyek disetujui

Pengguna menyetujui aturan perubahan harga unit dan harga terendah setelah proyek disetujui (DOC-25 K39): admin atau Finance proyek mengajukan, DBO menyetujui, dan pembeli yang sudah berjalan tidak terpengaruh. Ini menyelesaikan pertentangan nomor 7, yang terakhir antara rancangan lokal dan `main`.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.24 → 0.25 | K39 baru; catatan di K36 dan K38; §1, §8 |
| DOC-09 | 0.21.6 → 0.21.7 | §3.1; SOD-12 baru |
| DOC-11 | 0.13.5 → 0.13.6 | SOP-35: langkah mengubah harga |
| DOC-20 | 0.4.4 → 0.4.5 | `UNIT_CHANGE_REQUEST` menjadi kepala, `UNIT_CHANGE_REQUEST_LINE` baru (total 87 entitas); DR-OPS-047, 048 |
| Draf SQL | 0.5 | Berkas 00024 dibangun ulang: tenant 166 tabel, 923 FK. Diuji di SQLite, **belum** di PostgreSQL |
| Property Modul | 01 v0.11, 07 v0.7, 08 v0.6 | D-PROP-17, BR-PROP-24–25, UAT-PROP-16–17 |
| Daftar pengaturan | 0.6 → 0.7 | P-01 perlu diisi sebelum harga pertama kali diubah |
| As Reference 03 dan FAD 04-ERD | — | Daftar tabel SA-20 disamakan dengan DOC-20, termasuk `UNIT_TYPE_PAYMENT_PLAN` yang tertinggal di §3.87 |
| User Side (4 halaman) | — | Aturan K39; rentang keputusan K1–K39 |

**Belum dikerjakan:** kode permission dan FD penjualan unit, template workflow perubahan harga di DOC-24, besar kenaikan per lama cicilan, akad cicilan (DPS), serta pembangunan ulang FILE-04, FILE-05, dan FILE-07.

### 3.89 27 Desember 2026 — Penggabungan rancangan properti dari `main`

Tiga commit Miftah tanggal 24 Desember 2026 (sampai `5be1ac9`) digabung ke branch `docs/user-side-markdown`. Keputusan K30 sampai K39 yang berlaku. Rencana Harga dan komponen pajak dipertahankan sebagai rancangan setelah go-live.

| Berkas | Versi | Perubahan |
|---|---|---|
| Property Modul 01 | 0.11 → 0.12 | D-PROP-18–20, FR-PROP-32–41, BR-PROP-26–32, OQ-PROP-11–20, tingkat kontrol RAB (K21) |
| Property Modul 09 (semula 02 di `main`) | 0.3 → 0.4 | Penyelarasan mockup ERPNext. Enam hal disesuaikan: KPR, penyetuju harga, rilis unit, harga terendah, ubah harga, dan pembatalan |
| Property Modul 10 (semula 03 di `main`) | 0.1 → 0.2 | Rancangan komponen pajak. Penyetuju harga menjadi DBO |
| Property Modul `sumber/` | — | BRD, FRD, dan ERD mockup ERPNext, tidak diubah |
| Pasca Go-Live 08 dan README | — | Menunjuk ke dokumen 09 dan 10; Rencana Harga menjadi FR-PROP-41 |

Nomor yang bertabrakan dilanjutkan dari nomor yang sudah dipakai K30 sampai K39. Daftarnya ada di Property Modul 09, bagian "Penyesuaian saat digabung". Baseline DOC, ERD, dan draf SQL tidak berubah.

### 3.90 27 Desember 2026 — Diskon yang diajukan DBO dan harga di bawah HPP

Pengguna memutuskan dua hal untuk masa sekarang: diskon unit yang diajukan DBO tetap diputuskan DBO (DOC-25 K40), dan harga di bawah HPP anggaran boleh dengan persetujuan DBO (K41). Pengajuan harga terpusat dirancang setelah go-live.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.25 → 0.26 | K40, K41, §1, §8 |
| Property Modul 01, 09, 10 | 01 v0.13, 09 v0.5, 10 v0.3 | D-PROP-14, D-PROP-19, BR-PROP-19, BR-PROP-26; OQ-PROP-20 terjawab |
| Pasca Go-Live 08 | — | Pertanyaan untuk pengajuan harga terpusat |

DOC-09 dan DOC-20 tidak berubah: K40 memakai pengecualian DBO di SOD-01 yang sudah ada, dan SOD-12 tetap berlaku untuk perubahan daftar harga.

### 3.91 27 Desember 2026 — Peran Accounting di Rencana Harga

Pengguna memutuskan Accounting memeriksa daftar komponen pajak, bukan menyetujui setiap Rencana Harga (DOC-25 K42). Berlaku setelah go-live; baseline DOC lain tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.26 → 0.27 | K42, §1 |
| Property Modul 09, 10 | 09 v0.6, 10 v0.4 | Penyetuju Rencana Harga menjadi DBO |
| Pasca Go-Live 08 | — | Persetujuan setelah go-live |

### 3.92 28 Desember 2026 — Kartu Alur Penjualan Unit Properti

Kartu alur untuk penjualan unit properti dibuat dengan format yang sama dengan kelima kartu lain. Isinya menggambarkan keputusan yang sudah ada (DOC-25 K19, K30–K41); **tidak ada keputusan baru** dan baseline DOC lain tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| FILE-19 Kartu Properti (baru) | — | Lima kartu: alur utama, keep dan booking, uang masuk, pembatalan, perubahan harga |
| FILE-12 Kartu O2C | — | Pengantar dan Kartu B: uang muka unit memakai Payment Entry lewat Finance proyek (K30), bukan voucher jurnal |
| FILE-11, 13, 14, 15 | — | Tautan ke Kartu Properti |
| `kartu-glosarium.js` | — | 13 kode baru: 2121, 2122, K19, K31, K33, K36–K40, SOD-10, SOD-12, SOP-36 |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi (Accounting):** apakah jurnal penerimaan unit langsung diposting setelah bukti diterima, atau menunggu Accounting seperti Payment Entry lain (CFG-G03).

### 3.93 28 Desember 2026 — K43: stok gym tetap di sistem GFC dulu

Pengguna memutuskan stok gym baru pindah ke sistem grup setelah ringkasan kasir harian gym siap. Inventory proyek properti dan HO berjalan lebih dulu (DOC-25 K43). Sebelumnya DOC-01 menulis sistem GFC dihentikan setelah cut-over, sedangkan penjualan barang ditunda (K35), sehingga stok gym berisiko tidak berkurang saat barang terjual.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.27 → 0.28 | K43 baru; catatan di K35 dan §3; §1, §8 |
| DOC-01 | 0.8.23 → 0.8.24 | §10 dan §11: syarat pindah stok gym dan penghentian inventory GFC |
| DOC-03 | 0.12.8 → 0.12.9 | US-MD-007: waktu pindah saldo persediaan |
| DOC-10 | 0.21.7 → 0.21.8 | CFG-SL07 untuk PT Gym |
| DOC-18 | 0.9.5 → 0.9.6 | FR-MD-007, §13 |
| DOC-19 | 0.5.13 → 0.5.14 | §9.1 |
| Usulan Perubahan WO | — | KP-4 |
| Pasca Go-Live 07 | — | Stok gym |
| User Side 02 (gym) | — | Halaman dan PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi:** pencatatan persediaan gym selama masa tunggu (Accounting, tim gym), serta jadwal dan cara kirim ringkasan kasir (KP-4, OQ-FIN-12).

### 3.94 28 Desember 2026 — K44: pembagian bahan bangunan ke unit

Pengguna menyetujui cara membagi bahan bangunan ke unit properti (DOC-25 K44). DOC-26 X-06 sudah menugaskan pekerjaan ini ke Admin Logistik, tetapi tempat menyimpannya belum ada, haknya belum diberikan, dan SOP-29 masih mengisinya saat barang datang.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.28 → 0.29 | K44 baru; §1, §8 |
| DOC-18 | 0.9.6 → 0.9.7 | FR-ST-016, BR-OPS-034, OPS-VAL-048, permission `stock_entry.allocate_unit` |
| DOC-20 | 0.4.5 → 0.4.6 | STOCK_ENTRY_ITEM_ALLOCATION, DR-OPS-049, DR-OPS-050; jumlah entitas 88 |
| DOC-09 | 0.21.7 → 0.21.8 | FD-38 R-38.12–R-38.14, CL-13 |
| DOC-10 | 0.21.8 → 0.21.9 | CFG-I15, matriks permission |
| DOC-11 | 0.13.6 → 0.13.7 | SOP-29 langkah 6, SOP-31 langkah 3a, CL-13 |
| DOC-19 | 0.5.14 → 0.5.15 | `item_kind` bahan bangunan, permission |
| DOC-22 | 0.9.6 → 0.9.7 | §E.4.2 |
| DOC-04, DOC-03 | 0.8.14, 0.12.10 | FR-ST-016, US-ST-016 |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

ERD-Viewer dan berkas draw.io belum memuat entitas baru ini, sama seperti SA-20 (§3.82).

**Perlu konfirmasi:** jumlah pakai ulang bekisting (Tim Teknik) dan staf gudang per proyek (Properti). **Usulan:** struktur tabel, menunggu telaah Tech Lead.

### 3.95 28 Desember 2026 — K45: biaya membangun unit sebagai persediaan (usulan)

Pengguna menyetujui usulan bahwa biaya membangun unit dicatat sebagai persediaan (DOC-25 K45). Sebelumnya DOC-18 mengarahkannya ke beban 5110, sedangkan Property Modul sudah mengusulkan persediaan (UJ-09). **Statusnya tetap Usulan sampai Accounting menyetujui.**

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.29 → 0.30 | K45 baru; HD-09, §1, §8 |
| DOC-18 | 0.9.7 → 0.9.8 | BR-OPS-035, §5.3A, §8 |
| DOC-09 | 0.21.8 → 0.21.9 | FD-38 R-38.15, tabel jurnal |
| DOC-10 | 0.21.9 → 0.21.10 | §2.D.1 usulan akun |
| DOC-19 | 0.5.15 → 0.5.16 | MD-082 |
| DOC-20 | 0.4.6 → 0.4.7 | §3.2 |
| Property Modul 06 | — | Status UJ-09 |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi Accounting:** setuju persediaan, jumlah akun, gaji pengawas dan biaya izin, kode akun tanah dan unit siap jual.

### 3.96 28 Desember 2026 — K46: posisi awal unit yang sedang dibangun

Pengguna menyetujui cara memuat unit yang sudah setengah jadi saat go-live (DOC-25 K46). Sebelumnya rancangan hanya memuat saldo awal akun, stok gudang, dan pembeli berjalan, sehingga biaya unit yang sedang dibangun akan terbaca nol.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.30 → 0.31 | K46 baru; §1, §8 |
| DOC-18 | 0.9.8 → 0.9.9 | FR-MD-010 |
| DOC-20 | 0.4.7 → 0.4.8 | UNIT_OPENING_COST, DR-OPS-051; jumlah entitas 89 |
| DOC-09 | 0.21.9 → 0.21.10 | FD-13 R-13.5, R-13.6 |
| DOC-10 | 0.21.10 → 0.21.11 | Urutan saldo awal |
| DOC-11 | 0.13.7 → 0.13.8 | SOP-09 langkah 8 |
| DOC-19 | 0.5.16 → 0.5.17 | §9 urutan 9 |
| DOC-02 | 0.8.11 → 0.8.12 | FR-MD-010, dan FR-ST-016 dari §3.94 yang belum tercantum |
| DOC-04, DOC-03 | 0.8.15, 0.12.11 | FR-MD-010, US-MD-010 |
| Property Modul 07 | — | §4.3 |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi:** perlakuan biaya proyek di buku lama dan akun pekerjaan yang belum ditagih (Accounting); jumlah unit yang sedang dibangun (Properti, Tim Teknik).

### 3.97 28 Desember 2026 — K47: tempat menyimpan RAB

Pengguna menyetujui cara menyimpan RAB dan menghitung sisanya (DOC-25 K47). Aturan peringatannya sudah diputuskan (K21, K34), tetapi tabel, kolom kategori, dan tempat alasannya belum ada.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.31 → 0.32 | K47 baru; HD-10; §1, §8 |
| DOC-18 | 0.9.9 → 0.9.10 | FR-PU-032, BR-OPS-036, OPS-VAL-054, permission `budget.*`; contoh FR-PU-030 memakai kategori, bukan item |
| DOC-20 | 0.4.8 → 0.4.9 | §4.6B lima tabel RAB, kolom kategori di baris MR, PO, PI, DR-OPS-052; jumlah entitas 94 |
| DOC-09 | 0.21.10 → 0.21.11 | FD-36 R-36.14 |
| DOC-10, DOC-22 | 0.21.12, 0.9.8 | Permission RAB |
| DOC-11 | 0.13.8 → 0.13.9 | SOP-29 langkah 1 |
| DOC-19 | 0.5.17 → 0.5.18 | MD-045; jumlah master 52 |
| DOC-12 | 0.10.8 → 0.10.9 | HD-10 |
| DOC-02, DOC-04, DOC-03 | 0.8.13, 0.8.16, 0.12.12 | FR-PU-032, US-PU-032 |
| Usulan Desain Voucher Pengeluaran | 0.1 → 0.2 | OPS-VAL-048 menjadi 055 karena bentrok dengan K44; kolom kategori |
| Property Modul 02 | 0.9 → 0.10 | Penyimpanan RAB dipisah dari peringatannya |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi:** kategori dan file RAB resmi (Tim Teknik); PPN di angka RAB (Finance); penyetuju RAB (DBO); prioritas P0 untuk FR-PU-032 (PM). ERD-Viewer dan draw.io belum dibangun ulang.

### 3.98 28 Desember 2026 — K48: pajak saat membayar kontraktor

Pengguna menyetujui pencatatan potongan PPh kontraktor di pembayaran (DOC-25 K48). Sebelumnya potongan dijurnal manual (K1), sehingga tagihan yang dipotong PPh tampak belum lunas.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.32 → 0.33 | K48 baru; K1 butir (a) diubah sebagian; TA-26; §1, §8 |
| DOC-18 | 0.9.10 → 0.9.11 | FR-PU-033, BR-OPS-037, OPS-VAL-056, RPT-OPS-21; §2 |
| DOC-20 | 0.4.9 → 0.4.10 | §4.7A tiga tabel, DR-OPS-053, DR-OPS-026; jumlah entitas 97 |
| DOC-09 | 0.21.11 → 0.21.12 | FD-33 R-33.9 |
| DOC-10 | 0.21.12 → 0.21.13 | Akun usulan 2135, CFG-P09 |
| DOC-11 | 0.13.9 → 0.13.10 | SOP-34 |
| DOC-19 | 0.5.18 → 0.5.19 | MD-046; MD-040; jumlah master 53 |
| DOC-01, DOC-12, DOC-17 | 0.8.25, 0.10.10, 0.5.7 | Pengecualian dari K1 |
| DOC-02, DOC-04, DOC-03 | 0.8.14, 0.8.17, 0.12.13 | FR-PU-033, US-PU-033 |
| Usulan Desain Voucher Pengeluaran | 0.2 | §11 no. 1 |
| Usulan Perubahan WO, Property Modul 01 dan 10 | — | Pengecualian dari K1 |
| User Side 01 dan 03 | — | Penyesuaian K1 dan baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi (TA-26):** Accounting, tim pajak, dan Procurement. Teks PP 9/2022 belum dibaca langsung. ERD-Viewer dan draw.io belum dibangun ulang.

### 3.99 28 Desember 2026 — K49: saldo awal per faktur

Pengguna menyetujui rincian saldo awal utang dan piutang (DOC-25 K49). Prinsipnya sudah disetujui 24 Desember 2026, tetapi format impor di rancangan masih total per akun.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.33 → 0.34 | K49 baru; §1, §8 |
| DOC-18 | 0.9.11 → 0.9.12 | FR-MD-011, BR-OPS-038, OPS-VAL-057 |
| DOC-20 | 0.4.10 → 0.4.11 | §4.7B OPENING_PARTY_LINE, kolom `is_opening`, DR-OPS-054; jumlah entitas 98 |
| DOC-06 | 0.9.2 → 0.9.3 | §5.7 `import_kind`, `variance_reason` |
| DOC-09 | 0.21.12 → 0.21.13 | FD-13 R-13.6–R-13.8 |
| DOC-10 | 0.21.13 → 0.21.14 | §3.7A template, CFG-M03, urutan saldo awal |
| DOC-11 | 0.13.10 → 0.13.11 | SOP-09 |
| DOC-19 | 0.5.19 → 0.5.20 | §9 urutan 10 |
| DOC-02, DOC-04, DOC-03 | 0.8.15, 0.8.18, 0.12.14 | FR-MD-011, US-MD-011 |
| Permintaan Keputusan Saldo Awal | — | Aturan tambahan, pertanyaan 5, bagian uang pembeli unit |
| Usulan Desain Voucher Pengeluaran | 0.2 | §1, §11 no. 7 |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Perlu konfirmasi:** Finance Controller dan Accounting, paling lambat 5 Januari 2027. ERD-Viewer dan draw.io belum dibangun ulang.

### 3.100 28 Desember 2026 — K50: alur persetujuan

Pengguna menyetujui bentuk alur persetujuan (DOC-25 K50). Modul workflow dipilih 17 Desember 2026 (K5), tetapi tabelnya belum masuk ERD, dan alur penjualan unit serta RAB belum ditulis.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.34 → 0.35 | K50 baru; OQ-WF-02 ditutup; §1, §7, §8 |
| DOC-24 | 0.7.3 → 0.8 | WFT-09–WFT-16; ERD pindah ke DOC-06 |
| DOC-06 | 0.9.3 → 0.9.4 | §5.4A sembilan tabel `WORKFLOW_*`; tiga tabel lama dihapus |
| DOC-20 | 0.4.11 → 0.4.12 | Satu tabel lama dihapus; kolom penyetuju dilepas; DR-OPS-055; jumlah entitas 97 |
| DOC-09 | 0.21.13 → 0.21.14 | FD-09, R-09.5, SOD-13 |
| DOC-10, DOC-11, DOC-22 | 0.21.15, 0.13.12, 0.9.9 | Langkah setup 11, SOP-06, isi Approval Inbox |
| DOC-07, DOC-12, DOC-17 | 0.6.5, 0.10.11, 0.5.8 | Rujukan tabel lama diganti |
| DOC-04, DOC-18 | 0.8.19, 0.9.13 | Rujukan tabel lama diganti |
| Property Modul 01, 07, 08; Daftar Pengaturan | — | Kolom penyetuju dilepas; penyetuju addendum; U-05 |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Belum dibangun ulang:** ERD-Viewer dan draw.io, karena TOOL-08 memerlukan Python yang tidak ada di laptop ini.

### 3.101 28 Desember 2026 — K51: stack Go diterapkan ke dokumen

Stack diganti 20 Desember 2026 dan dikonfirmasi pengguna 21 Desember 2026, tetapi DOC masih menulis stack 7 Desember 2026 (NestJS, Kysely, Keycloak, pg-boss).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.35 → 0.36 | K51 dan TA-27 baru; §1, §8 |
| DOC-17 | 0.5.8 → 0.6 | T1, T4, T5 diganti; §7.1A baru; perbandingan lama menjadi riwayat |
| DOC-12 | 0.10.11 → 0.11 | §1, §3.2, §3.3, §8 |
| DOC-07 | 0.6.5 → 0.6.6 | Diagram konteks, komponen, dan deployment |
| DOC-01, DOC-21 | 0.8.26, 1.9.5 | Dampak biaya; contoh istilah |
| DOC-06, DOC-09, DOC-10, DOC-11 | 0.9.5, 0.21.15, 0.21.16, 0.13.13 | "Platform IAM" diganti akun login aplikasi |
| README.md, User Side 03 | — | Stack resmi; baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Tidak diubah:** FILE-06 (peta arsitektur 9 Des 2026) masih menulis stack lama, karena merupakan catatan bertanggal.

**Belum dibangun ulang:** ERD-Viewer dan draw.io (TOOL-08 memerlukan Python).

### 3.102 28 Desember 2026 — K52: kriteria siap go-live

DOC-10 §6.1 sudah punya 28 butir kesiapan, tetapi semuanya setara dan "exit criteria" UAT belum pernah ditulis. Pengguna menyetujui tiga tingkat syarat (DOC-25 K52).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.36 → 0.37 | K52, TA-28, dan TA-29 baru; §1, §8 |
| DOC-10 | 0.21.16 → 0.22 | §6.1 ditulis ulang; butir 1–28 tetap nomornya, butir 29–40 baru; CFG-M01 |
| Usulan Perubahan WO | 0.5 → 0.6 | 1.3.1, 5.4.1, 6.1.1 |
| Property Modul 07 | — | Rujukan syarat cadangan |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

### 3.103 28 Desember 2026 — K53: layar dan hak akses penjualan unit

Penjualan unit ikut go-live, tetapi desain fungsional, nomor layar, dan hak aksesnya belum pernah ditulis. Pengguna menyetujui enam layar dan pembagian tugasnya (DOC-25 K53). Nomor layar 61 sampai 67 dan nomor FD 43 sampai 44 dilewati karena sudah dipakai usulan kustomisasi form dan usulan Voucher Pengeluaran.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.37 → 0.38 | K53, TA-30, dan TA-31 baru; §1, §8 |
| DOC-09 | 0.21.15 → 0.22 | FD-45–FD-47, SCR-68–SCR-73, role `SALES_ADMIN`, 18 permission dan matriksnya, SOD-14, pesan OPS-VAL-058–062, keterlacakan FR-PROP |
| DOC-22 | 0.9.9 → 0.10 | §A.2, §B.2, §E.2, §E.3.1, §E.4.3, §E.6 |
| DOC-18 | 0.9.13 → 0.9.14 | OPS-VAL-058–062 |
| DOC-10 | 0.22 → 0.22.1 | CFG-J04, CFG-J08, contoh penugasan |
| DOC-24 | 0.8 → 0.8.1 | §10.11: Admin properti = `SALES_ADMIN`, kode terdaftar |
| DOC-12, DOC-04, DOC-11 | 0.11.1, 0.8.20, 0.13.14 | Rujukan FD dan layar |
| Usulan Perubahan WO, Property Modul 07 | 0.7, 0.8 | M18; §7.1 enam layar |
| Daftar Pertanyaan per Pihak (baru) | 0.1 | Semua pertanyaan terbuka yang perlu jawaban sebelum 15 Januari 2027, per pihak |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17 | *generated* | Dibangun ulang dengan TOOL-09 |

**Belum:** FILE-08 (mockup menu) belum memuat SCR-59, SCR-60, dan SCR-68–SCR-73. User story dan kasus UAT penjualan unit belum ditulis.

### 3.104 28 Desember 2026 — K54: cerita, kasus uji, dan aturan pembayaran penjualan unit

Penjualan unit sudah punya desain (K53), tetapi belum punya cerita, kasus ujinya belum lengkap, dan beberapa keadaan pembayaran belum punya aturan. Pengguna menyetujui sepuluh cerita, 26 kasus uji, dan enam aturan pembayaran (DOC-25 K54).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.38 → 0.39 | K54 dan TA-32 baru; §1, §8 |
| DOC-03 | 0.12.14 → 0.13 | §I.7: US-PROP-01–10 dengan 35 kriteria; jumlah cerita di §I.1 dihitung ulang |
| DOC-09 | 0.22 → 0.23 | R-46.14–R-46.20, jurnal pembatalan penerimaan, OPS-VAL-063–064, area uji PROP. Kode uji penjualan unit yang semula UAT-OPS dibetulkan menjadi UAT-PROP |
| DOC-18, DOC-20 | 0.9.15, 0.4.13 | OPS-VAL-063–064; kolom `PAYMENT_PROOF.transfer_amount` dan DR-OPS-056 |
| DOC-04 | 0.8.20 → 0.8.21 | FR-PROP-35 (K39) yang terlewat dan FR-PROP-42 masuk daftar go-live |
| DOC-10, DOC-11, DOC-12, DOC-21 | 0.22.2, 0.13.15, 0.11.2, 1.9.6 | Butir 27 daftar siap go-live; SOP-35; M18; seri kode |
| Property Modul 01, 02, 07, 08 | 0.14, 0.11, 0.9, 0.7 | FR-PROP-42, BR-PROP-33–38, UAT-PROP nomor 29–43; rujukan; kolom baru |
| Usulan Perubahan WO, Daftar Pertanyaan per Pihak | 0.8, 0.2 | N-07; pertanyaan pembayaran tunai |
| As Reference 06, draf SQL 00024 | —, 0.5 | FR-PROP-35 dan 42; kolom `transfer_amount` |
| User Side 03 | — | Baris 28 Desember; PDF |
| FILE-16, FILE-17, TOOL-09 | *generated* | Dibangun ulang; pola kode US-PROP dan AC-PROP dikenali |

**Belum:** data uji untuk kasus UAT-PROP, dan FILE-10 sampai FILE-15 (turunan ERD) yang perlu TOOL-08.

### 3.105 28 Desember 2026 — K55: harga di bawah HPP anggaran, dan penggabungan `main`

Lima commit di `main` (sampai `370749d`) digabung ke branch `docs/user-side-markdown`. Isinya skenario uji Finance beserta datasetnya, dan aturan harga di bawah HPP anggaran. Aturan itu bertentangan dengan K41. Pengguna memilih mengikuti `main`: penyetujunya Direktur Utama (DOC-25 K55).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.39 → 0.40 | K55 dan TA-33 baru; K41 ditandai diubah; §1, §8 |
| DOC-09, DOC-24 | 0.24, 0.8.2 | `loss_sale.approve` untuk `GROUP_DIRECTOR`; R-45.9, R-46.4; jalur WFT-11 di bawah HPP; BR-WF-05 |
| DOC-03, 10, 11, 18, 20, 22 | 0.13.1, 0.22.3, 0.13.16, 0.9.16, 0.4.14, 0.10.1 | US-PROP-06, CFG-J08, SOP-35, peran Direktur Utama, DR-OPS-043 |
| Property Modul 01, 09, 10 | 0.15, 0.7, 0.5 | D-PROP-21, FR-PROP-43, BR-PROP-39–41, UAT-PROP nomor 44–47; daftar nomor yang berubah |
| As Reference 15, 16, README | — | Dari `main`: 57 skenario uji Finance, dataset, dan alat ujinya |
| Daftar Pertanyaan per Pihak, Kartu Alur Penjualan Unit | 0.3, — | Pertanyaan HPP anggaran; penyetuju di Kartu B |
| Pasca Go-Live 08, User Side 03 | — | Penyetuju; baris 28 Desember dan PDF |

**Belum:** TA-33, yaitu dari mana HPP anggaran diambil saat go-live. Dokumen 16 §9 juga mencatat enam celah spesifikasi. TS-06 (saldo awal per faktur) sudah terjawab K49; TS-01 sampai TS-05 belum dibahas.

### 3.106 29 Desember 2026 — K56: sumber HPP anggaran saat go-live

K55 menetapkan harga di bawah HPP anggaran diputuskan Direktur Utama, tetapi saat go-live sistem belum punya angka HPP. Pengguna menyetujui Finance proyek yang mengisinya per tipe unit, dengan peringatan saja bila kosong (DOC-25 K56).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.40 → 0.41 | K56 dan TA-34 baru; TA-33 ditutup; §1, §7.3, §8 |
| DOC-03, DOC-04 | 0.13.2, 0.8.22 | Empat kriteria baru di US-PROP-02, 03, 06; rujukan uji |
| DOC-09, DOC-24 | 0.25, 0.8.3 | SCR-69, R-45.11, R-45.12, R-46.4; WFT-09 sampai WFT-11 dan dua pemberitahuan |
| DOC-11, DOC-22 | 0.13.17, 0.10.2 | SOP-35: cara mengisi HPP anggaran; SCR-69 |
| DOC-20 | 0.4.14 → 0.4.15 | `UNIT_TYPE.budget_cost`, `PROPERTY_SALE.budget_cost_snapshot`, jenis `BUDGET_COST`, DR-OPS-057 |
| Draf SQL 00024 | 0.5 | Dua kolom, dua CHECK, dan jenis `BUDGET_COST`, ditulis langsung. **Belum** diuji ulang di PostgreSQL |
| Property Modul 01, 02, 07, 08, 10 | 0.16, 0.12, 0.10, 0.8, 0.6 | BR-PROP-42 dan UAT-PROP nomor 48–50; alur, tabel, dan contoh isi |
| Daftar Pengaturan, Daftar Pertanyaan per Pihak | 0.8, 0.4 | Master tipe unit; pertanyaan isi HPP untuk Accounting |
| Kartu Alur Penjualan Unit, Pasca Go-Live 08, User Side 03 | — | Kartu A, B, E; perbandingan; baris 29 Desember dan PDF |

**Belum:** konfirmasi Accounting atas isi HPP anggaran (TA-34), dan angka HPP dari Finance tiap proyek. Generator draf SQL (`gen-migrations.mjs`) berhenti dengan galat karena tabel baru dari K44 sampai K49, misalnya `BUDGET_CATEGORY`, belum ditempatkan di berkas migrasi. Selama itu belum dibereskan, draf SQL belum memuat tabel-tabel tersebut.

### 3.107 29 Desember 2026 — semua kartu alur disamakan dengan keputusan sampai K56

Enam kartu alur dibandingkan dengan DOC-25 K19 sampai K56. Tidak ada keputusan baru di sini. Tiga kartu baru dibuat untuk alur go-live yang sudah diputuskan tetapi belum punya gambar.

| Berkas | Perubahan |
|---|---|
| FILE-11 Kartu P2P | Kategori pekerjaan dan sisa RAB (K34, K47); unit saat barang datang hanya rencana (K44); biaya proyek sebagai persediaan (K45); dua rujukan nomor langkah dibetulkan. **Kartu E baru:** bayar termin kontraktor dan potong PPh (K48) |
| FILE-12 Kartu O2C | Booking fee dan PPJB dikeluarkan dari Kartu B karena unit properti punya kartu sendiri (K30); stok dan kasir gym (K43) |
| FILE-13 Kartu Inventory | Stock Entry tanpa persetujuan (K50); akun mengikuti jenis pemakaian (K45); stok gym tetap di GFC (K43). **Kartu D baru:** bahan bangunan dibagi ke unit (K44) |
| FILE-14 Kartu R2R | CL-08 dan CL-13; laporan gabungan belum dieliminasi (K23). **Kartu D baru:** saldo awal go-live (K46, K49) |
| FILE-15 Kartu Treasury | Role `GROUP_TREASURY` dipegang Finance HO (K25); satu mutasi untuk beberapa pembayaran (K54) |
| FILE-19 Kartu Properti | Lajur Direktur Utama di Kartu B dan E (K55, K56); addendum (K50); nomor layar (K53); tabel kejadian khusus uang masuk (K54) |
| `kartu-glosarium.js` | 72 kode baru; arti 2120, ACC-WARN-001, K31, SOD-12, dan OQ-FIN-07 dibetulkan |
| DOC-18 §10.2 | Transfer antar-PT masih tertulis "Selalu" disetujui, padahal Stock Entry tanpa persetujuan (K50). Disamakan |
| DOC-22 §D.3 | Jurnal pemakaian untuk proyek properti ditambahkan, masih Usulan (K45) |
| DOC-11 SOP-30 | Rujukan Voucher Pengeluaran dibetulkan ke FR-PU-021 |
| FILE-16, FILE-17 | Dibangun ulang dengan TOOL-09 |

**Masih perlu keputusan:** bila Finance mengubah tarif PPh setelah voucher diverifikasi, belum jelas apakah Accounting memeriksa ulang. K6 menyatakan pembayaran tidak diperiksa ulang, sedangkan R-33.9 menyatakan potongannya diperiksa Accounting.

**Sengaja tidak digambar:** persetujuan SPK, karena masih ditahan.

### 3.108 29 Desember 2026 — K57: saldo awal tidak dimuat dua kali

Menjawab TS-02 di dokumen 16 §9. Sebelumnya beberapa impor per PT diizinkan (R-13.4), tetapi tidak ada yang membedakan impor tambahan dari impor ganda, sehingga saldo bank Rp500 juta dapat tercatat Rp1 miliar. Pengguna menyetujui opsi B dengan tambahan (DOC-25 K57).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.41 → 0.42 | K57 dan TA-35 baru; §1, §8 |
| DOC-09 | 0.25 → 0.26 | R-13.4, R-13.9–R-13.11, SOD-03, OPS-VAL-065–067 |
| DOC-18, DOC-02 | 0.9.18, 0.8.16 | FR-MD-012, BR-OPS-039, OPS-VAL-065–067 |
| DOC-03, DOC-04 | 0.13.3, 0.8.23 | US-MD-012 dengan lima kriteria; baris RTM |
| DOC-06, DOC-20 | 0.9.6, 0.4.16 | Sidik isi dan status REVERSED; DR-OPS-058, kunci unik faktur saldo awal |
| DOC-24, DOC-11 | 0.8.4, 0.13.19 | WFT-16: pembatalan impor; SOP-09 |
| Daftar Pertanyaan per Pihak, surat permintaan saldo awal | 0.5, — | Pertanyaan untuk Finance Controller |
| Kartu R2R D, User Side 03 | — | Langkah 2, 4, dan 8; baris 29 Desember dan PDF |

**Temuan tambahan:** kunci lama "satu nomor faktur per vendor" menolak pecahan faktur per project yang disetujui di K49. Kuncinya diubah di DR-OPS-058.

**Belum:** jawaban Finance Controller (TA-35); draf SQL; kunci nomor untuk faktur biasa yang dibatalkan (DOC-25 §8). Lembar keputusan dokumen 16 §9 diisi setelah commit `2263646` dari `main` digabung. TS-01, TS-03, TS-04, dan TS-05 belum dibahas.

### 3.109 29 Desember 2026 — K58: rekening koran yang tumpang tindih

Menjawab TS-01 di dokumen 16 §9. R-26.7 menolak file yang sama dan baris duplikat, tetapi tidak menjelaskan nasib file yang sebagian isinya sudah dimuat. Pengguna menyetujui opsi B dengan tambahan: baris mirip ditanyakan, celah tanggal diperingatkan, dan salah rekening dapat dibatalkan (DOC-25 K58).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.42 → 0.43 | K58 baru; §1, §8 |
| DOC-09 | 0.26 → 0.27 | R-26.7–R-26.12, R-27.2, ACC-VAL-045, ACC-VAL-046, ACC-WARN-003 |
| DOC-02, DOC-03, DOC-04 | 0.8.17, 0.13.4, 0.8.24 | FR-046 diperluas; enam kriteria di US-046; baris RTM |
| DOC-06 | 0.9.6 → 0.9.7 | Kolom BANK_STATEMENT dan BANK_STATEMENT_LINE; DR-030 |
| DOC-10, DOC-11 | 0.22.4, 0.13.20 | CFG-Q05: kolom per bank; SOP-21 |
| Daftar Pertanyaan per Pihak | 0.6 | Contoh file mutasi mingguan dan koran bulanan |
| Kartu Treasury A, User Side 03 | — | Langkah 1 dan 5; baris 29 Desember dan PDF |

**Belum:** contoh file dari tiap bank; draf SQL; lembar keputusan dokumen 16 §9 (menunggu commit `2263646` digabung). TS-03, TS-04, dan TS-05 belum dibahas.

### 3.110 29 Desember 2026 — Penataan folder

Atas permintaan pengguna, isi `DOC/` yang semula satu folder datar (56 file) dibagi ke delapan folder bernomor mengikuti alur kerja: keputusan, kebutuhan, proses, rancangan, data, teknis, konfigurasi. Bahan usang masuk `Arsip/`. **Nama file dan kode dokumen tidak berubah**, hanya letaknya. Letak setiap file ada di §1.

| Bagian | Perubahan |
|---|---|
| `DOC/` | 56 file pindah ke `00-` sampai `07-`; `README.md`, `CLAUDE.md`, dan `tools/` tetap |
| `Kartu Alur GFC/` | Pindah ke `DOC/03-Proses-dan-Alur/Kartu-Alur/GFC/` |
| `Technical Side/`, FILE-01 | Pindah ke `Arsip/` |
| `As Reference/`, `Reference PM/` | **Tidak dipindah.** Yang pertama sedang dikerjakan Miftah, yang kedua ditautkan dari repo Alirgo |
| `Property Modul/`, `Pasca Go-Live/`, `User Side (Versi Awam)/` | Tidak dipindah, sudah berupa satu topik per folder |
| Tautan | 515 tautan di 66 file disesuaikan; seluruh tautan diperiksa, tidak ada yang putus |
| README root, DOC-00, `Arsip/README.md` (baru) | Alur dokumen, isi folder, dan tabel "Taruh file baru di mana"; pernyataan yang sudah tidak berlaku dibetulkan |
| DOC-21 1.9.7, DOC-12 0.11.3, FILE-18 1.1 | Letak file |
| TOOL-08, TOOL-09, FILE-08, `parse-erd.mjs` | Letak file sumber dan hasil. TOOL-09 mencari file lewat namanya (`lokasi.js`, baru) dan glosarium lewat judul babnya, bukan nomor baris, sehingga istilah DOC-11 dan DOC-12 yang sempat hilang dari peta terbaca lagi. TOOL-08 belum dijalankan karena tidak ada Python |
| User Side 00, 03, 04 | Kolom folder; halaman perubahan Desember diperbarui sampai K58 |

Dokumen yang hanya berubah tautannya tidak naik versi.

### 3.111 29 Desember 2026 — K59–K61: pencocokan bank, file master ganda, dan ekspor laporan

Menjawab tiga celah terakhir di dokumen 16 §9: TS-04 (K59), TS-03 (K60), dan TS-05 (K61). Dengan ini keenam celah TS-01 sampai TS-06 sudah punya keputusan pengguna.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.43 → 0.44 | K59–K61 dan TA-36 baru; §1, §8 |
| DOC-09 | 0.27 → 0.28 | R-16.5, R-26.5, R-26.13, R-29.4, R-34.16, ACC-VAL-047, OPS-VAL-068; kode laporan di FD-47 |
| DOC-02, DOC-18 | 0.8.18, 0.9.19 | FR-032 menjadi P0; FR-046, FR-055, FR-MD-005; RPT-OPS-22–24, OPS-VAL-068 |
| DOC-03, DOC-04 | 0.13.5, 0.8.25 | AC-032c, AC-046j–l, AC-MD-005c; baris RTM |
| DOC-06 | 0.9.7 → 0.9.8 | `match_group_id`, DR-031, jenis laporan ekspor |
| DOC-11 | 0.13.20 → 0.13.21 | SOP-21 langkah 4, SOP-27 |
| Kamus As Reference 03 dan 04-ERD | — | Kunci IMPORT_BATCH |
| Draf SQL | 0.5 → 0.6 | Kendala K59–K61 di 00010, 00013, dan 00023, beserta generator dan `uji-skema.mjs` |
| Daftar Pertanyaan per Pihak | 0.7 | Pertanyaan untuk Finance HO dan Finance Controller |
| Kartu Treasury A, User Side 03 | — | Langkah 2; tiga baris 29 Desember dan PDF |

**Perbaikan kesalahan:** `org_unit_parent_history.parent_id` di draf SQL menunjuk ke tabel riwayatnya sendiri, sehingga riwayat pindah induk tidak dapat disimpan. Sekarang menunjuk ke `org_unit`. Penyebabnya aturan umum di generator, yang juga sudah diperbaiki.

**Uji:** draf SQL lulus di PGlite (up, down, up ulang; 60 kasus tenant, 8 kasus `erp_master`, dan seluruh `uji-skema.mjs`). PostgreSQL server belum dicoba.

**Belum:** jawaban TA-36; kolom K57 dan K58 di draf SQL; `IMPORT_BATCH.company_id` untuk master tingkat grup (DOC-25 §8); lembar keputusan dokumen 16 §9 (menunggu commit `2263646` digabung). Saat digabung, kasus "USULAN" TS-04 di `uji-skema.mjs` perlu mengisi `match_group_id`. TOOL-08 belum dijalankan karena tidak ada Python, jadi ERD-Viewer dan `.drawio` belum memuat kolom baru.

### 3.112 29 Desember 2026 — Halaman Alirgo ERP · Arsitektur Isykariman diperbarui

Halaman ini semula bertanggal 16 Desember 2026 dan belum terdaftar di register. Isinya masih memuat stack lama dan belum memuat keputusan sesudahnya. Atas permintaan pengguna, isinya disesuaikan dengan keadaan sampai K61 dan sekarang dibangun dari dokumen.

| Bagian | Perubahan |
|---|---|
| FILE-20 (baru terdaftar) | Stack Go, River, dan `erp_master` (K51); 61 keputusan K; pertanyaan terbuka per pihak; ERD dari DOC-06 dan DOC-20; tanda ikut atau ditunda di setiap fitur; tanggal dan syarat go-live (K52) |
| Halaman Penjualan Unit (baru) | Penyetuju, diskon, HPP anggaran, harga tunai dan cicilan, pembatalan, layar, status, dan kasus uji (K30–K41, K50, K53–K56) |
| Alur bisnis | 12 alur. Baru: bayar kontraktor, penjualan unit, batal unit, persetujuan, saldo awal, dan bank. Sales umum dan produksi ditandai menyusul (K35) |
| TOOL-11 (baru) | `tools/blueprint/`: membaca dokumen dan menulis FILE-20 |
| DOC-00 | FILE-20 di §2, §3, dan §5 |

**Uji:** hasil pembaca dokumen TOOL-11 dibandingkan dengan isi halaman lama memakai dokumen yang sama: 1.454 butir dan 15 dokumen, tanpa perbedaan. Di browser, semua halaman, alur, tabel ERD, fitur, keputusan, dan dokumen terbuka tanpa galat, di layar lebar maupun ukuran ponsel.

**Belum:** Final Architecture Doc baru diselaraskan sampai K35, sehingga dokumen yang dibaca di dalam halaman masih dapat berbeda dari keputusan sesudahnya; halaman menampilkan catatannya. Kemajuan Work Order masih dari laporan 11 Desember 2026.

### 3.113 29 Desember 2026 — Usulan persetujuan yang dapat diatur sendiri (K62)

PM menyampaikan bahwa ERP harus fleksibel dan level persetujuan dapat ditambah dengan syarat sendiri. Penyampaiannya lisan lewat pengguna; catatan tertulisnya belum ada. Usulannya dicatat atas permintaan pengguna. **Belum ada keputusan di sini.**

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.44 → 0.45 | K62 berstatus **Usulan**; TA-37 untuk PM; §1, §8 |
| DOC-24 | 0.8.4 → 0.9 | WF-GAP-12, D-WF-10–13, FR-WF-027–031, catatan §7.3, tampilan sederhana SCR-59 (§12), OQ-WF-08, OQ-WF-12 |

**Temuan:** Voucher Pengeluaran (WFT-08) hanya punya satu otorisasi, sehingga batas CFG-H01 tidak berlaku untuk pembayaran vendor lewat voucher (WF-GAP-12).

**Belum:** jawaban PM (TA-37). Dokumen lain (DOC-02, 03, 06, 09, 10, 11, 22), Daftar Pertanyaan per Pihak, User Side, dan FILE-20 sengaja belum diubah sampai ada jawaban. Bentuk tabel untuk penyetuju tambahan dan persetujuan bersamaan menunggu telaah Tech Lead.

### 3.114 29 Desember 2026 — Telaah usulan desain Voucher Pengeluaran

Usulan desain dibandingkan dengan keputusan 28–29 Desember dan diberi otorisasi level 2, atas permintaan pengguna. **Semua isinya masih Usulan.** Dokumen baseline (DOC-09, 18, 20, 24, dan lainnya) belum diubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| Usulan-Desain-Voucher-Pengeluaran | 0.2 → 0.3 | D-VP-11 dan 12: otorisasi level 2 menurut nilai tagihan penuh. D-VP-13–17: penyesuaian dengan K30, K45, K47, K48, KP-3. Kriteria 12–19, §11 no. 8 dan 9 |

**Temuan:** (1) pembayaran vendor besar hanya melewati satu otorisasi (WF-GAP-12); (2) batasnya dapat dihindari dengan memecah voucher; (3) biaya upah yang dibayar dari kas kecil tidak dapat dibagi ke unit; (4) tagihan kontraktor untuk dua project ditolak OPS-VAL-047; (5) WFT-01 menghentikan nilai yang tepat di batas di level 1, sedangkan PO dan SPK menaikkannya.

**Lanjutan (0.3.1):** pengguna memilih Finance Controller sebagai pengotorisasi level 2; level 1 tetap Finance.

**Belum:** batas nilai level 2 (§11 no. 9), nama pemegang kedua level di tiap PT, serta tinjauan Finance, Accounting, Procurement, dan Tech Lead sebelum gate 15 Januari 2027.

### 3.115 29 Desember 2026 — Lembar keputusan dokumen 16 §9 diisi

Commit `2263646` dari `main` sudah digabung, sehingga lembar keputusan di dokumen 16 (`As Reference/Final Architecture Doc/16-Finance-Acceptance-Scenarios.md`) dapat diisi atas permintaan pengguna. Tidak ada keputusan baru. Isinya diambil dari K49 (TS-06), K57 (TS-02), K58 (TS-01), K59 (TS-04), K60 (TS-03), dan K61 (TS-05), dengan keterangan pihak yang belum mengonfirmasi.

| Berkas | Versi | Perubahan |
|---|---|---|
| Dokumen 16 | 0.2 → 0.3 | §9: pilihan, tanggal, dan status konfirmasi; selisih dengan rekomendasi; bukti uji pada draf SQL 0.6; sisa pekerjaan per celah. IG-02 mengikuti K58 |
| Final Architecture Doc README | — | Keterangan dokumen 16 |
| `uji-skema.mjs` | — | Kendala usulan TS-03 sampai TS-05 dilepas karena sudah ada di migrasi dan diuji langsung |
| DOC-25 | 0.45 → 0.46 | §8: dua hal yang belum terjawab dari K49 |
| TOOL-09 | — | Halaman FILE-20 dan pembangunnya tidak dibaca sebagai sumber peta |
| FILE-16, FILE-17, FILE-20 | *generated* | Dibangun ulang. FILE-20 kini memuat K62 dengan status Usulan, karena seluruh keputusan dibaca dari DOC-25 |

**Temuan:** template saldo awal rinci (DOC-10 §3.7A) hanya punya satu jatuh tempo per faktur, sedangkan rancangan di dokumen 16 memakai satu baris per angsuran. Faktur berangsur yang ditulis dua baris akan ditolak sebagai ganda (R-13.9).

**Belum:** jawaban pengguna atas faktur berangsur; konfirmasi Finance atas saldo lebih bayar pelanggan; TA-35 dan TA-36; kolom K49, K57, dan K58 di draf SQL; skenario uji tambahan untuk TS-01, TS-02, TS-03, dan TS-06.

### 3.116 29 Desember 2026 — K63: faktur lama yang dicicil

Menutup temuan §3.115. Template saldo awal hanya punya satu jatuh tempo per faktur, padahal laporan umur (RPT-OPS-09) dihitung per jatuh tempo. Pengguna menyetujui satu baris per angsuran. Usulan awal, yaitu menambahkan nomor angsuran ke kunci pemeriksaan ganda, **tidak dipakai**, karena faktur yang sama jadi dapat masuk lagi lewat file lain.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.46 → 0.47 | K63 dan TA-38 baru; §1, §8 |
| DOC-09 | 0.28 → 0.29 | R-13.12 baru; R-13.7, R-13.9; R-33.3 (pembayaran masuk ke jatuh tempo tertua dulu); OPS-VAL-069 |
| DOC-10 | 0.22.4 → 0.22.5 | §3.7A: kolom `installment_no` dan contohnya |
| DOC-18, DOC-02 | 0.9.20, 0.8.19 | FR-MD-011, BR-OPS-040, OPS-VAL-069 |
| DOC-20 | 0.4.16 → 0.4.17 | `installment_no` di OPENING_PARTY_LINE; DR-OPS-059 |
| DOC-03, DOC-04 | 0.13.6, 0.8.26 | AC-MD-011e–h; baris RTM |
| DOC-11 | 0.13.21 → 0.13.22 | SOP-09 langkah 7 dan tabel pesan |
| Dokumen 16 | 0.3 | §9 TS-06 |
| Surat saldo awal, Daftar Pertanyaan per Pihak | —, 0.8 | Aturan 10 dan pertanyaan 7; pertanyaan 1b |
| Kartu R2R D, glosarium kartu, User Side 03, FILE-20 | — | Cara memuat faktur yang dicicil; satu baris 29 Desember dan PDF |

**Belum:** jawaban TA-38; tabel OPENING_PARTY_LINE di draf SQL; skenario uji faktur pembuka di dokumen 16; saldo lebih bayar pelanggan (DOC-25 §8).

### 3.117 29 Desember 2026 — K64: kelebihan bayar pelanggan

Menutup hal terakhir yang belum terjawab di TS-06 (§3.115). Kelebihan bayar dibereskan di buku lama dulu, dan sisanya dimuat sebagai total di akun 2120 tanpa fitur baru.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.47 → 0.48 | K64 dan TA-39 baru; K24; §1, §8 |
| DOC-09 | 0.29 → 0.30 | R-13.13 baru; R-33.3 |
| DOC-10 | 0.22.5 → 0.22.6 | §3.7; §6.1 butir 32 |
| DOC-18 | 0.9.20 → 0.9.21 | FR-SL-006; BR-OPS-041 baru |
| DOC-20 | 0.4.17 → 0.4.18 | PAYMENT_ENTRY `account_id` boleh 2120 |
| DOC-03, DOC-04 | 0.13.7, 0.8.27 | AC-MD-011i; baris RTM |
| DOC-11 | 0.13.22 → 0.13.23 | SOP-09 langkah 7 dan 11 |
| Dokumen 16 | 0.3 | §9 TS-06 |
| Surat saldo awal, Daftar Pertanyaan per Pihak | —, 0.9 | Aturan 11 dan pertanyaan 8; pertanyaan 1c |
| Kartu R2R D, glosarium kartu, User Side 03, FILE-20 | — | Cara memuat kelebihan bayar; satu baris 29 Desember dan PDF |

**Perbaikan kesalahan:** contoh `account_code` di DOC-10 §3.7 dan SOP-09 masih 1120, padahal akun itu ditolak di file total per akun sejak K49. Contohnya diganti 1112.01, sesuai keterangannya (saldo bank).

**Belum:** jawaban TA-39; skenario uji faktur pembuka di dokumen 16.

### 3.118 29 Desember 2026 — Draf SQL 0.7: saldo awal per faktur

Rancangan K49, K57, K63, dan K64 masuk ke draf SQL dan diuji. Aturan bisnisnya tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| Draf SQL | 0.6 → 0.7 | 00009 dan 00021; tabel baru `opening_party_line`; tenant 167 tabel, 932 FK; generator dan INVENTARIS ikut diubah |
| `uji-skema.mjs` | — | Kasus TS-02 dan TS-06 diuji langsung pada migrasi; kendala sementara TS-02 dihapus |
| DOC-20 | 0.4.18 → 0.4.19 | PURCHASE_INVOICE `supplier_id`; DR-OPS-028, 054, 058, 059 diperjelas |
| DOC-06 | 0.9.8 → 0.9.9 | §5.7: kapan `content_hash` wajib; `voucher_id` untuk impor PARTY |
| DOC-25 | 0.48 → 0.49 | §8: sisa pekerjaan SQL dari K49, K57, dan K63 selesai |
| Dokumen 16 | 0.3 → 0.4 | §9: bukti uji dan status migrasi TS-02 dan TS-06 |

**Perbaikan kesalahan:** di draf SQL, pemasok selalu wajib di faktur pembelian. Belanja langsung tanpa pemasok terdaftar dan utang karyawan akan ditolak, padahal DOC-20 mengizinkannya. Penyebabnya generator membaca keterangan "wajib kecuali" sebagai wajib.

**Uji:** lulus di PGlite (up, down, up ulang; 60 kasus tenant, 8 kasus `erp_master`, seluruh `uji-skema.mjs`, dan 139 angka harapan). PostgreSQL server belum dicoba.

**Belum:** telaah Tech Lead; kolom K58 dan tabel K44, K46, K47, K48 di draf SQL; pelepasan kolom penyetuju K50 di berkas 00024; skenario uji faktur pembuka di dokumen 16.

### 3.119 29 Desember 2026 — Draf SQL 0.8: lengkap sampai K64

Sisa rancangan yang belum ada di draf SQL dimasukkan dan diuji: K44, K46, K47, K48, K50, K54, dan K58. Aturan bisnisnya tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| Draf SQL | 0.7 → 0.8 | Sepuluh tabel baru, kolom rekening koran, kolom workflow di 14 dokumen; tenant 177 tabel, 994 FK; generator kembali berjalan penuh |
| `smoke-tenant.mjs`, `uji-skema.mjs` | — | 40 kasus baru di uji tenant; TS-01 diuji langsung pada migrasi, kendala sementaranya dihapus |
| DOC-20 | 0.4.19 → 0.4.20 | Tarif PPh dalam persen; DR-OPS-050, 052, 053, 055; lampiran sertifikat pemasok |
| DOC-06 | 0.9.9 → 0.9.10 | Pemilik lampiran baru; kolom workflow; DR-030 |
| DOC-25 | 0.49 → 0.50 | §7: TA-26 ditambah arah pembulatan PPh; §8: sisa pekerjaan SQL selesai |
| Daftar Pertanyaan per Pihak | 0.9 → 0.10 | Arah pembulatan PPh untuk tim pajak |
| Dokumen 16 | 0.4 → 0.5 | §9: bukti uji dan status migrasi TS-01 |

**Perbaikan kesalahan:** (1) lampiran RAB dan sertifikat pemasok akan tertolak karena belum terdaftar sebagai pemilik lampiran; (2) aturan nilai transfer K54 hanya diketik di berkas hasil, sehingga akan hilang saat generator dijalankan; (3) pencocokan bank bawaannya tidak aktif, sehingga dapat lolos dari kunci unik.

**Uji:** lulus di PGlite (up, down, up ulang; 100 kasus tenant, 8 kasus `erp_master`, seluruh `uji-skema.mjs`, dan 139 angka harapan). PostgreSQL server belum dicoba.

**Usulan untuk Tech Lead:** pembagian bahan baru disimpan saat Stock Entry di-Submit (DR-OPS-050); satu pengajuan biaya awal unit per project (DR-OPS-055); lampiran sertifikat dapat dibaca PT lain. **Perlu konfirmasi** tim pajak: arah pembulatan PPh ke rupiah.

### 3.120 29 Desember 2026 — Lembar telaah draf SQL untuk Tech Lead

Semua hal di draf SQL yang menunggu Tech Lead dikumpulkan dalam satu lembar, dengan usulan dan kolom jawaban. Tiap celah dicoba lebih dulu di database uji.

| Berkas | Versi | Perubahan |
|---|---|---|
| Lembar-Telaah-SQL-Tech-Lead.md (baru) | — | 24 butir: 5 celah hasil uji, 7 struktur tabel, 7 teknis, 5 aturan yang dijaga aplikasi |
| Daftar Pertanyaan per Pihak | 0.10 → 0.11 | Bagian Tech Lead merujuk ke lembar telaah |
| DOC-25 | 0.50 → 0.51 | §8: celah kunci dokumen dan rujukan ke lembar telaah |
| README draf SQL | 0.8 | Asumsi butir 26, rujukan ke lembar telaah, dan nomor berkas migrasi berikutnya |

**Temuan:** 8 dari 14 dokumen yang memakai persetujuan belum dikunci database setelah diajukan; satu di antaranya, PROPERTY_SALE, memang tidak dikunci. **Usulan** perbaikannya sudah dicoba di salinan migrasi dan lulus, tetapi draf SQL belum diubah sampai Tech Lead menjawab.

### 3.121 29 Desember 2026 — K65: saldo awal per 31 Maret, transaksi pertama 1 April

Tanggal saldo awal dipindah dari 28 ke 31 Maret 2027. Sistem tetap dibuka 29 Maret. Menunggu konfirmasi Finance Controller dan PM (TA-29).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.51 → 0.52 | K65; tanggal di K36, K46, dan K52; TA-29; §8 |
| DOC-09 | 0.30 → 0.31 | FD-13: R-13.1 dan R-13.14 |
| DOC-10 | 0.22.6 → 0.22.7 | CFG-M01; §6.1.4–§6.1.6: urutan 29 Maret–7 April, data latihan, dan batas kembali ke cara lama |
| DOC-11 | 0.13.23 → 0.13.24 | SOP-09: tanggal dan dua tahap |
| Daftar Pertanyaan per Pihak | 0.11 → 0.12 | Pertanyaan 2 Finance Controller; pertanyaan 3 dan 3a PM |
| Permintaan konfirmasi saldo awal | — | Pertanyaan nomor 9 |
| Usulan Perubahan WO | 0.8 → 0.9 | 6.1.1, 6.2.1, 6.3.1, dan 6.4.1 |
| Property Modul 02, 07 | 0.13, 0.11 | Persetujuan proyek berjalan sebelum 1 April |
| Final Architecture Doc 12 | — | Catatan usulan di bagian Cutover Finance; tabel rencana semula tidak diubah |
| FILE-14, FILE-20, User Side | — | Tanggal saldo awal dan transaksi pertama |

**Akibat yang perlu diketahui:** data awal yang sebenarnya baru ada setelah keputusan akhir 25 Maret, jadi keputusan itu memakai bukti latihan migrasi dengan saldo 28 Februari (**Usulan**, DOC-10 §6.1.5).

### 3.122 29 Desember 2026 — K66: SPK kontraktor setelah go-live

Pembuatan SPK di sistem menjadi paket pertama setelah go-live. Pembayaran kontraktor tetap di sistem dengan tiga pemeriksaan. Menunggu keputusan PM (KP-3) serta persetujuan Finance dan Procurement (TA-40).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.52 → 0.53 | K66 dan TA-40 baru; K3, TA-06, §8 |
| DOC-18 | 0.9.21 → 0.9.22 | FR-PU-022–029 setelah go-live; BR-OPS-042 dan OPS-VAL-070 baru |
| DOC-03 | 0.13.7 → 0.13.8 | AC-PU-031e dan f |
| DOC-04 | 0.8.27 → 0.8.28 | Status FR-PU-022–029; FR-PU-031 |
| DOC-24 | 0.9 → 0.9.1 | §6: alur SPK setelah go-live |
| DOC-10 | 0.22.7 → 0.22.8 | §6.1 butir 38 |
| DOC-11 | 0.13.24 → 0.13.25 | SOP-30 langkah 8 |
| Usulan Desain Voucher Pengeluaran | 0.3.1 → 0.4 | D-VP-18, OPS-VAL-070, kolom alasan, lampiran DP, kriteria 20–22 |
| Daftar Pertanyaan per Pihak | 0.12 → 0.13 | PM no. 1; Finance no. 5a dan 11; Procurement no. 4a |
| Usulan Perubahan WO | 0.9 → 0.10 | KP-3 kini punya usulan, yaitu pilihan (b) |
| Property Modul 02 | 0.13 → 0.14 | §3.3 |
| FILE-11, FILE-20, User Side | — | Kartu pembayaran kontraktor, alur bayar kontraktor, dan tiga halaman pengguna |

**Belum berubah:** DOC-20 dan draf SQL. Kolom alasan melebihi nilai SPK masuk ke sana setelah desain Voucher Pengeluaran disetujui.

### 3.123 29 Desember 2026 — K67: persetujuan kedua mulai Rp50 juta

Tagihan mulai Rp50.000.000 termasuk PPN juga disetujui Finance Controller, begitu pula pengembalian uang pelanggan. Menunggu Finance (TA-41).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.53 → 0.54 | K67 dan TA-41 baru; K6; ringkasan K65–K67 di §1; §8 |
| DOC-24 | 0.9.1 → 0.9.2 | WFT-01: nilai tepat di batas naik, penyetuju kedua Finance Controller; WFT-08, WF-GAP-12, OQ-WF-04 |
| DOC-09 | 0.31 → 0.32 | `voucher.approve` untuk `CONTROLLER`; R-33.7 |
| DOC-10 | 0.22.8 → 0.22.9 | CFG-H01–H03, matriks hak, §3.6, contoh §5.9 |
| DOC-22 | 0.10.3 → 0.10.4 | Matriks hak: `voucher.approve` untuk `CONTROLLER` |
| DOC-11 | 0.13.25 → 0.13.26 | SOP-34 langkah 4, SOP-35 pembatalan |
| DOC-03 | 0.13.8 → 0.13.9 | AC-PU-013d dan e |
| DOC-04 | 0.8.28 → 0.8.29 | FR-PU-013 |
| Usulan Desain Voucher Pengeluaran | 0.4 → 0.5 | Batas level 2 terisi; D-VP-11, §2.1, §4.1, §11 no. 8 dan 9, §12 |
| Daftar Pertanyaan per Pihak | 0.13 → 0.14 | Finance no. 15 kini punya usulan |
| Property Modul 09 | 0.7 → 0.8 | Batas pembayaran mockup Rp5 juta diganti usulan Rp50 juta |
| FILE-11, FILE-19, FILE-20, User Side | — | Langkah otorisasi dan transfer, serta tiga halaman pengguna |

**Temuan:** `CONTROLLER` belum punya hak `voucher.approve`, jadi persetujuan kedua tidak dapat dijalankan orang yang ditunjuk. Aturan lama juga menghentikan nilai yang tepat di batas pada persetujuan pertama, berbeda dari PO dan SPK.

**Belum berubah:** tabel WFT-08 di DOC-24. Persetujuan kedua untuk Voucher Pengeluaran masuk ke sana setelah desainnya disetujui.

### 3.124 29 Desember 2026 — K68: batas Rp4,8 miliar dan status PKP

Sistem tidak memindahkan atau menahan penjualan karena batas omzet, tetapi mencatat status PKP tiap PT. Aturan pajaknya menunggu jawaban tertulis konsultan (TA-25).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.54 → 0.55 | K68 beserta dasar aturannya; TA-25 ditulis ulang; TA-42 baru; §1, §8 |
| DOC-06 | 0.9.10 → 0.9.11 | `COMPANY`: `is_vat_registered`, `vat_registered_from` |
| DOC-09 | 0.32 → 0.33 | FD-03 dan FD-23 |
| DOC-10 | 0.22.9 → 0.22.10 | CFG-P07 |
| DOC-11 | 0.13.26 → 0.13.27 | SOP-10: pantau omzet per PT; SOP-23 |
| DOC-12 | 0.11.3 → 0.11.4 | §11 K22 |
| Draf SQL | 0.8 → 0.9 | Dua kolom di `company`; jumlah tabel tetap |
| Daftar Pertanyaan per Pihak | 0.14 → 0.15 | Accounting no. 7a; konsultan pajak no. 4–6 |
| Final Architecture Doc 15, Lembar Telaah SQL, FILE-20, User Side | — | Penanda PKP, rujukan versi draf SQL, dan satu halaman pengguna |

**Temuan:** K22 dan rancangan PPN bergantung pada PT berstatus PKP, tetapi data PT belum punya kolomnya. Yang sudah ada hanya status PKP pemasok.

### 3.125 29 Desember 2026 — K69: selisih harga cicilan dan tunai

Harga cicilan masuk utuh ke pendapatan unit. Selisih dari harga tunai dipisah hanya bila sisa cicilan saat serah terima lebih dari satu tahun. Menunggu Accounting (TA-43) dan DPS.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.55 → 0.56 | K69 beserta dasarnya; TA-43 baru; K38, §1, §8 |
| DOC-10 | 0.22.10 → 0.22.11 | Usulan akun 2124 dan 4140 |
| Property Modul 01 | 0.16 → 0.17 | BR-PROP-43 |
| Property Modul 06, 07 | 0.4 → 0.5, 0.11 → 0.12 | UJ-11 dan jurnal manual pendapatan unit |
| Daftar Pertanyaan per Pihak | 0.15 → 0.16 | Finance no. 10 kini punya usulan; DPS no. 2 |
| FILE-19, FILE-20, User Side | — | Langkah unit lunas dan satu halaman pengguna |

**Tidak berubah:** tabel, layar, dan draf SQL. Harga tunai dan harga cicilan sudah tersimpan di setiap penjualan.

### 3.126 29 Desember 2026 — K70: pengajuan harga terpusat setelah go-live

Semua pengajuan harga terlihat di satu daftar. Hanya diskon milik DBO sendiri di bawah harga terendah yang naik ke Direktur Utama. Usulan untuk setelah go-live, dikonfirmasi April 2027 (TA-44).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.56 → 0.57 | K70 dan TA-44 baru; K40, §1, §8 |
| Pasca Go-Live 08 | — | Bagian baru "Pengajuan harga terpusat"; dua pertanyaan terbuka digabung menjadi satu |
| Daftar Pertanyaan per Pihak | 0.16 → 0.17 | DBO no. 3 kini punya usulan; rujukan telaah SQL sampai K68 |
| FILE-20, User Side | — | Daftar keputusan dan satu halaman pengguna |

**Tidak berubah:** aturan saat go-live, alur persetujuan di DOC-24, dan draf SQL.

### 3.127 29 Desember 2026 — K71: PPN saat uang pembeli unit diterima

PPN dicatat otomatis di Payment Entry menurut perlakuan tiap penjualan: dipungut, ditanggung pemerintah, atau dibebaskan. Perhitungannya mati (P-16) sampai konsultan pajak menjawab (TA-45). Menutup bagian K22 yang belum punya tempat di model data.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.57 → 0.58 | K71 beserta dasar aturannya; TA-45 baru; K22, §1, §8 |
| DOC-20 | 0.4.20 → 0.4.21 | Lima kolom PPN; `DOCUMENT_TAX_LINE` menerima `PAYMENT_ENTRY`; DR-OPS-060 |
| DOC-06 | 0.9.11 → 0.9.12 | Jenis laporan ekspor RPT-OPS-25 |
| DOC-18 | 0.9.22 → 0.9.23 | §8, OPS-VAL-071, RPT-OPS-24, RPT-OPS-25 |
| DOC-09 | 0.33 → 0.34 | FD-46 (R-46.21–23) dan FD-47 (R-47.9) |
| DOC-03, DOC-04 | 0.13.10, 0.8.30 | Empat kriteria penerimaan dan baris penelusuran |
| DOC-10, DOC-11, DOC-12 | 0.22.12, 0.13.28, 0.11.5 | CFG-P07, akun 2130, SOP-35, M18, §11 |
| Draf SQL | 0.9 → 0.10 | Lima kolom, jenis dokumen dan laporan baru; jumlah tabel tetap |
| Property Modul 01, 06, 07, 08, 10 | 0.18, 0.6, 0.13, 0.9, 0.7 | FR-PROP-44, BR-PROP-44, UAT-PROP-51–53, UJ-10, ERD ringkas |
| Daftar Pertanyaan per Pihak, Daftar Pengaturan, Usulan WO | 0.18, 0.9, 0.11 | Empat pertanyaan baru, P-16, N-07 |
| Final Architecture Doc 15, FILE-19, FILE-20, Lembar Telaah SQL, User Side | — | Jurnal PPN, kartu alur, dan satu halaman pengguna |

**Temuan:** PPN rumah sampai Rp2 miliar bisa ditanggung pemerintah, sehingga rancangan lama yang memungut PPN dari semua pembeli tidak tepat.

### 3.128 29 Desember 2026 — K72: layar anggaran RAB

Anggaran RAB mendapat satu layar dengan empat tab (SCR-74, FD-48). Pengisian RAB dan nilai SPK wajib saat go-live; sisa dan kelebihan menyusul. Menutup bagian K47 yang belum punya layar.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.58 → 0.59 | K72; K21, K47, HD-10, TA-12; §1, §8 |
| DOC-09 | 0.34 → 0.35 | FD-48 baru (R-48.1–10), SCR-74, grup menu Budget, R-36.14, OPS-VAL-072 dan 073 |
| DOC-18 | 0.9.23 → 0.9.24 | FR-PU-030, FR-PU-032, BR-OPS-036, BR-OPS-042, `budget.view`, dua validasi |
| DOC-20, DOC-06, DOC-19 | 0.4.22, 0.9.13, 0.5.21 | Total file asli, daftar alasan, lampiran SPK; DR-OPS-052 per PT per project |
| DOC-22, DOC-24 | 0.10.5, 0.9.3 | Menu dan matriks akses; WFT-15 |
| DOC-03, DOC-04, DOC-05 | 0.13.11, 0.8.31, 0.7.8 | Lima kriteria penerimaan baru; dua kriteria ikut menyusul; penelusuran; proses cost control |
| DOC-10, DOC-11, DOC-12 | 0.22.13, 0.13.29, 0.11.6 | Matriks dan butir go-live 38; SOP-38 baru; M14 dan HD-10 |
| Draf SQL | 0.10 → 0.11 | Satu kolom, daftar alasan, dan kunci unik per PT; jumlah tabel tetap |
| Daftar Pertanyaan per Pihak, Usulan WO | 0.19, 0.12 | Pertanyaan PM no. 2a; RAB diusulkan masuk N-03 |
| Property Modul 01, 02, 06 | 0.19, 0.15, 0.7 | Cara mengisi RAB |
| FILE-11, FILE-20, Lembar Telaah SQL, User Side | — | Kartu pembelian, halaman arsitektur, dan satu halaman pengguna |

**Temuan:** tabel lama hanya menerima satu RAB aktif per project, padahal satu project boleh dipakai beberapa PT. Dua kriteria uji sisa RAB bertanda wajib go-live, padahal tampilannya menyusul.

### 3.129 29 Desember 2026 — K73: layar alur persetujuan

Alur persetujuan semua dokumen diatur lewat satu daftar langkah (SCR-59, FD-49), termasuk batas nilainya. Perubahannya disetujui Finance Controller dan tidak mengenai dokumen yang sudah diajukan. Menutup sisa K50 dan melengkapi K62.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.59 → 0.60 | K73; K50, K62, K67; §1, §7, §8 |
| DOC-24 | 0.9.3 → 0.9.4 | D-WF-05, 07, 10, 12, 14; FR-WF-004–006, 014, 019, 027–029; BR-WF-08, 13; WF-VAL-012–014; DR-WF-04, 08; siklus konfigurasi |
| DOC-09 | 0.35 → 0.36 | FD-49 baru (R-49.1–10); SCR-09 dihapus; `workflow.*`; penyetuju departemen; SOD-15 |
| DOC-22, DOC-18, DOC-19 | 0.10.6, 0.9.25, 0.5.22 | Menu dan matriks akses; batas persetujuan keluar dari SCR-56 |
| DOC-06 | 0.9.13 → 0.9.14 | Status `PENDING_APPROVAL`, pengaju versi, nomor langkah, dan tanda langkah wajib |
| DOC-02, DOC-03, DOC-04, DOC-21 | 0.8.20, 0.13.12, 0.8.32, 1.9.8 | FR-022 menjadi P0; US-WF-01–06 dan penelusurannya |
| DOC-10, DOC-11, DOC-12 | 0.22.14, 0.13.30, 0.11.7 | §2.H dan template §3.6; SOP-39 baru, SOP-04 diringkas; M4 |
| Draf SQL | 0.11 → 0.12 | Empat kolom, dua CHECK pengaju dan penyetuju, dan kunci untuk versi yang sedang diajukan; jumlah tabel tetap |
| Usulan WO, Daftar Pertanyaan per Pihak, Usulan Desain Voucher Pengeluaran | 0.13, 0.20, 0.6 | N-08 diusulkan 22–26 Februari; pertanyaan PM no. 2b; langkah wajib di voucher |
| Final Architecture Doc 04, 09; FILE-20; Lembar Telaah SQL; User Side | — | Alamat API alur, halaman arsitektur, dua butir telaah, dan satu halaman pengguna |

**Temuan:** parameter Pengaturan Operasional (CFG-SL, CFG-PU, CFG-ST) belum punya tabel di DOC-06, DOC-20, dan draf SQL. Belum dirancang; dicatat di DOC-25 §8.

### 3.130 30 Desember 2026 — K74: tabel Pengaturan Operasional

Semua pengaturan operasional disimpan di dua tabel umum, dengan nilai per grup, PT, atau project. Perubahan yang melonggarkan pemeriksaan atau mengubah jurnal disetujui Finance Controller. Menutup temuan §3.129.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.60 → 0.61 | K74; TA-46; K26; §1, §8 |
| DOC-06 | 0.9.14 → 0.9.15 | SETTING_DEFINITION dan SETTING_VALUE; CFG-P08 di GROUP_PARAMETER; DR-032 |
| DOC-20 | 0.4.22 → 0.4.23 | PROPERTY_SETTING dihapus; total 96 entitas |
| DOC-09 | 0.36 → 0.37 | FD-34 R-34.17–R-34.21; `ops_settings.approve`; SOD-16; OPS-VAL-074 |
| DOC-18, DOC-19, DOC-22 | 0.9.26, 0.5.23, 0.10.7 | FR-MD-013, BR-OPS-043, BR-OPS-044; FR-PU-011; menu dan matriks akses |
| DOC-10, DOC-11, DOC-12 | 0.22.15, 0.13.31, 0.11.8 | §2.R: tempat simpan setiap parameter; SOP-27 langkah C; M12 |
| DOC-02, DOC-03, DOC-04 | 0.8.21, 0.13.13, 0.8.33 | FR-MD-013, US-MD-013, dan penelusurannya |
| Draf SQL | 0.12 → 0.13 | Dua tabel baru menggantikan `property_setting`, menjadi 178 tabel |
| Usulan WO, Daftar Pertanyaan per Pihak, Daftar Pengaturan | 0.14, 0.21, 0.10 | N-01; Finance Controller no. 18, PM no. 2c; pengisian per grup |
| Property Modul 07, 08 | 0.14, 0.10 | Pengaturan properti memakai tabel bersama |
| Final Architecture Doc 04, 09; FILE-20; Lembar Telaah SQL; User Side | — | Kamus tabel, alamat API, halaman arsitektur, butir 12c, dan satu halaman pengguna |

**Temuan:** tarif PPN (CFG-P07) belum punya kolom di DOC-06, DOC-20, dan draf SQL. Belum dirancang; dicatat di DOC-25 §8.

### 3.131 30 Desember 2026 — K75: tarif pajak dan PPN pembelian

Tarif PPN dan PPh disimpan di satu tabel menurut tanggal berlaku dan disetujui orang kedua. PPN pembelian masuk 1140 hanya bila PT sudah PKP dan faktur pajaknya ada. Menutup temuan §3.130.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.61 → 0.62 | K75; TA-47; K56; hasil baca aturan; §1, §8 |
| DOC-20 | 0.4.23 → 0.4.24 | WITHHOLDING_TAX_RATE menjadi TAX_RATE; kolom pajak di TAX_TEMPLATE_LINE, DOCUMENT_TAX_LINE, dan PURCHASE_INVOICE; DR-OPS-061, DR-OPS-062; total tetap 96 entitas |
| DOC-06 | 0.9.15 → 0.9.16 | Status PKP juga menentukan PPN pembelian |
| DOC-09 | 0.37 → 0.38 | R-33.10, R-33.11, R-34.22; tab Tarif pajak di SCR-58; SOD-16; OPS-VAL-075, OPS-VAL-076 |
| DOC-18, DOC-19, DOC-22 | 0.9.27, 0.5.24, 0.10.8 | FR-MD-014, FR-PU-034, BR-OPS-045, BR-OPS-046; MD-046; hak akses |
| DOC-10, DOC-11, DOC-12 | 0.22.16, 0.13.32, 0.11.9 | CFG-P07, CFG-P09, langkah C6; SOP-27 langkah D, SOP-29, isi HPP anggaran; pemetaan data |
| DOC-02, DOC-03, DOC-04 | 0.8.22, 0.13.14, 0.8.34 | FR-MD-014, FR-PU-034, US-MD-014, US-PU-034, dan penelusurannya |
| Draf SQL | 0.13 → 0.14 | `tax_rate` menggantikan `withholding_tax_rate`; tetap 178 tabel |
| Usulan WO, Daftar Pertanyaan per Pihak, Usulan Voucher Pengeluaran | 0.15, 0.22, 0.7 | 4.1.2 dan N-03; konsultan pajak no. 8–9, Finance Controller no. 19, PM no. 2d; akun 1140 |
| DOC-05 | 0.7.8 → 0.7.9 | PPN belanja langsung; sumber tarif PPN |
| Property Modul 01, 09 | 0.20, 0.9 | BR-PROP-45; akun 1140 |
| Final Architecture Doc 04, 09, 15; FILE-16, FILE-20; Lembar Telaah SQL; User Side | — | Kamus tabel, alamat API, kartu alur pengadaan, halaman arsitektur, butir 12d, dan satu halaman pengguna |

### 3.132 30 Desember 2026 — K76: akses pengaturan per pengelola

Layar Pengaturan Operasional tetap satu, tetapi hak lihat dan ubahnya dibagi menurut pengelola tiap pengaturan. DBO mengubah lima pengaturan properti untuk project-nya, dan Kepala Procurement hanya melihat. Pintasan di menu modul tidak memberi hak tambahan.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.62 → 0.63 | K76; TA-48; K74; §1, §8 |
| DOC-06 | 0.9.16 → 0.9.17 | `manage_permission_code` di SETTING_DEFINITION; DR-033 |
| DOC-09 | 0.38 → 0.39 | R-34.23–R-34.25; tiga kode hak akses; pintasan di Sales, Purchasing, dan Inventory; CFG-P08 di FD-24 |
| DOC-18, DOC-19, DOC-22 | 0.9.28, 0.5.25, 0.10.9 | FR-MD-013, BR-OPS-047; hak akses; menu dan matriks akses |
| DOC-10, DOC-11, DOC-12 | 0.22.17, 0.13.33, 0.11.10 | §2.R siapa yang mengubah; SOP-27 langkah C dan daftar menu; M12 |
| DOC-02, DOC-03, DOC-04 | 0.8.23, 0.13.15, 0.8.35 | FR-MD-013, AC-MD-013f–h, dan penelusurannya |
| Draf SQL | 0.14 → 0.15 | Satu kolom, satu FK, dan satu CHECK di `setting_definition`; tetap 178 tabel |
| Usulan WO, Daftar Pertanyaan per Pihak, Daftar Pengaturan | 0.16, 0.23, 0.11 | N-01; Finance Controller no. 20, Properti no. 6b, PM no. 2e; siapa yang mengubah |
| Property Modul 07 | 0.14 → 0.15 | Pengaturan properti dibuka dari menu Penjualan |
| Final Architecture Doc 04, 09; FILE-20; Lembar Telaah SQL; User Side | — | Kamus tabel, alamat API, halaman arsitektur, butir 12e, dan satu halaman pengguna |

**Temuan:** saklar pemisahan tugas di Parameter Grup (CFG-P02, CFG-P03, dan CFG-P08) dapat diubah satu orang tanpa persetujuan kedua. Belum dirancang; dicatat di DOC-25 §8.

**Belum disesuaikan:** mockup menu (FILE-08) belum menampilkan pintasan pengaturan.

### 3.133 30 Desember 2026 — K77: role DBO terpisah dari Finance Manager

DBO mendapat role sendiri, `BU_APPROVER`, yang hanya dapat diberikan untuk unit bisnis atau project. Hak mengajukan dan membaca laporan sudah termasuk, sehingga satu orang DBO tidak lagi memegang dua role. Opname berselisih di atas batas kini disetujui Finance Controller.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.63 → 0.64 | K77; TA-49; K4, A10; §1, §8 |
| DOC-06 | 0.9.17 → 0.9.18 | `allowed_scope_type` di ROLE; DR-034 |
| DOC-09 | 0.39 → 0.40 | §3.1–§3.3; R-19.6; ACC-VAL-048; R-34.23; R-39.6 |
| DOC-24 | 0.9.4 → 0.9.5 | Role DBO di WFT-05, WFT-06, dan WFT-09–WFT-15; WFT-07 tingkat 2 |
| DOC-18, DOC-19, DOC-22 | 0.9.29, 0.5.26, 0.10.10 | Katalog role dan matriks akses: satu kolom baru |
| DOC-10, DOC-11, DOC-12 | 0.22.18, 0.13.34, 0.11.11 | Cakupan dan kombinasi role; SOP-18 dan SOP-32; istilah dan uji |
| DOC-01, DOC-02, DOC-03, DOC-04 | 0.8.27, 0.8.24, 0.13.16, 0.8.36 | Peran DBO; BR-019 dan FR-003; AC-003c–e, dan penelusurannya |
| DOC-13, DOC-17, DOC-23 | 1.7.4, 0.6.1, 0.8.6 | D-ORG-19; daftar role MFA; FIN-G-14 |
| Draf SQL | 0.15 → 0.16 | Satu kolom di `role` dan dua CHECK; tetap 178 tabel |
| Usulan Voucher Pengeluaran, Usulan WO, Daftar Pertanyaan per Pihak | 0.8, 0.17, 0.24 | D-VP-05; M1; Finance Controller no. 21 dan DBO no. 2 |
| Kartu Alur Inventory dan O2C; Final Architecture Doc 11, 14; FILE-20; Lembar Telaah SQL; User Side | — | Nama role, uji, halaman arsitektur, butir 12f, dan empat halaman pengguna |

**Temuan:** `REQUESTER` disebut sebagai role pengaju tetapi tidak ada di katalog role, dan usulan `PROJECT_FINANCE` untuk DBO bertabrakan dengan SOD-11. Keduanya dihapus.

**Belum disesuaikan:** data role di mockup menu (FILE-08).

### 3.134 30 Desember 2026 — K78: tutup tahun dan jurnal penutup

Merinci K12 dan menutup GAP-01. Tutup tahun menjadi langkah terpisah dari tutup Desember. Sistem menyusun jurnal penutup per project, lalu Controller memposting. Struktur tabelnya disiapkan sekarang, dan fiturnya menyusul sebelum Desember 2027.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.64 → 0.65 | K78; K12; TA-50; §1, §8 |
| DOC-06 | 0.9.18 → 0.9.19 | Lima kolom di tiga tabel, tipe voucher CLOSING, DR-008, DR-035, §7.2A |
| DOC-09 | 0.40 → 0.41 | R-14.5, R-14.7–R-14.12; R-15.4, R-15.5; R-11.7; ACC-VAL-049; GAP-01 |
| DOC-02, DOC-03, DOC-04 | 0.8.25, 0.13.17, 0.8.37 | FR-066, US-066, AC-066a–f, AC-029c, BR-007, dan penelusurannya |
| DOC-10, DOC-11, DOC-12 | 0.22.19, 0.13.35, 0.11.12 | Tipe dan series CLOSING; SOP-40; urutan pembangunan |
| DOC-08, DOC-21, DOC-22 | 0.6.2, 1.9.9, 0.10.11 | Catatan sequence 3.3; GAP-01; fitur SCR-15 |
| Draf SQL | 0.16 → 0.17 | Lima kolom dan tiga CHECK; tetap 178 tabel |
| Usulan WO, Daftar Pertanyaan per Pihak | 0.18, 0.25 | Backlog dan M5; Finance Controller dan Accounting no. 14 dan 22 |
| Kartu Alur R2R; Final Architecture Doc 04, 15; FILE-20; Lembar Telaah SQL; User Side | — | Kartu C, kolom baru, halaman arsitektur, butir 12g, dan enam halaman pengguna |

**Temuan:** tahun buku baru dapat ditutup setelah semua periodenya CLOSED, padahal periode CLOSED menolak semua jurnal, termasuk jurnal penutupnya sendiri. Karena itu ada satu pengecualian di BR-007 dan DR-008.

### 3.135 30 Desember 2026 — K79: laporan arus kas

Merinci K13 dan BREQ-028. Laporan memakai metode langsung, yaitu uang yang benar-benar masuk dan keluar, dan ikut go-live. Setiap akun mendapat satu tanda baris arus kas; tidak ada layar atau tabel baru.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.65 → 0.66 | K79; K13, K61; TA-51, TA-01; AL-35; §1, §8 |
| DOC-06 | 0.9.19 → 0.9.20 | `cash_flow_line` di ACCOUNT; jenis ekspor CASH_FLOW; DR-036 |
| DOC-09 | 0.41 → 0.42 | R-15.6–R-15.14; R-04.9; FD-28; R-16.5; ACC-WARN-004, ACC-WARN-005 |
| DOC-02, DOC-03, DOC-04 | 0.8.26, 0.13.18, 0.8.38 | FR-067, US-067, AC-067a–h, dan penelusurannya |
| DOC-10, DOC-11, DOC-12 | 0.22.20, 0.13.36, 0.11.13 | CFG-D10 dan usulan tanda per akun (§2.D.2); SOP-12; urutan pembangunan |
| DOC-01, DOC-05, DOC-22, DOC-23 | 0.8.28, 0.7.10, 0.10.12, 0.8.7 | BREQ-028 dan FIN-G-08 merujuk FR-067; tab Arus Kas |
| Draf SQL | 0.17 → 0.18 | Satu kolom di `account`, satu pilihan ekspor, dan dua CHECK; tetap 178 tabel |
| Usulan WO, Daftar Pertanyaan per Pihak | 0.19, 0.26 | M5 dan 4.1.6; Finance Controller dan Accounting no. 14 dan 23 |
| Kartu Alur R2R; Final Architecture Doc 09; FILE-20; Lembar Telaah SQL; User Side | — | Kartu C, endpoint laporan, halaman arsitektur, butir 12h, dan tiga halaman pengguna |

**Temuan:** semua tagihan dibayar lewat akun 2110, sehingga akun lawannya saja tidak cukup untuk membedakan beli aset tetap dari bayar bahan atau biaya. Karena itu laporannya membaca baris faktur yang dibayar (R-15.8).

### 3.136 30 Desember 2026 — K80: usulan sementara, dan angka sebagai pengaturan

Usulan jawaban untuk 97 pertanyaan terbuka ditulis di folder `Usulan-Sementara/`. Bagian A, 23 usulan, disetujui pengguna untuk dipakai sementara. Semua angkanya menjadi isian yang dapat diubah lewat layar. Draf SQL tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.66 → 0.67 | K80; sebelas baris TA diberi tanda; §1, §8 |
| DOC-09 | 0.42 → 0.43 | R-34.26, R-46.20, R-47.3; pengaturan sampai P-18 |
| DOC-10 | 0.22.20 → 0.22.21 | §2.R: letak dan pengubah tiap angka; CFG-H01, CFG-PU05, CFG-ST08 |
| DOC-11, DOC-03 | 0.13.37, 0.13.19 | SOP-35: uang tunai, masa keep dan booking, batas pengembalian |
| DOC-12, DOC-19, DOC-20 | 0.11.14, 0.5.27, 0.4.25 | sqlc dan GORM; pematangan lahan; P-17 dan P-18 |
| Daftar Pertanyaan per Pihak | 0.26 → 0.27 | Tanda K80; tenggat 4 dan 5 Januari menjadi 8 Januari |
| Daftar pengaturan; Usulan WO | 0.12; 0.20 | P-01–P-03 terisi, P-17 dan P-18 baru; KP-6 |
| Property Modul 01, 06, 07 | 0.21, 0.8, 0.16 | BR-PROP-38; UJ-01; pengaturan sampai P-18 |
| Surat saldo awal; Kartu Alur Properti dan R2R; FILE-20; User Side | — | Tenggat, uang tunai, dan satu baris 30 Desember |

**Temuan:** dua angka masih tertulis tetap di rancangan, yaitu batas setor tunai dan batas pengembalian uang. Keduanya menjadi P-17 dan P-18 (**Usulan**).

### 3.137 30 Desember 2026 — K81: utang kontraktor di saldo awal

Mengganti hitungan kontraktor di K46, yang menghitung uang muka, retensi, dan tagihan belum lunas dua kali. Pekerjaan yang belum ditagih dimuat di akun baru 2156. Dipakai sementara sampai Accounting membenarkan (TA-52). Tidak ada tabel baru, dan draf SQL tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.67 → 0.68 | K81; K46 dan K49 disesuaikan; TA-52, TA-01; §1, §8 |
| DOC-09 | 0.43 → 0.44 | R-13.6; R-13.15 baru |
| DOC-10 | 0.22.21 → 0.22.22 | Akun 2156 dan tanda arus kasnya; cara memuat dan contoh di §3.7 |
| DOC-11 | 0.13.37 → 0.13.38 | SOP-09 dan SOP-30 |
| DOC-18, DOC-03, DOC-04 | 0.9.30, 0.13.20, 0.8.39 | BR-OPS-048; AC-MD-010c dan AC-MD-010d |
| Usulan Voucher Pengeluaran; Daftar Pertanyaan per Pihak | 0.9; 0.28 | Jenis biaya untuk 2156; Finance Controller dan Accounting no. 4 |
| Surat saldo awal; folder Usulan-Sementara; Kartu Alur R2R; FILE-20; User Side | — | Pertanyaan no. 5, tanda selesai B1 nomor 1, dan satu baris 30 Desember |

**Temuan:** rumus K46 tetap benar sebagai angka bersih per kontrak, jadi dipakai untuk mencocokkan keempat akunnya.

### 3.138 31 Desember 2026 — K82: harga di bawah HPP anggaran ditolak

Pengguna menghapus aturan yang mengizinkan unit dijual di bawah HPP anggaran. Sebelumnya boleh dengan persetujuan Direktur Utama (K55, sebelumnya DBO di K41). Sekarang sistem menolaknya tanpa jalur persetujuan. HPP yang belum diisi tetap hanya memunculkan peringatan (K56). Tabel dan draf SQL tidak berubah.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.68 → 0.69 | K82; K41 dan K55 dicabut; K56, K70, K71, K73 disesuaikan; §1 |
| DOC-09 | 0.44 → 0.45 | R-45.7, R-45.9, R-45.12, R-46.4, R-46.11; OPS-VAL-077 baru; `loss_sale.approve` dan langkah wajib Direktur Utama dihapus |
| DOC-24 | 0.9.5 → 0.9.6 | WFT-10, WFT-11, WFT-14; D-WF-14; BR-WF-05; §14 |
| DOC-18, DOC-22, DOC-10 | 0.9.31, 0.10.13, 0.22.23 | OPS-VAL-077; tugas `GROUP_DIRECTOR` |
| DOC-03, DOC-11, DOC-20 | 0.13.21, 0.13.39, 0.4.26 | Kriteria US-PROP-02, 03, 06; SOP-35; DR-OPS-043 dan DR-OPS-057 |
| Property Modul 01, 09, 10; Pasca Go-Live 08 | 0.22, 0.10, 0.8; — | D-PROP-21, FR-PROP-43, UAT-PROP-48; pilihan di Skema Produk dan tabelnya dihapus |
| FILE-19, FILE-20, glosarium kartu, folder Usulan-Sementara, User Side | — | Lajur Direktur Utama di Kartu B dan E dihapus; rujukan K55 diganti K82 |

### 3.139 31 Desember 2026 — K83: unit tanpa HPP anggaran belum dapat dijual

Larangan K82 tidak bekerja bila HPP-nya kosong, karena sistem tidak punya angka pembanding. Pengguna memilih menahan penjualan unit itu sampai Finance proyek mengisinya, menggantikan peringatan di K56 butir 4. Tabel dan draf SQL tidak berubah. **Akibatnya:** HPP tiap tipe di proyek yang sudah berjualan perlu terisi sebelum 29 Maret 2027.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.69 → 0.70 | K83; K56 dan K82 disesuaikan; §1, TA-33, daftar persiapan |
| DOC-09, DOC-18 | 0.46, 0.9.32 | R-45.13 dan OPS-VAL-078 baru |
| DOC-24, DOC-20 | 0.9.7, 0.4.27 | §10.11; DR-OPS-044 dan DR-OPS-057 |
| DOC-03, DOC-11 | 0.13.22, 0.13.40 | US-PROP-02, 06; SOP-35 |
| Property Modul 01, 07, 10; Pasca Go-Live 08 | 0.23, —, 0.9, — | BR-PROP-41, 42; UAT-PROP-49 |
| FILE-19, FILE-20, glosarium kartu, folder Usulan-Sementara, User Side | — | Keterangan HPP kosong |

### 3.140 31 Desember 2026 — K84: tambahan tabel dan aturan database sebelum desain dikunci

Menyetujui daftar tinjauan B1 nomor 2 dan 10, sebagai pegangan **sementara**. Tech Lead menjawab paling lambat 8 Januari 2027 dan desain tabel dikunci 15 Januari. Uji di salinan draf SQL menemukan bahwa database masih menerima voucher POSTED kembali ke DRAFT, sehingga isinya dapat berbeda dari buku besar.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.70 → 0.71 | K84; K46 dan K79 butir 5 disesuaikan; TA-27, TA-51, §8 |
| DOC-06, DOC-20 | 0.9.21, 0.4.28 | DR-013, DR-036; DR-OPS-008, 051, 055; DR-OPS-063 baru; kolom baru di SUPPLIER, PROPERTY_SALE, ROLE |
| DOC-09, DOC-18 | 0.47, 0.9.33 | R-01.6, R-08.11, R-19.7, R-36.15, R-36.16, R-47.10; BR-OPS-049; OPS-VAL-079 |
| DOC-24 | 0.9.8 | DR-WF-02 dihitung per PT |
| DOC-10, DOC-11 | 0.22.24, 0.13.41 | Dua kode dana antar-PT; SOP-18, SOP-29, SOP-30, SOP-35 |
| DOC-12, DOC-17 | 0.11.15, 0.6.2 | Login dua langkah, PgBouncer, status selesai outbox |
| DOC-07, Usulan WO | 0.6.7, 0.21 | Keterangan login dua langkah |
| DOC-03, DOC-04 | 0.13.23, 0.8.40 | AC-067i, AC-MD-010e, AC-PU-010d, AC-PU-010e |
| Draf SQL | 0.18 → 0.19 | Pusat 20 tabel (dua baru), tenant tetap 178. Uji PGlite: tenant 191 dari 191, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, folder Usulan-Sementara | —, 0.29, — | Butir 7 dan 14 disesuaikan, butir 25–31 baru; B1 tersisa tujuh topik |
| Usulan Voucher, Property Modul 08, As Reference 03, Final Architecture Doc 04 dan 11 | 0.10, 0.11, — | Baris potongan; kolom penjualan unit; tabel login dua langkah |
| FILE-20, glosarium kartu, User Side | — | K84 |

**Belum:** jam kerja, jawaban Tech Lead, dan tabel notifikasi. Ganti nama pembeli (B1 nomor 6) masih terbuka.

### 3.141 31 Desember 2026 — Dokumen 17 "Keputusan baku Finance" digabung dari `main`

Commit `8d9b2db` dari `main` menambahkan `As Reference/Final Architecture Doc/17-Finance-Decision-Record.md`, yang menjawab TS-01 sampai TS-06. TS-01 sampai TS-05 searah dengan K57 sampai K61. **TS-06 berbeda:** dokumen 17 memilih total GL saja, sedangkan pengguna menegaskan saldo awal **per faktur** (K49, K63, K64). Rancangan dan draf SQL tidak berubah. **Perlu konfirmasi** Finance Controller di tinjauan 4–5 Januari 2027; nama pemutus di dokumen 17 §8 masih kosong.

| Berkas | Versi | Perubahan |
|---|---|---|
| Dokumen 17 (baru) | 1.1 | TS-06 ditandai belum berlaku; tautan mengikuti susunan folder; status kendala SQL |
| Dokumen 16, README Final Architecture Doc | 0.6, — | Hubungan dengan dokumen 17; 17 dokumen pendamping |
| `uji-skema.mjs` | — | Kasus opsi C ditambahkan sebagai catatan bahwa skema dapat menerimanya |

### 3.142 31 Desember 2026 — K85: belanja barang di atas batas PO yang sudah dibayar

Menyetujui daftar tinjauan B1 nomor 5. Barang di atas batas wajib PO yang **sudah dibayar** staf dengan kas kecil atau uang pribadi tidak lagi ditolak, tetapi diperingatkan dengan alasan wajib dan diputuskan Kepala Procurement. Tagihan vendor yang belum dibayar tetap wajib PO. Ini mengubah B6a. Pemeriksaan draf SQL menemukan bahwa kolom alasannya belum ada, padahal peringatan untuk jenis biaya sudah mewajibkannya.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25, DOC-26 | 0.72, 1.10 | K85; B6a, TA-46, OQ-PRC-06 disesuaikan |
| DOC-01, DOC-02, DOC-18 | 0.8.29, 0.8.27, 0.9.34 | Target TB-OPS-03, FR-PU-005, FR-PU-012, BR-OPS-016, OPS-VAL-023; OPS-VAL-080 dan RPT-OPS-26 baru |
| DOC-03, DOC-04 | 0.13.24, 0.8.41 | AC-PU-012c dan AC-PU-012d baru |
| DOC-05, DOC-09, DOC-24 | 0.7.11, 0.48, 0.9.9 | Alur §6C.4; R-37.8 dan R-37.9 baru; WFT-05 |
| DOC-06, DOC-20 | 0.9.22, 0.4.29 | Jenis laporan RPT-OPS-26; kolom `over_limit_reason` dan DR-OPS-064 |
| DOC-10, DOC-11, DOC-19, DOC-22 | 0.22.25, 0.13.42, 0.5.28, 0.10.14 | CFG-PU02, SOP-30, FAQ, menu Direct Purchase |
| Draf SQL | 0.19 → 0.20 | Satu kolom dan satu CHECK di `purchase_invoice`. Uji PGlite: tenant 195 dari 195, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.30, — | Butir 32 baru; Finance no. 18 dan Procurement no. 8; B1 nomor 3 dihapus (urusan PM), nomor 4 tetap 25 Maret, nomor 5 selesai |
| Kartu Alur P2P, glosarium, User Side, FILE-20 | — | K85 |

**Belum:** jawaban Finance Controller, Kepala Procurement, dan Tech Lead.

### 3.143 31 Desember 2026 — K86: ganti nama pembeli dan pindah unit

Menyetujui daftar tinjauan B1 nomor 6. Ganti nama pembeli **ditahan sejak booking** sampai bukti pajak pembeli lama ada. Usulan semula hanya memperingatkan. Itu diganti setelah naskah pajaknya dibaca, karena developer dilarang menandatangani perubahan sebelum bukti setornya ada. Pengaturan P-12 pindah dari DBO ke Finance, sehingga K76 berubah. Catatan K84 bahwa topik ini tidak menahan tabel dibetulkan: empat kolom baru diperlukan.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.73 | K86; K76, K80, TA-48 disesuaikan; TA-53 baru |
| DOC-18, DOC-03, DOC-04 | 0.9.35, 0.13.25, 0.8.42 | BR-OPS-047, OPS-VAL-081, OPS-VAL-082; AC-PROP-07d sampai 07g |
| DOC-09, DOC-24 | 0.49, 0.9.10 | R-46.24 sampai R-46.27; R-34.18, R-34.23, SOD-13, SOD-14; langkah pemeriksaan bukti pajak di WFT-14 |
| DOC-20 | 0.4.30 | Empat kolom di SALE_ADDENDUM; DR-OPS-065 |
| DOC-10, DOC-11, DOC-22 | 0.22.26, 0.13.43, 0.10.15 | P-12; SOP-35 dan SOP-27; menu Unit Sale |
| Property Modul 01, 06, 07, 08; Daftar Pengaturan | 0.24, 0.9, 0.17, 0.12; 0.13 | BR-PROP-46, BR-PROP-47, UAT-PROP-54 sampai 57, UJ-07, P-12 |
| Draf SQL | 0.20 → 0.21 | Empat kolom dan enam CHECK di `sale_addendum`. Uji PGlite: tenant 204 dari 204, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.31, — | Butir 33; Pajak no. 1b, Legal no. 1a, Properti no. 5 dan 6b, Finance no. 20; B1 nomor 6 selesai |
| Kartu Alur Properti, glosarium, User Side, FILE-20 | — | K86 |

**Belum:** jawaban konsultan pajak, Legal, dan Tech Lead (TA-53). PMK 81/2024 dibaca dari salinan Wikisource dan PP 34/2016 dari salinan DDTC, bukan naskah resmi. Perubahan PMK itu sesudahnya belum diperiksa.

### 3.144 31 Desember 2026 — K87: pengganti DBO

Menyetujui daftar tinjauan B1 nomor 7, pilihan B. Sistem sebelumnya tidak dapat membedakan DBO tetap dari penggantinya, sehingga pengajuan pengganti ikut disetujui otomatis (SOD-01), padahal DOC-24 melarangnya. Sekarang pengganti ditandai, dan pengajuannya sendiri menunggu DBO tetap atau DBO lain. Usulan lama yang membolehkan Supervisor menjadi pengganti tanpa catatan juga berubah: Supervisor menjadi pilihan terakhir, karena biaya non-PO bisa tertahan.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.74 | K87; K50 dan K77 disesuaikan; TA-54 baru |
| DOC-02, DOC-03, DOC-04, DOC-18 | 0.8.28, 0.13.26, 0.8.43, 0.9.36 | BR-019; AC-003f sampai 003h; OPS-SOD-01 |
| DOC-06 | 0.9.23 | `substitute_for_user_id` di USER_ROLE_ASSIGNMENT; DR-037 |
| DOC-09, DOC-24 | 0.50, 0.9.11 | SOD-01, OPS-SOD-01, R-09.5, R-19.8, ACC-VAL-050; BR-WF-05, FR-WF-010, FR-WF-029, WFT-02, WFT-05, WFT-11 |
| DOC-10, DOC-11, DOC-22 | 0.22.27, 0.13.44, 0.10.16 | CFG-H06, CFG-J04; SOP-18 dan SOP-06; layar Users & Roles |
| Property Modul 01 | 0.25 | BR-PROP-19, UAT-PROP-58 |
| Draf SQL | 0.21 → 0.22 | Satu kolom, satu foreign key, dan satu CHECK di `user_role_assignment`. Uji PGlite: tenant 211 dari 211, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.32, — | Butir 34; DBO no. 2; B1 nomor 7 selesai |
| Kartu Alur Properti, glosarium, User Side, FILE-20 | — | K87 |

**Belum:** nama pengganti per lokasi, izin menunjuk DBO Muda, dan jawaban Tech Lead (TA-54).

### 3.145 31 Desember 2026 — K88: pembeli menunggak sampai batal

Menyetujui daftar tinjauan B1 nomor 8, pilihan B. Surat batal sebelumnya selalu diminta dari pembeli, sehingga unit milik pembeli yang menghilang bisa terkunci. Sekarang pembeli yang menunggak setelah PPJB ditagih bertahap, dan pembatalannya boleh memakai surat perusahaan. Kolom barunya **dua**, bukan satu seperti yang disebut saat bedah: tanggal peringatan terakhir perlu disimpan supaya tenggat 14 hari dapat dihitung.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.75 | K88; K33 disesuaikan; TA-55 baru |
| DOC-18, DOC-03, DOC-04 | 0.9.37, 0.13.27, 0.8.44 | OPS-VAL-083, OPS-VAL-084; AC-PROP-09f sampai 09i |
| DOC-09, DOC-24 | 0.51, 0.9.12 | R-47.11 sampai R-47.15; syarat surat di WFT-13. Satu sebutan "lima" pengaturan DBO yang tertinggal dari K86 ikut dibetulkan |
| DOC-20 | 0.4.31 | `letter_source` dan `final_warning_date`; DR-OPS-066 |
| DOC-10, DOC-11, DOC-22 | 0.22.28, 0.13.45, 0.10.17 | P-19 dan P-20; SOP-35; menu Unit Sale dan Unit Cancellation |
| Property Modul 01, 06, 07, 08; Daftar Pengaturan | 0.26, 0.10, 0.18, 0.13; 0.14 | BR-PROP-48, UAT-PROP-59 sampai 62, UJ-08, P-19, P-20 |
| Draf SQL | 0.22 → 0.23 | Dua kolom dan tiga CHECK. Uji PGlite: tenant 218 dari 218, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.33, — | Butir 35; Legal no. 1b, Properti no. 6c, DPS no. 4; B1 nomor 8 selesai |
| Kartu Alur Properti, glosarium, User Side, FILE-20 | — | K88 |

**Belum:** jawaban Legal, DPS, Properti, dan Tech Lead (TA-55). PP 12/2021 dibaca dari salinan pasal.id, bukan naskah resmi.

### 3.146 31 Desember 2026 — K89: titik impas dan harga terendah cicilan

Menyetujui daftar tinjauan B1 nomor 9, pilihan B. Ada dua celah. Harga di atas HPP bisa tetap rugi, tetapi peringatannya sama dengan laba yang berkurang. Harga terendah cicilan yang kosong memakai angka tunai, sehingga seluruh kenaikannya bisa habis didiskon tanpa peringatan. Usulan di daftar tinjauan (titik impas hanya di lampiran) diganti karena lampiran tidak terlihat saat diskon diputuskan.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.76 | K89; K38 disesuaikan; TA-56 baru |
| DOC-18, DOC-03, DOC-04 | 0.9.38, 0.13.28, 0.8.45 | OPS-VAL-085, OPS-VAL-086; AC-PROP-02f, 03e, 06f, 06g |
| DOC-09, DOC-24, DOC-22 | 0.52, 0.9.13, 0.10.18 | R-45.14 sampai R-45.16; peringatan di WFT-09 sampai WFT-11; SCR-69 |
| DOC-20 | 0.4.32 | `break_even_price`, `break_even_snapshot`, jenis pengajuan BREAK_EVEN; DR-OPS-045 dan DR-OPS-067 |
| DOC-11 | 0.13.46 | SOP-35: rumus, format hitungan, dan waktu meninjau ulang |
| Property Modul 01, 07, 08, 10; Daftar Pengaturan; Pasca Go-Live 08 | 0.27, 0.19, 0.14, 0.10; 0.15; — | D-PROP-22, BR-PROP-49, BR-PROP-50, UAT-PROP-63 sampai 66 |
| Draf SQL | 0.23 → 0.24 | Dua kolom, satu CHECK baru, dan satu jenis pengajuan. Uji PGlite: tenant 223 dari 223, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.34, — | Butir 36; DBO no. 2a, Finance no. 7b, Properti no. 6d; B1 nomor 9 selesai |
| Kartu Alur Properti, glosarium, User Side, FILE-20 | — | K89 |

**Belum:** jawaban Finance proyek, DBO, Accounting, Tech Lead, dan Properti (TA-56). Berkas Excel hitungannya belum dibuat; yang ada baru daftar kolom dan rumusnya.

### 3.147 31 Desember 2026 — K90: sepuluh perubahan kecil

Menyetujui bagian B2 daftar tinjauan. Empat butir hanya menegaskan keputusan lama (7 April, akun 2120, rekening koran, kategori pekerjaan). Enam butir menambah aturan. Tiga di antaranya disesuaikan dari usulan awal: perpanjangan tanpa pengajuan bertingkat, biaya alat dan pengawas masuk operasional di titik impas, serta nomor PO yang memerlukan pola baru.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.77 | K90; rujukan di K33, K39, K56, K64, K65, K66, K71, K72; TA-57 baru |
| DOC-18, DOC-03, DOC-04 | 0.9.39, 0.13.29, 0.8.46 | OPS-VAL-087, OPS-VAL-088; AC-PROP-04d sampai 04g, 08j; AC-PU-020c, 031g |
| DOC-09, DOC-22 | 0.53, 0.10.19 | R-07.6, R-45.17, R-46.22, R-48.11; hak `property_sale.extend`; SOD-17; SCR-68, SCR-70 |
| DOC-06, DOC-20 | 0.9.24, 0.4.33 | Empat token nomor, `pattern_without_source`, VN-009; `extension_count`, DR-OPS-068 |
| DOC-10, DOC-11 | 0.22.29, 0.13.47 | P-21, CFG-G04, CFG-PU05; SOP-04, 09, 29, 30, 35, 38 |
| Usulan Voucher Pengeluaran | 0.11 | D-VP-19, OPS-VAL-088, kriteria 23 |
| Property Modul 01, 06, 07, 08; Daftar Pengaturan | 0.28, 0.11, 0.20, 0.15; 0.16 | D-PROP-23, BR-PROP-51, UAT-PROP-67 sampai 69; P-21 |
| Pasca Go-Live 09 | baru | Kebutuhan modul keluhan pembeli |
| Draf SQL | 0.24 → 0.25 | Dua kolom dan dua CHECK. Uji PGlite: tenant 229 dari 229, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.35, — | Butir 37; pertanyaan K90 ditambahkan ke baris yang sudah ada; B2 selesai |
| Kartu Alur Properti, glosarium, User Side, FILE-20 | — | K90 |

**Belum:** jawaban Finance Controller, Properti, Procurement, Accounting, Tech Lead, dan konsultan pajak (TA-57). Peraturan PPN rumah 2027 belum ditemukan. Bentuk nomor PO dan reset urutannya belum final (OQ-PRC-04).

### 3.148 31 Desember 2026 — K91: posisi sementara untuk pertanyaan milik ahli dan PM

Menyetujui bagian C daftar tinjauan, 43 baris. Sepuluh mengubah rancangan, 30 cukup dikirim ke pihaknya, satu dikirim sebagai usulan ke manajemen dan Legal, dan dua tetap ditahan (jenis akad, urutan persetujuan SPK). Dua usulan disesuaikan saat dicatat: kavling dan makam memakai dua pengaturan (P-22, P-23), dan hasil periksa tingkat proyek disalin, bukan disimpan di tabel baru.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.78 | K91; rujukan di K19, K38, K43, K48, K52, K68; TA-10, TA-25, TA-26, TA-45 dilengkapi; TA-58 baru |
| DOC-18, DOC-03, DOC-04 | 0.9.40, 0.13.30, 0.8.47 | BR-OPS-037, BR-OPS-050, OPS-VAL-089 sampai 091; AC-PROP-02g, 05d, 05e, 07h, 09j; AC-PU-033e, 033f |
| DOC-09, DOC-22 | 0.54, 0.10.20 | 15 kode izin di §3.2, hak `supplier.identity`; R-33.9, R-34.18, R-34.20, R-34.27, R-45.18, R-46.28 sampai R-46.30, R-47.16; SCR-43, SCR-70, SCR-72 |
| DOC-20, DOC-19 | 0.4.34, 0.5.29 | `check_scope`, DR-OPS-069, DR-OPS-053; data wajib menurut jenis pemasok |
| DOC-10, DOC-11 | 0.22.30, 0.13.48 | Akun usulan 1151, CFG-P09, P-22, P-23; SOP-10, SOP-34, SOP-35 |
| Property Modul 01, 06, 07, 08; Daftar Pengaturan | 0.29, 0.12, 0.21, 0.16; 0.17 | D-PROP-24, BR-PROP-52 sampai 54, UAT-PROP-70 sampai 73 (menjadi 52 kasus); P-14 menjadi 11 butir |
| Draf SQL | 0.25 → 0.26 | Satu kolom dan dua CHECK. Uji PGlite: tenant 232 dari 232, pusat 16 dari 16. Server PostgreSQL belum dicoba |
| Lembar Telaah, Daftar Pertanyaan, Daftar Tinjauan | —, 0.36, — | Butir 38; usulan bagian C dimasukkan ke baris yang sudah ada; bagian C selesai |
| Kartu Alur Properti, glosarium, User Side, FILE-20 | — | K91 |

Kode `po.dispatch_status` berganti nama menjadi `purchase_order.dispatch_status`.

**Belum:** pertanyaannya belum dikirim ke pihak masing-masing. Jawaban Legal, manajemen, konsultan pajak, Accounting, Procurement, dan Tech Lead ditunggu di TA-58.

### 3.149 31 Desember 2026 — K92: data yang harus diisi orang lapangan

Menyetujui bagian D daftar tinjauan, 18 baris. Tiga syarat go-live yang belum pernah diminta kini punya formulir, dan lima aturan kecil ditetapkan. Tidak ada perubahan tabel.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.79 | K92; rujukan di K46, K48, K52, K58, K68, K83; TA-26, TA-28, TA-38, TA-39 dilengkapi; TA-59 baru |
| DOC-18, DOC-03, DOC-04 | 0.9.41, 0.13.31, 0.8.48 | BR-OPS-037, BR-OPS-042; AC-046m (bersyarat), AC-PU-033g |
| DOC-09 | 0.55 | R-26.9, R-33.9, R-48.12 |
| DOC-10, DOC-11 | 0.22.31, 0.13.49 | §6.1.3 butir 41 dan rujukan formulir, §6.1.6; SOP-21, SOP-38 |
| Usulan Voucher Pengeluaran, Property Modul 07 | 0.12, 0.22 | D-VP-18 dan kriteria 24; §4.3 |
| Daftar Pertanyaan | 0.37 | Properti no. 11 dan 12 serta Procurement no. 9 baru; tenggat dan formulir dilengkapi; PM no. 6 dihapus |
| Usulan Sementara 00–07 | — | Formulir daftar unit dan pembeli berjalan (berkas 03) serta kontrak kontraktor (berkas 04) baru; formulir harga, unit yang sedang dibangun, contoh dokumen, dan sertifikat dibetulkan; formulir harga terendah berkas 07 digabung ke formulir harga |
| Glosarium, User Side, FILE-20 | — | K92 |

**Belum:** formulirnya belum dikirim. Templat impor daftar unit dan pembeli berjalan belum dirancang di DOC-10 §3.

### 3.150 31 Desember 2026 — K93: pertanyaan yang belum dikirim dan pengaturan yang melonggarkan pemeriksaan

Menyetujui bagian E daftar tinjauan. Sepuluh pengaturan yang melonggarkan pemeriksaan keuangan kini disetujui Finance Controller, dan sepuluh pertanyaan yang belum pernah dikirim masuk Daftar Pertanyaan.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.80 | K93; K26 dan K74 diberi rujukan; sepuluh TA diberi usulan; TA-60 baru; HD-07 |
| DOC-06 | 0.9.25 | Tabel GROUP_PARAMETER dihapus; empat kolom ACCOUNTING_POLICY dilepas; DR-024, DR-033; DR-038 baru |
| DOC-09 | 0.56 | R-03.7, R-24.4, dan R-24.5 baru; R-24.1–R-24.2, R-34.23, SOD-16, hak akses, menu |
| DOC-10, DOC-11 | 0.22.32, 0.13.50 | §2.B, §2.P, §2.R, langkah A4; SOP-01, SOP-27 |
| DOC-02, DOC-03, DOC-04 | 0.8.29, 0.13.32, 0.8.49 | FR-052; AC-052d, AC-052e |
| DOC-12, DOC-13, DOC-22, DOC-24 | 0.11.16, 1.7.5, 0.10.21, 0.9.14 | Pemetaan data; §3.13; matriks hak akses; D-WF-05 |
| Usulan Voucher Pengeluaran | 0.13 | §5.2: daftar awal jenis biaya |
| Daftar Pertanyaan | 0.38 | Finance no. 5b, 5c, 24, 25; PM no. 2f, 9; Manajemen no. 2a; no. 10, 18, dan 2b dilengkapi |
| Daftar pengaturan | 0.18 | U-04 |
| Draf SQL, lembar telaah | 0.27 | 177 tabel; butir 39 |
| Glosarium, User Side, FILE-20 | — | K93 |

**Belum:** pertanyaannya belum dikirim. Tabel Voucher Pengeluaran dan Jenis Biaya belum masuk draf SQL.

### 3.151 31 Desember 2026 — K94: tabel Voucher Pengeluaran dan Jenis Biaya

Menutup temuan K93. Enam tabel masuk model data dan draf SQL, supaya dapat ditelaah Tech Lead sebelum dikunci 15 Januari 2027.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.81 | K94; K20, K45, K47, K66, K85, K93 diberi rujukan; TA-61 baru; TA-09, HD-07 |
| DOC-20 | 0.4.35 | §4.7C baru; SA-18 menjadi 16 entitas, total 102; DR-OPS-070, 071, 072 |
| DOC-06 | 0.9.26 | ATTACHMENT: jenis dokumen, dan pemilik Voucher Pengeluaran |
| DOC-18 | 0.9.42 | FR-PU-021, FR-PU-031, BR-OPS-031, BR-OPS-036; OPS-VAL-042, 046, 047; OPS-VAL-092 baru |
| DOC-03, DOC-04 | 0.13.33, 0.8.50 | AC-PU-021a diubah; AC-PU-021d, 021e, 031h, 031i baru |
| DOC-07, DOC-12, DOC-24 | 0.6.8, 0.11.17, 0.9.15 | Swimlane voucher; §6.7, M17, §11; WFT-08 |
| Usulan Voucher Pengeluaran | 0.14 | D-VP-20, D-VP-21; daftar awal jenis biaya; §6; kriteria 25–30 |
| Daftar Pertanyaan, Daftar pengaturan | 0.39, 0.19 | Finance no. 5b; U-04 |
| Draf SQL, lembar telaah | 0.28 | 183 tabel; butir 40 |
| Glosarium, User Side, FILE-20 | — | K94 |

**Belum:** layar Voucher Pengeluaran dan Jenis Biaya di DOC-09, DOC-10, dan DOC-11; jurnalnya menunggu Accounting; tabelnya menunggu Tech Lead (TA-61).

### 3.152 31 Desember 2026 — K95: koreksi dokumen utama dan denda telat mengembalikan uang pembeli

Bagian terakhir daftar tinjauan usulan sementara. Tidak ada tabel atau kolom baru.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.82 | K95; K19, K45, K71, K80 diberi rujukan; dasar K19 dan K71 dibetulkan; TA-62 baru |
| DOC-09 | 0.57 | R-47.17 baru; R-46.23; SCR-72; pengaturan sampai P-24 |
| DOC-11 | 0.13.51 | SOP-35: bila telat mengembalikan, dan faktur per pembayaran |
| DOC-03 | 0.13.34 | AC-PROP-09k, AC-PROP-09l |
| DOC-05 | 0.7.12 | §6C.3 dan §6B.2: biaya unit yang dijual ke 1463, bukan 5110 |
| DOC-18, DOC-24, DOC-12 | 0.9.43, 0.9.16, 0.11.18 | Urutan persetujuan SPK ditandai menunggu Procurement (OQ-WF-10) |
| DOC-10, DOC-20, daftar pengaturan | 0.22.33, 0.4.36, 0.20 | P-24 |
| Daftar Pertanyaan | 0.40 | Procurement no. 1; Finance no. 26, Legal no. 6, DPS no. 5 |
| Property Modul 07, daftar tinjauan | 0.23, — | Pengaturan sampai P-24; bagian F selesai |
| Glosarium, Kartu Alur, User Side, FILE-20 | — | K95 |

**Menunggu:** Legal, DPS, dan Accounting (TA-62); Procurement (OQ-WF-10).

### 3.153 31 Desember 2026 — K96: layar Voucher Pengeluaran dan Jenis Biaya

Menutup bagian yang belum selesai dari K94.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.83 | K96; K6, K45, K67, K94 diberi rujukan; HD-07; TA-63 baru |
| DOC-09 | 0.58 | FD-43, FD-44, SCR-66, SCR-67 baru; R-33.7, FD-37, R-37.5, R-37.6 dibetulkan; R-37.10 baru; SOD-16, OPS-SOD-09, OPS-SOD-11 |
| DOC-10, DOC-11 | 0.22.34, 0.13.52 | Hak akses, seri nomor, langkah C2a; SOP-41 baru |
| DOC-18 | 0.9.44 | BR-OPS-051; OPS-VAL-049–053, 055, 093; OPS-SOD-11; FR-PU-031 mengkredit 2110 |
| DOC-20 | 0.4.37 | EXPENSE_TYPE_CHANGE; DR-OPS-073; total 103 entitas |
| DOC-24 | 0.9.17 | WFT-08: tingkat kedua dan jalur batal; WF-GAP-12 ditutup |
| DOC-03, DOC-04 | 0.13.35, 0.8.51 | AC-PU-021f–k, AC-PU-031j–l baru; AC-PU-031a dibetulkan |
| DOC-07, DOC-12, DOC-17, DOC-19, DOC-22 | 0.6.9, 0.11.19, 0.6.3, 0.5.30, 0.10.22 | Swimlane voucher; M17; MD-047 Jenis Biaya; menu |
| Usulan Voucher Pengeluaran | 0.15 | D-VP-22 sampai 25; kriteria 31–36; jenis "Perbaikan garansi" |
| Daftar Pertanyaan, daftar pengaturan, usulan WO | 0.41, 0.21, 0.22 | Finance no. 5b; U-04; M17 |
| Draf SQL, lembar telaah | 0.29 | 184 tabel; butir 41 |
| Glosarium, User Side, FILE-20 | — | K96 |

**Menunggu:** Accounting (jurnal), Finance (bentuk cetak dan isi jenis biaya), Tech Lead (TA-61, TA-63).

### 3.154 31 Desember 2026 — K97: memuat unit dan pembeli berjalan

Menutup templat impor yang belum dirancang di K92 (§3.149).

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.84 | K97; K49, K54, K65, K92 diberi rujukan; TA-64 baru |
| DOC-09 | 0.59 | R-13.16–R-13.18, R-45.19 baru; R-46.12 dibetulkan; R-13.14; OPS-VAL-094, 095 |
| DOC-10, DOC-11 | 0.22.35, 0.13.53 | Templat §3.20–§3.23; langkah C10a–C10c; §6.1 butir 33 dan 35; SOP-09, SOP-35 |
| DOC-20, DOC-06 | 0.4.38, 0.9.27 | Tiga kolom baru, jenis impor `BUYER`, DR-OPS-074 |
| DOC-03, DOC-04, DOC-18 | 0.13.36, 0.8.52, 0.9.45 | AC-PROP-10e–j; OPS-VAL-094, 095 |
| DOC-12, DOC-19, DOC-22, DOC-24 | 0.11.20, 0.5.31, 0.10.23, 0.9.18 | M18; urutan impor; menu; WFT-16 |
| Property Modul 01, 07, 08 | 0.30, 0.24, 0.17 | BR-PROP-55, UAT-PROP-74 sampai 78 (menjadi 57 kasus) |
| Usulan Sementara 03, Daftar Pertanyaan | —, 0.42 | Kolom formulir unit dan pembeli |
| Draf SQL, lembar telaah | 0.30 | Tetap 184 tabel; butir 42 |
| Glosarium, User Side, FILE-20 | — | K97 |

**Menunggu:** Tech Lead (TA-64), dan data dari admin proyek (26 Februari 2027).

### 3.155 31 Desember 2026 — K98: tim proyek memutuskan usulan yang belum dijawab

Dari 118 pertanyaan: 69 diputuskan, 26 memakai posisi aman, 21 menunggu data, dan 2 ditahan. Semuanya terbuka untuk koreksi.

| Berkas | Versi | Perubahan |
|---|---|---|
| DOC-25 | 0.85 | K98; empat belas keputusan lama diberi rujukan; status di tiap butir TA |
| Daftar Pertanyaan | 0.43 | Tanda K98 di 118 baris; bagian "Yang tetap perlu dijawab" |
| DOC-06, DOC-20 | 0.9.28, 0.4.39 | VN-010, DR-039, DR-OPS-075; DR-013; status REJECTED untuk RAB dan biaya awal unit |
| DOC-09, DOC-18 | 0.60, 0.9.46 | R-07.6, R-08.12 baru, R-01.6, R-39.6; FR-PU-020 |
| DOC-10, DOC-19 | 0.22.36, 0.5.32 | 26 akun baru di §2.D.1; 2120 menjadi akun grup dan 2123 menggantikannya; CFG yang tidak lagi menunggu |
| DOC-02, DOC-03, DOC-04, DOC-05 | 0.8.30, 0.13.37, 0.8.53, 0.7.13 | Akun 2123; AC-PU-020d |
| DOC-07, DOC-11, DOC-12, DOC-17, DOC-24, DOC-26 | 0.6.10, 0.13.54, 0.11.21, 0.6.4, 0.9.19, 1.11 | Login dua langkah, letak River, OQ-WF-04, 08, 12, dan OQ-PRC-04 tidak lagi menunggu |
| Usulan WO, Usulan Voucher | 0.23, 0.16 | KP-1 dan KP-3 sampai KP-9; pertanyaan 6, 7, 9 |
| Dokumen 16 dan 17 di As Reference | 0.7, 1.2 | TS-06 per faktur; pilihan C tidak dipakai |
| Draf SQL, lembar telaah | 0.31 | Butir 1–5; tetap 184 tabel |
| Kartu Alur, glosarium, User Side, FILE-20 | — | K98 dan akun 2123 |

**Menunggu:** Accounting (omzet 2026), konsultan pajak, Legal dan DPS, serta Manajemen (pemutus go-live). Data lapangan tetap ditagih.

### 3.156 31 Desember 2026 — Nama PT memakai dummy

Arahan pengguna: nama PT asli belum dipakai. Semua dokumen memakai nama dummy sampai data asli dimuat sesuai fasenya. Cara kerja dan hasil rapat tetap apa adanya.

| Hal | Aturan |
|---|---|
| PT Gym | Ditulis **PT A1 (GYM)**, sama dengan nama di mockup |
| PT lain | Memakai nama dummy yang sudah ada: PT A1, B1a, C1c, dan seterusnya, atau PT Contoh |
| Kapan nama asli masuk | Fase pengumpulan dan migrasi data (DOC-25 TA-13), diisi di sistem, bukan di dokumen rancangan |
| Yang tidak berubah | Nama grup, nama unit gym (GFC), cara kerja, dan hasil rapat |

DOC-01, 05, 10, 12, 18, 19, 23, 25, Kartu Alur Treasury, glosarium, dan User Side disesuaikan.

### 3.157 31 Desember 2026 — Teks lama disamakan dengan DOC-25

Beberapa bagian masih memuat aturan lama, padahal jawabannya sudah tercatat di DOC-25. Status "menunggu" juga diganti bila usulannya sudah diputuskan tim proyek (K98). Itu bukan persetujuan Finance, PM, atau pihak lain. Soal pajak, hukum, dan syariah serta data lapangan tetap ditulis menunggu. Tidak ada keputusan baru di sini.

| Dokumen | Versi | Perubahan |
|---|---|---|
| DOC-06 | 0.9.28 → 0.9.29 | §9.2: urutan nomor Purchase Request dan PO; §5.1: `TENANTS.migration_status` dan catatan tabel login; `UNIT_CANCELLATION_INCOME` = 4190. |
| DOC-09 | 0.60 → 0.61 | FD-47 dan R-14.12: akun 4190, 3210, dan 2180; R-38.15; R-16.5: RPT-OPS-25 dan 26; R-27.2: salah ketik; status TA-09, 32, 34, 50, 51, 52, K73, dan K84 mengikuti K98. |
| DOC-11 | 0.13.54 → 0.13.55 | SOP-32: eskalasi CFG-ST08 cukup Finance Controller; SOP-35: potongan pembatalan ke 4190; pengganti DBO, tagihan kontraktor, HPP, titik impas, tunggakan, bayar tunai, dan tutup tahun: status mengikuti K98. |
| DOC-12 | 0.11.22 → 0.11.23 | M17 dipisah: Voucher Pengeluaran dan Jenis Biaya boleh dibangun, SPK setelah go-live; §6.7; §11: HD-10, TA-09, TA-10, TA-11, kolom penyetuju opname; syarat selesai voucher (K20); K1 dan K7 ditutup; TA-07a; tabel persetujuan. |
| DOC-18 | 0.9.47 → 0.9.48 | FR-MD-013: kriteria belanja di atas batas PO mengikuti K85; BR-OPS-035 dan §8 mengikuti K98; SPK setelah go-live serta BR-OPS-046 sampai 048: status mengikuti K98. |
| DOC-19 | 0.5.33 → 0.5.34 | §7: kode barang memakai nomor urut (K80, K98); daftar awal jenis biaya dipakai (K98). |
| DOC-20 | 0.4.39 → 0.4.40 | §4.6A: konteks tenant dari koneksi database (K28); §4.7C: status tabel mengikuti K98. |
| DOC-25 | 0.86 → 0.87 | §8: penyetuju opname selesai (K50). Tidak ada keputusan baru. Ringkasan K30 dan K35 mengikuti K98. |
| DOC-03 | 0.13.37 → 0.13.38 | Bayar tunai di lokasi dan alur persetujuan: status mengikuti K98. |
| DOC-05 | 0.7.14 → 0.7.15 | §6C: biaya membangun unit sebagai persediaan, status mengikuti K98. |
| DOC-10 | 0.22.37 → 0.22.38 | Pengelola pengaturan properti: status mengikuti K98. |
| DOC-13 | 1.7.5 → 1.7.6 | D-ORG-19: wewenang DBO Muda (K98). |
| DOC-17 | 0.6.4 → 0.6.5 | Tabel persetujuan, PgBouncer, dan letak antrean River: status mengikuti K98. |
| DOC-24 | 0.9.19 → 0.9.20 | WF-GAP-12, D-WF-07, 10, 12, dan 13, FR-WF-027 dan 028, WFT-15: status mengikuti K98. |
| Usulan Voucher | 0.16 → 0.17 | Status, K45, K48, K66, K84, dan daftar awal jenis biaya mengikuti K98. |
| Daftar Pengaturan Master | 0.21 → 0.22 | Pengelola pengaturan, P-02, dan P-03 mengikuti K98. |
| Property Modul 01 | 0.30 → 0.31 | BR-PROP-38 dan BR-PROP-43 mengikuti K98. |
| Property Modul 06 | 0.12 → 0.13 | UJ-09 mengikuti K98. |
| Usulan Perubahan WO | 0.23 → 0.24 | M17 dan N-08 mengikuti K98. |
| Kartu Alur | — | P2P, Inventory, R2R, Penjualan Unit, dan glosarium kartu: status mengikuti K98. |

**Belum diubah karena jawabannya belum ada di DOC-25:** voucher yang sudah disetujui tetapi gagal diposting (SOP-07 terhadap R-08.11 dan DR-013); kapan Payment Entry dari bukti bayar unit diposting (FD-46 terhadap CFG-G03); status dibatalkan untuk dokumen WFT-09, 10, 14, 15, dan 16 di DOC-20; milestone untuk FR-ST-016 dan FR-MD-014. File draw.io dan ERD-Viewer belum dibangun ulang.

## 4. Arsip versi lama

| Folder | Tanggal | Isi | Alasan |
|---|---|---|---|
| `archive/2026-12-01_sebelum-revisi-struktur-organisasi/` | 1 Desember 2026 | Semua dokumen `.md`, `Client-Presentation-Accounting.html`, `Mockup-Organisasi-dan-Accounting.html` (v0.3), `System-Diagrams.html`, dan folder `tools/` | Kondisi sebelum revisi struktur organisasi diterapkan ke dokumen baseline. Berisi BRD 0.1, SRS 0.2, ERD 0.2.1, FSD 0.1, Workbook 0.1, SOP 0.1, Handover 0.1.1, System Diagrams 0.2, Ringkas 0.2, Catatan Teknis 0.3. |
| `archive/2026-12-02_sebelum-dashboard-konsol/` | 2 Desember 2026 | Semua dokumen `.md` dan file HTML proyek | Kondisi sebelum D-ORG-10/11 diterapkan. Berisi BRD 0.2, SRS 0.3, User Stories 0.3, RTM 0.3, FSD 0.2, Handover 0.2, Catatan Teknis 1.0, Analisis Dashboard 0.1, Mockup 0.3. |
| `archive/2026-12-03_sebelum-penyelarasan-mockup-isykariman/` | 3 Desember 2026 | Semua dokumen `.md` dan file HTML proyek | Kondisi sebelum penyelarasan mockup ISYKARIMAN dan penggantian istilah BDO → Sub BU. Berisi BRD 0.3, SRS 0.4, User Stories 0.4, RTM 0.4, Process Flow 0.2, ERD 0.3, System Diagrams 0.3, Ringkas 0.3, FSD 0.3, Workbook 0.2, SOP 0.2, Handover 0.3, Catatan Teknis 1.1, Analisis Dashboard 1.0, Mockup 0.4. |
| `archive/2026-12-03_sebelum-struktur-org-gambar-isykariman/` | 3 Desember 2026 | 9 file yang diubah: Mockup 0.5, Penyelarasan Mockup 1.0, Workbook 0.3, ERD 0.4, FSD 0.4, RTM 0.5, Catatan Teknis 1.2, Handover 0.4, Register 1.2 | Kondisi sebelum struktur organisasi diganti mengikuti bagan stakeholder (REF-03). Dokumen lain tidak berubah sehingga tidak disalin. |
| `archive/2026-12-03_sebelum-penugasan-pt-many-to-many/` | 3 Desember 2026 | 9 file yang diubah: Mockup 0.6, Penyelarasan Mockup 1.1, Workbook 0.3.1, ERD 0.4.1, FSD 0.4.1, RTM 0.5.1, Catatan Teknis 1.2.1, Handover 0.4.1, Register 1.3 | Kondisi sebelum penugasan PT–Project many-to-many diterapkan. |
| `archive/2026-12-05_sebelum-hapus-tingkat-sub-bu/` | 5 Desember 2026 | Semua dokumen `.md`, file HTML, dan folder `tools/` | Kondisi sebelum D-ORG-16 (tingkat Sub BU dihapus). Berisi BRD 0.4, SRS 0.5, User Stories 0.5, RTM 0.5.2, Process Flow 0.3, ERD 0.4.2, System Diagrams 0.4, Ringkas 0.4, FSD 0.4.2, Workbook 0.3.2, SOP 0.3, Handover 0.4.2, Catatan Teknis 1.2.2, Dashboard 1.1, Penyelarasan 1.2, Blueprint 0.1, Register 1.5, Mockup 0.7. |
| `archive/2026-12-07_sebelum-penerapan-usulan/` | 7 Desember 2026 | Semua dokumen `.md`, file HTML, `.drawio`, folder `tools/`, serta DOC-18 dan DOC-20 v0.1 | Kondisi sebelum penerapan semua usulan dan pelengkapan BRD/FRD/TRD untuk modul operasional. Berisi BRD 0.4, SRS 0.6, US 0.6, RTM 0.6, FSD 0.5, ERD 0.5, Workbook 0.4.1, SOP 0.4, Process Flow 0.4, Handover 0.5.1, Blueprint 0.2.1, Catatan Teknis 1.3, Penyelarasan 1.3.1, DOC-18/19/20 0.1, Register 1.9. |
| `archive/2026-12-07_sebelum-rename-doc-prefix/` | 7 Desember 2026 | Semua dokumen `.md`, file HTML, dan folder `tools/` dengan nama file lama | Kondisi sebelum rename `DOC-nn_‹AKRONIM›_‹Nama›.md` (§3.13). Isi sama dengan versi aktif; hanya nama file dan rujukannya yang berbeda. |
| `archive/2026-12-08_sebelum-penerapan-doc22/` | 8 Desember 2026 | Semua dokumen DOC-01–DOC-22 | Kondisi sebelum saran DOC-22 diterapkan (§3.14). |
| `archive/2026-12-08_sebelum-multi-bahasa/` | 8 Desember 2026 | Semua dokumen DOC-01–DOC-22 | Kondisi sebelum nama resmi bahasa Inggris dan multi-bahasa (§3.15). |

Versi sebelum 1 Desember 2026 tidak diarsipkan sebagai file terpisah. Isinya hanya dapat dilacak lewat tabel riwayat di §3 dan riwayat di setiap dokumen.

---

## 5. Cara memperbarui register

1. Sebelum revisi besar, buat folder arsip baru dan catat di §4.
2. Setelah dokumen diubah, naikkan versi di header dokumen dan tambah baris di "Riwayat perubahan" dokumen tersebut.
3. Perbarui baris dokumen di §1 (versi, tanggal, status).
4. Tambah baris di §3 pada tanggal yang sesuai.
5. Bila ERD (DOC-06 atau DOC-20) berubah, bangun ulang file turunan dari folder `DOC` dengan TOOL-08:

   ```bash
   python3 -I tools/build_erd_viewer.py . "Accounting <versi> + Operasional <versi>" "<tanggal jam>"
   python3 -I tools/build_erd_drawio.py 05-Model-Data/Model-Data-Accounting_DOC-06.md 05-Model-Data/ERD-Accounting.drawio <YYYY-MM-DDThh:mm:ss>
   python3 -I tools/build_erd_drawio.py 05-Model-Data/Model-Data-Operasional_DOC-20.md 05-Model-Data/ERD-Operasional.drawio <YYYY-MM-DDThh:mm:ss>
   ```

   Peta Arsitektur (FILE-06) diperbarui manual karena TOOL-06 tidak ada di repositori. Jangan jalankan TOOL-01: `System-Diagrams.html` sudah dihapus.

## 6. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 1 Desember 2026 | Register dibuat: daftar 14 dokumen dan 5 file, aturan versi, riwayat terpusat 28 November–1 Desember 2026, indeks arsip. |
| 1.1 | 2 Desember 2026 | DOC-15 Analisis Dashboard dan REF-01 mockup acuan dari stakeholder ditambahkan. |
| 1.2 | 3 Desember 2026 | DOC-16 Penyelarasan Mockup ISYKARIMAN dan REF-02 ditambahkan. Versi semua dokumen diperbarui. Riwayat §3.5 (penerapan D-ORG-10/11, mockup 0.4) dan §3.6 (penyelarasan ISYKARIMAN, mockup 0.5). Indeks arsip memuat tiga folder. Aturan penggantian istilah massal. |
| 1.3 | 3 Desember 2026 | REF-03 bagan struktur ditambahkan. Riwayat §3.7 (struktur dari bagan stakeholder, mockup 0.6). Versi patch tujuh dokumen. Arsip keempat. |
| 1.4 | 3 Desember 2026 | Riwayat §3.8 (PT–Project many-to-many, mockup 0.7). Arsip kelima. |
| 1.5 | 3 Desember 2026 | DOC-17 Solution Blueprint dan Rekomendasi Tech Stack. Riwayat §3.9. |
| 1.6 | 5 Desember 2026 | D-ORG-16 diterapkan ke semua dokumen (riwayat §3.10). DOC-00 README, FILE-04 ERD draw.io, TOOL-03. Arsip keenam. |
| 1.7 | 5 Desember 2026 | FILE-05 ERD-Viewer.html dan TOOL-04. |
| 1.8 | 5 Desember 2026 | REF-04 bagan struktur v3 dan TOOL-05; rujukan bagan di empat dokumen. |
| 1.9 | 6 Desember 2026 | FILE-06 presentasi sistem format standar tim dan TOOL-06. Riwayat §3.11. |
| 2.0 | 7 Desember 2026 | Fase modul operasional: DOC-18–20, FILE-07, versi semua dokumen setelah penerapan usulan, riwayat §3.12, arsip ketujuh, catatan celah BRD 0.5. |
| 2.1 | 7 Desember 2026 | DOC-21 Glosarium kode ID dan peta dokumen BRD/FRD/TRD. |
| 2.2 | 7 Desember 2026 | Rename semua dokumen ke `DOC-nn_‹AKRONIM›_‹Nama›.md`, riwayat §3.13, arsip baru di §4, DOC-21 1.1. |
| 2.3 | 8 Desember 2026 | DOC-22 Peta Menu, Fitur, Integrasi, dan Hak Akses (0.1); DOC-21 1.2. |
| 2.4 | 8 Desember 2026 | Penerapan saran DOC-22 (§3.14): FSD 0.7, DOC-18 0.3, DOC-19 0.3, Workbook 0.6, SOP 0.6, DOC-22 0.2; arsip baru. |
| 2.5 | 8 Desember 2026 | Nama resmi bahasa Inggris dan multi-bahasa (§3.15): 12 dokumen diperbarui, arsip baru. |
| 2.6 | 8 Desember 2026 | Penyeragaman nama layar di teks (§3.16); FILE-08 mockup menu dan TOOL-07. |
| 2.7 | 8 Desember 2026 | FILE-03 `System-Diagrams.html` dihapus atas permintaan pengguna; rujukan di DOC-07, DOC-08, DOC-09, DOC-12, dan README diperbarui. |
| 2.8 | 8 Desember 2026 | Discovery Finance (§3.17): DOC-23 dan FILE-09 baru; BRD 0.8, Process Flow 0.6, SOP 0.8, Glosarium 1.4. |
| 2.9 | 8 Desember 2026 | §3.18: D-ORG-19 DBO = role; PT Gym = PT A1 (GYM); DOC-23 0.2; FILE-10 baru; versi patch BRD, Process Flow, FSD, Workbook, DOC-18, DOC-19. |
| 2.10 | 9 Desember 2026 | §3.19: hak akses DBO (dua role satu user), COA ditahan; DOC-13 1.5.1, FSD 0.8.2, DOC-23 0.3, FILE-09 0.3, FILE-10 0.2. |
| 2.11 | 9 Desember 2026 | OQ-FIN-34 dan aturan persetujuan atas pengajuan DBO sendiri ditahan; SOD-01/OPS-SOD-01 tetap blokir. |
| 2.12 | 9 Desember 2026 | §3.20: User Side diselaraskan dengan DOC (Register 2.11) dan DOC-23; PDF Finance baru. |
| 2.13 | 9 Desember 2026 | §3.21: COA tunggal ditetapkan (DOC-23 0.4, BRD 0.8.2, FILE-09/10 0.4); isi User Side lama diturunkan, User Side hanya dari DOC + DOC-23. |
| 2.14 | 9 Desember 2026 | §3.22: file developer dibangun ulang dan diperiksa (DOC-12 0.7, ERD-Viewer, draw.io, Peta Arsitektur 20261209, DOC-07 0.5.2, DOC-08 0.5.1); FILE-01 ditandai usang; TOOL-08 Python; §5 cara build ulang; baris §1 diselaraskan (DOC-14 2.14, FILE-05 143 entitas/443 relasi, FILE-06 569 FK, FILE-10 32 pertanyaan); baris rusak di §3.14 diperbaiki; baris arsip `2026-12-07_sebelum-penerapan-usulan` dipindah dari §3.10 ke §4; urutan riwayat 2.2. |
| 2.15 | 10 Desember 2026 | §3.23: `CLAUDE.md` dipindah ke root (persona Business Analyst & Functional Consultant) dan diabaikan Git lewat `.gitignore`; `DOC/CLAUDE.md` dihapus; baris `CLAUDE.md` di §1 diperbarui. |
| 2.16 | 10 Desember 2026 | §3.24: DOC-24 Rancangan Modul Workflow 0.1 (draft usulan, acuan Frappe Workflow); DOC-21 1.5; README. |
| 2.17 | 10 Desember 2026 | §3.25: ERD (DOC-06) 0.8 — akun default per Company (COMPANY_DEFAULT_ACCOUNT); FILE-04/05 belum dibangun ulang. |
| 2.18 | 10 Desember 2026 | §3.26: FSD 0.9 dan Workbook 0.8 diselaraskan dengan ERD 0.8 (akun default per Company). |
| 2.19 | 10 Desember 2026 | §3.27: perbaikan hasil audit peta pengetahuan (rujukan tanpa nomor versi di 19 file, DOC-21 1.6, DOC-12 0.7.1, DOC-22 0.3.3, DOC-06 0.8.1, DOC-09 0.9.1, DOC-10 0.8.1, versi patch 13 dokumen lain); §2 aturan rujukan antardokumen; §1 diselaraskan. |
| 2.20 | 10 Desember 2026 | §3.28: rujukan tanpa nomor versi di baris Sumber DOC-24 (0.1.1). |
| 2.21 | 11 Desember 2026 | §3.29: versi dan riwayat untuk perubahan isi 10 Des 2026 (DOC-09 0.10, DOC-10 0.9, DOC-18 0.4, DOC-22 0.4, DOC-24 0.2) dan penyelarasan penyetuju PO tingkat dua; §1.2 FILE-11–FILE-15 Kartu Alur dan `kartu-glosarium.js`. |
| 2.22 | 11 Desember 2026 | §3.30: TOOL-09 generator peta (`tools/knowledge-map/`), FILE-16 Peta-Pengetahuan-ERP.html, FILE-17 Peta-Koneksi-Repo.html. |
| 2.23 | 11 Desember 2026 | §3.31: OQ-FIN-34 ditutup (pengecualian DBO) dan persetujuan PO tiga tingkat SPV, Manager, Dirut Grup (CFG-PU10 baru, CFG-PU07 Ditahan); 18 dokumen naik versi; Kartu Alur P2P A diperbarui; §1 diselaraskan. |
| 2.24 | 11 Desember 2026 | §3.32: urutan bayar dan barang fleksibel tanpa DP (pembelian dan penjualan); 11 dokumen naik versi; Kartu Alur P2P A dan O2C A diperbarui; §1 diselaraskan. |
| 2.25 | 11 Desember 2026 | §3.33: ambang persetujuan PO ditetapkan (CFG-PU07 = Rp 50.000.000; Rp 5.000.000 tepat masuk Manager); 11 dokumen naik versi; OQ-WF-03 ditutup; §1 diselaraskan. |
| 2.26 | 11 Desember 2026 | §3.34: role GROUP_DIRECTOR (usulan), kolom PURCHASE_SUPERVISOR dan GROUP_DIRECTOR di matriks DOC-18, DOC-10, DOC-22; OQ-FIN-35 (pengakuan pendapatan) Ditahan; 8 dokumen naik versi; §1 diselaraskan. |
| 2.27 | 11 Desember 2026 | §3.35: temuan audit gaps (celah MD-) ditutup; DOC-19 0.4.4; alat peta mengecualikan seri MD-; §1 diselaraskan. |
| 2.28 | 11 Desember 2026 | §3.36: temuan audit offdoc (SCR-59, SCR-60) ditutup; DOC-09 0.12.3 dan DOC-24 0.3.3; §1 diselaraskan. |
| 2.29 | 11 Desember 2026 | §3.37: empat temuan audit alur ditutup (tiga baris tabel Kartu Alur dan satu panah Kartu Alur GFC); §1 diselaraskan. |
| 2.30 | 11 Desember 2026 | §3.38: temuan audit struck ditutup; seri Technical Side dikecualikan dari pemeriksaan; §1 diselaraskan. |
| 2.31 | 11 Desember 2026 | §3.39: temuan audit fileorphan ditutup; DOC/tes dan DOC/Kartu Alur GFC dihapus; enam file sah berdiri sendiri dikecualikan dari audit; §1 diselaraskan. |
| 2.32 | 11 Desember 2026 | §3.40: temuan audit entonly ditutup; 12 tabel ERD rincian dikecualikan lewat daftar putih; §1 diselaraskan. |
| 2.33 | 11 Desember 2026 | §3.41: temuan audit terms ditutup; 19 istilah glosarium dicatat sudah ditinjau; §1 diselaraskan. |
| 2.34 | 11 Desember 2026 | §3.42: temuan audit isolated ditinjau; Q-006 dan Q-007 di DOC-02 diperbarui (DOC-02 0.8.3); §1 diselaraskan. |
| 2.35 | 11 Desember 2026 | §3.43: sisa teks Ditahan CFG-PU07 di DOC-19 OQ-OPS-10 dibersihkan (DOC-19 0.4.5); daftar putih istilah diperbaiki; §1 diselaraskan. |
| 2.36 | 12 Desember 2026 | §3.44: Payment Entry dibuat Finance (OQ-FIN-08 sebagian terjawab); §1 diselaraskan. |
| 2.37 | 12 Desember 2026 | §3.45: semua pengeluaran diverifikasi Accounting; OQ-FIN-08 ditutup; §1 diselaraskan. |
| 2.38 | 12 Desember 2026 | §3.46: urutan langkah SOP-34 dibetulkan (DOC-11 0.9.2); §1 diselaraskan. |
| 2.39 | 12 Desember 2026 | §3.47: Gym ditetapkan sebagai BU tersendiri; §1 diselaraskan. |
| 2.40 | 13 Desember 2026 | §3.48: audit multi dan selfonly ditinjau; tiga sisa keputusan Payment Entry dibetulkan; §1 diselaraskan. |
| 2.41 | 13 Desember 2026 | §3.49: alat peta tidak lagi menghitung butir yang sudah tertutup sebagai pending (169 → 134); §1 diselaraskan. |
| 2.42 | 13 Desember 2026 | §3.50: diagram Kartu Alur P2P dan O2C memuat verifikasi Accounting (R-33.7); panah dan label empat kartu dirapikan. |
| 2.43 | 13 Desember 2026 | §3.51: audit alur beli sampai bayar (DOC-01, 05, 09, 11, 12, 24). |
| 2.44 | 13 Desember 2026 | §3.52: audit alur penjualan (DOC-05, 10, 11, 12, 18). |
| 2.45 | 13 Desember 2026 | §3.53: audit alur persediaan (opname). |
| 2.46 | 14 Desember 2026 | §3.54: checklist tutup buku (DOC-09, 10, 11, 12, 18). |
| 2.47 | 15 Desember 2026 | §3.55: hasil meeting Procurement (DOC-26 baru; DOC-18 0.8, DOC-05 0.7, DOC-21 1.7; dokumen turunan DOC-09/10/11/12/19/20/22/24 dan FILE-11 diselaraskan); §1 diselaraskan. |
| 2.48 | 15 Desember 2026 | §3.56: telaah folder Procurement Pak Yadi (DOC-26 1.1, OQ-PRC-11–20). |
| 2.49 | 16 Desember 2026 | §3.57: telaah gap wadah 1.2.1 (DOC-25 0.2; DOC-09/10/16/18/19/23/24/26 diselaraskan); DOC-25 dicatat di §1. |
| 2.50 | 16 Desember 2026 | §3.58: kategori pengeluaran non-PO dan pemisahan CFG-PU02/CFG-PU13 (DOC-25 0.3; 13 dokumen turunan dan Kartu P2P diselaraskan). |
| 2.51 | 16 Desember 2026 | §3.59: jawaban TA-02, TA-03, TA-09 (DOC-25 0.4, DOC-02 0.8.4, DOC-10 0.17). |
| 2.52 | 16 Desember 2026 | §3.60: jawaban TA-09b, TA-12, TA-10b (DOC-25 0.5, DOC-18 0.8.3, DOC-24 0.4.3, DOC-26 1.4). |
| 2.53 | 16 Desember 2026 | §3.61: role ACCOUNTING_MANAGER (TA-07b) dan voucher alokasi antar-PT (TA-08); workflow WFT-05/07/08 (11 dokumen, 2 kartu alur, glosarium). |
| 2.54 | 16 Desember 2026 | §3.62: audit menyeluruh; perbaikan teks usang di 20 dokumen; DOC-25 0.7 (hold/pertanyaan Data vs Keputusan, TA-14–TA-23). |
| 2.55 | 16 Desember 2026 | §3.63: tindak lanjut temuan audit (DOC-03, 04, 06, 22, 25, FILE-08). |
| 2.56 | 16 Desember 2026 | §3.64: DOC-25 0.9 (pertanyaan per divisi; pertanyaan akun menjadi Data/agenda workshop COA). |
| 2.57 | 16 Desember 2026 | §3.64: DOC-25 0.10 (keputusan dibagi lingkup go-live vs alur proses). |
| 2.58 | 16 Desember 2026 | §3.65: jawaban K1–K4 (lingkup go-live, amortisasi otomatis, pembuat voucher non-PO, penyetuju SPV → DBO). |
| 2.59 | 17 Desember 2026 | §3.66: audit arsitektur sebelum rilis ke tim developer (15 dokumen, README). |
| 2.60 | 17 Desember 2026 | §3.67: ERD-Viewer dan kedua `.drawio` dibangun ulang dari DOC-06 0.8.3 + DOC-20 0.3.3; FILE-04/05/07 diperbarui. |
| 2.61 | 17 Desember 2026 | §3.68: koreksi 64 pertentangan antar-dokumen (18 dokumen) sesuai keputusan yang sudah ada; FILE-04/05/07 dibangun ulang dari DOC-06 0.8.4 + DOC-20 0.3.4. |
| 2.62 | 17 Desember 2026 | §3.69: pertanyaan bisnis disaring dari 33 menjadi 8; role CFO dihapus; 11 topik yang sudah terjawab diseragamkan (15 dokumen, Kartu P2P dan Treasury, Mockup 0.8.1). |
| 2.63 | 17 Desember 2026 | §3.70: jawaban pengguna atas pertanyaan 1–30 (DOC-25 K5–K23); 21 dokumen, Kartu P2P dan R2R, ERD dan peta dibangun ulang. |
| 2.64 | 17 Desember 2026 | §3.71: K18, K19, K21, K22, K23 diputuskan mengikuti standar industri; 15 dokumen, Kartu O2C, ERD dan peta dibangun ulang. |
| 2.65 | 17 Desember 2026 | §3.72: fitur uang muka pelanggan ditunda, FR-SL-006 tetap P1 (DOC-25 K24); 5 dokumen dan Kartu O2C. |
| 2.66 | 17 Desember 2026 | §3.73: panduan review (FILE-18); DOC-25 0.14.1. |
| 2.67 | 17 Desember 2026 | §3.74: Kartu Alur P2P, Inventory, R2R, dan tooltip istilah disamakan dengan keputusan terbaru. |
| 2.68 | 18 Desember 2026 | §3.75: butir yang sudah diputuskan tetapi masih tertulis terbuka disamakan di DOC-02, 06, 17, 23, 25. |
| 2.69 | 18 Desember 2026 | §3.76: K25 Treasury Grup dipegang Finance HO, K26 pembatasan transaksi per project (CFG-P08); DOC-09, 10, 13, 25. |
| 2.70 | 18 Desember 2026 | §3.77: K27 cabang = sub-project; DOC-06, 09, 10, 12, 13, 17, 19, 23, 25. |
| 2.71 | 19 Desember 2026 | §3.78: K28 satu database per tenant (ADR-001 `miftah_branch`); DOC-06, 25. |
| 2.72 | 19 Desember 2026 | §3.79: penyelarasan K28 (satu database per tenant) di 18 dokumen. |
| 2.73 | 19 Desember 2026 | §3.80: K29 lingkup sampai go-live dan core produk; DOC-01, 12, 25. |
| 2.74 | 25 Desember 2026 | §3.81: User Side dibangun ulang dari sumber Markdown (TOOL-10), dua halaman diganti nama, salinan ke Alirgo. |
| 2.75 | 25 Desember 2026 | §3.82: K30 penjualan unit properti ikut go-live; SA-20 di DOC-20, draf SQL 00024, dan 14 dokumen DOC lain. |
| 2.76 | 25 Desember 2026 | §3.83: sisa KPR dihapus; DOC-11, 25. |
| 2.77 | 26 Desember 2026 | §3.84: K31 (diskon unit disetujui DBO), K32 (tiga tingkat di unit bisnis), K33 (penyetuju pembatalan unit), dan K34 (alasan wajib saat melebihi RAB); DOC-01, 03, 04, 05, 09, 10, 11, 12, 13, 18, 19, 20, 22, 23, 24, 25, 26. |
| 2.78 | 26 Desember 2026 | §3.85: K35 (Sales umum ditunda sampai setelah go-live); DOC-01, 02, 03, 04, 05, 09, 10, 11, 12, 17, 18, 19, 20, 22, 24, 25. |
| 2.79 | 26 Desember 2026 | §3.86: K36 (persetujuan proyek oleh DBO, harga terendah oleh Finance proyek, Rencana Harga setelah go-live); DOC-09, 10, 11, 20, 22, 25. |
| 2.80 | 27 Desember 2026 | §3.87: K37 (hak akses Finance proyek, bukti bayar dan mutasi bank) dan K38 (harga cicilan berbeda dari tunai, tanpa bunga); DOC-09, 10, 11, 20, 25. |
| 2.81 | 27 Desember 2026 | §3.88: K39 (perubahan harga setelah proyek disetujui lewat DBO); DOC-09, 11, 20, 25. |
| 2.82 | 27 Desember 2026 | §3.89: rancangan properti Miftah dari `main` digabung; Property Modul 01, 09, 10. |
| 2.83 | 27 Desember 2026 | §3.90: K40 (diskon yang diajukan DBO) dan K41 (harga di bawah HPP anggaran); DOC-25. |
| 2.84 | 27 Desember 2026 | §3.91: K42 (peran Accounting di Rencana Harga); DOC-25. |
| 2.85 | 28 Desember 2026 | §3.92: Kartu Alur Penjualan Unit Properti (FILE-19); Kartu O2C dan glosarium kartu disesuaikan. |
| 2.86 | 28 Desember 2026 | §3.93: K43 (stok gym tetap di GFC sampai ringkasan kasir siap); DOC-01, 03, 10, 18, 19, 25. |
| 2.87 | 28 Desember 2026 | §3.94: K44 (pembagian bahan bangunan ke unit); DOC-03, 04, 09, 10, 11, 18, 19, 20, 22, 25. |
| 2.88 | 28 Desember 2026 | §3.95: K45 (biaya membangun unit sebagai persediaan, usulan menunggu Accounting); DOC-09, 10, 18, 19, 20, 25. |
| 2.89 | 28 Desember 2026 | §3.96: K46 (posisi awal unit yang sedang dibangun); DOC-02, 03, 04, 09, 10, 11, 18, 19, 20, 25. |
| 2.90 | 28 Desember 2026 | §3.97: K47 (tempat menyimpan RAB); DOC-02, 03, 04, 09, 10, 11, 12, 18, 19, 20, 22, 25. |
| 2.91 | 28 Desember 2026 | §3.98: K48 (pajak saat membayar kontraktor); DOC-01, 02, 03, 04, 09, 10, 11, 12, 17, 18, 19, 20, 25. |
| 2.92 | 28 Desember 2026 | §3.99: K49 (saldo awal per faktur); DOC-02, 03, 04, 06, 09, 10, 11, 18, 19, 20, 25. |
| 2.93 | 28 Desember 2026 | §3.100: K50 (alur persetujuan); DOC-04, 06, 07, 09, 10, 11, 12, 17, 18, 20, 22, 24, 25. |
| 2.94 | 28 Desember 2026 | §3.101: K51 (stack Go); DOC-01, 06, 07, 09, 10, 11, 12, 17, 21, 25. |
| 2.95 | 28 Desember 2026 | §3.102: K52 (kriteria siap go-live); DOC-10, 25. |
| 2.96 | 28 Desember 2026 | §3.103: K53 (enam layar dan hak akses penjualan unit); DOC-04, 09, 10, 11, 12, 18, 22, 24, 25; daftar pertanyaan per pihak. |
| 2.97 | 28 Desember 2026 | §3.104: K54 (cerita, kasus uji, dan aturan pembayaran penjualan unit); DOC-03, 04, 09, 10, 11, 12, 18, 20, 21, 25; Property Modul 01, 02, 07, 08. |
| 2.98 | 28 Desember 2026 | §3.105: K55 (harga di bawah HPP anggaran disetujui Direktur Utama) dan penggabungan `main`; DOC-03, 09, 10, 11, 18, 20, 22, 24, 25; Property Modul 01, 09, 10. |
| 2.99 | 29 Desember 2026 | §3.106: K56 (sumber HPP anggaran saat go-live); DOC-03, 04, 09, 11, 20, 22, 24, 25; Property Modul 01, 02, 07, 08, 10; draf SQL 00024. |
| 2.100 | 29 Desember 2026 | §3.107: enam kartu alur disamakan dengan keputusan sampai K56; tiga kartu baru (P2P E, Inventory D, R2R D). |
| 2.101 | 29 Desember 2026 | §3.108: K57 (saldo awal tidak dimuat dua kali, TS-02); DOC-02, 03, 04, 06, 09, 11, 18, 20, 24, 25. |
| 2.102 | 29 Desember 2026 | §3.109: K58 (rekening koran yang tumpang tindih, TS-01); DOC-02, 03, 04, 06, 09, 10, 11, 25. |
| 2.103 | 29 Desember 2026 | §3.110: penataan folder; §1 letak file; §5 perintah TOOL-08; DOC-12, DOC-21, FILE-18. |
| 2.104 | 29 Desember 2026 | §3.111: K59–K61 (pencocokan beberapa baris bank, file master ganda, laporan yang dapat diekspor; TS-04, TS-03, TS-05) dan perbaikan FK riwayat induk; DOC-02, 03, 04, 06, 09, 11, 18, 25; draf SQL 0.6. |
| 2.105 | 29 Desember 2026 | §3.112: FILE-20 (halaman Alirgo ERP · Arsitektur Isykariman) diperbarui sampai K61 dan terdaftar; TOOL-11 baru. |
| 2.106 | 29 Desember 2026 | §3.113: K62 (persetujuan yang dapat diatur sendiri) dicatat sebagai **Usulan**; TA-37; DOC-24, DOC-25. |
| 2.107 | 29 Desember 2026 | §3.114: usulan desain Voucher Pengeluaran 0.3, dengan otorisasi level 2 dan penyesuaian K30, K45, K47, K48. Masih **Usulan**. |
| 2.108 | 29 Desember 2026 | §3.114: pengotorisasi level 2 Voucher Pengeluaran = Finance Controller (usulan desain 0.3.1). |
| 2.109 | 29 Desember 2026 | §3.115: lembar keputusan dokumen 16 §9 diisi (TS-01 sampai TS-06), `main` sampai `2263646` digabung, dan TOOL-09 tidak membaca halaman hasil bangunan; DOC-25. |
| 2.110 | 29 Desember 2026 | §3.116: K63 (faktur lama yang dicicil); TA-38; DOC-02, 03, 04, 09, 10, 11, 18, 20, 25. |
| 2.111 | 29 Desember 2026 | §3.117: K64 (kelebihan bayar pelanggan); TA-39; DOC-03, 04, 09, 10, 11, 18, 20, 25. |
| 2.112 | 29 Desember 2026 | §3.118: draf SQL 0.7 memuat saldo awal per faktur; DOC-06, 20, 25; dokumen 16. |
| 2.113 | 29 Desember 2026 | §3.119: draf SQL 0.8 lengkap sampai K64; DOC-06, 20, 25; dokumen 16. |
| 2.114 | 29 Desember 2026 | §3.120: lembar telaah draf SQL untuk Tech Lead; DOC-25. |
| 2.115 | 29 Desember 2026 | §3.121: K65 (saldo awal per 31 Maret, transaksi pertama 1 April); TA-29; DOC-09, 10, 11, 25. |
| 2.116 | 29 Desember 2026 | §3.122: K66 (SPK kontraktor setelah go-live); TA-40; DOC-03, 04, 10, 11, 18, 24, 25. |
| 2.117 | 29 Desember 2026 | §3.123: K67 (persetujuan kedua mulai Rp50 juta); TA-41; DOC-03, 04, 09, 10, 11, 22, 24, 25. |
| 2.118 | 29 Desember 2026 | §3.124: K68 (batas Rp4,8 miliar dan status PKP); TA-25, TA-42; DOC-06, 09, 10, 11, 12, 25; draf SQL 0.9. |
| 2.119 | 29 Desember 2026 | §3.125: K69 (selisih harga cicilan); TA-43; DOC-10, 25; Property Modul 01, 06, 07. |
| 2.120 | 29 Desember 2026 | §3.126: K70 (pengajuan harga terpusat setelah go-live); TA-44; DOC-25; Pasca Go-Live 08. |
| 2.121 | 29 Desember 2026 | §3.127: K71 (PPN saat uang pembeli unit diterima); TA-45; sebelas DOC, draf SQL, Property Modul. |
| 2.122 | 29 Desember 2026 | §3.128: K72 (layar anggaran RAB); FD-48 dan SCR-74; lima belas DOC, draf SQL, Property Modul. |
| 2.123 | 29 Desember 2026 | §3.129: K73 (layar alur persetujuan); FD-49 dan SCR-59; empat belas DOC lain, draf SQL, dan rencana kerja. |
| 2.124 | 30 Desember 2026 | §3.130: K74 (tabel Pengaturan Operasional); FR-MD-013 dan SOD-16; dua belas DOC lain, draf SQL, dan rencana kerja. |
| 2.125 | 30 Desember 2026 | §3.131: K75 (tarif pajak dan PPN pembelian); FR-MD-014 dan FR-PU-034; empat belas DOC lain, draf SQL, dan rencana kerja. |
| 2.126 | 30 Desember 2026 | §3.132: K76 (akses pengaturan per pengelola); FR-MD-013; dua belas DOC lain, draf SQL, dan rencana kerja. |
| 2.127 | 30 Desember 2026 | §3.133: K77 (role DBO terpisah dari Finance Manager); tujuh belas DOC lain, draf SQL, dan rencana kerja. |
| 2.128 | 30 Desember 2026 | §3.134: K78 (tutup tahun dan jurnal penutup, GAP-01 ditutup); dua belas DOC lain, draf SQL, dan rencana kerja. |
| 2.129 | 30 Desember 2026 | §3.135: K79 (laporan arus kas, BREQ-028 dirinci); tiga belas DOC lain, draf SQL, dan rencana kerja. |
| 2.130 | 30 Desember 2026 | §3.136: K80 (23 usulan dipakai sementara, angka sebagai pengaturan); delapan DOC, Daftar Pertanyaan, dan Property Modul. |
| 2.131 | 30 Desember 2026 | §3.137: K81 (utang kontraktor di saldo awal, akun 2156); enam DOC lain, Usulan Voucher Pengeluaran, dan Daftar Pertanyaan. |
| 2.132 | 31 Desember 2026 | §3.138: K82 (harga di bawah HPP anggaran ditolak sistem; K41 dan K55 dicabut); sembilan DOC lain, Property Modul, dan kartu alur. |
| 2.133 | 31 Desember 2026 | §3.139: K83 (unit tanpa HPP anggaran belum dapat dijual); tujuh DOC lain, Property Modul, dan kartu alur. |
| 2.134 | 31 Desember 2026 | §3.140: K84 (tambahan tabel dan aturan database sebelum desain dikunci); tiga belas DOC lain, draf SQL 0.19, dan lembar telaah. |
| 2.135 | 31 Desember 2026 | §3.141: dokumen 17 digabung dari `main`; TS-06 tetap per faktur (K49), menunggu Finance Controller. |
| 2.136 | 31 Desember 2026 | §3.142: K85 (belanja barang di atas batas PO yang sudah dibayar); enam belas DOC lain dan draf SQL 0.20. |
| 2.137 | 31 Desember 2026 | §3.143: K86 (ganti nama pembeli dan pindah unit); sepuluh DOC lain, Property Modul, dan draf SQL 0.21. |
| 2.138 | 31 Desember 2026 | §3.144: K87 (pengganti DBO); sebelas DOC lain, Property Modul 01, dan draf SQL 0.22. |
| 2.139 | 31 Desember 2026 | §3.145: K88 (pembeli menunggak sampai batal); sepuluh DOC lain, Property Modul, dan draf SQL 0.23. |
| 2.140 | 31 Desember 2026 | §3.146: K89 (titik impas dan harga terendah cicilan); sembilan DOC lain, Property Modul, dan draf SQL 0.24. |
| 2.141 | 31 Desember 2026 | §3.147: K90 (sepuluh perubahan kecil); sepuluh DOC lain, Property Modul, Usulan Voucher, dan draf SQL 0.25. |
| 2.142 | 31 Desember 2026 | §3.148: K91 (posisi sementara bagian C); sepuluh DOC lain, Property Modul, dan draf SQL 0.26. |
| 2.143 | 31 Desember 2026 | §3.149: K92 (data lapangan, bagian D); tujuh DOC lain, Usulan Voucher, dan Property Modul 07. |
| 2.144 | 31 Desember 2026 | §3.150: K93 (bagian E dan sepuluh pengaturan yang dijaga); dua belas DOC lain, Usulan Voucher, dan draf SQL 0.27. |
| 2.145 | 31 Desember 2026 | §3.151: K94 (tabel Voucher Pengeluaran dan Jenis Biaya); sembilan DOC lain, Usulan Voucher, dan draf SQL 0.28. |
| 2.146 | 31 Desember 2026 | §3.152: K95 (koreksi dokumen utama dan denda telat mengembalikan uang pembeli); sepuluh DOC lain, daftar pengaturan, dan Daftar Pertanyaan. |
| 2.147 | 31 Desember 2026 | §3.153: K96 (layar Voucher Pengeluaran dan Jenis Biaya); empat belas DOC lain, Usulan Voucher, dan draf SQL 0.29. |
| 2.148 | 31 Desember 2026 | §3.154: K97 (memuat unit dan pembeli berjalan); tiga belas DOC lain, Property Modul, dan draf SQL 0.30. |
| 2.149 | 31 Desember 2026 | §3.155: K98 (tim proyek memutuskan 69 usulan); tujuh belas DOC lain, draf SQL 0.31, dan dokumen 16 serta 17. |
| 2.150 | 31 Desember 2026 | §3.156: nama PT asli diganti nama dummy di semua dokumen. |
| 2.151 | 31 Desember 2026 | §3.157: teks lama di empat belas DOC, Usulan Voucher, Property Modul, dan kartu alur disamakan dengan DOC-25; tanpa keputusan baru. |
