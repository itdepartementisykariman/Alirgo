# Bagian core yang belum lengkap

| | |
|---|---|
| Per tanggal | 20 Desember 2026 |
| Isi | Bagian core yang belum berstatus **Siap dibangun**, keputusan yang ditunggu, dan apa yang terpengaruh bila keputusan itu belum diambil |
| Sumber | Tabel **Kesiapan per bagian** di `spec.md` dan butir `terbuka.md` tiap modul; DOC-25 K11, K17, K29; task list Work Order ALIRGO_ERP (salinan 14 Des 2026) |
| Sifat | Ringkasan dan analisis System Analyst. Penjelasan dampak bisnis dan perkiraan tanggal adalah **usulan**, bukan keputusan. Aturan dan nilai tetap mengikuti dokumen acuan |

## Ringkasan

**Core** di sini mengikuti DOC-25 K29: core platform (tenant, user, role, hak akses, audit, status dokumen, penomoran, modul workflow, multi-bahasa, impor/ekspor, job terjadwal) dan core bisnis (struktur organisasi, master data grup, posting GL lewat satu jalur FD-17, buku stok, PPN). Core tetap dibangun dari awal untuk go-live 29 Maret 2027, walaupun fitur produk untuk lini bisnis lain menyusul setelahnya.

Ada **19 bagian core** yang belum siap dibangun: 11 di modul core (Platform, Fondasi, Struktur organisasi, Integrasi, Master data) dan 8 komponen core yang tempatnya di modul lain (Akun dan dimensi, Voucher, Stok).

Penyebabnya ada empat:

1. **Keputusan yang belum diambil** (§2). Paling mendesak: cara login dan pengelolaan akun pengguna, karena tanpa itu tidak ada yang bisa masuk ke aplikasi.
2. **Urutan pembangunan** (§3). Voucher baru bisa dicatat bila PT sudah aktif, tetapi syarat aktivasi PT baru lengkap di milestone yang lebih belakang.
3. **Tabel persetujuan `WORKFLOW_*` belum masuk ERD** (§3). Ini menahan semua langkah persetujuan.
4. **Kolom tabel yang kurang** (§4). Dikerjakan System Analyst dan developer, tidak menunggu keputusan bisnis.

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

| No | Modul | Bagian | Status | Penahan utama |
|---|---|---|---|---|
| 1 | [Platform](modul/platform/spec.md) | A. Akses dukungan platform (P1) | Sebagian | Sisi operator, kolom sesi, batas mode baca-tulis (K-19) |
| 2 | [Platform](modul/platform/spec.md) | B. Audit trail | Sebagian | Kolom kode pesan (§4), lama simpan (K-2), batas lihat (K-3) |
| 3 | [Fondasi](modul/fondasi/spec.md) | A. Login dan konteks tenant | **Ditahan** | Login dan IAM (K-1) |
| 4 | [Fondasi](modul/fondasi/spec.md) | D. Aktivasi Company | Sebagian | Urutan milestone (§3) |
| 5 | [Struktur organisasi](modul/organisasi/spec.md) | B. Inisiasi PT dari template | Sebagian | Bentuk template PT (K-4), urutan milestone (§3) |
| 6 | [Integrasi](modul/integrasi/spec.md) | A. API integrasi | Sebagian | Sistem sumber saat go-live (K-7), sistem Gym (K-8) |
| 7 | [Integrasi](modul/integrasi/spec.md) | B. Monitor dan rekonsiliasi | Sebagian | Data pembanding rekonsiliasi (K-9) |
| 8 | [Master data](modul/master-data/spec.md) | Pemasok (SCR-43) | Sebagian | Field wajib (K-10), identitas pajak perorangan (§4) |
| 9 | [Master data](modul/master-data/spec.md) | Impor master (SCR-57) | Sebagian | Sumber data selain GFC (K-11) |
| 10 | [Master data](modul/master-data/spec.md) | Akun default dan pengaturan keuangan (SCR-58) | Sebagian | Akun per Item Group (K-12), urutan milestone (§3) |
| 11 | [Master data](modul/master-data/spec.md) | Master Jenis Biaya | **Ditahan** | Daftar jenis biaya (K-13) |
| 12 | [Akun dan dimensi](modul/akun-dimensi/spec.md) | A. Chart of Accounts | Sebagian | Penyalinan akun ke semua PT (K-4); isi COA final (K-5) |
| 13 | [Akun dan dimensi](modul/akun-dimensi/spec.md) | C. Accounting Dimension | Sebagian | Master referensi (K-6), dimensi wajib di M3 (§3) |
| 14 | [Akun dan dimensi](modul/akun-dimensi/spec.md) | D. Series penomoran | Sebagian | Nomor dokumen operasional (§4), format nomor PR dan PO (K-16) |
| 15 | [Voucher](modul/voucher/spec.md) | A. Pencatatan voucher | Sebagian | Dua kolom (§4), validasi dari modul lain (§3) |
| 16 | [Voucher](modul/voucher/spec.md) | B. Modul workflow | Sebagian | Tabel `WORKFLOW_*` (§3), persetujuan saldo awal dan Stock Entry (K-15), penanda langkah DBO (§4) |
| 17 | [Voucher](modul/voucher/spec.md) | D. Koreksi dan reversal | Sebagian | Koreksi jurnal dari dokumen (K-14) |
| 18 | [Voucher](modul/voucher/spec.md) | F. Jurnal antar-PT berpasangan | Sebagian | Belum ada milestone (§3), kolom PT lawan (§4), reversal dari PT lawan (K-18) |
| 19 | [Stok](modul/stok/spec.md) | C. Repost transaksi mundur tanggal | Sebagian | Koreksi yang mengenai bulan tertutup (K-17) |

Tidak dimasukkan karena bukan core: Penjelajah COA (P1, tampilan saja), opname dan transfer antar-PT di Stok, serta bagian modul transaksi (Pembelian, Penjualan, Faktur).

## 2. Keputusan yang ditunggu

Diurutkan dari yang paling cepat dibutuhkan. "Bila belum diputuskan" adalah default sementara di `terbuka.md`: developer boleh membangun dengan default itu, tetapi bisa perlu diubah setelah keputusan keluar.

### K-1. Cara login dan pengelolaan akun pengguna

- **Pertanyaannya:** apakah Isykariman sudah punya sistem login terpusat (IAM)? Bila belum, Keycloak dijalankan di mana dan siapa yang mengoperasikan? Bagaimana user baru didaftarkan: diundang lewat email, disinkronkan dari sistem lain, atau dibuat manual oleh admin? Bagaimana aplikasi tahu user itu milik perusahaan (tenant) mana?
- **Kenapa penting:** ini pintu masuk semua modul. Tanpa login, tidak ada fitur yang bisa diuji oleh pengguna, dan pelatihan operator setelah go-live (30 Maret) butuh akun yang sudah siap.
- **Yang terpengaruh:** Fondasi A (login), pembuatan user di layar User dan Role, middleware tenant di Platform, dan seluruh uji UAT.
- **Bila belum diputuskan:** bagian login **ditahan**. Masukan SA di ADR-008: Keycloak, satu realm per tenant, user baru lewat undangan.
- **Yang memutuskan:** tim developer (Engineering Lead dan Platform), dengan data dari IT Isykariman.
- **Perlu sebelum:** M1, sekitar 18 Januari 2027.
- **Rujukan:** [fondasi/terbuka.md](modul/fondasi/terbuka.md) butir 2–4, [ADR-008](keputusan/ADR-008_Login-dan-IAM.md).

### K-2. Lama simpan jejak audit dan bukti transaksi

- **Pertanyaannya:** berapa lama jejak audit (siapa mengubah apa, kapan) dan lampiran (foto nota, faktur, bukti transfer) wajib disimpan? Apakah ada kewajiban mengekspor atau menghapus data, misalnya saat pelanggan berhenti?
- **Kenapa penting:** menentukan besar penyimpanan dan biaya, serta kesiapan saat diperiksa auditor atau kantor pajak. Kewajiban hukumnya perlu dipastikan Finance dan Legal; dokumen belum mencatat nilai usulan.
- **Yang terpengaruh:** Platform B (audit trail), pengarsipan, dan uji NFR-012.
- **Bila belum diputuskan:** semua disimpan tanpa batas waktu, tanpa job penghapusan. Penulisan audit tidak tertahan.
- **Yang memutuskan:** Platform/Security, dengan masukan Finance.
- **Perlu sebelum:** go-live.
- **Rujukan:** [platform/terbuka.md](modul/platform/terbuka.md) butir 1 (Q-014, QD-010, CFG-N05).

### K-3. Siapa boleh melihat isi jejak audit

- **Pertanyaannya:** jejak audit menyimpan nilai sebelum dan sesudah perubahan. Tenant Administrator (biasanya IT) tidak punya hak keuangan, tetapi lewat hak lihat audit bisa melihat nilai voucher. Data apa yang disamarkan, dan siapa boleh melihat kejadian yang tidak terkait satu PT?
- **Kenapa penting:** pemisahan tugas (SoD) dan kerahasiaan data keuangan serta data pribadi (nomor rekening, NPWP, NIK).
- **Yang terpengaruh:** Platform B (layar jejak audit SCR-25).
- **Bila belum diputuskan:** usulan SA: nomor rekening, NPWP, dan NIK disamarkan; nilai voucher hanya tampil bagi yang juga punya hak lihat voucher; kejadian tanpa PT hanya untuk pemegang scope tenant.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Finance Controller bersama IT.
- **Perlu sebelum:** layar audit dibangun.
- **Rujukan:** [platform/terbuka.md](modul/platform/terbuka.md) butir 16.

### K-4. Bentuk template PT dan penyalinan akun ke semua PT

- **Pertanyaannya:** template PT grup disimpan sebagai tabel template tersendiri, atau memakai satu PT sebagai acuan? Bila Accounting menambah satu akun di COA grup, bagaimana akun itu disalin ke semua PT, dan apa yang terjadi bila kodenya sudah dipakai di salah satu PT?
- **Kenapa penting:** grup memakai satu COA bersama untuk banyak PT (data mockup memuat 17 PT; daftar resmi menunggu DOC-25 TA-13). Tanpa template dan penyalinan, PT baru harus disiapkan manual satu per satu, dan akun baru harus ditambahkan di setiap PT. Risikonya COA antar-PT tidak seragam, sehingga laporan berjenjang dan konsolidasi grup tidak cocok.
- **Yang terpengaruh:** Struktur organisasi B (wizard PT baru), Akun dan dimensi A (FR-008, P0).
- **Bila belum diputuskan:** wizard menyalin yang sudah ada dan menyimpan PT sebagai DRAFT. Penyalinan akun ke semua PT belum bisa dibangun.
- **Yang memutuskan:** belum ditetapkan di dokumen (usulan: Tech Lead).
- **Perlu sebelum:** M2 untuk penyalinan akun (sekitar 25 Januari), M9 untuk PT baru.
- **Rujukan:** [organisasi/terbuka.md](modul/organisasi/terbuka.md) butir 2, [akun-dimensi/terbuka.md](modul/akun-dimensi/terbuka.md) butir 3 (QD-016).

### K-5. Daftar akun (COA) final

- **Pertanyaannya:** ini sudah diputuskan (K17): COA final diisi setelah fase development, dan semua kode akun di dokumen masih usulan. Yang tersisa adalah tenggatnya.
- **Kenapa penting:** COA tidak menahan pembuatan program, tetapi semua transaksi dan saldo awal memakai akun. Catatan SA: karena saldo awal diimpor per akun, COA final sebaiknya siap sebelum migrasi uji (1–5 Maret) dan dry run (25–26 Maret), bukan baru saat go-live.
- **Yang terpengaruh:** Akun dan dimensi A, saldo awal, migrasi, laporan keuangan.
- **Bila belum diputuskan:** uji memakai COA contoh. Kode akun tidak boleh ditulis di program (aturan emas 22).
- **Yang memutuskan:** Finance dan Accounting.
- **Perlu sebelum:** transaksi pertama; sebaiknya sebelum migrasi uji.
- **Rujukan:** [akun-dimensi/terbuka.md](modul/akun-dimensi/terbuka.md) butir 4 (TA-01, DOC-25 K17).

### K-6. Master untuk dimensi analisis tambahan

- **Pertanyaannya:** bila Accounting menambah dimensi analisis selain project dan Cost Center, daftar nilainya boleh diambil dari master apa saja?
- **Kenapa penting:** menentukan laporan analisis tambahan apa yang bisa dibuat Accounting tanpa bantuan developer. Tidak menahan go-live, karena dimensi wajib saat go-live hanya project.
- **Yang terpengaruh:** Akun dan dimensi C (pilihan master referensi di SCR-06).
- **Bila belum diputuskan:** usulan: struktur organisasi (`ORG_UNIT`) dan master Cost Center.
- **Yang memutuskan:** Finance dan Data Owner.
- **Perlu sebelum:** M6.
- **Rujukan:** [akun-dimensi/terbuka.md](modul/akun-dimensi/terbuka.md) butir 2 (QD-009, GAP-06).

### K-7. Sistem di luar ERP yang mengirim transaksi saat go-live

- **Pertanyaannya:** sistem apa saja yang mengirim transaksi ke pembukuan saat go-live? Sales, Procurement, dan Inventory adalah modul ERP sendiri. Payroll tidak punya modul di ERP karena penggajian di luar lingkup.
- **Kenapa penting:** bila ada sistem luar (misalnya payroll), perlu dibangun API, karantina data yang gagal, dan tombol coba ulang. Bila tidak ada, pekerjaan itu bisa ditunda dan jurnal payroll dicatat dengan cara lain.
- **Yang terpengaruh:** Integrasi A, daftar sistem sumber (`SOURCE_SYSTEM`), beban kerja developer.
- **Bila belum diputuskan:** hanya jalur untuk modul ERP sendiri yang dibangun.
- **Yang memutuskan:** Product Owner.
- **Perlu sebelum:** M8, sekitar 8 Februari.
- **Rujukan:** [integrasi/terbuka.md](modul/integrasi/terbuka.md) butir 1 (Q-005, CFG-K01).

### K-8. Cara data kasir Gym masuk ke ERP

- **Pertanyaannya:** sistem Gym menyediakan API, atau hanya ekspor file? Sudah diputuskan penjualan kasir Gym masuk sebagai Sales Invoice ringkasan harian per gudang, tetapi caranya belum dirancang.
- **Kenapa penting:** menentukan apakah pendapatan dan stok Gym masuk otomatis atau harus diimpor manual setiap hari oleh Finance. Penerimaan Gym lainnya (BREQ-033) masih usulan.
- **Yang terpengaruh:** Integrasi A; di luar core, juga bagian "SI dengan update stok, kasir gym" di Penjualan yang masih ditahan.
- **Bila belum diputuskan:** kontrak untuk sumber luar belum dibangun.
- **Yang memutuskan:** IT Gym.
- **Perlu sebelum:** M8, bila Gym ikut go-live.
- **Rujukan:** [integrasi/terbuka.md](modul/integrasi/terbuka.md) butir 2 (OQ-FIN-12).

### K-9. Data pembanding untuk rekonsiliasi transaksi

- **Pertanyaannya:** untuk setiap modul, dokumen apa yang dicocokkan dengan jurnal, nilai apa yang dibandingkan, dan berapa toleransi selisihnya?
- **Kenapa penting:** ini cara memastikan setiap pesanan, penerimaan barang, dan faktur sudah terjurnal dengan nilai yang benar. Checklist tutup buku CL-04 ("rekonsiliasi integrasi tanpa item MISSING") aktif dan **menahan tutup buku** (CFG-I04). Bila data pembandingnya belum disepakati, tutup buku bulan pertama setelah go-live berisiko tertahan atau tidak bermakna.
- **Yang terpengaruh:** Integrasi B (monitor dan rekonsiliasi, SCR-22), checklist CL-04.
- **Bila belum diputuskan:** monitor dibangun; rekonsiliasi diuji dengan sistem sumber tiruan.
- **Yang memutuskan:** pemilik modul operasional (Sales, Procurement, Inventory).
- **Perlu sebelum:** M8 untuk kontraknya, M13 untuk datanya (sekitar 15 Februari).
- **Rujukan:** [integrasi/terbuka.md](modul/integrasi/terbuka.md) butir 3 (GAP-07).

### K-10. Data wajib saat mendaftarkan pemasok

- **Pertanyaannya:** field apa yang wajib diisi di master pemasok: kategori, status, termin, lead time, rekening bank? Rating sudah dijawab (diperbarui tim Procurement).
- **Kenapa penting:** kualitas data pemasok menentukan kelancaran pembayaran ke rekening yang benar dan template impor pemasok saat migrasi.
- **Yang terpengaruh:** Master data (SCR-43) dan template impor pemasok.
- **Bila belum diputuskan:** tabel dasar pemasok tetap dibangun; aturan wajibnya menyusul.
- **Yang memutuskan:** Procurement.
- **Perlu sebelum:** M12, sekitar 18 Januari.
- **Rujukan:** [master-data/terbuka.md](modul/master-data/terbuka.md) butir 1 (TA-10, HD-01, OQ-PRC-19).

### K-11. Sumber data selain GFC untuk migrasi

- **Pertanyaannya:** data barang dan pemasok dari 23 spreadsheet Procurement dan sistem unit lain, mana yang dimigrasikan dan bagaimana dipetakan? Saat ini hanya data GFC yang sudah dipetakan.
- **Kenapa penting:** tanpa pemetaan, unit selain GFC masuk go-live tanpa master barang dan pemasok yang lengkap, dan saldo awal persediaannya tidak bisa diimpor.
- **Yang terpengaruh:** Master data (impor SCR-57), migrasi uji, dry run, cutover.
- **Bila belum diputuskan:** mesin impor dan pemetaan GFC tetap dibangun.
- **Yang memutuskan:** Manajemen, Finance, dan Procurement.
- **Perlu sebelum:** persiapan migrasi, paling lambat migrasi uji 1–5 Maret.
- **Rujukan:** [master-data/terbuka.md](modul/master-data/terbuka.md) butir 3 (TA-13, HD-05, OQ-PRC-20).

### K-12. Akun pendapatan dan beban per kelompok barang

- **Pertanyaannya:** sudah diputuskan untuk go-live satu akun default per PT (DOC-25 A2), dan akun per kelompok barang (Item Group) adalah usulan pengembangan. Tetapi FR-MD-003 masih menulisnya sebagai P0, dan QD-022 masih perlu konfirmasi.
- **Kenapa penting:** menentukan apakah jurnal otomatis dari faktur langsung memakai akun yang tepat per jenis barang atau jasa, atau Accounting harus mengatur akun di tiap barang.
- **Yang terpengaruh:** Master data (SCR-58), jurnal dari faktur dan penerimaan barang.
- **Bila belum diputuskan:** urutan pencarian akun dibangun lengkap, tetapi Item Group Default dikosongkan saat go-live. Akun beban wajib diisi di tiap barang non-stok.
- **Yang memutuskan:** Accounting.
- **Perlu sebelum:** M12.
- **Rujukan:** [master-data/terbuka.md](modul/master-data/terbuka.md) butir 7.

### K-13. Daftar jenis biaya rutin

- **Pertanyaannya:** apa saja jenis biaya rutin yang dibayar tanpa PO (misalnya pajak, BPJS, dan pembayaran rutin lain), beserta akun default dan bukti yang wajib dilampirkan?
- **Kenapa penting:** pembayaran rutin non-PO memakai daftar ini. Sampai daftarnya ada, belanja langsung jenis biaya dan pengeluaran non-PO lewat Voucher Pengeluaran tetap ditahan.
- **Yang terpengaruh:** Master Jenis Biaya; di luar core, Pembelian B (belanja langsung jenis biaya) dan modul SPK dan Voucher Pengeluaran (M17).
- **Bila belum diputuskan:** tidak dibangun di M12. Master Kontrak tidak ikut go-live (K1): nomor kontrak dan periode diisi sebagai teks.
- **Yang memutuskan:** Finance dan Accounting.
- **Perlu sebelum:** M17.
- **Rujukan:** [master-data/terbuka.md](modul/master-data/terbuka.md) butir 4 (TA-09, HD-07).

### K-14. Cara mengoreksi jurnal yang berasal dari dokumen

- **Pertanyaannya:** jurnal yang terbentuk dari faktur, penerimaan barang, atau pengiriman, apakah boleh dibalik langsung di layar voucher, atau hanya dikoreksi lewat dokumen sumbernya (batal, retur, penyesuaian)? Usulan saat ini masih **Asumsi** (R-41.9).
- **Kenapa penting:** menentukan cara kerja Accounting saat menemukan jurnal yang salah, dan menjaga dokumen dan jurnal tetap sama nilainya.
- **Yang terpengaruh:** Voucher D (koreksi dan reversal).
- **Bila belum diputuskan:** tombol Reversal disembunyikan untuk voucher yang punya dokumen sumber. Reversal karena dokumen dibatalkan tidak perlu persetujuan voucher.
- **Yang memutuskan:** Finance.
- **Perlu sebelum:** M4, sekitar 1 Februari.
- **Rujukan:** [voucher/terbuka.md](modul/voucher/terbuka.md) butir 14.

### K-15. Persetujuan untuk saldo awal dan pergerakan stok lain

- **Pertanyaannya:** apakah impor saldo awal GL perlu disetujui sebelum diposting? Apakah Stock Entry (penerimaan lain, pemakaian, transfer dalam satu PT) juga perlu persetujuan?
- **Kenapa penting:** saldo awal menentukan semua laporan setelah go-live, dan pemakaian barang langsung mengurangi stok dan membentuk beban. Persetujuan menambah kontrol, tetapi juga menambah langkah kerja di gudang dan Accounting.
- **Yang terpengaruh:** Voucher B (modul workflow), Stok, Saldo awal.
- **Bila belum diputuskan:** daftar dokumen berpersetujuan mengikuti DOC-24 §10.1; keduanya belum termasuk.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Finance dan Accounting.
- **Perlu sebelum:** M4 untuk mesin persetujuan, M7 dan M13 untuk dokumennya.
- **Rujukan:** [voucher/terbuka.md](modul/voucher/terbuka.md) butir 1, [stok/terbuka.md](modul/stok/terbuka.md) butir 1 (OQ-WF-02).

### K-16. Format nomor Purchase Request dan PO

- **Pertanyaannya:** format nomor final untuk Purchase Request dan PO. Usulan saat ini `001/7/PR/GKJ/2026`, dengan nomor PO diturunkan dari nomor PR. Format ini memakai kode cabang dan bulan satu digit, yang belum bisa dibentuk dari pengaturan penomoran.
- **Kenapa penting:** nomor dicetak di dokumen yang diterima pemasok dan dipakai untuk menelusuri pembelian.
- **Yang terpengaruh:** Akun dan dimensi D (series penomoran); di luar core, Pembelian.
- **Bila belum diputuskan:** pengaturan penomoran dibangun dengan daftar komponen nomor yang mudah ditambah.
- **Yang memutuskan:** Procurement.
- **Perlu sebelum:** modul Pembelian dibangun. Catatan: Pembelian belum ada di tugas Work Order Januari–Februari (lihat §5).
- **Rujukan:** [akun-dimensi/terbuka.md](modul/akun-dimensi/terbuka.md) butir 17 (OQ-PRC-04, FR-PU-020).

### K-17. Koreksi stok mundur tanggal yang mengenai bulan yang sudah ditutup

- **Pertanyaannya:** bila ada transaksi stok bertanggal mundur yang mengubah nilai persediaan di bulan yang sudah ditutup, koreksinya dicatat dengan tanggal apa (R-40.6 masih **Asumsi**), dan bagaimana menandai permintaan perhitungan ulang yang gagal sebagai sudah dikoreksi?
- **Kenapa penting:** menentukan laporan bulan mana yang berubah dan menjaga laporan bulan yang sudah ditutup tidak bergeser diam-diam.
- **Yang terpengaruh:** Stok C (repost), checklist tutup buku CL-10.
- **Bila belum diputuskan:** usulan SA: tambah aksi "Tandai sudah dikoreksi" dengan alasan dan rujukan voucher; tanggal voucher penyesuaian mengikuti dokumen yang terdampak.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Accounting dan Controller.
- **Perlu sebelum:** M13 dan M16.
- **Rujukan:** [stok/terbuka.md](modul/stok/terbuka.md) butir 20. Lihat catatan K11 di §5.

### K-18. Pembalikan jurnal antar-PT

- **Pertanyaannya:** jurnal antar-PT selalu berpasangan (satu di PT asal, satu di PT lawan). Bila salah, siapa yang boleh membaliknya, dan bolehkah dimulai dari PT lawan?
- **Kenapa penting:** piutang dan utang antar-PT harus selalu sama di kedua PT. Pembalikan dari dua arah berisiko membuat pasangannya tidak sinkron.
- **Yang terpengaruh:** Voucher F (jurnal antar-PT).
- **Bila belum diputuskan:** pembalikan hanya dimulai dari voucher asal; satu voucher hanya boleh punya satu PT lawan.
- **Yang memutuskan:** belum ditetapkan di dokumen. Usulan: Finance.
- **Perlu sebelum:** jurnal antar-PT dibangun (belum punya milestone, lihat §3).
- **Rujukan:** [voucher/terbuka.md](modul/voucher/terbuka.md) butir 22.

### K-19. Akses tim dukungan Alirgo ke data perusahaan (P1)

- **Pertanyaannya:** saat tim dukungan Alirgo perlu masuk ke data Isykariman untuk membantu, persetujuan Tenant Administrator sudah jelas. Yang belum: mode baca saja atau boleh mengubah, aksi apa yang tetap dilarang, dan apa yang dicatat.
- **Kenapa penting:** kerahasiaan data keuangan dan jejak bukti bila terjadi perubahan oleh pihak luar. Prioritas P1, jadi boleh menyusul setelah go-live.
- **Yang terpengaruh:** Platform A (akses dukungan, SOP-19).
- **Bila belum diputuskan:** usulan SA: mode awal selalu baca saja, mode ubah dipilih Tenant Administrator saat menyetujui; operator tetap dilarang mengubah user, role, dan menyetujui sesinya sendiri.
- **Yang memutuskan:** Tenant Administrator Isykariman bersama tim platform.
- **Perlu sebelum:** fitur akses dukungan dibangun (P1).
- **Rujukan:** [platform/terbuka.md](modul/platform/terbuka.md) butir 12–15.

## 3. Urutan pembangunan yang perlu digeser

Ini bukan keputusan bisnis. Pengaruhnya ke jadwal uji: tanpa penyesuaian, sebagian fitur baru bisa diuji menyeluruh beberapa minggu lebih lambat, sehingga waktu QA dan UAT (15–26 Maret) makin sempit.

| Masalah | Akibatnya | Saran SA | Rujukan |
|---|---|---|---|
| Voucher hanya bisa dicatat untuk PT yang sudah aktif, tetapi syarat aktivasi PT baru lengkap di M2, M9, M11 (rekening bank), dan M12 (akun default) | Pencatatan dan posting voucher tidak bisa diuji dengan PT sungguhan sampai rekening bank selesai | Tab Company Accounts (SCR-58) dibangun di M2; master rekening bank minimal di M9. Sementara itu aktivasi diuji dengan data seed | [fondasi](modul/fondasi/terbuka.md) butir 5, [organisasi](modul/organisasi/terbuka.md) butir 3, [master-data](modul/master-data/terbuka.md) butir 5, [voucher](modul/voucher/terbuka.md) butir 7 |
| Project wajib di setiap baris jurnal sejak M3, tetapi pengaturan dimensi baru di M6 | Aturan "setiap voucher seimbang per project" belum bisa diuji lengkap di M3 | Tabel dan validasi dimensi wajib dibangun di M3 | [akun-dimensi](modul/akun-dimensi/terbuka.md) butir 5 |
| Tabel persetujuan `WORKFLOW_*` belum masuk ERD | Semua langkah persetujuan (voucher, pembayaran, MR, PO, harga dan kredit SO, opname) belum bisa dibangun | Masukkan tabel `WORKFLOW_*` (DOC-24 §11) ke ERD sebelum M4 | [voucher](modul/voucher/terbuka.md) butir 1 |
| Jurnal antar-PT (FD-30) dan template jurnal (FD-32) tidak punya milestone | Transaksi antar-PT berisiko tidak terjadwal | FD-30 dikerjakan di M4 sesudah reversal; FD-32 menyusul | [voucher](modul/voucher/terbuka.md) butir 8 |
| Integrasi (M8) selesai sebelum ada dokumen operasional nyata (M13) | Rekonsiliasi baru bisa diuji dengan data asli setelah modul stok jadi | Uji M8 dengan sistem sumber tiruan, ulangi di M13 | [integrasi](modul/integrasi/terbuka.md) butir 4 |

## 4. Kolom tabel yang kurang

Tidak menunggu keputusan bisnis. Dikerjakan System Analyst (memperbarui ERD) dan developer.

| Yang kurang | Akibatnya bagi pengguna bila tidak ditambah | Rujukan |
|---|---|---|
| Kode pesan dan parameternya di jejak audit (`AUDIT_EVENT`) | Jejak audit hanya tersimpan sebagai teks satu bahasa, tidak bisa ditampilkan dalam bahasa lain. Perlu ada sejak M0, karena data yang telanjur tersimpan tidak bisa diubah | [platform](modul/platform/terbuka.md) butir 11 |
| Kolom sesi akses dukungan (waktu pengajuan, durasi, alasan ditolak atau berakhir) | Bukti audit akses pihak luar ke data perusahaan tidak lengkap | [platform](modul/platform/terbuka.md) butir 13 |
| NIK pemasok perorangan dan kode validasi NPWP 16 digit, NIK, NITKU 22 digit | Pemasok perorangan, misalnya warga penjual material alam (FR-PU-018), tidak bisa dicatat rapi dengan KTP-nya | [master-data](modul/master-data/terbuka.md) butir 16 |
| Jenis dokumen di pengaturan penomoran (`NUMBERING_SERIES`) | Quotation, Sales Order, Material Request, dan PO tidak bisa diberi nomor dari pengaturan series | [akun-dimensi](modul/akun-dimensi/terbuka.md) butir 16 |
| Jenis entri dan referensi eksternal di voucher | Isian di layar voucher, misalnya nomor referensi dari bank atau pemasok, tidak tersimpan | [voucher](modul/voucher/terbuka.md) butir 20 |
| Isian sisi PT lawan di baris voucher (akun, project, rekening) | Jurnal antar-PT yang masih draft kehilangan isian PT lawan sebelum diposting | [voucher](modul/voucher/terbuka.md) butir 21 |
| Penanda langkah persetujuan milik DBO | Aturan "pengajuan oleh DBO langsung disetujui di langkah DBO" (SOD-01) tidak bisa dijalankan | [voucher](modul/voucher/terbuka.md) butir 9 |

## 5. Catatan penyelarasan

- **Checklist CL-10 sudah hanya peringatan.** Sejak DOC-25 K11 (17 Des 2026), CL-09 sampai CL-12 tidak menahan tutup buku. Butir 20 di [stok/terbuka.md](modul/stok/terbuka.md) masih menulis CL-10 menahan tutup buku selama ada repost yang gagal, sehingga perlu diselaraskan. Pertanyaan K-17 tetap berlaku.
- **Jadwal Work Order belum memuat semua modul go-live.** K29 memasukkan Procurement, Sales, dan Inventory ke go-live Maret. Tugas pengembangan 18 Januari–26 Februari di task list (salinan 14 Des 2026, sebelum K29) belum menyebut Material Request, Purchase Order, Sales Order, Delivery Note, maupun opname; tugas itu baru ada di 4.1.7 dan 4.1.8 (Mei 2027). Penjadwalannya perlu dibahas dengan PM.
