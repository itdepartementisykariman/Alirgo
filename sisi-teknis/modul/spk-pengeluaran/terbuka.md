# Terbuka: SPK dan Voucher Pengeluaran (M17)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/spk-pengeluaran/keputusan.md). Kolom **Default sementara** dipakai untuk menulis desain, bukan untuk membangun: seluruh modul **Ditahan** (DOC-12 §9, M17). Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **Desain belum ada.** FR-PU-016–030 belum punya FD dan layar. Entitas DOC-20 §4.6A baru berupa relasi dan daftar atribut utama, "belum boleh dibangun". FR-PU-031 memakai FD-37 dan SCR-52 (DOC-04), tetapi master Jenis Biaya belum dimodelkan | Seluruh modul | M17 | System Analyst |
| 2 | **OQ-WF-01, OQ-WF-02:** persetujuan disimpan di `DOCUMENT_APPROVAL` yang diperluas, atau di modul workflow DOC-24? Tidak ada model yang menampung SPK, Voucher Pengeluaran, dan non-PO dua tingkat (WF-GAP-11) | Semua langkah persetujuan, termasuk "mengetahui" dan verifikasi | M4 | Product Owner, System Analyst, Engineering Lead |
| 3 | **Kapan jurnal per PT dan pasangan antar-PT dibentuk: saat voucher diotorisasi, atau saat Payment Entry?** BR-OPS-031, DOC-24 WFT-08, dan baris `DISBURSEMENT_VOUCHER_ALLOCATION` di DOC-20 §4.6A (16 Des 2026): saat otorisasi. Baris `DISBURSEMENT_VOUCHER` di bagian yang sama dan DOC-12 §11.2 (17 Des 2026): **Perlu konfirmasi** | Kolom posting (`voucher_id`, `integration_message_id`, `posting_version`) dan kunci idempotensi. Pola DOC-12 §6.7 berlaku untuk kedua pilihan | Sebelum DDL M17 | System Analyst, Finance, Accounting |
| 4 | **OQ-PRC-08, OQ-WF-10:** apa jabatan resmi Bu Meta, apakah DBO ikut menyetujui SPK di sistem atau hanya menandatangani fisik, dan apakah penyetuju berurutan atau bersamaan? Sementara berurutan (A-WF-04). Persetujuan bersamaan butuh fitur yang belum ada di rancangan workflow | Role `SPK_APPROVER`, template WFT-SPK | M17 | Procurement, Product Owner |
| 5 | **OQ-WF-11: berapa kali satu pembayaran diperiksa?** Faktur sudah diverifikasi Accounting, dan R-33.7 (12 Des 2026) menyatakan verifikasi itu tidak diulang. FR-PU-021 (15 Des 2026) memverifikasinya lagi di voucher. Payment Entry lalu masih bisa kena persetujuan WFT-01, dan verifikasi lagi bila tidak ada faktur terverifikasi | Hubungan voucher dengan Payment Entry. Usulan DOC-24: Payment Entry dari voucher yang sudah diotorisasi tidak diverifikasi lagi | M17 | Finance, Accounting |
| 6 | **TA-14, OQ-WF-09:** SPV pengaju dipetakan ke role apa, dan apakah langkah DBO berlaku untuk pengajuan HO tanpa BU/project? Template WFT-05 tidak bisa diterbitkan sebelum ini dijawab (WF-VAL-006) | Pengeluaran jenis biaya (FR-PU-031) | M17 | Finance, HR/Organisasi |
| 7 | **TA-09, HD-07:** apa daftar jenis biaya, akun defaultnya, dan bukti wajibnya? | Master Jenis Biaya dan FR-PU-031 | M17 | Finance, Accounting |
| 8 | **TA-06:** apakah SPK memakai retensi, berapa persen, dan kapan dilepas? Slot akun 2165 sudah disiapkan (kode usulan) | Perhitungan termin dan BAST | M17 | Finance, Accounting |
| 9 | **TA-12, HD-10:** di level mana RAB dikontrol, dan dari mana angkanya masuk? Belum ada entitas anggaran. Sifatnya sudah diputuskan: peringatan saja | FR-PU-030 (P1) | M17 | Manajemen, PM, Finance |

## 2. Ketergantungan antar-milestone

**10. Sebagian isi M17 milik dokumen lain.** FR-PU-016–020 mengubah Purchase Request, PO, penerimaan, dan master harga. Usulan pemindahannya ada di [terbuka 4 Pembelian](../pembelian/terbuka.md#2-ketergantungan-antar-milestone). Sebaliknya, M17 membutuhkan:

| Dibutuhkan | Dari |
|---|---|
| Purchase Request jenis SPK. DOC-20 `material_request_type` belum memuatnya | [Pembelian](../pembelian/terbuka.md#3-pertentangan-antar-dokumen), nomor 12 |
| Faktur jasa, uang muka (FR-PU-007), dan Payment Entry | [Faktur dan pembayaran](../faktur-pembayaran/spec.md) |
| Pasangan jurnal antar-PT (FD-30) | [Voucher](../voucher/spec.md) |
| Layar Belanja Langsung SCR-52 | [Pembelian](../pembelian/spec.md) |

Selama M17 belum ada, pembayaran M14 berjalan tanpa Voucher Pengeluaran. Saat M17 aktif, tentukan mulai tanggal berapa voucher wajib, supaya tagihan lama tidak tertahan.

**11. Sewa dibayar di muka butuh amortisasi otomatis yang belum punya milestone.** DOC-25 K2 memutuskan amortisasi bulanan otomatis dari akun 1170 (usulan). FR, entitas jadwal, dan job-nya belum ada (DOC-12 §11.2: setelah M7). **Default sementara:** catat ke 1170 dan amortisasi dengan jurnal manual.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 12 | Faktur termin SPK tanpa penerimaan | DOC-18 §5.3A: faktur jasa langsung dari tagihan, D 5110 / K 2110 | FR-PU-011 dan AC-PU-011b: bila CFG-PU08 = Ya (default, 7 Des 2026), faktur non-stok tanpa PR ditolak. Keduanya juga mengacu ke PO, sedangkan SPK tidak punya PO | Faktur termin merujuk Opname Progres dan dikecualikan dari CFG-PU08. `PURCHASE_INVOICE_ITEM` perlu rujukan ke opname |
| 13 | Akun uang muka kontraktor | FR-PU-007, DOC-18 §5.3A: 1160, **Perlu konfirmasi** | DOC-26 OQ-PRC-10 dan DOC-25 §5.2 (16 Des 2026): akun terpisah 1161 | 1161, lewat akun default per peran. Kodenya menunggu workshop COA (TA-01) |
| 14 | Biaya yang dibayar lewat transfer | FD-37, SOP-30 langkah 3: sumber dana hanya kas kecil atau uang pribadi | DOC-25 B6, FR-PU-031, DOC-22 §B.3: ditambah transfer. AC-PU-031a membentuk K 1112.nn saat disetujui, padahal uang baru keluar setelah voucher diotorisasi dan Payment Entry dibuat | Tambah sumber dana Transfer. Kredit bank hanya dibentuk Payment Entry, supaya tidak tercatat dua kali. Akun lawan sebelum dibayar minta ditetapkan Accounting |
| 15 | Voucher penggantian non-PO: perlu diketahui Kepala Procurement? | DOC-24 WFT-08, DOC-07, SOP-30 langkah 7 (16 Des 2026, **Usulan**): tidak, langsung ke Accounting | FR-PU-021, DOC-18 §10.2, Kartu P2P kartu B: ya, untuk semua voucher | Tanpa langkah itu. Pengajuannya sudah disetujui SPV dan DBO, atau Kepala Procurement untuk barang |
| 16 | Kapan 3 pembanding wajib untuk SPK | CFG-PU11, OPS-VAL-040: bila vendor belum terdaftar | DOC-18 §5.3A: bila cabang tidak merekomendasikan vendor | Ikuti CFG-PU11. Rekomendasi cabang tidak menghapus syarat pembanding, karena negosiasi oleh pusat dibuat untuk mencegah kolusi (DOC-26 S-02) |
| 17 | Pasal mutlak SPK | DOC-26 S-04, FR-PU-024, DOC-18 §3.2: tidak bisa diubah siapa pun; `spk.clause_override` hanya untuk pasal fleksibel | DOC-20 §4.6A: pasal mutlak tidak bisa diubah **tanpa** `spk.clause_override` | Terkunci untuk semua orang |
| 18 | Nama status dan rujukan | DOC-18 (BR-OPS-026): Menunggu Otorisasi, Diotorisasi, Dibayar Sebagian, Dibayar | DOC-24 WFT-08: Pending Approval, Approved, tanpa status bayar. DOC-20 §4.6A merujuk FR-PU-022 untuk verifikasi vendor dan FR-PU-025 untuk opname, seharusnya FR-PU-023 dan FR-PU-026 | Persetujuan memakai nama DOC-24. Status bayar turunan dari Payment Entry. Nomor FR ikut DOC-18 |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 19 | **DP SPK tidak punya jalan keluar.** FR-PU-026 membolehkan termin dengan DP, tetapi voucher SPK tanpa Opname Progres ditolak (OPS-VAL-042, AC-PU-021b), dan tagihan di atas progres × nilai SPK ditolak (OPS-VAL-044). Sebelum pekerjaan mulai, progresnya nol. `source_type` voucher juga tidak memuat uang muka. Rumus potongan DP per termin belum ada, hanya kata "proporsional" (DOC-10 akun 1161) | Jenis voucher **uang muka SPK** tersendiri: lampiran SPK bertanda tangan, dibatasi persentase DP di SPK, tanpa cek progres. Potongan per termin = persentase DP × nilai termin |
| 20 | Akhir yang tidak normal:<br>• Status `Terminated` ada di DOC-18, tetapi tidak ada aturan siapa, kapan, dan bagaimana sisa DP atau termin<br>• Addendum kurang yang membuat nilai SPK di bawah termin yang sudah dibayar<br>• Pembatalan voucher yang sudah diotorisasi. WFT-08 hanya membatalkan dari Draft dan Rejected | Jangan buat aksi Terminate dulu. Tolak addendum yang nilainya di bawah total termin. Pembatalan voucher harus membalik jurnal semua PT bersamaan (DOC-12 §6.7) |
| 21 | Potongan PPh jasa kontraktor. Sistem tidak mencatat PPh saat go-live dan utangnya dijurnal manual (DOC-25 K1). Belum ditulis bagaimana faktur lunas bila yang ditransfer sudah dipotong PPh | Minta contoh perhitungan ke Accounting sebelum menulis FD pembayaran termin |
| 22 | Bahan dari bisnis yang belum diterima: template SPK (pasal mutlak dan fleksibel), form verifikasi vendor, template Opname Progres (DOC-26 T-04), kolom template Voucher Pengeluaran (OQ-PRC-07). Nomor SPK, addendum, BAST, dan voucher belum punya pola. Masa berlaku hasil verifikasi vendor belum ditentukan, begitu pula cakupannya: satu PT atau seluruh grup | Seri per PT di `NUMBERING_SERIES` (DOC-25 B3). Verifikasi berlaku untuk seluruh grup, karena pemasok adalah master grup (R-34.1), tanpa kedaluwarsa |
| 23 | Kolom untuk non-PO belum ada di `PURCHASE_INVOICE`: jenis (`expense_kind` di WFT-05), jenis biaya, nomor kontrak, dan periode. Nomor kontrak berupa teks, sehingga salah ketik lolos dari OPS-VAL-046 (DOC-25 K1) | Bandingkan jenis biaya + nomor kontrak + periode setelah nomornya dirapikan (huruf besar, tanpa spasi dan tanda baca). Peringatkan bila jenis biaya dan periodenya sama tetapi nomornya hanya mirip |
| 24 | Isi ulang kas kecil lewat voucher (FR-PU-012). Satu voucher = satu tagihan, sedangkan isi ulang mencakup banyak nota. Model kas kecil cabang ditahan (TA-18, HD-11) | Jangan dibangun. Go-live memakai jurnal kas-bank biasa |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
