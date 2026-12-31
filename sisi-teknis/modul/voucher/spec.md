# Voucher, persetujuan, dan posting (M3, M4)

| | |
|---|---|
| Status | **Sebagian.** Pencatatan, posting, dan mesin persetujuan bisa dimulai. Tabel `WORKFLOW_*` sudah masuk ERD (DOC-06 §5.4A, 28 Des 2026, DOC-25 K50) dan layar SCR-59 sudah dirancang (FD-49, K73). Desain dikunci 15 Januari 2027; Tech Lead mengoreksi sambil jalan (K98) |
| Milestone | M3, M4. Butuh M1 (PT, periode), M2 (akun, Cost Center, series), dan M9 (penugasan PT–Project). M6 dan M11 melengkapi validasinya |
| Cakupan | FD-08, FD-09, FD-10, FD-11, FD-12, FD-30, FD-32, FD-49 |
| Kebutuhan | FR-014 … (lihat tabel Kebutuhan) |
| Selesai bila | **M3:** Voucher manual bisa diposting. Nomor tanpa celah pada uji konkurensi. Contoh pembulatan AC-037b lulus.<br>**M4:** SOD-01/SOD-02 ditolak. Reversal menghasilkan GL berlawanan dan relasi ke voucher asal. PO yang sudah diajukan tetap memakai batas lama setelah batasnya diubah; pengaju versi alur tidak dapat menyetujuinya (SOD-15). |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/voucher) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Pencatatan voucher | **Sebagian** | Form dan validasi dasar bisa dibangun. Tidak ada kolom Cabang: cabang = sub-project di kolom `project` (DOC-25 K27). Dua field belum punya kolom ([terbuka 20](terbuka.md#4-yang-belum-ada-di-dokumen)). Baris bank diuji penuh setelah M11 ([terbuka 7](terbuka.md#2-ketergantungan-antar-milestone)) |
| B. Workflow approval | Siap dibangun | Mesin dan alur bawaan dulu (WFT-01), 1–5 Februari 2027 (DOC-25 K73). Tabelnya di DOC-06 §5.4A. Batas tingkat kedua Rp 50.000.000 (K67), diputuskan tim proyek (K98) dan terbuka untuk koreksi Finance. Tahap Pending Verification masih **Perlu konfirmasi** ([terbuka 28](terbuka.md#4-yang-belum-ada-di-dokumen)). Voucher APPROVED yang gagal diposting belum punya jalan keluar ([terbuka 10](terbuka.md#3-pertentangan-antar-dokumen)) |
| C. Posting (dari SCR-12) | Siap dibangun | Ikuti urutan kunci DOC-17 §6.1. Round-off untuk voucher lebih dari satu project belum pasti ([terbuka 13](terbuka.md#3-pertentangan-antar-dokumen)) |
| D. Koreksi dan reversal | **Sebagian** | Reversal voucher manual bisa dibangun. Reversal voucher dokumen operasional belum pasti ([terbuka 14](terbuka.md#3-pertentangan-antar-dokumen)) |
| E. Lampiran dan komentar | Siap dibangun | Kolom tanda "tidak berlaku" belum ada ([terbuka 25](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| F. Jurnal antar-PT berpasangan | **Sebagian** | Belum punya milestone ([terbuka 8](terbuka.md#2-ketergantungan-antar-milestone)). Isian sisi PT lawan belum punya tempat simpan ([terbuka 21, 22](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| G. Template jurnal | Siap dibangun | Belum punya milestone ([terbuka 8](terbuka.md#2-ketergantungan-antar-milestone)). Template antar-PT butuh bagian F |
| H. Alur Persetujuan (SCR-59) | **Sebagian** | Rancangan disetujui pengguna 29 Des 2026 (DOC-25 K73). Tombol tambah langkah, persetujuan orang kedua, dan jadwal layar (22–26 Februari 2027) diputuskan tim proyek (K98), terbuka untuk koreksi PM. Yang belum ada tinggal layarnya ([terbuka 27](terbuka.md#4-yang-belum-ada-di-dokumen)). Sampai layarnya jadi, perubahan batas dikerjakan developer dengan persetujuan Finance Controller |
| Delegasi (SCR-60), simulasi, penyetuju tambahan, persetujuan bersamaan, pengingat | Tidak dibangun | Menyusul setelah go-live (DOC-25 K73, FD-49). Penyetuju berhalangan memakai penugasan role sementara (R-09.5) |

**Di luar modul ini:** tipe voucher, series, COA, dan Cost Center ([M2](../akun-dimensi/spec.md)); dimensi dan filternya ([M6](../akun-dimensi/spec.md)); saldo awal dan tutup periode ([M7](../tutup-buku/spec.md)); jurnal dari rekening koran dan pemindahan dana antar-project ([M11](../bank/spec.md)); faktur dan Payment Entry ([M14, M15](../faktur-pembayaran/spec.md)); Voucher Pengeluaran dan Jenis Biaya ([M17](../spk-pengeluaran/spec.md)); RAB ([M14](../pembelian/spec.md)); jurnal penutup tahun ([M7](../tutup-buku/spec.md)); jurnal otomatis dari dokumen operasional ([M8](../integrasi/spec.md), [M13](../stok/spec.md)). SCR-13 dibangun di sini, tetapi jenis item selain Voucher baru terisi di M7 dan M13–M18. Modul workflow di sini dipakai semua dokumen; isi alur tiap dokumen (WFT-02 dan seterusnya) ada di DOC-24 §10 dan di modul pemiliknya.

**Tambahan untuk tabel di bawah:**

- Uji posting juga mencakup AC-037b (pembulatan, teksnya di [Fondasi](../fondasi/spec.md)) serta AC-039b, AC-039c, dan AC-039d (nomor tanpa celah, teksnya di [akun-dimensi](../akun-dimensi/spec.md)).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-014 | P0 | Sistem harus mendukung voucher manual dan voucher dari sumber ERP dengan nomor, tanggal dokumen, tanggal posting, Company, mata uang, baris, deskripsi, dan referensi. |
| FR-015 | P0 | Setiap voucher harus seimbang: total debit sama dengan total kredit dalam mata uang pembukuan dengan presisi pembulatan yang dikonfigurasi. |
| FR-016 | P0 | Sistem harus memvalidasi akun posting, Company, periode, currency, status master, dimensi, Cost Center, serta hak akses sebelum submit dan posting. |
| FR-017 | P0 | Sistem menyediakan status workflow yang dapat dibedakan, minimal Draft, Submitted/Pending Approval, Approved, Posted, Rejected, Cancelled, dan Reversed. |
| FR-018 | P0 | Sistem mendukung pemisahan tugas untuk menyiapkan, menyetujui, memposting, dan menutup periode sesuai konfigurasi. |
| FR-019 | P0 | Posting harus bersifat atomik dan idempotent untuk mencegah GL entry ganda akibat retry atau permintaan berulang. |
| FR-020 | P0 | Posting menghasilkan GL entries yang immutable dan dapat ditelusuri ke voucher, baris, pengguna/proses, dan source document. |
| FR-021 | P0 | Voucher posted tidak dapat diedit atau dihapus langsung; koreksi menggunakan reversal/koreksi dengan relasi ke voucher asal. |
| FR-022 | P0 | Workflow persetujuan mendukung aturan berdasarkan Company, nilai, jenis voucher, akun, atau dimensi sesuai konfigurasi yang disepakati. P0 sejak 29 Des 2026, karena batas PO dan pembayaran dipakai saat go-live (DOC-25 K67, K73); rinciannya FR-WF di DOC-24 §8. |
| FR-023 | P1 | Sistem mendukung lampiran dan komentar/justifikasi yang mengikuti kontrol akses dan retensi tenant. |
| FR-042 | P0 | Setiap baris jurnal wajib bertanda project, termasuk akun Neraca, dan setiap voucher seimbang per project. |
| FR-048 | P1 | Penanda transaksi antar-PT (PT lawan) wajib sejak awal. Tanpa eliminasi di fase pertama. |
| FR-056 | P0 | Jurnal antar-PT berpasangan otomatis (pola *Inter Company Journal Entry* ERPNext): satu voucher satu PT; baris ke akun antar-PT wajib PT lawan serta akun dan project di sisi lawan; sistem membuat voucher pasangan di PT lawan yang saling bertaut. **D-ORG-18 (Ditetapkan (7 Des 2026, penerapan usulan)):** voucher pasangan diposting otomatis bersama voucher asal tanpa approval terpisah di PT lawan; tetap terlihat di buku PT lawan dan dibatalkan berpasangan (menutup R-30.2). |
| FR-058 | P1 | Template jurnal: pola baris (akun, project, PT lawan, proporsi) yang dapat dipakai ulang untuk jurnal manual, termasuk alokasi biaya bersama dan transfer kas antar-PT. Jurnal berulang terjadwal tetap P2 (GAP-03). |

Kebutuhan modul workflow (FR-WF-001–031) ada di [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §8. Tiga di antaranya khusus untuk layar Alur Persetujuan:

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-WF-027 | P0 (DOC-25 K62, K73; diputuskan tim proyek 31 Des 2026, K98) | Tampilan sederhana di SCR-59: daftar level berisi urutan, siapa, dan kapan dipakai, dengan tombol tambah level. Sistem menyusun state dan transisinya. Batas nilai tiap level hanya diubah di sini. Editor tabel state dan transisi, untuk alur yang tidak dapat ditulis sebagai daftar level, menyusul setelah go-live. |
| FR-WF-028 | P0 (DOC-25 K62, K73; diputuskan tim proyek 31 Des 2026, K98) | Versi alur baru berlaku setelah disetujui orang kedua (D-WF-12). Penyetuju melihat perbedaan dengan versi yang berlaku. |
| FR-WF-029 | P0 (DOC-25 K62, K73, K98) | Bila tidak ada pemegang role suatu level pada scope dokumen, atau satu-satunya pemegangnya adalah pengaju, level itu dilewati ke level berikutnya dan tercatat di riwayat. Bila tidak ada level berikutnya, dokumen tidak dapat diajukan dan admin diberi tahu. **Langkah wajib tidak dilewati:** dokumen menunggu dan admin diberi tahu (D-WF-14). Pengecualian DBO (BR-WF-05) tidak berubah. **Pengajuan milik pengganti tidak dilewati:** bila ia satu-satunya pemegang langkah itu, dokumen menunggu dan admin diberi tahu (DOC-25 K87, **Usulan**). |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-09 | Approval Rule | Aturan Persetujuan | —. **Tidak dibangun.** Digantikan SCR-59 (DOC-25 K5, K73) | FD-09 |
| SCR-11 | Voucher List | Daftar Voucher | Accounting › Voucher List | FD-08 |
| SCR-12 | Voucher | Voucher | Accounting › Voucher | FD-08, FD-30 |
| SCR-13 | Approval Inbox | Kotak Persetujuan | Home › Approval Inbox | FD-09 |
| SCR-36 | Journal Template | Template Jurnal | Accounting › Journal Template | FD-32 |
| SCR-59 | Workflow | Alur Persetujuan | Settings › Accounting › Workflow. Menggantikan SCR-09 (DOC-25 K5, K73) | FD-49 |
| SCR-60 | Approval Delegation | Delegasi Persetujuan | Home › Approval Delegation. P1; menyusul setelah go-live | FD-09 (usulan, DOC-24 §12) |

| Permission | Arti | Pemegang default |
|---|---|---|
| `workflow.manage` | Menyusun dan mengajukan alur persetujuan beserta batas nilainya (SCR-59, DOC-25 K73) | `FIN_ADMIN` |
| `workflow.approve` | Menyetujui atau mengembalikan perubahan alur; bukan pengajunya (SOD-15) | `CONTROLLER` |
| `workflow.view` | Melihat alur, versi, dan riwayat perubahannya | `FIN_ADMIN`, `CONTROLLER`, `AUDITOR` |
| `voucher.view` | Melihat voucher | `FIN_ADMIN`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`; `BU_APPROVER` (DBO) untuk BU atau project yang dipegangnya |
| `voucher.create` | Membuat dan mengubah draft milik sendiri | `ACCOUNTANT`, `GROUP_TREASURY` |
| `voucher.submit` | Mengajukan voucher | `ACCOUNTANT` |
| `voucher.cancel_any` | Membatalkan draft milik pengguna lain | `FIN_ADMIN` |
| `voucher.approve` | Approve/reject voucher | `APPROVER`; `CONTROLLER` untuk tingkat 2 (DOC-25 K67) |
| `voucher.post` | Memposting voucher APPROVED | `ACCOUNTANT`, `APPROVER`; `GROUP_TREASURY` hanya bila CFG-P01 = `PREPARE_POST` |
| `voucher.reverse` | Membuat reversal/koreksi voucher POSTED | `ACCOUNTANT` |
| `master.manage` | Kelola COA dan Cost Center | `FIN_ADMIN` |

Server memeriksa **permission**, bukan nama role. DBO (`BU_APPROVER`) tidak memegang `voucher.approve` dan `voucher.post`; keduanya milik `APPROVER`, yang hanya dapat diberikan untuk PT (DOC-25 K77).

---

## A. Pencatatan voucher (SCR-11, SCR-12)

_FD-08_

**Referensi:** FR-014–FR-016, FR-023, BR-002–BR-005, SD-02.

**Voucher List (SCR-11):** filter status, tipe, rentang tanggal posting, nomor/draft ref, pembuat, origin (MANUAL/INTEGRATION/IMPORT/SYSTEM), akun, dimensi. Kolom: nomor atau draft ref, tanggal posting, tipe, deskripsi, total, status, pembuat, origin.

**Header Voucher form (SCR-12):**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Tipe voucher | Pilihan tipe dengan entri manual = Ya | Ya | |
| Jenis entri | Journal Entry / Bank Entry / Cash Entry / Contra Entry | Ya | Default Journal Entry. Bank/Cash Entry mewajibkan minimal satu baris akun bank/kas; Contra Entry untuk mutasi antar akun kas/bank (pola *entry type* ERPNext) [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Dari template | Lookup Journal Template (SCR-36) | Tidak | Mengisi baris awal dari template; semua baris tetap dapat diubah sebelum submit (FD-32) |
| Nomor / Draft ref | Read-only | — | Nomor final setelah posting |
| Tanggal dokumen | Tanggal | Ya | |
| Tanggal posting | Tanggal | Ya | Harus dalam fiscal year (ACC-VAL-002) dan periode OPEN saat submit/posting (ACC-VAL-003) |
| Mata uang | Read-only = mata uang dasar | — | Multi-currency belum aktif |
| Deskripsi | Teks | Ya | |
| Referensi eksternal | Teks | Tidak | [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |

**Grid baris:**

| Kolom | Wajib | Aturan |
|---|---|---|
| Akun | Ya | Akun Posting aktif (ACC-VAL-004/005) |
| Cost Center | Sesuai akun | ACC-VAL-008/009 |
| Kolom per dimensi aktif | Sesuai aturan FD-06 | Pemilih nilai seperti tag |
| Debit | Salah satu | ≥ 0, dibulatkan saat keluar field |
| Kredit | Salah satu | ≥ 0; satu baris tidak boleh berisi debit dan kredit sekaligus atau keduanya nol (ACC-VAL-007) |
| Keterangan baris | Tidak | Default dari deskripsi header |

**Footer:** Total Debit, Total Kredit, Selisih (merah bila ≠ 0).

**Tombol aksi per status:**

| Status | Aksi tersedia (sesuai permission) |
|---|---|
| DRAFT | Simpan, Validasi, Submit, Batalkan draft, Lampiran, Komentar |
| SUBMITTED | Lihat; approver melihat Approve/Reject di Approval Inbox |
| APPROVED | Posting, Lampiran, Komentar [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |
| POSTED | Reversal, Lihat GL, Lampiran, Komentar [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| REJECTED | Revisi (kembali ke DRAFT), Batalkan |
| CANCELLED / REVERSED | Lihat |

**Waktu validasi:**

| Saat | Validasi |
|---|---|
| Simpan draft | Format field, header wajib, minimal satu baris, pembulatan nominal. Draft boleh belum seimbang. |
| Validasi / Submit | Seluruh aturan: fiscal year, periode OPEN, akun, Cost Center, dimensi wajib, nilai dimensi, filter, keseimbangan (ACC-VAL-002–012, 016), aturan approval tersedia (ACC-VAL-030), PT aktif (ACC-VAL-032), penugasan project, seimbang per project, rekening bank, dan PT lawan (ACC-VAL-033–036, 039). Semua error ditampilkan sekaligus. |
| Posting | Validasi ulang seluruh aturan pada saat posting (master/periode dapat berubah sejak submit) + permission dan SoD. |

| Aturan | Deskripsi |
|---|---|
| R-08.1 | Draft hanya dapat diubah pembuatnya (FDD-03). |
| R-08.2 | Voucher ≠ DRAFT tidak dapat diubah atau dihapus (ACC-VAL-015). |
| R-08.3 | Membatalkan draft memerlukan alasan bila dilakukan oleh selain pembuat; draft batal tidak pernah bernomor. |
| R-08.4 | Revisi dari REJECTED mengembalikan voucher ke DRAFT dengan riwayat keputusan approver tetap tersimpan. |
| R-08.5 | Dimensi **Project** wajib di setiap baris, termasuk akun Neraca. Project harus ditugaskan ke Company pada tanggal posting (ACC-VAL-033, BR-018). [⚠7](terbuka.md#2-ketergantungan-antar-milestone) |
| R-08.6 | Voucher harus seimbang **per project** (BR-017). Bila baris memakai lebih dari satu project, selisih per project hanya boleh diseimbangkan dengan akun sistem **Rekening antar-project** (ACC-VAL-034). [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| R-08.7 | Baris akun bank wajib memilih rekening bank milik Company dan project yang terdaftar untuk rekening itu (ACC-VAL-035, BR-022). [⚠7](terbuka.md#2-ketergantungan-antar-milestone) |
| R-08.8 | Bila CFG-P06 = Ya, baris ke akun antar-perusahaan (`is_intercompany`) wajib mengisi PT lawan yang berbeda dari Company voucher (ACC-VAL-036, BR-023). |
| R-08.9 | Satu voucher hanya untuk satu PT (D-ORG-15). Semua baris memakai akun buku PT tersebut dan rekening bank milik PT tersebut. Baris yang memakai akun atau rekening milik PT lain ditolak (ACC-VAL-039); transaksi dengan PT lain dicatat lewat akun 1130/2140 dan pasangan jurnal antar-PT (FD-30). |
| R-08.10 | Panel **Pasangan antar-PT** tampil bila ada baris akun `is_intercompany`. Panel memperlihatkan pratinjau voucher pasangan di PT lawan (akun lawan, project, jumlah) sebelum submit. [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-08.11 | **Status tidak dapat mundur** (DOC-25 K84, DR-013). Voucher POSTED hanya dapat menjadi REVERSED. SUBMITTED dan APPROVED tidak kembali ke tahap sebelumnya, dan REJECTED hanya kembali ke DRAFT untuk direvisi (R-08.4) atau dibatalkan. Database ikut menolaknya. Aturan yang sama berlaku untuk dokumen operasional (DR-OPS-006). |
| R-08.12 | **Dokumen yang sudah diajukan tidak dapat diubah isinya, juga barisnya** (DOC-25 K98; DOC-20 DR-OPS-075; DOC-06 DR-013). Berlaku untuk voucher, dokumen operasional, RAB, biaya awal unit, persetujuan proyek, perubahan harga atau status unit, addendum, pembatalan penjualan, dan impor saldo awal. Koreksi lewat penolakan lalu draf, atau versi baru. Dua hal tetap dapat diisi: bukti pajak ganti nama selama menunggu pemeriksaan (R-46.24), dan potongan pembatalan setelah DBO menyetujui (R-47.2). Galat database EA004 tampil sebagai "dokumen sudah diajukan" (409 `INVALID_TRANSITION`). |

## B. Workflow approval (SCR-13, WFT-01)

_FD-09_

**Referensi:** FR-017, FR-018, FR-022, BR-011, CFG-H.

**Diganti modul workflow (17 dan 28 Des 2026, DOC-25 K5, K50).** Penentuan penyetuju dijalankan modul workflow DOC-24, dan layar SCR-09 digantikan SCR-59 (FD-49). Aturan di bawah menjelaskan perilaku voucher yang harus dihasilkan WFT-01, bukan tabel tersendiri. Datanya ada di DOC-06 §5.4A.

**Isi aturan** (sekarang ditulis sebagai langkah di SCR-59): Company, tipe voucher (opsional), nominal min–max (berdasarkan total debit), akun (opsional, termasuk turunan bila grup), dimensi + nilai (opsional), step, role approver, prioritas (angka kecil = prioritas tinggi), berlaku dari/sampai, status.

**Algoritma penentuan approver saat submit:**

1. Bila tipe voucher `perlu approval = Tidak`, voucher langsung APPROVED (dan diposting otomatis bila FDD-02/auto-post berlaku). [⚠6](terbuka.md#2-ketergantungan-antar-milestone)
2. Ambil aturan aktif yang cocok dengan Company, tipe voucher, total debit, akun (minimal satu baris cocok), dan dimensi (minimal satu baris cocok).
3. Kelompokkan per prioritas; ambil kelompok prioritas tertinggi yang memiliki aturan cocok.
4. Step disusun berurutan menurut `step`. Setiap step diselesaikan oleh satu user dengan role approver dalam scope Company.
5. Bila tidak ada aturan cocok dan tipe voucher memerlukan approval, submit ditolak (ACC-VAL-030) agar Finance Administrator melengkapi aturan.
6. Dua aturan dengan prioritas dan kondisi tumpang tindih tetapi step/role berbeda ditolak saat konfigurasi (ACC-VAL-027).

**Approval Inbox (SCR-13):** antrean terpadu (ditetapkan 8 Des 2026, DOC-22 F-05) berisi semua item yang menunggu keputusan user, di menu Home:

| Jenis item | Sumber | Permission penyetuju | SoD |
|---|---|---|---|
| Voucher (termasuk Payment Entry) | FD-09 | voucher.approve | SOD-01, SOD-02 [⚠26](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Material Request | FD-36 | material_request.approve | OPS-SOD-01 |
| Purchase Order (termasuk tingkat dua) | FD-36 | purchase_order.approve | OPS-SOD-02 |
| Verifikasi Purchase Invoice | FD-36 | purchase_invoice.verify | OPS-SOD-03 |
| Verifikasi Payment Entry pengeluaran tanpa PI (R-33.7) | FD-33 | payment_entry.verify | SOD-10 [⚠28](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Belanja Langsung | FD-37 | direct_purchase.approve | OPS-SOD-04 |
| Voucher Pengeluaran: mengetahui, verifikasi, otorisasi, keputusan batal | FD-43, DOC-24 WFT-08 | disbursement_voucher.acknowledge / .verify / .authorize | OPS-SOD-09 |
| Perubahan jenis biaya | FD-44 | ops_settings.approve | SOD-16 |
| Sales Order harga khusus / batas kredit | FD-35 | price.override / credit_limit.override | OPS-SOD-06, OPS-SOD-07 |
| Stock Reconciliation | FD-39 | stock_reconciliation.verify, stock_reconciliation.approve | OPS-SOD-05 |
| Persetujuan proyek, perubahan harga, dan diskon unit (DBO) | DOC-24 WFT-09–WFT-11 | kode di DOC-24 §10.11 (usulan) | SOD-11, SOD-12 |
| Pemeriksaan PPJB (Finance proyek) | DOC-24 WFT-12 | kode di DOC-24 §10.11 (usulan) | — |
| Pembatalan unit dan addendum | DOC-24 WFT-13, WFT-14 | kode di DOC-24 §10.11 (usulan) | SOD-13 |
| RAB dan revisinya | FD-48, DOC-24 WFT-15 | budget.approve (usulan) | SOD-13 |
| Saldo awal dan biaya awal unit | FD-13, DOC-24 WFT-16 | opening_balance.approve | SOD-03, SOD-13 |

Kolom: jenis, nomor/draft ref, PT, project, tanggal, deskripsi, nilai, pembuat, umur antrean; filter per jenis dan PT. Aksi: **Approve**, **Reject** (alasan wajib, ACC-VAL-022), **Buka dokumen**, **Delegasi** (P1). Persetujuan tetap dapat dilakukan dari layar dokumen masing-masing; kedua jalur memakai aturan dan pencatatan yang sama (modul workflow DOC-24, 17 Des 2026). Item hanya tampil untuk user yang memegang permission penyetuju dan berada dalam scope Company dokumen; item milik user sendiri ditampilkan tanpa tombol Approve bila SoD terkait aktif.

| Aturan | Deskripsi |
|---|---|
| R-09.1 | SOD-01 dan SOD-02 ditegakkan di UI dan API. |
| R-09.2 | Reject mengubah status ke REJECTED dan menotifikasi pembuat. |
| R-09.3 | Approve step terakhir mengubah status ke APPROVED; bila `auto_post_after_approval = Ya`, sistem langsung menjalankan posting (FD-10) atas nama approver. |
| R-09.4 | Setiap keputusan tercatat (WORKFLOW_ACTION_LOG, riwayat status, audit). |
| R-09.5 | **Penyetuju berhalangan** (DOC-25 K50, K87): fitur delegasi belum ada saat go-live. Tenant Administrator memberi role penyetuju ke pengganti pada PT atau project itu dengan tanggal mulai dan berakhir. Pengganti DBO mendapat `BU_APPROVER`, yang tidak dapat diberikan untuk PT (R-19.6), dan ditandai sebagai pengganti (R-19.8). Pengganti memutuskan pengajuan orang lain. Pengajuannya sendiri menunggu pemegang tetap, atau pemegang lain yang diberi hak di sana. Penugasannya tercatat di audit dan berhenti sendiri pada tanggal akhir. |

### Alur bawaan voucher (WFT-01)

_DOC-24 §10.2_

Isian awal ambang diambil dari CFG-H01 (matriks limit), jumlah tingkat dari CFG-H02, dan role penyetuju dari CFG-H03 (default APPROVER). Tipe voucher yang tidak memerlukan persetujuan juga ditandai di alur ini (DOC-25 K73). Nilai go-live: 1 tingkat; 2 tingkat untuk nominal besar.

| State | Label ID | Status inti | Opsional |
|---|---|---|---|
| Draft | Draf | DRAFT | — |
| Pending Verification | Menunggu Verifikasi | SUBMITTED | Hanya Payment Entry pengeluaran tanpa PI terverifikasi |
| Pending Approval | Menunggu Persetujuan | SUBMITTED | — |
| Pending Level 2 Approval | Menunggu Persetujuan Tingkat 2 | SUBMITTED | — |
| Approved | Disetujui | APPROVED | — |
| Posted | Diposting | POSTED (dijaga sistem) | — |
| Rejected | Ditolak | REJECTED | Ya |
| Cancelled | Dibatalkan | CANCELLED | Ya |

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Approved | Pembuat (`voucher.submit`) | Tipe voucher `requires_approval = Tidak` |
| Draft | Submit | Pending Approval | Pembuat | `requires_approval = Ya`. Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi langsung Approved (OQ-WF-11 ditutup 17 Des 2026, DOC-25 K6) |
| Pending Approval | Approve | Approved | APPROVER (`voucher.approve`) | Nilai di bawah batas CFG-H01, atau batasnya kosong |
| Pending Approval | Approve | Pending Level 2 Approval | APPROVER | Nilai ≥ batas CFG-H01 (usulan Rp 50.000.000, DOC-25 K67); nilai tepat ikut naik |
| Pending Level 2 Approval | Approve | Approved | CONTROLLER / Finance Controller (`voucher.approve`, CFG-H03), bukan penyetuju tingkat 1 (BR-WF-06) | — |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Sama dengan Approve | Alasan wajib |
| Draft | Submit | Pending Verification | Pembuat (`payment_entry.submit`) | Payment Entry `PAY` tanpa PI terverifikasi **dan tanpa Voucher Pengeluaran yang sudah diotorisasi** (FSD R-33.7; DOC-25 K6); menggantikan dua transisi Submit di atas |
| Pending Verification | Verify | Pending Approval, atau Approved bila `requires_approval = Tidak` | ACCOUNTANT (`payment_entry.verify`), bukan pembuat (SOD-10) | — |
| Pending Verification | Return | Draft | Sama dengan Verify | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat atau `voucher.cancel_any` | — |
| Approved | Post | Posted | `voucher.post`, atau sistem bila `auto_post_after_approval = Ya` (FDD-01) | Transisi sistem; layanan posting FD-10 |

Tahap **Pending Verification** adalah usulan pemodelan untuk FSD R-33.7, **Perlu konfirmasi**. [⚠28](terbuka.md#4-yang-belum-ada-di-dokumen)

**Nilai yang dibandingkan dengan batas (DOC-25 K67, K98).** Jurnal manual memakai total debit. Pengembalian uang pelanggan memakai total yang dikembalikan untuk satu pembatalan (**Usulan**), jadi pengembalian Rp 60.000.000 yang dibayar dua kali Rp 30.000.000 tetap naik ke tingkat 2.

Status REVERSED tetap diatur FD-11: voucher reversal punya workflow sendiri sesuai tipe REVERSAL (R-11.3). Kondisi tambahan per akun atau dimensi (CFG-H04) dapat ditulis sebagai syarat "ada baris dengan akun …".

## C. Posting (dari SCR-12)

_FD-10_

**Referensi:** FR-019, FR-020, FR-024, FR-039, BR-004, BR-007, BR-013, SD-02.

**Urutan proses (satu transaksi atomik):**

1. Kunci voucher (pastikan masih APPROVED dan `row_version` cocok), lalu kunci periode posting dan pastikan OPEN. Urutan kunci mengikuti DOC-17 §6.1: voucher → `ACCOUNTING_PERIOD` → `NUMBERING_SEQUENCE` → `ACCOUNT_BALANCE`.
2. Validasi ulang seluruh aturan FD-08 + permission `voucher.post` + SOD-06.
3. Terapkan round-off otomatis bila selisih ≤ batas dan origin diizinkan; selain itu tolak (ACC-VAL-016). [⚠13](terbuka.md#3-pertentangan-antar-dokumen)
4. Ambil nomor dari series default sesuai tanggal posting. [⚠17](terbuka.md#3-pertentangan-antar-dokumen)
5. Buat posting batch dan GL entry (salin akun, Cost Center, dimensi, tanggal, periode), lalu perbarui `ACCOUNT_BALANCE`.
6. Ubah status ke POSTED; catat riwayat dan audit.
7. Commit; tampilkan nomor voucher dan tautan **Lihat GL**.

| Aturan | Deskripsi |
|---|---|
| R-10.1 | Bila salah satu langkah gagal, tidak ada GL, nomor, atau perubahan status yang tersimpan; pengguna melihat pesan dan correlation ID. |
| R-10.2 | Klik ganda/retry dari UI memakai idempotency key per permintaan; hanya satu posting efektif. [⚠15](terbuka.md#3-pertentangan-antar-dokumen) |
| R-10.3 | Dua pengguna memposting voucher yang sama bersamaan: satu berhasil, yang lain menerima status terbaru (POSTED). |
| R-10.4 | Saldo laporan hanya berasal dari GL voucher POSTED/REVERSED. |

## D. Koreksi dan reversal

_FD-11_

**Referensi:** FR-021, BR-006, SD-06.

| Aturan | Deskripsi |
|---|---|
| R-11.1 | Tombol **Reversal** pada voucher POSTED membuka dialog: alasan (wajib), tanggal posting reversal (default FDD-05), opsi **Buat voucher koreksi** setelah reversal. [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| R-11.2 | Sistem membuat voucher tipe REVERSAL berisi baris yang sama dengan sisi debit/kredit dibalik, termasuk Cost Center dan dimensi, tertaut ke voucher asal. |
| R-11.3 | Reversal mengikuti approval tipe REVERSAL; saat diposting, voucher asal berubah menjadi REVERSED. [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| R-11.4 | Voucher yang sudah memiliki reversal POSTED tidak dapat direversal lagi (ACC-VAL-021); voucher yang memiliki reversal dalam proses menampilkan tautan ke reversal tersebut. |
| R-11.5 | Opsi voucher koreksi membuat draft JOURNAL baru berisi salinan baris asal yang dapat diedit, dengan referensi "mengoreksi <nomor asal>". |
| R-11.6 | Tanggal reversal tidak dapat berada di periode CLOSED (ACC-VAL-003). |
| R-11.7 | Jurnal penutup tahun (CLOSING) tidak dapat direversal. Koreksinya lewat jurnal penutup tambahan (R-14.10). |

## E. Lampiran dan komentar

_FD-12_

**Referensi:** FR-023, NFR-010, NFR-012.

| Aturan | Deskripsi |
|---|---|
| R-12.1 | Batas tipe dan ukuran sesuai FDD-07 (ACC-VAL-028). |
| R-12.2 | Lampiran dapat ditambah pada semua status kecuali CANCELLED; lampiran pada voucher POSTED tidak dapat dihapus, hanya ditandai "tidak berlaku" dengan alasan. [⚠25](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-12.3 | Unduhan memerlukan `voucher.view` pada Company terkait; tautan unduh berlaku singkat dan tidak dapat dipakai pengguna lain. |
| R-12.4 | Komentar bersifat append-only dan menampilkan penulis serta waktu. |

## F. Jurnal antar-PT berpasangan (SCR-12)

_FD-30_

**Referensi:** FR-056, BR-017, BR-023, D-ORG-01, D-ORG-08, D-ORG-15, D-ORG-18, DR-027, `Penyelarasan-Mockup_DOC-16.md` §4.3. Acuan perilaku: *Inter Company Journal Entry* ERPNext.

**Alur:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna membuat voucher di satu PT (PT asal). Baris ke akun 1130 Piutang antar-PT atau 2140 Utang antar-PT wajib mengisi PT lawan (ACC-VAL-036). |
| 2 | Untuk setiap baris antar-PT, pengguna mengisi sisi PT lawan di panel Pasangan antar-PT: akun lawan, project, dan rekening bank bila akun lawan adalah bank. Project harus ditugaskan ke PT lawan pada tanggal posting (ACC-VAL-033). [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 3 | Saat voucher asal diposting, sistem membuat voucher pasangan di PT lawan. Baris 1130 di PT asal dipasangkan dengan 2140 di PT lawan, dan sebaliknya. Jumlah, tanggal posting, dan uraian sama dengan baris asal. [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 4 | Kedua voucher saling bertaut lewat `VOUCHER.inter_company_ref_id` dan tampil sebagai tautan di kedua form. |
| 5 | Reversal satu voucher membalik keduanya pada tanggal yang sama. Voucher pasangan tidak dapat diubah atau dibatalkan sendiri. [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |

**Contoh (template 3, mutasi kas PT A1 → PT B1a, Contra Entry):**

| Voucher | Akun | Project | Debit | Kredit |
|---|---|---|---|---|
| PT A1 (asal) | 1130 Piutang antar-PT (PT lawan: PT B1a) | A1 | 40.000.000 | |
| PT A1 (asal) | 1112.nn Bank PT A1 | A1 | | 40.000.000 |
| PT B1a (pasangan otomatis) | 1112.nn Bank PT B1a | B1 | 40.000.000 | |
| PT B1a (pasangan otomatis) | 2140 Utang antar-PT (PT lawan: PT A1) | B1 | | 40.000.000 |

| ID | Aturan |
|---|---|
| R-30.1 | Satu voucher hanya untuk satu PT (R-08.9). Akun atau rekening milik PT lain ditolak (ACC-VAL-039). |
| R-30.2 | Voucher pasangan dibuat oleh sistem dengan pembuat = pengguna yang memposting voucher asal, dan tercatat di audit trail kedua PT. Voucher pasangan diposting otomatis bersama voucher asal tanpa approval terpisah di PT lawan, agar saldo 1130 dan 2140 selalu sama (DR-027); voucher tetap terlihat di buku PT lawan dan dibatalkan berpasangan (R-30.3, langkah 5). **Ditetapkan (7 Des 2026, penerapan usulan)** — D-ORG-18. Berlaku juga untuk pasangan DN/PR transfer barang antar-PT (D-OPS-09). |
| R-30.3 | Pembuatan pasangan gagal (periode PT lawan tertutup, project tidak ditugaskan, akun nonaktif) membatalkan posting voucher asal; tidak ada voucher sepihak. |
| R-30.4 | Kedua voucher wajib seimbang per project di masing-masing PT (BR-017). |
| R-30.5 | Laporan rekonsiliasi antar-PT menampilkan pasangan 1130 ↔ 2140 per PT lawan; selisih ditandai. Eliminasi konsolidasi tetap fase berikutnya (D-ORG-04). |
| R-30.6 | Hak akses: pengguna perlu `voucher.create` di PT asal. Pembuatan pasangan berjalan sebagai proses sistem; pengguna tanpa scope PT lawan hanya melihat nomor dan status voucher pasangan. |

## G. Template jurnal (SCR-36)

_FD-32_

**Referensi:** FR-058, GAP-03 (template), FD-08, FD-30.

**Field template:**

| Field | Tipe | Wajib | Aturan |
|---|---|---|---|
| Kode dan nama template | Teks | Ya | Unik per tenant |
| Jenis entri | Journal / Bank / Cash / Contra | Ya | Diturunkan ke voucher |
| PT | Lookup Company | Tidak | Kosong = dapat dipakai PT mana pun dalam scope pengguna |
| Baris | Akun, project, PT lawan, sisi (D/K), persentase atau jumlah tetap, uraian | Ya | Persentase per sisi berjumlah 100% |
| Status | Aktif / Nonaktif | Ya | |

**Template awal (acuan mockup kedua, sudah dikoreksi K-03 dan K-04):**

| Template | Isi |
|---|---|
| 1. Biaya gym PT A1 (Bank Entry) | Dr 5210 (Project A1) / Cr Bank PT A1 (Project A1). |
| 2. Alokasi biaya bersama Project E2 60/40 | Voucher PT C3a: Dr 5110 60% (E2), Dr 1130 Piutang antar-PT (PT C3b) 40% (E2) / Cr Bank PT C3a 100%. Pasangan otomatis PT C3b: Dr 5110 (E2) / Cr 2140 Utang antar-PT (PT C3a). Contoh 50 jt → 30 jt / 20 jt. [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| 3. Mutasi kas antar-PT A1 → B1a (Contra Entry) | Lihat contoh FD-30. |

| ID | Aturan |
|---|---|
| R-32.1 | Template hanya mengisi draf voucher; validasi FD-08 dan FD-30 tetap berlaku saat submit. |
| R-32.2 | Pengguna memasukkan jumlah total; sistem menghitung baris persentase dan membulatkan sisa ke baris terakhir. |
| R-32.3 | Kelola template butuh `master.manage`; memakai template butuh `voucher.create`. |
| R-32.4 | Perubahan template tidak mengubah voucher yang sudah dibuat dari template tersebut. |
| R-32.5 | Jurnal berulang (penjadwalan otomatis) di luar cakupan fase ini (GAP-03, P2). |

---

## H. Alur Persetujuan (SCR-59)

_FD-49_

**Referensi:** FR-017, FR-018, FR-022; DOC-24 FR-WF-001–FR-WF-007, FR-WF-019, FR-WF-027–FR-WF-029; DOC-06 §5.4A; DOC-25 K5, K50, K62, K67, K73; DOC-11 SOP-39. **Disetujui pengguna** 29 Des 2026. Tombol tambah langkah, persetujuan orang kedua, dan jadwal layar (22–26 Februari 2027) diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi PM; nama kode **Usulan**. [⚠27](terbuka.md#4-yang-belum-ada-di-dokumen)

**Tujuan:** siapa menyetujui apa, dan mulai nilai berapa, terlihat dan diubah di satu tempat.

**Layar dan aktor:** Finance Administrator (`workflow.manage`) menyusun dan mengajukan. Finance Controller (`workflow.approve`) menyetujui. Auditor hanya melihat.

| Bagian layar | Isi | Aksi |
|---|---|---|
| Daftar alur | Jenis dokumen, versi yang berlaku, jumlah langkah, PT dengan batas berbeda, status, jumlah peringatan | **Buka**, **Buat versi baru** |
| Langkah | No., tindakan (mengetahui, memeriksa, menyetujui), siapa (jabatan dan cakupannya), kapan dipakai, pemegang sekarang, gembok langkah wajib | **Tambah langkah**, **Ubah**, **Hapus** |
| Pemeriksaan | Kesalahan yang menahan pengajuan dan peringatannya | **Periksa**, **Ajukan** |
| Yang berubah | Perbandingan dengan versi yang berlaku dan alasan perubahannya | **Setujui**, **Kembalikan** |
| Riwayat | Versi, pengaju, penyetuju, waktu, alasan | **Buka** |

**Contoh Purchase Order**

| No. | Tindakan | Siapa | Kapan dipakai |
|---|---|---|---|
| 1 | Menyetujui | SPV Procurement, PT dokumen | Selalu |
| 2 | Menyetujui | Kepala Procurement, PT dokumen | Nilai ≥ Rp 5.000.000 |

Batasnya dinaikkan menjadi Rp 10.000.000 dan disetujui Finance Controller. PO Rp 8.000.000 yang sudah diajukan tetap ke Kepala Procurement. PO Rp 8.000.000 yang diajukan sesudahnya selesai di SPV.

**Langkah wajib (bergembok)**

| Alur | Langkah yang dikunci |
|---|---|
| WFT-01 Voucher | Persetujuan Finance pada tipe voucher yang perlu persetujuan; verifikasi Accounting untuk pengeluaran tanpa Purchase Invoice |
| WFT-04 Purchase Invoice | Verifikasi Accounting |
| WFT-08 Voucher Pengeluaran | Verifikasi Accounting dan otorisasi Finance |

| ID | Aturan |
|---|---|
| R-49.1 | Satu alur berlaku per jenis dokumen. Alur khusus satu PT hanya dibuat bila langkahnya berbeda; bila hanya nilainya yang berbeda, nilai PT itu ditulis di langkah yang sama. |
| R-49.2 | Admin hanya mengisi daftar langkah. Jalur tolak, revisi, dan batal dibuat sistem. |
| R-49.3 | Beberapa baris boleh bernomor sama bila syaratnya berbeda. Contoh di Belanja Langsung: barang diketahui Kepala Procurement, sedangkan jenis biaya disetujui SPV. |
| R-49.4 | Batas nilai hanya diubah di layar ini. Nilai yang tepat sama dengan batas masuk ke langkah yang lebih tinggi. CFG-PU02 dan CFG-PU13 bukan batas persetujuan dan tetap di SCR-56. |
| R-49.5 | Dokumen memakai versi alur saat ia diajukan sampai selesai (BR-WF-08). |
| R-49.6 | Untuk voucher, tanda **Perlu persetujuan** per tipe juga diatur di sini. Nilainya tampil di SCR-08 tanpa dapat diubah. |
| R-49.7 | Langkah wajib tidak dapat dihapus, dilewati, atau diganti penyetujunya (WF-VAL-013). Batas nilainya, bila ada, tetap dapat diubah. |
| R-49.8 | Langkah lain yang tidak punya pemegang dilewati dan tercatat (FR-WF-029). Di langkah wajib, dokumen menunggu dan admin diberi tahu (BR-WF-13). |
| R-49.9 | Rentang nilai tanpa penyetuju menahan pengajuan (WF-VAL-012). Langkah tanpa pemegang, atau dua langkah dipegang orang yang sama, hanya diperingatkan (WF-VAL-014). |
| R-49.10 | Versi baru berlaku setelah disetujui Finance Controller, dan alasan perubahan wajib diisi (SOD-15). Alur bawaan disetujui sekaligus dalam satu paket sebelum dokumen pertama. |

**Menyusul setelah go-live:** simulasi, editor tabel status dan transisi, delegasi (SCR-60), penyetuju tambahan per dokumen, persetujuan bersamaan, dan pengingat batas waktu. Sampai layar ini selesai, perubahan batas dikerjakan developer dengan persetujuan Finance Controller.

**Validasi:** WF-VAL-005–WF-VAL-007, WF-VAL-009–WF-VAL-014 (DOC-24 §13); ACC-VAL-013 (SOD-15), ACC-VAL-022. **Jurnal GL:** tidak ada.

**Kriteria penerimaan (contoh):** Given langkah 1 hanya sampai Rp 5.000.000 dan langkah 2 mulai Rp 10.000.000, when versi diajukan, then ditolak WF-VAL-012 dengan rentang yang kosong. Given Finance Administrator mengajukan versi baru, when ia menyetujuinya sendiri, then ditolak ACC-VAL-013. Given verifikasi Accounting di Voucher Pengeluaran, when admin menghapusnya, then ditolak WF-VAL-013.

Isi layar disimpan di tabel `WORKFLOW_*` yang sama, tanpa tabel baru. Pemetaannya di DOC-24 §11.1 dan [data.md](data.md#persetujuan).

## Perubahan status

| Objek | Perubahan | Pemicu | Permission |
|---|---|---|---|
| Voucher | DRAFT → SUBMITTED | Submit | voucher.submit |
| Voucher | SUBMITTED → APPROVED / REJECTED | Approve/Reject step terakhir | voucher.approve |
| Voucher | APPROVED → POSTED | Posting (manual atau auto-post) | voucher.post / sistem [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |
| Voucher | DRAFT/REJECTED → CANCELLED | Batalkan | pembuat / voucher.cancel_any |
| Voucher | REJECTED → DRAFT | Revisi | pembuat |
| Voucher | POSTED → REVERSED | Reversal POSTED | voucher.reverse + voucher.post |

Voucher tidak pernah mundur: SUBMITTED dan APPROVED tidak kembali ke tahap sebelumnya, dan database ikut menolaknya (R-08.11, DR-013).

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Voucher masuk antrean approval | User dengan role approver step aktif | In-app (email opsional, FDD-06) |
| Voucher ditolak | Pembuat | In-app |
| Versi alur persetujuan diajukan, disetujui, atau dikembalikan (SCR-59) | Diajukan: CONTROLLER; hasilnya: pengaju | In-app |
| Dokumen menunggu di langkah wajib tanpa pemegang (BR-WF-13) | FIN_ADMIN, TENANT_ADMIN | In-app |
| Voucher APPROVED menunggu posting | Pembuat dan pemegang `voucher.post` | In-app |
| Posting gagal teknis | Pengguna yang memposting | In-app + correlation ID |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-001 | Company tidak valid atau di luar akses | "Company tidak ditemukan atau Anda tidak memiliki akses." |
| ACC-VAL-002 | Tanggal di luar fiscal year / fiscal year tumpang tindih | "Tanggal posting {tanggal} tidak berada dalam fiscal year yang terdaftar." |
| ACC-VAL-003 | Periode tertutup | "Periode {periode} sudah ditutup. Pilih tanggal di periode terbuka atau ajukan reopen." |
| ACC-VAL-004 | Akun grup dipakai | "Baris {n}: akun {kode} adalah akun grup dan tidak dapat menerima transaksi." |
| ACC-VAL-005 | Akun nonaktif / tidak berlaku | "Baris {n}: akun {kode} tidak aktif pada {tanggal}." |
| ACC-VAL-006 | Tidak seimbang | "Total debit {x} dan kredit {y} tidak seimbang (selisih {z})." |
| ACC-VAL-007 | Baris debit+kredit / nol / negatif | "Baris {n}: isi debit atau kredit saja dengan nilai lebih dari nol." |
| ACC-VAL-008 | Cost Center wajib/dilarang | "Baris {n}: akun {kode} mewajibkan Cost Center." / "...tidak mengizinkan Cost Center." |
| ACC-VAL-009 | Cost Center tidak valid | "Baris {n}: Cost Center {kode} tidak aktif, berupa grup, atau bukan milik Company ini." |
| ACC-VAL-010 | Dimensi wajib kosong | "Baris {n}: dimensi {label} wajib diisi untuk akun {kode}." |
| ACC-VAL-011 | Nilai dimensi tidak valid | "Baris {n}: nilai {kode} untuk {label} tidak aktif atau di luar Company." |
| ACC-VAL-012 | Kombinasi dilarang filter | "Baris {n}: nilai {kode} untuk {label} tidak diizinkan untuk akun {akun}." |
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| ACC-VAL-015 | Status tidak dapat diubah | "Voucher berstatus {status} tidak dapat diubah. Gunakan reversal untuk koreksi." |
| ACC-VAL-016 | Selisih pembulatan di atas batas | "Selisih {z} melebihi batas round-off otomatis {batas}. Seimbangkan baris secara manual." |
| ACC-VAL-017 | Setup/Company belum siap | "Initial setup belum selesai atau akun round-off Company belum diatur." |
| ACC-VAL-018 | Series default tidak ada | "Tipe voucher {tipe} belum memiliki series penomoran default untuk Company ini." |
| ACC-VAL-021 | Sudah direversal | "Voucher {nomor} sudah direversal oleh {nomor reversal}." |
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." |
| ACC-VAL-027 | Konfigurasi ambigu | "Aturan bertabrakan dengan aturan {kode} pada prioritas yang sama." |
| ACC-VAL-028 | Lampiran tidak valid | "Tipe file atau ukuran melebihi batas ({batas})." |
| ACC-VAL-030 | Tidak ada aturan approval | "Tidak ada aturan approval yang berlaku untuk voucher ini. Hubungi Finance Administrator." |
| ACC-VAL-032 | Company belum aktif | "Company {kode} belum aktif untuk transaksi." |
| ACC-VAL-033 | Project tidak ditugaskan ke PT pada tanggal posting | "Baris {n}: {project} tidak ditugaskan ke {PT} pada {tanggal}." |
| ACC-VAL-034 | Voucher tidak seimbang per project | "Project {project}: debit {x} dan kredit {y} tidak seimbang. Seimbangkan per project atau gunakan akun Rekening antar-project." |
| ACC-VAL-035 | Baris bank tanpa rekening, atau project tidak terdaftar di rekening | "Baris {n}: pilih rekening bank milik {PT}, dan pastikan {project} terdaftar sebagai pemakai rekening tersebut." |
| ACC-VAL-036 | PT lawan wajib untuk akun antar-perusahaan | "Baris {n}: akun {kode} adalah akun antar-perusahaan. Isi PT lawan transaksi yang berbeda dari {PT}." |
| ACC-VAL-037 | Posting membuat saldo project negatif (CFG-P05 = Ya) | "Saldo {project} di rekening {rekening} akan menjadi {saldo}. Posting diblokir oleh kebijakan grup." |
| ACC-VAL-039 | Voucher memuat akun atau rekening milik PT lain | "Baris {n}: {akun/rekening} milik {PT lain}. Satu voucher hanya untuk {PT}. Gunakan akun antar-PT (1130/2140) dan isi pasangan di PT lawan." |
| ACC-WARN-001 | Saldo project di rekening bersama di bawah batas CFG-P04 | "Saldo {project} di rekening {rekening} tinggal {saldo}, di bawah batas {batas}." |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." |
| WF-VAL-001 | Tidak ada workflow aktif untuk jenis dokumen yang wajib workflow | "Belum ada alur persetujuan aktif untuk {jenis dokumen} di {PT}. Hubungi Finance Administrator." |
| WF-VAL-002 | Pengguna tidak memenuhi role atau scope transisi | "Anda tidak memiliki hak untuk aksi {aksi} pada dokumen ini." |
| WF-VAL-003 | Tidak ada transisi yang syaratnya terpenuhi (setara ACC-VAL-030) | "Tidak ada aturan persetujuan yang berlaku untuk dokumen ini. Hubungi Finance Administrator." |
| WF-VAL-004 | Dokumen dikunci karena menunggu keputusan | "Dokumen sedang menunggu persetujuan dan tidak dapat diubah." |
| WF-VAL-005 | Sudah ada workflow aktif lain untuk jenis dokumen dan scope yang sama | "Sudah ada alur aktif {nama} untuk {jenis dokumen} di {scope}." |
| WF-VAL-006 | Role transisi (`actor_kind = ROLE`) tidak memegang permission persetujuan modul, atau permission transisi (`actor_kind = PERMISSION`) bukan permission modul untuk aksi tersebut | "Role {role} tidak memiliki permission {permission}." |
| WF-VAL-007 | Ada state yang tidak terjangkau, atau state menunggu keputusan tanpa transisi keluar | "State {state} tidak terjangkau atau tidak punya jalan keluar." |
| WF-VAL-008 | State dokumen sudah berubah karena aksi lain | "Dokumen sudah diproses oleh {pengguna}. Halaman dimuat ulang." |
| WF-VAL-009 | Syarat tumpang tindih pada state asal, aksi, aktor, dan prioritas yang sama (setara ACC-VAL-027) | "Transisi bertabrakan dengan transisi {kode} pada prioritas yang sama." |
| WF-VAL-010 | Field atau parameter syarat tidak dikenal | "Field atau parameter {nama} tidak tersedia untuk {jenis dokumen}." |
| WF-VAL-011 | Transisi sistem diubah atau dihapus | "Transisi {aksi} dijaga sistem dan tidak dapat diubah." |
| WF-VAL-012 | Ada rentang nilai yang tidak punya penyetuju (DOC-25 K73) | "Dokumen bernilai {dari} sampai {sampai} belum punya penyetuju di langkah {no}." |
| WF-VAL-013 | Langkah wajib dihapus, dilewati, atau diganti penyetujunya | "Langkah {no} wajib dan tidak dapat dihapus atau diubah penyetujunya." |
| WF-VAL-014 | **Peringatan, tidak memblokir.** Langkah tanpa pemegang di suatu PT atau project, atau dua langkah dipegang orang yang sama | "Langkah {no} belum punya pemegang di {PT/project}." / "Langkah {a} dan {b} dipegang orang yang sama: {nama}." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-014a | FR-014, P0 | Given field minimum dan baris transaksi lengkap, when draft disimpan, then sistem memberikan ID unik dan status Draft. |
| AC-014b | FR-014, P0 | Given data wajib tidak lengkap, when draft disimpan, then sistem menunjukkan field yang belum valid dan tidak memberi status sukses palsu. |
| AC-015a | FR-015, P0 | Given total debit sama dengan total kredit menurut presisi kebijakan, when voucher disubmit, then validasi balance berhasil. |
| AC-015b | FR-015, P0 | Given total debit berbeda dari kredit melebihi toleransi yang disetujui, when voucher disubmit/post, then sistem menolak dan menunjukkan selisih. |
| AC-016a | FR-016, P0 | Given akun, Company, periode, currency, master, dimensi, Cost Center, dan akses valid, when voucher diproses, then validasi berhasil. |
| AC-016b | FR-016, P0 | Given salah satu validasi gagal, when submit/post dilakukan, then tidak ada GL entry dan kesalahan per baris ditampilkan. |
| AC-017a | FR-017, P0 | Given voucher bergerak antarstatus, when pengguna membuka riwayat, then sistem menampilkan status sebelumnya/baru, actor, waktu, dan alasan. |
| AC-017b | FR-017, P0 | Given voucher ditolak atau dibatalkan, when status berubah, then alasan wajib ditampilkan bila diwajibkan kebijakan. |
| AC-018a | FR-018, P0 | Given self-approval dinonaktifkan, when pembuat menyetujui voucher sendiri, then sistem menolak. [⚠24](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-018b | FR-018, P0 | Given role tidak memiliki hak posting atau close, when menjalankan aksi tersebut, then sistem menolak pada UI dan API. |
| AC-019a | FR-019, P0 | Given permintaan source/idempotency key yang sama sudah berhasil, when dikirim ulang, then sistem mengembalikan hasil posting yang sama tanpa GL entry tambahan. |
| AC-019b | FR-019, P0 | Given dua permintaan identik datang bersamaan, when diproses, then hanya satu posting efektif tercatat. |
| AC-020a | FR-020, P0 | Given GL entry posted, when detail dibuka oleh pengguna berwenang, then voucher, baris, source reference, actor/service, dan waktu tersedia. |
| AC-020b | FR-020, P0 | Given pengguna tidak memiliki scope pada source document, when membuka referensi, then detail sumber tidak dibocorkan. |
| AC-021a | FR-021, P0 | Given voucher berstatus Posted, when pengguna mencoba edit/delete langsung, then sistem menolak. |
| AC-021b | FR-021, P0 | Given reversal disetujui dan diposting, when ditinjau, then reversal mengacu pada voucher asal dan dampak ledger terlihat. |
| AC-022a | FR-022, P0 | Given voucher memenuhi satu aturan approval, when disubmit, then approver/urutan sesuai konfigurasi ditetapkan. |
| AC-022b | FR-022, P0 | Given beberapa aturan bertabrakan, when workflow dievaluasi, then sistem menerapkan prioritas aturan yang terdokumentasi atau menolak konfigurasi ambigu. |
| AC-023a | FR-023, P1 | Given file memenuhi batas tipe/ukuran dan akses, when dilampirkan, then lampiran tertaut ke voucher dan tercatat. |
| AC-023b | FR-023, P1 | Given pengguna di luar tenant/scope, when mengakses URL lampiran secara langsung, then sistem menolak akses. |
| AC-037c [⚠13](terbuka.md#3-pertentangan-antar-dokumen) | FR-037, P0 | Given selisih debit/kredit voucher integrasi berada dalam batas round-off otomatis, when voucher diposting, then sistem menambahkan satu baris round-off ke akun round-off Company; given selisih melebihi batas atau voucher berasal dari input manual, then voucher ditolak. |
| AC-042a | FR-042, P0 | Given baris akun Neraca tanpa project, when voucher disubmit, then ditolak (ACC-VAL-010). |
| AC-042b | FR-042, P0 | Given voucher dua project yang tidak seimbang per project, when disubmit, then ditolak (ACC-VAL-034) dengan petunjuk memakai akun Rekening antar-project. |
| AC-048a | FR-048, P1 | Given CFG-P06 = Ya dan baris ke akun antar-perusahaan tanpa PT lawan, when disubmit, then ditolak (ACC-VAL-036). |
| AC-048b | FR-048, P1 | Given PT lawan sama dengan PT pencatat, when disubmit, then ditolak (ACC-VAL-036). |
| AC-056a | FR-056, P0 | Given transfer kas Rp 40 jt dari PT A1 (Project A1) ke PT B1a (Project B1), when voucher di PT A1 diposting, then terbentuk dua voucher bertaut: PT A1 Dr Piutang antar-PT (PT B1a) / Cr Bank PT A1, dan PT B1a Dr Bank PT B1a / Cr Utang antar-PT (PT A1), masing-masing Rp 40 jt. |
| AC-056b | FR-056, P0 | Given satu voucher memuat akun bank atau rekening milik PT lain, when disubmit, then ditolak (ACC-VAL-039) dan pengguna diarahkan memakai baris antar-PT. |
| AC-056c | FR-056, P0 | Given baris ke akun antar-PT tanpa PT lawan, when disubmit, then ditolak (ACC-VAL-036). |
| AC-056d | FR-056, P0 | Given salah satu voucher pasangan direversal, when reversal diposting, then voucher pasangannya ikut direversal dan tautan tetap tercatat. |
| AC-056e (D-ORG-18) | FR-056, P0 | Given voucher PT A1 sudah disetujui sesuai aturan approval PT A1, when diposting, then voucher pasangan PT B1a langsung berstatus Posted tanpa approval di PT B1a, tampil di Buku Besar dan daftar voucher PT B1a dengan tautan ke voucher asal, dan pengguna PT B1a tidak dapat membatalkannya sendiri tanpa membatalkan pasangannya. |
| AC-058a | FR-058, P1 | Given template alokasi Project E2 60/40 dan nominal Rp 50 jt dibayar dari Bank PT C3a, when diterapkan dan diposting, then PT C3a mencatat Dr Beban Rp 30 jt + Dr Piutang antar-PT (PT C3b) Rp 20 jt / Cr Bank Rp 50 jt, dan PT C3b mencatat Dr Beban Rp 20 jt / Cr Utang antar-PT (PT C3a) Rp 20 jt. |
| AC-058b | FR-058, P1 | Given template diterapkan, when voucher belum seimbang total atau per project, then panel validasi menampilkan ACC-VAL-006 atau ACC-VAL-034 sebelum posting. |
| AC-058c | FR-058, P1 | Given template diubah, when audit trail dibuka, then perubahan tercatat dan voucher lama tidak berubah. |
| AC-WF-01a | FR-WF-001–006, 019, 027, P0 | Given alur PO dua langkah, when langkah 3 ditambahkan dengan syarat nilai ≥ Rp 100.000.000 (angka contoh) dan versinya disetujui, then PO baru Rp 120.000.000 melewati tiga langkah dan PO Rp 80.000.000 tetap dua langkah. |
| AC-WF-01b | FR-WF-001–006, 019, 027, P0 | Given langkah 1 sampai Rp 5.000.000 dan langkah 2 mulai Rp 10.000.000, when versi diajukan, then ditolak WF-VAL-012 dengan rentang yang kosong. |
| AC-WF-01c | FR-WF-001–006, 019, 027, P0 | Given verifikasi Accounting di Voucher Pengeluaran, when langkah itu dihapus, then ditolak WF-VAL-013. |
| AC-WF-01d | FR-WF-001–006, 019, 027, P0 | Given dua langkah dipegang orang yang sama, when versi diajukan, then peringatan WF-VAL-014 tampil dan versi tetap dapat diajukan. |
| AC-WF-02a | FR-WF-005, 007, P0 | Given PO Rp 8.000.000 sudah diajukan saat batasnya Rp 5.000.000, when batas menjadi Rp 10.000.000, then PO itu tetap memerlukan Kepala Procurement, dan PO Rp 8.000.000 berikutnya selesai di SPV. |
| AC-WF-02b | FR-WF-005, 007, P0 | Given batas PT GYM ditulis Rp 10.000.000 (angka contoh) di langkah yang sama, when PO Rp 8.000.000 diajukan di PT GYM dan di PT lain, then hanya PO PT lain yang naik ke Kepala Procurement. |
| AC-WF-02c | FR-WF-005, 007, P0 | Given pengguna membuka Pengaturan Operasional (SCR-56), then batas PO, SPK, dan selisih opname tidak dapat diubah di sana. |
| AC-WF-03a | FR-WF-028, P0 | Given versi baru diajukan, when Finance Controller membukanya, then yang berubah dari versi berlaku dan alasannya tampil. |
| AC-WF-03b | FR-WF-028, P0 | Given pengaju mencoba menyetujui versinya sendiri, then ditolak ACC-VAL-013 (SOD-15). |
| AC-WF-03c | FR-WF-028, P0 | Given versi dikembalikan dengan alasan, then statusnya kembali DRAFT dan versi lama tetap berlaku. |
| AC-WF-04a | FR-WF-008–013, 015, 017, P0 | Given MR, PO, dan voucher menunggu pengguna yang sama, when ia membuka Approval Inbox, then ketiganya tampil beserta umur antreannya. |
| AC-WF-04b | FR-WF-008–013, 015, 017, P0 | Given dua penyetuju menekan Approve bersamaan, then satu berhasil dan yang lain menerima WF-VAL-008. |
| AC-WF-04c | FR-WF-008–013, 015, 017, P0 | Given pengguna sudah menyetujui PO di langkah 1, when membuka PO itu di langkah 2, then tombol Approve tidak tampil. |
| AC-WF-05a | FR-WF-029, P0 | Given lokasi tanpa Supervisor, when staf mengajukan non-PO jenis biaya, then dokumen langsung menunggu DBO dan riwayat mencatat langkah 1 dilewati. |
| AC-WF-05b | FR-WF-029, P0 | Given tidak ada pemegang verifikasi Accounting, when Voucher Pengeluaran diajukan, then voucher menunggu di langkah itu dan Finance Administrator diberi tahu. |
| AC-WF-06a | FR-WF-014, 018, P0 | Given PO Rp 8.000.000 disetujui dua orang, when riwayatnya dibuka, then tampil dua keputusan dengan nama, jabatan, waktu, nilai dokumen, dan batas yang dipakai. |
| AC-WF-06b | FR-WF-014, 018, P0 | Given batas pernah diubah, when riwayat alur dibuka, then tampil versi, pengaju, penyetuju, waktu, dan alasannya. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-002 | Setiap voucher/GL entry terkait tepat satu tenant dan satu Company; seluruh referensi akun, periode, Cost Center, dan nilai dimensi harus valid di scope yang sama. |
| BR-003 | Akun grup hanya digunakan untuk struktur/pelaporan; transaksi hanya boleh dibukukan ke akun posting yang aktif. |
| BR-004 | Voucher hanya boleh diposting jika debit dan kredit seimbang dalam mata uang pembukuan setelah pembulatan menurut parameter *initial setup* (presisi, metode pembulatan, toleransi). Selisih pembulatan dalam batas round-off otomatis hanya boleh dibukukan sistem ke akun round-off Company untuk origin yang diizinkan (FR-037; ERD §8). |
| BR-005 | Mata uang transaksi, nilai tukar, tanggal penetapan kurs, dan perlakuan selisih kurs memerlukan kebijakan eksplisit sebelum multi-currency dinyatakan siap produksi. |
| BR-006 | Voucher posted dan GL entries tidak dihapus atau diubah secara in-place; koreksi dilakukan melalui dokumen koreksi/reversal yang mempertahankan jejak asal. |
| BR-007 | Periode tertutup memblokir posting baru ke periode tersebut. Reopen memerlukan izin khusus, alasan, dan audit trail. Satu pengecualian: jurnal penutup tahun yang disusun sistem (FR-066), selama tahun bukunya belum ditutup. |
| BR-011 | Self-approval, limit persetujuan, dan pemisahan tugas mengikuti kebijakan organisasi; jika diaktifkan, aturan diterapkan konsisten pada UI dan API. |
| BR-013 | Saldo laporan dihitung hanya dari posting efektif; draft/rejected/cancelled tidak ikut saldo GL. Reversal tercermin sesuai tanggal posting reversal yang sah. |
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-WF-05 | SoD (FSD §3.4) diperiksa pada setiap transisi yang ditandai sebagai keputusan persetujuan. Pengecualian DBO (OQ-FIN-34 ditutup 11 Des 2026): bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis saat dokumen masuk state langkah DBO, dicatat dengan `actor_type = AUTO` atas nama DBO pengaju (§11.1); selain itu mesin memblokir. Pengecualian DBO **tidak berlaku** untuk persetujuan proyek, perubahan harga, pembatalan, addendum, dan RAB (SOD-11, SOD-12, SOD-13); jenis dokumen yang dikecualikan ditetapkan sistem, bukan definisi workflow (DOC-25 K50). Pengecualian ini hanya untuk pemegang tetap. Pengganti sementara (`substitute_for_user_id` terisi) tidak mendapatnya, sehingga pengajuannya menunggu pemegang tetap atau pemegang lain (DOC-25 K87). |
| BR-WF-08 | Syarat dievaluasi saat aksi dijalankan, terhadap nilai dokumen dan batas di **versi alur dokumen itu**, bukan batas terbaru (diubah 29 Des 2026, DOC-25 K73). Nilai dan batas yang dipakai disimpan di log. |
| BR-WF-09 | Pembatalan dokumen Submitted hanya lewat Request Cancel oleh pembuat dengan alasan, lalu Approve Cancel oleh penyetuju terakhir dokumen itu (17 Des 2026, DOC-25 K9). Untuk Voucher Pengeluaran, yang memutuskan adalah **pemegang hak** di tingkat terakhir yang dilewati, bukan harus orang yang sama (31 Des 2026, DOC-25 K96); pembalikan stok/GL dijalankan layanan domain. Dokumen CANCELLED tidak dapat kembali (DR-OPS-006). Voucher POSTED tidak dibatalkan; koreksinya lewat reversal (FD-11). |
| BR-WF-13 | Langkah wajib tidak dapat dihapus, dilewati, atau diganti penyetujunya dari SCR-59 (D-WF-14, DOC-25 K73). Bila pemegangnya kosong, dokumen menunggu di langkah itu. |
| BR-023 | Bila CFG-P06 = Ya, setiap baris jurnal ke akun antar-perusahaan wajib mengisi PT lawan transaksi, dan PT lawan harus berbeda dari PT pencatat. |
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026) |
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut. |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut. |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama; aktif bila CFG-PU09 = Tidak. |
| OPS-SOD-09 | Pembuat, yang mengetahui, verifikator, dan semua pengotorisasi Voucher Pengeluaran adalah orang berbeda. |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). |
| SOD-01 | Pembuat voucher tidak dapat menyetujui voucher yang sama bila `self_approval_allowed = Tidak`. Nilainya dikunci Tidak (29 Des 2026, DOC-25 K73). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO (pemegang `BU_APPROVER` pada BU atau project dokumen, DOC-25 K77), langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (31 Des 2026, DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. |
| SOD-02 | Pada approval bertingkat, satu user tidak dapat menyetujui lebih dari satu step pada voucher yang sama. |
| SOD-06 | Sesi akses dukungan tidak dapat melakukan approve, post, reversal, close, atau reopen. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |
| SOD-11 | Pengisi harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui proyek yang memuat harga itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). |
| SOD-12 | Pengaju perubahan harga jual, harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui pengajuan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). |
| SOD-13 | Pengaju pembatalan unit, addendum (termasuk ganti nama dan pindah unit sebelum PPJB, K86), RAB, dan biaya awal unit tidak dapat menyetujui pengajuannya. Pengecualian DBO di SOD-01 **tidak berlaku** (28 Des 2026; untuk addendum dan RAB **Usulan**). |
| SOD-14 | Pengunggah bukti bayar unit tidak dapat menerima bukti yang sama, dan pengaju PPJB atau ganti nama tidak dapat memeriksanya (28 dan 31 Des 2026, **Usulan**). |
| SOD-15 | Pengaju perubahan alur persetujuan tidak dapat menyetujui perubahan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (29 Des 2026). |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |
| SOD-17 | Penjual unit (Sales penanggung jawab atau pembuat penjualannya) tidak dapat memperpanjang keep atau booking-nya sendiri. Pengecualian DBO di SOD-01 **tidak berlaku** (31 Des 2026). |
| RP-001 | Initial setup (`setup_status = COMPLETED`) dan akun round-off Company wajib tersedia sebelum voucher pertama dapat diposting di Company tersebut. |
| RP-002 | Setiap nominal baris dibulatkan ke `currency_precision` dengan `rounding_method` **saat disimpan**; nilai tersimpan adalah nilai yang sudah dibulatkan (tidak ada pembulatan ulang saat laporan). |
| RP-003 | Keseimbangan dihitung dari nilai baris yang sudah dibulatkan: `\|SUM(debit) − SUM(credit)\| ≤ balance_tolerance`. |
| RP-004 | Bila selisih > toleransi tetapi ≤ `max_auto_round_off` dan origin voucher termasuk `auto_round_off_origins`, sistem menambah satu baris `is_round_off = true` ke akun/Cost Center round-off Company. Di atas batas, voucher ditolak. [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| RP-005 | Total laporan adalah penjumlahan nilai tersimpan; tidak ada pembulatan total yang mengubah angka. Ekspor memakai presisi yang sama (FR-032). |
| RP-006 | Seluruh modul monolith memakai satu library pembulatan bersama yang membaca ACCOUNTING_SETUP, agar nilai dari modul operasional ERP identik dengan nilai di Accounting. |
| RP-007 | Setelah `is_locked = true`, `rounding_method` tidak dapat diubah dan `currency_precision` **hanya boleh dinaikkan** (≤ skala penyimpanan 6), melalui permission `setup.change_precision`, alasan wajib, dan AUDIT_EVENT. Penurunan presisi ditolak. |
| RP-008 | Perubahan presisi hanya berlaku untuk transaksi baru; nilai historis tidak dihitung ulang. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya |
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | Rp 50.000.000, sama untuk semua PT di awal. Isian awal WFT-01; sesudahnya diubah di SCR-59 (DOC-25 K67, K73) |
| CFG-H02 | Jumlah step per rentang | 1 step di bawah batas; 2 step mulai batas CFG-H01 |
| CFG-H03 | Role approver per step | Step 1 `APPROVER`; step 2 `CONTROLLER`, orang yang berbeda |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-08, FD-09, FD-10, FD-11, FD-12, FD-30, FD-32, FD-49 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Modul workflow: kebutuhan, WFT-01, aturan, pesan | [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §8–§13 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
