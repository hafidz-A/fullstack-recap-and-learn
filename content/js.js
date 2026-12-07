(() => {
const C = window.CONTENT = window.CONTENT || {};
const UI = `body {
  font-family: Arial, sans-serif;
  padding: 12px 16px;
  color: #1f2330;
}
button {
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 8px;
  padding: 8px 14px;
  font-size: 15px;
  cursor: pointer;
}
input {
  padding: 8px;
  border: 1px solid #aab;
  border-radius: 6px;
  font-size: 15px;
}`;
const noErr = T => T.errors().length === 0;

C['script tag'] = {
  teori: [
    'JavaScript dihubungkan ke halaman dengan elemen `<script>`. Kode dapat ditulis langsung di dalamnya, tetapi praktik yang lebih rapi adalah menyimpannya di berkas terpisah lalu menghubungkannya dengan `<script src="index.js"></script>`.',
    'Browser membaca HTML dari atas ke bawah dan menjalankan skrip segera ketika menemukannya. Apabila skrip diletakkan di `<head>` dan mencoba mengakses elemen di `<body>`, elemen itu belum ada sehingga hasilnya `null` dan muncul galat seperti "Cannot set properties of null".',
    'Ada dua solusi umum: meletakkan `<script>` tepat sebelum `</body>`, atau tetap di `<head>` dengan atribut `defer`, yang menunda eksekusi hingga seluruh HTML selesai dibaca.'
  ],
  poin: [
    'Simpan kode di berkas `.js` dan hubungkan dengan `<script src>`.',
    'Letakkan sebelum `</body>` atau gunakan `defer` di `<head>`.',
    'Skrip yang berjalan terlalu awal tidak menemukan elemen (`null`).'
  ],
  contoh: {
    ket: 'Skrip dihubungkan tepat sebelum `</body>`, sehingga elemen `#jam` sudah tersedia ketika kode berjalan.',
    files: {
      'index.html': `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Jam Toko</title>
  </head>
  <body>
    <h2>Status toko</h2>
    <p id="status">Memuat...</p>
    <script src="index.js"></script>
  </body>
</html>
`,
      'index.js': `const jam = 10;
document.getElementById("status").textContent = "Pukul " + jam + ".00 · Toko buka";
console.log("Skrip berjalan setelah elemen tersedia");
`
    },
    console: true
  },
  tantangan: {
    judul: 'Sapaan yang tidak muncul',
    latar: 'Halaman dasbor seharusnya menampilkan "Selamat datang kembali, Sari!", tetapi teksnya tetap "...". Konsol menampilkan galat karena skrip dijalankan sebelum elemen tersedia.',
    tugas: [
      'Perbaiki penempatan atau atribut tag `<script>` di `index.html` sehingga skrip berjalan setelah elemen tersedia.',
      'Jangan mengubah isi `index.js`.'
    ],
    console: true,
    awal: {files: {
      'index.html': `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Dasbor</title>
    <!-- TODO: skrip ini berjalan terlalu awal. Pindahkan ke sebelum </body> atau tambahkan atribut defer -->
    <script src="index.js"></script>
  </head>
  <body>
    <h2 id="sapaan">...</h2>
  </body>
</html>
`,
      'index.js': `// Skrip ini sudah benar; jangan diubah.
document.getElementById("sapaan").textContent = "Selamat datang kembali, Sari!";
`
    }},
    solusi: {files: {
      'index.html': `<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <title>Dasbor</title>
    <script src="index.js" defer></script>
  </head>
  <body>
    <h2 id="sapaan">...</h2>
  </body>
</html>
`,
      'index.js': `// Skrip ini sudah benar; jangan diubah.
document.getElementById("sapaan").textContent = "Selamat datang kembali, Sari!";
`
    }},
    cek: [
      ['Sapaan tampil: "Selamat datang kembali, Sari!".', T => T.text('#sapaan') === 'Selamat datang kembali, Sari!'],
      ['Tidak ada galat di konsol.', noErr],
      ['Isi `index.js` tidak diubah.', T => /getElementById\("sapaan"\)\.textContent = "Selamat datang kembali, Sari!"/.test(T.files['index.js'])]
    ]
  }
};

C['variables'] = {
  teori: [
    'Variabel adalah nama yang merujuk pada sebuah nilai sehingga nilai itu dapat disimpan, dipakai ulang, dan diubah. Variabel dideklarasikan dengan kata kunci `let`, misalnya `let jumlahPenumpang = 0;`. Tanda `=` adalah operator penugasan: nilai di sebelah kanan disimpan ke nama di sebelah kiri.',
    'Nilai variabel yang dideklarasikan dengan `let` dapat diganti kemudian, misalnya `jumlahPenumpang = jumlahPenumpang + 1;`. Perhatikan bahwa kata `let` hanya ditulis sekali saat deklarasi.',
    'Nama variabel ditulis dengan gaya camelCase (`totalHarga`, `namaPengguna`), tidak boleh diawali angka, dan sebaiknya menjelaskan isinya sehingga kode mudah dibaca.'
  ],
  poin: [
    'Deklarasi: `let nama = nilai;`.',
    'Mengubah nilai: `nama = nilaiBaru;` (tanpa `let`).',
    'Gunakan nama camelCase yang deskriptif.'
  ],
  contoh: {
    ket: 'Penghitung penumpang kereta. Variabel `penumpang` menyimpan jumlah saat ini dan diperbarui setiap kali tombol diklik.',
    html: `<h2>Penumpang masuk:</h2>
<p id="angka" class="angka">0</p>
<button id="tambah">Tambah</button>`,
    css: `${UI}
.angka { font-size: 48px; font-weight: bold; margin: 0 0 8px; }`,
    js: `let penumpang = 0;

document.getElementById("tambah").addEventListener("click", function () {
  penumpang = penumpang + 1;
  document.getElementById("angka").textContent = penumpang;
  console.log("Penumpang sekarang:", penumpang);
});`,
    console: true
  },
  tantangan: {
    judul: 'Ringkasan keranjang belanja',
    latar: 'Aplikasi kasir kedai kopi perlu menampilkan ringkasan pesanan. Seorang pelanggan memesan 3 cangkir kopi susu seharga Rp18.000, lalu menambah 1 cangkir lagi sebelum membayar.',
    tugas: [
      'Buat variabel `harga` bernilai 18000 dan `jumlah` bernilai 3.',
      'Tambahkan 1 pada `jumlah` dengan mengubah nilai variabel tersebut.',
      'Buat variabel `total` yang berisi `harga` dikali `jumlah`.',
      'Kode tampilan di bagian bawah sudah disiapkan; hasilnya harus menampilkan 4 cangkir dan total 72000.'
    ],
    awal: {
      html: `<div class="struk">
  <p>Jumlah: <b id="info-jumlah">-</b> cangkir</p>
  <p>Total: Rp<b id="info-total">-</b></p>
</div>`,
      css: `${UI}
.struk { border: 2px dashed #6a3b12; border-radius: 10px; padding: 4px 16px; width: 220px; font-family: "Courier New", monospace; }`,
      js: `// TODO 1: buat variabel harga (18000) dan jumlah (3)


// TODO 2: pelanggan menambah 1 cangkir: ubah nilai jumlah


// TODO 3: buat variabel total = harga dikali jumlah


// Bagian tampilan (sudah siap)
document.getElementById("info-jumlah").textContent = jumlah;
document.getElementById("info-total").textContent = total;`
    },
    solusi: {
      js: `let harga = 18000;
let jumlah = 3;

jumlah = jumlah + 1;

let total = harga * jumlah;

// Bagian tampilan (sudah siap)
document.getElementById("info-jumlah").textContent = jumlah;
document.getElementById("info-total").textContent = total;`
    },
    cek: [
      ['Jumlah yang tampil adalah 4.', T => T.text('#info-jumlah') === '4'],
      ['Total yang tampil adalah 72000.', T => T.text('#info-total') === '72000'],
      ['Tidak ada galat di konsol.', noErr]
    ]
  }
};

C['const'] = {
  teori: [
    '`const` mendeklarasikan variabel yang tidak dapat ditugaskan ulang. Setelah `const pajak = 0.11;`, perintah `pajak = 0.12;` akan menghasilkan galat `TypeError: Assignment to constant variable`. Variabel `const` juga wajib langsung diberi nilai saat dideklarasikan.',
    'Praktik yang banyak dianut adalah menggunakan `const` sebagai pilihan utama, dan beralih ke `let` hanya jika nilainya memang akan berubah, seperti penghitung atau total yang terus diperbarui. Dengan demikian, pembaca kode langsung mengetahui nilai mana yang tetap.',
    'Perlu diperhatikan bahwa `const` mengunci penugasan, bukan isi. Array atau objek yang dideklarasikan dengan `const` tetap dapat diubah isinya, misalnya dengan `push`.'
  ],
  poin: [
    '`const` untuk nilai yang tidak ditugaskan ulang; `let` untuk yang berubah.',
    'Menugaskan ulang `const` menghasilkan `TypeError`.',
    'Isi array/objek `const` tetap dapat diubah.'
  ],
  contoh: {
    ket: 'Tarif pajak bersifat tetap sehingga memakai `const`; subtotal berubah setiap kali barang ditambah sehingga memakai `let`.',
    html: `<p>Subtotal: Rp<span id="sub">0</span></p>
<p>Pajak 11%: Rp<span id="pajak">0</span></p>
<button id="tambah">Tambah barang Rp50.000</button>`,
    css: UI,
    js: `const TARIF_PAJAK = 0.11;
let subtotal = 0;

document.getElementById("tambah").addEventListener("click", function () {
  subtotal = subtotal + 50000;
  document.getElementById("sub").textContent = subtotal;
  document.getElementById("pajak").textContent = subtotal * TARIF_PAJAK;
});`
  },
  tantangan: {
    judul: 'Penghitung pengunjung yang macet',
    latar: 'Petugas loket museum memakai aplikasi penghitung pengunjung. Setiap kali tombol diklik, angka tidak bertambah dan konsol menampilkan "Assignment to constant variable". Pengembang sebelumnya keliru memilih `let` dan `const`.',
    tugas: [
      'Perbaiki deklarasi variabel sehingga penghitung dapat bertambah.',
      'Nama museum dan kapasitas tidak pernah berubah; pertahankan atau jadikan keduanya `const`.',
      'Setelah tiga klik, tampilan harus menunjukkan 3 dari 50 pengunjung.'
    ],
    console: true,
    awal: {
      html: `<h3 id="nama"></h3>
<p><b id="hitung">0</b> dari <span id="kapasitas"></span> pengunjung</p>
<button id="masuk">Pengunjung masuk</button>`,
      css: UI,
      js: `// TODO: periksa kembali pilihan let dan const pada tiga baris di bawah
let NAMA_MUSEUM = "Museum Geologi";
let KAPASITAS = 50;
const pengunjung = 0;

document.getElementById("nama").textContent = NAMA_MUSEUM;
document.getElementById("kapasitas").textContent = KAPASITAS;

document.getElementById("masuk").addEventListener("click", function () {
  pengunjung = pengunjung + 1;
  document.getElementById("hitung").textContent = pengunjung;
});`
    },
    solusi: {
      js: `const NAMA_MUSEUM = "Museum Geologi";
const KAPASITAS = 50;
let pengunjung = 0;

document.getElementById("nama").textContent = NAMA_MUSEUM;
document.getElementById("kapasitas").textContent = KAPASITAS;

document.getElementById("masuk").addEventListener("click", function () {
  pengunjung = pengunjung + 1;
  document.getElementById("hitung").textContent = pengunjung;
});`
    },
    cek: [
      ['Setelah tiga klik, penghitung menunjukkan 3.', T => { for (let i = 0; i < 3; i++) T.click('#masuk'); return T.text('#hitung') === '3'; }],
      ['Nama museum dan kapasitas 50 tampil.', T => T.text('#nama') === 'Museum Geologi' && T.text('#kapasitas') === '50'],
      ['Tidak ada galat di konsol.', noErr]
    ]
  }
};

C['numbers'] = {
  teori: [
    'Angka (number) dalam JavaScript mencakup bilangan bulat dan pecahan. Operator aritmetika yang tersedia adalah `+`, `-`, `*`, `/`, serta `%` (sisa bagi). Urutan pengerjaan mengikuti aturan matematika: perkalian dan pembagian lebih dahulu, kecuali dikelompokkan dengan tanda kurung.',
    'Nilai yang berasal dari input pengguna selalu berupa teks (string), walaupun isinya angka. Operator `+` pada teks justru menyambung, sehingga `"5" + 2` menghasilkan `"52"`. Ubah teks menjadi angka terlebih dahulu dengan `Number()`.',
    'Hasil pecahan dapat dibulatkan dengan `Math.round()`, dan angka dapat diformat sesuai kebiasaan Indonesia dengan `angka.toLocaleString("id-ID")`.'
  ],
  poin: [
    'Operator: `+ - * / %`; tanda kurung untuk mengatur urutan.',
    'Input selalu string; ubah dengan `Number()`.',
    '`%` menghasilkan sisa bagi, berguna untuk ganjil/genap.'
  ],
  contoh: {
    ket: 'Perhatikan perbedaan hasil antara penjumlahan teks dan angka, serta pengaruh tanda kurung.',
    html: `<p>Buka konsol di bawah pratinjau untuk melihat hasilnya.</p>`,
    css: UI,
    js: `console.log(10 + 5 * 2);      // 20
console.log((10 + 5) * 2);    // 30
console.log(17 % 5);          // 2 (sisa bagi)
console.log("5" + 2);         // "52" (teks disambung)
console.log(Number("5") + 2); // 7
console.log(Math.round(7.6)); // 8`,
    console: true
  },
  tantangan: {
    judul: 'Patungan makan malam',
    latar: 'Empat sahabat makan malam dengan tagihan Rp250.000 dan sepakat memberi tip 10% dari tagihan. Mereka ingin aplikasi menghitung jumlah yang harus dibayar setiap orang.',
    tugas: [
      'Hitung `tip` sebesar 10% dari `tagihan`.',
      'Hitung `totalBayar` = tagihan + tip.',
      'Hitung `perOrang` = totalBayar dibagi `jumlahOrang`.',
      'Tampilan harus menunjukkan 68750 per orang.'
    ],
    awal: {
      html: `<div class="kartu">
  <p>Tip: Rp<b id="tip">-</b></p>
  <p>Total: Rp<b id="total">-</b></p>
  <p class="besar">Per orang: Rp<b id="per-orang">-</b></p>
</div>`,
      css: `${UI}
.kartu { background: #f4f7ff; border-radius: 12px; padding: 4px 16px; width: 260px; }
.besar { font-size: 20px; }`,
      js: `const tagihan = 250000;
const jumlahOrang = 4;

// TODO 1: tip 10% dari tagihan
const tip = 0;

// TODO 2: total yang dibayar
const totalBayar = 0;

// TODO 3: bagian setiap orang
const perOrang = 0;

document.getElementById("tip").textContent = tip;
document.getElementById("total").textContent = totalBayar;
document.getElementById("per-orang").textContent = perOrang;`
    },
    solusi: {
      js: `const tagihan = 250000;
const jumlahOrang = 4;

const tip = tagihan * 0.1;

const totalBayar = tagihan + tip;

const perOrang = totalBayar / jumlahOrang;

document.getElementById("tip").textContent = tip;
document.getElementById("total").textContent = totalBayar;
document.getElementById("per-orang").textContent = perOrang;`
    },
    cek: [
      ['Tip tampil 25000.', T => T.num('#tip') === 25000],
      ['Total tampil 275000.', T => T.num('#total') === 275000],
      ['Bagian setiap orang tampil 68750.', T => T.num('#per-orang') === 68750]
    ]
  }
};

C['strings'] = {
  teori: [
    'String adalah tipe data untuk teks, ditulis di antara tanda kutip tunggal `\'...\'` atau ganda `"..."`. Dua string dapat digabungkan dengan operator `+`, misalnya `"Halo, " + nama`.',
    'String memiliki properti dan metode bawaan. Properti `length` memberikan jumlah karakter; `toUpperCase()` dan `toLowerCase()` mengubah huruf besar-kecil; `trim()` membuang spasi di awal dan akhir; `replace()` dan `replaceAll()` mengganti bagian teks.',
    'Metode string tidak mengubah string aslinya, melainkan menghasilkan string baru. Karena itu, hasilnya perlu disimpan ke variabel atau langsung dipakai.'
  ],
  poin: [
    'Gabung dengan `+`; panjang dengan `.length`.',
    '`toLowerCase()`, `toUpperCase()`, `trim()`, `replaceAll()`.',
    'Metode menghasilkan string baru; simpan hasilnya.'
  ],
  contoh: {
    ket: 'Beberapa operasi string umum pada sebuah nama kota.',
    html: `<p id="hasil"></p>`,
    css: UI,
    js: `const kota = "  Yogyakarta  ";
const rapi = kota.trim();

console.log(rapi.length);          // 10
console.log(rapi.toUpperCase());   // YOGYAKARTA
console.log("Kota " + rapi);       // Kota Yogyakarta

document.getElementById("hasil").textContent = "Selamat datang di " + rapi + "!";`,
    console: true
  },
  tantangan: {
    judul: 'Pembuat nama pengguna',
    latar: 'Saat mendaftar, pengguna mengisi nama depan dan belakang dengan format yang tidak rapi. Aplikasi perlu membuat nama pengguna otomatis dengan format `@namadepan.namabelakang` dalam huruf kecil semua tanpa spasi berlebih, serta menampilkan panjangnya.',
    tugas: [
      'Rapikan `namaDepan` dan `namaBelakang` dari spasi di awal/akhir dan ubah menjadi huruf kecil.',
      'Gabungkan menjadi `@budi.santoso` dan simpan di `username`.',
      'Simpan jumlah karakter `username` di `panjang`.'
    ],
    awal: {
      html: `<p>Nama pengguna: <b id="username">-</b></p>
<p>Panjang: <span id="panjang">-</span> karakter</p>`,
      css: UI,
      js: `const namaDepan = "  BUDI ";
const namaBelakang = "Santoso  ";

// TODO 1: rapikan dan kecilkan kedua nama


// TODO 2: susun username dengan format @namadepan.namabelakang
const username = "";

// TODO 3: hitung jumlah karakter username
const panjang = 0;

document.getElementById("username").textContent = username;
document.getElementById("panjang").textContent = panjang;`
    },
    solusi: {
      js: `const namaDepan = "  BUDI ";
const namaBelakang = "Santoso  ";

const depan = namaDepan.trim().toLowerCase();
const belakang = namaBelakang.trim().toLowerCase();

const username = "@" + depan + "." + belakang;

const panjang = username.length;

document.getElementById("username").textContent = username;
document.getElementById("panjang").textContent = panjang;`
    },
    cek: [
      ['Nama pengguna tampil `@budi.santoso`.', T => T.d.getElementById('username').textContent === '@budi.santoso'],
      ['Panjang tampil 13.', T => T.text('#panjang') === '13']
    ]
  }
};

C['template strings'] = {
  teori: [
    'Template string (template literal) adalah string yang ditulis di antara tanda backtick `` ` ``. Di dalamnya, nilai atau ekspresi dapat disisipkan langsung dengan sintaks `${...}`, misalnya `` `Halo, ${nama}!` ``.',
    'Dibandingkan penggabungan dengan `+`, template string lebih mudah dibaca, tidak memerlukan banyak tanda kutip, dan mengurangi kesalahan spasi. Ekspresi di dalam `${}` dapat berupa perhitungan, misalnya `${harga * jumlah}`.',
    'Template string juga dapat ditulis dalam beberapa baris, sehingga sangat cocok untuk menyusun potongan HTML yang kemudian dimasukkan ke halaman.'
  ],
  poin: [
    'Gunakan backtick: `` `teks ${ekspresi}` ``.',
    'Ekspresi di dalam `${}` dihitung terlebih dahulu.',
    'Dapat ditulis multibaris.'
  ],
  contoh: {
    ket: 'Pesan yang sama disusun dengan `+` dan dengan template string.',
    html: `<p id="a"></p>
<p id="b"></p>`,
    css: UI,
    js: `const nama = "Rina";
const poin = 1250;

const pesanLama = "Halo " + nama + ", poin Anda " + poin + ".";
const pesanBaru = \`Halo \${nama}, poin Anda \${poin}.\`;

document.getElementById("a").textContent = pesanLama;
document.getElementById("b").textContent = pesanBaru + \` Tukarkan \${poin / 250} voucher.\`;`
  },
  tantangan: {
    judul: 'Notifikasi pesanan',
    latar: 'Aplikasi pesan-antar makanan mengirim notifikasi kepada pelanggan. Teks notifikasi harus disusun dari data pesanan agar selalu akurat.',
    tugas: [
      'Dengan template string, susun `pesan` menjadi: `Halo Sari, pesanan #1021 berisi 3 item senilai Rp54000 sedang diantar.`',
      'Total (54000) harus dihitung di dalam template string dari `hargaSatuan` dan `jumlahItem`, bukan diketik langsung.'
    ],
    awal: {
      html: `<div class="notif" id="notif"></div>`,
      css: `${UI}
.notif { background: #e8f8ef; border-left: 5px solid #12a35a; padding: 12px; border-radius: 8px; }`,
      js: `const nama = "Sari";
const nomorPesanan = 1021;
const jumlahItem = 3;
const hargaSatuan = 18000;

// TODO: susun pesan dengan template string (backtick dan \${...})
const pesan = "";

document.getElementById("notif").textContent = pesan;`
    },
    solusi: {
      js: `const nama = "Sari";
const nomorPesanan = 1021;
const jumlahItem = 3;
const hargaSatuan = 18000;

const pesan = \`Halo \${nama}, pesanan #\${nomorPesanan} berisi \${jumlahItem} item senilai Rp\${hargaSatuan * jumlahItem} sedang diantar.\`;

document.getElementById("notif").textContent = pesan;`
    },
    cek: [
      ['Notifikasi tampil persis sesuai format.', T => T.text('#notif') === 'Halo Sari, pesanan #1021 berisi 3 item senilai Rp54000 sedang diantar.'],
      ['Total ikut berubah bila harga berubah (dihitung, bukan diketik).', async T => { const f = T.files['index.js']; const src = f.replace(/const hargaSatuan = 18000;/, 'const hargaSatuan = 20000;'); const r = new T.w.Function('document', src.replace(/document\.getElementById\("notif"\)\.textContent = pesan;?/, 'return pesan;')); return /Rp60000/.test(r(T.d)); }]
    ]
  }
};

C['booleans'] = {
  teori: [
    'Boolean adalah tipe data yang hanya memiliki dua nilai: `true` (benar) dan `false` (salah). Boolean dipakai untuk menyimpan keadaan ya/tidak, misalnya apakah pengguna sudah masuk, apakah toko sedang buka, atau apakah formulir sudah valid.',
    'Hasil perbandingan seperti `umur >= 17` atau `stok === 0` juga berupa boolean. Nilai boolean kemudian dipakai oleh `if` untuk memilih tindakan, atau dibalik dengan operator `!` (`!sudahMasuk`).',
    'Nama variabel boolean lazimnya berbentuk pertanyaan atau pernyataan keadaan, misalnya `sudahMasuk`, `isOpen`, atau `adaStok`, sehingga kode terbaca seperti kalimat.'
  ],
  poin: [
    'Hanya dua nilai: `true` dan `false`.',
    'Perbandingan menghasilkan boolean.',
    '`!` membalik nilai boolean.'
  ],
  contoh: {
    ket: 'Variabel `sedangBuka` menentukan teks dan warna status toko. Ubah nilainya menjadi `false`.',
    html: `<p id="status" class="status"></p>`,
    css: `${UI}
.status { padding: 10px 14px; border-radius: 8px; color: white; display: inline-block; }`,
    js: `let sedangBuka = true;

const el = document.getElementById("status");
if (sedangBuka) {
  el.textContent = "Toko sedang buka";
  el.style.background = "#12a35a";
} else {
  el.textContent = "Toko tutup";
  el.style.background = "#d1372b";
}`
  },
  tantangan: {
    judul: 'Tombol masuk dan keluar',
    latar: 'Bilah atas aplikasi forum harus menampilkan tombol "Masuk" bagi tamu dan tombol "Keluar" beserta sapaan bagi pengguna yang sudah masuk. Keadaan ini disimpan dalam satu variabel boolean.',
    tugas: [
      'Buat variabel `sudahMasuk` bernilai `false`.',
      'Ketika tombol diklik, balik nilai `sudahMasuk` (dari `false` menjadi `true`, atau sebaliknya), lalu panggil `perbaruiTampilan()`.',
      'Lengkapi `perbaruiTampilan()`: bila sudah masuk, teks tombol "Keluar" dan sapaan "Halo, Budi!"; bila belum, teks tombol "Masuk" dan sapaan kosong.'
    ],
    awal: {
      html: `<header class="bilah">
  <span id="sapaan"></span>
  <button id="tombol">Masuk</button>
</header>`,
      css: `${UI}
.bilah { display: flex; justify-content: space-between; align-items: center; background: #f1f1f6; padding: 10px; border-radius: 10px; }`,
      js: `// TODO 1: buat variabel boolean sudahMasuk


function perbaruiTampilan() {
  // TODO 3: atur teks tombol dan sapaan berdasarkan sudahMasuk

}

document.getElementById("tombol").addEventListener("click", function () {
  // TODO 2: balik nilai sudahMasuk, lalu perbarui tampilan

});

perbaruiTampilan();`
    },
    solusi: {
      js: `let sudahMasuk = false;

function perbaruiTampilan() {
  if (sudahMasuk) {
    document.getElementById("tombol").textContent = "Keluar";
    document.getElementById("sapaan").textContent = "Halo, Budi!";
  } else {
    document.getElementById("tombol").textContent = "Masuk";
    document.getElementById("sapaan").textContent = "";
  }
}

document.getElementById("tombol").addEventListener("click", function () {
  sudahMasuk = !sudahMasuk;
  perbaruiTampilan();
});

perbaruiTampilan();`
    },
    cek: [
      ['Awalnya tombol "Masuk" tanpa sapaan.', T => T.text('#tombol') === 'Masuk' && T.text('#sapaan') === ''],
      ['Setelah diklik: tombol "Keluar" dan sapaan "Halo, Budi!".', T => { T.click('#tombol'); return T.text('#tombol') === 'Keluar' && T.text('#sapaan') === 'Halo, Budi!'; }],
      ['Diklik sekali lagi: kembali ke keadaan tamu.', T => { T.click('#tombol'); return T.text('#tombol') === 'Masuk' && T.text('#sapaan') === ''; }],
      ['Tidak ada galat di konsol.', noErr]
    ]
  }
};

C['console.log()'] = {
  teori: [
    '`console.log()` menampilkan nilai ke konsol pengembang browser. Fungsi ini tidak memengaruhi tampilan halaman, sehingga menjadi alat utama untuk memeriksa isi variabel dan alur program ketika mencari kesalahan (debugging).',
    'Beberapa nilai dapat dicetak sekaligus dengan memisahkannya dengan koma, misalnya `console.log("Total:", total)`. Memberi label seperti ini memudahkan membedakan baris-baris keluaran. Untuk pesan peringatan dan galat tersedia `console.warn()` dan `console.error()`.',
    'Konsol dapat dibuka di browser melalui Developer Tools (F12 atau Ctrl+Shift+J). Pada latihan di sini, keluaran konsol ditampilkan di bawah pratinjau.'
  ],
  poin: [
    'Pakai label: `console.log("nama:", nilai)`.',
    'Konsol tidak tampil di halaman; hanya untuk pengembang.',
    'Hapus log yang tidak diperlukan sebelum kode dirilis.'
  ],
  contoh: {
    ket: 'Mencetak nilai variabel di setiap langkah perhitungan.',
    html: `<p>Lihat konsol di bawah.</p>`,
    css: UI,
    js: `const harga = 45000;
const diskon = 0.2;
console.log("Harga awal:", harga);

const potongan = harga * diskon;
console.log("Potongan:", potongan);

console.log("Harga akhir:", harga - potongan);
console.warn("Stok tersisa 2 barang");`,
    console: true
  },
  tantangan: {
    judul: 'Lacak perhitungan ongkir',
    latar: 'Pelanggan melapor bahwa total belanja di halaman checkout terasa janggal. Sebelum memperbaikinya, Anda perlu melihat nilai setiap tahap perhitungan di konsol.',
    tugas: [
      'Cetak nilai `subtotal` dengan label "Subtotal:".',
      'Cetak nilai `ongkir` dengan label "Ongkir:".',
      'Cetak nilai `total` dengan label "Total:".',
      'Perhatikan hasilnya: apakah total sudah benar? (Cukup amati; tidak perlu diperbaiki.)'
    ],
    console: true,
    awal: {
      html: `<p>Total yang ditampilkan: Rp<b id="total"></b></p>`,
      css: UI,
      js: `const hargaBarang = [120000, 35000, 45000];
const subtotal = hargaBarang[0] + hargaBarang[1] + hargaBarang[2];
// TODO 1: cetak subtotal dengan label "Subtotal:"

const ongkir = subtotal > 150000 ? 0 : 20000;
// TODO 2: cetak ongkir dengan label "Ongkir:"

const total = subtotal + ongkir;
// TODO 3: cetak total dengan label "Total:"

document.getElementById("total").textContent = total;`
    },
    solusi: {
      js: `const hargaBarang = [120000, 35000, 45000];
const subtotal = hargaBarang[0] + hargaBarang[1] + hargaBarang[2];
console.log("Subtotal:", subtotal);

const ongkir = subtotal > 150000 ? 0 : 20000;
console.log("Ongkir:", ongkir);

const total = subtotal + ongkir;
console.log("Total:", total);

document.getElementById("total").textContent = total;`
    },
    cek: [
      ['Konsol menampilkan "Subtotal: 200000".', T => T.logs().some(l => /subtotal:?\s*200000/i.test(l))],
      ['Konsol menampilkan "Ongkir: 0".', T => T.logs().some(l => /ongkir:?\s*0\b/i.test(l))],
      ['Konsol menampilkan "Total: 200000".', T => T.logs().some(l => /^total:?\s*200000/i.test(l))]
    ]
  }
};

C['if else statements'] = {
  teori: [
    'Pernyataan `if` menjalankan blok kode hanya jika kondisinya bernilai `true`. Blok `else` dijalankan jika kondisinya `false`. Untuk lebih dari dua kemungkinan, gunakan `else if` di antaranya; kondisi diperiksa berurutan dari atas, dan blok pertama yang terpenuhi adalah satu-satunya yang dijalankan.',
    'Bentuk umumnya: `if (kondisi) { ... } else if (kondisiLain) { ... } else { ... }`. Kondisi ditulis di dalam tanda kurung, dan kode yang dijalankan ditulis di dalam kurung kurawal.',
    'Urutan kondisi penting. Pada penilaian berjenjang, misalnya nilai ujian, periksa ambang tertinggi terlebih dahulu agar setiap nilai masuk ke kategori yang tepat.'
  ],
  poin: [
    'Hanya satu cabang yang dijalankan: yang pertama terpenuhi.',
    'Periksa kondisi dari yang paling spesifik/tertinggi.',
    '`else` menangkap semua kasus yang tersisa.'
  ],
  contoh: {
    ket: 'Menentukan predikat nilai ujian. Ubah nilai pada kolom isian lalu klik Cek.',
    html: `<input id="nilai" type="number" value="82">
<button id="cek">Cek</button>
<p id="hasil"></p>`,
    css: UI,
    js: `document.getElementById("cek").addEventListener("click", function () {
  const nilai = Number(document.getElementById("nilai").value);
  let predikat;
  if (nilai >= 85) {
    predikat = "A";
  } else if (nilai >= 70) {
    predikat = "B";
  } else if (nilai >= 55) {
    predikat = "C";
  } else {
    predikat = "Perlu remedial";
  }
  document.getElementById("hasil").textContent = "Predikat: " + predikat;
});`
  },
  tantangan: {
    judul: 'Aturan ongkos kirim',
    latar: 'Toko daring menerapkan aturan ongkir: belanja minimal Rp100.000 gratis ongkir, belanja Rp50.000 sampai di bawah Rp100.000 dikenai Rp10.000, dan di bawah Rp50.000 dikenai Rp20.000. Kasir di halaman checkout harus menampilkan pesan yang sesuai.',
    tugas: [
      'Lengkapi fungsi `hitungOngkir(belanja)` sehingga mengembalikan 0, 10000, atau 20000 sesuai aturan.',
      'Tombol "Hitung" sudah memanggil fungsi tersebut dan menampilkan hasilnya.'
    ],
    awal: {
      html: `<label for="belanja">Total belanja (Rp)</label>
<input id="belanja" type="number" value="75000">
<button id="hitung">Hitung</button>
<p id="hasil"></p>`,
      css: `${UI}
label { display: block; margin-bottom: 4px; }`,
      js: `function hitungOngkir(belanja) {
  // TODO: kembalikan 0 jika belanja >= 100000,
  //       10000 jika belanja >= 50000,
  //       selain itu 20000

}

document.getElementById("hitung").addEventListener("click", function () {
  const belanja = Number(document.getElementById("belanja").value);
  const ongkir = hitungOngkir(belanja);
  document.getElementById("hasil").textContent =
    ongkir === 0 ? "Gratis ongkir!" : "Ongkir: Rp" + ongkir;
});`
    },
    solusi: {
      js: `function hitungOngkir(belanja) {
  if (belanja >= 100000) {
    return 0;
  } else if (belanja >= 50000) {
    return 10000;
  } else {
    return 20000;
  }
}

document.getElementById("hitung").addEventListener("click", function () {
  const belanja = Number(document.getElementById("belanja").value);
  const ongkir = hitungOngkir(belanja);
  document.getElementById("hasil").textContent =
    ongkir === 0 ? "Gratis ongkir!" : "Ongkir: Rp" + ongkir;
});`
    },
    cek: [
      ['Belanja 120000 menampilkan "Gratis ongkir!".', T => { T.type('#belanja', '120000'); T.click('#hitung'); return T.text('#hasil') === 'Gratis ongkir!'; }],
      ['Belanja tepat 100000 juga gratis ongkir.', T => { T.type('#belanja', '100000'); T.click('#hitung'); return T.text('#hasil') === 'Gratis ongkir!'; }],
      ['Belanja 75000 dikenai Rp10000.', T => { T.type('#belanja', '75000'); T.click('#hitung'); return T.text('#hasil') === 'Ongkir: Rp10000'; }],
      ['Belanja 30000 dikenai Rp20000.', T => { T.type('#belanja', '30000'); T.click('#hitung'); return T.text('#hasil') === 'Ongkir: Rp20000'; }]
    ]
  }
};

C['comparison operators'] = {
  teori: [
    'Operator perbandingan membandingkan dua nilai dan menghasilkan boolean. Operatornya adalah `>`, `<`, `>=`, `<=`, `===` (sama dengan, termasuk tipe), dan `!==` (tidak sama dengan, termasuk tipe).',
    'JavaScript juga memiliki `==` dan `!=` yang mengubah tipe sebelum membandingkan, sehingga `"5" == 5` bernilai `true`. Perilaku ini sering menimbulkan kesalahan tersembunyi, sehingga gunakan `===` dan `!==` sebagai kebiasaan.',
    'Hati-hati dengan nilai dari input: `"10" > "9"` bernilai `false` karena teks dibandingkan huruf demi huruf. Ubah ke angka terlebih dahulu dengan `Number()`.'
  ],
  poin: [
    'Gunakan `===` dan `!==`, bukan `==` dan `!=`.',
    '`>=` dan `<=` mencakup nilai batasnya.',
    'Bandingkan angka sebagai angka, bukan teks.'
  ],
  contoh: {
    ket: 'Beberapa perbandingan dan hasilnya di konsol.',
    html: `<p>Lihat konsol.</p>`,
    css: UI,
    js: `console.log(17 >= 17);        // true
console.log(16 > 17);         // false
console.log("5" == 5);        // true (tipe diubah)
console.log("5" === 5);       // false (tipe berbeda)
console.log("10" > "9");      // false (dibandingkan sebagai teks)
console.log(Number("10") > Number("9")); // true`,
    console: true
  },
  tantangan: {
    judul: 'Pemeriksaan usia dan kode promo bioskop',
    latar: 'Situs bioskop menayangkan film berklasifikasi 17+. Selain memeriksa usia penonton, sistem juga memeriksa kode promo yang dimasukkan. Saat ini pemeriksaannya keliru: penonton berusia tepat 17 tahun ditolak, dan kode promo dibandingkan dengan cara yang longgar.',
    tugas: [
      'Perbaiki pemeriksaan usia agar penonton berusia 17 tahun ke atas diizinkan.',
      'Kode promo "HEMAT50" hanya berlaku jika sama persis (huruf besar); gunakan perbandingan ketat.'
    ],
    awal: {
      html: `<input id="usia" type="number" placeholder="Usia">
<input id="kode" placeholder="Kode promo">
<button id="cek">Periksa</button>
<p id="izin"></p>
<p id="promo"></p>`,
      css: UI,
      js: `document.getElementById("cek").addEventListener("click", function () {
  const usia = Number(document.getElementById("usia").value);
  const kode = document.getElementById("kode").value;

  // TODO 1: penonton berusia 17 tahun ke atas harus diizinkan
  if (usia > 17) {
    document.getElementById("izin").textContent = "Boleh menonton";
  } else {
    document.getElementById("izin").textContent = "Belum cukup umur";
  }

  // TODO 2: gunakan perbandingan ketat dengan "HEMAT50"
  if (kode.toUpperCase() == "HEMAT50") {
    document.getElementById("promo").textContent = "Diskon 50% diterapkan";
  } else {
    document.getElementById("promo").textContent = "Tanpa promo";
  }
});`
    },
    solusi: {
      js: `document.getElementById("cek").addEventListener("click", function () {
  const usia = Number(document.getElementById("usia").value);
  const kode = document.getElementById("kode").value;

  if (usia >= 17) {
    document.getElementById("izin").textContent = "Boleh menonton";
  } else {
    document.getElementById("izin").textContent = "Belum cukup umur";
  }

  if (kode === "HEMAT50") {
    document.getElementById("promo").textContent = "Diskon 50% diterapkan";
  } else {
    document.getElementById("promo").textContent = "Tanpa promo";
  }
});`
    },
    cek: [
      ['Usia 17 diizinkan.', T => { T.type('#usia', '17'); T.click('#cek'); return T.text('#izin') === 'Boleh menonton'; }],
      ['Usia 16 ditolak.', T => { T.type('#usia', '16'); T.click('#cek'); return T.text('#izin') === 'Belum cukup umur'; }],
      ['Kode "HEMAT50" diterima.', T => { T.type('#kode', 'HEMAT50'); T.click('#cek'); return T.text('#promo') === 'Diskon 50% diterapkan'; }],
      ['Kode "hemat50" (huruf kecil) ditolak.', T => { T.type('#kode', 'hemat50'); T.click('#cek'); return T.text('#promo') === 'Tanpa promo'; }]
    ]
  }
};

C['logical operators'] = {
  teori: [
    'Operator logika menggabungkan beberapa kondisi. `&&` (dan) bernilai `true` hanya jika kedua sisi `true`. `||` (atau) bernilai `true` jika salah satu sisi `true`. `!` (bukan) membalik nilai boolean.',
    'Kombinasi operator ini memungkinkan aturan yang lebih lengkap dalam satu kondisi, misalnya `email !== "" && sandi.length >= 8` untuk validasi formulir, atau `peran === "admin" || peran === "pemilik"` untuk hak akses.',
    'Gunakan tanda kurung untuk memperjelas urutan ketika menggabungkan `&&` dan `||`, misalnya `(a || b) && c`, karena `&&` dievaluasi lebih dahulu daripada `||`.'
  ],
  poin: [
    '`&&`: semua harus benar. `||`: cukup salah satu.',
    '`!` membalik nilai.',
    'Gunakan tanda kurung saat mencampur `&&` dan `||`.'
  ],
  contoh: {
    ket: 'Diskon hanya diberikan jika pelanggan adalah anggota dan belanja minimal Rp100.000, atau jika ia memiliki voucher.',
    html: `<p>Lihat konsol.</p>`,
    css: UI,
    js: `function dapatDiskon(anggota, belanja, punyaVoucher) {
  return (anggota && belanja >= 100000) || punyaVoucher;
}

console.log(dapatDiskon(true, 150000, false));  // true
console.log(dapatDiskon(true, 50000, false));   // false
console.log(dapatDiskon(false, 20000, true));   // true
console.log(!dapatDiskon(false, 0, false));     // true`,
    console: true
  },
  tantangan: {
    judul: 'Tombol daftar yang aktif bila data lengkap',
    latar: 'Formulir pendaftaran harus mencegah pengguna menekan "Daftar" sebelum data memenuhi syarat: email tidak kosong, kata sandi minimal 8 karakter, dan kotak persetujuan dicentang.',
    tugas: [
      'Lengkapi fungsi `periksa()` sehingga variabel `valid` bernilai `true` hanya jika ketiga syarat terpenuhi.',
      'Fungsi ini sudah dipanggil setiap kali pengguna mengetik atau mencentang.'
    ],
    awal: {
      html: `<input id="email" placeholder="Email">
<input id="sandi" type="password" placeholder="Kata sandi">
<label><input id="setuju" type="checkbox"> Saya menyetujui ketentuan</label>
<button id="daftar" disabled>Daftar</button>`,
      css: `${UI}
input, label { display: block; margin-bottom: 8px; }
button:disabled { background: #b8bccb; cursor: not-allowed; }`,
      js: `function periksa() {
  const email = document.getElementById("email").value;
  const sandi = document.getElementById("sandi").value;
  const setuju = document.getElementById("setuju").checked;

  // TODO: valid hanya jika email tidak kosong DAN sandi minimal 8 karakter DAN setuju dicentang
  const valid = false;

  document.getElementById("daftar").disabled = !valid;
}

document.getElementById("email").addEventListener("input", periksa);
document.getElementById("sandi").addEventListener("input", periksa);
document.getElementById("setuju").addEventListener("change", periksa);`
    },
    solusi: {
      js: `function periksa() {
  const email = document.getElementById("email").value;
  const sandi = document.getElementById("sandi").value;
  const setuju = document.getElementById("setuju").checked;

  const valid = email !== "" && sandi.length >= 8 && setuju;

  document.getElementById("daftar").disabled = !valid;
}

document.getElementById("email").addEventListener("input", periksa);
document.getElementById("sandi").addEventListener("input", periksa);
document.getElementById("setuju").addEventListener("change", periksa);`
    },
    cek: [
      ['Semua syarat terpenuhi: tombol aktif.', T => { T.type('#email', 'a@b.id'); T.type('#sandi', 'rahasia123'); if (!T.$('#setuju').checked) T.click('#setuju'); return !T.$('#daftar').disabled; }],
      ['Sandi kurang dari 8 karakter: tombol nonaktif.', T => { T.type('#sandi', 'pendek'); const ok = T.$('#daftar').disabled; T.type('#sandi', 'rahasia123'); return ok; }],
      ['Email kosong: tombol nonaktif.', T => { T.type('#email', ''); const ok = T.$('#daftar').disabled; T.type('#email', 'a@b.id'); return ok; }],
      ['Persetujuan tidak dicentang: tombol nonaktif.', T => { T.click('#setuju'); return !T.$('#setuju').checked && T.$('#daftar').disabled; }]
    ]
  }
};

C['for loops'] = {
  teori: [
    'Perulangan `for` menjalankan blok kode berulang kali. Bentuknya `for (let i = 0; i < 5; i++) { ... }`, yang terdiri atas tiga bagian: inisialisasi (`let i = 0`), kondisi yang diperiksa sebelum setiap putaran (`i < 5`), dan langkah setelah setiap putaran (`i++`).',
    'Variabel penghitung `i` dapat dipakai di dalam blok, misalnya untuk membuat nomor urut atau mengakses elemen array (`daftar[i]`). Untuk menelusuri seluruh array, kondisi yang lazim adalah `i < daftar.length`.',
    'Pastikan kondisi suatu saat bernilai `false`. Jika tidak, perulangan tidak akan berhenti dan halaman membeku.'
  ],
  poin: [
    'Tiga bagian: awal; kondisi; langkah.',
    '`i < daftar.length` untuk menelusuri array dari indeks 0.',
    'Kondisi harus dapat menjadi `false` agar perulangan berhenti.'
  ],
  contoh: {
    ket: 'Membuat tabel perkalian 7 dengan perulangan.',
    html: `<ul id="tabel"></ul>`,
    css: UI,
    js: `const tabel = document.getElementById("tabel");

for (let i = 1; i <= 5; i++) {
  tabel.innerHTML += "<li>7 × " + i + " = " + (7 * i) + "</li>";
}`
  },
  tantangan: {
    judul: 'Denah kursi bioskop',
    latar: 'Aplikasi pemesanan tiket membutuhkan satu baris kursi dengan label A1 sampai A10. Menulis sepuluh tombol secara manual di HTML tidak praktis, karena jumlah kursi berbeda di setiap studio.',
    tugas: [
      'Dengan perulangan `for`, buat tombol kursi bernomor A1 sampai A10 di dalam `#kursi`.',
      'Setiap tombol diberi kelas `kursi`.'
    ],
    awal: {
      html: `<div class="layar">LAYAR</div>
<div id="kursi"></div>`,
      css: `${UI}
.layar { background: #ddd; text-align: center; padding: 4px; margin-bottom: 12px; border-radius: 4px; }
#kursi { display: flex; flex-wrap: wrap; gap: 6px; }
.kursi { width: 44px; padding: 8px 0; background: #7a4dff; }`,
      js: `const wadah = document.getElementById("kursi");
const jumlahKursi = 10;

// TODO: ulangi dari 1 sampai jumlahKursi dan tambahkan tombol
//       <button class="kursi">A1</button>, <button class="kursi">A2</button>, dan seterusnya ke dalam wadah
`
    },
    solusi: {
      js: `const wadah = document.getElementById("kursi");
const jumlahKursi = 10;

for (let i = 1; i <= jumlahKursi; i++) {
  wadah.innerHTML += \`<button class="kursi">A\${i}</button>\`;
}`
    },
    cek: [
      ['Terdapat 10 tombol kursi.', T => T.$$('#kursi button.kursi').length === 10],
      ['Labelnya berurutan A1 sampai A10.', T => T.$$('#kursi .kursi').map(b => b.textContent.trim()).join(',') === 'A1,A2,A3,A4,A5,A6,A7,A8,A9,A10']
    ]
  }
};

C['for of'] = {
  teori: [
    'Perulangan `for...of` menelusuri setiap nilai dalam sebuah kumpulan, seperti array atau string, tanpa perlu mengelola indeks. Bentuknya `for (const item of daftar) { ... }`: pada setiap putaran, `item` berisi satu nilai berikutnya.',
    'Dibandingkan `for` klasik, `for...of` lebih ringkas dan lebih kecil kemungkinannya salah indeks. Gunakan `for` klasik bila memerlukan nomor indeks, melompati elemen, atau menelusuri dari belakang.',
    'Variabel di dalam `for...of` dapat dideklarasikan dengan `const`, karena setiap putaran membuat variabel baru.'
  ],
  poin: [
    '`for (const x of daftar)` memberikan nilai satu per satu.',
    'Tidak perlu indeks atau `.length`.',
    'Pakai `for` klasik bila indeks dibutuhkan.'
  ],
  contoh: {
    ket: 'Menampilkan daftar tugas dan menjumlahkan durasinya.',
    html: `<ul id="tugas"></ul>
<p id="total"></p>`,
    css: UI,
    js: `const durasi = [25, 40, 15];
const namaTugas = ["Membaca", "Ngoding", "Istirahat"];

for (const nama of namaTugas) {
  document.getElementById("tugas").innerHTML += "<li>" + nama + "</li>";
}

let total = 0;
for (const menit of durasi) {
  total += menit;
}
document.getElementById("total").textContent = "Total " + total + " menit";`
  },
  tantangan: {
    judul: 'Struk belanja minimarket',
    latar: 'Mesin kasir menerima daftar harga barang yang dipindai. Struk harus menampilkan setiap harga sebagai butir daftar dan total di bagian bawah.',
    tugas: [
      'Dengan `for...of`, tambahkan setiap harga sebagai `<li>` ke `#daftar`.',
      'Dalam perulangan yang sama (atau terpisah), jumlahkan semua harga ke `total`.',
      'Tampilkan total di `#total`.'
    ],
    awal: {
      html: `<div class="struk">
  <ul id="daftar"></ul>
  <p>Total: Rp<b id="total">0</b></p>
</div>`,
      css: `${UI}
.struk { font-family: "Courier New", monospace; border: 2px dashed #999; padding: 4px 14px; width: 220px; }`,
      js: `const harga = [12500, 4000, 23000, 8500];
let total = 0;

// TODO: telusuri harga dengan for...of, tambahkan <li> ke #daftar dan jumlahkan ke total


// TODO: tampilkan total di #total
`
    },
    solusi: {
      js: `const harga = [12500, 4000, 23000, 8500];
let total = 0;

for (const h of harga) {
  document.getElementById("daftar").innerHTML += "<li>Rp" + h + "</li>";
  total += h;
}

document.getElementById("total").textContent = total;`
    },
    cek: [
      ['Struk berisi 4 butir harga.', T => T.$$('#daftar li').length === 4],
      ['Setiap harga tampil sesuai urutan.', T => { const t = T.$$('#daftar li').map(l => l.textContent.replace(/\D/g, '')); return t.join(',') === '12500,4000,23000,8500'; }],
      ['Total tampil 48000.', T => T.num('#total') === 48000]
    ]
  }
};

C['functions'] = {
  teori: [
    'Fungsi adalah blok kode yang diberi nama dan dapat dijalankan berulang kali. Fungsi didefinisikan dengan `function namaFungsi() { ... }` dan dijalankan (dipanggil) dengan menulis namanya diikuti tanda kurung: `namaFungsi()`.',
    'Fungsi membantu menghindari pengulangan kode dan memberi nama pada sebuah tindakan, sehingga kode lebih mudah dibaca. Jika tindakan yang sama perlu diubah, cukup satu tempat yang disunting.',
    'Fungsi juga dapat diberikan kepada `addEventListener` agar dijalankan ketika sebuah peristiwa terjadi. Perhatikan bahwa yang diberikan adalah nama fungsinya (`simpan`), bukan hasil pemanggilannya (`simpan()`).'
  ],
  poin: [
    'Definisi: `function nama() { ... }`; panggil: `nama()`.',
    'Satu fungsi untuk satu tindakan yang jelas.',
    'Berikan `nama` tanpa kurung kepada `addEventListener`.'
  ],
  contoh: {
    ket: 'Fungsi `tampilkanWaktu` dipanggil sekali saat halaman dimuat dan setiap kali tombol diklik.',
    html: `<p id="waktu"></p>
<button id="perbarui">Perbarui</button>`,
    css: UI,
    js: `function tampilkanWaktu() {
  const sekarang = new Date();
  document.getElementById("waktu").textContent =
    "Diperbarui pukul " + sekarang.toLocaleTimeString("id-ID");
}

tampilkanWaktu();
document.getElementById("perbarui").addEventListener("click", tampilkanWaktu);`
  },
  tantangan: {
    judul: 'Penghitung penumpang dengan fungsi',
    latar: 'Kondektur kereta mencatat penumpang yang naik di setiap stasiun. Aplikasi memiliki tombol "Naik" untuk menambah hitungan dan tombol "Simpan" untuk mencatat jumlah di stasiun tersebut ke riwayat, lalu mengatur ulang hitungan ke 0.',
    tugas: [
      'Buat fungsi `naik()` yang menambah `hitungan` sebesar 1 dan memperbarui `#hitungan`.',
      'Buat fungsi `simpan()` yang menambahkan hitungan ke `#riwayat` (format "3 - "), lalu mengatur hitungan kembali ke 0 dan memperbarui tampilan.',
      'Pasang kedua fungsi pada tombol masing-masing.'
    ],
    awal: {
      html: `<h2 id="hitungan">0</h2>
<button id="naik">Naik</button>
<button id="simpan">Simpan</button>
<p>Riwayat: <span id="riwayat"></span></p>`,
      css: `${UI}
h2 { font-size: 44px; margin: 0 0 8px; }
#simpan { background: #12a35a; }`,
      js: `let hitungan = 0;

// TODO 1: fungsi naik()


// TODO 2: fungsi simpan()


// TODO 3: pasang fungsi pada tombol #naik dan #simpan
`
    },
    solusi: {
      js: `let hitungan = 0;

function naik() {
  hitungan += 1;
  document.getElementById("hitungan").textContent = hitungan;
}

function simpan() {
  document.getElementById("riwayat").textContent += hitungan + " - ";
  hitungan = 0;
  document.getElementById("hitungan").textContent = hitungan;
}

document.getElementById("naik").addEventListener("click", naik);
document.getElementById("simpan").addEventListener("click", simpan);`
    },
    cek: [
      ['Tiga klik "Naik" menampilkan 3.', T => { for (let i = 0; i < 3; i++) T.click('#naik'); return T.text('#hitungan') === '3'; }],
      ['"Simpan" mencatat 3 ke riwayat dan mengatur ulang ke 0.', T => { T.click('#simpan'); return /^3\s*-/.test(T.text('#riwayat')) && T.text('#hitungan') === '0'; }],
      ['Riwayat bertambah pada penyimpanan berikutnya.', T => { T.click('#naik'); T.click('#naik'); T.click('#simpan'); return /^3\s*-\s*2\s*-/.test(T.text('#riwayat')); }]
    ]
  }
};

C['function parameters'] = {
  teori: [
    'Parameter adalah variabel yang dicantumkan di dalam tanda kurung definisi fungsi, misalnya `function sapa(nama, waktu)`. Ketika fungsi dipanggil, nilai yang diberikan, yang disebut argumen, mengisi parameter sesuai urutannya: `sapa("Rina", "pagi")`.',
    'Dengan parameter, satu fungsi dapat bekerja untuk banyak data. Fungsi `formatRupiah(angka)` misalnya dapat memformat harga apa pun, alih-alih menulis kode format berulang-ulang.',
    'Parameter hanya dikenal di dalam fungsinya. Parameter yang tidak diberi argumen bernilai `undefined`, kecuali diberi nilai bawaan seperti `function sapa(nama = "Tamu")`.'
  ],
  poin: [
    'Parameter = nama di definisi; argumen = nilai saat memanggil.',
    'Argumen dipasangkan berdasarkan urutan.',
    'Nilai bawaan: `function f(x = 0)`.'
  ],
  contoh: {
    ket: 'Fungsi `sapa` dipanggil tiga kali dengan argumen berbeda.',
    html: `<ul id="daftar"></ul>`,
    css: UI,
    js: `function sapa(nama, waktu = "siang") {
  document.getElementById("daftar").innerHTML +=
    "<li>Selamat " + waktu + ", " + nama + "!</li>";
}

sapa("Rina", "pagi");
sapa("Dimas", "malam");
sapa("Sari");`
  },
  tantangan: {
    judul: 'Format harga Rupiah',
    latar: 'Katalog produk menampilkan harga sebagai angka mentah seperti 1250000, sehingga sulit dibaca. Tim meminta satu fungsi yang memformat angka apa pun menjadi teks Rupiah dengan pemisah ribuan, misalnya "Rp1.250.000".',
    tugas: [
      'Lengkapi fungsi `formatRupiah(angka)` agar mengembalikan teks "Rp" diikuti angka berpemisah ribuan titik.',
      'Petunjuk: `angka.toLocaleString("id-ID")` menghasilkan `1.250.000`.',
      'Kode yang memakai fungsi tersebut sudah disiapkan.'
    ],
    awal: {
      html: `<ul class="katalog">
  <li>Kopi susu <b class="harga" data-harga="18000"></b></li>
  <li>Kemeja flanel <b class="harga" data-harga="125500"></b></li>
  <li>Sepeda lipat <b class="harga" data-harga="1250000"></b></li>
</ul>`,
      css: `${UI}
.katalog li { margin-bottom: 6px; }
.harga { color: #d1372b; }`,
      js: `function formatRupiah(angka) {
  // TODO: kembalikan teks seperti "Rp1.250.000"

}

for (const el of document.querySelectorAll(".harga")) {
  el.textContent = formatRupiah(Number(el.dataset.harga));
}`
    },
    solusi: {
      js: `function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

for (const el of document.querySelectorAll(".harga")) {
  el.textContent = formatRupiah(Number(el.dataset.harga));
}`
    },
    cek: [
      ['Kopi susu tampil "Rp18.000".', T => T.$$('.harga')[0].textContent.trim() === 'Rp18.000'],
      ['Kemeja tampil "Rp125.500".', T => T.$$('.harga')[1].textContent.trim() === 'Rp125.500'],
      ['Sepeda tampil "Rp1.250.000".', T => T.$$('.harga')[2].textContent.trim() === 'Rp1.250.000'],
      ['Fungsi bekerja untuk angka lain: formatRupiah(5000) → "Rp5.000".', T => typeof T.w.formatRupiah === 'function' && T.w.formatRupiah(5000) === 'Rp5.000']
    ]
  }
};

C['return statements'] = {
  teori: [
    'Pernyataan `return` mengakhiri fungsi dan mengirimkan sebuah nilai kembali ke tempat fungsi tersebut dipanggil. Nilai itu dapat disimpan ke variabel, dipakai dalam perhitungan, atau diberikan ke fungsi lain: `const total = hitungTotal(harga, jumlah);`.',
    'Fungsi tanpa `return` mengembalikan `undefined`. Kesalahan yang umum adalah menampilkan hasil dengan `console.log` di dalam fungsi, lalu mengira nilainya dapat dipakai di luar. Mencetak dan mengembalikan adalah dua hal yang berbeda.',
    'Kode setelah `return` di dalam blok yang sama tidak akan dijalankan. Hal ini dimanfaatkan untuk keluar lebih awal, misalnya `if (harga <= 0) return 0;`.'
  ],
  poin: [
    '`return nilai;` mengirim hasil ke pemanggil.',
    'Tanpa `return`, hasilnya `undefined`.',
    'Kode sesudah `return` tidak dijalankan.'
  ],
  contoh: {
    ket: 'Fungsi `luasPersegiPanjang` mengembalikan nilai yang kemudian dipakai untuk menghitung biaya keramik.',
    html: `<p id="hasil"></p>`,
    css: UI,
    js: `function luasPersegiPanjang(panjang, lebar) {
  return panjang * lebar;
}

const luasKamar = luasPersegiPanjang(4, 3);
const biaya = luasKamar * 85000;

document.getElementById("hasil").textContent =
  "Luas " + luasKamar + " m², biaya keramik Rp" + biaya;`
  },
  tantangan: {
    judul: 'Kalkulator harga setelah diskon',
    latar: 'Halaman flash sale menampilkan harga awal dan persen diskon setiap produk. Harga akhir harus dihitung oleh satu fungsi yang mengembalikan nilainya, karena nilai tersebut juga dipakai untuk menghitung total hemat.',
    tugas: [
      'Lengkapi `hargaSetelahDiskon(harga, persen)` agar mengembalikan harga akhir, misalnya (200000, 25) → 150000.',
      'Lengkapi `hemat(harga, persen)` agar mengembalikan selisih harga awal dan harga akhir, dengan memanggil `hargaSetelahDiskon`.'
    ],
    awal: {
      html: `<div class="produk">
  <p>Jaket hujan · Rp200.000 · diskon 25%</p>
  <p>Harga akhir: Rp<b id="akhir"></b></p>
  <p>Anda hemat: Rp<b id="hemat"></b></p>
</div>`,
      css: `${UI}
.produk { background: #fff1ef; border-radius: 12px; padding: 4px 14px; }`,
      js: `function hargaSetelahDiskon(harga, persen) {
  // TODO 1: kembalikan harga setelah dipotong persen

}

function hemat(harga, persen) {
  // TODO 2: kembalikan selisih harga dengan hargaSetelahDiskon(...)

}

document.getElementById("akhir").textContent = hargaSetelahDiskon(200000, 25);
document.getElementById("hemat").textContent = hemat(200000, 25);`
    },
    solusi: {
      js: `function hargaSetelahDiskon(harga, persen) {
  return harga - harga * persen / 100;
}

function hemat(harga, persen) {
  return harga - hargaSetelahDiskon(harga, persen);
}

document.getElementById("akhir").textContent = hargaSetelahDiskon(200000, 25);
document.getElementById("hemat").textContent = hemat(200000, 25);`
    },
    cek: [
      ['Harga akhir tampil 150000.', T => T.num('#akhir') === 150000],
      ['Hemat tampil 50000.', T => T.num('#hemat') === 50000],
      ['Fungsi mengembalikan nilai untuk data lain: (80000, 10) → 72000.', T => T.w.hargaSetelahDiskon && T.w.hargaSetelahDiskon(80000, 10) === 72000],
      ['hemat(80000, 10) → 8000.', T => T.w.hemat && T.w.hemat(80000, 10) === 8000]
    ]
  }
};

C['NOT operator (!)'] = {
  teori: [
    'Operator `!` (dibaca "bukan" atau NOT) membalik nilai boolean: `!true` menghasilkan `false`, dan `!false` menghasilkan `true`. Operator ini ditulis tepat di depan nilai atau ekspresi yang ingin dibalik, misalnya `!sudahLogin` dibaca "belum login".',
    'Bila diberikan pada nilai yang bukan boolean, `!` lebih dahulu mengubah nilai itu menjadi boolean, lalu membaliknya. Nilai yang dianggap salah (falsy) hanya enam: `false`, `0`, `""` (string kosong), `null`, `undefined`, dan `NaN`; semua nilai lain dianggap benar (truthy), termasuk `"0"`, `" "`, `[]`, dan `{}`. Karena itu `!""` menghasilkan `true` dan `!"halo"` menghasilkan `false`. Dua tanda seru `!!nilai` membalik dua kali, sehingga hasilnya adalah nilai boolean asli dari sebuah nilai (sama dengan `Boolean(nilai)`).',
    'Pola yang sering dipakai: mengganti keadaan bolak-balik dengan `terbuka = !terbuka`; memeriksa input kosong dengan `if (!teks)`; memeriksa sesuatu yang belum ada dengan `if (!daftar.includes(x))`; dan menghentikan fungsi lebih awal dengan `if (!pengguna) return;`. Perhatikan urutan operasi: `!` dikerjakan lebih dahulu daripada perbandingan, sehingga `!a === b` berarti `(!a) === b`. Bila yang dimaksud "a tidak sama dengan b", tulis `a !== b` atau `!(a === b)`.'
  ],
  poin: [
    '`!true` → `false`, `!false` → `true`.',
    'Falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Selain itu truthy, jadi `!"teks"` → `false`.',
    'Pola: `x = !x`, `if (!teks)`, `if (!arr.includes(v))`, `!!nilai` → boolean.',
    '`!a === b` = `(!a) === b`; gunakan `!==` atau `!( … )`.'
  ],
  contoh: {
    ket: 'Tombol suara yang bolak-balik dengan `bisu = !bisu`, serta tabel hasil `!` dan `!!` pada berbagai nilai. Klik tombolnya, lalu ubah nilai di daftar dan perhatikan tabelnya.',
    html: `<button id="suara">🔊 Suara menyala</button>
<table>
  <thead><tr><th>nilai</th><th>!nilai</th><th>!!nilai</th></tr></thead>
  <tbody id="tabel"></tbody>
</table>`,
    css: `${UI}
table { border-collapse: collapse; margin-top: 12px; font-family: monospace; font-size: 14px; }
th, td { border: 1px solid #d5d8e3; padding: 4px 10px; text-align: left; }
th { background: #f2f4fa; }
.t { color: #13804b; font-weight: bold; }
.f { color: #c4372d; font-weight: bold; }`,
    js: `let bisu = false;

document.getElementById("suara").addEventListener("click", () => {
  bisu = !bisu;
  document.getElementById("suara").textContent = bisu ? "🔇 Suara mati" : "🔊 Suara menyala";
  console.log("bisu =", bisu, "| !bisu =", !bisu);
});

const nilai = [true, false, 0, 1, "", "halo", "0", null, undefined, []];

nilai.forEach((v) => {
  const tr = document.createElement("tr");
  [JSON.stringify(v) ?? "undefined", !v, !!v].forEach((isi, i) => {
    const td = document.createElement("td");
    td.textContent = String(isi);
    if (i > 0) td.className = isi ? "t" : "f";
    tr.append(td);
  });
  document.getElementById("tabel").append(tr);
});`,
    console: true
  },
  tantangan: {
    judul: 'Catatan cepat dengan validasi',
    latar: 'Aplikasi catatan cepat sering menerima catatan kosong dan catatan ganda, dan daftar yang panjang mengganggu saat pengguna ingin fokus. Tim ingin menambahkan tombol untuk menyembunyikan daftar serta validasi sebelum catatan disimpan.',
    tugas: [
      'Saat tombol `#toggle` diklik, balik nilai `tampil` dengan operator `!`, sembunyikan atau tampilkan `#daftar`, dan ubah teks tombol menjadi "Tampilkan" atau "Sembunyikan".',
      'Saat "Simpan" diklik dengan input kosong (atau hanya spasi), tampilkan "Catatan tidak boleh kosong." di `#pesan` dan jangan menyimpan apa pun.',
      'Jika catatan belum ada di array (`!catatan.includes(...)`), tambahkan, tampilkan ulang daftar, kosongkan input, dan bersihkan `#pesan`. Jika sudah ada, tampilkan "Catatan sudah ada."'
    ],
    awal: {
      html: `<h3>Catatan Cepat</h3>
<button id="toggle">Sembunyikan</button>
<ul id="daftar"></ul>
<div class="baris">
  <input id="isi" placeholder="Tulis catatan">
  <button id="simpan">Simpan</button>
</div>
<p id="pesan"></p>`,
      css: `${UI}
#toggle { background: #eef1f8; color: #1f2330; }
#daftar { background: #fffbea; border-radius: 8px; padding: 8px 8px 8px 28px; }
.baris { display: flex; gap: 6px; }
.baris input { flex: 1; }
#pesan { color: #c4372d; font-weight: bold; min-height: 1.2em; }`,
      js: `const catatan = ["Ulang materi DOM", "Latihan forEach"];
let tampil = true;

const daftar = document.getElementById("daftar");
const input = document.getElementById("isi");
const pesan = document.getElementById("pesan");
const toggle = document.getElementById("toggle");

function render() {
  daftar.innerHTML = "";
  catatan.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = c;
    daftar.append(li);
  });
}
render();

toggle.addEventListener("click", () => {
  // TODO 1: balik nilai tampil dengan operator !, lalu atur daftar.hidden
  //         dan ganti teks tombol ("Sembunyikan" / "Tampilkan")

});

document.getElementById("simpan").addEventListener("click", () => {
  const teks = input.value.trim();

  // TODO 2: jika teks kosong (gunakan !), tampilkan pesan galat lalu hentikan dengan return


  // TODO 3: jika catatan belum berisi teks (gunakan ! dan includes), tambahkan lalu render;
  //         jika sudah ada, tampilkan "Catatan sudah ada."

});`
    },
    solusi: {
      js: `const catatan = ["Ulang materi DOM", "Latihan forEach"];
let tampil = true;

const daftar = document.getElementById("daftar");
const input = document.getElementById("isi");
const pesan = document.getElementById("pesan");
const toggle = document.getElementById("toggle");

function render() {
  daftar.innerHTML = "";
  catatan.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = c;
    daftar.append(li);
  });
}
render();

toggle.addEventListener("click", () => {
  tampil = !tampil;
  daftar.hidden = !tampil;
  toggle.textContent = tampil ? "Sembunyikan" : "Tampilkan";
});

document.getElementById("simpan").addEventListener("click", () => {
  const teks = input.value.trim();

  if (!teks) {
    pesan.textContent = "Catatan tidak boleh kosong.";
    return;
  }

  if (!catatan.includes(teks)) {
    catatan.push(teks);
    render();
    input.value = "";
    pesan.textContent = "";
  } else {
    pesan.textContent = "Catatan sudah ada.";
  }
});`
    },
    cek: [
      ['Tombol toggle menyembunyikan dan menampilkan daftar, dengan teks yang bergantian.', T => {
        const vis = () => { const d = T.$('#daftar'); return !!d && d.getClientRects().length > 0 && T.css(d, 'visibility') !== 'hidden'; };
        if (!vis()) return false;
        T.click('#toggle'); const a = !vis() && /^tampilkan$/i.test(T.text('#toggle'));
        T.click('#toggle'); const b = vis() && /^sembunyikan$/i.test(T.text('#toggle'));
        return a && b;
      }],
      ['Input kosong atau berisi spasi tidak disimpan dan memunculkan pesan galat.', T => {
        const n = T.$$('#daftar li').length;
        T.type('#isi', '   '); T.click('#simpan');
        return T.$$('#daftar li').length === n && /tidak boleh kosong/i.test(T.text('#pesan'));
      }],
      ['Catatan baru ditambahkan, input dikosongkan, dan pesan dibersihkan.', T => {
        T.type('#isi', ''); T.click('#simpan');
        const n = T.$$('#daftar li').length;
        T.type('#isi', 'Belajar operator !'); T.click('#simpan');
        const l = T.$$('#daftar li');
        return l.length === n + 1 && /Belajar operator !/.test(l[l.length - 1].textContent) && T.$('#isi').value === '' && T.text('#pesan') === '';
      }],
      ['Catatan yang sudah ada tidak ditambahkan lagi dan memunculkan "Catatan sudah ada."', T => {
        const n = T.$$('#daftar li').length;
        T.type('#isi', 'Ulang materi DOM'); T.click('#simpan');
        return n > 0 && T.$$('#daftar li').length === n && /sudah ada/i.test(T.text('#pesan'));
      }],
      ['Kode memakai operator `!`.', T => /![^=]/.test(T.files['index.js'].replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/(["'`])(?:\\.|(?!\1).)*\1/g, '""'))]
    ]
  }
};
})();
