# 05 · Desain dan interaksi antarmuka

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [05-desain-ui](../Reference%20PM/05-desain-ui) · [DOC-09](../DOC/DOC-09_FSD_Functional-Specification.md) · [DOC-11](../DOC/DOC-11_SOP_User-Manual.md) · [DOC-15](../DOC/DOC-15_DASH_Dashboard-Gap-Analysis.md) · [DOC-16](../DOC/DOC-16_MOCK_Mockup-Isykariman-Alignment.md) · [DOC-22](../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md)

**Usulan untuk validasi PM.** Pada revisi `d514031`, isi 05-desain-ui sama dengan 04-kontrak-api. Spesifikasi berikut melengkapi kebutuhan dari README PM, katalog rute, aturan domain, kontrak API, skenario QA dan layar SCR di DOC. Nomor SCR adalah rujukan internal. Rute dan fitur baru belum menjadi persetujuan desain visual.

## Navigasi dan konteks

- Gunakan React, TypeScript, Vite, TanStack Router dan Query. Komponen dasar shadcn/ui meliputi Sidebar, Breadcrumb, Command, Sheet, Dialog, AlertDialog, Tabs, Form, Select dan Toast. Gunakan AG Grid Community untuk daftar operasional. Sediakan tampilan ringkas bagi ponsel.
- Header selalu menampilkan identitas usaha, PT aktif, lokasi/project yang berlaku dan periode bila relevan. Satu PT otomatis terpilih. Untuk beberapa PT, gunakan pilihan terakhir yang masih sah. PT nonaktif hanya tersedia untuk laporan sesuai izin. Pemilih PT tidak mengubah tenant.
- Sidebar mengelompokkan penjualan, pembelian, persediaan, produksi, keuangan, laporan, proyek, kanal, SDM dan layanan sesuai izin. Settings mengatur parameter. Administration mengelola identitas, peran dan audit. Preferensi hanya menyembunyikan menu yang sudah diizinkan.
- Ctrl/Cmd+K mencari menu, produk dan dokumen sesuai hak. Tautan dari modul lain menuju detail kanonik, misalnya Sales → faktur SCR-37 → pembayaran SCR-39. Tombol Kembali mempertahankan filter, halaman dan fokus baris. Tautan mendalam memeriksa izin ulang.
- Jika konteks berganti saat draf belum disimpan, tawarkan Simpan draf, Buang perubahan atau Tetap di sini. Batalkan permintaan lama, kosongkan cache dan data sensitif, lalu muat ulang seluruh filter bergantung PT. Respons konteks sebelumnya tidak boleh merender ulang data.
- Pisahkan halaman publik, portal pegawai dan ruang kerja privat. Jaga agar kop dokumen, mata uang, zona waktu, terjemahan dan tema mengikuti konteks. UI menampilkan label Indonesia, sementara kode status tetap stabil.

## Daftar dan AG Grid

| Bagian | Tampilan dan perilaku |
|---|---|
| Atas | Breadcrumb, judul, konteks dan satu aksi utama sesuai izin. Tombol ekspor, cetak, templat dan pengaturan kolom ada di menu tindakan. |
| Filter | Pencarian, status, periode bisnis, project dan gudang hanya jika relevan. Tampilkan filter aktif dan Hapus filter. Simpan filter aman di URL. Jangan masukkan identitas sensitif, token atau draf ke URL. |
| Daftar | Gunakan identitas baris dari ID server. Kirim filter, sort dan page ke API. Bawaan 25 baris, maksimum 100 dan pencarian 120 karakter. Tambahkan ID sebagai pengurut akhir. Abaikan respons yang sudah digantikan. |
| Kolom | Nomor, tanggal, pihak, project, status, jumlah dan tindakan sesuai modul. Angka rata kanan dengan presisi yang dikonfigurasi. Biaya, margin dan rekening ditampilkan hanya sesuai izin. Status memiliki teks dan ikon. |
| Ringkasan | Pisahkan subtotal halaman dan total semua hasil terfilter dari server. Ekspor memakai filter dan hak kolom yang sama. Tampilkan waktu data, jumlah baris dan status pekerjaan ekspor. |
| Interaksi | Tab untuk masuk/keluar grid, panah menjelajah sel, Enter membuka detail atau menyunting sel draf, Esc membatalkan suntingan. Kembalikan fokus sesudah dialog ditutup. Jangan memposting hanya karena Enter ditekan di sel. |
| Ponsel | Pertahankan nomor, status dan nominal pada baris ringkas. Detail lain melalui panel. Gunakan filter dalam Sheet dan aksi tetap terjangkau. Sediakan pengguliran horizontal lokal untuk tabel komparatif. |

## Pola dokumen dan persetujuan

1. **Draf.** Pilih PT, tanggal, pihak dan sumber. Kunci isian turunan. Jika sumber berubah, jelaskan baris yang harus dihitung ulang sebelum menerapkan perubahan.
2. **Baris.** Tampilkan item, UOM, sisa, jumlah, harga, diskon, pajak, project dan total sesuai jenis. Fokuskan kesalahan pertama serta tampilkan nomor baris. Simpan angka presisi dalam string sampai server mengonfirmasi.
3. **Tinjau.** Ringkas nilai, saldo sebelum/sesudah, pajak dan efek stok atau jurnal. Tampilkan bukti dan calon pemeriksa. Sorot selisih yang memerlukan alasan.
4. **Ajukan.** Kunci tombol saat permintaan berjalan. Kirim versi dan kunci idempotensi yang sama untuk pengulangan perintah yang sama. Draf terkirim menjadi baca saja. Tampilkan riwayat, pelaku, waktu dan alasan.
5. **Keputusan.** Tampilkan hanya aksi yang diizinkan. Pemohon tidak menyetujui dokumen sendiri meski berpindah peran. Tolak atau kembalikan wajib alasan. Dokumen berubah harus diajukan ulang.
6. **Setelah posting.** Tautkan sumber, stok, voucher, GL dan pembalik. Nomor final hanya setelah dikonfirmasi server. Gunakan cetak ulang, retur atau reversal berizin. Jangan menawarkan edit langsung.

## Matriks layar

Gunakan rute lengkap pada [katalog](01-katalog-fitur.md). Setiap baris berikut menjelaskan pekerjaan utama, informasi minimum dan kondisi yang menentukan tindakan berikutnya.

| ID | Ruang kerja | Isi dan tindakan | Kondisi khusus |
|---|---|---|---|
| AL-01 | Masuk dan pilih usaha | Identitas, PT berizin dan preset modul. Lanjutkan ke ringkasan. | Jika belum mendapat akses, tampilkan jalur bantuan tanpa daftar tenant lain. |
| AL-02 | Ringkasan grup | Pilih rentang dan hirarki, lihat neto, HPP, margin, AR/AP dan tren. Buka sumber KPI. | Tampilkan periode dan cakupan aktif. Rasio tanpa penyebut menjadi “Tidak tersedia”. |
| AL-03 | Navigasi | Sidebar, pencarian, notifikasi, bahasa dan tema. Pencarian menampilkan jenis hasil. | Bersihkan pencarian dan notifikasi pada logout. |
| AL-04 | Profil usaha | Pisahkan identitas PT, pemetaan project, outlet, jadwal dan rekening. | Tanggal di luar penugasan menahan simpan. Sembunyikan nomor sensitif. |
| AL-05 | Profil dan akses SCR-23 | Matriks role, periode, scope, undangan, sesi dan pratinjau hak efektif. | Tolak kombinasi terlarang dan jelaskan konflik. |
| AL-06 | Persetujuan dan audit | Antrean menurut jenis, nilai, pengaju, waktu dan langkah. Buka perbandingan versi. | Tampilkan keputusan terbaru bila tugas selesai di sesi lain. |
| AL-07 | Langganan | Paket, harga, periode, penggunaan dan pratinjau retensi. Tinjau pembayaran. | Menunggu konfirmasi hingga webhook sah. Pratinjau tidak menghapus data. |
| AL-08 | Bantuan | Pencarian SOP, formulir masalah atau usulan, langkah dan lampiran. | Berkas sedang diperiksa tidak dapat diunduh. |
| AL-10 | Kasir dan shift | Pemindai dan katalog di kiri, keranjang dan total di kanan. Buka, tahan, bayar, hitung dan tutup. | Pada ponsel tampilkan keranjang sebagai panel. Sembunyikan saldo ekspektasi sampai hitung dikirim. |
| AL-11 | Riwayat kasir | Metode, status, struk dan cetak ulang. Bedakan void, refund dan gangguan printer. | Jika hasil bayar belum diketahui, sediakan Periksa status. Cetak ulang tidak menagih. |
| AL-12 | Meja dan dapur | Status meja, usia tiket dan baris pesanan. Ubah tahap sampai diserahkan. | Tolak perebutan meja dan tampilkan pemilik terkini sesuai hak. |
| AL-13 | Penawaran dan SO SCR-47 | Harga, diskon, limit, tanggal berlaku, jumlah dipesan, dikirim dan sisa. | Pelanggaran harga atau kredit membuka permintaan otorisasi. |
| AL-14 | Faktur SCR-37 dan retur | Pilih DN, tampilkan terkirim, tertagih, sisa retur, kompensasi dan status bayar. | Buka sumber dari Sales. Penerbitan oleh Accounting. Blokir retur berlebih. |
| AL-15 | Pesanan toko | Daftar menurut status bayar, waktu berakhir, pickup dan delivery. Verifikasi dan penuhi. | Pembayaran terlambat masuk peninjauan, tanpa reservasi ganda. |
| AL-16 | CMS dan pengiriman | Bandingkan versi draf dan terbit, pratinjau, lokasi asal, kurir, tarif dan masa berlaku. | Minta penawaran baru bila tarif berakhir. |
| AL-17 | Jasa | Kalender slot, kapasitas, pelanggan, penugasan dan bukti pekerjaan. | Slot penuh menawarkan jadwal lain. Selesaikan hanya setelah bukti ada. |
| AL-18 | Pelanggan | Profil, PIC, transaksi, poin, tier dan voucher. Tampilkan sisa kuota. | Penukaran gagal menjelaskan syarat yang tidak terpenuhi. |
| AL-20 | Item SCR-40/41 | Jenis, SKU, varian, UOM, satuan stok, konversi, batch, harga dan akun PT. | Tolak duplikasi dan konversi tidak kompatibel. |
| AL-21 | Bahan | Pemasok, histori harga, ongkir, diskon, yield dan biaya efektif. | Hasil bersih nol memblokir kalkulasi. |
| AL-22 | Saldo SCR-45/55 | Pohon gudang, saldo fisik, reservasi, tersedia, nilai dan kartu stok per project. | Jika repost berjalan, beri waktu pembaruan terakhir. |
| AL-23 | Transfer dan opname SCR-53/54 | Kolom kirim, transit, terima, rusak dan sisa. Form hitung terpisah dari review. | Konflik versi meminta hitung ulang. Penghitung tidak menyetujui. |
| AL-24 | Pembelian SCR-50/51 | Bandingkan penawaran, PO dan penerimaan. Masukkan terima, tolak, lot dan foto. | Tunjukkan toleransi dan sisa per baris sebelum posting. |
| AL-25 | Tagihan SCR-38 | Bandingkan PO, PR dan PI sejajar. Tandai beda harga, jumlah dan nomor pemasok. | Tahan verifikasi mandiri dan pembayaran saat supplier hold. |
| AL-26 | Produksi | Tampilkan revisi BOM, SPKP, stasiun, waktu, bahan, WIP, hasil dan varians. | Hasil nol masuk tinjauan scrap. Tahan penutupan jika WIP belum terselesaikan. |
| AL-27 | Impor | Unduh template, unggah, periksa jumlah valid/gagal, lihat kesalahan per sel dan commit. | Tampilkan nomor baris dan versi pratinjau. Tolak hash berubah. |
| AL-28 | Kalkulator | Bandingkan simulasi, acuan proyek dan realisasi. Tampilkan HPP, margin, markup dan BEP. | Tolak margin ≥100%. Jika kontribusi ≤0, tampilkan BEP tidak tercapai. |
| AL-30 | Kas dan rekening SCR-30/39 | Filter mutasi, bukti, saldo berjalan dan alokasi. Pratinjau dua sisi transfer. | Periksa project pemakai rekening dan pisahkan hak input dari approval. |
| AL-31 | Aging | Tanggal acuan, mitra, jatuh tempo, saldo terbuka, umur dan dokumen terkait. | Batasi alokasi sampai sisa. Bedakan lunas dari rekonsiliasi bank. |
| AL-32 | Settlement dan payout | Bruto, potongan, neto, saldo ditahan, pencairan dan selisih. Buka detail EDC dan rekening. | Blokir pencairan jika versi rekening berubah atau masih ada selisih. |
| AL-33 | Jurnal SCR-11/12 | Pohon COA, daftar voucher, baris akun/project, debit dan kredit. Buka GL. | Blokir posting jika ada project tidak seimbang walau total PT nol. |
| AL-34 | Bank SCR-31/32 | Rekening koran dan kandidat buku berdampingan. Pilih kecocokan, periksa sisa, tanda tangan. | Ambiguitas meminta peninjauan. Pisahkan penyusun dan penanda tangan sesuai SoD. |
| AL-35 | Laporan | Periode, PT, BU, project, kanal, kasir, mata uang dan versi perhitungan. Ekspor hasil. | Labeli simulasi pajak dengan versi tahun. Batasi biaya dan data gaji. |
| AL-40 | Proyek | Kanban, tabel dan kalender dari data sama. Tampilkan tenggat, prioritas dan anggaran. | Kegiatan privat hanya milik pengguna. Perubahan serentak perlu muat ulang. |
| AL-41 | Pemasaran | Draf, versi disetujui, jadwal, akun tujuan, status terbit dan metrik. | Perubahan sesudah approval membutuhkan persetujuan baru. |
| AL-42 | Komunikasi | Template, segmen, uji kirim, ringkasan pengecualian, pengingat dan log. | Keluarkan kontak opt-out dan faktur yang sudah lunas. |
| AL-43 | Kanal | Pemetaan SKU, SLA, antrean gagal, AWB, pesanan dan settlement. | Izinkan ulang hanya kegagalan aman. Tampilkan waktu sinkronisasi terakhir. |
| AL-44 | Komunitas | Topik, moderasi, acara, kapasitas, tiket dan pemindaian masuk. | Tiket terpakai menampilkan waktu check-in tanpa menambah peserta. |
| AL-50 | SDM | Profil kerja, lokasi, radius, shift dan kalender roster. | Tampilkan tanggal khusus dan shift lintas hari. Batasi data gaji. |
| AL-51 | Presensi dan portal | Status masuk/keluar, alasan penolakan, bukti, koreksi dan slip pribadi. | Sediakan koreksi manual saat perangkat tidak tersedia. Biometrik menunggu D-03. |
| AL-52 | Payroll | Periode, pegawai, komponen, potongan kasbon, THP dan selisih dibanding periode lalu. | Kunci batch final. Pembayaran terpisah. Slip hanya bagi pemilik atau petugas berizin. |
| AL-60 | Asisten | Ruang per fungsi, sumber dan tanggal data, perubahan diusulkan, pengambil keputusan dan audit. | Proposal kedaluwarsa atau akses dicabut menghentikan eksekusi. |
| AL-61 | Studio | Brief, referensi, rasio, pratinjau, progres, aset dan kredit tersedia/ditahan. | Tampilkan hasil gagal dan status pelepasan kredit. Aset privat. |

## Status layar dan pemulihan

| Kondisi | Respons yang dapat ditindaklanjuti |
|---|---|
| Memuat atau kosong | Tampilkan kerangka sementara. Bedakan “Belum ada transaksi” dengan “Tidak ada hasil untuk filter ini”. Tawarkan Buat hanya jika berizin atau Hapus filter. |
| Validasi 400/422 | Tampilkan ringkasan dan pesan pada field, misalnya “Baris 2 melebihi sisa PO sebanyak 1 unit”. Pertahankan masukan draf. |
| 401/403/404 | Minta login ulang pada sesi berakhir. Tampilkan akses terbatas bila aksi dilarang. Gunakan pesan generik saat objek tidak ditemukan. Kosongkan data yang izinnya dicabut. |
| 409 | Tampilkan versi dan status terkini. Untuk konflik data, tawarkan bandingkan lalu muat ulang. Untuk kunci berbeda isi, hentikan pengulangan otomatis. |
| 429/503 atau putus jaringan | Tampilkan waktu percobaan yang diizinkan dan ID permintaan. Untuk mutasi, periksa status server sebelum mencoba kembali. Jangan mengklaim pembayaran berhasil saat status belum pasti. |
| Job 202 | Tampilkan nomor pekerjaan, antrean, progres, hasil dan tautan kesalahan sesuai izin. Unduh hanya setelah sukses dan masih berhak. |

## Uji tampilan

Uji desktop, tablet dan ponsel dengan keyboard dan pembaca layar. Pastikan fokus terlihat, nama kontrol terbaca, pengumuman perubahan status tidak bergantung warna dan zoom tidak menutupi tombol. Pada proses PO 10 → PR 6 → PR 4, periksa sisa 4 lalu 0, pembaruan kartu stok, tautan jurnal, larangan penerimaan berlebih dan kembalinya filter. Pada pergantian PT saat kueri berjalan, pastikan data lama tidak muncul di grid, header, pencarian, ekspor maupun notifikasi.

---

[Sebelumnya](04-kontrak-api.md) · [Indeks](README.md) · [Berikutnya](06-backlog-dan-qa.md)
