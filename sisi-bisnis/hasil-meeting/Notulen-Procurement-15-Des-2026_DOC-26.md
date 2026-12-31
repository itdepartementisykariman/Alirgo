# Notulen Meeting Procurement — Alur Material dan Jasa/Kontraktor (SPK)

## ERP ISYKARIMAN GROUP — Discovery modul Purchase

| Atribut | Nilai |
|---|---|
| ID dokumen | DOC-26 |
| Status | Final notulen; keputusan berlabel **Perlu konfirmasi** atau **Hold** belum mengikat |
| Versi | 1.11 |
| Tanggal meeting | 15 Desember 2026 |
| Peserta | Tim Procurement (Kepala Procurement, SPV, staf), Tim Business Analyst / ERP |
| Catatan jabatan | **GM Procurement = Kepala Procurement** (Yadi Mulyadi; role `PURCHASE_MANAGER`). Di dokumen ini keduanya dipakai bergantian untuk orang dan peran yang sama. |
| Pemilik | System Analyst |
| Sumber | Rekaman `Procurement 1–6.wav` (±58 menit) dan transkripnya, catatan CherryTree "Purchasing / Procurement", foto whiteboard, tanggapan BA atas isu terbuka (15 Des 2026); dokumen folder `Procurement Pak Yadi/` (flowchart dan jobdesc staf, Form PR, form komparasi harga, dashboard komparasi, data link), ditelaah di §6A |
| Dokumen terdampak | [Kebutuhan-Modul-Operasional_DOC-18.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) (§3, §4.3, §5.3–§5.4A, §6.3, §7.1, §10), [Alur-Proses-Lama-dan-Baru_DOC-05.md](../alur-proses/Alur-Proses-Lama-dan-Baru_DOC-05.md) |

> Penanda: **Ditetapkan** = disepakati di meeting atau dijawab BA pada 15 Des 2026. **Usulan** = rancangan BA yang belum dibahas dengan pemilik proses. **Perlu konfirmasi** = menunggu pihak lain (biasanya Finance/Accounting). **Hold** = sengaja ditunda.

---

## 1. Ringkasan

1. Procurement dibagi dua jalur: **Material** dan **Jasa/Kontraktor (SPK)**. Alur pengadaan GFC yang menjadi dasar DOC-18 tidak dipakai apa adanya untuk procurement proyek properti.
2. Ambang persetujuan berubah. **PO material hanya dua tingkat**: di bawah Rp5 jt cukup SPV; mulai Rp5 jt naik ke Kepala Procurement. **Ambang Rp50 jt berlaku untuk SPK, bukan PO.** SPK mulai Rp50 jt mendapat persetujuan **tambahan** Pak Gun (Dirut). Pak Gun tidak menggantikan penyetuju sebelumnya.
3. Tujuan utama sistem bagi Procurement:
   - mencegah belanja dan toko fiktif lewat foto *material on-site* ber-watermark;
   - memberi cabang *tracking* pesanan;
   - mengurangi beban administrasi 16 proyek dengan otomatisasi PO, voucher, dan SPK.
4. **Voucher Pengeluaran berbeda dari Purchase Invoice.** Purchase Invoice adalah tagihan dari vendor. Voucher Pengeluaran adalah dokumen internal Finance untuk memverifikasi tagihan tersebut dan mengotorisasi pengeluaran kas/bank.

---

## 2. Alur Material

```mermaid
flowchart TD
    A["Form PR dari cabang<br/>ditandatangani requestor dan PM"] --> B{"Vendor sudah terdaftar?"}
    B -- Ya --> D["PO per vendor<br/>1 PR bisa menjadi beberapa PO"]
    B -- Tidak --> C["Sourcing dan komparasi<br/>minimal 3 vendor, harga final di HQ"]
    C --> D
    D --> E{"Nilai PO"}
    E -- "< Rp5 jt" --> F["Disetujui SPV"]
    E -- "≥ Rp5 jt" --> G["SPV, lalu Kepala Procurement"]
    F --> H["Form PO dikirim ke vendor<br/>email atau WhatsApp"]
    G --> H
    H --> I{"Termin"}
    I -- "CBD" --> J["Voucher Pengeluaran, lalu bayar"]
    J --> K["Vendor kirim<br/>dengan Surat Jalan"]
    I -- "COD atau TOP" --> K
    K --> L["Material On-Site<br/>foto ber-watermark oleh QC, Admin Logistik, atau staf procurement cabang"]
    L --> M["Voucher Pengeluaran ke Finance<br/>(COD/TOP)"]
```

| # | Tahap | Keputusan | Status |
|---|---|---|---|
| M-01 | Permintaan (PR) | Cabang mengisi Form PR dengan format Procurement (KomPIA), lalu diimpor ke sistem. PR ditandatangani requestor dan PM. | Ditetapkan |
| M-02 | Nomor dokumen | Format nomor PR seperti `001/7/PR/GKJ` dengan tambahan tahun. Nomor PO mengikuti nomor PR, hanya kodenya diganti PO. | Ditetapkan; format final PO **Perlu konfirmasi** |
| M-03 | Sourcing | Vendor yang belum terdaftar disourcing dengan **minimal 3 pembanding**. Komparasi saat ini ada di Excel per kota, dan rencananya diganti RFQ di sistem. Harga difinalisasi di pusat (HQ). | Ditetapkan |
| M-04 | PO | Satu PR bisa menghasilkan beberapa PO, satu PO per vendor. Form PO dikirim manual ke vendor. | Ditetapkan |
| M-05 | Approval PO | **< Rp5 jt** cukup SPV. **≥ Rp5 jt** disetujui SPV, lalu Kepala Procurement. Material jarang melebihi sekitar Rp20 jt. | Ditetapkan |
| M-06 | Termin | Ada tiga termin: **CBD** (bayar sebelum kirim), **COD** (bayar saat barang datang), dan **TOP** 1 pekan s.d. 1 bulan. **Tidak ada DP** untuk material. | Ditetapkan |
| M-07 | Delivery | Pengiriman berdasarkan Surat Jalan. Barang boleh datang bertahap, dan setiap kedatangan diakui sebagai inventory. | Ditetapkan |
| M-08 | Material On-Site | Foto **ber-watermark** diunggah oleh QC, Admin Logistik, atau staf procurement cabang. Tujuannya mencegah kasus fiktif, seperti yang pernah terjadi di Lampung dan Jatinangor. | Ditetapkan |
| M-09 | Tracking cabang | Urutan status: PR disetujui → PO disetujui → **Di Vendor** → **Delivery** → **On-Site**. Status pembayaran tidak termasuk tracking ini; pembayaran adalah sudut pandang Finance. | Ditetapkan |
| M-10 | Output | Form PR, Form PO, Voucher Pengeluaran, upload Material On-Site, dan **HSP** (Harga Satuan Pokok per item per wilayah). Istilah yang dipakai HSP, bukan AHSP, karena tidak memakai koefisien. HSP diambil dari riwayat PO dan menjadi acuan RAB tim teknis. | Ditetapkan |
| M-11 | Master material | Sumber master adalah spreadsheet AHSP Master (sekitar 3.140 item). Sumber lain sekitar 7.150 baris masih berisi duplikat ejaan. Item baru harus bisa ditambah. | Ditetapkan |
| M-12 | Kode material dan proyek | Kode belum ada dan harus diseragamkan bersama Accounting. | **Perlu konfirmasi** |
| M-13 | Master price | Berlaku per kota dengan tanggal berlaku dan mencatat harga minimum serta maksimum. | Ditetapkan |
| M-14 | Material alam | Pasir, split, batu belah, batu pecah, dan kerikil adalah jatah warga lokal sesuai kebijakan owner. Harganya ditentukan per desa atau RT. Vendor dicatat atas nama perorangan, dengan bukti nota, kuitansi, atau invoice. Pemeriksaan fraud adalah tugas Internal Audit. | Ditetapkan; kontrol tambahan **Hold** |

---

## 3. Alur Jasa / Kontraktor (SPK)

```mermaid
flowchart TD
    A["PR SPK dari cabang<br/>RAB, BOQ, Gambar Kerja/DED; SPH bila ada rekomendasi vendor"] --> B["Sourcing dan negosiasi<br/>oleh Procurement"]
    B --> C["Verifikasi vendor offline<br/>form, NIB, NPWP, akta, KTP/KK, kunjungan kantor"]
    C --> D["SPK dari template<br/>pasal mutlak terkunci, termin dan jumlah pekerja fleksibel"]
    D --> E{"Nilai SPK"}
    E -- "< Rp50 jt" --> F["Kepala Procurement + Bu Meta"]
    E -- "≥ Rp50 jt" --> G["Kepala Procurement + Bu Meta + Pak Gun (Dirut)"]
    F --> H["Tanda tangan basah, lalu scan diunggah"]
    G --> H
    H --> I["Pelaksanaan dan pembayaran termin<br/>SPK + invoice + Opname Progres (QC, PM)"]
    I --> J{"Pekerjaan tambah atau kurang?"}
    J -- Ya --> K["Addendum"]
    K --> I
    J -- Tidak --> L["BAST"]
```

| # | Tahap | Keputusan | Status |
|---|---|---|---|
| S-01 | PR SPK | Lampiran wajib: **RAB, BOQ, Gambar Kerja/DED**. **SPH** dilampirkan bila cabang merekomendasikan vendor; vendor tersebut tetap diverifikasi Procurement. | Ditetapkan |
| S-02 | Negosiasi | Negosiasi dilakukan Procurement, bukan cabang, untuk menghindari kolusi antara cabang dan kontraktor. | Ditetapkan |
| S-03 | Verifikasi vendor | Verifikasi wajib **offline**. Vendor mengisi form verifikasi dan surat pernyataan, lalu menyerahkan NIB, NPWP, akta PT, KTP direktur, dan KK bila ada yang janggal. Tim mengunjungi kantor vendor dan berfoto bersama; untuk lokasi jauh, PM cabang mengutus orang. Vendor yang menolak verifikasi patut dicurigai. | Ditetapkan |
| S-04 | Template SPK | Pasal **mutlak** (ruang lingkup, wanprestasi, hukum) tidak dapat diubah. Pasal **fleksibel** (termin, jumlah minimal pekerja) dapat diubah. Isi SPK terbentuk dari input daerah, nilai, dan vendor, lalu masih dapat diedit. | Ditetapkan |
| S-05 | Lingkup SPK | Satu SPK bisa per unit atau per pekerjaan (misalnya pondasi dulu, lalu dinding), tergantung arus kas cabang. | Ditetapkan |
| S-06 | Approval SPK | **< Rp50 jt**: Kepala Procurement + Bu Meta. **≥ Rp50 jt**: Kepala Procurement + Bu Meta **+ Pak Gun (Dirut)**. Pak Gun adalah tambahan, bukan pengganti. | Ditetapkan |
| S-07 | Tanda tangan | Tanda tangan basah oleh Pihak 1, Pihak 2, DBO, PM, dan Pak Gun atau Bu Meta. Dokumen fisik disimpan, dan hasil scan diunggah ke sistem. | Ditetapkan |
| S-08 | Termin | Pola termin: dengan DP, tanpa DP, target persentase progres (misalnya 10/20/30%), atau opname per 2 minggu. Pola ditentukan per cabang. | Ditetapkan |
| S-09 | Pencairan | Lampiran wajib: **SPK bertanda tangan lengkap, invoice, dan Opname Progres** yang ditandatangani QC dan PM. Bila tidak lengkap, berkas dikembalikan. | Ditetapkan |
| S-10 | Perubahan | **Addendum** dibuat untuk pekerjaan tambah atau kurang, dan setelah itu yang berlaku adalah addendum. Pekerjaan ditutup dengan **BAST**. | Ditetapkan |

---

## 4. Lintas jalur

| # | Topik | Keputusan | Status |
|---|---|---|---|
| X-01 | Voucher Pengeluaran | Voucher Pengeluaran adalah dokumen internal Finance (template Finance) untuk memverifikasi tagihan dan mengotorisasi pengeluaran kas/bank. Dokumen ini **berbeda dari Purchase Invoice**, yang merupakan tagihan dari vendor. PO hanya ditujukan ke vendor. | Ditetapkan |
| X-02 | Struktur voucher | **Header** berisi satu invoice (satu vendor, satu PO atau SPK). **Baris alokasi per PT/sumber dana** wajib diisi bila invoice dibiayai lebih dari satu PT. **Wadah alokasi per unit/blok tetap disediakan**; boleh kosong saat voucher dibuat dan dilengkapi Admin Logistik kemudian. | Ditetapkan BA; dikonfirmasi Finance 16 Des 2026 (DOC-25 TA-08, BR-OPS-031) |
| X-03 | Lampiran voucher | Untuk material: invoice, Surat Jalan, dan foto barang. Untuk SPK: SPK, invoice, dan Opname Progres. | Ditetapkan |
| X-04 | SoD tanda tangan | Tanda tangan Kepala Procurement di voucher hanya sah bila PR/PO atau SPK sudah di-approve di sistem. Bila tanda tangan dipakai tanpa approve, kesalahan ada pada staf yang memakainya. | Ditetapkan |
| X-05 | Kontrol anggaran RAB | Pengendalian overbudget terhadap RAB bukan wewenang Procurement, karena RAB tidak diterima Procurement. Pemilik kontrol adalah **Finance/Accounting** (cost control), sedangkan angka RAB berasal dari tim Proyek. | Usulan BA; 16 Des 2026: melebihi RAB cukup peringatan (DOC-25 TA-12); diputuskan 17 Des 2026 (DOC-25 K21): level project per kategori pekerjaan, pemilik Finance/Accounting; 26 Des 2026 (DOC-25 K34): alasan wajib diisi saat melebihi RAB, tetap tidak memblokir |
| X-06 | Alokasi per unit/blok | Alokasi material ke unit/blok (misalnya A1, B2) dipegang **Admin Logistik cabang** (role baru) lewat pemakaian material dan stock opname, bukan oleh Procurement. | Ditetapkan |
| X-07 | Belanja langsung | Tetap dimasukkan ke rancangan, tetapi istilah dan alurnya mengikuti meeting: dicatat lewat Voucher Pengeluaran (penggantian), diketahui Kepala Procurement, diverifikasi Accounting, lalu diotorisasi Finance. | Ditetapkan BA; ambang ditutup 16 Des 2026 (DOC-25 B6a) |
| X-08 | Kontrol material alam | Usulan kontrol tambahan meliputi master vendor warga, harga kesepakatan bertanggal, alert deviasi, bukti volume, transfer, dan audit sampling. | **Hold** |

---

## 5. Matriks persetujuan (ringkas)

| Dokumen | Nilai | Penyetuju | Catatan |
|---|---|---|---|
| PR (material atau SPK) | Semua | Requestor, lalu PM | |
| PO material | < Rp5 jt | SPV Procurement | |
| PO material | ≥ Rp5 jt | SPV → Kepala Procurement | Tepat Rp5 jt naik ke Kepala |
| SPK | < Rp50 jt | Kepala Procurement + Bu Meta | |
| SPK | ≥ Rp50 jt | Kepala Procurement + Bu Meta + Pak Gun (Dirut) | Tepat Rp50 jt naik ke Dirut |
| Opname Progres | Semua | QC + PM | Tidak sampai DBO |
| Voucher Pengeluaran | Semua | Dibuat staf Procurement, diketahui Kepala Procurement, diverifikasi Accounting, diotorisasi Finance | Hanya sah bila dokumen sumber sudah approved di sistem |
| RAB / BOQ / DED | — | Saat ini tidak ditandatangani; idealnya pembuat, penyetuju, dan mengetahui | **Perlu konfirmasi** |

---

## 6. Pertanyaan terbuka

| ID | Pertanyaan | Pemilik | Status |
|---|---|---|---|
| OQ-PRC-01 | Apakah Finance menyetujui struktur Voucher Pengeluaran (header per invoice + alokasi per PT dan per unit)? Alokasi lintas PT di satu dokumen menyimpang dari BR-OPS-001 (satu dokumen satu PT). **Usulan SA (16 Des 2026):** satu layar voucher dengan baris alokasi; sistem memecah menjadi jurnal per PT plus pasangan antar-PT 1130/2140, sehingga BR-OPS-001 tetap terpenuhi (DOC-25 §5 B2). **Ditutup 16 Des 2026:** Finance memilih opsi otomatis (DOC-25 TA-08; DOC-18 BR-OPS-031, DOC-24 WFT-08). | Finance, Accounting | Ditutup |
| OQ-PRC-02 | Kontrol overbudget RAB: siapa pemiliknya, dan apakah sistem cukup memberi peringatan atau memblokir PR/PO yang melebihi sisa RAB? **16 Des 2026:** cukup peringatan (DOC-25 TA-12); **17 Des 2026:** dikontrol per project dan kategori pekerjaan, pemilik Finance/Accounting (DOC-25 K21); **26 Des 2026:** alasan wajib diisi, tetap tidak memblokir (DOC-25 K34) | Finance, Accounting, Proyek | Ditutup |
| OQ-PRC-03 | Format kode material dan kode proyek yang seragam dengan Accounting. | Procurement, Accounting | Terbuka |
| OQ-PRC-04 | Format nomor PO final dan contoh dokumen PO yang berlaku saat ini. | Procurement | Formatnya diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Contoh dokumen PO masih diminta |
| OQ-PRC-05 | Kontrol tambahan material alam. | Procurement, Internal Audit | **Hold** |
| OQ-PRC-06 | Ambang belanja langsung untuk procurement proyek properti: apakah Rp500.000 (warisan GFC, `CFG-PU02`) tetap dipakai? **Ditutup 16 Des 2026:** pengeluaran non-PO tanpa batas pengunci, Rp500.000 hanya estimasi (`CFG-PU13`); barang/material di atas `CFG-PU02` tetap wajib PO (DOC-25 §5 B6). **31 Des 2026 (K85):** barang yang sudah dibayar staf diperingatkan dengan alasan wajib, tidak ditolak. | Procurement, Finance | Ditutup |
| OQ-PRC-07 | Daftar kolom template Voucher Pengeluaran Finance yang berlaku saat ini. | Finance | Terbuka |
| OQ-PRC-08 | Jabatan resmi Bu Meta di struktur role sistem, dan apakah DBO ikut menyetujui SPK di sistem atau hanya menandatangani fisik. **17 Des 2026 (DOC-25 K10):** Bu Meta = Manager Finance; DBO cukup menandatangani dokumen SPK (S-07), tidak menyetujui di sistem (**Usulan**). | Procurement | Ditutup |
| OQ-PRC-09 | Kepanjangan dan format impor KomPIA (Form PR cabang). | Procurement | Terbuka |
| OQ-PRC-10 | Akun uang muka kontraktor untuk termin SPK ber-DP: apakah memakai 1160 Uang muka pemasok? | Accounting | **Ditutup 16 Des 2026:** akun terpisah 1161 Uang muka kontraktor (slot disetujui, DOC-25 TA-02) |

### 6.1 Pertanyaan lanjutan dari telaah folder Procurement (belum dibahas di meeting)

Aturan telaah: **hasil meeting yang berlaku** bila isi folder berbeda. Butir berikut hanya ada di dokumen folder dan belum dibahas di meeting, sehingga masuk daftar pertanyaan untuk meeting lanjutan.

| ID | Pertanyaan | Temuan di folder | Yang berlaku sementara | Pemilik | Status |
|---|---|---|---|---|---|
| OQ-PRC-11 | Apakah template Form PR Excel diganti ke format nomor hasil meeting? | Form PR memakai `001 - VII - PR - GKJ` (bulan Romawi, tanpa tahun) | Format meeting `001/7/PR/GKJ/2026` (M-02) | Procurement | Terbuka |
| OQ-PRC-12 | Apakah PR wajib memuat perkiraan harga/nilai? | Form PR tidak punya kolom harga | PR tanpa nilai; kontrol RAB paling awal di PO (terkait OQ-PRC-02) | Procurement, Finance | Ditutup 17 Des 2026 (DOC-25 K15): kolomnya ada, tidak wajib, terisi otomatis dari harga beli terakhir |
| OQ-PRC-13 | Apa arti kolom **Order By** (HO atau cabang), dan apakah PO yang dibeli HO dan PO yang dibeli proyek dibedakan alur, nomor, atau penyetujunya? | Form PR kolom "Order By: HO"; data link memisahkan "PO Material ke HO" dan "PO Project" | Satu alur PO (M-04, M-05) | Procurement | Ditutup 17 Des 2026 (DOC-25 K15): satu alur untuk semua PO; Order By hanya keterangan |
| OQ-PRC-14 | Siapa pengisi tiap kolom approval Form Komparasi (Prepared by, Checked by, User/Requestor, Approved by, Final Decision), dan apakah komparasi wajib di-approve di sistem sebelum PO? | Form komparasi punya 5 kolom approval | Komparasi sebagai lampiran PO, tanpa approval sendiri | Procurement | Ditutup 17 Des 2026 (DOC-25 K15, **Usulan**): komparasi tetap lampiran PO tanpa persetujuan sendiri |
| OQ-PRC-15 | Kapan 3 penawaran boleh dikecualikan, dan apakah sistem memblokir atau cukup memberi peringatan? | Petunjuk: minimal 3 vendor "untuk pengadaan yang memungkinkan", berlaku barang dan jasa | Wajib 3 pembanding untuk vendor belum terdaftar (M-03, CFG-PU11) | Procurement | Ditutup 17 Des 2026 (DOC-25 K15): material alam dari warga dikecualikan; alasan lain dari daftar dan disetujui Kepala Procurement; tanpa itu PO ditolak |
| OQ-PRC-16 | Apakah evaluasi vendor berbobot (harga 35%, kualitas 20%, lead time 15%, termin 10%, garansi 10%, legal 10%) wajib di sistem? Untuk semua pengadaan atau hanya "pengadaan strategis", dan apa definisinya? | Sheet Evaluasi Vendor; vendor terpilih tidak harus termurah | Belum dimodelkan; alasan pemilihan vendor dicatat di komparasi. **Usulan (16 Des 2026):** backlog P2 (DOC-25 §5 B7) | Procurement | Ditunda P2 |
| OQ-PRC-17 | Apakah log negosiasi (harga awal, penawaran, hasil negosiasi, saving) dan target saving ≥ 5% dicatat di sistem? | Sheet Log Negosiasi dan dashboard saving | Go-live: harga awal vs harga final di komparasi; log negosiasi penuh backlog P2 (16 Des 2026, DOC-25 §5 B7) | Procurement | Ditunda P2 |
| OQ-PRC-18 | Apakah KPI dashboard menjadi laporan atau target sistem: SLA approval PO ≤ 1×24 jam, on-time delivery ≥ 95%, compliance 100%? | Sheet Dashboard (Procurement Control Matrix) | Belum ada di DOC-18 §10 | Procurement | Terbuka |
| OQ-PRC-19 | Field master vendor apa yang wajib (kategori, status, rating, termin default, lead time), dan siapa yang memperbarui rating? **16 Des 2026:** rating diperbarui tim Procurement (DOC-25 TA-10b); field wajib masih terbuka | Sheet Master Data dan jobdesc no. 9 | Master Supplier DOC-19 MD-040 | Procurement | Sebagian terjawab |
| OQ-PRC-20 | Spreadsheet mana dari Data Link Procurement yang dimigrasi ke sistem (data cabang, PR-PO material, komparasi per cabang/kota, database proyek, distributor, vendor jasa kontraktor, AHSP, PR-SPK, perbandingan nilai SPK, penomoran surat keluar, database entitas)? | DATA LINK PROCUREMENT.xlsx (23 tautan Google Sheets, belum dibuka) | Masuk inventaris data DOC-25 | Procurement, System Analyst | Terbuka |

Sejalan dengan meeting (tidak perlu ditanyakan): PR disetujui PM (M-01), RFQ minimal 3 vendor (M-03), negosiasi harga dan termin, PO per vendor, pemantauan pengiriman dan tracking PR → PO → delivery (M-09), retur dan komplain, kepatuhan vendor terhadap SPK, kode material belum ada (M-12), staf Jasa terpusat di HO sesuai negosiasi SPK oleh pusat (S-02).

---

## 7. Tindak lanjut

| # | Tindakan | PIC | Status |
|---|---|---|---|
| T-01 | Revisi DOC-18 (role, alur, FR-PU, CFG-PU, SoD) dan DOC-05 sesuai notulen ini | System Analyst | Selesai 15 Des 2026 (DOC-18 0.8, DOC-05 0.7) |
| T-02 | Selaraskan dokumen turunan yang masih memakai PO tiga tingkat: DOC-09, DOC-10, DOC-11, DOC-12, DOC-19, DOC-20 (entitas SPK dan Voucher Pengeluaran), DOC-22, DOC-24, dan Kartu Alur P2P | System Analyst | **Selesai 15 Des 2026** (DOC-14 §3.55); sisa: SCR, SOP, dan WFT untuk SPK dan Voucher Pengeluaran |
| T-03 | Bawa OQ-PRC-01, 02, 06, 07, dan 10 ke meeting Finance/Accounting | Business Analyst | Belum |
| T-04 | Minta ke Procurement: format nomor PO, form verifikasi vendor, template SPK (pasal mutlak dan fleksibel), template Opname Progres, dan spreadsheet AHSP Master terbaru | Business Analyst | Belum |
| T-05 | Telaah folder `Procurement Pak Yadi` (flowchart, Form PR, form komparasi, data link) terhadap notulen ini | System Analyst | **Selesai 15 Des 2026** (§6.1: OQ-PRC-11–20) |
| T-06 | Bawa OQ-PRC-11–20 ke meeting lanjutan Procurement | Business Analyst | Belum |

---

## 8. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 15 Desember 2026 | Notulen awal dari rekaman 1–6, catatan, whiteboard, dan tanggapan BA: Pak Gun sebagai penyetuju tambahan SPK ≥ Rp50 jt, aturan "<" pada ambang, voucher dengan wadah alokasi per unit, kontrol material alam di-hold, dan belanja langsung dipertahankan. |
| 1.1 | 15 Desember 2026 | Telaah folder `Procurement Pak Yadi`: §6.1 pertanyaan lanjutan OQ-PRC-11–20 (hasil meeting tetap berlaku bila berbeda); catatan GM Procurement = Kepala Procurement; T-05 selesai, T-06 baru. |
| 1.2 | 16 Desember 2026 | Telaah gap wadah 1.2.1 (DOC-25 §5): usulan SA untuk OQ-PRC-01; OQ-PRC-16 dan 17 ditunda ke P2. |
| 1.3 | 16 Desember 2026 | OQ-PRC-06 ditutup (DOC-25 §5 B6). |
| 1.4 | 16 Desember 2026 | OQ-PRC-02 dan OQ-PRC-19 sebagian terjawab (DOC-25 TA-12, TA-10b). |
| 1.5 | 16 Desember 2026 | OQ-PRC-01 ditutup: voucher alokasi antar-PT otomatis (DOC-25 TA-08). |
| 1.6 | 16 Desember 2026 | X-02, X-05, X-07 diselaraskan; OQ-PRC-10 ditutup (audit 16 Des 2026). |
| 1.7 | 17 Desember 2026 | OQ-PRC-08, 12, 13, 14, 15 ditutup; X-05 dan OQ-PRC-02 (level RAB, usulan) (DOC-14 §3.70). |
| 1.8 | 17 Desember 2026 | OQ-PRC-02 ditutup; X-05 diputuskan (DOC-14 §3.71). |
| 1.9 | 26 Desember 2026 | X-05 dan OQ-PRC-02: alasan wajib saat melebihi RAB (DOC-25 K34; DOC-14 §3.84). |
| 1.10 | 31 Desember 2026 | OQ-PRC-06: barang di atas batas yang sudah dibayar staf diperingatkan (DOC-25 K85). |
| 1.11 | 31 Desember 2026 | OQ-PRC-04: format nomor diputuskan tim proyek (DOC-25 K98). |
