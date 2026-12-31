# Rekening bank dan rekonsiliasi (M11): alur

Modul ini memastikan catatan bank di pembukuan sama dengan rekening koran. Setiap uang masuk dan keluar dicocokkan dengan jurnalnya, lalu hasilnya ditandatangani per rekening per bulan. Satu rekening boleh dipakai beberapa project dalam PT yang sama, jadi modul ini juga menunjukkan berapa uang milik tiap project di rekening itu.

| | |
|---|---|
| Dipakai oleh | Treasury Grup, yang di Isykariman dipegang Finance HO, untuk semua rekening semua PT. Finance PT memposting jurnal yang disiapkan Finance HO. Finance BU dan Finance project tidak merekonsiliasi; mereka menjelaskan dan melengkapi bukti mutasi yang belum cocok. Saat memeriksa bukti bayar unit, Finance project bisa melihat uang masuk yang belum dicatat, tanpa bisa mencocokkannya (DOC-25 K37). Controller memantau saldo project |
| Kapan | Setiap bulan sebelum tutup buku, lebih baik setiap minggu untuk rekening yang ramai. Juga saat PT membuka rekening baru, atau saat dana dipindahkan antar-project |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Finance HO (Treasury Grup)<br/>Unggah rekening koran dari bank"] --> B["Sistem<br/>Cocokkan dengan jurnal:<br/>nominal sama, selisih<br/>paling lama 3 hari"]
    B --> C{"Masih ada mutasi<br/>yang belum cocok?"}
    C -->|Ya| D{"Jurnalnya<br/>sudah ada?"}
    D -->|Sudah| E["Finance HO<br/>Cocokkan manual"]
    D -->|Belum| F["Finance HO<br/>Siapkan jurnal dan pilih project.<br/>Finance BU/project melengkapi bukti"]
    F --> G["Finance PT<br/>Posting jurnal"]
    E --> C
    G --> C
    C -->|Tidak| H["Periksa selisih<br/>dan saldo per project"]
    H --> I["Atasan di Finance HO<br/>Tandatangani rekonsiliasi"]
    I --> J["Syarat tutup buku<br/>untuk rekening ini terpenuhi"]
```

Penyiap dan penanda tangan harus dua orang berbeda: staf Finance HO menyiapkan, atasannya di Finance HO menandatangani (DOC-25 K25).

## Rekonsiliasi bank dan rekening koran

_SOP-21_

| Item | Isi |
|---|---|
| Tujuan | Memastikan setiap mutasi di rekening koran semua PT tercatat di buku dengan project yang benar, dan saldo buku cocok dengan saldo bank. |
| Pelaksana | **Treasury Grup** di tingkat Organisasi (`GROUP_TREASURY`: `bank.statement.import`, `bank.reconcile`, `bank.reconciliation.sign`), di Isykariman dipegang Finance HO: staf menyiapkan, atasannya menandatangani (DOC-25 K25). Finance PT memposting jurnal dari rekening koran bila CFG-P01 = `PREPARE`. Finance BU dan Finance project tidak merekonsiliasi; mereka menjelaskan dan melengkapi bukti mutasi yang belum cocok. |
| Frekuensi/pemicu | Minimal bulanan sebelum tutup buku (SOP-17, H+1 s.d. H+3); disarankan mingguan untuk rekening bervolume tinggi. Untuk rekening penerimaan unit properti, impor mutasi mingguan masih **Usulan**; sekarang rekening koran diperoleh sekitar sebulan sekali (DOC-25 K37). |
| Prasyarat | Rekening terdaftar dengan project pemakainya (SCR-30); file rekening koran tersedia dalam format CFG-Q05 (awal: CSV per bank). |
| Menu | Cash & Bank → Bank Statement & Matching (SCR-31), Cash & Bank → Bank Reconciliation (SCR-32) |

**Langkah**

1. Buka **Cash & Bank → Bank Statement & Matching**, pilih rekening dan periode, klik **Impor** lalu unggah file rekening koran apa adanya, tanpa dipotong. Periksa pratinjau: baris yang dilewati, baris baru, dan baris mirip. Untuk baris mirip, pilih **Sama** atau **Transaksi lain**, lalu klik **Simpan** (DOC-25 K58). Bila tombol **Anggap sama semua** tersedia, baca dulu beberapa barisnya sebelum menekan; tombol itu baru dibuat bila contoh file bank membuktikan perlu (DOC-25 K92).
2. Klik **Cocokkan Otomatis**. Sistem mencocokkan mutasi ke baris jurnal akun bank berdasarkan aturan CFG-Q04 (nominal, tanggal, referensi, kode project). Baris yang cocok mendapat project dari jurnalnya.
3. Tinjau baris **UNMATCHED**:
   - **Ada di bank, belum di buku** (biaya admin, bunga, setoran tanpa keterangan): klik **Buat Jurnal dari Baris Ini**. Pilih project (wajib). Untuk rekening bersama, sistem mengusulkan alokasi pro-rata saldo project atau project default rekening (CFG-Q06).
     - Bila CFG-P01 = `PREPARE`: jurnal tersimpan sebagai draft dan diteruskan ke Finance PT untuk diposting (SOP-07).
     - Bila CFG-P01 = `PREPARE_POST`: Treasury Grup memposting sendiri. Bila CFG-P02 = Tidak, pemosting harus orang lain dari pembuat draft (SOD-08).
   - **Ada di buku, belum di bank** (cek/transfer belum kliring): biarkan sebagai item dalam perjalanan.
   - **Tidak relevan** (mis. koreksi bank yang saling meniadakan): tandai **IGNORED** dengan alasan.
4. Cocokkan manual baris yang tersisa: pilih baris rekening koran dan baris jurnal, klik **Cocokkan**. Bila satu transfer membayar beberapa unit atau faktur, pilih satu mutasi dan semua jurnalnya; begitu juga satu jurnal untuk beberapa mutasi. Total kedua sisi harus sama. Bila bank memotong biaya, buat dulu jurnal biayanya, lalu ikut pilih (DOC-25 K59).
5. Buka **Cash & Bank → Bank Reconciliation**, pilih rekening dan periode. Periksa: saldo buku + item dalam perjalanan − mutasi belum dicatat = saldo rekening koran. Periksa juga **saldo per project**.
6. Klik **Tandatangani**. Bila CFG-P03 = Tidak, penanda tangan harus berbeda dari penyiap (SOD-09).

| Item | Isi |
|---|---|
| Kontrol | Tanda tangan ditolak bila masih ada mutasi tanpa jurnal/project (ACC-VAL-038). Pemindahan dana antar-project dalam rekening yang sama tidak menghasilkan mutasi bank dan tidak perlu dicocokkan (SOP-22). File yang tumpang tindih tidak membuat baris ganda, dan saldonya harus sama dengan saldo di file. Salah rekening: batalkan impornya selama belum ada baris yang dicocokkan. Rekonsiliasi yang ditandatangani menjadi syarat CL-07 tutup buku. Semua aksi tercatat di audit trail. |
| Hasil | Rekonsiliasi bank per rekening per periode, ditandatangani, dengan saldo per project. |
| Referensi | FD-26, FD-27; FR-045–FR-047, BR-021, BR-022; R-BANK-01–R-BANK-05; CFG-P01–P03, CFG-Q03–Q06; SWL-13, SD-08 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| ACC-VAL-035 | Baris jurnal bank belum memilih rekening atau project tidak terdaftar di rekening. Perbaiki di draft. |
| ACC-VAL-038 | Selesaikan semua baris UNMATCHED dan celah tanggal, atau minta penanda tangan lain (SOD-09). |
| ACC-VAL-045 | File sudah pernah dimuat, saldonya tidak cocok, atau periodenya sudah ditandatangani. Unduh ulang file dari bank, atau buka kembali rekonsiliasinya. |
| ACC-VAL-046 | Batalkan dulu pencocokan atau jurnal dari baris itu, lalu batalkan impornya. |
| ACC-VAL-047 | Total mutasi dan jurnal yang dipilih tidak sama, atau salah satunya sudah dicocokkan. Periksa pilihan, tambahkan jurnal biaya bank bila ada, atau batalkan pencocokan lama. |
| ACC-WARN-003 | Ada tanggal yang belum dimuat. Unduh mutasi untuk tanggal itu, lalu impor. |
| ACC-VAL-013 | Pemosting sama dengan pembuat draft padahal CFG-P02 = Tidak (SOD-08). Serahkan ke orang lain. |

## Pemindahan dana antar-project dan pemantauan saldo project

_SOP-22_

| Item | Isi |
|---|---|
| Tujuan | Memindahkan dana antar-project dalam satu rekening bersama tanpa mutasi bank, dan memantau agar saldo setiap project tidak negatif. |
| Pelaksana | Finance, default Accountant (`bank.internal_transfer`; DOC-25 K8, 17 Des 2026); pemantauan oleh Treasury Grup (Finance HO) dan Controller |
| Frekuensi/pemicu | Saat project membutuhkan dana dari project lain di rekening yang sama; saat muncul peringatan ACC-WARN-001 atau ACC-WARN-002; tinjauan mingguan saldo project. |
| Prasyarat | Rekening dipakai lebih dari satu project; persetujuan manajemen kedua project **(Perlu konfirmasi** bentuk persetujuannya**)**. |
| Menu | Cash & Bank → Bank Account (SCR-30), tab Saldo per Project dan aksi **Pemindahan Dana Antar-Project** |

**A. Memantau saldo project**

1. Buka **Cash & Bank → Bank Account**, pilih rekening bersama, buka tab **Saldo per Project**.
2. Perhatikan penanda:
   - **Kuning – ACC-WARN-001:** saldo project di bawah batas CFG-P04 (default Rp 100 jt; dapat berbeda per rekening). Rencanakan pendanaan sebelum pembayaran besar.
   - **Merah – ACC-WARN-002:** saldo project negatif, artinya project memakai dana project lain. Segera lakukan pemindahan dana atau setoran.
3. Peringatan yang sama tampil di Ringkasan laporan berjenjang dan saat posting jurnal bank.

**B. Mencatat pemindahan dana antar-project**

1. Pada rekening bersama, klik **Pemindahan Dana Antar-Project**.
2. Pilih **project pemberi**, **project penerima**, nominal, tanggal, dan alasan.
3. Simpan dan ajukan sesuai aturan approval PT. Sistem membentuk jurnal: bank project penerima bertambah, bank project pemberi berkurang, diseimbangkan dengan akun **Rekening antar-project** (BR-017).

| Item | Isi |
|---|---|
| Kontrol | Jurnal pemindahan tidak memiliki mutasi di rekening koran dan dikecualikan dari pencocokan. Akun Rekening antar-project harus bernilai nol di tingkat PT. Bila CFG-P05 = Ya, posting yang membuat saldo project negatif ditolak (ACC-VAL-037); default hanya peringatan. Saldo negatif pada akhir periode wajib dijelaskan (CL-08). |
| Hasil | Saldo rekening per project terpantau dan pemindahan dana terdokumentasi. |
| Referensi | FD-25; FR-050, FR-051, BR-017; R-BANK-03, R-BANK-06; CFG-P04, CFG-P05; SWL-15 |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Membayar pemasok dan menerima uang pelanggan | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) (M14, M15) |
| Pengajuan dan persetujuan pengeluaran | [SPK dan pengeluaran](../spk-pengeluaran/alur.md) (M17) |
| Persetujuan dan pembatalan jurnal | [Voucher](../voucher/alur.md) (M3, M4) |
| Daftar periksa tutup buku | [Tutup buku](../tutup-buku/alur.md) (M7) |
| PT mana bekerja di project mana, dan nilai parameter grup | [Organisasi](../organisasi/alur.md) (M9) |
| Perkiraan arus kas ke depan | Belum ada di rencana modul |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-21, SOP-22. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/bank/spec.md).
