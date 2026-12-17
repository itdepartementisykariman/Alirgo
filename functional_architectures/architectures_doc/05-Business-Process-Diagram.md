# Proses bisnis dan pencatatan

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Proses target** · Kode akun di bawah adalah contoh untuk dikonfirmasi melalui D-01 PM. Mesin DOC-24, transit bertahap, produksi, biaya tambahan dan pencairan berstatus usulan.

## Pengadaan sampai pembayaran

```mermaid
flowchart TD
    A["MR dan perbandingan pemasok"] --> B{"PO disetujui?"}
    B -->|Tidak| C["Kembalikan dengan alasan"]
    B -->|Ya| D["PR atas barang diterima"]
    D --> E{"Masih ada sisa PO?"}
    E -->|Ya| F["Tunggu pengiriman berikut"]
    F --> D
    E -->|Tidak| G["Penerimaan lengkap"]
    D --> H{"PI cocok per baris?"}
    H -->|Tidak| I["Tahan dan telusuri selisih"]
    H -->|Ya| J["Akui utang dan bersihkan kliring"]
    J --> K["Alokasikan PE lalu cocokkan bank"]
```

Penerimaan dan penagihan dapat berjalan parsial. PI untuk enam unit tidak perlu menunggu sisa empat jika PR enam unit sah. Verifikator PI berbeda dari penginput. Uji pada [skenario lintas modul](14-Testing-and-Acceptance-Criteria.md#skenario-lintas-modul).

| Dokumen | Validasi | Dampak |
| --- | --- | --- |
| MATERIAL_REQUEST dan baris | PT, project, kebutuhan, waktu dan pemohon. Otorisasi sesuai CFG-PU02. | Kebutuhan terbuka. Belum ada jurnal. |
| SUPPLIER_QUOTATION | Bandingkan harga bersih, UOM, jadwal, syarat bayar, status pemasok dan biaya sampai gudang. | Rekomendasi pemasok dengan alasan. |
| PURCHASE_ORDER dan baris | Verifikasi MR bila diwajibkan, pemeriksa berbeda dari pengaju, dua tingkat sesuai parameter. | Komitmen dan sisa penerimaan, tanpa GL. |
| PURCHASE_RECEIPT | Cocokkan sisa PO, toleransi, gudang, batch, foto bukti, jumlah diterima dan ditolak. | Stok D 1150 / K 2150. Aset memenuhi ambang D 1210 / K 2155. |
| PURCHASE_INVOICE | Cocokkan PO, baris penerimaan dan invoice. Cegah duplikasi nomor pemasok. Petugas verifikasi berbeda dari penginput. | D penampung 2150 atau 2155, D pajak masukan yang sesuai, K utang 2110. |
| PAYMENT_ENTRY | Periksa supplier hold, rekening, jatuh tempo, uang muka dan sisa utang. | D utang / K kas atau bank, alokasi per faktur. Rekonsiliasi terpisah. |

**Belanja langsung.** Di bawah atau tepat pada ambang CFG-PU02, wajibkan bukti dan persetujuan terpisah. PI langsung memakai `is_direct_purchase`. Kas kecil mengkredit 1111, dana pribadi mengkredit 2160 lalu dilunasi melalui PE. Untuk stok, usulan beli cepat mengoordinasikan PR, PI dan PE tunai bila relevan. Kegagalan PE menggagalkan seluruh efek lokal perintah tersebut. Satu bukti hanya satu jalur. PO dari pelanggan B2B masuk jalur SO.

**Usulan biaya perolehan.** Periksa bukti, PT dan mata uang. Keluarkan pajak yang dapat dikreditkan dan biaya yang sudah diperhitungkan. Alokasi proporsional terhadap nilai, kuantitas sebanding, berat atau volume. Tolak bobot total nol. Usulan residu menuju bobot terbesar lalu ID terkecil. Ongkir 120.000 untuk nilai 600.000 dan 400.000 memberi bagian 72.000 dan 48.000. Jika seperempat barang pertama terjual, tambahan HPP 18.000 dan persediaan 102.000. Tidak ada tambahan kuantitas atau utang kedua. Telusuri WIP bila barang telah dipakai produksi.

## Penjualan sampai penerimaan kas

```mermaid
flowchart TD
    A["Penawaran berlaku atau SO langsung"] --> B{"Harga dan kredit lolos?"}
    B -->|Tidak| C["Otorisasi pengecualian"]
    C -->|Disetujui| D["SO terkonfirmasi"]
    B -->|Ya| D
    D -->|Barang| E["DN parsial atau penuh"]
    D -->|Jasa terpenuhi| F["SI di Accounting"]
    E -->|Belum ditagih| F
    F --> G["PE parsial atau penuh"]
    E --> H["Retur terhadap sumber"]
    F --> H
    H --> I["Periksa kondisi dan koreksi nilai"]
```

| Tahap | Pemilik | Kontrol |
| --- | --- | --- |
| 1. Penawaran | Sales, QUOTATION dan QUOTATION_ITEM | Periksa CUSTOMER, mata uang, daftar harga, UOM, pajak terkonfigurasi, tanggal berlaku dan batas PT. Tidak membentuk GL. |
| 2. Pesanan | Sales, SALES_ORDER dan SALES_ORDER_ITEM | Harga di bawah daftar atau diskon di atas CFG-SL04 meminta persetujuan terpisah. Evaluasi piutang terbuka + komitmen belum tertagih + pesanan baru terhadap limit PT. |
| 3. Pengiriman | Gudang, DELIVERY_NOTE dan DELIVERY_NOTE_ITEM | Cocokkan PT, project dan sisa pesanan, toleransi CFG-SL06, saldo historis, serial dan batch. Buat SLE keluar dan jurnal D 5120 / K 1150 sekali. |
| 4. Penagihan | Accounting, SALES_INVOICE dan SALES_INVOICE_ITEM | Turunkan baris terkirim yang belum ditagih. Jasa dapat langsung dari SO. D 1120 / K pendapatan 4130 atau 4110 dan pajak 2130 bila berlaku. |
| 5. Pelunasan | Accounting, PAYMENT_ENTRY dan PAYMENT_ENTRY_REFERENCE | Alokasikan sampai saldo terbuka. Pembayaran EDC masuk kliring. Rekonsiliasi mengikuti [Accounting](#accounting-kliring-dan-tutup-buku). |
| 6. Retur | Sales, gudang dan Accounting | Rujuk DN/SI asal. Maksimum kuantitas asal dikurangi retur terdahulu. Balik stok dengan biaya sumber dan koreksi nilai faktur melalui nota kredit. |

Hitung eksposur kredit dari piutang terbuka, komitmen belum ditagih dan pesanan baru. Batasi kirim dan retur kumulatif terhadap saldo sumber yang dikunci. SO 10 dikirim 6 lalu 4 dan ditagih 5 menyisakan 5 belum ditagih. Retur 2 dari bagian belum tertagih menyisakan 3. Barang layak kembali dengan biaya asal. Barang rusak mengikuti lokasi dan akun yang diizinkan. Kompensasi menggunakan snapshot diskon, pajak dan biaya. Refund eksternal menunggu konfirmasi.

## Kasir, etalase dan jasa

```mermaid
flowchart TD
    A["Buka satu shift per register"] --> B["Keranjang dan harga server"]
    B -->|Tahan| C["Simpan versi keranjang"]
    C -->|Pulihkan| B
    B --> D{"Metode bayar?"}
    D -->|Tunai| F["Posting satu kali"]
    D -->|QRIS atau EDC| E["Verifikasi pembayaran"]
    E -->|Sah| F
    E -->|Belum pasti| G["Periksa status"]
    D -->|Piutang| H["Pelanggan dan jatuh tempo"]
    H --> F
    F --> I["Cetak atau cetak ulang"]
    F --> J["Hitung fisik dan tutup shift"]
```

- **AL-10/11/12** · Tender dapat digabung. Kas ekspektasi = modal + penjualan tunai − refund tunai + kas masuk − kas keluar. Buka angka ini setelah hitung fisik. Pindah meja mempertahankan tiket per baris. Gangguan printer tidak menagih ulang.
- **AL-15/16/43** · Publikasikan revisi CMS yang tidak berubah. Petakan SKU dan lokasi, hitung harga serta tarif belum kedaluwarsa, reservasi stok sekali, verifikasi pembayaran dan tautkan satu SO lokal. Pickup memerlukan bukti serah, pengiriman memerlukan DN dan pelacakan AWB. Tahan pembayaran terlambat dan event yang tak dapat dipetakan.
- **AL-17/18** · Kunci kapasitas slot saat booking. SPK jasa memerlukan bukti selesai sebelum SI. Uang muka pelanggan berada terpisah di 2120. Pemakaian voucher promosi dan penjualan bersifat atomik. Balik poin sesuai kebijakan saat retur.

## Persediaan dan opname

```mermaid
flowchart TD
    A["Permintaan transfer"] --> B{"PT sama?"}
    B -->|Tidak| C["Pasangkan DN dan PR pada harga pokok"]
    C --> D{"Kedua sisi valid?"}
    D -->|Tidak| E["Batalkan kedua sisi"]
    D -->|Ya| F["Satu commit antar-PT"]
    B -->|Ya| G["Pindahkan asal ke transit"]
    G --> H["Terima kuantitas terverifikasi"]
    H --> I{"Masih ada sisa?"}
    I -->|Ya| J["Tahan sisa dan periksa bukti"]
    J -->|Penerimaan lanjut| H
    I -->|Tidak| K["Tutup transfer"]
```

| Operasi | Dokumen dan pemeriksaan | Efek |
| --- | --- | --- |
| Saldo awal | STOCK_RECONCILIATION jenis Opening, hanya untuk kunci baru | D 1150 / K 3900. Hindari impor kedua melalui pembukaan GL. |
| Penerimaan dan pengeluaran | PR, DN atau STOCK_ENTRY dengan alasan dan tanggal bisnis | Buat STOCK_LEDGER_ENTRY (SLE) dan perbarui STOCK_BALANCE. Validasi periode dan satuan stok. |
| Transfer internal | Gudang asal dan tujuan berbeda, PT sama, project sama | Dua sisi SLE. Jurnal diperlukan bila akun gudang berbeda. |
| Antar-project | Satu PT, dua project sah | Akun 1190 mempertahankan keseimbangan masing-masing project dan nol pada PT. |
| Antar-PT | Satu tenant, pasangan DN dan PR pada harga pokok | Ref antar-PT sama, 1130/2140. Keduanya berhasil atau keduanya dibatalkan. |
| Opname | Ambil snapshot, bekukan jika CFG-ST05 aktif, catat hitung dan alasan. Penyetuju berbeda dari penghitung. | Selisih ke 5230 atau akun alasan yang disetujui. Buka kembali gudang setelah penyelesaian. |
| Koreksi | Reversal mengacu transaksi asal. Repost dihitung berurutan per kunci. | Fakta SLE tidak ditimpa. Selisih nilai dicatat sebagai penyesuaian dan direkonsiliasi ke GL. |

Saldo tersedia = fisik − reservasi aktif. Konversi sekali ke satuan dasar dan simpan faktor sumber. Cek saldo saat ini serta histori bila tanggal dimundurkan. Gunakan batch dan serial yang sah. FEFO memandu pengambilan fisik. Rata-rata bergerak menjadi acuan awal valuasi, FIFO ditentukan sebelum transaksi pertama per item. D-01 mengunci kebijakan.

**Kontrol nilai.** Awal 10 × 10.000 ditambah 5 × 16.000 menjadi 180.000. Rata-rata 12.000. Keluar 4 menyisakan 132.000, atau 140.000 dengan FIFO. Pada transfer bertahap 10 dikirim dan 9 diterima, satu unit tetap di transit. Saat opname, sembunyikan snapshot, catat cutoff, periksa mutasi baru, lalu hitung selisih fisik terverifikasi dikurangi saldo pembanding. Versi usang perlu tinjauan ulang.

## Persetujuan

```mermaid
flowchart TD
    A["Draf dan aturan berlaku"] --> B["Kunci versi saat pengajuan"]
    B --> C{"Peran dan pemisahan sah?"}
    C -->|Tidak| D["Tolak aksi dan audit"]
    C -->|Ya| E{"Keputusan?"}
    E -->|Kembali| A
    E -->|Tolak| F["Tutup dengan alasan"]
    E -->|Setuju| G{"Ada tingkat lanjut?"}
    G -->|Ya| H["Tugaskan pemeriksa berikut"]
    H --> C
    G -->|Tidak| I["Validasi akhir oleh pemilik"]
```

FD-09 dan DOCUMENT_APPROVAL menjadi acuan. Interval nilai mencakup minimum dan mengecualikan maksimum. Tolak tumpang tindih, aturan wajib yang hilang, delegasi yang mempertemukan pemohon dan penyetuju, serta aksi kedua untuk versi yang sudah selesai. Perubahan isi membutuhkan pengajuan ulang. Hanya pemilik domain yang menghasilkan efek stok, jurnal atau pembayaran.

**Usulan DOC-24.** Simulasikan definisi dengan kondisi terstruktur, tolak jalur buntu atau ambigu, lalu terbitkan versi baru. Pindahkan lingkup per jenis dan PT. Tugas berjalan selesai pada versi asal. Tahan pengajuan bila migrasi gagal. Jangan menjalankan dua mesin untuk dokumen yang sama.

| Templat usulan | Dokumen | Kontrol |
| --- | --- | --- |
| WFT-01 | Voucher | Per tipe, nominal, pemisahan pembuat dan penyetuju. Auto-post hanya jika diizinkan. |
| WFT-02 / 03 | MR / PO | Periksa ambang CFG-PU02 dan CFG-PU07. Pisahkan pengaju dan pemeriksa. |
| WFT-04 / 05 | PI / belanja langsung | Verifikasi Accounting atau approval bukti belanja sesuai jenis. |
| WFT-06 / 07 | SO / opname | Otorisasi harga dan kredit, atau selisih stok oleh pihak selain penghitung. |
| Usulan PM | Rekening dan payout | Perubahan rekening membatalkan verifikasi. Pisahkan pemohon, verifikator dan eksekutor bila diwajibkan kebijakan. |
| Usulan PM | BOM, SPKP, biaya tambahan | Setujui revisi efektif dan batas biaya sebelum release. Perubahan material setelah release perlu persetujuan revisi. |

## Produksi dan biaya

```mermaid
flowchart TD
    A["Acuan biaya dan BOM efektif"] --> B["Rilis SPKP"]
    B --> C["Issue, return dan jam aktual"]
    C --> D{"Hasil lolos mutu?"}
    D -->|Tidak| E["Tinjau reject atau scrap"]
    D -->|Ya| F["Terima lot dan nilai hasil"]
    F --> G{"Selesai?"}
    G -->|Parsial| C
    G -->|Ya| H{"WIP dapat dijelaskan?"}
    H -->|Tidak| I["Tahan penutupan"]
    H -->|Ya| J["Review varians dan tutup"]
```

Usulan AL-26 memakai DRAFT → RELEASED → IN_PROGRESS → PARTIAL → COMPLETED → CLOSED. PARTIAL dapat dilewati. HOLD menahan transaksi. Pembatalan setelah issue memerlukan pembalik di periode sah. Cegah siklus BOM, tarif tumpang tindih dan pembebanan ganda. Jam bersih dihitung dari durasi detik dikurangi jeda lalu dibagi 3.600. Pisahkan jam mesin dan tenaga kerja.

| Ukuran | Perhitungan |
| --- | --- |
| BOM costing | Kebutuhan bahan bersih per batch × tarif bahan efektif, ditambah jam standar tenaga kerja dan mesin × tarif masing-masing, ditambah overhead, dikurangi nilai scrap yang dapat dipulihkan. Bagi dengan hasil baik standar. |
| Biaya perolehan | Harga penerimaan dan bagian biaya yang dikapitalisasi dari [Landed Cost Voucher](#pengadaan-sampai-pembayaran). Tarif bahan yang sudah memuat biaya ini tidak ditambah lagi. |
| Aktual SPKP | Nilai issue dikurangi return dari SLE, ditambah jam aktual disetujui × tarif yang dikunci, overhead aktual dan biaya tambahan yang disetujui, dikurangi nilai pulih hasil samping dan scrap. |
| HPP selesai | WIP awal + biaya aktual bersih periode − WIP akhir. Bagi dengan hasil baik yang telah diterima. Bila hasil nol, jangan membagi. Biaya tetap ditelusuri sebagai WIP atau kerugian sesuai keputusan Accounting. |
| Varians | Biaya hasil selesai aktual − biaya standar per unit × hasil baik aktual. Tampilkan juga selisih hasil aktual terhadap target dan selisih tarif, pemakaian, jam serta overhead. |

| Komponen uji | Target 100 | Hasil baik 96 |
| --- | --- | --- |
| Bahan | 50 kg × 20.000 = 1.000.000 | 52 kg × 20.000 = 1.040.000 |
| Tenaga kerja | 8 jam × 30.000 = 240.000 | 9 jam × 30.000 = 270.000 |
| Mesin | 4 jam × 50.000 = 200.000 | 4 jam × 50.000 = 200.000 |
| Overhead | 100.000 | 110.000 |
| Dikurangi nilai pulih | (40.000) | (20.000) |
| **Total** | **1.500.000** | **1.600.000** |
| **Biaya per unit baik** | **15.000** | **16.666,67** |

Biaya standar pada volume aktual 96 × 15.000 = 1.440.000. Selisih terhadap standar sebanding 160.000, sedangkan terhadap anggaran awal 100.000. Hindari jurnal varians kedua apabila hasil sudah dinilai aktual. Hasil nol diarahkan ke review scrap atau WIP. Simulasi AL-28 bebas jurnal. Biaya bahan efektif = (harga + ongkir − diskon) ÷ hasil bersih. Harga target = HPP ÷ (1 − margin). HPP 15.000 dengan margin 40% memberi harga 25.000. BEP unit dibulatkan ke atas dari biaya tetap dibagi kontribusi positif.

## Accounting, kliring dan tutup buku

```mermaid
flowchart TD
    A["Verifikasi saldo dan transaksi"] --> B{"Settlement cocok?"}
    B -->|Tidak| C["Telusuri fee dan selisih"]
    B -->|Ya| D["Periksa versi rekening"]
    D --> E{"Pencairan terkonfirmasi?"}
    E -->|Belum| F["Periksa status tanpa kirim ulang"]
    E -->|Ya| G["Kas dalam perjalanan"]
    G --> H["Cocokkan bank dan GL"]
    H --> I{"Semua kontrol lulus?"}
    I -->|Tidak| J["Pertahankan periode terbuka"]
    I -->|Ya| K["Simpan persetujuan penutupan"]
```

| Tahap | Kontrol | Hasil |
| --- | --- | --- |
| Inisiasi | ACCOUNTING_SETUP mengunci presisi dan metode pembulatan. Siapkan COMPANY, tahun buku, periode, ACCOUNT, COMPANY_DEFAULT_ACCOUNT, Cost Center, project serta rekening. | PT siap setelah semua peran akun wajib terisi. |
| Jurnal | VOUCHER dan VOUCHER_LINE, nomor final dari NUMBERING_SEQUENCE ketika posting. Validasi izin, periode OPEN, akun posting, dimensi dan keseimbangan per project. | Draft → persetujuan bila disyaratkan → POSTED. |
| Posting | Kunci dokumen, periode dan nomor dalam urutan tetap. Satu POSTING_BATCH per efek, GL_ENTRY, ACCOUNT_BALANCE, audit dan histori dalam transaksi yang sama. | Pengulangan aman. Koreksi memakai reversal terkait dokumen asal. |
| AR/AP | SALES_INVOICE dan PURCHASE_INVOICE menjadi sumber piutang dan utang. PAYMENT_ENTRY_REFERENCE mengalokasikan PAYMENT_ENTRY ke faktur. | Pembayaran sebagian menyisakan outstanding. Uang muka pelanggan terpisah di 2120. |
| Bank | GROUP_TREASURY mencocokkan BANK_STATEMENT_LINE dengan mutasi buku melalui BANK_RECON_MATCH. | Status faktur lunas tidak otomatis menandai rekonsiliasi bank. |
| Tutup buku | Cocokkan saldo stok dengan 1150, telusuri barang diterima belum ditagih, utang, piutang, bank, kliring dan transaksi antar-PT. | PERIOD_CLOSE_RUN menyimpan hasil per pemeriksaan. Reopen memerlukan izin dan alasan. |

**Pencairan usulan.** Pisahkan PT, akun penyedia dan mata uang. Neto = bruto − biaya − refund − penahanan + koreksi bertanda. Contoh saldo awal 200.000 dan bruto 1.000.000, biaya 20.000, refund 50.000 serta penahanan 10.000 menghasilkan neto 920.000. Setelah pencairan 900.000, ekspektasi 220.000. Laporan 219.000 menyisakan −1.000. Tahan penutupan. Tagihan yang sudah diakui tidak membentuk pendapatan kedua.

**Laporan.** Neto penjualan mengurangi diskon dan retur serta mengecualikan pajak yang dipungut sebagai kewajiban. Laba kotor = neto − HPP terjual. Margin memakai neto positif. AOV memakai jumlah transaksi yang memenuhi kriteria. Estimasi laba bersih mengurangi beban operasional. Aging memakai hari lewat jatuh tempo pada tanggal acuan, dengan kelompok ≤0, 1–30 dan >30 hari. Gunakan transaksi yang sudah efektif pada tanggal itu. Nilai pembagi nol ditampilkan tidak tersedia.

## Layanan pendukung usulan

| Alur | Kendali |
| --- | --- |
| Proyek, konten dan komunikasi | Satu versi Kanban dan tabel. Batasi kalender pribadi. Publikasikan hanya revisi disetujui. Periksa opt-out dan outstanding sebelum pengiriman. |
| SDM | Roster khusus mendahului pola mingguan. Simpan koreksi dan kejadian asli. THP = bruto − potongan pegawai. Finalisasi unik mengurangi angsuran sekali dan memisahkan pembayaran. |
| Paket dan tiket | Kunci harga, masa berlaku dan kapasitas. Aktifkan melalui bukti pembayaran tervalidasi. Satu tiket satu check-in. |
| AI dan studio | Batasi baca, validasi ulang aksi setelah keputusan manusia. Reservasi kredit di awal, debit saat berhasil atau lepaskan sesuai kebijakan gagal. |

---

**Acuan**  [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [01-katalog-fitur](../01-katalog-fitur.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [04-kontrak-api](../04-kontrak-api.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](04-ERD.md) · [Berikutnya](06-Use-Case-Diagram.md)
