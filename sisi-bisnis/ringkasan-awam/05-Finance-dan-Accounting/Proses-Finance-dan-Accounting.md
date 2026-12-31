# Proses Finance dan Accounting

_Diperbarui 25 Desember 2026 · berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18. Batas persetujuan pembayaran diperbarui 29 Desember 2026 (K67), serta tutup tahun dan arus kas 30 Desember 2026 (K78, K79)_

## Intinya

- Halaman ini menjelaskan pembagian tugas Finance dan Accounting di sistem baru, dan bagaimana hasil diskusi Finance 8 Desember 2026 (DOC-23) diputuskan sesudahnya.
- Pemisahan utamanya: **Finance** memegang uang (membuat pembayaran, mencatat penerimaan, mengotorisasi voucher), **Accounting** memeriksa dan membukukan (memverifikasi tagihan dan voucher, menerbitkan faktur, menutup buku).
- **Semua pengeluaran diverifikasi Accounting sebelum dibayar.** Pembayaran dibuat Finance. Pembayaran dari voucher yang sudah lolos tidak disetujui ulang (OQ-FIN-08, K6).
- Rekonsiliasi bank semua rekening semua PT dipegang **Finance HO** sebagai Treasury Grup (K25). Finance BU, project, dan cabang tidak merekonsiliasi.
- DBO adalah **role**, bukan tingkat struktur (D-ORG-19). DBO menyetujui pengeluaran BU atau project yang dipegangnya.
- Sebagian besar pertanyaan 8 Desember sudah ditutup. Yang masih terbuka dirangkum di bagian akhir.

Gambar alurnya (pembelian, pengeluaran tanpa PO, SPK, penjualan, rekonsiliasi bank, tutup buku) ada di halaman **Diagram Alur Sistem Akuntansi - Penjelasan Bergambar**.

## Siapa mengerjakan apa

| Peran | Tugas utama di sistem | Kode |
|---|---|---|
| Finance HO | Membuat pembayaran (Payment Entry) dan mengunggah bukti transfer; memeriksa kelengkapan pengajuan harian; mencatat penerimaan pelanggan dan menerbitkan kuitansi; membuat Voucher Pengeluaran untuk pengeluaran tanpa PO | OQ-FIN-08, K3, SOP-34 |
| Finance HO sebagai Treasury Grup | Impor rekening koran, pencocokan, jurnal dari rekening koran, rekonsiliasi semua rekening semua PT. Staf Finance HO menyiapkan, atasannya di Finance HO menandatangani | K25, SOP-21 |
| Finance BU, project, dan cabang | Membuat Voucher Pengeluaran tanpa PO untuk unitnya; menjelaskan dan melengkapi bukti mutasi yang belum cocok. Bila pembatasan per project aktif, hanya bisa bertransaksi untuk project yang dipegangnya | K3, K25, K26 |
| Penyetuju Finance | Mengotorisasi Voucher Pengeluaran dan menyetujui jurnal yang perlu persetujuan. Nama orangnya diisi di pengaturan persetujuan | K6, CFG-H01, OQ-FIN-10 |
| Finance Controller | Memberi persetujuan kedua untuk tagihan dan pengembalian uang pelanggan mulai Rp50 juta. Orangnya harus berbeda dari Penyetuju Finance. **Perlu konfirmasi** Finance | K67, CFG-H01 |
| Manager Finance (Bu Meta) | Menyetujui semua SPK | K10 |
| Accounting | Memverifikasi tagihan vendor (cocok tiga arah), Voucher Pengeluaran, dan pembayaran yang belum punya dasar terverifikasi; menerbitkan faktur penjualan; membuat dan memposting jurnal | FIN-G-02, R-33.7, D-OPS-07 |
| Manager Accounting | Menyetujui dan memposting hasil opname stok setelah diverifikasi kepala gudang | A10 |
| Controller | Menjalankan daftar periksa dan menutup buku per PT; membuka kembali periode dengan alasan | SOP-10, SOP-11 |
| Finance Administrator | Pengaturan awal: periode, daftar akun, aturan persetujuan, rekening bank, parameter grup | K8, DOC-09 §3.1 |
| DBO (role) | Menyetujui pengeluaran tanpa PO untuk BU atau project yang dipegangnya. Pengajuan DBO sendiri disetujui otomatis pada langkah DBO, kecuali yang diajukan penggantinya. Menandatangani dokumen SPK | D-ORG-19, K4, OQ-FIN-34, K10, K87 |
| SPV dan Manager departemen | Menyetujui pengajuan departemennya: di HO staf → SPV → Manager departemen; di BU staf → SPV atau PM → DBO | K7 |
| Dirut Grup (Pak Gun) | Persetujuan tambahan untuk SPK Rp50 juta ke atas. Tidak lagi menyetujui PO | CFG-PU07, DOC-26 |

> **Catatan:** Wadah bawaan unit bisnis adalah tiga tingkat: DBO (boleh dibantu DBO Muda), Supervisor Lokasi, dan staf (K32). Sebutan **DBO Utama** berarti DBO, orang yang sama (26 Des 2026); DBO Muda tidak selalu ada. Semuanya role, bukan tingkat struktur; struktur tetap Organisasi → BU → Project. Proyek properti disetujui DBO satu kali sebelum unitnya dijual (K36). Pembatalan unit disetujui Supervisor Lokasi sebelum PPJB dan DBO sesudahnya (K33). Pembagian persetujuan antara DBO dan DBO Muda di luar properti **Perlu konfirmasi**.

> **Catatan:** nama role sistem untuk Finance pembuat pembayaran (`FINANCE_OFFICER`) dan Dirut Grup (`GROUP_DIRECTOR`) masih **Perlu konfirmasi** (DOC-09 §3.1). Jabatan CFO tidak ada dan tidak dipakai (DOC-14 §3.69).

### Bagan pembagian tugas

```mermaid
%%{init: {"themeVariables": {"fontSize": "13px"}, "flowchart": {"rankSpacing": 30, "nodeSpacing": 22, "padding": 6, "wrappingWidth": 260, "subGraphTitleMargin": {"top": 6, "bottom": 10}}}}%%
flowchart TD
    subgraph BU["BU / project / cabang"]
        S["Staf, SPV atau PM<br/>Mengajukan dan menyetujui awal"]
        D["DBO<br/>Menyetujui biaya BU / project"]
        FB["Finance BU / project / cabang<br/>Membuat voucher tanpa PO"]
    end
    subgraph HO["Head Office"]
        AC["Accounting<br/>Memverifikasi dan membukukan"]
        FA["Penyetuju Finance<br/>Mengotorisasi voucher"]
        FH["Finance HO<br/>Membayar dan mencatat penerimaan"]
        TG["Finance HO sebagai Treasury Grup<br/>Rekonsiliasi semua rekening"]
        CT["Controller<br/>Tutup buku per PT"]
    end
    S --> D
    D --> FB
    FB --> AC
    AC --> FA
    FA --> FH
    FH --> TG
    TG --> CT
    TG -.->|"mutasi belum cocok"| FB
```

## Dari diskusi 8 Desember sampai sekarang

Pada 8 Desember 2026 tim berdiskusi dengan Finance (Bu Meta) tentang cara kerja saat ini. Hasilnya dicatat di DOC-23: pekerjaan masih banyak memakai Excel, WhatsApp, dan dokumen fisik; Finance memegang banyak cabang (disebut sekitar 100 cabang dan 40 staf Finance, **Perlu konfirmasi** FIN-AS-02); pembayaran berjalan dalam siklus harian; dan penerimaan, piutang, anggaran proyek, lahan, serta aset belum tersambung. Sesudah itu, setiap topik diputuskan satu per satu.

### Peran dan struktur

| Topik | Keputusan sekarang | Kode | Sejak |
|---|---|---|---|
| Posisi DBO | Role, bukan tingkat struktur. Satu orang DBO punya dua role: pengaju dan penyetuju untuk BU atau project yang dipegangnya | D-ORG-19, FIN-G-14, OQ-FIN-04 | 8–9 Des 2026 |
| DBO mengajukan sendiri | Langkah DBO disetujui otomatis; langkah berikutnya (Accounting, Finance, Procurement) tetap berjalan | OQ-FIN-34 | 11 Des 2026 |
| Gym | PT-nya PT A1 (GYM). Gym menjadi BU tersendiri | OQ-FIN-02 | 8 dan 12 Des 2026 |
| Cabang | Cabang adalah sub-project di bawah project, bukan kolom tersendiri di jurnal. Departemen memakai Cost Center | K27, FIN-G-15 | 18 Des 2026 |
| Unit bisnis | Unit bisnis = BU di struktur organisasi | K14 | 17 Des 2026 |
| Finance project dibatasi ke project-nya | Bila diaktifkan, Finance yang memegang project hanya bisa bertransaksi untuk project itu. Nilai Isykariman: aktif. Rinciannya **Usulan**, menunggu Finance | K26, CFG-P08 | 18 Des 2026 |
| Daftar akun (COA) | Satu daftar akun untuk seluruh grup; buku dan laporan tetap per PT. Semua kode akun di DOC masih **Usulan** sampai workshop COA | FIN-G-13, OQ-FIN-09, TA-01 | 9 dan 16 Des 2026 |

### Uang keluar

| Topik | Keputusan sekarang | Kode | Sejak |
|---|---|---|---|
| Siapa membuat pembayaran | Finance, sesuai praktik sekarang. Accounting tidak lagi membuat pembayaran | FIN-G-01, OQ-FIN-08 | 12 Des 2026 |
| Pemeriksaan Accounting sebelum bayar | Semua pengeluaran diverifikasi Accounting sebelum dibayar: tagihan vendor lewat cocok tiga arah, lainnya lewat voucher atau pembayaran | FIN-G-02, OQ-FIN-08 | 12 Des 2026 |
| Urutan persetujuan voucher | Accounting memverifikasi, lalu Finance mengotorisasi. Pembayaran dari voucher itu tidak disetujui ulang | K6, OQ-WF-11 | 17 Des 2026 |
| Tagihan besar | Mulai Rp50 juta termasuk PPN, Finance Controller ikut menyetujui. Tagihan Rp60 juta yang dibayar dua kali tetap dihitung Rp60 juta | K67 | 29 Des 2026 |
| Pengajuan pembayaran tanpa PO | Satu kategori untuk reimburse, kas kecil, dan pembayaran rutin atau kontrak, dibedakan oleh jenis biaya. Setoran pajak dan BPJS ikut jalur ini | B6, FIN-G-03 | 16 Des 2026 |
| Batas Rp500.000 | Untuk barang tetap wajib PO di atas batas. Barang yang sudah telanjur dibayar staf dicatat dengan alasan dan diputuskan Kepala Procurement. Untuk jenis biaya hanya perkiraan: muncul peringatan dan alasan, tidak menolak | B6a, K85, CFG-PU13 | 31 Des 2026 |
| Pembuat voucher tanpa PO | Finance, termasuk Finance cabang | K3 | 16 Des 2026 |
| Penyetuju pengeluaran tanpa PO | BU/project: staf → SPV atau PM → DBO. HO: staf → SPV → Manager departemen | K4, K7 | 16–17 Des 2026 |
| Jam 10.00 | Hanya pengingat yang dapat diatur; pengajuan sesudahnya tetap diterima. Tidak ada batas waktu pemeriksaan Accounting yang mengunci | K16, OQ-FIN-25 | 17 Des 2026 |
| Biaya dibagi ke beberapa PT | Satu voucher boleh dibagi; sistem membuat jurnal antar-PT otomatis saat voucher diotorisasi | B2, K20 | 16–17 Des 2026 |
| Biaya bersama antar-project | Dibagi dengan persentase yang totalnya 100% dan punya tanggal mulai berlaku. Saat go-live dijurnal manual | K18, SOP-24 | 17 Des 2026 |
| Sewa dibayar di muka | Dibebankan per bulan secara otomatis | K2 | 16 Des 2026 |
| Persetujuan dengan alasan, pengaju bukan penyetuju | Berlaku untuk semua persetujuan di satu modul workflow | FIN-G-21, K5 | 17 Des 2026 |
| Pembatalan sesudah disetujui | Diajukan pembuat dengan alasan, disetujui penyetuju terakhir; dokumen tidak dihapus, jurnalnya dibalik | K9 | 17 Des 2026 |

### Uang masuk dan piutang

| Topik | Keputusan sekarang | Kode | Sejak |
|---|---|---|---|
| Booking fee dan DP properti | Sebelum PPJB dicatat sebagai titipan, sesudah PPJB sebagai uang muka. Bila batal, dikembalikan dengan potongan sesuai PP 12/2021 | K19, SOP-35 | 17 Des 2026 |
| Pelanggan bayar sebelum barang dikirim | Uang muka dulu; pendapatan diakui saat barang dikirim; PPN dicatat saat uang diterima bila PT berstatus PKP | K22, OQ-FIN-35; dipakai setelah go-live (K35) | 17 Des 2026 |
| Fitur uang muka di layar pembayaran | Penjualan barang seluruhnya menyusul setelah go-live (26 Des 2026). Penjualan unit properti ikut go-live (25 Des 2026) | K24, K30, K35 | 17 Des 2026 |
| Transfer yang pengirimnya tidak jelas | Ditampung di akun penerimaan belum teridentifikasi, lalu diidentifikasi bersama Sales Admin. Batas harinya diisi Finance dan hanya memunculkan peringatan | OQ-FIN-32, CFG-B14 | 16–17 Des 2026 |
| Nomor kuitansi | Seri per PT, berurutan, tidak bisa diedit; kode cabang boleh menjadi bagian nomor | B3, OQ-FIN-31 | 16 Des 2026 |
| Umur piutang | Kelompok umur dapat diatur; bawaannya belum jatuh tempo, 1–30, 31–60, 61–90, dan lebih dari 90 hari | B9, OQ-FIN-33 | 16 Des 2026 |
| Transaksi pribadi di lokasi Gym | Bukan pendapatan PT Gym; hanya uang yang masuk ke rekening PT yang dicatat. Masih draf kebijakan | FIN-G-18, SOP-37 | 8 Des 2026 |

### Bank, laporan, dan tutup buku

| Topik | Keputusan sekarang | Kode | Sejak |
|---|---|---|---|
| Rekening bank | Satu rekening hanya milik satu PT. Rekening yang kini dipakai beberapa PT dipisah sebelum go-live. Satu PT boleh punya beberapa rekening | A5, OQ-FIN-23 | 16 Des 2026 |
| Rekonsiliasi bank | Dipegang Finance HO sebagai Treasury Grup; penyiap dan penanda tangan dua orang berbeda | K25, FIN-G-22 | 18 Des 2026 |
| Pengelola rekening dan pemindahan dana antar-project | Departemen Finance. Pembagian role-nya **Usulan** | K8 | 17 Des 2026 |
| Arus kas | Laporan arus kas aktual ikut go-live, berisi uang yang benar-benar masuk dan keluar. Perkiraan kas (versi Finance) menyusul sesudah go-live | K13, K79, FIN-G-08 | 17 dan 30 Des 2026 |
| Laporan gabungan grup | Saat go-live cukup laporan gabungan manajemen berlabel "belum dieliminasi antar-PT". Konsolidasi resmi menyusul, wajib bila ada PT induk | K23, OQ-FIN-21 | 17 Des 2026 |
| Pemeriksaan stok saat tutup buku | Hanya peringatan, tidak menahan tutup buku | K11 | 17 Des 2026 |
| Laba rugi akhir tahun | Dipindah ke laba ditahan otomatis; Controller memeriksa lalu memposting. Langkahnya terpisah dari tutup Desember | K12, K78 | 17 dan 30 Des 2026 |

### Kebutuhan baru dari diskusi 8 Desember

| Kebutuhan | Nasibnya sekarang | Kode |
|---|---|---|
| Penerimaan dan uang titipan pelanggan | Aturan pencatatan ditetapkan (K19, K22). Fitur uang muka penjualan barang ditunda (K24). Modul unit dan PPJB ikut go-live (K30, lihat catatan di bawah) | BREQ-026 |
| Pengajuan pembayaran terkendali | Dipenuhi lewat Voucher Pengeluaran dan jalur tanpa PO. Jadwal bayar per kategori masih terbuka | BREQ-027 |
| Arus kas | Aktual ikut go-live; perkiraan menyusul. Pengelompokannya menunggu Accounting | BREQ-028, K13, K79, TA-51 |
| RAB dan cost control | Dikontrol per project per kategori pekerjaan; melebihi RAB diperingatkan dan wajib diberi alasan, tidak diblokir | BREQ-029, K21, K34 |
| Stok lahan dan unit | Di luar go-live menurut DOC | BREQ-030, K1 (c) |
| Aset tetap | Register aset dan penyusutan otomatis di luar go-live. Saldo awal aset diimpor ke buku besar, penyusutan dijurnal manual | BREQ-031, K1 (d) |
| Cabang dan akses Finance cabang | Cabang = sub-project; akses dibatasi per project | BREQ-032, K26, K27 |
| Penerimaan Gym masuk otomatis | Cara sistem Gym mengirim data belum diketahui | BREQ-033, OQ-FIN-12 |

> **Catatan:** penjualan unit properti ikut go-live 29 Maret 2027 bersama empat modul tersebut (K30, 25 Des 2026). Penjualan barang (toko) ditunda sampai setelah go-live (K35). Konfirmasi manajemen atas keduanya belum tercatat (**Perlu konfirmasi**). Untuk penjualan unit: **Finance proyek** mengisi harga terendah per tipe unit sebelum proyek disetujui DBO, dan Finance pusat hanya melihat (K36); admin mengunggah bukti bayar, Finance proyek memverifikasi dan mencatat penerimaan, dengan tanda "belum cocok bank" bila mutasinya belum diimpor (K37); harga cicilan boleh lebih tinggi dari tunai, tetap sejak akad dan tanpa bunga (K38); setelah proyek disetujui, harga unit dan harga terendah hanya berubah bila disetujui DBO (K39); pembatalan diajukan admin, disetujui Supervisor Lokasi sebelum PPJB atau DBO sesudahnya, lalu Finance mengembalikan uang (K33, 26 Des 2026); tidak ada KPR karena penjualannya syariah (K19).

## Siklus pembayaran harian

Praktik harian dari diskusi 8 Desember tetap dipakai, dengan urutan pemeriksaan yang baru (SOP-34). Jam di tabel adalah kebiasaan, bukan aturan yang menolak.

| Waktu | Kegiatan |
|---|---|
| Sebelum 10.00 | Pengaju melengkapi dokumen dan mengunggah semua lampiran di satu dokumen. Sesudah jam ini tetap diterima, sistem hanya mengingatkan |
| Sekitar 10.30 | Finance HO memeriksa kelengkapan, merangkum daftar bayar, dan membuat pembayaran dari dokumen yang lengkap. Yang tidak lengkap dikembalikan dengan alasan |
| Sebelum persetujuan | Accounting memverifikasi. Voucher yang sudah diverifikasi tidak diperiksa lagi |
| Sekitar 30 menit | Penyetuju menyetujui atau menolak dengan alasan. Praktik sekarang: Pak Bun |
| 11.00–12.00 | Finance mentransfer yang sudah diverifikasi dan disetujui |
| Sesudah bayar | Bukti transfer diunggah; Accounting membukukan; Finance HO mencocokkan dengan rekening koran |

## Yang masih terbuka

| Butir | Status | Kode | Ke |
|---|---|---|---|
| Konfirmasi manajemen atas penjualan unit properti di go-live | **Perlu konfirmasi** | K30 | Manajemen |
| Pembagian persetujuan DBO dan DBO Muda | **Perlu konfirmasi** | D-ORG-19 | Manajemen, Properti |
| Pemicu pengakuan pendapatan properti | **Perlu konfirmasi** | OQ-FIN-07 | Accounting |
| Pengganti penyetuju saat berhalangan | **Perlu konfirmasi** | OQ-FIN-26 | Finance, Manajemen |
| Batas Rp50 juta untuk persetujuan Finance Controller | **Perlu konfirmasi** | K67, TA-41 | Finance |
| Jadwal bayar per kategori | **Perlu konfirmasi** | OQ-FIN-11, BREQ-027 | Finance |
| Daftar jenis biaya tanpa PO, akun bawaan, dan bukti wajib | **Perlu konfirmasi** | TA-09, OQ-FIN-27 | Finance, Accounting |
| Pembagian tugas Finance HO dan Finance cabang di luar rekonsiliasi | **Perlu konfirmasi** | OQ-FIN-05 | Finance |
| Biaya aktual cost control termasuk utang yang belum dibayar | **Perlu konfirmasi** | OQ-FIN-15 | Finance, Accounting |
| Penyimpanan bukti transfer dan dokumen fisik | **Perlu konfirmasi** | OQ-FIN-28 | Finance, Accounting |
| Transaksi dan laporan PT Export | **Perlu konfirmasi** | OQ-FIN-13 | Finance, Export |
| Penyetuju perubahan site plan | **Perlu konfirmasi** | OQ-FIN-17 | Operasional, Manajemen |
| Cara sistem Gym mengirim data | **Perlu konfirmasi** | OQ-FIN-12 | IT Gym |
| Daftar resmi PT, NPWP, status PKP, dan PT induk | **Perlu konfirmasi** | OQ-FIN-01, TA-13 | Manajemen |
| Workshop COA: kode dan nama akun final | **Perlu konfirmasi** | TA-01 | Finance, Accounting |
| Saldo awal utang dan piutang dimasukkan per faktur yang belum lunas (rancangan tim IT, disetujui pengguna 24 Des 2026) | **Diputuskan tim proyek** 31 Des 2026 (K98), terbuka untuk koreksi Finance Controller | Permintaan Keputusan Saldo Awal Utang Piutang | Finance Controller |
| Kas kecil per cabang (plafon tetap, diisi ulang lewat voucher) | **Ditahan** | TA-18, HD-11 | Finance |
| Uang muka dan retensi kontraktor SPK | **Ditahan** | TA-06 | Finance, Accounting |

Nilai yang diisi pengguna, seperti batas selisih pelunasan (CFG-B13), batas hari penerimaan belum teridentifikasi (CFG-B14), dan nama penyetuju (CFG-H01), dikumpulkan sesudah fase development dan tidak menahan pembangunan (K17).

## Sumber

- DOC-23 §1–§2, §3.2, §5 (FIN-G-01–22), §6 (BREQ-026–033), §7 (OQ-FIN-01–35).
- DOC-25 §5.1 A5, B2, B3, B6, B6a, B9, K1–K39, K67; §6 (HD-11); §7 (TA-01, TA-06, TA-09, TA-13, TA-18, TA-41).
- DOC-14 §3.18–§3.19, §3.31, §3.44–§3.47, §3.69–§3.72, §3.76–§3.77, §3.80.
- DOC-09 §3.1 (katalog role dan DBO); DOC-13 D-ORG-19; DOC-22 (akses).
- DOC-11 SOP-10, SOP-21, SOP-24, SOP-34, SOP-35, SOP-36, SOP-37.
- DOC-24 WFT-01, WFT-05, WFT-08.
- Permintaan Keputusan Saldo Awal Utang Piutang (24 Des 2026, status usulan).
