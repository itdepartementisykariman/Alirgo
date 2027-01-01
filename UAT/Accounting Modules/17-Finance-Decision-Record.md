# Keputusan baku: saldo awal, impor, rekonsiliasi, dan ekspor

[Indeks](README.md) · [Skenario penerimaan](16-Finance-Acceptance-Scenarios.md) · [Penelusuran posting](15-Posting-and-Period-Close-Walkthrough.md) · [Pengujian](14-Testing-and-Acceptance-Criteria.md)

**v1.2 · 31 Desember 2026 · untuk Finance, Accounting, Treasury Grup, FC, dan tim teknis.** Dokumen ini menetapkan jawaban atas enam celah TS-01 sampai TS-06 dari [dokumen 16 §9](16-Finance-Acceptance-Scenarios.md#9-celah-spesifikasi-dan-keputusannya). Bila isinya berbeda dengan §9, dokumen ini yang berlaku. Opsi yang tidak dipilih dan perbandingannya tetap tersimpan di sana.

Butir bertanda **Usulan** adalah cara kerja yang diturunkan dari keputusan, tetapi belum disahkan pemilik proses. Butir tanpa tanda sudah ditetapkan.

> **Catatan penggabungan, 31 Desember 2026.** Bagian **TS-06** di dokumen ini (total GL saja) **berbeda** dengan [DOC-25](../../DOC/01-Keputusan-dan-Pertanyaan/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) K49, yang memuat faktur belum lunas satu per satu. Pengguna (System Analyst) menegaskan K49, sehingga rancangan, dokumen `DOC/`, dan draf SQL memakai **per faktur**. Pada 31 Desember 2026 tim proyek memutuskannya (K98), jadi pilihan C **tidak dipakai**. Finance Controller masih dapat mengoreksi sebelum saldo awal dimuat. Isi TS-06 di bawah disimpan apa adanya sebagai catatan. Untuk TS-01 sampai TS-05 arahnya sama dengan K57 sampai K61; rincian yang dipakai rancangan ada di DOC-25.

## 1. Ringkasan keputusan

| Kode | Keputusan | Pilihan di dokumen 16 |
| --- | --- | --- |
| [TS-06](#2-saldo-awal-dan-transaksi-sebelum-migrasi-ts-06) | Saldo awal ERP memakai data closing terakhir dari Accounting/Finance. Faktur yang belum lunas dan transaksi lain sebelum migrasi ditelusuri lewat dokumen sebelum sistem berjalan | C. Total GL saja. **Tidak dipakai**; yang berlaku per faktur (DOC-25 K49, K98) |
| [TS-02](#ts-02--impor-saldo-awal-ganda) | Berkas saldo awal yang sama ditolak. Akun dan project yang sudah terisi ditahan sampai ada alasan dan persetujuan | B |
| [TS-01](#ts-01--rekening-koran-ganda) | Baris rekening koran yang sudah ada dilewati, baris baru dimuat | B |
| [TS-04](#ts-04--satu-jurnal-untuk-beberapa-baris-koran) | Satu jurnal boleh dicocokkan dengan beberapa baris koran, dan sebaliknya, secara manual sejak go-live | A |
| [TS-03](#ts-03--impor-master-ganda) | Berkas master yang sama hanya bisa disimpan satu kali per PT dan jenis | Perbaikan disahkan |
| [TS-05](#ts-05--ekspor-laporan-operasional) | Laporan operasional P0 masuk daftar laporan yang bisa diekspor | Perbaikan disahkan |

## 2. Saldo awal dan transaksi sebelum migrasi (TS-06)

> **Tidak dipakai (DOC-25 K98).** Rancangan memakai saldo awal per faktur (DOC-25 K49, K63, K64). Lihat catatan di awal dokumen.

### Aturan

| Kode | Aturan | Status |
| --- | --- | --- |
| TS-06.1 | Sumber saldo awal tiap PT adalah data closing terakhir dari Accounting/Finance, diimpor lewat FD-13 | Ditetapkan |
| TS-06.2 | Piutang (1120) dan utang (2110) masuk sebagai **total saldo**. ERP tidak membuat faktur pembuka | Ditetapkan |
| TS-06.3 | Faktur yang belum lunas dan transaksi lain bertanggal sebelum migrasi ditelusuri lewat dokumen lama, bukan lewat layar ERP | Ditetapkan |
| TS-06.4 | Persediaan (1150) tidak ikut impor GL. Nilainya masuk lewat Stock Reconciliation Opening, dan 3900 harus kembali nol | Baseline, BR-OPS-028 |
| TS-06.5 | Saldo awal harus seimbang per project, sehingga angka closing perlu dirinci per akun dan project | Baseline, DOC-10 §3.7 |
| TS-06.6 | Pengaju dan penyetuju impor adalah orang yang berbeda | Baseline, SOD-03 |

Keputusan ini sejalan dengan CFG-M04, yang menetapkan migrasi saldo saja tanpa histori transaksi. Template FD-13 tidak berubah.

```mermaid
flowchart LR
    C["Data closing terakhir<br/>per PT, akun, project"] --> G["Impor saldo awal GL<br/>FD-13, tanpa 1150"]
    C --> S["Stock Reconciliation Opening<br/>D 1150 / K 3900"]
    G --> N{"Saldo 3900 nol?"}
    S --> N
    N -->|Ya| E["Saldo awal ERP selesai"]
    N -->|Tidak| P["Telusuri selisih"]
    L["Faktur dan dokumen<br/>sebelum migrasi"] --> A["Arsip dan daftar sisa<br/>faktur lama, di luar ERP"]
```

### Contoh angka

Closing satu project: bank 500.000.000, piutang 100.000.000, persediaan 40.000.000, utang 60.000.000, modal 580.000.000.

| Langkah | Debit | Kredit | Saldo 3900 sesudahnya |
| --- | --- | --- | ---: |
| Impor saldo awal GL | 1112.01 500.000.000<br/>1120 100.000.000<br/>3900 40.000.000 | 2110 60.000.000<br/>3100 580.000.000 | 40.000.000 debit |
| Saldo awal stok | 1150 40.000.000 | 3900 40.000.000 | 0 |

Total impor GL adalah 640.000.000 di kedua sisi.

### Dampak yang perlu diketahui pengguna

- **Umur piutang dan utang (RPT-OPS-09)** hanya memuat faktur yang dibuat di ERP. Umur faktur lama dibaca dari daftar di luar ERP.
- **Total laporan umur tidak sama dengan saldo GL** selama faktur lama belum lunas. Selisihnya harus sama dengan sisa pada daftar faktur lama.
- **Pembayaran faktur lama tidak bisa dialokasikan** di Payment Entry, karena fakturnya tidak ada di ERP. Sisa pembayaran di Payment Entry otomatis menjadi uang muka (R-33.3), sehingga jalur itu tidak cocok untuk faktur lama.
- **Batas kredit (BR-OPS-030)** tidak menghitung piutang lama.

### Cara kerja faktur lama setelah go-live (Usulan)

| Kode | Usulan | Pemilik yang mengesahkan |
| --- | --- | --- |
| TS-06.7 | Pelunasan dicatat dengan voucher jurnal: piutang D 1112.nn / K 1120, utang D 2110 / K 1112.nn. Nomor faktur lama dan nama mitra ditulis di keterangan. Polanya sama dengan cara sementara K24 | Finance Controller |
| TS-06.8 | Accounting menyimpan satu daftar sisa faktur lama per PT dan project. Total awalnya sama dengan saldo 1120 dan 2110 yang diimpor | Finance Controller |
| TS-06.9 | Setiap tutup bulan, saldo GL dicocokkan: GL = total laporan umur ERP + sisa daftar faktur lama | Finance Controller |
| TS-06.10 | Faktur bertanggal sebelum migrasi tidak dibuat ulang di ERP, agar piutang, utang, dan pendapatan tidak tercatat dua kali | Finance Controller |
| TS-06.11 | Bila closing dikoreksi setelah diimpor, gunakan pembalik lalu impor ulang, atau impor tambahan dengan alasan (R-13.4) | Finance Controller |

**Contoh pencocokan TS-06.9.** Piutang awal 100.000.000. Pelanggan melunasi faktur lama 30.000.000, lalu terbit faktur baru 11.100.000 di ERP. GL 1120 menjadi 81.100.000. Laporan umur menampilkan 11.100.000 dan daftar faktur lama tersisa 70.000.000. Jumlah keduanya 81.100.000, sehingga cocok.

## 3. Impor, rekonsiliasi, dan ekspor

### TS-02 · Impor saldo awal ganda

| Kode | Aturan |
| --- | --- |
| TS-02.1 | Berkas dengan isi persis sama ditolak untuk PT yang sama |
| TS-02.2 | Bila pasangan akun dan project sudah punya saldo awal, pengajuan ditahan sampai pengaju mengisi alasan per baris dan CONTROLLER menyetujui |
| TS-02.3 | Impor tambahan yang berbeda tetap diizinkan sesuai R-13.4 |
| TS-02.4 | Bila impor pertama sudah dibalik, berkas yang sama bisa diimpor lagi |

### TS-01 · Rekening koran ganda

| Kode | Aturan |
| --- | --- |
| TS-01.1 | Berkas yang sama ditolak untuk rekening yang sama |
| TS-01.2 | Pratinjau menampilkan baris yang dilewati dan baris baru. Setelah dikonfirmasi, hanya baris baru yang masuk |
| TS-01.3 | Baris dikenali dari rekening, tanggal, nominal, referensi, keterangan, dan urutan kemunculan, sehingga dua transaksi kembar yang sah tetap masuk |
| TS-01.4 | Saldo akhir hitung harus sama dengan saldo akhir berkas. Bila berbeda, impor dibatalkan |
| TS-01.5 | Baris baru pada periode yang rekonsiliasinya sudah SIGNED ditolak sampai rekonsiliasi dibuka kembali (R-27.4) |

### TS-04 · Satu jurnal untuk beberapa baris koran

| Kode | Aturan |
| --- | --- |
| TS-04.1 | Pencocokan manual 1:N dan N:1 tersedia saat go-live. Total kedua sisi harus sama dan dikonfirmasi Treasury Grup (R-29.4) |
| TS-04.2 | Satu baris jurnal hanya boleh berada dalam satu kelompok pencocokan aktif. Kalimat ini menggantikan bagian kedua R-26.5 |
| TS-04.3 | Usulan pasangan otomatis untuk 1:N dan N:1 tetap P1 (FR-055) |

### TS-03 · Impor master ganda

| Kode | Aturan |
| --- | --- |
| TS-03.1 | Hanya satu impor berstatus COMMITTED untuk PT, jenis, dan isi berkas yang sama |
| TS-03.2 | Pratinjau boleh diulang tanpa batas |

### TS-05 · Ekspor laporan operasional

| Kode | Aturan |
| --- | --- |
| TS-05.1 | Daftar ekspor ditambah 13 laporan P0: RPT-OPS-01 sampai RPT-OPS-09, RPT-OPS-16, RPT-OPS-17, RPT-OPS-19, dan RPT-OPS-20 |
| TS-05.2 | Ekspor mengikuti scope pengguna dan masa berlaku tautan (R-16.3, R-16.4) |

## 4. Bukti uji

| Kode | Pemeriksaan pada skema rancangan | Hasil |
| --- | --- | --- |
| TS-01 | Berkas dan baris ganda ditolak. Transaksi kembar dan berkas sama untuk rekening lain diterima | Lulus |
| TS-02 | Berkas sama ditolak. Impor tambahan yang berbeda diterima | Lulus |
| TS-03 | Simpan kedua ditolak. Pratinjau ulang diterima | Lulus |
| TS-04 | Pasangan aktif ganda ditolak. 1:N dan pencocokan ulang setelah dibatalkan diterima | Lulus |
| TS-05 | Ekspor umur piutang dan utang (RPT-OPS-09) diterima | Lulus |
| TS-06 | Saldo closing dengan total 1120 dan 2110 diterima impor tanpa mengubah skema. Saldo 3900 menjadi nol menurut hitungan contoh §2, belum lewat posting | Lulus |

Skrip [uji-skema.mjs](uji-penerimaan/tools/uji-skema.mjs) semula memasang kendala TS-01 sampai TS-05 sementara di database uji. Di branch rancangan, kendala itu **sudah masuk draf migrasi SQL**, dan ujinya berjalan langsung pada draf itu.

**Uji di tingkat aplikasi** dinyatakan sudah dilakukan oleh tim proyek pada 31 Desember 2026. Buktinya belum dilampirkan di repositori ini. Lengkapi tabel berikut agar bisa dipakai sebagai dasar keputusan rilis:

| Pemeriksaan | Versi build | Pelaksana | Waktu | Hasil dan bukti |
| --- | --- | --- | --- | --- |
| TS-01.4 saldo akhir berkas | | | | |
| TS-02.2 pemeriksaan akun dan project | | | | |
| TS-04.1 kesamaan total | | | | |
| TS-06.1 impor closing | | | | |

## 5. Kriteria penerimaan

| Kode | Given | When | Then |
| --- | --- | --- | --- |
| TS-06 | Closing pada contoh §2 | Saldo awal GL dan stok disetujui | 1120 = 100.000.000, 2110 = 60.000.000, 1150 = 40.000.000, 3900 = 0. Tidak ada faktur pembuka |
| TS-06 | Saldo awal di atas, belum ada faktur baru | RPT-OPS-09 dibuka | Total piutang dan utang nol. Selisih terhadap GL sama dengan daftar faktur lama |
| TS-06 | Berkas closing yang memuat 1150 | Diimpor lewat FD-13 | Ditolak (IG-06) |
| TS-02 | Saldo awal A1 sudah POSTED | Berkas sama diimpor lagi | Ditolak. Bank awal tetap 500.000.000 (IG-04) |
| TS-01 | Koran A1 April sudah dimuat, 7 baris | Koran tumpang tindih berisi 3 baris diimpor | 1 dilewati, 2 dimuat. Total 9 baris, saldo akhir 516.285.000 (IG-02) |
| TS-04 | RCV-02 senilai 25.500.000 masuk bank dalam dua baris | Treasury mencocokkan keduanya | Diterima karena total sama (RK-02) |
| TS-03 | Berkas master sudah disimpan | Pratinjau diulang lalu disimpan lagi | Ditolak |
| TS-05 | Umur piutang A1 per 30 April | Diekspor | Total 437.560.000, sama dengan layar (EK-04) |

## 6. Pelengkap dokumentasi

Butir ini tidak mengubah rancangan dasar.

| No | Kebutuhan | Dari | Kegunaan | Status |
| --- | --- | --- | --- | --- |
| 1 | Contoh berkas rekening koran dari tiap bank | Finance, Treasury Grup | Menetapkan susunan kolom impor per bank (CFG-Q05) | Menunggu |
| 2 | Akun untuk DP lebih bayar | Finance | Melengkapi SOP | Menunggu. Rujukan saat ini: kelebihan penerimaan pelanggan masuk 2123 (R-33.3, DOC-25 K98), dan untuk properti 2121 sebelum PPJB atau 2122 sesudahnya (DOC-25 K19) |

## 7. Tindak lanjut

| Pekerjaan | Pemilik | Batas waktu |
| --- | --- | --- |
| Lengkapi nama pemutus dan tanggal pada §8 | Finance Controller, Treasury Grup, FC | Review 2.4.1, 4–5 Jan 2027 |
| ~~Sahkan atau ubah usulan TS-06.7 sampai TS-06.11~~ Tidak diperlukan, karena TS-06 pilihan C tidak dipakai (DOC-25 K98) | Finance Controller | Review 2.4.1, 4–5 Jan 2027 |
| Pastikan FR-032 (ekspor, P1) ikut go-live bersama laporan P0 | FC | 22 Feb 2027, sebelum 4.1.6 |
| Sesuaikan cakupan importer AR/AP pada tugas 4.1.5 dan uraian saldo awal AR/AP di DOC-25 (AL-27, AL-31, inventaris no. 7) | FC, PM | 15 Feb 2027, sebelum 4.1.5 |
| Ubah R-13.4, R-26.5, dan R-26.7 di DOC-09, FR-055 di DOC-02, serta DOC-06. Tambahkan cara kerja faktur lama ke DOC-11 | FC | Sebelum tugas terkait dimulai |
| Masukkan kendala TS-01 sampai TS-05 ke migrasi SQL | Tim teknis | TS-02 sebelum 3.2.1, TS-03 sebelum 4.1.5, sisanya sebelum 4.1.6 |
| Daftarkan dokumen ini dan kode keputusan resminya di DOC-14 | FC | Setelah §8 lengkap |

## 8. Pengesahan

Keputusan diterima dari tim proyek pada 31 Desember 2026. Nama pemutus belum disebutkan, sehingga kolomnya dikosongkan.

| Lingkup | Peran | Nama | Tanggal |
| --- | --- | --- | --- |
| TS-02, TS-06 | Finance Controller | | |
| TS-01, TS-04 | Treasury Grup | | |
| TS-01, TS-02, TS-04, TS-06 | FC | | |
| TS-03, TS-05 | Tim teknis, diketahui FC | | |

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
| --- | --- | --- |
| 1.2 | 31 Desember 2026 | TS-06 pilihan C tidak dipakai; saldo awal per faktur diputuskan tim proyek, terbuka untuk koreksi Finance Controller (DOC-25 K98). |
| 1.1 | 31 Desember 2026 | Digabung dengan rancangan: TS-06 ditandai berbeda dengan K49 dan menunggu Finance Controller, status kendala SQL diperbarui, tautan disesuaikan dengan susunan folder baru. |
| 1.0 | 31 Desember 2026 | Keputusan TS-01 sampai TS-06 dibakukan. TS-06 memakai saldo closing, bukan faktur pembuka per dokumen yang direkomendasikan sebelumnya. |

---

**Acuan**  [DOC-09](../../DOC/04-Rancangan-Fungsional/DOC-09_FSD_Functional-Specification.md) · [DOC-10](../../DOC/07-Konfigurasi-dan-SOP/DOC-10_CFG_Configuration-Workbook.md) · [DOC-18](../../DOC/02-Kebutuhan/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-25](../../DOC/01-Keputusan-dan-Pertanyaan/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) · [Task list](../../DOC/01-Keputusan-dan-Pertanyaan/Task%20list%20ALIRGO_ERP.md)

[Sebelumnya](16-Finance-Acceptance-Scenarios.md) · [Indeks](README.md)
