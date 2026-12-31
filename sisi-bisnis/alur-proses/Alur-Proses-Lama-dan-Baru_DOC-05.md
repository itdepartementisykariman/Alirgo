# Process Flow — As-Is dan To-Be

| Atribut | Nilai |
|---|---|
| Status | Draft; As-Is Finance tersedia sebagian dari discovery 8 Des 2026 (§2.6, belum divalidasi); As-Is unit GFC (operasional) tersedia sebagian |
| Versi | 0.7.15 |
| Tanggal | 31 Desember 2026 |
| Sumber | `Kebutuhan-Sistem-Accounting_DOC-02.md`, kebutuhan pengguna, `Struktur-Organisasi_DOC-13.md`, `Penyelarasan-Mockup_DOC-16.md`, `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), `Katalog-Master-Data_DOC-19.md` (DOC-19), `Model-Data-Operasional_DOC-20.md` (DOC-20) |

## 1. Tujuan

Dokumen ini membedakan proses operasional yang diketahui dari proses target yang diusulkan untuk modul Accounting ERP multi-tenant. Diagram To-Be adalah usulan desain bisnis; bukan klaim bahwa sistem atau integrasi tersebut sudah tersedia.

## 2. As-Is — kondisi yang diketahui

### 2.1 Fakta yang diberikan

- Solusi sedang dirancang sebagai modul Accounting pada platform ERP yang besar.
- Bisnis memiliki kebutuhan multi-tenancy.
- Diperlukan accounting workflow standar.
- Dibutuhkan Accounting Dimensions yang dapat berbeda-beda dan Cost Center.
- ERPNext disebut sebagai referensi praktik/pola yang relevan.
- Organisasi berjenjang: Organisasi › Bisnis Unit › Project › sub-project, dengan PT ditugaskan ke project. Laporan tingkat bawah dilihat tingkat atas, tidak sebaliknya (keputusan 1 Desember 2026, disederhanakan oleh D-ORG-16 pada 5 Desember 2026).
- PT adalah badan hukum dengan rekening bank dan pelaporan pajak sendiri. BU dan Project adalah unit manajemen (D-ORG-01).
- PT diinisiasi saat project baru berjalan. Satu PT dapat ikut beberapa project, termasuk lintas BU (D-ORG-05).
- Rekening bank boleh dipakai beberapa project. Rekonsiliasi dilakukan di tingkat Organisasi (D-ORG-02, D-ORG-03).
- Struktur riil ISYKARIMAN GROUP (mockup kedua, 3 Desember 2026): project boleh membawahi sub-project (D-ORG-12). Per 5 Desember 2026 tingkat Sub BU dihapus; project berada langsung di bawah BU dan pengelompokan setara Sub BU ditulis di nama project, mis. `Sub BU 2.1 - Project C1` (D-ORG-16).
- Satu COA tunggal grup dipakai semua PT; setiap rekening bank punya akun GL `1112.nn` sendiri (D-ORG-13).
- Platform adalah monolith custom yang perilakunya mengikuti pola ERPNext/Odoo, bukan Frappe (D-ORG-10). Alur AR/AP mengikuti pola tersebut (D-ORG-14).
- Transaksi yang melibatkan PT lain dicatat sebagai pasangan jurnal antar-PT yang dibuat otomatis (D-ORG-15). Voucher pasangan diposting otomatis tanpa approval terpisah di PT lawan dan dibatalkan berpasangan (D-ORG-18, 7 Desember 2026).
- PT tetap = Company dengan buku sendiri, dan juga tampil sebagai dimensi laporan/filter yang terisi otomatis dari header voucher; COA tunggal dapat difilter per PT, project, BU, dan kombinasinya (D-ORG-17).
- Unit Granada Fitness Center (GFC) sudah menjalankan modul inventory sendiri untuk pengadaan, belanja langsung, dan pemakaian barang (dokumen tim sistem GFC, DOC-18 §4.1). Modul Sales, Purchase, Warehouse/Stock, dan Inventory dirancang di DOC-18/DOC-19/DOC-20 dengan keputusan D-OPS-01–D-OPS-10 (ditetapkan 7 Desember 2026).

### 2.2 Belum diketahui / tidak boleh diasumsikan

- Sistem Accounting saat ini (manual, spreadsheet, ERP, atau kombinasi).
- Jumlah tenant, struktur holding, jumlah Company per tenant, dan batas legal.
- Alur transaksi saat ini dari Sales, Procurement, Inventory, Payroll, Banking, atau Fixed Assets.
- Siapa yang membuat, memeriksa, menyetujui, memposting, dan menutup periode saat ini.
- COA, kalender fiskal, mata uang, dimensi, Cost Center, dan aturan wajib saat ini.
- Kontrol akses, rekonsiliasi, audit evidence, SLA, volume, dan masalah operasional saat ini.

**Kesimpulan As-Is:** proses aktual Accounting belum dapat digambarkan secara faktual dari informasi yang tersedia; pengecualiannya alur operasional unit GFC yang terdokumentasi (§6C.1) dan alur Finance dari discovery 8 Desember 2026 (§2.6). Sebagian butir di atas kini terjawab sebagian oleh §2.6: sistem saat ini (Excel, WhatsApp, dokumen fisik), pelaku Cash Out, dan rekonsiliasi penerimaan. Menggambarkan proses manual/otomatis tertentu sebagai kondisi berjalan akan menjadi asumsi yang tidak terverifikasi.

### 2.3 Diagram As-Is (status discovery)

```mermaid
flowchart LR
    A[Transaksi bisnis terjadi] --> B{Sumber dan proses saat ini diketahui?}
    B -- Tidak --> C[As-Is belum terdokumentasi]
    C --> D[Discovery dengan Finance dan pemilik modul]
    D --> E[Petakan sistem, peran, dokumen, kontrol, dan pengecualian]
    B -- Ya --> F[Dokumentasikan alur aktual dan bukti]
    E --> G[Validasi baseline As-Is]
    F --> G
```

### 2.4 Template discovery As-Is

| Area | Informasi yang perlu dikumpulkan | Bukti yang diminta |
|---|---|---|
| Struktur organisasi | Tenant, holding, legal entity/Company, cabang | Organization chart dan daftar entitas |
| Sumber transaksi | Modul/sistem pembuat dokumen, event pemicu, volume | Diagram integrasi, contoh dokumen, log/batch |
| Jurnal dan posting | Cara pemetaan akun, pembuat, checker, approver, waktu posting | SOP, workflow configuration, voucher contoh |
| COA dan dimensi | COA, hierarki Cost Center, dimensi dan mandatory rule | Master export dan contoh laporan |
| Kalender dan closing | Fiscal year, period status, checklist, reopen | SOP closing dan kalender periode |
| Koreksi | Cara membatalkan/memperbaiki transaksi posted | Contoh reversal/koreksi dan otorisasi |
| Laporan dan rekonsiliasi | Laporan utama, sumber angka, tie-out, penerima | File laporan dan sign-off |
| Akses dan audit | Role, Company scope, audit log, akses dukungan | Matriks role dan sampel audit |
| Exception handling | Retry, duplikasi, transaksi gagal, suspense | Log error dan prosedur operasional |
| Kinerja dan volume | Peak load, waktu proses, ukuran ledger | Metric, SLA, volume historis |

### 2.5 Output discovery yang harus disetujui

- Diagram proses aktual per jenis transaksi.
- RACI/peran saat ini dan titik kontrol.
- Daftar sistem dan data owner.
- Daftar masalah/pain points dengan dampak dan frekuensi.
- Gap As-Is ke kebutuhan To-Be, termasuk kebutuhan migrasi dan change management.
- Keputusan mana yang merupakan perubahan kebijakan bisnis, bukan hanya otomasi proses.

### 2.6 As-Is Finance dari discovery 8 Desember 2026 (belum divalidasi)

Sumber: [DOC-23](../hasil-meeting/Review-Proses-Finance_DOC-23.md) §3 (diskusi dengan Bu Meta, Finance). Status: **fakta notulen, perlu validasi** sebelum menjadi baseline As-Is. Versi bergambar: `Review-Proses-Finance-8-Des-2026.html`.

| Proses | As-Is | Alat saat ini | Perbedaan dengan To-Be baseline |
|---|---|---|---|
| Cash In | Sales/Legal siapkan PPJB → Finance periksa ketentuan finansial → pelanggan bayar → Finance cek bukti transfer + mutasi, identifikasi pengirim bersama Sales Admin → buku piutang + kuitansi → Accounting catat | Excel, bukti transfer | Booking fee dan DP = titipan sampai PPJB ditandatangani; status PPJB belum ada di baseline (FIN-G-05) |
| Cash Out | Cabang/Purchasing/departemen ajukan sebelum 10.00 → Finance rangkum ±10.30 → approval Pak Bun ±30 menit → **Finance bayar** 11.00–12.00 → Accounting catat dari dokumen/buku bank | Dokumen fisik, Excel | Baseline: Payment Entry hanya `ACCOUNTANT` dan PI diverifikasi Accounting sebelum bayar (FIN-G-01, FIN-G-02) |
| Cash flow | Forecast bulanan Finance (proyeksi departemen + penjualan); laporan arus kas aktual Accounting | Excel | Laporan arus kas aktual masuk go-live (DOC-25 K13, K79; FR-067); forecast menyusul (FIN-G-08) |
| Cost control | RAB → progres mingguan Operational → input Finance → budget vs actual | Excel | RAB per kategori pekerjaan masuk lingkup (DOC-25 K47, K72); progres mingguan belum (FIN-G-10) |
| Perubahan lahan/unit | Surveyor → Operational → Marcom/Admin Sales → Finance → Accounting | WhatsApp | Belum ada di baseline (FIN-G-11) |
| Penerimaan Gym | Admin Gym input di sistem Gym → Finance HO rekonsiliasi dengan mutasi PT Gym → Accounting HO catat | Sistem Gym, Excel | Baseline: ringkasan harian POS ke Sales Invoice (OQ-OPS-20) (FIN-G-17) |

```mermaid
flowchart LR
    R["Cabang / Purchasing / Departemen<br/>ajukan pembayaran sebelum 10.00"] --> F1["Finance HO<br/>periksa dan rangkum ±10.30"]
    F1 --> AP{"Approver<br/>±30 menit"}
    AP -- Tolak --> R
    AP -- Setuju --> F2["Finance HO<br/>bayar 11.00–12.00"]
    F2 --> AC["Accounting<br/>catat dari dokumen / buku bank"]
```

## 3. To-Be — prinsip target

1. Setiap request beroperasi dalam konteks Tenant dan Company yang telah divalidasi server-side.
2. Konfigurasi Company, COA, periode, Cost Center, dan Accounting Dimensions tersedia sebelum transaksi diproses.
3. Jurnal manual maupun dari modul operasional ERP mengikuti validasi dan workflow yang sama.
4. Posting GL atomik/idempotent, immutable, dan memiliki sumber yang dapat ditelusuri.
5. Periode, laporan, approval, koreksi, ekspor, dan integrasi menerapkan scope/authorization yang sama.
6. Error dan pengecualian terlihat, dapat direkonsiliasi, dan tidak menghasilkan success-shaped state.

## 4. To-Be — setup accounting

```mermaid
flowchart TD
    A[Platform membuat Tenant] --> B[Admin menetapkan pengguna dan role]
    B --> S[Initial setup tenant: presisi, metode pembulatan, toleransi]
    S --> C[Finance membuat Company]
    C --> D[Set mata uang dasar dan fiscal calendar]
    D --> E[Siapkan COA, akun posting, dan akun round-off]
    E --> F[Siapkan Cost Center dan hierarki]
    F --> G[Definisikan Accounting Dimensions ke master rujukan, sistem membuat kolom dimensi otomatis]
    G --> NS[Siapkan series nomor voucher per tipe voucher]
    NS --> H
    H[Atur required rules, dimension filter, dan workflow]
    H --> I{Konfigurasi tervalidasi?}
    I -- Tidak --> J[Tampilkan kesalahan, perbaiki konfigurasi]
    J --> E
    I -- Ya --> K[Impor saldo awal bila disetujui]
    K --> L[Preview, validasi, rekonsiliasi, dan approval]
    L --> M{Saldo awal seimbang dan disetujui?}
    M -- Tidak --> N[Tahan batch dan koreksi data]
    N --> K
    M -- Ya --> O[Posting saldo awal dan aktifkan pembukuan]
```

## 5. To-Be — transaksi ke General Ledger

```mermaid
flowchart TD
    A[Transaksi manual atau source document] --> B[Identifikasi Tenant, Company, source, dan idempotency key]
    B --> C{Tenant/Company/source authorized?}
    C -- Tidak --> X[Reject/Quarantine, catat alasan dan correlation ID]
    C -- Ya --> D[Buat atau temukan draft voucher]
    D --> E[Validasi tanggal, periode, akun, currency, balance]
    E --> F[Validasi Cost Center, dimensions, kombinasi, dan akses]
    F --> G{Semua valid?}
    G -- Tidak --> Y[Validation failed, tampilkan error per baris]
    G -- Ya --> H[Submit ke workflow approval]
    H --> I{Approval diperlukan?}
    I -- Ya --> J[Approver review]
    J --> K{Disetujui?}
    K -- Tidak --> Z[Rejected, alasan tercatat, kembali untuk revisi bila diizinkan]
    K -- Ya --> L[Posting request]
    I -- Tidak --> L
    L --> M{Periode masih terbuka dan poster berwenang?}
    M -- Tidak --> W[Posting ditolak, status dan alasan tercatat]
    M -- Ya --> N[Bulatkan nominal, beri nomor voucher dari series, commit status dan GL entries secara atomik/idempotent]
    N --> O{Commit berhasil?}
    O -- Tidak --> P[Error teknis, tidak ada GL parsial, retry aman]
    O -- Ya --> Q[Update report/saldo dan audit trail]
    Q --> R[Kirim status, voucher ID, GL reference ke modul operasional ERP]
    R --> S[Rekonsiliasi source ke hasil accounting]
```

### 5.1 Alur koreksi posted

```mermaid
flowchart LR
    A[Voucher Posted] --> B[Pengguna meminta koreksi]
    B --> C[Validasi izin, alasan, dan periode koreksi]
    C --> D{Sah dan disetujui?}
    D -- Tidak --> E[Tolak, simpan alasan]
    D -- Ya --> F[Buat reversal/koreksi tertaut ke voucher asal]
    F --> G[Approval sesuai kebijakan]
    G --> H[Posting reversal/koreksi secara atomik]
    H --> I[GL dan laporan menampilkan dampak serta relasi asal]
```

## 6. To-Be — tutup periode

```mermaid
flowchart TD
    A[Controller memulai pre-close] --> B[Periksa transaksi draft/pending/failure]
    B --> C[Periksa rekonsiliasi dan checklist yang disetujui]
    C --> D{Pengecualian diselesaikan atau di-accept?}
    D -- Tidak --> E[Tahan closing, assign tindak lanjut]
    E --> B
    D -- Ya --> F[Approver/period closer mengotorisasi close]
    F --> G{Role dan checklist valid?}
    G -- Tidak --> H[Tolak dan catat alasan]
    G -- Ya --> I[Tutup periode, blokir posting baru]
    I --> J[Audit event dan laporan penutupan]
    J --> K{Perlu reopen?}
    K -- Tidak --> L[Periode tetap tertutup]
    K -- Ya --> M[Role khusus memasukkan alasan dan meminta reopen]
    M --> N[Otorisasi reopen, audit, periode dibuka sesuai policy]
```

## 6A. To-Be — pelaporan berjenjang dan rekonsiliasi bank tingkat Organisasi

Setiap baris jurnal PT wajib bertanda project, sehingga angka PT dapat dijumlahkan ke atas sampai Organisasi. Rekening koran dicocokkan ke baris jurnal bank, dan rekonsiliasinya ditandatangani di tingkat Organisasi. Rincian: `Struktur-Organisasi_DOC-13.md`, swimlane SWL-13–SWL-15 dan sequence SD-08–SD-09 di `Diagram-Sistem-Lengkap_DOC-07.md`.

```mermaid
flowchart TD
    A["PT mencatat transaksi bertanda project<br/>dan rekening bank"] --> B{"Project ditugaskan ke PT<br/>dan terdaftar di rekening?"}
    B -- Tidak --> X["Tolak: project tidak ditugaskan atau tidak terdaftar<br/>(ACC-VAL-033, ACC-VAL-035)"]
    B -- Ya --> C{"Voucher seimbang per project?"}
    C -- Tidak --> Y["Tolak: tidak seimbang per project (ACC-VAL-034)"]
    C -- Ya --> D["Posting ke GL PT"]
    D --> E["Saldo rekening per project diperbarui<br/>peringatan bila mendekati negatif"]
    D --> F["Laporan porsi PT–Project"]
    F --> G["Agregasi ke Project, BU, Organisasi<br/>sesuai scope baca pengguna"]
    H["Treasury Grup mengimpor rekening koran"] --> I["Cocokkan baris rekening koran ke baris jurnal bank"]
    E --> I
    I --> J{"Ada mutasi tanpa jurnal?"}
    J -- Ya --> K["Jurnal dari rekening koran dengan project<br/>diposting sesuai parameter CFG-P01"]
    K --> I
    J -- Tidak --> L["Tanda tangan rekonsiliasi tingkat Organisasi"]
    L --> M["Checklist tutup buku CL-07 terpenuhi"]
```

Catatan v0.4: agregasi ke atas mengikuti hierarki Organisasi › BU › Project › sub-project (DR-026, D-ORG-16). Laporan sebuah project mencakup sub-project-nya. Tidak ada subtotal per kelompok project dan atribut `project_group` tidak dibuat (OQ-IKG-10, ditetapkan 7 Desember 2026). Pengguna dengan beberapa scope project melihat setiap project tersebut tanpa akses ke node induknya.

## 6B. To-Be — alur AR dan AP dengan pewarisan PT dan project

Alur mengikuti pola ERPNext/Odoo (D-ORG-14, FR-059, FD-33). PT (Company) dan project ditetapkan di **header dokumen** dan diwariskan ke setiap baris GL yang dibentuk dokumen tersebut. Pratinjau jurnal dan hasil posting harus identik (koreksi K-06). Layar: SCR-37 Sales Invoice, SCR-38 Purchase Invoice, SCR-39 Payment Entry.

> **Kepemilikan dokumen — Ditetapkan (7 Des 2026, penerapan usulan; D-OPS-07, menutup OQ-IKG-06 dan QD-019).** Sales Invoice, Purchase Invoice, dan Payment Entry dimiliki modul Accounting (pola ERPNext). Quotation, Sales Order, dan Delivery Note dimiliki Sales/Stock; Material Request, Purchase Order, dan Purchase Receipt dimiliki Purchase/Stock; dokumen bernilai dari modul tersebut masuk lewat kontrak FD-17. Alur lengkap dengan Delivery Note dan Purchase Receipt ada di §6C.

### 6B.1 AR: Sales Order → Sales Invoice → Payment Entry → rekonsiliasi bank

> **Saat go-live (26 Des 2026, DOC-25 K35):** Sales umum ditunda, jadi alur dari Sales Order ini belum dijalankan. Faktur, penerimaan, dan rekonsiliasinya (langkah Sales Invoice ke bawah) tetap berlaku di Accounting. Penjualan unit properti memakai alur di [Property Modul 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md).

```mermaid
flowchart TD
    A["Sales Order<br/>header: PT dan project"] --> B["Sales Invoice<br/>mewarisi PT dan project dari Sales Order"]
    B --> C{"Project ditugaskan ke PT<br/>dan periode terbuka?"}
    C -- Tidak --> X["Tolak: project tidak ditugaskan ke PT (ACC-VAL-033)<br/>atau periode tertutup"]
    C -- Ya --> D["Posting Sales Invoice<br/>Dr 1120 Piutang usaha<br/>Cr 4110 atau 4120 Pendapatan<br/>Cr 2130 PPN keluaran"]
    D --> E["Payment Entry<br/>mewarisi PT dan project dari invoice"]
    E --> F{"Rekening penerima milik PT yang sama<br/>dan terdaftar untuk project?"}
    F -- Tidak --> Y["Tolak: rekening milik PT lain (ACC-VAL-039)<br/>atau project tidak terdaftar (ACC-VAL-035)"]
    F -- Ya --> G["Posting Payment Entry<br/>Dr 1112.nn Bank<br/>Cr 1120 Piutang usaha<br/>status: dalam perjalanan"]
    G --> H["Treasury Grup mengimpor rekening koran<br/>dan menjalankan pencocokan"]
    H --> I["Mutasi bank tercocokkan<br/>rekonsiliasi tingkat Organisasi"]
```

### 6B.2 AP: Purchase Order → Purchase Receipt → Purchase Invoice → Payment Entry

```mermaid
flowchart TD
    A["Purchase Order<br/>header: PT dan project"] --> B["Purchase Receipt<br/>mewarisi PT dan project"]
    B --> C["Purchase Invoice<br/>mewarisi PT dan project"]
    C --> D{"Project ditugaskan ke PT<br/>dan periode terbuka?"}
    D -- Tidak --> X["Tolak: project tidak ditugaskan ke PT (ACC-VAL-033)<br/>atau periode tertutup"]
    D -- Ya --> E["Posting Purchase Invoice<br/>Dr 5110 atau 5210 Beban, atau 1210 Aset tetap<br/>Dr 1140 PPN masukan<br/>Cr 2110 Utang usaha"]
    E --> F["Payment Entry<br/>mewarisi PT dan project dari invoice"]
    F --> G{"Rekening pembayar milik PT yang sama<br/>dan saldo project mencukupi?"}
    G -- "Rekening milik PT lain" --> Y["Tolak (ACC-VAL-039)"]
    G -- "Saldo project mendekati negatif" --> W["Peringatan (ACC-WARN-001)<br/>blokir bila CFG-P05 = Ya"]
    G -- Ya --> H["Posting Payment Entry<br/>Dr 2110 Utang usaha<br/>Cr 1112.nn Bank"]
    W --> H
    H --> I["Pencocokan rekening koran<br/>dan rekonsiliasi tingkat Organisasi"]
```

Aturan yang berlaku untuk kedua alur:

- Satu dokumen hanya untuk satu PT. Bila pembayaran dilakukan oleh PT lain atas nama PT pemilik dokumen, transaksinya dicatat sebagai jurnal antar-PT berpasangan (1130/2140, FR-056, SWL-16), bukan dengan memakai rekening PT lain.
- Tarif PPN diambil dari parameter grup CFG-P07 (default 11%, **Ditetapkan 7 Des 2026**; yaitu 12% × 11/12, disimpan menurut tanggal berlaku, OQ-IKG-05, DOC-25 K75). Perhitungan pajak lanjutan (PPh, e-Faktur) di luar cakupan baseline.
- Purchase Receipt memakai akun penampung **2150 Barang diterima belum ditagih**: barang stok D 1150 / K 2150, barang non-stok D beban / K 2150; Purchase Invoice atas PR mendebit 2150 (D-OPS-06, **Ditetapkan 7 Des 2026**). Penerimaan aset tetap memakai **2155 Aset diterima belum ditagih**: D 1210 / K 2155, bukan 2150 (**Ditetapkan 7 Des 2026**). Diagram 6B.2 di atas menyederhanakan jurnal Purchase Invoice tanpa PR; bila ada PR, debit PI adalah 2150 atau 2155 (§6C.3), dan biaya membangun unit yang dijual didebit ke 1462–1464, bukan 5110 (diputuskan tim proyek 31 Des 2026, DOC-25 K45, K98, terbuka untuk koreksi Accounting).
- Voucher dari Delivery Note, Purchase Receipt, Sales Invoice, Purchase Invoice, Stock Entry, dan Stock Reconciliation diposting otomatis tanpa approval voucher FD-09; Payment Entry tetap mengikuti aturan approval tipe voucher (BR-OPS-012, **Ditetapkan 7 Des 2026**).
- Payment Entry tidak otomatis berstatus terekonsiliasi. Rekonsiliasi hanya melalui pencocokan rekening koran oleh Treasury Grup (D-ORG-03, koreksi K-07).

## 6C. To-Be — modul operasional (Sales, Purchase, Warehouse/Stock, Inventory)

Ringkasan dari `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18) §5; rincian validasi di DOC-18 §9 dan master di DOC-19. Prinsip yang berlaku untuk semua alur:

- **Satu dokumen satu PT** (D-OPS-08). PT dan project diisi di header dan diwariskan ke baris, buku stok, dan GL (D-ORG-14).
- **Persediaan perpetual** (D-OPS-05): buku stok dan voucher GL dibentuk dalam satu transaksi DB (BR-OPS-011) lewat kontrak FD-17; voucher dokumen operasional diposting otomatis tanpa approval voucher, kecuali Payment Entry (BR-OPS-012).
- **Kunci saldo dan valuasi stok = item + gudang + project** (BR-OPS-004); rata-rata bergerak dihitung per kombinasi itu. Perpindahan antar-project, termasuk dalam gudang yang sama, memakai Stock Entry transfer project dengan akun 1190 agar seimbang per project.
- Kontrol pengadaan memakai ambang **CFG-PU02 (pembelian) Rp 500.000** dan kapitalisasi aset **CFG-ST04 (stok) Rp 500.000**, keduanya default yang dapat diubah klien (Configuration Workbook §2.R).
- Contoh: PT C1a di "Sub BU 2.1 - Project C1" dengan gudang `C1A-UTAMA`; PT A1 di "Project A1 (GYM)" dengan gudang `A1-UTAMA`.

### 6C.1 As-Is unit GFC (ringkas)

Rincian dan diagram As-Is ada di DOC-18 §4.1; perbandingan lengkap di DOC-18 §4.2. PT legal unit gym (GFC) ditulis dengan nama dummy **PT A1 (GYM)** di semua dokumen sampai data asli dimuat sesuai fasenya (arahan pengguna 31 Des 2026). Contoh project-nya "Project A1 (GYM)"; **Gym adalah BU tersendiri** (ditetapkan 12 Des 2026, OQ-FIN-02 ditutup); project Gym berikutnya berada di BU yang sama. Struktur contoh "BU 1 → Project A1 (GYM)" hanya data ilustrasi (A-OPS-02).

| Proses | As-Is GFC | To-Be grup |
|---|---|---|
| Permintaan dan persetujuan | Request Order/PR, disetujui DBO (penyetuju ≠ pengaju) | Purchase Request (Material Request) material atau SPK; disetujui PM, penyetuju ≠ pengaju (OPS-SOD-01; diubah 15 Des 2026, DOC-26) |
| Pesanan | PO wajib bila > Rp 500.000; Lunas/DP/Tempo, DP lewat voucher | Purchase Order per vendor; vendor baru minimal 3 pembanding; termin material CBD/COD/TOP tanpa DP; PO disetujui SPV (< Rp5 jt) atau SPV → Kepala Procurement (≥ Rp5 jt). Jasa/kontraktor lewat SPK (DOC-18 §5.3A) |
| Penerimaan | LPB bertahap dengan foto; jurnal D Persediaan/Aset/Beban, K GR/IR | Purchase Receipt bertahap, foto wajib; K 2150 (stok, non-stok) atau K 2155 (aset) |
| Faktur dan bayar | Voucher tagihan + foto, diverifikasi Accounting; Finance membayar bertahap | Purchase Invoice (tagihan vendor, Accounting) dengan pencocokan tiga arah; **Voucher Pengeluaran** (dokumen internal Finance: diketahui Kepala Procurement, diverifikasi Accounting, diotorisasi Finance); Payment Entry bertahap oleh Finance |
| Belanja langsung | < Rp 500.000, kas kecil/uang pribadi, disetujui Finance | Kategori non-PO: barang (di atas CFG-PU02: alasan wajib, DOC-25 K85), jenis biaya (reimburse, petty cash, recurring/kontrak) tanpa batas (CFG-PU13 estimasi; OQ-PRC-06 ditutup 16 Des 2026), foto nota; barang diketahui Kepala Procurement, jenis biaya disetujui SPV lalu DBO; penggantian lewat Voucher Pengeluaran; K 1111 kas kecil atau K 2160 utang penggantian karyawan |
| Pemakaian barang | Stok keluar rata-rata bergerak, D Beban / K Persediaan | Stock Entry Pemakaian, akun beban dari Item Default, project dari header |
| Penjualan | Tidak terdokumentasi | SO → DN → SI → PE, HPP saat DN (§6C.2) |

### 6C.2 Penjualan dengan Delivery Note

> **Setelah go-live (26 Des 2026, [DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** Seluruh alur di bagian ini dikerjakan setelah go-live. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

```mermaid
flowchart TD
    A["Sales Order<br/>PT C1a, Sub BU 2.1 - Project C1, gudang C1A-UTAMA"] --> B{"Project ditugaskan ke PT<br/>dan gudang milik PT?"}
    B -- Tidak --> X1["Ditolak: project atau gudang tidak sah (OPS-VAL-015, OPS-VAL-028)"]
    B -- Ya --> C{"Harga di bawah price list<br/>atau batas kredit terlampaui mode blokir?"}
    C -- Ya --> D{"Disetujui pemegang price.override<br/>atau credit_limit.override, bukan pembuat SO?"}
    D -- Tidak --> X2["Ditolak: harga atau kredit tanpa persetujuan (OPS-VAL-021, OPS-VAL-022)"]
    D -- Ya --> E["SO Submitted<br/>To Deliver and Bill"]
    C -- Tidak --> E
    E --> P{"Pelanggan membayar<br/>sebelum barang dikirim?"}
    P -- Ya --> Q["Payment Entry uang muka<br/>D 1112.nn, K 2123, K 2130 bila PT PKP"]
    Q --> F
    P -- Tidak --> F["Delivery Note dari SO<br/>boleh parsial"]
    F --> G{"Stok cukup per item, gudang, project?"}
    G -- Tidak --> X3["Ditolak: stok tidak cukup (OPS-VAL-017)"]
    G -- Ya --> H["Posting DN otomatis<br/>D 5120 HPP, K 1150 Persediaan"]
    H --> I{"Sales Invoice dari DN?"}
    I -- "Barang stok tanpa DN" --> X4["Ditolak: Delivery Note wajib (OPS-VAL-025),<br/>juga bila pelanggan sudah membayar"]
    I -- Ya --> J["Posting SI, milik Accounting<br/>D 1120, K 4130, K 2130"]
    J --> K["Alokasi uang muka bila ada<br/>sisanya Payment Entry, approval sesuai tipe voucher<br/>D 1112.nn, K 1120"]
    K --> L["Pencocokan rekening koran<br/>oleh Treasury Grup"]
```

### 6C.3 Pembelian material dan jasa (direvisi 15 Des 2026)

Alur rinci ada di DOC-18 §5.3 (material) dan §5.3A (SPK). Sumber keputusannya [Notulen-Procurement-15-Des-2026_DOC-26.md](../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md).

```mermaid
flowchart TD
    A["Purchase Request (MR)<br/>material atau SPK, disetujui PM"] --> B{"Jalur?"}
    B -- Material --> C["Sourcing bila vendor baru (minimal 3)<br/>PO per vendor, CBD/COD/TOP"]
    C --> D{"Nilai PO"}
    D -- "di bawah Rp5 jt" --> E["SPV Procurement"]
    D -- "≥ Rp5 jt" --> F["SPV → Kepala Procurement"]
    E --> G["Vendor kirim (Surat Jalan)<br/>Purchase Receipt = Material On-Site, foto ber-watermark<br/>D 1150 / 2155 / beban, K 2150"]
    F --> G
    G --> H["Purchase Invoice (tagihan vendor)<br/>tiga arah oleh Accounting: D 2150, D 1140, K 2110"]
    B -- "Jasa (SPK)" --> S1["Lampiran RAB, BOQ, DED<br/>verifikasi vendor offline, SPK dari template"]
    S1 --> S2{"Nilai SPK"}
    S2 -- "di bawah Rp50 jt" --> S3["Kepala Procurement + Bu Meta"]
    S2 -- "≥ Rp50 jt" --> S4["Kepala Procurement + Bu Meta + Pak Gun (Dirut)"]
    S3 --> S5["Tanda tangan basah, scan diunggah<br/>Opname Progres QC + PM, Addendum bila perlu"]
    S4 --> S5
    S5 --> H2["Tagihan termin kontraktor (PI jasa)<br/>unit yang dijual: D 1463; pekerjaan lain: D 5110<br/>D 1140 bila PPN dapat dikreditkan, K 2110"]
    H --> V["Voucher Pengeluaran<br/>diketahui Kepala Procurement, verifikasi Accounting, otorisasi Finance"]
    H2 --> V
    V --> P["Payment Entry bertahap oleh Finance<br/>D 2110, K 1112.nn"]
    S5 --> Z["BAST menutup SPK"]
```

### 6C.4 Belanja langsung (disesuaikan 15 Des 2026)

```mermaid
flowchart TD
    A["Staf membeli barang atau jasa kecil<br/>kas kecil atau uang pribadi"] --> B["Draft Belanja Langsung<br/>update stok, foto nota"]
    B --> C{"Total tidak melebihi CFG-PU02?"}
    C -- "Tidak, sudah dibayar" --> W["Peringatan, alasan wajib diisi<br/>(OPS-VAL-080)"]
    C -- "Tidak, transfer (vendor belum dibayar)" --> X1["Ditolak: wajib lewat Purchase Request dan PO (OPS-VAL-023)"]
    W --> D
    C -- Ya --> D{"Foto nota ada?"}
    D -- Tidak --> X2["Ditolak: foto nota wajib (OPS-VAL-036)"]
    D -- Ya --> E{"Diketahui Kepala Procurement<br/>yang bukan pembelanja?"}
    E -- Tidak --> X3["Ditolak atau dikembalikan (ACC-VAL-013)"]
    E -- Ya --> G{"Sumber dana?"}
    G -- "Kas kecil" --> H["Posting: D 1150 atau beban<br/>D 1140 bila PT sudah PKP dan ada faktur pajak<br/>K 1111 Kas kecil"]
    G -- "Uang pribadi" --> I["Posting: D 1150 atau beban<br/>K 2160 Utang penggantian karyawan"]
    H --> K["Stok bertambah di gudang dokumen"]
    I --> K
    H --> V["Voucher Pengeluaran penggantian atau isi ulang kas kecil<br/>verifikasi Accounting, otorisasi Finance"]
    I --> V
    V --> J["Payment Entry: D 2160 atau isi ulang 1111, K 1112.nn"]
```

### 6C.5 Mutasi dan opname stok

```mermaid
flowchart TD
    A["Dokumen stok<br/>header: PT, project, gudang"] --> B{"Jenis transaksi"}
    B -- "Pemakaian" --> C{"Stok cukup?"}
    C -- Tidak --> X1["Ditolak: stok tidak cukup (OPS-VAL-017)"]
    C -- Ya --> D["D beban dari Item Default<br/>K 1150"]
    B -- "Transfer gudang, project sama" --> E["Hanya buku stok<br/>jurnal bila akun persediaan berbeda"]
    B -- "Transfer project dalam PT" --> F["Project asal: D 1190, K 1150<br/>Project tujuan: D 1150, K 1190"]
    B -- "Transfer antar-PT" --> G{"Gudang dan project tujuan<br/>sah untuk PT tujuan?"}
    G -- Tidak --> X2["Ditolak: gudang atau project tujuan tidak sah (OPS-VAL-029)"]
    G -- Ya --> H["PT asal: D 1130, K 1150<br/>PT tujuan otomatis tanpa approval: D 1150, K 2140<br/>senilai harga pokok, bertaut"]
    B -- "Opname" --> I{"Ada selisih tanpa alasan?"}
    I -- Ya --> X3["Ditolak: alasan selisih wajib (OPS-VAL-032)"]
    I -- Tidak --> J{"Penyetuju bukan penghitung?"}
    J -- Tidak --> X4["Ditolak: penyetuju sama dengan penghitung (ACC-VAL-013)"]
    J -- Ya --> K["Lebih: D 1150, K 5230<br/>Kurang: D 5230, K 1150"]
    B -- "Saldo awal cut-over" --> L["Stock Reconciliation Opening<br/>D 1150, K 3900"]
    D --> M["Buku stok dan voucher GL<br/>dalam satu transaksi"]
    E --> M
    F --> M
    H --> M
    K --> M
    L --> M
```

Transfer antar-PT dibentuk dari pintasan Stock Entry yang menghasilkan pasangan Delivery Note ↔ Purchase Receipt di kedua PT (QD-OPS-04, D-OPS-09). Pasangan ini mengikuti D-ORG-18: diposting otomatis di PT tujuan tanpa persetujuan PT tujuan (OQ-OPS-18) dan dibatalkan berpasangan. Transaksi stok mundur tanggal lebih dari CFG-ST07 (7 hari) memerlukan `stock.backdate` dan memicu repost valuasi asinkron dengan jurnal penyesuaian baru (BR-OPS-021, BR-OPS-022).

## 7. Perbandingan As-Is dan To-Be

| Area | As-Is | To-Be | Status/GAP |
|---|---|---|---|
| Tenant/Company | Struktur belum diberikan | Tenant menjadi boundary keamanan; Company (PT) menjadi konteks pembukuan | Diputuskan: satu tenant untuk seluruh organisasi, PT = Company (D-ORG-01, D-ORG-09) |
| Struktur organisasi | Struktur berjenjang Organisasi › BU › Project › PT diberikan stakeholder | Hierarki manajemen Organisasi › BU › Project › sub-project, terpisah dari badan hukum; kelompok project hanya di nama project. Project sebagai dimensi wajib. Laporan berjenjang dengan scope baca per node | Diputuskan 1 Desember 2026, disederhanakan 5 Desember 2026 (D-ORG-16). Tanpa subtotal kelompok project (OQ-IKG-10, ditetapkan 7 Desember 2026). Data master struktur riil perlu dikumpulkan |
| Rekening bank dan rekonsiliasi | Rekonsiliasi dilakukan di luar sistem | Rekening per PT boleh dipakai beberapa project. Impor rekening koran, pencocokan, dan rekonsiliasi ditandatangani di tingkat Organisasi | Format rekening koran per bank (mulai CSV) |
| COA/master | Usulan COA tunggal grup dari mockup kedua | COA tunggal grup disalin ke setiap PT (D-ORG-13); satu akun `1112.nn` per rekening; akun posting tervalidasi | Daftar lengkap disepakati di workshop COA |
| Transaksi antar-PT | Di mockup kedua dicatat dalam satu voucher lintas PT | Satu voucher per PT; pasangan 1130/2140 dibuat otomatis dan saling bertaut (D-ORG-15, FR-056) | Ditetapkan 7 Desember 2026: pasangan diposting otomatis tanpa approval PT lawan, dibatalkan berpasangan (D-ORG-18) |
| AR/AP | Belum diberikan | Sales Order → Sales Invoice → Payment Entry dan Purchase Order → Purchase Receipt → Purchase Invoice → Payment Entry, PT dan project diwariskan dari header (D-ORG-14) | Ditetapkan 7 Desember 2026: SI/PI/PE milik Accounting (D-OPS-07); PPN parameter CFG-P07 default 11% (OQ-IKG-05); Purchase Receipt K 2150, aset K 2155 |
| Master data operasional | GFC: satu tabel barang (dijual/habis pakai/aset/pinjaman), tabel pemasok per unit | Master tingkat grup (Item, Customer, Supplier, Price List) dengan pengaturan akun per PT; gudang milik satu PT; impor CSV dengan mode uji (DOC-19, FR-MD) | D-OPS-01–03, D-OPS-10 ditetapkan; format NPWP/NITKU standar DJP (OQ-OPS-11 ditutup 16 Des 2026) |
| Penjualan | Tidak terdokumentasi | SO → DN (HPP D 5120 / K 1150) → SI → PE; harga di bawah price list dan batas kredit lewat persetujuan (§6C.2) | CFG-SL01–SL07 ditetapkan sesuai usulan; **dikerjakan setelah go-live (DOC-25 K35)** |
| Pembelian | GFC: Request Order → DBO → PO → LPB → voucher tagihan → bayar; GR/IR. Procurement properti (DOC-26): PR → sourcing → PO → SJ → on-site → voucher; jasa lewat SPK | Purchase Request (disetujui PM) → PO dua tingkat → Purchase Receipt (K 2150/2155) → PI tiga arah → Voucher Pengeluaran → PE; SPK dengan Opname Progres, Addendum, BAST (§6C.3) | Ditetapkan 15 Des 2026: PO SPV (< Rp5 jt) atau SPV → Kepala Procurement (≥ Rp5 jt); CFG-PU07 Rp50 jt kini untuk SPK (Dirut sebagai penyetuju tambahan); struktur voucher **Perlu konfirmasi** Finance |
| Belanja langsung | GFC: < Rp 500.000, kas kecil/uang pribadi, disetujui Finance | Belanja Langsung, foto nota; barang (di atas CFG-PU02: alasan wajib) diketahui Kepala Procurement, jenis biaya disetujui SPV lalu DBO; penggantian lewat Voucher Pengeluaran; K 1111 atau K 2160 (§6C.4) | Akun usulan (OQ-OPS-17, menunggu workshop COA); OQ-PRC-06 ditutup 16 Des 2026: barang di atas CFG-PU02 diperingatkan sejak 31 Des 2026 (DOC-25 K85), jenis biaya tanpa batas (CFG-PU13 estimasi) |
| Persediaan dan valuasi | GFC: rata-rata bergerak (`hpp_stok`), jurnal sistem unit | Perpetual, rata-rata bergerak per item + gudang + project, repost asinkron, rekonsiliasi nilai persediaan vs GL 1150 | Ditetapkan (D-OPS-04/05, BR-OPS-004) |
| Mutasi dan opname stok | GFC: pemakaian barang; opname tidak terdokumentasi | Stock Entry (penerimaan lain, pemakaian, transfer project 1190, transfer antar-PT 1130/2140); Stock Reconciliation opname (5230) dan saldo awal (K 3900) (§6C.5) | Frekuensi opname CFG-ST05 dan ambang CFG-ST08 **Perlu konfirmasi** |
| Cost Center/dimensi | Jenis dan aturan belum diberikan | Master/definisi terkontrol dan validasi configurable | Workshop Finance dan data owners |
| Jurnal/workflow | Peran dan langkah aktual belum diberikan | Draft → validasi → approval → posting | Cocokkan dengan SOP dan SoD |
| General Ledger | Sistem of record belum diketahui | GL posted immutable sebagai sumber laporan | Tentukan batas subledger |
| Tutup buku | Checklist dan kontrol belum diketahui | Pre-close, close berotorisasi, reopen tercatat | Definisikan checklist lokal |
| Laporan | Laporan dan tie-out belum diberikan | GL, Trial Balance, P&L, Balance Sheet, drill-down | Setujui mapping dan format |
| Integrasi | Sumber dan mekanisme belum diketahui | Kontrak idempotent, status/error, rekonsiliasi | API/event contract per modul |
| Multi-currency/jurisdiksi | Belum diketahui | Belum dapat ditentukan pada baseline | Keputusan blocking untuk desain final |

## 8. Swimlane tanggung jawab To-Be

| Tahap | Accountant | Approver/Controller | Treasury Grup | Accounting Service | Modul operasional ERP |
|---|---|---|---|---|---|
| Capture | Buat draft manual dengan project | — | Buat jurnal dari baris rekening koran (draft atau langsung posting sesuai CFG-P01) | Buat/temukan voucher dan correlation ID | Kirim transaksi sumber |
| Validate | Perbaiki error draft | — | — | Validasi scope, master, periode, balance per project, dimensi, rekening | Terima status validasi |
| Approve | Ajukan voucher | Review/approve/reject | — | Enforce routing dan SoD; catat keputusan | Menunggu status jika approval diperlukan |
| Post | Minta posting bila berwenang | Poster berwenang bila disyaratkan | Posting jurnal rekening koran bila CFG-P01 = `PREPARE_POST` | Validasi final; commit GL atomik/idempotent; peringatan saldo project | Terima voucher/GL reference |
| Review | Analisis ledger/laporan | Rekonsiliasi dan supervisi | Pantau saldo rekening per project | Sediakan laporan berjenjang dan drill-down terotorisasi | Rekonsiliasi source reference |
| Rekonsiliasi bank | — | — | Impor rekening koran, cocokkan, ajukan dan tandatangani rekonsiliasi (SOD-09 bila aktif) | Pencocokan otomatis, cek kelengkapan sebelum tanda tangan | — |
| Close | Selesaikan item | Jalankan checklist dan close/reopen | Pastikan rekonsiliasi semua rekening ditandatangani (CL-07) | Blokir posting dan catat audit | Tangani status transaksi sesuai kontrak |
| Master data operasional | — | — | — | Validasi master dan akun per PT (OPS-VAL-001–014) | Pengelola master (`ITEM_MANAGER`, `SALES/PURCHASE_MASTER_MANAGER`) memelihara master grup; `STOCK_MANAGER` gudang PT; `FIN_ADMIN` akun per PT |
| Penjualan | Buat dan submit Sales Invoice; Payment Entry penerimaan dibuat Finance (`FINANCE_OFFICER`) | Approver menyetujui PE sesuai aturan; DBO memutuskan pelampauan batas kredit dan diskon di atas batas (DOC-25 K32) | Cocokkan PE ke rekening koran | Posting DN dan SI otomatis tanpa approval voucher; validasi per project | `SALES_USER` membuat SO; `SALES_MANAGER` (Supervisor Lokasi) menyetujui harga sampai batas CFG-SL08; `STOCK_USER` submit DN |
| Pembelian | Input dan verifikasi Purchase Invoice (pemeriksa ≠ penginput); verifikasi pengeluaran (`payment_entry.verify`); Payment Entry dibuat Finance | Approver menyetujui PE | Cocokkan PE ke rekening koran | Posting PR dan PI otomatis; pencocokan tiga arah | Pemohon mengajukan Purchase Request; PM menyetujui; PO disetujui SPV → Kepala Procurement (≥ Rp5 jt); SPK disetujui Kepala Procurement + Bu Meta (+ Pak Gun ≥ Rp50 jt); QC/Admin Logistik mengunggah Material On-Site; Kepala Procurement mengetahui Voucher Pengeluaran |
| Belanja langsung | Verifikasi Voucher Pengeluaran penggantian karyawan (2160) | `APPROVER` mengotorisasi Voucher Pengeluaran; Kepala Procurement mengetahui belanja langsung (≠ pembelanja) | — | Posting otomatis setelah disetujui | Staf membuat belanja langsung dengan foto nota |
| Mutasi dan opname stok | — | Controller merekonsiliasi nilai persediaan vs GL 1150 sebelum tutup buku | — | Posting Stock Entry/Stock Reconciliation otomatis; pasangan antar-PT tanpa approval PT lawan; repost | `STOCK_USER` mencatat mutasi dan hitung; `STOCK_MANAGER` memverifikasi hitung opname (tanpa posting), transfer antar-PT, backdate; `ACCOUNTING_MANAGER` menyetujui dan memposting opname (16 Des 2026) |

## 9. Skenario exception To-Be

| Kondisi | Respons target |
|---|---|
| Tenant/Company tidak sah | Tolak; jangan membuat voucher/GL; simpan diagnostic yang aman |
| Debet/kredit tidak seimbang | Tahan sebelum posting; tampilkan selisih dan baris relevan |
| Akun/periode/dimensi tidak valid | Tahan sebelum posting; tampilkan referensi dan tindakan koreksi |
| Approver menolak | Simpan status dan alasan; izinkan revisi/resubmit hanya sesuai policy |
| Periode tertutup | Tolak posting; arahkan ke policy reopen/periode koreksi |
| Retry setelah timeout | Cari hasil dengan idempotency/source reference; jangan menggandakan GL |
| Posting bersamaan | Hanya satu commit efektif; respons lainnya mengembalikan status/conflict |
| Downstream/reporting gagal | Status posting tetap authoritative; retry projection/report tanpa menggandakan ledger |
| Data historis/master dinonaktifkan | Pertahankan label/ref historis; cegah pemakaian baru sesuai policy |
| Voucher memuat akun atau rekening milik PT lain | Tolak (ACC-VAL-039); arahkan ke jurnal antar-PT berpasangan |
| Voucher pasangan antar-PT gagal dibuat (periode PT lawan tertutup, project tidak ditugaskan) | Tolak seluruhnya; voucher PT asal tidak diposting sendirian (DR-027) |
| Pembatalan salah satu voucher antar-PT | Kedua voucher dibalik dalam satu transaksi (DR-027) |
| Project ditempatkan di induk yang tidak sah (mis. PROJECT di bawah ORG) | Tolak (ACC-VAL-040) |
| Dokumen operasional ditolak di sisi GL (periode tertutup, akun tidak valid) | Dokumen tetap Draft, tidak ada buku stok tersimpan; kode ACC-VAL asal ditampilkan (OPS-VAL-037) |
| Pengeluaran stok membuat saldo negatif pada tanggal mana pun | Tolak (OPS-VAL-017, CFG-ST02 = Tidak) |
| Repost valuasi mengenai periode tertutup | Hentikan repost dan laporkan ke Controller; GL lama tidak diubah (BR-OPS-022) |

## 10. Validasi proses dan exit criteria

Proses To-Be siap menjadi baseline desain ketika:

- pemilik proses Finance menyetujui langkah, aktor, kontrol, status, dan exception;
- As-Is telah didokumentasikan atau disahkan sebagai belum ada/di luar scope;
- batas Tenant–Company, role, dan ownership data disepakati;
- workflow approval, period close, koreksi, dan saldo awal diputuskan;
- modul operasional ERP mengonfirmasi payload, status, idempotency, retry, dan rekonsiliasi;
- proses multi-currency, tax, statutory, dan consolidation diberi keputusan in-scope/out-of-scope.

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | Versi awal: status discovery As-Is, alur To-Be setup, transaksi ke GL, koreksi, tutup periode, perbandingan, tanggung jawab, exception. Penyesuaian 30 November 2026: istilah "modul operasional ERP" diseragamkan. |
| 0.2 | 1 Desember 2026 | Struktur organisasi berjenjang dan rekonsiliasi bank: fakta baru di §2.1, alur To-Be §6A pelaporan berjenjang dan rekonsiliasi tingkat Organisasi, baris baru di perbandingan §7, kolom Treasury Grup dan tahap rekonsiliasi bank di tabel tanggung jawab §8. |
| 0.3 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP (D-ORG-12–15): istilah **BDO → Sub BU**; fakta baru di §2.1 (hierarki fleksibel dan sub-project, COA tunggal grup, platform custom berpola ERPNext/Odoo, jurnal antar-PT berpasangan); catatan agregasi sub-project di §6A; §6B alur To-Be AR dan AP dengan pewarisan PT dan project (FR-059, FD-33) beserta catatan kepemilikan dokumen OQ-IKG-06 dan tarif PPN OQ-IKG-05; baris COA, antar-PT, dan AR/AP di §7; exception antar-PT dan aturan induk di §9. |
| 0.4 | 5 Desember 2026 | Tingkat Sub BU dihapus (D-ORG-16): fakta §2.1, diagram dan catatan agregasi §6A (Project → BU → Organisasi, tanpa subtotal Sub BU), serta baris struktur organisasi §7 disesuaikan; pengelompokan project ditulis di nama project (OQ-IKG-10). |
| 0.5 | 7 Desember 2026 | Penerapan usulan 7 Desember 2026 dan modul operasional (DOC-18/19/20): fakta §2.1 (D-ORG-17, D-ORG-18, GFC); catatan §6B ditutup (kepemilikan dokumen D-OPS-07, PPN CFG-P07 11%, Purchase Receipt 2150, aset 2155, auto-post BR-OPS-012); §6C baru: As-Is GFC ringkas dan To-Be penjualan dengan Delivery Note, pembelian dengan Material Request dan approval, belanja langsung, mutasi/opname stok (Mermaid); baris modul operasional di §7, §8, §9; OQ-IKG-10 dan approval PT lawan ditutup. |
| 0.6 | 8 Desember 2026 | §2.6 As-Is Finance dari discovery 8 Des 2026 (DOC-23): Cash In, Cash Out dengan siklus harian, cash flow, cost control, perubahan lahan, penerimaan Gym, beserta perbedaannya dengan To-Be. Status header dan kesimpulan As-Is diperbarui. |
| 0.6.1 | 8 Desember 2026 | §6C.1: nama PT legal Gym dikonfirmasi; di dokumen ditulis PT A1 (GYM), nama dummy. |
| 0.6.2 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber, §6A); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.6.3 | 11 Desember 2026 | Flowchart penjualan: DN wajib dikecualikan bila pelanggan membayar lebih dulu tanpa DP (DOC-14 §3.32). |
| 0.6.4 | 11 Desember 2026 | Ringkasan pembelian: ambang PO Rp 5.000.000 dan Rp 50.000.000 ditetapkan (DOC-14 §3.33). |
| 0.6.5 | 12 Desember 2026 | To-Be: Payment Entry bertahap oleh Finance. |
| 0.6.6 | 12 Desember 2026 | To-Be: pengeluaran diverifikasi Accounting sebelum dibayar. |
| 0.6.7 | 12 Desember 2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| 0.6.8 | 13 Desember 2026 | Tabel peran: pelaku Payment Entry dan persetujuan PO bertingkat. |
| 0.6.9 | 13 Desember 2026 | Diagram penjualan 6C.2: jalur pelanggan membayar lebih dulu. |
| 0.7 | 15 Desember 2026 | Hasil meeting Procurement (DOC-26): §6C.1 tabel As-Is/To-Be pembelian, §6C.3 alur material dan SPK, §6C.4 belanja langsung lewat Voucher Pengeluaran, ringkasan pembelian, dan tabel peran. |
| 0.7.1 | 16 Desember 2026 | Tabel to-be belanja langsung: kategori non-PO, batas hanya barang/material (DOC-25 §5 B6). |
| 0.7.2 | 16 Desember 2026 | Penyelarasan audit 16 Des 2026: opname, NPWP/NITKU, belanja langsung. |
| 0.7.3 | 17 Desember 2026 | Penyetuju belanja langsung per jenis: barang Kepala Procurement, biaya SPV lalu DBO (DOC-14 §3.69). |
| 0.7.4 | 17 Desember 2026 | Arus kas aktual masuk go-live; catatan OQ-FIN-35 (DOC-14 §3.70). |
| 0.7.5 | 17 Desember 2026 | §6C.2: pembayaran sebelum barang dikirim menjadi uang muka; jalur faktur sebelum surat jalan dihapus (DOC-14 §3.71). |
| 0.7.6 | 26 Desember 2026 | § matriks peran penjualan: Supervisor Lokasi dan DBO (DOC-25 K32; DOC-14 §3.84). |
| 0.7.7 | 26 Desember 2026 | §6B.1 dan §6C.2: Sales umum setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.7.8 | 29 Desember 2026 | §2.6: RAB per kategori pekerjaan masuk lingkup (DOC-25 K72; DOC-14 §3.128). |
| 0.7.9 | 30 Desember 2026 | §6C: PPN belanja langsung masuk 1140 hanya bila PT sudah PKP; sumber tarif PPN (DOC-25 K75; DOC-14 §3.131). |
| 0.7.10 | 30 Desember 2026 | §2.6: rincian laporan arus kas aktual (DOC-25 K79; DOC-14 §3.135). |
| 0.7.11 | 31 Desember 2026 | §6C.4: barang di atas batas yang sudah dibayar diperingatkan (DOC-25 K85; DOC-14 §3.142). |
| 0.7.12 | 31 Desember 2026 | §6C.3: termin kontraktor untuk unit yang dijual ke 1463, bukan 5110; catatan §6B.2 (DOC-25 K95; DOC-14 §3.152). |
| 0.7.13 | 31 Desember 2026 | Uang muka pelanggan memakai 2123 (DOC-25 K98; DOC-14 §3.155). |
| 0.7.14 | 31 Desember 2026 | Nama PT legal Gym diganti nama dummy PT A1 (GYM); data asli dimuat sesuai fasenya (DOC-14 §3.156). |
| 0.7.15 | 31 Desember 2026 | §6C: biaya membangun unit sebagai persediaan, status mengikuti K98 (DOC-14 §3.157). |
