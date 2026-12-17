# Terbuka: Pembelian (M14)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/pembelian/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Singkatan PR dipakai untuk dua hal di dokumen sumber. Di file ini **MR** berarti permintaan pembelian (label layar "Purchase Request") dan **PR** berarti Purchase Receipt.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 3 | **TA-09:** apa daftar jenis biaya, akun defaultnya, dan bukti wajibnya? Penyetujunya sudah dijawab 17 Des 2026 (DOC-25 K7): BU/project = SPV atau PM, lalu DBO; HO = SPV, lalu Manager departemen | Master Jenis Biaya di SCR-52. Rute barang tidak tertahan. Rinciannya di [terbuka.md M17](../spk-pengeluaran/terbuka.md#1-keputusan-yang-memblokir) | M17 | Finance |

Alur persetujuannya dapat diatur ulang lewat modul workflow. Isi awalnya:

| Dokumen | Langkah persetujuan |
|---|---|
| MR project | PM |
| MR departemen HO | SPV departemen, lalu Manager departemen |
| PO di bawah Rp 5.000.000 (CFG-PU10) | SPV Procurement |
| PO mulai Rp 5.000.000 | SPV Procurement, lalu Kepala Procurement |
| Belanja langsung, barang | Kepala Procurement |
| Belanja langsung, jenis biaya | BU/project: SPV atau PM, lalu DBO. HO: SPV, lalu Manager departemen |

### Sudah dijawab (17 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Persetujuan memakai modul workflow DOC-24: WFT-02, WFT-03, WFT-05 (K5). `DOCUMENT_APPROVAL` tidak dibangun | Masukkan tabel `WORKFLOW_*` ([DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) §11) ke ERD |
| 2 | **Tolak** = sebelum disetujui, kembali ke pembuat. **Batal** = setelah disetujui: pembuat mengajukan dengan alasan, penyetuju terakhir menyetujui. Ditolak bila sudah ada dokumen turunan; sisanya ditutup atau barangnya diretur (OQ-WF-07, K9) | State Pending Cancellation di DOC-24 §7.1. PO atau MR hasil Cancel tidak dihapus |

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

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68 dan §3.69).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 6 | Cakupan PM sebagai penyetuju MR | Sudah seragam (17 Des 2026): semua MR disetujui PM, tanpa ambang nilai (FR-PU-002, AC-PU-002b) | DOC-24 WFT-02: scope PT dan Project. DOC-18 §3.1: hak transaksi per PT, tidak dibatasi per project | PM hanya menyetujui project yang ditugaskan kepadanya. MR dari DBO tetap menunggu PM, karena alur MR tidak punya langkah DBO |
| 11 | Format nomor MR dan PO, dan PO tanpa MR | CFG-PU05, FR-PU-020: MR `{###}/{MM}/PR/{kode cabang}/{FY}`, nomor PO diturunkan dari nomor MR. Format final **Perlu konfirmasi** (OQ-PRC-04). Contohnya memakai bulan `7`, bukan `07` | FR-PU-004 dan CFG-PU01 membolehkan PO tanpa MR sampai Rp 500.000, sehingga tidak ada nomor MR yang bisa diturunkan | Simpan pola di `NUMBERING_SERIES`, bukan di kode. PO tanpa MR memakai seri `PO/{FY}/{#####}` (DOC-19 §7). Nomor tidak bisa diubah manual (DOC-25 B3) |
| 12 | Isi MR | FR-PU-001: jenis Pembelian Material, SPK, atau Transfer. Perkiraan harga ada, terisi dari harga beli terakhir, tidak wajib (17 Des 2026, DOC-25 K15) | DOC-20: `PURCHASE`, `TRANSFER`, `ISSUE`, tanpa SPK (baru usulan terpisah `request_type`). FD-36 langkah 1: Pembelian atau Transfer. SOP-29 langkah 1 meminta perkiraan nilai | `PURCHASE` dan `TRANSFER` di M14, SPK menyusul di M17 |
| 14 | Hak setuju belanja langsung jenis biaya | Sudah seragam (17 Des 2026): barang disetujui Kepala Procurement; jenis biaya disetujui SPV lalu DBO (FD-37, WFT-05) | R-37.3 mewajibkan `direct_purchase.approve`. Role `DEPT_SUPERVISOR` dan `DEPT_MANAGER` (DOC-25 K7) belum ada di matriks permission | Di M14 hanya jenis barang yang dibuka |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 15 | **Vendor "belum terdaftar" (FR-PU-003, OPS-VAL-040) tidak bisa dikenali.** PO dan penawaran wajib `supplier_id`, jadi semua vendor sudah ada di master. Belum ada juga tempat menyimpan alasan pengecualian, pemenang yang ditetapkan Kepala Procurement, dan kota untuk filter. Aturannya sudah dijawab 17 Des 2026 (DOC-25 K15): material alam dari warga dikecualikan, alasan lain dari daftar yang dapat ditambah user dan disetujui Kepala Procurement, tanpa itu PO ditolak. Form komparasi cukup lampiran | Anggap "belum terdaftar" = belum pernah punya PO yang disetujui. Blokir bila penawaran kurang dari CFG-PU11 dan tidak ada alasan yang disetujui Kepala Procurement. Buat daftar alasan sebagai master kecil |
| 16 | Satu permission dipakai untuk dua langkah berbeda. `purchase_order.approve` dipegang SPV dan Kepala Procurement; `direct_purchase.approve` dipegang Kepala Procurement dan `APPROVER` (DBO). Pemeriksaan permission saja membuat SPV bisa menyetujui tingkat 2 dan DBO bisa menyetujui barang | Periksa permission **dan** role langkah (`approver_role_code` atau state workflow), serta orang yang berbeda per tingkat (OPS-SOD-02) |
| 17 | Barang yang sudah ditagih dan dibayar (CBD) datang kurang, rusak, atau tidak datang. Tidak ada aturan penyelesaian sisa debit di 2150/2155 | Biarkan sisanya dan tampilkan di RPT-OPS-08. Koreksi lewat PI retur yang merujuk PI asal |
| 18 | Batas CFG-PU02 dihitung per dokumen (DOC-18 §5.4). Belum ada aturan untuk belanja yang dipecah menjadi beberapa nota, dan untuk satu nota yang berisi barang dan biaya | Satu dokumen satu jenis. Tampilkan peringatan bila PT, pemasok, dan tanggal nota sama. Jangan memblokir |
| 19 | Kode yang belum ada:<br>• Permission untuk Close MR dan PO (FR-PU-015, P1). Penjualan punya `sales_order.close`. US-PU-015 menyebut Purchase Manager<br>• Teks pesan OPS-VAL-015–047. OPS-VAL-040 dan OPS-VAL-041 juga belum tercantum di validasi FD-36<br>• `PAYMENT_TERMS_LINE` tidak bisa membedakan DP, CBD, dan COD, padahal OPS-VAL-041 dan aturan faktur CBD (R-36.9) bergantung padanya | Minta kode dan teks ke System Analyst. Tambahkan penanda jenis termin (CBD, COD, TOP, DP) di `PAYMENT_TERMS_TEMPLATE` |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Watermark foto: dibubuhkan kamera aplikasi, atau divalidasi dari metadata foto | Akhir M14 | FR-PU-017 (**Usulan**), DOC-20 §4.6A (**Perlu konfirmasi**) |
| Nomor PO turunan: perluasan `NUMBERING_SERIES`, atau dibentuk layanan PO dari nomor MR. Token yang ada hanya `{PREFIX}`, `{COMPANY}`, `{FY}`, `{YYYY}`, `{MM}`, dan counter; kode cabang dan nomor asal belum ada. DR-OPS-007 tetap berlaku (unik per PT dan seri) | Dokumen pertama di M14 | CFG-G04, CFG-PU05, DOC-06 §9.2 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
