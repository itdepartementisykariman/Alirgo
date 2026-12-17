# Sisi Teknis

Dokumen teknis Alirgo untuk developer. Dokumen bisnis (alur, hasil meeting, aturan, panduan) ada di branch [`amal-business-proses`](https://github.com/itdepartementisykariman/Alirgo/tree/amal-business-proses/sisi-bisnis).

## Status modul

Mulai dari modul yang akan dikerjakan. Dokumen sedang dipindah satu per satu dari format per jenis (`DOC-xx`) ke format per modul.

| Modul | Milestone | Status | Buka |
|---|---|---|---|
| Fondasi: akses, setup awal, Company, fiscal year, periode | M1 | **Sebagian** | [spec](modul/fondasi/spec.md) · [data](modul/fondasi/data.md) · [terbuka](modul/fondasi/terbuka.md) |
| Modul lain | M0, M2–M17 | Belum dipindah | [DOC-12 §9](03-arsitektur-teknis/DOC-12_EHG_Engineering-Handover-Guide.md) |

| Status | Arti |
|---|---|
| **Siap dibangun** | Semua aturan sudah pasti |
| **Sebagian** | Bagian yang siap dan yang tertahan ditandai di `spec.md` |
| **Ditahan** | Jangan dibangun |

## Isi setiap folder modul

| File | Menjawab |
|---|---|
| `spec.md` | Apa yang dibangun: layar, field, aturan, hak akses, pesan, dan kriteria uji |
| `data.md` | Tabel, relasi, dan constraint |
| `terbuka.md` | Apa yang belum diputuskan, apa yang bertentangan, dan default sementara |

## Aturan pakai

1. Kode seperti `FR-006`, `R-03.1`, `AC-037d`, dan `ACC-VAL-025` sama dengan di dokumen `DOC-xx`. Pakai kode itu di nama tes, PR, dan task.
2. Tanda ⚠ dengan nomor (mis. ⚠7) menunjuk butir bernomor sama di `terbuka.md`. Baca dulu sebelum membangun bagian itu.
3. Aturan bisnis tidak diubah lewat kode. Tanyakan dulu, perbarui dokumen, baru ubah kode.
4. Aturan yang berlaku di semua modul (konteks tenant, uang tanpa floating-point, append-only, dan lain-lain) ada di [DOC-12 §4](03-arsitektur-teknis/DOC-12_EHG_Engineering-Handover-Guide.md).
5. Bila isi folder modul berbeda dari `DOC-xx` dan perbedaannya tidak tercatat di `terbuka.md`, tanyakan ke System Analyst.

## Dokumen acuan (`DOC-xx`)

Dipakai untuk modul yang belum dipindah, dan untuk melihat rincian di balik ringkasan modul.

| Folder | Isi |
|---|---|
| [01-erd-database](01-erd-database) | DOC-06 ERD Accounting, DOC-20 ERD Operasional, DOC-19 katalog master data, ERD-Viewer, file draw.io, peta ERD interaktif, skrip pembangun ERD |
| [02-diagram](02-diagram) | DOC-07 diagram detail, DOC-08 diagram ringkas |
| [03-arsitektur-teknis](03-arsitektur-teknis) | DOC-12 panduan engineering, DOC-17 blueprint dan tech stack, DOC-24 modul workflow (usulan) |
| [04-spesifikasi-sistem](04-spesifikasi-sistem) | DOC-02 SRS, DOC-03 user story, DOC-04 RTM, DOC-09 FSD, DOC-15 dashboard, DOC-18 SRS operasional, DOC-22 menu dan hak akses |
| [05-mockup](05-mockup) | DOC-16 penyelarasan mockup, mockup menu, mockup organisasi dan accounting |
| [06-analisis-sistem-lama](06-analisis-sistem-lama) | Analisis ERP grup yang sudah ada dan integrasi GFC. Bahan latar belakang, bukan acuan rancangan |

Untuk melihat ERD, unduh lalu buka [ERD-Viewer.html](01-erd-database/ERD-Viewer.html) di browser.

## Sumber

Folder `01` sampai `06` disalin dari repositori ERP_Architectures, commit `25d9262` (17 Des 2026). Isinya tidak diubah, kecuali tautan antar-dokumen yang disesuaikan dengan folder baru. Folder `modul` disusun dari dokumen-dokumen itu.
