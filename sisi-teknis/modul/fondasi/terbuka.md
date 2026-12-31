# Terbuka: Fondasi (M1)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/fondasi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 3 | Bagaimana bila satu akun terdaftar di lebih dari satu tenant? Cara menentukan tenant sendiri sudah ada sebagai **Usulan**: dari sesi login dan `TENANT_MEMBERSHIP`, lalu `TENANT_DB_ROUTES` ([ADR-008](../../keputusan/ADR-008_Login-dan-IAM.md) no. 2, DOC-17 §9.1 no. 2) | Tidak menahan go-live, karena seluruh grup satu tenant (AD-009). Sesi tanpa tenant yang sah ditolak | M0–M1 | Tech Lead *(usulan)* |
| 4 | Bagaimana user baru mendapat akun, dan bagaimana sandi yang lupa diganti: undangan lewat email, atau dibuat admin? (ADR-008 no. 4, DOC-17 §9.1 no. 3, **Perlu konfirmasi**) | Pembuatan akun dari SCR-23 dan layar lupa sandi. Penghubung akun ke user sudah ada sebagai **Usulan**: `APP_USER.identity_ref` = `IDENTITY.identity_id` | M1 | Tech Lead *(usulan)* |

Bagian B sampai F di `spec.md` tidak berubah dengan pilihan mana pun, kecuali pembuatan akun di bagian F.

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 2 | Login dibuat di aplikasi, tanpa Keycloak dan tanpa platform IAM. Akun dan sesi di `erp_master`, sandi Argon2id, sesi lewat cookie (K51, [ADR-008](../../keputusan/ADR-008_Login-dan-IAM.md)) | Ganti sandi, pencabutan sesi, penguncian akun, dan login dua langkah dibangun tim sendiri |
| – | Login dua langkah wajib untuk role keuangan dan admin sejak go-live, memakai kode dari aplikasi autentikator (TOTP), kode cadangan, dan reset oleh dua orang (K84). Diputuskan tim proyek (K98), terbuka untuk koreksi (OQ-TECH-09, TA-27) | Kolom tabelnya, lihat butir 20. Desain dikunci 15 Januari 2027 |
| – | Persetujuan sendiri dikunci Tidak (K73). Empat kebijakan PT lewat persetujuan orang kedua (K93). Role DBO terpisah dan cakupannya dikunci (K77). Pengganti DBO bertanggal (K87) | Bentuk kolomnya **Usulan**, dipakai sejak K98, terbuka untuk koreksi Tech Lead |

## 2. Ketergantungan antar-milestone

**5. Company tidak bisa aktif hanya dengan M1 dan M2, padahal M3 membutuhkannya.**

| Syarat aktivasi (R-03.1) | Tersedia di |
|---|---|
| Akun round-off, Cost Center default | M2 |
| Series default | M2 |
| Akun default per peran, diisi manual di SCR-58 | M12 (FD-34) |
| Akun default per peran, diisi otomatis dari template PT | M9 (FD-23) |
| `DEFAULT_BANK`, harus terhubung ke rekening bank | M11 (FD-25), atau langkah 4 FD-23 di M9 |

Voucher di M3 ditolak bila Company belum aktif (ACC-VAL-032). M9 memang dijadwalkan sebelum M3, tetapi langkah rekening bank di FD-23 memakai FD-25 yang baru dibangun di M11.

**Saran:** pindahkan tab **Company Accounts** di SCR-58 ke M2, dan master rekening bank minimal (`BANK_ACCOUNT` tanpa rekening koran) ke M9. **Default sementara:** M1 selesai bila Company tersimpan sebagai `DRAFT` dan checklist menampilkan kekurangannya. Aktivasi diuji dengan data seed.

**21. Empat kebijakan PT butuh `SETTING_DEFINITION` dan `SETTING_VALUE` sejak M1.** R-03.7 menyimpan CFG-B07, B08, B09, dan B13 di sana. DOC-12 §9 menempatkan parameter grup (SCR-29) di M9 dan Pengaturan Operasional (SCR-56) di M12. **Saran:** buat kedua tabel dan fungsi baca berjenjangnya di M1, lalu layar lain memakainya. **Default sementara:** di M1 semua PT memakai nilai bawaan, dan tombol **Ajukan** menyusul bersama persetujuannya.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Cost Center round-off | DOC-09 FD-03: wajib hanya bila akunnya mewajibkan; R-03.1 tidak memeriksanya | DOC-06 §8.1 dan AC-037a: wajib sebelum posting | Wajib sebelum aktif. Ini yang paling ketat dan mudah dilonggarkan |
| 10 | Pola periode selain bulanan | Sudah seragam (17 Des 2026): default bulanan, pola lain tersedia dan diatur Accounting (R-03.3, CFG-C03) | Belum ada jawaban: layar untuk pola lain belum dirancang | Bulanan saja. Tabel sudah bisa menampung rentang lain |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 11 | Tempat batas harinya sudah ditetapkan: ikut di nilai teks `BACKDATING_POLICY` di `SETTING_VALUE` (DOC-25 K98). Yang belum ada: format teks itu dan kode nilainya | `ALLOW`, `WARN`, dan `REJECT_AFTER_DAYS:<hari>` |
| 13 | Pesan yang tidak cocok atau belum ada:<br>• ACC-VAL-002 dipakai untuk fiscal year tumpang tindih, tetapi teksnya tentang tanggal posting<br>• ACC-VAL-019 berbunyi "sudah dipakai di Company ini", padahal kode Company unik per tenant<br>• Belum ada kode untuk aktivasi tanpa fiscal year, aktivasi tanpa Cost Center default, dan penolakan SOD-05 | Minta kode baru ke System Analyst. Jangan membuat kode sendiri |
| 14 | Kolom NPWP (`COMPANY.tax_id`) ada di DOC-06, tetapi tidak ada di daftar field SCR-02. Formatnya sudah ditetapkan 16 digit (OQ-OPS-11, DOC-25 A6) dan sudah tertulis di DOC-09 FD-23. Status PKP sudah ditambahkan ke SCR-02 (K68), NPWP belum | Tampilkan sebagai field opsional 16 digit |
| 15 | Siapa dan kapan Company boleh diubah ke `INACTIVE`, dan apakah bisa diaktifkan lagi | Jangan buat tombolnya dulu |
| 16 | Fiscal year hanya boleh ditutup bila semua periodenya `CLOSED` (DOC-09 R-14.5), lewat jurnal penutup tahun (FR-066, DOC-25 K78). Keduanya dibangun di [tutup-buku](../tutup-buku/spec.md) | Di M1 statusnya selalu `OPEN` |
| 17 | Role kustom boleh dipakai (CFG-J01), tetapi cara membuat role dan mengubah permission-nya belum ditulis | Pakai role default dulu |
| 18 | `COMPANY_DEFAULT_ACCOUNT` masih **Usulan** (DOC-06 D-16), padahal sudah menjadi syarat aktivasi di R-03.1 | Bangun sesuai usulan |
| 19 | Rincian pembatasan transaksi per project (CFG-P08, DOC-25 K26 **Usulan**):<br>• Aturannya tidak lagi punya nomor R sejak R-19.6 dipakai untuk cakupan role; kini hanya ada di DOC-09 §3.1 dan ACC-VAL-044<br>• Daftar layar dokumen yang dibatasi: voucher, Voucher Pengeluaran, Payment Entry, PO, SPK, dokumen stok dan penjualan<br>• Filter daftar dokumen dan pencarian<br>• Dokumen yang dibuat Finance HO untuk project tersebut: boleh dilihat staf project atau tidak | Pemeriksaan dibuat satu fungsi bersama di server yang dipanggil saat simpan, submit, dan posting; daftar dokumen difilter dengan aturan yang sama |
| 20 | Kolom `IDENTITY`, tabel sesi, `TENANT_MEMBERSHIP`, `IDENTITY_MFA_FACTOR`, dan `IDENTITY_RECOVERY_CODE` di `erp_master` belum ada di DOC-06. (`TENANTS.migration_status` sudah ada sejak DOC-06 0.9.29.) Aturan jumlah gagal login, lama sesi, dan panjang sandi juga belum bernilai | Rancang di migrasi `erp_master` pada M0–M1 mengikuti ADR-008 dan DOC-17 §9, lalu minta System Analyst memperbarui DOC-06 |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| CI/CD: GitHub Actions atau GitLab CI, mengikuti tempat repositori kode | M0 | DOC-17 §11.1 no. 4 |
| Penyedia dan region cloud, termasuk object storage | M1 untuk object storage, sebelum go-live untuk region production | DOC-17 §11.1 no. 5 |
| RPO, RTO, dan lama penyimpanan data | Sebelum go-live | DOC-17 §9.1 no. 5, Q-014 |

Yang sudah ditetapkan: backend Go dan web React ([ADR-009](../../keputusan/ADR-009_Stack-Go.md), DOC-25 K51), komponen UI shadcn/ui, grid AG Grid Community, dan antrean River di `erp_master` dengan outbox di tiap database tenant. Letak River serta pembagian sqlc dan GORM diputuskan tim proyek (DOC-25 K98), terbuka untuk koreksi Tech Lead.

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu pindahkan ke **Sudah dijawab** beserta kode keputusannya.
