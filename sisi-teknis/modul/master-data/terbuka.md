# Terbuka: Master data operasional (M12)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/master-data/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 3 | Sumber data selain GFC: 23 spreadsheet Procurement dan sistem unit lain (TA-13, HD-05, OQ-PRC-20). DOC-19 §9.1 hanya memetakan GFC. Usulan tanggalnya diputuskan tim proyek (DOC-25 K93, K98): pemetaan selesai 19 Februari 2027, sebelum migrasi uji 1–5 Maret | Pemetaan FR-MD-007 di luar GFC. Mesin impor SCR-57 tidak tertahan | 19 Februari 2027 | Procurement, Finance, Properti |

### Sudah dijawab (31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Data wajib pemasok dibedakan menurut badan usaha, perorangan, dan kontraktor. Yang kurang hanya diperingatkan (K91, BR-OPS-050, R-34.27; TA-10). Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Kolom untuk sebagian datanya belum ada (nomor 16 dan 21) |
| 2 | Kode barang memakai nomor urut, mis. `MAT-000123` (K80; TA-11). Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | DOC-19 §7 masih menulis pola lama (nomor 20) |
| 4 | Master Jenis Biaya sudah punya tabel (DOC-20 §4.7C, K94) dan layar SCR-67 (FD-44, K96). Daftar awalnya dipakai (K98; TA-09) | Dibangun di [spk-pengeluaran](../spk-pengeluaran/spec.md), bukan di M12. Contoh bukti dikumpulkan dari Finance dan Accounting |

## 2. Ketergantungan antar-milestone

**5. SCR-58 ada di FD-34, tetapi sebagian isinya dibutuhkan sebelum M12.** FD-34 dan peta modul DOC-12 §5 memasukkan SCR-58, sedangkan baris M12 di DOC-12 §9 hanya menyebut SCR-40–SCR-45, SCR-56, dan SCR-57. Tab **Company Accounts** menjadi syarat aktivasi Company, yang dibutuhkan M3 (lihat [Fondasi butir 5](../fondasi/terbuka.md#2-ketergantungan-antar-milestone)).

**Saran:** tab **Company Accounts** dibangun di M2. Bagian lain SCR-58 tetap di M12: Item Default, Item Group Default, Party Account, Mode of Payment, template pajak, Payment Terms, dan **Tarif pajak**. FR-MD-014 (tarif pajak, P0) juga tidak tercantum di milestone mana pun. **Default sementara:** sama dengan saran, dan SCR-58 beserta FR-MD-014 ditambahkan ke cakupan M12.

**6. M12 memakai hasil milestone lain, dan sebagian kriteria ujinya baru bisa dijalankan belakangan.** Diagram DOC-12 §9 menaruh M12 setelah M2 dan M9. Teks di bawahnya menyebut M12–M17 dimulai setelah M3 dan M8 stabil.

| Bagian M12 | Butuh |
|---|---|
| Project yang boleh memakai gudang (MD-086, diturunkan, tidak disimpan) | Penugasan PT–Project (M9) |
| Tarif pajak di template pajak (CFG-P07, CFG-P09) | Tabel `TAX_RATE` milik [faktur-pembayaran](../faktur-pembayaran/data.md). Sejak K75 bukan lagi parameter grup |
| Pengaturan operasional (SCR-56) | Tabel `SETTING_*`, dipakai bersama parameter grup di M9 ([organisasi](../organisasi/data.md)) |
| Akun per PT di Mode of Payment | Rekening bank (M11) |
| Gambar barang | Lampiran (M4) |
| Uji field terkunci dan gudang bersaldo: AC-MD-002a, OPS-VAL-012 | Buku stok (M13) |
| Uji di SO dan SI: AC-MD-003a, AC-MD-003b, AC-MD-004a, AC-MD-008a, AC-MD-009a, AC-MD-009b | Penjualan (M15, setelah go-live, DOC-25 K35) |
| Uji saldo barang pinjaman GFC: AC-MD-007a | Saldo awal stok (M16). Untuk gym menunggu ringkasan kasir harian (DOC-25 K43) |

**Saran:** M12 boleh mulai setelah M2 dan M9, karena modul ini tidak membentuk jurnal. **Default sementara:** uji di atas dijalankan di M12 pada tingkat layanan dengan data seed, lalu diulang dari layar di modul pemakainya.

**22. Halaman depan menu Settings belum punya jadwal.** R-34.25 masih **Usulan**, dan jadwalnya diputuskan PM (DOC-25 K76). **Default sementara:** M12 selesai tanpa halaman itu. Menu Settings langsung membuka daftar layarnya.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Akun default per Item Group | FR-MD-003, R-34.3, R-34.4, DOC-19 §4.2, `ITEM_GROUP_DEFAULT` di DOC-20, AC-MD-003a: menjadi tingkat kedua pencarian akun, P0 | DOC-25 A2 dan DOC-10 §2.B.1 (16 Des 2026): satu default per PT; per Item Group adalah usulan pengembangan. QD-022 sudah ditutup dengan jawaban yang sama (DOC-06), tetapi FR-MD-003 belum diubah | Bangun urutan lengkap sesuai FR-MD-003, kosongkan Item Group Default saat go-live. Akun beban wajib diisi di Item Default untuk NON_STOCK, karena `DEFAULT_EXPENSE` per PT adalah HPP (contoh 5120, DOC-06 §5.2.1) |
| 8 | Akun default dari kelompok pihak | R-34.3 dan DOC-19 §4.8: akun piutang/utang diwarisi dari Customer Group dan Supplier Group | R-34.4 dan DOC-06 §5.2.1: langsung dari Party Account ke default PT | Pihak → kelompok → PT, sesuai `PARTY_ACCOUNT` di DOC-20. Batas kredit sudah jelas: hanya per pelanggan per PT (QD-OPS-16) |
| 11 | Pengelolaan alasan penyesuaian stok (`STOCK_ADJUSTMENT_REASON`) | Sudah seragam (17 Des 2026): prioritas P0 (MD-087, FR-ST-003, FR-ST-009) | Belum ada jawaban: master ini tidak punya layar, permission, dan template impor; `warehouse.manage` tidak menyebutnya | Bangun di M12, di SCR-45 dengan `warehouse.manage`. Nilai awal sesuai DOC-20: `HILANG`, `RUSAK`, `KEDALUWARSA`, `SALAH_HITUNG` |
| 12 | Kategori satuan | Sudah seragam (17 Des 2026): daftar kategori mengikuti DOC-19 §4.3: Jumlah, Berat, Volume, Panjang/luas, Proyek/jasa | Belum ada jawaban: MD-002 masih P1, padahal dipakai OPS-VAL-004 (P0). Panjang dan luas menjadi satu kategori, sehingga M bisa dikonversi ke M2 | Bangun di M12, dan pisahkan panjang dan luas |
| 14 | Asset Category untuk FIXED_ASSET | R-34.9, OPS-VAL-008, SOP-27: wajib | DOC-19 MD-072: P2, tabelnya belum ada di DOC-20. Register aset tidak ikut go-live (K1, 16 Des 2026) | Jangan diwajibkan sampai modul aset dibangun |
| 20 | Kode barang | DOC-25 K80 dan K98, template Item di DOC-10 §3.15: nomor urut, mis. `MAT-000123` | DOC-19 §7: `<kode Item Group>-.####`, mis. `MNM-0001` | Ikuti K98. Simpan polanya di seri nomor, bukan di kode program |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 16 | Identitas pajak pihak:<br>• NIK pemasok perorangan disimpan di `SUPPLIER.tax_id`, kolom yang sama dengan NPWP (BR-OPS-050, DOC-19). Tidak ada kolom `national_id`, padahal NIK harus tampil tertutup dan hanya dibuka pemegang `supplier.identity` (R-34.27)<br>• `CUSTOMER` punya `national_id`, tetapi `tax_id` juga boleh berisi NIK<br>• Belum ada kode OPS-VAL untuk format NPWP 16 digit, NIK, dan NITKU 22 digit (R-34.6) | Tentukan isi `tax_id` dari `supplier_type`: `INDIVIDUAL` = NIK, ditutup di layar dan API. Kode validasi diminta ke System Analyst, jangan dibuat sendiri |
| 17 | Draft pelanggan dan pemasok (FR-MD-009, R-34.13, P1): tidak ada parameter yang mengizinkannya di DOC-10 §2.R, dan tidak ada kolom status draft di DOC-20. Draft pelanggan dan pemasok tetap P1, di luar modul workflow go-live (DOC-24 §18) | Jangan dibangun di M12. Pihak baru hanya dibuat pengelola master |
| 18 | Harga beli per kota (FR-PU-019, P0, M17): `ITEM_PRICE` tidak punya kota, dan master kota belum ada di DOC-19. DOC-18 hanya mencatat "perlu master kota" | Bangun `ITEM_PRICE` tanpa kota. Modelkan bersama M17 |
| 19 | Template impor:<br>• DOC-10 §4.5 langkah C6 memuat Payment Terms, Mode of Payment, dan template pajak lewat SCR-57, tetapi templatenya tidak ada di §3.12–§3.23<br>• Kolom `legacy_code` di template Item (§3.15) tidak punya tempat di `ITEM` | Ketiganya diisi manual di SCR-58. `legacy_code` disimpan di laporan impor saja |
| 21 | Tanda "tidak punya" sertifikat SBU atau SKK untuk kontraktor (BR-OPS-050) belum punya kolom di `SUPPLIER` maupun `SUPPLIER_CERTIFICATE`. Tanpa itu, "belum diisi" dan "memang tidak punya" terlihat sama, padahal tarif PPh-nya bergantung pada sertifikat (CFG-P09) | Perlakukan sebagai tanpa sertifikat dan tampilkan peringatan. Kolomnya diminta ke System Analyst |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Ambang kemiripan nama untuk peringatan duplikat pihak (OPS-VAL-011). Indeks trigram sudah ditentukan, ambangnya belum | M12 | DOC-20 §6.1 |
| Bentuk tabel pengaturan (`SETTING_DEFINITION`, `SETTING_VALUE`), tarif pajak (`TAX_RATE`), dan kolom baru di `SUPPLIER`. Usulannya dipakai mulai sekarang; koreksi Tech Lead diterima sampai desain dikunci | 15 Januari 2027 | DOC-25 K74, K75, K84, K98 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
