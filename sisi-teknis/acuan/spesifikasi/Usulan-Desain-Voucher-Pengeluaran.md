# Usulan desain: Voucher Pengeluaran dan pengeluaran non-PO

| | |
|---|---|
| Versi | 0.17 · 31 Desember 2026 |
| Status | Rancangan disetujui pengguna 31 Desember 2026 (DOC-25 K94, K96). Tabel, batas persetujuan, daftar awal jenis biaya, dan jalur tagihan kontraktor diputuskan tim proyek di hari yang sama (K98), terbuka untuk koreksi. **Masih menunggu** Accounting untuk jurnalnya (§11 no. 2 dan 3) dan Finance untuk bentuk cetaknya (§11 no. 4); kedua bagian itu belum final |
| Kebutuhan | FR-PU-021 dan FR-PU-031 (P0), FR-PU-012 dan FR-PU-013 ([DOC-18](Kebutuhan-Modul-Operasional_DOC-18.md)) |
| Keputusan dasar | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) B2, B6, K1, K3–K7, K9, K16, K20, K26, K30, K45, K47–K49, K66, K94, **K96**; usulan K62; [DOC-26](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) X-01 s.d. X-04 |
| Target | Lolos gate desain 3.4.1, 15 Januari 2027 |

## 1. Ringkasan

Voucher Pengeluaran (VP) adalah dokumen internal untuk memeriksa tagihan dan mengizinkan uang keluar. Dokumen ini berbeda dari Purchase Invoice (PI), yaitu tagihan dari vendor. Aturannya sudah diputuskan, tabelnya sudah ada di draf SQL (DOC-25 K94), dan layarnya sudah disetujui pengguna (K96). Jurnalnya dipakai sejak K98, terbuka untuk koreksi Accounting. Aturan layar yang berlaku ada di [DOC-09](Spesifikasi-Fungsional_DOC-09.md) FD-43 dan FD-44; bila berbeda, DOC-09 yang dipakai.

Inti rancangan:

1. **Setiap VP merujuk tepat satu PI.** Belanja Langsung dan pengeluaran non-PO sudah disimpan sebagai PI (FD-37), jadi semua sumber memakai satu rujukan yang sama.
2. **VP sendiri tidak membentuk jurnal**, kecuali biayanya dibagi ke PT atau project lain. Utang dijurnal oleh PI, uang keluar dijurnal oleh Payment Entry (PE).
3. **Persetujuan memakai WFT-08.** Tidak ada kolom persetujuan di tabel VP.
4. **Satu transfer boleh melunasi beberapa VP** bila PT, project, penerima, dan rekening tujuannya sama.
5. **Pembayaran besar melewati otorisasi kedua.** Batas dan penyetujunya diisi di pengaturan (D-VP-11).

Empat celah di dokumen sekarang yang ditutup rancangan ini:

- DBO bisa ikut mengotorisasi VP, karena DBO memakai role `APPROVER` yang sama dengan Finance (§3, D-VP-05). **Ditutup 30 Des 2026:** DBO memakai role sendiri tanpa hak otorisasi (DOC-25 K77).
- Pembelian CBD tidak bisa dibayar, karena VP material mewajibkan Surat Jalan dan foto barang, padahal barangnya belum dikirim (D-VP-06).
- VP yang dibagi ke tiga PT atau lebih gagal diposting, karena kunci anti-gandanya bentrok (D-VP-08).
- Batas nilai pembayaran (CFG-H01) tidak berlaku untuk VP, karena WFT-08 hanya punya satu otorisasi dan PE-nya tidak disetujui ulang (DOC-24 WF-GAP-12, D-VP-11).

Celah saldo awal utang, yang semula diimpor per akun tanpa rincian faktur, ditutup 28 Desember 2026: utang lama dimuat per faktur sebagai PI saldo awal (DOC-25 K49, §11 no. 7).

## 2. Lingkup

### 2.1 Pengeluaran mana yang lewat VP

| Pengeluaran | Lewat VP? | Pembuat VP |
|---|---|---|
| Tagihan vendor dari PO (CBD, COD, TOP) | Ya | Staf Procurement |
| Biaya non-PO yang dibayar transfer: listrik, internet, sewa, setoran pajak, BPJS | Ya | Finance, termasuk Finance cabang |
| Penggantian uang pribadi karyawan | Ya | Finance, termasuk Finance cabang |
| Tagihan kontraktor selama SPK belum dibuat di sistem (DOC-25 K66, diputuskan tim proyek 31 Des 2026 di K98, terbuka untuk koreksi) | Ya, sebagai biaya non-PO berbasis kontrak | Finance |
| Utang vendor dari saldo awal | Ya, setelah tersedia sebagai PI per faktur (**Usulan**, §11 no. 7) | Finance |
| Biaya yang sudah dibayar dari kas kecil | Tidak, uangnya sudah keluar | — |
| Pengembalian uang pelanggan (SOP-35) | Tidak, langsung PE dengan verifikasi (R-33.7). Batas Rp50.000.000 tetap berlaku lewat WFT-01 (DOC-25 K67) | — |
| Pelunasan antar-PT dan pindah dana antar-rekening | Tidak | — |

### 2.2 Di luar rancangan ini

- SPK, Opname Progres, addendum, BAST, serta DP dan retensi kontraktor (K66, TA-06).
- Isi ulang kas kecil lewat VP (TA-18, HD-11). Sementara memakai jurnal kas-bank biasa.
- Jadwal amortisasi otomatis untuk akun 1170 (K2). Rancangan ini hanya menyiapkan periode manfaatnya.
- Master Kontrak (K1). Nomor kontrak tetap diketik.

## 3. Keputusan rancangan

Semua butir di tabel ini disetujui pengguna lewat DOC-25 K94 dan K96, kecuali yang masih menunggu pihak lain (§11).

| ID | Masalah | Usulan | Alasan |
|---|---|---|---|
| D-VP-01 | DOC-20 §4.6A memakai `source_type` + `source_id` tanpa FK | Satu FK wajib ke `PURCHASE_INVOICE` | Belanja Langsung sudah berupa PI. Pertanyaan "akun kredit untuk VP tanpa PI" (DOC-25 §8, K20) ikut selesai karena VP tanpa PI tidak ada |
| D-VP-02 | Akun lawan biaya transfer sebelum dibayar belum ditetapkan (R-37.5). AC-PU-031a mengkredit bank saat disetujui, padahal uang belum keluar | Kredit **2110 Utang usaha** saat disetujui. Bank hanya dikredit PE | Sama dengan jurnal PI tanpa PR di FD-33, dan bank tidak tercatat dua kali |
| D-VP-03 | Belum jelas apakah satu tagihan boleh punya lebih dari satu VP | Boleh. Total VP aktif tidak melebihi nilai PI | FR-PU-013 mengizinkan bayar bertahap |
| D-VP-04 | Satu transfer untuk beberapa tagihan vendor yang sama belum diatur | Rujukan VP disimpan di **baris** PE (`PAYMENT_ENTRY_REFERENCE`) | Finance tidak perlu mentransfer satu per satu |
| D-VP-05 | `disbursement_voucher.authorize` dipegang `APPROVER`, dan DBO juga `APPROVER` dengan scope BU atau project | Langkah Authorize memakai `scope_basis = COMPANY` | K6: yang mengotorisasi adalah Finance. DBO hanya ber-scope BU atau project sehingga tidak masuk. Sejak DOC-25 K77 DBO memakai `BU_APPROVER`, yang tidak memegang hak ini, dan `APPROVER` hanya dapat diberikan untuk PT |
| D-VP-06 | Lampiran wajib material (invoice, SJ, foto) tidak bisa dipenuhi PO bertermin CBD | CBD cukup invoice. SJ dan foto menyusul di Purchase Receipt | CBD dibayar sebelum barang dikirim (DOC-26 M-06) |
| D-VP-07 | Alokasi per unit boleh dilengkapi setelah otorisasi, tetapi dokumen yang sudah diotorisasi terkunci | Alokasi unit memakai tabel tersendiri yang tidak memengaruhi jurnal (tempatnya di D-VP-16) | Admin Logistik dapat mengisi tanpa membuka kunci VP. Ditetapkan DOC-25 K94 |
| D-VP-08 | DOC-12 §6.7 memakai satu kunci idempotensi untuk semua jurnal. Satu voucher GL hanya bisa menunjuk satu voucher pasangan (`inter_company_ref_id`, DR-027), jadi PT pembayar bisa punya beberapa voucher dari satu VP, padahal kuncinya unik per PT (DR-011) | Tambahkan kode PT lawan di akhir kunci | Tanpa ini, VP dengan dua PT lawan atau lebih gagal diposting |
| D-VP-09 | WFT-08 belum punya jalur batal setelah diotorisasi (K9) | Tambah Request Cancel, Approve Cancel, dan Reject Cancel sesuai pola DOC-24 §7.1 | Mengikuti K9 |
| D-VP-10 | PE dari VP tidak disetujui lagi (K6), jadi pengotorisasi VP bisa membuat PE-nya sendiri | Pembuat PE tidak boleh pengotorisasi VP yang dibayar, baik level 1 maupun level 2 | Menjaga dua orang berbeda antara mengizinkan dan mentransfer |
| D-VP-11 | WFT-08 hanya punya satu otorisasi Finance, dan PE tidak disetujui ulang (K6). Batas CFG-H01 tidak pernah dibaca untuk pembayaran vendor (WF-GAP-12) | Tambah state **Pending Level 2 Approval**. Batasnya diisi di CFG-H01 untuk Voucher Pengeluaran, yaitu **Rp50.000.000** (DOC-25 K67, K98). Penyetujunya **Finance Controller** (`CONTROLLER`), dipilih pengguna 29 Des 2026. Batas dan penyetujunya disimpan di alur WFT-08 dan diubah di SCR-59 (DOC-25 K73). Level 1 tetap Finance (`APPROVER`). Nilai tepat di batas naik ke level 2. Bila batas kosong, cukup satu otorisasi | PO tidak punya persetujuan di atas Kepala Procurement berapa pun nilainya, jadi VP adalah pemeriksaan terakhir sebelum uang keluar |
| D-VP-12 | Satu tagihan boleh punya beberapa VP (D-VP-03), jadi batas level 2 dapat dihindari dengan memecah VP | Yang dibandingkan dengan batas adalah **nilai tagihan (PI) penuh termasuk PPN**, bukan nilai VP | Tagihan Rp60 juta yang dipecah menjadi dua VP Rp30 juta tetap naik ke level 2 |
| D-VP-13 | Selama SPK belum dibuat di sistem (K66), tagihan kontraktor lewat jalur non-PO, sehingga Kepala Procurement yang menyetujui SPK-nya tidak ikut memeriksa | Jenis Biaya punya penanda **Diketahui Procurement**. Bila Ya, VP-nya melewati Pending Acknowledgement | Nilai dan nomor SPK diperiksa orang yang tahu kontraknya |
| D-VP-14 | PPh yang dipotong dari kontraktor (K48) belum tampil di VP | Layar VP menampilkan **perkiraan** PPh dan jumlah transfer. Potongan resminya tetap di PE (PAYMENT_ENTRY_DEDUCTION), tidak disimpan di VP | Pengotorisasi melihat uang yang benar-benar keluar, dan angkanya tidak tersimpan dua kali |
| D-VP-15 | Biaya membangun unit dicatat sebagai persediaan 1462–1464 (K45), sedangkan OPS-VAL-047 hanya mengizinkan pembagian baris beban | Baris 1462–1464 boleh dibagi ke PT atau project lain. Bahan (1461) tetap lewat transfer stok | Tanpa ini tagihan kontraktor untuk dua project ditolak |
| D-VP-16 | Rincian unit disimpan di VP. Upah yang dibayar dari kas kecil tidak punya VP, jadi biayanya tidak bisa masuk ke unit, dan total 146x tidak cocok (K45 butir 6) | Rincian unit disimpan di **baris tagihan** (PURCHASE_INVOICE_ITEM_ALLOCATION), dengan pola yang sama seperti pembagian bahan (K44). Layar VP hanya menampilkannya | Berlaku untuk semua cara bayar dan tidak terisi dua kali bila tagihan punya beberapa VP |
| D-VP-17 | Biaya yang dibagi ke project lain tidak membawa kategori pekerjaan, sehingga RAB project itu tidak berkurang (K47) | Kolom kategori pekerjaan di baris pembagian. Wajib bila project tujuannya project properti | Sisa RAB kedua project tetap benar |
| D-VP-18 | Selama SPK belum dibuat di sistem, tidak ada yang membandingkan total tagihan dengan nilai kontraknya. OPS-VAL-046 hanya menangkap periode yang sama | Total tagihan dengan nomor SPK yang sama dibandingkan dengan nilai SPK di `BUDGET_MANUAL_USAGE` jenis CONTRACT. Bila lebih, atau nilainya belum dicatat: peringatan dan alasan wajib. Yang dijumlahkan nilai sebelum PPN sebesar yang diminta dibayar, termasuk DP dan retensi (BR-OPS-042). SPK dengan harga bersih dicatat sebelum potongan pajak (DOC-25 K92) | Memakai data yang sudah dicatat untuk RAB. Total DP, termin, dan retensi selalu sama dengan nilai SPK, apa pun cara DP dipotong |
| D-VP-19 | Satu orang Finance dapat mengubah nilai SPK, membuat tagihannya, lalu membuat vouchernya. Peringatan OPS-VAL-070 dapat dihindari dengan menaikkan nilai SPK lebih dulu | Bila pembuat tagihan sama dengan pencatat atau pengubah terakhir nilai SPK, sistem memperingatkan (OPS-VAL-088). VP menampilkan nilai SPK, pengubah terakhir dan waktunya, total yang sudah ditagih, sisanya, serta DP dan retensi (DOC-25 K90) | Finance di satu lokasi bisa hanya satu orang, jadi tidak diblokir. Kepala Procurement mendapat bahan untuk mencocokkan dengan SPK di kertas |
| D-VP-20 | Pembagian ke PT lain dulu harus berjumlah sama dengan nilai VP. Pada tagihan kontraktor, VP lebih kecil daripada biayanya karena dipotong uang muka dan retensi | Yang disimpan **hanya bagian yang dipindah**. Batasnya nilai biaya di baris tagihan. Sisanya otomatis ditanggung PT pembayar (DOC-25 K94) | Biaya 100, potongan 25, VP 75. PT B menanggung 40, jadi PT A 60. Memaksa jumlahnya 75 membuat biaya salah satu PT kurang catat |
| D-VP-21 | Bukti wajib tidak mengenal waktu, padahal NTPN baru ada setelah pajak dibayar | Setiap bukti diberi waktu: **saat diajukan** atau **setelah dibayar**. Yang kedua hanya diperingatkan (OPS-VAL-092, DOC-25 K94) | Tanpa ini setoran pajak tidak pernah dapat diajukan |
| D-VP-22 | PE hanya menyimpan satu project. Dua VP dari toko yang sama untuk dua project, bila digabung, tercatat keluar dari satu project saja | VP yang digabung harus sama PT, project, penerima, dan rekening tujuannya (OPS-VAL-093, DOC-25 K96) | Contoh karangan: Rp10 juta untuk Griya 1 dan Rp15 juta untuk Griya 2. Akibatnya transfer dilakukan dua kali |
| D-VP-23 | Satu orang dapat mematikan "Diketahui Procurement" atau mengganti akun jenis biaya, sehingga satu pemeriksaan hilang tanpa diketahui | Perubahan akun, bukti, dan syarat, jenis baru, serta pengaktifan kembali disetujui Finance Controller (DR-OPS-073, DOC-25 K96). Nama dan penonaktifan langsung berlaku | Polanya sama dengan parameter grup (K93) |
| D-VP-24 | Batal harus diputuskan orang yang sama dengan pengotorisasi terakhir, sehingga macet saat ia cuti | Diputuskan pemegang hak otorisasi di tingkat terakhir yang dilewati (DOC-25 K96) | Tetap orang kedua, dan tidak bergantung pada satu orang |
| D-VP-25 | Bukti yang menyusul hanya diperingatkan, dan tidak ada tempat untuk memantaunya | Tab **Bukti belum lengkap** di SCR-66 (DOC-25 K96) | Finance melengkapi, dan Accounting memantau |

## 4. Alur

```mermaid
flowchart TD
    A["PI dari PO<br/>diverifikasi Accounting"] --> V1["Staf Procurement<br/>buat VP"]
    B["Belanja Langsung / non-PO<br/>sudah disetujui"] --> V2["Finance<br/>buat VP"]
    V1 --> C["Kepala Procurement<br/>mengetahui"]
    C --> D["Accounting<br/>memverifikasi"]
    V2 --> K{"Jenis biaya<br/>diketahui Procurement?"}
    K -- Ya --> C
    K -- Tidak --> D
    D --> E["Finance (scope PT)<br/>mengotorisasi, level 1"]
    E --> L{"Nilai tagihan mencapai<br/>batas level 2?"}
    L -- Ya --> M["Penyetuju level 2<br/>mengotorisasi"]
    L -- Tidak --> F
    M --> F{"Dibagi ke PT atau<br/>project lain?"}
    F -- Ya --> G["Jurnal pemindahan biaya<br/>dibuat otomatis"]
    F -- Tidak --> H["Payment Entry<br/>langsung Approved"]
    G --> H
    H --> I["Transfer, unggah bukti,<br/>Accounting memposting"]
```

### 4.1 Persetujuan (WFT-08, disesuaikan)

| Dari | Aksi | Ke | Pelaku | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Acknowledgement | Staf Procurement | PI dari PO |
| **Draft** | **Submit** | **Pending Acknowledgement** | Finance (`FINANCE_OFFICER`) | Ada baris dengan Jenis Biaya bertanda Diketahui Procurement (D-VP-13) |
| Draft | Submit | Pending Verification | Finance (`FINANCE_OFFICER`) | Belanja Langsung, non-PO, atau PI lain tanpa PO, selain baris di atas |
| Pending Acknowledgement | Acknowledge | Pending Verification | Kepala Procurement | Bukan pembuat |
| Pending Verification | Verify | Pending Approval | `ACCOUNTANT` | Bukan pelaku sebelumnya |
| Pending Approval | Authorize | Approved | `APPROVER`, **scope COMPANY** | Bukan pelaku sebelumnya. Batas level 2 kosong, atau nilai tagihan di bawah batas |
| **Pending Approval** | **Authorize** | **Pending Level 2 Approval** | `APPROVER`, scope COMPANY | Bukan pelaku sebelumnya. Nilai tagihan ≥ batas level 2 |
| **Pending Level 2 Approval** | **Authorize** | **Approved** | `CONTROLLER` (Finance Controller), scope COMPANY | Bukan pelaku sebelumnya, termasuk pengotorisasi level 1 |
| Keempat state Pending sebelum Approved | Return | Draft | Pemegang aksi di state itu | Alasan wajib |
| Pending Approval, **Pending Level 2 Approval** | Reject | Rejected | Pemegang Authorize di state itu | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |
| **Approved** | **Request Cancel** | **Pending Cancellation** | Pembuat | Alasan wajib. Belum ada PE aktif |
| **Pending Cancellation** | **Approve Cancel** | **Cancelled** | Pemegang hak otorisasi di tingkat terakhir (D-VP-24) | Jurnal pemindahan biaya dibalik di semua PT |
| **Pending Cancellation** | **Reject Cancel** | **Approved** | Pemegang hak otorisasi di tingkat terakhir (D-VP-24) | Alasan wajib |

Baris tebal adalah tambahan. VP yang dikembalikan mengulang semua langkah dari awal.

**Contoh level.** Batas level 2 = Rp50.000.000 (DOC-25 K67, K98; sama dengan batas SPK CFG-PU07).

| Tagihan | VP | Jalur otorisasi |
|---|---|---|
| Rp20.000.000 | Rp20.000.000 | Level 1 |
| Rp50.000.000 | Rp50.000.000 | Level 1, lalu level 2 (nilai tepat naik) |
| Rp60.000.000 | Dua VP Rp30.000.000 | Keduanya level 1, lalu level 2, karena yang dihitung nilai tagihannya |

**Aturan level 2**

- Jurnal pemindahan biaya dan izin membuat PE baru ada setelah otorisasi **terakhir**.
- Syarat dihitung saat otorisasi level 1 dijalankan (DOC-24 BR-WF-08). Perubahan batas sesudahnya tidak mengubah VP yang sudah lewat level 1.
- Bila batas terisi tetapi role level 2 belum punya pemegang di PT itu, VP yang mencapai batas tidak dapat diajukan dan admin diberi tahu (DOC-24 FR-WF-029, **Usulan**).
- Admin dapat menambah level berikutnya, misalnya Direktur Utama, di layar Alur Persetujuan (SCR-59, DOC-25 K73, K98). Verifikasi Accounting dan otorisasi Finance adalah langkah wajib, jadi tidak dapat dihapus atau dilewati.

**Verifikasi PI dan verifikasi VP memeriksa hal yang berbeda.** Verifikasi PI mencocokkan tagihan dengan PO dan penerimaan barang. Verifikasi VP memeriksa lampiran, penerima, rekening tujuan, dan pembagian biaya. Pemeriksa PI boleh juga memverifikasi VP-nya (**Usulan**).

### 4.2 Status bayar

Status bayar terpisah dari status persetujuan dan dihitung sistem dari PE yang sudah diposting. Yang dihitung adalah **nilai tagihan yang dilunasi**, yaitu transfer ditambah PPh yang dipotong, supaya tagihan kontraktor tidak tampak belum lunas (K48).

| Status | Arti |
|---|---|
| Belum dibayar | Sudah diotorisasi, belum ada PE yang diposting |
| Dibayar sebagian | Nilai yang dilunasi di bawah nilai VP |
| Dibayar | Nilai yang dilunasi sama dengan nilai VP, atau sisanya ditutup |

**Tutup sisa.** Pengotorisasi dapat menutup sisa VP yang tidak akan dibayar, misalnya karena ada nota debit, dengan alasan. Untuk go-live, aksi ini hanya tersedia pada VP yang biayanya tidak dibagi ke PT atau project lain. VP yang dibagi dikoreksi Accounting dengan jurnal.

## 5. Layar

Kode SCR-61 sampai SCR-65 sudah dipakai usulan kustomisasi form (As Reference 08), jadi layar baru memakai SCR-66 dan SCR-67. Keduanya sudah masuk DOC-09 (DOC-25 K96).

### 5.1 SCR-66 Voucher Pengeluaran (*Disbursement Voucher*)

Menu: Accounting › Receivables & Payables, dan pintasan di Purchasing.

**Daftar**

- Tab: Perlu tindakan saya, Siap dibayar, **Bukti belum lengkap**, Semua.
- Kolom: nomor, tanggal, PT, project, penerima, jenis sumber, nilai, sisa, rencana bayar, status persetujuan, status bayar.
- Filter: PT, project, status, sumber, penerima, rencana bayar.
- Aksi massal di tab Siap dibayar: pilih beberapa VP dengan **PT, project, penerima, dan rekening tujuan yang sama** (OPS-VAL-093), lalu Buat Payment Entry.

**Form**

| Bagian | Isi | Diisi oleh |
|---|---|---|
| Sumber | PI (cari nomor, pemasok, atau nomor faktur), jenis sumber, nomor PO, nilai PI, sudah masuk VP lain, sisa | Pilih PI, sisanya otomatis |
| Pembayaran | Nilai VP (default: sisa PI), cara bayar, rencana tanggal bayar, keterangan | Pembuat |
| Perkiraan transfer | Untuk kontraktor: dasar sebelum PPN, tarif dari sertifikat, perkiraan PPh, dan perkiraan jumlah transfer. Angka resminya di PE (D-VP-14) | Otomatis |
| Jalur persetujuan | Langkah yang akan dilewati, termasuk apakah naik ke level 2 dan sebabnya | Otomatis |
| Penerima | Nama, bank, nomor rekening, atas nama. Dari master rekening pemasok. Untuk karyawan dan toko tak terdaftar diisi manual | Otomatis atau pembuat |
| Pembagian biaya | Baris PI, PT, project, kategori pekerjaan (project properti), Cost Center, akun, nilai. Hanya bagian yang dipindah. Layar selalu menampilkan **"sisa ditanggung PT ini"**, supaya pengotorisasi melihat pembagian utuhnya (**Usulan**, K94). Kosong berarti semua ditanggung PT dan project PI. Alasan wajib bila melebihi sisa RAB project tujuan | Pembuat |
| Unit/blok | Unit atau Kawasan dan nilainya per baris biaya, dibaca dari baris tagihan (D-VP-16). Boleh kosong; yang belum dibagi hanya diperingatkan sebelum tutup buku. **Hanya dibaca**; diisi Admin Logistik lewat tombol Bagi ke unit di Belanja Langsung (K96) | Otomatis |
| Lampiran | Daftar jenis bukti wajib dengan tanda ada atau belum, dipisah antara yang harus ada saat diajukan dan yang menyusul setelah dibayar. Lampiran di PI, PO, dan penerimaan barang ikut terbaca, jadi tidak diunggah ulang | Pembuat |
| Jurnal | Pratinjau jurnal per PT sebelum otorisasi, tautan voucher GL sesudahnya | Otomatis |
| Riwayat | Pelaku, waktu, dan alasan tiap langkah; daftar PE | Otomatis |

Tombol: Ajukan, Ketahui, Verifikasi, Otorisasi, Kembalikan, Tolak, Revisi, Batalkan, **Ajukan batal**, **Setujui batal** atau **Tolak batal**, dan **Tutup sisa** (§4.2).

Perilaku penting:

- Rekening penerima **disalin** saat diajukan. Bila master rekening berubah sesudahnya, layar verifikasi dan otorisasi menampilkan peringatan.
- Pengajuan setelah jam CFG-B15 (default 10.00) menampilkan pengingat, tidak ditolak (K16).
- Tanpa hak ke PT lawan, pengguna hanya melihat nomor dan status voucher pasangannya (R-30.6).

**Cetak.** Nama dan waktu penyetuju hanya tercetak bila langkahnya tercatat di workflow (BR-OPS-032). Susunan kolom menunggu template Finance (OQ-PRC-07).

### 5.2 SCR-67 Jenis Biaya (*Expense Type*)

Menu: Settings › Accounting. Dikelola `FIN_ADMIN`; perubahan yang dijaga disetujui `CONTROLLER` (D-VP-23). Berlaku untuk semua PT dalam grup.

| Field | Keterangan |
|---|---|
| Kode, nama, aktif | — |
| Akun per PT | Terisi otomatis dari kode akun yang sama di setiap PT. Boleh akun beban, persediaan proyek 1462–1464 untuk upah dan kontraktor (K45), atau akun utang untuk setoran pajak dan BPJS. Akun 2156 dipakai jenis biaya "Pekerjaan sebelum go-live" untuk kontraktor (DOC-25 K81), tanpa rincian unit dan tidak dibagi ke PT lain. Potongan uang muka (1161) dan retensi (2165) dicatat sebagai baris minus di tagihan terminnya, sehingga yang dibayar nilai bersihnya (DOC-25 K84, K98, terbuka untuk koreksi Accounting). Pembayaran DP kontraktor (1161) menunggu TA-06 |
| Berbasis kontrak | Bila Ya, nomor kontrak wajib. Satu tagihan memuat satu nomor kontrak |
| Minta periode | Bila Ya, periode awal dan akhir wajib. Bila Tidak, jenis berbasis kontrak hanya dapat ditagih **sekali** per nomor kontrak (DOC-25 K94) |
| Boleh dibayar di muka | Hanya untuk jenis yang meminta periode. Bila Ya dan periodenya lebih dari satu bulan, dicatat ke 1170 |
| Bukti wajib | Pilihan jenis bukti: nota, tagihan, kontrak, kode billing, NTPN, dan lainnya. Masing-masing diberi waktu: saat diajukan atau setelah dibayar |
| Diketahui Procurement | Bila Ya, VP-nya diketahui Kepala Procurement lebih dulu. Usulan: Ya untuk jenis biaya kontraktor (D-VP-13) |

Daftarnya sendiri diisi Finance (TA-09). Untuk development cukup data contoh (K17).

**Daftar awal** (DOC-25 K93, dipakai sejak K98; koreksi dan contoh bukti dari Finance dan Accounting menyusul). Kode akunnya difinalkan di workshop 20 dan 27 Januari 2027.

| Jenis biaya | Akun | Berbasis kontrak | Minta periode | Bukti saat diajukan | Bukti setelah dibayar | Diketahui Procurement |
|---|---|---|---|---|---|---|
| Listrik, air, internet | 5210 | Tidak | Ya | Tagihan | — | Tidak |
| Transport dan perjalanan | 5210 | Tidak | Tidak | Nota | — | Tidak |
| Sewa tempat | 1170 bila periodenya lebih dari satu bulan; selain itu 5210 | Ya | Ya | Kontrak dan tagihan | — | Tidak |
| Setoran PPN | 2130 | Tidak | Ya | Kode billing | Bukti setor (NTPN) | Tidak |
| Setoran PPh | 2135 | Tidak | Ya | Kode billing | Bukti setor (NTPN) | Tidak |
| Iuran BPJS | 2162 Utang BPJS (akun baru, **Usulan**) | Tidak | Ya | Tagihan BPJS | — | Tidak |
| Kontraktor | 1463 | Ya | Ya | SPK, invoice, dan opname progres | — | Ya |
| Pekerjaan kontraktor sebelum go-live | 2156 | Ya | Ya | Sama dengan kontraktor | — | Ya |
| Upah harian proyek | 1462 | Tidak | Ya | Daftar upah | — | Tidak |
| Alat dan biaya lapangan | 1464 | Tidak; Ya bila sewa alat | Tidak; Ya bila sewa alat | Nota atau kontrak sewa | — | Tidak |
| Perbaikan garansi (**ditambahkan** K96) | Menunggu workshop akun | Tidak | Tidak | Nota atau invoice, dan foto pekerjaan | — | Tidak |
| Uang muka kontraktor (**nonaktif**) | 1161 | Ya | Tidak | SPK dan invoice, tanpa opname | — | Ya |
| Retensi kontraktor (**nonaktif**) | 2165 | Ya | Tidak | SPK dan invoice | — | Ya |

Dua baris terakhir baru diaktifkan setelah TA-06 dijawab. Isi kolom "Minta periode" adalah **Usulan**.

**Gaji** belum dimasukkan. Finance perlu menjawab apakah gaji dibayar lewat voucher ini.

**Tabelnya sudah masuk draf SQL** 0.29 dan lembar telaah Tech Lead butir 40 dan 41 (DOC-25 K94, K96), dikunci **15 Januari 2027**. Isi daftarnya boleh menyusul.

### 5.3 Tambahan di layar yang sudah ada

| Layar | Tambahan |
|---|---|
| SCR-52 Belanja Langsung | Pilihan Barang atau Jenis Biaya. Per baris: jenis biaya, nomor kontrak, periode awal dan akhir. Alasan bila melebihi CFG-PU13. Tombol **Bagi ke unit** per baris, juga untuk yang dibayar dari kas kecil (D-VP-16, K96). Untuk jenis biaya kontraktor: nilai SPK, total yang sudah ditagih, dan sisanya, dengan kolom alasan bila melebihi (D-VP-18). Tombol Buat Voucher Pengeluaran setelah Approved dan belum dibayar |
| SCR-38 Purchase Invoice | Tombol Buat Voucher Pengeluaran setelah Verified. Daftar VP terkait |
| SCR-39 Payment Entry | Pembayaran PI dibuat dari VP. Nilai per VP boleh diturunkan, tidak boleh dinaikkan |
| SCR-13 Approval Inbox | Tugas VP: mengetahui, verifikasi, otorisasi level 1 dan level 2, persetujuan batal |

## 6. Data

Tipe dan konvensi mengikuti DOC-20 §1.2: uuid, `numeric(24,6)`, FK komposit `company_id`, kolom audit, dan `row_version`.

### 6.1 Tabel baru

Bentuk lengkapnya di [DOC-20](../erd/Model-Data-Operasional_DOC-20.md) §4.7C. Bila berbeda, DOC-20 yang dipakai.

```mermaid
erDiagram
    PURCHASE_INVOICE ||--o{ DISBURSEMENT_VOUCHER : "diajukan bayar"
    DISBURSEMENT_VOUCHER ||--o{ DISBURSEMENT_VOUCHER_ALLOCATION : "biaya dipindah"
    DISBURSEMENT_VOUCHER ||--o{ PAYMENT_ENTRY_REFERENCE : "dibayar"
    PURCHASE_INVOICE_ITEM ||--o{ DISBURSEMENT_VOUCHER_ALLOCATION : "asal biaya"
    PURCHASE_INVOICE_ITEM ||--o{ PURCHASE_INVOICE_ITEM_ALLOCATION : "rincian unit"
    PROPERTY_UNIT |o--o{ PURCHASE_INVOICE_ITEM_ALLOCATION : "menerima biaya"
    BUDGET_CATEGORY |o--o{ DISBURSEMENT_VOUCHER_ALLOCATION : "kategori pekerjaan"
    EXPENSE_TYPE ||--|{ EXPENSE_TYPE_ACCOUNT : "akun per PT"
    EXPENSE_TYPE ||--o{ EXPENSE_TYPE_DOCUMENT : "bukti wajib"
    EXPENSE_TYPE |o--o{ PURCHASE_INVOICE_ITEM : "jenis biaya"
```

**DISBURSEMENT_VOUCHER**

| Kolom | Tipe | Aturan |
|---|---|---|
| `disbursement_voucher_id` | uuid | PK |
| `company_id` | uuid | PT pembayar, sama dengan PT di PI |
| `project_id` | uuid | Project di PI |
| `series_id`, `document_number` | uuid, text | Unik per PT, diambil saat disimpan |
| `document_date` | date | Wajib |
| `purchase_invoice_id` | uuid | FK komposit, wajib |
| `source_type` | text | `PO_INVOICE`, `DIRECT_PURCHASE`, `EXPENSE`, `OTHER` (PI tanpa PO, termasuk saldo awal). Diisi sistem dari PI, dipakai syarat workflow |
| `amount` | numeric | Lebih dari 0 |
| `paid_amount` | numeric | Turunan |
| `mode_of_payment_id` | uuid | Opsional |
| `planned_payment_date` | date | Opsional |
| `payee_name` | text | Wajib saat diajukan |
| `party_bank_account_id` | uuid | Rekening pemasok, opsional |
| `payee_bank_name`, `payee_account_no`, `payee_account_holder` | text | Salinan saat diajukan. Wajib bila cara bayarnya transfer |
| `description` | text | Opsional |
| `status` | text | `DRAFT`, `SUBMITTED`, `CANCELLED` |
| `payment_status` | text | `UNPAID`, `PARTLY_PAID`, `PAID`. Turunan |
| `posting_version` | int | Untuk kunci idempotensi |
| `posting_date` | date | Tanggal otorisasi, bila ada jurnal pemindahan |
| `closed_at`, `closed_by`, `close_reason` | — | Tutup sisa |

`acknowledged_by`, `verified_by`, dan `authorized_by` dari DOC-20 §4.6A **tidak dibuat**. Datanya dibaca dari `WORKFLOW_ACTION_LOG`.

**DISBURSEMENT_VOUCHER_ALLOCATION** (hanya bagian yang dipindah, D-VP-20; tanpa baris berarti tidak dibagi)

| Kolom | Tipe | Aturan |
|---|---|---|
| `allocation_id`, `disbursement_voucher_id`, `company_id`, `line_no` | — | `company_id` = PT pembayar |
| `purchase_invoice_item_id` | uuid | Asal biaya, wajib. PPN yang dapat dikreditkan tidak dipindah, jadi tidak ada barisnya |
| `allocated_company_id` | uuid | PT penanggung. FK biasa, karena boleh berbeda PT |
| `allocated_project_id` | uuid | Ditugaskan ke PT penanggung pada tanggal posting |
| `budget_category_id` | uuid | Kategori pekerjaan (K47). Wajib bila project tujuannya project properti. Default: kategori di baris PI |
| `account_id` | uuid | Akun di PT penanggung. Default: kode yang sama dengan baris PI |
| `cost_center_id` | uuid | Milik PT penanggung |
| `amount` | numeric | Lebih dari 0 |

**PURCHASE_INVOICE_ITEM_ALLOCATION** (menggantikan DISBURSEMENT_VOUCHER_UNIT; polanya sama dengan STOCK_ENTRY_ITEM_ALLOCATION, DR-OPS-049 dan 050)

| Kolom | Aturan |
|---|---|
| `allocation_id`, `company_id`, `purchase_invoice_item_id` | Baris tagihan asal |
| `allocated_company_id`, `allocated_project_id` | PT dan project penanggung. Tanpa kolom ini unit milik PT lain ditolak database (K94) |
| `target_type`, `property_unit_id` | Unit atau Kawasan. FK ke PROPERTY_UNIT, karena penjualan unit ikut go-live (K30). Unitnya milik project yang menanggung baris itu |
| `amount` | Jumlahnya tidak melebihi **nilai biaya** yang ditanggung PT itu, termasuk PPN yang tidak dapat dikreditkan (K75), supaya cocok dengan akun 146x. Sisanya dihitung "belum dibagi" |
| `status`, `replaced_by_id`, `reason` | Perubahan membuat baris baru; baris lama tidak dihapus |

Tabel ini tidak membentuk jurnal.

**Jenis Biaya**

| Tabel | Kolom utama |
|---|---|
| `EXPENSE_TYPE` | `code` (unik), `name`, `is_contract_based`, `requires_period`, `allow_prepaid`, `requires_procurement_ack`, `status` |
| `EXPENSE_TYPE_ACCOUNT` | `expense_type_id`, `company_id`, `account_id`. Unik per jenis dan PT |
| `EXPENSE_TYPE_DOCUMENT` | `expense_type_id`, `document_kind`, `required_stage`, `is_required` |
| `EXPENSE_TYPE_CHANGE` (K96) | `expense_type_id`, `change_type`, `before_values`, `after_values`, `reason`, `status`, pengaju, dan pemutusnya |

### 6.2 Tambahan di tabel yang ada

| Tabel | Tambahan |
|---|---|
| `PURCHASE_INVOICE` | `expense_kind` (`GOODS`, `EXPENSE`), `contract_no_key`, `over_contract_reason` (D-VP-18). `contract_no` sudah ada. Alasan di atas estimasi memakai `over_limit_reason` (DOC-25 K85) |
| `PURCHASE_INVOICE_ITEM` | `expense_type_id`, `service_period_start`, `service_period_end`, `cost_amount` (nilai biaya termasuk PPN yang tidak dapat dikreditkan). `budget_category_id` sudah ada (DOC-25 K47) |
| `PAYMENT_ENTRY_REFERENCE` | `disbursement_voucher_id` |
| `ATTACHMENT` | `document_kind`; `owner_entity_type` ditambah dokumen pembelian, VP, dan PE |
| `BUDGET_OVERRUN_LOG` | Jenis dokumen Voucher Pengeluaran |

- **Sumber dana tidak perlu kolom baru.** Kas kecil = `is_paid`, uang pribadi = `paid_by_employee`, transfer = keduanya Tidak.
- **`contract_no_key`** adalah nomor kontrak huruf besar tanpa spasi dan tanda baca, supaya `SPK-01/2027` dan `spk 01 2027` dianggap sama.
- **Voucher GL hasil otorisasi** dicari lewat `VOUCHER.source_document_type` dan `source_document_id`. VP tidak menyimpan `voucher_id`, karena jurnalnya bisa lebih dari satu.

## 7. Jurnal

Kode akun hanya contoh (K17). Program membaca akun lewat peran akun.

| Kejadian | Jurnal |
|---|---|
| PI dari PO diverifikasi | D 2150, D 1140 / K 2110 |
| Non-PO transfer disetujui | D akun jenis biaya, D 1140 bila PPN-nya dapat dikreditkan (K75) / K **2110** |
| Non-PO uang pribadi disetujui | D akun jenis biaya / K 2160 |
| Sewa di muka lebih dari satu bulan disetujui | D 1170 / K 2110 |
| Tagihan kontraktor atau upah unit disetujui | D 1463 atau 1462 (2156 dulu bila masih ada saldo awalnya, K81), D 1140 bila PPN-nya dapat dikreditkan (K75) / K 2110 (persediaan: K45, K98; utang ke 2110 menunggu Accounting, §11 no. 2) |
| VP diotorisasi, tidak dibagi | Tidak ada jurnal |
| VP diotorisasi, dibagi ke PT lain | PT pembayar: D 1130 / K biaya. PT lain: D biaya / K 2140 |
| VP diotorisasi, dibagi ke project lain di PT yang sama | Project asal: D 1190 / K biaya. Project lain: D biaya / K 1190 |
| PE diposting | D 2110 atau 2160 / K 1112.nn |
| PE kontraktor diposting, dengan potongan PPh | D 2110 / K 1112.nn sebesar transfer / K utang PPh sebesar potongan (K48) |

**Contoh dibagi ke dua PT.** PT A menerima tagihan jasa Rp10.000.000 ditambah PPN Rp1.100.000. PT B menanggung Rp4.000.000.

| Langkah | PT A | PT B |
|---|---|---|
| PI diverifikasi | D biaya 10.000.000, D 1140 1.100.000 / K 2110 11.100.000 | — |
| VP diotorisasi | D 1130 (PT B) 4.000.000 / K biaya 4.000.000 | D biaya 4.000.000 / K 2140 (PT A) 4.000.000 |
| PE ke vendor | D 2110 11.100.000 / K bank 11.100.000 | — |
| Pelunasan antar-PT | D bank 4.000.000 / K 1130 4.000.000 | D 2140 4.000.000 / K bank 4.000.000 |

Hasil: biaya PT A Rp6.000.000 dan PT B Rp4.000.000. PPN masukan tetap di PT A, karena nama PT A yang tertera di faktur pajak.

**Contoh kontraktor.** Tagihan Rp10.000.000 ditambah PPN Rp1.100.000, kontraktor ber-SBU kecil (1,75%). VP menampilkan perkiraan PPh Rp175.000 dan transfer Rp10.925.000. Saat PE diposting: D 2110 11.100.000 / K bank 10.925.000 / K utang PPh 175.000. VP dan tagihannya langsung lunas.

**Aturan posting**

1. Otorisasi terakhir, perubahan status, dan semua jurnal berjalan dalam **satu transaksi**. Bila satu PT gagal, misalnya periodenya tertutup, VP tetap di state otorisasi itu (R-30.3).
2. Dibuat satu voucher GL per PT lawan di PT pembayar, masing-masing dengan pasangannya. Pembagian antar-project dalam PT pembayar menjadi satu voucher tersendiri.
3. Kunci idempotensi: `DISBURSEMENT_VOUCHER:<id>:AUTHORIZE:<versi>:<PT lawan>`. Untuk pembagian antar-project, bagian akhirnya PT pembayar sendiri.
4. Pembatalan membalik semua voucher itu bersama-sama.

## 8. Aturan dan validasi

| Kode | Aturan | Sifat |
|---|---|---|
| OPS-VAL-042 (diubah K94) | Bukti yang harus ada saat diajukan belum lengkap, atau bagian yang dipindah melebihi nilai biaya di baris tagihannya | Blokir |
| OPS-VAL-045 (tetap) | Biaya di atas estimasi CFG-PU13, alasan wajib | Peringatan |
| OPS-VAL-046 (diperjelas) | Jenis biaya + `contract_no_key` + periode sudah pernah diajukan di PT yang sama dan belum batal. Jenis tanpa periode hanya sekali per nomor kontrak (K94) | Blokir |
| OPS-VAL-047 (diperluas) | Hanya baris **beban** dan biaya proyek **1462–1464** yang boleh dibagi ke PT atau project lain (D-VP-15). Barang stok, termasuk bahan 1461, dipindah lewat transfer. Aset tetap, 1170, dan akun utang tidak dibagi | Blokir |
| **OPS-VAL-055** (semula 048, dipakai DOC-25 K44) | PI belum Verified atau Belanja Langsung belum Approved | Blokir |
| **OPS-VAL-049** | Total VP aktif melebihi nilai PI, atau total bagian yang dipindah dari satu baris PI, di semua VP-nya, melebihi nilai biaya baris itu. VP yang sisanya ditutup dihitung sebesar yang sudah dibayar | Blokir |
| **OPS-VAL-050** | PE membayar PI tanpa VP yang sudah diotorisasi, atau melebihi sisa VP | Blokir |
| **OPS-VAL-051** | PI dibatalkan padahal masih punya VP aktif | Blokir |
| **OPS-VAL-052** | Periodenya sama atau tumpang tindih dan nomor kontraknya mirip | Peringatan |
| **OPS-VAL-053** | Rekening penerima di master berubah setelah VP diajukan | Peringatan |
| **OPS-VAL-070** | Total tagihan dengan nomor SPK yang sama melebihi nilai SPK, atau nilai SPK-nya belum dicatat. Alasan wajib (D-VP-18) | Peringatan |
| **OPS-VAL-088** | Pembuat tagihan kontraktor sama dengan pencatat atau pengubah terakhir nilai SPK-nya (D-VP-19) | Peringatan |
| **OPS-VAL-092** | VP sudah dibayar, tetapi bukti setelah dibayar belum dilampirkan, misalnya NTPN (D-VP-21) | Peringatan |
| **OPS-VAL-093** | VP yang digabung dalam satu PE berbeda PT, project, penerima, atau rekening tujuan (D-VP-22) | Blokir |

Bukti wajib menurut sumber:

| Sumber | Bukti |
|---|---|
| PO bertermin COD atau TOP | Invoice, Surat Jalan, foto barang |
| PO bertermin CBD | Invoice |
| Belanja Langsung barang | Foto nota |
| Jenis Biaya | Sesuai SCR-67 |
| PI lain tanpa PO | Invoice |
| Kontraktor (sementara, tanpa modul SPK) | Invoice, SPK bertanda tangan, Opname Progres yang ditandatangani QC dan PM. Tagihan DP tanpa opname |

Pemeriksaan OPS-VAL-049 dan 050 mengunci baris PI dan VP lebih dulu, supaya dua pengguna yang menyimpan bersamaan tidak lolos keduanya. Batas PE menghitung semua PE yang belum batal, termasuk yang belum diposting.

## 9. Hak akses

| Hak | Role |
|---|---|
| `disbursement_voucher.create` | Staf dan SPV Procurement (PI dari PO); `FINANCE_OFFICER` (selain PO) |
| `disbursement_voucher.acknowledge` | `PURCHASE_MANAGER` |
| `disbursement_voucher.verify` | `ACCOUNTANT` |
| `disbursement_voucher.authorize` | `APPROVER` dengan scope COMPANY; level 2 `CONTROLLER` (CFG-H03) |
| `purchase_invoice.allocate_unit` (**baru**, berlaku untuk semua baris tagihan; semula `disbursement_voucher.allocate_unit`, diganti karena upah kas kecil tidak punya VP) | `LOGISTICS_ADMIN` |
| `expense_type.manage` (**baru**); persetujuannya memakai `ops_settings.approve` yang sudah ada | `FIN_ADMIN`; `CONTROLLER` |
| Melihat VP: `voucher.view` yang sudah ada, dibatasi PT dan project (K96) | Semua pemegangnya |

- **OPS-SOD-09** tetap: pembuat, yang mengetahui, verifikator, dan semua pengotorisasi (level 1 dan level 2) adalah orang berbeda.
- **OPS-SOD-11 (baru):** pembuat PE bukan pengotorisasi VP yang dibayarnya, di level mana pun. Pembuat VP boleh membuat PE-nya, sesuai K3.
- **K26:** pengguna ber-scope project hanya dapat membagi biaya ke project dalam scope-nya. Pembagian ke PT atau project lain dibuat Finance HO atau Procurement pusat.

## 10. Kriteria penerimaan

| No | Kriteria |
|---|---|
| 1 | **Given** PI Rp11.100.000 dan VP pertama Rp5.000.000, **when** VP kedua Rp7.000.000 disimpan, **then** ditolak OPS-VAL-049. |
| 2 | **Given** contoh di §7, **when** VP diotorisasi, **then** terbentuk sepasang voucher PT A dan PT B Rp4.000.000, dan 1130 sama dengan 2140. |
| 3 | **Given** biaya dibagi ke PT B dan PT C, **when** diotorisasi, **then** terbentuk dua pasang voucher. Mengirim ulang otorisasi tidak menambah voucher. |
| 4 | **Given** periode PT B tertutup, **when** diotorisasi, **then** ditolak dan tidak ada jurnal di PT mana pun. |
| 5 | **Given** DBO project C1 dengan role `BU_APPROVER`, **when** membuka VP project C1, **then** tombol Otorisasi tidak tersedia. |
| 6 | **Given** PO bertermin CBD dan invoice terlampir, **when** VP diajukan, **then** diterima tanpa Surat Jalan. **Given** PO TOP tanpa Surat Jalan, **then** ditolak OPS-VAL-042. |
| 7 | **Given** listrik Rp3.500.000 dibayar transfer, **when** DBO menyetujui, **then** GL mencatat K 2110, dan bank baru berkurang saat PE diposting. |
| 8 | **Given** tiga VP dari pemasok yang sama di satu PT dan project, **when** dipilih bersama, **then** terbentuk satu PE dengan tiga baris dan langsung Approved. |
| 9 | **Given** kontrak `SPK-01/2027` periode 1–15 Februari sudah diajukan, **when** `spk 01 2027` diajukan untuk periode yang sama, **then** ditolak OPS-VAL-046. |
| 10 | **Given** VP Approved yang sudah punya PE, **when** pembuat mengajukan batal, **then** ditolak. **Given** belum ada PE dan pengotorisasi setuju, **then** semua jurnal pemindahan dibalik. |
| 11 | **Given** Finance X mengotorisasi VP, **when** X membuat PE-nya, **then** ditolak ACC-VAL-013. |
| 12 | **Given** batas level 2 Rp50.000.000 dan tagihan Rp50.000.000, **when** Finance mengotorisasi, **then** VP menunggu level 2, belum ada jurnal, dan PE belum dapat dibuat. |
| 13 | **Given** batas yang sama dan tagihan Rp60.000.000 dengan dua VP Rp30.000.000, **when** VP pertama diotorisasi level 1, **then** VP itu tetap naik ke level 2. |
| 14 | **Given** batas level 2 kosong, **when** Finance mengotorisasi VP berapa pun nilainya, **then** VP langsung Approved. |
| 15 | **Given** Finance X mengotorisasi level 1 dan juga memegang role level 2, **when** X membuka VP itu, **then** tombol Otorisasi tidak tersedia. |
| 16 | **Given** jenis biaya kontraktor bertanda Diketahui Procurement, **when** Finance mengajukan VP, **then** VP menunggu Kepala Procurement sebelum Accounting. |
| 17 | **Given** contoh kontraktor di §7, **when** PE diposting, **then** VP berstatus Dibayar dan sisa tagihannya nol. |
| 18 | **Given** tagihan kontraktor 1463 untuk dua project di PT yang sama, **when** VP dibagi, **then** diterima, dan baris project kedua wajib berisi kategori pekerjaan. |
| 19 | **Given** upah Rp400.000 dibayar dari kas kecil, **when** Admin Logistik membaginya ke unit A-01, **then** tersimpan tanpa VP dan tanpa jurnal baru. |
| 20 | **Given** nilai SPK Rp100.000.000 dan tagihan sebelumnya Rp70.000.000, **when** tagihan Rp35.000.000 diajukan, **then** muncul peringatan lebih Rp5.000.000 dan alasan wajib diisi (OPS-VAL-070). |
| 21 | **Given** SPK yang sudah berjalan, Rp40.000.000 sudah ditagih sebelum go-live dan nilai SPK dicatat sisanya Rp60.000.000, **when** tagihan pertama Rp20.000.000 diajukan di sistem, **then** tidak ada peringatan dan sisanya terbaca Rp40.000.000. |
| 22 | **Given** tagihan DP kontraktor tanpa opname progres, **when** diajukan dengan SPK dan invoice, **then** diterima. |
| 23 | **Given** Finance X terakhir mengubah nilai SPK, **when** X mengajukan tagihannya, **then** muncul OPS-VAL-088, tagihan tetap dapat diajukan, dan Kepala Procurement melihat tandanya di VP. |
| 24 | **Given** SPK harga bersih Rp100.000.000 dengan tarif 4% dicatat Rp104.166.667, **when** tagihan Rp104.166.667 dibuat vouchernya, **then** PPh tampil Rp4.166.667, transfer Rp100.000.000, dan OPS-VAL-070 tidak muncul. |
| 25 | **Given** biaya kontraktor Rp100.000.000, potongan uang muka dan retensi Rp25.000.000, dan VP Rp75.000.000, **when** PT B diisi Rp40.000.000, **then** diterima dan layar menampilkan sisa PT pembayar Rp60.000.000. |
| 26 | **Given** biaya yang sama, **when** PT B diisi Rp101.000.000, **then** ditolak OPS-VAL-042. |
| 27 | **Given** setoran PPh dengan kode billing, **when** diajukan tanpa NTPN, **then** diterima. **Given** sudah dibayar tanpa NTPN, **then** muncul OPS-VAL-092. |
| 28 | **Given** bagian PT B Rp40.000.000, **when** Admin Logistik membaginya ke unit milik PT B, **then** diterima. **Given** PT penanggungnya PT A, **then** ditolak. |
| 29 | **Given** VP yang sudah diotorisasi, **when** nilai, rekening tujuan, atau pembagiannya diubah, **then** ditolak. |
| 30 | **Given** PE untuk tagihan X, **when** yang ditunjuk VP milik tagihan Y, **then** ditolak. |
| 31 | **Given** dua VP toko yang sama untuk dua project, **when** dipilih bersama lalu dibayar, **then** ditolak OPS-VAL-093. |
| 32 | **Given** VP sudah dibayar tanpa NTPN, **then** tampil di tab Bukti belum lengkap. **Given** NTPN diunggah, **then** hilang dari tab itu. |
| 33 | **Given** pengotorisasi terakhir sedang cuti, **when** batal diajukan, **then** pemegang hak lain di tingkat yang sama dapat memutuskan. |
| 34 | **Given** syarat jenis Kontraktor sedang diusulkan berubah, **when** VP kontraktor diajukan, **then** syarat lama yang dipakai. |
| 35 | **Given** Finance Administrator mengajukan perubahan jenis biaya, **when** ia menyetujuinya sendiri, **then** ditolak ACC-VAL-013. |
| 36 | **Given** jenis biaya dinonaktifkan, **then** langsung berlaku. **Given** diaktifkan kembali, **then** menunggu Finance Controller. |

## 11. Pertanyaan terbuka

| No | Pertanyaan | Ke | Yang dipakai bila belum dijawab |
|---|---|---|---|
| 1 | **Diputuskan tim proyek 31 Des 2026 (DOC-25 K48, K98), terbuka untuk koreksi Accounting;** tarifnya terisi dari sertifikat kontraktor. Semula: bolehkah PE punya baris **Potongan PPh** yang diisi manual? K1 mencatat PPh lewat jurnal manual, sehingga tagihan yang dipotong PPh tampak belum lunas di layar. Contoh: tagihan Rp10.000.000, dipotong Rp200.000, ditransfer Rp9.800.000. Usulan: D 2110 10.000.000 / K bank 9.800.000 / K utang PPh 200.000. Sistem tidak menghitung tarifnya | Accounting | Potongan di PE sesuai K48 (D-VP-14) |
| 2 | Setuju biaya transfer dicatat ke 2110 sebelum dibayar? (D-VP-02) | Accounting | 2110 |
| 3 | Setuju PPN tetap di PT pembayar dan hanya nilai sebelum PPN yang dibagi? Apakah penagihan antar-PT itu menimbulkan pajak? | Accounting, pajak | PPN tetap di PT pembayar |
| 4 | Template Voucher Pengeluaran yang dipakai sekarang (OQ-PRC-07) | Finance | Susunan di §5.1 |
| 5 | Daftar jenis biaya, akun, dan buktinya (TA-09) | Finance, Accounting | Data contoh |
| 6 | **Diputuskan tim proyek 31 Des 2026 (DOC-25 K98).** Setuju tagihan kontraktor sementara lewat jalur non-PO (DOC-25 K66, TA-40)? Tagihannya disetujui SPV dan DBO, lalu Kepala Procurement mengetahui VP-nya (D-VP-13). Sistem membandingkan total tagihan dengan nilai SPK (D-VP-18), tetapi tidak dengan progresnya | Finance, Procurement | Memakai K66 |
| 7 | **Diputuskan tim proyek 31 Des 2026 (DOC-25 K49, K98), terbuka untuk koreksi Finance Controller.** Semula: bagaimana utang lama dibayar? FD-13 mengimpor saldo awal per akun, tanpa rincian faktur, jadi tidak ada PI yang bisa dirujuk VP atau PE. Usulan: utang lama dimasukkan sebagai PI saldo awal per faktur, D 3900 / K 2110, dan akun 2110 tidak ikut impor FD-13. Polanya sama dengan saldo awal persediaan. Piutang pelanggan punya masalah yang sama | Accounting, Tech Lead | PI saldo awal per faktur |
| 8 | **Dipilih pengguna 29 Des 2026: Finance Controller (`CONTROLLER`);** level 1 tetap Finance (`APPROVER`). Yang masih perlu diisi: nama pemegang kedua level di tiap PT. Orangnya harus berbeda, karena satu orang hanya boleh menyetujui satu level | Finance | Bila belum ada pemegangnya, tagihan yang mencapai batas belum dapat diajukan (§4.1) |
| 9 | **Diputuskan tim proyek 31 Des 2026 (DOC-25 K67, K98), terbuka untuk koreksi Finance:** Rp50.000.000 termasuk PPN, sama untuk semua PT di awal, dapat diganti per PT, dan ditinjau setelah satu bulan | Finance | Memakai K67 |

## 12. Dokumen yang diubah setelah disetujui

| Dokumen | Perubahan |
|---|---|
| DOC-09 | **Selesai 31 Des 2026 (K96).** FD-43 Voucher Pengeluaran, FD-44 Jenis Biaya, SCR-66, SCR-67. Perbaiki R-37.5, R-37.6, R-33.7, dan FD-37 langkah 5, yang masih melunasi tanpa VP. FD-13 bila pertanyaan 7 disetujui |
| DOC-18 | **Selesai 31 Des 2026 (K96).** FR-PU-021, FR-PU-031, OPS-VAL-042, 046, 047, 049–053, 055, dan 070 (042, 046, 047, 070, 092, dan BR-OPS-042 sudah masuk), OPS-SOD-11, §3.4 |
| DOC-20 | **Selesai 31 Des 2026 (K94)**, §4.7C. Semula: §4.6A: tabel di §6 menjadi baseline, termasuk PURCHASE_INVOICE_ITEM_ALLOCATION; DR-OPS-051 menyebut sumber biaya jasa per unit. DR-OPS-020: akhiran kunci idempotensi |
| DOC-24 | **Selesai 31 Des 2026 (K96).** WFT-08: scope COMPANY, jalur batal, level 2, dan Diketahui Procurement; WF-GAP-12 ditutup. WFT-01 sudah disamakan 29 Des 2026: nilai tepat di batas naik ke level 2 (DOC-25 K67) |
| DOC-03 | **Selesai 31 Des 2026 (K96).** AC-PU-031a (K 2110, bukan K 1112.nn) dan kriteria di §10 |
| DOC-10, DOC-11, DOC-12 | **Selesai 31 Des 2026 (K96), SOP-41.** CFG-H01 dan template §3.6 menerima Voucher Pengeluaran; hak akses dan seri nomor; SOP baru dan SOP-34; §6.7 dan §11 |
| DOC-14 | Versi dan riwayat |
| Draf SQL (As Reference) | **Selesai 31 Des 2026 (K94, K96)**, versi 0.29 |
| Repo Alirgo | `modul/spk-pengeluaran` di kedua branch. Bagian VP dan non-PO tidak lagi Ditahan, SPK tetap |

## Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 22 Desember 2026 | Draf pertama: alur, layar, tabel, jurnal, validasi, hak akses, kriteria penerimaan, dan pertanyaan terbuka |
| 0.2 | 28 Desember 2026 | OPS-VAL-048 menjadi 055 karena nomornya sudah dipakai; kolom kategori pekerjaan di baris tagihan (DOC-25 K47); §11 no. 1 potongan PPh (K48); §11 no. 7 saldo awal per faktur (K49) |
| 0.3 | 29 Desember 2026 | Otorisasi level 2 (D-VP-11, 12); penyesuaian dengan K30, K45, K47, K48 (D-VP-13–17): Kepala Procurement mengetahui tagihan kontraktor, perkiraan PPh, pembagian 1462–1464, rincian unit di baris tagihan, kategori pekerjaan; kriteria 12–19; §11 no. 8 dan 9 (DOC-14 §3.114) |
| 0.3.1 | 29 Desember 2026 | Pengotorisasi level 2 ditetapkan Finance Controller (pilihan pengguna); §4.1, §9, §11 no. 8 (DOC-14 §3.114) |
| 0.4 | 29 Desember 2026 | SPK menyusul setelah go-live (DOC-25 K66): D-VP-18 dan OPS-VAL-070 (total tagihan dibanding nilai SPK), `over_contract_reason`, lampiran DP tanpa opname, kriteria 20–22, §11 no. 6 (DOC-14 §3.122) |
| 0.5 | 29 Desember 2026 | Batas level 2 = Rp50.000.000 (DOC-25 K67, K98); D-VP-11, §2.1, §4.1, §11 no. 8 dan 9, §12 (DOC-14 §3.123) |
| 0.6 | 29 Desember 2026 | Batas level 2 diubah di SCR-59 dan disetujui Finance Controller; verifikasi Accounting dan otorisasi Finance menjadi langkah wajib (DOC-25 K73; DOC-14 §3.129) |
| 0.7 | 30 Desember 2026 | Akun 1140 hanya untuk PPN yang dapat dikreditkan (DOC-25 K75; DOC-14 §3.131) |
| 0.8 | 30 Desember 2026 | D-VP-05: DBO memakai role sendiri, bukan `APPROVER` (DOC-25 K77; DOC-14 §3.133) |
| 0.9 | 30 Desember 2026 | Jenis biaya "Pekerjaan sebelum go-live" dengan akun 2156 (DOC-25 K81; DOC-14 §3.137) |
| 0.10 | 31 Desember 2026 | Tagihan kontraktor memakai baris potongan uang muka 1161 dan retensi 2165 (DOC-25 K84; DOC-14 §3.140) |
| 0.11 | 31 Desember 2026 | D-VP-19 dan OPS-VAL-088: pencatat nilai SPK sama dengan pembuat tagihan; data SPK di layar voucher; kriteria 23 (DOC-25 K90; DOC-14 §3.147) |
| 0.12 | 31 Desember 2026 | D-VP-18: SPK dengan harga bersih dicatat sebelum potongan pajak; kriteria 24 (DOC-25 K92; DOC-14 §3.149) |
| 0.13 | 31 Desember 2026 | §5.2: daftar awal jenis biaya; tabelnya belum ada di draf SQL (DOC-25 K93; DOC-14 §3.150) |
| 0.14 | 31 Desember 2026 | Enam tabel masuk DOC-20 §4.7C dan draf SQL 0.28; hanya bagian yang dipindah yang disimpan; bukti menurut waktunya; penanda minta periode; daftar awal jenis biaya; kriteria 25–30 (DOC-25 K94; DOC-14 §3.151) |
| 0.15 | 31 Desember 2026 | Kedua layar disetujui pengguna dan masuk DOC-09, DOC-10, dan DOC-11; D-VP-22 sampai 25, OPS-VAL-093, tab Bukti belum lengkap, perubahan jenis biaya disetujui orang kedua; jenis "Perbaikan garansi" ditambahkan; kriteria 31–36 (DOC-25 K96; DOC-14 §3.153) |
| 0.16 | 31 Desember 2026 | Pertanyaan 6, 7, dan 9 serta batas persetujuan diputuskan tim proyek (DOC-25 K98) |
| 0.17 | 31 Desember 2026 | Status, K45, K48, K66, K84, dan daftar awal jenis biaya mengikuti K98 (DOC-14 §3.157) |
