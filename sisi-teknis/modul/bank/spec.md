# Rekening bank dan rekonsiliasi (M11)

| | |
|---|---|
| Status | **Sebagian.** Rekening dan rekonsiliasi bisa dibangun. Impor file bank dan kas kecil cabang masih ditahan |
| Milestone | M11. Butuh M3 (posting dan GL) dan M9 (penugasan PT–Project, parameter grup). Master rekeningnya sudah dipakai sejak M3 ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-25, FD-26, FD-27 |
| Kebutuhan | FR-045 … (lihat tabel Kebutuhan) |
| Selesai bila | Rekening bersama terpecah per project. Pemindahan antar-project tidak menjadi item rekonsiliasi. Tanda tangan ditolak bila ada UNMATCHED. SOD-08/09 mengikuti parameter. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/bank) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Rekening bank dan skema rekening bersama | Siap dibangun | Daftar project per rekening belum punya tabel ([terbuka 10](terbuka.md#3-pertentangan-antar-dokumen)), dan pemegang haknya belum pasti ([terbuka 7](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Kas kecil per cabang | **Ditahan** | Menunggu TA-18 ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Pembaca file CSV per bank | **Ditahan** | Belum ada contoh file ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Rekening koran, pencocokan, dan jurnal dari rekening koran | **Sebagian** | Bisa dibangun dengan data uji. Alur draft jurnalnya belum lengkap ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Rekonsiliasi bank dan tanda tangan | Siap dibangun | Siapa penanda tangannya belum seragam ([terbuka 8](terbuka.md#3-pertentangan-antar-dokumen)) |

**Di luar modul ini:** pembayaran dan penerimaan lewat Payment Entry (M14 dan M15, [faktur-pembayaran](../faktur-pembayaran/spec.md)); posting, approval, dan reversal jurnal (M3 dan M4, [voucher](../voucher/spec.md)); kartu rekening di dashboard grup (M10, [laporan](../laporan/spec.md)); CL-07 dan CL-08 di checklist tutup buku (M7, [tutup-buku](../tutup-buku/spec.md)); nilai CFG-P01–P05 di SCR-29 dan penugasan PT–Project (M9, [organisasi](../organisasi/spec.md)); Mode of Payment (M12, [master-data](../master-data/spec.md)); Voucher Pengeluaran (M17, [spk-pengeluaran](../spk-pengeluaran/spec.md)). API bank dan MT940 di luar fase pertama.

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-045 | P0 | Master rekening bank per PT yang terhubung ke akun GL, dengan daftar project pemakai. [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-046 | P0 | Impor rekening koran, pencocokan otomatis/manual ke baris jurnal bank, dan pembuatan jurnal dari baris rekening koran oleh pengguna scope Organisasi. Mode posting diatur parameter CFG-P01. |
| FR-047 | P0 | Laporan rekonsiliasi bank per rekening per periode, termasuk saldo per project, ditandatangani di tingkat Organisasi. |
| FR-050 | P0 | Pemindahan dana antar-project dalam satu rekening tanpa mutasi bank. |
| FR-051 | P1 | Saldo rekening per project dengan peringatan dini dua tingkat dan blokir opsional. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-30 | Bank Account | Rekening Bank | Cash & Bank › Bank Account | FD-25 |
| SCR-31 | Bank Statement & Matching | Rekening Koran & Pencocokan | Cash & Bank › Bank Statement & Matching | FD-26 |
| SCR-32 | Bank Reconciliation | Rekonsiliasi Bank | Cash & Bank › Bank Reconciliation | FD-27 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `bank_account.manage` | Kelola rekening bank PT dan project pemakainya | `FIN_ADMIN` [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| `bank.statement.import` | Mengimpor rekening koran | `GROUP_TREASURY` |
| `bank.reconcile` | Mencocokkan mutasi, membuat jurnal dari baris rekening koran, menyiapkan rekonsiliasi | `GROUP_TREASURY` |
| `bank.reconciliation.sign` | Menandatangani rekonsiliasi bank | `GROUP_TREASURY` [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| `bank.internal_transfer` | Mencatat pemindahan dana antar-project dalam satu rekening | `ACCOUNTANT` [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |

Server memeriksa **permission**, bukan nama role.

---

## A. Rekening bank dan skema rekening bersama (SCR-30)

_FD-25_

**Referensi:** FR-045, FR-050, FR-051, BR-017, BR-022, R-BANK-01–R-BANK-06, D-ORG-02, D-ORG-07, CFG-Q03, CFG-Q06, SWL-15.

| Field rekening | Tipe | Wajib | Aturan |
|---|---|---|---|
| Company (PT) | Lookup | Ya | Rekening dimiliki satu PT |
| Bank, nomor rekening | Teks | Ya | Unik per bank di seluruh grup, karena satu rekening hanya dimiliki satu PT (DOC-25 A5, 16 Des 2026) |
| Mata uang | ISO 4217 | Ya | Sama dengan mata uang dasar Company (AD-004) |
| Akun GL | Lookup akun posting tipe BANK | Ya | Milik Company yang sama [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Project pemakai | Daftar (turunan penugasan PT–Project) | Ya | Satu atau lebih; rekening dengan > 1 project ditandai "bersama" [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |
| Project default | Lookup salah satu project pemakai | Tidak | Dipakai sebagai usulan untuk mutasi tanpa project (R-BANK-04) |
| Batas peringatan khusus | Nominal | Tidak | Menggantikan CFG-P04 untuk rekening ini |
| Status | ACTIVE / INACTIVE | Ya | [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |

**Saldo per project:** layar menampilkan saldo buku rekening dipecah per project, dengan peringatan dua tingkat.

| Aturan | Deskripsi |
|---|---|
| R-25.1 | Saldo rekening = Σ saldo per project (R-BANK-01). |
| R-25.2 | **Pemindahan dana antar-project** dalam rekening yang sama (`bank.internal_transfer`): jurnal internal Dr Bank [project penerima] / Cr Rekening antar-project [project penerima] dan Dr Rekening antar-project [project pemberi] / Cr Bank [project pemberi]. Tidak ada mutasi di rekening koran; baris ini dikecualikan dari pencocokan. Saldo Rekening antar-project nol di tingkat PT (R-BANK-03). [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-25.3 | Saldo project di bawah batas CFG-P04 (atau batas khusus rekening) memunculkan ACC-WARN-001; saldo negatif memunculkan ACC-WARN-002. Peringatan tampil saat posting, di daftar rekening, dan di Ringkasan laporan (R-BANK-06). [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| R-25.4 | Bila CFG-P05 = Ya, posting yang membuat saldo project negatif ditolak (ACC-VAL-037). |
| R-25.5 | Penerimaan pihak luar dianjurkan memakai kode referensi project (virtual account atau berita transfer) agar pencocokan otomatis langsung memberi project (R-BANK-05). [⚠2](terbuka.md#1-keputusan-yang-memblokir) |

## B. Rekening koran, pencocokan, dan jurnal dari rekening koran (SCR-31)

_FD-26_

**Referensi:** FR-046, BR-021, SOD-08, CFG-P01, CFG-P02, CFG-Q04, CFG-Q05, SD-08, SWL-13.

**Alur:** pilih rekening → **Impor Rekening Koran** (CSV per bank, format CFG-Q05) → sistem mencocokkan otomatis (nominal, tanggal, referensi; CFG-Q04) → pengguna meninjau baris UNMATCHED: cocokkan manual, buat jurnal dari baris, atau tandai IGNORED dengan alasan. [⚠1](terbuka.md#1-keputusan-yang-memblokir) [⚠11](terbuka.md#3-pertentangan-antar-dokumen)

| Kolom daftar mutasi | Isi |
|---|---|
| Tanggal, keterangan bank, referensi, nominal | Dari file rekening koran |
| Jurnal tertaut | Nomor voucher dan project baris jurnal bank |
| Status | MATCHED / UNMATCHED / IGNORED |
| Usulan project | Untuk UNMATCHED: project default rekening atau alokasi pro-rata saldo project |

| Aturan | Deskripsi |
|---|---|
| R-26.1 | Impor, pencocokan, dan jurnal dari rekening koran dilakukan oleh `GROUP_TREASURY` di scope Organisasi untuk semua rekening semua PT (D-ORG-03). [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| R-26.2 | **Jurnal dari baris rekening koran** dibuat di buku PT pemilik rekening dengan project wajib. Untuk rekening bersama, sistem mengusulkan alokasi pro-rata saldo project atau project default (R-BANK-04). |
| R-26.3 | CFG-P01 = `PREPARE`: jurnal dibuat sebagai draft dan diposting oleh Finance PT mengikuti approval PT. CFG-P01 = `PREPARE_POST`: Treasury Grup dapat memposting langsung. [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-26.4 | Bila CFG-P02 = Tidak, pembuat draft tidak dapat memposting jurnal yang sama (SOD-08, ACC-VAL-013). |
| R-26.5 | Satu baris rekening koran hanya dapat tertaut ke baris jurnal bank pada rekening yang sama; satu baris jurnal hanya satu kali dicocokkan. Pencocokan dapat dibatalkan dengan alasan selama rekonsiliasi periode belum SIGNED. [⚠12](terbuka.md#3-pertentangan-antar-dokumen) [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-26.6 | Pengguna dengan scope Project (satu atau beberapa) atau BU hanya melihat mutasi yang tertaut ke project dalam scope-nya; mutasi lain tampil tersamar dan baris UNMATCHED tidak ditampilkan (D-ORG-09). |
| R-26.7 | File impor yang sama (hash) atau baris duplikat ditolak; impor tercatat di audit trail. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |

## C. Rekonsiliasi bank dan tanda tangan (SCR-32)

_FD-27_

**Referensi:** FR-047, BR-021, SOD-09, CFG-P03, SWL-13.

**Layar Bank Reconciliation (SCR-32):** per rekening per periode menampilkan saldo menurut buku, item dalam perjalanan (jurnal belum muncul di bank), mutasi bank belum dicatat, saldo menurut rekening koran hasil hitung, saldo rekening koran aktual, selisih, dan saldo per project. Aksi: **Siapkan** → **Tandatangani**. [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen)

| Aturan | Deskripsi |
|---|---|
| R-27.1 | Saldo buku ± item rekonsiliasi harus sama dengan saldo rekening koran aktual; selisih tidak nol menahan tanda tangan. [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| R-27.2 | Tanda tangan ditolak bila masih ada baris UNMATCHED tanpa tindakan atau mutasi tanpa project (ACC-VAL-038). [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| R-27.3 | Bila CFG-P03 = Tidak, penanda tangan harus berbeda dari penyiap (SOD-09, ACC-VAL-013). [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| R-27.4 | Status DRAFT → SIGNED; rekonsiliasi SIGNED dapat dibuka kembali oleh pemegang `bank.reconciliation.sign` dengan alasan selama periode PT masih OPEN. |
| R-27.5 | Finance PT dan pengguna scope ORG_UNIT dapat melihat hasil rekonsiliasi sesuai scope, tetapi tidak menandatanganinya. |
| R-27.6 | Status SIGNED semua rekening Company menjadi syarat CL-07 (FD-14). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |

---

## Perubahan status

| Objek | Perubahan | Pemicu | Permission |
|---|---|---|---|
| Baris rekening koran | UNMATCHED → MATCHED | Pencocokan otomatis/manual atau jurnal dari baris | bank.reconcile |
| Baris rekening koran | UNMATCHED → IGNORED | Tandai abaikan (alasan wajib) | bank.reconcile |
| Baris rekening koran | MATCHED → UNMATCHED | Batalkan pencocokan (alasan wajib, rekonsiliasi belum SIGNED) | bank.reconcile |
| Rekonsiliasi bank | DRAFT → SIGNED | Tandatangani (R-27.1–R-27.3) | bank.reconciliation.sign |
| Rekonsiliasi bank | SIGNED → DRAFT | Buka kembali (alasan wajib, periode PT masih OPEN) | bank.reconciliation.sign |

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Saldo project mendekati negatif / negatif (ACC-WARN-001/002) | GROUP_TREASURY, Finance PT terkait, PROJECT_FINANCE project terkait | In-app (email untuk saldo negatif menunggu GAP-05, CFG-N04) |
| Rekonsiliasi siap ditandatangani | Pemegang `bank.reconciliation.sign` selain penyiap (bila SOD-09 aktif) | In-app |
| Draft jurnal dari rekening koran menunggu posting (CFG-P01 = `PREPARE`) | Finance PT terkait | In-app |
| Impor rekening koran selesai | Pengimpor | In-app |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-035 | Baris bank tanpa rekening, atau project tidak terdaftar di rekening | "Baris {n}: pilih rekening bank milik {PT}, dan pastikan {project} terdaftar sebagai pemakai rekening tersebut." |
| ACC-VAL-037 | Posting membuat saldo project negatif (CFG-P05 = Ya) | "Saldo {project} di rekening {rekening} akan menjadi {saldo}. Posting diblokir oleh kebijakan grup." |
| ACC-VAL-038 | Rekonsiliasi belum dapat ditandatangani | "Rekonsiliasi {rekening} {periode} belum dapat ditandatangani: {jumlah} mutasi belum ditindaklanjuti atau selisih {z}." |
| ACC-WARN-001 | Saldo project di rekening bersama di bawah batas CFG-P04 | "Saldo {project} di rekening {rekening} tinggal {saldo}, di bawah batas {batas}." |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-045a | FR-045, P0 | Given baris jurnal akun bank tanpa rekening, when disubmit, then ditolak (ACC-VAL-035). |
| AC-045b | FR-045, P0 | Given project tidak terdaftar di rekening, when dipakai pada baris bank, then ditolak (ACC-VAL-035). |
| AC-046a | FR-046, P0 | Given rekening koran CSV diimpor, when pencocokan otomatis dijalankan, then baris dengan nominal, tanggal, dan referensi yang cocok berstatus MATCHED. [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-046b | FR-046, P0 | Given baris rekening koran belum punya jurnal, when Treasury Grup membuat jurnal darinya, then project wajib dipilih dan posting mengikuti mode CFG-P01. |
| AC-046c | FR-046, P0 | Given CFG-P02 = Tidak, when pembuat draft mencoba memposting jurnal yang sama, then ditolak (ACC-VAL-013, SOD-08). |
| AC-047a | FR-047, P0 | Given masih ada baris UNMATCHED atau tanpa project, when tanda tangan diminta, then ditolak (ACC-VAL-038). |
| AC-047b | FR-047, P0 | Given CFG-P03 = Tidak, when penyiap rekonsiliasi mencoba menandatangani, then ditolak (ACC-VAL-013, SOD-09). |
| AC-047c | FR-047, P0 | Given rekonsiliasi ditandatangani, when laporan dibuka, then saldo buku + item rekonsiliasi = saldo rekening koran, dengan rincian per project. |
| AC-050a | FR-050, P0 | Given pemindahan dari project A ke B diposting, when saldo rekening per project dilihat, then saldo A berkurang dan B bertambah sebesar nominal yang sama. |
| AC-050b | FR-050, P0 | Given pemindahan tersebut, when Neraca PT dijalankan, then akun Rekening antar-project bernilai nol di tingkat PT dan baris tidak muncul sebagai item rekonsiliasi. |
| AC-051a | FR-051, P1 | Given saldo project turun di bawah CFG-P04, when posting dilakukan, then muncul ACC-WARN-001 dan peringatan tampil di Ringkasan dan daftar rekening. |
| AC-051b | FR-051, P1 | Given saldo menjadi negatif dan CFG-P05 = Tidak, when posting, then posting berhasil dengan ACC-WARN-002. |
| AC-051c | FR-051, P1 | Given saldo menjadi negatif dan CFG-P05 = Ya, when posting, then ditolak (ACC-VAL-037). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-021 | Rekonsiliasi semua rekening bank semua PT dilakukan dan ditandatangani oleh role di scope Organisasi. |
| BR-022 | Setiap baris jurnal akun bank wajib memilih rekening dan project yang terdaftar untuk rekening itu. |
| SOD-08 | Pembuat draft jurnal dari baris rekening koran tidak dapat memposting jurnal yang sama. Aktif bila CFG-P02 = Tidak. |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Tidak (SOD-08 aktif) |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Tidak (SOD-09 aktif) |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Tidak (cukup peringatan) |
| CFG-Q03 | Rekening bank per PT dan project pemakainya | Isi template §3.10 [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |
| CFG-Q04 | Aturan pencocokan otomatis rekening koran | Nominal sama + tanggal ± 3 hari + referensi bila ada — **Ditetapkan (7 Des 2026, penerapan usulan)** [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| CFG-Q05 | Format impor rekening koran per bank | CSV per bank (D-ORG-09); MT940/API menyusul [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-Q06 | Project default per rekening dan dasar alokasi mutasi tanpa project | Project default bila rekening dipakai satu project; pro-rata saldo untuk rekening bersama |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-25, FD-26, FD-27 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
