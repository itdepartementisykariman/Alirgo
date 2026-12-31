# Integrasi dan rekonsiliasi transaksi (M8): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Satu dokumen hanya membentuk satu jurnal, walaupun dikirim berkali-kali | Pembukuan tidak tercatat dua kali | R-17.1, R-41.1 |
| Stok dan jurnal tercatat bersamaan. Bila salah satunya gagal, keduanya batal | Nilai stok selalu sama dengan pembukuan | R-41.4, BR-OPS-011 |
| Dokumen yang ditolak pembukuan tetap berstatus draft, dan alasannya ditampilkan | Pembuatnya bisa langsung memperbaiki | R-41.4 |
| Transaksi otomatis diperiksa dengan aturan yang sama seperti voucher manual, termasuk project dan PT lawan | Tidak ada jalur yang lebih longgar | R-17.6 |
| Jurnal dari dokumen operasional tidak memerlukan persetujuan voucher lagi. Payment Entry tetap perlu disetujui | Persetujuannya sudah dilakukan di dokumen | BR-OPS-012, R-41.2 |
| Membatalkan dokumen tidak menghapus jurnalnya. Sistem membuat jurnal pembalik, dan hanya bisa bila periodenya masih terbuka | Jejak transaksi tetap utuh | R-41.5 |
| Transaksi baru disebut berhasil setelah benar-benar tercatat di buku besar | Tidak ada laporan berhasil yang keliru | R-17.5 |
| Setiap proses otomatis tercatat: sumbernya, waktunya, dan hasilnya | Bisa diperiksa auditor | BR-012 |
| Dokumen yang belum punya jurnal menahan tutup buku | Laporan bulanan tidak kurang catat | CL-04 |
| Stok gym tidak masuk ke akun 1150 selama masih dicatat di sistem GFC. Usulannya, rekap bulanannya dijurnal ke akun 1151 | Akun 1150 harus selalu sama dengan buku stok | DOC-25 K43, K91 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-K01 | Source system aktif saat go-live | SALES, PROCUREMENT, INVENTORY, PAYROLL, ... | Sesuai modul yang go-live — **Perlu konfirmasi** (Q-005) | Perlu konfirmasi | Product Owner |
| CFG-K02 | Service account per source system | User `svc.<kode>` dengan role INTEGRATION_SERVICE | Satu service account per source system | Rekomendasi | Tenant Administrator |
| CFG-K03 | Scope Company service account | Daftar Company | Hanya Company yang memakai modul tersebut | Rekomendasi | Tenant Administrator |
| CFG-K04 | Tipe voucher yang diizinkan per source system | Daftar tipe | Satu tipe per source system | Rekomendasi | Finance Controller |
| CFG-K05 | Versi skema kontrak yang diterima | Daftar versi | v1 | Rekomendasi | Solution Architect |
| CFG-K06 | Ambang notifikasi pesan gagal/karantina | Jumlah pesan atau umur pesan | ≥ 1 pesan QUARANTINED, ≥ 5 TECHNICAL_FAILURE, atau pesan tertunda > 60 menit — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Finance Administrator + Operations |
| CFG-K07 | Frekuensi rekonsiliasi | Harian / mingguan / per tutup buku | Harian untuk modul volume tinggi, wajib sebelum tutup buku | Rekomendasi | Controller |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
