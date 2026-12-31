# Stok, opname, dan valuasi (M13, M16): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Stok dan nilainya dipisah per barang, gudang, dan project | Biaya satu project tidak terbawa ke project lain | BR-OPS-004 |
| Barang keluar dinilai dengan harga rata-rata yang berjalan | Nilai stok tidak bergantung pada barang mana yang diambil lebih dulu | CFG-ST01, BR-OPS-005 |
| Stok tidak boleh minus pada tanggal mana pun | Barang yang tidak ada tidak bisa dikeluarkan | CFG-ST02, BR-OPS-007 |
| Setiap mutasi yang bernilai langsung membentuk jurnal. Bila jurnalnya ditolak, mutasinya juga batal | Nilai stok di gudang selalu sama dengan neraca | CFG-ST03, BR-OPS-011 |
| Hasil opname melewati tiga orang: petugas gudang menghitung, Kepala Gudang memeriksa, Manager Accounting menyetujui | Yang menghitung tidak bisa mengesahkan hitungannya sendiri | OPS-SOD-05, FR-ST-009 |
| Setiap selisih opname wajib diberi alasan | Barang hilang, rusak, dan salah hitung bisa dibedakan | OPS-VAL-032 |
| Barang pindah antar-PT dicatat sebagai piutang dan utang antar-PT senilai harga pokok, langsung di kedua PT | Pembukuan kedua PT selalu cocok | D-OPS-09, D-ORG-18 |
| Barang pindah antar-project dalam satu PT dicatat lewat rekening antar-project | Pembukuan tiap project tetap seimbang | BR-OPS-018 |
| Transaksi bertanggal mundur lebih dari 7 hari hanya bisa dilakukan Kepala Gudang | Nilai stok yang sudah dilaporkan tidak mudah berubah | CFG-ST07, BR-OPS-021 |
| Catatan stok tidak pernah dihapus. Kesalahan dibatalkan dengan catatan balik | Bisa diperiksa auditor | BR-OPS-013 |
| Biaya bahan tiap unit dihitung dari bahan yang dipakai dan sudah dibagi, bukan dari barang yang datang | Bahan yang masih di gudang belum menjadi biaya unit | FR-ST-016, BR-OPS-034 |
| Salah unit dibetulkan di pembagiannya dengan alasan. Stok dan jurnal tidak berubah | Riwayatnya tersimpan dan dokumen stok tetap utuh | FR-ST-016, DR-OPS-049 |
| Semua bahan bangunan didaftarkan sebagai barang stok | Barang non-stok langsung menjadi beban saat diterima, sehingga tidak pernah terbagi ke unit | BR-OPS-034 |
| Biaya membangun unit yang akan dijual dicatat sebagai persediaan, bukan beban. Diputuskan tim proyek, terbuka untuk koreksi Accounting | Biayanya baru menjadi HPP saat unitnya menjadi pendapatan | BR-OPS-035, DOC-25 K45, K98 |
| Selisih opname tetap menjadi beban (5230) dan tidak dibagi ke unit | Barang hilang bukan biaya membangun rumah | BR-OPS-034 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Sebagian ditetapkan* berarti baru sebagian isinya yang diputuskan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-ST01 🔒 | Metode valuasi default | MOVING_AVERAGE / FIFO per barang | Rata-rata bergerak; FIFO boleh per barang sebelum transaksi pertama (P1) — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-01). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-ST02 | Izinkan stok negatif | Ya / Tidak | Tidak — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-06) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-ST03 🔒 | Persediaan perpetual (jurnal GL setiap mutasi bernilai) | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** (D-OPS-05) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-ST04 | Batas kapitalisasi barang FIXED_ASSET per unit | Nominal (Rp) | **Rp 500.000 — Ditetapkan (7 Des 2026, penerapan usulan)**, mengikuti praktik GFC; boleh diubah klien. ≥ batas: D 1210 / K 2155; < batas: beban | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-ST05 | Frekuensi opname dan pembekuan transaksi saat opname | Frekuensi per gudang; pembekuan Ya / Tidak per opname | Pembekuan dapat diaktifkan per opname (P1, FR-ST-010); frekuensi opname — **Perlu konfirmasi** (tidak ada nilai usulan) | Perlu konfirmasi | Kepala Gudang + Controller |
| CFG-ST06 | Lacak batch dan serial | Batch Ya / Tidak; serial Ya / Tidak; kedaluwarsa Blokir / Peringatan | Batch mulai P1, serial P2, baris per serial (OQ-OPS-03, QD-OPS-09) — **Ditetapkan (7 Des 2026, penerapan usulan)**; batch kedaluwarsa memblokir pengeluaran | Ditetapkan 7 Des 2026 | Kepala Gudang |
| CFG-ST07 | Batas hari transaksi stok mundur tanggal tanpa `stock.backdate` | Hari | 7 hari; pemegang `stock.backdate` = `STOCK_MANAGER` — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-22) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-ST08 | Ambang nilai selisih opname yang butuh persetujuan tambahan `CONTROLLER` | Nominal (Rp) dan/atau % | Wadah parameter, boleh kosong. Penyetuju opname tingkat pertama = **Manager Accounting** (diputuskan 16 Des 2026, DOC-25 §5 A10); ambang ini untuk eskalasi ke Finance Controller (DOC-25 K77). Cukup Finance Controller, tanpa Direksi: diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Nilainya diisi setelah opname pertama. Diubah di SCR-59 (DOC-25 K73) | Sebagian ditetapkan | Controller |
| CFG-I15 | CL-13 Tidak ada pemakaian bahan bangunan yang belum dibagi ke unit atau Kawasan | Aktif, otomatis, blocking / non-blocking | Aktif di PT properti, **tidak blocking (peringatan)** — Ditetapkan 28 Des 2026 (DOC-25 K44) | Ditetapkan 28 Des 2026 | Controller |

Untuk CFG-ST08, yang sudah diputuskan adalah penyetujunya. Angkanya dikosongkan dulu dan diisi setelah opname pertama (diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi). CFG-ST02, CFG-ST04, dan CFG-ST07 diubah di [pengaturan operasional](../master-data/aturan.md) dan perlu persetujuan Finance Controller. CFG-ST05 dan CFG-ST06 menyusul setelah go-live.

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026) |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
