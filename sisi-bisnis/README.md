# Sisi Bisnis

Dokumen bisnis Alirgo: kebutuhan, alur proses, hasil meeting, aturan, dan panduan. Dokumen teknis (ERD, database, diagram, spesifikasi) ada di branch [`functional-architectures`](https://github.com/itdepartementisykariman/Alirgo/tree/functional-architectures/sisi-teknis).

## Per modul

Mulai dari modul yang ingin dibaca. Dokumen sedang dipindah satu per satu dari format per jenis (`DOC-xx`) ke format per modul.

| Modul | Milestone | Buka |
|---|---|---|
| Fondasi: pembulatan, PT, tahun buku, dan akses user | M1 | [alur](modul/fondasi/alur.md) · [aturan](modul/fondasi/aturan.md) · [keputusan](modul/fondasi/keputusan.md) |
| Modul lain | M0, M2–M17 | Belum dipindah, pakai dokumen acuan di bawah |

| File | Menjawab |
|---|---|
| `alur.md` | Siapa melakukan apa, dan urutannya |
| `aturan.md` | Aturan yang dijalankan sistem dan nilai yang perlu ditetapkan |
| `keputusan.md` | Apa yang sudah diputuskan dan apa yang masih perlu dijawab |

## Dokumen acuan (`DOC-xx`)

| Folder | Isi |
|---|---|
| [01-kebutuhan-bisnis](01-kebutuhan-bisnis) | DOC-01 BRD, DOC-13 struktur organisasi, profil bisnis |
| [02-alur-proses](02-alur-proses) | DOC-05 alur As-Is dan To-Be, lima Kartu Alur, perbandingan alur procurement lama dan baru, kartu alur GFC |
| [03-hasil-meeting](03-hasil-meeting) | DOC-23 review Finance, DOC-25 keputusan dan pertanyaan terbuka, DOC-26 notulen Procurement, daftar pertanyaan Finance |
| [04-aturan-konfigurasi](04-aturan-konfigurasi) | DOC-10 parameter, aturan, dan panduan setup |
| [05-panduan](05-panduan) | DOC-11 SOP dan user manual, DOC-14 register versi dokumen, DOC-21 glosarium |
| [06-ringkasan-awam](06-ringkasan-awam) | Ringkasan PDF untuk pembaca non-teknis; dapat tertinggal dari dokumen utama |
| [07-bahan-procurement](07-bahan-procurement) | Flow chart dan form dari tim Procurement |
| [08-rencana-kerja](08-rencana-kerja) | Task list ALIRGO_ERP |

Keputusan terbaru lintas modul ada di [DOC-25](03-hasil-meeting/DOC-25_REG_Telaah-AL20-35-dan-Inventaris-Data.md) §5.1 dan pertanyaan terbuka di §7. File HTML perlu diunduh dulu, lalu dibuka di browser; Kartu Alur memerlukan `kartu-glosarium.js` di folder yang sama.

## Sumber

Folder `01` sampai `08` disalin dari repositori ERP_Architectures, commit `25d9262` (17 Des 2026), ditambah Alur-Procurement-Lama-vs-Baru yang belum di-commit di sana. Isinya tidak diubah, kecuali tautan antar-dokumen yang disesuaikan dengan folder baru. Folder `modul` disusun dari dokumen-dokumen itu.
