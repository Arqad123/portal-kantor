# Intranet PT Maju Bersama — Portal Dokumen Kantor

Portal informasi internal (Node.js + Express) yang menautkan karyawan ke folder divisi di **Nextcloud**.

## Login
Akun awal: **admin / admin123** (bisa membuka Panel Admin) dan **user / user123**.
Data pengguna dan log aktivitas disimpan di `DATA_DIR/db.json`. Panel Admin menampilkan aktivitas secara langsung (real-time).

## Kebutuhan
- Node.js 20 atau lebih baru
- Nextcloud dengan folder **HR**, **Keuangan**, dan **SOP HR**

## Menjalankan tanpa Docker
```
npm install
npm start
```
Portal berjalan di port **5000**. Endpoint cek kesehatan: `/health`.

## Tugas
Repository ini **belum memiliki Dockerfile** dan **konfigurasinya belum benar**.
