# Penjualan unit properti (M18): alur

Modul ini mengurus penjualan unit properti sejak proyeknya disetujui sampai unitnya lunas, termasuk bila pembeli batal. Unit yang sudah dipilih pembeli langsung terkunci, sehingga tidak terjual dua kali. Setiap uang masuk diperiksa Finance proyek, dan belum menjadi pendapatan selama unitnya belum diserahkan.

| | |
|---|---|
| Dipakai oleh | Sales, Admin Properti, Finance proyek, Supervisor Lokasi, dan DBO. Accounting memeriksa uang keluar dan mencocokkan buku besar. Finance HO mencocokkan rekening koran |
| Kapan | Setiap proyek atau tahap baru akan dijual, setiap ada keep, booking, PPJB, atau uang pembeli, dan setiap ada pembatalan |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

```mermaid
flowchart TD
    A["Admin Properti<br/>Muat tipe dan daftar unit"] --> B["Finance proyek<br/>Isi harga terendah, HPP anggaran, titik impas"]
    B --> C{"DBO<br/>Proyek disetujui?"}
    C -->|Tidak| A
    C -->|Ya| D["Sales atau Admin<br/>Keep atau booking, unit terkunci"]
    D -->|"Minta diskon"| E{"DBO<br/>Diskon disetujui?"}
    E -->|Ya atau tidak| D
    D --> F["Admin Properti<br/>Unggah bukti bayar"]
    F --> G["Finance proyek<br/>Cocokkan dengan bank, terima bukti"]
    G --> H["Admin Properti<br/>Ajukan PPJB"]
    H --> I["Finance proyek<br/>Periksa harga, diskon, jadwal bayar"]
    I --> J["Admin Properti<br/>Tandai PPJB ditandatangani"]
    J --> K["Finance proyek<br/>Terima DP dan angsuran sampai lunas"]
    D -->|"Pembeli batal"| L["Supervisor Lokasi, atau DBO setelah PPJB<br/>Setujui pembatalan"]
    J -->|"Pembeli batal"| L
    L --> M["Finance proyek<br/>Tetapkan potongan, kembalikan uang"]
```

Uang sebelum PPJB ditandatangani dicatat sebagai titipan (2121), sesudahnya sebagai uang muka (2122). Finance pusat hanya melihat dan tidak menjadi langkah tunggu. Gambar tiap bagiannya ada di [Kartu alur penjualan unit](../../alur-proses/Kartu-Alur-Properti-Penjualan-Unit.html).

**Yang ikut go-live 29 Maret 2027 dan yang menyusul**

| Ikut go-live | Menyusul setelah go-live |
|---|---|
| Persetujuan proyek, daftar unit, keep, booking, dan diskon | Skema Produk, yaitu alur khusus per produk |
| Jadwal bayar, bukti bayar, dan penerimaan uang | Lahan dan site plan |
| PPJB, perubahan setelah PPJB, ganti nama, dan pindah unit | RAB rinci dan biaya per unit dari RAB. Sementara HPP anggaran diketik Finance proyek |
| Pembatalan dan pengembalian uang | SPK kontraktor, paket pertama setelah go-live |
| Laporan stok unit, umur tagihan, uang pembeli, dan PPN | Serah terima. Sementara pendapatannya dijurnal manual oleh Accounting |
| Pembeli yang sudah berjalan sebelum go-live | Rencana Harga dan pengajuan harga terpusat |

Langkah di bawah disalin dari SOP yang masih draft. "Sales Admin" di teks SOP adalah Admin Properti. Yang belum final: isi PPJB dan akadnya, PPN uang pembeli, penjualan kavling dan makam, serta bukti pajak ganti nama. Lihat [keputusan.md](keputusan.md#perlu-dijawab). Tanda "perlu konfirmasi" pada TA-32, TA-34, dan TA-56 di teks SOP sudah diputuskan tim proyek 31 Des 2026 dan terbuka untuk koreksi (DOC-25 K98); hanya tarif PPh di TA-56 yang masih dipastikan.

## Menyiapkan proyek sebelum dijual

_Kartu alur A dan FD-45. Belum ada SOP tersendiri._

| Item | Isi |
|---|---|
| Tujuan | Unit hanya ditawarkan setelah proyeknya siap dan harganya ditetapkan. |
| Pelaksana | Admin Properti (data dan pengajuan); Finance proyek (harga terendah, HPP anggaran, titik impas); DBO (persetujuan). |
| Frekuensi/pemicu | Satu kali per proyek, lalu sekali lagi untuk setiap tahap baru. |
| Menu | Master Data Import (SCR-57), Sales → Project Sales Approval (SCR-69), Approval Inbox (SCR-13) |

**Langkah**

1. Admin Properti memuat tipe unit dan daftar unit dari Excel. Unit yang sudah terjual ditulis TERJUAL supaya ditahan dan tidak terjual dua kali.
2. Finance proyek mengisi harga terendah, HPP anggaran, dan titik impas per tipe, lalu melampirkan hitungannya.
3. Admin Properti mengisi tujuh butir periksa: tata ruang, hak tanah, kepemilikan, PBG, jaminan pembangunan, RAB, dan daftar harga. Butir yang belum lengkap hanya memunculkan peringatan.
4. DBO menyetujui. Unitnya langsung tersedia untuk Sales, kecuali yang harganya di bawah HPP anggaran. DBO yang mengisi harga terendah, HPP anggaran, atau titik impas tidak boleh menyetujui proyek itu.
5. Tipe yang HPP-nya kosong belum dapat dijual sampai Finance proyek mengisinya dan DBO menyetujuinya.
6. Tahap baru diajukan terpisah. Penjualan tahap lama tetap berjalan.

## Menjual unit dan menerima uang pembeli

_SOP-35_

> **Status: Draft dari discovery Finance 8 Des 2026** (DOC-23 §3.1). Prinsipnya sudah jelas: **booking fee dan DP belum pendapatan selama PPJB belum ditandatangani**. Penerimaan dicatat langsung di ERP per pelanggan: sebelum PPJB ke akun titipan **2121**, setelah PPJB ke uang muka **2122** (diputuskan 17 Des 2026, DOC-25 K19; kode akun usulan). Bila pembeli batal, uangnya dikembalikan dengan potongan. Pendapatan diakui saat serah terima, bersamaan dengan HPP. Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Accounting (OQ-FIN-07).
>
> **Saat go-live (DOC-25 K30, 25 Des 2026):** penjualan unit dikerjakan di modul penjualan unit, dan uangnya dicatat lewat Payment Entry. Bagian yang bergantung pada keputusan pemiliknya masih **Usulan**.
>
> **Cadangan bila modulnya belum siap (DOC-25 K24):** Accounting membuat voucher jurnal D Bank / K 2121 atau 2122 dengan nama pelanggan dan nomor unit di keterangan, dan rincian per pelanggan tetap dicatat di buku piutang.

| Item | Isi |
|---|---|
| Tujuan | Mencatat penerimaan pelanggan sebelum PPJB tanpa mengakuinya sebagai pendapatan. |
| Pelaksana | Sales Admin (keep, booking, unggah bukti bayar, pengajuan PPJB dan batal); Finance proyek (harga terendah, HPP anggaran, verifikasi, penerimaan, pemeriksaan PPJB); Supervisor Lokasi (pembatalan sebelum PPJB); DBO (persetujuan proyek, perubahan harga, diskon, dan pembatalan setelah PPJB); Accounting (verifikasi pengeluaran, pengakuan pendapatan). |
| Frekuensi/pemicu | Setiap keep, booking, penerimaan booking fee, DP, atau angsuran. |
| Prasyarat | Pelanggan terdaftar (SOP-27); harga terendah dan HPP anggaran per tipe unit sudah diisi Finance proyek; proyek, atau tahapnya bila baru, sudah disetujui DBO; unit berstatus tersedia. |
| Menu | Sales → Unit Stock (SCR-68), Project Sales Approval (SCR-69), Unit Sale (SCR-70), Payment Proof Review (SCR-71), Unit Cancellation (SCR-72) dan Accounting → Payment Entry (SCR-39) |

**Langkah**

1. Sales Admin memilih unit, pelanggan, jenis pemesanan (keep atau booking), dan **cara bayar**. Harga mengikuti cara bayarnya: cicilan lebih tinggi dari tunai, tetap sejak akad, dan tanpa bunga (DOC-25 K38). Unit terkunci untuk pelanggan itu sampai batas waktunya: isian awal 3 hari untuk keep dan 14 hari untuk booking, dapat diubah DBO untuk proyeknya (DOC-25 K80). Bila pembeli perlu waktu tambahan, lihat **Memperpanjang keep atau booking** di bawah.
2. Sales Admin mengunggah bukti bayar di hari yang sama saat diterima. Tagihan belum berkurang.
3. Finance proyek mencocokkan bukti dengan mutasi bank. Mutasi yang nominalnya sama tampil di sebelah bukti bila sudah diimpor. Bila belum, cek langsung di bank lalu terima; sistem menandainya **"belum cocok bank"** sampai Finance HO mencocokkan (DOC-25 K37). Isi alasan bila mutasi tanggal itu sudah diimpor tetapi tidak ada yang cocok. Bila pengirim tidak jelas, ikuti SOP-36. Bila cocok, Finance menerima bukti itu dan **Payment Entry** terbentuk. Sistem memilih akunnya: D Bank / K **2121** sebelum PPJB, atau K **2122** setelah PPJB (kode usulan). Bila PT sudah PKP dan PPN dipungut, sistem memisahkan PPN-nya ke **2130** (DOC-25 K71). Bila perlakuan PPN belum diisi, muncul peringatan; Finance proyek mengisinya sebelum PPJB diperiksa.
4. Sales Admin mengajukan PPJB, dan Finance proyek memeriksa harga, diskon, serta jadwal bayarnya. Isi **daftar periksa PPJB** (11 butir). Butir tingkat proyek sudah terisi dari penjualan sebelumnya dengan tanda "disalin"; periksa lagi sebelum melanjutkan (DOC-25 K91).
5. Setelah PPJB ditandatangani, saldo titipan pembeli pindah dari 2121 ke 2122 dan jadwal bayar berlaku.
6. Jangan membuat Sales Invoice atau mencatat pendapatan dari uang ini. Pengakuan pendapatan mengikuti kebijakan Accounting (OQ-FIN-07).
7. Finance proyek membuka laporan **umur tagihan unit** (RPT-OPS-23) tiap minggu untuk menemukan angsuran yang terlambat, karena pengingat otomatisnya belum ada (DOC-25 K84).

### Memperpanjang keep atau booking (DOC-25 K90)

1. Sales atau Admin meminta Supervisor Lokasi **sebelum masanya habis**. Unit yang sudah lepas tidak dapat diperpanjang.
2. Supervisor membuka **Unit Stock** atau halaman penjualannya, menekan **Perpanjang**, lalu mengisi alasannya, misalnya "menunggu dokumen dari bank pembeli".
3. Batas waktunya bertambah sebesar masa awal, dan harganya tetap. Contoh: booking 5 April habis 19 April, lalu diperpanjang sampai 3 Mei.
4. Hanya **satu kali**. Setelah itu pembeli mengajukan PPJB, atau unitnya lepas.
5. Bila Supervisor sendiri penjualnya, atau lokasinya belum punya Supervisor, DBO yang memperpanjang.

### Batas uang masuk 80% (DOC-25 K91)

1. Selama daftar periksa PPJB belum lengkap, jangan menerima lebih dari **80% harga** tanpa PPN. Ini larangan undang-undang.
2. Pembeli tunai paling sering melewatinya. Buat jadwalnya paling banyak 80% di awal, dan sisanya setelah PPJB. Contoh: harga Rp 285.000.000, paling banyak Rp 228.000.000.
3. Bila uangnya sudah terlanjur masuk, tetap catat. Sistem memperingatkan, lalu Legal dan Finance proyek melengkapi syaratnya.

**Kavling tanpa rumah dan petak makam** belum dapat dijual di sistem sampai Legal menjawab per proyek (DOC-25 K91).

### PPN rumah 2027 (DOC-25 K90)

Finance proyek memakai perlakuan **dipungut** sampai peraturan PPN rumah 2027 terbit. Sales **tidak menjanjikan bebas PPN**. Contoh: harga Rp 300.000.000 yang fasilitasnya gugur menimbulkan PPN Rp 33.000.000. Pilih "ditanggung pemerintah" hanya setelah peraturannya terbit dan syarat penjualan itu diperiksa.

### Bila pembeli mengeluh (mulai 1 April 2027, sampai modulnya dibuat; DOC-25 K90)

1. Semua keluhan diterima **Admin**, lalu dicatat di satu lembar per proyek. Kolomnya: nomor, tanggal, unit, jenis, isi keluhan, sudah serah terima atau belum, penanggung jawab, target selesai, ditanggung oleh, biaya, dan tanggal selesai.
2. Penanggung jawabnya: PM atau pengawas untuk fisik dan jadwal, Legal atau Admin untuk dokumen, Finance proyek untuk pembayaran.
3. Supervisor Lokasi mengingatkan yang lewat target. Yang lewat 30 hari dilaporkan ke DBO (**Usulan**).
4. Biaya perbaikan setelah serah terima tetap dicatat di ERP dengan jenis biaya "Perbaikan garansi" (akunnya menunggu workshop akun).
5. **Jangan menulis NIK atau nomor rekening** di lembar itu.

### Bila pembeli minta ganti nama (sejak booking, DOC-25 K86)

1. Sales Admin membuka penjualannya, pilih **Ganti nama pembeli**, lalu pilih alasannya dan unggah dokumennya.

| Alasan | Dokumen | Bukti pajak |
|---|---|---|
| Koreksi ejaan atau nomor identitas, orangnya sama | KTP | Tidak diminta |
| Ahli waris | Surat kematian dan surat keterangan waris | Surat Keterangan Bebas (SKB) |
| Orang tua–anak, tanpa bayaran | Kartu keluarga dan surat hibah | SKB |
| Keluarga lain, atau ada bayaran | Kartu keluarga dan pernyataan | Bukti setor pajak yang sudah diteliti kantor pajak |

2. DBO menyetujui atau menolak.
3. Minta pembeli lama menyerahkan bukti pajaknya. **Jangan menandatangani perubahan sebelum bukti itu ada.** Selama menunggu, cicilan tetap diterima atas nama lama.
4. Finance proyek memeriksa bukti pajak dan mengisi nomornya. Setelah itu nama baru berlaku. Uang yang sudah masuk tetap di unitnya.
5. Accounting melaporkan perubahan ke kantor pajak paling lama 20 hari setelah akhir bulan, lalu mengisi tanggal lapornya.

Bila penggantinya orang di luar keluarga, catat sebagai batal lalu penjualan baru. Daftar alasan dan dokumen ini **perlu konfirmasi** konsultan pajak dan Legal (TA-53).

### Bila pembeli minta pindah unit (sejak booking, DOC-25 K86)

1. Sales Admin memilih **Pindah unit** dan unit tujuannya. Unit tujuan harus tersedia, dan berada di PT serta proyek yang sama.
2. DBO menyetujui atau menolak. Setelah disetujui, uang terbawa utuh, harga mengikuti harga hari itu, dan unit lama kembali tersedia.
3. **Contoh:** uang masuk Rp 60.000.000 dan unit baru Rp 330.000.000, sisanya Rp 270.000.000.

### Bila harga perlu diubah setelah proyek disetujui (DOC-25 K39)

1. Sales Admin mengajukan perubahan harga jual atau kenaikan cicilan. Finance proyek mengajukan perubahan harga terendah atau HPP anggaran. Satu pengajuan boleh untuk banyak unit, dan alasannya wajib diisi.
2. DBO menyetujui atau menolak. Pengaju tidak boleh menyetujui sendiri. Harga jual di bawah harga terendah ditandai peringatan. Harga jual di bawah HPP anggaran **ditolak sistem** saat diajukan (DOC-25 K82). Perubahan HPP anggaran diberitahukan ke Direktur Utama.
3. Selama menunggu, Sales tetap menjual dengan harga lama. Setelah disetujui, harga baru berlaku untuk pembeli berikutnya; yang sudah keep, booking, atau PPJB tidak berubah.

Potongan untuk satu pembeli bukan perubahan harga. Ajukan sebagai diskon. DBO yang memutuskan. Bila harganya di bawah HPP anggaran, sistem **menolak** pengajuannya dan tidak ada yang dapat menyetujuinya; kurangi diskonnya (DOC-25 K82).

### Mengisi HPP anggaran (DOC-25 K56)

Finance proyek mengisinya sekali per tipe unit bersama harga terendah, lalu melampirkan hitungannya. **Unit yang HPP anggarannya belum diisi belum dapat di-keep atau dibooking** (DOC-25 K83). Bila tanda "HPP belum diisi" muncul di daftar unit, hubungi Finance proyek. Setelah proyek berjalan, HPP diajukan lewat perubahan harga, dan unitnya dapat dijual begitu DBO menyetujui. HPP proyek yang sudah berjualan harus terisi sebelum go-live.

| Komponen | Masuk HPP anggaran |
|---|---|
| Tanah, bangunan, izin, sarana | Ya |
| PPN atas bahan dan jasa pembangunan | Ya, bila PT belum PKP. Bila sudah PKP, tidak (DOC-25 K75) |
| Operasional, fee, pajak lain, laba | Tidak, masuk ke harga terendah. Operasional, fee, dan PPh juga masuk ke titik impas. Biaya alat dan pengawas sementara ikut operasional, sampai Accounting menjawab (DOC-25 K90) |

**Contoh (angka karangan):** tanah Rp 60.000.000 + bangunan Rp 120.000.000 + izin dan sarana Rp 20.000.000 = HPP anggaran Rp 200.000.000. Harga setelah diskon Rp 205.000.000 diputuskan DBO, sedangkan Rp 195.000.000 ditolak. Isi komponennya diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi Accounting.

### Mengisi titik impas dan harga terendah (DOC-25 K89)

Titik impas adalah harga jual saat labanya nol. Finance proyek mengisinya per tipe unit, bersama HPP anggaran dan harga terendah.

| Yang dihitung | Rumus | Contoh (angka karangan) |
|---|---|---|
| Titik impas | (HPP + operasional per unit) ÷ (100% − fee − PPh) | (200 + 10) ÷ 95% = Rp 221.052.632 |
| Harga terendah tunai | (HPP + operasional per unit) ÷ (100% − laba − fee − PPh) | (200 + 10) ÷ 80% = Rp 262.500.000 |
| Harga terendah cicilan | Harga terendah tunai + kenaikan. Bila dikosongkan, sistem menghitungnya | 262,5 + 15 = Rp 277.500.000 |

1. Pakai satu lembar hitungan Excel yang sama untuk semua proyek. Kolomnya: proyek dan tipe, jumlah unit, tanah, bangunan, izin dan sarana, HPP, operasional, laba, fee, PPh, titik impas, harga terendah tunai, harga terendah cicilan, selisih ke RAB, dan sumber tiap angka.
2. Cocokkan biaya bangunan semua unit dengan RAB. RAB belum termasuk PPN, jadi samakan dulu bila PT belum PKP. Selisihnya ditulis dan dijelaskan, tidak menahan pengajuan.
3. Ketik angkanya di **Project Sales Approval**, lalu lampirkan lembarnya. DBO menetapkannya saat menyetujui proyek.
4. Unit sudut atau yang tanahnya lebih dibuat sebagai tipe tersendiri, supaya biaya tanah tambahannya ikut dihitung.
5. Tinjau ulang saat RAB direvisi, sebelum tahap baru dibuka, dan paling lama tiap 6 bulan. Perubahannya diajukan ke DBO.

Harga di bawah titik impas **boleh disetujui DBO**, tetapi sistem memberi tahu bahwa penjualannya rugi. Contoh: harga Rp 215.000.000 berarti rugi Rp 5.750.000. Format hitungannya sudah dipakai (DOC-25 K98). Besar fee dan operasional diisi Finance proyek, dan PPh penjual memakai 2,5% sampai dipastikan Accounting (TA-56).

### Bila pembayarannya tidak biasa (DOC-25 K54)

| Keadaan | Yang dilakukan |
|---|---|
| Pembeli membayar lebih | Terima seperti biasa. Kelebihannya mengurangi angsuran berikutnya. Bila sudah lunas semua, kembalikan lewat Payment Entry |
| Satu transfer untuk dua unit | Unggah bukti yang sama di tiap unit dengan bagiannya, dan isi nilai transfer penuhnya |
| Bukti dikirim setelah unit lepas | Unggah di penjualan lamanya. Bila pembeli booking lagi, Finance proyek memindahkan uangnya ke penjualan baru. Bila tidak, kembalikan penuh |
| Sistem memperingatkan bukti mirip | Bandingkan dengan bukti yang disebut. Tolak bila ternyata bukti yang sama |
| Bukti diterima di pembeli yang salah | Finance proyek menekan **Batalkan penerimaan** dan mengisi alasan, memindahkan bukti ke penjualan yang benar, lalu menerimanya |
| Pembeli membayar tunai di lokasi | Utamakan transfer. Bila tetap tunai, admin yang ditunjuk menerimanya, atau Supervisor Lokasi bila adminnya merangkap Sales. Beri kuitansi, setor ke rekening proyek paling lama 1 hari kerja, lalu unggah bukti setornya. Sales tidak menyimpan uang (DOC-25 K80, K98) |

### Bila pembeli menunggak setelah PPJB (DOC-25 K88)

| Tunggakan tertua | Yang menangani | Yang dilakukan |
|---|---|---|
| 1–30 hari | Sales dan admin | Menghubungi pembeli, menanyakan sebabnya, dan mencatat janji bayar |
| 31–60 hari | Supervisor Lokasi | Menemui atau menelepon, lalu mengirim surat peringatan pertama |
| 61–90 hari | DBO | Memilih jadwal ulang, atau mengirim peringatan terakhir dengan tenggat 14 hari |
| Lebih dari 90 hari | DBO | Memutuskan batal atau tidak |

1. Buka **Sales → Unit Sale**, lalu saring **Menunggak**. Bila tandanya "Menunggu pemeriksaan bukti", selesaikan buktinya dulu.
2. Tulis hasilnya lewat **Catat tindak lanjut**. Surat dibuat di luar sistem, lalu suratnya dan bukti kirimnya diunggah.
3. Tanyakan apakah pembeli menahan bayar karena ada keluhan. Bila ya, selesaikan keluhannya lebih dulu.
4. Jadwal ulang diajukan sebagai addendum. Harganya tidak naik dan tidak ada denda.
5. Bila tetap tidak dibayar, Sales Admin mengajukan batal dengan alasan menunggak. Lampirkan surat peringatan terakhir, surat pembatalan dari perusahaan, dan bukti kirim keduanya. Tanpa itu sistem menolak. DBO yang menyetujui.
6. Bila uang kembali tidak dapat dikirim, jangan dijadikan pendapatan. Nilainya tetap tercatat atas nama pembeli sampai dibayar.

**Pembeli yang sudah berjalan sebelum go-live** tetap melewati tahap di atas, dan Legal memeriksa PPJB lamanya dulu. Batas 30, 60, dan 90 hari diputuskan tim proyek 31 Des 2026 (DOC-25 K98). Jumlah peringatan dan klausulnya masih **perlu konfirmasi** Legal (TA-55).

Bila pembeli lama itu masih booking, prosesnya sama seperti pembeli baru. Saat PPJB-nya ditandatangani, seluruh uangnya, termasuk yang dibayar sebelum go-live, dipindahkan sistem dari 2121 ke 2122 (DOC-25 K97).

**Contoh:** harga Rp 300.000.000, uang masuk Rp 115.000.000, tunggakan Rp 45.000.000 dengan yang tertua 68 hari. DBO yang menangani. Bila akhirnya batal, potongannya Rp 30.000.000 dan yang kembali Rp 85.000.000.

### Bila pembelian dibatalkan (PP 12/2021 Pasal 22H dan 22L; DOC-25 K19)

| Keadaan | Yang dikembalikan ke pembeli |
|---|---|
| Developer lalai memenuhi jadwal | Seluruhnya |
| Sebelum PPJB, pembeli batal sendiri | Yang diterima dikurangi potongan **paling rendah 20%** dan pajak yang sudah diperhitungkan |
| Setelah PPJB karena kelalaian pembeli, sudah bayar sampai 10% harga | Tidak ada; seluruhnya menjadi hak developer |
| Setelah PPJB karena kelalaian pembeli, sudah bayar lebih dari 10% harga | Yang diterima dikurangi 10% dari harga transaksi |

1. Minta surat pembatalan tertulis dari pembeli (untuk pembeli yang menunggak, lihat bagian sebelum ini), lalu Sales Admin mengajukan pembatalan di sistem dengan alasannya. Unit baru dilepas setelah disetujui **Supervisor Lokasi** (PPJB belum ditandatangani) atau **DBO** (sudah ditandatangani). Yang mengajukan tidak boleh menyetujui sendiri. Pengembalian sebelum PPJB paling lambat **30 hari kalender** sejak surat itu ditandatangani (P-18, boleh diperkecil). Lewat dari itu, PT dikenai denda 1 per mil per hari (lihat "Bila telat mengembalikan").
2. Sistem menghitung usulan potongan dari alasan batal, hanya untuk rumah dan rukos. Untuk wisata, makam, kios, dan kavling kolomnya kosong: isi menurut pasal di formulir booking atau PPJB, atau kembalikan penuh bila pasalnya tidak ada (DOC-25 K91). Finance menetapkannya sesuai tabel dan perjanjian dengan pembeli, lalu membuat Payment Entry pengembalian.
3. Accounting memverifikasi (`payment_entry.verify`), lalu pembayaran disetujui Finance dan ditransfer (FSD R-33.7). Pengembalian mulai Rp 50.000.000 juga disetujui **Finance Controller** (DOC-25 K67, K98). Batas 30 hari kalender di langkah 1 tetap berjalan selama menunggu persetujuan.
4. Potongannya dijurnal D 2121 atau 2122 / K **4190 Pendapatan lain-lain** (DOC-25 K98; kodenya masih dapat diganti sebelum saldo awal dimuat 1 April 2027).
5. Bila PPN dipungut, PPN atas uang yang dikembalikan ikut ditransfer dan mengurangi 2130. Accounting membatalkan atau mengganti faktur pajaknya di Coretax.

**Setiap bulan** (DOC-25 K71): Accounting membuka laporan **PPN uang pembeli** (SCR-73), mencocokkannya dengan 2130, membuat faktur pajak di Coretax untuk **tiap pembayaran**, termasuk yang PPN-nya ditanggung pemerintah (kode transaksi 07, DOC-25 K95), lalu mengetik nomornya di Payment Entry. Selama pengaturan P-16 masih mati, Accounting menghitung PPN dari daftar penerimaan dan menjurnalnya D 2121 atau 2122 / K 2130.

### Bila telat mengembalikan (DOC-25 K95)

| Keadaan | Yang berlaku |
|---|---|
| Batal sebelum PPJB, pembeli yang membatalkan atau developer yang lalai | Denda 1 per mil per hari kalender dari uang yang harus dikembalikan, mulai hari ke-31 (PP 12/2021 Pasal 22H) |
| Batal setelah PPJB | Target 30 hari tetap dipakai sebagai kebijakan sendiri. Pasal 22L tidak menyebut denda |

Sistem hanya menampilkan hari telat dan perkiraan dendanya. Finance proyek yang memutuskan, dan Accounting mencatatnya. Contoh (karangan): yang dikembalikan Rp 30.000.000, telat 10 hari, perkiraan denda Rp 300.000. Apakah denda juga berlaku setelah PPJB dan untuk unit selain rumah **perlu konfirmasi** Legal (TA-62).

**Contoh:** booking fee Rp 5.000.000, pembeli batal sendiri sebelum PPJB. Potongan 20% = Rp 1.000.000, dikembalikan Rp 4.000.000 (belum termasuk pajak).

> **Perlu konfirmasi Legal:** PP 12/2021 mengatur rumah tunggal, rumah deret, dan rumah susun. Pastikan aturan yang dipakai untuk unit selain rumah (mis. wisata dan makam), dan samakan klausul pembatalan di formulir booking dan PPJB.

| Item | Isi |
|---|---|
| Belum tersedia | Format cetak kuitansi (DOC-22 F-08) |
| Referensi | DOC-23 §3.1, FIN-G-05, FIN-G-07; DOC-25 K19, K30; DOC-20 §4.9; BR-OPS-024 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-058 | Unit baru saja diambil orang lain, sedang ditahan, atau proyeknya belum disetujui DBO. Pilih unit lain atau hubungi DBO. |
| OPS-VAL-059 | Diskon belum diputuskan, PPJB belum diperiksa Finance proyek, atau nomor, tanggal, dan scan PPJB belum diisi. Lengkapi dulu. |
| OPS-VAL-060 | Isi alasan: tidak ada mutasi bank yang cocok, atau bukti ditolak. |
| OPS-VAL-061 | Harga unit hanya berubah lewat pengajuan ke DBO. |
| OPS-VAL-062 | Lampirkan surat batal, atau kurangi potongan yang melebihi uang yang diterima. |
| OPS-VAL-064 | Bukti mirip dengan bukti lain. Bandingkan dulu, tolak bila ternyata sama. |
| OPS-VAL-077 | Harga di bawah HPP anggaran. Naikkan harganya atau kurangi diskonnya. |
| OPS-VAL-078 | HPP anggaran tipe itu belum diisi. Hubungi Finance proyek. |
| OPS-VAL-081 | Nama baru belum berlaku. Minta bukti pajak pembeli lama. |
| OPS-VAL-083 | Batal karena menunggak belum lengkap. Lampirkan surat peringatan terakhir, surat pembatalan perusahaan, dan bukti kirimnya. |
| OPS-VAL-085 | Harga di bawah titik impas, jadi penjualannya rugi. DBO tetap boleh memutuskan. |
| OPS-VAL-087 | Masa keep atau booking sudah pernah diperpanjang. Ajukan PPJB, atau biarkan unitnya lepas. |
| OPS-VAL-089 | Kavling tanpa rumah atau petak makam belum dapat dijual. Tunggu jawaban Legal. |

## Memuat pembeli yang sudah berjalan

_SOP-09, sebagian. Layarnya milik [Saldo awal dan tutup buku](../tutup-buku/alur.md)._

Dikerjakan sekali saat go-live, setelah data pelanggan, supaya angsuran lama tidak terbaca menunggak.

| Urutan | Isian | Diisi | Disetujui | Tenggat |
|---|---|---|---|---|
| 1 | Tipe unit dan cara bayar | Properti dan Finance proyek | DBO, lewat persetujuan proyek | 26 Februari 2027; harga dan HPP 5 Maret |
| 2 | Daftar unit | Admin proyek | DBO, lewat persetujuan proyek | 26 Februari 2027 |
| 3 | Pembeli berjalan | Admin proyek | Finance Controller | 26 Februari 2027, diperbarui per 31 Maret |
| 4 | Jadwal bayar | Admin proyek dan Accounting | Finance Controller | 26 Februari 2027, diperbarui per 31 Maret |

- Pembeli ditulis dengan kode pelanggan, **tanpa NIK**.
- Berkas ditolak bila jumlah angsuran tidak sama dengan harga, yang dibayar melebihi tagihannya, satu unit punya dua pembeli, atau PPJB tanpa nomor dan tanggal.
- Total uang pembeli dibandingkan dengan saldo 2121 dan 2122. Selisihnya harus nol, atau seluruhnya dijelaskan daftar pembeli batal yang uangnya belum kembali.
- Pembeli yang batal dan uangnya belum kembali dibereskan sebelum 31 Maret.

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Penjualan barang dan jasa selain unit | [Penjualan](../penjualan/alur.md), ditunda sampai setelah go-live |
| Pembayaran keluar, verifikasi Accounting, dan pajak faktur | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Impor rekening koran, pencocokan, dan uang yang pengirimnya tidak dikenal | [Rekening bank](../bank/alur.md) (M11) |
| Biaya membangun unit dan pembagian bahan ke unit | [Stok](../stok/alur.md) |
| RAB proyek dan pembelian bahan | [Pembelian](../pembelian/alur.md) |
| SPK dan pembayaran kontraktor | [SPK dan Voucher Pengeluaran](../spk-pengeluaran/alur.md) |
| Saldo awal, biaya awal unit yang sedang dibangun, dan pantauan omzet PT | [Saldo awal dan tutup buku](../tutup-buku/alur.md) |
| Data pelanggan dan pengaturan operasional | [Master data](../master-data/alur.md) (M12) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-35 dan SOP-09, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §3.20–§3.23, [Kartu alur penjualan unit](../../alur-proses/Kartu-Alur-Properti-Penjualan-Unit.html). Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/penjualan-unit/spec.md).
