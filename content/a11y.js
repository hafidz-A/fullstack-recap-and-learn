(() => {
const C = window.CONTENT = window.CONTENT || {};
const BASE = `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
  color: #1f2330;
  background: white;
}`;

// Rasio kontras WCAG antara warna teks elemen dan latar efektifnya.
const rgb = s => (s.match(/[\d.]+/g) || [0, 0, 0, 0]).map(Number);
const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const bgOf = (T, el) => { for (let x = el; x && x.nodeType === 1; x = x.parentElement) { const c = rgb(T.css(x, 'background-color')); if (c.length < 4 || c[3] > 0) return c; } return [255, 255, 255]; };
const ratio = (T, sel) => { const el = typeof sel === 'string' ? T.$(sel) : sel; if (!el) return 0; const a = lum(rgb(T.css(el, 'color'))), b = lum(bgOf(T, el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };

C['Text contrast'] = {
  teori: [
    'Kontras teks adalah perbedaan kecerahan antara warna teks dan warna latarnya. Teks dengan kontras rendah, misalnya abu-abu muda di atas putih, sulit dibaca oleh pengguna dengan gangguan penglihatan, pengguna lanjut usia, maupun siapa saja yang membaca di bawah sinar matahari.',
    'Pedoman WCAG menetapkan rasio kontras minimal 4.5:1 untuk teks biasa dan 3:1 untuk teks besar (sekitar 24px, atau 18.5px tebal). Rasio dihitung dari luminans kedua warna, dengan nilai dari 1:1 (tanpa kontras) hingga 21:1 (hitam di atas putih).',
    'Rasio dapat diperiksa dengan DevTools: pilih elemen, klik kotak warna pada panel Styles, dan lihat nilai "Contrast ratio". Untuk memperbaikinya, gelapkan teks atau latar tanpa mengubah karakter desain secara keseluruhan.'
  ],
  poin: [
    'Minimal 4.5:1 untuk teks biasa, 3:1 untuk teks besar.',
    'Periksa dengan DevTools (Contrast ratio).',
    'Jangan mengandalkan warna yang "terlihat cukup" di layar Anda sendiri.'
  ],
  contoh: {
    ket: 'Rasio kontras setiap contoh dihitung oleh JavaScript. Ubah warna di `style.css` untuk melihat rasionya berubah.',
    html: `<p class="sampel buruk">Abu-abu muda di atas putih</p>
<p class="sampel sedang">Abu-abu sedang di atas putih</p>
<p class="sampel baik">Abu-abu gelap di atas putih</p>
<p class="sampel tombol">Putih di atas biru</p>`,
    css: `${BASE}
.sampel { padding: 8px 12px; border-radius: 8px; border: 1px solid #eee; }
.buruk { color: #b5b5b5; }
.sedang { color: #8a8a8a; }
.baik { color: #595959; }
.tombol { color: white; background: #2b6cff; }`,
    js: `function luminans(warna) {
  const [r, g, b] = warna.match(/\\d+/g).map(Number).map(function (v) {
    v = v / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

for (const el of document.querySelectorAll(".sampel")) {
  const gaya = getComputedStyle(el);
  const latar = gaya.backgroundColor === "rgba(0, 0, 0, 0)" ? "rgb(255, 255, 255)" : gaya.backgroundColor;
  const a = luminans(gaya.color);
  const b = luminans(latar);
  const rasio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  el.textContent += " → " + rasio.toFixed(2) + ":1 " + (rasio >= 4.5 ? "✓" : "✗");
}`
  },
  tantangan: {
    judul: 'Kartu promo yang sulit dibaca',
    latar: 'Tim pemasaran meluncurkan kartu promo dengan warna pastel. Banyak pelanggan, terutama yang membuka di ponsel saat di luar ruangan, melaporkan bahwa tulisannya hampir tidak terbaca. Audit menunjukkan seluruh teks pada kartu berkontras di bawah 4.5:1.',
    tugas: [
      'Ubah warna teks (dan bila perlu warna latar) sehingga judul, deskripsi, tombol, dan catatan kecil masing-masing memiliki kontras minimal 4.5:1.',
      'Pertahankan nuansa desain: latar kartu tetap terang dan tombol tetap berwarna kuning atau oranye.'
    ],
    awal: {
      html: `<div class="kartu">
  <h3 class="judul">Diskon 30% Akhir Pekan</h3>
  <p class="deskripsi">Berlaku untuk semua produk perawatan kulit hingga Minggu malam.</p>
  <a class="tombol" href="#">Belanja sekarang</a>
  <small class="catatan">Syarat dan ketentuan berlaku.</small>
</div>`,
      css: `${BASE}
.kartu {
  background: #fffaf0;
  border-radius: 16px;
  padding: 16px 20px;
  width: 300px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

/* TODO: perbaiki warna-warna di bawah agar kontrasnya minimal 4.5:1 */
.judul { color: #f4a3a3; }
.deskripsi { color: #b8b8b8; }
.tombol {
  display: inline-block;
  background: #ffd24a;
  color: white;
  padding: 8px 14px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
}
.catatan { display: block; margin-top: 10px; color: #d6d6d6; }`,
      js: ''
    },
    solusi: {
      css: `${BASE}
.kartu {
  background: #fffaf0;
  border-radius: 16px;
  padding: 16px 20px;
  width: 300px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

.judul { color: #b3261e; }
.deskripsi { color: #4a4a4a; }
.tombol {
  display: inline-block;
  background: #ffd24a;
  color: #1f2330;
  padding: 8px 14px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
}
.catatan { display: block; margin-top: 10px; color: #6b6b6b; }`
    },
    cek: [
      ['Judul berkontras minimal 4.5:1.', T => ratio(T, '.judul') >= 4.5],
      ['Deskripsi berkontras minimal 4.5:1.', T => ratio(T, '.deskripsi') >= 4.5],
      ['Teks tombol berkontras minimal 4.5:1 terhadap latar tombol.', T => ratio(T, '.tombol') >= 4.5],
      ['Catatan kecil berkontras minimal 4.5:1.', T => ratio(T, '.catatan') >= 4.5],
      ['Latar kartu tetap terang.', T => lum(bgOf(T, T.$('.kartu'))) > 0.7]
    ]
  }
};

C['Alternative text for images'] = {
  teori: [
    'Atribut `alt` berisi teks pengganti gambar. Teks ini dibacakan oleh pembaca layar (screen reader), ditampilkan bila gambar gagal dimuat, dan dipakai mesin pencari untuk memahami isi gambar.',
    'Isi `alt` dengan informasi yang disampaikan gambar dalam konteksnya, bukan sekadar nama berkas atau kata "gambar". Untuk gambar di dalam tautan, `alt` menjelaskan tujuan tautan, misalnya logo yang mengarah ke beranda diberi `alt="Beranda TokoKita"`.',
    'Gambar yang murni dekoratif tetap harus memiliki atribut `alt`, tetapi dengan nilai kosong: `alt=""`. Nilai kosong memberi tahu pembaca layar untuk melewatinya. Bila atribut `alt` tidak ditulis sama sekali, pembaca layar justru membacakan nama berkasnya.'
  ],
  poin: [
    'Deskripsikan informasi atau fungsi gambar.',
    'Gambar dalam tautan: jelaskan tujuan tautan.',
    'Gambar dekoratif: `alt=""`, jangan dihilangkan.'
  ],
  contoh: {
    ket: 'Gambar kedua tidak dapat dimuat, sehingga browser menampilkan teks `alt`-nya.',
    html: `<img src="images/pantai.webp" alt="Pantai berpasir putih dengan air laut biru jernih" width="220">
<img src="images/tidak-ada.webp" alt="Grafik: pengunjung naik 40% pada bulan Juni" width="220">
<img src="images/space.webp" alt="" width="60">`,
    css: `${BASE}
img { display: block; margin-bottom: 8px; border-radius: 8px; }`,
    js: ''
  },
  tantangan: {
    judul: 'Halaman produk untuk pembaca layar',
    latar: 'Seorang pelanggan tunanetra mengeluh bahwa halaman produk toko daring hanya dibacakan sebagai "sepatu titik webp, tautan logo titik png". Seluruh gambar pada halaman perlu diberi teks alternatif yang tepat.',
    tugas: [
      'Beri `alt` deskriptif pada foto produk (jelaskan apa yang terlihat, bukan nama berkas).',
      'Beri `alt` pada logo yang menjelaskan tujuan tautannya (beranda toko).',
      'Ornamen bintang hanya hiasan: beri `alt` kosong.'
    ],
    awal: {
      html: `<header>
  <a href="#"><img class="logo" src="images/logo.png"></a>
</header>

<!-- TODO: lengkapi atribut alt pada ketiga gambar -->
<div class="produk">
  <img class="ornamen" src="images/space.webp">
  <img class="foto" src="images/sepatu.webp">
  <h3>Sepatu Lari Ringan</h3>
  <p>Rp489.000</p>
</div>`,
      css: `${BASE}
.logo { width: 40px; }
.produk { position: relative; width: 220px; }
.foto { width: 220px; border-radius: 12px; display: block; }
.ornamen { position: absolute; right: -8px; top: -8px; width: 34px; border-radius: 50%; }`,
      js: ''
    },
    solusi: {
      html: `<header>
  <a href="#"><img class="logo" src="images/logo.png" alt="Beranda TokoKita"></a>
</header>

<div class="produk">
  <img class="ornamen" src="images/space.webp" alt="">
  <img class="foto" src="images/sepatu.webp" alt="Sepatu lari berwarna merah dengan sol putih, tampak samping">
  <h3>Sepatu Lari Ringan</h3>
  <p>Rp489.000</p>
</div>`
    },
    cek: [
      ['Foto produk memiliki alt deskriptif (minimal 3 kata, bukan nama berkas).', T => { const a = (T.$('.foto')?.getAttribute('alt') || '').trim(); return a.split(/\s+/).length >= 3 && !/\.(webp|png|jpe?g)|^gambar$|^foto$/i.test(a); }],
      ['Logo memiliki alt yang menjelaskan tujuan tautan.', T => { const a = (T.$('.logo')?.getAttribute('alt') || '').trim(); return a.length >= 4 && !/\.(png|webp)|^logo$/i.test(a); }],
      ['Ornamen memakai alt kosong (atributnya tetap ada).', T => T.$('.ornamen')?.getAttribute('alt') === ''],
      ['Ketiga gambar tetap tampil.', T => T.$$('img').length === 3 && T.srcOf('.foto') === 'images/sepatu.webp']
    ]
  }
};

C['Semantic HTML'] = {
  teori: [
    'HTML semantik berarti memakai elemen sesuai maknanya: `<header>` untuk kepala halaman, `<nav>` untuk navigasi, `<main>` untuk konten utama, `<article>` dan `<section>` untuk bagian isi, `<footer>` untuk kaki halaman, dan `<button>` untuk tombol.',
    'Elemen-elemen ini membentuk "landmark" yang dapat dilompati pengguna pembaca layar, seperti daftar isi halaman. Halaman yang seluruhnya tersusun dari `<div>` terlihat sama secara visual, tetapi tidak memiliki struktur bagi teknologi bantu maupun mesin pencari.',
    'Contoh yang paling sering keliru adalah tombol palsu, yaitu `<div onclick="...">`. Elemen ini tidak dapat difokuskan dengan Tab, tidak merespons Enter atau Spasi, dan tidak diumumkan sebagai tombol. `<button>` menyediakan semua itu secara bawaan.'
  ],
  poin: [
    'Gunakan `header`, `nav`, `main`, `footer` sebagai kerangka.',
    'Tindakan memakai `<button>`, perpindahan halaman memakai `<a>`.',
    'Tampilan diatur CSS, makna diatur HTML.'
  ],
  contoh: {
    ket: 'Kerangka halaman semantik. Tombol dapat dicapai dengan Tab dan diaktifkan dengan Enter.',
    html: `<header>
  <h1>Kedai Kopi Senja</h1>
  <nav>
    <a href="#">Menu</a>
    <a href="#">Lokasi</a>
  </nav>
</header>
<main>
  <article>
    <h2>Kopi susu gula aren</h2>
    <p>Racikan andalan kami sejak 2019.</p>
    <button id="pesan">Pesan</button>
  </article>
</main>
<footer>© 2026 Kedai Kopi Senja</footer>`,
    css: `${BASE}
header, main, footer { border: 1px dashed #aab; border-radius: 8px; padding: 6px 12px; margin-bottom: 6px; }
nav a { margin-right: 10px; }`,
    js: `document.getElementById("pesan").addEventListener("click", function () {
  document.getElementById("pesan").textContent = "Dipesan ✓";
});`
  },
  tantangan: {
    judul: 'Merapikan halaman penuh div',
    latar: 'Halaman pendaftaran kursus dibuat seluruhnya dengan `<div>`. Pengguna keyboard tidak dapat menekan tombol "Daftar", dan pembaca layar tidak menemukan navigasi maupun konten utama. Tampilan harus tetap sama setelah diperbaiki.',
    tugas: [
      'Ganti `<div>` pembungkus dengan `<header>`, `<nav>`, `<main>`, dan `<footer>` yang sesuai (kelasnya boleh dipertahankan).',
      'Ganti tombol palsu `<div class="tombol">` menjadi `<button class="tombol">` agar dapat difokuskan dan diaktifkan dengan keyboard.'
    ],
    awal: {
      html: `<!-- TODO: ganti div-div berikut dengan elemen semantik yang tepat -->
<div class="kepala">
  <h1>Kursus Web Dasar</h1>
  <div class="navigasi">
    <a href="#">Materi</a>
    <a href="#">Mentor</a>
    <a href="#">Harga</a>
  </div>
</div>

<div class="isi">
  <h2>Belajar membuat situs dalam 8 minggu</h2>
  <p>Kelas daring dengan proyek nyata setiap pekan.</p>
  <div class="tombol" onclick="daftar()">Daftar sekarang</div>
  <p id="pesan"></p>
</div>

<div class="kaki">© 2026 Kursus Web Dasar</div>`,
      css: `${BASE}
.kepala { background: #1b1442; color: white; padding: 10px 16px; border-radius: 12px; }
.kepala h1 { margin: 0 0 6px; font-size: 22px; }
.navigasi a { color: #ffd24a; margin-right: 12px; }
.isi { padding: 6px 4px; }
.tombol {
  display: inline-block;
  background: #12a35a;
  color: white;
  border: 0;
  border-radius: 8px;
  padding: 10px 16px;
  font: bold 15px Arial, sans-serif;
  cursor: pointer;
}
.kaki { color: #555; font-size: 13px; border-top: 1px solid #ddd; padding-top: 8px; }`,
      js: `function daftar() {
  document.getElementById("pesan").textContent = "Terima kasih, formulir pendaftaran akan dikirim ke email Anda.";
}`
    },
    solusi: {
      html: `<header class="kepala">
  <h1>Kursus Web Dasar</h1>
  <nav class="navigasi">
    <a href="#">Materi</a>
    <a href="#">Mentor</a>
    <a href="#">Harga</a>
  </nav>
</header>

<main class="isi">
  <h2>Belajar membuat situs dalam 8 minggu</h2>
  <p>Kelas daring dengan proyek nyata setiap pekan.</p>
  <button class="tombol" onclick="daftar()">Daftar sekarang</button>
  <p id="pesan"></p>
</main>

<footer class="kaki">© 2026 Kursus Web Dasar</footer>`
    },
    cek: [
      ['Terdapat `<header>` yang memuat judul utama.', T => !!T.$('header h1')],
      ['Tautan berada di dalam `<nav>`.', T => T.$$('nav a').length === 3],
      ['Konten utama berada di dalam `<main>`, dan ada `<footer>`.', T => !!T.$('main h2') && !!T.$('footer')],
      ['"Daftar sekarang" adalah `<button>` yang tetap berfungsi.', T => { const b = T.$$('button').find(x => /Daftar sekarang/.test(x.textContent)); if (!b) return false; b.click(); return /Terima kasih/.test(T.text('#pesan')); }]
    ]
  }
};

C['Font-size: rem'] = {
  teori: [
    'Satuan `rem` (root em) bernilai relatif terhadap ukuran huruf elemen akar `<html>`. Ukuran bawaan browser umumnya 16px, sehingga `1rem` = 16px, `1.5rem` = 24px, dan `0.875rem` = 14px.',
    'Keunggulannya terkait aksesibilitas: banyak pengguna, terutama pengguna lanjut usia atau dengan penglihatan lemah, menaikkan ukuran huruf bawaan di pengaturan browser. Teks yang ditulis dalam `rem` ikut membesar mengikuti pengaturan itu, sedangkan teks dalam `px` tetap pada ukurannya.',
    'Untuk mengonversi, bagi nilai piksel dengan 16: 32px menjadi 2rem, 20px menjadi 1.25rem. Satuan `rem` juga cocok untuk `padding` dan `margin` agar jarak ikut menyesuaikan ukuran teks.'
  ],
  poin: [
    '`1rem` = ukuran huruf `<html>` (bawaan 16px).',
    'Teks ber-`rem` mengikuti pengaturan ukuran huruf pengguna.',
    'Konversi: px ÷ 16.'
  ],
  contoh: {
    ket: 'Penggeser meniru pengaturan ukuran huruf di browser. Judul ber-`rem` ikut membesar, sedangkan teks ber-`px` tidak.',
    html: `<label>Ukuran huruf browser: <input id="akar" type="range" min="12" max="28" value="16"> <span id="nilai">16px</span></label>
<h2 class="rem">Judul 1.5rem</h2>
<h2 class="px">Judul 24px</h2>`,
    css: `${BASE}
.rem { font-size: 1.5rem; }
.px { font-size: 24px; color: #888; }`,
    js: `document.getElementById("akar").addEventListener("input", function (e) {
  document.documentElement.style.fontSize = e.target.value + "px";
  document.getElementById("nilai").textContent = e.target.value + "px";
});`
  },
  tantangan: {
    judul: 'Artikel yang tidak dapat diperbesar',
    latar: 'Portal berita menerima keluhan dari pembaca lanjut usia: meskipun ukuran huruf di pengaturan browser sudah diperbesar, teks artikel tetap kecil. Penyebabnya, semua ukuran huruf ditulis dalam piksel.',
    tugas: [
      'Ubah semua `font-size` dalam `px` menjadi `rem` dengan ukuran yang setara (bagi 16).',
      'Pada ukuran bawaan 16px tampilannya harus sama persis seperti sebelumnya.'
    ],
    awal: {
      html: `<article>
  <h1>Harga Cabai Turun Menjelang Akhir Tahun</h1>
  <p class="meta">Selasa, 1 Desember · 3 menit baca</p>
  <p>Pasokan dari sentra produksi di Jawa Tengah kembali normal setelah musim panen.</p>
</article>`,
      css: `${BASE}

/* TODO: ganti setiap ukuran px menjadi rem */
h1 { font-size: 28px; }
p { font-size: 18px; line-height: 1.5; }
.meta { font-size: 14px; color: #555; }`,
      js: ''
    },
    solusi: {
      css: `${BASE}

h1 { font-size: 1.75rem; }
p { font-size: 1.125rem; line-height: 1.5; }
.meta { font-size: 0.875rem; color: #555; }`
    },
    cek: [
      ['Pada ukuran bawaan: judul 28px, paragraf 18px, meta 14px.', T => T.px(T.css('h1', 'font-size')) === 28 && T.px(T.css('article p:not(.meta)', 'font-size')) === 18 && T.px(T.css('.meta', 'font-size')) === 14],
      ['Bila pengguna memperbesar huruf ke 20px, semua teks ikut membesar (35 / 22.5 / 17.5).', T => { T.d.documentElement.style.fontSize = '20px'; const ok = T.px(T.css('h1', 'font-size')) === 35 && T.px(T.css('article p:not(.meta)', 'font-size')) === 22.5 && T.px(T.css('.meta', 'font-size')) === 17.5; T.d.documentElement.style.fontSize = ''; return ok; }],
      ['Tidak ada lagi `font-size` dalam px di `style.css`.', T => !/font-size\s*:\s*[\d.]+px/.test(T.files['style.css'])]
    ]
  }
};

C['Accessible links'] = {
  teori: [
    'Teks tautan harus menjelaskan tujuannya sendiri. Pengguna pembaca layar sering membuka daftar semua tautan di halaman, sehingga tautan bertuliskan "klik di sini" atau "selengkapnya" terdengar berulang tanpa makna. Tulis tujuan tautan, misalnya "Unduh jadwal kuliah (PDF)".',
    'Tautan juga harus dapat dibedakan dari teks biasa tanpa mengandalkan warna saja, karena sebagian pengguna tidak dapat membedakan warna tertentu. Cara paling umum adalah mempertahankan garis bawah pada tautan di dalam paragraf.',
    'Pastikan pula tautan terlihat jelas saat difokuskan dengan keyboard. Jangan menghapus `outline` tanpa menggantinya dengan penanda fokus lain.'
  ],
  poin: [
    'Teks tautan menjelaskan tujuan; hindari "klik di sini".',
    'Bedakan dari teks biasa, misalnya dengan garis bawah.',
    'Jangan hilangkan penanda fokus.'
  ],
  contoh: {
    ket: 'Perbandingan tautan yang tidak jelas dan tautan yang deskriptif.',
    html: `<p><b>Kurang baik:</b> Jadwal ujian sudah terbit. <a href="#" class="buruk">Klik di sini</a>.</p>
<p><b>Baik:</b> <a href="#">Unduh jadwal ujian semester ganjil (PDF)</a>.</p>`,
    css: `${BASE}
a { color: #1a56db; }
.buruk { text-decoration: none; color: inherit; }`,
    js: ''
  },
  tantangan: {
    judul: 'Tautan pengumuman kampus',
    latar: 'Halaman pengumuman kampus memiliki tiga tautan bertuliskan "di sini" dan "baca selengkapnya". Selain itu, desainer menghapus garis bawah dan memberi warna yang sama dengan teks, sehingga tautan tidak dapat dikenali.',
    tugas: [
      'Ubah teks setiap tautan agar menjelaskan tujuannya (minimal 3 kata, tanpa "di sini" atau "selengkapnya").',
      'Perbaiki CSS agar tautan bergaris bawah dan berwarna berbeda dari teks paragraf.'
    ],
    awal: {
      html: `<h2>Pengumuman</h2>
<!-- TODO 1: tulis ulang teks ketiga tautan -->
<p>Pendaftaran wisuda dibuka hingga 20 Desember. Formulir dapat diunduh <a href="/wisuda.pdf">di sini</a>.</p>
<p>Perpustakaan tutup selama libur akhir tahun. <a href="/perpustakaan">Baca selengkapnya</a></p>
<p>Beasiswa prestasi tahun 2027 telah dibuka. Info lengkap <a href="/beasiswa">klik di sini</a>.</p>`,
      css: `${BASE}
p { color: #1f2330; line-height: 1.6; }

/* TODO 2: tautan harus bergaris bawah dan berwarna berbeda */
a {
  color: #1f2330;
  text-decoration: none;
}`,
      js: ''
    },
    solusi: {
      html: `<h2>Pengumuman</h2>
<p>Pendaftaran wisuda dibuka hingga 20 Desember. <a href="/wisuda.pdf">Unduh formulir pendaftaran wisuda (PDF)</a>.</p>
<p>Perpustakaan tutup selama libur akhir tahun. <a href="/perpustakaan">Lihat jadwal layanan perpustakaan</a></p>
<p>Beasiswa prestasi tahun 2027 telah dibuka. <a href="/beasiswa">Baca persyaratan beasiswa prestasi 2027</a>.</p>`,
      css: `${BASE}
p { color: #1f2330; line-height: 1.6; }

a {
  color: #1a56db;
  text-decoration: underline;
}`
    },
    cek: [
      ['Tidak ada tautan bertuliskan "di sini" atau "selengkapnya".', T => T.$$('a').length === 3 && T.$$('a').every(a => !/di sini|selengkapnya/i.test(a.textContent))],
      ['Setiap tautan terdiri atas minimal 3 kata.', T => T.$$('a').length === 3 && T.$$('a').every(a => a.textContent.trim().split(/\s+/).length >= 3)],
      ['Tautan bergaris bawah.', T => T.$$('a').every(a => /underline/.test(T.css(a, 'text-decoration-line')))],
      ['Warna tautan berbeda dari warna paragraf.', T => T.css('a', 'color') !== T.css('p', 'color')]
    ]
  }
};

C['Accessible form fields'] = {
  teori: [
    'Setiap kolom isian membutuhkan label yang terlihat dan terhubung secara terprogram. Caranya, beri `id` pada input dan tulis `<label for="id-tersebut">`. Dengan hubungan ini, pembaca layar membacakan label saat kolom difokuskan, dan mengeklik label akan memfokuskan kolom.',
    '`placeholder` bukan pengganti label. Teksnya menghilang saat pengguna mulai mengetik, warnanya biasanya berkontras rendah, dan tidak semua pembaca layar membacakannya.',
    'Gunakan pula `type` yang tepat, seperti `email`, `tel`, atau `number`, agar ponsel menampilkan papan ketik yang sesuai dan browser dapat memvalidasi isian. Pada kotak centang, label yang dapat diklik juga memperbesar area sentuh.'
  ],
  poin: [
    '`<label for="x">` + `<input id="x">`.',
    'Placeholder hanya petunjuk tambahan, bukan label.',
    'Gunakan `type` yang sesuai.'
  ],
  contoh: {
    ket: 'Klik teks label: kolom yang terhubung akan mendapat fokus.',
    html: `<label for="nama">Nama lengkap</label>
<input id="nama" autocomplete="name">

<label for="telp">Nomor WhatsApp</label>
<input id="telp" type="tel" placeholder="08xxxxxxxxxx">

<label><input type="checkbox"> Kirimi saya info promo</label>`,
    css: `${BASE}
label { display: block; margin-top: 10px; }
input:not([type=checkbox]) { display: block; padding: 8px; margin-top: 4px; border: 1px solid #889; border-radius: 6px; }
input:focus { outline: 3px solid #ffd24a; }`,
    js: ''
  },
  tantangan: {
    judul: 'Formulir langganan buletin',
    latar: 'Formulir langganan buletin hanya memakai placeholder. Pengguna pembaca layar mendengar "kolom edit, kosong" tanpa keterangan, dan pengguna lain lupa isian yang diminta setelah mulai mengetik.',
    tugas: [
      'Tambahkan `<label>` yang terlihat dan terhubung (melalui `for` dan `id`) untuk kolom nama dan email.',
      'Ubah kolom email agar memakai `type="email"`.',
      'Hubungkan teks persetujuan dengan kotak centangnya sehingga teks tersebut dapat diklik.'
    ],
    awal: {
      html: `<form>
  <!-- TODO: tambahkan label untuk setiap kolom -->
  <input placeholder="Nama">
  <input placeholder="Email">
  <input type="checkbox"> Saya bersedia menerima buletin mingguan
  <button>Berlangganan</button>
</form>`,
      css: `${BASE}
form { width: 280px; }
label { display: block; margin-top: 10px; font-weight: bold; }
input:not([type=checkbox]) { display: block; width: 100%; box-sizing: border-box; padding: 8px; margin-top: 4px; border: 1px solid #889; border-radius: 6px; }
button { margin-top: 12px; background: #7a4dff; color: white; border: 0; border-radius: 8px; padding: 9px 14px; }`,
      js: ''
    },
    solusi: {
      html: `<form>
  <label for="nama">Nama</label>
  <input id="nama" placeholder="Nama">

  <label for="email">Email</label>
  <input id="email" type="email" placeholder="Email">

  <label><input type="checkbox"> Saya bersedia menerima buletin mingguan</label>
  <button>Berlangganan</button>
</form>`
    },
    cek: [
      ['Kolom nama dan email masing-masing memiliki label yang terhubung dan tidak kosong.', T => { const i = T.$$('input:not([type=checkbox])'); return i.length === 2 && i.every(x => x.labels && x.labels.length && x.labels[0].textContent.trim().length > 1); }],
      ['Label terlihat di layar.', T => T.$$('input:not([type=checkbox])').every(x => x.labels && x.labels.length && T.box(x.labels[0]).height > 0)],
      ['Kolom email memakai `type="email"`.', T => T.$$('input').some(x => x.type === 'email' && /email/i.test(x.labels?.[0]?.textContent || ''))],
      ['Mengeklik teks persetujuan mencentang kotaknya.', T => { const c = T.$('input[type=checkbox]'); if (!c || !c.labels || !c.labels.length) return false; const before = c.checked; c.labels[0].click(); return c.checked !== before; }]
    ]
  }
};

C['Skip navigation link'] = {
  teori: [
    'Pengguna keyboard berpindah antarelemen dengan tombol Tab. Pada halaman dengan menu navigasi panjang, mereka harus menekan Tab berkali-kali melewati setiap tautan menu sebelum sampai ke konten utama, dan hal ini berulang di setiap halaman.',
    'Tautan lewati (skip link) mengatasi masalah tersebut. Tautan ini ditempatkan sebagai elemen pertama di `<body>`, mengarah ke `id` konten utama (misalnya `<a href="#konten">Langsung ke konten utama</a>` dan `<main id="konten">`), dan disembunyikan secara visual sampai mendapat fokus.',
    'Jangan menyembunyikannya dengan `display: none`, karena elemen tersebut tidak dapat difokuskan. Teknik yang benar adalah memindahkannya ke luar layar, misalnya dengan `position: absolute` dan `top` negatif, lalu memunculkannya kembali dengan `:focus`.'
  ],
  poin: [
    'Elemen pertama di `<body>`, mengarah ke `#id` konten utama.',
    'Disembunyikan di luar layar, muncul saat `:focus`.',
    'Jangan memakai `display: none`.'
  ],
  contoh: {
    ket: 'Klik area pratinjau lalu tekan Tab: tautan lewati muncul di pojok kiri atas.',
    html: `<a class="lewati" href="#konten">Langsung ke konten utama</a>
<nav>
  <a href="#">Beranda</a> <a href="#">Berita</a> <a href="#">Olahraga</a> <a href="#">Teknologi</a>
</nav>
<main id="konten" tabindex="-1">
  <h2>Konten utama</h2>
</main>`,
    css: `${BASE}
.lewati {
  position: absolute;
  top: -60px;
  left: 8px;
  background: #1b1442;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
}
.lewati:focus { top: 8px; }
nav { margin-top: 40px; }`,
    js: ''
  },
  tantangan: {
    judul: 'Lompati menu pada portal pemerintah daerah',
    latar: 'Portal layanan pemerintah daerah memiliki 12 tautan menu sebelum konten. Pengguna yang hanya memakai keyboard harus menekan Tab 12 kali di setiap halaman untuk sampai ke formulir layanan. Tim diminta menambahkan tautan lewati.',
    tugas: [
      'Tambahkan tautan "Langsung ke konten utama" sebagai elemen pertama di dalam `<body>`, yang mengarah ke `<main>` (beri `main` sebuah `id`).',
      'Sembunyikan tautan tersebut di luar layar dan munculkan di bagian atas halaman saat mendapat fokus (`:focus`). Jangan gunakan `display: none`.'
    ],
    awal: {
      html: `<!-- TODO 1: tambahkan tautan lewati di sini, sebelum <header> -->
<header>
  <nav>
    <a href="#">Beranda</a> <a href="#">Profil</a> <a href="#">KTP</a> <a href="#">KK</a>
    <a href="#">Akta</a> <a href="#">Pajak</a> <a href="#">Izin Usaha</a> <a href="#">Kesehatan</a>
    <a href="#">Pendidikan</a> <a href="#">Berita</a> <a href="#">Pengaduan</a> <a href="#">Kontak</a>
  </nav>
</header>
<main>
  <h2>Layanan Perpanjangan KTP</h2>
  <p>Isi formulir berikut untuk menjadwalkan kunjungan.</p>
</main>`,
      css: `${BASE}
nav a { display: inline-block; margin: 0 8px 6px 0; color: #1a56db; }
main { border-top: 2px solid #eee; margin-top: 8px; }

/* TODO 2: gaya tautan lewati (tersembunyi, muncul saat :focus) */
`,
      js: ''
    },
    solusi: {
      html: `<a class="lewati" href="#konten">Langsung ke konten utama</a>
<header>
  <nav>
    <a href="#">Beranda</a> <a href="#">Profil</a> <a href="#">KTP</a> <a href="#">KK</a>
    <a href="#">Akta</a> <a href="#">Pajak</a> <a href="#">Izin Usaha</a> <a href="#">Kesehatan</a>
    <a href="#">Pendidikan</a> <a href="#">Berita</a> <a href="#">Pengaduan</a> <a href="#">Kontak</a>
  </nav>
</header>
<main id="konten">
  <h2>Layanan Perpanjangan KTP</h2>
  <p>Isi formulir berikut untuk menjadwalkan kunjungan.</p>
</main>`,
      css: `${BASE}
nav a { display: inline-block; margin: 0 8px 6px 0; color: #1a56db; }
main { border-top: 2px solid #eee; margin-top: 8px; }

.lewati {
  position: absolute;
  top: -60px;
  left: 8px;
  background: #1b1442;
  color: white;
  padding: 8px 12px;
  border-radius: 8px;
}
.lewati:focus { top: 8px; }`
    },
    cek: [
      ['Elemen yang pertama kali difokuskan adalah tautan menuju `<main>`.', T => { const f = T.$('a[href], button, input'); const id = (f?.getAttribute('href') || '').replace(/^#/, ''); return !!id && f.getAttribute('href').startsWith('#') && !!T.d.getElementById(id) && T.d.getElementById(id).closest('main') !== null && !f.closest('nav'); }],
      ['Saat tidak difokuskan, tautan tidak terlihat di layar (dan tidak memakai display: none).', T => { const f = T.$('a[href^="#"]:not(nav a)'); if (!f || T.css(f, 'display') === 'none') return false; f.blur(); const b = T.box(f); return b.bottom <= 0 || b.right <= 0 || b.left >= T.w.innerWidth || b.width <= 1 || b.height <= 1; }],
      ['Saat difokuskan, tautan muncul di bagian atas halaman.', T => { const f = T.$('a[href^="#"]:not(nav a)'); if (!f) return false; f.focus(); const b = T.box(f); const ok = b.top >= 0 && b.top < 80 && b.left >= 0 && b.width > 20 && b.height > 10; f.blur(); return ok; }]
    ]
  }
};
})();
