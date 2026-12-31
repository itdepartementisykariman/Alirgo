# Terbuka: Integrasi dan rekonsiliasi transaksi (M8)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance dan Manajemen juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/integrasi/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | **Q-005 dan CFG-K01: sistem sumber apa yang aktif saat go-live, dan apakah ada yang di luar ERP?** CFG-K01 berisi SALES, PROCUREMENT, INVENTORY, PAYROLL dengan status **Perlu konfirmasi**. Tiga yang pertama adalah modul ERP sendiri dan diposting in-process. Untuk SALES, saat go-live isinya Sales Invoice milik Accounting dan penjualan unit; Delivery Note dan penjualan umum menyusul (DOC-25 K35). PAYROLL tidak punya modul di ERP, karena penggajian di luar lingkup (DOC-06 §5.2.1). | Isi `SOURCE_SYSTEM`, dan apakah API luar, karantina, serta Coba Ulang perlu dibangun untuk go-live | M8 | Product Owner |
| 2 | **OQ-FIN-12: sistem Gym menyediakan API, atau hanya ekspor data?** Penjualan kounternya sudah ditetapkan masuk sebagai Sales Invoice ringkasan harian per gudang (OQ-OPS-20, 7 Des 2026), bukan sebagai jurnal lewat FD-17. Kontrak untuk cara itu belum dirancang. **Sejak 28 Des 2026 (DOC-25 K43)** stok gym tetap di sistem GFC sampai ringkasan itu siap, jadi butir ini tidak menahan go-live. Jadwal ringkasannya juga belum ada (KP-4). Penerimaan gym lainnya masih usulan (BREQ-033). | Kontrak untuk sumber luar pertama, dan pindahnya stok gym ke sistem grup | Sebelum stok gym dipindah | IT Gym |
| 3 | **GAP-07: data pembanding rekonsiliasi per modul apa saja?** Daftar dokumen, nilai yang dibandingkan, dan toleransinya belum disepakati. AC-036a juga hanya menyebut empat hasil, sedangkan FD-18 enam (tambah MISSING dan AMOUNT_MISMATCH). | SCR-22 dengan data nyata, dan CL-04 saat tutup buku | M8 untuk kontraknya, M13 untuk datanya | Pemilik modul operasional |

## 2. Ketergantungan antar-milestone

**4. Belum ada dokumen nyata yang bisa dipantau sampai M13.** M8 selesai lebih dulu, karena M12–M17 baru dimulai setelah M3 dan M8 stabil (DOC-12 §9).

Selama masa tunggu gym (DOC-25 K43), Accounting HO menjurnal rekap persediaan gym per bulan ke akun 1151, bukan 1150, dengan voucher biasa. Cara ini **Usulan** dan tidak memakai `INTEGRATION_MESSAGE`.

**Default sementara:** uji M8 dengan satu `SOURCE_SYSTEM` tiruan yang memanggil service FD-17. Uji ulang kriteria "MISSING/MISMATCH" di M13 dengan dokumen asli.

**5. Dua bagian memakai modul yang belum tentu siap.**

| Bagian | Butuh | Tersedia di |
|---|---|---|
| Status PENDING_APPROVAL dan REJECTED | Persetujuan voucher | M4. Memakai modul workflow ([ADR-007](../../keputusan/ADR-007_Model-Persetujuan.md), DOC-25 K5); tabel `WORKFLOW_*` sudah masuk ERD sejak 28 Des 2026 (K50), lihat [voucher](../voucher/data.md#persetujuan) |
| Jurnal Sales Invoice, Purchase Invoice, Payment Entry | FD-33 | Tidak punya milestone sendiri di DOC-12 §9. DOC-17 §10 mengusulkan dasarnya dibangun di Fase 4 |

**Default sementara:** uji M8 dengan tipe voucher tanpa persetujuan, yaitu default untuk tipe modul operasional (CFG-G02).

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Faktur dan Payment Entry lewat `INTEGRATION_MESSAGE` atau tidak | R-41.1 dan DOC-18 §8: semua dokumen bernilai lewat kontrak FD-17 | DOC-20 D-OPS-DM-02 (7 Des 2026): SI, PI, PE membentuk voucher in-process tanpa pesan. Hanya DN, PR, SE, SR yang lewat pesan | Catat semuanya di `INTEGRATION_MESSAGE`, supaya SCR-22 lengkap. Tabel SI, PI, dan PE di DOC-20 sudah punya `integration_message_id` |
| 8 | Kunci idempotensi voucher repost | Sudah seragam (17 Des 2026): format `<document_type>:<document_id>:<EVENT>:<posting_version>` dengan uuid (R-41.1, DR-OPS-020) | Belum ada jawaban: voucher repost memakai `(document, recalc_version)` (DR-OPS-018); penyatuannya **Perlu konfirmasi** (DOC-17 §6.1) | Untuk repost, pakai kunci DR-OPS-018 sampai penyatuannya dikonfirmasi |
| 9 | Tipe voucher dan kode sumber | CFG-K04: satu tipe voucher per sistem sumber. CFG-K01 dan `SOURCE_SYSTEM`: kodenya PROCUREMENT | Satu modul mengirim beberapa jenis dokumen, dan Cancel memakai tipe REVERSAL. FD-07 menulis PURCHASE | Izinkan daftar tipe per sumber, minimal tipe modulnya dan REVERSAL. Kode sumber mengikuti CFG-K01 |
| 10 | Atas nama siapa voucher dibuat | CFG-K02: satu service account per sistem sumber, dibatasi PT (CFG-K03) | FD-41: pembuat voucher adalah pengguna yang men-submit dokumen. Pengguna itu, misalnya staf gudang, tidak punya `voucher.post` yang diperiksa FD-10 langkah 2 | Modul ERP: `created_by` = pengguna, pemeriksaan `voucher.post` dilewati karena posting adalah proses sistem. Sumber luar: service account |
| 12 | Memperbaiki AMOUNT_MISMATCH | SOP-15: koreksi lewat SOP-08, yaitu reversal voucher | R-41.9: voucher dokumen operasional hanya dikoreksi lewat dokumen sumbernya (**Asumsi**) | Lewat dokumen sumber. SOP-08 hanya untuk sumber luar |
| 14 | Pesan yang menahan tutup buku | CL-02: RECEIVED, PENDING_APPROVAL, TECHNICAL_FAILURE | SOP-14 dan CFG-I02: pesan yang belum selesai atau gagal. VALIDATION_FAILED dan QUARANTINED tidak disebut di CL-02 | Tiga status di CL-02 menahan. Dua lainnya ditampilkan sebagai peringatan |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 16 | Aksi **Tandai Ditindaklanjuti** di SCR-21 tidak punya kolom untuk catatan, pelaku, dan waktunya. `follow_up_note` hanya ada di `RECONCILIATION_ITEM` | Tambah tiga kolom di `INTEGRATION_MESSAGE` |
| 17 | Pesan dengan PT atau sumber tidak dikenal harus disimpan sebagai QUARANTINED di database tenant (DOC-06 §5.6), tetapi `company_id` dan `source_system_id` adalah FK | Kedua kolom boleh kosong, ditambah kolom untuk kode mentah dari pengirim |
| 18 | Kunci baru setelah VALIDATION_FAILED (R-17.2) tidak dikaitkan ke pesan lama, sehingga pesan lama tetap terlihat belum selesai. Kapan `posting_version` naik juga hanya ditulis "naik saat repost GL" (DOC-20) | Tambah tautan ke pesan pengganti. Naikkan `posting_version` hanya saat repost |
| 19 | Layar untuk mendaftarkan sistem sumber. DOC-10 §4.4 menunjuk SCR-23 dan SCR-21, tetapi field-nya tidak dirancang. Tempat menyimpan CFG-K05 dan CFG-K06 juga belum ada | Isi lewat data seed. Jangan buat layar dulu |
| 20 | Angka batas: jumlah percobaan ulang (NFR-009 hanya menulis "terbatas") dan masa simpan payload (QD-010, Q-014) | Batas percobaan dari konfigurasi. Jangan hapus payload otomatis |
| 21 | Pemberitahuan ke sistem luar setelah voucher disetujui atau ditolak. Yang ada hanya cek status lewat `GET` | Sumber luar mengecek status sendiri |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
