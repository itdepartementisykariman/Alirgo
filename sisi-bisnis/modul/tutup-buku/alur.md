# Saldo awal dan tutup buku (M7): alur

Modul ini mengurus awal dan akhir pembukuan. Di awal, saldo dari catatan lama dimasukkan untuk setiap PT, per 31 Maret 2027, dalam dua tahap (DOC-25 K65). Setelah itu, setiap bulan Controller memeriksa daftar syarat lalu menutup bukunya, sehingga angka yang sudah dilaporkan tidak berubah lagi. Setahun sekali, tahun bukunya ikut ditutup.

| | |
|---|---|
| Dipakai oleh | Finance Administrator (mengunggah saldo awal) dan Controller (menyetujui saldo awal, menutup dan membuka periode). Accountant, Approver, dan Treasury Grup (dipegang Finance HO) menyelesaikan pekerjaan yang diperiksa checklist |
| Kapan | Saldo awal: saat PT mulai memakai sistem. Untuk go-live, saldo per 31 Maret 2027 dan transaksi pertama 1 April. Tahap 1 (stok, faktur belum lunas, unit dan pembeli, bank) selesai sebelum 1 April, dan tahap 2 paling lambat 7 April. Tutup buku: setiap bulan, dengan target hari kerja ke-5 setelah bulan berakhir. Tutup tahun: sekali setahun, pertama kali untuk tahun buku 2027 |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Finance Administrator<br/>Unggah saldo awal, periksa pratinjau"] --> B["Controller<br/>Setujui saldo awal"]
    B --> C["Transaksi dicatat<br/>selama periode terbuka"]
    C --> D["Akhir bulan: Accountant, Approver,<br/>dan Treasury Grup (Finance HO) menyelesaikan<br/>transaksi dan rekonsiliasi bank"]
    D --> E["Controller<br/>Jalankan checklist"]
    E --> F{"Semua syarat wajib<br/>terpenuhi?"}
    F -->|Belum| D
    F -->|Ya| G["Controller<br/>Tutup periode"]
    G --> H{"Ada koreksi yang harus<br/>masuk ke bulan itu?"}
    H -->|Tidak| I["Angka bulan itu tetap"]
    H -->|Ya| J["Controller<br/>Buka kembali dengan alasan"]
    J --> D
```

Saldo awal persediaan tidak ikut file saldo awal. Nilainya masuk lewat hitung fisik pembukaan di modul stok. Bila modul stok ditunda di satu PT, saldonya masuk ke akun 1151 (DOC-25 K91).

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
| account_code | Ya | 1112.01 |
| cost_center_code | Sesuai akun | CC-FIN |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | project_code = PRJ-001. Saldo milik satu cabang memakai kode sub-project cabang itu (DOC-25 K27) |
| debit | Salah satu | 250000000 |
| credit | Salah satu | |
| description | Tidak | Saldo awal bank |

**Langkah**

1. Finance Administrator: buka **Accounting → Opening Balance Import**, klik **Baru**.
2. Isi **Tanggal saldo awal** dan unggah file. Untuk go-live tanggalnya **31 Maret 2027** (DOC-25 K65).
3. Klik **Preview**. Periksa ringkasan total debit/kredit, jumlah baris valid/invalid, dan error per baris.
4. Bila ada error, perbaiki file lalu unggah ulang. Batch tidak dapat diajukan selama ada satu baris invalid atau total tidak seimbang.
5. Klik **Ajukan**.
6. Controller: buka impor yang diajukan, periksa ringkasan dan file, lalu klik **Approve** atau **Reject** (dengan alasan).
7. Setelah approve, sistem membuat dan memposting voucher OPENING. Catat nomor vouchernya.
   **Utang, piutang, retensi, dan uang muka vendor** (DOC-25 K49) diunggah terpisah dengan template DOC-10 §3.7A, satu baris per faktur, kontrak, atau orang, sebesar sisa yang belum dibayar. Jangan memasukkan akunnya di file total per akun. Bila PT tidak punya rincian, pakai satu baris per pihak dengan tanda "tanpa rincian". **Faktur yang dicicil** (DOC-25 K63) ditulis satu baris per angsuran yang belum lunas, lengkap dengan nomor angsurannya, semuanya dalam satu file. **Pelanggan yang lebih bayar** (DOC-25 K64) tidak ditulis sebagai piutang minus: potongkan dulu ke fakturnya di buku lama atau kembalikan uangnya, lalu muat sisanya sebagai total di akun 2123 pada file total per akun dan simpan daftar namanya. Setelah semua dimuat, periksa sisa akun 3900. Bila tidak nol, cari penyebabnya atau isi alasannya.
8. **Project properti dengan unit yang sedang dibangun** (DOC-25 K46): lakukan opname gudang dan cek progres unit di hari yang sama, lalu unggah **Biaya awal unit** (template tersendiri). Isi biaya per unit dan satu baris Kawasan. Bahan yang masih di gudang tidak dimasukkan di sini. Bila angkanya hasil taksiran, beri tanda taksiran. Bila totalnya berbeda dari saldo awal 146x, isi alasannya. Langkah ini tidak membuat jurnal.
   **Pekerjaan kontraktor yang sudah selesai tetapi belum ditagih** (DOC-25 K81) dimasukkan ke akun 2156 di file total per akun, satu baris per kontrak, dengan nomor SPK di keterangan. Isinya pekerjaan selesai dikurangi yang sudah ditagih, bukan yang sudah dibayar. Sebelum tanggal itu, minta kontraktor menagih pekerjaan yang sudah selesai.
   **Unit dan pembeli yang sudah berjalan** (DOC-25 K97), templat DOC-10 §3.20–§3.23:
   - Sales Admin memuat tipe unit, lalu daftar unit, di **Settings → Master Data Import**. Unit yang sudah terjual ditulis TERJUAL, supaya tidak ikut dijual lagi saat DBO menyetujui proyek.
   - Finance Administrator mengunggah berkas pembeli di layar ini, satu berkas per PT dengan lembar Pembeli dan Jadwal. Pakai kode pelanggan dan jangan menulis NIK.
   - Cek sejak sekarang: setiap PPJB yang sudah ditandatangani harus punya nomor dan tanggal. Yang kosong ditolak.
   - Bila totalnya berbeda dari 2121 dan 2122, cari sebabnya dulu. Biasanya ada pembeli batal yang uangnya belum kembali. Tulis itu di alasan dan simpan daftar namanya.
   - Controller menyetujuinya **sebelum** uang pembeli pertama dicatat. Langkah ini tidak membuat jurnal.
9. **Impor tambahan** (DOC-25 K57): pakai file berisi data yang belum dimuat saja. Bila akun dan project-nya sudah berisi, periksa saldo lama, tambahan, dan hasilnya di layar, lalu isi alasan.
10. **Salah impor:** buka impornya, klik **Ajukan pembatalan**, dan isi alasan. Setelah Controller menyetujui, seluruh isinya dibalik dan file yang sudah dibetulkan dapat dimuat lagi. Jangan membetulkannya dengan jurnal manual atau impor kedua.
11. **Kelebihan bayar yang masih ada setelah go-live** (DOC-25 K64): Finance membuat Payment Entry pengembalian ke pelanggan dengan akun 2123, lalu Accounting memverifikasinya. Jangan memotongkannya ke faktur baru lewat jurnal kecuali terpaksa, karena sisa faktur di layar tidak ikut berkurang. Bila terpaksa, catat selisihnya untuk pencocokan laporan umur.
12. **Dimuat dua tahap** (DOC-25 K65). Sebelum transaksi pertama 1 April, muat stok, faktur yang belum lunas, data unit dan pembeli, uang pembeli (2121 dan 2122), dan saldo bank. Saldo lainnya menyusul paling lambat 7 April dengan tanggal saldo yang sama. Bila satu PT belum selesai, minta persetujuan Finance Controller; pendampingan PT itu ikut diperpanjang (DOC-25 K90). Pada 29–31 Maret, unggah file cukup sampai **Preview** untuk mencari kesalahan, lalu ajukan file terakhir setelah catatan lama ditutup.

| Item | Isi |
|---|---|
| Kontrol | Pengaju tidak boleh menyetujui impornya sendiri (SOD-03). Tidak ada posting sebagian. Bila saldo dari beberapa sumber perlu diseimbangkan, gunakan akun ekuitas sementara **3900 Saldo awal sementara**, yang wajib bernilai nol setelah cut-over selesai (CFG-M02, ditetapkan 7 Des 2026). Bila modul operasional dipakai, file **tidak boleh** memuat akun 1150 Persediaan; saldo persediaan masuk lewat Stock Reconciliation Opening (SOP-32) yang menutup selisih di 3900 (BR-OPS-028). Impor kedua untuk Company yang sama boleh dilakukan dengan alasan, tetapi isi atau faktur yang sudah dimuat ditolak. |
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
| OPS-VAL-065 | Isi file atau faktur itu sudah dimuat. Buka nomor impor yang disebut di pesan dan periksa dulu. |
| OPS-VAL-066 | Saldo awalnya sudah ada. Pastikan ini memang tambahan, lalu isi alasan. |
| OPS-VAL-067 | Isi alasan, atau batalkan dulu pembayaran yang disebut di pesan. |
| OPS-VAL-069 | Periksa baris angsuran faktur yang disebut: nomor angsuran harus terisi dan berbeda, tanggal dan nilai aslinya sama, dan total sisanya tidak melebihi nilai asli. |
| OPS-VAL-094 | Betulkan baris unit yang disebut: jumlah angsuran harus sama dengan harga, yang dibayar tidak melebihi tagihannya, satu unit satu pembeli, dan PPJB punya nomor serta tanggal. |
| OPS-VAL-095 | Total uang pembeli berbeda dari 2121 atau 2122. Cari sebabnya, lalu isi alasan. |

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
| CL-07 | Rekonsiliasi semua rekening bank PT sudah ditandatangani di sistem (FD-27) | Otomatis | Ya | Minta Treasury Grup (Finance HO) menyelesaikan rekonsiliasi (SOP-21) |
| CL-08 | Tidak ada saldo project negatif di rekening bersama tanpa penjelasan | Otomatis | Tidak | Isi penjelasan; koordinasikan pemindahan dana dengan Treasury Grup (SOP-22) |
| CL-09 | Tidak ada dokumen penjualan, pembelian, atau stok yang belum selesai | Otomatis | Tidak, peringatan | Submit atau batalkan dokumennya |
| CL-10 | Tidak ada hitung ulang nilai stok yang gagal | Otomatis | Tidak, peringatan | Perbaiki penyebabnya, jalankan ulang (SOP-31) |
| CL-11 | Nilai stok sama dengan akun persediaan 1150 | Otomatis | Tidak, peringatan | Telusuri selisih (SOP-32 bagian C) |
| CL-12 | Tidak ada saldo 2150/2155 yang lama menggantung | Otomatis | Tidak, peringatan | Cocokkan penerimaan barang dengan faktur |
| CL-13 | Tidak ada pemakaian bahan bangunan yang belum dibagi ke unit | Otomatis | Tidak, peringatan | Admin Logistik membagi ke unit atau Kawasan (SOP-31 langkah 3a) |

4. Untuk item manual, isi hasil (PASS atau ACCEPTED_EXCEPTION) dan **catatan**. Item otomatis yang FAIL tidak dapat diterima sebagai pengecualian; perbaiki sumber masalahnya lalu jalankan checklist lagi.
5. Bila semua item blocking PASS atau diterima, klik **Tutup Periode** dan konfirmasi.

| Item | Isi |
|---|---|
| Kontrol | Periode CLOSED menolak posting baru, termasuk reversal. Penutupan tercatat di riwayat periode dan audit. Desember ditutup seperti bulan lain; tutup tahun adalah langkah terpisah (SOP-40, DOC-25 K78). Periode ditutup **per PT**. Laporan Project ke atas menampilkan berapa PT terkait yang sudah CLOSED; laporan dianggap final bila semuanya sudah tutup. |
| Hasil | Periode CLOSED; pengguna terkait menerima notifikasi. |
| Referensi | FD-14, FD-27; FR-024, FR-025, FR-027, FR-047; SWL-08, SD-04 |

**Pantau omzet per PT setiap bulan** (DOC-25 K68). Accounting membandingkan omzet PT sejak awal tahun buku dengan Rp 4.800.000.000. Catat **dua angka terpisah** (DOC-25 K91): **(a) yang sudah diserahkan**, yaitu pendapatan di Laba Rugi per PT, sebagai batas pasti; dan **(b) termasuk uang yang diterima**, yaitu (a) ditambah saldo 2121 dan 2122, sebagai peringatan dini. Tindakan di bawah mengikuti angka yang lebih besar, sampai konsultan pajak memastikan yang mana yang dihitung (TA-25). Contoh karangan: (a) Rp 1,5 miliar dan (b) Rp 5,5 miliar berarti hubungi konsultan sekarang, tetapi belum tentu sudah wajib PKP.

| Omzet sejak awal tahun buku | Tindakan |
|---|---|
| Mencapai Rp 3.840.000.000 (80%) | Beri tahu Finance Controller dan konsultan pajak |
| Melewati Rp 4.800.000.000 dan PT belum PKP | Bila angka (a) yang melewati: laporkan untuk dikukuhkan PKP sebelum akhir tahun buku itu. Bila baru angka (b): minta jawaban tertulis konsultan pajak sebelum akhir tahun buku. Setelah dikukuhkan, isi status PKP di data PT (SCR-02) |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-023 | Masih ada item checklist wajib yang belum terpenuhi. Lihat daftar FAIL. |
| ACC-VAL-031 | Tutup periode sebelumnya terlebih dahulu. |
| ACC-VAL-014 | Anda tidak memiliki izin close. Hubungi Tenant Administrator. |
| CL-07 FAIL | Ada rekening PT yang rekonsiliasinya belum ditandatangani. Hubungi Treasury Grup (Finance HO). Bila tertahan mutasi yang belum cocok, Finance BU atau Finance project yang bersangkutan menjelaskan dan melengkapi buktinya. |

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
| H+1 s.d. H+3 | Impor rekening koran semua rekening PT, cocokkan, buat/posting jurnal mutasi tanpa jurnal, tanda tangan rekonsiliasi (CL-07) | Treasury Grup (tingkat Organisasi, dipegang Finance HO: staf menyiapkan, atasannya menandatangani); Finance PT memposting bila CFG-P01 = `PREPARE`; Finance BU dan Finance project menjelaskan dan melengkapi bukti mutasi yang belum cocok | SOP-21 |
| H+3 | Periksa saldo project di rekening bersama; jelaskan saldo negatif (CL-08) | Treasury Grup, Controller | SOP-22 |
| H+4 | Jalankan checklist; selesaikan item FAIL; isi item manual | Controller | SOP-10 |
| H+5 | Tutup periode; ekspor Trial Balance, Laba Rugi, Neraca, Arus Kas sebagai arsip | Controller | SOP-10, SOP-13 |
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
    section Treasury Grup (Finance HO)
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

## Tutup tahun buku

_SOP-40_

Rancangan 30 Des 2026 (DOC-25 K78). Fiturnya menyusul setelah go-live, sebelum Desember 2027. Controller memposting tanpa penyetuju kedua: diputuskan tim proyek (DOC-25 K98), terbuka untuk koreksi Finance Controller (TA-50).

| Item | Isi |
|---|---|
| Tujuan | Laba atau rugi satu tahun pindah ke laba ditahan per project, dan tahun bukunya terkunci. |
| Pelaksana | Controller; Accountant untuk koreksi |
| Pemicu | Audit tahun buku selesai, atau sesuai jadwal Finance Controller. |
| Prasyarat | Seluruh periode tahun itu CLOSED (SOP-10), dan tahun sebelumnya sudah ditutup. |
| Menu | Accounting → Period Closing (SCR-15), bagian **Tutup Tahun** |

**A. Menutup tahun**

1. Pilih PT dan tahun buku.
2. Klik **Pratinjau**. Cocokkan pendapatan, beban, serta laba atau rugi tiap project dengan Laba Rugi setahun.
3. Bila sudah cocok, klik **Tutup Tahun**. Jurnal penutup diposting, dan status tahunnya menjadi CLOSED.
4. Buka Neraca dan pastikan laba ditahan tiap project sudah berubah sebesar labanya.

**B. Koreksi setelah tahun ditutup, misalnya dari auditor**

1. Controller membuka kembali periodenya dengan alasan (SOP-11). Status tahunnya ikut kembali OPEN.
2. Accountant memposting koreksinya (SOP-05, SOP-07).
3. Controller menutup periode itu lagi (SOP-10), lalu mengulang bagian A. Sistem hanya membuat jurnal penutup tambahan sebesar koreksinya.

**C. Dividen dan cadangan wajib.** Tidak dibuat sistem. Accountant mencatatnya dengan JOURNAL dari 3200 setelah diputuskan RUPS.

Kontrol: angka jurnal penutup tidak dapat diubah, dan jurnalnya tidak dapat direversal. Laba Rugi tahun lama tidak berubah setelah tahunnya ditutup. Referensi: FD-14 R-14.5, R-14.7–R-14.12; SCR-15; ACC-VAL-049.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Membuat tahun buku dan periode | M1 |
| Data unit dan penjualan unit setelah saldo awal dimuat | M18 |
| Transaksi dari modul lain yang gagal masuk ke pembukuan | M8 |
| Rekonsiliasi rekening bank dan tanda tangannya | M11 |
| Saldo awal stok, hitung fisik, dan hitung ulang nilai stok | M16 |
| Laporan, termasuk jumlah PT yang sudah tutup buku di satu BU atau Project | M5, M10 |
| Pembebanan bulanan biaya dibayar di muka secara otomatis | Belum dijadwalkan, lihat [keputusan.md](keputusan.md) |
| Penyusutan aset tetap | Di luar go-live, dijurnal manual |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-09, SOP-10, SOP-11, SOP-17, SOP-40. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/tutup-buku/spec.md).
