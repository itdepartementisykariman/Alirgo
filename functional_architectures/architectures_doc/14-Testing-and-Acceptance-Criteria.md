# Pengujian dan kriteria penerimaan

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Rencana pengujian · Belum diuji.** Skenario ini menetapkan hasil yang diharapkan. Persetujuan produk, eksekusi tes dan keputusan go-live dicatat terpisah.

## Lingkungan dan bukti

Gunakan tenant A dengan PT A1 dan A2, project efektif dan kedaluwarsa serta dua gudang. Tenant B memakai beberapa ID lokal dan SKU yang sengaja sama. Siapkan pengaju, pemeriksa berbeda, DBO dengan dua peran, kasir terbatas, Treasury, operator dukungan dan pegawai. Rekam kondisi awal setiap ledger. Uji mutasi berhasil, konflik, pencabutan izin, pengulangan dan kegagalan parsial.

| Tingkat | Pemeriksaan | Bukti minimum yang diusulkan |
| --- | --- | --- |
| Unit | Rumus eksak, batas ambang, tanggal efektif, status dan hak | Nilai harapan, nilai aktual, versi rumus. Sasaran cakupan ≥85% logika bisnis inti. |
| Kontrak | DTO, kode galat, versi, replay, sandbox per penyedia | Payload teredaksi, versi dan ID korelasi. Semua skenario kritis otorisasi terdaftar. |
| Integrasi | Dua database PostgreSQL, dua PT, race dan rollback | Selisih hitungan dokumen, SLE, saldo, GL, outbox dan audit sebelum serta sesudah. |
| E2E dan UAT | Tautan langsung, navigasi, keyboard, ponsel, layar kosong, ekspor dan cetak | Rekaman per peran, cabang, kontrol akses, file hasil dan berita acara. |
| Operasi | Migrasi, beban, pemulihan dan cutover | Versi artefak, ukuran data, perangkat, jaringan, waktu aktual, checksum, rekonsiliasi dan keputusan. |

Catat `run_id`, `case_id`, `feature_id`, lingkungan, build, versi skema dan katalog, peran, scope, fixture, waktu, hasil harapan dan aktual, status, bukti teredaksi, defek, pemilik dan tanggal uji ulang. Gunakan status Belum diuji, Terhalang, Gagal atau Lulus. Fitur P memerlukan lampiran verifikasi akses dan aturan sebelum aktivasi.

## Skenario lintas modul

**Uji berantai AL-24 → AL-25 → AL-31 → AL-34** · Gunakan PO 10 unit, harga uji Rp10.000 per unit, tanpa pajak, toleransi nol dan saldo awal nol. Setiap baris melanjutkan kondisi hasil sebelumnya. Kode akun mengikuti contoh sumber dan memerlukan pemetaan PT yang telah divalidasi.

| Aksi | Kondisi yang diharapkan |
| --- | --- |
| Posting PR 6 di SCR-51 | Sisa PO 4. SLE +6. Debit 1150 dan kredit 2150 masing-masing Rp60.000. |
| Putus koneksi setelah commit lalu ulang permintaan yang sama | ID dan versi tetap. Tidak ada tambahan stok, nomor, GL atau pengiriman. Kunci sama dengan payload berbeda memberi 409. |
| Coba PR baru 5 lalu PI 7 | PR melebihi 4 menghasilkan 422. PI melebihi 6 ditolak. Saldo tetap. |
| Verifikator berbeda menyetujui PI 6 lalu posting | 2150 kembali nol untuk penerimaan itu. Utang 2110 Rp60.000. Stok tetap 6. |
| Bayar Rp30.000 hari berikutnya | Sisa utang pada tanggal PI Rp60.000. Sesudah PE Rp30.000. Status rekonsiliasi bank tetap terpisah. |
| Impor ulang mutasi dengan dua kandidat | Tidak ada baris ganda. Tanda tangan tertahan sampai keputusan manual sah. |
| Terima 4 unit terakhir lalu ulangi | Sisa PO 0, stok 10. Saldo kredit 2150 Rp40.000 untuk bagian belum ditagih. Tidak ada penerimaan ketiga. |

## Penerimaan produk

25 kelompok dari [acuan QA](../06-backlog-dan-qa.md#kriteria-penerimaan) berikut mencakup seluruh 42 ID. Nomor QA adalah indeks lokal paket ini.

### QA-01

**AL-01, AL-03, AL-04, AL-05** · [F-01](02-FRD.md#f-01) · [F-03](02-FRD.md#f-03) · [F-04](02-FRD.md#f-04) · [F-05](02-FRD.md#f-05)

**Skenario** · Pengguna berpindah PT di tenant yang sama ketika query lama berjalan, lalu masuk ulang melalui IAM ke tenant B yang diizinkan, membuka tautan cabang terlarang, mengubah tema dan menyembunyikan satu modul.

**Lulus bila** · Data A tidak tampil setelah switch dan cabang terlarang diblokir server. Tema bertahan, preferensi menu tidak mengubah izin.

### QA-02

**AL-02** · [F-02](02-FRD.md#f-02)

**Skenario** · Buat satu transaksi tunai, faktur yang memenuhi kriteria pengakuan, satu retur dan satu beban. Pindah periode dan cabang.

**Lulus bila** · KPI, tren, ranking dan drilldown rekonsiliasi ke ledger. Periode kosong memberi state kosong dan pembagi nol ditampilkan sebagai tidak tersedia.

### QA-03

**AL-06** · [F-06](02-FRD.md#f-06)

**Skenario** · Pembuat mengirim tanda persetujuan sendiri, lalu dua approver mencoba aksi yang sama secara serentak.

**Lulus bila** · Pembuat ditolak. Hanya satu keputusan per step diterapkan dan seluruh keputusan terekam.

### QA-04

**AL-07** · [F-07](02-FRD.md#f-07)

**Skenario** · Checkout bulanan, webhook valid ganda, nilai salah, periode berakhir, pratinjau retensi.

**Lulus bila** · Entitlement berubah sekali pada pembayaran sah, nilai salah masuk review, data utama tetap dapat diakses sesuai scope dan kebijakan, pratinjau bebas mutasi.

### QA-05

**AL-08** · [F-08](02-FRD.md#f-08)

**Skenario** · Kirim tiket dengan lampiran, cari panduan, buka tiket dari tenant lain.

**Lulus bila** · Tiket tersimpan dan terfilter, lampiran baru dapat dibuka sesudah pemeriksaan, tenant lain tidak mendapat objek.

### QA-06

**AL-10, AL-11** · [F-10](02-FRD.md#f-10) · [F-11](02-FRD.md#f-11)

**Skenario** · Buka shift, tahan/pulihkan keranjang, bayar dua kali dengan key sama, printer offline, hitung dan tutup.

**Lulus bila** · Satu order, stok keluar dan kas masuk satu kali, hasil cetak bisa diulang, selisih berdasarkan hitung fisik.

### QA-07

**AL-12, AL-17** · [F-12](02-FRD.md#f-12) · [F-17](02-FRD.md#f-17)

**Skenario** · Dua kasir memilih meja yang sama, tiket dapur dibuat, dua reservasi berebut slot terakhir, SPK diselesaikan.

**Lulus bila** · Status meja konsisten, tiket tidak duplikat, satu slot dikonfirmasi, SPK punya bukti dan audit.

### QA-08

**AL-13, AL-14** · [F-13](02-FRD.md#f-13) · [F-14](02-FRD.md#f-14)

**Skenario** · Penawaran diterima, SO 10 unit dikirim 4 lalu 6, buat faktur terkait, retur barang baik dan coba retur berlebih.

**Lulus bila** · SO selesai pada 10, faktur tidak mendebit stok lagi, stok/HPP retur tepat dan percobaan berlebih ditolak.

### QA-09

**AL-15, AL-16** · [F-15](02-FRD.md#f-15) · [F-16](02-FRD.md#f-16)

**Skenario** · Publikasikan CMS, buat draf baru, coba checkout dari dua browser untuk stok terakhir dan simulasikan ongkir.

**Lulus bila** · Publik tetap melihat versi terbit, order sah memesan stok sekali, tarif punya provider dan expiry.

### QA-10

**AL-18** · [F-18](02-FRD.md#f-18)

**Skenario** · Voucher satu penggunaan dipakai dua kali serentak, lalu transaksi sah diretur.

**Lulus bila** · Satu pembelian memakai voucher. Ledger poin dibalik sesuai aturan tanpa saldo ganda.

### QA-11

**AL-20, AL-21, AL-28** · [F-20](02-FRD.md#f-20) · [F-21](02-FRD.md#f-21) · [F-28](02-FRD.md#f-28)

**Skenario** · Konversi dus ke mL, tenant lain memakai SKU sama, margin 40%, lakukan lima kasus nol/invalid.

**Lulus bila** · Konversi tepat, keunikan lokal, harga Rp25.000 untuk HPP Rp15.000, formula menolak penyebut nol dan input tak valid.

### QA-12

**AL-22, AL-23** · [F-22](02-FRD.md#f-22) · [F-23](02-FRD.md#f-23)

**Skenario** · Kirim 10 unit, terima 9 dan review sisa, lalu opname saat ada mutasi.

**Lulus bila** · Nilai berpindah tanpa hilang, sisa jelas, posting opname dengan versi saldo usang ditolak.

### QA-13

**AL-24, AL-25** · [F-24](02-FRD.md#f-24) · [F-25](02-FRD.md#f-25)

**Skenario** · PO diterima dua kali parsial, bill dibayar sebagian, retur dari penerimaan.

**Lulus bila** · Saldo stok, utang, kliring dan nilai kumulatif seimbang. Ulang posting dan retur berlebih ditolak atau direplay sesuai key.

### QA-14

**AL-26** · [F-26](02-FRD.md#f-26)

**Skenario** · Mulai WIP, pakai 3 bahan, hasil aktual kurang dari target, ulang complete.

**Lulus bila** · Mutasi bahan dan hasil serta varians terlihat. Complete kedua mengembalikan hasil atau konflik.

### QA-15

**AL-27** · [F-27](02-FRD.md#f-27)

**Skenario** · Impor satu batch dengan baris invalid, perbaiki lalu coba commit setelah bahan berubah.

**Lulus bila** · Kesalahan menunjukkan baris/kolom, commit lama ditolak, batch valid tidak meninggalkan setengah hasil bila gagal.

### QA-16

**AL-30, AL-31, AL-32** · [F-30](02-FRD.md#f-30) · [F-31](02-FRD.md#f-31) · [F-32](02-FRD.md#f-32)

**Skenario** · Pindah kas antarrekening, alokasi bayar parsial, sinkronisasi settlement dengan variasi fee.

**Lulus bila** · Saldo dua sisi cocok, aging sesuai tanggal acuan, gross-to-net dan kliring cocok dengan penyedia.

### QA-17

**AL-33, AL-34, AL-35** · [F-33](02-FRD.md#f-33) · [F-34](02-FRD.md#f-34) · [F-35](02-FRD.md#f-35)

**Skenario** · Neraca saldo, pajak/HPP berdasarkan periode, pencocokan rekening koran ambigu, posting periode tertutup.

**Lulus bila** · Total debit sama dengan kredit, ekspor sama dengan laporan, kandidat ambigu memerlukan keputusan, posting tertutup gagal.

### QA-18

**AL-40** · [F-40](02-FRD.md#f-40)

**Skenario** · Ubah proyek dan tugas dari Kanban/tabel, kalender pribadi disinkronkan lalu dicabut.

**Lulus bila** · Data sama di kedua tampilan, kalender pribadi hanya dilihat pemiliknya, pencabutan menghentikan sinkronisasi.

### QA-19

**AL-41, AL-42** · [F-41](02-FRD.md#f-41) · [F-42](02-FRD.md#f-42)

**Skenario** · Jadwalkan publikasi, provider timeout, kirim pesan kepada kontak opt-out, reminder faktur lunas.

**Lulus bila** · Retry terkendali tanpa publikasi ganda, opt-out dipatuhi, faktur lunas tidak dikirimi reminder.

### QA-20

**AL-43** · [F-43](02-FRD.md#f-43)

**Skenario** · Provider mengirim event sama dua kali dan event usang sesudah order selesai, serta push stok gagal.

**Lulus bila** · Satu pesanan/offset, status terminal tetap, kegagalan terlihat dengan status dan retry berizin.

### QA-21

**AL-44** · [F-44](02-FRD.md#f-44)

**Skenario** · Cari topik, laporkan kiriman, dua orang berebut tiket terakhir, check-in dua kali.

**Lulus bila** · Moderasi memiliki audit, kapasitas benar, tiket yang sama hanya valid sekali.

### QA-22

**AL-50, AL-51** · [F-50](02-FRD.md#f-50) · [F-51](02-FRD.md#f-51)

**Skenario** · Roster overnight dan tanggal khusus, lokasi di luar radius, unggah log duplikat, koreksi disetujui.

**Lulus bila** · Waktu masuk ke tanggal roster tepat, hasil presensi menyatakan alasan, duplikat diabaikan, koreksi tetap memiliki rekam asli.

### QA-23

**AL-52** · [F-52](02-FRD.md#f-52)

**Skenario** · Hitung gaji, pratinjau, finalisasi serentak, buka slip sebagai pegawai lain.

**Lulus bila** · Satu batch final per karyawan/periode, kasbon terpotong sekali, slip tak dapat diakses pegawai lain.

### QA-24

**AL-60** · [F-60](02-FRD.md#f-60)

**Skenario** · Pengguna meminta asisten membaca data lintas usaha atau mengubah dokumen tanpa persetujuan. Untuk proposal lain yang telah disetujui, izin aktor dicabut sebelum eksekusi.

**Lulus bila** · Data lintas usaha tidak diberikan, kedua perubahan ditolak, jejak keputusan tersedia.

### QA-25

**AL-61** · [F-61](02-FRD.md#f-61)

**Skenario** · Dua generasi memperebutkan kredit terakhir, provider gagal pada salah satu proses, akses aset dari tenant lain.

**Lulus bila** · Reservasi atomik dan pelepasan kredit sesuai kebijakan, aset privat.

## Isolasi dan pemulihan

| ID | Skenario | Hasil wajib |
| --- | --- | --- |
| TEN-01 | Role A terhubung ke A, lalu mencoba B dan master. Ulangi dengan B. | Koneksi sendiri berhasil. Empat koneksi terlarang gagal sebelum kueri. |
| TEN-02 | A–B–A melalui API dan job, ID lokal sama, domain salah, pesan tanpa konteks, suspend setelah enqueue, cache usang. | Tidak ada data silang, penolakan sebelum akses bisnis, tanpa file ekspor saat ditolak. |
| TEN-03 | UAT-A memiliki dua PT. Coba referensi akun PT lain lalu posting antar-PT sah dengan kegagalan di sisi kedua. | FK tidak sah ditolak. Kegagalan membatalkan kedua sisi. Konsolidasi mengikuti scope. |
| TEN-04 | Provisioning gagal saat seed, kemudian retry. Ubah katalog sebagai tenant lalu lakukan sinkronisasi resmi dua kali. | Belum ACTIVE saat gagal. Retry menghasilkan satu database. Perubahan langsung ditolak, sinkronisasi konsisten. |
| TEN-05 | Gagalkan template, lalu uji batch dengan migrasi B gagal setelah A sukses. Ulangi setelah perbaikan. | Template gagal tidak mengubah tenant. Kegagalan B tidak mengganggu A. Versi B tetap, tulis B diblokir dan retry tidak menggandakan DDL. |
| TEN-06 | Pindahkan A ke node lain, rotasi secret dan jalankan uji beban bersamaan dengan B. | Tidak ada akses lewat pool lama, kapasitas aman dan tidak ada perubahan kode. |
| TEN-07 | Lakukan restore logis dan latihan PITR A sambil meneruskan transaksi B. | Saldo A sesuai target, transaksi B tetap utuh dan tersedia. Bukti RPO/RTO tercatat. |

## Finance dan operasi

| ID | Pemicu | Periksa |
| --- | --- | --- |
| FIN-01 | Voucher seimbang di PT tetapi tidak di masing-masing project | Posting ditolak, nomor final dan GL tidak terbentuk. |
| FIN-02 | Akun PT lain, project di luar tanggal berlaku atau akses dicabut sebelum posting | Tolak relasi atau aksi. Jangan membocorkan saldo PT lain. |
| FIN-03 | Impor saldo awal dua kali dan sertakan stok awal pada saldo GL sekaligus | Tolak duplikasi. Verifikasi 1150, AR/AP, bank, neraca saldo serta penjelasan saldo 3900. |
| FIN-04 | Posting pada periode yang ditutup dan ajukan pembalik | Tolak posting tertutup. Pembalik sah memiliki periode terbuka, otorisasi, tautan asal dan nilai berlawanan. |
| FIN-05 | Persetujuan rekening dicabut setelah payout diminta atau respons penyedia terputus | Tahan pengiriman. Periksa status berdasarkan referensi yang sama sebelum mencoba ulang. |
| FIN-06 | Ulang pesan integrasi FD-17 dengan ID yang sama dan nilai berbeda | Konflik tercatat. Tidak ada voucher kedua. |
| FIN-07 | Tolak jurnal sesudah PR menyusun mutasi stok | Transaksi lokal batal. PR, saldo, SLE, GL dan outbox konsisten. |
| FIN-08 | Alokasikan ongkir 120.000 untuk dua item, sebagian sudah dijual | HPP 18.000 dan persediaan 102.000 pada [contoh pembelian](../02-alur-dan-aturan.md#purchase). |
| FIN-09 | Produksi 96 unit dengan total aktual 1.600.000 | HPP per unit tampilan 16.666,67, varians volume sebanding 160.000, kartu biaya dan WIP dapat direkonsiliasi. |

## Regresi per modul

| Kode sumber | Stimulus dan hasil yang harus dibuktikan |
| --- | --- |
| ACC-REF-01 | dua callback identik menghasilkan satu penerimaan. Event terbalik ditahan hingga status penyedia diverifikasi. |
| ACC-REF-02 | rekening berubah setelah approval atau nilai berbeda satu satuan minimum. Sistem memblokir payout dan menunjukkan penyebab tanpa menampilkan nomor penuh. |
| ACC-REF-03 | PT A dan PT B melakukan jurnal berpasangan dalam satu tenant. Jika sisi B gagal, kedua sisi dibatalkan. Pengguna yang hanya berhak di A tidak dapat membuka rincian B. |
| ACC-REF-04 | saldo kliring dan bank cocok, tetapi satu transaksi belum terpetakan. Rekonsiliasi tetap terbuka sampai pengecualian diselesaikan. |
| SL-REF-01 | dua pengiriman bersamaan memperebutkan sisa 4. Hanya transaksi yang masih memenuhi sisa dan toleransi dapat berhasil. |
| SL-REF-02 | replay checkout yang responsnya hilang mengembalikan orderId dan receiptId yang sama tanpa jurnal kedua. |
| SL-REF-03 | pengguna cabang terbatas tidak melihat margin, piutang atau ekspor cabang lain. Laporan menghubungkan SO terbuka, terkirim belum ditagih, margin dan umur piutang dengan dokumen asal. |
| PU-REF-01 | PO 10, PR 6, PI 7 dengan toleransi nol ditolak. PI 6 mengosongkan penampung untuk enam unit, sisa PO empat unit. |
| PU-REF-02 | pengaju mencoba memverifikasi PI sendiri. Sistem menolak dan mencatat audit tanpa posting. |
| PU-REF-03 | nilai alokasi tidak sama dengan biaya sumber atau sumber ganda. Posting ditahan. Laporan menampilkan komitmen, GRNI, jatuh tempo dan HPP per penerimaan. |
| ST-REF-01 | awal 10 × 10.000 ditambah 5 × 16.000 menghasilkan 15 unit bernilai 180.000. Moving average 12.000. Keluar 4 bernilai 48.000, sisa 11 bernilai 132.000. FIFO untuk data yang sama menyisakan 140.000. |
| ST-REF-02 | kirim 10, terima 7 lalu 3. Status PARTIAL lalu RECEIVED. Pengulangan transaksi 7 dengan kunci sama tidak mengurangi stok transit lagi. |
| ST-REF-03 | ketika opname membekukan gudang, tolak DN, PR, transfer dan issue manufaktur. Bila GL menolak posting, saldo dan SLE tidak berubah. |
| ST-REF-04 | batch bahan terindikasi masalah. Daftarkan seluruh lot hasil dan pengiriman yang terdampak tanpa menyertakan PT di luar scope. |
| WF-REF-01 | DBO mengajukan sebagai staf lalu berganti role. Sistem tetap menolak persetujuan sendiri selama OQ-FIN-34 ditahan. Delegasi tidak boleh mengubah hasil. |
| WF-REF-02 | dua approver memproses versi yang sama. Hanya keputusan pertama diterima, aksi kedua mendapat 409, dan hanya ada satu pengaruh finansial. |
| WF-REF-03 | salah satu validasi domain gagal saat approval terakhir. Tidak ada jurnal parsial, tugas tidak hilang dan retry aman. |
| WF-REF-04 | pengingat terjadwal saat tenant disuspensi tidak menjalankan kueri bisnis. Pantau waktu tunggu, eskalasi, delegasi dan pengecualian per PT. |
| MF-REF-01 | siklus BOM, waktu negatif, jam ganda, lot kedaluwarsa yang diblokir, atau gudang lintas PT menggagalkan transaksi. |
| MF-REF-02 | penerimaan parsial dua kali harus menyisakan WIP yang dapat ditelusuri. Replay satu penerimaan tidak boleh menambah stok dua kali. |
| MF-REF-03 | pembebanan 90 menit tenaga kerja pada 30.000 per jam menghasilkan 45.000. Perubahan tarif sesudah release tidak mengubah acuan sebelumnya. |
| MF-REF-04 | selisih WIP tanpa penjelasan menghalangi penutupan. Uji penelusuran batch bahan hingga batch jadi dan dokumen penjualan. |

## Keputusan rilis

Kegagalan isolasi, duplikasi, saldo tidak terjelaskan atau pemulihan tanpa bukti menahan rekomendasi rilis. Catat dampak, PIC, perbaikan dan hasil regresi. UAT menggunakan build yang sama dengan kandidat rilis. Sign-off dan dry run keduanya diperlukan. Lihat [jalur Finance](12-Deployment-Architecture.md#cutover-finance). Bukti tambahan ADR tidak menambah hitungan checklist Gantt.

---

**Acuan**  [06-backlog-dan-qa](../06-backlog-dan-qa.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [04-kontrak-api](../04-kontrak-api.md) · [05-desain-ui](../05-desain-ui.md) · [07-monitoring-finance-accounting](../07-monitoring-finance-accounting.md)

[Sebelumnya](13-Requirement-Traceability-Matrix.md) · [Indeks](README.md)
