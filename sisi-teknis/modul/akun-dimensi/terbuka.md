# Terbuka: Akun, Cost Center, dimensi, dan penomoran (M2, M6)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Accounting juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/akun-dimensi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **Unit Bisnis memakai node BU di `ORG_UNIT` atau master tersendiri? Apakah Master Cabang perlu tingkat Area?** (DOC-25 TA-17, HD-08). Ikut menunggu: `fieldname` dimensi Cabang (DOC-06 MC-12), serta apakah Cabang masuk template schema dan grain `ACCOUNT_BALANCE` (DOC-12 §11.2) | Dimensi Cabang dan Unit Bisnis. `fieldname` tidak bisa diubah setelah disimpan, jadi jangan dibuat dulu di data nyata | M6. Untuk Cabang M3, lihat butir 5 | Finance + Accounting + System Analyst |
| 2 | Master apa saja yang boleh menjadi `reference_entity`? (QD-009, GAP-06) | Pilihan **Master referensi** di SCR-06. CFG-F03 baru berupa usulan: Master Cabang, `ORG_UNIT`, Master Cost Center, Master Unit Bisnis | M6 | Finance + Data Owner |
| 3 | Template PT grup disimpan sebagai tabel template atau sebagai satu Company acuan? (QD-016) FR-008 (P0) meminta akun baru ditambah di COA grup lalu disalin ke semua PT, tetapi tempat COA grup, layar penyalinannya, perlakuan bila kode sudah dipakai di sebuah PT, dan kriteria ujinya belum ada | Tambah akun untuk semua PT sekaligus (FR-008, R-04.6) | M2 untuk penyalinan, M9 untuk PT baru | Tech Lead *(usulan)* |
| 4 | Daftar akun final dari workshop COA (TA-01). Semua kode dan nama akun berstatus **Usulan**. Sembilan slot di DOC-25 §5.2 disetujui 16 Des 2026 hanya fungsinya | Data awal dan uji, **bukan kode program** (DOC-12 §11.4). Jangan menulis kode akun di kode program (DOC-12 §4 no. 22) | Muat data awal | Finance + Accounting |

## 2. Ketergantungan antar-milestone

**5. Dimensi wajib sudah dibutuhkan di M3, padahal FD-06 baru ada di M6.**

| Kebutuhan | Dipakai di | Tersedia di |
|---|---|---|
| Kolom dan validasi `project` di setiap baris (DR-022, FR-042) | M3 | Kolom ikut template schema (DOC-06 §5.3.5), master `ORG_UNIT` dari M9, tabel `DIMENSION_*` dari M6 |
| Cabang wajib di semua baris (DOC-25 A4) | M3 | M6, setelah butir 1 terjawab |
| Kolom dimensi di `VOUCHER_LINE` dan `GL_ENTRY` | M6 | M3 |
| Kolom dimensi di `OPENING_BALANCE_IMPORT_LINE` | M6 | M7 |

DOC-12 §9 menempatkan M6 setelah M2 tanpa kaitan ke M3. DOC-17 §10 mengusulkan M6 paling lambat bersamaan dengan M3, tetapi menyatakan DOC-12 yang berlaku bila urutannya berbeda.

**Saran:** bangun `DIMENSION_DEFINITION`, `DIMENSION_COMPANY_SETTING`, dan validasi wajib di M3. Sisakan provisioning kolom saat runtime dan Dimension Filter untuk M6. **Default sementara:** di M3 hanya `project` yang wajib. Saat tabel target baru dibuat (M7), migrasinya ikut menambahkan kolom semua dimensi yang sudah `PROVISIONED`.

**6. Penjelajah COA (FD-31, P1) tidak punya milestone.** FD ini ada di peta modul DOC-12 §5, tetapi tidak disebut di DOC-12 §9. DOC-17 §10 hanya menaruhnya di Fase 3. Saldonya butuh `ACCOUNT_BALANCE` (M3), General Ledger SCR-16 (M5), dan struktur organisasi beserta scope baca (M9, M10).

**Saran:** jadwalkan bersama M10. **Default sementara:** di M2, SCR-04 menampilkan pohon dan tabel akun tanpa kolom saldo dan tanpa slicer.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Memindah induk dan menghapus akun | FR-008, DOC-25 §5.2 (16 Des 2026): akun yang sudah bertransaksi tidak boleh diubah induknya. DOC-06 MC-05: master tidak dihapus fisik | DOC-09 R-04.1: hanya dilarang pindah ke induk dengan root type berbeda. R-04.4: akun tanpa referensi boleh dihapus | Ikuti FR-008 karena lebih baru. Jangan buat tombol hapus, cukup nonaktifkan |
| 8 | Asal dan kewajiban dimensi `project` | DOC-06 §5.3.5 dan D-10: bagian template schema, tidak dibuat atau dinonaktifkan admin, wajib untuk akun Neraca dan Laba Rugi. Sama dengan FR-042 dan catatan di DOC-10 §2.F | DOC-10 §4.2 langkah A6 dan DOC-11 SOP-03: admin membuat Project di SCR-06. CFG-F06: Neraca tidak wajib. DOC-10 §5.7: Project opsional | Ikuti DOC-06. CFG-F06 hanya berlaku untuk dimensi selain `project` dan Cabang. Uji AC-038a dengan dimensi lain |
| 9 | Cost Center dan Cabang sebagai dimensi | DOC-25 A4, CFG-F01, CFG-F03: Cost Center termasuk daftar dimensi; nilai Cabang dari Master Cabang | DOC-06 §5.3.1, BR-008: Cost Center kolom tetap `cost_center_id` dengan aturan sendiri. DOC-11 SOP-03, DOC-10 §3.3 dan §5.7: Branch memakai Nilai Dimensi Generik | Cost Center tidak dibuat sebagai `DIMENSION_DEFINITION` dan tidak dihitung dalam batas 15. `branch` generik hanya untuk data uji, karena pindah ke Master Cabang berarti memetakan ulang nilai dan FK |
| 10 | Nilai yang ditetapkan 7 Des 2026 tetapi masih tertulis terbuka | DOC-10 CFG-F08: maksimal 15 dimensi aktif. CFG-G04: pattern per tipe voucher. Keduanya **Ditetapkan** | DOC-06 D-01b, QD-013, §9.2, BR-010, dan DOC-12 §11.2: **Perlu konfirmasi** (batas 15–20) | Pakai nilai DOC-10 sebagai parameter, bukan konstanta di kode |
| 11 | Indeks kolom dimensi | DOC-06 §5.3.2: dibuat di dalam transaksi DDL yang sama dengan kolomnya | DOC-06 §6, DOC-12 §6.3: `CREATE INDEX CONCURRENTLY` di luar transaksi; per partisi bila tabelnya terpartisi | Ikuti DOC-12 §6.3. `PROVISIONED` setelah kolom dan indeks selesai. Bila indeks gagal, kolom tetap ada dan **Coba lagi** melanjutkan dari indeks |
| 12 | Kapan nomor dokumen operasional diambil, dan cakupan uniknya | DOC-20 QD-OPS-11 (ditutup 7 Des 2026), CFG-SL05: `ON_SAVE` untuk Quotation, SO, PO, MR. DR-OPS-007: unik per (`company_id`, `series_id`) | DOC-18 BR-OPS-027, DOC-24 D-WF-09 (Usulan): saat submit. DOC-20 §6.1, DOC-17 §5.4: unik per (`company_id`, `document_number`) | Ikuti QD-OPS-11, diatur per series. Janji tanpa celah hanya berlaku untuk `ON_POST`. Pasang unique per Company |
| 13 | Kode akun contoh | DOC-10 §2.D.1: `1112.nn` Bank, 1120 Piutang usaha, 5120 Harga pokok penjualan, 3900, 5240 | DOC-11 SOP-02 dan DOC-10 §5.5 (data UAT, sengaja dibiarkan): 1120 Bank, 5120 Beban Sewa, 3190, 5190 | Seed dari DOC-10 §2.D.1, yang sudah memuat sembilan slot baru; DOC-16 §4.2 belum. CMP-A1 hanya untuk skrip UAT |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 14 | Kolom `group_account_code`, `is_intercompany`, `system_role`, dan `account_currency` ada di DOC-06 §5.3, tetapi tidak ada di daftar field SCR-04. Padahal R-04.6 mewajibkan pemetaan akun lokal dan R-04.8 memakai dua penanda itu | Tampilkan `group_account_code` (wajib untuk akun lokal) dan `is_intercompany`. `system_role` hanya baca. `account_currency` disembunyikan (AD-004) |
| 15 | Baris `1112` sebagai akun grup belum ada di tabel DOC-10 §2.D.1, dan 2120 masih Posting walau direncanakan menjadi grup (TA-16). Grup/Posting terkunci setelah ada transaksi (R-04.1) | Seed `1112` dan 2120 sebagai grup. Uang muka non-properti memakai 2123, kode usulan di TA-16 |
| 16 | `NUMBERING_SERIES` dan SCR-08 hanya mengenal tipe voucher. Quotation, Sales Order, Material Request, dan Purchase Order tidak membentuk voucher. Delivery Note butuh dua nomor: nomor dokumen (CFG-SL05) dan nomor voucher (CFG-G04). Daftar kode tipe voucher untuk modul operasional juga belum ada; CFG-G04 masih menulis `XX` | Tambah kolom `document_type`. Tepat satu dari `voucher_type_id` atau `document_type` terisi. Di M2 cukup JOURNAL, OPENING, REVERSAL |
| 17 | Format nomor Purchase Request dan PO (CFG-PU05, FR-PU-020) tidak bisa dibentuk dengan token yang ada: tidak ada token kode cabang, contohnya `001/7/PR/GKJ/2026` memakai bulan satu digit, reset-nya tidak disebut, dan nomor PO diturunkan dari PR. Format final menunggu OQ-PRC-04 | M2 hanya membangun token di FD-07, dengan daftar token yang mudah ditambah. Nomor PR dan PO dikerjakan di [pembelian](../pembelian/terbuka.md) |
| 18 | Tidak ada aturan yang mencocokkan pattern dengan reset. Reset MONTHLY tanpa `{MM}`, atau FISCAL_YEAR tanpa `{FY}`, menghasilkan nomor ganda dan melanggar VN-001. Perilaku saat counter melebihi jumlah digit juga tidak disebut | Tolak saat simpan. Counter yang melebihi digit tetap lanjut tanpa dipotong |
| 19 | FR-011 (P0) menyebut dimensi wajib menurut **periode**, tetapi modelnya hanya punya tanggal berlaku (DOC-06 §13, Perlu konfirmasi) | Cukup `effective_from` dan `effective_to` |
| 20 | Kode pesan belum ada untuk: mengubah field akun yang terkunci (R-04.1), menonaktifkan grup yang masih punya anak aktif (R-04.2), mengganti reset di tengah periode (R-07.4), melebihi batas dimensi (R-06.9), format dan kedalaman kode (CFG-D02, CFG-D03, CFG-E03). Teks ACC-VAL-027 menyebut prioritas, padahal Dimension Filter tidak punya prioritas | Minta kode baru ke System Analyst. Jangan membuat kode sendiri |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Sumber daftar `fieldname` yang dicadangkan: daftar tetap, atau dibaca dari kolom nyata di tabel target. DOC-06 hanya memberi contoh yang diakhiri "dll." | M6 | DOC-06 D-01d |
| Cara menjumlahkan saldo akun grup: query rekursif atau tabel turunan. DOC-09 menyebut gaya nested set, sedangkan `ACCOUNT` hanya punya `parent_account_id` | M5 | DOC-09 FD-04, DOC-06 §5.3 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
