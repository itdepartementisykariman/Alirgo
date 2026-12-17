# Laporan dan dashboard (M5, M10)

| | |
|---|---|
| Status | **Sebagian.** Laporan keuangan per PT siap dibangun. Bagian bank di dashboard menunggu M11, dan laporan per Cabang menunggu keputusan |
| Milestone | M5, M10. M5 butuh M3 (voucher dan GL), serta M6 untuk SCR-19. M10 butuh M5 dan M9 (struktur organisasi, scope baca), serta M7 dan M11 untuk sebagian isinya |
| Cakupan | FD-15, FD-16, FD-28, FD-29 |
| Kebutuhan | FR-028 … (lihat tabel Kebutuhan) |
| Selesai bila | **M5:** Trial Balance seimbang. Drill-down sampai voucher. Total ekspor = tampilan.<br>**M10:** Total setiap node = jumlah anaknya. Neraca seimbang di setiap node. Uji akses negatif scope BU/Project lulus (NFR-017). Dashboard SCR-35 menampilkan KPI dengan pembanding periode sebelumnya, Neraca YTD per tanggal, dan label laporan manajemen. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/laporan) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Laporan dan drill-down | Siap dibangun | SCR-19 setelah M6 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)). Filter per Cabang ditahan ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Ekspor | Siap dibangun | Tambah kolom di `REPORT_EXPORT_JOB` sebelum dipakai laporan berjenjang dan dashboard ([terbuka 13](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Laporan berjenjang dan scope baca | **Sebagian** | Neraca, Laba Rugi, Neraca Saldo, Buku Besar, dan matriks siap. "Bank & Rekening Koran" menunggu M11 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)). Hak membuka voucher belum pasti ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)) |
| D. Dashboard Konsol Grup | **Sebagian** | Tab 1, Tab 3, dan KPI laba rugi siap. Tab 2 dan KPI bank menunggu M11 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)) |

**Di luar modul ini:** saldo akun di layar COA, SCR-04 ([akun-dimensi](../akun-dimensi/spec.md), FD-31); rekonsiliasi dan mesin pencocokan rekening koran ([bank](../bank/spec.md), M11); laporan stok dan nilai persediaan, SCR-55 ([stok](../stok/spec.md), M16); tutup buku ([tutup-buku](../tutup-buku/spec.md), M7). Laporan penjualan dan pembelian belum punya layar ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)). Definisi laporan kustom, SCR-26, adalah P1 ([terbuka 7](terbuka.md#3-pertentangan-antar-dokumen)). Laporan arus kas ([terbuka 11](terbuka.md#3-pertentangan-antar-dokumen)) dan konsolidasi dengan eliminasi (OQ-FIN-21) tidak dibangun.

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-028 | P0 | Sistem menyediakan General Ledger dan Trial Balance dengan filter Company, rentang tanggal/periode, akun, Cost Center, dimensi, dan mata uang sesuai data. |
| FR-029 | P0 | Sistem menyediakan Profit and Loss dan Balance Sheet yang dipetakan dari COA atau konfigurasi laporan yang disetujui. |
| FR-030 | P0 | Sistem menyediakan drill-down dari agregat laporan ke akun, GL entry, voucher, dan sumber sesuai izin. |
| FR-031 | P1 | Laporan manajemen dapat dikelompokkan atau difilter berdasarkan Cost Center dan Accounting Dimensions. |
| FR-032 | P1 | Ekspor laporan harus mengikuti filter, scope akses, zona waktu/tanggal, format angka, serta kebijakan data tenant. |
| FR-043 | P0 | Laporan standar (Neraca, Laba Rugi, Neraca Saldo, Buku Besar) tersedia per node manajemen dan per porsi PT–Project, dengan drill-down sampai jurnal. |
| FR-044 | P0 | Scope akses baca per node manajemen: pengguna melihat node dan turunannya, tidak ke atas. Mutasi rekening koran milik project di luar scope disamarkan. |
| FR-053 | P0 | Group Dashboard (SCR-35) dengan pohon Organisasi › BU › Project (› sub-project) › PT, toggle PT multi-project (porsi per project atau konsolidasi lintas project), KPI, dan tiga tab (laporan, rekonsiliasi, GL). Isi dan aksi mengikuti role scope; aksi rekonsiliasi hanya untuk Treasury Grup. Node Project ke atas diberi label laporan manajemen. |
| FR-054 | P0 | KPI dan periode dashboard: Laba Rugi = mutasi dalam rentang (bulan, YTD, rentang bebas); Neraca dan saldo kas = saldo kumulatif per tanggal akhir; pembanding = periode sebelumnya; waktu data ditampilkan. |
| FR-055 | P1 | Pencocokan rekening koran berbasis aturan: nominal sama, tanggal ± 3 hari, rekening sama; mendukung 1:N dan N:1 dengan total sama; usulan kandidat dikonfirmasi Treasury Grup. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-16 | General Ledger | Buku Besar | Reports › General Ledger | FD-15 |
| SCR-17 | Trial Balance | Neraca Saldo | Reports › Trial Balance | FD-15 |
| SCR-18 | Profit & Loss and Balance Sheet | Laba Rugi & Neraca | Reports › Profit & Loss and Balance Sheet | FD-15 |
| SCR-19 | Dimension Analysis | Analisis Dimensi | Reports › Dimension Analysis | FD-15 |
| SCR-20 | My Exports | Ekspor Saya | Reports › My Exports | FD-16 |
| SCR-33 | Hierarchical Reports | Laporan Berjenjang | Reports › Hierarchical Reports | FD-28 |
| SCR-35 | Group Dashboard | Dashboard Grup | Home › Group Dashboard | FD-29 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `report.view` | Menjalankan laporan dan drill-down | `FIN_ADMIN`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `FINANCE_OFFICER` |
| `report.export` | Mengekspor laporan | `FIN_ADMIN`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `FINANCE_OFFICER` |

Server memeriksa **permission**, bukan nama role.

---

## A. Laporan dan drill-down (SCR-16 s.d. SCR-19)

_FD-15_

**Referensi:** FR-028–FR-031, BR-013, SD-07.

**Filter bersama:** Company aktif, rentang tanggal atau periode, akun (termasuk turunan), Cost Center (termasuk turunan), dimensi (pemilih tag, multi-nilai, termasuk turunan), tipe voucher, status = POSTED (tetap). [⚠1](terbuka.md#1-keputusan-yang-memblokir) [⚠4](terbuka.md#3-pertentangan-antar-dokumen) [⚠5](terbuka.md#3-pertentangan-antar-dokumen)

| Laporan | Kolom/isi | Catatan |
|---|---|---|
| General Ledger (SCR-16) | Per akun: saldo awal; baris tanggal posting, nomor voucher, tipe, deskripsi, Cost Center, dimensi, debit, kredit, saldo berjalan; saldo akhir | Klik nomor voucher → Voucher form |
| Trial Balance (SCR-17) | Akun (hierarki), saldo awal D/K, mutasi D/K, saldo akhir D/K; total | Opsi tampilkan saldo nol, tingkat hierarki; total debit = total kredit |
| Laba Rugi (SCR-18) | Hierarki akun INCOME/EXPENSE, nilai periode, laba/rugi bersih [⚠7](terbuka.md#3-pertentangan-antar-dokumen) [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) | Perbandingan periode sebelumnya P1 |
| Neraca (SCR-18) | Hierarki ASSET/LIABILITY/EQUITY per tanggal, termasuk laba berjalan tahun ini [⚠7](terbuka.md#3-pertentangan-antar-dokumen) [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) | Aset = Liabilitas + Ekuitas + laba berjalan |
| Dimension Analysis (SCR-19) | Pivot: baris = nilai dimensi/Cost Center; kolom = akun atau kelompok akun; nilai = mutasi [⚠1](terbuka.md#1-keputusan-yang-memblokir) [⚠3](terbuka.md#2-ketergantungan-antar-milestone) | Total dapat direkonsiliasi ke Trial Balance tanpa filter (AC-031b) |

**Rantai drill-down:** angka laporan → daftar GL entry (filter sama) → Voucher form → dokumen sumber (bila user memiliki izin di modul operasional ERP; bila tidak, hanya referensi sumber yang tampil).

| Aturan | Deskripsi |
|---|---|
| R-15.1 | Setiap tingkat drill-down mempertahankan filter Company/periode/dimensi. |
| R-15.2 | Laporan yang melebihi batas waktu interaktif diarahkan ke ekspor latar belakang dengan pemberitahuan (bukan hasil terpotong). |
| R-15.3 | Angka ditampilkan sesuai presisi setup; total tidak dibulatkan ulang. |

## B. Ekspor (SCR-20)

_FD-16_

**Referensi:** FR-032, NFR-012, FDD-09.

| Aturan | Deskripsi |
|---|---|
| R-16.1 | Tombol **Ekspor** pada setiap laporan membuat job; status tampil di My Exports (QUEUED, RUNNING, COMPLETED, FAILED, EXPIRED). [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-16.2 | File memuat header: nama laporan, Company, filter, dibuat oleh, waktu pembuatan, presisi; dan baris total yang sama dengan tampilan. |
| R-16.3 | File hanya dapat diunduh oleh peminta; kedaluwarsa 7 hari. |
| R-16.4 | Scope Company dievaluasi saat job dibuat dan dijalankan; bila akses dicabut, job gagal dengan pesan izin. [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |

## C. Laporan berjenjang dan scope baca (SCR-33)

_FD-28_

**Referensi:** FR-042–FR-044, BR-019, BR-020, NFR-017, NFR-018, D-ORG-01, D-ORG-04, D-ORG-17, SD-09.

**Node switcher:** pengguna memilih node dalam scope-nya. Isi laporan untuk setiap jenis node:

| Node | Isi laporan |
|---|---|
| Organisasi / BU | Gabungan semua PT, filter `project ∈ turunan(node)`; tidak ada subtotal Sub BU (D-ORG-16) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Project | Gabungan semua PT yang ditugaskan, filter `project ∈ {node beserta sub-project-nya}` (R-22.8) [⚠6](terbuka.md#3-pertentangan-antar-dokumen) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| PT utuh | Buku besar Company, semua project (laporan statutory PT) |
| Porsi PT di satu project | GL Company, filter `project = X` |

**Laporan tersedia:** Ringkasan (KPI dan rincian per anak node), Neraca, Laba Rugi, Neraca Saldo, Buku Besar, Matriks PT × Project, Bank & Rekening Koran (ringkas per rekening dalam scope). Setiap laporan Neraca/Laba Rugi dapat menampilkan kolom per anak node dan total. [⚠3](terbuka.md#2-ketergantungan-antar-milestone)

| Aturan | Deskripsi |
|---|---|
| R-28.1 | Total node = jumlah anak-anaknya; Neraca setiap node seimbang (konsekuensi BR-017). [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-28.2 | Scope baca ORG_UNIT berlaku untuk layar, drill-down, ekspor, dan job; data di luar scope tidak dihitung dan tidak dapat diakses langsung (NFR-017, ACC-VAL-014). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-28.3 | Data PT yang ikut project di luar scope hanya dihitung sebatas porsi project dalam scope; layar menampilkan keterangan bahwa sebagian project PT berada di luar scope. |
| R-28.4 | Laporan tingkat Project ke atas berlabel "Laporan manajemen, belum dieliminasi antar-PT" (BR-020); nilai antar-PT dapat difilter memakai penanda PT lawan (FR-048). [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| R-28.5 | Laporan menampilkan status kelengkapan: jumlah PT terkait yang periodenya sudah CLOSED dan rekonsiliasinya SIGNED. [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| R-28.6 | Finance PT (scope Company) melihat seluruh project PT-nya, tetapi tidak melihat laporan gabungan Project/BU (D-ORG-09). |
| R-28.7 | Laporan tingkat Organisasi untuk seluruh PT memakai saldo agregat per (Company, periode, akun, project) agar memenuhi NFR-018; bila melebihi batas interaktif, dialihkan ke ekspor (R-15.2). [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-28.8 | PT tampil sebagai dimensi laporan yang terisi otomatis dari header voucher (Company), tidak diisi pengguna (D-ORG-17). Setiap laporan berjenjang dapat difilter per PT, per project, per BU, dan kombinasinya (mis. BU 2 × PT C1a, atau Project "Sub BU 2.1 - Project C1" × PT C1a), tetap dibatasi scope baca (R-28.2). |

## D. Dashboard Konsol Grup (SCR-35)

_FD-29_

**Referensi:** FR-053–FR-055, FR-043, FR-044, FR-046, FR-047, BR-017, BR-020, BR-021, NFR-017, NFR-018, D-ORG-10, D-ORG-11, `Analisis-Dashboard-Grup_DOC-15.md` §4. Acuan tampilan: `reference/user_mockup_frappe_erp_accounting_project_pt_traceability_dashboard.html`. Prototipe perilaku: `Mockup-Organisasi-dan-Accounting.html`.

**Tata letak:**

| Area | Isi |
|---|---|
| Header | Nama modul, pemilih role scope (hanya role milik pengguna), periode, mata uang, waktu data ("Data per ...") |
| Panel kiri | Pohon Organisasi › BU › Project (› sub-project) › PT mulai dari node scope pengguna, legenda tingkat, badge PT multi-project / lintas BU, toggle **Mode PT Multi-Project** (porsi per project atau konsolidasi lintas project), catatan isolasi |
| Konteks | Breadcrumb (node di atas scope terkunci), nama node, badge tingkat, hak akses aktif, jumlah rekening, label laporan manajemen, status kelengkapan tutup buku |
| KPI | Pendapatan, Beban & HPP, Laba/(Rugi) bersih + margin, Saldo kas & bank + item rekonsiliasi, Peringatan saldo project |
| Tab 1 Laporan | Laba Rugi / Neraca dengan kolom per anak node + Total; klik akun → Buku Besar terfilter |
| Tab 2 Rekonsiliasi | Kartu rekening dan tabel rekening koran vs jurnal bank [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| Tab 3 Buku Besar | Jurnal berpasangan dengan BU › Project, PT, rekening, debit, kredit, penanda antar-PT |

**Perilaku per role:**

| Role | Pohon dimulai dari | Tab Laporan | Tab Rekonsiliasi | Tab Buku Besar |
|---|---|---|---|---|
| `GROUP_TREASURY` | Organisasi | Semua node | Impor, cocokkan, buat jurnal dari mutasi, ajukan, tandatangani (sesuai CFG-P01–P03) | Semua |
| CFO Grup (scope Organisasi) [⚠10](terbuka.md#3-pertentangan-antar-dokumen) | Organisasi | Semua node | Lihat; dapat menandatangani bila ditunjuk sebagai penanda tangan (SOD-09) | Semua |
| `BU_HEAD` [⚠9](terbuka.md#3-pertentangan-antar-dokumen) | BU sendiri | BU dan turunannya | Lihat saja; mutasi project di luar BU disamarkan | Turunan BU |
| `PROJECT_FINANCE` [⚠9](terbuka.md#3-pertentangan-antar-dokumen) | Project sendiri (bila beberapa scope: setiap project dalam scope sebagai akar) | Project, sub-project, dan porsi PT di dalamnya | Lihat saja | Porsi PT di project dalam scope |
| Finance PT (scope Company) | PT sendiri | Toggle porsi atau PT utuh | Lihat hasil rekonsiliasi PT sendiri | Seluruh buku PT |

**KPI:**

| KPI | Rumus | Periode | Pembanding |
|---|---|---|---|
| Total Pendapatan | Σ (kredit − debit) akun pendapatan | Rentang terpilih | Periode sebelumnya dengan panjang sama [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Total Beban & HPP | Σ (debit − kredit) akun beban dan HPP | Rentang terpilih | Periode sebelumnya |
| Laba / (Rugi) Bersih | Pendapatan − Beban; Margin = Laba ÷ Pendapatan | Rentang terpilih | Periode sebelumnya |
| Saldo Kas & Bank | Σ saldo akun kas dan bank | Per tanggal akhir | Tanggal akhir periode sebelumnya |
| Item rekonsiliasi [⚠3](terbuka.md#2-ketergantungan-antar-milestone) | Mutasi UNMATCHED + jurnal bank belum muncul di rekening koran | Per tanggal akhir | — |
| Peringatan saldo project [⚠3](terbuka.md#2-ketergantungan-antar-milestone) | Jumlah (rekening, project) di bawah CFG-P04 atau negatif | Per tanggal akhir | — |

**Periode:**

| Pilihan | Laba Rugi | Neraca |
|---|---|---|
| Bulan | Mutasi 1–akhir bulan | Saldo per akhir bulan |
| YTD [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) | Mutasi awal tahun buku s.d. akhir bulan terpilih | Saldo per akhir bulan terpilih |
| Rentang bebas | Mutasi dalam rentang | Saldo per tanggal akhir rentang [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |

| Aturan | Deskripsi |
|---|---|
| R-29.1 | Isi, angka, dan aksi dashboard mengikuti scope pengguna di server (R-28.2, NFR-017). Total setiap kolom anak = total node (R-28.1). |
| R-29.2 | Aksi rekonsiliasi (impor, cocokkan, buat jurnal dari mutasi, ajukan, tandatangani) hanya untuk `GROUP_TREASURY` dan penanda tangan yang ditunjuk; role lain melihat status saja (BR-021, ACC-VAL-014). |
| R-29.3 | Pencocokan otomatis hanya untuk pasangan dengan **nominal sama**, rekening sama, dan selisih tanggal ≤ 3 hari (toleransi dari CFG-Q04). Mutasi dengan nominal berbeda tidak pernah otomatis MATCHED; selisihnya ditampilkan sebagai usulan (FR-055). [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| R-29.4 | Pencocokan 1:N dan N:1 diizinkan bila total kedua sisi sama, dan wajib dikonfirmasi Treasury Grup. |
| R-29.5 | Status baris rekening koran hanya MATCHED, UNMATCHED, atau IGNORED (dengan alasan). Project adalah atribut yang diturunkan dari jurnal yang dicocokkan, kode referensi project, atau dipilih saat jurnal dibuat dari mutasi. Mutasi yang belum cocok tampil "project belum diketahui" dengan usulan alokasi (R-BANK-04). |
| R-29.6 | Neraca disusun dari jurnal seimbang; indikator "Seimbang" dihitung dari data. Tidak ada akun penyeimbang yang dihitung dari selisih aset dan kewajiban. Neraca lengkap: aset lancar dan tidak lancar, Rekening antar-project, piutang/utang antar-PT, kewajiban, ekuitas (modal per project, laba ditahan, laba periode berjalan). [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-29.7 | Laba Rugi = mutasi dalam rentang; Neraca dan saldo kas = saldo kumulatif per tanggal akhir, termasuk saldo awal. YTD tidak boleh dihitung dengan mengalikan atau menjumlahkan Neraca bulanan (FR-054). |
| R-29.8 | Node Project ke atas menampilkan label "Laporan manajemen, belum dieliminasi antar-PT" di layar dan ekspor (BR-020). Transaksi antar-PT dapat difilter memakai penanda PT lawan (FR-048). |
| R-29.9 | Header menampilkan waktu data. Saldo diperbarui real-time di transaksi posting; laporan besar memakai snapshot berkala dengan waktu snapshot ditampilkan (D-ORG-11, NFR-018). [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-29.10 | Toggle Mode PT Multi-Project: nonaktif = porsi PT di project terpilih; aktif = PT utuh dengan kolom per project dalam scope pengguna. Porsi di luar scope tidak dihitung (R-28.3). |
| R-29.11 | Mutasi rekening bersama yang tertaut ke project di luar scope disamarkan; mutasi yang belum tertaut hanya terlihat oleh scope yang mencakup seluruh PT (FR-044). |
| R-29.12 | Kartu rekening menampilkan saldo rekening koran, saldo buku, selisih, jumlah item rekonsiliasi, project pemakai, saldo per project dengan ACC-WARN-001/002, dan status tanda tangan periode. [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| R-29.13 | Nomor voucher selalu ditampilkan bersama PT, karena nomor unik per PT (VN-001). |
| R-29.14 | Ekspor per tab dalam XLSX (FDD-09), mengikuti scope dan label yang sama. [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-29.15 | Komponen tampilan produksi mengikuti design system aplikasi monolith; mockup acuan hanya acuan tata letak (G-17). |

---

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Ekspor selesai | Peminta | In-app |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| ACC-WARN-001 | Saldo project di rekening bersama di bawah batas CFG-P04 | "Saldo {project} di rekening {rekening} tinggal {saldo}, di bawah batas {batas}." |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-028a | FR-028, P0 | Given filter Company/periode/account/dimensi valid, when laporan dijalankan, then hasil hanya memuat baris dalam scope dan filter tersebut. |
| AC-028b | FR-028, P0 | Given Trial Balance mencakup akun dan periode yang sama, when total debit/kredit dibandingkan, then hasil seimbang sesuai aturan. |
| AC-029a | FR-029, P0 | Given pemetaan COA valid, when laporan dijalankan, then saldo akun dikelompokkan ke baris laporan yang telah disetujui. [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-029b | FR-029, P0 | Given nilai baris laporan dipilih, when ditelusuri, then sumber saldo dapat direkonsiliasi ke GL entries. |
| AC-030a | FR-030, P0 | Given nilai agregat dipilih, when drill-down dilakukan, then filter Company/periode dan akses tetap dipertahankan pada setiap tingkat. |
| AC-030b | FR-030, P0 | Given tidak ada akses terhadap dokumen sumber, when drill-down melewati batas izin, then detail sensitif disembunyikan atau akses ditolak. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-031a | FR-031, P1 | Given nilai dimensi dipilih, when laporan dijalankan, then hanya transaksi yang cocok disertakan. |
| AC-031b | FR-031, P1 | Given seluruh nilai dimensi dipilih, when total dibandingkan ke laporan tanpa filter, then total sama sesuai definisi laporan. |
| AC-032a | FR-032, P1 | Given laporan dengan filter tertentu diekspor, when file dibuka, then filter, tanggal, angka, dan total sesuai hasil laporan. |
| AC-032b | FR-032, P1 | Given pengguna tidak berwenang terhadap suatu Company, when export dibuat, then data Company tersebut tidak ada pada file. |
| AC-043a | FR-043, P0 | Given laporan sebuah BU, when dibandingkan dengan jumlah laporan project di bawahnya, then totalnya sama. |
| AC-043b | FR-043, P0 | Given laporan node mana pun, when Neraca dijalankan, then Neraca seimbang dan setiap angka dapat di-drill sampai jurnal. |
| AC-043c | FR-043, P0 | Given laporan Project ke atas, when ditampilkan atau diekspor, then diberi label "laporan manajemen, belum dieliminasi". [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-044a | FR-044, P0 | Given pengguna scope BU 2, when meminta laporan BU 3 atau Organisasi lewat UI, API, atau ekspor, then akses ditolak. |
| AC-044b | FR-044, P0 | Given PT di BU 2 juga ikut project di BU 3, when Kepala BU 2 membuka PT tersebut, then porsi project BU 3 tidak dihitung dan mutasi rekening korannya disamarkan. |
| AC-053a | FR-053, P0 | Given pengguna scope BU 2, when membuka SCR-35, then pohon dimulai dari BU 2, node di atasnya tampil terkunci, dan total setiap kolom anak sama dengan total node. |
| AC-053b | FR-053, P0 | Given pengguna selain Treasury Grup, when membuka tab rekonsiliasi, then tombol impor, cocokkan, buat jurnal, ajukan, dan tanda tangan tidak tersedia, dan pemanggilan langsung lewat API ditolak (ACC-VAL-014). |
| AC-053c | FR-053, P0 | Given node Project, BU, atau Organisasi dipilih, when laporan ditampilkan atau diekspor, then tampil label "Laporan manajemen, belum dieliminasi antar-PT". |
| AC-053d | FR-053, P0 | Given PT yang ikut beberapa project dan toggle PT multi-project aktif, when node PT dipilih, then laporan menampilkan PT utuh dengan kolom per project dalam scope pengguna; porsi di luar scope tidak dihitung. |
| AC-053e | FR-053, P0 | Given mutasi rekening bersama milik project di luar scope, when ditampilkan, then mutasi disamarkan. |
| AC-054a | FR-054, P0 | Given periode YTD Januari–November, when Neraca dijalankan, then nilainya sama dengan Neraca per 30 November (saldo per tanggal), bukan penjumlahan Neraca bulanan. |
| AC-054b | FR-054, P0 | Given periode November, when KPI Pendapatan ditampilkan, then KPI menampilkan nilai November dan selisih terhadap Oktober (periode sebelumnya dengan panjang sama). [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-054c | FR-054, P0 | Given dashboard dibuka, when header dilihat, then tampil waktu data ("Data per ...") dan jumlah PT dalam node yang sudah tutup buku untuk periode itu. |
| AC-054d | FR-054, P0 | Given Neraca node mana pun, when dihitung, then indikator "Seimbang" berasal dari data jurnal; tidak ada akun penyeimbang yang dihitung dari selisih aset dan kewajiban. |
| AC-055a | FR-055, P1 | Given mutasi dan jurnal bank dengan nominal sama, rekening sama, dan selisih tanggal ≤ 3 hari, when pencocokan otomatis dijalankan, then keduanya berstatus MATCHED. [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| AC-055b | FR-055, P1 | Given mutasi dengan nominal berbeda dari kandidat jurnal, when pencocokan otomatis dijalankan, then mutasi tetap UNMATCHED dan selisihnya ditampilkan sebagai usulan untuk ditindaklanjuti. |
| AC-055c | FR-055, P1 | Given satu jurnal dibayar dengan beberapa mutasi (atau sebaliknya) dengan total sama, when Treasury Grup mengonfirmasi usulan 1:N atau N:1, then semua baris terkait berstatus MATCHED. |
| AC-055d | FR-055, P1 | Given pengguna selain Treasury Grup, when menjalankan pencocokan, then ditolak (ACC-VAL-014). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-013 | Saldo laporan dihitung hanya dari posting efektif; draft/rejected/cancelled tidak ikut saldo GL. Reversal tercermin sesuai tanggal posting reversal yang sah. |
| BR-014 | Nilai dimensi dan Cost Center harus memenuhi scope Company/tenant serta tanggal efektif jika aturan validitas berbasis tanggal diberlakukan. |
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-019 | Scope ORG_UNIT memberi hak baca laporan saja. Hak transaksi tetap per Company. Pengecualian: rekonsiliasi bank di scope Organisasi (BR-021). |
| BR-020 | Laporan Project ke atas diberi label "laporan manajemen" sampai eliminasi antar-PT tersedia. |
| BR-021 | Rekonsiliasi semua rekening bank semua PT dilakukan dan ditandatangani oleh role di scope Organisasi. |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-Q04 | Aturan pencocokan otomatis rekening koran | Nominal sama + tanggal ± 3 hari + referensi bila ada — **Ditetapkan (7 Des 2026, penerapan usulan)** |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-15, FD-16, FD-28, FD-29 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
