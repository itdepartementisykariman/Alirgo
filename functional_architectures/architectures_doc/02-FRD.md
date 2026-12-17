# FRD · Persyaratan fungsional

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**42 fitur** · Seluruh ID katalog dipertahankan. ID F dan X menjadi indeks lokal tanpa mengubah kode FR atau FD pada DOC.

## Kontrak fungsional bersama

Pengguna sudah terautentikasi, tenant ACTIVE dan READY, hak efektif, tanggal, PT dan project valid sebelum aksi bisnis. Jalur publik atau operator menggunakan identitas layanan dan scope terbatas. Jika konteks gagal, hentikan proses sebelum membaca data bisnis. Periksa sumber, versi, status serta sisa pada server walau layar sudah melakukan validasi.

| ID lokal | Aturan lintas fitur | Penerimaan |
| --- | --- | --- |
| X-01 | Pisahkan database dan role per tenant. Resolusi ulang untuk job, callback dan ekspor. | TEN-01–07 |
| X-02 | Periksa PT, hak dan penugasan project pada tanggal bisnis, termasuk setiap baris. | TEN-03, FIN-01/02 |
| X-03 | Bekukan versi, identitas pengaju dan aturan saat submit. Isi berubah meminta persetujuan baru. | WF-REF-01–04 |
| X-04 | Simpan efek, status, nomor final, audit, outbox dan hasil idempoten dalam satu transaksi lokal. | FIN-06/07, SL-REF-02 |
| X-05 | Faktur dan pembayaran milik Accounting. Dokumen terposting dikoreksi dengan dokumen terkait dalam periode terbuka. | FIN-03/04, PU-REF-01 |
| X-06 | Filter akses mendahului agregasi, drill-down dan ekspor. Gunakan tanggal acuan yang sama. | SL-REF-03, QA-02 |
| X-07 | Aksi eksternal mengikuti commit. Saat hasil tidak pasti, periksa status dahulu. | FIN-05, ACC-REF-01/02 |

## Membaca spesifikasi

Nomor F memakai akhiran ID AL yang sama. T berarti kontrol terlihat, P berarti bukti parsial dan U berarti usulan. Label Baseline menyatakan landasan desain internal. Status disetujui hanya mengikuti [register keputusan](README.md#status-keputusan). Langkah berlabel P memerlukan konfirmasi aturan dan akses. Semua spesifikasi di bawah dibaca bersama [proses dan rumus](05-Business-Process-Diagram.md), [rute dan validasi layar](10-UI-UX-Architecture.md) dan [matriks data](13-Requirement-Traceability-Matrix.md).

### F-01

**AL-01 · Masuk dan pilih usaha** · W0 · Baseline + usulan

[B-01](01-BRD.md#b-01) · [UC-01](06-Use-Case-Diagram.md#uc-01) · [API-01](09-API-Architecture.md#api-01) · [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) · Admin usaha

Pilih/tambah usaha, mode pemilik tunggal atau tim, preset jenis usaha, dan visibilitas menu per modul.

**Aturan dan hasil** · Sesi sah memuat hanya PT berizin. Tolak tenant tidak siap sebelum membuka koneksi bisnis.

**Cakupan desain** · **Adaptasi** · IAM dan APP_USER. Pilih PT berizin sesudah login. Pembuatan tenant melalui provisioning terpisah. D-08 · Bukti PM T, U untuk strategi sesi.

### F-02

**AL-02 · Ringkasan grup** · W2 · Baseline + usulan

[B-10](01-BRD.md#b-10) · [UC-10](06-Use-Case-Diagram.md#uc-10) · [API-02](09-API-Architecture.md#api-02) · [QA-02](14-Testing-and-Acceptance-Criteria.md#qa-02) · Manajemen

Filter hari/minggu/bulan/tahun/kustom. Pendapatan, estimasi laba bersih, margin dan laba kotor, transaksi/rata-rata, piutang, beban, HPP terjual, nilai aset stok dan peringatan, grafik tren, kanal, jenis pesanan, pembayaran, kategori, 10 produk terlaris, 15 bahan terpakai, sorotan operasi, POS hari ini, margin produk dan simulasi harga. Pintasan beban, kas masuk, stok, faktur, menu.

**Aturan dan hasil** · Hitung KPI setelah filter akses. Buka angka ke sumber. Tampilkan rasio kosong saat neto tidak positif.

**Cakupan desain** · **Adaptasi** · Dashboard DOC-15. Sumber GL_ENTRY, saldo stok dan faktur dengan filter PT/project sebelum agregasi. D-01 · Bukti PM T.

### F-03

**AL-03 · Navigasi** · W0 · Baseline + usulan

[B-01](01-BRD.md#b-01) · [UC-01](06-Use-Case-Diagram.md#uc-01) · [API-01](09-API-Architecture.md#api-01) · [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) · Pengguna

Sidebar, breadcrumb, ganti usaha, pencarian menu/produk/transaksi dengan Ctrl/Cmd+K, notifikasi stok dan komunikasi, pilihan bahasa, tema, layar penuh, menu akun, bantuan kontekstual.

**Aturan dan hasil** · Batalkan pencarian sebelumnya ketika PT berganti. Preferensi menu tidak menambah izin.

**Cakupan desain** · **Adaptasi** · Peta DOC-22, notifikasi dan pencarian sesuai role. Reset cache pada perubahan konteks. D-08 · Bukti PM T.

### F-04

**AL-04 · Profil usaha** · W0 · Baseline + usulan

[B-01](01-BRD.md#b-01) · [UC-01](06-Use-Case-Diagram.md#uc-01) · [API-03](09-API-Architecture.md#api-03) · [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) · Admin usaha

Identitas, kop, logo, NPWP/bentuk usaha, mata uang, pembulatan, rekening instruksi bayar, outlet, jam operasional, PIN supervisor dan preset usaha.

**Aturan dan hasil** · Tolak lokasi yang tidak terpetakan pada tanggal transaksi. Lindungi nomor rekening dan identitas.

**Cakupan desain** · **Adaptasi** · COMPANY, ORG_UNIT, PT_PROJECT_ASSIGNMENT dan lokasi fisik yang dipetakan. Identitas legal terpisah dari outlet. D-01, D-05 · Bukti PM T.

### F-05

**AL-05 · Profil dan akses SCR-23** · W0 · Baseline

[B-01](01-BRD.md#b-01) · [UC-01](06-Use-Case-Diagram.md#uc-01) · [API-01](09-API-Architecture.md#api-01) · [QA-01](14-Testing-and-Acceptance-Criteria.md#qa-01) · Admin akses

Profil, ganti sandi, verifikasi perubahan email/nomor, peran kustom dan bawaan, anggota, matriks izin, cakupan cabang, undangan dan pencabutan sesi.

**Aturan dan hasil** · Periksa konflik peran sebelum menyimpan. Akses yang dicabut tidak boleh dipakai untuk replay atau unduh.

**Cakupan desain** · **Inti** · APP_USER, ROLE_PERMISSION dan USER_ROLE_ASSIGNMENT. Kredensial tetap di IAM. D-08 · Bukti PM T, U untuk undangan dan pencabutan sesi.

### F-06

**AL-06 · Persetujuan dan audit** · W0 · Baseline

[B-02](01-BRD.md#b-02) · [UC-02](06-Use-Case-Diagram.md#uc-02) · [API-03](09-API-Architecture.md#api-03) · [QA-03](14-Testing-and-Acceptance-Criteria.md#qa-03) · Pemeriksa

Aturan jenis dokumen/rentang nominal/level/peran, maker-checker, kotak masuk dan riwayat, ekspor, audit perubahan dan filter risiko.

**Aturan dan hasil** · Simpan snapshot dan rentang [minimum, maksimum). Tolak aktor yang sama dan keputusan kedua pada versi yang sudah selesai.

**Cakupan desain** · **Inti** · FD-09 dan AUDIT_EVENT. Mesin DOC-24 masih usulan. Cegah persetujuan sendiri. OQ-FIN-34 · Bukti PM T.

### F-07

**AL-07 · Langganan** · W4 · Usulan · parsial

[B-12](01-BRD.md#b-12) · [UC-12](06-Use-Case-Diagram.md#uc-12) · [API-03](09-API-Architecture.md#api-03) · [QA-04](14-Testing-and-Acceptance-Criteria.md#qa-04) · Pemilik

Paket bulanan/tahunan, promo, pembayaran, status/riwayat, kuota transaksi/master/penyimpanan, top-up, file, hitung ulang, dan pratinjau pemangkasan log.

**Aturan dan hasil** · Cocokkan nilai, periode dan mata uang sebelum aktivasi. Duplikasi event tidak menggandakan hak. Pratinjau retensi hanya membaca.

**Cakupan desain** · **Perluasan** · Billing di layanan terpisah. Hak fitur dibaca melalui entitlement. Jangan pindahkan transaksi ke erp_master. D-07 · Bukti PM T, P untuk hasil pembayaran.

### F-08

**AL-08 · Bantuan** · W0 · Usulan

[B-01](01-BRD.md#b-01) · [UC-01](06-Use-Case-Diagram.md#uc-01) · [API-03](09-API-Architecture.md#api-03) · [QA-05](14-Testing-and-Acceptance-Criteria.md#qa-05) · Pengguna

Cari/cetak panduan. Laporan masalah dengan kategori, tingkat, langkah, hasil aktual/harapan, perangkat dan lampiran. Usulan dengan prioritas, dampak, contoh, dan ide solusi.

**Aturan dan hasil** · Lampiran baru tersedia saat ready. Kepemilikan tiket tidak membuka sesi ke tenant.

**Cakupan desain** · **Perluasan** · Panduan DOC-11, tiket dan ATTACHMENT. Akses dukungan lewat sesi berjangka. D-08 · Bukti PM T.

### F-10

**AL-10 · Kasir dan shift** · W2 · Usulan · parsial

[B-06](01-BRD.md#b-06) · [UC-06](06-Use-Case-Diagram.md#uc-06) · [API-04](09-API-Architecture.md#api-04) · [QA-06](14-Testing-and-Acceptance-Criteria.md#qa-06) · Kasir

Outlet/register, modal awal, kas masuk/keluar, blind count saat tutup dan selisih. Cari/scan SKU dan filter kategori, barang/jasa, modifier, pelanggan/tamu, jenis layanan, diskon nominal/persen, voucher, tahan/pulihkan keranjang, bayar dan struk. Indikator koneksi, tema dan pintasan bayar.

**Aturan dan hasil** · Satu shift per register. Hitung harga dan kembalian di server. Selisih dihitung sesudah kas fisik diserahkan.

**Cakupan desain** · **Perluasan** · Kasir melalui adapter atau POS lokal. Satu sumber per struk, satu jalur ke DN, SI dan pembayaran. D-01, D-04, D-05 · Bukti PM T untuk terminal dan buka shift, P untuk pascabayar.

### F-11

**AL-11 · Riwayat kasir** · W2 · Usulan

[B-06](01-BRD.md#b-06) · [UC-06](06-Use-Case-Diagram.md#uc-06) · [API-04](09-API-Architecture.md#api-04) · [QA-06](14-Testing-and-Acceptance-Criteria.md#qa-06) · Supervisor kasir

Riwayat dan filter selesai/void/refund, nilai bayar, HPP/margin dengan izin. Printer per outlet, laci, penghubung USB/Bluetooth, cetak ulang. Tunai, QRIS dinamis/merchant, transfer, EDC debit/kredit, piutang dan pemetaan rekening.

**Aturan dan hasil** · Pembayaran belum pasti menunggu verifikasi. Cetak ulang hanya memakai struk tersimpan.

**Cakupan desain** · **Perluasan** · POS_TENDER, MODE_OF_PAYMENT_ACCOUNT, EDC_TERMINAL. Pisahkan izin biaya, void, refund dan cetak ulang. D-04 · Bukti PM T untuk layar dan konfigurasi.

### F-12

**AL-12 · Meja dan dapur** · W3 · Usulan · parsial

[B-06](01-BRD.md#b-06) · [UC-06](06-Use-Case-Diagram.md#uc-06) · [API-04](09-API-Architecture.md#api-04) · [QA-07](14-Testing-and-Acceptance-Criteria.md#qa-07) · Petugas dapur

Tata meja, status, pesanan per meja, tiket dan antrean dapur sampai siap.

**Aturan dan hasil** · Klaim meja secara atomik. Pindah meja mempertahankan identitas baris dan tidak mengulang tiket.

**Cakupan desain** · **Perluasan** · Meja outlet dan tiket per baris pesanan. Perubahan status tanpa posting ulang. D-05 · Bukti PM P.

### F-13

**AL-13 · Penawaran dan SO SCR-47** · W2 · Baseline · parsial

[B-05](01-BRD.md#b-05) · [UC-05](06-Use-Case-Diagram.md#uc-05) · [API-05](09-API-Architecture.md#api-05) · [QA-08](14-Testing-and-Acceptance-Criteria.md#qa-08) · Sales

Penawaran dengan masa berlaku, kontak, barang/jasa, satuan, harga, diskon dan cetak. Terima/tolak, buat SO langsung atau dari penawaran, alamat/ETA, pemenuhan parsial.

**Aturan dan hasil** · Tolak konversi kedaluwarsa. Kunci sisa per baris saat kirim parsial dan periksa batas kredit.

**Cakupan desain** · **Inti** · QUOTATION → SALES_ORDER → DELIVERY_NOTE. Cek harga, limit, sisa kirim dan gudang. D-05 · Bukti PM T untuk daftar dan form, P untuk pemenuhan.

### F-14

**AL-14 · Faktur SCR-37 dan retur** · W2 · Baseline + usulan

[B-05](01-BRD.md#b-05) · [UC-05](06-Use-Case-Diagram.md#uc-05) · [API-05](09-API-Architecture.md#api-05) · [QA-08](14-Testing-and-Acceptance-Criteria.md#qa-08) · Accounting dan Sales

Faktur langsung/terkait pesanan, termin, jatuh tempo, gudang, status, pajak, kirim/cetak/ekspor. Retur faktur atau struk dengan kuantitas, alasan dan refund tunai/nota kredit/saldo pelanggan.

**Aturan dan hasil** · Tagih kuantitas yang berhak. Retur memakai biaya asli dan dibatasi sisa kumulatif. Jangan keluarkan stok dua kali.

**Cakupan desain** · **Adaptasi** · SALES_INVOICE di Accounting. Sales mengajukan retur dengan referensi DN dan SI. D-01, D-05 · Bukti PM T.

### F-15

**AL-15 · Pesanan toko** · W3 · Usulan · parsial

[B-07](01-BRD.md#b-07) · [UC-07](06-Use-Case-Diagram.md#uc-07) · [API-06](09-API-Architecture.md#api-06) · [QA-09](14-Testing-and-Acceptance-Criteria.md#qa-09) · Operator toko

Etalase dan checkout, aturan belanja/batal, banner, slot, metode bayar, pickup/delivery. Pesanan langsung, pre-order, permintaan, PO batch, reservasi. Filter verifikasi, menunggu bayar, proses, selesai, batal/kedaluwarsa.

**Aturan dan hasil** · Reservasi memiliki waktu akhir. Pembayaran terlambat masuk review tanpa mengambil stok kedua.

**Cakupan desain** · **Perluasan** · Versi etalase, CHANNEL_ORDER dan reservasi stok dengan batas waktu. Satu SO lokal. D-04, D-05 · Bukti PM T untuk admin, P untuk pascabayar.

### F-16

**AL-16 · CMS dan pengiriman** · W3 · Usulan

[B-07](01-BRD.md#b-07) · [UC-07](06-Use-Case-Diagram.md#uc-07) · [API-06](09-API-Architecture.md#api-06) · [QA-09](14-Testing-and-Acceptance-Criteria.md#qa-09) · Admin toko

Alamat asal per cabang, PIC, kontak, kode pos/area/geotag, kurir dan simulasi tarif. CMS tema/preset, warna, huruf, mode gelap publik, navigasi, hero, profil, jasa, produk, galeri, ulasan, FAQ, lokasi, footer, pratinjau dan publikasi.

**Aturan dan hasil** · Draf baru tidak mengubah versi terbit. Minta tarif baru ketika masa berlaku habis.

**Cakupan desain** · **Perluasan** · Publikasi revisi bertanda waktu, tarif kedaluwarsa, SHIPMENT → DN. D-04, D-05 · Bukti PM T.

### F-17

**AL-17 · Jasa** · W3 · Usulan · parsial

[B-07](01-BRD.md#b-07) · [UC-07](06-Use-Case-Diagram.md#uc-07) · [API-06](09-API-Architecture.md#api-06) · [QA-07](14-Testing-and-Acceptance-Criteria.md#qa-07) · Petugas layanan

SPK layanan dengan pelanggan, pekerjaan, status dan bukti selesai. Reservasi berbasis slot dan kapasitas, konfirmasi, pengingat, pembatalan.

**Aturan dan hasil** · Kunci slot terakhir dan simpan bukti selesai sebelum menagih jasa. Pisahkan uang muka.

**Cakupan desain** · **Perluasan** · SERVICE_BOOKING dan SPK jasa. Pisahkan booking dari pengakuan pendapatan maupun SPKP produksi. D-05 · Bukti PM P.

### F-18

**AL-18 · Pelanggan** · W2 · Baseline + usulan · parsial

[B-05](01-BRD.md#b-05) · [UC-05](06-Use-Case-Diagram.md#uc-05) · [API-05](09-API-Architecture.md#api-05) · [QA-10](14-Testing-and-Acceptance-Criteria.md#qa-10) · Sales

Individu/perusahaan, PIC, kode, email, telepon, impor/ekspor. Tingkatan, segmen, ledger poin dan voucher.

**Aturan dan hasil** · Kunci jatah penukaran saat jual. Catat delta dan pembalikan poin dengan sumber unik.

**Cakupan desain** · **Adaptasi** · CUSTOMER dan CONTACT sebagai master. Usulan ledger poin dan PROMOTION_REDEMPTION. D-05 · Bukti PM T, P untuk aturan penuh loyalitas.

### F-20

**AL-20 · Item SCR-40/41** · W1 · Baseline + usulan

[B-03](01-BRD.md#b-03) · [UC-03](06-Use-Case-Diagram.md#uc-03) · [API-07](09-API-Architecture.md#api-07) · [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11) · Admin katalog

Barang/jasa, SKU/barcode, satuan dan konversi, kategori dan taksonomi kanal, tiga skema stok/BOM, bundel, harga grosir, HPP, stok minimum, foto, publikasi per kanal, bobot/dimensi dan pre-order. Kelompok varian/modifier dan opsi.

**Aturan dan hasil** · Periksa SKU dan barcode lokal, faktor satuan positif, kompatibilitas dan siklus bundel. Nonaktifkan item terpakai.

**Cakupan desain** · **Adaptasi** · ITEM, ITEM_UOM, ITEM_BARCODE dan PRICE_LIST. Pemetaan varian dan bundel ke SKU stok. D-01, D-05 · Bukti PM T.

### F-21

**AL-21 · Bahan** · W1 · Baseline + usulan

[B-03](01-BRD.md#b-03) · [UC-03](06-Use-Case-Diagram.md#uc-03) · [API-07](09-API-Architecture.md#api-07) · [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11) · Admin bahan

Bahan, SKU, satuan beli, kategori, pemasok utama, harga, ongkir, diskon, yield/waste, biaya efektif, stok minimum dan histori.

**Aturan dan hasil** · Hitung biaya efektif atas hasil bersih positif. Snapshot faktor historis. Jangan menghitung kehilangan yang sama dua kali.

**Cakupan desain** · **Adaptasi** · Bahan memakai ITEM yang sama dengan ITEM_SUPPLIER. Historikan faktor hasil bersih di BOM. D-01 · Bukti PM T.

### F-22

**AL-22 · Saldo SCR-45/55** · W1 · Baseline · parsial

[B-03](01-BRD.md#b-03) · [UC-03](06-Use-Case-Diagram.md#uc-03) · [API-07](09-API-Architecture.md#api-07) · [QA-12](14-Testing-and-Acceptance-Criteria.md#qa-12) · Gudang

Fisik/minimum, HPP, valuasi, outlet dan gudang logistik, kartu stok, filter jenis, penyesuaian cepat dan SOP penerimaan.

**Aturan dan hasil** · Tersedia sama dengan fisik dikurangi reservasi aktif. Periksa saldo historis. Tunjukkan waktu data saat repost.

**Cakupan desain** · **Inti** · WAREHOUSE, STOCK_BALANCE, STOCK_LEDGER_ENTRY. Telusuri nilai per gudang dan project. D-01 · Bukti PM T, P untuk posting penyesuaian.

### F-23

**AL-23 · Transfer dan opname SCR-53/54** · W2 · Baseline + usulan · parsial

[B-03](01-BRD.md#b-03) · [UC-03](06-Use-Case-Diagram.md#uc-03) · [API-07](09-API-Architecture.md#api-07) · [QA-12](14-Testing-and-Acceptance-Criteria.md#qa-12) · Gudang dan reviewer

Transfer asal/tujuan, item, bukti kirim/terima dan scan. Opname tanpa saldo sistem, template Excel, input bahan/produk, review selisih dan posting.

**Aturan dan hasil** · Setiap penerimaan parsial memindahkan nilai bawa. Sisa tetap di transit. Tolak versi opname usang.

**Cakupan desain** · **Adaptasi** · STOCK_ENTRY dan STOCK_RECONCILIATION. Tambahan penerimaan parsial lewat gudang transit. D-01 · Bukti PM T untuk form, P untuk eksekusi.

### F-24

**AL-24 · Pembelian SCR-50/51** · W1 · Baseline · parsial

[B-04](01-BRD.md#b-04) · [UC-04](06-Use-Case-Diagram.md#uc-04) · [API-08](09-API-Architecture.md#api-08) · [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13) · Purchasing dan gudang

PO pemasok atau catat PO masuk B2B, mitra, termin, DP, tanggal, item, pajak, penerimaan bertahap. Beli langsung dengan gudang, jumlah, biaya, pemasok dan rekening opsional. Direktori pemasok dan impor/ekspor.

**Aturan dan hasil** · Kunci sisa PO. Terima enam dari sepuluh sekali. Bila jurnal gagal, batalkan PR dan perubahan stok.

**Cakupan desain** · **Inti** · MR → penawaran pemasok → PO → PR. Belanja langsung mengikuti ambang dan bukti CFG-PU02. D-01 · Bukti PM T, P untuk detail penerimaan.

### F-25

**AL-25 · Tagihan SCR-38** · W1 · Baseline

[B-04](01-BRD.md#b-04) · [UC-04](06-Use-Case-Diagram.md#uc-04) · [API-08](09-API-Architecture.md#api-08) · [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13) · Verifikator PI

Tagihan, jatuh tempo, pembayaran parsial/penuh, retur dari penerimaan, alasan, draft/disetujui/selesai.

**Aturan dan hasil** · Cocokkan PO, PR dan PI per baris. Tolak nomor ganda dan verifikasi sendiri. Supplier hold menahan pembayaran.

**Cakupan desain** · **Inti** · PURCHASE_INVOICE dan PAYMENT_ENTRY milik Accounting. Cocokkan PO, PR dan PI. OQ-FIN-08 · Bukti PM T.

### F-26

**AL-26 · Produksi** · W2 · Usulan · parsial

[B-08](01-BRD.md#b-08) · [UC-08](06-Use-Case-Diagram.md#uc-08) · [API-08](09-API-Architecture.md#api-08) · [QA-14](14-Testing-and-Acceptance-Criteria.md#qa-14) · Planner dan produksi

SPKP, target hasil, gudang bahan/hasil, jadwal, batch dan kedaluwarsa, BOM/alokasi, tenaga kerja/mesin dan instruksi, status WIP, hasil aktual dan varians.

**Aturan dan hasil** · Kunci revisi dan tarif. Biaya aktual menurut pemakaian bersih. Larang close bila ada WIP tidak dijelaskan.

**Cakupan desain** · **Perluasan** · BOM_VERSION, PRODUCTION_ORDER dan JOB_CARD → konsumsi, WIP, hasil dan varians. D-01, D-05 · Bukti PM T untuk daftar/form, P untuk posting.

### F-27

**AL-27 · Impor** · W1 · Baseline + usulan · parsial

[B-03](01-BRD.md#b-03) · [UC-03](06-Use-Case-Diagram.md#uc-03) · [API-09](09-API-Architecture.md#api-09) · [QA-15](14-Testing-and-Acceptance-Criteria.md#qa-15) · Petugas migrasi

Template, unggah, preview, error per baris dan commit untuk bahan/produk/BOM/stok awal. Direktori impor/ekspor stok, COA, saldo awal AR/AP/neraca, SDM dan manifest/rekap omnichannel.

**Aturan dan hasil** · Periksa hash, izin, kuota dan versi saat commit. Tolak batch usang. Jangan duplikasi 1150 melalui saldo awal.

**Cakupan desain** · **Adaptasi** · OPENING_BALANCE_IMPORT dilengkapi preview, hash dan validasi per baris. Hindari posting ganda. D-01, D-08 · Bukti PM T untuk direktori, P untuk commit.

### F-28

**AL-28 · Kalkulator** · W1 · Usulan

[B-08](01-BRD.md#b-08) · [UC-08](06-Use-Case-Diagram.md#uc-08) · [API-09](09-API-Architecture.md#api-09) · [QA-11](14-Testing-and-Acceptance-Criteria.md#qa-11) · Cost Controller

Mode cepat/BOM, bahan, upah, mesin, overhead, biaya bersih, target margin, simpan produk, CSV, what-if, tarif dan BEP.

**Aturan dan hasil** · Bedakan acuan dan realisasi. Larang margin 100% atau lebih. Simulasi bebas efek stok dan GL.

**Cakupan desain** · **Perluasan** · COST_SCENARIO dan COST_CALCULATION membedakan simulasi, acuan proyek dan realisasi. D-01 · Bukti PM T.

### F-30

**AL-30 · Kas dan rekening SCR-30/39** · W1 dasar → W2 · Baseline

[B-09](01-BRD.md#b-09) · [UC-09](06-Use-Case-Diagram.md#uc-09) · [API-10](09-API-Architecture.md#api-10) · [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16) · Accounting

Kas masuk/keluar, transfer, saldo berjalan, metode dan pemetaan POS, beban dengan kategori, cabang, rekening, dan bukti.

**Aturan dan hasil** · Periksa bukti dan akun PT. Transfer menghasilkan dua sisi yang konsisten. Pisahkan penyusun dan penyetuju.

**Cakupan desain** · **Inti** · BANK_ACCOUNT dan PAYMENT_ENTRY. Beban memerlukan bukti dan akun sesuai COMPANY_DEFAULT_ACCOUNT. D-01, OQ-FIN-08 · Bukti PM T.

### F-31

**AL-31 · Aging** · W2 · Baseline

[B-09](01-BRD.md#b-09) · [UC-09](06-Use-Case-Diagram.md#uc-09) · [API-10](09-API-Architecture.md#api-10) · [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16) · Accounting

Pelunasan dan aging belum jatuh tempo, 1–30 hari dan lewat 30 hari, saldo awal, ekspor dan tautan dokumen.

**Aturan dan hasil** · Batasi alokasi pada sisa. Aging mengabaikan pembayaran yang baru efektif setelah tanggal laporan.

**Cakupan desain** · **Inti** · SI, PI dan PAYMENT_ENTRY_REFERENCE. Hitung outstanding historis dan telusuri ke GL. D-01 · Bukti PM T.

### F-32

**AL-32 · Settlement dan payout** · W3 · Usulan · parsial

[B-09](01-BRD.md#b-09) · [UC-09](06-Use-Case-Diagram.md#uc-09) · [API-10](09-API-Architecture.md#api-10) · [QA-16](14-Testing-and-Acceptance-Criteria.md#qa-16) · Treasury

Kliring/settlement, bruto/potongan/neto, rekening tujuan terverifikasi, riwayat pencairan, EDC, saldo eksternal pembuka/penutup, ekspektasi dan selisih.

**Aturan dan hasil** · Tahan selisih bruto ke neto dan perubahan rekening. Ketika timeout, periksa referensi asal.

**Cakupan desain** · **Perluasan** · SETTLEMENT, PAYOUT dan EXTERNAL_BALANCE. Verifikasi rekening dan telusuri fee hingga bank. D-01, D-04 · Bukti PM T, P untuk penyelesaian payout.

### F-33

**AL-33 · Jurnal SCR-11/12** · W1 dasar → W2 · Baseline

[B-09](01-BRD.md#b-09) · [UC-09](06-Use-Case-Diagram.md#uc-09) · [API-11](09-API-Architecture.md#api-11) · [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17) · Accounting

Pohon COA, saldo normal, subakun, impor/ekspor, jurnal otomatis dengan sumber, buku besar per akun, periode, saldo dan cetak.

**Aturan dan hasil** · Tolak project tidak seimbang, akun lain PT atau periode tertutup. Pembalik menyimpan tautan asal.

**Cakupan desain** · **Inti** · ACCOUNT, VOUCHER, POSTING_BATCH dan GL_ENTRY. Seimbang per project. Koreksi dengan pembalik. D-01 · Bukti PM T.

### F-34

**AL-34 · Bank SCR-31/32** · W2 · Baseline

[B-09](01-BRD.md#b-09) · [UC-09](06-Use-Case-Diagram.md#uc-09) · [API-11](09-API-Architecture.md#api-11) · [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17) · Treasury

Saldo awal/mutasi/akhir, neraca aset/utang/ekuitas, impor saldo awal, rekening koran dan pencocokan.

**Aturan dan hasil** · Tolak duplikasi impor. Kandidat ganda perlu keputusan manual. Sisa terbuka menghalangi tanda tangan.

**Cakupan desain** · **Inti** · ACCOUNT_BALANCE dan BANK_RECON_MATCH. Pisahkan rekonsiliasi dari pelunasan. D-01 · Bukti PM T.

### F-35

**AL-35 · Laporan** · W2 · Baseline + usulan

[B-10](01-BRD.md#b-10) · [UC-10](06-Use-Case-Diagram.md#uc-10) · [API-02](09-API-Architecture.md#api-02) · [QA-17](14-Testing-and-Acceptance-Criteria.md#qa-17) · Analis berizin

Laba rugi, arus kas, aging, valuasi/perputaran stok, struktur HPP, tren, metode bayar, jam sibuk, produk, laporan POS per cabang/kasir, Excel/cetak. Simulasi pajak penghasilan, final UMKM, PPh 21/TER, payroll/BPJS/THR, pajak transaksi dan NPPN dengan aturan per tahun.

**Aturan dan hasil** · Gunakan seluruh filter dan izin kolom pada ekspor. Pajak dan gaji simulasi berlabel versi tahun.

**Cakupan desain** · **Adaptasi** · REPORT_DEFINITION dan REPORT_EXPORT_JOB. Pajak dan gaji berupa simulasi per versi tahun sampai tervalidasi. D-01, D-02 · Bukti PM T.

### F-40

**AL-40 · Proyek** · W3 · Baseline + usulan

[B-11](01-BRD.md#b-11) · [UC-11](06-Use-Case-Diagram.md#uc-11) · [API-12](09-API-Architecture.md#api-12) · [QA-18](14-Testing-and-Acceptance-Criteria.md#qa-18) · Manajer project

Kanban dan tabel proyek, pelanggan, prioritas, anggaran/realisasi, tenggat dan milestone. Todo cepat, penanggung jawab dan filter. Kalender bulan/agenda, acara bisnis/personal, sinkronisasi dan pengingat.

**Aturan dan hasil** · Kanban dan tabel membaca versi yang sama. Pengguna lain tidak mendapat acara pribadi.

**Cakupan desain** · **Adaptasi** · Project tetap ORG_UNIT. Tugas dan kalender terhubung ke project tanpa membentuk hierarki baru. D-04 · Bukti PM T.

### F-41

**AL-41 · Pemasaran** · W3 · Usulan · parsial

[B-11](01-BRD.md#b-11) · [UC-11](06-Use-Case-Diagram.md#uc-11) · [API-12](09-API-Architecture.md#api-12) · [QA-19](14-Testing-and-Acceptance-Criteria.md#qa-19) · Operator sosial

Koneksi Meta, TikTok, LinkedIn. Draf, approval, jadwal, publikasi/gagal, pesan/komentar per kanal, unread/follow-up dan aturan AI. Reach, impressions, engagement, heatmap, format dan akun.

**Aturan dan hasil** · Publikasi mengikat versi disetujui. Draf berubah perlu persetujuan baru. Hindari publikasi ganda saat timeout.

**Cakupan desain** · **Perluasan** · Publikasi versi yang disetujui, antrean pesan dan metrik per koneksi. D-04, D-06 · Bukti PM T, P untuk integrasi.

### F-42

**AL-42 · Komunikasi** · W3 · Usulan · parsial

[B-11](01-BRD.md#b-11) · [UC-11](06-Use-Case-Diagram.md#uc-11) · [API-12](09-API-Architecture.md#api-12) · [QA-19](14-Testing-and-Acceptance-Criteria.md#qa-19) · Operator komunikasi

WhatsApp resmi, template utility/marketing, struk, uji kirim, broadcast dan log. SMTP/IMAP per fungsi, default, template, reminder faktur dan inbox.

**Aturan dan hasil** · Periksa ulang opt-out dan saldo terbuka saat kirim. Kegagalan pengiriman tidak membatalkan faktur.

**Cakupan desain** · **Perluasan** · Pengiriman via adapter sesudah commit. Cek persetujuan penerima dan saldo sebelum pengingat. D-04 · Bukti PM T untuk layar, P untuk pengiriman.

### F-43

**AL-43 · Kanal** · W3 · Usulan · parsial

[B-11](01-BRD.md#b-11) · [UC-11](06-Use-Case-Diagram.md#uc-11) · [API-13](09-API-Architecture.md#api-13) · [QA-20](14-Testing-and-Acceptance-Criteria.md#qa-20) · Operator kanal

Shopee/TikTok Shop/Tokopedia, mapping SKU/taksonomi dan harga/stok per kanal, tarik/push, SLA/AWB/manifest, chat, settlement terurai, ekspor, log dan riset tren harga/velocity dari data yang diizinkan.

**Aturan dan hasil** · Tahan pemetaan SKU ambigu. Dedup per akun dan ID. Event lama tidak memundurkan status terminal.

**Cakupan desain** · **Perluasan** · Pemetaan SKU, CHANNEL_ORDER, event unik dan rekonsiliasi ke settlement lokal. D-04 · Bukti PM T untuk layar, P untuk integrasi.

### F-44

**AL-44 · Komunitas** · W4 · Usulan · parsial

[B-12](01-BRD.md#b-12) · [UC-12](06-Use-Case-Diagram.md#uc-12) · [API-13](09-API-Architecture.md#api-13) · [QA-21](14-Testing-and-Acceptance-Criteria.md#qa-21) · Pengelola acara

Feed, topik, kiriman sendiri, notifikasi, acara/pelatihan, pendaftaran serta tiket QRIS.

**Aturan dan hasil** · Kunci sisa kursi dan terbitkan tiket sesudah pembayaran sah. Check-in kedua tidak menambah peserta.

**Cakupan desain** · **Perluasan** · Kapasitas acara, moderasi, verifikasi pembayaran dan satu check-in per tiket. D-04, D-07 · Bukti PM T untuk daftar, P untuk tiket dan moderasi.

### F-50

**AL-50 · SDM** · W4 · Usulan

[B-13](01-BRD.md#b-13) · [UC-13](06-Use-Case-Diagram.md#uc-13) · [API-14](09-API-Architecture.md#api-14) · [QA-22](14-Testing-and-Acceptance-Criteria.md#qa-22) · HR

Profil kerja dan gaji, BPJS, rekening, enrollment, impor/ekspor. Lokasi/radius, jam, jeda, toleransi, pola mingguan dan pengecualian tanggal.

**Aturan dan hasil** · Tanggal khusus mengungguli pola mingguan. Ikat shift malam ke tanggal awal. Batasi pembacaan gaji.

**Cakupan desain** · **Perluasan** · Profil kerja per PT, roster bertanggal dan lokasi. Gaji berizin khusus. D-02, D-03 · Bukti PM T.

### F-51

**AL-51 · Presensi dan portal** · W4 · Usulan · parsial

[B-13](01-BRD.md#b-13) · [UC-13](06-Use-Case-Diagram.md#uc-13) · [API-14](09-API-Architecture.md#api-14) · [QA-22](14-Testing-and-Acceptance-Criteria.md#qa-22) · Pegawai dan HR

Clock-in/out wajah, keaktifan dan geofence, log/status, impor mesin presensi, koreksi dan bukti. Portal sendiri untuk profil/BPJS, slip, riwayat dan pintasan.

**Aturan dan hasil** · Simpan kejadian asli dan koreksi beralasan secara terpisah. Sediakan jalur manual. Portal terbatas ke pemilik.

**Cakupan desain** · **Perluasan** · Presensi, koreksi dan portal pemilik. Gunakan jalur alternatif sebelum biometrik disetujui. D-03 · Bukti PM T untuk layar, P untuk biometrik.

### F-52

**AL-52 · Payroll** · W4 · Usulan · parsial

[B-13](01-BRD.md#b-13) · [UC-13](06-Use-Case-Diagram.md#uc-13) · [API-14](09-API-Architecture.md#api-14) · [QA-23](14-Testing-and-Acceptance-Criteria.md#qa-23) · Petugas payroll

Batch periode, upah, tunjangan, lembur, potongan, pajak, BPJS, THR, THP dan beban perusahaan. Slip, kasbon dan tenor.

**Aturan dan hasil** · Satu hasil final per PT, pegawai dan periode. Angsuran dipotong sekali. Finalisasi dan pembayaran terpisah.

**Cakupan desain** · **Perluasan** · Satu payroll final per PT/pegawai/periode. Integrasi jurnal FD-17, slip privat. D-02, D-03 · Bukti PM T untuk daftar/form, P untuk posting.

### F-60

**AL-60 · Asisten** · W4 · Usulan · parsial

[B-14](01-BRD.md#b-14) · [UC-14](06-Use-Case-Diagram.md#uc-14) · [API-15](09-API-Architecture.md#api-15) · [QA-24](14-Testing-and-Acceptance-Criteria.md#qa-24) · Pengguna dan penyetuju

Tanya bantuan dan analitik, mode POS, ruang eksekutif/operasi/pertumbuhan, proposal dari tugas, approval, riwayat, provider dan koneksi berizin.

**Aturan dan hasil** · Catat sumber dan waktu. Periksa lagi snapshot, waktu, peran dan persetujuan sebelum memanggil aksi domain.

**Cakupan desain** · **Perluasan** · Akses baca terbatas. Proposal berversi memerlukan keputusan manusia dan validasi ulang. D-06 · Bukti PM T untuk pembatasan paket, P untuk alur.

### F-61

**AL-61 · Studio** · W4 · Usulan · parsial

[B-14](01-BRD.md#b-14) · [UC-14](06-Use-Case-Diagram.md#uc-14) · [API-15](09-API-Architecture.md#api-15) · [QA-25](14-Testing-and-Acceptance-Criteria.md#qa-25) · Pengguna studio

Aset, proyek, inspirasi per sektor, favorit, koleksi pribadi, brief, rasio dan kanal, mesin serta referensi, progres, kredit/top-up/ledger.

**Aturan dan hasil** · Reservasi kredit atomik. Hasil berhasil mendebit sekali. Kegagalan melepas sesuai kebijakan. Aset tetap privat.

**Cakupan desain** · **Perluasan** · Reservasi dan pelepasan kredit, aset privat serta hak penggunaan referensi. D-06, D-07 · Bukti PM T untuk form dan daftar, P untuk generasi.

---

**Acuan**  [01-katalog-fitur](../01-katalog-fitur.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [04-kontrak-api](../04-kontrak-api.md) · [05-desain-ui](../05-desain-ui.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](01-BRD.md) · [Berikutnya](03-System-Architecture.md)
