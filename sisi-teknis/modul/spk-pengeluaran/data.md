# Data: SPK dan Voucher Pengeluaran (M17)

Belum ada tabel yang boleh dibuat. Tujuh entitas di bawah adalah rancangan awal untuk SPK, verifikasi vendor, dan Voucher Pengeluaran ([terbuka 1](terbuka.md#1-keputusan-yang-memblokir)). Modul ini memakai `MATERIAL_REQUEST` dan `PURCHASE_ORDER` dari [pembelian](../pembelian/data.md), `SUPPLIER` dari [master-data](../master-data/data.md), serta `PURCHASE_INVOICE` dan `PAYMENT_ENTRY` dari [faktur-pembayaran](../faktur-pembayaran/data.md).

Perhatikan saat menulis kolomnya: pembentuk jurnal antar-PT belum pasti ([terbuka 3](terbuka.md#1-keputusan-yang-memblokir)), uang muka SPK belum masuk `source_type` ([terbuka 19](terbuka.md#4-yang-belum-ada-di-dokumen)), master Jenis Biaya dan kolom nomor kontrak belum dimodelkan ([terbuka 7](terbuka.md#1-keputusan-yang-memblokir), [23](terbuka.md#4-yang-belum-ada-di-dokumen)), dan dua nomor FR di tabel bergeser ([terbuka 18](terbuka.md#3-pertentangan-antar-dokumen)).

Kolom audit standar (`created_at`, `created_by`, `updated_at`, `updated_by`, `row_version`) ada di semua tabel yang dapat diubah dan tidak digambar.

## Entitas usulan

Sumber: DOC-26 dan DOC-18 FR-PU-016–031. Status **Usulan**; nama, kardinalitas, dan atribut **Perlu konfirmasi** sebelum DDL. Entitas di bawah baru berupa relasi dan daftar atribut utama (belum ada blok atribut lengkap, PK, dan status) dan **belum boleh dibangun** (DOC-12 M17). Semua entitas akan memakai kolom standar (`company_id`, `project_id`, status dokumen, audit) sesuai §1.2; konteks tenant tetap dari schema, tanpa kolom tenant (MT-03).

```mermaid
erDiagram
    MATERIAL_REQUEST ||--o{ SERVICE_CONTRACT : "PR SPK"
    SUPPLIER ||--o{ VENDOR_VERIFICATION : diverifikasi
    SUPPLIER ||--o{ SERVICE_CONTRACT : kontraktor
    SERVICE_CONTRACT ||--o{ SERVICE_CONTRACT_ADDENDUM : diubah
    SERVICE_CONTRACT ||--o{ PROGRESS_OPNAME : termin
    SERVICE_CONTRACT ||--o| HANDOVER_CERTIFICATE : ditutup
    PROGRESS_OPNAME ||--o| PURCHASE_INVOICE : ditagih
    PURCHASE_INVOICE ||--o{ DISBURSEMENT_VOUCHER : diverifikasi
    DISBURSEMENT_VOUCHER ||--|{ DISBURSEMENT_VOUCHER_ALLOCATION : dialokasikan
    DISBURSEMENT_VOUCHER ||--o{ PAYMENT_ENTRY : dibayar
```

| Entitas | Arti | Atribut kunci (usulan) | Aturan |
|---|---|---|---|
| VENDOR_VERIFICATION | Hasil verifikasi vendor/kontraktor secara offline | `supplier_id`, `verified_by`, `verified_at`, `result`, lampiran | Wajib sebelum SPK (FR-PU-022) [⚠18](terbuka.md#3-pertentangan-antar-dokumen) [⚠22](terbuka.md#4-yang-belum-ada-di-dokumen) |
| SERVICE_CONTRACT | SPK jasa/kontraktor | `material_request_id`, `supplier_id`, `template_code`, `contract_value`, `scope`, `start_date`, `end_date`, `signed_scan_attachment_id`, `status` | Persetujuan Kepala Procurement + SPK_APPROVER; + GROUP_DIRECTOR bila `contract_value` ≥ CFG-PU07 (BR-OPS-033). Klausul mutlak tidak dapat diubah tanpa `spk.clause_override` [⚠4](terbuka.md#1-keputusan-yang-memblokir) [⚠17](terbuka.md#3-pertentangan-antar-dokumen) |
| SERVICE_CONTRACT_ADDENDUM | Perubahan nilai/waktu/lingkup SPK | `service_contract_id`, `addendum_no`, `value_delta`, `reason` | Mengikuti persetujuan SPK berdasarkan nilai baru |
| PROGRESS_OPNAME | Opname progres untuk termin | `service_contract_id`, `period`, `progress_pct`, `amount`, `qc_by`, `pm_by` | Disetujui QC dan PM; dasar tagihan termin (FR-PU-025) [⚠18](terbuka.md#3-pertentangan-antar-dokumen) |
| HANDOVER_CERTIFICATE | BAST penutup SPK | `service_contract_id`, `handover_date`, lampiran | SPK selesai setelah BAST |
| DISBURSEMENT_VOUCHER | Voucher Pengeluaran: dokumen internal Finance per tagihan | `source_type` (PI / belanja langsung / termin), `source_id`, `amount`, `acknowledged_by`, `verified_by`, `authorized_by`, `status` | Tiga langkah SoD (OPS-SOD-09). Voucher dengan satu PT tidak membentuk GL (Payment Entry yang membentuk GL). Untuk alokasi lintas PT, dokumen yang membentuk jurnal per PT dan pasangan antar-PT (otorisasi voucher atau Payment Entry) **Perlu konfirmasi** (DOC-12 §11); bila voucher yang memposting, entitas ini perlu kolom posting (`voucher_id`, `integration_message_id`, `posting_version`) [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| DISBURSEMENT_VOUCHER_ALLOCATION | Alokasi per unit/blok/PT | `disbursement_voucher_id`, `company_id`, `project_id`, `unit_code`, `amount` | Total alokasi = `amount`; alokasi lintas PT diizinkan sebagai pengecualian BR-OPS-001 (BR-OPS-031, diputuskan 16 Des 2026); jurnal per PT dan pasangan antar-PT dibentuk saat otorisasi; item STOCK tidak boleh dialokasikan ke PT lain (OPS-VAL-047, usulan) [⚠3](terbuka.md#1-keputusan-yang-memblokir) |
| Atribut usulan PURCHASE_ORDER | Status kirim dan nomor | `dispatch_status` (AT_VENDOR / DELIVERY / ON_SITE), `delivery_note_no` (SJ), nomor mengikuti PR (FR-PU-020) | Termin CBD/COD/TOP (CFG-PU12) [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |
| Atribut usulan PURCHASE_RECEIPT_ITEM | Material On-Site | foto ber-watermark (ATTACHMENT), `unit_code` alokasi Admin Logistik | Metode watermark **Perlu konfirmasi** [⚠10](terbuka.md#2-ketergantungan-antar-milestone) |

## Sumber

[DOC-20](../../acuan/erd/Model-Data-Operasional_DOC-20.md) §4 dan §5. Lihat bergambar: [ERD-Viewer](../../acuan/erd/ERD-Viewer.html).
