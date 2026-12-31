# Terbuka: Saldo awal dan tutup buku (M7)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/tutup-buku/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 3 | Perlu status periode selain `OPEN` dan `CLOSED`, misalnya soft close atau tutup per modul? (DOC-06 §14.2 QD-007, masih Open) | Nilai `ACCOUNTING_PERIOD.status` dan pemeriksaan periode saat posting di M3 | M7 | Belum ditetapkan; Finance Controller *(usulan)* |

Nomor 3 tidak menahan pekerjaan. Bangun dengan dua status dulu.

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | CL-09 sampai CL-12 **hanya peringatan**, tidak menahan (K11). Sifatnya dapat diubah di CFG-I11–I14 | Batas umur CL-12 adalah isian. Bila kosong, tampilkan saldo tanpa menilai umurnya (**Usulan**) |
| 2 | Tutup tahun terpisah dari tutup Desember. Sistem menyusun jurnal penutup, lalu Controller memeriksa dan memposting dengan `period.close` (K12, K78, 30 Des 2026). FR-066, R-14.5, R-14.7–R-14.12, DR-035, dan ACC-VAL-049 sudah ditulis, dan GAP-01 ditutup. Tanpa penyetuju kedua: diputuskan tim proyek (K98), terbuka untuk koreksi | Kolom tabel sebelum 15 Januari 2027. Layar Tutup Tahun setelah go-live, sebelum Desember 2027. Akun usulan untuk pajak penghasilan (5310, 5320), cadangan wajib (3210), dan utang dividen (2180) dipakai (K98); kodenya dapat diganti sebelum 1 April 2027. Seri nomor `YC/{FY}/{###}` masih **Usulan** |
| 14 | Utang dan piutang dimuat per faktur, utang karyawan per orang, retensi per kontrak, dan uang muka per vendor atau kontrak (K49, 28 Des 2026). Faktur yang dicicil satu baris per angsuran (K63). Kelebihan bayar pelanggan dimuat total di 2123 (K64, K98). Tabelnya `OPENING_PARTY_LINE` | Data tetap ditagih: PT yang punya faktur dicicil (TA-38) dan kelebihan bayar (TA-39) |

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
| CL-13 | Pembagian bahan bangunan ke unit atau Kawasan | Setelah M16 dan M18 |

Graf DOC-12 §9 tidak menggambar panah M8 ke M7 atau M11 ke M7.

**Saran:** buat satu pemeriksa per kode item. Item yang modulnya belum ada dimatikan di template, bukan dianggap PASS. **Default sementara:** M7 selesai bila CL-01, CL-03, CL-05, dan CL-06 lulus uji. Item lain diuji dengan data seed, lalu diuji ulang di akhir M8, M11, M14, dan M16.

**5. Akun 3900 baru bisa nol setelah M16.** Urutan cut-over menurut DOC-10 §4.5: impor saldo awal GL tanpa akun 1150, lalu Stock Reconciliation Opening (D 1150 / K 3900), lalu 3900 diperiksa nol. Langkah pertama ada di M7. Langkah kedua ada di M16 (FD-39, FR-MD-006). Bila periode cut-over ditutup di antara keduanya, saldo awal stok tidak bisa lagi diposting ke periode itu. Sejak DOC-25 K65, stok dimuat di tahap 1 sebelum transaksi pertama, dan periode Maret 2027 tidak ditutup sebelum tahap 2 selesai dan 3900 diperiksa (R-13.14). Aturan itu belum dijaga sistem: CL-05 hanya peringatan. **Default sementara:** untuk PT yang memakai modul stok, tampilkan peringatan di SCR-15 bila 3900 belum nol.

**19. Saldo awal rinci, biaya awal unit, dan pembeli berjalan memakai tabel yang dibuat setelah M7.** `OPENING_PARTY_LINE` membentuk `PURCHASE_INVOICE`, `SALES_INVOICE`, dan `PAYMENT_ENTRY` (M12). `UNIT_OPENING_COST` memakai unit properti, dan pembeli berjalan membentuk `PROPERTY_SALE` (M18). **Default sementara:** di M7 bangun kerangka impor (unggah, pratinjau, ajukan, setujui, batalkan) dan jenis `GL`. Jenis `PARTY` ditambahkan setelah M12, lalu `BUYER` dan biaya awal unit bersama M18. Semuanya harus lulus uji sebelum migrasi uji 1–5 Maret 2027 (DOC-25 K92).

**6. Amortisasi biaya dibayar di muka belum punya milestone.** Keputusannya ada: otomatis lewat jadwal di sistem (DOC-25 K2, 16 Des 2026). FR di DOC-02 dan entitas jadwal di DOC-06 belum ada (DOC-25 §8). DOC-12 §11.2 menulis "Setelah M7 (belum ada milestone)", sedangkan DOC-17 §10 menaruhnya satu fase dengan M7. Checklist juga tidak punya item "amortisasi periode ini sudah diposting". **Default sementara:** jangan dibangun dulu. Amortisasi dijurnal manual dan diperiksa lewat CL-06.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68 dan §3.69).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 8 | CL-11: sifat dan akun yang dibandingkan | Sudah seragam (17 Des 2026, DOC-25 K11): selisih hanya peringatan. DR-OPS-019 dan FR-IN-008 membandingkan per akun persediaan | DOC-09 FD-14 dan CFG-I13: yang dibandingkan hanya akun 1150 | Peringatan. Bandingkan semua akun persediaan yang dipakai gudang (FR-IN-005), bukan kode 1150 yang ditulis tetap |
| 9 | Urutan di dalam transaksi penutupan | Sudah seragam (17 Des 2026): periode berurutan, item otomatis tidak bisa dikecualikan, CL-07 sampai CL-12 ikut otomatis (FD-14, DOC-07 SD-04 dan SWL-08) | Belum ada jawaban: apakah item otomatis dijalankan ulang di dalam transaksi yang mengunci periode | Dalam satu transaksi: kunci baris periode (DR-008), cek periode sebelumnya, jalankan ulang item otomatis, baru ubah ke `CLOSED`. Baca dari primary, bukan replica (DOC-17 §12.1 no. 3) |
| 11 | Saldo rekening antar-project | DOC-06 DR-021: harus nol per PT per periode dan diperiksa di checklist tutup periode | DOC-09 FD-14 dan DOC-10 §2.I: tidak ada item untuk itu | Minta kode item baru ke System Analyst. Sementara cukup diuji otomatis di CI |
| 12 | Periode sebelum go-live | CFG-C05 dan DOC-10 §4.4 langkah 4: `CLOSED`, diatur di SCR-03 | DOC-09 R-03.3: semua periode baru `OPEN`. FD-14: menutup hanya lewat checklist di SCR-15, termasuk CL-06 dan CL-07 | Izinkan penutupan tanpa checklist hanya untuk periode sebelum saldo awal yang belum punya voucher, dengan alasan dan audit |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 13 | Kolom di template FD-13 dan di tabel impor:<br>• rekening bank, padahal wajib di baris akun bank (R-08.7, DR-023)<br>• PT lawan, padahal wajib di baris akun antar-PT (R-08.8, DR-024)<br>Kolom alasan sudah ada sejak 28–29 Des 2026 (`variance_reason`, `additional_reason`, `overlap_reason`), dan alasan penolakan dibaca dari `WORKFLOW_ACTION_LOG` | Tambah `bank_account_no` dan `counterparty_company_code`, sama dengan nama di payload FD-17 |
| 15 | Kode pesan untuk penolakan akun persediaan di file saldo awal. BR-OPS-028 dan AC-MD-006b memintanya, tetapi OPS-VAL-057 hanya menyebut akun yang wajib dirinci (BR-OPS-038) | Tolak semua akun bertipe `STOCK` bila PT memakai modul stok. Minta System Analyst memperluas OPS-VAL-057 atau memberi kode baru |
| 16 | Di tabel checklist tidak ada tempat untuk: pilihan aktif/nonaktif (CFG-I), batas umur CL-12, dan hasil "tidak berlaku". Tidak ditulis juga bagaimana sistem tahu periode go-live untuk CL-05, dan di mana penjelasan CL-08 disimpan | Tambah `is_active` dan kolom parameter di `CLOSE_CHECKLIST_ITEM`. Periode go-live = periode impor saldo awal pertama. Penjelasan CL-08 masuk ke `note` |
| 17 | Batas pemeriksaan CL-09 dan CL-10. CL-09 tidak menyebut jenis dokumen dan tanggal yang dipakai, padahal dokumen non-GL bebas tanggal (DR-OPS-037). CL-10 hanya menyebut Gagal, padahal repost yang masih Antre atau Berjalan bisa mengubah nilai, dan repost dihentikan bila periodenya sudah tertutup (R-40.7) | CL-09: hanya dokumen yang membentuk GL, dilihat dari `posting_date`. CL-10: FAIL juga bila masih ada repost Antre atau Berjalan |
| 18 | Akibat buka kembali periode: apakah rekonsiliasi bank yang sudah SIGNED harus diulang (R-27.4 hanya mengizinkan buka ulang selama periode `OPEN`), dan apa bukti persetujuannya (SOP-11, **Perlu konfirmasi**) | Rekonsiliasi tetap SIGNED sampai dibuka Treasury Grup. Menutup lagi wajib menjalankan checklist dari awal |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
