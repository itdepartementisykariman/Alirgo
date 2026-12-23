# 06 · Backlog, QA, dan rilis

[Indeks](README.md) · [ADR-001](../DOC/ADR-001_Database-per-Tenant.md) · [06-backlog-dan-qa](../Reference%20PM/06-backlog-dan-qa) · [DOC-03](../DOC/DOC-03_US_User-Stories-Acceptance-Criteria.md) · [DOC-04](../DOC/DOC-04_RTM_Requirement-Traceability-Matrix.md) · [DOC-10](../DOC/DOC-10_CFG_Configuration-Workbook.md) · [DOC-11](../DOC/DOC-11_SOP_User-Manual.md) · [DOC-12](../DOC/DOC-12_EHG_Engineering-Handover-Guide.md) · [DOC-22](../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md) · [DOC-23](../DOC/DOC-23_FBR_Finance-Business-Process-Review.md)

Tiap baris adalah paket kerja. Pecah menjadi tiket per ID di [katalog](01-katalog-fitur.md). W berarti urutan integrasi. Pekerjaan antarmuka, service dan QA dapat diparalelkan setelah kontrak tiket disepakati. Cakupan implementasi mencakup semua tahap.

**Status dokumen.** Seluruh skenario merupakan syarat uji yang harus dibuktikan. Belum ada hasil eksekusi atau persetujuan rilis dalam berkas ini. Kode W0–W5 adalah urutan integrasi produk. Nomor pekan bulanan pada [monitoring Finance](07-monitoring-finance-accounting.md) mempunyai arti berbeda. Tanggal rilis Finance tidak menetapkan tenggat seluruh fitur W3–W5.

## Urutan implementasi

| Paket | Cakupan | Dependensi | Hasil yang diserahkan |
| --- | --- | --- | --- |
| W0 · Fondasi | AL-01, AL-03, AL-04, AL-05, AL-06, AL-08 | Awal | SPA dan API hidup, seed dua tenant terpisah (tenant pertama dengan dua PT), sesi/RBAC, resolusi tenant, pemilih PT dan lokasi berizin, preferensi modul, dasar audit/persetujuan, profil dan bantuan. Pin runtime/dependensi serta tetapkan kontrak ops dan pipeline. |
| W1 · Master dan beli | AL-20, AL-21, AL-22, AL-24, AL-25, AL-27, AL-28, dasar AL-30 dan AL-33 | W0, D-01 untuk posting | Master barang/bahan dan mitra, satuan/BOM, PO → terima parsial → bill → bayar, pembelian cepat, kartu stok, COA dan jurnal sumber, kalkulator, preview impor. |
| W2 · Jual dan stok | AL-02, AL-10, AL-11, AL-13, AL-14, AL-18, AL-23, AL-26, AL-31, AL-34, AL-35 | W1, D-01, D-02, D-05 | Shift dan POS tunai, penawaran → SO → pengiriman → faktur → pelunasan, retur, transfer, opname, produksi, semua laporan inti, dashboard dan rekonsiliasi. Metode eksternal bergantung D-04. |
| W3 · Etalase dan kanal | AL-12, AL-15, AL-16, AL-17, AL-32, AL-40, AL-41, AL-42, AL-43 | W2, D-04, D-05 | Meja/KDS, SPK/reservasi, CMS dan checkout, pengiriman, payout, integrasi marketplace, kampanye, komunikasi dan operasi proyek. Lepas konektor satu per satu setelah sandbox lolos. |
| W4 · SDM dan perluasan | AL-07, AL-44, AL-50, AL-51, AL-52, AL-60, AL-61 | W0 untuk HR dasar, W2 untuk transaksi, D-02/D-03/D-06/D-07 | Payroll, portal, presensi, langganan/kuota, komunitas dan tiket, asisten, approval AI dan studio. |
| W5 · Rilis penuh | Semua ID aktif | Tahapan di atas | UAT per peran dan cabang, migrasi dan verifikasi data, restore drill, aksesibilitas, observabilitas dan operasi konektor. |

W0 dimulai dari rute masuk, lalu validasi tenant dan pilih PT, muat shell, dan tampilkan resource berizin dari satu tenant. Tulis tes lintas tenant sebelum menambah sumber daya kedua. W1 mulai dengan satu transaksi penerimaan barang yang menulis kartu stok dan jurnal dalam transaksi. Pekerjaan yang dapat dimulai sebelum keputusan domain termasuk shell, role resolver, schema request, seed referensi dan platform job.

## Cara memecah tiket

Buat satu tiket per ID dan alur. Kaitkan dengan pemilik proses, penugasan PT, project, izin, rute UI, metode API, tabel, versi aturan, data awal, hasil yang diharapkan dan tautan bukti. Untuk label P, simpan hasil verifikasi akses dan keputusan sebelum aktivasi. Penanda T atau U tidak menggantikan pengujian.

| Contoh tiket | Prasyarat dan aksi | Bukti yang diminta |
|---|---|---|
| AL-24 · Terima parsial | W1, PO 10 unit disetujui, gudang dan periode terbuka. Petugas memasukkan 6 unit dan bukti di SCR-51. Posting melalui /goods-receipts/{id}/actions/post. | ID PR, PO tersisa 4, kartu stok +6, voucher D 1150 / K 2150, audit. Replay tidak menambah efek. |
| AL-25 · Tagih dan bayar | Verifikator terpisah mencocokkan PI 6 dengan PR. Bayar separuh lalu periksa aging pada dua tanggal. | Sisa tepat, 2150 bersih untuk PR tersebut, utang dan mutasi cocok. PI 7 ditolak bila toleransi nol. |
| AL-34 · Rekonsiliasi | GROUP_TREASURY mengimpor mutasi duplikat dan dua kandidat bernilai sama. | Satu impor efektif, keputusan manual dapat dilacak, tanda tangan tertahan jika belum cocok. |

## Kriteria penerimaan

| ID | Skenario minimum | Lulus jika |
| --- | --- | --- |
| AL-01/03/04/05 | Pengguna berpindah PT di tenant yang sama ketika query lama berjalan, lalu masuk ulang melalui IAM ke tenant B yang diizinkan, membuka tautan cabang terlarang, mengubah tema dan menyembunyikan satu modul. | Data A tidak tampil setelah switch dan cabang terlarang diblokir server. Tema bertahan, preferensi menu tidak mengubah izin. |
| AL-02 | Buat satu transaksi tunai, faktur yang memenuhi kriteria pengakuan, satu retur dan satu beban. Pindah periode dan cabang. | KPI, tren, ranking dan drilldown rekonsiliasi ke ledger. Periode kosong memberi state kosong dan pembagi nol ditampilkan sebagai tidak tersedia. |
| AL-06 | Pembuat mengirim tanda persetujuan sendiri, lalu dua approver mencoba aksi yang sama secara serentak. | Pembuat ditolak. Hanya satu keputusan per step diterapkan dan seluruh keputusan terekam. |
| AL-07 | Checkout bulanan, webhook valid ganda, nilai salah, periode berakhir, pratinjau retensi. | Entitlement berubah sekali pada pembayaran sah, nilai salah masuk review, data utama tetap dapat diakses sesuai scope dan kebijakan, pratinjau bebas mutasi. |
| AL-08 | Kirim tiket dengan lampiran, cari panduan, buka tiket dari tenant lain. | Tiket tersimpan dan terfilter, lampiran baru dapat dibuka sesudah pemeriksaan, tenant lain tidak mendapat objek. |
| AL-10/11 | Buka shift, tahan/pulihkan keranjang, bayar dua kali dengan key sama, printer offline, hitung dan tutup. | Satu order, stok keluar dan kas masuk satu kali, hasil cetak bisa diulang, selisih berdasarkan hitung fisik. |
| AL-12/17 | Dua kasir memilih meja yang sama, tiket dapur dibuat, dua reservasi berebut slot terakhir, SPK diselesaikan. | Status meja konsisten, tiket tidak duplikat, satu slot dikonfirmasi, SPK punya bukti dan audit. |
| AL-13/14 | Penawaran diterima, SO 10 unit dikirim 4 lalu 6, buat faktur terkait, retur barang baik dan coba retur berlebih. | SO selesai pada 10, faktur tidak mendebit stok lagi, stok/HPP retur tepat dan percobaan berlebih ditolak. |
| AL-15/16 | Publikasikan CMS, buat draf baru, coba checkout dari dua browser untuk stok terakhir dan simulasikan ongkir. | Publik tetap melihat versi terbit, order sah memesan stok sekali, tarif punya provider dan expiry. |
| AL-18 | Voucher satu penggunaan dipakai dua kali serentak, lalu transaksi sah diretur. | Satu pembelian memakai voucher. Ledger poin dibalik sesuai aturan tanpa saldo ganda. |
| AL-20/21/28 | Konversi dus ke mL, tenant lain memakai SKU sama, margin 40%, lakukan lima kasus nol/invalid. | Konversi tepat, keunikan lokal, harga Rp25.000 untuk HPP Rp15.000, formula menolak penyebut nol dan input tak valid. |
| AL-22/23 | Kirim 10 unit, terima 9 dan review sisa, lalu opname saat ada mutasi. | Nilai berpindah tanpa hilang, sisa jelas, posting opname dengan versi saldo usang ditolak. |
| AL-24/25 | PO diterima dua kali parsial, bill dibayar sebagian, retur dari penerimaan. | Saldo stok, utang, kliring dan nilai kumulatif seimbang. Ulang posting dan retur berlebih ditolak atau direplay sesuai key. |
| AL-26 | Mulai WIP, pakai 3 bahan, hasil aktual kurang dari target, ulang complete. | Mutasi bahan dan hasil serta varians terlihat. Complete kedua mengembalikan hasil atau konflik. |
| AL-27 | Impor satu batch dengan baris invalid, perbaiki lalu coba commit setelah bahan berubah. | Kesalahan menunjukkan baris/kolom, commit lama ditolak, batch valid tidak meninggalkan setengah hasil bila gagal. |
| AL-30/31/32 | Pindah kas antarrekening, alokasi bayar parsial, sinkronisasi settlement dengan variasi fee. | Saldo dua sisi cocok, aging sesuai tanggal acuan, gross-to-net dan kliring cocok dengan penyedia. |
| AL-33/34/35 | Neraca saldo, pajak/HPP berdasarkan periode, pencocokan rekening koran ambigu, posting periode tertutup. | Total debit sama dengan kredit, ekspor sama dengan laporan, kandidat ambigu memerlukan keputusan, posting tertutup gagal. |
| AL-40 | Ubah proyek dan tugas dari Kanban/tabel, kalender pribadi disinkronkan lalu dicabut. | Data sama di kedua tampilan, kalender pribadi hanya dilihat pemiliknya, pencabutan menghentikan sinkronisasi. |
| AL-41/42 | Jadwalkan publikasi, provider timeout, kirim pesan kepada kontak opt-out, reminder faktur lunas. | Retry terkendali tanpa publikasi ganda, opt-out dipatuhi, faktur lunas tidak dikirimi reminder. |
| AL-43 | Provider mengirim event sama dua kali dan event usang sesudah order selesai, serta push stok gagal. | Satu pesanan/offset, status terminal tetap, kegagalan terlihat dengan status dan retry berizin. |
| AL-44 | Cari topik, laporkan kiriman, dua orang berebut tiket terakhir, check-in dua kali. | Moderasi memiliki audit, kapasitas benar, tiket yang sama hanya valid sekali. |
| AL-50/51 | Roster overnight dan tanggal khusus, lokasi di luar radius, unggah log duplikat, koreksi disetujui. | Waktu masuk ke tanggal roster tepat, hasil presensi menyatakan alasan, duplikat diabaikan, koreksi tetap memiliki rekam asli. |
| AL-52 | Hitung gaji, pratinjau, finalisasi serentak, buka slip sebagai pegawai lain. | Satu batch final per karyawan/periode, kasbon terpotong sekali, slip tak dapat diakses pegawai lain. |
| AL-60 | Pengguna meminta asisten membaca data lintas usaha atau mengubah dokumen tanpa persetujuan. Untuk proposal lain yang telah disetujui, izin aktor dicabut sebelum eksekusi. | Data lintas usaha tidak diberikan, kedua perubahan ditolak, jejak keputusan tersedia. |
| AL-61 | Dua generasi memperebutkan kredit terakhir, provider gagal pada salah satu proses, akses aset dari tenant lain. | Reservasi atomik dan pelepasan kredit sesuai kebijakan, aset privat. |

## Isolasi dan pemulihan

Gunakan dua database uji dengan ID lokal yang sengaja sama dan dua PT dalam tenant A. Jalankan tes berikut dari DOC-12 dengan bukti positif dan negatif per rilis. Rekam versi build, skema, katalog, waktu, pelaku, korelasi dan hasil teredaksi.

| ID | Skenario | Lulus jika |
|---|---|---|
| TEN-01 | Role A terhubung ke A, lalu mencoba B dan master. Ulangi dengan B. | Koneksi sendiri berhasil. Empat koneksi terlarang gagal sebelum kueri. |
| TEN-02 | A–B–A melalui API dan job, ID lokal sama, domain salah, pesan tanpa konteks, suspend setelah enqueue, cache usang. | Tidak ada data silang, penolakan sebelum akses bisnis, tanpa file ekspor saat ditolak. |
| TEN-03 | UAT-A memiliki dua PT. Coba referensi akun PT lain lalu posting antar-PT sah dengan kegagalan di sisi kedua. | FK tidak sah ditolak. Kegagalan membatalkan kedua sisi. Konsolidasi mengikuti scope. |
| TEN-04 | Provisioning gagal saat seed, kemudian retry. Ubah katalog sebagai tenant lalu lakukan sinkronisasi resmi dua kali. | Belum ACTIVE saat gagal. Retry menghasilkan satu database. Perubahan langsung ditolak, sinkronisasi konsisten. |
| TEN-05 | Gagalkan template, lalu uji batch dengan migrasi B gagal setelah A sukses. Ulangi setelah perbaikan. | Template gagal tidak mengubah tenant. Kegagalan B tidak mengganggu A. Versi B tetap, tulis B diblokir dan retry tidak menggandakan DDL. |
| TEN-06 | Pindahkan A ke node lain, rotasi secret dan jalankan uji beban bersamaan dengan B. | Tidak ada akses lewat pool lama, kapasitas aman dan tidak ada perubahan kode. |
| TEN-07 | Lakukan restore logis dan latihan PITR A sambil meneruskan transaksi B. | Saldo A sesuai target, transaksi B tetap utuh dan tersedia. Bukti RPO/RTO tercatat. |

## Uji tambahan untuk Finance dan operasi

| ID | Pemicu | Hasil yang harus diperiksa |
|---|---|---|
| FIN-01 | Voucher seimbang di PT tetapi tidak di masing-masing project | Posting ditolak, nomor final dan GL tidak terbentuk. |
| FIN-02 | Akun PT lain, project di luar tanggal berlaku atau akses dicabut sebelum posting | Tolak relasi atau aksi. Jangan membocorkan saldo PT lain. |
| FIN-03 | Impor saldo awal dua kali dan sertakan stok awal pada saldo GL sekaligus | Tolak duplikasi. Verifikasi 1150, AR/AP, bank, neraca saldo serta penjelasan saldo 3900. |
| FIN-04 | Posting pada periode yang ditutup dan ajukan pembalik | Tolak posting tertutup. Pembalik sah memiliki periode terbuka, otorisasi, tautan asal dan nilai berlawanan. |
| FIN-05 | Persetujuan rekening dicabut setelah payout diminta atau respons penyedia terputus | Tahan pengiriman. Periksa status berdasarkan referensi yang sama sebelum mencoba ulang. |
| FIN-06 | Ulang pesan integrasi FD-17 dengan ID yang sama dan nilai berbeda | Konflik tercatat. Tidak ada voucher kedua. |
| FIN-07 | Tolak jurnal sesudah PR menyusun mutasi stok | Transaksi lokal batal. PR, saldo, SLE, GL dan outbox konsisten. |
| FIN-08 | Alokasikan ongkir 120.000 untuk dua item, sebagian sudah dijual | HPP 18.000 dan persediaan 102.000 pada [contoh pembelian](02-alur-dan-aturan.md#purchase). |
| FIN-09 | Produksi 96 unit dengan total aktual 1.600.000 | HPP per unit tampilan 16.666,67, varians volume sebanding 160.000, kartu biaya dan WIP dapat direkonsiliasi. |

## Keputusan produk

| Kode | Pemilik keputusan | Yang perlu dikunci | Blokir |
| --- | --- | --- | --- |
| D-01 | Keuangan dan operasi | COA dan jurnal per sumber, basis pengakuan pendapatan, pembulatan, valuasi, biaya retur, negatif stok, cutoff opname, penutupan periode. Ajukan aturan di dokumen 02 dan contoh jurnal berimbang. | Posting W1/W2 |
| D-02 | Keuangan dan HR | Versi tahun untuk pajak/penggajian, basis fiskal, BPJS/THR, pengakuan beban, approval payroll dan slip. Lengkapi contoh numerik dan sumber hukum saat implementasi. | Laporan pajak dan payroll |
| D-03 | HR dan pemilik data | Dasar pemrosesan, persetujuan bila diperlukan, retensi/akses biometrik, alternatif presensi, perangkat dan lokasi yang diizinkan. | Presensi biometrik |
| D-04 | Operasi kanal dan keuangan | Prioritas provider pembayaran, kurir, printer, kalender, pemasaran dan marketplace, scope sandbox, biaya, batas offline POS, format SLA, matriks metode/refund/payout, pemilik kredensial. | Konektor dan payout |
| D-05 | Produk dan operasi | Alur lengkap meja/KDS, jasa, booking, tahap SO, pemenuhan parsial, reservasi stok, program tier/poin/voucher, preset industri dan daftar tema awal. | Aktivasi fitur P terkait |
| D-06 | Produk dan AI | Lingkup tiap ruang AI, provider, model, biaya, privasi prompt/aset, referensi visual berlisensi dan daftar tindakan yang boleh diusulkan. | Asisten dan generasi |
| D-07 | Produk dan pemilik usaha | Harga dan entitlements, retensi, kuota, downgrade, kategori event/moderasi, pembatalan dan refund tiket. | Billing/komunitas |
| D-08 | Pemilik usaha dan engineering | Sumber serta volume migrasi, SLA, RPO/RTO, kapasitas dan hak operator. Gunakan CI/sandbox sejak W0. | Migrasi dan rilis produksi |

### Hubungan dengan keputusan internal

- D-01 memakai kode dan default DOC-10 sebagai titik awal. Keuangan memvalidasi peta akun, contoh jurnal berimbang, selisih dan cutoff per PT. Konfirmasi OQ-FIN-06/07 sebelum otomatisasi pendapatan yang dipengaruhi booking atau PPJB.
- OQ-FIN-08 menentukan pembuat PE dan cakupan verifikasi. Sampai disepakati, ikuti DOC-22 F-04, ACCOUNTANT membuat dan mengajukan PE. OQ-FIN-34 tetap ditahan. Uji penolakan persetujuan sendiri termasuk saat DBO berganti peran.
- D-02 dan D-03 memerlukan versi aturan serta keputusan HR dan Finance. D-04 dan D-05 memerlukan persetujuan provider, refund, operasi outlet dan akses sandbox. Jalur POS perlu keputusan OQ-OPS-20. Uji satu jalur posting untuk setiap struk.
- D-06 dan D-07 mengendalikan fungsi AI, biaya, penggunaan kredit dan komunitas. D-08 mencakup volume tiap database, anggaran koneksi, RPO/RTO, operasi terpisah serta bukti restore satu tenant. Nilai target menunggu keputusan pemilik.
- Penomoran D-01–08 di sini mengikuti PM. Gunakan awalan dokumen saat merujuk keputusan internal yang memakai kode serupa. Setiap keputusan mencatat pilihan, pemilik, tanggal, versi dokumen dan bukti persetujuan.

## Gerbang siap dan selesai

**Siap dikerjakan** bila tiket mempunyai ID, peran serta scope, kondisi awal, alur sukses dan gagal, kontrak UI/API, aturan posting, data uji, dependensi, dan keputusan domain yang relevan. Catat perubahan desain atau lingkup dalam spesifikasi yang dirujuk.

**Selesai** bila uji unit rumus/status dan uji integrasi PostgreSQL untuk transaksi, integritas tenant, idempotensi dan balapan lulus. Sasaran cakupan adalah ≥85% logika bisnis inti dan semua skenario kritis keamanan/otorisasi terdaftar. E2E browser merunut pengguna per peran, keyboard, mobile, kondisi data kosong/gagal/akses, logout dan deep link. Verifikasi file ekspor, output cetak, migrasi data lama, webhook sandbox, rollback, serta layar dari navigasi biasa. Sasaran performa awal untuk uji beban W0 ditetapkan dan direkam setelah baseline, bersama ukuran dataset, perangkat dan jaringan.

**Rilis** memakai artefak build yang telah diuji di staging. Ambil snapshot yang dapat dipulihkan. Migrasi secara aditif, uji restore di lingkungan aman, dan pantau cek kesehatan, transaksi sandbox, latensi dan antrian setelah deploy. Gate operasional mencakup pembatalan/rollback rilis, audit, eskalasi kegagalan pihak ketiga, recovery job serta koreksi data dengan otorisasi. Simpan hasil uji dan versi artefak di progress rilis.

## Rekaman uji dan keputusan rilis

Simpan satu rekaman per kasus dan lingkungan, dengan kolom `run_id, case_id, feature_id, build, schema_version, role, scope, fixture, expected, actual, result, evidence_url, defect_id, owner, retest_at`. Bedakan belum diuji, terhalang, gagal dan lulus. Kegagalan isolasi, transaksi ganda, saldo tak dapat dijelaskan atau pemulihan belum terbukti menahan rekomendasi rilis sampai ada penyelesaian dan bukti. Ikuti [jalur Finance](07-monitoring-finance-accounting.md#jalur-kritis-dan-bukti) untuk UAT, sign-off, dry run, go/no-go dan checkpoint.

---

[Sebelumnya](05-desain-ui.md) · [Indeks](README.md) · [Berikutnya](07-monitoring-finance-accounting.md)
