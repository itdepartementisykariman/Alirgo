# Peta Dokumen DOC Menurut Peran

_Diperbarui 29 Desember 2026 (letak dokumen) · isi berpatokan pada DOC-14 versi 2.73 dan DOC-25 versi 0.18_

## Intinya

- Rancangan ERP Isykariman ditulis di folder `DOC/` repo ERP_Architectures, dari DOC-01 sampai DOC-26. Itulah **sumbernya**. Versi resmi tiap dokumen ada di DOC-14 §1.
- Sejak 29 Desember 2026 isi folder `DOC/` dibagi ke **delapan folder bernomor 00 sampai 07**. Nomor dan nama dokumennya tidak berubah. Letaknya ada di bagian "Dokumen ada di folder mana".
- Keputusan terbaru selalu ada di **DOC-25 §5.1** (K1–K39). Pertanyaan yang belum dijawab ada di DOC-25 §6 dan §7.
- Tidak perlu membaca semuanya. Tabel pertama di bawah menunjukkan dokumen yang perlu dibaca tiap peran.
- Dokumen yang sama juga ada di repo **Alirgo** dengan nama yang lebih mudah dibaca dan nomor DOC yang sama, dipecah per modul. Pembaca bisnis cukup membuka Alirgo.
- Bila isi Alirgo atau halaman Versi Awam berbeda dengan `DOC/`, yang diikuti `DOC/`.

## Mulai dari mana menurut peran

| Peran | Baca dulu | Lalu | File bergambar |
|---|---|---|---|
| Manajemen | DOC-25 §5.1 (keputusan) dan §7 (yang perlu dijawab) | DOC-01 (tujuan dan ruang lingkup), DOC-13 (struktur organisasi), DOC-15 (dashboard grup) | Mockup-Org-Hierarchy-Accounting |
| Finance | DOC-11 SOP-34 (siklus bayar harian), SOP-21, SOP-22 | DOC-23 (review proses Finance), DOC-26 (SPK dan Voucher Pengeluaran), DOC-25 §7 bagian Finance | Kartu Alur Treasury, Kartu Alur P2P |
| Accounting | DOC-25 §5.2 (slot akun usulan), DOC-10 §2.D.1 (COA usulan) | DOC-09 (aturan jurnal dan tutup buku FD-14), DOC-11 SOP-05 sampai SOP-10, DOC-16 §4.2 | Kartu Alur R2R, Mockup-Org-Hierarchy-Accounting |
| Procurement | DOC-26 (notulen meeting 15 Des) | DOC-18 §5.3, §5.3A, §5.4 (pembelian, SPK, belanja langsung), DOC-11 SOP-29 dan SOP-30, DOC-19 (master vendor dan barang) | Kartu Alur P2P |
| Gudang | DOC-11 SOP-31 dan SOP-32 (mutasi stok dan opname) | DOC-18 §5.6 dan §5.7, DOC-19 (barang, satuan, gudang) | Kartu Alur Inventory |
| Sales | DOC-11 SOP-28 (penjualan), SOP-35 (booking fee dan DP properti) | DOC-18 §5.1 dan §5.2 (penjualan dan retur), DOC-25 K19, K22, K24, K30, K31, K33, K35, K36, K38, K39 | Kartu Alur Properti. Kartu Alur O2C untuk penjualan barang, setelah go-live |
| PM implementasi | DOC-25 §2, §3, §3.1, §4 (tugas 1.2.1 dan 1.3.1) | DOC-14 §3 bagian terbaru, Panduan-Review | Peta-Pengetahuan-ERP |
| PM project lapangan | DOC-26 (Purchase Request disetujui PM, tanda tangan SPK) | DOC-11 SOP-29, DOC-18 §5.3A, DOC-25 K21 (kontrol RAB) | Kartu Alur P2P |
| Developer | DOC-12 (urutan baca, aturan emas, butir terbuka §11) | DOC-17, DOC-09, DOC-18, DOC-24, DOC-06 dan DOC-20 | ERD-Viewer, Mockup-Menu-Navigation |

Setiap peran juga punya ringkasan tugas di DOC-11 §3 (Panduan cepat per role). Arti kode seperti FD, SCR, CFG-PU, atau K ada di DOC-21.

> **Catatan:** teknologi pembangunan sistem diganti pada 20–21 Desember 2026. DOC-17 belum diperbarui. Pergantian ini tidak mengubah cara kerja pengguna.

## Dokumen ada di folder mana

| Folder di `DOC/` | Untuk mencari | Dokumen di dalamnya |
|---|---|---|
| `00-Register-dan-Peta` | Versi resmi, arti kode, peta isi dokumen | DOC-14, DOC-21, Panduan-Review, Peta-Pengetahuan-ERP, Peta-Koneksi-Repo |
| `01-Keputusan-dan-Pertanyaan` | Yang sudah diputuskan, yang perlu dijawab, hasil meeting | DOC-23, DOC-25, DOC-26, Daftar-Pertanyaan-per-Pihak, Permintaan-Keputusan-Saldo-Awal-Utang-Piutang, Usulan-Perubahan-WO, file Procurement Pak Yadi |
| `02-Kebutuhan` | Apa yang harus bisa dilakukan sistem | DOC-01, DOC-02, DOC-03, DOC-04, DOC-18 |
| `03-Proses-dan-Alur` | Alur kerja dan diagram | DOC-05, DOC-07, DOC-08. Kartu Alur ada di subfolder `Kartu-Alur` |
| `04-Rancangan-Fungsional` | Layar, menu, hak akses, struktur organisasi | DOC-09, DOC-13, DOC-15, DOC-16, DOC-22, DOC-24, dua Mockup, Usulan-Desain-Voucher-Pengeluaran |
| `05-Model-Data` | Master data dan susunan data | DOC-06, DOC-19, DOC-20, ERD-Viewer |
| `06-Teknis` | Panduan untuk developer | DOC-12, DOC-17, ADR-001 |
| `07-Konfigurasi-dan-SOP` | Langkah kerja dan nilai pengaturan | DOC-10, DOC-11, Daftar-Pengaturan-Master-Dulu |

README (DOC-00) tetap langsung di `DOC/`. File lama yang tidak dipakai lagi ada di folder `Arsip/`, di luar `DOC/`.

## Daftar dokumen DOC

Kolom Folder berisi nomor depan folder di tabel atas.

| Dokumen | Folder | Isinya | Status |
|---|---|---|---|
| **DOC-00** README | — | Pintu masuk folder: file mana untuk kebutuhan apa | Aktif |
| **DOC-01** Kebutuhan bisnis (BRD) | 02 | Tujuan, ruang lingkup Accounting dan operasional, kebutuhan bisnis BREQ, keputusan bisnis | Draft |
| **DOC-02** Kebutuhan sistem Accounting (SRS) | 02 | Apa yang harus dilakukan sistem akuntansi: kebutuhan FR dan aturan bisnis | Draft |
| **DOC-03** User story dan kriteria uji | 02 | Cerita pengguna dan cara mengujinya (Given/When/Then) | Draft |
| **DOC-04** Matriks keterlacakan (RTM) | 02 | Menelusuri kebutuhan ke cerita pengguna, layar, dan data | Draft |
| **DOC-05** Alur proses lama dan baru | 03 | Cara kerja sekarang (As-Is) dan sesudah sistem (To-Be) | Draft; As-Is Finance belum divalidasi |
| **DOC-06** Model data Accounting (ERD) | 05 | Tabel dan aturan penyimpanan data akuntansi | Draft |
| **DOC-07** Diagram sistem lengkap | 03 | Diagram rinci: use case, swimlane, sequence | Draft |
| **DOC-08** Diagram sistem ringkas | 03 | Diagram yang sama, versi ringkas untuk semua pembaca | Draft |
| **DOC-09** Spesifikasi fungsional (FSD) | 04 | Layar, aturan, validasi, role, dan hak akses | Draft |
| **DOC-10** Buku kerja konfigurasi | 07 | Parameter setup, COA usulan, matriks hak akses awal | Draft |
| **DOC-11** SOP dan panduan pengguna | 07 | Langkah kerja SOP-01 sampai SOP-37 dan panduan per role | Draft; SOP-34–37 masih draf |
| **DOC-12** Panduan engineering | 06 | Pintu masuk developer: aturan emas, urutan build, butir terbuka | Draft, siap dibaca developer |
| **DOC-13** Struktur organisasi | 04 | Keputusan D-ORG-01–19: PT, BU, project, rekening, DBO | Disetujui |
| **DOC-14** Register dokumen | 00 | Versi resmi setiap file dan riwayat perubahan | Aktif |
| **DOC-15** Dashboard konsol grup | 04 | Spesifikasi dashboard dan laporan gabungan grup | Disetujui |
| **DOC-16** Penyelarasan mockup | 04 | Contoh struktur BU, project, PT (§4.1) dan COA usulan (§4.2) | Diterapkan |
| **DOC-17** Blueprint dan tech stack | 06 | Arsitektur, teknologi, deployment, risiko teknis | Draft |
| **DOC-18** Kebutuhan modul operasional | 02 | Sales, Purchase, Gudang/Stok, Inventory, termasuk SPK dan Voucher Pengeluaran | Draft, keputusan ditetapkan |
| **DOC-19** Katalog master data | 05 | 51 master data: barang, satuan, pelanggan, pemasok, gudang | Draft |
| **DOC-20** Model data operasional (ERD) | 05 | Tabel modul operasional | Draft |
| **DOC-21** Glosarium dan peta dokumen | 00 | Arti setiap kode ID dan aturan nama file | Aktif |
| **DOC-22** Peta menu dan hak akses | 04 | Pohon menu, fitur per menu, kaitan modul, matriks hak akses | Draft |
| **DOC-23** Review proses Finance & Accounting | 01 | Hasil diskusi Finance 8 Des: kondisi sekarang, masalah, usulan | Discovery, belum disetujui. Status terbaru tiap butir: DOC-25 |
| **DOC-24** Modul workflow persetujuan | 04 | Satu modul persetujuan untuk semua dokumen | Draft; modul dipilih 17 Des (K5) |
| **DOC-25** Keputusan dan pertanyaan terbuka | 01 | Keputusan K1–K39, butir ditahan, pertanyaan per divisi | Siap review |
| **DOC-26** Notulen meeting Procurement 15 Des | 01 | PO dua tingkat, SPK, Voucher Pengeluaran, pertanyaan OQ-PRC | Final notulen |
| UAT Test Scripts | — | Skrip uji coba pengguna | Ditunda, belum dibuat |

## File bergambar di folder DOC

| File | Folder | Isinya | Catatan |
|---|---|---|---|
| Kartu Alur (P2P, O2C, Properti, Inventory, R2R, Treasury) | 03, subfolder `Kartu-Alur` | Enam kartu alur: beli sampai bayar, jual sampai terima uang, penjualan unit properti, persediaan, pembukuan sampai laporan, kas dan bank. Kartu alur gym (GFC) ada di subfolder `GFC` | Buka di browser tanpa internet; perlu `kartu-glosarium.js` di folder yang sama |
| Mockup-Menu-Navigation | 04 | Menu dan layar per role, bisa dilihat "sebagai role" tertentu, bahasa EN/ID | Data simulasi; data role terakhir diselaraskan 16 Des |
| Mockup-Org-Hierarchy-Accounting | 04 | Simulasi dashboard konsol, COA, alur piutang dan utang, jurnal antar-PT | Data simulasi; nama BU dan PT hanya contoh |
| Peta-Pengetahuan-ERP | 00 | Peta isi semua dokumen dan hubungannya; tab untuk mengecek dukungan dokumen per langkah alur | Dibangun otomatis dari dokumen |
| ERD-Viewer | 05 | Model data interaktif: cari tabel dan kolom | Untuk developer dan analis |
| Panduan-Review | 00 | Siapa mereview repo mana, urutan review, cara mengirim hasil | Untuk System Analyst |

File yang sudah tertinggal: Client-Presentation-Accounting **usang**, sudah dipindah ke folder `Arsip/`, dan jangan dipakai sebagai acuan. Peta Arsitektur (folder 05), review Finance bergambar, dan daftar pertanyaan Finance (folder 01) berhenti di 9 Desember. Untuk status terbaru, pakai DOC-25.

## Dokumen yang sama di repo Alirgo

Alirgo berisi salinan dokumen DOC dengan nama yang mudah dibaca. Nomor DOC di akhir nama file tetap sama, jadi rujukan seperti "DOC-06 §5.2" berlaku di kedua repo. Salinan saat ini setara DOC-14 versi 2.73.

```mermaid
flowchart LR
    A["DOC/ di ERP_Architectures<br/>(sumber)"] --> B["Alirgo sisi bisnis<br/>branch amal-business-proses"]
    A --> C["Alirgo sisi teknis<br/>branch functional-architectures"]
    B --> D["Divisi dan PM<br/>mereview"]
    C --> E["Developer<br/>mereview"]
    D --> F["System Analyst<br/>memperbaiki DOC/"]
    E --> F
    F --> G["Keputusan dicatat<br/>di DOC-25, versi di DOC-14"]
```

| Kode | Nama di Alirgo | Sisi |
|---|---|---|
| DOC-01 | Kebutuhan Bisnis | Bisnis |
| DOC-05 | Alur Proses Lama dan Baru | Bisnis |
| DOC-10 | Buku Kerja Konfigurasi | Bisnis |
| DOC-11 | SOP dan Panduan Pengguna | Bisnis |
| DOC-13 | Struktur Organisasi | Bisnis |
| DOC-14 | Daftar Versi Dokumen | Bisnis |
| DOC-21 | Glosarium | Bisnis |
| DOC-23 | Review Proses Finance | Bisnis |
| DOC-25 | Keputusan dan Pertanyaan Terbuka | Bisnis |
| DOC-26 | Notulen Procurement 15 Des 2026 | Bisnis |
| DOC-02 | Kebutuhan Sistem Accounting | Teknis |
| DOC-03 | User Story dan Kriteria Uji | Teknis |
| DOC-04 | Matriks Keterlacakan | Teknis |
| DOC-06 | Model Data Accounting | Teknis |
| DOC-07 | Diagram Sistem Lengkap | Teknis |
| DOC-08 | Diagram Sistem Ringkas | Teknis |
| DOC-09 | Spesifikasi Fungsional | Teknis |
| DOC-12 | Panduan Engineering | Teknis |
| DOC-15 | Analisis Dashboard Grup | Teknis |
| DOC-16 | Penyelarasan Mockup | Teknis |
| DOC-17 | Blueprint dan Tech Stack | Teknis |
| DOC-18 | Kebutuhan Modul Operasional | Teknis |
| DOC-19 | Katalog Master Data | Teknis |
| DOC-20 | Model Data Operasional | Teknis |
| DOC-22 | Peta Menu dan Hak Akses | Teknis |
| DOC-24 | Usulan Modul Workflow | Teknis |

### Modul di Alirgo dan siapa yang mereview

Isi DOC juga dipecah menjadi 15 modul. Di sisi bisnis, tiap modul punya tiga file pendek: **alur** (siapa melakukan apa), **aturan** (aturan dan nilai yang perlu ditetapkan), dan **keputusan** (yang sudah diputuskan dan yang perlu dijawab). Di sisi teknis, padanannya **spec**, **data**, dan **terbuka**. Kode M adalah milestone pembangunan di DOC-12.

| No | Modul | Milestone | Direview oleh |
|---|---|---|---|
| 1 | Platform: audit, bahasa, dan akses dukungan | M0 | Tim IT |
| 2 | Fondasi: login, setup awal, PT, tahun buku, akses user | M1 | Tim IT |
| 3 | Akun, Cost Center, dimensi, dan penomoran | M2, M6 | Accounting |
| 4 | Struktur organisasi dan PT baru | M9 | Manajemen dan PM |
| 5 | Voucher, persetujuan, dan posting | M3, M4 | Accounting |
| 6 | Laporan dan dashboard | M5, M10 | Accounting |
| 7 | Saldo awal dan tutup buku | M7 | Accounting |
| 8 | Integrasi dan rekonsiliasi transaksi | M8 | Finance dan Treasury |
| 9 | Rekening bank dan rekonsiliasi | M11 | Finance dan Treasury |
| 10 | Master data operasional | M12 | Procurement, Gudang |
| 11 | Stok, opname, dan valuasi | M13, M16 | Gudang |
| 12 | Pembelian | M14 | Procurement |
| 13 | Penjualan | M15 | Sales |
| 14 | Faktur dan pembayaran | M14, M15 | Finance dan Treasury |
| 15 | SPK dan Voucher Pengeluaran | M17 | Procurement |

Manajemen dan PM juga membaca Keputusan dan Pertanyaan Terbuka (DOC-25) §5.1 dan §7. Hasil review per modul ditulis **Setuju**, **Setuju dengan catatan**, atau **Perlu perbaikan**, lalu dikirim ke System Analyst. Pembagian modul per divisi berstatus **Usulan** System Analyst dan dapat disesuaikan PM.

## Sumber

- Susunan folder `DOC/` per 29 Desember 2026
- DOC-14 §1.1 (daftar dokumen, versi, status) dan §1.2 (file presentasi, mockup, alat)
- DOC/README §1 dan §2; Panduan-Review (FILE-18) §1–§4
- DOC-25 §5.1 K5, K29; DOC-11 §3; DOC-21
- Alirgo: `sisi-bisnis/README.md`, `sisi-bisnis/PANDUAN-REVIEW.md`, `sisi-bisnis/acuan/README.md`, `sisi-teknis/README.md`, `sisi-teknis/acuan/README.md`
