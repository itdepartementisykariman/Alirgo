# Integrasi dan rekonsiliasi transaksi (M8)

| | |
|---|---|
| Status | **Sebagian.** Jalur untuk modul ERP sendiri bisa dibangun. Jalur untuk sistem luar dan data pembanding rekonsiliasi menunggu keputusan. Gym belum tersambung saat go-live kecuali ringkasan kasirnya siap (DOC-25 K43) |
| Milestone | M8. Butuh M3 (voucher dan posting). M4 untuk status PENDING_APPROVAL |
| Cakupan | FD-17, FD-18 |
| Kebutuhan | FR-033–FR-036 |
| Selesai bila | Retry tidak menggandakan GL. Rekonsiliasi menampilkan MISSING/MISMATCH. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/integrasi) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. API integrasi modul operasional ERP | **Sebagian** | Kontrak dan pemanggilan in-process bisa dibangun, dengan aturan R-17.7 dan DOC-17 §6.1. API untuk sistem luar menunggu daftar sistem sumber ([terbuka 1, 2](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Monitor integrasi dan rekonsiliasi | **Sebagian** | Monitor bisa dibangun. Rekonsiliasi menunggu data pembanding per modul ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)), dan baru punya data nyata di M13 ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)). Dokumen penjualan umum (Delivery Note ke pelanggan) baru ada setelah go-live (DOC-25 K35) |

**Di luar modul ini:** isi jurnal tiap dokumen gudang, pembelian, dan penjualan ([M13, M16](../stok/spec.md), [M14](../pembelian/spec.md), [M15](../penjualan/spec.md), yang setelah go-live); jurnal penjualan unit properti ([M18](../penjualan-unit/spec.md)); faktur dan Payment Entry ([M14, M15](../faktur-pembayaran/spec.md)); hitung ulang nilai stok ([M16](../stok/spec.md)); rekonsiliasi bank ([M11](../bank/spec.md)); checklist tutup buku ([M7](../tutup-buku/spec.md)); impor saldo awal ([M7](../tutup-buku/spec.md)) dan impor master ([M12](../master-data/spec.md)).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-033 | P0 | API/event integrasi harus menerima identitas tenant, Company, source system, source document, versi skema, dan idempotency key secara terkontrol. |
| FR-034 | P0 | Sistem mengembalikan status pemrosesan yang dapat ditindaklanjuti: diterima, gagal validasi, menunggu approval, posted, atau gagal teknis. |
| FR-035 | P1 | Pesan integrasi yang gagal dapat dicoba ulang tanpa menggandakan voucher atau GL entries. |
| FR-036 | P1 | Sistem mendukung rekonsiliasi antara transaksi sumber dan posting Accounting berdasarkan reference/correlation ID. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-21 | Integration Monitor | Monitor Integrasi | Integration › Integration Monitor | FD-18 |
| SCR-22 | Integration Reconciliation | Rekonsiliasi Integrasi | Integration › Integration Reconciliation | FD-18 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `integration.submit` | Mengirim transaksi sumber (API) | `INTEGRATION_SERVICE` |
| `integration.monitor` | Melihat monitor pesan integrasi | `FIN_ADMIN`, `ACCOUNTANT`, `CONTROLLER`, `AUDITOR`, `INTEGRATION_SERVICE` |
| `integration.retry` | Mencoba ulang pesan TECHNICAL_FAILURE | `FIN_ADMIN` |
| `integration.reconcile` | Menjalankan rekonsiliasi | `CONTROLLER` |

Server memeriksa **permission**, bukan nama role.

---

## A. API integrasi modul operasional ERP

_FD-17_

**Referensi:** FR-033–FR-035, BR-012, SD-03, CFG-K.

**Operasi fungsional** (nama endpoint ilustratif; dalam monolith tersedia juga sebagai pemanggilan in-process dengan kontrak sama):

| Operasi | Fungsi |
|---|---|
| `POST /accounting/v1/source-transactions` | Kirim transaksi sumber; respons berisi correlation ID dan status [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| `GET /accounting/v1/source-transactions/{correlation_id}` | Status terkini [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| `GET /accounting/v1/source-transactions?source_system=&source_document_id=` | Cari berdasarkan referensi sumber |

**Field payload:**

| Field | Wajib | Keterangan |
|---|---|---|
| company_code | Ya | Harus dalam scope service account [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |
| source_system | Ya | Terdaftar dan aktif [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| source_document_type, source_document_id | Ya | Identitas dokumen sumber |
| schema_version | Ya | Versi kontrak |
| idempotency_key | Ya | Unik per source system [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| voucher_type | Ya | Tipe voucher yang diizinkan untuk source system [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| document_date, posting_date | Ya | |
| description | Ya | |
| lines[]: account_code, cost_center_code, dimensions{fieldname: kode nilai}, debit, credit, description, source_line_ref | Ya (min. 2 baris) | Kode diterjemahkan ke key oleh Accounting. `dimensions.project` **wajib** di setiap baris (R-08.5); dimensi wajib lain mengikuti pengaturan dimensi PT (R-06.4), mis. Cost Center. Cabang dan Unit Bisnis tidak dikirim terpisah: keduanya dibaca dari `project` (cabang = sub-project; DOC-25 K14, K27) |
| lines[].bank_account_no | Bila akun bank | Rekening milik Company (R-08.7) |
| lines[].counterparty_company_code | Bila akun antar-perusahaan dan CFG-P06 = Ya | PT lawan transaksi (R-08.8) |

**Status respons:** RECEIVED, VALIDATION_FAILED, PENDING_APPROVAL, POSTED, REJECTED, TECHNICAL_FAILURE, QUARANTINED. Setiap error memuat kode ACC-VAL atau kode teknis, pesan aman, nomor baris, dan correlation ID.

| Aturan | Deskripsi |
|---|---|
| R-17.1 | Idempotency key sama + payload sama → kembalikan hasil sebelumnya; payload berbeda → konflik (ACC-VAL-026). |
| R-17.2 | VALIDATION_FAILED bersifat permanen untuk payload tersebut; modul operasional ERP harus memperbaiki dan mengirim dengan idempotency key baru. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-17.3 | TECHNICAL_FAILURE dapat dicoba ulang oleh modul operasional ERP dengan key yang sama atau oleh `integration.retry` dari Integration Monitor. [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-17.4 | Nominal dibulatkan memakai library pembulatan bersama sebelum validasi (RP-006 ERD). |
| R-17.5 | Respons tidak pernah menyatakan POSTED sebelum commit GL selesai. |
| R-17.6 | Transaksi dari modul operasional ERP tunduk pada validasi project, rekening bank, dan PT lawan yang sama dengan voucher manual (R-08.5–R-08.8). |
| R-17.7 | **Jalur in-process (17 Des 2026, DOC-17 §6.1).** Modul ERP memanggil kontrak ini secara sinkron di transaksi DB yang sama (R-41.4). Bila ditolak atau gagal, seluruh transaksi dibatalkan dan dokumen tetap pada status sebelumnya; tidak ada pesan gagal yang tersimpan atau dicoba ulang. Karena itu status VALIDATION_FAILED, TECHNICAL_FAILURE, dan QUARANTINED serta R-17.2 dan R-17.3 hanya berlaku untuk **sumber luar** (API). |

## B. Monitor integrasi dan rekonsiliasi (SCR-21, SCR-22)

_FD-18_

**Referensi:** FR-034–FR-036, SWL-10.

**Integration Monitor (SCR-21):** filter source system, status, rentang tanggal terima, correlation ID, source document ID. Detail: payload ringkas (tanpa data sensitif), riwayat percobaan, error, tautan voucher. Aksi: **Coba Ulang** (hanya TECHNICAL_FAILURE, permission `integration.retry`), **Tandai Ditindaklanjuti** (catatan) untuk QUARANTINED/VALIDATION_FAILED. Status gagal dan kedua aksi ini hanya muncul untuk sumber luar; transaksi modul ERP yang gagal dibatalkan seluruhnya (R-17.7). [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen)

**Integration Reconciliation (SCR-22):** pilih source system dan rentang tanggal → **Jalankan** → ringkasan jumlah POSTED, PENDING, REJECTED, FAILED, MISSING, AMOUNT_MISMATCH → daftar item pengecualian dengan correlation ID dan catatan tindak lanjut. Hasil dapat diekspor. Daftar dokumen sumber untuk pembanding disediakan oleh modul operasional ERP melalui kontrak yang disepakati (**Perlu konfirmasi** per modul). [⚠3](terbuka.md#1-keputusan-yang-memblokir)

---

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Pesan integrasi TECHNICAL_FAILURE/QUARANTINED melebihi ambang | FIN_ADMIN, CONTROLLER | In-app (email menunggu GAP-05, CFG-N04) |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-026 | Konflik idempotency | "Idempotency key sudah dipakai dengan isi transaksi berbeda." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-033a | FR-033, P0 | Given identitas dan skema valid, when pesan diterima, then sistem memberi correlation ID dan status penerimaan. |
| AC-033b | FR-033, P0 | Given tenant/source/Company tidak valid, when pesan diproses, then sistem menolak/karantina pesan tanpa GL entry. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-034a | FR-034, P0 | Given pesan diproses, when status diperiksa, then status yang tersedia membedakan accepted, validation failed, pending approval, posted, rejected, atau technical failure. |
| AC-034b | FR-034, P0 | Given terjadi kegagalan, when respons dikirim, then tersedia correlation ID dan kode error aman; tidak ada klaim sukses jika belum posted. |
| AC-035a | FR-035, P1 | Given kegagalan sementara dan retry diizinkan, when pesan dikirim ulang, then sistem memproses atau mengembalikan status existing tanpa duplikasi. |
| AC-035b | FR-035, P1 | Given pesan gagal permanen karena validasi bisnis, when retry identik diulang, then sistem mengembalikan error yang sama sampai input diperbaiki. |
| AC-036a | FR-036, P1 | Given batch sumber telah diproses, when rekonsiliasi dijalankan, then tiap item memiliki status posted, pending, rejected, atau failed beserta reference. [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| AC-036b | FR-036, P1 | Given item tidak mempunyai hasil accounting, when pengecualian dilaporkan, then item ditampilkan dengan correlation ID dan langkah tindak lanjut. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-012 | Setiap proses otomatis harus memiliki identitas service, source reference, correlation ID, dan jejak hasil yang dapat diaudit. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-17, FD-18 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
