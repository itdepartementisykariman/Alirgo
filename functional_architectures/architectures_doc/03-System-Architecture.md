# Arsitektur sistem

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Disetujui** · [ADR-001](../../DOC/ADR-001_Database-per-Tenant.md) untuk isolasi dan [DOC-13](../../DOC/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) untuk organisasi. **Baseline** · Monolit modular dan stack T1–T7 mengikuti [DOC-17](../../DOC/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md), yang masih berstatus draf. Struktur direktori dan layanan tambahan merupakan usulan.

Satu tenant adalah satu grup bisnis dengan satu database PostgreSQL operasional. Grup dapat mengelola beberapa PT sekaligus. Pengguna memilih PT yang boleh diakses setelah autentikasi. Permintaan dari domain yang dikenal masih harus lolos pemeriksaan keanggotaan dan hak atas objek.

## Batas komponen

```mermaid
flowchart TD
    A["Browser atau portal"] --> B["Reverse proxy satu origin"]
    B --> C["SPA React dan Vite"]
    B --> D["API NestJS"]
    D --> E["IAM dan resolver"]
    F["Worker"] --> E
    E --> G[("erp_master")]
    E --> H["Pool sesuai rute dan versi"]
    H --> I[("Database tenant A")]
    H --> J[("Database tenant B")]
    D --> K["Berkas privat"]
    F --> L["Adapter penyedia"]
```

Dua panah dari pool menunjukkan pilihan yang saling eksklusif untuk satu permintaan. Resolver membuka koneksi kendali tersendiri. Role database tenant hanya dapat terhubung ke database miliknya. Aplikasi dan worker berbagi artefak rilis. Hanya pekerjaan setelah transaksi lokal yang boleh memanggil penyedia untuk menghasilkan efek eksternal.

| Komponen | Tanggung jawab | Batas |
| --- | --- | --- |
| SPA TypeScript | TanStack Router mengatur rute dan filter. TanStack Query mengelola data server. Form menyimpan draf. shadcn/ui dan AG Grid Community menyajikan kontrol dan daftar. | Bersihkan cache, respons lama dan draf sensitif saat berganti konteks. Harga dan izin divalidasi ulang di server. |
| Layanan NestJS | Controller memeriksa DTO. Service pemilik memutuskan otorisasi, status dan transaksi. Repository Kysely menerima transaksi lokal yang sama. | Jangan membuka transaksi kedua untuk GL, SLE atau audit bisnis dari perintah yang sama. |
| IAM dan kendali | Identitas, keanggotaan, domain, registri, versi dan rute. Rahasia diperoleh melalui `secret_ref`. | `erp_master` menyimpan metadata platform. Tidak ada faktur, stok, payroll atau GL di sana. |
| Data tenant | Skema tetap `erp`, master grup, dokumen PT, referensi lokal, ledger, audit, outbox serta pekerjaan bisnis. | Tanpa FK atau join lintas database. Identitas IAM dipetakan dengan `APP_USER.identity_ref`. |
| Layanan tambahan | Usulan billing terpisah memberikan entitlement. Adapter kanal, pembayaran, perangkat, email dan penyimpanan diaktifkan sesuai kapabilitas. | Transaksi paket berada di layanan billing. Kredit pemakaian lokal dan rekonsiliasi tetap di tenant. |
| Pelaporan | Model baca menggabungkan data lokal yang sudah difilter. Ekspor besar masuk antrean. | Kunci cache memuat tenant, PT, scope, cabang, rentang dan versi. Invalidasi setelah commit. Baca sumber primer untuk saldo transaksi dan hak. |

## Resolusi tenant

```mermaid
flowchart TD
    A["Autentikasi aktor atau layanan"] --> B{"Domain dan keanggotaan cocok?"}
    B -->|Tidak| X["Hentikan sebelum kueri bisnis"]
    B -->|Ya| C["TENANTS dan TENANT_DB_ROUTES"]
    C --> D{"ACTIVE, READY dan versi cocok?"}
    D -->|Tidak| X
    D -->|Ya| E{"Satu rute primer sah?"}
    E -->|Tidak| X
    E -->|Ya| F["Ambil secret dan pool tenant"]
    F --> G{"Aksi dan objek diizinkan?"}
    G -->|Tidak| Y["Tolak tanpa mutasi"]
    G -->|Ya| H["Jalankan operasi lokal"]
```

`TENANT_DOMAINS.domain_name` menyimpan subdomain atau domain khusus akses web. Dua nama dapat merujuk tenant yang sama. Satu domain unik menunjuk satu tenant. `is_primary` pada domain memilih alamat utama, sedangkan `is_primary` pada rute memilih koneksi. Jangan mengambil host database dari URL atau DTO. Jika tidak ada bukti status yang masih sah, akses bisnis berhenti. Jalur publik menggunakan pemetaan host, slug dan token yang dibatasi. Worker mengulangi resolusi saat mengambil pekerjaan.

## Kepemilikan dan transaksi

| Pihak pemilik | Menulis | Serah terima |
| --- | --- | --- |
| Sales dan Purchase | Penawaran, SO, MR, pemilihan pemasok, PO dan permintaan retur | Gudang memvalidasi kuantitas dan mencatat DN atau PR. Accounting menguasai SI, PI dan PE. |
| Inventory dan produksi | Ledger stok, saldo, lot, opname, transit dan usulan konsumsi SPKP | Kirim dampak nilai ke Accounting dalam transaksi yang sama. Hasil belum lulus mutu belum tersedia dijual. |
| Accounting | Voucher, nomor final, batch, GL, saldo akun dan alokasi | Treasury mencocokkan mutasi bank. Status lunas dan rekonsiliasi disimpan terpisah. |
| Persetujuan | FD-09 dan persetujuan dokumen operasional | Hanya satu mesin aktif per jenis dan lingkup. DOC-24 memerlukan keputusan terpisah. Efek bisnis tetap milik domain. |
| Operasi, kanal, SDM dan AI | Tugas, koneksi, versi publikasi, catatan pegawai, usulan tindakan | Validasi ulang izin saat eksekusi. Gunakan FD-17 untuk sumber jurnal yang terintegrasi. |

Contoh AL-24 memakai satu transaksi untuk mengunci sisa PO, periode, saldo dan urutan nomor secara konsisten. Setelah validasi ulang, layanan menulis PR, SLE, perubahan saldo, voucher, GL, audit, respons idempoten dan outbox. Jika GL gagal, seluruh perubahan tersebut dibatalkan. Bila respons hilang setelah commit, kunci yang sama mengembalikan hasil tersimpan setelah pemeriksaan akses. Lihat [urutan interaksi](07-Sequence-Diagram.md).

## Organisasi, angka dan waktu

- ORG → BU → project → subproject memakai `ORG_UNIT`. Kedua tingkat terakhir bertipe PROJECT. DBO adalah peran. `PT_PROJECT_ASSIGNMENT` menentukan PT yang bertanggung jawab pada tanggal transaksi. BU diturunkan dari pohon.
- Terapkan FK lokal komposit untuk objek milik PT. `VOUCHER_LINE.project` dan `GL_ENTRY.project` wajib. Periksa keseimbangan per project. Pasangan antar-PT berbagi referensi dan satu commit di dalam grup.
- Gunakan `decimal(24,6)` untuk nominal, kuantitas dan nilai stok. Gunakan `decimal(24,9)` untuk kurs, konversi dan tarif valuasi. Hitung ulang di server memakai ACCOUNTING_SETUP. Pisahkan residu dan pembulatan kas. Konversi `Minor` sekali di batas API.
- Simpan waktu kejadian berzona dan tanggal bisnis lokal. Laporan memakai zona IANA usaha dan interval UTC dari awal inklusif sampai batas akhir eksklusif. Bekukan versi sumber, harga, satuan, aturan dan tarif saat dikunci.

## Struktur aplikasi usulan W0

| Lokasi | Isi |
| --- | --- |
| `apps/web/src/routes` | Shell publik/privat dan route loader, satu adapter navigasi per rute |
| `apps/web/src/features/{domain}` | Query keys, form, kolom grid, komponen domain dan halaman |
| `apps/web/src/components/ui` | Primitif shadcn/ui dan wrapper aksesibel yang dipakai lintas domain |
| `apps/web/src/lib` | Klien HTTP, session boundary, i18n, formatter |
| `apps/api/src/modules/{domain}` | Rute → service → repository. Service mengatur transaksi dan otorisasi aksi. |
| `apps/api/src/db` | Skema, migrasi, seed, transaction helper |
| `apps/api/src/worker` | Klaim job, dispatch, polling, retry, dead letter |
| `packages/contracts` | Zod DTO, status dan error code untuk API/UI, diimpor langsung |
| `config, scripts, docs` | Manifest env, struktur, kontrak OpenAPI, UI memory, runbook |

Arah dependensi berjalan dari rute ke layanan lalu repository. Kontrak Zod bersama diimpor langsung. Periksa siklus, ekspor perantara, konfigurasi dan ukuran modul di CI. Jalankan uji dua tenant sebelum memperluas sumber daya. Lihat [Keamanan dan pemisahan tugas](11-Security-Architecture.md) dan [Deployment dan pemulihan](12-Deployment-Architecture.md).

---

**Acuan**  [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [04-kontrak-api](../04-kontrak-api.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](02-FRD.md) · [Berikutnya](04-ERD.md)
