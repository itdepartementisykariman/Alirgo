# Terbuka: Faktur dan pembayaran (M14)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance, Accounting, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/faktur-pembayaran/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Di file ini **PR** berarti Purchase Receipt dan **PE** berarti Payment Entry.

## 1. Keputusan yang memblokir

Hanya nomor 20 yang menahan layar. Nomor 21 sampai 23 memakai **posisi aman** (DOC-25 K98): sistem dibangun sekarang, dan angka atau pengaturannya diubah setelah dijawab.

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 20 | **DOC-25 K35 butir 1:** adakah sewa kost atau penjualan jasa di luar unit properti, dan apakah Accounting perlu menerbitkan faktur langsung tanpa Sales Order? | Cara membuat SI saat go-live. Sales Order dan Delivery Note tidak dibangun, sedangkan AC-SL-009b menulis SI jasa dari SO | M14 | Accounting, Penjualan |
| 21 | **TA-26:** apakah semua PT wajib memotong PPh kontraktor, apakah DP dan retensi dipotong saat dibayar, ke mana pembulatannya, dan bagaimana perlakuan mandor serta tukang harian? | Tidak ada. **Posisi aman:** dipotong di setiap pembayaran, dibulatkan ke rupiah terdekat, dan tarifnya dapat diubah | Pembayaran kontraktor pertama di sistem | Konsultan pajak |
| 22 | **TA-47 (a)–(c), TA-13, TA-42:** apakah rumus PPN 12% × 11/12 masih berlaku untuk 2027, bagaimana PPN pembelian sebelum PKP, dan bolehkah PPN bahan pembangunan dikreditkan bila PPN rumahnya dibebaskan? Status PKP dan tanggalnya per PT juga masih ditagih | Isi tarif di SCR-58 dan kolom PKP di data PT. Hitungannya tetap dibangun | Data PKP 19 Februari 2027 | Konsultan pajak, Accounting |
| 23 | **TA-45:** PPN atas uang pembeli unit. Pengaturan P-16 mati sampai dijawab, dan PPN-nya dijurnal Accounting tiap bulan | Menyalakan P-16. Dibahas di [penjualan-unit](../penjualan-unit/terbuka.md#1-keputusan-yang-memblokir) | Sebelum P-16 dinyalakan | Konsultan pajak |

### Sudah dijawab

Jawabannya dicatat di DOC-25 §5.1 (kode K). Yang bertanda K98 **diputuskan tim proyek, terbuka untuk koreksi**, bukan persetujuan Finance atau Accounting. Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Uang yang masuk sebelum barang dikirim dicatat sebagai **uang muka**, pendapatan diakui saat barang dikirim, dan untuk PT berstatus PKP PPN dicatat saat uang diterima. SI barang stok **selalu** setelah DN (17 Des 2026, OQ-FIN-35, K22) | Fitur uang muka barang ditunda (K24, K35). Saat go-live dicatat lewat voucher jurnal ke 2123. Penolakan SI barang stok tanpa DN tetap dibangun |
| 2 | Penerimaan, pembatalan, dan pengakuan pendapatan unit properti pindah ke modul [penjualan-unit](../penjualan-unit/spec.md) (25 Des 2026, K30; K19, K33) | OQ-FIN-07 dilanjutkan di [terbuka penjualan-unit](../penjualan-unit/terbuka.md) |
| 3 | Voucher Pengeluaran diverifikasi Accounting, lalu diotorisasi Finance (17 Des 2026, K6). Tagihan mulai **Rp 50.000.000** termasuk PPN dilanjutkan ke Finance Controller, dan berlaku juga untuk pengembalian uang pelanggan (29 Des 2026, K67; K98) | Nama penyetuju tiap PT masih ditagih (TA-41). Batasnya ada di alur persetujuan, jangan ditulis di program |
| 4 | Batas selisih pelunasan adalah isian CFG-B13 (17 Des 2026, K17). Kosong dulu, jadi semua penghapusan disetujui, lalu diisi setelah satu bulan berjalan (K93, K98). Perubahannya disetujui orang kedua | Kolom selisih di `PAYMENT_ENTRY`, lihat nomor 17. Akun dari peran `WRITE_OFF` (5250, kode usulan) |
| 5 | PE dari Voucher Pengeluaran yang sudah diotorisasi tidak diverifikasi dan tidak disetujui lagi (17 Des 2026, OQ-WF-11, K6) | – |
| 7 | Semua tagihan **hanya** dibayar dari Voucher Pengeluaran yang sudah diotorisasi (OPS-VAL-050). Rancangan voucher selesai dan ikut go-live (31 Des 2026, K94, K96), jadi jalan sementara "PE dari PI terverifikasi" tidak dipakai lagi | PE pembayaran dan SCR-66 dibangun bersama, lihat bagian 2 |
| 8 | Akun uang muka: 2120 menjadi akun grup. Peran `ADVANCE_RECEIVED` menunjuk **2123**, sedangkan uang pembeli unit memakai peran `UNIT_DEPOSIT` (2121) dan `UNIT_ADVANCE` (2122) (31 Des 2026, K98) | Ambil akun dari perannya. Kodenya dapat diganti sebelum 1 April 2027 |
| 12 | Uang muka kontraktor tidak dirujuk lewat PE. Tagihan DP dicatat ke 1161, dan potongannya menjadi baris minus di tagihan termin (31 Des 2026, K84) | Pembayaran DP menunggu TA-06, lihat [spk-pengeluaran](../spk-pengeluaran/terbuka.md#1-keputusan-yang-memblokir) |

## 2. Ketergantungan antar-milestone

**6. FD-33 tidak punya milestone sendiri.** M15 kini menyusul setelah go-live, tetapi SI dan PE tetap dibangun untuk go-live (DOC-12 §9, DOC-25 K35). M17 dan M18 juga bergantung pada PE.

| Urutan yang diusulkan | Isi | Kriteria uji |
|---|---|---|
| 1. Bersama M11 | `PAYMENT_ENTRY`, `PAYMENT_ENTRY_REFERENCE`, `PAYMENT_SCHEDULE`, `DOCUMENT_TAX_LINE`, `TAX_RATE`, dan layanan alokasi | AC-059c, AC-059e |
| 2. M14 | PI, verifikasinya, dan PPN pembelian | AC-059d, AC-059f, AC-PU-010a–e, AC-PU-011a–b, AC-PU-034a–e |
| 3. Bersama Voucher Pengeluaran | PE pembayaran, potongan PPh, pengembalian ke pelanggan | AC-PU-013a–e, AC-PU-033a–g |
| 4. Sebelum M18 | SI, credit note, dan PE penerimaan | AC-059a–b, AC-SL-009b, AC-SL-011a–b |

**Saran:** kerjakan M11 (minimal master rekening FD-25) sebelum PE. **Default sementara:** uji PE memakai rekening dari data seed.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.69 dan §3.71) atau sudah dijawab di atas.

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 9 | Tempat mencatat verifikasi dan persetujuan PE | DOC-20: status PE hanya `DRAFT`, `SUBMITTED`, `CANCELLED`, dan ada kolom `verified_by`. DR-OPS-055: penyetuju dibaca dari `WORKFLOW_ACTION_LOG`, tidak disalin | DOC-24 WFT-01: tahap Pending Verification ada di voucher, dan tahap itu masih **Perlu konfirmasi** (R-33.7) | Persetujuan ada di voucher, dijalankan modul workflow (WFT-01). PE tetap `DRAFT` dan terkunci sampai vouchernya `POSTED` (DR-OPS-020). `verified_by` diisi layanan yang sama saat verifikasi dijalankan |
| 11 | Uang masuk yang pengirimnya belum dikenal | SOP-36: akun penampung 2170 (kode usulan, K98). Batas waktu = isian CFG-B14, hanya peringatan (K17) | ACC-VAL-038: selama `UNMATCHED`, rekonsiliasi tidak bisa ditandatangani | Ikuti SOP-36. Dicatat dari baris rekening koran ([bank](../bank/spec.md), FD-26), bukan lewat PE, karena PE wajib punya satu pihak (DR-OPS-031) |
| 13 | Akun pendapatan di baris SI | FD-33, R-34.4, FR-MD-003: bertingkat dari Item Default, Item Group, lalu default PT | DOC-25 A2 (16 Des 2026): satu akun default per PT. Default per Item Group menjadi usulan pengembangan | Bangun pencarian bertingkat, isi hanya default PT. Accountant boleh mengganti akun di baris SI |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 14 | **Refund atas credit note dan alokasi uang muka.** Kelebihan bayar sudah dijawab: PE `PAY` ke pelanggan dengan akun 2123 (K64). Yang belum: jurnal refund atas credit note, dan DR-OPS-026 tidak bisa merujuk credit note karena nilai alokasinya harus positif. Alokasi uang muka ke faktur berikutnya ditunda bersama FR-SL-006 | Tunda refund atas credit note sampai jurnalnya ditulis. Kelebihan yang ada dikembalikan, tidak dipindah ke faktur lain |
| 15 | **Pajak yang belum diatur.** PPh kontraktor, PPN pembelian, tarif per tanggal, dan status PKP sudah dirancang (K48, K68, K75). Yang belum: PPh yang dipotong **pelanggan** dari pembayarannya, dan pembalikan PPN saat uang muka barang dialokasikan (ditunda bersama FR-SL-006) | PPh yang dipotong pelanggan dijurnal manual ke 1120 dengan menyebut fakturnya. Baris pajak pada PE memakai rancangan R-46.21 |
| 16 | **Uang tunai dan pindah rekening.** PE hanya membukukan rekening bank 1112.nn. Uang tunai dari pembeli unit disetor admin paling lama 1 hari kerja (K80, [penjualan-unit](../penjualan-unit/spec.md)). Penerimaan tunai lain ke 1111 tidak ditulis, dan model kas kecil per cabang di-hold (TA-18, HD-11). DOC-20 punya jenis `INTERNAL_TRANSFER`, tetapi hanya satu kolom rekening dan pihaknya wajib diisi | Hanya `RECEIVE` dan `PAY` lewat rekening bank. `INTERNAL_TRANSFER` tidak ditampilkan |
| 17 | **Kolom yang belum tergambar di ERD:**<br>• `workflow_state` dan `workflow_instance_id` di PI dan voucher PE, padahal DR-OPS-055 mewajibkannya untuk dokumen ber-workflow<br>• Kolom selisih pelunasan dan alasannya di `PAYMENT_ENTRY`<br><br>Pemilik lampiran sudah ditambah (K84), dan nomor faktur dari dokumen batal boleh dipakai lagi (DR-OPS-063, K98) | Tambahkan kolom workflow sesuai DR-OPS-055. Penghapusan selisih menunggu kolomnya |
| 18 | **Siapa boleh membatalkan SI, PI, dan PE.** Tidak ada permission-nya. Aturan batal 17 Des 2026 (K9) berlaku untuk dokumen yang punya penyetuju; SI dan PI diverifikasi, bukan disetujui. Yang sudah ditulis: PI yang masih punya voucher aktif tidak dapat dibatalkan (OPS-VAL-051), dan salah potong PPh diperbaiki dengan membatalkan PE (R-33.9) | Cancel SI dan PI belum dibuat; koreksinya lewat nota retur. PE yang salah dibalik lewat vouchernya (`voucher.reverse`), dan layanan yang sama melepas alokasinya |
| 19 | **Kode dan daftar yang belum ada:**<br>• Kode pesan untuk PE yang belum diverifikasi (DOC-12 §10)<br>• Teks pesan OPS-VAL yang bertanda — di [spec.md](spec.md#pesan)<br>• Seri nomor SI, PI, dan PE. CFG-G04 hanya memberi pola umum<br>• Daftar field SCR-37, SCR-38, dan SCR-39<br>• Format cetak faktur dan kuitansi (DOC-22 F-08). Seri kuitansi per PT sudah diputuskan (DOC-25 B3) | Minta kode, teks, dan singkatan seri ke System Analyst. Field layar mengikuti kolom di [data.md](data.md). Cetak menunggu F-08 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
