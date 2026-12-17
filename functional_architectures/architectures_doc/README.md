# Arsitektur ALIRGO ERP · ERP Isykariman

[As Reference](../README.md) · [ADR-001](../../DOC/ADR-001_Database-per-Tenant.md) · [DOC-14](../../DOC/DOC-14_REG_Document-Register.md)

**16 Desember 2026** · `miftah_branch` · 14 dokumen pendamping · 42 fitur · 43 diagram Mermaid

Paket ini menerjemahkan kebutuhan Alirgo ke rancangan ERP Isykariman. **Final Architecture Doc** adalah nama folder konsolidasi. Persetujuan berlaku per keputusan. Lihat [status keputusan](#status-keputusan) sebelum memilih pekerjaan implementasi.

Mulai dari [matriks ketertelusuran](13-Requirement-Traceability-Matrix.md) jika sudah memiliki nomor AL. Untuk menilai kesiapan Finance, periksa [risiko dan kapasitas](01-BRD.md#kesiapan-finance), [cutover](12-Deployment-Architecture.md#cutover-finance) dan [bukti penerimaan](14-Testing-and-Acceptance-Criteria.md#keputusan-rilis). Target 29 Maret dan pemeriksaan 31 Maret 2027 merujuk rencana Finance. Status aktual memerlukan konfirmasi PIC.

## Peta dokumen

| Dokumen | Pertanyaan yang dibahas |
| --- | --- |
| [01 · BRD · Kebutuhan bisnis](01-BRD.md) | Tujuan yang harus terlihat oleh pemilik proses, batas ruang lingkup, tahapan dan keputusan produk. |
| [02 · FRD · Persyaratan fungsional](02-FRD.md) | 42 fitur menurut ID AL, prasyarat, aturan, hasil, pengecualian dan kontrol lintas fitur. |
| [03 · Arsitektur sistem](03-System-Architecture.md) | Pemilihan tenant, modul, batas transaksi, komponen aplikasi dan worker. |
| [04 · ERD · Model data dan integritas](04-ERD.md) | 16 diagram relasi serta kamus kunci kendali, Accounting, operasi, workflow dan perluasan PM. |
| [05 · Proses bisnis dan pencatatan](05-Business-Process-Diagram.md) | Perubahan status, perhitungan, pengaruh ke stok, jurnal, kegagalan dan koreksi per modul. |
| [06 · Kasus penggunaan per aktor](06-Use-Case-Diagram.md) | Aktor, tujuan, prasyarat, jalur normal, alternatif dan hasil untuk 14 kelompok kebutuhan. |
| [07 · Urutan interaksi dan pemulihan](07-Sequence-Diagram.md) | Urutan login, posting, persetujuan, pelunasan dan callback saat hasil belum pasti. |
| [08 · DFD · Aliran data dan batas akses](08-Data-Flow-Diagram.md) | Konteks, proses tingkat 1 dan 2, penyimpanan, aliran masukan dan keluaran. |
| [09 · Arsitektur API dan kontrak transaksi](09-API-Architecture.md) | 15 kelompok operasi, contoh payload, versi, pengulangan aman, kesalahan dan integrasi. |
| [10 · UI/UX · Navigasi dan perilaku layar](10-UI-UX-Architecture.md) | Navigasi, pemilik state, rute dan perilaku layar, termasuk saat akses atau validasi gagal. |
| [11 · Keamanan dan pemisahan tugas](11-Security-Architecture.md) | Izin tindakan dan objek, konflik peran, akses operator, penyimpanan bukti dan audit. |
| [12 · Deployment dan pemulihan](12-Deployment-Architecture.md) | Kapasitas, migrasi, pengembalian versi, pemulihan per tenant dan cutover Finance. |
| [13 · Matriks ketertelusuran kebutuhan](13-Requirement-Traceability-Matrix.md) | Pemetaan AL ke bisnis, fungsi, kasus penggunaan, data, API, UI, pengujian dan keputusan terkait. |
| [14 · Pengujian dan kriteria penerimaan](14-Testing-and-Acceptance-Criteria.md) | 25 kelompok penerimaan, 7 uji isolasi, 9 uji Finance, 22 regresi modul dan bukti keputusan rilis. |

## Status keputusan

Status mengikuti [DOC-14](../../DOC/DOC-14_REG_Document-Register.md) v2.19. Bila label satu fitur mencakup beberapa sumber, terapkan keputusan yang disetujui hanya pada bagian yang diatur oleh keputusan tersebut. Pisahkan perluasan dari persyaratan dasarnya saat membuat tiket dan memutuskan penerimaan.

| Status | Sumber | Dampak pada rancangan |
| --- | --- | --- |
| **Disetujui dan wajib** | [ADR-001](../../DOC/ADR-001_Database-per-Tenant.md) | Satu database operasional per tenant, `erp_master` untuk kendali, tanpa FK lintas database. Satu tenant grup dapat menaungi beberapa PT. Pertahankan [TENANT_DOMAINS](04-ERD.md#kendali-platform) untuk nama domain web tervalidasi. |
| **Disetujui** | [DOC-13](../../DOC/DOC-13_ORG_Org-Hierarchy-Technical-Notes.md) v1.5.3 dan [DOC-15](../../DOC/DOC-15_DASH_Dashboard-Gap-Analysis.md) v1.3 | Hierarki ORG → BU → project → subproject, PT sesuai penugasan efektif, DBO sebagai peran, COA grup, konsol grup dan penelusuran KPI sesuai keputusan yang tercantum. |
| **Diterapkan ke baseline** | [DOC-16](../../DOC/DOC-16_MOCK_Mockup-Isykariman-Alignment.md) | Penyelarasan mockup dan COA. Komponen tambahan perlu ditinjau sesuai cakupannya. |
| **Draf dengan keputusan acuan** | [DOC-17](../../DOC/DOC-17_TRD_Solution-Blueprint-Tech-Stack.md) T1–T7, [DOC-18](../../DOC/DOC-18_SRS-OPS_Operations-Modules-Requirements.md), [DOC-19](../../DOC/DOC-19_MDC_Master-Data-Catalog.md), [DOC-20](../../DOC/DOC-20_ERD-OPS_Operations-Data-Model.md), [DOC-22](../../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md) | Gunakan keputusan teknis dan operasional yang tercatat. Desain terperinci, akses yang masih terbuka dan DDL memerlukan tinjauan tersendiri. |
| **Draf dan register** | DOC-01 sampai DOC-12, [DOC-14](../../DOC/DOC-14_REG_Document-Register.md), [DOC-21](../../DOC/DOC-21_GLOS_Glossary-ID-dan-Peta-Dokumen.md) | Dokumen kerja tetap draf. Register dan glosarium aktif membantu mengidentifikasi versi, nama dan keputusan. |
| **Penggalian kebutuhan** | [DOC-23](../../DOC/DOC-23_FBR_Finance-Business-Process-Review.md) | BREQ-026–033 dan pertanyaan OQ-FIN ditelaah berdasarkan status masing-masing. Usulan perubahan proses Finance belum disetujui. |
| **Usulan** | [DOC-24](../../DOC/DOC-24_WFL_Workflow-Module-Design.md) dan perluasan PM | Mekanisme saat ini menggunakan FD-09 dan DOCUMENT_APPROVAL. Sembilan entitas workflow dan 76 tabel tambahan PM dipisahkan dari 148 entitas beratribut model DOC. `TENANT_DATABASE` adalah batas konseptual. |

### Bukti fitur

Katalog memuat 10 fitur inti, 12 adaptasi dan 20 perluasan. Bukti PM berasal dari pengamatan 11 Desember 2026. **T** menunjukkan kontrol terlihat, **P** menunjukkan bukti parsial dan **U** menandai usulan. Pengamatan layar belum membuktikan simpan, hak peran lain, rumus, perangkat, pembayaran ataupun integrasi berhasil. Untuk P, konfirmasikan aturan dan akses sebelum aktivasi. Dalam kolom data pada matriks, **(U)** khusus menandai entitas usulan.

Dokumen UI asli di Reference PM mengulang kontrak API menurut [indeks sumber](../README.md#batas-validasi). Rancangan layar di sini mengacu pada sintesis [desain UI](../05-desain-ui.md) dan keputusan yang tersedia. Validasi detail interaksi bersama pengguna per peran.

## Contoh penelusuran AL-24

1. **Pembelian** · [B-04](01-BRD.md#b-04), [F-24](02-FRD.md#f-24) dan [UC-04](06-Use-Case-Diagram.md#uc-04) menjelaskan mengapa gudang boleh menerima 6 dari 10 unit yang dipesan.
2. **Pencatatan** · Pada [SCR-51](10-UI-UX-Architecture.md#satu-transaksi-di-scr-51), kirim penerimaan melalui [API-08](09-API-Architecture.md#api-08). Lihat [contoh permintaan](09-API-Architecture.md#contoh-pr-parsial) dan [relasi baris PO, PR dan PI](04-ERD.md#pengadaan).
3. **Hasil** · Stok bertambah 6, sisa PO menjadi 4. Untuk barang stok dalam contoh, jurnal mendebit 1150 dan mengkredit 2150. Ikuti [alur pengadaan](05-Business-Process-Diagram.md#pengadaan-sampai-pembayaran) sampai tagihan.
4. **Jika koneksi terputus** · Ikuti [urutan pengulangan](07-Sequence-Diagram.md#posting-penerimaan-dan-replay). Satu permintaan yang sama hanya boleh menghasilkan satu penerimaan. Jika jurnal gagal, perubahan stok dan dokumen ikut dibatalkan. Periksa [QA-13](14-Testing-and-Acceptance-Criteria.md#qa-13), PU-REF-01 dan FIN-07.

## Sumber dan pengelolaan perubahan

Delapan berkas induk menjadi rujukan langsung. Revisi yang dikaji bertanggal 16 Desember 2026. Nomor AL, SCR, D, TEN, FIN dan kode regresi dipertahankan. Nomor AL mengikuti katalog dan dapat melompati angka. Kode B, F, X, UC, API dan QA adalah indeks lokal paket ini. Misalnya F-24 dalam FRD merujuk AL-24, sedangkan kode pada DOC dibaca dalam konteks dokumen asal.

| Sumber induk | Digunakan untuk |
| --- | --- |
| [README](../README.md) | Urutan acuan, revisi dan batas bukti PM. |
| [01-katalog-fitur](../01-katalog-fitur.md) | Fitur, bukti, keputusan dan gelombang. |
| [02-alur-dan-aturan](../02-alur-dan-aturan.md) | Proses, rumus, jurnal dan contoh per modul. |
| [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) | Topologi, penyelarasan keputusan dan kamus entitas. |
| [04-kontrak-api](../04-kontrak-api.md) | Perintah, respons, versi dan kesalahan. |
| [05-desain-ui](../05-desain-ui.md) | Komponen layar, navigasi dan tindakan. |
| [06-backlog-dan-qa](../06-backlog-dan-qa.md) | Kriteria penerimaan, isolasi dan keputusan produk. |
| [07-monitoring-finance-accounting](../07-monitoring-finance-accounting.md) | Jadwal, kapasitas, risiko, penanggung jawab dan bukti rilis. |

Saat ada perubahan, simpan ID, pemilik keputusan, tanggal, rujukan dan bukti persetujuan. Perbarui matriks, aturan transaksi, diagram, kontrak dan skenario yang terkena dampak. Sebelum rilis, hubungkan hasil uji dengan versi build, data uji, pelaksana, waktu dan bukti. Dokumen pengujian memuat rencana dan hasil yang diharapkan. Pelaksanaan UAT dan persetujuan rilis dicatat terpisah.

---

**Acuan**  [README](../README.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sumber induk](../README.md) · [Berikutnya](01-BRD.md)
