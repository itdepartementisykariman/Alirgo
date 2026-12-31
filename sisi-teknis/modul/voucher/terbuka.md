# Terbuka: Voucher, persetujuan, dan posting (M3, M4)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/voucher/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

Tidak ada keputusan yang memblokir.

M3 dan M4 boleh dimulai. Panggil persetujuan lewat satu service. `VOUCHER_STATUS_HISTORY` tetap dipakai (DOC-24 §11.2). Struktur tabel dikunci 15 Januari 2027, dan Tech Lead mengoreksi sambil jalan (DOC-25 K98).

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Satu modul workflow (DOC-24) untuk voucher dan dokumen operasional (OQ-WF-01, DOC-25 K5, [ADR-007](../../keputusan/ADR-007_Model-Persetujuan.md)). Tabel `WORKFLOW_*` masuk ERD di [DOC-06](../../acuan/erd/Model-Data-Accounting_DOC-06.md) §5.4A, dan `APPROVAL_*` dihapus (K50, 28 Des 2026). SCR-09 digantikan SCR-59 (FD-49, K73). Saldo awal disetujui Controller lewat WFT-16 (OQ-WF-02 ditutup) | Tidak ada |
| 2 | Voucher Pengeluaran diverifikasi Accounting, lalu diotorisasi Finance (OQ-FIN-10, K6). Mulai Rp 50.000.000 termasuk PPN perlu persetujuan kedua dari Finance Controller, yaitu orang yang berbeda (K67). Diputuskan tim proyek (K98), terbuka untuk koreksi Finance | Nama penyetuju tiap PT tetap ditagih (TA-41). Pakai data contoh untuk uji M4 |
| 3 | Verifikasi Payment Entry memakai tahap Pending Verification di WFT-01 (DOC-24 §10.2, K5). Payment Entry dari Voucher Pengeluaran yang sudah diotorisasi tidak diverifikasi lagi (K6) | Lihat butir 28 |
| 4 | Cabang = sub-project di bawah project (K27, 18 Des 2026, HD-08 ditutup). Tidak ada kolom Cabang tersendiri | Tidak ada |
| 5 | Jurnal per PT dibentuk saat **otorisasi voucher** (K20). Kolom posting sudah ada, dan setiap voucher menunjuk satu Purchase Invoice (K94, DOC-20 §4.7C) | Accounting menyetujui utang dicatat ke 2110 (M17) |
| 9 | Langkah DBO dikenali dari role-nya. DBO mendapat role `BU_APPROVER`, yang hanya dapat diberikan untuk BU atau project (K77, 30 Des 2026, DR-034). DBO tidak memegang `voucher.approve`, jadi alur voucher (WFT-01) tidak punya langkah DBO: tingkat 1 `APPROVER` per PT, tingkat 2 `CONTROLLER` | Tidak ada |
| 11 | Dua tingkat ditulis sebagai dua langkah berurutan dalam satu alur, bukan dua baris aturan (K73, FD-49 R-49.1, R-49.3). Bentrok syarat diperiksa per transisi (WF-VAL-009), dan rentang tanpa penyetuju ditolak (WF-VAL-012) | Tidak ada |
| 23 | Persetujuan otomatis hanya untuk langkah DBO dan hanya bagi DBO tetap, bukan penggantinya (K87, SOD-01, BR-WF-05). Alur voucher tidak punya langkah DBO, jadi voucher tidak pernah lolos lewat jalur ini | Tidak ada |

## 2. Ketergantungan antar-milestone

**6. Voucher manual di M3 memerlukan persetujuan, padahal persetujuan baru dibangun di M4.** Kriteria M3 berbunyi "Voucher manual bisa diposting". Tipe JOURNAL berisi `Perlu approval = Ya` (CFG-G02), dan tanpa aturan approval submit ditolak (ACC-VAL-030).

**Default sementara:** di M3, uji memakai tipe voucher dengan `requires_approval = false`, sehingga langkah 1 FD-09 langsung memberi status APPROVED. Jangan menambah jalan pintas di kode.

**7. Sebagian validasi voucher memakai data dari modul lain.**

| Validasi | Butuh | Tersedia di |
|---|---|---|
| Project ditugaskan ke PT (R-08.5) | `PT_PROJECT_ASSIGNMENT` | M9, dikerjakan sebelum M3 |
| Dimensi wajib dan filter dimensi | FD-06 | M6 |
| Baris bank wajib punya rekening (R-08.7), Bank Entry, Contra Entry | `BANK_ACCOUNT` | M11 |
| PT sudah aktif (ACC-VAL-032) | Syarat aktivasi PT | Lihat [terbuka Fondasi](../fondasi/terbuka.md) |

DOC-17 §10 mengusulkan M6 dikerjakan paling lambat bersama M3, dengan alasan Cabang wajib mengubah validasi posting; alasan itu gugur sejak cabang menjadi sub-project (DOC-25 K27). DOC-12 §9 masih menaruh M6 setelahnya, dan DOC-12 yang berlaku.

**Saran:** ikuti usulan DOC-17 untuk M6, dan buat master rekening bank minimal lebih awal. **Default sementara:** jalankan validasi dimensi dari metadata sejak M3; uji baris bank dengan data seed.

**8. Jurnal antar-PT (FD-30) dan template jurnal (FD-32) tidak tercantum di milestone mana pun.** Tabel DOC-12 §9 menulis M3 = FD-08 dan FD-10, M4 = FD-09, FD-11, FD-12. DOC-17 §10 menaruh keduanya di Fase 2.

**Saran:** kerjakan FD-30 di M4 sesudah reversal, karena pembatalannya memakai reversal. FD-32 boleh menyusul, sesudah FD-30.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 10 | Voucher APPROVED yang gagal diposting | DOC-11 SOP-07: bila posting gagal karena ACC-VAL-016, minta approver menolak voucher | R-08.11 dan DR-013 (DOC-25 K84): APPROVED tidak kembali ke tahap sebelumnya, dan DOC-24 WFT-01 hanya punya transisi APPROVED → POSTED. Voucher tertahan dan menahan tutup buku (CL-01) | Jangan buat transisi baru dulu. Minta keputusan System Analyst; usulan: APPROVED ke REJECTED oleh penyetuju, dengan alasan, dan DR-013 menyebutnya sebagai pengecualian |
| 13 | Round-off dan seimbang per project | RP-004 dan AC-037c: sistem menambah **satu** baris round-off per voucher | DR-021 dan BR-017: voucher harus seimbang di **setiap** project. Bila selisih ada di dua project, satu baris tidak cukup. Project dan dimensi baris round-off juga tidak ditentukan, kecuali untuk dokumen operasional (R-41.8) | Satu baris round-off per project yang selisih. Batas tetap dihitung per voucher. `balance_tolerance` tetap 0 |
| 14 | Reversal untuk voucher dokumen operasional | R-11.1 dan R-11.3: tombol **Reversal** ada di voucher POSTED, dan reversal perlu persetujuan (CFG-G02) | R-41.5: Cancel dokumen langsung membentuk reversal dalam transaksi yang sama. R-41.9: voucher ini hanya dikoreksi lewat dokumen sumbernya (**Asumsi**, perlu konfirmasi Finance) | Sembunyikan tombol untuk voucher yang punya dokumen sumber. Reversal dari Cancel tidak memerlukan persetujuan voucher |
| 15 | Kunci idempotensi posting manual | R-10.2: satu kunci per permintaan dari layar | DOC-17 §6.1 dan DOC-12 §6.4: `<document_type>:<document_id>:<EVENT>:<posting_version>`, berlaku juga untuk voucher manual (**Usulan standar SA**) | Format DOC-17. DR-010 tetap menjadi pengaman terakhir |
| 17 | Waktu pemberian nomor | CFG-G06 dan DOC-06 D-05: boleh `ON_POST` atau `ON_SAVE` | R-08.3, R-07.3, dan AC-039b: draft batal tidak pernah bernomor, dan nomor tanpa celah. `ON_SAVE` melanggar keduanya | Untuk voucher GL bangun `ON_POST` saja, dan jangan tampilkan pilihan `ON_SAVE`. `ON_SAVE` hanya untuk dokumen operasional seperti Purchase Request dan PO (QD-OPS-11) |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 20 | `VOUCHER` tidak punya kolom untuk field **Jenis entri** dan **Referensi eksternal** yang ada di SCR-12. `entry_type` hanya ada di `JOURNAL_TEMPLATE` | Tambah dua kolom di `VOUCHER`. Nilai jenis entri sama dengan `JOURNAL_TEMPLATE.entry_type` |
| 21 | Isian panel **Pasangan antar-PT** tidak punya tempat simpan. `VOUCHER_LINE` hanya punya `counterparty_company_id`, padahal akun lawan, project, dan rekening PT lawan harus bertahan dari draft sampai posting. Panel juga tidak meminta Cost Center, padahal akun beban seperti 5110 di template 2 bisa mewajibkannya | Tambah kolom sisi lawan di `VOUCHER_LINE`, meniru `JOURNAL_TEMPLATE_LINE`, ditambah rekening. Cost Center memakai default PT lawan (CFG-B11) |
| 22 | Tipe, series, dan `origin` voucher pasangan tidak ditulis. `inter_company_ref_id` hanya menampung satu pasangan, jadi voucher dengan dua PT lawan tidak bisa ditautkan. Belum ditulis juga siapa menyetujui reversal bila dimulai dari PT lawan | Tipe dan series JOURNAL milik PT lawan, `origin = SYSTEM`. Satu voucher hanya boleh punya satu PT lawan. Reversal hanya dimulai dari voucher asal |
| 24 | Dua hal tentang pemisahan tugas:<br>• Pembuat boleh memposting voucher sendiri setelah disetujui? FR-018 menyebut pemisahan ini, tetapi hanya SOD-08 (jurnal rekening koran) yang mengaturnya<br>• SOD-01 dibandingkan dengan `created_by` atau `submitted_by`? | Posting sendiri diizinkan, karena tidak ada larangan tertulis. SOD-01 memeriksa keduanya |
| 25 | `ATTACHMENT` tidak punya kolom untuk tanda "tidak berlaku", alasan, pelaku, dan waktunya (R-12.2). Masa simpan lampiran belum ditetapkan (CFG-N05, Q-014) | Tambah empat kolom. Jangan buat penghapusan otomatis. Jenis dokumen lampiran sudah punya tempat (`document_kind`, DOC-25 K84, K94) |
| 26 | Tipe voucher untuk Payment Entry. FD-07 hanya mendaftar satu tipe per modul (SALES, PURCHASE, INVENTORY) tanpa approval, padahal Payment Entry perlu persetujuan (BR-OPS-012). DOC-24 menyebut Payment Entry `PAY`, tetapi `VOUCHER_TYPE.code` belum mendaftarkannya. Nilai `origin` untuk voucher dari dokumen operasional juga belum ditulis, padahal menentukan boleh tidaknya round-off otomatis (CFG-A06) | Tipe tersendiri dengan `requires_approval = true`. `origin = INTEGRATION` |
| 27 | Layar SCR-59 dikerjakan 22–26 Februari 2027. Tombol tambah langkah, persetujuan orang kedua, jadwal, dan cara menyimpan batas di `WORKFLOW_TRANSITION.condition` diputuskan tim proyek (DOC-25 K62, K73, K98), terbuka untuk koreksi PM dan Tech Lead | Ikuti FD-49. Kerjakan mesin dan alur bawaan dulu; layar menyusul. Saat go-live hanya admin yang mengatur alur (K98) |
| 28 | Tahap Pending Verification di WFT-01 masih ditandai **Perlu konfirmasi** di DOC-24 §10.2, dan kode pesan bila verifikasi gagal belum ada | Bangun tahapnya sesuai WFT-01 untuk Payment Entry tanpa Voucher Pengeluaran (R-33.7). Minta kode pesan ke System Analyst |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
