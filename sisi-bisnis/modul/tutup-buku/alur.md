# Saldo awal dan tutup buku (M7): alur

Modul ini mengurus awal dan akhir pembukuan. Di awal, saldo dari sistem lama dimasukkan satu kali untuk setiap PT. Setelah itu, setiap bulan Controller memeriksa daftar syarat lalu menutup bukunya, sehingga angka yang sudah dilaporkan tidak berubah lagi.

| | |
|---|---|
| Dipakai oleh | Finance Administrator (mengunggah saldo awal) dan Controller (menyetujui saldo awal, menutup dan membuka periode). Accountant, Approver, dan Treasury Grup menyelesaikan pekerjaan yang diperiksa checklist |
| Kapan | Saldo awal: satu kali per PT saat mulai memakai sistem. Tutup buku: setiap bulan, dengan target hari kerja ke-5 setelah bulan berakhir |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Finance Administrator<br/>Unggah saldo awal, periksa pratinjau"] --> B["Controller<br/>Setujui saldo awal"]
    B --> C["Transaksi dicatat<br/>selama periode terbuka"]
    C --> D["Akhir bulan: Accountant, Approver,<br/>dan Treasury Grup menyelesaikan<br/>transaksi dan rekonsiliasi bank"]
    D --> E["Controller<br/>Jalankan checklist"]
    E --> F{"Semua syarat wajib<br/>terpenuhi?"}
    F -->|Belum| D
    F -->|Ya| G["Controller<br/>Tutup periode"]
    G --> H{"Ada koreksi yang harus<br/>masuk ke bulan itu?"}
    H -->|Tidak| I["Angka bulan itu tetap"]
    H -->|Ya| J["Controller<br/>Buka kembali dengan alasan"]
    J --> D
```

Saldo awal persediaan tidak ikut file saldo awal. Nilainya masuk lewat hitung fisik pembukaan di modul stok.

## Impor saldo awal

_SOP-09_

| Item | Isi |
|---|---|
| Tujuan | Memasukkan saldo pembukaan akun saat go-live secara terkontrol. |
| Pelaksana | Finance Administrator (`opening_balance.import`); persetujuan oleh Controller (`opening_balance.approve`) |
| Frekuensi/pemicu | Saat go-live atau migrasi Company baru. |
| Prasyarat | COA, Cost Center, dan dimensi lengkap; periode tanggal saldo awal OPEN; saldo dari sistem lama sudah direkonsiliasi dan disetujui. |
| Menu | Accounting → Opening Balance Import (SCR-14) |

**Format file (CSV/XLSX):**

| Kolom | Wajib | Contoh |
|---|---|---|
| account_code | Ya | 1120 |
| cost_center_code | Sesuai akun | CC-FIN |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | branch_code = BR-JKT, project_code = PRJ-001 |
| debit | Salah satu | 250000000 |
| credit | Salah satu | |
| description | Tidak | Saldo awal bank |

**Langkah**

1. Finance Administrator: buka **Accounting → Opening Balance Import**, klik **Baru**.
2. Isi **Tanggal saldo awal** (disarankan tanggal terakhir sebelum go-live) dan unggah file.
3. Klik **Preview**. Periksa ringkasan total debit/kredit, jumlah baris valid/invalid, dan error per baris.
4. Bila ada error, perbaiki file lalu unggah ulang. Batch tidak dapat diajukan selama ada satu baris invalid atau total tidak seimbang.
5. Klik **Ajukan**.
6. Controller: buka impor yang diajukan, periksa ringkasan dan file, lalu klik **Approve** atau **Reject** (dengan alasan).
7. Setelah approve, sistem membuat dan memposting voucher OPENING. Catat nomor vouchernya.

| Item | Isi |
|---|---|
| Kontrol | Pengaju tidak boleh menyetujui impornya sendiri (SOD-03). Tidak ada posting sebagian. Bila saldo dari beberapa sumber perlu diseimbangkan, gunakan akun ekuitas sementara **3900 Saldo awal sementara**, yang wajib bernilai nol setelah cut-over selesai (CFG-M02, ditetapkan 7 Des 2026). Bila modul operasional dipakai, file **tidak boleh** memuat akun 1150 Persediaan; saldo persediaan masuk lewat Stock Reconciliation Opening (SOP-32) yang menutup selisih di 3900 (BR-OPS-028). Impor kedua untuk Company yang sama boleh dilakukan dengan alasan. |
| Hasil | Voucher OPENING POSTED; Trial Balance pembukaan tersedia. |
| Referensi | FD-13; FR-026, FR-027; SWL-07 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-004 / 005 | Kode akun di file adalah akun grup atau nonaktif. Perbaiki kode. |
| ACC-VAL-006 | Total file tidak seimbang. Periksa kembali atau gunakan akun Saldo Awal Sementara. |
| ACC-VAL-011 | Kode dimensi tidak ditemukan atau nonaktif. Periksa master dimensi. |
| ACC-VAL-003 | Tanggal saldo awal berada di periode tertutup. Ganti tanggal. |
| ACC-VAL-013 | Approve harus dilakukan pengguna lain. |

## Tutup buku bulanan

_SOP-10_

| Item | Isi |
|---|---|
| Tujuan | Menutup periode setelah semua transaksi selesai dan terekonsiliasi, sehingga angka periode tidak berubah lagi. |
| Pelaksana | Controller (`period.close`), mis. ua.ctrl |
| Frekuensi/pemicu | Bulanan, sesuai kalender SOP-17. |
| Prasyarat | Periode sebelumnya sudah CLOSED (bila kebijakan tutup berurutan aktif, FDD-11); kegiatan H+1 s.d. H+3 di SOP-17 selesai. |
| Menu | Accounting → Period Closing (SCR-15) |

**Langkah**

1. Buka **Accounting → Period Closing**, pilih periode (mis. November 2026).
2. Klik **Jalankan Checklist**. Sistem menilai item otomatis.
3. Tinjau hasil setiap item:

| Kode | Item | Jenis | Blocking | Bila FAIL |
|---|---|---|---|---|
| CL-01 | Tidak ada voucher DRAFT/SUBMITTED/APPROVED di periode | Otomatis | Ya | Minta Accountant posting/batalkan; minta Approver menyelesaikan antrean |
| CL-02 | Tidak ada pesan integrasi RECEIVED/PENDING_APPROVAL/TECHNICAL_FAILURE | Otomatis | Ya | Selesaikan lewat SOP-14 |
| CL-03 | Trial Balance seimbang | Otomatis | Ya | Laporkan ke Service Desk segera |
| CL-04 | Rekonsiliasi integrasi tanpa item MISSING | Otomatis | Ya | Jalankan SOP-15 dan tindak lanjuti |
| CL-05 | Akun Saldo Awal Sementara bernilai nol (periode go-live) | Otomatis | Tidak | Buat jurnal pembersihan |
| CL-06 | Jurnal penyesuaian/akrual sudah direview | Manual | Ya | Review dan beri catatan |
| CL-07 | Rekonsiliasi semua rekening bank PT sudah ditandatangani di sistem (FD-27) | Otomatis | Ya | Minta Treasury Grup menyelesaikan rekonsiliasi (SOP-21) |
| CL-08 | Tidak ada saldo project negatif di rekening bersama tanpa penjelasan | Otomatis | Tidak | Isi penjelasan; koordinasikan pemindahan dana dengan Treasury Grup (SOP-22) |
| CL-09 | Tidak ada dokumen penjualan, pembelian, atau stok yang belum selesai | Otomatis | Tidak, peringatan | Submit atau batalkan dokumennya |
| CL-10 | Tidak ada hitung ulang nilai stok yang gagal | Otomatis | Tidak, peringatan | Perbaiki penyebabnya, jalankan ulang (SOP-31) |
| CL-11 | Nilai stok sama dengan akun persediaan 1150 | Otomatis | Tidak, peringatan | Telusuri selisih (SOP-32 bagian C) |
| CL-12 | Tidak ada saldo 2150/2155 yang lama menggantung | Otomatis | Tidak, peringatan | Cocokkan penerimaan barang dengan faktur |

4. Untuk item manual, isi hasil (PASS atau ACCEPTED_EXCEPTION) dan **catatan**. Item otomatis yang FAIL tidak dapat diterima sebagai pengecualian; perbaiki sumber masalahnya lalu jalankan checklist lagi.
5. Bila semua item blocking PASS atau diterima, klik **Tutup Periode** dan konfirmasi.

| Item | Isi |
|---|---|
| Kontrol | Periode CLOSED menolak posting baru, termasuk reversal. Penutupan tercatat di riwayat periode dan audit. Fiscal year hanya dapat ditutup bila seluruh periodenya CLOSED. Jurnal penutup laba rugi ke laba ditahan dibuat otomatis oleh sistem; Controller memeriksa lalu memposting (17 Des 2026, DOC-25 K12). Fiturnya belum tersedia; sampai ada, buat jurnal JOURNAL di periode terakhir tahun buku. Periode ditutup **per PT**. Laporan Project ke atas menampilkan berapa PT terkait yang sudah CLOSED; laporan dianggap final bila semuanya sudah tutup. |
| Hasil | Periode CLOSED; pengguna terkait menerima notifikasi. |
| Referensi | FD-14, FD-27; FR-024, FR-025, FR-027, FR-047; SWL-08, SD-04 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-023 | Masih ada item checklist wajib yang belum terpenuhi. Lihat daftar FAIL. |
| ACC-VAL-031 | Tutup periode sebelumnya terlebih dahulu. |
| ACC-VAL-014 | Anda tidak memiliki izin close. Hubungi Tenant Administrator. |
| CL-07 FAIL | Ada rekening PT yang rekonsiliasinya belum ditandatangani. Hubungi Treasury Grup. |

## Membuka kembali periode

_SOP-11_

| Item | Isi |
|---|---|
| Tujuan | Membuka periode tertutup secara terkendali bila ada koreksi material yang harus dibukukan di periode tersebut. |
| Pelaksana | Controller (`period.reopen`) |
| Frekuensi/pemicu | Pengecualian; hanya atas permintaan yang disetujui sesuai kebijakan internal. |
| Prasyarat | Ada alasan tertulis dan persetujuan manajemen Finance di luar sistem **(Perlu konfirmasi** bentuk persetujuannya**)**. Pertimbangkan dulu reversal/koreksi di periode terbuka (SOP-08). |
| Menu | Accounting → Period Closing (SCR-15) |

**Langkah**

1. Buka **Accounting → Period Closing**, pilih periode CLOSED.
2. Klik **Buka Kembali**.
3. Isi **Alasan** (wajib), sebutkan nomor voucher/koreksi yang akan dibukukan.
4. Konfirmasi. Status periode menjadi OPEN; pengguna terkait menerima notifikasi.
5. Setelah koreksi selesai diposting, tutup kembali periode dengan SOP-10.

| Item | Isi |
|---|---|
| Kontrol | Reopen hanya mengubah periode yang dipilih; periode setelahnya tetap dengan statusnya. Semua reopen tercatat dan menjadi objek review audit (SOP-20). Disarankan reopen tidak dilakukan oleh orang yang membuat voucher koreksinya. |
| Hasil | Periode OPEN sementara, lalu CLOSED kembali. |
| Referensi | FD-14; FR-025, FR-027; SWL-08, SD-04 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-022 | Isi alasan reopen. |
| ACC-VAL-014 | Tidak memiliki izin reopen. |

## Kalender tutup buku bulanan

_SOP-17_

| Item | Isi |
|---|---|
| Tujuan | Menyelaraskan kegiatan tutup buku agar periode dapat ditutup tepat waktu. |
| Pelaksana | Koordinator: Controller; peserta: Accountant, Approver, Finance Administrator, Treasury Grup |
| Frekuensi/pemicu | Setiap akhir bulan. H = hari kerja terakhir bulan berjalan; H+n = hari kerja ke-n setelahnya. |
| Prasyarat | Jadwal disepakati Finance; target hari tutup H+5 (CFG-I09 checklist, ditetapkan 7 Des 2026). |

| Hari | Kegiatan | Penanggung jawab | SOP |
|---|---|---|---|
| H−2 s.d. H | Ingatkan semua pihak tenggat; selesaikan voucher rutin; pantau Integration Monitor | Controller, Accountant, Finance Administrator | SOP-05, SOP-14 |
| H+1 | Bukukan akrual dan penyesuaian; submit semua draft periode | Accountant | SOP-05 |
| H+1 | Tangani pesan integrasi gagal; minta modul operasional ERP mengirim ulang yang tertinggal | Finance Administrator | SOP-14 |
| H+2 | Selesaikan antrean Approval Inbox | Approver | SOP-06 |
| H+2 | Posting semua voucher APPROVED; batalkan draft yang tidak dipakai | Accountant | SOP-07 |
| H+2 | Jalankan rekonsiliasi per source system | Controller | SOP-15 |
| H+3 | Review Trial Balance, GL akun utama, Analisis Dimensi; koreksi bila perlu | Accountant, Controller | SOP-12, SOP-08 |
| H+1 s.d. H+3 | Impor rekening koran semua rekening PT, cocokkan, buat/posting jurnal mutasi tanpa jurnal, tanda tangan rekonsiliasi (CL-07) | Treasury Grup (tingkat Organisasi); Finance PT memposting bila CFG-P01 = `PREPARE` | SOP-21 |
| H+3 | Periksa saldo project di rekening bersama; jelaskan saldo negatif (CL-08) | Treasury Grup, Controller | SOP-22 |
| H+4 | Jalankan checklist; selesaikan item FAIL; isi item manual | Controller | SOP-10 |
| H+5 | Tutup periode; ekspor Trial Balance, Laba Rugi, Neraca sebagai arsip | Controller | SOP-10, SOP-13 |
| H+5 | Distribusi laporan ke manajemen | Finance Manager | SOP-13 |

**Contoh: penutupan November 2026** (hari kerja terakhir 30 November 2026; akhir pekan dikecualikan)

```mermaid
gantt
    title Kalender tutup buku November 2026
    dateFormat YYYY-MM-DD
    axisFormat %d %b
    excludes weekends
    section Accountant
    Voucher rutin dan draft                 :a1, 2026-11-26, 3d
    Akrual dan penyesuaian, submit draft    :a2, 2026-12-01, 1d
    Posting voucher APPROVED                :a3, 2026-12-02, 1d
    Review TB dan koreksi                   :a4, 2026-12-03, 1d
    section Approver
    Selesaikan Approval Inbox            :b1, 2026-12-02, 1d
    section Finance Administrator
    Pantau dan tangani pesan integrasi      :c1, 2026-11-26, 4d
    section Treasury Grup
    Impor dan cocokkan rekening koran       :t1, 2026-12-01, 2d
    Tanda tangan rekonsiliasi bank          :t2, 2026-12-03, 1d
    section Controller
    Rekonsiliasi integrasi                  :d1, 2026-12-02, 1d
    Review saldo project dan TB             :d2, 2026-12-03, 1d
    Jalankan checklist                      :d3, 2026-12-04, 1d
    Tutup periode dan arsip laporan         :milestone, d4, 2026-12-07, 0d
```

| Item | Isi |
|---|---|
| Kontrol | Voucher yang terlambat setelah periode ditutup harus dibukukan di periode berikutnya atau melalui SOP-11 bila material. |
| Hasil | Periode ditutup sesuai jadwal dengan arsip laporan. |
| Referensi | FD-14, FD-27; SWL-01, SWL-08, SWL-13 |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Membuat tahun buku dan periode | M1 |
| Transaksi dari modul lain yang gagal masuk ke pembukuan | M8 |
| Rekonsiliasi rekening bank dan tanda tangannya | M11 |
| Saldo awal stok, hitung fisik, dan hitung ulang nilai stok | M16 |
| Laporan, termasuk jumlah PT yang sudah tutup buku di satu BU atau Project | M5, M10 |
| Pembebanan bulanan biaya dibayar di muka secara otomatis | Belum dijadwalkan, lihat [keputusan.md](keputusan.md) |
| Penyusutan aset tetap | Di luar go-live, dijurnal manual |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-09, SOP-10, SOP-11, SOP-17. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/tutup-buku/spec.md).
