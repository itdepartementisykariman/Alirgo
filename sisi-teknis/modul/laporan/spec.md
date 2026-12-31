# Laporan dan dashboard (M5, M10)

| | |
|---|---|
| Status | **Sebagian.** Laporan keuangan per PT, termasuk Arus Kas (FR-067, DOC-25 K79), siap dibangun. Bagian bank di dashboard menunggu M11, dan laporan per cabang memakai filter project, karena cabang = sub-project (DOC-25 K27) |
| Milestone | M5, M10. M5 butuh M3 (voucher dan GL), serta M6 untuk SCR-19. M10 butuh M5 dan M9 (struktur organisasi, scope baca), serta M7 dan M11 untuk sebagian isinya |
| Cakupan | FD-15, FD-16, FD-28, FD-29 |
| Kebutuhan | FR-028–FR-032, FR-043, FR-044, FR-053–FR-055, FR-067 |
| Selesai bila | **M5:** Trial Balance seimbang. Saldo akhir Arus Kas = kas dan bank di Neraca (FR-067). Drill-down sampai voucher. Total ekspor = tampilan.<br>**M10:** Total setiap node = jumlah anaknya. Neraca seimbang di setiap node. Uji akses negatif scope BU/Project lulus (NFR-017). Dashboard SCR-35 menampilkan KPI dengan pembanding periode sebelumnya, Neraca YTD per tanggal, dan label laporan manajemen. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/laporan) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Laporan dan drill-down | Siap dibangun | Laba Rugi dan Neraca sudah memisahkan jurnal penutup tahun (R-15.4, R-15.5, DOC-25 K78). SCR-19 setelah M6 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)). Laporan per cabang = filter project beserta turunannya (DOC-25 K27) |
| A2. Arus Kas (tab SCR-18 dan SCR-33) | Siap dibangun | Metode langsung (R-15.6–R-15.14). Diputuskan tim proyek (DOC-25 K98), terbuka untuk koreksi Accounting dan auditor (TA-51). Tanda akun di DOC-10 §2.D.2. Pembayaran faktur baru terbagi menurut isi fakturnya setelah M12 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)) |
| B. Ekspor | Siap dibangun | FR-032 naik menjadi P0 (DOC-25 K61). Tambah kolom di `REPORT_EXPORT_JOB` sebelum dipakai laporan berjenjang dan dashboard ([terbuka 13](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Laporan berjenjang dan scope baca | **Sebagian** | Neraca, Laba Rugi, Arus Kas, Neraca Saldo, Buku Besar, dan matriks siap. "Bank & Rekening Koran" menunggu M11 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)). Hak membuka voucher belum pasti ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)) |
| D. Dashboard Konsol Grup | **Sebagian** | Tab 1, Tab 3, dan KPI laba rugi siap. Tab 2 dan KPI bank menunggu M11 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)) |

**Di luar modul ini:** saldo akun di layar COA, SCR-04 ([akun-dimensi](../akun-dimensi/spec.md), FD-31); rekonsiliasi dan mesin pencocokan rekening koran ([bank](../bank/spec.md), M11); laporan stok dan nilai persediaan, SCR-55 ([stok](../stok/spec.md), M16); tutup buku dan tutup tahun ([tutup-buku](../tutup-buku/spec.md), M7); laporan unit properti RPT-OPS-22–25, SCR-73 ([penjualan-unit](../penjualan-unit/spec.md), M18). Laporan penjualan dan pembelian belum punya layar ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)). Definisi laporan kustom, SCR-26, adalah P1 (FDD-08). Perkiraan kas, arus kas metode tidak langsung, dan pembanding periodenya menyusul (R-15.14). Konsolidasi dengan eliminasi antar-PT menyusul setelah go-live (DOC-25 K23); laporan gabungan berlabel "belum dieliminasi antar-PT".

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-028 | P0 | Sistem menyediakan General Ledger dan Trial Balance dengan filter Company, rentang tanggal/periode, akun, Cost Center, dimensi, dan mata uang sesuai data. |
| FR-029 | P0 | Sistem menyediakan Profit and Loss dan Balance Sheet yang dipetakan dari COA atau konfigurasi laporan yang disetujui. Neraca memuat laba tahun lalu yang belum ditutup, sehingga seimbang sebelum tahun lalu ditutup (DOC-25 K78). |
| FR-030 | P0 | Sistem menyediakan drill-down dari agregat laporan ke akun, GL entry, voucher, dan sumber sesuai izin. |
| FR-031 | P1 | Laporan manajemen dapat dikelompokkan atau difilter berdasarkan Cost Center dan Accounting Dimensions. |
| FR-032 | P0 | Ekspor laporan harus mengikuti filter, scope akses, zona waktu/tanggal, format angka, serta kebijakan data tenant. Berlaku untuk laporan yang tersedia saat go-live, termasuk umur piutang dan utang (29 Des 2026, DOC-25 K61); daftarnya di DOC-09 R-16.5. |
| FR-043 | P0 | Laporan standar (Neraca, Laba Rugi, Arus Kas, Neraca Saldo, Buku Besar) tersedia per node manajemen dan per porsi PT–Project, dengan drill-down sampai jurnal. |
| FR-044 | P0 | Scope akses baca per node manajemen: pengguna melihat node dan turunannya, tidak ke atas. Mutasi rekening koran milik project di luar scope disamarkan. |
| FR-053 | P0 | Group Dashboard (SCR-35) dengan pohon Organisasi › BU › Project (› sub-project) › PT, toggle PT multi-project (porsi per project atau konsolidasi lintas project), KPI, dan tiga tab (laporan, rekonsiliasi, GL). Isi dan aksi mengikuti role scope; aksi rekonsiliasi hanya untuk Treasury Grup. Node Project ke atas diberi label laporan manajemen. |
| FR-054 | P0 | KPI dan periode dashboard: Laba Rugi = mutasi dalam rentang (bulan, YTD, rentang bebas); Neraca dan saldo kas = saldo kumulatif per tanggal akhir; pembanding = periode sebelumnya; waktu data ditampilkan. |
| FR-055 | P1 | Pencocokan rekening koran berbasis aturan: nominal sama, tanggal ± 3 hari, rekening sama; usulan kandidat, termasuk 1:N dan N:1 dengan total sama, dikonfirmasi Treasury Grup. Pencocokan 1:N dan N:1 secara manual ada di FR-046 (P0, DOC-25 K59). |
| FR-067 | P0 | Laporan Arus Kas aktual dengan metode langsung (BREQ-028, DOC-25 K13, K79), per PT, unit bisnis, project, dan cabang. Uang masuk dan keluar dikelompokkan ke Operasi, Investasi, dan Pendanaan menurut tanda akun lawannya. Pindah dana antar-rekening PT yang sama tidak dihitung. Uang yang belum dikelompokkan tetap tampil dengan peringatan. |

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
| `report.view` | Menjalankan laporan dan drill-down | `FIN_ADMIN`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `BU_APPROVER`, `FINANCE_OFFICER` |
| `report.export` | Mengekspor laporan | `FIN_ADMIN`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `BU_APPROVER`, `FINANCE_OFFICER` |

Server memeriksa **permission**, bukan nama role. `BU_APPROVER` (DBO) membaca laporan untuk BU atau project yang dipegangnya (DOC-25 K77).

---

## A. Laporan dan drill-down (SCR-16 s.d. SCR-19)

_FD-15_

**Referensi:** FR-028–FR-031, BR-013, SD-07.

**Filter bersama:** Company aktif, rentang tanggal atau periode, akun (termasuk turunan), Cost Center (termasuk turunan), dimensi (pemilih tag, multi-nilai, termasuk turunan), tipe voucher, status = POSTED dan REVERSED (tetap; R-10.4). [⚠5](terbuka.md#3-pertentangan-antar-dokumen)

| Laporan | Kolom/isi | Catatan |
|---|---|---|
| General Ledger (SCR-16) | Per akun: saldo awal; baris tanggal posting, nomor voucher, tipe, deskripsi, Cost Center, dimensi, debit, kredit, saldo berjalan; saldo akhir | Klik nomor voucher → Voucher form |
| Trial Balance (SCR-17) | Akun (hierarki), saldo awal D/K, mutasi D/K, saldo akhir D/K; total | Opsi tampilkan saldo nol, tingkat hierarki, dan sertakan jurnal penutup tahun (default Ya); total debit = total kredit |
| Laba Rugi (SCR-18) | Hierarki akun INCOME/EXPENSE, nilai periode, laba/rugi bersih | Jurnal penutup tahun tidak dihitung (R-15.4). Perbandingan periode sebelumnya P1 |
| Neraca (SCR-18) | Hierarki ASSET/LIABILITY/EQUITY per tanggal, termasuk laba tahun lalu yang belum ditutup dan laba tahun berjalan (R-15.5) | Aset = Liabilitas + Ekuitas + laba tahun lalu yang belum ditutup + laba tahun berjalan |
| Arus Kas (tab di SCR-18, FR-067) | Saldo awal kas dan bank; uang masuk dan keluar per baris di kelompok Operasi, Investasi, dan Pendanaan; Pemindahan antar-project; Belum dikelompokkan; saldo akhir | Metode langsung (R-15.6–R-15.14). Saldo akhir = kas dan bank di Neraca |
| Dimension Analysis (SCR-19) | Pivot: baris = nilai dimensi/Cost Center; kolom = akun atau kelompok akun; nilai = mutasi [⚠3](terbuka.md#2-ketergantungan-antar-milestone) | Total dapat direkonsiliasi ke Trial Balance tanpa filter (AC-031b) |

**Rantai drill-down:** angka laporan → daftar GL entry (filter sama) → Voucher form → dokumen sumber (bila user memiliki izin di modul operasional ERP; bila tidak, hanya referensi sumber yang tampil).

| Aturan | Deskripsi |
|---|---|
| R-15.1 | Setiap tingkat drill-down mempertahankan filter Company/periode/dimensi. |
| R-15.2 | Laporan yang melebihi batas waktu interaktif diarahkan ke ekspor latar belakang dengan pemberitahuan (bukan hasil terpotong). |
| R-15.3 | Angka ditampilkan sesuai presisi setup; total tidak dibulatkan ulang. |
| R-15.4 | Laba Rugi, Analisis Dimensi, dan angka laba rugi di dashboard tidak menghitung jurnal penutup tahun, sehingga angka tahun yang sudah ditutup tetap terbaca (DOC-25 K78). Neraca dan Buku Besar menghitung semua jurnal. |
| R-15.5 | **Laba di Neraca** tampil dalam tiga baris: 3200 Laba ditahan; **Laba tahun lalu yang belum ditutup**, yaitu saldo laba rugi dari tahun buku sebelum tanggal laporan; dan **Laba tahun berjalan**. Kedua baris terakhir dihitung dari jurnal, bukan dari selisih aset dan kewajiban (R-29.6). Berlaku sejak go-live. |
| R-15.6 | **Arus Kas memakai metode langsung** (FR-067, DOC-25 K79). Sumbernya voucher POSTED dan REVERSED yang memiliki baris ke akun BANK atau CASH. Saldo awal ditambah semua baris sama dengan saldo akhir. |
| R-15.7 | **Nilainya sebesar uang yang pindah.** Mutasi kas satu voucher dibagi ke baris lawannya di sisi yang berlawanan, sebanding nilainya. Contoh: D 2110 100 / K bank 97 / K 2135 3 tampil 97 di pembayaran vendor. PPh-nya tampil di baris Pajak saat disetor. PPN yang ikut diterima dari pembeli tampil di baris Pajak saat uangnya masuk (**Usulan**, TA-51). |
| R-15.8 | **Barisnya** dari `cash_flow_line` akun lawan (CFG-D10). Payment Entry yang melunasi Purchase Invoice memakai tanda akun di baris fakturnya, sebanding nilai barisnya; uang muka atas PO memakai jenis barangnya. Dengan begitu aset tetap, bahan dan kontraktor, serta biaya operasional terpisah walaupun semuanya dibayar lewat 2110. Faktur saldo awal tanpa rincian barang memakai tanda akun 2110. Tanpa tanda, uangnya masuk "Belum dikelompokkan" (ACC-WARN-004). [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| R-15.9 | **Pindah dana.** Antar-rekening dan kas kecil di PT yang sama tidak ditampilkan. Baris 1190 tampil sebagai "Pemindahan antar-project" dan nol di tingkat PT: bila rekening project A membayar tagihan project B, pembayaran vendornya tampil di project B. Dana antar-PT tampil di dua baris (DOC-25 K84): "Dipinjamkan ke PT lain" (1130) di Investasi, dan "Dipinjam dari PT lain" (2140) di Pendanaan. Saat dikembalikan, uangnya masuk ke baris yang sama. **Diputuskan tim proyek 31 Des 2026** (DOC-25 K98), terbuka untuk koreksi Accounting dan auditor. |
| R-15.10 | **Pembatalan** (`is_reversal`) mengurangi baris transaksi aslinya. Pengembalian uang ke pembeli bukan pembatalan, dan tampil di baris "Dikembalikan ke pembeli dan pelanggan". |
| R-15.11 | **Saldo awal.** Voucher OPENING menambah saldo awal, bukan uang masuk, walaupun tanggalnya di dalam rentang. Laporan yang rentangnya dimulai sebelum tanggal saldo awal menampilkan catatan bahwa transaksi sebelum tanggal itu tidak ada di sistem. Angka Januari–Maret 2027 ditambahkan Accounting di file ekspor (TA-51). |
| R-15.12 | **Pencocokan.** Saldo akhir dibandingkan dengan saldo akun kas dan bank di Neraca pada tanggal, PT, dan project yang sama. Bila berbeda, laporan tetap tampil dengan ACC-WARN-005. |
| R-15.13 | Tersedia untuk PT, Organisasi, BU, project, cabang (sub-project), dan porsi PT di satu project (FD-28). Jumlah kolom anak sama dengan total node. Klik nilai membuka daftar voucher, lalu voucher dan dokumen sumbernya. |
| R-15.14 | Menyusul (P1): metode tidak langsung, pembanding periode sebelumnya, dan perkiraan kas dengan susunan baris yang sama. |

## B. Ekspor (SCR-20)

_FD-16_

**Referensi:** FR-032, NFR-012, FDD-09.

| Aturan | Deskripsi |
|---|---|
| R-16.1 | Tombol **Ekspor** pada setiap laporan membuat job; status tampil di My Exports (QUEUED, RUNNING, COMPLETED, FAILED, EXPIRED). [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-16.2 | File memuat header: nama laporan, Company, filter, dibuat oleh, waktu pembuatan, presisi; dan baris total yang sama dengan tampilan. |
| R-16.3 | File hanya dapat diunduh oleh peminta; kedaluwarsa 7 hari. |
| R-16.4 | Scope Company dievaluasi saat job dibuat dan dijalankan; bila akses dicabut, job gagal dengan pesan izin. [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-16.5 | Laporan yang dapat diekspor saat go-live (DOC-25 K61, K71, K85): enam laporan akuntansi (Buku Besar, Trial Balance, Laba Rugi, Neraca, Arus Kas, Analisis Dimensi) dan laporan operasional RPT-OPS-01–09, 16, 17, 19–26 (DOC-18 §12). Laporan P1 ditambahkan saat dibangun. [⚠2](terbuka.md#1-keputusan-yang-memblokir) [⚠19](terbuka.md#3-pertentangan-antar-dokumen) |

## C. Laporan berjenjang dan scope baca (SCR-33)

_FD-28_

**Referensi:** FR-042–FR-044, BR-019, BR-020, NFR-017, NFR-018, D-ORG-01, D-ORG-04, D-ORG-17, SD-09.

**Node switcher:** pengguna memilih node dalam scope-nya. Isi laporan untuk setiap jenis node:

| Node | Isi laporan |
|---|---|
| Organisasi / BU | Gabungan semua PT, filter `project ∈ turunan(node)`; tidak ada subtotal Sub BU (D-ORG-16) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Project | Gabungan semua PT yang ditugaskan, filter `project ∈ {node beserta sub-project-nya}` (R-22.8) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| PT utuh | Buku besar Company, semua project (laporan statutory PT) |
| Porsi PT di satu project | GL Company, filter `project = X` |

**Laporan tersedia:** Ringkasan (KPI dan rincian per anak node), Neraca, Laba Rugi, Arus Kas (DOC-25 K79), Neraca Saldo, Buku Besar, Matriks PT × Project, Bank & Rekening Koran (ringkas per rekening dalam scope). Setiap laporan Neraca, Laba Rugi, dan Arus Kas dapat menampilkan kolom per anak node dan total.

| Aturan | Deskripsi |
|---|---|
| R-28.1 | Total node = jumlah anak-anaknya; Neraca setiap node seimbang (konsekuensi BR-017). [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-28.2 | Scope baca ORG_UNIT berlaku untuk layar, drill-down, ekspor, dan job; data di luar scope tidak dihitung dan tidak dapat diakses langsung (NFR-017, ACC-VAL-014). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-28.3 | Data PT yang ikut project di luar scope hanya dihitung sebatas porsi project dalam scope; layar menampilkan keterangan bahwa sebagian project PT berada di luar scope. |
| R-28.4 | Laporan tingkat Project ke atas berlabel "Laporan manajemen, belum dieliminasi antar-PT" (BR-020); nilai antar-PT dapat difilter memakai penanda PT lawan (FR-048). |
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
| R-29.4 | Pencocokan 1:N dan N:1 diizinkan bila total kedua sisi sama, dan wajib dikonfirmasi Treasury Grup. Saat go-live barisnya dipilih manual (R-26.13); usulan pasangan otomatis tetap P1 (FR-055, DOC-25 K59). |
| R-29.5 | Status baris rekening koran hanya MATCHED, UNMATCHED, atau IGNORED (dengan alasan). Project adalah atribut yang diturunkan dari jurnal yang dicocokkan, kode referensi project, atau dipilih saat jurnal dibuat dari mutasi. Mutasi yang belum cocok tampil "project belum diketahui" dengan usulan alokasi (R-BANK-04). |
| R-29.6 | Neraca disusun dari jurnal seimbang; indikator "Seimbang" dihitung dari data. Tidak ada akun penyeimbang yang dihitung dari selisih aset dan kewajiban. Neraca lengkap: aset lancar dan tidak lancar, Rekening antar-project, piutang/utang antar-PT, kewajiban, ekuitas (modal per project, laba ditahan, laba tahun lalu yang belum ditutup, laba tahun berjalan; R-15.5). |
| R-29.7 | Laba Rugi = mutasi dalam rentang, tanpa jurnal penutup tahun (R-15.4); Neraca dan saldo kas = saldo kumulatif per tanggal akhir, termasuk saldo awal. YTD tidak boleh dihitung dengan mengalikan atau menjumlahkan Neraca bulanan (FR-054). |
| R-29.8 | Node Project ke atas menampilkan label "Laporan manajemen, belum dieliminasi antar-PT" di layar dan ekspor (BR-020). Transaksi antar-PT dapat difilter memakai penanda PT lawan (FR-048). |
| R-29.9 | Header menampilkan waktu data. Saldo diperbarui real-time di transaksi posting; laporan besar memakai snapshot berkala dengan waktu snapshot ditampilkan (D-ORG-11, NFR-018). [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-29.10 | Toggle Mode PT Multi-Project: nonaktif = porsi PT di project terpilih; aktif = PT utuh dengan kolom per project dalam scope pengguna. Porsi di luar scope tidak dihitung (R-28.3). |
| R-29.11 | Mutasi rekening bersama yang tertaut ke project di luar scope disamarkan; mutasi yang belum tertaut hanya terlihat oleh scope yang mencakup seluruh PT (FR-044). Pengecualiannya di R-26.6. |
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
| ACC-WARN-004 | Ada uang masuk atau keluar yang belum dikelompokkan (DOC-25 K79) | "{jumlah} transaksi senilai {nilai} belum dikelompokkan, karena akun {kode} belum punya baris arus kas." |
| ACC-WARN-005 | Saldo akhir Arus Kas berbeda dari Neraca | "Saldo akhir arus kas berbeda {selisih} dari kas dan bank di Neraca. Laporkan ke tim IT." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-028a | FR-028, P0 | Given filter Company/periode/account/dimensi valid, when laporan dijalankan, then hasil hanya memuat baris dalam scope dan filter tersebut. |
| AC-028b | FR-028, P0 | Given Trial Balance mencakup akun dan periode yang sama, when total debit/kredit dibandingkan, then hasil seimbang sesuai aturan. |
| AC-029a | FR-029, P0 | Given pemetaan COA valid, when laporan dijalankan, then saldo akun dikelompokkan ke baris laporan yang telah disetujui. |
| AC-029b | FR-029, P0 | Given nilai baris laporan dipilih, when ditelusuri, then sumber saldo dapat direkonsiliasi ke GL entries. |
| AC-029c | FR-029, P0 | Given tahun buku 2027 belum ditutup dan laba 2027 sebesar Rp 150 juta, when Neraca per 31 Januari 2028 dijalankan, then baris "Laba tahun lalu yang belum ditutup" berisi Rp 150 juta dan Neraca seimbang (DOC-25 K78). |
| AC-030a | FR-030, P0 | Given nilai agregat dipilih, when drill-down dilakukan, then filter Company/periode dan akses tetap dipertahankan pada setiap tingkat. |
| AC-030b | FR-030, P0 | Given tidak ada akses terhadap dokumen sumber, when drill-down melewati batas izin, then detail sensitif disembunyikan atau akses ditolak. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-031a | FR-031, P1 | Given nilai dimensi dipilih, when laporan dijalankan, then hanya transaksi yang cocok disertakan. |
| AC-031b | FR-031, P1 | Given seluruh nilai dimensi dipilih, when total dibandingkan ke laporan tanpa filter, then total sama sesuai definisi laporan. |
| AC-032a | FR-032, P0 | Given laporan dengan filter tertentu diekspor, when file dibuka, then filter, tanggal, angka, dan total sesuai hasil laporan. |
| AC-032b | FR-032, P0 | Given pengguna tidak berwenang terhadap suatu Company, when export dibuat, then data Company tersebut tidak ada pada file. |
| AC-032c | FR-032, P0 | Given laporan umur piutang PT A1 per 30 April (RPT-OPS-09) tampil di layar, when diekspor ke XLSX, then file terbentuk dan totalnya sama dengan layar. |
| AC-043a | FR-043, P0 | Given laporan sebuah BU, when dibandingkan dengan jumlah laporan project di bawahnya, then totalnya sama. |
| AC-043b | FR-043, P0 | Given laporan node mana pun, when Neraca dijalankan, then Neraca seimbang dan setiap angka dapat di-drill sampai jurnal. |
| AC-043c | FR-043, P0 | Given laporan Project ke atas, when ditampilkan atau diekspor, then diberi label "Laporan manajemen, belum dieliminasi antar-PT". |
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
| AC-067a | FR-067, P0 | Given saldo awal April Rp 1.000 juta; uang pembeli unit Rp 800 juta, pengembalian Rp 50 juta, pembayaran vendor dan kontraktor Rp 450 juta, biaya operasional Rp 120 juta, setoran pajak Rp 30 juta, beli aset tetap Rp 60 juta, dan dana dari PT lain Rp 100 juta, when Arus Kas April dijalankan, then Operasi Rp 150 juta, Investasi −Rp 60 juta, Pendanaan Rp 100 juta, dan saldo akhir Rp 1.190 juta, sama dengan Neraca. |
| AC-067b | FR-067, P0 | Given tagihan kontraktor Rp 100 juta dipotong PPh Rp 3 juta dan ditransfer Rp 97 juta pada April, lalu PPh-nya disetor pada Mei, when Arus Kas dijalankan, then April menampilkan pembayaran vendor Rp 97 juta dan Mei menampilkan pajak Rp 3 juta. |
| AC-067c | FR-067, P0 | Given kas kecil diisi Rp 5 juta dari rekening PT yang sama, when Arus Kas PT dijalankan, then pemindahan itu tidak tampil dan saldo akhirnya tetap benar. |
| AC-067d | FR-067, P0 | Given rekening project A membayar tagihan project B sebesar Rp 40 juta di PT yang sama, when Arus Kas dijalankan, then di tingkat PT hanya tampil pembayaran vendor Rp 40 juta; di project A tampil pemindahan antar-project −Rp 40 juta; dan di project B tampil pemindahan Rp 40 juta serta pembayaran vendor −Rp 40 juta. |
| AC-067e | FR-067, P0 | Given satu faktur berisi laptop aset tetap Rp 60 juta dan semen Rp 40 juta dibayar lunas, when Arus Kas dijalankan, then Rp 60 juta tampil di Investasi dan Rp 40 juta di Operasi. |
| AC-067f | FR-067, P0 | Given penerimaan Rp 10 juta dari pembeli dibatalkan di bulan yang sama, when Arus Kas dijalankan, then baris "Diterima dari pembeli dan pelanggan" berkurang Rp 10 juta dan baris "Dikembalikan" tidak berubah. |
| AC-067g | FR-067, P0 | Given satu akun lawan belum punya baris arus kas, when Arus Kas dijalankan, then uangnya masuk baris "Belum dikelompokkan", muncul ACC-WARN-004, dan laporan tetap tampil. |
| AC-067h | FR-067, P0 | Given saldo bank awal Rp 1.000 juta dimuat per 31 Maret 2027, when Arus Kas Maret dan April dijalankan, then nilai itu tampil sebagai saldo awal dan tidak dihitung sebagai uang masuk. |
| AC-067i | FR-067, P0 | Given PT A meminjamkan Rp 100 juta ke PT B, when Arus Kas kedua PT dijalankan, then di PT A tampil −Rp 100 juta di Investasi, dan di PT B tampil Rp 100 juta di Pendanaan (DOC-25 K84). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-013 | Saldo laporan dihitung hanya dari posting efektif; draft/rejected/cancelled tidak ikut saldo GL. Reversal tercermin sesuai tanggal posting reversal yang sah. |
| BR-014 | Nilai dimensi dan Cost Center harus memenuhi scope Company/tenant serta tanggal efektif jika aturan validitas berbasis tanggal diberlakukan. |
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-019 | Scope ORG_UNIT memberi hak baca laporan saja. Hak transaksi tetap per Company. Pengecualian: (a) rekonsiliasi bank di scope Organisasi (BR-021); (b) DBO (`BU_APPROVER`) menyetujui, serta mengajukan Purchase Request, pengeluaran, dan diskon, untuk BU atau project yang dipegangnya (D-ORG-19, DOC-25 K77). Pengganti sementaranya memegang hak yang sama sampai tanggal berakhirnya, tetapi pengajuannya sendiri tidak disetujui otomatis (DOC-25 K87). Mekanisme sistem untuk (b): modul workflow DOC-24 (OQ-WF-01 ditutup 17 Des 2026, DOC-25 K5). |
| BR-020 | Laporan Project ke atas diberi label "laporan manajemen" sampai eliminasi antar-PT tersedia. |
| BR-021 | Rekonsiliasi semua rekening bank semua PT dilakukan dan ditandatangani oleh role di scope Organisasi. |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-D10 | Baris arus kas per akun | Isi DOC-10 §2.D.2 (**Usulan**, dipakai sejak DOC-25 K98). Kosong = "Belum dikelompokkan" |
| CFG-L03 | Masa kedaluwarsa file ekspor | 7 hari |
| CFG-L04 | Batas waktu laporan interaktif sebelum dialihkan ke ekspor | 30 detik |
| CFG-Q04 | Aturan pencocokan otomatis rekening koran | Nominal sama + tanggal ± 3 hari + referensi bila ada — **Ditetapkan (7 Des 2026, penerapan usulan)** |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-15, FD-16, FD-28, FD-29 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2; baris arus kas per akun §2.D.2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
