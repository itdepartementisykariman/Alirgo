# Configuration Workbook dan Setup Guide

## Modul Accounting untuk Platform ERP Multi-Tenant

| Atribut | Nilai |
|---|---|
| Status | Draft untuk workshop konfigurasi |
| Versi | 0.22.38 |
| Tanggal | 31 Desember 2026 |
| Penyusun | Functional Consultant (draft) |
| Pembaca | Tim implementasi / functional consultant, Finance Administrator klien, Treasury Grup, pemilik modul Sales/Purchase/Gudang, Data Owner master data |
| Sumber | `Spesifikasi-Fungsional_DOC-09.md`, `Model-Data-Accounting_DOC-06.md`, `Kebutuhan-Sistem-Accounting_DOC-02.md`, `Struktur-Organisasi_DOC-13.md`, `Penyelarasan-Mockup_DOC-16.md`, `Kebutuhan-Modul-Operasional_DOC-18.md` (DOC-18), `Katalog-Master-Data_DOC-19.md` (DOC-19), `Model-Data-Operasional_DOC-20.md` (DOC-20) |
| Dokumen terkait | `UAT-Test-Scripts.md`, `SOP-dan-Panduan-Pengguna_DOC-11.md`, `Diagram-Sistem-Lengkap_DOC-07.md` (SWL-03, SWL-13, SWL-14) |

> Workbook ini mencatat **keputusan konfigurasi** per tenant/Company dan **langkah setup** untuk menerapkannya. Nilai default adalah rekomendasi Functional Consultant berdasarkan FSD, bukan keputusan final. Parameter yang belum diputuskan bisnis ditandai **Perlu konfirmasi**.

### Cara memakai workbook

1. Satu salinan workbook dibuat per tenant. Seluruh organisasi (Nama Organisasi beserta semua PT) adalah satu tenant (D-ORG-09). Parameter tingkat grup (bagian P dan Q) diisi sekali; parameter tingkat Company diisi per PT, umumnya disalin dari template PT grup (CFG-Q07).
2. Kolom **Nilai klien** diisi saat workshop konfigurasi bersama pemilik keputusan. Bila klien memakai default, tulis "Default".
3. Status workbook: **Draft** (sedang diisi) → **Disetujui** (ditandatangani di §6.2). Perubahan setelah disetujui dicatat di riwayat perubahan dan diterapkan melalui proses change request.
4. Parameter bertanda 🔒 dikunci setelah posting pertama atau setelah dipakai transaksi; putuskan dengan cermat sebelum go-live.
5. Kolom **Referensi** menunjuk ke FR (SRS), FDD/FD/CL (FSD), RP/VN (ERD).

### Riwayat perubahan

| Versi | Tanggal | Perubahan | Oleh |
|---|---|---|---|
| 0.1 | 28-11-2026 | Draft awal workbook dan setup guide | Functional Consultant |
| 0.2 | 01-12-2026 | Struktur organisasi berjenjang (D-ORG-01–09): bagian 2.P parameter grup (CFG-P01–P06) dan 2.Q struktur organisasi, penugasan PT–Project, rekening bank (CFG-Q01–Q07); CL-07 otomatis dan CL-08 baru; role dan scope ORG_UNIT di CFG-J; template §3.8–§3.10; setup guide dipecah menjadi setup grup dan inisiasi PT; dataset UAT §5.11–§5.14; go-live checklist dan isu terbuka diperbarui | Functional Consultant |
| 0.3 | 03-12-2026 | Penyelarasan mockup ISYKARIMAN GROUP (D-ORG-12–15): istilah **BDO → Sub BU** (`SUB_BU`, kode contoh `SUB2.1`, role `SUB_BU_CONTROLLER`); hierarki fleksibel dan sub-project di CFG-Q01 dan template §3.8 (DR-026, ACC-VAL-040); COA tunggal grup §2.D.1 sebagai isi CFG-D01/CFG-Q07 (D-ORG-13); satu akun GL 1112.nn per rekening di CFG-Q03 dan §3.10; CFG-P07 tarif PPN (OQ-IKG-05); CFG-Q08 template jurnal (FR-058, FD-32) dan template §3.11; contoh struktur ISYKARIMAN §5.15; go-live checklist dan isu terbuka 27–31 | Functional Consultant |
| 0.3.1 | 03-12-2026 | §5.15 mengikuti bagan struktur dari stakeholder (REF-03, DOC-16 v1.1): Project B1 ke Sub BU 2.1, Project E1 kedua langsung di BU 5, Sub BU 4.3/6.2/7.1 kosong, M1/M2 langsung di BU 7; aturan pemuatan untuk OQ-IKG-07–09 | Functional Consultant |
| 0.3.2 | 03-12-2026 | §5.15 penugasan PT many-to-many dibaca dari garis bagan (DOC-16 v1.2): PT B1a/B1b juga di Project A1, PT C1a/C1b juga di Project C2, PT C3a juga di Project E1, PT C1c hanya di Project C2; isu terbuka 28 | Functional Consultant |
| 0.4 | 05-12-2026 | Tingkat Sub BU dihapus (D-ORG-16): struktur Organisasi › BU › Project › sub-project; `unit_type` tanpa `SUB_BU` dan aturan induk baru di CFG-Q01 dan template §3.8 (ACC-VAL-040); role `SUB_BU_CONTROLLER` dihapus dari CFG-J07 dan matriks role, diganti `PROJECT_FINANCE`/`BU_HEAD` dengan beberapa baris scope ORG_UNIT (template §3.4); dataset UAT §5.11 dan §5.14 disesuaikan (`ug.subbu32` → `ug.prje2`, tambah `ug.prjc12`); §5.15 memakai nama project berprefiks `<Sub BU> - <Project>`; OQ-IKG-07 tertutup; isu terbuka 27–28 diperbarui, isu 32–33 (OQ-IKG-10, OQ-IKG-11) baru | Functional Consultant |
| 0.4.1 | 05-12-2026 | §5.15 merujuk gambar struktur terkini `reference/isykariman_org_structure_v3.png`; sumber Alignment v1.3.1 | Functional Consultant |
| 0.5 | 07-12-2026 | Penerapan usulan 7 Desember 2026 dan modul operasional (DOC-18/19/20): akun tambahan COA §2.D.1 (1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, 5240) Ditetapkan; bagian baru §2.R parameter modul operasional CFG-SL01–SL07, CFG-PU01–PU09 (pembelian), CFG-ST01–ST08 (stok) dengan ambang CFG-PU02/CFG-ST04 Rp 500.000; CFG-J08 role operasional, matriks permission DOC-18, contoh scope per PT; template master data §3.12–§3.19; setup guide Bagian C (urutan impor DOC-19 §9, gudang per PT `C1A-UTAMA`, `A1-UTAMA`, `A1-PINJAMAN`); go-live checklist 21–28; parameter dan isu terbuka yang memiliki nilai usulan ditutup (OQ-IKG-02/03/05/06/08/10/11, OQ-OPS, Purchase Receipt 2150, QD-008, D-ORG-18); isu 34–39 baru; ringkasan §1 dikoreksi | Functional Consultant |
| 0.6 | 08-12-2026 | Penerapan saran DOC-22: CFG-J04 ditambah tiga kombinasi role berperingatan; matriks operasional Payment Entry hanya ACCOUNTANT; tabel default permission master data dan `ops_document.view` (FSD §3.3); 22 jalur menu di setup guide mengikuti struktur menu baru FSD §4.1 (Pengaturan, Keuangan) | Functional Consultant |
| 0.7 | 08-12-2026 | Multi-bahasa: CFG-A07 bahasa default tenant, CFG-A08 bahasa aktif, CFG-A09 bahasa dokumen cetak (P1); 28 jalur menu di setup guide memakai nama resmi bahasa Inggris (FSD §4.0) | Functional Consultant |
| 0.7.1 | 08-12-2026 | PT legal Gym = PT A1 (GYM) (A-OPS-02); contoh gudang A1-* tetap nama contoh. | Functional Consultant |
| 0.7.2 | 09-12-2026 | Matriks CFG-J: penanda **Perlu konfirmasi** OQ-FIN-08 pada Payment Entry (DOC-23). | Functional Consultant |
| 0.8 | 10-12-2026 | Akun default per Company sesuai ERD 0.8 (DOC-06 §5.2.1) dan FSD 0.9 (R-03.6): CFG-B11 Cost Center default, CFG-B12 akun default per peran, §2.B.1 peta peran → akun template COA tunggal; ringkasan bagian B 10 → 12 (total 142); setup guide B1, B3, B7. | Functional Consultant |
| 0.8.1 | 10-12-2026 | Nomor versi dihapus dari rujukan ke dokumen lain (baris Sumber); versi terkini dibaca di DOC-14 §1 sesuai aturan rujukan DOC-21 §4. Isi tidak berubah dari 0.8. | Functional Consultant |
| 0.9 | 11-12-2026 | §2.R CFG-PU07: penyetuju tingkat dua ditetapkan Dirut Grup setelah DBO; nominal ambang (Rp) masih **Perlu konfirmasi**; penanggung jawab ditambah Dirut Grup. Isi ini masuk 10 Des 2026 tanpa kenaikan versi; versi dan riwayat dicatat 11 Des 2026 (DOC-14 §3.29). | Functional Consultant |
| 0.10 | 11-12-2026 | §2.R CFG-PU07 Ditahan dan CFG-PU10 baru (Rp 5.000.000); CFG-J08 dan template §3.4 role PURCHASE_SUPERVISOR; catatan SoD pengecualian DBO; rentang CFG-PU01–PU10 dan butir terbuka 34 (DOC-14 §3.31). | Functional Consultant |
| 0.11 | 11-12-2026 | §2.R CFG-SL02 dan CFG-PU03: pengecualian untuk pembayaran lebih dulu tanpa DP (DOC-14 §3.32). | Functional Consultant |
| 0.11.1 | 11-12-2026 | §2.R CFG-PU07 = Rp 50.000.000 (Ditetapkan), CFG-PU10 nilai tepat dikonfirmasi; butir terbuka 34 (DOC-14 §3.33). | Functional Consultant |
| 0.11.2 | 11-12-2026 | CFG-J08, template §3.4 ops.dirut.grp, dan matriks permission: kolom PURCHASE_SUPERVISOR dan GROUP_DIRECTOR (DOC-14 §3.34). | Functional Consultant |
| 0.12 | 12-12-2026 | Kolom FINANCE_OFFICER di matriks CFG-J, payment_entry dipindah dari ACCOUNTANT; kombinasi role dan user UAT. | Functional Consultant |
| 0.13 | 12-12-2026 | Matriks CFG-J: payment_entry.verify untuk ACCOUNTANT. | Functional Consultant |
| 0.13.1 | 12-12-2026 | Gym ditetapkan sebagai BU tersendiri (OQ-FIN-02 ditutup). | Functional Consultant |
| 0.13.2 | 13-12-2026 | Matriks CFG-J: payment_entry.create/submit dicabut dari ACCOUNTANT (sisa yang belum dihapus di 0.12). | Functional Consultant |
| 0.13.3 | 13-12-2026 | Matriks CFG-J: Hak stock_reconciliation.approve untuk APPROVER (tingkat tambahan di atas CFG-ST08). | Functional Consultant |
| 0.13.4 | 14-12-2026 | CFG-I11–I14 untuk checklist CL-09–CL-12. | Functional Consultant |
| 0.14 | 15-12-2026 | Hasil meeting Procurement (DOC-26): CFG-J08 role baru (SPK_APPROVER, PROJECT_MANAGER, QC, LOGISTICS_ADMIN, usulan); matriks CFG-J (MR oleh PM, PO tanpa Dirut, belanja langsung diketahui Kepala Procurement) dan tabel permission procurement baru; template §3.4; CFG-PU05 (format nomor meeting), CFG-PU07 (kini SPK, tepat Rp50 jt naik), CFG-PU10 (tingkat tertinggi PO), CFG-PU11–PU12 baru; butir terbuka 34. | Functional Consultant |
| 0.15 | 16-12-2026 | Telaah gap wadah 1.2.1 (DOC-25 §5): label akun §2.D.1 dan isi COA diubah menjadi **Usulan**; slot akun usulan 1121, 1161, 2121, 2122, 2165, 2170, 5250, 5260; WRITE_OFF; format `1112.nn` (CFG-D02); 1 rekening = 1 PT (CFG-D08); default akun tetap per PT; CFG-C03 bulanan; usulan dimensi CFG-F01/F03; CFG-ST08 sebagai eskalasi di atas Manager Accounting; format NPWP/NITKU. | Functional Consultant |
| 0.16 | 16-12-2026 | CFG-PU02 khusus batas wajib PO barang/material; CFG-PU13 baru (estimasi non-PO, tidak memblokir); slot akun usulan 1170 Biaya dibayar di muka (DOC-25 §5 B6). | Functional Consultant |
| 0.17 | 16-12-2026 | §2.D.1 slot akun 1.2.1 disetujui (DOC-25 TA-02) dan aturan perubahan COA; CFG-F01 dimensi sebagai standar sementara (TA-03). | Functional Consultant |
| 0.18 | 16-12-2026 | CFG-J04/J08 dan matriks permission: role ACCOUNTING_MANAGER (stock_reconciliation.approve), STOCK_MANAGER memegang stock_reconciliation.verify (DOC-25 TA-07b). | Functional Consultant |
| 0.19 | 16-12-2026 | Penyelarasan audit 16 Des 2026: CFG-J04, contoh user ACCOUNTING_MANAGER, fin.apr.a1, cut-over C10, butir terbuka #6, catatan 2120. | Functional Consultant |
| 0.19.1 | 16-12-2026 | Matriks procurement: FINANCE_OFFICER membuat Voucher Pengeluaran non-PO (jawaban 16 Des 2026, DOC-25 K1–K4) | Functional Consultant |
| 0.19.2 | 17-12-2026 | Matriks operasional: `direct_purchase.approve` untuk APPROVER pada langkah DBO non-PO jenis biaya (DOC-25 K4). | Functional Consultant |
| 0.19.3 | 17-12-2026 | CFG-F06 dan langkah A6 (project bawaan dan selalu wajib), CFG-M03, CFG-PU02, rentang CFG-PU01–PU13, ACC-VAL-040, kategori satuan, tipe gudang LOANABLE, pengelola Item Price, §5.7 (DOC-14 §3.68). | Functional Consultant |
| 0.19.4 | 17-12-2026 | CFG-PU03 pengecualian hanya CBD; CFG-PU08 tidak berlaku untuk termin SPK; CFG-G03 nilai Payment Entry (DOC-14 §3.69). | Functional Consultant |
| 0.20 | 17-12-2026 | CFG-B13–B15 baru (total 145); CFG-I11–I14 tidak menahan; CFG-J rekening dan parameter grup ke Finance; CFG-H01, J08, M01, PU11; butir 21, 23, 26 (DOC-14 §3.70). | Functional Consultant |
| 0.20.1 | 17-12-2026 | CFG-SL02 tanpa pengecualian penjualan; akun 2121 dan ADVANCE_RECEIVED; butir 26 ditutup (DOC-14 §3.71). | Functional Consultant |
| 0.21 | 18-12-2026 | CFG-P08 baru (total 146), nilai Isykariman Ya (Usulan); Treasury Grup dipegang Finance HO (DOC-25 K25, K26; DOC-14 §3.76). | Functional Consultant |
| 0.21.1 | 18-12-2026 | CFG-F01, CFG-F03, isu terbuka 6: cabang = sub-project, dimensi standar Project dan Cost Center (DOC-25 K27; DOC-14 §3.77). | Functional Consultant |
| 0.21.2 | 19-12-2026 | Isolasi tenant: satu database per tenant + `erp_master` (DOC-25 K28; DOC-14 §3.79). | Functional Consultant |
| 0.21.3 | 25-12-2026 | Tiga peran akun penjualan unit properti (DOC-25 K30; DOC-14 §3.82). | Functional Consultant |
| 0.21.4 | 26-12-2026 | CFG-SL08 baru (total 147); CFG-SL04, matriks CFG-J: Supervisor Lokasi dan DBO (DOC-25 K32; DOC-14 §3.84). | Functional Consultant |
| 0.21.5 | 26-12-2026 | §2.R, §4.5, checklist 21 dan 27: CFG-SL tidak diisi untuk go-live (DOC-25 K35; DOC-14 §3.85). | Functional Consultant |
| 0.21.6 | 26-12-2026 | CFG-J07: susunan role Finance proyek properti (DOC-25 K36; DOC-14 §3.86). | Functional Consultant |
| 0.21.7 | 27-12-2026 | CFG-J07: susunan role Finance proyek diputuskan; CFG-P08 mencakup bukti bayar dan PPJB (DOC-25 K37; DOC-14 §3.87). | Functional Consultant |
| 0.21.8 | 28-12-2026 | CFG-SL07: PT Gym diubah ke Ya saat stok gym pindah (DOC-25 K43; DOC-14 §3.93). | Functional Consultant |
| 0.21.9 | 28-12-2026 | CFG-I15 (CL-13) dan permission `stock_entry.allocate_unit` (DOC-25 K44; DOC-14 §3.94). | Functional Consultant |
| 0.21.10 | 28-12-2026 | §2.D.1: usulan akun 1460–1464, persediaan tanah, dan unit siap jual (DOC-25 K45; DOC-14 §3.95). | Functional Consultant |
| 0.21.11 | 28-12-2026 | Urutan saldo awal: biaya awal unit dan saldo kontraktor (DOC-25 K46; DOC-14 §3.96). | Functional Consultant |
| 0.21.12 | 28-12-2026 | Matriks: `budget.manage`, `budget.approve` (DOC-25 K47; DOC-14 §3.97). | Functional Consultant |
| 0.21.13 | 28-12-2026 | Akun usulan 2135 dan CFG-P09: potongan PPh kontraktor (DOC-25 K48; DOC-14 §3.98). | Functional Consultant |
| 0.21.14 | 28-12-2026 | §3.7A template saldo awal rinci, CFG-M03, urutan saldo awal (DOC-25 K49; DOC-14 §3.99). | Functional Consultant |
| 0.21.15 | 28-12-2026 | Langkah setup 11 memakai SCR-59; CFG-H06 (DOC-25 K50; DOC-14 §3.100). | Functional Consultant |
| 0.21.16 | 28-12-2026 | `login_id` dan prasyarat setup: akun login aplikasi (DOC-25 K51; DOC-14 §3.101). | Functional Consultant |
| 0.22 | 28-12-2026 | §6.1 menjadi kriteria siap go-live: tiga tingkat syarat, cacat kritis, butir 29–40, cara sementara, waktu dan pengambil keputusan; CFG-M01 (DOC-25 K52; DOC-14 §3.102). | Functional Consultant |
| 0.22.1 | 28-12-2026 | CFG-J04, CFG-J08, dan contoh penugasan: role SALES_ADMIN (DOC-25 K53; DOC-14 §3.103). | Functional Consultant |
| 0.22.2 | 28-12-2026 | §6.1 butir 27: UAT-PROP wajib untuk penjualan unit (DOC-25 K54; DOC-14 §3.104). | Functional Consultant |
| 0.22.3 | 28-12-2026 | CFG-J08 dan contoh penugasan: Direktur Utama menyetujui harga unit di bawah HPP anggaran (DOC-25 K55; DOC-14 §3.105). | Functional Consultant |
| 0.22.4 | 29-12-2026 | CFG-Q05: kolom yang dipetakan per bank (DOC-25 K58; DOC-14 §3.109). | Functional Consultant |
| 0.22.5 | 29-12-2026 | §3.7A: kolom installment_no dan contoh faktur yang dicicil (DOC-25 K63; DOC-14 §3.116). | Functional Consultant |
| 0.22.6 | 29-12-2026 | §3.7: kelebihan bayar pelanggan di 2120, contoh akun bank dibetulkan (1120 tidak boleh di file ini sejak K49); §6.1 butir 32 (DOC-25 K64; DOC-14 §3.117). | Functional Consultant |
| 0.22.7 | 29-12-2026 | CFG-M01 menjadi 31 Maret 2027; §6.1.4 PT yang menyusul; §6.1.5 urutan 29 Maret–7 April dan data latihan; §6.1.6 batas kembali ke cara lama (DOC-25 K65; DOC-14 §3.121). | Functional Consultant |
| 0.22.8 | 29-12-2026 | §6.1 butir 38: nilai SPK yang masih berjalan (DOC-25 K66; DOC-14 §3.122). | Functional Consultant |
| 0.22.9 | 29-12-2026 | CFG-H01–H03: batas Rp 50.000.000, tingkat 2 Finance Controller; hak `voucher.approve`; §3.6 dan contoh §5.9 (DOC-25 K67; DOC-14 §3.123). | Functional Consultant |
| 0.22.10 | 29-12-2026 | CFG-P07: tarif PPN dipakai hanya untuk PT yang sudah PKP (DOC-25 K68; DOC-14 §3.124). | Functional Consultant |
| 0.22.11 | 29-12-2026 | Usulan akun 2124 Margin cicilan ditangguhkan dan 4140 Pendapatan margin cicilan (DOC-25 K69; DOC-14 §3.125). | Functional Consultant |
| 0.22.12 | 29-12-2026 | CFG-P07, akun 2130, dan butir go-live 35: PPN uang pembeli unit (DOC-25 K71; DOC-14 §3.127). | Functional Consultant |
| 0.22.13 | 29-12-2026 | Matriks: `budget.view`; butir go-live 38: RAB dan nilai SPK di SCR-74 (DOC-25 K72; DOC-14 §3.128). | Functional Consultant |
| 0.22.14 | 29-12-2026 | §2.H dan template §3.6 menjadi alur persetujuan di SCR-59; batas CFG-PU07, CFG-PU10, CFG-ST08 diubah di sana; hak `workflow.*` dan penyetuju departemen; langkah B4 dan C11, butir go-live 6 (DOC-25 K73; DOC-14 §3.129). | Functional Consultant |
| 0.22.15 | 30-12-2026 | §2.R: tempat simpan setiap parameter, urutan baca nilai, dan persetujuan orang kedua; `ops_settings.approve`; langkah C2, butir go-live 21 (DOC-25 K74; DOC-14 §3.130). | Functional Consultant |
| 0.22.16 | 30-12-2026 | CFG-P07 dan CFG-P09: disimpan menurut tanggal berlaku di SCR-58; akun 1140; langkah C6; butir go-live 20 (DOC-25 K75; DOC-14 §3.131). | Functional Consultant |
| 0.22.17 | 30-12-2026 | §2.J, §2.R: siapa yang melihat dan mengubah pengaturan; `ops_settings.view` (DOC-25 K76; DOC-14 §3.132). | Functional Consultant |
| 0.22.18 | 30-12-2026 | §2.J, §3.4: role DBO `BU_APPROVER`, cakupan per role, kombinasi role; CFG-ST08 ke `CONTROLLER` (DOC-25 K77; DOC-14 §3.133). | Functional Consultant |
| 0.22.19 | 30-12-2026 | CFG-D07, CFG-G01–G04: tipe voucher CLOSING dan series-nya untuk jurnal penutup tahun; butir terbuka 21 (DOC-25 K78; DOC-14 §3.134). | Functional Consultant |
| 0.22.20 | 30-12-2026 | CFG-D10 dan §2.D.2 baru: baris arus kas per akun; template §3.1 (DOC-25 K79; DOC-14 §3.135). | Functional Consultant |
| 0.22.21 | 30-12-2026 | §2.R: semua angka usulan adalah isian yang dapat diubah, letak dan pengubahnya; P-17 dan P-18; CFG-H01, CFG-PU05, dan CFG-ST08 dipakai sementara (DOC-25 K80; DOC-14 §3.136). | Functional Consultant |
| 0.22.22 | 30-12-2026 | Akun 2156 Pekerjaan kontraktor belum ditagih di §2.D.1 dan §2.D.2; cara memuatnya di §3.7; urutan saldo awal (DOC-25 K81; DOC-14 §3.137). | Functional Consultant |
| 0.22.23 | 31-12-2026 | CFG-J08 dan contoh penugasan: Direktur Utama tidak lagi menyetujui harga unit di bawah HPP anggaran; sistem menolaknya (DOC-25 K82; DOC-14 §3.138). | Functional Consultant |
| 0.22.24 | 31-12-2026 | §2.D.2: dana antar-PT dipecah menjadi dua kode baris arus kas (DOC-25 K84; DOC-14 §3.140). | Functional Consultant |
| 0.22.25 | 31-12-2026 | CFG-PU02: barang yang sudah dibayar staf diperingatkan, bukan ditolak (DOC-25 K85; DOC-14 §3.142). | Functional Consultant |
| 0.22.26 | 31-12-2026 | §2.R: P-12 dikelola Finance dan disetujui Finance Controller (DOC-25 K86; DOC-14 §3.143). | Functional Consultant |
| 0.22.27 | 31-12-2026 | CFG-H06 dan CFG-J04: pengganti DBO (DOC-25 K87; DOC-14 §3.144). | Functional Consultant |
| 0.22.28 | 31-12-2026 | §2.R: P-19 dan P-20, batas tunggakan dan tenggat peringatan terakhir (DOC-25 K88; DOC-14 §3.145). | Functional Consultant |
| 0.22.29 | 31-12-2026 | CFG-G04 dan CFG-PU05: token dan pola nomor PO; §2.R: P-21, batas perpanjangan; akun 2120 (DOC-25 K90; DOC-14 §3.147). | Functional Consultant |
| 0.22.30 | 31-12-2026 | Akun usulan 1151; CFG-P09 (pembulatan, jasa konsultansi); P-15, P-22, P-23; saldo persediaan bila Inventory ditunda; `supplier.identity` (DOC-25 K91; DOC-14 §3.148). | Functional Consultant |
| 0.22.31 | 31-12-2026 | §6.1.3: butir 41 baru (status PKP tiap PT), butir 33, 35, dan 36 merujuk formulirnya; §6.1.6: pemutus yang belum ditunjuk berarti tunda (DOC-25 K92; DOC-14 §3.149). | Functional Consultant |
| 0.22.32 | 31-12-2026 | §2.P, §2.B, dan §2.R: sepuluh parameter disetujui orang kedua beserta nama kuncinya; langkah A4; CFG-B13 dan CFG-ST08: kapan angkanya diisi (DOC-25 K93; DOC-14 §3.150). | Functional Consultant |
| 0.22.33 | 31-12-2026 | §2.R: P-24, denda telat mengembalikan uang pembeli (DOC-25 K95; DOC-14 §3.152). | Functional Consultant |
| 0.22.34 | 31-12-2026 | Hak `purchase_invoice.allocate_unit` dan `expense_type.manage`; seri nomor Voucher Pengeluaran; langkah C2a isi Jenis Biaya; CFG-H01 (DOC-25 K96; DOC-14 §3.153). | Functional Consultant |
| 0.22.35 | 31-12-2026 | Templat baru §3.20–§3.23: tipe unit dan cara bayar, unit, pembeli berjalan, jadwal bayar; langkah C10a, C10b, dan C10c; urutan saldo awal; §6.1 butir 33–35; §6.1.5 (DOC-25 K97; DOC-14 §3.154). | Functional Consultant |
| 0.22.36 | 31-12-2026 | CFG-PU05, CFG-G04, CFG-H01, CFG-M01, CFG-ST08, dan CFG-B08 tidak lagi menunggu jawaban; akun 2123; kode akun usulan dipakai (DOC-25 K98; DOC-14 §3.155). | Functional Consultant |
| 0.22.37 | 31-12-2026 | Nama PT legal Gym diganti nama dummy PT A1 (GYM); data asli dimuat sesuai fasenya (DOC-14 §3.156). | Functional Consultant |
| 0.22.38 | 31-12-2026 | Pengelola pengaturan properti: status mengikuti K98 (DOC-14 §3.157). | Functional Consultant |

## 1. Ringkasan parameter

| Bagian | Topik | Jumlah parameter |
|---|---|---|
| A | Tenant dan initial setup | 6 |
| B | Company dan kebijakan | 15 |
| C | Fiscal year dan periode | 5 |
| D | Chart of Accounts | 9 |
| E | Cost Center | 4 |
| F | Accounting Dimension | 9 |
| G | Tipe voucher dan series penomoran | 8 |
| H | Aturan approval | 6 |
| I | Checklist tutup buku | 10 |
| J | Role, permission, user, dan scope | 8 |
| K | Integrasi source system | 7 |
| L | Laporan dan ekspor | 5 |
| M | Saldo awal | 5 |
| N | Lampiran dan notifikasi | 5 |
| O | Akses dukungan platform | 4 |
| P | Parameter grup (rekonsiliasi, pemisahan tugas, saldo project, antar-PT, PPN, pembatasan transaksi per project) | 8 |
| Q | Struktur organisasi, penugasan PT–Project, rekening bank, template jurnal | 8 |
| R | Parameter modul operasional: penjualan (CFG-SL), pembelian (CFG-PU), stok (CFG-ST) | 25 |
| **Total** | | **147** |

Bagian **P** dan **Q** adalah parameter **tingkat grup**: diisi sekali di tingkat Organisasi dan berlaku untuk semua PT (D-ORG-06–D-ORG-09, `Struktur-Organisasi_DOC-13.md` §3.13). Bagian **R** diisi sekali sebagai nilai grup dan dapat dibedakan per PT bila parameter menyebut "per PT".

Catatan v0.5: jumlah parameter D, P, dan Q dikoreksi sesuai isi tabel (D01–D09, P01–P07, Q01–Q08). Status **Ditetapkan (7 Des 2026, penerapan usulan)** berarti nilai default/rekomendasi diterapkan sebagai keputusan baseline; klien tetap dapat mengisi nilai lain di kolom **Nilai klien** saat workshop.

## 2. Workbook parameter

### 2.A Tenant dan initial setup (SCR-01)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-A01 🔒 | Presisi nominal (jumlah desimal) | 0–6 | 2 | | Finance Controller | FR-037, RP-002, FD-02 |
| CFG-A02 | Presisi kurs | 0–9 | 9 (dipakai saat multi-currency aktif) | | Finance Controller | FR-037, Q-004 |
| CFG-A03 🔒 | Metode pembulatan | HALF_UP (commercial), HALF_EVEN (banker's) | HALF_UP | | Finance Controller | FR-037, RP-002 |
| CFG-A04 | Toleransi keseimbangan debit/kredit | ≥ 0 | 0 | | Finance Controller | BR-004, RP-003 |
| CFG-A05 | Batas round-off otomatis | ≥ 0 | 1 unit terkecil × jumlah baris — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Finance Controller | RP-004, FD-02 |
| CFG-A06 | Origin yang boleh round-off otomatis | INTEGRATION, SYSTEM, IMPORT, MANUAL | INTEGRATION, SYSTEM | | Finance Controller | RP-004 |
| CFG-A07 | Bahasa default tenant | Bahasa aktif di CFG-A08 | `id-ID` (**Asumsi**: mayoritas pengguna berbahasa Indonesia; dapat diubah) | | Tenant Administrator | FR-060, FD-42 |
| CFG-A08 | Bahasa aktif | `en-US` (bahasa sumber, selalu aktif), `id-ID` | Keduanya aktif | | Product Owner | FR-060, FR-063, NFR-019 |
| CFG-A09 | Bahasa default dokumen cetak ke pihak luar (P1) | Bahasa aktif | Sama dengan CFG-A07 | | Finance Controller | FR-065, R-42.10 |

Catatan: presisi hanya dapat **dinaikkan** setelah terkunci (permission `setup.change_precision`, ACC-VAL-025). Untuk IDR, presisi 0 dapat dipilih bila kebijakan perusahaan tidak memakai sen.

### 2.B Company dan kebijakan (SCR-02)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-B01 🔒 | Daftar Company (kode, nama legal) | Teks | — (isi template §3) | | Sponsor bisnis | FR-002, FD-03 |
| CFG-B02 | Singkatan Company (token `{COMPANY}`) | Teks ≤ 10 | — | | Finance Administrator | FD-03, VN-001 |
| CFG-B03 🔒 | Mata uang dasar | ISO 4217 | IDR | | Finance Controller | FR-006 |
| CFG-B04 | Akun round-off | Akun posting | 5240 Selisih pembulatan (COA grup §2.D.1) | | Finance Controller | RP-001, FD-03 |
| CFG-B05 | Cost Center round-off | Cost Center posting | Cost Center Finance | | Finance Controller | RP-001 |
| CFG-B06 | Self-approval diizinkan | Ya / Tidak | Tidak | | Finance Controller | BR-011, SOD-01 |
| CFG-B07 | Approval default untuk tipe voucher baru | Ya / Tidak | Ya | | Finance Controller | FR-022 |
| CFG-B08 | Kebijakan backdating (posting ke tanggal lampau dalam periode OPEN) | Izinkan / Izinkan dengan peringatan / Tolak lebih dari N hari | Izinkan dengan peringatan — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Finance Controller | Q-011 |
| CFG-B09 | Tutup periode wajib berurutan | Ya / Tidak | Ya | | Finance Controller | FDD-11, ACC-VAL-031 |
| CFG-B10 | Tanggal efektif kebijakan | Tanggal | Tanggal go-live | | Finance Administrator | FR-013 |
| CFG-B11 | Cost Center default (v0.8) | Cost Center posting milik PT | Cost Center utama yang dibuat template PT (pola ERPNext *Main*) | | Finance Administrator | FSD R-03.1, DOC-06 DR-029 |
| CFG-B12 | Akun default per peran (v0.8) | Akun posting per peran, §2.B.1 | Diisi otomatis dari template COA tunggal sesuai §2.B.1 | | Finance Controller | FSD R-03.6, R-23.5, DOC-06 §5.2.1 |
| CFG-B13 | Batas selisih pelunasan yang boleh dihapus tanpa persetujuan (v0.20) | Nominal (Rp), boleh kosong | Kosong: setiap penghapusan perlu persetujuan. **Usulan:** diisi setelah satu bulan berjalan, supaya angkanya memakai data nyata (DOC-25 K17, K93, TA-04) | | Finance Controller | DOC-06 QD-021 |
| CFG-B14 | Batas hari penerimaan yang belum teridentifikasi (v0.20) | Hari, boleh kosong | Kosong: tanpa peringatan. Lewat batas hanya memperingatkan (DOC-25 K17, OQ-FIN-32) | | Finance Controller | SOP-36, akun 2170 |
| CFG-B15 | Jam batas pengajuan pembayaran (v0.20) | Jam, boleh kosong | 10.00 sebagai pengingat; pengajuan setelahnya tidak ditolak (DOC-25 K16, OQ-FIN-11) | | Finance Controller | SOP-34 |

**Disetujui orang kedua (DOC-25 K93):** perubahan CFG-B07, B08, B09, dan B13 berlaku setelah disetujui Finance Controller. Nilainya dapat diisi untuk grup, lalu hanya PT yang berbeda.

#### 2.B.1 Peta peran akun default → akun template COA tunggal (v0.8)

Diisi otomatis saat PT diinisiasi (FD-23) dan diubah di SCR-58. Kolom "Nilai klien" diisi bila PT memakai akun lain (harus akun posting milik PT dengan syarat yang sama, ACC-VAL-043). Rincian aturan: DOC-06 §5.2.1.

| Peran (`account_role`) | Akun template | Wajib sebelum PT aktif | Nilai klien | Catatan |
|---|---|---|---|---|
| `DEFAULT_BANK` | `1112.nn` rekening utama PT | Ya | | Diisi dari rekening pertama (FD-23 langkah 4); pilih rekening utama bila lebih dari satu |
| `DEFAULT_CASH` | 1111 Kas kecil | Ya | | |
| `DEFAULT_RECEIVABLE` | 1120 Piutang usaha | Ya | | Dipakai bila Party Account pelanggan kosong |
| `DEFAULT_PAYABLE` | 2110 Utang usaha | Ya | | Dipakai bila Party Account pemasok kosong |
| `DEFAULT_INCOME` | 4130 Pendapatan penjualan barang | Ya | | Standar saat ini: **satu default per PT**, diisi Accounting sesuai jenis usaha PT (4110/4120/4130). Default per Item Group = usulan pengembangan (DOC-25 §5 A2; QD-022) |
| `DEFAULT_EXPENSE` | 5120 Harga pokok penjualan barang | Ya | | Standar saat ini: **satu default per PT** (5110/5120). Default per Item Group = usulan pengembangan (DOC-25 §5 A2; QD-022) |
| `DEFAULT_INVENTORY` | 1150 Persediaan barang | Ya bila modul stok aktif | | |
| `STOCK_RECEIVED_NOT_BILLED` | 2150 Barang diterima belum ditagih | Ya bila modul stok aktif | | |
| `STOCK_ADJUSTMENT` | 5230 Selisih dan penyesuaian persediaan | Ya bila modul stok aktif | | |
| `ADVANCE_PAID` | 1160 Uang muka pembelian | Ya | | |
| `ADVANCE_RECEIVED` | 2123 Uang muka pelanggan lainnya | Ya | | Juga uang muka pelanggan, termasuk pelanggan yang membayar penuh sebelum barang dikirim (DOC-25 K22). Uang pembeli unit memakai `UNIT_DEPOSIT` dan `UNIT_ADVANCE` |
| `UNIT_DEPOSIT` | 2121 Titipan booking *(slot disetujui, kode usulan)* | Ya bila modul penjualan unit aktif | | Uang pembeli unit sebelum PPJB (DOC-25 K30, DOC-20 §4.9) |
| `UNIT_ADVANCE` | 2122 Uang muka PPJB *(slot disetujui, kode usulan)* | Ya bila modul penjualan unit aktif | | Uang pembeli unit setelah PPJB (DOC-25 K30) |
| `UNIT_CANCELLATION_INCOME` | 4190 Pendapatan lain-lain | Ya bila modul penjualan unit aktif | | Potongan pembatalan (DOC-25 K19) |
| `EMPLOYEE_REIMBURSEMENT` | 2160 Utang penggantian karyawan | Ya bila belanja langsung aktif | | |
| `RETAINED_EARNINGS` | 3200 Laba ditahan | Ya | | Akun khusus CFG-D07 |
| `OPENING_BALANCE_TEMP` | 3900 Saldo awal sementara | Ya | | Akun khusus CFG-D07 |
| `WRITE_OFF` | 5250 Selisih pelunasan *(slot disetujui, kode usulan)* | Tidak | | Slot **diperlukan** (16 Des 2026, DOC-25 §5 A3); kode menunggu workshop COA; batas nominal tanpa approval = CFG-B13, nilainya diisi Finance |
| Reserved: `EXCHANGE_GAIN_LOSS`, `EXPENSES_INCLUDED_IN_VALUATION`, `ACCUMULATED_DEPRECIATION`, `DEPRECIATION_EXPENSE`, `ASSET_DISPOSAL_GAIN_LOSS`, `CAPITAL_WIP`, `PAYROLL_PAYABLE` | — | Tidak | | Tidak dibuat sampai multi-currency, landed cost, aset tetap, atau penggajian masuk ruang lingkup |

### 2.C Fiscal year dan periode (SCR-03)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-C01 🔒 | Awal fiscal year | Tanggal | 1 Januari | | Finance Controller | FR-006 |
| CFG-C02 | Kode fiscal year | `YYYY` atau `YYYY-YYYY` | `YYYY` bila kalender | | Finance Administrator | VN token `{FY}` |
| CFG-C03 | Pola periode | Bulanan / lainnya | Bulanan, tahun fiskal Jan–Des (default). Wadah pola periode tetap tersedia dan diatur Accounting sebelum tahun buku dibuka (diputuskan 16 Des 2026, DOC-25 §5 A11) | | Finance Controller | R-03.3 |
| CFG-C04 | Fiscal year yang dibuat saat go-live | Daftar | Tahun berjalan + tahun berikutnya | | Finance Administrator | FD-03 |
| CFG-C05 | Status periode sebelum tanggal go-live | OPEN / CLOSED | CLOSED kecuali periode saldo awal | | Controller | FR-024, FD-13 |

### 2.D Chart of Accounts (SCR-04)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-D01 | Sumber COA | COA grup seragam / COA klien existing / gabungan | **COA grup seragam** untuk semua PT, akun lokal opsional wajib dipetakan ke akun grup (D-ORG-09, Q-009) | | Finance Controller | FR-007, CFG-Q07 |
| CFG-D02 | Format kode akun | Panjang dan pola digit | 4 digit, digit pertama = root type; pengecualian akun anak rekening bank `1112.nn` (induk + `.nn`, diputuskan 16 Des 2026) | | Finance Controller | FR-008 |
| CFG-D03 | Kedalaman hierarki maksimum | Angka | 4 tingkat | | Finance Administrator | FD-04 |
| CFG-D04 | Kewajiban Cost Center akun Laba Rugi | REQUIRED / OPTIONAL | REQUIRED | | Finance Controller | FDD-12 |
| CFG-D05 | Kewajiban Cost Center akun Neraca | REQUIRED / OPTIONAL / NOT_ALLOWED | OPTIONAL | | Finance Controller | FDD-12 |
| CFG-D06 | Metode muat COA awal | Template oleh tim implementasi / impor mandiri | Template oleh tim implementasi | | Tim implementasi | R-04.5, GAP-08 |
| CFG-D07 | Akun khusus wajib | Round-off, Laba Ditahan, Saldo Awal Sementara | Ketiganya wajib ada: 5240 Selisih pembulatan, 3200 Laba ditahan, 3900 Saldo awal sementara | | Finance Controller | RP-001, FD-13, jurnal penutup tahun otomatis (FD-14 R-14.7, DOC-25 K12, K78) |
| CFG-D08 | Akun GL bank | Satu akun per rekening / satu akun dipakai beberapa rekening | **Satu akun `1112.nn` per rekening**, di buku PT pemilik rekening (D-ORG-13, D-13 ERD). Satu akun bank tidak boleh dipakai beberapa PT. **Diputuskan 16 Des 2026 (DOC-25 §5 A5):** 1 rekening = 1 PT; rekening yang kini dipakai bersama wajib dipisah sebelum go-live | | Finance Controller grup + Treasury Grup | FR-045, CFG-Q03 |
| CFG-D09 | Akun antar-PT | Kode akun piutang dan utang antar-PT | 1130 Piutang antar-PT, 2140 Utang antar-PT; baris ke akun ini wajib PT lawan | | Finance Controller grup | FR-056, BR-023, DR-027 |
| CFG-D10 | Baris arus kas per akun | Pilihan tetap di §2.D.2; kosong = "Belum dikelompokkan" | Isi §2.D.2 (**Usulan**, DOC-25 K79), dikonfirmasi di workshop COA (TA-51) | | Finance Controller | FR-067, DR-036, FD-15 R-15.8 |

#### 2.D.1 Usulan COA tunggal grup (D-ORG-13)

Isi COA grup seragam (CFG-D01) yang disalin oleh template PT grup (CFG-Q07). Semua PT memakai kode yang sama sehingga laporan lintas PT tidak memerlukan pemetaan. Struktur COA tunggal ditetapkan (D-ORG-13), tetapi **kode dan nama akun di tabel ini sudah dipakai, tetapi masih dapat diganti** sampai saldo awal dimuat, 1 April 2027 (DOC-25 K98). Tanda Usulan berarti belum dikoreksi Accounting; workshopnya 20 dan 27 Januari: belum ada daftar akun yang disepakati Accounting; isi mockup hanya contoh. Daftar final ditetapkan di workshop COA. Baris bertanda *(slot disetujui 16 Des, kode usulan)* adalah slot akun tambahan hasil telaah 1.2.1 yang disetujui (DOC-25 TA-02). COA tetap dapat ditambah dan diubah oleh Accounting & Finance lewat layar COA tanpa perubahan kode program: akun baru dapat ditambahkan kapan saja (juga setelah go-live) di COA grup dan disalin ke semua PT; nama akun dapat diganti dengan jejak audit; akun yang sudah memiliki transaksi tidak dihapus atau diubah tipe/induknya, melainkan dinonaktifkan dan diganti akun baru dengan jurnal reklasifikasi (FR-008, BR-009). PT tampil sebagai dimensi laporan/filter yang terisi otomatis dari header voucher, sehingga COA tunggal ini dapat difilter per PT, per project, per BU, dan kombinasinya (D-ORG-17, FD-31).

| Kode | Akun | Grup/Posting | Tipe akun | Catatan |
|---|---|---|---|---|
| 1000 | ASET | Grup | — | Root ASSET |
| 1110 | Kas & Bank | Grup | — | |
| 1111 | Kas kecil | Posting (induk 1110) | CASH | **Usulan** (menunggu workshop COA). Belanja langsung dengan kas kecil (FR-PU-012, OQ-OPS-17) |
| 1112.nn | Bank [nama bank, no. rekening] | Posting | BANK | Satu akun per rekening (CFG-D08) |
| 1120 | Piutang usaha | Posting | RECEIVABLE | |
| 1121 | Cadangan kerugian piutang | Posting | Kontra aset (mengurangi 1120) | *(slot disetujui 16 Des, kode usulan)* Piutang yang kemungkinan tidak tertagih (PSAK 71); pembentukan dan penghapusan dengan approval |
| 1130 | Piutang antar-PT | Posting | RECEIVABLE, antar-PT | Wajib PT lawan (BR-023) |
| 1140 | PPN masukan | Posting | TAX | Tarif CFG-P07. Hanya untuk PT yang sudah PKP dengan faktur pajak; selain itu PPN menjadi biaya (DOC-25 K75) |
| 1145 | PPh dibayar di muka | Posting | TAX | **Usulan** (DOC-25 K98). Angsuran dan potongan PPh yang dapat dikurangkan |
| 1150 | Persediaan barang | Posting | STOCK | **Usulan** (menunggu workshop COA). Akun persediaan default gudang; saldo awal hanya lewat Stock Reconciliation (BR-OPS-028) |
| 1151 | Persediaan di luar sistem stok | Posting | — | **Usulan** (DOC-25 K91, K98). Untuk stok gym selama masih di GFC (K43), dan semua stok bila Inventory ditunda. Dimuat lewat saldo awal biasa per PT dan project, lalu dinolkan saat stoknya masuk sistem. Bukan akun `STOCK`, supaya 1150 tetap sama dengan buku stok |
| 1160 | Uang muka pembelian | Posting | ASSET | **Usulan** (menunggu workshop COA). Uang muka ke pemasok (FR-PU-007) |
| 1161 | Uang muka kontraktor | Posting | ASSET | *(slot disetujui 16 Des, kode usulan)* DP SPK kontraktor, dipotong proporsional di setiap termin (OQ-PRC-10) |
| 1170 | Biaya dibayar di muka | Posting | ASSET | *(slot disetujui 16 Des, kode usulan)* Sewa/kontrak dibayar di muka untuk beberapa periode, diamortisasi per bulan ke akun beban (DOC-25 §5 B6) |
| 1180 | Uang muka karyawan | Posting | ASSET | **Usulan** (DOC-25 K98). Kasbon kerja. Dipakai bila ada saldo lama |
| 1190 | Rekening antar-project | Posting | Sistem | Nol di tingkat PT (BR-017); juga dipakai transfer stok antar-project (BR-OPS-018) |
| 1450 | Persediaan tanah | Posting | ASSET | **Usulan** (DOC-25 K98). Tanah untuk unit yang akan dijual (K45) |
| 1460 | Persediaan real estat | Grup | — | **Usulan** (DOC-25 K45, K98). Biaya membangun unit yang akan dijual |
| 1461 | Biaya bahan konstruksi | Posting | ASSET | **Usulan** (K45). Pemakaian proyek properti |
| 1462 | Biaya upah | Posting | ASSET | **Usulan** (K45) |
| 1463 | Biaya subkontraktor | Posting | ASSET | **Usulan** (K45). Termin kontraktor pembangunan unit |
| 1464 | Biaya alat dan overhead lapangan | Posting | ASSET | **Usulan** (K45) |
| 1470 | Unit siap jual | Posting | ASSET | **Usulan** (DOC-25 K98). Unit yang selesai dibangun dan belum diserahkan (K45) |
| 1210 | Aset tetap | Posting | FIXED_ASSET | Penerimaan barang FIXED_ASSET ≥ CFG-ST04 |
| 1220 | Akumulasi penyusutan | Posting | Kontra aset (mengurangi 1210) | **Usulan** (DOC-25 K98). Pasangan 5280 |
| 2000 | KEWAJIBAN | Grup | — | Root LIABILITY |
| 2110 | Utang usaha | Posting | PAYABLE | |
| 2120 | Pendapatan diterima di muka | Grup | — | *(slot disetujui 16 Des, kode usulan)* Akun grup untuk 2121, 2122, 2123, dan 2124, jadi tidak dapat dijurnal; akun uang muka pelanggan non-properti dan kelebihan bayar memakai **2123**, diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Bila Accounting memilih akun lain, perubahannya harus masuk **sebelum saldo awal dimuat**, karena akun grup tidak dapat dijurnal (DOC-25 K64, K90) |
| 2121 | Titipan booking fee | Posting | — | *(slot disetujui 16 Des, kode usulan)* Booking fee dan DP sebelum PPJB, dicatat per pelanggan (DOC-25 K19). Bila batal, dikembalikan dengan potongan sesuai PP 12/2021; dipindah ke 2122 saat PPJB ditandatangani (OQ-FIN-07). Peran akun `UNIT_DEPOSIT`; pengaturan keep dan booking ada di [daftar pengaturan](Daftar-Pengaturan-Master-Dulu.md) §3 |
| 2122 | Uang muka pelanggan (PPJB) | Posting | — | *(slot disetujui 16 Des, kode usulan)* DP dan angsuran setelah PPJB, sebelum pendapatan diakui (PSAK 72) |
| 2123 | Uang muka pelanggan lainnya | Posting | — | **Usulan** (DOC-25 K98). Uang muka selain pembeli unit, dan kelebihan bayar pelanggan (K64). Peran akun `ADVANCE_RECEIVED`, menggantikan 2120 |
| 2124 | Margin cicilan ditangguhkan | Posting | — | **Usulan** (DOC-25 K69, K98). Selisih harga cicilan dan tunai, hanya bila sisa cicilan saat serah terima lebih dari satu tahun |
| 2130 | Utang pajak (PPN keluaran) | Posting | TAX | PPh dipisah bila modul pajak aktif. Juga PPN atas uang pembeli unit, dicatat saat uang diterima (DOC-25 K71) |
| 2135 | Utang PPh | Posting | TAX | **Usulan** (menunggu workshop COA). PPh yang dipotong dari kontraktor dan belum disetor (DOC-25 K48). Boleh dipecah per jenis PPh |
| 2136 | Utang PPh karyawan | Posting | TAX | **Usulan** (DOC-25 K98). Potongan gaji |
| 2137 | Utang PPh final penjualan unit | Posting | TAX | **Usulan** (DOC-25 K98). Dijurnal manual (K1) |
| 2138 | Utang PPh badan | Posting | TAX | **Usulan** (DOC-25 K98). Pajak tahunan PT |
| 2140 | Utang antar-PT | Posting | PAYABLE, antar-PT | Wajib PT lawan (BR-023) |
| 2150 | Barang diterima belum ditagih | Posting | STOCK_RECEIVED_NOT_BILLED | **Usulan** (menunggu workshop COA). Penampung Purchase Receipt barang stok dan non-stok ↔ Purchase Invoice (D-OPS-06) |
| 2155 | Aset diterima belum ditagih | Posting | ASSET_RECEIVED_NOT_BILLED | **Usulan** (menunggu workshop COA). Penerimaan aset D 1210 / K 2155, bukan 2150 |
| 2156 | Pekerjaan kontraktor belum ditagih | Posting | — | **Usulan** (DOC-25 K81, K98, TA-52). Hanya untuk saldo awal; dihabiskan oleh tagihan pertama setelah 1 April, lalu nol. Tidak memakai 2150, karena 2150 dicocokkan dengan Purchase Receipt |
| 2157 | Biaya yang masih harus dibayar | Posting | — | **Usulan** (DOC-25 K98). Akrual bulanan |
| 2158 | Taksiran biaya kawasan yang belum selesai | Posting | — | **Usulan** (DOC-25 K98). Dipakai bila Accounting setuju, setelah serah terima pertama |
| 2160 | Utang penggantian karyawan | Posting | PAYABLE | **Usulan** (menunggu workshop COA). Belanja langsung dengan uang pribadi karyawan |
| 2161 | Utang gaji | Posting | — | **Usulan** (DOC-25 K98). Gaji yang belum dibayar |
| 2162 | Utang BPJS | Posting | — | **Usulan** (DOC-25 K98). Iuran BPJS |
| 2165 | Utang retensi kontraktor | Posting | PAYABLE | *(slot disetujui 16 Des, kode usulan)* Bagian termin SPK yang ditahan sampai masa pemeliharaan selesai; **Perlu konfirmasi** apakah retensi dipakai |
| 2170 | Penerimaan belum teridentifikasi | Posting | Liabilitas (penampung) | *(slot disetujui 16 Des, kode usulan)* Uang masuk yang belum diketahui pengirim/tujuannya (OQ-FIN-32); umur saldo diperingatkan menurut CFG-B14 |
| 2180 | Utang dividen | Posting | — | **Usulan** (DOC-25 K98). Setelah RUPS memutuskan |
| 2210 | Pembiayaan bank jatuh tempo sampai satu tahun | Posting | — | **Usulan** (DOC-25 K98). Bagian jangka pendek, bila ada |
| 2220 | Pembiayaan bank jangka panjang | Posting | — | **Usulan** (DOC-25 K98). Sisanya, bila ada |
| 2230 | Pinjaman pemegang saham | Posting | — | **Usulan** (DOC-25 K98). Selain antar-PT, bila ada |
| 3000 | EKUITAS | Grup | — | Root EQUITY |
| 3100 | Modal disetor | Posting | — | Sub-akun per project bila diperlukan (D-ORG-09) |
| 3200 | Laba ditahan | Posting | — | Akun khusus CFG-D07 |
| 3210 | Cadangan wajib | Posting | — | **Usulan** (DOC-25 K98). Dipindah dari 3200 setelah RUPS |
| 3900 | Saldo awal sementara | Posting | EQUITY (sementara) | **Usulan** (menunggu workshop COA). Akun khusus CFG-D07 dan CFG-M02; wajib nol setelah cut-over (FD-13, CL-05) |
| 4000 | PENDAPATAN | Grup | — | Root INCOME |
| 4110 | Pendapatan jasa & operasional | Posting | — | |
| 4120 | Pendapatan kontrak & termin proyek | Posting | — | |
| 4130 | Pendapatan penjualan barang | Posting | INCOME | **Usulan** (menunggu workshop COA). Sales Invoice barang |
| 4140 | Pendapatan margin cicilan | Posting | INCOME | **Usulan** (DOC-25 K69, K98). Diisi dari 2124, sebanding dengan cicilan yang dibayar |
| 4190 | Pendapatan lain-lain | Posting | INCOME | **Usulan** (DOC-25 K98). Potongan pembatalan unit. Peran akun `UNIT_CANCELLATION_INCOME` |
| 5000 | BEBAN | Grup | — | Root EXPENSE |
| 5110 | Beban pokok proyek & subkontraktor | Posting | — | |
| 5120 | Harga pokok penjualan barang | Posting | COGS | **Usulan** (menunggu workshop COA). HPP saat Delivery Note (BR-OPS-006) |
| 5130 | HPP unit properti | Posting | COGS | **Usulan** (DOC-25 K98). Pasangan 4120 saat serah terima, jurnal manual |
| 5210 | Beban operasional, utilitas & maintenance | Posting | — | |
| 5220 | Beban administrasi bank | Posting | — | Biaya admin dari rekening koran (SOP-21) |
| 5230 | Selisih dan penyesuaian persediaan | Posting | STOCK_ADJUSTMENT | **Usulan** (menunggu workshop COA). Opname, barang rusak/hilang, akun lawan default penerimaan lain (OQ-OPS-21) |
| 5240 | Selisih pembulatan | Posting | ROUND_OFF | **Usulan** (menunggu workshop COA). Akun round-off Company (CFG-B04, CFG-D07) |
| 5250 | Selisih pelunasan | Posting | WRITE_OFF | *(slot disetujui 16 Des, kode usulan)* Sisa kecil pelunasan (potongan transfer, pembulatan) di bawah batas CFG-B13 |
| 5260 | Beban kerugian piutang | Posting | — | *(slot disetujui 16 Des, kode usulan)* Pasangan pembentukan cadangan 1121 |
| 5270 | Beban gaji dan BPJS | Posting | — | **Usulan** (DOC-25 K98). Gaji kantor |
| 5280 | Beban penyusutan | Posting | — | **Usulan** (DOC-25 K98). Pasangan 1220 |
| 5290 | Beban pemasaran dan komisi | Posting | — | **Usulan** (DOC-25 K98). Tetap beban (K45) |
| 5300 | Beban margin pembiayaan bank | Posting | — | **Usulan** (DOC-25 K98). Bila ada |
| 5310 | Beban PPh final | Posting | — | **Usulan** (DOC-25 K98). Pasangan 2137 |
| 5320 | Beban pajak penghasilan | Posting | — | **Usulan** (DOC-25 K98). Pasangan 2138 |

Catatan: akun Round-off (5240) dan Saldo Awal Sementara (3900) kini tersedia, sehingga CFG-D07 terpenuhi. Format `1112.nn` **diputuskan 16 Des 2026** (DOC-25 §5 A1): `1112` akun grup non-posting, akun anak = kode induk + `.nn` (01–99), satu akun anak per rekening (CFG-D08).

#### 2.D.2 Usulan baris arus kas per akun (CFG-D10)

Tanda ini diisi pada akun lawan, yaitu akun yang berpasangan dengan kas atau bank di voucher. Pembayaran faktur vendor memakai tanda akun di baris fakturnya (FD-15 R-15.8). Isinya dipakai sejak DOC-25 K98 dan terbuka untuk koreksi Accounting di workshop COA (K79, TA-51).

| Kelompok | Baris di laporan | Kode | Akun |
|---|---|---|---|
| Operasi | Diterima dari, dan dikembalikan ke, pembeli dan pelanggan | `CUSTOMER` | 1120, 2121, 2122, 2123, 2124, 4110, 4120, 4130, 4140, 4190 |
| Operasi | Dibayar ke vendor dan kontraktor, termasuk bahan dan pembangunan unit | `SUPPLIER` | 1150, 1160, 1161, 1151, 1450, 1461–1464, 1470, 2110, 2150, 2156, 2158, 2165, 5110, 5120, 5130 |
| Operasi | Biaya operasional | `OPERATING_EXPENSE` | 1170, 1180, 2157, 2160, 2161, 2162, 5210, 5220, 5270, 5290 |
| Operasi | Pajak | `TAX` | 1140, 1145, 2130, 2135–2138, 5310, 5320 |
| Operasi | Uang masuk yang belum dikenali | `UNIDENTIFIED` | 2170 |
| Investasi | Beli dan jual aset tetap | `FIXED_ASSET` | 1210, 2155 |
| Pendanaan | Modal dan dividen | `EQUITY` | 2180, 3100, 3200 |
| Pendanaan | Pinjaman atau pembiayaan bank | `FINANCING` | 2210, 2220, 2230, 5300 |
| Investasi | Dana yang dipinjamkan ke PT lain, dan pengembaliannya | `INTERCOMPANY_LENT` | 1130 |
| Pendanaan | Dana yang dipinjam dari PT lain, dan pengembaliannya | `INTERCOMPANY_BORROWED` | 2140 |
| Baris sendiri | Pemindahan antar-project; nol di tingkat PT | otomatis | 1190 |
| – | Belum dikelompokkan, dengan peringatan | kosong | 1121, 1220, 3210, 3900, 5230, 5240, 5250, 5260, 5280, dan akun baru yang belum ditandai |

### 2.E Cost Center (SCR-05)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-E01 | Struktur Cost Center | Per departemen / fungsi / lokasi | Per fungsi | | Finance Controller | FR-009 |
| CFG-E02 | Format kode | Pola | `CC-<SINGKATAN>` | | Finance Administrator | FR-009 |
| CFG-E03 | Kedalaman hierarki maksimum | Angka | 3 tingkat | | Finance Administrator | R-05.2 |
| CFG-E04 | Cost Center bersama lintas Company | Tidak didukung (per Company) | Per Company | | Finance Controller | BR-002 |

### 2.F Accounting Dimension (SCR-06, SCR-07)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-F01 | Daftar dimensi awal (label) | Teks | **Standar sementara** (16 Des 2026, DOC-25 §5 A4, TA-03): **Project** (wajib, bertingkat; cabang = sub-project, DOC-25 K27) dan **Cost Center**. Unit Bisnis dan Cabang dibaca dari posisi project di pohon organisasi (DOC-25 K14, K27). PT bukan dimensi (sudah Company). Catatan: dimensi baru dapat ditambah tanpa perubahan kode (FR-010); menghapus atau mewajibkan dimensi setelah ada transaksi berdampak ke histori (FR-013), jadi daftar dikunci sebelum go-live | | Finance Controller | FR-010, Q-008 |
| CFG-F02 🔒 | Fieldname per dimensi | snake_case, unik, bukan kata cadangan | Turunan label, mis. `project` | | Tim implementasi | FR-038, ACC-VAL-024 |
| CFG-F03 | Master referensi per dimensi | Master modul ERP yang diizinkan / Nilai Dimensi Generik | Usulan: master modul, bukan teks bebas (Project → ORG_UNIT, termasuk cabang sebagai sub-project; Cost Center → Master Cost Center; DOC-25 K27). Konfirmasi Finance (QD-009, GAP-06) | | Finance + Data Owner | BR-015 |
| CFG-F04 | Kolom tampilan pencarian nilai | Kode, nama | Kode + nama | | Finance Administrator | FD-06 |
| CFG-F05 | Pengaturan per Company: aktif, nilai default | Ya/Tidak, nilai | Aktif, tanpa default | | Finance Administrator | FD-06 |
| CFG-F06 | Wajib untuk akun Neraca / Laba Rugi per Company | Ya / Tidak | Neraca Tidak, Laba Rugi sesuai dimensi. **Tidak berlaku untuk `project`**, yang selalu wajib di Neraca dan Laba Rugi (FR-042); Cabang mengikuti CFG-F01/CFG-F03 | | Finance Controller | FR-011, R-06.4 |
| CFG-F07 | Dimension Filter (akun, mode ALLOW/RESTRICT, nilai, wajib) | Daftar | Hanya bila ada kebutuhan kontrol spesifik | | Finance Controller | FR-012, R-06.6 |
| CFG-F08 | Batas jumlah dimensi aktif per tenant | Angka | 15 — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-013) | | Solution Architect | R-06.9 |
| CFG-F09 | Penyimpanan nilai dimensi | uuid / kode master | uuid — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-012) | | Solution Architect | D-01a |

Catatan struktur organisasi: dimensi **`project`** wajib ada dengan master referensi **ORG_UNIT** (hanya node bertipe PROJECT yang dapat dipilih), dan wajib untuk akun Neraca **dan** Laba Rugi di setiap PT (FR-042). Nilai project yang boleh dipakai suatu PT dibatasi otomatis oleh penugasan PT–Project (CFG-Q02); Dimension Filter untuk project tidak perlu diisi manual.

### 2.G Tipe voucher dan series penomoran (SCR-08)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-G01 | Tipe voucher aktif | JOURNAL, OPENING, REVERSAL, tipe per modul operasional ERP | JOURNAL, OPENING, REVERSAL + tipe modul yang go-live. CLOSING (jurnal penutup tahun) diaktifkan setelah go-live (DOC-25 K78) | | Finance Controller | FD-07 |
| CFG-G02 | Perlu approval per tipe | Ya / Tidak | JOURNAL Ya, OPENING Ya (impor), REVERSAL Ya, CLOSING Tidak (diperiksa dan diposting Controller, DOC-25 K78), modul operasional ERP Tidak. Diubah di SCR-59, bukan di SCR-08 (DOC-25 K73). Voucher dari Delivery Note, Purchase Receipt, Sales Invoice, Purchase Invoice, Stock Entry, dan Stock Reconciliation diposting otomatis tanpa approval voucher FD-09; Payment Entry tetap mengikuti aturan approval tipe voucher (BR-OPS-012, **Ditetapkan 7 Des 2026**) | | Finance Controller | FDD-02, FR-022, BR-OPS-012 |
| CFG-G03 | Auto-post setelah approval per tipe | Ya / Tidak | JOURNAL Tidak, OPENING Ya, REVERSAL Tidak — **Ditetapkan (7 Des 2026, penerapan usulan)**. Payment Entry Tidak: diposting Accounting (`voucher.post`) setelah disetujui dan uang berpindah (FDD-01, SOP-34) | | Finance Controller | FDD-01 |
| CFG-G04 | Pattern series per tipe | Token `{PREFIX}`, `{COMPANY}`, `{FY}`, `{YYYY}`, `{MM}`, `{#…#}`; untuk nomor cabang dan PO: `{M}`, `{BRANCH}`, `{SOURCE}`, `{SPLIT}` (DOC-25 K90, K98; DOC-06 §9.2) | `JV/{FY}/{#####}`, `OB/{FY}/{###}`, `RV/{FY}/{#####}`, modul `XX/{FY}/{MM}/{####}` — **Ditetapkan (7 Des 2026, penerapan usulan)**. CLOSING `YC/{FY}/{###}` (**Usulan**, DOC-25 K78). Seri dokumen operasional di CFG-SL05 dan CFG-PU05. Voucher Pengeluaran `DV/{FY}/{#####}` saat simpan (**Usulan**, DOC-25 K96) | | Finance Controller | FR-039, VN-001 |
| CFG-G05 🔒 | Reset per series | NEVER / FISCAL_YEAR / MONTHLY | FISCAL_YEAR; modul volume tinggi MONTHLY | | Finance Controller | VN-006 |
| CFG-G06 | Waktu pemberian nomor | ON_POST / ON_SAVE | ON_POST | | Finance Controller | D-05, VN-002 |
| CFG-G07 | Series reversal | Series REVERSAL sendiri / series voucher asal | Series REVERSAL — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-015) | | Finance Controller | VN-007 |
| CFG-G08 | Sertakan `{COMPANY}` di nomor | Ya / Tidak | Tidak (nomor sudah unik per Company) | | Finance Administrator | VN-001 |

### 2.H Alur persetujuan (SCR-59)

Nilai di bawah adalah **isian awal** alur bawaan. Setelah alur terbit, batas dan penyetujunya diubah di SCR-59 oleh Finance Administrator dan disetujui Finance Controller (DOC-25 K73). Hal yang sama berlaku untuk CFG-PU07, CFG-PU10, dan CFG-ST08 di §2.R.

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-H01 | Matriks limit approval (rentang total debit per tipe) | Rentang nominal | **Rp 50.000.000**, sama untuk semua PT di awal (DOC-25 K67; diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi); nilai tepat ikut naik. Voucher Pengeluaran selalu diotorisasi Finance setelah diverifikasi Accounting (K6), dibandingkan dari nilai tagihan penuh termasuk PPN. Ditinjau setelah satu bulan pemakaian | | Finance Controller | FR-022 |
| CFG-H02 | Jumlah step per rentang | 1–n | 1 step di bawah batas; 2 step mulai batas CFG-H01 (DOC-25 K67) | | Finance Controller | FR-022, SOD-02 |
| CFG-H03 | Role approver per step | Role | Step 1 `APPROVER` (Finance); step 2 `CONTROLLER` (Finance Controller), orang yang berbeda (DOC-25 K67) | | Finance Controller | FD-09 |
| CFG-H04 | Kondisi tambahan (akun, dimensi) | Opsional | Tidak dipakai pada go-live | | Finance Controller | FD-09 |
| CFG-H05 | Prioritas aturan | Angka (kecil = tinggi) | 10 untuk aturan umum | | Finance Administrator | ACC-VAL-027 |
| CFG-H06 | Delegasi approval | Ya / Tidak | Tidak (P1). Saat go-live, pengganti diberi role dengan tanggal berakhir dan ditandai sebagai pengganti (DOC-25 K50, K87) | | Finance Controller | FD-09 |

### 2.I Checklist tutup buku (SCR-10)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-I01 | CL-01 Tidak ada voucher DRAFT/SUBMITTED/APPROVED di periode | Aktif, blocking | Aktif, blocking | | Controller | FD-14 |
| CFG-I02 | CL-02 Tidak ada pesan integrasi tertunda/gagal untuk periode | Aktif, blocking | Aktif, blocking | | Controller | FD-14 |
| CFG-I03 | CL-03 Trial Balance seimbang | Aktif, blocking | Aktif, blocking | | Controller | FD-14 |
| CFG-I04 | CL-04 Rekonsiliasi integrasi tanpa item MISSING | Aktif, blocking | Aktif, blocking | | Controller | FD-14, FR-036 |
| CFG-I05 | CL-05 Saldo Awal Sementara bernilai nol | Aktif, blocking / non-blocking | Aktif, non-blocking | | Controller | FD-13, FD-14 |
| CFG-I06 | CL-06 Review jurnal penyesuaian/akrual | Aktif, manual, blocking | Aktif, blocking | | Controller | FD-14 |
| CFG-I07 | CL-07 Rekonsiliasi semua rekening bank PT sudah ditandatangani di sistem (FD-27) | Aktif, **otomatis**, blocking | Aktif, otomatis, blocking | | Controller, Treasury Grup | FD-14, FD-27, BR-021 |
| CFG-I08 | Item checklist tambahan klien | Daftar | Tambahan di luar CL-01–CL-13 (item modul operasional ada di CFG-I11–I15) | | Controller | FR-025, DOC-18 §13 |
| CFG-I09 | Target hari kerja penutupan (H+n) | Angka | H+5 — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Finance Controller | SOP-17 |
| CFG-I10 | CL-08 Tidak ada saldo project negatif di rekening bersama tanpa penjelasan | Aktif, otomatis, **tidak blocking** | Aktif, tidak blocking | | Controller, Treasury Grup | R-BANK-06, ACC-WARN-002 |
| CFG-I11 | CL-09 Tidak ada dokumen operasional Draft/Menunggu Persetujuan di periode | Aktif, otomatis, blocking / non-blocking | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11) | | Controller | FD-14, DOC-18 §13 |
| CFG-I12 | CL-10 Tidak ada repost valuasi stok Gagal untuk periode | Aktif, otomatis, blocking / non-blocking | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11) | | Controller | FD-14, FD-40 |
| CFG-I13 | CL-11 Nilai persediaan buku stok sama dengan GL 1150 per PT dan project | Aktif, otomatis, blocking / non-blocking | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11) | | Controller | FD-14, FR-IN-008 |
| CFG-I14 | CL-12 Tidak ada saldo 2150/2155 mengendap lama (batas umur dalam hari) | Aktif, otomatis; Angka | Aktif, **tidak blocking (peringatan)** — Ditetapkan 17 Des 2026 (DOC-25 K11); batas umur diisi user | | Controller | FD-14, DOC-18 §13 |
| CFG-I15 | CL-13 Tidak ada pemakaian bahan bangunan yang belum dibagi ke unit atau Kawasan | Aktif, otomatis, blocking / non-blocking | Aktif di PT properti, **tidak blocking (peringatan)** — Ditetapkan 28 Des 2026 (DOC-25 K44) | | Controller | FD-14, FD-38 |

Item otomatis yang blocking (mis. CL-01–CL-04 dan CL-07) yang FAIL tidak dapat diterima sebagai pengecualian; item manual dapat diterima dengan catatan (R-14.1). CL-08 bersifat informatif: Controller mengisi penjelasan bila ada saldo project negatif.

### 2.J Role, permission, user, dan scope (SCR-23)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-J01 | Role yang dipakai | Role default FSD §3.1 + role kustom | Role default | | Tenant Administrator | FR-003 |
| CFG-J02 | Matriks role × permission | Matriks | Default FSD §3.3 (lihat tabel di bawah) | | Finance Controller + Security | FR-003, FR-018 |
| CFG-J03 | Penugasan user ke role dan Company | Template §3.4 | — | | Tenant Administrator | FR-003 |
| CFG-J04 | Kombinasi role yang diizinkan dengan peringatan | Daftar | `ACCOUNTANT` + `APPROVER` hanya bila SOD-01 aktif; peringatan juga untuk `PURCHASE_MANAGER` + `STOCK_MANAGER` (memesan, menerima, dan memverifikasi opname), `SALES_MANAGER` + `ACCOUNTANT` (harga khusus dan penerbitan faktur), `SALES_ADMIN` + `FINANCE_OFFICER` (mengunggah lalu menerima bukti bayar sendiri, ditahan SOD-14; **Usulan**), pengganti DBO yang juga memegang `FINANCE_OFFICER`, `SALES_ADMIN`, atau `SALES_MANAGER` di project itu (DOC-25 K87), `FIN_ADMIN` + `ACCOUNTANT` (mengubah akun default dan memposting) — ditetapkan 8 Des 2026 (DOC-22 §E.6); usulan 12 Des 2026: `FINANCE_OFFICER` + `ACCOUNTANT` (membayar sekaligus mencatat dan memverifikasi faktur) dan `FINANCE_OFFICER` + `APPROVER` (hanya bila SOD-01 aktif); usulan 30 Des 2026 (DOC-25 K77): `BU_APPROVER` + `APPROVER` (menyetujui biaya lalu mengotorisasi pembayarannya) dan `BU_APPROVER` + `PROJECT_FINANCE` (mengisi harga terendah lalu menyetujui proyeknya, ditahan SOD-11); 16 Des 2026: `ACCOUNTING_MANAGER` + `STOCK_MANAGER` tidak boleh pada user yang sama (verifikasi dan persetujuan opname), sedangkan `ACCOUNTING_MANAGER` + `ACCOUNTANT` diizinkan | | Finance Controller | SOD-07 |
| CFG-J05 | Frekuensi review akses | Bulanan / kuartalan | Kuartalan | | Tenant Administrator | R-19.4, SOP-18 |
| CFG-J06 | Masa berlaku default assignment | Tanpa batas / tanggal | Tanpa batas, kecuali user sementara | | Tenant Administrator | FD-19 |
| CFG-J07 | Penugasan role bertingkat dengan scope **ORG_UNIT** (Organisasi, BU, Project) | `GROUP_TREASURY` (scope Organisasi); `BU_HEAD`, `PROJECT_FINANCE` (scope node masing-masing, hak baca laporan). Finance proyek properti memegang `PROJECT_FINANCE` ditambah `FINANCE_OFFICER` (DOC-25 K36, K37). Pengawas beberapa project memakai `PROJECT_FINANCE` dengan beberapa baris scope, satu per project; pengawas satu BU utuh memakai `BU_HEAD` (D-ORG-16) | Isi template §3.4 kolom `org_unit_code`, satu baris per node | | Tenant Administrator + Finance Controller | FR-044, BR-019, BR-021, FD-28, D-ORG-16 |
| CFG-J08 | Role modul operasional dan scope | Role transaksi scope **COMPANY** per PT: `SALES_USER`, `SALES_MANAGER`, `PURCHASE_USER`, `PURCHASE_SUPERVISOR`, `PURCHASE_MANAGER`, `STOCK_USER`, `STOCK_MANAGER`. Role master scope **TENANT** (grup): `ITEM_MANAGER`, `SALES_MASTER_MANAGER`, `PURCHASE_MASTER_MANAGER`. Role persetujuan grup scope **TENANT**: `GROUP_DIRECTOR` (Dirut Grup Pak Gun, persetujuan tambahan SPK ≥ CFG-PU07, hanya `spk.approve`; sejak 15 Des 2026 tidak lagi menyetujui PO) dan `SPK_APPROVER` (Manager Finance, Bu Meta, semua SPK; DOC-25 K10); nama role keduanya usulan. Penyetuju departemen scope **COMPANY** (usulan nama role, 17 Des 2026, DOC-25 K7): `DEPT_SUPERVISOR` (SPV) dan `DEPT_MANAGER` (Manager). Role transaksi baru scope **COMPANY** (usulan 15 Des 2026, DOC-26): `PROJECT_MANAGER` (setujui Purchase Request, Opname Progres), `QC` dan `LOGISTICS_ADMIN` (Material On-Site, alokasi per unit). Role baru scope **COMPANY** `ACCOUNTING_MANAGER` (Manager Accounting, 16 Des 2026, DOC-25 TA-07b): menyetujui dan memposting opname. Role penjualan unit scope **COMPANY** dibatasi project: `SALES_ADMIN` (Admin Properti, usulan nama role 28 Des 2026, DOC-25 K53); hak aksesnya di FSD §3.3. Role DBO scope **ORG_UNIT**, hanya BU atau project: `BU_APPROVER` (30 Des 2026, DOC-25 K77; kode **Usulan**), dan sistem menolak bila diberikan untuk PT. Role yang sudah ada (`ACCOUNTANT`, `APPROVER`, `FIN_ADMIN`, `CONTROLLER`, `AUDITOR`) mendapat permission operasional di bawah | Default DOC-18 §3.3 dan DOC-19 §8 (tabel di bawah); satu baris template §3.4 per user per PT. Pembatasan transaksi per gudang per pengguna opsional, P1 (OQ-OPS-14, **Ditetapkan 7 Des 2026, penerapan usulan**) | | Tenant Administrator + Finance Controller + pemilik modul | DOC-18 §3, DOC-19 §8, BR-019 |

Scope ORG_UNIT memberi hak **baca laporan** node tersebut beserta turunannya, tidak ke atas (BR-019). User dengan beberapa baris scope melihat gabungan node-node tersebut, tetapi tidak mendapat hak baca atas node induknya. Hak transaksi tetap per Company. Pengecualian: `GROUP_TREASURY` di scope Organisasi memegang permission rekonsiliasi bank untuk semua rekening semua PT (BR-021).

**Default matriks role × permission (salinan FSD §3.3, untuk disetujui):**

| Permission | TENANT_ADMIN | FIN_ADMIN | ACCOUNTANT | APPROVER | CONTROLLER | AUDITOR | INTEGRATION_SERVICE | Nilai klien |
|---|---|---|---|---|---|---|---|---|
| user.manage | Y | | | | | | | |
| support.approve | Y | | | | | | | |
| setup.manage | | Y | | | | | | |
| setup.change_precision | | Y | | | | | | |
| company.manage | | Y | | | | | | |
| master.manage | | Y | | | | | | |
| dimension.manage | | Y | | | | | | |
| numbering.manage | | Y | | | | | | |
| workflow.manage | | Y | | | | | | |
| workflow.approve | | | | | Y | | | |
| ops_settings.approve | | | | | Y | | | |
| ops_settings.view | | | | | | Y | | |
| workflow.view | | Y | | | Y | Y | | |
| checklist.manage | | Y | | | Y | | | |
| voucher.view | | Y | Y | Y | Y | Y | | |
| voucher.create | | | Y | | | | | |
| voucher.submit | | | Y | | | | | |
| voucher.cancel_any | | Y | | | | | | |
| voucher.approve | | | | Y | Y (tingkat 2, DOC-25 K67) | | | |
| voucher.post | | | Y | Y | | | | |
| voucher.reverse | | | Y | | | | | |
| opening_balance.import | | Y | | | | | | |
| opening_balance.approve | | | | | Y | | | |
| period.close | | | | | Y | | | |
| period.reopen | | | | | Y | | | |
| report.view | | Y | Y | Y | Y | Y | | |
| report.export | | Y | Y | Y | Y | Y | | |
| integration.submit | | | | | | | Y | |
| integration.monitor | | Y | Y | | Y | Y | Y | |
| integration.retry | | Y | | | | | | |
| integration.reconcile | | | | | Y | | | |
| audit.view | Y | | | | Y | Y | | |

**Default role baru struktur organisasi (FSD §3, untuk disetujui):**

| Permission | GROUP_TREASURY | BU_HEAD | PROJECT_FINANCE | BU_APPROVER | FIN_ADMIN | TENANT_ADMIN | Nilai klien |
|---|---|---|---|---|---|---|---|
| org.manage | | | | | Y | | |
| pt_assignment.manage | | | | | Y | | |
| pt.initiate | | | | | Y | | |
| group_param.manage | | | | | Y | | |
| bank_account.manage | | | | | Y | | |
| bank.statement.import | Y | | | | | | |
| bank.reconcile | Y | | | | | | |
| bank.reconciliation.sign | Y | | | | | | |
| bank.internal_transfer | | | | | | | |
| voucher.create (jurnal dari rekening koran, semua PT) | Y | | | | | | |
| voucher.post (jurnal dari rekening koran) | Y bila CFG-P01 = `PREPARE_POST` | | | | | | |
| report.view (scope ORG_UNIT) | Y | Y | Y | Y | | | |
| report.export (scope ORG_UNIT) | Y | Y | Y | Y | | | |

**Diubah 17 Des 2026 (DOC-25 K8):** mengelola rekening, memindahkan dana, dan mengubah parameter grup adalah tugas departemen Finance. Default mengikuti FSD §3.3: `FIN_ADMIN` untuk `bank_account.manage` dan `group_param.manage`, `ACCOUNTANT` untuk `bank.internal_transfer` (pembagian role **Usulan**, dapat diubah). Menggantikan `GROUP_TREASURY` (7 Des 2026).

**Default role modul operasional × permission (DOC-18 §3.3, resmi per keputusan 7 Des 2026, untuk disetujui klien):**

| Permission | SALES_USER | SALES_MANAGER | PURCHASE_USER | PURCHASE_SUPERVISOR | PURCHASE_MANAGER | GROUP_DIRECTOR | STOCK_USER | STOCK_MANAGER | FINANCE_OFFICER | ACCOUNTANT | APPROVER | BU_APPROVER | ACCOUNTING_MANAGER | FIN_ADMIN | Nilai klien |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| quotation.manage | Y | Y | |  | |  | | | | | | | | | |
| sales_order.create / sales_order.submit | Y | Y | |  | |  | | | | | | | | | |
| sales_order.close | | Y | |  | |  | | | | | | | | | |
| price.override | | Y | |  | |  | | | | | | Y | | | |
| credit_limit.override | | | |  | |  | | | | | | Y | | | |
| delivery_note.submit | | | |  | |  | Y | Y | | | | | | | |
| sales_return.submit | | Y | |  | |  | | Y | | | | | | | |
| sales_invoice.submit | | | |  | |  | | | | Y | | | | | |
| material_request.create | Y | Y | Y | Y | Y |  | Y | Y | | | | Y | | | |
| material_request.approve | | | |  | |  | | | | | | | | | |
| supplier_quotation.manage | | | Y | Y | Y |  | | | | | | | | | |
| purchase_order.create | | | Y | Y | Y |  | | | | | | | | | |
| purchase_order.approve | | | | Y | Y |  | | | | | | | | | |
| purchase_receipt.submit | | | Y | Y | |  | Y | Y | | | | | | | |
| purchase_invoice.create | | | Y | Y | |  | | | | Y | | | | | |
| purchase_invoice.verify | | | |  | |  | | | | Y | | | | | |
| direct_purchase.create | Y | | Y | Y | |  | Y | Y | | | | Y | | | |
| direct_purchase.approve | | | |  | Y |  | | | | | | Y (jenis biaya, DOC-25 K4) | | | |
| payment_entry.create / payment_entry.submit | | | |  | |  | | | Y | | | | | | |
| payment_entry.verify | | | |  | |  | | | | Y | | | | | |
| stock_entry.create / stock_entry.submit | | | |  | |  | Y | Y | | | | | | | |
| stock_transfer.intercompany | | | |  | |  | | Y | | | | | | | |
| stock_reconciliation.create | | | |  | |  | Y | Y | | | | | | | |
| stock_reconciliation.verify | | | | | | | | Y | | | | | | | |
| stock_reconciliation.approve (tingkat tambahan di atas CFG-ST08: `CONTROLLER`, DOC-25 K77) | | | |  | |  | | | | | | | Y | | |
| stock.backdate | | | |  | |  | | Y | | | | | | | |
| stock.repost | | | |  | |  | | Y | | | | | | | |
| ops_settings.manage | | | |  | |  | | | | | | | | Y | |
| ops_settings.view | | | |  | Y |  | | | | | | | | | |

`APPROVER` menyetujui Payment Entry lewat `voucher.approve` sesuai aturan approval (CFG-H), tidak membuat atau mengajukannya (ditetapkan 8 Des 2026, FSD §3.3). Payment Entry dibuat dan diajukan `FINANCE_OFFICER` (ditetapkan 12 Des 2026, OQ-FIN-08; nama role **Perlu konfirmasi**), yang juga mendapat `voucher.view`, `report.view`, `report.export`, `ops_document.view`, dan `master_data.view`. Semua pengeluaran diverifikasi Accounting sebelum dibayar (`payment_entry.verify`, FSD R-33.7).

**Default permission master data dan baca dokumen operasional (FSD §3.3, ditetapkan 8 Des 2026, untuk disetujui klien):**

| Permission | ITEM_MANAGER | SALES_MASTER_MANAGER | PURCHASE_MASTER_MANAGER | STOCK_MANAGER | FIN_ADMIN | SALES_USER | PURCHASE_USER | Role operasional lain | ACCOUNTANT, APPROVER, BU_APPROVER, CONTROLLER, AUDITOR | Nilai klien |
|---|---|---|---|---|---|---|---|---|---|---|
| master_data.view | Y | Y | Y | Y | Y | Y | Y | Y | Y | |
| item.manage | Y | | | | | | | | | |
| customer.manage | | Y | | | | | | | | |
| customer.draft | | | | | | Y | | | | |
| sales_price.manage | | Y | | | | | | | | |
| supplier.manage | | | Y | | | | | | | |
| supplier.draft | | | | | | | Y | | | |
| supplier.identity (usulan, K91; juga ACCOUNTANT) | | | Y | | Y | | | | | |
| purchase_price.manage | | | Y | | | | | | | |
| warehouse.manage | | | | Y | | | | | | |
| finance_default.manage | | | | | Y | | | | | |
| expense_type.manage (usulan, K96) | | | | | Y | | | | | |
| ops_document.view | | | | | Y | | | | Y | |

Hak master data (DOC-19 §8): `ITEM_MANAGER` (Item, Item Group, Brand, UOM, Item Price, Batch), `SALES_MASTER_MANAGER` (Customer, kelompok, Territory, Sales Person, Price List jual, Pricing Rule), `PURCHASE_MASTER_MANAGER` (Supplier, kelompok, Item Supplier, Price List beli), `STOCK_MANAGER` (Warehouse, Warehouse Type, Stock Entry Type, Item Reorder, per PT), `FIN_ADMIN` (Item Default akun, Party Account, Mode of Payment, template pajak, Payment Terms, per PT). `AUDITOR` dan `CONTROLLER` membaca semua dokumen operasional.

**Permission procurement baru (usulan 15 Des 2026, DOC-18 §3.4):**

| Permission | PURCHASE_USER | PURCHASE_SUPERVISOR | PURCHASE_MANAGER | SPK_APPROVER | GROUP_DIRECTOR | PROJECT_MANAGER | QC | LOGISTICS_ADMIN | ACCOUNTANT | APPROVER | BU_APPROVER | Nilai klien |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| material_request.approve | | | | | | Y | | | | | | |
| purchase_order.dispatch_status | Y | Y | | | | | | | | | | |
| material_onsite.upload / purchase_receipt.submit | Y | | | | | | Y | Y | | | | |
| stock_entry.allocate_unit | | | | | | | | Y | | | | |
| purchase_invoice.allocate_unit (usulan, K96) | | | | | | | | Y | | | | |
| budget.approve (usulan, DBO; `budget.manage` dipegang FINANCE_OFFICER) | | | | | | | | | | | Y | |
| budget.view (usulan; juga FINANCE_OFFICER, PROJECT_FINANCE, CONTROLLER, AUDITOR) | Y | Y | Y | | Y | Y | | | Y | Y | Y | |
| vendor_verification.manage | Y | Y | Y | | | | | | | | | |
| spk.create | Y | Y | | | | | | | | | | |
| spk.approve | | | Y | Y | Y | | | | | | | |
| spk.clause_override | | | Y | | | | | | | | | |
| progress_opname.submit | | | | | | Y | Y | | | | | |
| disbursement_voucher.create | Y | Y | | | | | | | | | | |
| disbursement_voucher.acknowledge | | | Y | | | | | | | | | |
| disbursement_voucher.verify | | | | | | | | | Y | | | |
| disbursement_voucher.authorize | | | | | | | | | | Y | | |

> `disbursement_voucher.create` juga untuk `FINANCE_OFFICER` (Finance HO dan cabang di bawah HO) pada voucher penggantian non-PO (16 Des 2026, DOC-25 K3). `disbursement_voucher.authorize` tingkat kedua untuk `CONTROLLER` (K67). Perubahan jenis biaya yang dijaga disetujui `CONTROLLER` lewat `ops_settings.approve` (K96).

Penyetuju Purchase Request/MR (**diubah 15 Des 2026**, DOC-26): PM project (`PROJECT_MANAGER`) untuk semua Purchase Request material dan SPK, tanpa ambang nilai; Purchase Request departemen HO: `DEPT_SUPERVISOR` lalu `DEPT_MANAGER` (17 Des 2026, DOC-25 K7). Keduanya memegang `material_request.approve` dan, untuk non-PO jenis biaya, `direct_purchase.approve`, dibatasi Cost Center departemennya. Penyetuju PO material: `PURCHASE_SUPERVISOR` (tingkat 1), lalu `PURCHASE_MANAGER` (Kepala Procurement, tingkat 2) bila ≥ CFG-PU10; tidak ada tingkat Dirut untuk PO. SPK: `PURCHASE_MANAGER` + `SPK_APPROVER` (Bu Meta), ditambah `GROUP_DIRECTOR` (Pak Gun) bila ≥ CFG-PU07. Belanja langsung "diketahui" `PURCHASE_MANAGER`; penggantian dana diotorisasi `APPROVER` lewat Voucher Pengeluaran (A-OPS-05 diganti).

**Contoh penugasan scope per PT (ilustrasi ISYKARIMAN, bukan dataset UAT):**

| login_id | role_code | scope_type | company_codes / org_unit_code | Catatan |
|---|---|---|---|---|
| ops.sales.c1a | SALES_USER | COMPANY | PT-C1a | Penjualan PT C1a di "Sub BU 2.1 - Project C1" dan Project C2 |
| ops.salesmgr.c1a | SALES_MANAGER | COMPANY | PT-C1a | Supervisor Lokasi: persetujuan harga sampai batas CFG-SL08; bukan pembuat SO (OPS-SOD-06) |
| ops.salesadm.c1a | SALES_ADMIN | COMPANY | PT-C1a | Admin Properti (contoh): keep, booking, unggah bukti bayar, pengajuan PPJB dan batal; bukan penerima bukti bayar (SOD-14) |
| ops.stock.c1a | STOCK_USER | COMPANY | PT-C1a | DN, PR, Stock Entry di `C1A-UTAMA`; pembatasan gudang P1 |
| ops.stockmgr.c1a | STOCK_MANAGER | COMPANY | PT-C1a | Master gudang, verifikasi hitung opname, transfer antar-PT |
| acc.mgr.c1a | ACCOUNTING_MANAGER | COMPANY | PT-C1a | Persetujuan dan posting opname (contoh, 16 Des 2026) |
| ops.purch.a1 | PURCHASE_USER | COMPANY | PT-A1 | PO Project A1 (GYM) |
| ops.purchspv.a1 | PURCHASE_SUPERVISOR | COMPANY | PT-A1 | Penyetuju PO tingkat 1, bukan pembuat (OPS-SOD-02) |
| ops.purchmgr.a1 | PURCHASE_MANAGER | COMPANY | PT-A1 | Kepala Procurement: PO tingkat 2, SPK, mengetahui Voucher Pengeluaran; bukan pembuat (OPS-SOD-02/09/10) |
| ops.spk.grp | SPK_APPROVER | TENANT | — | Manager Finance (Bu Meta): penyetuju semua SPK |
| ops.dirut.grp | GROUP_DIRECTOR | TENANT | — | Pak Gun: penyetuju tambahan SPK ≥ CFG-PU07; tidak menyetujui PO (15 Des 2026) |
| ops.pm.a1 | PROJECT_MANAGER | COMPANY | PT-A1 | Penyetuju Purchase Request dan Opname Progres, bukan pengaju (OPS-SOD-01) |
| ops.qc.a1 | QC | COMPANY | PT-A1 | Material On-Site dan Opname Progres |
| ops.logistik.a1 | LOGISTICS_ADMIN | COMPANY | PT-A1 | Material On-Site, alokasi per unit/blok |
| ops.stock.a1 | STOCK_USER | COMPANY | PT-A1 | `A1-UTAMA`, `A1-PINJAMAN` |
| fin.apr.a1 | APPROVER | COMPANY | PT-A1 | Otorisasi Voucher Pengeluaran, Payment Entry |
| ops.purch.grp | PURCHASE_USER | COMPANY | PT-A1, PT-C1a | Staf purchasing bersama: satu baris per PT; satu dokumen tetap satu PT |
| md.item | ITEM_MANAGER | TENANT | — | Master barang grup |
| md.sales | SALES_MASTER_MANAGER | TENANT | — | Master pelanggan dan harga jual grup |
| md.purch | PURCHASE_MASTER_MANAGER | TENANT | — | Master pemasok grup |
| bu2.head | BU_HEAD | ORG_UNIT | BU2 | Hanya baca laporan stok/penjualan node BU 2 (BR-019) |
| dbo.c1 | BU_APPROVER | ORG_UNIT | Project C1 | DBO (contoh, DOC-25 K77): menyetujui dan mengajukan untuk Project C1; tidak dapat diberikan untuk PT |

Aturan SoD yang tidak dapat dikonfigurasi ulang: SOD-02, SOD-03, SOD-05, SOD-06, dan OPS-SOD-01–07. SOD-01 mengikuti CFG-B06 (Company); pengecualian DBO (langkah persetujuan DBO otomatis disetujui bila DBO mengajukan, OQ-FIN-34 ditutup 11 Des 2026) berlaku tanpa parameter. SOD-08 mengikuti CFG-P02, SOD-09 mengikuti CFG-P03. OPS-SOD-08 aktif hanya bila CFG-PU09 = Tidak.

### 2.K Integrasi source system (SCR-21, SCR-22)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-K01 | Source system aktif saat go-live | SALES, PROCUREMENT, INVENTORY, PAYROLL, ... | Sesuai modul yang go-live — **Perlu konfirmasi** (Q-005) | | Product Owner | FR-033 |
| CFG-K02 | Service account per source system | User `svc.<kode>` dengan role INTEGRATION_SERVICE | Satu service account per source system | | Tenant Administrator | BR-012, SOD-05 |
| CFG-K03 | Scope Company service account | Daftar Company | Hanya Company yang memakai modul tersebut | | Tenant Administrator | FR-033 |
| CFG-K04 | Tipe voucher yang diizinkan per source system | Daftar tipe | Satu tipe per source system | | Finance Controller | FD-17 |
| CFG-K05 | Versi skema kontrak yang diterima | Daftar versi | v1 | | Solution Architect | FR-033 |
| CFG-K06 | Ambang notifikasi pesan gagal/karantina | Jumlah pesan atau umur pesan | ≥ 1 pesan QUARANTINED, ≥ 5 TECHNICAL_FAILURE, atau pesan tertunda > 60 menit — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Finance Administrator + Operations | FSD §7 |
| CFG-K07 | Frekuensi rekonsiliasi | Harian / mingguan / per tutup buku | Harian untuk modul volume tinggi, wajib sebelum tutup buku | | Controller | FR-036, CL-04 |

### 2.L Laporan dan ekspor (SCR-16 – SCR-20)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-L01 | Sumber struktur Laba Rugi dan Neraca | Hierarki COA / Definisi Laporan kustom (P1) | Hierarki COA | | Finance Controller | FDD-08, QD-011 |
| CFG-L02 | Format ekspor | XLSX, CSV (PDF P1) | XLSX dan CSV | | Finance Controller | FDD-09 |
| CFG-L03 | Masa kedaluwarsa file ekspor | Hari | 7 hari | | Security | FDD-09, R-16.3 |
| CFG-L04 | Batas waktu laporan interaktif sebelum dialihkan ke ekspor | Detik | 30 detik — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Solution Architect | R-15.2, NFR-006 |
| CFG-L05 | Tampilkan akun bersaldo nol di Trial Balance (default) | Ya / Tidak | Tidak | | Finance Administrator | FD-15 |

### 2.M Saldo awal (SCR-14)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-M01 | Tanggal cut-over / tanggal saldo awal | Tanggal | **31 Maret 2027**, transaksi pertama 1 April (DOC-25 K65); Diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Selalu akhir bulan dan dalam periode OPEN. Berlaku untuk setiap PT yang masuk ERP: PT lama membawa saldo awal, PT baru mulai dari nol. Akun laba rugi berisi total sejak awal tahun, jadi laba rugi per bulan sebelum tanggal ini dibaca dari catatan lama | | Finance Controller + Data Migration Lead | FR-026, R-13.1, R-13.14 |
| CFG-M02 | Akun penyeimbang Saldo Awal Sementara | Akun ekuitas | 3900 Saldo awal sementara — **Ditetapkan (7 Des 2026, penerapan usulan)**; wajib nol setelah cut-over, termasuk setelah saldo awal stok (§4.5) | | Finance Controller | R-13.3 |
| CFG-M03 | Granularitas saldo awal | Per akun / per akun + Cost Center / + dimensi | Per akun + project untuk Neraca; per akun + project + Cost Center untuk akun Laba Rugi (project wajib di setiap baris dan batch seimbang per project: R-08.5, BR-017). Dimensi wajib lain mengikuti pengaturan PT. **Utang, piutang, retensi, dan uang muka vendor per faktur, kontrak, atau orang (§3.7A, DOC-25 K49)** | | Finance Controller | FD-13 |
| CFG-M04 | Cakupan migrasi transaksi historis | Saldo saja / saldo + histori | Saldo saja — **Ditetapkan (7 Des 2026, penerapan usulan)** (Q-016); stok juga hanya saldo per tanggal cut-over (DOC-19 §9.1) | | Finance Controller | Q-016 |
| CFG-M05 | Penanggung jawab sign-off rekonsiliasi saldo awal | Nama/peran | Finance Controller | | Sponsor bisnis | FR-026 |

### 2.N Lampiran dan notifikasi

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-N01 | Tipe file lampiran yang diizinkan | Daftar ekstensi | PDF, JPG, PNG, XLSX, CSV | | Security | FDD-07 |
| CFG-N02 | Ukuran maksimum per file | MB | 10 MB | | Security | FDD-07 |
| CFG-N03 | Jumlah maksimum lampiran per voucher | Angka | 20 | | Finance Administrator | FDD-07 |
| CFG-N04 | Kanal notifikasi | In-app / in-app + email | In-app; email **Perlu konfirmasi** (GAP-05) | | Product Owner | FDD-06 |
| CFG-N05 | Retensi lampiran | Tahun | Mengikuti kebijakan retensi dokumen — **Perlu konfirmasi** (Q-014) | | Legal / Finance | NFR-012 |

### 2.O Akses dukungan platform (SCR-24)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-O01 | Durasi maksimum sesi dukungan | Jam | 4 jam — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Security | FD-20 |
| CFG-O02 | Mode akses yang diizinkan | READ / READ_WRITE | READ; READ_WRITE perlu persetujuan eksplisit | | Tenant Administrator + Security | FR-005 |
| CFG-O03 | Penyetuju sesi dukungan | Role | TENANT_ADMIN | | Tenant Administrator | FR-005 |
| CFG-O04 | Kontak darurat bila Tenant Administrator tidak tersedia | Nama/peran | — **Perlu konfirmasi** | | Sponsor bisnis | FR-005 |

### 2.P Parameter grup (SCR-29)

Diisi sekali di tingkat Organisasi, berlaku untuk semua PT. Perubahan berlaku untuk transaksi berikutnya dan tercatat di audit trail dengan nilai sebelum/sesudah (FR-052).

**Disetujui orang kedua (DOC-25 K93):** perubahan CFG-P01, P02, P03, P05, P06, dan P08 diajukan Finance Administrator dengan alasan, dan berlaku setelah disetujui Finance Controller. CFG-P04 langsung berlaku. Untuk CFG-P07 dan CFG-P09, lihat DOC-25 K75.

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-P01 | Pemosting jurnal dari baris rekening koran | `PREPARE` (Treasury Grup menyiapkan draft, Finance PT memposting) / `PREPARE_POST` (Treasury Grup menyiapkan dan memposting) | `PREPARE` | | Finance Controller grup | D-ORG-06, FD-26 |
| CFG-P02 | Pembuat dan pemosting jurnal rekening koran boleh orang yang sama | Ya / Tidak | Tidak (SOD-08 aktif) | | Finance Controller grup | D-ORG-06, SOD-08 |
| CFG-P03 | Penyiap dan penandatangan rekonsiliasi boleh orang yang sama | Ya / Tidak | Tidak (SOD-09 aktif) | | Finance Controller grup | D-ORG-06, SOD-09, FD-27 |
| CFG-P04 | Batas peringatan saldo project di rekening bersama | Nominal (Rp); nilai grup + opsi nilai khusus per rekening | Rp 100.000.000 — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Treasury Grup | D-ORG-07, R-BANK-06, ACC-WARN-001 |
| CFG-P05 | Blokir posting yang membuat saldo project negatif | Ya / Tidak | Tidak (cukup peringatan) | | Finance Controller grup | D-ORG-07, ACC-VAL-037, ACC-WARN-002 |
| CFG-P06 | Penanda transaksi antar-PT wajib | Ya / Tidak | Ya | | Finance Controller grup | D-ORG-08, BR-023, ACC-VAL-036 |
| CFG-P07 | Tarif PPN default untuk faktur grup | Persentase + tanggal berlaku | 11% efektif, yaitu 12% × 11/12 — **Ditetapkan (7 Des 2026, penerapan usulan)** sebagai parameter; nilai efektif dan tanggal berlaku boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05). Dipakai hanya untuk PT yang sudah PKP pada tanggal transaksi; status PKP diisi di data PT (DOC-25 K68). Berlaku juga untuk uang pembeli unit bila pengaturan P-16 menyala (DOC-25 K71). Diisi di SCR-58 tab Tarif pajak dan disetujui Finance Controller; jenis bertarif khusus menjadi kelas tersendiri (DOC-25 K75) | | Finance Controller grup + tim pajak | OQ-IKG-05, FD-33 |
| CFG-P08 | Batasi transaksi user ber-scope BU atau Project ke project dalam scope-nya, termasuk bukti bayar dan PPJB unit properti (DOC-25 K37) | Ya / Tidak | Tidak (hak transaksi per Company) | Ya (**Usulan**) | Finance Controller grup | DOC-25 K26, ACC-VAL-044 |
| CFG-P09 | Tarif PPh jasa konstruksi (pelaksana) | Persentase per kelas + tanggal berlaku | 1,75% SBU kecil atau SKK perorangan; 2,65% SBU menengah, besar, atau spesialis; 4% tanpa sertifikat (PP 9/2022). Jasa perencana dan pengawas: 3,5% bersertifikat, 6% tanpa sertifikat (**Usulan**, DOC-25 K91). Hasil potongan dibulatkan ke rupiah terdekat. **Perlu konfirmasi** tim pajak. Tempat dan persetujuannya sama dengan CFG-P07 (DOC-25 K75) | | Finance Controller grup + tim pajak | DOC-25 K48, FR-PU-033 |

Catatan: dalam praktik tugas Treasury Grup dan Finance PT bisa dipegang orang yang sama atau berbeda (D-ORG-06). Bila orangnya sama, setel CFG-P02 dan CFG-P03 = Ya; keputusan ini dicatat sebagai pengecualian SoD yang diterima di laporan audit kombinasi role (SOD-07). Di Isykariman Treasury Grup dipegang Finance HO (DOC-25 K25); penyiap dan penandatangan adalah orang berbeda di Finance HO, sehingga CFG-P02 dan CFG-P03 tetap Tidak.

Voucher pasangan antar-PT (jurnal FR-056 maupun transfer stok antar-PT) diposting otomatis tanpa approval terpisah di PT lawan; voucher tetap terlihat di buku PT lawan dan hanya dapat dibatalkan berpasangan (D-ORG-18, **Ditetapkan 7 Des 2026**). Tidak ada parameter untuk mengaktifkan approval PT lawan.

### 2.Q Struktur organisasi, penugasan PT–Project, dan rekening bank (SCR-27, SCR-28, SCR-30, SCR-31, SCR-34)

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-Q01 | Struktur BU, Project, dan sub-project | Hierarki pohon dengan masa berlaku: ORG › BU; BU › Project; Project › sub-project (DR-026). Tidak ada tingkat Sub BU; pengelompokan setara Sub BU ditulis di nama project dengan format `<Sub BU> - <Project>`, mis. `Sub BU 2.1 - Project C1` | Isi template §3.8; contoh ISYKARIMAN di §5.15 | | Sponsor bisnis + Finance Controller grup | FR-040, FD-22, D-ORG-12, D-ORG-16, ACC-VAL-040 |
| CFG-Q02 | Penugasan PT–Project | Daftar (PT, project, mulai, selesai); satu PT boleh di banyak project, lintas BU | Isi template §3.9; dibuat saat project dimulai | | Finance Controller grup | FR-041, BR-018, D-ORG-05 |
| CFG-Q03 | Rekening bank per PT dan project pemakainya | Daftar rekening per PT; setiap rekening memiliki satu akun GL `1112.nn` (CFG-D08); satu rekening boleh dipakai beberapa project yang ditugaskan ke PT tersebut | Isi template §3.10 | | Treasury Grup | FR-045, R-BANK-01, R-BANK-02, D-ORG-02 |
| CFG-Q04 | Aturan pencocokan otomatis rekening koran | Kombinasi nominal, tanggal (± n hari), referensi bank, kode project | Nominal sama + tanggal ± 3 hari + referensi bila ada — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Treasury Grup | FR-046, R-BANK-05 |
| CFG-Q05 | Format impor rekening koran per bank | CSV per bank / MT940 / API | CSV per bank (D-ORG-09); MT940/API menyusul. Kolom tanggal, nominal, keterangan, referensi, dan saldo dipetakan per bank; bila saldo tidak ada, diisi saat impor (DOC-25 K58) | | Treasury Grup + Solution Architect | FR-046, OQ-ORG-09 |
| CFG-Q06 | Project default per rekening dan dasar alokasi mutasi tanpa project | Project default / pro-rata saldo project | Project default bila rekening dipakai satu project; pro-rata saldo untuk rekening bersama | | Treasury Grup | R-BANK-04, D-ORG-09 |
| CFG-Q07 | Template PT grup | COA grup (§2.D.1), kebijakan Company (CFG-B), fiscal year, tipe voucher dan series (CFG-G), aturan approval (CFG-H), checklist (CFG-I) | Satu template grup; penyimpangan per PT tercatat | | Finance Controller grup | FR-049, FD-23, D-ORG-13 |
| CFG-Q08 | Template jurnal (JOURNAL_TEMPLATE) | Daftar template per PT atau grup: baris akun, project, sisi debit/kredit, nominal atau rasio default; untuk baris antar-PT juga PT lawan, akun dan project di sisi lawan | Template awal: "Mutasi kas antar-PT" dan "Alokasi biaya project bersama" (contoh K-03, K-04 alignment). Isi template §3.11 | | Finance Controller grup | FR-058, FD-32, SCR-36, FR-056 |

Catatan: biaya bersama PT dicatat ke project penampung **"Umum – PT x"** lalu dialokasikan bulanan ke project (D-ORG-09, SOP-24). Ekuitas per project memakai sub-akun modal per project (D-ORG-09). Partisipasi PT di project tidak berbasis persentase kepemilikan.

### 2.R Parameter modul operasional (SCR-56)

Parameter modul Sales, Purchase, Warehouse/Stock, dan Inventory (DOC-19 §3.6, DOC-18 §7.1). Diubah oleh pemegang `ops_settings.manage` (default `FIN_ADMIN`); perubahan tercatat di audit trail dengan nilai sebelum/sesudah (NFR-OPS-08) dan berlaku untuk dokumen berikutnya. **Batas persetujuan** CFG-PU07, CFG-PU10, dan CFG-ST08 tidak diubah di layar ini, melainkan di SCR-59 (§2.H).

**Cara mengisi (DOC-25 K74):** isi nilai grup dulu, lalu hanya PT yang berbeda. Sistem membaca nilai project, lalu PT, lalu grup, lalu nilai bawaan. Perubahan bertanda "Ya" di bawah berlaku setelah disetujui Finance Controller (`ops_settings.approve`), dengan alasan wajib.

**Siapa yang mengubah (DOC-25 K76):** `FIN_ADMIN` mengubah semua pengaturan di semua tingkat. DBO melihat semua pengaturan properti, dan mengubah P-01, P-02, P-03, dan P-13 hanya untuk project yang dipegangnya. P-12 (ganti nama dan pindah unit) diusulkan DBO, diubah `FIN_ADMIN`, dan disetujui Finance Controller (DOC-25 K86). Kepala Procurement hanya melihat pengaturan pembelian dan stok. Pembagian ini diputuskan tim proyek 31 Des 2026 (K98), terbuka untuk koreksi Properti dan Finance Controller.

**Semua angka usulan adalah isian (DOC-25 K80).** Tidak ada yang ditulis tetap di dalam program. Perubahannya berlaku untuk dokumen berikutnya, dan nilai lamanya tersimpan di riwayat.

| Angka usulan | Isian awal | Diubah di | Oleh |
|---|---|---|---|
| Masa keep, booking, dan pengingat (P-01–P-03) | 3 hari, 14 hari, 1 dan 3 hari sebelumnya | SCR-56, per proyek | DBO untuk proyeknya |
| Batas persetujuan kedua pembayaran (CFG-H01) | Rp 50.000.000 | SCR-59, per PT | Finance Administrator, disetujui Finance Controller |
| Batas wajib PO (CFG-PU02) | Rp 500.000 | SCR-56, per PT | Finance Administrator, disetujui Finance Controller |
| Batas selisih opname (CFG-ST08) | Belum ada angka; **usulan:** diisi setelah opname pertama (DOC-25 K93, TA-07a) | SCR-59 | Finance Administrator, disetujui Finance Controller |
| Tarif PPN dan PPh kontraktor (CFG-P07, CFG-P09) | Menurut aturan yang berlaku | SCR-58, dengan tanggal berlaku | Pengaju dan penyetuju berbeda |
| Batas uang masuk sebelum syarat PPJB lengkap (P-15) | 80%, hanya peringatan. Boleh diturunkan, tidak dapat dinaikkan (DOC-25 K91) | SCR-56 | Finance Administrator |
| Batas setor tunai (P-17) dan batas pengembalian uang (P-18) | 1 hari kerja dan 30 hari kalender | SCR-56 | Finance Administrator |
| Batas umur tunggakan (P-19) dan tenggat peringatan terakhir (P-20) | 90 hari dan 14 hari kalender, hanya peringatan (DOC-25 K88) | SCR-56 | Finance Administrator |
| Batas perpanjangan keep dan booking (P-21) | 1 kali (DOC-25 K90) | SCR-56, per proyek | Finance Administrator |
| Kavling tanpa rumah (P-22) dan petak makam (P-23) boleh dijual | Mati sampai Legal menjawab (DOC-25 K91) | SCR-56, per proyek | Finance Administrator, disetujui orang kedua |
| Denda telat mengembalikan uang pembeli (P-24) | 1 per mil per hari kalender, hanya untuk perkiraan (DOC-25 K95) | SCR-56 | Finance Administrator |
| Bentuk nomor dokumen (CFG-PU05) | `001/7/PO/ABC/2026-1` untuk PO, `L001/7/PO/ABC/2026` untuk PO tanpa Purchase Request | SCR-08, per PT | Finance Administrator |
| Batas selisih pelunasan (CFG-B13) | Kosong: semua penghapusan disetujui (DOC-25 K93) | SCR-02, per PT | Finance Administrator, disetujui Finance Controller |
| Kategori pekerjaan RAB | Delapan kategori, dapat ditambah | SCR-74, tombol Kategori | Finance (`budget.manage`) |

| Kode | Nama kunci (**Usulan**) | Jenis nilai | Dapat dibedakan sampai | Disetujui orang kedua |
|---|---|---|---|---|
| CFG-PU01 | PURCHASE_REQUEST_REQUIRED | Ya/tidak | PT | Ya |
| CFG-PU02 | PO_REQUIRED_ABOVE_AMOUNT | Rupiah | PT | Ya |
| CFG-PU03 | RECEIPT_BEFORE_INVOICE_REQUIRED | Ya/tidak | PT | Ya |
| CFG-PU04 | OVER_RECEIPT_TOLERANCE | Persen | PT | Ya |
| CFG-PU06 | INVOICE_PRICE_TOLERANCE | Persen | PT | Ya |
| CFG-PU08 | ACCRUE_NON_STOCK_ON_RECEIPT | Ya/tidak | PT | Ya |
| CFG-PU09 | PO_CREATOR_MAY_RECEIVE | Ya/tidak | PT | Ya |
| CFG-PU11 | MIN_QUOTATION_COUNT | Angka | PT | Ya |
| CFG-PU13 | DIRECT_EXPENSE_ESTIMATE | Rupiah | PT | Tidak |
| CFG-ST02 | NEGATIVE_STOCK_ALLOWED | Ya/tidak | PT | Ya |
| CFG-ST04 | ASSET_CAPITALIZATION_LIMIT | Rupiah | PT | Ya |
| CFG-ST07 | STOCK_BACKDATE_LIMIT | Hari | PT | Ya |
| P-01 sampai P-24 | Lihat [daftar pengaturan](Daftar-Pengaturan-Master-Dulu.md) §3 | Sesuai daftar | Project; P-16 sampai PT | P-12, P-16, P-22, P-23 |
| CFG-P01 | BANK_JE_POSTING_MODE | Pilihan | Grup | Ya |
| CFG-P02 | BANK_JE_SAME_POSTER_ALLOWED | Ya/tidak | Grup | Ya |
| CFG-P03 | BANK_RECON_SAME_SIGNER_ALLOWED | Ya/tidak | Grup | Ya |
| CFG-P04 | PROJECT_BALANCE_WARN_AMOUNT | Rupiah | Grup; per rekening di SCR-30 | Tidak |
| CFG-P05 | NEGATIVE_PROJECT_BALANCE_BLOCKED | Ya/tidak | Grup | Ya |
| CFG-P06 | INTERCOMPANY_TAG_REQUIRED | Ya/tidak | Grup | Ya |
| CFG-P08 | PROJECT_SCOPE_ENFORCED | Ya/tidak | Grup | Ya |
| CFG-B07 | VOUCHER_APPROVAL_DEFAULT | Ya/tidak | PT | Ya |
| CFG-B08 | BACKDATING_POLICY | Teks; batas harinya ikut di nilai ini (DOC-25 K98) | PT | Ya |
| CFG-B09 | SEQUENTIAL_CLOSE_REQUIRED | Ya/tidak | PT | Ya |
| CFG-B13 | WRITE_OFF_LIMIT | Rupiah | PT | Ya |
| CFG-I14, CFG-L03, CFG-N01–N03, CFG-Q04 | Menyusul | Sesuai bagiannya di dokumen ini | Grup | Menyusul, **Perlu konfirmasi** |

**Disimpan di tempat lain:** CFG-PU05 di seri nomor, CFG-PU07, CFG-PU10, dan CFG-ST08 di alur persetujuan (SCR-59), CFG-PU12 di Payment Terms (termin berbaris DP ditolak untuk PO material), dan CFG-ST01 di barang. CFG-ST03 aturan tetap, tidak dapat dimatikan. CFG-ST05, CFG-ST06, dan CFG-SL menyusul setelah go-live.

**Layar pengisian** (DOC-25 K93): CFG-P tetap diisi di SCR-29 dan CFG-B di SCR-02, bukan di SCR-56. Yang disatukan hanya tempat simpan dan cara persetujuannya.

> **Catatan ID (ditetapkan 7 Des 2026):** parameter modul operasional memakai kode **CFG-SL** (penjualan), **CFG-PU** (pembelian), dan **CFG-ST** (stok), selaras seri FR DOC-18. Kode ini menggantikan CFG-S/CFG-B/CFG-I di DOC-18/DOC-19 v0.1 agar tidak bentrok dengan CFG-B01–B10 (Company, §2.B) dan CFG-I01–I10 (checklist tutup buku, §2.I), yang tetap dipakai (isu 39, ditutup).

**Penjualan (CFG-SL)**

> **Setelah go-live (26 Des 2026, [DOC-25](../hasil-meeting/Keputusan-dan-Pertanyaan-Terbuka_DOC-25.md) K35).** CFG-SL01–SL08 tidak perlu diisi untuk go-live; nilainya disimpan sebagai usulan untuk modul berikutnya. Ringkasannya di [Pasca Go-Live 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Pasca%20Go-Live/07-Sales-Umum-dan-Toko.md).

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-SL01 | Sales Order wajib sebelum Delivery Note | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Supervisor Lokasi (Sales Manager) + Finance Controller | DOC-19 §3.6, FR-SL-007, OPS-VAL-025 |
| CFG-SL02 | Delivery Note wajib sebelum Sales Invoice untuk barang STOCK | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; jasa/NON_STOCK langsung dari SO. **Diperbarui 17 Des 2026 (DOC-25 K22):** berlaku juga bila pelanggan sudah membayar; pengecualian 11 Des 2026 dihapus | | Finance Controller | FR-SL-009, OPS-VAL-025 |
| CFG-SL03 | Cek batas kredit di Sales Order | Nonaktif / Peringatan / Blokir, per PT | Peringatan; blokir opsional per PT — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-09) | | Finance Controller + Supervisor Lokasi (Sales Manager) | FR-SL-005, OPS-VAL-022, OPS-SOD-07 |
| CFG-SL04 | Jual di bawah harga price list / diskon di atas batas | Tidak boleh / Boleh dengan persetujuan `price.override` | Tidak tanpa persetujuan `price.override` — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Supervisor Lokasi (Sales Manager) | CFG-SL08, FR-SL-004, OPS-VAL-021, OPS-SOD-06 |
| CFG-SL05 | Penomoran Sales Order dan Delivery Note | Pattern dan waktu nomor per seri, per PT | `SO/{FY}/{#####}` saat simpan (ON_SAVE); `DN/{FY}/{#####}` saat submit (ON_POST) — **Ditetapkan (7 Des 2026, penerapan usulan)** (QD-OPS-11) | | Finance Administrator | DOC-19 §7, BR-OPS-027, QD-OPS-11 |
| CFG-SL06 | Toleransi lebih kirim terhadap SO | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Supervisor Lokasi (Sales Manager) | DOC-18 §7.1, BR-OPS-008, OPS-VAL-018 |
| CFG-SL07 | Sales Invoice dengan update stok (penjualan kounter) | Ya / Tidak, per PT | Tidak; Ya untuk PT unit gym bila POS terintegrasi (ringkasan harian per gudang, OQ-OPS-20) — **Ditetapkan (7 Des 2026, penerapan usulan)**. Untuk PT Gym diubah ke Ya saat stok gym pindah dari GFC (DOC-25 K43) | | Finance Controller | DOC-18 §7.1, FR-SL-010 |
| CFG-SL08 | Batas diskon Supervisor Lokasi | Persen dari harga daftar, atau rupiah per pesanan. Per PT, dapat dibedakan per project (lokasi). Boleh kosong | Kosong: Supervisor Lokasi memutuskan dan DBO diberi tahu. Bila diisi, diskon di atas batas dilanjutkan ke DBO — **Ditetapkan (26 Des 2026, DOC-25 K32)**; angkanya menyusul dan dapat diubah kapan saja | | DBO | CFG-SL04, FR-SL-004, DOC-24 WFT-06 |

**Pembelian (CFG-PU, bagian R)**

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-PU01 | Material Request wajib sebelum Purchase Order | Ya / Tidak | Ya, untuk PO di atas CFG-PU02 — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Purchasing Manager + Finance Controller | FR-PU-005, BR-OPS-016, OPS-VAL-024 |
| CFG-PU02 | Batas nilai wajib PO untuk pembelian **barang/material** (item STOCK dan FIXED_ASSET). Bukan lagi ambang persetujuan MR: semua MR disetujui PM (15 Des 2026) | Nominal (Rp) | Wadah parameter, nilai diatur Finance; Rp 500.000 (warisan GFC) sebagai acuan awal. **Diubah 16 Des 2026 (DOC-25 §5 B6):** tidak lagi menjadi batas atas pengeluaran non-PO; batas itu dipindah ke CFG-PU13 yang tidak memblokir. **Diubah 31 Des 2026 (DOC-25 K85):** barang di atas batas yang sudah dibayar dengan kas kecil atau uang pribadi diperingatkan dan wajib diberi alasan; tagihan vendor yang belum dibayar tetap ditolak | | Finance Controller | FR-PU-002, FR-PU-005, FR-PU-012, OPS-VAL-023, OPS-VAL-080 |
| CFG-PU03 | Purchase Receipt wajib sebelum Purchase Invoice barang stok | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)**; kecuali belanja langsung dan PO bertermin CBD, yang dibayar sebelum barang dikirim (PI boleh terbit sebelum PR; DOC-26 M-06, 15 Des 2026) | | Finance Controller | FR-PU-010, OPS-VAL-025 |
| CFG-PU04 | Toleransi lebih terima terhadap PO | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Purchasing Manager | BR-OPS-008, OPS-VAL-019 |
| CFG-PU05 | Penomoran MR, PO, dan PR | Pattern dan waktu nomor per seri, per PT | **Diubah 15 Des 2026 (DOC-26 M-02, FR-PU-020):** Purchase Request `{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}`; PO mengikuti nomor Purchase Request dengan kode `PO` (+ akhiran urut sejak PO pertama), pola `{SOURCE}-{SPLIT}`; contoh `001/7/PO/ABC/2026-1`, diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. PO tanpa Purchase Request: `L{###}/{M}/{PREFIX}/{BRANCH}/{YYYY}`, misalnya `L001/7/PO/ABC/2026` (DOC-25 K90). **Urutannya per PT dan cabang, mulai ulang tiap tahun buku** (K98): `reset_policy = FISCAL_YEAR`. Purchase Receipt `PR/{FY}/{#####}` ON_POST tetap (QD-OPS-11) | | Finance Administrator | DOC-19 §7, QD-OPS-11 |
| CFG-PU06 | Toleransi selisih harga PI terhadap PO/PR | % ≥ 0 | 0% — **Ditetapkan (7 Des 2026, penerapan usulan)**; selisih dalam toleransi menyesuaikan persediaan, sisa ke 5120 (OQ-OPS-16) | | Finance Controller | DOC-18 §7.1, FR-PU-010, FR-IN-007, OPS-VAL-020 |
| CFG-PU07 | Ambang persetujuan **SPK** tingkat Dirut Grup | Nominal (Rp) | **Diubah 15 Des 2026 (DOC-26 S-06):** berlaku untuk SPK, bukan PO. **Rp 50.000.000**: SPK ≥ nilai ini memerlukan persetujuan **tambahan** Pak Gun setelah Kepala Procurement dan Bu Meta; nilai tepat Rp 50.000.000 naik ke Dirut (BR-OPS-033). Diubah di SCR-59 (DOC-25 K73) | | Kepala Procurement + Dirut Grup | DOC-18 §7.1, FR-PU-024, OPS-SOD-10 |
| CFG-PU08 | Akrual beban barang non-stok saat penerimaan (D beban / K 2150); tidak berlaku untuk termin SPK (dasar: Opname Progres, FR-PU-011) | Ya / Tidak | Ya, mengikuti GFC — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-15) | | Finance Controller | DOC-18 §7.1, BR-OPS-014, FR-PU-011 |
| CFG-PU10 | Ambang persetujuan PO tingkat Kepala Procurement | Nominal (Rp) | **Rp 5.000.000 — Ditetapkan 11 Des 2026, ditegaskan 15 Des 2026**: PO di bawah ambang selesai di SPV Procurement; PO ≥ ambang dilanjutkan ke Kepala Procurement; ini tingkat tertinggi PO material. Diubah di SCR-59 (DOC-25 K73) | | Kepala Procurement | DOC-18 §7.1, FR-PU-006, OPS-SOD-02 |
| CFG-PU11 | Jumlah minimal penawaran pembanding untuk vendor belum terdaftar (material dan SPK) | Bilangan ≥ 1 | **3 — Ditetapkan 15 Des 2026** (DOC-26 M-03). Pengecualian: material alam dari warga (DOC-26 M-14). Alasan lain dipilih dari daftar yang dapat ditambah user dan disetujui Kepala Procurement (DOC-25 K15) | | Kepala Procurement | FR-PU-003, OPS-VAL-040 |
| CFG-PU12 | Termin PO material yang diizinkan | Daftar Payment Terms | **CBD, COD, TOP (n hari); tanpa DP — Ditetapkan 15 Des 2026** (DOC-26 M-06) | | Kepala Procurement + Finance Controller | FR-PU-004, OPS-VAL-041 |
| CFG-PU13 | Estimasi nilai pengeluaran non-PO (reimburse, petty cash, recurring/kontrak) | Nominal (Rp), boleh kosong | **Rp 500.000 sebagai estimasi, bukan batas** (16 Des 2026, DOC-25 §5 B6). Tidak memblokir: di atas estimasi sistem menampilkan peringatan dan alasan wajib diisi (OPS-VAL-045) | | Finance Controller | FR-PU-012, FR-PU-031 |
| CFG-PU09 | Pembuat PO boleh men-submit PR untuk PO yang sama | Ya / Tidak | Ya (OPS-SOD-08 nonaktif) — **Ditetapkan (7 Des 2026, penerapan usulan)** | | Finance Controller | DOC-18 §7.1, OPS-SOD-08 |

**Stok dan inventory (CFG-ST, bagian R)**

| ID | Parameter | Opsi | Default/rekomendasi | Nilai klien | Pemilik keputusan | Referensi |
|---|---|---|---|---|---|---|
| CFG-ST01 🔒 | Metode valuasi default | MOVING_AVERAGE / FIFO per barang | Rata-rata bergerak; FIFO boleh per barang sebelum transaksi pertama (P1) — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-01). Kunci saldo dan valuasi = item + gudang + project (BR-OPS-004) | | Finance Controller | D-OPS-04, FR-IN-001, FR-IN-002 |
| CFG-ST02 | Izinkan stok negatif | Ya / Tidak | Tidak — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-06) | | Finance Controller | BR-OPS-007, OPS-VAL-017 |
| CFG-ST03 🔒 | Persediaan perpetual (jurnal GL setiap mutasi bernilai) | Ya / Tidak | Ya — **Ditetapkan (7 Des 2026, penerapan usulan)** (D-OPS-05) | | Finance Controller | D-OPS-05, FR-IN-004 |
| CFG-ST04 | Batas kapitalisasi barang FIXED_ASSET per unit | Nominal (Rp) | **Rp 500.000 — Ditetapkan (7 Des 2026, penerapan usulan)**, mengikuti praktik GFC; boleh diubah klien. ≥ batas: D 1210 / K 2155; < batas: beban | | Finance Controller | FR-PU-009, BR-OPS-014 |
| CFG-ST05 | Frekuensi opname dan pembekuan transaksi saat opname | Frekuensi per gudang; pembekuan Ya / Tidak per opname | Pembekuan dapat diaktifkan per opname (P1, FR-ST-010); frekuensi opname — **Perlu konfirmasi** (tidak ada nilai usulan) | | Kepala Gudang + Controller | FR-ST-010, QD-OPS-06 |
| CFG-ST06 | Lacak batch dan serial | Batch Ya / Tidak; serial Ya / Tidak; kedaluwarsa Blokir / Peringatan | Batch mulai P1, serial P2, baris per serial (OQ-OPS-03, QD-OPS-09) — **Ditetapkan (7 Des 2026, penerapan usulan)**; batch kedaluwarsa memblokir pengeluaran | | Kepala Gudang | FR-ST-012, FR-SL-014, OPS-VAL-030 |
| CFG-ST07 | Batas hari transaksi stok mundur tanggal tanpa `stock.backdate` | Hari | 7 hari; pemegang `stock.backdate` = `STOCK_MANAGER` — **Ditetapkan (7 Des 2026, penerapan usulan)** (OQ-OPS-22) | | Finance Controller | DOC-18 §7.1, BR-OPS-021, OPS-VAL-031 |
| CFG-ST08 | Ambang nilai selisih opname yang butuh persetujuan tambahan `CONTROLLER` | Nominal (Rp) dan/atau % | Wadah parameter, boleh kosong. Penyetuju opname tingkat pertama = **Manager Accounting** (diputuskan 16 Des 2026, DOC-25 §5 A10); ambang ini untuk eskalasi ke Finance Controller (DOC-25 K77). Cukup Finance Controller, tanpa Direksi: diputuskan tim proyek 31 Des 2026 (DOC-25 K98), terbuka untuk koreksi. Nilainya diisi setelah opname pertama. Diubah di SCR-59 (DOC-25 K73) | | Controller | DOC-18 §7.1, FR-ST-009 |

**Akun default modul per PT** (tingkat terakhir urutan default Item Default → Item Group → PT, FR-MD-003, FR-IN-005; dari COA §2.D.1):

| Fungsi | Akun default |
|---|---|
| Persediaan | 1150 (dapat dipecah per gudang) |
| HPP barang / pendapatan barang / pendapatan jasa | 5120 / 4130 / 4110 |
| Penampung barang diterima belum ditagih / aset diterima belum ditagih | 2150 / 2155 |
| Selisih dan penyesuaian persediaan; lawan penerimaan lain | 5230 |
| Kas kecil belanja langsung / utang penggantian karyawan | 1111 / 2160 |
| Uang muka pemasok / uang muka pelanggan | 1160 / 2123 |
| Transfer stok antar-project / antar-PT | 1190 / 1130 dan 2140 |
| Round-off | 5240 |

Ketentuan yang ditetapkan tanpa parameter: master tingkat grup dengan pengaturan per PT (D-OPS-01–02), gudang milik satu PT (D-OPS-03), satu dokumen satu PT (D-OPS-08), transfer antar-PT senilai harga pokok sebagai pasangan DN ↔ PR yang dibentuk dari pintasan Stock Entry (D-OPS-09, OQ-OPS-04, QD-OPS-04), price list satu grup dengan harga khusus lewat Pricing Rule atau price list terbatas PT (OQ-OPS-12), barang pinjaman sebagai stok di gudang khusus (OQ-OPS-08), barang FIXED_ASSET tercatat di daftar dari PR untuk dimigrasi ke modul aset P2 (OQ-OPS-19).

## 3. Template pengumpulan data

Template berikut diisi klien (spreadsheet atau CSV) dan menjadi input setup. Kolom bertanda * wajib.

### 3.1 Chart of Accounts

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* | Kode Company | CMP-A1 |
| account_code* | Kode akun, unik per Company | 1110 |
| account_name* | Nama akun | Kas |
| parent_account_code | Kode akun induk (kosong untuk root) | 1100 |
| is_group* | Y = grup, N = posting | N |
| root_type* | ASSET / LIABILITY / EQUITY / INCOME / EXPENSE (wajib pada root, lainnya mewarisi) | ASSET |
| normal_balance | DEBIT / CREDIT (default dari root type) | DEBIT |
| account_type | Opsional: BANK, CASH, RECEIVABLE, PAYABLE, ... | CASH |
| cost_center_requirement | REQUIRED / OPTIONAL / NOT_ALLOWED (default CFG-D04/D05) | OPTIONAL |
| cash_flow_line | Baris arus kas, kode di §2.D.2 (kosong untuk akun grup, kas, dan bank) | SUPPLIER |
| status* | ACTIVE / INACTIVE | ACTIVE |
| legacy_account_code | Kode akun di sistem lama (untuk mapping saldo awal) | 101-01 |

### 3.2 Cost Center

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* | | CMP-A1 |
| cost_center_code* | Unik per Company | CC-FIN |
| cost_center_name* | | Finance |
| parent_code | Cost Center grup induk | CC-HQ |
| is_group* | Y / N | N |
| status* | ACTIVE / INACTIVE | ACTIVE |

### 3.3 Accounting Dimension dan nilai generik

**Definisi dimensi:**

| Kolom | Keterangan | Contoh |
|---|---|---|
| label* | Nama tampilan | Branch |
| fieldname* | snake_case, immutable | branch |
| reference_master* | Master ERP atau GENERIC | GENERIC |
| display_columns | Kolom pencarian | code, label |
| required_bs_per_company | Daftar Company yang mewajibkan untuk akun Neraca | — |
| required_pl_per_company | Daftar Company yang mewajibkan untuk akun Laba Rugi | CMP-A1 |

**Nilai Dimensi Generik:**

| Kolom | Keterangan | Contoh |
|---|---|---|
| fieldname* | Dimensi | branch |
| value_code* | Unik per dimensi | BR-JKT |
| value_label* | | Jakarta |
| parent_value_code | Untuk hierarki | — |
| company_code | Kosong = semua Company | — |
| valid_from / valid_to | | 2026-01-01 / — |
| status* | ACTIVE / INACTIVE | ACTIVE |

**Dimension Filter:**

| Kolom | Keterangan | Contoh |
|---|---|---|
| filter_code* | | F-01 |
| company_code* | | CMP-A1 |
| fieldname* | | branch |
| mode* | ALLOW / RESTRICT | ALLOW |
| account_codes | Daftar akun (kosong = semua akun) | 5120 |
| is_mandatory | Y / N | N |
| voucher_type | Opsional | — |
| value_codes | Daftar nilai | BR-JKT, BR-SBY |
| valid_from / valid_to | | 2026-01-01 / — |

### 3.4 User dan role

| Kolom | Keterangan | Contoh |
|---|---|---|
| login_id* | ID akun login di `erp_master` | ua.acc1 |
| display_name* | | Akuntan Satu |
| role_code* | Kode role FSD §3.1 atau role modul operasional DOC-18 §3.1 (CFG-J08) | ACCOUNTANT |
| scope_type* | TENANT / COMPANY / ORG_UNIT | COMPANY |
| company_codes | Wajib bila scope COMPANY | CMP-A1 |
| org_unit_code | Wajib bila scope ORG_UNIT (kode Organisasi, BU, atau Project). Satu baris per node; user yang mengawasi beberapa project diberi beberapa baris dengan `role_code` yang sama | BU2 |
| valid_from / valid_to | | 2026-11-01 / — |
| is_service_account | Y / N | N |

### 3.5 Series penomoran

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* | | CMP-A1 |
| voucher_type* | | JOURNAL |
| prefix* | | JV |
| pattern* | Token FD-07 | JV/{FY}/{#####} |
| reset_policy* | NEVER / FISCAL_YEAR / MONTHLY | FISCAL_YEAR |
| assign_at* | ON_POST / ON_SAVE | ON_POST |
| is_default* | Y / N | Y |

### 3.6 Alur persetujuan

Satu baris per langkah, untuk menyiapkan alur bawaan. Sesudah terbit, perubahan dilakukan di SCR-59 (DOC-25 K73).

| Kolom | Keterangan | Contoh |
|---|---|---|
| document_type* | Jenis dokumen di DOC-24 §10.1; untuk voucher sebutkan tipenya | PURCHASE_ORDER |
| company_code | Kosong = semua PT. Diisi hanya bila langkah PT itu berbeda | — |
| step_no* | Urutan. Nomor yang sama dipakai bila penyetujunya berbeda menurut syarat | 2 |
| action* | ACKNOWLEDGE / VERIFY / APPROVE / AUTHORIZE | APPROVE |
| approver_role* | Kode role | PURCHASE_MANAGER |
| scope_basis* | COMPANY / PROJECT / BU / COST_CENTER / GROUP | COMPANY |
| condition | Kosong = selalu dipakai. Nilai yang tepat sama dengan batas naik ke langkah yang lebih tinggi (DOC-25 K67) | grand_total ≥ 5.000.000 |
| company_value | Batas khusus PT, bila berbeda (angka contoh) | GYM = 10.000.000 |

### 3.7 Saldo awal (format FD-13)

| Kolom | Wajib | Keterangan | Contoh |
|---|---|---|---|
| account_code | Ya | Kode akun Posting | 1112.01 |
| cost_center_code | Sesuai akun | | CC-FIN |
| `<fieldname>_code` per dimensi aktif | Sesuai aturan | Kode nilai master, mis. `branch_code` | BR-JKT |
| debit | Salah satu | ≥ 0 | 250000000 |
| credit | Salah satu | ≥ 0 | 0 |
| description | Tidak | | Saldo bank per 31-10-2026 |

Batch harus seimbang; selisih dari sumber yang belum lengkap ditampung di akun CFG-M02 (R-13.3). Karena dimensi `project` wajib untuk akun Neraca dan Laba Rugi, kolom `project_code` wajib diisi dan batch harus seimbang **per project** (BR-017). Bila modul operasional dipakai, akun 1150 Persediaan **tidak** dimasukkan di sini; nilai persediaan masuk lewat Stock Reconciliation Opening (§3.19), dan selisihnya terhadap neraca sistem lama ditampung sementara di 3900 sampai saldo awal stok disetujui (BR-OPS-028).

**Kelebihan bayar pelanggan** (DOC-25 K64) dimuat di sini sebagai kredit akun 2123, total per project. Kelebihan yang masih bisa dipotongkan ke faktur pelanggan yang sama atau dikembalikan dibereskan dulu di buku lama. Accounting menyimpan daftar nama dan nilainya.

**Pekerjaan kontraktor yang belum ditagih** (DOC-25 K81) dimuat di sini sebagai kredit akun 2156, satu baris per kontrak, dengan nomor SPK di kolom description. Nilainya = pekerjaan selesai − pekerjaan yang sudah ditagih. Contoh karangan (juta rupiah), SPK 100, uang muka 20, retensi 5%:

| Isi daftar B | Nilai | Dimuat ke | Nilai |
|---|---:|---|---:|
| Pekerjaan selesai (60%) | 60 | 2156 = 60 − 40 | 20 |
| Pekerjaan yang sudah ditagih | 40 | 2165 retensi, lewat §3.7A | 2 |
| Uang muka dibayar, dan yang sudah dipotong | 20 dan 8 | 1161 uang muka, lewat §3.7A | 12 |
| Tagihan yang belum lunas | 0 | 2110 utang usaha, lewat §3.7A | 0 |
| Sudah dibayar | 50 | **Cek:** 20 + 2 + 0 − 12 = 60 − 50 | 10 |

### 3.7A Saldo awal rinci per pihak (DOC-25 K49)

| Kolom | Wajib | Keterangan | Contoh |
|---|---|---|---|
| balance_kind | Ya | Piutang, Utang, Karyawan, Retensi, Uang muka vendor | Utang |
| project_code | Ya | Faktur untuk beberapa project dipecah per project | PRJ-C1 |
| party_code | Ya | Kode pelanggan, pemasok, atau karyawan | SUP-00012 |
| original_no | Ya, kecuali tanpa rincian | Nomor faktur asli | INV-2027-018 |
| installment_no | Hanya faktur yang dicicil | Nomor angsuran asli; kosong bila tidak dicicil (DOC-25 K63) | kosong |
| is_summary | Tidak | Ya = satu baris per pihak, "tanpa rincian" | Tidak |
| original_date, due_date | Ya, kecuali tanpa rincian | Retensi: jatuh tempo akhir masa pemeliharaan | 2027-02-10, 2027-04-10 |
| original_amount | Ya, kecuali tanpa rincian | Nilai faktur asli, sama di semua baris angsurannya | 200000000 |
| outstanding_amount | Ya | Sisa yang belum dibayar, per angsuran bila dicicil; hanya angka ini yang dijurnal | 150000000 |
| tax_in_outstanding | Tagihan kontraktor | PPN di dalam sisa, untuk dasar potongan PPh | 0 |
| contract_no | Tagihan kontraktor | Nomor SPK | SPK-01/2027 |

**Contoh faktur yang dicicil** (faktur Rp40.000.000, empat angsuran, yang pertama sudah lunas):

| original_no | installment_no | due_date | original_amount | outstanding_amount |
|---|---|---|---|---|
| INV-77 | 2 | 2027-02-28 | 40000000 | 10000000 |
| INV-77 | 3 | 2027-03-31 | 40000000 | 10000000 |
| INV-77 | 4 | 2027-04-30 | 40000000 | 10000000 |

Ketiganya harus berada dalam satu file dan menjadi satu faktur bersisa Rp30.000.000.

Akun 1120, 1160, 1161, 2110, 2160, dan 2165 hanya dimuat di sini, tidak di §3.7. Total per akun dan project dicocokkan dengan buku lama; selisihnya terlihat sebagai sisa akun 3900.

### 3.8 Struktur organisasi (CFG-Q01)

| Kolom | Keterangan | Contoh |
|---|---|---|
| unit_code* | Unik di tenant | PRJ-C1 |
| unit_name* | Untuk project yang dikelompokkan, awali dengan nama kelompok: `<Sub BU> - <Project>` (D-ORG-16) | Sub BU 2.1 - Project C1 |
| unit_type* | ORG / BU / PROJECT | PROJECT |
| parent_code* | Kosong hanya untuk ORG. Aturan induk (DR-026): BU di bawah ORG; PROJECT di bawah BU atau PROJECT lain (sub-project). Kombinasi lain ditolak (ACC-VAL-040) | BU2 |
| is_sub_project | Y bila induknya PROJECT (diisi otomatis) | N |
| valid_from* / valid_to | Masa berlaku posisi di hierarki | 2026-11-01 / — |
| status* | ACTIVE / INACTIVE | ACTIVE |

### 3.9 Penugasan PT–Project (CFG-Q02)

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* | Kode PT | PT-C1b |
| project_code* | Kode project (unit_type PROJECT) | PRJ-C1 |
| valid_from* | Tanggal project mulai untuk PT ini | 2026-11-01 |
| valid_to | Tanggal selesai; posting setelahnya ditolak (ACC-VAL-033) | — |
| status* | ACTIVE / ENDED | ACTIVE |

### 3.10 Rekening bank per PT (CFG-Q03, CFG-Q06)

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* | PT pemilik rekening | PT-C1b |
| bank_name* | | BCA |
| account_no* | Nomor rekening | 128-00-31722 |
| currency* | ISO 4217 | IDR |
| gl_account_code* | Akun GL bank khusus rekening ini (`1112.nn`, COA grup); tidak boleh dipakai rekening atau PT lain (CFG-D08) | 1112.01 |
| project_codes* | Project yang boleh memakai rekening; harus ditugaskan ke PT ini (R-BANK-02) | PRJ-C1, PRJ-E2 |
| default_project_code | Opsional; dipakai untuk mutasi tanpa project (CFG-Q06) | — |
| warning_threshold | Opsional; menimpa CFG-P04 untuk rekening ini | — |
| statement_format* | CSV-<BANK> / MT940 / API (CFG-Q05) | CSV-BCA |
| status* | ACTIVE / INACTIVE | ACTIVE |

### 3.11 Template jurnal (CFG-Q08)

**Header:**

| Kolom | Keterangan | Contoh |
|---|---|---|
| template_code* | Unik per tenant | TPL-ICT-01 |
| template_name* | | Mutasi kas antar-PT |
| company_code | PT pemilik template; kosong = berlaku untuk semua PT | PT-A1 |
| voucher_type* | Tipe voucher hasil template | JOURNAL |
| status* | ACTIVE / INACTIVE | ACTIVE |

**Baris:**

| Kolom | Keterangan | Contoh |
|---|---|---|
| template_code* | | TPL-ICT-01 |
| line_no* | Urutan | 1 |
| account_code* | Akun di PT pencatat | 1130 |
| project_code | Project default | PRJ-A1 |
| side* | DEBIT / CREDIT | DEBIT |
| default_amount / ratio | Salah satu; rasio dalam persen untuk alokasi | — / 100 |
| counterparty_company_code | Wajib bila akun 1130/2140 (BR-023) | PT-B1a |
| counterparty_account_code | Akun di sisi PT lawan untuk voucher pasangan | 1112.03 |
| counterparty_project_code | Project di sisi PT lawan | PRJ-B1 |

Template hanya mengisi draft voucher; validasi posting tetap berlaku penuh (seimbang per PT dan per project, ACC-VAL-039). Jurnal berulang terjadwal tetap di luar cakupan fase ini (GAP-03, P2).

### 3.12–3.23 Template master data modul operasional (CSV, SCR-57)

Semua template diimpor lewat **Master Data Import (SCR-57)** dengan mode uji (validasi tanpa simpan), laporan error per baris, dan simpan semua-atau-tidak per berkas (FR-MD-005). Urutan impor mengikuti §4.5 (DOC-19 §9). Kode master unik di tenant (OPS-VAL-001); master tingkat grup memakai kolom `allowed_company_codes` (kosong = semua PT, D-OPS-01). Nama kolom mengikuti ERD DOC-20; kolom FK diisi **kode**, bukan uuid.

#### 3.12 UOM dan konversi (DOC-19 urutan 1)

| Kolom | Keterangan | Contoh |
|---|---|---|
| uom_code* | Unik | BTL |
| uom_name* | | Botol |
| uom_category_code | Konversi hanya dalam kategori sama (OPS-VAL-004); daftar kategori di DOC-19 §4.3 | JUMLAH |
| must_be_whole_number* | Y / N | Y |
| from_uom_code / to_uom_code / conversion_factor | Baris konversi global; faktor > 0 | DUS / BTL / 24 |

#### 3.13 Pohon master: Item Group, Customer/Supplier Group, Territory, Warehouse Type, Stock Entry Type (urutan 2)

| Kolom | Keterangan | Contoh |
|---|---|---|
| master_type* | ITEM_GROUP / BRAND / CUSTOMER_GROUP / SUPPLIER_GROUP / TERRITORY / WAREHOUSE_TYPE / STOCK_ENTRY_TYPE | ITEM_GROUP |
| code* | Unik per jenis | MNM |
| name* | | Minuman |
| parent_code | Induk pohon; kosong = akar | SEMUA-BARANG |
| is_group* | Y = pengelompok (tidak dapat dipilih di dokumen, OPS-VAL-005) | N |
| payment_terms_template_code | Customer/Supplier Group | NET30 |
| default_group_account_code | Stock Entry Type: akun lawan default (kode COA grup, D-OPS-DM-06) | 5230 |
| purpose | Stock Entry Type: MATERIAL_RECEIPT / MATERIAL_ISSUE / MATERIAL_TRANSFER | MATERIAL_ISSUE |

#### 3.14 Warehouse per PT (urutan 3)

| Kolom | Keterangan | Contoh |
|---|---|---|
| warehouse_code* | Unik tenant; format `<kode PT>-<nama>` | C1A-UTAMA |
| warehouse_name* | | Gudang utama PT C1a |
| company_code* | PT pemilik; dikunci setelah ada mutasi | PT-C1a |
| parent_warehouse_code | Gudang grup PT yang sama | C1A-SEMUA |
| is_group* | Y / N; stok hanya di node daun | N |
| warehouse_type_code* | STORAGE / TRANSIT / DAMAGED / CONSIGNMENT / LOANABLE | STORAGE |
| stock_account_code | Kosong = default PT 1150 | 1150 |
| default_project_code | Opsional; harus ditugaskan ke PT (ACC-VAL-033) | PRJ-C1 |
| status* | ACTIVE / INACTIVE | ACTIVE |

Project yang boleh memakai gudang diturunkan otomatis dari penugasan PT–Project (MD-086); tidak diisi di template.

#### 3.15 Item dan Item Default (urutan 5)

**Item (grup):**

| Kolom | Keterangan | Contoh |
|---|---|---|
| item_code* | Unik grup; tidak dapat diubah setelah dipakai | MNM-0001 |
| item_name* | | Air mineral 600 ml |
| item_group_code* | Node daun | MNM |
| item_kind* | STOCK / NON_STOCK / FIXED_ASSET (dikunci setelah transaksi) | STOCK |
| is_sales_item* / is_purchase_item* | Y / N | Y / Y |
| stock_uom_code* | Dikunci setelah transaksi | BTL |
| purchase_uom_code / sales_uom_code | Wajib punya konversi ke UOM stok | DUS / BTL |
| item_uom_conversions | Daftar `uom:faktor` khusus barang | DUS:24 |
| valuation_method | Kosong = CFG-ST01 | MOVING_AVERAGE |
| has_batch_no / has_serial_no | Hanya STOCK | N / N |
| asset_category_code | Wajib bila FIXED_ASSET (OPS-VAL-008) | — |
| item_tax_template_code | Kosong = ikut Item Group | — |
| barcodes | Unik tenant (OPS-VAL-010) | 8991234567890 |
| allowed_company_codes | Kosong = semua PT | — |
| legacy_code | Kode sistem asal (mis. GFC `products`) untuk laporan dedup (FR-MD-007) | P-0012 |

**Item Default (satu baris per Item per PT):**

| Kolom | Keterangan | Contoh |
|---|---|---|
| item_code* | | MNM-0001 |
| company_code* | | PT-C1a |
| default_warehouse_code | Gudang milik PT yang sama | C1A-UTAMA |
| income_account_code | Default 4130 (barang) / 4110 (jasa) | 4130 |
| expense_account_code | STOCK: HPP 5120; NON_STOCK: beban (5210/5110) | 5120 |
| default_price_list_code / default_supplier_code / default_project_code | Opsional | JUAL-UMUM / — / PRJ-C1 |

#### 3.16 Customer (urutan 6)

| Kolom | Keterangan | Contoh |
|---|---|---|
| customer_code* | `CUST-.#####` | CUST-00045 |
| customer_name* | Peringatan duplikat nama/NPWP (OPS-VAL-011) | CV Sehat Bugar |
| customer_type* | COMPANY / INDIVIDUAL | COMPANY |
| customer_group_code* | Node daun | KORPORAT |
| territory_code | | JKT |
| tax_id / national_id | NPWP 16 digit / NIK; NITKU 22 digit di alamat pihak (standar DJP, diputuskan 16 Des 2026, OQ-OPS-11) | — |
| payment_terms_template_code / default_price_list_code | Kosong = dari Customer Group | NET30 / JUAL-UMUM |
| is_internal_customer / represents_company_code | Pelanggan yang mewakili PT lain (D-OPS-09) | N / — |
| receivable_account_code_per_company | Baris PARTY_ACCOUNT (`party_type` = CUSTOMER, kolom `customer_id`); kosong = 1120 | PT-C1a:1120 |
| credit_limit_per_company | CUSTOMER_CREDIT_LIMIT (P1); 0 = tanpa batas | PT-C1a:10000000 |
| allowed_company_codes, address, contact | | — |

#### 3.17 Supplier (urutan 6)

| Kolom | Keterangan | Contoh |
|---|---|---|
| supplier_code* | `SUP-.#####`; kode GFC dipertahankan bila unik | SUP-00007 |
| supplier_name* | Peringatan duplikat nama/NPWP | PT Alat Kebugaran |
| supplier_type* | COMPANY / INDIVIDUAL | COMPANY |
| supplier_group_code* | Node daun | PERALATAN |
| tax_id | NPWP 16 digit; NITKU 22 digit di alamat pihak (standar DJP, diputuskan 16 Des 2026, OQ-OPS-11) | — |
| payment_terms_template_code / default_price_list_code | Termin PO material tanpa DP (CFG-PU12) | NET30 / BELI-STD |
| bank_name / bank_account_no / account_holder | PARTY_BANK_ACCOUNT | BCA / 123-456 / PT Alat Kebugaran |
| payable_account_code_per_company | Baris PARTY_ACCOUNT (`party_type` = SUPPLIER, kolom `supplier_id`); kosong = 2110 | PT-A1:2110 |
| on_hold / hold_type | ALL / PURCHASE_ORDER / PAYMENT | N / — |
| is_internal_supplier / represents_company_code | | N / — |

#### 3.18 Price List dan Item Price (urutan 7)

| Kolom | Keterangan | Contoh |
|---|---|---|
| price_list_code* | | JUAL-UMUM |
| selling / buying* | Y / N | Y / N |
| currency* | IDR | IDR |
| item_code* / uom_code* / rate* | Rate ≥ 0 | MNM-0001 / BTL / 5000 |
| customer_code / supplier_code | Harga khusus pihak, opsional | — |
| valid_from* / valid_to | Tidak tumpang tindih (OPS-VAL-009) | 2026-12-01 / — |

#### 3.19 Saldo awal stok per gudang (urutan 8, Stock Reconciliation Opening)

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* | | PT-C1a |
| warehouse_code* | Gudang daun milik PT | C1A-UTAMA |
| project_code* | Project ditugaskan ke PT; bagian kunci saldo item + gudang + project | PRJ-C1 |
| item_code* | Item STOCK | MNM-0001 |
| qty* | ≥ 0, sesuai UOM stok | 120 |
| valuation_rate* | Nilai per unit pada tanggal cut-over | 3200 |
| batch_no / expiry_date | Wajib bila barang ber-batch | — |
| posting_date* | = CFG-M01 | 2026-12-31 |

Hasil persetujuan: D 1150 / K 3900 per project (FR-MD-006). Akun 1150 **tidak boleh** ada di template saldo awal GL §3.7 (BR-OPS-028).

#### Unit dan pembeli berjalan (urutan 9, DOC-25 K97)

Empat isian dimuat berurutan, setelah pelanggan (§3.16). Bahannya formulir Properti yang diisi paling lambat 26 Februari 2027. Semua nilai tanpa PPN kecuali disebut lain. Semua contoh karangan.

| No | Isian | Diisi | Diperiksa | Layar |
|---|---|---|---|---|
| 1 | §3.20 Tipe unit dan cara bayar | Properti dan Finance proyek | DBO, lewat persetujuan proyek (SCR-69) | SCR-57 |
| 2 | §3.21 Unit | Admin proyek | DBO, lewat persetujuan proyek (SCR-69) | SCR-57 |
| 3 | §3.22 Pembeli berjalan | Admin proyek | Finance Controller | SCR-14 |
| 4 | §3.23 Jadwal bayar | Admin proyek dan Accounting | Finance Controller | SCR-14 |

Nomor 3 dan 4 adalah dua lembar dalam satu berkas Excel per PT, supaya diajukan dan disetujui bersama.

#### 3.20 Tipe unit dan cara bayar

Satu baris per tipe per cara bayar. Baris dengan cara bayar kosong berarti tunai.

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* / project_code* | PT dan project | PT-C1a / PRJ-C1 |
| type_code* / type_name* | Unik per project | TIPE-36 / Tipe 36/72 |
| product_kind* | HOUSE / BOARDING / LAND / KIOSK / TOURISM / CEMETERY | HOUSE |
| land_area / building_area | m² | 72 / 36 |
| list_price* | Harga tunai | 285000000 |
| budget_cost | HPP anggaran. Kosong = tipe ini belum dapat dijual (OPS-VAL-078) | 200000000 |
| break_even_price / floor_price | Titik impas dan harga terendah tunai; kosong hanya diperingatkan | 221052632 / 262500000 |
| vat_treatment | COLLECTED / GOVERNMENT_BORNE / EXEMPT | COLLECTED |
| payment_terms_template_code | Cara bayar; kosong = tunai | CICIL-12 |
| price_addition | Kenaikan dari harga tunai, dalam rupiah | 15000000 |
| plan_floor_price | Kosong = harga terendah tunai + kenaikan | — |

`budget_cost`, `break_even_price`, `floor_price`, dan `plan_floor_price` hanya diterima dari pemegang `unit_floor_price.manage` (Finance proyek). Bila Admin yang mengunggah, kosongkan kolom itu; Finance proyek mengisinya di SCR-69.

#### 3.21 Unit

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* / stage_code* | PT dan tahap (sub-project) | PT-C1a / PRJ-C1-T1 |
| type_code* | Dari §3.20 | TIPE-36 |
| block_no* / unit_no* | Unik per tahap | A / 01 |
| land_area / building_area | Kosong = ikut tipe | — |
| price* | Harga tunai unit ini | 285000000 |
| condition* | Lihat tabel di bawah | TERJUAL |
| note | Alasan bila ditahan; tersimpan di berkas asli | — |

| Isi `condition` | Status di sistem | Setelah proyek disetujui DBO |
|---|---|---|
| RENCANA (siap dijual) | PLANNED | AVAILABLE |
| DITAHAN | HOLD | Tetap HOLD sampai diajukan lepas |
| TERJUAL (belum diserahkan) | HOLD | Tetap HOLD sampai pembelinya dimuat (§3.22) |
| DISERAHKAN | SOLD | Tidak berubah |

#### 3.22 Pembeli berjalan (lembar Pembeli)

Satu baris per unit yang terjual dan belum diserahkan.

| Kolom | Keterangan | Contoh |
|---|---|---|
| company_code* / project_code* | PT dan project | PT-C1a / PRJ-C1 |
| block_no* / unit_no* | Unit berkeadaan TERJUAL di §3.21 | A / 01 |
| customer_code* | Pembeli utama. **NIK tidak ditulis di sini** | CUST-00045 |
| co_customer_codes | Pembeli pendamping, dipisah titik koma | CUST-00046 |
| payment_terms_template_code | Cara bayar; kosong = tunai | CICIL-12 |
| price* / discount | Harga sesuai cara bayar, dan diskonnya | 300000000 / 0 |
| stage* | BOOKING / PPJB / LUNAS | PPJB |
| ppjb_number / ppjb_signed_at | Harus terisi bila PPJB atau LUNAS | (nomor) / 2027-01-10 |
| reserved_until | Batas masa booking; kosong = tidak lepas otomatis dan diberi tanda | — |
| vat_treatment | COLLECTED / GOVERNMENT_BORNE / EXEMPT; kosong = belum ditetapkan | GOVERNMENT_BORNE |

#### 3.23 Jadwal bayar (lembar Jadwal)

Satu baris per angsuran, termasuk yang sudah lunas.

| Kolom | Keterangan | Contoh |
|---|---|---|
| project_code* / block_no* / unit_no* | Sama dengan lembar Pembeli | PRJ-C1 / A / 01 |
| line_no* | Urutan angsuran | 1 |
| line_type* | KEEP / BOOKING / DP / INSTALLMENT / SETTLEMENT | DP |
| due_date* | Jatuh tempo | 2027-01-10 |
| payment_amount* / vat_amount | Tagihan tanpa PPN, dan PPN-nya | 60000000 / — |
| opening_paid_amount | Sudah dibayar sampai 31 Maret 2027, tanpa PPN | 60000000 |
| opening_paid_vat_amount | PPN yang sudah dibayar | — |

**Contoh:** harga Rp300.000.000, DP Rp60.000.000, dan 12 angsuran Rp20.000.000. Yang sudah dibayar DP dan satu angsuran, yaitu Rp80.000.000. Sisanya Rp220.000.000.

**Ditolak** (OPS-VAL-094) bila jumlah angsuran tidak sama dengan harga setelah diskon, yang dibayar melebihi tagihannya, satu unit punya dua pembeli aktif, atau PPJB tanpa nomor dan tanggal. Pembayaran yang lebih dicatat di angsuran berikutnya.

**Dicocokkan:** total yang sudah dibayar, tanpa PPN, dibandingkan dengan saldo 2121 (BOOKING) dan 2122 (PPJB dan LUNAS) per PT dan project. Selisihnya diperingatkan dan alasan wajib diisi (OPS-VAL-095).

**Tidak ditulis di lembar Pembeli:**

| Keadaan | Tempatnya |
|---|---|
| Sudah diserahkan dan lunas | Cukup §3.21, berkeadaan DISERAHKAN |
| Sudah diserahkan, belum lunas | §3.21 berkeadaan DISERAHKAN, dan sisanya sebagai piutang di §3.7A |
| Sudah batal, uang belum kembali | Diselesaikan sebelum 31 Maret. Sisanya masuk total 2121 atau 2122 di §3.7, dan daftar namanya disimpan Accounting |

Kuitansi lama tidak diunggah satu per satu; aslinya tetap di arsip.

## 4. Setup Guide

Setup terdiri atas dua bagian (D-ORG-05, `Struktur-Organisasi_DOC-13.md` §3.12):

- **Bagian A – setup grup**, dilakukan **sekali** untuk seluruh organisasi: user dan role, initial setup, struktur organisasi, parameter grup, COA grup, dimensi, dan template PT.
- **Bagian B – inisiasi PT**, dilakukan **setiap kali PT baru dilibatkan** di project: PT dibuat dari template grup, rekening didaftarkan, lalu ditugaskan ke project. PT yang sudah ada cukup ditambah penugasan project baru (langkah B6).
- **Bagian C – setup modul operasional** (§4.5), dilakukan setelah Bagian A dan B bila modul Sales/Purchase/Stock/Inventory dipakai: parameter CFG-SL/PU/ST, master data sesuai urutan DOC-19 §9, gudang per PT, saldo awal stok, dan role operasional.

### 4.1 Urutan dan dependensi

```mermaid
flowchart TD
    subgraph GA["Bagian A - setup grup, sekali"]
        A1["A1. User dan role, termasuk scope ORG_UNIT"] --> A2["A2. Initial setup presisi dan pembulatan"]
        A2 --> A3["A3. Struktur organisasi BU, Project, sub-project"]
        A2 --> A4["A4. Parameter grup CFG-P"]
        A2 --> A5["A5. COA grup"]
        A5 --> A6["A6. Accounting Dimension tambahan,<br/>project sudah bawaan"]
        A6 --> A6W{"Status PROVISIONED?"}
        A6W -- Tidak --> A6R["Periksa alasan FAILED, coba lagi"]
        A6R --> A6W
        A6W -- Ya --> A7["A7. Template PT grup"]
        A5 --> A7
        A4 --> A7
    end
    subgraph GB["Bagian B - per PT baru"]
        B1["B1. Inisiasi PT dari template"] --> B2["B2. Fiscal year dan periode"]
        B1 --> B3["B3. Cost Center dan akun round-off"]
        B1 --> B4["B4. Periksa tipe voucher, series, approval, checklist"]
        B1 --> B5["B5. Rekening bank PT"]
        B5 --> B6["B6. Penugasan PT ke project"]
        A3 --> B6
        B2 --> B7["B7. Aktivasi PT"]
        B3 --> B7
        B4 --> B7
        B6 --> B7
        B7 --> B8["B8. Saldo awal, bila ada"]
        B8 --> B9["B9. Verifikasi Trial Balance dan sign-off"]
        B9 --> B10["B10. PT siap bertransaksi untuk project"]
    end
    A7 --> B1
```

### 4.2 Bagian A – langkah setup grup (sekali)

| No | Langkah | Menu/Layar | Pelaksana | Input (CFG) | Verifikasi | Kode error yang mungkin muncul |
|---|---|---|---|---|---|---|
| A1 | Buat penugasan user ke role dan scope (TENANT, COMPANY, ORG_UNIT); tunjuk Finance Administrator dan Treasury Grup | Administration › Users & Roles (SCR-23) | TENANT_ADMIN | CFG-J01–J07, template §3.4 | Laporan "Hak akses per user" sesuai template; scope ORG_UNIT tampil benar | ACC-VAL-014 |
| A2 | Isi Setup Wizard dan **Selesaikan Setup** (berlaku untuk semua PT, AD-008) | Settings › Setup Wizard (SCR-01) | FIN_ADMIN | CFG-A01–A06 | Status setup COMPLETED | ACC-VAL-025 |
| A3 | Muat struktur Organisasi › BU › Project › sub-project | Settings › Organization Tree (SCR-27) | FIN_ADMIN | CFG-Q01, template §3.8 | Pohon sesuai template, tanpa siklus; masa berlaku terisi | ACC-VAL-040 |
| A4 | Isi parameter grup | Settings › Group Parameters (SCR-29) | FIN_ADMIN (departemen Finance); disetujui CONTROLLER | CFG-P01–P06, CFG-P08 | Nilai yang berbeda dari bawaan, terutama CFG-P08 = Ya, sudah berstatus disetujui (DOC-25 K93) dan tercatat di audit trail | ACC-VAL-013, ACC-VAL-014 |
| A5 | Muat COA grup | Settings › Chart of Accounts (SCR-04) | Tim implementasi | CFG-D01–D07, CFG-D10, template §3.1 | Akun khusus CFG-D07, akun Rekening antar-project, dan akun antar-perusahaan (`is_intercompany`) ada | ACC-VAL-019, ACC-VAL-020 |
| A6 | Definisikan Accounting Dimension tambahan, lalu tunggu PROVISIONED. `project` (master ORG_UNIT, wajib Neraca dan Laba Rugi) sudah tersedia sejak database tenant dibuat dan tidak dibuat di sini (DOC-06 §5.3.5) | Settings › Accounting Dimension (SCR-06) | FIN_ADMIN | CFG-F01–F09, template §3.3 | Status PROVISIONED; kolom project tampil di Voucher form | ACC-VAL-024 |
| A7 | Susun template PT grup | Company Setup from Template (SCR-34) | Finance Controller grup | CFG-Q07, CFG-B, CFG-G, CFG-H, CFG-I | Template lengkap dan disetujui | — |

### 4.3 Bagian B – inisiasi PT dan penugasan project (per PT)

| No | Langkah | Menu/Layar | Pelaksana | Input (CFG) | Verifikasi | Kode error yang mungkin muncul |
|---|---|---|---|---|---|---|
| B1 | Inisiasi PT baru dari template grup (Company DRAFT berisi COA grup, akun default per peran dan Cost Center default, kebijakan, tipe voucher, series, aturan approval, checklist) | Company Setup from Template (SCR-34) | FIN_ADMIN | CFG-B01–B03, CFG-Q07 | PT tampil berstatus DRAFT; penyimpangan dari template tercatat | ACC-VAL-019 |
| B2 | Buat fiscal year dan periode | Settings › Fiscal Year & Periods (SCR-03) | FIN_ADMIN | CFG-C01–C05 | Periode bulanan lengkap tanpa celah | ACC-VAL-002 |
| B3 | Buat Cost Center PT, isi akun/Cost Center round-off, dan periksa akun default serta Cost Center default hasil template (v0.8) | SCR-05, SCR-02, SCR-58 | FIN_ADMIN | CFG-E01–E04, CFG-B04–B05, CFG-B11–B12, §2.B.1 | Field round-off terisi akun posting aktif; tidak ada peran akun default wajib yang kosong | ACC-VAL-004, ACC-VAL-005, ACC-VAL-009, ACC-VAL-042, ACC-VAL-043 |
| B4 | Periksa tipe voucher, series, aturan approval, dan checklist hasil template; sesuaikan bila perlu | SCR-08, SCR-59, SCR-10 | FIN_ADMIN | CFG-G, CFG-H, CFG-I | Setiap tipe aktif punya series default; alur persetujuan tanpa celah nilai | ACC-VAL-018, ACC-VAL-027 |
| B5 | Daftarkan rekening bank PT beserta project pemakainya | Bank Account (SCR-30) | FIN_ADMIN (departemen Finance) | CFG-Q03, CFG-Q05, CFG-Q06, template §3.10 | Rekening terhubung ke akun GL bank; project terdaftar | ACC-VAL-035 |
| B6 | Tugaskan PT ke project (mulai tanggal project) | Company–Project Assignment (SCR-28) | FIN_ADMIN | CFG-Q02, template §3.9 | Project tampil di pemilih project voucher PT; filter dimensi diperbarui otomatis | ACC-VAL-033 |
| B7 | **Aktifkan** PT | Settings › Company (SCR-02) | FIN_ADMIN | — | Checklist aktivasi R-03.1 terpenuhi; status ACTIVE | ACC-VAL-017, ACC-VAL-018, ACC-VAL-032, ACC-VAL-042 |
| B8 | Bila PT sudah punya saldo: unggah, preview, ajukan, approve saldo awal per project | Accounting › Opening Balance Import (SCR-14) | FIN_ADMIN (impor), CONTROLLER (approve) | CFG-M01–M05, template §3.7 | Voucher OPENING POSTED, seimbang per project | ACC-VAL-006, ACC-VAL-013, ACC-VAL-034 |
| B9 | Jalankan Trial Balance, sign-off | Reports › Trial Balance (SCR-17) | CONTROLLER | CFG-M05 | Total debit = kredit; seimbang per project | — |
| B10 | Aktifkan akses user operasional PT dan integrasi (bila ada) | SCR-23, SCR-21 | TENANT_ADMIN, FIN_ADMIN | CFG-J03, CFG-K01–K07 | Checklist §6.1 lengkap | ACC-VAL-001, ACC-VAL-014 |

**PT yang sudah ada dan dilibatkan di project baru** cukup menjalankan B5 (bila rekening baru atau project ditambahkan ke rekening yang ada) dan B6. Saat project selesai, isi `valid_to` pada penugasan; PT tetap aktif dan dapat dipakai project lain (D-ORG-09).

### 4.4 Langkah setup baseline (rujukan rinci per Company)

Tabel berikut adalah urutan setup baseline v0.1 dan tetap dipakai sebagai rujukan rinci verifikasi per layar. Pemetaannya ke model struktur organisasi:

| Langkah baseline | Dikerjakan di |
|---|---|
| 1 User dan role, 2 Initial setup, 5 COA, 8 Accounting Dimension | Bagian A (A1, A2, A5, A6) |
| 9 Pengaturan dimensi per Company | Bagian B, otomatis dari template dan penugasan project (B1, B6) |
| 3 Company, 10 Series, 11 Approval, 12 Checklist | Bagian B, disalin dari template (B1, B4) |
| 4 Fiscal year, 6 Cost Center, 7 Round-off, 13 Integrasi, 14 Aktivasi, 15 Saldo awal, 16 Trial Balance, 17 Go-live | Bagian B (B2, B3, B10, B7, B8, B9, B10) |

| No | Langkah | Menu/Layar | Pelaksana | Input (CFG) | Verifikasi | Kode error yang mungkin muncul |
|---|---|---|---|---|---|---|
| 1 | Buat penugasan user ke role dan scope Company; tunjuk Finance Administrator | Administration › Users & Roles (SCR-23) | TENANT_ADMIN | CFG-J01–J06, template §3.4 | Ekspor laporan "Hak akses per user" sesuai template; FIN_ADMIN dapat login dan melihat menu Settings | ACC-VAL-014 |
| 2 | Isi Setup Wizard dan **Selesaikan Setup** | Settings › Setup Wizard (SCR-01) | FIN_ADMIN | CFG-A01–A06 | Status setup COMPLETED; ringkasan parameter sesuai workbook | ACC-VAL-025 (bila diulang setelah terkunci) |
| 3 | Buat Company berstatus DRAFT, isi kebijakan | Settings › Company (SCR-02) | FIN_ADMIN | CFG-B01–B03, B06–B10 | Company tampil di Company switcher user yang ditugaskan | ACC-VAL-019 |
| 4 | Buat fiscal year, **Buat Periode**, atur status periode lampau | Settings › Fiscal Year & Periods (SCR-03) | FIN_ADMIN (status CLOSED oleh CONTROLLER bila perlu) | CFG-C01–C05 | Periode bulanan lengkap tanpa celah; status sesuai CFG-C05 | ACC-VAL-002 |
| 5 | Muat COA sesuai template | Settings › Chart of Accounts (SCR-04) | FIN_ADMIN / tim implementasi | CFG-D01–D07, CFG-D10, template §3.1 | Jumlah akun = template; root type benar; akun khusus CFG-D07 ada | ACC-VAL-019, ACC-VAL-020 |
| 6 | Buat Cost Center | Settings › Cost Center (SCR-05) | FIN_ADMIN | CFG-E01–E04, template §3.2 | Hierarki sesuai template, tanpa siklus | ACC-VAL-019, ACC-VAL-020 |
| 7 | Isi akun dan Cost Center round-off pada Company | Settings › Company (SCR-02) | FIN_ADMIN | CFG-B04, B05 | Field terisi akun posting aktif | ACC-VAL-004, ACC-VAL-005, ACC-VAL-009 |
| 8 | Definisikan Accounting Dimension; tunggu status PROVISIONED | Settings › Accounting Dimension (SCR-06) | FIN_ADMIN | CFG-F01–F04, F08, F09, template §3.3 | Status PROVISIONED; kolom dimensi tampil di Voucher form | ACC-VAL-024 |
| 9 | Atur pengaturan per Company, nilai generik, dan Dimension Filter | SCR-06 (tab Pengaturan, Nilai), Settings › Dimension Filter (SCR-07) | FIN_ADMIN | CFG-F05–F07 | Voucher uji menampilkan kewajiban dimensi sesuai aturan | ACC-VAL-027 |
| 10 | Atur tipe voucher dan series default | Settings › Voucher Type & Numbering Series (SCR-08) | FIN_ADMIN | CFG-G01–G08, template §3.5 | Pratinjau nomor berikutnya sesuai pattern; setiap tipe aktif punya satu series default | ACC-VAL-018 |
| 11 | Periksa alur persetujuan bawaan, termasuk WFT-09–WFT-16 (DOC-25 K50), lalu ajukan sebagai satu paket (DOC-25 K73) | Settings › Workflow (SCR-59) | FIN_ADMIN mengajukan, CONTROLLER menyetujui | CFG-H01–H06, CFG-PU10, CFG-ST08, template §3.6 | Rentang nilai tidak berlubang; peringatan pemegang kosong sudah ditindaklanjuti | WF-VAL-006, WF-VAL-012, WF-VAL-014 |
| 12 | Aktifkan template checklist tutup buku | Settings › Closing Checklist Template (SCR-10) | FIN_ADMIN / CONTROLLER | CFG-I01–I15 | Item CL-01–CL-13 aktif (CL-09–CL-13 bila modul operasional dipakai) sesuai keputusan | — |
| 13 | Daftarkan source system, service account, dan tipe voucher yang diizinkan | Administration › Users & Roles (SCR-23); Integration › Integration Monitor (SCR-21) | TENANT_ADMIN, FIN_ADMIN | CFG-K01–K07 | Pesan uji dari modul operasional ERP berstatus POSTED atau error yang dapat ditindaklanjuti | ACC-VAL-001, ACC-VAL-014, ACC-VAL-026 |
| 14 | **Aktifkan** Company | Settings › Company (SCR-02) | FIN_ADMIN | — | Checklist aktivasi R-03.1 terpenuhi; status ACTIVE | ACC-VAL-017, ACC-VAL-018, ACC-VAL-032 |
| 15 | Unggah, preview, ajukan, dan approve saldo awal | Accounting › Opening Balance Import (SCR-14) | FIN_ADMIN (impor), CONTROLLER (approve) | CFG-M01–M05, template §3.7 | Preview tanpa error; voucher OPENING POSTED dengan nomor `OB/...` | ACC-VAL-003, ACC-VAL-006, ACC-VAL-011, ACC-VAL-013 |
| 16 | Jalankan Trial Balance per tanggal cut-over, bandingkan dengan sistem lama, sign-off | Reports › Trial Balance (SCR-17) | CONTROLLER, Finance Controller | CFG-M05 | Total debit = kredit; saldo per akun sama dengan laporan sistem lama; akun Saldo Awal Sementara nol atau selisihnya dijelaskan | — |
| 17 | Go-live: aktifkan akses user operasional dan integrasi | SCR-23 | TENANT_ADMIN | — | Checklist §6.1 lengkap | — |

### 4.5 Bagian C – setup modul operasional (Sales, Purchase, Stock, Inventory)

Dikerjakan setelah Bagian A selesai dan PT terkait sudah ACTIVE dengan penugasan project (Bagian B). Langkah C3–C10c mengikuti urutan migrasi DOC-19 §9; master grup (C3, C4, C6–C9) dimuat sekali, gudang (C5) dan saldo awal stok (C10) per PT. Setiap impor: mode uji → perbaiki error per baris → simpan (FR-MD-005).

| No | Langkah | Menu/Layar | Pelaksana | Input | Verifikasi | Kode error yang mungkin muncul |
|---|---|---|---|---|---|---|
| C1 | Pastikan COA PT memuat akun tambahan §2.D.1 (1111, 1150, 1160, 2150, 2155, 2160, 3900, 4130, 5120, 5230, 5240) | Settings › Chart of Accounts (SCR-04) | FIN_ADMIN | §2.D.1, CFG-Q07 | Akun aktif di setiap PT pemakai modul | ACC-VAL-004, ACC-VAL-005 |
| C2 | Isi parameter modul operasional | Operations Settings (SCR-56) | FIN_ADMIN (`ops_settings.manage`), disetujui CONTROLLER (`ops_settings.approve`) | Nilai grup dulu, lalu PT yang berbeda (§2.R); batas persetujuan CFG-PU07, CFG-PU10, dan CFG-ST08 lewat langkah 11 (SCR-59) | Nilai tersimpan, tercatat di audit trail | ACC-VAL-014 |
| C2a | Isi Jenis Biaya sebelum tagihan pertama tanpa PO: akun per PT, syarat, dan bukti beserta waktunya. Uang muka dan retensi kontraktor tetap nonaktif sampai TA-06 dijawab (DOC-25 K94, K96) | Expense Type (SCR-67) | FIN_ADMIN (`expense_type.manage`), disetujui CONTROLLER (`ops_settings.approve`) | Jawaban TA-09; daftar awalnya di Usulan Voucher Pengeluaran §5.2 | Setiap jenis aktif punya akun di semua PT pemakainya; tidak ada usulan yang masih menunggu | ACC-VAL-005, ACC-VAL-013 |
| C3 | Impor UOM, kategori, konversi global (DOC-19 urutan 1) | Item Group & UOM (SCR-41), Master Data Import (SCR-57) | ITEM_MANAGER | Template §3.12 | Mode uji tanpa error | OPS-VAL-001, OPS-VAL-004 |
| C4 | Impor pohon master: Item Group, Brand, Customer/Supplier Group, Territory, Warehouse Type, Stock Entry Type (urutan 2) | SCR-41, SCR-57 | ITEM_MANAGER, SALES/PURCHASE_MASTER_MANAGER, STOCK_MANAGER | Template §3.13 | Pohon tanpa siklus; node daun dapat dipilih | OPS-VAL-001, OPS-VAL-005 |
| C5 | Buat gudang per PT (urutan 3); lihat contoh di bawah | Warehouse (SCR-45) | STOCK_MANAGER PT | Template §3.14 | Gudang daun punya akun persediaan; project diizinkan = project yang ditugaskan ke PT | OPS-VAL-001, OPS-VAL-006, OPS-VAL-007 |
| C6 | Muat Payment Terms, Mode of Payment (akun per PT = rekening `1112.nn` PT sendiri), template pajak (urutan 4). Tarif pajak (CFG-P07, CFG-P09) diisi di SCR-58 dan disetujui sebelum template dimuat (DOC-25 K75) | SCR-57, SCR-58 | FIN_ADMIN | DOC-19 §4.11–§4.12 | Total porsi termin 100%; akun MoP milik PT | OPS-VAL-006, ACC-VAL-039 |
| C7 | Impor Item + Item Default + konversi + barcode (urutan 5); jalankan laporan duplikasi | Item (SCR-40), SCR-57 | ITEM_MANAGER; akun Item Default oleh FIN_ADMIN | Template §3.15; pemetaan GFC DOC-19 §9.1 | Tidak ada kode/nama ganda; barang STOCK punya akun persediaan; FIXED_ASSET punya Asset Category | OPS-VAL-003, OPS-VAL-008, OPS-VAL-010 |
| C8 | Impor Customer dan Supplier + alamat, kontak, rekening, Party Account (urutan 6) | Customer (SCR-42), Supplier (SCR-43), SCR-57 | SALES/PURCHASE_MASTER_MANAGER; Party Account oleh FIN_ADMIN | Template §3.16, §3.17 | Dedup NPWP selesai; akun piutang/utang bertipe benar | OPS-VAL-006, OPS-VAL-011, OPS-VAL-013 |
| C9 | Impor Price List + Item Price (urutan 7) | Price List & Item Price (SCR-44), SCR-57 | Price List: SALES/PURCHASE_MASTER_MANAGER; Item Price: ITEM_MANAGER (`item.manage`) | Template §3.18 | Tidak ada harga tumpang tindih | OPS-VAL-009 |
| C10 | Hitung fisik cut-over, impor saldo awal stok sebagai Stock Reconciliation Opening per gudang, ajukan, setujui (urutan 8) | Stock Reconciliation (SCR-54) | STOCK_USER/STOCK_MANAGER (input), ACCOUNTING_MANAGER (approve, OPS-SOD-05; DOC-24 WFT-07) | Template §3.19; CFG-M01 | Voucher D 1150 / K 3900 POSTED per project | OPS-VAL-015, OPS-VAL-028, ACC-VAL-034 |
| C10a | **Project properti:** impor tipe unit dan cara bayar, lalu daftar unit (urutan 9, DOC-25 K97). Unit yang sudah terjual ditulis TERJUAL supaya ditahan | Master Data Import (SCR-57), Project Sales Approval (SCR-69) | SALES_ADMIN (`project_sales.submit`); kolom biaya oleh PROJECT_FINANCE (`unit_floor_price.manage`) | Template §3.20, §3.21 | Jumlah unit per keadaan sama dengan daftar proyek | OPS-VAL-001, OPS-VAL-068 |
| C10b | **Project properti:** ajukan persetujuan proyek; DBO menyetujui | SCR-69, SCR-13 | SALES_ADMIN; BU_APPROVER | HPP per tipe sudah terisi | Unit RENCANA menjadi AVAILABLE; unit TERJUAL tetap HOLD | OPS-VAL-061 |
| C10c | **Project properti:** muat pembeli berjalan dan jadwal bayar per PT, sebelum uang pembeli pertama dicatat | Opening Balance Import (SCR-14) | FIN_ADMIN (`opening_balance.import`), disetujui CONTROLLER (`opening_balance.approve`) | Template §3.22, §3.23; pelanggan (C8) dan saldo 2121, 2122 sudah ada | Total uang pembeli = saldo 2121 dan 2122; tidak ada unit TERJUAL tanpa pembeli | OPS-VAL-065, OPS-VAL-094, OPS-VAL-095 |
| C11 | Rekonsiliasi: nilai persediaan vs GL 1150 per PT dan project; Trial Balance 3900 = 0 | Stock Reports & Valuation (SCR-55), Trial Balance (SCR-17) | CONTROLLER | RPT-OPS-03 | Selisih 0; 3900 nol di setiap PT dan project; sign-off | — |
| C12 | Berikan role operasional dan scope per PT; uji SoD | Administration › Users & Roles (SCR-23) | TENANT_ADMIN | CFG-J08, template §3.4 | OPS-SOD-01–07 menolak pembuat menyetujui sendiri | ACC-VAL-013, ACC-VAL-014 |

**Contoh setup gudang per PT (ISYKARIMAN):**

| warehouse_code | Nama | PT | Induk | Tipe | Akun | Project default | Catatan |
|---|---|---|---|---|---|---|---|
| C1A-SEMUA | Semua gudang PT C1a | PT-C1a | — | Grup (`is_group` = Y) | — | — | Tidak dapat dipilih di dokumen (OPS-VAL-005) |
| C1A-UTAMA | Gudang utama PT C1a | PT-C1a | C1A-SEMUA | STORAGE | 1150 | PRJ-C1 "Sub BU 2.1 - Project C1" | Juga boleh dipakai Project C2 (PT C1a ditugaskan ke C1 dan C2); saldo dipisah per project |
| C1A-RUSAK | Barang rusak PT C1a | PT-C1a | C1A-SEMUA | DAMAGED | 1150 | — | Tujuan retur barang rusak (FR-SL-012) |
| A1-SEMUA | Semua gudang PT A1 | PT-A1 | — | Grup | — | — | |
| A1-UTAMA | Gudang utama PT A1 | PT-A1 | A1-SEMUA | STORAGE | 1150 | PRJ-A1 "Project A1 (GYM)" | Gudang utama unit gym (pemetaan `clubs` GFC) |
| A1-PINJAMAN | Barang pinjaman PT A1 | PT-A1 | A1-SEMUA | LOANABLE (gudang khusus) | 1150 | PRJ-A1 | Handuk, kunci loker (OQ-OPS-08, FR-ST-014) |

Urutan saldo awal saat cut-over per PT: (1) impor saldo awal GL FD-13 **tanpa** akun 1150 dan akun yang dirinci per pihak (§3.7A); selisih nilai persediaan masuk sementara ke 3900; (2) Stock Reconciliation Opening D 1150 / K 3900; (3) Trial Balance memperlihatkan 3900 = 0 dan saldo 1150 = nilai buku stok per project. Untuk project properti ditambah (4) daftar biaya awal per unit, tanpa jurnal, totalnya dicocokkan dengan saldo awal 146x; dan (5) saldo per kontraktor (1161, 2110, 2156, 2165) dicocokkan dengan daftar kontrak berjalan (DOC-25 K46, K81); serta (6) pembeli berjalan dan jadwal bayarnya, tanpa jurnal, totalnya dicocokkan dengan saldo awal 2121 dan 2122 yang dimuat di tahap 1 (DOC-25 K97). Saldo awal rinci per pihak (§3.7A, DOC-25 K49) dimuat setelah langkah (1), sebelum 3900 diperiksa di langkah (3).

## 5. Contoh konfigurasi lingkungan UAT (dataset bersama)

> Dataset ini dipakai bersama oleh `UAT-Test-Scripts.md` dan `SOP-dan-Panduan-Pengguna_DOC-11.md`. Nama perusahaan bersifat fiktif. Jangan mengubah nilai tanpa memperbarui kedua dokumen tersebut.

### 5.1 Tenant dan Company

| Tenant | Database | Company | Nama | Singkatan | Mata uang |
|---|---|---|---|---|---|
| UAT-A | tenant_uata_db | CMP-A1 | PT Contoh Satu | CS1 | IDR |
| UAT-A | tenant_uata_db | CMP-A2 | PT Contoh Dua | CS2 | IDR |
| UAT-B | tenant_uatb_db | CMP-B1 | PT Contoh Bravo | CB1 | IDR |

Tenant UAT-B hanya dipakai untuk uji isolasi tenant.

### 5.2 User

| User | Tenant | Role | Scope Company |
|---|---|---|---|
| ua.tadmin | UAT-A | TENANT_ADMIN | Tenant |
| ua.finadmin | UAT-A | FIN_ADMIN | CMP-A1, CMP-A2 |
| ua.acc1 | UAT-A | ACCOUNTANT | CMP-A1 |
| ua.acc2 | UAT-A | ACCOUNTANT | CMP-A1 |
| ua.apr1 | UAT-A | APPROVER | CMP-A1 |
| ua.apr2 | UAT-A | APPROVER | CMP-A1 |
| ua.ctrl | UAT-A | CONTROLLER | CMP-A1 |
| ua.aud | UAT-A | AUDITOR | CMP-A1 |
| ua.acc.a2 | UAT-A | ACCOUNTANT | CMP-A2 saja |
| svc.sales | UAT-A | INTEGRATION_SERVICE | CMP-A1 |
| ub.acc1 | UAT-B | ACCOUNTANT | CMP-B1 |

### 5.3 Initial setup dan kebijakan

| Parameter | Nilai UAT |
|---|---|
| Presisi nominal (CFG-A01) | 2 |
| Metode pembulatan (CFG-A03) | HALF_UP |
| Toleransi (CFG-A04) | 0 |
| Batas round-off otomatis (CFG-A05) | 0,05 |
| Origin round-off (CFG-A06) | INTEGRATION, SYSTEM |
| Self-approval CMP-A1 (CFG-B06) | Tidak |
| Tutup berurutan (CFG-B09) | Ya |
| Akun / Cost Center round-off CMP-A1 | 5190 Selisih Pembulatan / CC-FIN |

### 5.4 Fiscal year dan periode

| Fiscal year | Rentang | Periode | Status |
|---|---|---|---|
| 2026 | 1 Jan 2026 – 31 Des 2026 | Bulanan, 2026-01 s.d. 2026-12 | 2026-01 s.d. 2026-10 CLOSED; 2026-11 dan 2026-12 OPEN |

### 5.5 Chart of Accounts CMP-A1

| Kode | Nama | Grup/Posting | Root type | Induk | Status |
|---|---|---|---|---|---|
| 1000 | Aset | Grup | ASSET | — | ACTIVE |
| 1100 | Aset Lancar | Grup | ASSET | 1000 | ACTIVE |
| 1110 | Kas | Posting | ASSET | 1100 | ACTIVE |
| 1120 | Bank | Posting | ASSET | 1100 | ACTIVE |
| 1130 | Piutang Usaha | Posting | ASSET | 1100 | ACTIVE |
| 1200 | Aset Tetap | Grup | ASSET | 1000 | ACTIVE |
| 1210 | Peralatan | Posting | ASSET | 1200 | ACTIVE |
| 2000 | Liabilitas | Grup | LIABILITY | — | ACTIVE |
| 2110 | Utang Usaha | Posting | LIABILITY | 2000 | ACTIVE |
| 2120 | Utang Gaji | Posting | LIABILITY | 2000 | ACTIVE |
| 3000 | Ekuitas | Grup | EQUITY | — | ACTIVE |
| 3110 | Modal Disetor | Posting | EQUITY | 3000 | ACTIVE |
| 3120 | Laba Ditahan | Posting | EQUITY | 3000 | ACTIVE |
| 3190 | Saldo Awal Sementara | Posting | EQUITY | 3000 | ACTIVE |
| 4000 | Pendapatan | Grup | INCOME | — | ACTIVE |
| 4110 | Pendapatan Penjualan | Posting | INCOME | 4000 | ACTIVE |
| 4190 | Pendapatan Lain | Posting | INCOME | 4000 | ACTIVE |
| 5000 | Beban | Grup | EXPENSE | — | ACTIVE |
| 5110 | Beban Gaji | Posting | EXPENSE | 5000 | ACTIVE |
| 5120 | Beban Sewa | Posting | EXPENSE | 5000 | ACTIVE |
| 5130 | Beban Listrik | Posting | EXPENSE | 5000 | ACTIVE |
| 5190 | Selisih Pembulatan | Posting | EXPENSE | 5000 | ACTIVE (akun round-off) |
| 5199 | Beban Lama | Posting | EXPENSE | 5000 | INACTIVE |

Akun Laba Rugi (4xxx, 5xxx) mewajibkan Cost Center (FDD-12); akun Neraca opsional.

Catatan v0.5: COA CMP-A1 adalah dataset UAT baseline dan sengaja tidak diubah agar skrip UAT tetap berlaku; kodenya berbeda dari COA tunggal grup §2.D.1 (mis. Saldo Awal Sementara 3190 vs 3900, round-off 5190 vs 5240). Skenario modul operasional memakai COA grup §2.D.1.

### 5.6 Cost Center CMP-A1

| Kode | Nama | Grup/Posting | Induk | Status |
|---|---|---|---|---|
| CC-HQ | Kantor Pusat | Grup | — | ACTIVE |
| CC-FIN | Finance | Posting | CC-HQ | ACTIVE (Cost Center round-off) |
| CC-SALES | Sales | Posting | CC-HQ | ACTIVE |
| CC-OPS | Operasional | Posting | CC-HQ | ACTIVE |
| CC-OLD | Cost Center Lama | Posting | CC-HQ | INACTIVE |

### 5.7 Accounting Dimension

| Label | Fieldname | Master referensi | Nilai |
|---|---|---|---|
| Project | `project` | ORG_UNIT tipe PROJECT (bawaan sistem) | PRJ-001 Implementasi ERP (aktif), PRJ-002 Renovasi Kantor (aktif), PRJ-009 Proyek Lama (nonaktif) |
| Branch | `branch` | Nilai Dimensi Generik | BR-JKT Jakarta, BR-SBY Surabaya, BR-MDN Medan (semua aktif) |

**Pengaturan CMP-A1:** Branch wajib untuk akun Laba Rugi; Project wajib untuk Neraca dan Laba Rugi (FR-042, tidak dapat dimatikan).

**Dimension Filter CMP-A1:**

| Filter | Akun | Dimensi | Mode | Nilai | Wajib |
|---|---|---|---|---|---|
| F-01 | 5120 Beban Sewa | branch | ALLOW | BR-JKT, BR-SBY | — |
| F-02 | 4110 Pendapatan Penjualan | project | — | — | Ya |

Konsekuensi: Beban Sewa dengan Branch BR-MDN ditolak (ACC-VAL-012); Pendapatan Penjualan tanpa Project ditolak (ACC-VAL-010).

### 5.8 Tipe voucher dan series CMP-A1

| Tipe | Pattern | Reset | Waktu nomor | Perlu approval | Auto-post setelah approval | Contoh nomor pertama |
|---|---|---|---|---|---|---|
| JOURNAL | `JV/{FY}/{#####}` | FISCAL_YEAR | ON_POST | Ya | Tidak | JV/2026/00001 |
| OPENING | `OB/{FY}/{###}` | FISCAL_YEAR | ON_POST | Ya (impor) | Ya | OB/2026/001 |
| REVERSAL | `RV/{FY}/{#####}` | FISCAL_YEAR | ON_POST | Ya | Tidak | RV/2026/00001 |
| SALES | `SJ/{FY}/{MM}/{####}` | MONTHLY | ON_POST | Tidak (auto-post, FDD-02) | — | SJ/2026/11/0001 |

### 5.9 Aturan approval CMP-A1

| Aturan | Tipe | Total debit | Step | Role | Prioritas |
|---|---|---|---|---|---|
| AR-01 | JOURNAL | < 50.000.000 | 1 | APPROVER | 10 |
| AR-02 | JOURNAL | ≥ 50.000.000 | 1 dan 2 (user berbeda, SOD-02) | APPROVER, lalu CONTROLLER | 10 |
| AR-03 | REVERSAL | Semua | 1 | APPROVER | 10 |

SALES tidak memerlukan approval dan diposting otomatis.

### 5.10 Integrasi

| Source system | Service account | Scope | Tipe voucher yang diizinkan |
|---|---|---|---|
| SALES | svc.sales | CMP-A1 | SALES |

### 5.11 Struktur organisasi (data contoh)

> **Data contoh** untuk skenario struktur organisasi berjenjang, mengikuti pola `Mockup-Organisasi-dan-Accounting.html`. Semua PT berada di tenant UAT-A. CMP-A1 dan CMP-A2 tetap dipakai untuk skenario baseline. Nama bersifat fiktif.
>
> Catatan v0.4: dataset §5.11–§5.14 tetap memakai struktur contoh lama agar skrip UAT yang sudah ada tetap berlaku, tetapi disesuaikan dengan D-ORG-16: tidak ada node Sub BU; project langsung di bawah BU dan pengelompokan lama hanya tercatat di nama project. Kode project (PRJ-C1, PRJ-C2, PRJ-E2) tidak berubah. Struktur ISYKARIMAN GROUP ada di §5.15. Penggantian dataset UAT ke struktur ISYKARIMAN **Perlu konfirmasi** bersama tim QA.

| Kode | Nama | Tipe | Induk |
|---|---|---|---|
| ORG | Nama Organisasi | ORG | — |
| BU2 | Bisnis Unit 2 | BU | ORG |
| PRJ-C1 | Sub BU 2.1 - Project C1 | PROJECT | BU2 |
| PRJ-C2 | Sub BU 2.2 - Project C2 | PROJECT | BU2 |
| BU3 | Bisnis Unit 3 | BU | ORG |
| PRJ-E2 | Sub BU 3.2 - Project E2 | PROJECT | BU3 |

### 5.12 PT dan penugasan PT–Project (data contoh)

| PT | Nama legal | Project yang diikuti | Keterangan |
|---|---|---|---|
| PT-C1a | PT C1a | PRJ-C1 | Satu project |
| PT-C1b | PT C1b | PRJ-C1, PRJ-C2, PRJ-E2 | Multi-project, **lintas BU** (BU2 dan BU3) |
| PT-B2a | PT B2a | PRJ-C2 | Satu project |
| PT-C3a | PT C3a | PRJ-E2 | Satu project |

Semua PT dibuat dari template PT grup (CFG-Q07) dan mulai berlaku 1 November 2026.

### 5.13 Rekening bank (data contoh)

| PT | Rekening | Project pemakai | Jenis |
|---|---|---|---|
| PT-C1b | BCA 128-00-31722 | PRJ-C1, PRJ-E2 | **Rekening bersama lintas BU** |
| PT-C1b | Mandiri 129-00-31731 | PRJ-C2 | Rekening satu project |
| PT-C1a | BNI 115-00-31383 | PRJ-C1 | Rekening satu project |
| PT-C3a | BRI 163-00-32400 | PRJ-E2 | Rekening satu project |

Skenario uji yang didukung: pemindahan dana PRJ-E2 → PRJ-C1 di rekening BCA tanpa mutasi bank (SOP-22), peringatan saldo project mendekati negatif (ACC-WARN-001), biaya administrasi di rekening koran tanpa jurnal dengan usulan alokasi pro-rata (SOP-21).

### 5.14 Parameter grup dan user struktur organisasi (data contoh)

| Parameter | Nilai UAT |
|---|---|
| CFG-P01 | `PREPARE` |
| CFG-P02 | Tidak |
| CFG-P03 | Tidak |
| CFG-P04 | Rp 100.000.000 |
| CFG-P05 | Tidak |
| CFG-P06 | Ya |
| CFG-P08 | Ya |

| User | Role | Scope |
|---|---|---|
| ug.treasury1 | GROUP_TREASURY | ORG_UNIT: ORG |
| ug.treasury2 | GROUP_TREASURY | ORG_UNIT: ORG (penanda tangan, untuk uji SOD-09) |
| ug.bu2 | BU_HEAD | ORG_UNIT: BU2 |
| ug.prje2 | PROJECT_FINANCE | ORG_UNIT: PRJ-E2 |
| ug.prjc1 | PROJECT_FINANCE | ORG_UNIT: PRJ-C1 |
| ug.prjc12 | PROJECT_FINANCE | ORG_UNIT: PRJ-C1 dan ORG_UNIT: PRJ-C2 (dua baris scope) |
| ug.finc1b | FIN_ADMIN, ACCOUNTANT | COMPANY: PT-C1b |
| ug.kasir.c1b | FINANCE_OFFICER | COMPANY: PT-C1b (pembuat Payment Entry) |

Hasil yang diharapkan: ug.bu2 melihat PRJ-C1 dan PRJ-C2 tetapi tidak melihat porsi PT-C1b di PRJ-E2; ug.prje2 hanya melihat PRJ-E2; ug.prjc12 melihat PRJ-C1 dan PRJ-C2 tetapi tidak melihat node BU2 maupun PRJ-E2; laporan BU2 menampilkan PRJ-C1 dan PRJ-C2 langsung di bawah BU2 tanpa subtotal Sub BU; ug.finc1b melihat seluruh buku PT-C1b; mutasi rekening BCA milik PRJ-E2 tampil tersamar bagi ug.prjc1.

### 5.15 Struktur ISYKARIMAN GROUP (contoh CFG-Q01 dan CFG-Q02, mockup v0.7)

> Mengikuti `Penyelarasan-Mockup_DOC-16.md` §4.1 versi 1.3, yang bersumber dari bagan struktur stakeholder (`reference/isykariman_org_structure_v2.png`) dan disederhanakan sesuai D-ORG-16 (5 Desember 2026). Gambar struktur terkini: `reference/isykariman_org_structure_v3.png`. Nama ganda yang tersisa diberi akhiran pembeda, dan akhiran ini dipertahankan (OQ-IKG-03, **Ditetapkan 7 Des 2026**). Project tanpa PT tetap dimuat dan tampil dengan tanda "belum ada PT" (OQ-IKG-04, terjawab).

| BU | Project | Sub-project | PT yang ditugaskan |
|---|---|---|---|
| BU 1 | Project A1 (GYM) | — | PT A1, PT B1a, PT B1b |
| BU 2 | Sub BU 2.1 - Project B1 | — | PT B1a, PT B1b |
| BU 2 | Sub BU 2.1 - Project C1 | — | PT B2a, PT C1a, PT C1b |
| BU 2 | Sub BU 2.1 - Project C2 | — | PT C1a, PT C1b, PT C1c |
| BU 3 | Sub BU 3.1 - Project E1 | — | PT C2a, PT C2b, PT C3a |
| BU 3 | Sub BU 3.2 - Project E2 | — | PT C3a, PT C3b, PT C3c, PT C3d |
| BU 4 | Sub BU 4.1 - Project G1 | Project D1, Project H2 (G1) | PT E1a, PT E1b |
| BU 4 | Sub BU 4.2 - Project H1 | — | — |
| BU 5 | Project E1 | Project H2 (E1), Project J1 | PT H2a, PT H2c |
| BU 6 | Sub BU 6.1/6.2 - Project K1 | Project K1.1, Project L1, Project K2 | — |
| BU 7 | Project M1 | Project M1.1, Project N1, Project M2.1 | — |
| BU 7 | Project M2 | — | — |

Aturan pemuatan:

- Tidak ada node Sub BU (D-ORG-16). Setiap project dimuat langsung di bawah BU (`unit_type` = `PROJECT`, `parent_code` = kode BU). Pengelompokan dari bagan stakeholder ditulis sebagai prefiks nama project dengan format `<Sub BU> - <Project>`; project yang di bagan langsung di bawah BU (A1, E1 di BU 5, M1, M2) tidak diberi prefiks. Laporan menampilkan Organisasi › BU › Project › sub-project tanpa subtotal kelompok; atribut `project_group` tidak dibuat (OQ-IKG-10, **Ditetapkan 7 Des 2026**).
- Kotak Sub BU kosong di bagan (4.3, 6.2 tanpa project tersendiri, 7.1) tidak dimuat karena tidak ada lagi node Sub BU.
- `Sub BU 3.1 - Project E1` (BU 3) dan `Project E1` (BU 5) dimuat sebagai **dua project dengan kode berbeda** (OQ-IKG-01, terjawab oleh bagan). Satu ORG_UNIT tidak boleh punya dua induk pada tanggal yang sama (DR-026).
- Project K1, yang di bagan bergaris ke Sub BU 6.1 dan 6.2, dimuat sekali langsung di BU 6 dengan nama `Sub BU 6.1/6.2 - Project K1`. OQ-IKG-07 **tertutup** oleh D-ORG-16.
- Kotak berlabel "Project" di tingkat 5 bagan dimuat sebagai sub-project tanpa PT (OQ-IKG-08, **Ditetapkan 7 Des 2026**). Sub-project tetap dipakai sesuai D-ORG-12 (OQ-IKG-11, **Ditetapkan 7 Des 2026**).
- Penugasan PT–Project bersifat **many-to-many** (A-ORG-05, dikonfirmasi stakeholder 3 Desember 2026; OQ-IKG-09). Satu baris CFG-Q02 per pasangan PT–Project. PT B1a dan PT B1b dipakai lintas BU (Project A1 di BU 1 dan Project B1 di BU 2). Rekening PT yang dipakai beberapa project mengikuti skema rekening bersama (D-ORG-02, R-BANK-01–06).
- PT ditugaskan ke sub-project bila sub-project tersebut sudah ada; bila belum, ke project induk (OQ-IKG-02, **Ditetapkan 7 Des 2026**). Laporan project induk mencakup sub-project-nya.
- Setiap rekening bank PT diberi akun `1112.nn` sendiri di buku PT pemilik (CFG-D08); contoh rekening yang dulu tercatat untuk dua PT dipecah per PT (koreksi K-05).

## 6. Kesiapan go-live dan tanda tangan

### 6.1 Kriteria siap go-live

**Disetujui pengguna** 28 Desember 2026 (DOC-25 K52). Pembagian tingkat per butir berstatus **Usulan** sampai ditinjau Finance Controller dan PM.

#### 6.1.1 Tingkat syarat

| Tingkat | Arti | Bila tidak terpenuhi |
|---|---|---|
| **A** | Wajib untuk semua | Go-live ditunda |
| **B** | Wajib per modul atau per PT | Hanya modul atau PT itu yang ditunda; yang lain tetap jalan |
| **C** | Boleh menyusul | Tetap jalan, dengan penanggung jawab dan tanggal selesai yang tertulis |

#### 6.1.2 Cacat kritis

Satu saja masih terbuka berarti UAT belum lulus:

1. Angka salah: jurnal tidak seimbang, saldo salah, atau pajak salah hitung.
2. Jurnal atau pembayaran tercatat ganda.
3. Data PT lain terlihat oleh orang yang tidak berhak.
4. Pekerjaan utama terhenti dan tidak ada cara lain untuk menyelesaikannya.

Cacat lain boleh terbuka bila sudah ada penanggung jawab dan tanggal perbaikannya.

#### 6.1.3 Daftar kesiapan

**Fondasi, Finance, dan Accounting**

| No | Tingkat | Item | Bukti | Status |
|---|---|---|---|---|
| 1 | A | Seluruh parameter workbook terisi; item **Perlu konfirmasi** sudah diputuskan atau diterima sebagai risiko | Workbook versi Disetujui | |
| 2 | A | Initial setup COMPLETED dan nilai sesuai CFG-A | Tangkapan layar SCR-01 | |
| 3 | B · PT | Seluruh Company ACTIVE | SCR-02 | |
| 4 | A | COA, Cost Center, dan dimensi dimuat sesuai template; dimensi PROVISIONED | Ekspor master | |
| 5 | B · PT | Series default ada untuk setiap tipe voucher aktif; pratinjau nomor benar | SCR-08 | |
| 6 | A | Alur persetujuan disetujui Finance Controller, tanpa celah nilai, dan setiap langkah wajib punya pemegang | SCR-59 | |
| 7 | A | Hak akses direview dan disetujui (tidak ada pelanggaran SoD) | Laporan "Hak akses per user" | |
| 8 | B · modul | Integrasi modul operasional ERP lulus uji kontrak dan idempotency | Hasil UAT-INT | |
| 9 | B · PT | Saldo awal POSTED dan Trial Balance cut-over di-sign-off | Laporan TB + berita acara | |
| 10 | A | UAT lulus: semua skenario wajib (P0) lulus dan **tidak ada cacat kritis yang terbuka** (§6.1.2) | Ringkasan hasil UAT | |
| 11 | A | SOP disosialisasikan dan pengguna kunci terlatih | Daftar hadir pelatihan | |
| 12 | A | Kontak dukungan dan prosedur eskalasi tersedia | SOP-16, SOP-19 | |
| 13 | A | Struktur organisasi dimuat dan penugasan PT–Project sesuai daftar project berjalan | Ekspor SCR-27, SCR-28 | |
| 14 | A | Parameter grup CFG-P01–P08 diisi dan disetujui | SCR-29 + audit trail | |
| 15 | B · PT | Semua rekening bank PT terdaftar dengan project pemakainya; impor rekening koran uji berhasil | SCR-30, SCR-31 | |
| 16 | B · PT | Rekonsiliasi bank uji ditandatangani di tingkat Organisasi (SOD-09 sesuai CFG-P03) | SCR-32 | |
| 17 | A | Uji akses berjenjang lulus: tidak ada data node atas atau node saudara yang terlihat | Hasil UAT akses scope ORG_UNIT | |
| 18 | A | COA tunggal grup (§2.D.1) disepakati di workshop; setiap rekening punya akun `1112.nn` sendiri | Ekspor SCR-04 + SCR-30 | |
| 19 | A | Uji jurnal antar-PT berpasangan lulus: voucher pasangan terbentuk, saling bertaut, dan pembatalan membalik keduanya | Hasil UAT FR-056 | |
| 20 | A (tarif PPN), C (template) | Template jurnal awal (CFG-Q08) dimuat dan diuji; nilai efektif tarif PPN (CFG-P07, default 11%) dan CFG-P09 diperiksa tim pajak dan sudah berstatus disetujui, dengan tanggal berlaku yang mencakup 1 April 2027 (DOC-25 K75) | SCR-36 + berita acara pajak | |
| 41 | B · PT | Status PKP dan tanggal mulainya sudah dibenarkan Finance Controller untuk PT itu, juga bila jawabannya "belum PKP". PT yang belum diisi terbaca "belum PKP", sehingga PPN-nya bisa salah catat (DOC-25 K92) | Daftar resmi PT + SCR-02 | |

**Procurement, Inventory, dan modul operasional**

| No | Tingkat | Item | Bukti | Status |
|---|---|---|---|---|
| 21 | B · modul | Parameter §2.R (CFG-PU01–PU13, CFG-ST01–ST08) diisi, dan yang dijaga disetujui Finance Controller; CFG-PU07, frekuensi CFG-ST05, dan CFG-ST08 sudah diputuskan | SCR-56, SCR-59 + audit trail | |
| 22 | B · modul | Master data tervalidasi: diimpor sesuai urutan §4.5 lewat mode uji tanpa error; laporan duplikasi kode/nama/NPWP sudah ditindaklanjuti; setiap Item STOCK punya akun persediaan dan setiap Item FIXED_ASSET punya Asset Category; disetujui pemilik master | Laporan impor SCR-57 + laporan duplikasi (FR-MD-007) | |
| 23 | B · modul | Gudang per PT dibuat (mis. `C1A-UTAMA`, `A1-UTAMA`, `A1-PINJAMAN`); gudang daun punya akun persediaan; project yang diizinkan sesuai penugasan PT–Project | Ekspor SCR-45 | |
| 24 | B · modul | Saldo awal stok masuk lewat Stock Reconciliation Opening per gudang dan disetujui; nilai buku stok **sama dengan saldo GL 1150** per PT dan project (selisih laporan nilai persediaan vs GL = 0) | SCR-54, RPT-OPS-03 (SCR-55) | |
| 25 | B · PT | Impor saldo awal GL (FD-13) tidak memuat akun 1150 (BR-OPS-028); akun **3900 Saldo awal sementara bernilai nol** setelah cut-over di setiap PT dan project (CL-05) | Trial Balance per PT + berita acara cut-over | |
| 26 | B · modul | Role operasional dan scope per PT diberikan (CFG-J08); uji OPS-SOD-01–07 lulus | Laporan "Hak akses per user" + hasil UAT | |
| 27 | B · modul | Uji end-to-end lulus: penjualan unit properti (DOC-25 K30), pembelian dengan Material Request dan approval, belanja langsung, mutasi dan opname stok; voucher POSTED otomatis tanpa approval voucher (BR-OPS-012), seimbang per project | Hasil UAT modul operasional. Penjualan unit: semua UAT-PROP bertanda **wajib** lulus (DOC-25 K54) | |
| 28 | B · modul | Saldo 2150 dan 2155 hasil uji cocok dengan laporan diterima belum ditagih (RPT-OPS-08) | Laporan RPT-OPS-08 vs GL | |

**Pemulihan dan alur persetujuan (ditambah 28 Des 2026)**

| No | Tingkat | Item | Bukti | Status |
|---|---|---|---|---|
| 29 | A | Backup dipulihkan ke lingkungan terpisah, dan saldonya sama dengan sebelum dipulihkan | Berita acara pemulihan | |
| 30 | A | Langkah kembali ke cara lama sudah dilatih, dengan petugas dan titik batalnya | Runbook cut-over + catatan latihan | |
| 31 | A | Alur persetujuan yang dipakai saat go-live lulus uji, termasuk pengganti saat penyetuju berhalangan (R-09.5). Alur milik modul yang ditunda tidak dihitung | Hasil UAT DOC-24 WFT | |
| 32 | B · PT | Rincian utang, piutang, retensi, dan uang muka vendor cocok dengan catatan lama per PT (§3.7A, DOC-25 K49). Kelebihan bayar pelanggan di 2123 cocok dengan daftar nama dari Accounting (DOC-25 K64) | Laporan umur utang dan piutang vs catatan lama | |

**Penjualan unit properti (ditambah 28 Des 2026)**

| No | Tingkat | Item | Bukti | Status |
|---|---|---|---|---|
| 33 | B · modul | Daftar unit setiap proyek yang berjualan lengkap: nomor, tipe, harga, dan status. Bahannya [formulir daftar unit](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/01-Keputusan-dan-Pertanyaan/Usulan-Sementara/03-Properti-DBO-Legal-Syariah.md), 26 Februari 2027 (DOC-25 K92), dimuat dengan templat §3.20 dan §3.21 (K97) | Laporan stok unit, disetujui DBO | |
| 34 | B · modul | Proyek yang sudah berjualan disetujui DBO di sistem (DOC-25 K36) | SCR-13 + log persetujuan | |
| 35 | B · modul | Total uang per pembeli, tanpa PPN, sama dengan saldo akun 2121 dan 2122 per PT dan project, atau selisihnya seluruhnya dijelaskan oleh daftar pembeli batal yang uangnya belum kembali (K97). Bahannya [formulir pembeli berjalan](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/01-Keputusan-dan-Pertanyaan/Usulan-Sementara/03-Properti-DBO-Legal-Syariah.md), 26 Februari 2027 (DOC-25 K92), dimuat dengan templat §3.22 dan §3.23 | Rekap pembeli vs Trial Balance | |
| 36 | B · modul | Biaya awal unit yang sedang dibangun dan posisi kontrak kontraktor sudah dimuat (DOC-25 K46). Bahannya [formulir unit yang sedang dibangun](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/01-Keputusan-dan-Pertanyaan/Usulan-Sementara/03-Properti-DBO-Legal-Syariah.md) dan [formulir kontrak kontraktor](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/DOC/01-Keputusan-dan-Pertanyaan/Usulan-Sementara/04-Pembelian-Kontraktor-Teknik.md), 26 Februari 2027 (DOC-25 K92) | Daftar A dan B, disetujui Controller | |

**Boleh menyusul**

| No | Tingkat | Item | Bukti | Status |
|---|---|---|---|---|
| 37 | C | Pembagian bahan yang dipakai ke unit (DOC-25 K44). Sistem mengingatkan yang belum dibagi | Daftar yang belum dibagi | |
| 38 | C | RAB tiap PT dan project diisi di SCR-74 dan disetujui DBO (DOC-25 K47, K72). Selama belum diisi, sisa dan peringatan RAB tidak dapat dihitung. Nilai SPK yang masih berjalan dicatat sebelum tagihan pertamanya (K66) | Daftar project tanpa RAB | |
| 39 | C | Laporan tambahan di luar yang dipakai untuk mencocokkan saldo dan tutup buku | Daftar tindak lanjut | |
| 40 | C | Perbaikan tampilan | Daftar tindak lanjut | |

#### 6.1.4 Yang berlaku bila modul atau PT ditunda

| Yang ditunda | Cara sementara |
|---|---|
| Satu PT | PT itu tetap di sistem lama dan masuk setelah saldonya cocok, per akhir bulan berikutnya (DOC-25 K65). Bila bertransaksi dengan PT yang sudah jalan, sisi PT yang ditunda dicatat manual, dan saldo antar-PT (1130, 2140) dicocokkan saat PT itu masuk |
| Procurement dan Inventory (ditunda bersama) | Permintaan, PO, dan stok tetap memakai cara lama. Tagihan vendor diinput Accounting langsung sebagai Purchase Invoice. Saldo persediaan dimuat ke akun **1151** per PT dan project, karena file saldo awal menolak 1150 (BR-OPS-028); pemakaiannya dijurnal per bulan dari rekap gudang. Saat modulnya masuk: opname pembuka D 1150 / K 3900, lalu D 3900 / K 1151, dan selisihnya ke 5230 (DOC-25 K91, menunggu Accounting) |
| Penjualan unit | Uang masuk dijurnal manual dengan nama pembeli dan nomor unit di keterangan (DOC-25 K24; [Property Modul 07](https://github.com/itdepartementisykariman/ERP_Architectures/blob/main/Property%20Modul/07-Bedah-Go-Live-Penjualan-Unit.md) §5) |

#### 6.1.5 Waktu keputusan

| Tanggal (2027) | Yang diputuskan |
|---|---|
| 5 Maret | Peringatan awal. Modul yang belum selesai dibangun mulai disiapkan cara sementaranya. Uji muat unit dan pembeli (1–5 Maret) selesai, dan harga per tipe sudah terisi |
| 19 Maret | Setelah perbaikan QA: modul dan PT yang ikut UAT |
| **25 Maret** | **Keputusan akhir:** jadi, jadi sebagian, atau tunda. 26 Maret libur, lalu akhir pekan |
| 29–31 Maret | Sistem dibuka. Data awal dimuat dalam mode uji lalu diperbaiki, dan operator dilatih. DBO menyetujui proyek yang sudah berjualan. Transaksi masih di catatan lama |
| **1 April** | Tahap 1 saldo awal, termasuk 2121 dan 2122, disetujui. Berkas pembeli berjalan disetujui sebelum uang pembeli pertama dicatat. Lalu transaksi pertama dicatat |
| 5 April | Batas kembali ke cara lama (**Usulan**) |
| 7 April | Tahap 2 saldo awal selesai, dan 3900 bernilai nol. PT yang belum selesai perlu persetujuan Finance Controller, dan pendampingannya ikut diperpanjang (DOC-25 K90) |

**Bukti untuk keputusan 25 Maret (Usulan).** Data awal yang sebenarnya baru dimuat setelah tanggal itu. Karena itu butir 24, 25, 32, 35, dan 36 dinilai dari latihan migrasi yang memakai saldo 28 Februari 2027, lalu diperiksa lagi setelah data sebenarnya dimuat (DOC-25 K65).

**Perlu keputusan PM:** latihan migrasi di WO dijadwalkan 25–26 Maret, sehingga tidak ada hari kerja untuk memperbaiki bila gagal. **Usulan:** latihan pertama dilakukan sebelum UAT selesai (24 Maret).

#### 6.1.6 Pengambil keputusan dan titik batal

| Bagian | Yang menilai (**Usulan**, DOC-25 TA-28) |
|---|---|
| Saldo awal dan kesiapan tiap PT | Finance Controller |
| Sistem, cacat, backup, dan jadwal | PM dan IT Manager |
| Penjualan unit | DBO tiap proyek |
| **Keputusan akhir** | Manajemen (nama **Perlu konfirmasi**) |

Bila pemutusnya belum ditunjuk sampai 25 Maret 2027, statusnya dianggap **tunda** (DOC-25 K92). Setiap orang di tabel ini punya pengganti, karena tanggalnya dekat libur panjang.

**Setelah go-live,** input dihentikan bila ada jurnal ganda, saldo tidak cocok, atau data PT lain terlihat. **Usulan:** kembali ke cara lama hanya mungkin sampai 5 April 2027, yaitu tiga hari kerja sejak transaksi pertama (DOC-25 K65). Setelah itu masalah diperbaiki di sistem. Transaksi yang sudah masuk dicatat ulang di cara lama dari daftar voucher.

### 6.2 Tanda tangan konfigurasi

| Peran | Nama | Tanda tangan | Tanggal |
|---|---|---|---|
| Finance Controller (klien) | Belum ditetapkan | | |
| Finance Administrator (klien) | Belum ditetapkan | | |
| Tenant Administrator (klien) | Belum ditetapkan | | |
| Functional Consultant | Belum ditetapkan | | |
| Solution Architect | Belum ditetapkan | | |
| Treasury Grup (dipegang Finance HO, DOC-25 K25) | Belum ditetapkan | | |

## 7. Asumsi dan isu terbuka

### 7.1 Asumsi

- Satu tenant per pelanggan; seluruh organisasi (semua PT) adalah satu tenant (D-ORG-09). Konfigurasi berlaku untuk seluruh PT kecuali dinyatakan per Company.
- PT adalah badan hukum dengan rekening bank dan pelaporan pajak sendiri; BU dan Project (termasuk sub-project) adalah unit manajemen (D-ORG-01). Tingkat Sub BU tidak dipakai (D-ORG-16).
- Transaksi antar-PT ditandai sejak awal, tanpa eliminasi di fase pertama (D-ORG-04, D-ORG-08). Satu voucher hanya untuk satu PT; sisi PT lawan dibuat otomatis sebagai voucher pasangan (D-ORG-15, FR-056).
- Single-currency per Company (CFG-A02 belum aktif dipakai).
- Akun login user sudah dibuat di aplikasi sebelum langkah 1.
- Master referensi dimensi (mis. project) sudah terisi di modul pemiliknya sebelum dimensi diuji.
- Modul operasional mengikuti keputusan D-OPS-01–D-OPS-10 (DOC-19, **Ditetapkan 7 Des 2026**). Sales Invoice, Purchase Invoice, dan Payment Entry milik modul Accounting (D-OPS-07).
- PT legal unit gym (GFC) ditulis dengan nama dummy **PT A1 (GYM)** di semua dokumen sampai data asli dimuat sesuai fasenya (arahan pengguna 31 Des 2026). Contoh project-nya "Project A1 (GYM)"; **Gym adalah BU tersendiri** (ditetapkan 12 Des 2026, OQ-FIN-02 ditutup); project Gym berikutnya berada di BU yang sama. Struktur contoh "BU 1 → Project A1 (GYM)" hanya data ilustrasi (A-OPS-02). Contoh gudang `A1-UTAMA` dan `A1-PINJAMAN` memakai nama contoh; kode gudang final mengikuti kode PT Gym yang asli saat setup.

### 7.2 Isu terbuka

| No | Isu | Parameter terdampak | Rujukan | Pemilik |
|---|---|---|---|---|
| 1 | ~~Batas round-off otomatis default~~ — **Ditutup (7 Des 2026, penerapan usulan)**: 1 unit terkecil × jumlah baris | CFG-A05 | RP-004 | Finance Controller |
| 2 | ~~Kebijakan backdating~~ — **Ditutup (7 Des 2026, penerapan usulan)**: izinkan dengan peringatan | CFG-B08 (Company) | Q-011 | Finance Controller |
| 3 | ~~Pola periode non-bulanan~~ — **Ditutup (16 Des 2026)**: default bulanan Jan–Des, wadah diatur Accounting | CFG-C03 | R-03.3 | Finance Controller |
| 4 | ~~Sumber dan governance COA~~ — **Ditutup**: COA grup seragam (D-ORG-09) | CFG-D01 | Q-009 | Finance Controller |
| 5 | Impor COA mandiri (fitur produk; sampai ada, COA dimuat tim implementasi) | CFG-D06 | GAP-08 | Product Owner |
| 6 | Daftar dimensi awal (standar sementara 16 Des 2026, DOC-25 A4) dan master yang boleh dirujuk (Cabang dan Unit Bisnis memakai ORG_UNIT, DOC-25 K27) | CFG-F01, CFG-F03 | Q-008, QD-009, GAP-06 | Finance + Data Owner |
| 7 | ~~Batas jumlah dimensi aktif~~ — **Ditutup (7 Des 2026, penerapan usulan)**: 15 | CFG-F08 | QD-013 | Solution Architect |
| 8 | ~~Nilai dimensi disimpan sebagai uuid atau kode~~ — **Ditutup (7 Des 2026, penerapan usulan)**: uuid | CFG-F09 | QD-012 | Solution Architect |
| 9 | ~~Auto-post setelah approval per tipe~~ — **Ditutup (7 Des 2026, penerapan usulan)**: JOURNAL Tidak, OPENING Ya, REVERSAL Tidak; dokumen operasional auto-post tanpa approval voucher (BR-OPS-012) | CFG-G02, CFG-G03 | FDD-01, BR-OPS-012 | Finance Controller |
| 10 | ~~Default pattern nomor per tipe voucher~~ — **Ditutup (7 Des 2026, penerapan usulan)**: pattern CFG-G04, seri dokumen operasional CFG-SL05/CFG-PU05 | CFG-G04 | QD-005, QD-OPS-11 | Finance Controller |
| 11 | ~~Series untuk reversal~~ — **Ditutup (7 Des 2026, penerapan usulan)**: series REVERSAL sendiri | CFG-G07 | QD-015 | Finance Controller |
| 12 | ~~Target hari tutup buku~~ — **Ditutup (7 Des 2026, penerapan usulan)**: H+5 | CFG-I09 (checklist) | SOP-17 | Finance Controller |
| 13 | Source system yang go-live dan batas tanggung jawab subledger (modul operasional DOC-18 memakai kontrak FD-17 in-process) | CFG-K01 | Q-005 | Product Owner |
| 14 | ~~Ambang notifikasi integrasi~~ — **Ditutup (7 Des 2026, penerapan usulan)** | CFG-K06 | FSD §7 | Operations |
| 15 | Kontrak data pembanding rekonsiliasi per modul | CFG-K07 | GAP-07 | Module Owners |
| 16 | ~~Batas waktu laporan interaktif~~ — **Ditutup (7 Des 2026, penerapan usulan)**: 30 detik | CFG-L04 | NFR-006 | Solution Architect |
| 17 | ~~Akun Saldo Awal Sementara dan cakupan migrasi histori~~ — **Ditutup (7 Des 2026, penerapan usulan)**: 3900, wajib nol setelah cut-over; saldo saja | CFG-M02, CFG-M04 | R-13.3, Q-016 | Finance Controller |
| 18 | Kanal email notifikasi | CFG-N04 | GAP-05 | Platform |
| 19 | Retensi lampiran | CFG-N05 | Q-014 | Legal |
| 20 | Kontak darurat dukungan platform. (~~Durasi sesi dukungan~~ — **Ditutup (7 Des 2026, penerapan usulan)**: 4 jam) | CFG-O04 (CFG-O01) | FD-20 | Security |
| 21 | ~~Jurnal penutup akhir tahun~~ — **Ditutup 17 Des 2026 (DOC-25 K12)**: dibuat otomatis, Controller memeriksa lalu memposting; rinciannya K78 (30 Des 2026), FR-066 | CFG-D07 | GAP-01 | Finance Controller |
| 22 | ~~Nilai batas peringatan saldo project~~ — **Ditutup (7 Des 2026, penerapan usulan)**: Rp 100 jt; nilai khusus per rekening opsional (template §3.10) | CFG-P04, template §3.10 | D-ORG-07, D-ORG-09 | Treasury Grup |
| 23 | ~~Pemegang permission `group_param.manage`~~ — **Diubah 17 Des 2026 (DOC-25 K8)**: departemen Finance, default `FIN_ADMIN` | CFG-J07, CFG-P | FR-052 | Finance Controller grup |
| 24 | ~~Aturan pencocokan otomatis rekening koran~~ — **Ditutup (7 Des 2026, penerapan usulan)**: nominal + tanggal ± 3 hari + referensi | CFG-Q04 | FR-046 | Treasury Grup |
| 25 | Format CSV rekening koran per bank yang dipakai | CFG-Q05 | D-ORG-09 | Treasury Grup + Solution Architect |
| 26 | Dasar alokasi biaya bersama project "Umum – PT x": persentase per project, diisi Finance, total 100%, dengan tanggal mulai berlaku. **Ditutup (17 Des 2026, DOC-25 K18)**; angkanya diisi Finance | CFG-Q06 | D-ORG-09, SOP-24 | Finance Controller grup |
| 27 | ~~Nama ganda yang tersisa (H2 di G1 dan E1)~~ — **Ditutup (7 Des 2026)**: akhiran pembeda dipertahankan (OQ-IKG-03). E1 dua project (OQ-IKG-01) dan K1 langsung di BU 6 (OQ-IKG-07) sudah tertutup sebelumnya | CFG-Q01, §5.15 | OQ-IKG-03, OQ-IKG-07, QD-017, QD-018 | Sponsor bisnis |
| 28 | ~~Kotak "Project" tingkat 5 dan penugasan PT ke sub-project~~ — **Ditutup (7 Des 2026)**: kotak "Project" tingkat 5 = sub-project tanpa PT (OQ-IKG-08); PT ditugaskan ke sub-project bila sudah ada (OQ-IKG-02). Daftar pasangan PT–Project tetap diisi sebagai data di template §3.9 | CFG-Q01, CFG-Q02 | OQ-IKG-02, OQ-IKG-08 | Sponsor bisnis + Finance Controller grup |
| 29 | ~~Tarif dan dasar pengenaan PPN faktur grup~~ — **Ditutup (7 Des 2026)**: parameter CFG-P07 default 11%; nilai efektif boleh diubah tim pajak tanpa perubahan sistem (OQ-IKG-05) | CFG-P07 | OQ-IKG-05 | Finance Controller grup + tim pajak |
| 30 | ~~Kepemilikan Sales Invoice, Purchase Invoice, dan Payment Entry~~ — **Ditutup (7 Des 2026)**: milik Accounting (D-OPS-07, OQ-IKG-06) | CFG-K01, CFG-G | OQ-IKG-06, QD-019, FD-33 | Product Owner |
| 31 | ~~Format kode `1112.nn`~~ — **Ditutup (16 Des 2026)**: induk + `.nn`. (~~Akun Round-off dan Saldo Awal Sementara~~ — **Ditutup (7 Des 2026)**: 5240 dan 3900 di §2.D.1) | CFG-D02, CFG-D07, §2.D.1 | D-ORG-13 | Finance Controller grup |
| 32 | ~~Subtotal per kelompok "Sub BU" di laporan~~ — **Ditutup (7 Des 2026)**: tanpa subtotal; `project_group` tidak dibuat (OQ-IKG-10) | CFG-Q01, template §3.8 | OQ-IKG-10, D-ORG-16 | Sponsor bisnis + Finance Controller grup |
| 33 | ~~Sub-project tetap dipakai~~ — **Ditutup (7 Des 2026)**: tetap dipakai (OQ-IKG-11, D-ORG-12) | CFG-Q01, §5.15 | OQ-IKG-11, D-ORG-16 | Sponsor bisnis |
| 34 | Ambang persetujuan SPK tingkat Dirut Grup (**Ditetapkan 15 Des 2026**: Rp 50.000.000 untuk SPK, nilai tepat naik ke Dirut; PO tidak lagi sampai Dirut) | CFG-PU07 | DOC-18 §7.1, DOC-26 | Kepala Procurement |
| 35 | Ambang selisih opname untuk eskalasi di atas Manager Accounting (wadah siap, nilai belum ada) | CFG-ST08 | DOC-18 §7.1 | Controller |
| 36 | Frekuensi opname per gudang (tidak ada nilai usulan) | CFG-ST05 | DOC-19 §3.6 | Kepala Gudang + Controller |
| 37 | ~~Format NPWP/NIK/NITKU pelanggan dan pemasok untuk Coretax~~ — **Ditutup (16 Des 2026)**: standar DJP | Template §3.16, §3.17 | OQ-OPS-11 | Tim pajak |
| 38 | ~~Keputusan modul operasional~~ — **Ditutup (7 Des 2026, penerapan usulan)**: OQ-OPS-01–10 dan OQ-OPS-12–22 sesuai usulan default DOC-18/DOC-19 (OQ-OPS-18: transfer antar-PT tanpa persetujuan PT tujuan, D-ORG-18); Purchase Receipt memakai penampung 2150, penerimaan aset 2155 (D-OPS-06); kunci saldo stok item + gudang + project (BR-OPS-004); saldo ringkasan diperbarui sinkron saat posting (QD-008, Solution Blueprint T6) | §2.D.1, §2.R, CFG-J08 | D-OPS-01–10, OQ-OPS, QD-008 | Finance Controller + Product Owner |
| 39 | Bentrok kode CFG-B dan CFG-I antara parameter Company/checklist (§2.B, §2.I) dan parameter modul operasional (§2.R). **Ditutup (7 Des 2026):** parameter operasional dinamai ulang menjadi CFG-SL/CFG-PU/CFG-ST di semua dokumen | §2.B, §2.I, §2.R | DOC-18 §7.1, DOC-19 §3.6 | System Analyst + Functional Consultant |
