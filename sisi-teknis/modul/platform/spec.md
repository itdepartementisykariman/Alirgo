# Platform: audit, bahasa, dan akses dukungan (M0)

| | |
|---|---|
| Status | **Sebagian.** Audit writer dan kerangka bahasa siap. Akses dukungan dan layar audit masih punya bagian yang belum dirancang |
| Milestone | M0 untuk audit writer dan kerangka bahasa, tanpa modul pendahulu. SCR-24 dan SCR-25 butuh user, role, dan Company dari M1, dan belum punya milestone ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-20, FD-21, FD-42 |
| Kebutuhan | FR-005 … (lihat tabel Kebutuhan) |
| Selesai bila | Uji lintas tenant otomatis jalan di CI. Dua database tenant dapat dibuat dari template dan dimigrasi. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/platform) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Akses dukungan platform | **Sebagian** | Prioritas P1. Persetujuan Tenant Administrator jelas. Sisi operator, kolom sesi, dan batas mode baca-tulis belum dirancang ([terbuka 12–15](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| B. Audit trail | **Sebagian** | Audit writer siap setelah kolom kode pesan ditambahkan ([terbuka 11](terbuka.md#4-yang-belum-ada-di-dokumen)). Batas lihat di SCR-25 dan lama simpan belum ditetapkan ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen), [terbuka 1](terbuka.md#1-keputusan-yang-memblokir)) |
| C. Bahasa antarmuka dan lokalisasi (multi-bahasa) | Siap dibangun | Untuk P0 (FR-060–FR-063). Bagian P1 menunggu daftar master ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)) |

**Di luar modul ini:** isolasi tenant, login, login dua langkah, user, dan role ([fondasi](../fondasi/spec.md), M1); ekspor laporan SCR-20 ([laporan](../laporan/spec.md), M5); riwayat status voucher ([voucher](../voucher/spec.md), M3); log pesan integrasi SCR-21 ([integrasi](../integrasi/spec.md), M8); format cetak dokumen ke pelanggan dan pemasok ([penjualan](../penjualan/spec.md), [pembelian](../pembelian/spec.md)).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-005 | P1 | Platform administrator dapat melakukan akses dukungan terbatas melalui mekanisme terotorisasi dan tercatat. [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-060 | P0 | Antarmuka tersedia dalam `en-US` dan `id-ID`. Pengguna memilih bahasa di profil; bila tidak memilih, berlaku default tenant (CFG-A07), lalu `en-US`. |
| FR-061 | P0 | Pesan validasi, peringatan, label status, dan notifikasi (in-app dan email) diterjemahkan; pesan selalu menampilkan kodenya. Audit dan log menyimpan kode pesan dan parameter, bukan teks. [⚠11](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-062 | P0 | Laporan dan ekspor memakai bahasa pengguna yang menjalankannya untuk judul dan kolom; nilai, kode, dan total identik di semua bahasa. Job terjadwal memakai bahasa pembuat job. |
| FR-063 | P0 | Katalog terjemahan dikelola per kunci dan dirilis bersama aplikasi; kunci tanpa terjemahan tampil dalam bahasa sumber dan tercatat; rilis ditolak bila cakupan kunci P0 belum 100%. API, kode, dan nama kolom template impor tetap bahasa Inggris. |
| FR-064 | P1 | Nama alternatif per bahasa untuk data master tertentu (Account, Item, Item Group, UOM, Payment Terms, Stock Entry Type, Stock Adjustment Reason); nama asli tetap wajib; pencarian berlaku untuk keduanya. Daftar master **Perlu konfirmasi** Finance. [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| FR-065 | P1 | Dokumen cetak dan email ke pihak luar (Quotation, Sales Order, Delivery Note, Sales Invoice, Purchase Order) memakai bahasa pihak (`print_locale` Customer/Supplier), default CFG-A09. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-24 | Support Access | Akses Dukungan | Administration › Support Access | FD-20 |
| SCR-25 | Audit Trail | Jejak Audit | Administration › Audit Trail | FD-21 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `support.approve` | Menyetujui/mengakhiri sesi akses dukungan | `TENANT_ADMIN` [⚠12](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `audit.view` | Melihat audit trail | `TENANT_ADMIN`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY` [⚠7](terbuka.md#3-pertentangan-antar-dokumen) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `report.export` | Mengekspor laporan | `FIN_ADMIN`, `ACCOUNTANT`, `FINANCE_OFFICER`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `BU_APPROVER` |

Server memeriksa **permission**, bukan nama role.

---

## A. Akses dukungan platform (SCR-24)

_FD-20_

**Referensi:** FR-005, SOD-06, SWL-12.

Alur: operator platform mengajukan sesi (alasan, scope Company, mode baca/baca-tulis, durasi) → Tenant Administrator menyetujui/menolak → sesi aktif sampai kedaluwarsa atau diakhiri → semua aksi selama sesi tercatat dan dapat dilihat Tenant Administrator. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) Durasi maksimum default 4 jam (**Ditetapkan (7 Des 2026, penerapan usulan)**; dapat ditinjau Security). Role `PLATFORM_SUPPORT` wajib login dua langkah (DOC-17 §9, DOC-25 K84).

## B. Audit trail (SCR-25)

_FD-21_

**Referensi:** FR-004, FR-020, NFR-003.

Filter: rentang waktu, pelaku (user/service/operator), tipe objek, ID/nomor objek, aksi, hasil (SUCCESS/DENIED/FAILED), correlation ID. Detail menampilkan nilai sebelum/sesudah (data sensitif dimasking). [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) Audit trail read-only dan dapat diekspor oleh pemegang `audit.view` + `report.export`. [⚠1](terbuka.md#1-keputusan-yang-memblokir)

Selain perubahan data, kejadian berikut wajib masuk audit:

| Kejadian | Sumber |
|---|---|
| NIK pemasok perorangan dibuka (`supplier.identity`) | R-34.27, DOC-25 K91 |
| NIK atau berkas PPJB pembeli unit dibuka (`property_buyer.identity`): siapa, kapan, dan penjualan mana | R-45.3, DOC-25 K53 |
| Reset perangkat login dua langkah: pengajuan, persetujuan, dan penghentian sesi | R-19.7, DOC-25 K84 |
| Perubahan parameter grup dan kebijakan PT yang dijaga: pengaju, alasan, penyetuju, serta nilai lama dan baru | R-24.3, R-24.4, R-03.7, DOC-25 K93 |

## C. Bahasa antarmuka dan lokalisasi (multi-bahasa)

_FD-42_

**Referensi:** FR-060–FR-065, BR-024, NFR-015, NFR-019, CFG-A07–CFG-A09, §4.0. Acuan perilaku: Odoo (bahasa per pengguna, *Translations*, bahasa dokumen per mitra), ERPNext (*Language* per User, *Translation*, *Print Language* per Customer/Supplier). **Ditetapkan 8 Des 2026.**

**Tujuan:** satu aplikasi dapat dipakai dalam bahasa Inggris dan Indonesia tanpa mengubah data, kode, atau hasil pembukuan; nama resmi semua elemen memakai bahasa Inggris agar dokumen, kode, dan dukungan memakai istilah yang sama.

| Hal | Ketentuan |
|---|---|
| Bahasa P0 | `en-US` (bahasa sumber) dan `id-ID`. Bahasa lain dapat ditambah sebagai paket terjemahan tanpa perubahan kode (P2). |
| Bahasa sumber | Inggris. Nama resmi menu, layar (§4.0), field, status, dan kunci pesan ditulis dalam bahasa Inggris; terjemahan Indonesia dipetakan per kunci. |
| Penentuan bahasa | Pilihan pengguna (`APP_USER.preferred_locale`) → default tenant (`TENANTS.default_locale` di `erp_master`, CFG-A07) → `en-US`. |
| Tempat mengganti | Pemilih bahasa di header (profil pengguna); default tenant di Setup Wizard (SCR-01) dan dapat diubah `TENANT_ADMIN` di Users & Roles (SCR-23). [⚠6](terbuka.md#3-pertentangan-antar-dokumen) |

| ID | Aturan |
|---|---|
| R-42.1 | Semua teks antarmuka memakai **kunci terjemahan**, tidak ada teks yang ditulis langsung di kode. Pola kunci: `menu.<menu>`, `screen.<SCR>.title`, `field.<entity>.<field>`, `status.<STATUS>`, `msg.<kode pesan>`, `notif.<event>`. |
| R-42.2 | Yang diterjemahkan: menu, judul layar, label field, tombol, tab, status, pesan validasi dan peringatan (ACC-VAL, ACC-WARN, OPS-VAL), notifikasi in-app dan email, judul kolom laporan dan ekspor, teks bantuan, serta baris keterangan pada template impor. |
| R-42.3 | Yang **tidak** diterjemahkan: kode (akun, Item, dokumen, SCR, ACC-VAL, permission), nilai status di API dan database, nama kolom template impor, isi yang diketik pengguna (deskripsi voucher, catatan), dan nilai pembukuan (BR-024). API memakai kode dan nama field bahasa Inggris untuk semua bahasa. |
| R-42.4 | Pesan selalu menampilkan **kode + teks** (mis. `ACC-VAL-014 — Anda tidak memiliki izin untuk aksi ini` / `ACC-VAL-014 — You are not permitted to perform this action`) agar dukungan lintas bahasa memakai kode yang sama. |
| R-42.5 | AUDIT_EVENT, riwayat status, dan log menyimpan **kode pesan dan parameternya**, bukan teks terjemahan; teks dirender dalam bahasa pembaca saat ditampilkan. [⚠11](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-42.6 | Kunci tanpa terjemahan `id-ID` ditampilkan dalam `en-US` dan dicatat sebagai *missing translation* di log; rilis ditahan bila cakupan terjemahan kunci P0 < 100% (NFR-019). |
| R-42.7 | Format angka, tanggal, dan pemisah desimal mengikuti locale pengguna untuk tampilan dan input; nilai disimpan netral sesuai presisi setup (NFR-015). Mengganti bahasa tidak mengubah angka yang tersimpan. |
| R-42.8 | Laporan dan ekspor memakai bahasa pengguna yang menjalankannya; job terjadwal memakai bahasa pembuat job. Nama akun dan master tampil sesuai nama aslinya, kecuali ada terjemahan master (R-42.9). [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-42.9 | **(P1)** Terjemahan data master: nama alternatif per bahasa untuk ACCOUNT, ITEM, ITEM_GROUP, UOM, PAYMENT_TERMS, STOCK_ENTRY_TYPE, dan STOCK_ADJUSTMENT_REASON disimpan di TRANSLATION. Nama asli tetap wajib; pencarian berlaku untuk nama asli dan terjemahan. Daftar master **Perlu konfirmasi** Finance. [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| R-42.10 | **(P1)** Dokumen cetak dan email ke pihak luar (Quotation, Sales Order, Delivery Note, Sales Invoice, Purchase Order) memakai bahasa pihak (`print_locale` pada CUSTOMER/SUPPLIER), default CFG-A09. Format faktur pajak mengikuti ketentuan perpajakan dan di luar lingkup (e-Faktur). |
| R-42.11 | Katalog terjemahan dikelola di repositori aplikasi dan dirilis bersama aplikasi; tenant tidak dapat mengubah terjemahan di P0. Pengubahan label per tenant adalah P2. |
| R-42.12 | Dokumen spesifikasi, SOP, dan Workbook merujuk menu dan layar dengan nama resmi bahasa Inggris dan kode SCR; label Indonesia diambil dari §4.0. |

**Validasi:** locale yang tidak ada di daftar CFG-A08 ditolak saat disimpan ke profil atau tenant (ACC-VAL-041).

**Kriteria penerimaan (contoh):** Given pengguna dengan `preferred_locale = id-ID`, when membuka SCR-40, then judul tampil "Barang" dan menu "Persediaan"; when pengguna mengganti ke `en-US`, then judul tampil "Item" tanpa logout dan data Item tidak berubah. Given voucher ditolak ACC-VAL-014 oleh pengguna `id-ID`, when auditor `en-US` membuka audit trail, then pesan tampil dalam bahasa Inggris dengan kode yang sama. Given kunci baru tanpa terjemahan `id-ID`, when pipeline rilis berjalan, then rilis gagal dengan daftar kunci yang hilang.

---

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Permintaan akses dukungan | TENANT_ADMIN | In-app (email menunggu GAP-05, CFG-N04) |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| ACC-VAL-041 | Bahasa tidak didukung | "Bahasa {locale} tidak aktif. Pilih salah satu: {daftar}." / "Language {locale} is not enabled. Choose one of: {list}." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-005a | FR-005, P1 | Given akses dukungan tidak disetujui atau alasan kosong, when operator mencoba memulai sesi, then sistem menolak. |
| AC-005b | FR-005, P1 | Given sesi dukungan disetujui, when data dibaca/diubah, then identitas, alasan, waktu, scope, dan tindakan tercatat. [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-060a | FR-060, P0 | Given pengguna baru tanpa pilihan bahasa dan default tenant `id-ID` (CFG-A07), when login pertama, then antarmuka tampil dalam bahasa Indonesia. |
| AC-060b | FR-060, P0 | Given pengguna memilih `en-US` di menu profil, when pilihan disimpan, then menu, judul layar, label field, dan tombol berubah ke bahasa Inggris tanpa logout dan tanpa perubahan data. |
| AC-060c | FR-060, P0 | Given pengguna memilih locale yang tidak aktif, when disimpan, then ditolak ACC-VAL-041. |
| AC-061a | FR-061, P0 | Given pengguna `id-ID` ditolak ACC-VAL-014, when pesan tampil, then format "ACC-VAL-014 — {teks Indonesia}". |
| AC-061b | FR-061, P0 | Given kejadian tersebut, when auditor `en-US` membuka Audit Trail (SCR-25), then pesan tampil "ACC-VAL-014 — {teks Inggris}" dari kode dan parameter yang tersimpan. |
| AC-061c | FR-061, P0 | Given notifikasi email approval, when penerima memakai `en-US`, then subjek dan isi email berbahasa Inggris. |
| AC-062a | FR-062, P0 | Given Trial Balance PT A1 Desember diekspor oleh pengguna `id-ID` dan `en-US`, when dibandingkan, then semua kode akun, saldo, dan total identik; hanya judul dan nama kolom berbeda. |
| AC-062b | FR-062, P0 | Given job ekspor terjadwal dibuat pengguna `en-US`, when job berjalan, then berkas memakai bahasa Inggris. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-063a | FR-063, P0 | Given kunci baru tanpa terjemahan `id-ID`, when pipeline rilis berjalan, then rilis gagal dengan daftar kunci yang hilang. |
| AC-063b | FR-063, P0 | Given kunci hilang lolos ke produksi, when layar dibuka pengguna `id-ID`, then teks `en-US` tampil dan log *missing translation* tercatat. |
| AC-063c | FR-063, P0 | Given template impor diunduh pengguna `id-ID`, when dibuka, then nama kolom tetap bahasa Inggris dan baris keterangan berbahasa Indonesia. |
| AC-064a | FR-064, P1 | Given akun 4130 "Pendapatan penjualan barang" diberi terjemahan en "Sales revenue – goods", when pengguna `en-US` membuka General Ledger, then nama terjemahan tampil dengan kode 4130. |
| AC-064b | FR-064, P1 | Given terjemahan dihapus, when laporan dibuka, then nama asli tampil. |
| AC-064c | FR-064, P1 | Given pengguna mencari "Sales revenue", when memilih akun di voucher, then akun 4130 ditemukan. |
| AC-065a | FR-065, P1 | Given Customer `CUST-00045` ber-`print_locale = en-US`, when Sales Invoice dicetak pengguna `id-ID`, then dokumen cetak berbahasa Inggris. |
| AC-065b | FR-065, P1 | Given Customer tanpa `print_locale`, when dokumen dicetak, then bahasa mengikuti CFG-A09. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-024 | Bahasa tidak memengaruhi data: kode, nilai, validasi, dan hasil posting identik di semua bahasa. Bahasa sumber dan nama resmi menu, layar, field, status, dan pesan adalah bahasa Inggris; bahasa lain hanya terjemahan tampilan. |
| SOD-06 | Sesi akses dukungan tidak dapat melakukan approve, post, reversal, close, atau reopen. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-A07 | Bahasa default tenant | `id-ID` (**Asumsi**: mayoritas pengguna berbahasa Indonesia; dapat diubah) |
| CFG-A08 | Bahasa aktif | Keduanya aktif |
| CFG-A09 | Bahasa default dokumen cetak ke pihak luar (P1) | Sama dengan CFG-A07 |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-20, FD-21, FD-42 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
