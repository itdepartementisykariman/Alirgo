# Voucher, persetujuan, dan posting (M3, M4): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Total debit harus sama dengan total kredit, untuk voucher secara keseluruhan dan untuk setiap project di dalamnya | Laporan per project bisa dipercaya | FR-015, BR-017 |
| Setiap baris wajib diberi project, termasuk baris kas, bank, piutang, dan utang. Biaya satu cabang dicatat ke sub-project cabang itu; tidak ada penanda cabang tersendiri | Neraca bisa dibuat per project dan per cabang | FR-042, DOC-25 K27 |
| Bila CFG-P08 = Ya, staf Finance yang memegang BU atau project tertentu hanya bisa membuat, mengubah, dan melihat voucher yang setiap barisnya untuk project yang dipegangnya. Rincian penerapannya **Usulan** | Satu PT bisa memegang beberapa project yang dikerjakan staf Finance berbeda | DOC-25 K26, ACC-VAL-044 |
| Satu voucher hanya untuk satu PT. Bagian PT lain dicatat sebagai piutang atau utang antar-PT, dan sistem membuat jurnal pasangannya | Buku tiap PT tetap terpisah, dan saldo antar-PT selalu cocok | FR-056, D-ORG-15 |
| Pembuat voucher tidak boleh menyetujui vouchernya sendiri, dan aturan ini dikunci sistem. Pengecualiannya hanya langkah DBO pada pengajuan yang punya langkah itu, dan hanya untuk DBO tetap, bukan penggantinya | Setiap transaksi diperiksa orang lain | SOD-01, DOC-25 K73, K87 |
| Voucher mulai Rp 50.000.000 perlu persetujuan kedua dari Finance Controller. Nilai yang tepat Rp 50.000.000 ikut naik. Untuk tagihan, yang dihitung nilai penuh termasuk PPN | Uang besar diperiksa dua orang, dan memecah pembayaran tidak menghindari batas | CFG-H01, DOC-25 K67 |
| Alur persetujuan dan batas nilainya diubah Finance Administrator, dan baru berlaku setelah disetujui Finance Controller. Dokumen yang sudah diajukan tetap memakai alur lama | Satu orang tidak bisa mengubah kewenangan sendirian | FD-49, SOD-15, DOC-25 K73 |
| Pemeriksaan Accounting dan otorisasi Finance adalah langkah wajib. Langkah ini tidak bisa dihapus atau dilewati | Pengaman utama tetap ada walaupun alurnya diubah | R-49.7, DOC-25 K73 |
| Satu orang tidak boleh menyetujui dua tingkat pada voucher yang sama | Persetujuan dua tingkat benar-benar dilakukan dua orang | SOD-02 |
| Semua pengeluaran diverifikasi Accounting sebelum disetujui dan dibayar, oleh orang yang bukan pembuatnya | Uang tidak keluar tanpa bukti yang diperiksa | R-33.7, SOD-10 |
| Nomor resmi baru keluar saat voucher diposting, berurutan tanpa celah | Auditor bisa memastikan tidak ada voucher yang hilang | FR-039 |
| Voucher yang sudah diajukan tidak bisa diubah isinya, dan statusnya tidak bisa mundur. Yang ditolak kembali ke draf untuk diperbaiki | Yang disetujui sama dengan yang tersimpan | R-08.11, R-08.12, DOC-25 K84, K98 |
| Voucher yang sudah diposting tidak bisa diubah atau dihapus. Koreksinya memakai jurnal pembalik | Jejak transaksi tetap utuh | FR-021, BR-006 |
| Voucher tidak bisa diposting ke periode yang sudah ditutup | Laporan yang sudah ditutup tidak berubah | BR-007 |
| Voucher dari dokumen gudang, pembelian, atau penjualan diperbaiki lewat dokumen asalnya. **Masih perlu konfirmasi Finance** | Stok dan pembukuan tetap sama | R-41.9 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Diputuskan tim proyek* berarti dipakai sejak 31 Des 2026 tanpa menunggu pemiliknya (DOC-25 K98), dan masih bisa dikoreksi. *Perlu dijawab* berarti nilainya belum ada. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | Rentang nominal | Rp 50.000.000, sama untuk semua PT di awal; nilai tepat ikut naik. Ditinjau setelah satu bulan pemakaian (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Finance Controller |
| CFG-H02 | Jumlah step per rentang | 1–n | 1 step di bawah batas; 2 step mulai batas CFG-H01 (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Finance Controller |
| CFG-H03 | Role approver per step | Role | Step 1 `APPROVER` (Finance); step 2 `CONTROLLER` (Finance Controller), orang yang berbeda (DOC-25 K67) | Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Finance Controller |
| CFG-H04 | Kondisi tambahan (akun, dimensi) | Opsional | Tidak dipakai pada go-live | Rekomendasi | Finance Controller |
| CFG-H05 | Prioritas aturan | Angka (kecil = tinggi) | 10 untuk aturan umum | Rekomendasi | Finance Administrator |
| CFG-H06 | Delegasi approval | Ya / Tidak | Tidak (P1). Saat go-live, pengganti diberi role dengan tanggal berakhir dan ditandai sebagai pengganti (DOC-25 K50, K87) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-N01 | Tipe file lampiran yang diizinkan | Daftar ekstensi | PDF, JPG, PNG, XLSX, CSV | Rekomendasi | Security |
| CFG-N02 | Ukuran maksimum per file | MB | 10 MB | Rekomendasi | Security |
| CFG-N03 | Jumlah maksimum lampiran per voucher | Angka | 20 | Rekomendasi | Finance Administrator |
| CFG-N04 | Kanal notifikasi | In-app / in-app + email | In-app; email **Perlu konfirmasi** (GAP-05) | Perlu konfirmasi | Product Owner |
| CFG-N05 | Retensi lampiran | Tahun | Mengikuti kebijakan retensi dokumen — **Perlu konfirmasi** (Q-014) | Perlu konfirmasi | Legal / Finance |
| CFG-Q08 | Template jurnal (JOURNAL_TEMPLATE) | Daftar template per PT atau grup: baris akun, project, sisi debit/kredit, nominal atau rasio default; untuk baris antar-PT juga PT lawan, akun dan project di sisi lawan | Template awal: "Mutasi kas antar-PT" dan "Alokasi biaya project bersama" (contoh K-03, K-04 alignment). Isi template §3.11 | Rekomendasi | Finance Controller grup |

CFG-H01 sampai CFG-H03 adalah isian awal. Setelah dipakai, batas dan penyetuju hanya diubah di layar Alur Persetujuan (SCR-59), bukan di layar pengaturan (DOC-25 K73).

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026) |
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut. |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut. |
| OPS-SOD-08 | Pembuat PO tidak dapat men-submit PR untuk PO yang sama; aktif bila CFG-PU09 = Tidak. |
| OPS-SOD-09 | Pembuat, yang mengetahui, verifikator, dan semua pengotorisasi Voucher Pengeluaran adalah orang berbeda. |
| OPS-SOD-11 | Pembuat Payment Entry bukan pengotorisasi voucher yang dibayarnya, di tingkat mana pun (31 Des 2026, DOC-25 K96). Pembuat voucher boleh membuat Payment Entry-nya (K3). |
| SOD-01 | Pembuat voucher tidak dapat menyetujui voucher yang sama bila `self_approval_allowed = Tidak`. Nilainya dikunci Tidak (29 Des 2026, DOC-25 K73). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO (pemegang `BU_APPROVER` pada BU atau project dokumen, DOC-25 K77), langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju. Pengganti sementara tidak mendapat pengecualian ini (31 Des 2026, DOC-25 K87); langkah persetujuan berikutnya tetap berjalan. |
| SOD-02 | Pada approval bertingkat, satu user tidak dapat menyetujui lebih dari satu step pada voucher yang sama. |
| SOD-06 | Sesi akses dukungan tidak dapat melakukan approve, post, reversal, close, atau reopen. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |
| SOD-11 | Pengisi harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui proyek yang memuat harga itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). |
| SOD-12 | Pengaju perubahan harga jual, harga terendah, HPP anggaran, atau titik impas unit properti tidak dapat menyetujui pengajuan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (27 Des 2026). |
| SOD-13 | Pengaju pembatalan unit, addendum (termasuk ganti nama dan pindah unit sebelum PPJB, K86), RAB, dan biaya awal unit tidak dapat menyetujui pengajuannya. Pengecualian DBO di SOD-01 **tidak berlaku** (28 Des 2026; untuk addendum dan RAB **Usulan**). |
| SOD-14 | Pengunggah bukti bayar unit tidak dapat menerima bukti yang sama, dan pengaju PPJB atau ganti nama tidak dapat memeriksanya (28 dan 31 Des 2026, **Usulan**). |
| SOD-15 | Pengaju perubahan alur persetujuan tidak dapat menyetujui perubahan itu. Pengecualian DBO di SOD-01 **tidak berlaku** (29 Des 2026). |
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |
| SOD-17 | Penjual unit (Sales penanggung jawab atau pembuat penjualannya) tidak dapat memperpanjang keep atau booking-nya sendiri. Pengecualian DBO di SOD-01 **tidak berlaku** (31 Des 2026). |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
