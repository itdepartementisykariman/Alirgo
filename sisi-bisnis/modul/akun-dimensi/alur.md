# Akun, Cost Center, dimensi, dan penomoran (M2, M6): alur

Modul ini menyiapkan label yang dipakai setiap jurnal: akunnya apa, Cost Center siapa, dan dimensinya apa, misalnya Project. Cabang tidak menjadi dimensi tersendiri karena dicatat sebagai sub-project di struktur organisasi (DOC-25 K27). Modul ini juga mengatur format nomor voucher. Semua PT memakai satu daftar akun grup, supaya laporan antar-PT bisa dijumlahkan.

| | |
|---|---|
| Dipakai oleh | Finance Administrator. Daftar akun awal dimuat oleh tim implementasi |
| Kapan | Saat implementasi, lalu setiap ada akun, Cost Center, dimensi, atau format nomor yang baru atau berubah |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Tim implementasi<br/>Muat daftar akun grup"] --> B["Finance Administrator<br/>Buat Cost Center per PT"]
    B --> C["Finance Administrator<br/>Atur dimensi dan<br/>mana yang wajib diisi"]
    C --> D["Finance Administrator<br/>Atur format nomor voucher per PT"]
    D --> E{"Pratinjau nomor<br/>sudah benar?"}
    E -->|Belum| D
    E -->|Ya| F["Siap dipakai di jurnal"]
    F --> G["Ada kebutuhan baru:<br/>tambah, atau nonaktifkan<br/>yang lama"]
    G --> F
```

Yang sudah pernah dipakai tidak dihapus, hanya dinonaktifkan. Laporan lama tetap menampilkannya.

Kode akun pada langkah di bawah, misalnya 5120 Beban Sewa dan 1120 Bank, berasal dari data latihan. Kode yang dipakai sistem ada di daftar akun grup, [DOC-10 §2.D.1](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md). Daftar itu sudah dipakai sejak 31 Desember 2026 dan masih bisa dikoreksi sampai saldo awal dimuat, 1 April 2027 ([keputusan 1](keputusan.md#perlu-dijawab)).

## Pengelolaan COA dan Cost Center

_SOP-02_

| Item | Isi |
|---|---|
| Tujuan | Menambah, mengubah, dan menonaktifkan akun serta Cost Center tanpa merusak histori. |
| Pelaksana | Finance Administrator (`master.manage`) |
| Frekuensi/pemicu | Saat implementasi; setiap ada kebutuhan akun/Cost Center baru atau penonaktifan. |
| Prasyarat | Company sudah dibuat; perubahan sudah disetujui sesuai kebijakan internal. |
| Menu | Settings → Chart of Accounts (SCR-04); Settings → Cost Center (SCR-05) |

**A. Menambah akun**

1. Buka **Settings → Chart of Accounts**. Pohon akun tampil di kiri.
2. Pilih akun grup induk (mis. "Beban Operasional"), klik **Tambah Akun Anak**.
3. Isi **Kode akun** (mis. 5120), **Nama akun** (Beban Sewa), pilih **Posting** (bukan Grup).
4. Periksa **Root type** dan **Saldo normal** (otomatis dari induk).
5. Isi **Kewajiban Cost Center**. Akun laba rugi default REQUIRED (FDD-12).
6. Isi **Account type** bila perlu (mis. BANK untuk 1120 Bank). Untuk akun Posting selain kas dan bank, pilih **Baris arus kas** supaya uangnya muncul di baris laporan yang benar (DOC-25 K79). Lalu **Simpan**.

**B. Menonaktifkan akun**

1. Pilih akun, ubah **Status** menjadi INACTIVE atau isi **Berlaku sampai**, lalu **Simpan**.
2. Akun grup hanya dapat dinonaktifkan bila semua akun anaknya sudah nonaktif.

**C. Cost Center**

1. Buka **Settings → Cost Center**, pilih induk grup, klik **Tambah**.
2. Isi **Kode** (mis. CC-FIN), **Nama**, pilih **Grup** atau **Posting**, tanggal berlaku, lalu **Simpan**.
3. Untuk menonaktifkan, ubah **Status** menjadi INACTIVE.

| Item | Isi |
|---|---|
| Kontrol | Akun yang sudah dipakai transaksi tidak dapat diubah Grup/Posting atau root type-nya, dan tidak dapat dihapus. Menonaktifkan tidak menghapus histori: akun/Cost Center tetap tampil di laporan lama, tetapi ditolak untuk transaksi baru. Impor COA awal dilakukan oleh tim implementasi (**Perlu konfirmasi** untuk impor mandiri). |
| Hasil | COA dan Cost Center terbaru tersedia untuk voucher dan laporan. |
| Referensi | FD-04, FD-05; FR-007–FR-009; SWL-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-019 | Kode sudah dipakai di Company ini. Gunakan kode lain. |
| ACC-VAL-020 | Induk harus akun/Cost Center grup di Company yang sama dan tidak boleh membentuk siklus. Pilih induk lain. |

## Pengelolaan Accounting Dimension dan filter

_SOP-03_

| Item | Isi |
|---|---|
| Tujuan | Menambah dimensi analisis baru (seperti tag) dan mengatur kapan dimensi wajib serta nilai mana yang boleh dipakai. Dimensi **Project** sudah bawaan sistem dan selalu wajib; jangan dibuat di sini. |
| Pelaksana | Finance Administrator (`dimension.manage`) |
| Frekuensi/pemicu | Saat implementasi; saat ada kebutuhan analisis baru di luar Project dan Cost Center. Analisis per cabang dan per Unit Bisnis tidak perlu dimensi baru karena dibaca dari struktur organisasi (DOC-25 K14, K27). |
| Prasyarat | Master referensi sudah tersedia atau akan memakai Nilai Dimensi Generik. Daftar master yang boleh dirujuk **(Perlu konfirmasi)**. |
| Menu | Settings → Accounting Dimension (SCR-06); Settings → Dimension Filter (SCR-07) |

**A. Menambah dimensi**

1. Buka **Settings → Accounting Dimension**, klik **Baru**.
2. Isi **Label** (mis. Branch) dan **Fieldname** (huruf kecil dan garis bawah, mis. `branch`). Fieldname tidak dapat diubah setelah disimpan. Contoh Branch ini untuk perusahaan lain yang memakai ERP ini; di Isykariman cabang memakai sub-project (DOC-25 K27).
3. Pilih **Master referensi** atau **Nilai Dimensi Generik**.
4. Pilih **Kolom tampilan pencarian** (default kode + nama).
5. Klik **Simpan**. **Status provisioning** menjadi PENDING.
6. Tunggu notifikasi. Bila status PROVISIONED, dimensi siap dipakai. Bila FAILED, baca alasannya lalu klik **Coba lagi** atau hubungi Service Desk dengan correlation ID.

**B. Pengaturan per Company**

1. Buka tab **Pengaturan per Company**, klik **Tambah**.
2. Pilih Company (CMP-A1), centang **Aktif**, isi **Nilai default** bila perlu.
3. Tentukan **Wajib untuk akun Neraca** dan **Wajib untuk akun Laba Rugi**, isi tanggal berlaku, lalu **Simpan**.

**C. Nilai dimensi generik** (hanya untuk dimensi tanpa master sendiri, mis. Branch)

1. Buka tab **Nilai**, klik **Tambah**, isi **Kode** (BR-JKT), **Label** (Jakarta), induk dan Company bila perlu, lalu **Simpan**.

**D. Dimension Filter**

1. Buka **Settings → Dimension Filter**, klik **Baru**.
2. Pilih Company dan dimensi.
3. Pilih **Mode**: ALLOW (hanya nilai terdaftar yang boleh) atau RESTRICT (nilai terdaftar dilarang).
4. Pilih **Berlaku untuk semua akun** atau daftar akun (akun grup mencakup turunannya).
5. Centang **Wajib** bila dimensi wajib diisi untuk akun tersebut; pilih tipe voucher bila perlu.
6. Tambahkan daftar nilai, isi tanggal berlaku, lalu **Simpan**.

| Item | Isi |
|---|---|
| Kontrol | Dimensi yang sudah pernah dipakai **tidak dapat dihapus**, hanya dinonaktifkan; nilai lama tetap tampil di laporan. Perubahan aturan berlaku sesuai tanggal efektif dan tidak mengubah voucher POSTED. Jumlah dimensi aktif dibatasi maksimal 15 (CFG-F08, ditetapkan 7 Des 2026). |
| Hasil | Kolom dimensi muncul di Voucher form dan filter laporan. |
| Referensi | FD-06; FR-010–FR-013, FR-038; SWL-04, SD-05 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-024 | Fieldname tidak sesuai format, sudah dipakai, atau termasuk nama yang dicadangkan. Ganti fieldname. |
| ACC-VAL-027 | Filter bertabrakan dengan filter lain pada prioritas/periode yang sama. Ubah mode, akun, atau tanggal berlaku. |
| Status FAILED | Klik **Coba lagi**; bila tetap gagal, laporkan correlation ID ke Service Desk. |

## Pengaturan tipe voucher dan series penomoran

_SOP-04_

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap jenis voucher bernomor benar. |
| Pelaksana | Finance Administrator (`numbering.manage`) |
| Frekuensi/pemicu | Saat implementasi; saat ada tipe voucher baru atau perubahan format nomor. |
| Prasyarat | Format nomor sudah disetujui Finance. |
| Menu | Settings → Voucher Type & Numbering Series (SCR-08) |

**A. Series penomoran**

1. Buka **Settings → Voucher Type & Numbering Series**, pilih tipe voucher (mis. JOURNAL).
2. Periksa pengaturan tipe: **Entri manual** dan **Auto-post setelah approval**. **Perlu approval** hanya dibaca di sini; ubah di layar Alur Persetujuan ([Voucher](../voucher/alur.md), SOP-39).
3. Klik **Tambah Series**, isi **Prefix** (JV) dan **Pattern** (mis. `{PREFIX}/{FY}/{#####}`). Untuk PO, pakai `{SOURCE}-{SPLIT}` supaya nomornya mengikuti Purchase Request, lalu isi juga pola untuk PO tanpa Purchase Request, misalnya `L{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}` (DOC-25 K90, K98).
4. Pilih **Reset** (FISCAL_YEAR untuk jurnal umum) dan **Waktu pemberian nomor** (ON_POST, default).
5. Centang **Default**, periksa **Pratinjau nomor berikutnya** (mis. JV/2026/00001), lalu **Simpan**.

**B. Alur persetujuan.** Diatur di layar tersendiri, SCR-59. Langkahnya ada di [Voucher](../voucher/alur.md) (SOP-39).

**Contoh nomor**

| Dokumen | Contoh | Artinya |
|---|---|---|
| Jurnal umum | `JV/2027/00001` | Jurnal pertama tahun buku 2027 di PT itu |
| Purchase Request | `003/7/PR/ABC/2027` | PR ketiga cabang ABC tahun 2027, dibuat bulan Juli. Urutan tidak mulai ulang tiap bulan |
| PO dari Purchase Request | `003/7/PO/ABC/2027-1` | PO pertama dari PR di atas |
| PO tanpa Purchase Request | `L001/7/PO/ABC/2027` | Urutan sendiri, diawali huruf L |

| Item | Isi |
|---|---|
| Kontrol | Setiap tipe voucher aktif wajib punya tepat satu series default. Perubahan pattern hanya berlaku untuk nomor berikutnya; reset tidak dapat diubah di tengah periode reset yang sudah dipakai. |
| Hasil | Nomor voucher terbentuk otomatis saat posting. |
| Referensi | FD-07; FR-014, FR-039; SWL-03 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-018 | Tipe voucher belum punya series default. Tambahkan series dan centang **Default**. |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Siapa yang menyetujui voucher, dan batas nilainya (SCR-59, SOP-39) | [Voucher (M4)](../voucher/alur.md) |
| Akun default per PT, misalnya akun kas dan piutang yang terisi otomatis, serta tarif pajak | [Master data (M12)](../master-data/alur.md) |
| Rekening bank dan akunnya | [Bank (M11)](../bank/alur.md) |
| Struktur BU dan Project, penugasan PT ke Project, dan PT baru | [Organisasi (M9)](../organisasi/alur.md) |
| Format nomor Purchase Request dan Purchase Order | [Pembelian (M14)](../pembelian/alur.md) |
| Laporan per Cost Center dan dimensi | [Laporan (M5)](../laporan/alur.md) |
| Laporan arus kas yang memakai tanda baris di setiap akun | [Laporan](../laporan/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-02, SOP-03, SOP-04. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/akun-dimensi/spec.md).
