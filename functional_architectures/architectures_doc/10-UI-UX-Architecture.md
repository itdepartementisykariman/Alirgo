# UI/UX · Navigasi dan perilaku layar

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Usulan untuk validasi PM** · Acuan UI PM pada d514031 mengulang kontrak API. Rancangan interaksi berikut menyatukan As Reference 05, rute katalog dan contoh SCR. Persetujuan dashboard DOC-15 terbatas pada lingkupnya.

## Navigasi dan konteks

```mermaid
flowchart TD
    A["Pengguna"] --> B{"Tujuan?"}
    B -->|Publik| C["Etalase versi terbit"]
    B -->|Privat| D["IAM dan tenant"]
    D --> E{"Cakupan pengguna?"}
    E -->|Pegawai| F["Portal pribadi"]
    E -->|Operasional| G["PT dan project berlaku"]
    E -->|Tidak ada| H["Bantuan akses"]
    G --> I["Daftar terfilter"]
    I --> J["Detail kanonik"]
    J -->|Kembali| I
```

Header memperlihatkan usaha, PT, lokasi, project dan periode. Satu PT dipilih otomatis. Untuk banyak PT, pulihkan pilihan terakhir yang masih sah. PT nonaktif hanya untuk laporan bila diizinkan. Penggantian tenant memerlukan IAM. Pada perubahan PT saat masih ada draf, tawarkan **Simpan draf**, **Buang perubahan**, atau **Tetap di sini**. Setelah konfirmasi, hentikan permintaan lama dan bersihkan cache, filter yang bergantung PT, draf sensitif dan notifikasi. Abaikan respons yang kembali terlambat.

Navigasi mengikuti izin efektif. Sidebar memisahkan operasi, pengaturan dan administrasi. Ctrl/Cmd+K mencari menu, produk dan transaksi yang boleh dibaca. Tautan Sales ke SCR-37 dan SCR-39 membuka dokumen Accounting yang sama. Kembali memulihkan halaman, filter dan fokus baris. Tampilkan label Indonesia, kode status yang stabil, tema, kop, zona waktu dan format uang sesuai konteks.

## Komposisi layar

Router berbasis berkas memvalidasi filter URL. Loader memakai opsi TanStack Query yang sama dengan halaman. Form menguasai draf. Gunakan Sidebar, Breadcrumb, Command, Sheet, Dialog, AlertDialog, Tabs, Form, Select dan Toast dari shadcn/ui. Data sensitif dan token sesi tidak masuk ke URL filter.

| Area AG Grid Community | Perilaku yang diuji |
| --- | --- |
| Atas | Breadcrumb, judul, konteks dan satu aksi utama sesuai izin. Tombol ekspor, cetak, templat dan pengaturan kolom ada di menu tindakan. |
| Filter | Pencarian, status, periode bisnis, project dan gudang hanya jika relevan. Tampilkan filter aktif dan Hapus filter. Simpan filter aman di URL. Jangan masukkan identitas sensitif, token atau draf ke URL. |
| Daftar | Gunakan identitas baris dari ID server. Kirim filter, sort dan page ke API. Bawaan 25 baris, maksimum 100 dan pencarian 120 karakter. Tambahkan ID sebagai pengurut akhir. Abaikan respons yang sudah digantikan. |
| Kolom | Nomor, tanggal, pihak, project, status, jumlah dan tindakan sesuai modul. Angka rata kanan dengan presisi yang dikonfigurasi. Biaya, margin dan rekening ditampilkan hanya sesuai izin. Status memiliki teks dan ikon. |
| Ringkasan | Pisahkan subtotal halaman dan total semua hasil terfilter dari server. Ekspor memakai filter dan hak kolom yang sama. Tampilkan waktu data, jumlah baris dan status pekerjaan ekspor. |
| Interaksi | Tab untuk masuk/keluar grid, panah menjelajah sel, Enter membuka detail atau menyunting sel draf, Esc membatalkan suntingan. Kembalikan fokus sesudah dialog ditutup. Jangan memposting hanya karena Enter ditekan di sel. |
| Ponsel | Pertahankan nomor, status dan nominal pada baris ringkas. Detail lain melalui panel. Gunakan filter dalam Sheet dan aksi tetap terjangkau. Sediakan pengguliran horizontal lokal untuk tabel komparatif. |

## Satu transaksi di SCR-51

1. Buka PO dari SCR-50. Tampilkan PT, project, pemasok, gudang, tanggal dan kuantitas yang masih dapat diterima. Kunci nilai turunan.
2. Dari sisa 10, masukkan 6, satuan, lot bila diperlukan dan bukti. Tampilkan sisa sesudah aksi sebesar 4, ringkasan dampak stok dan jurnal. Perubahan sumber meminta hitung ulang.
3. Setelah otorisasi, kunci tombol selama pengiriman. Jika koneksi putus, tampilkan **Periksa status**. Gunakan versi dan kunci sama untuk replay identik. Tampilkan nomor final hanya dari respons server.
4. Tautkan PR, kartu stok, voucher dan GL. Saat pengguna mencoba menerima 5 lagi, tampilkan “Jumlah melebihi sisa PO sebanyak 1 unit” di baris terkait, pertahankan draf dan fokuskan kesalahan pertama. Terima 4 untuk menutup sisa.
5. Kirim ke SCR-38 untuk pencocokan. Penginput tidak dapat memverifikasi PI sendiri. Dokumen terposting hanya menawarkan koreksi berizin. Lihat [contoh kontrak](09-API-Architecture.md#contoh-pr-parsial).

## Matriks layar

### Ruang kerja dan pengaturan

| Fitur dan layar | Rute UI | Informasi dan tindakan | Pengecualian |
| --- | --- | --- | --- |
| [F-01](02-FRD.md#f-01) · Masuk dan pilih usaha | `/masuk`, `/pilih-usaha`, `/mulai/modul` | Identitas, PT berizin dan preset modul. Lanjutkan ke ringkasan. | Jika belum mendapat akses, tampilkan jalur bantuan tanpa daftar tenant lain. |
| [F-02](02-FRD.md#f-02) · Ringkasan grup | `/ringkasan` | Pilih rentang dan hirarki, lihat neto, HPP, margin, AR/AP dan tren. Buka sumber KPI. | Tampilkan periode dan cakupan aktif. Rasio tanpa penyebut menjadi “Tidak tersedia”. |
| [F-03](02-FRD.md#f-03) · Navigasi | `Semua rute privat` | Sidebar, pencarian, notifikasi, bahasa dan tema. Pencarian menampilkan jenis hasil. | Bersihkan pencarian dan notifikasi pada logout. |
| [F-04](02-FRD.md#f-04) · Profil usaha | `/pengaturan/usaha`, `/pengaturan/cabang`, `/pengaturan/operasi` | Pisahkan identitas PT, pemetaan project, outlet, jadwal dan rekening. | Tanggal di luar penugasan menahan simpan. Sembunyikan nomor sensitif. |
| [F-05](02-FRD.md#f-05) · Profil dan akses SCR-23 | `/profil`, `/pengaturan/akses` | Matriks role, periode, scope, undangan, sesi dan pratinjau hak efektif. | Tolak kombinasi terlarang dan jelaskan konflik. |
| [F-06](02-FRD.md#f-06) · Persetujuan dan audit | `/pengaturan/persetujuan`, `/persetujuan`, `/persetujuan/arsip`, `/pengaturan/audit` | Antrean menurut jenis, nilai, pengaju, waktu dan langkah. Buka perbandingan versi. | Tampilkan keputusan terbaru bila tugas selesai di sesi lain. |
| [F-07](02-FRD.md#f-07) · Langganan | `/paket`, `/paket/tagihan`, `/paket/checkout`, `/pengaturan/penyimpanan` | Paket, harga, periode, penggunaan dan pratinjau retensi. Tinjau pembayaran. | Menunggu konfirmasi hingga webhook sah. Pratinjau tidak menghapus data. |
| [F-08](02-FRD.md#f-08) · Bantuan | `/bantuan/panduan`, `/bantuan/masalah`, `/bantuan/usulan` | Pencarian SOP, formulir masalah atau usulan, langkah dan lampiran. | Berkas sedang diperiksa tidak dapat diunduh. |

### Penjualan dan toko

| Fitur dan layar | Rute UI | Informasi dan tindakan | Pengecualian |
| --- | --- | --- | --- |
| [F-10](02-FRD.md#f-10) · Kasir dan shift | `/kasir`, `/kasir/shift` | Pemindai dan katalog di kiri, keranjang dan total di kanan. Buka, tahan, bayar, hitung dan tutup. | Pada ponsel tampilkan keranjang sebagai panel. Sembunyikan saldo ekspektasi sampai hitung dikirim. |
| [F-11](02-FRD.md#f-11) · Riwayat kasir | `/kasir/transaksi`, `/kasir/perangkat`, `/pengaturan/pembayaran-kasir` | Metode, status, struk dan cetak ulang. Bedakan void, refund dan gangguan printer. | Jika hasil bayar belum diketahui, sediakan Periksa status. Cetak ulang tidak menagih. |
| [F-12](02-FRD.md#f-12) · Meja dan dapur | `/kasir/meja`, `/kasir/dapur` | Status meja, usia tiket dan baris pesanan. Ubah tahap sampai diserahkan. | Tolak perebutan meja dan tampilkan pemilik terkini sesuai hak. |
| [F-13](02-FRD.md#f-13) · Penawaran dan SO SCR-47 | `/penjualan/penawaran`, `/penjualan/pesanan` | Harga, diskon, limit, tanggal berlaku, jumlah dipesan, dikirim dan sisa. | Pelanggaran harga atau kredit membuka permintaan otorisasi. |
| [F-14](02-FRD.md#f-14) · Faktur SCR-37 dan retur | `/penjualan/faktur`, `/penjualan/retur` | Pilih DN, tampilkan terkirim, tertagih, sisa retur, kompensasi dan status bayar. | Buka sumber dari Sales. Penerbitan oleh Accounting. Blokir retur berlebih. |
| [F-15](02-FRD.md#f-15) · Pesanan toko | `/toko/pesanan`, `/toko/konfigurasi`, `/etalase/:slug` | Daftar menurut status bayar, waktu berakhir, pickup dan delivery. Verifikasi dan penuhi. | Pembayaran terlambat masuk peninjauan, tanpa reservasi ganda. |
| [F-16](02-FRD.md#f-16) · CMS dan pengiriman | `/toko/pengiriman`, `/toko/desain` | Bandingkan versi draf dan terbit, pratinjau, lokasi asal, kurir, tarif dan masa berlaku. | Minta penawaran baru bila tarif berakhir. |
| [F-17](02-FRD.md#f-17) · Jasa | `/layanan/perintah-kerja`, `/layanan/reservasi` | Kalender slot, kapasitas, pelanggan, penugasan dan bukti pekerjaan. | Slot penuh menawarkan jadwal lain. Selesaikan hanya setelah bukti ada. |
| [F-18](02-FRD.md#f-18) · Pelanggan | `/pelanggan`, `/pelanggan/loyalitas`, `/pelanggan/voucher` | Profil, PIC, transaksi, poin, tier dan voucher. Tampilkan sisa kuota. | Penukaran gagal menjelaskan syarat yang tidak terpenuhi. |

### Katalog, stok, pembelian, produksi

| Fitur dan layar | Rute UI | Informasi dan tindakan | Pengecualian |
| --- | --- | --- | --- |
| [F-20](02-FRD.md#f-20) · Item SCR-40/41 | `/katalog/produk`, `/katalog/varian`, `/katalog/kategori`, `/katalog/satuan` | Jenis, SKU, varian, UOM, satuan stok, konversi, batch, harga dan akun PT. | Tolak duplikasi dan konversi tidak kompatibel. |
| [F-21](02-FRD.md#f-21) · Bahan | `/katalog/bahan`, `/katalog/kategori-bahan` | Pemasok, histori harga, ongkir, diskon, yield dan biaya efektif. | Hasil bersih nol memblokir kalkulasi. |
| [F-22](02-FRD.md#f-22) · Saldo SCR-45/55 | `/stok/saldo`, `/stok/lokasi`, `/stok/mutasi` | Pohon gudang, saldo fisik, reservasi, tersedia, nilai dan kartu stok per project. | Jika repost berjalan, beri waktu pembaruan terakhir. |
| [F-23](02-FRD.md#f-23) · Transfer dan opname SCR-53/54 | `/stok/transfer`, `/stok/opname` | Kolom kirim, transit, terima, rusak dan sisa. Form hitung terpisah dari review. | Konflik versi meminta hitung ulang. Penghitung tidak menyetujui. |
| [F-24](02-FRD.md#f-24) · Pembelian SCR-50/51 | `/pembelian/pesanan`, `/pembelian/penerimaan`, `/pembelian/pemasok` | Bandingkan penawaran, PO dan penerimaan. Masukkan terima, tolak, lot dan foto. | Tunjukkan toleransi dan sisa per baris sebelum posting. |
| [F-25](02-FRD.md#f-25) · Tagihan SCR-38 | `/pembelian/tagihan`, `/pembelian/retur` | Bandingkan PO, PR dan PI sejajar. Tandai beda harga, jumlah dan nomor pemasok. | Tahan verifikasi mandiri dan pembayaran saat supplier hold. |
| [F-26](02-FRD.md#f-26) · Produksi | `/produksi/perintah-kerja` | Tampilkan revisi BOM, SPKP, stasiun, waktu, bahan, WIP, hasil dan varians. | Hasil nol masuk tinjauan scrap. Tahan penutupan jika WIP belum terselesaikan. |
| [F-27](02-FRD.md#f-27) · Impor | `/data/impor` | Unduh template, unggah, periksa jumlah valid/gagal, lihat kesalahan per sel dan commit. | Tampilkan nomor baris dan versi pratinjau. Tolak hash berubah. |
| [F-28](02-FRD.md#f-28) · Kalkulator | `/biaya/kalkulator`, `/biaya/simulasi`, `/biaya/sumber-daya`, `/biaya/bep` | Bandingkan simulasi, acuan proyek dan realisasi. Tampilkan HPP, margin, markup dan BEP. | Tolak margin ≥100%. Jika kontribusi ≤0, tampilkan BEP tidak tercapai. |

### Keuangan, akuntansi, dan laporan

| Fitur dan layar | Rute UI | Informasi dan tindakan | Pengecualian |
| --- | --- | --- | --- |
| [F-30](02-FRD.md#f-30) · Kas dan rekening SCR-30/39 | `/keuangan/rekening`, `/keuangan/buku-kas`, `/keuangan/beban` | Filter mutasi, bukti, saldo berjalan dan alokasi. Pratinjau dua sisi transfer. | Periksa project pemakai rekening dan pisahkan hak input dari approval. |
| [F-31](02-FRD.md#f-31) · Aging | `/keuangan/piutang`, `/keuangan/utang` | Tanggal acuan, mitra, jatuh tempo, saldo terbuka, umur dan dokumen terkait. | Batasi alokasi sampai sisa. Bedakan lunas dari rekonsiliasi bank. |
| [F-32](02-FRD.md#f-32) · Settlement dan payout | `/keuangan/pencairan`, `/keuangan/rekening-pencairan`, `/keuangan/edc`, `/keuangan/likuiditas` | Bruto, potongan, neto, saldo ditahan, pencairan dan selisih. Buka detail EDC dan rekening. | Blokir pencairan jika versi rekening berubah atau masih ada selisih. |
| [F-33](02-FRD.md#f-33) · Jurnal SCR-11/12 | `/akuntansi/akun`, `/akuntansi/jurnal`, `/akuntansi/buku-besar` | Pohon COA, daftar voucher, baris akun/project, debit dan kredit. Buka GL. | Blokir posting jika ada project tidak seimbang walau total PT nol. |
| [F-34](02-FRD.md#f-34) · Bank SCR-31/32 | `/akuntansi/neraca-saldo`, `/akuntansi/neraca`, `/akuntansi/rekonsiliasi` | Rekening koran dan kandidat buku berdampingan. Pilih kecocokan, periksa sisa, tanda tangan. | Ambiguitas meminta peninjauan. Pisahkan penyusun dan penanda tangan sesuai SoD. |
| [F-35](02-FRD.md#f-35) · Laporan | `/laporan`, `/laporan/analitik`, `/laporan/kasir`, `/laporan/pajak` | Periode, PT, BU, project, kanal, kasir, mata uang dan versi perhitungan. Ekspor hasil. | Labeli simulasi pajak dengan versi tahun. Batasi biaya dan data gaji. |

### Operasi, kanal, dan komunikasi

| Fitur dan layar | Rute UI | Informasi dan tindakan | Pengecualian |
| --- | --- | --- | --- |
| [F-40](02-FRD.md#f-40) · Proyek | `/operasi/proyek`, `/operasi/tugas`, `/operasi/kalender`, `/operasi/kalender/koneksi` | Kanban, tabel dan kalender dari data sama. Tampilkan tenggat, prioritas dan anggaran. | Kegiatan privat hanya milik pengguna. Perubahan serentak perlu muat ulang. |
| [F-41](02-FRD.md#f-41) · Pemasaran | `/pemasaran/akun`, `/pemasaran/konten`, `/pemasaran/kalender`, `/pemasaran/inbox`, `/pemasaran/analitik` | Draf, versi disetujui, jadwal, akun tujuan, status terbit dan metrik. | Perubahan sesudah approval membutuhkan persetujuan baru. |
| [F-42](02-FRD.md#f-42) · Komunikasi | `/komunikasi/whatsapp`, `/komunikasi/siaran`, `/komunikasi/log`, `/pengaturan/komunikasi` | Template, segmen, uji kirim, ringkasan pengecualian, pengingat dan log. | Keluarkan kontak opt-out dan faktur yang sudah lunas. |
| [F-43](02-FRD.md#f-43) · Kanal | `/kanal/koneksi`, `/kanal/produk`, `/kanal/pesanan`, `/kanal/settlement`, `/kanal/chat`, `/kanal/log`, `/kanal/riset` | Pemetaan SKU, SLA, antrean gagal, AWB, pesanan dan settlement. | Izinkan ulang hanya kegagalan aman. Tampilkan waktu sinkronisasi terakhir. |
| [F-44](02-FRD.md#f-44) · Komunitas | `/komunitas`, `/komunitas/acara`, `/komunitas/tiket` | Topik, moderasi, acara, kapasitas, tiket dan pemindaian masuk. | Tiket terpakai menampilkan waktu check-in tanpa menambah peserta. |

### SDM dan AI

| Fitur dan layar | Rute UI | Informasi dan tindakan | Pengecualian |
| --- | --- | --- | --- |
| [F-50](02-FRD.md#f-50) · SDM | `/sdm/karyawan`, `/sdm/lokasi`, `/sdm/shift`, `/sdm/roster` | Profil kerja, lokasi, radius, shift dan kalender roster. | Tampilkan tanggal khusus dan shift lintas hari. Batasi data gaji. |
| [F-51](02-FRD.md#f-51) · Presensi dan portal | `/sdm/presensi`, `/sdm/koreksi`, `/portal-staf` | Status masuk/keluar, alasan penolakan, bukti, koreksi dan slip pribadi. | Sediakan koreksi manual saat perangkat tidak tersedia. Biometrik menunggu D-03. |
| [F-52](02-FRD.md#f-52) · Payroll | `/sdm/payroll`, `/sdm/kasbon` | Periode, pegawai, komponen, potongan kasbon, THP dan selisih dibanding periode lalu. | Kunci batch final. Pembayaran terpisah. Slip hanya bagi pemilik atau petugas berizin. |
| [F-60](02-FRD.md#f-60) · Asisten | `/asisten`, `/asisten/pos`, `/asisten/ruang/:fungsi`, `/asisten/proposal`, `/asisten/riwayat`, `/asisten/provider` | Ruang per fungsi, sumber dan tanggal data, perubahan diusulkan, pengambil keputusan dan audit. | Proposal kedaluwarsa atau akses dicabut menghentikan eksekusi. |
| [F-61](02-FRD.md#f-61) · Studio | `/studio`, `/studio/inspirasi`, `/studio/proyek/baru`, `/studio/kredit` | Brief, referensi, rasio, pratinjau, progres, aset dan kredit tersedia/ditahan. | Tampilkan hasil gagal dan status pelepasan kredit. Aset privat. |

## Pemulihan dan aksesibilitas

| Kondisi | Respons pengguna |
| --- | --- |
| Memuat atau kosong | Tampilkan kerangka sementara. Bedakan “Belum ada transaksi” dengan “Tidak ada hasil untuk filter ini”. Tawarkan Buat hanya jika berizin atau Hapus filter. |
| Validasi 400/422 | Tampilkan ringkasan dan pesan pada field, misalnya “Baris 2 melebihi sisa PO sebanyak 1 unit”. Pertahankan masukan draf. |
| 401/403/404 | Minta login ulang pada sesi berakhir. Tampilkan akses terbatas bila aksi dilarang. Gunakan pesan generik saat objek tidak ditemukan. Kosongkan data yang izinnya dicabut. |
| 409 | Tampilkan versi dan status terkini. Untuk konflik data, tawarkan bandingkan lalu muat ulang. Untuk kunci berbeda isi, hentikan pengulangan otomatis. |
| 429/503 atau putus jaringan | Tampilkan waktu percobaan yang diizinkan dan ID permintaan. Untuk mutasi, periksa status server sebelum mencoba kembali. Jangan mengklaim pembayaran berhasil saat status belum pasti. |
| Job 202 | Tampilkan nomor pekerjaan, antrean, progres, hasil dan tautan kesalahan sesuai izin. Unduh hanya setelah sukses dan masih berhak. |

Uji keyboard dan pembaca layar pada desktop, tablet dan ponsel. Fokus tetap terlihat setelah dialog, zoom dan perubahan status. Tampilkan ikon beserta teks. Saat akses dicabut, uji juga header, kolom biaya, pencarian, unduhan dan notifikasi. Pada draf yang dikembalikan, tampilkan alasan dan minta pengajuan baru bila isi berubah.

---

**Acuan**  [05-desain-ui](../05-desain-ui.md) · [01-katalog-fitur](../01-katalog-fitur.md) · [04-kontrak-api](../04-kontrak-api.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](09-API-Architecture.md) · [Berikutnya](11-Security-Architecture.md)
