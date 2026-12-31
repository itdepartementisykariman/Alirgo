# Akun, Cost Center, dimensi, dan penomoran (M2, M6)

| | |
|---|---|
| Status | **Sebagian.** Penyalinan akun ke semua PT belum dirancang |
| Milestone | M2, M6. M2 butuh M1 (Company, periode, akses). M6 butuh M3 (tabel baris voucher dan GL) dan M9 (`ORG_UNIT` untuk dimensi `project`). FD-31 belum punya milestone ([terbuka 6](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-04, FD-05, FD-06, FD-07, FD-31 |
| Kebutuhan | FR-007 … (lihat tabel Kebutuhan) |
| Selesai bila | **M2:** Pratinjau nomor berikutnya benar untuk tiap pattern dan reset.<br>**M6:** Dimensi baru dipakai di voucher dan laporan **tanpa deploy** (NFR-016). |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/akun-dimensi) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Chart of Accounts | **Sebagian** | Layar, aturan per Company, dan baris arus kas siap. Salin akun ke semua PT ditahan ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)). Isi COA sudah dipakai sejak DOC-25 K98 dan terbuka untuk koreksi, tidak menahan kode ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Cost Center | Siap dibangun | Kolom tetap, bukan Accounting Dimension ([terbuka 9](terbuka.md#3-pertentangan-antar-dokumen)) |
| C. Accounting Dimension, pengaturan Company, dan filter | **Sebagian** | `project`, provisioning, pengaturan, dan filter siap. Master referensi menunggu ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)). Cabang dan Unit Bisnis bukan dimensi: keduanya dibaca dari `project` (DOC-25 K27). Sebagian harus maju ke M3 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| D. Tipe voucher dan series penomoran | **Sebagian** | Series voucher siap, dan format nomor Purchase Request serta PO sudah diputuskan (DOC-25 K90, K98). Series dokumen operasional belum punya kolom jenis dokumen ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| E. Penjelajah COA dan slicer dimensi | **Sebagian** | Prioritas P1. Aturannya lengkap, tetapi belum dijadwalkan ([terbuka 6](terbuka.md#2-ketergantungan-antar-milestone)) |

**Di luar modul ini:** pengambilan nomor saat posting dan alur persetujuan SCR-59 ([voucher](../voucher/spec.md), M3–M4); akun default per PT dan tarif pajak di SCR-58 ([master-data](../master-data/spec.md), M12); rekening bank dan akun `1112.nn`-nya ([bank](../bank/spec.md), M11); struktur organisasi, penugasan PT–Project, dan PT baru dari template ([organisasi](../organisasi/spec.md), M9); jurnal penutup tahun ([tutup-buku](../tutup-buku/spec.md)); laporan arus kas FR-067 dan laporan Dimension Analysis SCR-19 ([laporan](../laporan/spec.md), M5).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-007 | P0 | Sistem menyediakan COA bertingkat dengan penanda akun grup dan akun posting. |
| FR-008 | P0 | COA dan master terkait memiliki kode/nama, status aktif, Company scope, serta validasi duplikasi sesuai kebijakan. Accounting & Finance dapat menambah akun kapan saja, termasuk setelah go-live, di COA grup dan menyalinnya ke semua PT; nama akun dapat diubah dengan jejak audit; akun yang sudah bertransaksi tidak dapat dihapus atau diubah tipe/induknya, hanya dinonaktifkan (tambahan 16 Des 2026, DOC-25 TA-02). [⚠3](terbuka.md#1-keputusan-yang-memblokir) [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| FR-009 | P0 | Sistem menyediakan Cost Center bertingkat dan dapat menonaktifkan nilai tanpa menghapus riwayat. |
| FR-010 | P0 | Administrator dapat mendefinisikan Accounting Dimension dan sumber nilai yang valid tanpa perubahan kode aplikasi untuk setiap dimensi baru. [⚠2](terbuka.md#1-keputusan-yang-memblokir) |
| FR-011 | P0 | Setiap dimensi dapat dikonfigurasi sebagai wajib/opsional menurut Company dan/atau aturan akun, periode, atau tipe transaksi. [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-012 | P1 | Sistem dapat memvalidasi kombinasi dimensi, Cost Center, akun, dan Company berdasarkan aturan yang dikonfigurasi. |
| FR-013 | P1 | Perubahan konfigurasi yang memengaruhi transaksi baru harus memiliki tanggal efektif atau aturan migrasi yang eksplisit. |
| FR-038 | P0 | Saat Accounting Dimension didefinisikan (label, `fieldname`, master referensi), sistem secara otomatis menambahkan kolom key dimensi pada tabel baris voucher, GL, dan impor saldo awal di database tenant, secara transaksional dan teraudit, tanpa perubahan kode atau rilis aplikasi. Dimensi yang pernah dipakai hanya dapat dinonaktifkan, tidak dihapus. |
| FR-039 | P0 | Sistem menyediakan series penomoran voucher per Company dan tipe voucher dengan pola token (mis. `JV/{FY}/{#####}`), kebijakan reset (tidak pernah, per fiscal year, atau bulanan), dan pemberian nomor saat posting tanpa celah. Draft diidentifikasi dengan referensi sementara. |
| FR-057 | P1 | Penjelajah COA tunggal grup dalam tampilan tree dan tabel, dengan filter node organisasi dan PT, serta slicer dimensi yang memecah saldo satu akun per Project × PT. **D-ORG-17 (Ditetapkan (7 Des 2026, penerapan usulan)):** PT tampil sebagai dimensi laporan yang terisi otomatis dari header voucher (tidak diisi pengguna); COA tunggal dapat difilter per PT, per project, per BU, dan kombinasinya; filter yang sama berlaku di laporan standar FR-028/FR-043 (FD-31). [⚠6](terbuka.md#2-ketergantungan-antar-milestone) |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-04 | Chart of Accounts | Bagan Akun | Settings › Chart of Accounts | FD-04, FD-31 |
| SCR-05 | Cost Center | Pusat Biaya | Settings › Cost Center | FD-05 |
| SCR-06 | Accounting Dimension | Dimensi Akuntansi | Settings › Accounting Dimension | FD-06 |
| SCR-07 | Dimension Filter | Filter Dimensi | Settings › Dimension Filter | FD-06 |
| SCR-08 | Voucher Type & Numbering Series | Tipe Voucher & Seri Penomoran | Settings › Voucher Type & Numbering Series | FD-07 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `master.manage` | Kelola COA dan Cost Center | `FIN_ADMIN` |
| `dimension.manage` | Kelola Accounting Dimension, pengaturan Company, filter | `FIN_ADMIN` |
| `numbering.manage` | Kelola tipe voucher dan series penomoran | `FIN_ADMIN` |
| `report.view` | Menjalankan laporan dan drill-down | `FIN_ADMIN`, `ACCOUNTANT`, `FINANCE_OFFICER`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `BU_APPROVER` |

Server memeriksa **permission**, bukan nama role.

---

## A. Chart of Accounts (SCR-04)

_FD-04_

**Referensi:** FR-007, FR-008, FR-057, BR-003, BR-009, CFG-D, D-ORG-13.

**Tampilan:** dua mode, **Tree** (pohon akun, gaya nested set) dan **Tabel** (daftar datar). Kolom kode, nama, tipe (Grup/Posting), root type, account type, status, dan saldo terfilter. [⚠6](terbuka.md#2-ketergantungan-antar-milestone) Panel kanan menampilkan detail akun dan slicer dimensi (FD-31).

**COA tunggal grup (D-ORG-13):** satu master COA dipakai semua PT, disalin ke setiap Company melalui template PT (FD-23). Kode akun mengikuti `Penyelarasan-Mockup_DOC-16.md` §4.2, antara lain 1112.nn Bank per rekening, 1120 Piutang usaha, 1130 Piutang antar-PT, 1140 PPN masukan, 1190 Rekening antar-project, 2110 Utang usaha, 2130 Utang pajak, 2140 Utang antar-PT, 3100 Modal disetor, 3200 Laba ditahan, 4110/4120 Pendapatan, 5110/5210/5220 Beban. Kode dan nama akunnya sudah dipakai dan masih dapat dikoreksi Accounting sampai saldo awal dimuat, 1 April 2027 (CFG-D, DOC-25 K98). [⚠4](terbuka.md#1-keputusan-yang-memblokir) [⚠13](terbuka.md#3-pertentangan-antar-dokumen)

**Akun yang ditambah atau berubah 31 Des 2026** (kode **Usulan**, dipakai sejak DOC-25 K98; daftar lengkapnya di [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.D.1):

| Kelompok | Akun |
|---|---|
| Uang muka pelanggan | **2120 menjadi akun grup** dan tidak dapat dijurnal. Anaknya: 2121 Titipan booking fee (`UNIT_DEPOSIT`), 2122 Uang muka PPJB (`UNIT_ADVANCE`), 2123 Uang muka pelanggan lainnya (`ADVANCE_RECEIVED`, menggantikan 2120; juga untuk kelebihan bayar), 2124 Margin cicilan ditangguhkan |
| Persediaan real estat | 1450 Persediaan tanah; 1460 grup dengan 1461 bahan, 1462 upah, 1463 subkontraktor, 1464 alat dan overhead; 1470 Unit siap jual; 5130 HPP unit properti (K45) |
| Pajak | 1145 PPh dibayar di muka; 2135 Utang PPh, 2136 PPh karyawan, 2137 PPh final penjualan unit, 2138 PPh badan; 5310 Beban PPh final; 5320 Beban pajak penghasilan. 1140 hanya untuk PT yang sudah PKP dengan faktur pajak (K75) |
| Akrual dan gaji | 1180 Uang muka karyawan; 2156 Pekerjaan kontraktor belum ditagih (hanya saldo awal); 2157 Biaya yang masih harus dibayar; 2158 Taksiran biaya kawasan; 2161 Utang gaji; 2162 Utang BPJS; 5270 Beban gaji dan BPJS |
| Aset tetap | 1220 Akumulasi penyusutan; 5280 Beban penyusutan |
| Modal dan pembiayaan | 2180 Utang dividen; 2210 dan 2220 Pembiayaan bank; 2230 Pinjaman pemegang saham; 3210 Cadangan wajib; 5300 Beban margin pembiayaan bank |
| Lain-lain | 1151 Persediaan di luar sistem stok (K91), bukan akun `STOCK`; 4140 Pendapatan margin cicilan; 4190 Pendapatan lain-lain (`UNIT_CANCELLATION_INCOME`); 5290 Beban pemasaran dan komisi |

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Kode akun | Teks ≤ 20 | Ya | Unik per Company (ACC-VAL-019) |
| Nama akun | Teks | Ya | |
| Akun induk | Lookup akun grup | Ya kecuali root | Induk harus Grup dan Company sama (ACC-VAL-020) |
| Grup / Posting | Pilihan | Ya | Grup tidak dapat menerima transaksi (ACC-VAL-004) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Root type | ASSET, LIABILITY, EQUITY, INCOME, EXPENSE | Ya | Diwarisi dari induk; hanya dapat dipilih pada akun root |
| Report type | Turunan | — | ASSET/LIABILITY/EQUITY → Neraca; INCOME/EXPENSE → Laba Rugi |
| Saldo normal | DEBIT / CREDIT | Ya | Default dari root type |
| Account type | Opsional (BANK, CASH, RECEIVABLE, PAYABLE, ...) | Tidak | Untuk pengelompokan/integrasi |
| Kewajiban Cost Center | REQUIRED / OPTIONAL / NOT_ALLOWED | Ya | Default FDD-12 |
| Baris arus kas | Pilihan (CFG-D10) | Tidak | Hanya akun Posting selain kas dan bank (R-04.9) |
| Berlaku dari/sampai | Tanggal | Tidak | |
| Status | ACTIVE / INACTIVE | Ya | |

| Aturan | Deskripsi |
|---|---|
| R-04.1 | Akun yang sudah memiliki transaksi tidak dapat diubah Grup/Posting, root type, atau induknya (FR-008; ditegaskan 16 Des 2026, DOC-25 §5.2). Bila perlu dipindah: nonaktifkan, buat akun baru, lalu jurnal reklasifikasi. [⚠7](terbuka.md#3-pertentangan-antar-dokumen) [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-04.2 | Akun grup tidak dapat dinonaktifkan bila masih memiliki akun anak aktif. [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-04.3 | Menonaktifkan akun tidak menghapus histori; akun nonaktif ditolak pada transaksi baru (ACC-VAL-005) dan tetap tampil di laporan historis. |
| R-04.4 | Tidak ada fungsi hapus untuk akun yang sudah direferensikan; akun tanpa referensi dapat dihapus oleh `master.manage`. [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| R-04.5 | Impor COA awal dilakukan melalui template Configuration Workbook (CFG-D) oleh tim implementasi; fitur impor COA mandiri **Perlu konfirmasi**. |
| R-04.6 | Struktur akun dan kode sama di semua PT (COA tunggal grup). Penambahan akun grup dilakukan di template dan disebarkan ke semua PT; akun lokal PT wajib dipetakan ke akun grup. [⚠3](terbuka.md#1-keputusan-yang-memblokir) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-04.7 | Setiap rekening bank memiliki satu akun GL posting sendiri di bawah 1110 (mis. 1112.01) di buku PT pemilik rekening. Satu akun GL bank tidak boleh dipakai lebih dari satu rekening atau lebih dari satu PT (K-05). |
| R-04.8 | Akun 1130 Piutang antar-PT dan 2140 Utang antar-PT bertanda `is_intercompany`; akun 1190 Rekening antar-project adalah akun sistem. [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-04.9 | **Baris arus kas** (DOC-25 K79, DR-036) menentukan di baris mana uang tampil bila akun ini menjadi lawan kas atau bank. Isinya dari template COA dan sama di semua PT. Mengubahnya pada akun yang sudah punya transaksi ikut mengubah laporan periode lama, jadi muncul peringatan dan alasan wajib diisi. |

Kode barisnya (`cash_flow_line`): `CUSTOMER`, `SUPPLIER`, `OPERATING_EXPENSE`, `TAX`, `UNIDENTIFIED`, `FIXED_ASSET`, `EQUITY`, `FINANCING`, `INTERCOMPANY_LENT`, `INTERCOMPANY_BORROWED`. Isi per akun ada di DOC-10 §2.D.2. Akun 1190 tidak ditandai karena punya baris sendiri. Laporannya dibangun di [laporan](../laporan/spec.md) (FR-067).

## B. Cost Center (SCR-05)

_FD-05_

**Referensi:** FR-009, BR-008, BR-009, CFG-E.

Field: kode (unik per Company), nama, induk (Grup), Grup/Posting, berlaku dari/sampai, status.

| Aturan | Deskripsi |
|---|---|
| R-05.1 | Transaksi hanya ke Cost Center Posting yang aktif (ACC-VAL-009). |
| R-05.2 | Hierarki tidak boleh siklik (ACC-VAL-020). |
| R-05.3 | Laporan dapat meringkas per Cost Center grup (rollup turunan). |
| R-05.4 | Kewajiban Cost Center per baris ditentukan dari akun (FD-04); nilai NOT_ALLOWED menolak Cost Center terisi. |

## C. Accounting Dimension, pengaturan Company, dan filter (SCR-06, SCR-07)

_FD-06_

**Referensi:** FR-010–FR-013, FR-038, BR-008, BR-014, BR-015, SD-05, CFG-F.

**Accounting Dimension (SCR-06) — definisi dimensi:**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Label | Teks | Ya | Mis. "Branch". `project` sudah bawaan sistem dan tidak dibuat di sini (FR-042) |
| Fieldname | Teks snake_case | Ya | Unik, immutable, bukan kata cadangan (ACC-VAL-024) |
| Master referensi | Pilihan dari daftar master yang diizinkan (mis. project, branch, department) atau "Nilai Dimensi Generik" | Ya | Daftar master **Perlu konfirmasi** (QD-009) [⚠2](terbuka.md#1-keputusan-yang-memblokir) |
| Kolom tampilan pencarian | Pilihan kolom master (kode, nama) | Ya | Default kode + nama |
| Status provisioning | PENDING / PROVISIONED / FAILED | — | Read-only; tombol **Coba lagi** bila FAILED |
| Aktif | Ya/Tidak | Ya | |

**Tab Pengaturan per Company:** Company, aktif, nilai default, wajib untuk akun Neraca (Ya/Tidak), wajib untuk akun Laba Rugi (Ya/Tidak), berlaku dari/sampai.

**Tab Nilai (hanya untuk Nilai Dimensi Generik):** kode, label, induk, Company (kosong = semua), berlaku dari/sampai, status. [⚠9](terbuka.md#3-pertentangan-antar-dokumen)

**Dimension Filter (SCR-07):** Company, dimensi, mode (ALLOW = hanya nilai terdaftar yang boleh; RESTRICT = nilai terdaftar dilarang), berlaku untuk semua akun atau daftar akun (akun grup mencakup turunan), wajib (Ya/Tidak), tipe voucher (opsional), daftar nilai, berlaku dari/sampai.

| Aturan | Deskripsi |
|---|---|
| R-06.1 | Simpan definisi baru memicu provisioning kolom di latar belakang; dimensi baru tampil di voucher dan laporan setelah status PROVISIONED. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| R-06.2 | Provisioning gagal tidak meninggalkan perubahan sebagian; status FAILED beserta alasan tampil dan tercatat di audit. |
| R-06.3 | Dimensi yang pernah dipakai hanya dapat dinonaktifkan; nilai historis tetap tampil dan dapat difilter. |
| R-06.4 | Urutan evaluasi kewajiban saat submit/posting: (1) pengaturan Company sesuai report type akun, (2) filter dengan `wajib = Ya` untuk akun tersebut. Bila salah satu mewajibkan, nilai wajib diisi (ACC-VAL-010). |
| R-06.5 | Validasi nilai: harus ada di master, aktif, berlaku pada tanggal posting, dan dalam scope Company (ACC-VAL-011). |
| R-06.6 | Validasi filter: ALLOW menolak nilai di luar daftar; RESTRICT menolak nilai di dalam daftar (ACC-VAL-012). |
| R-06.7 | Dua filter aktif untuk dimensi + akun + periode yang sama dengan mode berlawanan ditolak saat disimpan (ACC-VAL-027). |
| R-06.8 | Perubahan pengaturan dan filter berlaku sesuai tanggal efektif; voucher POSTED tidak divalidasi ulang. |
| R-06.9 | Jumlah dimensi aktif dibatasi parameter CFG-F08: maksimum 15 (ditetapkan 7 Des 2026). [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |

## D. Tipe voucher dan series penomoran (SCR-08)

_FD-07_

**Referensi:** FR-014, FR-039, BR-010, ERD §9, CFG-G.

**Tipe voucher default:**

| Kode | Nama | Entri manual | Perlu approval | Auto-post setelah approval |
|---|---|---|---|---|
| JOURNAL | Jurnal Umum | Ya | Ya | Tidak |
| OPENING | Saldo Awal | Tidak (melalui impor) | Ya (impor) | Ya |
| REVERSAL | Reversal | Tidak (dari voucher asal) | Ya | Tidak |
| CLOSING | Jurnal Penutup Tahun (P1, DOC-25 K78) | Tidak (disusun sistem) | Tidak, diperiksa dan diposting Controller (R-14.8) | — |
| SALES, PURCHASE, INVENTORY, PAYROLL, ... | Per modul operasional ERP | Tidak | Tidak (FDD-02) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) | — |

**Perlu approval** hanya dibaca di layar ini. Nilainya mengikuti alur persetujuan yang berlaku dan diubah di SCR-59 (R-49.6, DOC-25 K73).

**Field series:** Company, tipe voucher, prefix, pattern (token `{PREFIX}`, `{COMPANY}`, `{FY}`, `{YYYY}`, `{MM}`, `{#…#}`, `{M}`, `{BRANCH}`, `{SOURCE}`, `{SPLIT}`), pattern tanpa dokumen asal (tampil bila memakai `{SOURCE}`), reset (NEVER / FISCAL_YEAR / MONTHLY), waktu pemberian nomor (ON_POST default / ON_SAVE), default (Ya/Tidak), status. Layar menampilkan **pratinjau nomor berikutnya**. [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen)

| Token baru (DOC-25 K90) | Arti | Contoh |
|---|---|---|
| `{M}` | Bulan kalender tanpa nol di depan | `7` |
| `{BRANCH}` | Kode cabang, dari `ORG_UNIT.code` project dokumen | `ABC` |
| `{SOURCE}` | Nomor dokumen asal, dengan kode dokumennya diganti `{PREFIX}` seri ini | `001/7/PR/ABC/2026` menjadi `001/7/PO/ABC/2026` |
| `{SPLIT}` | Urutan dokumen dari dokumen asal yang sama, mulai 1; yang batal tetap dihitung | `1` |

| Aturan | Deskripsi |
|---|---|
| R-07.1 | Setiap tipe voucher aktif wajib memiliki tepat satu series default per Company (ACC-VAL-018). |
| R-07.2 | Dengan ON_POST, voucher draft menampilkan referensi sementara `Draft/<kode pendek>`; nomor final diberikan saat posting. |
| R-07.3 | Nomor unik per Company, berurutan dalam series dan periode reset, tanpa celah (VN-001–VN-002 ERD). Nomor dokumen operasional juga unik per PT (DR-OPS-007). |
| R-07.4 | Perubahan pattern hanya berlaku untuk nomor berikutnya; reset tidak dapat diubah di tengah periode reset yang sudah dipakai. [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-07.5 | Voucher bertanggal mundur mengambil nomor dari periode reset sesuai tanggal posting. |
| R-07.6 | **Nomor yang mengikuti dokumen asal** (DOC-25 K90; DOC-06 VN-009). Seri PO memakai `{SOURCE}-{SPLIT}`: nomornya mengikuti Purchase Request dengan kode `PO` dan akhiran urut sejak PO pertama. PO tanpa Purchase Request memakai pattern kedua dengan urutan sendiri, misalnya `L001/7/PO/ABC/2026`. PO yang menggabungkan beberapa Purchase Request mengikuti yang pertama. Kode cabang diambil dari project dokumen. Urutannya dihitung per PT dan cabang, dan dimulai ulang tiap tahun buku; bulan di nomor hanya keterangan (DOC-06 VN-010). Bentuk ini diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi (OQ-PRC-04, TA-57). |

## E. Penjelajah COA dan slicer dimensi (SCR-04)

_FD-31_

**Referensi:** FR-057, FR-007, FR-042–FR-044, BR-020, D-ORG-13, D-ORG-17, NFR-017.

**Tampilan:** tombol pilih **Tree** atau **Tabel** di atas daftar akun (FD-04). Slicer di panel atas: Organisasi → BU → Project (pohon, multi-pilih), PT (multi-pilih), periode, dan opsi "termasuk sub-project". Kolom saldo: saldo awal, debit, kredit, saldo akhir sesuai slicer.

| ID | Aturan |
|---|---|
| R-31.1 | Saldo dihitung dari GL yang diposting saja; akun grup menampilkan jumlah anaknya. |
| R-31.2 | Pilihan slicer dibatasi scope baca pengguna (BR-020): node struktur dan PT di luar scope tidak tampil. Isolasi ke bawah: pengguna melihat node scope-nya dan turunannya saja (K-13). |
| R-31.3 | Slicer Project dan PT adalah filter yang berbeda (K-11, K-12): Project mengikuti struktur organisasi, PT mengikuti Company. |
| R-31.4 | Klik saldo membuka General Ledger (SCR-16) dengan filter yang sama. |
| R-31.5 | Mengubah akun (tambah, nonaktifkan) tetap butuh `master.manage` dan mengikuti FD-04; melihat saldo cukup `report.view`. |
| R-31.6 | Ekspor tabel ke CSV/XLSX mengikuti slicer aktif. |
| R-31.7 | COA tunggal grup dapat difilter per PT, per project, per BU, dan kombinasinya (D-ORG-17). PT adalah dimensi laporan yang terisi otomatis dari header voucher (Company), bukan kolom input baris; PT tetap Company dengan buku sendiri (D-ORG-01). Contoh: akun 1150 dengan slicer BU 2 + PT C1a menampilkan saldo persediaan PT C1a di semua project BU 2. |

---

## Perubahan status

| Objek | Perubahan | Pemicu | Permission |
|---|---|---|---|
| Dimensi | PENDING → PROVISIONED / FAILED | Sistem | dimension.manage |

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Provisioning dimensi selesai/gagal | Pembuat dimensi | In-app |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-004 | Akun grup dipakai | "Baris {n}: akun {kode} adalah akun grup dan tidak dapat menerima transaksi." |
| ACC-VAL-005 | Akun nonaktif / tidak berlaku | "Baris {n}: akun {kode} tidak aktif pada {tanggal}." |
| ACC-VAL-008 | Cost Center wajib/dilarang | "Baris {n}: akun {kode} mewajibkan Cost Center." / "...tidak mengizinkan Cost Center." |
| ACC-VAL-009 | Cost Center tidak valid | "Baris {n}: Cost Center {kode} tidak aktif, berupa grup, atau bukan milik Company ini." |
| ACC-VAL-010 | Dimensi wajib kosong | "Baris {n}: dimensi {label} wajib diisi untuk akun {kode}." |
| ACC-VAL-011 | Nilai dimensi tidak valid | "Baris {n}: nilai {kode} untuk {label} tidak aktif atau di luar Company." |
| ACC-VAL-012 | Kombinasi dilarang filter | "Baris {n}: nilai {kode} untuk {label} tidak diizinkan untuk akun {akun}." |
| ACC-VAL-018 | Series default tidak ada | "Tipe voucher {tipe} belum memiliki series penomoran default untuk Company ini." |
| ACC-VAL-019 | Kode duplikat | "Kode {kode} sudah dipakai di Company ini." |
| ACC-VAL-020 | Hierarki tidak valid | "Induk harus berupa grup pada Company yang sama dan tidak boleh membentuk siklus." |
| ACC-VAL-024 | Fieldname dimensi tidak valid | "Fieldname harus huruf kecil, angka, dan garis bawah, unik, dan bukan nama yang dicadangkan." |
| ACC-VAL-027 | Konfigurasi ambigu | "Aturan bertabrakan dengan aturan {kode} pada prioritas yang sama." [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-007a | FR-007, P0 | Given akun aktif bertipe posting, when dipakai pada baris voucher, then validasi akun berhasil. |
| AC-007b | FR-007, P0 | Given akun grup dipakai pada baris voucher, when submit/post dilakukan, then sistem menolak dan menunjukkan akun/baris. |
| AC-008a | FR-008, P0 | Given kode akun aktif duplikat dalam Company yang sama, when akun dibuat, then sistem menolak duplikasi. |
| AC-008b | FR-008, P0 | Given akun nonaktif, when dipakai pada transaksi baru, then sistem menolak tetapi tetap menampilkan referensi historis. |
| AC-009a | FR-009, P0 | Given parent Cost Center valid, when child dibuat, then sistem menyimpan relasi dan mencegah siklus hierarki. |
| AC-009b | FR-009, P0 | Given Cost Center nonaktif, when transaksi baru menggunakannya, then validasi gagal; transaksi historis tetap menampilkan nilai tersebut. |
| AC-010a | FR-010, P0 | Given dimensi dan sumber nilai valid dikonfigurasi, when pengguna membuat voucher, then field dimensi dan pilihan nilai tersedia. |
| AC-010b | FR-010, P0 | Given nilai dimensi berasal dari Company/tenant lain atau tidak valid, when disimpan, then sistem menolak referensi tersebut. |
| AC-011a | FR-011, P0 | Given dimensi wajib tidak terisi pada baris yang terkena aturan, when voucher disubmit, then submit ditolak dan nama dimensi/baris ditunjukkan. |
| AC-011b | FR-011, P0 | Given dimensi opsional tidak diisi, when validasi lainnya lolos, then sistem tidak menolak hanya karena dimensi tersebut kosong. |
| AC-012a | FR-012, P1 | Given kombinasi akun, Company, Cost Center, dan dimensi diizinkan, when voucher divalidasi, then kombinasi diterima. |
| AC-012b | FR-012, P1 | Given kombinasi tidak diizinkan, when voucher divalidasi, then sistem menolak sebelum posting dan memberi alasan. |
| AC-013a | FR-013, P1 | Given aturan baru memiliki tanggal efektif, when transaksi sebelum tanggal tersebut dibuka, then nilai historis tetap seperti semula. |
| AC-013b | FR-013, P1 | Given migrasi historis diminta, when proses belum disetujui/berotorisasi, then sistem tidak mengubah data historis. |
| AC-038a | FR-038, P0 | Given dimensi baru dengan label, `fieldname` valid, dan master referensi (mis. Cabang), when disimpan, then kolom dimensi tersedia pada baris voucher, GL, dan impor saldo awal, serta status provisioning menjadi berhasil. |
| AC-038b | FR-038, P0 | Given `fieldname` sudah dipakai, termasuk nama kolom inti yang dicadangkan, atau tidak sesuai format, when dimensi disimpan, then sistem menolak tanpa perubahan skema. |
| AC-038c | FR-038, P0 | Given provisioning kolom gagal di tengah proses, when proses berakhir, then tidak ada kolom yang tertambah sebagian dan status kegagalan beserta alasannya tercatat. |
| AC-038d | FR-038, P0 | Given dimensi sudah dipakai pada transaksi, when administrator mencoba menghapusnya, then sistem hanya mengizinkan penonaktifan; nilai historis tetap tampil dan dapat difilter. |
| AC-038e | FR-038, P0 | Given pengguna memfilter laporan dengan dimensi tersebut, when mengetik kode/nama nilai, then sistem menampilkan pilihan dari master referensi sesuai scope Company dan hanya menghitung baris GL dengan key nilai yang dipilih. |
| AC-039a | FR-039, P0 | Given series `JV/{FY}/{#####}` dengan reset per fiscal year, when voucher pertama fiscal year 2026 diposting, then nomornya `JV/2026/00001`; voucher pertama fiscal year berikutnya kembali ke `00001`. |
| AC-039b | FR-039, P0 | Given voucher masih draft, when ditampilkan, then voucher memakai referensi draft sementara dan belum memiliki nomor final; draft yang dibatalkan tidak menghabiskan nomor. |
| AC-039c | FR-039, P0 | Given dua voucher diposting bersamaan pada series dan periode reset yang sama, when posting selesai, then keduanya mendapat nomor unik berurutan tanpa duplikasi. |
| AC-039d | FR-039, P0 | Given posting gagal setelah nomor diambil, when transaksi dibatalkan, then nomor tersebut tidak terpakai dan voucher berikutnya mengisi urutan tanpa celah. |
| AC-039e | FR-039, P0 | Given pola series diubah, when voucher berikutnya diposting, then hanya nomor baru yang memakai pola baru; nomor lama tidak berubah dan perubahan tercatat di audit trail. |
| AC-057a | FR-057, P1 | Given filter node dan periode yang sama, when saldo akun di penjelajah dibandingkan dengan Neraca atau Laba Rugi, then nilainya sama. |
| AC-057b | FR-057, P1 | Given akun grup dipilih, when slicer ditampilkan, then rinciannya adalah jumlah akun posting di bawahnya per Project × PT. |
| AC-057c | FR-057, P1 | Given pengguna dengan scope Project "Sub BU 3.1 - Project E1" dan "Sub BU 3.2 - Project E2", when membuka penjelajah, then hanya saldo kedua project itu (termasuk sub-project-nya) yang terhitung. |
| AC-057d (D-ORG-17) | FR-057, P1 | Given filter PT C1a dan project "Sub BU 2.1 - Project C1", when saldo akun 1150 ditampilkan, then nilainya = jumlah GL PT C1a bertanda project C1; given filter BU 2 tanpa PT, then nilainya = jumlah semua PT dan project di bawah BU 2; given kombinasi PT + BU, then hanya porsi PT tersebut di project BU itu yang terhitung. |
| AC-057e (D-ORG-17) | FR-057, P1 | Given voucher dibuat di PT C1a, when disimpan, then nilai dimensi PT terisi otomatis dari header (Company) dan tidak dapat diubah pengguna; laporan standar (Neraca, Laba Rugi, Neraca Saldo, Buku Besar) menerima filter PT, project, dan BU yang sama. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-003 | Akun grup hanya digunakan untuk struktur/pelaporan; transaksi hanya boleh dibukukan ke akun posting yang aktif. |
| BR-008 | Cost Center dan Accounting Dimensions adalah atribut analitis yang berbeda dari akun COA. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) Kewajiban dan validitas masing-masing dikonfigurasi; jangan mengasumsikan semua akun memakai semua dimensi. |
| BR-009 | Penonaktifan master mencegah penggunaan baru sesuai aturan, tetapi tidak menghapus label maupun referensi dari transaksi historis. |
| BR-010 | Nomor voucher unik per Company dan dihasilkan dari series per tipe voucher dengan periode reset yang dikonfigurasi (pola ERPNext Naming Series dan Odoo sequence). Nomor diberikan saat posting di dalam transaksi posting sehingga tidak ada celah; draft yang dibatalkan tidak pernah bernomor (FR-039; ERD §9). Default pattern per tipe voucher ditetapkan 7 Des 2026 (CFG-G04). |
| BR-014 | Nilai dimensi dan Cost Center harus memenuhi scope Company/tenant serta tanggal efektif jika aturan validitas berbasis tanggal diberlakukan. |
| BR-015 | Setiap Accounting Dimension disimpan sebagai satu kolom key pada baris transaksi dan GL yang mereferensikan record pada master yang telah didefinisikan (pola ERPNext). Satu baris hanya memiliki satu nilai per dimensi; filter laporan memilih nilai dari master tersebut. |
| BR-020 | Laporan Project ke atas diberi label "laporan manajemen" sampai eliminasi antar-PT tersedia. |
| VN-001 | `voucher_number` unik per Company (`UNIQUE (company_id, voucher_number)`); `(series_id, bucket_key, sequence_no)` juga unik. |
| VN-002 | Dengan `assign_at = ON_POST`, nomor diambil di dalam transaksi posting dengan `SELECT … FOR UPDATE` pada baris NUMBERING_SEQUENCE; bila posting gagal, transaksi rollback dan nomor tidak terpakai sehingga **tidak ada celah**. |
| VN-003 | Selama belum bernomor, voucher diidentifikasi dengan `voucher_id` dan `draft_ref` untuk tampilan; modul operasional ERP memakai `voucher_id`/`correlation_id`, bukan nomor. |
| VN-004 | Bucket ditentukan dari `posting_date` voucher. Voucher bertanggal mundur (bila diizinkan Q-011) mengambil nomor dari bucket periode tersebut. |
| VN-005 | Setiap Company wajib memiliki satu series default per tipe voucher aktif; integrasi memilih series berdasarkan tipe voucher, bukan input bebas. |
| VN-006 | Perubahan `pattern` hanya berlaku untuk nomor berikutnya; `reset_policy` tidak boleh diubah di tengah bucket yang sudah dipakai. Perubahan series diaudit. |
| VN-007 | Reversal memakai series tipe REVERSAL secara default; opsi memakai series voucher asal (pola Odoo) tidak diaktifkan pada baseline. **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-015). |
| VN-008 | Nomor dokumen sumber (mis. nomor invoice) tetap milik modul operasional ERP dan disimpan di `source_document_id`; tidak menggantikan `voucher_number`. |
| VN-009 | **Nomor yang mengikuti dokumen asal** (DOC-25 K90; nama kolom **Usulan**). Bila `pattern` memuat `{SOURCE}`, nomornya disalin dari dokumen asal dan counter tidak dipakai. Dokumen tanpa asal memakai `pattern_without_source` dengan counter seri itu. Kolom itu terisi hanya bila `pattern` memuat `{SOURCE}`, dijaga CHECK. Dokumen yang menggabungkan beberapa asal mengikuti asal pertama. Awalan yang berbeda (mis. `L`) membuat kedua bentuk tidak bertabrakan. |
| VN-010 | **Urutan nomor Purchase Request dan PO** (DOC-25 K98). Dihitung per PT **dan** kode cabang, dan dimulai ulang tiap tahun buku. Bulan di nomor hanya keterangan, tidak memulai ulang urutan. Caranya: `reset_policy = FISCAL_YEAR`, dan bila pola memuat `{BRANCH}`, `bucket_key` memuat tahun dan kode cabang, misalnya `2027/ABC`. Tanpa kolom baru. Contoh: PR ketiga cabang ABC di bulan Juli 2027 adalah `003/7/PR/ABC/2027`, walaupun bulan sebelumnya sudah ada dua. |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-04, FD-05, FD-06, FD-07, FD-31 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
