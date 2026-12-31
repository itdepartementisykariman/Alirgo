# Terbuka: Penjualan unit properti (M18)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Legal, DPS, konsultan pajak, Manajemen, dan Accounting juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/penjualan-unit/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Di file ini **PE** berarti Payment Entry.

## 1. Keputusan yang memblokir

Tidak ada yang menahan pembuatan tabel dan layar. Yang tertahan adalah pengaktifan atau isinya. Butir pajak, hukum, dan syariah memakai posisi aman sampai dijawab (DOC-25 K98).

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **TA-55 (a) dan (b):** berapa kali peringatan dan berapa hari tenggatnya, klausul apa yang harus ada di PPJB, apakah pembatalannya perlu lewat pengadilan, dan bolehkah potongan 10% dari harga diambil penuh? | Pembatalan pembeli berjalan yang menunggak, sampai PPJB lamanya diperiksa Legal (R-47.15). Layarnya tetap dibangun | PPJB pertama di sistem; bagian Legal 15 Januari 2027 | Legal, DPS |
| 2 | **UJ-14, P-10:** akad apa yang dipakai di PPJB, dan apakah memperpanjang cicilan tanpa menaikkan harga sudah sesuai (R-46.30)? | Isi master `AKAD` dan butir 11 daftar periksa PPJB. Kolomnya boleh kosong dengan peringatan | PPJB pertama di sistem | DPS, Legal |
| 3 | **TA-58 (a), UJ-12, UJ-13:** bolehkah kavling tanpa rumah dan petak makam dijual, menurut penetapan lokasi tiap proyek? | Keep, booking, dan persetujuan jual untuk jenis `LAND` dan `CEMETERY`. P-22 dan P-23 mati (R-45.18) | 15 Januari 2027 | Legal |
| 4 | **TA-45, UJ-10:** apakah uang keep dan booking sudah terutang PPN, bagaimana PPN dibalik saat batal, ke mana pembulatannya, dan apa peraturan PPN rumah 2027? | Menyalakan P-16. Selama mati, PPN dijurnal Accounting tiap bulan. Perlakuan awal untuk 2027 adalah dipungut (R-46.22) | Sebelum P-16 dinyalakan | Konsultan pajak; juga ada di [faktur-pembayaran](../faktur-pembayaran/terbuka.md) |
| 5 | **TA-53 (a) dan (b):** benarkah empat alasan ganti nama beserta dokumen dan bukti pajaknya, dan apakah koreksi ejaan serta penambahan pasangan termasuk perubahan pembeli? | Isi daftar alasan dan jenis bukti pajak (R-46.25). Alurnya tetap dibangun | 15 Januari 2027 | Konsultan pajak, Legal |
| 6 | **TA-58 (a) dan (b):** apakah batas 80% dihitung sebelum atau sesudah PPN, lengkapkah 11 butir daftar periksa, apakah rukos ikut aturan batal rumah, dan siapa yang menanggung PPN bila fasilitasnya gugur? | Isi P-14 dan P-15. Keduanya hanya peringatan, jadi tidak menahan | Daftar periksa 15 Januari 2027; PPN yang gugur sebelum PPJB pertama | Legal, Manajemen |
| 7 | **TA-62:** apakah denda telat mengembalikan juga berlaku setelah PPJB dan untuk unit selain rumah, apakah PPN ikut dihitung, dan dicatat ke akun apa? | Jurnal dendanya. Sistem hanya menampilkan perkiraan (R-47.17) | Sebelum pengembalian pertama yang lewat 30 hari | Legal, DPS, Accounting |
| 8 | **OQ-FIN-07:** kapan dan dengan jurnal apa uang muka 2122 menjadi pendapatan 4120? | Pengakuan pendapatan otomatis, yang ikut modul serah terima setelah go-live. Sementara dijurnal manual oleh Accounting | Sebelum modul serah terima dirancang | Accounting |

### Sudah dijawab (31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Yang bertanda K98 **diputuskan tim proyek, terbuka untuk koreksi**, bukan persetujuan pihak yang disebut di pertanyaannya.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 9 | Struktur tabel SA-20 beserta kolom tambahannya dipakai: ganti nama (TA-53 c), menunggak (TA-55 d), titik impas (TA-56 c), perpanjangan (TA-57 e), penanda butir periksa (TA-58 f), dan pembeli berjalan (TA-64) (K98) | Tech Lead mengoreksi sambil jalan. Desain dikunci 15 Januari 2027 |
| 10 | Akun usulan dipakai: 2121, 2122, 2124, 4140, 4190, dan 5130 (K98). Kodenya masih dapat diganti sebelum 1 April 2027 | Ambil akun dari peran `UNIT_DEPOSIT`, `UNIT_ADVANCE`, dan `UNIT_CANCELLATION_INCOME`, jangan menulis kode akun di program |
| 11 | HPP anggaran berisi tanah, bangunan, izin, dan sarana (TA-34, K98). Harga di bawahnya ditolak (K82), dan unit yang HPP-nya kosong belum dapat dijual (K83) | – |
| 12 | Batas tunggakan 30, 60, dan 90 hari (TA-55 c), titik impas dan tipe tersendiri untuk unit sudut (TA-56), serta satu kali perpanjangan (TA-57 b) dipakai (K98). Tarif PPh penjual di hitungan titik impas 2,5% sampai dipastikan | Batas 90 hari (P-19), tenggat peringatan 14 hari (P-20), dan jumlah perpanjangan (P-21) adalah pengaturan, jangan ditulis di program |
| 13 | Uang tunai di lokasi diterima admin yang ditunjuk, diberi kuitansi, dan disetor paling lama 1 hari kerja (TA-32, K80, K98) | Lihat nomor 28 |

## 2. Ketergantungan antar-milestone

**14. Bukti bayar tidak bisa diterima tanpa Payment Entry (FD-33).** M18 bergantung pada PE, tetapi FD-33 tidak punya milestone sendiri dan M15 kini menyusul setelah go-live (DOC-25 K35). DOC-12 §9 menulis bahwa SI dan PE tetap dibangun untuk go-live lewat FD-33. Yang dibutuhkan M18: `PAYMENT_ENTRY`, `PAYMENT_ENTRY_REFERENCE` dengan rujukan `PROPERTY_SALE`, `PAYMENT_SCHEDULE` dengan induk `PROPERTY_SALE`, dan `DOCUMENT_TAX_LINE` dengan induk `PAYMENT_ENTRY`. **Saran:** kerjakan bagian itu lebih dulu di [faktur-pembayaran](../faktur-pembayaran/spec.md). **Default sementara:** SCR-68 sampai SCR-70 dibangun lebih dulu, dan tombol **Terima** di SCR-71 menyusul PE.

**15. Data awal dimuat lewat layar milik modul lain, dan urutannya mengikat.** Tipe dan unit lewat SCR-57 ([master-data](../master-data/spec.md)), sedangkan pembeli dan jadwal bayar lewat SCR-14 ([tutup-buku](../tutup-buku/spec.md)).

| Urutan | Isian | Layar | Disetujui |
|---|---|---|---|
| 1 | Pelanggan | SCR-42 | – |
| 2 | Tipe unit dan cara bayar, lalu unit (DOC-10 §3.20, §3.21) | SCR-57 | DBO, lewat SCR-69 |
| 3 | Saldo awal 2121 dan 2122 (tahap 1) | SCR-14 | Finance Controller |
| 4 | Pembeli dan jadwal bayar (DOC-10 §3.22, §3.23) | SCR-14 | Finance Controller |

**Default sementara:** ikuti urutan di atas. Unit yang sudah terjual tetap HOLD sampai langkah 4 selesai (R-45.19).

**16. Semua persetujuan memakai modul workflow dan role DBO.** WFT-09 sampai WFT-14 dijalankan modul workflow ([voucher](../voucher/spec.md)), dan DBO memakai role `BU_APPROVER` dengan cakupan project (DOC-25 K77). Mutasi bank di SCR-71 baru tampil setelah impor rekening koran (M11, [bank](../bank/spec.md)) siap. **Default sementara:** tanpa mutasi, bukti tetap dapat diterima dengan tanda "belum cocok bank" (R-46.6).

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 17 | Kapan penerimaan uang pembeli diposting | DOC-09 FD-46 dan AC-PROP-08c, 08h: saat bukti diterima, PE dan jurnalnya langsung terbentuk, dan tagihan berkurang | DOC-10 CFG-G03: Payment Entry tidak diposting otomatis, tetapi diposting Accounting setelah disetujui. Kartu Alur C menandainya perlu konfirmasi Accounting | Ikuti FD-46: diposting saat **Terima**, karena Finance proyek sudah memeriksanya. Jadikan pengaturan, supaya mudah diubah bila Accounting memilih menunggu |
| 18 | Pemberitahuan dan pengingat | FD-45, FD-46, R-47.3, dan P-03: sistem memberi tahu Sales, Admin, dan Finance proyek | DOC-25 K84 dan R-47.10: tabel notifikasi belum ada dan menyusul | Tampilkan sebagai tanda di daftar dan sebagai tugas di Approval Inbox. Finance proyek membuka RPT-OPS-23 tiap minggu |
| 19 | Pengajuan yang dibatalkan pengaju | DOC-24 §10.11: Draft atau Rejected dapat menjadi Cancelled | DOC-20 §4.9: status `UNIT_CHANGE_REQUEST`, `SALE_ADDENDUM`, `SALE_CANCELLATION`, dan `PROJECT_SALES_APPROVAL` tidak punya `CANCELLED` | State Cancelled hanya di `workflow_state`, dan status dokumennya tetap `DRAFT` atau `REJECTED`. Tanyakan ke Tech Lead sebelum desain dikunci |
| 20 | Akun potongan pembatalan | DOC-09 FD-47 dan DOC-11 SOP-35: menunggu workshop COA | DOC-10 §2.D.1: 4190 dengan peran `UNIT_CANCELLATION_INCOME` (**Usulan**, DOC-25 K98) | Pakai peran akunnya. Kodenya mengikuti workshop COA |
| 21 | Cakupan Finance proyek dan Admin | DOC-25 K37 dan K53: hanya untuk proyek yang dipegang | DOC-10 CFG-P08: bawaannya Tidak, untuk Isykariman diusulkan Ya. Perubahannya disetujui Finance Controller (K93) | Isi CFG-P08 = Ya sebelum modul ini dibuka |
| 22 | Jumlah laporan di SCR-73 | DOC-22 §B: tiga laporan | DOC-09 FD-47 dan DOC-18: empat, ditambah PPN uang pembeli (RPT-OPS-25) | Empat laporan |
| 23 | Tanda "perlu konfirmasi" | DOC-09 R-45.11 (TA-34) dan R-46.20 (TA-32) masih memakainya | DOC-25 K98 sudah memutuskannya | Bangun seperti tertulis. Tandanya sudah tidak berlaku |
| 24 | Siapa yang tidak boleh menyetujui proyek | SOD-11: pengisi harga terendah, HPP anggaran, **atau titik impas** | DR-OPS-044: hanya pengisi harga terendah atau HPP anggaran | Ikuti SOD-11 |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 25 | **Teks lengkap FR-PROP.** DOC-18, DOC-04, dan DOC-12 hanya menyebut kodenya. Prioritas FR-PROP-44 juga tidak tertulis di DOC-03 | Tabel Kebutuhan di `spec.md` meringkas cerita US-PROP. Yang mengikat adalah FD-45 sampai FD-47 dan kriteria ujinya |
| 26 | **Format cetak kuitansi** (DOC-22 F-08), padahal FD-46 langkah 3 menulis kuitansi bernomor dapat dicetak | Nomor kuitansi tersimpan sejak bukti diterima. Tampilan cetaknya menunggu F-08 |
| 27 | **Uang dari keep atau booking yang habis masanya.** R-45.6 menyebut daftar pengembalian Finance proyek, tetapi tidak ada layar atau dokumennya. `SALE_CANCELLATION` memerlukan alasan dan surat batal, sedangkan unit yang lepas otomatis tidak punya surat | Saring penjualan `EXPIRED` yang masih punya saldo di SCR-70. Keep dikembalikan penuh, dan potongan booking ditetapkan Finance (P-04, UJ-02, **Usulan**) |
| 28 | **Tanggal uang tunai diterima.** P-17 membatasi setor 1 hari kerja, tetapi `PAYMENT_PROOF` hanya punya tanggal bayar | Dijalankan sebagai aturan kerja di SOP-35, tanpa pemeriksaan sistem |
| 29 | **Membatalkan penerimaan yang mutasinya sudah ditandatangani** di rekonsiliasi (R-46.19, **Usulan**). Bentuk jurnal dan layarnya belum ditulis | Accounting membuat voucher jurnal D dan K di akun yang sama dengan pelanggan berbeda, tanpa akun bank |
| 30 | **Kolom `workflow_state` dan `workflow_instance_id`** diwajibkan DR-OPS-055, tetapi tidak digambar di diagram SA-20 | Tambahkan ke setiap dokumen yang punya WFT |
| 31 | **Nomor resmi pengaturan** P-01 sampai P-24 di DOC-10, dan pola nomor penjualan unit | Pakai kode P di `SETTING_VALUE`. Minta pola nomornya ke System Analyst; tabelnya memakai `NUMBERING_SERIES` yang sudah ada |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
