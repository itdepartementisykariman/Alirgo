# Terbuka: Master data operasional (M12)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/master-data/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | Field apa yang wajib di master pemasok: kategori, status, rating, termin, lead time, rekening bank? (TA-10, HD-01, OQ-PRC-19). Rating sudah dijawab 16 Des 2026: diperbarui tim Procurement (TA-10b), evaluasi berbobot masuk P2 (B7) | Validasi wajib di SCR-43 dan template impor pemasok (DOC-10 §3.17). Tabel dasar `SUPPLIER` tidak tertahan | M12 | Procurement |
| 2 | Format kode material: nomor urut sederhana (`MAT-000123`) atau kode bermakna? (TA-11, HD-02, OQ-PRC-03). DOC-19 §7 sudah menetapkan default 7 Des 2026 `<kode Item Group>-.####`, misalnya `MNM-0001`, tetapi pertanyaannya dibuka lagi 16 Des 2026 | Penomoran otomatis dan impor Item. `item_code` tidak dapat diubah setelah dipakai. Form Item tidak tertahan, karena kode boleh diisi manual | Impor Item pertama | Procurement + Accounting |
| 3 | Sumber data selain GFC: 23 spreadsheet Procurement dan sistem unit lain (TA-13, HD-05, OQ-PRC-20). DOC-19 §9.1 hanya memetakan GFC | Pemetaan FR-MD-007 di luar GFC. Mesin impor SCR-57 tidak tertahan | Persiapan migrasi | Manajemen, Finance, Procurement |
| 4 | Daftar Jenis Biaya beserta akun default dan bukti wajibnya (TA-09, HD-07). Entitas dan layarnya belum ada di DOC-19, DOC-20, dan DOC-22; baru disebut di FR-PU-031. Master Kontrak **tidak** ikut go-live (K1, 16 Des 2026): nomor kontrak dan periode berupa teks | Master Jenis Biaya. Jangan dibangun di M12 | M17 | Finance, Accounting |

## 2. Ketergantungan antar-milestone

**5. SCR-58 ada di FD-34, tetapi sebagian isinya dibutuhkan sebelum M12.** FD-34 dan peta modul DOC-12 §5 memasukkan SCR-58, sedangkan baris M12 di DOC-12 §9 hanya menyebut SCR-40–SCR-45, SCR-56, dan SCR-57. Tab **Company Accounts** menjadi syarat aktivasi Company, yang dibutuhkan M3 (lihat [Fondasi butir 5](../fondasi/terbuka.md#2-ketergantungan-antar-milestone)).

**Saran:** tab **Company Accounts** dibangun di M2. Bagian lain SCR-58 tetap di M12: Item Default, Item Group Default, Party Account, Mode of Payment, template pajak, dan Payment Terms. **Default sementara:** sama dengan saran, dan SCR-58 ditambahkan ke cakupan M12.

**6. M12 memakai hasil milestone lain, dan sebagian kriteria ujinya baru bisa dijalankan belakangan.** Diagram DOC-12 §9 menaruh M12 setelah M2 dan M9. Teks di bawahnya menyebut M12–M17 dimulai setelah M3 dan M8 stabil.

| Bagian M12 | Butuh |
|---|---|
| Project yang boleh memakai gudang (MD-086, diturunkan, tidak disimpan) | Penugasan PT–Project (M9) |
| Tarif PPN di template pajak (CFG-P07) | Parameter grup (M9) |
| Akun per PT di Mode of Payment | Rekening bank (M11) |
| Gambar barang | Lampiran (M4) |
| Uji field terkunci dan gudang bersaldo: AC-MD-002a, OPS-VAL-012 | Buku stok (M13) |
| Uji di SO dan SI: AC-MD-003a, AC-MD-003b, AC-MD-004a, AC-MD-008a, AC-MD-009a, AC-MD-009b | Penjualan (M15) |
| Uji saldo barang pinjaman GFC: AC-MD-007a | Saldo awal stok (M16) |

**Saran:** M12 boleh mulai setelah M2 dan M9, karena modul ini tidak membentuk jurnal. **Default sementara:** uji di atas dijalankan di M12 pada tingkat layanan dengan data seed, lalu diulang dari layar di modul pemakainya.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Akun default per Item Group | FR-MD-003, R-34.3, R-34.4, DOC-19 §4.2, `ITEM_GROUP_DEFAULT` di DOC-20, AC-MD-003a: menjadi tingkat kedua pencarian akun, P0 | DOC-25 A2 dan DOC-10 §2.B.1 (16 Des 2026): satu default per PT; per Item Group adalah usulan pengembangan. QD-022 masih **Perlu konfirmasi** di DOC-06 | Bangun urutan lengkap sesuai FR-MD-003, kosongkan Item Group Default saat go-live. Akun beban wajib diisi di Item Default untuk NON_STOCK, karena `DEFAULT_EXPENSE` per PT adalah HPP (contoh 5120, DOC-06 §5.2.1) |
| 8 | Default dari kelompok pihak | R-34.3 dan DOC-19 §4.8: akun piutang/utang dan batas kredit diwarisi dari Customer Group dan Supplier Group | Akun: R-34.4 dan DOC-06 §5.2.1 langsung dari Party Account ke default PT. Batas kredit: QD-OPS-16 ditutup 7 Des 2026, per pelanggan saja | Akun: pihak → kelompok → PT, sesuai `PARTY_ACCOUNT` di DOC-20. Batas kredit: per pelanggan per PT |
| 9 | Pengelola Item Price | FD-34, DOC-19 §8, SOP-27: `item.manage` (`ITEM_MANAGER`) | DOC-10 §4.5 langkah C9: `SALES_MASTER_MANAGER` dan `PURCHASE_MASTER_MANAGER` | `item.manage`, sesuai FD-34 |
| 10 | Tempat mengubah Item Default | R-34.15 (8 Des 2026): hanya di SCR-58 oleh `finance_default.manage`; tab di SCR-40 hanya baca | SOP-27 langkah B.2: diisi di tab **Default per PT** di layar Item. DOC-19 §8 hanya menyebut akun, sehingga gudang dan project default tidak jelas milik siapa | R-34.15 untuk seluruh baris Item Default |
| 11 | Alasan penyesuaian stok (`STOCK_ADJUSTMENT_REASON`) | DOC-19 MD-087: P1 | FR-ST-003 dan FR-ST-009: alasan wajib, P0. Master ini juga tidak punya layar, permission, dan template impor; `warehouse.manage` tidak menyebutnya | Bangun di M12, di SCR-45 dengan `warehouse.manage`. Nilai awal sesuai DOC-20: `HILANG`, `RUSAK`, `KEDALUWARSA`, `SALAH_HITUNG` |
| 12 | Kategori satuan | DOC-19 §4.3 (A9, 16 Des 2026): Jumlah, Berat, Volume, Panjang/luas, Proyek/jasa | DOC-20 `UOM_CATEGORY` dan DOC-10 §3.12: BERAT, VOLUME, UNIT, WAKTU. Kategori ini P1 di MD-002, padahal dipakai OPS-VAL-004 | Daftar DOC-19, dibangun di M12. Pisahkan panjang dan luas, karena OPS-VAL-004 akan mengizinkan konversi M ke M2 bila satu kategori |
| 13 | Parameter di SCR-56 | FD-34 dan DOC-10 §4.5 langkah C2: CFG-PU01–CFG-PU10 | DOC-10 §2.R juga punya CFG-PU11, CFG-PU12 (15 Des 2026), dan CFG-PU13 (16 Des 2026) | Tampilkan semua parameter di DOC-10 §2.R |
| 14 | Asset Category untuk FIXED_ASSET | R-34.9, OPS-VAL-008, SOP-27: wajib | DOC-19 MD-072: P2, tabelnya belum ada di DOC-20. Register aset tidak ikut go-live (K1, 16 Des 2026) | Jangan diwajibkan sampai modul aset dibangun |
| 15 | Tipe gudang barang pinjaman | DOC-19 §4.10 dan DOC-10 §3.14: `STORAGE`, `TRANSIT`, `DAMAGED`, `CONSIGNMENT` | DOC-20 `WAREHOUSE_TYPE`: ditambah `LOANABLE` (OQ-OPS-08) | Lima tipe sesuai DOC-20 |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 16 | Identitas pajak pihak:<br>• `SUPPLIER` hanya punya `tax_id` berisi NPWP, padahal pemasok bisa perorangan (A6, FR-PU-018)<br>• `CUSTOMER` punya `national_id`, tetapi `tax_id` juga boleh berisi NIK<br>• Belum ada kode OPS-VAL untuk format NPWP 16 digit, NIK, dan NITKU 22 digit (R-34.6) | Tambah `SUPPLIER.national_id`. `tax_id` hanya untuk NPWP. Kode validasi diminta ke System Analyst, jangan dibuat sendiri |
| 17 | Draft pelanggan dan pemasok (FR-MD-009, R-34.13, P1): tidak ada parameter yang mengizinkannya di DOC-10 §2.R, dan tidak ada kolom status draft di DOC-20. Ikut tidaknya di modul persetujuan masih terbuka (OQ-WF-02) | Jangan dibangun di M12. Pihak baru hanya dibuat pengelola master |
| 18 | Harga beli per kota (FR-PU-019, P0, M17): `ITEM_PRICE` tidak punya kota, dan master kota belum ada di DOC-19. DOC-18 hanya mencatat "perlu master kota" | Bangun `ITEM_PRICE` tanpa kota. Modelkan bersama M17 |
| 19 | Template impor:<br>• DOC-10 §4.5 langkah C6 memuat Payment Terms, Mode of Payment, dan template pajak lewat SCR-57, tetapi templatenya tidak ada di §3.12–§3.19<br>• Kolom `legacy_code` di template Item (§3.15) tidak punya tempat di `ITEM` | Ketiganya diisi manual di SCR-58. `legacy_code` disimpan di laporan impor saja |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Ambang kemiripan nama untuk peringatan duplikat pihak (OPS-VAL-011). Indeks trigram sudah ditentukan, ambangnya belum | M12 | DOC-20 §6.1 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
