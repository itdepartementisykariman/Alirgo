# Pembelian (M14): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Hanya PO bertermin CBD yang ditagih dan dibayar sebelum barang datang. COD dan TOP menunggu barang | 15 Des 2026 | DOC-26 M-06 |
| Penerimaan barang dicatat QC, Admin Logistik, atau staf procurement cabang dengan foto ber-watermark. Petugas gudang juga boleh | 15 Des 2026 | DOC-26 M-08, DOC-18 §3.3 |
| Pembuat PO boleh mencatat penerimaan barangnya sendiri | 7 Des 2026 | CFG-PU09 |
| Batas Rp 500.000 hanya berlaku untuk barang. Pengeluaran biaya tanpa PO tidak dibatasi nominal, tetapi di atas Rp 500.000 muncul peringatan dan alasan wajib diisi | 16 Des 2026 | DOC-25 B6a, CFG-PU02, CFG-PU13 |
| Penyetuju pengeluaran jenis biaya: staf, lalu SPV, lalu DBO | 16 Des 2026 | DOC-25 K4 |
| Nomor dokumen unik per PT, berurutan, memuat tahun, dan tidak bisa diubah manual | 16 Des 2026 | DOC-25 B3 |
| Saat go-live cukup dicatat alasan memilih vendor serta harga awal dan akhir. Penilaian berbobot dan log negosiasi menyusul | 16 Des 2026 | DOC-25 B7 |
| Semua Purchase Request disetujui PM, tanpa batas nilai | 15 Des 2026 | DOC-26 M-01, FR-PU-002 |
| PO hanya dua tingkat: SPV Procurement, lalu Kepala Procurement mulai Rp 5.000.000. Dirut Grup tidak lagi menyetujui PO | 15 Des 2026 | DOC-26 M-05, CFG-PU10 |
| Vendor yang belum terdaftar butuh minimal 3 penawaran, dan harga final ditetapkan di pusat | 15 Des 2026 | DOC-26 M-03, CFG-PU11 |
| Satu permintaan boleh menjadi beberapa PO, satu PO per vendor | 15 Des 2026 | DOC-26 M-04 |
| Termin barang CBD, COD, atau TOP. Tidak ada DP | 15 Des 2026 | DOC-26 M-06, CFG-PU12 |
| Barang boleh datang bertahap. Foto ber-watermark diunggah QC, Admin Logistik, atau staf procurement cabang | 15 Des 2026 | DOC-26 M-07, M-08 |
| Cabang bisa memantau pesanan: disetujui, di vendor, dikirim, tiba. Status pembayaran tidak ditampilkan | 15 Des 2026 | DOC-26 M-09 |
| Harga beli dicatat per kota dan menjadi acuan harga (HSP) untuk RAB | 15 Des 2026 | DOC-26 M-10, M-13 |
| Belanja langsung barang diketahui Kepala Procurement. Penggantiannya lewat Voucher Pengeluaran | 15 Des 2026 | DOC-26 X-07 |
| Barang tanpa DP boleh dibayar sebelum datang | 11 Des 2026 | CFG-PU03 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Apa format final nomor Purchase Request dan PO? Mohon contoh PO yang berlaku sekarang, dan pastikan form Excel cabang ikut diganti (OQ-PRC-04, OQ-PRC-11) | Sementara nomor permintaan seperti `001/07/PR/GKJ/2026`, dan nomor PO mengikutinya. Bila berubah setelah dipakai, nomor di satu tahun menjadi campur | Procurement |
| 2 | Siapa boleh membatalkan permintaan, PO, pesanan penjualan, atau surat jalan yang sudah disetujui, dan apakah pembatalannya perlu persetujuan? (OQ-WF-07) | Tombol batal tidak dibuat dulu | Finance, Operasional |
| 5 | Kapan syarat 3 penawaran boleh dikecualikan, dan apakah sistem menolak atau cukup memperingatkan? Siapa yang mengisi kolom persetujuan di form komparasi? (OQ-PRC-14, OQ-PRC-15) | Sementara PO ditolak, kecuali Kepala Procurement menyetujui alasannya | Procurement |
| 7 | Apakah Purchase Request wajib memuat perkiraan harga? Form cabang sekarang tidak punya kolomnya (OQ-PRC-12) | Sementara tidak wajib, sehingga peringatan melebihi RAB baru bisa muncul di PO | Procurement, Finance |
| 8 | Apa arti kolom Order By (HO atau cabang), dan apakah PO yang dibeli HO berbeda alur atau penyetujunya? (OQ-PRC-13) | Sementara satu alur untuk semua PO | Procurement |
| 9 | Siapa SPV untuk pengajuan jenis biaya, dan bagaimana pengajuan dari HO yang tidak punya BU atau project? Apakah belanja barang tetap cukup diketahui Kepala Procurement? (TA-14) | Belanja langsung hanya bisa dipakai untuk barang | Finance, HR/Organisasi |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 Des 2026).

Ditanyakan di modul lain, jadi tidak perlu dijawab dua kali:

- Pengganti penyetuju yang berhalangan: [Voucher](../voucher/keputusan.md#perlu-dijawab) nomor 1

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| PO barang di bawah Rp 500.000 | Boleh tanpa Purchase Request dan memakai seri nomor sendiri (CFG-PU01, CFG-PU02) |
| Barang CBD yang datang kurang atau tidak datang | Sisanya tampil di laporan diterima belum ditagih, dan ditindaklanjuti manual |
| Belanja yang dipecah menjadi beberapa nota | Hanya muncul peringatan |
| Material alam dari warga (OQ-PRC-05, ditunda) | Cukup nota atau kuitansi dan foto barang |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Tempat menyimpan langkah persetujuan | Menahan tombol setuju dan tolak. Urutan penyetuju tidak berubah |
| Pelacakan pesanan, watermark foto, harga per kota, dan nomor baru tercatat di tahap SPK yang belum boleh dibangun | Diusulkan dimajukan ke tahap pembelian, supaya cabang tidak memakai cara lama dulu |
| Voucher Pengeluaran baru ada setelah tahap SPK | Sementara itu pembayaran memakai pemeriksaan Accounting dan persetujuan Finance yang sudah ada |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/pembelian/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-26](../../hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §2, §4–§6, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.
