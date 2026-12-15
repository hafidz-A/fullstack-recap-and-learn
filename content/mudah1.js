/* Mode Mudah: "Intinya" (penjelasan sederhana) dan langkah kecil untuk setiap challenge.
   Setiap langkah berisi instruksi (t) dan perubahan kode (dari -> jadi) yang dipakai untuk membuat
   Target per langkah; kode pengguna dibandingkan dengan hasil Target itu, bukan dengan teks kodenya. */
(() => {
const M = window.MUDAH = window.MUDAH || {};

M['forEach()'] = {
  intinya: 'Bayangkan Anda membagikan brosur ke setiap orang dalam antrean, satu per satu dari depan. `forEach` melakukan hal yang sama pada array: menjalankan kode yang sama untuk setiap isinya, sambil memberi tahu isinya (`barang`) dan nomor urutnya (`i`, mulai dari 0).',
  langkah: [
    {t:'Buat perulangan `keranjang.forEach((barang, i) => { ... })` yang mencetak nomor urut `i` dan `barang.nama` ke CONSOLE. Ini cara melihat dulu isi setiap barang.',
     dari:'// TODO 1 & 2: gunakan forEach untuk menampilkan setiap barang dan menjumlahkan total',
     jadi:'// TODO 1 & 2: gunakan forEach untuk menampilkan setiap barang dan menjumlahkan total\nkeranjang.forEach((barang, i) => {\n  console.log(i, barang.nama);\n});'},
    {t:'Di dalam perulangan, hitung `subtotal` (harga × jumlah) lalu ganti isi `console.log` menjadi nama barang dan subtotalnya.',
     dari:'  console.log(i, barang.nama);',
     jadi:'  const subtotal = barang.harga * barang.jumlah;\n  console.log(barang.nama, subtotal);'},
    {t:'Ganti `console.log` dengan menambahkan satu `<li>` ke `#daftar` memakai `innerHTML +=` dan template string. Nomor urutnya `i + 1` karena `i` mulai dari 0.',
     dari:'  console.log(barang.nama, subtotal);',
     jadi:'  document.getElementById("daftar").innerHTML +=\n    `<li>${i + 1}. ${barang.nama} × ${barang.jumlah} = Rp${subtotal}</li>`;'},
    {t:'Di dalam perulangan, tambahkan subtotal ke `total` (`total += subtotal`). Setelah perulangan, tampilkan `total` di `#total`.',
     ubah:[{dari:'});', jadi:'  total += subtotal;\n});'},
           {dari:'// TODO 3: tampilkan total dan jumlah barang', jadi:'// TODO 3: tampilkan total dan jumlah barang\ndocument.getElementById("total").textContent = total;'}]},
    {t:'Dengan cara yang sama, tambahkan `barang.jumlah` ke `jumlahBarang` di dalam perulangan, lalu tampilkan hasilnya di `#jumlah-barang`.',
     ubah:[{dari:'  total += subtotal;', jadi:'  total += subtotal;\n  jumlahBarang += barang.jumlah;'},
           {dari:'document.getElementById("total").textContent = total;', jadi:'document.getElementById("total").textContent = total;\ndocument.getElementById("jumlah-barang").textContent = jumlahBarang;'}]}
  ]
};

M['Flexbox'] = {
  intinya: 'Flexbox itu seperti rak yang menyusun barang di dalamnya secara otomatis. Cukup beri `display: flex` pada wadahnya, maka isinya berjajar dalam satu baris. Setelah itu Anda tinggal mengatur jarak dan posisinya.',
  langkah: [
    {t:'Pada `.nav`, tambahkan `display: flex;`. Logo dan menu langsung berjajar dalam satu baris.', p:'css',
     dari:'  /* TODO 1: satu baris, logo di kiri dan menu di kanan */', jadi:'  /* TODO 1: satu baris, logo di kiri dan menu di kanan */\n  display: flex;'},
    {t:'Masih di `.nav`, tambahkan `justify-content: space-between;` agar logo terdorong ke ujung kiri dan menu ke ujung kanan.', p:'css',
     dari:'  display: flex;', jadi:'  display: flex;\n  justify-content: space-between;'},
    {t:'Tambahkan `align-items: center;` di `.nav` agar logo dan menu sejajar di tengah secara vertikal.', p:'css',
     dari:'  justify-content: space-between;', jadi:'  justify-content: space-between;\n  align-items: center;'},
    {t:'Sekarang di `.menu`, tambahkan `display: flex;` supaya ketiga tautan berjajar ke samping.', p:'css',
     dari:'  /* TODO 2: tautan berdampingan dengan jarak 16px */', jadi:'  /* TODO 2: tautan berdampingan dengan jarak 16px */\n  display: flex;'},
    {t:'Terakhir, beri jarak antar-tautan dengan `gap: 16px;` di `.menu`.', p:'css',
     dari:'  /* TODO 2: tautan berdampingan dengan jarak 16px */\n  display: flex;', jadi:'  /* TODO 2: tautan berdampingan dengan jarak 16px */\n  display: flex;\n  gap: 16px;'}
  ]
};

M['Pipes |'] = {
  intinya: 'Pipe `|` itu seperti pipa air: hasil perintah di kirinya langsung dialirkan menjadi bahan perintah di kanannya. Jadi beberapa perintah kecil bisa dirangkai menjadi satu perintah yang lebih pintar.',
  langkah: [
    {t:'Di bawah TODO 1, tulis `grep ERROR access.log` untuk melihat dulu baris mana saja yang mengandung ERROR.',
     dari:'# TODO 1: jumlah baris ERROR -> laporan.txt', jadi:'# TODO 1: jumlah baris ERROR -> laporan.txt\ngrep ERROR access.log'},
    {t:'Sambungkan hasilnya ke `wc -l` dengan pipe agar yang muncul jumlah barisnya: `grep ERROR access.log | wc -l`.',
     dari:'grep ERROR access.log', jadi:'grep ERROR access.log | wc -l'},
    {t:'Simpan angka itu ke berkas dengan menambahkan `> laporan.txt` di ujung perintah yang sama.',
     dari:'grep ERROR access.log | wc -l', jadi:'grep ERROR access.log | wc -l > laporan.txt'},
    {t:'Di bawah TODO 2, ambil 3 baris ERROR terakhir: alirkan hasil `grep ERROR access.log` ke `tail -n 3`.',
     dari:'# TODO 2: 3 baris ERROR terakhir', jadi:'# TODO 2: 3 baris ERROR terakhir\ngrep ERROR access.log | tail -n 3'}
  ]
};

// ======================= HTML =======================
M['Document structure'] = {
  intinya: 'Halaman HTML itu seperti surat resmi: ada amplop (`<html>`), keterangan di luar yang tidak dibaca isinya oleh pengunjung (`<head>`: judul tab, pengaturan huruf, CSS), dan isi surat yang tampil di layar (`<body>`).',
  langkah: [
    {t:'Tambahkan `lang="id"` pada tag `<html>` agar browser dan pembaca layar tahu halaman ini berbahasa Indonesia.', p:'index.html',
     dari:'<html>', jadi:'<html lang="id">'},
    {t:'Di dalam `<head>`, tambahkan `<meta charset="UTF-8">` (di bawah komentar TODO 2) agar huruf dan simbol tampil benar.', p:'index.html',
     dari:'    <!-- TODO 2: tambahkan meta charset UTF-8 -->', jadi:'    <!-- TODO 2: tambahkan meta charset UTF-8 -->\n    <meta charset="UTF-8">'},
    {t:'Tambahkan `<title>Roti Bu Ani</title>` di bawah TODO 3. Lihat: tulisan ini menjadi judul tab browser.', p:'index.html',
     dari:'    <!-- TODO 3: tambahkan title berisi "Roti Bu Ani" -->', jadi:'    <!-- TODO 3: tambahkan title berisi "Roti Bu Ani" -->\n    <title>Roti Bu Ani</title>'},
    {t:'Hubungkan CSS dengan `<link rel="stylesheet" href="style.css">` di bawah TODO 4. Latar halaman langsung berubah menjadi krem.', p:'index.html',
     dari:'    <!-- TODO 4: hubungkan style.css dengan tag link -->', jadi:'    <!-- TODO 4: hubungkan style.css dengan tag link -->\n    <link rel="stylesheet" href="style.css">'}
  ]
};

M['Core HTML tags'] = {
  intinya: 'Tag HTML itu seperti label pada kotak: `<h1>` berarti "judul utama", `<h2>` "judul bagian", `<p>` "paragraf", `<strong>` "bagian penting". Tanpa label, browser hanya melihat tumpukan teks tanpa susunan.',
  langkah: [
    {t:'Bungkus baris "Nasi Goreng Kampung" dengan `<h1>...</h1>` agar menjadi judul utama.', p:'html',
     dari:'Nasi Goreng Kampung', jadi:'<h1>Nasi Goreng Kampung</h1>'},
    {t:'Bungkus kalimat "Resep sederhana untuk dua porsi." dengan `<p>...</p>`.', p:'html',
     dari:'Resep sederhana untuk dua porsi.', jadi:'<p>Resep sederhana untuk dua porsi.</p>'},
    {t:'Jadikan "Bahan" judul bagian dengan `<h2>`, lalu bungkus kalimat bahan di bawahnya dengan `<p>`.', p:'html',
     dari:'Bahan\nDua piring nasi, tiga siung bawang merah, dan satu butir telur.', jadi:'<h2>Bahan</h2>\n<p>Dua piring nasi, tiga siung bawang merah, dan satu butir telur.</p>'},
    {t:'Lakukan hal yang sama untuk "Cara membuat" (`<h2>`) dan kalimat langkahnya (`<p>`).', p:'html',
     dari:'Cara membuat\nTumis bumbu hingga harum, lalu masukkan nasi. Ingat, jangan gunakan api terlalu besar agar nasi tidak gosong.', jadi:'<h2>Cara membuat</h2>\n<p>Tumis bumbu hingga harum, lalu masukkan nasi. Ingat, jangan gunakan api terlalu besar agar nasi tidak gosong.</p>'},
    {t:'Di dalam paragraf terakhir, bungkus "jangan gunakan api terlalu besar" dengan `<strong>...</strong>` agar menjadi peringatan penting.', p:'html',
     dari:'<p>Tumis bumbu hingga harum, lalu masukkan nasi. Ingat, jangan gunakan api terlalu besar agar nasi tidak gosong.</p>', jadi:'<p>Tumis bumbu hingga harum, lalu masukkan nasi. Ingat, <strong>jangan gunakan api terlalu besar</strong> agar nasi tidak gosong.</p>'}
  ]
};

M['Nesting'] = {
  intinya: 'Nesting itu seperti boneka matryoshka: satu elemen berada di dalam elemen lain. Menu biasanya bersusun `nav` (wadah navigasi) berisi `ul` (daftar) berisi `li` (butir) berisi `a` (tautan).',
  langkah: [
    {t:'Bungkus ketiga tautan dengan `<nav>` di atasnya dan `</nav>` di bawahnya. Beri dua spasi di depan setiap tautan agar terlihat berada di dalam.', p:'html',
     dari:'<a href="#beranda">Beranda</a>\n<a href="#menu">Menu</a>\n<a href="#kontak">Kontak</a>', jadi:'<nav>\n  <a href="#beranda">Beranda</a>\n  <a href="#menu">Menu</a>\n  <a href="#kontak">Kontak</a>\n</nav>'},
    {t:'Di dalam `<nav>`, bungkus lagi ketiga tautan dengan `<ul>` dan `</ul>`.', p:'html',
     dari:'<nav>\n  <a href="#beranda">Beranda</a>\n  <a href="#menu">Menu</a>\n  <a href="#kontak">Kontak</a>\n</nav>', jadi:'<nav>\n  <ul>\n    <a href="#beranda">Beranda</a>\n    <a href="#menu">Menu</a>\n    <a href="#kontak">Kontak</a>\n  </ul>\n</nav>'},
    {t:'Terakhir, bungkus setiap tautan dengan `<li>...</li>` sehingga satu `<li>` berisi satu tautan.', p:'html',
     dari:'    <a href="#beranda">Beranda</a>\n    <a href="#menu">Menu</a>\n    <a href="#kontak">Kontak</a>', jadi:'    <li><a href="#beranda">Beranda</a></li>\n    <li><a href="#menu">Menu</a></li>\n    <li><a href="#kontak">Kontak</a></li>'}
  ]
};

M['Lists'] = {
  intinya: 'Gunakan `<ul>` (daftar berbulatan) kalau urutannya tidak penting, seperti daftar belanja, dan `<ol>` (daftar bernomor) kalau urutannya penting, seperti langkah resep. Setiap butirnya selalu `<li>`.',
  langkah: [
    {t:'Bungkus tiga baris dokumen (KTP, email, ponsel) dengan `<ul>` dan `</ul>`.', p:'html',
     dari:'KTP\nAlamat email aktif\nNomor ponsel', jadi:'<ul>\n  KTP\n  Alamat email aktif\n  Nomor ponsel\n</ul>'},
    {t:'Bungkus setiap baris dokumen di dalam `<ul>` dengan `<li>...</li>`. Bulatan daftar muncul.', p:'html',
     dari:'  KTP\n  Alamat email aktif\n  Nomor ponsel', jadi:'  <li>KTP</li>\n  <li>Alamat email aktif</li>\n  <li>Nomor ponsel</li>'},
    {t:'Bungkus empat baris langkah pendaftaran dengan `<ol>` dan `</ol>` (daftar bernomor).', p:'html',
     dari:'Buka halaman daftar\nIsi formulir data diri\nMasukkan kode verifikasi dari SMS\nKlik tombol Selesai', jadi:'<ol>\n  Buka halaman daftar\n  Isi formulir data diri\n  Masukkan kode verifikasi dari SMS\n  Klik tombol Selesai\n</ol>'},
    {t:'Bungkus setiap langkah dengan `<li>...</li>`. Nomor 1–4 muncul otomatis.', p:'html',
     dari:'  Buka halaman daftar\n  Isi formulir data diri\n  Masukkan kode verifikasi dari SMS\n  Klik tombol Selesai', jadi:'  <li>Buka halaman daftar</li>\n  <li>Isi formulir data diri</li>\n  <li>Masukkan kode verifikasi dari SMS</li>\n  <li>Klik tombol Selesai</li>'}
  ]
};

M['Divs'] = {
  intinya: '`<div>` itu seperti kardus kosong: tidak punya arti sendiri, tetapi berguna untuk mengelompokkan beberapa elemen supaya bisa ditata bersama sebagai satu kotak.',
  langkah: [
    {t:'Bungkus keempat elemen (gambar, judul, harga, tombol) dengan `<div>` dan `</div>`.', p:'html',
     dari:'<img src="images/sepatu.webp" alt="Sepatu lari merah">\n<h3>Sepatu Lari Kencana</h3>\n<p class="harga">Rp459.000</p>\n<button>Tambah ke keranjang</button>', jadi:'<div>\n  <img src="images/sepatu.webp" alt="Sepatu lari merah">\n  <h3>Sepatu Lari Kencana</h3>\n  <p class="harga">Rp459.000</p>\n  <button>Tambah ke keranjang</button>\n</div>'},
    {t:'Beri `<div>` tadi kelas `produk`: `<div class="produk">`. CSS yang sudah ada langsung mengubahnya menjadi kartu putih.', p:'html',
     dari:'<div>', jadi:'<div class="produk">'}
  ]
};

M['The <span> tag'] = {
  intinya: '`<span>` itu seperti stabilo: dipakai untuk menandai sebagian kecil teks di tengah kalimat tanpa memutus kalimatnya, supaya bagian itu bisa diberi gaya sendiri.',
  langkah: [
    {t:'Di dalam paragraf, bungkus teks `Rp99.000` dengan `<span>...</span>`. Kalimatnya tetap satu paragraf.', p:'html',
     dari:'  <p>Paket internet 50 GB kini hanya Rp99.000 selama bulan ini.</p>', jadi:'  <p>Paket internet 50 GB kini hanya <span>Rp99.000</span> selama bulan ini.</p>'},
    {t:'Beri span itu kelas `harga-promo`: `<span class="harga-promo">`. Harganya menjadi merah dan tebal.', p:'html',
     dari:'  <p>Paket internet 50 GB kini hanya <span>Rp99.000</span> selama bulan ini.</p>', jadi:'  <p>Paket internet 50 GB kini hanya <span class="harga-promo">Rp99.000</span> selama bulan ini.</p>'}
  ]
};

M['Anchor tags'] = {
  intinya: '`<a>` adalah pintu ke tempat lain. `href` berisi alamat tujuannya: situs lain (`https://...`), aplikasi email (`mailto:...`), atau bagian lain di halaman yang sama (`#id`).',
  langkah: [
    {t:'Di bawah TODO 1, buat tautan LinkedIn: `<a href="https://www.linkedin.com/in/budi">LinkedIn</a>`.', p:'html',
     dari:'  <!-- TODO 1: tautan LinkedIn (tab baru) -->', jadi:'  <!-- TODO 1: tautan LinkedIn (tab baru) -->\n  <a href="https://www.linkedin.com/in/budi">LinkedIn</a>'},
    {t:'Tambahkan `target="_blank"` pada tautan LinkedIn agar terbuka di tab baru.', p:'html',
     dari:'  <a href="https://www.linkedin.com/in/budi">LinkedIn</a>', jadi:'  <a href="https://www.linkedin.com/in/budi" target="_blank">LinkedIn</a>'},
    {t:'Di bawah TODO 2, buat tautan email: `<a href="mailto:budi@example.com">Email saya</a>`.', p:'html',
     dari:'  <!-- TODO 2: tautan email (mailto:) -->', jadi:'  <!-- TODO 2: tautan email (mailto:) -->\n  <a href="mailto:budi@example.com">Email saya</a>'},
    {t:'Beri judul `<h1>` paling atas atribut `id="atas"`, sebagai "alamat" yang bisa dituju tautan.', p:'html',
     dari:'<h1>Budi Santoso · Pengembang Web</h1>', jadi:'<h1 id="atas">Budi Santoso · Pengembang Web</h1>'},
    {t:'Di bawah TODO 3b, buat tautan `<a href="#atas">Kembali ke atas</a>`. Tanda `#` berarti "menuju elemen dengan id ini".', p:'html',
     dari:'  <!-- TODO 3b: tautan "Kembali ke atas" -->', jadi:'  <!-- TODO 3b: tautan "Kembali ke atas" -->\n  <a href="#atas">Kembali ke atas</a>'}
  ]
};

M['Buttons'] = {
  intinya: '`<button>` adalah elemen yang memang dibuat untuk diklik. Tombol bisa dipakai dengan mouse, keyboard (Tab lalu Enter), dan dikenali pembaca layar, sehingga lebih tepat daripada `<div>` yang dijadikan tombol.',
  langkah: [
    {t:'Di bawah komentar TODO, tambahkan `<button>Pesan sekarang</button>`.', p:'html',
     dari:'<!-- TODO: tambahkan tombol dengan id="pesanBtn" dan teks "Pesan sekarang" -->', jadi:'<!-- TODO: tambahkan tombol dengan id="pesanBtn" dan teks "Pesan sekarang" -->\n<button>Pesan sekarang</button>'},
    {t:'Beri tombol itu `id="pesanBtn"`. JavaScript yang sudah disiapkan mencari tombol lewat id ini; klik tombolnya di preview, pesan konfirmasi akan muncul.', p:'html',
     dari:'<button>Pesan sekarang</button>', jadi:'<button id="pesanBtn">Pesan sekarang</button>', aksi:T => T.click('#pesanBtn')}
  ]
};

M['Input field'] = {
  intinya: '`<input>` adalah kotak isian. Atributnya mengatur sifat kotak itu: `type` (jenis isian, misalnya email), `placeholder` (contoh isian samar), dan `required` (wajib diisi).',
  langkah: [
    {t:'Ganti `type="text"` menjadi `type="email"` agar browser memeriksa format email.', p:'html',
     dari:'  <input type="text" id="email" name="email">', jadi:'  <input type="email" id="email" name="email">'},
    {t:'Tambahkan `placeholder="nama@contoh.com"` sebagai contoh isian.', p:'html',
     dari:'  <input type="email" id="email" name="email">', jadi:'  <input type="email" id="email" name="email" placeholder="nama@contoh.com">'},
    {t:'Tambahkan `required` di akhir tag agar kolom ini wajib diisi.', p:'html',
     dari:'  <input type="email" id="email" name="email" placeholder="nama@contoh.com">', jadi:'  <input type="email" id="email" name="email" placeholder="nama@contoh.com" required>'}
  ]
};

M['Image alt texts'] = {
  intinya: '`alt` adalah deskripsi gambar dalam kata-kata. Teks ini dibacakan pembaca layar untuk tunanetra dan tampil saat gambar gagal dimuat. Gambar yang hanya hiasan diberi `alt=""` agar dilewati.',
  langkah: [
    {t:'Beri gambar sepatu teks alternatif yang menjelaskan isinya, misalnya `alt="Sepatu lari merah dengan sol hitam"`.', p:'html',
     dari:'<img src="images/sepatu.webp" width="160">', jadi:'<img src="images/sepatu.webp" alt="Sepatu lari merah dengan sol hitam" width="160">'},
    {t:'Perbaiki alamat gambar kedua: ganti `images/pantai.jpg` menjadi `images/pantai.webp`. Gambarnya langsung tampil.', p:'html',
     dari:'<img src="images/pantai.jpg" width="160">', jadi:'<img src="images/pantai.webp" width="160">'},
    {t:'Beri gambar pantai teks alternatif, misalnya `alt="Pantai berpasir dengan pohon kelapa"`.', p:'html',
     dari:'<img src="images/pantai.webp" width="160">', jadi:'<img src="images/pantai.webp" alt="Pantai berpasir dengan pohon kelapa" width="160">'},
    {t:'Garis pemisah hanya hiasan: tambahkan `alt=""` (kosong) agar dilewati pembaca layar.', p:'html',
     dari:'<img src="images/logo.png" class="pemisah">', jadi:'<img src="images/logo.png" class="pemisah" alt="">'}
  ]
};

M['WebP format'] = {
  intinya: 'WebP adalah format gambar modern yang ukurannya jauh lebih kecil daripada JPG/PNG dengan kualitas yang mirip. Gambar yang lebih kecil membuat halaman lebih cepat terbuka, terutama di HP.',
  langkah: [
    {t:'Ganti `src` gambar dari `images/pantai.png` menjadi `images/pantai.webp`. Biarkan `alt`-nya tetap.', p:'html',
     dari:'  <img src="images/pantai.png" alt="Pantai berpasir putih dengan pohon kelapa">', jadi:'  <img src="images/pantai.webp" alt="Pantai berpasir putih dengan pohon kelapa">'}
  ]
};

M['The <textarea> tag'] = {
  intinya: '`<textarea>` adalah kotak isian bertingkat untuk teks panjang seperti alamat atau ulasan. Berbeda dengan `<input>`, ia punya tag penutup dan bisa berisi beberapa baris.',
  langkah: [
    {t:'Ganti `<input id="alamat" name="alamat">` dengan `<textarea id="alamat" name="alamat"></textarea>`.', p:'html',
     dari:'  <input id="alamat" name="alamat">', jadi:'  <textarea id="alamat" name="alamat"></textarea>'},
    {t:'Tambahkan `rows="3"` agar tinggi awalnya tiga baris.', p:'html',
     dari:'  <textarea id="alamat" name="alamat"></textarea>', jadi:'  <textarea id="alamat" name="alamat" rows="3"></textarea>'},
    {t:'Tambahkan `maxlength="200"` dan `required` (maksimal 200 karakter, wajib diisi).', p:'html',
     dari:'  <textarea id="alamat" name="alamat" rows="3"></textarea>', jadi:'  <textarea id="alamat" name="alamat" rows="3" maxlength="200" required></textarea>'},
    {t:'Di CSS (di bawah TODO), buat aturan `textarea { width: 100%; box-sizing: border-box; }` agar lebarnya sama dengan kolom nama.', p:'css',
     dari:'/* TODO 2 & 3: tata textarea di sini */', jadi:'/* TODO 2 & 3: tata textarea di sini */\ntextarea {\n  width: 100%;\n  box-sizing: border-box;\n}'},
    {t:'Di aturan `textarea`, tambahkan `font: inherit;` (huruf sama dengan halaman) dan `min-height: 80px;`.', p:'css',
     dari:'  box-sizing: border-box;\n}', jadi:'  box-sizing: border-box;\n  font: inherit;\n  min-height: 80px;\n}'},
    {t:'Terakhir, tambahkan `resize: vertical;` agar pengguna hanya bisa mengubah tingginya.', p:'css',
     dari:'  min-height: 80px;\n}', jadi:'  min-height: 80px;\n  resize: vertical;\n}'}
  ]
};

M['Font Awesome icons'] = {
  intinya: 'Font Awesome adalah "toko ikon" gratis. Pasang satu baris `<link>` ke CDN-nya di `<head>`, lalu setiap ikon cukup ditulis `<i class="fa-solid fa-nama">`. Ikonnya berperilaku seperti huruf, jadi ukuran dan warnanya diatur dengan `font-size` dan `color`.',
  langkah: [
    {t:'Pasang CSS Font Awesome di `<head>` (ganti komentar TODO 1 dengan tag `<link>`), lalu isi tautan GitHub dengan ikon `<i class="fa-brands fa-github" aria-hidden="true"></i>` dan beri tautannya `aria-label="GitHub Budi"`.',
     ubah:[{p:'head', dari:'<!-- TODO 1: pasang CSS Font Awesome dari CDN di sini -->', jadi:'<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">'},
           {p:'html', dari:'    <a href="https://github.com/budi"></a>', jadi:'    <a href="https://github.com/budi" aria-label="GitHub Budi"><i class="fa-brands fa-github" aria-hidden="true"></i></a>'}]},
    {t:'Isi tautan LinkedIn dengan ikon `fa-brands fa-linkedin` (dengan `aria-hidden="true"`) dan beri tautannya `aria-label="LinkedIn Budi"`.', p:'html',
     dari:'    <a href="https://linkedin.com/in/budi"></a>', jadi:'    <a href="https://linkedin.com/in/budi" aria-label="LinkedIn Budi"><i class="fa-brands fa-linkedin" aria-hidden="true"></i></a>'},
    {t:'Isi tautan email dengan ikon `fa-solid fa-envelope` (dengan `aria-hidden="true"`) dan `aria-label="Kirim email ke Budi"`.', p:'html',
     dari:'    <a href="mailto:budi@example.com"></a>', jadi:'    <a href="mailto:budi@example.com" aria-label="Kirim email ke Budi"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>'},
    {t:'Di CSS, atur ikon lewat tautannya: `.sosial a { font-size: 24px; color: #ffd24a; }`.', p:'css',
     dari:'/* TODO 3: ukuran dan warna ikon */', jadi:'/* TODO 3: ukuran dan warna ikon */\n.sosial a {\n  font-size: 24px;\n  color: #ffd24a;\n}'}
  ]
};
// ======================= CSS =======================
// nilai deklarasi dari aturan :hover yang cocok dengan elemen (gaya hover tidak terlihat tanpa kursor)
const hoverDecl = (T, el, prop) => {
  let v = '';
  const walk = rules => { for (const r of rules) { if (r.cssRules && !r.selectorText) walk(r.cssRules); else if (r.selectorText && r.selectorText.includes(':hover')) { const sel = r.selectorText.split(',').filter(s => s.includes(':hover')).map(s => s.replace(/:hover/g, '')).join(','); try { if (el && el.matches(sel) && r.style.getPropertyValue(prop)) v = r.style.getPropertyValue(prop); } catch (e) {} } } };
  for (const sh of T.d.styleSheets) { try { walk(sh.cssRules); } catch (e) {} }
  return v;
};
const warna = (T, v) => { const t = T.d.createElement('i'); t.style.color = (String(v).match(/#[0-9a-f]{3,8}|rgba?\([^)]*\)|[a-z]+/i) || [''])[0]; T.d.body.append(t); const c = T.w.getComputedStyle(t).color; t.remove(); return c; };

M['CSS syntax'] = {
  intinya: 'Setiap aturan CSS berbentuk `selektor { properti: nilai; }`. Titik dua memisahkan properti dari nilainya, titik koma menutup setiap baris, dan kurung kurawal membungkus satu aturan. Satu tanda baca yang hilang bisa membuat beberapa baris diabaikan browser.',
  langkah: [
    {t:'Kesalahan pertama: `background-color #ffd24a;` tidak punya titik dua. Tambahkan `:` setelah `background-color`. Latarnya langsung kuning.', p:'css',
     dari:'  background-color #ffd24a;', jadi:'  background-color: #ffd24a;'},
    {t:'Kesalahan kedua: baris `color: #3b2a00` tidak diakhiri titik koma, sehingga baris `padding` di bawahnya ikut rusak. Tambahkan `;` di akhirnya.', p:'css',
     dari:'  color: #3b2a00', jadi:'  color: #3b2a00;'},
    {t:'Kesalahan ketiga: aturan `.pengumuman` belum ditutup. Tambahkan `}` di bawah baris `border-radius: 12px;`. Ukuran judul 24px pun berlaku.', p:'css',
     dari:'  border-radius: 12px;', jadi:'  border-radius: 12px;\n}'}
  ]
};

M['Classes'] = {
  intinya: 'Kelas itu seperti seragam: beri beberapa elemen nama kelas yang sama (`class="label-diskon"`), lalu cukup satu aturan CSS `.label-diskon { ... }` untuk mendandani semuanya sekaligus.',
  langkah: [
    {t:'Pasang `class="label-diskon"` pada `<span>Diskon</span>` yang pertama.', p:'html',
     dari:'  <!-- TODO 1: tambahkan class="label-diskon" -->\n  <span>Diskon</span>\n</div>\n<div class="produk">', jadi:'  <!-- TODO 1: tambahkan class="label-diskon" -->\n  <span class="label-diskon">Diskon</span>\n</div>\n<div class="produk">'},
    {t:'Pasang kelas yang sama pada `<span>Diskon</span>` yang kedua.', p:'html',
     dari:'  <!-- TODO 1: tambahkan class="label-diskon" -->\n  <span>Diskon</span>', jadi:'  <!-- TODO 1: tambahkan class="label-diskon" -->\n  <span class="label-diskon">Diskon</span>'},
    {t:'Di CSS, buat aturan `.label-diskon` dengan `background: #d1372b;` dan `color: white;`. Kedua label berubah sekaligus.', p:'css',
     dari:'/* TODO 2: buat aturan untuk kelas label-diskon */', jadi:'/* TODO 2: buat aturan untuk kelas label-diskon */\n.label-diskon {\n  background: #d1372b;\n  color: white;\n}'},
    {t:'Tambahkan `padding: 2px 8px;` dan `border-radius: 999px;` di aturan yang sama agar label berbentuk kapsul.', p:'css',
     dari:'  color: white;\n}', jadi:'  color: white;\n  padding: 2px 8px;\n  border-radius: 999px;\n}'}
  ]
};

M['IDs & utility classes'] = {
  intinya: '`id` itu seperti NIK: hanya untuk satu elemen (`#promo`). Kelas utilitas itu seperti stempel serbaguna: aturan kecil satu fungsi (misalnya rata tengah) yang bisa ditempel ke elemen mana saja.',
  langkah: [
    {t:'Di CSS, buat aturan `#promo { background: #12a35a; color: white; }` di bawah TODO 1.', p:'css',
     dari:'/* TODO 1: tata #promo */', jadi:'/* TODO 1: tata #promo */\n#promo {\n  background: #12a35a;\n  color: white;\n}'},
    {t:'Tambahkan `padding: 16px;` di aturan `#promo`.', p:'css',
     dari:'  color: white;\n}', jadi:'  color: white;\n  padding: 16px;\n}'},
    {t:'Buat kelas utilitas `.teks-tengah { text-align: center; }`, lalu pasang `class="teks-tengah"` pada judul `<h2>` promo.',
     ubah:[{p:'css', dari:'/* TODO 2: buat kelas utilitas .teks-tengah */', jadi:'/* TODO 2: buat kelas utilitas .teks-tengah */\n.teks-tengah {\n  text-align: center;\n}'},
           {p:'html', dari:'  <h2>Gratis ongkir se-Indonesia</h2>', jadi:'  <h2 class="teks-tengah">Gratis ongkir se-Indonesia</h2>'}]},
    {t:'Pakai ulang kelas yang sama pada paragraf penutup "Syarat dan ketentuan berlaku."', p:'html',
     dari:'<p>Syarat dan ketentuan berlaku.</p>', jadi:'<p class="teks-tengah">Syarat dan ketentuan berlaku.</p>'}
  ]
};

M['Grouping selector'] = {
  intinya: 'Kalau beberapa elemen butuh gaya yang sama, tulis selektornya berderet dipisah koma: `#bayar, .lanjut, .kupon { ... }`. Satu aturan untuk banyak elemen, tanpa menulis ulang.',
  langkah: [
    {t:'Buat satu aturan berkelompok `#bayar, .lanjut, .kupon { }` berisi `background: #1b3a6b;` dan `color: white;`.', p:'css',
     dari:'/* TODO: satu aturan berkelompok untuk #bayar, .lanjut, dan .kupon */', jadi:'/* TODO: satu aturan berkelompok untuk #bayar, .lanjut, dan .kupon */\n#bayar, .lanjut, .kupon {\n  background: #1b3a6b;\n  color: white;\n}'},
    {t:'Tambahkan `padding: 10px 16px;` di aturan yang sama.', p:'css',
     dari:'  color: white;\n}', jadi:'  color: white;\n  padding: 10px 16px;\n}'},
    {t:'Tambahkan `border-radius: 8px;` agar sudutnya membulat.', p:'css',
     dari:'  padding: 10px 16px;\n}', jadi:'  padding: 10px 16px;\n  border-radius: 8px;\n}'},
    {t:'Tambahkan `text-decoration: none;` agar tautan `.lanjut` tidak bergaris bawah.', p:'css',
     dari:'  border-radius: 8px;\n}', jadi:'  border-radius: 8px;\n  text-decoration: none;\n}'}
  ]
};

M['Inheritance'] = {
  intinya: 'Gaya teks seperti huruf dan warna "diwariskan" dari induk ke anak-anaknya, seperti marga keluarga. Tulis sekali di `body`, maka semua teks di dalamnya ikut, tanpa perlu diulang di setiap elemen.',
  langkah: [
    {t:'Di aturan `body`, tambahkan `font-family: Verdana, sans-serif;`. Butir daftar yang tadinya berhuruf bawaan kini ikut Verdana.', p:'css',
     dari:'body {', jadi:'body {\n  font-family: Verdana, sans-serif;'},
    {t:'Tambahkan juga `color: #222222;` di `body`.', p:'css',
     dari:'  font-family: Verdana, sans-serif;', jadi:'  font-family: Verdana, sans-serif;\n  color: #222222;'},
    {t:'Hapus dua baris aturan `h2 { ... }` dan `p { ... }` yang mengulang font dan warna. Tampilannya tetap sama karena sudah diwarisi dari `body`.', p:'css',
     dari:'h2 { font-family: Verdana, sans-serif; color: #222222; }\np { font-family: Verdana, sans-serif; color: #222222; }', jadi:'',
     cek:T => !/(^|\n)\s*(h2|p)\s*\{[^}]*font-family/.test(T.files['style.css'] || ''), why:'Aturan `h2` atau `p` masih menulis `font-family` sendiri. Hapus barisnya, karena `body` sudah mewariskannya.'},
    {t:'Tombol tidak otomatis mewarisi huruf. Di aturan `button`, tambahkan `font: inherit;` agar tombol ikut memakai Verdana.', p:'css',
     dari:'button {', jadi:'button {\n  font: inherit;'}
  ]
};

M['Shorthands'] = {
  intinya: 'Shorthand adalah cara singkat menulis beberapa properti dalam satu baris. Contohnya `padding: 12px 20px` berarti atas-bawah 12px dan kiri-kanan 20px, dan `border: 2px solid biru` berarti tebal, gaya, dan warna sekaligus.',
  langkah: [
    {t:'Ganti TODO 1 dengan `padding: 12px 20px;` (nilai pertama atas-bawah, nilai kedua kiri-kanan).', p:'css',
     dari:'  /* TODO 1: padding 12px atas-bawah, 20px kiri-kanan */', jadi:'  padding: 12px 20px;'},
    {t:'Ganti TODO 2 dengan `border: 2px solid #2b6cff;` (tebal, gaya garis, warna).', p:'css',
     dari:'  /* TODO 2: border 2px solid #2b6cff */', jadi:'  border: 2px solid #2b6cff;'},
    {t:'Ganti TODO 3 dengan `margin: 0 auto;` agar kartu berada di tengah (atas-bawah 0, kiri-kanan otomatis).', p:'css',
     dari:'  /* TODO 3: margin 0 atas-bawah, auto kiri-kanan */', jadi:'  margin: 0 auto;'}
  ]
};

M[':hover'] = {
  intinya: '`:hover` adalah gaya "saat kursor di atasnya". Perubahan kecil seperti warna yang menggelap atau garis bawah yang muncul memberi tahu pengguna bahwa elemen itu bisa diklik.',
  langkah: [
    {t:'Di aturan `.beli`, ganti TODO 1 dengan `cursor: pointer;` agar kursor berubah menjadi tangan.', p:'css',
     dari:'  /* TODO 1: kursor tangan */', jadi:'  cursor: pointer;'},
    {t:'Di bawah TODO 2, buat aturan `.beli:hover { background: #0b7a43; }`. Arahkan kursor ke tombol di preview untuk mencobanya.', p:'css',
     dari:'/* TODO 2: aturan hover untuk .beli */', jadi:'/* TODO 2: aturan hover untuk .beli */\n.beli:hover {\n  background: #0b7a43;\n}',
     cek:T => { const v = hoverDecl(T, T.$('.beli'), 'background-color') || hoverDecl(T, T.$('.beli'), 'background'); return warna(T, v) === 'rgb(11, 122, 67)'; }, why:'Belum ada aturan `.beli:hover` yang mengubah latar menjadi `#0b7a43`.'},
    {t:'Di bawah TODO 3, buat aturan `.detail:hover { text-decoration: underline; }`.', p:'css',
     dari:'/* TODO 3: aturan hover untuk .detail */', jadi:'/* TODO 3: aturan hover untuk .detail */\n.detail:hover {\n  text-decoration: underline;\n}',
     cek:T => /underline/.test(hoverDecl(T, T.$('.detail'), 'text-decoration') || hoverDecl(T, T.$('.detail'), 'text-decoration-line')), why:'Belum ada aturan `.detail:hover` dengan `text-decoration: underline`.'}
  ]
};

M['Inline vs block'] = {
  intinya: 'Elemen block (seperti `<p>`) mengambil satu baris penuh, sedangkan inline (seperti `<span>`, `<a>`) mengalir di dalam kalimat. `inline-block` adalah gabungan keduanya: tetap sebaris, tetapi ukuran, padding, dan margin-nya dihormati.',
  langkah: [
    {t:'Di `.label`, ganti TODO 1 dengan `display: inline-block;`. Label tetap sebaris, tetapi padding atas-bawahnya tidak lagi menimpa teks.', p:'css',
     dari:'  /* TODO 1: ubah jenis tampilannya */', jadi:'  display: inline-block;'},
    {t:'Di `.unduh`, ganti TODO 2 dengan `display: block;` agar tautan menjadi tombol selebar kartu.', p:'css',
     dari:'  /* TODO 2: jadikan blok selebar kartu */', jadi:'  display: block;'}
  ]
};

M['Margins'] = {
  intinya: 'Margin adalah ruang kosong di luar kotak, seperti jarak antar-meja di kelas. `margin: 0 auto` membagi sisa ruang kiri-kanan secara rata sehingga kotak yang punya lebar berada di tengah.',
  langkah: [
    {t:'Di aturan kartu acara, ganti TODO 1 dengan `margin-bottom: 16px;` agar ada jarak antarkartu.', p:'css',
     dari:'  /* TODO 1: beri jarak antarkartu */', jadi:'  margin-bottom: 16px;'},
    {t:'Di `.daftar`, ganti TODO 2 dengan `margin: 0 auto;` agar kolomnya berada di tengah halaman.', p:'css',
     dari:'  /* TODO 2: tengahkan .daftar */', jadi:'  margin: 0 auto;'}
  ]
};

M['Padding'] = {
  intinya: 'Padding adalah bantalan di dalam kotak, antara isi dan bingkainya. Tombol dengan padding yang cukup lebih mudah ditekan di HP; patokan umumnya tinggi minimal 44px.',
  langkah: [
    {t:'Di aturan tombol, ganti TODO 1 dengan `padding: 12px 24px;`. Tombolnya menjadi lebih besar dan mudah ditekan.', p:'css',
     dari:'  /* TODO 1: padding tombol */', jadi:'  padding: 12px 24px;'},
    {t:'Di aturan kartu, ganti TODO 2 dengan `padding: 20px;` agar isi kartu tidak menempel ke bingkai.', p:'css',
     dari:'  /* TODO 2: padding kartu */', jadi:'  padding: 20px;'}
  ]
};

M['Borders'] = {
  intinya: '`border` adalah bingkai kotak: tebal, gaya garis, dan warna. `border-radius` membulatkan sudutnya; nilai 50% pada kotak persegi menghasilkan lingkaran.',
  langkah: [
    {t:'Di `.peringatan`, tambahkan `border-left: 6px solid #d1372b;` (bingkai merah hanya di sisi kiri).', p:'css',
     dari:'  /* TODO 1: bingkai kiri dan sudut membulat */', jadi:'  /* TODO 1: bingkai kiri dan sudut membulat */\n  border-left: 6px solid #d1372b;'},
    {t:'Masih di `.peringatan`, tambahkan `border-radius: 8px;`.', p:'css',
     dari:'  border-left: 6px solid #d1372b;', jadi:'  border-left: 6px solid #d1372b;\n  border-radius: 8px;'},
    {t:'Di `.foto`, tambahkan `border-radius: 50%;` agar fotonya menjadi lingkaran.', p:'css',
     dari:'  /* TODO 2 & 3: lingkaran dengan bingkai 2px solid #dddddd */', jadi:'  /* TODO 2 & 3: lingkaran dengan bingkai 2px solid #dddddd */\n  border-radius: 50%;'},
    {t:'Tambahkan `border: 2px solid #dddddd;` di `.foto`.', p:'css',
     dari:'  border-radius: 50%;', jadi:'  border-radius: 50%;\n  border: 2px solid #dddddd;'}
  ]
};

M['Centering'] = {
  intinya: 'Ada beberapa cara menengahkan, tergantung apa yang ditengahkan: teks dengan `text-align: center`, kotak berlebar tetap dengan `margin: 0 auto`, dan isi kotak (kiri-kanan sekaligus atas-bawah) dengan flexbox.',
  langkah: [
    {t:'Di `.lingkaran`, tambahkan `display: flex;` agar isinya bisa diatur posisinya.', p:'css',
     dari:'  /* TODO 1: tengahkan ikon di dalam lingkaran (horizontal dan vertikal) */', jadi:'  /* TODO 1: tengahkan ikon di dalam lingkaran (horizontal dan vertikal) */\n  display: flex;'},
    {t:'Tambahkan `justify-content: center;` untuk menengahkan ikon secara horizontal.', p:'css',
     dari:'  display: flex;', jadi:'  display: flex;\n  justify-content: center;'},
    {t:'Tambahkan `align-items: center;` untuk menengahkan ikon secara vertikal.', p:'css',
     dari:'  justify-content: center;', jadi:'  justify-content: center;\n  align-items: center;'},
    {t:'Di `.cuaca`, ganti TODO 2 dengan `margin: 0 auto;` agar kartu berada di tengah halaman.', p:'css',
     dari:'  /* TODO 2: tengahkan kartu di halaman */', jadi:'  margin: 0 auto;'},
    {t:'Pada aturan teks suhu, ganti TODO 3 dengan `text-align: center;`.', p:'css',
     dari:'  /* TODO 3: tengahkan teks */', jadi:'  text-align: center;'}
  ]
};

M['Flex child containers'] = {
  intinya: 'Item flex juga bisa menjadi wadah flex untuk isinya sendiri. Seperti lemari bersusun: rak besar menyusun laci-laci, dan setiap laci punya sekat sendiri untuk menata barangnya.',
  langkah: [
    {t:'Di `.menu`, tambahkan `display: flex;` agar ketiga kartu berjajar.', p:'css',
     dari:'  /* TODO 1: satu baris dengan jarak 12px */', jadi:'  /* TODO 1: satu baris dengan jarak 12px */\n  display: flex;'},
    {t:'Tambahkan `gap: 12px;` di `.menu` untuk jarak antarkartu.', p:'css',
     dari:'  /* TODO 1: satu baris dengan jarak 12px */\n  display: flex;', jadi:'  /* TODO 1: satu baris dengan jarak 12px */\n  display: flex;\n  gap: 12px;'},
    {t:'Di `.menu-item`, ganti TODO dengan `flex: 1;` agar ketiga kartu sama lebar.', p:'css',
     dari:'  /* TODO 1: lebar sama untuk semua kartu */', jadi:'  flex: 1;'},
    {t:'Sekarang isi kartu: di `.aksi`, tambahkan `display: flex;` dan `justify-content: space-between;` agar harga di kiri dan tombol di kanan.', p:'css',
     dari:'  /* TODO 2: harga di kiri, tombol di kanan, sejajar vertikal */', jadi:'  /* TODO 2: harga di kiri, tombol di kanan, sejajar vertikal */\n  display: flex;\n  justify-content: space-between;'},
    {t:'Tambahkan `align-items: center;` di `.aksi` agar harga dan tombol sejajar secara vertikal.', p:'css',
     dari:'  display: flex;\n  justify-content: space-between;', jadi:'  display: flex;\n  justify-content: space-between;\n  align-items: center;'}
  ]
};
M['flex-direction'] = {
  intinya: '`flex-direction` menentukan arah susunan item flex: `row` (bawaan) berjajar ke samping seperti gerbong kereta, `column` bertumpuk dari atas ke bawah seperti tumpukan buku.',
  langkah: [
    {t:'Di `.sidebar`, ganti TODO 1 dengan `flex-direction: column;`. Tautan langsung tersusun dari atas ke bawah dan otomatis memenuhi lebar kolom.', p:'css',
     dari:'  /* TODO 1: susun dari atas ke bawah */', jadi:'  flex-direction: column;'},
    {t:'Ganti TODO 2 dengan `gap: 8px;` untuk memberi jarak antartautan.', p:'css',
     dari:'  /* TODO 2: jarak 8px */', jadi:'  gap: 8px;'}
  ]
};

M['row-reverse'] = {
  intinya: '`row-reverse` membalik urutan tampil item dari kanan ke kiri tanpa mengubah urutan HTML-nya. Persis seperti balon obrolan milik kita yang selalu ada di sisi kanan.',
  langkah: [
    {t:'Di bawah TODO, buat aturan `.pesan.saya { flex-direction: row-reverse; }`. Pesan Anda berpindah ke kanan dengan avatar di sisi kanan balon.', p:'css',
     dari:'/* TODO: atur .pesan.saya agar avatar di kanan dan pesan menempel ke kanan */', jadi:'/* TODO: atur .pesan.saya agar avatar di kanan dan pesan menempel ke kanan */\n.pesan.saya {\n  flex-direction: row-reverse;\n}'}
  ]
};

M['align-items'] = {
  intinya: '`align-items` mengatur posisi item flex pada arah melintang (atas-bawah untuk baris). Nilai `center` membuat item yang tingginya berbeda-beda sejajar di garis tengah.',
  langkah: [
    {t:'Di `.pengikut`, ubah `align-items: flex-start;` menjadi `align-items: center;`. Nama dan tombol langsung sejajar dengan tengah foto.', p:'css',
     dari:'  align-items: flex-start;', jadi:'  align-items: center;'}
  ]
};

M['align-self'] = {
  intinya: '`align-self` adalah "pengecualian" untuk satu item: ia mengabaikan `align-items` milik wadahnya dan mengatur posisinya sendiri, sementara item lain tetap mengikuti aturan bersama.',
  langkah: [
    {t:'Di `.label`, ganti TODO dengan `align-self: flex-start;`. Hanya label yang naik menempel ke atas; item lain tetap di tengah.', p:'css',
     dari:'  /* TODO: tempelkan label ke bagian atas baris */', jadi:'  align-self: flex-start;'}
  ]
};

M['margin: auto on flex children'] = {
  intinya: 'Di dalam wadah flex, `margin-left: auto` pada satu item "memakan" semua ruang kosong di sebelah kirinya, sehingga item itu terdorong ke ujung kanan.',
  langkah: [
    {t:'Di `.keluar`, ganti TODO dengan `margin-left: auto;`. Tombol keluar terdorong ke ujung kanan, sementara logo dan menu tetap di kiri.', p:'css',
     dari:'  /* TODO: dorong tombol ke ujung kanan */', jadi:'  margin-left: auto;'}
  ]
};

M['position: absolute & relative'] = {
  intinya: '`position: absolute` mengangkat elemen dari alur halaman dan menempatkannya pada koordinat tertentu (`top`, `right`, ...). Koordinat itu diukur dari induk terdekat yang diberi `position: relative`, ibarat stiker yang ditempel pada kartu.',
  langkah: [
    {t:'Di `.kartu`, ganti TODO 1 dengan `position: relative;` agar kartu menjadi acuan posisi.', p:'css',
     dari:'  /* TODO 1: jadikan acuan posisi */', jadi:'  position: relative;'},
    {t:'Di `.lencana`, tambahkan `position: absolute;`. Lencana terangkat dari alur, dan judul tidak lagi terdorong ke bawah.', p:'css',
     dari:'  /* TODO 2: posisi absolut 8px dari atas dan kanan */', jadi:'  /* TODO 2: posisi absolut 8px dari atas dan kanan */\n  position: absolute;'},
    {t:'Tempatkan lencana dengan `top: 8px;` dan `right: 8px;`.', p:'css',
     dari:'  position: absolute;', jadi:'  position: absolute;\n  top: 8px;\n  right: 8px;'}
  ]
};

M['position: fixed'] = {
  intinya: '`position: fixed` menempelkan elemen pada layar, bukan pada halaman. Ketika halaman digulir, elemen itu tetap diam di tempatnya, seperti tombol chat di pojok situs belanja.',
  langkah: [
    {t:'Di `.bantuan`, tambahkan `position: fixed;` di bawah TODO.', p:'css',
     dari:'  /* TODO: tetap di pojok kanan bawah layar, 16px dari tepi */', jadi:'  /* TODO: tetap di pojok kanan bawah layar, 16px dari tepi */\n  position: fixed;'},
    {t:'Tempatkan tombol dengan `right: 16px;` dan `bottom: 16px;`.', p:'css',
     dari:'  position: fixed;', jadi:'  position: fixed;\n  right: 16px;\n  bottom: 16px;'}
  ]
};

M['Web-safe fonts'] = {
  intinya: 'Font web-safe adalah huruf yang hampir pasti terpasang di semua perangkat. Karena tidak semua perangkat punya huruf yang sama, kita menulis "daftar cadangan" (font stack): kalau huruf pertama tidak ada, browser memakai huruf berikutnya.',
  langkah: [
    {t:'Di `body`, ganti `font-family: "Brush Script Fancy";` dengan `font-family: Verdana, Geneva, sans-serif;`.', p:'css',
     dari:'  font-family: "Brush Script Fancy";', jadi:'  font-family: Verdana, Geneva, sans-serif;'},
    {t:'Di `h1`, ganti TODO 1 dengan `font-family: Georgia, "Times New Roman", serif;`. Nama huruf yang berspasi ditulis dalam tanda kutip.', p:'css',
     dari:'  /* TODO 1: font stack Georgia, "Times New Roman", serif */', jadi:'  font-family: Georgia, "Times New Roman", serif;'},
    {t:'Di `.kode-hadir`, ganti TODO 3 dengan `font-family: "Courier New", monospace;`.', p:'css',
     dari:'  /* TODO 3: font stack "Courier New", monospace */', jadi:'  font-family: "Courier New", monospace;'}
  ]
};

M['Google Fonts'] = {
  intinya: 'Google Fonts adalah perpustakaan huruf gratis. Satu baris `<link>` di `<head>` "meminjam" hurufnya dari internet, lalu huruf itu dipakai di CSS seperti huruf biasa lewat `font-family`.',
  langkah: [
    {t:'Di `<head>`, tambahkan `<link>` Google Fonts yang memuat Lato dan Playfair Display (salin dari "Lihat kode langkah ini").', p:'head',
     dari:'', jadi:'<link href="https://fonts.googleapis.com/css2?family=Lato&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">'},
    {t:'Di `h1`, ganti TODO 2 dengan `font-family: "Playfair Display", serif;`.', p:'css',
     dari:'  /* TODO 2: font-family Playfair Display dengan cadangan serif */', jadi:'  font-family: "Playfair Display", serif;'},
    {t:'Di `body`, ganti TODO 3 dengan `font-family: "Lato", sans-serif;`.', p:'css',
     dari:'  /* TODO 3: font-family Lato dengan cadangan sans-serif */', jadi:'  font-family: "Lato", sans-serif;'}
  ]
};

M['Color palettes'] = {
  intinya: 'Palet warna adalah sekumpulan kecil warna yang dipakai berulang. Simpan setiap warna di variabel CSS (`--utama: #0f4c81`), lalu pakai dengan `var(--utama)`. Kalau suatu saat warnanya ingin diganti, cukup ubah di satu tempat.',
  langkah: [
    {t:'Di `:root`, tambahkan `--utama: #0f4c81;`. Lalu di aturan header, ganti TODO "latar memakai --utama" dengan `background: var(--utama);`.', p:'css',
     ubah:[{p:'css', dari:'  /* TODO 1: definisikan --utama, --aksen, dan --latar */', jadi:'  /* TODO 1: definisikan --utama, --aksen, dan --latar */\n  --utama: #0f4c81;'},
           {p:'css', dari:'  /* TODO 2: latar memakai --utama */', jadi:'  background: var(--utama);'}]},
    {t:'Tambahkan `--latar: #f4f7fb;` di `:root`, lalu pakai di `body` dengan `background: var(--latar);`.',
     ubah:[{p:'css', dari:'  --utama: #0f4c81;', jadi:'  --utama: #0f4c81;\n  --latar: #f4f7fb;'},
           {p:'css', dari:'  /* TODO 2: latar memakai --latar */', jadi:'  background: var(--latar);'}]},
    {t:'Tambahkan `--aksen: #ffb703;` di `:root`, lalu pakai di tombol dengan `background: var(--aksen);`.',
     ubah:[{p:'css', dari:'  --latar: #f4f7fb;', jadi:'  --latar: #f4f7fb;\n  --aksen: #ffb703;'},
           {p:'css', dari:'  /* TODO 2: latar memakai --aksen */', jadi:'  background: var(--aksen);'}]}
  ]
};

M['Background images'] = {
  intinya: '`background-image` menaruh gambar di belakang isi kotak, seperti wallpaper. `background-size: cover` membuatnya menutupi seluruh kotak, dan `background-position: center` menjaga bagian tengahnya tetap terlihat.',
  langkah: [
    {t:'Di `.sampul`, ganti TODO 1 dengan `background-image: url("images/pantai.webp");`.', p:'css',
     dari:'  /* TODO 1: gambar latar images/pantai.webp */', jadi:'  background-image: url("images/pantai.webp");'},
    {t:'Ganti TODO 2 dengan `background-size: cover;` dan `background-repeat: no-repeat;`.', p:'css',
     dari:'  /* TODO 2: menutupi area, tidak diulang, fokus di tengah */', jadi:'  background-size: cover;\n  background-repeat: no-repeat;\n  /* TODO 2: fokus di tengah */'},
    {t:'Tambahkan `background-position: center;` agar titik fokus gambar berada di tengah.', p:'css',
     dari:'  /* TODO 2: fokus di tengah */', jadi:'  background-position: center;'},
    {t:'Ganti TODO 3 dengan `height: 220px;`.', p:'css',
     dari:'  /* TODO 3: tinggi 220px */', jadi:'  height: 220px;'}
  ]
};

M['Gradients'] = {
  intinya: 'Gradien adalah perpaduan halus dari satu warna ke warna lain, seperti langit senja. `linear-gradient(arah, warna1, warna2)` dipakai sebagai `background`; arah `90deg` berarti dari kiri ke kanan, `to bottom` dari atas ke bawah.',
  langkah: [
    {t:'Di `.daftar`, ganti TODO 1 dengan `background: linear-gradient(90deg, #ff5a36, #ff3d8b);`.', p:'css',
     dari:'  /* TODO 1: gradien kiri ke kanan #ff5a36 → #ff3d8b */', jadi:'  background: linear-gradient(90deg, #ff5a36, #ff3d8b);'},
    {t:'Di `.promo`, ganti TODO 2 dengan `background: linear-gradient(to bottom, #1b1442, #3a2a8c);`.', p:'css',
     dari:'  /* TODO 2: gradien atas ke bawah #1b1442 → #3a2a8c */', jadi:'  background: linear-gradient(to bottom, #1b1442, #3a2a8c);'}
  ]
};

M['Text-shadow'] = {
  intinya: '`text-shadow` memberi bayangan pada huruf: geser-x, geser-y, kekaburan, dan warna. Bayangan gelap yang halus membuat tulisan putih tetap terbaca walaupun berada di atas foto yang terang.',
  langkah: [
    {t:'Di `h1`, ganti TODO 1 dengan `text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);`.', p:'css',
     dari:'  /* TODO 1: bayangan 0 2px 8px rgba(0, 0, 0, 0.7) */', jadi:'  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);'},
    {t:'Pada paragraf, ganti TODO 2 dengan bayangan yang lebih tipis, misalnya `text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);`.', p:'css',
     dari:'  /* TODO 2: bayangan yang lebih tipis */', jadi:'  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);'}
  ]
};
// @@ akhir @@
})();
