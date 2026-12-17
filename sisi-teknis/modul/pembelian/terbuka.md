# Terbuka: Pembelian (M14)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/pembelian/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Singkatan PR dipakai untuk dua hal di dokumen sumber. Di file ini **MR** berarti permintaan pembelian (label layar "Purchase Request") dan **PR** berarti Purchase Receipt.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **OQ-WF-01, OQ-WF-02: persetujuan disimpan di `DOCUMENT_APPROVAL` yang ada, atau di modul workflow DOC-24 (`WORKFLOW_*`)?** `DOCUMENT_APPROVAL.document_type` memuat MR dan PO, tetapi tidak memuat belanja langsung sebagai jenis tersendiri, dan tabel aturannya tidak ada (DOC-24 WF-GAP-02, WF-GAP-11) | Langkah setuju dan tolak untuk MR, PO, dan belanja langsung; Approval Inbox | M4, paling lambat M14 | Product Owner, System Analyst, Engineering Lead |
| 2 | **OQ-WF-07:** siapa boleh membatalkan MR dan PO yang sudah disetujui, dan apakah pembatalannya perlu persetujuan? | Aksi Cancel pada MR dan PO yang sudah disetujui | M14 | Finance, Operasional |
| 3 | **TA-14, OQ-WF-09, TA-09:** role apa yang dipakai SPV pengaju, apakah langkah DBO berlaku untuk pengajuan HO tanpa BU/project, dan apa daftar jenis biayanya? | Rute jenis biaya di SCR-52 (SPV, lalu DBO). Rute barang tidak tertahan. Rinciannya di [terbuka.md M17](../spk-pengeluaran/terbuka.md#1-keputusan-yang-memblokir) | M17 | Finance, HR/Organisasi |

Form, validasi, dan jurnal tidak berubah dengan pilihan nomor 1. Buat langkah persetujuan di belakang satu antarmuka, supaya penyimpanannya bisa diganti.

| Dokumen | Langkah persetujuan, sama di kedua model |
|---|---|
| MR | PM |
| PO di bawah Rp 5.000.000 (CFG-PU10) | SPV Procurement |
| PO mulai Rp 5.000.000 | SPV Procurement, lalu Kepala Procurement |
| Belanja langsung, barang | Kepala Procurement |
| Belanja langsung, jenis biaya | SPV pengaju, lalu DBO (nomor 3) |

## 2. Ketergantungan antar-milestone

**4. Enam kebutuhan mengubah dokumen M14, tetapi tercatat di M17 yang diblokir.** DOC-12 §9 menaruh FR-PU-016–031 di M17. Lima di antara yang berikut berprioritas P0, dan FR-PU-001, FR-PU-004, serta FR-PU-008 di M14 sudah merujuk sebagian darinya.

| Kebutuhan | Yang berubah di M12–M14 | Bila menunggu M17 |
|---|---|---|
| FR-PU-016 tracking cabang | Status kirim pada PO, aksi Di Vendor dan Delivery, laporan RPT-OPS-20 | Cabang tidak bisa melihat status pesanan |
| FR-PU-017 foto ber-watermark | Unggah foto di PR; foto tanpa watermark ditolak (AC-PU-017b) | Foto wajib, tanpa pemeriksaan watermark |
| FR-PU-018 pemasok perorangan | Pemasok dengan KTP, tanpa NPWP badan | PO material alam tidak punya aturan pihak |
| FR-PU-019 harga beli per kota | `ITEM_PRICE` belum punya kota; sumber harga default di PO | Harga diambil dari price list tanpa kota |
| FR-PU-020 nomor MR dan PO | Seri nomor kedua dokumen (nomor 11) | Nomor lama dipakai, lalu berganti di tengah tahun |
| FR-PU-030 peringatan RAB (P1) | Peringatan di MR dan PO | Belum ada entitas anggaran (DOC-25 HD-10) |

**Saran:** pindahkan FR-PU-018 dan master harga FR-PU-019 ke M12, serta FR-PU-016, 017, dan 020 ke M14. Tidak satu pun butir bertanda M17 di DOC-12 §11 menyangkut kelima kebutuhan ini. **Default sementara:** sediakan kolom `dispatch_status` di PO (DOC-20 §4.6A, usulan), wajibkan foto di PR, dan pasang watermark setelah metodenya dipilih.

**5. Pembayaran pemasok menurut kebutuhan harus lewat Voucher Pengeluaran, padahal itu baru ada di M17.** FR-PU-012 dan FR-PU-013 (15 Des 2026) mewajibkan Voucher Pengeluaran yang sudah diotorisasi. FD-37 langkah 5 dan R-37.6 masih membayar penggantian langsung lewat Payment Entry. **Default sementara:** M14 selesai sampai Purchase Invoice terverifikasi. Payment Entry memakai verifikasi R-33.7 dan persetujuan FD-09. Sediakan tempat untuk rujukan voucher, tetapi jangan mewajibkannya sebelum M17.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 6 | Penyetuju MR dan cakupannya | DOC-18 FR-PU-002, DOC-09 R-36.2, DOC-24 WFT-02 (15 Des 2026): PM, semua nilai, tanpa tingkat lain. WFT-02: scope PT dan Project | DOC-10 CFG-PU02 "juga ambang persetujuan MR"; AC-PU-002b: Kepala BU atau pemegang izin per PT; AC-PU-002c dan OPS-SOD-01: ada langkah DBO lalu langkah berikutnya; DOC-18 §3.1: hak transaksi per PT, tidak dibatasi per project | Satu langkah PM tanpa ambang. MR yang diajukan DBO tetap menunggu PM, karena langkah DBO tidak ada lagi. PM hanya menyetujui project yang ditugaskan kepadanya |
| 7 | Tingkat persetujuan PO | DOC-26 M-05, FR-PU-006, R-36.4, WFT-03 (15 Des 2026): dua tingkat, berhenti di Kepala Procurement | AC-PU-006d dan US-PU-006 di DOC-03, DOC-02 (daftar FR-PU-006), DOC-04: tingkat ketiga Dirut di atas CFG-PU07 | Dua tingkat. Jangan jalankan AC-PU-006d. Nilai tepat Rp 5.000.000 naik ke Kepala Procurement (BR-OPS-033) |
| 8 | DP untuk material | DOC-26 M-06, CFG-PU12, FR-PU-007, OPS-VAL-041 (15 Des 2026): PO material tanpa DP; uang muka hanya untuk SPK | AC-PU-004a (DP30-NET30), AC-PU-007a–b, dan R-36.9 ("PO dengan DP tetap: DP, barang datang, pelunasan") | Tolak syarat bayar ber-DP pada PO (OPS-VAL-041). Uang muka dan akun 1160/1161 dikerjakan bersama SPK di M17 |
| 9 | PO mana yang boleh ditagih sebelum barang datang | DOC-18 §5.3 (diagram) dan DOC-26 §2: hanya CBD | FR-PU-010, R-36.9, CFG-PU03, SOP-29 langkah 10 (11 Des 2026): semua PO tanpa DP. Sejak 15 Des 2026 semua PO material tanpa DP, jadi CFG-PU03 = Ya tidak lagi menahan PI mana pun | Hanya PO ber-termin CBD. PO lain tetap wajib PR lebih dulu (OPS-VAL-025) |
| 10 | Siapa yang mencatat PR | DOC-09 FD-36: `STOCK_USER` saja. DOC-19 §8: staf Purchasing, staf dan kepala gudang | DOC-18 §3.3 dan DOC-10: ditambah SPV Procurement. DOC-18 §3.4, SOP-29, DOC-26 M-08 (15 Des 2026): ditambah QC dan Admin Logistik | Gabungan DOC-18 §3.3 dan §3.4, diatur lewat permission. CFG-PU09 = Ya (7 Des 2026) membolehkan pembuat PO menerima barangnya sendiri, padahal foto M-08 dibuat untuk mencegah belanja fiktif. Tanyakan ulang nilainya |
| 11 | Nomor MR dan PO, dan PO tanpa MR | CFG-PU05, FR-PU-020 (15 Des 2026): MR `{###}/{MM}/PR/{kode cabang}/{FY}`, nomor PO diturunkan dari nomor MR. Format final **Perlu konfirmasi** (OQ-PRC-04) | AC-PU-001a: `MR/2026/#####`. Contoh `001/7/PR/GKJ/2026` memakai bulan `7`, bukan `07`. FR-PU-004 dan CFG-PU01 membolehkan PO tanpa MR sampai Rp 500.000, sehingga tidak ada nomor MR yang bisa diturunkan | Simpan pola di `NUMBERING_SERIES`, bukan di kode. PO tanpa MR memakai seri `PO/{FY}/{#####}` (DOC-19 §7). Nomor tidak bisa diubah manual (DOC-25 B3) |
| 12 | Isi MR | FR-PU-001: jenis Pembelian Material, SPK, atau Transfer. DOC-26 OQ-PRC-12: Form PR tidak punya harga, "PR tanpa nilai" | DOC-20: `PURCHASE`, `TRANSFER`, `ISSUE`, tanpa SPK (baru usulan terpisah `request_type`). FD-36 langkah 1: Pembelian atau Transfer. SOP-29 langkah 1 meminta perkiraan nilai | `PURCHASE` dan `TRANSFER` di M14, SPK menyusul di M17. Perkiraan harga opsional |
| 13 | Prioritas penawaran pemasok | FR-PU-003: **P0** sejak 15 Des 2026 | FD-36 langkah 3 dan daftar layar, AC-PU-003a–b, DOC-02, DOC-04: P1 | Bangun di M14 sebagai P0. Evaluasi berbobot dan log negosiasi ditunda (DOC-25 B7) |
| 14 | Rute belanja langsung | DOC-24 WFT-05, DOC-25 B6a dan K4 (16 Des 2026): barang disetujui Kepala Procurement dan dibatasi CFG-PU02; jenis biaya disetujui SPV lalu DBO, tanpa batas nominal | FD-37 langkah 3: Kepala Procurement untuk semua, padahal bagian Tujuan sudah membedakan jenisnya. R-37.3 mewajibkan penyetuju memegang `direct_purchase.approve`, yang tidak dipegang SPV mana pun. AC-PU-005b menolak PI Rp 800.000 tanpa PO tanpa menyebut jenisnya | Ikuti 16 Des 2026. Di M14 hanya jenis barang yang dibuka. AC-PU-005b dijalankan dengan barang |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 15 | **Vendor "belum terdaftar" (FR-PU-003, OPS-VAL-040) tidak bisa dikenali.** PO dan penawaran wajib `supplier_id`, jadi semua vendor sudah ada di master. Belum ada juga tempat menyimpan alasan pengecualian, pemenang yang ditetapkan Kepala Procurement, dan kota untuk filter. Memblokir atau cukup peringatan masih terbuka (OQ-PRC-15), begitu pula pengisi persetujuan komparasi (OQ-PRC-14) | Anggap "belum terdaftar" = belum pernah punya PO yang disetujui. Blokir bila penawaran kurang dari CFG-PU11 dan tidak ada alasan yang disetujui Kepala Procurement |
| 16 | Satu permission dipakai untuk dua langkah berbeda. `purchase_order.approve` dipegang SPV dan Kepala Procurement; `direct_purchase.approve` dipegang Kepala Procurement dan `APPROVER` (DBO). Pemeriksaan permission saja membuat SPV bisa menyetujui tingkat 2 dan DBO bisa menyetujui barang | Periksa permission **dan** role langkah (`approver_role_code` atau state workflow), serta orang yang berbeda per tingkat (OPS-SOD-02) |
| 17 | Barang yang sudah ditagih dan dibayar (CBD) datang kurang, rusak, atau tidak datang. Tidak ada aturan penyelesaian sisa debit di 2150/2155 | Biarkan sisanya dan tampilkan di RPT-OPS-08. Koreksi lewat PI retur yang merujuk PI asal |
| 18 | Batas CFG-PU02 dihitung per dokumen (DOC-18 §5.4). Belum ada aturan untuk belanja yang dipecah menjadi beberapa nota, dan untuk satu nota yang berisi barang dan biaya | Satu dokumen satu jenis. Tampilkan peringatan bila PT, pemasok, dan tanggal nota sama. Jangan memblokir |
| 19 | Kode yang belum ada:<br>• Permission untuk Close MR dan PO (FR-PU-015, P1). Penjualan punya `sales_order.close`. US-PU-015 menyebut Purchase Manager<br>• Teks pesan OPS-VAL-015–047. OPS-VAL-040 dan OPS-VAL-041 juga belum tercantum di validasi FD-36<br>• CFG-PU11–CFG-PU13 belum ada di daftar parameter SCR-56 (DOC-09 FD-34)<br>• `PAYMENT_TERMS_LINE` tidak bisa membedakan DP, CBD, dan COD, padahal OPS-VAL-041 dan nomor 9 bergantung padanya | Minta kode dan teks ke System Analyst. Tambahkan ketiga parameter ke SCR-56. Tambahkan penanda jenis termin (CBD, COD, TOP, DP) di `PAYMENT_TERMS_TEMPLATE` |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Watermark foto: dibubuhkan kamera aplikasi, atau divalidasi dari metadata foto | Akhir M14 | FR-PU-017 (**Usulan**), DOC-20 §4.6A (**Perlu konfirmasi**) |
| Nomor PO turunan: perluasan `NUMBERING_SERIES`, atau dibentuk layanan PO dari nomor MR. Token yang ada hanya `{PREFIX}`, `{COMPANY}`, `{FY}`, `{YYYY}`, `{MM}`, dan counter; kode cabang dan nomor asal belum ada. DR-OPS-007 tetap berlaku (unik per PT dan seri) | Dokumen pertama di M14 | CFG-G04, CFG-PU05, DOC-06 §9.2 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
