# Glosarium Kode ID dan Peta Dokumen (BRD · FRD · TRD)

## ERP ISYKARIMAN GROUP — Akuntansi + Modul Operasional

| Atribut | Nilai |
|---|---|
| Status | Aktif. Diperbarui bila ada awalan ID atau dokumen baru |
| Versi | 1.9.1 |
| Tanggal | 17 Desember 2026 |
| ID dokumen | DOC-21 |
| Pemilik | System Analyst |
| Pembaca | Semua: sponsor, Finance, Product Owner, QA, Technical Solution Engineer, developer |
| Sumber | Inventarisasi otomatis semua kode di dokumen aktif per 7 Des 2026 (±80 awalan), konvensi ID di FSD §1.3, ERD Accounting §4–§5, ERD Operasional §1, `DOC-14_REG_Document-Register.md` |

> Dokumen ini menjawab dua pertanyaan: **(1) dokumen mana yang termasuk BRD, FRD, dan TRD**, dan **(2) arti setiap kode ID** (FD, SCR, OPS-VAL, DOC, MT, SA, dan lainnya), di mana kode itu didefinisikan, serta cara membacanya. Versi terkini setiap dokumen ada di [DOC-14_REG_Document-Register.md](DOC-14_REG_Document-Register.md).

---

## 1. Peta dokumen: BRD, FRD, TRD

### 1.1 Ringkas

| Kelompok | Pertanyaan yang dijawab | Pembaca utama | Dokumen inti |
|---|---|---|---|
| **BRD** — Business Requirements | *Mengapa* sistem dibangun dan *apa* hasil bisnisnya | Sponsor, manajemen, Finance | DOC-01 |
| **FRD** — Functional Requirements | *Apa* yang harus dilakukan sistem dan *bagaimana* pengguna memakainya | Product Owner, Finance, QA, analis | DOC-02, DOC-18, DOC-19, DOC-09, DOC-03, DOC-04 |
| **TRD** — Technical Requirements / Design | *Bagaimana* sistem dibangun: arsitektur, data, teknologi | Technical Solution Engineer, developer | DOC-17, DOC-06, DOC-20, DOC-12 |
| Pendukung | Keputusan, proses, konfigurasi, prosedur, pengelolaan dokumen | Sesuai dokumen | lihat §1.2 |

### 1.2 Rincian per dokumen

| ID | File | Kelompok | Peran | Kode ID utama yang didefinisikan di sini |
|---|---|---|---|---|
| DOC-01 | [DOC-01_BRD_Business-Requirements.md](../01-kebutuhan-bisnis/DOC-01_BRD_Business-Requirements.md) | **BRD** | Tujuan, ruang lingkup, stakeholder, kebutuhan bisnis, keputusan bisnis, risiko | BREQ, TB-OPS (diringkas), R-BRD-OPS |
| DOC-02 | [DOC-02_SRS_Accounting-System-Requirements.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-02_SRS_Accounting-System-Requirements.md) | **FRD** (induk) | Spesifikasi kebutuhan sistem (SRS): FR akuntansi + indeks FR operasional (§6.8), aturan bisnis, NFR, istilah | FR, BR, NFR, Q, A |
| DOC-18 | [DOC-18_SRS-OPS_Operations-Modules-Requirements.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) | **FRD** | Rincian kebutuhan modul Sales, Purchase, Gudang/Stok, Inventory | FR-MD/SL/PU/ST/IN, BR-OPS, OPS-VAL-015–047, OPS-SOD, NFR-OPS, RPT-OPS, TB-OPS, A-OPS, R-OPS |
| DOC-19 | [DOC-19_MDC_Master-Data-Catalog.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/01-erd-database/DOC-19_MDC_Master-Data-Catalog.md) | **FRD** | Katalog master data, padanan ERPNext/Odoo, keputusan modul operasional | MD, D-OPS, OPS-VAL-001–014, OQ-OPS, CFG-SL/PU/ST (definisi awal) |
| DOC-09 | [DOC-09_FSD_Functional-Specification.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-09_FSD_Functional-Specification.md) | **FRD** (desain fungsional) | Role, permission, menu, layar, desain fungsional, pesan validasi | FD, SCR, R-xx.y, FDD, DP, SOD, ACC-VAL, ACC-WARN, CL, GAP, AS |
| DOC-24 | [DOC-24_WFL_Workflow-Module-Design.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/03-arsitektur-teknis/DOC-24_WFL_Workflow-Module-Design.md) | **FRD** (desain fungsional; draft usulan) | Rancangan modul workflow lintas modul berpola Frappe Workflow: state, transisi, syarat, scope penyetuju, Approval Inbox, template persetujuan per dokumen | TB-WF, FR-WF, BR-WF, NFR-WF, WFT, WF-VAL, WF-GAP, D-WF, A-WF, R-WF, OQ-WF, DR-WF, CFG-WF (usulan) |
| DOC-03 | [DOC-03_US_User-Stories-Acceptance-Criteria.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-03_US_User-Stories-Acceptance-Criteria.md) | **FRD** | User story dan kriteria penerimaan (Given/When/Then) | US, AC, US-/AC-MD/SL/PU/ST/IN, AC-X |
| DOC-04 | [DOC-04_RTM_Requirement-Traceability-Matrix.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-04_RTM_Requirement-Traceability-Matrix.md) | **FRD** (penelusuran) | BIZ → BREQ → FR → US/AC → entitas → FD/SCR → verifikasi | BIZ |
| DOC-15 | [DOC-15_DASH_Dashboard-Gap-Analysis.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-15_DASH_Dashboard-Gap-Analysis.md) | **FRD** (spesifikasi layar) | Spesifikasi dashboard konsolidasi grup (SCR-35) | G (koreksi dashboard), OQ-DASH |
| DOC-22 | [DOC-22_MAP_Menu-Features-Integration-Access.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-22_MAP_Menu-Features-Integration-Access.md) | **FRD** (menu dan hak akses) | Peta menu, fitur per menu, kaitan antar modul, alur integrasi, matriks role × permission | F (temuan), AS-22-nn (asumsi), G-1–G-3 (penanda celah, §3.9) |
| DOC-08 | [DOC-08_DIAG_System-Diagrams-Simple.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/02-diagram/DOC-08_DIAG_System-Diagrams-Simple.md) | **FRD** (pendukung) | Diagram UML ringkas untuk semua pembaca | — (penomoran bab 1.1, 2.7, …) |
| DOC-17 | [DOC-17_TRD_Solution-Blueprint-Tech-Stack.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/03-arsitektur-teknis/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md) | **TRD** (utama) | Arsitektur, tech stack, deployment, dev environment, tahapan | T1–T7 |
| DOC-06 | [DOC-06_ERD_Accounting-Data-Model.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/01-erd-database/DOC-06_ERD_Accounting-Data-Model.md) | **TRD** | Model data akuntansi (SA-0–SA-11) | SA, MT, MC, RP, VN, DR, D (keputusan desain), QD, AD |
| DOC-20 | [DOC-20_ERD-OPS_Operations-Data-Model.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/01-erd-database/DOC-20_ERD-OPS_Operations-Data-Model.md) | **TRD** | Model data operasional (SA-12–SA-19) | OC, DR-OPS, D-OPS-DM, QD-OPS |
| DOC-12 | [DOC-12_EHG_Engineering-Handover-Guide.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/03-arsitektur-teknis/DOC-12_EHG_Engineering-Handover-Guide.md) | **TRD** (pintu masuk developer) | Aturan emas, peta modul, alur kritis, urutan build, tes minimum | M0–M17, aturan emas 1–22 (nomor urut, bukan kode) |
| DOC-07 | [DOC-07_DIAG_System-Diagrams.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/02-diagram/DOC-07_DIAG_System-Diagrams.md) | **TRD** (pendukung; sebagian fungsional) | Use case, swimlane, sequence, komponen, deployment | UC, UCD, SWL, SD, CMP, DEP, CTX, DFD |
| DOC-13 | [DOC-13_ORG_Org-Hierarchy-Technical-Notes.md](../01-kebutuhan-bisnis/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) | Keputusan (BRD + TRD) | Keputusan struktur organisasi, PT, rekening bersama, antar-PT | D-ORG, A-ORG, OQ-ORG, R-BANK |
| DOC-16 | [DOC-16_MOCK_Mockup-Isykariman-Alignment.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/05-mockup/DOC-16_MOCK_Mockup-Isykariman-Alignment.md) | Keputusan (BRD + FRD) | Penyelarasan mockup stakeholder, struktur ISYKARIMAN, COA tunggal | K (koreksi), OQ-IKG |
| DOC-05 | [DOC-05_PF_Process-Flow-As-Is-To-Be.md](../02-alur-proses/DOC-05_PF_Process-Flow-As-Is-To-Be.md) | Pendukung BRD | Alur proses As-Is / To-Be | — |
| DOC-23 | [DOC-23_FBR_Finance-Business-Process-Review.md](../03-hasil-meeting/DOC-23_FBR_Finance-Business-Process-Review.md) | Pendukung BRD (discovery) | Hasil discovery Finance & Accounting: As-Is, masalah, kesenjangan terhadap baseline, usulan BREQ-026–033 | FIN-AS, FIN-P, FIN-G, OQ-FIN |
| DOC-25 | [DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md](../03-hasil-meeting/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) | Pendukung (register telaah subtugas 1.2.1) | Telaah AL-20..35 terhadap baseline, inventaris wadah 7 objek data, keputusan gap wadah, hold, pertanyaan ke atasan | A1–B9, HD-nn, TA-nn (lokal) |
| DOC-26 | [DOC-26_MOM_Meeting-Procurement-20261215.md](../03-hasil-meeting/DOC-26_MOM_Meeting-Procurement-20261215.md) | Pendukung BRD (notulen discovery) | Notulen meeting Procurement 15 Des 2026: alur material dan SPK, matriks persetujuan, Voucher Pengeluaran | M-, S-, X-, T- (penomoran lokal), OQ-PRC |
| DOC-10 | [DOC-10_CFG_Configuration-Workbook.md](../04-aturan-konfigurasi/DOC-10_CFG_Configuration-Workbook.md) | Implementasi | Parameter konfigurasi, template impor, langkah setup, go-live | CFG |
| DOC-11 | [DOC-11_SOP_User-Manual.md](DOC-11_SOP_User-Manual.md) | Operasional pengguna | Prosedur kerja pengguna | SOP |
| DOC-14 | [DOC-14_REG_Document-Register.md](DOC-14_REG_Document-Register.md) | Pengelolaan | Versi, riwayat, arsip semua dokumen dan file | DOC, FILE, TOOL, REF |
| DOC-21 | `DOC-21_GLOS_Glossary-ID-dan-Peta-Dokumen.md` (dokumen ini) | Pengelolaan | Glosarium kode dan peta dokumen | — |
| DOC-00 | [README.md](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/README.md) | Pengelolaan | Pintu masuk folder | — |

**Urutan baca yang disarankan:**
- Untuk bisnis: DOC-01 → DOC-05 → DOC-16.
- Untuk fungsional: DOC-02 → DOC-18/DOC-19 → DOC-09 → DOC-03.
- Untuk teknis: DOC-17 → DOC-12 → DOC-06/DOC-20.

---

## 2. Cara membaca kode ID

| Pola | Arti | Contoh |
|---|---|---|
| `AWALAN-nn` / `AWALAN-nnn` | Satu butir bernomor dalam satu seri | `FR-037`, `SCR-35`, `ACC-VAL-040` |
| `AWALAN-OPS-nnn` | Seri yang sama, khusus **modul operasional** (Sales, Purchase, Stok, Inventory) | `BR-OPS-012`, `NFR-OPS-01`, `OPS-VAL-017` |
| `AWALAN-SERI-nnn` | Seri per modul operasional: **MD** master data, **SL** Sales, **PU** Purchase, **ST** Gudang/Stok, **IN** Inventory | `FR-PU-009`, `US-SL-001`, `AC-ST-012b` |
| `AWALAN-nnn` + huruf | Turunan dari butir induk, biasanya kriteria penerimaan | `AC-056a` = kriteria ke-1 untuk US-056 |
| `R-xx.y` | Aturan ke-*y* di dalam desain fungsional FD-*xx* | `R-36.4` = aturan ke-4 FD-36 |
| `D-…` / `OQ-…` / `QD-…` | **D** = keputusan (Decision), **OQ** = pertanyaan terbuka (Open Question), **QD** = pertanyaan desain data (Question, Design) | `D-ORG-16`, `OQ-OPS-11`, `QD-008` |
| Status | **Ditetapkan** = sudah diputuskan; **Perlu konfirmasi** = belum ada keputusan; **Asumsi** = dianggap benar sampai dikonfirmasi | — |

ID **tidak pernah dinomori ulang**. Butir yang dihapus atau diganti tetap tercatat di riwayat dokumennya.

---

## 3. Kamus awalan

Kolom **Di mana** menunjukkan tempat definisi resmi. Dokumen lain hanya merujuk.

### 3.1 Kebutuhan dan tujuan

| Awalan | Kepanjangan / arti | Di mana | Contoh |
|---|---|---|---|
| **BREQ** | Business Requirement: kebutuhan bisnis | BRD (DOC-01) §6 | BREQ-021 Pembelian |
| **BIZ** | Business objective: kelompok tujuan bisnis untuk penelusuran | RTM (DOC-04) §2 | BIZ-001 Isolasi dan akses |
| **TB-OPS** | Tujuan bisnis modul operasional | DOC-18 §2 (diringkas di BRD §3.1) | TB-OPS-02 |
| **FR** | Functional Requirement: kebutuhan fungsional akuntansi | SRS (DOC-02) §6 | FR-056 Jurnal antar-PT |
| **FR-MD / SL / PU / ST / IN** | Kebutuhan fungsional modul operasional: Master Data / Sales / Purchase / Stock (gudang) / Inventory (valuasi) | DOC-18 §6 (indeks di SRS §6.8) | FR-ST-007 Transfer antar-PT |
| **BR** | Business Rule: aturan bisnis akuntansi | SRS §7 | BR-017 seimbang per project |
| **BR-OPS** | Aturan bisnis modul operasional | DOC-18 §7 | BR-OPS-012 auto-post |
| **NFR / NFR-OPS** | Non-Functional Requirement (kinerja, keamanan, audit), umum / operasional | SRS §9 / DOC-18 §11 | NFR-017, NFR-OPS-01 |
| **US / AC** | User Story / Acceptance Criteria | User Stories (DOC-03) | US-056, AC-056a |
| **US-xx / AC-xx** | Story dan kriteria modul operasional, mengikuti seri FR (MD/SL/PU/ST/IN) | DOC-03 bagian I | US-PU-009, AC-PU-009a |
| **AC-X** | Kriteria penerimaan lintas story (berlaku umum) | DOC-03 | AC-X07 |
| **RPT-OPS** | Laporan modul operasional | DOC-18 §12 | RPT-OPS-08 |
| **MD** | Master Data: butir katalog master | DOC-19 §3 | MD-060 Item |
| **TB-WF / FR-WF / BR-WF / NFR-WF** | Tujuan, kebutuhan fungsional, aturan bisnis, dan kebutuhan nonfungsional modul workflow (draft usulan) | DOC-24 §2, §8, §9, §15 | FR-WF-010 SoD oleh mesin |

### 3.2 Desain fungsional (FSD)

| Awalan | Kepanjangan / arti | Di mana | Contoh |
|---|---|---|---|
| **FD** | Functional Design: desain fungsional per area | FSD §5 (FD-01–33) dan bab "Desain fungsional modul operasional" (FD-34–41) | FD-36 Pembelian |
| **R-xx.y** | Aturan di dalam FD-xx | FSD, di setiap FD | R-30.2 |
| **SCR** | Screen: layar. Nama resmi berbahasa Inggris; label Indonesia hanya terjemahan. Selalu ditulis kode + nama resmi | FSD §4.0 (katalog), §4.1 (menu) | SCR-53 Stock Entry (label id: Mutasi Stok) |
| **FDD** | Functional Design Decision: keputusan desain fungsional | FSD §2.3 | FDD-10 node switcher |
| **DP** | Design Principle: prinsip desain fungsional | FSD §2.2 | DP-08 |
| **AS** | Asumsi FSD | FSD §12 | AS-03 single-currency |
| **GAP** | Celah/isu terbuka desain | FSD §12 | GAP-01 jurnal penutup |
| **CL** | Checklist item tutup periode | FSD FD-14 (parameter di Workbook CFG-I) | CL-07 rekonsiliasi bank |
| **WFT** | Workflow Template: template alur persetujuan default per jenis dokumen (draft usulan) | DOC-24 §10 | WFT-03 Purchase Order dua tingkat |
| **WF-GAP** | Celah rancangan persetujuan saat ini | DOC-24 §3 | WF-GAP-01 dua mekanisme approval |

### 3.3 Validasi, kontrol, dan akses

| Awalan | Kepanjangan / arti | Di mana | Contoh |
|---|---|---|---|
| **ACC-VAL** | Accounting Validation: pesan error yang memblokir | FSD §6 | ACC-VAL-039 akun PT lain |
| **ACC-WARN** | Accounting Warning: peringatan, tidak memblokir | FSD §6 | ACC-WARN-001 |
| **OPS-VAL** | Validasi modul operasional (001–014 master, 015–047 transaksi) | DOC-19 §5, DOC-18 §9 | OPS-VAL-017 stok negatif |
| **SOD** | Segregation of Duties: pemisahan tugas | FSD §3.4 | SOD-01 pembuat ≠ penyetuju |
| **OPS-SOD** | Pemisahan tugas modul operasional | DOC-18 §10 | OPS-SOD-05 opname |
| **WF-VAL** | Validasi modul workflow: pesan error yang memblokir (draft usulan) | DOC-24 §13 | WF-VAL-003 tidak ada transisi yang berlaku |
| *permission* | Hak akses berformat `objek.aksi` (bukan kode bernomor) | FSD §3.2, DOC-18 §3 | `purchase_order.approve` |

### 3.4 Keputusan, asumsi, dan pertanyaan

| Awalan | Kepanjangan / arti | Di mana | Contoh |
|---|---|---|---|
| **D-ORG** | Keputusan struktur organisasi (PT, BU, Project, rekening, antar-PT) | Catatan Teknis (DOC-13) §1A | D-ORG-16 Sub BU dihapus |
| **D-OPS** | Keputusan modul operasional | DOC-19 §1 | D-OPS-07 kepemilikan SI/PI/PE |
| **D-nn** (ERD) | Keputusan desain model data akuntansi | ERD Accounting §12 | D-13 COA tunggal |
| **D-OPS-DM** | Keputusan desain model data operasional (DM = data model) | DOC-20 §8 | D-OPS-DM-10 |
| **A-ORG / A-OPS / A** | Asumsi: struktur organisasi / modul operasional / SRS | DOC-13 §2 / DOC-18 §14 / SRS §13 | A-ORG-05 many-to-many |
| **AD** | Asumsi desain data | ERD Accounting §14 | AD-007 PostgreSQL |
| **FIN-AS / FIN-P / FIN-G** | Discovery Finance: fakta As-Is / masalah bisnis / kesenjangan terhadap baseline | DOC-23 §2–§5 | FIN-G-01 pembuat Payment Entry |
| **OQ-FIN** | Open Question discovery Finance | DOC-23 §7 | OQ-FIN-08 pembuat Payment Entry |
| **D-WF / A-WF / R-WF / OQ-WF** | Modul workflow: keputusan desain (usulan) / asumsi / risiko / pertanyaan terbuka | DOC-24 §5 / §18 | D-WF-01 satu modul workflow, OQ-WF-01 |
| **OQ-ORG / OQ-IKG / OQ-DASH / OQ-OPS** | Open Question: struktur org / mockup ISYKARIMAN / dashboard / modul operasional | DOC-13 §8 / DOC-16 §5 / DOC-15 §5 / DOC-19 §10 & DOC-18 §14 | OQ-OPS-11 NPWP |
| **Q** | Pertanyaan terbuka SRS | SRS §13 | Q-014 RPO/RTO |
| **QD / QD-OPS** | Pertanyaan desain data, akuntansi / operasional | ERD Accounting §14 / DOC-20 §9 | QD-008, QD-OPS-04 |
| **K** | Koreksi atas mockup kedua stakeholder | DOC-16 §3 | K-03 |
| **G** | Koreksi atas mockup dashboard stakeholder | DOC-15 §3 | G-01 |
| **R-OPS / R-BRD-OPS** | Risiko modul operasional (di DOC-18 / di BRD) | DOC-18 §14 / BRD §11 | R-OPS-01 |
| **T1–T7** | Keputusan teknis baseline (bahasa, database, hosting, IAM, antrean, saldo, storage) | Blueprint (DOC-17) §11 | T1 TypeScript |

### 3.5 Model data (ERD)

| Awalan | Kepanjangan / arti | Di mana | Contoh |
|---|---|---|---|
| **SA** | Subject Area: area subjek data. SA-0–SA-11 akuntansi, SA-12–SA-19 operasional | ERD Accounting §5, DOC-20 §2 | SA-19 Buku stok |
| **MT** | Multi-Tenant rule: aturan isolasi tenant/schema | ERD Accounting §3 | MT-04 `SET LOCAL search_path` |
| **MC** | Modeling Convention: konvensi pemodelan (uuid, decimal, append-only) | ERD Accounting §4 | MC-03 tanpa floating-point |
| **OC** | Operations Convention: konvensi tambahan modul operasional | DOC-20 §1.3 | OC-04 nama FK berperan |
| **DR / DR-OPS** | Data Rule: aturan integritas data (constraint, trigger), akuntansi / operasional | ERD Accounting §10 / DOC-20 §5 | DR-026 aturan induk, DR-OPS-016 |
| **DR-WF** | Aturan integritas data modul workflow (draft usulan) | DOC-24 §11.3 | DR-WF-03 log append-only |
| **RP** | Rounding/Precision rule: aturan presisi dan pembulatan | ERD Accounting §8 | RP-001 akun round-off wajib |
| **VN** | Voucher Numbering rule: aturan penomoran voucher | ERD Accounting §9 | VN-001 nomor unik per Company |
| *ENTITAS* | Nama tabel `UPPER_SNAKE_CASE`, kolom `lower_snake_case` | MC-09 | `STOCK_LEDGER_ENTRY.project_id` |

### 3.6 Proses, diagram, dan prosedur

| Awalan | Kepanjangan / arti | Di mana | Contoh |
|---|---|---|---|
| **UC / UCD** | Use Case / Use Case Diagram | System Diagrams (DOC-07) §2 | UC-24, UCD-03 |
| **SWL** | Swimlane: alur per peran | DOC-07 §3 | SWL-16 antar-PT |
| **SD** | Sequence Diagram | DOC-07 §4 | SD-09 |
| **CMP / DEP / CTX / DFD** | Component / Deployment (DOC-07 §5) / Context / Data Flow Diagram (DOC-07 §1) | DOC-07 | CMP-01, DEP-01 |
| **SOP** | Standard Operating Procedure | SOP (DOC-11) | SOP-29 Pembelian |
| **R-BANK** | Aturan rekening bank bersama | DOC-13 §3.5 | R-BANK-03 |
| **M0–M16** | Milestone build | Handover (DOC-12) §9, Blueprint §10 | M13 Buku stok & valuasi |
| **UAT-‹AREA›-nn** | Skenario uji UAT (UAT ditunda) | FSD §1.3 | UAT-BNK-01 |

### 3.7 Konfigurasi (CFG)

Format `CFG-‹bagian›nn`, didefinisikan di Configuration Workbook (DOC-10) §2.

| Bagian | Isi | Bagian | Isi |
|---|---|---|---|
| CFG-A | Tenant dan initial setup | CFG-J | Role, permission, user, scope |
| CFG-B | **Company** dan kebijakan | CFG-K | Integrasi source system |
| CFG-C | Fiscal year dan periode | CFG-L | Laporan dan ekspor |
| CFG-D | Chart of Accounts | CFG-M | Saldo awal |
| CFG-E | Cost Center | CFG-N | Lampiran dan notifikasi |
| CFG-F | Accounting Dimension | CFG-O | Akses dukungan platform |
| CFG-G | Tipe voucher dan series | CFG-P | Parameter grup (rekonsiliasi, saldo project, antar-PT, PPN) |
| CFG-H | Aturan approval | CFG-Q | Struktur organisasi, penugasan PT–Project, rekening, template jurnal |
| CFG-I | **Checklist** tutup buku | CFG-R | Bagian berisi parameter modul operasional ↓ |

| Kode operasional | Isi | Catatan |
|---|---|---|
| **CFG-SL** nn | Pengaturan penjualan (Sales) | Mis. CFG-SL03 cek batas kredit |
| **CFG-PU** nn | Pengaturan pembelian (Purchase) | Mis. CFG-PU02 ambang wajib PO Rp 500.000 |
| **CFG-ST** nn | Pengaturan stok/inventory (Stock) | Mis. CFG-ST02 stok negatif tidak diizinkan |
| **CFG-WF** nn | Pengaturan modul workflow (usulan, belum di Workbook) | Didefinisikan sementara di DOC-24 §12; mis. CFG-WF03 delegasi |

**Jangan tertukar:** CFG-B dan CFG-I adalah parameter **Company** dan **checklist tutup buku**. Parameter pembelian dan stok memakai CFG-PU dan CFG-ST. Kode lama CFG-S/B/I versi 0.1 untuk modul operasional diganti pada 7 Des 2026 karena bentrok.

### 3.8 Pengelolaan dokumen

| Awalan | Arti | Di mana | Contoh |
|---|---|---|---|
| **DOC** | Dokumen teks (markdown) | Register §1.1 | DOC-18 |
| **FILE** | File HTML/draw.io (mockup, viewer, presentasi); sebagian dibangun otomatis | Register §1.2 | FILE-05 ERD-Viewer |
| **TOOL** | Skrip/template pembangun file | Register §1.2 | TOOL-06 |
| **REF** | Bahan asli dari stakeholder, disimpan tanpa perubahan | Register §1.2 | REF-03 bagan v2 |

### 3.9 Penomoran lokal (berlaku di satu dokumen saja)

Kode berikut hanya dipakai di satu dokumen dan **bukan** seri di kamus §3.1–§3.8. Sebagian memakai huruf yang sama dengan seri resmi, jadi sebut dokumennya bila merujuk dari dokumen lain (mis. "DOC-13 K-4", "DOC-22 G-2").

| Kode | Arti | Di mana | Jangan tertukar dengan |
|---|---|---|---|
| **K-1–K-5** (satu digit) | Ringkasan kebutuhan struktur organisasi dari stakeholder | DOC-13 §1 | K-01–K-14 koreksi mockup (DOC-16 §3) |
| **G-1–G-3** (satu digit) | Penanda celah hak akses | DOC-22 §E.5 dan §E.7, keterangan di §F | G-01–G-18 koreksi dashboard (DOC-15 §3) |
| **F-nn** | Temuan peta menu, fitur, integrasi, dan hak akses | DOC-22 §F | — |
| **AS-22-nn** | Asumsi DOC-22 | DOC-22 §F | AS-nn asumsi FSD (§3.2) |
| Aturan emas 1–22 | Aturan yang tidak boleh dilanggar developer; nomor urut tabel, bukan kode | DOC-12 §4 | — |

**Folder `Technical Side` (di luar folder DOC)** memakai penomoran sendiri dari rancangan 2–5 Des 2026: K-1–K-11 (keputusan diskusi manager dan senior, `CATATAN-PERUBAHAN 2026-12-02.md`), R-00–R-11 (diagram revisi, `System-Diagrams Revisi 2026-12-02.html`), D-1–D-4 (keputusan desain, `Gap Analysis ERP Isykariman.html`), serta ACC-VAL-TAG-nn, ACC-VAL-IC-nn, dan ACC-VAL-TAX-nn (validasi rancangan). Kode itu **tidak sama** dengan K-nn (DOC-16), R-xx.y (FSD), D-nn (ERD), dan ACC-VAL-nnn (FSD §6).

---

## 4. Penamaan file, versi, dan arsip

| Hal | Aturan | Contoh |
|---|---|---|
| Nama file dokumen | `DOC-nn_‹AKRONIM›_‹Nama-Isi›.md`: nomor register 2 digit, akronim jenis dokumen (tabel di bawah), lalu nama isi berbahasa Inggris dengan tanda hubung. Versi **tidak** dimasukkan ke nama file. Pengecualian: `README.md` dan `CLAUDE.md` tetap bernama baku. Berlaku sejak 7 Des 2026 | `DOC-20_ERD-OPS_Operations-Data-Model.md` |
| Rujukan antardokumen | Tulis kode DOC beserta link pada penyebutan pertama di tiap bagian, mis. `[DOC-18 §3.3](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-18_SRS-OPS_Operations-Modules-Requirements.md)`. Kode DOC-nn cukup dicari di nama file. **Tanpa nomor versi:** versi terkini hanya dibaca di DOC-14 §1; nomor versi hanya ditulis pada catatan sejarah (riwayat, catatan bertanggal, keputusan) | — |
| Kode ID butir | Tidak ikut nama file dan **tidak pernah diubah** karena dokumennya pindah atau di-rename (lihat §2) | `FR-ST-007` tetap |
| Versi dokumen | `MAYOR.MINOR` atau `MAYOR.MINOR.PATCH`. 0.x = draft; 1.0 = pertama disetujui; MINOR = isi/makna berubah; PATCH = perbaikan tanpa isi baru | FSD 0.6, Workbook 0.4.1 |
| Header dan riwayat | Setiap dokumen punya baris Versi + Tanggal di header dan tabel "Riwayat perubahan"; baris lama tidak diubah | — |
| File hasil build | Tidak diberi nomor versi; dibangun ulang dari dokumen sumber; jangan diedit manual | `ERD-Viewer.html` |
| Presentasi format tim | Berawalan tanggal build (konvensi tim); file tanggal lama disimpan di riwayat Git | `20261209-PETA-ARSITEKTUR-ERD-AKUNTING-ISYKARIMAN.html` |
| Arsip | Sebelum revisi besar, salinan disimpan di `archive/‹YYYY-MM-DD›_‹alasan›/` | `archive/2026-12-07_sebelum-penerapan-usulan/` |
| Bahan stakeholder | Folder `reference/`, tidak pernah diubah; turunan diberi versi baru | `isykariman_org_structure_v3.png` |

**Akronim di nama file dan kode ID yang dimuatnya** (cari kode ID di kolom kanan untuk menemukan filenya):

| Akronim | Kepanjangan | File | Kode ID utama |
|---|---|---|---|
| BRD | Business Requirements Document | [DOC-01_BRD_Business-Requirements.md](../01-kebutuhan-bisnis/DOC-01_BRD_Business-Requirements.md) | BREQ, BIZ, TB-OPS (ringkas), R-BRD-OPS |
| SRS | Software Requirements Specification (induk, akuntansi) | [DOC-02_SRS_Accounting-System-Requirements.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-02_SRS_Accounting-System-Requirements.md) | FR, BR, NFR, Q, A |
| US | User Stories | [DOC-03_US_User-Stories-Acceptance-Criteria.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-03_US_User-Stories-Acceptance-Criteria.md) | US, AC, AC-X |
| RTM | Requirement Traceability Matrix | [DOC-04_RTM_Requirement-Traceability-Matrix.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-04_RTM_Requirement-Traceability-Matrix.md) | BIZ (penelusuran) |
| PF | Process Flow | [DOC-05_PF_Process-Flow-As-Is-To-Be.md](../02-alur-proses/DOC-05_PF_Process-Flow-As-Is-To-Be.md) | — |
| ERD | Entity Relationship Diagram, akuntansi | [DOC-06_ERD_Accounting-Data-Model.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/01-erd-database/DOC-06_ERD_Accounting-Data-Model.md) | SA, MT, MC, RP, VN, DR, D, QD, AD |
| DIAG | Diagram sistem (detail / ringkas) | [DOC-07_DIAG_System-Diagrams.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/02-diagram/DOC-07_DIAG_System-Diagrams.md), [DOC-08_DIAG_System-Diagrams-Simple.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/02-diagram/DOC-08_DIAG_System-Diagrams-Simple.md) | UC, UCD, SWL, SD, CMP, DEP, CTX, DFD |
| FSD | Functional Specification Document | [DOC-09_FSD_Functional-Specification.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-09_FSD_Functional-Specification.md) | FD, R-xx.y, SCR, FDD, DP, SOD, ACC-VAL, ACC-WARN, CL, GAP, AS |
| CFG | Configuration Workbook | [DOC-10_CFG_Configuration-Workbook.md](../04-aturan-konfigurasi/DOC-10_CFG_Configuration-Workbook.md) | CFG |
| SOP | Standard Operating Procedure / User Manual | [DOC-11_SOP_User-Manual.md](DOC-11_SOP_User-Manual.md) | SOP |
| EHG | Engineering Handover Guide | [DOC-12_EHG_Engineering-Handover-Guide.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/03-arsitektur-teknis/DOC-12_EHG_Engineering-Handover-Guide.md) | M0–M16 |
| ORG | Catatan teknis struktur organisasi | [DOC-13_ORG_Org-Hierarchy-Technical-Notes.md](../01-kebutuhan-bisnis/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) | D-ORG, A-ORG, OQ-ORG, R-BANK |
| REG | Document Register | [DOC-14_REG_Document-Register.md](DOC-14_REG_Document-Register.md) | DOC, FILE, TOOL, REF |
| REG | Register telaah subtugas 1.2.1 | [DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md](../03-hasil-meeting/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) | A1–B9, HD-nn (hold), TA-nn (pertanyaan ke atasan) (lokal) |
| DASH | Dashboard konsol grup | [DOC-15_DASH_Dashboard-Gap-Analysis.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-15_DASH_Dashboard-Gap-Analysis.md) | G, OQ-DASH |
| MOCK | Penyelarasan mockup stakeholder | [DOC-16_MOCK_Mockup-Isykariman-Alignment.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/05-mockup/DOC-16_MOCK_Mockup-Isykariman-Alignment.md) | K, OQ-IKG |
| TRD | Technical Requirements / Solution Blueprint | [DOC-17_TRD_Solution-Blueprint-Tech-Stack.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/03-arsitektur-teknis/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md) | T1–T7 |
| SRS-OPS | SRS modul operasional | [DOC-18_SRS-OPS_Operations-Modules-Requirements.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) | FR-MD/SL/PU/ST/IN, BR-OPS, NFR-OPS, OPS-VAL-015–047, OPS-SOD, RPT-OPS |
| MDC | Master Data Catalog | [DOC-19_MDC_Master-Data-Catalog.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/01-erd-database/DOC-19_MDC_Master-Data-Catalog.md) | MD, D-OPS, OPS-VAL-001–014, OQ-OPS |
| ERD-OPS | ERD modul operasional | [DOC-20_ERD-OPS_Operations-Data-Model.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/01-erd-database/DOC-20_ERD-OPS_Operations-Data-Model.md) | OC, DR-OPS, D-OPS-DM, QD-OPS |
| GLOS | Glosarium (dokumen ini) | `DOC-21_GLOS_Glossary-ID-dan-Peta-Dokumen.md` | — |
| MAP | Peta menu, fitur, integrasi, hak akses | [DOC-22_MAP_Menu-Features-Integration-Access.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/04-spesifikasi-sistem/DOC-22_MAP_Menu-Features-Integration-Access.md) | F (temuan), AS-22-nn (asumsi), G-1–G-3 (penanda celah); usulan permission master data |
| FBR | Finance Business Process Review (discovery) | [DOC-23_FBR_Finance-Business-Process-Review.md](../03-hasil-meeting/DOC-23_FBR_Finance-Business-Process-Review.md) | FIN-AS, FIN-P, FIN-G, OQ-FIN; usulan BREQ-026–033 |
| WFL | Workflow: rancangan modul workflow (draft usulan) | [DOC-24_WFL_Workflow-Module-Design.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/03-arsitektur-teknis/DOC-24_WFL_Workflow-Module-Design.md) | TB-WF, FR-WF, BR-WF, NFR-WF, WFT, WF-VAL, WF-GAP, D-WF, A-WF, R-WF, OQ-WF, DR-WF, CFG-WF |
| MOM | Minutes of Meeting (notulen) | [DOC-26_MOM_Meeting-Procurement-20261215.md](../03-hasil-meeting/DOC-26_MOM_Meeting-Procurement-20261215.md) | M-nn, S-nn, X-nn, T-nn (lokal), OQ-PRC |

---

## 5. Kode data bisnis (bukan ID dokumen)

Kode berikut muncul di contoh dan data, **bukan** nomor butir dokumen:

| Jenis | Pola | Contoh |
|---|---|---|
| Struktur organisasi | Bisnis Unit, Project (boleh berprefiks kelompok), PT | `BU 2`, `Sub BU 2.1 - Project C1`, `PT C1a` |
| Kode node di data | `PRJ-…`, `BU…` | `PRJ-C1`, `PRJ-E1-B5` |
| Akun COA tunggal | 4 digit; rekening bank `1112.nn` (satu per rekening) | `1150` Persediaan, `1112.03` |
| Gudang | `‹kode PT›-‹nama›` | `C1A-UTAMA`, `A1-PINJAMAN` |
| Master | Item `‹kode grup›-####`, pelanggan `CUST-#####`, pemasok `SUP-#####` | `MNM-0001`, `SUP-00007` |
| Nomor dokumen transaksi | `‹PREFIX›/{FY}/{#####}` per PT | `JV/2026/00001`, `PO/2026/00102` |
| Contoh lain di skrip uji/workbook | Batch, aturan approval, template | `B-01`, `AR-01`, `TPL-ICT-01` |

---

## 6. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.9 | 16 Desember 2026 | Rentang OPS-VAL-015–047; contoh WFT-03 dua tingkat; urutan riwayat diperbaiki (audit 16 Des 2026). |
| 1.9.1 | 17 Desember 2026 | Aturan emas DOC-12 menjadi 1–22 (aturan 22: jangan hardcode kode akun); milestone DOC-12 M0–M17. |
| 1.8 | 16 Desember 2026 | DOC-25 dicatat di peta dokumen dan daftar akronim REG; ID lokal A1–B9, HD-nn, TA-nn. |
| 1.7 | 15 Desember 2026 | DOC-26 (akronim MOM) dan awalan OQ-PRC; penomoran lokal M-, S-, X-, T- di DOC-26. Catatan: contoh WFT-03 (PO tiga tingkat) tidak lagi sesuai sejak 15 Des 2026; PO kini dua tingkat (DOC-18 FR-PU-006). |
| 1.6.1 | 11 Desember 2026 | Contoh WFT-03 menjadi Purchase Order tiga tingkat. Isi lain tidak berubah. |
| 1.6 | 10 Desember 2026 | Aturan emas DOC-12 menjadi 1–21 (§1.2). Baris DOC-22 ditambahkan di §1.2. §3.9 baru: penomoran lokal satu dokumen (K-1–K-5 DOC-13; G-1–G-3, F, AS-22-nn DOC-22; aturan emas DOC-12) dan seri di folder `Technical Side`. §4: rujukan antardokumen ditulis tanpa nomor versi. AS-22 di tabel akronim ditulis AS-22-nn. |
| 1.5 | 10 Desember 2026 | DOC-24 (akronim WFL) dan awalan TB-WF, FR-WF, BR-WF, NFR-WF, WFT, WF-VAL, WF-GAP, D-WF, A-WF, R-WF, OQ-WF, DR-WF, CFG-WF (semua draft usulan). |
| 1.4.1 | 9 Desember 2026 | Contoh nama file presentasi format tim diganti ke `20261209-PETA-ARSITEKTUR-…`; versi lama disimpan di riwayat Git. |
| 1.4 | 8 Desember 2026 | DOC-23 (akronim FBR) dan awalan FIN-AS, FIN-P, FIN-G, OQ-FIN. |
| 1.3 | 8 Desember 2026 | SCR: nama resmi bahasa Inggris, definisi di FSD §4.0 (katalog layar). |
| 1.2 | 8 Desember 2026 | DOC-22 (akronim MAP) ditambahkan ke tabel akronim. |
| 1.1 | 7 Desember 2026 | Konvensi nama file baru `DOC-nn_‹AKRONIM›_‹Nama›.md` (§4); tabel akronim → file → kode ID; aturan rujukan antardokumen dengan link. Semua rujukan nama file di dokumen ini diperbarui. Arsip: `archive/2026-12-07_sebelum-rename-doc-prefix/`. |
| 1.0 | 7 Desember 2026 | Versi awal: peta dokumen BRD/FRD/TRD (22 dokumen), cara membaca ID, kamus ±80 awalan dalam 8 kelompok, bagian parameter CFG, penamaan file/versi/arsip, kode data bisnis. |
