# Deployment dan pemulihan

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Disetujui** · Ketentuan infrastruktur [ADR-001](../../DOC/ADR-001_Database-per-Tenant.md). **Rencana operasi** · Gerbang W0–W5 dan tanggal Finance adalah acuan persiapan. Keputusan produksi masih memerlukan bukti.

## Topologi dan kapasitas

```mermaid
flowchart TD
    P["Proxy TLS"] --> S["SPA statis"]
    P --> A["API dan unduhan berizin"]
    A --> C["Resolver dan kredensial"]
    W["Worker artefak yang sama"] --> C
    C --> M[("erp_master")]
    C --> V["Secret Manager"]
    C --> R["Pool terbatas per rute"]
    R --> T[("Database tenant")]
    O["Runner terotorisasi"] --> B[("erp_tenant_template")]
    O --> M
    O --> T
    A --> F["Penyimpanan privat"]
    W --> F
```

Sajikan SPA dan API dari origin yang sama. Fallback deep link hanya untuk rute aplikasi. Lindungi namespace aset, API dan unduhan. Pisahkan akun kendali, runner dan role bisnis. `db_host`, `db_port`, `db_name`, `db_user` dan `secret_ref` berada di rute sejak node pertama. Gunakan skema lokal tetap `erp`.

Untuk setiap node, jumlahkan batas semua pool API dan worker di semua replika serta koneksi kendali, migrasi dan pemulihan. Sisakan ruang operasi di bawah `max_connections`. Terapkan `pool_max_size` per database dan batas waktu idle. Ukur puncak saat dua tenant aktif, rotasi rahasia dan pemindahan rute. D-08 menentukan kapasitas dan target pemulihan.

## Siklus tenant

| Tindakan | Langkah operator dan runner | Hentikan atau lanjutkan |
| --- | --- | --- |
| Provisioning | Catat PROVISIONING. Klon `erp_tenant_template` mutakhir. Siapkan role, rute, domain, seed lokal dan katalog. Verifikasi versi, checksum, FK, izin koneksi dan akun awal. | Kegagalan seed tetap tertutup. Lanjutkan dengan identitas yang sama. Gunakan ACTIVE dan READY hanya setelah verifikasi. |
| Katalog | Sinkronkan CURRENCY, LOCALE, PERMISSION dan SYSTEM_MODULE dari versi global. Cocokkan checksum dan LOCAL_CATALOG_VERSION. | Tenant hanya membaca. Sinkronisasi ulang menghasilkan keadaan yang sama. |
| Migrasi | Uji template lebih dahulu. Kunci satu tenant ACTIVE, tandai MIGRATING, lakukan expand, pengisian bertahap dan verifikasi data lama. | Catat versi baru hanya bila berhasil. Bila gagal, pertahankan versi sukses terakhir, tandai MIGRATION_FAILED dan tahan operasi bisnis tenant terkait. |
| Pemulihan migrasi | Telaah langkah gagal, perbaiki dan uji kembali pada salinan. Lanjutkan migrasi idempoten. | Cek versi, checksum dan smoke test sebelum READY. Tahap contract setelah semua klien dan tenant kompatibel. |
| Pindah node | Hentikan tulisan dan job target. Sinkronkan delta, cocokkan total, putus pool lama, ubah rute primer, invalidasi cache lalu uji. | Hanya satu tujuan menerima tulisan. Uji tenant lain tetap berjalan. |
| Suspend dan arsip | Batalkan cache dan pool segera. Tolak sesi, pekerjaan tertunda dan akses bisnis baru. | Simpan audit platform. Akses memerlukan status dan rute yang kembali sah. |

`TENANTS.status` mencatat siklus hidup. `migration_status` mencatat kesiapan skema secara terpisah. `PROVISIONING_AND_MIGRATION_LOGS` menyimpan operasi, versi target, waktu, hasil dan detail gagal teredaksi. Lihat [model kendali](04-ERD.md#kendali-platform).

## Pemulihan satu tenant

1. Identifikasi tenant, titik pemulihan, versi aplikasi dan bukti cadangan. Catat transaksi sah setelah titik target. Amankan rute dari penulisan ganda.
2. Pulihkan cadangan logis dengan `pg_restore` ke tujuan terisolasi. Untuk PITR fisik, pulihkan klaster terpisah sampai waktu target dan ekstrak hanya database tenant tujuan. Pertahankan operasi tenant lain.
3. Cocokkan checksum, versi skema dan katalog, pemilik role, lampiran terkait, saldo menurut PT dan project, stok, AR/AP, bank dan GL. Verifikasi tidak ada pengiriman ulang dari outbox yang dipulihkan.
4. Setelah disetujui, alihkan rute dan hentikan pool lama. Uji akses positif dan negatif. Rekonsiliasi atau terapkan ulang transaksi sah secara idempoten sebelum pembukaan. Rekam selisih data dan durasi aktual terhadap RPO/RTO D-08. Simpan bukti TEN-06 dan TEN-07.

## Promosi dan pengawasan

Bekukan lockfile dan versi runtime di W0. Jalankan lint, typecheck, unit, integrasi PostgreSQL, pemeriksaan keamanan, manifest konfigurasi, struktur dan UI. Build dan jalankan E2E di staging. Promosikan artefak yang sama. Pisahkan seed demo dari produksi. Hanya konfigurasi publik Vite mencapai browser. CI memeriksa kunci hilang, ganda, yatim dan rahasia yang bocor.

| Sinyal | Respons yang diusulkan |
| --- | --- |
| `/healthz` gagal atau `/readyz` kehilangan dependensi | Hentikan promosi. Cek rilis, koneksi dan dependensi. Gunakan rollback kode yang kompatibel dengan skema. |
| p95, galat atau koneksi naik | Pisahkan berdasarkan rilis dan tenant. Periksa kapasitas, pool usang dan beban ekspor. Bandingkan dengan pengukuran W0. |
| Umur antrean, kegagalan impor atau dead letter meningkat | Periksa lease, heartbeat dan versi job. Pulihkan dengan izin, audit serta kunci asal. |
| Selisih settlement, stok atau GL | Tahan penutupan terkait. Cocokkan transaksi, batch, mutasi dan audit hingga ketemu sumber selisih. |
| Rute salah, transaksi ganda atau data silang | Tahan pembukaan, hentikan job terkait, eskalasi dan jalankan pemulihan terotorisasi. |

## Cutover Finance

```mermaid
flowchart TD
    A["5 Mar · Integrasi dan review"] --> B["16 Mar · QA"]
    B --> C["19 Mar · Regresi"]
    C --> D["24 Mar · UAT"]
    D --> E["26 Mar · Sign-off"]
    D --> F["26 Mar · Dry run"]
    E --> G{"Kedua bukti lengkap?"}
    F --> G
    G -->|Tidak| H["Tahan dan eskalasi"]
    G -->|Ya| I["29 Mar · Keputusan go atau no-go"]
    I -->|Go| J["Smoke test dan checkpoint 31 Mar"]
    I -->|No-go| H
```

| Tanggal 2027 | Pekerjaan | Bukti untuk keputusan |
| --- | --- | --- |
| 5 Mar | 4.3.1 Integrasi dan 4.4.1 review posting/izin | Rekap master dan saldo pembuka, transaksi uji → jurnal, hasil cek idempotensi dan akses. Keduanya diperlukan untuk QA. |
| 16 Mar | 5.1.1 QA Finance | Bukti tes, rekonsiliasi persediaan, AR/AP, kas dan GL. Catat defek dan PIC. |
| 19 Mar | 5.2.1 Perbaikan dan regresi | Perbaiki blocker, uji ulang dan rekam risiko tersisa. |
| 24 Mar | 5.3.1 UAT | Berita acara, hitung saldo dan laporan, validasi master serta akses cabang/role. |
| 26 Mar | 5.4.1 Sign-off | Sesudah UAT, catat persetujuan dan ruang lingkup build yang diterima. |
| 26 Mar | 6.1.1 Dry run | Paralel dengan sign-off sesudah UAT. Bukti backup/restore, checksum, rekonsiliasi pembukaan dan prosedur rollback. |
| 29 Mar | 6.2.1 Go-live | Wajib kedua hasil 26 Mar. Catat keputusan go/no-go, hasil smoke test dan pemicu rollback. |
| 31 Mar | 6.4.1 Checkpoint | Rekonsiliasi pertama, metrik, insiden dan pemilik penyelesaian. Di luar enam gerbang bertag. |

Selama cutover, bekukan impor lama, rekonsiliasi saldo pembukaan, izin, versi, periode dan total kendali. Saat checkpoint, tinjau saldo, duplikasi, antrean dan insiden bersama pemilik serta tenggat. PM mengeskalasi risiko yang mengancam jadwal kepada IT Manager pada hari yang sama. [Monitoring Finance](../07-monitoring-finance-accounting.md#blocker-dan-risiko-dari-laporan-pm) mencatat penanggung jawab. Perubahan Gantt memerlukan keputusan formal.

---

**Acuan**  [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md) · [07-monitoring-finance-accounting](../07-monitoring-finance-accounting.md)

[Sebelumnya](11-Security-Architecture.md) · [Berikutnya](13-Requirement-Traceability-Matrix.md)
