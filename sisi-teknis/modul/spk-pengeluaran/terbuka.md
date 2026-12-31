# Terbuka: Voucher Pengeluaran, Jenis Biaya, dan SPK (M17)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Procurement, Finance, dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/spk-pengeluaran/keputusan.md). Voucher Pengeluaran dan Jenis Biaya boleh dibangun dengan **Default sementara** di bawah. Untuk SPK, default itu hanya dipakai menulis desain. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **Desain SPK belum ada.** FR-PU-022–029 belum punya FD dan layar. Entitas SPK di DOC-20 §4.6A baru berupa relasi dan daftar atribut utama, "belum boleh dibangun". Pembuatan SPK di sistem dikerjakan setelah go-live (DOC-25 K66) | Seluruh bagian SPK | Paket pertama setelah go-live | System Analyst |
| 4 | **OQ-WF-10:** apakah penyetuju SPK berurutan atau bersamaan? **Ditahan** (DOC-25 K95, K98). Yang sudah pasti hanya siapa penyetujunya: Kepala Procurement dan Manager Finance, ditambah Dirut Grup bila ≥ CFG-PU07 | Template WFT-SPK | Paket pertama setelah go-live | Procurement, Finance |
| 8 | **TA-06:** apakah SPK memakai retensi, berapa persen, dan kapan dilepas? Kapan DP boleh dibayar dan bagaimana dipotong dari termin? **Ditahan** (DOC-25 K98). Akun 1161 dan 2165 serta baris potongan minus sudah disiapkan (K84) | Mengaktifkan jenis biaya uang muka dan retensi kontraktor. Rumus termin dan BAST | Pembayaran kontraktor pertama di sistem (April 2027) | Finance, Accounting, Procurement |

### Sudah dijawab

Jawabannya dicatat di DOC-25 §5.1 (kode K). Yang bertanda K98 **diputuskan tim proyek, terbuka untuk koreksi**, bukan persetujuan Finance, Accounting, atau Procurement. Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 2 | Persetujuan memakai modul workflow DOC-24 (17 Des 2026, K5). Tabel `WORKFLOW_*` sudah masuk ERD (K50) dan batas nilainya diatur di layar alur persetujuan (K73) | Rancang template WFT-SPK setelah nomor 4 dijawab |
| 3 | Jurnal per PT dan pasangan antar-PT dibentuk saat **otorisasi terakhir** (17 Des 2026, K20, BR-OPS-031). Voucher selalu menunjuk satu tagihan, dan utangnya dicatat ke 2110 (31 Des 2026, K96, K98) | Kolom posting ada di `DISBURSEMENT_VOUCHER`. Kunci idempotensi ditambah kode PT penanggung (DR-OPS-070) |
| 5 | Payment Entry dari voucher yang sudah diotorisasi tidak diverifikasi dan tidak disetujui lagi (17 Des 2026, OQ-WF-11, K6). Nilainya tidak boleh melebihi sisa voucher (OPS-VAL-050, K96) | – |
| 6 | BU atau project: SPV atau PM, lalu DBO. HO: SPV, lalu Manager departemen (17 Des 2026, OQ-WF-09, K7) | Cara mengenali pengajuan HO masih **Usulan** (WFT-05) |
| 7 | Daftar awal 11 jenis biaya aktif dan 2 nonaktif dipakai (31 Des 2026, TA-09, HD-07, K93, K94, K98) | Dimuat sebagai data awal. Koreksi dari Finance dimasukkan lewat SCR-67. Akun perbaikan garansi dan jawaban soal gaji menyusul |
| 9 | Penyimpanan RAB dan layarnya sudah dirancang (28 dan 29 Des 2026, K47, K72) | Dibangun di [pembelian](../pembelian/spec.md), SCR-74 |
| 21 | PPh kontraktor dipotong saat dibayar, di Payment Entry (28 Des 2026, K48; K98) | Dibangun di [faktur-pembayaran](../faktur-pembayaran/spec.md). Tarif dan kewajibannya posisi aman ([terbuka 21 di sana](../faktur-pembayaran/terbuka.md#1-keputusan-yang-memblokir)) |
| 23 | Nomor kontrak dan periode ditulis di `PURCHASE_INVOICE`, dan nomornya dirapikan ke `contract_no_key` sebelum dibandingkan (31 Des 2026, K94). Nomor yang hanya mirip diperingatkan (OPS-VAL-052, K96) | – |

## 2. Ketergantungan antar-milestone

**10. Sebagian isi M17 milik dokumen lain.** FR-PU-016–020 mengubah Purchase Request, PO, penerimaan, dan master harga. Usulan pemindahannya ada di [terbuka 4 Pembelian](../pembelian/terbuka.md#2-ketergantungan-antar-milestone). Sebaliknya, Voucher Pengeluaran membutuhkan:

| Dibutuhkan | Dari |
|---|---|
| Faktur pembelian terverifikasi dan Payment Entry. Keduanya dibangun **bersamaan** dengan voucher, karena tagihan hanya bisa dibayar dari voucher (OPS-VAL-050) | [Faktur dan pembayaran](../faktur-pembayaran/terbuka.md#2-ketergantungan-antar-milestone), nomor 6 |
| Pasangan jurnal antar-PT (FD-30) dan alur persetujuan | [Voucher](../voucher/spec.md) |
| Layar Belanja Langsung SCR-52, serta RAB dan nilai SPK SCR-74 | [Pembelian](../pembelian/spec.md) |
| Unit properti, untuk membagi biaya upah dan kontraktor | [Penjualan unit](../penjualan-unit/spec.md) |

SPK nanti juga butuh Purchase Request jenis SPK, yang belum dipakai saat go-live.

**11. Sewa dibayar di muka butuh amortisasi otomatis yang belum punya milestone.** DOC-25 K2 memutuskan amortisasi bulanan otomatis dari akun 1170. FR, entitas jadwal, dan job-nya belum ada. **Default sementara:** catat ke 1170, lalu amortisasi dengan jurnal manual tiap bulan.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan atau dijawab di atas. Nomor 18 (nama status voucher) selesai: status persetujuan memakai WFT-08, dan status bayar dihitung dari Payment Entry (R-43.11 dan DR-OPS-070).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 14 | Akun kredit tagihan yang dibayar transfer | Diputuskan tim proyek: 2110, dan bank baru berkurang saat Payment Entry (DOC-25 K96, K98) | AC-PU-031a dan FD-43 masih menulis "menunggu Accounting" | Pakai 2110, diambil dari peran akun. Terbuka untuk koreksi Accounting |
| 25 | Periode pada jenis biaya berbasis kontrak | R-44.6 dan DR-OPS-072: periode hanya wajib bila jenisnya meminta periode. Tanpa periode, satu nomor kontrak hanya dapat ditagih sekali | AC-PU-031b dan SOP-30: nomor kontrak **dan** periode wajib | Ikuti R-44.6. Uang muka dan retensi kontraktor memang tanpa periode |
| 26 | Opname progres pada tagihan kontraktor | AC-PU-021b: voucher SPK tanpa Opname Progres ditolak | BR-OPS-042 dan daftar jenis biaya: tagihan DP dan retensi tanpa opname | Bukti wajib dibaca dari jenis biayanya (`EXPENSE_TYPE_DOCUMENT`), jangan ditulis di program |
| 28 | Status M17 | DOC-12 §9 dan §11 masih menulis M17 diblokir, termasuk isi jenis biaya "ditunggu" | DOC-25 K94, K96, K98: voucher dan jenis biaya sudah dirancang dan dipakai | Yang ditahan hanya SPK serta DP dan retensi |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 12 | Rujukan dari faktur termin ke Opname Progres belum ada di `PURCHASE_INVOICE_ITEM`. Saat go-live opname berupa lampiran | Lampiran saja untuk go-live. Kolom rujukan ditambah bersama SPK |
| 13 | Peran akun untuk uang muka kontraktor (1161) dan retensi (2165). `ADVANCE_PAID` menunjuk 1160 | Ambil akunnya dari jenis biaya (`EXPENSE_TYPE_ACCOUNT`), jangan menulis kode akun di program |
| 19 | **Rumus DP dan retensi per termin** belum ada, menunggu nomor 8. Saat go-live potongannya diketik sebagai baris minus (K84), jadi sistem belum memeriksa sisa DP | Jangan membuat perhitungan otomatis. Untuk desain SPK: potongan per termin = persentase DP × nilai termin |
| 20 | Akhir SPK yang tidak normal:<br>• Status `Terminated` ada di DOC-18, tetapi belum ada aturan siapa, kapan, dan bagaimana sisa DP atau termin<br>• Addendum kurang yang membuat nilai SPK di bawah termin yang sudah dibayar<br><br>Pembatalan voucher yang sudah diotorisasi sudah diatur (WFT-08, K96) | Jangan buat aksi Terminate dulu. Tolak addendum yang nilainya di bawah total termin |
| 22 | Bahan dari bisnis yang belum diterima:<br>• Contoh Voucher Pengeluaran (OQ-PRC-07), untuk susunan cetaknya<br>• Template SPK, form verifikasi vendor, dan template Opname Progres (DOC-26 T-04)<br>• Nomor SPK, addendum, dan BAST, serta masa berlaku dan cakupan hasil verifikasi vendor | Cetak voucher memakai kolom di FD-43. Nomor voucher `DV/{FY}/{#####}` (**Usulan**). Verifikasi vendor berlaku untuk seluruh grup, karena pemasok adalah master grup (R-34.1) |
| 24 | Isi ulang kas kecil lewat voucher (FR-PU-012). Satu voucher = satu tagihan, sedangkan isi ulang mencakup banyak nota. Model kas kecil cabang di-hold (TA-18, HD-11) | Jangan dibangun. Go-live memakai jurnal kas-bank biasa |
| 27 | `workflow_state` dan `workflow_instance_id` belum tergambar di `DISBURSEMENT_VOUCHER`, padahal DR-OPS-055 mewajibkannya | Tambahkan sesuai DR-OPS-055 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
