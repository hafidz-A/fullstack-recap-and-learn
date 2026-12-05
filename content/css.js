(() => {
const C = window.CONTENT = window.CONTENT || {};
const near = (a, b, t = 2) => Math.abs(a - b) <= t;
const mid = r => ({x:r.left + r.width / 2, y:r.top + r.height / 2});
// mencari deklarasi pada aturan :hover yang mengenai elemen (cara menulis selektor bebas)
const hoverDecl = (T, el, prop) => {
  let v = '';
  const walk = rules => { for (const r of rules) { if (r.cssRules && !r.selectorText) walk(r.cssRules); else if (r.selectorText && r.selectorText.includes(':hover')) { const sel = r.selectorText.split(',').filter(s => s.includes(':hover')).map(s => s.replace(/:hover/g, '')).join(','); try { if (el.matches(sel) && r.style.getPropertyValue(prop)) v = r.style.getPropertyValue(prop); } catch (e) {} } } };
  for (const s of T.d.styleSheets) { try { walk(s.cssRules); } catch (e) {} }
  return v;
};
const BASE = `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
}`;

C['CSS syntax'] = {
  teori: [
    'CSS (Cascading Style Sheets) mengatur tampilan elemen HTML. Setiap aturan CSS terdiri atas selektor yang menentukan elemen sasaran, diikuti blok deklarasi di dalam kurung kurawal `{ }`.',
    'Setiap deklarasi berbentuk `properti: nilai;`. Titik dua memisahkan properti dari nilainya, sedangkan titik koma mengakhiri deklarasi. Apabila satu tanda baca saja hilang, browser akan mengabaikan deklarasi yang rusak itu, dan sering kali juga deklarasi sesudahnya, tanpa menampilkan pesan galat.',
    'CSS umumnya ditulis dalam berkas terpisah, misalnya `style.css`, lalu dihubungkan ke HTML melalui `<link rel="stylesheet" href="style.css">` di dalam `<head>`.'
  ],
  poin: [
    'Bentuk aturan: `selektor { properti: nilai; }`.',
    'Kesalahan tanda baca tidak menimbulkan galat, hanya membuat gaya tidak berlaku.',
    'Satu deklarasi per baris memudahkan pencarian kesalahan.'
  ],
  contoh: {
    ket: 'Satu aturan untuk `h1` dan satu untuk `p`. Ubah nilai warna atau ukuran untuk melihat perubahannya.',
    html: `<h1>Selamat datang</h1>
<p>Ini paragraf pertama yang ditata dengan CSS.</p>`,
    css: `h1 {
  color: #2b6cff;
  font-size: 32px;
}

p {
  color: #444444;
  font-size: 18px;
}`
  },
  tantangan: {
    judul: 'Pengumuman yang tidak berwarna',
    latar: 'Sekolah ingin menampilkan pengumuman libur dengan kotak kuning yang mencolok. CSS-nya sudah ditulis, tetapi kotak tetap polos karena ada beberapa kesalahan sintaksis.',
    tugas: [
      'Temukan dan perbaiki kesalahan tanda baca pada `style.css`.',
      'Kotak pengumuman harus berlatar kuning `#ffd24a`, berteks cokelat tua `#3b2a00`, dan memiliki padding 16px.',
      'Judul di dalamnya harus berukuran 24px.'
    ],
    awal: {
      html: `<div class="pengumuman">
  <h2>Libur Semester</h2>
  <p>Kegiatan belajar dimulai kembali pada 6 Januari.</p>
</div>`,
      css: `/* TODO: ada 3 kesalahan sintaksis pada aturan di bawah. Perbaiki semuanya. */
.pengumuman {
  background-color #ffd24a;
  color: #3b2a00
  padding: 16px;
  border-radius: 12px;

.pengumuman h2 {
  font-size: 24px;
  margin-top: 0;
}`
    },
    solusi: {
      css: `.pengumuman {
  background-color: #ffd24a;
  color: #3b2a00;
  padding: 16px;
  border-radius: 12px;
}

.pengumuman h2 {
  font-size: 24px;
  margin-top: 0;
}`
    },
    cek: [
      ['Latar kotak berwarna kuning `#ffd24a`.', T => T.css('.pengumuman', 'background-color') === 'rgb(255, 210, 74)'],
      ['Teks berwarna cokelat tua `#3b2a00`.', T => T.css('.pengumuman', 'color') === 'rgb(59, 42, 0)'],
      ['Padding kotak 16px.', T => T.css('.pengumuman', 'padding-top') === '16px' && T.css('.pengumuman', 'padding-left') === '16px'],
      ['Judul berukuran 24px.', T => T.css('.pengumuman h2', 'font-size') === '24px']
    ]
  }
};

C['Classes'] = {
  teori: [
    'Kelas (class) adalah label yang dapat dipasang pada banyak elemen sekaligus melalui atribut `class`. Di CSS, kelas dipilih dengan awalan titik, misalnya `.tombol`. Semua elemen yang memiliki kelas tersebut akan mendapatkan gaya yang sama.',
    'Satu elemen dapat memiliki beberapa kelas yang dipisahkan spasi, misalnya `class="tombol tombol-bahaya"`. Pola ini memungkinkan gaya dasar ditulis sekali, lalu variasinya ditambahkan dengan kelas lain.',
    'Nama kelas sebaiknya menjelaskan fungsi atau peran elemen, misalnya `.harga` atau `.kartu-produk`, bukan tampilannya seperti `.merah`, karena tampilan dapat berubah sewaktu-waktu.'
  ],
  poin: [
    'Selektor kelas diawali titik: `.nama-kelas`.',
    'Satu kelas dapat dipakai banyak elemen; satu elemen dapat memiliki banyak kelas.',
    'Beri nama berdasarkan fungsi, bukan tampilan.'
  ],
  contoh: {
    ket: 'Kelas `.tombol` memberi gaya dasar, sedangkan `.tombol-bahaya` menambahkan variasi warna.',
    html: `<button class="tombol">Simpan</button>
<button class="tombol">Bagikan</button>
<button class="tombol tombol-bahaya">Hapus</button>`,
    css: `.tombol {
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 15px;
}

.tombol-bahaya {
  background: #d1372b;
}`
  },
  tantangan: {
    judul: 'Label diskon pada katalog',
    latar: 'Toko daring ingin menandai produk yang sedang diskon dengan label merah kecil. Label harus seragam di semua produk, sehingga cukup ditata satu kali melalui sebuah kelas.',
    tugas: [
      'Pasang kelas `label-diskon` pada kedua `<span>` bertuliskan "Diskon".',
      'Di `style.css`, tata kelas tersebut: latar `#d1372b`, teks putih, padding 2px 8px, dan sudut membulat 999px.'
    ],
    awal: {
      html: `<div class="produk">
  <h3>Kaus Polos Hitam</h3>
  <!-- TODO 1: tambahkan class="label-diskon" -->
  <span>Diskon</span>
</div>
<div class="produk">
  <h3>Topi Rimba</h3>
  <!-- TODO 1: tambahkan class="label-diskon" -->
  <span>Diskon</span>
</div>`,
      css: `${BASE}
.produk {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 4px 12px 12px;
  margin-bottom: 10px;
}

/* TODO 2: buat aturan untuk kelas label-diskon */
`
    },
    solusi: {
      html: `<div class="produk">
  <h3>Kaus Polos Hitam</h3>
  <span class="label-diskon">Diskon</span>
</div>
<div class="produk">
  <h3>Topi Rimba</h3>
  <span class="label-diskon">Diskon</span>
</div>`,
      css: `${BASE}
.produk {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 4px 12px 12px;
  margin-bottom: 10px;
}

.label-diskon {
  background: #d1372b;
  color: white;
  padding: 2px 8px;
  border-radius: 999px;
}`
    },
    cek: [
      ['Kedua label memiliki kelas `label-diskon`.', T => T.$$('span.label-diskon').length === 2],
      ['Label berlatar `#d1372b` dengan teks putih.', T => T.$$('.label-diskon').every(s => T.css(s, 'background-color') === 'rgb(209, 55, 43)' && T.css(s, 'color') === 'rgb(255, 255, 255)')],
      ['Padding 2px 8px dan sudut membulat.', T => { const s = T.$('.label-diskon'); return s && T.css(s, 'padding-top') === '2px' && T.css(s, 'padding-left') === '8px' && T.px(T.css(s, 'border-top-left-radius')) >= 10; }]
    ]
  }
};

C['IDs & utility classes'] = {
  teori: [
    'Atribut `id` memberi nama unik pada satu elemen; dalam satu halaman tidak boleh ada dua elemen dengan `id` yang sama. Di CSS, `id` dipilih dengan awalan pagar, misalnya `#hero`. `id` juga dipakai sebagai tujuan tautan (`href="#hero"`) dan untuk mengambil elemen di JavaScript.',
    'Selektor `id` memiliki spesifisitas (bobot) yang jauh lebih tinggi daripada kelas, sehingga gayanya sulit ditimpa. Karena itu, banyak pengembang memakai `id` untuk keperluan JavaScript dan tautan, sedangkan penataan dilakukan dengan kelas.',
    'Kelas utilitas (utility class) adalah kelas kecil yang hanya melakukan satu hal, misalnya `.teks-tengah { text-align: center; }` atau `.mt-24 { margin-top: 24px; }`. Kelas seperti ini dapat dipasang pada elemen mana pun yang membutuhkan efek tersebut.'
  ],
  poin: [
    '`#id` untuk satu elemen unik; `.kelas` untuk yang dapat dipakai ulang.',
    '`id` berbobot lebih tinggi daripada kelas.',
    'Kelas utilitas: satu kelas, satu fungsi.'
  ],
  contoh: {
    ket: '`#hero` menata satu bagian unik, sedangkan `.teks-tengah` dan `.redup` adalah kelas utilitas yang dipakai di beberapa tempat.',
    html: `<section id="hero">
  <h1 class="teks-tengah">Belajar Coding</h1>
  <p class="teks-tengah redup">Mulai dari nol, sedikit demi sedikit.</p>
</section>
<p class="redup">Catatan: kelas utilitas dapat dipakai di mana saja.</p>`,
    css: `#hero {
  background: #1b1442;
  color: white;
  padding: 16px;
  border-radius: 12px;
}

.teks-tengah {
  text-align: center;
}

.redup {
  opacity: 0.7;
}`
  },
  tantangan: {
    judul: 'Bagian promo dan kelas utilitas',
    latar: 'Halaman utama membutuhkan satu bagian promo yang unik serta beberapa teks yang harus rata tengah. Tim ingin teks rata tengah dibuat dengan kelas utilitas agar dapat dipakai ulang di halaman lain.',
    tugas: [
      'Tata elemen ber-`id="promo"`: latar `#12a35a`, teks putih, padding 16px.',
      'Buat kelas utilitas `teks-tengah` yang membuat teks rata tengah.',
      'Pasang kelas `teks-tengah` pada judul promo dan pada paragraf penutup.'
    ],
    awal: {
      html: `<section id="promo">
  <!-- TODO 3: pasang kelas teks-tengah pada h2 ini -->
  <h2>Gratis ongkir se-Indonesia</h2>
  <p>Berlaku untuk semua pesanan minggu ini.</p>
</section>
<!-- TODO 3: pasang kelas teks-tengah pada paragraf ini -->
<p>Syarat dan ketentuan berlaku.</p>`,
      css: `${BASE}

/* TODO 1: tata #promo */

/* TODO 2: buat kelas utilitas .teks-tengah */
`
    },
    solusi: {
      html: `<section id="promo">
  <h2 class="teks-tengah">Gratis ongkir se-Indonesia</h2>
  <p>Berlaku untuk semua pesanan minggu ini.</p>
</section>
<p class="teks-tengah">Syarat dan ketentuan berlaku.</p>`,
      css: `${BASE}

#promo {
  background: #12a35a;
  color: white;
  padding: 16px;
}

.teks-tengah {
  text-align: center;
}`
    },
    cek: [
      ['`#promo` berlatar `#12a35a` dengan teks putih.', T => T.css('#promo', 'background-color') === 'rgb(18, 163, 90)' && T.css('#promo', 'color') === 'rgb(255, 255, 255)'],
      ['`#promo` memiliki padding 16px.', T => T.css('#promo', 'padding-top') === '16px'],
      ['Judul promo dan paragraf penutup rata tengah melalui kelas `teks-tengah`.', T => { const a = T.$('#promo h2'), b = T.$('body > p'); return a && b && a.classList.contains('teks-tengah') && b.classList.contains('teks-tengah') && T.css(a, 'text-align') === 'center' && T.css(b, 'text-align') === 'center'; }],
      ['Paragraf di dalam promo tetap rata kiri.', T => T.css('#promo p', 'text-align') !== 'center']
    ]
  }
};

C['Grouping selector'] = {
  teori: [
    'Apabila beberapa selektor membutuhkan deklarasi yang sama, selektor-selektor tersebut dapat dikelompokkan dengan tanda koma. Aturan `h1, h2, h3 { color: navy; }` setara dengan menulis tiga aturan terpisah yang isinya sama.',
    'Pengelompokan mengurangi pengulangan dan memastikan konsistensi: ketika warna judul perlu diubah, cukup satu baris yang disunting. Setelah aturan bersama, setiap selektor tetap dapat diberi aturan tambahan secara terpisah untuk hal yang berbeda, misalnya ukuran huruf.',
    'Selektor dalam kelompok boleh berbeda jenis, misalnya `.tombol, a.tautan-utama, #kirim`.'
  ],
  poin: [
    'Pisahkan selektor dengan koma: `a, b, c { ... }`.',
    'Tulis aturan bersama sekali, lalu perbedaan di aturan terpisah.',
    'Satu selektor yang salah ketik dapat membuat seluruh kelompok diabaikan.'
  ],
  contoh: {
    ket: 'Ketiga tingkat judul berbagi warna dan jenis huruf, sementara ukurannya diatur terpisah.',
    html: `<h1>Judul utama</h1>
<h2>Judul bagian</h2>
<h3>Subbagian</h3>
<p>Paragraf tidak ikut berubah.</p>`,
    css: `h1, h2, h3 {
  color: #7a4dff;
  font-family: Georgia, serif;
  margin: 6px 0;
}

h1 { font-size: 30px; }
h2 { font-size: 24px; }
h3 { font-size: 19px; }`
  },
  tantangan: {
    judul: 'Seragamkan tombol aksi',
    latar: 'Di halaman checkout terdapat tiga elemen aksi berbeda: tombol "Bayar", tautan "Lanjut belanja", dan tombol "Gunakan kupon". Desainer meminta ketiganya memiliki tampilan dasar yang seragam.',
    tugas: [
      'Dengan satu aturan berkelompok, beri `#bayar`, `.lanjut`, dan `.kupon` latar `#1b3a6b`, teks putih, padding 10px 16px, serta sudut membulat 8px.',
      'Pastikan tautan `.lanjut` tidak bergaris bawah.'
    ],
    awal: {
      html: `<button id="bayar">Bayar</button>
<a class="lanjut" href="#">Lanjut belanja</a>
<button class="kupon">Gunakan kupon</button>`,
      css: `${BASE}
button, a {
  display: inline-block;
  border: 0;
  font-size: 15px;
  margin: 4px;
}

/* TODO: satu aturan berkelompok untuk #bayar, .lanjut, dan .kupon */
`
    },
    solusi: {
      css: `${BASE}
button, a {
  display: inline-block;
  border: 0;
  font-size: 15px;
  margin: 4px;
}

#bayar, .lanjut, .kupon {
  background: #1b3a6b;
  color: white;
  padding: 10px 16px;
  border-radius: 8px;
  text-decoration: none;
}`
    },
    cek: [
      ['Ketiga elemen berlatar `#1b3a6b` dengan teks putih.', T => ['#bayar', '.lanjut', '.kupon'].every(s => T.css(s, 'background-color') === 'rgb(27, 58, 107)' && T.css(s, 'color') === 'rgb(255, 255, 255)')],
      ['Ketiganya memiliki padding 10px 16px.', T => ['#bayar', '.lanjut', '.kupon'].every(s => T.css(s, 'padding-top') === '10px' && T.css(s, 'padding-left') === '16px')],
      ['Sudut membulat 8px.', T => ['#bayar', '.lanjut', '.kupon'].every(s => T.css(s, 'border-top-left-radius') === '8px')],
      ['Tautan tidak bergaris bawah.', T => !T.css('.lanjut', 'text-decoration-line').includes('underline')]
    ]
  }
};

C['Inheritance'] = {
  teori: [
    'Pewarisan (inheritance) adalah mekanisme ketika sebagian properti CSS yang dipasang pada induk otomatis berlaku pada anak-anaknya. Properti yang berkaitan dengan teks, seperti `color`, `font-family`, `font-size`, dan `line-height`, umumnya diwariskan.',
    'Properti yang berkaitan dengan kotak, seperti `border`, `padding`, `margin`, dan `background`, tidak diwariskan. Karena itu, menetapkan jenis huruf dan warna teks pada `body` cukup untuk seluruh halaman, sedangkan bingkai harus dipasang pada setiap elemen yang membutuhkannya.',
    'Beberapa elemen formulir, seperti `<button>` dan `<input>`, secara bawaan tidak mewarisi jenis huruf dari induknya. Nilai khusus `inherit` memaksa elemen mengambil nilai dari induknya, misalnya `font: inherit;`.'
  ],
  poin: [
    'Properti teks diwariskan; properti kotak tidak.',
    'Atur `font-family` dan `color` sekali di `body`.',
    'Tombol dan input perlu `font: inherit` agar hurufnya seragam.'
  ],
  contoh: {
    ket: 'Jenis huruf dan warna hanya ditulis pada `.artikel`, tetapi semua teks di dalamnya ikut berubah. Bingkai tidak ikut diwariskan ke paragraf. Perhatikan tombol: jenis hurufnya berbeda sampai diberi `font: inherit`.',
    html: `<div class="artikel">
  <h2>Judul artikel</h2>
  <p>Paragraf ini mewarisi warna dan jenis huruf.</p>
  <button>Tombol bawaan</button>
  <button class="seragam">Tombol dengan font: inherit</button>
</div>`,
    css: `.artikel {
  font-family: Georgia, serif;
  color: #1b3a6b;
  border: 2px solid #1b3a6b;
  padding: 8px 14px;
}

.seragam {
  font: inherit;
}`
  },
  tantangan: {
    judul: 'Seragamkan huruf satu halaman',
    latar: 'Halaman formulir donasi memakai jenis huruf Verdana sesuai panduan merek. Pengembang sebelumnya menulis `font-family` di setiap elemen satu per satu, dan tombol kirim masih memakai huruf bawaan browser.',
    tugas: [
      'Hapus `font-family` yang berulang dan tetapkan `Verdana, sans-serif` serta warna `#222222` cukup sekali pada `body`.',
      'Pastikan tombol juga memakai Verdana dengan mewarisi huruf dari induknya.'
    ],
    awal: {
      html: `<h2>Donasi untuk Perpustakaan Desa</h2>
<p>Setiap donasi membantu kami membeli buku baru.</p>
<ul>
  <li>Rp50.000 untuk satu buku cerita</li>
  <li>Rp150.000 untuk satu set ensiklopedia</li>
</ul>
<button>Donasi sekarang</button>`,
      css: `/* TODO 1: tulis font-family dan color sekali saja di body */
body {
  padding: 12px 16px;
}

h2 { font-family: Verdana, sans-serif; color: #222222; }
p { font-family: Verdana, sans-serif; color: #222222; }

/* TODO 2: buat tombol mewarisi huruf dari induknya */
button {
  padding: 8px 16px;
}`
    },
    solusi: {
      css: `body {
  font-family: Verdana, sans-serif;
  color: #222222;
  padding: 12px 16px;
}

button {
  font: inherit;
  padding: 8px 16px;
}`
    },
    cek: [
      ['Judul, paragraf, dan butir daftar memakai Verdana.', T => ['h2', 'p', 'li'].every(s => /^verdana/i.test(T.css(s, 'font-family')))],
      ['Teks daftar berwarna `#222222`.', T => T.css('li', 'color') === 'rgb(34, 34, 34)'],
      ['Tombol memakai Verdana.', T => /^verdana/i.test(T.css('button', 'font-family'))],
      ['`font-family` ditetapkan pada `body`.', T => /^verdana/i.test(T.css('body', 'font-family'))]
    ]
  }
};

C['Shorthands'] = {
  teori: [
    'Properti singkat (shorthand) menggabungkan beberapa properti terkait dalam satu deklarasi. Contohnya, `margin: 10px 20px;` setara dengan `margin-top: 10px; margin-right: 20px; margin-bottom: 10px; margin-left: 20px;`.',
    'Untuk `margin` dan `padding`, urutan nilai mengikuti arah jarum jam mulai dari atas: atas, kanan, bawah, kiri. Dua nilai berarti atas-bawah lalu kiri-kanan; tiga nilai berarti atas, kiri-kanan, bawah. Properti `border: 2px solid #333;` menggabungkan ketebalan, gaya, dan warna, sedangkan `font` dan `background` juga memiliki bentuk singkat.',
    'Perlu diingat bahwa properti singkat mengatur ulang semua subproperti yang tidak disebutkan ke nilai bawaannya.'
  ],
  poin: [
    'Urutan nilai: atas, kanan, bawah, kiri (searah jarum jam).',
    'Dua nilai: vertikal lalu horizontal.',
    '`border: tebal gaya warna;`.'
  ],
  contoh: {
    ket: 'Kotak di bawah ditata sepenuhnya dengan properti singkat. Ubah angka pada `padding` untuk melihat urutan sisinya.',
    html: `<div class="kotak">Kotak dengan padding 12px 32px 24px 8px</div>`,
    css: `.kotak {
  margin: 16px auto;
  padding: 12px 32px 24px 8px;
  border: 3px dashed #7a4dff;
  background: #f1ecff;
  font: bold 16px Arial, sans-serif;
  width: 260px;
}`
  },
  tantangan: {
    judul: 'Rapikan kartu testimoni',
    latar: 'Kartu testimoni tampak sempit dan tidak berbingkai. Desainer memberikan spesifikasi singkat: padding 12px di atas-bawah dan 20px di kiri-kanan, bingkai 2px solid `#2b6cff`, serta jarak luar 0 di atas-bawah dan otomatis di kiri-kanan agar kartu berada di tengah.',
    tugas: [
      'Tulis `padding` sesuai spesifikasi dalam satu deklarasi.',
      'Tulis `border` dalam satu deklarasi.',
      'Tulis `margin` agar kartu berada di tengah halaman.'
    ],
    awal: {
      html: `<div class="testimoni">
  <p>"Pengirimannya cepat dan barangnya sesuai foto."</p>
  <b>— Sari, Bandung</b>
</div>`,
      css: `${BASE}
.testimoni {
  width: 280px;
  background: #f4f7ff;
  border-radius: 12px;
  /* TODO 1: padding 12px atas-bawah, 20px kiri-kanan */
  /* TODO 2: border 2px solid #2b6cff */
  /* TODO 3: margin 0 atas-bawah, auto kiri-kanan */
}`
    },
    solusi: {
      css: `${BASE}
.testimoni {
  width: 280px;
  background: #f4f7ff;
  border-radius: 12px;
  padding: 12px 20px;
  border: 2px solid #2b6cff;
  margin: 0 auto;
}`
    },
    cek: [
      ['Padding 12px atas-bawah dan 20px kiri-kanan.', T => ['top', 'bottom'].every(s => T.css('.testimoni', 'padding-' + s) === '12px') && ['left', 'right'].every(s => T.css('.testimoni', 'padding-' + s) === '20px')],
      ['Bingkai 2px solid `#2b6cff`.', T => T.css('.testimoni', 'border-top-width') === '2px' && T.css('.testimoni', 'border-left-style') === 'solid' && T.css('.testimoni', 'border-bottom-color') === 'rgb(43, 108, 255)'],
      ['Kartu berada di tengah halaman.', T => { const r = T.box('.testimoni'), w = T.box('body'); return near(r.left - w.left, w.right - r.right, 3); }]
    ]
  }
};

C[':hover'] = {
  teori: [
    '`:hover` adalah pseudo-class, yaitu penanda keadaan elemen. Aturan dengan `:hover` hanya berlaku selama penunjuk tetikus berada di atas elemen tersebut, misalnya `.tombol:hover { background: #1a4fd6; }`.',
    'Efek hover memberikan umpan balik bahwa elemen dapat diklik. Perubahan yang umum adalah warna latar sedikit lebih gelap, garis bawah pada tautan, atau bayangan. Properti `cursor: pointer` menampilkan kursor tangan sebagai penanda tambahan, dan `transition` membuat perubahannya halus.',
    'Pada layar sentuh tidak ada kondisi hover yang sesungguhnya. Oleh karena itu, informasi penting tidak boleh hanya muncul saat hover; efek hover sebaiknya bersifat tambahan. Untuk pengguna keyboard, sediakan juga gaya `:focus-visible`.'
  ],
  poin: [
    'Format: `selektor:hover { ... }`.',
    'Gunakan perubahan halus dan `cursor: pointer`.',
    'Jangan menyembunyikan informasi penting di balik hover.'
  ],
  contoh: {
    ket: 'Arahkan penunjuk ke tombol dan kartu pada pratinjau untuk melihat efeknya.',
    html: `<button class="tombol">Arahkan ke saya</button>
<div class="kartu">Kartu ini terangkat saat diarahkan.</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 16px; }

.tombol {
  background: #2b6cff;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.tombol:hover {
  background: #1a3f9c;
}

.kartu {
  margin-top: 16px;
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.kartu:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
}`
  },
  tantangan: {
    judul: 'Tombol yang terasa dapat diklik',
    latar: 'Pengujian kegunaan menunjukkan banyak pengguna ragu apakah tombol "Beli sekarang" dapat diklik karena tampilannya tidak berubah saat diarahkan. Tim ingin umpan balik visual yang jelas.',
    tugas: [
      'Beri tombol kursor berbentuk tangan.',
      'Saat diarahkan, ubah latar tombol menjadi `#0b7a43`.',
      'Saat diarahkan, beri tautan "Lihat detail" garis bawah.'
    ],
    awal: {
      html: `<button class="beli">Beli sekarang</button>
<a class="detail" href="#">Lihat detail</a>`,
      css: `${BASE}
.beli {
  background: #12a35a;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 16px;
  /* TODO 1: kursor tangan */
}

/* TODO 2: aturan hover untuk .beli */

.detail {
  margin-left: 12px;
  color: #12a35a;
  text-decoration: none;
}

/* TODO 3: aturan hover untuk .detail */
`
    },
    solusi: {
      css: `${BASE}
.beli {
  background: #12a35a;
  color: white;
  border: 0;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
}

.beli:hover {
  background: #0b7a43;
}

.detail {
  margin-left: 12px;
  color: #12a35a;
  text-decoration: none;
}

.detail:hover {
  text-decoration: underline;
}`
    },
    cek: [
      ['Tombol memiliki kursor tangan.', T => T.css('.beli', 'cursor') === 'pointer'],
      ['Saat diarahkan, latar tombol menjadi `#0b7a43`.', T => { const v = hoverDecl(T, T.$('.beli'), 'background-color') || hoverDecl(T, T.$('.beli'), 'background'); const t = T.d.createElement('i'); t.style.color = (v.match(/#[0-9a-f]{3,8}|rgba?\([^)]*\)|[a-z]+/i) || [''])[0]; T.d.body.append(t); const c = T.w.getComputedStyle(t).color; t.remove(); return c === 'rgb(11, 122, 67)'; }],
      ['Saat diarahkan, tautan bergaris bawah.', T => /underline/.test(hoverDecl(T, T.$('.detail'), 'text-decoration') || hoverDecl(T, T.$('.detail'), 'text-decoration-line'))],
      ['Dalam keadaan normal, tautan tidak bergaris bawah.', T => !T.css('.detail', 'text-decoration-line').includes('underline')]
    ]
  }
};

C['Inline vs block'] = {
  teori: [
    'Setiap elemen memiliki jenis tampilan bawaan. Elemen blok (`display: block`), seperti `<div>`, `<p>`, dan `<h1>`, selalu dimulai di baris baru dan mengambil seluruh lebar yang tersedia. Elemen inline (`display: inline`), seperti `<span>`, `<a>`, dan `<strong>`, mengalir di dalam baris teks dan hanya selebar isinya.',
    'Elemen inline mengabaikan `width` dan `height`, serta padding dan margin vertikalnya tidak mendorong baris di sekitarnya. Nilai `display: inline-block` menggabungkan keduanya: elemen tetap berada dalam baris, tetapi ukurannya, padding, dan margin vertikalnya dihormati.',
    'Properti `display` dapat mengubah jenis tampilan elemen apa pun, misalnya menjadikan tautan sebagai blok selebar kontainer pada tampilan ponsel.'
  ],
  poin: [
    'Blok: baris baru, lebar penuh.',
    'Inline: mengikuti baris, mengabaikan `width`/`height`.',
    '`inline-block`: dalam baris, tetapi ukurannya dihormati.'
  ],
  contoh: {
    ket: 'Ketiga kotak memiliki `width`, `height`, dan `margin` yang sama. Perhatikan perbedaan perilakunya berdasarkan nilai `display`.',
    html: `<p>Teks <span class="inline">inline</span> di dalam kalimat.</p>
<p>Teks <span class="inline-block">inline-block</span> di dalam kalimat.</p>
<p>Teks <span class="block">block</span> di dalam kalimat.</p>`,
    css: `body { font-family: Arial, sans-serif; padding: 8px 16px; }

span {
  background: #ffd24a;
  width: 120px;
  height: 36px;
  margin: 8px;
}

.inline { display: inline; }
.inline-block { display: inline-block; }
.block { display: block; }`
  },
  tantangan: {
    judul: 'Label topik dan tombol unduh',
    latar: 'Pada halaman artikel, label topik tampak saling menimpa karena padding vertikalnya tidak dihormati, dan tombol "Unduh PDF" seharusnya memenuhi lebar kartu agar mudah ditekan di ponsel.',
    tugas: [
      'Ubah `.label` agar tetap sebaris, tetapi padding dan margin vertikalnya dihormati.',
      'Ubah tautan `.unduh` menjadi elemen blok selebar kartu.'
    ],
    awal: {
      html: `<div class="kartu">
  <h3>Mengenal CSS Flexbox</h3>
  <p>
    <span class="label">CSS</span>
    <span class="label">Layout</span>
    <span class="label">Pemula</span>
  </p>
  <a class="unduh" href="#">Unduh PDF</a>
</div>`,
      css: `${BASE}
.kartu { width: 260px; border: 1px solid #ddd; border-radius: 12px; padding: 4px 14px 14px; }

.label {
  background: #e7efff;
  color: #1b3a6b;
  padding: 8px 10px;
  margin: 4px 0;
  border-radius: 6px;
  /* TODO 1: ubah jenis tampilannya */
}

.unduh {
  background: #2b6cff;
  color: white;
  text-align: center;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  /* TODO 2: jadikan blok selebar kartu */
}`
    },
    solusi: {
      css: `${BASE}
.kartu { width: 260px; border: 1px solid #ddd; border-radius: 12px; padding: 4px 14px 14px; }

.label {
  background: #e7efff;
  color: #1b3a6b;
  padding: 8px 10px;
  margin: 4px 0;
  border-radius: 6px;
  display: inline-block;
}

.unduh {
  background: #2b6cff;
  color: white;
  text-align: center;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  display: block;
}`
    },
    cek: [
      ['Label tetap sebaris.', T => { const [a, b] = T.$$('.label').map(x => T.box(x)); return near(a.top, b.top, 1); }],
      ['Padding vertikal label dihormati (label tidak menimpa teks lain).', T => ['inline-block', 'inline-flex'].includes(T.css('.label', 'display'))],
      ['Tombol unduh selebar kartu.', T => { const k = T.$('.kartu'), u = T.box('.unduh'), cw = k.clientWidth - T.px(T.css(k, 'padding-left')) - T.px(T.css(k, 'padding-right')); return near(u.width, cw, 2); }]
    ]
  }
};

C['Margins'] = {
  teori: [
    'Margin adalah ruang kosong di luar bingkai elemen yang menjauhkannya dari elemen lain. Margin bersifat transparan; warna latar elemen tidak mengisi area margin.',
    'Margin vertikal antara dua elemen blok yang bersebelahan dapat runtuh (margin collapsing): jarak yang terjadi adalah nilai terbesar dari keduanya, bukan jumlahnya. Margin dapat bernilai negatif untuk menarik elemen mendekat.',
    'Nilai `auto` pada margin kiri dan kanan membagi sisa ruang secara merata. Dengan lebar yang ditetapkan, `margin: 0 auto;` menempatkan elemen blok di tengah kontainernya. Teknik ini umum dipakai untuk membatasi lebar konten halaman.'
  ],
  poin: [
    'Margin = ruang di luar bingkai.',
    'Margin vertikal yang bersebelahan dapat runtuh menjadi nilai terbesar.',
    '`width` + `margin: 0 auto` menengahkan elemen blok.'
  ],
  contoh: {
    ket: 'Area konten dibatasi 300px dan ditengahkan dengan `margin: 0 auto`. Setiap kartu diberi `margin-bottom` sebagai jarak antarkartu.',
    html: `<div class="konten">
  <div class="kartu">Kartu pertama</div>
  <div class="kartu">Kartu kedua</div>
  <div class="kartu">Kartu ketiga</div>
</div>`,
    css: `body { font-family: Arial, sans-serif; background: #f1f1f6; padding: 12px; }

.konten {
  width: 300px;
  margin: 0 auto;
  background: #dfe6ff;
}

.kartu {
  background: white;
  padding: 12px;
  margin-bottom: 16px;
  border-radius: 8px;
}`
  },
  tantangan: {
    judul: 'Halaman daftar acara',
    latar: 'Halaman daftar acara komunitas tampak sesak: kartu-kartu acara saling menempel, dan kolom konten menempel di sisi kiri layar lebar. Desainer meminta jarak 16px antarkartu dan kolom konten selebar 320px di tengah halaman.',
    tugas: [
      'Beri jarak minimal 16px di antara kartu acara.',
      'Tengahkan `.daftar` secara horizontal di halaman.'
    ],
    awal: {
      html: `<div class="daftar">
  <div class="acara">Workshop HTML · Sabtu</div>
  <div class="acara">Diskusi Karier · Minggu</div>
  <div class="acara">Ngoding Bareng · Rabu</div>
</div>`,
      css: `body { font-family: Arial, sans-serif; background: #f1f1f6; padding: 12px; }

.daftar {
  width: 320px;
  /* TODO 2: tengahkan .daftar */
}

.acara {
  background: white;
  border-left: 5px solid #7a4dff;
  padding: 12px;
  /* TODO 1: beri jarak antarkartu */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; background: #f1f1f6; padding: 12px; }

.daftar {
  width: 320px;
  margin: 0 auto;
}

.acara {
  background: white;
  border-left: 5px solid #7a4dff;
  padding: 12px;
  margin-bottom: 16px;
}`
    },
    cek: [
      ['Jarak antarkartu minimal 16px.', T => { const r = T.$$('.acara').map(x => T.box(x)); return r.length === 3 && r[1].top - r[0].bottom >= 15.5 && r[2].top - r[1].bottom >= 15.5; }],
      ['Kolom `.daftar` berada di tengah halaman.', T => { const d = T.box('.daftar'), b = T.d.documentElement.clientWidth; return near(d.left, b - d.right, 3); }],
      ['Lebar `.daftar` tetap 320px.', T => near(T.box('.daftar').width, 320, 1)]
    ]
  }
};

C['Padding'] = {
  teori: [
    'Padding adalah ruang di dalam elemen, di antara isi dan bingkainya. Berbeda dengan margin, area padding ikut berwarna sesuai latar elemen, sehingga padding membuat isi tidak menempel pada tepi kotak.',
    'Secara bawaan (`box-sizing: content-box`), padding menambah ukuran total elemen: kotak selebar 200px dengan padding 20px akan tampil selebar 240px. Dengan `box-sizing: border-box`, padding dan bingkai dihitung di dalam lebar yang ditetapkan, sehingga ukuran lebih mudah diperkirakan.',
    'Pada tombol, padding menentukan luas area yang dapat ditekan. Area sentuh yang cukup besar, sekitar 44 × 44 piksel, memudahkan pengguna ponsel.'
  ],
  poin: [
    'Padding = ruang di dalam bingkai, ikut berwarna latar.',
    '`box-sizing: border-box` memasukkan padding ke dalam lebar.',
    'Padding tombol menentukan luas area sentuh.'
  ],
  contoh: {
    ket: 'Tombol kiri tanpa padding tambahan; tombol kanan dengan `padding: 12px 24px`. Area kliknya jauh lebih nyaman.',
    html: `<button class="sempit">Kirim</button>
<button class="lega">Kirim</button>`,
    css: `body { font-family: Arial, sans-serif; padding: 16px; }

button {
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 6px;
  font-size: 16px;
  margin-right: 12px;
}

.sempit { padding: 0; }
.lega { padding: 12px 24px; }`
  },
  tantangan: {
    judul: 'Tombol yang mudah ditekan',
    latar: 'Data analitik menunjukkan banyak pengguna ponsel gagal menekan tombol "Daftar" karena tombolnya terlalu kecil, dan teks di dalam kartu harga menempel pada bingkainya.',
    tugas: [
      'Beri tombol padding 12px di atas-bawah dan 24px di kiri-kanan, sehingga tingginya minimal 44px.',
      'Beri kartu padding 20px di semua sisi.'
    ],
    awal: {
      html: `<div class="kartu">
  <h3>Paket Pelajar</h3>
  <p>Rp25.000 per bulan</p>
  <button>Daftar</button>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.kartu {
  width: 240px;
  border: 2px solid #12a35a;
  border-radius: 12px;
  /* TODO 2: padding kartu */
}

.kartu h3 { margin-top: 0; }

button {
  background: #12a35a;
  color: white;
  border: 0;
  border-radius: 8px;
  font-size: 18px;
  /* TODO 1: padding tombol */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.kartu {
  width: 240px;
  border: 2px solid #12a35a;
  border-radius: 12px;
  padding: 20px;
}

.kartu h3 { margin-top: 0; }

button {
  background: #12a35a;
  color: white;
  border: 0;
  border-radius: 8px;
  font-size: 18px;
  padding: 12px 24px;
}`
    },
    cek: [
      ['Padding tombol 12px atas-bawah, 24px kiri-kanan.', T => T.css('button', 'padding-top') === '12px' && T.css('button', 'padding-left') === '24px' && T.css('button', 'padding-right') === '24px'],
      ['Tinggi tombol minimal 44px.', T => T.box('button').height >= 43.5],
      ['Kartu memiliki padding 20px di semua sisi.', T => ['top', 'right', 'bottom', 'left'].every(s => T.css('.kartu', 'padding-' + s) === '20px')]
    ]
  }
};

C['Borders'] = {
  teori: [
    'Bingkai (border) adalah garis di antara padding dan margin. Bentuk singkatnya `border: tebal gaya warna;`, misalnya `border: 2px solid #333;`. Gaya garis yang umum antara lain `solid`, `dashed`, dan `dotted`; tanpa gaya, bingkai tidak akan tampil.',
    'Setiap sisi dapat diatur terpisah, misalnya `border-left: 6px solid #d1372b;` untuk memberi aksen di sisi kiri. Properti `border-radius` membulatkan sudut; nilai `50%` pada elemen persegi menghasilkan lingkaran, pola yang umum untuk foto profil.',
    'Bingkai menambah ukuran total elemen kecuali `box-sizing: border-box` digunakan.'
  ],
  poin: [
    '`border: tebal gaya warna;` (gaya wajib diisi).',
    'Sisi tertentu: `border-top`, `border-left`, dan seterusnya.',
    '`border-radius: 50%` pada kotak persegi menghasilkan lingkaran.'
  ],
  contoh: {
    ket: 'Tiga gaya bingkai, aksen satu sisi, dan foto profil berbentuk lingkaran.',
    html: `<div class="kotak solid">solid</div>
<div class="kotak dashed">dashed</div>
<div class="kotak aksen">aksen kiri</div>
<img class="avatar" src="images/profil.webp" alt="Foto profil">`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.kotak { padding: 8px; margin-bottom: 8px; width: 180px; }
.solid { border: 2px solid #2b6cff; }
.dashed { border: 2px dashed #f0a400; }
.aksen { border-left: 6px solid #d1372b; background: #fff1ef; }

.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  border: 3px solid #12a35a;
}`
  },
  tantangan: {
    judul: 'Peringatan dan foto profil',
    latar: 'Aplikasi perbankan perlu menampilkan pesan peringatan dengan aksen merah di sisi kiri agar menarik perhatian, serta foto profil pengguna yang berbentuk lingkaran dengan bingkai tipis.',
    tugas: [
      'Beri `.peringatan` bingkai kiri 6px solid `#d1372b` dan sudut membulat 8px.',
      'Jadikan `.foto` berbentuk lingkaran.',
      'Beri `.foto` bingkai 2px solid `#dddddd`.'
    ],
    awal: {
      html: `<div class="profil">
  <img class="foto" src="images/profil.webp" alt="Foto Budi">
  <b>Budi Santoso</b>
</div>
<div class="peringatan">Jangan bagikan kode OTP kepada siapa pun, termasuk petugas bank.</div>`,
      css: `${BASE}
.profil { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }

.foto {
  width: 56px;
  height: 56px;
  /* TODO 2 & 3: lingkaran dengan bingkai 2px solid #dddddd */
}

.peringatan {
  background: #fff1ef;
  padding: 12px;
  /* TODO 1: bingkai kiri dan sudut membulat */
}`
    },
    solusi: {
      css: `${BASE}
.profil { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }

.foto {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 2px solid #dddddd;
}

.peringatan {
  background: #fff1ef;
  padding: 12px;
  border-left: 6px solid #d1372b;
  border-radius: 8px;
}`
    },
    cek: [
      ['Peringatan memiliki bingkai kiri 6px solid `#d1372b`.', T => T.css('.peringatan', 'border-left-width') === '6px' && T.css('.peringatan', 'border-left-style') === 'solid' && T.css('.peringatan', 'border-left-color') === 'rgb(209, 55, 43)'],
      ['Sudut peringatan membulat 8px.', T => T.css('.peringatan', 'border-top-right-radius') === '8px'],
      ['Foto berbentuk lingkaran.', T => { const r = T.css('.foto', 'border-top-left-radius'); return r === '50%' || T.px(r) >= 28; }],
      ['Foto memiliki bingkai 2px solid `#dddddd`.', T => T.css('.foto', 'border-top-width') === '2px' && T.css('.foto', 'border-top-color') === 'rgb(221, 221, 221)' && T.css('.foto', 'border-top-style') === 'solid']
    ]
  }
};

C['Centering'] = {
  teori: [
    'Menengahkan elemen bergantung pada apa yang ditengahkan dan ke arah mana. Teks dan elemen inline di dalam sebuah blok ditengahkan secara horizontal dengan `text-align: center` pada induknya. Elemen blok yang lebarnya ditetapkan ditengahkan secara horizontal dengan `margin: 0 auto`.',
    'Untuk menengahkan secara horizontal sekaligus vertikal, cara yang paling ringkas adalah menjadikan induknya kontainer flex: `display: flex; justify-content: center; align-items: center;`. `justify-content` mengatur sumbu utama (horizontal), sedangkan `align-items` mengatur sumbu silang (vertikal). Alternatif lain adalah `display: grid; place-items: center;`.',
    'Penengahan vertikal hanya terlihat apabila induknya lebih tinggi daripada isinya, sehingga induk biasanya diberi `height` atau `min-height`.'
  ],
  poin: [
    'Teks/inline: `text-align: center` pada induk.',
    'Blok berlebar tetap: `margin: 0 auto`.',
    'Dua arah: induk `display: flex` + `justify-content: center` + `align-items: center`.'
  ],
  contoh: {
    ket: 'Ikon notifikasi ditengahkan di dalam lingkaran dengan flexbox, dan kartu ditengahkan di halaman dengan `margin: 0 auto`.',
    html: `<div class="kartu">
  <div class="lingkaran">🔔</div>
  <p>Anda memiliki 3 notifikasi baru.</p>
</div>`,
    css: `body { font-family: Arial, sans-serif; background: #f1f1f6; padding: 16px; }

.kartu {
  width: 240px;
  margin: 0 auto;
  background: white;
  border-radius: 14px;
  padding: 16px;
  text-align: center;
}

.lingkaran {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #e7efff;
  font-size: 28px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}`
  },
  tantangan: {
    judul: 'Perbaiki ikon yang meleset',
    latar: 'Pada aplikasi cuaca, ikon matahari seharusnya tepat di tengah lingkaran, dan kartu cuaca seharusnya berada di tengah layar. Saat ini ikon menempel di sudut kiri atas lingkaran, dan kartu menempel di kiri halaman.',
    tugas: [
      'Tengahkan ikon `.ikon` secara horizontal dan vertikal di dalam `.lingkaran`.',
      'Tengahkan `.cuaca` secara horizontal di halaman.',
      'Tengahkan teks suhu di dalam kartu.'
    ],
    awal: {
      html: `<div class="cuaca">
  <div class="lingkaran">
    <span class="ikon">☀️</span>
  </div>
  <p class="suhu">31°C · Cerah</p>
</div>`,
      css: `body { font-family: Arial, sans-serif; background: #dff1ff; padding: 16px; }

.cuaca {
  width: 220px;
  background: white;
  border-radius: 16px;
  padding: 16px;
  /* TODO 2: tengahkan kartu di halaman */
}

.lingkaran {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #fff4c2;
  margin: 0 auto;
  /* TODO 1: tengahkan ikon di dalam lingkaran (horizontal dan vertikal) */
}

.ikon {
  font-size: 40px;
  line-height: 1;
}

.suhu {
  font-size: 18px;
  font-weight: bold;
  /* TODO 3: tengahkan teks */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; background: #dff1ff; padding: 16px; }

.cuaca {
  width: 220px;
  background: white;
  border-radius: 16px;
  padding: 16px;
  margin: 0 auto;
}

.lingkaran {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: #fff4c2;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}

.ikon {
  font-size: 40px;
  line-height: 1;
}

.suhu {
  font-size: 18px;
  font-weight: bold;
  text-align: center;
}`
    },
    cek: [
      ['Ikon berada di tengah lingkaran secara horizontal.', T => near(mid(T.box('.ikon')).x, mid(T.box('.lingkaran')).x, 2)],
      ['Ikon berada di tengah lingkaran secara vertikal.', T => near(mid(T.box('.ikon')).y, mid(T.box('.lingkaran')).y, 3)],
      ['Kartu berada di tengah halaman.', T => { const r = T.box('.cuaca'), w = T.d.documentElement.clientWidth; return near(r.left, w - r.right, 3); }],
      ['Teks suhu rata tengah.', T => T.css('.suhu', 'text-align') === 'center' || near(mid(T.box('.suhu')).x, mid(T.box('.cuaca')).x, 2) && T.box('.suhu').width < 200]
    ]
  }
};

C['Flexbox'] = {
  teori: [
    'Flexbox adalah model tata letak satu dimensi untuk menyusun elemen dalam satu baris atau satu kolom. Tata letak ini diaktifkan dengan `display: flex` pada elemen induk, yang kemudian disebut kontainer flex. Anak-anak langsungnya menjadi item flex dan tersusun berdampingan.',
    'Properti `justify-content` mengatur pembagian ruang di sepanjang sumbu utama, misalnya `flex-start`, `center`, `space-between` (item pertama di awal, terakhir di ujung), atau `space-around`. Properti `gap` menetapkan jarak di antara item tanpa perlu margin.',
    'Flexbox paling cocok untuk komponen seperti bilah navigasi, deretan kartu, atau baris tombol.'
  ],
  poin: [
    '`display: flex` dipasang pada induk, bukan pada anak.',
    '`justify-content` mengatur sumbu utama; `gap` mengatur jarak antaritem.',
    '`space-between` menempatkan item pertama dan terakhir di kedua ujung.'
  ],
  contoh: {
    ket: 'Tiga kotak dalam kontainer flex. Ubah nilai `justify-content` menjadi `center`, `space-around`, atau `flex-end`.',
    html: `<div class="baris">
  <div class="kotak">1</div>
  <div class="kotak">2</div>
  <div class="kotak">3</div>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.baris {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  background: #f1ecff;
  padding: 8px;
}

.kotak {
  background: #7a4dff;
  color: white;
  width: 60px;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 22px;
}`
  },
  tantangan: {
    judul: 'Bilah navigasi situs',
    latar: 'Bilah navigasi situs kursus masih tersusun ke bawah. Desainnya: logo di ujung kiri, menu di ujung kanan, semuanya dalam satu baris, dan tautan menu berjarak 16px satu sama lain.',
    tugas: [
      'Susun logo dan menu dalam satu baris, dengan logo di ujung kiri dan menu di ujung kanan.',
      'Susun ketiga tautan menu berdampingan dengan jarak 16px.'
    ],
    awal: {
      html: `<header class="navbar">
  <div class="logo">KodeKita</div>
  <nav class="menu">
    <a href="#">Kelas</a>
    <a href="#">Harga</a>
    <a href="#">Masuk</a>
  </nav>
</header>`,
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.navbar {
  background: #17171f;
  color: white;
  padding: 12px 16px;
  /* TODO 1: satu baris, logo di kiri dan menu di kanan */
}

.logo { font-weight: bold; font-size: 20px; }

.menu {
  /* TODO 2: tautan berdampingan dengan jarak 16px */
}

.menu a { color: white; text-decoration: none; }`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.navbar {
  background: #17171f;
  color: white;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo { font-weight: bold; font-size: 20px; }

.menu {
  display: flex;
  gap: 16px;
}

.menu a { color: white; text-decoration: none; }`
    },
    cek: [
      ['Logo dan menu berada dalam satu baris.', T => { const a = T.box('.logo'), b = T.box('.menu'); return a.bottom > b.top && b.bottom > a.top; }],
      ['Logo di ujung kiri dan menu di ujung kanan.', T => { const n = T.box('.navbar'), a = T.box('.logo'), b = T.box('.menu'); return near(a.left, n.left + 16, 2) && near(b.right, n.right - 16, 2); }],
      ['Tautan menu berdampingan dengan jarak 16px.', T => { const r = T.$$('.menu a').map(x => T.box(x)); return near(r[0].top, r[1].top, 1) && near(r[1].left - r[0].right, 16, 1.5) && near(r[2].left - r[1].right, 16, 1.5); }]
    ]
  }
};

C['Flex child containers'] = {
  teori: [
    'Sebuah item flex dapat sekaligus menjadi kontainer flex bagi anak-anaknya sendiri. Dengan menyarangkan kontainer flex, tata letak yang kompleks dapat dipecah menjadi beberapa tata letak sederhana: satu kontainer menyusun kartu-kartu dalam baris, dan setiap kartu menyusun isinya sendiri.',
    'Properti `flex` pada item mengatur bagaimana item tumbuh dan menyusut. `flex: 1` membuat semua item berbagi ruang secara merata, sehingga kartu-kartu memiliki lebar yang sama meskipun isinya berbeda.',
    'Setiap kontainer hanya mengatur anak langsungnya. `justify-content` pada daftar kartu tidak memengaruhi susunan harga dan tombol di dalam kartu; untuk itu kartu memerlukan pengaturan flex sendiri.'
  ],
  poin: [
    'Item flex dapat menjadi kontainer flex.',
    'Kontainer hanya mengatur anak langsungnya.',
    '`flex: 1` membagi ruang secara merata.'
  ],
  contoh: {
    ket: 'Kontainer luar menyusun dua kartu sama lebar. Di dalam setiap kartu, `.bawah` adalah kontainer flex kedua yang memisahkan harga dan tombol.',
    html: `<div class="daftar">
  <div class="kartu">
    <h4>Kopi Susu</h4>
    <div class="bawah"><b>Rp18.000</b><button>+</button></div>
  </div>
  <div class="kartu">
    <h4>Teh Tarik</h4>
    <div class="bawah"><b>Rp15.000</b><button>+</button></div>
  </div>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.daftar { display: flex; gap: 12px; }

.kartu {
  flex: 1;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 10px;
}

.kartu h4 { margin: 0 0 12px; }

.bawah {
  display: flex;
  justify-content: space-between;
  align-items: center;
}`
  },
  tantangan: {
    judul: 'Deretan kartu menu kafe',
    latar: 'Aplikasi pemesanan kafe menampilkan menu dalam kartu. Kartu seharusnya berjejer sama lebar, dan di bagian bawah setiap kartu harga berada di kiri sementara tombol "Tambah" berada di kanan.',
    tugas: [
      'Susun ketiga `.menu-item` dalam satu baris dengan jarak 12px dan lebar yang sama.',
      'Di dalam setiap kartu, susun `.aksi` sehingga harga di kiri dan tombol di ujung kanan, sejajar secara vertikal.'
    ],
    awal: {
      html: `<div class="menu">
  <div class="menu-item">
    <h4>Es Kopi Gula Aren</h4>
    <div class="aksi"><span>Rp22.000</span><button>Tambah</button></div>
  </div>
  <div class="menu-item">
    <h4>Matcha Latte</h4>
    <div class="aksi"><span>Rp27.000</span><button>Tambah</button></div>
  </div>
  <div class="menu-item">
    <h4>Roti Bakar</h4>
    <div class="aksi"><span>Rp15.000</span><button>Tambah</button></div>
  </div>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.menu {
  /* TODO 1: satu baris dengan jarak 12px */
}

.menu-item {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 10px;
  /* TODO 1: lebar sama untuk semua kartu */
}

.menu-item h4 { margin: 0 0 14px; font-size: 15px; }

.aksi {
  /* TODO 2: harga di kiri, tombol di kanan, sejajar vertikal */
}

.aksi button { background: #6a3b12; color: white; border: 0; border-radius: 6px; padding: 6px 10px; }`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.menu {
  display: flex;
  gap: 12px;
}

.menu-item {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 10px;
  flex: 1;
}

.menu-item h4 { margin: 0 0 14px; font-size: 15px; }

.aksi {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.aksi button { background: #6a3b12; color: white; border: 0; border-radius: 6px; padding: 6px 10px; }`
    },
    cek: [
      ['Ketiga kartu berada dalam satu baris.', T => { const r = T.$$('.menu-item').map(x => T.box(x)); return near(r[0].top, r[1].top, 1) && near(r[1].top, r[2].top, 1); }],
      ['Jarak antarkartu 12px dan lebarnya sama.', T => { const r = T.$$('.menu-item').map(x => T.box(x)); return near(r[1].left - r[0].right, 12, 1.5) && near(r[0].width, r[1].width, 1.5) && near(r[1].width, r[2].width, 1.5); }],
      ['Tombol berada di ujung kanan kartu, harga di kiri.', T => T.$$('.menu-item').every(k => { const c = T.box(k), b = T.box(k.querySelector('button')), s = T.box(k.querySelector('.aksi span')); return near(b.right, c.right - 11, 2) && near(s.left, c.left + 11, 2); })],
      ['Harga dan tombol sejajar secara vertikal.', T => T.$$('.aksi').every(a => near(mid(T.box(a.querySelector('span'))).y, mid(T.box(a.querySelector('button'))).y, 2))]
    ]
  }
};

C['flex-direction'] = {
  teori: [
    'Properti `flex-direction` menentukan arah sumbu utama sebuah kontainer flex. Nilai bawaannya `row`, yaitu item tersusun dari kiri ke kanan. Dengan `column`, item tersusun dari atas ke bawah.',
    'Ketika arah berubah menjadi `column`, peran kedua sumbu ikut bertukar: `justify-content` kini mengatur posisi vertikal, sedangkan `align-items` mengatur posisi horizontal. Hal ini sering membingungkan, sehingga selalu periksa arah sumbu utama terlebih dahulu.',
    'Pola yang umum adalah menu berbentuk baris di layar lebar, kemudian diubah menjadi kolom di layar ponsel.'
  ],
  poin: [
    '`row` (bawaan): kiri ke kanan; `column`: atas ke bawah.',
    'Pada `column`, `justify-content` mengatur arah vertikal.',
    '`gap` tetap berlaku pada arah apa pun.'
  ],
  contoh: {
    ket: 'Menu yang sama dengan `flex-direction: column`. Ganti menjadi `row` untuk membandingkan.',
    html: `<nav class="menu">
  <a href="#">Dasbor</a>
  <a href="#">Pesanan</a>
  <a href="#">Pelanggan</a>
</nav>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.menu {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 200px;
}

.menu a {
  background: #e7efff;
  padding: 10px;
  border-radius: 8px;
  color: #1b3a6b;
  text-decoration: none;
}`
  },
  tantangan: {
    judul: 'Menu samping panel admin',
    latar: 'Panel admin toko membutuhkan menu samping vertikal. Saat ini tautan-tautannya tersusun mendatar dan meluap keluar dari kolom samping yang sempit.',
    tugas: [
      'Ubah `.sidebar` agar tautan tersusun dari atas ke bawah.',
      'Beri jarak 8px di antara tautan.',
      'Pastikan semua tautan memenuhi lebar kolom samping.'
    ],
    awal: {
      html: `<aside class="sidebar">
  <a href="#">Ringkasan</a>
  <a href="#">Produk</a>
  <a href="#">Pesanan</a>
  <a href="#">Pengaturan</a>
</aside>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.sidebar {
  width: 180px;
  background: #17171f;
  padding: 12px;
  border-radius: 12px;
  display: flex;
  /* TODO 1: susun dari atas ke bawah */
  /* TODO 2: jarak 8px */
}

.sidebar a {
  color: white;
  background: #2b2c36;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.sidebar {
  width: 180px;
  background: #17171f;
  padding: 12px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sidebar a {
  color: white;
  background: #2b2c36;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
}`
    },
    cek: [
      ['Tautan tersusun dari atas ke bawah.', T => { const r = T.$$('.sidebar a').map(x => T.box(x)); return r.every((x, i) => !i || x.top > r[i - 1].top) && r.every(x => near(x.left, r[0].left, 1)); }],
      ['Jarak antartautan 8px.', T => { const r = T.$$('.sidebar a').map(x => T.box(x)); return r.slice(1).every((x, i) => near(x.top - r[i].bottom, 8, 1.5)); }],
      ['Tautan memenuhi lebar kolom samping.', T => T.$$('.sidebar a').every(a => near(T.box(a).width, 180, 1.5))]
    ]
  }
};

C['row-reverse'] = {
  teori: [
    '`flex-direction: row-reverse` menyusun item dari kanan ke kiri; item pertama di HTML tampil paling kanan. Nilai `column-reverse` melakukan hal serupa untuk arah vertikal: item pertama tampil paling bawah.',
    'Pembalikan ini hanya mengubah urutan visual, bukan urutan di dokumen. Pembaca layar dan navigasi dengan tombol Tab tetap mengikuti urutan HTML. Karena itu, pembalikan cocok untuk variasi tampilan yang tidak mengubah makna, misalnya balon percakapan milik pengguna sendiri yang diletakkan di sisi kanan.',
    'Pada `row-reverse`, awal sumbu utama berada di sebelah kanan, sehingga `justify-content: flex-start` menempelkan item ke kanan.'
  ],
  poin: [
    '`row-reverse`: urutan visual dibalik, dimulai dari kanan.',
    'Urutan HTML dan urutan Tab tidak berubah.',
    'Pada `row-reverse`, `flex-start` berarti sisi kanan.'
  ],
  contoh: {
    ket: 'Struktur HTML kedua baris sama persis (avatar dahulu, kemudian teks), tetapi baris kedua memakai `row-reverse`.',
    html: `<div class="baris">
  <span class="avatar">A</span><span class="teks">Urutan normal</span>
</div>
<div class="baris balik">
  <span class="avatar">B</span><span class="teks">Urutan dibalik</span>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.baris { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.balik { flex-direction: row-reverse; }

.avatar {
  width: 36px; height: 36px; border-radius: 50%;
  background: #ff3d8b; color: white;
  display: flex; justify-content: center; align-items: center;
}

.teks { background: #f1f1f6; padding: 8px 12px; border-radius: 12px; }`
  },
  tantangan: {
    judul: 'Balon obrolan aplikasi pesan',
    latar: 'Pada aplikasi pesan, pesan milik pengguna sendiri harus tampil di sisi kanan dengan avatar di paling kanan, sedangkan pesan lawan bicara tetap di kiri. Struktur HTML semua pesan sama, sehingga perbedaannya cukup diatur dengan CSS.',
    tugas: [
      'Untuk `.pesan.saya`, balik urutan visual sehingga avatar berada di kanan balon.',
      'Pastikan pesan `.saya` menempel ke sisi kanan layar obrolan.'
    ],
    awal: {
      html: `<div class="obrolan">
  <div class="pesan">
    <span class="avatar">R</span>
    <p class="balon">Sudah sampai di stasiun?</p>
  </div>
  <div class="pesan saya">
    <span class="avatar">B</span>
    <p class="balon">Sudah, lima menit lagi aku ke sana.</p>
  </div>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.obrolan { background: #efeae2; padding: 10px; border-radius: 12px; }

.pesan {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  margin-bottom: 8px;
}

/* TODO: atur .pesan.saya agar avatar di kanan dan pesan menempel ke kanan */

.avatar {
  width: 32px; height: 32px; border-radius: 50%;
  background: #7a4dff; color: white; flex: none;
  display: flex; justify-content: center; align-items: center;
}

.balon { margin: 0; background: white; padding: 8px 12px; border-radius: 12px; max-width: 60%; }
.saya .balon { background: #d9fdd3; }`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.obrolan { background: #efeae2; padding: 10px; border-radius: 12px; }

.pesan {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  margin-bottom: 8px;
}

.pesan.saya {
  flex-direction: row-reverse;
}

.avatar {
  width: 32px; height: 32px; border-radius: 50%;
  background: #7a4dff; color: white; flex: none;
  display: flex; justify-content: center; align-items: center;
}

.balon { margin: 0; background: white; padding: 8px 12px; border-radius: 12px; max-width: 60%; }
.saya .balon { background: #d9fdd3; }`
    },
    cek: [
      ['Pada pesan sendiri, avatar berada di kanan balon.', T => T.box('.saya .avatar').left > T.box('.saya .balon').left],
      ['Pesan sendiri menempel ke sisi kanan.', T => near(T.box('.saya .avatar').right, T.box('.obrolan').right - 10, 2)],
      ['Pesan lawan bicara tetap di kiri dengan avatar di kiri.', T => { const p = T.$('.pesan:not(.saya)'); return T.box(p.querySelector('.avatar')).left < T.box(p.querySelector('.balon')).left && near(T.box(p.querySelector('.avatar')).left, T.box('.obrolan').left + 10, 2); }],
      ['Urutan HTML tetap: avatar ditulis sebelum balon.', T => T.$('.saya').firstElementChild.classList.contains('avatar')]
    ]
  }
};

C['align-items'] = {
  teori: [
    '`align-items` mengatur posisi item flex di sepanjang sumbu silang, yaitu sumbu yang tegak lurus terhadap sumbu utama. Pada kontainer berarah `row`, sumbu silang adalah vertikal.',
    'Nilai bawaannya `stretch`: item meregang memenuhi tinggi kontainer. Nilai lain yang umum adalah `flex-start` (atas), `flex-end` (bawah), dan `center` (tengah). Nilai `center` sangat sering dipakai untuk menyejajarkan ikon, teks, dan tombol yang tingginya berbeda dalam satu baris.',
    'Properti ini dipasang pada kontainer dan berlaku untuk semua item di dalamnya.'
  ],
  poin: [
    '`align-items` = posisi pada sumbu silang (vertikal untuk `row`).',
    'Bawaan `stretch`; yang paling sering dipakai `center`.',
    'Dipasang pada kontainer.'
  ],
  contoh: {
    ket: 'Item dengan tinggi berbeda disejajarkan di tengah. Ganti nilai `align-items` untuk membandingkan.',
    html: `<div class="baris">
  <div class="a">Pendek</div>
  <div class="b">Sedang</div>
  <div class="c">Tinggi</div>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.baris {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 140px;
  background: #fff4e0;
}

.baris div { background: #f0a400; padding: 8px; width: 80px; }
.a { height: 30px; }
.b { height: 60px; }
.c { height: 100px; }`
  },
  tantangan: {
    judul: 'Baris profil yang sejajar',
    latar: 'Pada daftar pengikut media sosial, foto profil lebih tinggi daripada nama dan tombol "Ikuti". Akibatnya, nama dan tombol menempel di bagian atas baris sehingga terlihat tidak rapi.',
    tugas: [
      'Sejajarkan foto, nama, dan tombol di tengah secara vertikal pada setiap `.pengikut`.'
    ],
    awal: {
      html: `<div class="pengikut">
  <img src="images/profil.webp" alt="Foto Rina">
  <span class="nama">Rina Wulandari</span>
  <button>Ikuti</button>
</div>
<div class="pengikut">
  <img src="images/profil.webp" alt="Foto Dimas">
  <span class="nama">Dimas Pratama</span>
  <button>Ikuti</button>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.pengikut {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
  /* TODO: sejajarkan semua item di tengah secara vertikal */
}

.pengikut img { width: 48px; height: 48px; border-radius: 50%; }
.nama { flex: 1; font-weight: bold; }
button { background: #2b6cff; color: white; border: 0; padding: 6px 14px; border-radius: 999px; }`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.pengikut {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.pengikut img { width: 48px; height: 48px; border-radius: 50%; }
.nama { flex: 1; font-weight: bold; }
button { background: #2b6cff; color: white; border: 0; padding: 6px 14px; border-radius: 999px; }`
    },
    cek: [
      ['Nama sejajar dengan bagian tengah foto.', T => T.$$('.pengikut').every(p => near(mid(T.box(p.querySelector('.nama'))).y, mid(T.box(p.querySelector('img'))).y, 2))],
      ['Tombol sejajar dengan bagian tengah foto.', T => T.$$('.pengikut').every(p => near(mid(T.box(p.querySelector('button'))).y, mid(T.box(p.querySelector('img'))).y, 2))],
      ['Ketiga item tetap dalam satu baris.', T => T.$$('.pengikut').every(p => T.box(p.querySelector('button')).left > T.box(p.querySelector('.nama')).left)]
    ]
  }
};

C['align-self'] = {
  teori: [
    '`align-self` mengatur posisi satu item flex pada sumbu silang dan menimpa nilai `align-items` dari kontainernya. Nilai yang tersedia sama: `flex-start`, `flex-end`, `center`, dan `stretch`.',
    'Properti ini berguna ketika hampir semua item mengikuti aturan yang sama, tetapi ada satu pengecualian. Misalnya, semua item dalam baris disejajarkan di tengah, sementara satu label harus menempel di bagian atas.',
    'Berbeda dengan `align-items` yang dipasang pada kontainer, `align-self` dipasang pada item itu sendiri.'
  ],
  poin: [
    '`align-self` dipasang pada item, bukan pada kontainer.',
    'Menimpa `align-items` hanya untuk item tersebut.',
    'Cocok untuk satu pengecualian dalam satu baris.'
  ],
  contoh: {
    ket: 'Semua kotak ditengahkan oleh `align-items: center`, kecuali kotak C yang diberi `align-self: flex-end`.',
    html: `<div class="baris">
  <div>A</div>
  <div>B</div>
  <div class="khusus">C</div>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }

.baris {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 120px;
  background: #e8f8ef;
}

.baris div { background: #12a35a; color: white; padding: 12px 18px; }
.khusus { align-self: flex-end; background: #0b5e34 !important; }`
  },
  tantangan: {
    judul: 'Label "Terlaris" pada kartu produk',
    latar: 'Pada baris ringkasan produk, gambar, nama, dan harga disejajarkan di tengah. Tim pemasaran meminta label "Terlaris" ditempatkan menempel di bagian atas baris agar tampak seperti pita, tanpa mengubah posisi item lainnya.',
    tugas: [
      'Tempatkan `.label` menempel pada bagian atas `.ringkasan`.',
      'Pastikan item lainnya tetap sejajar di tengah.'
    ],
    awal: {
      html: `<div class="ringkasan">
  <img src="images/sepatu.webp" alt="Sepatu lari merah">
  <div class="info">
    <b>Sepatu Lari Kencana</b>
    <div>Rp459.000</div>
  </div>
  <span class="label">Terlaris</span>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.ringkasan {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 110px;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 0 12px;
}

.ringkasan img { width: 90px; border-radius: 8px; }
.info { flex: 1; }

.label {
  background: #f0a400;
  color: #1d1600;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 0 0 8px 8px;
  /* TODO: tempelkan label ke bagian atas baris */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.ringkasan {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 110px;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 0 12px;
}

.ringkasan img { width: 90px; border-radius: 8px; }
.info { flex: 1; }

.label {
  background: #f0a400;
  color: #1d1600;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 0 0 8px 8px;
  align-self: flex-start;
}`
    },
    cek: [
      ['Label menempel pada bagian atas baris.', T => near(T.box('.label').top, T.box('.ringkasan').top + 1, 1.5)],
      ['Informasi produk tetap di tengah secara vertikal.', T => near(mid(T.box('.info')).y, mid(T.box('.ringkasan')).y, 2)],
      ['Gambar tetap di tengah secara vertikal.', T => near(mid(T.box('.ringkasan img')).y, mid(T.box('.ringkasan')).y, 2)]
    ]
  }
};

C['margin: auto on flex children'] = {
  teori: [
    'Pada item flex, margin bernilai `auto` menyerap seluruh ruang kosong yang tersisa pada arah tersebut. Misalnya, `margin-left: auto` pada satu item mendorong item itu, beserta item-item sesudahnya, ke ujung kanan kontainer.',
    'Teknik ini memungkinkan pengelompokan item di dua sisi tanpa elemen pembungkus tambahan. Contoh klasiknya adalah bilah navigasi dengan logo dan menu di kiri, sedangkan tombol "Masuk" berada sendirian di kanan.',
    'Apabila `margin: auto` dipasang pada semua sisi item tunggal, item tersebut akan berada tepat di tengah kontainer flex, baik horizontal maupun vertikal.'
  ],
  poin: [
    '`margin-left: auto` mendorong item ke kanan.',
    'Item setelahnya ikut terdorong.',
    '`margin: auto` pada item tunggal menengahkannya di kontainer flex.'
  ],
  contoh: {
    ket: 'Tombol "Keranjang" diberi `margin-left: auto`, sehingga terdorong ke kanan sementara tautan lain tetap di kiri.',
    html: `<nav class="nav">
  <b>Toko</b>
  <a href="#">Pria</a>
  <a href="#">Wanita</a>
  <a href="#" class="keranjang">Keranjang (2)</a>
</nav>`,
    css: `body { font-family: Arial, sans-serif; margin: 0; }

.nav {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff4e0;
  padding: 12px 16px;
}

.nav a { color: #6a3b12; }
.keranjang { margin-left: auto; font-weight: bold; }`
  },
  tantangan: {
    judul: 'Tombol keluar di ujung kanan',
    latar: 'Bilah atas aplikasi absensi menampilkan logo dan beberapa menu di kiri. Tombol "Keluar" seharusnya terpisah di ujung kanan agar tidak tertekan secara tidak sengaja, tanpa menambah elemen pembungkus baru di HTML.',
    tugas: [
      'Dorong tombol `.keluar` ke ujung kanan bilah.',
      'Pastikan logo dan menu lainnya tetap berada di sisi kiri.'
    ],
    awal: {
      html: `<header class="bilah">
  <b class="logo">Absenku</b>
  <a href="#">Hari ini</a>
  <a href="#">Riwayat</a>
  <button class="keluar">Keluar</button>
</header>`,
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.bilah {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #1b3a6b;
  color: white;
  padding: 10px 16px;
}

.bilah a { color: white; }

.keluar {
  background: #d1372b;
  color: white;
  border: 0;
  border-radius: 6px;
  padding: 6px 12px;
  /* TODO: dorong tombol ke ujung kanan */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.bilah {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #1b3a6b;
  color: white;
  padding: 10px 16px;
}

.bilah a { color: white; }

.keluar {
  background: #d1372b;
  color: white;
  border: 0;
  border-radius: 6px;
  padding: 6px 12px;
  margin-left: auto;
}`
    },
    cek: [
      ['Tombol keluar berada di ujung kanan bilah.', T => near(T.box('.keluar').right, T.box('.bilah').right - 16, 2)],
      ['Logo tetap di ujung kiri.', T => near(T.box('.logo').left, T.box('.bilah').left + 16, 2)],
      ['Menu tetap berdekatan dengan logo (jarak 16px).', T => { const a = T.$$('.bilah a').map(x => T.box(x)); return near(a[0].left - T.box('.logo').right, 16, 1.5) && near(a[1].left - a[0].right, 16, 1.5); }]
    ]
  }
};

C['position: absolute & relative'] = {
  teori: [
    '`position: relative` membuat elemen tetap berada di alur normal, tetapi dapat digeser sedikit dengan `top`, `right`, `bottom`, atau `left`. Fungsi yang jauh lebih penting adalah menjadikan elemen tersebut acuan posisi bagi anak yang diberi `position: absolute`.',
    '`position: absolute` mengeluarkan elemen dari alur normal, sehingga elemen lain berperilaku seakan elemen itu tidak ada. Posisinya diukur dari leluhur terdekat yang memiliki `position` selain `static`. Apabila tidak ada, acuannya adalah halaman.',
    'Pola baku untuk menempelkan lencana, tombol tutup, atau label di sudut sebuah kartu adalah: kartu diberi `position: relative`, lencana diberi `position: absolute` dengan `top` dan `right`.'
  ],
  poin: [
    'Induk: `position: relative` sebagai acuan.',
    'Anak: `position: absolute` + `top`/`right`/`bottom`/`left`.',
    'Elemen absolut keluar dari alur dan tidak mendorong elemen lain.'
  ],
  contoh: {
    ket: 'Jumlah notifikasi ditempelkan di sudut kanan atas ikon lonceng. Hapus `position: relative` pada `.ikon` untuk melihat lencana berpindah ke sudut halaman.',
    html: `<div class="ikon">
  🔔
  <span class="lencana">5</span>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 24px; }

.ikon {
  position: relative;
  width: 56px;
  height: 56px;
  font-size: 32px;
  background: #f1f1f6;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.lencana {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #d1372b;
  color: white;
  font-size: 12px;
  font-weight: bold;
  border-radius: 999px;
  padding: 2px 7px;
}`
  },
  tantangan: {
    judul: 'Lencana diskon pada foto produk',
    latar: 'Tim pemasaran meminta lencana "-30%" ditempatkan di sudut kanan atas foto produk, berjarak 8px dari tepi atas dan kanan kartu. Saat ini lencana tampil di bawah judul sebagai teks biasa.',
    tugas: [
      'Jadikan `.kartu` acuan posisi.',
      'Tempatkan `.lencana` 8px dari tepi atas dan 8px dari tepi kanan kartu.',
      'Pastikan lencana tidak lagi mendorong judul ke bawah.'
    ],
    awal: {
      html: `<div class="kartu">
  <img src="images/sepatu.webp" alt="Sepatu lari merah">
  <span class="lencana">-30%</span>
  <h3>Sepatu Lari Kencana</h3>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.kartu {
  width: 220px;
  border: 1px solid #ddd;
  border-radius: 12px;
  overflow: hidden;
  /* TODO 1: jadikan acuan posisi */
}

.kartu img { width: 100%; display: block; }
.kartu h3 { margin: 10px 12px; }

.lencana {
  background: #d1372b;
  color: white;
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 6px;
  /* TODO 2: posisi absolut 8px dari atas dan kanan */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.kartu {
  width: 220px;
  border: 1px solid #ddd;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
}

.kartu img { width: 100%; display: block; }
.kartu h3 { margin: 10px 12px; }

.lencana {
  background: #d1372b;
  color: white;
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 6px;
  position: absolute;
  top: 8px;
  right: 8px;
}`
    },
    cek: [
      ['Lencana berjarak 8px dari tepi atas kartu.', T => near(T.box('.lencana').top - T.box('.kartu').top, 9, 1.5)],
      ['Lencana berjarak 8px dari tepi kanan kartu.', T => near(T.box('.kartu').right - T.box('.lencana').right, 9, 1.5)],
      ['Judul langsung berada di bawah gambar.', T => near(T.box('.kartu h3').top - T.box('.kartu img').bottom, 10, 1.5)]
    ]
  }
};

C['position: fixed'] = {
  teori: [
    '`position: fixed` menempatkan elemen relatif terhadap jendela tampilan (viewport), bukan terhadap halaman. Akibatnya, elemen tetap berada di posisi yang sama di layar meskipun halaman digulir.',
    'Seperti `absolute`, elemen fixed keluar dari alur normal. Posisi diatur dengan `top`, `right`, `bottom`, dan `left`, sedangkan `z-index` memastikan elemen berada di atas konten lain.',
    'Pola yang umum adalah bilah navigasi yang selalu tampil di atas, tombol obrolan bantuan di pojok kanan bawah, atau spanduk persetujuan cookie. Elemen fixed dapat menutupi konten, sehingga beri ruang tambahan, misalnya `padding-top` pada `body` untuk navigasi atas.'
  ],
  poin: [
    'Posisi dihitung dari jendela tampilan.',
    'Tidak ikut bergeser ketika halaman digulir.',
    'Gunakan `z-index` dan beri ruang agar konten tidak tertutup.'
  ],
  contoh: {
    ket: 'Gulir isi pratinjau: bilah atas tetap di tempatnya.',
    maxH: 260,
    html: `<header class="atas">Navigasi tetap</header>
<p>Gulir ke bawah.</p>
<p style="height: 600px">Konten panjang...</p>
<p>Akhir halaman.</p>`,
    css: `body { font-family: Arial, sans-serif; margin: 0; padding: 56px 16px 16px; }

.atas {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: #17171f;
  color: white;
  padding: 12px 16px;
  z-index: 10;
}`
  },
  tantangan: {
    judul: 'Tombol bantuan yang selalu terlihat',
    latar: 'Tim layanan pelanggan ingin tombol "Butuh bantuan?" selalu terlihat di pojok kanan bawah layar, 16px dari tepi kanan dan bawah, agar pengguna dapat menghubungi mereka dari bagian mana pun pada halaman yang panjang.',
    tugas: [
      'Tetapkan posisi `.bantuan` relatif terhadap jendela tampilan.',
      'Tempatkan 16px dari tepi kanan dan 16px dari tepi bawah.',
      'Pastikan tombol tetap terlihat ketika halaman digulir.'
    ],
    maxH: 300,
    awal: {
      html: `<h1>Syarat dan Ketentuan</h1>
<p class="panjang">Isi dokumen yang sangat panjang...</p>
<p>Bagian akhir dokumen.</p>
<button class="bantuan">Butuh bantuan?</button>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px 16px; }

.panjang { height: 900px; background: linear-gradient(#f1f1f6, #dfe6ff); }

.bantuan {
  background: #12a35a;
  color: white;
  border: 0;
  border-radius: 999px;
  padding: 12px 18px;
  font-size: 15px;
  /* TODO: tetap di pojok kanan bawah layar, 16px dari tepi */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px 16px; }

.panjang { height: 900px; background: linear-gradient(#f1f1f6, #dfe6ff); }

.bantuan {
  background: #12a35a;
  color: white;
  border: 0;
  border-radius: 999px;
  padding: 12px 18px;
  font-size: 15px;
  position: fixed;
  right: 16px;
  bottom: 16px;
}`
    },
    cek: [
      ['Tombol berjarak 16px dari tepi kanan layar.', T => near(T.d.documentElement.clientWidth - T.box('.bantuan').right, 16, 1.5)],
      ['Tombol berjarak 16px dari tepi bawah layar.', T => near(T.w.innerHeight - T.box('.bantuan').bottom, 16, 1.5)],
      ['Tombol tetap terlihat setelah halaman digulir.', async T => { T.w.scrollTo(0, 400); await T.wait(60); const ok = near(T.w.innerHeight - T.box('.bantuan').bottom, 16, 1.5); T.w.scrollTo(0, 0); return ok; }]
    ]
  }
};

C['Web-safe fonts'] = {
  teori: [
    'Jenis huruf aman web (web-safe fonts) adalah jenis huruf yang hampir pasti terpasang di sebagian besar perangkat, seperti Arial, Verdana, Tahoma, Georgia, Times New Roman, dan Courier New. Karena sudah ada di perangkat, jenis huruf ini tidak perlu diunduh.',
    'Properti `font-family` menerima daftar jenis huruf yang dipisahkan koma, disebut font stack. Browser memakai jenis huruf pertama yang tersedia, kemudian yang berikutnya, dan seterusnya. Daftar selalu diakhiri dengan keluarga generik seperti `sans-serif`, `serif`, atau `monospace` sebagai jaminan terakhir.',
    'Nama jenis huruf yang mengandung spasi ditulis di antara tanda kutip, misalnya `"Times New Roman"`.'
  ],
  poin: [
    'Font stack: pilihan utama, cadangan, lalu keluarga generik.',
    'Kutip nama yang mengandung spasi.',
    'Serif untuk kesan klasik, sans-serif untuk antarmuka, monospace untuk kode.'
  ],
  contoh: {
    ket: 'Tiga keluarga generik dengan font stack masing-masing.',
    html: `<h2 class="serif">Georgia (serif)</h2>
<p class="sans">Verdana (sans-serif) untuk teks antarmuka.</p>
<p class="mono">Courier New (monospace) untuk kode.</p>`,
    css: `body { padding: 8px 16px; }

.serif { font-family: Georgia, "Times New Roman", serif; }
.sans { font-family: Verdana, Geneva, sans-serif; }
.mono { font-family: "Courier New", Courier, monospace; }`
  },
  tantangan: {
    judul: 'Tipografi undangan pernikahan',
    latar: 'Sebuah undangan pernikahan digital memakai jenis huruf yang tidak tersedia di banyak ponsel, sehingga tampil berbeda-beda. Pemiliknya ingin jenis huruf aman web dengan cadangan yang jelas.',
    tugas: [
      'Beri judul `h1` font stack: Georgia, lalu "Times New Roman", lalu `serif`.',
      'Beri teks isi (`body`) font stack: Verdana, lalu Geneva, lalu `sans-serif`.',
      'Beri `.kode-hadir` font stack: "Courier New", lalu `monospace`.'
    ],
    awal: {
      html: `<h1>Rani &amp; Bayu</h1>
<p>Dengan hormat kami mengundang Anda pada pernikahan kami, Sabtu, 14 Februari, di Gedung Serbaguna.</p>
<p>Kode kehadiran: <span class="kode-hadir">RB-1402</span></p>`,
      css: `body {
  padding: 12px 16px;
  text-align: center;
  font-family: "Brush Script Fancy";
  /* TODO 2: ganti dengan font stack Verdana, Geneva, sans-serif */
}

h1 {
  color: #8a5a44;
  /* TODO 1: font stack Georgia, "Times New Roman", serif */
}

.kode-hadir {
  /* TODO 3: font stack "Courier New", monospace */
}`
    },
    solusi: {
      css: `body {
  padding: 12px 16px;
  text-align: center;
  font-family: Verdana, Geneva, sans-serif;
}

h1 {
  color: #8a5a44;
  font-family: Georgia, "Times New Roman", serif;
}

.kode-hadir {
  font-family: "Courier New", monospace;
}`
    },
    cek: [
      ['Judul memakai Georgia dengan cadangan serif.', T => { const f = T.css('h1', 'font-family'); return /^georgia/i.test(f) && /\bserif$/i.test(f) && !/sans-serif$/i.test(f); }],
      ['Teks isi memakai Verdana dengan cadangan sans-serif.', T => { const f = T.css('p', 'font-family'); return /^verdana/i.test(f) && /sans-serif$/i.test(f); }],
      ['Kode kehadiran memakai Courier New dengan cadangan monospace.', T => { const f = T.css('.kode-hadir', 'font-family'); return /^"?courier new"?/i.test(f) && /monospace$/i.test(f); }]
    ]
  }
};

C['Google Fonts'] = {
  teori: [
    'Google Fonts menyediakan ratusan jenis huruf gratis yang dimuat dari internet, sehingga tampilan huruf seragam di semua perangkat. Penggunaannya terdiri atas dua langkah: memuat berkas jenis huruf, lalu memakainya di CSS.',
    'Langkah pertama adalah menyalin tag `<link>` dari situs fonts.google.com ke dalam `<head>`, sebelum tautan ke `style.css`. Langkah kedua adalah menulis nama jenis huruf tersebut pada `font-family`, tetap dengan cadangan generik, misalnya `font-family: "Poppins", sans-serif;`.',
    'Setiap ketebalan (weight) yang dipilih menambah ukuran unduhan. Pilih hanya ketebalan yang benar-benar dipakai, misalnya 400 dan 700.'
  ],
  poin: [
    'Tempel `<link>` Google Fonts di `<head>`.',
    'Pakai nama jenis huruf di `font-family` dengan cadangan generik.',
    'Muat seperlunya saja ketebalan yang dipakai.'
  ],
  contoh: {
    ket: 'Jenis huruf Poppins dimuat dari Google Fonts melalui `<link>` di `<head>`. Jika koneksi ke Google Fonts diblokir, cadangan `sans-serif` yang dipakai.',
    head: `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap" rel="stylesheet">`,
    html: `<h1>Poppins 700</h1>
<p>Poppins 400 untuk paragraf yang nyaman dibaca.</p>`,
    css: `body {
  font-family: "Poppins", sans-serif;
  padding: 8px 16px;
}

h1 { font-weight: 700; }`
  },
  tantangan: {
    judul: 'Huruf merek untuk situs kafe',
    latar: 'Panduan merek sebuah kafe menetapkan jenis huruf "Playfair Display" untuk judul dan "Lato" untuk teks isi. Desainer sudah menyiapkan CSS warna, tetapi jenis huruf belum dimuat.',
    tugas: [
      'Muat "Playfair Display" (700) dan "Lato" (400) dari Google Fonts melalui `<link>` di `<head>`.',
      'Pakai "Playfair Display" dengan cadangan `serif` untuk `h1`.',
      'Pakai "Lato" dengan cadangan `sans-serif` untuk `body`.'
    ],
    base: {head: '<!-- TODO 1: tempel <link> Google Fonts di sini -->'},
    awal: {
      html: `<h1>Kafe Kebun</h1>
<p>Kopi lokal, roti rumahan, dan halaman hijau yang teduh.</p>`,
      css: `body {
  padding: 8px 16px;
  color: #2f3e2c;
  /* TODO 3: font-family Lato dengan cadangan sans-serif */
}

h1 {
  color: #3d6b35;
  /* TODO 2: font-family Playfair Display dengan cadangan serif */
}`
    },
    solusi: {
      head: `<link href="https://fonts.googleapis.com/css2?family=Lato&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">`,
      css: `body {
  padding: 8px 16px;
  color: #2f3e2c;
  font-family: "Lato", sans-serif;
}

h1 {
  color: #3d6b35;
  font-family: "Playfair Display", serif;
}`
    },
    cek: [
      ['`<link>` Google Fonts memuat Playfair Display dan Lato.', T => T.$$('head link[href*="fonts.googleapis.com"]').some(l => /Playfair\+Display/i.test(l.href) || /Playfair%20Display/i.test(l.href)) && T.$$('head link[href*="fonts.googleapis.com"]').some(l => /family=Lato/i.test(l.href))],
      ['Judul memakai Playfair Display dengan cadangan serif.', T => { const f = T.css('h1', 'font-family'); return /^"?playfair display"?/i.test(f) && /(^|,\s*)serif$/i.test(f); }],
      ['Teks isi memakai Lato dengan cadangan sans-serif.', T => { const f = T.css('p', 'font-family'); return /^"?lato"?/i.test(f) && /sans-serif$/i.test(f); }]
    ]
  }
};

C['Color palettes'] = {
  teori: [
    'Palet warna adalah sekumpulan kecil warna yang dipakai secara konsisten di seluruh antarmuka: biasanya satu warna utama untuk aksi, satu warna aksen, warna latar, dan warna teks. Alat seperti Coolors membantu menyusun palet yang serasi.',
    'Agar konsisten dan mudah diganti, palet sebaiknya disimpan sebagai variabel CSS (custom properties) pada `:root`, misalnya `--warna-utama: #2b6cff;`. Variabel tersebut kemudian dipakai dengan `var(--warna-utama)`. Mengganti nilai satu variabel akan memperbarui semua bagian yang memakainya.',
    'Selain keserasian, perhatikan kontras antara teks dan latarnya agar tetap mudah dibaca.'
  ],
  poin: [
    'Simpan palet sebagai variabel pada `:root`.',
    'Gunakan dengan `var(--nama)`.',
    'Ganti satu nilai, seluruh antarmuka ikut berubah.'
  ],
  contoh: {
    ket: 'Seluruh warna berasal dari empat variabel. Ubah nilai `--utama` untuk melihat semua bagian yang memakainya ikut berganti.',
    html: `<header>Kebun Kita</header>
<p>Bibit tanaman dikirim ke seluruh Indonesia.</p>
<button>Belanja bibit</button>`,
    css: `:root {
  --utama: #2e7d32;
  --aksen: #f9a825;
  --latar: #f1f8e9;
  --teks: #1b2e1c;
}

body { font-family: Arial, sans-serif; background: var(--latar); color: var(--teks); margin: 0; }
header { background: var(--utama); color: white; padding: 12px 16px; font-weight: bold; }
p { padding: 0 16px; }
button { margin-left: 16px; background: var(--aksen); color: var(--teks); border: 0; padding: 10px 16px; border-radius: 8px; }`
  },
  tantangan: {
    judul: 'Palet untuk aplikasi keuangan',
    latar: 'Aplikasi pencatat keuangan akan mengganti identitas warnanya. Agar penggantian berikutnya cukup dilakukan di satu tempat, palet baru harus disimpan sebagai variabel CSS lalu dipakai pada komponen.',
    tugas: [
      'Isi variabel pada `:root`: `--utama: #0f4c81`, `--aksen: #ffb703`, `--latar: #f4f7fb`.',
      'Pakai `--utama` untuk latar header, `--latar` untuk latar body, dan `--aksen` untuk latar tombol.'
    ],
    awal: {
      html: `<header>Dompetku</header>
<main>
  <p>Saldo bulan ini: <b>Rp2.350.000</b></p>
  <button>Catat pengeluaran</button>
</main>`,
      css: `:root {
  /* TODO 1: definisikan --utama, --aksen, dan --latar */
}

body {
  font-family: Arial, sans-serif;
  margin: 0;
  /* TODO 2: latar memakai --latar */
}

header {
  color: white;
  padding: 12px 16px;
  font-weight: bold;
  /* TODO 2: latar memakai --utama */
}

main { padding: 4px 16px 16px; }

button {
  border: 0;
  padding: 10px 16px;
  border-radius: 8px;
  /* TODO 2: latar memakai --aksen */
}`
    },
    solusi: {
      css: `:root {
  --utama: #0f4c81;
  --aksen: #ffb703;
  --latar: #f4f7fb;
}

body {
  font-family: Arial, sans-serif;
  margin: 0;
  background: var(--latar);
}

header {
  color: white;
  padding: 12px 16px;
  font-weight: bold;
  background: var(--utama);
}

main { padding: 4px 16px 16px; }

button {
  border: 0;
  padding: 10px 16px;
  border-radius: 8px;
  background: var(--aksen);
}`
    },
    cek: [
      ['Variabel palet terdefinisi pada `:root` dengan nilai yang diminta.', T => { const s = T.w.getComputedStyle(T.d.documentElement); return s.getPropertyValue('--utama').trim().toLowerCase() === '#0f4c81' && s.getPropertyValue('--aksen').trim().toLowerCase() === '#ffb703' && s.getPropertyValue('--latar').trim().toLowerCase() === '#f4f7fb'; }],
      ['Header berlatar warna utama.', T => T.css('header', 'background-color') === 'rgb(15, 76, 129)'],
      ['Body berlatar warna latar.', T => T.css('body', 'background-color') === 'rgb(244, 247, 251)'],
      ['Tombol berlatar warna aksen.', T => T.css('button', 'background-color') === 'rgb(255, 183, 3)'],
      ['Mengganti `--utama` mengubah warna header (benar-benar memakai variabel).', T => { T.d.documentElement.style.setProperty('--utama', '#ff0000'); const ok = T.css('header', 'background-color') === 'rgb(255, 0, 0)'; T.d.documentElement.style.removeProperty('--utama'); return ok; }]
    ]
  }
};

C['Background images'] = {
  teori: [
    'Properti `background-image: url("alamat")` memasang gambar sebagai latar elemen. Berbeda dengan `<img>`, gambar latar bersifat dekoratif: tidak memiliki teks alternatif dan tidak menentukan ukuran elemen, sehingga elemennya perlu diberi tinggi atau isi.',
    '`background-size: cover` memperbesar gambar hingga menutupi seluruh elemen tanpa merusak proporsi; sebagian tepi gambar dapat terpotong. `background-position: center` menjaga bagian tengah gambar tetap terlihat, dan `background-repeat: no-repeat` mencegah gambar diulang.',
    'Apabila teks ditempatkan di atas gambar latar, pastikan kontrasnya cukup, misalnya dengan lapisan gelap transparan atau bayangan teks.'
  ],
  poin: [
    '`background-image: url(...)` untuk gambar dekoratif.',
    '`background-size: cover` + `background-position: center`.',
    'Elemen perlu tinggi agar gambar latar terlihat.'
  ],
  contoh: {
    ket: 'Bagian utama halaman dengan gambar latar yang menutupi seluruh area.',
    html: `<section class="hero">
  <h1>Jelajahi Galaksi</h1>
</section>`,
    css: `body { font-family: Arial, sans-serif; margin: 0; }

.hero {
  height: 200px;
  background-image: url("images/space.webp");
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero h1 { color: white; }`
  },
  tantangan: {
    judul: 'Sampul halaman agen wisata',
    latar: 'Halaman agen wisata membutuhkan bagian sampul dengan foto pantai yang menutupi seluruh area, setinggi 220px, dengan bagian tengah foto tetap terlihat di layar berbagai ukuran.',
    tugas: [
      'Pasang `images/pantai.webp` sebagai gambar latar `.sampul`.',
      'Buat gambar menutupi seluruh area tanpa diulang, dengan titik fokus di tengah.',
      'Tetapkan tinggi `.sampul` 220px.'
    ],
    awal: {
      html: `<section class="sampul">
  <h1>Pantai Tanjung Aan</h1>
</section>`,
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.sampul {
  display: flex;
  align-items: flex-end;
  padding: 0 16px;
  /* TODO 1: gambar latar images/pantai.webp */
  /* TODO 2: menutupi area, tidak diulang, fokus di tengah */
  /* TODO 3: tinggi 220px */
}

.sampul h1 { color: white; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6); }`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.sampul {
  display: flex;
  align-items: flex-end;
  padding: 0 16px;
  background-image: url("images/pantai.webp");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  height: 220px;
}

.sampul h1 { color: white; text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6); }`
    },
    cek: [
      ['Gambar latar memakai `images/pantai.webp`.', T => T.css('.sampul', 'background-image').includes('f4d9a6')],
      ['Gambar menutupi area (`cover`) dan tidak diulang.', T => T.css('.sampul', 'background-size') === 'cover' && /no-repeat/.test(T.css('.sampul', 'background-repeat'))],
      ['Titik fokus gambar di tengah.', T => T.css('.sampul', 'background-position') === '50% 50%'],
      ['Tinggi sampul 220px.', T => near(T.box('.sampul').height, 220, 1)]
    ]
  }
};

C['Gradients'] = {
  teori: [
    'Gradien adalah peralihan halus antara dua warna atau lebih. Di CSS, gradien diperlakukan sebagai gambar, sehingga dipasang melalui `background` atau `background-image`, misalnya `background: linear-gradient(90deg, #ff5a36, #ff3d8b);`.',
    'Argumen pertama `linear-gradient` adalah arah, ditulis sebagai sudut (`90deg` berarti dari kiri ke kanan, `180deg` dari atas ke bawah) atau kata kunci seperti `to right`. Argumen berikutnya adalah daftar warna, yang dapat disertai posisi seperti `#fff 40%`.',
    '`radial-gradient` menghasilkan gradien melingkar dari titik tengah ke luar. Gradien juga dapat ditumpuk di atas gambar untuk membuat lapisan gelap agar teks lebih terbaca.'
  ],
  poin: [
    'Gradien = gambar, dipasang lewat `background`.',
    'Arah: sudut (`90deg`) atau `to right`, `to bottom`.',
    'Bisa ditumpuk di atas gambar latar untuk lapisan gelap.'
  ],
  contoh: {
    ket: 'Gradien linear dengan dua arah berbeda dan gradien radial.',
    html: `<div class="kotak a">90deg</div>
<div class="kotak b">to bottom</div>
<div class="kotak c">radial</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; display: flex; gap: 8px; flex-wrap: wrap; }

.kotak { width: 120px; height: 90px; border-radius: 12px; color: white; display: flex; justify-content: center; align-items: center; font-weight: bold; }

.a { background: linear-gradient(90deg, #ff5a36, #ff3d8b); }
.b { background: linear-gradient(to bottom, #2b6cff, #7a4dff); }
.c { background: radial-gradient(circle, #ffd24a, #f0a400); }`
  },
  tantangan: {
    judul: 'Tombol daftar bergradien',
    latar: 'Untuk kampanye tahun baru, tim desain meminta tombol "Daftar sekarang" memakai gradien dari oranye `#ff5a36` ke merah muda `#ff3d8b` secara mendatar (dari kiri ke kanan), dan kartu promo memakai gradien vertikal dari `#1b1442` ke `#3a2a8c`.',
    tugas: [
      'Beri `.daftar` gradien linear dari kiri ke kanan: `#ff5a36` ke `#ff3d8b`.',
      'Beri `.promo` gradien linear dari atas ke bawah: `#1b1442` ke `#3a2a8c`.'
    ],
    awal: {
      html: `<div class="promo">
  <h2>Kelas Coding Tahun Baru</h2>
  <p>Diskon 40% untuk 100 pendaftar pertama.</p>
  <button class="daftar">Daftar sekarang</button>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.promo {
  color: white;
  padding: 4px 18px 18px;
  border-radius: 16px;
  /* TODO 2: gradien atas ke bawah #1b1442 → #3a2a8c */
}

.daftar {
  color: white;
  border: 0;
  padding: 12px 20px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: bold;
  /* TODO 1: gradien kiri ke kanan #ff5a36 → #ff3d8b */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; padding: 12px; }

.promo {
  color: white;
  padding: 4px 18px 18px;
  border-radius: 16px;
  background: linear-gradient(to bottom, #1b1442, #3a2a8c);
}

.daftar {
  color: white;
  border: 0;
  padding: 12px 20px;
  border-radius: 999px;
  font-size: 16px;
  font-weight: bold;
  background: linear-gradient(90deg, #ff5a36, #ff3d8b);
}`
    },
    cek: [
      ['Tombol memakai gradien linear dari `#ff5a36` ke `#ff3d8b`.', T => { const g = T.css('.daftar', 'background-image'); return /^linear-gradient/.test(g) && g.indexOf('rgb(255, 90, 54)') >= 0 && g.indexOf('rgb(255, 90, 54)') < g.indexOf('rgb(255, 61, 139)'); }],
      ['Gradien tombol mengalir dari kiri ke kanan.', T => /^linear-gradient\((90deg|to right)/.test(T.css('.daftar', 'background-image'))],
      ['Kartu promo memakai gradien dari `#1b1442` ke `#3a2a8c`.', T => { const g = T.css('.promo', 'background-image'); return /^linear-gradient/.test(g) && g.indexOf('rgb(27, 20, 66)') >= 0 && g.indexOf('rgb(27, 20, 66)') < g.indexOf('rgb(58, 42, 140)'); }],
      ['Gradien kartu mengalir dari atas ke bawah.', T => /^linear-gradient\((rgb|180deg|to bottom)/.test(T.css('.promo', 'background-image'))]
    ]
  }
};

C['Text-shadow'] = {
  teori: [
    '`text-shadow` menambahkan bayangan pada huruf. Nilainya terdiri atas geser horizontal, geser vertikal, radius kabur, dan warna, misalnya `text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);`. Beberapa bayangan dapat ditumpuk dengan memisahkannya dengan koma.',
    'Fungsi praktis yang paling umum adalah meningkatkan keterbacaan teks terang di atas gambar atau latar yang ramai. Bayangan gelap yang lembut membuat tepi huruf tetap terlihat tanpa harus mengubah gambar latarnya.',
    'Gunakan secukupnya: bayangan yang terlalu tebal atau berwarna mencolok justru menurunkan keterbacaan.'
  ],
  poin: [
    'Urutan nilai: geser-x, geser-y, kabur, warna.',
    'Cocok untuk teks terang di atas gambar.',
    'Gunakan warna transparan dengan `rgba()` agar halus.'
  ],
  contoh: {
    ket: 'Judul yang sama di atas gambar, tanpa dan dengan bayangan.',
    html: `<div class="latar">
  <h2>Tanpa bayangan</h2>
  <h2 class="bayang">Dengan bayangan</h2>
</div>`,
    css: `body { font-family: Arial, sans-serif; margin: 0; }

.latar {
  background: url("images/pantai.webp") center / cover;
  padding: 8px 16px;
}

h2 { color: white; }

.bayang { text-shadow: 0 2px 6px rgba(0, 0, 0, 0.7); }`
  },
  tantangan: {
    judul: 'Judul yang terbaca di atas foto',
    latar: 'Di halaman promosi festival, judul putih tampak samar karena foto latarnya terang. Fotografer tidak mengizinkan fotonya digelapkan, sehingga tim memilih menambahkan bayangan pada teks.',
    tugas: [
      'Beri `h1` bayangan gelap: geser vertikal 2px, kabur 8px, warna hitam dengan transparansi 0.7.',
      'Beri paragraf bayangan yang lebih tipis (kabur maksimal 4px).'
    ],
    awal: {
      html: `<section class="festival">
  <h1>Festival Layang-Layang 2026</h1>
  <p>Pantai Parangtritis · 12–14 Juli</p>
</section>`,
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.festival {
  background: url("images/pantai.webp") center / cover;
  padding: 24px 16px;
  color: white;
}

h1 {
  margin: 0 0 6px;
  /* TODO 1: bayangan 0 2px 8px rgba(0, 0, 0, 0.7) */
}

p {
  margin: 0;
  font-weight: bold;
  /* TODO 2: bayangan yang lebih tipis */
}`
    },
    solusi: {
      css: `body { font-family: Arial, sans-serif; margin: 0; }

.festival {
  background: url("images/pantai.webp") center / cover;
  padding: 24px 16px;
  color: white;
}

h1 {
  margin: 0 0 6px;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
}

p {
  margin: 0;
  font-weight: bold;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
}`
    },
    cek: [
      ['Judul memiliki bayangan hitam transparan dengan kabur 8px.', T => { const s = T.css('h1', 'text-shadow'); return /rgba\(0, 0, 0, 0\.7\)/.test(s) && / 8px/.test(s) && / 2px /.test(s); }],
      ['Paragraf memiliki bayangan.', T => T.css('p', 'text-shadow') !== 'none'],
      ['Bayangan paragraf lebih tipis (kabur maksimal 4px).', T => { const m = T.css('p', 'text-shadow').match(/(-?[\d.]+)px (-?[\d.]+)px ([\d.]+)px/); return m && +m[3] <= 4; }]
    ]
  }
};
})();
