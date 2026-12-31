# Struktur organisasi dan PT baru (M9): alur

Modul ini mencatat susunan grup: Bisnis Unit (BU), project, dan sub-project, serta PT mana yang bekerja di project mana. Dari catatan ini sistem tahu project apa yang boleh dipakai sebuah PT, dan laporan bisa dijumlahkan dari project sampai seluruh grup. PT baru disiapkan dengan menyalin pengaturan grup, supaya tidak diisi dari nol.

| | |
|---|---|
| Dipakai oleh | Finance Administrator. Finance Controller grup menyetujui, dan Treasury Grup (dipegang Finance HO) mendaftarkan rekening banknya |
| Kapan | Sekali saat implementasi, lalu setiap ada project baru, PT baru, PT yang ikut project lain, project yang selesai, atau project yang pindah BU |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Project baru disetujui"] --> B["Finance Administrator<br/>Tambahkan project di bawah BU-nya"]
    B --> C{"PT yang dipakai<br/>sudah ada di sistem?"}
    C -->|Belum| D["Finance Administrator<br/>Buat PT baru dari template grup"]
    D --> E["Finance Administrator<br/>Lengkapi tahun buku<br/>dan Cost Center"]
    E --> F["Treasury Grup (Finance HO)<br/>Daftarkan rekening bank PT"]
    F --> G["Finance Administrator<br/>Tugaskan PT ke project,<br/>isi tanggal mulai"]
    C -->|Sudah| G
    G --> H["PT baru diaktifkan<br/>bila semua syarat lengkap"]
    H --> I["PT bisa mencatat transaksi<br/>untuk project itu"]
```

Satu PT boleh bekerja di beberapa project, juga di BU yang berbeda. Saat project selesai, penugasannya diakhiri dan PT tetap aktif. Urutan mendaftarkan rekening dan menugaskan PT masih akan disesuaikan tim teknis.

## Inisiasi PT dan penugasan project baru

_SOP-23_

| Item | Isi |
|---|---|
| Tujuan | Menyiapkan PT yang terlibat di project baru secara cepat dan konsisten, lalu menugaskannya ke project. |
| Pelaksana | Finance Administrator (`pt.initiate`, `pt_assignment.manage`, `org.manage`); persetujuan Finance Controller grup; rekening oleh Treasury Grup (di Isykariman dipegang Finance HO, DOC-25 K25) |
| Frekuensi/pemicu | Saat project baru disetujui, atau PT yang ada dilibatkan di project lain. Organisasi bebas memilih PT dan jumlahnya (D-ORG-05). |
| Prasyarat | Template PT grup tersedia (CFG-Q07); data legal PT dan rekening bank tersedia. |
| Menu | Settings → Organization Tree (SCR-27), Company Setup from Template (SCR-34), Company–Project Assignment (SCR-28); Cash & Bank → Bank Account (SCR-30) |

**Langkah**

1. **Project:** di **Struktur Organisasi**, tambahkan node Project langsung di bawah BU yang tepat (atau di bawah project induk bila sub-project), isi tanggal mulai. Bila project termasuk kelompok tertentu, awali namanya dengan kelompok tersebut, mis. `Sub BU 2.1 - Project C1` (D-ORG-16). Cabang sebuah project ditambahkan sebagai sub-project di bawah project itu, mis. BU Gym → Project Gym Reguler → Cabang 1 (DOC-25 K27).
2. **PT baru:** di **Inisiasi PT dari Template**, isi kode, nama legal, singkatan, NPWP, status PKP beserta tanggal mulainya, dan mata uang, lalu klik **Buat dari Template**. Sistem menyalin COA grup, kebijakan, tipe voucher dan series, aturan approval, dan checklist. Catat bila ada penyimpangan dari template.
3. Lengkapi fiscal year dan periode, Cost Center, serta akun round-off (Workbook §4.3 B2–B3).
4. **Rekening:** Finance Administrator mendaftarkan rekening PT beserta project pemakainya (SCR-30).
5. **Penugasan:** di **Penugasan PT–Project**, tambahkan PT ke project dengan tanggal mulai. Ulangi untuk setiap PT yang terlibat. Untuk PT yang sudah ada, cukup langkah 4 (bila perlu) dan 5.
6. **Aktifkan** PT (SCR-02) dan, bila ada, impor saldo awal per project (SOP-09).
7. **Project selesai:** isi tanggal selesai pada penugasan. PT tetap aktif dan dapat dipakai project lain.

| Item | Isi |
|---|---|
| Kontrol | Jurnal PT dengan project yang tidak ditugaskan pada tanggal posting ditolak (ACC-VAL-033). Filter dimensi project dan daftar project per rekening diperbarui otomatis dari penugasan. Semua perubahan struktur dan penugasan tercatat di audit trail. |
| Hasil | PT siap bertransaksi untuk project tersebut. |
| Referensi | FD-22, FD-23; FR-040, FR-041, FR-049, BR-018; CFG-Q01, CFG-Q02, CFG-Q07; D-ORG-16; SWL-14 |

## Perubahan struktur organisasi

_SOP-25_

| Item | Isi |
|---|---|
| Tujuan | Mengubah struktur BU, Project, atau sub-project (mis. project pindah BU, project dijadikan sub-project, atau nama kelompok di nama project diganti) tanpa merusak laporan historis. |
| Pelaksana | Finance Administrator (`org.manage`) atas persetujuan Finance Controller grup |
| Frekuensi/pemicu | Saat restrukturisasi organisasi disetujui manajemen. |
| Prasyarat | Keputusan manajemen tertulis dengan tanggal efektif. |
| Menu | Settings → Organization Tree (SCR-27) |

**Langkah**

1. Buka **Struktur Organisasi**, pilih node yang berubah.
2. Klik **Pindahkan** atau **Ubah**, isi induk baru dan **tanggal efektif**. Induk yang sah: BU di bawah Organisasi; Project di bawah BU atau Project lain (sub-project). Kombinasi lain ditolak (ACC-VAL-040). Perubahan kelompok project cukup dengan mengubah nama project; induknya tetap BU. Jangan mengubah posisi lama secara langsung; sistem menutup posisi lama (`valid_to`) dan membuka posisi baru (`valid_from`).
3. Untuk node yang dihentikan, isi tanggal berakhir dan status INACTIVE. Node yang sudah dipakai transaksi tidak dihapus.
4. Periksa laporan berjenjang: laporan memakai struktur **per tanggal laporan** secara default, dengan opsi "struktur saat ini" untuk perbandingan.
5. Tinjau scope ORG_UNIT pengguna yang terdampak (SOP-18).

| Item | Isi |
|---|---|
| Kontrol | Perubahan tercatat di audit trail dengan nilai sebelum/sesudah. Hierarki tidak boleh membentuk siklus (ACC-VAL-040). Data transaksi historis tidak berubah. |
| Hasil | Struktur baru berlaku sejak tanggal efektif; laporan historis tetap konsisten. |
| Referensi | FD-22 (R-22.7–R-22.9), FD-28; FR-040; D-ORG-12, D-ORG-16; `Struktur-Organisasi_DOC-13.md` §3.10; OQ-IKG-01–04, OQ-IKG-10 |

## Mengubah parameter grup

Menu: **Settings → Group Parameters** (SCR-29). Parameter grup berlaku untuk semua PT, misalnya siapa yang memposting jurnal dari rekening koran. Daftarnya ada di [aturan.md](aturan.md#nilai-yang-perlu-ditetapkan).

1. Finance Administrator memilih parameternya, mengisi nilai baru dan alasannya, lalu mengajukan.
2. Finance Controller menyetujui atau menolak. Selama menunggu, nilai lama tetap berlaku, dan parameter yang sama belum bisa diajukan lagi.
3. Setelah disetujui, nilai baru dipakai untuk transaksi berikutnya. Transaksi lama tidak berubah.

Batas peringatan saldo project (CFG-P04) langsung berlaku tanpa persetujuan, karena hanya memunculkan peringatan. Contoh yang perlu disetujui: Finance Administrator mengajukan agar pembuat jurnal rekening koran boleh memposting jurnalnya sendiri. Sampai Finance Controller menyetujui, hal itu tetap ditolak (DOC-25 K93).

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Isi profil PT, tahun buku, akses user, dan pengganti DBO | [Fondasi](../fondasi/alur.md) (M1) |
| Daftar akun, Cost Center, dan penanda transaksi lainnya | [Akun dan dimensi](../akun-dimensi/alur.md) (M2, M6) |
| Jurnal antar-PT dan alokasi biaya bersama ke project | [Voucher](../voucher/alur.md) (M3) |
| Laporan per project, BU, dan grup | [Laporan](../laporan/alur.md) (M10) |
| Rekening bank dan rekonsiliasinya | [Bank](../bank/alur.md) (M11) |
| Akun default tiap PT, tarif pajak, dan pengaturan operasional | [Master data](../master-data/alur.md) (M12) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-23, SOP-25; [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) FD-24. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/organisasi/spec.md).
