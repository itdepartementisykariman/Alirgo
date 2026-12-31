# Diagram Sistem — Versi Ringkas

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk review stakeholder dan tim implementasi |
| Versi | 0.6.2 |
| Tanggal | 30 Desember 2026 |
| Pembaca | Semua pihak: Finance, Product Owner, tim Engineering |
| Versi detail | `Diagram-Sistem-Lengkap_DOC-07.md` (konteks, DFD, swimlane, arsitektur, deployment) |
| Cakupan | **Modul Accounting.** Alur procurement, modul operasional, dan persetujuan dokumen operasional ada di [DOC-18 §5.3, §5.3A, §5.4](../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) dan [DOC-24 §10](Usulan-Modul-Workflow_DOC-24.md). Keputusan 12–16 Des 2026 baru **sebagian** digambar di sini: Payment Entry oleh Finance Officer dan verifikasi Accounting (Diagram 1.2, 2.2, 3.1) serta jurnal antar-PT dari Voucher Pengeluaran (Diagram 2.8). Alur Voucher Pengeluaran lengkap ada di DOC-07 SWL-17 (usulan). Alur MR, PO dua tingkat, pengeluaran non-PO, dan opname dibaca di DOC-18 dan DOC-24 |
| Viewer | Tidak ada (viewer dihapus 8 Des 2026); buka dokumen ini dengan pratinjau Markdown yang mendukung Mermaid |

> Dokumen ini berisi **18 diagram** dalam empat jenis UML, termasuk struktur organisasi berjenjang fleksibel (Organisasi › Bisnis Unit › Project › sub-project, dengan PT ditugaskan ke project), rekonsiliasi bank tingkat Organisasi, dan jurnal antar-PT berpasangan. Setiap diagram diberi nomor sesuai bab: **Diagram 2.3** berarti bab 2 (Activity Diagram), diagram ketiga. Tidak ada kode lain yang perlu dihafal. Bagian pengantar dan lampiran tidak diberi nomor.

---

## Cara membaca dokumen ini

### Urutan baca

Baca berurutan dari bab 1 ke bab 4. Setiap bab menjawab satu pertanyaan dan menjadi dasar bab berikutnya.

| Bab | Jenis diagram | Pertanyaan yang dijawab | Paling berguna untuk |
|---|---|---|---|
| 1 | **Use Case Diagram** | *Siapa* memakai sistem dan *apa* yang bisa mereka lakukan? | Semua pembaca |
| 2 | **Activity Diagram** | *Bagaimana* alur kerja tiap proses, langkah demi langkah? | Finance, Product Owner, engineer |
| 3 | **Sequence Diagram** | *Bagaimana* bagian-bagian sistem saling berinteraksi saat proses berjalan? | Engineer, System Analyst |
| 4 | **Class Diagram** | *Data apa* yang disimpan dan bagaimana hubungannya? | Engineer, System Analyst |

### Daftar diagram

| No | Diagram | Jenis |
|---|---|---|
| 1.1 | Pengaturan dan administrasi | Use Case |
| 1.2 | Operasional harian dan bulanan | Use Case |
| 2.1 | Persiapan sistem sampai siap transaksi | Activity |
| 2.2 | Jurnal manual: buat, setujui, posting | Activity |
| 2.3 | Koreksi jurnal dengan reversal | Activity |
| 2.4 | Transaksi otomatis dari modul operasional ERP | Activity |
| 2.5 | Tutup buku bulanan | Activity |
| 2.6 | Rekonsiliasi bank rekening bersama | Activity |
| 2.7 | Inisiasi PT untuk project baru | Activity |
| 2.8 | Jurnal antar-PT berpasangan | Activity |
| 3.1 | Posting jurnal manual | Sequence |
| 3.2 | Transaksi dari modul operasional ERP tanpa pencatatan ganda | Sequence |
| 3.3 | Tutup periode | Sequence |
| 3.4 | Menambah dimensi analisis | Sequence |
| 4.1 | Organisasi, pengguna, dan master data | Class |
| 4.2 | Jurnal, persetujuan, dan buku besar | Class |
| 4.3 | Integrasi dan audit | Class |
| 4.4 | Struktur organisasi dan bank | Class |

### Notasi singkat

| Jenis | Simbol | Arti |
|---|---|---|
| Use Case | Kotak biru tua | Aktor (orang atau sistem lain) |
| | Kapsul hijau muda | Use case (fungsi yang dipakai aktor) |
| Activity | Lingkaran | Mulai / selesai |
| | Belah ketupat | Keputusan (ya/tidak) |
| | Kotak bergaris tepi | Partisi: siapa yang mengerjakan langkah di dalamnya |
| Sequence | Panah penuh | Permintaan |
| | Panah putus-putus | Balasan |
| | Blok `alt` | Pilihan kondisi |
| Class | `*--` (belah ketupat penuh) | Komposisi: bagian tidak bisa berdiri sendiri |
| | `-->` | Referensi ke kelas lain |
| | `"1"`, `"*"`, `"0..1"` | Jumlah (multiplicity) |

---

## 1. Use Case Diagram

### 1.1 Pengaturan dan administrasi

Fungsi yang dipakai sebelum dan di luar transaksi harian.

```mermaid
flowchart LR
    TA(["Admin Tenant"])
    FA(["Admin Finance"])
    CT(["Controller"])
    PS(["Tim Support Platform"])
    AG(["Admin Grup"])

    subgraph SYS["Modul Accounting"]
        U10(["Kelola struktur Organisasi, BU, Project, sub-project"])
        U11(["Inisiasi PT dari template dan tugaskan ke project"])
        U12(["Atur parameter grup"])
        U1(["Kelola pengguna, peran, dan akses per Company"])
        U2(["Setup awal: presisi angka dan pembulatan"])
        U3(["Kelola Company, tahun buku, dan periode"])
        U4(["Kelola akun dan Cost Center"])
        U5(["Kelola dimensi analisis"])
        U6(["Atur jenis jurnal, penomoran, dan aturan approval"])
        U7(["Unggah saldo awal"])
        U8(["Setujui saldo awal"])
        U9(["Akses support sementara"])
    end

    AG --> U10
    AG --> U11
    AG --> U12
    TA --> U1
    TA --> U9
    PS --> U9
    FA --> U2
    FA --> U3
    FA --> U4
    FA --> U5
    FA --> U6
    FA --> U7
    CT --> U8

    classDef actor fill:#1f3a5f,stroke:#1f3a5f,color:#ffffff
    classDef uc fill:#e3f3f3,stroke:#0f7f81,color:#1b2430
    class TA,FA,CT,PS,AG actor
    class U1,U2,U3,U4,U5,U6,U7,U8,U9,U10,U11,U12 uc
```

| Use case | Aktor | Keterangan |
|---|---|---|
| Kelola struktur Organisasi, BU, Project, sub-project | Admin Grup | Hierarki manajemen dengan masa berlaku. BU dan Project bukan badan hukum. Pengelompokan project dicatat di nama project, mis. "Sub BU 2.1 - Project C1" |
| Inisiasi PT dan tugaskan ke project | Admin Grup | PT baru disiapkan dari template grup. Satu PT boleh ikut beberapa project, lintas BU |
| Atur parameter grup | Admin Grup | Pemisahan tugas rekonsiliasi, batas peringatan saldo project, penanda antar-PT, tarif PPN (CFG-P01–P07) |
| Kelola pengguna, peran, dan akses | Admin Tenant | Menetapkan peran dan Company yang boleh diakses setiap user. Pengguna tingkat BU/Project mendapat scope baca per node; pengawas beberapa project diberi beberapa scope node |
| Setup awal | Admin Finance | Sekali di awal. Parameter terkunci setelah posting pertama |
| Kelola Company, tahun buku, periode | Admin Finance | Periode bulanan dibuat otomatis dari tahun buku |
| Kelola akun dan Cost Center | Admin Finance | Struktur bertingkat (grup dan akun posting) |
| Kelola dimensi analisis | Admin Finance | Mis. Project, Cabang. Kolom dibuat otomatis oleh sistem |
| Atur penomoran dan approval | Admin Finance | Format nomor per jenis jurnal, batas nominal approval |
| Unggah dan setujui saldo awal | Admin Finance, Controller | Pengunggah tidak boleh menyetujui unggahannya sendiri |
| Akses support sementara | Tim Support, Admin Tenant | Support mengajukan, Admin Tenant menyetujui |

### 1.2 Operasional harian dan bulanan

```mermaid
flowchart LR
    AC(["Accountant"])
    FO(["Finance Officer"])
    AP(["Approver"])
    CT(["Controller"])
    AU(["Auditor"])
    SRC(["Modul operasional ERP"])
    TG(["Treasury Grup"])
    PB(["Pimpinan BU / Project"])

    subgraph SYS["Modul Accounting"]
        U10(["Rekonsiliasi rekening bank semua PT"])
        U11(["Lihat laporan berjenjang sesuai scope"])
        U12(["Buat dan ajukan Payment Entry"])
        U13(["Verifikasi pengeluaran sebelum dibayar"])
        U1(["Buat dan ajukan jurnal"])
        U4(["Koreksi jurnal dengan reversal"])
        U3(["Posting jurnal"])
        U2(["Setujui atau tolak jurnal"])
        U5(["Kirim transaksi otomatis"])
        U6(["Pantau dan rekonsiliasi transaksi otomatis"])
        U7(["Tutup dan buka kembali periode"])
        U8(["Lihat laporan dan telusuri angka"])
        U9(["Lihat jejak audit"])
    end

    AC --> U1
    AC --> U4
    AC --> U3
    AC --> U13
    FO --> U12
    AP --> U3
    AP --> U2
    SRC --> U5
    CT --> U6
    CT --> U7
    CT --> U8
    AU --> U8
    AU --> U9
    TG --> U10
    PB --> U11

    classDef actor fill:#1f3a5f,stroke:#1f3a5f,color:#ffffff
    classDef uc fill:#e3f3f3,stroke:#0f7f81,color:#1b2430
    class AC,FO,AP,CT,AU,SRC,TG,PB actor
    class U1,U2,U3,U4,U5,U6,U7,U8,U9,U10,U11,U12,U13 uc
```

Agar diagram tetap terbaca, garis "Lihat laporan" hanya digambar untuk Controller dan Auditor. Accountant, Approver, dan Finance Officer juga dapat melihat laporan sesuai haknya (lihat tabel).

| Use case | Aktor | Keterangan |
|---|---|---|
| Buat dan ajukan jurnal | Accountant | Sistem memeriksa akun, periode, keseimbangan, Cost Center, dan dimensi |
| Buat dan ajukan Payment Entry | Finance Officer (Finance / Kasir) | Sejak 12 Des 2026 Payment Entry (bayar, terima, uang muka, penggantian) dibuat Finance, bukan Accountant. Finance Officer mengunggah bukti transfer, tetapi tidak menyetujui dan tidak memposting. Nama role `FINANCE_OFFICER` **Perlu konfirmasi** |
| Verifikasi pengeluaran sebelum dibayar | Accountant | Semua pengeluaran diverifikasi Accounting sebelum dibayar. Payment Entry pengeluaran yang tidak dialokasikan ke faktur pemasok terverifikasi (uang muka, penggantian, refund, pengeluaran lain) menunggu verifikasi Accountant sebelum masuk approval. Verifikator tidak boleh pembuatnya. Mekanismenya **Perlu konfirmasi** (FSD R-33.7) |
| Setujui atau tolak jurnal | Approver | Termasuk Payment Entry. Pembuat jurnal tidak boleh menyetujui jurnalnya sendiri |
| Posting jurnal | Accountant, Approver | Nomor jurnal diberikan saat posting. Jurnal terkunci setelahnya. Bila jenis jurnal diatur *auto-post*, sistem memposting setelah disetujui |
| Koreksi dengan reversal | Accountant | Jurnal posted tidak bisa diedit. Dibuat jurnal pembalik |
| Kirim transaksi otomatis | Modul operasional ERP | Penjualan, pembelian, payroll, dll. Tidak tercatat ganda bila dikirim ulang |
| Pantau dan rekonsiliasi | Controller | Mencocokkan dokumen sumber dengan jurnal |
| Tutup dan buka kembali periode | Controller | Buka kembali wajib dengan alasan |
| Lihat laporan | Semua peran keuangan | Buku Besar, Neraca Saldo, Laba Rugi, Neraca, analisis dimensi |
| Lihat jejak audit | Auditor | Baca saja |
| Rekonsiliasi rekening bank semua PT | Treasury Grup | Dilakukan di tingkat Organisasi, termasuk rekening yang dipakai beberapa project atau lintas BU |
| Lihat laporan berjenjang | Pimpinan BU, Project | Jenjang Organisasi › BU › Project › sub-project. Melihat node sendiri dan turunannya, tidak ke atas. Pengawas beberapa project melihat gabungan node dalam scope-nya. Porsi PT dari project lain disamarkan |

---

## 2. Activity Diagram

### 2.1 Persiapan sistem sampai siap transaksi

```mermaid
flowchart TD
    S((Mulai)) --> A1["Admin Tenant:<br/>buat user dan tetapkan peran"]
    A1 --> A2["Admin Finance:<br/>setup awal presisi dan pembulatan"]
    A2 --> A3["Buat Company, tahun buku,<br/>dan periode bulanan"]
    A3 --> A4["Muat akun (COA) dan Cost Center,<br/>tetapkan akun pembulatan"]
    A4 --> A5["Definisikan dimensi analisis"]
    A5 --> D1{"Kolom dimensi<br/>siap?"}
    D1 -- Belum --> A5b["Periksa penyebab, coba lagi"]
    A5b --> D1
    D1 -- Ya --> A6["Atur jenis jurnal, penomoran,<br/>aturan approval, checklist tutup buku"]
    A6 --> A7["Aktifkan Company"]
    A7 --> D2{"Syarat aktivasi<br/>lengkap?"}
    D2 -- Tidak --> A6
    D2 -- Ya --> A8["Unggah saldo awal"]
    A8 --> A9["Controller:<br/>setujui saldo awal"]
    A9 --> D3{"Neraca Saldo cocok<br/>dengan sistem lama?"}
    D3 -- Tidak --> A10["Telusuri selisih,<br/>buat jurnal penyesuaian"]
    A10 --> D3
    D3 -- Ya --> E(((Siap transaksi)))
```

### 2.2 Jurnal manual: buat, setujui, posting

```mermaid
flowchart TD
    %% layout: swimlane
    subgraph P1["Pembuat: Accountant (jurnal manual) atau Finance Officer (Payment Entry)"]
        S((Mulai)) --> A1["Isi jurnal:<br/>tanggal, akun, Cost Center,<br/>dimensi, debit, kredit"]
        A1 --> A2["Simpan sebagai Draft"]
        A2 --> A3["Ajukan"]
        A5["Perbaiki jurnal"]
    end
    subgraph P2["Sistem"]
        D1{"Lolos<br/>pemeriksaan?"}
        D3{"Payment Entry pengeluaran<br/>tanpa faktur pemasok<br/>terverifikasi?"}
        A4["Tentukan approver<br/>sesuai aturan"]
        A8["Beri nomor, tulis Buku Besar,<br/>kunci jurnal"]
    end
    subgraph P4["Accountant"]
        D4{"Verifikasi:<br/>pengeluaran sah<br/>dan berbukti?"}
        A7["Posting"]
    end
    subgraph P3["Approver"]
        D2{"Setuju?"}
    end
    A3 --> D1
    D1 -- Tidak --> A5
    A5 --> A3
    D1 -- Ya --> D3
    D3 -- "Ya: Menunggu Verifikasi" --> D4
    D3 -- Tidak --> A4
    D4 -- "Kembalikan, beri alasan" --> A5
    D4 -- "Ya, verifikator bukan pembuat" --> A4
    A4 --> D2
    D2 -- "Tolak, beri alasan" --> A5
    D2 -- Setuju --> A7
    A7 --> A8
    A8 --> E(((Selesai)))
```

Catatan: bila jenis jurnal diatur *auto-post*, langkah **Posting** dijalankan sistem segera setelah disetujui. Posting juga boleh dilakukan Approver; Finance Officer tidak memposting. Verifikasi pengeluaran (keputusan 12 Des 2026, FSD R-33.7) berlaku untuk Payment Entry pengeluaran yang tidak dialokasikan ke faktur pemasok terverifikasi; faktur pemasok sudah diverifikasi Accounting sebelumnya, sehingga verifikasi tidak diulang. Penerimaan uang dan pindah dana antar-rekening tidak melewati verifikasi ini. Mekanisme verifikasi pada Payment Entry adalah usulan pemodelan, **Perlu konfirmasi**. Persetujuan dilakukan di **Approval Inbox** (SCR-13, FD-09). SoD dicek terhadap **user**: user yang memegang dua role tetap tidak dapat menyetujui voucher yang ia ajukan sendiri (SOD-01, ACC-VAL-013), kecuali DBO: bila DBO yang mengajukan, langkah persetujuan DBO disetujui otomatis dan langkah berikutnya tetap berjalan (D-ORG-19, OQ-FIN-34 ditutup 11 Des 2026).

### 2.3 Koreksi jurnal dengan reversal

```mermaid
flowchart TD
    S((Mulai)) --> A1["Accountant:<br/>buka jurnal berstatus Posted"]
    A1 --> D1{"Sudah pernah<br/>dibalik?"}
    D1 -- Ya --> X["Ditolak:<br/>jurnal sudah dibalik"]
    D1 -- Tidak --> A2["Isi alasan koreksi"]
    A2 --> D2{"Periode jurnal asal<br/>masih terbuka?"}
    D2 -- Ya --> A3["Usulan tanggal pembalik =<br/>tanggal jurnal asal"]
    D2 -- Tidak --> A4["Usulan tanggal pembalik =<br/>awal periode terbuka berikutnya"]
    A3 --> A9["Accountant memakai tanggal usulan<br/>atau memilih tanggal lain"]
    A4 --> A9
    A9 --> D4{"Tanggal pembalik di<br/>periode terbuka?"}
    D4 -- Tidak --> X2["Ditolak: periode sudah ditutup,<br/>pilih tanggal lain"]
    X2 --> A9
    D4 -- Ya --> A5["Sistem membuat jurnal pembalik<br/>debit dan kredit ditukar"]
    A5 --> A6["Approval dan posting<br/>seperti Diagram 2.2"]
    A6 --> A7["Jurnal asal berstatus Dibalik"]
    A7 --> D3{"Perlu jurnal<br/>pengganti?"}
    D3 -- Ya --> A8["Buat jurnal baru yang benar"]
    D3 -- Tidak --> E(((Selesai)))
    A8 --> E
```

Catatan: tanggal yang diusulkan sistem hanya nilai awal (FSD FDD-05, R-11.1). Accountant boleh menggantinya, tetapi tanggal di periode yang sudah ditutup selalu ditolak (R-11.6, ACC-VAL-003). Aturan ini sama dengan SWL-06 di versi detail.

### 2.4 Transaksi otomatis dari modul operasional ERP

```mermaid
flowchart TD
    S((Mulai)) --> A1["Modul operasional ERP mengirim transaksi<br/>dengan kunci unik"]
    A1 --> D1{"Kunci sudah<br/>pernah diterima?"}
    D1 -- "Ya, isi sama" --> R1["Kembalikan hasil sebelumnya<br/>tanpa mencatat ulang"]
    D1 -- "Ya, isi berbeda" --> R2["Tolak: konflik"]
    D1 -- Belum --> A2["Catat pesan, status Diterima"]
    A2 --> D2{"Lolos<br/>pemeriksaan?"}
    D2 -- Tidak --> R3["Status Gagal Validasi,<br/>modul operasional ERP memperbaiki dan kirim ulang"]
    D2 -- Ya --> D3{"Jenis jurnal<br/>perlu approval?"}
    D3 -- Ya --> A3["Masuk antrean approval<br/>seperti Diagram 2.2"]
    D3 -- Tidak --> A4["Posting otomatis"]
    A3 --> A4
    A4 --> D4{"Berhasil?"}
    D4 -- "Gagal teknis" --> A5["Status Gagal Teknis,<br/>dapat dicoba ulang"]
    A5 --> A4
    D4 -- Ya --> A6["Status Posted,<br/>nomor jurnal dikirim balik"]
    A6 --> E(((Selesai)))
    R1 --> E
```

Catatan: untuk Sales, Purchase, Stock, dan Inventory yang berada di aplikasi yang sama, jurnal dibuat langsung dalam transaksi yang sama dengan dokumen dan tanpa approval jurnal (BR-OPS-012). Bila Accounting menolak, dokumen tetap Draft dan seluruh perubahan dibatalkan, sehingga tidak ada status Gagal Validasi atau Gagal Teknis yang dicoba ulang (FSD FD-41, DOC-17 §6.1). Status Gagal Validasi, Gagal Teknis, dan coba ulang pada diagram ini berlaku untuk sumber eksternal.

### 2.5 Tutup buku bulanan

```mermaid
flowchart TD
    %% layout: swimlane
    subgraph P1["Accountant"]
        S((Mulai)) --> A1["Posting semua jurnal bulan berjalan,<br/>selesaikan draft dan antrean approval"]
        A4["Tindak lanjuti item<br/>yang belum terpenuhi"]
    end
    subgraph P2["Controller"]
        A2["Jalankan checklist tutup buku"]
        A5["Tutup periode"]
        D2{"Perlu koreksi<br/>setelah ditutup?"}
        A7["Buka kembali periode<br/>dengan alasan"]
    end
    subgraph P3["Sistem"]
        D1{"Semua item wajib<br/>terpenuhi?"}
        A6["Kunci periode:<br/>tolak posting ke bulan ini"]
    end
    A1 --> A2
    A2 --> D1
    D1 -- Tidak --> A4
    A4 --> A2
    D1 -- Ya --> A5
    A5 --> A6
    A6 --> D2
    D2 -- Tidak --> E(((Laporan bulanan final)))
    D2 -- Ya --> A7
    A7 --> A1
```

### 2.6 Rekonsiliasi bank rekening bersama

Satu rekening PT boleh dipakai beberapa project. Rekonsiliasi semua rekening dilakukan di tingkat Organisasi. Siapa yang memposting jurnal dari rekening koran diatur lewat parameter grup.

```mermaid
flowchart TD
    %% layout: swimlane
    subgraph P1["Treasury Grup"]
        S((Mulai)) --> A1["Impor rekening koran<br/>per rekening PT"]
        A3["Cocokkan manual,<br/>atau buat jurnal dari baris rekening koran<br/>dengan project usulan pro-rata"]
        A6["Ajukan rekonsiliasi"]
    end
    subgraph P2["Sistem"]
        A2["Cocokkan otomatis:<br/>nominal, tanggal, referensi"]
        D1{"Semua baris<br/>cocok?"}
        A4["Saldo rekening dipecah<br/>per project"]
        D3{"Saldo project<br/>mendekati negatif?"}
        A5["Beri peringatan<br/>saldo project"]
        D4{"Semua mutasi punya<br/>jurnal dan project?"}
    end
    subgraph P3["Finance PT"]
        A7["Posting jurnal dari rekening koran<br/>bila parameter mengatur demikian"]
    end
    subgraph P4["Penandatangan Grup"]
        A8["Tandatangani rekonsiliasi"]
    end
    A1 --> A2
    A2 --> D1
    D1 -- Tidak --> A3
    A3 --> A7
    A7 --> A4
    D1 -- Ya --> A4
    A4 --> D3
    D3 -- Ya --> A5
    A5 --> A6
    D3 -- Tidak --> A6
    A6 --> D4
    D4 -- Tidak --> A3
    D4 -- Ya --> A8
    A8 --> E(((Rekonsiliasi selesai)))
```

Catatan: bila parameter CFG-P01 = `PREPARE_POST`, Treasury Grup memposting sendiri. Bila pemisahan tugas aktif, penanda tangan harus berbeda dari penyiap rekonsiliasi.

### 2.7 Inisiasi PT untuk project baru

```mermaid
flowchart TD
    S((Mulai)) --> A1["Manajemen menyetujui project baru<br/>dan memilih PT yang terlibat"]
    A1 --> A2["Admin Grup membuat Project<br/>di bawah BU atau project induk"]
    A2 --> D1{"PT sudah ada<br/>di sistem?"}
    D1 -- Belum --> A3["Inisiasi PT dari template grup:<br/>COA, kebijakan, penomoran, approval"]
    A3 --> A4["Finance PT mendaftarkan<br/>rekening bank"]
    A4 --> A5
    D1 -- Sudah --> A5["Tugaskan PT ke project<br/>mulai tanggal project"]
    A5 --> A6["Sistem membatasi project<br/>yang boleh dipakai PT dan rekeningnya"]
    A6 --> A7["PT mencatat transaksi<br/>bertanda project"]
    A7 --> D2{"Project<br/>selesai?"}
    D2 -- Belum --> A7
    D2 -- Ya --> A8["Penugasan diakhiri.<br/>PT tetap aktif untuk project lain"]
    A8 --> E(((Selesai)))
```

### 2.8 Jurnal antar-PT berpasangan

Satu jurnal hanya untuk satu PT. Bila transaksi melibatkan PT lain, sistem membuat jurnal pasangan di PT lawan secara otomatis: Piutang antar-PT (1130) di satu sisi dan Utang antar-PT (2140) di sisi lain. Kedua jurnal saling bertaut, sehingga membatalkan satu berarti membalik keduanya.

```mermaid
flowchart LR
    %% layout: swimlane
    subgraph P1["Accountant PT asal"]
        S((Mulai)) --> A1["Buat jurnal untuk PT asal<br/>manual atau dari template jurnal"]
        A2["Pilih PT lawan, akun, dan project<br/>di sisi PT lawan"]
        A3["Perbaiki jurnal"]
    end
    subgraph P2["Sistem"]
        D1{"Ada akun atau rekening<br/>milik PT lain?"}
        D2{"Seimbang per PT<br/>dan per project?"}
        A4["Posting jurnal PT asal<br/>dan buat jurnal pasangan"]
        A5["Tautkan kedua jurnal"]
        B2["Pecah alokasi per PT<br/>dan buat pasangan antar-PT"]
    end
    subgraph P3["PT lawan"]
        A6["Jurnal pasangan masuk<br/>ke buku PT lawan"]
    end
    subgraph P4["Treasury Grup"]
        A7["Cocokkan mutasi bank<br/>tiap PT saat rekonsiliasi"]
    end
    subgraph P5["Approver: Voucher Pengeluaran (usulan)"]
        S2((Mulai)) --> B1["Otorisasi Voucher Pengeluaran<br/>yang dialokasikan ke beberapa PT"]
    end
    A1 --> A2
    A2 --> D1
    D1 -- Ya --> A3
    A3 --> A2
    D1 -- Tidak --> D2
    D2 -- Tidak --> A3
    D2 -- Ya --> A4
    A4 --> A5
    A5 --> A6
    A6 --> A7
    A7 --> E(((Selesai)))
    B1 --> B2
    B2 --> A5
```

Contoh: PT A1 mentransfer kas ke PT B1a. Jurnal di PT A1: Piutang antar-PT (PT B1a) / Bank PT A1. Jurnal pasangan di PT B1a: Bank PT B1a / Utang antar-PT (PT A1). Detail penolakan dan pembatalan ada di SWL-16.

Jalur kedua (keputusan 16 Des 2026): pasangan antar-PT juga dibuat otomatis dari **Voucher Pengeluaran** yang dialokasikan ke beberapa PT. PT pembayar (yang namanya tertera di invoice/kontrak) mencatat seluruh utang ke vendor; porsi PT lain dipindahkan dengan pasangan Piutang antar-PT / Utang antar-PT tanpa approval PT lawan (DOC-18 BR-OPS-031). Voucher Pengeluaran masih **usulan** (DOC-24 WFT-08, alur lengkap di DOC-07 SWL-17). **Perlu konfirmasi:** jurnal ini dibentuk saat voucher diotorisasi atau saat Payment Entry diposting (DOC-12 §11).

---

## 3. Sequence Diagram

Peserta (participant) disederhanakan menjadi lima bagian: **Pengguna**, **Aplikasi** (layar web), **Layanan Accounting** (logika bisnis), **Mesin Posting**, dan **Database**. Rincian per komponen ada di `Diagram-Sistem-Lengkap_DOC-07.md` bab 4.

### 3.1 Posting jurnal manual

```mermaid
sequenceDiagram
    autonumber
    actor PB as Pembuat
    actor AC as Accountant
    participant UI as Aplikasi
    participant SV as Layanan Accounting
    participant PE as Mesin Posting
    participant DB as Database
    actor AP as Approver

    Note over PB,AC: Pembuat = Accountant untuk jurnal manual, Finance Officer untuk Payment Entry
    PB->>UI: Isi dan simpan jurnal
    UI->>SV: Simpan draft
    SV->>DB: Simpan jurnal status Draft
    PB->>UI: Ajukan
    UI->>SV: Ajukan jurnal
    SV->>SV: Periksa akun, periode, seimbang, dimensi
    alt Ada kesalahan
        SV-->>UI: Daftar error per baris
    else Lolos
        opt Payment Entry pengeluaran tanpa faktur pemasok terverifikasi
            SV->>DB: Status Menunggu Verifikasi
            SV-->>AC: Notifikasi tugas verifikasi
            AC->>SV: Verifikasi, atau kembalikan dengan alasan
            SV->>SV: Cek verifikator bukan pembuat
            Note over AC,SV: Bila dikembalikan, jurnal kembali ke Draft dan alur berhenti di sini
        end
        SV->>DB: Status Diajukan + permintaan approval
        SV-->>AP: Notifikasi tugas approval
        AP->>SV: Setujui
        SV->>SV: Cek approver bukan pembuat
        SV->>DB: Status Disetujui
        AC->>UI: Posting
        UI->>PE: Posting jurnal
        PE->>DB: Mulai transaksi, kunci periode
        PE->>PE: Periksa ulang dan bulatkan
        PE->>DB: Ambil nomor berikutnya (dikunci)
        PE->>DB: Tulis Buku Besar, status Posted
        PE->>DB: Commit
        PE-->>UI: Nomor jurnal, mis. JV/2026/00001
    end
```

Catatan: langkah verifikasi hanya untuk Payment Entry pengeluaran yang tidak dialokasikan ke faktur pemasok terverifikasi (FSD R-33.7, mekanisme **Perlu konfirmasi**). Posting dapat dilakukan Accountant atau Approver; Finance Officer tidak memposting. Bila jenis jurnal diatur *auto-post*, sistem memposting segera setelah disetujui.

### 3.2 Transaksi dari modul operasional ERP tanpa pencatatan ganda

```mermaid
sequenceDiagram
    autonumber
    participant SRC as Modul operasional ERP
    participant SV as Layanan Accounting
    participant PE as Mesin Posting
    participant DB as Database

    SRC->>SV: Kirim transaksi + kunci unik
    SV->>DB: Cari kunci
    alt Kunci sudah ada, isi sama
        SV-->>SRC: Hasil sebelumnya
    else Kunci sudah ada, isi beda
        SV-->>SRC: Tolak, konflik
    else Kunci baru
        SV->>DB: Catat pesan, status Diterima
        SV-->>SRC: Nomor pelacakan + Diterima
        SV->>SV: Periksa isi transaksi
        alt Gagal pemeriksaan
            SV->>DB: Status Gagal Validasi + alasan
        else Lolos, jenis transaksi perlu approval
            SV->>DB: Jurnal berstatus Diajukan, Menunggu Approval
            Note over SV,DB: Approval dan posting seperti Diagram 3.1
        else Lolos, tanpa approval
            SV->>PE: Posting
            PE->>DB: Tulis Buku Besar + nomor dalam satu transaksi
            PE->>DB: Status Posted
        end
    end
    SRC->>SV: Cek status dengan nomor pelacakan
    SV-->>SRC: Status, nomor jurnal, atau alasan gagal
```

Catatan: cabang "perlu approval" berlaku bila jenis transaksi integrasi diatur memerlukan approval; bila tidak, jurnal langsung diposting (FSD FDD-02). Dokumen dari Sales, Purchase, Stock, dan Inventory di aplikasi yang sama tidak memerlukan approval jurnal (BR-OPS-012) dan diproses dalam satu transaksi dengan dokumennya: bila ditolak, seluruhnya dibatalkan dan dokumen tetap Draft, tanpa status Diterima atau Gagal Validasi tersimpan (FSD FD-41, DOC-17 §6.1). Urutan dengan status Diterima dan cek status di atas berlaku untuk sumber eksternal.

### 3.3 Tutup periode

```mermaid
sequenceDiagram
    autonumber
    actor CT as Controller
    participant UI as Aplikasi
    participant SV as Layanan Accounting
    participant DB as Database

    CT->>UI: Pilih periode, jalankan checklist
    UI->>SV: Jalankan checklist
    SV->>DB: Hitung draft tertunda, antrean approval, integrasi gagal, saldo
    SV-->>UI: Hasil per item
    CT->>UI: Tutup periode
    UI->>SV: Tutup periode
    SV->>DB: Kunci baris periode
    alt Item wajib belum terpenuhi atau periode sebelumnya masih terbuka
        SV-->>UI: Ditolak + alasan
    else Siap
        SV->>DB: Status periode Tertutup + catat audit
        SV-->>UI: Periode tertutup
    end
    Note over SV,DB: Posting ke periode tertutup ditolak,<br/>kecuali jurnal penutup tahun
```

### 3.4 Menambah dimensi analisis

```mermaid
sequenceDiagram
    autonumber
    actor FA as Admin Finance
    participant UI as Aplikasi
    participant SV as Layanan Accounting
    participant WK as Background Worker
    participant DB as Database

    FA->>UI: Buat dimensi, mis. Project
    UI->>SV: Simpan definisi dimensi
    SV->>SV: Periksa nama kolom valid dan unik
    SV->>DB: Simpan definisi, status Menunggu
    SV->>WK: Jadwalkan pembuatan kolom
    SV-->>UI: Status Menunggu
    WK->>DB: Tambah kolom ke tabel jurnal dan Buku Besar
    alt Berhasil
        WK->>DB: Status Siap
        WK-->>FA: Notifikasi dimensi siap
    else Gagal
        WK->>DB: Batalkan perubahan, status Gagal
        WK-->>FA: Notifikasi gagal + alasan
    end
    Note over UI,DB: Kolom dimensi langsung tampil di form jurnal dan filter laporan tanpa rilis aplikasi
```

---

## 4. Class Diagram

Nama kelas memakai PascalCase dari nama entitas ERD. Contoh: `VoucherLine` = `VOUCHER_LINE`. Hanya atribut dan operasi utama yang ditampilkan. Daftar kolom lengkap ada di `Model-Data-Accounting_DOC-06.md` bab 5.

### 4.1 Organisasi, pengguna, dan master data

```mermaid
classDiagram
    direction LR
    class Tenant {
        +string code
        +string db_name
        +string status
        +string schema_version
        +string default_locale
    }
    class AccountingSetup {
        +int currency_precision
        +string rounding_method
        +decimal max_auto_round_off
        +bool is_locked
        +complete()
    }
    class Company {
        +string code
        +string name
        +string base_currency
        +string status
        +activate()
    }
    class FiscalYear {
        +date start_date
        +date end_date
    }
    class AccountingPeriod {
        +date start_date
        +date end_date
        +string status
        +close()
        +reopen(reason)
    }
    class Account {
        +string code
        +string name
        +string root_type
        +bool is_group
        +uuid parent_id
    }
    class CostCenter {
        +string code
        +string name
        +bool is_group
        +uuid parent_id
    }
    class DimensionDefinition {
        +string label
        +string fieldname
        +string reference_entity
        +string column_status
        +provision()
    }
    class DimensionCompanySetting {
        +bool mandatory_for_balance_sheet
        +bool mandatory_for_profit_loss
        +uuid default_value
    }
    class DimensionFilter {
        +string mode
        +bool is_mandatory
    }
    class AppUser {
        +string username
        +string status
        +string preferred_locale
    }
    class Role {
        +string code
    }
    class UserRoleAssignment {
        +date valid_from
        +date valid_to
    }

    Tenant "1" *-- "1" AccountingSetup : setup awal
    Tenant "1" *-- "*" Company : memiliki
    Tenant "1" *-- "*" AppUser : memiliki
    Tenant "1" *-- "*" DimensionDefinition : mendefinisikan
    Company "1" *-- "*" FiscalYear
    FiscalYear "1" *-- "1..*" AccountingPeriod
    Company "1" *-- "*" Account : COA
    Company "1" *-- "*" CostCenter
    DimensionDefinition "1" *-- "*" DimensionCompanySetting
    DimensionCompanySetting "*" --> "1" Company
    DimensionDefinition "1" *-- "*" DimensionFilter
    DimensionFilter "*" --> "*" Account : berlaku untuk
    AppUser "1" *-- "*" UserRoleAssignment
    UserRoleAssignment "*" --> "1" Role
    UserRoleAssignment "*" --> "0..1" Company : scope
```

Catatan: data `Tenant` disimpan di database pusat `erp_master` (`TENANTS`, rute database di `TENANT_DB_ROUTES`). Setiap tenant punya database sendiri; kelas lain di diagram ini berada di database tenant tersebut (DOC-25 K28; ERD MT-01, MT-02).

### 4.2 Jurnal, persetujuan, dan buku besar

```mermaid
classDiagram
    direction LR
    class VoucherType {
        +string code
        +bool requires_approval
        +bool auto_post_after_approval
    }
    class NumberingSeries {
        +string pattern
        +string reset_policy
        +bool is_default
        +nextNumber(posting_date)
    }
    class NumberingSequence {
        +string bucket_key
        +int next_no
    }
    class Voucher {
        +string draft_ref
        +string voucher_number
        +date posting_date
        +string status
        +string origin
        +submit()
        +approve()
        +reject(reason)
        +post()
        +reverse(reason)
        +cancel()
    }
    class VoucherLine {
        +int line_no
        +decimal debit
        +decimal credit
        +bool is_round_off
        +uuid dimensi_per_fieldname
    }
    class ApprovalRule {
        +decimal min_amount
        +decimal max_amount
        +int step
    }
    class ApprovalRequest {
        +string status
    }
    class ApprovalAction {
        +string decision
        +string reason
    }
    class PostingBatch {
        +string idempotency_key
        +datetime posted_at
    }
    class GLEntry {
        +date posting_date
        +decimal debit
        +decimal credit
        +uuid dimensi_per_fieldname
    }
    class Account {
        +string code
    }
    class CostCenter {
        +string code
    }

    VoucherType "1" *-- "*" NumberingSeries
    NumberingSeries "1" *-- "*" NumberingSequence : counter per periode
    Voucher "*" --> "1" VoucherType
    Voucher "1" *-- "2..*" VoucherLine
    VoucherLine "*" --> "1" Account
    VoucherLine "*" --> "0..1" CostCenter
    Voucher "1" *-- "*" ApprovalRequest
    ApprovalRule "1" --> "*" ApprovalRequest : menentukan
    ApprovalRequest "1" *-- "*" ApprovalAction
    Voucher "1" -- "0..1" PostingBatch : diposting oleh
    PostingBatch "1" *-- "2..*" GLEntry
    VoucherLine "1" --> "*" GLEntry : sumber baris
    Voucher "0..1" --> "0..1" Voucher : reversal dari
```

Catatan: `dimensi_per_fieldname` mewakili **satu kolom per dimensi aktif** (mis. `project`, `branch`), dibuat otomatis oleh sistem (Diagram 3.4).

### 4.3 Integrasi dan audit

```mermaid
classDiagram
    direction LR
    class SourceSystem {
        +string code
        +string status
    }
    class IntegrationMessage {
        +string idempotency_key
        +string payload_hash
        +string correlation_id
        +string status
        +retry()
    }
    class IntegrationAttempt {
        +int attempt_no
        +string result
        +string error_code
    }
    class ReconciliationRun {
        +date date_from
        +date date_to
        +run()
    }
    class ReconciliationItem {
        +string result
        +string note
    }
    class Voucher {
        +string voucher_number
        +string status
    }
    class AuditEvent {
        +string actor
        +string action
        +string object_type
        +string before_value
        +string after_value
        +string reason
        +string correlation_id
    }

    SourceSystem "1" *-- "*" IntegrationMessage : mengirim
    IntegrationMessage "1" *-- "*" IntegrationAttempt
    IntegrationMessage "0..1" --> "0..1" Voucher : membentuk
    ReconciliationRun "1" *-- "*" ReconciliationItem
    ReconciliationItem "*" --> "0..1" IntegrationMessage
    AuditEvent "*" ..> "1" Voucher : mencatat aksi pada
```

Catatan: `AuditEvent` mencatat aksi pada semua objek penting (jurnal, periode, pengaturan, hak akses), tidak hanya `Voucher`.

### 4.4 Struktur organisasi dan bank

PT adalah badan hukum (Company). BU dan Project (termasuk sub-project) adalah unit manajemen (`OrgUnit`). Satu PT boleh ditugaskan ke beberapa project, dan satu rekening boleh dipakai beberapa project. Setiap rekening punya akun GL bank sendiri (`1112.nn`) di buku PT pemiliknya.

```mermaid
classDiagram
    direction LR
    class OrgUnit {
        +string unit_type
        +string code
        +string name
        +uuid parent_id
        +boolean is_sub_project
        +date valid_from
        +date valid_to
    }
    class OrgUnitClosure {
        +uuid ancestor_id
        +uuid descendant_id
        +int depth
    }
    class Company {
        +string code
        +string name
        +string status
        +initiateFromTemplate()
    }
    class PtProjectAssignment {
        +date valid_from
        +date valid_to
        +string status
    }
    class BankAccount {
        +string bank_name
        +string account_no
        +uuid gl_account_id
        +uuid default_project_id
        +projectBalances()
    }
    class BankStatement {
        +date period_from
        +date period_to
        +decimal closing_balance
        +string source
    }
    class BankStatementLine {
        +date value_date
        +string description
        +decimal amount
        +string match_status
    }
    class BankReconMatch {
        +string method
        +datetime matched_at
    }
    class BankReconciliation {
        +decimal book_balance
        +decimal statement_balance
        +string status
        +sign()
    }
    class GLEntry {
        +uuid project
        +uuid bank_account_id
        +uuid counterparty_company_id
        +decimal debit
        +decimal credit
    }
    class Voucher {
        +uuid company_id
        +uuid inter_company_ref_id
        +uuid journal_template_id
        +string status
    }
    class JournalTemplate {
        +string code
        +string name
        +uuid company_id
        +string status
    }
    class JournalTemplateLine {
        +uuid account_id
        +uuid project_id
        +string side
        +decimal default_amount
        +decimal ratio
        +uuid counterparty_company_id
        +uuid counterparty_account_id
        +uuid counterparty_project_id
    }

    OrgUnit "0..1" -- "*" OrgUnit : induk, termasuk sub-project
    OrgUnit "1" *-- "*" OrgUnitClosure : leluhur dan turunan
    OrgUnit "1" -- "*" PtProjectAssignment : project
    Company "1" *-- "*" PtProjectAssignment : PT
    Company "1" *-- "*" BankAccount : memiliki
    BankAccount "1" *-- "*" BankStatement : rekening koran
    BankStatement "1" *-- "*" BankStatementLine : berisi
    BankStatementLine "1" *-- "*" BankReconMatch : dicocokkan
    BankReconMatch "*" --> "1" GLEntry : baris jurnal bank
    BankAccount "1" *-- "*" BankReconciliation : per periode
    GLEntry "*" --> "1" OrgUnit : project wajib
    Company "1" *-- "*" Voucher : buku PT
    Voucher "1" *-- "*" GLEntry : diposting
    Voucher "0..1" -- "0..1" Voucher : pasangan antar-PT
    JournalTemplate "1" *-- "*" JournalTemplateLine : baris
    Voucher "*" --> "0..1" JournalTemplate : dibuat dari
```

Catatan: `unit_type` bernilai ORG, BU, atau PROJECT (D-ORG-16). Induk yang diizinkan: BU di bawah ORG; PROJECT di bawah BU atau PROJECT lain (sub-project); kombinasi lain ditolak karena node struktur tidak berada di bawah induk yang valid (ACC-VAL-040). Pengelompokan project di dalam BU cukup dicatat di nama project, mis. "Sub BU 2.1 - Project C1". Hierarki disimpan lewat `parent_id`, dan `OrgUnitClosure` mempercepat query "semua turunan", termasuk sub-project. Saldo rekening per project = jumlah `GLEntry` akun bank per project. `inter_company_ref_id` menautkan jurnal di PT asal dengan jurnal pasangannya di PT lawan. Parameter grup (CFG-P01–P07) mengatur pemisahan tugas rekonsiliasi, batas peringatan saldo project, penanda antar-PT (`counterparty_company_id`), dan tarif PPN.

---

## Pemetaan ke dokumen detail

| Diagram ringkas | Diagram detail (`Diagram-Sistem-Lengkap_DOC-07.md`) | Desain fungsional (FSD) | Prosedur (SOP) |
|---|---|---|---|
| 1.1 | UCD-01, UCD-03 | FD-01–FD-07, FD-13, FD-19, FD-20, FD-22–FD-24 | SOP-01–SOP-04, SOP-09, SOP-18, SOP-19, SOP-23, SOP-25 |
| 1.2 | UCD-02, UCD-03 | FD-08–FD-11, FD-14–FD-18, FD-21, FD-26–FD-28, FD-33 | SOP-05–SOP-15, SOP-21, SOP-34 |
| 2.1 | SWL-03 | FD-02–FD-07, FD-13 | SOP-01–SOP-04, SOP-09 |
| 2.2 | SWL-02 | FD-08–FD-10, FD-33 (R-33.7) | SOP-05–SOP-07, SOP-34 |
| 2.3 | SWL-06 | FD-11 | SOP-08 |
| 2.4 | SWL-05, SWL-10 | FD-17, FD-18, FD-41 | SOP-14, SOP-15 |
| 2.5 | SWL-08, SWL-01 | FD-14 | SOP-10, SOP-11, SOP-17 |
| 2.6 | SWL-13, SWL-15, SD-08 | FD-25–FD-27 | SOP-21, SOP-22 |
| 2.7 | SWL-14 | FD-22, FD-23 | SOP-23 |
| 2.8 | SWL-16, SWL-17 | FD-30, FD-32 | SOP-26 |
| 3.1 | SD-02 | FD-08–FD-10, FD-33 | SOP-05–SOP-07, SOP-34 |
| 3.2 | SD-03 | FD-17, FD-41 | SOP-14 |
| 3.3 | SD-04 | FD-14 | SOP-10 |
| 3.4 | SD-05 | FD-06 | SOP-03 |
| 4.1–4.3 | — | — | `Model-Data-Accounting_DOC-06.md` bab 5 |
| 4.4 | — | FD-22, FD-25–FD-27, FD-30, FD-32 | `Model-Data-Accounting_DOC-06.md` SA-10 (termasuk §5.10.1 Template jurnal), SA-11 |

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 30 November 2026 | Versi awal: 14 diagram UML dalam empat jenis dengan penomoran mengikuti bab. |
| 0.2 | 30 November 2026 | Pengantar dan lampiran tidak lagi bernomor, sehingga bab diagram dimulai dari 1 (Use Case = 1.1). |
| 0.3 | 1 Desember 2026 | Struktur organisasi berjenjang dan rekonsiliasi bank: use case baru di 1.1 (Admin Grup) dan 1.2 (Treasury Grup, Pimpinan BU/Sub BU/Project), Activity 2.6 Rekonsiliasi bank rekening bersama, Activity 2.7 Inisiasi PT untuk project baru, Class 4.4 Struktur organisasi dan bank. Pemetaan ke dokumen detail diperbarui. Total 17 diagram. |
| 0.4 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP (D-ORG-12–15): istilah **BDO → Sub BU**; Activity 2.7 memperbolehkan project di bawah BU, Sub BU, atau project induk; Activity 2.8 Jurnal antar-PT berpasangan baru; Class 4.4 ditambah `is_sub_project`, relasi induk OrgUnit, Voucher dengan `inter_company_ref_id`, JournalTemplate dan JournalTemplateLine. Total 18 diagram. |
| 0.5 | 5 Desember 2026 | Penghapusan tingkat Sub BU (D-ORG-16): struktur menjadi Organisasi › BU › Project › sub-project; pengelompokan setara Sub BU dicatat di nama project (mis. "Sub BU 2.1 - Project C1"). Use case 1.1 dan 1.2 (aktor Pimpinan BU / Project), Activity 2.7 (project di bawah BU atau project induk), dan catatan Class 4.4 (`unit_type` = ORG, BU, PROJECT) disesuaikan. Jumlah diagram tetap 18. |
| 0.5.1 | 9 Desember 2026 | Diperiksa terhadap perubahan 8–9 Des 2026: alur tetap berlaku. Catatan Activity 2.2: Approval Inbox, SoD per user, pengecualian DBO ditahan (OQ-FIN-34). Class 4.1: `default_locale` (Tenant) dan `preferred_locale` (AppUser) sesuai ERD 0.7. |
| 0.5.2 | 11 Desember 2026 | Catatan SoD (Activity 2.2): pengecualian DBO ditetapkan 11 Des 2026, OQ-FIN-34 ditutup. Diagram tidak berubah (DOC-14 §3.31). |
| 0.6 | 17 Desember 2026 | Pemeriksaan sebelum rilis ke tim developer. Header: baris Cakupan (modul Accounting; alur procurement, operasional, dan approval dokumen di DOC-18 §5.3/§5.3A/§5.4 dan DOC-24 §10; keputusan 12–16 Des 2026 baru sebagian digambar). Use Case 1.1: parameter grup CFG-P01–P07 (termasuk tarif PPN), selaras dengan catatan Class 4.4 dan DOC-10. Use Case 1.2: aktor Finance Officer, use case "Buat dan ajukan Payment Entry" dan "Verifikasi pengeluaran sebelum dibayar". Activity 2.2 dan Sequence 3.1: pembuat jurnal (Accountant atau Finance Officer) dan langkah verifikasi Accountant untuk Payment Entry pengeluaran (FSD R-33.7, mekanisme Perlu konfirmasi). Activity 2.3: tanggal pembalik hanya usulan, boleh diganti, tanggal di periode tertutup ditolak (selaras SWL-06). Sequence 3.2: cabang "perlu approval" (selaras Activity 2.4, FDD-02). Activity 2.4 dan Sequence 3.2: catatan integrasi in-process sinkron untuk modul operasional (FD-41); status Diterima, Gagal Validasi, dan coba ulang hanya untuk sumber eksternal. Activity 2.8: jalur pasangan antar-PT dari Voucher Pengeluaran multi-PT (usulan, BR-OPS-031; dokumen pemosting Perlu konfirmasi). Pemetaan ke dokumen detail diperbarui. Jumlah diagram tetap 18. |
| 0.6.1 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). Class 4.1: atribut `Tenant` (`db_name`, `schema_version`) dan catatan letak data. |
| 0.6.2 | 30 Desember 2026 | Sequence 3.3: posting ke periode tertutup ditolak, kecuali jurnal penutup tahun (DOC-25 K78; DOC-14 §3.134). |
