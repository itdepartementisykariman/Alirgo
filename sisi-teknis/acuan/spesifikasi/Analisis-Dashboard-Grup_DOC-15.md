# Analisis Kesenjangan dan Spesifikasi Dashboard Konsol Grup

## Modul Accounting untuk Organisasi Multi-Hierarki

| Atribut | Nilai |
|---|---|
| Status | **Disetujui dan diterapkan** ke dokumen baseline dan mockup v0.4 pada 2 Desember 2026 (§0) |
| Versi | 1.2.3 |
| Tanggal | 19 Desember 2026 |
| Acuan desain | `reference/user_mockup_frappe_erp_accounting_project_pt_traceability_dashboard.html` (mockup dari stakeholder, disimpan tanpa perubahan) |
| Dokumen terkait | `Struktur-Organisasi_DOC-13.md`, `Spesifikasi-Fungsional_DOC-09.md` (FD-22–FD-28), `Mockup-Organisasi-dan-Accounting.html` |

> **Tujuan sistem yang ditetapkan stakeholder (2 Desember 2026):** sistem dipakai untuk organisasi multi-hierarki sesuai gambar struktur (Organisasi → Bisnis Unit → Project → PT; disederhanakan oleh D-ORG-16 pada 5 Desember 2026), dan menghasilkan dashboard seperti mockup acuan. Dokumen ini memetakan mockup acuan ke rancangan yang sudah disepakati, mencatat kesenjangannya, dan mengusulkan spesifikasi dashboard.

---

## 0. Keputusan dan penerapan (2 Desember 2026)

| ID | Keputusan |
|---|---|
| D-ORG-10 | **Arsitektur tetap monolith custom** sesuai rancangan (D-02). Mockup dasar adalah `Mockup-Organisasi-dan-Accounting.html`, yang dikembangkan dengan tampilan dashboard mockup acuan. **ERPNext/Frappe dan Odoo adalah acuan perilaku standar industri**, bukan platform. **Core accounting berperilaku sama dengan ERPNext/Odoo.** Modul inti ERP lain (Sales, Purchase, Item/Inventory, dan core standar ERP lainnya) dikembangkan di atas core yang sama, sebagai modul operasional ERP dalam monolith. |
| D-ORG-11 | Semua koreksi G-01–G-18 disetujui. Usulan awal OQ-DASH-02–05 diterima: pembanding KPI = periode sebelumnya, toleransi pencocokan ± 3 hari dengan nominal sama, ekspor XLSX dulu, saldo real-time dan laporan besar dari snapshot. |

> **Catatan v1.1 (3 Desember 2026):** mockup stakeholder kedua (struktur ISYKARIMAN GROUP) dianalisis dan diselaraskan terpisah di `Penyelarasan-Mockup_DOC-16.md` v1.0, dengan keputusan D-ORG-12–D-ORG-15 (hierarki kedalaman fleksibel, COA tunggal grup, alur AR/AP pola ERPNext/Odoo, jurnal antar-PT berpasangan) dan pertanyaan terbuka OQ-IKG-01–06. Level struktur di dokumen ini memakai istilah **Sub BU** (sebelumnya BDO); role terkait `SUB_BU_CONTROLLER`. Spesifikasi SCR-35 di §4 tidak berubah.

> **Catatan v1.2 (5 Desember 2026):** tingkat Sub BU dihapus (D-ORG-16). Struktur menjadi Organisasi → BU → Project → sub-project, dengan PT ditugaskan ke project; pengelompokan setara Sub BU ditulis di nama project (mis. `Sub BU 2.1 - Project C1`). Role `SUB_BU_CONTROLLER` dihapus; pengawas beberapa project memakai `PROJECT_FINANCE` dengan beberapa scope. Spesifikasi SCR-35 di §2 dan §4 disesuaikan: pohon, kolom laporan, dan dimensi GL tanpa tingkat Sub BU, dan tidak ada subtotal Sub BU (OQ-IKG-10).

### 0.1 Status koreksi

| ID | Status | Diterapkan di |
|---|---|---|
| G-01 | Selesai: platform diputuskan (D-ORG-10) | Catatan teknis, SRS, BRD, FSD, Handover |
| G-02 | Selesai: aksi rekonsiliasi hanya Treasury Grup, tanda tangan sesuai SOD-09 | Mockup v0.4 (tab Bank), FSD FD-29 |
| G-03 | Selesai: pencocokan otomatis berbasis aturan (nominal sama, tanggal ± 3 hari, rekening sama) | Mockup v0.4, FR-055 |
| G-04 | Selesai: nominal berbeda tidak pernah otomatis cocok, ditampilkan selisihnya | Mockup v0.4, FR-055 |
| G-05 | Selesai: project sebagai atribut, status MATCHED/UNMATCHED/IGNORED, kartu rekening bersama | Mockup v0.4 |
| G-06 | Selesai: Neraca dari jurnal seimbang, ekuitas per project, indikator seimbang dari data | Mockup v0.4 |
| G-07 | Selesai: Neraca lengkap termasuk aset tetap, antar-PT, antar-project | Mockup v0.4 |
| G-08 | Selesai: Laba Rugi per rentang, Neraca per tanggal; data simulasi Januari–November | Mockup v0.4, FR-054 |
| G-09 | Selesai: pembanding periode sebelumnya | Mockup v0.4, FR-054 |
| G-10 | Selesai: waktu data di header | Mockup v0.4, FD-29 |
| G-11 | Selesai: label laporan manajemen di node Project ke atas | Mockup v0.4 |
| G-12 | Selesai: mutasi belum cocok tampil "project belum diketahui" + usulan alokasi | Mockup v0.4 |
| G-13 | Selesai: role Treasury Grup dan Finance PT tersedia | Mockup v0.4 |
| G-14 | Selesai: kartu rekening dengan saldo bank, buku, selisih, item, status tanda tangan | Mockup v0.4 |
| G-15 | Selesai: transaksi antar-PT bertanda PT lawan, filter antar-PT | Mockup v0.4 |
| G-16 | Selesai: nomor voucher selalu ditampilkan bersama PT | Mockup v0.4 |
| G-17 | Dicatat: komponen produksi mengikuti design system aplikasi | FD-29 |
| G-18 | Selesai: penyamaran mutasi di luar scope | Mockup v0.4 |

### 0.2 Alokasi ID

| Jenis | ID | Isi |
|---|---|---|
| Keputusan | D-ORG-10, D-ORG-11 | §0 |
| Kebutuhan bisnis | BREQ-017 | Dashboard konsol grup untuk organisasi multi-hierarki |
| Kebutuhan sistem | FR-053, FR-054, FR-055 | §4.5 |
| User story | US-053, US-054, US-055 | Satu per FR |
| Layar | SCR-35 Group Dashboard | §4 |
| Desain fungsional | FD-29 Group Dashboard | §4 |
| Prinsip desain | DP-08 Perilaku core accounting mengikuti ERPNext/Odoo | D-ORG-10 |

---

## 1. Ringkasan

| Aspek | Hasil |
|---|---|
| Kesesuaian konsep | **Sejalan.** Hierarki berjenjang, isolasi ke bawah, PT multi-project, kolom rincian per anak, drill-down ke GL, rekening per PT, dan pencocokan rekening koran bertanda project semuanya sudah ada di rancangan (D-ORG-01–09, FR-040–FR-052). |
| Kesenjangan | **18 temuan** (§3). Lima di antaranya bertentangan dengan keputusan atau aturan akuntansi yang sudah disepakati dan perlu diperbaiki sebelum mockup acuan dipakai sebagai spesifikasi build: G-02, G-03, G-04, G-06, G-08. |
| Keputusan terbesar | **Platform (G-01).** Mockup acuan bermerek ERPNext v15 / Frappe, sedangkan rancangan saat ini adalah monolith custom dengan satu database per tenant (D-02, diganti DOC-25 K28). Keputusan ini mengubah sebagian besar rencana build. |
| Usulan | Mockup acuan dijadikan **acuan tampilan** dashboard (layar baru SCR-35). Aturan bisnis dan kontrol tetap mengikuti dokumen baseline. Spesifikasi dashboard ada di §4. |

---

## 2. Kesesuaian konsep

| Fitur di mockup acuan | Rancangan yang sudah ada | Status |
|---|---|---|
| Pohon berjenjang dari Organisasi sampai Project dan PT | ORG_UNIT (Organisasi › BU › Project › sub-project) + PT_PROJECT_ASSIGNMENT (D-ORG-01, D-ORG-16, FR-040, FR-041) | Sesuai; tingkat antara di bawah BU tidak dipakai (D-ORG-16) |
| PT muncul di bawah setiap project yang diikutinya, ditandai "Multi-Proj" | Porsi PT–Project, badge multi-project/lintas BU (FD-28) | Sesuai |
| Pemilih "Role Scope" yang memotong pohon ke bawah | Scope baca ORG_UNIT, tidak ke atas (FR-044, BR-019) | Sesuai |
| Toggle "Mode PT Multi-Project": porsi per project atau konsolidasi lintas project | Node "porsi PT–Project" dan node "PT utuh" (FD-28) | Sesuai, dengan bentuk interaksi berbeda (toggle). **Usulan: pakai toggle seperti acuan.** |
| Kolom laporan = anak langsung node terpilih | Laporan berjenjang (FR-043) | Sesuai |
| Klik baris laporan → General Ledger terfilter | Drill-down (FR-030, FR-043) | Sesuai |
| Rekening bank per PT | BANK_ACCOUNT per Company (FR-045) | Sesuai |
| Mutasi rekening koran bertanda Project dan PT | Pencocokan ke baris jurnal bertanda project (FR-046, R-BANK-01) | Sesuai, dengan catatan G-12 |
| GL menampilkan BU › Project dan PT | Project wajib di setiap baris, hierarki dari ORG_UNIT (FR-042) | Sesuai |

---

## 3. Kesenjangan dan koreksi

Tingkat: **Tinggi** = bertentangan dengan keputusan atau aturan akuntansi. **Sedang** = perlu definisi tambahan. **Rendah** = penyempurnaan tampilan.

| ID | Temuan di mockup acuan | Dampak | Tingkat | Koreksi yang diusulkan | Rujukan |
|---|---|---|---|---|---|
| G-01 | Bermerek "ERPNext Accounting v15 / Frappe". Rancangan saat ini adalah monolith custom. | Menentukan arsitektur, model multi-tenant, dan rencana build. Frappe umumnya memakai satu database per site. Sejak DOC-25 K28 (19 Des 2026) rancangan juga memakai satu database per tenant, menggantikan schema per tenant (D-02). | **Tinggi** | Putuskan platform (OQ-DASH-01, §5). | D-02, K28, AD-007 |
| G-02 | Tombol **Reconcile** dan **Auto-Match** tersedia untuk semua role scope, termasuk Manajer Project dan BU. | Bertentangan dengan keputusan rekonsiliasi hanya di tingkat Organisasi. | **Tinggi** | Aksi rekonsiliasi hanya untuk `GROUP_TREASURY` (scope Organisasi). Role lain melihat status saja. | D-ORG-03, BR-021, FD-26 |
| G-03 | **Auto-Match** mengubah semua mutasi menjadi "Matched" tanpa memeriksa kecocokan. | Rekonsiliasi palsu. Selisih bank tidak terdeteksi. | **Tinggi** | Pencocokan otomatis berbasis aturan (nominal, tanggal ± toleransi, referensi, kode project). Yang tidak memenuhi tetap UNMATCHED. Usulan kandidat ditampilkan untuk dikonfirmasi. | FR-046, CFG-Q04 |
| G-04 | Mutasi berstatus "Matched" walaupun nominalnya berbeda dari voucher (mis. STMT-001 Rp 2,45 M vs PE-2026-0830 Rp 5,12 M). | Saldo buku dan rekening koran tidak terbukti cocok. | **Tinggi** | Status MATCHED hanya bila nominal sama. Untuk satu voucher dengan beberapa mutasi (atau sebaliknya), dipakai pencocokan **1:N / N:1** dengan total yang sama. | FR-046, FR-047, DR-025 |
| G-05 | Satu rekening per PT. Status "Cross-Project Alert / Shared PT Tagged" dipakai sebagai status rekonsiliasi. | Rekening bersama (D-ORG-02) tidak terlihat. Status bercampur dengan atribut. | Sedang | Project adalah **atribut** baris, bukan status. Status tetap MATCHED / UNMATCHED / IGNORED. Kartu rekening menampilkan project pemakai, saldo per project, dan peringatan ACC-WARN-001/002. | D-ORG-02, R-BANK-01–06, FD-25 |
| G-06 | Data GL berupa baris tunggal tanpa pasangan debit/kredit. Neraca memakai akun penyeimbang "3100 Laba Ditahan & Ekuitas Alokasi = Aset − Kewajiban". | Neraca selalu terlihat seimbang walaupun data tidak seimbang. Ini menutupi kesalahan. | **Tinggi** | Neraca disusun dari jurnal seimbang. Ekuitas = modal per project (sub-akun) + laba ditahan + laba periode berjalan. Tampilkan indikator "Seimbang" dari data, bukan dari rumus penyeimbang. | BR-017, DR-021, D-ORG-09 |
| G-07 | Neraca hanya berisi aset lancar. "Total Kewajiban & Ekuitas" dihitung sama dengan total aset. | Neraca tidak lengkap. Baris total tidak punya arti. | Sedang | Neraca lengkap: aset lancar dan tidak lancar, kewajiban, ekuitas, termasuk akun Rekening antar-project. | FR-029, FD-15 |
| G-08 | Periode YTD disimulasikan dengan mengalikan angka November ×4,2. | Konsep periode salah: Neraca adalah saldo per tanggal, bukan jumlah periode. | **Tinggi** | Laba Rugi = jumlah mutasi dalam rentang tanggal (bulan, YTD, rentang bebas). Neraca = saldo kumulatif per tanggal akhir, termasuk saldo awal. | FR-028, FR-029 |
| G-09 | KPI "+12,4%" ditulis tetap. | Angka pembanding tidak punya dasar. | Sedang | Definisikan dasar pembanding: periode sebelumnya atau periode yang sama tahun lalu (§4.3). Anggaran di luar cakupan. | §4.3 |
| G-10 | Label "Real-time GL Aggregation". | Kesegaran data belum diputuskan (QD-008). | Sedang | Tampilkan "Data per [waktu]" di header. Saldo agregat per project diperbarui di transaksi posting (usulan) atau batch berkala. | QD-008, NFR-018 |
| G-11 | Tidak ada label laporan manajemen. | Pengguna bisa mengira laporan Project/BU adalah konsolidasi statutory. | Sedang | Label "Laporan manajemen, belum dieliminasi antar-PT" pada node Project ke atas, termasuk di ekspor. | BR-020, D-ORG-04 |
| G-12 | Setiap mutasi rekening koran sudah membawa `projectId` sejak awal. | Rekening koran dari bank tidak punya project. | Sedang | Project diturunkan dari jurnal yang dicocokkan, kode referensi project, atau dipilih saat jurnal dibuat dari mutasi. Mutasi yang belum cocok tampil "project belum diketahui". | R-BANK-04, R-BANK-05 |
| G-13 | Pilihan role hanya Holding, BU, dan Manajer Project. | Finance PT dan Treasury Grup tidak terwakili. | Rendah | Tambah role Finance PT (scope Company) dan Treasury Grup. | FSD §3 |
| G-14 | Kartu rekening hanya menampilkan saldo rekening koran statis. | Selisih buku vs bank tidak terlihat. | Sedang | Kartu menampilkan saldo rekening koran, saldo buku, selisih, jumlah item rekonsiliasi, dan status tanda tangan periode. | FR-047 |
| G-15 | Tidak ada penanda transaksi antar-PT. | Nilai antar-PT tidak bisa dipisahkan di laporan. | Rendah | Filter atau kolom "antar-PT" di GL dan laporan. | FR-048, D-ORG-08 |
| G-16 | Format nomor voucher SINV-/PINV-/PE-/JV- (gaya ERPNext). | Nomor unik **per PT**, bukan global. | Rendah | GL dan rekening koran selalu menampilkan PT bersama nomor voucher. Format mengikuti series per tipe voucher (FD-07). | VN-001, BR-010 |
| G-17 | Tailwind dari CDN dan font eksternal. | Cocok untuk mockup, tidak untuk produksi. | Rendah | Komponen mengikuti design system platform yang dipilih (G-01). | — |
| G-18 | Mutasi milik project lain di rekening bersama tidak dibahas. | Risiko kebocoran data antar-scope. | Sedang | Mutasi yang tertaut ke project di luar scope disamarkan. Mutasi yang belum tertaut hanya terlihat oleh scope yang mencakup seluruh PT. | FR-044, D-ORG-09 |

---

## 4. Spesifikasi dashboard yang diusulkan (SCR-35 Dashboard Konsol Grup)

### 4.1 Tata letak (mengikuti mockup acuan)

| Area | Isi | Catatan perbaikan |
|---|---|---|
| Header | Nama modul, pemilih role scope (hanya role milik pengguna), periode, mata uang, waktu data | Waktu data (G-10) |
| Panel kiri | Pohon berjenjang Organisasi › BU › Project › sub-project › PT dari node scope pengguna ke bawah (beberapa akar bila pengguna punya beberapa scope), legenda tingkat, toggle "Mode PT Multi-Project", catatan isolasi | Node di atas scope tampil terkunci di breadcrumb |
| Konteks | Breadcrumb, nama node, badge tingkat, badge PT multi-project, hak akses aktif, jumlah rekening | Label laporan manajemen (G-11) |
| KPI | Pendapatan, Beban, Laba bersih + margin, Saldo kas & bank + jumlah item rekonsiliasi | Definisi §4.3 dan tambahan KPI peringatan saldo project |
| Tab 1 | Laba Rugi / Neraca dengan kolom per anak + Total (Organisasi → kolom BU; BU → kolom Project; Project → kolom sub-project/porsi PT; tanpa subtotal Sub BU), klik baris → GL | Neraca lengkap dan seimbang (G-06, G-07) |
| Tab 2 | Kartu rekening + tabel rekening koran vs GL | Aksi hanya Treasury Grup (G-02), pencocokan berbasis aturan (G-03, G-04) |
| Tab 3 | GL dengan dimensi BU › Project, PT, rekening, debit, kredit | Tampilkan jurnal berpasangan dan penanda antar-PT (G-15) |

### 4.2 Perilaku per role

| Role | Pohon dimulai dari | Tab 1 Laporan | Tab 2 Rekonsiliasi | Tab 3 GL |
|---|---|---|---|---|
| Treasury / Finance Grup (Organisasi) | Organisasi | Semua node | Impor, cocokkan, buat jurnal dari mutasi, ajukan, tandatangani (sesuai CFG-P01–P03) | Semua |
| Kepala BU | BU sendiri | BU dan turunannya | Lihat saja. Mutasi project di luar BU disamarkan | Turunan BU |
| Manajer / Finance Project | Project sendiri; bila punya beberapa scope project (pengganti Controller Sub BU, D-ORG-16), setiap project tampil sebagai akar terpisah | Project (termasuk sub-project) dan porsi PT di dalamnya | Lihat saja | Porsi PT di project dalam scope |
| Finance PT | PT sendiri (semua project PT) | Toggle porsi atau PT utuh | Lihat hasil rekonsiliasi PT sendiri | Seluruh buku PT |

### 4.3 Definisi KPI

| KPI | Rumus | Periode | Pembanding (usulan) |
|---|---|---|---|
| Total Pendapatan | Σ (kredit − debit) akun pendapatan | Rentang periode terpilih | Periode sebelumnya dengan panjang sama |
| Total Beban & HPP | Σ (debit − kredit) akun beban dan HPP | Rentang periode terpilih | Periode sebelumnya |
| Laba / (Rugi) Bersih | Pendapatan − Beban. Margin = Laba ÷ Pendapatan | Rentang periode terpilih | Periode sebelumnya |
| Saldo Kas & Bank | Σ saldo akun kas dan bank per tanggal akhir | Per tanggal akhir periode | Tanggal akhir periode sebelumnya |
| Item rekonsiliasi | Jumlah mutasi UNMATCHED + jurnal bank belum muncul di rekening koran | Per tanggal akhir | — |
| Peringatan saldo project | Jumlah (rekening, project) di bawah CFG-P04 atau negatif | Per tanggal akhir | — |

### 4.4 Periode

| Pilihan | Laba Rugi | Neraca |
|---|---|---|
| Bulan | Mutasi 1–akhir bulan | Saldo per akhir bulan |
| YTD | Mutasi awal tahun buku s.d. akhir bulan terpilih | Saldo per akhir bulan terpilih |
| Rentang bebas | Mutasi dalam rentang | Saldo per tanggal akhir rentang |

Bila sebagian PT dalam node belum menutup periodenya, header menampilkan "x dari y PT sudah tutup buku" (FSD §3.9).

### 4.5 Kebutuhan yang diusulkan (draft, belum masuk SRS)

| ID | Prioritas | Kebutuhan | Kriteria penerimaan ringkas |
|---|---|---|---|
| FR-053 | P0 | Group Dashboard (SCR-35) dengan pohon berjenjang (Organisasi › BU › Project › sub-project › PT), toggle PT multi-project, KPI, dan tiga tab (laporan, rekonsiliasi, GL) sesuai §4.1–§4.2. | Isi dan aksi mengikuti role scope. Total kolom anak = total node. |
| FR-054 | P0 | KPI dan periode dihitung sesuai §4.3–§4.4, dengan pembanding periode sebelumnya dan waktu data. | Neraca YTD = saldo per tanggal, bukan penjumlahan bulanan. |
| FR-055 | P1 | Pencocokan rekening koran 1:N dan N:1 dengan total sama, plus usulan kandidat untuk dikonfirmasi Treasury Grup. | Mutasi dengan nominal berbeda tidak pernah otomatis MATCHED. |

---

## 5. Pertanyaan yang perlu dijawab

| ID | Pertanyaan | Dampak | Usulan awal |
|---|---|---|---|
| OQ-DASH-01 | **Platform:** apakah sistem dibangun di atas **Frappe/ERPNext** (seperti merek di mockup acuan), atau tetap monolith custom sesuai dokumen saat ini? | Arsitektur, model multi-tenant (D-02, diganti K28), ERD, rencana build, kebutuhan tim. ERPNext sudah punya Company, Accounting Dimension, Bank Reconciliation, dan laporan konsolidasi, tetapi model multi-tenant dan scope berjenjangnya berbeda dan perlu diverifikasi. | Perlu keputusan sebelum build dimulai |
| OQ-DASH-02 | Dasar pembanding KPI: periode sebelumnya, periode sama tahun lalu, atau keduanya? | §4.3 | Periode sebelumnya |
| OQ-DASH-03 | Toleransi tanggal untuk pencocokan otomatis (mis. ± 3 hari)? | CFG-Q04, FR-055 | ± 3 hari, nominal harus sama |
| OQ-DASH-04 | Apakah dashboard butuh ekspor (PDF/XLSX) per tab? | FD-16 | XLSX dulu, sesuai FDD-09 |
| OQ-DASH-05 | Kesegaran data: real-time per posting, atau snapshot berkala (mis. setiap 15 menit)? | QD-008, NFR-018 | Real-time untuk saldo, snapshot untuk laporan besar |

---

## 6. Langkah berikutnya

1. Jawab OQ-DASH-01 (platform). Bila Frappe/ERPNext dipilih, buat analisis pemetaan rancangan ke fitur bawaan ERPNext beserta kustomisasi yang dibutuhkan, dan revisi model multi-tenant (K28) serta ERD.
2. Setujui koreksi G-01 sampai G-18 dan spesifikasi §4.
3. Terapkan ke baseline: FR-053–FR-055 ke SRS dan RTM, SCR-35 dan FD dashboard ke FSD, user story ke User Stories, dan catat di `Daftar-Versi-Dokumen_DOC-14.md`.
4. Opsional: perbarui mockup acuan agar mencerminkan koreksi tingkat Tinggi (G-02, G-03, G-04, G-06, G-08), sehingga bisa langsung dipakai tim build.

## 7. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2 Desember 2026 | Versi awal: kesesuaian konsep, 18 temuan kesenjangan, spesifikasi dashboard SCR-35, FR-053–FR-055 draft, pertanyaan OQ-DASH-01–05. |
| 1.0 | 2 Desember 2026 | Disetujui. D-ORG-10 (monolith custom, ERPNext/Odoo sebagai acuan perilaku, modul inti ERP di core yang sama) dan D-ORG-11 (semua koreksi dan usulan OQ-DASH diterima). Status koreksi dan alokasi ID (§0). OQ-DASH-01–05 tertutup. |
| 1.1 | 3 Desember 2026 | Catatan bahwa mockup kedua (ISYKARIMAN GROUP) diselaraskan di `Penyelarasan-Mockup_DOC-16.md` v1.0 (D-ORG-12–15, OQ-IKG-01–06). Istilah BDO diganti Sub BU. Spesifikasi SCR-35 tidak berubah. |
| 1.2 | 5 Desember 2026 | Catatan v1.2: tingkat Sub BU dan role `SUB_BU_CONTROLLER` dihapus (D-ORG-16). Tujuan sistem, kesesuaian konsep §1–§2, tata letak §4.1 (pohon, kolom laporan, dimensi GL), perilaku per role §4.2, dan FR-053 disesuaikan. |
| 1.2.1 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Dokumen terkait, termasuk versi mockup); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 1.2.2 | 17 Desember 2026 | §4.2: CFO Grup digabung ke Treasury / Finance Grup (DOC-14 §3.69). |
| 1.2.3 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). |
