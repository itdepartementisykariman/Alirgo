# Struktur organisasi dan PT baru (M9)

| | |
|---|---|
| Status | **Sebagian.** Struktur, penugasan, dan parameter bisa dibangun. Inisiasi PT baru menunggu bentuk template dan beberapa modul lain |
| Milestone | M9. Butuh M1 (Company, user, dan scope). Dikerjakan bersamaan dengan M1–M2, sebelum M3 |
| Cakupan | FD-22, FD-23, FD-24 |
| Kebutuhan | FR-040 … (lihat tabel Kebutuhan) |
| Selesai bila | PT lintas BU dapat ditugaskan ke beberapa project. Voucher tidak seimbang per project ditolak (ACC-VAL-034). PT baru dari template langsung bisa posting. [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/organisasi) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Struktur organisasi dan penugasan PT–Project | Siap dibangun | Perbaiki dulu kunci riwayat perpindahan ([terbuka 12](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| A. Cabang dan Unit Bisnis | Siap dibangun | Unit Bisnis memakai node BU (DOC-25 K14). Cabang = sub-project di bawah project (DOC-25 K27); label tampilan "Cabang" belum punya kolom ([terbuka 19](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| B. Inisiasi PT dari template | **Sebagian** | Bentuk template belum diputuskan ([terbuka 2](terbuka.md#1-keputusan-yang-memblokir)). Bergantung pada M2, M4, M6, M7, M11, dan M12 ([terbuka 3](terbuka.md#2-ketergantungan-antar-milestone)) |
| C. Parameter grup | Siap dibangun | Nilainya disimpan di tabel pengaturan bersama (DOC-06 §5.10, DOC-25 K93). Tabel itu sebaiknya sudah ada sejak M1 ([fondasi, terbuka 21](../fondasi/terbuka.md#2-ketergantungan-antar-milestone)). CFG-P07 pindah ke SCR-58 (K75) |

**Di luar modul ini:** project wajib di setiap baris dan seimbang per project, FR-042 (M3, [voucher](../voucher/spec.md)); jurnal antar-PT dan template jurnal (M3, voucher); laporan berjenjang per BU dan project (M10, [laporan](../laporan/spec.md)); rekening bank dan rekonsiliasi (M11, [bank](../bank/spec.md)); akun default dan tarif pajak di SCR-58, serta pengaturan operasional SCR-56 (M12, [master-data](../master-data/spec.md)); dimensi dan Cost Center (M2 dan M6, [akun-dimensi](../akun-dimensi/spec.md)); role, scope user, dan pengganti DBO (M1, [fondasi](../fondasi/spec.md)).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-040 | P0 | Sistem menyimpan hierarki manajemen Organisasi → BU → Project (→ sub-project) dengan masa berlaku (D-ORG-12, D-ORG-16): tipe node `ORG`, `BU`, `PROJECT`; aturan induk ORG → BU; BU → Project; Project → Project (sub-project); satu node satu induk pada satu tanggal. Tingkat Sub BU tidak ada; pengelompokannya dicatat di nama project ("Sub BU 2.1 - Project C1"). |
| FR-041 | P0 | Sistem menyimpan penugasan PT ke satu atau lebih project, termasuk lintas BU, dengan masa berlaku. |
| FR-049 | P0 | Inisiasi Company PT baru dari template grup saat project dimulai. |
| FR-052 | P0 | Parameter grup CFG-P01–P07 dikelola di tingkat Organisasi, termasuk pemisahan tugas yang dapat diaktifkan (SOD-08, SOD-09). Perubahan yang melonggarkan pemeriksaan, termasuk empat kebijakan PT (CFG-B07, B08, B09, B13), berlaku setelah disetujui orang kedua (DOC-25 K93). |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-27 | Organization Tree | Pohon Organisasi | Settings › Organization Tree | FD-22 |
| SCR-28 | Company–Project Assignment | Penugasan PT–Project | Settings › Company–Project Assignment | FD-22 |
| SCR-29 | Group Parameters | Parameter Grup | Settings › Group Parameters | FD-24 |
| SCR-34 | Company Setup from Template | Inisiasi PT dari Template | Settings › Company Setup from Template | FD-23 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `org.manage` | Kelola struktur organisasi (BU, Project, sub-project) dan masa berlakunya | `FIN_ADMIN` |
| `pt_assignment.manage` | Kelola penugasan PT ke project | `FIN_ADMIN` |
| `pt.initiate` | Menginisiasi Company PT baru dari template grup | `FIN_ADMIN` |
| `group_param.manage` | Kelola parameter grup CFG-P01–P06 dan CFG-P08; yang dijaga berlaku setelah disetujui `ops_settings.approve` (R-24.4) | `FIN_ADMIN` (DOC-25 K8) |
| `ops_settings.approve` | Menyetujui perubahan parameter grup yang dijaga di SCR-29 (juga dipakai SCR-02, SCR-56, dan SCR-58) | `CONTROLLER` |

Server memeriksa **permission**, bukan nama role.

DBO bukan tingkat struktur dan bukan tipe node. Hak setujunya diberikan lewat role `BU_APPROVER` ber-scope `ORG_UNIT`, satu baris per BU atau project (DOC-25 K77, D-ORG-19). Jalur persetujuannya memakai modul workflow di [voucher](../voucher/spec.md). Pemberian role dan pengganti sementaranya ada di [fondasi](../fondasi/spec.md#f-user-dan-role-scr-23).

---

## A. Struktur organisasi dan penugasan PT–Project (SCR-27, SCR-28)

_FD-22_

**Referensi:** FR-040, FR-041, BR-018, D-ORG-01, D-ORG-05, CFG-Q01, CFG-Q02, SWL-14.

**Organization Tree (SCR-27):** satu node Organisasi (akar) → Bisnis Unit → Project → (sub-project, opsional) (D-ORG-12, D-ORG-16). Tidak ada tingkat Sub BU; pengelompokan setara Sub BU dicatat di nama project, mis. "Sub BU 2.1 - Project C1". Klik node menampilkan detail dan daftar PT yang ditugaskan (untuk Project).

| Field node | Tipe | Wajib | Aturan |
|---|---|---|---|
| Tipe (`unit_type`) | ORG / BU / PROJECT | Ya | Mengikuti aturan induk R-22.7 [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| Kode | Teks ≤ 20 | Ya | Unik per tenant |
| Nama | Teks | Ya | Untuk project, boleh berprefiks kelompok dengan format `<Sub BU> - <Project>` (D-ORG-16); prefiks hanya label, bukan node |
| Induk | Lookup node | Ya kecuali ORG | Tipe induk harus sesuai R-22.7 (ACC-VAL-040) |
| Berlaku dari / sampai | Tanggal | Ya / Tidak | Perpindahan induk dicatat sebagai masa berlaku baru |
| Status | ACTIVE / INACTIVE | Ya | |

**Company–Project Assignment (SCR-28):** pilih Project → **Tambah PT** (PT yang sudah ada, atau tautan ke Inisiasi PT FD-23) → tanggal mulai → simpan. Akhiri penugasan dengan tanggal selesai.

| Aturan | Deskripsi |
|---|---|
| R-22.1 | Satu PT dapat ditugaskan ke banyak project, termasuk lintas Bisnis Unit; jumlah PT per project bebas (D-ORG-05). |
| R-22.2 | Daftar project yang boleh dipakai PT di jurnal diturunkan otomatis dari penugasan yang berlaku pada tanggal posting (filter dimensi per Company). Pelanggaran: ACC-VAL-033. [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| R-22.3 | Penugasan yang sudah dipakai transaksi tidak dapat dihapus, hanya diakhiri (`valid_to`). Posting setelah tanggal akhir ditolak. [⚠14](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-22.4 | Perpindahan Project ke BU lain atau sub-project ke project induk lain dicatat dengan tanggal efektif. Laporan memakai struktur per tanggal laporan, dengan opsi "struktur saat ini". [⚠12](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-22.5 | Node tidak dapat dinonaktifkan bila masih memiliki penugasan PT yang berlaku. [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-22.6 | Setiap perubahan struktur dan penugasan tercatat di audit trail. |
| R-22.7 | Aturan induk yang sah (D-ORG-12, D-ORG-16): BU → induk ORG; PROJECT → induk BU atau PROJECT (sub-project). Kombinasi lain ditolak (ACC-VAL-040), mis. BU di bawah Project atau Project langsung di bawah ORG. Satu node hanya punya satu induk pada satu tanggal. Sub-project tidak wajib punya PT sendiri; PT ditugaskan ke sub-project bila sudah ada (OQ-IKG-02 ditutup, **Ditetapkan (7 Des 2026, penerapan usulan)**). |
| R-22.8 | Penugasan PT berlaku di Project dan sub-project mana pun. Saldo sub-project ikut digulung (rollup) ke project induk dan ke atasnya di laporan berjenjang (FD-28) dan dashboard (FD-29). |
| R-22.9 | Satu Project hanya punya satu induk. Project yang di bagan bergaris ke dua kelompok ditempatkan langsung di BU dengan nama gabungan, mis. "Sub BU 6.1/6.2 - Project K1" (OQ-IKG-07 ditutup oleh D-ORG-16). Nama node ganda memakai akhiran pembeda (OQ-IKG-03 ditutup); kotak "Project" tingkat 5 dimuat sebagai sub-project tanpa PT (OQ-IKG-08 ditutup); penugasan tingkat 5 dibaca dari bagan (OQ-IKG-09); daftar final dimuat lewat CFG-Q01 dan CFG-Q02 sebelum migrasi. BU atau project tanpa PT diizinkan dan tampil dengan laporan kosong. |

## B. Inisiasi PT dari template (SCR-34)

_FD-23_

**Referensi:** FR-049, D-ORG-05, D-ORG-09, CFG-Q07, SWL-14.

Wizard dijalankan saat project baru membutuhkan PT yang belum ada di sistem. [⚠6](terbuka.md#3-pertentangan-antar-dokumen) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen)

| Langkah | Isi |
|---|---|
| 1. Identitas | Kode Company, nama legal, singkatan, NPWP (16 digit, standar DJP; DOC-25 A6, 16 Des 2026), status PKP dan tanggal mulainya (DOC-25 K68), mata uang dasar |
| 2. Template | Pilih template PT grup: COA grup, akun default per peran dan Cost Center default (v0.9, R-03.6), kebijakan, tipe voucher dan series, aturan approval, checklist tutup buku, pengaturan dimensi. Ringkasan akun default tampil untuk diperiksa [⚠2](terbuka.md#1-keputusan-yang-memblokir) [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| 3. Kalender | Fiscal year dan periode (default mengikuti kalender grup) |
| 4. Rekening bank | Minimal satu rekening (FD-25), boleh ditambah kemudian. Akun GL rekening pertama menjadi akun default `DEFAULT_BANK` (R-23.5) [⚠3](terbuka.md#2-ketergantungan-antar-milestone) [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| 5. Penugasan | Project pertama dan tanggal mulai (FD-22) [⚠7](terbuka.md#3-pertentangan-antar-dokumen) |
| 6. Aktivasi | Checklist R-03.1; Company langsung ACTIVE bila lengkap [⚠6](terbuka.md#3-pertentangan-antar-dokumen) |

| Aturan | Deskripsi |
|---|---|
| R-23.1 | Initial setup tenant (presisi dan pembulatan) tidak diulang untuk PT baru (AD-008). |
| R-23.2 | Konfigurasi yang disalin dapat disesuaikan setelah inisiasi; setiap penyimpangan dari template ditandai dan tercatat di audit trail. [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-23.3 | Akun lokal tambahan wajib dipetakan ke akun COA grup agar laporan lintas PT tetap bermakna (D-ORG-09). |
| R-23.4 | PT tetap aktif setelah project selesai dan dapat ditugaskan ke project lain (D-ORG-09). |
| R-23.5 | Akun default diisi otomatis dari template (`source = TEMPLATE`), sehingga PT baru dapat bertransaksi tanpa mengisi akun satu per satu. `DEFAULT_BANK` diisi dari rekening pertama; bila PT punya beberapa rekening, Finance memilih rekening utama di SCR-58. Mengubah akun default setelah inisiasi dicatat sebagai penyimpangan dari template (R-23.2). |

## C. Parameter grup (SCR-29)

_FD-24_

**Referensi:** FR-052, D-ORG-06–D-ORG-08, CFG-P01–P08.

| ID | Parameter | Nilai | Default |
|---|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` (Treasury Grup menyiapkan draft, Finance PT memposting) / `PREPARE_POST` (Treasury Grup menyiapkan dan memposting) | `PREPARE` |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Ya / Tidak | Tidak (SOD-08 aktif) |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Ya / Tidak | Tidak (SOD-09 aktif) |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Nominal Rp; opsi nilai khusus per rekening | Rp 100.000.000 (**Ditetapkan (7 Des 2026, penerapan usulan)**; dapat diubah per rekening) |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Ya / Tidak | Tidak |
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya / Tidak | Ya |
| CFG-P08 | Transaksi user ber-scope BU atau Project dibatasi ke project yang dipegangnya, termasuk bukti bayar dan PPJB unit properti (DOC-25 K26, K37) | Ya / Tidak | Tidak; nilai untuk Isykariman Ya (**Usulan**, DOC-25 K26). Penegakannya di [fondasi](../fondasi/spec.md#f-user-dan-role-scr-23), pembatasan transaksi per project |
| CFG-P07 | Tarif PPN default untuk faktur grup | Persentase + tanggal berlaku | 11% efektif, yaitu 12% × 11/12 (OQ-IKG-05 ditutup). Diisi di SCR-58 tab Tarif pajak, bukan di SCR-29 (R-34.22, DOC-25 K75) |

| Aturan | Deskripsi |
|---|---|
| R-24.1 | Parameter berlaku untuk seluruh PT dan hanya dapat diajukan perubahannya oleh pemegang `group_param.manage` pada scope Organisasi. |
| R-24.2 | Perubahan yang sudah berlaku dipakai untuk transaksi dan rekonsiliasi berikutnya; tidak mengubah data yang sudah diposting. |
| R-24.3 | Setiap perubahan tercatat di audit trail dengan nilai sebelum/sesudah dan alasan. |
| R-24.4 | **Yang melonggarkan pemeriksaan disetujui orang kedua** (DOC-25 K93, SOD-16). Berlaku untuk CFG-P01, P02, P03, P05, P06, dan P08. Finance Administrator mengajukan dengan alasan, lalu Finance Controller menyetujui atau menolak. Nilai lama berlaku sampai disetujui, dan selama satu perubahan menunggu, perubahan lain untuk parameter yang sama belum dapat diajukan. CFG-P04 langsung berlaku, karena hanya peringatan. **Contoh:** Finance Administrator mengajukan CFG-P02 = Ya pukul 09.00. Sampai Finance Controller menyetujui, pembuat jurnal rekening koran tetap tidak dapat memposting jurnalnya sendiri. |
| R-24.5 | Nilainya disimpan bersama pengaturan lain (DOC-06 §5.10), tetapi layarnya tetap SCR-29. Layar menampilkan nilai yang berlaku, perubahan yang menunggu, dan riwayatnya. |

---

## Perubahan status

| Objek | Perubahan | Pemicu | Permission |
|---|---|---|---|
| Penugasan PT–Project | ACTIVE → ENDED | Akhiri penugasan (`valid_to`) | pt_assignment.manage |
| Nilai parameter grup | PENDING_APPROVAL → ACTIVE / REJECTED | Setujui atau tolak | ops_settings.approve |
| Nilai parameter grup | ACTIVE → SUPERSEDED | Nilai baru untuk kunci yang sama menjadi ACTIVE | Sistem |

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| PT baru diinisiasi / ditugaskan ke project | FIN_ADMIN, GROUP_TREASURY, PROJECT_FINANCE project terkait | In-app |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen)

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-013 | Pengaju menyetujui perubahan parameter miliknya sendiri (SOD-16) | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| ACC-VAL-033 | Project tidak ditugaskan ke PT pada tanggal posting | "Baris {n}: {project} tidak ditugaskan ke {PT} pada {tanggal}." |
| ACC-VAL-040 | Node struktur tidak berada di bawah induk yang valid | "{tipe} {node} tidak dapat berada di bawah {tipe induk} {induk}. Induk yang diizinkan: {daftar}." Contoh: "BU BU 2 tidak dapat berada di bawah PROJECT Sub BU 2.1 - Project C1. Induk yang diizinkan: ORG." (aturan R-22.7: BU → ORG; PROJECT → BU atau PROJECT) |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-040a | FR-040, P0 | Given project baru "Sub BU 2.1 - Project C1", when dibuat di bawah BU 2, then project tampil di struktur dan dapat dipakai untuk penugasan PT. |
| AC-040b | FR-040, P0 | Given project dipindah ke BU lain per tanggal tertentu, when laporan periode sebelum tanggal itu dijalankan, then laporan memakai struktur lama. |
| AC-041a | FR-041, P0 | Given PT C1b ditugaskan ke Project C1 dan Project E2, when jurnal PT C1b dibuat, then hanya kedua project itu yang dapat dipilih. |
| AC-041b | FR-041, P0 | Given penugasan berakhir, when PT memposting ke project itu setelah tanggal akhir, then sistem menolak (ACC-VAL-033). |
| AC-049a | FR-049, P0 | Given template grup tersedia, when PT baru diinisiasi, then COA grup, kebijakan, tipe voucher, series, aturan approval, dan checklist tersalin. |
| AC-049b | FR-049, P0 | Given PT baru selesai diinisiasi, when rekening bank didaftarkan dan PT ditugaskan ke project, then PT dapat langsung memposting jurnal project tersebut. [⚠3](terbuka.md#2-ketergantungan-antar-milestone) |
| AC-052a | FR-052, P0 | Given parameter diubah, when transaksi berikutnya diproses, then nilai baru berlaku. |
| AC-052b | FR-052, P0 | Given parameter diubah, when audit trail dibuka, then nilai sebelum dan sesudah, pelaku, dan waktu tercatat. |
| AC-052c | FR-052, P0 | Given pengguna di luar scope Organisasi, when mencoba mengubah parameter, then ditolak (ACC-VAL-014). |
| AC-052d | FR-052, P0 | Given Finance Administrator mengajukan CFG-P02 = Ya dengan alasan, when Finance Controller belum menyetujui, then pembuat jurnal rekening koran tetap tidak dapat memposting jurnalnya (ACC-VAL-013), dan pengaju tidak dapat menyetujui pengajuannya sendiri (SOD-16, DOC-25 K93). |
| AC-052e | FR-052, P0 | Given batas selisih pelunasan (CFG-B13) satu PT diajukan dari kosong menjadi nilai tertentu, when belum disetujui, then setiap penghapusan selisih di PT itu tetap memerlukan persetujuan (DOC-25 K93). Layarnya SCR-02 ([fondasi](../fondasi/spec.md)). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-018 | PT hanya boleh memakai project yang ditugaskan kepadanya pada tanggal posting. |
| BR-019 | Scope ORG_UNIT memberi hak baca laporan saja. Hak transaksi tetap per Company. Pengecualian: (a) rekonsiliasi bank di scope Organisasi (BR-021); (b) DBO (`BU_APPROVER`) menyetujui, serta mengajukan Purchase Request, pengeluaran, dan diskon, untuk BU atau project yang dipegangnya (D-ORG-19, DOC-25 K77). Pengganti sementaranya memegang hak yang sama sampai tanggal berakhirnya, tetapi pengajuannya sendiri tidak disetujui otomatis (DOC-25 K87). Mekanisme sistem untuk (b): modul workflow DOC-24 (OQ-WF-01 ditutup 17 Des 2026, DOC-25 K5). |
| SOD-08 | Pembuat draft jurnal dari baris rekening koran tidak dapat memposting jurnal yang sama. Aktif bila CFG-P02 = Tidak. |
| SOD-09 | Penyiap rekonsiliasi bank tidak dapat menandatangani rekonsiliasi yang sama. Aktif bila CFG-P03 = Tidak. |
| SOD-16 | Pengaju perubahan parameter grup yang dijaga tidak dapat menyetujui perubahan itu. Blokir, ACC-VAL-013. |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Tidak (SOD-08 aktif) |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Tidak (SOD-09 aktif) |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Tidak (cukup peringatan) |
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya |
| CFG-P08 | Batasi transaksi user ber-scope BU atau Project ke project dalam scope-nya, termasuk bukti bayar dan PPJB unit properti | Tidak (Isykariman: Ya, **Usulan**) |
| CFG-P07 | Tarif PPN default untuk faktur grup | 11% efektif, yaitu 12% × 11/12. Diisi di SCR-58 tab Tarif pajak ([master-data](../master-data/spec.md)), hanya dipakai PT yang sudah PKP (DOC-25 K68, K75) |
| CFG-Q01 | Struktur BU, Project, dan sub-project | Isi template §3.8; contoh ISYKARIMAN di §5.15 |
| CFG-Q02 | Penugasan PT–Project | Isi template §3.9; dibuat saat project dimulai |
| CFG-Q07 | Template PT grup | Satu template grup; penyimpangan per PT tercatat [⚠2](terbuka.md#1-keputusan-yang-memblokir) |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-22, FD-23, FD-24 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
