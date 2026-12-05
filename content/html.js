(() => {
const C = window.CONTENT = window.CONTENT || {};
const has = (T, s) => !!T.$(s);

C['Document structure'] = {
  teori: [
    'Setiap dokumen HTML disusun dengan kerangka yang sama. Baris `<!DOCTYPE html>` di awal berkas memberi tahu browser bahwa dokumen ditulis dengan standar HTML5, sehingga halaman ditampilkan dalam mode standar, bukan mode kompatibilitas lama.',
    'Elemen `<html>` merupakan akar dari seluruh dokumen dan sebaiknya diberi atribut `lang` agar browser, mesin pencari, dan pembaca layar mengetahui bahasa kontennya. Di dalamnya terdapat dua bagian utama: `<head>` berisi informasi tentang halaman (metadata) yang tidak tampil di area konten, sedangkan `<body>` berisi semua konten yang dilihat pengguna.',
    'Bagian `<head>` lazimnya memuat `<meta charset="UTF-8">` agar karakter seperti huruf beraksen tampil benar, `<meta name="viewport">` agar tampilan menyesuaikan layar ponsel, `<title>` yang menjadi judul tab browser dan judul hasil pencarian, serta `<link>` untuk menghubungkan berkas CSS.'
  ],
  poin: [
    'Urutan baku: `<!DOCTYPE html>` → `<html lang="id">` → `<head>` → `<body>`.',
    'Isi `<head>` tidak tampil di halaman, tetapi memengaruhi cara halaman ditampilkan dan ditemukan.',
    'Judul pada `<title>` tampil di tab browser (lihat bilah alamat pada pratinjau).'
  ],
  contoh: {
    ket: 'Halaman profil sederhana sebuah kedai kopi. Perhatikan bahwa judul tab berasal dari `<title>`, sedangkan warna latar berasal dari `style.css` yang dihubungkan melalui `<link>`.',
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kedai Kopi Senja</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Kedai Kopi Senja</h1>
    <p>Buka setiap hari pukul 08.00–22.00 di Jalan Melati No. 7.</p>
  </body>
</html>
`,
      'style.css': `body {
  font-family: Georgia, serif;
  background-color: #fff4e0;
  color: #4a2c12;
  padding: 16px;
}
`
    }
  },
  tantangan: {
    judul: 'Rapikan kerangka halaman toko',
    latar: 'Rekan Anda membuat halaman toko roti, tetapi tab browser hanya menampilkan "Tanpa judul", desain dari `style.css` tidak terpakai, dan pembaca layar tidak mengetahui bahasa halamannya. Penyebabnya adalah kerangka dokumen yang belum lengkap.',
    tugas: [
      'Tambahkan atribut `lang="id"` pada elemen `<html>`.',
      'Lengkapi `<head>` dengan `<meta charset="UTF-8">` dan `<title>` berisi nama toko, "Roti Bu Ani".',
      'Hubungkan `style.css` agar latar halaman berubah menjadi krem.',
      'Pastikan judul dan paragraf berada di dalam `<body>`.'
    ],
    awal: {files: {
      'index.html': `<!DOCTYPE html>
<!-- TODO 1: tambahkan atribut lang="id" pada tag html di bawah -->
<html>
  <head>
    <!-- TODO 2: tambahkan meta charset UTF-8 -->
    <!-- TODO 3: tambahkan title berisi "Roti Bu Ani" -->
    <!-- TODO 4: hubungkan style.css dengan tag link -->
  </head>
  <body>
    <h1>Roti Bu Ani</h1>
    <p>Roti hangat setiap pagi, langsung dari oven.</p>
  </body>
</html>
`,
      'style.css': `body {
  font-family: Arial, sans-serif;
  background-color: #fdf1d6;
  color: #3b2a1a;
  padding: 16px;
}
`
    }},
    solusi: {files: {
      'index.html': `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Roti Bu Ani</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Roti Bu Ani</h1>
    <p>Roti hangat setiap pagi, langsung dari oven.</p>
  </body>
</html>
`,
      'style.css': `body {
  font-family: Arial, sans-serif;
  background-color: #fdf1d6;
  color: #3b2a1a;
  padding: 16px;
}
`
    }},
    cek: [
      ['Elemen `<html>` memiliki `lang="id"`.', T => T.d.documentElement.lang.toLowerCase() === 'id'],
      ['Judul tab adalah "Roti Bu Ani".', T => T.d.title.trim() === 'Roti Bu Ani'],
      ['Terdapat `<meta charset="UTF-8">`.', T => /utf-?8/i.test(T.$('meta[charset]')?.getAttribute('charset') || '')],
      ['`style.css` terhubung: latar halaman berwarna krem.', T => T.css('body', 'background-color') === 'rgb(253, 241, 214)'],
      ['Judul dan paragraf tampil di dalam `<body>`.', T => has(T, 'body h1') && has(T, 'body p')]
    ]
  }
};

C['Core HTML tags'] = {
  teori: [
    'HTML menandai setiap bagian konten dengan elemen yang sesuai maknanya. Elemen judul `<h1>` sampai `<h6>` menyusun hierarki: `<h1>` adalah judul utama halaman, `<h2>` judul bagian, `<h3>` subbagian, dan seterusnya. Paragraf ditulis dengan `<p>`.',
    'Untuk penekanan di dalam teks, gunakan `<strong>` bila bagian itu penting (umumnya ditampilkan tebal) dan `<em>` bila bagian itu diberi tekanan pengucapan (umumnya miring). Pemilihan elemen didasarkan pada makna, bukan tampilan; tampilan dapat diubah kemudian dengan CSS.',
    'Struktur judul yang tertata membantu pembaca memindai halaman, membantu mesin pencari memahami isi, dan memungkinkan pengguna pembaca layar melompat antarbagian.'
  ],
  poin: [
    'Satu halaman umumnya memiliki satu `<h1>`.',
    'Jangan melompati tingkat judul hanya karena ukuran hurufnya; atur ukuran dengan CSS.',
    '`<strong>` untuk penting, `<em>` untuk penekanan.'
  ],
  contoh: {
    ket: 'Artikel blog singkat dengan judul utama, dua judul bagian, paragraf, dan penekanan.',
    html: `<h1>Belajar HTML dalam Seminggu</h1>
<p>Panduan ini disusun untuk <strong>pemula yang belum pernah menulis kode</strong>.</p>

<h2>Hari pertama</h2>
<p>Kenali struktur dokumen dan elemen judul.</p>

<h2>Hari kedua</h2>
<p>Latih penulisan paragraf dan <em>penekanan</em> pada teks.</p>`,
    css: `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
  line-height: 1.5;
}`
  },
  tantangan: {
    judul: 'Halaman resep yang mudah dipindai',
    latar: 'Sebuah blog kuliner menerima keluhan: halaman resep sulit dibaca karena semuanya ditulis sebagai teks biasa tanpa judul. Pembaca ingin langsung melihat nama resep, bagian bahan, dan bagian cara membuat.',
    tugas: [
      'Jadikan "Nasi Goreng Kampung" sebagai judul utama halaman.',
      'Jadikan "Bahan" dan "Cara membuat" sebagai judul bagian.',
      'Bungkus setiap kalimat penjelasan dengan paragraf.',
      'Beri penekanan penting pada peringatan "jangan gunakan api terlalu besar".'
    ],
    awal: {
      html: `<!-- TODO: ubah setiap baris menjadi elemen yang tepat (h1, h2, p, strong) -->
Nasi Goreng Kampung
Resep sederhana untuk dua porsi.
Bahan
Dua piring nasi, tiga siung bawang merah, dan satu butir telur.
Cara membuat
Tumis bumbu hingga harum, lalu masukkan nasi. Ingat, jangan gunakan api terlalu besar agar nasi tidak gosong.`,
      css: `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
}
h1 { color: #b4431b; }
h2 { color: #6a3b12; border-bottom: 2px solid #f1d3b5; }`
    },
    solusi: {
      html: `<h1>Nasi Goreng Kampung</h1>
<p>Resep sederhana untuk dua porsi.</p>
<h2>Bahan</h2>
<p>Dua piring nasi, tiga siung bawang merah, dan satu butir telur.</p>
<h2>Cara membuat</h2>
<p>Tumis bumbu hingga harum, lalu masukkan nasi. Ingat, <strong>jangan gunakan api terlalu besar</strong> agar nasi tidak gosong.</p>`
    },
    cek: [
      ['Judul utama berisi "Nasi Goreng Kampung".', T => /Nasi Goreng Kampung/.test(T.text('h1'))],
      ['Ada judul bagian "Bahan" dan "Cara membuat".', T => { const t = T.$$('h2').map(x => x.textContent.trim()); return t.some(x => /^Bahan$/i.test(x)) && t.some(x => /^Cara membuat$/i.test(x)); }],
      ['Ketiga kalimat penjelasan berada di dalam paragraf.', T => T.$$('p').length >= 3],
      ['Peringatan diberi penekanan penting.', T => T.$$('strong, b').some(x => /api terlalu besar/i.test(x.textContent))]
    ]
  }
};

C['Nesting'] = {
  teori: [
    'Elemen HTML dapat ditempatkan di dalam elemen lain. Hubungan ini disebut penyarangan (nesting): elemen yang membungkus disebut induk (parent) dan elemen di dalamnya disebut anak (child). Struktur bersarang inilah yang kemudian dibaca browser sebagai pohon dokumen.',
    'Aturan utamanya adalah tag yang dibuka terakhir harus ditutup lebih dahulu. Penulisan `<p><strong>Teks</p></strong>` tidak valid karena urutan penutupnya terbalik. Indentasi (menjorok) yang konsisten membantu melihat hubungan induk dan anak secara sekilas.',
    'Penyarangan yang benar juga menentukan hasil CSS dan JavaScript. Selektor seperti `nav a` hanya mengenai tautan yang benar-benar berada di dalam `<nav>`.'
  ],
  poin: [
    'Tutup tag dengan urutan terbalik dari urutan membukanya.',
    'Beri indentasi dua spasi untuk setiap tingkat penyarangan.',
    'Struktur bersarang menentukan elemen mana yang terkena aturan CSS.'
  ],
  contoh: {
    ket: 'Menu navigasi: `<nav>` membungkus `<ul>`, yang membungkus beberapa `<li>`, dan setiap `<li>` membungkus satu `<a>`. CSS hanya menata tautan di dalam `nav`.',
    html: `<nav>
  <ul>
    <li><a href="#">Beranda</a></li>
    <li><a href="#">Menu</a></li>
    <li><a href="#">Kontak</a></li>
  </ul>
</nav>
<p>Tautan <a href="#">ini</a> berada di luar nav, sehingga tidak ikut berubah.</p>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }
nav ul {
  list-style: none;
  display: flex;
  gap: 8px;
  padding: 0;
}
nav a {
  background: #2b6cff;
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  text-decoration: none;
}`
  },
  tantangan: {
    judul: 'Menu navigasi kedai',
    latar: 'Desainer sudah menyiapkan CSS untuk menu navigasi kedai berbentuk deretan tombol. Namun gaya tersebut hanya berlaku jika strukturnya `nav > ul > li > a`. Saat ini tautan ditulis lepas sehingga tampil sebagai teks biasa.',
    tugas: [
      'Bungkus ketiga tautan dalam struktur `nav` → `ul` → `li` → `a`.',
      'Pastikan setiap `<li>` berisi tepat satu tautan.',
      'Gunakan indentasi agar penyarangannya mudah dibaca.'
    ],
    awal: {
      html: `<!-- TODO: susun ulang tautan di bawah menjadi nav > ul > li > a -->
<a href="#beranda">Beranda</a>
<a href="#menu">Menu</a>
<a href="#kontak">Kontak</a>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }
nav ul {
  list-style: none;
  display: flex;
  gap: 8px;
  padding: 0;
}
nav li a {
  display: inline-block;
  background: #6a3b12;
  color: #fff4e0;
  padding: 8px 14px;
  border-radius: 8px;
  text-decoration: none;
}`
    },
    solusi: {
      html: `<nav>
  <ul>
    <li><a href="#beranda">Beranda</a></li>
    <li><a href="#menu">Menu</a></li>
    <li><a href="#kontak">Kontak</a></li>
  </ul>
</nav>`
    },
    cek: [
      ['Ketiga tautan berada di dalam `nav ul li`.', T => T.$$('nav ul li > a').length === 3],
      ['Setiap `<li>` berisi satu tautan.', T => T.$$('nav li').length === 3 && T.$$('nav li').every(li => li.querySelectorAll('a').length === 1)],
      ['Tautan tampil sebagai tombol berwarna cokelat.', T => T.$$('nav a').every(a => T.css(a, 'background-color') === 'rgb(106, 59, 18)')]
    ]
  }
};

C['Lists'] = {
  teori: [
    'HTML menyediakan dua jenis daftar yang paling sering digunakan. Daftar tak berurutan `<ul>` (unordered list) dipakai ketika urutan butir tidak penting, misalnya daftar bahan. Daftar berurutan `<ol>` (ordered list) dipakai ketika urutan memiliki arti, misalnya langkah-langkah.',
    'Setiap butir daftar ditulis dengan `<li>` (list item) dan harus menjadi anak langsung dari `<ul>` atau `<ol>`. Browser secara otomatis menambahkan penanda: titik untuk `<ul>` dan angka untuk `<ol>`.',
    'Daftar juga menjadi dasar banyak komponen antarmuka, seperti menu navigasi dan daftar produk, karena maknanya jelas bagi pembaca layar: pengguna diberi tahu jumlah butir dalam daftar.'
  ],
  poin: [
    '`<ul>` untuk kumpulan tanpa urutan; `<ol>` untuk langkah berurutan.',
    'Hanya `<li>` yang boleh menjadi anak langsung `<ul>`/`<ol>`.',
    'Penanda butir dapat diubah dengan CSS `list-style`.'
  ],
  contoh: {
    ket: 'Daftar belanja menggunakan `<ul>`, sedangkan langkah memasak menggunakan `<ol>` karena urutannya penting.',
    html: `<h2>Belanja</h2>
<ul>
  <li>Telur</li>
  <li>Tepung terigu</li>
  <li>Gula pasir</li>
</ul>

<h2>Langkah</h2>
<ol>
  <li>Kocok telur dan gula.</li>
  <li>Masukkan tepung sedikit demi sedikit.</li>
  <li>Panggang selama 30 menit.</li>
</ol>`,
    css: `body { font-family: Arial, sans-serif; padding: 8px 16px; }
h2 { margin-bottom: 4px; }`
  },
  tantangan: {
    judul: 'Panduan pendaftaran akun',
    latar: 'Tim layanan pelanggan sering menerima pertanyaan tentang syarat dan cara mendaftar akun. Mereka meminta halaman bantuan yang memisahkan dokumen yang perlu disiapkan (urutan tidak penting) dari langkah pendaftaran (urutan penting).',
    tugas: [
      'Ubah daftar dokumen menjadi daftar tak berurutan dengan minimal tiga butir.',
      'Ubah langkah pendaftaran menjadi daftar berurutan dengan minimal empat butir.',
      'Pastikan setiap butir menggunakan `<li>`.'
    ],
    awal: {
      html: `<h1>Cara Mendaftar Akun</h1>

<h2>Dokumen yang disiapkan</h2>
<!-- TODO 1: jadikan tiga baris di bawah sebagai daftar tak berurutan -->
KTP
Alamat email aktif
Nomor ponsel

<h2>Langkah pendaftaran</h2>
<!-- TODO 2: jadikan empat baris di bawah sebagai daftar berurutan -->
Buka halaman daftar
Isi formulir data diri
Masukkan kode verifikasi dari SMS
Klik tombol Selesai`,
      css: `body { font-family: Arial, sans-serif; padding: 8px 16px; }
ol li::marker { color: #2b6cff; font-weight: bold; }`
    },
    solusi: {
      html: `<h1>Cara Mendaftar Akun</h1>

<h2>Dokumen yang disiapkan</h2>
<ul>
  <li>KTP</li>
  <li>Alamat email aktif</li>
  <li>Nomor ponsel</li>
</ul>

<h2>Langkah pendaftaran</h2>
<ol>
  <li>Buka halaman daftar</li>
  <li>Isi formulir data diri</li>
  <li>Masukkan kode verifikasi dari SMS</li>
  <li>Klik tombol Selesai</li>
</ol>`
    },
    cek: [
      ['Dokumen ditulis sebagai `<ul>` dengan minimal tiga butir.', T => T.$$('ul > li').length >= 3 && /KTP/.test(T.text('ul'))],
      ['Langkah ditulis sebagai `<ol>` dengan minimal empat butir.', T => T.$$('ol > li').length >= 4 && /verifikasi/i.test(T.text('ol'))],
      ['Daftar berurutan muncul setelah daftar dokumen.', T => { const u = T.$('ul'), o = T.$('ol'); return u && o && !!(u.compareDocumentPosition(o) & 4); }]
    ]
  }
};

C['Divs'] = {
  teori: [
    '`<div>` (division) adalah elemen pembungkus yang tidak membawa makna khusus. Fungsinya mengelompokkan beberapa elemen menjadi satu blok agar dapat ditata bersama dengan CSS atau diakses bersama dengan JavaScript.',
    '`<div>` termasuk elemen blok: secara bawaan ia mengambil seluruh lebar yang tersedia dan dimulai pada baris baru. Karena tidak bermakna, `<div>` sebaiknya digunakan ketika tidak ada elemen semantik yang lebih tepat seperti `<header>`, `<nav>`, `<main>`, `<section>`, atau `<article>`.',
    'Pola yang sangat umum adalah memberi `<div>` sebuah kelas, misalnya `class="kartu"`, lalu menata kelas tersebut dengan CSS sehingga seluruh isi di dalamnya tampil sebagai satu komponen.'
  ],
  poin: [
    '`<div>` adalah pembungkus blok tanpa makna semantik.',
    'Gunakan kelas pada `<div>` untuk menata sekelompok elemen sekaligus.',
    'Utamakan elemen semantik bila maknanya sesuai.'
  ],
  contoh: {
    ket: 'Dua kartu profil dibuat dari `<div class="kartu">`. Tanpa pembungkus, gambar, nama, dan jabatan tidak dapat ditata sebagai satu kotak.',
    html: `<div class="kartu">
  <img src="images/profil.webp" alt="Foto Rina">
  <h3>Rina Wulandari</h3>
  <p>Desainer UI</p>
</div>

<div class="kartu">
  <img src="images/profil.webp" alt="Foto Dimas">
  <h3>Dimas Pratama</h3>
  <p>Pengembang Web</p>
</div>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; background: #f3f4f8; }
.kartu {
  background: white;
  border-radius: 12px;
  padding: 12px;
  width: 180px;
  text-align: center;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}
.kartu img { width: 64px; border-radius: 50%; }
.kartu h3 { margin: 6px 0 2px; }
.kartu p { margin: 0; color: #666; }`
  },
  tantangan: {
    judul: 'Kartu produk toko sepatu',
    latar: 'Halaman katalog toko sepatu sudah memiliki CSS untuk komponen kartu produk, tetapi gambar, nama, harga, dan tombol masih tampil berserakan karena tidak dibungkus menjadi satu komponen.',
    tugas: [
      'Bungkus gambar, nama produk, harga, dan tombol ke dalam satu `<div>` dengan kelas `produk`.',
      'Pastikan kartu tampil sebagai kotak putih dengan sudut membulat sesuai CSS yang tersedia.'
    ],
    awal: {
      html: `<!-- TODO: bungkus keempat elemen di bawah dengan <div class="produk"> -->
<img src="images/sepatu.webp" alt="Sepatu lari merah">
<h3>Sepatu Lari Kencana</h3>
<p class="harga">Rp459.000</p>
<button>Tambah ke keranjang</button>`,
      css: `body { font-family: Arial, sans-serif; padding: 16px; background: #eef0f5; }
.produk {
  background: white;
  width: 220px;
  padding: 14px;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}
.produk img { width: 100%; border-radius: 10px; }
.produk h3 { margin: 8px 0 4px; }
.harga { color: #d1372b; font-weight: bold; margin: 0 0 10px; }`
    },
    solusi: {
      html: `<div class="produk">
  <img src="images/sepatu.webp" alt="Sepatu lari merah">
  <h3>Sepatu Lari Kencana</h3>
  <p class="harga">Rp459.000</p>
  <button>Tambah ke keranjang</button>
</div>`
    },
    cek: [
      ['Ada elemen dengan kelas `produk`.', T => has(T, '.produk')],
      ['Gambar, nama, harga, dan tombol berada di dalam `.produk`.', T => ['img', 'h3', '.harga', 'button'].every(s => T.$('.produk ' + s))],
      ['Kartu tampil dengan latar putih dan lebar 220px (ditambah padding).', T => T.css('.produk', 'background-color') === 'rgb(255, 255, 255)' && Math.round(T.box('.produk').width) === 248]
    ]
  }
};

C['The <span> tag'] = {
  teori: [
    '`<span>` adalah pembungkus untuk sebagian kecil teks di dalam satu baris. Seperti `<div>`, ia tidak memiliki makna semantik; perbedaannya, `<span>` termasuk elemen inline sehingga tidak memulai baris baru dan hanya selebar isinya.',
    'Elemen ini digunakan ketika sebagian kata dalam kalimat perlu ditata atau diubah dengan JavaScript, misalnya menyorot harga, memberi warna status, atau menampilkan angka yang diperbarui secara dinamis.',
    'Apabila bagian teks tersebut memang penting atau perlu ditekankan, `<strong>` atau `<em>` lebih tepat karena membawa makna. `<span>` dipakai murni untuk keperluan penataan.'
  ],
  poin: [
    '`<span>` bersifat inline: tetap berada di baris yang sama.',
    'Cocok untuk menata sebagian kata dalam kalimat.',
    'Sering dipakai sebagai tempat angka yang diperbarui oleh JavaScript.'
  ],
  contoh: {
    ket: 'Status pesanan diberi warna melalui `<span>` dengan kelas berbeda, tanpa memutus kalimatnya.',
    html: `<p>Pesanan #1021: <span class="status dikirim">Dikirim</span></p>
<p>Pesanan #1022: <span class="status diproses">Diproses</span></p>
<p>Total belanja bulan ini <span class="angka">Rp1.250.000</span>.</p>`,
    css: `body { font-family: Arial, sans-serif; padding: 8px 16px; }
.status { padding: 2px 8px; border-radius: 999px; font-size: 14px; color: white; }
.dikirim { background: #12a35a; }
.diproses { background: #f0a400; }
.angka { font-weight: bold; color: #2b6cff; }`
  },
  tantangan: {
    judul: 'Sorot harga promo',
    latar: 'Tim pemasaran ingin harga promo pada banner terlihat menonjol (merah dan tebal) tanpa memecah kalimat menjadi beberapa baris. CSS untuk kelas `harga-promo` sudah disiapkan.',
    tugas: [
      'Bungkus teks "Rp99.000" dengan `<span>` berkelas `harga-promo`.',
      'Pastikan kalimat tetap berada dalam satu paragraf yang sama.'
    ],
    awal: {
      html: `<div class="banner">
  <!-- TODO: bungkus Rp99.000 dengan <span class="harga-promo"> -->
  <p>Paket internet 50 GB kini hanya Rp99.000 selama bulan ini.</p>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }
.banner { background: #fff4e0; border: 2px dashed #f0a400; border-radius: 12px; padding: 4px 16px; }
.harga-promo { color: #d1372b; font-weight: bold; font-size: 1.2em; }`
    },
    solusi: {
      html: `<div class="banner">
  <p>Paket internet 50 GB kini hanya <span class="harga-promo">Rp99.000</span> selama bulan ini.</p>
</div>`
    },
    cek: [
      ['Ada `<span class="harga-promo">` berisi "Rp99.000".', T => T.text('span.harga-promo') === 'Rp99.000'],
      ['Harga tampil merah dan tebal.', T => T.css('.harga-promo', 'color') === 'rgb(209, 55, 43)' && +T.css('.harga-promo', 'font-weight') >= 700],
      ['Kalimat tetap dalam satu paragraf.', T => T.$$('.banner p').length === 1 && /bulan ini/.test(T.text('.banner p')) && T.$('.banner p .harga-promo')]
    ]
  }
};

C['Anchor tags'] = {
  teori: [
    'Elemen `<a>` (anchor) membuat tautan. Tujuan tautan ditentukan oleh atribut `href`, yang dapat berisi alamat situs lain (`https://...`), berkas lain di situs yang sama (`tentang.html`), bagian tertentu di halaman yang sama (`#kontak`), atau aksi khusus seperti `mailto:` dan `tel:`.',
    'Untuk tautan ke bagian di halaman yang sama, berikan `id` pada elemen tujuan, kemudian tulis `href="#id-tersebut"`. Atribut `target="_blank"` membuka tautan di tab baru; gunakan secukupnya, misalnya untuk tautan ke situs luar.',
    'Teks tautan sebaiknya menjelaskan tujuannya, misalnya "Unduh katalog (PDF)", bukan "klik di sini".'
  ],
  poin: [
    '`href` menentukan tujuan: URL, berkas, `#id`, `mailto:`, atau `tel:`.',
    '`target="_blank"` membuka tab baru.',
    'Teks tautan harus bermakna tanpa melihat konteks sekitarnya.'
  ],
  contoh: {
    ket: 'Tiga jenis tautan: ke situs luar di tab baru, ke email, dan ke bagian lain di halaman yang sama. Navigasi ke luar dinonaktifkan di pratinjau; konsol mencatat tujuannya.',
    console: true,
    html: `<p><a href="https://developer.mozilla.org" target="_blank">Dokumentasi MDN</a></p>
<p><a href="mailto:halo@kedaisenja.id">Kirim email ke kami</a></p>
<p><a href="#jam-buka">Lihat jam buka</a></p>

<h2 id="jam-buka">Jam buka</h2>
<p>Senin–Minggu, 08.00–22.00.</p>`,
    css: `body { font-family: Arial, sans-serif; padding: 8px 16px; }
a { color: #2b6cff; font-weight: bold; }`
  },
  tantangan: {
    judul: 'Footer situs portofolio',
    latar: 'Situs portofolio Anda membutuhkan footer yang memudahkan perekrut menghubungi Anda: tautan ke profil LinkedIn di tab baru, tautan email yang langsung membuka aplikasi surel, dan tautan untuk kembali ke bagian atas halaman.',
    tugas: [
      'Buat tautan ke `https://www.linkedin.com/in/budi` yang terbuka di tab baru.',
      'Buat tautan email ke `budi@example.com`.',
      'Beri judul paling atas `id="atas"`, lalu buat tautan "Kembali ke atas" yang menuju ke sana.'
    ],
    awal: {
      html: `<!-- TODO 3a: beri h1 di bawah id="atas" -->
<h1>Budi Santoso · Pengembang Web</h1>
<p>Saya membangun situs yang cepat dan mudah digunakan.</p>

<footer>
  <!-- TODO 1: tautan LinkedIn (tab baru) -->
  <!-- TODO 2: tautan email (mailto:) -->
  <!-- TODO 3b: tautan "Kembali ke atas" -->
</footer>`,
      css: `body { font-family: Arial, sans-serif; padding: 8px 16px; }
footer { display: flex; gap: 16px; flex-wrap: wrap; border-top: 2px solid #ddd; padding-top: 12px; }
footer a { color: #2b6cff; }`
    },
    solusi: {
      html: `<h1 id="atas">Budi Santoso · Pengembang Web</h1>
<p>Saya membangun situs yang cepat dan mudah digunakan.</p>

<footer>
  <a href="https://www.linkedin.com/in/budi" target="_blank">LinkedIn</a>
  <a href="mailto:budi@example.com">Email saya</a>
  <a href="#atas">Kembali ke atas</a>
</footer>`
    },
    cek: [
      ['Tautan LinkedIn terbuka di tab baru.', T => T.$$('a').some(a => a.getAttribute('href') === 'https://www.linkedin.com/in/budi' && a.target === '_blank')],
      ['Tautan email menuju budi@example.com.', T => T.$$('a').some(a => /^mailto:budi@example\.com$/i.test(a.getAttribute('href')))],
      ['Ada elemen ber-`id="atas"` dan tautan menuju `#atas`.', T => has(T, '#atas') && T.$$('a').some(a => a.getAttribute('href') === '#atas' && a.textContent.trim())],
      ['Semua tautan memiliki teks yang terlihat.', T => T.$$('footer a').length >= 3 && T.$$('footer a').every(a => a.textContent.trim().length > 2)]
    ]
  }
};

C['Buttons'] = {
  teori: [
    'Elemen `<button>` membuat tombol yang dapat diklik, difokuskan dengan tombol Tab, dan diaktifkan dengan Enter atau Spasi tanpa kode tambahan. Karena itu, aksi seperti "Tambah ke keranjang" atau "Buka menu" sebaiknya selalu menggunakan `<button>`, bukan `<div>` yang diberi gaya.',
    'Atribut `type` menentukan perilakunya di dalam formulir: `type="submit"` (bawaan) mengirim formulir, `type="button"` tidak melakukan apa pun selain menjalankan JavaScript yang dipasang, dan `type="reset"` mengosongkan isian.',
    'Perbedaannya dengan `<a>`: tautan berpindah ke alamat lain, sedangkan tombol menjalankan aksi di halaman yang sama.'
  ],
  poin: [
    'Gunakan `<button>` untuk aksi, `<a>` untuk perpindahan halaman.',
    'Di dalam formulir, tentukan `type` secara eksplisit.',
    '`<button>` sudah dapat diakses dengan keyboard tanpa pengaturan tambahan.'
  ],
  contoh: {
    ket: 'Tombol penghitung: JavaScript membaca klik pada `<button>` lalu memperbarui angka.',
    html: `<p>Jumlah suka: <span id="suka">0</span></p>
<button id="sukaBtn" type="button">Suka</button>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }
button {
  background: #ff3d8b;
  color: white;
  border: 0;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 16px;
  cursor: pointer;
}`,
    js: `let suka = 0;
document.getElementById("sukaBtn").addEventListener("click", function () {
  suka = suka + 1;
  document.getElementById("suka").textContent = suka;
});`
  },
  tantangan: {
    judul: 'Tombol pesan sekarang',
    latar: 'Halaman menu restoran sudah memiliki skrip yang menampilkan pesan konfirmasi ketika tombol pesan diklik. Skrip itu mencari tombol dengan `id="pesanBtn"`, tetapi tombolnya belum dibuat.',
    tugas: [
      'Tambahkan elemen `<button>` dengan `id="pesanBtn"` dan teks "Pesan sekarang".',
      'Klik tombol di pratinjau: pesan konfirmasi harus muncul.'
    ],
    awal: {
      html: `<h2>Ayam Bakar Madu</h2>
<p>Rp35.000 · disajikan dengan nasi dan lalapan.</p>
<!-- TODO: tambahkan tombol dengan id="pesanBtn" dan teks "Pesan sekarang" -->

<p id="info"></p>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }
#pesanBtn { background: #12a35a; color: white; border: 0; border-radius: 8px; padding: 10px 18px; font-size: 16px; }
#info { color: #12a35a; font-weight: bold; }`,
      js: `// Skrip ini sudah siap; Anda tidak perlu mengubahnya.
const tombol = document.getElementById("pesanBtn");
if (tombol) {
  tombol.addEventListener("click", function () {
    document.getElementById("info").textContent = "Pesanan Ayam Bakar Madu diterima.";
  });
}`
    },
    solusi: {
      html: `<h2>Ayam Bakar Madu</h2>
<p>Rp35.000 · disajikan dengan nasi dan lalapan.</p>
<button id="pesanBtn">Pesan sekarang</button>

<p id="info"></p>`
    },
    cek: [
      ['Ada elemen `<button>` dengan `id="pesanBtn"`.', T => T.$('#pesanBtn')?.tagName === 'BUTTON'],
      ['Teks tombol adalah "Pesan sekarang".', T => /^pesan sekarang$/i.test(T.text('#pesanBtn'))],
      ['Mengeklik tombol menampilkan pesan konfirmasi.', T => { T.click('#pesanBtn'); return /diterima/.test(T.text('#info')); }]
    ]
  }
};

C['Input field'] = {
  teori: [
    'Elemen `<input>` menerima masukan dari pengguna. Atribut `type` menentukan jenis masukannya, misalnya `text`, `email`, `password`, `number`, atau `date`. Pemilihan jenis yang tepat memberikan keuntungan langsung: keyboard ponsel menyesuaikan, dan browser dapat memeriksa format isian.',
    'Atribut lain yang sering digunakan: `placeholder` untuk contoh isian, `required` agar isian wajib diisi sebelum formulir dikirim, `id` untuk dihubungkan dengan `<label>` atau dibaca oleh JavaScript, serta `name` sebagai nama data ketika formulir dikirim.',
    '`<input>` adalah elemen kosong: tidak memiliki tag penutup. Setiap input sebaiknya disertai `<label>` yang menjelaskan isiannya.'
  ],
  poin: [
    'Pilih `type` sesuai data: `email`, `password`, `number`, `date`.',
    '`placeholder` adalah contoh, bukan pengganti `<label>`.',
    '`required` mencegah formulir dikirim dalam keadaan kosong.'
  ],
  contoh: {
    ket: 'Formulir masuk dengan input email dan kata sandi. Coba ketik pada kolom kata sandi: karakternya disamarkan.',
    html: `<label for="email">Email</label>
<input type="email" id="email" placeholder="nama@contoh.com" required>

<label for="sandi">Kata sandi</label>
<input type="password" id="sandi" placeholder="Minimal 8 karakter" required>

<button>Masuk</button>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; max-width: 300px; }
label { display: block; font-weight: bold; margin-top: 10px; }
input { width: 100%; padding: 8px; border: 1px solid #999; border-radius: 6px; box-sizing: border-box; }
button { margin-top: 12px; padding: 8px 16px; }`
  },
  tantangan: {
    judul: 'Formulir langganan buletin',
    latar: 'Tim pemasaran ingin mengumpulkan email pelanggan melalui formulir buletin. Banyak data masuk yang tidak valid karena kolom isian berjenis teks biasa dan dapat dikirim dalam keadaan kosong.',
    tugas: [
      'Ubah kolom isian menjadi berjenis email.',
      'Tambahkan contoh isian (placeholder) `nama@contoh.com`.',
      'Jadikan kolom tersebut wajib diisi.'
    ],
    awal: {
      html: `<div class="kotak">
  <h3>Dapatkan promo mingguan</h3>
  <label for="email">Alamat email</label>
  <!-- TODO: ubah type menjadi email, tambahkan placeholder dan required -->
  <input type="text" id="email" name="email">
  <button>Berlangganan</button>
</div>`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }
.kotak { background: #eef4ff; border-radius: 12px; padding: 4px 16px 16px; max-width: 320px; }
label { display: block; font-weight: bold; margin-bottom: 4px; }
input { width: 100%; padding: 8px; box-sizing: border-box; border: 1px solid #8aa; border-radius: 6px; }
button { margin-top: 10px; background: #2b6cff; color: white; border: 0; padding: 8px 14px; border-radius: 6px; }`
    },
    solusi: {
      html: `<div class="kotak">
  <h3>Dapatkan promo mingguan</h3>
  <label for="email">Alamat email</label>
  <input type="email" id="email" name="email" placeholder="nama@contoh.com" required>
  <button>Berlangganan</button>
</div>`
    },
    cek: [
      ['Kolom isian berjenis email.', T => T.$('input')?.type === 'email'],
      ['Placeholder berisi `nama@contoh.com`.', T => T.$('input')?.placeholder === 'nama@contoh.com'],
      ['Kolom wajib diisi: dalam keadaan kosong dinyatakan tidak valid.', T => { const i = T.$('input'); i.value = ''; return i.required && !i.checkValidity(); }],
      ['Isian "bukan-email" ditolak oleh browser.', T => { const i = T.$('input'); i.value = 'bukan-email'; const ok = !i.checkValidity(); i.value = ''; return ok; }]
    ]
  }
};

C['Image alt texts'] = {
  teori: [
    'Elemen `<img>` menampilkan gambar dari alamat pada atribut `src`. Atribut `alt` berisi teks pengganti yang dibacakan oleh pembaca layar, ditampilkan ketika gambar gagal dimuat, dan dibaca oleh mesin pencari.',
    'Teks alternatif yang baik menjelaskan isi atau fungsi gambar secara singkat sesuai konteksnya, misalnya `alt="Sepatu lari merah dengan sol putih"`. Hindari awalan "gambar dari" karena pembaca layar sudah mengumumkan bahwa itu gambar, dan jangan menggunakan nama berkas.',
    'Gambar yang murni dekoratif, misalnya ornamen garis, tetap diberi atribut `alt` tetapi dikosongkan (`alt=""`) agar dilewati oleh pembaca layar.'
  ],
  poin: [
    '`alt` menjelaskan isi atau fungsi gambar, bukan nama berkasnya.',
    'Gambar dekoratif: `alt=""`.',
    '`alt` tampil sebagai teks ketika gambar gagal dimuat.'
  ],
  contoh: {
    ket: 'Gambar pertama dimuat dengan benar. Gambar kedua memiliki alamat yang salah sehingga browser menampilkan teks `alt` sebagai gantinya.',
    html: `<img src="images/kucing.webp" alt="Kucing oranye tersenyum di bawah matahari" width="200">
<img src="images/kucing-hilang.webp" alt="Kucing oranye tersenyum di bawah matahari" width="200">`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; display: flex; gap: 12px; flex-wrap: wrap; }
img { border: 2px solid #ccc; border-radius: 8px; }`
  },
  tantangan: {
    judul: 'Galeri produk yang dapat diakses',
    latar: 'Hasil audit aksesibilitas toko daring menunjukkan bahwa pembaca layar hanya mengucapkan nama berkas seperti "sepatu.webp" karena gambar produk tidak memiliki teks alternatif. Selain itu, salah satu gambar tidak tampil karena alamatnya salah.',
    tugas: [
      'Beri setiap gambar teks alternatif yang menjelaskan isinya (bukan nama berkas).',
      'Perbaiki alamat gambar yang rusak; berkas yang tersedia adalah `images/pantai.webp`.',
      'Gambar garis pemisah bersifat dekoratif: beri `alt` kosong.'
    ],
    awal: {
      html: `<!-- TODO 1: tambahkan alt yang deskriptif -->
<img src="images/sepatu.webp" width="160">

<!-- TODO 2: perbaiki src (berkas yang benar: images/pantai.webp) dan tambahkan alt -->
<img src="images/pantai.jpg" width="160">

<!-- TODO 3: gambar dekoratif: tambahkan alt kosong -->
<img src="images/logo.png" class="pemisah">`,
      css: `body { font-family: Arial, sans-serif; padding: 12px; }
img { border-radius: 8px; margin: 4px; vertical-align: top; }
.pemisah { display: block; width: 40px; opacity: 0.5; }`
    },
    solusi: {
      html: `<img src="images/sepatu.webp" alt="Sepatu lari merah dengan sol hitam" width="160">

<img src="images/pantai.webp" alt="Pantai berpasir dengan pohon kelapa" width="160">

<img src="images/logo.png" class="pemisah" alt="">`
    },
    cek: [
      ['Semua gambar memiliki atribut `alt`.', T => T.$$('img').length >= 3 && T.$$('img').every(i => i.hasAttribute('alt'))],
      ['Kedua gambar produk memiliki deskripsi (minimal tiga kata, bukan nama berkas).', T => T.$$('img:not(.pemisah)').every(i => i.alt.trim().split(/\s+/).length >= 3 && !/\.(webp|jpe?g|png)/i.test(i.alt))],
      ['Semua gambar berhasil dimuat.', T => T.$$('img').every(i => i.complete && i.naturalWidth > 0)],
      ['Gambar pemisah memiliki `alt` kosong.', T => T.$('.pemisah')?.getAttribute('alt') === '']
    ]
  }
};

C['WebP format'] = {
  teori: [
    'WebP adalah format gambar modern yang menghasilkan ukuran berkas jauh lebih kecil dibandingkan JPEG atau PNG dengan kualitas visual yang setara. Ukuran yang lebih kecil berarti halaman dimuat lebih cepat dan kuota pengguna lebih hemat.',
    'Penggunaannya sama dengan format lain: tuliskan alamat berkas `.webp` pada atribut `src`. Berkas WebP dapat dibuat dengan alat konversi seperti Squoosh atau fitur ekspor di aplikasi desain.',
    'Untuk mendukung browser yang sangat lama, elemen `<picture>` dapat menyediakan beberapa format: browser memilih `<source>` pertama yang didukungnya dan menggunakan `<img>` sebagai cadangan.'
  ],
  poin: [
    'WebP umumnya 25–35% lebih kecil daripada JPEG/PNG.',
    'Cukup ganti alamat `src` ke berkas `.webp`.',
    '`<picture>` + `<source type="image/webp">` menyediakan cadangan format.'
  ],
  contoh: {
    ket: 'Elemen `<picture>` mencoba versi WebP terlebih dahulu; `<img>` di dalamnya menjadi cadangan sekaligus tempat `alt`.',
    html: `<picture>
  <source srcset="images/space.webp" type="image/webp">
  <img src="images/space.jpg" alt="Planet bercincin di langit malam" width="280">
</picture>
<p>Perkiraan ukuran: JPEG 412 KB, WebP 268 KB.</p>`,
    css: `body { font-family: Arial, sans-serif; padding: 12px; }
img { border-radius: 10px; display: block; }`
  },
  tantangan: {
    judul: 'Percepat gambar utama',
    latar: 'Laporan Lighthouse untuk situs agen wisata menyarankan "Serve images in modern formats". Tim desain sudah mengunggah versi WebP dari gambar utama ke `images/pantai.webp`, sedangkan berkas PNG lama sudah dihapus sehingga gambar kini tidak tampil.',
    tugas: [
      'Arahkan gambar utama ke berkas `images/pantai.webp`.',
      'Pastikan gambar tampil dan tetap memiliki teks alternatif.'
    ],
    awal: {
      html: `<section class="hero">
  <!-- TODO: ganti src ke versi WebP: images/pantai.webp -->
  <img src="images/pantai.png" alt="Pantai berpasir putih dengan pohon kelapa">
  <h1>Liburan ke Pulau Seribu</h1>
</section>`,
      css: `body { font-family: Arial, sans-serif; margin: 0; }
.hero { position: relative; }
.hero img { width: 100%; display: block; min-height: 60px; background: #eee; }
.hero h1 { position: absolute; left: 16px; bottom: 8px; color: white; text-shadow: 0 2px 6px rgba(0,0,0,.6); margin: 0; }`
    },
    solusi: {
      html: `<section class="hero">
  <img src="images/pantai.webp" alt="Pantai berpasir putih dengan pohon kelapa">
  <h1>Liburan ke Pulau Seribu</h1>
</section>`
    },
    cek: [
      ['Gambar menggunakan berkas berformat WebP.', T => { const i = T.$('.hero img'); const s = T.$('.hero source'); return i && /pantai\.webp$/.test(T.srcOf(i)) || (s && /pantai\.webp$/.test(T.srcOf(s))); }],
      ['Gambar berhasil dimuat.', T => { const i = T.$('.hero img'); return i && i.complete && i.naturalWidth > 0; }],
      ['Teks alternatif tetap ada.', T => (T.$('.hero img')?.alt || '').trim().length > 5]
    ]
  }
};

C['The <textarea> tag'] = {
  teori: [
    'Elemen `<textarea>` menerima teks yang terdiri atas beberapa baris, seperti ulasan, alamat, atau pesan. Berbeda dengan `<input>`, elemen ini memiliki tag pembuka dan penutup, dan isi awalnya ditulis di antara keduanya, bukan melalui atribut `value`. Atribut yang sering dipakai: `name`, `rows` (tinggi dalam jumlah baris), `cols` (lebar dalam jumlah karakter), `placeholder`, `maxlength`, dan `required`.',
    'Textarea memiliki beberapa sifat bawaan yang perlu diatur dengan CSS. Pertama, pengguna dapat mengubah ukurannya dengan menarik pegangan di pojok kanan bawah. Sifat ini diatur dengan `resize`: `none` (tidak dapat diubah), `vertical` (hanya tinggi), `horizontal`, atau `both`. Pilihan yang paling aman untuk tata letak adalah `vertical`.',
    'Kedua, textarea tidak mewarisi font halaman: browser memakai font monospace bawaan, sehingga perlu `font: inherit` agar serasi dengan teks lain. Ketiga, ukuran sebaiknya diatur dengan CSS, misalnya `width: 100%` dan `min-height`, ditambah `box-sizing: border-box` agar padding tidak membuat lebarnya melebihi wadah. Dari JavaScript, isinya dibaca melalui `.value`, dan setiap baris baru menjadi karakter `\\n`.'
  ],
  poin: [
    'Isi awal ditulis di antara `<textarea>` dan `</textarea>`.',
    '`resize: vertical` agar hanya tingginya yang dapat diubah.',
    '`font: inherit`, `width: 100%`, dan `box-sizing: border-box` agar serasi dengan kolom lain.'
  ],
  contoh: {
    ket: 'Textarea bawaan dibandingkan dengan textarea yang sudah ditata. Coba tarik pojok kanan bawah keduanya, lalu ubah nilai `resize` di `style.css`.',
    html: `<label for="bawaan">Bawaan browser</label>
<textarea id="bawaan" rows="3" cols="30">Font monospace dan ukurannya bebas diubah ke segala arah.</textarea>

<label for="ulasan">Sudah ditata</label>
<textarea id="ulasan" class="rapi" rows="3" placeholder="Tulis ulasan Anda..."></textarea>`,
    css: `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
}
label {
  display: block;
  margin: 10px 0 4px;
  font-weight: bold;
}
.rapi {
  width: 100%;
  box-sizing: border-box;
  min-height: 80px;
  padding: 10px;
  font: inherit;
  border: 1px solid #aab;
  border-radius: 8px;
  resize: vertical;
}`
  },
  tantangan: {
    judul: 'Kolom alamat pengiriman yang terpotong',
    latar: 'Pada halaman checkout toko daring, kolom alamat memakai `<input>` satu baris. Alamat yang panjang (nama jalan, RT/RW, kelurahan, patokan) terpotong dan sulit diperiksa, sehingga beberapa paket salah kirim. Kolom ini harus diganti dengan textarea yang tampil serasi dengan kolom lain.',
    tugas: [
      'Ganti `<input>` alamat dengan `<textarea>` ber-`name="alamat"`, `rows="3"`, wajib diisi, dan maksimal 200 karakter. Pertahankan `id="alamat"` agar label tetap terhubung.',
      'Di CSS, buat textarea selebar kolom nama, memakai font yang sama dengan halaman, dan tinggi minimal 80px.',
      'Izinkan pengguna mengubah tingginya saja, bukan lebarnya.'
    ],
    awal: {
      html: `<form class="checkout">
  <label for="nama">Nama penerima</label>
  <input id="nama" name="nama" required>

  <label for="alamat">Alamat lengkap</label>
  <!-- TODO 1: ganti input berikut dengan textarea -->
  <input id="alamat" name="alamat">

  <button>Bayar sekarang</button>
</form>`,
      css: `body {
  font-family: Georgia, serif;
  padding: 12px 16px;
}
.checkout { width: 320px; }
label { display: block; margin: 10px 0 4px; font-weight: bold; }
input {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
  font: inherit;
  border: 1px solid #aab;
  border-radius: 6px;
}
button { margin-top: 12px; padding: 9px 14px; border: 0; border-radius: 8px; background: #12a35a; color: white; font: inherit; }

/* TODO 2 & 3: tata textarea di sini */
`
    },
    solusi: {
      html: `<form class="checkout">
  <label for="nama">Nama penerima</label>
  <input id="nama" name="nama" required>

  <label for="alamat">Alamat lengkap</label>
  <textarea id="alamat" name="alamat" rows="3" maxlength="200" required placeholder="Jalan, RT/RW, kelurahan, patokan"></textarea>

  <button>Bayar sekarang</button>
</form>`,
      css: `body {
  font-family: Georgia, serif;
  padding: 12px 16px;
}
.checkout { width: 320px; }
label { display: block; margin: 10px 0 4px; font-weight: bold; }
input {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
  font: inherit;
  border: 1px solid #aab;
  border-radius: 6px;
}
button { margin-top: 12px; padding: 9px 14px; border: 0; border-radius: 8px; background: #12a35a; color: white; font: inherit; }

textarea {
  width: 100%;
  box-sizing: border-box;
  min-height: 80px;
  padding: 8px;
  font: inherit;
  border: 1px solid #aab;
  border-radius: 6px;
  resize: vertical;
}`
    },
    cek: [
      ['Alamat memakai textarea (name="alamat", rows="3") dan input alamat sudah tidak ada.', T => { const t = T.$('textarea[name=alamat]'); return !!t && t.id === 'alamat' && t.getAttribute('rows') === '3' && !T.$('input[name=alamat]'); }],
      ['Textarea wajib diisi dan dibatasi 200 karakter.', T => { const t = T.$('textarea'); return !!t && t.required && t.maxLength === 200; }],
      ['Lebarnya sama dengan kolom nama.', T => { const a = T.box('textarea'), b = T.box('#nama'); return !!a && Math.abs(a.width - b.width) < 1.5; }],
      ['Font sama dengan halaman dan tinggi minimal 80px.', T => !!T.$('textarea') && T.css('textarea', 'font-family') === T.css('body', 'font-family') && T.box('textarea').height >= 79.5],
      ['Hanya tingginya yang dapat diubah pengguna.', T => T.css('textarea', 'resize') === 'vertical']
    ]
  }
};

const FA = '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">';

C['Font Awesome icons'] = {
  teori: [
    'Font Awesome adalah pustaka ikon yang sangat populer. Cara tercepat memakainya adalah melalui CDN (Content Delivery Network), yaitu server publik yang menyediakan berkas pustaka sehingga Anda tidak perlu mengunduhnya ke proyek. Cukup tambahkan satu baris di `<head>`: `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">`.',
    'Ikon ditulis dengan elemen `<i>` yang diberi dua kelas: kelas gaya dan kelas nama ikon, misalnya `<i class="fa-solid fa-house"></i>`. Gaya yang tersedia gratis adalah `fa-solid` (padat), `fa-regular` (garis, untuk sebagian ikon), dan `fa-brands` (logo merek seperti `fa-github`, `fa-whatsapp`, `fa-instagram`). Nama setiap ikon dapat dicari di fontawesome.com/icons.',
    'Ikon diperlakukan seperti teks: ukurannya mengikuti `font-size` dan warnanya mengikuti `color`, sehingga dapat ditata dengan CSS biasa. Untuk aksesibilitas, beri `aria-hidden="true"` pada `<i>` agar pembaca layar tidak membacanya, dan bila sebuah tautan atau tombol hanya berisi ikon, beri `aria-label` yang menjelaskan fungsinya.'
  ],
  poin: [
    'Pasang `<link>` CDN di `<head>` satu kali.',
    '`<i class="fa-solid fa-nama">`; logo merek memakai `fa-brands`.',
    'Ukuran = `font-size`, warna = `color`; tambahkan `aria-hidden="true"` dan `aria-label` pada tombol ikon.'
  ],
  contoh: {
    ket: 'Navigasi dengan ikon dari CDN Font Awesome. Ubah `font-size` atau `color` di `style.css` dan perhatikan ikonnya ikut berubah. Ikon dimuat dari internet, sehingga memerlukan koneksi.',
    head: FA,
    html: `<nav class="menu">
  <a href="#"><i class="fa-solid fa-house" aria-hidden="true"></i> Beranda</a>
  <a href="#"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Keranjang</a>
  <a href="#"><i class="fa-regular fa-user" aria-hidden="true"></i> Akun</a>
</nav>
<p class="besar">
  <i class="fa-solid fa-star" aria-hidden="true"></i>
  <i class="fa-solid fa-heart" aria-hidden="true"></i>
  <i class="fa-brands fa-github" aria-hidden="true"></i>
</p>`,
    css: `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
}
.menu {
  display: flex;
  gap: 18px;
}
.menu a {
  color: #1f2330;
  text-decoration: none;
}
.menu i { color: #2b6cff; }
.besar {
  font-size: 32px;
  color: #ff3d8b;
  display: flex;
  gap: 16px;
}`
  },
  tantangan: {
    judul: 'Ikon media sosial di footer portofolio',
    latar: 'Footer situs portofolio Anda masih berisi tiga tautan kosong menuju GitHub, LinkedIn, dan email. Anda ingin menampilkannya sebagai ikon berukuran 24px berwarna kuning, tanpa teks, tetapi tetap dapat dipahami oleh pengguna pembaca layar.',
    tugas: [
      'Pasang CSS Font Awesome dari CDN di `<head>`.',
      'Isi setiap tautan dengan ikon yang sesuai: `fa-brands fa-github`, `fa-brands fa-linkedin`, dan `fa-solid fa-envelope`. Beri setiap `<i>` atribut `aria-hidden="true"`.',
      'Beri setiap tautan `aria-label` yang menjelaskan tujuannya, lalu buat ikon berukuran 24px dan berwarna `#ffd24a`.'
    ],
    awal: {
      head: '<!-- TODO 1: pasang CSS Font Awesome dari CDN di sini -->',
      html: `<footer class="kaki">
  <p>© 2026 Budi · Web Developer</p>
  <div class="sosial">
    <!-- TODO 2 & 3: isi ikon dan aria-label pada setiap tautan -->
    <a href="https://github.com/budi"></a>
    <a href="https://linkedin.com/in/budi"></a>
    <a href="mailto:budi@example.com"></a>
  </div>
</footer>`,
      css: `body {
  font-family: Arial, sans-serif;
  margin: 0;
}
.kaki {
  background: #1b1442;
  color: white;
  padding: 16px;
  text-align: center;
}
.sosial {
  display: flex;
  justify-content: center;
  gap: 20px;
}

/* TODO 3: ukuran dan warna ikon */
`
    },
    solusi: {
      head: FA,
      html: `<footer class="kaki">
  <p>© 2026 Budi · Web Developer</p>
  <div class="sosial">
    <a href="https://github.com/budi" aria-label="GitHub Budi"><i class="fa-brands fa-github" aria-hidden="true"></i></a>
    <a href="https://linkedin.com/in/budi" aria-label="LinkedIn Budi"><i class="fa-brands fa-linkedin" aria-hidden="true"></i></a>
    <a href="mailto:budi@example.com" aria-label="Kirim email ke Budi"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>
  </div>
</footer>`,
      css: `body {
  font-family: Arial, sans-serif;
  margin: 0;
}
.kaki {
  background: #1b1442;
  color: white;
  padding: 16px;
  text-align: center;
}
.sosial {
  display: flex;
  justify-content: center;
  gap: 20px;
}

.sosial a {
  font-size: 24px;
  color: #ffd24a;
}`
    },
    cek: [
      ['CSS Font Awesome dari CDN terpasang di `<head>`.', T => /<head[\s\S]*<link[^>]+href=["']https:\/\/[^"']*(font-awesome|fontawesome)[^"']*\.css["'][\s\S]*<\/head>/i.test(T.files['index.html'])],
      ['Ketiga tautan berisi ikon yang sesuai.', T => { const a = T.$$('.sosial a'); const has = (x, pre, ic) => !!x && (!!x.querySelector('i' + (pre ? '.' + pre : '') + '.fa-' + ic) || !!x.querySelector('svg[data-icon="' + ic + '"]' + (pre === 'fa-brands' ? '[data-prefix="fab"]' : ''))); return a.length === 3 && has(a[0], 'fa-brands', 'github') && has(a[1], 'fa-brands', 'linkedin') && has(a[2], '', 'envelope'); }],
      ['Setiap ikon memakai `aria-hidden="true"` dan setiap tautan memiliki `aria-label`.', T => { const a = T.$$('.sosial a'); return a.length === 3 && a.every(x => (x.getAttribute('aria-label') || '').trim().length > 2 && x.querySelector('i')?.getAttribute('aria-hidden') === 'true'); }],
      ['Ikon berukuran 24px dan berwarna #ffd24a.', T => { const i = T.$$('.sosial i'); return i.length === 3 && i.every(x => T.css(x, 'font-size') === '24px' && T.css(x, 'color') === 'rgb(255, 210, 74)'); }]
    ]
  }
};
})();
