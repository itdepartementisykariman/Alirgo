# Terbuka: Akun, Cost Center, dimensi, dan penomoran (M2, M6)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Accounting juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/akun-dimensi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 2 | Master apa saja yang boleh menjadi `reference_entity`? (QD-009, GAP-06) | Pilihan **Master referensi** di SCR-06. CFG-F03 baru berupa usulan: `ORG_UNIT` dan Master Cost Center (Cabang dan Unit Bisnis memakai `ORG_UNIT`, DOC-25 K27) | M6 | Finance + Data Owner |
| 3 | Template PT grup disimpan sebagai tabel template atau sebagai satu Company acuan? (QD-016) FR-008 (P0) meminta akun baru ditambah di COA grup lalu disalin ke semua PT, tetapi tempat COA grup, layar penyalinannya, perlakuan bila kode sudah dipakai di sebuah PT, dan kriteria ujinya belum ada | Tambah akun untuk semua PT sekaligus (FR-008, R-04.6) | M2 untuk penyalinan, M9 untuk PT baru | Tech Lead *(usulan)* |
| 4 | Koreksi Accounting atas daftar akun (TA-01). Kode dan nama usulannya **sudah dipakai**, diputuskan tim proyek 31 Des 2026 (DOC-25 K98) dan terbuka untuk koreksi. Workshop COA 20 dan 27 Januari 2027, daftar final 3 Februari | Tidak menahan kode. Pakai DOC-10 §2.D.1 sebagai seed, dan **jangan menulis kode akun di kode program** (DOC-12 §4 no. 22, §11.4) | Sebelum saldo awal dimuat, 1 April 2027 | Finance + Accounting |

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 12 | Nomor dokumen operasional unik per PT, bukan per seri (K98, DR-OPS-007) | Pasang unique `(company_id, document_number)` |
| 17 | Format nomor Purchase Request dan PO sudah punya token: `{M}`, `{BRANCH}`, `{SOURCE}`, `{SPLIT}`. Urutannya per PT dan cabang, mulai ulang tiap tahun buku (K90, K98; VN-009, VN-010). Diputuskan tim proyek, terbuka untuk koreksi (OQ-PRC-04, TA-57) | Tabel DOC-06 §9.2 masih menulis reset-nya "Perlu konfirmasi"; ikuti VN-010. Nomornya dipakai di [pembelian](../pembelian/spec.md) |
| – | 2120 menjadi akun grup. Uang muka pelanggan non-properti dan kelebihan bayar memakai 2123 dengan peran `ADVANCE_RECEIVED` (K98, TA-16). Bagian lama butir 15 | Harus benar sebelum saldo awal dimuat, karena Grup/Posting terkunci setelah ada transaksi (R-04.1) |
| – | Perlu tidaknya approval per tipe voucher diatur di SCR-59, dan SCR-08 hanya menampilkannya (K73) | `VOUCHER_TYPE.requires_approval` diisi dari versi alur yang berlaku |

## 2. Ketergantungan antar-milestone

**5. Dimensi wajib sudah dibutuhkan di M3, padahal FD-06 baru ada di M6.**

| Kebutuhan | Dipakai di | Tersedia di |
|---|---|---|
| Kolom dan validasi `project` di setiap baris (DR-022, FR-042) | M3 | Kolom ikut template schema (DOC-06 §5.3.5), master `ORG_UNIT` dari M9, tabel `DIMENSION_*` dari M6 |
| Kolom dimensi di `VOUCHER_LINE` dan `GL_ENTRY` | M6 | M3 |
| Kolom dimensi di `OPENING_BALANCE_IMPORT_LINE` | M6 | M7 |

DOC-12 §9 menempatkan M6 setelah M2 tanpa kaitan ke M3. DOC-17 §10 mengusulkan M6 paling lambat bersamaan dengan M3, tetapi menyatakan DOC-12 yang berlaku bila urutannya berbeda.

**Saran:** bangun `DIMENSION_DEFINITION`, `DIMENSION_COMPANY_SETTING`, dan validasi wajib di M3. Sisakan provisioning kolom saat runtime dan Dimension Filter untuk M6. **Default sementara:** di M3 hanya `project` yang wajib. Saat tabel target baru dibuat (M7), migrasinya ikut menambahkan kolom semua dimensi yang sudah `PROVISIONED`.

**6. Penjelajah COA (FD-31, P1) tidak punya milestone.** FD ini ada di peta modul DOC-12 §5, tetapi tidak disebut di DOC-12 §9. DOC-17 §10 hanya menaruhnya di Fase 3. Saldonya butuh `ACCOUNT_BALANCE` (M3), General Ledger SCR-16 (M5), dan struktur organisasi beserta scope baca (M9, M10).

**Saran:** jadwalkan bersama M10. **Default sementara:** di M2, SCR-04 menampilkan pohon dan tabel akun tanpa kolom saldo dan tanpa slicer.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Menghapus akun yang belum pernah dipakai | R-04.4: akun tanpa referensi boleh dihapus | DOC-06 MC-05: master tidak dihapus fisik | Jangan buat tombol hapus, cukup nonaktifkan. Memindah induk akun bertransaksi sudah jelas dilarang (R-04.1, FR-008) |
| 9 | Cost Center sebagai dimensi | DOC-25 A4, CFG-F01: Cost Center termasuk daftar dimensi. Cabang bukan dimensi lagi (DOC-25 K27) | DOC-06 §5.3.1, BR-008: Cost Center kolom tetap `cost_center_id` dengan aturan sendiri. DOC-11 SOP-03, DOC-10 §3.3 dan §5.7: Branch memakai Nilai Dimensi Generik | Cost Center tidak dibuat sebagai `DIMENSION_DEFINITION` dan tidak dihitung dalam batas 15. Contoh `branch` generik di DOC-10 dan DOC-11 hanya untuk data uji |
| 13 | Kode akun contoh | DOC-10 §2.D.1: `1112.nn` Bank, 1120 Piutang usaha, 5120 Harga pokok penjualan, 3900, 5240 | DOC-11 SOP-02 dan DOC-10 §5.5 (data UAT, sengaja dibiarkan): 1120 Bank, 5120 Beban Sewa, 3190, 5190 | Seed dari DOC-10 §2.D.1, yang sudah memuat akun tambahan K98. DOC-09 FD-04 masih merujuk DOC-16 §4.2, yang belum memuatnya. CMP-A1 hanya untuk skrip UAT |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 14 | Kolom `group_account_code`, `is_intercompany`, `system_role`, dan `account_currency` ada di DOC-06 §5.3, tetapi tidak ada di daftar field SCR-04. Padahal R-04.6 mewajibkan pemetaan akun lokal dan R-04.8 memakai dua penanda itu | Tampilkan `group_account_code` (wajib untuk akun lokal) dan `is_intercompany`. `system_role` hanya baca. `account_currency` disembunyikan (AD-004) |
| 15 | Baris `1112` sebagai akun grup belum ada di tabel DOC-10 §2.D.1, walaupun catatan di bawah tabel itu menyebutnya akun grup. Grup/Posting terkunci setelah ada transaksi (R-04.1) | Seed `1112` sebagai grup, dan rekening sebagai anaknya |
| 16 | `NUMBERING_SERIES` dan SCR-08 hanya mengenal tipe voucher. Quotation, Sales Order, Material Request, dan Purchase Order tidak membentuk voucher. Delivery Note butuh dua nomor: nomor dokumen (CFG-SL05) dan nomor voucher (CFG-G04). Daftar kode tipe voucher untuk modul operasional juga belum ada; CFG-G04 masih menulis `XX` | Tambah kolom `document_type`. Tepat satu dari `voucher_type_id` atau `document_type` terisi. Di M2 cukup JOURNAL, OPENING, REVERSAL |
| 18 | Tidak ada aturan yang mencocokkan pattern dengan reset. Reset MONTHLY tanpa `{MM}`, atau FISCAL_YEAR tanpa `{FY}`, menghasilkan nomor ganda dan melanggar VN-001. Perilaku saat counter melebihi jumlah digit juga tidak disebut | Tolak saat simpan. Counter yang melebihi digit tetap lanjut tanpa dipotong |
| 19 | FR-011 (P0) menyebut dimensi wajib menurut **periode**, tetapi modelnya hanya punya tanggal berlaku (DOC-06 §13, Perlu konfirmasi) | Cukup `effective_from` dan `effective_to` |
| 20 | Kode pesan belum ada untuk: mengubah field akun yang terkunci (R-04.1), menonaktifkan grup yang masih punya anak aktif (R-04.2), mengganti reset di tengah periode (R-07.4), melebihi batas dimensi (R-06.9), format dan kedalaman kode (CFG-D02, CFG-D03, CFG-E03). Teks ACC-VAL-027 menyebut prioritas, padahal Dimension Filter tidak punya prioritas | Minta kode baru ke System Analyst. Jangan membuat kode sendiri |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Sumber daftar `fieldname` yang dicadangkan: daftar tetap, atau dibaca dari kolom nyata di tabel target. DOC-06 hanya memberi contoh yang diakhiri "dll." | M6 | DOC-06 D-01d |
| Cara menjumlahkan saldo akun grup: query rekursif atau tabel turunan. DOC-09 menyebut gaya nested set, sedangkan `ACCOUNT` hanya punya `parent_account_id` | M5 | DOC-09 FD-04, DOC-06 §5.3 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu pindahkan ke **Sudah dijawab** beserta kode keputusannya.
