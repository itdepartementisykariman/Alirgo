# BRD · Kebutuhan bisnis

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Cakupan konsolidasi** · Keputusan yang disetujui ditandai secara eksplisit. Hasil bisnis lain adalah sasaran tinjauan dan penerimaan.

## Mandat dan batas bisnis

Grup memerlukan satu cara untuk menjelaskan sebuah angka di laporan hingga dokumen, petugas, unit bisnis dan perusahaan pemiliknya. Contohnya, enam barang diterima dari PO sepuluh unit. Gudang harus dapat menjelaskan tambahan enam unit, Purchasing melihat empat unit tersisa, dan Accounting melihat nilai yang masih menunggu tagihan. Mengulang permintaan yang terputus tidak boleh menambah nilai itu lagi.

Prioritas Finance mencakup pemilik master, saldo pembukaan, transaksi sampai jurnal, otorisasi, rekonsiliasi serta bukti pemulihan. [DOC-23](../../DOC/DOC-23_FBR_Finance-Business-Process-Review.md) masih dalam tahap penggalian kebutuhan. Kondisi proses berjalan dan manfaat kuantitatif perlu divalidasi. Sasaran di bawah adalah kondisi penerimaan yang bisa diamati.

| Batas | Keputusan dan dampak |
| --- | --- |
| Disetujui · [ADR-001](../../DOC/ADR-001_Database-per-Tenant.md) | Setiap tenant mempunyai satu database operasional sendiri. Tenant grup dapat menaungi banyak PT. Pemulihan satu tenant harus menjaga ketersediaan tenant lain. |
| Disetujui · [DOC-13](../../DOC/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) | ORG → BU → project → subproject. PT ditugaskan menurut tanggal. DBO merupakan peran. Laporan dan posting mengikuti akses dan penugasan efektif. |
| Disetujui · [DOC-15](../../DOC/DOC-15_DASH_Dashboard-Gap-Analysis.md) | Konsol grup dan penelusuran KPI mengikuti keputusan dashboard. Tambahan analitik PM dan simulasi tetap mengikuti validasi masing-masing. |
| Baseline | COA grup menyamakan arti kode antar-PT. Akun posting dan saldo tetap milik PT. Dua sisi transaksi antar-PT dalam satu grup harus berhasil bersama. |
| Usulan dan batas | Otomatisasi Finance DOC-23, mesin DOC-24, tambahan PM, layanan berbayar dan integrasi harus melewati keputusan terkait. Konsolidasi formal dengan eliminasi masih OQ-FIN-21. |

## Hasil per pemilik proses

Kode B mengelompokkan kebutuhan untuk paket ini. Seluruh ID AL masuk cakupan. Kategori 10 inti, 12 adaptasi dan 20 perluasan menunjukkan posisi desain. Status terlihat pada observasi PM tidak menyatakan fitur telah berjalan.

### B-01

**Konteks dan layanan pengguna** · Pemilik dan admin · [F-01](02-FRD.md#f-01), [F-03](02-FRD.md#f-03), [F-04](02-FRD.md#f-04), [F-05](02-FRD.md#f-05), [F-08](02-FRD.md#f-08)

Pengguna hanya melihat PT, project, lokasi dan data yang ditugaskan. Bantuan dapat diakses tanpa memberi operator hak bisnis. Ubah PT saat pencarian berlangsung. Tidak ada hasil lama. Permintaan lampiran lintas tenant gagal.

### B-02

**Keputusan independen** · Pengaju dan pemeriksa · [F-06](02-FRD.md#f-06)

Setiap keputusan dapat dibuktikan hingga aktor, peran dan versi dokumen. Pengajuan sendiri selalu ditolak. Dua persetujuan serentak hanya mengubah satu langkah.

### B-03

**Master dan kendali persediaan** · Data owner dan gudang · [F-20](02-FRD.md#f-20), [F-21](02-FRD.md#f-21), [F-22](02-FRD.md#f-22), [F-23](02-FRD.md#f-23), [F-27](02-FRD.md#f-27)

Satuan, sumber biaya dan pemilik barang konsisten dari pembukaan sampai opname. Jumlah dan nilai asal, transit, tujuan serta selisih sah dapat direkonsiliasi ke kartu dan GL.

### B-04

**Pengadaan sampai pelunasan** · Purchasing, gudang dan Accounting · [F-24](02-FRD.md#f-24), [F-25](02-FRD.md#f-25)

Komitmen, penerimaan, utang dan pembayaran dapat dicocokkan per baris. PR parsial mengurangi sisa PO sekali. PI membersihkan kliring hanya untuk bagian yang diverifikasi.

### B-05

**Penjualan sampai penerimaan** · Sales dan Accounting · [F-13](02-FRD.md#f-13), [F-14](02-FRD.md#f-14), [F-18](02-FRD.md#f-18)

Kuantitas diserahkan, ditagih, dikembalikan dan dibayar dapat ditelusuri tanpa duplikasi. DN dan SI tidak mengeluarkan unit sama dua kali. Retur kumulatif tidak melebihi sumber.

### B-06

**Operasi kasir** · Kasir dan supervisor · [F-10](02-FRD.md#f-10), [F-11](02-FRD.md#f-11), [F-12](02-FRD.md#f-12)

Tutup shift dapat menjelaskan uang fisik, struk, refund, tiket dan metode pembayaran. Satu register memiliki satu shift aktif. Cetak ulang tidak membentuk transaksi.

### B-07

**Etalase dan pemenuhan jasa** · Operator toko dan layanan · [F-15](02-FRD.md#f-15), [F-16](02-FRD.md#f-16), [F-17](02-FRD.md#f-17)

Pelanggan mendapat informasi terbit dan kepastian kapasitas sebelum pemenuhan. Perebutan stok atau slot terakhir menghasilkan satu reservasi. Versi draf tetap privat.

### B-08

**Biaya dan produksi** · Planner, produksi dan Controller · [F-26](02-FRD.md#f-26), [F-28](02-FRD.md#f-28)

Selisih biaya dan hasil dapat dijelaskan dari bahan, jam, tarif, WIP dan mutu. Simulasi bebas jurnal. Total hasil dan WIP cocok dengan biaya. Tahan close pada sisa tanpa alasan.

### B-09

**Keandalan pembukuan** · Accounting dan Treasury · [F-30](02-FRD.md#f-30), [F-31](02-FRD.md#f-31), [F-32](02-FRD.md#f-32), [F-33](02-FRD.md#f-33), [F-34](02-FRD.md#f-34)

Setiap PT memiliki buku seimbang dan saldo yang dapat dibuktikan per project, rekening, mitra dan tanggal. Buku pembantu cocok dengan GL. Selisih kliring, bank dan pasangan antar-PT ditelusuri sebelum tutup.

### B-10

**Informasi manajemen** · Manajemen dan Finance · [F-02](02-FRD.md#f-02), [F-35](02-FRD.md#f-35)

KPI, laporan dan ekspor mengukur periode dan cakupan identik. Telusuri angka sampai bukti. Periksa bahwa pembagi nol dan simulasi pajak berlabel jelas.

### B-11

**Koordinasi dan kanal** · Manajer project dan operator kanal · [F-40](02-FRD.md#f-40), [F-41](02-FRD.md#f-41), [F-42](02-FRD.md#f-42), [F-43](02-FRD.md#f-43)

Tugas, pesan dan transaksi eksternal memiliki pemilik, status dan riwayat pengiriman. Pencabutan akses menghentikan sinkronisasi. Event berulang tidak menggandakan pesanan.

### B-12

**Paket dan komunitas** · Pemilik dan pengelola acara · [F-07](02-FRD.md#f-07), [F-44](02-FRD.md#f-44)

Hak penggunaan dan tiket mengikuti pembayaran sah dan kapasitas. Webhook ganda mengaktifkan sekali. Tiket hanya dapat dipakai satu kali.

### B-13

**Administrasi pegawai** · HR, pegawai dan Finance · [F-50](02-FRD.md#f-50), [F-51](02-FRD.md#f-51), [F-52](02-FRD.md#f-52)

Roster, koreksi dan data penggajian hanya digunakan oleh pihak berhak. Final unik per PT, pegawai dan periode. Koreksi mempertahankan fakta awal dan slip tetap privat.

### B-14

**Asisten dan studio** · Pengguna dan penyetuju · [F-60](02-FRD.md#f-60), [F-61](02-FRD.md#f-61)

Aksi AI berdampak memerlukan keputusan manusia. Biaya dan akses aset dapat diaudit. Proposal usang ditolak. Reservasi kredit berakhir dengan debit atau pelepasan sesuai kebijakan.

## Kebutuhan pendukung

| Proses | Fitur terkait | Kontrol |
| --- | --- | --- |
| Provisioning, migrasi, pemulihan | AL-01, AL-05, AL-27 | Operator platform mengelola rute dan versi. Dukungan masuk secara terbatas dan diaudit. |
| Hierarki dan posting lintas PT | AL-04, AL-23, AL-33, AL-35 | Hubungan PT–project berlaku pada tanggal transaksi. Dua sisi antar-PT ada di database tenant yang sama. |
| Anggaran, permintaan dan persetujuan belanja | AL-06, AL-24, AL-25, AL-40 | Pisahkan permintaan, pemilihan pemasok, pemeriksaan, pembayaran dan pencatatan. Konfirmasi proses Finance sebelum menambah hak. |
| Saldo awal dan tutup buku | AL-27, AL-31, AL-33, AL-34 | Rekonsiliasi per PT dan project. Periode tertutup menolak transaksi mundur tanpa pembukaan yang diotorisasi. |
| Penelusuran integrasi dan koreksi | AL-06, AL-33, AL-43, AL-52 | Cocokkan pesan, dokumen, batch, jurnal dan pembalik. Tampilkan pengecualian yang masih terbuka. |

## Urutan penyerahan

| Tahap | Cakupan | Ketergantungan | Keluaran |
| --- | --- | --- | --- |
| W0 · Fondasi | AL-01, AL-03, AL-04, AL-05, AL-06, AL-08 | Awal | SPA dan API hidup, seed dua tenant terpisah (tenant pertama dengan dua PT), sesi/RBAC, resolusi tenant, pemilih PT dan lokasi berizin, preferensi modul, dasar audit/persetujuan, profil dan bantuan. Pin runtime/dependensi serta tetapkan kontrak ops dan pipeline. |
| W1 · Master dan beli | AL-20, AL-21, AL-22, AL-24, AL-25, AL-27, AL-28, dasar AL-30 dan AL-33 | W0, D-01 untuk posting | Master barang/bahan dan mitra, satuan/BOM, PO → terima parsial → bill → bayar, pembelian cepat, kartu stok, COA dan jurnal sumber, kalkulator, preview impor. |
| W2 · Jual dan stok | AL-02, AL-10, AL-11, AL-13, AL-14, AL-18, AL-23, AL-26, AL-31, AL-34, AL-35 | W1, D-01, D-02, D-05 | Shift dan POS tunai, penawaran → SO → pengiriman → faktur → pelunasan, retur, transfer, opname, produksi, semua laporan inti, dashboard dan rekonsiliasi. Metode eksternal bergantung D-04. |
| W3 · Etalase dan kanal | AL-12, AL-15, AL-16, AL-17, AL-32, AL-40, AL-41, AL-42, AL-43 | W2, D-04, D-05 | Meja/KDS, SPK/reservasi, CMS dan checkout, pengiriman, payout, integrasi marketplace, kampanye, komunikasi dan operasi proyek. Lepas konektor satu per satu setelah sandbox lolos. |
| W4 · SDM dan perluasan | AL-07, AL-44, AL-50, AL-51, AL-52, AL-60, AL-61 | W0 untuk HR dasar, W2 untuk transaksi, D-02/D-03/D-06/D-07 | Payroll, portal, presensi, langganan/kuota, komunitas dan tiket, asisten, approval AI dan studio. |
| W5 · Rilis penuh | Semua ID aktif | Tahapan di atas | UAT per peran dan cabang, migrasi dan verifikasi data, restore drill, aksesibilitas, observabilitas dan operasi konektor. |

## Keputusan produk

Kode D di bagian ini memakai penomoran PM. D-02 PM menyangkut pajak dan payroll. D-02 lama DOC-06 mengenai isolasi sudah digantikan ADR-001. Simpan pilihan, tanggal, pemilik, revisi dan bukti persetujuan per keputusan.

| Kode | Pemilik | Keputusan yang diperlukan | Yang tertahan |
| --- | --- | --- | --- |
| D-01 | Keuangan dan operasi | COA dan jurnal per sumber, basis pengakuan pendapatan, pembulatan, valuasi, biaya retur, negatif stok, cutoff opname, penutupan periode. Ajukan aturan di dokumen 02 dan contoh jurnal berimbang. | Posting W1/W2 |
| D-02 | Keuangan dan HR | Versi tahun untuk pajak/penggajian, basis fiskal, BPJS/THR, pengakuan beban, approval payroll dan slip. Lengkapi contoh numerik dan sumber hukum saat implementasi. | Laporan pajak dan payroll |
| D-03 | HR dan pemilik data | Dasar pemrosesan, persetujuan bila diperlukan, retensi/akses biometrik, alternatif presensi, perangkat dan lokasi yang diizinkan. | Presensi biometrik |
| D-04 | Operasi kanal dan keuangan | Prioritas provider pembayaran, kurir, printer, kalender, pemasaran dan marketplace, scope sandbox, biaya, batas offline POS, format SLA, matriks metode/refund/payout, pemilik kredensial. | Konektor dan payout |
| D-05 | Produk dan operasi | Alur lengkap meja/KDS, jasa, booking, tahap SO, pemenuhan parsial, reservasi stok, program tier/poin/voucher, preset industri dan daftar tema awal. | Aktivasi fitur P terkait |
| D-06 | Produk dan AI | Lingkup tiap ruang AI, provider, model, biaya, privasi prompt/aset, referensi visual berlisensi dan daftar tindakan yang boleh diusulkan. | Asisten dan generasi |
| D-07 | Produk dan pemilik usaha | Harga dan entitlements, retensi, kuota, downgrade, kategori event/moderasi, pembatalan dan refund tiket. | Billing/komunitas |
| D-08 | Pemilik usaha dan engineering | Sumber serta volume migrasi, SLA, RPO/RTO, kapasitas dan hak operator. Gunakan CI/sandbox sejak W0. | Migrasi dan rilis produksi |

| Pertanyaan internal | Perlakuan selama menunggu keputusan |
| --- | --- |
| OQ-FIN-06/07 | Jangan otomatis mengakui pendapatan dari booking atau PPJB. Pisahkan uang muka. |
| OQ-FIN-08 dan OQ-FIN-34 | ACCOUNTANT tetap membuat dan mengajukan PE. DBO dengan peran ganda tetap tidak boleh menyetujui sendiri. |
| OQ-OPS-20 | Pilih jalur POS lokal atau adapter per sumber. Satu struk hanya memakai satu jalur posting. |
| OQ-FIN-21 dan OQ-WF-01–08 | Pertahankan perbedaan agregasi manajemen dan eliminasi formal. Persetujuan umum tetap memakai baseline sampai mesin pengganti disetujui. |

## Kesiapan Finance

Laporan 11 Desember 2026 mencatat **34 tugas Finance, 0 dari 102 butir selesai**, termasuk enam gerbang kritis dengan 0 dari 29 butir. Jumlah rencana 1.027 jam, puncak 95 jam pada 22–28 Maret. Angka tersebut adalah snapshot, bukan perkiraan kemajuan terkini. Status sesudah 11 Desember belum dikonfirmasi dalam acuan.

Periksa bukti kick-off 1.1.1 dan penanggung jawab inventaris master 1.2.1. Risiko utama meliputi selisih saldo awal, kapasitas PIC, posting ganda, hak akses dan pemulihan. Lihat [alokasi per PIC](../07-monitoring-finance-accounting.md) dan [gerbang cutover](12-Deployment-Architecture.md#cutover-finance). Target 29 Maret dan checkpoint 31 Maret 2027 berlaku untuk Finance. Persetujuan jadwal seluruh perluasan berada di luar keputusan ini.

---

**Acuan**  [README](../README.md) · [01-katalog-fitur](../01-katalog-fitur.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md) · [07-monitoring-finance-accounting](../07-monitoring-finance-accounting.md)

[Sebelumnya](README.md) · [Berikutnya](02-FRD.md)
