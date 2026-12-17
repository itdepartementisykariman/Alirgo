# Master data operasional (M12): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Satu barang, pelanggan, atau pemasok punya satu kode untuk seluruh grup | Laporan grup bisa dijumlahkan tanpa mencocokkan kode antar-PT | D-OPS-01, OPS-VAL-001 |
| Akun untuk barang, pelanggan, dan pemasok diatur per PT, dan hanya oleh Finance | Pengelola barang tidak bisa mengubah pembukuan | D-OPS-02, R-34.15 |
| Data yang dibatasi ke PT tertentu tidak bisa dipakai PT lain | Barang atau pelanggan khusus tidak salah pakai | OPS-VAL-014 |
| Data yang sudah dipakai transaksi tidak bisa dihapus, hanya dinonaktifkan | Riwayat dan laporan lama tetap utuh | D-OPS-10, OPS-VAL-002 |
| Satuan stok, jenis barang, dan cara menghitung nilai stok terkunci setelah ada transaksi | Saldo dan nilai stok lama tetap sah | OPS-VAL-003 |
| Satu gudang milik satu PT. Gudang yang masih berisi barang tidak bisa dinonaktifkan | Barang milik PT yang berbeda tidak tercampur, dan stok tidak hilang dari laporan | D-OPS-03, OPS-VAL-012 |
| Sistem memberi peringatan bila nama pelanggan atau pemasok mirip, atau NPWP-nya sama | Mencegah satu pihak terdaftar dua kali | OPS-VAL-011 |
| Satu barang tidak boleh punya dua harga yang berlaku pada tanggal, satuan, dan daftar harga yang sama | Harga di dokumen selalu jelas | OPS-VAL-009 |
| Berkas data awal disimpan semuanya atau tidak sama sekali | Tidak ada data yang masuk separuh | FR-MD-005 |
| Setiap perubahan tercatat: siapa, kapan, sebelum dan sesudahnya | Bisa diperiksa auditor | FR-MD-001 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Sebagian ditetapkan* berarti baru sebagian isinya yang diputuskan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-J08 | Role modul operasional dan scope | Role transaksi scope **COMPANY** per PT: `SALES_USER`, `SALES_MANAGER`, `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER`, `STOCK_USER`, `STOCK_MANAGER`. Role master scope **TENANT** (grup): `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER`. Role persetujuan grup scope **TENANT**: `GROUP_DIRECTOR` (Dirut Grup Pak Gun, persetujuan tambahan SPK ≥ CFG-PU07, hanya `spk.approve`; sejak 15 Des 2026 tidak lagi menyetujui PO) dan `SPK_APPROVER` (Manager Finance, Bu Meta, semua SPK; DOC-25 K10); nama role keduanya usulan. Penyetuju departemen scope **COMPANY** (usulan nama role, 17 Des 2026, DOC-25 K7): `DEPT_SUPERVISOR` (SPV) dan `DEPT_MANAGER` (Manager). Role transaksi baru scope **COMPANY** (usulan 15 Des 2026, DOC-26): `PROJECT_MANAGER` (setujui Purchase Request, Opname Progres), `QC` dan `LOGISTICS_ADMIN` (Material On-Site, alokasi per unit). Role baru scope **COMPANY** `ACCOUNTING_MANAGER` (Manager Accounting, 16 Des 2026, DOC-25 TA-07b): menyetujui dan memposting opname. Role yang sudah ada (`ACCOUNTANT`, `APPROVER`, `FIN_ADMIN`, `CONTROLLER`, `AUDITOR`) mendapat permission operasional di bawah | Default DOC-18 §3.3 dan DOC-19 §8 (tabel di bawah); satu baris template §3.4 per user per PT. Pembatasan transaksi per gudang per pengguna opsional, P1 (OQ-OPS-14, **Ditetapkan 7 Des 2026, penerapan usulan**) | Sebagian ditetapkan | Tenant Administrator + Finance Controller + pemilik modul |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
