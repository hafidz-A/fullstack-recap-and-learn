/* Bab Responsive design (CSS): materi, contoh, tantangan, dan Mode Mudah.
   Pemeriksaan mengubah lebar frame pemeriksa agar perilaku di layar sempit dan lebar bisa diuji. */
(() => {
const C = window.CONTENT = window.CONTENT || {};
const M = window.MUDAH = window.MUDAH || {};

const near = (a, b, t = 1.5) => Math.abs(a - b) <= t;
// Mengubah lebar frame pemeriksa, lalu menunggu tata letak diperbarui.
const lebar = async (T, px) => { const f = T.w.frameElement; f.style.width = px + 'px'; f.style.minWidth = '0'; f.style.maxWidth = 'none'; await T.wait(90); };
const lebarAkar = (T, px) => { T.d.documentElement.style.fontSize = px ? px + 'px' : ''; };
const css = T => T.files['style.css'] || '';
const tanpaGulir = T => T.d.documentElement.scrollWidth <= T.d.documentElement.clientWidth + 1;
const baris = els => { const r = []; els.forEach(e => { const b = e.getBoundingClientRect(); const row = r.find(x => near(x.top, b.top, 2)); if (row) row.items.push(b); else r.push({top:b.top, items:[b]}); }); return r; };
const DASAR = `* { box-sizing: border-box; }
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 16px;
  color: #1f2330;
}`;

// =============================== Think "responsively" ===============================
C['Think "responsively"'] = {
  teori: [
    'Desain responsif berarti satu halaman yang menyesuaikan diri dengan lebar layar, dari ponsel selebar sekitar 360px sampai monitor lebar, tanpa membuat versi terpisah. Isi yang sama disusun ulang: bertumpuk satu kolom di layar sempit, berjajar di layar lebar.',
    'Penyebab utama halaman "rusak" di ponsel adalah ukuran tetap dalam piksel, misalnya `width: 700px`. Di layar 360px, elemen itu tetap 700px sehingga terpotong dan memunculkan gulir menyamping. Cara berpikir responsif adalah membiarkan elemen mengikuti ruang yang tersedia dan hanya memberi batas atas: `max-width: 700px` artinya "selebar ruang yang ada, tetapi paling lebar 700px". Gambar diberi `width: 100%` (atau `max-width: 100%`) dengan `height: auto` agar menyesuaikan tanpa gepeng, dan kotak berisi teks sebaiknya tidak diberi tinggi tetap, karena teks memanjang ke bawah saat layar menyempit.',
    'Syarat dasarnya adalah `<meta name="viewport" content="width=device-width, initial-scale=1.0">` di dalam `<head>`. Tanpa meta ini, browser ponsel berpura-pura selebar sekitar 980px lalu mengecilkan seluruh halaman. Di Peta Recall, meta ini sudah terpasang otomatis di setiap `index.html`.'
  ],
  poin: [
    'Hindari `width` tetap dalam px untuk wadah; pakai `max-width`.',
    'Gambar: `width: 100%` atau `max-width: 100%`, ditambah `height: auto`.',
    'Kotak berisi teks: jangan beri `height` tetap.',
    'Meta viewport wajib ada di `<head>`.'
  ],
  contoh: {
    ket: 'Perkecil lebar preview dengan menyeret tepi mini browser. Kotak merah tetap 500px sehingga terpotong, sedangkan kotak hijau ikut menyempit.',
    html: `<div class="kaku">Saya selebar 500px, apa pun layarnya.</div>
<div class="lentur">Saya paling lebar 500px, tetapi ikut menyempit bila layarnya kecil.</div>`,
    css: DASAR + `

.kaku, .lentur {
  padding: 14px;
  border-radius: 10px;
  margin-bottom: 12px;
}
.kaku { width: 500px; background: #ffd6d6; }
.lentur { max-width: 500px; background: #d6f5e0; }`
  },
  tantangan: {
    judul: 'Artikel blog yang terpotong di ponsel',
    latar: 'Sebuah blog wisata terlihat rapi di laptop, tetapi pembaca dari ponsel mengeluh: artikelnya terpotong, harus digeser ke samping, gambarnya gepeng, dan teks di kotak tips menimpa paragraf di bawahnya.',
    tugas: [
      'Ganti lebar tetap `.artikel` sehingga artikel paling lebar 700px, tetap di tengah, dan menyempit mengikuti layar kecil.',
      'Buat gambar selebar isi artikel (tidak lebih) dengan proporsi yang tetap terjaga.',
      'Kotak `.info` memakai tinggi tetap sehingga teksnya meluap di layar sempit. Biarkan tingginya mengikuti isi.'
    ],
    awal: {
      html: `<article class="artikel">
  <h1>Pagi di Pantai Selatan</h1>
  <img src="images/pantai.webp" alt="Ombak tenang di pantai saat matahari terbit">
  <p>Datanglah sebelum pukul enam. Pantainya masih sepi, pasirnya dingin, dan langit berubah warna dari ungu ke jingga hanya dalam beberapa menit.</p>
  <p class="info">Tips: simpan artikel ini agar bisa dibaca lagi saat sinyal hilang, lalu bagikan ke teman yang ingin ikut.</p>
</article>`,
      css: DASAR + `
body { background: #f4f5fb; }

/* TODO 1: paling lebar 700px, tetap di tengah, menyempit di layar kecil */
.artikel {
  width: 700px;
  margin: 0 auto;
  background: white;
  padding: 20px;
  border-radius: 12px;
}

/* TODO 2: gambar selebar isi artikel (tidak lebih), proporsinya terjaga */
.artikel img {
  width: 660px;
  height: 300px;
  display: block;
  border-radius: 8px;
}

/* TODO 3: tinggi kotak info mengikuti isinya */
.info {
  height: 44px;
  background: #fff4d6;
  padding: 10px 12px;
  border-radius: 8px;
}`
    },
    solusi: {
      css: DASAR + `
body { background: #f4f5fb; }

.artikel {
  max-width: 700px;
  margin: 0 auto;
  background: white;
  padding: 20px;
  border-radius: 12px;
}

.artikel img {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 8px;
}

.info {
  background: #fff4d6;
  padding: 10px 12px;
  border-radius: 8px;
}`
    },
    cek: [
      ['Di layar 360px tidak ada gulir menyamping.', async T => { await lebar(T, 360); return tanpaGulir(T); }],
      ['Di layar 800px artikel selebar 700px dan berada di tengah.', async T => { await lebar(T, 800); const a = T.box('.artikel'), cw = T.d.documentElement.clientWidth; return near(a.width, 700) && near(a.left + a.width / 2, cw / 2, 2); }],
      ['Gambar tidak lebih lebar dari isi artikel, dan proporsinya terjaga.', async T => { await lebar(T, 360); const img = T.$('.artikel img'), a = T.$('.artikel'); const r = img.getBoundingClientRect(), ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : 0; return r.width <= a.clientWidth - 40 + 1 && ratio > 0 && Math.abs(r.height / r.width - ratio) < 0.03; }],
      ['Teks kotak info tidak meluap di layar sempit.', async T => { await lebar(T, 360); const i = T.$('.info'); return i.scrollHeight <= i.clientHeight + 1; }]
    ]
  }
};
M['Think "responsively"'] = {
  intinya: 'Layar pengunjung ukurannya macam-macam, jadi jangan "memaku" ukuran. Beri elemen batas atas (`max-width`), bukan ukuran pasti (`width`), biarkan gambar mengikuti wadahnya, dan biarkan kotak teks memanjang ke bawah sesuai isinya.',
  langkah: [
    {t:'Di `.artikel`, ganti `width: 700px;` menjadi `max-width: 700px;`. Artikelnya sekarang menyempit di layar kecil, tetapi tetap 700px di layar lebar.', p:'css',
     dari:'  width: 700px;', jadi:'  max-width: 700px;',
     cek:async T => { await lebar(T, 360); const s = T.box('.artikel').width; await lebar(T, 800); const l = T.box('.artikel').width; return {ok:s <= 360 - 32 + 1 && near(l, 700), why:s > 329 ? 'Di layar 360px artikel masih lebih lebar dari layarnya. Pakai `max-width`, bukan `width`.' : 'Di layar lebar artikel seharusnya tetap 700px.'}; }},
    {t:'Di `.artikel img`, ganti `width: 660px;` dan `height: 300px;` menjadi `width: 100%;` dan `height: auto;`. Gambar mengikuti lebar artikel dan tidak gepeng lagi.', p:'css',
     dari:'  width: 660px;\n  height: 300px;', jadi:'  width: 100%;\n  height: auto;',
     cek:async T => { await lebar(T, 360); const img = T.$('.artikel img'), a = T.$('.artikel'); const r = img.getBoundingClientRect(), ratio = img.naturalWidth ? img.naturalHeight / img.naturalWidth : 0; const muat = r.width <= a.clientWidth - 40 + 1; return {ok:muat && ratio > 0 && Math.abs(r.height / r.width - ratio) < 0.03, why:!muat ? 'Di layar 360px gambar masih lebih lebar dari artikel.' : 'Gambar masih gepeng. Pakai `height: auto` agar tingginya menyesuaikan lebarnya.'}; }},
    {t:'Di `.info`, hapus baris `height: 44px;`. Kotaknya sekarang memanjang ke bawah mengikuti teksnya.', p:'css',
     dari:'  height: 44px;\n  background: #fff4d6;', jadi:'  background: #fff4d6;',
     cek:async T => { await lebar(T, 360); const i = T.$('.info'); return i.scrollHeight <= i.clientHeight + 1; }, why:'Di layar 360px teks kotak info masih meluap keluar kotak. Hapus tinggi tetapnya.'}
  ]
};

// =============================== Percentage, em, and rem ===============================
C['Percentage, em, and rem'] = {
  teori: [
    'Satuan relatif mengukur sesuatu terhadap acuan lain, sehingga ukurannya ikut berubah bila acuannya berubah. Persen (`%`) mengacu pada induknya: `width: 30%` berarti 30% dari lebar wadah. Persen paling cocok untuk lebar kolom, karena kolom ikut menyempit bersama wadahnya.',
    '`em` mengacu pada ukuran huruf elemen itu sendiri. Pada tombol berukuran huruf 16px, `padding: 0.5em 1em` berarti 8px 16px; bila hurufnya diperbesar menjadi 24px, padding-nya otomatis menjadi 12px 24px. Karena itu `em` cocok untuk jarak di dalam komponen yang harus sebanding dengan teksnya. Hati-hati: untuk `font-size`, `em` mengacu pada huruf induknya, sehingga bisa berlipat bila elemen bersarang.',
    '`rem` (root em) selalu mengacu pada ukuran huruf elemen akar `<html>`, biasanya 16px, dan tidak berlipat. `2rem` = 32px di mana pun elemen itu berada. Bila pengguna memperbesar huruf di pengaturan browsernya, semua ukuran `rem` ikut membesar. Panduan praktis: `rem` untuk ukuran huruf, `em` untuk padding komponen yang mengikuti hurufnya, dan `%` untuk lebar.'
  ],
  poin: [
    '`%` relatif terhadap induk, cocok untuk lebar.',
    '`em` relatif terhadap huruf elemen itu sendiri, cocok untuk padding tombol.',
    '`rem` relatif terhadap huruf `<html>` (biasanya 16px), cocok untuk ukuran huruf.',
    'px ÷ 16 = rem: 24px = 1.5rem, 32px = 2rem.'
  ],
  contoh: {
    ket: 'Ketiga tombol memakai padding yang sama (`0.5em 1em`), tetapi tombol yang hurufnya lebih besar otomatis lebih lega. Di bawahnya, dua kolom 30% dan 70% ikut menyempit bila preview diperkecil.',
    html: `<button class="b kecil">Kecil</button>
<button class="b">Sedang</button>
<button class="b besar">Besar</button>

<div class="kolom">
  <div class="kiri">30%</div>
  <div class="kanan">70%</div>
</div>`,
    css: DASAR + `

.b {
  font-size: 1rem;
  padding: 0.5em 1em;
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 8px;
}
.kecil { font-size: 0.8rem; }
.besar { font-size: 1.4rem; }

.kolom { display: flex; margin-top: 14px; }
.kiri { width: 30%; background: #eef1f8; padding: 10px; }
.kanan { width: 70%; background: #dbe6ff; padding: 10px; }`
  },
  tantangan: {
    judul: 'Halaman kelas yang ikut membesar',
    latar: 'Halaman pendaftaran kelas desain dibuat dengan ukuran piksel. Akibatnya kolom tidak sebanding dengan desain (30% : 70%), tombol besar terlihat sesak, dan ukuran huruf tidak ikut membesar ketika pengguna dengan penglihatan rendah memperbesar huruf di browsernya.',
    tugas: [
      'Ubah lebar kolom `.samping` menjadi 30% dan `.isi` menjadi 70% dari lebar `.wadah`.',
      'Ubah padding `.tombol` ke satuan `em` (`0.5em 1em`) sehingga tombol besar otomatis berpadding lebih lega.',
      'Ubah ukuran huruf ke `rem`: judul `h1` 2rem, `.tombol` 1rem, dan `.tombol.besar` 1.5rem. Tampilannya pada ukuran bawaan harus sama seperti sebelumnya.'
    ],
    awal: {
      html: `<h1>Kelas Desain Web</h1>
<div class="wadah">
  <aside class="samping">
    <h3>Materi</h3>
    <p>HTML · CSS · JavaScript</p>
  </aside>
  <main class="isi">
    <p>Belajar membuat situs yang rapi di semua ukuran layar, dari ponsel sampai monitor.</p>
    <button class="tombol">Daftar</button>
    <button class="tombol besar">Daftar sekarang</button>
  </main>
</div>`,
      css: DASAR + `

/* TODO 3: ukuran huruf judul 2rem */
h1 { font-size: 32px; }

.wadah { display: flex; }

/* TODO 1: kolom samping 30% dan kolom isi 70% dari lebar wadah */
.samping { width: 200px; background: #eef1f8; padding: 12px; }
.isi { width: 600px; padding: 12px; }

/* TODO 2: padding memakai em (0.5em 1em) */
/* TODO 3: ukuran huruf tombol 1rem, tombol besar 1.5rem */
.tombol {
  font-size: 16px;
  padding: 8px 16px;
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 8px;
}
.tombol.besar { font-size: 24px; }`
    },
    solusi: {
      css: DASAR + `

h1 { font-size: 2rem; }

.wadah { display: flex; }

.samping { width: 30%; background: #eef1f8; padding: 12px; }
.isi { width: 70%; padding: 12px; }

.tombol {
  font-size: 1rem;
  padding: 0.5em 1em;
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 8px;
}
.tombol.besar { font-size: 1.5rem; }`
    },
    cek: [
      ['Kolom samping 30% dan kolom isi 70% dari lebar wadah, di layar sempit maupun lebar.', async T => { const ok = () => { const w = T.box('.wadah').width; return near(T.box('.samping').width / w, 0.3, 0.01) && near(T.box('.isi').width / w, 0.7, 0.01); }; await lebar(T, 360); const a = ok(); await lebar(T, 800); return a && ok(); }],
      ['Padding tombol memakai `em`: tombol biasa 8px 16px, tombol besar 12px 24px.', T => { const p = (s, k) => T.px(T.css(s, 'padding-' + k)); return p('.tombol:not(.besar)', 'top') === 8 && p('.tombol:not(.besar)', 'left') === 16 && p('.tombol.besar', 'top') === 12 && p('.tombol.besar', 'left') === 24 && /\.tombol\s*\{[^}]*padding\s*:\s*[\d.]+em/.test(css(T)); }],
      ['Pada ukuran bawaan: judul 32px, tombol 16px, tombol besar 24px.', T => { lebarAkar(T, 0); return T.px(T.css('h1', 'font-size')) === 32 && T.px(T.css('.tombol:not(.besar)', 'font-size')) === 16 && T.px(T.css('.tombol.besar', 'font-size')) === 24; }],
      ['Bila huruf browser diperbesar ke 20px, judul dan tombol ikut membesar (40 / 20 / 30).', T => { lebarAkar(T, 20); const ok = T.px(T.css('h1', 'font-size')) === 40 && T.px(T.css('.tombol:not(.besar)', 'font-size')) === 20 && T.px(T.css('.tombol.besar', 'font-size')) === 30; lebarAkar(T, 0); return ok; }]
    ]
  }
};
M['Percentage, em, and rem'] = {
  intinya: 'Satuan relatif itu seperti resep "dua sendok untuk setiap gelas": ukurannya ikut acuannya. `%` ikut lebar wadah, `em` ikut huruf elemennya sendiri, `rem` ikut huruf dasar browser (biasanya 16px). Jadi kalau acuannya berubah, semuanya ikut menyesuaikan.',
  langkah: [
    {t:'Ganti `width: 200px;` pada `.samping` menjadi `30%`, dan `width: 600px;` pada `.isi` menjadi `70%`.', p:'css',
     ubah:[{p:'css', dari:'.samping { width: 200px; background: #eef1f8; padding: 12px; }', jadi:'.samping { width: 30%; background: #eef1f8; padding: 12px; }'},
           {p:'css', dari:'.isi { width: 600px; padding: 12px; }', jadi:'.isi { width: 70%; padding: 12px; }'}],
     cek:async T => { const ok = () => { const w = T.box('.wadah').width; return near(T.box('.samping').width / w, 0.3, 0.01) && near(T.box('.isi').width / w, 0.7, 0.01); }; await lebar(T, 360); const a = ok(); await lebar(T, 800); return a && ok(); }, why:'Lebar kolom belum 30% dan 70% dari wadah.'},
    {t:'Di `.tombol`, ganti `padding: 8px 16px;` menjadi `padding: 0.5em 1em;`. Tombol besar langsung lebih lega karena hurufnya 24px: 0.5 × 24 = 12px.', p:'css',
     dari:'  padding: 8px 16px;', jadi:'  padding: 0.5em 1em;',
     cek:T => { const p = (s, k) => T.px(T.css(s, 'padding-' + k)); return p('.tombol.besar', 'top') === 12 && p('.tombol.besar', 'left') === 24 && p('.tombol:not(.besar)', 'top') === 8; }, why:'Tombol besar seharusnya berpadding 12px 24px. Pakai satuan `em` pada padding `.tombol`.'},
    {t:'Ubah judul menjadi `h1 { font-size: 2rem; }` (32 ÷ 16 = 2).', p:'css',
     dari:'h1 { font-size: 32px; }', jadi:'h1 { font-size: 2rem; }',
     cek:T => { lebarAkar(T, 0); const a = T.px(T.css('h1', 'font-size')); lebarAkar(T, 20); const b = T.px(T.css('h1', 'font-size')); lebarAkar(T, 0); return {ok:a === 32 && b === 40, why:a !== 32 ? `Judul seharusnya tetap 32px pada ukuran bawaan (sekarang ${a}px).` : 'Judul belum ikut membesar saat huruf browser diperbesar. Pakai `rem`.'}; }},
    {t:'Ubah huruf tombol: `font-size: 1rem;` pada `.tombol`, dan `1.5rem` pada `.tombol.besar` (24 ÷ 16 = 1.5).', p:'css',
     ubah:[{p:'css', dari:'  font-size: 16px;', jadi:'  font-size: 1rem;'},
           {p:'css', dari:'.tombol.besar { font-size: 24px; }', jadi:'.tombol.besar { font-size: 1.5rem; }'}],
     cek:T => { lebarAkar(T, 20); const ok = T.px(T.css('.tombol:not(.besar)', 'font-size')) === 20 && T.px(T.css('.tombol.besar', 'font-size')) === 30; lebarAkar(T, 0); return ok && T.px(T.css('.tombol.besar', 'font-size')) === 24; }, why:'Huruf tombol belum memakai `rem`: saat huruf browser 20px, tombol seharusnya 20px dan tombol besar 30px.'}
  ]
};

// =============================== Media queries and mobile-first ===============================
C['Media queries and mobile-first'] = {
  teori: [
    'Media query menerapkan sekumpulan aturan CSS hanya ketika sebuah syarat terpenuhi, biasanya lebar layar: `@media (min-width: 600px) { ... }` artinya "aturan di dalam ini berlaku bila layarnya selebar 600px atau lebih". Aturan di dalamnya menimpa aturan sebelumnya untuk elemen yang sama.',
    'Mobile-first adalah cara menulis CSS mulai dari layar terkecil. Gaya dasar, yang ditulis tanpa media query, dibuat untuk ponsel: biasanya semuanya bertumpuk dalam satu kolom. Lalu media query `min-width` menambahkan perubahan untuk layar yang lebih lebar, misalnya menyusun kartu berjajar. Cara ini cenderung lebih sederhana karena tampilan ponsel paling polos, dan layar lebar hanya "menambah" susunan. Kebalikannya, desktop-first, memakai `max-width` dan lebih sering harus membatalkan aturan.',
    'Titik perubahan (breakpoint) dipilih dari kebutuhan konten, bukan dari ukuran merek ponsel tertentu: perlebar layar sampai tampilan mulai terlihat janggal atau terlalu renggang, di situlah breakpoint diletakkan. Bila ada beberapa breakpoint, tulis dari yang kecil ke yang besar (600px, lalu 900px), karena aturan yang ditulis belakangan menang.'
  ],
  poin: [
    '`@media (min-width: 600px) { ... }` berlaku untuk layar 600px ke atas.',
    'Mobile-first: gaya dasar untuk ponsel, lalu tambah `min-width` untuk layar lebar.',
    'Aturan di dalam media query menimpa aturan sebelumnya.',
    'Breakpoint mengikuti konten; tulis dari kecil ke besar.'
  ],
  contoh: {
    ket: 'Gaya dasar menyusun kotak ke bawah. Perlebar preview melewati 500px: latar berubah hijau dan kotak berjajar, karena aturan di dalam media query mulai berlaku.',
    html: `<div class="baris">
  <div class="kotak">1</div>
  <div class="kotak">2</div>
  <div class="kotak">3</div>
</div>`,
    css: DASAR + `

/* Gaya dasar: ponsel */
.baris { display: flex; flex-direction: column; gap: 10px; }
.kotak { background: #7a4dff; color: white; padding: 18px; border-radius: 10px; font-size: 20px; text-align: center; }

/* Layar 500px ke atas */
@media (min-width: 500px) {
  body { background: #eaf6e8; }
  .baris { flex-direction: row; }
  .kotak { flex: 1; }
}`
  },
  tantangan: {
    judul: 'Toko roti: satu kolom di ponsel, dua kolom di layar lebar',
    latar: 'Sebagian besar pelanggan Roti Pagi membuka situsnya dari ponsel saat berangkat kerja. Tampilan ponsel harus sederhana dan nyaman digulir, sedangkan di laptop kartunya berjajar agar tidak terlalu panjang.',
    tugas: [
      'Gaya dasar (ponsel, tanpa media query): kartu `.roti` di dalam `.menu` tersusun ke bawah dengan jarak 12px.',
      'Mulai lebar 600px, kartu berjajar dua per baris: `.menu` menjadi baris yang boleh turun (wrap) dan setiap `.roti` selebar 48%.',
      'Mulai lebar 600px, `.kepala` menjadi satu baris dengan judul di kiri dan navigasi di kanan. Di ponsel, navigasi tetap di bawah judul.'
    ],
    awal: {
      html: `<header class="kepala">
  <h1>🥐 Roti Pagi</h1>
  <nav class="nav">
    <a href="#">Menu</a>
    <a href="#">Lokasi</a>
    <a href="#">Pesan</a>
  </nav>
</header>
<main class="menu">
  <article class="roti"><h3>Croissant</h3><p>Rp18.000</p></article>
  <article class="roti"><h3>Roti sobek</h3><p>Rp25.000</p></article>
  <article class="roti"><h3>Donat gula</h3><p>Rp8.000</p></article>
  <article class="roti"><h3>Bolu pandan</h3><p>Rp30.000</p></article>
</main>`,
      css: DASAR + `
body { background: #fff8ef; color: #2b1d14; }

.kepala { margin-bottom: 16px; }
.kepala h1 { margin: 0 0 8px; font-size: 24px; }
.nav { display: flex; gap: 14px; }
.nav a { color: #c46a00; }

.roti { background: white; border: 2px solid #f0d3a8; border-radius: 12px; padding: 12px; }
.roti h3 { margin: 0 0 4px; }
.roti p { margin: 0; }

/* TODO 1 (gaya dasar untuk ponsel): kartu tersusun ke bawah dengan jarak 12px */
.menu {
}

/* TODO 2: mulai lebar 600px, kartu berjajar dua per baris (lebar kartu 48%) */

/* TODO 3: mulai lebar 600px, judul di kiri dan navigasi di kanan dalam satu baris */
`
    },
    solusi: {
      css: DASAR + `
body { background: #fff8ef; color: #2b1d14; }

.kepala { margin-bottom: 16px; }
.kepala h1 { margin: 0 0 8px; font-size: 24px; }
.nav { display: flex; gap: 14px; }
.nav a { color: #c46a00; }

.roti { background: white; border: 2px solid #f0d3a8; border-radius: 12px; padding: 12px; }
.roti h3 { margin: 0 0 4px; }
.roti p { margin: 0; }

.menu {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 600px) {
  .menu {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .roti {
    width: 48%;
  }
}

@media (min-width: 600px) {
  .kepala {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .kepala h1 {
    margin: 0;
  }
}
`
    },
    cek: [
      ['Di layar 360px, kartu bertumpuk satu kolom dengan jarak 12px.', async T => { await lebar(T, 360); const r = T.$$('.roti').map(x => x.getBoundingClientRect()), m = T.box('.menu'); return r.length === 4 && r.every(b => near(b.left, m.left) && near(b.width, m.width)) && near(r[1].top - r[0].bottom, 12) && near(r[2].top - r[1].bottom, 12); }],
      ['Mulai lebar 600px, kartu berjajar dua per baris.', async T => { await lebar(T, 800); const r = T.$$('.roti').map(x => x.getBoundingClientRect()), m = T.box('.menu'); return r.length === 4 && near(r[0].top, r[1].top) && near(r[2].top, r[3].top) && r[2].top > r[0].bottom && r.every(b => b.width > m.width * 0.4 && b.width < m.width * 0.5); }],
      ['Mulai lebar 600px, judul di kiri dan navigasi di kanan; di ponsel navigasi di bawah judul.', async T => { await lebar(T, 800); const h = T.box('.kepala h1'), n = T.box('.nav'), k = T.box('.kepala'); const lebarOk = h.bottom > n.top && n.bottom > h.top && near(n.right, k.right) && near(h.left, k.left); await lebar(T, 360); return lebarOk && T.box('.nav').top >= T.box('.kepala h1').bottom - 1; }],
      ['Ditulis mobile-first: media query memakai `min-width`, bukan `max-width`.', T => /@media[^{]*min-width\s*:\s*600px/.test(css(T)) && !/@media[^{]*max-width/.test(css(T))]
    ]
  }
};
M['Media queries and mobile-first'] = {
  intinya: 'Mulailah dari ponsel: tulis gaya yang paling sederhana dulu, biasanya semuanya bertumpuk. Lalu tambahkan "kalau layarnya lebih lebar dari sekian, ubah ini": itulah `@media (min-width: ...)`. Perlebar dan perkecil preview untuk melihat aturannya aktif dan nonaktif.',
  langkah: [
    {t:'Isi gaya dasar `.menu` (untuk ponsel): `display: flex;`, `flex-direction: column;`, dan `gap: 12px;`.', p:'css',
     dari:'.menu {\n}', jadi:'.menu {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}',
     cek:async T => { await lebar(T, 360); const r = T.$$('.roti').map(x => x.getBoundingClientRect()); return near(r[1].top - r[0].bottom, 12) && near(r[0].left, r[1].left); }, why:'Di layar 360px, kartu seharusnya bertumpuk dengan jarak 12px.'},
    {t:'Di bawah TODO 2, tulis media query: `@media (min-width: 600px) { .menu { flex-direction: row; flex-wrap: wrap; } .roti { width: 48%; } }`. Perlebar preview: kartu menjadi dua kolom.', p:'css',
     dari:'/* TODO 2: mulai lebar 600px, kartu berjajar dua per baris (lebar kartu 48%) */', jadi:'/* TODO 2: mulai lebar 600px, kartu berjajar dua per baris (lebar kartu 48%) */\n@media (min-width: 600px) {\n  .menu {\n    flex-direction: row;\n    flex-wrap: wrap;\n  }\n  .roti {\n    width: 48%;\n  }\n}',
     cek:async T => { await lebar(T, 800); const r = T.$$('.roti').map(x => x.getBoundingClientRect()); const dua = near(r[0].top, r[1].top) && r[2].top > r[0].bottom; await lebar(T, 360); const r2 = T.$$('.roti').map(x => x.getBoundingClientRect()); return {ok:dua && r2[1].top > r2[0].bottom, why:!dua ? 'Di layar 800px kartu belum berjajar dua per baris.' : 'Di layar 360px kartu seharusnya tetap bertumpuk. Pastikan aturannya berada di dalam `@media (min-width: 600px)`.'}; }},
    {t:'Di bawah TODO 3, tulis media query lain untuk header: `.kepala { display: flex; justify-content: space-between; align-items: center; }` dan `.kepala h1 { margin: 0; }`, keduanya di dalam `@media (min-width: 600px)`.', p:'css',
     dari:'/* TODO 3: mulai lebar 600px, judul di kiri dan navigasi di kanan dalam satu baris */', jadi:'/* TODO 3: mulai lebar 600px, judul di kiri dan navigasi di kanan dalam satu baris */\n@media (min-width: 600px) {\n  .kepala {\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n  }\n  .kepala h1 {\n    margin: 0;\n  }\n}',
     cek:async T => { await lebar(T, 800); const h = T.box('.kepala h1'), n = T.box('.nav'), k = T.box('.kepala'); const ok = h.bottom > n.top && n.bottom > h.top && near(n.right, k.right); await lebar(T, 360); return {ok:ok && T.box('.nav').top >= T.box('.kepala h1').bottom - 1, why:!ok ? 'Di layar 800px judul dan navigasi belum satu baris (navigasi di kanan).' : 'Di layar 360px navigasi seharusnya tetap di bawah judul.'}; }}
  ]
};

// =============================== flex-wrap and gap ===============================
C['flex-wrap and gap'] = {
  teori: [
    'Secara bawaan, item flex dipaksa berada dalam satu baris (`flex-wrap: nowrap`). Bila ruangnya kurang, item menyusut, dan bila tidak bisa menyusut lagi, item meluber keluar kontainer sehingga muncul gulir menyamping. `flex-wrap: wrap` mengizinkan item yang tidak muat untuk turun ke baris berikutnya.',
    '`gap` mengatur jarak di antara item, baik antarkolom maupun antarbaris. Satu nilai (`gap: 16px`) berlaku untuk keduanya; dua nilai (`gap: 10px 8px`) berarti jarak antarbaris 10px dan jarak antarkolom 8px. Bisa juga ditulis terpisah dengan `row-gap` dan `column-gap`.',
    'Berbeda dengan margin, `gap` hanya muncul di antara item, tidak di tepi luar kontainer. Dengan `margin-right`, item terakhir di setiap baris tetap membawa jarak sisa di kanannya, sehingga susunan tampak tidak rata. Gabungan `flex-wrap: wrap` dan `gap` menghasilkan deretan tag atau kartu yang menyesuaikan jumlah kolomnya sendiri, tanpa media query.'
  ],
  poin: [
    '`flex-wrap: wrap`: item yang tidak muat turun ke baris berikutnya.',
    '`gap: baris kolom`, misalnya `gap: 10px 8px`.',
    '`gap` hanya di antara item, tidak di tepi luar; lebih rapi daripada margin.'
  ],
  contoh: {
    ket: 'Perkecil preview: tag turun ke baris berikutnya dengan jarak yang tetap rapi. Coba hapus `flex-wrap: wrap` untuk melihat tag meluber keluar.',
    html: `<div class="tags">
  <span class="tag">HTML</span>
  <span class="tag">CSS</span>
  <span class="tag">JavaScript</span>
  <span class="tag">Flexbox</span>
  <span class="tag">Media query</span>
  <span class="tag">Aksesibilitas</span>
  <span class="tag">Git</span>
</div>`,
    css: DASAR + `

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 6px;
  background: #f1ecff;
  padding: 10px;
}
.tag {
  white-space: nowrap;
  background: #7a4dff;
  color: white;
  border-radius: 999px;
  padding: 6px 12px;
}`
  },
  tantangan: {
    judul: 'Profil minat dan rekomendasi kelas',
    latar: 'Halaman profil di sebuah aplikasi belajar menampilkan minat pengguna sebagai tag, dan di bawahnya kartu kelas yang disarankan. Di ponsel, tag dan kartunya meluber keluar layar sehingga harus digeser ke samping.',
    tugas: [
      'Izinkan tag di `.tag-list` turun ke baris berikutnya bila tidak muat.',
      'Atur jarak antartag menjadi 10px antarbaris dan 8px ke samping memakai `gap`, lalu hapus `margin-right` pada `.tag`.',
      'Kartu di `.kartu-list` (masing-masing 200px) juga harus turun baris bila tidak muat, dengan jarak 16px ke segala arah.'
    ],
    awal: {
      html: `<section>
  <h2>Minat Dimas</h2>
  <div class="tag-list">
    <span class="tag">Desain UI</span>
    <span class="tag">JavaScript</span>
    <span class="tag">Fotografi</span>
    <span class="tag">Kopi</span>
    <span class="tag">Bulu tangkis</span>
    <span class="tag">Musik indie</span>
    <span class="tag">Aksesibilitas</span>
    <span class="tag">Mendaki gunung</span>
    <span class="tag">Podcast</span>
    <span class="tag">Memasak</span>
  </div>
</section>
<section>
  <h2>Kelas yang disarankan</h2>
  <div class="kartu-list">
    <article class="kartu">Flexbox Dasar</article>
    <article class="kartu">Responsive Design</article>
    <article class="kartu">JavaScript DOM</article>
  </div>
</section>`,
      css: DASAR + `
h2 { font-size: 18px; }

/* TODO 1: izinkan tag turun ke baris berikutnya */
/* TODO 2: jarak 10px antarbaris dan 8px ke samping memakai gap */
.tag-list {
  display: flex;
}
.tag {
  white-space: nowrap;
  background: #eef1f8;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 14px;
  margin-right: 8px;
}

/* TODO 3: kartu turun baris bila tidak muat, berjarak 16px ke segala arah */
.kartu-list {
  display: flex;
}
.kartu {
  width: 200px;
  flex-shrink: 0;
  background: #2b6cff;
  color: white;
  padding: 20px 16px;
  border-radius: 12px;
  font-weight: bold;
}`
    },
    solusi: {
      css: DASAR + `
h2 { font-size: 18px; }

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 8px;
}
.tag {
  white-space: nowrap;
  background: #eef1f8;
  border-radius: 999px;
  padding: 6px 12px;
  font-size: 14px;
}

.kartu-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.kartu {
  width: 200px;
  flex-shrink: 0;
  background: #2b6cff;
  color: white;
  padding: 20px 16px;
  border-radius: 12px;
  font-weight: bold;
}`
    },
    cek: [
      ['Di layar 360px, tag turun ke baris berikutnya dan tidak meluber keluar.', async T => { await lebar(T, 360); const l = T.$('.tag-list'); return l.scrollWidth <= l.clientWidth + 1 && baris(T.$$('.tag')).length >= 2; }],
      ['Jarak antartag 8px ke samping dan 10px antarbaris, memakai `gap` (tanpa margin).', async T => { await lebar(T, 360); const r = baris(T.$$('.tag')); const samping = r.every(x => x.items.slice(1).every((b, i) => near(b.left - x.items[i].right, 8))); const bawah = r.slice(1).every((x, i) => near(x.top - r[i].items[0].bottom, 10)); return r.length >= 2 && samping && bawah && T.css('.tag', 'margin-right') === '0px'; }],
      ['Kartu turun baris bila tidak muat, dengan jarak 16px.', async T => { await lebar(T, 360); const k = T.$('.kartu-list'), r = T.$$('.kartu').map(x => x.getBoundingClientRect()); const sempit = k.scrollWidth <= k.clientWidth + 1 && near(r[1].top - r[0].bottom, 16); await lebar(T, 800); const r2 = T.$$('.kartu').map(x => x.getBoundingClientRect()); return sempit && near(r2[0].top, r2[2].top) && near(r2[1].left - r2[0].right, 16); }]
    ]
  }
};
M['flex-wrap and gap'] = {
  intinya: 'Bayangkan menyusun buku di rak: kalau rak penuh, buku berikutnya pindah ke rak di bawahnya. Itulah `flex-wrap: wrap`. `gap` adalah jarak antarbuku dan antarrak, yang hanya muncul di antara item, tidak di tepi.',
  langkah: [
    {t:'Di `.tag-list`, tambahkan `flex-wrap: wrap;`. Perkecil preview: tag turun ke baris berikutnya.', p:'css',
     dari:'.tag-list {\n  display: flex;\n}', jadi:'.tag-list {\n  display: flex;\n  flex-wrap: wrap;\n}',
     cek:async T => { await lebar(T, 360); const l = T.$('.tag-list'); return l.scrollWidth <= l.clientWidth + 1 && baris(T.$$('.tag')).length >= 2; }, why:'Di layar 360px tag masih meluber keluar. Tambahkan `flex-wrap: wrap` pada `.tag-list`.'},
    {t:'Tambahkan `gap: 10px 8px;` di `.tag-list` (10px antarbaris, 8px ke samping), lalu hapus `margin-right: 8px;` dari `.tag`.', p:'css',
     ubah:[{p:'css', dari:'  flex-wrap: wrap;\n}', jadi:'  flex-wrap: wrap;\n  gap: 10px 8px;\n}'},
           {p:'css', dari:'  font-size: 14px;\n  margin-right: 8px;', jadi:'  font-size: 14px;'}],
     cek:async T => { await lebar(T, 360); const r = baris(T.$$('.tag')); const samping = r.every(x => x.items.slice(1).every((b, i) => near(b.left - x.items[i].right, 8))); const bawah = r.slice(1).every((x, i) => near(x.top - r[i].items[0].bottom, 10)); const m = T.css('.tag', 'margin-right') === '0px'; return {ok:samping && bawah && m, why:!m ? '`.tag` masih memakai `margin-right`. Hapus, karena jaraknya sekarang diatur oleh `gap`.' : 'Jarak antartag belum 8px ke samping dan 10px antarbaris.'}; }},
    {t:'Di `.kartu-list`, tambahkan `flex-wrap: wrap;` dan `gap: 16px;`.', p:'css',
     dari:'.kartu-list {\n  display: flex;\n}', jadi:'.kartu-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}',
     cek:async T => { await lebar(T, 360); const k = T.$('.kartu-list'), r = T.$$('.kartu').map(x => x.getBoundingClientRect()); const ok = k.scrollWidth <= k.clientWidth + 1 && near(r[1].top - r[0].bottom, 16); await lebar(T, 800); const r2 = T.$$('.kartu').map(x => x.getBoundingClientRect()); return ok && near(r2[1].left - r2[0].right, 16); }, why:'Kartu belum turun baris di layar sempit, atau jaraknya belum 16px.'}
  ]
};

// =============================== flex-basis, flex-grow, and flex ===============================
C['flex-basis, flex-grow, and flex'] = {
  teori: [
    '`flex-basis` adalah ukuran awal sebuah item flex di sumbu utama, sebelum sisa ruang dibagikan. Untuk arah baris, perannya mirip `width`: `flex-basis: 180px` berarti "mulai dari 180px".',
    '`flex-grow` menentukan berapa bagian sisa ruang yang boleh diambil sebuah item. Nilai bawaannya 0, artinya tidak tumbuh. Bila satu item diberi `flex-grow: 1` dan yang lain 0, item itu mengambil seluruh sisa ruang; ini cara klasik membuat kolom pencarian memenuhi baris di samping tombol. Bila dua item masing-masing `2` dan `1`, sisa ruang dibagi dengan perbandingan 2 : 1. Pasangannya, `flex-shrink` (bawaan 1), menentukan seberapa banyak item menyusut saat ruangnya kurang.',
    'Singkatan `flex` menggabungkan ketiganya dengan urutan `flex: grow shrink basis`. `flex: 1 1 180px` berarti "mulai 180px, boleh tumbuh, boleh menyusut". Ditambah `flex-wrap: wrap` pada kontainernya, kartu-kartu selalu memenuhi baris dan otomatis turun saat ruangnya kurang dari 180px per kartu: tata letak responsif tanpa media query. Bentuk pendek `flex: 1` sama dengan `1 1 0`, sehingga semua item mendapat lebar yang sama.'
  ],
  poin: [
    '`flex-basis`: ukuran awal sebelum sisa ruang dibagi.',
    '`flex-grow`: bagian sisa ruang yang diambil (0 = tidak tumbuh; 2 vs 1 = dua kali lipat).',
    '`flex: grow shrink basis`, misalnya `flex: 1 1 180px`.',
    '`flex-wrap: wrap` + `flex: 1 1 Npx` = kartu responsif tanpa media query.'
  ],
  contoh: {
    ket: 'Ketiga kotak mulai dari 60px. Sisa ruangnya dibagi 0 : 1 : 2 sesuai `flex-grow` masing-masing. Ubah angkanya, lalu perhatikan kolom pencarian di bawahnya yang mengisi sisa ruang di samping tombol.',
    html: `<div class="baris">
  <div class="k a">grow 0</div>
  <div class="k b">grow 1</div>
  <div class="k c">grow 2</div>
</div>

<div class="cari">
  <input placeholder="Cari...">
  <button>Cari</button>
</div>`,
    css: DASAR + `

.baris { display: flex; gap: 8px; margin-bottom: 14px; }
.k { flex-basis: 60px; background: #7a4dff; color: white; padding: 12px 6px; border-radius: 8px; text-align: center; font-size: 13px; }
.a { flex-grow: 0; }
.b { flex-grow: 1; }
.c { flex-grow: 2; }

.cari { display: flex; gap: 8px; }
.cari input { flex-grow: 1; padding: 8px; border: 1px solid #aab; border-radius: 6px; }
.cari button { padding: 8px 14px; border: 0; border-radius: 6px; background: #2b6cff; color: white; }`
  },
  tantangan: {
    judul: 'Dasbor penjual: pencarian dan kartu statistik',
    latar: 'Dasbor toko daring dipakai penjual dari laptop dan ponsel. Kolom pencariannya terlalu pendek, kartu statistiknya tidak memenuhi baris di layar lebar, dan angka pengunjung, yang paling penting, perlu kartu yang lebih menonjol.',
    tugas: [
      'Buat kolom pencarian mengisi seluruh sisa ruang di samping tombol; tombol tetap selebar isinya.',
      'Buat setiap kartu `.stat` mulai dari 180px dan tumbuh sama rata memenuhi baris (gunakan singkatan `flex`). Kontainernya sudah memakai `flex-wrap: wrap`, jadi di ponsel kartu akan bertumpuk.',
      'Buat kartu `.utama` mengambil sisa ruang dua kali lebih banyak daripada kartu lain.'
    ],
    awal: {
      html: `<form class="cari">
  <input placeholder="Cari pesanan, pelanggan, atau produk">
  <button>Cari</button>
</form>
<div class="statistik">
  <div class="stat utama"><small>Pengunjung</small><b>12.480</b></div>
  <div class="stat"><small>Penjualan</small><b>Rp8,2 jt</b></div>
  <div class="stat"><small>Ulasan</small><b>4,8 ★</b></div>
</div>`,
      css: DASAR + `
body { background: #f4f5fb; }

.cari { display: flex; gap: 8px; margin-bottom: 16px; }
/* TODO 1: kolom pencarian mengisi seluruh sisa ruang di samping tombol */
.cari input { padding: 10px; border: 1px solid #c8ccda; border-radius: 8px; font: inherit; }
.cari button { padding: 10px 16px; border: 0; border-radius: 8px; background: #2b6cff; color: white; font: inherit; }

.statistik { display: flex; flex-wrap: wrap; gap: 12px; }
/* TODO 2: setiap kartu mulai dari 180px dan tumbuh sama rata (flex: grow shrink basis) */
.stat {
  background: white;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
}
.stat b { font-size: 22px; }

/* TODO 3: kartu utama mengambil sisa ruang dua kali lebih banyak */
.utama { background: #2b6cff; color: white; }`
    },
    solusi: {
      css: DASAR + `
body { background: #f4f5fb; }

.cari { display: flex; gap: 8px; margin-bottom: 16px; }
.cari input { flex-grow: 1; padding: 10px; border: 1px solid #c8ccda; border-radius: 8px; font: inherit; }
.cari button { padding: 10px 16px; border: 0; border-radius: 8px; background: #2b6cff; color: white; font: inherit; }

.statistik { display: flex; flex-wrap: wrap; gap: 12px; }
.stat {
  flex: 1 1 180px;
  background: white;
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
}
.stat b { font-size: 22px; }

.utama { flex-grow: 2; background: #2b6cff; color: white; }`
    },
    cek: [
      ['Kolom pencarian mengisi sisa ruang; tombol tetap selebar isinya di kanan.', async T => { await lebar(T, 800); const c = T.box('.cari'), i = T.box('.cari input'), b = T.box('.cari button'); return near(b.right, c.right) && near(b.left - i.right, 8) && near(i.left, c.left) && b.width < 130; }],
      ['Kartu statistik memenuhi baris: berjajar di layar 800px, bertumpuk di layar 360px.', async T => { await lebar(T, 800); const s = T.box('.statistik'), r = T.$$('.stat').map(x => x.getBoundingClientRect()); const lebarOk = near(r[0].top, r[2].top) && near(r[0].left, s.left) && near(r[2].right, s.right); await lebar(T, 360); const s2 = T.box('.statistik'), r2 = T.$$('.stat').map(x => x.getBoundingClientRect()); return lebarOk && r2[1].top > r2[0].bottom && r2[2].top > r2[1].bottom && r2.every(b => near(b.width, s2.width)); }],
      ['Kartu utama mengambil sisa ruang dua kali lebih banyak (mulai dari 180px).', async T => { await lebar(T, 800); const r = T.$$('.stat').map(x => x.getBoundingClientRect().width); return r[1] > 181 && near(r[0] - 180, 2 * (r[1] - 180), 2) && near(r[1], r[2]); }],
      ['Kartu diatur dengan properti `flex` atau `flex-basis` 180px, bukan `width`.', T => /\.stat\s*\{[^}]*flex(-basis)?\s*:[^;]*180px/.test(css(T))]
    ]
  }
};
M['flex-basis, flex-grow, and flex'] = {
  intinya: 'Bayangkan membagi sisa kue: `flex-basis` adalah potongan awal setiap orang, dan `flex-grow` adalah berapa bagian sisa kue yang ia ambil. Yang `flex-grow`-nya 0 tidak dapat tambahan, yang 2 dapat dua kali lipat dari yang 1. `flex: 1 1 180px` menyingkat semuanya.',
  langkah: [
    {t:'Di `.cari input`, tambahkan `flex-grow: 1;` di awal aturannya. Kolom pencarian langsung mengisi sisa ruang, dan tombol terdorong ke kanan.', p:'css',
     dari:'.cari input { padding: 10px; border: 1px solid #c8ccda; border-radius: 8px; font: inherit; }', jadi:'.cari input { flex-grow: 1; padding: 10px; border: 1px solid #c8ccda; border-radius: 8px; font: inherit; }',
     cek:async T => { await lebar(T, 800); const c = T.box('.cari'), i = T.box('.cari input'), b = T.box('.cari button'); return near(b.right, c.right) && near(b.left - i.right, 8) && b.width < 130; }, why:'Kolom pencarian belum mengisi sisa ruang (tombol seharusnya berada di ujung kanan).'},
    {t:'Di awal aturan `.stat`, tambahkan `flex: 1 1 180px;`. Di layar lebar kartu memenuhi baris; perkecil preview, kartu bertumpuk.', p:'css',
     dari:'.stat {\n  background: white;', jadi:'.stat {\n  flex: 1 1 180px;\n  background: white;',
     cek:async T => { await lebar(T, 800); const s = T.box('.statistik'), r = T.$$('.stat').map(x => x.getBoundingClientRect()); const ok = near(r[0].top, r[2].top) && near(r[2].right, s.right); await lebar(T, 360); const s2 = T.box('.statistik'), r2 = T.$$('.stat').map(x => x.getBoundingClientRect()); return {ok:ok && r2[1].top > r2[0].bottom && near(r2[0].width, s2.width), why:!ok ? 'Di layar 800px kartu belum memenuhi baris.' : 'Di layar 360px kartu seharusnya bertumpuk selebar layar.'}; }},
    {t:'Di `.utama`, tambahkan `flex-grow: 2;`. Kartu pengunjung sekarang mengambil sisa ruang dua kali lebih banyak.', p:'css',
     dari:'.utama { background: #2b6cff; color: white; }', jadi:'.utama { flex-grow: 2; background: #2b6cff; color: white; }',
     cek:async T => { await lebar(T, 800); const r = T.$$('.stat').map(x => x.getBoundingClientRect().width); return r[1] > 181 && near(r[0] - 180, 2 * (r[1] - 180), 2); }, why:'Tambahan lebar kartu utama (di atas 180px) seharusnya dua kali tambahan lebar kartu lain.'}
  ]
};
})();
