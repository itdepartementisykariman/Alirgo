# Profil Bisnis Isykariman Group: Versi Ringkas

_Diperbarui 30 Desember 2026 (peran DBO) · isi berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18_

## Intinya

- Isykariman Group punya beberapa lini bisnis dan lebih dari satu PT. Lini penerimaan yang disebut Finance: captive wisata, captive makam, Gym, Cargo Export, dan kerja sama lain (DOC-23 FIN-AS-10).
- Di sistem, susunannya: **Organisasi → BU → Project → sub-project**. Cabang adalah sub-project di bawah project (K27). PT ditugaskan ke project, dan satu PT boleh dipakai di beberapa project, juga lintas BU.
- PT adalah badan hukum: punya buku, rekening bank, dan pajak sendiri. BU dan project adalah unit manajemen tanpa buku sendiri; laporannya dijumlah dari transaksi PT yang berlabel project (D-ORG-01).
- DBO adalah **role**, bukan tingkat struktur. DBO mengajukan dan menyetujui dokumen untuk BU atau project yang dipegangnya (D-ORG-19).
- Finance dan Accounting dikendalikan HO. Finance HO juga merekonsiliasi semua rekening semua PT (K25).
- Gym adalah BU tersendiri dengan PT legal **PT A1 (GYM)** (DOC-14 §3.47).

## 1. Lini bisnis

| Lini | Yang diketahui di DOC | Status |
|---|---|---|
| Captive wisata dan captive makam | Penjualan unit atau kavling dengan booking fee, DP, angsuran, dan PPJB. Uang sebelum PPJB adalah titipan, bukan pendapatan (K19) | Fakta notulen (FIN-AS-10–12); pencatatan **Ditetapkan** (K19) |
| Gym (Granada Fitness Center) | BU tersendiri, PT A1 (GYM). Pendanaan dan operasional sendiri, Finance dan Accounting tetap di HO | **Ditetapkan** |
| Cargo Export | Punya PT sendiri. Struktur transaksinya belum dijelaskan | **Perlu konfirmasi** (OQ-FIN-13) |
| Kerja sama lain (affiliate) | Disebut di notulen Finance tanpa rincian | **Perlu konfirmasi** (FIN-AS-10) |
| Bisnis baru | Diuji pasar sekitar 3 bulan sebelum menjadi cabang atau project mandiri. Contoh: Gym, dari project HO menjadi bisnis dengan PT sendiri | Fakta notulen (FIN-AS-03) |

> **Catatan:** Penjualan unit properti dijalankan dengan skema syariah, sehingga tidak ada KPR (K19).

## 2. Struktur organisasi di sistem

Gambar di bawah memakai nama contoh. Nama project Gym belum ditentukan; "Project Gym Reguler" adalah contoh dari K27.

```mermaid
flowchart TD
    ORG["Isykariman Group<br/>satu tenant"]
    HO["Kantor pusat (HO)<br/>departemen dicatat<br/>sebagai Cost Center"]
    ORG -.- HO
    ORG --> BUG["BU Gym"]
    ORG --> BU2["BU 2"]
    BUG --> PG["Project Gym Reguler"]
    PG --> C1["Cabang 1<br/>sub-project"]
    PG --> C2["Cabang 2<br/>sub-project"]
    BU2 --> PC1["Sub BU 2.1 - Project C1"]
    BU2 --> PC2["Sub BU 2.1 - Project C2"]
    PTG[["PT A1 (GYM)"]] -.-> PG
    PTA[["PT C1a"]] -.-> PC1
    PTA -.-> PC2
    PTB[["PT C1b"]] -.-> PC1
    PTB -.-> PC2
    DBO(["DBO: role untuk<br/>BU atau project yang dipegang"]) -.->|"menyetujui"| BU2
```

| Unsur | Aturan | Kode |
|---|---|---|
| Organisasi | Seluruh grup = satu tenant, semua PT di satu database | A-ORG-01, K28 |
| BU | Unit Bisnis = BU di pohon organisasi, tanpa daftar tersendiri | K14 |
| Project | Wajib di setiap baris transaksi. Nama boleh berawalan kelompok, mis. "Sub BU 2.1 - Project C1"; tingkat Sub BU sudah tidak ada | D-ORG-16 |
| Sub-project dan cabang | Cabang = sub-project di bawah project. Hanya project yang memang punya cabang memakainya. Di layar boleh diberi label "Cabang" (**Usulan**) | K27 |
| PT | Ditugaskan ke project dengan tanggal mulai. Satu project boleh beberapa PT, satu PT boleh beberapa project. PT tetap aktif setelah project selesai | D-ORG-05, A-ORG-05 |
| HO | Pengajuan departemen HO memakai project penampung "Umum – PT x" dan Cost Center departemen (**Usulan**) | K7 |
| Laporan | Laporan resmi (neraca, laba rugi, pajak) per PT. Laporan project, BU, dan grup adalah laporan manajemen, berlabel "belum dieliminasi antar-PT" | D-ORG-04, K23 |
| Daftar akun | Satu daftar akun untuk seluruh PT; buku tiap PT tetap terpisah. Semua kode akun masih **Usulan** sampai workshop COA | D-ORG-13, TA-01 |

Struktur lengkap beserta contoh rekening yang dipakai beberapa project ada di halaman "Perbandingan Struktur Organisasi - Konvensional vs Usulan Isykariman".

## 3. Siapa melakukan apa

| Peran | Tugas di sistem | Kode |
|---|---|---|
| Finance HO | Mengotorisasi Voucher Pengeluaran dan membayar, merekonsiliasi semua rekening semua PT (staf menyiapkan, atasan menandatangani) | K6, K25 |
| Accounting HO | Memverifikasi semua pengeluaran sebelum dibayar, memeriksa tagihan vendor, menyetujui opname (Manager Accounting) | FIN-G-02, A10 |
| Finance BU, project, dan cabang | Membuat Voucher Pengeluaran tanpa PO beserta pembayarannya, menjelaskan mutasi bank yang belum cocok. Bisa dibatasi ke project yang dipegangnya (Isykariman: Ya, rincian **Usulan**) | K3, K25, K26 |
| DBO | Satu role sendiri, terpisah dari Finance Manager: mengajukan dan menyetujui untuk BU atau project yang dipegangnya. Bila DBO sendiri yang mengajukan, langkah DBO disetujui otomatis. Menyetujui pengeluaran jenis biaya setelah SPV | D-ORG-19, K4, K77 |
| PM | Menyetujui Purchase Request material dan SPK | DOC-18 §10.2 |
| SPV dan Kepala Procurement | Menyetujui PO; Kepala Procurement untuk PO mulai Rp 5.000.000 | DOC-18 §10.2 |
| Manager Finance dan Dirut Grup | Menyetujui SPK; Dirut Grup untuk SPK mulai Rp 50.000.000 | K10, DOC-18 §10.2 |
| SPV dan Manager departemen HO | Menyetujui pengajuan departemen HO | K7 |
| Controller | Tutup buku per PT, memeriksa jurnal penutup akhir tahun | K12 |

> **Catatan:** wadah bawaan unit bisnis adalah tiga tingkat: DBO, Supervisor Lokasi, dan staf (K32, D-ORG-19). DBO boleh dibantu **DBO Muda**, dan tidak semua unit memilikinya. Sebutan **DBO Utama** berarti DBO, orang yang sama (26 Des 2026). Setiap project properti perlu persetujuan DBO. Semuanya role, bukan tingkat struktur. Wewenang DBO Muda **Perlu konfirmasi**.

## 4. Rekening bank

| Aturan | Kode |
|---|---|
| Satu rekening hanya milik satu PT. Satu PT boleh punya lebih dari satu rekening | A5 |
| Rekening yang sekarang dipakai bersama beberapa PT wajib dipisah sebelum go-live | A5, TA-05 |
| Satu rekening boleh dipakai beberapa project dari PT yang sama. Saldonya dipecah per project, dan ada peringatan bila saldo satu project mendekati negatif | D-ORG-02, D-ORG-07 |
| Pindah dana antar-project di rekening yang sama dicatat tanpa mutasi bank | DOC-13 §3.5.1 |

## 5. Cara kerja Finance: sekarang dan nanti

| Hal | Sekarang (catatan Finance 8 Des 2026) | Nanti di sistem |
|---|---|---|
| Alat kerja | Excel (buku piutang, rekonsiliasi, cost control), WhatsApp, dokumen fisik | Satu sistem dengan lampiran di dokumen |
| Pengajuan bayar | Dikirim sebelum 10.00, disetujui, dibayar Finance HO 11.00–12.00, lalu dicatat Accounting | Jam 10.00 hanya pengingat (K16). Accounting memverifikasi dulu, Finance mengotorisasi dan membayar (K6) |
| Penerimaan properti | Booking fee dan DP belum pendapatan sebelum PPJB | Dicatat per pelanggan sebagai titipan (sebelum PPJB) atau uang muka (setelah PPJB). Bila batal, dikembalikan dengan potongan sesuai PP 12/2021 (K19) |
| Rekonsiliasi bank | Finance HO, manual | Finance HO di sistem, untuk semua rekening semua PT (K25) |
| Cabang | Sebagian di bawah HO, sebagian di bawah DBO | Sub-project di bawah project; DBO menjadi role (K27, D-ORG-19) |
| Transaksi pribadi di lokasi unit | Bukan pendapatan PT | Hanya transaksi milik PT yang dicatat (SOP-37, draft) |

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Daftar resmi PT (nama legal, NPWP, status PKP, PT induk) dan daftar cabang per project | Data, dikumpulkan setelah development | TA-13, HD-03, K17 |
| Jumlah cabang (sekitar 100) dan personel Finance (sekitar 40) | **Perlu konfirmasi** dengan data organisasi resmi | FIN-AS-02 |
| Struktur transaksi PT Export | **Perlu konfirmasi** | OQ-FIN-13 |
| Pembagian tugas Finance HO dan Finance cabang | **Perlu konfirmasi** | OQ-FIN-05 |
| Wewenang DBO Muda di sistem | **Perlu konfirmasi** | D-ORG-19 (lihat Catatan) |
| Gym franchise milik partner di luar grup: hanya royalti atau bagi hasil yang dicatat | **Perlu konfirmasi** saat project franchise dimulai | DOC-25 §8 (K27) |
| Konsolidasi resmi bila ada PT induk | Menyusul setelah go-live | K23 |

## Kamus singkat

| Istilah | Arti |
|---|---|
| PT | Badan hukum pemilik transaksi dan wajib pajak |
| BU, project, sub-project | Unit manajemen. Tidak punya buku sendiri |
| Cabang | Sub-project di bawah project |
| DBO | Director Business Operation. Di sistem adalah role pengaju dan penyetuju, bukan tingkat struktur |
| PPJB | Perjanjian Pengikatan Jual Beli dengan pelanggan |
| Captive | Lini penjualan sendiri (wisata, makam) seperti disebut Finance |

## Sumber

DOC-13 §1A–§3.6 (D-ORG-01–D-ORG-19, A-ORG-01–A-ORG-05); DOC-16 §4.1; DOC-23 §2, §3.1, §3.2, §3.8, §5; DOC-25 §5.1 (A5, K3, K4, K6, K7, K10, K12, K14, K16, K17, K19, K23, K25–K28), §7.2, §8; DOC-14 §3.47, §3.76, §3.77; DOC-18 §10.2; DOC-11 SOP-37.
