# Saldo awal dan tutup buku (M7): aturan

## Aturan yang selalu berlaku

| Aturan | Kenapa | Kode |
|---|---|---|
| Periode yang sudah ditutup menolak semua pencatatan baru, termasuk pembatalan jurnal lama | Angka yang sudah dilaporkan tidak berubah diam-diam | BR-007 |
| Periode hanya bisa ditutup bila semua syarat wajib di checklist terpenuhi | Laporan bulanan tidak keluar dengan transaksi yang tertinggal | R-14.1 |
| Syarat yang diperiksa sistem tidak bisa dilewati dengan alasan. Hanya syarat yang diperiksa manual yang boleh dikecualikan, dengan catatan | Masalah diperbaiki di sumbernya | R-14.1 |
| Periode ditutup berurutan. November tidak bisa ditutup bila Oktober masih terbuka | Tidak ada bulan lama yang masih bisa diisi | R-14.2, FDD-11 |
| Semua rekening bank PT harus sudah direkonsiliasi dan ditandatangani sebelum bukunya ditutup | Saldo bank di laporan cocok dengan rekening koran | CL-07, R-27.6 |
| Membuka kembali periode hanya bisa dilakukan pemegang izinnya, dengan alasan. Bulan setelahnya tidak ikut terbuka | Koreksi tetap terkendali dan tercatat | R-14.3 |
| Setiap PT menutup bukunya sendiri | Setiap PT punya pembukuan sendiri. Laporan BU dan Project menunjukkan berapa PT yang sudah tutup | R-14.6 |
| Tahun buku ditutup terpisah dari Desember, dan hanya bila seluruh bulannya serta tahun sebelumnya sudah tertutup | Pembukuan tahun berikutnya tidak menunggu audit | R-14.5, DOC-25 K78 |
| Jurnal penutup tahun disusun sistem. Controller memeriksa lalu mempostingnya, dan angkanya tidak bisa diubah | Laba yang dipindahkan sama dengan laporan | R-14.7, R-14.8 |
| Dividen dan cadangan wajib tidak dibuat otomatis. Accounting menjurnalnya setelah diputuskan RUPS | Keputusan pemegang saham bukan hitungan sistem | R-14.12 |
| Yang mengunggah saldo awal tidak boleh menyetujuinya | Saldo awal diperiksa orang kedua | SOD-03 |
| File saldo awal masuk seluruhnya atau tidak sama sekali. Satu baris salah menahan seluruh file | Pembukaan buku tidak setengah jadi | R-13.2 |
| Utang, piutang, retensi, dan uang muka vendor dimasukkan per faktur, kontrak, atau orang, sebesar sisanya. Akunnya tidak boleh ada di file total per akun | Umur tagihan lama terlihat, dan tagihannya bisa dibayar di sistem | BR-OPS-038, DOC-25 K49 |
| Faktur lama yang dicicil ditulis satu baris per angsuran yang belum lunas, semuanya dalam satu file | Umur tagihan dihitung per jatuh tempo | BR-OPS-040, DOC-25 K63 |
| Saldo awal yang sama ditolak bila dimuat dua kali. Impor yang salah dibatalkan utuh, dengan alasan dan persetujuan Controller | Saldo tidak tercatat ganda | BR-OPS-039, DOC-25 K57 |
| Kelebihan bayar pelanggan adalah utang, bukan piutang minus. Sisanya dimuat total di akun 2123 | Piutang dan utang tidak saling menutupi | BR-OPS-041, DOC-25 K64 |
| Pekerjaan kontraktor yang selesai tetapi belum ditagih dimuat di akun 2156. Tagihan berikutnya menghabiskannya dulu | Biaya unit tidak tercatat dua kali | BR-OPS-048, DOC-25 K81, K98 (terbuka untuk koreksi Accounting, TA-52) |
| Saldo awal dimuat dua tahap. Periode saldo awal tidak ditutup sebelum tahap 2 selesai dan akun 3900 diperiksa | Transaksi pertama tidak menunggu semua saldo selesai | R-13.14, DOC-25 K65 |
| Saldo awal persediaan hanya masuk lewat hitung fisik pembukaan. Setelah itu, akun 3900 Saldo awal sementara harus nol | Nilai persediaan tidak tercatat dua kali | BR-OPS-028, R-13.3 |

## Nilai yang perlu ditetapkan

**Status:** *Ditetapkan* berarti sudah diputuskan. *Rekomendasi* berarti nilai awal yang diusulkan dan masih menunggu persetujuan pemilik keputusan. *Diputuskan tim proyek* berarti dipakai sejak 31 Des 2026 tanpa menunggu pemiliknya (DOC-25 K98), dan masih bisa dikoreksi. *Perlu dijawab* berarti nilainya belum ada. Tanda 🔒 berarti sulit atau tidak bisa diubah setelah dipakai.

| Kode | Parameter | Pilihan | Nilai | Status | Pemilik keputusan |
|---|---|---|---|---|---|
| CFG-I01 | CL-01 Tidak ada voucher DRAFT/SUBMITTED/APPROVED di periode | Aktif, blocking | Aktif, blocking | Rekomendasi | Controller |
| CFG-I02 | CL-02 Tidak ada pesan integrasi tertunda/gagal untuk periode | Aktif, blocking | Aktif, blocking | Rekomendasi | Controller |
| CFG-I03 | CL-03 Trial Balance seimbang | Aktif, blocking | Aktif, blocking | Rekomendasi | Controller |
| CFG-I04 | CL-04 Rekonsiliasi integrasi tanpa item MISSING | Aktif, blocking | Aktif, blocking | Rekomendasi | Controller |
| CFG-I05 | CL-05 Saldo Awal Sementara bernilai nol | Aktif, blocking / non-blocking | Aktif, non-blocking | Rekomendasi | Controller |
| CFG-I06 | CL-06 Review jurnal penyesuaian/akrual | Aktif, manual, blocking | Aktif, blocking | Rekomendasi | Controller |
| CFG-I07 | CL-07 Rekonsiliasi semua rekening bank PT sudah ditandatangani di sistem (FD-27) | Aktif, **otomatis**, blocking | Aktif, otomatis, blocking | Rekomendasi | Controller, Treasury Grup |
| CFG-I08 | Item checklist tambahan klien | Daftar | Tambahan di luar CL-01–CL-13 (item modul operasional ada di CFG-I11–I15) | Rekomendasi | Controller |
| CFG-I09 | Target hari kerja penutupan (H+n) | Angka | H+5 — **Ditetapkan (7 Des 2026, penerapan usulan)** | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-I10 | CL-08 Tidak ada saldo project negatif di rekening bersama tanpa penjelasan | Aktif, otomatis, **tidak blocking** | Aktif, tidak blocking | Rekomendasi | Controller, Treasury Grup |
| CFG-I11 | CL-09 Tidak ada dokumen operasional Draft/Menunggu Persetujuan di periode | Aktif, otomatis, blocking / non-blocking | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11) | Ditetapkan 17 Des 2026 | Controller |
| CFG-I12 | CL-10 Tidak ada repost valuasi stok Gagal untuk periode | Aktif, otomatis, blocking / non-blocking | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11) | Ditetapkan 17 Des 2026 | Controller |
| CFG-I13 | CL-11 Nilai persediaan buku stok sama dengan GL 1150 per PT dan project | Aktif, otomatis, blocking / non-blocking | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11) | Ditetapkan 17 Des 2026 | Controller |
| CFG-I14 | CL-12 Tidak ada saldo 2150/2155 mengendap lama (batas umur dalam hari) | Aktif, otomatis; Angka | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11); batas umur diisi user | Ditetapkan 17 Des 2026 | Controller |
| CFG-I15 | CL-13 Tidak ada pemakaian bahan bangunan yang belum dibagi ke unit atau Kawasan | Aktif, otomatis, blocking / non-blocking | Aktif di PT properti, **tidak blocking (peringatan)** — Ditetapkan 28 Des 2026 (DOC-25 K44) | Ditetapkan 28 Des 2026 | Controller |
| CFG-M01 | Tanggal cut-over / tanggal saldo awal | Tanggal | **31 Maret 2027**, transaksi pertama 1 April (DOC-25 K65); Diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Selalu akhir bulan dan dalam periode OPEN. Berlaku untuk setiap PT yang masuk ERP: PT lama membawa saldo awal, PT baru mulai dari nol. Akun laba rugi berisi total sejak awal tahun, jadi laba rugi per bulan sebelum tanggal ini dibaca dari catatan lama | Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | Finance Controller + Data Migration Lead |
| CFG-M02 | Akun penyeimbang Saldo Awal Sementara | Akun ekuitas | 3900 Saldo awal sementara — **Ditetapkan (7 Des 2026, penerapan usulan)**; wajib nol setelah cut-over, termasuk setelah saldo awal stok (§4.5) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-M03 | Granularitas saldo awal | Per akun / per akun + Cost Center / + dimensi | Per akun + project untuk Neraca; per akun + project + Cost Center untuk akun Laba Rugi (project wajib di setiap baris dan batch seimbang per project: R-08.5, BR-017). Dimensi wajib lain mengikuti pengaturan PT. **Utang, piutang, retensi, dan uang muka vendor per faktur, kontrak, atau orang (§3.7A, DOC-25 K49)** | Rekomendasi | Finance Controller |
| CFG-M04 | Cakupan migrasi transaksi historis | Saldo saja / saldo + histori | Saldo saja — **Ditetapkan (7 Des 2026, penerapan usulan)** (Q-016); stok juga hanya saldo per tanggal cut-over (DOC-19 §9.1) | Ditetapkan 7 Des 2026 | Finance Controller |
| CFG-M05 | Penanggung jawab sign-off rekonsiliasi saldo awal | Nama/peran | Finance Controller | Rekomendasi | Sponsor bisnis |

## Pemisahan tugas

| Kode | Aturan |
|---|---|
| SOD-03 | Pengaju impor saldo awal, atau pembatalannya, tidak dapat menyetujui pengajuan yang sama. |

Saldo awal disetujui Finance Controller (WFT-16, DOC-25 K50). Jurnal penutup tahun tidak memakai penyetuju kedua: diputuskan tim proyek (K98), terbuka untuk koreksi (TA-50).

## Sumber

[DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2, §3.7, dan §3.7A, dan [DOC-09](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/acuan/spesifikasi/Spesifikasi-Fungsional_DOC-09.md) §5.
