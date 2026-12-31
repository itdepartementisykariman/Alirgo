# Stok, opname, dan valuasi (M13, M16): alur

Modul ini mencatat setiap barang yang masuk, keluar, dan berpindah, beserta nilainya. Setiap mutasi langsung masuk pembukuan, sehingga nilai stok di gudang selalu sama dengan nilai persediaan di neraca. Di project properti, bahan yang dipakai dibagi ke unit rumah, sehingga biaya membangun tiap unit terlihat. Secara berkala petugas menghitung barang fisik (opname), dan selisihnya dibukukan setelah disetujui.

| | |
|---|---|
| Dipakai oleh | Petugas gudang (`STOCK_USER`), Kepala Gudang (`STOCK_MANAGER`), Admin Logistik (`LOGISTICS_ADMIN`, membagi bahan ke unit), Manager Accounting (`ACCOUNTING_MANAGER`), dan Finance Controller (`CONTROLLER`) |
| Kapan | Setiap ada barang bergerak di luar pembelian dan penjualan, setiap jadwal opname, saat saldo awal dimasukkan, dan setiap tutup bulan |
| File lain | [aturan.md](aturan.md) · [keputusan.md](keputusan.md) |

## Alur singkat

Alur opname:

```mermaid
flowchart TD
    A["Kepala Gudang<br/>Jadwalkan opname per gudang"] --> B["Sistem<br/>Simpan jumlah barang<br/>pada jam opname"]
    B --> C["Petugas gudang<br/>Hitung fisik, isi alasan selisih"]
    C --> D["Kepala Gudang<br/>Periksa hasil hitung"]
    D -->|Dikembalikan| C
    D -->|Benar| E["Manager Accounting<br/>Setujui"]
    E -->|Ditolak| C
    E -->|Disetujui| F{"Selisih di atas<br/>ambang?"}
    F -->|Ya| G["Finance Controller<br/>Setujui"]
    F -->|Tidak| H["Sistem<br/>Sesuaikan stok dan<br/>catat selisih di pembukuan"]
    G --> H
```

Nilai ambang dikosongkan dulu dan diisi setelah opname pertama (31 Des 2026). Selama kosong, persetujuan Manager Accounting sudah cukup. Penerimaan lain, pemakaian, dan transfer dalam satu PT langsung dicatat petugas gudang tanpa langkah persetujuan. Transfer antar-PT dicatat Kepala Gudang.

Alur bahan bangunan ke unit, di project properti:

```mermaid
flowchart TD
    A["Barang datang<br/>Unit yang diisi baru rencana"] --> B["Petugas gudang<br/>Catat pemakaian bahan"]
    B --> C["Sistem<br/>Kurangi stok, catat biaya di<br/>persediaan bahan proyek (1461)"]
    C --> D["Admin Logistik<br/>Bagi jumlahnya ke unit atau Kawasan"]
    D --> E{"Semua sudah<br/>dibagi?"}
    E -->|Belum| F["Peringatan saat tutup buku,<br/>tidak menahan"]
    E -->|Sudah| G["Biaya bahan tiap unit lengkap"]
    F --> D
```

**Contoh.** Semen 100 sak @ Rp 60.000 dipakai, 60 sak untuk unit A1 dan 40 sak untuk A2. Biaya A1 bertambah Rp 3.600.000 dan A2 Rp 2.400.000. Bila salah unit, yang dibetulkan pembagiannya, bukan catatan stoknya. **Kawasan** berarti jalan, saluran, pagar, dan taman yang dipakai bersama.

Stok gym belum masuk modul ini. Sampai ringkasan kasir harian siap, stok gym tetap dicatat di sistem GFC (28 Des 2026).

## Penerimaan dan mutasi stok

_SOP-31_

| Item | Isi |
|---|---|
| Tujuan | Mencatat barang masuk di luar pembelian, pemakaian operasional, dan perpindahan stok antar-gudang, antar-project, dan antar-PT sehingga buku stok dan GL tetap sama. |
| Pelaksana | `STOCK_USER` (Stock Entry); `STOCK_MANAGER` (transfer antar-PT, transaksi mundur lebih dari CFG-ST07, repost manual) |
| Frekuensi/pemicu | Setiap mutasi fisik; pemantauan kartu stok harian. |
| Prasyarat | Gudang asal/tujuan aktif dan node daun; project ditugaskan ke PT. Untuk antar-PT: gudang tujuan milik PT tujuan, project ditugaskan ke PT tujuan, periode kedua PT OPEN. |
| Menu | Inventory → Stock Entry (SCR-53), Stock Reports & Valuation (SCR-55) |

**Langkah**

1. Pilih Company, buka **Stock Entry → Baru**, pilih **Jenis mutasi**.
2. **Penerimaan lain** (hibah, temuan): isi gudang tujuan, barang, qty, rate, dan alasan. Jurnal D 1150 / K akun lawan jenis mutasi (default 5230).
3. **Pemakaian**: isi gudang asal, project pemakai, barang, qty. Nilai memakai rate rata-rata bergerak; jurnal D beban dari Item Default (mis. 5210) / K 1150. Contoh: 5 BTL pembersih @ Rp 12.000 di Project A1 (GYM) → Rp 60.000. Barang pinjaman yang rusak di `A1-PINJAMAN` dicatat dengan cara yang sama, alasan "Rusak".
   3a. **Bagi ke unit** (project properti, Admin Logistik): buka baris pemakaian, klik **Bagi ke unit**, isi qty per unit atau pilih **Kawasan** untuk jalan, saluran, dan fasilitas bersama. Contoh: semen 100 sak dibagi 60 ke A1 dan 40 ke A2. Untuk pasir dan bahan curah, isi taksiran. Boleh menyusul, tetapi selesaikan sebelum tutup buku (CL-13). Salah unit: ubah pembagiannya dan isi alasan, jangan membatalkan dokumen stok (DOC-25 K44).
4. **Transfer gudang, project sama** (mis. `C1A-UTAMA` → `C1A-KANTIN`): hanya buku stok; jurnal dibentuk hanya bila akun persediaan kedua gudang berbeda.
5. **Transfer project dalam PT** (gudang sama atau berbeda): isi project asal dan tujuan. Jurnal project asal D 1190 / K 1150, project tujuan D 1150 / K 1190, sehingga seimbang per project.
6. **Transfer antar-PT** (P1, Kepala Gudang): isi PT tujuan, gudang tujuan (mis. `C1B-UTAMA`), dan project tujuan. Saat submit, sistem membentuk pasangan pengiriman di PT asal dan penerimaan di PT tujuan senilai harga pokok: PT asal D 1130 / K 1150, PT tujuan D 1150 / K 2140. Pasangan diposting otomatis tanpa persetujuan PT tujuan dan tampil di buku PT tujuan (D-ORG-18).
7. Klik **Submit**, lalu periksa **Kartu Stok** (SCR-55): mutasi, saldo setelah transaksi, dan tautan voucher tampil.
8. **Tanggal mundur:** lebih dari CFG-ST07 (7 hari) memerlukan `stock.backdate`. Sistem lalu menjalankan repost valuasi; pantau statusnya (Antre/Berjalan/Selesai/Gagal) di Laporan Stok. Repost gagal atau yang mengenai periode tertutup dilaporkan ke Controller.
9. **Koreksi:** dokumen Submitted tidak diedit. Klik **Cancel** (buku stok dan jurnal dibalik; pasangan antar-PT ikut dibalik) selama periode OPEN, lalu buat dokumen baru.

| Item | Isi |
|---|---|
| Kontrol | Stok tidak boleh negatif pada tanggal mana pun (CFG-ST02, OPS-VAL-017). Gudang harus node daun, aktif, dan mengizinkan project (OPS-VAL-028). Transfer tidak sah ditolak (OPS-VAL-029). Tanggal masa depan atau mundur tanpa hak ditolak (OPS-VAL-031). Gudang yang sedang dibekukan untuk opname menolak mutasi (OPS-VAL-032). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004). Buku stok dan voucher dibentuk dalam satu transaksi. |
| Hasil | Buku stok, nilai persediaan per project, dan GL 1150 selalu sama. |
| Referensi | FD-38, FD-40, FD-41, FD-30; SCR-53, SCR-55; FR-ST-001–FR-ST-008, FR-ST-011–FR-ST-014; FR-IN-001, FR-IN-004–FR-IN-006, FR-IN-009; BR-OPS-004, BR-OPS-018, BR-OPS-019, BR-OPS-021, BR-OPS-022; CFG-ST02, CFG-ST07; D-OPS-09, D-ORG-18; Process Flow §6C.5 |

**Masalah umum**

| Pesan | Tindakan |
|---|---|
| OPS-VAL-017 | Saldo tidak cukup pada tanggal posting atau tanggal sesudahnya. Periksa kartu stok per project. |
| OPS-VAL-029 | Gudang tujuan bukan milik PT tujuan, atau project belum ditugaskan ke PT tujuan (SOP-23). |
| OPS-VAL-031 | Tanggal lebih mundur dari CFG-ST07. Minta Kepala Gudang (`stock.backdate`). |
| OPS-VAL-037 / ACC-VAL-033 di sisi PT tujuan | Pasangan antar-PT gagal; seluruh transfer dibatalkan. Periksa penugasan project dan periode PT tujuan. |

## Opname dan penyesuaian stok

_SOP-32_

| Item | Isi |
|---|---|
| Tujuan | Mencocokkan stok fisik dengan buku stok, membukukan selisih dengan alasan dan persetujuan, memasukkan saldo awal stok saat cut-over, dan memastikan nilai persediaan sama dengan GL 1150. |
| Pelaksana | `STOCK_MANAGER` (jadwal, verifikasi hasil hitung tanpa posting); penghitung `STOCK_USER`; **Manager Accounting** (`ACCOUNTING_MANAGER`; persetujuan dan posting, diputuskan 16 Des 2026, DOC-25 §5 A10, TA-07b); `CONTROLLER` (persetujuan tambahan bila selisih melebihi CFG-ST08, DOC-25 K77; rekonsiliasi nilai persediaan vs GL) |
| Frekuensi/pemicu | Sesuai jadwal opname per gudang (frekuensi CFG-ST05 **(Perlu konfirmasi)**); saat cut-over; setiap tutup bulan untuk rekonsiliasi. |
| Prasyarat | Daftar barang per gudang; penghitung berbeda dari penyetuju; periode OPEN. |
| Menu | Inventory → Stock Reconciliation (SCR-54), Stock Reports & Valuation (SCR-55) |

**Langkah**

*A. Opname*

1. Kepala Gudang: **Stock Reconciliation → Baru**, tujuan **Opname**, pilih gudang (mis. `A1-UTAMA`), tanggal, dan jam. Aktifkan **Bekukan gudang** (P1) dan **hitung buta** bila diperlukan.
2. Cetak atau ekspor lembar hitung. Sistem menyimpan snapshot qty sistem pada jam opname.
3. Penghitung memasukkan qty fisik per barang (dan batch).
4. Sistem menghitung selisih qty dan nilai. Untuk setiap selisih, pilih **alasan** (hilang, rusak, kedaluwarsa, salah hitung).
5. Ajukan. Kepala gudang memverifikasi hasil hitung; Manager Accounting (bukan penghitung) menyetujui dan memposting; eskalasi ke Finance Controller bila selisih melebihi CFG-ST08, tanpa persetujuan Direksi (DOC-25 K77, K98). Nilainya diisi setelah opname pertama; selama kosong, cukup Manager Accounting (K93).
6. Setelah disetujui, sistem memposting: lebih D 1150 / K 5230; kurang D 5230 / K 1150 (atau akun alasan). Contoh: sistem 100, hitung 97 @ Rp 3.200 → D 5230 / K 1150 Rp 9.600. Pembekuan gudang dibuka.

*B. Saldo awal stok (cut-over)*

7. Pastikan impor saldo awal GL (SOP-09) **tidak** memuat akun 1150.
8. **Stock Reconciliation → Impor**, tujuan **Opening**; unggah template Workbook §3.19 per gudang (qty, rate, project, batch). Uji, perbaiki error, ajukan, lalu setujui oleh pengguna lain.
9. Sistem memposting D 1150 / K 3900 per project. Contoh: 120 baris `C1A-UTAMA` bernilai Rp 45.000.000 → saldo stok dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000.

*C. Rekonsiliasi persediaan vs GL*

10. Controller: jalankan **Nilai persediaan vs GL** (SCR-55) per PT, akun, dan project pada tanggal cut-over atau tutup bulan. Selisih harus 0. Setelah cut-over, saldo 3900 di Trial Balance harus 0.
11. Bila ada selisih, telusuri dokumen Draft, repost yang gagal, atau jurnal di luar dokumen stok ke akun 1150 sebelum tutup buku.

| Item | Isi |
|---|---|
| Kontrol | Alasan selisih wajib; gudang yang dibekukan menolak transaksi lain (OPS-VAL-032). Penghitung tidak dapat menyetujui (OPS-SOD-05, ACC-VAL-013). Opening hanya dapat dipakai sebelum ada mutasi lain untuk item dan gudang tersebut; saldo awal persediaan hanya lewat Stock Reconciliation (BR-OPS-028). |
| Hasil | Buku stok sesuai fisik; selisih terdokumentasi dengan alasan dan penyetuju; nilai persediaan = GL 1150 per PT dan project; 3900 nol setelah cut-over. |
| Referensi | FD-39, FD-40, FD-41, FD-13; SCR-54, SCR-55; FR-ST-009, FR-ST-010, FR-MD-006, FR-IN-008; BR-OPS-020, BR-OPS-028; CFG-ST05, CFG-ST08; RPT-OPS-03, RPT-OPS-16; Process Flow §6C.5; Workbook §3.19, §4.5 |

## Yang tidak diurus modul ini

| Hal | Modul |
|---|---|
| Pendaftaran barang, satuan, dan gudang | [Master data](../master-data/alur.md) |
| Penerimaan barang dari pemasok | [Pembelian](../pembelian/alur.md) |
| Pengiriman barang ke pelanggan dan retur | [Penjualan](../penjualan/alur.md), setelah go-live (DOC-25 K35) |
| Faktur dan pembayaran | [Faktur dan pembayaran](../faktur-pembayaran/alur.md) |
| Penutupan bulan | [Tutup buku](../tutup-buku/alur.md) |
| Opname progres pekerjaan kontraktor | [SPK dan pengeluaran](../spk-pengeluaran/alur.md) |
| Produksi dan perakitan barang | Di luar lingkup |
| Upah, kontraktor, dan alat yang dibagi ke unit | [SPK dan pengeluaran](../spk-pengeluaran/alur.md) |
| Posisi awal biaya tiap unit | [Tutup buku](../tutup-buku/alur.md) |
| Stok gym sampai ringkasan kasir harian siap | Sistem inventory GFC (DOC-25 K43) |

## Sumber

[DOC-11](../../panduan/SOP-dan-Panduan-Pengguna_DOC-11.md) SOP-31, SOP-32. Rancangan layarnya ada di [spesifikasi teknis](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/stok/spec.md).
