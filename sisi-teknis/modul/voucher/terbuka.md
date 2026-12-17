# Terbuka: Voucher, persetujuan, dan posting (M3, M4)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/voucher/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **OQ-WF-01 dan OQ-WF-02: model persetujuan mana yang dipakai saat go-live?** Pilihannya `APPROVAL_RULE/REQUEST/ACTION` (DOC-06, FD-09) atau `WORKFLOW_*` (DOC-24, D-WF-01, usulan). DOC-12 §11.2 (17 Des 2026) mencatatnya masih terbuka. `APPROVAL_*` hanya bisa menampung voucher (WF-GAP-11). | Tabel persetujuan, SCR-09, SCR-13, SCR-59, SCR-60 | M4 | Product Owner + System Analyst + Engineering Lead |
| 2 | **OQ-FIN-10 = OQ-WF-04: siapa penyetuju per nilai dan jenis transaksi?** Isi CFG-H01 masih kosong. Tanpa aturan yang cocok, submit ditolak (ACC-VAL-030). | Isi aturan approval dan uji M4 dengan data nyata | M4 | Management + Finance |
| 3 | **Bagaimana Accounting memverifikasi Payment Entry sebelum disetujui?** Aturannya sudah ditetapkan 12 Des 2026 (R-33.7, SOD-10), mekanismenya **Perlu konfirmasi**. Status voucher tidak punya tahap verifikasi, dan `APPROVAL_ACTION` tidak punya aksi verifikasi. DOC-24 WFT-01 mengusulkan tahap Pending Verification. Kode pesannya juga belum ada (DOC-12 §10). | Persetujuan Payment Entry di SCR-13 | M14 *(usulan)* | Finance + Accounting |
| 4 | **TA-17 / HD-08: Master Cabang seperti apa?** Cabang wajib di semua baris (DOC-25 A4 dan B4, 16 Des 2026), tetapi masternya belum dimodelkan. | Kolom Cabang di `VOUCHER_LINE` dan `GL_ENTRY`, grain `ACCOUNT_BALANCE`, validasi posting | M6, M9 | Finance + Accounting + System Analyst |
| 5 | **Jurnal Voucher Pengeluaran lintas PT dibentuk saat otorisasi, atau saat Payment Entry?** DOC-20 §4.6A memuat dua pernyataan yang bertentangan (DOC-12 §6.7 dan §11.2). | Pasangan antar-PT yang berasal dari Voucher Pengeluaran. Jurnal antar-PT manual tidak tertahan | M17 | System Analyst + Finance + Accounting |

**Dampak nomor 1 bila `WORKFLOW_*` yang dipilih:**

| Bagian | `APPROVAL_*` | `WORKFLOW_*` |
|---|---|---|
| Tabel persetujuan di [data.md](data.md) | Dipakai | Diganti |
| Layar pengaturan | SCR-09 | SCR-59, SCR-60 |
| `VOUCHER_STATUS_HISTORY` | Tetap | Tetap (DOC-24 §11.2) |
| Bagian A, C, D, E, F, G di [spec.md](spec.md) | Sama | Sama |

Jadi M3 boleh dimulai. Panggil persetujuan lewat satu service agar modelnya bisa diganti.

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

DOC-17 §10 mengusulkan M6 dikerjakan paling lambat bersama M3, karena Cabang wajib mengubah validasi posting. DOC-12 §9 masih menaruh M6 setelahnya, dan DOC-12 yang berlaku.

**Saran:** ikuti usulan DOC-17 untuk M6, dan buat master rekening bank minimal lebih awal. **Default sementara:** jalankan validasi dimensi dari metadata sejak M3; uji baris bank dengan data seed.

**8. Jurnal antar-PT (FD-30) dan template jurnal (FD-32) tidak tercantum di milestone mana pun.** Tabel DOC-12 §9 menulis M3 = FD-08 dan FD-10, M4 = FD-09, FD-11, FD-12. DOC-17 §10 menaruh keduanya di Fase 2.

**Saran:** kerjakan FD-30 di M4 sesudah reversal, karena pembatalannya memakai reversal. FD-32 boleh menyusul, sesudah FD-30.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 9 | Langkah persetujuan DBO | Sudah seragam (17 Des 2026): bila pengaju adalah DBO, langkah DBO disetujui otomatis (SOD-01, DR-018, D-ORG-19) | Belum ada jawaban: FD-09 langkah 4 mencari penyetuju di scope **Company**. `APPROVAL_RULE` tidak punya scope BU/project dan tidak menandai langkah mana yang milik DBO (WF-GAP-09) | Ikuti SOD-01. Tambahkan penanda langkah DBO di aturan. User lain yang memegang role pengaju dan `APPROVER` tetap ditolak ACC-VAL-013 |
| 10 | Voucher APPROVED yang gagal diposting | DOC-11 SOP-07: bila posting gagal karena ACC-VAL-016, minta approver menolak voucher | FD-09, DOC-06 §7.1, DOC-24 WFT-01: dari APPROVED hanya bisa ke POSTED. Voucher tertahan dan menahan tutup buku (CL-01) | Jangan buat transisi baru dulu. Minta keputusan System Analyst; usulan: APPROVED ke REJECTED oleh penyetuju, dengan alasan |
| 11 | Persetujuan dua tingkat | FD-09 langkah 4 dan DOC-10 §5.9: tiap tingkat ditulis sebagai satu baris aturan | FD-09 langkah 6: dua aturan dengan prioritas dan kondisi sama tetapi step berbeda ditolak (ACC-VAL-027). Dibaca harfiah, aturan dua tingkat tidak pernah bisa disimpan | Kelompokkan baris dengan `rule_code` (ada di DOC-10 §3.6, belum ada di `APPROVAL_RULE`). Periksa bentrok hanya antar-`rule_code` |
| 13 | Round-off dan seimbang per project | RP-004 dan AC-037c: sistem menambah **satu** baris round-off per voucher | DR-021 dan BR-017: voucher harus seimbang di **setiap** project. Bila selisih ada di dua project, satu baris tidak cukup. Project dan dimensi baris round-off juga tidak ditentukan, kecuali untuk dokumen operasional (R-41.8) | Satu baris round-off per project yang selisih. Batas tetap dihitung per voucher. `balance_tolerance` tetap 0 |
| 14 | Reversal untuk voucher dokumen operasional | R-11.1 dan R-11.3: tombol **Reversal** ada di voucher POSTED, dan reversal perlu persetujuan (CFG-G02) | R-41.5: Cancel dokumen langsung membentuk reversal dalam transaksi yang sama. R-41.9: voucher ini hanya dikoreksi lewat dokumen sumbernya (**Asumsi**, perlu konfirmasi Finance) | Sembunyikan tombol untuk voucher yang punya dokumen sumber. Reversal dari Cancel tidak memerlukan persetujuan voucher |
| 15 | Kunci idempotensi posting manual | R-10.2: satu kunci per permintaan dari layar | DOC-17 §6.1 dan DOC-12 §6.4: `<document_type>:<document_id>:<EVENT>:<posting_version>`, berlaku juga untuk voucher manual (**Usulan standar SA**) | Format DOC-17. DR-010 tetap menjadi pengaman terakhir |
| 17 | Waktu pemberian nomor | CFG-G06 dan DOC-06 D-05: boleh `ON_POST` atau `ON_SAVE` | R-08.3, R-07.3, dan AC-039b: draft batal tidak pernah bernomor, dan nomor tanpa celah. `ON_SAVE` melanggar keduanya | Bangun `ON_POST` saja. Jangan tampilkan pilihan `ON_SAVE` |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 20 | `VOUCHER` tidak punya kolom untuk field **Jenis entri** dan **Referensi eksternal** yang ada di SCR-12. `entry_type` hanya ada di `JOURNAL_TEMPLATE` | Tambah dua kolom di `VOUCHER`. Nilai jenis entri sama dengan `JOURNAL_TEMPLATE.entry_type` |
| 21 | Isian panel **Pasangan antar-PT** tidak punya tempat simpan. `VOUCHER_LINE` hanya punya `counterparty_company_id`, padahal akun lawan, project, dan rekening PT lawan harus bertahan dari draft sampai posting. Panel juga tidak meminta Cost Center, padahal akun beban seperti 5110 di template 2 bisa mewajibkannya | Tambah kolom sisi lawan di `VOUCHER_LINE`, meniru `JOURNAL_TEMPLATE_LINE`, ditambah rekening. Cost Center memakai default PT lawan (CFG-B11) |
| 22 | Tipe, series, dan `origin` voucher pasangan tidak ditulis. `inter_company_ref_id` hanya menampung satu pasangan, jadi voucher dengan dua PT lawan tidak bisa ditautkan. Belum ditulis juga siapa menyetujui reversal bila dimulai dari PT lawan | Tipe dan series JOURNAL milik PT lawan, `origin = SYSTEM`. Satu voucher hanya boleh punya satu PT lawan. Reversal hanya dimulai dari voucher asal |
| 23 | Langkah DBO sebagai satu-satunya langkah. CFG-H02 mengusulkan 1 step, sehingga voucher buatan DBO bisa lolos tanpa pemeriksa lain. `APPROVAL_ACTION` juga tidak punya tanda persetujuan otomatis, padahal DOC-09 §3.1 dan DOC-12 §10 memintanya tercatat | Setuju otomatis hanya bila masih ada langkah sesudahnya oleh orang lain. Tambah kolom penanda itu di `APPROVAL_ACTION` |
| 24 | Dua hal tentang pemisahan tugas:<br>• Pembuat boleh memposting voucher sendiri setelah disetujui? FR-018 menyebut pemisahan ini, tetapi hanya SOD-08 (jurnal rekening koran) yang mengaturnya<br>• SOD-01 dibandingkan dengan `created_by` atau `submitted_by`? | Posting sendiri diizinkan, karena tidak ada larangan tertulis. SOD-01 memeriksa keduanya |
| 25 | `ATTACHMENT` tidak punya kolom untuk tanda "tidak berlaku", alasan, pelaku, dan waktunya (R-12.2). Masa simpan lampiran belum ditetapkan (CFG-N05, Q-014) | Tambah empat kolom. Jangan buat penghapusan otomatis |
| 26 | Tipe voucher untuk Payment Entry. FD-07 hanya mendaftar satu tipe per modul (SALES, PURCHASE, INVENTORY) tanpa approval, padahal Payment Entry perlu persetujuan (BR-OPS-012). DOC-24 menyebut tipe `PAY`. Nilai `origin` untuk voucher dari dokumen operasional juga belum ditulis, padahal menentukan boleh tidaknya round-off otomatis (CFG-A06) | Tipe tersendiri dengan `requires_approval = true`. `origin = INTEGRATION` |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
