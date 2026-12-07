require('dotenv').config();
const express = require('express');
const os = require('os');

const app = express();
app.use(express.static(__dirname + '/public'));

const PORT = process.env.PORTAL_PORT || 5000;
const HOST = process.env.PORTAL_HOST || '0.0.0.0';
const NC = (process.env.NEXTCLOUD_URL || '').replace(/\/$/, '');
const PT = process.env.NAMA_PERUSAHAAN || 'PT Contoh';
const folder = f => `${NC}/index.php/apps/files/?dir=/${encodeURIComponent(f || '')}`;

const divisi = [
  { nama: 'Divisi HR', isi: 'Formulir cuti, data karyawan, rekrutmen', folder: process.env.FOLDER_HR, akses: 'Staf HR' },
  { nama: 'Divisi Keuangan', isi: 'Laporan bulanan, anggaran, klaim biaya', folder: process.env.FOLDER_KEUANGAN, akses: 'Staf Keuangan' },
  { nama: 'SOP HR (bersama)', isi: 'Prosedur kepegawaian untuk semua divisi', folder: process.env.FOLDER_SOP, akses: 'Semua divisi', ro: true },
];
const berita = [
  ['2 Des 2026', 'Kebijakan kerja hibrida diperpanjang', 'Karyawan WFH wajib mengakses dokumen melalui jaringan privat kantor.'],
  ['28 Nov 2026', 'Batas pengumpulan laporan Q4', 'Divisi Keuangan mengunggah laporan paling lambat tanggal 20 Desember.'],
  ['21 Nov 2026', 'Pembaruan SOP cuti tahunan', 'Silakan baca dokumen terbaru di folder SOP HR.'],
];

app.get('/', (req, res) => {
  const baris = divisi.map(d => `<tr><td><b>${d.nama}</b><br><span style="color:#666;font-size:12px">${d.isi}</span></td>
    <td>${d.akses} ${d.ro ? '<span class="lock">baca saja untuk divisi lain</span>' : ''}</td>
    <td><a href="${folder(d.folder)}" target="_blank">Buka folder</a></td></tr>`).join('');
  const news = berita.map(b => `<li><span class="d">${b[0]}</span><b>${b[1]}</b>${b[2]}</li>`).join('');
  res.send(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Intranet ${PT}</title><link rel="stylesheet" href="/style.css"></head><body>
    <div class="head"><div class="in"><div class="logo">${PT}<small>Intranet &amp; Pusat Dokumen</small></div>
    <div class="tabs"><a class="on" href="/">Beranda</a><a href="${NC}" target="_blank">Dokumen</a><a href="/health">Status</a></div></div></div>
    <div class="wrap"><div>
      <div class="box"><h3>Folder Divisi</h3><table><tr><th>Folder</th><th>Pemilik</th><th></th></tr>${baris}</table></div>
      <div class="box"><h3>Pengumuman</h3><ul class="news">${news}</ul></div></div>
    <div><div class="box"><h3>Akses Dokumen</h3><div class="bd">Masuk ke Nextcloud dengan akun divisi masing-masing.
      <p><a href="${NC}" target="_blank">Buka Nextcloud &rarr;</a></p>
      <p style="font-size:12px">Alamat server: <span class="url">${NC || '<span class="warn">NEXTCLOUD_URL belum diatur</span>'}</span></p></div></div>
      <div class="box"><h3>Bantuan TI</h3><div class="bd">Ext. 204 &middot; helpdesk@kantor.local<br>Senin&ndash;Jumat, 08.00&ndash;16.00</div></div></div></div>
    <div class="foot">Server ${os.hostname()} &middot; Hanya dapat diakses melalui jaringan privat kantor.</div></body></html>`);
});

app.get('/health', (req, res) => res.json({ status: 'ok', nextcloud: NC }));
app.listen(PORT, HOST, () => console.log(`Portal berjalan di http://${HOST}:${PORT}`));
