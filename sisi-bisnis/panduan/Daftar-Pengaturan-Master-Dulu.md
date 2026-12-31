# Daftar pengaturan: buat masternya dulu

| | |
|---|---|
| Versi | 0.22 · 31 Desember 2026 |
| Status | Struktur di bagian 5 dan U-01 **disetujui pengguna** 24 Desember 2026. Lainnya **Usulan** tim IT, dan nilai bawaan boleh diubah pemiliknya kapan saja |
| Alasan | Alasan dan dasar setiap usulan ada di [usulan jawaban](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/06-Usulan-Jawaban-Pertanyaan-Terbuka.md), nomor UJ di sini merujuk ke sana |
| Dasar | Arahan manajer IT "buat master dulu, kustomisasi nanti" (disampaikan 24 Desember 2026, artinya **perlu konfirmasi**) dan [DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K17: wadah dulu, isi menyusul |
| Cakupan | Pertanyaan terbuka di modul properti, ditambah beberapa pertanyaan umum yang menahan desain |

## 1. Cara kerjanya

1. Bangun **satu alur standar**, bukan semua kemungkinan alur.
2. Hal yang bisa berbeda dijadikan **pengaturan** dengan nilai bawaan, sehingga development tidak menunggu jawaban.
3. Nilai yang belum diisi memunculkan **peringatan**, tidak menghentikan pekerjaan. Persetujuan dan hak akses tetap wajib.
4. Pertanyaan yang menyangkut akuntansi, pajak, hukum, dan lingkup go-live **tidak dijawab lewat pengaturan** (bagian 6).

Alur standar properti: harga terendah dan HPP anggaran dari Finance proyek → persetujuan proyek oleh DBO → keep atau booking → pengajuan PPJB → PPJB → pembayaran → lunas. Serah terima dan dokumen hak menyusul setelah go-live.

## 2. Data master properti

| Master | Isi utama | Diisi oleh |
|---|---|---|
| Proyek dan tahap | Nama, PT, status persetujuan | IT dan admin proyek |
| Tipe unit | Nama, jenis produk (rumah, rukos, kavling, kios, wisata, makam), HPP anggaran ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K56), titik impas (K89) | Admin proyek; HPP anggaran dan titik impas oleh Finance proyek |
| Cara bayar per tipe unit | Template jadwal, kenaikan dari harga tunai, harga terendah, yang bila kosong dihitung sistem ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K38, K89) | Harga oleh admin proyek, harga terendah oleh Finance proyek |
| Unit | Blok, nomor, luas, harga tunai, status | Admin proyek, lewat impor Excel |
| Pelanggan | Master pelanggan yang sudah ada | Admin penjualan |
| Alasan batal | Daftar alasan dan aturan potongannya | Finance |
| Jenis akad | Daftar pilihan | Legal/syariah |
| Jenis hak | SHM, HGB, Hak Pakai, SHM sarusun, hak penggunaan petak. Dipilih per tipe unit (UJ-13) | Legal |
| Template jadwal bayar | Baris booking, DP, dan angsuran | Finance |

## 3. Pengaturan properti

**Semua angka di daftar ini isian, bukan ketetapan di dalam program** (DOC-25 K80). Perubahannya berlaku untuk keep, booking, atau dokumen berikutnya; yang sudah berjalan tidak berubah.

Diisi untuk grup, lalu hanya PT atau proyek yang berbeda. Sistem membaca nilai proyek, lalu PT, lalu grup, lalu nilai bawaan (DOC-25 K74). Perubahan P-12 dan P-16 berlaku setelah disetujui Finance Controller; yang lain langsung berlaku.

**Siapa yang mengubah di sistem** (DOC-25 K76): DBO mengubah P-01, P-02, P-03, dan P-13 untuk proyek yang dipegangnya. Pengaturan lain, serta nilai grup dan PT, diubah Finance Administrator atas keputusan pemilik di kolom "Diisi oleh". DBO dapat melihat semuanya. Pengelola keempat pengaturan itu diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Properti.

| No | Pengaturan | Pilihan | Nilai bawaan | Diisi oleh | Menjawab |
|---|---|---|---|---|---|
| P-01 | Masa berlaku keep | Hari, boleh kosong | Kosong: unit tidak lepas otomatis, tetapi ditandai di daftar. **Isian awal sementara: 3 hari** (DOC-25 K80). **Perlu diisi sebelum harga pertama kali diubah**, karena keep tanpa batas menahan harga lama tanpa batas ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K39) | Properti | Data menyusul, UJ-01 |
| P-02 | Masa berlaku booking | Hari, boleh kosong | Sama seperti P-01. **Isian awal: 14 hari kalender** (DOC-25 K80, K98) | Properti | UJ-01, terbuka untuk koreksi Properti |
| P-03 | Pengingat sebelum masa habis | Hari, boleh kosong | Kosong: pengingat dikirim pada hari terakhir. **Isian awal: 1 hari untuk keep, 3 hari untuk booking** (DOC-25 K80, K98) | Properti | UJ-01, terbuka untuk koreksi Properti |
| P-04 | Uang saat masa keep atau booking habis | Dikembalikan · dipotong · diperiksa Finance | Keep dikembalikan penuh. Booking dihitung sesuai K19, Finance yang menetapkan. Pilihan "hangus" tidak disediakan sebelum PPJB | Finance | OQ-PROP-07, UJ-02 |
| P-05 | Potongan saat batal | Per alasan batal | Sistem menghitung usulan sesuai K19, Finance yang menetapkan | Finance | K19 |
| P-06 | Penyetuju diskon | Role di modul workflow | DBO, untuk semua diskon. **Diputuskan** ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K31) | Properti | OQ-PROP-09, UJ-03 |
| P-07 | Batas diskon | — | **Tidak dipakai**: semua diskon ke DBO (K31). Nomornya tidak dipakai lagi | — | UJ-03 |
| P-08 | Accounting pada diskon | Diberi tahu · ikut menyetujui | Diberi tahu | Accounting | OQ-PROP-09, UJ-03 |
| P-09 | Daftar periksa persetujuan proyek | Daftar butir, boleh kosong | Tujuh butir: tata ruang, hak tanah, status kepemilikan, PBG, jaminan pembangunan, RAB, dan daftar harga. Yang belum lengkap hanya peringatan. **Diputuskan** ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K36) | DBO | OQ-PROP-08, UJ-04 |
| P-10 | Jenis akad di PPJB | Dari master jenis akad | Kosong dengan peringatan. Peringatan juga muncul bila akad salam memakai angsuran | Legal/syariah | OQ-PROP-10, UJ-14 |
| P-11 | Denda telat bayar | Tidak · ya, dengan aturan | Tidak. Sistem hanya mengirim pengingat dan menandai tunggakan | Properti, Legal/syariah | Recap no. 14, UJ-15 |
| P-12 | Ganti nama dan pindah unit | Tidak boleh · boleh dengan persetujuan | Boleh dengan persetujuan DBO sejak booking, dan uang yang sudah masuk ikut terbawa. Ganti nama hanya untuk koreksi, ahli waris, atau keluarga, dan ditahan sampai bukti pajak pembeli lama ada. Pindah unit hanya di PT dan proyek yang sama. **Diputuskan** ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K86) | Finance, atas usul DBO | Recap no. 6, UJ-07, TA-53 |
| P-13 | Stok tampil publik | Ya · tidak | Tidak. Dinyalakan per proyek, tanpa data pembeli (P1) | Properti | FR-PROP-09 |
| P-14 | Daftar periksa sebelum PPJB | Daftar butir | **11 butir** (DOC-25 K91, **perlu konfirmasi** Legal). **Tingkat proyek:** (2) tanah tidak sedang dijaminkan; (4) jalan, saluran, dan sarana, serta pernyataan listrik dan air; (5) keterbangunan 20% **dari seluruh unit dan sarana di perumahan itu**, dengan laporan konsultan pengawas; (6) isi baku PPJB lengkap; (10) pasal PPN bila fasilitas gugur dan pasal keterlambatan bayar. **Tingkat pembeli:** (1) status tanah, dan sertifikat diperlihatkan; (3) PBG, dan salinannya diserahkan; (7) draf dipelajari 7 hari kerja; (8) ditandatangani di hadapan notaris; (9) jadwal pembangunan, PPJB, akta jual beli, dan serah terima diberitahukan; (11) jenis akad sesuai jawaban DPS. Yang belum lengkap hanya peringatan | Legal | UJ-05 |
| P-15 | Batas uang masuk sebelum syarat PPJB lengkap | Persen dari harga | 80%, hanya peringatan. Boleh diturunkan, tidak dapat dinaikkan, karena itu batas undang-undang (DOC-25 K91) | Legal, Finance | UJ-06 |
| P-16 | PPN uang pembeli dihitung otomatis | Mati · menyala, per PT | Mati. Dinyalakan setelah konsultan pajak menjawab, dan hanya berpengaruh pada PT yang sudah PKP. Berlaku untuk uang yang masuk sesudahnya. Perlakuan PPN (dipungut, ditanggung pemerintah, dibebaskan) diisi di tipe unit dan tiap penjualan ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K71) | Accounting | UJ-10 |
| P-17 | Batas setor uang tunai pembeli | Hari kerja, boleh kosong | 1 hari kerja sejak uang diterima. Hanya peringatan. **Usulan** (DOC-25 K80). Sampai tanggal terimanya disimpan di sistem, batas ini dijalankan sebagai aturan kerja di SOP-35 | Finance, Properti | TA-32 |
| P-18 | Batas pengembalian uang pembeli setelah batal | Hari kalender | 30 hari sejak surat batal ditandatangani. Boleh diperkecil, tetapi tidak lebih dari 30 untuk batal sebelum PPJB, karena itu batas PP 12/2021. **Usulan** (DOC-25 K80) | Finance, Legal | K19, R-47.3 |
| P-19 | Umur tunggakan sebelum batal karena lalai | Hari kalender | 90 hari sejak tagihan tertua jatuh tempo. Bila belum tercapai, sistem hanya memperingatkan. **Usulan** ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K88) | Properti, Legal | R-47.13, TA-55 |
| P-20 | Tenggat surat peringatan terakhir | Hari kalender | 14 hari sejak tanggal suratnya. Bila belum lewat, sistem hanya memperingatkan. **Usulan** (DOC-25 K88) | Legal | R-47.13, TA-55 |
| P-21 | Batas perpanjangan keep dan booking | Angka kali; 0 = tidak boleh | 1 kali, masing-masing untuk keep dan booking. Lamanya mengikuti P-01 atau P-02. **Usulan** (DOC-25 K90) | Properti | R-45.17, TA-57 |
| P-22 | Kavling tanpa rumah boleh dijual | Mati · menyala, per proyek | **Mati.** Dinyalakan setelah jawaban tertulis Legal; perubahannya disetujui orang kedua. **Usulan** (DOC-25 K91) | Legal, manajemen | UJ-13, R-45.18, TA-58 |
| P-23 | Petak makam boleh dijual | Mati · menyala, per proyek | **Mati.** Sama seperti P-22 (DOC-25 K91) | Legal, manajemen | UJ-12, R-45.18, TA-58 |
| P-24 | Denda telat mengembalikan uang pembeli | Per mil per hari kalender | 1 per mil, mulai hari ke-31 sejak surat batal, untuk batal sebelum PPJB ([PP 12/2021 Pasal 22H](https://pasal.id/peraturan/pp/pp-no-12-tahun-2021/pasal-22h) ayat 7). Dipakai untuk perkiraan saja, tanpa jurnal otomatis. Diubah hanya bila aturannya berubah. **Usulan** (DOC-25 K95) | Finance, Legal | R-47.17, TA-62 |

## 4. Pengaturan umum

| No | Pengaturan | Pilihan | Nilai bawaan | Diisi oleh | Menjawab |
|---|---|---|---|---|---|
| U-01 | Saldo awal utang dan piutang | Per faktur · per vendor atau pelanggan | Per faktur. Satu baris per vendor atau pelanggan diterima dengan tanda "tanpa rincian" | Accounting | [Permintaan konfirmasi saldo awal](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/01-Keputusan-dan-Pertanyaan/Permintaan-Keputusan-Saldo-Awal-Utang-Piutang.md) |
| U-02 | Kelengkapan data vendor | Wajib · peringatan, per field | Nama, jenis, dan kelompok wajib. Rekening bank, NPWP, termin, dan lainnya cukup peringatan. Yang diperingatkan dibedakan untuk badan usaha, perorangan, dan kontraktor (DOC-25 K91) | Procurement | TA-10 |
| U-03 | Kode material | Pola nomor | Nomor urut, misalnya `MAT-000123`, dipakai sementara (DOC-25 K80). Jenis barang dibaca dari kategorinya | Procurement, Accounting | TA-11 |
| U-04 | Jenis biaya non-PO | Master: nama, akun, bukti wajib beserta waktunya, minta periode | Data contoh, dapat ditambah sendiri. Daftar awalnya di [usulan voucher](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Usulan-Desain-Voucher-Pengeluaran.md) §5.2 (DOC-25 K94). Diisi di layar Jenis Biaya (SCR-67). Perubahan akun, bukti, dan syarat disetujui Finance Controller (DOC-25 K96) | Finance | TA-09 |
| U-05 | Stock Entry perlu persetujuan | Ya · tidak, lewat modul workflow | Tidak | Operasional, Finance | K50 (menutup OQ-WF-02) |

**Sudah ada di [DOC-10](Buku-Kerja-Konfigurasi_DOC-10.md), tinggal diisi:** batas selisih pelunasan (CFG-B13, perubahannya disetujui orang kedua), batas hari penerimaan belum dikenal (CFG-B14), jam batas pengajuan pembayaran (CFG-B15), format nomor PR dan PO (CFG-PU05), dan ambang selisih opname (CFG-ST08).

## 5. Struktur yang disetujui

Hal berikut membentuk tabel, sehingga mahal diubah setelah data masuk. **Disetujui pengguna 24 Desember 2026** dan sudah masuk ke rancangan modul v0.6. T-01 dan T-02 masih perlu dicek singkat ke Properti.

| No | Pertanyaan | Keputusan |
|---|---|---|
| T-01 | Satu PPJB untuk beberapa unit? (Recap no. 1) | Satu PPJB untuk satu unit. Pembelian beberapa unit dihubungkan dengan satu nomor grup |
| T-02 | Satu unit atas nama beberapa pembeli? (Recap no. 1) | Satu pembeli utama, ditambah daftar pembeli lain |
| T-03 | Perubahan setelah PPJB? (Recap no. 7) | Hanya lewat addendum yang disetujui. PPJB asli tidak diubah |
| T-04 | Dasar jatuh tempo? (Recap no. 8) | Tanggal. Kolom pemicu progres disiapkan, tetapi belum dipakai |
| T-05 | Beda alur tiap produk? (Recap no. 9, OQ-FIN-06) | Semua produk memakai alur standar yang sama |
| T-06 | Rentback? (Recap no. 9) | Kolom ya/tidak dan keterangan. Perhitungannya belum dibuat |

## 6. Tetap perlu jawaban tim lain

Setiap pertanyaan sudah punya usulan jawaban: no. 1 UJ-23, no. 2 UJ-09, no. 3 UJ-10, no. 4 UJ-02 dan UJ-14, no. 5 UJ-16, no. 6 UJ-11. Pemiliknya cukup menyetujui atau mengoreksi.

| No | Pertanyaan | Pemilik | Batas waktu | Sementara itu, IT |
|---|---|---|---|---|
| 1 | ~~Penjualan unit ikut go-live 29 Maret, dan siapa developernya?~~ | Terjawab | 25 Desember 2026 | **Ikut go-live** ([DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K30). Jumlah developer diurus PM. Konfirmasi manajemen belum tercatat |
| 2 | Biaya pembangunan dicatat sebagai persediaan atau beban? (OQ-PROP-01) | Accounting | 15 Januari 2027 | Akunnya dibuat dapat dipilih, jurnalnya belum dikunci |
| 3 | Kapan PPN terutang atas booking fee, DP, dan angsuran? (OQ-PROP-06) | Accounting, pajak | 15 Januari 2027 | Sudah dirancang (K71), tetapi P-16 mati. Accounting menjurnal PPN tiap bulan |
| 4 | Akad apa yang dipakai, dan bolehkah uang keep atau booking hangus? | Legal/syariah | Sebelum PPJB pertama di sistem | Memakai P-04 dan P-10 |
| 5 | Aturan batal untuk wisata dan makam? | Legal | Sebelum unitnya dijual di sistem | Finance menetapkan potongan per kasus |
| 6 | Kapan pendapatan unit diakui? (OQ-FIN-07) | Accounting | Sebelum serah terima unit pertama | Uang tetap di 2122, belum menjadi pendapatan |
| 7 | Bolehkah menjual petak makam dan kavling tanpa rumah? (UJ-12, UJ-13) | Legal | 15 Januari 2027 | Penjualan makam belum diaktifkan |

## 7. Tidak dibuat sekarang

- Alur khusus per produk dan layar untuk menyusun alur sendiri (Skema Produk)
- Site plan berversi, HPP per unit, dan serah terima
- Denda otomatis, perhitungan rentback, dan jatuh tempo mengikuti progres
- Leads, komisi, dan action plan

**Pertanyaan yang ikut menunggu,** karena bagiannya baru dibangun setelah go-live: OQ-PROP-02 (hak pembeli makam dan wisata), OQ-PROP-03 dan 04 (koefisien, penyusun, dan penyetuju RAB), OQ-PROP-05 (pembagian biaya bersama), dan OQ-FIN-17 (penyetuju site plan). Usulan jawabannya sudah ditulis di UJ-12, UJ-13, UJ-18, UJ-19, UJ-20, dan UJ-22.

**Ditahan, tidak diubah oleh daftar ini:** persetujuan SPK, serta DP dan retensi kontraktor (TA-06, usulannya di UJ-21).

## 8. Langkah berikutnya

1. Setelah pemiliknya setuju, pengaturan P-01 sampai P-24 dan U-01 sampai U-05 diberi nomor resmi di DOC-10.
2. **Selesai:** struktur T-01 sampai T-06 masuk ke [rancangan modul properti](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md) v0.6.
3. **Selesai:** permintaan saldo awal menjadi [permintaan konfirmasi](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/01-Keputusan-dan-Pertanyaan/Permintaan-Keputusan-Saldo-Awal-Utang-Piutang.md).
4. Pertanyaan di bagian 6 dikirim ke pemiliknya masing-masing, beserta usulan jawabannya.

**Rujukan:** [recap meeting Sales](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/04-Recap-Meeting-Sales-20261223.md) §7, [rancangan modul properti](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/01-Rancangan-Modul-Properti.md) §12.1, dan [evaluasi lingkup go-live](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/02-Evaluasi-Lingkup-Go-Live.md) §6.

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 24 Desember 2026 | Daftar awal: 13 pengaturan properti, 5 pengaturan umum, 6 struktur, dan 6 pertanyaan untuk tim lain |
| 0.2 | 24 Desember 2026 | T-01–T-06 dan U-01 disetujui pengguna. P-04, P-06, P-07, P-09, P-10, P-11, dan P-12 diperjelas. P-14, P-15, dan master Jenis hak ditambahkan. Alasan setiap perubahan ada di [usulan jawaban](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/06-Usulan-Jawaban-Pertanyaan-Terbuka.md) §8.1 |
| 0.3 | 25 Desember 2026 | §6 no. 1 terjawab: penjualan unit ikut go-live (DOC-25 K30) |
| 0.4 | 26 Desember 2026 | P-06 diputuskan: DBO. P-07 tidak dipakai (DOC-25 K31) |
| 0.5 | 26 Desember 2026 | P-09 diputuskan (DOC-25 K36). Harga terendah bukan pengaturan: diisi Finance proyek di tiap tipe unit |
| 0.6 | 27 Desember 2026 | Master cara bayar per tipe unit (DOC-25 K38) |
| 0.7 | 27 Desember 2026 | P-01 perlu diisi sebelum harga pertama kali diubah (DOC-25 K39) |
| 0.8 | 29 Desember 2026 | HPP anggaran per tipe unit (DOC-25 K56) |
| 0.9 | 29 Desember 2026 | P-16: PPN uang pembeli dihitung otomatis (DOC-25 K71) |
| 0.10 | 30 Desember 2026 | Pengaturan properti disimpan bersama pengaturan pembelian dan stok, dan dapat diisi per grup (DOC-25 K74) |
| 0.11 | 30 Desember 2026 | Siapa yang melihat dan mengubah tiap pengaturan (DOC-25 K76) |
| 0.12 | 30 Desember 2026 | P-01, P-02, dan P-03 terisi sementara; P-17 dan P-18 baru; U-03 dipakai sementara (DOC-25 K80) |
| 0.13 | 31 Desember 2026 | P-12 diperjelas, dikelola Finance, dan perubahannya disetujui Finance Controller (DOC-25 K86) |
| 0.14 | 31 Desember 2026 | P-19 dan P-20 baru: batas umur tunggakan dan tenggat peringatan terakhir (DOC-25 K88) |
| 0.15 | 31 Desember 2026 | Titik impas di master tipe unit; harga terendah cicilan yang kosong dihitung (DOC-25 K89) |
| 0.16 | 31 Desember 2026 | P-21, batas perpanjangan keep dan booking; isian awal perlakuan PPN (DOC-25 K90) |
| 0.17 | 31 Desember 2026 | P-14 menjadi 11 butir, P-15 tidak dapat dinaikkan, P-22 dan P-23, U-02 menurut jenis pemasok (DOC-25 K91) |
| 0.18 | 31 Desember 2026 | U-04: daftar awal jenis biaya; batas selisih pelunasan disetujui orang kedua (DOC-25 K93) |
| 0.19 | 31 Desember 2026 | U-04: daftar awal jenis biaya dibetulkan, dan bukti diberi waktu (DOC-25 K94) |
| 0.20 | 31 Desember 2026 | P-24: denda telat mengembalikan uang pembeli (DOC-25 K95) |
| 0.21 | 31 Desember 2026 | U-04: layarnya SCR-67, dan perubahannya disetujui orang kedua (DOC-25 K96) |
| 0.22 | 31 Desember 2026 | Pengelola pengaturan, P-02, dan P-03 mengikuti K98 (DOC-14 §3.157) |
