# Finance & Accounting Business Process Review

## Hasil discovery Finance (As-Is), kebutuhan, dan kesenjangan terhadap baseline DOC

| Atribut | Nilai |
|---|---|
| Status | Draft hasil discovery. **Belum disetujui**; seluruh usulan perlu divalidasi Finance, Accounting, Operational, Sales, Purchasing, DBO, dan manajemen |
| Versi | 0.8.8 |
| Tanggal | 30 Desember 2026 |
| ID dokumen | DOC-23 |
| Pemilik | System Analyst / Functional Consultant |
| Sumber | Notulen "Finance & Accounting Business Process Review" (diskusi dengan Bu Meta, Finance), diterima 8 Desember 2026. Notulen menulis nama perusahaan "Skarima"; dokumen ini membacanya sebagai ISYKARIMAN GROUP (**Perlu konfirmasi**) |
| Versi visual | [Review-Proses-Finance-8-Des-2026.html](Review-Proses-Finance-8-Des-2026.html) (ringkasan bergambar dokumen ini) |
| Daftar pertanyaan | [Daftar-Pertanyaan-Finance-8-Des-2026.html](Daftar-Pertanyaan-Finance-8-Des-2026.html): pertanyaan §7 dalam bentuk lembar kerja meeting (bisa diisi, disalin, dicetak) |
| Dokumen terkait | [DOC-01 BRD](../acuan/kebutuhan/Kebutuhan-Bisnis_DOC-01.md), [DOC-05 Process Flow](../alur-proses/Alur-Proses-Lama-dan-Baru_DOC-05.md), [DOC-11 SOP](../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md), [DOC-13](../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md), [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md), [DOC-09 FSD](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md), [DOC-22](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Peta-Menu-dan-Hak-Akses_DOC-22.md) |

> Dokumen ini adalah **bahan discovery**, bukan keputusan. Fakta dari notulen ditulis sebagai As-Is (FIN-AS). Usulan dari notulen ditulis sebagai usulan. Perbedaan dengan baseline yang sudah ditetapkan (D-ORG, D-OPS, FSD) dicatat di §5 sebagai kesenjangan (FIN-G) dan **tidak mengubah keputusan baseline** sampai disetujui.

---

## 1. Ringkasan

Finance dan Accounting menangani arus kas, penerimaan pelanggan, pembayaran vendor, piutang, anggaran proyek, pengendalian biaya, aset tetap, dan pelaporan. Proses saat ini masih bergantung pada Excel, WhatsApp, dokumen fisik, input manual dari banyak cabang, dan rekonsiliasi manual antara data Sales, Finance, dan mutasi bank.

Organisasi memiliki banyak cabang (disebut sekitar 100), sekitar 40 personel Finance (sebagian memegang sampai 4 cabang), beberapa unit bisnis, dan lebih dari satu PT. Gym sudah menjadi bisnis mandiri dengan PT sendiri, tetapi kendali Finance dan pencatatan Accounting tetap di HO.

**Arah yang disepakati dalam diskusi:** satu platform ERP terpusat, multi-company, pembukuan dan laporan terpisah per PT, kendali Finance/Accounting di HO, dimensi cabang dan project, approval workflow, dan laporan manajemen lintas entitas. Arah ini **sejalan** dengan baseline (D-ORG-01, D-ORG-10, A-ORG-01, A-ORG-05). Kebutuhan baru terbesar ada di Cash In (PPJB, booking fee, deposit), Cash Out (Payment Request dan jadwal bayar), cash flow forecast, RAB/cost control, stok lahan/unit, dan aset tetap.

---

## 2. Struktur organisasi dan aktor (As-Is)

| ID | Fakta dari diskusi | Status |
|---|---|---|
| FIN-AS-01 | Struktur operasional melibatkan Head Office (HO), DBO, Cabang, Unit bisnis, Project/Site, dan Legal Entity/PT. Sebagian cabang langsung di bawah HO, sebagian di bawah DBO. | Fakta notulen |
| FIN-AS-02 | Sekitar 100 cabang dan ±40 personel Finance; satu staf dapat memegang hingga 4 cabang. | **Perlu konfirmasi** dengan data organisasi resmi |
| FIN-AS-03 | Bisnis/cabang baru menjalani uji pasar maksimal ±3 bulan sebelum menjadi cabang atau project mandiri. | Fakta notulen |
| FIN-AS-04 | Gym: berawal dari project HO → uji pasar → bisnis mandiri dengan PT sendiri **PT A1 (GYM)**, pendanaan dan operasional sendiri; Finance dan Accounting tetap dikoordinasi Bu Meta/HO; laporan dipisah per entitas. "Mandiri" berarti pendanaan dan operasional, bukan fungsi Finance terpisah. | Nama PT **dikonfirmasi** pengguna 8 Des 2026 |
| FIN-AS-05 | Export memiliki PT sendiri; satu project dapat melibatkan lebih dari satu PT. | Fakta notulen |
| FIN-AS-06 | Dimensi yang perlu dibedakan: PT, Business Unit (jenis bisnis, mis. Gym, Export), Branch (lokasi cabang), Project, Site, Department. | Usulan notulen |

**Aktor yang disebut:** Bu Meta (pengendali Finance HO), Pak Bun (pemberi approval pembayaran harian), Pak Eza (Finance lokal Gym, tanggung jawab **Perlu konfirmasi**), Finance HO, Accounting HO, Finance cabang, Admin Sales/Marcom, Sales, Legal, Purchasing, Operational, Surveyor, HR, DBO, Admin Gym, Management. Notulen juga menyebut "DPO" sebagai pihak yang perlu menyepakati perubahan kontrol; kemungkinan maksudnya DBO (**Perlu konfirmasi**).

---

## 3. Proses As-Is

### 3.1 Cash In — penerimaan dana

| ID | Fakta | Catatan |
|---|---|---|
| FIN-AS-10 | Sumber penerimaan: captive wisata, captive makam, Gym, Cargo Export, affiliate/kerja sama lain. Karakteristik penerimaan berbeda per lini bisnis. | Affiliate **Perlu konfirmasi** |
| FIN-AS-11 | Finance memeriksa PPJB (harga jual, termin, ketentuan bayar, diskon, kesesuaian dengan kesepakatan) sebelum diteruskan/dieksekusi pelanggan. PPJB disiapkan Sales atau Legal. | |
| FIN-AS-12 | Booking fee (mis. Rp 2–5 juta) **bukan pendapatan**. DP, termasuk DP 50%, juga belum pendapatan selama PPJB belum ditandatangani: diperlakukan sebagai titipan/uang muka pelanggan. Setelah PPJB ditandatangani, transaksi diproses sebagai penjualan. | Akun dan jurnal **Perlu konfirmasi** Accounting |
| FIN-AS-13 | Buku piutang di Excel: sheet data pelanggan (nama, blok/unit, project, status pelanggan, status booking, status PPJB) dan sheet pembayaran (jumlah, bukti transfer, cek mutasi bank, status verifikasi). Setelah verifikasi, Finance mencatat ke buku piutang dan menerbitkan kuitansi. | Accounting memakai data ini untuk memisahkan pelanggan PPJB dan booking/deposit |
| FIN-AS-14 | Rekonsiliasi penerimaan: data pelanggan + invoice dari Sales Admin, buku piutang, mutasi bank, bukti transfer. Transfer yang pengirimnya tidak jelas (mis. Rp 50 juta) diidentifikasi bersama Sales Admin sebelum dicatat. | |

```mermaid
flowchart LR
    S1["Sales / Legal<br/>siapkan PPJB"] --> F1["Finance<br/>periksa ketentuan finansial PPJB"]
    F1 --> C1["Pelanggan<br/>bayar booking fee / DP / angsuran"]
    C1 --> F2["Finance<br/>cek bukti transfer + mutasi bank"]
    F2 --> Q{"Pengirim<br/>teridentifikasi?"}
    Q -- Tidak --> SA["Sales Admin<br/>identifikasi dari invoice"] --> F2
    Q -- Ya --> F3["Finance<br/>catat di buku piutang Excel<br/>terbitkan kuitansi"]
    F3 --> P{"PPJB sudah<br/>ditandatangani?"}
    P -- Belum --> D["Titipan / uang muka pelanggan"]
    P -- Sudah --> R["Diproses sebagai penjualan"]
    D --> A["Accounting mencatat"]
    R --> A
```

**Kendala (FIN-P-01, FIN-P-02):** identitas pengirim tidak selalu jelas, data Sales dan Finance tidak terintegrasi, rekonsiliasi manual, risiko keterlambatan pencatatan.

### 3.2 Cash Out — pengeluaran dana

| ID | Fakta | Catatan |
|---|---|---|
| FIN-AS-20 | Pengajuan oleh pihak yang butuh dana (Purchasing, departemen, cabang) dengan Payment Voucher, PO, invoice, bukti pendukung, dan dokumen persetujuan. | |
| FIN-AS-21 | Proses berjalan: (1) pihak terkait mengajukan → (2) **Finance** memeriksa dan mengelola → (3) pihak berwenang menyetujui → (4) **Finance** membayar → (5) Accounting menerima informasi dan dokumen untuk dicatat. | Accounting **bukan** pemeriksa pertama sebelum bayar |
| FIN-AS-22 | Accounting kadang hanya mencatat dari buku bank atau rekonsiliasi bank di Excel; kelengkapan voucher dan dokumen belum konsisten ditindaklanjuti. Bu Meta menekankan kelengkapan bukti fisik dan digital. | |
| FIN-AS-23 | Jadwal harian: cabang/store kirim pengajuan **sebelum 10.00** → Finance merangkum ±10.30 → pemeriksaan dan approval Pak Bun ±30 menit → Finance membayar ±11.00–12.00 → bisa mundur sampai 12.30–13.00 bila pengajuan terlambat. | Waktu ketat; approval ERP tidak boleh menambah tahap yang tidak perlu |

```mermaid
flowchart LR
    R["Cabang / Purchasing / Departemen<br/>ajukan pembayaran sebelum 10.00"] --> F1["Finance HO<br/>kumpulkan dan rangkum ±10.30"]
    F1 --> AP{"Pak Bun<br/>approve? (±30 menit)"}
    AP -- Tolak --> R
    AP -- Setuju --> F2["Finance HO<br/>bayar ±11.00–12.00"]
    F2 --> AC["Accounting<br/>catat dari dokumen / buku bank"]
```

**Usulan yang belum diputuskan:**

- **Diputuskan 12 Des 2026 (semua pengeluaran):** Accounting memeriksa dokumen **sebelum** pembayaran, terutama utang vendor (AP). Dampak: waktu bayar lebih lama, beban Accounting naik, kapasitas tim perlu disesuaikan, perlu disepakati dengan DBO/DPO dan Finance. Opsi: workflow berbeda per jenis transaksi (utang vendor diverifikasi ketat; operasional rutin mengikuti Finance; reimbursement dengan bukti tersendiri).
- Jadwal pembayaran per kategori (hari material, hari operasional, hari reimbursement).
- Voucher dan seluruh lampirannya tampil di satu halaman untuk pemeriksa.
- Status Draft: belum dianggap diajukan; requester tidak dapat menyetujui pengajuannya sendiri; approver dapat approve/reject dengan alasan yang tercatat.

### 3.3 Cash flow

| Aspek | Cash flow Finance (forecast) | Cash flow Accounting (laporan) |
|---|---|---|
| Tujuan | Perencanaan likuiditas | Pelaporan keuangan |
| Data | Proyeksi dari departemen (IT, HR, HO, cabang, operasional, project) dan pemasukan (Sales, unit bisnis, penjualan unit, penerimaan pelanggan) | Transaksi aktual |
| Waktu | Ke depan; dikumpulkan awal bulan | Periode berjalan/lampau |
| Output | Cash Flow Forecast (surplus/defisit), lampiran rapat laporan keuangan bulanan | Cash Flow Statement, metode langsung atau tidak langsung |

FIN-AS-30: kedua cash flow harus ada di ERP tetapi **tidak disatukan** menjadi satu proses.

### 3.4 Piutang dan aging

FIN-AS-40: buku piutang Excel dipakai untuk memantau pembayaran dan sisa piutang. Finance memantau; Sales membantu follow-up pelanggan. Kategori aging 1–30 / 31–60 / 61–90 / >90 hari adalah **contoh**, belum diputuskan.

### 3.5 RAB dan Cost Control

FIN-AS-50: RAB disusun Finance bersama Operational. Operational mengirim laporan progres mingguan (disebut "Proof of S", **istilah Perlu konfirmasi**) berisi rencana, realisasi, dan persentase kenaikan progres. Finance mengisi Cost Control: **RAB → progres Operational → input Cost Control → budget vs actual → laporan**. Accounting memakai Cost Control sebagai informasi pendukung pengakuan biaya proyek; perlakuan akuntansinya belum dijelaskan.

### 3.6 Stok lahan dan unit

FIN-AS-60: perubahan di lapangan (jumlah unit, luas kavling, site plan, alokasi lahan, pengurangan lahan jual) tidak selalu cepat sampai ke Finance/Accounting. Contoh: kavling 100 m² dipecah menjadi 2 × 50 m²; erosi/laut/tebing di project wisata; pelebaran jalan mengurangi lahan komersial. Tidak semua tanah dapat dijual (jalan, fasum, fasos, lapangan).

```mermaid
flowchart LR
    SV["Surveyor<br/>kondisi lapangan"] --> OP["Operational<br/>ubah / konfirmasi site plan"]
    OP --> MS["Marcom / Admin Sales"]
    MS -- "WhatsApp, belum konsisten" --> FN["Finance<br/>perbarui data"]
    FN --> AC["Accounting<br/>pencatatan"]
```

Sumber masalah utamanya adalah **aliran informasi** dari Surveyor/Operational ke Admin Sales dan Finance, bukan hanya pencatatan Finance.

### 3.7 Aset tetap

FIN-AS-70: perusahaan sulit mengetahui keberadaan, lokasi, pemegang, fungsi, dan kondisi aset. Pencatatan aset oleh HR saat onboarding belum optimal. Accounting bertanggung jawab atas depresiasi. Audit fisik berkala (6 atau 12 bulan) disebut sebagai kemungkinan. Pengalaman bahwa Odoo mengotomatiskan jurnal depresiasi adalah pengalaman peserta, bukan evaluasi teknis.

### 3.8 Gym dan kendali terpusat

| ID | Fakta |
|---|---|
| FIN-AS-80 | Gym punya sistem IT sendiri untuk pendapatan layanan dan pelanggan; Admin Gym menginput penerimaan. |
| FIN-AS-81 | Finance HO merekonsiliasi data penerimaan sistem Gym dengan mutasi rekening dan dana yang benar-benar diterima. |
| FIN-AS-82 | Pengajuan pembayaran dan pembelian Gym mengikuti proses Finance HO. |
| FIN-AS-83 | Transaksi pribadi di lokasi Gym (mis. penjualan vitamin oleh individu, dana masuk rekening pribadi) **bukan** pendapatan PT Gym. Kepemilikan transaksi ditentukan oleh entitas yang secara ekonomi bertransaksi, bukan lokasi. |

```mermaid
flowchart LR
    G["Admin Gym<br/>input penerimaan di sistem Gym"] --> FH["Finance HO<br/>rekonsiliasi"]
    B["Mutasi rekening PT Gym"] --> FH
    FH --> OK{"Cocok?"}
    OK -- Ya --> AC["Accounting HO<br/>pencatatan buku PT Gym"]
    OK -- Tidak --> G
```

### 3.9 Usulan hak akses (dari notulen)

| Role | Akses yang diusulkan |
|---|---|
| Finance HO | Pengelolaan transaksi dan kontrol lintas entitas sesuai otorisasi |
| Accounting HO | Jurnal dan laporan keuangan |
| DBO | Monitoring / view-only sesuai kewenangan |
| Gym Admin | Input data operasional penerimaan Gym |
| Finance Cabang | Pengajuan atau pengelolaan transaksi sesuai otorisasi |
| Management | Dashboard dan laporan manajemen |

---

## 4. Masalah bisnis

| ID | Area | Masalah | Dampak |
|---|---|---|---|
| FIN-P-01 | Cash In | Rekonsiliasi penerimaan manual | Identifikasi pembayaran terlambat |
| FIN-P-02 | Data pelanggan | Data Sales dan Finance tidak terintegrasi | Perbedaan data pelanggan dan pembayaran |
| FIN-P-03 | Cash Out | Dokumen pembayaran tidak terpusat | Sulit diperiksa dan diaudit |
| FIN-P-04 | Approval | Workflow belum digital penuh | Kontrol dan jejak approval terbatas |
| FIN-P-05 | Cash flow | Forecast dan realisasi dikelola terpisah | Sulit membandingkan forecast vs actual |
| FIN-P-06 | Piutang | Monitoring di Excel | Follow-up terlambat |
| FIN-P-07 | Cost control | Progres lapangan disampaikan manual | Monitoring biaya proyek terlambat |
| FIN-P-08 | Inventory lahan | Perubahan site plan tidak segera diperbarui | Data stok unit/lahan tidak akurat |
| FIN-P-09 | Aset tetap | Lokasi dan kondisi aset sulit ditelusuri | Aset hilang atau tidak terkendali |
| FIN-P-10 | Multi-company | Unit bisnis punya proses dan sistem berbeda | Data tersebar, rekonsiliasi kompleks |
| FIN-P-11 | Cabang | Finance memegang banyak cabang | Beban kerja dan kontrol lintas cabang |
| FIN-P-12 | Integrasi | Data Gym dan unit lain belum terintegrasi | Rekonsiliasi tambahan |

---

## 5. Kesenjangan terhadap baseline DOC

Legenda: **Sejalan** = sudah tercakup baseline; **Sebagian** = ada dasar, perlu dilengkapi; **Baru** = belum ada di baseline; **Bertentangan** = berbeda dengan keputusan/rancangan yang sudah ditetapkan, perlu keputusan. **Ditetapkan** = sudah diputuskan setelah discovery. **Ditahan (hold)** = sengaja ditunda, disimpan sebagai catatan.

| ID | Topik | Hasil diskusi | Baseline DOC | Status | Usulan tindak lanjut |
|---|---|---|---|---|---|
| FIN-G-01 | Pelaku pembayaran | Finance memeriksa dan membayar; Accounting mencatat setelahnya (FIN-AS-21) | `payment_entry.create/submit` default **hanya ACCOUNTANT** (DOC-22 F-04, FSD §3.3, 8 Des 2026) | **Ditetapkan** 12 Des 2026 | Finance membuat Payment Entry (role `FINANCE_OFFICER`, nama **Perlu konfirmasi**); Accounting memverifikasi setiap pengeluaran dan mencatat. OQ-FIN-08 |
| FIN-G-02 | Verifikasi Accounting sebelum bayar | Belum berjalan; masih usulan, mungkin hanya untuk AP vendor | Purchase Invoice diverifikasi Accounting dengan pencocokan tiga arah sebelum dibayar (FR-PU-010, OPS-SOD-03) | **Ditetapkan** 12 Des 2026 | Semua pengeluaran diverifikasi Accounting sebelum dibayar; utang pemasok lewat verifikasi PI, selainnya pada Payment Entry. OQ-FIN-08 ||
| FIN-G-03 | Pengajuan pembayaran non-PO | Payment Request/Voucher untuk operasional, reimbursement, kebutuhan lain, dengan lampiran di satu halaman | Ada Direct Purchase ≤ CFG-PU02 (Rp 500.000) dan Payment Entry; **tidak ada** Payment Request umum. **16 Des 2026:** non-PO = satu kategori (reimburse, petty cash, recurring/kontrak) dibedakan Jenis Biaya/COA, tanpa batas pengunci (DOC-18 FR-PU-031) | **Sebagian terjawab** | BREQ-027; dokumen Payment Request dengan kategori, lampiran, approval, status bayar |
| FIN-G-04 | Jadwal pembayaran | Siklus harian dengan batas 10.00; usulan hari per kategori | Tidak ada | **Baru** | Parameter batas waktu pengajuan dan kalender bayar per kategori (CFG baru, usulan) |
| FIN-G-05 | PPJB, booking fee, DP | Booking fee dan DP = titipan sampai PPJB ditandatangani; status booking/PPJB/DP/pelunasan dipantau | Uang muka pelanggan lewat Payment Entry terhadap SO ke 2120 (FR-SL-006, P1). **Tidak ada** PPJB, status booking, atau pemicu pengakuan dari PPJB | **Sebagian**; penjualan unit ikut go-live (25 Des 2026, DOC-25 K30) | BREQ-026; diputuskan 17 Des 2026 (DOC-25 K19): dicatat langsung per pelanggan, sebelum PPJB ke 2121, setelah PPJB ke 2122; bila batal dikembalikan dengan potongan. Pemicu pendapatan masih OQ-FIN-07 |
| FIN-G-06 | Penerimaan belum teridentifikasi | Transfer tanpa identitas jelas diidentifikasi manual | Rekonsiliasi bank dan jurnal dari mutasi (FD-26/FD-27); **tidak ada** akun penampung penerimaan belum teridentifikasi | **Sebagian** | Usulan akun penampung dan antrean identifikasi bersama Sales Admin |
| FIN-G-07 | Kuitansi | Finance menerbitkan kuitansi setelah verifikasi | Format cetak/email belum ditetapkan (DOC-22 F-08) | **Baru** | Masukkan kuitansi penerimaan ke F-08 |
| FIN-G-08 | Cash flow | Forecast (Finance) dan statement (Accounting) terpisah; actual vs forecast | Laporan arus kas aktual masuk go-live (17 Des 2026, DOC-25 K13), dirinci di K79 dan FR-067; forecast menyusul | **Baru** | BREQ-028 |
| FIN-G-09 | Aging piutang | Laporan umur piutang, bucket belum diputuskan | RPT-OPS-09 Umur piutang dan utang (P0) berbasis jadwal bayar | **Sejalan** | Bucket aging jadi parameter; tambah nomor PPJB dan unit bila BREQ-026 disetujui |
| FIN-G-10 | RAB dan cost control | RAB per project/tahap, progres mingguan, budget vs actual | Budgeting belum diputuskan masuk lingkup (BRD §5.2) | **Baru** | BREQ-029 |
| FIN-G-11 | Stok lahan/unit | Master unit/kavling, versi site plan, lahan jual vs non-jual, approval perubahan | Inventory DOC hanya barang (Item); tidak ada lahan/unit/site plan | **Baru**; daftar unit ikut go-live, site plan sesudahnya (DOC-25 K30) | BREQ-030; workflow perubahan dari Surveyor/Operational |
| FIN-G-12 | Aset tetap | Register, tag QR, transfer, serah terima, audit fisik, depresiasi | Pengakuan awal 1210/2155 masuk lingkup; depresiasi dan modul aset penuh **P2** | **Sebagian** | BREQ-031; pertimbangkan naik prioritas |
| FIN-G-13 | COA | "Separate COA bila diperlukan" | **COA tunggal grup** (D-ORG-13) | **Ditetapkan 9 Des 2026** | COA mengikuti DOC: **satu daftar akun untuk seluruh grup**; buku, saldo, dan laporan tetap terpisah per PT. Usulan COA terpisah per PT tidak dipakai. |
| FIN-G-14 | DBO | HO › DBO › Cabang; DBO view-only | Tingkat DBO/Sub BU dihapus (D-ORG-16) | **Ditetapkan 8–9 Des 2026** | DBO adalah **role**, struktur mengikuti DOC (D-ORG-19). DBO **mengajukan dan menyetujui**, sejak 30 Des 2026 lewat satu role sendiri yang terpisah dari Finance Manager (DOC-25 K77). Persetujuan atas pengajuan sendiri **Ditetapkan 11 Des 2026** (OQ-FIN-34 ditutup): pengajuan DBO otomatis disetujui pada langkah DBO, langkah berikutnya tetap berjalan |
| FIN-G-15 | Cabang, site, departemen | Branch, Site, Department sebagai dimensi terpisah dari Project | Project = unit manajemen; cabang GFC dipetakan ke project + gudang (DOC-19 §9.1); dimensi akuntansi dinamis dan Cost Center tersedia (D-01, FR-037) | **Ditetapkan 18 Des 2026** | Cabang = sub-project di bawah project (DOC-25 K27); departemen memakai Cost Center. OQ-FIN-05 |
| FIN-G-16 | Akses Finance cabang | Finance cabang memegang 1–4 cabang | Hak transaksi per Company (BR-019), bukan per cabang | **Sebagian** | Scope per cabang untuk Payment Request bila BREQ-032 disetujui |
| FIN-G-17 | Gym | PT Gym = **PT A1 (GYM)** (nama dummy; nama aslinya dikonfirmasi 8 Des 2026); Gym = unit bisnis mandiri; penerimaan dari sistem Gym direkonsiliasi Finance HO | Contoh dokumen memakai Project A1 (GYM) / PT A1 (A-OPS-02, kini dirujuk sebagai nama contoh); POS hanya ringkasan harian ke Sales Invoice (OQ-OPS-20) | **Sebagian** | Nama PT dan posisi selesai (Gym = BU tersendiri, 12 Des 2026). Sisa: mekanisme integrasi (OQ-FIN-12) |
| FIN-G-18 | Transaksi pribadi di lokasi unit | Bukan pendapatan PT | Satu voucher satu PT (D-ORG-15); tidak ada aturan kepemilikan berbasis lokasi | **Sejalan** (prinsip) | Kebijakan tertulis + SOP: hanya dana ke rekening PT yang dicatat |
| FIN-G-19 | Laporan gabungan | Bedakan laporan manajemen gabungan dan konsolidasi formal | Label "laporan manajemen", tanpa eliminasi fase 1 (BR-020, D-ORG-04) | **Sejalan** | — |
| FIN-G-20 | Satu platform multi-company | Centralized ERP, laporan per PT | D-ORG-01, D-ORG-10, A-ORG-01 | **Sejalan** | — |
| FIN-G-21 | Approval dengan alasan, requester ≠ approver | Wajib | FD-09, SOD-01, Approval Inbox | **Sejalan** | Tambah jenis item Payment Request ke Approval Inbox bila BREQ-027 disetujui |
| FIN-G-22 | Rekonsiliasi bank terpusat | Finance HO merekonsiliasi | GROUP_TREASURY di tingkat Organisasi (D-ORG-03) | **Sejalan** | Petakan Finance HO ke `GROUP_TREASURY` |

---

## 6. Usulan kebutuhan bisnis (status: Usulan, belum masuk baseline)

| ID | Prioritas awal | Kebutuhan bisnis | Kriteria hasil | Dasar |
|---|---|---|---|---|
| BREQ-026 | Must (usulan) | **Cash In dan deposit pelanggan** (bagian penjualan unit ikut go-live, DOC-25 K30)**.** Status booking, PPJB, DP, dan pelunasan per pelanggan/unit; booking fee dan DP diperlakukan sebagai titipan/uang muka sampai PPJB ditandatangani; verifikasi pembayaran dan kuitansi; identifikasi penerimaan tanpa identitas. | Tidak ada penerimaan sebelum PPJB yang tercatat sebagai pendapatan; setiap penerimaan punya status verifikasi dan kuitansi | FIN-AS-11–14, FIN-G-05–07 |
| BREQ-027 | Must (usulan) | **Cash Out terkendali.** Payment Request dengan kategori (utang vendor, operasional, reimbursement), lampiran di satu halaman, approval dengan alasan, status bayar, riwayat, dan jadwal bayar; verifikasi Accounting sebelum bayar untuk semua pengeluaran (ditetapkan 12 Des 2026). | 100% pembayaran punya pengajuan, approval, dan bukti bayar; siklus harian selesai sebelum batas yang disepakati | FIN-AS-20–23, FIN-G-01–04 |
| BREQ-028 | Must untuk arus kas aktual (17 Des 2026); Should untuk forecast | **Cash flow.** Forecast bulanan dari proyeksi departemen dan penjualan, posisi kas, actual vs forecast; laporan arus kas aktual per PT, cabang, unit bisnis, dengan metode langsung (DOC-25 K79). | Forecast dan statement tersedia terpisah dan dapat dibandingkan | §3.3 |
| BREQ-029 | Should (usulan) | **RAB dan cost control.** Anggaran per project dan tahap, progres mingguan, biaya aktual, budget vs actual, varians. | Varians per project tersedia mingguan | §3.5 |
| BREQ-030 | Should (usulan) | **Stok lahan dan unit.** Master unit/kavling, versi site plan, ketersediaan dan status booking unit, lahan jual vs non-jual, approval perubahan, riwayat, notifikasi ke Finance dan Accounting. | Perubahan site plan tercatat dengan approval dan sampai ke Finance di hari yang sama | §3.6 |
| BREQ-031 | Should (usulan) | **Aset tetap.** Register dengan ID/tag, lokasi, departemen, pemegang, kondisi, status; transfer, serah terima, audit fisik berkala, jadwal dan jurnal depresiasi, disposal. | Setiap aset punya lokasi dan pemegang; audit fisik terjadwal | §3.7, FIN-G-12 |
| BREQ-032 | Should (usulan) | **Dimensi cabang dan akses Finance cabang.** Laporan dan transaksi dapat diberi Branch, Site, Department; Finance cabang hanya bertransaksi untuk cabang yang dipegangnya. | Laporan per cabang tersedia; Finance cabang tidak dapat mengajukan untuk cabang lain | FIN-AS-01–02, 06, FIN-G-15–16 |
| BREQ-033 | Should (usulan) | **Integrasi penerimaan unit bisnis.** Penerimaan dari sistem Gym (dan unit lain) masuk ke ERP tanpa input ulang dan dapat direkonsiliasi dengan mutasi bank. | Tidak ada input ulang penerimaan Gym; selisih terdeteksi otomatis | FIN-AS-80–82, FIN-G-17 |

**Usulan tahapan dari notulen (belum disetujui):** Fase 1 fondasi (master, multi-company, role, Cash In, deposit, AR, Cash Out, approval, dokumen, rekonsiliasi bank) → Fase 2 perencanaan (forecast, budget departemen, RAB, cost control) → Fase 3 aset dan inventory lahan → Fase 4 integrasi dan laporan lintas entitas.

---

## 7. Pertanyaan terbuka

| ID | Topik | Pertanyaan | Pemilik jawaban |
|---|---|---|---|
| OQ-FIN-01 | Legal entity | Daftar resmi PT yang masuk ERP? | Management, Accounting |
| OQ-FIN-02 | Gym | **Ditutup 12 Des 2026.** Gym adalah BU tersendiri (PT A1 (GYM)); project berikutnya tetap di BU Gym. | Management |
| OQ-FIN-03 | Multi-company | Mekanisme transaksi antar-PT yang berjalan sekarang? | Accounting |
| OQ-FIN-04 | DBO | **Terjawab 9 Des 2026:** DBO mengajukan (sebagai staf) dan menyetujui (sebagai DBO) untuk BU/project yang dipegangnya. Lanjutannya di OQ-FIN-34. Role sistemnya terpisah dari Finance Manager (DOC-25 K77). | Management, DBO |
| OQ-FIN-05 | Cabang | Cabang dimodelkan sebagai dimensi, project, atau node struktur? Pembagian tanggung jawab Finance HO vs Finance cabang? **Sebagian terjawab:** cabang = sub-project di bawah project (18 Des 2026, DOC-25 K27, menggantikan B4); Finance HO memegang rekonsiliasi bank dan Finance project dapat dibatasi ke project-nya (K25, K26). Pembagian tanggung jawab lain masih terbuka. | Finance |
| OQ-FIN-06 | PPJB | **Ikut go-live sejak 25 Des 2026 (DOC-25 K30)** dengan satu alur yang sama untuk semua produk. Apakah alur wisata dan makam perlu berbeda? | Sales, Legal, Finance |
| OQ-FIN-07 | Pengakuan pendapatan | Pemicu dan jurnal resmi pengakuan pendapatan; akun titipan booking vs uang muka DP? **Slot disetujui 16 Des 2026 (DOC-25 TA-02, kode usulan):** akun terpisah 2121 Titipan booking dan 2122 Uang muka PPJB (DOC-25 §5 B9); pemicu pengakuan masih terbuka (DOC-25 TA-21). | Accounting |
| OQ-FIN-08 | Cash Out | **Ditutup 12 Des 2026.** Payment Entry dibuat Finance; semua pengeluaran diverifikasi Accounting sebelum dibayar. | Finance, Accounting, DBO |
| OQ-FIN-09 | COA | **Ditutup 9 Des 2026:** COA tunggal grup sesuai DOC (D-ORG-13). | Accounting |
| OQ-FIN-10 | Approval | Daftar approver per nilai dan jenis transaksi (termasuk peran Pak Bun)? **Sebagian besar ditutup 17 Des 2026 (DOC-25 K6):** penyetujunya Finance, setelah verifikasi Accounting. Batas nilai dan nama orang diisi di CFG-H01. | Management, Finance |
| OQ-FIN-11 | Jadwal bayar | Pembayaran dijadwalkan per kategori? Batas pengajuan 10.00 menjadi aturan sistem? **Batas jam ditutup 17 Des 2026 (DOC-25 K16):** jam 10.00 hanya pengingat yang dapat diatur (CFG-B15), tidak menolak. Jadwal per kategori tetap menunggu BREQ-027. | Finance |
| OQ-FIN-12 | Integrasi Gym | Sistem Gym menyediakan API atau hanya ekspor data? | IT Gym |
| OQ-FIN-13 | Export | Struktur transaksi dan pelaporan PT Export? | Finance, Export |
| OQ-FIN-14 | RAB | RAB per project, tahap, atau unit bisnis? **Ditutup 17 Des 2026 (DOC-25 K21):** project per kategori pekerjaan; melebihi RAB diperingatkan dan wajib diberi alasan, tidak diblokir (K34, 26 Des 2026). | Finance, Operational |
| OQ-FIN-15 | Cost control | Biaya aktual termasuk AP yang belum dibayar? | Finance, Accounting |
| OQ-FIN-16 | Progres | Istilah dan format resmi laporan "Proof of S"? | Operational |
| OQ-FIN-17 | Site plan | Siapa berwenang menyetujui perubahan site plan? | Operational, Management |
| OQ-FIN-18 | Lahan | **Terkait lahan dan site plan, yang tetap setelah go-live (DOC-25 K30).** Klasifikasi akuntansi lahan jual vs non-komersial? | Accounting |
| OQ-FIN-19 | Aset | **Di luar go-live (DOC-25 K1 d):** register aset tidak dibangun; saldo awal aset diimpor sebagai saldo GL. Pemilik proses register dan audit fisik aset? | Finance, HR, Operational |
| OQ-FIN-20 | Depresiasi | **Di luar go-live (DOC-25 K1 d):** penyusutan dijurnal manual. Kebijakan umur manfaat dan metode depresiasi? | Accounting |
| OQ-FIN-21 | Laporan | Perlu konsolidasi formal antar-PT (eliminasi) atau cukup laporan manajemen? **Ditutup 17 Des 2026 (DOC-25 K23):** saat go-live cukup laporan gabungan manajemen; konsolidasi resmi menyusul dan wajib bila ada PT induk. | Management |
| OQ-FIN-22 | Closing | Alur jurnal dan closing bulanan yang berjalan sekarang? | Accounting |
| OQ-FIN-23 | Rekening | Satu atau beberapa rekening bank per PT? **Ditutup (16 Des 2026):** satu rekening hanya milik satu PT; rekening bersama dipisah sebelum go-live (DOC-25 §5 A5). PT boleh punya lebih dari satu rekening. | Finance |
| OQ-FIN-24 | Nama | "Skarima" di notulen = ISYKARIMAN GROUP? "DPO" = DBO? | Penyusun notulen |
| OQ-FIN-25 | Cash Out | Bila Accounting memeriksa sebelum bayar, berapa waktu maksimal pemeriksaan agar pembayaran 11.00–12.00 tetap aman? **Ditutup 17 Des 2026 (DOC-25 K16):** tidak ada batas waktu yang mengunci. | Finance, Accounting |
| OQ-FIN-26 | Approval | Siapa pengganti penyetuju pembayaran bila penyetuju utama berhalangan? | Finance, Management |
| OQ-FIN-27 | Cash Out | Kategori pengeluaran di luar PO dan bukti wajib per kategori? **Sebagian terjawab (16 Des 2026):** satu kategori non-PO dibedakan Jenis Biaya/COA (DOC-25 §5 B6); pembayaran rutin termasuk setoran pajak dan BPJS ikut kategori ini; daftar jenis biaya, bukti wajib, dan penyetuju masih terbuka (DOC-25 TA-09). | Finance |
| OQ-FIN-28 | Dokumen | Siapa mengunggah bukti transfer? Apakah dokumen fisik tetap wajib disimpan? | Finance, Accounting |
| OQ-FIN-29 | COA | **Ditutup 9 Des 2026:** COA tunggal grup sesuai DOC (D-ORG-13). | Accounting |
| OQ-FIN-30 | — | **Dihapus 9 Des 2026:** bersumber dari bahan User Side lama, bukan dari DOC atau diskusi Finance. | — |
| OQ-FIN-31 | Cash In | Format dan penomoran kuitansi (per PT, per cabang, atau grup)? **Ditutup (16 Des 2026):** seri per PT, kode cabang boleh menjadi bagian nomor; tidak dapat diedit manual (DOC-25 §5 B3). | Finance |
| OQ-FIN-32 | Cash In | Penerimaan belum teridentifikasi: akun penampung atau ditahan? Batas waktu identifikasi? **Sebagian terjawab 16 Des 2026:** akun penampung 2170 (slot disetujui, DOC-25 TA-02); **17 Des 2026 (DOC-25 K17):** batas waktu = isian CFG-B14, hanya peringatan; nilainya menyusul dari Finance. | Finance, Accounting |
| OQ-FIN-33 | Piutang | Pengelompokan umur piutang yang dipakai? **Ditutup (16 Des 2026):** bucket aging berupa parameter yang dapat diatur, default Belum jatuh tempo, 1–30, 31–60, 61–90, > 90 hari (DOC-25 §5 B9). | Finance |
| OQ-FIN-35 | Penjualan | **Ditutup 17 Des 2026 (DOC-25 K22).** Bila pelanggan membayar lebih dulu tanpa DP, SI terbit sebelum DN sehingga pendapatan dan PPN keluaran diakui sebelum barang dikirim. Boleh diakui saat SI terbit, atau pengakuan menunggu DN? **Jawaban:** uang muka dulu, pendapatan saat barang dikirim, PPN saat uang diterima. Jalur SI sebelum DN dihapus dari DOC-09 R-35.9, DOC-18 FR-SL-009, dan Kartu Alur O2C A. | Finance, Accounting |
| OQ-FIN-34 | Approval | **Ditutup 11 Des 2026.** Bila DBO mengajukan sendiri (voucher atau MR), pengajuan itu otomatis disetujui pada langkah DBO karena masih ada persetujuan berikutnya (Procurement, Accounting, Finance). Pengecualian hanya untuk DBO (SOD-01, OPS-SOD-01). | Management, Finance |

---

## 8. Rekomendasi langkah berikutnya

1. OQ-FIN-08 ditutup 12 Des 2026 (Finance membuat Payment Entry; semua pengeluaran diverifikasi Accounting). OQ-FIN-25 dan batas jam OQ-FIN-11 ditutup 17 Des 2026 (DOC-25 K16).
2. Konfirmasi OQ-FIN-04/05 (hak DBO, cabang; OQ-FIN-02 ditutup 12 Des 2026) karena memengaruhi model struktur (DOC-13) dan dimensi. Nama PT Gym dan status DBO sebagai role sudah ditetapkan 8 Des 2026.
3. Workshop Accounting untuk OQ-FIN-07/09/18/20/22 (pengakuan pendapatan, COA, lahan, depresiasi, closing).
4. Setelah disetujui, BREQ-026–033 dipindah ke baseline BRD dan diturunkan ke SRS/FSD/ERD; As-Is di DOC-05 §2.6 diperbarui menjadi baseline As-Is resmi.

---

## 9. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 8 Desember 2026 | Dokumen baru dari notulen Finance & Accounting Business Process Review: As-Is (FIN-AS), masalah (FIN-P-01–12), kesenjangan terhadap baseline (FIN-G-01–22), usulan BREQ-026–033, pertanyaan terbuka OQ-FIN-01–24, versi visual HTML. |
| 0.2 | 8 Desember 2026 | Keputusan pengguna: DBO adalah role (FIN-G-14 ditetapkan, D-ORG-19); PT Gym = PT A1 (GYM) (FIN-AS-04, FIN-G-17, OQ-FIN-02 dipersempit). OQ-FIN-04 dipersempit ke hak akses. OQ-FIN-25–33 baru. Lampiran daftar pertanyaan (FILE-10). FIN-G-01/02 tetap dalam diskusi. |
| 0.3 | 9 Desember 2026 | DBO mengajukan dan menyetujui, satu user dua role (FIN-G-14, OQ-FIN-04 terjawab); OQ-FIN-34 baru (persetujuan atas pengajuan sendiri). Topik COA (FIN-G-13, OQ-FIN-09/29/30) ditahan sebagai notes. |
| 0.3.1 | 9 Desember 2026 | OQ-FIN-34 dan aturan persetujuan atas pengajuan DBO sendiri ditahan; SOD-01/OPS-SOD-01 berlaku apa adanya. |
| 0.4 | 9 Desember 2026 | COA mengikuti DOC: FIN-G-13 ditetapkan (COA tunggal), OQ-FIN-09 dan OQ-FIN-29 ditutup, OQ-FIN-30 dihapus karena bersumber dari bahan User Side lama. |
| 0.5 | 11 Desember 2026 | FIN-G-14 dan OQ-FIN-34 ditutup 11 Des 2026: pengajuan DBO otomatis disetujui pada langkah DBO, langkah berikutnya tetap berjalan (DOC-14 §3.31). |
| 0.5.1 | 11 Desember 2026 | OQ-FIN-35 baru, Ditahan: pengakuan pendapatan saat SI sebelum DN (DOC-14 §3.34). |
| 0.6 | 12 Desember 2026 | FIN-G-01 ditetapkan; OQ-FIN-08 sebagian terjawab (Finance membuat Payment Entry). |
| 0.7 | 12 Desember 2026 | OQ-FIN-08 ditutup; FIN-G-02 ditetapkan. |
| 0.7.1 | 12 Desember 2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| 0.7.2 | 16 Desember 2026 | Telaah gap wadah 1.2.1 (DOC-25 §5): OQ-FIN-23, 31, 33 ditutup; OQ-FIN-05 dan 07 sebagian terjawab. |
| 0.7.3 | 16 Desember 2026 | FIN-G-03 dan OQ-FIN-27 sebagian terjawab: kategori non-PO (DOC-25 §5 B6). |
| 0.7.4 | 16 Desember 2026 | Penyelarasan audit 16 Des 2026: OQ-FIN-07 slot 2121/2122 disetujui (TA-02), sisa pemicu pengakuan (DOC-25 TA-21); OQ-FIN-32 sebagian terjawab (2170). |
| 0.8 | 17 Desember 2026 | OQ-FIN-11 dan OQ-FIN-25 ditutup; OQ-FIN-10, 14, 21, 32, 35 diperbarui; FIN-G-05, FIN-G-08, BREQ-028 (DOC-14 §3.70). |
| 0.8.1 | 17 Desember 2026 | OQ-FIN-14, OQ-FIN-21, OQ-FIN-35 ditutup; FIN-G-05 (DOC-14 §3.71). |
| 0.8.2 | 18 Desember 2026 | OQ-FIN-06, 18, 19, 20 diberi catatan lingkup go-live DOC-25 K1; pertanyaannya tetap terbuka untuk fase berikutnya (DOC-14 §3.75). |
| 0.8.3 | 18 Desember 2026 | FIN-G-15 ditetapkan dan OQ-FIN-05 diperbarui: cabang = sub-project (DOC-25 K27; DOC-14 §3.77). |
| 0.8.4 | 25 Desember 2026 | FIN-G-05, FIN-G-11, BREQ-026, OQ-FIN-06, OQ-FIN-18: penjualan unit properti ikut go-live (DOC-25 K30; DOC-14 §3.82). |
| 0.8.5 | 26 Desember 2026 | OQ-FIN-14: alasan wajib saat melebihi RAB (DOC-25 K34; DOC-14 §3.84). |
| 0.8.6 | 30 Desember 2026 | FIN-G-14 dan OQ-FIN-04: DBO memakai satu role sendiri (DOC-25 K77; DOC-14 §3.133). |
| 0.8.7 | 30 Desember 2026 | FIN-G-08 dan BREQ-028: laporan arus kas aktual dirinci, metode langsung (DOC-25 K79; DOC-14 §3.135). |
| 0.8.8 | 31 Desember 2026 | Nama PT legal Gym diganti nama dummy PT A1 (GYM); data asli dimuat sesuai fasenya (DOC-14 §3.156). |
