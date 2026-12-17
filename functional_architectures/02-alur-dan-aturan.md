# 02 · Alur dan aturan domain

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [02-alur-dan-aturan](../Reference%20PM/02-alur-dan-aturan) · [DOC-05](../DOC/DOC-05_PF_Process-Flow-As-Is-To-Be.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-11](../DOC/DOC-11_SOP_User-Manual.md) · [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md) · [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md)

Bagian pertama mengikuti alur Alirgo. [Rincian enam modul](#rincian-enam-modul) memuat penerapan pada ERP Isykariman. Aturan untuk kanal baru, POS, manufaktur, penggajian dan AI adalah usulan. Putusan dengan kode D harus diterima pemilik produk sesuai [backlog](06-backlog-dan-qa.md#keputusan-produk) sebelum aktivasi. Status disimpan dalam enum, label Indonesia berasal dari i18n. Catat aktor, waktu, alasan, versi, dan referensi untuk setiap transisi.

## Konvensi lintas modul

- Setiap dokumen menyimpan waktu kejadian, tanggal bisnis, nomor unik sesuai seri, PT dan tahun buku, mata uang, cabang, pembuat dan versi. Tetapkan zona IANA per usaha dan gunakan rentang UTC setengah terbuka untuk laporan. Referensi dokumen mencatat versi sumber atau menyalin data komersial saat posting.
- Dokumen memakai desimal eksak menurut ACCOUNTING_SETUP. Untuk kanal rupiah bulat, konversi nilai integer di batas API dan tolak kehilangan presisi. Kuantitas serta faktor konversi memakai desimal presisi tetap. Gunakan metode terkunci CFG-A03 (default HALF_UP). Usulan D-01 membebankan residu alokasi ke baris berbobot terbesar, lalu ID terkecil untuk nilai seri. Selisih jurnal mengikuti batas CFG-A05/06. Hitung ulang di server. Simpan pembulatan kas sebagai nilai tersendiri.
- Dokumen yang sudah diposting dikoreksi melalui retur, nota kredit, atau jurnal pembalik. Server memastikan sisa yang dapat dikirim, dibayar, dikembalikan, atau dikredit tetap nonnegatif. Kunci baris saldo dan dokumen dalam urutan stabil dan revalidasi izin/status di dalam transaksi.
- Maker-checker mencocokkan jenis, mata uang, cabang bila ada, dan nominal pada interval minimum inklusif hingga maksimum eksklusif. Aturan yang bertumpang tindih ditolak. Saat submit, simpan versi aturan dan snapshot dokumen. Pembuat tidak menyetujui dokumennya sendiri. Perubahan nilai setelah submit perlu pengajuan ulang. Persetujuan membuka satu perintah posting. Penolakan memerlukan alasan.
- Integrasi yang menunggu respons memakai status pending, gagal, dan perlu tinjauan. Status pembayaran final memakai verifikasi dari sumber berwenang. Aksi kirim ulang adalah operasi eksplisit dengan referensi percobaan.

## Konteks dan pengendalian sebelum transaksi

- AL-01/03/04/05. Login melalui IAM dan tetapkan tenant dari identitas atau domain terverifikasi. Pastikan status aktif dan migrasi siap. Tampilkan hanya PT dan project yang sesuai penugasan. Pilihan outlet memfilter lokasi di PT tersebut. Preferensi modul hanya memengaruhi tampilan.
- AL-06. Bandingkan pengguna asli, pengaju, delegasi dan pemberi kuasa untuk setiap keputusan. Peran ganda DBO tidak membatalkan pemisahan tugas. Simpan jejak perubahan aturan dan hasil.
- AL-08. Tiket menyimpan langkah, dampak, lingkungan, hasil aktual dan harapan. Lampiran harus lolos pemeriksaan. Penugasan tiket tidak memberikan akses ke data tenant.
- Sebelum menulis, verifikasi status dokumen, batas PT, tanggal bisnis, versi dan kunci idempotensi. Satu kegagalan lokal membatalkan perubahan stok, posting dan perubahan status terkait. Panggilan ke penyedia dilakukan setelah commit.

## Kasir, penjualan, pelanggan

| Alur | Urutan | Efek dan validasi |
| --- | --- | --- |
| Shift AL-10 | Tutup → buka → tutup | Modal awal dan register wajib. Satu shift aktif per register. Kasir memasukkan hitung fisik. Setelah tutup tampilkan kas ekspektasi, aktual, selisih dan alasannya. Ekspektasi = modal + penjualan tunai − refund tunai + kas masuk − kas keluar. |
| POS AL-10/11 | Keranjang → ditahan atau siap bayar → menunggu atau selesai | Snapshot harga, tingkat grosir, varian/modifier, diskon, voucher, pajak dan pembayaran. Transaksi tunai memposting penjualan, stok, HPP dan kas sekali. Piutang mensyaratkan pelanggan dan jatuh tempo. QRIS dinamis menunggu konfirmasi. Cetak struk sesudah commit. Gagal cetak dapat dicoba lagi tanpa posting ulang. |
| Meja/dapur AL-12 | Meja tersedia → terisi → tersedia. Tiket baru → proses → siap → diserahkan | Tautkan tiket per baris, mutakhirkan status secara atomik saat pindah meja, gunakan identitas baris yang stabil untuk mencegah tiket ganda saat perubahan pesanan. D-05. |
| B2B AL-13/14 | Penawaran draf → terkirim → diterima/ditolak/kedaluwarsa. SO terkonfirmasi → parsial → terpenuhi | Penawaran kedaluwarsa tidak dapat dikonversi tanpa revisi. Salin identitas, diskon dan unit saat konversi. Kuantitas kirim dibatasi sisa. Satu sumber SO dapat dipenuhi beberapa pengiriman dan ditagih bertahap. |
| Faktur AL-14/31 | Draf → terbit → bayar sebagian/lunas. Jatuh tempo adalah kondisi yang diturunkan | Penerbitan mencatat piutang dan pendapatan. Pengiriman memposting stok/HPP. Faktur langsung dengan pengeluaran barang membuat referensi pemenuhan satu kali. Jika sudah dikirim, penerbitan memakai referensi tersebut. Pembayaran mengurangi piutang dan menambah kas/kliring sesuai metode. |
| Retur AL-14 | Draf → disetujui bila perlu → diposting | Batasi jumlah setelah retur kumulatif. Wajib sumber, kondisi barang, alasan, dan metode kompensasi. Barang layak masuk stok dengan HPP dari sumber. Barang rusak memakai akun dan lokasi yang disetujui. Pembalik menggunakan snapshot pajak, diskon dan HPP asli. Refund eksternal tetap pending sampai terkonfirmasi. |
| Pelanggan AL-18 | Kontak → member → transaksi poin → penukaran | Tier dan segmentasi menghasilkan tampilan berbeda. Poin dicatat sebagai delta dari transaksi yang selesai, dibalik saat retur sesuai konfigurasi. Voucher cek masa aktif, kanal, pelanggan, nilai minimum, limit agregat dan per pelanggan. Pemakaian dan penjualan satu transaksi. D-05. |

## Pembelian, inventori dan costing

| Alur | Urutan dan efek |
| --- | --- |
| Katalog AL-20/21 | Barang dagang mengurangi stok barang saat jual. Untuk made-to-order tanpa SPKP, usulan konsumsi BOM terjadi satu kali saat pemenuhan penjualan. Jika memakai SPKP, konsumsi hanya di SPKP. Make-to-stock mengonsumsi BOM saat produksi dan mengurangi stok hasil saat jual. Jasa melewati stok. Bundel memakai komponennya dengan perlindungan siklus. Opsi modifier bisa memengaruhi harga/stok melalui item yang dipetakan. |
| Satuan AL-20/21 | Konversi harus sejenis atau spesifik untuk kemasan item. Contoh 1 dus = 12 liter dan 1 liter = 1.000 mL. Saldo disimpan dalam satuan dasar. Simpan faktor pada baris dokumen, sehingga perubahan berikutnya tidak menghitung ulang histori. |
| PO AL-24/25 | Draf → diajukan/disetujui → dikirim → diterima sebagian/penuh → selesai atau batal sesuai saldo. Penerimaan mencatat unit dan biaya, stok bertambah satu kali. Bill mencatat utang dan menutup kliring penerimaan yang terkait. Pembayaran mengurangi utang, tanpa menambah stok. PO masuk pelanggan ditautkan ke SO. |
| Beli langsung AL-24 | Belanja langsung memakai jalur PI dengan bukti dan persetujuan CFG-PU02. Untuk beli cepat barang stok, usulan satu perintah mengoordinasikan PR, PI dan PE bila tunai setelah persetujuan terpenuhi. Jika PE gagal, batalkan semua efek lokal. Dilarang menjalankan dua jalur untuk bukti yang sama. Utang mensyaratkan pemasok. Retur pembelian ditautkan ke penerimaan dan tidak melebihi sisa unit yang dapat dikembalikan. |
| Transfer AL-23 | Draf → terkirim → diterima sebagian/penuh → ditutup. Saat kirim, stok pindah ke in-transit. Saat terima, jumlah yang dikonfirmasi pindah ke tujuan dengan nilai bawa dari asal. Sisa tetap di in-transit hingga diterima atau diselesaikan lewat review beralasan. Lokasi asal dan tujuan berbeda. |
| Opname AL-22/23 | Draf hitung → diajukan → review → posting/ditolak. Snapshot jumlah/versi awal tersembunyi dari penghitung. Reviewer memeriksa pergerakan setelah cutoff. Pada versi berubah, minta hitung ulang atau revisi terdokumentasi sebelum posting. Selisih = fisik terverifikasi − saldo pembanding yang disetujui. |
| Produksi AL-26 | Draf → WIP → selesai/batal. Snapshot BOM dan estimasi saat mulai. Konsumsi aktual bahan menjadi WIP, penutupan memindahkan nilai ke barang jadi disertai biaya upah/mesin dan jurnal varians bila berlaku. Simpan output aktual, reject, lot dan kedaluwarsa. Output nol diarahkan ke penanganan scrap, tanpa pembagian. |
| Impor AL-27 | Versi template → unggah privat → parse/validasi → preview → commit atau batal. Tampilkan nomor baris dan kolom yang gagal. Commit hanya dengan versi preview yang sama dan periksa ulang konflik, izin, serta kuota. Seluruh batch atomik dalam batas ukuran. Ekspor memakai filter, zona, izin field dan waktu data. |

Usulan D-01 untuk stok adalah rata-rata tertimbang bergerak per item/gudang/project dalam PT. Biaya masuk memperbarui rata-rata berdasarkan saldo dan nilai sebelumnya, pengeluaran memakai biaya sebelum mutasi, retur memakai biaya sumber. Simpan nilai persediaan dan residu pembulatan supaya buku stok dan jurnal dapat direkonsiliasi. Cegah stok fisik negatif sesuai OPS-VAL-017. Stok tersedia = fisik − reservasi aktif. Ambang rendah ditetapkan per lokasi dengan fallback item.

AL-28 memakai biaya efektif bahan = (harga beli + ongkir teralokasi − diskon) ÷ hasil bersih dalam satuan dasar. Yield dan waste saling melengkapi jika mendeskripsikan kehilangan yang sama. Total HPP/unit = (bahan + upah + mesin + overhead) ÷ output baik. Harga target = HPP ÷ (1 − margin), markup = (harga − HPP) ÷ HPP. Margin 100% ditolak. BEP unit = pembulatan ke atas biaya tetap ÷ kontribusi unit, dengan kontribusi = harga − biaya variabel. Kontribusi ≤ 0 membuat BEP tidak tercapai. Contoh HPP Rp15.000 dan margin 40% memberi harga Rp25.000, laba Rp10.000/unit, markup 66,7%. What-if beroperasi sebagai skenario dan menyimpan perubahan master hanya lewat perintah terpisah.

## Kas, buku besar, dan analitik

| Peristiwa | Posting ilustratif untuk D-01 |
| --- | --- |
| POS atau faktur | Debit kas/kliring/piutang, kredit pendapatan dan liabilitas pajak. Pada pengeluaran stok debit HPP, kredit persediaan. |
| Terima PO atau bill | Terima fisik debit persediaan dan kredit kliring penerimaan. Bill menutup kliring, mengakui pajak masukan bila berlaku, dan kredit utang. Tangani selisih tagihan sesuai kebijakan. |
| Pembayaran atau transfer | Pelunasan faktur debit kas/kliring, kredit piutang. Bayar vendor debit utang, kredit kas. Transfer kas debit tujuan, kredit asal. |
| Beban atau biaya payout | Debit akun beban/biaya, kredit kas, utang, atau kliring sesuai sumber. Settlement merinci fee/refund/subsidi. Payout terkonfirmasi melewati kas dalam perjalanan sampai dana masuk bank. |
| Gaji | Finalisasi debit beban gaji dan beban perusahaan, kredit utang gaji/pajak/iuran. Potongan kasbon mengurangi piutang karyawan. Pembayaran mengurangi utang gaji. |

AL-30–34 memerlukan jumlah debit = kredit pada tiap jurnal dalam mata uang yang sama, jurnal tertutup versi permanen, periode tertutup menolak posting tanpa proses buka periode yang diaudit, satu jurnal aktif per sumber/jenis/peristiwa. Cocokkan rekening koran berdasarkan rekening, nilai, mata uang, tanggal dan referensi. Jika beberapa kandidat cocok, minta pilihan manual. Baris yang sudah direkonsiliasi tak boleh dicocokkan lagi. Tolak duplikasi unggahan berdasarkan fingerprint.

AL-02/35 menampilkan periode dan cakupan eksplisit. Pendapatan neto = penjualan diakui − diskon − retur pada basis tanggal yang ditetapkan. Pajak yang dipungut sebagai kewajiban dikeluarkan dari pendapatan. Laba kotor = pendapatan neto − HPP terjual. Margin = laba kotor ÷ neto jika neto positif. AOV = neto ÷ jumlah transaksi yang memenuhi definisi. Laba bersih estimasi = laba kotor − beban operasional dalam cakupan. Aging dihitung pada akhir periode dari saldo terbuka dan tanggal jatuh tempo. Pada tanggal acuan, selisih hari ≤ 0 berarti belum lewat jatuh tempo, 1–30 dan >30 adalah dua kelompok tunggakan. Kurangi hanya pembayaran dan koreksi yang sudah berlaku pada tanggal itu. Tampilkan MTD hanya jika rentang MTD disebutkan. KPI dan ekspor menggunakan sumber yang sama. Aturan pengakuan, klasifikasi kanal, pajak, dan neto marketplace perlu keputusan D-01/D-02. Laporan pajak merupakan simulasi berlabel versi tahun dan catatan verifikasi.

## Etalase, kanal, dan operasi

- AL-15/16/17. Publikasi membuat versi CMS tak berubah dengan preview akses terbatas. Checkout membuat order dan reservasi stok/slot dengan kedaluwarsa atomik. Server menghitung harga, ongkir, kapasitas dan metode aktif. Pesanan menunggu verifikasi/bayar → diproses → selesai atau batal/kedaluwarsa. Untuk pickup catat bukti serah. Untuk kirim catat AWB dan tracking. Pembayaran terlambat masuk antrean rekonsiliasi. SPK jasa menjaga jejak penugasan dan penyelesaian. D-04/D-05.
- AL-40. Proyek planning → progress → review → selesai. Kartu Kanban dan tabel memakai data yang sama dengan kontrol versi. Tugas memiliki proyek opsional, assignee, prioritas, jadwal dan tanggal selesai. Sinkronisasi kalender dapat dihentikan per pengguna. Acara privat hanya terlihat sesuai cakupan.
- AL-41/42. Post draf → permintaan persetujuan → terjadwal → diterbitkan/gagal. Waktu jadwal eksplisit. Pengiriman memakai template yang disetujui, izin kontak, opt-out, batas laju, dan log tanpa isi sensitif. Balasan AI berupa saran sampai aturan pengiriman disetujui. SMTP khusus fungsi dapat jatuh ke pengirim default yang dikonfigurasi. Kegagalan kirim tidak membatalkan faktur/penjualan.
- AL-43. Pemetaan unik kanal/akun/SKU. Sinkronisasi masuk melakukan deduplikasi per akun dan ID eksternal, menyimpan status dari provider, lalu mereservasi stok kanonik. Kegagalan mapping masuk antrean manual. Tampilkan SLA berdasarkan timestamp provider, event terlambat tidak memundurkan status terminal. Settlement dan chat memiliki cakupan izin sendiri.
- AL-44. Feed dapat dicari dan dimoderasi. Kapasitas event dipegang atomik selama checkout, tiket diterbitkan setelah verifikasi pembayaran dan satu kali validasi check-in. D-07 menetapkan siapa dapat mengelola komunitas, tiket, pembatalan dan pengembalian.

## SDM, AI, dan paket

- AL-50/51. Roster tanggal khusus mengungguli pola mingguan, shift malam diikat ke tanggal awal. Clock-in/out independen dari shift kasir. Izinkan koreksi beralasan ketika lokasi/kamera tidak tersedia sesuai kebijakan. Simpan proposal, bukti, pemeriksa, dan riwayat. Portal membaca data milik sendiri. Aktivasi biometrik mengikuti D-03.
- AL-52. Batch draf → hitung/review → final → bayar. Satu final per PT/periode/karyawan. Snapshot formula dan input yang sudah disetujui. THP = penghasilan bruto − potongan karyawan. Beban perusahaan dicatat terpisah. Kurangi saldo kasbon tepat satu kali saat finalisasi yang disetujui. Slip privat. D-02/D-03.
- AL-60. Pertanyaan berizin → jawaban dengan sumber data/tanggal atau proposal → keputusan manusia → eksekusi perintah aplikasi → audit. Teks/konten eksternal dianggap data. Persetujuan terikat snapshot, kedaluwarsa dan diperiksa ulang terhadap RBAC dan status. Catat versi model, waktu, kredit dan identitas operasi.
- AL-61. Proyek draf → antre → diproses → selesai/gagal. Reservasi kredit saat enqueue, tangkap debit satu kali saat hasil berhasil, lepaskan saat gagal sesuai kebijakan yang disetujui. Aset privat hingga pengguna menerbitkan/mengekspor.
- AL-07. Paket dan layanan aktif mengikuti entitlement serta periode tagihan. Checkout menyimpan harga server, promo, mata uang, dan batas waktu. Webhook valid memicu aktivasi satu kali. Pakai ledger kuota/kredit dan beri alasan saat limit dicapai. Retensi memisahkan dokumen transaksi, bukti audit, dan log operasional. Pratinjau pemangkasan baca saja. D-07.

## Rincian enam modul

[Accounting](#accounting) · [Sales](#sales) · [Purchase](#purchase) · [Inventory](#inventory) · [Workflow](#workflow) · [Manufacture](#manufacture)

## Accounting

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [DOC-02](../DOC/DOC-02_SRS_Accounting-System-Requirements.md) · [DOC-06](../DOC/DOC-06_ERD_Accounting-Data-Model.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-13](../DOC/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) · [DOC-15](../DOC/DOC-15_DASH_Dashboard-Gap-Analysis.md) · [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md)

**Lingkup.** Satu PT memiliki buku sendiri. COA grup memberi arti yang sama pada kode akun, sedangkan akun posting dan saldo dimiliki setiap PT. Project harus ditugaskan ke PT pada tanggal posting. Laporan BU menjumlahkan project yang boleh dibaca pengguna. Agregasi manajemen belum mencakup eliminasi konsolidasi formal (OQ-FIN-21).

### Dari dokumen ke buku besar

| Tahap | Data dan kontrol | Hasil |
|---|---|---|
| Inisiasi | ACCOUNTING_SETUP mengunci presisi dan metode pembulatan. Siapkan COMPANY, tahun buku, periode, ACCOUNT, COMPANY_DEFAULT_ACCOUNT, Cost Center, project serta rekening. | PT siap setelah semua peran akun wajib terisi. |
| Jurnal | VOUCHER dan VOUCHER_LINE, nomor final dari NUMBERING_SEQUENCE ketika posting. Validasi izin, periode OPEN, akun posting, dimensi dan keseimbangan per project. | Draft → persetujuan bila disyaratkan → POSTED. |
| Posting | Kunci dokumen, periode dan nomor dalam urutan tetap. Satu POSTING_BATCH per efek, GL_ENTRY, ACCOUNT_BALANCE, audit dan histori dalam transaksi yang sama. | Pengulangan aman. Koreksi memakai reversal terkait dokumen asal. |
| AR/AP | SALES_INVOICE dan PURCHASE_INVOICE menjadi sumber piutang dan utang. PAYMENT_ENTRY_REFERENCE mengalokasikan PAYMENT_ENTRY ke faktur. | Pembayaran sebagian menyisakan outstanding. Uang muka pelanggan terpisah di 2120. |
| Bank | GROUP_TREASURY mencocokkan BANK_STATEMENT_LINE dengan mutasi buku melalui BANK_RECON_MATCH. | Status faktur lunas tidak otomatis menandai rekonsiliasi bank. |
| Tutup buku | Cocokkan saldo stok dengan 1150, telusuri barang diterima belum ditagih, utang, piutang, bank, kliring dan transaksi antar-PT. | PERIOD_CLOSE_RUN menyimpan hasil per pemeriksaan. Reopen memerlukan izin dan alasan. |

### Tambahan PM · Kliring, EDC dan pencairan

**Usulan desain.** Satu akun penyedia, PT dan mata uang membentuk satu lingkup rekonsiliasi. Terminal EDC terhubung ke akun penyedia dan lokasi. Rekening tujuan mengacu pada BANK_ACCOUNT milik PT yang sama. Perubahan rekening membatalkan verifikasi lama. Verifikator berbeda dari pengaju. Simpan bukti, waktu, pengguna dan versi rekening.

```mermaid
flowchart TD
    A["Pembayaran terkonfirmasi"] --> B["Masuk piutang kliring"]
    B --> C["Cocokkan settlement dengan transaksi dan EDC"]
    C --> D{"Nilai dan mata uang sesuai?"}
    D -->|Tidak| E["Tahan dan telusuri perbedaan"]
    D -->|Ya| F["Periksa rekening dan persetujuan"]
    F --> G["Kirim pencairan dengan kunci unik"]
    G --> H{"Konfirmasi penyedia?"}
    H -->|Belum| I["Periksa status tanpa menggandakan transfer"]
    H -->|Ya| J["Cocokkan mutasi bank"]
    J --> K["Rekonsiliasi dan tutup batch"]
```

| Peristiwa | Aturan, pencatatan dan pelaku |
|---|---|
| Capture | Simpan satu CLEARING_PAYMENT per transaksi eksternal terverifikasi. Jika piutang sudah dibukukan, debit kliring dan kredit 1120. Jangan mengakui pendapatan dua kali. |
| Settlement | Catat bruto, biaya, refund, penahanan dan koreksi bertanda per baris. Neto = bruto − biaya − refund − penahanan + koreksi. Bandingkan per transaksi sebelum menghitung total batch. Selisih memicu status EXCEPTION. |
| Pencairan | Satu PAYOUT dapat mencakup beberapa batch melalui PAYOUT_ALLOCATION. Kunci saldo tersedia dan batasi alokasi kumulatif. Simpan perubahan status di PAYOUT_EVENT, termasuk gagal dan reversal. |
| Konfirmasi | Ketika penyedia mengonfirmasi pengiriman, pindahkan saldo dari kliring ke kas dalam perjalanan. Pada bank masuk, debit bank dan kredit kas dalam perjalanan. Hubungkan voucher ke baris rekening koran. |
| Bukti | Per penyedia dan mata uang tampilkan saldo awal, penjualan, fee, refund, koreksi, saldo ditahan, pencairan, saldo akhir eksternal, saldo ekspektasi dan selisih. Drill-down hingga ID penyedia, EDC, voucher dan bank. |

**Contoh kontrol dalam rupiah.** Saldo tersedia awal 200.000, bruto 1.000.000, biaya 20.000, refund 50.000, penahanan 10.000, koreksi nol. Neto batch 920.000. Pencairan terkonfirmasi 900.000 menghasilkan saldo tersedia ekspektasi 220.000. Jika laporan penyedia menunjukkan 219.000, selisih aktual dikurangi ekspektasi adalah −1.000. Tahan penutupan dan cari transaksi penyebabnya. Penahanan tetap di subakun tersendiri sampai dilepas. Potongan yang telah dibukukan lewat dokumen asal cukup dicocokkan.

### Akuntansi produksi dan biaya perolehan

| Sumber | Debit | Kredit |
|---|---|---|
| Pemakaian bahan bersih | Barang dalam proses (WIP) | Persediaan bahan |
| Biaya konversi disetujui | WIP | Akun penyerapan tenaga kerja, mesin dan overhead sesuai komponen |
| Hasil samping bernilai | Persediaan hasil samping | WIP |
| Hasil baik diterima | Persediaan barang jadi | WIP |
| Biaya perolehan tambahan | Persediaan tersisa, HPP atau WIP yang sudah memakai barang | Akun penampung biaya perolehan jika tagihan sudah diakui |

Gunakan akun posting terkonfigurasi per PT. Kode baru kliring, WIP, penyerapan dan biaya perolehan menunggu pemetaan Finance. Perbandingan rencana dan aktual di [Manufacture](#manufacture) merupakan analisis biaya. Jangan memposting varians dua kali bila hasil sudah dinilai berdasarkan biaya aktual.

### Uji penerimaan

- **ACC-REF-01** — dua callback identik menghasilkan satu penerimaan. Event terbalik ditahan hingga status penyedia diverifikasi.
- **ACC-REF-02** — rekening berubah setelah approval atau nilai berbeda satu satuan minimum. Sistem memblokir payout dan menunjukkan penyebab tanpa menampilkan nomor penuh.
- **ACC-REF-03** — PT A dan PT B melakukan jurnal berpasangan dalam satu tenant. Jika sisi B gagal, kedua sisi dibatalkan. Pengguna yang hanya berhak di A tidak dapat membuka rincian B.
- **ACC-REF-04** — saldo kliring dan bank cocok, tetapi satu transaksi belum terpetakan. Rekonsiliasi tetap terbuka sampai pengecualian diselesaikan.

Acuan pola pencocokan per pencairan dapat dilihat di [laporan rekonsiliasi payout](https://docs.stripe.com/reports/payout-reconciliation). Pemilihan penyedia dan perlakuan akun tetap mengikuti persetujuan internal.

## Sales

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [DOC-03](../DOC/DOC-03_US_User-Stories-Acceptance-Criteria.md) · [DOC-05](../DOC/DOC-05_PF_Process-Flow-As-Is-To-Be.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-19](../DOC/DOC-19_MDC_Master-Data-Catalog.md) · [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md) · [DOC-22](../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md)

**Tujuan.** Menelusuri pesanan pelanggan sampai penerimaan uang dengan satu sumber untuk kuantitas terkirim, nilai yang ditagih dan saldo piutang. Acuan FD-33, FD-35, FD-41 dan WFT-06. Pemetaan PM mencakup AL-10–18 yang tercantum pada [kontrak](04-kontrak-api.md).

| Urutan | Pemilik dan tabel utama | Validasi dan hasil |
|---|---|---|
| 1. Penawaran | Sales, QUOTATION dan QUOTATION_ITEM | Periksa CUSTOMER, mata uang, daftar harga, UOM, pajak terkonfigurasi, tanggal berlaku dan batas PT. Tidak membentuk GL. |
| 2. Pesanan | Sales, SALES_ORDER dan SALES_ORDER_ITEM | Harga di bawah daftar atau diskon di atas CFG-SL04 meminta persetujuan terpisah. Evaluasi piutang terbuka + komitmen belum tertagih + pesanan baru terhadap limit PT. |
| 3. Pengiriman | Gudang, DELIVERY_NOTE dan DELIVERY_NOTE_ITEM | Cocokkan PT, project dan sisa pesanan, toleransi CFG-SL06, saldo historis, serial dan batch. Buat SLE keluar dan jurnal D 5120 / K 1150 sekali. |
| 4. Penagihan | Accounting, SALES_INVOICE dan SALES_INVOICE_ITEM | Turunkan baris terkirim yang belum ditagih. Jasa dapat langsung dari SO. D 1120 / K pendapatan 4130 atau 4110 dan pajak 2130 bila berlaku. |
| 5. Pelunasan | Accounting, PAYMENT_ENTRY dan PAYMENT_ENTRY_REFERENCE | Alokasikan sampai saldo terbuka. Pembayaran EDC masuk kliring. Rekonsiliasi mengikuti [Accounting](#accounting). |
| 6. Retur | Sales, gudang dan Accounting | Rujuk DN/SI asal. Maksimum kuantitas asal dikurangi retur terdahulu. Balik stok dengan biaya sumber dan koreksi nilai faktur melalui nota kredit. |

**Aturan transaksi.** Kunci baris sumber saat menyimpan dokumen parsial. Jalur SI pembaruan stok langsung hanya dipakai bila konfigurasi mengizinkan dan tidak ada DN untuk kuantitas yang sama. Menutup sisa pesanan perlu alasan. Pembatalan harus menyelesaikan dokumen turunan dahulu.

### Tambahan PM · POS, kanal daring dan jasa

| Kasus | Jembatan ke modul inti | Kontrol |
|---|---|---|
| POS | POS_SHIFT → POS_ORDER → baris, tender dan SI. Pembayaran tunai, EDC dan piutang dapat digabung. | Satu shift aktif per register, hitung kas seharusnya = awal + tunai masuk − keluar − refund tunai. Pencetakan ulang tidak mengulangi transaksi. |
| Pesanan daring | CHANNEL_ORDER memetakan nomor kanal ke SO lokal, SHIPMENT merujuk DN. | Deduplikasi per kanal dan akun. Produk dan cabang dipetakan sebelum reservasi. Status publik memakai token terbatas. |
| Booking atau jasa | SERVICE_BOOKING mencatat slot, pihak dan project. Setelah layanan selesai, tagih jasa melalui SI. | Cegah benturan slot. Uang muka dipisahkan dari pendapatan. Aturan PPJB dan pengakuan pendapatan tetap menunggu OQ-FIN-06/07. |
| Voucher promosi | PROMOTION_REDEMPTION menautkan kode promo ke pesanan. | Pembatasan masa berlaku dan penebusan. Voucher promosi berbeda dari VOUCHER jurnal. |

### Contoh uji dan laporan

Pesanan 10 unit dikirim 6 lalu 4. Setelah faktur pertama 5 unit, tersedia 5 unit untuk penagihan. Retur 2 dari pengiriman kedua menyisakan 3 unit terkirim belum ditagih jika keduanya belum difakturkan. Kuantitas retur ketiga tidak boleh melampaui sisa dokumen asal.

- **SL-REF-01** — dua pengiriman bersamaan memperebutkan sisa 4. Hanya transaksi yang masih memenuhi sisa dan toleransi dapat berhasil.
- **SL-REF-02** — replay checkout yang responsnya hilang mengembalikan orderId dan receiptId yang sama tanpa jurnal kedua.
- **SL-REF-03** — pengguna cabang terbatas tidak melihat margin, piutang atau ekspor cabang lain. Laporan menghubungkan SO terbuka, terkirim belum ditagih, margin dan umur piutang dengan dokumen asal.

## Purchase

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [DOC-05](../DOC/DOC-05_PF_Process-Flow-As-Is-To-Be.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-19](../DOC/DOC-19_MDC_Master-Data-Catalog.md) · [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md) · [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md) · [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md)

**Tujuan.** Hubungkan permintaan, komitmen pembelian, penerimaan fisik, tagihan dan pelunasan tanpa menggandakan stok atau beban. Acuan FD-33, FD-36–37, FD-41, AL-24/25/26 serta WFT-02–05.

### Alur pengadaan

| Dokumen | Pemeriksaan | Dampak setelah sah |
|---|---|---|
| MATERIAL_REQUEST dan baris | PT, project, kebutuhan, waktu dan pemohon. Otorisasi sesuai CFG-PU02. | Kebutuhan terbuka. Belum ada jurnal. |
| SUPPLIER_QUOTATION | Bandingkan harga bersih, UOM, jadwal, syarat bayar, status pemasok dan biaya sampai gudang. | Rekomendasi pemasok dengan alasan. |
| PURCHASE_ORDER dan baris | Verifikasi MR bila diwajibkan, pemeriksa berbeda dari pengaju, dua tingkat sesuai parameter. | Komitmen dan sisa penerimaan, tanpa GL. |
| PURCHASE_RECEIPT | Cocokkan sisa PO, toleransi, gudang, batch, foto bukti, jumlah diterima dan ditolak. | Stok D 1150 / K 2150. Aset memenuhi ambang D 1210 / K 2155. |
| PURCHASE_INVOICE | Cocokkan PO, baris penerimaan dan invoice. Cegah duplikasi nomor pemasok. Petugas verifikasi berbeda dari penginput. | D penampung 2150 atau 2155, D pajak masukan yang sesuai, K utang 2110. |
| PAYMENT_ENTRY | Periksa supplier hold, rekening, jatuh tempo, uang muka dan sisa utang. | D utang / K kas atau bank, alokasi per faktur. Rekonsiliasi terpisah. |

**Pengecualian.** Belanja langsung di bawah atau tepat pada ambang CFG-PU02 memerlukan bukti dan persetujuan terpisah. Pada approval, PI dengan `is_direct_purchase` mencatat dampak sekali. Kas kecil mengkredit 1111. Uang pribadi mengkredit 2160 dan dilunasi melalui Payment Entry. Batalkan dokumen turunan sebelum sumbernya. Retur merujuk jumlah serta biaya asal dan memerlukan koreksi faktur bila tertagih.

### Tambahan PM · Landed Cost Voucher

**Usulan pengayaan biaya persediaan.** Simpan satu LANDED_COST_VOUCHER, rincian biaya dan alokasi ke PURCHASE_RECEIPT_ITEM. Kelompokkan per PT dan mata uang. Pilih dasar nilai, kuantitas dalam satuan sebanding, berat atau volume dengan sumber ukuran yang sah. Hanya masukkan komponen yang disetujui Accounting untuk dikapitalisasi. Pisahkan pajak yang dapat dikreditkan dan biaya yang sudah masuk harga barang.

1. Verifikasi bukti pengiriman, asuransi, bea atau biaya terkait. Cegah penggunaan ulang bagian tagihan yang sama. Simpan versi formula dan sumber.
2. Hitung alokasi baris = biaya valid × bobot baris / total bobot. Tolak penyebut nol. Berikan sisa pembulatan ke baris berbobot terbesar, dengan ID terkecil sebagai pemecah seri.
3. Kunci penerimaan dan lapisan terkait. Telusuri komponen yang masih tersimpan, sudah dijual atau masuk produksi. Alokasikan ke persediaan, HPP atau WIP sesuai pemakaian. Periode tertutup memerlukan penyesuaian di periode terbuka sesuai keputusan Controller.
4. Catat perubahan nilai tanpa menambah kuantitas. Buat voucher, jejak sumber dan permintaan repost bila diperlukan. Jika tagihan ongkir sudah diakui, bersihkan penampungnya tanpa membentuk utang baru.

| Contoh | Barang A | Barang B | Total |
|---|---:|---:|---:|
| Nilai pembelian | 600.000 | 400.000 | 1.000.000 |
| Bobot nilai | 60% | 40% | 100% |
| Biaya tambahan | 72.000 | 48.000 | 120.000 |
| Biaya perolehan | 672.000 | 448.000 | 1.120.000 |

Jika seperempat A sudah terjual dengan biaya seragam dan seluruh B tersimpan, alokasi tambahan menjadi 18.000 ke HPP dan 102.000 ke persediaan. Hasil 120.000 harus sama dengan total bukti.

### Uji penerimaan

- **PU-REF-01** — PO 10, PR 6, PI 7 dengan toleransi nol ditolak. PI 6 mengosongkan penampung untuk enam unit, sisa PO empat unit.
- **PU-REF-02** — pengaju mencoba memverifikasi PI sendiri. Sistem menolak dan mencatat audit tanpa posting.
- **PU-REF-03** — nilai alokasi tidak sama dengan biaya sumber atau sumber ganda. Posting ditahan. Laporan menampilkan komitmen, GRNI, jatuh tempo dan HPP per penerimaan.

Acuan pembanding untuk distribusi biaya pembelian adalah [Landed Cost Voucher ERPNext](https://docs.frappe.io/erpnext/landed-cost-voucher). Kebijakan pembebanan dan daftar akun memerlukan persetujuan Accounting.

## Inventory

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [DOC-06](../DOC/DOC-06_ERD_Accounting-Data-Model.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-19](../DOC/DOC-19_MDC_Master-Data-Catalog.md) · [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md)

**Batas data.** ITEM, ITEM_GROUP dan UOM adalah master grup dengan pembatasan PT bila diperlukan. Satu WAREHOUSE dimiliki satu PT. Kunci saldo dan valuasi adalah item, gudang dan project. Batch dan nomor seri memberikan ketertelusuran di dalam kunci tersebut. Acuan BR-OPS-004, FD-34 dan FD-38–41, AL-20/21/22/23.

| Operasi | Dokumen dan kontrol | Dampak |
|---|---|---|
| Saldo awal | STOCK_RECONCILIATION jenis Opening, hanya untuk kunci baru | D 1150 / K 3900. Hindari impor kedua melalui pembukaan GL. |
| Penerimaan dan pengeluaran | PR, DN atau STOCK_ENTRY dengan alasan dan tanggal bisnis | Buat STOCK_LEDGER_ENTRY (SLE) dan perbarui STOCK_BALANCE. Validasi periode dan satuan stok. |
| Transfer internal | Gudang asal dan tujuan berbeda, PT sama, project sama | Dua sisi SLE. Jurnal diperlukan bila akun gudang berbeda. |
| Antar-project | Satu PT, dua project sah | Akun 1190 mempertahankan keseimbangan masing-masing project dan nol pada PT. |
| Antar-PT | Satu tenant, pasangan DN dan PR pada harga pokok | Ref antar-PT sama, 1130/2140. Keduanya berhasil atau keduanya dibatalkan. |
| Opname | Ambil snapshot, bekukan jika CFG-ST05 aktif, catat hitung dan alasan. Penyetuju berbeda dari penghitung. | Selisih ke 5230 atau akun alasan yang disetujui. Buka kembali gudang setelah penyelesaian. |
| Koreksi | Reversal mengacu transaksi asal. Repost dihitung berurutan per kunci. | Fakta SLE tidak ditimpa. Selisih nilai dicatat sebagai penyesuaian dan direkonsiliasi ke GL. |

### Transfer bertahap dan ketertelusuran

**Usulan untuk ship dan receive.** Gunakan STOCK_TRANSFER dan STOCK_TRANSFER_ITEM sebagai pengendali pengiriman. Setiap pengiriman memakai STOCK_ENTRY dari gudang asal ke gudang transit PT. Setiap penerimaan memindahkan sebagian atau seluruh kuantitas dari transit ke tujuan. Simpan STOCK_TRANSFER_RECEIPT untuk tiap penerimaan. Jumlah diterima ditambah kerusakan yang sudah disetujui tidak boleh melebihi jumlah dikirim. Catat alasan, bukti dan pemeriksa atas selisih. Gunakan jalur DN/PR khusus untuk antar-PT.

| Kontrol | Implementasi yang diharapkan |
|---|---|
| Lot dan kedaluwarsa | ITEM.has_batch_no mengharuskan BATCH. Periksa item, tanggal pembuatan, expiry dan status. Saran FEFO untuk pengambilan mengikuti kebijakan CFG-ST06. |
| Harga pokok | Rata-rata bergerak sebagai default. FIFO ditentukan per item sebelum transaksi pertama. FEFO menentukan pemilihan fisik. Metode valuasi menentukan nilai keluar. |
| Konkurensi | Kunci saldo dalam urutan konsisten. Cek saldo sekarang dan saldo setelah transaksi mundur tanggal. Cegah saldo negatif sesuai CFG-ST02. |
| Produksi | Issue bersih, pengembalian, sisa dan hasil berelasi ke baris SPKP. Tampilkan jejak batch bahan → operasi → batch jadi → DN. |
| Penutupan | Rekonsiliasi nilai subledger ke GL per PT, akun dan project. Pisahkan stok transit dan WIP. Jangan mengakui WIP yang sama dua kali. |

### Contoh uji

- **ST-REF-01** — awal 10 × 10.000 ditambah 5 × 16.000 menghasilkan 15 unit bernilai 180.000. Moving average 12.000. Keluar 4 bernilai 48.000, sisa 11 bernilai 132.000. FIFO untuk data yang sama menyisakan 140.000.
- **ST-REF-02** — kirim 10, terima 7 lalu 3. Status PARTIAL lalu RECEIVED. Pengulangan transaksi 7 dengan kunci sama tidak mengurangi stok transit lagi.
- **ST-REF-03** — ketika opname membekukan gudang, tolak DN, PR, transfer dan issue manufaktur. Bila GL menolak posting, saldo dan SLE tidak berubah.
- **ST-REF-04** — batch bahan terindikasi masalah. Daftarkan seluruh lot hasil dan pengiriman yang terdampak tanpa menyertakan PT di luar scope.

## Workflow

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [DOC-03](../DOC/DOC-03_US_User-Stories-Acceptance-Criteria.md) · [DOC-07](../DOC/DOC-07_DIAG_System-Diagrams.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-11](../DOC/DOC-11_SOP_User-Manual.md) · [DOC-22](../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md) · [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md) · [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md)

**Status.** FD-09, APPROVAL_RULE, APPROVAL_REQUEST, APPROVAL_ACTION dan DOCUMENT_APPROVAL adalah acuan awal. Mesin lintas modul DOC-24 masih berupa usulan. Satu jenis dokumen hanya boleh memiliki satu mesin pengambil keputusan aktif pada waktu yang sama.

### Aturan transisi

1. Pilih versi ACTIVE untuk jenis dokumen dan PT. Bila tidak tersedia, gunakan aturan grup yang sah. Jika dokumen wajib approval tidak memiliki definisi, hentikan pengajuan. Simpan workflow_id dan parameter ambang saat submit.
2. Buat WORKFLOW_INSTANCE dan WORKFLOW_TASK. Isi transaksi terkunci selama menunggu. Pengguna hanya melihat tugas dengan peran, izin aksi dan scope PT, project atau BU yang cocok.
3. Saat keputusan diterima, verifikasi versi dokumen, status tugas, delegasi dan hak aktif. Identitas pengguna asli dan pemberi delegasi tidak boleh melewati pemisahan tugas.
4. Evaluasi syarat terstruktur dari daftar field dan operator yang diizinkan. Jangan mengeksekusi ekspresi bebas. Tolak transisi ambigu. Catat setiap keputusan, aktor, peran, versi, alasan, waktu dan nilai syarat.
5. Layanan pemilik melakukan validasi akhir, penomoran, efek stok atau jurnal. Perubahan domain, tugas, histori dan outbox lokal berada dalam satu transaksi. Efek eksternal seperti pencairan baru dikirim setelah commit.

| Tindakan | Transisi fungsional | Kondisi |
|---|---|---|
| Ajukan | Draft → menunggu | Isi lengkap, scope valid, calon penyetuju tersedia. |
| Setujui | Menunggu → tingkat berikut atau selesai | Bukan pengaju. Pada PO bertingkat, satu orang tidak menyetujui dua tingkat. |
| Kembalikan | Menunggu → Draft | Alasan wajib. Tutup tugas lama. Perubahan isi memerlukan pengajuan ulang. |
| Tolak | Menunggu → ditolak | Alasan dan keputusan tetap dapat dilacak. Tidak ada efek ke GL, stok atau payout. |
| Batalkan | Sesuai status domain | Dokumen terposting memakai pembalik melalui layanan domain. |
| Terbitkan versi | Draft → ACTIVE, versi lama menjadi SUPERSEDED | Simulasikan semua jalur. Instance berjalan tetap pada versi lama. |

### Matriks dokumen

| Ref | Dokumen | Pemeriksaan dan hasil |
|---|---|---|
| WFT-01 | Voucher | Per tipe, nominal, pemisahan pembuat dan penyetuju. Auto-post hanya jika diizinkan. |
| WFT-02 / 03 | MR / PO | Periksa ambang CFG-PU02 dan CFG-PU07. Pisahkan pengaju dan pemeriksa. |
| WFT-04 / 05 | PI / belanja langsung | Verifikasi Accounting atau approval bukti belanja sesuai jenis. |
| WFT-06 / 07 | SO / opname | Otorisasi harga dan kredit, atau selisih stok oleh pihak selain penghitung. |
| Usulan PM | Rekening dan payout | Perubahan rekening membatalkan verifikasi. Pisahkan pemohon, verifikator dan eksekutor bila diwajibkan kebijakan. |
| Usulan PM | BOM, SPKP, biaya tambahan | Setujui revisi efektif dan batas biaya sebelum release. Perubahan material setelah release perlu persetujuan revisi. |

**Migrasi yang disarankan.** Inventarisasi jenis dokumen, rule lama dan tugas terbuka. Bandingkan keputusan simulasi dengan hasil lama, pindahkan per jenis dan PT, biarkan tugas berjalan selesai di mesin asal. Bila implementasi baru gagal, tahan pengajuan baru pada lingkup tersebut sampai konsisten. Jangan membuat approval, notifikasi, SLE atau voucher kedua. Sembilan tabel usulan DOC-24 dirinci di [kamus](03-arsitektur-dan-data.md#kamus-entitas-doc).

### Uji penerimaan

- **WF-REF-01** — DBO mengajukan sebagai staf lalu berganti role. Sistem tetap menolak persetujuan sendiri selama OQ-FIN-34 ditahan. Delegasi tidak boleh mengubah hasil.
- **WF-REF-02** — dua approver memproses versi yang sama. Hanya keputusan pertama diterima, aksi kedua mendapat 409, dan hanya ada satu pengaruh finansial.
- **WF-REF-03** — salah satu validasi domain gagal saat approval terakhir. Tidak ada jurnal parsial, tugas tidak hilang dan retry aman.
- **WF-REF-04** — pengingat terjadwal saat tenant disuspensi tidak menjalankan kueri bisnis. Pantau waktu tunggu, eskalasi, delegasi dan pengecualian per PT.

## Manufacture

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [DOC-06](../DOC/DOC-06_ERD_Accounting-Data-Model.md) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-18](../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md) · [DOC-19](../DOC/DOC-19_MDC_Master-Data-Catalog.md) · [DOC-20](../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md) · [DOC-24](../DOC/DOC-24_WFL_Workflow-Module-Design.md)

**Tambahan PM untuk ditinjau.** SPKP dipakai sebagai identitas perintah produksi. Istilah internal lengkap, ambang varians, sumber tarif dan peran persetujuan perlu pengesahan pemilik proses. Struktur berikut memakai master ITEM, UOM, WAREHOUSE, BATCH, ORG_UNIT dan akun yang sudah ada.

### Alur produksi

```mermaid
flowchart TD
    A["Setujui BOM, routing dan tarif jam"] --> B["Bekukan acuan biaya awal project"]
    B --> C["Buat SPKP, jadwal dan target"]
    C --> D["Reservasi dan keluarkan bahan"]
    D --> E["Catat operasi, waktu dan WIP"]
    E --> F{"Hasil diperiksa?"}
    F -->|Perbaiki| E
    F -->|Sesuai| G["Terima lot hasil dan catat scrap"]
    G --> H{"Masih ada pekerjaan?"}
    H -->|Ya| E
    H -->|Tidak| I["Rekonsiliasi WIP, HPP dan varians"]
```

| Tahap | Informasi yang wajib tersedia | Penanggung jawab yang diusulkan |
|---|---|---|
| Acuan awal project | PT, project, produk, revisi BOM, kuantitas standar, tarif efektif, basis biaya, waktu, tanggal berlaku dan penyetuju | Planner dan Cost Controller |
| Rencana SPKP | Produk, target positif, UOM, prioritas, waktu mulai dan selesai, gudang bahan, WIP dan hasil, batch rencana, operasi dan instruksi | Production Planner |
| Release | BOM approved dan berlaku, tanpa siklus, kebutuhan bahan terkonversi, kapasitas stasiun tersedia, periode terbuka dan PT valid | Production Manager |
| Issue dan return | Nomor SPKP, bahan, lot atau serial, kuantitas aktual, biaya dari SLE, asal dan tujuan | Petugas gudang |
| Operasi | JOB_CARD per langkah. Operator, mesin, mulai dan selesai, jeda, jam dibebankan, hasil, reject, pengerjaan ulang serta bukti | Operator dan supervisor |
| Hasil | Kuantitas baik, cacat, hasil samping, scrap, lot, tanggal produksi, kedaluwarsa, gudang penerima dan persetujuan pemeriksaan | Quality dan gudang |
| Penutupan | Kuantitas diselesaikan, alasan kekurangan atau kelebihan, sisa bahan, rekonsiliasi WIP, biaya aktual, HPP per unit dan varians | Production Manager serta Accounting |

**Status.** DRAFT → RELEASED → IN_PROGRESS → PARTIAL → COMPLETED → CLOSED. Produksi satu tahap boleh langsung COMPLETED. HOLD menghentikan transaksi berikutnya sampai alasan terselesaikan. Setelah issue, pembatalan memerlukan pembalik terkait, alasan dan pemeriksaan periode. Hasil yang belum lolos mutu tidak menambah stok siap jual.

### Tiga perhitungan biaya

| Komponen | Rumus dan sumber |
|---|---|
| BOM costing | Kebutuhan bahan bersih per batch × tarif bahan efektif, ditambah jam standar tenaga kerja dan mesin × tarif masing-masing, ditambah overhead, dikurangi nilai scrap yang dapat dipulihkan. Bagi dengan hasil baik standar. |
| Biaya perolehan | Harga penerimaan dan bagian biaya yang dikapitalisasi dari [Landed Cost Voucher](#purchase). Tarif bahan yang sudah memuat biaya ini tidak ditambah lagi. |
| Aktual SPKP | Nilai issue dikurangi return dari SLE, ditambah jam aktual disetujui × tarif yang dikunci, overhead aktual dan biaya tambahan yang disetujui, dikurangi nilai pulih hasil samping dan scrap. |
| HPP selesai | WIP awal + biaya aktual bersih periode − WIP akhir. Bagi dengan hasil baik yang telah diterima. Bila hasil nol, jangan membagi. Biaya tetap ditelusuri sebagai WIP atau kerugian sesuai keputusan Accounting. |
| Varians | Biaya hasil selesai aktual − biaya standar per unit × hasil baik aktual. Tampilkan juga selisih hasil aktual terhadap target dan selisih tarif, pemakaian, jam serta overhead. |

**Tarif dan jam.** Simpan waktu kejadian sebagai timestamp dengan zona waktu dan gunakan zona lokal untuk tanggal produksi. Jam bersih = (detik selesai − detik mulai − detik jeda) / 3.600. Simpan detik dan tarif per jam, bulatkan nilai sesuai ACCOUNTING_SETUP. Pisahkan jam orang dan jam mesin. Cegah jadwal tumpang tindih untuk sumber daya eksklusif. Jam setup dihitung sekali per batch. Satu tarif gabungan tidak boleh ditambah lagi oleh komponen yang sudah tercakup.

**Produksi parsial.** Bedakan bahan yang baru dipindahkan ke gudang transit dari bahan yang benar-benar dipakai. Biaya dipindahkan ke WIP saat pemakaian, lalu ke barang jadi saat hasil diterima. Alokasikan biaya berdasarkan unit ekuivalen atau bobot yang disetujui untuk keluaran majemuk. Jumlah alokasi dan sisa WIP harus sama dengan biaya yang tersedia. Pisahkan selisih pembulatan dan koreksi hasil lama dengan dokumen penyesuaian.

### Contoh acuan dan realisasi satu SPKP

Contoh rupiah tanpa WIP awal atau akhir. Target 100 unit, hasil baik 96. Hanya satu keluaran utama. Angka berikut merupakan data uji.

| Komponen | Acuan awal | Aktual |
|---|---:|---:|
| Bahan | 50 kg × 20.000 = 1.000.000 | 52 kg × 20.000 = 1.040.000 |
| Tenaga kerja | 8 jam × 30.000 = 240.000 | 9 jam × 30.000 = 270.000 |
| Mesin | 4 jam × 50.000 = 200.000 | 4 jam × 50.000 = 200.000 |
| Overhead | 100.000 | 110.000 |
| Dikurangi nilai pulih | (40.000) | (20.000) |
| **Total** | **1.500.000** | **1.600.000** |
| **Biaya per unit baik** | **15.000** | **16.666,67** |

Biaya standar untuk 96 unit adalah 1.440.000. Selisih terhadap standar pada volume yang sama adalah **160.000 di atas standar**. Selisih terhadap anggaran awal adalah 100.000. Angka per unit ditampilkan dua desimal. Alokasi stok memakai presisi internal dan menutup sisa pembulatan ke total 1.600.000.

### Kalkulator dan bukti penerimaan

Simpan simulasi dalam COST_SCENARIO dan COST_CALCULATION. Mode simulasi tidak membuat SLE atau GL. Setelah disetujui, kunci versi acuan PROJECT_COST_BASELINE. Perubahan tarif, revisi BOM atau pergantian project menghasilkan versi berikutnya. Laporan membandingkan acuan awal, proyeksi dan realisasi per SPKP dengan tautan ke issue, kartu kerja, hasil dan voucher.

- **MF-REF-01** — siklus BOM, waktu negatif, jam ganda, lot kedaluwarsa yang diblokir, atau gudang lintas PT menggagalkan transaksi.
- **MF-REF-02** — penerimaan parsial dua kali harus menyisakan WIP yang dapat ditelusuri. Replay satu penerimaan tidak boleh menambah stok dua kali.
- **MF-REF-03** — pembebanan 90 menit tenaga kerja pada 30.000 per jam menghasilkan 45.000. Perubahan tarif sesudah release tidak mengubah acuan sebelumnya.
- **MF-REF-04** — selisih WIP tanpa penjelasan menghalangi penutupan. Uji penelusuran batch bahan hingga batch jadi dan dokumen penjualan.

Pola pembanding di ERPNext meliputi [BOM](https://docs.frappe.io/erpnext/bill-of-materials), [Work Order](https://docs.frappe.io/erpnext/work-order) dan [Job Card](https://docs.frappe.io/erpnext/job-card). Rumus, kontrol dan kode tabel di sini adalah rancangan untuk proyek ini.

---

[Sebelumnya](01-katalog-fitur.md) · [Indeks](README.md) · [Berikutnya](03-arsitektur-dan-data.md)
