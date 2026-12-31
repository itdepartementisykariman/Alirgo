# Apa yang Berubah di Rancangan Desember 2026

_Diperbarui 31 Desember 2026 · berpatokan pada DOC-14 versi 2.150 dan DOC-25 versi 0.86_

## Intinya

- Sepanjang 1–31 Desember 2026 rancangan ERP berubah bertahap. Halaman ini merangkum perubahan yang terasa bagi manajemen, Finance, Accounting, Procurement, Gudang, dan Sales. Urutannya dari yang terbaru.
- Struktur tetap **Organisasi → BU → Project (→ sub-project)**. PT adalah badan hukum yang boleh dipakai beberapa project, juga lintas BU. **Cabang = sub-project** (K27).
- Pembayaran: **Finance** membuat pembayaran, **Accounting** memverifikasi semua pengeluaran sebelum dibayar, dan rekonsiliasi bank dipegang **Finance HO** (K25).
- Procurement: PO material **dua tingkat** (SPV, lalu Kepala Procurement mulai Rp5 juta). Ambang Rp50 juta kini untuk **SPK**, bukan PO (DOC-26).
- Sampai go-live **29 Maret 2027**, sistem dibangun hanya untuk Finance & Accounting, Procurement, Sales, dan Inventory Isykariman (K29), ditambah penjualan unit properti (K30). Penjualan barang (toko) ditunda sampai setelah go-live (K35). Semua kode akun masih **Usulan** sampai workshop COA.
- Keputusan 20–31 Desember hampir semuanya sudah masuk DOC. Yang belum bertanda **Sudah masuk DOC** ada di blok Catatan di bagian pertama.

## Garis waktu singkat

```mermaid
flowchart LR
    A["1–9 Des<br/>Struktur, COA tunggal,<br/>modul operasional"] --> B["10–14 Des<br/>Persetujuan PO,<br/>pembayaran, Gym"]
    B --> C["15–16 Des<br/>Meeting Procurement,<br/>non-PO, K1–K4"]
    C --> D["17 Des<br/>Keputusan K5–K24"]
    D --> E["18–19 Des<br/>K25–K29"]
    E --> F["20–31 Des<br/>K30–K98"]
```

## 20–30 Desember: keputusan terbaru

> **Catatan:** butir di bawah sudah disampaikan pengguna, tetapi **DOC belum diperbarui**, kecuali yang bertanda **Sudah masuk DOC** (DOC-14 versi 2.104). Sampai DOC diperbarui, aturan di DOC tetap yang berlaku.
>
> | Tanggal | Yang berubah | Artinya bagi pengguna | Kode yang terdampak |
> |---|---|---|---|
> | 20–21 Des | Teknologi pembangunan sistem diganti. **Sudah masuk DOC** 28 Des (K51) | Tidak mengubah cara kerja pengguna, layar, atau aturan | DOC-17 |
> | 23 Des | Penjualan unit bersifat syariah, **tanpa KPR**. **Sudah masuk DOC** 25 Des | Tidak ada pembiayaan bank. Baris "KPR ditolak bank" dihapus dari aturan pembatalan | K19 |
> | 23 Des | Masa booking habis: sistem mengingatkan dulu, lalu **unit lepas otomatis**. **Sudah masuk DOC** (DOC-09 FD-45) | Admin tidak perlu melepas unit secara manual | — |
> | 23 Des | Setiap project properti wajib disetujui **DBO** (disebut juga DBO Utama) | Sudah dicatat: DBO Utama = DBO, dan DBO Muda boleh ada di bawahnya (26 Des 2026) | D-ORG-19, K32 |
> | 24 Des | Bentuk PPJB disetujui: satu PPJB untuk satu unit, satu pembeli utama ditambah pembeli lain, perubahan setelah PPJB hanya lewat addendum, jatuh tempo memakai tanggal, satu alur untuk semua produk, rentback cukup ditandai. T-01 dan T-02 masih dicek singkat ke Properti | Batal, pindah, lunas, dan serah terima diurus per unit; riwayat kontrak tetap utuh | Property Modul 06 T-01–T-06 |
> | 24 Des | Saldo awal utang dan piutang dirancang **per faktur**, hanya sisa yang belum lunas. Disetujui pengguna; konfirmasi Finance Controller ditunggu sampai 5 Jan 2027. **Sudah masuk DOC** 28 Des (K49) | Faktur lama bisa dibayar satu per satu dan umurnya benar sejak hari pertama | Permintaan-Keputusan-Saldo-Awal-Utang-Piutang; Property Modul 06 U-01 |
> | 25 Des | Penjualan unit properti ikut go-live 29 Maret 2027. **Sudah masuk DOC** (K30); konfirmasi manajemen belum tercatat | Uang pembeli unit dicatat lewat layar pembayaran, bukan voucher jurnal manual | K30, mengubah K1 butir (c), K24, K29 |
> | 26 Des | Penjualan barang (toko) ditunda sampai setelah go-live. **Sudah masuk DOC** (K35); konfirmasi manajemen belum tercatat | Penawaran, pesanan, surat jalan, dan retur jual belum ada di sistem pada 29 Maret. Unit yang menjual barang memakai cara sekarang dulu (**Usulan**) | K35, mengubah K29 |
> | 26 Des | Unit baru boleh dijual setelah DBO menyetujui proyeknya **satu kali**. Harga terendah diisi **Finance proyek**, bukan Finance pusat. **Sudah masuk DOC** (K36) | Sales sudah memegang harga saat calon pembeli datang, tanpa menunggu Finance pusat. Proyek yang sudah berjualan perlu disetujui DBO di sistem sebelum 1 April | K36, K65 |
> | 27 Des | **Harga cicilan boleh lebih tinggi dari harga tunai.** Kenaikannya masuk ke harga sejak awal, tetap sejak akad, dan tanpa bunga. **Sudah masuk DOC** (K38); akadnya menunggu Dewan Pengawas Syariah | Pembeli melihat harga pastinya sebelum memilih. Telat membayar tidak menambah harga | K38 |
> | 27 Des | Finance proyek dapat menerima bukti bayar sebelum rekening koran diimpor, dengan tanda "belum cocok bank". **Sudah masuk DOC** (K37) | Pembeli tidak menunggu rekening koran bulanan. Finance HO tetap mencocokkan semua uang masuk dengan bank | K37 |
> | 27 Des | Setelah proyek disetujui, **harga unit hanya berubah bila DBO menyetujui**. Admin mengajukan harga jual, Finance proyek mengajukan harga terendah. **Sudah masuk DOC** (K39) | Pembeli yang sudah keep, booking, atau PPJB tetap memakai harganya. Sales tetap menjual dengan harga lama selama menunggu | K39 |
> | 28 Des | Bahan bangunan yang **dipakai** dibagi ke unit yang dibangun, misalnya semen 60 sak ke A1 dan 40 sak ke A2. **Sudah masuk DOC** (K44) | Staf gudang mencatat pemakaian, Admin Logistik membaginya ke unit. Boleh menyusul, tetapi sistem mengingatkan sebelum tutup buku | K44 |
> | 28 Des | Biaya membangun unit dicatat sebagai **persediaan**, bukan langsung beban (**Usulan**, menunggu Accounting) (K45) | Proyek tidak tampak rugi selama membangun. Biayanya baru mengurangi laba saat unit diserahkan ke pembeli | K45 |
> | 28 Des | Unit yang **sedang dibangun** saat go-live dimuat bersama biaya yang sudah masuk. **Sudah masuk DOC** (K46) | Tim Teknik menyiapkan progres tiap unit, Accounting menyiapkan biayanya, Procurement menyiapkan daftar kontrak kontraktor | K46 |
> | 28 Des | RAB proyek disimpan di sistem per **kategori pekerjaan**, misalnya struktur beton atau jalan dan saluran. **Sudah masuk DOC** (K47) | Pemohon barang memilih kategori saat meminta barang. Finance memuat angka RAB dari Tim Proyek dan mencatat nilai kontrak kontraktor | K47 |
> | 28 Des | Pajak yang dipotong dari kontraktor dicatat **langsung di pembayarannya**, bukan lewat jurnal terpisah. **Sudah masuk DOC** (K48) | Finance memeriksa tarif yang terisi dari sertifikat kontraktor. Procurement mengumpulkan sertifikatnya. Bukti potong dan pelaporan tetap dikerjakan di luar sistem | K48 |
> | 28 Des | Utang dan piutang lama dimasukkan **per faktur yang belum lunas**, bukan satu angka total. **Sudah masuk DOC** (K49) | Finance dan Accounting tiap PT menyiapkan daftar faktur yang belum lunas. PT yang tidak punya rincian boleh memakai satu baris per vendor atau pelanggan | K49 |
> | 28 Des | Alur persetujuan penjualan unit, RAB, dan saldo awal ditetapkan. Perubahan setelah PPJB disetujui **DBO**. **Sudah masuk DOC** (K50) | DBO menerima semua pengajuannya di satu kotak persetujuan. Bila DBO berhalangan, haknya diberikan sementara ke pengganti dengan tanggal berakhir | K50 |
> | 28 Des | Teknologi pembuat aplikasi diganti, dan **login dibuat di aplikasi sendiri**. **Sudah masuk DOC** (K51) | Cara kerja dan layar tidak berubah. Login dua langkah untuk Finance dan admin masih menunggu keputusan | K51 |
> | 28 Des | Syarat siap go-live ditetapkan dalam tiga tingkat: wajib untuk semua, wajib per modul atau PT, dan boleh menyusul. **Sudah masuk DOC** (K52) | Modul atau PT yang belum siap bisa menyusul tanpa menahan yang lain. Keputusan akhir **25 Maret 2027** | K52 |
> | 28 Des | Enam layar penjualan unit ditetapkan: stok unit, persetujuan proyek, penjualan, bukti bayar, pembatalan, dan laporan. **Sudah masuk DOC** (K53) | Sales hanya melihat pembelinya sendiri. Admin mengunggah bukti bayar, Finance proyek yang menerimanya | K53 |
> | 28 Des | Aturan pembayaran unit yang tidak biasa ditetapkan, beserta kasus ujinya. **Sudah masuk DOC** (K54) | Kelebihan bayar mengurangi angsuran berikutnya. Satu transfer boleh untuk dua unit. Bukti yang tercatat di pembeli yang salah dapat dibetulkan Finance proyek | K54 |
> | 29 Des | **HPP anggaran** diisi Finance proyek per tipe unit: tanah, bangunan, izin, dan sarana. **Sudah masuk DOC** (K56) | Diisi sekali bersama harga terendah. Bila belum diisi, unitnya belum bisa dijual (diubah 31 Desember, K83) | K56 |
> | 29 Des | Saldo awal yang sama **tidak bisa dimuat dua kali**. **Sudah masuk DOC** (K57); menunggu konfirmasi Finance Controller | Data yang tertinggal boleh menyusul dengan alasan. Bila salah, seluruh impornya dibatalkan dengan persetujuan Controller, lalu dimuat ulang | K57 |
> | 29 Des | Rekening koran yang tanggalnya **tumpang tindih** boleh dimuat apa adanya. Baris yang sudah ada dilewati otomatis. **Sudah masuk DOC** (K58) | Finance HO tidak perlu memotong file dari bank. Bila ada baris yang mirip, sistem bertanya dulu. Bila ada tanggal yang terlewat, sistem mengingatkan | K58 |
> | 29 Des | Satu transfer untuk beberapa unit atau faktur dapat **dicocokkan sekaligus** dengan semua catatannya. **Sudah masuk DOC** (K59); menunggu konfirmasi Finance HO | Finance HO memilih barisnya sendiri. Totalnya harus sama. Bila bank memotong biaya, biayanya dicatat dulu | K59 |
> | 29 Des | File data master yang sama **tidak bisa disimpan dua kali**. **Sudah masuk DOC** (K60) | File boleh diuji berkali-kali sebelum disimpan. Perbaikan data dilakukan di layarnya | K60 |
> | 29 Des | **Laporan operasional bisa diunduh ke Excel** sejak go-live, termasuk umur piutang dan utang. **Sudah masuk DOC** (K61) | Finance, Procurement, Gudang, dan penjualan unit tidak perlu menyalin angka dari layar | K61 |
> | 29 Des | Faktur lama yang **dicicil** dimasukkan satu baris per angsuran. **Sudah masuk DOC** (K63); menunggu konfirmasi Accounting | Umur tagihannya benar per jatuh tempo. Faktur yang tidak dicicil tetap satu baris. Pembayaran mengurangi angsuran tertua dulu | K63 |
> | 29 Des | Pelanggan yang **lebih bayar** tidak dicatat sebagai piutang minus. **Sudah masuk DOC** (K64); menunggu konfirmasi Accounting | Kelebihannya dipotong atau dikembalikan di buku lama dulu. Sisanya dicatat sebagai utang ke pelanggan. Pembeli unit properti tidak terdampak | K64 |
> | 29 Des | Sistem dibuka 29 Maret, tetapi **transaksi pertama dicatat 1 April 2027**. Saldo awal per 31 Maret. **Sudah masuk DOC** (K65); menunggu konfirmasi Finance Controller dan PM | Sampai 31 Maret semua transaksi masih dicatat dengan cara lama. Tanggal 29–31 Maret dipakai untuk memuat data dan pelatihan. Buku Maret ditutup paling lambat 7 April | K65 |
> | 29 Des | **SPK kontraktor belum dibuat di sistem** saat go-live, dan menjadi paket pertama setelahnya. **Sudah masuk DOC** (K66); menunggu keputusan PM, Finance, dan Procurement | SPK, addendum, dan BAST tetap di kertas. Pembayaran kontraktor tetap lewat sistem: Finance mencatat nilai SPK satu kali, dan sistem memperingatkan bila total tagihannya melebihi nilai itu | K66 |
> | 29 Des | Tagihan **mulai Rp50 juta** juga disetujui **Finance Controller**, setelah Finance. **Sudah masuk DOC** (K67); menunggu konfirmasi Finance | Tagihan di bawah itu tetap cukup disetujui Finance. Berlaku juga untuk pengembalian uang pelanggan. Ajukan tagihan besar lebih pagi supaya tidak terlewat jadwal bayar | K67 |
> | 29 Des | Data tiap PT kini memuat **status PKP dan tanggal mulainya**. Sistem tidak menahan atau memindahkan penjualan karena batas omzet Rp4,8 miliar. **Sudah masuk DOC** (K68); aturan pajaknya menunggu konsultan | PPN hanya dicatat untuk PT yang sudah PKP. Accounting memantau omzet tiap PT setiap bulan, dan peringatan otomatis menyusul setelah go-live | K68 |
> | 29 Des | Selisih harga cicilan dan harga tunai **ikut pendapatan unit**. Selisih itu dipisah hanya bila sisa cicilan saat serah terima lebih dari satu tahun. **Sudah masuk DOC** (K69); menunggu Accounting dan DPS | Harga dan cara membayar pembeli tidak berubah. Accounting mencatat selisihnya sebagai "margin cicilan", bukan bunga | K69 |
> | 29 Des | **Setelah go-live**, semua pengajuan harga terlihat di satu daftar. Diskon yang diajukan DBO sendiri di bawah harga terendah diputuskan Direktur Utama. **Usulan** (K70), dikonfirmasi April 2027 | Saat go-live tidak ada yang berubah: diskon tetap diputuskan DBO | K70 |
> | 29 Des | **PPN dicatat saat uang pembeli unit diterima**, menurut perlakuan tiap penjualan: dipungut, ditanggung pemerintah, atau dibebaskan. **Sudah masuk DOC** (K71); perhitungannya dimatikan sampai konsultan pajak menjawab | Finance proyek memilih perlakuan PPN sebelum PPJB. Bila dipungut, pembeli membayar harga ditambah PPN. Accounting mendapat laporan PPN per PT dan bulan, sedangkan faktur pajak tetap dibuat di Coretax | K71 |
> | 29 Des | Anggaran proyek (**RAB**) memakai **satu layar**: Anggaran Proyek. **Sudah masuk DOC** (K72); jadwal pembuatannya menunggu PM | Tim Proyek menjumlahkan RAB ke delapan kategori. Finance mengetik angkanya, DBO menyetujui, dan Finance mencatat nilai SPK beserta lampirannya. Sisa RAB dan peringatannya menyusul. Sales tidak melihat RAB | K72 |
> | 29 Des | **Alur persetujuan** semua dokumen diatur di **satu layar**, termasuk batas nilainya. **Sudah masuk DOC** (K73); jadwal pembuatannya menunggu PM | Finance Administrator mengubah, dan Finance Controller menyetujui. Dokumen yang sudah diajukan tetap memakai batas lama. Pemeriksaan Accounting dan persetujuan Finance tidak dapat dihapus | K73 |
> | 30 Des | Semua **pengaturan operasional** disimpan di satu tempat. **Sudah masuk DOC** (K74); menunggu konfirmasi Finance Controller dan PM | Nilai cukup diisi sekali untuk grup, lalu hanya PT yang berbeda. Perubahan yang melonggarkan pemeriksaan, misalnya batas wajib PO Rp500 ribu, baru berlaku setelah disetujui Finance Controller | K74 |
> | 30 Des | **Tarif PPN** punya tanggal berlaku, dan PPN pembelian mengikuti status PKP. **Sudah masuk DOC** (K75); menunggu konsultan pajak dan Accounting | Faktur lama tetap memakai tarif lama. Di PT yang belum PKP, PPN bahan menjadi biaya: bahan Rp120 juta dengan PPN Rp13,2 juta dicatat Rp133,2 juta | K75 |
> | 30 Des | **Hak mengubah pengaturan** dibagi menurut pengelolanya. **Sudah masuk DOC** (K76); menunggu konfirmasi Properti dan Finance Controller | DBO dapat mengubah masa keep proyeknya sendiri, misalnya dari 3 menjadi 5 hari. Pengaturan pajak dan pembelian tetap diubah Finance, dan Sales tidak melihat menu pengaturannya | K76 |
> | 30 Des | **DBO punya hak akses sendiri**, terpisah dari Finance Manager. **Sudah masuk DOC** (K77); selisih stok besar menunggu konfirmasi Finance Controller | DBO hanya menyetujui untuk unit bisnis atau proyeknya, dan tidak dapat mengotorisasi pembayaran. Saat DBO cuti, penggantinya tidak mungkin tanpa sengaja mendapat hak Finance | K77 |
> | 30 Des | **Tutup tahun** menjadi langkah terpisah dari tutup Desember. Sistem menyusun jurnalnya dan Controller memposting. **Sudah masuk DOC** (K78); fiturnya menyusul setelah go-live, sebelum Desember 2027 | Pembukuan tahun baru tidak menunggu audit. Laba tahun lalu tetap terlihat di Neraca, dan Laba Rugi tahun lama tetap dapat dibaca | K78 |
> | 30 Des | **Laporan arus kas** dirinci: uang yang benar-benar masuk dan keluar, dikelompokkan menjadi Operasi, Investasi, dan Pendanaan. **Sudah masuk DOC** (K79) dan ikut go-live; pengelompokannya menunggu Accounting | Uang tiap PT dan proyek dapat ditelusuri sampai ke transaksinya, dan saldo akhirnya selalu dicocokkan dengan Neraca | K79 |
> | 30 Des | **Dua puluh tiga usulan jawaban dipakai sementara**, dan semua angkanya dapat diubah lewat layar. **Sudah masuk DOC** (K80), menunggu pembenaran tiap pihak | Contohnya masa keep 3 hari, booking 14 hari, dan persetujuan kedua mulai Rp50 juta. Mengganti angka tidak mengubah transaksi yang sudah berjalan | K80 |
> | 30 Des | **Pekerjaan kontraktor yang sudah selesai tetapi belum ditagih** saat go-live dimuat di akun tersendiri. **Sudah masuk DOC** (K81), menunggu pembenaran Accounting | Procurement dan Tim Teknik menyiapkan nilai yang sudah ditagih tiap kontrak. Kontraktor sebaiknya menagih sebelum 31 Maret | K81 |
> | 31 Des | Harga unit **di bawah HPP anggaran ditolak sistem**. Tidak ada yang dapat menyetujuinya, termasuk Direktur Utama. **Sudah masuk DOC** (K82), menggantikan aturan 28 Desember (K55) | Diskon di atas HPP tetap diputuskan DBO. Contoh: HPP Rp200 juta, harga Rp195 juta ditolak. | K82 |
> | 31 Des | Unit yang **HPP-nya belum diisi belum bisa dijual** sampai Finance proyek mengisinya dan DBO menyetujui. **Sudah masuk DOC** (K83) | Tipe lain di proyek yang sama tetap bisa dijual. Proyek yang sudah berjualan perlu mengisi HPP tiap tipe sebelum go-live | K83 |
> | 31 Des | **Login dua langkah** untuk role keuangan, admin, Finance proyek, direksi penyetuju, dan Kepala Procurement. **Sudah masuk DOC** (K84), menunggu PM, Finance, dan Tech Lead | Setelah sandi, pengguna mengisi kode dari aplikasi di HP. Bila HP hilang, satu admin mengajukan reset dan orang lain menyetujuinya | K84 |
> | 31 Des | **Potongan uang muka dan retensi** ditulis di tagihan kontraktor, dan nomor faktur yang mirip ditolak. **Sudah masuk DOC** (K84), menunggu Accounting dan Tech Lead | Pekerjaan Rp40 juta dengan potongan Rp6 juta: biaya unit tetap Rp40 juta, dan yang dibayar Rp34 juta | K84 |
> | 31 Des | **Barang di atas Rp500.000 yang sudah telanjur dibeli** staf tidak lagi ditolak. Staf mengisi alasan, lalu Kepala Procurement memutuskan. **Sudah masuk DOC** (K85), menunggu Finance Controller dan Kepala Procurement | Pompa rusak di hari libur dibeli Rp600.000 dengan uang pribadi: tetap tercatat dan uang staf dapat diganti. Tagihan vendor yang belum dibayar tetap wajib lewat PO | K85 |
> | 31 Des | **Ganti nama pembeli unit** ditahan sampai bukti pajak pembeli lama ada, berlaku sejak booking. **Pindah unit** disetujui DBO, hanya di PT dan proyek yang sama. **Sudah masuk DOC** (K86), menunggu konsultan pajak dan Legal | Selama menunggu, cicilan tetap diterima atas nama lama. Orang di luar keluarga dicatat sebagai batal lalu penjualan baru. Saat pindah unit, uang terbawa utuh dan harga mengikuti harga hari itu | K86 |
> | 31 Des | **Pengganti DBO** ditandai di sistem dan harus punya tanggal berakhir. Pengajuannya sendiri tidak disetujui otomatis. **Sudah masuk DOC** (K87), menunggu nama pengganti dari DBO | Saat DBO cuti, pengganti memutuskan pengajuan orang lain hari itu juga. Pengajuan milik pengganti menunggu DBO tetap atau DBO lain | K87 |
> | 31 Des | Pembeli yang **menunggak setelah PPJB** ditagih bertahap. Bila tetap tidak membayar, pembatalannya boleh memakai surat dari perusahaan. **Sudah masuk DOC** (K88), menunggu Legal | Sampai 30 hari ditangani Sales dan admin, lalu Supervisor, lalu DBO. Tidak ada denda dan tidak ada batal otomatis. Unit milik pembeli yang menghilang tidak lagi terkunci | K88 |
> | 31 Des | Sistem memberi tahu bila harga unit **sudah rugi**, yaitu di bawah titik impas. DBO tetap boleh menyetujuinya. **Sudah masuk DOC** (K89) | Harga di atas HPP belum tentu untung, karena fee, pajak, dan operasional belum dihitung. Contoh: HPP Rp200 juta, titik impas Rp221 juta, jadi harga Rp215 juta rugi Rp5,75 juta. Finance proyek mengisi angkanya per tipe unit | K89 |
> | 31 Des | Keep dan booking boleh **diperpanjang satu kali**, dan sembilan perubahan kecil lain. **Sudah masuk DOC** (K90) | Supervisor Lokasi menekan tombolnya dan menulis alasan, misalnya booking yang habis 19 April menjadi 3 Mei dengan harga yang sama. PPN rumah 2027 dianggap dipungut sampai peraturannya terbit, jadi Sales tidak menjanjikan bebas PPN. Sistem juga memperingatkan bila pencatat nilai SPK sama dengan pembuat tagihannya. Keluhan pembeli dicatat di satu lembar per proyek sampai modulnya dibuat | K90 |
> | 31 Des | Pegangan sementara untuk pertanyaan **Legal, pajak, dan PM**. **Sudah masuk DOC** (K91) | Kavling tanpa rumah dan makam dimatikan sampai Legal menjawab. Sistem memperingatkan bila uang masuk melebihi 80% harga sebelum syarat PPJB lengkap; untuk harga Rp285 juta batasnya Rp228 juta. Potongan pajak kontraktor dibulatkan ke rupiah terdekat. Pertanyaannya dikirim ke pihak masing-masing, dan jawabannya masih ditunggu | K91 |
> | 31 Des | **Data yang harus diisi orang lapangan**. **Sudah masuk DOC** (K92) | Formulir daftar unit, pembeli yang sudah berjalan, dan kontrak kontraktor kini ada, diisi paling lambat 26 Februari 2027. Bila kontraktor harus menerima bersih Rp100 juta dengan pajak 4%, tagihannya dicatat Rp104.166.667. Finance membenarkan status PKP tiap PT sebelum go-live. Formulirnya belum dikirim | K92 |
> | 31 Des | **Pengaturan yang melonggarkan pemeriksaan** disetujui dua orang. **Sudah masuk DOC** (K93) | Dulu satu orang bisa mengizinkan pembuat jurnal bank memposting jurnalnya sendiri. Sekarang perubahan seperti itu baru berlaku setelah disetujui Finance Controller. Berlaku untuk sepuluh pengaturan. Sepuluh pertanyaan yang belum pernah dikirim juga masuk daftar, misalnya jenis biaya tanpa PO dan rekening yang dipakai lebih dari satu PT. Pertanyaannya belum dikirim | K93 |
> | 31 Des | **Voucher Pengeluaran dan jenis biaya** punya tempat simpan di rancangan database. **Sudah masuk DOC** (K94) | Voucher Pengeluaran adalah izin sebelum uang keluar. Bila sebagian biayanya ditanggung PT lain, cukup tulis bagian yang dipindah, dan sisanya otomatis milik PT yang membayar. Contoh (karangan): pekerjaan Rp100 juta, PT B menanggung Rp40 juta, jadi PT pembayar Rp60 juta. Bukti setor pajak boleh menyusul setelah dibayar. Layarnya dirancang di K96 | K94 |
> | 31 Des | Sistem menampilkan **perkiraan denda** bila uang pembeli yang batal sebelum PPJB terlambat dikembalikan. **Sudah masuk DOC** (K95), menunggu Legal, DPS, dan Accounting | Batasnya 30 hari sejak surat batal, dan dendanya 1 per mil per hari menurut aturan pemerintah. Contoh (karangan): yang dikembalikan Rp30 juta, telat 10 hari, perkiraan dendanya Rp300.000. Sistem tidak mencatatnya sendiri; Finance yang memutuskan | K95 |
> | 31 Des | Rancangan **layar Voucher Pengeluaran dan Jenis Biaya** selesai. **Sudah masuk DOC** (K96), jurnalnya menunggu Accounting | Bukti yang menyusul punya tab sendiri, jadi mudah dipantau. Beberapa voucher dapat dibayar sekaligus bila PT, project, penerima, dan rekeningnya sama. Contoh (karangan): satu toko menagih untuk Griya 1 dan Griya 2, jadi transfernya dua kali. Akun dan syarat jenis biaya hanya berubah setelah disetujui Finance Controller | K96 |
> | 31 Des | Cara memuat **daftar unit dan pembeli yang sudah berjalan** selesai dirancang. **Sudah masuk DOC** (K97) | Uang yang sudah dibayar pembeli sebelum sistem dipakai tetap terbaca, jadi tidak muncul sebagai tunggakan. Unit yang sudah terjual ditahan dulu supaya tidak terjual dua kali. Admin proyek perlu mengecek sejak sekarang: PPJB yang sudah ditandatangani harus punya nomor dan tanggal | K97 |
> | 31 Des | **Pekerjaan tidak lagi menunggu jawaban.** Tim proyek memutuskan 69 usulan supaya rancangan dapat dikunci 15 Januari. **Sudah masuk DOC** (K98) | Ini bukan persetujuan Finance atau divisi lain, jadi yang keliru tetap boleh dikoreksi. Soal pajak, hukum, dan syariah tidak diputuskan sendiri; sistem memakai posisi yang aman sampai ahlinya menjawab. Tulisan "menunggu" di baris-baris atas dibaca menurut keputusan ini | K98 |

## 18–19 Desember: Finance HO, cabang, dan lingkup go-live

| Tanggal | Yang berubah | Artinya bagi pengguna | Kode |
|---|---|---|---|
| 19 Des | Lingkup sampai go-live hanya kebutuhan Isykariman: Finance & Accounting, Procurement, Sales, Inventory. Fitur untuk lini bisnis lain (POS, HR/payroll, CRM, manufaktur) menyusul setelah go-live | Kontrol RAB per project, pelanggan dan pemasok, dan integrasi kasir gym tetap jalan sesuai statusnya | K29 |
| 19 Des | Data setiap perusahaan pemakai disimpan di database terpisah | Tidak ada perubahan layar atau aturan. Data Isykariman terpisah fisik dari pelanggan lain | K28 |
| 18 Des | **Cabang = sub-project** di bawah project. Contoh: BU Gym → Project Gym Reguler → Cabang 1, Cabang 2 | Pengisian transaksi cukup memilih project. Dimensi standar tinggal Project dan Cost Center | K27 |
| 18 Des | Staf Finance BU atau project hanya bisa bertransaksi untuk project yang dipegangnya | Contoh: PT A memegang Griya 1 dan Griya 2; Finance Griya 1 hanya membuat voucher untuk Griya 1. Finance HO tetap untuk semua project | K26, CFG-P08 |
| 18 Des | Tidak ada tim Treasury. Rekonsiliasi bank semua PT dipegang **Finance HO** | Staf Finance HO menyiapkan, atasannya menandatangani. Finance BU/project melengkapi bukti mutasi yang belum cocok | K25 |

## 17 Desember: 20 keputusan Finance, Accounting, dan Procurement

| Topik | Yang berubah | Artinya bagi pengguna | Kode |
|---|---|---|---|
| Persetujuan | Semua persetujuan memakai **satu modul workflow** | Semua dokumen menunggu persetujuan di satu Approval Inbox | K5 |
| Voucher dan pembayaran | Voucher Pengeluaran diverifikasi Accounting lalu diotorisasi Finance. Pembayaran dari voucher itu **tidak disetujui ulang** | Satu kali periksa, tidak dobel. Tagihan besar punya persetujuan kedua (K67) | K6 |
| Pengajuan HO | Staf → SPV → **Manager departemen**. Purchase Request project tetap cukup PM | Contoh: pengajuan staf IT disetujui SPV IT lalu Manager IT | K7 |
| Rekening dan parameter grup | Dikelola **departemen Finance** | Pendaftaran rekening dan pemindahan dana antar-project oleh Finance | K8 |
| Pembatalan | **Tolak** sebelum disetujui; **Batal** sesudah disetujui, disetujui penyetuju terakhir | Dokumen tidak dihapus; jurnalnya dibalik | K9 |
| SPK | Disetujui Kepala Procurement dan **Manager Finance**; Dirut Grup ikut bila SPK mulai Rp50 juta | DBO cukup menandatangani dokumen SPK (**Usulan**) | K10, CFG-PU07 |
| Tutup buku | Pemeriksaan stok dan dokumen belum selesai (CL-09–CL-12) **hanya peringatan** | Tutup buku tidak tertahan oleh item ini; hasil pemeriksaan tetap tersimpan | K11 |
| Akhir tahun | Laba rugi dipindah ke laba ditahan **otomatis** | Langkah terpisah dari tutup Desember. Controller memeriksa lalu memposting; menunggu konfirmasi Finance Controller | K12, K78 |
| Laporan arus kas | Arus kas aktual **masuk go-live**, berisi uang yang benar-benar masuk dan keluar; perkiraan kas menyusul | Finance mendapat laporan kas aktual sejak awal, per PT dan proyek | K13, K79 |
| Unit Bisnis | Unit Bisnis = BU di struktur, tanpa daftar terpisah | Tidak ada isian Unit Bisnis tambahan | K14 |
| Pembelian | Satu alur untuk semua PO; perkiraan harga di Purchase Request terisi dari harga terakhir; material alam dari warga bebas syarat 3 penawaran | Perkiraan harga tidak wajib dan boleh diubah | K15 |
| Jam pengajuan bayar | Jam 10.00 hanya **pengingat** | Pengajuan setelah jam 10.00 tetap diterima | K16 |
| Data | Fase development membangun wadahnya; data dikumpulkan sesudahnya | Nilai batas (selisih pelunasan, penerimaan belum teridentifikasi, selisih opname) diisi pengguna | K17 |
| Biaya bersama | Dibagi persentase per project, total 100%, dengan tanggal mulai berlaku | Bulan lalu tidak ikut berubah saat persentase diganti | K18 |
| Penerimaan properti | Booking fee, DP, dan angsuran dicatat per pelanggan. Bila batal, dikembalikan dengan potongan sesuai PP 12/2021 | Menggantikan anggapan lama "booking fee tidak dikembalikan" | K19 |
| Biaya antar-PT | Bagian PT lain dicatat saat voucher diotorisasi | Beban masuk bulan yang benar | K20 |
| RAB | Dikontrol per project dan kategori pekerjaan, dicek sejak Purchase Request, PO, dan SPK | Melebihi RAB **diperingatkan dan wajib diberi alasan**, tidak diblokir | K21, K34 |
| Bayar sebelum barang dikirim | Uang dicatat sebagai **uang muka**; pendapatan diakui saat barang dikirim; faktur selalu setelah surat jalan | Menggantikan aturan 11 Des (faktur boleh sebelum surat jalan) | K22; dipakai setelah go-live (K35) |
| Laporan gabungan | Go-live cukup laporan gabungan manajemen berlabel "belum dieliminasi antar-PT" | Konsolidasi resmi menyusul, wajib bila ada PT induk | K23 |
| Uang muka pelanggan | Fitur khususnya **ditunda** untuk penjualan barang; penjualan unit properti ikut go-live (K30) | Sementara dicatat Accounting lewat voucher jurnal (**Usulan**) | K24, K35 |

Pada hari yang sama, jabatan **CFO dihapus** dari rancangan karena tidak ada di perusahaan. Tugasnya (tanda tangan rekonsiliasi bank) dipegang Treasury / Finance Grup, yang sejak 18 Des = Finance HO (DOC-14 §3.69, K25).

## 15–16 Desember: meeting Procurement dan pengeluaran non-PO

| Tanggal | Yang berubah | Artinya bagi pengguna | Kode |
|---|---|---|---|
| 15 Des | PO material **dua tingkat**: di bawah Rp5 juta cukup SPV; mulai Rp5 juta naik ke Kepala Procurement. Dirut Grup tidak lagi menyetujui PO | Menggantikan PO tiga tingkat 11 Des | DOC-26, CFG-PU10 |
| 15 Des | Alur **SPK** baru untuk pekerjaan kontraktor, dengan tanda tangan basah yang di-scan ke sistem | Pekerjaan jasa kontraktor punya dokumen sendiri, terpisah dari PO | DOC-26, FR-PU-024 |
| 15 Des | **Voucher Pengeluaran** menjadi dokumen internal Finance, berbeda dari faktur pemasok | Layar dan alurnya belum dirancang; masih ditahan | DOC-26, M17 |
| 16 Des | Pengeluaran tanpa PO (penggantian, kas kecil, biaya rutin termasuk setoran pajak dan BPJS) menjadi **satu kategori**, dibedakan jenis biaya | Rp500.000 hanya estimasi, tidak memblokir; barang/material di atas batas tetap wajib PO | DOC-25 B6, B6a, CFG-PU13 |
| 16 Des | Penyetuju pengeluaran non-PO jenis biaya: staf → SPV → DBO | Menggantikan "penyetuju area cabang" | K4 |
| 16 Des | Voucher Pengeluaran non-PO dibuat **Finance**, termasuk Finance cabang | Procurement tetap membuat voucher dari PO/SPK | K3 |
| 16 Des | Satu voucher boleh dibagi ke beberapa PT; jurnal antar-PT dibuat otomatis | Tidak perlu membuat voucher terpisah per PT | DOC-25 B2 |
| 16 Des | Opname: petugas menghitung, kepala gudang memverifikasi, **Manager Accounting** menyetujui | Ada role baru Manager Accounting | DOC-25 A10 |
| 16 Des | Tidak masuk go-live: hitung PPh/BPJS oleh sistem (28 Des: potongan pajak kontraktor dikecualikan, K48), Master Kontrak, modul unit/PPJB (diubah 25 Des: ikut go-live, K30), register aset tetap | Hal ini dicatat manual dulu (jurnal manual, field teks nomor kontrak) | K1 |
| 16 Des | Biaya dibayar di muka (mis. sewa) diamortisasi **otomatis** | Tidak perlu jurnal bulanan manual | K2 |
| 16 Des | Semua kode akun berstatus **Usulan** sampai workshop COA; akun boleh ditambah kapan saja | Daftar akun di mockup hanya contoh | DOC-25 §5.2, FR-008 |

## 10–14 Desember: persetujuan, pembayaran, dan Gym

| Tanggal | Yang berubah | Artinya bagi pengguna | Kode |
|---|---|---|---|
| 10 Des | Rancangan modul workflow untuk semua persetujuan disusun (dipilih 17 Des) | Lihat K5 | DOC-24 |
| 10 Des | Setiap PT punya akun default yang terisi otomatis saat PT dibuat | PT baru langsung bisa bertransaksi | DOC-06, DOC-09 FD-03 |
| 11 Des | Bila DBO sendiri yang mengajukan, langkah persetujuan DBO **otomatis disetujui**; langkah berikutnya tetap berjalan. Sejak 31 Des hanya untuk DBO tetap, bukan penggantinya (K87) | Pengajuan DBO tidak macet. User lain tetap tidak boleh menyetujui pengajuannya sendiri | D-ORG-19, OQ-FIN-34 |
| 11 Des | Persetujuan PO tiga tingkat dengan ambang Rp5 juta dan Rp50 juta | **Diganti** 15 Des (lihat di atas) | CFG-PU07, CFG-PU10 |
| 11 Des | Tanpa DP, barang boleh datang sebelum atau sesudah dibayar | Untuk penjualan, **diganti** K22 (17 Des). Untuk pembelian, sejak 17 Des hanya untuk PO bertermin bayar sebelum kirim (CBD) | DOC-14 §3.32, §3.69 |
| 12 Des | Pembayaran (Payment Entry) dibuat **Finance**, bukan Accountant | Sesuai praktik Finance HO yang membayar | OQ-FIN-08 |
| 12 Des | **Semua pengeluaran** diverifikasi Accounting sebelum dibayar | Termasuk uang muka, penggantian karyawan, dan refund | OQ-FIN-08, SOD-10 |
| 12 Des | Gym adalah **BU tersendiri**, PT legal PT A1 (GYM) | Project lain di bawah BU Gym bisa ditambah kemudian | OQ-FIN-02 |
| 13–14 Des | Pemeriksaan kesesuaian alur beli, jual, opname, dan tutup buku antar-dokumen | Tidak ada keputusan baru | DOC-14 §3.51–§3.54 |

## 1–9 Desember: fondasi rancangan

| Tanggal | Yang berubah | Kode |
|---|---|---|
| 1 Des | PT = badan hukum; BU dan Project = unit manajemen. Rekening bersama antar-project, rekonsiliasi di tingkat Organisasi, tanpa eliminasi antar-PT di fase pertama | D-ORG-01–09 |
| 2 Des | Sistem dibangun sendiri sebagai satu aplikasi; ERPNext/Odoo hanya acuan perilaku. Dashboard Konsol Grup disetujui | D-ORG-10, D-ORG-11 |
| 3 Des | **COA tunggal** untuk seluruh grup. Transaksi antar-PT memakai voucher berpasangan otomatis. Satu PT boleh dipakai beberapa project, juga lintas BU | D-ORG-13, D-ORG-15, A-ORG-05 |
| 5 Des | Tingkat Sub BU **dihapus**. Kelompok ditulis di nama project, mis. "Sub BU 2.1 - Project C1" | D-ORG-16 |
| 7 Des | Rancangan diperluas ke Sales, Purchase, Gudang/Stok, dan Inventory. PT menjadi filter laporan. Jurnal pasangan antar-PT diposting otomatis | D-ORG-17, D-ORG-18 |
| 8 Des | Nama menu dan layar resmi berbahasa Inggris, tampilan bisa bahasa Indonesia. Satu Approval Inbox untuk semua persetujuan | DOC-22, FD-42 |
| 8 Des | Hasil diskusi Finance masuk DOC. **DBO adalah role**, bukan tingkat struktur. PT Gym = PT A1 (GYM) | DOC-23, D-ORG-19 |
| 9 Des | DBO mengajukan sebagai staf dan menyetujui sebagai DBO. Usulan COA terpisah dari diskusi Finance ditutup: tetap COA tunggal | D-ORG-19, FIN-G-13 |

## Aturan lama yang sudah diganti

| Aturan lama | Diganti dengan | Sejak |
|---|---|---|
| Ada tingkat Sub BU | Organisasi → BU → Project; cabang = sub-project | 5 Des (D-ORG-16), 18 Des (K27) |
| Accountant membuat pembayaran | Finance membuat; Accounting memverifikasi | 12 Des (OQ-FIN-08) |
| DBO tidak boleh menyetujui pengajuannya sendiri | Langkah DBO otomatis disetujui | 11 Des (OQ-FIN-34) |
| DBO memakai hak akses yang sama dengan Finance Manager | DBO punya hak akses sendiri, hanya untuk unit bisnis atau proyeknya | 30 Des (K77) |
| PO tiga tingkat, Dirut Grup di atas Rp50 juta | PO dua tingkat; Rp50 juta untuk SPK | 15 Des (DOC-26) |
| Faktur penjualan boleh terbit sebelum surat jalan | Uang dicatat sebagai uang muka; faktur setelah surat jalan | 17 Des (K22) |
| Booking fee tidak dikembalikan | Dikembalikan dengan potongan sesuai PP 12/2021 | 17 Des (K19) |
| Pemeriksaan stok menahan tutup buku | Hanya peringatan | 17 Des (K11) |
| Role CFO Grup | Treasury / Finance Grup, dipegang Finance HO | 17–18 Des (K25) |
| Cabang sebagai dimensi wajib di setiap baris | Cabang = sub-project | 18 Des (K27) |

## Yang masih terbuka

| Butir | Status | Kode |
|---|---|---|
| Konfirmasi manajemen atas penjualan unit properti di go-live | **Diputuskan tim proyek:** ikut go-live, terbuka untuk koreksi | K30, K98 |
| Wewenang DBO Muda | **Diputuskan:** hanya melihat, kecuali ditunjuk sebagai pengganti | D-ORG-19, K32, TA-49, K98 |
| DP dan retensi SPK kontraktor | DP **Ditahan**; retensi **Perlu konfirmasi** | TA-06 |
| Model kas kecil per cabang | **Ditahan** | TA-18, HD-11 |
| Kapan pendapatan penjualan properti diakui | **Diputuskan:** saat serah terima, terbuka untuk koreksi | OQ-FIN-07, K98 |
| Rincian pembatasan transaksi per project | **Usulan**, menunggu persetujuan Finance | K26 |
| Aturan pembatalan PP 12/2021 untuk unit selain rumah (mis. wisata, makam) | **Perlu konfirmasi** Legal | K19 |
| Kode dan nama akun final | Daftar usulan dipakai; masih dapat diganti sebelum 1 April | TA-01, K98 |
| Nama role Dirut Grup di sistem | **Perlu konfirmasi** | R-OPS-05 |

## Sumber

- DOC-14 §3.3–§3.80 (riwayat 1–19 Desember 2026)
- DOC-25 §5.1 K1–K39, K44–K98, A10, B2, B6, B6a, §5.2, §6, §7
- DOC-26 S-06, M-01; DOC-13 D-ORG-16, D-ORG-19; DOC-18 FR-PU-024, CFG-PU07
- Keputusan 20–23 Desember 2026: disampaikan pengguna, belum tercatat di DOC
