# Business Requirements Document (BRD)

## Modul Accounting dan Modul Operasional (Sales, Purchase, Gudang/Stok, Inventory) untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk validasi stakeholder |
| Versi | 0.8.30 |
| Tanggal | 31 Desember 2026 |
| Pemilik bisnis | Belum ditetapkan |
| Sumber kebutuhan | `Kebutuhan-Sistem-Accounting_DOC-02.md`, `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), `Katalog-Master-Data_DOC-19.md` (DOC-19), `Model-Data-Operasional_DOC-20.md` (DOC-20), `Struktur-Organisasi_DOC-13.md`, `Penyelarasan-Mockup_DOC-16.md` |
| Referensi pola | Konsep umum ERPNext/Odoo; bukan spesifikasi kesetaraan produk |

## 1. Ringkasan eksekutif

Organisasi merancang modul Accounting sebagai bagian dari platform ERP yang lebih besar. Modul harus dapat melayani banyak tenant secara aman, dengan satu atau lebih Company dalam setiap tenant. Modul menjadi pencatat buku besar yang terkontrol untuk transaksi manual dan transaksi yang berasal dari modul operasional ERP.

Kemampuan bisnis inti meliputi konfigurasi Company dan periode, Chart of Accounts, Cost Center, Accounting Dimensions yang dapat dikonfigurasi, pencatatan dan persetujuan jurnal, posting ke General Ledger (GL), tutup buku, laporan keuangan, audit trail, dan integrasi sumber transaksi. Pemisahan Tenant–Company penting: Tenant adalah batas pelanggan/keamanan; Company adalah konteks entitas pembukuan.

**Perluasan v0.6 — modul operasional.** Sesuai D-ORG-10, modul inti ERP dibangun di core monolith yang sama. Versi ini menambahkan kebutuhan bisnis untuk **Sales, Purchase, Gudang/Stok, Inventory, dan master data terpadu grup** (BREQ-019–BREQ-024). Tujuannya satu alur penjualan, pembelian, dan persediaan yang langsung membentuk jurnal GL per PT dan per project, tanpa input ulang, dan menggantikan modul inventory terpisah di unit (contoh: sistem unit Granada Fitness Center/GFC). Kontrol pengadaan minimal setara praktik GFC: permintaan → persetujuan → PO → penerimaan bertahap dengan foto → faktur yang diverifikasi → pembayaran.

| Hal | Ringkasan |
|---|---|
| Go-live operasional (P0) | Penjualan unit properti; Sales Invoice dan penerimaan (Accounting); Material Request, Purchase Order, Purchase Receipt, Purchase Invoice dengan pencocokan tiga arah, belanja langsung, retur beli; gudang per PT, mutasi stok, opname dan saldo awal; valuasi rata-rata bergerak; jurnal persediaan otomatis (perpetual); master data grup dan impor |
| Segera setelah go-live (P1) | **Sales umum (toko/barang) seluruhnya sejak 26 Des 2026 (DOC-25 K35):** Sales Order, Delivery Note, retur jual, Quotation, batas kredit, uang muka barang. Juga Pricing Rule, Supplier Quotation, transfer antar-PT, batch/kedaluwarsa, pesan ulang otomatis, FIFO, laba kotor, umur stok |
| Pengembangan berikutnya (P2) | Product Bundle, komisi, landed cost, Supplier Scorecard, gudang transit, serial number, quality inspection, modul aset tetap penuh |
| Di luar lingkup | CRM, manufaktur/BoM, aplikasi kasir POS (hanya integrasi), e-Faktur/Coretax dan PPh (kecuali pencatatan potongan PPh kontraktor, DOC-25 K48), multi-currency, peminjaman barang ke member |

Proses AS-IS Accounting grup belum dijelaskan sehingga tidak dinyatakan sebagai fakta. Untuk modul operasional, AS-IS pengadaan, belanja langsung, dan pemakaian barang unit GFC sudah tersedia dari tim sistem GFC (DOC-18 §4) dan menjadi dasar TO-BE (§4A).

## 2. Latar belakang dan masalah bisnis

Platform ERP membutuhkan layanan Accounting bersama yang dapat menerima transaksi dari beberapa fungsi operasional tanpa mengorbankan integritas pembukuan, isolasi pelanggan, atau keterlacakan. Sistem perlu menyeimbangkan dua kebutuhan:

- **Standardisasi:** semua transaksi mengikuti kontrol yang konsisten, termasuk validasi akun, periode, keseimbangan debit/kredit, approval, dan audit.
- **Fleksibilitas:** setiap Company dapat menggunakan struktur COA, Cost Center, dan Accounting Dimensions sesuai kebutuhan analisisnya.

Kesenjangan utama yang harus diselesaikan adalah belum tersedianya spesifikasi yang disepakati untuk batas tenant dan Company, workflow, dimensi, periode, laporan, mata uang, yurisdiksi, integrasi, dan proses operasional As-Is.

Masalah bisnis tambahan dari sisi operasional:

- Unit usaha (mis. GFC) menjalankan modul inventory sendiri, sehingga jurnal persediaan, utang, dan beban harus dipindahkan atau diinput ulang ke pembukuan PT.
- Kode barang, pelanggan, dan pemasok berbeda antar-unit, sehingga laporan lintas PT dan project tidak sebanding.
- Laba kotor per barang, pelanggan, dan project belum dapat ditarik tanpa olahan spreadsheet.
- Kontrol pengadaan yang sudah baik di GFC (persetujuan, foto bukti, verifikasi faktur) perlu dipertahankan dan diperluas ke seluruh PT grup.

## 3. Tujuan dan hasil bisnis

| ID | Tujuan bisnis | Hasil yang diharapkan | Ukuran keberhasilan usulan |
|---|---|---|---|
| BIZ-001 | Menjamin isolasi dan kontrol akses lintas tenant/Company | Data keuangan hanya dapat diakses pihak yang berwenang | 0 kasus akses lintas tenant pada pengujian keamanan dan produksi |
| BIZ-002 | Menjaga integritas dan keterlacakan pembukuan | Saldo bersumber dari posting yang sah dan dapat ditelusuri | 100% GL entry tertaut ke voucher/baris sumber; 0 posting ganda pada skenario retry |
| BIZ-003 | Mendukung analisis keuangan dengan struktur yang dapat dikonfigurasi | Cost Center dan dimensi bisa dipakai sesuai aturan Company | Dimensi baru dapat dikonfigurasi tanpa perubahan kode yang spesifik pada nama dimensinya |
| BIZ-004 | Menyediakan laporan keuangan yang konsisten | Pengguna dapat memeriksa saldo, P&L, dan Balance Sheet hingga dokumen sumber | Trial Balance seimbang; laporan dapat direkonsiliasi ke GL untuk filter yang sama |
| BIZ-005 | Mengintegrasikan Accounting dengan ERP secara andal | Modul operasional ERP mengetahui status transaksi dan dapat melakukan retry secara aman | 100% item integrasi dapat direkonsiliasi sebagai posted atau memiliki status/error yang dapat ditindaklanjuti |
| BIZ-006 | Mengendalikan proses tutup buku dan perubahan historis | Posting, koreksi, dan reopen periode memiliki otorisasi dan jejak audit | 100% aksi close/reopen dan koreksi tercatat dengan pelaku, waktu, dan alasan |

> Target angka adalah target awal untuk diskusi dan tidak menjadi SLA/komitmen bisnis sampai disetujui pemilik layanan.

### 3.1 Tujuan bisnis modul operasional (selaras DOC-18 §2.1)

| ID | Tujuan bisnis | Hasil yang diharapkan | Ukuran keberhasilan usulan |
|---|---|---|---|
| TB-OPS-01 | Transaksi operasional langsung tercatat di GL PT dan project tanpa input ulang | Finance tidak lagi menyalin jurnal dari sistem unit | 100% dokumen operasional Submitted punya voucher POSTED tertaut; 0 jurnal manual untuk transaksi yang sudah ada dokumennya |
| TB-OPS-02 | Saldo persediaan di GL sama dengan buku stok | Rekonsiliasi persediaan bukan lagi pekerjaan manual akhir bulan | Selisih laporan Nilai Persediaan vs GL = **Rp 0** per PT, akun, dan project pada setiap tutup bulan; tutup bulan PT selesai paling lambat **H+5 hari kerja** setelah akhir bulan (**Usulan**; baseline waktu tutup bulan saat ini belum diukur, perlu konfirmasi Finance) |
| TB-OPS-03 | Kontrol pengadaan: tidak ada pembelian di atas ambang tanpa permintaan dan persetujuan; tidak ada utang tanpa pencocokan PO–penerimaan–faktur | Kontrol GFC berlaku di seluruh PT dan dapat diaudit | **100%** pembelian di atas ambang CFG-PU02 (default Rp 500.000) lewat PO, atau tercatat sebagai Belanja Langsung dengan alasan dan disetujui Kepala Procurement (DOC-25 K85); 0 tagihan vendor di atas ambang tanpa PO; 100% faktur diverifikasi oleh pemeriksa ≠ penginput |
| TB-OPS-04 | Laba kotor per barang, pelanggan, dan project tersedia | Manajemen menilai profitabilitas project dari sistem | Laporan laba kotor dapat ditarik per project, barang, dan pelanggan langsung dari sistem, tanpa olahan spreadsheet |
| TB-OPS-05 | Satu katalog barang, pelanggan, dan pemasok untuk grup (D-OPS-01) | Kode yang sama dipakai semua PT | 0 kode ganda untuk barang/pihak yang sama lintas PT (diukur dari laporan duplikasi saat migrasi dan audit triwulanan) |

## 4. Pemangku kepentingan dan kebutuhan bisnis

| Pemangku kepentingan | Kebutuhan |
|---|---|
| Sponsor bisnis / Product Owner | Ruang lingkup rilis, manfaat, prioritas, dan keputusan lintas modul yang jelas |
| Finance Controller | Kontrol periode, approval, rekonsiliasi, laporan keuangan, dan audit yang dapat dipercaya |
| Accountant | Pencatatan jurnal yang terarah, validasi yang dapat ditindaklanjuti, dan koreksi yang aman; pemilik Sales Invoice dan Purchase Invoice (D-OPS-07); memverifikasi pengeluaran dan mencatat Payment Entry yang dibuat Finance |
| Tenant Administrator | Pengelolaan pengguna dan pengaturan organisasi dalam tenant sendiri |
| Pemilik modul operasional ERP | Kontrak transaksi dan status posting yang stabil untuk modul operasional ERP |
| Auditor | Akses baca terbatas, bukti audit, dan drill-down transaksi |
| Platform/Security/Operations | Isolasi tenant, keandalan, monitoring, pemulihan, dan dukungan operasional |
| **Tim Penjualan** (Staf dan Supervisor Lokasi (Sales Manager)) | Pesanan, pengiriman, dan retur yang cepat; harga dari daftar harga; persetujuan harga di bawah daftar oleh Supervisor Lokasi, lalu DBO bila di atas batas (DOC-25 K32) |
| **Tim Purchasing** (Staf dan Manajer/penyetuju pengadaan) | Permintaan dan PO dengan persetujuan berjenjang; pembanding penawaran; status penerimaan dan tagihan per PO |
| **Tim Gudang** (Staf dan Kepala Gudang) | Penerimaan bertahap dengan foto, mutasi dan transfer stok, opname yang terkendali, kartu stok yang akurat |
| **Pengelola master data** (Item Manager, pengelola master penjualan dan pembelian) | Satu katalog grup, aturan pembatasan per PT, impor massal dengan validasi, audit perubahan |
| **Pemohon di unit** (Admin Ops, Manager, Supervisor) | Mengajukan kebutuhan barang dan belanja langsung dengan bukti, serta melihat status persetujuannya |
| **Tim pajak** | Tarif PPN sebagai parameter (CFG-P07); format identitas pajak pihak mengikuti standar DJP (OQ-OPS-11 ditutup 16 Des 2026) |
| **Finance HO** (pengendali: Bu Meta) | Kendali terpusat atas penerimaan, pengajuan dan pembayaran lintas PT dan cabang; siklus bayar harian; buku piutang; cash flow forecast (discovery 8 Des 2026, [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md)) |
| **Finance cabang** (±40 personel, ±100 cabang, **Perlu konfirmasi**) | Mengajukan dan mengelola transaksi cabang yang dipegangnya (1–4 cabang per orang) |
| **Sales / Admin Sales / Legal** | PPJB, status booking, identifikasi penerimaan pelanggan, informasi perubahan site plan |
| **Operational / Surveyor** | RAB, laporan progres mingguan, perubahan site plan dan lahan |
| **DBO** (role, bukan tingkat struktur, D-ORG-19) | Mengajukan dan menyetujui untuk BU/project yang dipegang, serta membaca laporannya. Tidak mengotorisasi pembayaran (OQ-FIN-04 terjawab 9 Des 2026; role sendiri, DOC-25 K77) |

### 4A. Dampak organisasi: proses unit GFC AS-IS → TO-BE (ringkas)

Rincian ada di DOC-18 §4.

| Area | AS-IS (GFC) | TO-BE (grup) | Dampak bagi pengguna |
|---|---|---|---|
| Sistem | Modul inventory sendiri per unit, jurnal dibuat sistem unit | Modul Sales/Purchase/Stok/Inventory di core yang sama dengan Accounting; jurnal otomatis ke buku PT | Tidak ada lagi pemindahan/input ulang jurnal ke pembukuan PT |
| Struktur | Cabang (`clubs`) dan penyetuju DBO | PT (Company) + project; tingkat DBO/Sub BU tidak ada lagi (D-ORG-16) | Penyetuju pengadaan berpindah ke Kepala BU atau pemegang hak persetujuan PO per PT (OQ-OPS-10) |
| Permintaan dan persetujuan | Request Order/PR, disetujui DBO (penyetuju ≠ pengaju) | Material Request dengan PT, project, gudang; penyetuju ≠ pengaju | Aturan sama, kini tercatat dan dapat diaudit lintas PT |
| Batas wajib PO | Rp 500.000 | Parameter CFG-PU02 untuk barang/material (acuan Rp 500.000); pengeluaran non-PO tanpa batas pengunci (CFG-PU13 estimasi, 16 Des 2026) | Nilai dapat diubah tanpa perubahan sistem |
| Penerimaan barang | LPB bertahap + foto, jurnal ke GR/IR | Purchase Receipt bertahap, foto wajib, akun 2150 Barang diterima belum ditagih (aset: 2155) | Disiplin foto tetap; arah akun ditentukan jenis barang |
| Faktur dan pembayaran | Voucher tagihan diverifikasi Accounting; Finance membayar bertahap | Purchase Invoice dengan pencocokan tiga arah otomatis; Payment Entry bertahap lalu dicocokkan ke rekening koran oleh Treasury Grup | Verifikasi manual berkurang; rekonsiliasi bank terpusat |
| Belanja langsung | Kas kecil/uang pribadi, disetujui Finance | Kategori non-PO (barang kecil; di atas CFG-PU02 dengan alasan wajib, reimburse, petty cash, recurring/kontrak) dengan foto nota; barang diketahui Kepala Procurement, jenis biaya disetujui SPV lalu DBO; penggantian lewat Voucher Pengeluaran yang diotorisasi Finance; uang pribadi menjadi utang penggantian karyawan (2160) | Penggantian uang pribadi terlacak per karyawan |
| Pemakaian barang | Stok keluar rata-rata bergerak | Stock Entry Pemakaian dengan project dan akun beban otomatis | Beban per project langsung tersedia |
| Penjualan | Tidak dijelaskan | SO → DN → SI → Payment Entry, HPP saat pengiriman | Laba kotor per project/barang tersedia |
| Master barang | Satu tabel per unit | Satu katalog grup (Item) dengan pengaturan akun per PT | Kode sama di seluruh grup; migrasi perlu pembersihan duplikasi |

Perubahan peran: Purchasing dan Gudang menjadi pengguna langsung ERP grup; Accounting fokus pada verifikasi faktur, pembayaran, dan rekonsiliasi; pengelola master data menjadi fungsi grup baru yang perlu ditunjuk.

## 5. Ruang lingkup bisnis

### 5.1 Termasuk dalam baseline

- Konteks Tenant dan Company serta akses berbasis role dan scope.
- Company accounting setup: fiscal year, accounting period, mata uang pembukuan, dan konfigurasi akuntansi.
- COA bertingkat dengan pembedaan akun grup dan akun posting.
- Hierarki Cost Center dan Accounting Dimensions yang dapat dikonfigurasi.
- Jurnal manual dan jurnal yang dihasilkan modul operasional ERP.
- Validasi, workflow status, approval dasar, posting atomik, GL, reversal/koreksi, dan audit trail.
- Tutup/reopen periode dengan izin khusus dan alasan.
- General Ledger, Trial Balance, Profit and Loss, Balance Sheet, drill-down, dan ekspor terkontrol.
- API/event dan rekonsiliasi transaksi sumber.
- **Modul operasional** Sales, Purchase, Gudang/Stok, Inventory, dan master data terpadu grup sesuai §5.4 (BREQ-019–BREQ-024).

### 5.2 Batas tanggung jawab

Modul Accounting memiliki pencatatan GL dan kontrol posting. Modul operasional tetap menjadi pemilik dokumen prosesnya (misalnya sales order, goods receipt, atau payroll run), lalu mengirim instruksi akuntansi sesuai kontrak integrasi.

Batas kepemilikan yang **sudah ditetapkan** (D-OPS-07, 7 Desember 2026): Quotation, Sales Order, Delivery Note milik Sales/Stok; Material Request, Purchase Order, Purchase Receipt milik Purchase/Stok; **Sales Invoice, Purchase Invoice, dan Payment Entry milik Accounting**. Pajak dibatasi pada PPN dengan tarif parameter (CFG-P07, default 11%). Aset tetap dibatasi pada pengakuan awal saat penerimaan barang (1210); register dan penyusutan adalah modul P2.

Batas kepemilikan yang **belum diputuskan**: budgeting, konsolidasi statutory, PPh, dan pelaporan statutory.

### 5.3 Di luar baseline sampai disetujui

- Kepatuhan negara/standar akuntansi tertentu, tax advice, dan laporan regulator.
- Konsolidasi statutory multi-Company, eliminasi intercompany, dan currency translation. Laporan manajemen lintas PT tanpa eliminasi sudah masuk cakupan (BREQ-013).
- Multi-currency lanjutan, termasuk revaluation dan realized/unrealized FX.
- Implementasi proses operasional di luar Sales, Purchase, Gudang/Stok, dan Inventory (mis. payroll, manufaktur) selain kebutuhan integrasi.
- Migrasi historis menyeluruh tanpa mapping, rekonsiliasi, cutover, dan sign-off.
- Fitur produk Alirgo untuk lini bisnis lain (katalog Reference PM di luar Accounting, Sales, Purchase, Gudang/Stok, dan Inventory) beserta core khususnya: dikembangkan setelah go-live 29 Maret 2027 (DOC-25 K29, 19 Des 2026). Core platform dan core bisnis yang dipakai modul baseline tetap dibangun dari awal; integrasi di §10 tidak berubah.
- **Dikecualikan dari daftar ini (25 Des 2026, DOC-25 K30):** penjualan unit properti masuk go-live, yaitu persetujuan proyek, unit, keep dan booking, PPJB, jadwal bayar, penerimaan, dan pembatalan. Rinciannya di [Property Modul 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md). Skema Produk, site plan, RAB rinci, SPK, HPP per unit, dan serah terima tetap setelah go-live.
- **Sales umum (toko/barang) ditunda sampai setelah go-live (26 Des 2026, DOC-25 K35):** pesanan, surat jalan, retur jual, batas kredit, penjualan kounter. Sales saat go-live hanya penjualan unit properti; faktur dan penerimaan oleh Accounting dan Finance tetap ada. Isinya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md). **Perlu konfirmasi** manajemen.

### 5.4 Ruang lingkup modul operasional (DOC-18 §2)

| Modul | P0 (go-live operasional) | P1 (segera setelah go-live) | P2 (berikutnya) |
|---|---|---|---|
| **Master data grup** | Item, Item Group, UOM, Customer, Supplier, Price List, Payment Terms, Warehouse, pengaturan akun per PT, impor CSV dengan mode uji, migrasi data GFC | Pembuatan pihak baru sebagai draft yang disetujui pengelola master, Pricing Rule | Varian barang |
| **Sales** | Penjualan unit properti (DOC-25 K30), Sales Invoice*, Payment Entry penerimaan* | **Sales umum (toko/barang), DOC-25 K35:** Sales Order, Delivery Note, retur penjualan, persetujuan harga di bawah daftar, penjualan jasa, Quotation, cek batas kredit, uang muka pelanggan, penjualan kounter, pemilihan batch | Product Bundle, komisi, target Territory, penjualan antar-PT dengan margin |
| **Purchase** | Material Request dan persetujuan, Purchase Order dan persetujuan, Purchase Receipt bertahap dengan foto, Purchase Invoice* dengan pencocokan tiga arah, belanja langsung, Payment Entry pembayaran*, retur pembelian, Supplier Quotation (P0 sejak 15 Des 2026) | Uang muka kontraktor (SPK), MR otomatis dari pesan ulang, penutupan PO | Landed cost, Supplier Scorecard, blanket order |
| **Gudang/Stok** | Gudang per PT, kartu stok, penerimaan lain, pemakaian, transfer dalam PT (sama/beda project), opname dan saldo awal, pencegahan stok negatif | Transfer antar-PT berpasangan, pembekuan dan hitung buta, batch dan kedaluwarsa, pesan ulang otomatis, gudang barang pinjaman | Gudang transit, serial number, putaway, quality inspection |
| **Inventory** | Valuasi rata-rata bergerak, HPP saat pengiriman, jurnal persediaan otomatis (perpetual), repost transaksi mundur tanggal, saldo dan nilai persediaan, rekonsiliasi persediaan vs GL | FIFO per barang, penyesuaian selisih harga faktur, umur stok, laba kotor | Landed cost dalam valuasi |

\* Dokumen milik modul Accounting (D-OPS-07).

**Di luar lingkup modul operasional:** CRM (lead, opportunity, kampanye); manufaktur, BoM, work order; aplikasi kasir POS (hanya integrasi ringkasan penjualan harian, OQ-OPS-20); e-Faktur/Coretax DJP dan PPh (kecuali pencatatan potongan PPh kontraktor, DOC-25 K48); multi-currency (baseline IDR); aset tetap penuh (P2); peminjaman barang ke member (barang pinjaman hanya stok di gudang khusus).

## 6. Kebutuhan bisnis

| ID | Prioritas | Pernyataan kebutuhan bisnis | Kriteria hasil |
|---|---|---|---|
| BREQ-001 | Must | Platform harus memisahkan data dan akses pada batas Tenant dan Company yang benar. | Pengguna/service tidak dapat membaca atau mengubah data di luar tenant dan Company yang diotorisasi. |
| BREQ-002 | Must | Setiap Company harus mempunyai konteks pembukuan yang dapat dikendalikan, termasuk COA, mata uang dasar, fiscal year, dan periode. | Voucher hanya dapat diposting jika Company dan periode valid serta terbuka. |
| BREQ-003 | Must | Sistem harus mendukung klasifikasi transaksi menggunakan Cost Center dan Accounting Dimensions yang terkontrol. | Nilai wajib/opsional dan kombinasi validasi dapat diterapkan sebelum posting. |
| BREQ-004 | Must | Pencatatan akuntansi harus menjaga keseimbangan, integritas, dan jejak transaksi. | Posting tidak parsial/ganda; GL immutable; koreksi terhubung dengan sumbernya. |
| BREQ-005 | Must | Siklus jurnal harus mendukung draft, validasi, approval, posting, penolakan, pembatalan draft, dan koreksi/reversal. | Status, hak akses, pelaku, waktu, dan alasan dapat ditelusuri. |
| BREQ-006 | Must | Sistem harus mengendalikan posting berdasarkan periode dan menyediakan proses tutup/reopen yang diaudit. | Periode tertutup memblokir posting; reopen mensyaratkan role dan alasan yang sesuai. |
| BREQ-007 | Must | Pengguna berwenang harus dapat melihat laporan dasar yang konsisten dengan GL dan melakukan drill-down. | Trial Balance dapat direkonsiliasi; agregat laporan dapat ditelusuri ke GL/voucher. |
| BREQ-008 | Must | Modul operasional ERP harus dapat mengirim transaksi dan memeriksa hasil pemrosesan secara aman. | Source reference/idempotency mencegah duplikasi; setiap pesan dapat direkonsiliasi. |
| BREQ-009 | Should | Finance harus dapat mengimpor saldo awal dengan preview, validasi, persetujuan, dan audit. | Data invalid tidak diposting; hasil impor dapat direkonsiliasi dan disetujui. |
| BREQ-010 | Should | Workflow approval dapat dikonfigurasi berdasarkan konteks transaksi sesuai kebijakan organisasi. | Aturan approval diterapkan konsisten di UI/API dan tidak dapat dilewati oleh pengguna tanpa izin. |
| BREQ-011 | Should | Laporan manajemen dapat dianalisis per Cost Center dan Accounting Dimension. | Filter/grouping mempertahankan scope dan hasil dapat direkonsiliasi ke laporan tanpa filter. |
| BREQ-012 | Should | Operasi platform dan akses dukungan harus terkendali serta dapat diaudit. | Akses administratif terbatas, memiliki alasan, dan meninggalkan audit trail. |
| BREQ-013 | Must | Laporan keuangan standar harus tersedia per tingkat struktur organisasi (Organisasi, Bisnis Unit, Project, sub-project) dan per PT. Tingkat atas melihat tingkat bawah, tidak sebaliknya. (Tingkat Sub BU dihapus oleh D-ORG-16.) | Laporan setiap tingkat sama dengan jumlah tingkat di bawahnya, Neraca seimbang di setiap tingkat, dan akses ke tingkat atas ditolak. |
| BREQ-014 | Must | Setiap transaksi PT harus dapat ditelusuri sampai rekening bank dan rekening koran, termasuk rekening yang dipakai beberapa project. | Saldo setiap rekening dapat dipecah per project, dan setiap mutasi rekening koran tertaut ke jurnal bertanda project atau tercatat sebagai item rekonsiliasi. |
| BREQ-015 | Must | Rekonsiliasi bank seluruh PT dikendalikan di tingkat Organisasi, dengan pemisahan tugas yang dapat diatur. | Rekonsiliasi ditandatangani di tingkat Organisasi, dan aturan pemisahan tugas mengikuti parameter grup. |
| BREQ-016 | Should | PT baru dapat disiapkan cepat saat project baru dimulai, dan organisasi bebas memilih PT yang terlibat. | PT baru siap bertransaksi dari template grup tanpa mengulang setup awal. |
| BREQ-017 | Must | Pemangku kebijakan membutuhkan dashboard konsol grup untuk organisasi multi-hierarki: pohon Organisasi › BU › Project (› sub-project) › PT, KPI, laporan keuangan per tingkat, rekonsiliasi bank, dan Buku Besar dalam satu layar sesuai hak akses. | Setiap tingkat hanya melihat dirinya dan turunannya; angka dashboard sama dengan laporan standar untuk filter yang sama; aksi rekonsiliasi hanya di tingkat Organisasi. |
| BREQ-018 | Must | Jurnal manual, template jurnal, dan transaksi yang melibatkan beberapa PT (transfer kas, alokasi biaya bersama) harus terkendali: satu voucher satu PT, dan sisi PT lawan tercatat otomatis sebagai pasangan antar-PT. | Buku setiap PT tetap seimbang; setiap transaksi antar-PT punya pasangan bertaut di PT lawan; voucher yang memuat akun PT lain ditolak. |

### 6.1 Kebutuhan bisnis modul operasional (v0.6)

Pemilik bisnis per kebutuhan ditulis sebagai peran; nama orang belum ditetapkan. Rujukan FR mengacu ke DOC-18 §6.

| ID | Prioritas | Pernyataan kebutuhan bisnis | Kriteria hasil | Pemilik bisnis | Rujukan DOC-18 |
|---|---|---|---|---|---|
| BREQ-019 | Must | **Master data terpadu grup.** Barang, pelanggan, pemasok, daftar harga, syarat bayar, dan gudang dikelola sekali untuk seluruh grup, dengan pengaturan akun per PT dan pembatasan per PT bila perlu. Master yang sudah dipakai hanya dinonaktifkan. | Tidak ada kode ganda untuk barang/pihak yang sama lintas PT; perubahan master tercatat (siapa, kapan, sebelum/sesudah); data GFC termigrasi dengan laporan duplikasi; impor berkas invalid tidak tersimpan sebagian. | Pengelola master data grup (Item Manager) bersama Finance Controller | FR-MD-001–FR-MD-009 (P0: 001–007) |
| BREQ-020 | Must | **Penjualan.** Pesanan, pengiriman, penagihan, penerimaan pembayaran, dan retur berjalan dalam satu alur per PT dan project, dengan harga dari daftar harga dan persetujuan untuk harga di bawah daftar. | Setiap pengiriman memotong stok dan membentuk HPP; setiap faktur membentuk piutang dan pendapatan per project; harga di bawah daftar tanpa persetujuan ditolak; status pesanan (terkirim/tertagih/lunas) terlihat. | Supervisor Lokasi (Sales Manager); faktur dan pembayaran: Finance Controller | FR-SL-001–FR-SL-015. **Setelah go-live kecuali FR-SL-009 dan 011 (26 Des 2026, DOC-25 K35)** |
| BREQ-021 | Must | **Pembelian.** Permintaan, persetujuan, PO, penerimaan bertahap dengan foto, faktur dengan pencocokan tiga arah, belanja langsung, pembayaran bertahap, dan retur, dengan kontrol minimal setara GFC. | 100% pembelian di atas ambang CFG-PU02 lewat PO, atau tercatat dengan alasan dan disetujui (DOC-25 K85); penyetuju ≠ pengaju dan pemeriksa faktur ≠ penginput; penerimaan tanpa foto ditolak; faktur di luar toleransi qty/harga dikembalikan. | Manajer Purchasing / penyetuju pengadaan; faktur dan pembayaran: Finance Controller | FR-PU-001–FR-PU-015 (P0: 001–002, 004–006, 008–014) |
| BREQ-022 | Must | **Gudang dan mutasi stok.** Gudang milik satu PT; penerimaan lain, pemakaian, transfer dalam PT (sama/beda project) dan antar-PT, serta opname dan saldo awal tercatat di buku stok yang tidak dapat diubah. | Kartu stok menampilkan setiap mutasi dengan saldo berjalan; stok tidak pernah negatif; selisih opname butuh alasan dan persetujuan selain penghitung; transfer antar-PT tercatat berpasangan di kedua PT. | Kepala Gudang | FR-ST-001–FR-ST-015 (P0: 001–006, 009, 011) |
| BREQ-023 | Must | **Inventory dan valuasi.** Nilai persediaan dihitung dengan rata-rata bergerak per barang, gudang, dan project; HPP diakui saat barang keluar; transaksi mundur tanggal dihitung ulang tanpa mengubah jurnal lama. | Nilai persediaan dan laba kotor dapat ditarik per PT, project, barang, dan pelanggan; repost selesai dengan status terlihat; laporan menandai angka yang belum final selama repost. | Finance Controller bersama Kepala Gudang | FR-IN-001–FR-IN-012 (P0: 001, 003–006, 008–009, 012) |
| BREQ-024 | Must | **Integrasi perpetual ke GL.** Setiap dokumen operasional bernilai langsung membentuk jurnal di buku PT dan project yang benar, dalam satu transaksi dengan buku stok, tanpa approval voucher terpisah (BR-OPS-012); Payment Entry tetap mengikuti approval tipe voucher. | 100% dokumen Submitted punya voucher POSTED tertaut; selisih Nilai Persediaan vs GL = Rp 0 per PT/akun/project saat tutup bulan; penolakan Accounting (mis. periode tertutup) membuat dokumen tetap Draft tanpa data parsial. | Finance Controller | FR-IN-004, FR-IN-008, FR-SL-007, FR-PU-008, FR-ST-006–007; DOC-18 §8 |
| BREQ-025 | Must | **Antarmuka multi-bahasa.** Pengguna dapat memakai sistem dalam bahasa Inggris atau Indonesia sesuai pilihannya, tanpa perbedaan data, kode, atau hasil pembukuan. Nama resmi menu dan layar memakai bahasa Inggris agar dokumen, pelatihan, dan dukungan memakai istilah yang sama (keputusan 8 Des 2026). | Semua menu, layar, pesan, dan laporan P0 tersedia dalam kedua bahasa; laporan dengan filter sama menghasilkan angka identik di kedua bahasa. | *Belum ditetapkan* (**Perlu konfirmasi**) | — (SRS §6.9 FR-060–FR-065, FSD FD-42) |

### 6.2 Usulan kebutuhan bisnis dari discovery Finance (v0.8, **belum baseline**)

Sumber: [DOC-23](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) §6, hasil diskusi Finance & Accounting 8 Desember 2026. Status semua butir: **Usulan**. Butir ini baru masuk baseline setelah disetujui Finance Controller dan Product Owner, lalu diturunkan ke SRS/FSD.

| ID | Prioritas awal | Pernyataan kebutuhan bisnis (ringkas) | Kesenjangan terkait |
|---|---|---|---|
| BREQ-026 | Must (usulan) | Cash In dan deposit pelanggan (bagian penjualan unit **ikut go-live**, 25 Des 2026, DOC-25 K30): status booking, PPJB, DP, pelunasan; booking fee dan DP tetap titipan/uang muka sampai PPJB ditandatangani; verifikasi pembayaran, kuitansi, identifikasi penerimaan tanpa identitas | FIN-G-05, 06, 07 |
| BREQ-027 | Must (usulan) | Cash Out terkendali: Payment Request per kategori, lampiran di satu halaman, approval beralasan, status dan jadwal bayar; verifikasi Accounting sebelum bayar untuk semua pengeluaran (ditetapkan 12 Des 2026) | FIN-G-01–04 |
| BREQ-028 | Must untuk laporan arus kas aktual (go-live, 17 Des 2026, DOC-25 K13); Should untuk forecast | Laporan arus kas aktual (Accounting) dan cash flow forecast (Finance) yang terpisah tetapi dapat dibandingkan. Rincian arus kas aktual: FR-067 (DOC-25 K79). Forecast menyusul setelah go-live | FIN-G-08 |
| BREQ-029 | Should (usulan) | RAB per project/tahap, progres mingguan, budget vs actual | FIN-G-10 |
| BREQ-030 | Should (usulan) | Stok lahan dan unit dengan versi site plan dan approval perubahan | FIN-G-11 |
| BREQ-031 | Should (usulan) | Register aset tetap, audit fisik, depresiasi | FIN-G-12 |
| BREQ-032 | Should (usulan) | Dimensi cabang/site/departemen dan akses Finance cabang per cabang | FIN-G-15, 16 |
| BREQ-033 | Should (usulan) | Integrasi penerimaan unit bisnis (Gym) tanpa input ulang, terekonsiliasi dengan bank | FIN-G-17 |

**COA (FIN-G-13): ditetapkan 9 Des 2026 mengikuti COA tunggal (D-ORG-13).** **Bertentangan dengan baseline, perlu keputusan:** FIN-G-01 (pelaku Payment Entry; **ditetapkan 12 Des 2026: Finance**), FIN-G-02 (verifikasi Accounting sebelum bayar; **ditetapkan 12 Des 2026: semua pengeluaran**), FIN-G-14 (DBO) **ditetapkan 8 Des 2026: DBO adalah role** (D-ORG-19).

## 7. Aturan dan kebijakan bisnis

1. Tenant adalah boundary isolasi; Company adalah konteks akuntansi di dalam tenant.
2. Setiap voucher dan GL entry terkait tepat satu tenant dan satu Company.
3. Referensi akun, periode, Cost Center, dimensi, dan source document harus berada dalam scope yang diizinkan.
4. Akun grup hanya untuk struktur/pelaporan; transaksi diposting ke akun posting aktif.
5. Voucher hanya diposting jika debit dan kredit seimbang berdasarkan presisi dan aturan pembulatan yang disetujui.
6. Draft/rejected/cancelled tidak ikut saldo GL; posting efektif dan reversal diperlakukan menurut tanggal posting yang sah.
7. Voucher posted/GL entry tidak diedit atau dihapus in-place; koreksi menggunakan reversal atau voucher koreksi.
8. Periode tertutup menolak posting baru. Reopen memerlukan role khusus, alasan, dan audit trail.
9. Cost Center dan Accounting Dimension adalah klasifikasi analitis terpisah dari COA; kewajiban masing-masing mengikuti konfigurasi.
10. Penonaktifan master tidak boleh merusak referensi historis.
11. Proses otomatis harus menyimpan identitas service, source reference, idempotency key/correlation ID, dan hasil proses.
12. Scope unik nomor voucher, multi-currency, tanggal efektif, dan aturan self-approval perlu keputusan bisnis tertulis.
13. **Satu dokumen operasional satu PT** (D-OPS-08). PT dan project diisi di header dan diwariskan ke baris, buku stok, dan GL.
14. **Persediaan perpetual** (D-OPS-05): mutasi stok bernilai dan jurnalnya tercatat bersamaan; tidak ada stok tanpa jurnal atau jurnal tanpa stok.
15. Dokumen operasional (Delivery Note, Purchase Receipt, Sales/Purchase Invoice, Stock Entry, Stock Reconciliation) memposting jurnal otomatis tanpa approval voucher terpisah karena persetujuan sudah terjadi di dokumen; Payment Entry tetap mengikuti approval tipe voucher (BR-OPS-012).
16. Saldo dan nilai stok dihitung per **barang + gudang + project** (BR-OPS-004), agar persediaan per project selalu sama dengan buku stok.
17. Transaksi antar-PT (jurnal maupun transfer barang) dicatat berpasangan dan diposting otomatis di PT lawan tanpa approval terpisah, serta dibatalkan berpasangan (D-ORG-18).
18. Dokumen yang sudah Submitted tidak diubah; koreksi lewat pembatalan (jurnal dibalik) atau dokumen retur/penyesuaian.

## 8. Proses bisnis tingkat tinggi yang diharapkan

1. **Setup:** siapkan tenant, Company, pengguna, COA, kalender, Cost Center, dimensi, dan workflow.
2. **Capture:** buat jurnal manual atau terima instruksi dari modul operasional ERP.
3. **Validate:** validasi scope, akun, periode, dimensi, nilai, balance, dan hak akses.
4. **Approve:** jalankan workflow dan pemisahan tugas sesuai kebijakan.
5. **Post:** catat GL secara atomik/idempotent; kirim status kembali ke modul operasional ERP.
6. **Review:** telusuri ledger dan laporan; rekonsiliasi transaksi sumber dan saldo.
7. **Close:** periksa checklist, tutup periode, dan kendalikan reopen.
8. **Correct:** gunakan reversal/koreksi yang tertaut dan diaudit.

Proses operasional utama (rincian dan diagram di DOC-18 §5):

| Proses | Alur ringkas | Jurnal yang terbentuk |
|---|---|---|
| Penjualan | Sales Order → Delivery Note → Sales Invoice → Payment Entry | Pengiriman: HPP / Persediaan. Faktur: Piutang / Pendapatan + PPN keluaran. Pembayaran: Bank / Piutang |
| Pembelian | Material Request → (Supplier Quotation) → Purchase Order → Purchase Receipt → Purchase Invoice → Payment Entry | Penerimaan: Persediaan (atau Aset/Beban) / Barang diterima belum ditagih. Faktur: penampung + PPN masukan / Utang. Pembayaran: Utang / Bank |
| Belanja langsung | Pengeluaran non-PO per Jenis Biaya (barang di atas CFG-PU02 dan biaya di atas estimasi: alasan wajib) dengan foto nota → persetujuan Finance | Persediaan atau Beban / Kas kecil atau Utang penggantian karyawan |
| Mutasi dan opname | Stock Entry (penerimaan lain, pemakaian, transfer), Stock Reconciliation | Pemakaian: Beban / Persediaan. Selisih opname: Selisih persediaan / Persediaan |

Contoh: PT C1a di project "Sub BU 2.1 - Project C1" mengirim 60 botol dari gudang `C1A-UTAMA`; stok berkurang 60 dan jurnal HPP Rp 192.000 langsung tercatat di buku PT C1a untuk project C1.

Rincian As-Is/To-Be terdapat pada `Alur-Proses-Lama-dan-Baru_DOC-05.md`.

## 9. Kebutuhan nonfungsional bisnis

- **Keamanan:** isolasi tenant dan otorisasi wajib berlaku pada UI, API, report, export, file, cache, dan job.
- **Integritas:** posting atomik dan idempotent; laporan dapat direkonsiliasi ke GL.
- **Audit:** konfigurasi dan aksi keuangan kritis memiliki audit trail append-only yang dapat ditinjau auditor berwenang.
- **Performa/kapasitas:** target harus disetujui setelah profil tenant, Company, transaksi, dan ukuran GL diketahui. Untuk modul operasional, target awal: submit dokumen ≤ 50 baris p95 < 2 detik termasuk posting GL (NFR-OPS-06).
- **Availability/DR:** usulan awal 99,9% availability; RPO/RTO, maintenance exclusion, serta dependency harus dikonfirmasi.
- **Privasi/retensi:** enkripsi, retensi transaksi/audit/lampiran, legal hold, dan penghapusan harus mengikuti kebijakan yang berlaku.
- **Usability:** error menyebut baris/field yang bermasalah dan langkah koreksi; format locale tidak mengubah nilai pembukuan. Foto bukti dapat diunggah dari ponsel (NFR-OPS-11).

Target angka awal dan metode verifikasi rinci terdapat pada spesifikasi sistem dan harus menjadi SLA/NFR yang disetujui sebelum go-live.

## 10. Dependensi bisnis dan integrasi

| Dependensi | Kebutuhan kesepakatan |
|---|---|
| Identity/Tenant platform | Tenant context, Company scope, role, layanan mesin, dukungan darurat |
| Sales/Billing | **Masuk lingkup (BREQ-020).** Sales Invoice dan credit note milik Accounting (D-OPS-07); PPN tarif parameter |
| Procurement/AP | **Masuk lingkup (BREQ-021).** Purchase Invoice dan Payment Entry milik Accounting; akun penampung 2150/2155 |
| Inventory | **Masuk lingkup (BREQ-022–BREQ-024).** Valuasi rata-rata bergerak, HPP saat pengiriman, jurnal perpetual |
| Payroll | Ringkasan jurnal, kewajiban, pembagian biaya, dimensi |
| Fixed Assets | Pengakuan awal saat penerimaan (1210/2155) masuk lingkup; akuisisi lanjutan, depresiasi, dan disposal adalah modul P2 |
| Banking/Payments | Pembayaran, biaya, settlement, bank statement/reconciliation |
| Reporting/Data Platform | Semantik saldo, cutoff posting, scope tenant, freshness, export |
| Sistem unit GFC | Ekspor data barang, pemasok, dan saldo persediaan untuk migrasi (DOC-19 §9.1); penghentian sistem unit setelah cut-over. Saldo persediaan gym pindah setelah ringkasan kasir harian siap, jadi inventory GFC belum dihentikan saat go-live (DOC-25 K43) |
| POS kasir gym (bila ada) | Ringkasan penjualan harian per gudang sebagai Sales Invoice dengan update stok (OQ-OPS-20). Menjadi syarat pindahnya stok gym (DOC-25 K43) |
| Tim pajak | Nilai tarif PPN efektif (CFG-P07); format NPWP 16 digit/NITKU 22 digit sudah ditetapkan (OQ-OPS-11 ditutup 16 Des 2026) |

Semua integrasi harus menyepakati schema/versioning, source reference, idempotency, status/error, correlation ID, retry, dan rekonsiliasi.

## 11. Risiko, asumsi, dan keputusan terbuka

### Asumsi yang menjadi baseline

- Satu tenant dapat memiliki beberapa Company.
- Setiap Company mempunyai konteks COA, mata uang dasar, fiscal year, dan period control.
- Accounting adalah ledger utama; modul operasional tetap pemilik dokumen sumber.
- ERPNext dipakai sebagai referensi pola, bukan kewajiban meniru implementasi.
- Prioritas P0/P1 pada spesifikasi sistem adalah usulan; Product Owner dan Finance perlu menyetujuinya.
- PT legal unit gym (GFC) ditulis dengan nama dummy **PT A1 (GYM)** di semua dokumen sampai data asli dimuat sesuai fasenya (arahan pengguna 31 Des 2026). Contoh project-nya "Project A1 (GYM)"; **Gym adalah BU tersendiri** (ditetapkan 12 Des 2026, OQ-FIN-02 ditutup); project Gym berikutnya berada di BU yang sama. Struktur contoh "BU 1 → Project A1 (GYM)" hanya data ilustrasi (A-OPS-02).
- Satu mata uang IDR untuk seluruh PT (A-ORG-06, **Asumsi**).
- Penyetuju belanja langsung (diubah 15–16 Des 2026, A-OPS-05): barang diketahui Kepala Procurement (`PURCHASE_MANAGER`); jenis biaya disetujui SPV lalu DBO (DOC-24 WFT-05). `APPROVER` hanya mengotorisasi Voucher Pengeluaran penggantiannya.

### Keputusan yang telah ditetapkan (28-11-2026)

| ID | Keputusan | Dampak bisnis |
|---|---|---|
| D-01 | Accounting Dimension mengikuti pola ERPNext: setiap dimensi merujuk ke master yang sudah didefinisikan dan dipakai sebagai filter seperti *tag*. | Finance dapat menambah dimensi analisis tanpa menunggu rilis aplikasi; satu baris transaksi memiliki satu nilai per dimensi. |
| D-02 | ~~Satu database bersama dengan schema per tenant~~ **Diganti 19 Des 2026 (DOC-25 K28)**: satu database per tenant + `erp_master` (aplikasi monolith). | Isolasi data pelanggan lebih kuat; backup/restore dapat dilakukan per tenant. |
| QD-003 | Presisi angka dan pembulatan ditetapkan sebagai parameter *initial setup*. | Seluruh Company dalam tenant memakai aturan pembulatan yang sama; parameter dikunci setelah posting pertama. |
| QD-005 | Format dan cakupan nomor voucher mengikuti pola ERPNext/Odoo. | Nomor voucher unik per Company, berurutan per tipe dan periode, tanpa celah. |

Rincian ada di `Kebutuhan-Sistem-Accounting_DOC-02.md` (FR-037–FR-039, BR-015–BR-016) dan `Model-Data-Accounting_DOC-06.md`.

### Keputusan struktur organisasi berjenjang (01-12-2026)

| ID | Keputusan | Dampak bisnis |
|---|---|---|
| D-ORG-01 | PT adalah badan hukum dengan rekening bank dan pelaporan pajak sendiri. Bisnis Unit, Sub BU, dan Project adalah unit manajemen. | Laporan PT menjadi laporan statutory. Laporan Project ke atas adalah laporan manajemen. |
| D-ORG-02 | Rekening bank boleh dipakai beberapa project, dengan pencatatan yang memisahkan setiap project. | Saldo satu rekening selalu dapat dipecah per project. |
| D-ORG-03 | Rekonsiliasi rekening dilakukan di tingkat Organisasi. | Treasury Grup memegang rekonsiliasi semua PT. |
| D-ORG-04 | Tidak ada eliminasi antar-PT di fase pertama. | Laporan Project ke atas diberi label "laporan manajemen". |
| D-ORG-05 | PT diinisiasi saat project baru berjalan, dan organisasi bebas memilih PT yang terlibat. | PT baru disiapkan dari template grup. |
| D-ORG-06–08 | Pemisahan tugas rekonsiliasi diatur lewat parameter, peringatan saat saldo project mendekati negatif, dan penanda transaksi antar-PT sejak awal. | Kontrol fleksibel tanpa perubahan aplikasi. |
| D-ORG-09 | Usulan default untuk pertanyaan tersisa diterima, termasuk satu tenant untuk seluruh organisasi dan COA grup seragam. | Pertanyaan terbuka nomor 1, 5 (sebagian), dan 8 terjawab. |
| D-ORG-10 (02-12-2026) | Arsitektur tetap aplikasi monolith custom. ERPNext/Frappe dan Odoo hanya acuan perilaku standar industri. Core accounting berperilaku sama dengan ERPNext/Odoo, dan modul inti ERP lain (Sales, Purchase, Item/Inventory, dsb.) dibangun di core yang sama. | Pengguna mendapat perilaku akuntansi yang lazim di ERP besar, tanpa ketergantungan pada platform pihak ketiga. |
| D-ORG-11 (02-12-2026) | Dashboard konsol grup mengikuti tampilan mockup acuan stakeholder, dengan koreksi G-01–G-18 (`Analisis-Dashboard-Grup_DOC-15.md` v1.0). | Dashboard menjadi tampilan utama pemangku kebijakan untuk organisasi multi-hierarki (BREQ-017). |
| D-ORG-12 (03-12-2026) | Struktur organisasi ISYKARIMAN GROUP: tingkat 3 bernama Sub BU (menggantikan BDO). BU boleh langsung membawahi Project, dan Project boleh membawahi sub-project. | Struktur di sistem mengikuti bagan organisasi terbaru tanpa tingkat semu. *(Tingkat Sub BU dihapus oleh D-ORG-16.)* |
| D-ORG-13 (03-12-2026) | COA tunggal grup (IKG) dipakai semua PT, dengan satu akun GL per rekening bank. | Laporan lintas PT memakai kode akun yang sama; PT baru tidak perlu membuat akun baru. |
| D-ORG-14 (03-12-2026) | Alur AR/AP mengikuti pola ERPNext/Odoo, dengan PT dan project diwariskan dari dokumen. Kepemilikan faktur dan pembayaran: **Ditetapkan (7 Des 2026, penerapan usulan)** milik Accounting (D-OPS-07, OQ-IKG-06 ditutup). | Tim lapangan tidak perlu mengisi ulang dimensi akuntansi. |
| D-ORG-15 (03-12-2026) | PT tetap Company (bukan dimensi). Transaksi yang melibatkan PT lain dicatat sebagai pasangan jurnal antar-PT otomatis. | Buku setiap PT sah untuk pelaporan pajak; transaksi antar-PT dapat dieliminasi di fase berikutnya (BREQ-018). |
| D-ORG-16 (05-12-2026) | Struktur disederhanakan menjadi Organisasi → BU → Project (→ sub-project). Tingkat Sub BU dihapus; pengelompokan ditulis di nama project, mis. "Sub BU 2.1 - Project C1". | Laporan berjenjang tanpa tingkat Sub BU; pengawas beberapa project memakai beberapa scope project. BREQ-013 dan BREQ-017 disesuaikan. |

Rincian ada di `Struktur-Organisasi_DOC-13.md` dan `Kebutuhan-Sistem-Accounting_DOC-02.md` (FR-040–FR-052, BR-017–BR-023).

### Keputusan modul operasional dan penerapan usulan (07-12-2026)

Status semua butir di tabel ini: **Ditetapkan (7 Des 2026, penerapan usulan)**.

| ID | Keputusan | Dampak bisnis |
|---|---|---|
| D-ORG-17 | PT tetap Company dengan buku sendiri (D-ORG-01); PT juga tampil sebagai **dimensi laporan/filter** yang terisi otomatis dari header voucher. COA tunggal dapat difilter per PT, project, BU, dan kombinasinya. | Manajemen dapat memotong laporan per PT tanpa input tambahan dari pengguna; buku statutory per PT tetap utuh. |
| D-ORG-18 | Voucher pasangan antar-PT diposting otomatis tanpa approval terpisah di PT lawan; tetap terlihat di buku PT lawan dan dibatalkan berpasangan. | Saldo piutang dan utang antar-PT selalu sama; tidak ada transaksi antar-PT yang tertahan menunggu persetujuan PT lain. Finance PT lawan memantau lewat laporan, bukan approval. |
| D-OPS-01 | Master data tingkat grup (Item, Customer, Supplier, Price List, Payment Terms, template pajak), dapat dibatasi per PT. | Satu katalog untuk grup; perlu pengelola master data grup. |
| D-OPS-02 | Pengaturan akun default, gudang default, akun pihak, dan batas kredit disimpan per PT. | Setiap PT tetap mengendalikan akun dan batas kreditnya. |
| D-OPS-03 | Gudang milik satu PT, berbentuk pohon, boleh punya project default. | Stok adalah aset PT pemilik; setiap mutasi membawa project. |
| D-OPS-04 | Valuasi rata-rata bergerak; FIFO per barang boleh dipilih sebelum transaksi pertama. Kunci valuasi diperluas menjadi barang + gudang + project (BR-OPS-004). | Sama dengan praktik GFC; nilai persediaan per project akurat. |
| D-OPS-05 | Persediaan perpetual: setiap mutasi stok bernilai langsung membentuk jurnal. | Saldo persediaan GL selalu sama dengan buku stok (TB-OPS-02). |
| D-OPS-06 | Akun penampung barang diterima belum ditagih (2150); untuk aset memakai 2155. | Utang barang yang sudah diterima tetapi belum ditagih terlihat dan dapat diumur. |
| D-OPS-07 | Sales Invoice, Purchase Invoice, dan Payment Entry milik Accounting; dokumen pesanan, pengiriman, dan penerimaan milik Sales/Purchase/Stok. | Batas tanggung jawab tim jelas; menutup OQ-IKG-06. |
| D-OPS-08 | Satu dokumen satu PT; PT dan project di header diwariskan ke baris dan GL. | Konsisten dengan jurnal manual; buku setiap PT tetap seimbang. |
| D-OPS-09 | Perpindahan barang antar-PT dicatat berpasangan senilai harga pokok (piutang/utang antar-PT). | Tidak ada margin antar-PT di fase ini; penjualan antar-PT dengan margin adalah P2. |
| D-OPS-10 | Master tidak dihapus setelah dipakai, hanya dinonaktifkan; field kunci dikunci setelah ada transaksi. | Riwayat dan laporan tetap utuh. |
| BR-OPS-012 | Dokumen operasional memposting jurnal otomatis tanpa approval voucher; Payment Entry tetap mengikuti approval. | Tidak ada antrean approval ganda; kontrol tetap di dokumen. |
| COA tambahan | 1111 Kas kecil · 1150 Persediaan barang · 1160 Uang muka pembelian · 2150 Barang diterima belum ditagih · 2155 Aset diterima belum ditagih · 2160 Utang penggantian karyawan · 3900 Saldo awal sementara (wajib nol setelah cut-over) · 4130 Pendapatan penjualan barang · 5120 HPP barang · 5230 Selisih dan penyesuaian persediaan · 5240 Selisih pembulatan. Default, dapat diubah di workshop COA. | Template PT grup memuat akun ini sejak awal. |
| OQ-IKG ditutup | 02 PT ditugaskan ke sub-project bila sudah ada · 03 akhiran pembeda nama dipertahankan · 05 tarif PPN parameter CFG-P07 default 11%, nilai efektif dapat diubah tim pajak tanpa perubahan sistem · 06 SI/PI/PE milik Accounting · 08 kotak "Project" tingkat 5 = sub-project tanpa PT · 10 tanpa subtotal kelompok Sub BU · 11 sub-project tetap dipakai. | Data master struktur dan alur AR/AP dapat difinalkan. |
| OQ-OPS | OQ-OPS-01–10 dan 12–22 ditutup dengan usulan default DOC-18/DOC-19 (mis. penyetuju MR/PO = Kepala BU atau pemegang hak persetujuan PO per PT; stok negatif tidak diizinkan; batas kredit peringatan dengan blokir opsional per PT; transfer antar-PT posting otomatis). Model data DOC-20 ditetapkan sesuai usulan. | Spesifikasi siap untuk desain rinci dan estimasi. OQ-OPS-11 ditutup 16 Des 2026 (standar DJP). |

**Keputusan teknis baseline yang memengaruhi biaya dan jadwal** (Solution Blueprint T1–T7; dapat ditinjau Technical Solution Engineer):

| ID | Keputusan | Dampak biaya/jadwal |
|---|---|---|
| T1 | Go (Gin, sqlc, GORM) untuk backend; React + TypeScript untuk web (diganti 20 Des 2026, DOC-25 K51) | Dua bahasa, sehingga profil rekrutmen backend dan web berbeda; kesiapan tim diurus PM |
| T2 | PostgreSQL | Basis data open source tanpa lisensi |
| T3 | Cloud: VPS yang ada 2 vCPU/4 GB untuk Fase 0–2, naik ke 4 vCPU/8 GB/80–100 GB di Fase 3–4 | Biaya infrastruktur awal rendah; anggaran kenaikan kapasitas perlu disiapkan sebelum modul operasional (Fase 3–4) |
| T4 | Login dibuat di aplikasi (diganti 20 Des 2026, DOC-25 K51) | Tanpa server login terpisah; login, ganti sandi, dan login dua langkah menjadi pekerjaan tim, belum ada perkiraan jamnya |
| T5 | Antrean job River di PostgreSQL (diganti 20 Des 2026, DOC-25 K51) | Tidak perlu layanan antrean terpisah; dipakai untuk repost valuasi |
| T6 | Saldo ringkasan diperbarui sinkron saat posting (menutup QD-008) | Laporan cepat tanpa job tambahan; posting sedikit lebih berat |
| T7 | Object storage S3-compatible dari penyedia cloud | Biaya penyimpanan foto bukti berbanding volume; perlu kebijakan retensi |

Penambahan modul operasional menambah milestone build M12–M16 (master data operasional, buku stok dan valuasi, pembelian, penjualan, opname dan laporan inventory) di Engineering Handover; estimasi biaya dan jadwal rilis perlu diperbarui oleh Product Owner dan Engineering Lead.

### Pertanyaan terbuka prioritas

1. ~~Apakah satu customer sama dengan satu tenant? Adakah parent holding/grup tenant?~~ Terjawab D-ORG-09: satu tenant untuk seluruh organisasi, dengan struktur BU/Project di dalamnya.
2. ~~Apa strategi isolasi database/schema/row-level?~~ Terjawab D-02, diganti K28 (satu database per tenant); sisa: berapa database tenant per server PostgreSQL dan batas koneksi per database.
3. Negara, yurisdiksi pajak, dan standar akuntansi untuk rilis pertama? (PPN sudah berupa parameter CFG-P07 default 11%; standar akuntansi belum diputuskan.)
4. Single atau multi-currency? Bagaimana kurs, revaluation, dan FX? (Rounding terjawab QD-003; baseline IDR masih **Asumsi** A-ORG-06.)
5. ~~Apakah AR/AP, tax, fixed assets, budget, dan consolidation statutory masuk ruang lingkup?~~ Sebagian terjawab: bank reconciliation masuk (D-ORG-03); AR/AP masuk dan milik Accounting (D-OPS-07); pajak terbatas PPN parameter; aset tetap terbatas pengakuan awal. Sisa: **budget dan konsolidasi statutory**.
6. Aturan approval, limit, delegasi, self-approval, dan close/reopen? (Sebagian terjawab: dokumen operasional tanpa approval voucher BR-OPS-012, pasangan antar-PT tanpa approval D-ORG-18, penyetuju MR/PO OQ-OPS-10. Ambang PO tingkat Manager CFG-PU10 = Rp 5.000.000 dan tingkat Dirut Grup CFG-PU07 = Rp 50.000.000 ditetapkan 11 Des 2026. Sisa: **ambang selisih opname yang butuh persetujuan tambahan CFG-ST08**, belum ada nilai usulan.)
7. Daftar dimensi awal, master yang boleh dirujuk, dan mandatory rules? (Model dan single-value terjawab D-01; Project wajib FR-042; PT sebagai dimensi laporan otomatis D-ORG-17.)
8. ~~COA template bersama atau COA independen per Company?~~ Terjawab D-ORG-09: COA grup seragam.
9. Volume, SLA, RPO/RTO, retensi, serta strategi laporan real-time? (Infrastruktur awal T3 dan saldo sinkron T6 sudah ditetapkan; angka SLA/RPO/RTO belum.)
10. Bagaimana migrasi saldo awal/historis, cutover, rekonsiliasi, dan sign-off? (Sebagian terjawab: saldo awal GL lewat akun 3900 yang wajib nol setelah cut-over; saldo awal stok hanya lewat Stock Reconciliation Opening, BR-OPS-028. Sisa: tanggal cut-over dan penanggung jawab sign-off.)
11. **OQ-OPS-11:** format NPWP/NIK/NITKU pihak untuk faktur pajak (Coretax DJP). **Ditutup 16 Des 2026:** standar DJP (NPWP 16 digit, NIK, NITKU 22 digit), DOC-25 §5 A6.
12. **Discovery Finance (8–9 Des 2026):** pertanyaan OQ-FIN-01–34 di [DOC-23 §7](../../hasil-meeting/Review-Proses-Finance_DOC-23.md) (OQ-FIN-04 terjawab, OQ-FIN-09/29 ditutup dengan COA tunggal, OQ-FIN-30 dihapus). Paling mendesak: OQ-FIN-08 siapa membuat Payment Entry (**Ditutup 12 Des 2026**: Finance; semua pengeluaran diverifikasi Accounting); OQ-FIN-34 persetujuan DBO atas pengajuannya sendiri (**Ditutup 11 Des 2026**: otomatis disetujui pada langkah DBO, persetujuan berikutnya tetap berjalan); OQ-FIN-02 posisi Gym di struktur (**Ditutup 12 Des 2026**: BU tersendiri; PT legal **PT A1 (GYM)**); OQ-FIN-05 model cabang; OQ-FIN-07 pemicu pengakuan pendapatan dari PPJB.

### Risiko

- Isolasi tidak konsisten di background job/report/export menyebabkan kebocoran lintas tenant.
- Dimensi tanpa governance menyebabkan kode nilai duplikat, tidak valid, dan laporan tidak sebanding.
- Keputusan yurisdiksi/mata uang yang terlambat menyebabkan perubahan arsitektur ledger.
- Kontrak integrasi tanpa idempotency/reconciliation menyebabkan jurnal hilang atau ganda.
- Proses As-Is yang belum dipahami dapat menimbulkan gap migrasi, kontrol, dan adopsi pengguna.
- Project yang salah atau tidak diisi pada jurnal membuat laporan project dan rekonsiliasi rekening bersama tidak akurat.
- Transaksi antar-PT yang belum dieliminasi membuat pendapatan dan beban project tampak lebih besar.

**Risiko modul operasional**

| ID | Risiko | Dampak bisnis | Mitigasi | Pemilik |
|---|---|---|---|---|
| R-BRD-OPS-01 | Migrasi data GFC: kode barang/pemasok ganda, saldo stok tidak cocok, atau saldo persediaan tercatat dua kali (lewat saldo awal GL dan stok) | Nilai persediaan dan utang salah sejak hari pertama | Laporan duplikasi saat migrasi (FR-MD-007); saldo awal stok hanya lewat Stock Reconciliation Opening (BR-OPS-028); rekonsiliasi persediaan vs GL dan saldo 3900 = 0 sebelum go-live | Pengelola master data, Finance Controller |
| R-BRD-OPS-02 | Disiplin input stok di unit menurun (foto, penerimaan sebelum faktur, pemakaian tidak dicatat) | Selisih opname besar, HPP dan laba kotor tidak akurat | Validasi wajib (foto, PR sebelum PI kecuali PO bertermin CBD), stok negatif diblokir, opname berkala dengan alasan dan persetujuan, SOP-31/SOP-32 | Kepala Gudang |
| R-BRD-OPS-03 | Pelatihan pengguna baru (Sales, Purchasing, Gudang, pemohon unit) tidak memadai | Adopsi lambat, kembali ke spreadsheet/sistem lama | Pelatihan berbasis SOP-27–SOP-32 sebelum UAT, pendamping per unit pada bulan pertama, sistem GFC dihentikan setelah cut-over (inventory GFC setelah stok gym pindah, DOC-25 K43) | Product Owner |
| R-BRD-OPS-04 | Transaksi mundur tanggal memicu hitung ulang valuasi besar | Laporan stok sementara belum final, beban sistem naik | Batas 7 hari tanpa izin khusus (CFG-ST07), repost asinkron dengan status terlihat | Kepala Gudang, Controller |
| R-BRD-OPS-05 | Gudang dipakai beberapa project | Persediaan per project tidak cocok dengan buku stok | Kunci valuasi barang + gudang + project (BR-OPS-004); perpindahan antar-project lewat 1190 | Finance Controller |
| R-BRD-OPS-06 | Perluasan lingkup ke modul operasional menambah biaya dan durasi | Jadwal go-live Accounting tertekan | Rilis bertahap P0/P1/P2; milestone M12–M16 terpisah; kenaikan kapasitas server di Fase 3–4 dianggarkan | Sponsor bisnis, Product Owner |
| R-BRD-OPS-07 | Ambang selisih opname (CFG-ST08) belum bernilai (sejak 16 Des 2026 menjadi ambang eskalasi di atas Manager Accounting, boleh kosong); CFG-PU07 sudah Rp 50.000.000 (11 Des 2026) | Konfigurasi persetujuan tertunda menjelang UAT | Putuskan CFG-ST08 sebelum UAT | Finance Controller, Manajer Purchasing |

**Ketergantungan bisnis modul operasional**

| Ketergantungan | Diperlukan sebelum |
|---|---|
| Pengelola master data grup ditunjuk dan workshop master data selesai (DOC-19) | Migrasi dan impor master |
| Data GFC (barang, pemasok) diekspor dan dibersihkan | UAT dan cut-over |
| Ringkasan kasir harian gym siap; saldo persediaan GFC diekspor dan dibersihkan (DOC-25 K43) | Pemindahan stok gym, setelah atau saat go-live |
| Daftar gudang per PT dan project yang diizinkan | Saldo awal stok |
| Workshop COA mengonfirmasi akun tambahan A.6 (seluruh kode masih Usulan, 16 Des 2026) | Template PT grup final |
| Penyetuju MR/PO per PT ditunjuk sesuai OQ-OPS-10 | UAT pembelian |
| Format NPWP/NITKU sudah ditetapkan 16 Des 2026 (standar DJP; OQ-OPS-11) | Faktur pajak dan validasi pihak |
| Jadwal pelatihan per unit | Go-live operasional |
| Tanggal penghentian inventory GFC | Pemindahan stok gym (DOC-25 K43) |

## 12. Kriteria penerimaan BRD

BRD dianggap siap untuk persetujuan bisnis ketika:

1. Sponsor bisnis, Finance, Product, Security, dan pemilik modul ERP menyetujui tujuan, ruang lingkup, dan boundary.
2. Pertanyaan terbuka yang memengaruhi legal/compliance, ledger, tenant, dan multi-currency memiliki keputusan atau owner/tanggal keputusan.
3. Setiap BREQ memiliki prioritas, owner, kriteria hasil, dan keterlacakan ke kebutuhan sistem.
4. As-Is sudah divalidasi oleh pemilik proses atau secara eksplisit disetujui sebagai belum tersedia.
5. Batas tanggung jawab setiap subledger dan modul operasional ERP disepakati.
6. Target NFR awal disetujui atau diberi status usulan dengan pemilik keputusan.
7. Ruang lingkup P0/P1/P2 modul operasional (§5.4) dan ukuran keberhasilan TB-OPS (§3.1) disetujui Supervisor Lokasi (Sales Manager), Manajer Purchasing, Kepala Gudang, dan Finance Controller.

## 13. Riwayat perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 28 November 2026 | Versi awal. Keputusan D-01, D-02, QD-003, QD-005 dicatat. |
| 0.2 | 1 Desember 2026 | Keputusan struktur organisasi berjenjang D-ORG-01–D-ORG-09. Menambah BREQ-013–BREQ-016. Pertanyaan terbuka 1, 5, dan 8 diperbarui. Risiko struktur organisasi ditambahkan. |
| 0.3 | 2 Desember 2026 | Keputusan D-ORG-10 (monolith custom, ERPNext/Odoo sebagai acuan perilaku, modul inti ERP di core yang sama) dan D-ORG-11 (dashboard konsol grup dengan koreksi). Menambah BREQ-017. |
| 0.4 | 3 Desember 2026 | Penyelarasan mockup ISYKARIMAN GROUP: keputusan D-ORG-12–D-ORG-15, BREQ-018 (jurnal manual dan antar-PT terkendali). Istilah BDO diganti Sub BU. |
| 0.6 | 7 Desember 2026 | Perluasan ke modul operasional: ringkasan eksekutif, masalah bisnis, tujuan TB-OPS-01–05 dengan ukuran keberhasilan (§3.1), stakeholder baru dan dampak organisasi GFC AS-IS → TO-BE (§4A), ruang lingkup P0/P1/P2 dan di luar lingkup (§5.4), batas kepemilikan dokumen (§5.2), BREQ-019–BREQ-024 (§6.1), aturan bisnis 13–18, proses operasional (§8), dependensi. Keputusan D-ORG-16 (yang tercatat sebagai BRD 0.5 di Document Register tetapi belum masuk berkas ini), D-ORG-17, D-ORG-18, D-OPS-01–10, BR-OPS-012, COA tambahan, penutupan OQ-IKG dan OQ-OPS (kecuali OQ-OPS-11), keputusan teknis T1–T7 sebagai dampak biaya/jadwal. BREQ-013/017 disesuaikan D-ORG-16; D-ORG-14 kepemilikan ditetapkan. Pertanyaan terbuka diperbarui; risiko dan ketergantungan modul operasional ditambahkan. |
| 0.7 | 8 Desember 2026 | BREQ-025 antarmuka multi-bahasa (`en-US`, `id-ID`) dengan nama resmi menu dan layar bahasa Inggris. |
| 0.8 | 8 Desember 2026 | Discovery Finance & Accounting (DOC-23): pemangku kepentingan Finance HO, Finance cabang, Sales/Legal, Operational/Surveyor, DBO (§4); §6.2 usulan BREQ-026–BREQ-033 (belum baseline) dan daftar butir bertentangan; pertanyaan terbuka 12. |
| 0.8.1 | 8 Desember 2026 | DBO = role (D-ORG-19) di pemangku kepentingan dan §6.2; nama PT Gym dikonfirmasi di asumsi (di dokumen ditulis PT A1); pertanyaan terbuka 12 diperbarui. |
| 0.8.2 | 9 Desember 2026 | §6.2: FIN-G-13 ditetapkan, COA tunggal sesuai D-ORG-13. |
| 0.8.3 | 9 Desember 2026 | §6.1 baris BREQ-025: kolom Pemilik bisnis (*Belum ditetapkan*, Perlu konfirmasi) dan Rujukan dilengkapi agar tabel tidak terputus. Pertanyaan terbuka 12: status OQ-FIN terkini (OQ-FIN-04 terjawab, OQ-FIN-34 ditahan, OQ-FIN-09/29/30). |
| 0.8.4 | 10 Desember 2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber kebutuhan; rincian keputusan 28-11-2026 dan 01-12-2026); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah. |
| 0.8.5 | 11 Desember 2026 | Diselaraskan dengan keputusan 11 Des 2026 (DOC-14 §3.31): OQ-FIN-34 ditutup (§12 butir 12); ambang persetujuan PO tingkat Dirut Grup CFG-PU07 Ditahan (§12 butir 6, R-BRD-OPS-07). |
| 0.8.6 | 11 Desember 2026 | R-BRD-OPS-02: validasi PR sebelum PI dikecualikan untuk PO tanpa DP yang dibayar lebih dulu (DOC-14 §3.32). |
| 0.8.7 | 11 Desember 2026 | Butir terbuka 6 dan R-BRD-OPS-07: CFG-PU10 = Rp 5.000.000 dan CFG-PU07 = Rp 50.000.000 ditetapkan (DOC-14 §3.33). |
| 0.8.8 | 12 Desember 2026 | Pelaku Payment Entry ditetapkan: Finance (FIN-G-01, OQ-FIN-08). |
| 0.8.9 | 12 Desember 2026 | FIN-G-02 dan BREQ-027: semua pengeluaran diverifikasi Accounting. |
| 0.8.10 | 12 Desember 2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). |
| 0.8.11 | 13 Desember 2026 | Peran Accountant: Payment Entry dibuat Finance. |
| 0.8.12 | 16 Desember 2026 | R-BRD-OPS-07: CFG-ST08 menjadi ambang eskalasi di atas Manager Accounting; OQ-OPS-11 ditutup (DOC-25 §5). |
| 0.8.13 | 16 Desember 2026 | §3.2 dan §8: belanja langsung menjadi kategori non-PO; batas CFG-PU02 hanya barang/material (DOC-25 §5 B6). |
| 0.8.14 | 16 Desember 2026 | Penyelarasan hasil audit 16 Des 2026: OQ-OPS-11 ditutup, penyetuju belanja langsung, status COA Usulan. |
| 0.8.15 | 16 Desember 2026 | Penyetuju jenis biaya non-PO: SPV lalu DBO (jawaban 16 Des 2026, DOC-25 K1–K4) |
| 0.8.16 | 17 Desember 2026 | Lingkup Purchase: Supplier Quotation P0 dan uang muka hanya untuk SPK (keputusan 15 Des 2026) (DOC-14 §3.68). |
| 0.8.17 | 17 Desember 2026 | R-BRD-OPS-02: faktur sebelum barang datang hanya untuk PO bertermin CBD (DOC-14 §3.69). |
| 0.8.18 | 17 Desember 2026 | BREQ-028: laporan arus kas aktual menjadi Must untuk go-live (DOC-14 §3.70). |
| 0.8.19 | 19 Desember 2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). |
| 0.8.20 | 19 Desember 2026 | §5.3: fitur produk Alirgo untuk lini bisnis lain dan core khususnya setelah go-live (DOC-25 K29; DOC-14 §3.80). |
| 0.8.21 | 25 Desember 2026 | §5.3 dan BREQ-026: penjualan unit properti ikut go-live (DOC-25 K30; DOC-14 §3.82). |
| 0.8.22 | 26 Desember 2026 | Tim Penjualan: Supervisor Lokasi (Sales Manager), lalu DBO (DOC-25 K32; DOC-14 §3.84). |
| 0.8.23 | 26 Desember 2026 | §1, §5.3, §5.4, BREQ-020: Sales umum (toko/barang) ditunda sampai setelah go-live (DOC-25 K35; DOC-14 §3.85). |
| 0.8.24 | 28 Desember 2026 | §10, §11: stok gym pindah setelah ringkasan kasir siap (DOC-25 K43; DOC-14 §3.93). |
| 0.8.25 | 28 Desember 2026 | §1, §5: pengecualian potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). |
| 0.8.26 | 28 Desember 2026 | Dampak biaya T1, T4, T5: stack Go dan login aplikasi (DOC-25 K51; DOC-14 §3.101). |
| 0.8.27 | 30 Desember 2026 | Baris DBO: haknya sudah ditetapkan, tidak lagi pertanyaan terbuka (DOC-25 K77; DOC-14 §3.133). |
| 0.8.28 | 30 Desember 2026 | BREQ-028: laporan arus kas aktual dirinci di FR-067 (DOC-25 K79; DOC-14 §3.135). |
| 0.8.29 | 31 Desember 2026 | TB-OPS-03, BREQ-021, §3.2, §8: barang di atas batas yang sudah dibayar staf dicatat dengan alasan (DOC-25 K85; DOC-14 §3.142). |
| 0.8.30 | 31 Desember 2026 | Nama PT legal Gym diganti nama dummy PT A1 (GYM); data asli dimuat sesuai fasenya (DOC-14 §3.156). |

## 14. Persetujuan

| Peran | Nama | Status | Tanggal |
|---|---|---|---|
| Sponsor bisnis | Belum ditetapkan | Pending | — |
| Finance Controller | Belum ditetapkan | Pending | — |
| Product Owner | Belum ditetapkan | Pending | — |
| Architecture/Security | Belum ditetapkan | Pending | — |
| Pemilik modul ERP terkait | Belum ditetapkan | Pending | — |
| Supervisor Lokasi (Sales Manager), Manajer Purchasing, Kepala Gudang | Belum ditetapkan | Pending | — |
