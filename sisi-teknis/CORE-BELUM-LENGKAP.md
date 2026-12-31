# Bagian core yang belum lengkap

| | |
|---|---|
| Per tanggal | 31 Desember 2026 |
| Isi | Bagian core yang belum berstatus **Siap dibangun**, keputusan yang ditunggu, dan apa yang terpengaruh bila keputusan itu belum diambil |
| Sumber | Tabel **Kesiapan per bagian** di `spec.md` dan butir `terbuka.md` tiap modul; DOC-25 K29, K30, K35, K98; task list Work Order ALIRGO_ERP (salinan 14 Des 2026) |
| Sifat | Ringkasan dan analisis System Analyst. Penjelasan dampak bisnis dan perkiraan tanggal adalah **usulan**, bukan keputusan. Aturan dan nilai tetap mengikuti dokumen acuan |

## Ringkasan

**Core** di sini mengikuti DOC-25 K29: core platform (tenant, user, role, hak akses, audit, status dokumen, penomoran, modul workflow, multi-bahasa, impor/ekspor, job terjadwal) dan core bisnis (struktur organisasi, master data grup, posting GL lewat satu jalur FD-17, buku stok, PPN). Core dibangun dari awal untuk go-live 29 Maret 2027.

Ada **18 bagian core** yang belum siap dibangun, dan semuanya **Sebagian**. Tidak ada lagi bagian core yang ditahan seluruhnya. Sejak 31 Desember 2026 pekerjaan tidak menunggu jawaban: usulan dipakai dulu dan terbuka untuk koreksi (DOC-25 K98).

Yang sudah selesai sejak edisi 20 Desember 2026 ada di [§6](#6-yang-sudah-dijawab-sejak-edisi-20-desember-2026). Yang tersisa punya tiga penyebab:

1. **Keputusan yang belum diambil** (§2). Paling mendesak: cara user baru mendapat akun dan mengganti sandi yang lupa.
2. **Urutan pembangunan** (§3). Voucher baru bisa dicatat bila PT sudah aktif, tetapi syarat aktivasi PT baru lengkap di milestone yang lebih belakang.
3. **Kolom dan tabel yang kurang** (§4). Dikerjakan System Analyst dan developer, tidak menunggu keputusan bisnis. Desain tabel dikunci **15 Januari 2027**.

**Perkiraan tanggal.** Task list Work Order tidak memakai kode milestone, jadi pemetaan berikut adalah perkiraan System Analyst dari judul tugasnya:

| Milestone | Perkiraan mulai dikerjakan |
|---|---|
| M0, M1 (platform, fondasi), M12 (master data) | 18 Januari 2027 |
| M2, M3 (akun, voucher, posting), M9 (struktur organisasi, sebelum M3) | 25 Januari 2027 |
| M4 (persetujuan) | 1 Februari 2027 |
| M8 (integrasi, dipakai saat faktur mulai memposting) | 8 Februari 2027 |
| M13 (buku stok) | 15 Februari 2027 |
| Migrasi uji, lalu dry run migrasi | 1–5 Maret, lalu 25–26 Maret 2027 |
| Go-live | 29 Maret 2027 |

## 1. Daftar bagian

| No | Modul | Bagian | Penahan utama |
|---|---|---|---|
| 1 | [Platform](modul/platform/spec.md) | A. Akses dukungan platform (P1) | Sisi operator, kolom sesi, batas mode baca-tulis (K-19) |
| 2 | [Platform](modul/platform/spec.md) | B. Audit trail | Kolom kode pesan (§4), lama simpan (K-2), batas lihat (K-3) |
| 3 | [Fondasi](modul/fondasi/spec.md) | A. Login dan konteks tenant | Pembuatan akun dan sandi yang lupa (K-1), kolom tabel identitas (§4) |
| 4 | [Fondasi](modul/fondasi/spec.md) | D. Aktivasi Company | Urutan milestone (§3) |
| 5 | [Struktur organisasi](modul/organisasi/spec.md) | B. Inisiasi PT dari template | Bentuk template PT (K-4), urutan milestone (§3) |
| 6 | [Integrasi](modul/integrasi/spec.md) | A. API integrasi | Sistem sumber saat go-live (K-7) |
| 7 | [Integrasi](modul/integrasi/spec.md) | B. Monitor dan rekonsiliasi | Data pembanding rekonsiliasi (K-9) |
| 8 | [Master data](modul/master-data/spec.md) | Pemasok (SCR-43) | Kolom NIK dan tanda "tidak punya sertifikat" (§4) |
| 9 | [Master data](modul/master-data/spec.md) | Impor master (SCR-57) | Sumber data selain GFC (K-11) |
| 10 | [Master data](modul/master-data/spec.md) | Akun default dan pengaturan keuangan (SCR-58) | Akun per Item Group (K-12), urutan milestone (§3) |
| 11 | [Akun dan dimensi](modul/akun-dimensi/spec.md) | A. Chart of Accounts | Penyalinan akun ke semua PT (K-4) |
| 12 | [Akun dan dimensi](modul/akun-dimensi/spec.md) | C. Accounting Dimension | Master referensi (K-6), dimensi wajib di M3 (§3) |
| 13 | [Akun dan dimensi](modul/akun-dimensi/spec.md) | D. Series penomoran | Jenis dokumen di series (§4) |
| 14 | [Voucher](modul/voucher/spec.md) | A. Pencatatan voucher | Dua kolom (§4), validasi dari modul lain (§3) |
| 15 | [Voucher](modul/voucher/spec.md) | D. Koreksi dan reversal | Koreksi jurnal dari dokumen (K-14) |
| 16 | [Voucher](modul/voucher/spec.md) | F. Jurnal antar-PT berpasangan | Belum ada milestone (§3), kolom PT lawan (§4), reversal dari PT lawan (K-18) |
| 17 | [Voucher](modul/voucher/spec.md) | H. Layar Alur Persetujuan (SCR-59) | Konfirmasi PM (K-20) |
| 18 | [Stok](modul/stok/spec.md) | C. Repost transaksi mundur tanggal | Koreksi yang mengenai bulan tertutup (K-17) |

Tidak dimasukkan karena bukan core: Penjelajah COA (P1, tampilan saja), opname, pembagian bahan ke unit, dan transfer antar-PT di Stok, serta bagian modul transaksi (Pembelian, Penjualan unit, Faktur, Voucher Pengeluaran).

## 2. Keputusan yang ditunggu

Diurutkan dari yang paling cepat dibutuhkan. "Bila belum diputuskan" adalah default sementara di `terbuka.md`: developer boleh membangun dengan default itu, tetapi bisa perlu diubah setelah keputusan keluar.

Nomor `K-1` sampai `K-20` hanya berlaku di halaman ini, dan **berbeda** dari kode keputusan `K1` sampai `K98` di DOC-25. Nomor dari edisi sebelumnya dipertahankan, jadi ada yang terlewat karena sudah dijawab.

### K-1. Cara user baru mendapat akun dan mengganti sandi yang lupa

- **Pertanyaannya:** user baru diundang lewat email, atau akunnya dibuat admin? Bagaimana sandi yang lupa diganti?
- **Kenapa penting:** login sudah diputuskan dibuat di aplikasi (DOC-25 K51), dan login dua langkah wajib untuk role keuangan dan admin (K84, K98). Tanpa cara membuat akun, user tidak bisa masuk untuk uji coba maupun pelatihan.
- **Yang terpengaruh:** pembuatan akun di layar User dan Role (SCR-23) dan layar lupa sandi. Sandi, sesi, dan login dua langkah tidak tertahan.
- **Bila belum diputuskan:** kedua layar itu menunggu. Untuk uji, akun diisi lewat data seed (saran System Analyst).
- **Yang memutuskan:** Tech Lead *(usulan)*, dengan data dari IT Isykariman.
- **Perlu sebelum:** M1, sekitar 18 Januari 2027.
- **Rujukan:** [fondasi/terbuka.md](modul/fondasi/terbuka.md) butir 4, [ADR-008](keputusan/ADR-008_Login-dan-IAM.md).

### K-4. Bentuk template PT dan penyalinan akun ke semua PT

- **Pertanyaannya:** template PT grup disimpan sebagai tabel template tersendiri, atau memakai satu PT sebagai acuan? Bila Accounting menambah satu akun di COA grup, bagaimana akun itu disalin ke semua PT, dan apa yang terjadi bila kodenya sudah dipakai di salah satu PT?
- **Kenapa penting:** grup memakai satu COA bersama untuk banyak PT. Tanpa template dan penyalinan, PT baru disiapkan manual satu per satu dan akun baru ditambahkan di setiap PT. Risikonya COA antar-PT tidak seragam, sehingga laporan berjenjang tidak cocok.
- **Yang terpengaruh:** Struktur organisasi B (wizard PT baru), Akun dan dimensi A (FR-008, P0).
- **Bila belum diputuskan:** wizard menyalin yang sudah ada dan menyimpan PT sebagai DRAFT. Penyalinan akun ke semua PT belum bisa dibangun.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Tech Lead.
- **Perlu sebelum:** M2 untuk penyalinan akun (sekitar 25 Januari), M9 untuk PT baru.
- **Rujukan:** [organisasi/terbuka.md](modul/organisasi/terbuka.md) butir 2, [akun-dimensi/terbuka.md](modul/akun-dimensi/terbuka.md) butir 3 (QD-016).

### K-14. Cara mengoreksi jurnal yang berasal dari dokumen

- **Pertanyaannya:** jurnal yang terbentuk dari faktur, penerimaan barang, atau pengiriman, apakah boleh dibalik langsung di layar voucher, atau hanya dikoreksi lewat dokumen sumbernya? Usulan saat ini masih **Asumsi** (R-41.9).
- **Kenapa penting:** menentukan cara kerja Accounting saat menemukan jurnal yang salah, dan menjaga nilai dokumen dan jurnal tetap sama.
- **Yang terpengaruh:** Voucher D (koreksi dan reversal).
- **Bila belum diputuskan:** tombol Reversal disembunyikan untuk voucher yang punya dokumen sumber. Reversal karena dokumen dibatalkan tidak perlu persetujuan voucher.
- **Yang memutuskan:** Finance.
- **Perlu sebelum:** M4, sekitar 1 Februari.
- **Rujukan:** [voucher/terbuka.md](modul/voucher/terbuka.md) butir 14.

### K-20. Layar Alur Persetujuan (SCR-59)

- **Status:** diputuskan tim proyek 31 Desember 2026 (DOC-25 K98). Tombol tambah langkah dan persetujuan orang kedua dipakai, dan layarnya dikerjakan 22–26 Februari 2027. Terbuka untuk koreksi PM.
- **Kenapa penting:** layar ini tempat admin mengubah urutan penyetuju dan batas nilai tanpa bantuan developer.
- **Yang terpengaruh:** Voucher H. Mesin persetujuan dan alur bawaannya tidak tertahan.
- **Sampai layarnya jadi:** mesin dan alur bawaan dibangun lebih dulu (1–5 Februari), layarnya menyusul mengikuti FD-49.
- **Yang dapat mengoreksi:** PM.
- **Perlu sebelum:** pertengahan Februari 2027.
- **Rujukan:** [voucher/terbuka.md](modul/voucher/terbuka.md) butir 27 (DOC-25 K62, K73, TA-37).

### K-7. Sistem di luar ERP yang mengirim transaksi saat go-live

- **Pertanyaannya:** sistem apa saja yang mengirim transaksi ke pembukuan saat go-live? Pembelian, stok, faktur, dan penjualan unit adalah modul ERP sendiri. Penggajian tidak punya modul di ERP karena di luar lingkup.
- **Kenapa penting:** bila ada sistem luar, perlu dibangun API, karantina data yang gagal, dan tombol coba ulang. Bila tidak ada, pekerjaan itu bisa ditunda.
- **Yang terpengaruh:** Integrasi A, daftar sistem sumber (`SOURCE_SYSTEM`), beban kerja developer.
- **Bila belum diputuskan:** hanya jalur untuk modul ERP sendiri yang dibangun.
- **Yang memutuskan:** Product Owner.
- **Perlu sebelum:** M8, sekitar 8 Februari.
- **Rujukan:** [integrasi/terbuka.md](modul/integrasi/terbuka.md) butir 1 (Q-005, CFG-K01).

### K-9. Data pembanding untuk rekonsiliasi transaksi

- **Pertanyaannya:** untuk setiap modul, dokumen apa yang dicocokkan dengan jurnal, nilai apa yang dibandingkan, dan berapa toleransi selisihnya?
- **Kenapa penting:** ini cara memastikan setiap dokumen sudah terjurnal dengan nilai yang benar. Checklist tutup buku CL-04 **menahan tutup buku** (CFG-I04), jadi tutup buku bulan pertama setelah go-live berisiko tertahan atau tidak bermakna.
- **Yang terpengaruh:** Integrasi B (monitor dan rekonsiliasi, SCR-22), checklist CL-04.
- **Bila belum diputuskan:** monitor dibangun; rekonsiliasi diuji dengan sistem sumber tiruan.
- **Yang memutuskan:** pemilik modul operasional.
- **Perlu sebelum:** M8 untuk kontraknya, M13 untuk datanya (sekitar 15 Februari).
- **Rujukan:** [integrasi/terbuka.md](modul/integrasi/terbuka.md) butir 3 (GAP-07).

### K-12. Akun pendapatan dan beban per kelompok barang

- **Pertanyaannya:** untuk go-live sudah diputuskan satu akun default per PT (DOC-25 A2), dan QD-022 sudah ditutup dengan jawaban yang sama. Tetapi FR-MD-003 masih menulis akun per kelompok barang (Item Group) sebagai P0. Yang ditunggu: penyelarasan FR-MD-003.
- **Kenapa penting:** menentukan apakah jurnal otomatis langsung memakai akun yang tepat per jenis barang, atau Accounting mengatur akun di tiap barang.
- **Yang terpengaruh:** Master data (SCR-58), jurnal dari faktur dan penerimaan barang.
- **Bila belum diselaraskan:** urutan pencarian akun dibangun lengkap, tetapi Item Group Default dikosongkan saat go-live. Akun beban wajib diisi di tiap barang non-stok.
- **Yang mengerjakan:** System Analyst, dengan konfirmasi Accounting.
- **Perlu sebelum:** M12.
- **Rujukan:** [master-data/terbuka.md](modul/master-data/terbuka.md) butir 7.

### K-11. Sumber data selain GFC untuk migrasi

- **Pertanyaannya:** data barang dan pemasok dari 23 spreadsheet Procurement dan sistem unit lain, mana yang dimigrasikan dan bagaimana dipetakan? Saat ini hanya data GFC yang sudah dipetakan.
- **Kenapa penting:** tanpa pemetaan, unit selain GFC masuk go-live tanpa master barang dan pemasok yang lengkap.
- **Yang terpengaruh:** Master data (impor SCR-57), migrasi uji, dry run, cutover.
- **Bila belum diputuskan:** mesin impor dan pemetaan GFC tetap dibangun.
- **Yang mengisi:** Procurement, Finance, dan Properti.
- **Perlu sebelum:** 19 Februari 2027 (DOC-25 K93, K98), sebelum migrasi uji 1–5 Maret.
- **Rujukan:** [master-data/terbuka.md](modul/master-data/terbuka.md) butir 3 (TA-13, HD-05, OQ-PRC-20).

### K-17. Koreksi stok mundur tanggal yang mengenai bulan yang sudah ditutup

- **Pertanyaannya:** bila transaksi stok bertanggal mundur mengubah nilai persediaan di bulan yang sudah ditutup, koreksinya dicatat dengan tanggal apa (R-40.6 masih **Asumsi**), dan bagaimana menandai perhitungan ulang yang gagal sebagai sudah dikoreksi?
- **Kenapa penting:** menjaga laporan bulan yang sudah ditutup tidak bergeser diam-diam. CL-10 hanya memperingatkan, jadi tutup buku tidak tertahan, tetapi tanpa penandaan itu peringatannya tidak pernah hilang.
- **Yang terpengaruh:** Stok C (repost), checklist tutup buku CL-10.
- **Bila belum diputuskan:** usulan SA: tambah aksi "Tandai sudah dikoreksi" dengan alasan dan rujukan voucher; tanggal voucher penyesuaian mengikuti dokumen yang terdampak.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Accounting dan Controller.
- **Perlu sebelum:** M13 dan M16.
- **Rujukan:** [stok/terbuka.md](modul/stok/terbuka.md) butir 20.

### K-18. Pembalikan jurnal antar-PT

- **Pertanyaannya:** jurnal antar-PT selalu berpasangan. Bila salah, siapa yang boleh membaliknya, dan bolehkah dimulai dari PT lawan?
- **Kenapa penting:** piutang dan utang antar-PT harus selalu sama di kedua PT.
- **Yang terpengaruh:** Voucher F (jurnal antar-PT), yang juga dipakai Voucher Pengeluaran untuk membagi biaya ke PT lain.
- **Bila belum diputuskan:** pembalikan hanya dimulai dari voucher asal; satu voucher hanya boleh punya satu PT lawan.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Finance.
- **Perlu sebelum:** jurnal antar-PT dibangun (belum punya milestone, lihat §3).
- **Rujukan:** [voucher/terbuka.md](modul/voucher/terbuka.md) butir 22.

### K-3. Siapa boleh melihat isi jejak audit

- **Pertanyaannya:** Tenant Administrator (biasanya IT) tidak punya hak keuangan, tetapi lewat hak lihat audit bisa melihat nilai voucher. Data apa yang disamarkan, dan siapa boleh melihat kejadian yang tidak terkait satu PT?
- **Kenapa penting:** pemisahan tugas (SoD) dan kerahasiaan data keuangan serta data pribadi.
- **Yang terpengaruh:** Platform B (layar jejak audit SCR-25).
- **Bila belum diputuskan:** usulan SA: nomor rekening, NPWP, dan NIK disamarkan; nilai voucher hanya tampil bagi yang juga punya hak lihat voucher; kejadian tanpa PT hanya untuk pemegang scope tenant.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Finance Controller bersama IT.
- **Perlu sebelum:** layar audit dibangun.
- **Rujukan:** [platform/terbuka.md](modul/platform/terbuka.md) butir 16.

### K-6. Master untuk dimensi analisis tambahan

- **Pertanyaannya:** bila Accounting menambah dimensi analisis selain project dan Cost Center, daftar nilainya boleh diambil dari master apa saja?
- **Kenapa penting:** menentukan laporan analisis tambahan yang bisa dibuat Accounting tanpa developer. Tidak menahan go-live, karena dimensi wajib saat go-live hanya project.
- **Yang terpengaruh:** Akun dan dimensi C (pilihan master referensi di SCR-06).
- **Bila belum diputuskan:** usulan: struktur organisasi (`ORG_UNIT`) dan master Cost Center.
- **Yang memutuskan:** Finance dan Data Owner.
- **Perlu sebelum:** M6.
- **Rujukan:** [akun-dimensi/terbuka.md](modul/akun-dimensi/terbuka.md) butir 2 (QD-009, GAP-06).

### K-2. Lama simpan jejak audit dan bukti transaksi

- **Pertanyaannya:** berapa lama jejak audit dan lampiran wajib disimpan? Apakah ada kewajiban mengekspor atau menghapus data?
- **Kenapa penting:** menentukan besar penyimpanan dan biaya, serta kesiapan saat diperiksa auditor atau kantor pajak. Dokumen belum mencatat nilai usulan.
- **Yang terpengaruh:** Platform B (audit trail), pengarsipan, dan uji NFR-012.
- **Bila belum diputuskan:** semua disimpan tanpa batas waktu, tanpa job penghapusan.
- **Yang memutuskan:** Platform/Security, dengan masukan Finance.
- **Perlu sebelum:** go-live.
- **Rujukan:** [platform/terbuka.md](modul/platform/terbuka.md) butir 1 (Q-014, QD-010, CFG-N05).

### K-19. Akses tim dukungan Alirgo ke data perusahaan (P1)

- **Pertanyaannya:** persetujuan Tenant Administrator sudah jelas. Yang belum: mode baca saja atau boleh mengubah, aksi apa yang tetap dilarang, dan apa yang dicatat.
- **Kenapa penting:** kerahasiaan data keuangan dan jejak bukti bila ada perubahan oleh pihak luar. Prioritas P1, jadi boleh menyusul setelah go-live.
- **Yang terpengaruh:** Platform A (akses dukungan, SOP-19).
- **Bila belum diputuskan:** usulan SA: mode awal selalu baca saja, mode ubah dipilih Tenant Administrator saat menyetujui; operator tetap dilarang mengubah user dan role serta menyetujui sesinya sendiri.
- **Yang memutuskan:** Tenant Administrator Isykariman bersama tim platform.
- **Perlu sebelum:** fitur akses dukungan dibangun (P1).
- **Rujukan:** [platform/terbuka.md](modul/platform/terbuka.md) butir 12–15.

## 3. Urutan pembangunan yang perlu digeser

Ini bukan keputusan bisnis. Pengaruhnya ke jadwal uji: tanpa penyesuaian, sebagian fitur baru bisa diuji menyeluruh beberapa minggu lebih lambat, sehingga waktu QA dan UAT (15–26 Maret) makin sempit.

| Masalah | Akibatnya | Saran SA | Rujukan |
|---|---|---|---|
| Voucher hanya bisa dicatat untuk PT yang sudah aktif, tetapi syarat aktivasi PT baru lengkap di M2, M9, M11 (rekening bank), dan M12 (akun default) | Pencatatan dan posting voucher tidak bisa diuji dengan PT sungguhan sampai rekening bank selesai | Tab Company Accounts (SCR-58) dibangun di M2; master rekening bank minimal di M9. Sementara itu aktivasi diuji dengan data seed | [fondasi](modul/fondasi/terbuka.md) butir 5, [organisasi](modul/organisasi/terbuka.md) butir 3, [master-data](modul/master-data/terbuka.md) butir 5, [voucher](modul/voucher/terbuka.md) butir 7 |
| Empat kebijakan PT disimpan di `SETTING_DEFINITION` dan `SETTING_VALUE`, yang layarnya baru ada di M9 dan M12 | Kebijakan PT belum bisa disimpan dan disetujui saat PT dibuat di M1 | Kedua tabel dan fungsi bacanya dibuat di M1, lalu dipakai layar lain | [fondasi](modul/fondasi/terbuka.md) butir 21 |
| Project wajib di setiap baris jurnal sejak M3, tetapi pengaturan dimensi baru di M6 | Aturan "setiap voucher seimbang per project" belum bisa diuji lengkap di M3 | Tabel dan validasi dimensi wajib dibangun di M3 | [akun-dimensi](modul/akun-dimensi/terbuka.md) butir 5 |
| Jurnal antar-PT (FD-30) dan template jurnal (FD-32) tidak punya milestone | Transaksi antar-PT berisiko tidak terjadwal, padahal dibutuhkan Voucher Pengeluaran | FD-30 dikerjakan di M4 sesudah reversal; FD-32 menyusul | [voucher](modul/voucher/terbuka.md) butir 8 |
| Integrasi (M8) selesai sebelum ada dokumen operasional nyata (M13) | Rekonsiliasi baru bisa diuji dengan data asli setelah modul stok jadi | Uji M8 dengan sistem sumber tiruan, ulangi di M13 | [integrasi](modul/integrasi/terbuka.md) butir 4 |
| Voucher Pengeluaran dan Jenis Biaya tercatat di M17. Sejak 31 Des 2026 DOC-12 §9 membolehkannya dibangun, tetapi urutannya masih setelah M14 | Pembayaran pemasok wajib lewat voucher ini (OPS-VAL-050), jadi belanja dan faktur tidak bisa dibayar | Kerjakan FD-43 dan FD-44 bersama atau tepat setelah M14 | [pembelian](modul/pembelian/terbuka.md) butir 5 |

## 4. Kolom dan tabel yang kurang

Tidak menunggu keputusan bisnis. Dikerjakan System Analyst (memperbarui ERD) dan developer, sebelum desain dikunci 15 Januari 2027.

| Yang kurang | Akibatnya bagi pengguna bila tidak ditambah | Rujukan |
|---|---|---|
| Tabel login di `erp_master` (akun, sesi, keanggotaan tenant, login dua langkah, kode cadangan), serta nilai batas gagal login, lama sesi, dan panjang sandi | Login tidak bisa dibangun seragam, dan aturan keamanannya ditebak developer | [fondasi](modul/fondasi/terbuka.md) butir 20 |
| Kode pesan dan parameternya di jejak audit (`AUDIT_EVENT`) | Jejak audit hanya tersimpan sebagai teks satu bahasa. Perlu ada sejak M0, karena data yang telanjur tersimpan tidak bisa diubah | [platform](modul/platform/terbuka.md) butir 11 |
| Kolom sesi akses dukungan (waktu pengajuan, durasi, alasan ditolak atau berakhir) | Bukti audit akses pihak luar ke data perusahaan tidak lengkap | [platform](modul/platform/terbuka.md) butir 13 |
| Aturan NIK pemasok perorangan dan kode validasi NPWP 16 digit, NIK, NITKU 22 digit | NIK tersimpan di kolom yang sama dengan NPWP, sehingga berisiko tampil terbuka | [master-data](modul/master-data/terbuka.md) butir 16 |
| Tanda "tidak punya sertifikat" untuk kontraktor | "Belum diisi" dan "memang tidak punya" terlihat sama, padahal tarif PPh-nya berbeda | [master-data](modul/master-data/terbuka.md) butir 21 |
| Jenis dokumen di pengaturan penomoran (`NUMBERING_SERIES`) | Purchase Request, PO, dan dokumen lain yang bukan voucher tidak bisa diberi nomor dari pengaturan series | [akun-dimensi](modul/akun-dimensi/terbuka.md) butir 16 |
| Jenis entri dan referensi eksternal di voucher | Isian di layar voucher, misalnya nomor referensi dari bank, tidak tersimpan | [voucher](modul/voucher/terbuka.md) butir 20 |
| Isian sisi PT lawan di baris voucher (akun, project, rekening) | Jurnal antar-PT yang masih draft kehilangan isian PT lawan sebelum diposting | [voucher](modul/voucher/terbuka.md) butir 21 |

## 5. Catatan penyelarasan

- **Voucher yang sudah disetujui tetapi gagal diposting belum punya jalan keluar.** SOP-07 meminta penyetuju menolaknya, sedangkan R-08.11 (DOC-25 K84) melarang voucher yang sudah disetujui kembali. Voucher itu menahan tutup buku lewat CL-01. Perlu keputusan System Analyst ([voucher](modul/voucher/terbuka.md) butir 10).
- **Jadwal Work Order belum memuat semua modul go-live.** Salinan task list yang dipakai masih 14 Desember 2026, sebelum K29, K30, dan K98. Tugas pengembangan 18 Januari–26 Februari di sana belum menyebut Purchase Request, Purchase Order, opname, maupun penjualan unit properti. Penjadwalannya perlu dibahas dengan PM.
- **Lingkup Sales diputuskan tim proyek 31 Desember 2026** (K98), terbuka untuk koreksi manajemen. Penjualan unit properti ikut go-live (K30) dan penjualan umum ditunda (K35).

## 6. Yang sudah dijawab sejak edisi 20 Desember 2026

Yang ditandai * diputuskan tim proyek dan terbuka untuk koreksi (DOC-25 K98).

| Nomor lama | Hasil |
|---|---|
| K-1 (sebagian) | Login dibuat di aplikasi, tanpa Keycloak (K51). Login dua langkah wajib untuk role keuangan dan admin* (K84) |
| K-5 Daftar akun | Kode dan nama usulan sudah dipakai*. Workshop COA 20 dan 27 Januari 2027, daftar final 3 Februari |
| K-8 Kasir gym | Stok gym tetap di sistem GFC sampai ringkasan kasir hariannya siap (K43). Tidak menahan go-live |
| K-10 Data wajib pemasok | Dibedakan menurut badan usaha, perorangan, dan kontraktor. Yang kurang hanya diperingatkan* (K91) |
| K-13 Jenis Biaya | Tabel dan layarnya sudah ada (K94, K96), dan daftar awalnya dipakai*. Pindah ke [modul Voucher Pengeluaran](modul/spk-pengeluaran/spec.md) |
| K-15 Persetujuan Stock Entry | Stock Entry tidak memakai persetujuan (K50) |
| K-16 Nomor Purchase Request dan PO | Format dan urutannya ditetapkan* (K90) |
| Tabel persetujuan `WORKFLOW_*` | Sudah masuk ERD, DOC-06 §5.4A (K50) |
| Penanda langkah DBO | Dikenali dari role `BU_APPROVER` (K77) |

