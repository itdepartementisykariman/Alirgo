# Terbuka: Stok, opname, dan valuasi (M13, M16)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance, Accounting, dan Kepala Gudang juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/stok/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Kunci saldo dan valuasi (item + gudang + project, BR-OPS-004) sudah diperiksa: DOC-09, DOC-10, DOC-12, DOC-17, DOC-18, DOC-19, dan DOC-20 seragam.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 3 | Seberapa sering opname per gudang? (CFG-ST05, DOC-10 §7.2 no. 36). Tidak ada nilai usulan di dokumen mana pun | Jadwal dan pengingat opname. Opname yang dibuat manual tidak tertahan | UAT | Kepala Gudang + Controller |

### Sudah dijawab (17–31 Des 2026)

Jawabannya dicatat di DOC-25 §5.1 (kode K). Nomor lama dipertahankan agar rujukan tetap berlaku.

| No | Keputusan | Yang masih perlu dikerjakan |
|---|---|---|
| 1 | Persetujuan opname memakai modul workflow DOC-24, WFT-07 (K5). Tabel `WORKFLOW_*` sudah ada di DOC-06 §5.4A (K50). Stock Entry tidak memakai persetujuan (OQ-WF-02 ditutup, K50) | Kolom pemeriksa dan penyetuju di `STOCK_RECONCILIATION` (nomor 19) |
| 2 | Ambang selisih opname adalah isian CFG-ST08 (TA-07a, K17). Penyetuju tingkat duanya Finance Controller, tanpa Direksi (K77, K98) | Dikosongkan sampai opname pertama. Selama kosong, cukup satu penyetuju (R-39.6). Nilainya diubah di SCR-59 (K73) |
| 12 | Status dokumen sesuai DOC-20 (`DRAFT`, `SUBMITTED`, `CANCELLED`); status persetujuan disimpan di `workflow_state` (DR-OPS-055, K50) | Tidak ada. Stock Entry tidak punya status persetujuan |

## 2. Ketergantungan antar-milestone

**4. Transfer antar-PT (FR-ST-007, P1) tercantum di M13, tetapi bahannya baru ada di M14 dan M15.** M15 dibangun setelah go-live (DOC-25 K35), jadi transfer ini juga baru jalan setelah go-live. Uji lain yang memakai Delivery Note ikut mundur. Transfer ini membentuk Delivery Note di PT asal (FD-35, M15) dan Purchase Receipt di PT tujuan (FD-36, M14), dengan jurnal lewat FD-30. FD-30 sendiri tidak tercantum di milestone mana pun di DOC-12 §9.

**Saran:** pindahkan FR-ST-007 ke setelah M14 dan M15, dan cantumkan FD-30 di milestone Voucher. **Default sementara:** M13 selesai tanpa transfer antar-PT. Stock Entry yang memilih gudang PT lain ditolak OPS-VAL-029.

**5. Pembagian M13 dan M16 tidak cocok dengan kriteria selesainya.** FD-40 ada di kedua milestone.

| Hal | Tercantum di | Padahal dibutuhkan |
|---|---|---|
| Cegah stok negatif (FR-ST-011) | M16 | Kriteria selesai M13: uji 50 pengeluaran paralel (NFR-OPS-01) |
| Kartu stok dan saldo stok (FR-IN-009) | M16 | AC-ST-002a di M13 |
| Nilai persediaan vs GL (FR-IN-008) | M16 | Kriteria selesai M13: Σ SLE = saldo GL |
| Repost (FR-IN-006) | M16 | Transaksi mundur tanggal sejak M13 |
| Saldo awal stok (FR-MD-006) | M16 | Stok untuk uji M13–M15 |
| HPP saat Delivery Note (FR-IN-003) | M13 | Delivery Note baru ada di M15, setelah go-live |

**Saran:** pindahkan FR-ST-011, FR-IN-008, dan FR-IN-009 ke M13. Uji FR-IN-003 di M15. **Default sementara:** sama dengan saran. Sebelum repost ada, tolak transaksi yang bertanggal sebelum mutasi terakhir pada kunci yang sama. Stok uji diisi lewat Penerimaan lain.

**6. Lima kebutuhan tidak tercantum di milestone mana pun di DOC-12 §9:** FR-ST-008 (P2), FR-ST-012 (P1), FR-ST-013 (P1), FR-ST-014 (P1), dan FR-ST-015 (P2).

**Saran:** FR-ST-014 di M13, karena hanya butuh tipe gudang. FR-ST-012 dan FR-ST-013 setelah M14, karena batch diisi saat penerimaan dan pesan ulang membentuk MR. FR-ST-008 dan FR-ST-015 setelah go-live. **Default sementara:** kolom batch dan serial di `STOCK_LEDGER_ENTRY` dibuat sejak M13, layarnya menyusul.

**23. Pembagian bahan ke unit (FR-ST-016, P0) tidak tercantum di milestone mana pun.** Kebutuhannya dari DOC-25 K44. Bagian ini butuh Stock Entry (M13) dan daftar unit `PROPERTY_UNIT` ([penjualan-unit](../penjualan-unit/spec.md)). CL-13 di checklist tutup buku bergantung padanya, tetapi hanya memperingatkan.

**Saran:** kerjakan setelah M13 dan daftar unit ada. **Default sementara:** Stock Entry Pemakaian tetap bisa di-submit. Semua yang belum dibagi dihitung "belum dibagi", dan dapat dibagi menyusul.

**24. Stok gym menunggu ringkasan kasir harian** (DOC-25 K43, OQ-OPS-20, OQ-FIN-12). Sampai siap, stok gym tetap di sistem GFC, dan Accounting HO menjurnal rekap persediaannya per bulan ke akun 1151 (K91; cara rekapnya **Usulan**). **Default sementara:** jangan memuat saldo stok gym ke buku stok. Yang harus sama dengan buku stok hanya 1150, jadi 1151 tidak ikut pencocokan nilai stok vs GL.

## 3. Pertentangan antar-dokumen

Nomor yang tidak ada di tabel sudah dikoreksi di dokumen acuan pada 17 Des 2026 (DOC-14 §3.68).

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 8 | Kepala gudang yang membuat jadwal opname | Sudah seragam (17 Des 2026): penghitung tidak boleh memverifikasi atau menyetujui (DOC-25 A10, OPS-SOD-05) | Belum ada jawaban: bolehkah kepala gudang yang membuat jadwal (SOP-32) ikut memverifikasi. Di OPS-SOD-05 ditulis sebagai **Usulan** | Boleh, selama bukan ia yang mengisi qty hitung. Simpan pembuat jadwal dan penghitung terpisah |
| 11 | Letak alasan selisih | R-39.2 dan SOP-32 langkah 4: per baris | DOC-20: alasan dan akun selisih hanya di header `STOCK_RECONCILIATION` | Tambah alasan per baris. Akun mengikuti alasan baris |
| 14 | Yang boleh diubah repost | R-40.6: repost tidak mengubah SLE nilai | DR-OPS-014, DR-OPS-018, D-OPS-DM-10: kolom turunan SLE ditulis ulang oleh job repost | Kolom fakta tetap, kolom turunan ditulis ulang. GL lama tidak diubah (BR-OPS-022) |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 19 | `STOCK_RECONCILIATION` belum punya kolom untuk verifikator dan penyetuju (DOC-12 §11.3, DOC-25 §8), penghitung, gudang, jam snapshot, opsi pembekuan, dan hitung buta, padahal semuanya field utama di FD-39 | Tambah kolomnya. Verifikator dan penyetuju dapat dibaca dari `WORKFLOW_ACTION_LOG` (DR-OPS-055) sampai DOC-20 memutuskan perlu tidaknya kolom sendiri |
| 20 | Repost yang mengenai periode tertutup:<br>• Koreksinya lewat penyesuaian di periode berjalan (R-40.7), tetapi tidak ada cara menutup permintaan yang Gagal. CL-10 sekarang hanya memperingatkan (17 Des 2026), jadi tutup buku tidak tertahan, tetapi peringatannya tidak pernah hilang<br>• CL-10 tidak memeriksa repost Antre dan Berjalan, sedangkan DOC-17 §12 menyarankan tutup buku ditahan juga<br>• Tanggal voucher penyesuaian masih **Asumsi** (R-40.6) | Tambah aksi "Tandai sudah dikoreksi" dengan alasan dan rujukan voucher. CL-10 juga memperingatkan repost yang Antre dan Berjalan. Tanggal voucher mengikuti dokumen terdampak |
| 21 | FR-ST-008 dan FR-ST-015 tidak punya kriteria uji di DOC-03. DOC-18 §6.4 punya masing-masing satu: barang di transit tampil di gudang transit PT asal; serial yang sudah terkirim ditolak OPS-VAL-030 | Pakai kriteria DOC-18. Keduanya P2 |
| 22 | Aturan yang masih **Asumsi**: transaksi setelah jam snapshot tanpa pembekuan (R-39.5), batas pemakaian Opening (R-39.8; SOP-32 hanya menyebut item dan gudang, tanpa project), dan voucher stok hanya dikoreksi dari dokumen sumber (R-41.9) | Ikuti asumsinya. Opening diperiksa per item + gudang + project |
| 25 | Pemakaian proyek properti (DOC-25 K45, K98). Yang masih menunggu Accounting:<br>• kode akun persediaan tanah dan unit siap jual<br>• gaji pengawas lapangan dan biaya izin: persediaan bila hanya untuk satu proyek (**Usulan**) | Akun dibaca dari Stock Entry Type dan dari Jenis Biaya, tidak ditulis di kode. Pemindahan ke unit siap jual dijurnal manual sampai modul HPP ada |
| 26 | Bahan yang dipakai berulang (bekisting): berapa kali dipakai belum diketahui, dan belum ada tanda di master barang (DOC-25 K44) | Dibagi rata ke unit yang direncanakan memakainya. Pembagiannya dapat diubah dengan alasan |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Kunci idempotensi voucher penyesuaian repost: per dokumen dan `recalc_version`, atau `EVENT` tambahan di format R-41.1 | M16 | DOC-17 §6, DR-OPS-018 |
| Bentuk tabel `STOCK_ENTRY_ITEM_ALLOCATION`. Usulannya dipakai mulai sekarang; koreksi Tech Lead diterima sampai desain dikunci | 15 Januari 2027 | DOC-20 DR-OPS-049, DR-OPS-050; DOC-25 K98 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
