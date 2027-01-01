# Skenario penerimaan Finance dan master

[Indeks](README.md) · [Pengujian](14-Testing-and-Acceptance-Criteria.md) · [Penelusuran posting](15-Posting-and-Period-Close-Walkthrough.md) · [Status keputusan](README.md#status-keputusan)

**Draf v0.7 · 31 Desember 2026 · bahan tinjauan FC, Finance, dan QA.** Dokumen ini adalah keluaran tugas 2.3.1 *Tetapkan skenario penerimaan Finance dan master* (#3229) di [Task list](../../DOC/01-Keputusan-dan-Pertanyaan/Task%20list%20ALIRGO_ERP.md). Isinya skenario uji untuk enam topik: jurnal berimbang, umur piutang dan utang, rekonsiliasi bank, impor duplikat, akses, dan ekspor. Setiap skenario memakai satu dataset bersama dan punya hasil harapan berupa angka.

> **Batas dokumen ini.** Angka di sini sudah dihitung ulang oleh skrip, tetapi **belum ada skenario yang dijalankan pada aplikasi**. Kode akun masih usulan yang menunggu workshop COA. PPN 11% adalah nilai default CFG-P07. Enam celah spesifikasi di [§9](#9-celah-spesifikasi-dan-keputusannya) sudah punya keputusan pengguna, tetapi masih menunggu konfirmasi pemutusnya. Skenario terkait baru bisa dinyatakan lulus setelah itu.

Kode JB, UM, RK, IG, AK, EK, dan TS adalah indeks lokal dokumen ini. Kode QA, TEN, dan FIN merujuk ke [dokumen 14](14-Testing-and-Acceptance-Criteria.md).

## 1. Dataset dua usaha

Satu **usaha** berarti satu tenant dengan database sendiri. UAT-A memiliki dua PT agar batas antar-PT ikut teruji. UAT-B sengaja memakai kode yang sama dengan UAT-A tetapi nilainya berbeda, sehingga data yang bocor langsung terlihat dari angkanya.

```mermaid
flowchart LR
    subgraph TA["Tenant UAT-A"]
        A1["PT A1<br/>rekening 1112.01"] --> P1["Project P1 · BU1"]
        A1 --> P2["Project P2 · BU2"]
        A1 -.->|"penugasan berakhir 31 Mar 2027"| P3["Project P3 · BU2"]
        A2["PT A2<br/>rekening 1112.01"] --> P2
    end
    subgraph TB["Tenant UAT-B"]
        B1["PT A1<br/>rekening 1112.01"] --> BP1["Project P1 · BU1"]
    end
```

| Hal | UAT-A | UAT-B |
| --- | --- | --- |
| PT | A1 dan A2 | A1 (kode sama) |
| Faktur INV-001 milik PT A1 | 11.100.000 | 7.770.000 (nomor sama) |
| Barang BRG-001 | 100 unit × 450.000 | 10 unit × 1.000.000 (kode sama) |
| Pelanggan C1 | Ada | Ada (kode sama) |
| Tanggal saldo awal | 31 Des 2026 | 31 Des 2026 |
| Tanggal laporan | 30 Apr 2027 | 30 Apr 2027 |

Status periode: Des 2026 sampai Mar 2027 dibuka saat data dimuat. Setelah itu Jan 2027 ditutup untuk JB-07. April dan Mei 2027 tetap OPEN.

| Pengguna | Role | Scope |
| --- | --- | --- |
| a.treasury1, a.treasury2 | GROUP_TREASURY | Organisasi UAT-A |
| a.bu2 | BU_HEAD | BU2 (P2 dan P3) |
| a.p1 | PROJECT_FINANCE | P1 |
| a1.finadmin, a1.akuntan, a1.kasir, a1.controller | FIN_ADMIN, ACCOUNTANT, FINANCE_OFFICER, CONTROLLER | PT A1 di UAT-A |
| a2.akuntan | ACCOUNTANT | PT A2 di UAT-A |
| a.tenantadmin | TENANT_ADMIN | PT A1 di UAT-A |
| b.akuntan | ACCOUNTANT | PT A1 di UAT-B |

**Berkas** ada di [uji-penerimaan/dataset](uji-penerimaan/dataset/). Kode voucher seperti RCV-01 hanyalah label dataset, bukan format penomoran.

| Berkas | Isi |
| --- | --- |
| [01-organisasi.csv](uji-penerimaan/dataset/01-organisasi.csv), [02-pengguna.csv](uji-penerimaan/dataset/02-pengguna.csv) | Struktur, penugasan PT–project, pengguna dan scope |
| [03-jurnal.csv](uji-penerimaan/dataset/03-jurnal.csv) | 45 voucher, 114 baris jurnal |
| [04-jadwal-bayar.csv](uji-penerimaan/dataset/04-jadwal-bayar.csv), [05-alokasi.csv](uji-penerimaan/dataset/05-alokasi.csv) | Angsuran faktur, pembayaran dan nota kredit |
| [06-mutasi-stok.csv](uji-penerimaan/dataset/06-mutasi-stok.csv) | Mutasi BRG-001 |
| `koran-*.csv`, `saldo-awal-*.csv`, `barang-*.csv` | Berkas impor, termasuk varian yang harus ditolak |
| [hasil-harapan.csv](uji-penerimaan/dataset/hasil-harapan.csv) | 139 hasil harapan per kode uji |

Susunan kolom rekening koran adalah **Asumsi**, karena format per bank (CFG-Q05) belum dilampirkan.

## 2. Jurnal berimbang

### Neraca saldo harapan per 30 April 2027

| Akun | UAT-A · A1 debit | UAT-A · A1 kredit | UAT-A · A2 debit | UAT-A · A2 kredit | UAT-B · A1 debit | UAT-B · A1 kredit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1112.01 Bank | 516.285.000 | | 166.000.000 | | 72.770.000 | |
| 1120 Piutang usaha | 437.560.000 | | 103.300.000 | | 5.000.000 | |
| 1130 Piutang antar-PT | 25.000.000 | | | | | |
| 1140 PPN masukan | 8.800.000 | | 3.300.000 | | | |
| 1150 Persediaan | 45.000.000 | | | | 10.000.000 | |
| 2110 Utang usaha | | 71.100.000 | | 33.300.000 | | |
| 2130 PPN keluaran | | 49.060.000 | | 14.300.000 | | 770.000 |
| 2140 Utang antar-PT | | | | 25.000.000 | | |
| 2170 Penerimaan belum teridentifikasi | | 1.500.000 | | | | |
| 3100 Modal | | 540.000.000 | | 100.000.000 | | 80.000.000 |
| 4110 Pendapatan jasa | | 356.000.000 | | 130.000.000 | | 7.000.000 |
| 4130 Pendapatan barang | | 90.000.000 | | | | |
| 5120 HPP | 45.000.000 | | | | | |
| 5210 Beban operasional | 30.000.000 | | 30.000.000 | | | |
| 5220 Biaya admin bank | 15.000 | | | | | |
| **Total** | **1.107.660.000** | **1.107.660.000** | **302.600.000** | **302.600.000** | **87.770.000** | **87.770.000** |
| **Laba** | | 370.985.000 | | 100.000.000 | | 7.000.000 |

Akun 1190, 2150, 2160, dan 3900 bersaldo nol di tingkat PT. Neraca saldo A1 per project juga seimbang:

| Project | 1112.01 | 1190 | Total debit | Total kredit |
| --- | ---: | ---: | ---: | ---: |
| P1 | 318.085.000 | 10.000.000 debit | 484.660.000 | 484.660.000 |
| P2 | 198.200.000 | 10.000.000 kredit | 633.000.000 | 633.000.000 |

### Skenario

| Kode | Langkah | Hasil harapan | Rujukan |
| --- | --- | --- | --- |
| JB-01 | Muat dataset, buka neraca saldo A1 per 30 Apr 2027 | Setiap akun sama dengan tabel. Debit = kredit = 1.107.660.000 | ACC-VAL-006, CL-03, QA-17 |
| JB-02 | Filter neraca saldo A1 per P1, lalu per P2 | P1 484.660.000 dan P2 633.000.000, masing-masing seimbang. 1190 nol di tingkat PT | BR-017, DR-021 |
| JB-03 | Buka neraca saldo A2 dan UAT-B | 302.600.000 dan 87.770.000 | TEN-02 |
| JB-04 | A1, jurnal manual: D 5210 5.000.000, K 1112.01 4.999.000, project P1 | Ditolak ACC-VAL-006 dengan selisih 1.000. Tidak ada nomor dan GL baru | R-10.1 |
| JB-05 | A1: D 5210 P1 5.000.000, K 1112.01 P2 5.000.000 | Ditolak ACC-VAL-034 walaupun total PT seimbang. P1 selisih +5.000.000, P2 −5.000.000 | FIN-01 |
| JB-06 | Voucher tiga baris dari sumber yang diizinkan untuk round-off. Uji selisih 0,02 lalu 0,04 | Batas default = 0,01 × 3 baris = 0,03. Selisih 0,02 masuk 5240. Selisih 0,04 ditolak ACC-VAL-016 | RP-004, FD-10, CFG-A01 |
| JB-07 | Posting jurnal bertanggal 31 Jan 2027 setelah Januari ditutup | Ditolak ACC-VAL-003. Saldo 5210 A1 tetap 30.000.000 | FIN-04 |
| JB-08 | Periksa pembalik JV-001 (akrual 5.000.000, dibalik 1 Apr), lalu balik sekali lagi | Saldo 2160 nol. Pembalikan kedua ditolak ACC-VAL-021 | R-11.4 |
| JB-09 | Klik ganda saat memposting RCV-05 sebesar 8.800.000 | Satu voucher. Sisa INV-008 = 80.000.000, bukan 71.200.000 | R-10.2 |
| JB-10 | Periksa IC-001, lalu coba satu voucher A1 yang memakai akun milik A2 | 1130 di A1 = 2140 di A2 = 25.000.000. Voucher campuran ditolak ACC-VAL-039 | DR-027, TEN-03 |
| JB-11 | A1 posting ke P3 pada 31 Mar 2027, lalu pada 1 Apr 2027 | Yang pertama diterima. Yang kedua ditolak ACC-VAL-033 | FIN-02 |
| JB-12 | Bandingkan subledger dengan GL A1 | 1120 = umur piutang 437.560.000. 2110 = umur utang 71.100.000. 1150 = buku stok 100 unit × 450.000 = 45.000.000 | CL-11 |

JB-04 sampai JB-11 tidak boleh mengubah angka JB-01. Batalkan atau pulihkan data setelah kasus positif di JB-06 dan JB-11.

## 3. Umur piutang dan utang

Kelompok umur default adalah belum jatuh tempo (≤ 0 hari), 1–30, 31–60, 61–90, dan > 90 hari (DOC-25 B9). Umur dihitung per angsuran, dari jatuh tempo ke tanggal laporan. Hanya pembayaran dan koreksi yang efektif sampai tanggal laporan yang mengurangi sisa.

### Piutang A1 per dokumen, 30 April 2027

Dataset menempatkan faktur tepat di setiap batas kelompok.

| Faktur | Jatuh tempo | Hari lewat | Nilai angsuran | Pengurang | Sisa | Kelompok |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| INV-006 angsuran 2 | 30 Jun 2027 | −61 | 33.300.000 | | 33.300.000 | Belum jatuh tempo |
| INV-009 | 15 Mei 2027 | −15 | 99.900.000 | 9.900.000 | 90.000.000 | Belum jatuh tempo |
| INV-008 | 30 Apr 2027 | 0 | 88.800.000 | 8.800.000 | 80.000.000 | Belum jatuh tempo |
| INV-007 | 29 Apr 2027 | 1 | 77.700.000 | | 77.700.000 | 1–30 |
| INV-006 angsuran 1 | 31 Mar 2027 | 30 | 33.300.000 | | 33.300.000 | 1–30 |
| INV-005 | 30 Mar 2027 | 31 | 55.500.000 | 25.500.000 | 30.000.000 | 31–60 |
| INV-004 | 1 Mar 2027 | 60 | 44.400.000 | 4.440.000 (nota kredit) | 39.960.000 | 31–60 |
| INV-003 | 28 Feb 2027 | 61 | 33.300.000 | 13.300.000 | 20.000.000 | 61–90 |
| INV-002 | 30 Jan 2027 | 90 | 22.200.000 | | 22.200.000 | 61–90 |
| INV-001 | 29 Jan 2027 | 91 | 11.100.000 | | 11.100.000 | > 90 |

### Hasil harapan per kelompok

| Laporan | Belum jatuh tempo | 1–30 | 31–60 | 61–90 | > 90 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Piutang A1, 30 Apr | 203.300.000 | 111.000.000 | 69.960.000 | 42.200.000 | 11.100.000 | **437.560.000** |
| Piutang A1, 5 Mei | 123.300.000 | 80.000.000 | 63.300.000 | 59.960.000 | 33.300.000 | **359.860.000** |
| Piutang A2, 30 Apr | 6.100.000 | 17.200.000 | 80.000.000 | 0 | 0 | **103.300.000** |
| Piutang UAT-B, 30 Apr | 0 | 0 | 0 | 0 | 5.000.000 | **5.000.000** |
| Utang A1, 30 Apr | 50.000.000 | 10.000.000 | 0 | 0 | 11.100.000 | **71.100.000** |
| Utang A2, 30 Apr | 0 | 0 | 33.300.000 | 0 | 0 | **33.300.000** |

### Skenario

| Kode | Langkah | Hasil harapan | Rujukan |
| --- | --- | --- | --- |
| UM-01 | Buka umur piutang A1 per 30 Apr 2027 | Baris pertama tabel kelompok. Total = GL 1120 | RPT-OPS-09, QA-16 |
| UM-02 | Telusuri umur per dokumen | Sepuluh baris sama dengan tabel dokumen. Batas 0, 1, 30, 31, 60, 61, 90, dan 91 hari masuk kelompok yang benar. INV-006 terbagi di dua kelompok | DOC-25 B9 |
| UM-03 | Ganti tanggal laporan ke 5 Mei 2027 | Total 359.860.000. Berkurang 77.700.000 karena RCV-06 efektif 5 Mei | RPT-OPS-09 |
| UM-04 | Buka umur piutang A2 dan UAT-B | Sesuai tabel | TEN-02 |
| UM-05 | Buka umur utang A1 dan A2 | 71.100.000 dan 33.300.000, sama dengan GL 2110 | RPT-OPS-09 |
| UM-06 | Setelah RCV-06 diposting, buka lagi laporan per 30 Apr | Tetap 437.560.000 dan INV-007 tetap 77.700.000 | RPT-OPS-09 |
| UM-07 | Alokasikan 30.000.001 ke INV-005 yang sisanya 30.000.000 | Ditolak OPS-VAL-038. Sisa tidak berubah | FD-33 |
| UM-08 | Ubah batas kelompok menjadi 1–45, 46–90, > 90, lalu buka piutang A1 per 30 Apr | Belum 203.300.000, 1–45 141.000.000, 46–90 82.160.000, > 90 11.100.000. Total tetap 437.560.000 | DOC-25 B9 |

## 4. Rekonsiliasi bank

### Jembatan saldo, April 2027

| Uraian | A1 sebelum penyesuaian | A1 setelah penyesuaian | A2 | UAT-B |
| --- | ---: | ---: | ---: | ---: |
| Saldo buku 30 Apr | 514.800.000 | 516.285.000 | 166.000.000 | 72.770.000 |
| + Pembayaran belum kliring (PAY-02) | 5.500.000 | 5.500.000 | 0 | 0 |
| − Penerimaan belum kliring (RCV-05) | 8.800.000 | 8.800.000 | 0 | 0 |
| Saldo koran hasil hitung | 511.500.000 | 512.985.000 | 166.000.000 | 72.770.000 |
| Saldo koran aktual | 512.985.000 | 512.985.000 | 166.000.000 | 72.770.000 |
| **Selisih** | **1.485.000** | **0** | **0** | **0** |

Selisih awal A1 terdiri dari penerimaan tanpa nama 1.500.000 dikurangi biaya admin 15.000. Saldo awal koran A1 adalah 513.300.000, sama dengan saldo buku 31 Maret.

### Pencocokan yang diharapkan di A1

| Baris koran | Nominal | Jurnal | Cara |
| --- | ---: | --- | --- |
| 11 Apr, R0411 | −12.200.000 | PAY-01, 10 Apr | Otomatis |
| 12 Apr, R0412 | −25.000.000 | IC-001, 12 Apr | Otomatis |
| 20 Apr, R0420A dan R0420B | 15.500.000 dan 10.000.000 | RCV-02 25.500.000 | Manual, satu jurnal untuk dua baris |
| 22 Apr, R0422 | 9.900.000 | RCV-03 4.900.000 dan RCV-04 5.000.000 | Manual, satu baris untuk dua jurnal |
| 28 Apr, R0428 | −15.000 | Belum ada, lalu ADJ-01 | Buat jurnal D 5220 / K 1112.01 |
| 29 Apr, R0429 | 1.500.000 | Belum ada, lalu ADJ-02 | Buat jurnal D 1112.01 / K 2170 |

### Skenario

| Kode | Langkah | Hasil harapan | Rujukan |
| --- | --- | --- | --- |
| RK-01 | a.treasury1 mengimpor [koran A1](uji-penerimaan/dataset/koran-UAT-A-A1-2027-04.csv) sebelum ADJ-01 dan ADJ-02 dibuat | 7 baris masuk. 2 cocok otomatis, 5 UNMATCHED | FD-26, CFG-Q04 |
| RK-02 | Cocokkan RCV-02 dengan dua baris, dan R0422 dengan dua jurnal | Jumlah kedua sisi sama: 25.500.000 dan 9.900.000. Tersisa 2 baris UNMATCHED | R-29.4, AC-055c, TS-04 |
| RK-03 | Tanda tangani sebelum penyesuaian | Ditolak ACC-VAL-038: 2 mutasi belum ditindaklanjuti, selisih 1.485.000 | R-27.1, R-27.2 |
| RK-04 | Posting ADJ-01 dan ADJ-02, siapkan, lalu a.treasury2 menandatangani | Selisih 0. Status SIGNED. Saldo buku 516.285.000 | FD-27, CL-07 |
| RK-05 | Buat ADJ-01 dari baris koran tanpa project, lalu dengan P1 | Tanpa project ditolak. Dengan P1 menjadi draft, dan pembuat draft tidak bisa mempostingnya (ACC-VAL-013) | R-26.2–R-26.4, SOD-08 |
| RK-06 | Impor [koran A2](uji-penerimaan/dataset/koran-UAT-A-A2-2027-04.csv) | Dari 5 baris: 2 otomatis (25.000.000 dan 11.000.000), 2 ambigu masing-masing 5.000.000, 1 tanpa kandidat karena berjarak 4 hari (20.000.000). Jarak tepat 3 hari tetap cocok. Setelah pilihan manual, selisih 0 | CFG-Q04, QA-17 |
| RK-07 | Cari ITF-001 (pindah dana P1 ke P2, 10.000.000) di daftar pencocokan | Dua baris ITF-001 tidak ditawarkan. Total rekening tidak berubah | R-BANK-03 |
| RK-08 | a.treasury1 menyiapkan lalu menandatangani sendiri | Ditolak ACC-VAL-013 | SOD-09 |
| RK-09 | Lakukan rekonsiliasi UAT-B | Saldo 72.770.000, selisih 0 | TEN-02 |
| RK-10 | Periksa status bank RCV-05 dan PAY-02 setelah diposting | Keduanya belum kliring, walaupun voucher POSTED | R-33.4 |

## 5. Impor duplikat

| Kode | Langkah | Hasil harapan | Rujukan |
| --- | --- | --- | --- |
| IG-01 | Impor koran A1 dua kali. Ulangi dengan nama berkas diganti | Impor kedua dan ketiga ditolak. Tetap 7 baris. Percobaan tercatat di audit | R-26.7, TS-01 |
| IG-02 | Impor [koran yang tumpang tindih](uji-penerimaan/dataset/koran-UAT-A-A1-tumpang-tindih.csv): 3 baris, 1 di antaranya baris 29 April yang sudah ada | Baris 1.500.000 tetap hanya ada satu: 1 baris dilewati, 2 dimuat. Total 9 baris dan saldo akhir 516.285.000 | R-26.8, R-26.10, TS-01 (K58) |
| IG-03 | Impor koran UAT-B setelah koran UAT-A | Diterima, 1 baris. Riwayat impor UAT-A tidak memengaruhi UAT-B | TEN-02 |
| IG-04 | Impor dan setujui [saldo awal A1](uji-penerimaan/dataset/saldo-awal-UAT-A-A1.csv) (5 baris, 540.000.000 debit dan kredit), lalu impor lagi | Impor kedua ditolak. Bank awal tetap 500.000.000, bukan 1.000.000.000 | FIN-03, TS-02 |
| IG-05 | Impor [saldo awal tidak seimbang](uji-penerimaan/dataset/saldo-awal-UAT-A-A1-tidak-seimbang.csv) | Tidak bisa diajukan. Selisih 1.000.000 di P2. Tidak ada baris tersimpan ke GL | R-13.2 |
| IG-06 | Impor [saldo awal yang memuat 1150](uji-penerimaan/dataset/saldo-awal-UAT-A-A1-memuat-1150.csv) | Ditolak pada 1 baris. Persediaan awal 40.000.000 hanya lewat Stock Reconciliation Opening, dan 3900 kembali nol | BR-OPS-028, FIN-03 |
| IG-07 | Impor [barang dengan duplikat](uji-penerimaan/dataset/barang-ada-duplikat.csv) ke UAT-A yang sudah punya BRG-001 | 5 baris dibaca, 2 galat (BRG-003 ganda di berkas, BRG-001 sudah ada), 0 tersimpan | OPS-VAL-001, DOC-19 §9, QA-15 |
| IG-08 | Impor [barang bersih](uji-penerimaan/dataset/barang-bersih.csv) ke UAT-A, lalu berkas yang sama ke UAT-B | 3 tersimpan di masing-masing tenant. Total barang menjadi 4 dan 4 | OPS-VAL-001, TEN-02 |
| IG-09 | Kirim ulang permintaan RCV-05 dengan kunci sama. Lalu kunci sama dengan nilai 9.800.000 | Ulangan mengembalikan hasil yang sama, tetap satu voucher. Isi berbeda ditolak ACC-VAL-026 (409) | FIN-06 |
| IG-10 | Catat faktur pemasok S1 dengan nomor S1/2027/031 dua kali | Yang kedua ditolak. Utang A1 tetap 71.100.000 | DOC-20 PURCHASE_INVOICE |

## 6. Akses

### Piutang yang terlihat per pengguna, 30 April 2027

| Pengguna | Dasar | Total piutang |
| --- | --- | ---: |
| a.treasury1 | A1 + A2 | 540.860.000 |
| a.bu2 | P2 di A1 314.300.000 + A2 103.300.000 | 417.600.000 |
| a.p1 | P1 di A1 | 123.260.000 |
| a1.akuntan | Semua project A1 | 437.560.000 |
| a2.akuntan | Semua project A2 | 103.300.000 |
| b.akuntan | UAT-B | 5.000.000 |

### Skenario

| Kode | Langkah | Hasil harapan | Rujukan |
| --- | --- | --- | --- |
| AK-01 | Buka umur piutang dengan tiap pengguna di atas | Sesuai tabel. Layar a.bu2 menyatakan bahwa sebagian project A1 di luar scope | R-28.2, R-28.3 |
| AK-02 | a.p1 membuka mutasi koran A1, sebelum dan setelah penyesuaian | Sebelum: 3 terlihat, 2 tersamar, 2 tidak ditampilkan. Setelah: 5 terlihat, 2 tersamar | R-26.6 |
| AK-03 | b.akuntan memanggil ID faktur milik UAT-A. a2.akuntan memanggil ID faktur A1 | 404 tanpa nominal atau nama. Tanpa sesi 401 | TEN-02, FIN-02 |
| AK-04 | a.tenantadmin membuka neraca saldo A1 | 403, ACC-VAL-014. Role ini tidak punya `report.view` | SOD-04 |
| AK-05 | a1.akuntan membuat Payment Entry, lalu a1.kasir | Akuntan ditolak 403. Kasir berhasil | DOC-09 §3.3 |
| AK-06 | a1.akuntan membuka laporan gabungan BU2 | Ditolak ACC-VAL-014 | R-28.6 |
| AK-07 | a1.finadmin mengajukan saldo awal, lalu mencoba menyetujui. Beri pengguna itu role CONTROLLER sementara | Tetap ditolak ACC-VAL-013. a1.controller berhasil | SOD-03 |
| AK-08 | Dengan CFG-P08 = Ya, pengguna ber-scope P1 yang punya hak transaksi membuat jurnal untuk P2 | Ditolak ACC-VAL-044. **Usulan**, berlaku bila CFG-P08 = Ya disetujui | DOC-25 K26 |
| AK-09 | Cabut akses a1.kasir ke A1 setelah draft Payment Entry dibuat, lalu submit | Ditolak ACC-VAL-001. GL A1 tidak berubah | FIN-02 |

## 7. Ekspor

### Buku besar April 2027 menurut scope

| Pengguna | Jumlah baris | Total debit | Total kredit |
| --- | ---: | ---: | ---: |
| a1.akuntan | 38 | 429.255.000 | 429.255.000 |
| a.p1 | 15 | 58.655.000 | 58.655.000 |
| a.bu2 | 39 | 469.900.000 | 469.900.000 |
| b.akuntan | 2 | 2.770.000 | 2.770.000 |

### Skenario

| Kode | Langkah | Hasil harapan | Rujukan |
| --- | --- | --- | --- |
| EK-01 | a1.akuntan mengekspor neraca saldo A1 ke XLSX dan CSV | Kedua berkas dan layar sama: 1.107.660.000. Header memuat nama laporan, PT, filter, pembuat, waktu, dan presisi | R-16.2, CFG-L02, QA-17 |
| EK-02 | a1.akuntan mengekspor buku besar April A1 | 38 baris, 429.255.000 di kedua sisi | FD-16 |
| EK-03 | a.p1 dan a.bu2 mengekspor buku besar April | 15 dan 39 baris. Tidak ada project di luar scope | R-28.2 |
| EK-04 | Ekspor umur piutang A1 per 30 Apr, dalam bahasa Indonesia lalu Inggris | Total 437.560.000 di keduanya. Hanya label yang berbeda | RPT-OPS-09, TS-05 |
| EK-05 | a1.controller membuka tautan ekspor milik a1.akuntan. Buka lagi setelah 7 hari oleh pemiliknya | Keduanya ditolak. Status menjadi EXPIRED | R-16.3 |
| EK-06 | Cabut akses a1.akuntan setelah job QUEUED | Job FAILED, 0 berkas | R-16.4, TEN-02 |
| EK-07 | b.akuntan mengekspor dengan filter yang sama seperti EK-02 | 2 baris, 2.770.000 | TEN-02 |
| EK-08 | a.tenantadmin meminta ekspor neraca saldo | 403, tidak ada job dan berkas | DOC-09 §3.3 |

## 8. Verifikasi rancangan uji

| Pemeriksaan | Hasil |
| --- | --- |
| Hasil harapan dihitung ulang dari CSV | 139 dari 139 cocok |
| 45 voucher seimbang per PT dan per project | Lulus |
| Subledger piutang dan utang sama dengan GL 1120 dan 2110, per 30 Apr dan 5 Mei | Lulus |
| Buku stok sama dengan GL 1150 | Lulus |
| Saldo berjalan koran benar, dan saldo awalnya sama dengan buku 31 Maret | Lulus |
| Dataset dimuat ke skema SQL rancangan di PGlite, neraca saldo dihitung dengan SQL | 34 dari 34 saldo akun cocok |
| Constraint menolak batch tidak seimbang, barang ganda, dan nomor faktur pemasok ganda | Lulus |

Jalankan ulang dari folder `uji-penerimaan/tools`:

```bash
node verifikasi.mjs --rinci   # tanpa dependensi
node uji-skema.mjs            # perlu PGlite, persiapan sama dengan sql/README.md
```

PGlite hanya memeriksa constraint dan saldo. Validasi layanan, hak akses, pencocokan otomatis, dan ekspor baru bisa diuji setelah aplikasi dibangun.

**Pencatatan hasil UAT.** Untuk tiap kode uji, catat versi build, pelaksana, waktu, hasil aktual, status, dan bukti. Status awal semua skenario adalah **Belum dijalankan**.

## 9. Celah spesifikasi dan keputusannya

Bagian ini dibawa ke tugas 2.4.1 (4–5 Januari 2027). Keenam celah sudah diputuskan pengguna (System Analyst) pada 28–29 Desember 2026 dan dicatat di [DOC-25](../../DOC/01-Keputusan-dan-Pertanyaan/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) §5.1 dengan kode K. Pihak di kolom Pemutus **belum mengonfirmasi**, jadi yang diminta dari mereka adalah persetujuan atau koreksi. Dokumen `DOC/` dan draf migrasi SQL sudah mengikuti keputusan ini.

> **Hubungan dengan [dokumen 17](17-Finance-Decision-Record.md) (31 Desember 2026).** Untuk TS-01 sampai TS-05 arahnya sama, dan rincian yang dipakai adalah kode K di bawah. Untuk **TS-06 berbeda**: dokumen 17 memilih opsi C (total GL saja), sedangkan rancangan tetap memakai opsi A (per faktur, K49). Pada 31 Desember 2026 tim proyek memutuskan opsi A (DOC-25 K98). Finance Controller masih dapat mengoreksi sebelum saldo awal dimuat.

TS-01, TS-02, TS-04, dan TS-06 membutuhkan konfirmasi bisnis. TS-03 dan TS-05 adalah kekurangan skema: aturannya sudah ada di baseline, sehingga cukup disahkan perbaikannya. Opsi dan alasan di bawah tetap disimpan sebagai dasar keputusan.

### Lembar keputusan

| Kode | Pertanyaan | Rekomendasi | Pemutus | Batas waktu | Pilihan | Diputuskan oleh, tanggal |
| --- | --- | --- | --- | --- | --- | --- |
| [TS-06](#ts-06--saldo-awal-piutang-dan-utang) | Bagaimana faktur lama yang belum lunas masuk ke sistem? | A. Faktur pembuka per dokumen | Finance Controller, FC | 4 Jan 2027, sebelum rancangan skema 3.2.1. Format saldo awal juga keluaran tugas 2.2.1 (29 Des) | A, untuk utang, piutang, utang karyawan, retensi, dan uang muka vendor | Pengguna (System Analyst), 28 Des 2026 · K49, dan 29 Des 2026 · K63 untuk faktur yang dicicil dan K64 untuk kelebihan bayar pelanggan. **Menunggu konfirmasi** Finance Controller dan Accounting, 5 Jan 2027 |
| [TS-02](#ts-02--impor-saldo-awal-ganda) | Kapan impor saldo awal kedua dianggap ganda? | B. Tolak berkas sama, tahan bila akun dan project sudah terisi | Finance Controller, FC | 4 Jan 2027, bersama TS-06 | B, dengan pembatalan impor secara utuh | Pengguna (System Analyst), 29 Des 2026 · K57. **Menunggu konfirmasi** Finance Controller, 4 Jan 2027 (TA-35) |
| [TS-01](#ts-01--rekening-koran-ganda) | Bagaimana memperlakukan koran yang tumpang tindih? | B. Lewati baris lama, muat baris baru | Treasury Grup, FC | 22 Feb 2027, sebelum backend rekonsiliasi 4.1.6 | B, dengan pertanyaan untuk baris yang mirip | Pengguna (System Analyst), 29 Des 2026 · K58. **Menunggu** contoh berkas tiap bank dari Finance HO |
| [TS-04](#ts-04--satu-jurnal-untuk-beberapa-baris-koran) | Apakah pencocokan 1:N dan N:1 ikut go-live? | A. Ya, secara manual | Treasury Grup, FC | 22 Feb 2027, sebelum 4.1.6 | A | Pengguna (System Analyst), 29 Des 2026 · K59. **Menunggu konfirmasi** Finance HO dan Finance Controller, 22 Feb 2027 (TA-36) |
| [TS-03](#ts-03--impor-master-ganda) | Sahkan perbaikan kunci IMPORT_BATCH? | Ya | Tim teknis, diketahui FC | 15 Feb 2027, sebelum backend impor 4.1.5 | Ya | Pengguna (System Analyst), 29 Des 2026 · K60. **Menunggu telaah** Tech Lead |
| [TS-05](#ts-05--jenis-laporan-ekspor) | Sahkan penambahan jenis laporan ekspor? | Ya | Tim teknis, diketahui FC | 22 Feb 2027, sebelum 4.1.6 | Ya, ditambah RPT-OPS-21 sampai RPT-OPS-24 | Pengguna (System Analyst), 29 Des 2026 · K61. **Menunggu pengesahan** tim teknis |

Batas waktu diturunkan dari tanggal mulai tugas yang bergantung padanya di [Task list](../../DOC/01-Keputusan-dan-Pertanyaan/Task%20list%20ALIRGO_ERP.md).

### TS-06 · Saldo awal piutang dan utang

**Keputusan (K49): opsi A, dengan cakupan lebih luas.** Selain piutang (1120) dan utang (2110), yang dirinci juga utang karyawan (2160), retensi kontraktor (2165), dan uang muka vendor (1160, 1161). Template yang berlaku ada di [DOC-10](../../DOC/07-Konfigurasi-dan-SOP/DOC-10_CFG_Configuration-Workbook.md) §3.7A, bukan rancangan template di bawah.

**Faktur yang dicicil (K63):** satu baris per angsuran, seperti rancangan di bawah. Semua angsurannya harus berada dalam satu file dan digabung menjadi satu faktur. Faktur yang sama di file lain tetap ditolak (K57).

**Kelebihan bayar pelanggan (K64):** dibereskan di buku lama dulu, dan sisanya dimuat sebagai total di akun 2123. Baris piutang minus ditolak. Accounting masih perlu memastikan ada atau tidaknya kasus ini (TA-39).

**Masalah.** Template saldo awal (DOC-10 §3.7) berisi akun, project, debit, dan kredit. Mitra, nomor faktur, dan jatuh tempo tidak ada. DOC-25 menyatakan saldo awal AR/AP tercakup lewat FD-13, tetapi FD-13 hanya menghasilkan satu angka per akun. Akibatnya umur faktur lama tidak bisa dihitung (RPT-OPS-09), pembayarannya tidak bisa dialokasikan, dan pemeriksaan batas kredit (BR-OPS-030) tidak melihat piutang lama.

| Opsi | Cara kerja | Kelebihan | Kekurangan | Fit-gap |
| --- | --- | --- | --- | --- |
| **A. Faktur pembuka per dokumen** (rekomendasi) | Impor khusus membuat faktur pembuka. Jurnalnya D 1120 / K 3900 untuk piutang dan D 3900 / K 2110 untuk utang. Impor GL tidak boleh memuat 1120 dan 2110 | Umur, alokasi, dan batas kredit langsung bekerja. Subledger dan GL berasal dari satu sumber. Polanya sama dengan saldo awal stok (BR-OPS-028) | Finance harus menyiapkan daftar faktur terbuka. Perlu penanda faktur pembuka dan template baru | Gap kecil |
| B. GL tetap, rincian menyusul | Impor GL memuat total 1120 dan 2110. Rincian faktur diimpor tanpa jurnal, dan totalnya harus sama | Alur FD-13 tidak berubah | Dua sumber angka yang harus terus dicocokkan. Perlu jenis faktur tanpa voucher | Gap |
| C. Total GL saja | Umur faktur lama dipantau di spreadsheet | Tidak perlu pengembangan | Pembayaran faktur lama tidak bisa dialokasikan. Tidak memenuhi AL-31 dan tugas 4.1.5 | Workaround |

**Alasan memilih A.** Opsi ini memakai alur pelunasan yang sudah dirancang, dan kesalahannya mudah terlihat karena 3900 tidak kembali nol.

**Contoh angka untuk opsi A** (satu project, neraca lama: bank 500.000.000, piutang 100.000.000, persediaan 40.000.000, utang 60.000.000, modal 580.000.000):

| Sumber | Debit | Kredit | Saldo 3900 sesudahnya |
| --- | --- | --- | ---: |
| Impor GL | 1112.01 500.000.000, 3900 80.000.000 | 3100 580.000.000 | 80.000.000 debit |
| Saldo awal stok | 1150 40.000.000 | 3900 40.000.000 | 40.000.000 debit |
| Faktur pembuka piutang | 1120 100.000.000 | 3900 100.000.000 | 60.000.000 kredit |
| Faktur pembuka utang | 3900 60.000.000 | 2110 60.000.000 | 0 |

**Rancangan template bila A dipilih:** `jenis` (AR/AP), `project_code`, `party_code`, `nomor_faktur`, `tanggal_faktur`, `nomor_angsuran`, `jatuh_tempo`, `sisa_tagihan`, `keterangan`. Satu baris mewakili satu angsuran.

**Aturan yang diusulkan:**
- Nilai yang diimpor adalah sisa tagihan termasuk PPN. PPN tidak dijurnal lagi karena sudah dilaporkan di sistem lama.
- Tanggal posting mengikuti tanggal saldo awal (R-13.1). Umur dihitung dari jatuh tempo asli.
- Faktur pembuka tidak memerlukan Delivery Note atau penerimaan barang, dan tidak membentuk pendapatan, HPP, atau mutasi stok.
- Pengaju dan penyetuju berbeda (SOD-03). Total per project dibandingkan dengan angka pembanding dari Finance.

**Perlu konfirmasi Finance:** apakah tersedia daftar faktur terbuka beserta jatuh temponya untuk setiap PT.

### TS-02 · Impor saldo awal ganda

**Keputusan (K57): opsi B, dengan tiga penyesuaian.**
- Yang dibandingkan isi barisnya, bukan hash berkas. Berkas yang disimpan ulang dari Excel tetap dikenali.
- Satu alasan boleh dipakai untuk beberapa baris. Controller melihat saldo lama, tambahan, dan hasilnya sebelum menyetujui.
- Impor yang salah dibatalkan utuh dengan persetujuan Controller. Setelah itu berkas yang sama boleh dimuat lagi.

**Masalah.** R-13.4 mengizinkan beberapa impor per PT dengan alasan, sedangkan FIN-03 menuntut impor kedua ditolak. Belum ada aturan yang membedakan impor tambahan dari impor ganda. Pada data uji, impor ganda membuat bank awal A1 menjadi 1.000.000.000, padahal seharusnya 500.000.000.

| Opsi | Cara kerja | Kelebihan | Kekurangan | Fit-gap |
| --- | --- | --- | --- | --- |
| A. Hash saja | Berkas yang persis sama ditolak | Paling sederhana | Berkas yang disimpan ulang dari Excel lolos karena hash-nya berubah | Gap kecil |
| **B. Hash dan pemeriksaan isi** (rekomendasi) | Berkas sama ditolak. Bila pasangan akun dan project sudah punya saldo awal, pengajuan ditahan sampai pengaju mengisi alasan per baris dan CONTROLLER menyetujui | Menangkap berkas yang disimpan ulang. Impor tambahan yang sah tetap bisa | Satu langkah pemeriksaan tambahan | Gap kecil |
| C. Satu impor per PT | Impor kedua selalu ditolak, koreksi lewat pembalik | Paling ketat | Bertentangan dengan R-13.4. Saldo dari beberapa sumber tidak bisa dimuat bertahap | Mengubah baseline |

**Alasan memilih B.** R-13.4 tetap berlaku, dan pemeriksaan isi menutup kelemahan hash. Bila impor pertama sudah dibalik, berkas yang sama harus bisa diimpor lagi. Karena itu impor perlu penanda "dibalik", yang belum ada di status saat ini.

### TS-01 · Rekening koran ganda

**Keputusan (K58): opsi B, dengan tiga tambahan.**
- **Baris mirip ditanyakan.** Bila tanggal dan nominalnya sama tetapi keterangan atau referensinya beda, pengguna memilih "sama" atau "transaksi lain".
- **Tanggal yang terlewat memunculkan peringatan.** Berkas tetap masuk, tetapi rekonsiliasi belum bisa ditandatangani sampai celahnya terisi.
- **Impor ke rekening yang salah dapat dibatalkan utuh,** selama belum ada barisnya yang dicocokkan atau dijurnal.

**Masalah.** R-26.7 menolak berkas sama dan baris duplikat, tetapi BANK_STATEMENT tidak menyimpan hash dan barisnya tidak punya penanda unik. R-26.7 juga belum menjelaskan nasib baris baru dalam berkas yang sebagian sudah pernah dimuat. Ini sering terjadi bila bank mengunduh mutasi "30 hari terakhir".

| Opsi | Cara kerja | Hasil IG-02 | Kelebihan | Kekurangan |
| --- | --- | --- | --- | --- |
| A. Tolak seluruh berkas | Satu baris lama membuat berkas ditolak | Tetap 7 baris | Aturan paling sederhana | Pengguna harus memotong berkas bank secara manual, yang berisiko mengubah isinya |
| **B. Lewati baris lama** (rekomendasi) | Pratinjau menampilkan baris yang dilewati dan yang baru. Setelah dikonfirmasi, hanya baris baru yang masuk | 9 baris: 1 dilewati, 2 dimuat. Saldo akhir 516.285.000 | Berkas bank dipakai apa adanya | Perlu penanda unik per baris |
| C. Terima semua dengan tanda | Baris ganda masuk dan ditandai | 10 baris, 1.500.000 tercatat dua kali | Tidak ada baris hilang | Bertentangan dengan R-26.7 |

**Alasan memilih B.** Baris duplikat tetap ditolak sesuai R-26.7, tanpa menghambat baris yang sah.

**Aturan yang diusulkan:**
- Berkas dengan hash sama ditolak untuk rekening yang sama.
- Penanda baris terdiri dari rekening, tanggal, nominal, referensi, keterangan, dan nomor urut kemunculan. Nomor urut membuat dua transaksi yang memang kembar dalam satu hari tetap masuk.
- Setelah dimuat, saldo akhir hitung harus sama dengan saldo akhir berkas. Bila berbeda, impor dibatalkan. Pemeriksaan ini menangkap baris kembar yang salah dilewati.
- Baris baru pada periode yang rekonsiliasinya sudah SIGNED ditolak sampai rekonsiliasi dibuka kembali (R-27.4).

**Perlu konfirmasi Treasury:** contoh berkas dari tiap bank (CFG-Q05), untuk memastikan kolom referensi dan saldo berjalan tersedia.

### TS-04 · Satu jurnal untuk beberapa baris koran

**Keputusan (K59): opsi A.** Kalimat R-26.5 sudah diperbaiki di DOC-09. Satu kelompok berisi satu baris koran dengan beberapa jurnal, atau satu jurnal dengan beberapa baris koran. Potongan bank dijurnal dulu, lalu ikut dipilih supaya totalnya sama.

**Masalah.** R-29.4 dan AC-055c sudah mengizinkan pencocokan satu ke banyak (1:N) dan banyak ke satu (N:1) bila totalnya sama. Dua hal belum rapi:
- R-26.5 menyebut satu baris jurnal hanya dicocokkan satu kali, sehingga bisa dibaca melarang 1:N.
- 1:N dan N:1 tercantum di FR-055 yang berprioritas P1, sedangkan pencocokan manual ada di FR-046 yang P0.

| Opsi | Cara kerja | Kelebihan | Kekurangan |
| --- | --- | --- | --- |
| **A. Manual saat go-live** (rekomendasi) | Treasury memilih beberapa baris di kedua sisi. Sistem menerima bila totalnya sama. Usulan kandidat otomatis tetap P1 | Setoran bertahap dan gabungan bisa diselesaikan sejak awal | Layar pencocokan perlu pilihan ganda sejak go-live |
| B. Hanya satu ke satu | 1:N dan N:1 menunggu P1 | Layar lebih sederhana | Tiga dari tujuh baris koran A1 pada data uji tidak bisa dicocokkan. Rekonsiliasi tidak bisa ditandatangani, dan CL-07 menahan tutup periode |

**Usulan perbaikan kalimat R-26.5:** "Satu baris jurnal hanya boleh berada dalam satu kelompok pencocokan aktif. Satu kelompok dapat berisi beberapa baris koran atau beberapa baris jurnal, dengan total kedua sisi sama." Skema perlu menolak pasangan aktif yang sama dan menyimpan penanda kelompok.

### TS-03 · Impor master ganda

**Keputusan (K60): perbaikan di bawah dipakai.** Hash dihitung dari isi baris, bukan dari berkasnya. Yang belum selesai: master tingkat grup, misalnya Item, tidak punya PT, sedangkan kuncinya memakai PT (DOC-25 §8).

**Masalah.** Kunci unik IMPORT_BATCH memuat versi pratinjau. Berkas yang sama bisa di-commit lagi setelah pratinjau diulang. Master berkode masih tertahan OPS-VAL-001, tetapi jenis impor tanpa kode unik tidak.

**Perbaikan yang diusulkan.** Hanya satu batch berstatus COMMITTED untuk PT, jenis, dan hash yang sama. Pratinjau boleh diulang tanpa batas. Alternatifnya, yaitu mengandalkan kode master saja, tidak disarankan karena tidak melindungi semua jenis impor.

### TS-05 · Jenis laporan ekspor

**Keputusan (K61): perbaikan di bawah dipakai, dan FR-032 naik ke P0.** Ditambah Daftar PPh dipotong (RPT-OPS-21, prioritasnya masih **Usulan**) dan tiga laporan properti (RPT-OPS-22 sampai RPT-OPS-24).

**Masalah.** DOC-18 §12 menetapkan semua laporan operasional dapat diekspor. REPORT_EXPORT_JOB baru mengenal GL, TRIAL_BALANCE, PROFIT_LOSS, BALANCE_SHEET, dan DIMENSION.

**Perbaikan yang diusulkan.** Tambahkan 13 laporan operasional P0: RPT-OPS-01 sampai RPT-OPS-09, RPT-OPS-16, RPT-OPS-17, RPT-OPS-19, dan RPT-OPS-20. Laporan P1 ditambahkan saat dibangun. Mengekspor langsung dari tabel di layar tidak disarankan, karena melewati pemeriksaan scope dan masa berlaku (R-16.3, R-16.4).

### Bukti uji pada skema

[uji-skema.mjs](uji-penerimaan/tools/uji-skema.mjs) menguji aturan TS-01 sampai TS-06 langsung pada draf migrasi 0.8 di PGlite. Semua kendalanya sudah masuk migrasi, sehingga kendala usulan sementara dihapus.

| Kode | Hasil pada draf migrasi 0.8 |
| --- | --- |
| TS-01 | Isi file sama untuk rekening yang sama ditolak, untuk rekening lain diterima. Baris lama dari file yang tumpang tindih ditolak. Transaksi kembar, baris mirip, dan muat ulang setelah dibatalkan diterima |
| TS-02 | Impor kedua dengan isi sama ditolak. Impor tambahan yang berbeda, pratinjau ulang, dan muat ulang setelah dibatalkan diterima |
| TS-03 | Batch COMMITTED kedua dengan isi sama ditolak. Pratinjau ulang tetap diterima |
| TS-04 | Pasangan ganda dan baris di dua kelompok ditolak. 1:N, N:1, dan pencocokan ulang setelah dibatalkan diterima |
| TS-05 | Ekspor umur piutang diterima. Jenis laporan yang tidak terdaftar ditolak |
| TS-06 | Lima jenis saldo diterima. Faktur yang sudah dimuat, nomor angsuran kembar, pihak yang salah, dan piutang minus ditolak. Umur faktur contoh K63 per 15 April 2027 terbagi 10 juta, 10 juta, dan 10 juta |

Berikut ini tugas layanan aplikasi, sehingga belum teruji di sini: perhitungan sidik isi TS-02, kesamaan total TS-04, kecocokan saldo akhir TS-01, serta total sisa angsuran dan pembentukan faktur dari baris impor TS-06.

### Dampak keputusan

Dokumen `DOC/` sudah diubah. Yang tersisa ada di dua kolom terakhir.

| Kode | Dokumen yang berubah | Migrasi SQL | Skenario |
| --- | --- | --- | --- |
| TS-06 | DOC-09 R-13.7, R-13.8, R-13.12, R-13.13; DOC-10 §3.7A; DOC-18 FR-MD-011, BR-OPS-038, BR-OPS-040, BR-OPS-041; DOC-20 OPENING_PARTY_LINE | Sudah | Belum: skenario faktur pembuka, termasuk yang dicicil, dan kelebihan bayar pelanggan |
| TS-02 | DOC-09 R-13.4, R-13.9 sampai R-13.11; DOC-18 FR-MD-012, BR-OPS-039; DOC-06; DOC-20 | Sudah | IG-04 tetap. Belum: impor tambahan dengan alasan, dan pembatalan impor |
| TS-01 | DOC-09 R-26.7 sampai R-26.12, DOC-06 | Sudah | IG-01 tetap, IG-02 disesuaikan. Belum: baris mirip, tanggal terlewat, dan pembatalan impor |
| TS-04 | DOC-09 R-26.5, R-26.13, R-29.4; DOC-02 FR-046, FR-055; DOC-06 | Sudah | RK-02 tetap |
| TS-03 | DOC-09 R-34.16, DOC-18 OPS-VAL-068, [04-ERD](04-ERD.md), [As Reference 03](../03-arsitektur-dan-data.md) | Sudah | IG-07 dan IG-08 tetap. Belum: impor berkas yang sama dua kali di satu PT |
| TS-05 | DOC-02 FR-032, DOC-09 R-16.5, DOC-18 §12, DOC-06 | Sudah | EK-04 tetap |

Skenario yang belum ada ditambahkan setelah pemutusnya mengonfirmasi.

### Butir lain yang memengaruhi angka

Dataset ini belum memuat saldo awal piutang dan utang (TS-06). Contoh angka untuk opsi C ada di [dokumen 17 §2](17-Finance-Decision-Record.md#contoh-angka). Semua faktur dibuat setelah cut-over.

Kode akun usulan (workshop COA), CFG-P08, serta C-02 dan C-06 di [dokumen 15](15-Posting-and-Period-Close-Walkthrough.md#pertanyaan-terbuka-dan-keputusan-yang-diperlukan) juga masih terbuka. Dataset memakai tanggal posting pembayaran apa adanya, sehingga perlu ditinjau lagi bila C-06 memutuskan aturan lain.

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 0.7 | 31 Desember 2026 | §9: TS-06 opsi A diputuskan tim proyek, terbuka untuk koreksi (DOC-25 K98). |
| 0.6 | 31 Desember 2026 | §9: hubungan dengan dokumen 17. TS-06 tetap opsi A (K49), menunggu Finance Controller. |
| 0.5 | 29 Desember 2026 | §9: aturan TS-01 diuji langsung pada draf migrasi 0.8. |
| 0.4 | 29 Desember 2026 | §9: aturan TS-02 dan TS-06 diuji langsung pada draf migrasi 0.7. |
| 0.3 | 29 Desember 2026 | §9: lembar keputusan diisi dari DOC-25 K49, K57 sampai K61, K63, dan K64, status konfirmasi, selisih dengan rekomendasi, bukti uji pada migrasi 0.6, dan sisa pekerjaan. IG-02 mengikuti K58. |
| 0.2 | 28 Desember 2026 | §9 menjadi bahan keputusan: lembar keputusan, opsi, alasan, contoh angka, bukti uji, dan dampak dokumen. Koreksi TS-04: 1:N dan N:1 sudah diizinkan R-29.4, yang terbuka adalah kalimat R-26.5 dan cakupan go-live. Koreksi TS-05: kewajiban ekspor sudah ditetapkan DOC-18 §12. Koreksi TS-06: `project_code` sudah ada di template DOC-10 §3.7. |
| 0.1 | 28 Desember 2026 | Draf awal: dataset dua tenant, 57 skenario, 139 hasil harapan numerik, verifikasi, dan enam celah spesifikasi. |

---

**Acuan**  [DOC-09](../../DOC/04-Rancangan-Fungsional/DOC-09_FSD_Functional-Specification.md) · [DOC-06](../../DOC/05-Model-Data/DOC-06_ERD_Accounting-Data-Model.md) · [DOC-10](../../DOC/07-Konfigurasi-dan-SOP/DOC-10_CFG_Configuration-Workbook.md) · [DOC-18](../../DOC/02-Kebutuhan/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-25](../../DOC/01-Keputusan-dan-Pertanyaan/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](15-Posting-and-Period-Close-Walkthrough.md) · [Berikutnya](17-Finance-Decision-Record.md) · [Indeks](README.md)
