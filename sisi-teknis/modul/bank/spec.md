# Rekening bank dan rekonsiliasi (M11)

| | |
|---|---|
| Status | **Sebagian.** Rekening, impor, pencocokan, dan rekonsiliasi bisa dibangun. Aturan file yang tumpang tindih (DOC-25 K58) dan pencocokan beberapa baris (K59) sudah lengkap. Pembaca file per bank menunggu contoh file, dan kas kecil cabang masih ditahan |
| Milestone | M11. Butuh M3 (posting dan GL) dan M9 (penugasan PT–Project, parameter grup). Master rekeningnya sudah dipakai sejak M3 ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-25, FD-26, FD-27 |
| Kebutuhan | FR-045, FR-046, FR-047, FR-050, FR-051 |
| Selesai bila | Rekening bersama terpecah per project. Pemindahan antar-project tidak menjadi item rekonsiliasi. Tanda tangan ditolak bila ada UNMATCHED atau celah tanggal. File yang tumpang tindih tidak menggandakan mutasi. SOD-08/09 mengikuti parameter. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/bank) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Rekening bank dan skema rekening bersama | Siap dibangun | Daftar project per rekening belum punya tabel ([terbuka 10](terbuka.md#3-pertentangan-antar-dokumen)) |
| A. Kas kecil per cabang | **Ditahan** | Tetap ditahan (TA-18, DOC-25 K93) ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)) |
| B. Pembaca file CSV per bank | **Ditahan** | Belum ada contoh file ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)); diminta 8 Januari 2027 (TA-59). Tombol "Anggap sama semua" juga menunggu contoh itu (R-26.9) |
| B. Rekening koran, pencocokan, dan jurnal dari rekening koran | **Sebagian** | Impor ganda dan tumpang tindih, pembatalan impor, serta pencocokan beberapa baris siap dibangun dengan data uji. Alur draft jurnalnya belum lengkap ([terbuka 16](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Rekonsiliasi bank dan tanda tangan | Siap dibangun | Satu tanda tangan Treasury Grup, bukan penyiapnya (SOD-09) |

**Di luar modul ini:** pembayaran dan penerimaan lewat Payment Entry (M14 dan M15, [faktur-pembayaran](../faktur-pembayaran/spec.md)); posting, approval, dan reversal jurnal (M3 dan M4, [voucher](../voucher/spec.md)); kartu rekening di dashboard grup (M10, [laporan](../laporan/spec.md)); CL-07 dan CL-08 di checklist tutup buku (M7, [tutup-buku](../tutup-buku/spec.md)); nilai CFG-P01–P05 di SCR-29 dan penugasan PT–Project (M9, [organisasi](../organisasi/spec.md)); pemeriksaan bukti bayar unit yang membaca mutasi UNMATCHED (M18, [penjualan-unit](../penjualan-unit/spec.md)); Mode of Payment (M12, [master-data](../master-data/spec.md)); Voucher Pengeluaran (M17, [spk-pengeluaran](../spk-pengeluaran/spec.md)). API bank dan MT940 di luar fase pertama.

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-045 | P0 | Master rekening bank per PT yang terhubung ke akun GL, dengan daftar project pemakai. [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-046 | P0 | Impor rekening koran, pencocokan otomatis/manual ke baris jurnal bank, dan pembuatan jurnal dari baris rekening koran oleh pengguna scope Organisasi. Mode posting diatur parameter CFG-P01. File yang tumpang tindih boleh dimuat: baris yang sudah ada dilewati, baris baru dimuat, dan saldonya diperiksa (DOC-25 K58). Satu mutasi dapat dicocokkan manual dengan beberapa jurnal, atau sebaliknya, bila totalnya sama (DOC-25 K59). |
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
| `bank_account.manage` | Kelola rekening bank PT dan project pemakainya | `FIN_ADMIN` (DOC-25 K8) |
| `bank.statement.import` | Mengimpor rekening koran | `GROUP_TREASURY` |
| `bank.reconcile` | Mencocokkan mutasi, membuat jurnal dari baris rekening koran, menyiapkan rekonsiliasi | `GROUP_TREASURY` |
| `bank.reconciliation.sign` | Menandatangani rekonsiliasi bank | `GROUP_TREASURY` |
| `bank.internal_transfer` | Mencatat pemindahan dana antar-project dalam satu rekening | `ACCOUNTANT` (DOC-25 K8) |

Server memeriksa **permission**, bukan nama role. `GROUP_TREASURY` adalah role wadah: di Isykariman dipegang Finance HO, dengan penyiap dan penandatangan orang berbeda (DOC-25 K25).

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
| R-26.1 | Impor, pencocokan, dan jurnal dari rekening koran dilakukan oleh `GROUP_TREASURY` di scope Organisasi untuk semua rekening semua PT (D-ORG-03). |
| R-26.2 | **Jurnal dari baris rekening koran** dibuat di buku PT pemilik rekening dengan project wajib. Untuk rekening bersama, sistem mengusulkan alokasi pro-rata saldo project atau project default (R-BANK-04). |
| R-26.3 | CFG-P01 = `PREPARE`: jurnal dibuat sebagai draft dan diposting oleh Finance PT mengikuti approval PT. CFG-P01 = `PREPARE_POST`: Treasury Grup dapat memposting langsung. [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-26.4 | Bila CFG-P02 = Tidak, pembuat draft tidak dapat memposting jurnal yang sama (SOD-08, ACC-VAL-013). |
| R-26.5 | Satu baris rekening koran hanya dapat tertaut ke baris jurnal bank pada rekening yang sama; satu baris, baik mutasi maupun jurnal, hanya boleh berada di **satu kelompok pencocokan aktif**. Satu kelompok berisi satu mutasi dengan satu atau beberapa jurnal, atau satu jurnal dengan beberapa mutasi, dan total kedua sisinya sama (R-26.13). Pencocokan dapat dibatalkan dengan alasan selama rekonsiliasi periode belum SIGNED. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-26.6 | Pengguna dengan scope Project (satu atau beberapa) atau BU hanya melihat mutasi yang tertaut ke project dalam scope-nya; mutasi lain tampil tersamar dan baris UNMATCHED tidak ditampilkan (D-ORG-09). **Pengecualian saat memeriksa bukti bayar unit properti (DOC-25 K37):** Finance proyek melihat uang masuk UNMATCHED di rekening PT-nya, seluruhnya bila rekening itu hanya terdaftar untuk project dalam scope-nya, atau hanya yang nominalnya sama dengan bukti bila dipakai beberapa project. Hanya melihat; pencocokan tetap oleh pemegang `bank.reconcile`. |
| R-26.7 | **Isi file yang sama persis** untuk rekening yang sama ditolak, juga bila berkasnya disimpan ulang (ACC-VAL-045). File yang sama untuk rekening lain tidak ditolak oleh aturan ini. Setiap impor tercatat di audit trail. |
| R-26.8 | **Tumpang tindih sebagian** (DOC-25 K58): baris yang sudah ada dilewati dan baris baru dimuat. Baris dianggap sama bila rekening, tanggal, nominal, referensi, keterangan, dan **urutan kemunculannya** sama, sehingga dua transaksi kembar di hari yang sama tetap masuk keduanya. Pratinjau menampilkan baris yang dilewati, baru, dan mirip beserta jumlahnya; data baru tersimpan setelah dikonfirmasi. Status dan pencocokan baris lama tidak berubah. |
| R-26.9 | **Baris mirip:** tanggal dan nominal sama dengan baris yang sudah ada, tetapi keterangan atau referensinya beda. Pengguna memilih **Sama** (dilewati) atau **Transaksi lain** (dimuat) untuk tiap baris. Impor tidak dapat disimpan sebelum semuanya dijawab, dan pilihannya tercatat di audit trail. **Bersyarat (DOC-25 K92):** bila contoh file bank menunjukkan keterangan mingguan dan bulanan berbeda, layar diberi tombol **Anggap sama semua**. Tombol itu hanya mengisi baris yang tanggal dan nominalnya cocok **satu lawan satu**; sisanya tetap dijawab satu per satu. Pemeriksaan saldo R-26.10 tetap berlaku. |
| R-26.10 | **Pemeriksaan saldo.** Saldo awal file ditambah seluruh barisnya harus sama dengan saldo akhir file. Bila filenya menyambung atau tumpang tindih dengan data yang ada, saldo hitungan setelah dimuat juga harus sama dengan saldo akhir file. Bila tidak sama, impor ditolak (ACC-VAL-045). Bila file tidak memuat saldo, pengguna mengisi saldo awal dan akhirnya. |
| R-26.11 | **Tanggal terlewat:** bila ada jeda sejak data terakhir dan saldo awal file berbeda dari saldo terakhir di sistem, muncul ACC-WARN-003. File tetap dapat dimuat, dan celahnya ditampilkan di daftar rekening sampai terisi. |
| R-26.12 | **Membatalkan impor**, misalnya karena salah rekening: pemegang `bank.statement.import` membatalkan seluruh impor dengan alasan. Ditolak bila ada barisnya yang sudah dicocokkan, dijurnal, atau berada di periode yang sudah SIGNED (ACC-VAL-046). Bila file memuat baris baru untuk periode yang sudah SIGNED, seluruh file ditahan sampai rekonsiliasinya dibuka kembali (R-27.4). |
| R-26.13 | **Mencocokkan beberapa baris sekaligus** (DOC-25 K59, ikut go-live). Pengguna memilih satu baris di satu sisi dan beberapa baris di sisi lain, lalu **Cocokkan**. Layar menampilkan total kedua sisi dan selisihnya; tombol baru aktif bila selisihnya nol (ACC-VAL-047). Bila bank memotong biaya, jurnal biayanya dibuat dulu lalu ikut dipilih. Semua baris menjadi MATCHED bersama, dan pembatalannya berlaku untuk seluruh kelompok. Contoh: satu transfer Rp 10.000.000 untuk unit A dan unit B dicocokkan dengan dua Payment Entry Rp 5.000.000 (R-46.15). |

## C. Rekonsiliasi bank dan tanda tangan (SCR-32)

_FD-27_

**Referensi:** FR-047, BR-021, SOD-09, CFG-P03, SWL-13.

**Layar Bank Reconciliation (SCR-32):** per rekening per periode menampilkan saldo menurut buku, item dalam perjalanan (jurnal belum muncul di bank), mutasi bank belum dicatat, saldo menurut rekening koran hasil hitung, saldo rekening koran aktual, selisih, dan saldo per project. Aksi: **Siapkan** → **Tandatangani**. [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen)

| Aturan | Deskripsi |
|---|---|
| R-27.1 | Saldo buku ± item rekonsiliasi harus sama dengan saldo rekening koran aktual; selisih tidak nol menahan tanda tangan. [⚠13](terbuka.md#3-pertentangan-antar-dokumen) |
| R-27.2 | Tanda tangan ditolak bila masih ada baris UNMATCHED tanpa tindakan, mutasi tanpa project, atau celah tanggal rekening koran yang belum terisi (ACC-VAL-038, R-26.11). [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| R-27.3 | Bila CFG-P03 = Tidak, penanda tangan harus berbeda dari penyiap (SOD-09, ACC-VAL-013). |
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
| ACC-VAL-045 | Impor rekening koran ditolak (DOC-25 K58) | "Isi file ini sudah dimuat pada {tanggal}." / "Saldo tidak cocok: hasil hitung {nilai}, di file {nilai}. File mungkin terpotong." / "File memuat baris baru untuk {periode} yang sudah ditandatangani. Buka dulu rekonsiliasinya." |
| ACC-VAL-046 | Impor rekening koran tidak dapat dibatalkan (DOC-25 K58) | "Isi alasan pembatalan." / "{n} baris sudah dicocokkan atau dijurnal. Batalkan pencocokannya dulu." |
| ACC-VAL-047 | Pencocokan beberapa baris ditolak (DOC-25 K59) | "Total mutasi {nilai} tidak sama dengan total jurnal {nilai}. Selisih {nilai}." / "{baris} sudah dicocokkan dengan transaksi lain." |
| ACC-WARN-001 | Saldo project di rekening bersama di bawah batas CFG-P04 | "Saldo {project} di rekening {rekening} tinggal {saldo}, di bawah batas {batas}." |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." |
| ACC-WARN-003 | Ada tanggal rekening koran yang belum dimuat (DOC-25 K58) | "Mutasi {rekening} dari {tanggal} sampai {tanggal} belum dimuat. Rekonsiliasi belum dapat ditandatangani." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-045a | FR-045, P0 | Given baris jurnal akun bank tanpa rekening, when disubmit, then ditolak (ACC-VAL-035). |
| AC-045b | FR-045, P0 | Given project tidak terdaftar di rekening, when dipakai pada baris bank, then ditolak (ACC-VAL-035). |
| AC-046a | FR-046, P0 | Given rekening koran CSV diimpor, when pencocokan otomatis dijalankan, then baris dengan nominal, tanggal, dan referensi yang cocok berstatus MATCHED. [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-046b | FR-046, P0 | Given baris rekening koran belum punya jurnal, when Treasury Grup membuat jurnal darinya, then project wajib dipilih dan posting mengikuti mode CFG-P01. |
| AC-046c | FR-046, P0 | Given CFG-P02 = Tidak, when pembuat draft mencoba memposting jurnal yang sama, then ditolak (ACC-VAL-013, SOD-08). |
| AC-046d | FR-046, P0 | Given saldo terakhir Rp 512.985.000 dan file berisi satu baris lama Rp 1.500.000 serta dua baris baru (keluar Rp 5.500.000, masuk Rp 8.800.000), when diimpor, then satu baris dilewati, dua dimuat, dan saldo menjadi Rp 516.285.000. |
| AC-046e | FR-046, P0 | Given file yang sudah dimuat disimpan ulang dengan nama lain, when diimpor ke rekening yang sama, then ditolak (ACC-VAL-045). |
| AC-046f | FR-046, P0 | Given satu baris bertanggal dan bernominal sama dengan baris lama tetapi keterangannya beda, when diimpor, then sistem meminta pilihan Sama atau Transaksi lain sebelum dapat disimpan. |
| AC-046g | FR-046, P0 | Given dua setoran Rp 500.000 yang kembar di hari yang sama dalam satu file, when diimpor, then keduanya masuk. |
| AC-046h | FR-046, P0 | Given data terakhir 2 Mei dan file baru mulai 10 Mei dengan saldo awal yang berbeda, when diimpor, then muncul ACC-WARN-003, file dapat dimuat, dan tanda tangan rekonsiliasi ditolak sampai celahnya terisi. |
| AC-046i | FR-046, P0 | Given file dimuat ke rekening yang salah dan belum ada barisnya yang dicocokkan, when dibatalkan dengan alasan, then semua barisnya tidak dihitung lagi dan file dapat dimuat ke rekening yang benar. |
| AC-046j | FR-046, P0 | Given satu transfer masuk Rp 10.000.000 dan dua Payment Entry Rp 5.000.000 untuk unit A dan unit B, when Treasury Grup memilih ketiganya lalu mencocokkan, then semuanya berstatus MATCHED dalam satu kelompok. |
| AC-046k | FR-046, P0 | Given satu transfer Rp 10.000.000 dan jurnal berjumlah Rp 9.900.000, when dicocokkan, then ditolak dan selisih Rp 100.000 ditampilkan (ACC-VAL-047). |
| AC-046l | FR-046, P0 | Given satu jurnal sudah berada di kelompok yang aktif, when dipilih lagi untuk mutasi lain, then ditolak sampai kelompok pertama dibatalkan (ACC-VAL-047). |
| AC-046m | FR-046, P0; bersyarat (DOC-25 K92) | Given 300 baris file bulanan yang keterangannya beda, tetapi tanggal dan nominalnya cocok satu lawan satu dengan baris lama, when **Anggap sama semua** dipilih, then ke-300 baris dilewati dan tercatat di audit trail; given dua baris lama bertemu tiga baris file yang tanggal dan nominalnya sama, then ketiganya tetap dijawab satu per satu. Dibuat hanya bila contoh file bank membuktikan perlu. |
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
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode. CFG-P disimpan di `SETTING_VALUE` tingkat grup. CFG-P01, P02, P03, dan P05 diajukan Finance Administrator dan berlaku setelah disetujui Finance Controller; CFG-P04 langsung berlaku (DOC-25 K93, DR-038).

| Kode | Parameter | Default |
|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Tidak (SOD-08 aktif) |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Tidak (SOD-09 aktif) |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Tidak (cukup peringatan) |
| CFG-Q03 | Rekening bank per PT dan project pemakainya | Isi template §3.10 [⚠10](terbuka.md#3-pertentangan-antar-dokumen) |
| CFG-Q04 | Aturan pencocokan otomatis rekening koran | Nominal sama + tanggal ± 3 hari + referensi bila ada — **Ditetapkan (7 Des 2026, penerapan usulan)** [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| CFG-Q05 | Format impor rekening koran per bank | CSV per bank (D-ORG-09); MT940/API menyusul. Kolom tanggal, nominal, keterangan, referensi, dan saldo dipetakan per bank; bila saldo tidak ada, diisi saat impor (DOC-25 K58) [⚠1](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-Q06 | Project default per rekening dan dasar alokasi mutasi tanpa project | Project default bila rekening dipakai satu project; pro-rata saldo untuk rekening bersama |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-25, FD-26, FD-27 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
