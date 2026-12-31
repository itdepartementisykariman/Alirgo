# Voucher Pengeluaran, Jenis Biaya, dan SPK (M17)

> **Yang ikut go-live:** Voucher Pengeluaran (SCR-66) dan Jenis Biaya (SCR-67), sesuai DOC-25 K94 dan K96. **Setelah go-live:** pembuatan SPK di sistem (FR-PU-022–029), sebagai paket pertama (DOC-25 K66). Sampai saat itu SPK, persetujuannya, addendum, opname progres, dan BAST tetap di kertas, sedangkan **pembayaran kontraktor tetap lewat sistem**.

| | |
|---|---|
| Status | **Sebagian.** Voucher Pengeluaran dan Jenis Biaya sudah punya layar, aturan, alur, dan tabel, jadi bisa dibangun. Desainnya dikunci 15 Januari 2027 dan masih dapat dikoreksi Tech Lead dan Accounting (DOC-25 K98). SPK ditahan sampai setelah go-live |
| Milestone | M17. Butuh M14 (Purchase Request, faktur, Belanja Langsung), M4 (persetujuan), FD-30 (jurnal antar-PT), dan Payment Entry |
| Cakupan | FD-43, FD-44. SPK belum punya desain fungsional (FD) dan layar |
| Kebutuhan | FR-PU-016 … (lihat tabel Kebutuhan) |
| Selesai bila | Pembuat, pengetahu, verifikator, dan pengotorisasi voucher adalah orang berbeda (OPS-SOD-09); bagian yang dipindah tidak melebihi nilai biaya di tagihan (OPS-VAL-042); jenis biaya dengan nomor kontrak + periode yang sama ditolak (OPS-VAL-046); voucher non-PO dibuat `FINANCE_OFFICER` (DOC-25 K3); tagihan yang mencapai batas CFG-H01 berhenti di Finance Controller; Payment Entry tanpa voucher yang diotorisasi ditolak (OPS-VAL-050) |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/spk-pengeluaran) |

## Kesiapan per bagian

**Untuk go-live:**

| Bagian | Status | Catatan |
|---|---|---|
| A. Voucher Pengeluaran (SCR-66) | Siap dibangun | FD-43, WFT-08, dan tabel di DOC-20 §4.7C. Bersama Payment Entry di [faktur-pembayaran](../faktur-pembayaran/spec.md) |
| A. Pembagian biaya ke PT atau project lain | Siap dibangun | Jurnalnya dibentuk saat otorisasi terakhir (DOC-12 §6.7). Butuh pasangan antar-PT (FD-30) di [voucher](../voucher/spec.md) |
| A. Cetak voucher | **Sebagian** | Susunan kolomnya menunggu contoh dari Finance ([terbuka 22](terbuka.md#4-yang-belum-ada-di-dokumen)). Layarnya tidak tertahan |
| B. Jenis Biaya (SCR-67) | Siap dibangun | FD-44. Daftar awalnya dipakai sejak K98 dan dapat diubah Finance di layar, jadi jangan ditulis di program |
| C. Pengeluaran tanpa PO (FR-PU-031) | Siap dibangun | Layarnya Belanja Langsung SCR-52 di [pembelian](../pembelian/spec.md). Alurnya WFT-05. Gaji belum dimasukkan |
| C. Tagihan kontraktor sementara (BR-OPS-042) | Siap dibangun | Nilai SPK dicatat di RAB (SCR-74, [pembelian](../pembelian/spec.md)). Potongan PPh di [faktur-pembayaran](../faktur-pembayaran/spec.md) |
| C. Pembayaran DP dan retensi kontraktor | **Ditahan** | Persentase, waktu, dan cara memotongnya belum dijawab ([terbuka 8](terbuka.md#1-keputusan-yang-memblokir)). Jenis biayanya tersedia tetapi **nonaktif** |
| Isi ulang kas kecil lewat voucher | **Ditahan** | Model kas kecil belum dibahas ([terbuka 24](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| FR-PU-016–020 | **Sebagian** | Mengubah dokumen M12 dan M14, bukan SPK ([terbuka 10](terbuka.md#2-ketergantungan-antar-milestone)). Nomor Purchase Request dan PO sudah diputuskan (K90, K98) |

**Setelah go-live:**

| Bagian | Status | Catatan |
|---|---|---|
| D. SPK: permintaan, verifikasi vendor, kontrak, addendum, BAST | **Ditahan** | DOC-25 K66. FD, layar, dan kolom tabelnya belum ditulis ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)). Urutan penyetujunya belum dijawab ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir)) |
| D. Opname Progres, termin, dan laporan SPK | **Ditahan** | K66. DP dan retensi belum punya aturan ([terbuka 8](terbuka.md#1-keputusan-yang-memblokir)) |

**Di luar modul ini:** Purchase Request, PO, Belanja Langsung (SCR-52), dan RAB beserta nilai SPK (SCR-74) ([pembelian](../pembelian/spec.md)); pencatatan faktur, Payment Entry, dan potongan PPh ([faktur-pembayaran](../faktur-pembayaran/spec.md)); jurnal antar-PT manual dan layar alur persetujuan ([voucher](../voucher/spec.md)); pemakaian bahan dan biaya per unit ([stok](../stok/spec.md)). Di luar go-live: Master Kontrak (K1), bukti potong PPh dan pelaporan Coretax (K48).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-PU-016 | P0 | Tracking pesanan untuk cabang: status per Purchase Request/PO **PR Disetujui → PO Disetujui → Di Vendor → Delivery → On-Site (sebagian/penuh)**. Status Di Vendor dan Delivery diubah staf procurement (`purchase_order.dispatch_status`) saat PO dikirim dan saat vendor mengonfirmasi pengiriman; status On-Site berasal dari Purchase Receipt. Status bayar tidak ditampilkan di tracking cabang. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-017 | P0 | Foto Material On-Site wajib **ber-watermark** (tanggal-jam, lokasi/koordinat, nama pengunggah), diambil dari kamera aplikasi atau divalidasi dari metadata; pengunggah `QC`, `LOGISTICS_ADMIN`, atau staf procurement cabang. Metode watermark **Usulan**. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-018 | P0 | Pemasok perorangan (material alam, jatah warga): SUPPLIER jenis Perorangan dengan nama dan KTP; bukti transaksi berupa nota atau kuitansi. Kontrol tambahan **Hold** (OQ-PRC-05). [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-019 | P0 | Master price beli per item **per kota** dengan tanggal berlaku dan harga min/maks, diperbarui otomatis dari PO yang disetujui; laporan **HSP** (Harga Satuan Pokok) per item per wilayah sebagai acuan RAB tim teknis (RPT-OPS-19). [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-020 | P0 | Penomoran Purchase Request dan PO: pola `<urut>/<bulan>/PR/<kode cabang>/<tahun>`; nomor PO = nomor Purchase Request dengan kode `PO`, ditambah akhiran urut sejak PO pertama. PO tanpa Purchase Request memakai urutan sendiri, misalnya `L001/7/PO/GKJ/2026` (DOC-25 K90; DOC-06 VN-009). Urutannya dihitung per PT dan cabang, dan dimulai ulang tiap tahun buku (DOC-06 VN-010). Bentuk ini diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-021 | P0 | DISBURSEMENT_VOUCHER (Voucher Pengeluaran, **Usulan pemodelan**): dokumen internal Finance untuk memverifikasi tagihan dan mengotorisasi pengeluaran. Header = satu tagihan (PI/invoice, satu pemasok, satu PO atau SPK). Lampiran wajib material: invoice, SJ, foto; SPK: SPK bertanda tangan lengkap, invoice, Opname Progres. Baris alokasi per PT/sumber dana (**wajib** bila >1 PT; **hanya bagian yang dipindah** ke PT atau project lain, sisanya otomatis milik PT pembayar, DOC-25 K94; saat otorisasi sistem membentuk jurnal per PT dan pasangan antar-PT 1130/2140 otomatis, BR-OPS-031, diputuskan 16 Des 2026) dan per unit/blok (**opsional**, disimpan di baris tagihan, dapat dilengkapi kemudian oleh Admin Logistik). Urutan untuk tagihan PO/SPK: dibuat Staf Procurement → diketahui Kepala Procurement → diverifikasi Accounting → diotorisasi Finance → Payment Entry. Voucher penggantian non-PO: dibuat Finance (DOC-25 K3) → diverifikasi Accounting → diotorisasi Finance, tanpa langkah Kepala Procurement karena pengajuannya sudah disetujui di Belanja Langsung (jenis biaya: DOC-25 B6, K4; barang: **Usulan**, DOC-24 WFT-08). Jenis biaya bertanda "diketahui Procurement", misalnya kontraktor, tetap melewati Kepala Procurement, dan tagihan yang mencapai batas CFG-H01 juga diotorisasi Finance Controller (DOC-25 K66, K67). Beberapa voucher dapat dibayar sekaligus bila PT, project, penerima, dan rekening tujuannya sama (OPS-VAL-093). Bukti yang menyusul tampil di tab **Bukti belum lengkap** (DOC-25 K96). Template mengikuti format Finance (OQ-PRC-07). [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-030 | P1 | Pengecekan anggaran RAB pada Purchase Request, PO, dan SPK terhadap sisa RAB project: **peringatan dan alasan wajib diisi, tidak memblokir** (diputuskan 16 dan 26 Des 2026, DOC-25 TA-12, K34). Pemilik kontrol Finance/Accounting; level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka dari RAB tim proyek (diputuskan 17 Des 2026, DOC-25 K21). Sisa dan daftar kelebihannya tampil di SCR-74, dengan lima pilihan alasan (29 Des 2026, DOC-25 K72). Penyimpanan dan rumus sisanya di FR-PU-032 dan BR-OPS-036. |
| FR-PU-031 | P0 | Pengeluaran non-PO (16 Des 2026, DOC-25 §5 B6): reimburse, petty cash, dan pembayaran recurring/berbasis kontrak (mis. sewa PT) memakai **satu kategori dokumen** (Belanja Langsung + Voucher Pengeluaran), termasuk pembayaran rutin (listrik, air, internet, sewa, setoran pajak, BPJS). Untuk setoran pajak/BPJS, akun default jenis biaya adalah akun utang pajak/BPJS (bukan beban) dan bukti wajibnya kode billing saat diajukan, lalu NTPN setelah dibayar (DOC-25 K94), atau tagihan BPJS. Jenisnya dibedakan oleh **Jenis Biaya** (usulan master: nama, akun beban default, bukti wajib beserta waktunya, penanda berbasis kontrak dan penanda meminta periode; DOC-20 §4.7C). Akun kredit mengikuti cara bayar: tunai 1111, uang pribadi 2160, transfer 2110 saat disetujui (bank 1112.nn baru berkurang saat Payment Entry diposting; DOC-25 K96, K98). Perubahan jenis biaya disetujui orang kedua (BR-OPS-051). Jenis biaya berbasis kontrak wajib nomor kontrak, dan periode bila jenisnya memintanya (OPS-VAL-046, DOC-25 K94). Satu tagihan memuat satu nomor kontrak. Tanpa batas nominal pengunci; peringatan di atas estimasi CFG-PU13 (OPS-VAL-045). Master kontrak (vendor, nominal, periode, jatuh tempo) = P1/P2. Penyetuju (diubah 16 Des 2026, DOC-25 K4): staf pengaju → SPV → DBO (scope BU/project, D-ORG-19) → verifikasi Accounting → otorisasi Finance → Payment Entry; standar sementara mengikuti alur departemen lain; pengajuan HO: staf → SPV → Manager departemen (DOC-25 K7). Voucher Pengeluaran penggantiannya dibuat Finance, termasuk Finance cabang (`FINANCE_OFFICER`, DOC-25 K3). Sewa dibayar di muka beberapa periode: D 1170 (usulan), diamortisasi bulanan otomatis (DOC-25 K2). [⚠11](terbuka.md#2-ketergantungan-antar-milestone) [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |

FR-PU-030 dan penyimpanan RAB (FR-PU-032) dibangun di [pembelian](../pembelian/spec.md). Potongan PPh kontraktor (FR-PU-033) ada di [faktur-pembayaran](../faktur-pembayaran/spec.md).

**Setelah go-live (DOC-25 K66):**

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-PU-022 | P0 | PR SPK: jenis SPK pada Purchase Request dengan lampiran wajib RAB, BOQ, dan Gambar Kerja/DED; SPH opsional bila cabang merekomendasikan vendor; disetujui PM. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-023 | P0 | VENDOR_VERIFICATION untuk vendor jasa: form verifikasi + surat pernyataan, dokumen NIB, NPWP, akta PT, KTP direktur (KK bila diminta), foto kunjungan kantor, tanggal dan petugas kunjungan, hasil Lolos/Ditolak. SPK hanya untuk vendor Lolos. Verifikasi wajib offline. [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-024 | P0 | SERVICE_CONTRACT (SPK, **Usulan pemodelan**) dari template: input daerah, nilai, vendor, lingkup (per unit atau per pekerjaan), dan termin. Pasal mutlak terkunci; pasal fleksibel (termin, jumlah minimal pekerja) dapat diubah pemegang `spk.clause_override`. Persetujuan **Kepala Procurement + Manager Finance**, ditambah **Dirut Grup** bila nilai **≥** CFG-PU07; OPS-SOD-10 berlaku. Siapa penyetujunya sudah ditetapkan; urutannya **menunggu Procurement** (OQ-WF-10). [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| FR-PU-025 | P0 | Tanda tangan basah SPK (Pihak 1, Pihak 2, DBO, PM, Dirut Grup/Manager Finance): scan SPK bertanda tangan wajib diunggah sebelum status SPK menjadi Aktif; dokumen fisik tetap diarsipkan. |
| FR-PU-026 | P0 | Termin SPK berdasarkan persentase progres atau periode opname (misalnya 2 minggu), dengan atau tanpa DP. PROGRESS_OPNAME berisi persentase progres, foto, serta tanda tangan QC dan PM. Tagihan termin kumulatif tidak boleh melebihi progres kumulatif × nilai SPK (termasuk addendum). [⚠8](terbuka.md#1-keputusan-yang-memblokir) [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-027 | P0 | Addendum SPK untuk pekerjaan tambah/kurang: merujuk SPK asal, mengubah nilai dan lingkup, disetujui dengan tingkat sesuai nilai SPK setelah addendum. Setelah aktif, addendum menjadi dasar termin. [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-028 | P0 | BAST menutup SPK (status Completed) setelah progres 100%; BAST ditandatangani para pihak dan scan-nya diunggah. [⚠8](terbuka.md#1-keputusan-yang-memblokir) [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-029 | P1 | Laporan SPK per project/vendor: nilai, addendum, progres, termin dibayar, dan sisa. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-66 | Disbursement Voucher | Voucher Pengeluaran | Accounting › Disbursement Voucher; Purchasing › Disbursement Voucher | FD-43 |
| SCR-67 | Expense Type | Jenis Biaya | Settings › Accounting › Expense Type | FD-44 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `disbursement_voucher.create` | Membuat Voucher Pengeluaran | `PURCHASE_USER`, `PURCHASE_SUPERVISOR` (tagihan dari PO); `FINANCE_OFFICER` (selain PO) |
| `disbursement_voucher.acknowledge` | Mengetahui Voucher Pengeluaran (Kepala Procurement) | `PURCHASE_MANAGER` |
| `disbursement_voucher.verify` | Memverifikasi Voucher Pengeluaran (Accounting) | `ACCOUNTANT` |
| `disbursement_voucher.authorize` | Mengotorisasi Voucher Pengeluaran (Finance) | `APPROVER` (tingkat 1), `CONTROLLER` (tingkat 2, CFG-H03) |
| `purchase_invoice.allocate_unit` | Membagi biaya upah, kontraktor, dan alat di tagihan ke unit properti atau Kawasan (DOC-25 K96; nama **Usulan**) | `LOGISTICS_ADMIN` |
| `expense_type.manage` | Mengelola jenis biaya; perubahan yang dijaga disetujui pemegang `ops_settings.approve` (DOC-25 K96; nama **Usulan**) | `FIN_ADMIN` |
| `ops_settings.approve` | Menyetujui perubahan pengaturan yang dijaga di SCR-56, parameter grup di SCR-29, kebijakan PT di SCR-02, dan tarif pajak di SCR-58 (30 Des 2026, DOC-25 K74, K75, K93) | `CONTROLLER` |

Melihat voucher memakai `voucher.view`, dibatasi PT dan project pengguna (R-43.13). DBO tidak memegang hak otorisasi pembayaran (DOC-25 K77). Server memeriksa **permission**, bukan nama role.

**Setelah go-live (DOC-25 K66):**

| Permission | Arti | Pemegang default |
|---|---|---|
| `vendor_verification.manage` | Mengelola verifikasi vendor jasa. | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER` |
| `spk.create` | Membuat SPK dan addendum | `PURCHASE_USER`, `PURCHASE_SUPERVISOR` |
| `spk.approve` | Menyetujui SPK dan addendum | `PURCHASE_MANAGER`, `SPK_APPROVER`, `GROUP_DIRECTOR` |
| `spk.clause_override` | Mengubah pasal fleksibel SPK. | `PURCHASE_MANAGER` |
| `progress_opname.submit` | Mengajukan Opname Progres dan BAST. | `PROJECT_MANAGER`, `QC` |

`spk.approve` dipegang tiga role untuk tiga langkah. Permission saja tidak cukup, jadi periksa juga role langkahnya.

---

## A. Voucher Pengeluaran (SCR-66)

_FD-43_

**Referensi:** FR-PU-013, FR-PU-021, FR-PU-031; BR-OPS-031, BR-OPS-032, BR-OPS-036; DOC-20 §4.7C, DR-OPS-070, DR-OPS-071; DOC-24 WFT-08; DOC-25 K6, K16, K20, K67, K94, K96; DOC-11 SOP-41. Rancangan lengkapnya di [Usulan Voucher Pengeluaran](../../acuan/spesifikasi/Usulan-Desain-Voucher-Pengeluaran.md). **Disetujui pengguna** 31 Des 2026. Batas Rp 50.000.000 dan tabelnya diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Finance dan Tech Lead. **Perlu konfirmasi:** jurnalnya (Accounting) dan bentuk cetaknya (Finance).

**Tujuan:** setiap tagihan diperiksa dan diizinkan sebelum uang keluar, oleh orang yang berbeda.

**Layar dan aktor:** staf Procurement membuat voucher untuk tagihan PO. Finance membuat voucher lainnya. Kepala Procurement mengetahui, Accounting memverifikasi, Finance mengotorisasi, dan Finance Controller mengotorisasi tagihan besar.

| Tab daftar | Isi | Aksi |
|---|---|---|
| Perlu tindakan saya | Voucher yang menunggu langkah pengguna itu | Buka, lalu putuskan |
| Siap dibayar | Sudah diotorisasi dan masih ada sisa | **Buat Payment Entry**, juga untuk beberapa voucher (R-43.7) |
| Bukti belum lengkap | Sudah dibayar, tetapi bukti susulannya belum ada, misalnya NTPN | **Unggah bukti** |
| Semua | Semua voucher dalam cakupan pengguna | Filter PT, project, status, sumber, penerima, rencana bayar |

| Bagian form | Isi | Diisi oleh |
|---|---|---|
| Sumber | Tagihan, nomor PO, nilai tagihan, yang sudah masuk voucher lain, sisa | Pilih tagihan; sisanya otomatis |
| Pembayaran | Nilai voucher (awalnya sebesar sisa), cara bayar, rencana tanggal bayar, keterangan | Pembuat |
| Penerima | Nama, bank, nomor rekening, atas nama | Otomatis dari pemasok; diketik untuk karyawan dan toko tak terdaftar |
| Pembagian biaya | Baris tagihan, PT, project, kategori pekerjaan, akun, Cost Center, nilai yang dipindah, alasan bila melebihi RAB | Pembuat |
| Kontraktor | Nilai SPK, pengubah terakhirnya, yang sudah ditagih, sisa, perkiraan PPh, perkiraan transfer | Otomatis |
| Jalur persetujuan | Langkah yang akan dilewati, dan sebabnya bila naik ke Finance Controller | Otomatis |
| Lampiran | Bukti saat diajukan dan bukti setelah dibayar, masing-masing ada atau belum | Pembuat |
| Rincian unit, jurnal, riwayat | Hanya dibaca: pembagian unit dari tagihan, pratinjau jurnal per PT, pelaku dan alasan tiap langkah, daftar Payment Entry | Otomatis |

| Aksi | Pelaku | Kapan |
|---|---|---|
| **Ajukan**, **Revisi**, **Batalkan** | Pembuat | Draft atau ditolak |
| **Ketahui**, **Verifikasi**, **Otorisasi**, **Kembalikan** | Pemegang langkahnya | Selama menunggu |
| **Tolak** | Pengotorisasi | Menunggu otorisasi, tingkat 1 atau 2 |
| **Ajukan batal** | Pembuat | Sudah diotorisasi dan belum ada Payment Entry aktif |
| **Setujui batal**, **Tolak batal** | Pengotorisasi (R-43.9) | Menunggu keputusan batal |
| **Tutup sisa** | Pengotorisasi | Sudah diotorisasi dan masih ada sisa |

**Contoh (karangan).** Tagihan kontraktor Rp 60.000.000 untuk PT A. Finance membuat voucher, Kepala Procurement mengetahui, dan Accounting memverifikasi. Finance mengotorisasi, lalu voucher naik ke Finance Controller karena tagihannya di atas Rp 50.000.000. Setelah itu voucher muncul di tab Siap dibayar.

| ID | Aturan |
|---|---|
| R-43.1 | Satu voucher untuk satu tagihan yang sudah diverifikasi atau disetujui (OPS-VAL-055). Satu tagihan boleh punya beberapa voucher, dan jumlahnya tidak melebihi nilai tagihan (OPS-VAL-049). Tagihan yang masih punya voucher aktif tidak dapat dibatalkan (OPS-VAL-051). |
| R-43.2 | Alur persetujuannya WFT-08. Batas Finance Controller dibandingkan dengan **nilai tagihan penuh** termasuk PPN, jadi memecah voucher tidak menghindarinya. Nilai tepat di batas ikut naik. |
| R-43.3 | Rekening tujuan disalin saat diajukan. Bila rekening di data pemasok berubah sesudahnya, pemeriksa dan pengotorisasi diperingatkan (OPS-VAL-053). |
| R-43.4 | Pembagian biaya hanya memuat bagian yang **dipindah** ke PT atau project lain. Batasnya nilai biaya di baris tagihan (OPS-VAL-042), dan yang boleh dipindah hanya beban serta 1462–1464 (OPS-VAL-047). Layar selalu menampilkan **"sisa ditanggung PT ini"**. Pengguna ber-scope project hanya membagi ke project dalam cakupannya (DOC-25 K26). |
| R-43.5 | Bukti yang harus ada saat diajukan menahan pengajuan bila belum lengkap (OPS-VAL-042). Lampiran di tagihan, PO, dan penerimaan barang ikut terbaca. PO bertermin CBD cukup invoice, karena barangnya belum datang. |
| R-43.6 | Bukti setelah dibayar boleh menyusul tanpa membuka kunci voucher. Selama belum ada, muncul OPS-VAL-092 dan voucher tampil di tab **Bukti belum lengkap**. Finance melengkapinya, dan Accounting memantaunya. |
| R-43.7 | Beberapa voucher dapat dibayar dengan satu Payment Entry bila **PT, project, penerima, dan rekening tujuannya sama** (OPS-VAL-093), karena Payment Entry hanya menyimpan satu project. Contoh (karangan): toko yang sama menagih Rp 10.000.000 untuk Griya 1 dan Rp 15.000.000 untuk Griya 2, jadi transfernya dua kali. |
| R-43.8 | Payment Entry untuk tagihan hanya dibuat dari voucher yang sudah diotorisasi. Nilainya boleh diturunkan dan tidak boleh melebihi sisa voucher (OPS-VAL-050). Payment Entry langsung Approved (DOC-25 K6), dan pembuatnya bukan pengotorisasi voucher itu (OPS-SOD-11). |
| R-43.9 | **Batal** diajukan pembuat dengan alasan. Yang memutuskan **pemegang hak otorisasi di tingkat terakhir** yang dilewati voucher itu, bukan harus orang yang sama, supaya tidak macet saat ia cuti (DOC-25 K96). Pengaju tidak memutuskan pengajuannya sendiri (ACC-VAL-013). Jurnal pemindahan biaya dibalik di semua PT. |
| R-43.10 | **Tutup sisa** untuk voucher yang sisanya tidak akan dibayar, misalnya karena nota debit; alasan wajib. Hanya untuk voucher yang biayanya tidak dibagi. Voucher yang dibagi dikoreksi Accounting dengan jurnal. |
| R-43.11 | Status bayar (Belum dibayar, Dibayar sebagian, Dibayar) dihitung dari Payment Entry yang sudah diposting: jumlah transfer ditambah PPh yang dipotong. |
| R-43.12 | **Kontraktor.** Sistem menampilkan tanda bila total tagihan melebihi nilai SPK (OPS-VAL-070) atau bila pencatat nilai SPK juga membuat tagihannya (OPS-VAL-088, R-48.11). PPh di layar ini perkiraan; angka resminya di Payment Entry (R-33.9). |
| R-43.13 | **Yang boleh melihat:** pemegang `voucher.view`, tetap dibatasi PT dan project-nya (CFG-P08). Tidak ada kode hak baru untuk melihat. Pengguna tanpa hak ke PT lawan hanya melihat nomor dan status voucher pasangannya (R-30.6). |
| R-43.14 | Pengajuan setelah jam CFG-B15 (awalnya 10.00) hanya memunculkan pengingat. Nama penyetuju tercetak hanya bila langkahnya tercatat di sistem (BR-OPS-032). Susunan cetaknya menunggu Finance (OQ-PRC-07). [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |

**Validasi:** OPS-VAL-042, 047, 049–053, 055, 093; OPS-VAL-054, 070, 088, 092 (peringatan); ACC-VAL-013 (OPS-SOD-09, OPS-SOD-11), ACC-VAL-014, ACC-VAL-022, ACC-VAL-044.

**Jurnal GL:** tidak ada, kecuali biayanya dibagi. Ke PT lain: PT pembayar D 1130 / K biaya, dan PT lain D biaya / K 2140. Ke project lain di PT yang sama: project asal D 1190 / K biaya, dan project tujuan D biaya / K 1190. Dibentuk saat otorisasi terakhir (DOC-12 §6.7).

**Kriteria penerimaan (contoh):** Given tagihan Rp 11.100.000 dengan voucher aktif Rp 5.000.000, when voucher kedua Rp 7.000.000 disimpan, then ditolak OPS-VAL-049. Given dua voucher toko yang sama untuk Griya 1 dan Griya 2, when dipilih bersama lalu dibayar, then ditolak OPS-VAL-093. Given setoran PPh sudah dibayar tanpa NTPN, then voucher tampil di tab Bukti belum lengkap; when NTPN diunggah, then voucher hilang dari tab itu. Selengkapnya di [usulannya](../../acuan/spesifikasi/Usulan-Desain-Voucher-Pengeluaran.md) §10.

### Alur persetujuan (WFT-08)

| Dari | Aksi | Ke | Role / permission | Syarat |
|---|---|---|---|---|
| Draft | Submit | Pending Acknowledgement (0) | Staf Procurement (`disbursement_voucher.create`) | Sumber PO/SPK. Layanan domain: PO/SPK sudah approved (OPS-SOD-09), bukti yang harus ada saat diajukan lengkap dan bagian yang dipindah ≤ nilai biaya di tagihan (OPS-VAL-042, DOC-25 K94), termin SPK ≤ progres (OPS-VAL-044), item STOCK tidak dialokasikan ke PT lain (OPS-VAL-047) |
| Draft | Submit | Pending Verification (0) | Finance, termasuk Finance cabang di bawah HO (`FINANCE_OFFICER`, `disbursement_voucher.create`; DOC-25 K3) | Sumber Belanja Langsung/non-PO berstatus Approved, tanpa jenis biaya bertanda "diketahui Procurement". Bila ada, langkah berikutnya Pending Acknowledgement |
| Pending Acknowledgement | Acknowledge | Pending Verification (0) | PURCHASE_MANAGER / Kepala Procurement (`disbursement_voucher.acknowledge`), bukan pembuat | — |
| Pending Verification | Verify | Pending Approval (0) | ACCOUNTANT (`disbursement_voucher.verify`), bukan pembuat atau yang mengetahui | — |
| Pending Approval | Authorize | Approved (1); jurnal per PT dan pasangan antar-PT dibuat | APPROVER / Finance (`disbursement_voucher.authorize`), berbeda dari semua pelaku sebelumnya (OPS-SOD-09) | Nilai tagihan penuh termasuk PPN di bawah batas CFG-H01, atau batasnya kosong. Layanan domain: pecah alokasi per PT (BR-OPS-031) |
| Pending Approval | Authorize | Pending Level 2 Approval (0) | APPROVER / Finance, berbeda dari semua pelaku sebelumnya | Nilai tagihan mencapai batas CFG-H01; nilai tepat ikut naik (DOC-25 K67) |
| Pending Level 2 Approval | Authorize | Approved (1); jurnal dibuat di sini | CONTROLLER / Finance Controller, berbeda dari semua pelaku sebelumnya | Sama dengan otorisasi tingkat 1 |
| Pending Acknowledgement, Pending Verification, Pending Approval, Pending Level 2 Approval | Return | Draft | Pemegang aksi pada state tersebut | Alasan wajib |
| Pending Approval, Pending Level 2 Approval | Reject | Rejected | Pemegang Authorize di state itu | Alasan wajib |
| Rejected | Revise | Draft | Pembuat | — |
| Draft, Rejected | Cancel | Cancelled | Pembuat | — |
| Approved | Request Cancel | Pending Cancellation (1) | Pembuat | Alasan wajib; belum ada Payment Entry aktif |
| Pending Cancellation | Approve Cancel / Reject Cancel | Cancelled (2) / Approved | Pemegang hak Authorize di tingkat terakhir yang dilewati voucher itu, bukan harus orang yang sama, dan bukan pengaju batal (DOC-25 K96) | Bila disetujui, jurnal pemindahan dibalik di semua PT. Menolak perlu alasan |

---

## B. Jenis Biaya (SCR-67)

_FD-44_

**Referensi:** FR-PU-031; BR-OPS-051; DOC-20 §4.7C, DR-OPS-072, DR-OPS-073; DOC-25 TA-09, K93, K94, K96; DOC-11 SOP-41. **Disetujui pengguna** 31 Des 2026. Daftar awal dan tabelnya diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Finance, Accounting, dan Tech Lead. **Tetap ditagih:** contoh bukti dari Finance.

**Tujuan:** setiap pengeluaran tanpa PO memakai akun, bukti, dan syarat yang sama di semua PT.

**Layar dan aktor:** Finance Administrator (`expense_type.manage`) mengisi dan mengajukan. Finance Controller (`ops_settings.approve`) menyetujui. Pengguna lain hanya memilih jenisnya di Belanja Langsung.

| Bagian | Isi |
|---|---|
| Identitas | Kode, nama, urutan tampil, aktif atau tidak |
| Akun per PT | Satu akun per PT. Terisi dari kode akun yang sama di setiap PT |
| Syarat | Berbasis kontrak; minta periode; boleh dibayar di muka; diketahui Procurement |
| Bukti | Jenis bukti dan waktunya: **saat diajukan** atau **setelah dibayar** |
| Menunggu persetujuan | Isi lama, isi baru, alasan, pengaju |
| Riwayat | Semua perubahan, pengaju, penyetuju, waktu, dan alasannya |

**Contoh.** Finance Administrator mematikan "diketahui Procurement" untuk jenis Kontraktor. Sampai Finance Controller menyetujui, voucher kontraktor tetap melewati Kepala Procurement.

| ID | Aturan |
|---|---|
| R-44.1 | Jenis biaya berlaku untuk semua PT. Jenis tanpa akun di suatu PT belum dapat dipilih di PT itu. |
| R-44.2 | **Disetujui orang kedua** (SOD-16, DR-OPS-073): jenis baru, pengaktifan kembali, serta perubahan akun, bukti, dan keempat syarat. Pengaju wajib mengisi alasan. Isi lama tetap dipakai sampai disetujui, dan satu jenis hanya punya satu usulan yang menunggu. |
| R-44.3 | **Langsung berlaku:** nama, urutan, dan penonaktifan. Akun untuk PT baru yang terisi dari kode akun yang sama juga langsung berlaku (**Usulan**). |
| R-44.4 | Syarat dibaca saat tagihan atau voucher diajukan. Dokumen yang sudah diajukan tidak berubah. |
| R-44.5 | Jenis yang tidak aktif tidak dapat dipilih di dokumen baru, dan dokumen lamanya tetap terbaca. Jenis yang pernah dipakai tidak dapat dihapus. |
| R-44.6 | Jenis berbasis kontrak meminta nomor kontrak, dan periode bila syaratnya menyala. Tanpa periode, satu nomor kontrak hanya dapat ditagih sekali (OPS-VAL-046). |
| R-44.7 | "Boleh dibayar di muka" hanya untuk jenis yang meminta periode. Bila periodenya lebih dari satu bulan, biayanya dicatat ke 1170 dulu (DOC-25 K2). |

**Validasi:** ACC-VAL-005, ACC-VAL-013 (SOD-16), ACC-VAL-014, ACC-VAL-022. **Jurnal GL:** tidak ada.

**Kriteria penerimaan (contoh):** Given perubahan syarat jenis Kontraktor menunggu persetujuan, when tagihan kontraktor diajukan, then syarat lama yang dipakai. Given Finance Administrator mengajukan jenis baru, when ia menyetujuinya sendiri, then ditolak ACC-VAL-013.

### Daftar awal

Dipakai sejak 31 Des 2026 (**diputuskan tim proyek**, DOC-25 K98, terbuka untuk koreksi Finance dan Accounting). Akunnya usulan sampai workshop 20 dan 27 Januari 2027. Dimuat sebagai data awal, bukan ditulis di program.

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

Dua jenis nonaktif baru diaktifkan setelah TA-06 dijawab ([terbuka 8](terbuka.md#1-keputusan-yang-memblokir)). Gaji belum dimasukkan; Finance perlu menjawab apakah gaji dibayar lewat voucher ini.

---

## C. Pengeluaran tanpa PO dan tagihan kontraktor

Tagihannya dibuat di Belanja Langsung (SCR-52, FD-37, [pembelian](../pembelian/spec.md)). Bagian ini hanya memuat alurnya sampai voucher.

| Pengajuan | Urutan |
|---|---|
| Jenis biaya di BU atau project | Staf → SPV atau PM → DBO → Voucher Pengeluaran |
| Jenis biaya di HO | Staf → `DEPT_SUPERVISOR` → `DEPT_MANAGER` → Voucher Pengeluaran |
| Tagihan kontraktor (selama SPK di kertas) | Finance mencatat nilai SPK sekali di SCR-74. Tagihannya dibuat lewat Belanja Langsung jenis biaya kontraktor dengan nomor SPK, lalu disetujui SPV dan DBO. Kepala Procurement mengetahui vouchernya |

**Tiga pemeriksaan pengganti SPK di sistem** (DOC-25 K66, diputuskan tim proyek 31 Des 2026, K98):

| Pemeriksaan | Cara sistem menjaganya |
|---|---|
| Total tagihan tidak melebihi nilai SPK | OPS-VAL-070: peringatan, alasan wajib. Sistem tidak tahu progres sebenarnya |
| Kepala Procurement mencocokkan nomor, nilai, progres, dan rekening dengan SPK di kertas | Langkah **Ketahui** di WFT-08 wajib untuk jenis biaya bertanda "diketahui Procurement" |
| Bukti lengkap | SPK bertanda tangan, invoice, dan opname progres yang ditandatangani QC dan PM. Tagihan DP tanpa opname |

Satu tagihan memuat satu nomor SPK (K94). Baris potongan bernilai minus hanya boleh ke 1161 dan 2165 (K84). Bila pencatat nilai SPK juga membuat tagihannya, sistem memperingatkan (OPS-VAL-088).

---

## D. SPK (setelah go-live)

Belum boleh dibangun. Rancangan alurnya di DOC-18 §5.3A. Yang sudah pasti hanya siapa penyetujunya, **bukan urutannya** (OQ-WF-10).

| Dokumen | Rancangan |
|---|---|
| SPK dan addendum | Draft → Kepala Procurement dan Manager Finance, ditambah Dirut Grup bila ≥ CFG-PU07 → Menunggu Tanda Tangan → scan diunggah → Aktif → BAST → Completed [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| Opname Progres | Diisi dan ditandatangani QC dan PM, lalu menjadi dasar tagihan termin |

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-005 | Akun nonaktif / tidak berlaku | "Baris {n}: akun {kode} tidak aktif pada {tanggal}." |
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." |
| ACC-VAL-044 | Project baris di luar scope transaksi user (CFG-P08 = Ya, DOC-25 K26, **Usulan**) | "Baris {n}: Anda tidak dapat bertransaksi untuk {project}. Project yang Anda pegang: {daftar}." |
| OPS-VAL-036 | Lampiran wajib tidak ada (foto bukti PR, foto faktur PI, foto nota belanja langsung) | — |
| OPS-VAL-042 | Bukti yang harus ada **saat diajukan** belum lengkap, atau bagian yang dipindah melebihi nilai biaya di baris tagihannya (diubah 31 Des 2026, DOC-25 K94) | "Bukti {jenis} belum dilampirkan." / "Bagian yang dipindah {nilai} melebihi biaya di tagihan {batas}." |
| OPS-VAL-045 | **Peringatan, bukan blokir:** total pengeluaran non-PO melebihi estimasi CFG-PU13; alasan wajib diisi (16 Des 2026) | — |
| OPS-VAL-046 | Jenis biaya berbasis kontrak tanpa nomor kontrak, tanpa periode padahal jenisnya meminta periode, atau kontrak + periode yang sama sudah pernah dibayar (16 Des 2026). Selama Master Kontrak di luar go-live (DOC-25 K1), nomor kontrak dan periode berupa field teks dan cek ganda memakai kombinasi jenis biaya + nomor kontrak + periode. Jenis yang tidak meminta periode hanya dapat diajukan sekali per nomor kontrak (DOC-25 K94) | — |
| OPS-VAL-047 | Baris alokasi Voucher Pengeluaran ke PT selain PT pembayar untuk item STOCK (barang persediaan harus dipindah lewat transfer antar-PT) — **Usulan** 16 Des 2026. Yang boleh dipindah: beban dan biaya proyek 1462–1464; potongan uang muka dan retensi tidak (DOC-25 K94) | "Barang stok dipindah lewat transfer, bukan lewat voucher." |
| OPS-VAL-049 | Total voucher aktif melebihi nilai tagihan, atau total bagian yang dipindah dari satu baris di semua vouchernya melebihi nilai biaya baris itu. Voucher yang sisanya ditutup dihitung sebesar yang sudah dibayar (31 Des 2026, DOC-25 K96) | "Total voucher melebihi nilai tagihan. Sisanya {sisa}." |
| OPS-VAL-050 | Payment Entry membayar tagihan tanpa voucher yang sudah diotorisasi, atau melebihi sisa voucher (31 Des 2026, DOC-25 K96) | "Tagihan ini belum punya voucher yang diotorisasi." / "Nilai melebihi sisa voucher {sisa}." |
| OPS-VAL-051 | Tagihan dibatalkan padahal masih punya voucher aktif (31 Des 2026, DOC-25 K96) | "Tagihan ini masih punya voucher {nomor}. Batalkan vouchernya dulu." |
| OPS-VAL-052 | **Peringatan.** Periodenya sama atau tumpang tindih dan nomor kontraknya mirip dengan tagihan lain (31 Des 2026, DOC-25 K96) | "Periodenya sama dengan tagihan {nomor}, dan nomor kontraknya mirip. Pastikan bukan tagihan yang sama." |
| OPS-VAL-053 | **Peringatan.** Rekening penerima di data pemasok berubah setelah voucher diajukan (31 Des 2026, DOC-25 K96) | "Rekening pemasok berubah setelah voucher diajukan. Cocokkan dengan invoice." |
| OPS-VAL-054 | Baris Purchase Request, PO, atau tagihan tanpa PO di project properti tanpa kategori pekerjaan (28 Des 2026, DOC-25 K47). Nomor 049–053 dipakai Voucher Pengeluaran | — |
| OPS-VAL-055 | Voucher dibuat untuk Purchase Invoice yang belum diverifikasi, atau Belanja Langsung yang belum disetujui (31 Des 2026, DOC-25 K96) | "Tagihan belum diverifikasi atau disetujui." |
| OPS-VAL-070 | **Peringatan, alasan wajib:** total tagihan dengan nomor SPK yang sama melebihi nilai SPK yang dicatat Finance, atau nilai SPK-nya belum dicatat (29 Des 2026, DOC-25 K66) | "Total tagihan SPK {nomor} lebih {selisih} dari nilai SPK. Isi alasannya." / "Nilai SPK {nomor} belum dicatat." |
| OPS-VAL-088 | **Peringatan.** Pembuat tagihan kontraktor sama dengan pencatat atau pengubah terakhir nilai SPK-nya (31 Des 2026, DOC-25 K90) | "Pencatat nilai SPK sama dengan pembuat tagihan." |
| OPS-VAL-092 | **Peringatan.** Voucher sudah dibayar, tetapi bukti yang harus ada setelah dibayar belum dilampirkan, misalnya NTPN (31 Des 2026, DOC-25 K94) | "Bukti {jenis} belum diunggah sejak dibayar {tanggal}." |
| OPS-VAL-093 | Voucher yang digabung dalam satu Payment Entry berbeda PT, project, penerima, atau rekening tujuan (31 Des 2026, DOC-25 K96) | "PT, project, penerima, dan rekening tujuan harus sama. Buat pembayaran terpisah." |

**Setelah go-live, bersama SPK:**

| Kode | Kondisi | Teks pesan |
|---|---|---|
| OPS-VAL-039 | PR SPK tanpa lampiran wajib (RAB, BOQ, DED) | — |
| OPS-VAL-043 | SPK untuk vendor jasa yang belum Lolos verifikasi | — |
| OPS-VAL-044 | Tagihan termin SPK melebihi progres kumulatif × nilai SPK (termasuk addendum) [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) | — |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-PU-016a | FR-PU-016, P0 | Given PO Submitted dan dikirim ke vendor, when staf procurement mengubah status (`purchase_order.dispatch_status`), then tracking cabang menampilkan Di Vendor, lalu Delivery saat vendor mengonfirmasi kirim. |
| AC-PU-016b | FR-PU-016, P0 | Given PO 100 PCS dan Purchase Receipt 60 PCS, then status On-Site sebagian 60%; status bayar tidak tampil di tracking cabang. |
| AC-PU-017a | FR-PU-017, P0 | Given foto diambil dari kamera aplikasi, when diunggah, then watermark tanggal-jam, koordinat, dan nama pengunggah tersimpan bersama foto. |
| AC-PU-017b | FR-PU-017, P0 | Given foto tanpa watermark/metadata, when Purchase Receipt di-submit, then ditolak (OPS-VAL-036). Metode watermark **Usulan**. |
| AC-PU-018a | FR-PU-018, P0 | Given pemasok warga berjenis Perorangan dengan KTP, when PO pasir dibuat, then PO dapat di-submit tanpa NPWP badan. |
| AC-PU-018b | FR-PU-018, P0 | Given pembelian ke pemasok perorangan, when diterima, then bukti nota atau kuitansi wajib dilampirkan. Kontrol tambahan **Hold** (OQ-PRC-05). |
| AC-PU-019a | FR-PU-019, P0 | Given PO pasir Jatinangor 10 Des @ Rp 250.000 dan 14 Des @ Rp 270.000 disetujui, when laporan HSP dibuka per 15 Des, then harga terakhir Rp 270.000, minimum Rp 250.000, maksimum Rp 270.000, dengan riwayat bertanggal. |
| AC-PU-019b | FR-PU-019, P0 | Given PO masih Draft, then harganya tidak memperbarui master price per kota. |
| AC-PU-020a | FR-PU-020, P0 | Given PR `001/7/PR/GKJ/2026` menjadi 2 PO, then nomor PO `001/7/PO/GKJ/2026-1` dan `-2`. |
| AC-PU-020b | FR-PU-020, P0 | Given nomor sudah dipakai, when pengguna mencoba mengubah nomor manual, then ditolak (seri per PT, DOC-25 B3). |
| AC-PU-020c | FR-PU-020, P0 | Given PO dibuat tanpa Purchase Request di cabang GKJ, when disimpan, then nomornya `L001/7/PO/GKJ/2026` dari urutan sendiri dan tidak bertabrakan dengan `001/7/PO/GKJ/2026-1` (**Usulan**, DOC-25 K90). |
| AC-PU-020d | FR-PU-020, P0 | Given cabang ABC sudah memakai `002/6/PR/ABC/2027` pada bulan Juni, when Purchase Request berikutnya diajukan pada bulan Juli, then nomornya `003/7/PR/ABC/2027`. Given tahun buku 2028 dimulai, then urutannya kembali ke `001` (DOC-25 K98). |
| AC-PU-021a | FR-PU-021, P0 | Given tagihan PT A dengan biaya Rp 10.000.000 dan bagian PT B Rp 4.000.000, when voucher disimpan, then hanya bagian PT B yang tersimpan dan layar menampilkan "sisa ditanggung PT A Rp 6.000.000"; given bagian PT B Rp 11.000.000, then ditolak (OPS-VAL-042, DOC-25 K94); when diotorisasi, then jurnal per PT dan pasangan antar-PT 1130/2140 terbentuk otomatis (BR-OPS-031). |
| AC-PU-021b | FR-PU-021, P0 | Given alokasi unit kosong, then voucher tetap dapat diotorisasi; given voucher SPK tanpa Opname Progres, then ditolak (OPS-VAL-042). [⚠26](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PU-021c | FR-PU-021, P0 | Given pembuat, yang mengetahui, verifikator, dan pengotorisasi orang yang sama, when aksi dijalankan, then ditolak (OPS-SOD-09). |
| AC-PU-021d | FR-PU-021, P0 | Given pekerjaan Rp 100.000.000 dipotong uang muka dan retensi Rp 25.000.000, sehingga tagihan dan vouchernya Rp 75.000.000, when bagian PT B diisi Rp 40.000.000, then diterima, PT A menanggung Rp 60.000.000, dan potongannya tidak ikut dipindah (DOC-25 K94). |
| AC-PU-021e | FR-PU-021, P0 | Given biaya yang dipindah melebihi sisa RAB project tujuan, when voucher diajukan, then muncul peringatan dan alasannya tersimpan atas nama voucher itu; when diotorisasi, then sisa RAB project asal bertambah sebesar bagian yang dipindah (BR-OPS-036, DOC-25 K94). |
| AC-PU-021f | FR-PU-021, P0 | Given dua voucher toko yang sama, satu untuk Griya 1 dan satu untuk Griya 2, when dipilih bersama untuk dibayar, then ditolak (OPS-VAL-093); given PT, project, penerima, dan rekeningnya sama, then terbentuk satu Payment Entry dengan dua baris (DOC-25 K96). |
| AC-PU-021g | FR-PU-021, P0 | Given voucher sudah dibayar dan NTPN belum ada, when Accounting membuka tab Bukti belum lengkap, then voucher itu tampil; when Finance mengunggah NTPN, then voucher hilang dari tab itu tanpa membuka kuncinya (DOC-25 K96). |
| AC-PU-021h | FR-PU-021, P0 | Given voucher disetujui Finance Controller yang sedang cuti, when pembuat mengajukan batal, then pemegang hak Finance Controller lainnya dapat memutuskan; given pengaju batal memutuskan sendiri, then ditolak (ACC-VAL-013, DOC-25 K96). |
| AC-PU-021i | FR-PU-021, P0 | Given tagihan Rp 60.000.000 dipecah menjadi dua voucher Rp 30.000.000, when Finance mengotorisasi yang pertama, then voucher itu tetap menunggu Finance Controller (DOC-25 K67). |
| AC-PU-021j | FR-PU-021, P0 | Given tagihan tanpa voucher yang sudah diotorisasi, when Payment Entry-nya dibuat, then ditolak (OPS-VAL-050); given Finance X mengotorisasi voucher, when X membuat Payment Entry-nya, then ditolak (OPS-SOD-11). |
| AC-PU-021k | FR-PU-021, P0 | Given pengguna memegang `voucher.view` di PT A saja, when membuka daftar voucher, then voucher PT B tidak tampil (DOC-25 K96). |
| AC-PU-030a | FR-PU-030, P1 | Given sisa RAB kategori Rp 5.000.000 dan PO Rp 7.000.000, when PO diajukan, then muncul peringatan melebihi RAB dan alasan wajib diisi; setelah terisi, PO dapat diajukan (DOC-25 TA-12, K34). |
| AC-PU-030b | FR-PU-030, P1 | Level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka RAB dari tim proyek, diketik Finance (K72). Diputuskan 17 Des 2026 (DOC-25 K21); penyimpanannya di US-PU-032. |
| AC-PU-030c | FR-PU-030, P1 | Given PO melebihi sisa RAB, when diajukan tanpa alasan, then sistem meminta alasan dan PO belum terkirim; penyetuju melihat angka kelebihan dan alasannya (DOC-25 K34). |
| AC-PU-030d | FR-PU-030, P1 | Given alasan yang dipilih "Lainnya", when catatannya kosong, then PO belum terkirim sampai catatan diisi (DOC-25 K72). |
| AC-PU-031a | FR-PU-031, P0 | Given jenis biaya "Sewa" (berbasis kontrak) Rp 15.000.000 dibayar transfer, when diajukan dengan nomor kontrak dan periode Jan 2027, then tidak ditolak, muncul peringatan karena melebihi estimasi CFG-PU13 (OPS-VAL-045) dengan alasan wajib, dan setelah disetujui GL D beban sewa / K 2110 (menunggu Accounting); when Payment Entry dari vouchernya diposting, then bank 1112.nn baru berkurang (DOC-25 K96). [⚠14](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PU-031b | FR-PU-031, P0 | Given jenis biaya berbasis kontrak tanpa nomor kontrak atau periode, atau kontrak + periode yang sama sudah dibayar, when diajukan, then ditolak (OPS-VAL-046). [⚠25](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-PU-031c | FR-PU-031, P0 | Given reimburse jenis biaya "Transport" Rp 200.000 dari uang pribadi, when disetujui, then GL D beban transport / K 2160 dan dilunasi lewat Voucher Pengeluaran. |
| AC-PU-031d | FR-PU-031, P0 | (diubah 16 Des 2026) Given jenis biaya diajukan staf, when SPV menyetujui, then status menunggu DBO sesuai BU/project dokumen; when DBO menyetujui, then Approved; given DBO sendiri yang mengajukan, then langkah DBO disetujui otomatis (DOC-24 WFT-05, D-ORG-19, DOC-25 K4). |
| AC-PU-031e | FR-PU-031, P0 | Given nilai SPK Rp 100.000.000 sudah dicatat dan tagihan sebelumnya Rp 70.000.000, when tagihan Rp 35.000.000 dengan nomor SPK yang sama diajukan, then muncul peringatan lebih Rp 5.000.000 dan tagihan hanya dapat diajukan setelah alasan diisi (OPS-VAL-070, DOC-25 K66). |
| AC-PU-031f | FR-PU-031, P0 | Given nomor SPK yang nilainya belum dicatat, when tagihan kontraktor diajukan, then muncul peringatan yang sama; given tagihan sebelumnya dibatalkan, then nilainya tidak ikut dihitung. |
| AC-PU-031g | FR-PU-031, P0 | Given Finance X mencatat atau terakhir mengubah nilai SPK, when X mengajukan tagihan dengan nomor SPK itu, then muncul OPS-VAL-088, tagihan tetap dapat diajukan, dan tandanya terlihat oleh Kepala Procurement di voucher (DOC-25 K90). |
| AC-PU-031h | FR-PU-031, P0 | Given setoran pajak dengan kode billing terlampir, when voucher diajukan, then diterima tanpa NTPN; given sudah dibayar dan NTPN belum diunggah, then muncul peringatan OPS-VAL-092 (DOC-25 K94). |
| AC-PU-031i | FR-PU-031, P0 | Given jenis biaya berbasis kontrak yang tidak meminta periode dan nomor kontraknya sudah pernah ditagih, when tagihan kedua diajukan, then ditolak (OPS-VAL-046, DOC-25 K94). |
| AC-PU-031j | FR-PU-031, P0 | Given Finance Administrator mematikan syarat "diketahui Procurement" untuk jenis Kontraktor, when belum disetujui Finance Controller, then voucher kontraktor tetap melewati Kepala Procurement; when disetujui, then hanya berlaku untuk pengajuan berikutnya (BR-OPS-051, DOC-25 K96). |
| AC-PU-031k | FR-PU-031, P0 | Given Finance Administrator mengganti nama atau menonaktifkan jenis biaya, when disimpan, then langsung berlaku; given mengaktifkannya kembali, then menunggu Finance Controller (DOC-25 K96). |
| AC-PU-031l | FR-PU-031, P0 | Given upah Rp 400.000 dibayar dari kas kecil tanpa voucher, when Admin Logistik memilih Bagi ke unit di Belanja Langsung, then rinciannya tersimpan tanpa jurnal baru (DOC-25 K96). |

**Setelah go-live, bersama SPK:**

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-PU-022a | FR-PU-022, P0 | Given PR SPK tanpa DED, when diajukan, then ditolak (OPS-VAL-039). |
| AC-PU-022b | FR-PU-022, P0 | Given PR SPK lengkap, when diajukan, then menunggu persetujuan PM; SPH opsional bila cabang merekomendasikan vendor. |
| AC-PU-023a | FR-PU-023, P0 | Given verifikasi berisi NIB, NPWP, akta, KTP direktur, foto kunjungan, tanggal, dan petugas, when hasil Lolos disimpan, then vendor dapat dipilih di SPK. |
| AC-PU-023b | FR-PU-023, P0 | Given vendor belum Lolos, when SPK dibuat, then ditolak (OPS-VAL-043). |
| AC-PU-024a | FR-PU-024, P0 | Given SPK Rp 49.999.999, when Kepala Procurement dan Manager Finance menyetujui, then status Menunggu Tanda Tangan; given SPK Rp 50.000.000, then menunggu persetujuan Dirut Grup (≥ CFG-PU07). [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| AC-PU-024b | FR-PU-024, P0 | Given pengguna tanpa `spk.clause_override`, when mengubah pasal fleksibel, then ditolak; pembuat SPK tidak dapat menyetujui SPK yang sama (OPS-SOD-10). |
| AC-PU-025a | FR-PU-025, P0 | Given SPK disetujui tanpa scan, when diaktifkan, then ditolak (OPS-VAL-036). |
| AC-PU-025b | FR-PU-025, P0 | Given scan diunggah, when diaktifkan, then status Aktif dan dokumen fisik tetap dicatat sebagai arsip. |
| AC-PU-026a | FR-PU-026, P0 | Given SPK Rp 100.000.000, progres kumulatif 30%, dan termin terbayar Rp 20.000.000, when tagihan Rp 15.000.000 diajukan, then ditolak (OPS-VAL-044; maksimal Rp 10.000.000). |
| AC-PU-026b | FR-PU-026, P0 | Given Opname Progres ditandatangani staf procurement pembuat tagihan, then ditolak (OPS-SOD-10); penanda tangan QC dan PM. |
| AC-PU-027a | FR-PU-027, P0 | Given SPK Rp 45.000.000 ditambah Rp 10.000.000, then addendum memerlukan persetujuan Dirut Grup (nilai baru Rp 55.000.000 ≥ CFG-PU07). [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| AC-PU-027b | FR-PU-027, P0 | Given addendum aktif, when termin diajukan, then batas OPS-VAL-044 memakai nilai setelah addendum. |
| AC-PU-028a | FR-PU-028, P0 | Given progres 100% dan scan BAST diunggah, then SPK Completed. |
| AC-PU-028b | FR-PU-028, P0 | Given SPK Completed, when tagihan melebihi nilai SPK diajukan, then ditolak. |
| AC-PU-029a | FR-PU-029, P1 | Given 3 SPK di project X, when laporan dibuka, then sisa nilai per SPK tampil. |
| AC-PU-029b | FR-PU-029, P1 | Given filter vendor, then laporan hanya menampilkan SPK vendor tersebut. |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-OPS-016 | Pembelian barang/material (STOCK/FIXED_ASSET) > CFG-PU02 wajib PO; PO > CFG-PU02 wajib MR bila CFG-PU01 = Ya; belanja langsung barang/material di atas CFG-PU02 hanya untuk yang sudah dibayar dengan kas kecil atau uang pribadi, dengan alasan wajib (31 Des 2026, DOC-25 K85). Pengeluaran non-PO jenis biaya (reimburse, petty cash, recurring/kontrak) tidak dibatasi nominal (16 Des 2026, DOC-25 §5 B6). |
| BR-OPS-031 | **Diputuskan 16 Des 2026 (DOC-25 TA-08, OQ-PRC-01 ditutup):** Voucher Pengeluaran adalah pengecualian BR-OPS-001. Satu voucher boleh memuat alokasi ke beberapa PT/sumber dana; jurnal tetap dibuat per PT. Saat diotorisasi, layanan domain memecah voucher per PT dari baris alokasi: PT pembayar (PT yang tertera di invoice/kontrak) mencatat seluruh utang/pembayaran ke vendor; porsi PT lain dipindahkan dengan pasangan jurnal antar-PT otomatis (FR-056, D-ORG-18): di PT pembayar D 1130 Piutang antar-PT (PT lawan) / K akun porsi, di PT lain D akun porsi / K 2140 Utang antar-PT (PT pembayar). Pelunasan antar-PT lewat Payment Entry antar-PT. Alokasi ke PT lain hanya untuk beban/jasa/non-stok; barang STOCK yang dipakai PT lain dipindah lewat transfer antar-PT (FR-ST-007), bukan jurnal (OPS-VAL-047, **Usulan**). **Yang ditulis hanya bagian yang dipindah** (31 Des 2026, DOC-25 K94). Batasnya nilai biaya di baris tagihan, bukan nilai voucher, karena voucher sudah dikurangi potongan uang muka dan retensi. Sisanya otomatis ditanggung PT pembayar. |
| BR-OPS-032 | Tanda tangan atau nama penyetuju pada Form PO, Voucher Pengeluaran, dan SPK hanya dicetak bila langkah persetujuan yang sesuai sudah tercatat di modul workflow (15 Des 2026). |
| BR-OPS-033 | Ambang persetujuan memakai aturan **"di bawah ambang = tingkat bawah"**: nilai yang tepat sama dengan ambang naik ke tingkat berikutnya (CFG-PU07, CFG-PU10; 15 Des 2026). |
| BR-OPS-034 | Biaya bahan per unit dihitung dari **pemakaian yang sudah dibagi**, bukan dari penerimaan atau rencana. Alokasi unit pada Voucher Pengeluaran hanya untuk upah dan jasa, supaya bahan tidak terhitung dua kali. Semua bahan bangunan berjenis STOCK. Selisih opname tetap ke 5230 dan tidak dibagi ke unit (28 Des 2026, DOC-25 K44). |
| BR-OPS-036 | Sisa RAB per PT per project per kategori = RAB versi aktif − pemakaian manual − PO yang disetujui − pengeluaran tanpa PO (28 Des 2026, DOC-25 K47). PO yang batal atau ditutup dihitung sebesar yang sudah diterima. Tagihan dengan nomor SPK yang sudah ada di pemakaian manual tidak dihitung lagi. Pemakaian barang dari gudang tidak mengurangi sisa. Purchase Request dicek, tetapi tidak mengurangi sisa. Dokumen di sub-project (tahap, cluster) dihitung ke project induknya. Semua angka sebelum PPN (29 Des 2026, DOC-25 K72). Biaya yang dipindah lewat Voucher Pengeluaran mengurangi sisa project tujuan dan dikembalikan ke project asal, sejak voucher diotorisasi (31 Des 2026, DOC-25 K94). Bila sisa project tujuan terlampaui, alasannya dicatat dari voucher. |
| BR-OPS-042 | Selama SPK belum dibuat di sistem, tagihan kontraktor memakai jenis biaya kontraktor dengan nomor SPK (FR-PU-031). Σ tagihan dengan PT dan nomor SPK yang sama dibandingkan dengan nilai SPK di pemakaian manual RAB. Yang dijumlahkan nilai sebelum PPN sebesar yang diminta dibayar, termasuk DP dan retensi; tagihan batal dan tagihan bertanda saldo awal tidak dihitung. Addendum memperbarui nilai SPK. SPK yang sudah berjalan saat go-live dicatat sebagai belanja sebelum go-live (yang sudah ditagih) dan nilai SPK (sisanya) (29 Des 2026, DOC-25 K66, **Usulan** rinciannya). Nilai SPK dan perubahannya dicatat di SCR-74 dengan lampiran dan alasan (DOC-25 K72). Pencatat atau pengubah terakhir nilai SPK sebaiknya bukan pembuat tagihannya; bila sama, sistem memperingatkan (OPS-VAL-088). Kepala Procurement mencocokkan nomor, nilai, progres, dan rekening tujuan dengan SPK di kertas (DOC-25 K90). SPK dengan harga bersih dicatat dengan nilai **sebelum potongan PPh**, sama dengan dasar tagihannya, supaya OPS-VAL-070 tidak muncul keliru (DOC-25 K92). |
| BR-OPS-051 | **Perubahan jenis biaya disetujui orang kedua** (31 Des 2026, DOC-25 K96): jenis baru, pengaktifan kembali, serta perubahan akun, bukti, dan syaratnya. Finance Administrator mengajukan dengan alasan, dan Finance Controller menyetujui. Sampai disetujui, isi lama tetap dipakai. Nama, urutan tampil, dan penonaktifan langsung berlaku. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-09 | Pembuat, yang mengetahui, verifikator, dan semua pengotorisasi Voucher Pengeluaran adalah orang berbeda. |
| OPS-SOD-10 | Pembuat SPK tidak dapat menyetujui SPK yang sama; penandatangan Opname Progres (QC/PM) bukan staf procurement pembuat tagihan |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). |
| SOD-02 | Pada approval bertingkat, satu user tidak dapat menyetujui lebih dari satu step pada voucher yang sama. |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Dirut Grup setelah Kepala Procurement dan Manager Finance; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033). Diubah di SCR-59 (DOC-25 K73) [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) |
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | **Rp 50.000.000**, sama untuk semua PT di awal (DOC-25 K67; diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi); nilai tepat ikut naik. Voucher Pengeluaran selalu diotorisasi Finance setelah diverifikasi Accounting (K6), dibandingkan dari nilai tagihan penuh termasuk PPN. Ditinjau setelah satu bulan pemakaian |
| CFG-H02 | Jumlah step per rentang | 1 step di bawah batas; 2 step mulai batas CFG-H01 (DOC-25 K67) |
| CFG-H03 | Role approver per step | Step 1 `APPROVER` (Finance); step 2 `CONTROLLER` (Finance Controller), orang yang berbeda (DOC-25 K67) |
| CFG-B15 | Jam batas pengajuan pembayaran (v0.20) | 10.00 sebagai pengingat; pengajuan setelahnya tidak ditolak (DOC-25 K16, OQ-FIN-11) |

Seri nomor voucher `DV/{FY}/{#####}`, diambil saat simpan (**Usulan**, CFG-G04).

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-43, FD-44, dan FD-37 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Rancangan lengkap voucher dan jenis biaya | [Usulan Voucher Pengeluaran](../../acuan/spesifikasi/Usulan-Desain-Voucher-Pengeluaran.md) |
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Alur SPK, voucher, dan non-PO | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §5.3A, §5.4; [DOC-26](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §3–§5; [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) WFT-05, WFT-08 |
| Pola posting lintas PT | [DOC-12](../../arsitektur/Panduan-Engineering_DOC-12.md) §6.7; pemblokir di §11 |
| Keputusan | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 (B2, B6, K1–K4), K48, K66, K67, K84, K90, K92–K96, K98 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
