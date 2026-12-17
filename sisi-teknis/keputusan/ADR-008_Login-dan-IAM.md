# ADR-008: Login dan pengelolaan identitas

| | |
|---|---|
| Status | **Perlu diputuskan.** Baseline: Keycloak, kecuali platform IAM sudah ada (T4) |
| Menahan | M1, sebagian M0 |
| Yang memutuskan | Engineering Lead dan Platform (DOC-17 §9.1) |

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

## Sumber

[DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §9 dan §9.1. Dipakai di modul [fondasi](../modul/fondasi/terbuka.md).
