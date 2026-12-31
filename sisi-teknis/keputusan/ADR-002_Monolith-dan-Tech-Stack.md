# ADR-002: Monolith sendiri dan tech stack

| | |
|---|---|
| Status | **Sebagian digantikan.** Monolith, PostgreSQL, hosting, dan object storage tetap berlaku. Bahasa, framework, dan antrean digantikan [ADR-009](ADR-009_Stack-Go.md) (T1, T5; 20 Des 2026). Login digantikan [ADR-008](ADR-008_Login-dan-IAM.md) (T4) |
| Kode | D-ORG-10, T1–T7 |

> Isi di bawah adalah catatan baseline 7 Des 2026. Jangan dipakai untuk memilih bahasa, framework, antrean, atau login.

## Keputusan

Alirgo dibangun sebagai satu aplikasi monolith. ERPNext dan Odoo dipakai sebagai acuan perilaku, bukan sebagai platform atau framework.

| Lapisan | Pilihan |
|---|---|
| Backend | TypeScript, NestJS, Kysely |
| Frontend | React, TypeScript |
| Database | PostgreSQL |
| Login | Keycloak (OIDC), kecuali platform IAM sudah ada. Lihat [ADR-008](ADR-008_Login-dan-IAM.md) |
| Job queue | Berbasis PostgreSQL: pg-boss atau Graphile Worker |
| File | Object storage S3-compatible |
| Hosting | Cloud |

## Alasan

- Posting memerlukan satu transaksi database untuk dokumen, stok, dan jurnal. Monolith membuatnya sederhana.
- Satu bahasa untuk backend dan frontend cocok dengan tim 4 developer fullstack.
- Kysely mendukung nama kolom yang baru diketahui saat aplikasi berjalan. Ini dibutuhkan [ADR-004](ADR-004_Dimensi-sebagai-Kolom.md).

## Akibat

- Nominal uang tidak boleh memakai `Number`. Pakai `decimal.js`, dan kirim nominal sebagai string di API. Jaga dengan lint dan review.
- Setiap job wajib membawa konteks tenant.

## Pilihan lain yang dipertimbangkan

Java/Kotlin (paling matang, tetapi lebih lambat dikembangkan) dan Python (dekat dengan ERPNext dan Odoo, tetapi ORM kurang cocok untuk kolom dinamis). Perbandingannya di [DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §7.2.

## Masih terbuka

Pustaka UI, komponen grid, pilihan job queue, CI/CD, dan penyedia cloud: [DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §11.1.
