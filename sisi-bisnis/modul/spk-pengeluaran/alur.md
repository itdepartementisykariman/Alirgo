# SPK dan Voucher Pengeluaran (M17): alur

Modul ini mengurus dua hal yang berujung pada uang keluar. Pertama, pekerjaan jasa dan kontraktor: dari permintaan, kontrak (SPK), opname progres, sampai serah terima. Kedua, Voucher Pengeluaran: dokumen internal Finance untuk memeriksa tagihan sebelum dibayar, termasuk biaya tanpa PO seperti sewa dan listrik.

**Modul ini belum dibangun.** Alur di bawah berasal dari meeting Procurement 15 Des 2026 dan keputusan 16 Des 2026. Bagian bertanda *(usulan)* belum disetujui pemilik prosesnya.

| | |
|---|---|
| Dipakai oleh | Cabang dan PM project, Staf dan Kepala Procurement, penyetuju SPK, Dirut Grup, QC, DBO, Accounting, Finance Manager, dan Finance/Kasir |
| Kapan | Setiap ada pekerjaan jasa atau kontraktor, setiap termin ditagih, dan setiap ada tagihan atau biaya yang harus dibayar |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Cabang<br/>Ajukan permintaan SPK<br/>dengan RAB, BOQ, dan gambar kerja"] --> B["PM project<br/>Setujui permintaan"]
    B --> C["Procurement pusat<br/>Negosiasi dan verifikasi vendor"]
    C --> D["Kepala Procurement dan Bu Meta<br/>Setujui SPK"]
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

## 1. Meminta pekerjaan jasa

1. Cabang membuat Purchase Request jenis SPK. Lampiran wajib: RAB, BOQ, dan gambar kerja (DED).
2. Bila cabang merekomendasikan vendor, lampirkan juga penawarannya (SPH). Vendor itu tetap diperiksa Procurement.
3. PM menyetujui. Bila lampiran kurang, permintaan dikembalikan.

Bila nilainya melebihi RAB, sistem hanya memperingatkan. Permintaan tetap bisa dilanjutkan.

## 2. Memilih dan memeriksa vendor

1. Negosiasi dilakukan Procurement pusat, bukan cabang, untuk mencegah kolusi dengan kontraktor.
2. Vendor yang belum terdaftar butuh minimal 3 pembanding.
3. Vendor diperiksa langsung, tidak cukup lewat sistem: form dan surat pernyataan, NIB, NPWP, akta PT, KTP direktur, kunjungan ke kantornya, dan foto bersama. Untuk lokasi jauh, PM cabang mengutus orang.
4. Hasilnya dicatat sebagai lolos atau ditolak. SPK hanya bisa dibuat untuk vendor yang lolos.

## 3. Membuat dan menyetujui SPK

1. Staf Procurement membuat SPK dari template: daerah, nilai, vendor, lingkup pekerjaan, dan termin. Satu SPK bisa per unit atau per pekerjaan.
2. Pasal mutlak (ruang lingkup, wanprestasi, hukum) terkunci. Pasal fleksibel (termin, jumlah minimal pekerja) bisa diubah oleh yang diberi hak.
3. SPK disetujui sesuai nilainya:

| Nilai SPK | Penyetuju |
|---|---|
| Di bawah Rp 50.000.000 | Kepala Procurement dan Bu Meta |
| Rp 50.000.000 ke atas | Kepala Procurement dan Bu Meta, lalu Dirut Grup sebagai tambahan |

4. SPK ditandatangani basah oleh kedua pihak, DBO, PM, dan Dirut Grup atau Bu Meta. Dokumen fisik disimpan.
5. Hasil scan diunggah. Sebelum itu SPK belum aktif dan terminnya belum bisa ditagih.

## 4. Membayar termin

1. QC dan PM mengisi Opname Progres: persentase, foto, dan tanda tangan. Polanya berdasarkan target progres atau per dua minggu, sesuai SPK.
2. Kontraktor mengirim invoice, lalu Accounting mencatatnya sebagai faktur.
3. Staf Procurement membuat Voucher Pengeluaran. Lampiran wajib: SPK bertanda tangan lengkap, invoice, dan Opname Progres. Bila kurang, berkas dikembalikan.
4. Voucher diketahui Kepala Procurement, diverifikasi Accounting, lalu diotorisasi Finance Manager. Keempat orangnya harus berbeda.
5. Finance/Kasir membayar.

Total tagihan tidak boleh melebihi progres dikali nilai SPK. Contoh: SPK Rp 100 juta dengan progres 30% dan sudah dibayar Rp 20 juta hanya bisa ditagih Rp 10 juta lagi.

## 5. Mengubah atau menutup SPK

1. Pekerjaan tambah atau kurang dibuatkan addendum. Penyetujunya mengikuti nilai SPK setelah addendum.
2. Setelah progres 100%, BAST ditandatangani para pihak dan hasil scannya diunggah. SPK lalu selesai dan tidak bisa ditagih lagi.

## 6. Membayar tagihan barang

Urutannya sama dengan langkah 3 sampai 5 pada pembayaran termin. Lampirannya invoice, Surat Jalan, dan foto barang.

Bila satu tagihan ditanggung beberapa PT, isi pembagian nilainya per PT. Sistem membuat jurnal tiap PT beserta utang-piutang antar-PT. Pembagian per unit atau blok boleh kosong dulu dan dilengkapi Admin Logistik kemudian. Barang persediaan untuk PT lain dipindahkan lewat transfer stok, bukan lewat voucher *(usulan)*.

## 7. Membayar biaya tanpa PO

Berlaku untuk reimburse, kas kecil, dan pembayaran rutin seperti listrik, air, internet, sewa, setoran pajak, dan BPJS.

1. Staf memilih jenis biaya, mengisi nilai, dan mengunggah bukti. Untuk sewa dan kontrak, nomor kontrak dan periodenya wajib. Kontrak dan periode yang sudah dibayar ditolak.
2. Tidak ada batas nominal. Di atas Rp 500.000 muncul peringatan dan alasan wajib diisi.
3. SPV menyetujui, lalu DBO. Untuk pengajuan HO, setelah SPV disetujui Manager departemen. Bila DBO yang mengajukan, langkah DBO disetujui otomatis.
4. Finance, termasuk Finance cabang, membuat Voucher Pengeluaran. Voucher langsung diperiksa Accounting tanpa melewati Kepala Procurement *(usulan)*, lalu diotorisasi Finance Manager.
5. Finance/Kasir membayar.

Belanja barang kecil dengan nota ada di [modul Pembelian](../pembelian/alur.md#belanja-langsung).

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Permintaan barang, PO, penerimaan, dan belanja barang kecil | [Pembelian](../pembelian/alur.md) (M14) |
| Pencatatan faktur dan pembayaran | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Pindah barang antar-PT | [Stok](../stok/alur.md) |
| Daftar kontrak sewa, serta pencatatan PPh dan BPJS oleh sistem | Tidak masuk go-live (DOC-25 K1) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md). Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/spk-pengeluaran/spec.md).

SOP untuk SPK dan Voucher Pengeluaran belum disusun. Langkah di atas diambil dari [DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §3–§5, [DOC-18](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §5.3A dan §5.4, serta [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.
