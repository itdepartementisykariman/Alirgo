# Saldo awal dan tutup buku (M7)

| | |
|---|---|
| Status | **Sebagian.** Alur utama bisa dibangun, tetapi sebagian checklist menunggu M8, M11, dan M13–M16 |
| Milestone | M7. Butuh M4 (voucher, approval, posting), M5 (Trial Balance), M6 (dimensi), dan M1 (tahun buku dan periode) |
| Cakupan | FD-13, FD-14 |
| Kebutuhan | FR-024 … (lihat tabel Kebutuhan) |
| Selesai bila | Close menolak posting berikutnya. Saldo awal diposting sebagai OPENING. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/tutup-buku) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Impor saldo awal | **Sebagian** | Alurnya siap. Kolom template dan penolakan akun persediaan belum lengkap ([terbuka 13–15](terbuka.md#4-yang-belum-ada-di-dokumen)). Saldo awal stok menyusul di M16 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| B. Tutup dan reopen periode | **Sebagian** | Tutup, buka kembali, CL-01, CL-03, CL-05, dan CL-06 siap dibangun. CL-02, CL-04, dan CL-07–CL-12 menunggu modul lain ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)). Tutup tahun buku ditahan karena FR-nya belum ditulis ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)) |

**Di luar modul ini:** membuat tahun buku dan periode ([fondasi](../fondasi/spec.md), M1); menolak posting di periode tertutup saat voucher diposting ([voucher](../voucher/spec.md), M3); rekonsiliasi integrasi ([integrasi](../integrasi/spec.md), M8); rekonsiliasi dan tanda tangan rekening bank ([bank](../bank/spec.md), M11); saldo awal stok, opname, dan repost ([stok](../stok/spec.md), M16). Amortisasi biaya dibayar di muka dan jurnal penutup otomatis belum punya milestone. Register aset dan penyusutan di luar go-live (DOC-25 K1).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-024 | P0 | Sistem harus memvalidasi tanggal posting terhadap fiscal year, accounting period, status periode, dan kebijakan tanggal dokumen. |
| FR-025 | P0 | Tutup dan buka kembali periode hanya dapat dilakukan oleh role berwenang dengan alasan dan checklist yang tercatat. |
| FR-026 | P1 | Sistem menyediakan proses impor saldo awal dengan preview, validasi, rekonsiliasi, persetujuan, dan audit trail. |
| FR-027 | P1 | Perubahan periode, kalender, dan saldo awal tidak boleh mengubah posting historis secara diam-diam. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-10 | Closing Checklist Template | Template Checklist Tutup Buku | Settings › Closing Checklist Template | FD-14 |
| SCR-14 | Opening Balance Import | Impor Saldo Awal | Accounting › Opening Balance Import | FD-13 |
| SCR-15 | Period Closing | Tutup Periode | Accounting › Period Closing | FD-14 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `checklist.manage` | Kelola template checklist tutup buku | `FIN_ADMIN`, `CONTROLLER` |
| `opening_balance.import` | Mengunggah dan mengajukan impor saldo awal | `FIN_ADMIN` |
| `opening_balance.approve` | Menyetujui impor saldo awal | `CONTROLLER` |
| `period.close` | Menjalankan checklist dan menutup periode | `CONTROLLER` |
| `period.reopen` | Membuka kembali periode tertutup | `CONTROLLER` |

Server memeriksa **permission**, bukan nama role.

---

## A. Impor saldo awal (SCR-14)

_FD-13_

**Referensi:** FR-026, FR-027, SWL-07.

**Template file (CSV/XLSX):**

| Kolom | Wajib | Keterangan |
|---|---|---|
| account_code | Ya | Kode akun Posting [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| cost_center_code | Sesuai akun | |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | Kode nilai master |
| debit | Salah satu | ≥ 0 |
| credit | Salah satu | ≥ 0 |
| description | Tidak | |

**Alur:** Unggah → Preview (ringkasan total, jumlah baris valid/invalid, error per baris) → Ajukan → Approve oleh `opening_balance.approve` (SOD-03) → sistem membuat dan memposting voucher OPENING.

| Aturan | Deskripsi |
|---|---|
| R-13.1 | Tanggal saldo awal harus berada di periode OPEN; disarankan tanggal terakhir sebelum go-live. |
| R-13.2 | Batch dengan satu baris invalid atau tidak seimbang tidak dapat diajukan; tidak ada partial commit. |
| R-13.3 | Untuk menyeimbangkan saldo awal yang berasal dari beberapa sumber, dipakai akun ekuitas sementara 3900 Saldo awal sementara yang wajib bernilai nol setelah cut-over selesai (**Ditetapkan (7 Des 2026, penerapan usulan)**; COA tambahan dapat diubah di workshop COA). CL-05 memeriksanya sebagai peringatan dan tidak menahan penutupan periode (CFG-I05, masih rekomendasi). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| R-13.4 | Lebih dari satu impor POSTED per Company diperbolehkan dengan alasan; semua tercatat di audit. [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |

## B. Tutup dan reopen periode (SCR-10, SCR-15)

_FD-14_

**Referensi:** FR-024, FR-025, FR-027, BR-007, SD-04, CFG-I.

**Checklist default:**

| Kode | Item | Jenis | Blocking |
|---|---|---|---|
| CL-01 | Tidak ada voucher DRAFT/SUBMITTED/APPROVED bertanggal di periode | Otomatis | Ya |
| CL-02 | Tidak ada pesan integrasi RECEIVED/PENDING_APPROVAL/TECHNICAL_FAILURE untuk periode [⚠4](terbuka.md#2-ketergantungan-antar-milestone) | Otomatis | Ya |
| CL-03 | Trial Balance periode seimbang | Otomatis | Ya |
| CL-04 | Rekonsiliasi integrasi periode telah dijalankan tanpa item MISSING [⚠4](terbuka.md#2-ketergantungan-antar-milestone) | Otomatis | Ya |
| CL-05 | Akun Saldo Awal Sementara bernilai nol (periode go-live) | Otomatis | Tidak [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| CL-06 | Jurnal penyesuaian/akrual telah direview | Manual | Ya |
| CL-07 | Rekonsiliasi semua rekening bank Company untuk periode sudah berstatus SIGNED di sistem (FD-27). *Direvisi v0.2: sebelumnya manual di luar sistem.* [⚠4](terbuka.md#2-ketergantungan-antar-milestone) | Otomatis | Ya |
| CL-08 | Tidak ada saldo project negatif di rekening bersama tanpa penjelasan (ACC-WARN-002) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) | Otomatis | Tidak |
| CL-09 | Tidak ada dokumen operasional (penjualan, pembelian, stok) Draft/Menunggu Persetujuan di periode [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) | Otomatis | Ya (usulan) |
| CL-10 | Tidak ada repost valuasi stok berstatus Gagal untuk periode [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) | Otomatis | Ya (usulan) |
| CL-11 | Nilai persediaan buku stok sama dengan saldo GL 1150 per PT dan project (FR-IN-008) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠8](terbuka.md#3-pertentangan-antar-dokumen) | Otomatis | Ya (usulan) |
| CL-12 | Tidak ada saldo penampung 2150/2155 yang mengendap lama [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) | Otomatis | Tidak (usulan) |

CL-09–CL-12 berlaku bila modul operasional go-live (DOC-18 §13, item ditetapkan 7 Des 2026). Keempatnya **hanya peringatan** dan tidak menahan tutup buku (17 Des 2026, DOC-25 K11); hasil FAIL tetap tercatat di hasil checklist. Sifat ini dapat diubah lewat CFG-I11–I14. Batas umur "lama" pada CL-12 diisi user. Saldo 3900 setelah cut-over diperiksa oleh CL-05.

**Layar Period Closing (SCR-15):** pilih periode → **Jalankan Checklist** → hasil per item (PASS/FAIL/ACCEPTED_EXCEPTION, catatan, reviewer) → **Tutup Periode** aktif bila semua item blocking PASS atau diterima sebagai pengecualian dengan catatan. Untuk periode CLOSED tersedia **Buka Kembali** (alasan wajib). [⚠9](terbuka.md#3-pertentangan-antar-dokumen)

| Aturan | Deskripsi |
|---|---|
| R-14.1 | Item blocking FAIL menahan penutupan (ACC-VAL-023). Item otomatis FAIL tidak dapat diterima sebagai pengecualian; item manual dapat. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| R-14.2 | FDD-11: periode harus ditutup berurutan bila kebijakan aktif. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| R-14.3 | Reopen memerlukan `period.reopen` dan alasan (ACC-VAL-022); periode setelahnya tetap dengan statusnya. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-14.4 | Setiap close/reopen tercatat di riwayat status periode dan audit trail. |
| R-14.5 | Tutup fiscal year (status fiscal year CLOSED) hanya bila seluruh periodenya CLOSED. Jurnal penutup laba rugi ke laba ditahan dibuat otomatis oleh sistem, diperiksa Controller, lalu diposting (17 Des 2026, DOC-25 K12; FR belum ditulis, GAP-01). [⚠2](terbuka.md#1-keputusan-yang-memblokir) |
| R-14.6 | Periode tetap ditutup per Company (PT). Laporan berjenjang menampilkan status kelengkapan tutup buku PT terkait (FD-28). |

---

## Perubahan status

| Objek | Perubahan | Pemicu | Permission |
|---|---|---|---|
| Periode | OPEN → CLOSED | Tutup Periode [⚠3](terbuka.md#1-keputusan-yang-memblokir) [⚠11](terbuka.md#3-pertentangan-antar-dokumen) | period.close |
| Periode | CLOSED → OPEN | Buka Kembali [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) | period.reopen |
| Impor saldo awal | UPLOADED → VALIDATED/INVALID → PENDING_APPROVAL → APPROVED → POSTED / REJECTED | Preview, Ajukan, Approve | opening_balance.import / .approve |

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Periode ditutup/dibuka kembali | ACCOUNTANT, APPROVER, CONTROLLER Company | In-app |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." |
| ACC-VAL-023 | Checklist blocking gagal | "Periode belum dapat ditutup: {jumlah} item checklist wajib belum terpenuhi." |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-024a | FR-024, P0 | Given periode terbuka dan tanggal valid, when voucher diposting, then tanggal posting diterima. |
| AC-024b | FR-024, P0 | Given periode tertutup, when voucher bertanggal pada periode tersebut diajukan, then sistem menolak sampai prosedur reopen yang berwenang dilakukan. |
| AC-025a | FR-025, P0 | Given pengguna berwenang dan checklist terpenuhi, when periode ditutup, then status periode berubah dan posting baru diblokir. |
| AC-025b | FR-025, P0 | Given pengguna tidak berwenang atau alasan reopen kosong, when aksi dilakukan, then sistem menolak dan status tidak berubah. |
| AC-026a | FR-026, P1 | Given file impor berisi akun/dimensi valid dan seimbang, when preview dilakukan, then sistem menampilkan ringkasan total dan baris yang akan diproses. |
| AC-026b | FR-026, P1 | Given ada baris invalid atau batch tidak seimbang, when preview dilakukan, then error per baris ditampilkan dan tidak ada saldo yang diposting. |
| AC-027a | FR-027, P1 | Given kalender atau saldo awal berubah, when laporan historis dibuat, then perubahan dapat ditelusuri ke event/voucher yang sah. |
| AC-027b | FR-027, P1 | Given perubahan dilakukan tanpa proses terotorisasi, when disimpan, then sistem menolak perubahan. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-007 | Periode tertutup memblokir posting baru ke periode tersebut. Reopen memerlukan izin khusus, alasan, dan audit trail. |
| SOD-03 | Pengaju impor saldo awal tidak dapat menyetujui impor yang sama. |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-13, FD-14 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
