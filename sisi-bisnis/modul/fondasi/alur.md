# Fondasi (M1): alur

Sebelum transaksi pertama bisa dicatat, sistem perlu tahu empat hal: cara membulatkan angka, PT mana saja yang dibukukan, tahun buku dan periodenya, dan siapa boleh melakukan apa. Modul ini mengurus keempatnya.

| | |
|---|---|
| Dipakai oleh | Finance Administrator dan Tenant Administrator |
| Kapan | Sekali saat implementasi, setiap ada PT baru, setiap tahun buku baru, dan setiap ada perubahan akses karyawan |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur persiapan

```mermaid
flowchart TD
    A["Tenant Administrator<br/>Beri akses ke user"] --> B["Finance Administrator<br/>Tetapkan cara pembulatan"]
    B --> C["Finance Administrator<br/>Buat data PT, status masih draft"]
    C --> D["Finance Administrator<br/>Buat tahun buku dan periode"]
    D --> E["Finance Administrator<br/>Siapkan akun, Cost Center,<br/>dan nomor voucher (modul lain)"]
    E --> F{"Semua syarat<br/>lengkap?"}
    F -->|Belum| G["Lengkapi yang disebut sistem"]
    G --> F
    F -->|Ya| H["PT aktif,<br/>siap menerima transaksi"]
```

Pembulatan ditetapkan sekali dan berlaku untuk semua PT dalam grup. Langkah berikutnya diulang untuk setiap PT.

## 1. Menetapkan cara pembulatan

Menu: **Settings → Setup Wizard**

1. Isi jumlah angka di belakang koma untuk nominal dan kurs.
2. Pilih metode pembulatan. Layar menampilkan contohnya.
3. Isi batas selisih pembulatan yang boleh dibukukan otomatis.
4. Periksa ringkasan, lalu klik **Selesaikan Setup**.

Setup bisa disimpan dulu dan dilanjutkan nanti. Setelah ada transaksi pertama yang diposting, pilihan ini terkunci.

## 2. Mendaftarkan PT

Menu: **Settings → Company**

1. Klik **Baru**. Isi kode, nama legal, singkatan, dan mata uang. Isi juga apakah PT sudah berstatus PKP dan sejak kapan. Pajak keluaran (PPN) hanya dicatat bila PT sudah PKP pada tanggal transaksi (DOC-25 K68).
2. Isi akun dan Cost Center untuk selisih pembulatan.
3. Periksa kebijakan PT: persetujuan untuk jenis voucher baru, tanggal mundur, urutan tutup buku, dan batas selisih pelunasan (boleh kosong). Nilainya mengikuti grup. Bila perlu berbeda, isi alasannya lalu klik **Ajukan**. Nilai baru berlaku setelah disetujui Finance Controller (DOC-25 K93).
4. Klik **Simpan**. PT berstatus draft dan belum bisa dipakai transaksi.
5. Setelah tahun buku, akun, dan nomor voucher siap, klik **Aktifkan**. Bila ada yang kurang, sistem menampilkan daftarnya.

Menyetujui voucher sendiri selalu dilarang, jadi tidak ada pilihannya di layar ini (DOC-25 K73).

## 3. Membuka tahun buku

Menu: **Settings → Fiscal Year & Periods**

1. Pilih PT, klik **Baru**, lalu isi kode serta tanggal mulai dan akhir. Contoh: 2026, 1 Januari sampai 31 Desember 2026.
2. Klik **Buat Periode**. Sistem membuat 12 periode bulanan yang langsung terbuka.

## 4. Mengatur akses user

Menu: **Administration → Users & Roles**

| Kejadian | Yang dilakukan |
|---|---|
| Karyawan masuk atau pindah | Atasan menyetujui permintaan akses. Tenant Administrator menambah role dan memilih PT-nya. Sistem hanya menampilkan pilihan yang diizinkan untuk role itu; role DBO, misalnya, hanya bisa untuk BU atau project (DOC-25 K77). Untuk staf Finance yang hanya memegang BU atau project tertentu, pilih juga BU atau project-nya; transaksinya dibatasi ke project itu (CFG-P08, DOC-25 K26, rincian **Usulan**) |
| Akses sementara | Isi tanggal berlaku sampai |
| DBO berhalangan | Ikuti [Pengganti DBO](#pengganti-dbo) |
| Login pertama role keuangan dan admin | Daftarkan aplikasi autentikator di HP, lalu simpan kode cadangannya (DOC-25 K84) |
| HP hilang | Satu admin mengajukan reset setelah memastikan identitas pengguna, dan orang lain menyetujuinya. Semua sesi pengguna itu dihentikan, lalu ia mendaftarkan HP barunya |
| Karyawan keluar | Nonaktifkan role-nya. Akses hilang pada aksi berikutnya, tanpa menunggu user keluar dari sistem |
| Review per kuartal | Ekspor laporan **Hak akses per user**, minta pemilik proses mengonfirmasi, cabut yang tidak perlu, simpan buktinya |

### Pengganti DBO

Dipakai saat DBO cuti atau sakit (DOC-25 K87).

1. DBO menentukan penggantinya sebelum cuti, satu orang per lokasi. Dahulukan DBO lokasi lain, lalu DBO Muda, dan terakhir Supervisor. Sebaiknya bukan Finance proyek atau admin lokasi itu.
2. Tenant Administrator memberi role **DBO** untuk project itu, mengisi **Menggantikan**, lalu mengisi tanggal mulai dan berakhir. Tanpa tanggal berakhir, sistem menolak.
3. Jangan mencabut hak DBO tetap. Ia masih bisa memutuskan dari jauh, dan pengajuan milik penggantinya menunggu dia.
4. Bila DBO tetap tidak bisa dihubungi, beri hak sementara ke DBO lain untuk memutuskan pengajuan milik pengganti.
5. Persetujuan proyek, RAB, dan harga terendah sebaiknya menunggu bila DBO kembali dalam 5 hari kerja. Sistem tidak menahannya.

Bila penggantinya Supervisor, biaya non-PO yang sudah ia setujui sebagai Supervisor tidak bisa ia setujui lagi sebagai pengganti. Biaya itu menunggu DBO tetap.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Daftar akun (COA), Cost Center, nomor voucher | [akun-dimensi](../akun-dimensi/alur.md) |
| Tutup buku dan buka kembali periode | [tutup-buku](../tutup-buku/alur.md) |
| Struktur BU dan Project, PT baru dari template | [organisasi](../organisasi/alur.md) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-01 dan SOP-18, berisi langkah lengkap beserta arti pesan kesalahan. Rancangan layarnya ada di [spesifikasi teknis M1](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/fondasi/spec.md).
