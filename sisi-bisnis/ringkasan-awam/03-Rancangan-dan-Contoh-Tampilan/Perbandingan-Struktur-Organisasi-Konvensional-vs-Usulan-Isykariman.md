# Struktur Organisasi: Cara Konvensional vs Rancangan Isykariman

_Diperbarui 25 Desember 2026 · berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18_

## Intinya

- **Dua sumbu dipisah.** Sumbu manajemen: Organisasi › BU › Project › sub-project (termasuk cabang). Sumbu hukum: PT. Keduanya bertemu lewat **penugasan PT ke project**, banyak-ke-banyak, boleh lintas BU (DOC-13 §3.1, D-ORG-16).
- **HO, DBO, dan DBO Muda bukan tingkat struktur.** HO adalah tim yang bekerja untuk seluruh grup. DBO adalah role yang memegang BU atau project tertentu (D-ORG-19, K25).
- **Cabang = sub-project** di bawah project-nya (K27). Gym adalah BU tersendiri dengan PT A1 (GYM) (OQ-FIN-02).
- **Satu rekening hanya milik satu PT.** Rekening yang sekarang dipakai bersama oleh beberapa PT wajib dipisah sebelum go-live. Satu rekening PT boleh dipakai beberapa project, dan saldonya dipecah per project (A5, D-ORG-02).
- Laporan resmi dibuat **per PT**. Laporan project, BU, dan grup dijumlah dari label project di setiap baris jurnal (DOC-13 §3.3).

## 1. Struktur konvensional (pembanding)

```mermaid
flowchart TD
    HO["Head Office<br/>= PT Induk"] --> B1["Kantor Cabang A<br/>= PT Anak A"]
    HO --> B2["Kantor Cabang B<br/>= PT Anak B"]
    HO --> B3["Kantor Cabang C<br/>= PT Anak C"]
    B1 --> P1["Project A"]
    B2 --> P2["Project B"]
    B3 --> P3["Project C"]
```

Setiap kotak manajemen sekaligus sebuah PT, jadi laporan cabang = laporan PT-nya. Mudah dipahami, tetapi kaku: satu project selalu menumpang di satu PT, dan PT yang sama tidak bisa dipakai project di cabang lain tanpa memindahkan bukunya.

## 2. Struktur rancangan Isykariman

Garis tegas = susunan manajemen. Garis putus-putus = PT yang ditugaskan ke project. Kotak kuning = role yang memegang tingkat tersebut. Nama BU, project, dan PT adalah nama contoh.

```mermaid
flowchart LR
    RHO["Finance HO · Accounting HO<br/>seluruh grup"]:::role -.- ORG
    ORG["Isykariman Group<br/>(Organisasi)"]
    ORG --> BUG["BU Gym"]
    ORG --> BU2["BU 2"]
    ORG --> BU3["BU 3"]
    BUG --> PG["Project<br/>Gym Reguler"]
    PG --> CB1["Cabang 1<br/>(sub-project)"]
    PG --> CB2["Cabang 2<br/>(sub-project)"]
    BU2 --> B1["Sub BU 2.1 -<br/>Project B1"]
    BU2 --> C1["Sub BU 2.1 -<br/>Project C1"]
    BU3 --> E1["Sub BU 3.1 -<br/>Project E1"]
    BU3 --> E2["Sub BU 3.2 -<br/>Project E2"]
    RDBO["DBO<br/>BU yang dipegang"]:::role -.- BU2
    RDM["DBO Muda<br/>project/cabang<br/>yang dipegang"]:::role -.- C1
    PG -.- PTG[["PT A1<br/>(GYM)"]]
    B1 -.- PTB[["PT B1b"]]
    E1 -.- PTB
    C1 -.- PTC[["PT C1a"]]
    E1 -.- PTE[["PT C3a"]]
    E2 -.- PTE
    classDef role fill:#fff3d6,stroke:#c9a227
```

| Tingkat | Isinya | Contoh |
|---|---|---|
| Organisasi | Seluruh grup, satu-satunya puncak | Isykariman Group |
| BU | Bisnis Unit. Unit Bisnis tidak punya master sendiri, cukup BU di struktur (K14) | BU Gym, BU 2 |
| Project | Di bawah BU. Kelompok lama "Sub BU" cukup ditulis di depan nama project (D-ORG-16) | Sub BU 2.1 - Project C1 |
| Sub-project | Di bawah project. Cabang ditaruh di sini dan boleh diberi label tampilan "Cabang" (K27, label: **Usulan**) | Cabang 1 di bawah Project Gym Reguler |
| PT | Badan hukum: buku besar, rekening, pajak, dan nomor dokumen sendiri (D-ORG-01). Tidak masuk susunan di atas; ditugaskan ke project | PT C3a di Project E1 dan E2 |

Aturan susunan: BU hanya di bawah Organisasi, project di bawah BU atau di bawah project lain, dan susunan tidak boleh berputar (ACC-VAL-040). Project tanpa PT tampil "belum ada PT" dan belum bisa dipakai mencatat transaksi. Saat project selesai, penugasan PT diakhiri, dan PT-nya tetap aktif untuk project lain (D-ORG-05, BR-018).

## 3. HO, DBO, dan DBO Muda: role, bukan tingkat

| Pihak | Kedudukan | Yang dikerjakan | Yang dilihat | Kode |
|---|---|---|---|---|
| **Finance HO** | Tim di tingkat Organisasi. Memegang role Treasury Grup | Impor dan pencocokan rekening koran, rekonsiliasi dan tanda tangannya untuk semua rekening semua PT. Staf menyiapkan, atasannya menandatangani. Bersama Finance cabang, membuat voucher pengeluaran non-PO dan pembayarannya | Semua project PT-nya | K25, D-ORG-03, K3, K26 |
| **Accounting HO** | Tim di tingkat Organisasi | Memverifikasi semua pengeluaran sebelum dibayar; pembuat, verifikator, dan penyetuju selalu orang berbeda | Semua | OQ-FIN-08, OPS-SOD-09 |
| **DBO** | Role yang diberi scope BU atau project yang dipegangnya | Satu orang memegang dua role: staf yang **mengajukan** dan penyetuju yang **menyetujui**. Bila DBO mengajukan sendiri, langkah DBO disetujui otomatis dan langkah Accounting/Finance tetap berjalan | BU atau project yang dipegang | D-ORG-19, OQ-FIN-34, K4 |
| **DBO Muda** | Role untuk project atau cabang yang dipegangnya | Wewenang dan batas persetujuannya belum dirinci (**Perlu konfirmasi**) | Project/cabang yang dipegang (**Asumsi**) | Jawaban pengguna 23 Des 2026 |
| **Finance BU / project** | Staf dengan scope BU atau project | Mencatat transaksi project-nya saja; baris di luar scope ditolak. Menjelaskan mutasi bank yang belum cocok, tidak merekonsiliasi | Project dalam scope | K26 (nilai Isykariman Ya), ACC-VAL-044 |

> **Catatan:** wadah bawaan unit bisnis adalah tiga tingkat: DBO, Supervisor Lokasi, dan staf (K32, D-ORG-19, 26 Des 2026). Sebutan **DBO Utama** berarti DBO, orang yang sama. **DBO Muda** ada di bawahnya, dan tidak semua unit memilikinya. Di modul properti, DBO menyetujui proyek (D-PROP-06). Wewenang DBO Muda **Perlu konfirmasi**.

HO juga tidak menjadi node struktur. Biaya bersama sebuah PT, termasuk biaya kantor pusat yang dibayar PT itu, dicatat ke project penampung **"Umum – PT x"**, lalu dialokasikan ke project dengan persentase yang diisi Finance: totalnya 100% dan setiap perubahan punya tanggal mulai berlaku. Contoh di DOC: sewa kantor HO dibagi ke tiga project 50%, 30%, dan 20%. Saat go-live pembagian ini dijurnal manual (D-ORG-09, K18, SOP-24).

## 4. Hubungan PT dan project

| Kasus | Gambaran | Cara laporan dibaca |
|---|---|---|
| 1 project – 1 PT | Project C1 hanya memakai PT C1a | Laporan project = porsi PT itu di project tersebut |
| 1 project – beberapa PT | Project E1 memakai PT B1b dan PT C3a | Laba rugi project = jumlah baris berlabel Project E1 dari semua PT-nya |
| Beberapa project – 1 PT | PT C3a dipakai Project E1 dan E2 | Buku PT C3a dipecah per label project |
| Campuran, lintas BU | PT B1b dipakai Project B1 (BU 2) dan Project E1 (BU 3) | Aturan sama: setiap baris jurnal berlabel satu project |

Satu voucher hanya untuk satu PT. Transaksi yang melibatkan PT lain dicatat sebagai **pasangan jurnal antar-PT** yang dibuat otomatis di buku PT lawan, tanpa persetujuan terpisah (D-ORG-15, D-ORG-18). Eliminasi antar-PT belum dilakukan di fase pertama, jadi laporan project ke atas diberi label "laporan manajemen" (D-ORG-04, BR-020).

## 5. Skenario rekening bank per PT

```mermaid
flowchart TD
    subgraph S4["D. Gabung beberapa PT"]
        direction TB
        PD1[["PT X"]] --> RD["Rekening gabungan<br/>TIDAK BOLEH"]:::no
        PD2[["PT Y"]] --> RD
        RD --> RD2["Dipisah sebelum<br/>go-live"]
    end
    subgraph S3["C. Beberapa rekening"]
        direction TB
        PC[["PT B1b"]] --> RC1["Rekening 1"] --> PRC1["Project B1"]
        PC --> RC2["Rekening 2"] --> PRC2["Project E1"]
    end
    subgraph S2["B. Bersama beberapa project"]
        direction TB
        PB[["PT C3a"]] --> RB["Rekening<br/>PT C3a"]
        RB --> PRB1["Project E1<br/>saldo sendiri"]
        RB --> PRB2["Project E2<br/>saldo sendiri"]
    end
    subgraph S1["A. Rekening sendiri"]
        direction TB
        PA[["PT C1a"]] --> RA["Rekening<br/>PT C1a"] --> PRA["Project C1"]
    end
    classDef no fill:#fde2e1,stroke:#c0392b
```

| Skenario | Boleh? | Cara dicatat | Kode |
|---|---|---|---|
| **A. Rekening sendiri untuk satu project** | Ya | Setiap rekening punya akun buku besar sendiri di buku PT pemiliknya. Mutasi rekening koran dicocokkan ke baris jurnal bank yang berlabel project itu | D-ORG-13, R-BANK-01 |
| **B. Rekening bersama beberapa project dalam satu PT**, juga lintas BU | Ya | Setiap baris jurnal bank wajib memilih rekening **dan** project, jadi saldo rekening = jumlah saldo per project. Hanya project yang ditugaskan ke PT itu yang boleh memakai rekeningnya. Bila saldo satu project mendekati negatif muncul peringatan kuning, bila negatif peringatan merah. Peringatan tidak memblokir | D-ORG-02, R-BANK-01–06, D-ORG-07 |
| **C. Satu PT punya beberapa rekening** | Ya | Masing-masing rekening didaftarkan dengan daftar project pemakainya | A5 |
| **D. Rekening gabung milik beberapa PT** | **Tidak** | Rekening yang kini dipakai bersama beberapa PT wajib dipisah sebelum go-live. Sesudah itu, uang yang berpindah antar-PT dicatat sebagai pasangan jurnal antar-PT | A5, OQ-FIN-23, D-ORG-15 |

**Memindahkan dana:**

| Pemindahan | Ada mutasi bank? | Cara dicatat | Kode |
|---|---|---|---|
| Antar-project di **rekening yang sama** | Tidak | Jurnal internal: saldo project penerima naik, project pemberi turun, diseimbangkan akun **Rekening antar-project**. Baris ini tidak ikut pencocokan rekening koran, dan saldo akun antar-project nol di tingkat PT | R-BANK-03 |
| Antar-**rekening** dalam satu PT | Ya | Transfer biasa di buku PT itu, masing-masing sisi berlabel project | DOC-13 §3.5 |
| Antar-**PT** | Ya | Dicatat di PT pengirim, lalu sistem membuat pasangannya otomatis di PT penerima (piutang antar-PT ↔ utang antar-PT) | D-ORG-15, D-ORG-18 |

Mutasi bank yang belum punya jurnal, seperti biaya admin, bunga, atau setoran tanpa keterangan, dijurnal dari baris rekening koran dan wajib diberi project. Untuk rekening bersama, sistem mengusulkan pembagian sesuai saldo project atau project default rekening (R-BANK-04, OQ-ORG-16). Penerimaan dari luar sebaiknya memakai kode referensi project agar langsung tercocokkan (R-BANK-05).

## 6. Perbandingan singkat

| Aspek | Konvensional | Rancangan Isykariman |
|---|---|---|
| Puncak | Head Office = PT induk | Organisasi. HO adalah tim, bukan PT atau tingkat |
| Cabang | PT anak | Sub-project di bawah project (K27) |
| DBO | Sering jadi tingkat di atas cabang | Role dengan scope BU/project (D-ORG-19) |
| PT dan project | Satu project menumpang satu PT | Banyak-ke-banyak, boleh lintas BU |
| Rekening | Per PT cabang | Per PT; boleh dipakai beberapa project dengan saldo terpisah; tidak boleh milik beberapa PT |
| Rekonsiliasi bank | Di masing-masing PT | Terpusat di Finance HO untuk semua PT (K25) |
| Laporan | Laporan cabang = laporan PT | Laporan resmi per PT; project, BU, dan grup dijumlah dari label project |

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Wewenang DBO Muda dan batas persetujuannya | **Perlu konfirmasi** | D-ORG-19, K32 |
| Pembagian tanggung jawab Finance HO dan Finance cabang di luar rekonsiliasi dan pembatasan per project | **Perlu konfirmasi** | OQ-FIN-05 |
| Rincian pembatasan transaksi per project: layar mana yang dibatasi dan dokumen buatan Finance HO | **Usulan**, menunggu Finance | K26, CFG-P08 |
| Label tampilan "Cabang" untuk sub-project | **Usulan** | K27 |
| Gym franchise milik partner di luar grup: hanya royalti atau bagi hasil yang dicatat | Ditanyakan saat project franchise dimulai | K27 |
| Daftar resmi PT yang masuk ERP | **Perlu konfirmasi** | OQ-FIN-01 |

## Sumber

DOC-13 §1A (D-ORG-01–19), §3.1, §3.3, §3.5–3.7, §3.12 · DOC-16 §4.1 · DOC-23 FIN-G-14, FIN-G-15, FIN-G-17, OQ-FIN-01, 02, 05, 23 · DOC-25 §5 A5, §5.1 K3, K4, K14, K18, K25–K27 · DOC-10 CFG-P04, CFG-P08 · DOC-11 SOP-23, SOP-24, SOP-25 · Property Modul 01 (D-PROP-06, D-PROP-07)
