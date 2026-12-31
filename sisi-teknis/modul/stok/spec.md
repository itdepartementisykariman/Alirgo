# Stok, opname, dan valuasi (M13, M16)

| | |
|---|---|
| Status | **Sebagian.** Mutasi, valuasi, dan jurnal siap. Kolom pemeriksa opname, pembagian bahan ke unit, dan repost di periode tertutup belum lengkap. Lihat tabel kesiapan di bawah |
| Milestone | M13, M16. M13 butuh M3 (posting), M8 (kontrak integrasi), dan M12 (barang, gudang, akun default). M16 butuh M14 dan M7 (checklist tutup buku). M15 dibangun setelah go-live (DOC-25 K35), jadi uji yang memakai Delivery Note ikut mundur ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| Cakupan | FD-38, FD-39, FD-40, FD-41 |
| Kebutuhan | FR-ST-002 … (lihat tabel Kebutuhan) |
| Selesai bila | **M13:** Stock Entry dan transfer project menghasilkan SLE + voucher dalam satu transaksi. **Nilai persediaan (Σ SLE) = saldo GL 1150 per PT/project** (DR-OPS-019). Uji konkurensi 50 pengeluaran paralel atas saldo 10 lulus (NFR-OPS-01).<br>**M16:** **Opname disetujui oleh pengguna berbeda dari penghitung** (OPS-SOD-05) dan selisih ke 5230. Saldo awal stok tidak ganda dengan saldo awal GL (BR-OPS-028). **Repost mundur tanggal konsisten**: hasil repost = hasil posting ulang berurutan, voucher penyesuaian idempotent, rekonsiliasi FR-IN-008 = 0. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/stok) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Penerimaan lain, pemakaian, dan transfer dalam satu PT | Siap dibangun | Tanpa langkah persetujuan (OQ-WF-02 ditutup, DOC-25 K50). Cegah stok negatif ikut dibangun di sini ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| A. Bagi pemakaian bahan ke unit atau Kawasan (FR-ST-016) | **Sebagian** | Tabel dan aturannya ada. Belum tercantum di milestone mana pun dan butuh daftar unit ([terbuka 23](terbuka.md#2-ketergantungan-antar-milestone)) |
| A. Jenis pemakaian proyek properti (1461) | Siap dibangun | Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Accounting (DOC-25 K45, K98). Akunnya pengaturan di Stock Entry Type |
| A. Transfer antar-PT (P1) | **Ditahan** | Butuh Delivery Note, yang layarnya dibangun setelah go-live ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| B. Opname: jadwal, lembar hitung, dan selisih | **Sebagian** | Tabelnya belum memuat snapshot, penghitung, dan alasan per baris ([terbuka 11](terbuka.md#3-pertentangan-antar-dokumen), [terbuka 19](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| B. Verifikasi, persetujuan, dan posting opname serta Opening | **Sebagian** | Alur WFT-07 dan tabel `WORKFLOW_*` sudah ada (DOC-06 §5.4A). Kolom pemeriksa dan penyetuju di `STOCK_RECONCILIATION` belum ada ([terbuka 19](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Valuasi rata-rata bergerak, kartu stok, dan saldo stok | Siap dibangun | Kunci item + gudang + project seragam di semua dokumen |
| C. Repost transaksi mundur tanggal | **Sebagian** | Perlakuan periode tertutup belum jelas ([terbuka 20](terbuka.md#4-yang-belum-ada-di-dokumen)) |
| C. Laporan nilai persediaan vs GL | Siap dibangun | Dibutuhkan sejak M13 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| D. Integrasi dokumen operasional ke GL | Siap dibangun | M13 mengerjakan jalur posting dan jurnal Stock Entry. Jurnal tiap dokumen lain ikut modul dokumennya |
| Stok gym | Tidak dibangun untuk go-live | Tetap di sistem GFC sampai ringkasan kasir harian siap (DOC-25 K43, [terbuka 24](terbuka.md#2-ketergantungan-antar-milestone)) |

**Di luar modul ini:** master barang, gudang, dan alasan penyesuaian (M12, [master-data](../master-data/spec.md)); Purchase Receipt dan Material Request (M14, [pembelian](../pembelian/spec.md)); Delivery Note dan retur jual (M15, setelah go-live, [penjualan](../penjualan/spec.md)); pembagian upah, kontraktor, dan alat ke unit ([spk-pengeluaran](../spk-pengeluaran/spec.md)); biaya awal unit saat cut-over (FR-MD-010, [tutup-buku](../tutup-buku/spec.md)); daftar unit ([penjualan-unit](../penjualan-unit/spec.md)); jurnal antar-PT berpasangan (FD-30, [voucher](../voucher/spec.md)); kontrak integrasi dan monitornya (M8, [integrasi](../integrasi/spec.md)); checklist tutup buku (M7, [tutup-buku](../tutup-buku/spec.md)); opname progres SPK (M17, [spk-pengeluaran](../spk-pengeluaran/spec.md)), yang bukan opname stok.

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-ST-002 | P0 | Setiap mutasi menghasilkan STOCK_LEDGER_ENTRY append-only (item, gudang, project, batch, qty, rate masuk/keluar, nilai, saldo qty dan nilai setelah transaksi, dokumen sumber) dan memperbarui STOCK_BALANCE secara atomik. |
| FR-ST-003 | P0 | STOCK_ENTRY Penerimaan Lain (Material Receipt) dengan alasan dan akun lawan dari STOCK_ENTRY_TYPE. |
| FR-ST-004 | P0 | Stock Entry Pemakaian (Material Issue) untuk operasional: akun beban dari Item Default/Stock Entry Type, project dari header, nilai rate rata-rata bergerak (setara Pemakaian Barang GFC). |
| FR-ST-005 | P0 | Transfer intra-PT dalam project yang sama: hanya buku stok; jurnal dibentuk hanya bila akun persediaan gudang asal dan tujuan berbeda. |
| FR-ST-006 | P0 | Transfer intra-PT beda project (termasuk **transfer project dalam gudang yang sama**, karena saldo dipisah per project, BR-OPS-004) memakai 1190 agar seimbang per project (BR-017). |
| FR-ST-007 | P1 | Transfer antar-PT berpasangan (D-OPS-09): Stock Entry Type "Transfer antar-PT" adalah pintasan UI yang membentuk pasangan Delivery Note di PT asal dan Purchase Receipt di PT tujuan dalam satu transaksi (QD-OPS-04, DOC-20 DR-OPS-023), senilai harga pokok, jurnal 1130/2140 lewat FD-30, diposting otomatis tanpa persetujuan PT tujuan (D-ORG-18); pembatalan membalik keduanya. [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-ST-008 | P2 | Transfer dua langkah lewat gudang transit (kirim, lalu terima) untuk jarak jauh. [⚠6](terbuka.md#2-ketergantungan-antar-milestone) [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-ST-009 | P0 | STOCK_RECONCILIATION (opname): snapshot qty sistem, input qty hitung, selisih qty/nilai, alasan (STOCK_ADJUSTMENT_REASON) wajib bila ada selisih, persetujuan `stock_reconciliation.approve` oleh selain penghitung (OPS-SOD-05). **Diputuskan 16 Des 2026:** penghitung = petugas gudang, verifikasi hitung = kepala gudang (tanpa posting), penyetuju dan posting = **Manager Accounting**; role `ACCOUNTING_MANAGER` (`stock_reconciliation.approve`), verifikasi kepala gudang `stock_reconciliation.verify` (DOC-25 TA-07b, DOC-24 WFT-07). |
| FR-ST-010 | P1 | Pembekuan gudang selama opname (CFG-ST05), lembar hitung (cetak/ekspor), hitung buta (qty sistem disembunyikan dari penghitung). |
| FR-ST-011 | P0 | Pencegahan stok negatif (CFG-ST02 = Tidak) pada tanggal posting dan pada setiap tanggal sesudahnya (transaksi mundur tanggal tidak boleh membuat saldo masa depan negatif). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-ST-012 | P1 | Batch dan kedaluwarsa (BATCH, MD-070): wajib untuk barang ber-batch; peringatan/blokir kedaluwarsa (CFG-ST06). [⚠6](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-ST-013 | P1 | Pesan ulang otomatis (ITEM_REORDER) membentuk MR Draft per gudang (§5.7). [⚠6](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-ST-014 | P1 | Gudang barang pinjaman (handuk, kunci loker) sebagai gudang khusus; pemakaian/kerusakan lewat Stock Entry. [⚠6](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-ST-015 | P2 | Nomor seri (SERIAL_NO) untuk barang bernilai: qty per serial = 1, status dan lokasi terkini. [⚠6](terbuka.md#2-ketergantungan-antar-milestone) [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-ST-016 | P0 | Pembagian pemakaian bahan bangunan ke unit (28 Des 2026, DOC-25 K44). Setiap baris Stock Entry Pemakaian pada project properti dibagi ke satu atau beberapa PROPERTY_UNIT, atau ke Kawasan, dalam STOCK_ENTRY_ITEM_ALLOCATION: qty, pengisi, waktu, dan alasan bila diubah. Nilainya dihitung dari nilai buku stok, tidak diketik. Boleh diisi setelah dokumen Submitted, dan perubahannya tidak menyentuh stok maupun jurnal. Unit pada Purchase Receipt hanya rencana dan menjadi isian awal pembagian. Barang yang langsung dipakai dapat diterima dan dicatat pemakaiannya dalam satu langkah; dokumennya tetap dua. [⚠23](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-MD-006 | P0 | Saldo awal stok diimpor sebagai STOCK_RECONCILIATION jenis Opening per gudang (qty, nilai/rate, batch), membentuk jurnal D 1150 / K 3900 Saldo awal sementara (FD-13 R-13.3; 3900 wajib nol setelah cut-over). Akun 1150 tidak boleh diisi lewat impor saldo awal GL agar tidak ganda (BR-OPS-028). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-IN-001 | P0 | Valuasi rata-rata bergerak per kunci valuasi (BR-OPS-004): rate baru = (nilai lama + nilai masuk) / (qty lama + qty masuk); pengeluaran memakai rate berjalan. |
| FR-IN-002 | P1 | FIFO per barang (D-OPS-04) memakai STOCK_VALUATION_LAYER; metode dikunci setelah transaksi pertama (OPS-VAL-003). |
| FR-IN-003 | P0 | HPP dibentuk saat DN (atau SI update stok) pada rate valuasi; nilai HPP tersimpan di DELIVERY_NOTE_ITEM dan SLE untuk laba kotor. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-IN-004 | P0 | Persediaan perpetual: setiap SLE bernilai membentuk jurnal lewat FD-17 dalam transaksi DB yang sama; bila Accounting menolak, dokumen tetap Draft dan pesan ACC-VAL ditampilkan (OPS-VAL-037). |
| FR-IN-005 | P0 | Penentuan akun persediaan bertingkat: gudang → Item Group default (PT) → default PT; akun HPP/beban dari Item Default → Item Group → default PT. |
| FR-IN-006 | P0 | Repost untuk transaksi mundur tanggal: valuasi SLE setelah tanggal tersebut dihitung ulang secara asinkron; selisih nilai dokumen terdampak dibukukan sebagai jurnal penyesuaian baru (GL append-only), tidak melewati periode tertutup. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| FR-IN-007 | P1 | Selisih harga PI vs PR (dalam toleransi CFG-PU06): menyesuaikan nilai persediaan bila barang masih ada, sisanya ke 5120 (pola ERPNext; OQ-OPS-16 ditutup 7 Des 2026). |
| FR-IN-008 | P0 | Rekonsiliasi nilai persediaan vs GL per PT, akun, dan project; selisih ditandai dan menjadi item checklist tutup buku. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-IN-009 | P0 | Kartu stok (Stock Ledger) dan saldo stok per gudang/PT/project/item dengan drill-down ke dokumen sumber dan voucher. [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| FR-IN-010 | P1 | Laba kotor per barang, pelanggan, project, dan PT (pendapatan SI − HPP DN, setelah retur). |
| FR-IN-011 | P1 | Umur stok dan barang lambat bergerak berdasarkan tanggal masuk (layer/batch). |
| FR-IN-012 | P0 | Presisi: qty mengikuti UOM (`must_be_whole_number`), nilai decimal(24,6), pembulatan lewat library bersama (aturan emas no. 4–5). |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-48 | Delivery Note | Surat Jalan | Sales › Delivery Note | FD-35, FD-38 |
| SCR-51 | Purchase Receipt | Penerimaan Barang | Purchasing › Purchase Receipt | FD-36, FD-38 |
| SCR-53 | Stock Entry | Mutasi Stok | Inventory › Stock Entry | FD-38 |
| SCR-54 | Stock Reconciliation | Stok Opname | Inventory › Stock Reconciliation | FD-39 |
| SCR-55 | Stock Reports & Valuation | Laporan Stok & Valuasi | Inventory › Stock Reports & Valuation | FD-40, FD-41 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `stock_entry.create` | Membuat Stock Entry intra-PT, termasuk transfer project | `STOCK_USER`, `STOCK_MANAGER` |
| `stock_entry.submit` | Submit Stock Entry intra-PT, termasuk transfer project | `STOCK_USER`, `STOCK_MANAGER` |
| `stock_entry.allocate_unit` | Membagi pemakaian bahan bangunan ke unit properti atau Kawasan, tanpa mengubah stok (DOC-25 K44) | `LOGISTICS_ADMIN` |
| `stock_transfer.intercompany` | Submit transfer barang antar-PT | `STOCK_MANAGER` |
| `stock_reconciliation.create` | Input hitung opname | `STOCK_USER`, `STOCK_MANAGER` [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| `stock_reconciliation.verify` | Verifikasi hitung (kepala gudang, tanpa posting) | `STOCK_MANAGER` |
| `stock_reconciliation.approve` | Menyetujui dan memposting opname | `ACCOUNTING_MANAGER`; `CONTROLLER` hanya untuk tingkat tambahan di atas CFG-ST08 (DOC-25 K77) |
| `stock.backdate` | Submit transaksi stok lebih mundur dari CFG-ST07 | `STOCK_MANAGER` |
| `stock.repost` | Menjalankan ulang repost valuasi secara manual | `STOCK_MANAGER` |
| `report.view` | Menjalankan laporan dan drill-down | `FIN_ADMIN`, `ACCOUNTANT`, `APPROVER`, `CONTROLLER`, `AUDITOR`, `GROUP_TREASURY`, `BU_HEAD`, `PROJECT_FINANCE`, `BU_APPROVER` |

Server memeriksa **permission**, bukan nama role.

---

## A. Mutasi stok (SCR-53)

_FD-38_

**Referensi:** FR-ST-001–FR-ST-008, FR-ST-011, FR-ST-014, FR-ST-016 (DOC-18 §6.4), DOC-18 §5.6, BR-OPS-004, BR-OPS-007, BR-OPS-018, BR-OPS-019, BR-OPS-021, D-OPS-09, D-ORG-18, FD-30. Acuan perilaku: ERPNext *Stock Entry* (Material Receipt, Material Issue, Material Transfer) dan *inter-company* Delivery Note ↔ Purchase Receipt.

**Tujuan:** mencatat mutasi stok di luar jual-beli (penerimaan lain, pemakaian, transfer antar-gudang, transfer antar-project, dan transfer antar-PT) sehingga buku stok per kunci item + gudang + project dan GL 1150 per project selalu sama.

**Layar dan aktor:** SCR-53 Stock Entry. `STOCK_USER` membuat dan men-submit (`stock_entry.create`, `stock_entry.submit`); transfer antar-PT butuh `stock_transfer.intercompany` (default `STOCK_MANAGER`); tanggal mundur melebihi CFG-ST07 butuh `stock.backdate`.

**Field utama:** Stock Entry Type (menentukan arah dan akun lawan), PT, tanggal posting, project asal dan project tujuan, gudang asal dan gudang tujuan, PT tujuan dan project tujuan (khusus antar-PT), alasan (STOCK_ADJUSTMENT_REASON bila jenis mewajibkan), baris item (qty, UOM, batch/serial; rate terisi otomatis dari valuasi kecuali penerimaan lain).

**Jenis mutasi dan jurnal** (DOC-18 §8):

| Jenis | Perilaku stok | Jurnal |
|---|---|---|
| Penerimaan lain (Material Receipt) | Stok masuk pada rate yang diinput | D 1150 · K akun lawan Stock Entry Type (default 5230 dengan alasan) |
| Pemakaian (Material Issue) | Stok keluar pada rate rata-rata bergerak | D beban Item Default/Stock Entry Type (5210 operasional / 5110 proyek; 1461 pembangunan unit yang dijual, **Usulan** K45) · K 1150 |
| Transfer antar-gudang, project sama | Kunci gudang asal berkurang, gudang tujuan bertambah | Tidak ada, kecuali akun persediaan gudang berbeda: D 1150 (tujuan) · K 1150 (asal) |
| Transfer antar-project (boleh dalam gudang yang sama) | Kunci project asal berkurang, project tujuan bertambah | Project asal D 1190 · K 1150; project tujuan D 1150 · K 1190 |
| Transfer antar-PT (P1, pintasan) | Membentuk pasangan DN di PT asal dan PR di PT tujuan | PT asal D 1130 (PT lawan) · K 1150; PT tujuan D 1150 · K 2140 (PT lawan), lewat FD-30 |

**Contoh transfer project:** 20 BTL `MNM-0001` @ Rp 3.200 dari project C1 ke project C2 di gudang `C1A-UTAMA` PT C1a → saldo kunci (MNM-0001, C1A-UTAMA, C1) −20 dan (MNM-0001, C1A-UTAMA, C2) +20; voucher project C1 D 1190 / K 1150 Rp 64.000, project C2 D 1150 / K 1190 Rp 64.000.

**Contoh transfer antar-PT:** 10 PCS @ Rp 50.000 dari `C1A-UTAMA` (PT C1a, project C1) ke `C1B-UTAMA` (PT C1b, project C1) → DN di PT C1a: D 1130 (PT lawan C1b) / K 1150 Rp 500.000; PR di PT C1b: D 1150 / K 2140 (PT lawan C1a) Rp 500.000; kedua dokumen dan voucher bertaut.

| ID | Aturan |
|---|---|
| R-38.1 | Stock Entry hanya untuk mutasi di dalam satu PT. Gudang asal dan tujuan harus milik PT dokumen; gudang asal ≠ tujuan kecuali transfer antar-project (OPS-VAL-029, OPS-VAL-007). Gudang harus node daun, aktif, dan mengizinkan project terkait (OPS-VAL-028). |
| R-38.2 | Penerimaan lain dan pemakaian wajib alasan bila Stock Entry Type mewajibkan (`require_reason`); akun lawan diambil dari Stock Entry Type, alasan, atau Item Default (OPS-VAL-033 bila tidak ditemukan). |
| R-38.3 | Transfer antar-gudang dalam project yang sama hanya membentuk dua SLE; voucher dibentuk hanya bila akun persediaan gudang asal dan tujuan berbeda (FR-ST-005). |
| R-38.4 | Transfer antar-project dalam satu PT (termasuk dalam gudang yang sama) memakai 1190 Rekening antar-project agar voucher seimbang per project (BR-OPS-018, BR-017, ACC-VAL-034). Project tujuan harus ditugaskan ke PT pada tanggal posting (ACC-VAL-033). Saldo 1190 nol di tingkat PT. |
| R-38.5 | Transfer antar-PT memakai Stock Entry Type "Transfer antar-PT" sebagai **pintasan UI**: saat submit sistem membentuk pasangan Delivery Note di PT asal dan Purchase Receipt di PT tujuan dalam satu transaksi, senilai harga pokok (rate valuasi PT asal), tanpa dokumen Stock Entry lintas PT (D-OPS-09). Stock Entry biasa yang memilih gudang atau PT lain ditolak (OPS-VAL-029). [⚠4](terbuka.md#2-ketergantungan-antar-milestone) |
| R-38.6 | Pada transfer antar-PT, gudang tujuan harus milik PT tujuan dan project tujuan ditugaskan ke PT tujuan (OPS-VAL-029). Pasangan voucher 1130/2140 diposting otomatis tanpa approval PT tujuan, tetap tampil di buku PT tujuan, dan dibatalkan berpasangan (D-ORG-18, R-30.2, R-30.3). Kegagalan salah satu sisi membatalkan seluruh transaksi. |
| R-38.7 | Stok negatif ditolak bila CFG-ST02 = Tidak (default), baik pada tanggal posting maupun pada tanggal sesudahnya akibat transaksi mundur (BR-OPS-007, OPS-VAL-017). |
| R-38.8 | Tanggal posting di masa depan ditolak; mundur lebih dari CFG-ST07 hari (default 7) butuh `stock.backdate` (BR-OPS-021, OPS-VAL-031). Transaksi mundur memicu repost (FD-40). |
| R-38.9 | Gudang yang sedang dibekukan karena opname menolak Stock Entry (CFG-ST05, OPS-VAL-032). |
| R-38.10 | Gudang barang pinjaman (mis. `A1-PINJAMAN`) diperlakukan sebagai gudang biasa; kerusakan atau kehilangan dicatat sebagai Stock Entry Pemakaian dengan alasan (FR-ST-014). Transfer dua langkah lewat gudang transit di luar baseline (FR-ST-008, P2). |
| R-38.11 | Cancel membuat SLE pembalik dan reversal voucher (termasuk pasangan antar-PT) hanya dalam periode terbuka (BR-OPS-013, OPS-VAL-026). |
| R-38.12 | Baris Pemakaian di project properti punya tombol **Bagi ke unit** (`stock_entry.allocate_unit`, default `LOGISTICS_ADMIN`). Layar menampilkan qty baris, qty yang belum dibagi, dan pilihan unit atau Kawasan. Isian awal diambil dari rencana unit di Purchase Receipt bila ada. Pembagian boleh dilakukan setelah Submitted dan tidak mengubah stok maupun voucher (FR-ST-016, OPS-VAL-048). |
| R-38.13 | Mengubah pembagian wajib alasan; pembagian lama tetap terlihat di riwayat. Daftar "belum dibagi" tersedia per project dan dipakai CL-13. |
| R-38.14 | **Terima lalu langsung pakai:** pengguna yang memegang hak penerimaan dan pemakaian dapat membuat Purchase Receipt dan Stock Entry Pemakaian dalam satu langkah. Keduanya tetap dokumen terpisah. |
| R-38.15 | **Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Accounting (DOC-25 K45, K98):** Stock Entry Type memisahkan *Pemakaian proyek properti* (akun lawan 1461) dan *Pemakaian operasional* (5210). Di project properti jenis pertama terisi otomatis; menggantinya memunculkan peringatan. Akun Stock Entry Type didahulukan daripada Item Default (R-38.2), sehingga barang yang sama dapat masuk persediaan atau beban menurut pemakaiannya. |

**Validasi:** OPS-VAL-007, 015–017, 028–033, 037; ACC-VAL-033, ACC-VAL-034.

**Kriteria penerimaan (contoh):** Given saldo 10 pada 5 Des dan DN 8 pada 6 Des, when Stock Entry pemakaian 5 bertanggal 4 Des di-submit, then ditolak OPS-VAL-017 karena saldo 6 Des menjadi −3. Given Stock Entry Material Transfer PT C1a memilih gudang tujuan `C1B-UTAMA`, then ditolak OPS-VAL-029 dengan saran memakai jenis "Transfer antar-PT".

## B. Opname dan saldo awal stok (SCR-54)

_FD-39_

**Referensi:** FR-ST-009, FR-ST-010 (DOC-18 §6.4), FR-MD-006, DOC-18 §5.6, BR-OPS-020, BR-OPS-028, OPS-SOD-05, FD-13 (R-13.3), DOC-19 §9 urutan 8. Acuan perilaku: ERPNext *Stock Reconciliation* (Opname dan Opening Stock).

**Tujuan:** menyamakan buku stok dengan hitung fisik secara terkendali, dan memasukkan saldo awal persediaan saat cut-over tanpa menggandakan saldo GL 1150.

**Layar dan aktor:** SCR-54 Stock Reconciliation dengan dua jenis: **Opname** dan **Opening** (saldo awal). `STOCK_MANAGER` menjadwalkan opname; `STOCK_USER` menginput hitung (`stock_reconciliation.create`); `STOCK_MANAGER` memverifikasi hasil hitung tanpa posting (`stock_reconciliation.verify`); `ACCOUNTING_MANAGER` (Manager Accounting) menyetujui dan memposting (`stock_reconciliation.approve`) (16 Des 2026, DOC-25 TA-07b).

**Field utama:** jenis, PT, gudang, project, tanggal dan jam snapshot, opsi pembekuan dan hitung buta, baris item (qty sistem, qty hitung, selisih qty, rate, selisih nilai, batch, alasan). Jenis Opening: qty, nilai/rate, dan batch per baris. Aksi: Cetak/ekspor lembar hitung, Ajukan, Setujui, Tolak (alasan wajib).

**Alur opname:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Stock Manager membuat opname per gudang dan project dengan tanggal/jam. Bila pembekuan aktif (CFG-ST05), transaksi stok lain ke gudang tersebut ditolak sampai opname selesai atau dibatalkan. [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| 2 | Sistem menyimpan snapshot qty sistem pada jam opname; lembar hitung dapat dicetak atau diekspor. Pada hitung buta, qty sistem disembunyikan dari penghitung. |
| 3 | Penghitung memasukkan qty fisik; sistem menghitung selisih qty dan nilai (rate valuasi berjalan). Baris dengan selisih wajib diberi alasan. |
| 4 | Penyetuju selain penghitung menyetujui; saat disetujui SLE dan voucher dibentuk (FD-41) dan pembekuan gudang dibuka. |

**Alur saldo awal (cut-over):** Stock Reconciliation jenis Opening per gudang dan project diimpor atau diinput dari hasil opname cut-over, disetujui, lalu membentuk saldo kunci item + gudang + project dan voucher D 1150 / K 3900. Saldo 3900 dinolkan bersama saldo awal GL (FD-13) sehingga wajib nol setelah cut-over.

**Jurnal GL** (DOC-18 §8):

| Kejadian | Jurnal |
|---|---|
| Opname, qty hitung lebih | D 1150 · K 5230 (atau akun STOCK_ADJUSTMENT_REASON) |
| Opname, qty hitung kurang | D 5230 (atau akun alasan) · K 1150 |
| Opening disetujui | D 1150 · K 3900 Saldo awal sementara |

**Contoh:** opname `C1A-UTAMA` project C1: sistem 100 BTL, hitung 97 BTL @ Rp 3.200, alasan "Hilang" → D 5230 / K 1150 Rp 9.600. Opening `C1A-UTAMA` 120 baris total Rp 45.000.000 → STOCK_BALANCE dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000.

| ID | Aturan |
|---|---|
| R-39.1 | Verifikator (`stock_reconciliation.verify`) dan penyetuju (`stock_reconciliation.approve`) opname harus orang berbeda, dan keduanya bukan penghitung (OPS-SOD-05, ACC-VAL-013). Membuat jadwal opname tidak dihitung sebagai menghitung (**Usulan**, Perlu konfirmasi System Analyst). |
| R-39.2 | Baris dengan selisih qty wajib memilih alasan dari STOCK_ADJUSTMENT_REASON; qty hitung ≥ 0 (OPS-VAL-032). [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| R-39.3 | Selisih dibukukan ke 5230 Selisih dan penyesuaian persediaan, atau ke akun yang terkait alasan bila diatur (BR-OPS-020). Nilai selisih memakai rate valuasi kunci item + gudang + project pada jam snapshot. |
| R-39.4 | Selama gudang dibekukan (CFG-ST05), DN, PR, Stock Entry, dan dokumen stok lain ke gudang tersebut ditolak (OPS-VAL-032). Pembekuan dibuka otomatis saat opname disetujui atau dibatalkan. |
| R-39.5 | **Asumsi (perlu konfirmasi Stock Manager):** bila pembekuan tidak aktif, transaksi stok yang tercatat setelah jam snapshot tetapi sebelum persetujuan diperhitungkan sistem (selisih dihitung terhadap qty pada jam snapshot) agar selisih tidak ganda. [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-39.6 | Ambang nilai selisih yang butuh persetujuan tambahan (CFG-ST08) dikosongkan dulu dan diisi setelah opname pertama (K98); selama kosong, cukup satu penyetuju. Tingkat tambahan itu disetujui `CONTROLLER` (30 Des 2026, DOC-25 K77; tanpa Direksi, K98), yang memegang `stock_reconciliation.approve` hanya untuk itu. **Diputuskan 16 Des 2026:** penyetuju tingkat pertama = **Manager Accounting**; kepala gudang (`STOCK_MANAGER`) memverifikasi hitung tanpa posting; CFG-ST08 menjadi ambang eskalasi. Role = `ACCOUNTING_MANAGER`; kepala gudang memegang `stock_reconciliation.verify` (DOC-25 TA-07b, DOC-24 WFT-07). |
| R-39.7 | Saldo awal persediaan hanya lewat Stock Reconciliation jenis Opening dengan jurnal D 1150 / K 3900; impor saldo awal GL (FD-13) tidak boleh memuat akun 1150 (BR-OPS-028). Saldo 3900 wajib nol setelah cut-over dan diperiksa CL-05 pada tutup periode pertama (peringatan, tidak menahan; CFG-I05, masih rekomendasi). |
| R-39.8 | **Asumsi:** Opening hanya diizinkan untuk kunci item + gudang + project yang belum memiliki transaksi stok; koreksi setelah ada transaksi memakai opname biasa. [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-39.9 | Opname yang sudah disetujui tidak dapat diubah (OPS-VAL-027); koreksi lewat opname baru atau Cancel dalam periode terbuka (BR-OPS-013). |

**Validasi:** OPS-VAL-015, 016, 027, 028, 030–033, 037; ACC-VAL-013, ACC-VAL-022.

**Kriteria penerimaan (contoh):** Given penghitung X membuat opname, when X menyetujuinya, then ditolak ACC-VAL-013. Given gudang `A1-UTAMA` dibekukan, when DN ke gudang itu di-submit, then ditolak OPS-VAL-032.

## C. Valuasi, repost, dan laporan inventory (SCR-55)

_FD-40_

**Referensi:** FR-IN-001–FR-IN-012 (DOC-18 §6.5), FR-ST-002, FR-ST-012, FR-ST-015, DOC-18 §12 (RPT-OPS-01–18), BR-OPS-004, BR-OPS-005, BR-OPS-021, BR-OPS-022, D-OPS-04, DOC-20 SA-19 (STOCK_LEDGER_ENTRY, STOCK_BALANCE, STOCK_VALUATION_LAYER, STOCK_REPOST_REQUEST). Acuan perilaku: ERPNext *Moving Average*, *Repost Item Valuation*, *Stock Ledger*, *Stock Balance*.

**Tujuan:** menghitung nilai persediaan dan HPP secara konsisten per kunci item + gudang + project, menjaga nilai buku stok tetap sama dengan GL 1150 walau ada transaksi mundur tanggal, dan menyediakan laporan stok yang dapat ditelusuri ke dokumen dan voucher.

**Layar dan aktor:** SCR-55 Stock Reports & Valuation (Stock Ledger, Stock Balance, Nilai persediaan vs GL, dan laporan RPT-OPS lain) dengan `report.view` scope Company atau ORG_UNIT; daftar permintaan repost dan tombol repost manual dengan `stock.repost` (default `STOCK_MANAGER`); `CONTROLLER` meninjau rekonsiliasi persediaan vs GL.

**Valuasi:**

| Metode | Perhitungan | Kapan dipakai |
|---|---|---|
| Rata-rata bergerak (default, CFG-ST01) | Rate baru = (nilai lama + nilai masuk) / (qty lama + qty masuk); pengeluaran memakai rate berjalan kunci | Semua barang STOCK kecuali dipilih FIFO |
| FIFO (P1, per item) | Pengeluaran mengambil lapisan STOCK_VALUATION_LAYER tertua lebih dulu | Item yang memilih FIFO sebelum transaksi pertama |

Contoh rata-rata bergerak: saldo (MNM-0001, C1A-UTAMA, C1) 100 @ Rp 3.000; masuk 50 @ Rp 3.600 → rate Rp 3.200; DN 60 BTL bernilai Rp 192.000. Contoh FIFO: lapisan 100 @ 3.000 dan 50 @ 3.600, keluar 120 → HPP 100 × 3.000 + 20 × 3.600 = Rp 372.000.

**Alur repost (transaksi mundur tanggal):**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Dokumen stok bertanggal sebelum SLE terakhir kunci terkait di-submit (dengan `stock.backdate` bila melebihi CFG-ST07). Sistem menyimpan SLE baru dan membuat STOCK_REPOST_REQUEST berstatus Antre untuk kunci dan tanggal tersebut. |
| 2 | Job asinkron menghitung ulang rate dan nilai seluruh SLE kunci tersebut sejak tanggal transaksi. |
| 3 | Untuk setiap dokumen terdampak yang nilainya berubah, sistem membentuk **voucher penyesuaian baru** sebesar selisih (D/K 5120, beban, atau 5230 · K/D 1150) dengan rujukan dokumen asal; voucher lama tidak diubah. |
| 4 | Status permintaan menjadi Selesai; bila mengenai periode tertutup, repost dihentikan dengan status Gagal dan Controller diberi notifikasi. |

**Laporan (SCR-55):**

| Laporan | Isi | Prioritas |
|---|---|---|
| Stock Ledger (RPT-OPS-01) | Mutasi per item/gudang/project/batch dengan saldo berjalan; drill-down ke dokumen sumber dan voucher | P0 |
| Stock Balance (RPT-OPS-02) | Qty dan nilai per item × gudang × PT × project pada tanggal | P0 |
| Nilai persediaan vs GL (RPT-OPS-03) | Nilai SLE dibandingkan saldo GL 1150 per PT, akun, dan project; selisih ditandai merah | P0 |
| Diterima belum ditagih (RPT-OPS-08), Selisih opname (RPT-OPS-16), Pemakaian per project (RPT-OPS-17) | Sesuai DOC-18 §12 | P0 |
| Laba kotor (RPT-OPS-10), Umur stok (RPT-OPS-11), Batch kedaluwarsa (RPT-OPS-15), Persetujuan dan pengecualian (RPT-OPS-18) | Sesuai DOC-18 §12 | P1 |

| ID | Aturan |
|---|---|
| R-40.1 | Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004). Batch dan serial dilacak sebagai rincian di dalam kunci, bukan bagian kunci valuasi. |
| R-40.2 | Metode valuasi default rata-rata bergerak (CFG-ST01); FIFO dapat dipilih per item sebelum transaksi pertama dan setelah itu terkunci (D-OPS-04, OPS-VAL-003). |
| R-40.3 | Setiap mutasi menghasilkan STOCK_LEDGER_ENTRY append-only (qty, rate, nilai, saldo setelah transaksi, dokumen sumber) dan memperbarui STOCK_BALANCE secara atomik; pembatalan menambah baris pembalik, tidak menghapus baris asal (FR-ST-002). |
| R-40.4 | Akun persediaan ditentukan bertingkat: gudang → Item Group Default (PT) → default PT; akun HPP/beban: Item Default → Item Group Default → default PT (FR-IN-005, OPS-VAL-033). |
| R-40.5 | Qty mengikuti presisi UOM (`must_be_whole_number`, OPS-VAL-016); nilai disimpan decimal(24,6) dan dibulatkan lewat library pembulatan bersama; selisih pembulatan voucher ke 5240. |
| R-40.6 | Transaksi mundur tanggal memicu STOCK_REPOST_REQUEST asinkron. Repost tidak mengubah SLE nilai maupun voucher lama di GL; selisih dibukukan sebagai voucher penyesuaian baru (BR-OPS-022), bertanggal dokumen terdampak (**Asumsi**, perlu konfirmasi Controller). [⚠14](terbuka.md#3-pertentangan-antar-dokumen) [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-40.7 | Repost yang mengenai periode tertutup dihentikan dan dilaporkan ke Controller; koreksi dilakukan lewat penyesuaian di periode berjalan. Pemegang `stock.repost` dapat menjalankan ulang permintaan yang gagal setelah penyebabnya diperbaiki. [⚠20](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-40.8 | Selisih harga PI terhadap PR dalam toleransi CFG-PU06 menyesuaikan nilai persediaan sebanding barang yang masih ada; sisanya ke 5120 (FR-IN-007). |
| R-40.9 | Laporan Nilai persediaan vs GL per PT, akun, dan project harus bernilai selisih nol bila semua dokumen POSTED; selisih ≠ 0 menjadi item checklist tutup periode (FR-IN-008, FD-14). |
| R-40.10 | Semua laporan mengikuti scope pengguna (Company untuk transaksi, ORG_UNIT untuk baca; BR-019, BR-020), memakai node switcher §4.2, dan dapat diekspor (FD-16). Saldo Stock Balance harus sama dengan saldo akhir Stock Ledger untuk filter yang sama. |

**Validasi:** OPS-VAL-003, 016, 030, 031, 033; ACC-VAL-003 (repost ke periode tertutup).

**Kriteria penerimaan (contoh):** Given PR bertanggal 3 Des disisipkan setelah DN 5 Des, when repost selesai, then rate DN berubah, voucher penyesuaian D/K 5120 dan 1150 sebesar selisih diposting dengan rujukan DN, dan status repost Selesai. Given semua dokumen PT C1a POSTED per 31 Des, when Nilai persediaan vs GL dijalankan, then nilai SLE project C1 = saldo GL 1150 project C1.

## D. Integrasi dokumen operasional ke GL — persediaan perpetual (tanpa layar baru; monitor SCR-21, SCR-22)

_FD-41_

**Referensi:** FR-IN-004 (DOC-18 §6.5), DOC-18 §8 (matriks integrasi GL), BR-OPS-011–BR-OPS-013, BR-OPS-012, D-OPS-05, D-OPS-06, D-ORG-14, D-ORG-18, FD-11, FD-17, FD-18, FD-30, FD-33. Acuan perilaku: ERPNext *Perpetual Inventory*, Odoo *automated valuation*.

**Tujuan:** memastikan setiap dokumen operasional bernilai membentuk voucher GL yang benar, seimbang per project, dan idempotent dalam transaksi yang sama dengan buku stok, sehingga saldo persediaan, penampung 2150/2155, piutang, dan utang di GL selalu sama dengan modul operasional.

**Layar dan aktor:** tidak ada layar baru. Pratinjau jurnal tampil di tab "Jurnal" setiap dokumen (SCR-37–SCR-39, SCR-48, SCR-51–SCR-54) dan identik dengan hasil posting (koreksi K-06). Pesan integrasi dipantau di Integration Monitor (SCR-21) dan direkonsiliasi di SCR-22 oleh `CONTROLLER` (`integration.reconcile`, §3.3); posting berjalan sebagai proses sistem dengan pembuat voucher = pengguna yang men-submit/menyetujui dokumen. Parameter yang memengaruhi jurnal (CFG-PU08 dan CFG-ST04, serta CFG-SL07 setelah go-live) diatur di SCR-56 dan perubahannya disetujui `CONTROLLER` (R-34.18). CFG-ST03 adalah aturan tetap: persediaan selalu perpetual.

**Alur posting:**

| Langkah | Perilaku sistem |
|---|---|
| 1 | Pengguna men-submit (atau menyetujui, untuk Belanja Langsung dan Stock Reconciliation) dokumen bernilai GL. |
| 2 | Modul operasional menyusun payload FD-17: `source_system` = modul, `source_document_type/id` = dokumen, `idempotency_key` = `<document_type>:<document_id>:<EVENT>:<posting_version>` (mis. `DELIVERY_NOTE:<uuid>:SUBMIT:1`; R-41.1), `company_code` dan `dimensions.project` dari header dokumen, akun dari default bertingkat (FD-34 R-34.4). |
| 3 | Accounting memvalidasi seperti voucher manual (periode, akun, project, seimbang per project) dan memposting voucher tanpa approval FD-09. SLE, STOCK_BALANCE, dan voucher di-commit dalam satu transaksi DB. |
| 4 | Bila Accounting menolak, seluruh transaksi dibatalkan: dokumen tetap Draft, tidak ada SLE, dan kode ACC-VAL asal ditampilkan lewat OPS-VAL-037. |
| 5 | Cancel dokumen mengirim event CANCEL dan membentuk reversal penuh voucher asal (FD-11) bersama SLE pembalik. |

**Ringkasan dokumen → jurnal** (sumber lengkap DOC-18 §8; project = header dokumen kecuali disebut lain):

| Dokumen | Kapan | Jurnal | FD |
|---|---|---|---|
| Quotation, SO, MR, SQ, PO | — | Tidak ada jurnal | FD-35, FD-36 |
| Delivery Note | Submit | D 5120 · K 1150 | FD-35 |
| DN retur | Submit | D 1150 · K 5120 (rate DN asal, project DN asal) | FD-35 |
| Sales Invoice / SI retur | Submit | D 1120 · K 4130/4110 · K 2130 / kebalikannya | FD-33 |
| SI dengan update stok (CFG-SL07) | Submit | Pendapatan + HPP dalam satu voucher | FD-35 |
| Purchase Receipt STOCK | Submit | D 1150 · K 2150 | FD-36 |
| PR FIXED_ASSET ≥ CFG-ST04 | Submit | D 1210 · K 2155 | FD-36 |
| PR NON_STOCK / aset < ambang (CFG-PU08 = Ya) | Submit | D beban · K 2150 | FD-36 |
| PR retur | Submit | D 2150 · K 1150 (rate PR asal) | FD-36 |
| Purchase Invoice atas PR / tanpa PR / retur | Verifikasi-submit | D 2150 atau 2155 (atau beban) · D 1140 · K 2110; retur D 2110 · K 2150 · K 1140 | FD-33, FD-36 |
| PI Belanja Langsung | Disetujui | D 1150/beban · D 1140 · K 1111, K 2160, atau K 2110 (transfer) | FD-37 |
| Payment Entry terima / bayar / penggantian / uang muka | Submit + approval FD-09 | D 1112.nn · K 1120; D 2110 · K 1112.nn; D 2160 · K 1112.nn; uang muka pelanggan 2123 (dan 2130 bila PT PKP) / kontraktor 1161 | FD-33, FD-37 |
| Voucher Pengeluaran yang biayanya dibagi | Otorisasi terakhir | Ke PT lain: D 1130 · K biaya, dan D biaya · K 2140. Ke project lain: D 1190 · K biaya, dan D biaya · K 1190 | FD-43 |
| Stock Entry penerimaan lain / pemakaian | Submit | D 1150 · K akun lawan (default 5230); D beban · K 1150 | FD-38 |
| Transfer intra-PT beda project | Submit | Project asal D 1190 · K 1150; project tujuan D 1150 · K 1190 | FD-38 |
| Transfer antar-PT (pasangan DN ↔ PR) | Submit | PT asal D 1130 · K 1150; PT tujuan D 1150 · K 2140 | FD-38, FD-30 |
| Stock Reconciliation opname / Opening | Disetujui | ± 1150 lawan 5230 (atau akun alasan); D 1150 · K 3900 | FD-39 |
| Repost valuasi | Selesai repost | D/K 5120, beban, atau 5230 · K/D 1150 sebesar selisih | FD-40 |
| Selisih pembulatan | Posting dokumen mana pun | D/K 5240 | — |
| Pembatalan dokumen apa pun | Cancel | Reversal penuh voucher asal | FD-11 |

| ID | Aturan |
|---|---|
| R-41.1 | Setiap dokumen bernilai GL membentuk voucher lewat kontrak FD-17 (in-process dengan kontrak sama). `idempotency_key` berformat `<document_type>:<document_id>:<EVENT>:<posting_version>` (`document_id` = uuid, bukan nomor; disatukan 17 Des 2026 dengan DOC-20 DR-OPS-020); pengiriman ulang dengan key dan payload sama mengembalikan voucher yang sama dan tidak membentuk voucher ganda (R-17.1). |
| R-41.2 | Dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation, termasuk Belanja Langsung) memposting voucher otomatis tanpa approval voucher FD-09, karena persetujuan sudah terjadi di dokumen; Payment Entry tetap mengikuti aturan approval tipe voucher (BR-OPS-012). |
| R-41.3 | PT voucher = PT header dokumen; project setiap baris GL = project header, kecuali transfer antar-project (project asal dan tujuan) dan retur (project dokumen asal). Voucher wajib seimbang per project (BR-017, ACC-VAL-034); PT tampil sebagai dimensi laporan otomatis (D-ORG-17). |
| R-41.4 | Buku stok dan voucher dibentuk dalam satu transaksi DB; tidak ada SLE tanpa voucher atau voucher tanpa SLE untuk mutasi bernilai (BR-OPS-011). Penolakan Accounting membuat dokumen tetap Draft dengan kode ACC-VAL asal (OPS-VAL-037). |
| R-41.5 | Pembatalan tidak menghapus: Cancel membentuk SLE pembalik dan reversal penuh voucher asal tertaut dokumen asal, hanya bila periode terbuka dan tidak ada dokumen turunan aktif (BR-OPS-013, OPS-VAL-026). Bila periode asal tertutup, koreksi lewat retur atau penyesuaian di periode berjalan. |
| R-41.6 | Pasangan antar-PT (transfer barang D-OPS-09) membentuk dua voucher bertaut di PT asal dan PT tujuan, diposting otomatis tanpa approval PT tujuan, dan dibatalkan berpasangan (D-ORG-18, FD-30). |
| R-41.7 | Pratinjau jurnal di dokumen dihitung dengan logika yang sama dengan posting sehingga identik dengan voucher hasil posting (K-06). |
| R-41.8 | Selisih pembulatan saat membentuk voucher dibukukan ke 5240 (akun round-off Company) pada project header, lewat library pembulatan bersama. |
| R-41.9 | Voucher dari dokumen operasional bersifat read-only di SCR-12 dan menampilkan tautan ke dokumen sumber; koreksi hanya lewat dokumen sumber (cancel/retur/penyesuaian), bukan reversal voucher langsung (**Asumsi** turunan BR-OPS-013, perlu konfirmasi Finance). [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-41.10 | Rekonsiliasi SCR-22 membandingkan dokumen operasional Submitted dengan voucher POSTED per PT dan periode; laporan Nilai persediaan vs GL (FD-40) dan Diterima belum ditagih (RPT-OPS-08) menjadi item checklist tutup periode. |

**Validasi:** OPS-VAL-026, 033, 037; seluruh validasi voucher ACC-VAL (antara lain 003, 005, 033, 034, 039) diterapkan pada payload.

**Kriteria penerimaan (contoh):** Given periode Desember PT C1a ditutup, when DN bertanggal 5 Des di-submit, then ditolak dengan ACC-VAL-003 lewat OPS-VAL-037 dan tidak ada SLE tersimpan. Given DN `DN/2026/00012` sudah POSTED, when pesan SUBMIT dengan key `DELIVERY_NOTE:<uuid>:SUBMIT:1` dikirim ulang, then voucher yang sama dikembalikan tanpa voucher baru.

---

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-003 | Periode tertutup | "Periode {periode} sudah ditutup. Pilih tanggal di periode terbuka atau ajukan reopen." |
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." |
| ACC-VAL-033 | Project tidak ditugaskan ke PT pada tanggal posting | "Baris {n}: {project} tidak ditugaskan ke {PT} pada {tanggal}." |
| ACC-VAL-034 | Voucher tidak seimbang per project | "Project {project}: debit {x} dan kredit {y} tidak seimbang. Seimbangkan per project atau gunakan akun Rekening antar-project." |
| OPS-VAL-003 | Field terkunci (UOM stok, jenis barang, metode valuasi, batch/serial, PT gudang) tidak dapat diubah setelah ada transaksi | — |
| OPS-VAL-007 | Gudang, rekening, dan akun di satu dokumen harus milik PT dokumen (padanan ACC-VAL-039) | — |
| OPS-VAL-015 | Header wajib PT dan project; project ditugaskan ke PT pada tanggal dokumen (padanan ACC-VAL-033) | — |
| OPS-VAL-016 | Qty > 0, rate ≥ 0; UOM punya konversi ke UOM stok; qty bilangan bulat bila UOM `must_be_whole_number` | — |
| OPS-VAL-017 | Stok tidak cukup: qty keluar melebihi saldo kunci valuasi pada tanggal posting atau membuat saldo tanggal sesudahnya negatif (CFG-ST02) | — |
| OPS-VAL-020 | Qty tagih melebihi qty diterima belum ditagih, atau rate di luar toleransi CFG-PU06 | — |
| OPS-VAL-026 | Dokumen tidak dapat dibatalkan karena ada dokumen turunan aktif | — |
| OPS-VAL-027 | Dokumen Submitted/Cancelled tidak dapat diubah; gunakan Cancel + Amend atau dokumen retur | — |
| OPS-VAL-028 | Gudang bukan node daun, nonaktif, atau project dokumen tidak diizinkan di gudang (MD-086) | — |
| OPS-VAL-029 | Transfer tidak sah: gudang **dan** project asal = tujuan (gudang sama boleh bila project berbeda, FR-ST-006); transfer intra-PT dengan gudang PT lain; transfer antar-PT dengan gudang tujuan bukan milik PT tujuan atau project tidak ditugaskan ke PT tujuan | — |
| OPS-VAL-030 | Batch/serial wajib kosong, tidak dikenal, sudah terpakai, atau kedaluwarsa (blokir bila CFG-ST06) | — |
| OPS-VAL-031 | Tanggal posting stok di masa depan, atau mundur lebih dari CFG-ST07 hari tanpa `stock.backdate` | — |
| OPS-VAL-032 | Opname: alasan selisih wajib; gudang sedang dibekukan menolak transaksi lain; qty hitung ≥ 0 | — |
| OPS-VAL-033 | Akun persediaan, HPP, beban, pendapatan, atau penampung tidak ditemukan di semua tingkat default | — |
| OPS-VAL-037 | Posting GL ditolak Accounting; dokumen tetap Draft, kode ACC-VAL asal ditampilkan | — |
| OPS-VAL-048 | Jumlah qty pembagian melebihi qty pemakaian barisnya, unit bukan milik PT dan project pemakaian itu, atau alasan kosong saat pembagian diubah (28 Des 2026, DOC-25 K44) | — |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-MD-006a | FR-MD-006, P0 | Given 120 baris saldo gudang `C1A-UTAMA` bernilai total Rp 45.000.000, when disetujui, then STOCK_BALANCE dan GL 1150 PT C1a project C1 masing-masing Rp 45.000.000 dengan jurnal D 1150 / K 3900 Saldo awal sementara. |
| AC-MD-006b | FR-MD-006, P0 | Given impor saldo awal GL (FD-13) berisi akun 1150, when divalidasi, then baris itu ditolak (BR-OPS-028). |
| AC-ST-002a | FR-ST-002, P0 | Given DN 60 BTL di-submit, when kartu stok dibuka, then ada satu baris −60 dengan saldo qty dan nilai setelah transaksi untuk kunci item + gudang + project. |
| AC-ST-002b | FR-ST-002, P0 | Given DN itu dibatalkan, then ada baris pembalik +60 dan baris asal tetap ada; UPDATE/DELETE langsung ke STOCK_LEDGER_ENTRY ditolak (NFR-OPS-09). |
| AC-ST-003a | FR-ST-003, P0 | Given barang hibah 10 PCS @ Rp 20.000, when di-submit, then D 1150 / K akun lawan Stock Entry Type (default 5230) Rp 200.000. |
| AC-ST-003b | FR-ST-003, P0 | Given alasan kosong, when di-submit, then ditolak. |
| AC-ST-004a | FR-ST-004, P0 | Given 5 BTL pembersih @ Rp 12.000 dipakai di "Project A1 (GYM)", when di-submit, then D 5210 / K 1150 Rp 60.000 project A1. |
| AC-ST-004b | FR-ST-004, P0 | Given saldo kurang dari qty pemakaian, when di-submit, then ditolak (OPS-VAL-017). |
| AC-ST-005a | FR-ST-005, P0 | Given transfer 20 BTL `C1A-UTAMA` → `C1A-KANTIN`, keduanya akun 1150 dan project C1, when di-submit, then terbentuk dua SLE dan tidak ada voucher. |
| AC-ST-005b | FR-ST-005, P0 | Given akun persediaan kedua gudang berbeda, when di-submit, then voucher D akun tujuan / K akun asal terbentuk. |
| AC-ST-006a | FR-ST-006, P0 | Given transfer 20 BTL @ Rp 3.200 dari project C1 ke project C2 di PT C1a, when di-submit, then project C1 D 1190 / K 1150 Rp 64.000 dan project C2 D 1150 / K 1190 Rp 64.000. |
| AC-ST-006b | FR-ST-006, P0 | Given perpindahan project dalam gudang yang sama `C1A-UTAMA`, when di-submit sebagai Stock Entry transfer project, then saldo kunci (MNM-0001, C1A-UTAMA, C1) berkurang dan (MNM-0001, C1A-UTAMA, C2) bertambah dengan jurnal 1190 yang sama. |
| AC-ST-007a | FR-ST-007, P1 | Given 10 PCS @ Rp 50.000 dari `C1A-UTAMA` (PT C1a, project C1) ke `C1B-UTAMA` (PT C1b, project C1), when di-submit pemegang `stock_transfer.intercompany`, then PT C1a D 1130 (PT lawan C1b) / K 1150 Rp 500.000 dan PT C1b D 1150 / K 2140 (PT lawan C1a) Rp 500.000, kedua dokumen bertaut dalam satu transaksi tanpa persetujuan PT C1b (D-ORG-18, OQ-OPS-18). |
| AC-ST-007b | FR-ST-007, P1 | Given gudang tujuan bukan milik PT tujuan atau project tidak ditugaskan ke PT tujuan, then ditolak (OPS-VAL-029); given dokumen dibatalkan, then kedua sisi dibalik bersama. |
| AC-ST-009a | FR-ST-009, P0 | Given sistem 100, hitung 97 @ Rp 3.200, alasan "Hilang", when disetujui, then D 5230 / K 1150 Rp 9.600. |
| AC-ST-009b | FR-ST-009, P0 | Given selisih tanpa alasan, then ditolak (OPS-VAL-032); given penghitung menyetujui sendiri, then ditolak (ACC-VAL-013, OPS-SOD-05). [⚠11](terbuka.md#3-pertentangan-antar-dokumen) |
| AC-ST-009c (16 Des 2026) | FR-ST-009, P0 | Given hitung diajukan petugas gudang, when kepala gudang (`stock_reconciliation.verify`) memverifikasi, then status Pending Approval dan belum ada jurnal; when Manager Accounting (`ACCOUNTING_MANAGER`) menyetujui, then jurnal terposting; given selisih > CFG-ST08, then menunggu CONTROLLER (DOC-24 WFT-07, DOC-25 K77). |
| AC-ST-010a | FR-ST-010, P1 | Given gudang `A1-UTAMA` dibekukan (CFG-ST05), when DN ke gudang itu di-submit, then ditolak (OPS-VAL-032). |
| AC-ST-010b | FR-ST-010, P1 | Given hitung buta aktif, when penghitung membuka lembar hitung, then kolom qty sistem tidak tampil. |
| AC-ST-011a | FR-ST-011, P0 | Given saldo 10 pada 5 Des dan DN 8 pada 6 Des, when pemakaian 5 bertanggal 4 Des di-submit, then ditolak (OPS-VAL-017) karena saldo 6 Des menjadi −3. |
| AC-ST-011b | FR-ST-011, P0 | Given 50 DN paralel atas saldo 10, when diproses, then tepat 10 unit keluar dan sisanya ditolak (NFR-OPS-01). |
| AC-ST-012a | FR-ST-012, P1 | Given barang ber-batch, when PR tanpa nomor batch di-submit, then ditolak (OPS-VAL-030). |
| AC-ST-012b | FR-ST-012, P1 | Given batch kedaluwarsa dan CFG-ST06 = Peringatan, when dipakai, then dokumen diterima dengan peringatan. |
| AC-ST-013a | FR-ST-013, P1 | Given titik pesan ulang 50 dan proyeksi 40, when job harian berjalan, then satu MR Draft dengan qty pesan ulang dibuat dan notifikasi dikirim. |
| AC-ST-013b | FR-ST-013, P1 | Given MR terbuka untuk item dan gudang yang sama sudah ada, when job berjalan lagi, then tidak ada MR baru. |
| AC-ST-014a | FR-ST-014, P1 | Given 5 handuk rusak di `A1-PINJAMAN`, when Stock Entry Pemakaian alasan "Rusak" di-submit, then stok berkurang 5 dan beban tercatat ke project A1. |
| AC-ST-014b | FR-ST-014, P1 | Given saldo `A1-PINJAMAN`, when laporan saldo stok dibuka, then gudang tampil terpisah dari gudang dagang. |
| AC-ST-016a | FR-ST-016, P0 | Given pemakaian semen 100 sak @ Rp 60.000 sudah Submitted, when saya membagi 60 ke unit A1 dan 40 ke unit A2, then biaya bahan A1 bertambah Rp 3.600.000 dan A2 Rp 2.400.000, sedangkan stok dan voucher tidak berubah. |
| AC-ST-016b | FR-ST-016, P0 | Given pembagian itu, when saya memindahkan 10 sak dari A1 ke A2 tanpa alasan, then ditolak OPS-VAL-048; when alasan diisi, then pembagian berubah dan yang lama tetap terlihat di riwayat. |
| AC-ST-016c | FR-ST-016, P0 | Given masih ada pemakaian yang belum dibagi, when checklist tutup buku dijalankan, then CL-13 menampilkan peringatan dan daftarnya, dan periode tetap dapat ditutup. |
| AC-IN-001a | FR-IN-001, P0 | Given saldo 100 @ Rp 3.000, when masuk 50 @ Rp 3.600, then rate menjadi Rp 3.200 dan DN 60 bernilai Rp 192.000. |
| AC-IN-001b | FR-IN-001, P0 | Given `MNM-0001` di `C1A-UTAMA` punya saldo project C1 @ Rp 3.200 dan project C2 @ Rp 3.500, when DN project C2, then rate yang dipakai Rp 3.500. |
| AC-IN-002a | FR-IN-002, P1 | Given layer 100 @ 3.000 dan 50 @ 3.600, when keluar 120, then HPP = 100 × 3.000 + 20 × 3.600 = Rp 372.000. |
| AC-IN-002b | FR-IN-002, P1 | Given barang sudah punya transaksi, when metode valuasi diubah, then ditolak (OPS-VAL-003). |
| AC-IN-003a | FR-IN-003, P0 | Given DN 60 BTL rate Rp 3.200, when SI dibuat, then laporan laba kotor baris itu = pendapatan − Rp 192.000. |
| AC-IN-003b | FR-IN-003, P0 | Given SI dibuat dari DN, when diposting, then SI tidak membentuk jurnal HPP kedua. |
| AC-IN-004a | FR-IN-004, P0 | Given periode Desember PT C1a ditutup, when DN bertanggal 5 Des di-submit, then ditolak dengan ACC-VAL-003 (OPS-VAL-037), dokumen tetap Draft, dan tidak ada SLE tersimpan. |
| AC-IN-004b | FR-IN-004, P0 | Given DN berhasil, then voucher tertaut ke DN berstatus Posted tanpa approval voucher (BR-OPS-012) dan setiap baris bertanda PT C1a dan project C1. |
| AC-IN-005a | FR-IN-005, P0 | Given gudang `C1A-UTAMA` tanpa akun dan default PT 1150, when PR di-submit, then akun persediaan 1150. |
| AC-IN-005b | FR-IN-005, P0 | Given tidak ada akun di semua tingkat, when di-submit, then ditolak (OPS-VAL-033). |
| AC-IN-006a | FR-IN-006, P0 | Given PR bertanggal 3 Des disisipkan setelah DN 5 Des, when repost selesai, then rate DN berubah, jurnal penyesuaian D/K 5120 dan 1150 sebesar selisih diposting dengan rujukan DN, dan status repost "Selesai". |
| AC-IN-006b | FR-IN-006, P0 | Given repost mengenai periode tertutup, then repost dihentikan dan dilaporkan ke Controller (BR-OPS-022); given transaksi mundur lebih dari CFG-ST07 (7 hari) tanpa `stock.backdate`, then ditolak (OPS-VAL-031). |
| AC-IN-007a | FR-IN-007, P1 | Given PR 60 @ 50.000, PI @ 50.500, sisa stok 20, when PI diposting, then 1150 naik Rp 10.000 dan 5120 Rp 20.000. |
| AC-IN-007b | FR-IN-007, P1 | Given selisih di luar CFG-PU06, when PI diverifikasi, then ditolak (OPS-VAL-020). |
| AC-IN-008a | FR-IN-008, P0 | Given semua dokumen Posted, when laporan dijalankan per 31 Des, then nilai buku stok = saldo GL 1150 per project; selisih ≠ 0 ditandai. |
| AC-IN-008b | FR-IN-008, P0 | Given ada selisih atau repost gagal, when checklist tutup periode dibuka, then butir rekonsiliasi persediaan belum terpenuhi. |
| AC-IN-009a | FR-IN-009, P0 | Given filter PT C1a, project C1, `MNM-0001`, when dibuka, then tampil saldo awal, mutasi, dan saldo akhir yang sama dengan STOCK_BALANCE. |
| AC-IN-009b | FR-IN-009, P0 | Given pengguna scope BU 3, when meminta kartu stok PT C1a project C1 (BU 2), then ditolak (NFR-017); filter per PT/project/BU mengikuti D-ORG-17. |
| AC-IN-010a | FR-IN-010, P1 | Given SI 60 BTL @ 5.000 dan HPP Rp 192.000, then laba kotor Rp 108.000 (36%). |
| AC-IN-010b | FR-IN-010, P1 | Given retur 5 BTL, then pendapatan dan HPP retur mengurangi laba kotor periode retur. |
| AC-IN-011a | FR-IN-011, P1 | Given barang masuk 200 hari lalu tanpa keluar, then tampil di kelompok > 180 hari. |
| AC-IN-011b | FR-IN-011, P1 | Given filter gudang `C1A-UTAMA`, then hanya stok gudang itu yang dikelompokkan. |
| AC-IN-012a | FR-IN-012, P0 | Given UOM PCS bilangan bulat, when qty 1,5 PCS, then ditolak (OPS-VAL-016). |
| AC-IN-012b | FR-IN-012, P0 | Given nilai baris dihitung, then disimpan decimal(24,6) dan dibulatkan lewat library bersama sesuai parameter initial setup (FR-037); selisih pembulatan voucher ke akun round-off Company 5240. |

Belum punya kriteria uji di DOC-03: FR-ST-008, FR-ST-015. [⚠21](terbuka.md#4-yang-belum-ada-di-dokumen)

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-017 | Setiap voucher harus seimbang **per project**. Selisih antar-project hanya boleh lewat akun Rekening antar-project yang saldonya nol di tingkat PT. |
| BR-019 | Scope ORG_UNIT memberi hak baca laporan saja. Hak transaksi tetap per Company. Pengecualian: (a) rekonsiliasi bank di scope Organisasi (BR-021); (b) DBO (`BU_APPROVER`) menyetujui, serta mengajukan Purchase Request, pengeluaran, dan diskon, untuk BU atau project yang dipegangnya (D-ORG-19, DOC-25 K77). Pengganti sementaranya memegang hak yang sama sampai tanggal berakhirnya, tetapi pengajuannya sendiri tidak disetujui otomatis (DOC-25 K87). Mekanisme sistem untuk (b): modul workflow DOC-24 (OQ-WF-01 ditutup 17 Des 2026, DOC-25 K5). |
| BR-020 | Laporan Project ke atas diberi label "laporan manajemen" sampai eliminasi antar-PT tersedia. |
| BR-OPS-004 | **Ditetapkan (7 Des 2026):** kunci saldo dan valuasi stok = **item + gudang + project**; batch/serial dilacak sebagai rincian di dalam kunci itu (bukan bagian kunci valuasi). STOCK_BALANCE, STOCK_LEDGER_ENTRY, dan STOCK_VALUATION_LAYER memakai kunci `(item_id, warehouse_id, project_id)` (DOC-20 D-OPS-DM-12); rata-rata bergerak dihitung per kombinasi itu. Perpindahan antar-project dalam gudang yang sama = Stock Entry transfer project dengan 1190 (FR-ST-006). Tujuannya agar saldo 1150 per project tidak negatif dan sama dengan buku stok (OQ-OPS-13 ditutup). |
| BR-OPS-005 | Valuasi default rata-rata bergerak (CFG-ST01); FIFO per barang bila dipilih sebelum transaksi pertama. |
| BR-OPS-007 | Stok tidak boleh negatif pada tanggal mana pun bila CFG-ST02 = Tidak. |
| BR-OPS-011 | Buku stok dan jurnal GL dibentuk dalam **satu transaksi DB**; tidak ada SLE tanpa voucher atau voucher tanpa SLE untuk mutasi bernilai. |
| BR-OPS-012 | **Ditetapkan (7 Des 2026):** dokumen operasional (DN, PR, SI, PI, Stock Entry, Stock Reconciliation) memposting voucher GL otomatis tanpa approval voucher FD-09 (persetujuan sudah terjadi di dokumen); Payment Entry tetap mengikuti aturan approval tipe voucher. |
| BR-OPS-013 | **Pembatalan tidak menghapus.** Pembatalan dokumen yang sudah disetujui diajukan pembuat dengan alasan, lalu disetujui penyetuju terakhir dokumen itu (17 Des 2026, OQ-WF-07 ditutup, DOC-25 K9); dokumen tanpa penyetuju (Delivery Note, Purchase Receipt): atasan modulnya, mis. Kepala Gudang (**Usulan**). Cancel membuat SLE pembalik dan jurnal reversal (FD-11) tertaut ke dokumen asal; hanya boleh bila periode terbuka dan tidak ada dokumen turunan aktif. Bila periode asal tertutup, koreksi lewat retur/penyesuaian di periode berjalan. |
| BR-OPS-017 | Foto bukti wajib untuk PR, PI (faktur), dan belanja langsung (nota) — praktik GFC. |
| BR-OPS-018 | Transfer beda project dalam satu PT memakai 1190 Rekening antar-project; saldo 1190 nol di tingkat PT. |
| BR-OPS-019 | Transfer antar-PT berpasangan DN ↔ PR dengan 1130/2140 senilai harga pokok (D-OPS-09, OQ-OPS-04), dibuat, diposting otomatis tanpa approval PT tujuan (D-ORG-18, OQ-OPS-18), dan dibatalkan bersama (aturan emas no. 14). |
| BR-OPS-020 | Opname dan penyesuaian membukukan selisih ke 5230 (atau akun dari STOCK_ADJUSTMENT_REASON). |
| BR-OPS-021 | Transaksi stok bertanggal masa depan ditolak; mundur lebih dari CFG-ST07 hari butuh `stock.backdate`; transaksi mundur memicu repost. |
| BR-OPS-022 | Repost tidak mengubah GL lama; selisih dibukukan sebagai jurnal penyesuaian baru. Repost yang mengenai periode tertutup dihentikan dan dilaporkan ke Controller. |
| BR-OPS-026 | Status dokumen: `docstatus` Draft / Submitted / Cancelled; status turunan dihitung sistem (tabel di bawah). |
| BR-OPS-028 | Saldo awal persediaan hanya lewat Stock Reconciliation Opening (D 1150 / K 3900); impor saldo awal GL (FD-13) tidak boleh berisi akun persediaan; saldo 3900 wajib nol setelah cut-over. |
| BR-OPS-031 | **Diputuskan 16 Des 2026 (DOC-25 TA-08, OQ-PRC-01 ditutup):** Voucher Pengeluaran adalah pengecualian BR-OPS-001. Satu voucher boleh memuat alokasi ke beberapa PT/sumber dana; jurnal tetap dibuat per PT. Saat diotorisasi, layanan domain memecah voucher per PT dari baris alokasi: PT pembayar (PT yang tertera di invoice/kontrak) mencatat seluruh utang/pembayaran ke vendor; porsi PT lain dipindahkan dengan pasangan jurnal antar-PT otomatis (FR-056, D-ORG-18): di PT pembayar D 1130 Piutang antar-PT (PT lawan) / K akun porsi, di PT lain D akun porsi / K 2140 Utang antar-PT (PT pembayar). Pelunasan antar-PT lewat Payment Entry antar-PT. Alokasi ke PT lain hanya untuk beban/jasa/non-stok; barang STOCK yang dipakai PT lain dipindah lewat transfer antar-PT (FR-ST-007), bukan jurnal (OPS-VAL-047, **Usulan**). **Yang ditulis hanya bagian yang dipindah** (31 Des 2026, DOC-25 K94). Batasnya nilai biaya di baris tagihan, bukan nilai voucher, karena voucher sudah dikurangi potongan uang muka dan retensi. Sisanya otomatis ditanggung PT pembayar. |
| BR-OPS-034 | Biaya bahan per unit dihitung dari **pemakaian yang sudah dibagi**, bukan dari penerimaan atau rencana. Alokasi unit pada Voucher Pengeluaran hanya untuk upah dan jasa, supaya bahan tidak terhitung dua kali. Semua bahan bangunan berjenis STOCK. Selisih opname tetap ke 5230 dan tidak dibagi ke unit (28 Des 2026, DOC-25 K44). |
| BR-OPS-035 | **Diputuskan tim proyek 31 Des 2026, terbuka untuk koreksi Accounting (DOC-25 K45, K98):** biaya membangun unit yang akan dijual dicatat sebagai persediaan (1461–1464), bukan beban. Akunnya ditentukan jenis pemakaian atau jenis biaya, bukan barangnya. Di project properti sistem mengisi *Pemakaian proyek properti* dan memperingatkan bila diganti. Diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. |
| OPS-SOD-05 | Penghitung (pengisi qty hitung) tidak dapat memverifikasi atau menyetujui Stock Reconciliation; kepala gudang yang hanya membuat jadwal opname (SOP-32) tetap boleh memverifikasi (**Usulan**, Perlu konfirmasi System Analyst); verifikator (kepala gudang) dan penyetuju (Manager Accounting) harus orang berbeda (16 Des 2026). |

**Parameter.** Nilai di bawah adalah default; jangan ditulis langsung di kode.

| Kode | Parameter | Default |
|---|---|---|
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) |
| CFG-SL03 | Cek batas kredit di Sales Order | Peringatan; blokir opsional per PT — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-09) |
| CFG-SL04 | Jual di bawah harga price list / diskon di atas batas | Tidak tanpa persetujuan `price.override` — **Ditetapkan (7 Des 2026, penerapan usulan)** |
| CFG-SL07 | Sales Invoice dengan update stok (penjualan kounter) | Tidak; Ya untuk PT unit gym bila POS terintegrasi (ringkasan harian per gudang, OQ-OPS-20) — **Ditetapkan (7 Des 2026, penerapan usulan)**. Untuk PT Gym diubah ke Ya saat stok gym pindah dari GFC (DOC-25 K43) |
| CFG-ST01 🔒 | Metode valuasi default | Rata-rata bergerak; FIFO boleh per barang sebelum transaksi pertama (P1) — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-01). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004) |
| CFG-ST02 | Izinkan stok negatif | Tidak — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-06) |
| CFG-ST04 | Batas kapitalisasi barang FIXED_ASSET per unit | **Rp 500.000 — Ditetapkan (7 Des 2026, penerapan usulan)**, mengikuti praktik GFC; boleh diubah klien. ≥ batas: D 1210 / K 2155; < batas: beban |
| CFG-ST05 | Frekuensi opname dan pembekuan transaksi saat opname | Pembekuan dapat diaktifkan per opname (P1, FR-ST-010); frekuensi opname — **Perlu konfirmasi** (tidak ada nilai usulan) [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| CFG-ST06 | Lacak batch dan serial | Batch mulai P1, serial P2, baris per serial (OQ-OPS-03, QD-OPS-09) — **Ditetapkan (7 Des 2026, penerapan usulan)**; batch kedaluwarsa memblokir pengeluaran |
| CFG-ST07 | Batas hari transaksi stok mundur tanggal tanpa `stock.backdate` | 7 hari; pemegang `stock.backdate` = `STOCK_MANAGER` — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-22) |
| CFG-ST08 | Ambang nilai selisih opname yang butuh persetujuan tambahan `CONTROLLER` | Wadah parameter, boleh kosong. Penyetuju opname tingkat pertama = **Manager Accounting** (diputuskan 16 Des 2026, DOC-25 §5 A10); ambang ini untuk eskalasi ke Finance Controller (DOC-25 K77). Cukup Finance Controller, tanpa Direksi: diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Nilainya diisi setelah opname pertama. Diubah di SCR-59 (DOC-25 K73) |
| CFG-I15 | CL-13 Tidak ada pemakaian bahan bangunan yang belum dibagi ke unit atau Kawasan | Aktif di PT properti, **tidak blocking (peringatan)** — Ditetapkan 28 Des 2026 (DOC-25 K44) |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-38, FD-39, FD-40, FD-41 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) §6, §7, §9 |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2 |
| Keputusan 26–31 Des 2026 | [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5.1 K35, K43–K45, K50, K77, K98 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
