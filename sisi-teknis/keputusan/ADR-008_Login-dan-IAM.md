# ADR-008: Login dan pengelolaan identitas

| | |
|---|---|
| Status | **Perlu diputuskan oleh tim developer.** Baseline: Keycloak, kecuali platform IAM sudah ada (T4) |
| Menahan | M1, sebagian M0 |
| Yang memutuskan | Engineering Lead dan tim developer/Platform (DOC-17 §9.1). Sisi fungsional (System Analyst) **menyerahkan** pilihan teknis dan UX login ke developer (19 Des 2026) |

## Yang sudah pasti

- Login memakai OIDC. Alirgo tidak menyimpan password.
- Role dan scope (PT, BU, project) dikelola di Alirgo, bukan di penyedia identitas.

## Yang perlu dijawab

| No | Pertanyaan | Status |
|---|---|---|
| 1 | Apakah platform IAM sudah ada? Bila memakai Keycloak, di mana dijalankan dan siapa yang mengoperasikan? | Perlu konfirmasi |
| 2 | Tenant dibaca dari token dengan cara apa: satu realm per tenant, atau satu realm dengan claim tenant? | Perlu konfirmasi |
| 3 | User dihubungkan lewat claim `sub` ke `APP_USER.identity_ref`? | Usulan |
| 4 | User baru dibuat lewat undangan, sinkronisasi, atau manual? | Perlu konfirmasi |
| 5 | Role mana yang wajib MFA, dan metodenya? | Usulan; metode Perlu konfirmasi |

Pertanyaan 2 bergantung pada [ADR-001](ADR-001_Isolasi-Tenant.md).

## Kebutuhan dari sisi fungsional

Ini yang perlu dipenuhi, apa pun pilihan teknisnya:

- User Isykariman dapat masuk dengan aman, dan password tidak disimpan di Alirgo.
- Admin dapat menambah user dan mengatur role serta scope-nya (PT, BU, project, termasuk pembatasan per project K26) dari layar User (SCR-23).
- User yang keluar atau pindah tugas dapat dinonaktifkan atau dicabut sesinya dengan segera.
- Role yang menyetujui atau memposting uang (Approver, Finance, Accounting, Controller, Treasury Grup yang dipegang Finance HO) memakai pengamanan tambahan (MFA). Daftar usulannya ada di DOC-17 baris Autentikasi.
- Data user satu tenant tidak terlihat oleh tenant lain (sejalan dengan ADR-001).

## Masukan System Analyst (tidak mengikat)

Ditulis 19 Des 2026 sebagai bahan pertimbangan. Developer boleh memilih lain dengan alasan teknis.

| No | Pertanyaan | Masukan |
|---|---|---|
| 1 | IAM yang dipakai | Keycloak sesuai baseline T4, kecuali Isykariman sudah punya sistem login terpusat (mis. Google Workspace atau Microsoft 365). **Perlu ditanyakan ke IT Isykariman.** |
| 2 | Cara membaca tenant | Satu realm per tenant, karena sejalan dengan satu database per tenant dan `TENANT_DOMAINS` (ADR-001), dan memungkinkan SSO kantor per pelanggan |
| 3 | Pemetaan user | `APP_USER.identity_ref` = claim `sub`, sesuai usulan DOC-17 |
| 4 | User baru | Undangan dari layar User, sejalan dengan rancangan AL-05 di `miftah_branch` (undangan dan pencabutan sesi) |
| 5 | MFA | Daftar role mengikuti DOC-17; metode aplikasi authenticator (TOTP) |

Setelah developer memutuskan, ubah status di atas, isi tanggal dan nama pemutus, lalu perbarui butir 2–4 di [terbuka.md Fondasi](../modul/fondasi/terbuka.md).

## Sumber

[DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §9 dan §9.1. Dipakai di modul [fondasi](../modul/fondasi/terbuka.md).
