# Terbuka: Fondasi (M1)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/fondasi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **[ADR-001](../../keputusan/ADR-001_Isolasi-Tenant.md): satu database per tenant, atau satu schema per tenant?** DOC-06 memakai schema per tenant (D-02, MT-01–MT-08, Ditetapkan). ADR-001, yang ada di branch `miftah_branch` repo ERP_Architectures, menyatakan diri menggantikan D-02 dan berstatus "DISETUJUI & WAJIB DITERAPKAN", tetapi belum digabung ke dokumen utama. | Middleware tenant, pembuatan tenant, migrasi, letak tabel katalog | M0 | Belum ditetapkan |
| 2 | ([ADR-008](../../keputusan/ADR-008_Login-dan-IAM.md)) Apakah platform IAM sudah ada? Bila tidak, baseline-nya Keycloak: di mana dijalankan dan siapa yang mengoperasikan? (AD-005, DOC-17 §9.1 no. 1) | Login | M1 | Engineering Lead + Platform |
| 3 | Tenant dibaca dari token dengan cara apa: satu realm per tenant, atau satu realm dengan claim tenant? (DOC-17 §9.1 no. 2) | Middleware tenant | M0–M1 | Tech Lead + Platform *(usulan)* |
| 4 | User baru masuk lewat undangan, sinkronisasi, atau manual? (DOC-17 §9.1 no. 3) | Pembuatan user di SCR-23 | M1 | Tech Lead *(usulan)* |

**Dampak nomor 1 bila berubah ke database per tenant:**

| Bagian | Schema per tenant | Database per tenant |
|---|---|---|
| Konteks request | `SET LOCAL search_path` per transaksi | Pilih koneksi database dari `erp_master` |
| `PERMISSION`, `CURRENCY`, `LOCALE` | FK langsung ke schema `platform` | Disalin ke tiap database tenant, karena FK lintas database tidak bisa |
| Tabel `TENANT` | Satu tabel dengan `schema_name` | `TENANT_REGISTRY` dan `TENANT_DB_ROUTE` di `erp_master` |
| Uji isolasi | Dua schema, satu koneksi pool dipakai bergantian | Dua database, kredensial terpisah |
| Tabel bisnis di [data.md](data.md) | Sama | Sama |

Perbandingan lengkapnya ada di ADR-001.

Bagian C sampai F di `spec.md` tidak berubah dengan pilihan mana pun.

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

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Cost Center round-off | DOC-09 FD-03: wajib hanya bila akunnya mewajibkan; R-03.1 tidak memeriksanya | DOC-06 §8.1 dan AC-037a: wajib sebelum posting | Wajib sebelum aktif. Ini yang paling ketat dan mudah dilonggarkan |
| 10 | Pola periode selain bulanan | Sudah seragam (17 Des 2026): default bulanan, pola lain tersedia dan diatur Accounting (R-03.3, CFG-C03) | Belum ada jawaban: layar untuk pola lain belum dirancang | Bulanan saja. Tabel sudah bisa menampung rentang lain |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 11 | Pilihan backdating "Tolak lebih dari N hari" (CFG-B08) tidak punya tempat menyimpan N. Kode nilai `backdating_policy` juga belum ditentukan | `ALLOW`, `WARN`, `REJECT_AFTER_DAYS`, ditambah kolom `backdating_max_days` |
| 13 | Pesan yang tidak cocok atau belum ada:<br>• ACC-VAL-002 dipakai untuk fiscal year tumpang tindih, tetapi teksnya tentang tanggal posting<br>• ACC-VAL-019 berbunyi "sudah dipakai di Company ini", padahal kode Company unik per tenant<br>• Belum ada kode untuk aktivasi tanpa fiscal year, aktivasi tanpa Cost Center default, dan penolakan SOD-05 | Minta kode baru ke System Analyst. Jangan membuat kode sendiri |
| 14 | Kolom NPWP (`COMPANY.tax_id`) ada di DOC-06, tetapi tidak ada di daftar field SCR-02. Formatnya sudah ditetapkan 16 digit (OQ-OPS-11, DOC-25 A6) dan sudah tertulis di DOC-09 FD-23 | Tampilkan sebagai field opsional 16 digit |
| 15 | Siapa dan kapan Company boleh diubah ke `INACTIVE`, dan apakah bisa diaktifkan lagi | Jangan buat tombolnya dulu |
| 16 | Fiscal year hanya boleh ditutup bila semua periodenya `CLOSED` (DOC-09 R-14.5). Fiturnya baru dibangun di [tutup-buku](../tutup-buku/spec.md), M7 | Di M1 statusnya selalu `OPEN` |
| 17 | Role kustom boleh dipakai (CFG-J01), tetapi cara membuat role dan mengubah permission-nya belum ditulis | Pakai role default dulu |
| 18 | `COMPANY_DEFAULT_ACCOUNT` masih **Usulan** (DOC-06 D-16), padahal sudah menjadi syarat aktivasi di R-03.1 | Bangun sesuai usulan |
| 19 | Rincian pembatasan transaksi per project (R-19.6, CFG-P08, DOC-25 K26 **Usulan**):<br>• Daftar layar dokumen yang dibatasi: voucher, Voucher Pengeluaran, Payment Entry, PO, SPK, dokumen stok dan penjualan<br>• Filter daftar dokumen dan pencarian<br>• Dokumen yang dibuat Finance HO untuk project tersebut: boleh dilihat staf project atau tidak | Pemeriksaan dibuat satu fungsi bersama di server yang dipanggil saat simpan, submit, dan posting; daftar dokumen difilter dengan aturan yang sama |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Pustaka komponen UI: Ant Design, MUI, atau design system yang sudah ada | M0 | DOC-17 §11.1 no. 2 |
| Komponen grid: TanStack Table atau AG Grid | M1, paling lambat sebelum form voucher M3 | DOC-17 §11.1 no. 3 |
| Job queue: pg-boss atau Graphile Worker | M1 | DOC-17 §11.1 no. 1 |
| CI/CD: GitHub Actions atau GitLab CI, mengikuti tempat repositori kode | M0 | DOC-17 §11.1 no. 4 |
| Penyedia dan region cloud, termasuk object storage dan Keycloak terkelola | M0 untuk object storage, sebelum go-live untuk region production | DOC-17 §11.1 no. 5 |
| Metode MFA (mis. TOTP atau WebAuthn) dan daftar role yang wajib MFA | Go-live, diuji di UAT | DOC-17 §9.1 no. 4 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
