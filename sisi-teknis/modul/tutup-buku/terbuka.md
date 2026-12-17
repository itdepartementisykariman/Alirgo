# Terbuka: Saldo awal dan tutup buku (M7)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/tutup-buku/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | CL-09, CL-10, dan CL-11 menahan penutupan atau hanya peringatan? Berapa batas umur "lama" untuk CL-12? Itemnya ditetapkan 7 Des 2026, sifatnya masih usulan (FD-14, CFG-I11–I14) | Isi default template checklist untuk PT yang memakai modul operasional. CL-12 tidak bisa dihitung tanpa batas umur | M16 | Controller |
| 2 | Bagaimana tahun buku ditutup? Jurnal penutup laba rugi ke laba ditahan belum punya FR (GAP-01). R-14.5 memberi syarat tutup fiscal year, tetapi tidak ada tombol, layar, atau permission untuk menjalankannya | Tutup fiscal year, jurnal penutup, dan Neraca tahun kedua ([laporan, terbuka 18](../laporan/terbuka.md#4-yang-belum-ada-di-dokumen)) | Setelah M7 (DOC-12 §11.2), paling lambat tutup tahun buku pertama | Finance, Product Owner |
| 3 | Perlu status periode selain `OPEN` dan `CLOSED`, misalnya soft close atau tutup per modul? (DOC-06 §14.2 QD-007, masih Open) | Nilai `ACCOUNTING_PERIOD.status` dan pemeriksaan periode saat posting di M3 | M7 | Belum ditetapkan; Finance Controller *(usulan)* |

Nomor 1 dan 2 tidak menahan alur dasar tutup dan buka kembali. Untuk nomor 3, bangun dengan dua status dulu.

## 2. Ketergantungan antar-milestone

**4. Sebagian besar checklist memeriksa data yang belum ada saat M7 dibangun.**

| Item | Data berasal dari | Bisa diuji penuh |
|---|---|---|
| CL-01, CL-03, CL-06 | Voucher, approval, dan Trial Balance | Di M7 |
| CL-05 | Voucher OPENING | Di M7 untuk saldo awal GL. Lengkap setelah M16 (butir 5) |
| CL-02, CL-04 | Pesan dan rekonsiliasi integrasi | Setelah M8 |
| CL-07, CL-08 | Rekonsiliasi bank dan rekening bersama | Setelah M11 |
| CL-09 | Dokumen penjualan, pembelian, dan stok | Setelah M13, M14, dan M15 |
| CL-10, CL-11 | Repost dan nilai persediaan dibanding GL | Setelah M16 |
| CL-12 | Saldo penampung 2150 dan 2155 | Setelah M14 |

Graf DOC-12 §9 tidak menggambar panah M8 ke M7 atau M11 ke M7.

**Saran:** buat satu pemeriksa per kode item. Item yang modulnya belum ada dimatikan di template, bukan dianggap PASS. **Default sementara:** M7 selesai bila CL-01, CL-03, CL-05, dan CL-06 lulus uji. Item lain diuji dengan data seed, lalu diuji ulang di akhir M8, M11, M14, dan M16.

**5. Akun 3900 baru bisa nol setelah M16.** Urutan cut-over menurut DOC-10 §4.5: impor saldo awal GL tanpa akun 1150, lalu Stock Reconciliation Opening (D 1150 / K 3900), lalu 3900 diperiksa nol. Langkah pertama ada di M7. Langkah kedua ada di M16 (FD-39, FR-MD-006). Bila periode cut-over ditutup di antara keduanya, saldo awal stok tidak bisa lagi diposting ke periode itu. CL-05 tidak mencegahnya karena tidak menahan. **Default sementara:** untuk PT yang memakai modul stok, tampilkan peringatan di SCR-15 bila 3900 belum nol.

**6. Amortisasi biaya dibayar di muka belum punya milestone.** Keputusannya ada: otomatis lewat jadwal di sistem (DOC-25 K2, 16 Des 2026). FR di DOC-02 dan entitas jadwal di DOC-06 belum ada (DOC-25 §8). DOC-12 §11.2 menulis "Setelah M7 (belum ada milestone)", sedangkan DOC-17 §10 menaruhnya satu fase dengan M7. Checklist juga tidak punya item "amortisasi periode ini sudah diposting". **Default sementara:** jangan dibangun dulu. Amortisasi dijurnal manual dan diperiksa lewat CL-06.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Saldo 3900 yang belum nol | DOC-09 FD-14 CL-05 dan CFG-I05: tidak menahan penutupan | DOC-09 R-13.3 dan R-39.7, CFG-M02 (Ditetapkan 7 Des 2026), BR-OPS-028: wajib nol setelah cut-over. DOC-22 §B.5 dan §C.2 memasukkan 3900 dan saldo 2150/2155 lama ke "Checklist blocking" | Ikuti FD-14: tidak menahan, dengan peringatan. Sifatnya bisa diubah di template |
| 8 | CL-11: sifat dan akun yang dibandingkan | DOC-20 DR-OPS-019 dan DOC-12 §10: selisih menahan. DR-OPS-019 dan FR-IN-008 membandingkan per akun persediaan | DOC-09 FD-14 dan CFG-I13: menahan masih **Perlu konfirmasi**, dan yang dibandingkan hanya akun 1150 | Menahan. Bandingkan semua akun persediaan yang dipakai gudang (FR-IN-005), bukan kode 1150 yang ditulis tetap |
| 9 | Urutan pemeriksaan saat menutup | DOC-07 SD-04: item blocking dicek sebelum periode dikunci, tanpa cek periode sebelumnya. SWL-08 hanya menjalankan CL-01 sampai CL-05. Keduanya menulis "terima pengecualian" tanpa batas | DOC-09 FD-14: CL-01–CL-05 dan CL-07–CL-12 otomatis. R-14.1: item otomatis tidak bisa dikecualikan. R-14.2: periode harus berurutan | Dalam satu transaksi: kunci baris periode (DR-008), cek periode sebelumnya, jalankan ulang item otomatis, baru ubah ke `CLOSED`. Baca dari primary, bukan replica (DOC-17 §12.1 no. 3) |
| 10 | Dimensi di saldo awal akun Neraca | CFG-M03: cukup per akun | DOC-10 §3.7, R-08.5, BR-017: project wajib di setiap baris dan batch seimbang per project. DOC-25 A4 (16 Des 2026, standar sementara): Cabang wajib di semua baris | Tolak baris tanpa project (ACC-VAL-010) dan batch yang tidak seimbang per project (ACC-VAL-034). Dimensi wajib lain mengikuti pengaturan PT |
| 11 | Saldo rekening antar-project | DOC-06 DR-021: harus nol per PT per periode dan diperiksa di checklist tutup periode | DOC-09 FD-14 dan DOC-10 §2.I: tidak ada item untuk itu | Minta kode item baru ke System Analyst. Sementara cukup diuji otomatis di CI |
| 12 | Periode sebelum go-live | CFG-C05 dan DOC-10 §4.4 langkah 4: `CLOSED`, diatur di SCR-03 | DOC-09 R-03.3: semua periode baru `OPEN`. FD-14: menutup hanya lewat checklist di SCR-15, termasuk CL-06 dan CL-07 | Izinkan penutupan tanpa checklist hanya untuk periode sebelum saldo awal yang belum punya voucher, dengan alasan dan audit |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 13 | Kolom di template FD-13 dan di tabel impor:<br>• rekening bank, padahal wajib di baris akun bank (R-08.7, DR-023)<br>• PT lawan, padahal wajib di baris akun antar-PT (R-08.8, DR-024)<br>• alasan impor kedua (R-13.4) dan alasan penolakan (SOP-09 langkah 6) | Tambah `bank_account_no` dan `counterparty_company_code`, sama dengan nama di payload FD-17. Tambah kolom alasan di `OPENING_BALANCE_IMPORT` |
| 14 | Rincian saldo awal piutang dan utang. DOC-25 §3 no. 7 menyebut FD-13 untuk Neraca, piutang, dan utang beserta umurnya. Template FD-13 tidak punya kolom pihak, nomor faktur, atau jatuh tempo, sedangkan laporan umur piutang (RPT-OPS-09) dihitung dari `PAYMENT_SCHEDULE` | Impor total per akun. Rincian per faktur menunggu jawaban Accounting |
| 15 | Penolakan akun persediaan di file saldo awal. BR-OPS-028 dan AC-MD-006b memintanya, tetapi FD-13 tidak punya aturan dan kode pesannya | Tolak semua akun bertipe `STOCK` bila PT memakai modul stok. Minta kode pesan baru, jangan membuat sendiri |
| 16 | Di tabel checklist tidak ada tempat untuk: pilihan aktif/nonaktif (CFG-I), batas umur CL-12, dan hasil "tidak berlaku". Tidak ditulis juga bagaimana sistem tahu periode go-live untuk CL-05, dan di mana penjelasan CL-08 disimpan | Tambah `is_active` dan kolom parameter di `CLOSE_CHECKLIST_ITEM`. Periode go-live = periode impor saldo awal pertama. Penjelasan CL-08 masuk ke `note` |
| 17 | Batas pemeriksaan CL-09 dan CL-10. CL-09 tidak menyebut jenis dokumen dan tanggal yang dipakai, padahal dokumen non-GL bebas tanggal (DR-OPS-037). CL-10 hanya menyebut Gagal, padahal repost yang masih Antre atau Berjalan bisa mengubah nilai, dan repost dihentikan bila periodenya sudah tertutup (R-40.7) | CL-09: hanya dokumen yang membentuk GL, dilihat dari `posting_date`. CL-10: FAIL juga bila masih ada repost Antre atau Berjalan |
| 18 | Akibat buka kembali periode: apakah rekonsiliasi bank yang sudah SIGNED harus diulang (R-27.4 hanya mengizinkan buka ulang selama periode `OPEN`), dan apa bukti persetujuannya (SOP-11, **Perlu konfirmasi**) | Rekonsiliasi tetap SIGNED sampai dibuka Treasury Grup. Menutup lagi wajib menjalankan checklist dari awal |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
