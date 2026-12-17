# Terbuka: Faktur dan pembayaran (M14, M15)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance, Accounting, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/faktur-pembayaran/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Di file ini **PR** berarti Purchase Receipt dan **PE** berarti Payment Entry.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 2 | **OQ-FIN-07:** kapan dan dengan jurnal apa uang muka properti (2122) menjadi pendapatan (4120)? Pencatatan penerimaan dan pembatalannya sudah dijawab, lihat di bawah | Alokasi uang muka properti ke SI. Penerimaan dan pengembalian uangnya tidak tertahan | M15 | Accounting |

### Sudah dijawab (17 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Uang yang masuk sebelum barang dikirim dicatat sebagai **uang muka**, pendapatan diakui saat barang dikirim, dan untuk PT berstatus PKP PPN dicatat saat uang diterima. SI barang stok **selalu** setelah DN, juga bila pelanggan sudah membayar (OQ-FIN-35, K22; menggantikan aturan 11 Des 2026) | Fitur uang mukanya ditunda (K24). Saat go-live dicatat lewat voucher jurnal dengan nama pelanggan di keterangan (**Usulan**). Yang wajib saat go-live hanya penolakan SI barang stok tanpa DN |
| 2 (sebagian) | Penerimaan properti dicatat per pelanggan: sebelum PPJB ke 2121, setelah PPJB ke 2122 (TA-24, K19). Bila batal, uang **dikembalikan dengan potongan** menurut PP 12/2021: paling rendah 20% sebelum PPJB, 10% bila KPR ditolak bank, penuh bila developer lalai. Setelah PPJB, developer berhak atas 10% dari harga. Rincian dan jurnalnya di DOC-25 §5.1 dan §5.2 | Jangan menulis persen potongan di program: Finance mengisinya per pembatalan. Kolom potongan belum ada, sementara ditulis di keterangan PE. Peran akun untuk 2121 dan 2122, lihat nomor 8 |
| 3 | Voucher Pengeluaran diverifikasi Accounting, lalu diotorisasi Finance (K6). Batas nilai dan nama penyetuju adalah isian CFG-H01 | Persetujuan dijalankan modul workflow (WFT-01, K5). Masukkan tabel `WORKFLOW_*` ([DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §11) ke ERD |
| 4 | Batas selisih pelunasan adalah isian CFG-B13 (`ACCOUNTING_POLICY.write_off_limit`). Bila kosong, selisih berapa pun perlu persetujuan (K17) | `PAYMENT_ENTRY` belum punya kolom selisih. Kode akun 5250 masih usulan, ambil dari peran `WRITE_OFF` |
| 5 | PE dari Voucher Pengeluaran yang sudah diotorisasi tidak diverifikasi dan tidak disetujui lagi (OQ-WF-11, K6) | Dikerjakan di M17 |

## 2. Ketergantungan antar-milestone

**6. FD-33 tidak punya milestone sendiri, dan isinya terbagi di M14 dan M15 tanpa pembagian tertulis.** DOC-17 §10 mengusulkan FD-33 dibangun bersama M11 lalu diperluas. DOC-12 §9 juga tidak menggambar dua prasyaratnya: persetujuan FD-09 (M4) dan rekening yang terdaftar untuk project (M11, R-33.5). Kolom **Selesai bila** di `spec.md` disalin dari M14 dan M15, jadi sebagian isinya milik [pembelian](../pembelian/spec.md) dan [penjualan](../penjualan/spec.md).

| Milestone | Isi yang diusulkan | Kriteria uji |
|---|---|---|
| M14, atau M15 bila jalan lebih dulu | `PAYMENT_ENTRY`, `PAYMENT_ENTRY_REFERENCE`, `PAYMENT_SCHEDULE`, `DOCUMENT_TAX_LINE`, dan layanan alokasi | AC-059c, AC-059e |
| M14 | PI dan verifikasinya, PE pembayaran, verifikasi pengeluaran, penggantian karyawan | AC-059d, AC-059f, AC-PU-010a–c, AC-PU-011a–b, AC-PU-013a–c |
| M15 | SI, credit note, PE penerimaan, uang muka pelanggan, refund | AC-059a–b, AC-SL-006a–c, AC-SL-009a–c, AC-SL-011a–b |

**Saran:** kerjakan M11 (minimal master rekening FD-25) sebelum PE. **Default sementara:** uji PE memakai rekening dari data seed.

**7. Pembayaran pemasok di M14 diminta lewat Voucher Pengeluaran, padahal voucher itu baru ada di M17 dan masih diblokir.** FR-PU-013 (P0) dan SOP-29 langkah 10 mewajibkannya. R-33.7, SOP-34 langkah 2, dan AC-PU-013a membolehkan PE dibuat dari PI terverifikasi. **Default sementara:** PE dibuat dari PI terverifikasi. Sediakan kolom rujukan ke voucher yang boleh kosong, dan wajibkan setelah [M17](../spk-pengeluaran/spec.md) selesai.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.69 dan §3.71).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 8 | Akun uang muka pelanggan | FR-SL-006, R-33.3, AC-SL-006a–c: semua ke 2120 | DOC-25 TA-02 dan TA-16 (16 Des 2026): 2120 menjadi akun grup yang tidak bisa diposting. Booking fee ke 2121, uang muka setelah PPJB ke 2122, pelanggan lain ke 2123 (usulan). DP sebelum PPJB ke 2121 (diputuskan 17 Des 2026, DOC-25 K19; kodenya usulan) | Ambil akun dari peran `ADVANCE_RECEIVED` di `COMPANY_DEFAULT_ACCOUNT`, jangan menulis kode akun di program. Sebelum workshop COA, peran itu menunjuk 2120. Peran untuk 2121 dan 2122 belum ada dan perlu ditambahkan di M15 |
| 9 | Tempat mencatat persetujuan PE | DOC-20: `DOCUMENT_APPROVAL` memuat `PAYMENT_ENTRY`, dan status PE hanya `DRAFT`, `SUBMITTED`, `CANCELLED` | DOC-09 FD-09, BR-OPS-012, DOC-24 WF-GAP-04: PE memakai persetujuan voucher, dengan status menunggu verifikasi dan menunggu persetujuan (WFT-01). | Persetujuan ada di voucher, dijalankan modul workflow (WFT-01, DOC-25 K5). PE tetap `DRAFT` dan terkunci sampai vouchernya `POSTED` (DR-OPS-020). Voucher tidak masuk ke penyetuju sebelum `verified_by` terisi, bila PE memerlukannya |
| 11 | Uang masuk yang pengirimnya belum dikenal | Sudah seragam (17 Des 2026): akun penampung 2170 disetujui, kodenya masih usulan (SOP-36, DOC-25 TA-02) | Batas waktu = isian CFG-B14, hanya peringatan (17 Des 2026, DOC-25 K17). Selama `UNMATCHED`, rekonsiliasi tidak bisa ditandatangani (ACC-VAL-038) | Ikuti SOP-36 sampai kode 2170 final. Setelah itu dicatat dari baris rekening koran ([bank](../bank/spec.md), FD-26), bukan lewat PE, karena PE wajib punya satu pihak (DR-OPS-031) |
| 12 | Uang muka kontraktor di Payment Entry | Sudah seragam (17 Des 2026): PO material tanpa DP; uang muka hanya untuk SPK, ke akun 1161 (FR-PU-007). PI sebelum barang datang hanya untuk termin CBD (DOC-26 M-06) | Belum ada jawaban: `PAYMENT_ENTRY_REFERENCE` tidak mengenal SPK | Dikerjakan di M17. Tambahkan jenis rujukan SPK |
| 13 | Akun pendapatan di baris SI | FD-33, R-34.4, FR-MD-003: bertingkat dari Item Default, Item Group, lalu default PT | DOC-25 A2 (16 Des 2026): satu akun default per PT. Default per Item Group menjadi usulan pengembangan | Bangun pencarian bertingkat, isi hanya default PT. Accountant boleh mengganti akun di baris SI |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 14 | **Alokasi setelah PE diposting, dan refund.** Tidak ditulis siapa mengalokasikan uang muka, dokumen apa yang membentuk jurnal D 2120 / K 1120, dan cara membatalkan alokasi. Jurnal refund tidak ada di DOC-18 §8, dan DR-OPS-026 tidak bisa merujuk credit note, karena nilai alokasi harus positif | Alokasi dipilih Accountant di SI sebelum submit, dan jurnalnya ikut voucher SI. Pembatalan properti sudah punya jurnal (DOC-25 §5.2, K19). Refund atas credit note ditunda sampai jurnalnya ditulis |
| 15 | **Pajak selain PPN standar.** Tidak ada penanda PT non-PKP, sehingga SI semua PT terkena PPN 11% (status PKP per PT: TA-13). PPN atas uang muka (DOC-25 K22) juga belum punya tempat: `DOCUMENT_TAX_LINE` tidak mengenal `PAYMENT_ENTRY` sebagai induk. PPh yang dipotong pelanggan atau dipotong dari pemasok membuat faktur tidak pernah lunas, karena PPh di luar go-live dan dicatat jurnal manual (DOC-25 K1) | Template pajak dipilih per dokumen. PT non-PKP memakai template tanpa baris PPN. Tambahkan `PAYMENT_ENTRY` sebagai jenis induk `DOCUMENT_TAX_LINE`, lalu balik PPN uang muka saat dialokasikan (AC-SL-006c). Jurnal manual ke 1120 atau 2110 wajib menyebut fakturnya, supaya outstanding bisa dikurangi. Nomor faktur pajak diketik manual |
| 16 | **Uang tunai dan pindah rekening.** PE hanya membukukan rekening bank 1112.nn. Penerimaan tunai ke 1111 tidak ditulis, dan model kas kecil per cabang di-hold (TA-18, HD-11). DOC-20 punya jenis `INTERNAL_TRANSFER`, tetapi hanya satu kolom rekening dan pihaknya wajib diisi | Hanya `RECEIVE` dan `PAY` lewat rekening bank. `INTERNAL_TRANSFER` tidak ditampilkan |
| 17 | **Model data yang kurang:**<br>• `PURCHASE_INVOICE` tidak punya `verified_by`, `verified_at`, dan status Menunggu Verifikasi, padahal R-36.10 dan OPS-SOD-03 memerlukannya<br>• `ATTACHMENT.owner_entity_type` (DOC-06) hanya untuk voucher, impor, dan ekspor, padahal foto faktur wajib (OPS-VAL-036) dan bukti transfer diunggah ke PE<br>• Nomor faktur pemasok unik tanpa pengecualian dokumen batal, jadi PI yang dibatalkan lalu di-amend akan ditolak | Tambahkan dua kolom verifikasi di PI. Perluas jenis pemilik lampiran. Batasi keunikan nomor faktur pada dokumen yang tidak `CANCELLED` |
| 18 | **Siapa boleh membatalkan SI, PI, dan PE.** Tidak ada permission-nya. Aturan batal 17 Des 2026 (DOC-25 K9) berlaku untuk dokumen yang punya penyetuju; SI dan PI diverifikasi, bukan disetujui | Cancel belum dibuat. Koreksi SI dan PI lewat nota retur. PE yang salah dibalik lewat vouchernya (`voucher.reverse`), dan layanan yang sama melepas alokasinya |
| 19 | **Kode dan daftar yang belum ada:**<br>• Kode pesan untuk PE yang belum diverifikasi (DOC-12 §10)<br>• Teks pesan semua OPS-VAL<br>• Seri nomor SI, PI, dan PE. CFG-G04 hanya memberi pola umum `XX/{FY}/{MM}/{####}`<br>• Daftar field SCR-37, SCR-38, dan SCR-39<br>• Format cetak faktur dan kuitansi (DOC-22 F-08). Seri kuitansi per PT sudah diputuskan (DOC-25 B3) | Minta kode, teks, dan singkatan seri ke System Analyst. Field layar mengikuti kolom di [data.md](data.md). Cetak menunggu F-08 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
