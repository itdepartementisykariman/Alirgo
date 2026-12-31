# Gambaran Sistem ERP: Terdiri dari Apa dan Bagaimana Cara Kerjanya

_Diperbarui 25 Desember 2026 · berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18. Bagian SPK diperbarui 29 Desember 2026 (K66), dan tutup tahun 30 Desember 2026 (K78)_

## Intinya

- Sistem ERP grup (Alirgo) adalah satu aplikasi web yang dibangun sendiri. Sampai go-live 29 Maret 2027 isinya Finance & Accounting, Procurement, Sales, dan Inventory untuk kebutuhan Isykariman (K29), ditambah penjualan unit properti (K30). Penjualan barang (toko) ditunda sampai setelah go-live (K35).
- Isykariman Group adalah satu tenant dengan database PostgreSQL sendiri (K28). Semua PT ada di dalamnya. Buku tiap PT terpisah, tetapi daftar akunnya satu untuk seluruh grup (D-ORG-13).
- Setiap transaksi membawa PT dan project. Dari situ laporan bisa dilihat per PT, project, BU, atau grup.
- Dokumen yang berdampak uang (penerimaan barang, surat jalan, faktur, pembayaran) langsung membuat jurnal. Jurnal yang sudah diposting tidak bisa diubah; koreksinya lewat jurnal pembalik.
- Semua persetujuan berjalan di satu modul workflow dan masuk ke satu kotak, Approval Inbox (K5).
- Fase development hanya membangun wadahnya. Daftar akun final, saldo awal, dan daftar PT dikumpulkan setelah fase development (K17).

> **Catatan:** Penjualan unit properti ikut go-live 29 Maret 2027 bersama empat modul di atas (K30, 25 Desember 2026). Bagian properti lain, seperti site plan, RAB rinci, HPP per unit, dan serah terima, menyusul. Konfirmasi manajemen atas K30 dan K35 belum tercatat (**Perlu konfirmasi**). Penjualan unit memakai skema syariah, sehingga tidak ada KPR.

## 1. Sistem ini terdiri dari apa

Bayangkan satu gedung kantor dengan satu ruang arsip bersama.

| Bagian | Artinya bagi pengguna |
|---|---|
| Aplikasi di browser | Meja kerja dan formulir. Menu menyesuaikan role pengguna. Bahasa bisa Indonesia atau Inggris (SOP-33) |
| Satu aplikasi inti | Semua bagian kantor di satu gedung: Accounting, Kas & Bank, Penjualan, Pembelian, Persediaan, master data |
| Database PostgreSQL, satu per tenant | Ruang arsip seluruh PT Isykariman. Perusahaan lain yang kelak memakai Alirgo punya ruang arsip sendiri (K28) |
| Pekerjaan terjadwal | Pekerjaan berat berjalan di belakang layar, misalnya menghitung ulang nilai stok |
| Jejak audit | Setiap perubahan penting tercatat: siapa, kapan, nilai sebelum dan sesudah |

ERPNext dan Odoo dipakai sebagai **acuan perilaku** standar industri, bukan produk yang dipasang (D-ORG-10).

## 2. Lingkup sampai go-live 29 Maret 2027

| Status | Isi |
|---|---|
| **Ditetapkan** ikut go-live (K29) | Finance & Accounting (jurnal, kas & bank, rekonsiliasi bank, tutup buku, laporan keuangan, laporan arus kas aktual K13), Procurement (Purchase Request, PO, penerimaan barang, tagihan vendor, Voucher Pengeluaran, belanja langsung), Sales (penjualan unit properti; faktur dan penerimaan dicatat Accounting dan Finance), Inventory (gudang, mutasi, opname, nilai stok). Ditambah fondasinya: pengguna, role, hak akses, penomoran, workflow, multi-bahasa, impor dan ekspor |
| **Ditetapkan** ikut go-live | Kontrol RAB per project per kategori pekerjaan; melebihi RAB diperingatkan dan wajib diberi alasan, tetapi tidak diblokir (K21, K34) |
| **Ditetapkan** ikut go-live (K30), konfirmasi manajemen belum tercatat | Penjualan unit properti: persetujuan proyek, unit, keep dan booking, PPJB, jadwal bayar, penerimaan, pembatalan |
| Tidak ikut go-live (K1, K24) | Pencatatan dan setoran PPh/BPJS oleh sistem (dijurnal manual, kecuali pajak yang dipotong dari kontraktor, K48), master kontrak, register aset tetap dan penyusutan otomatis, fitur uang muka pelanggan untuk penjualan barang |
| Setelah go-live (K35), konfirmasi manajemen belum tercatat | Penjualan barang (toko): penawaran, pesanan, surat jalan, retur jual, batas kredit, penjualan kounter. Tempatnya di database sudah disiapkan, layarnya belum dibuat |
| Setelah go-live (K66), menunggu keputusan PM | Pembuatan SPK kontraktor di sistem: verifikasi vendor, termin, opname, addendum, dan BAST. Pembayaran kontraktornya tetap lewat sistem sejak go-live |
| Setelah go-live (K29) | Aplikasi kasir (POS), HR/payroll, CRM, manufaktur, modul project untuk tugas dan timesheet. Integrasi ringkasan payroll dan kasir gym tidak ikut ditunda |

## 3. Menu dan pemakainya

Ada 10 menu utama (DOC-22 §A). Menu yang tidak diizinkan untuk role seseorang tidak tampil.

| Menu | Isinya | Dipakai terutama oleh |
|---|---|---|
| Home | Dashboard grup, Approval Inbox | Semua pengguna |
| Sales | Penjualan unit properti, pintasan faktur dan pembayaran, pelanggan, daftar harga. Penawaran, pesanan, dan surat jalan menyusul setelah go-live (K35) | Staf penjualan, Supervisor Lokasi, DBO |
| Purchasing | Purchase Request, PO, penerimaan barang, belanja langsung, pintasan tagihan dan pembayaran, pemasok | Pemohon di cabang, Procurement, PM |
| Inventory | Mutasi stok, opname, laporan dan nilai stok, barang, gudang | Gudang |
| Accounting | Voucher jurnal, faktur penjualan dan pembelian, pembayaran, impor saldo awal, tutup periode | Accounting, Controller, Finance |
| Cash & Bank | Rekening bank, rekening koran dan pencocokan, rekonsiliasi | Finance HO |
| Reports | Buku besar, neraca saldo, laba rugi, neraca, laporan berjenjang, laporan stok | Manajemen, Accounting, auditor |
| Integration | Pemantauan dan pencocokan kiriman dari modul atau sistem lain | Finance Administrator, Controller |
| Settings | Struktur organisasi, penugasan PT ke project, parameter grup, daftar akun, aturan persetujuan | Finance Administrator |
| Administration | Pengguna dan role, jejak audit | Admin tenant |

## 4. Alur bisnis utama

**Penjualan barang (setelah go-live, K35).** Faktur barang stok selalu terbit setelah surat jalan, juga bila pelanggan sudah membayar. Uang yang masuk sebelum barang dikirim dicatat sebagai uang muka; pendapatan diakui saat barang dikirim (K22).

```mermaid
flowchart LR
    A["Pesanan penjualan"] --> B["Surat jalan<br/>stok keluar, HPP tercatat"]
    B --> C["Faktur penjualan<br/>piutang"]
    C --> D["Penerimaan uang<br/>dicatat Finance"]
```

**Pembelian material.** Setiap Purchase Request disetujui PM. PO disetujui SPV Procurement, dan PO mulai Rp 5.000.000 dilanjutkan ke Kepala Procurement (DOC-18 §5.3). Vendor baru butuh minimal 3 pembanding.

```mermaid
flowchart TD
    subgraph R1[" "]
        direction LR
        A["Purchase Request<br/>disetujui PM"] --> B["PO<br/>SPV, lalu Kepala Procurement<br/>bila mulai Rp 5 jt"] --> C["Penerimaan barang<br/>bertahap, foto wajib"]
    end
    subgraph R2[" "]
        direction LR
        D["Tagihan vendor<br/>dicocokkan Accounting<br/>dengan PO dan penerimaan"] --> E["Voucher Pengeluaran<br/>diverifikasi Accounting,<br/>diotorisasi Finance"] --> F["Pembayaran<br/>oleh Finance"]
    end
    R1 --> R2
```

| Jalur lain | Aturannya |
|---|---|
| Jasa dan kontraktor (SPK) | Disetujui Kepala Procurement dan Manager Finance; mulai Rp 50.000.000 ditambah Dirut Grup. DBO cukup menandatangani dokumen SPK (**Usulan**, K10). Termin dibayar berdasarkan Opname Progres |
| Pengeluaran tanpa PO | Satu kategori untuk penggantian uang, kas kecil, dan pembayaran rutin (listrik, sewa, setoran pajak), dibedakan oleh jenis biaya. Rp 500.000 hanya perkiraan, tidak memblokir. Penyetuju: staf, lalu SPV, lalu DBO; di HO: SPV, lalu Manager departemen (B6, K4, K7) |
| Barang kecil tanpa PO | Barang sampai batas CFG-PU02 (acuan Rp 500.000) boleh dibeli langsung dengan foto nota, diketahui Kepala Procurement. Di atas itu wajib lewat PO. Bila barangnya sudah telanjur dibayar staf, alasannya wajib diisi (B6a, K85) |
| Uang pribadi karyawan | Tercatat sebagai utang penggantian ke karyawan, lalu diganti lewat Voucher Pengeluaran |

**Gudang dan persediaan.**

- Stok dihitung dari catatan masuk dan keluar, dinilai dengan rata-rata bergerak per barang, gudang, dan project.
- Pemakaian barang dan pindah ke project lain dalam PT yang sama dicatat lewat mutasi stok. Pindah ke PT lain membuat jurnal pasangan di kedua PT secara otomatis; fitur ini menyusul segera setelah go-live (P1, DOC-01 §5.4).
- Opname: petugas gudang menghitung, kepala gudang memeriksa hitungannya, lalu Manager Accounting menyetujui dan memposting (A10).

**Accounting, pembayaran, dan bank.**

- Semua pengeluaran diverifikasi Accounting sebelum dibayar. Staf Finance yang membuat pembayaran. Pembayaran dari voucher yang sudah diotorisasi tidak disetujui ulang (K6).
- Jam 10.00 hanya pengingat; pengajuan sesudahnya tetap diterima (K16).
- Finance HO mengimpor rekening koran, mencocokkan, dan merekonsiliasi semua rekening semua PT. Staf menyiapkan, atasannya menandatangani. Finance BU dan project menjelaskan mutasi yang belum cocok (K25).
- Tutup buku bulanan per PT oleh Controller dengan daftar periksa. Pemeriksaan stok dan dokumen yang belum selesai hanya memberi peringatan (K11). Laba rugi akhir tahun dipindah ke laba ditahan secara otomatis lewat langkah tutup tahun, yang fiturnya menyusul sebelum Desember 2027 (K12, K78).

## 5. Bagaimana data dijaga

| Aturan | Artinya |
|---|---|
| Hak transaksi per PT | Pengguna hanya bisa bertransaksi di PT yang diberikan kepadanya. Staf Finance yang ditugaskan ke BU atau project tertentu dapat dibatasi ke project itu saja; nilai untuk Isykariman: Ya (K26, rinciannya **Usulan**) |
| Hak baca mengikuti pohon | Kepala BU melihat BU-nya ke bawah, tidak ke atas |
| Pemisahan tugas | Pembuat tidak boleh menyetujui dokumennya sendiri. Pengecualian: bila DBO sendiri yang mengajukan, langkah DBO disetujui otomatis dan langkah berikutnya tetap berjalan (D-ORG-19) |
| Tolak dan batal | Tolak = sebelum disetujui, kembali ke pembuat. Batal = setelah disetujui, diajukan dengan alasan dan disetujui penyetuju terakhir. Dokumen tidak dihapus, jurnalnya dibalik (K9) |
| Kiriman ganda aman | Dokumen yang terkirim dua kali hanya tercatat sekali |
| Pesan penolakan jelas | Pesan selalu menyebut alasannya, misalnya project yang tidak ditugaskan ke PT itu pada tanggal tersebut |

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Konfirmasi manajemen atas penjualan unit properti di go-live | **Perlu konfirmasi** | K30 |
| Rincian pembatasan transaksi per project | **Usulan**, menunggu Finance | K26, CFG-P08 |
| Daftar jenis biaya tanpa PO beserta akun dan bukti wajibnya | **Perlu konfirmasi** Finance & Accounting | TA-09 |
| Kode dan nama akun final | Menunggu workshop COA | TA-01 |
| Retensi dan uang muka kontraktor SPK | **Perlu konfirmasi** Finance & Accounting | TA-06 |
| Model kas kecil per cabang | **Ditahan** | TA-18, HD-11 |
| Pengganti penyetuju saat berhalangan | **Perlu konfirmasi** Finance & manajemen | OQ-FIN-26 |

## Kamus singkat

| Istilah | Arti |
|---|---|
| Tenant | Satu pelanggan sistem beserta seluruh datanya. Isykariman Group = satu tenant |
| Purchase Request | Permintaan barang atau jasa dari cabang sebelum dibeli |
| Voucher Pengeluaran | Dokumen internal Finance untuk memeriksa tagihan dan mengizinkan uang keluar |
| SPK | Surat Perintah Kerja untuk jasa atau kontraktor |
| Pencocokan tiga arah | Tagihan vendor dicocokkan dengan PO dan bukti terima sebelum dibayar |
| HPP | Harga pokok barang yang terjual, dicatat saat barang dikirim |
| Rekonsiliasi bank | Mencocokkan catatan sistem dengan rekening koran bank |

Topik struktur grup ada di halaman "Profil Bisnis Isykariman - Versi Ringkas". Alur akuntansi bergambar ada di halaman "Diagram Alur Sistem Akuntansi - Penjelasan Bergambar".

## Sumber

DOC-25 §5.1 (A10, B6, B6a, K1, K4–K7, K9–K13, K16, K17, K21, K22, K24–K30) dan §7; DOC-14 §3.44–§3.80; DOC-22 §A; DOC-18 §5.1–§5.4, §10.2; DOC-13 §1A (D-ORG-10, D-ORG-13, D-ORG-19); DOC-12 §11; DOC-11 SOP-33.
