# Document Register dan Riwayat Versi

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Aktif. Diperbarui setiap kali dokumen atau file proyek berubah |
| Versi | 2.73 |
| Tanggal | 19 Desember 2026 |
| Pemilik | System Analyst / Functional Consultant |

> Register ini adalah **sumber tunggal** untuk mengetahui versi terkini setiap dokumen dan file proyek, apa yang berubah di setiap versi, dan di mana versi lama disimpan. Rincian perubahan per dokumen tetap ada di bagian "Riwayat perubahan" masing-masing dokumen.

---

## 1. Daftar dokumen dan file (versi terkini)

### 1.1 Dokumen

| ID | File | Judul | Versi | Tanggal | Status | Pembaca utama |
|---|---|---|---|---|---|---|
| DOC-00 | `README.md` | Panduan folder: mulai dari sini, file mana untuk kebutuhan apa | — | 12 Des 2026 | Aktif | Semua |
| DOC-01 | `Kebutuhan-Bisnis_DOC-01.md` | Business Requirements Document (BRD) — Akuntansi + Operasional (§6.2 usulan BREQ-026–033) | 0.8.20 | 19 Des 2026 | Draft | Sponsor, Finance, Product Owner |
| DOC-02 | `Kebutuhan-Sistem-Accounting_DOC-02.md` | Spesifikasi Kebutuhan Sistem (SRS, FRD induk; indeks FR operasional §6.8) | 0.8.10 | 19 Des 2026 | Draft | Product Owner, System Analyst, Engineering |
| DOC-03 | `User-Story-dan-Kriteria-Uji_DOC-03.md` | User Stories dan Acceptance Criteria (termasuk US-MD/SL/PU/ST/IN) | 0.12.5 | 19 Des 2026 | Draft | Product Owner, QA, Engineering |
| DOC-04 | `Matriks-Keterlacakan_DOC-04.md` | Requirement Traceability Matrix (RTM) | 0.8.10 | 19 Des 2026 | Draft | QA, System Analyst |
| DOC-05 | `Alur-Proses-Lama-dan-Baru_DOC-05.md` | Process Flow As-Is / To-Be (termasuk §6C modul operasional, §2.6 As-Is Finance) | 0.7.5 | 17 Des 2026 | Draft (As-Is Finance sebagian, belum divalidasi) | Finance, Product Owner |
| DOC-06 | `Model-Data-Accounting_DOC-06.md` | ERD dan Model Data Logis — Accounting | 0.9.1 | 19 Des 2026 | Draft. Versi draw.io: FILE-04 (dibangun ulang 17 Des 2026, §3.70) | Architecture, Engineering |
| DOC-07 | `Diagram-Sistem-Lengkap_DOC-07.md` | Diagram Sistem — Versi Detail | 0.6.4 | 19 Des 2026 | Draft | Engineering, System Analyst |
| DOC-08 | `Diagram-Sistem-Ringkas_DOC-08.md` | Diagram Sistem — Versi Ringkas (UML) | 0.6.1 | 19 Des 2026 | Draft | Semua pembaca |
| DOC-09 | `Spesifikasi-Fungsional_DOC-09.md` | Functional Specification (FSD) / Solution Design (termasuk FD-34–FD-41, SCR-40–SCR-58) | 0.21.2 | 19 Des 2026 | Draft | Product Owner, Finance, Engineering |
| DOC-10 | `Buku-Kerja-Konfigurasi_DOC-10.md` | Configuration Workbook / Setup Guide (termasuk §2.R CFG-SL/PU/ST) | 0.21.2 | 19 Des 2026 | Draft | Tim implementasi, Finance Admin |
| DOC-11 | `SOP-dan-Panduan-Pengguna_DOC-11.md` | SOP / User Manual (termasuk SOP-27–SOP-37; SOP-34–37 draft) | 0.12.1 | 17 Des 2026 | Draft | Pengguna Finance, Sales, Purchasing, Gudang |
| DOC-12 | `Panduan-Engineering_DOC-12.md` | Engineering Handover Guide (pintu masuk developer; §11 butir Perlu konfirmasi/Ditahan) | 0.10.5 | 19 Des 2026 | Draft, siap dibaca developer dengan catatan §11 | Tim Fullstack Engineering |
| DOC-13 | `Struktur-Organisasi_DOC-13.md` | Catatan Teknis Struktur Organisasi Berjenjang (D-ORG-01–19) | 1.7.2 | 19 Des 2026 | **Disetujui**, diterapkan ke baseline | Product Owner, Finance, Engineering |
| DOC-14 | `Daftar-Versi-Dokumen_DOC-14.md` | Document Register dan Riwayat Versi (dokumen ini) | 2.73 | 19 Des 2026 | Aktif | Semua |
| DOC-15 | `Analisis-Dashboard-Grup_DOC-15.md` | Analisis Kesenjangan dan Spesifikasi Dashboard Konsol Grup | 1.2.3 | 19 Des 2026 | **Disetujui**, diterapkan ke baseline | Product Owner, Finance, Engineering |
| DOC-16 | `Penyelarasan-Mockup_DOC-16.md` | Penyelarasan Mockup ISYKARIMAN GROUP dengan Rancangan (COA tunggal lengkap §4.2) | 1.4.4 | 17 Des 2026 | Diterapkan ke baseline. OQ-IKG tertutup | Product Owner, Finance, Engineering |
| DOC-17 | `Blueprint-dan-Tech-Stack_DOC-17.md` | Solution Blueprint dan Tech Stack (TRD utama) | 0.5.4 | 19 Des 2026 | Draft. T1–T7 ditetapkan sebagai baseline (dapat ditinjau TSE) | Technical Solution Engineer, Tech Lead |
| DOC-18 | `Kebutuhan-Modul-Operasional_DOC-18.md` | Spesifikasi Kebutuhan Modul Operasional: Sales, Purchase, Gudang/Stok, Inventory (82 FR, termasuk SPK, Voucher Pengeluaran, dan pengeluaran non-PO) | 0.9.2 | 17 Des 2026 | Draft, keputusan ditetapkan | Product Owner, Sales, Purchasing, Gudang, Finance, Engineering |
| DOC-19 | `Katalog-Master-Data_DOC-19.md` | Katalog Master Data (51 master, padanan ERPNext/Odoo, D-OPS-01–10) | 0.5.10 | 18 Des 2026 | Draft, keputusan ditetapkan | Product Owner, Data Owner, Finance, Engineering |
| DOC-20 | `Model-Data-Operasional_DOC-20.md` | ERD dan Model Data Logis — Modul Operasional (SA-12–SA-19, 72 entitas; §4.6A entitas usulan procurement) | 0.3.8 | 19 Des 2026 | Draft, baseline model logis. Versi draw.io: FILE-07 | Architecture, Engineering |
| DOC-21 | `Glosarium_DOC-21.md` | Glosarium kode ID (±80 awalan), peta dokumen BRD/FRD/TRD, konvensi nama file | 1.9.3 | 19 Des 2026 | Aktif | Semua |
| DOC-22 | `Peta-Menu-dan-Hak-Akses_DOC-22.md` | Peta menu, fitur per menu, kaitan antar modul, alur integrasi, matriks hak akses (acuan Odoo/ERPNext/Accurate) | 0.9.2 | 19 Des 2026 | Draft; usulan ditetapkan, F-08–F-10 terbuka | Product Owner, UI/UX, Finance, Engineering, QA |
| DOC-23 | `Review-Proses-Finance_DOC-23.md` | Finance & Accounting Business Process Review: As-Is Finance, masalah, kesenjangan terhadap baseline, usulan BREQ-026–033, OQ-FIN-01–34 | 0.8.3 | 18 Des 2026 | Draft discovery, **belum disetujui** | Finance, Accounting, Product Owner, Management |
| DOC-24 | `Usulan-Modul-Workflow_DOC-24.md` | Rancangan Modul Workflow berpola Frappe Workflow: celah rancangan persetujuan saat ini, keputusan usulan D-WF, FR-WF, template WFT-01–08, model data WORKFLOW_*, OQ-WF-01–11 | 0.7.1 | 19 Des 2026 | Draft; **modul dipilih 17 Des 2026**, rancangan rinci masih ditinjau | Product Owner, Finance, Engineering |
| DOC-25 | `Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md` | Register telaah AL-20..35, inventaris wadah 7 objek data, keputusan gap wadah, hold, dan pertanyaan ke atasan (subtugas 1.2.1) | 0.18 | 19 Des 2026 | Siap review | System Analyst, Finance |
| DOC-26 | `Notulen-Procurement-15-Des-2026_DOC-26.md` | Notulen Meeting Procurement 15 Des 2026: alur material dan SPK, matriks persetujuan, Voucher Pengeluaran, OQ-PRC-01–20 | 1.8 | 17 Des 2026 | Final notulen; butir Perlu konfirmasi/Hold belum mengikat | Procurement, Finance, Product Owner, System Analyst |
| — | `UAT-Test-Scripts.md` | UAT Test Scripts | — | — | **Ditunda** atas permintaan, belum dibuat | QA, Finance |

### 1.2 File presentasi, mockup, dan alat

| ID | File | Isi | Versi | Tanggal | Catatan |
|---|---|---|---|---|---|
| FILE-01 | `Client-Presentation-Accounting.html` | Deck presentasi untuk PIC Finance calon klien (21 slide) | 0.2 | 1 Des 2026 | **USANG** (ditandai 9 Des 2026, banner merah di slide sampul). Masih memuat Sub BU/BDO; belum memuat COA tunggal, jurnal antar-PT, modul operasional, multi-bahasa, DBO sebagai role. Jangan dipakai sebagai acuan build; pakai DOC-12 dan FILE-06 |
| FILE-02 | `Mockup-Organisasi-dan-Accounting.html` | Mockup interaktif ISYKARIMAN GROUP: dashboard konsol, COA tunggal, alur AR/AP, jurnal manual dan antar-PT, pengaturan (data simulasi) | 0.8.1 | 17 Des 2026 | Versi tercantum di banner dan `<meta name="version">` |
| FILE-03 | `System-Diagrams.html` | Viewer seluruh diagram, tabel kode ACC-VAL dan SoD | — | **Dihapus 8 Des 2026** atas permintaan pengguna | Diagram dibaca langsung di DOC-07/DOC-08. Salinan terakhir di `archive/2026-12-07_sebelum-rename-doc-prefix/`. TOOL-01/TOOL-02 tidak dipakai lagi; menjalankannya akan membuat file ini kembali |
| FILE-04 | `ERD-Accounting.drawio` | ERD Accounting untuk draw.io / diagrams.net: 13 halaman, satu per area data | *generated* | 17 Des 2026 (ERD 0.8.5) | **Jangan diedit manual** (perubahan akan tertimpa). Bangun ulang dengan TOOL-08 (`tools/build_erd_drawio.py`) |
| FILE-07 | `ERD-Operasional.drawio` | ERD modul operasional untuk draw.io: 10 halaman (SA-12–SA-19, tingkat tinggi, §4.6A usulan procurement) | *generated* | 17 Des 2026 (DOC-20 0.3.7) | **Jangan diedit manual.** TOOL-08: `python3 -I tools/build_erd_drawio.py Model-Data-Operasional_DOC-20.md ERD-Operasional.drawio <timestamp>` |
| TOOL-01 | `tools/Build-DiagramViewer.ps1` | Script pembangun viewer | 0.5 | 7 Des 2026 | Sumber ditambah DOC-18 dan DOC-20 |
| FILE-05 | `ERD-Viewer.html` | Viewer ERD interaktif di browser, tanpa internet: Accounting 0.8.5 + Operasional 0.3.7, 23 area, 151 entitas (150 tabel + TENANT_SCHEMA konseptual), 455 relasi, pencarian tabel/kolom, panel kolom dan relasi | *generated* | 17 Des 2026 | **Jangan diedit manual.** Bangun ulang dengan TOOL-08 (`tools/build_erd_viewer.py`). Cara utama membaca ERD |
| FILE-06 | `Peta-Arsitektur-dan-ERD-Accounting.html` | Presentasi sistem format standar tim: perubahan sejak 7 Des (DOC-22, multi-bahasa, DBO, DOC-23) dan riwayat 6→7 Des, flowchart alur dan persetujuan (6 alur + tabel siapa menyetujui apa, termasuk Payment Entry dan pengajuan DBO), papan ERD Akuntansi 0.7 + Operasional 0.2.1 (143 tabel, 569 FK, 0 FK tanpa tujuan), katalog, temuan, butir Perlu konfirmasi/Ditahan | *generated* + teks manual | 9 Des 2026 | Data tabel diperbarui dari ERD 0.7/0.2.1; teks bagian 00, 01-G, dan 04 diperbarui manual karena TOOL-06 tidak ada di repositori. Versi sebelumnya `20261207-…` ada di riwayat Git |
| TOOL-06 | `tools/Build-PetaArsitektur.ps1` + `tools/peta-arsitektur.template.html` | Script dan template pembangun FILE-06; template mengikuti dokumen acuan tim (Peta Arsitektur GFC, 3 Des 2026) | 0.2 | 7 Des 2026 | Membaca DOC-06 + DOC-20; FK berperan diselesaikan dari keterangan kolom. Script disimpan UTF-8 dengan BOM |
| TOOL-04 | `tools/Build-ErdViewer.ps1` + `tools/erd-viewer.template.html` | Script dan template pembangun ERD-Viewer.html | 0.2 | 7 Des 2026 | Membaca DOC-06 + DOC-20 |
| FILE-09 | `Review-Proses-Finance-8-Des-2026.html` | Versi bergambar DOC-23: swimlane Cash In, Cash Out, perubahan lahan, penerimaan Gym; siklus bayar harian; matriks kesenjangan dengan filter dan pop-up rincian; tanpa internet | 0.4 | 9 Des 2026 | Ditulis tangan dari DOC-23. Bila berbeda, DOC-23 yang berlaku |
| FILE-10 | `Daftar-Pertanyaan-Finance-8-Des-2026.html` | Lembar kerja meeting lanjutan Finance & Accounting: 32 pertanyaan (DOC-23 §7) di bagian A–E per prioritas, jawaban bisa diisi, disalin, dicetak; tanpa internet | 0.4 | 9 Des 2026 | Jawaban tersimpan di browser pengguna saja; hasil dicatat ke DOC-23 |
| FILE-11 | `Kartu-Alur-P2P-MR-to-Accounting.html` | Kartu alur Procure to Pay (3 kartu): A pengadaan dari Purchase Request (disetujui PM), PO (SPV, Kepala Procurement ≥ CFG-PU10), pengiriman vendor, Material On-Site, PI dengan COA dadakan, Voucher Pengeluaran, PE, bank, tutup buku; B belanja langsung / pengeluaran non-PO (barang ≤ CFG-PU02, jenis biaya tanpa batas) dengan Voucher Pengeluaran; C retur pembelian dan debit note; D perbandingan alur procurement lama vs baru (meeting 15 Des 2026) | — | 17 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. Dirujuk DOC-10 (CFG-PU10–PU12) dan DOC-18 §5.3. |
| FILE-12 | `Kartu-Alur-O2C-Penjualan.html` | Kartu alur Order to Cash (3 kartu): A penjualan resmi Quotation, SO, DN, SI, PE, bank; B penjualan kounter dan uang muka pelanggan (2120, usulan DOC-23); C retur penjualan dan credit note | — | 17 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-13 | `Kartu-Alur-Inventory-Persediaan.html` | Kartu alur persediaan (3 kartu): A pemakaian barang, penerimaan lain, pesan ulang otomatis; B transfer stok antar-project (1190) dan antar-PT berpasangan (P1); C stock opname, saldo awal (3900), repost valuasi mundur | — | 17 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-14 | `Kartu-Alur-R2R-Accounting.html` | Kartu alur Record to Report (3 kartu): A jurnal manual, approval FD-09, reversal; B jurnal antar-PT berpasangan (1130/2140) dan alokasi biaya bersama; C tutup periode bulanan dan reopen (FD-14) | — | 17 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| FILE-15 | `Kartu-Alur-Treasury-Kas-Bank.html` | Kartu alur treasury (2 kartu): A rekonsiliasi bank terpusat; B pemindahan dana antar-project di rekening bersama (1190) dan rekonsiliasi penerimaan unit/gym (discovery DOC-23) | — | 17 Des 2026 | Ditulis tangan, tidak diberi nomor versi. Acuan dokumen tertulis di kepala tiap kartu. Memakai `kartu-glosarium.js`. |
| — | `kartu-glosarium.js` | Skrip bersama FILE-11–FILE-15: kamus kode rujukan (arti dan lokasi dokumen) untuk tooltip, serta pembagian kode umum lintas kartu dan kode khusus satu kartu | — | 10 Des 2026 | Tidak diberi versi. Arti dan lokasi kode ditulis manual di dalam skrip. |
| FILE-16 | `Peta-Pengetahuan-ERP.html` | Peta pengetahuan interaktif: konsep besar → seri kode → butir, definisi dan relasi antar-butir, istilah, entitas ERD, role, permission, akun; Kartu Alur sebagai swimlane; cek dukungan dokumen per langkah alur (12 jenis: kebutuhan, layar, aturan, validasi, data, akses, kontrol, konfigurasi, akun, uji, panduan, terbuka); audit otomatis | *generated* | 17 Des 2026 | **Jangan diedit manual.** TOOL-09. Satu file, data tertanam; buka langsung di browser tanpa server dan tanpa internet. |
| FILE-17 | `Peta-Koneksi-Repo.html` | Peta koneksi antar-file repo: siapa merujuk siapa, versi dan status tiap file dari register ini | *generated* | 17 Des 2026 | **Jangan diedit manual.** TOOL-09. |
| FILE-18 | `Panduan-Review.md` | Panduan review: pembagian dua repo, padanan file lama dan baru, urutan review, dan cara memasukkan hasilnya | 1.0 | 17 Des 2026 | Aktif, alur review berstatus usulan |
| FILE-08 | `Mockup-Menu.html` | Mockup interaktif menu dan layar sesuai DOC-22: 10 menu, 58 layar, 66 item menu; simulasi "lihat sebagai role" (22 role; data role diperbarui manual 16 Des 2026, §3.63) dengan menu tersaring permission; bahasa EN/ID; tingkat akses per layar; matriks role × menu; panel spesifikasi (fitur DOC-22, permission FSD §4.1) | *generated* | 8 Des 2026 | **Jangan diedit manual.** TOOL-07. Data simulasi; bukan desain visual final. Buka langsung di browser tanpa internet; status bisa dibagikan lewat URL, mis. `#lang=id&role=STOCK_USER&scr=SCR-53` |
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

Keputusan pengguna setelah discovery Finance: (1) **DBO adalah role**, struktur mengikuti DOC (D-ORG-19); (2) PT legal Gym = **PT Sinergi Pratama (GYM)**. Butir pembuat Payment Entry dan verifikasi Accounting sebelum bayar (FIN-G-01/02) **masih didiskusikan**; pertanyaannya disusun di FILE-10.

| Dokumen / file | Versi | Perubahan |
|---|---|---|
| Catatan Teknis (DOC-13) | 1.4 → 1.5 | D-ORG-19 DBO adalah role. |
| FSD | 0.8 → 0.8.1 | Catatan DBO di §3.1 (pemetaan usulan `BU_HEAD`/`PROJECT_FINANCE`). |
| BRD / Process Flow / Workbook / DOC-18 / DOC-19 | 0.8.1 / 0.6.1 / 0.7.1 / 0.3.1 / 0.3.2 | A-OPS-02: PT legal Gym = PT Sinergi Pratama (GYM); PT A1 tetap nama contoh di mockup dan contoh dokumen. BRD juga DBO = role. |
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

Folder `User Side (Versi Awam)` adalah olahan DOC agar mudah dipahami, berpatokan pada DOC dan catatan Finance terbaru (DOC-23). Semua PDF dibangun ulang mengikuti Register v2.11: DBO sebagai role (pengaju dan penyetuju; persetujuan atas pengajuan sendiri ditahan), PT Gym = PT Sinergi Pratama (GYM), COA per PT ditahan, pelaku Payment Entry masih didiskusikan. PDF baru `05 Finance dan Accounting/Proses Finance dan Accounting - Hasil Diskusi 8 Desember 2026.pdf`. `Apa yang Berubah di Rancangan 1-8 Desember 2026.pdf` diganti nama menjadi `... 1-9 Desember 2026.pdf`. Butir yang tidak ada di DOC tetap ditandai "Hanya di User Side".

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

Keputusan pengguna: Gym adalah BU tersendiri karena ke depan akan ada project lain yang tetap di bawah BU Gym. PT legalnya PT Sinergi Pratama (GYM). Nama project belum ditentukan. Struktur contoh di DOC-10, DOC-16, dan mockup ("BU 1 → Project A1 (GYM)") **tidak** diubah; itu data ilustrasi.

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
   python3 -I tools/build_erd_drawio.py Model-Data-Accounting_DOC-06.md ERD-Accounting.drawio <YYYY-MM-DDThh:mm:ss>
   python3 -I tools/build_erd_drawio.py Model-Data-Operasional_DOC-20.md ERD-Operasional.drawio <YYYY-MM-DDThh:mm:ss>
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
| 2.9 | 8 Desember 2026 | §3.18: D-ORG-19 DBO = role; PT Gym = PT Sinergi Pratama (GYM); DOC-23 0.2; FILE-10 baru; versi patch BRD, Process Flow, FSD, Workbook, DOC-18, DOC-19. |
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
