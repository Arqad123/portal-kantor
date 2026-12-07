require('dotenv').config();
const express = require('express');
const os = require('os');

const app = express();
require('./lib/auth')(app, { brand: 'Intranet PT Maju Bersama', warna: '#1e3a8a', slogan: 'Dokumen divisi, SOP, dan pengumuman kantor dalam satu tempat.', aksi: {}, hero: "<section class=\"hero\"><div class=\"hin\"><div><h2>Selamat Datang di Intranet</h2><p>Dokumen divisi, SOP, dan pengumuman kantor dalam satu tempat.</p><div class=\"chips\"><span>Kerja hibrida</span><span>HR &middot; Keuangan</span><span>Akses lewat VPN</span></div></div><svg viewBox=\"0 0 150 150\"><path d=\"M10 35h50l12 14h68v80H10z\"/></svg></div></section>", heroBefore: "<div class=\"wrap\">", css: ":root{--a:#1e3a8a}\nbody{background-color:inherit;background-image:radial-gradient(color-mix(in srgb,var(--a) 14%,transparent) 1px,transparent 1.4px);background-size:20px 20px}\n.hero{position:relative;overflow:hidden;color:#fff;background:linear-gradient(120deg,var(--a) 0%,color-mix(in srgb,var(--a) 55%,#000) 100%);padding:30px 24px}\n.hero::before{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 2px,transparent 2px 16px);pointer-events:none}\n.hero::after{content:\"\";position:absolute;right:-80px;top:-120px;width:420px;height:420px;border-radius:50%;background:rgba(255,255,255,.08)}\n.hero .hin{position:relative;z-index:1;max-width:1100px;margin:auto;display:flex;justify-content:space-between;align-items:center;gap:24px}\n.hero h2{margin:0 0 6px;font-size:28px;letter-spacing:-.3px}.hero p{margin:0;opacity:.92;max-width:600px}\n.hero .chips span{display:inline-block;margin:14px 8px 0 0;padding:4px 12px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;font-size:12px}\n.hero svg{width:140px;height:140px;flex:none;fill:#fff;opacity:.92;filter:drop-shadow(0 6px 14px rgba(0,0,0,.25))}\n.hero.barca{background:repeating-linear-gradient(90deg,#a50044 0 70px,#004d98 70px 140px)}\n.hero.barca::before{background:linear-gradient(90deg,rgba(10,20,50,.82) 0%,rgba(10,20,50,.55) 55%,rgba(10,20,50,.15) 100%)}\n.hero.barca h2{color:#edbb00}\nfieldset,table,.box,.item,.receipt,.course,.blk,aside .bx,.note,.msg,.week{border-radius:8px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 8px 22px rgba(0,0,0,.06)}\ntable{overflow:hidden}.week{border-radius:0}\n.item{border-top:3px solid var(--a)}.course .k{border-radius:8px}\n@media(max-width:800px){.hero svg{display:none}}\n" });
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
