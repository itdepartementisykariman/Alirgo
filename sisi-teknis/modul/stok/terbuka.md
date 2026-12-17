# Terbuka: Stok, opname, dan valuasi (M13, M16)

Semua yang belum pasti di modul ini. Butir yang harus dijawab Finance, Accounting, dan Kepala Gudang juga ditulis dengan bahasa bisnis di [keputusan.md](https://github.com/itdepartementisykariman/Alirgo/blob/amal-business-proses/sisi-bisnis/modul/stok/keputusan.md). Kolom **Default sementara** boleh dipakai agar pekerjaan tidak berhenti, asalkan mudah diubah. Saran dan default di bagian 2–4 adalah **usulan** dan belum disetujui.

Kunci saldo dan valuasi (item + gudang + project, BR-OPS-004) sudah diperiksa: DOC-09, DOC-10, DOC-12, DOC-17, DOC-18, DOC-19, dan DOC-20 seragam.

## 1. Keputusan yang memblokir

| No | Pertanyaan | Yang tertahan | Perlu sebelum | Pemilik |
|---|---|---|---|---|
| 1 | Persetujuan opname disimpan di mana: tabel persetujuan yang ada, atau modul workflow DOC-24? (OQ-WF-01, OQ-WF-02, DOC-12 §11.2). Saat ini tidak ada yang menampungnya: `DOCUMENT_APPROVAL` hanya untuk MR, PO, SO, PI, dan PE, tanpa langkah verifikasi (WF-GAP-11) | Verifikasi, persetujuan, dan posting opname, serta persetujuan Opening. Jangan membangun tabel `WORKFLOW_*` sebagai rancangan final | M16 | Product Owner + System Analyst + Engineering Lead |
| 2 | Berapa ambang selisih opname yang naik ke Controller atau Direksi? (TA-07a, CFG-ST08) | Hanya nilainya. Parameter boleh kosong, dan selama kosong cukup satu penyetuju (R-39.6) | M16 | Finance, Accounting |
| 3 | Seberapa sering opname per gudang? (CFG-ST05, DOC-10 §7.2 no. 36). Tidak ada nilai usulan di dokumen mana pun | Jadwal dan pengingat opname. Opname yang dibuat manual tidak tertahan | UAT | Kepala Gudang + Controller |

## 2. Ketergantungan antar-milestone

**4. Transfer antar-PT (FR-ST-007, P1) tercantum di M13, tetapi bahannya baru ada di M14 dan M15.** Transfer ini membentuk Delivery Note di PT asal (FD-35, M15) dan Purchase Receipt di PT tujuan (FD-36, M14), dengan jurnal lewat FD-30. FD-30 sendiri tidak tercantum di milestone mana pun di DOC-12 §9.

**Saran:** pindahkan FR-ST-007 ke setelah M14 dan M15, dan cantumkan FD-30 di milestone Voucher. **Default sementara:** M13 selesai tanpa transfer antar-PT. Stock Entry yang memilih gudang PT lain ditolak OPS-VAL-029.

**5. Pembagian M13 dan M16 tidak cocok dengan kriteria selesainya.** FD-40 ada di kedua milestone.

| Hal | Tercantum di | Padahal dibutuhkan |
|---|---|---|
| Cegah stok negatif (FR-ST-011) | M16 | Kriteria selesai M13: uji 50 pengeluaran paralel (NFR-OPS-01) |
| Kartu stok dan saldo stok (FR-IN-009) | M16 | AC-ST-002a di M13 |
| Nilai persediaan vs GL (FR-IN-008) | M16 | Kriteria selesai M13: Σ SLE = saldo GL |
| Repost (FR-IN-006) | M16 | Transaksi mundur tanggal sejak M13 |
| Saldo awal stok (FR-MD-006) | M16 | Stok untuk uji M13–M15 |
| HPP saat Delivery Note (FR-IN-003) | M13 | Delivery Note baru ada di M15 |

**Saran:** pindahkan FR-ST-011, FR-IN-008, dan FR-IN-009 ke M13. Uji FR-IN-003 di M15. **Default sementara:** sama dengan saran. Sebelum repost ada, tolak transaksi yang bertanggal sebelum mutasi terakhir pada kunci yang sama. Stok uji diisi lewat Penerimaan lain.

**6. Lima kebutuhan tidak tercantum di milestone mana pun di DOC-12 §9:** FR-ST-008 (P2), FR-ST-012 (P1), FR-ST-013 (P1), FR-ST-014 (P1), dan FR-ST-015 (P2).

**Saran:** FR-ST-014 di M13, karena hanya butuh tipe gudang. FR-ST-012 dan FR-ST-013 setelah M14, karena batch diisi saat penerimaan dan pesan ulang membentuk MR. FR-ST-008 dan FR-ST-015 setelah go-live. **Default sementara:** kolom batch dan serial di `STOCK_LEDGER_ENTRY` dibuat sejak M13, layarnya menyusul.

## 3. Pertentangan antar-dokumen

| No | Topik | Dokumen A | Dokumen B | Default sementara |
|---|---|---|---|---|
| 7 | Isi OPS-SOD-05 | DOC-09 §3.4 dan R-39.1: penghitung/pembuat tidak dapat **menyetujui** | DOC-18 §10.1 (16 Des 2026) dan DOC-24 WFT-07: juga tidak dapat **memverifikasi**; verifikator dan penyetuju harus orang berbeda | Versi DOC-18, karena lebih baru |
| 8 | Siapa membuat dokumen opname | FD-39 langkah 1 dan SOP-32 langkah 1: kepala gudang yang membuat | OPS-SOD-05 di DOC-18: pembuat tidak dapat memverifikasi, padahal verifikatornya kepala gudang. DOC-24 WFT-07: penghitung yang mengajukan | Larangan berlaku untuk orang yang mengisi qty hitung. Pembuat jadwal dicatat terpisah dan boleh memverifikasi |
| 9 | Penyetuju opname tingkat pertama | R-39.6 kalimat awal: `STOCK_MANAGER`. DOC-11 ringkasan peran: Staf / Kepala Gudang memegang "persetujuan opname" | DOC-25 A10 dan TA-07b, FR-ST-009, CFG-ST08, DOC-24 WFT-07, SOP-32 (16 Des 2026): **Manager Accounting** | `ACCOUNTING_MANAGER`. Dokumen lain sudah seragam |
| 10 | Qty sistem pembanding | FR-ST-009, FD-39 langkah 2, R-39.3, R-39.5: snapshot pada jam opname | DOC-20 `STOCK_RECONCILIATION_ITEM`: `current_qty` diambil saat posting | Simpan snapshot pada jam opname, hitung selisih dari sana |
| 11 | Letak alasan selisih | R-39.2 dan SOP-32 langkah 4: per baris | DOC-20: alasan dan akun selisih hanya di header `STOCK_RECONCILIATION` | Tambah alasan per baris. Akun mengikuti alasan baris |
| 12 | Status dokumen | DOC-20: `DRAFT`, `SUBMITTED`, `CANCELLED` | DOC-18 BR-OPS-026: ada "Menunggu Persetujuan", juga untuk Stock Entry. DOC-24 WFT-07 dan AC-ST-009c: Pending Verification, Pending Approval, Pending Level 2 Approval, Approved | Status dokumen sesuai DOC-20, status persetujuan disimpan terpisah (butir 1). Stock Entry tanpa persetujuan sampai OQ-WF-02 dijawab |
| 13 | Arti CFG-ST05 | DOC-10, DOC-18, DOC-19: frekuensi opname dan pembekuan per gudang saat opname | DR-OPS-018, DOC-12 §6.6 dan §10, DOC-17 §12: tanggal pembekuan stok sebagai batas transaksi mundur | Pembekuan per opname saja. Batas mundur memakai CFG-ST07 dan periode yang tertutup |
| 14 | Yang boleh diubah repost | R-40.6: repost tidak mengubah SLE nilai | DR-OPS-014, DR-OPS-018, D-OPS-DM-10: kolom turunan SLE ditulis ulang oleh job repost | Kolom fakta tetap, kolom turunan ditulis ulang. GL lama tidak diubah (BR-OPS-022) |
| 15 | Urutan akun persediaan | FR-IN-005 dan R-40.4: gudang → Item Group → PT | DOC-20 `ITEM_GROUP_DEFAULT.stock_account_id`: "override gudang" | Gudang dulu, sesuai FR-IN-005 dan DR-OPS-019 |
| 16 | Transfer dengan gudang asal = tujuan | OPS-VAL-029 (DOC-18 §9): ditolak | R-38.1, FR-ST-006, DR-OPS-034: boleh bila project berbeda | Ditolak hanya bila gudang **dan** project sama |
| 17 | Kunci idempotensi | Contoh di kriteria penerimaan FD-41: memakai nomor dokumen, `DN:DN/2026/00012:SUBMIT:1` | R-41.1 dan DR-OPS-020 (17 Des 2026): nama dokumen lengkap dan uuid | R-41.1 |
| 18 | Sifat `STOCK_VALUATION_LAYER` (FIFO, P1) | DOC-12 aturan emas 15: append-only | DOC-20 §4.8: "Bukan append-only", karena sisa qty berubah | DOC-20. Hanya sisa qty yang boleh berubah |

## 4. Yang belum ada di dokumen

| No | Yang kurang | Default sementara |
|---|---|---|
| 19 | `STOCK_RECONCILIATION` belum punya kolom untuk verifikator dan penyetuju (DOC-12 §11.3, DOC-25 §8), penghitung, gudang, jam snapshot, opsi pembekuan, dan hitung buta, padahal semuanya field utama di FD-39 | Tambah kolomnya. Verifikator dan penyetuju menunggu butir 1 |
| 20 | Repost yang mengenai periode tertutup:<br>• Koreksinya lewat penyesuaian di periode berjalan (R-40.7), tetapi tidak ada cara menutup permintaan yang Gagal, sedangkan CL-10 menahan tutup buku selama masih ada yang Gagal<br>• CL-10 tidak memeriksa repost Antre dan Berjalan, sedangkan DOC-17 §12 menyarankan tutup buku ditahan juga<br>• Tanggal voucher penyesuaian masih **Asumsi** (R-40.6) | Tambah aksi "Tandai sudah dikoreksi" dengan alasan dan rujukan voucher. CL-10 juga menolak Antre dan Berjalan. Tanggal voucher mengikuti dokumen terdampak |
| 21 | FR-ST-008 dan FR-ST-015 tidak punya kriteria uji di DOC-03. DOC-18 §6.4 punya masing-masing satu: barang di transit tampil di gudang transit PT asal; serial yang sudah terkirim ditolak OPS-VAL-030 | Pakai kriteria DOC-18. Keduanya P2 |
| 22 | Aturan yang masih **Asumsi**: transaksi setelah jam snapshot tanpa pembekuan (R-39.5), batas pemakaian Opening (R-39.8; SOP-32 hanya menyebut item dan gudang, tanpa project), dan voucher stok hanya dikoreksi dari dokumen sumber (R-41.9) | Ikuti asumsinya. Opening diperiksa per item + gudang + project |

## 5. Pilihan teknis

| Pilihan | Perlu sebelum | Sumber |
|---|---|---|
| Kunci idempotensi voucher penyesuaian repost: per dokumen dan `recalc_version`, atau `EVENT` tambahan di format R-41.1 | M16 | DOC-17 §6, DR-OPS-018 |

Bila sebuah butir sudah diputuskan, perbarui `spec.md` atau `data.md`, lalu hapus barisnya dari sini. Riwayatnya tersimpan di Git.
