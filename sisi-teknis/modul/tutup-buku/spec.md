# Saldo awal dan tutup buku (M7)

| | |
|---|---|
| Status | **Sebagian.** Alur utama bisa dibangun. Sebagian checklist menunggu M8, M11, M13, M14, dan M16, dan saldo awal rinci menunggu tabel M12. Tutup tahun buku sudah dirancang (FR-066, DOC-25 K78) dan dibangun setelah go-live |
| Milestone | M7. Butuh M4 (voucher, approval, posting), M5 (Trial Balance), M6 (dimensi), dan M1 (tahun buku dan periode) |
| Cakupan | FD-13, FD-14 |
| Kebutuhan | FR-024–FR-027, FR-066, FR-MD-010–FR-MD-012 |
| Selesai bila | Close menolak posting berikutnya. Saldo awal diposting sebagai OPENING. |
| File lain | [data.md](data.md) · [terbuka.md](terbuka.md) |
| Sisi bisnis | [Alur, aturan, dan keputusan](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis/modul/tutup-buku) |

## Kesiapan per bagian

| Bagian | Status | Catatan |
|---|---|---|
| A. Impor saldo awal | **Sebagian** | Total per akun, impor ganda, impor tambahan, dan pembatalannya siap dibangun (R-13.1–R-13.4, R-13.9–R-13.11). Kolom template file total per akun belum lengkap ([terbuka 13 dan 15](terbuka.md#4-yang-belum-ada-di-dokumen)). Saldo awal stok menyusul di M16 ([terbuka 5](terbuka.md#2-ketergantungan-antar-milestone)) |
| A2. Saldo awal rinci per pihak | **Sebagian** | Utang, piutang, retensi, dan uang muka per faktur, kontrak, atau orang (DOC-25 K49, K63). Rancangannya lengkap, tetapi hasilnya faktur dan Payment Entry, jadi menunggu tabel M12 ([terbuka 19](terbuka.md#2-ketergantungan-antar-milestone)) |
| A3. Biaya awal unit dan pembeli unit berjalan | **Sebagian** | R-13.5 dan R-13.16–R-13.18 (DOC-25 K46, K97). Menunggu unit dan penjualan unit di M18 ([terbuka 19](terbuka.md#2-ketergantungan-antar-milestone)). Akun 2156 di R-13.6 dan R-13.15 diputuskan tim proyek (K98), terbuka untuk koreksi Accounting (TA-52) |
| B. Tutup dan reopen periode | **Sebagian** | Tutup, buka kembali, CL-01, CL-03, CL-05, dan CL-06 siap dibangun. CL-02, CL-04, dan CL-07–CL-13 menunggu modul lain ([terbuka 4](terbuka.md#2-ketergantungan-antar-milestone)) |
| B2. Tutup tahun buku | **Sebagian** | Dirancang 30 Des 2026 (FR-066, P1, DOC-25 K78). Kolom tabelnya dikunci sebelum 15 Januari 2027, sedangkan layarnya dibangun setelah go-live dan sebelum Desember 2027. Diposting Controller tanpa penyetuju kedua: diputuskan tim proyek (K98), terbuka untuk koreksi Finance Controller (TA-50) |

**Di luar modul ini:** membuat tahun buku dan periode ([fondasi](../fondasi/spec.md), M1); menolak posting di periode tertutup saat voucher diposting ([voucher](../voucher/spec.md), M3); rekonsiliasi integrasi ([integrasi](../integrasi/spec.md), M8); rekonsiliasi dan tanda tangan rekening bank ([bank](../bank/spec.md), M11); saldo awal stok, opname, dan repost ([stok](../stok/spec.md), M16); faktur dan Payment Entry hasil saldo awal rinci ([faktur-pembayaran](../faktur-pembayaran/spec.md), M12); pembagian bahan ke unit untuk CL-13 ([stok](../stok/spec.md)); alur persetujuan saldo awal WFT-16 ([voucher](../voucher/spec.md), M4); angka Laba Rugi dan Neraca yang memisahkan jurnal penutup ([laporan](../laporan/spec.md), M5). Amortisasi biaya dibayar di muka belum punya milestone. Register aset dan penyusutan di luar go-live (DOC-25 K1).

## Kebutuhan

| Kode | Prioritas | Kebutuhan |
|---|---|---|
| FR-024 | P0 | Sistem harus memvalidasi tanggal posting terhadap fiscal year, accounting period, status periode, dan kebijakan tanggal dokumen. |
| FR-025 | P0 | Tutup dan buka kembali periode hanya dapat dilakukan oleh role berwenang dengan alasan dan checklist yang tercatat. |
| FR-026 | P1 | Sistem menyediakan proses impor saldo awal dengan preview, validasi, rekonsiliasi, persetujuan, dan audit trail. |
| FR-027 | P1 | Perubahan periode, kalender, dan saldo awal tidak boleh mengubah posting historis secara diam-diam. |
| FR-066 | P1 | Tahun buku ditutup lewat langkah terpisah dari tutup periode (DOC-25 K12, K78). Sistem menyusun jurnal penutup yang memindahkan pendapatan dan beban ke laba ditahan per project. Controller memeriksa lalu memposting, dan angkanya tidak dapat diubah. Laba Rugi tidak menghitung jurnal ini. Koreksi sesudahnya menghasilkan jurnal penutup tambahan. Dibangun setelah go-live, sebelum Desember 2027. |
| FR-MD-010 | P0 | Biaya awal unit yang sedang dibangun diimpor per unit dan Kawasan dalam UNIT_OPENING_COST: progres %, biaya per unsur (bahan, upah, subkontraktor, alat), sumber angka, dan tanda taksiran (28 Des 2026, DOC-25 K46). Satu pengajuan per project dan per PT (K84). Tidak membentuk jurnal; nilainya sudah termasuk saldo awal GL. Totalnya dibandingkan dengan saldo awal 146x per project; bila berbeda muncul peringatan dan alasan wajib diisi. |
| FR-MD-011 | P0 | Saldo awal rinci per pihak (28 Des 2026, DOC-25 K49): utang dan piutang per faktur yang belum lunas, utang karyawan per orang, retensi per kontrak, dan uang muka vendor per vendor atau kontrak. Hasil impor menjadi Purchase Invoice, Sales Invoice, atau Payment Entry bertanda saldo awal dengan lawan 3900, sehingga dapat dibayar, dialokasikan, dan tampil di laporan umur. Faktur yang dicicil ditulis satu baris per angsuran dan menjadi satu faktur dengan beberapa jatuh tempo (29 Des 2026, DOC-25 K63). |
| FR-MD-012 | P0 | Saldo awal yang sama tidak dapat dimuat dua kali, dan impor yang salah dapat dibatalkan utuh (29 Des 2026, DOC-25 K57). Isi file atau faktur yang sudah dimuat ditolak; impor tambahan untuk akun dan project yang sudah berisi memunculkan peringatan dan alasan wajib. |

## Layar dan hak akses

| Layar | Nama | Label Indonesia | Menu | Fitur |
|---|---|---|---|---|
| SCR-10 | Closing Checklist Template | Template Checklist Tutup Buku | Settings › Closing Checklist Template | FD-14 |
| SCR-14 | Opening Balance Import | Impor Saldo Awal | Accounting › Opening Balance Import | FD-13 |
| SCR-15 | Period Closing | Tutup Periode | Accounting › Period Closing | FD-14 |

| Permission | Arti | Pemegang default |
|---|---|---|
| `checklist.manage` | Kelola template checklist tutup buku | `FIN_ADMIN`, `CONTROLLER` |
| `opening_balance.import` | Mengunggah dan mengajukan impor saldo awal | `FIN_ADMIN` |
| `opening_balance.approve` | Menyetujui impor saldo awal | `CONTROLLER` |
| `period.close` | Menjalankan checklist dan menutup periode; menutup tahun buku dan memposting jurnal penutupnya (DOC-25 K78) | `CONTROLLER` |
| `period.reopen` | Membuka kembali periode tertutup | `CONTROLLER` |

Server memeriksa **permission**, bukan nama role.

---

## A. Impor saldo awal (SCR-14)

_FD-13_

**Referensi:** FR-026, FR-027, SWL-07.

**Template file (CSV/XLSX):**

| Kolom | Wajib | Keterangan |
|---|---|---|
| account_code | Ya | Kode akun Posting [⚠13](terbuka.md#4-yang-belum-ada-di-dokumen) [⚠15](terbuka.md#4-yang-belum-ada-di-dokumen) |
| cost_center_code | Sesuai akun | |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | Kode nilai master |
| debit | Salah satu | ≥ 0 |
| credit | Salah satu | ≥ 0 |
| description | Tidak | |

**Alur:** Unggah → Preview (ringkasan total, jumlah baris valid/invalid, error per baris) → Ajukan → Approve oleh `opening_balance.approve` (SOD-03) → sistem membuat dan memposting voucher OPENING.

| Aturan | Deskripsi |
|---|---|
| R-13.1 | Tanggal saldo awal harus berada di periode OPEN; disarankan akhir bulan, yaitu hari terakhir sebelum transaksi pertama. Untuk go-live: 31 Maret 2027, transaksi pertama 1 April (DOC-25 K65, CFG-M01). |
| R-13.2 | Batch dengan satu baris invalid atau tidak seimbang tidak dapat diajukan; tidak ada partial commit. |
| R-13.3 | Untuk menyeimbangkan saldo awal yang berasal dari beberapa sumber, dipakai akun ekuitas sementara 3900 Saldo awal sementara yang wajib bernilai nol setelah cut-over selesai (**Ditetapkan (7 Des 2026, penerapan usulan)**; COA tambahan dapat diubah di workshop COA). CL-05 memeriksanya sebagai peringatan dan tidak menahan penutupan periode (CFG-I05, masih rekomendasi). [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| R-13.4 | Lebih dari satu impor POSTED per Company diperbolehkan dengan alasan; semua tercatat di audit. Impor tambahan dibedakan dari impor ganda lewat R-13.9 dan R-13.10. |
| R-13.5 | **Biaya awal unit** (project properti, DOC-25 K46): template tersendiri berisi unit atau Kawasan, progres %, biaya bahan, upah, subkontraktor, alat, sumber angka, dan tanda taksiran. Alurnya sama (preview, ajukan, setujui), tetapi tidak membentuk voucher. Total per project dibandingkan dengan saldo awal 146x; bila berbeda muncul peringatan dan alasan wajib diisi (FR-MD-010, DR-OPS-051). Satu pengajuan mencakup satu project **di satu PT**; project yang dipakai dua PT punya dua pengajuan (DOC-25 K84). [⚠19](terbuka.md#2-ketergantungan-antar-milestone) |
| R-13.6 | **Saldo awal per kontraktor** (DOC-25 K46, K81). Uang muka 1161, retensi 2165, dan tagihan belum lunas 2110 dimuat lewat saldo awal rinci (R-13.7). Pekerjaan yang selesai tetapi belum ditagih dimuat di akun 2156 lewat file saldo awal per akun, satu baris per kontrak dengan nomor SPK di keterangan. Nilainya = pekerjaan selesai − pekerjaan yang sudah ditagih; bila minus, selisihnya masuk 1161. Pencocokannya di luar sistem, dengan daftar kontrak yang berjalan: 2156 + 2165 + 2110 − 1161 = pekerjaan selesai − yang sudah dibayar, semuanya sebelum PPN. Kode 2156 diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi Accounting sebelum 1 April 2027. |
| R-13.7 | **Saldo awal rinci per pihak** (DOC-25 K49, template DOC-10 §3.7A): utang dan piutang per faktur yang belum lunas, utang karyawan per orang, retensi per kontrak, dan uang muka vendor. Alurnya sama (preview, ajukan, setujui), dan setiap baris menjadi faktur atau Payment Entry bertanda saldo awal dengan lawan 3900. Baris angsuran dari satu faktur digabung (R-13.12). Akun 1120, 1160, 1161, 2110, 2160, dan 2165 ditolak di file saldo awal GL (OPS-VAL-057). [⚠19](terbuka.md#2-ketergantungan-antar-milestone) |
| R-13.8 | Sisa 3900 per project ditampilkan setelah setiap impor. Bila seluruh saldo awal sudah dimuat dan 3900 belum nol, muncul peringatan dan alasan wajib diisi; tidak memblokir. Baris "tanpa rincian" ditandai di laporan umur. |
| R-13.9 | **Impor ganda ditolak** (DOC-25 K57). Sistem membandingkan isi baris, tanpa melihat nama berkas dan urutan baris. Isi yang sama dengan impor lain di PT dan jenis yang sama, yang sedang diajukan atau sudah diposting, tidak dapat diajukan. Di file rinci per pihak, baris yang PT, jenis saldo, pihak, nomor faktur, dan project-nya sudah pernah dimuat ditandai error (OPS-VAL-065). Penulisan nomor dibandingkan tanpa membedakan huruf besar dan spasi. Beberapa baris angsuran dari satu faktur di file yang sama bukan ganda (R-13.12). |
| R-13.10 | **Impor tambahan yang menyentuh saldo yang sudah ada** memunculkan peringatan dan alasan wajib (OPS-VAL-066): pasangan akun dan project yang sudah punya saldo awal, atau baris "tanpa rincian" untuk pihak yang sama. Preview dan layar persetujuan menampilkan saldo lama, tambahan, dan hasilnya. Satu alasan boleh dipakai untuk beberapa baris. |
| R-13.11 | **Membatalkan impor.** Pengaju meminta pembatalan dengan alasan, lalu pemegang `opening_balance.approve` yang bukan pengaju menyetujuinya. Semua voucher dan dokumen dari impor itu dibalik dalam satu transaksi, dan statusnya menjadi REVERSED. Setelah itu isi yang sama boleh dimuat lagi. Ditolak bila periodenya CLOSED (ACC-VAL-003) atau ada faktur maupun uang muka yang sudah dipakai di pembayaran; dokumen itu dibatalkan dulu (OPS-VAL-067). Tidak ada pembatalan sebagian. |
| R-13.12 | **Faktur lama yang dicicil** (DOC-25 K63). Satu baris berisi satu angsuran yang belum lunas, dengan nomor angsuran aslinya. Baris dengan PT, jenis saldo, pihak, nomor faktur, dan project yang sama digabung menjadi satu faktur, dan setiap baris menjadi satu jatuh tempo. Preview menampilkan jumlah angsuran dan total sisa per faktur. Baris ditolak bila nomor angsurannya kosong atau kembar, tanggal atau nilai asli fakturnya berbeda, atau total sisanya melebihi nilai asli (OPS-VAL-069). Angsuran yang tertinggal tidak dapat disusulkan lewat file lain (OPS-VAL-065); impornya dibatalkan lalu dimuat ulang (R-13.11). |
| R-13.13 | **Kelebihan bayar pelanggan** (DOC-25 K64) dimuat sebagai total di akun 2123 lewat file saldo awal GL, per PT dan project. Baris piutang bernilai nol atau minus ditolak. Rincian per pelanggan disimpan Accounting di luar sistem. |
| R-13.14 | **Dimuat dua tahap** (DOC-25 K65). Tahap 1 sebelum transaksi pertama: stok, faktur yang belum lunas, data unit dan pembeli, uang pembeli (2121 dan 2122), dan saldo bank. Tahap 2 paling lambat lima hari kerja sesudahnya: saldo lainnya. Kedua tahap memakai tanggal saldo awal yang sama, dan tahap 2 dimuat sebagai impor tambahan dengan alasan (R-13.4). Periode saldo awal tidak ditutup sebelum tahap 2 selesai dan 3900 diperiksa. |
| R-13.15 | **Tagihan kontraktor pertama setelah saldo awal** (DOC-25 K81) menghabiskan 2156 kontrak itu dulu, baru sisanya ke 1463. Finance memecah tagihannya menjadi dua baris: jenis biaya "Pekerjaan sebelum go-live" (akun 2156) dan jenis biaya kontraktor (1463). Baris 2156 tidak diberi rincian unit, karena biayanya sudah ada di daftar biaya awal unit (R-13.5). Saldo 2156 dipantau Accounting sampai nol. Jenis biaya ini **Usulan**. |
| R-13.16 | **Pembeli unit berjalan** (DOC-25 K97, templat DOC-10 §3.22 dan §3.23) dimuat di layar ini, karena isinya uang. Satu berkas Excel per PT dengan dua lembar: Pembeli dan Jadwal bayar. Alurnya sama: preview, ajukan, setujui. Tidak ada voucher, karena uangnya sudah ada di saldo awal 2121 dan 2122. Pelanggan (SCR-42) dan unit (SCR-57) harus sudah dimuat. Setelah disetujui, penjualan, jadwal, dan status unitnya dibuat dalam satu transaksi (DR-OPS-074). Uang yang dibayar sebelum go-live disimpan per angsuran, sehingga angsuran yang sudah lunas tidak terbaca menunggak. [⚠19](terbuka.md#2-ketergantungan-antar-milestone) |
| R-13.17 | **Berkas pembeli ditolak** (OPS-VAL-094) bila: (a) jumlah angsuran, tanpa PPN, tidak sama dengan harga setelah diskon; (b) yang sudah dibayar, atau PPN-nya, melebihi tagihan angsuran itu; (c) satu unit punya dua pembeli aktif, atau unitnya tidak berstatus HOLD; (d) PPJB sudah ditandatangani tetapi nomor atau tanggalnya kosong; (e) kode pelanggan tidak dikenal. NIK tidak punya kolom di berkas ini. Preview juga menampilkan unit HOLD yang belum punya pembeli, supaya unit terjual yang tertinggal terlihat. |
| R-13.18 | **Total uang dibandingkan dengan buku besar.** Total yang sudah dibayar, tanpa PPN, dibandingkan dengan saldo awal 2121 (belum PPJB) dan 2122 (sudah PPJB) per PT dan project. Bila berbeda, muncul OPS-VAL-095 dan alasan wajib diisi, tetapi tidak menahan. Syarat go-live tetap: selisihnya nol, atau seluruhnya dijelaskan oleh daftar pembeli batal yang uangnya belum kembali (DOC-10 §6.1 butir 35). Membatalkan impor ini (R-13.11) mengembalikan unitnya ke HOLD, dan ditolak bila penjualannya sudah dipakai: ada penerimaan, PPJB baru, addendum, atau pengajuan batal (**Usulan**). |

## B. Tutup dan reopen periode (SCR-10, SCR-15)

_FD-14_

**Referensi:** FR-024, FR-025, FR-027, BR-007, SD-04, CFG-I.

**Checklist default:**

| Kode | Item | Jenis | Blocking |
|---|---|---|---|
| CL-01 | Tidak ada voucher DRAFT/SUBMITTED/APPROVED bertanggal di periode | Otomatis | Ya |
| CL-02 | Tidak ada pesan integrasi RECEIVED/PENDING_APPROVAL/TECHNICAL_FAILURE untuk periode [⚠4](terbuka.md#2-ketergantungan-antar-milestone) | Otomatis | Ya |
| CL-03 | Trial Balance periode seimbang | Otomatis | Ya |
| CL-04 | Rekonsiliasi integrasi periode telah dijalankan tanpa item MISSING [⚠4](terbuka.md#2-ketergantungan-antar-milestone) | Otomatis | Ya |
| CL-05 | Akun Saldo Awal Sementara bernilai nol (periode go-live) | Otomatis | Tidak [⚠5](terbuka.md#2-ketergantungan-antar-milestone) |
| CL-06 | Jurnal penyesuaian/akrual telah direview | Manual | Ya |
| CL-07 | Rekonsiliasi semua rekening bank Company untuk periode sudah berstatus SIGNED di sistem (FD-27). *Direvisi v0.2: sebelumnya manual di luar sistem.* [⚠4](terbuka.md#2-ketergantungan-antar-milestone) | Otomatis | Ya |
| CL-08 | Tidak ada saldo project negatif di rekening bersama tanpa penjelasan (ACC-WARN-002) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) | Otomatis | Tidak |
| CL-09 | Tidak ada dokumen operasional (penjualan, pembelian, stok) Draft/Menunggu Persetujuan di periode | Otomatis | Tidak, peringatan (17 Des 2026) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CL-10 | Tidak ada repost valuasi stok berstatus Gagal untuk periode | Otomatis | Tidak, peringatan (17 Des 2026) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠17](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CL-11 | Nilai persediaan buku stok sama dengan saldo GL 1150 per PT dan project (FR-IN-008) | Otomatis | Tidak, peringatan (17 Des 2026) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠8](terbuka.md#3-pertentangan-antar-dokumen) |
| CL-12 | Tidak ada saldo penampung 2150/2155 yang mengendap lama | Otomatis | Tidak, peringatan (17 Des 2026) [⚠4](terbuka.md#2-ketergantungan-antar-milestone) [⚠16](terbuka.md#4-yang-belum-ada-di-dokumen) |
| CL-13 | Tidak ada pemakaian bahan bangunan di project properti yang belum dibagi ke unit atau Kawasan | Otomatis | Tidak, peringatan (28 Des 2026, DOC-25 K44) |

CL-09–CL-13 berlaku bila modul operasional go-live (DOC-18 §13, item ditetapkan 7 Des 2026). Kelimanya **hanya peringatan** dan tidak menahan tutup buku (17 Des 2026, DOC-25 K11); hasil FAIL tetap tercatat di hasil checklist. Sifat ini dapat diubah lewat CFG-I11–I15. Batas umur "lama" pada CL-12 diisi user. Saldo 3900 setelah cut-over diperiksa oleh CL-05.

**Layar Period Closing (SCR-15):** pilih periode → **Jalankan Checklist** → hasil per item (PASS/FAIL/ACCEPTED_EXCEPTION, catatan, reviewer) → **Tutup Periode** aktif bila semua item blocking PASS atau diterima sebagai pengecualian dengan catatan. Untuk periode CLOSED tersedia **Buka Kembali** (alasan wajib). Bagian **Tutup Tahun** (P1, DOC-25 K78) tampil per tahun buku: status dua belas periode → **Pratinjau** jurnal penutup per project (pendapatan, beban, laba atau rugi) → **Tutup Tahun**. Riwayatnya menampilkan setiap jurnal penutup beserta pelaku dan waktunya.

| Aturan | Deskripsi |
|---|---|
| R-14.1 | Item blocking FAIL menahan penutupan (ACC-VAL-023). Item otomatis FAIL tidak dapat diterima sebagai pengecualian; item manual dapat. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) |
| R-14.2 | FDD-11: periode harus ditutup berurutan bila kebijakan aktif. [⚠9](terbuka.md#3-pertentangan-antar-dokumen) [⚠12](terbuka.md#3-pertentangan-antar-dokumen) |
| R-14.3 | Reopen memerlukan `period.reopen` dan alasan (ACC-VAL-022); periode setelahnya tetap dengan statusnya. [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) |
| R-14.4 | Setiap close/reopen tercatat di riwayat status periode dan audit trail. |
| R-14.5 | **Tutup tahun** adalah langkah terpisah dari tutup periode (FR-066, DOC-25 K12, K78). Desember ditutup seperti bulan biasa, dan pembukuan tahun berikutnya tidak menunggu. Tahun buku hanya dapat ditutup bila seluruh periodenya CLOSED dan tahun sebelumnya sudah CLOSED (ACC-VAL-049). |
| R-14.6 | Periode tetap ditutup per Company (PT). Laporan berjenjang menampilkan status kelengkapan tutup buku PT terkait (FD-28). |
| R-14.7 | **Jurnal penutup** disusun sistem: tipe CLOSING, bertanggal hari terakhir tahun buku. Setiap akun INCOME dan EXPENSE dinolkan per akun, Cost Center, dan project, dengan lawan akun peran RETAINED_EARNINGS (3200) pada project yang sama, sehingga tetap seimbang per project (BR-017). Angkanya tidak dapat diubah. Bila tidak ada saldo laba rugi, tahun ditutup tanpa jurnal. |
| R-14.8 | Controller membuka pratinjau, lalu memposting dengan `period.close`, tanpa alur persetujuan dan tanpa `voucher.post` (diputuskan tim proyek 31 Des 2026, DOC-25 K98, terbuka untuk koreksi Finance Controller). Hanya tipe CLOSING yang boleh masuk ke periode CLOSED, selama tahun bukunya masih OPEN. Posting jurnal dan perubahan status tahun terjadi dalam satu transaksi. Bila saldo berubah sejak pratinjau, posting ditolak (ACC-VAL-049). |
| R-14.9 | Karena menyalin saldo yang sudah ada, jurnal penutup tidak diperiksa terhadap akun nonaktif, penugasan project yang sudah berakhir, dan dimensi wajib selain project dan Cost Center. |
| R-14.10 | **Koreksi setelah tahun ditutup**, misalnya dari auditor: **Buka Kembali** pada periodenya (R-14.3) juga mengembalikan tahun bukunya ke OPEN. Setelah koreksi diposting dan periode ditutup lagi, **Tutup Tahun** membuat jurnal penutup tambahan sebesar sisa saldo. Jurnal penutup lama dan status tahun sesudahnya tidak berubah. |
| R-14.11 | Bila 3900 Saldo awal sementara belum nol saat tutup tahun, muncul peringatan dan alasan wajib diisi; tidak memblokir. |
| R-14.12 | Dividen dan cadangan wajib tidak dibuat otomatis. Accounting mencatatnya dengan JOURNAL dari 3200 setelah diputuskan RUPS: cadangan wajib ke 3210 dan dividen ke 2180 (DOC-25 K98, TA-50; kodenya masih dapat diganti sebelum 1 April 2027). |

---

## Perubahan status

| Objek | Perubahan | Pemicu | Permission |
|---|---|---|---|
| Periode | OPEN → CLOSED | Tutup Periode [⚠3](terbuka.md#1-keputusan-yang-memblokir) [⚠11](terbuka.md#3-pertentangan-antar-dokumen) | period.close |
| Periode | CLOSED → OPEN | Buka Kembali [⚠18](terbuka.md#4-yang-belum-ada-di-dokumen) | period.reopen |
| Tahun buku | OPEN → CLOSED | Tutup Tahun, bersama posting jurnal penutup (P1) | period.close |
| Tahun buku | CLOSED → OPEN | Buka Kembali pada salah satu periodenya | period.reopen |
| Impor saldo awal | UPLOADED → VALIDATED/INVALID → PENDING_APPROVAL → APPROVED → POSTED / REJECTED | Preview, Ajukan, Approve | opening_balance.import / .approve |
| Impor saldo awal | POSTED → REVERSED | Pembatalan disetujui (R-13.11) | opening_balance.import / .approve |

## Notifikasi

| Kejadian | Penerima | Kanal |
|---|---|---|
| Periode ditutup/dibuka kembali | ACCOUNTANT, APPROVER, CONTROLLER Company | In-app |

## Pesan

Pesan selalu tampil sebagai kode + teks, lewat kunci terjemahan. Tanda — berarti teks pesannya belum ditulis di dokumen sumber.

| Kode | Kondisi | Teks pesan |
|---|---|---|
| ACC-VAL-003 | Periode tertutup | "Periode {periode} sudah ditutup. Pilih tanggal di periode terbuka atau ajukan reopen." |
| ACC-VAL-013 | Pelanggaran SoD | "Anda tidak dapat menyetujui transaksi yang Anda buat atau sudah Anda setujui pada step lain." |
| ACC-VAL-014 | Tidak memiliki izin | "Anda tidak memiliki izin untuk aksi ini." |
| ACC-VAL-022 | Alasan wajib | "Alasan wajib diisi untuk aksi ini." |
| ACC-VAL-023 | Checklist blocking gagal | "Periode belum dapat ditutup: {jumlah} item checklist wajib belum terpenuhi." |
| ACC-VAL-049 | Tahun buku belum dapat ditutup (DOC-25 K78) | "{n} periode di tahun buku {tahun} belum ditutup." / "Tutup tahun buku {tahun sebelumnya} terlebih dahulu." / "Saldo berubah sejak pratinjau. Muat ulang pratinjau." |
| ACC-WARN-002 | Saldo project di rekening bersama negatif | "Saldo {project} di rekening {rekening} negatif {saldo}: project memakai dana project lain." |
| OPS-VAL-057 | File saldo awal GL memuat akun yang wajib dirinci (BR-OPS-038), atau baris saldo awal rinci tanpa pihak, nomor faktur, atau jatuh tempo. Baris bertanda "tanpa rincian" dikecualikan dari nomor faktur (28 Des 2026, DOC-25 K49) | — |
| OPS-VAL-065 | Saldo awal yang sama dimuat lagi | "Isi file ini sudah dimuat lewat {nomor impor}." / "Faktur {nomor} milik {pihak} sudah ada di saldo awal." |
| OPS-VAL-066 | **Peringatan, alasan wajib.** Akun dan project, atau pihak pada baris "tanpa rincian", sudah punya saldo awal | "{akun} di {project} sudah berisi {saldo lama}. Setelah impor menjadi {hasil}. Isi alasannya." |
| OPS-VAL-067 | Impor saldo awal dibatalkan tanpa alasan, atau dokumennya sudah dipakai di pembayaran | "Isi alasan pembatalan." / "Batalkan dulu pembayaran {nomor}." |
| OPS-VAL-069 | Baris angsuran dari satu faktur tidak cocok | "Isi nomor angsuran yang berbeda untuk tiap baris faktur {nomor}." / "Tanggal atau nilai asli faktur {nomor} berbeda antarbaris." / "Total sisa faktur {nomor} melebihi nilai aslinya." |
| OPS-VAL-094 | Berkas pembeli berjalan tidak dapat diajukan (R-13.17) | "Unit {unit}: jumlah angsuran {jumlah} tidak sama dengan harga {harga}." / "Unit {unit}, angsuran {ke}: yang dibayar melebihi tagihan." / "Unit {unit} sudah punya pembeli aktif." / "Unit {unit}: isi nomor dan tanggal PPJB." |
| OPS-VAL-095 | **Peringatan, alasan wajib** (R-13.18) | "Uang pembeli {project} {jumlah}, saldo {akun} {saldo}. Selisih {selisih}. Isi alasannya." |

## Kriteria uji

| Kode | Kebutuhan | Given / When / Then |
|---|---|---|
| AC-024a | FR-024, P0 | Given periode terbuka dan tanggal valid, when voucher diposting, then tanggal posting diterima. |
| AC-024b | FR-024, P0 | Given periode tertutup, when voucher bertanggal pada periode tersebut diajukan, then sistem menolak sampai prosedur reopen yang berwenang dilakukan. |
| AC-025a | FR-025, P0 | Given pengguna berwenang dan checklist terpenuhi, when periode ditutup, then status periode berubah dan posting baru diblokir. |
| AC-025b | FR-025, P0 | Given pengguna tidak berwenang atau alasan reopen kosong, when aksi dilakukan, then sistem menolak dan status tidak berubah. |
| AC-026a | FR-026, P1 | Given file impor berisi akun/dimensi valid dan seimbang, when preview dilakukan, then sistem menampilkan ringkasan total dan baris yang akan diproses. |
| AC-026b | FR-026, P1 | Given ada baris invalid atau batch tidak seimbang, when preview dilakukan, then error per baris ditampilkan dan tidak ada saldo yang diposting. |
| AC-027a | FR-027, P1 | Given kalender atau saldo awal berubah, when laporan historis dibuat, then perubahan dapat ditelusuri ke event/voucher yang sah. |
| AC-027b | FR-027, P1 | Given perubahan dilakukan tanpa proses terotorisasi, when disimpan, then sistem menolak perubahan. |
| AC-066a | FR-066, P1 | Given seluruh periode 2027 CLOSED, project A berpendapatan Rp 500 juta dan berbeban Rp 300 juta, serta project B berpendapatan Rp 100 juta dan berbeban Rp 150 juta, when Controller menutup tahun 2027, then laba ditahan project A bertambah Rp 200 juta, project B berkurang Rp 50 juta, dan jurnalnya seimbang per project. |
| AC-066b | FR-066, P1 | Given tahun 2027 sudah ditutup, when Laba Rugi 2027 dijalankan, then angkanya sama dengan sebelum ditutup. |
| AC-066c | FR-066, P1 | Given satu periode 2027 masih OPEN, when Controller memilih Tutup Tahun, then ditolak (ACC-VAL-049). |
| AC-066d | FR-066, P1 | Given Desember 2027 CLOSED dan tahun 2027 masih OPEN, when jurnal biasa bertanggal 31 Desember 2027 diposting, then ditolak (ACC-VAL-003), sedangkan jurnal penutup diterima. |
| AC-066e | FR-066, P1 | Given tahun 2027 sudah ditutup, when Controller membuka Desember dengan alasan, Accounting memposting koreksi beban Rp 10 juta, lalu periode dan tahunnya ditutup lagi, then terbentuk jurnal penutup tambahan sebesar Rp 10 juta dan jurnal penutup pertama tidak berubah. |
| AC-066f | FR-066, P1 | Given Accountant tanpa `period.close`, when membuka bagian Tutup Tahun, then tombolnya tidak tersedia dan panggilan langsung ditolak (ACC-VAL-014). |
| AC-MD-010a | FR-MD-010, P0 | Given unit A1 dengan bahan Rp 60.000.000 dan pekerjaan kontraktor Rp 40.000.000, when daftar disetujui, then biaya unit A1 terbaca Rp 100.000.000 dan tidak ada voucher baru. |
| AC-MD-010b | FR-MD-010, P0 | Given total daftar berbeda dari saldo awal 146x project, when diajukan tanpa alasan, then sistem meminta alasan; when alasan terisi, then daftar dapat disetujui. |
| AC-MD-010c | FR-MD-010, P0 | Given SPK Rp 100.000.000, pekerjaan selesai Rp 60.000.000, sudah ditagih Rp 40.000.000 (dipotong uang muka Rp 8.000.000 dan retensi Rp 2.000.000), uang muka Rp 20.000.000, dan semua tagihan lunas, when saldo awal dimuat, then 2156 = Rp 20.000.000, 2165 = Rp 2.000.000, 1161 = Rp 12.000.000, dan utang bersihnya Rp 10.000.000, sama dengan pekerjaan selesai dikurangi yang sudah dibayar (DOC-25 K81). |
| AC-MD-010d | FR-MD-010, P0 | Given saldo 2156 itu, when tagihan berikutnya dengan nilai pekerjaan Rp 30.000.000 dicatat, then 2156 menjadi nol dan 1463 bertambah Rp 10.000.000, sehingga biaya kontraktor unit itu Rp 70.000.000. |
| AC-MD-010e | FR-MD-010, P0 | Given satu project dipakai PT A dan PT B, when keduanya mengajukan biaya awal Kawasan, then keduanya diterima; when PT A mengajukan Kawasan lagi, then ditolak. |
| AC-MD-011a | FR-MD-011, P0 | Given faktur vendor Rp 200.000.000 yang sudah dibayar Rp 50.000.000, when saldo awal disetujui, then faktur bersisa Rp 150.000.000 dapat dipilih saat membuat pembayaran, dan stok serta PPN tidak berubah. |
| AC-MD-011b | FR-MD-011, P0 | Given bank Rp 600.000.000 dan modal Rp 500.000.000 sudah dimuat per akun, when utang Rp 500.000.000 dan piutang Rp 400.000.000 dimuat per faktur, then saldo 3900 nol. |
| AC-MD-011c | FR-MD-011, P0 | Given file saldo awal GL memuat akun 2110, when diajukan, then ditolak OPS-VAL-057. |
| AC-MD-011d | FR-MD-011, P0 | Given baris bertanda "tanpa rincian" tanpa nomor faktur, when diajukan, then diterima dan ditandai di laporan umur. |
| AC-MD-011e | FR-MD-011, P0 | Given faktur vendor Rp 40.000.000 dengan empat angsuran Rp 10.000.000 dan angsuran pertama sudah lunas, when angsuran 2, 3, dan 4 (jatuh tempo 28 Februari, 31 Maret, dan 30 April 2027) dimuat sebagai tiga baris dalam satu file, then terbentuk satu faktur bersisa Rp 30.000.000, dan laporan umur per 15 April 2027 menampilkan Rp 10.000.000 belum jatuh tempo, Rp 10.000.000 lewat 1–30 hari, dan Rp 10.000.000 lewat 31–60 hari. |
| AC-MD-011f | FR-MD-011, P0 | Given angsuran 2 dan 3 dari satu faktur sudah dimuat, when angsuran 4 dimuat lewat file lain, then ditolak OPS-VAL-065; when impor pertama dibatalkan dan ketiga angsuran dimuat ulang, then diterima. |
| AC-MD-011g | FR-MD-011, P0 | Given dua baris dengan nomor faktur yang sama tetapi nomor angsurannya kosong atau sama, when diajukan, then ditolak OPS-VAL-069. |
| AC-MD-011h | FR-MD-011, P0 | Given faktur dari AC-MD-011e, when dibayar Rp 15.000.000 tanpa memilih angsuran, then angsuran 2 lunas dan angsuran 3 bersisa Rp 5.000.000. |
| AC-MD-011i | FR-MD-011, P0 | Given pelanggan A berutang Rp 100.000.000 dan pelanggan B lebih bayar Rp 5.000.000, when kelebihan B ditulis sebagai piutang minus, then baris itu ditolak; when Rp 5.000.000 dimuat di akun 2123 lewat file total per akun, then piutang tetap Rp 100.000.000 dan 3900 bernilai nol setelah seluruh saldo awal dimuat. |
| AC-MD-012a | FR-MD-012, P0 | Given saldo awal bank Rp 500.000.000 sudah diposting, when file yang sama disimpan ulang dengan nama lain lalu diajukan, then ditolak OPS-VAL-065 dan saldo bank tetap Rp 500.000.000. |
| AC-MD-012b | FR-MD-012, P0 | Given bank di suatu project sudah berisi Rp 500.000.000, when file berbeda menambah Rp 20.000.000 ke akun dan project itu, then sistem menampilkan 500.000.000, 20.000.000, dan 520.000.000 serta meminta alasan; when alasan terisi, then impor dapat diajukan. |
| AC-MD-012c | FR-MD-012, P0 | Given faktur INV-018 dari satu vendor sudah dimuat untuk satu project, when faktur itu ada di file kedua, then barisnya ditolak; when faktur yang sama dimuat untuk project lain sebagai pecahannya, then diterima. |
| AC-MD-012d | FR-MD-012, P0 | Given impor yang salah sudah diposting dan belum ada pembayarannya, when Controller menyetujui pembatalannya, then semua jurnalnya dibalik, statusnya Dibatalkan, dan file yang sama dapat dimuat lagi. |
| AC-MD-012e | FR-MD-012, P0 | Given satu faktur dari impor itu sudah dibayar, when pembatalan diajukan, then ditolak OPS-VAL-067 dengan nomor pembayarannya. |
| AC-PROP-10i | R-13.16–R-13.18 | Given total uang pembeli berbeda dari saldo 2121 atau 2122, when berkas diajukan tanpa alasan, then OPS-VAL-095 meminta alasan; when alasan diisi, then berkas dapat diajukan. |
| AC-PROP-10j | R-13.16–R-13.18 | Given berkas pembeli yang sudah disetujui, when isi yang sama diunggah lagi, then ditolak OPS-VAL-065 (DOC-25 K97). |

## Aturan yang dirujuk

| Kode | Aturan |
|---|---|
| BR-007 | Periode tertutup memblokir posting baru ke periode tersebut. Reopen memerlukan izin khusus, alasan, dan audit trail. Satu pengecualian: jurnal penutup tahun yang disusun sistem (FR-066), selama tahun bukunya belum ditutup. |
| SOD-03 | Pengaju impor saldo awal, atau pembatalannya, tidak dapat menyetujui pengajuan yang sama. |
| BR-OPS-028 | Saldo awal persediaan hanya lewat Stock Reconciliation Opening (D 1150 / K 3900); impor saldo awal GL (FD-13) tidak boleh berisi akun persediaan; saldo 3900 wajib nol setelah cut-over. |
| BR-OPS-038 | Akun 1120, 1160, 1161, 2110, 2160, dan 2165 hanya dimuat lewat saldo awal rinci (FR-MD-011), tidak lewat impor saldo awal GL (FD-13), dengan pola yang sama seperti persediaan di BR-OPS-028. Dokumen bertanda saldo awal tidak membentuk SLE, tidak mencatat PPN, dan tidak dihitung ke sisa RAB (28 Des 2026, DOC-25 K49). |
| BR-OPS-039 | Satu faktur lama hanya boleh dimuat sekali per PT, jenis saldo, pihak, nomor, dan project. Impor yang dibatalkan tidak dihitung, sehingga datanya boleh dimuat ulang. Faktur baru setelah go-live ditolak bila nomornya sudah ada di saldo awal vendor yang sama (29 Des 2026, DOC-25 K57). |
| BR-OPS-040 | Faktur lama yang dicicil dimuat satu baris per angsuran yang belum lunas, semuanya dalam satu file, lalu digabung menjadi satu faktur dengan satu jatuh tempo per angsuran. Total sisanya tidak melebihi nilai asli faktur. Dipakai untuk piutang dan utang usaha (29 Des 2026, DOC-25 K63). |
| BR-OPS-041 | Kelebihan bayar pelanggan adalah utang, bukan piutang minus. Saldo lamanya dibereskan di buku lama sebelum cut-over; sisanya dimuat sebagai total di akun 2123 per PT dan project, dan Accounting menyimpan daftar namanya. Setelah go-live, kelebihan lama maupun baru dikembalikan lewat Payment Entry yang diverifikasi Accounting (R-33.7). Jurnal D 2123 / K 1120 hanya dipakai bila terpaksa dan tidak mengurangi sisa faktur di sistem. Uang pembeli unit tidak memakai aturan ini (29 Des 2026, DOC-25 K64). |
| BR-OPS-048 | Pekerjaan kontraktor yang selesai tetapi belum ditagih saat cut-over dimuat di akun 2156 sebesar pekerjaan selesai dikurangi pekerjaan yang sudah **ditagih**. Akun ini hanya untuk saldo awal. Tagihan berikutnya menghabiskannya dulu, sehingga biaya unit tidak tercatat dua kali (30 Des 2026, DOC-25 K81; diputuskan tim proyek 31 Des 2026, K98, terbuka untuk koreksi Accounting). |

## Sumber

| Isi | Dokumen |
|---|---|
| Desain fungsional FD-13, FD-14 | [DOC-09](../../acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5; role §3; pesan §6 |
| Kebutuhan | [DOC-02](../../acuan/spesifikasi/Kebutuhan-Sistem-Accounting_DOC-02.md) §6, [DOC-18](../../acuan/spesifikasi/Kebutuhan-Modul-Operasional_DOC-18.md) (FR-MD, BR-OPS) |
| Kriteria uji | [DOC-03](../../acuan/spesifikasi/User-Story-dan-Kriteria-Uji_DOC-03.md) |
| Parameter | [DOC-10](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2; template §3.7, §3.7A, §3.22, §3.23; kriteria siap go-live §6.1 |
| Contoh tampilan | [Mockup menu](../../acuan/mockup/Mockup-Menu.html) |
