# Urutan interaksi dan pemulihan

[Indeks](README.md) · [Matriks](13-Requirement-Traceability-Matrix.md) · [Status keputusan](README.md#status-keputusan)

**Pembacaan diagram** · Panah menunjukkan urutan logis. Setiap transaksi bisnis mengasumsikan resolusi tenant berhasil, kecuali ketika kegagalan itu sendiri digambarkan.

## Sesi dan pemilihan PT

```mermaid
sequenceDiagram
    actor U as Pengguna
    participant A as API dan IAM
    participant M as erp_master
    participant R as Resolver dan pool
    participant T as DB tenant
    U->>A: Masuk dari domain terdaftar
    A->>M: Cocokkan domain, tenant dan rute
    M-->>A: Identitas, status dan versi rute
    alt Keanggotaan gagal atau rute tidak sah
        A-->>U: Hentikan sebelum kueri bisnis
    else Aktif dan siap
        A->>R: Minta koneksi terbatas dengan secret_ref
        R->>T: Baca APP_USER dan penugasan
        T-->>A: Lingkup efektif
        A-->>U: PT yang boleh dipilih
        U->>A: Pilih PT dan project
        A->>T: Validasi ulang cakupan dan tanggal
        A-->>U: Konteks baru dan menu berizin
    end
```

**AL-01/03/05** · Pergantian PT membatalkan kueri dan cache sebelumnya. Pergantian tenant melalui IAM membentuk konteks baru. Respons lama tidak boleh tampil setelah pergantian. Uji TEN-01/02.

## Posting penerimaan dan replay

```mermaid
sequenceDiagram
    actor G as Gudang
    participant P as Purchase
    participant D as DB tenant
    participant K as Accounting
    G->>P: PR 6 dari 10, versi 3 dan kunci K
    P->>D: Periksa scope dan hasil K
    alt Hasil dengan hash sama tersedia
        D-->>P: Respons tersimpan versi 4
        P-->>G: ID yang sama, sisa PO 4
    else K sama dan hash berbeda
        P-->>G: 409 IDEMPOTENCY_CONFLICT
    else Perintah baru
        P->>D: BEGIN, kunci sumber, periode dan saldo
        P->>D: Periksa ulang versi, bukti, sisa dan hak
        alt Sisa atau versi tidak sesuai
            P->>D: ROLLBACK
            P-->>G: 422 jumlah atau 409 versi
        else Valid
            P->>D: Tulis PR, SLE dan saldo
            P->>K: Posting pada transaksi yang sama
            K->>D: Voucher, batch dan GL
            alt Posting gagal
                P->>D: ROLLBACK seluruh efek
                P-->>G: Perbaiki penyebab
            else Posting sah
                P->>D: Audit, hasil K, outbox dan COMMIT
                P-->>G: 200 POSTED versi 4
            end
        end
    end
```

**AL-24** · Purchase dan Accounting merupakan modul dalam satu proses. Bila respons putus sesudah commit, kirim ulang K yang sama. Hasil hanya dibaca setelah otorisasi. Jika izin sudah dicabut, hentikan sebelum replay. Uji QA-13, FIN-07 dan PU-REF-01.

## Persetujuan bertingkat

```mermaid
sequenceDiagram
    actor P as Pengaju
    participant S as Layanan pemilik
    participant A as Persetujuan
    actor V as Pemeriksa
    P->>S: Submit versi dokumen
    S->>A: Pilih satu aturan dan simpan snapshot
    A-->>V: Langkah sesuai peran dan scope
    V->>A: Keputusan, versi dan alasan
    A->>A: Kunci langkah dan cek SoD
    alt Aktor sama atau langkah sudah selesai
        A-->>V: Tolak atau kembalikan konflik
    else Ditolak atau dikembalikan
        A-->>S: Simpan alasan dan tutup langkah
        S-->>P: Tampilkan hasil tanpa posting
    else Masih ada tingkat
        A-->>V: Teruskan ke pemeriksa berikut yang sah
    else Keputusan terakhir
        A->>S: Izinkan perintah domain
        S->>S: Validasi akhir dan transaksi lokal
        S-->>P: Status, histori dan referensi
    end
```

**AL-06** · Wewenang memeriksa tidak memberi hak menulis ledger. Bila posting otomatis diizinkan dan gagal pada langkah terakhir, batalkan perubahan lokal dan pertahankan tugas agar dapat diselesaikan dengan aman. DOC-24 tetap usulan. Uji WF-REF-01–04.

## Dari pengiriman ke pelunasan

```mermaid
sequenceDiagram
    actor S as Sales
    participant G as Gudang
    participant A as Accounting
    participant D as DB tenant
    participant T as Treasury
    S->>G: SO 10 unit terkonfirmasi
    loop Kirim 4 lalu 6
        G->>D: Kunci sisa dan posting DN, stok, HPP
        D-->>G: Sisa terbaru
    end
    G-->>A: Baris DN yang belum ditagih
    A->>D: Terbitkan SI dan catat piutang
    A->>D: Alokasikan PE sesuai nilai terbuka
    alt Pembayaran parsial
        D-->>A: Sisa piutang untuk aging
    else Nilai tertutup
        D-->>A: Faktur lunas
    end
    T->>D: Cocokkan mutasi bank secara terpisah
    D-->>T: Kandidat, sisa atau pengecualian
```

**AL-13/14/30/31/34** · Setiap DN memiliki satu efek keluar. SI yang terkait tidak mengurangi stok lagi. Retur barang baik mengacu biaya sumber. Periksa SL-REF-01/03 dan QA-08.

## Callback dan hasil eksternal tidak pasti

```mermaid
sequenceDiagram
    participant X as Penyedia
    participant A as Adapter
    participant D as DB tenant
    participant W as Worker
    X->>A: Event dan tanda tangan
    A->>A: Verifikasi akun, waktu, isi dan rute
    alt Bukti tidak sah
        A-->>X: Tolak sebelum efek bisnis
    else Event sah
        A->>D: Simpan inbox unik atau ambil hasil lama
        A-->>X: Konfirmasi sesudah penyimpanan
        W->>W: Resolusi ulang dan cek hak
        W->>D: Klaim tugas dan periksa versi
        alt Nilai berbeda atau event usang
            W->>D: Tahan untuk rekonsiliasi
        else Valid dan belum diproses
            W->>D: Commit efek lokal dan outbox
            W->>X: Kirim aksi berizin dengan referensi unik
            alt Waktu habis
                W->>X: Periksa status referensi asal
                W->>D: Catat hasil atau eskalasi
            else Konfirmasi
                W->>D: Catat bukti dan status
            end
        end
    end
```

**Usulan AL-32/43** · Event duplikat yang sudah selesai tidak membuat tugas baru. Saat rute tenant ditangguhkan sesudah enqueue, worker berhenti sebelum kueri bisnis. Pembayaran, pencairan dan komunikasi memiliki otorisasi terpisah. Untuk payout, verifikasi ulang rekening sebelum pengiriman. Uji FIN-05/06.

---

**Acuan**  [02-alur-dan-aturan](../02-alur-dan-aturan.md) · [03-arsitektur-dan-data](../03-arsitektur-dan-data.md) · [04-kontrak-api](../04-kontrak-api.md) · [06-backlog-dan-qa](../06-backlog-dan-qa.md)

[Sebelumnya](06-Use-Case-Diagram.md) · [Berikutnya](08-Data-Flow-Diagram.md)
