# Rekening bank dan rekonsiliasi (M11): keputusan

## Sudah diputuskan

| Keputusan | Tanggal | Rujukan |
|---|---|---|
| Mengubah pemosting jurnal bank, izin satu orang mengerjakan dua peran, dan larangan saldo minus perlu persetujuan Finance Controller. Batas peringatan saldo langsung berlaku. Diputuskan tim proyek (K98), terbuka untuk koreksi | 31 Des 2026 | DOC-25 K93, K98 |
| Tombol "Anggap sama semua" untuk baris mirip dibuat hanya bila contoh file bank membuktikan keterangan mingguan dan bulanan memang berbeda | 31 Des 2026 | DOC-25 K92 |
| Satu mutasi bank boleh dicocokkan dengan beberapa jurnal, atau sebaliknya, secara manual dan dengan total yang sama, sejak go-live. Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi | 29 Des 2026 | DOC-25 K59, TA-36 |
| Rekening koran yang sama ditolak. Yang tumpang tindih sebagian dimuat tanpa menggandakan mutasi, dan saldonya diperiksa | 29 Des 2026 | DOC-25 K58 |
| Finance project melihat uang masuk yang belum dicatat saat memeriksa bukti bayar. Bukti tetap diterima walau rekening korannya belum dimuat. Impor dan rekonsiliasi tetap di Finance HO | 27 Des 2026 | DOC-25 K37 |
| Treasury Grup dipegang Finance HO. Finance HO mengunggah rekening koran, mencocokkan, menyiapkan jurnal dari rekening koran, serta merekonsiliasi dan menandatangani semua rekening semua PT. Staf Finance HO menyiapkan, atasannya di Finance HO menandatangani, jadi penyiap dan penanda tangan tetap dua orang berbeda. Finance BU dan Finance project tidak merekonsiliasi; mereka menjelaskan dan melengkapi bukti mutasi yang belum cocok | 18 Des 2026 | DOC-25 K25, CFG-P02, CFG-P03 |
| Finance mengelola rekening, pemindahan dana antar-project, dan parameter grup | 17 Des 2026 | DOC-25 K8 |
| Lama uang masuk boleh belum dikenal pengirimnya adalah isian pengaturan (CFG-B14). Bila lewat, muncul peringatan. Nilainya menyusul dari Finance | 17 Des 2026 | DOC-25 K17 |
| Satu rekening hanya untuk satu PT. Rekening yang sekarang dipakai bersama beberapa PT dipisah sebelum go-live | 16 Des 2026 | DOC-25 A5 |
| Kode akun rekening bank: 1112 diikuti nomor urut 01 sampai 99 | 16 Des 2026 | DOC-25 A1 |
| Uang masuk yang belum diketahui pengirimnya punya akun penampung sendiri. Nomor akunnya dibahas di workshop COA | 16 Des 2026 | DOC-25 TA-02 |
| Peringatan muncul bila saldo project di rekening bersama di bawah Rp 100.000.000. Batasnya bisa dibedakan per rekening | 7 Des 2026 | CFG-P04 |
| Pencocokan otomatis: nominal sama, selisih tanggal paling lama 3 hari, dan nomor referensi bila ada | 7 Des 2026 | CFG-Q04 |
| Satu rekening boleh dipakai beberapa project dalam PT yang sama | 1 Des 2026 | D-ORG-02 |
| Rekonsiliasi dilakukan di tingkat grup | 1 Des 2026 | D-ORG-03 |
| Saldo project yang minus cukup diberi peringatan, tidak diblokir | 1 Des 2026 | D-ORG-07 |
| Rekening koran diunggah dalam bentuk file CSV dulu. Sambungan langsung ke bank menyusul | 1 Des 2026 | D-ORG-09 |

## Perlu dijawab

| No | Pertanyaan | Bila belum dijawab | Siapa |
|---|---|---|---|
| 1 | Bank apa saja yang dipakai, dan apakah bank menyediakan virtual account per project? Mohon contoh file mutasi mingguan dan koran bulanan dari tiap bank, untuk minggu yang sama, paling lambat 8 Januari 2027 (CFG-Q05, R-BANK-05, TA-59) | Unggah rekening koran belum bisa dibangun, sehingga pencocokan masih manual | Treasury Grup (Finance HO) |

### Dikumpulkan setelah fase development

Data dan kebiasaan kerja ini tidak menahan pembangunan sistem (DOC-25 K17).

| No | Yang dibutuhkan | Bila belum ada | Siapa |
|---|---|---|---|
| 2 | Apa daftar semua rekening per PT, project mana yang memakai tiap rekening, dan transfer atau cek apa yang belum cair pada tanggal go-live? (CFG-Q03) | Rekening belum bisa diisi dan PT belum bisa diaktifkan. Rekonsiliasi bulan pertama juga akan selisih | Finance HO (Treasury Grup), Finance |
| 3 | Rekening mana yang sekarang dipakai lebih dari satu PT, dan kapan dipisah? Usulannya daftar 15 Januari 2027 dan rekening pengganti siap 26 Februari 2027 (TA-05, DOC-25 K93) | Rekening itu tidak bisa dimasukkan ke sistem saat go-live | Finance |

Nomor yang tidak ada di tabel sudah dijawab, digabung ke pertanyaan lain, atau dipindah ke usulan di bawah (disaring 17 dan 31 Des 2026).

## Dipakai sebagai usulan

Tidak perlu dijawab. Sistem dibangun dengan cara ini, kecuali ada yang keberatan. Ini usulan System Analyst, belum keputusan.

| Hal | Yang dipakai |
|---|---|
| Tanda tangan rekonsiliasi | Satu tanda tangan, oleh atasan di Finance HO yang bukan penyiapnya (DOC-25 K25) |
| Jurnal biaya admin dan bunga bank | Finance HO (Treasury Grup) menyiapkan, Accounting PT memposting (CFG-P01) |
| Persetujuan pemindahan dana antar-project (SOP-22) | Mengikuti aturan persetujuan jurnal di PT itu |
| Uang masuk tanpa kode project | Finance HO (Treasury Grup) memilih project-nya satu per satu, dengan keterangan dan bukti dari Finance BU atau Finance project |
| Kas kecil per cabang (TA-18, tetap ditahan menurut DOC-25 K93) | Tidak dibangun dulu |
| Seberapa sering mutasi bank dimuat (DOC-25 K37) | Finance HO memuat mutasi tiap minggu. Rekening koran bulanan tetap dipakai untuk rekonsiliasi |
| Pembagian tugas di Finance | Finance Administrator mendaftarkan rekening dan mengubah parameter grup, Accountant mencatat pemindahan dana (DOC-25 K8) |
| Nilai berstatus *Rekomendasi* di [aturan.md](aturan.md) | Dipakai apa adanya. Persetujuannya diminta sekali untuk semua modul ([README](../../README.md#nilai-rekomendasi)) |

## Sedang ditangani tim teknis

| Hal | Dampak ke bisnis |
|---|---|
| Urutan pembangunan: data rekening dibutuhkan lebih awal daripada rekonsiliasinya | Pendaftaran rekening kemungkinan siap lebih dulu. Unggah rekening koran menyusul |
| Membatasi project per rekening | Sementara semua project milik PT itu boleh memakai rekeningnya |
| Pembatalan jurnal yang mutasi banknya sudah dicocokkan | Sementara pencocokannya dibatalkan dulu. Bila sudah ditandatangani, rekonsiliasinya dibuka kembali dengan alasan |

Rinciannya di [terbuka.md](https://github.com/itdepartementisykariman/Alirgo/blob/functional-architectures/sisi-teknis/modul/bank/terbuka.md) sisi teknis.

Bila sebuah pertanyaan sudah dijawab, pindahkan ke tabel **Sudah diputuskan** beserta tanggalnya, lalu perbarui [aturan.md](aturan.md).

## Sumber

[DOC-13](../../acuan/kebutuhan/Struktur-Organisasi_DOC-13.md) §1A dan §3.5, [DOC-25](../../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) §5 dan §7, [DOC-10](../../panduan/Buku-Kerja-Konfigurasi_DOC-10.md) §2.P dan §2.Q, [Kartu Treasury](../../alur-proses/Kartu-Alur-Treasury-Kas-Bank.html).
