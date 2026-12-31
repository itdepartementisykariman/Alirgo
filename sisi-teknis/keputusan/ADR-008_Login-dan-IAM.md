# ADR-008: Login dan pengelolaan identitas

| | |
|---|---|
| Status | **Ditetapkan** 20 Des 2026 (T4): login dibuat di aplikasi, menggantikan baseline Keycloak. Rincian penerapannya masih **Usulan** |
| Yang memutuskan | PM; dikonfirmasi pengguna 21 Des 2026 (DOC-25 K51). MFA diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi |
| Dipakai mulai | M0 (middleware tenant) dan M1 |

## Keputusan

- Akun, keanggotaan tenant, dan sesi disimpan di `erp_master`. Role dan scope (PT, BU, project) tetap di database tenant.
- Sandi di-hash dengan Argon2id. Sesi disimpan sebagai hash dan dikirim lewat cookie HttpOnly dan Secure. JWT tidak dipakai untuk autentikasi web.
- MFA wajib untuk role keuangan dan admin sejak go-live, memakai kode dari aplikasi autentikator (TOTP) dengan kode cadangan dan reset oleh dua orang. Bila terlambat, dinyalakan per role. Tabelnya `IDENTITY_MFA_FACTOR` dan `IDENTITY_RECOVERY_CODE` di `erp_master`, dan `ROLE.requires_mfa` di database tenant (DOC-25 K84).
- Keycloak dan OIDC tidak dipakai.

## Status tiap pertanyaan

| No | Pertanyaan | Status |
|---|---|---|
| 1 | Apakah platform IAM sudah ada, dan di mana Keycloak dijalankan? | **Ditutup** 28 Des 2026: login dibuat di aplikasi (K51) |
| 2 | Bagaimana tenant ditentukan? | **Usulan:** dari sesi login dan `TENANT_MEMBERSHIP` di `erp_master`, lalu rute di `TENANT_DB_ROUTES`. Sesi tanpa tenant yang sah ditolak. Akun di lebih dari satu tenant: **Perlu konfirmasi** |
| 3 | Bagaimana akun dihubungkan ke user? | **Usulan:** `APP_USER.identity_ref` = `IDENTITY.identity_id` |
| 4 | Bagaimana user baru dibuat, dan sandi yang lupa diganti? | **Perlu konfirmasi:** undangan email atau dibuat admin |
| 5 | Role mana yang wajib MFA, dan metodenya? | Diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi. Daftar rolenya di DOC-17 §9 |

## Kebutuhan dari sisi fungsional

- Admin dapat menambah user dan mengatur role serta scope-nya, termasuk pembatasan per project (K26), dari layar User (SCR-23).
- User yang keluar atau pindah tugas dapat dinonaktifkan atau dicabut sesinya dengan segera.
- Data user satu tenant tidak terlihat oleh tenant lain ([ADR-001](ADR-001_Isolasi-Tenant.md)).

## Akibat

Login, ganti sandi, pencabutan sesi, penguncian akun, dan MFA dibangun serta dirawat tim sendiri.

## Sumber

[DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §9 dan §9.1, [DOC-12](../arsitektur/Panduan-Engineering_DOC-12.md) §3.2 dan §3.3. Dipakai di modul [fondasi](../modul/fondasi/terbuka.md). Versi sebelum keputusan ini, termasuk masukan System Analyst 19 Des 2026, ada di riwayat Git.
