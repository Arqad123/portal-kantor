# Intranet PT Maju Bersama — Portal Dokumen Kantor

Portal informasi internal (Node.js + Express) yang menautkan karyawan ke folder divisi di **Nextcloud**.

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
