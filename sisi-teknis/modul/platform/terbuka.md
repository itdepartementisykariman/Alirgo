# Terbuka: Platform: audit, bahasa, dan akses dukungan (M0)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Manajemen, Finance, dan Security juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/platform/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Isolasi tenant ([ADR-001](../../keputusan/ADR-001_Isolasi-Tenant.md)) dan login di aplikasi ([ADR-008](../../keputusan/ADR-008_Login-dan-IAM.md)) sudah ditetapkan. Sisa pertanyaannya ada di [Fondasi](../fondasi/terbuka.md#1-keputusan-yang-memblokir), tidak diulang di sini.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | Berapa lama jejak audit dan lampiran disimpan, dan apakah ada kewajiban ekspor atau penghapusan data? (Q-014, QD-010, CFG-N05). Belum ada nilai usulan (DOC-12 §3.3) | Pengarsipan `AUDIT_EVENT` dan `PLATFORM_AUDIT_EVENT`, uji NFR-012. Audit writer tidak tertahan: simpan semua, jangan buat job penghapusan | Go-live | Platform/Security |
| 2 | Berapa database tenant per server PostgreSQL, dan batas koneksi per database? (QD-014; sejak ADR-001 satu tenant = satu database) | Perhitungan kapasitas, ukuran pool per database (DOC-06 MT-05), dan lama migrasi ke semua database. Kode M0 tidak tertahan, karena seluruh grup berada dalam satu tenant (AD-009) | M0 (kapasitas) | Platform |
| 3 | Master mana yang perlu nama dalam dua bahasa? (FR-064, R-42.9) | `TRANSLATION` (P1) | P1, setelah M12 | Finance |

## 2. Ketergantungan antar-milestone

**4. FD-20, FD-21, dan FD-42 tidak tercantum di kolom cakupan mana pun di DOC-12 §9.**

| Bagian | Yang tertulis di DOC-12 | Butuh | Usulan milestone |
|---|---|---|---|
| Audit writer | M0 | — | M0 |
| Kerangka bahasa: kunci terjemahan, `LOCALE`, pemilih bahasa, uji cakupan kunci di CI | Usulan M0–M1 (§9, di bawah diagram) | Profil user dari M1 | M0–M1 |
| Layar Audit Trail (SCR-25) | Hanya peta modul §5 | User, role, dan Company (M1) | M1, karena AC-004b menguji hak lihat audit |
| Layar Akses Dukungan (SCR-24), P1 | Hanya peta modul §5 | M1 | Setelah M4, sebelum UAT |
| Laporan dan ekspor per bahasa (FR-062) | Tes minimum §10 | M5 | M5 |
| `TRANSLATION` dan `print_locale`, P1 | Setelah M12/M15 | M12, M15 | Tetap |

**5. Sebagian aturan baru bisa dipasang atau diuji di milestone lain.**

- `AUDIT_EVENT.company_id` menunjuk ke `COMPANY`, yang baru dibuat di M1. Di M0 kolomnya nullable tanpa FK, lalu FK ditambahkan di M1.
- SOD-06 memblokir approve, post, reversal, close, dan reopen. Buat pemeriksaan sesi dukungan sebagai fungsi bersama, lalu uji di M3 (post), M4 (approve, reversal), dan M7 (close, reopen).

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 6 | Tempat mengatur bahasa default tenant | DOC-09 FD-42 dan DOC-10 §2.A (CFG-A07): di Setup Wizard (SCR-01), dapat diubah di SCR-23 | DOC-09 FD-02: langkah wizard tidak punya field bahasa, dan SCR-01 dipegang `FIN_ADMIN`. R-19.5: hanya `TENANT_ADMIN`, di SCR-23 | Hanya di SCR-23. Tenant baru dibuat dengan `id-ID` |
| 7 | Pemegang `audit.view` | DOC-09 §3.3, DOC-22 §E.4: termasuk `GROUP_TREASURY` | DOC-10 §2.J: tanpa `GROUP_TREASURY`. DOC-11 SOP-20: pelaksananya Auditor dan Controller | Ikuti DOC-09, dapat diubah lewat role |
| 8 | Kapan sesi dukungan mulai | DOC-09 FD-20: disetujui, lalu sesi langsung aktif | DOC-06 §5.1 dan DOC-07 SWL-12: `APPROVED` dulu, lalu operator memulai sesi dan status menjadi `ACTIVE` | Ikuti DOC-06. Durasi dihitung sejak `started_at`. Sesi `APPROVED` yang belum dimulai bisa dibatalkan Tenant Administrator |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 11 | `AUDIT_EVENT` tidak punya kolom untuk kode pesan dan parameternya, padahal R-42.5 dan AC-061b mengharuskannya. Teks yang telanjur disimpan tidak bisa diterjemahkan lagi | Tambah `message_code` dan `message_params` (json) sejak M0. Pola yang sama dipakai tabel riwayat status |
| 12 | Sisi operator belum dirancang. Role `PLATFORM_SUPPORT` ber-scope **Sesi** (DOC-09 §3.1), tetapi tidak ada permission untuk mengajukan dan memulai sesi, tidak ada layarnya, dan `scope_type` hanya mengenal `TENANT`, `COMPANY`, `ORG_UNIT` | Endpoint platform terpisah dari aplikasi tenant. Hak operator dibaca dari sesi yang aktif, bukan dari role di tenant |
| 13 | Kolom `SUPPORT_ACCESS_SESSION` kurang: waktu pengajuan, durasi yang diminta, alasan penolakan (SOP-19 langkah 3), dan penanda sesi habis waktu atau diakhiri. `access_scope` mencampur mode dan Company dalam satu teks | Tambah `requested_at`, `requested_minutes`, `decision_reason`, `end_reason`. Pisahkan `access_mode` dari daftar Company |
| 14 | SOD-06 hanya memblokir lima aksi. Operator dengan mode baca-tulis masih bisa mengubah user, role, atau COA, dan bisa menyetujui sesi dukungan bila izinnya tidak dibatasi. CFG-O02 meminta persetujuan eksplisit untuk `READ_WRITE`, tetapi langkahnya tidak ada di FD-20 | Tolak juga `support.approve` dan `user.manage`. Mode awal selalu `READ`; `READ_WRITE` dipilih Tenant Administrator saat menyetujui |
| 15 | FR-005 dan AC-005b meminta data yang **dibaca** juga tercatat. Pembagian antara `AUDIT_EVENT` dan `PLATFORM_AUDIT_EVENT` hanya jelas untuk sesinya (DOC-06 §5.9), dan keduanya punya `support_session_id` | Siklus sesi ditulis ke `PLATFORM_AUDIT_EVENT`. Aksi dan pembacaan data ditulis ke `AUDIT_EVENT` tenant dan tampil di detail sesi SCR-24 |
| 16 | Batas lihat jejak audit: daftar field sensitif yang dimasking (FD-21) belum ada. `TENANT_ADMIN` tidak otomatis punya hak keuangan (SOD-04), tetapi lewat `audit.view` bisa melihat nilai voucher sebelum dan sesudah. Event tanpa Company juga belum jelas siapa yang boleh melihat | Masking nomor rekening, NPWP, dan NIK. Nilai voucher hanya tampil bagi yang juga punya `voucher.view`. Event tanpa Company hanya untuk pemegang scope `TENANT` |
| 17 | Kode pesan belum ada untuk: aksi yang ditolak karena SOD-06, sesi yang habis waktu, dan durasi melebihi CFG-O01. ACC-VAL-022 (alasan wajib) tidak menyebut pengajuan sesi | Pakai ACC-VAL-022 untuk alasan kosong dan ACC-VAL-014 untuk penolakan. Minta kode baru ke System Analyst |
| 18 | CFG-A09 tidak punya kolom penyimpanan (P1). Job ekspor terjadwal di R-42.8 dan AC-062b tidak ada di FD-16, dan `REPORT_EXPORT_JOB` tidak menyimpan bahasa | Simpan `locale_code` di job ekspor. AC-062b diuji bila ekspor terjadwal dibangun. Kolom CFG-A09 ditambahkan bersama `print_locale` |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Pustaka terjemahan, format berkas katalog, dan alat CI untuk mencari teks yang ditulis langsung, kunci yang hilang, dan uji pseudo-locale. Belum disebut di DOC-17, termasuk setelah stack Go dan React ditetapkan ([ADR-009](../../keputusan/ADR-009_Stack-Go.md)) | M0 | NFR-019, R-42.11 |
| Volume transaksi per PT per bulan (voucher, baris GL, SLE, pengguna aktif) untuk partisi `GL_ENTRY`/SLE dan target uji beban | M3 | DOC-17 §11.1 no. 6, QD-OPS-10 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu catat di tabel **Sudah dijawab** di bagian 1 beserta kode keputusannya. Buat tabelnya bila belum ada.
