# Keamanan dan pemisahan tugas

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Wajib** · Isolasi [ADR-001](../../DOC/ADR-001_Database-per-Tenant.md). **Baseline dan usulan** · Matriks berikut menurunkan kontrol dari referensi. Pemberian hak aktual mengikuti [DOC-22](../../DOC/DOC-22_MAP_Menu-Features-Integration-Access.md) dan keputusan terbuka di [BRD](01-BRD.md#keputusan-produk).

## Keputusan akses

Izin efektif adalah irisan identitas aktif, tenant tervalidasi, kapabilitas paket bila berlaku, peran, aksi, penugasan bertanggal dan objek. Setiap kondisi yang tidak dapat dibuktikan menghentikan aksi. Memilih menu, mengetahui ID dan memiliki domain tidak memberi hak tambahan.

```mermaid
flowchart TD
    A["Sesi, job atau callback"] --> B{"Identitas tepercaya?"}
    B -->|Tidak| X["Tolak dan redaksi log"]
    B -->|Ya| C{"Tenant dan rute siap?"}
    C -->|Tidak| Y["Tahan akses bisnis"]
    C -->|Ya| D{"PT, project dan objek sah?"}
    D -->|Tidak| X
    D -->|Ya| E{"Izin aksi dan SoD lolos?"}
    E -->|Tidak| X
    E -->|Ya| F["Cek versi dan jalankan aksi"]
    F --> G["Audit dengan requestId"]
```

**Kontrol wajib ADR-001.** Role A tidak boleh CONNECT ke B atau `erp_master`. Koneksi kontrol terpisah dan hanya menyimpan referensi rahasia. Nonaktifkan pool lama saat rute, status atau kredensial berubah. Pisahkan namespace log, antrean, cache dan objek. Setiap pesan dan ekspor membawa identitas tenant. Pengunduh dan worker memeriksa kembali hak sumber saat digunakan. Periksa [TEN-01 sampai TEN-07](14-Testing-and-Acceptance-Criteria.md#isolasi-dan-pemulihan).

## Pemisahan tugas

| Proses | Yang dapat dilakukan | Batas otorisasi dan bukti |
| --- | --- | --- |
| Hak akses | Pemilik atau administrator berizin menetapkan penugasan dengan tanggal dan cakupan. | Cek kombinasi peran terlarang dan cabut sesi terkait. Audit sebelum dan sesudah, termasuk pemberi perubahan. |
| Voucher dan PO | Pembuat mengajukan. Pemeriksa memutuskan langkah yang ditugaskan. | Bandingkan pengaju, identitas asli dan pemberi delegasi. DBO berganti peran tetap ditolak. Satu orang tidak mengisi dua tingkat PO. |
| Penerimaan dan PI | Gudang mengonfirmasi fisik. Penginput memasukkan PI. Verifikator independen mencocokkan PO, PR dan PI. | Dilarang memverifikasi input sendiri. Simpan foto, versi dan selisih. Tahan pembayaran pemasok yang diblokir. |
| Payment Entry | ACCOUNTANT membuat dan mengajukan PE menurut DOC-22 F-04 sambil menunggu OQ-FIN-08. | GROUP_TREASURY merekonsiliasi. Pisahkan penyusun dan penanda tangan. FIN_ADMIN mengatur parameter, tanpa hak otomatis membayar. |
| Opname | Petugas menghitung tanpa saldo sistem. Reviewer memeriksa selisih. | Penghitung tidak menyetujui hasil. Tanggal potong, versi saldo dan alasan wajib terlacak. |
| Kasir dan Sales | Operasikan register atau dokumen di lokasi yang ditugaskan. | Cek baca biaya, margin, void, refund, cetak ulang dan ekspor secara terpisah, termasuk pada pencarian dan unduh. |
| Payout usulan | Pemohon memilih rekening PT. Verifikator independen memeriksa versi. | Perubahan rekening membatalkan verifikasi. Batasi persetujuan dan pengiriman. Periksa lagi sebelum memanggil penyedia. |
| HR dan portal usulan | HR dengan hak eksplisit melihat komponen gaji dan bukti. Pegawai melihat data sendiri. | Pisahkan akses slip, koreksi, presensi dan enrollment. Sediakan alternatif manual. Biometrik tertahan oleh D-03. |
| AI dan kanal usulan | Operator memilih koneksi dalam cakupannya. Pengambil keputusan menilai versi usulan. | Persetujuan terikat snapshot. Hak dicabut, target berubah atau waktu habis memblokir eksekusi. AI tidak menulis langsung ke ledger. |

## Pengamanan per jalur

| Jalur | Penerapan rancangan | Uji negatif |
| --- | --- | --- |
| Sesi web | IAM memetakan `identity_ref`. Usulan cookie `__Host-alirgo` dengan Secure, HttpOnly, Path=/ dan SameSite=Lax, hash sesi opaque di server, Argon2id untuk sandi, rotasi, batas laju, Origin dan CSRF. Verifikasi tambahan untuk perubahan identitas dan rekening. | Sesi lama setelah pencabutan, mutasi tanpa verifikasi dan perubahan PT saat permintaan berjalan. |
| API | Server menurunkan konteks. Periksa izin sebelum replay, kemudian versi dan transisi. Batasi field pada query dan hasil. | 401 sesi kosong, 403 aksi terlarang, 404 objek luar lingkup, 503 rute tak terbukti. Jangan bocorkan rincian DB. |
| Lampiran | Allowlist tipe dan ukuran, pemeriksaan isi, status scanning → ready atau rejected, objek privat dan URL singkat setelah izin diperiksa. | Akses saat pemindaian, tautan kedaluwarsa, job milik PT lain, hak dicabut sesudah ekspor. |
| Konektor | TLS, CSP untuk web, rahasia terenkripsi di server, OAuth state dan PKCE bila didukung. Validasi tujuan keluar, pengalihan, DNS, waktu dan ukuran. Cabut token saat disconnect. | Akun tidak cocok, tanda tangan raw body gagal, replay, event lama dan penerima opt-out. |
| Pelaporan | Filter PT, project, cabang dan izin kolom sebelum agregasi, hitung total dan ekspor. | Hilangkan filter dari URL. Cakupan efektif tetap sama. Bandingkan isi laporan dan berkas. |

## Dukungan berjangka dan audit

Tiket bantuan tidak membuka akses data. Minta persetujuan tenant dengan alasan, mode, objek, operator dan batas waktu. Simpan `SUPPORT_ACCESS_SESSION` serta audit platform. Periksa ulang pada setiap operasi dan hentikan saat dicabut. Cocokkan `PLATFORM_AUDIT_EVENT` dengan `AUDIT_EVENT` lokal melalui korelasi. Bila tenant belum diketahui, simpan hanya metadata penolakan di sisi platform.

Rekam aktor aktual, peran dan delegasi, objek, tindakan, waktu, versi, hasil, alasan serta perubahan teredaksi. Kecualikan sandi, token, isi slip dan data biometrik dari log biasa. Pisahkan retensi bukti audit, transaksi dan log operasi. Nilai retensi, akses operator dan persetujuan biometrik masih memerlukan D-03, D-07 dan D-08.

---

**Acuan**  [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [04-kontrak-api](../04-kontrak-api.md) · [05-desain-ui](../05-desain-ui.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](10-UI-UX-Architecture.md) · [Berikutnya](12-Deployment-Architecture.md)
