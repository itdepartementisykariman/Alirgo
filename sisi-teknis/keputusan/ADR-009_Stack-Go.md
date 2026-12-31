# ADR-009: Stack Go dan React

| | |
|---|---|
| Status | **Ditetapkan** 20 Des 2026 (T1, T5). Cara penerapannya diputuskan tim proyek 31 Des 2026 (DOC-25 K98) dan masih terbuka untuk koreksi Tech Lead |
| Yang memutuskan | PM; dikonfirmasi pengguna 21 Des 2026 (DOC-25 K51). Bukti tertulis dari PM masih ditunggu (OQ-TECH-01) |
| Menggantikan | Pilihan bahasa, framework, dan antrean di [ADR-002](ADR-002_Monolith-dan-Tech-Stack.md) |
| Kode | T1, T5, OQ-TECH-01, 02, 04, 07, 08 |

## Keputusan

Bentuknya tetap satu aplikasi monolith (D-ORG-10). Yang berubah hanya pilihan teknologinya.

| Bagian | Pilihan |
|---|---|
| Backend | Go, monolith modular; API memakai Gin; kontrak dari `openapi.yaml` dengan `oapi-codegen` |
| Akses data | sqlc untuk posting, buku besar, stok, nomor, dan laporan. GORM untuk master dan draf dokumen. Driver pgx v5 |
| Kolom dimensi dinamis | Satu paket khusus menyusun SQL dari metadata dimensi ([ADR-004](ADR-004_Dimensi-sebagai-Kolom.md)) |
| Migrasi database | goose dengan berkas `.sql`, dijalankan per database tenant |
| Antrean dan jadwal | River di `erp_master`, dengan outbox di setiap database tenant |
| Frontend | React, TypeScript, Vite, TanStack Router dan Query, React Hook Form + Zod, Zustand, shadcn/ui, AG Grid Community |
| Login | Dibuat di aplikasi, lihat [ADR-008](ADR-008_Login-dan-IAM.md) |
| Uji | Uji Go dengan PostgreSQL asli; Vitest dan Playwright untuk web |

PostgreSQL (T2), hosting cloud (T3), saldo sinkron (T6), object storage (T7), satu database per tenant ([ADR-001](ADR-001_Isolasi-Tenant.md)), aturan bisnis, jurnal, dan model data **tidak berubah**.

## Akibat

- Uang dan kuantitas memakai `decimal.Decimal` di Go dan string di API. `float64` dilarang.
- `AutoMigrate` GORM dilarang. Semua perubahan tabel lewat goose.
- Pengiriman job bisa terulang, jadi setiap handler wajib aman dijalankan dua kali dan membawa konteks tenant.
- Backend dan frontend tidak lagi satu bahasa. Tipe data dibagi lewat `openapi.yaml`.
- Login, ganti sandi, pencabutan sesi, dan MFA menjadi pekerjaan tim sendiri.

## Masih terbuka

CI/CD, penyedia dan region cloud, volume transaksi, dan pustaka ekspor Excel: [DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §11.1. Kesiapan tim Go dipastikan PM (OQ-TECH-07).

## Sumber

[DOC-17](../arsitektur/Blueprint-dan-Tech-Stack_DOC-17.md) §7.1A dan §11, [DOC-12](../arsitektur/Panduan-Engineering_DOC-12.md) §3.2 dan §3.3, [DOC-25](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K51 dan K98.
