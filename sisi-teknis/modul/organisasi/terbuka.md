# Terbuka: Struktur organisasi dan PT baru (M9)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/organisasi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 2 | **Template PT grup disimpan di mana: tabel template tersendiri, atau satu Company acuan?** (QD-016, **Perlu konfirmasi**). Yang ada baru kolom `COMPANY.template_code`. | Langkah 2 wizard dan layar penyusun template (DOC-10 §4.2 A7) | Bagian B dimulai | Belum ditetapkan di DOC |

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 9 | DBO mendapat role sendiri, `BU_APPROVER`, yang hanya bisa diberikan ber-scope BU atau project (K77, DR-034). Jalur persetujuannya memakai `scope_basis` BU atau PROJECT di modul workflow, yang tabelnya sudah ada di DOC-06 §5.4A (K50) | Kode role dan kolom cakupan masih **Usulan**, dipakai sejak K98. Dibangun di [fondasi](../fondasi/spec.md) |
| 10 | Tarif PPN disimpan di tabel tarif pajak dan diisi di SCR-58 tab Tarif pajak, bukan di parameter grup (K75). `GROUP_PARAMETER` dihapus; CFG-P01–P06 dan CFG-P08 pindah ke `SETTING_VALUE` dengan persetujuan orang kedua (K93) | Tabel tarifnya dibangun di [master-data](../master-data/spec.md). Nama kunci masih **Usulan** |

## 2. Ketergantungan antar-milestone

**3. PT baru belum bisa aktif dan memposting hanya dengan M9.**

| Yang dipakai FD-23 | Tersedia di |
|---|---|
| COA grup, Cost Center, tipe voucher, series | M2 |
| Alur persetujuan (`WORKFLOW_*`, SCR-59) | M4 |
| Pengaturan dimensi | M6 |
| Checklist tutup buku | M7 |
| Rekening bank pertama (FD-25) dan `DEFAULT_BANK` | M11 |
| Memeriksa dan mengubah akun default di SCR-58 | M12 |

M9 dikerjakan sebelum M3 (DOC-12 §9), tetapi kriteria selesainya meminta PT baru "langsung bisa posting" dan ACC-VAL-034 teruji. Keduanya baru bisa diuji setelah M3. DOC-13 §10 no. 4 bahkan masih menempatkan template PT di M1.

**Saran:** sama dengan [Fondasi butir 5](../fondasi/terbuka.md#2-ketergantungan-antar-milestone). Master rekening bank minimal (`BANK_ACCOUNT` tanpa rekening koran) dibuat di M9, dan tab **Company Accounts** di SCR-58 dibuat di M2. **Default sementara:** wizard menyalin yang sudah ada dan menyimpan PT sebagai `DRAFT`. Penyalinan aturan approval, dimensi, dan checklist ditambahkan saat M4, M6, dan M7 jadi. Uji posting dijalankan setelah M3. Selama M6 belum ada, R-22.2 diperiksa langsung dari `PT_PROJECT_ASSIGNMENT` (DR-022).

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 6 | Cakupan wizard | DOC-09 FD-23: enam langkah termasuk kalender, rekening, dan penugasan. PT langsung `ACTIVE` bila lengkap | DOC-11 SOP-23, DOC-10 §4.3 B1–B7: SCR-34 hanya menyalin template dan menghasilkan `DRAFT`. Sisanya di layar masing-masing, aktivasi di SCR-02 | Wizard selesai dengan status `DRAFT`. Langkah 3–6 membuka layar yang sama, bukan form kedua |
| 7 | Rekening atau penugasan dulu | DOC-09 FD-23, DOC-11 SOP-23, DOC-10 §4.3 B5–B6: rekening dulu, lalu penugasan | DOC-09 FD-25, DOC-10 §3.10: project pemakai rekening harus sudah ditugaskan ke PT itu | Penugasan dulu, atau simpan keduanya dalam satu transaksi |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 12 | Riwayat perpindahan node:<br>• Kunci `ORG_UNIT_CLOSURE` hanya (`ancestor_id`, `descendant_id`), padahal barisnya punya masa berlaku. Project yang pindah lalu kembali ke BU asal akan bentrok<br>• Perpindahan dengan tanggal efektif di depan: kapan `ORG_UNIT.parent_id` berubah | Tambahkan `valid_from` ke kunci closure. Riwayat menjadi acuan, `parent_id` hanya salinan induk yang berlaku hari ini |
| 13 | Menonaktifkan BU atau project yang masih punya turunan aktif. R-22.5 hanya memeriksa penugasan PT | Tolak sampai semua turunannya nonaktif atau dipindah |
| 14 | Mengakhiri penugasan dengan `valid_to` sebelum tanggal transaksi yang sudah diposting. Juga kapan status menjadi `ENDED` bila `valid_to` masih di depan | Tolak bila ada transaksi setelah `valid_to`. Status dihitung dari tanggal, tidak diubah manual |
| 15 | Project penampung "Umum – PT x" (`is_pool`, DOC-06 §5.3.5) tidak ada di field SCR-27 dan template DOC-10 §3.8. Belum jelas siapa yang membuatnya, dan di bawah BU mana bila PT bekerja di beberapa BU | Tampilkan `is_pool` sebagai pilihan di SCR-27. Wizard tidak membuatnya otomatis |
| 16 | SOP-23 dan SOP-25 meminta persetujuan Finance Controller grup, tetapi SCR-27, SCR-28, dan SCR-34 tidak punya langkah persetujuan | Persetujuan di luar sistem. Nomor surat atau alasannya dicatat di audit trail |
| 17 | Penyimpangan dari template (R-23.2) belum punya tempat penyimpanan. Cara perubahan template sampai ke PT yang sudah ada juga belum ditulis. Yang ada baru akun baru disalin ke semua PT (DOC-25 §5.2) | Hitung penyimpangan dengan membandingkan PT dan template. Perubahan template hanya berlaku untuk PT berikutnya, kecuali akun |
| 19 | Label tampilan sub-project sebagai "Cabang" (DOC-25 K27, **Usulan**): `ORG_UNIT` belum punya kolomnya, dan SCR-27 belum punya field-nya | Kolom teks opsional `display_label` di `ORG_UNIT`; kosong berarti label bawaan tipe node |
| 18 | Belum ada kode pesan untuk: node masih punya penugasan (R-22.5), menghapus penugasan yang sudah dipakai (R-22.3), masa penugasan yang tumpang tindih, dan node ORG kedua | Minta kode baru ke System Analyst. Jangan membuat kode sendiri |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu pindahkan ke **Sudah dijawab** beserta kode keputusannya.
