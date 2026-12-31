# Terbuka: Pembelian (M14)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/pembelian/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Singkatan PR dipakai untuk dua hal di dokumen sumber. Di file ini **MR** berarti permintaan pembelian (label layar "Purchase Request") dan **PR** berarti Purchase Receipt.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 20 | Anggaran Proyek (FD-48, FR-PU-032): prioritas **P0 (usulan)**, penyetuju RAB = DBO (DOC-24 WFT-15; diputuskan tim proyek, K98, terbuka untuk koreksi DBO), dan kode `budget.view`, `budget.manage`, `budget.approve` (**Usulan**). DOC-25 K72 sudah mewajibkan dua tab pertama saat go-live | Tidak menahan pembangunan. Yang bisa berubah: penyetuju WFT-15 dan nama kode hak akses | UAT M14 | PM, DBO |

Alur persetujuannya dapat diatur ulang admin di SCR-59. Isi awalnya:

| Dokumen | Langkah persetujuan |
|---|---|
| MR project | PM |
| MR departemen HO | SPV departemen, lalu Manager departemen |
| PO di bawah Rp 5.000.000 (CFG-PU10) | SPV Procurement |
| PO mulai Rp 5.000.000 | SPV Procurement, lalu Kepala Procurement |
| Belanja langsung, barang | Kepala Procurement |
| Belanja langsung, jenis biaya | BU/project: SPV atau PM, lalu DBO. HO: SPV, lalu Manager departemen |
| RAB dan revisinya | DBO, bukan pengaju (WFT-15) |

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Persetujuan memakai modul workflow DOC-24: WFT-02, WFT-03, WFT-05 (K5). Tabel `WORKFLOW_*` sudah ada di DOC-06 §5.4A, dan `DOCUMENT_APPROVAL` dihapus dari DOC-20 (K50) | Tidak ada |
| 2 | **Tolak** = sebelum disetujui, kembali ke pembuat. **Batal** = setelah disetujui: pembuat mengajukan dengan alasan, penyetuju terakhir menyetujui. Ditolak bila sudah ada dokumen turunan; sisanya ditutup atau barangnya diretur (OQ-WF-07, K9) | State Pending Cancellation di DOC-24 §7.1. PO atau MR hasil Cancel tidak dihapus |
| 3 | Master Jenis Biaya sudah punya tabel (DOC-20 §4.7C, K94) dan layar SCR-67 (FD-44, K96). Daftar awalnya dipakai (K98; TA-09) | Contoh bukti tiap jenis biaya dikumpulkan dari Finance dan Accounting |
| 11 | Nomor MR `001/7/PR/ABC/2026`; nomor PO mengikuti nomor MR dengan akhiran, mis. `001/7/PO/ABC/2026-1`. PO tanpa MR memakai seri sendiri, mis. `L001/7/PO/ABC/2026` (K90). Urutannya per PT dan cabang, mulai ulang tiap tahun buku (OQ-PRC-04). Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Polanya di `NUMBERING_SERIES`, memakai `{SOURCE}` dan `{BRANCH}` (VN-009, VN-010). Nomor unik per PT (DR-OPS-007) |
| 14 | Belanja langsung barang disetujui pemegang `PURCHASE_MANAGER`; jenis biaya disetujui `DEPT_SUPERVISOR`, lalu `BU_APPROVER` (DBO) atau `DEPT_MANAGER` (K7, K77; DOC-18 §3.3–§3.4) | Periksa role langkahnya juga (nomor 16) |

## 2. Ketergantungan antar-milestone

**4. Enam kebutuhan mengubah dokumen M14, tetapi tercatat di M17.** DOC-12 §9 menaruh FR-PU-016–031 di M17. Lima di antaranya berprioritas P0: FR-PU-016 sampai FR-PU-020. Nomor MR dan PO (FR-PU-020) sudah diputuskan (nomor 11) dan harus jadi sejak dokumen pertama di M14. Selain itu, FR-PU-001, FR-PU-004, serta FR-PU-008 di M14 sudah merujuk sebagian darinya.

| Kebutuhan | Yang berubah di M12–M14 | Bila menunggu M17 |
|---|---|---|
| FR-PU-016 tracking cabang | Status kirim pada PO, aksi Di Vendor dan Delivery, laporan RPT-OPS-20 | Cabang tidak bisa melihat status pesanan |
| FR-PU-017 foto ber-watermark | Unggah foto di PR; foto tanpa watermark ditolak (AC-PU-017b) | Foto wajib, tanpa pemeriksaan watermark |
| FR-PU-018 pemasok perorangan | Pemasok dengan KTP, tanpa NPWP badan | PO material alam tidak punya aturan pihak |
| FR-PU-019 harga beli per kota | `ITEM_PRICE` belum punya kota; sumber harga default di PO | Harga diambil dari price list tanpa kota |
| FR-PU-030 peringatan RAB (P1) | Peringatan dan alasan di MR dan PO | Tabelnya sudah ada (DOC-20 §4.6B). Menyusul bersama tab Sisa dan Kelebihan di SCR-74 (DOC-25 K72) |

**Saran:** pindahkan FR-PU-018 dan master harga FR-PU-019 ke M12, serta FR-PU-016, 017, dan 020 ke M14. Kategori pekerjaan tetap wajib diisi di baris MR dan PO project properti sejak M14 (DR-OPS-052), supaya pemakaiannya terhitung saat tab Sisa jadi. **Default sementara:** sediakan kolom `dispatch_status` di PO (DOC-20 §4.6A, usulan), wajibkan foto di PR, dan pasang watermark setelah metodenya dipilih.

**5. Pembayaran pemasok harus lewat Voucher Pengeluaran, yang tercatat di M17.** FR-PU-012 dan FR-PU-013 mewajibkan Voucher Pengeluaran yang sudah diotorisasi, dan OPS-VAL-050 menolak pembayaran tanpa itu. Layar voucher (SCR-66) dan Jenis Biaya (SCR-67) sudah dirancang dan dibutuhkan untuk go-live (DOC-25 K96). Sejak 31 Des 2026 DOC-12 §9 membolehkannya dibangun; yang ditahan di M17 hanya SPK.

**Saran:** kerjakan FD-43 dan FD-44 bersama atau tepat setelah M14. **Default sementara:** M14 selesai sampai Purchase Invoice terverifikasi. Penggantian belanja langsung dan rute jenis biaya diuji setelah FD-43 dan FD-44 jadi.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68 dan §3.69).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 6 | Cakupan PM sebagai penyetuju MR | Sudah seragam (17 Des 2026): semua MR disetujui PM, tanpa ambang nilai (FR-PU-002, AC-PU-002b) | DOC-24 WFT-02: scope PT dan Project. DOC-18 §3.1: hak transaksi per PT, tidak dibatasi per project | PM hanya menyetujui project yang ditugaskan kepadanya. MR dari DBO tetap menunggu PM, karena alur MR tidak punya langkah DBO |
| 12 | Isi MR | FR-PU-001: jenis Pembelian Material, SPK, atau Transfer. Perkiraan harga ada, terisi dari harga beli terakhir, tidak wajib (17 Des 2026, DOC-25 K15) | DOC-20: `PURCHASE`, `TRANSFER`, `ISSUE`, tanpa SPK (baru usulan terpisah `request_type`). FD-36 langkah 1: Pembelian atau Transfer. SOP-29 langkah 1 meminta perkiraan nilai | `PURCHASE` dan `TRANSFER` di M14, SPK menyusul di M17, setelah go-live (DOC-25 K66) |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 15 | **Vendor "belum terdaftar" (FR-PU-003, OPS-VAL-040) tidak bisa dikenali.** PO dan penawaran wajib `supplier_id`, jadi semua vendor sudah ada di master. Belum ada juga tempat menyimpan alasan pengecualian, pemenang yang ditetapkan Kepala Procurement, dan kota untuk filter. Aturannya sudah dijawab 17 Des 2026 (DOC-25 K15): material alam dari warga dikecualikan, alasan lain dari daftar yang dapat ditambah user dan disetujui Kepala Procurement, tanpa itu PO ditolak. Form komparasi cukup lampiran | Anggap "belum terdaftar" = belum pernah punya PO yang disetujui. Blokir bila penawaran kurang dari CFG-PU11 dan tidak ada alasan yang disetujui Kepala Procurement. Buat daftar alasan sebagai master kecil |
| 16 | Satu permission dipakai untuk dua langkah berbeda. `purchase_order.approve` dipegang SPV dan Kepala Procurement; `direct_purchase.approve` dipegang Kepala Procurement, `BU_APPROVER` (DBO), `DEPT_SUPERVISOR`, dan `DEPT_MANAGER`. Pemeriksaan permission saja membuat SPV bisa menyetujui tingkat 2 dan DBO bisa menyetujui barang | Periksa permission **dan** role langkah (`approver_role_code` atau state workflow), serta orang yang berbeda per tingkat (OPS-SOD-02) |
| 17 | Barang yang sudah ditagih dan dibayar (CBD) datang kurang, rusak, atau tidak datang. Tidak ada aturan penyelesaian sisa debit di 2150/2155 | Biarkan sisanya dan tampilkan di RPT-OPS-08. Koreksi lewat PI retur yang merujuk PI asal |
| 18 | Batas CFG-PU02 dihitung per dokumen (DOC-18 §5.4). Belanja yang dipecah menjadi beberapa nota sekarang ditandai di laporan bulanan RPT-OPS-26, tidak ditahan (DOC-25 K85, cara kerjanya **Usulan**). Satu nota yang berisi barang dan biaya belum punya aturan | Satu dokumen satu jenis. Nota campuran dimasukkan sebagai dua dokumen |
| 19 | Kode yang belum ada:<br>• Permission untuk Close MR dan PO (FR-PU-015, P1). Penjualan punya `sales_order.close`. US-PU-015 menyebut Purchase Manager<br>• Teks pesan OPS-VAL-015–047 dan OPS-VAL-054. OPS-VAL-040 dan OPS-VAL-041 juga belum tercantum di validasi FD-36<br>• `PAYMENT_TERMS_LINE.line_type` hanya untuk penjualan unit (KEEP, BOOKING, DP, INSTALLMENT, SETTLEMENT), jadi termin beli CBD dan COD belum bisa dibedakan, padahal OPS-VAL-041 dan aturan faktur CBD (R-36.9) bergantung padanya | Minta kode dan teks ke System Analyst. Tambahkan penanda jenis termin (CBD, COD, TOP, DP) di `PAYMENT_TERMS_TEMPLATE` |
| 21 | File RAB resmi per proyek, dijumlahkan ke delapan kategori, paling lambat 19 Februari 2027 (DOC-25 K47, K72). Tanpa itu RAB tidak dapat diajukan | Uji SCR-74 memakai data contoh. Kategori di baris MR dan PO tetap wajib |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Watermark foto: dibubuhkan kamera aplikasi, atau divalidasi dari metadata foto | Akhir M14 | FR-PU-017 (**Usulan**), DOC-20 §4.6A (**Perlu konfirmasi**) |
| Bentuk tabel RAB (`BUDGET_*`) dan kolom `over_limit_reason`. Usulannya dipakai mulai sekarang; koreksi Tech Lead diterima sampai desain dikunci | 15 Januari 2027 | DOC-20 §4.6B, DR-OPS-052, DR-OPS-064; DOC-25 K98 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
