# Voucher, persetujuan, dan posting (M3, M4): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Total debit harus sama dengan total kredit, untuk voucher secara keseluruhan dan untuk setiap project di dalamnya | Laporan per project bisa dipercaya | FR-015, BR-017 |
| Setiap baris wajib diberi project, termasuk baris kas, bank, piutang, dan utang | Neraca bisa dibuat per project | FR-042 |
| Satu voucher hanya untuk satu PT. Bagian PT lain dicatat sebagai piutang atau utang antar-PT, dan sistem membuat jurnal pasangannya | Buku tiap PT tetap terpisah, dan saldo antar-PT selalu cocok | FR-056, D-ORG-15 |
| Pembuat voucher tidak boleh menyetujui vouchernya sendiri. Pengecualiannya hanya langkah DBO | Setiap transaksi diperiksa orang lain | SOD-01 |
| Satu orang tidak boleh menyetujui dua tingkat pada voucher yang sama | Persetujuan dua tingkat benar-benar dilakukan dua orang | SOD-02 |
| Semua pengeluaran diverifikasi Accounting sebelum disetujui dan dibayar, oleh orang yang bukan pembuatnya | Uang tidak keluar tanpa bukti yang diperiksa | R-33.7, SOD-10 |
| Nomor resmi baru keluar saat voucher diposting, berurutan tanpa celah | Auditor bisa memastikan tidak ada voucher yang hilang | FR-039 |
| Voucher yang sudah diposting tidak bisa diubah atau dihapus. Koreksinya memakai jurnal pembalik | Jejak transaksi tetap utuh | FR-021, BR-006 |
| Voucher tidak bisa diposting ke periode yang sudah ditutup | Laporan yang sudah ditutup tidak berubah | BR-007 |
| Voucher dari dokumen gudang, pembelian, atau penjualan diperbaiki lewat dokumen asalnya. **Masih perlu konfirmasi Finance** | Stok dan pembukuan tetap sama | R-41.9 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Perlu dijawab* berarti nilainya belum ada. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | Rentang nominal | — (isi template §3.6) | Perlu dijawab | Finance Controller |
| CFG-H02 | Jumlah step per rentang | 1–n | 1 step; 2 step untuk nominal besar | Rekomendasi | Finance Controller |
| CFG-H03 | Role approver per step | Role | APPROVER | Rekomendasi | Finance Controller |
| CFG-H04 | Kondisi tambahan (akun, dimensi) | Opsional | Tidak dipakai pada go-live | Rekomendasi | Finance Controller |
| CFG-H05 | Prioritas aturan | Angka (kecil = tinggi) | 10 untuk aturan umum | Rekomendasi | Finance Administrator |
| CFG-H06 | Delegasi approval | Ya / Tidak | Tidak (P1) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-N01 | Tipe file lampiran yang diizinkan | Daftar ekstensi | PDF, JPG, PNG, XLSX, CSV | Rekomendasi | Security |
| CFG-N02 | Ukuran maksimum per file | MB | 10 MB | Rekomendasi | Security |
| CFG-N03 | Jumlah maksimum lampiran per voucher | Angka | 20 | Rekomendasi | Finance Administrator |
| CFG-N04 | Kanal notifikasi | In-app / in-app + email | In-app; email **Perlu konfirmasi** (GAP-05) | Perlu konfirmasi | Product Owner |
| CFG-N05 | Retensi lampiran | Tahun | Mengikuti kebijakan retensi dokumen — **Perlu konfirmasi** (Q-014) | Perlu konfirmasi | Legal / Finance |
| CFG-Q08 | Template jurnal (JOURNAL_TEMPLATE) | Daftar template per PT atau grup: baris akun, project, sisi debit/kredit, nominal atau rasio default; untuk baris antar-PT juga PT lawan, akun dan project di sisi lawan | Template awal: "Mutasi kas antar-PT" dan "Alokasi biaya project bersama" (contoh K-03, K-04 alignment). Isi template §3.11 | Rekomendasi | Finance Controller grup |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-01 | Pengaju Material Request tidak dapat menyetujui MR yang sama (setara DBO GFC). **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju; langkah persetujuan berikutnya tetap berjalan. |
| OPS-SOD-02 | Pembuat PO tidak dapat menyetujui PO yang sama; satu user tidak menyetujui dua tingkat pada PO yang sama (SPV, Kepala Procurement; diubah 15 Des 2026). |
| OPS-SOD-03 | Penginput Purchase Invoice tidak dapat memverifikasi PI yang sama. |
| OPS-SOD-04 | Pembuat belanja langsung tidak dapat menyetujuinya. |
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026) |
| OPS-SOD-06 | Pembuat SO tidak dapat menyetujui harga di bawah price list pada SO tersebut. |
| OPS-SOD-07 | Pembuat SO tidak dapat meng-override batas kredit pada SO tersebut. |
| SOD-01 | Pembuat voucher tidak dapat menyetujui voucher yang sama bila `self_approval_allowed = Tidak`. **Pengecualian DBO (ditetapkan 11 Des 2026, OQ-FIN-34 ditutup):** bila pengaju adalah DBO, langkah persetujuan DBO disetujui otomatis atas nama DBO pengaju; langkah persetujuan berikutnya tetap berjalan. |
| SOD-02 | Pada approval bertingkat, satu user tidak dapat menyetujui lebih dari satu step pada voucher yang sama. |
| SOD-06 | Sesi akses dukungan tidak dapat melakukan approve, post, reversal, close, atau reopen. |
| SOD-10 | Pembuat Payment Entry tidak dapat memverifikasi Payment Entry yang sama. |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
