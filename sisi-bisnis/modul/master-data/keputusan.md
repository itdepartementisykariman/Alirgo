# Master data operasional (M12): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Data wajib pemasok dibedakan menurut badan usaha, perorangan, dan kontraktor. Yang kurang hanya diperingatkan (TA-10). Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K91, K98 |
| Kode barang memakai nomor urut, misalnya `MAT-000123` (TA-11). Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K80, K98 |
| Daftar awal jenis biaya tanpa PO dipakai. Koreksi dan contoh buktinya menyusul (TA-09). Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K94, K98 |
| Pemetaan sumber data selesai 19 Februari 2027, sebelum migrasi uji 1–5 Maret (TA-13). Diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K93, K98 |
| Tipe unit, cara bayar, dan daftar unit dimuat lewat layar impor yang sama dengan barang dan pemasok. Data pembeli berjalan lewat layar saldo awal | 31 Des 2026 | DOC-25 K97 |
| Data pemasok mencatat jenis kontraktor: badan usaha, mandor borongan, atau tukang harian. Boleh kosong dengan peringatan. Bentuk kolomnya diputuskan tim proyek, terbuka untuk koreksi | 31 Des 2026 | DOC-25 K84, K98 |
| Aturan ganti nama dan pindah unit diubah Finance Administrator dan disetujui Finance Controller, bukan lagi oleh DBO | 31 Des 2026 | DOC-25 K86 |
| Parameter grup dan kebijakan PT yang melonggarkan pemeriksaan juga butuh persetujuan Finance Controller, dan disimpan di tabel pengaturan yang sama | 31 Des 2026 | DOC-25 K93 |
| Pengaturan operasional disimpan per grup, PT, atau project. Yang melonggarkan pemeriksaan atau mengubah jurnal disetujui Finance Controller | 30 Des 2026 | DOC-25 K74 |
| Setiap pengaturan punya satu pengelola. DBO mengubah masa keep, masa booking, pengingat, dan tampilan stok publik untuk project-nya | 30 Des 2026 | DOC-25 K76, K77 |
| Tarif PPN dan PPh disimpan di satu tabel menurut tanggal berlaku. Tarif baru disetujui Finance Controller | 30 Des 2026 | DOC-25 K75 |
| Isi berkas data awal yang sama hanya bisa disimpan sekali per PT dan jenis data. Uji boleh diulang | 29 Des 2026 | DOC-25 K60 |
| Data dan stok gym dipindah dari sistem GFC setelah ringkasan kasir harian siap, bukan otomatis saat go-live | 28 Des 2026 | DOC-25 K43 |
| Setiap PT punya satu akun default pendapatan dan satu akun default beban. Akun default per kelompok barang menjadi usulan pengembangan | 16 Des 2026 | DOC-25 A2 |
| NPWP memakai 16 digit, orang pribadi memakai NIK, dan kode tempat usaha (NITKU) memakai 22 digit, sesuai standar DJP | 16 Des 2026 | DOC-25 A6 |
| Daftar satuan standar awal sudah ada dan bisa ditambah kapan saja | 16 Des 2026 | DOC-25 A9 |
| Rating pemasok diperbarui tim Procurement. Penilaian pemasok dengan bobot dikerjakan setelah go-live | 16 Des 2026 | DOC-25 TA-10b, B7 |
| Master Kontrak tidak ikut go-live. Nomor kontrak dan periodenya diisi sebagai teks | 16 Des 2026 | DOC-25 K1 |
| Akun untuk barang, pelanggan, dan pemasok hanya bisa diubah Finance | 8 Des 2026 | R-34.15, DOC-22 F-07 |
| Barang, pelanggan, dan pemasok didaftarkan sekali untuk seluruh grup; akunnya diatur per PT | 7 Des 2026 | D-OPS-01, D-OPS-02 |
| Satu gudang milik satu PT | 7 Des 2026 | D-OPS-03 |
| Data yang sudah dipakai tidak dihapus, hanya dinonaktifkan | 7 Des 2026 | D-OPS-10 |
| Batas kredit ditetapkan per pelanggan, bukan per kelompok pelanggan | 7 Des 2026 | QD-OPS-16 |

## Perlu dijawab

Tidak ada yang perlu dijawab sekarang.

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 1 | Isi pemetaan 23 spreadsheet Procurement dan data unit selain GFC, paling lambat 19 Februari 2027 (TA-13) | Hanya data GFC yang bisa dipindahkan | Procurement, Finance, Properti |
| 2 | Status PKP dan tanggal mulainya untuk tiap PT, paling lambat 19 Februari 2027 (TA-59) | Sistem tidak tahu PPN pembelian mana yang masuk 1140 | Finance Controller |
| 3 | Vendor yang memakai tarif pajak khusus, misalnya jasa pengiriman paket (TA-47) | Kelas tarifnya belum bisa disiapkan, sehingga PPN-nya selalu berbeda dari hitungan sistem | Accounting |
| 4 | Contoh bukti untuk tiap jenis biaya, dan koreksi daftar awalnya bila ada (TA-09) | Bukti wajibnya memakai daftar awal | Finance, Accounting |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

### Menunggu konsultan pajak

Sistem memakai posisi aman sampai ada jawaban (DOC-25 K98). Tarifnya bisa diubah tanpa mengubah program.

| Hal | Yang dipakai sementara |
|---|---|
| Rumus PPN 12% × 11/12 untuk 2027 (TA-47) | Tetap dipakai sebagai isian awal CFG-P07 |
| Tarif PPh jasa konstruksi, termasuk jasa perencana dan pengawas (TA-58) | Isian awal CFG-P09. PPh dibulatkan ke rupiah terdekat |

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Harga barang | Diisi pengelola barang |
| Barang habis pakai dan jasa tanpa akun beban sendiri | Akun bebannya wajib diisi per barang |
| Daftar alasan selisih stok | Dikelola Kepala Gudang |
| Pelanggan dan pemasok baru (OQ-WF-02) | Didaftarkan langsung oleh pengelola data, tanpa langkah persetujuan |
| Yang boleh membuka NIK pemasok | Pengelola data pemasok dan role Finance yang diberi hak `supplier.identity` (DOC-25 K91) |
| Perubahan rekening pemasok | Diperiksa orang selain penginputnya (R-34.27) |
| Halaman depan menu Settings | Kotak pencarian pengaturan dan jumlah pengaturan yang masih kosong. Jadwalnya diputuskan PM (DOC-25 K76) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan layar akun default | PT baru bisa diaktifkan setelah layar ini jadi, jadi sebagian dikerjakan lebih awal |
| Kolom NIK pemasok perorangan | NIK dipakai sebagai nomor pajak dan disimpan di kolom yang sama dengan NPWP. Belum ada kolom terpisah |
| Bentuk tabel pengaturan dan tarif pajak | Usulannya dipakai dan dikunci 15 Januari 2027. Koreksi Tech Lead bisa mengubah nama kolom, bukan cara kerjanya |
| Harga beli per kota | Belum tersedia di modul ini. Dikerjakan bersama modul SPK dan pengeluaran |
| Pengelompokan satuan panjang dan luas | Mencegah meter dikonversi ke meter persegi |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/master-data/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-19](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Katalog-Master-Data_DOC-19.md) §1, §4, §7, dan §8, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
