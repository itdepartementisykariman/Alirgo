# Voucher Pengeluaran dan SPK (M17): alur

Modul ini memeriksa setiap tagihan sebelum uangnya keluar. Tagihan barang, kontraktor, dan biaya tanpa PO seperti sewa atau listrik dibuatkan Voucher Pengeluaran, lalu diperiksa dan diizinkan orang yang berbeda. Tanpa voucher yang diotorisasi, tagihan tidak bisa dibayar.

> **Ikut go-live:** Voucher Pengeluaran, daftar jenis biaya, dan pembayaran kontraktor.
>
> **Setelah go-live:** pembuatan SPK di sistem, sebagai paket pertama (DOC-25 K66). Sampai saat itu SPK, persetujuannya, addendum, opname progres, dan BAST tetap di kertas. Alurnya di [bagian terakhir](#setelah-go-live-spk-di-sistem).

| | |
|---|---|
| Dipakai oleh | Staf dan Kepala Procurement, staf pengaju, SPV atau PM, DBO, Accounting, Finance, Finance Manager, Finance Controller, dan Finance Administrator untuk daftar jenis biaya |
| Kapan | Setiap ada tagihan atau biaya yang harus dibayar |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Tagihan barang dari PO<br/>sudah disahkan Accounting"] --> B["Staf Procurement<br/>Buat voucher"]
    C["Biaya tanpa PO atau tagihan kontraktor<br/>Disetujui SPV, lalu DBO"] --> D["Finance<br/>Buat voucher"]
    B --> E["Kepala Procurement<br/>Mengetahui"]
    D -->|"Kontraktor"| E
    D -->|"Biaya lain"| F["Accounting<br/>Periksa bukti dan rekening"]
    E --> F
    F --> G["Finance Manager<br/>Otorisasi"]
    G -->|"Tagihan mulai Rp 50 juta"| H["Finance Controller<br/>Otorisasi"]
    G -->|"Di bawah Rp 50 juta"| I["Finance<br/>Bayar dari tab Siap dibayar"]
    H --> I
    I --> J["Finance<br/>Lengkapi bukti yang menyusul"]
```

Voucher yang salah dikembalikan dengan alasan, lalu mengulang semua langkah. Untuk biaya dari HO, penyetuju setelah SPV adalah Manager departemen.

Langkah di bawah disalin dari SOP yang masih **draft**. Yang belum final: susunan cetak voucher, serta uang muka dan retensi kontraktor. Lihat [keputusan.md](keputusan.md#perlu-dijawab).

## Voucher Pengeluaran dan jenis biaya (DRAFT)

_SOP-41_

> Rancangan 31 Des 2026 (DOC-25 K96). Jadwalnya mengikuti usulan yang diputuskan tim proyek (K98). Bentuk cetaknya menunggu Finance.

| Item | Isi |
|---|---|
| Tujuan | Setiap tagihan diperiksa dan diizinkan orang yang berbeda sebelum uangnya keluar. |
| Pelaksana | Pembuat: staf Procurement (tagihan PO) atau Finance (selain PO). Kepala Procurement, Accounting, Finance Manager, Finance Controller; Finance Administrator untuk jenis biaya |
| Pemicu | Tagihan sudah diverifikasi, atau belanja langsung sudah disetujui dan belum dibayar. |
| Prasyarat | Jenis biaya sudah diisi (bagian D); rekening pemasok sudah tercatat. |
| Menu | Accounting → Disbursement Voucher (SCR-66); Settings → Expense Type (SCR-67) |

**A. Membuat voucher**

1. Dari tagihan atau belanja langsungnya, klik **Buat Voucher Pengeluaran**. Nilainya terisi sebesar sisa tagihan. Turunkan bila dibayar bertahap.
2. Cocokkan nama, bank, dan nomor rekening penerima dengan invoice.
3. Bila sebagian biaya ditanggung PT atau project lain, isi **bagian yang dipindah saja**. Periksa "sisa ditanggung PT ini".
4. Lengkapi bukti bertanda "saat diajukan", lalu klik **Ajukan**. Bukti "setelah dibayar", misalnya NTPN, menyusul.

**B. Memeriksa dan mengotorisasi**

| Siapa | Yang diperiksa |
|---|---|
| Kepala Procurement (tagihan PO dan kontraktor) | Barang atau pekerjaannya memang dipesan. Untuk kontraktor, cocokkan dengan SPK di kertas (SOP-30 langkah 8) |
| Accounting | Bukti lengkap, penerima dan rekening benar, pembagian biayanya tepat |
| Finance Manager | Uangnya boleh keluar hari ini |
| Finance Controller (tagihan mulai Rp 50.000.000) | Sama dengan Finance Manager, oleh orang yang berbeda |

Bila ada yang salah, klik **Kembalikan** dengan alasan. Voucher mengulang semua langkah setelah diajukan lagi. Bila muncul peringatan rekening berubah, hubungi pemasok lewat nomor yang sudah tercatat sebelum melanjutkan.

**C. Membayar dan sesudahnya (Finance)**

1. Buka tab **Siap dibayar**, pilih voucher, lalu klik **Buat Payment Entry**. Beberapa voucher dapat dipilih bersama bila PT, project, penerima, dan rekening tujuannya sama. Bila project-nya berbeda, buat transfer terpisah.
2. Transfer, unggah bukti transfer, lalu Accounting memposting (SOP-34).
3. Setiap minggu (**Usulan**), buka tab **Bukti belum lengkap** dan unggah bukti yang kurang. Accounting memantau tab yang sama sebelum tutup buku.
4. **Batal:** hanya bila belum ada Payment Entry. Pembuat memilih **Ajukan batal** dengan alasan. Yang memutuskan Finance Manager, atau Finance Controller bila vouchernya sampai ke tingkat itu; bila yang dulu menyetujui sedang cuti, pemegang hak lainnya boleh memutuskan.
5. **Tutup sisa:** bila sisa voucher tidak akan dibayar, misalnya karena nota debit, pengotorisasi memilih **Tutup sisa** dengan alasan.

**D. Mengubah jenis biaya**

1. Finance Administrator membuka **Jenis Biaya**, mengubah akun, syarat, atau bukti, mengisi alasan, lalu klik **Ajukan**. Jenis baru juga diajukan.
2. Finance Controller membandingkan isi lama dan isi baru, lalu **Setujui** atau **Tolak** dengan alasan. Sampai disetujui, isi lama tetap dipakai. Perhatikan perubahan syarat "diketahui Procurement", karena mematikannya menghapus satu pemeriksaan.
3. Mengganti nama dan menonaktifkan langsung berlaku. Mengaktifkan kembali perlu persetujuan.

Kontrol: semua pelaku berbeda orang (OPS-SOD-09). Yang mengotorisasi tidak membuat pembayarannya (OPS-SOD-11). Pengaju jenis biaya tidak menyetujui sendiri (SOD-16). Tagihan hanya dapat dibayar dari voucher yang sudah diotorisasi (OPS-VAL-050). Referensi: FD-43, FD-44; SCR-66, SCR-67; FR-PU-021, FR-PU-031; DOC-24 WFT-08.

## Membayar kontraktor selama SPK masih di kertas

_SOP-30 langkah 8 dan SOP-38 bagian B_

**Saat SPK ditandatangani**

1. Di tab **SPK dan belanja lama**, klik **Tambah**. Isi nomor SPK, kontraktor, kategori, dan nilai penuhnya, lalu lampirkan SPK yang sudah ditandatangani. Bila SPK mencakup beberapa kategori, buat satu baris per kategori. **Harga bersih** (DOC-25 K92, menunggu tim pajak): bila SPK menyebut jumlah yang harus diterima kontraktor, catat nilai sebelum potongan pajak, yaitu nilai bersih ÷ (1 − tarif), dan tulis nilai bersihnya di keterangan. Contoh: Rp 100.000.000 dengan tarif 4% dicatat Rp 104.166.667. Invoice kontraktor juga memakai nilai itu.
2. Untuk SPK yang sudah berjalan saat go-live, buat dua baris: yang sudah ditagih sebagai **belanja sebelum go-live**, dan sisanya sebagai **SPK**.
3. Bila ada addendum atau salah ketik, pilih **Ubah nilai**, isi alasannya, dan lampirkan addendumnya. Nama pengubahnya tampil di voucher, dan sebaiknya ia bukan pembuat tagihannya (DOC-25 K90).

**Setiap ada tagihan**

- Untuk setiap termin, pilih jenis biaya kontraktor, lalu isi nomor SPK dan periode opnamenya. Lampirkan SPK bertanda tangan, invoice, dan opname progres yang ditandatangani QC dan PM. Tagihan DP tidak perlu opname.
- **Tagihan pertama setelah 1 April** (DOC-25 K81): bila kontraknya masih punya saldo 2156, pecah tagihannya menjadi dua baris. Baris pertama memakai jenis biaya "Pekerjaan sebelum go-live", paling banyak sebesar saldonya dan tanpa rincian unit. Sisanya memakai jenis biaya kontraktor seperti biasa.
- **Potongan uang muka dan retensi** (DOC-25 K84): catat nilai pekerjaan penuh, lalu tambahkan baris potongan bernilai minus untuk uang muka (1161) dan retensi (2165). Contoh: pekerjaan Rp 40 juta, potongan Rp 4 juta dan Rp 2 juta, utang Rp 34 juta. Jangan mencatat Rp 34 juta saja, karena biaya unitnya menjadi kurang.
- Bila muncul peringatan bahwa total tagihan melebihi nilai SPK, periksa dulu apakah ada addendum yang belum dicatat. Bila memang melebihi, isi alasannya.
- Finance membuat Voucher Pengeluaran. Kepala Procurement mengetahuinya, lalu Accounting memverifikasi dan Finance mengotorisasi.
- Sebaiknya pencatat nilai SPK **bukan** orang yang membuat tagihannya. Bila sama, sistem memperingatkan, dan tagihannya tetap dapat diajukan (DOC-25 K90).
- **Yang dicocokkan Kepala Procurement** dengan SPK di kertas (DOC-25 K90): (a) nomor SPK, nama kontraktor, dan tanda tangannya; (b) nilai SPK di sistem sama dengan SPK ditambah addendumnya; (c) nilai pekerjaan yang ditagih sampai sekarang tidak melebihi progres opname × nilai SPK; (d) rekening tujuan atas nama kontraktor. Bila ada yang tidak cocok, voucher dikembalikan dengan alasan. Bila Kepala Procurement berhalangan, penggantinya yang memeriksa; namanya **perlu konfirmasi** Procurement.

Uang muka dan retensi kontraktor **belum bisa dibayar** lewat sistem sampai aturannya dijawab ([keputusan.md](keputusan.md#perlu-dijawab) nomor 3 dan 4).

## Biaya tanpa PO

Berlaku untuk penggantian uang staf dan pembayaran rutin seperti listrik, air, internet, sewa, setoran pajak, dan BPJS. Layarnya Belanja Langsung, sama dengan [belanja barang kecil](../pembelian/alur.md#belanja-langsung).

1. Staf memilih jenis biaya, mengisi nilai, dan mengunggah bukti. Untuk sewa dan kontrak, isi nomor kontrak dan periodenya. Kontrak dan periode yang sudah ditagih ditolak, dan nomor yang hanya mirip diperingatkan.
2. Tidak ada batas nominal. Di atas Rp 500.000 muncul peringatan dan alasan wajib diisi.
3. SPV atau PM menyetujui, lalu DBO. Untuk pengajuan HO, setelah SPV disetujui Manager departemen. Bila DBO yang mengajukan, langkah DBO disetujui otomatis.
4. Finance, termasuk Finance cabang, membuat Voucher Pengeluaran. Langkah berikutnya sama dengan SOP-41.

**Daftar awal jenis biaya** (diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Finance dan Accounting):

| Jenis biaya | Bukti saat diajukan | Bukti setelah dibayar |
|---|---|---|
| Listrik, air, internet | Tagihan | – |
| Transport dan perjalanan | Nota | – |
| Sewa tempat | Kontrak dan tagihan | – |
| Setoran PPN dan setoran PPh | Kode billing | Bukti setor (NTPN) |
| Iuran BPJS | Tagihan BPJS | – |
| Kontraktor, termasuk pekerjaan sebelum go-live | SPK, invoice, dan opname progres | – |
| Upah harian proyek | Daftar upah | – |
| Alat dan biaya lapangan | Nota atau kontrak sewa | – |
| Perbaikan garansi | Nota atau invoice, dan foto pekerjaan | – |

Jenis "uang muka kontraktor" dan "retensi kontraktor" sudah disiapkan tetapi belum aktif. Gaji belum dimasukkan.

## Setelah go-live: SPK di sistem

Belum dibangun dan belum dipakai. Alurnya berasal dari meeting Procurement 15 Des 2026. Penyetujunya sudah pasti, tetapi **urutannya belum** ([keputusan.md](keputusan.md#perlu-dijawab) nomor 15).

```mermaid
flowchart TD
    A["Cabang<br/>Ajukan permintaan SPK<br/>dengan RAB, BOQ, dan gambar kerja"] --> B["PM project<br/>Setujui permintaan"]
    B --> C["Procurement pusat<br/>Negosiasi dan verifikasi vendor"]
    C --> D["Kepala Procurement dan Manager Finance<br/>Setujui SPK"]
    D -->|"Mulai Rp 50 juta"| E["Dirut Grup<br/>Persetujuan tambahan"]
    D -->|"Di bawah Rp 50 juta"| F["Tanda tangan basah,<br/>hasil scan diunggah"]
    E --> F
    F --> G["QC dan PM<br/>Opname Progres"]
    G --> H["Voucher Pengeluaran<br/>Diketahui, diverifikasi, diotorisasi"]
    H --> I["Finance/Kasir<br/>Bayar termin"]
    I -->|"Masih ada termin"| G
    I -->|"Selesai"| J["BAST<br/>SPK ditutup"]
```

Pekerjaan tambah atau kurang dibuatkan addendum, lalu opname dan termin mengikuti nilai yang baru.

### Meminta pekerjaan jasa

1. Cabang membuat Purchase Request jenis SPK. Lampiran wajib: RAB, BOQ, dan gambar kerja (DED).
2. Bila cabang merekomendasikan vendor, lampirkan juga penawarannya (SPH). Vendor itu tetap diperiksa Procurement.
3. PM menyetujui. Bila lampiran kurang, permintaan dikembalikan.

Bila nilainya melebihi RAB, sistem memperingatkan dan meminta alasan. Permintaan tetap bisa dilanjutkan.

### Memilih dan memeriksa vendor

1. Negosiasi dilakukan Procurement pusat, bukan cabang, untuk mencegah kolusi dengan kontraktor.
2. Vendor yang belum terdaftar butuh minimal 3 pembanding.
3. Vendor diperiksa langsung, tidak cukup lewat sistem: form dan surat pernyataan, NIB, NPWP, akta PT, KTP direktur, kunjungan ke kantornya, dan foto bersama. Untuk lokasi jauh, PM cabang mengutus orang.
4. Hasilnya dicatat sebagai lolos atau ditolak. SPK hanya bisa dibuat untuk vendor yang lolos.

### Membuat dan menyetujui SPK

1. Staf Procurement membuat SPK dari template: daerah, nilai, vendor, lingkup pekerjaan, dan termin. Satu SPK bisa per unit atau per pekerjaan.
2. Pasal mutlak (ruang lingkup, wanprestasi, hukum) terkunci. Pasal fleksibel (termin, jumlah minimal pekerja) bisa diubah oleh yang diberi hak.
3. SPK disetujui sesuai nilainya:

| Nilai SPK | Penyetuju |
|---|---|
| Di bawah Rp 50.000.000 | Kepala Procurement dan Manager Finance |
| Rp 50.000.000 ke atas | Kepala Procurement dan Manager Finance, lalu Dirut Grup sebagai tambahan |

4. SPK ditandatangani basah oleh kedua pihak, DBO, PM, dan Dirut Grup atau Manager Finance. Dokumen fisik disimpan.
5. Hasil scan diunggah. Sebelum itu SPK belum aktif dan terminnya belum bisa ditagih.

### Membayar termin

1. QC dan PM mengisi Opname Progres: persentase, foto, dan tanda tangan. Polanya berdasarkan target progres atau per dua minggu, sesuai SPK.
2. Kontraktor mengirim invoice, lalu tagihannya dicatat dan disahkan Accounting.
3. Staf Procurement membuat Voucher Pengeluaran. Lampiran wajib: SPK bertanda tangan lengkap, invoice, dan Opname Progres. Bila kurang, berkas dikembalikan.
4. Voucher diketahui Kepala Procurement, diverifikasi Accounting, lalu diotorisasi Finance Manager. Mulai Rp 50.000.000, Finance Controller juga mengotorisasi. Semua orangnya harus berbeda.
5. Finance/Kasir membayar.

Total tagihan tidak boleh melebihi progres dikali nilai SPK. Contoh: SPK Rp 100 juta dengan progres 30% dan sudah dibayar Rp 20 juta hanya bisa ditagih Rp 10 juta lagi.

### Mengubah atau menutup SPK

1. Pekerjaan tambah atau kurang dibuatkan addendum. Penyetujunya mengikuti nilai SPK setelah addendum.
2. Setelah progres 100%, BAST ditandatangani para pihak dan hasil scannya diunggah. SPK lalu selesai dan tidak bisa ditagih lagi.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Permintaan barang, PO, penerimaan, belanja barang kecil, dan RAB | [Pembelian](../pembelian/alur.md) (M14) |
| Pencatatan faktur, pembayaran, dan potongan PPh kontraktor | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Pindah barang antar-PT, serta biaya bahan per unit | [Stok](../stok/alur.md) |
| Pengaturan siapa menyetujui dan batas nilainya | [Voucher](../voucher/alur.md) |
| Daftar kontrak sewa, bukti potong PPh, serta hitungan BPJS oleh sistem | Tidak masuk go-live (DOC-25 K1, K48) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-30, SOP-38, dan SOP-41. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/spk-pengeluaran/spec.md).

SOP untuk membuat SPK di sistem belum disusun. Langkahnya diambil dari [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §3–§5, [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §5.3A dan §5.4, serta [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.
