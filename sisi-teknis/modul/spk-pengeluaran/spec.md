# SPK dan Voucher Pengeluaran (M17)

| | |
|---|---|
| Status | **Ditahan.** Desain fungsional, layar, dan kolom tabel belum ada, dan delapan keputusan masih terbuka. Jangan mulai coding |
| Milestone | M17. Butuh M14 (Purchase Request, faktur), M4 (persetujuan), FD-30 (jurnal antar-PT), dan Payment Entry |
| Cakupan | Belum ada desain fungsional (FD) dan layar |
| Kebutuhan | FR-PU-016 … (lihat tabel Kebutuhan) |
| Selesai bila | **Diblokir** sampai atribut entitas §4.6A baseline, FD dan layar ditulis, serta butir §11 bertanda M17 diputuskan. Kriteria selesai yang sudah pasti: pembuat, pengetahu, verifikator, dan pengotorisasi voucher adalah orang berbeda (OPS-SOD-09); total alokasi = nilai voucher; jenis biaya dengan nomor kontrak + periode yang sama ditolak (OPS-VAL-046); voucher non-PO dibuat `FINANCE_OFFICER` (DOC-25 K3). |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/spk-pengeluaran) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| Seluruh modul | **Ditahan** | [terbuka 1–9](terbuka.md#1-keputusan-yang-memblokir) |
| SPK: permintaan, verifikasi vendor, kontrak, addendum, BAST | **Ditahan** | Template persetujuan SPK dan isi template dokumennya belum ada ([terbuka 4](terbuka.md#1-keputusan-yang-memblokir), [22](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Opname Progres dan termin | **Ditahan** | DP dan retensi belum punya aturan ([terbuka 8](terbuka.md#1-keputusan-yang-memblokir), [19](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| Voucher Pengeluaran | **Ditahan** | Aturannya sudah diputuskan ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir), [5](terbuka.md#1-keputusan-yang-memblokir)). Layar dan kolom tabelnya belum dirancang ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)) |
| Pengeluaran non-PO jenis biaya | **Ditahan** | Penyetuju sudah jelas ([terbuka 6](terbuka.md#1-keputusan-yang-memblokir)). Daftar jenis biaya belum ada ([terbuka 7](terbuka.md#1-keputusan-yang-memblokir)) |
| FR-PU-016–020 | Diusulkan pindah | Mengubah dokumen M12 dan M14, bukan SPK ([terbuka 10](terbuka.md#2-ketergantungan-antar-milestone)) |

Yang bisa dikerjakan sekarang adalah desainnya: FD, layar, kolom tabel §4.6A, dan template persetujuan SPK.

**Di luar modul ini:** Purchase Request, PO, dan belanja langsung barang ([pembelian](../pembelian/spec.md)); pencatatan faktur kontraktor dan Payment Entry ([faktur-pembayaran](../faktur-pembayaran/spec.md)); jurnal antar-PT manual ([voucher](../voucher/spec.md)); pindah barang persediaan antar-PT ([stok](../stok/spec.md)). Di luar go-live (DOC-25 K1): Master Kontrak, serta pencatatan dan setoran PPh/BPJS oleh sistem.

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-PU-016 | P0 | Tracking pesanan untuk cabang: status per Purchase Request/PO **PR Disetujui → PO Disetujui → Di Vendor → Delivery → On-Site (sebagian/penuh)**. Status Di Vendor dan Delivery diubah staf procurement (`po.dispatch_status`) saat PO dikirim dan saat vendor mengonfirmasi pengiriman; status On-Site berasal dari Purchase Receipt. Status bayar tidak ditampilkan di tracking cabang. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-017 | P0 | Foto Material On-Site wajib **ber-watermark** (tanggal-jam, lokasi/koordinat, nama pengunggah), diambil dari kamera aplikasi atau divalidasi dari metadata; pengunggah `QC`, `LOGISTICS_ADMIN`, atau staf procurement cabang. Metode watermark **Usulan**. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-018 | P0 | Pemasok perorangan (material alam, jatah warga): SUPPLIER jenis Perorangan dengan nama dan KTP; bukti transaksi berupa nota atau kuitansi. Kontrol tambahan **Hold** (OQ-PRC-05). [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-019 | P0 | Master price beli per item **per kota** dengan tanggal berlaku dan harga min/maks, diperbarui otomatis dari PO yang disetujui; laporan **HSP** (Harga Satuan Pokok) per item per wilayah sebagai acuan RAB tim teknis (RPT-OPS-19). [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-020 | P0 | Penomoran Purchase Request dan PO: pola `<urut>/<bulan>/PR/<kode cabang>/<tahun>`; nomor PO = nomor Purchase Request dengan kode `PO`, ditambah akhiran urut bila satu Purchase Request menjadi beberapa PO. Format final **Perlu konfirmasi** (OQ-PRC-04). [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-021 | P0 | DISBURSEMENT_VOUCHER (Voucher Pengeluaran, **Usulan pemodelan**): dokumen internal Finance untuk memverifikasi tagihan dan mengotorisasi pengeluaran. Header = satu tagihan (PI/invoice, satu pemasok, satu PO atau SPK). Lampiran wajib material: invoice, SJ, foto; SPK: SPK bertanda tangan lengkap, invoice, Opname Progres. Baris alokasi per PT/sumber dana (**wajib** bila >1 PT; saat otorisasi sistem membentuk jurnal per PT dan pasangan antar-PT 1130/2140 otomatis, BR-OPS-031, diputuskan 16 Des 2026) dan per unit/blok (**opsional**, dapat dilengkapi kemudian oleh Admin Logistik). Urutan untuk tagihan PO/SPK: dibuat Staf Procurement → diketahui Kepala Procurement → diverifikasi Accounting → diotorisasi Finance → Payment Entry. Voucher penggantian non-PO: dibuat Finance (DOC-25 K3) → diverifikasi Accounting → diotorisasi Finance, tanpa langkah Kepala Procurement karena pengajuannya sudah disetujui di Belanja Langsung (jenis biaya: DOC-25 B6, K4; barang: **Usulan**, DOC-24 WFT-08). Template mengikuti format Finance (OQ-PRC-07). [⚠3](terbuka.md#1-keputusan-yang-memblokir) [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-022 | P0 | PR SPK: jenis SPK pada Purchase Request dengan lampiran wajib RAB, BOQ, dan Gambar Kerja/DED; SPH opsional bila cabang merekomendasikan vendor; disetujui PM. [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-PU-023 | P0 | VENDOR_VERIFICATION untuk vendor jasa: form verifikasi + surat pernyataan, dokumen NIB, NPWP, akta PT, KTP direktur (KK bila diminta), foto kunjungan kantor, tanggal dan petugas kunjungan, hasil Lolos/Ditolak. SPK hanya untuk vendor Lolos. Verifikasi wajib offline. [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-024 | P0 | SERVICE_CONTRACT (SPK, **Usulan pemodelan**) dari template: input daerah, nilai, vendor, lingkup (per unit atau per pekerjaan), dan termin. Pasal mutlak terkunci; pasal fleksibel (termin, jumlah minimal pekerja) dapat diubah pemegang `spk.clause_override`. Persetujuan **Kepala Procurement + Bu Meta**, ditambah **Pak Gun (Dirut)** bila nilai **≥** CFG-PU07; OPS-SOD-10 berlaku. [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| FR-PU-025 | P0 | Tanda tangan basah SPK (Pihak 1, Pihak 2, DBO, PM, Pak Gun/Bu Meta): scan SPK bertanda tangan wajib diunggah sebelum status SPK menjadi Aktif; dokumen fisik tetap diarsipkan. [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| FR-PU-026 | P0 | Termin SPK berdasarkan persentase progres atau periode opname (misalnya 2 minggu), dengan atau tanpa DP. PROGRESS_OPNAME berisi persentase progres, foto, serta tanda tangan QC dan PM. Tagihan termin kumulatif tidak boleh melebihi progres kumulatif × nilai SPK (termasuk addendum). [⚠8](terbuka.md#1-keputusan-yang-memblokir) [⚠12](terbuka.md#3-pertentangan-antar-dokumen) [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-027 | P0 | Addendum SPK untuk pekerjaan tambah/kurang: merujuk SPK asal, mengubah nilai dan lingkup, disetujui dengan tingkat sesuai nilai SPK setelah addendum. Setelah aktif, addendum menjadi dasar termin. [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-028 | P0 | BAST menutup SPK (status Completed) setelah progres 100%; BAST ditandatangani para pihak dan scan-nya diunggah. [⚠8](terbuka.md#1-keputusan-yang-memblokir) [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-PU-029 | P1 | Laporan SPK per project/vendor: nilai, addendum, progres, termin dibayar, dan sisa. |
| FR-PU-030 | P1 | Pengecekan anggaran RAB pada Purchase Request, PO, dan SPK terhadap sisa RAB project: **peringatan saja, tidak memblokir** (diputuskan 16 Des 2026, DOC-25 TA-12). Pemilik kontrol Finance/Accounting; level kontrol: project per kategori pekerjaan, cluster/blok opsional; angka diimpor dari RAB tim proyek (**Usulan** 17 Des 2026, DOC-25 K21, Perlu konfirmasi Manajemen/PM). [⚠9](terbuka.md#1-keputusan-yang-memblokir) |
| FR-PU-031 | P0 | Pengeluaran non-PO (16 Des 2026, DOC-25 §5 B6): reimburse, petty cash, dan pembayaran recurring/berbasis kontrak (mis. sewa PT) memakai **satu kategori dokumen** (Belanja Langsung + Voucher Pengeluaran), termasuk pembayaran rutin (listrik, air, internet, sewa, setoran pajak, BPJS). Untuk setoran pajak/BPJS, akun default jenis biaya adalah akun utang pajak/BPJS (bukan beban) dan bukti wajibnya kode billing/NTPN atau tagihan BPJS. Jenisnya dibedakan oleh **Jenis Biaya** (usulan master: nama, akun beban default, bukti wajib, penanda berbasis kontrak). Akun kredit mengikuti cara bayar: tunai 1111, transfer 1112.nn, uang pribadi 2160. Jenis biaya berbasis kontrak wajib nomor kontrak dan periode (OPS-VAL-046). Tanpa batas nominal pengunci; peringatan di atas estimasi CFG-PU13 (OPS-VAL-045). Master kontrak (vendor, nominal, periode, jatuh tempo) = P1/P2. Penyetuju (diubah 16 Des 2026, DOC-25 K4): staf pengaju → SPV → DBO (scope BU/project, D-ORG-19) → verifikasi Accounting → otorisasi Finance → Payment Entry; standar sementara mengikuti alur departemen lain; pengajuan HO: staf → SPV → Manager departemen (DOC-25 K7). Voucher Pengeluaran penggantiannya dibuat Finance, termasuk Finance cabang (`FINANCE_OFFICER`, DOC-25 K3). Sewa dibayar di muka beberapa periode: D 1170 (usulan), diamortisasi bulanan otomatis (DOC-25 K2). [⚠7](terbuka.md#1-keputusan-yang-memblokir) [⚠11](terbuka.md#2-ketergantungan-antar-milestone) [⚠14](terbuka.md#3-pertentangan-antar-dokumen) [⚠23](terbuka.md#4-yang-belum-ada-di-dokumen) |

## Alur dan hak akses (usulan)

Ringkasan dari DOC-18 §3.4 dan §5.3A, DOC-24 §10.1 dan WFT-08. Semuanya **Usulan** dan belum boleh dijadikan seed.

| Dokumen | Urutan |
|---|---|
| SPK dan addendum | Draft → Kepala Procurement → penyetuju SPK → Dirut Grup bila ≥ CFG-PU07 → Menunggu Tanda Tangan → scan diunggah → Aktif → BAST → Completed [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| Opname Progres | Diisi dan ditandatangani QC dan PM, lalu menjadi dasar tagihan termin |
| Voucher, sumber PO atau SPK | Staf Procurement → diketahui Kepala Procurement → diverifikasi Accounting → diotorisasi Finance → Payment Entry |
| Voucher, sumber non-PO | Finance → diverifikasi Accounting → diotorisasi Finance → Payment Entry |
| Pengajuan jenis biaya | BU/project: staf → SPV atau PM → DBO → voucher non-PO. HO: staf → SPV → Manager departemen → voucher non-PO |

| Permission | Pemegang default |
|---|---|
| `vendor_verification.manage` | `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER` |
| `spk.create` | `PURCHASE_USER`, `PURCHASE_SUPERVISOR` |
| `spk.approve` | `PURCHASE_MANAGER`, `SPK_APPROVER`, `GROUP_DIRECTOR` |
| `spk.clause_override` | `PURCHASE_MANAGER` |
| `progress_opname.submit` | `PROJECT_MANAGER`, `QC` |
| `disbursement_voucher.create` | `PURCHASE_USER`, `PURCHASE_SUPERVISOR` (sumber PO/SPK); `FINANCE_OFFICER` (sumber non-PO) |
| `disbursement_voucher.acknowledge` | `PURCHASE_MANAGER` |
| `disbursement_voucher.verify` | `ACCOUNTANT` |
| `disbursement_voucher.authorize` | `APPROVER` |

`spk.approve` dipegang tiga role untuk tiga langkah. Permission saja tidak cukup, jadi periksa juga role langkahnya, seperti [terbuka 16 Pembelian](../pembelian/terbuka.md#4-yang-belum-ada-di-dokumen).

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| OPS-VAL-036 | Lampiran wajib tidak ada (foto bukti PR, foto faktur PI, foto nota belanja langsung) | — |
| OPS-VAL-039 | PR SPK tanpa lampiran wajib (RAB, BOQ, DED) | — |
| OPS-VAL-042 [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) | Lampiran wajib Voucher Pengeluaran tidak ada, atau jumlah alokasi tidak sama dengan total | — |
| OPS-VAL-043 | SPK untuk vendor jasa yang belum Lolos verifikasi | — |
| OPS-VAL-044 [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) | Tagihan termin SPK melebihi progres kumulatif × nilai SPK (termasuk addendum) | — |
| OPS-VAL-045 | **Peringatan, bukan blokir:** total pengeluaran non-PO melebihi estimasi CFG-PU13; alasan wajib diisi (16 Des 2026) | — |
| OPS-VAL-046 [⚠23](terbuka.md#4-yang-belum-ada-di-dokumen) | Jenis biaya berbasis kontrak tanpa nomor kontrak dan periode, atau kontrak + periode yang sama sudah pernah dibayar (16 Des 2026). Selama Master Kontrak di luar go-live (DOC-25 K1), nomor kontrak dan periode berupa field teks dan cek ganda memakai kombinasi jenis biaya + nomor kontrak + periode | — |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-PU-016a | FR-PU-016, P0 | Given PO Submitted dan dikirim ke vendor, when staf procurement mengubah status (`po.dispatch_status`), then tracking cabang menampilkan Di Vendor, lalu Delivery saat vendor mengonfirmasi kirim. |
| AC-PU-016b | FR-PU-016, P0 | Given PO 100 PCS dan Purchase Receipt 60 PCS, then status On-Site sebagian 60%; status bayar tidak tampil di tracking cabang. |
| AC-PU-017a | FR-PU-017, P0 | Given foto diambil dari kamera aplikasi, when diunggah, then watermark tanggal-jam, koordinat, dan nama pengunggah tersimpan bersama foto. |
| AC-PU-017b | FR-PU-017, P0 | Given foto tanpa watermark/metadata, when Purchase Receipt di-submit, then ditolak (OPS-VAL-036). Metode watermark **Usulan**. |
| AC-PU-018a | FR-PU-018, P0 | Given pemasok warga berjenis Perorangan dengan KTP, when PO pasir dibuat, then PO dapat di-submit tanpa NPWP badan. |
| AC-PU-018b | FR-PU-018, P0 | Given pembelian ke pemasok perorangan, when diterima, then bukti nota atau kuitansi wajib dilampirkan. Kontrol tambahan **Hold** (OQ-PRC-05). |
| AC-PU-019a | FR-PU-019, P0 | Given PO pasir Jatinangor 10 Des @ Rp 250.000 dan 14 Des @ Rp 270.000 disetujui, when laporan HSP dibuka per 15 Des, then harga terakhir Rp 270.000, minimum Rp 250.000, maksimum Rp 270.000, dengan riwayat bertanggal. |
| AC-PU-019b | FR-PU-019, P0 | Given PO masih Draft, then harganya tidak memperbarui master price per kota. |
| AC-PU-020a | FR-PU-020, P0 | Given PR `001/7/PR/GKJ/2026` menjadi 2 PO, then nomor PO `001/7/PO/GKJ/2026-1` dan `-2` (**Usulan**; format final OQ-PRC-04). |
| AC-PU-020b | FR-PU-020, P0 | Given nomor sudah dipakai, when pengguna mencoba mengubah nomor manual, then ditolak (seri per PT, DOC-25 B3). |
| AC-PU-021a [⚠3](terbuka.md#1-keputusan-yang-memblokir) | FR-PU-021, P0 | Given voucher Rp 10.000.000 dengan alokasi PT A Rp 6.000.000 dan PT B Rp 4.000.000, when disimpan, then jumlah alokasi harus sama dengan total (OPS-VAL-042); when diotorisasi, then jurnal per PT dan pasangan antar-PT 1130/2140 terbentuk otomatis (BR-OPS-031). |
| AC-PU-021b [⚠19](terbuka.md#4-yang-belum-ada-di-dokumen) | FR-PU-021, P0 | Given alokasi unit kosong, then voucher tetap dapat diotorisasi; given voucher SPK tanpa Opname Progres, then ditolak (OPS-VAL-042). |
| AC-PU-021c | FR-PU-021, P0 | Given pembuat, yang mengetahui, verifikator, dan pengotorisasi orang yang sama, when aksi dijalankan, then ditolak (OPS-SOD-09). |
| AC-PU-022a | FR-PU-022, P0 | Given PR SPK tanpa DED, when diajukan, then ditolak (OPS-VAL-039). |
| AC-PU-022b | FR-PU-022, P0 | Given PR SPK lengkap, when diajukan, then menunggu persetujuan PM; SPH opsional bila cabang merekomendasikan vendor. |
| AC-PU-023a | FR-PU-023, P0 | Given verifikasi berisi NIB, NPWP, akta, KTP direktur, foto kunjungan, tanggal, dan petugas, when hasil Lolos disimpan, then vendor dapat dipilih di SPK. |
| AC-PU-023b | FR-PU-023, P0 | Given vendor belum Lolos, when SPK dibuat, then ditolak (OPS-VAL-043). |
| AC-PU-024a [⚠4](terbuka.md#1-keputusan-yang-memblokir) | FR-PU-024, P0 | Given SPK Rp 49.999.999, when Kepala Procurement dan Bu Meta menyetujui, then status Menunggu Tanda Tangan; given SPK Rp 50.000.000, then menunggu persetujuan Pak Gun (≥ CFG-PU07). |
| AC-PU-024b | FR-PU-024, P0 | Given pengguna tanpa `spk.clause_override`, when mengubah pasal fleksibel, then ditolak; pembuat SPK tidak dapat menyetujui SPK yang sama (OPS-SOD-10). |
| AC-PU-025a | FR-PU-025, P0 | Given SPK disetujui tanpa scan, when diaktifkan, then ditolak (OPS-VAL-036). |
| AC-PU-025b | FR-PU-025, P0 | Given scan diunggah, when diaktifkan, then status Aktif dan dokumen fisik tetap dicatat sebagai arsip. |
| AC-PU-026a | FR-PU-026, P0 | Given SPK Rp 100.000.000, progres kumulatif 30%, dan termin terbayar Rp 20.000.000, when tagihan Rp 15.000.000 diajukan, then ditolak (OPS-VAL-044; maksimal Rp 10.000.000). |
| AC-PU-026b | FR-PU-026, P0 | Given Opname Progres ditandatangani staf procurement pembuat tagihan, then ditolak (OPS-SOD-10); penanda tangan QC dan PM. |
| AC-PU-027a [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) | FR-PU-027, P0 | Given SPK Rp 45.000.000 ditambah Rp 10.000.000, then addendum memerlukan persetujuan Pak Gun (nilai baru Rp 55.000.000 ≥ CFG-PU07). |
| AC-PU-027b | FR-PU-027, P0 | Given addendum aktif, when termin diajukan, then batas OPS-VAL-044 memakai nilai setelah addendum. |
| AC-PU-028a | FR-PU-028, P0 | Given progres 100% dan scan BAST diunggah, then SPK Completed. |
| AC-PU-028b | FR-PU-028, P0 | Given SPK Completed, when tagihan melebihi nilai SPK diajukan, then ditolak. |
| AC-PU-029a | FR-PU-029, P1 | Given 3 SPK di project X, when laporan dibuka, then sisa nilai per SPK tampil. |
| AC-PU-029b | FR-PU-029, P1 | Given filter vendor, then laporan hanya menampilkan SPK vendor tersebut. |
| AC-PU-030a | FR-PU-030, P1 | Given sisa RAB item Rp 5.000.000 dan PO Rp 7.000.000, when PO diajukan, then muncul peringatan melebihi RAB dan PO tetap dapat diajukan (DOC-25 TA-12). |
| AC-PU-030b [⚠9](terbuka.md#1-keputusan-yang-memblokir) | FR-PU-030, P1 | Given angka RAB diimpor dari tim proyek, when dokumen dicek, then pembandingnya sisa RAB project per kategori pekerjaan; cluster/blok opsional (**Usulan** 17 Des 2026, DOC-25 K21, menunggu konfirmasi Manajemen/PM). |
| AC-PU-031a [⚠14](terbuka.md#3-pertentangan-antar-dokumen) | FR-PU-031, P0 | Given jenis biaya "Sewa" (berbasis kontrak) Rp 15.000.000 dibayar transfer, when diajukan dengan nomor kontrak dan periode Jan 2027, then tidak ditolak, muncul peringatan karena melebihi estimasi CFG-PU13 (OPS-VAL-045) dengan alasan wajib, dan setelah disetujui GL D beban sewa / K 1112.nn. |
| AC-PU-031b [⚠23](terbuka.md#4-yang-belum-ada-di-dokumen) | FR-PU-031, P0 | Given jenis biaya berbasis kontrak tanpa nomor kontrak atau periode, atau kontrak + periode yang sama sudah dibayar, when diajukan, then ditolak (OPS-VAL-046). |
| AC-PU-031c | FR-PU-031, P0 | Given reimburse jenis biaya "Transport" Rp 200.000 dari uang pribadi, when disetujui, then GL D beban transport / K 2160 dan dilunasi lewat Voucher Pengeluaran. |
| AC-PU-031d (diubah 16 Des 2026) | FR-PU-031, P0 | Given jenis biaya diajukan staf, when SPV menyetujui, then status menunggu DBO sesuai BU/project dokumen; when DBO menyetujui, then Approved; given DBO sendiri yang mengajukan, then langkah DBO disetujui otomatis (DOC-24 WFT-05, D-ORG-19, DOC-25 K4). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-OPS-031 | **Diputuskan 16 Des 2026 (DOC-25 TA-08, OQ-PRC-01 ditutup):** Voucher Pengeluaran adalah pengecualian BR-OPS-001. Satu voucher boleh memuat alokasi ke beberapa PT/sumber dana; jurnal tetap dibuat per PT. Saat diotorisasi, layanan domain memecah voucher per PT dari baris alokasi: PT pembayar (PT yang tertera di invoice/kontrak) mencatat seluruh utang/pembayaran ke vendor; porsi PT lain dipindahkan dengan pasangan jurnal antar-PT otomatis (FR-056, D-ORG-18): di PT pembayar D 1130 Piutang antar-PT (PT lawan) / K akun porsi, di PT lain D akun porsi / K 2140 Utang antar-PT (PT pembayar). Pelunasan antar-PT lewat Payment Entry antar-PT. Alokasi ke PT lain hanya untuk beban/jasa/non-stok; barang STOCK yang dipakai PT lain dipindah lewat transfer antar-PT (FR-ST-007), bukan jurnal (OPS-VAL-047, **Usulan**). [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| OPS-SOD-09 | Voucher Pengeluaran tidak dapat diajukan bila PO/SPK sumber belum approved di sistem; pembuat voucher, yang mengetahui, verifikator, dan pengotorisasi harus orang yang berbeda (15 Des 2026) |
| OPS-SOD-10 | Pembuat SPK tidak dapat menyetujui SPK yang sama; penandatangan Opname Progres (QC/PM) bukan staf procurement pembuat tagihan |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Pak Gun setelah Kepala Procurement dan Bu Meta; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033) [⚠4](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) |

## Sumber

| Isi | Dokumen |
|---|---|
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Alur SPK, voucher, dan non-PO | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §5.3A, §5.4; [DOC-26](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Notulen-Procurement-15-Des-2026_DOC-26.md) §3–§5; [DOC-24](../../arsitektur/Usulan-Modul-Workflow_DOC-24.md) WFT-05, WFT-08 |
| Pola posting lintas PT | [DOC-12](../../arsitektur/Panduan-Engineering_DOC-12.md) §6.7; pemblokir di §11 |
| Keputusan 16 Des 2026 | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 (B2, B6, K1–K4) dan §7 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
