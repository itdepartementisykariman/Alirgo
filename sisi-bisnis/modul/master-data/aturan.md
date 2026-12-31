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
| Isi berkas yang sama hanya bisa disimpan sekali per PT dan jenis data. Uji boleh diulang | Data tidak masuk dua kali bila berkas diunggah lagi | FR-MD-005, OPS-VAL-068 |
| Data wajib pemasok dibedakan: badan usaha, perorangan, dan kontraktor. Yang kurang hanya diperingatkan | Pemasok tetap bisa didaftarkan, dan kekurangannya terlihat | BR-OPS-050, R-34.27 |
| NIK pemasok perorangan tertutup. Hanya pemegang hak khusus yang bisa membukanya, dan setiap pembukaan tercatat | Data pribadi tidak terbaca semua orang | BR-OPS-050, R-34.27 (**Usulan**) |
| Kode barang berupa nomor urut, misalnya `MAT-000123`. Jenis barangnya dibaca dari kelompok, bukan dari kodenya | Kode tidak perlu diganti bila barang pindah kelompok | DOC-25 K80, K98 |
| Nilai pengaturan dibaca dari project, lalu PT, lalu grup, lalu nilai bawaan | Cukup mengisi yang berbeda | BR-OPS-044 |
| Pengaturan yang melonggarkan pemeriksaan atau mengubah jurnal diajukan Finance Administrator dengan alasan, lalu disetujui Finance Controller. Pengaju tidak bisa menyetujui | Satu orang tidak bisa mematikan pemeriksaan sendirian | FR-MD-013, SOD-16 |
| DBO hanya mengubah empat pengaturan properti, dan hanya untuk project-nya | Yang memakai aturan bisa menyesuaikannya tanpa menyentuh pengaturan Finance | BR-OPS-047 |
| Dokumen yang sudah diajukan tidak berubah saat pengaturan diganti | Aturan tidak bergeser di tengah jalan | BR-OPS-044, R-34.19 |
| Tarif pajak selalu ditambah sebagai baris baru, tidak diubah. Tarif baru disetujui Finance Controller | Faktur bertanggal lama tetap memakai tarif lama | FR-MD-014, BR-OPS-045 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Sebagian ditetapkan* berarti baru sebagian isinya yang diputuskan. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-J08 | Role modul operasional dan scope | Role transaksi scope **COMPANY** per PT: `SALES_USER`, `SALES_MANAGER`, `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER`, `STOCK_USER`, `STOCK_MANAGER`. Role master scope **TENANT** (grup): `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER`. Role persetujuan grup scope **TENANT**: `GROUP_DIRECTOR` (Dirut Grup, persetujuan tambahan SPK ≥ CFG-PU07, hanya `spk.approve`; sejak 15 Des 2026 tidak lagi menyetujui PO) dan `SPK_APPROVER` (Manager Finance, semua SPK; DOC-25 K10); nama role keduanya usulan. Penyetuju departemen scope **COMPANY** (usulan nama role, 17 Des 2026, DOC-25 K7): `DEPT_SUPERVISOR` (SPV) dan `DEPT_MANAGER` (Manager). Role transaksi baru scope **COMPANY** (usulan 15 Des 2026, DOC-26): `PROJECT_MANAGER` (setujui Purchase Request, Opname Progres), `QC` dan `LOGISTICS_ADMIN` (Material On-Site, alokasi per unit). Role baru scope **COMPANY** `ACCOUNTING_MANAGER` (Manager Accounting, 16 Des 2026, DOC-25 TA-07b): menyetujui dan memposting opname. Role penjualan unit scope **COMPANY** dibatasi project: `SALES_ADMIN` (Admin Properti, usulan nama role 28 Des 2026, DOC-25 K53); hak aksesnya di FSD §3.3. Role DBO scope **ORG_UNIT**, hanya BU atau project: `BU_APPROVER` (30 Des 2026, DOC-25 K77; kode **Usulan**), dan sistem menolak bila diberikan untuk PT. Role yang sudah ada (`ACCOUNTANT`, `APPROVER`, `FIN_ADMIN`, `CONTROLLER`, `AUDITOR`) mendapat permission operasional di bawah | Default DOC-18 §3.3 dan DOC-19 §8 (tabel di bawah); satu baris template §3.4 per user per PT. Pembatasan transaksi per gudang per pengguna opsional, P1 (OQ-OPS-14, **Ditetapkan 7 Des 2026, penerapan usulan**) | Sebagian ditetapkan | Tenant Administrator + Finance Controller + pemilik modul |

Dua belas pengaturan pembelian dan stok disimpan di layar **Operations Settings** (SCR-56): CFG-PU01–PU04, PU06, PU08, PU09, PU11, PU13, serta CFG-ST02, ST04, ST07. Nilainya ada di [aturan pembelian](../pembelian/aturan.md) dan [aturan stok](../stok/aturan.md). Semuanya dijaga, kecuali CFG-PU13. Batas persetujuan (CFG-PU07, CFG-PU10, CFG-ST08) tidak diubah di sini, tetapi di layar alur persetujuan (SCR-59).

Kode role `BU_APPROVER` dan role lain yang bertanda usulan masih bisa berganti nama.

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-16 | Pengaju perubahan pengaturan operasional, parameter grup, atau kebijakan PT yang dijaga, pengaju tarif pajak, atau pengaju perubahan jenis biaya, tidak dapat menyetujui perubahan itu (30 Des 2026). |

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
