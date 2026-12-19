# Fondasi (M1): akses, setup awal, Company, dan periode

| | |
|---|---|
| Status | **Sebagian.** Lihat tabel kesiapan di bawah |
| Milestone | M1. Butuh M0 (middleware tenant, audit writer, library pembulatan) |
| Cakupan | FD-01, FD-02, FD-03, FD-19 |
| Kebutuhan | FR-001–FR-004, FR-006, FR-024, FR-037 |
| Selesai bila | Setup terkunci setelah posting (simulasi), dan periode bulanan terbentuk otomatis |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan M1](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/fondasi) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Login dan konteks tenant | **Ditahan** | Menunggu keputusan IAM ([terbuka 2–4](terbuka.md#1-keputusan-yang-memblokir)). Isolasi tenant sudah ditetapkan ([ADR-001](../../keputusan/ADR-001_Isolasi-Tenant.md)) |
| B. Company switcher | Siap dibangun | |
| C. Setup Wizard | Siap dibangun | |
| D. Company: simpan sebagai DRAFT | Siap dibangun | |
| D. Company: aktivasi | **Sebagian** | Bergantung pada M2, M9, dan M12 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| E. Fiscal year dan periode | Siap dibangun | Bulanan saja |
| F. User dan role | Siap dibangun | Cara membuat user baru ditahan ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)) |

**Di luar modul ini:** COA, Cost Center, tipe voucher dan series ([akun-dimensi](../akun-dimensi/spec.md)); tutup dan buka kembali periode ([tutup-buku](../tutup-buku/spec.md)); struktur BU/Project dan PT dari template ([organisasi](../organisasi/spec.md)); audit trail, akses dukungan platform, dan bahasa antarmuka lengkap ([platform](../platform/spec.md)).

## Layar dan hak akses

| Layar | Menu | Permission | Pemegang default |
|---|---|---|---|
| SCR-01 Setup Wizard | Settings › Setup Wizard | `setup.manage` | `FIN_ADMIN` |
| Tombol Naikkan Presisi di SCR-01 | | `setup.change_precision` | `FIN_ADMIN` |
| SCR-02 Company | Settings › Company | `company.manage` | `FIN_ADMIN` |
| SCR-03 Fiscal Year & Periods | Settings › Fiscal Year & Periods | `company.manage` | `FIN_ADMIN` |
| SCR-23 Users & Roles | Administration › Users & Roles | `user.manage` | `TENANT_ADMIN` |

Server memeriksa **permission**, bukan nama role. Menu yang disembunyikan bukan kontrol keamanan.

---

## A. Login dan konteks tenant ⚠

| Kode | Aturan |
|---|---|
| R-01.1 | Tenant ditentukan dari identitas login di IAM. Pengguna tidak memilih tenant, dan tenant tidak pernah dibaca dari parameter klien. |
| R-01.4 | Bila hak user dicabut saat sesi berjalan, aksi berikutnya ditolak berdasarkan hak terbaru. |

Request atau job tanpa konteks tenant yang sah ditolak (DR-001). Rute dan status tenant diambil dari `erp_master`, lalu koneksi dibuka ke database tenant dengan kredensial khusus tenant itu (ADR-001; DOC-06 MT-04, MT-05).

## B. Company switcher

| Kode | Aturan |
|---|---|
| R-01.2 | Setelah login, sistem memuat Company dalam scope user. Bila hanya satu, langsung aktif. Bila lebih, Company yang terakhir dipakai menjadi default. |
| R-01.3 | Semua layar dan API memakai Company aktif sebagai filter wajib. ID objek milik Company atau tenant lain menghasilkan "tidak ditemukan", supaya keberadaan objek tidak bocor. |
| R-01.5 | Company INACTIVE tetap dapat dibuka untuk laporan oleh pemegang `report.view`, tetapi tidak menerima transaksi baru. |
| FDD-10 | Satu Company aktif per sesi kerja untuk transaksi. Pergantian Company mereset filter layar aktif. |

## C. Setup Wizard (SCR-01)

Dijalankan sekali per tenant, berlaku untuk semua Company di tenant itu.

| Langkah | Field | Isi | Default | Parameter |
|---|---|---|---|---|
| 1. Presisi | Presisi nominal | 0–6 | 2 | CFG-A01 |
| | Presisi kurs | 0–9 | 9 | CFG-A02 |
| 2. Pembulatan | Metode pembulatan | `HALF_UP`, `HALF_EVEN` | `HALF_UP` | CFG-A03 |
| | Toleransi keseimbangan | ≥ 0 | 0 | CFG-A04 |
| 3. Round-off | Batas round-off otomatis | ≥ 0 | 1 unit terkecil × jumlah baris | CFG-A05 |
| | Origin yang boleh round-off otomatis | `INTEGRATION`, `SYSTEM`, `IMPORT`, `MANUAL` | `INTEGRATION`, `SYSTEM` | CFG-A06 |
| 4. Ringkasan | Peringatan penguncian dan tombol **Selesaikan Setup** | | | |

Semua field wajib. Langkah 2 menampilkan contoh: 10,005 menjadi 10,01 (`HALF_UP`) atau 10,00 (`HALF_EVEN`) pada presisi 2.

| Kode | Aturan |
|---|---|
| R-02.1 | Wizard dapat disimpan sebagai draft dan dilanjutkan. Status `DRAFT` menjadi `COMPLETED` saat **Selesaikan Setup**. |
| R-02.2 | Selama belum `COMPLETED`, semua posting ditolak (ACC-VAL-017). Master data boleh disiapkan. |
| R-02.3 | Setelah posting pertama, parameter terkunci. Metode pembulatan menjadi read-only. Presisi hanya dapat **dinaikkan** lewat **Naikkan Presisi** dengan alasan wajib. Penurunan ditolak (ACC-VAL-025). |
| R-02.4 | Perubahan presisi hanya berlaku untuk transaksi baru. Nilai lama tidak dihitung ulang. |
| R-02.5 | Setiap penyimpanan dan perubahan tercatat di audit dengan nilai sebelum dan sesudah. |

```mermaid
stateDiagram-v2
    [*] --> DRAFT: tenant dibuat
    DRAFT --> COMPLETED: Selesaikan Setup
    COMPLETED --> Terkunci: posting voucher pertama
    Terkunci --> Terkunci: hanya menaikkan presisi
```

"Terkunci" bukan nilai status. Di database: `setup_status = COMPLETED` dan `is_locked = true`.

## D. Company (SCR-02)

| Field | Isi | Wajib | Aturan |
|---|---|---|---|
| Kode Company | Teks ≤ 20 | Ya | Unik per tenant. Tidak dapat diubah setelah ada transaksi |
| Nama legal | Teks | Ya | |
| Singkatan | Teks ≤ 10 | Ya | Dipakai token `{COMPANY}` pada nomor voucher |
| Mata uang dasar | ISO 4217 | Ya | Default IDR. Tidak dapat diubah setelah ada transaksi |
| Akun round-off | Lookup akun | Sebelum aktif | Akun posting aktif milik Company |
| Cost Center round-off [⚠7](terbuka.md#3-pertentangan-antar-dokumen) | Lookup Cost Center | Bila akun round-off mewajibkan | |
| Cost Center default | Lookup Cost Center | Sebelum aktif | Cost Center posting milik Company |
| Akun default per peran | Read-only | Peran wajib: sebelum aktif | Diubah di SCR-58, bukan di sini |
| Status | `DRAFT`, `ACTIVE`, `INACTIVE` | Ya | Company baru berstatus `DRAFT` |

**Kebijakan** (berlaku sejak tanggal efektif, riwayatnya disimpan):

| Field | Pilihan | Default | Parameter |
|---|---|---|---|
| Self-approval diizinkan | Ya / Tidak | Tidak | CFG-B06 |
| Approval default untuk tipe voucher baru | Ya / Tidak | Ya | CFG-B07 |
| Backdating dalam periode OPEN [⚠11](terbuka.md#4-yang-belum-ada-di-dokumen) | Izinkan / Izinkan dengan peringatan / Tolak lebih dari N hari | Izinkan dengan peringatan | CFG-B08 |
| Tutup periode berurutan | Ya / Tidak | Ya | CFG-B09 |

| Kode | Aturan |
|---|---|
| R-03.1 | Company hanya dapat diaktifkan bila semua butir checklist di bawah terpenuhi. Tombol **Aktifkan** menampilkan butir yang belum terpenuhi. |
| R-03.5 | PT dalam grup dibuat lewat **Inisiasi PT dari Template** (FD-23, M9). Pembuatan manual di layar ini tetap tersedia untuk kasus khusus dan tercatat sebagai penyimpangan dari template. |
| R-03.6 | Akun default disimpan per peran dan diisi otomatis dari template COA. Akun yang ditunjuk harus akun posting aktif milik Company yang sama dan sesuai syarat perannya (ACC-VAL-043). Daftar peran: [DOC-06 §5.2.1](../../acuan/erd/Model-Data-Accounting_DOC-06.md). |

**Checklist aktivasi (R-03.1):**

| Butir | Bila belum | Datang dari |
|---|---|---|
| Setup awal `COMPLETED` | ACC-VAL-017 | M1 |
| Minimal satu fiscal year dengan periode | Belum ada kode pesan [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) | M1 |
| Akun round-off terisi | ACC-VAL-017 | M2 |
| Setiap tipe voucher aktif punya series default | ACC-VAL-018 | M2 |
| Cost Center default terisi | Belum ada kode pesan [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) | M2 |
| Semua peran akun default yang wajib terisi | ACC-VAL-042 | M9 atau M12 [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |

## E. Fiscal year dan periode (SCR-03)

| Kode | Aturan |
|---|---|
| R-03.2 | Isi kode, tanggal mulai, dan tanggal akhir. Fiscal year dalam satu Company tidak boleh tumpang tindih (ACC-VAL-002). |
| R-03.3 | **Buat Periode** membuat periode bulanan untuk seluruh rentang fiscal year. Periode baru berstatus `OPEN`. Pola lain sudah disetujui, tetapi layarnya belum dirancang, jadi tidak dibangun di M1 [⚠10](terbuka.md#3-pertentangan-antar-dokumen). |
| R-03.4 | Rentang periode tidak dapat diubah bila sudah ada voucher di dalamnya. |

| Parameter | Default |
|---|---|
| CFG-C01 Awal fiscal year | 1 Januari |
| CFG-C02 Kode fiscal year | `YYYY`, mis. `2026`. Bila melintasi tahun: `YYYY-YYYY` |
| CFG-C04 Fiscal year saat go-live | Tahun berjalan dan tahun berikutnya |
| CFG-C05 Periode sebelum go-live | `CLOSED`, kecuali periode saldo awal |

Validasi tanggal posting terhadap periode (FR-024) dipakai semua modul, jadi buat sebagai fungsi bersama di M1. Penolakannya memakai ACC-VAL-002 dan ACC-VAL-003.

## F. User dan role (SCR-23)

| Kode | Aturan |
|---|---|
| R-19.1 | Identitas user berasal dari IAM. Layar ini mengatur role, scope, masa berlaku, dan status. Scope: `TENANT`, `COMPANY`, atau `ORG_UNIT`. |
| R-19.2 | Kombinasi yang melanggar SOD-05 ditolak. Kombinasi yang perlu diawasi (SOD-07) menampilkan peringatan. |
| R-19.3 | Setiap perubahan tercatat dengan nilai sebelum dan sesudah. |
| R-19.4 | Laporan **Hak akses per user** dapat diekspor untuk review akses berkala. |
| R-19.5 | Tab **Tenant settings** (hanya `TENANT_ADMIN`) mengatur bahasa default tenant. Berlaku untuk user yang belum memilih bahasa sendiri. |
| R-19.6 | Hak transaksi diberikan per Company. Bila CFG-P08 = Ya, user yang punya penugasan ber-scope BU atau Project hanya dapat membuat, mengubah, dan melihat dokumen transaksi yang setiap barisnya ber-project di dalam scope tersebut beserta turunannya. Baris di luar scope ditolak (ACC-VAL-044). User tanpa scope BU atau Project tetap bertransaksi untuk semua project PT-nya (DOC-25 K26, **Usulan**). [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |

| Kode | Pemisahan tugas | Penegakan |
|---|---|---|
| SOD-04 | `TENANT_ADMIN` tidak otomatis punya permission keuangan | Matriks default |
| SOD-05 | Service account tidak boleh diberi `voucher.approve`, `period.close`, `period.reopen`, atau `*.manage` | Blokir saat penugasan |
| SOD-07 | `voucher.create` + `voucher.approve` pada satu user hanya boleh bila SOD-01 aktif | Peringatan dan laporan |

Satu user boleh punya beberapa role dan beberapa scope, satu baris penugasan per scope. Daftar role dan permission lengkap: [DOC-09 §3](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md). Kombinasi lain yang memunculkan peringatan: CFG-J04 di [DOC-10 §2.J](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md).

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan.

| Kode | Kapan muncul di modul ini |
|---|---|
| ACC-VAL-001 | Company tidak valid atau di luar akses |
| ACC-VAL-002 [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) | Fiscal year tumpang tindih, atau tanggal di luar fiscal year |
| ACC-VAL-003 | Tanggal jatuh di periode `CLOSED` |
| ACC-VAL-014 | Tidak punya permission |
| ACC-VAL-017 | Setup belum selesai, atau akun round-off kosong |
| ACC-VAL-018 | Tipe voucher belum punya series default |
| ACC-VAL-019 [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) | Kode sudah dipakai |
| ACC-VAL-022 | Alasan kosong saat menaikkan presisi |
| ACC-VAL-025 | Menurunkan presisi atau mengubah metode setelah terkunci |
| ACC-VAL-032 | Company belum aktif untuk transaksi |
| ACC-VAL-041 | Bahasa default tenant tidak aktif |
| ACC-VAL-042 | Peran akun default wajib masih kosong |
| ACC-VAL-043 | Akun tidak memenuhi syarat peran |
| ACC-VAL-044 | Project baris di luar scope transaksi user (R-19.6) |

## Kriteria uji

### Dari user story

| Kode | Given / When / Then | Bisa diuji penuh di |
|---|---|---|
| AC-001a | Given pengguna tenant A dan voucher milik tenant B, when pengguna meminta voucher melalui UI/API, then sistem menolak tanpa mengembalikan isi voucher. | M3 (di M1 pakai data Company) |
| AC-001b | Given operasi pencarian, ekspor, atau background job tenant A, when data diproses, then hasil hanya berisi data tenant A. | M1 |
| AC-002a | Given Company berada pada tenant aktif, when voucher disimpan, then voucher terkait tepat satu Company tersebut. | M3 |
| AC-002b | Given Company berada di tenant lain, when dipilih pada voucher, then validasi gagal dan tidak ada transaksi tersimpan. | M3 |
| AC-003a | Given pengguna hanya memiliki Company A, when meminta data Company B melalui UI/API, then akses ditolak. | M1 |
| AC-003b | Given pengguna tidak memiliki izin posting, when menjalankan posting, then sistem menolak dan tidak membuat GL entry. | M3 |
| AC-004a | Given role/scope/status pengguna berubah, when perubahan disimpan, then audit mencatat actor, waktu, nilai sebelum/sesudah, dan scope. | M1 |
| AC-004b | Given pengguna tidak berwenang mengakses audit, when meminta event audit, then akses ditolak. | M1 |
| AC-006a | Given tanggal transaksi dalam fiscal year aktif dan periode terbuka, when voucher divalidasi, then validasi tanggal berhasil. | M1 (fungsi bersama) |
| AC-006b | Given tanggal tidak termasuk fiscal year yang dikonfigurasi, when voucher diajukan, then sistem menolak dengan tanggal/periode yang perlu diperbaiki. | M1 (fungsi bersama) |
| AC-024a | Given periode terbuka dan tanggal valid, when voucher diposting, then tanggal posting diterima. | M3 |
| AC-024b | Given periode tertutup, when voucher bertanggal pada periode tersebut diajukan, then sistem menolak sampai prosedur reopen yang berwenang dilakukan. | M7 |
| AC-037a [⚠7](terbuka.md#3-pertentangan-antar-dokumen) | Given initial setup belum berstatus selesai atau Company belum memiliki akun dan Cost Center round-off, when voucher pertama diposting, then posting ditolak dengan pesan yang menunjukkan pengaturan yang belum lengkap. | M3 |
| AC-037b | Given presisi 2 dan metode `HALF_UP`, when baris bernilai 10,005 disimpan, then nilai tersimpan adalah 10,01; dengan `HALF_EVEN`, nilai tersimpan adalah 10,00. | M3 |
| AC-037d | Given parameter telah terkunci karena sudah ada posting, when administrator menurunkan presisi atau mengubah metode pembulatan, then perubahan ditolak; when administrator berwenang menaikkan presisi dengan alasan, then perubahan berlaku untuk transaksi baru saja dan tercatat di audit trail. | M1 (posting disimulasikan) |
| AC-060a | Given pengguna baru tanpa pilihan bahasa dan default tenant `id-ID` (CFG-A07), when login pertama, then antarmuka tampil dalam bahasa Indonesia. | M1 |

AC-037c (baris round-off otomatis) milik modul voucher, M3. AC-X01 (minimal dua tenant) dan AC-X02 (audit) berlaku untuk semua uji di atas.

### Turunan dari aturan (usulan)

Aturan berikut belum punya AC di DOC-03. Uji ini diturunkan langsung dari aturannya dan **belum direview**.

| Aturan | Given / When / Then |
|---|---|
| R-01.4 | Given user sedang login, when role-nya dicabut, then aksi berikutnya ditolak ACC-VAL-014 tanpa menunggu login ulang. |
| R-01.3 | Given ID milik Company lain, when diminta lewat API, then respons sama dengan ID yang tidak pernah ada. |
| R-02.1 | Given wizard disimpan di langkah 2, when dibuka lagi, then nilai langkah 1–2 masih ada dan status `DRAFT`. |
| R-02.3 | Given parameter terkunci dan alasan kosong, when presisi dinaikkan, then ditolak ACC-VAL-022. |
| R-03.1 | Given Company `DRAFT` tanpa akun round-off dan tanpa series default, when **Aktifkan** diklik, then status tetap `DRAFT` dan kedua kekurangan tampil sekaligus. |
| R-03.2 | Given fiscal year 1 Jan–31 Des 2026, when dibuat fiscal year yang mulai 1 Des 2026 di Company yang sama, then ditolak. Di Company lain, diterima. |
| R-03.3 | Given fiscal year 1 Jan–31 Des 2026, when **Buat Periode** diklik, then terbentuk 12 periode `OPEN` tanpa celah tanggal. When diklik lagi, then tidak ada periode ganda. |
| R-19.2 | Given service account, when diberi role dengan `voucher.approve`, then penugasan ditolak. |

## Sumber

| Isi | Dokumen |
|---|---|
| Aturan R-01, R-02, R-03, R-19 | [DOC-09 FSD](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role dan SoD §3; pesan §6 |
| Kebutuhan FR | [DOC-02 SRS](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6 |
| Acceptance criteria | [DOC-03 User Stories](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Default parameter | [DOC-10 Configuration Workbook](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.A–2.C, §2.J |
| Langkah pengguna | [DOC-11 SOP](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-01, SOP-18 |
| Diagram | [DOC-07](../../arsitektur/Diagram-Sistem-Lengkap_DOC-07.md) SWL-03, SD-01 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html), pilih SCR-01, 02, 03, 23 |
