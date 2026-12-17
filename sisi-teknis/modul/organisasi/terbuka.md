# Terbuka: Struktur organisasi dan PT baru (M9)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/organisasi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **Unit Bisnis memakai node BU di `ORG_UNIT`, atau master tersendiri? Master Cabang perlu tingkat Area? Apakah Cabang masuk template schema dan grain `ACCOUNT_BALANCE`?** (TA-17, HD-08, DOC-12 §11.2). DOC-10 CFG-F03 mengusulkan Master Unit Bisnis tersendiri. DOC-17 §3.1 mengusulkan nilainya diturunkan dari project bila memakai node BU. | Hanya Master Cabang dan Unit Bisnis. Pohon ORG, BU, dan Project tidak tertahan | M6 dan M9 | Finance + Accounting + System Analyst |
| 2 | **Template PT grup disimpan di mana: tabel template tersendiri, atau satu Company acuan?** (QD-016, **Perlu konfirmasi**). Yang ada baru kolom `COMPANY.template_code`. | Langkah 2 wizard dan layar penyusun template (DOC-10 §4.2 A7) | Bagian B dimulai | Belum ditetapkan di DOC |

## 2. Ketergantungan antar-milestone

**3. PT baru belum bisa aktif dan memposting hanya dengan M9.**

| Yang dipakai FD-23 | Tersedia di |
|---|---|
| COA grup, Cost Center, tipe voucher, series | M2 |
| Aturan approval | M4 |
| Pengaturan dimensi | M6 |
| Checklist tutup buku | M7 |
| Rekening bank pertama (FD-25) dan `DEFAULT_BANK` | M11 |
| Memeriksa dan mengubah akun default di SCR-58 | M12 |

M9 dikerjakan sebelum M3 (DOC-12 §9), tetapi kriteria selesainya meminta PT baru "langsung bisa posting" dan ACC-VAL-034 teruji. Keduanya baru bisa diuji setelah M3. DOC-13 §10 no. 4 bahkan masih menempatkan template PT di M1.

**Saran:** sama dengan [Fondasi butir 5](../fondasi/terbuka.md#2-ketergantungan-antar-milestone). Master rekening bank minimal (`BANK_ACCOUNT` tanpa rekening koran) dibuat di M9, dan tab **Company Accounts** di SCR-58 dibuat di M2. **Default sementara:** wizard menyalin yang sudah ada dan menyimpan PT sebagai `DRAFT`. Penyalinan aturan approval, dimensi, dan checklist ditambahkan saat M4, M6, dan M7 jadi. Uji posting dijalankan setelah M3. Selama M6 belum ada, R-22.2 diperiksa langsung dari `PT_PROJECT_ASSIGNMENT` (DR-022).

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 4 | Status node | DOC-09 FD-22, DOC-10 §3.8, DOC-11 SOP-25: `ACTIVE`, `INACTIVE` | DOC-06 §5.10: `ACTIVE`, `CLOSED` | `ACTIVE`, `INACTIVE` |
| 5 | Pemegang `group_param.manage` | DOC-09 §3.3, DOC-22 §E.4: `FIN_ADMIN` | DOC-10 §2.J dan §7.2 no. 23: `GROUP_TREASURY`, ditutup 7 Des 2026 sebagai penerapan usulan. DOC-10 §4.2 A4 menambahkan Finance Controller grup | `FIN_ADMIN` lewat seed yang mudah diubah. Masih terbuka di DOC-22 F-09 dan DOC-09 GAP-12 |
| 6 | Cakupan wizard | DOC-09 FD-23: enam langkah termasuk kalender, rekening, dan penugasan. PT langsung `ACTIVE` bila lengkap | DOC-11 SOP-23, DOC-10 §4.3 B1–B7: SCR-34 hanya menyalin template dan menghasilkan `DRAFT`. Sisanya di layar masing-masing, aktivasi di SCR-02 | Wizard selesai dengan status `DRAFT`. Langkah 3–6 membuka layar yang sama, bukan form kedua |
| 7 | Rekening atau penugasan dulu | DOC-09 FD-23, DOC-11 SOP-23, DOC-10 §4.3 B5–B6: rekening dulu, lalu penugasan | DOC-09 FD-25, DOC-10 §3.10: project pemakai rekening harus sudah ditugaskan ke PT itu | Penugasan dulu, atau simpan keduanya dalam satu transaksi |
| 8 | Pesan bila struktur membentuk siklus | DOC-10 §4.2 A3, DOC-11 SOP-25: ACC-VAL-020. Teksnya tentang akun dan Cost Center | DOC-06 DR-026: ACC-VAL-040 | ACC-VAL-040 |
| 9 | Hak DBO | DOC-13 D-ORG-19 (8 Des 2026), DOC-25 K4 (16 Des 2026): DBO menyetujui dengan scope BU atau project yang dipegangnya | BR-019, DOC-06 §5.1: scope `ORG_UNIT` hanya memberi hak baca laporan. FD-09 hanya mengenal scope Company (DOC-24 WF-GAP-09) | Simpan scope `ORG_UNIT` untuk DBO di M9. Jalur persetujuannya menunggu OQ-WF-01 |
| 10 | Tempat menyimpan CFG-P07 | DOC-09 FD-24, FR-052: CFG-P07 termasuk parameter grup, dengan tanggal berlaku | DOC-06 §5.10: `GROUP_PARAMETER` tidak punya kolom untuk tarif PPN. DOC-10 §4.2 A4 hanya menyebut CFG-P01–P06 | Tabel tarif tersendiri dengan `valid_from`. Minta System Analyst memperbarui ERD |
| 11 | Rujukan yang sudah usang | DOC-09 FD-23: format NPWP **Perlu konfirmasi**. R-22.9: daftar final dimuat lewat CFG-O | DOC-25 A6 (16 Des 2026): NPWP 16 digit. DOC-10 §2.Q: daftar struktur di CFG-Q01 dan CFG-Q02, sedangkan CFG-O adalah akses dukungan platform | NPWP 16 digit. Muat struktur dari CFG-Q01 dan CFG-Q02 |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 12 | Riwayat perpindahan node:<br>• Kunci `ORG_UNIT_CLOSURE` hanya (`ancestor_id`, `descendant_id`), padahal barisnya punya masa berlaku. Project yang pindah lalu kembali ke BU asal akan bentrok<br>• Perpindahan dengan tanggal efektif di depan: kapan `ORG_UNIT.parent_id` berubah | Tambahkan `valid_from` ke kunci closure. Riwayat menjadi acuan, `parent_id` hanya salinan induk yang berlaku hari ini |
| 13 | Menonaktifkan BU atau project yang masih punya turunan aktif. R-22.5 hanya memeriksa penugasan PT | Tolak sampai semua turunannya nonaktif atau dipindah |
| 14 | Mengakhiri penugasan dengan `valid_to` sebelum tanggal transaksi yang sudah diposting. Juga kapan status menjadi `ENDED` bila `valid_to` masih di depan | Tolak bila ada transaksi setelah `valid_to`. Status dihitung dari tanggal, tidak diubah manual |
| 15 | Project penampung "Umum – PT x" (`is_pool`, DOC-06 §5.3.5) tidak ada di field SCR-27 dan template DOC-10 §3.8. Belum jelas siapa yang membuatnya, dan di bawah BU mana bila PT bekerja di beberapa BU | Tampilkan `is_pool` sebagai pilihan di SCR-27. Wizard tidak membuatnya otomatis |
| 16 | SOP-23 dan SOP-25 meminta persetujuan Finance Controller grup, tetapi SCR-27, SCR-28, dan SCR-34 tidak punya langkah persetujuan | Persetujuan di luar sistem. Nomor surat atau alasannya dicatat di audit trail |
| 17 | Penyimpangan dari template (R-23.2) belum punya tempat penyimpanan. Cara perubahan template sampai ke PT yang sudah ada juga belum ditulis. Yang ada baru akun baru disalin ke semua PT (DOC-25 §5.2) | Hitung penyimpangan dengan membandingkan PT dan template. Perubahan template hanya berlaku untuk PT berikutnya, kecuali akun |
| 18 | Belum ada kode pesan untuk: node masih punya penugasan (R-22.5), menghapus penugasan yang sudah dipakai (R-22.3), masa penugasan yang tumpang tindih, dan node ORG kedua | Minta kode baru ke System Analyst. Jangan membuat kode sendiri |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
