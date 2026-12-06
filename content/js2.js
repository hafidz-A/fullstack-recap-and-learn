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
input, select {
  padding: 8px;
  border: 1px solid #aab;
  border-radius: 6px;
  font-size: 15px;
}`;
const noErr = T => T.errors().length === 0;

C['arrays'] = {
  teori: [
    'Array adalah kumpulan nilai berurutan yang disimpan dalam satu variabel, ditulis di antara kurung siku: `const lagu = ["Bento", "Laskar Pelangi"];`. Setiap elemen memiliki indeks yang dimulai dari 0, sehingga `lagu[0]` adalah elemen pertama.',
    'Properti `length` memberikan jumlah elemen, dan elemen terakhir dapat diambil dengan `lagu[lagu.length - 1]`. Metode `push()` menambah elemen di akhir, `pop()` menghapus elemen terakhir, `unshift()` menambah di awal, dan `shift()` menghapus elemen pertama.',
    'Array yang dideklarasikan dengan `const` tetap dapat diubah isinya dengan metode tersebut, karena yang dikunci hanyalah penugasan ulang variabelnya.'
  ],
  poin: [
    'Indeks dimulai dari 0; elemen terakhir di `length - 1`.',
    '`push()` menambah di akhir, `pop()` menghapus dari akhir.',
    'Isi array `const` tetap dapat diubah.'
  ],
  contoh: {
    ket: 'Antrean pelanggan: `push` menambah ke belakang antrean, `shift` melayani yang paling depan.',
    html: `<p id="antrean"></p>
<button id="datang">Pelanggan datang</button>
<button id="layani">Layani</button>`,
    css: UI,
    js: `const antrean = ["Ani", "Budi"];
let nomor = 3;

function tampilkan() {
  document.getElementById("antrean").textContent =
    "Antrean (" + antrean.length + "): " + antrean.join(", ");
}

document.getElementById("datang").addEventListener("click", function () {
  antrean.push("Pelanggan " + nomor);
  nomor++;
  tampilkan();
});

document.getElementById("layani").addEventListener("click", function () {
  const dilayani = antrean.shift();
  console.log("Melayani:", dilayani);
  tampilkan();
});

tampilkan();`,
    console: true
  },
  tantangan: {
    judul: 'Daftar putar musik',
    latar: 'Aplikasi musik sederhana menyimpan daftar putar dalam array. Pengguna dapat menambahkan judul lagu dari kolom isian, dan aplikasi menampilkan jumlah lagu serta lagu yang terakhir ditambahkan.',
    tugas: [
      'Saat tombol "Tambah" diklik, masukkan isi kolom ke akhir array `playlist`.',
      'Perbarui `#jumlah` dengan banyaknya lagu dan `#terakhir` dengan lagu terakhir di array.',
      'Kosongkan kolom isian setelah lagu ditambahkan.'
    ],
    awal: {
      html: `<input id="judul" placeholder="Judul lagu">
<button id="tambah">Tambah</button>
<p>Jumlah lagu: <b id="jumlah">2</b></p>
<p>Terakhir ditambahkan: <b id="terakhir">Hati-Hati di Jalan</b></p>`,
      css: UI,
      js: `const playlist = ["Sesuatu di Jogja", "Hati-Hati di Jalan"];

document.getElementById("tambah").addEventListener("click", function () {
  const judul = document.getElementById("judul").value;

  // TODO 1: tambahkan judul ke akhir playlist

  // TODO 2: tampilkan jumlah lagu dan lagu terakhir

  // TODO 3: kosongkan kolom isian

});`
    },
    solusi: {
      js: `const playlist = ["Sesuatu di Jogja", "Hati-Hati di Jalan"];

document.getElementById("tambah").addEventListener("click", function () {
  const judul = document.getElementById("judul").value;

  playlist.push(judul);

  document.getElementById("jumlah").textContent = playlist.length;
  document.getElementById("terakhir").textContent = playlist[playlist.length - 1];

  document.getElementById("judul").value = "";
});`
    },
    cek: [
      ['Menambah "Pelangi" menampilkan jumlah 3.', T => { T.type('#judul', 'Pelangi'); T.click('#tambah'); return T.text('#jumlah') === '3'; }],
      ['Lagu terakhir menampilkan "Pelangi".', T => T.text('#terakhir') === 'Pelangi'],
      ['Kolom isian dikosongkan.', T => T.$('#judul').value === ''],
      ['Menambah lagu kedua: jumlah 4 dan lagu terakhir ikut berganti.', T => { T.type('#judul', 'Kopi Dangdut'); T.click('#tambah'); return T.text('#jumlah') === '4' && T.text('#terakhir') === 'Kopi Dangdut'; }]
    ]
  }
};

C['objects'] = {
  teori: [
    'Objek menyimpan sekumpulan data yang saling terkait dalam pasangan kunci dan nilai, ditulis di antara kurung kurawal: `const pengguna = { nama: "Rina", kota: "Malang", umur: 24 };`. Kunci (key) disebut juga properti.',
    'Nilai properti diakses dengan notasi titik, `pengguna.nama`, atau notasi kurung siku, `pengguna["nama"]`. Notasi kurung siku diperlukan bila nama properti tersimpan dalam variabel atau mengandung karakter khusus.',
    'Properti dapat diubah atau ditambahkan dengan penugasan, misalnya `pengguna.kota = "Surabaya";`. Nilai properti dapat berupa tipe apa pun, termasuk array, objek lain, atau fungsi (disebut metode).'
  ],
  poin: [
    'Pasangan `kunci: nilai` dipisahkan koma.',
    'Akses: `obj.kunci` atau `obj["kunci"]`.',
    'Ubah/tambah: `obj.kunci = nilai;`.'
  ],
  contoh: {
    ket: 'Data sebuah buku disimpan dalam satu objek, lalu ditampilkan dan salah satu propertinya diubah.',
    html: `<div id="buku"></div>`,
    css: UI,
    js: `const buku = {
  judul: "Laskar Pelangi",
  penulis: "Andrea Hirata",
  tahun: 2005,
  tersedia: true
};

buku.tersedia = false;

document.getElementById("buku").innerHTML =
  "<h3>" + buku.judul + "</h3>" +
  "<p>" + buku.penulis + " (" + buku.tahun + ")</p>" +
  "<p>Status: " + (buku.tersedia ? "Tersedia" : "Sedang dipinjam") + "</p>";`
  },
  tantangan: {
    judul: 'Kartu profil dari data akun',
    latar: 'Halaman profil aplikasi komunitas menerima data akun dalam bentuk objek. Kartu profil harus diisi dari objek tersebut, dan karena pengguna baru saja pindah domisili, kotanya perlu diperbarui menjadi "Bandung".',
    tugas: [
      'Perbarui properti `kota` pada objek `akun` menjadi "Bandung".',
      'Isi `#nama`, `#kota`, dan `#bergabung` dari properti objek `akun`.',
      'Tampilkan jumlah keahlian (`akun.keahlian`) di `#jumlah-keahlian`.'
    ],
    awal: {
      html: `<div class="profil">
  <h3 id="nama"></h3>
  <p>Kota: <span id="kota"></span></p>
  <p>Bergabung sejak <span id="bergabung"></span></p>
  <p>Keahlian: <span id="jumlah-keahlian"></span> bidang</p>
</div>`,
      css: `${UI}
.profil { border: 2px solid #7a4dff; border-radius: 14px; padding: 4px 16px; width: 260px; }`,
      js: `const akun = {
  nama: "Rina Wulandari",
  kota: "Malang",
  bergabung: 2023,
  keahlian: ["HTML", "CSS", "JavaScript"]
};

// TODO 1: ubah kota menjadi "Bandung"


// TODO 2: isi #nama, #kota, dan #bergabung dari objek akun


// TODO 3: tampilkan jumlah keahlian
`
    },
    solusi: {
      js: `const akun = {
  nama: "Rina Wulandari",
  kota: "Malang",
  bergabung: 2023,
  keahlian: ["HTML", "CSS", "JavaScript"]
};

akun.kota = "Bandung";

document.getElementById("nama").textContent = akun.nama;
document.getElementById("kota").textContent = akun.kota;
document.getElementById("bergabung").textContent = akun.bergabung;

document.getElementById("jumlah-keahlian").textContent = akun.keahlian.length;`
    },
    cek: [
      ['Nama tampil "Rina Wulandari".', T => T.text('#nama') === 'Rina Wulandari'],
      ['Kota tampil "Bandung".', T => T.text('#kota') === 'Bandung'],
      ['Tahun bergabung tampil 2023.', T => T.text('#bergabung') === '2023'],
      ['Jumlah keahlian tampil 3.', T => T.text('#jumlah-keahlian') === '3']
    ]
  }
};

C['objects in arrays'] = {
  teori: [
    'Data nyata umumnya berbentuk daftar objek, misalnya daftar produk dengan nama, harga, dan stok. Struktur ini ditulis sebagai array yang setiap elemennya adalah objek: `const produk = [{ nama: "Kopi", harga: 18000 }, { nama: "Teh", harga: 12000 }];`.',
    'Untuk mengakses data, gabungkan indeks array dan notasi titik: `produk[1].harga` menghasilkan 12000. Untuk menampilkan semuanya, telusuri array dengan perulangan dan baca properti dari setiap objek.',
    'Pola ini sama dengan bentuk data yang dikirim oleh API, sehingga kemampuan mengolah array berisi objek menjadi dasar untuk membangun aplikasi yang menampilkan data dari server.'
  ],
  poin: [
    'Array of objects: `[{...}, {...}]`.',
    'Akses: `daftar[i].properti`.',
    'Telusuri dengan `for...of` untuk menampilkan semua data.'
  ],
  contoh: {
    ket: 'Daftar kontak ditampilkan dari array berisi objek.',
    html: `<ul id="kontak"></ul>`,
    css: UI,
    js: `const kontak = [
  { nama: "Ani", telepon: "0812-1111-2222" },
  { nama: "Budi", telepon: "0813-3333-4444" },
  { nama: "Citra", telepon: "0857-5555-6666" }
];

for (const k of kontak) {
  document.getElementById("kontak").innerHTML +=
    "<li><b>" + k.nama + "</b> · " + k.telepon + "</li>";
}

console.log("Kontak kedua:", kontak[1].nama);`,
    console: true
  },
  tantangan: {
    judul: 'Menu restoran dari data',
    latar: 'Data menu restoran dikirim dari server sebagai array objek. Halaman harus menampilkan setiap menu sebagai kartu berisi nama dan harga, serta menandai menu yang stoknya habis.',
    tugas: [
      'Telusuri array `menu` dan tambahkan satu `<div class="item">` per menu ke `#daftar-menu`, berisi nama dan harga.',
      'Bila `stok` bernilai 0, tambahkan teks "Habis" di dalam kartu tersebut.',
      'Tampilkan nama menu pertama di `#rekomendasi`.'
    ],
    awal: {
      html: `<p>Rekomendasi hari ini: <b id="rekomendasi"></b></p>
<div id="daftar-menu"></div>`,
      css: `${UI}
#daftar-menu { display: grid; gap: 8px; }
.item { border: 1px solid #ddd; border-radius: 10px; padding: 8px 12px; }`,
      js: `const menu = [
  { nama: "Soto Ayam", harga: 22000, stok: 12 },
  { nama: "Gado-Gado", harga: 18000, stok: 0 },
  { nama: "Es Teh Manis", harga: 6000, stok: 40 }
];

// TODO 1 & 2: tampilkan setiap menu sebagai <div class="item">, tandai "Habis" bila stok 0


// TODO 3: tampilkan nama menu pertama di #rekomendasi
`
    },
    solusi: {
      js: `const menu = [
  { nama: "Soto Ayam", harga: 22000, stok: 12 },
  { nama: "Gado-Gado", harga: 18000, stok: 0 },
  { nama: "Es Teh Manis", harga: 6000, stok: 40 }
];

for (const m of menu) {
  let label = "";
  if (m.stok === 0) {
    label = " · Habis";
  }
  document.getElementById("daftar-menu").innerHTML +=
    \`<div class="item"><b>\${m.nama}</b> · Rp\${m.harga}\${label}</div>\`;
}

document.getElementById("rekomendasi").textContent = menu[0].nama;`
    },
    cek: [
      ['Terdapat 3 kartu `.item`.', T => T.$$('#daftar-menu .item').length === 3],
      ['Setiap kartu memuat nama dan harga.', T => { const t = T.$$('.item').map(x => x.textContent.replace(/\./g, '')); return /Soto Ayam/.test(t[0]) && /22000/.test(t[0]) && /Gado-Gado/.test(t[1]) && /18000/.test(t[1]) && /Es Teh Manis/.test(t[2]) && /6000/.test(t[2]); }],
      ['Hanya Gado-Gado yang bertanda "Habis".', T => { const t = T.$$('.item').map(x => /habis/i.test(x.textContent)); return t.join() === 'false,true,false'; }],
      ['Rekomendasi menampilkan "Soto Ayam".', T => T.text('#rekomendasi') === 'Soto Ayam']
    ]
  }
};

C['The Math object'] = {
  teori: [
    '`Math` adalah objek bawaan yang menyediakan konstanta dan fungsi matematika. Yang paling sering dipakai: `Math.random()` menghasilkan angka acak dari 0 hingga kurang dari 1; `Math.floor()` membulatkan ke bawah; `Math.ceil()` ke atas; `Math.round()` ke bilangan bulat terdekat.',
    'Untuk mendapatkan bilangan bulat acak dari 1 sampai N, rumus yang lazim adalah `Math.floor(Math.random() * N) + 1`. `Math.random() * N` menghasilkan pecahan dari 0 hingga kurang dari N, `Math.floor` mengubahnya menjadi 0 sampai N-1, lalu ditambah 1.',
    'Fungsi lain yang berguna antara lain `Math.max()` dan `Math.min()` untuk mencari nilai terbesar dan terkecil, serta `Math.abs()` untuk nilai mutlak.'
  ],
  poin: [
    'Acak 1–N: `Math.floor(Math.random() * N) + 1`.',
    '`floor` ke bawah, `ceil` ke atas, `round` terdekat.',
    '`Math.max(...)` dan `Math.min(...)`.'
  ],
  contoh: {
    ket: 'Memilih pemenang undian secara acak dari daftar peserta.',
    html: `<button id="undi">Undi pemenang</button>
<p id="pemenang"></p>`,
    css: UI,
    js: `const peserta = ["Ani", "Budi", "Citra", "Dewi", "Eko"];

document.getElementById("undi").addEventListener("click", function () {
  const indeks = Math.floor(Math.random() * peserta.length);
  document.getElementById("pemenang").textContent = "Pemenang: " + peserta[indeks];
});

console.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1), Math.max(3, 9, 2));`,
    console: true
  },
  tantangan: {
    judul: 'Dadu digital untuk permainan ular tangga',
    latar: 'Sebuah keluarga kehilangan dadu permainan ular tangga dan meminta Anda membuat dadu digital. Setiap kali tombol diklik, aplikasi harus menampilkan angka acak bulat dari 1 sampai 6.',
    tugas: [
      'Lengkapi fungsi `lemparDadu()` agar mengembalikan bilangan bulat acak 1 sampai 6.',
      'Tombol sudah memanggil fungsi tersebut dan menampilkan hasilnya.'
    ],
    awal: {
      html: `<div class="dadu" id="dadu">?</div>
<button id="lempar">Lempar dadu</button>`,
      css: `${UI}
.dadu { width: 80px; height: 80px; border: 3px solid #17171f; border-radius: 16px; display: flex; justify-content: center; align-items: center; font-size: 40px; font-weight: bold; margin-bottom: 10px; }`,
      js: `function lemparDadu() {
  // TODO: kembalikan bilangan bulat acak 1 sampai 6

}

document.getElementById("lempar").addEventListener("click", function () {
  document.getElementById("dadu").textContent = lemparDadu();
});`
    },
    solusi: {
      js: `function lemparDadu() {
  return Math.floor(Math.random() * 6) + 1;
}

document.getElementById("lempar").addEventListener("click", function () {
  document.getElementById("dadu").textContent = lemparDadu();
});`
    },
    cek: [
      ['Hasil selalu bilangan bulat 1 sampai 6 (diuji 300 kali).', T => { for (let i = 0; i < 300; i++) { T.click('#lempar'); const v = T.text('#dadu'); if (!/^[1-6]$/.test(v)) return false; } return true; }],
      ['Angka 1 dan angka 6 sama-sama dapat muncul.', T => { const s = new Set(); for (let i = 0; i < 400; i++) { T.click('#lempar'); s.add(T.text('#dadu')); } return s.has('1') && s.has('6'); }],
      ['Hasilnya acak (tidak selalu sama).', T => { const s = new Set(); for (let i = 0; i < 30; i++) { T.click('#lempar'); s.add(T.text('#dadu')); } return s.size > 2; }]
    ]
  }
};

C['.includes()'] = {
  teori: [
    'Metode `includes()` memeriksa apakah sebuah nilai terdapat di dalam array atau sebuah potongan teks terdapat di dalam string, lalu mengembalikan `true` atau `false`. Contohnya, `["kacang", "susu"].includes("susu")` bernilai `true`, dan `"Kopi susu gula aren".includes("aren")` juga bernilai `true`.',
    'Pemeriksaan ini peka terhadap huruf besar dan kecil: `"Susu"` tidak sama dengan `"susu"`. Untuk masukan dari pengguna, samakan terlebih dahulu dengan `toLowerCase()` dan `trim()`.',
    '`includes()` sering dipakai untuk validasi sederhana, pencarian, atau mencegah data ganda sebelum menambahkan elemen ke array.'
  ],
  poin: [
    'Berlaku untuk array dan string; hasilnya boolean.',
    'Peka huruf besar/kecil: rapikan dengan `toLowerCase()`.',
    'Berguna untuk mencegah data ganda.'
  ],
  contoh: {
    ket: 'Mencegah nama yang sama didaftarkan dua kali.',
    html: `<input id="nama" placeholder="Nama peserta">
<button id="daftar">Daftar</button>
<p id="pesan"></p>`,
    css: UI,
    js: `const peserta = ["ani", "budi"];

document.getElementById("daftar").addEventListener("click", function () {
  const nama = document.getElementById("nama").value.trim().toLowerCase();
  if (peserta.includes(nama)) {
    document.getElementById("pesan").textContent = nama + " sudah terdaftar.";
  } else {
    peserta.push(nama);
    document.getElementById("pesan").textContent = "Terdaftar: " + peserta.join(", ");
  }
});`
  },
  tantangan: {
    judul: 'Peringatan alergi pada aplikasi resep',
    latar: 'Pengguna aplikasi resep dapat menyimpan daftar bahan yang membuatnya alergi. Ketika ia mengetik nama bahan, aplikasi harus memperingatkan bila bahan tersebut termasuk alergennya, tanpa terpengaruh huruf besar-kecil atau spasi berlebih.',
    tugas: [
      'Rapikan masukan dengan `trim()` dan `toLowerCase()`.',
      'Gunakan `includes()` untuk memeriksa apakah bahan ada di array `alergen`.',
      'Tampilkan "Peringatan: Anda alergi terhadap udang" (sesuai nama bahan yang dirapikan) atau "Aman dikonsumsi".'
    ],
    awal: {
      html: `<input id="bahan" placeholder="Nama bahan">
<button id="cek">Periksa</button>
<p id="hasil"></p>`,
      css: UI,
      js: `const alergen = ["udang", "kacang tanah", "susu"];

document.getElementById("cek").addEventListener("click", function () {
  const masukan = document.getElementById("bahan").value;

  // TODO 1: rapikan masukan
  const bahan = masukan;

  // TODO 2 & 3: periksa dengan includes() dan tampilkan hasilnya di #hasil

});`
    },
    solusi: {
      js: `const alergen = ["udang", "kacang tanah", "susu"];

document.getElementById("cek").addEventListener("click", function () {
  const masukan = document.getElementById("bahan").value;

  const bahan = masukan.trim().toLowerCase();

  if (alergen.includes(bahan)) {
    document.getElementById("hasil").textContent = "Peringatan: Anda alergi terhadap " + bahan;
  } else {
    document.getElementById("hasil").textContent = "Aman dikonsumsi";
  }
});`
    },
    cek: [
      ['"udang" memunculkan peringatan.', T => { T.type('#bahan', 'udang'); T.click('#cek'); return T.text('#hasil') === 'Peringatan: Anda alergi terhadap udang'; }],
      ['"  Kacang Tanah " (huruf besar dan spasi) tetap terdeteksi.', T => { T.type('#bahan', '  Kacang Tanah '); T.click('#cek'); return T.text('#hasil') === 'Peringatan: Anda alergi terhadap kacang tanah'; }],
      ['"tempe" dinyatakan aman.', T => { T.type('#bahan', 'tempe'); T.click('#cek'); return T.text('#hasil') === 'Aman dikonsumsi'; }]
    ]
  }
};

C['.filter()'] = {
  teori: [
    'Metode `filter()` membuat array baru yang hanya berisi elemen-elemen yang memenuhi syarat. Syarat itu ditulis sebagai fungsi yang dijalankan untuk setiap elemen dan mengembalikan `true` (elemen disertakan) atau `false` (elemen dibuang).',
    'Contohnya, `produk.filter(function (p) { return p.harga <= 50000; })` menghasilkan daftar produk seharga maksimal 50.000. Dengan fungsi panah, bentuknya lebih ringkas: `produk.filter(p => p.harga <= 50000)`.',
    '`filter()` tidak mengubah array aslinya. Sifat ini memungkinkan penyaringan dilakukan berulang kali dengan kriteria berbeda dari data asli yang sama.'
  ],
  poin: [
    'Mengembalikan array baru; array asli tidak berubah.',
    'Fungsi syarat mengembalikan `true` untuk elemen yang disimpan.',
    'Bentuk ringkas: `daftar.filter(x => kondisi)`.'
  ],
  contoh: {
    ket: 'Menyaring tugas yang belum selesai dari daftar tugas.',
    html: `<ul id="belum"></ul>`,
    css: UI,
    js: `const tugas = [
  { judul: "Belajar flexbox", selesai: true },
  { judul: "Latihan for loop", selesai: false },
  { judul: "Membuat proyek akhir", selesai: false }
];

const belumSelesai = tugas.filter(function (t) {
  return !t.selesai;
});

for (const t of belumSelesai) {
  document.getElementById("belum").innerHTML += "<li>" + t.judul + "</li>";
}
console.log("Total tugas:", tugas.length, "| Belum selesai:", belumSelesai.length);`,
    console: true
  },
  tantangan: {
    judul: 'Saring produk sesuai anggaran',
    latar: 'Pengguna toko elektronik ingin melihat hanya produk yang sesuai anggarannya. Setelah mengisi anggaran dan menekan "Saring", daftar harus menampilkan produk dengan harga kurang dari atau sama dengan anggaran tersebut.',
    tugas: [
      'Gunakan `filter()` untuk membuat array `terjangkau` berisi produk dengan `harga` ≤ `anggaran`.',
      'Kode untuk menampilkan array tersebut sudah disiapkan.'
    ],
    awal: {
      html: `<input id="anggaran" type="number" value="500000">
<button id="saring">Saring</button>
<ul id="hasil"></ul>`,
      css: UI,
      js: `const produk = [
  { nama: "Earphone", harga: 150000 },
  { nama: "Powerbank", harga: 300000 },
  { nama: "Speaker Bluetooth", harga: 650000 },
  { nama: "Smartwatch", harga: 900000 }
];

document.getElementById("saring").addEventListener("click", function () {
  const anggaran = Number(document.getElementById("anggaran").value);

  // TODO: saring produk yang harganya <= anggaran
  const terjangkau = [];

  document.getElementById("hasil").innerHTML = "";
  for (const p of terjangkau) {
    document.getElementById("hasil").innerHTML += "<li>" + p.nama + "</li>";
  }
});`
    },
    solusi: {
      js: `const produk = [
  { nama: "Earphone", harga: 150000 },
  { nama: "Powerbank", harga: 300000 },
  { nama: "Speaker Bluetooth", harga: 650000 },
  { nama: "Smartwatch", harga: 900000 }
];

document.getElementById("saring").addEventListener("click", function () {
  const anggaran = Number(document.getElementById("anggaran").value);

  const terjangkau = produk.filter(p => p.harga <= anggaran);

  document.getElementById("hasil").innerHTML = "";
  for (const p of terjangkau) {
    document.getElementById("hasil").innerHTML += "<li>" + p.nama + "</li>";
  }
});`
    },
    cek: [
      ['Anggaran 500000 menampilkan Earphone dan Powerbank.', T => { T.type('#anggaran', '500000'); T.click('#saring'); return T.$$('#hasil li').map(l => l.textContent).join() === 'Earphone,Powerbank'; }],
      ['Anggaran 650000 juga menyertakan Speaker Bluetooth (batas termasuk).', T => { T.type('#anggaran', '650000'); T.click('#saring'); return T.$$('#hasil li').length === 3; }],
      ['Anggaran 100000 tidak menampilkan produk.', T => { T.type('#anggaran', '100000'); T.click('#saring'); return T.$$('#hasil li').length === 0; }]
    ]
  }
};

C['The JSON object'] = {
  teori: [
    'JSON (JavaScript Object Notation) adalah format teks untuk menyimpan dan mengirim data. Bentuknya mirip objek JavaScript, tetapi kunci wajib berada di dalam tanda kutip ganda: `{"nama": "Rina", "umur": 24}`. Server dan API umumnya mengirim data dalam format ini.',
    'Objek bawaan `JSON` menyediakan dua metode. `JSON.parse(teks)` mengubah teks JSON menjadi objek atau array JavaScript yang dapat diolah. `JSON.stringify(nilai)` melakukan kebalikannya, mengubah objek atau array menjadi teks JSON, misalnya sebelum dikirim ke server atau disimpan di `localStorage`.',
    'Teks JSON yang tidak valid, misalnya memakai kutip tunggal atau koma di akhir, membuat `JSON.parse` melemparkan galat.'
  ],
  poin: [
    '`JSON.parse()`: teks → objek/array.',
    '`JSON.stringify()`: objek/array → teks.',
    'Kunci dan string JSON wajib memakai kutip ganda.'
  ],
  contoh: {
    ket: 'Teks JSON dari "server" diubah menjadi objek, diolah, lalu diubah kembali menjadi teks.',
    html: `<p id="cuaca"></p>
<pre id="teks"></pre>`,
    css: `${UI}
pre { background: #f1f1f6; padding: 8px; border-radius: 8px; }`,
    js: `const dariServer = '{"kota": "Bogor", "suhu": 24, "hujan": true}';

const data = JSON.parse(dariServer);
document.getElementById("cuaca").textContent =
  data.kota + ": " + data.suhu + "°C" + (data.hujan ? ", hujan" : "");

data.suhu = 22;
document.getElementById("teks").textContent = JSON.stringify(data);`
  },
  tantangan: {
    judul: 'Data pesanan dari dan ke server',
    latar: 'Aplikasi kasir menerima data pesanan terakhir dari server sebagai teks JSON. Kasir menampilkan nama pelanggan dan jumlah item, kemudian menyiapkan pesanan baru dalam bentuk teks JSON untuk dikirim kembali ke server.',
    tugas: [
      'Ubah `teksPesanan` menjadi objek dan tampilkan `pelanggan` serta jumlah elemen `item` di halaman.',
      'Ubah objek `pesananBaru` menjadi teks JSON dan tampilkan di `#kirim`.'
    ],
    awal: {
      html: `<p>Pelanggan: <b id="pelanggan"></b></p>
<p>Jumlah item: <b id="jumlah-item"></b></p>
<p>Data yang akan dikirim:</p>
<pre id="kirim"></pre>`,
      css: `${UI}
pre { background: #1e1e1e; color: #ce9178; padding: 8px; border-radius: 8px; white-space: pre-wrap; }`,
      js: `const teksPesanan = '{"pelanggan": "Dimas", "item": ["Nasi Goreng", "Es Jeruk", "Kerupuk"]}';

// TODO 1: ubah teksPesanan menjadi objek, lalu tampilkan pelanggan dan jumlah item


const pesananBaru = { pelanggan: "Sari", item: ["Mi Ayam"], bayar: "QRIS" };

// TODO 2: ubah pesananBaru menjadi teks JSON dan tampilkan di #kirim
`
    },
    solusi: {
      js: `const teksPesanan = '{"pelanggan": "Dimas", "item": ["Nasi Goreng", "Es Jeruk", "Kerupuk"]}';

const pesanan = JSON.parse(teksPesanan);
document.getElementById("pelanggan").textContent = pesanan.pelanggan;
document.getElementById("jumlah-item").textContent = pesanan.item.length;

const pesananBaru = { pelanggan: "Sari", item: ["Mi Ayam"], bayar: "QRIS" };

document.getElementById("kirim").textContent = JSON.stringify(pesananBaru);`
    },
    cek: [
      ['Pelanggan tampil "Dimas".', T => T.text('#pelanggan') === 'Dimas'],
      ['Jumlah item tampil 3.', T => T.text('#jumlah-item') === '3'],
      ['`#kirim` berisi teks JSON valid dari pesanan baru.', T => { try { const o = JSON.parse(T.$('#kirim').textContent); return o.pelanggan === 'Sari' && o.bayar === 'QRIS' && o.item[0] === 'Mi Ayam'; } catch (e) { return false; } }]
    ]
  }
};

C['localStorage'] = {
  teori: [
    '`localStorage` menyimpan data di browser pengguna secara permanen: data tetap ada walaupun halaman dimuat ulang atau browser ditutup. Data disimpan sebagai pasangan kunci dan nilai, dan nilainya selalu berupa teks.',
    'Metode utamanya adalah `localStorage.setItem("kunci", nilai)` untuk menyimpan, `localStorage.getItem("kunci")` untuk membaca (menghasilkan `null` bila belum ada), `removeItem("kunci")` untuk menghapus satu data, dan `clear()` untuk menghapus semuanya.',
    'Untuk menyimpan array atau objek, ubah terlebih dahulu menjadi teks dengan `JSON.stringify()`, lalu kembalikan dengan `JSON.parse()` saat dibaca. `localStorage` tidak cocok untuk data rahasia seperti kata sandi, karena dapat dibaca oleh skrip apa pun di situs yang sama.'
  ],
  poin: [
    '`setItem`, `getItem`, `removeItem`, `clear`.',
    'Nilai selalu teks; gunakan JSON untuk array/objek.',
    'Jangan simpan data rahasia.'
  ],
  contoh: {
    ket: 'Jumlah kunjungan disimpan di `localStorage`, sehingga bertambah setiap kali pratinjau dijalankan ulang (klik "Jalankan"). Di beberapa lingkungan, penyimpanan dapat dinonaktifkan.',
    html: `<p id="kunjungan"></p>`,
    css: UI,
    js: `let jumlah = Number(localStorage.getItem("kunjungan")) || 0;
jumlah = jumlah + 1;
localStorage.setItem("kunjungan", jumlah);

document.getElementById("kunjungan").textContent =
  "Anda telah membuka halaman ini " + jumlah + " kali.";`
  },
  tantangan: {
    judul: 'Catatan yang tidak hilang',
    latar: 'Pengguna aplikasi catatan mengeluh tulisannya hilang setiap kali halaman dimuat ulang. Catatan perlu disimpan di `localStorage` dengan kunci "catatan" saat tombol Simpan diklik, dan ditampilkan kembali ketika halaman dibuka.',
    tugas: [
      'Saat tombol "Simpan" diklik, simpan isi `#isi` ke `localStorage` dengan kunci "catatan".',
      'Saat halaman dimuat, baca nilai "catatan"; bila ada, masukkan ke `#isi`.',
      'Saat tombol "Hapus" diklik, hapus kunci "catatan" dan kosongkan `#isi`.'
    ],
    awal: {
      html: `<textarea id="isi" rows="4" cols="34" placeholder="Tulis catatan..."></textarea>
<div>
  <button id="simpan">Simpan</button>
  <button id="hapus">Hapus</button>
</div>`,
      css: `${UI}
textarea { font: 15px Arial, sans-serif; padding: 8px; border-radius: 8px; }
#hapus { background: #d1372b; }`,
      js: `// TODO 2: saat halaman dimuat, tampilkan catatan yang tersimpan (jika ada)


document.getElementById("simpan").addEventListener("click", function () {
  // TODO 1: simpan isi #isi dengan kunci "catatan"

});

document.getElementById("hapus").addEventListener("click", function () {
  // TODO 3: hapus kunci "catatan" dan kosongkan #isi

});`
    },
    solusi: {
      js: `const tersimpan = localStorage.getItem("catatan");
if (tersimpan) {
  document.getElementById("isi").value = tersimpan;
}

document.getElementById("simpan").addEventListener("click", function () {
  localStorage.setItem("catatan", document.getElementById("isi").value);
});

document.getElementById("hapus").addEventListener("click", function () {
  localStorage.removeItem("catatan");
  document.getElementById("isi").value = "";
});`
    },
    cek: [
      ['Klik "Simpan" menyimpan isi catatan.', T => { T.w.localStorage.removeItem('catatan'); T.type('#isi', 'Beli galon'); T.click('#simpan'); return T.w.localStorage.getItem('catatan') === 'Beli galon'; }],
      ['Setelah halaman dimuat ulang, catatan tampil kembali.', async T => { T.w.localStorage.setItem('catatan', 'Beli galon'); await T.reload(); return T.$('#isi').value === 'Beli galon'; }],
      ['Klik "Hapus" menghapus data dan mengosongkan kolom.', T => { T.click('#hapus'); const ok = T.w.localStorage.getItem('catatan') === null && T.$('#isi').value === ''; T.w.localStorage.removeItem('catatan'); return ok; }]
    ]
  }
};

C['import/export'] = {
  teori: [
    'Modul JavaScript memungkinkan kode dipecah menjadi beberapa berkas yang masing-masing memiliki tanggung jawab jelas. Sebuah berkas membagikan fungsi atau nilai dengan kata kunci `export`, dan berkas lain mengambilnya dengan `import`.',
    'Ada dua bentuk ekspor. Ekspor bernama ditulis `export function formatRupiah() {...}` lalu diimpor dengan kurung kurawal: `import { formatRupiah } from "./utils.js";`. Ekspor bawaan ditulis `export default ...` dan diimpor tanpa kurung kurawal dengan nama bebas.',
    'Agar `import` dapat dipakai, berkas utama harus dimuat sebagai modul: `<script type="module" src="index.js"></script>`. Jalur berkas pada `import` ditulis relatif, diawali `./`, dan menyertakan ekstensi `.js`.'
  ],
  poin: [
    'Ekspor bernama: `export function f()`; impor: `import { f } from "./file.js"`.',
    'Ekspor bawaan: `export default x`; impor: `import nama from "./file.js"`.',
    'Wajib `<script type="module">`.'
  ],
  contoh: {
    ket: 'Data menu diekspor dari `data.js` dan dipakai di `index.js`.',
    module: true,
    files: {'data.js': `export const menu = ["Nasi Uduk", "Lontong Sayur", "Bubur Ayam"];

export default function judul() {
  return "Menu Sarapan";
}
`},
    html: `<h2 id="judul"></h2>
<ul id="menu"></ul>`,
    css: UI,
    js: `import judul, { menu } from "./data.js";

document.getElementById("judul").textContent = judul();
for (const m of menu) {
  document.getElementById("menu").innerHTML += "<li>" + m + "</li>";
}`
  },
  tantangan: {
    judul: 'Pisahkan fungsi bantu ke berkas sendiri',
    latar: 'Fungsi `formatRupiah` dipakai di banyak halaman toko. Tim memindahkannya ke `utils.js` agar dapat digunakan ulang, tetapi halaman kini kosong karena fungsi belum diekspor dan belum diimpor.',
    tugas: [
      'Ekspor fungsi `formatRupiah` dari `utils.js` (ekspor bernama).',
      'Impor fungsi tersebut di `index.js`.',
      'Harga harus tampil "Rp249.000".'
    ],
    awal: {
      module: true,
      files: {'utils.js': `// TODO 1: ekspor fungsi ini (ekspor bernama)
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}
`},
      html: `<p>Harga tas ransel: <b id="harga"></b></p>`,
      css: UI,
      js: `// TODO 2: impor formatRupiah dari "./utils.js"


document.getElementById("harga").textContent = formatRupiah(249000);`
    },
    solusi: {
      files: {'utils.js': `export function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}
`},
      js: `import { formatRupiah } from "./utils.js";

document.getElementById("harga").textContent = formatRupiah(249000);`
    },
    cek: [
      ['Harga tampil "Rp249.000".', T => T.text('#harga') === 'Rp249.000'],
      ['`utils.js` mengekspor `formatRupiah`.', T => /export\s+(function\s+formatRupiah|\{[^}]*formatRupiah[^}]*\}|const\s+formatRupiah)/.test(T.files['utils.js'])],
      ['`index.js` mengimpor dari `./utils.js` dan tidak menyalin ulang fungsinya.', T => /import[\s\S]*from\s*["']\.\/utils\.js["']/.test(T.files['index.js']) && !/function\s+formatRupiah/.test(T.files['index.js'])]
    ]
  }
};

C['The DOM'] = {
  teori: [
    'DOM (Document Object Model) adalah representasi halaman HTML dalam bentuk pohon objek yang dapat dibaca dan diubah oleh JavaScript. Setiap elemen menjadi sebuah simpul (node) yang memiliki induk, anak, dan saudara.',
    'Titik masuk ke DOM adalah objek `document`. Melalui objek ini, JavaScript dapat membaca dan mengubah judul halaman (`document.title`), mengakses elemen `<body>` (`document.body`), mencari elemen, membuat elemen baru, serta menanggapi tindakan pengguna.',
    'Perubahan yang dilakukan pada DOM langsung terlihat di layar tanpa memuat ulang halaman, tetapi tidak mengubah berkas HTML aslinya. Saat halaman dimuat ulang, DOM dibangun kembali dari HTML.'
  ],
  poin: [
    'DOM = pohon objek dari HTML.',
    '`document` adalah titik masuknya.',
    'Perubahan DOM langsung terlihat, tetapi tidak mengubah berkas HTML.'
  ],
  contoh: {
    ket: 'JavaScript membaca struktur pohon, mengubah judul tab, dan menambahkan elemen baru ke `<body>`.',
    html: `<h2>Kotak Masuk</h2>
<ul id="pesan">
  <li>Undangan rapat</li>
  <li>Tagihan listrik</li>
</ul>`,
    css: UI,
    js: `console.log("Anak dari <ul>:", document.getElementById("pesan").children.length);
console.log("Induk dari <ul>:", document.getElementById("pesan").parentElement.tagName);

document.title = "Kotak Masuk (2)";

const catatan = document.createElement("p");
catatan.textContent = "Paragraf ini dibuat oleh JavaScript.";
document.body.appendChild(catatan);`,
    console: true
  },
  tantangan: {
    judul: 'Jumlah pesan belum dibaca di tab browser',
    latar: 'Aplikasi surel ingin menampilkan jumlah pesan yang belum dibaca pada judul tab, seperti "(3) Kotak Masuk", agar pengguna tetap mengetahuinya meskipun sedang membuka tab lain. Ketika semua pesan dibaca, judul kembali menjadi "Kotak Masuk".',
    tugas: [
      'Hitung jumlah elemen `.belum-dibaca` di dalam dokumen.',
      'Lengkapi `perbaruiJudul()` sehingga judul tab menjadi "(N) Kotak Masuk" bila N > 0, atau "Kotak Masuk" bila tidak ada.',
      'Tombol "Tandai semua dibaca" sudah disiapkan dan memanggil fungsi tersebut.'
    ],
    awal: {
      html: `<ul>
  <li class="belum-dibaca">Pengumuman beasiswa</li>
  <li>Struk pembayaran</li>
  <li class="belum-dibaca">Undangan webinar</li>
  <li class="belum-dibaca">Pesan dari Sari</li>
</ul>
<button id="baca">Tandai semua dibaca</button>`,
      css: `${UI}
.belum-dibaca { font-weight: bold; }`,
      js: `function perbaruiJudul() {
  // TODO 1: hitung elemen .belum-dibaca
  const jumlah = 0;

  // TODO 2: atur document.title sesuai jumlah

}

document.getElementById("baca").addEventListener("click", function () {
  for (const el of document.querySelectorAll(".belum-dibaca")) {
    el.classList.remove("belum-dibaca");
  }
  perbaruiJudul();
});

perbaruiJudul();`
    },
    solusi: {
      js: `function perbaruiJudul() {
  const jumlah = document.querySelectorAll(".belum-dibaca").length;

  if (jumlah > 0) {
    document.title = "(" + jumlah + ") Kotak Masuk";
  } else {
    document.title = "Kotak Masuk";
  }
}

document.getElementById("baca").addEventListener("click", function () {
  for (const el of document.querySelectorAll(".belum-dibaca")) {
    el.classList.remove("belum-dibaca");
  }
  perbaruiJudul();
});

perbaruiJudul();`
    },
    cek: [
      ['Judul tab awal "(3) Kotak Masuk".', T => T.d.title === '(3) Kotak Masuk'],
      ['Setelah semua dibaca, judul menjadi "Kotak Masuk".', T => { T.click('#baca'); return T.d.title === 'Kotak Masuk'; }],
      ['Jumlah mengikuti isi halaman (diuji dengan 1 pesan baru).', T => { const li = T.d.createElement('li'); li.className = 'belum-dibaca'; T.$('ul').append(li); T.w.perbaruiJudul(); return T.d.title === '(1) Kotak Masuk'; }]
    ]
  }
};

C['getElementById()'] = {
  teori: [
    '`document.getElementById("nama-id")` mengambil satu elemen berdasarkan atribut `id`-nya. Hasilnya adalah objek elemen yang dapat dibaca dan diubah, misalnya isi teksnya atau gayanya. Bila tidak ada elemen dengan `id` tersebut, hasilnya `null`.',
    'Argumen ditulis tanpa tanda pagar: `getElementById("skor")`, bukan `getElementById("#skor")`. Nama `id` juga peka huruf besar-kecil.',
    'Elemen yang sering dipakai sebaiknya disimpan ke variabel di awal program, misalnya `const skorEl = document.getElementById("skor");`, agar kode lebih ringkas dan pencarian tidak diulang.'
  ],
  poin: [
    'Tanpa `#`: `getElementById("skor")`.',
    'Menghasilkan satu elemen atau `null`.',
    'Simpan elemen ke variabel untuk dipakai ulang.'
  ],
  contoh: {
    ket: 'Mengambil elemen berdasarkan `id`, lalu mengubah teks dan warnanya.',
    html: `<p>Status server: <b id="status">memeriksa...</b></p>`,
    css: UI,
    js: `const statusEl = document.getElementById("status");

statusEl.textContent = "Aktif";
statusEl.style.color = "#12a35a";

console.log(document.getElementById("tidak-ada")); // null`,
    console: true
  },
  tantangan: {
    judul: 'Pelacak status paket',
    latar: 'Halaman pelacakan paket menerima data terbaru dari kurir. Elemen-elemen tampilannya sudah memiliki `id`, dan Anda perlu mengisinya dengan data pengiriman.',
    tugas: [
      'Ambil elemen `#resi`, `#posisi`, dan `#estimasi` dengan `getElementById`.',
      'Isi ketiganya dari objek `paket`.',
      'Ubah warna teks `#posisi` menjadi hijau (`#12a35a`).'
    ],
    awal: {
      html: `<div class="lacak">
  <p>No. resi: <b id="resi">-</b></p>
  <p>Posisi terakhir: <b id="posisi">-</b></p>
  <p>Estimasi tiba: <b id="estimasi">-</b></p>
</div>`,
      css: `${UI}
.lacak { background: #f4f7ff; border-radius: 12px; padding: 4px 16px; }`,
      js: `const paket = {
  resi: "JNE1234567890",
  posisi: "Gudang Sortir Semarang",
  estimasi: "Kamis, 10 Desember"
};

// TODO 1: ambil ketiga elemen dengan getElementById


// TODO 2: isi elemen dari objek paket


// TODO 3: ubah warna teks posisi menjadi #12a35a
`
    },
    solusi: {
      js: `const paket = {
  resi: "JNE1234567890",
  posisi: "Gudang Sortir Semarang",
  estimasi: "Kamis, 10 Desember"
};

const resiEl = document.getElementById("resi");
const posisiEl = document.getElementById("posisi");
const estimasiEl = document.getElementById("estimasi");

resiEl.textContent = paket.resi;
posisiEl.textContent = paket.posisi;
estimasiEl.textContent = paket.estimasi;

posisiEl.style.color = "#12a35a";`
    },
    cek: [
      ['Nomor resi tampil.', T => T.text('#resi') === 'JNE1234567890'],
      ['Posisi dan estimasi tampil.', T => T.text('#posisi') === 'Gudang Sortir Semarang' && T.text('#estimasi') === 'Kamis, 10 Desember'],
      ['Teks posisi berwarna hijau.', T => T.css('#posisi', 'color') === 'rgb(18, 163, 90)']
    ]
  }
};

C['getElementsByClassName'] = {
  teori: [
    '`document.getElementsByClassName("nama-kelas")` mengambil semua elemen yang memiliki kelas tertentu. Hasilnya berupa HTMLCollection, yaitu kumpulan elemen yang mirip array: memiliki `length` dan dapat diakses dengan indeks, misalnya `[0]`.',
    'Untuk mengubah semua elemen tersebut, telusuri kumpulannya dengan perulangan `for` atau `for...of`. Mengubah koleksi sekaligus, misalnya `koleksi.textContent = "..."`, tidak akan berhasil karena properti itu milik elemen, bukan milik koleksi.',
    'HTMLCollection bersifat "hidup": isinya otomatis berubah bila elemen dengan kelas tersebut ditambahkan atau dihapus dari halaman.'
  ],
  poin: [
    'Nama kelas tanpa titik: `getElementsByClassName("harga")`.',
    'Hasilnya koleksi; telusuri dengan perulangan.',
    'Koleksi bersifat hidup, mengikuti perubahan halaman.'
  ],
  contoh: {
    ket: 'Semua elemen berkelas `harga` dinaikkan 10% dengan perulangan.',
    html: `<p>Bensin: Rp<span class="harga">10000</span></p>
<p>Solar: Rp<span class="harga">6800</span></p>
<p>Pertamax: Rp<span class="harga">12950</span></p>`,
    css: UI,
    js: `const hargaEls = document.getElementsByClassName("harga");
console.log("Jumlah elemen:", hargaEls.length);

for (const el of hargaEls) {
  el.textContent = Math.round(Number(el.textContent) * 1.1);
}`,
    console: true
  },
  tantangan: {
    judul: 'Tandai produk yang stoknya habis',
    latar: 'Di katalog toko, beberapa produk diberi kelas `stok-habis` oleh sistem gudang. Tombol "Beli" pada produk tersebut harus dinonaktifkan dan bertuliskan "Stok habis" agar pembeli tidak memesan barang yang tidak tersedia.',
    tugas: [
      'Ambil semua elemen berkelas `stok-habis` dengan `getElementsByClassName`.',
      'Untuk setiap elemen, cari tombol di dalamnya, ubah teksnya menjadi "Stok habis", dan nonaktifkan tombol tersebut.',
      'Tampilkan jumlah produk yang habis di `#jumlah-habis`.'
    ],
    awal: {
      html: `<div class="produk"><span>Kaus Putih</span> <button>Beli</button></div>
<div class="produk stok-habis"><span>Kaus Hitam</span> <button>Beli</button></div>
<div class="produk"><span>Topi Rimba</span> <button>Beli</button></div>
<div class="produk stok-habis"><span>Jaket Denim</span> <button>Beli</button></div>
<p>Produk habis: <b id="jumlah-habis">0</b></p>`,
      css: `${UI}
.produk { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee; padding: 6px 0; width: 260px; }
button:disabled { background: #b8bccb; }`,
      js: `// TODO 1: ambil semua elemen .stok-habis


// TODO 2: untuk setiap elemen, ubah tombolnya (teks "Stok habis" dan disabled)


// TODO 3: tampilkan jumlahnya di #jumlah-habis
`
    },
    solusi: {
      js: `const habis = document.getElementsByClassName("stok-habis");

for (const produk of habis) {
  const tombol = produk.querySelector("button");
  tombol.textContent = "Stok habis";
  tombol.disabled = true;
}

document.getElementById("jumlah-habis").textContent = habis.length;`
    },
    cek: [
      ['Tombol pada produk habis bertuliskan "Stok habis" dan nonaktif.', T => T.$$('.stok-habis button').every(b => b.textContent.trim() === 'Stok habis' && b.disabled)],
      ['Produk lain tetap dapat dibeli.', T => T.$$('.produk:not(.stok-habis) button').every(b => b.textContent.trim() === 'Beli' && !b.disabled)],
      ['Jumlah produk habis tampil 2.', T => T.text('#jumlah-habis') === '2']
    ]
  }
};

C['querySelector'] = {
  teori: [
    '`document.querySelector(selektor)` mengambil elemen pertama yang cocok dengan selektor CSS apa pun, misalnya `"#menu"`, `".kartu"`, `"nav a"`, atau `"input[type=email]"`. Bila tidak ditemukan, hasilnya `null`.',
    '`document.querySelectorAll(selektor)` mengambil semua elemen yang cocok dalam bentuk NodeList, yang dapat ditelusuri dengan `for...of` atau `forEach`. Berbeda dengan HTMLCollection, NodeList ini statis: tidak berubah otomatis bila halaman berubah.',
    'Karena menerima selektor CSS lengkap, kedua metode ini sangat fleksibel dan dapat juga dipanggil pada sebuah elemen untuk mencari hanya di dalam elemen tersebut, misalnya `kartu.querySelector("button")`.'
  ],
  poin: [
    'Selektor CSS lengkap: `"#id"`, `".kelas"`, `"nav a"`.',
    '`querySelector` → satu elemen; `querySelectorAll` → semua.',
    'Dapat dipanggil pada elemen untuk mencari di dalamnya.'
  ],
  contoh: {
    ket: 'Memilih elemen dengan berbagai selektor CSS.',
    html: `<nav>
  <a href="#">Beranda</a>
  <a href="#" class="aktif">Produk</a>
  <a href="#">Kontak</a>
</nav>`,
    css: `${UI}
a { margin-right: 10px; }`,
    js: `const aktif = document.querySelector("nav .aktif");
aktif.style.fontWeight = "bold";

const semua = document.querySelectorAll("nav a");
console.log("Jumlah tautan:", semua.length);

for (const a of semua) {
  a.style.color = "#7a4dff";
}`,
    console: true
  },
  tantangan: {
    judul: 'Sorot notifikasi terbaru yang belum dibaca',
    latar: 'Panel notifikasi menampilkan beberapa pesan; pesan yang belum dibaca memiliki kelas `baru`. Aplikasi harus menyorot notifikasi baru yang paling atas dengan latar kuning dan menampilkan jumlah semua notifikasi baru pada lencana.',
    tugas: [
      'Dengan `querySelector`, ambil notifikasi pertama yang memiliki kelas `baru` di dalam `#panel`, lalu beri kelas `sorot`.',
      'Dengan `querySelectorAll`, hitung semua notifikasi `.baru` dan tampilkan di `#lencana`.'
    ],
    awal: {
      html: `<h3>Notifikasi <span id="lencana" class="lencana">0</span></h3>
<ul id="panel">
  <li class="notif">Pembayaran berhasil</li>
  <li class="notif baru">Paket Anda sedang diantar</li>
  <li class="notif baru">Promo akhir pekan dimulai</li>
  <li class="notif">Kata sandi diubah</li>
</ul>`,
      css: `${UI}
.lencana { background: #d1372b; color: white; border-radius: 999px; padding: 0 8px; font-size: 14px; }
.notif { padding: 6px; }
.baru { font-weight: bold; }
.sorot { background: #ffd24a; }`,
      js: `// TODO 1: notifikasi .baru pertama di dalam #panel diberi kelas "sorot"


// TODO 2: hitung semua .baru dan tampilkan di #lencana
`
    },
    solusi: {
      js: `const pertama = document.querySelector("#panel .baru");
pertama.classList.add("sorot");

const semuaBaru = document.querySelectorAll("#panel .baru");
document.getElementById("lencana").textContent = semuaBaru.length;`
    },
    cek: [
      ['Notifikasi "Paket Anda sedang diantar" tersorot.', T => T.$$('#panel li')[1].classList.contains('sorot') && T.css(T.$$('#panel li')[1], 'background-color') === 'rgb(255, 210, 74)'],
      ['Hanya satu notifikasi yang tersorot.', T => T.$$('.sorot').length === 1],
      ['Lencana menampilkan 2.', T => T.text('#lencana') === '2']
    ]
  }
};

C['innerText'] = {
  teori: [
    'Properti `innerText` membaca dan mengubah teks yang terlihat di dalam sebuah elemen. Ketika diberi nilai, seluruh isi elemen diganti dengan teks tersebut: `skorEl.innerText = 12;`.',
    'Karena berorientasi pada tampilan, `innerText` memperhitungkan CSS: teks pada elemen yang disembunyikan (`display: none`) tidak ikut terbaca, dan jeda baris mengikuti tampilan. Akibatnya, membaca `innerText` sedikit lebih lambat karena browser perlu menghitung tata letak.',
    'Untuk menulis angka atau teks sederhana ke halaman, `innerText` dan `textContent` memberikan hasil yang sama. Perbedaannya terlihat saat membaca isi yang mengandung elemen tersembunyi.'
  ],
  poin: [
    '`innerText` = teks sebagaimana terlihat di layar.',
    'Teks yang disembunyikan CSS tidak terbaca.',
    'Menulis ke `innerText` mengganti seluruh isi elemen.'
  ],
  contoh: {
    ket: 'Bagian dengan `display: none` tidak ikut terbaca oleh `innerText`.',
    html: `<p id="info">Harga Rp50.000 <span style="display: none">(harga modal Rp30.000)</span></p>`,
    css: UI,
    js: `const info = document.getElementById("info");
console.log("innerText:", info.innerText);
console.log("textContent:", info.textContent);`,
    console: true
  },
  tantangan: {
    judul: 'Papan skor pertandingan basket',
    latar: 'Panitia turnamen basket antarkelas membutuhkan papan skor di layar. Petugas menekan tombol +1, +2, atau +3 untuk tim tuan rumah setiap kali terjadi angka, dan skor di layar harus langsung bertambah.',
    tugas: [
      'Lengkapi fungsi `tambah(poin)` sehingga `skorTuanRumah` bertambah sebesar `poin`.',
      'Tampilkan skor terbaru di `#skor-tuan-rumah` menggunakan `innerText`.',
      'Tombol-tombol sudah memanggil fungsi tersebut.'
    ],
    awal: {
      html: `<div class="papan">
  <p>TUAN RUMAH</p>
  <div id="skor-tuan-rumah" class="skor">0</div>
  <button onclick="tambah(1)">+1</button>
  <button onclick="tambah(2)">+2</button>
  <button onclick="tambah(3)">+3</button>
</div>`,
      css: `${UI}
.papan { background: #1b1442; color: #ffd24a; text-align: center; border-radius: 14px; padding: 8px 16px 16px; width: 220px; }
.skor { font: bold 56px "Courier New", monospace; margin-bottom: 8px; }
.papan button { background: #ff5a36; }`,
      js: `let skorTuanRumah = 0;

function tambah(poin) {
  // TODO 1: tambahkan poin ke skorTuanRumah

  // TODO 2: tampilkan skor dengan innerText

}`
    },
    solusi: {
      js: `let skorTuanRumah = 0;

function tambah(poin) {
  skorTuanRumah += poin;
  document.getElementById("skor-tuan-rumah").innerText = skorTuanRumah;
}`
    },
    cek: [
      ['Klik +3 menampilkan 3.', T => { T.click(T.$$('.papan button')[2]); return T.text('#skor-tuan-rumah') === '3'; }],
      ['Klik +2 lalu +1 menampilkan 6.', T => { T.click(T.$$('.papan button')[1]); T.click(T.$$('.papan button')[0]); return T.text('#skor-tuan-rumah') === '6'; }],
      ['Tidak ada galat di konsol.', noErr]
    ]
  }
};

C['textContent'] = {
  teori: [
    '`textContent` membaca dan mengubah seluruh teks di dalam elemen, termasuk teks pada elemen yang disembunyikan dengan CSS. Properti ini tidak memperhitungkan tata letak sehingga lebih cepat daripada `innerText`.',
    'Hal terpenting dari `textContent` adalah keamanannya: nilai yang diberikan selalu diperlakukan sebagai teks biasa. Jika pengguna mengetik `<img src=x onerror=alert(1)>`, teks itu akan tampil apa adanya dan tidak dijalankan sebagai HTML. Karena itu, `textContent` adalah pilihan yang tepat untuk menampilkan masukan pengguna.',
    'Sebaliknya, memasukkan masukan pengguna melalui `innerHTML` membuka celah keamanan yang disebut XSS (cross-site scripting).'
  ],
  poin: [
    'Membaca semua teks, termasuk yang tersembunyi.',
    'Nilai selalu dianggap teks, bukan HTML.',
    'Pilihan aman untuk menampilkan masukan pengguna.'
  ],
  contoh: {
    ket: 'Teks yang sama dimasukkan melalui `textContent` dan `innerHTML`. Perhatikan bahwa `textContent` menampilkan tag apa adanya.',
    html: `<p id="aman"></p>
<p id="tidak-aman"></p>`,
    css: UI,
    js: `const masukan = "<b>Tebal?</b> <i>Miring?</i>";

document.getElementById("aman").textContent = masukan;
document.getElementById("tidak-aman").innerHTML = masukan;`
  },
  tantangan: {
    judul: 'Pratinjau komentar yang aman',
    latar: 'Fitur komentar sebuah blog menampilkan pratinjau saat pengguna mengetik. Tim keamanan menemukan bahwa pengguna dapat menyisipkan HTML berbahaya karena pratinjau memakai `innerHTML`.',
    tugas: [
      'Ubah kode pratinjau agar masukan pengguna ditampilkan sebagai teks biasa.',
      'Tampilkan pula jumlah karakter komentar di `#jumlah-karakter`.'
    ],
    awal: {
      html: `<textarea id="komentar" rows="3" cols="36" placeholder="Tulis komentar"></textarea>
<p>Pratinjau:</p>
<div id="pratinjau" class="pratinjau"></div>
<small><span id="jumlah-karakter">0</span> karakter</small>`,
      css: `${UI}
.pratinjau { border: 1px dashed #999; border-radius: 8px; padding: 8px; min-height: 20px; }`,
      js: `document.getElementById("komentar").addEventListener("input", function () {
  const isi = document.getElementById("komentar").value;

  // TODO 1: ganti innerHTML dengan cara yang aman
  document.getElementById("pratinjau").innerHTML = isi;

  // TODO 2: tampilkan jumlah karakter di #jumlah-karakter

});`
    },
    solusi: {
      js: `document.getElementById("komentar").addEventListener("input", function () {
  const isi = document.getElementById("komentar").value;

  document.getElementById("pratinjau").textContent = isi;

  document.getElementById("jumlah-karakter").textContent = isi.length;
});`
    },
    cek: [
      ['Teks biasa tampil di pratinjau.', T => { T.type('#komentar', 'Artikel yang bagus!'); return T.$('#pratinjau').textContent === 'Artikel yang bagus!'; }],
      ['Tag HTML tampil sebagai teks dan tidak dijalankan.', T => { T.type('#komentar', '<img src=x>Halo'); return T.$('#pratinjau').textContent === '<img src=x>Halo' && !T.$('#pratinjau img'); }],
      ['Jumlah karakter sesuai panjang komentar.', T => { T.type('#komentar', 'Mantap'); return T.text('#jumlah-karakter') === '6'; }]
    ]
  }
};

C['innerHTML'] = {
  teori: [
    '`innerHTML` membaca atau mengganti isi elemen dalam bentuk HTML. Teks yang diberikan diurai menjadi elemen sungguhan, sehingga `daftar.innerHTML = "<li>Satu</li>"` benar-benar membuat elemen `<li>`.',
    'Teknik yang umum adalah menyusun string HTML dengan template string di dalam perulangan, lalu memasukkannya ke halaman. Untuk kinerja yang baik, susun seluruh HTML ke dalam satu variabel terlebih dahulu dan tetapkan `innerHTML` satu kali di akhir, bukan berkali-kali di dalam perulangan.',
    'Jangan memasukkan masukan pengguna langsung ke `innerHTML`, karena HTML atau skrip berbahaya dapat ikut dijalankan. Gunakan `textContent` untuk data dari pengguna.'
  ],
  poin: [
    '`innerHTML` mengurai teks menjadi elemen HTML.',
    'Susun string dahulu, tetapkan `innerHTML` sekali.',
    'Jangan gunakan untuk masukan pengguna.'
  ],
  contoh: {
    ket: 'Daftar kartu disusun sebagai string HTML lalu dimasukkan sekaligus.',
    html: `<div id="galeri"></div>`,
    css: `${UI}
#galeri { display: flex; gap: 8px; }
.kartu { border: 1px solid #ddd; border-radius: 10px; padding: 8px; text-align: center; }`,
    js: `const kota = ["Bandung", "Medan", "Makassar"];
let html = "";

for (const k of kota) {
  html += \`<div class="kartu"><b>\${k}</b></div>\`;
}

document.getElementById("galeri").innerHTML = html;`
  },
  tantangan: {
    judul: 'Daftar tautan sumber belajar',
    latar: 'Ekstensi penyimpan tautan menyimpan alamat situs dalam array. Tautan harus ditampilkan sebagai daftar yang dapat diklik dan terbuka di tab baru.',
    tugas: [
      'Susun string HTML berisi satu `<li>` per tautan; setiap `<li>` berisi `<a>` dengan `href` alamat tersebut, `target="_blank"`, dan teks alamatnya.',
      'Masukkan string tersebut ke `#daftar-tautan` dengan `innerHTML` (sekali saja, setelah perulangan).'
    ],
    awal: {
      html: `<h3>Tautan tersimpan</h3>
<ul id="daftar-tautan"></ul>`,
      css: UI,
      js: `const tautan = [
  "https://developer.mozilla.org",
  "https://web.dev",
  "https://www.w3schools.com"
];

let html = "";

// TODO 1: susun <li><a href="..." target="_blank">...</a></li> untuk setiap tautan


// TODO 2: masukkan html ke #daftar-tautan
`
    },
    solusi: {
      js: `const tautan = [
  "https://developer.mozilla.org",
  "https://web.dev",
  "https://www.w3schools.com"
];

let html = "";

for (const t of tautan) {
  html += \`<li><a href="\${t}" target="_blank">\${t}</a></li>\`;
}

document.getElementById("daftar-tautan").innerHTML = html;`
    },
    cek: [
      ['Terdapat 3 butir daftar berisi tautan.', T => T.$$('#daftar-tautan li > a').length === 3],
      ['Setiap tautan mengarah ke alamat yang benar dan menampilkan alamatnya.', T => { const a = T.$$('#daftar-tautan a'); return a.length === 3 && a[0].getAttribute('href') === 'https://developer.mozilla.org' && a[2].textContent.trim() === 'https://www.w3schools.com'; }],
      ['Semua tautan terbuka di tab baru.', T => T.$$('#daftar-tautan a').length === 3 && T.$$('#daftar-tautan a').every(a => a.target === '_blank')]
    ]
  }
};

C['element.style'] = {
  teori: [
    'Properti `style` pada elemen mengatur gaya inline langsung dari JavaScript, misalnya `kotak.style.backgroundColor = "gold";`. Nama properti CSS yang mengandung tanda hubung ditulis dalam camelCase: `background-color` menjadi `backgroundColor`, `font-size` menjadi `fontSize`.',
    'Nilai selalu berupa string dan harus menyertakan satuan bila diperlukan: `elemen.style.width = "75%";` atau `elemen.style.width = lebar + "px";`. Menulis angka tanpa satuan untuk properti berukuran akan diabaikan.',
    'Gaya inline memiliki prioritas tinggi dan tersebar di kode JavaScript. Untuk perubahan tampilan yang bersifat tetap, seperti mode gelap, lebih baik menambah atau menghapus kelas. `element.style` paling tepat untuk nilai yang dihitung secara dinamis, seperti lebar bilah kemajuan.'
  ],
  poin: [
    'camelCase: `backgroundColor`, `fontSize`.',
    'Sertakan satuan: `"75%"`, `"120px"`.',
    'Cocok untuk nilai dinamis; untuk tema gunakan kelas.'
  ],
  contoh: {
    ket: 'Ukuran dan warna kotak diatur dari nilai penggeser.',
    html: `<input id="ukuran" type="range" min="40" max="200" value="80">
<div id="kotak"></div>`,
    css: `${UI}
#kotak { background: #ff3d8b; margin-top: 10px; border-radius: 12px; }`,
    js: `const kotak = document.getElementById("kotak");

function ubah() {
  const nilai = document.getElementById("ukuran").value;
  kotak.style.width = nilai + "px";
  kotak.style.height = nilai / 2 + "px";
  kotak.style.backgroundColor = nilai > 120 ? "#7a4dff" : "#ff3d8b";
}

document.getElementById("ukuran").addEventListener("input", ubah);
ubah();`
  },
  tantangan: {
    judul: 'Bilah kemajuan penggalangan dana',
    latar: 'Halaman penggalangan dana menampilkan bilah kemajuan berdasarkan dana yang terkumpul dari target. Bilah harus melebar sesuai persentase dan berubah menjadi hijau ketika target tercapai.',
    tugas: [
      'Hitung `persen` = terkumpul dibagi target dikali 100 (maksimal 100).',
      'Atur lebar `#isi-bilah` sesuai persen (dalam satuan `%`) dan tampilkan angka persen di `#persen`.',
      'Bila persen mencapai 100, ubah warna latar `#isi-bilah` menjadi `#12a35a`.'
    ],
    awal: {
      html: `<p>Terkumpul: <span id="persen">0</span>%</p>
<div class="bilah"><div id="isi-bilah"></div></div>
<input id="terkumpul" type="number" value="3500000">
<button id="perbarui">Perbarui</button>`,
      css: `${UI}
.bilah { width: 280px; height: 18px; background: #e5e7ef; border-radius: 999px; overflow: hidden; margin-bottom: 10px; }
#isi-bilah { height: 100%; width: 0; background: #f0a400; }`,
      js: `const target = 5000000;

function perbarui() {
  const terkumpul = Number(document.getElementById("terkumpul").value);

  // TODO 1: hitung persen (maksimal 100)
  const persen = 0;

  // TODO 2: atur lebar bilah dan tampilkan persen


  // TODO 3: jika persen 100, ubah warna bilah menjadi #12a35a

}

document.getElementById("perbarui").addEventListener("click", perbarui);
perbarui();`
    },
    solusi: {
      js: `const target = 5000000;

function perbarui() {
  const terkumpul = Number(document.getElementById("terkumpul").value);

  const persen = Math.min(100, terkumpul / target * 100);

  const bilah = document.getElementById("isi-bilah");
  bilah.style.width = persen + "%";
  document.getElementById("persen").textContent = persen;

  if (persen === 100) {
    bilah.style.backgroundColor = "#12a35a";
  }
}

document.getElementById("perbarui").addEventListener("click", perbarui);
perbarui();`
    },
    cek: [
      ['Dana 3.500.000 menampilkan 70% dan bilah selebar 70%.', T => T.text('#persen') === '70' && Math.abs(T.box('#isi-bilah').width - 196) < 2],
      ['Dana 6.000.000 dibatasi menjadi 100%.', T => { T.type('#terkumpul', '6000000'); T.click('#perbarui'); return T.text('#persen') === '100' && Math.abs(T.box('#isi-bilah').width - 280) < 2; }],
      ['Saat target tercapai, bilah berwarna hijau.', T => T.css('#isi-bilah', 'background-color') === 'rgb(18, 163, 90)']
    ]
  }
};

C['toggling classes'] = {
  teori: [
    'Setiap elemen memiliki properti `classList` untuk mengelola kelas CSS-nya. Metode `classList.toggle("nama")` menambahkan kelas bila belum ada dan menghapusnya bila sudah ada, sehingga satu baris kode cukup untuk tombol buka-tutup.',
    'Metode lain pada `classList`: `add()` menambah, `remove()` menghapus, dan `contains()` memeriksa keberadaan kelas. `toggle()` juga mengembalikan `true` bila kelas akhirnya terpasang, yang berguna untuk memperbarui teks tombol.',
    'Pendekatan ini memisahkan tanggung jawab dengan rapi: CSS mendefinisikan tampilan setiap keadaan, sedangkan JavaScript hanya mengganti keadaannya.'
  ],
  poin: [
    '`toggle()` menambah atau menghapus secara bergantian.',
    'Tampilan diatur CSS, keadaan diatur JS.',
    '`toggle()` mengembalikan `true` bila kelas terpasang.'
  ],
  contoh: {
    ket: 'Menu tarik-turun yang dibuka dan ditutup dengan `classList.toggle`.',
    html: `<button id="tombol">Menu ☰</button>
<ul id="menu" class="menu">
  <li>Profil</li>
  <li>Pengaturan</li>
  <li>Keluar</li>
</ul>`,
    css: `${UI}
.menu { display: none; border: 1px solid #ddd; border-radius: 8px; width: 160px; padding: 6px 24px; }
.menu.terbuka { display: block; }`,
    js: `document.getElementById("tombol").addEventListener("click", function () {
  const terbuka = document.getElementById("menu").classList.toggle("terbuka");
  console.log("Menu terbuka?", terbuka);
});`,
    console: true
  },
  tantangan: {
    judul: 'Mode gelap untuk aplikasi baca',
    latar: 'Pengguna aplikasi baca artikel ingin beralih ke mode gelap pada malam hari. CSS untuk kelas `gelap` pada `body` sudah disiapkan; tombol hanya perlu mengganti keadaan dan menyesuaikan teksnya.',
    tugas: [
      'Saat tombol diklik, tambahkan atau hapus kelas `gelap` pada `body` dengan `classList.toggle`.',
      'Ubah teks tombol menjadi "Mode terang" saat mode gelap aktif, dan "Mode gelap" saat tidak aktif.'
    ],
    awal: {
      html: `<button id="mode">Mode gelap</button>
<h2>Menjaga Kebiasaan Membaca</h2>
<p>Membaca 15 menit setiap hari dapat menambah wawasan secara konsisten.</p>`,
      css: `${UI}
body.gelap { background: #15161c; color: #e8e8ee; }
body.gelap button { background: #ffd24a; color: #15161c; }`,
      js: `document.getElementById("mode").addEventListener("click", function () {
  // TODO 1: toggle kelas "gelap" pada body

  // TODO 2: sesuaikan teks tombol

});`
    },
    solusi: {
      js: `document.getElementById("mode").addEventListener("click", function () {
  const gelap = document.body.classList.toggle("gelap");

  document.getElementById("mode").textContent = gelap ? "Mode terang" : "Mode gelap";
});`
    },
    cek: [
      ['Klik pertama mengaktifkan mode gelap.', T => { T.click('#mode'); return T.d.body.classList.contains('gelap') && T.css('body', 'background-color') === 'rgb(21, 22, 28)'; }],
      ['Teks tombol menjadi "Mode terang".', T => T.text('#mode') === 'Mode terang'],
      ['Klik kedua kembali ke mode terang dengan teks "Mode gelap".', T => { T.click('#mode'); return !T.d.body.classList.contains('gelap') && T.text('#mode') === 'Mode gelap'; }]
    ]
  }
};

C['classList.remove'] = {
  teori: [
    '`classList.remove("nama")` menghapus kelas dari elemen; bila kelas itu tidak ada, perintah ini tidak menimbulkan galat. Pasangannya, `classList.add("nama")`, menambahkan kelas bila belum ada. Keduanya dapat menerima beberapa nama sekaligus: `el.classList.remove("galat", "goyang")`.',
    'Berbeda dengan `toggle()`, `add()` dan `remove()` bersifat pasti: hasil akhirnya selalu sama tanpa memperhatikan keadaan sebelumnya. Sifat ini cocok ketika keadaan ditentukan oleh sebuah kondisi, misalnya menandai kolom isian sebagai galat bila tidak valid dan menghapus tanda itu bila sudah valid.',
    'Hindari mengganti seluruh atribut dengan `el.className = "..."`, karena kelas lain pada elemen tersebut ikut terhapus.'
  ],
  poin: [
    '`remove()` aman walaupun kelas tidak ada.',
    '`add()`/`remove()` untuk keadaan pasti; `toggle()` untuk bergantian.',
    'Hindari `className =` karena menghapus kelas lain.'
  ],
  contoh: {
    ket: 'Spanduk pemberitahuan ditutup dengan menghapus kelas `tampil`.',
    html: `<div id="spanduk" class="spanduk tampil">
  Aplikasi diperbarui ke versi 2.0.
  <button id="tutup">Tutup</button>
</div>`,
    css: `${UI}
.spanduk { display: none; background: #e7efff; padding: 10px; border-radius: 8px; }
.spanduk.tampil { display: flex; justify-content: space-between; align-items: center; }`,
    js: `document.getElementById("tutup").addEventListener("click", function () {
  document.getElementById("spanduk").classList.remove("tampil");
});`
  },
  tantangan: {
    judul: 'Validasi nomor ponsel',
    latar: 'Formulir pengiriman memeriksa nomor ponsel setiap kali pengguna mengetik. Nomor yang valid diawali "08" dan terdiri atas 10 sampai 13 digit. Kolom yang tidak valid diberi kelas `galat` (bingkai merah dan pesan tampil); ketika nomor sudah valid, tanda galat harus hilang.',
    tugas: [
      'Bila nomor tidak valid, tambahkan kelas `galat` pada `#ponsel`.',
      'Bila nomor valid, hapus kelas `galat` dengan `classList.remove`.',
      'Pastikan kelas `kolom` yang sudah ada pada input tidak ikut terhapus.'
    ],
    awal: {
      html: `<label for="ponsel">Nomor ponsel</label>
<input id="ponsel" class="kolom" placeholder="08xxxxxxxxxx">
<p class="pesan-galat">Nomor harus diawali 08 dan terdiri atas 10–13 digit.</p>`,
      css: `${UI}
label { display: block; margin-bottom: 4px; }
.kolom { width: 220px; }
.kolom.galat { border: 2px solid #d1372b; }
.pesan-galat { color: #d1372b; font-size: 14px; display: none; }
.galat + .pesan-galat { display: block; }`,
      js: `document.getElementById("ponsel").addEventListener("input", function () {
  const nomor = document.getElementById("ponsel").value;
  const valid = nomor.startsWith("08") && nomor.length >= 10 && nomor.length <= 13;

  // TODO: tambahkan kelas "galat" jika tidak valid, hapus jika valid

});`
    },
    solusi: {
      js: `document.getElementById("ponsel").addEventListener("input", function () {
  const nomor = document.getElementById("ponsel").value;
  const valid = nomor.startsWith("08") && nomor.length >= 10 && nomor.length <= 13;

  const kolom = document.getElementById("ponsel");
  if (valid) {
    kolom.classList.remove("galat");
  } else {
    kolom.classList.add("galat");
  }
});`
    },
    cek: [
      ['Nomor "0812" ditandai galat dan pesannya tampil.', T => { T.type('#ponsel', '0812'); return T.$('#ponsel').classList.contains('galat') && T.css('.pesan-galat', 'display') === 'block'; }],
      ['Nomor "081234567890" menghapus tanda galat.', T => { T.type('#ponsel', '081234567890'); return !T.$('#ponsel').classList.contains('galat') && T.css('.pesan-galat', 'display') === 'none'; }],
      ['Kelas `kolom` tetap ada.', T => T.$('#ponsel').classList.contains('kolom')]
    ]
  }
};

C['setTimeout'] = {
  teori: [
    '`setTimeout(fungsi, jeda)` menjadwalkan sebuah fungsi untuk dijalankan satu kali setelah jeda tertentu dalam milidetik; 1000 milidetik sama dengan 1 detik. Contohnya, `setTimeout(sembunyikan, 3000)` menjalankan `sembunyikan` tiga detik kemudian.',
    'Kode setelah `setTimeout` tidak menunggu; program langsung berlanjut, dan fungsi yang dijadwalkan dijalankan kemudian. Inilah perilaku asinkron yang paling sederhana dalam JavaScript.',
    '`setTimeout` mengembalikan sebuah nomor yang dapat diberikan ke `clearTimeout(nomor)` untuk membatalkan jadwal. Teknik ini berguna, misalnya, agar notifikasi yang muncul berturut-turut tidak tertutup terlalu cepat.'
  ],
  poin: [
    'Jeda dalam milidetik: 1000 = 1 detik.',
    'Program tidak menunggu; fungsi dijalankan belakangan.',
    '`clearTimeout(id)` membatalkan jadwal.'
  ],
  contoh: {
    ket: 'Urutan keluaran di konsol menunjukkan bahwa `setTimeout` tidak menghentikan program.',
    html: `<p id="status">Menunggu...</p>`,
    css: UI,
    js: `console.log("1. Mulai");

setTimeout(function () {
  document.getElementById("status").textContent = "Selesai setelah 1,5 detik";
  console.log("3. Fungsi terjadwal dijalankan");
}, 1500);

console.log("2. Kode ini tetap berjalan lebih dulu");`,
    console: true
  },
  tantangan: {
    judul: 'Notifikasi "Tersimpan" yang menghilang sendiri',
    latar: 'Aplikasi pencatat menampilkan notifikasi kecil "Perubahan tersimpan" setelah tombol Simpan diklik. Notifikasi itu harus hilang sendiri setelah 1,5 detik agar tidak menutupi layar.',
    tugas: [
      'Saat tombol diklik, tampilkan notifikasi dengan menambahkan kelas `tampil` pada `#toast`.',
      'Dengan `setTimeout`, hapus kelas `tampil` setelah 1500 milidetik.'
    ],
    awal: {
      html: `<button id="simpan">Simpan</button>
<div id="toast" class="toast">Perubahan tersimpan</div>`,
      css: `${UI}
.toast { position: fixed; bottom: 12px; left: 50%; transform: translateX(-50%); background: #17171f; color: white; padding: 10px 16px; border-radius: 10px; opacity: 0; }
.toast.tampil { opacity: 1; }`,
      js: `document.getElementById("simpan").addEventListener("click", function () {
  // TODO 1: tampilkan toast

  // TODO 2: sembunyikan kembali setelah 1500 ms

});`
    },
    solusi: {
      js: `document.getElementById("simpan").addEventListener("click", function () {
  const toast = document.getElementById("toast");
  toast.classList.add("tampil");

  setTimeout(function () {
    toast.classList.remove("tampil");
  }, 1500);
});`
    },
    cek: [
      ['Notifikasi tampil segera setelah diklik.', T => { T.click('#simpan'); return T.$('#toast').classList.contains('tampil'); }],
      ['Notifikasi masih tampil setelah 1 detik.', async T => { await T.wait(1000); return T.$('#toast').classList.contains('tampil'); }],
      ['Notifikasi hilang setelah sekitar 1,5 detik.', async T => { await T.wait(700); return !T.$('#toast').classList.contains('tampil'); }]
    ]
  }
};

C['addEventListener()'] = {
  teori: [
    '`elemen.addEventListener(jenis, fungsi)` memasang fungsi yang dijalankan setiap kali sebuah peristiwa (event) terjadi pada elemen tersebut. Jenis peristiwa yang umum antara lain `"click"`, `"input"`, `"change"`, `"submit"`, `"keydown"`, dan `"dblclick"`.',
    'Dibandingkan atribut `onclick` di HTML, `addEventListener` menjaga HTML tetap bersih, memungkinkan beberapa fungsi dipasang pada peristiwa yang sama, dan memusatkan perilaku di berkas JavaScript.',
    'Fungsi yang dipasang menerima objek peristiwa sebagai parameter pertama, biasanya dinamai `event` atau `e`. Objek ini berisi informasi seperti elemen sasaran (`event.target`) atau tombol keyboard yang ditekan (`event.key`).'
  ],
  poin: [
    'Bentuk: `el.addEventListener("click", fungsi)`.',
    'Lebih rapi daripada atribut `onclick` di HTML.',
    'Fungsi menerima objek `event` berisi detail peristiwa.'
  ],
  contoh: {
    ket: 'Tiga jenis peristiwa pada elemen berbeda. Coba klik, ketik, dan klik ganda.',
    html: `<button id="klik">Klik saya</button>
<input id="ketik" placeholder="Ketik sesuatu">
<p id="foto" class="foto">Klik ganda untuk menyukai</p>`,
    css: `${UI}
.foto { background: #f1f1f6; padding: 16px; border-radius: 10px; user-select: none; }`,
    js: `document.getElementById("klik").addEventListener("click", function () {
  console.log("Tombol diklik");
});

document.getElementById("ketik").addEventListener("input", function (event) {
  console.log("Isi sekarang:", event.target.value);
});

document.getElementById("foto").addEventListener("dblclick", function () {
  document.getElementById("foto").textContent = "Disukai ♥";
});`,
    console: true
  },
  tantangan: {
    judul: 'Pengatur jumlah pesanan',
    latar: 'Halaman detail produk memiliki tombol "−" dan "+" untuk mengatur jumlah pesanan. Jumlah tidak boleh kurang dari 1, dan total harga harus ikut diperbarui.',
    tugas: [
      'Pasang `addEventListener("click", ...)` pada `#kurang` dan `#tambah`.',
      '`#tambah` menambah jumlah 1; `#kurang` mengurangi 1 tetapi tidak di bawah 1.',
      'Setiap perubahan memanggil `tampilkan()` yang sudah disiapkan.'
    ],
    awal: {
      html: `<div class="atur">
  <button id="kurang">−</button>
  <span id="jumlah">1</span>
  <button id="tambah">+</button>
</div>
<p>Total: Rp<b id="total">45000</b></p>`,
      css: `${UI}
.atur { display: flex; align-items: center; gap: 12px; font-size: 20px; }`,
      js: `const harga = 45000;
let jumlah = 1;

function tampilkan() {
  document.getElementById("jumlah").textContent = jumlah;
  document.getElementById("total").textContent = harga * jumlah;
}

// TODO 1: tombol #tambah menambah jumlah


// TODO 2: tombol #kurang mengurangi jumlah, minimal 1
`
    },
    solusi: {
      js: `const harga = 45000;
let jumlah = 1;

function tampilkan() {
  document.getElementById("jumlah").textContent = jumlah;
  document.getElementById("total").textContent = harga * jumlah;
}

document.getElementById("tambah").addEventListener("click", function () {
  jumlah++;
  tampilkan();
});

document.getElementById("kurang").addEventListener("click", function () {
  if (jumlah > 1) {
    jumlah--;
  }
  tampilkan();
});`
    },
    cek: [
      ['Dua klik "+" menampilkan jumlah 3 dan total 135000.', T => { T.click('#tambah'); T.click('#tambah'); return T.text('#jumlah') === '3' && T.text('#total') === '135000'; }],
      ['Klik "−" mengurangi menjadi 2.', T => { T.click('#kurang'); return T.text('#jumlah') === '2'; }],
      ['Jumlah tidak pernah kurang dari 1.', T => { for (let i = 0; i < 5; i++) T.click('#kurang'); return T.text('#jumlah') === '1' && T.text('#total') === '45000'; }]
    ]
  }
};

C['input.value'] = {
  teori: [
    'Properti `value` pada elemen `<input>`, `<textarea>`, dan `<select>` berisi nilai yang sedang diisikan pengguna. Nilai tersebut dibaca saat diperlukan, misalnya ketika tombol diklik, dengan `document.getElementById("berat").value`.',
    'Nilai yang dibaca selalu berupa string, termasuk pada `<input type="number">`. Ubah dengan `Number()` sebelum dipakai dalam perhitungan. Bila kolom kosong, `Number("")` menghasilkan 0, sehingga periksa juga apakah kolom sudah diisi.',
    'Properti `value` juga dapat diisi dari JavaScript, misalnya `input.value = "";` untuk mengosongkan kolom setelah data dikirim.'
  ],
  poin: [
    'Baca `value` saat dibutuhkan (misalnya saat klik).',
    'Selalu string: ubah dengan `Number()`.',
    'Kosongkan dengan `input.value = ""`.'
  ],
  contoh: {
    ket: 'Konverter suhu yang membaca nilai input setiap kali pengguna mengetik.',
    html: `<input id="celsius" type="number" value="30"> °C
<p id="hasil"></p>`,
    css: UI,
    js: `function konversi() {
  const c = Number(document.getElementById("celsius").value);
  const f = c * 9 / 5 + 32;
  document.getElementById("hasil").textContent = c + " °C = " + f + " °F";
}

document.getElementById("celsius").addEventListener("input", konversi);
konversi();`
  },
  tantangan: {
    judul: 'Kalkulator indeks massa tubuh',
    latar: 'Aplikasi kesehatan puskesmas membutuhkan kalkulator IMT (indeks massa tubuh). Rumusnya: berat (kg) dibagi kuadrat tinggi (m). Hasil ditampilkan dengan satu angka di belakang koma beserta kategorinya.',
    tugas: [
      'Baca nilai `#berat` (kg) dan `#tinggi` (cm) dan ubah menjadi angka.',
      'Hitung IMT = berat / (tinggi dalam meter)², bulatkan satu desimal dengan `toFixed(1)`, tampilkan di `#imt`.',
      'Tampilkan kategori di `#kategori`: di bawah 18,5 "Kurus", di bawah 25 "Normal", selain itu "Berlebih".'
    ],
    awal: {
      html: `<label>Berat (kg) <input id="berat" type="number" value="70"></label>
<label>Tinggi (cm) <input id="tinggi" type="number" value="175"></label>
<button id="hitung">Hitung</button>
<p>IMT: <b id="imt">-</b> · <span id="kategori">-</span></p>`,
      css: `${UI}
label { display: block; margin-bottom: 6px; }`,
      js: `document.getElementById("hitung").addEventListener("click", function () {
  // TODO 1: baca berat dan tinggi sebagai angka


  // TODO 2: hitung IMT dan tampilkan dengan satu desimal


  // TODO 3: tentukan dan tampilkan kategori

});`
    },
    solusi: {
      js: `document.getElementById("hitung").addEventListener("click", function () {
  const berat = Number(document.getElementById("berat").value);
  const tinggi = Number(document.getElementById("tinggi").value) / 100;

  const imt = berat / (tinggi * tinggi);
  document.getElementById("imt").textContent = imt.toFixed(1);

  let kategori = "Berlebih";
  if (imt < 18.5) {
    kategori = "Kurus";
  } else if (imt < 25) {
    kategori = "Normal";
  }
  document.getElementById("kategori").textContent = kategori;
});`
    },
    cek: [
      ['70 kg, 175 cm → IMT 22.9, Normal.', T => { T.type('#berat', '70'); T.type('#tinggi', '175'); T.click('#hitung'); return T.text('#imt').replace(',', '.') === '22.9' && T.text('#kategori') === 'Normal'; }],
      ['45 kg, 170 cm → IMT 15.6, Kurus.', T => { T.type('#berat', '45'); T.type('#tinggi', '170'); T.click('#hitung'); return T.text('#imt').replace(',', '.') === '15.6' && T.text('#kategori') === 'Kurus'; }],
      ['90 kg, 165 cm → IMT 33.1, Berlebih.', T => { T.type('#berat', '90'); T.type('#tinggi', '165'); T.click('#hitung'); return T.text('#imt').replace(',', '.') === '33.1' && T.text('#kategori') === 'Berlebih'; }]
    ]
  }
};

C['forms'] = {
  teori: [
    'Elemen `<form>` mengelompokkan kolom-kolom isian dan tombol kirim. Ketika pengguna menekan tombol kirim atau menekan Enter di dalam kolom, browser memicu peristiwa `submit` pada formulir. Validasi bawaan seperti `required` juga diperiksa sebelum peristiwa ini terjadi.',
    'Dengan JavaScript, dengarkan peristiwa `submit` pada formulir, bukan peristiwa `click` pada tombolnya, agar pengiriman dengan tombol Enter juga tertangani: `form.addEventListener("submit", fungsi)`.',
    'Secara bawaan, mengirim formulir akan memuat ulang halaman. Pada aplikasi yang mengolah data dengan JavaScript, perilaku ini dicegah dengan `event.preventDefault()`. Setelah data diproses, formulir dapat dikosongkan dengan `form.reset()`.'
  ],
  poin: [
    'Dengarkan `submit` pada `<form>`, bukan `click` pada tombol.',
    'Panggil `event.preventDefault()` agar halaman tidak dimuat ulang.',
    '`form.reset()` mengosongkan seluruh kolom.'
  ],
  contoh: {
    ket: 'Formulir tugas: tekan Enter atau tombol Tambah. Data ditambahkan ke daftar dan formulir dikosongkan.',
    html: `<form id="form-tugas">
  <input id="tugas" placeholder="Tugas baru" required>
  <button>Tambah</button>
</form>
<ul id="daftar"></ul>`,
    css: UI,
    js: `const form = document.getElementById("form-tugas");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const isi = document.getElementById("tugas").value;
  document.getElementById("daftar").innerHTML += "<li>" + isi + "</li>";
  form.reset();
});`
  },
  tantangan: {
    judul: 'Buku tamu acara pernikahan',
    latar: 'Panitia pernikahan menyediakan buku tamu digital di tablet. Tamu mengisi nama dan ucapan, lalu menekan "Kirim". Ucapan harus muncul di daftar dan formulir dikosongkan untuk tamu berikutnya.',
    tugas: [
      'Dengarkan peristiwa `submit` pada `#buku-tamu` dan cegah halaman dimuat ulang.',
      'Tambahkan `<li>` berisi "Nama: ucapan" ke `#ucapan`.',
      'Kosongkan formulir setelah data ditambahkan.'
    ],
    awal: {
      html: `<form id="buku-tamu">
  <input id="nama" placeholder="Nama" required>
  <input id="pesan" placeholder="Ucapan" required>
  <button>Kirim</button>
</form>
<ul id="ucapan"></ul>`,
      css: `${UI}
form { display: flex; gap: 6px; flex-wrap: wrap; }`,
      js: `const form = document.getElementById("buku-tamu");

// TODO: tangani submit: cegah muat ulang, tambahkan <li>Nama: ucapan</li>, lalu kosongkan formulir
`
    },
    solusi: {
      js: `const form = document.getElementById("buku-tamu");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const nama = document.getElementById("nama").value;
  const pesan = document.getElementById("pesan").value;

  const li = document.createElement("li");
  li.textContent = nama + ": " + pesan;
  document.getElementById("ucapan").appendChild(li);

  form.reset();
});`
    },
    cek: [
      ['Mengirim formulir menambahkan "Rina: Selamat menempuh hidup baru".', async T => { T.type('#nama', 'Rina'); T.type('#pesan', 'Selamat menempuh hidup baru'); T.submit('#buku-tamu'); await T.wait(600); return T.$$('#ucapan li').some(l => l.textContent.trim() === 'Rina: Selamat menempuh hidup baru'); }],
      ['Formulir dikosongkan setelah dikirim.', T => T.$('#nama').value === '' && T.$('#pesan').value === ''],
      ['Halaman tidak dimuat ulang (ucapan sebelumnya tetap ada).', async T => { T.type('#nama', 'Dimas'); T.type('#pesan', 'Bahagia selalu'); T.submit('#buku-tamu'); await T.wait(600); return T.$$('#ucapan li').length === 2; }]
    ]
  }
};

C['event.preventDefault'] = {
  teori: [
    'Banyak peristiwa memiliki perilaku bawaan dari browser: mengirim formulir akan memuat ulang halaman, mengeklik tautan akan berpindah halaman, dan mencentang kotak akan mengubah tanda centangnya. `event.preventDefault()` membatalkan perilaku bawaan tersebut.',
    'Penggunaan yang paling umum adalah pada peristiwa `submit`. Tanpa `preventDefault()`, halaman dimuat ulang tepat setelah fungsi selesai, sehingga hasil yang ditampilkan JavaScript langsung hilang dan isian pengguna terhapus.',
    'Pemanggilan ini hanya membatalkan perilaku bawaan, bukan menghentikan fungsi. Kode setelahnya tetap dijalankan, sehingga validasi dan pemrosesan data dapat dilanjutkan.'
  ],
  poin: [
    'Membatalkan perilaku bawaan browser.',
    'Wajib pada `submit` bila data diolah dengan JavaScript.',
    'Kode setelahnya tetap berjalan.'
  ],
  contoh: {
    ket: 'Tautan yang perpindahannya dibatalkan dan diganti dengan konfirmasi di halaman.',
    html: `<a id="hapus" href="https://contoh.com/hapus-akun">Hapus akun</a>
<p id="info"></p>`,
    css: UI,
    js: `document.getElementById("hapus").addEventListener("click", function (event) {
  event.preventDefault();
  document.getElementById("info").textContent =
    "Penghapusan akun memerlukan konfirmasi email terlebih dahulu.";
});`
  },
  tantangan: {
    judul: 'Formulir pencarian yang hasilnya hilang',
    latar: 'Pada situs perpustakaan, hasil pencarian buku muncul sekejap lalu hilang, dan kata kunci yang diketik ikut terhapus. Pemeriksaan menunjukkan bahwa halaman dimuat ulang setiap kali formulir dikirim.',
    tugas: [
      'Ubah fungsi penanganan `submit` agar menerima objek peristiwa dan membatalkan perilaku bawaannya.',
      'Hasil pencarian harus tetap tampil setelah formulir dikirim.'
    ],
    console: true,
    awal: {
      html: `<form id="cari">
  <input id="kata" placeholder="Judul buku" required>
  <button>Cari</button>
</form>
<p id="hasil"></p>`,
      css: UI,
      js: `const katalog = ["Laskar Pelangi", "Bumi Manusia", "Negeri 5 Menara", "Pulang"];

// TODO: terima objek event dan cegah halaman dimuat ulang
document.getElementById("cari").addEventListener("submit", function () {
  const kata = document.getElementById("kata").value.toLowerCase();
  const cocok = katalog.filter(judul => judul.toLowerCase().includes(kata));
  document.getElementById("hasil").textContent = "Ditemukan: " + cocok.join(", ");
});`
    },
    solusi: {
      js: `const katalog = ["Laskar Pelangi", "Bumi Manusia", "Negeri 5 Menara", "Pulang"];

document.getElementById("cari").addEventListener("submit", function (event) {
  event.preventDefault();
  const kata = document.getElementById("kata").value.toLowerCase();
  const cocok = katalog.filter(judul => judul.toLowerCase().includes(kata));
  document.getElementById("hasil").textContent = "Ditemukan: " + cocok.join(", ");
});`
    },
    cek: [
      ['Hasil pencarian "bumi" tetap tampil setelah dikirim.', async T => { T.type('#kata', 'bumi'); T.submit('#cari'); await T.wait(900); return T.text('#hasil') === 'Ditemukan: Bumi Manusia'; }],
      ['Kata kunci tidak terhapus.', T => T.$('#kata') && T.$('#kata').value === 'bumi'],
      ['Tidak ada peringatan muat ulang di konsol.', T => !T.warns().some(w => /preventDefault/.test(w))]
    ]
  }
};

C['formData & .get()'] = {
  teori: [
    'Objek `FormData` mengumpulkan seluruh isian formulir sekaligus. Dibuat dengan `new FormData(form)`, objek ini membaca setiap kolom yang memiliki atribut `name`. Nilai sebuah kolom diambil dengan `.get("nama-kolom")`.',
    'Pendekatan ini lebih ringkas daripada membaca setiap kolom dengan `getElementById(...).value`, terutama untuk formulir panjang. Untuk tombol radio, `.get()` langsung mengembalikan nilai pilihan yang dicentang; untuk kotak centang yang tidak dicentang, hasilnya `null`.',
    'Atribut `name` wajib diberikan. Kolom tanpa `name` tidak ikut terkumpul dalam `FormData`. `FormData` juga dapat dikirim langsung ke server dengan `fetch`.'
  ],
  poin: [
    '`const data = new FormData(form);`',
    '`data.get("name")` membaca satu kolom; kolom wajib memiliki `name`.',
    'Radio → nilai terpilih; checkbox tidak dicentang → `null`.'
  ],
  contoh: {
    ket: 'Data formulir dibaca dengan `FormData` dan ditampilkan di konsol.',
    html: `<form id="form">
  <input name="kota" value="Padang">
  <select name="transportasi">
    <option>Pesawat</option>
    <option>Kapal</option>
  </select>
  <button>Kirim</button>
</form>`,
    css: UI,
    js: `document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(event.target);
  console.log("Kota:", data.get("kota"));
  console.log("Transportasi:", data.get("transportasi"));
});`,
    console: true
  },
  tantangan: {
    judul: 'Ringkasan pendaftaran lomba lari',
    latar: 'Panitia lomba lari 10K membutuhkan ringkasan pendaftaran yang tampil setelah peserta mengirim formulir, agar peserta dapat memeriksa kembali datanya sebelum membayar.',
    tugas: [
      'Saat formulir dikirim, cegah muat ulang dan buat objek `FormData` dari formulir.',
      'Ambil nilai `nama`, `kategori`, dan `ukuran` dengan `.get()`.',
      'Tampilkan di `#ringkasan` dengan format: `Budi · 10K · Kaus L`.'
    ],
    awal: {
      html: `<form id="daftar">
  <input name="nama" placeholder="Nama lengkap" required>
  <select name="kategori">
    <option>5K</option>
    <option>10K</option>
  </select>
  <select name="ukuran">
    <option value="M">Kaus M</option>
    <option value="L">Kaus L</option>
  </select>
  <button>Daftar</button>
</form>
<p id="ringkasan"></p>`,
      css: `${UI}
form { display: flex; gap: 6px; flex-wrap: wrap; }`,
      js: `document.getElementById("daftar").addEventListener("submit", function (event) {
  event.preventDefault();

  // TODO 1: buat FormData dari formulir


  // TODO 2 & 3: ambil nama, kategori, ukuran lalu tampilkan "Nama · Kategori · Kaus Ukuran"

});`
    },
    solusi: {
      js: `document.getElementById("daftar").addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(event.target);

  const nama = data.get("nama");
  const kategori = data.get("kategori");
  const ukuran = data.get("ukuran");
  document.getElementById("ringkasan").textContent = \`\${nama} · \${kategori} · Kaus \${ukuran}\`;
});`
    },
    cek: [
      ['Data "Budi", 10K, L menghasilkan "Budi · 10K · Kaus L".', async T => { T.type('[name=nama]', 'Budi'); T.type('[name=kategori]', '10K'); T.type('[name=ukuran]', 'L'); T.submit('#daftar'); await T.wait(500); return T.text('#ringkasan') === 'Budi · 10K · Kaus L'; }],
      ['Data lain juga terbaca: "Sari", 5K, M.', async T => { T.type('[name=nama]', 'Sari'); T.type('[name=kategori]', '5K'); T.type('[name=ukuran]', 'M'); T.submit('#daftar'); await T.wait(500); return T.text('#ringkasan') === 'Sari · 5K · Kaus M'; }]
    ]
  }
};

C['radio & checkbox inputs'] = {
  teori: [
    'Tombol radio (`type="radio"`) dipakai ketika pengguna harus memilih tepat satu dari beberapa pilihan. Radio-radio dengan atribut `name` yang sama membentuk satu kelompok, sehingga memilih satu otomatis membatalkan yang lain. Atribut `value` menentukan nilai yang dikirim.',
    'Kotak centang (`type="checkbox"`) dipakai ketika pengguna boleh memilih nol, satu, atau beberapa pilihan. Keadaan setiap kotak dibaca melalui properti `checked` yang bernilai `true` atau `false`.',
    'Untuk membaca pilihan, gunakan `document.querySelector("input[name=ukuran]:checked")` untuk radio, dan `querySelectorAll("input[name=topping]:checked")` untuk mengumpulkan semua kotak yang dicentang. Setiap input sebaiknya dibungkus `<label>` agar teksnya dapat diklik.'
  ],
  poin: [
    'Radio: satu pilihan; kelompokkan dengan `name` yang sama.',
    'Checkbox: banyak pilihan; baca `checked`.',
    'Selektor `:checked` mengambil pilihan yang aktif.'
  ],
  contoh: {
    ket: 'Memilih metode pembayaran (radio) dan opsi tambahan (checkbox).',
    html: `<p>Pembayaran:</p>
<label><input type="radio" name="bayar" value="QRIS" checked> QRIS</label>
<label><input type="radio" name="bayar" value="Transfer"> Transfer</label>
<p>Tambahan:</p>
<label><input type="checkbox" name="opsi" value="Asuransi"> Asuransi</label>
<label><input type="checkbox" name="opsi" value="Bungkus kado"> Bungkus kado</label>
<p id="hasil"></p>`,
    css: `${UI}
label { display: block; }`,
    js: `function ringkas() {
  const bayar = document.querySelector("input[name=bayar]:checked").value;
  const opsi = [];
  for (const c of document.querySelectorAll("input[name=opsi]:checked")) {
    opsi.push(c.value);
  }
  document.getElementById("hasil").textContent =
    "Bayar dengan " + bayar + (opsi.length ? " + " + opsi.join(", ") : "");
}

document.body.addEventListener("change", ringkas);
ringkas();`
  },
  tantangan: {
    judul: 'Pemesanan pizza',
    latar: 'Kedai pizza membuat formulir pemesanan daring. Pelanggan memilih satu ukuran (Kecil Rp50.000, Sedang Rp75.000, Besar Rp100.000) dan boleh memilih beberapa topping tambahan seharga Rp8.000 per topping. Total harga harus diperbarui setiap kali pilihan berubah.',
    tugas: [
      'Baca nilai ukuran yang dipilih (radio `ukuran`, nilainya adalah harga).',
      'Hitung jumlah topping yang dicentang (checkbox `topping`).',
      'Tampilkan total = harga ukuran + 8000 × jumlah topping di `#total`.'
    ],
    awal: {
      html: `<form id="pizza">
  <p><b>Ukuran</b></p>
  <label><input type="radio" name="ukuran" value="50000" checked> Kecil</label>
  <label><input type="radio" name="ukuran" value="75000"> Sedang</label>
  <label><input type="radio" name="ukuran" value="100000"> Besar</label>
  <p><b>Topping</b> (Rp8.000/topping)</p>
  <label><input type="checkbox" name="topping" value="keju"> Ekstra keju</label>
  <label><input type="checkbox" name="topping" value="jamur"> Jamur</label>
  <label><input type="checkbox" name="topping" value="sosis"> Sosis</label>
</form>
<p>Total: Rp<b id="total"></b></p>`,
      css: `${UI}
label { display: block; }
form p { margin: 8px 0 2px; }`,
      js: `function hitung() {
  // TODO 1: harga ukuran terpilih (angka)
  const harga = 0;

  // TODO 2: jumlah topping yang dicentang
  const jumlahTopping = 0;

  // TODO 3: tampilkan total
  document.getElementById("total").textContent = harga + 8000 * jumlahTopping;
}

document.getElementById("pizza").addEventListener("change", hitung);
hitung();`
    },
    solusi: {
      js: `function hitung() {
  const harga = Number(document.querySelector("input[name=ukuran]:checked").value);

  const jumlahTopping = document.querySelectorAll("input[name=topping]:checked").length;

  document.getElementById("total").textContent = harga + 8000 * jumlahTopping;
}

document.getElementById("pizza").addEventListener("change", hitung);
hitung();`
    },
    cek: [
      ['Pilihan awal (Kecil, tanpa topping) menampilkan 50000.', T => T.text('#total') === '50000'],
      ['Sedang + keju + jamur menampilkan 91000.', T => { T.click('input[value="75000"]'); T.click('input[value=keju]'); T.click('input[value=jamur]'); return T.text('#total') === '91000'; }],
      ['Besar + jamur (keju dibatalkan) menampilkan 108000.', T => { T.click('input[value="100000"]'); T.click('input[value=keju]'); return T.text('#total') === '108000'; }]
    ]
  }
};

C["'disabled' attribute"] = {
  teori: [
    'Atribut `disabled` membuat tombol atau kolom isian tidak dapat digunakan: tidak dapat diklik, tidak dapat difokuskan, dan nilainya tidak ikut terkirim bersama formulir. Browser juga menampilkannya dengan gaya redup, yang dapat disesuaikan dengan selektor CSS `:disabled`.',
    'Dari JavaScript, keadaan ini diatur melalui properti boolean `elemen.disabled = true` atau `false`. Pola yang umum adalah menonaktifkan tombol kirim sampai syarat terpenuhi, dan menonaktifkannya kembali selama proses pengiriman berlangsung agar data tidak terkirim dua kali.',
    'Berikan petunjuk yang jelas mengapa sebuah tombol tidak aktif, karena tombol nonaktif tanpa penjelasan dapat membingungkan pengguna.'
  ],
  poin: [
    '`el.disabled = true/false` dari JavaScript.',
    'Elemen nonaktif tidak dapat diklik dan tidak terkirim.',
    'Tata tampilannya dengan `:disabled`.'
  ],
  contoh: {
    ket: 'Tombol dinonaktifkan selama "pengiriman" untuk mencegah klik ganda.',
    html: `<button id="bayar">Bayar sekarang</button>
<p id="status"></p>`,
    css: `${UI}
button:disabled { background: #b8bccb; cursor: wait; }`,
    js: `const tombol = document.getElementById("bayar");

tombol.addEventListener("click", function () {
  tombol.disabled = true;
  tombol.textContent = "Memproses...";
  setTimeout(function () {
    document.getElementById("status").textContent = "Pembayaran berhasil.";
    tombol.textContent = "Lunas";
  }, 1500);
});`
  },
  tantangan: {
    judul: 'Persetujuan syarat dan ketentuan',
    latar: 'Sebelum membuat akun dompet digital, pengguna wajib menyetujui syarat dan ketentuan. Tombol "Buat akun" harus nonaktif sampai kotak persetujuan dicentang, dan kembali nonaktif bila centangnya dibatalkan.',
    tugas: [
      'Saat halaman dimuat, pastikan `#buat` nonaktif.',
      'Setiap kali `#setuju` berubah, aktifkan tombol bila dicentang dan nonaktifkan bila tidak.'
    ],
    awal: {
      html: `<label><input type="checkbox" id="setuju"> Saya telah membaca dan menyetujui syarat dan ketentuan</label>
<button id="buat">Buat akun</button>`,
      css: `${UI}
label { display: block; margin-bottom: 10px; }
button:disabled { background: #b8bccb; cursor: not-allowed; }`,
      js: `const centang = document.getElementById("setuju");
const tombol = document.getElementById("buat");

// TODO 1: nonaktifkan tombol saat halaman dimuat


// TODO 2: saat centang berubah, sesuaikan keadaan tombol
`
    },
    solusi: {
      js: `const centang = document.getElementById("setuju");
const tombol = document.getElementById("buat");

tombol.disabled = true;

centang.addEventListener("change", function () {
  tombol.disabled = !centang.checked;
});`
    },
    cek: [
      ['Awalnya tombol nonaktif.', T => T.$('#buat').disabled === true],
      ['Setelah dicentang, tombol aktif.', T => { T.click('#setuju'); return T.$('#setuju').checked && T.$('#buat').disabled === false; }],
      ['Bila centang dibatalkan, tombol kembali nonaktif.', T => { T.click('#setuju'); return !T.$('#setuju').checked && T.$('#buat').disabled === true; }]
    ]
  }
};

C['forEach()'] = {
  teori: [
    'Metode `forEach()` menjalankan sebuah fungsi satu kali untuk setiap elemen array, berurutan dari indeks 0. Fungsi tersebut menerima elemen yang sedang diproses sebagai parameter pertama dan indeksnya sebagai parameter kedua: `daftar.forEach((item, i) => { ... })`.',
    'Berbeda dengan `filter()` yang menghasilkan array baru, `forEach()` tidak mengembalikan apa pun (`undefined`). Metode ini dipakai ketika tujuannya adalah melakukan sesuatu untuk setiap elemen, misalnya menampilkannya ke halaman atau menjumlahkan nilai ke sebuah variabel. Perulangan `forEach()` juga tidak dapat dihentikan di tengah jalan dengan `break`; bila perlu berhenti lebih awal, gunakan `for...of`.',
    '`forEach()` juga tersedia pada NodeList hasil `querySelectorAll()`, sehingga sangat praktis untuk memasang event listener ke banyak tombol sekaligus: `document.querySelectorAll(".tombol").forEach(btn => btn.addEventListener("click", ...))`. HTMLCollection hasil `getElementsByClassName()` tidak memiliki metode ini.'
  ],
  poin: [
    'Bentuk: `array.forEach((item, indeks) => { ... })`.',
    'Tidak menghasilkan array baru dan tidak dapat di-`break`.',
    'Berlaku juga untuk hasil `querySelectorAll()`.'
  ],
  contoh: {
    ket: 'Papan peringkat yang disusun dengan `forEach`, memanfaatkan parameter indeks untuk nomor urut. Tombol suka memakai `forEach` pada NodeList.',
    html: `<ol id="peringkat"></ol>`,
    css: `${UI}
li { margin: 4px 0; }
li button { padding: 2px 8px; font-size: 13px; margin-left: 6px; }`,
    js: `const pemain = ["Rina", "Dimas", "Sari"];

pemain.forEach((nama, i) => {
  document.getElementById("peringkat").innerHTML +=
    \`<li>\${nama} · \${300 - i * 50} poin <button class="suka">♥</button></li>\`;
  console.log("Indeks", i, "→", nama);
});

document.querySelectorAll(".suka").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    tombol.textContent = "♥ Disukai";
  });
});`,
    console: true
  },
  tantangan: {
    judul: 'Ringkasan keranjang belanja',
    latar: 'Halaman keranjang toko daring menerima data keranjang dalam bentuk array objek. Pembeli perlu melihat setiap barang beserta subtotalnya, jumlah barang yang dibeli, dan total yang harus dibayar sebelum menekan tombol bayar.',
    tugas: [
      'Dengan `forEach`, tambahkan satu `<li>` per barang ke `#daftar` berformat `1. Kopi Susu × 2 = Rp36000` (nomor urut dari indeks + 1, subtotal = harga × jumlah).',
      'Di dalam perulangan yang sama, jumlahkan total harga dan total jumlah barang.',
      'Tampilkan total harga di `#total` dan total barang di `#jumlah-barang`.'
    ],
    awal: {
      html: `<h3>Keranjang Anda</h3>
<ul id="daftar"></ul>
<p>Jumlah barang: <b id="jumlah-barang">0</b></p>
<p>Total: Rp<b id="total">0</b></p>`,
      css: `${UI}
#daftar { list-style: none; padding: 0; }
#daftar li { border-bottom: 1px dashed #ccd; padding: 6px 0; }`,
      js: `const keranjang = [
  { nama: "Kopi Susu", harga: 18000, jumlah: 2 },
  { nama: "Roti Bakar", harga: 15000, jumlah: 1 },
  { nama: "Air Mineral", harga: 5000, jumlah: 3 }
];

let total = 0;
let jumlahBarang = 0;

// TODO 1 & 2: gunakan forEach untuk menampilkan setiap barang dan menjumlahkan total


// TODO 3: tampilkan total dan jumlah barang
`
    },
    solusi: {
      js: `const keranjang = [
  { nama: "Kopi Susu", harga: 18000, jumlah: 2 },
  { nama: "Roti Bakar", harga: 15000, jumlah: 1 },
  { nama: "Air Mineral", harga: 5000, jumlah: 3 }
];

let total = 0;
let jumlahBarang = 0;

keranjang.forEach((barang, i) => {
  const subtotal = barang.harga * barang.jumlah;
  document.getElementById("daftar").innerHTML +=
    \`<li>\${i + 1}. \${barang.nama} × \${barang.jumlah} = Rp\${subtotal}</li>\`;
  total += subtotal;
  jumlahBarang += barang.jumlah;
});

document.getElementById("total").textContent = total;
document.getElementById("jumlah-barang").textContent = jumlahBarang;`
    },
    cek: [
      ['Terdapat 3 butir barang bernomor urut 1 sampai 3.', T => { const l = T.$$('#daftar li').map(x => x.textContent.trim()); return l.length === 3 && /^1\./.test(l[0]) && /^2\./.test(l[1]) && /^3\./.test(l[2]); }],
      ['Setiap butir memuat nama, jumlah, dan subtotal yang benar.', T => { const l = T.$$('#daftar li').map(x => x.textContent.replace(/(\d)\.(\d)/g, '$1$2').replace(/\s+/g, ' ')); return l.length === 3 && /Kopi Susu × 2 = Rp\s?36000/.test(l[0]) && /Roti Bakar × 1 = Rp\s?15000/.test(l[1]) && /Air Mineral × 3 = Rp\s?15000/.test(l[2]); }],
      ['Total 66000 dan jumlah barang 6.', T => T.num('#total') === 66000 && T.num('#jumlah-barang') === 6],
      ['Perulangan memakai `forEach`.', T => /\.forEach\s*\(/.test(T.files['index.js'])]
    ]
  }
};

C['data attributes'] = {
  teori: [
    'Atribut `data-*` dipakai untuk menyimpan informasi tambahan pada elemen HTML, misalnya `<button data-id="12" data-harga="18000">`. Bagian setelah `data-` boleh dinamai bebas dengan huruf kecil dan tanda hubung. Browser tidak menampilkan atribut ini dan tidak mengubah perilaku elemen karenanya, sehingga aman dipakai sebagai "catatan" untuk JavaScript dan CSS.',
    'Aturan penamaan: di HTML, nama yang terdiri dari beberapa kata dipisahkan dengan tanda hubung (kebab-case) dan ditulis huruf kecil, misalnya `data-nama-produk` atau `data-filter-kategori`. Jangan memakai camelCase di HTML. Nama atribut HTML tidak membedakan huruf besar dan kecil, sehingga browser mengubah `data-namaProduk` menjadi `data-namaproduk`. Akibatnya `el.dataset.namaProduk` bernilai `undefined`, sedangkan yang tersedia justru `el.dataset.namaproduk`.',
    'Di JavaScript, semua atribut `data-*` dibaca melalui properti `dataset` dengan nama tanpa awalan `data-`, dan setiap tanda hubung beserta huruf sesudahnya diubah menjadi huruf besar (camelCase): `data-harga` → `el.dataset.harga`, `data-nama-produk` → `el.dataset.namaProduk`, `data-filter-kategori` → `el.dataset.filterKategori`. Arah sebaliknya juga berlaku: `el.dataset.namaProduk = "Kopi"` menghasilkan atribut `data-nama-produk="Kopi"`. Bila ingin memakai nama aslinya yang bertanda hubung, gunakan `el.getAttribute("data-nama-produk")`, dan di selektor CSS maupun `querySelector` tulis `[data-nama-produk]`. Nilai `dataset` selalu berupa string, sehingga angka perlu diubah dengan `Number()`; `delete el.dataset.status` menghapus atribut `data-status`.',
    'CSS juga dapat memakai atribut ini melalui selektor atribut, misalnya `[data-status="selesai"] { opacity: .5; }`, atau menampilkan nilainya dengan `content: attr(data-label)` pada `::before`/`::after`. Pola yang umum adalah memasang satu event listener yang sama ke banyak tombol, lalu membaca `dataset` untuk mengetahui tombol mana yang diklik dan data apa yang dibawanya.'
  ],
  poin: [
    'HTML pakai tanda hubung huruf kecil: `data-nama-produk`, bukan `data-namaProduk`.',
    'JS pakai camelCase tanpa `data-`: `el.dataset.namaProduk`; atau `getAttribute("data-nama-produk")`.',
    'Selektor CSS/`querySelector` memakai nama HTML: `[data-nama-produk]`. Nilai `dataset` selalu string.',
    'CSS: selektor `[data-status="aktif"]` dan `attr(data-…)`.'
  ],
  contoh: {
    ket: 'Pemilih ukuran kaos. Setiap tombol membawa ukuran dan stoknya sendiri dalam atribut `data-*`. CSS mencoret ukuran yang stoknya 0, dan JavaScript menandai pilihan dengan `data-dipilih`. Perhatikan tombol XL: atribut `data-nama-panjang` dibaca sebagai `dataset.namaPanjang`. Klik XL lalu lihat konsol.',
    html: `<p>Pilih ukuran:</p>
<div class="ukuran">
  <button data-ukuran="S" data-stok="4">S</button>
  <button data-ukuran="M" data-stok="0">M</button>
  <button data-ukuran="L" data-stok="12">L</button>
  <button data-ukuran="XL" data-stok="2" data-nama-panjang="Extra Large">XL</button>
</div>
<p id="info">Belum ada ukuran dipilih.</p>`,
    css: `${UI}
.ukuran { display: flex; gap: 8px; }
.ukuran button { min-width: 48px; }
.ukuran button[data-stok="0"] { background: #c9ccd6; text-decoration: line-through; cursor: not-allowed; }
.ukuran button[data-dipilih] { outline: 3px solid #ffd24a; outline-offset: 2px; }`,
    js: `document.querySelectorAll(".ukuran button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const stok = Number(btn.dataset.stok);
    // data-nama-panjang di HTML  →  dataset.namaPanjang di JS
    const nama = btn.dataset.namaPanjang || btn.dataset.ukuran;
    console.log("dataset:", JSON.stringify({ ...btn.dataset }));
    console.log('getAttribute("data-nama-panjang"):', btn.getAttribute("data-nama-panjang"));

    if (stok === 0) {
      document.getElementById("info").textContent = \`Ukuran \${nama} sedang habis.\`;
      return;
    }

    document.querySelectorAll("[data-dipilih]").forEach((b) => delete b.dataset.dipilih);
    btn.dataset.dipilih = "";
    document.getElementById("info").textContent = \`Ukuran \${nama} dipilih · sisa stok \${stok}.\`;
  });
});`,
    console: true
  },
  tantangan: {
    judul: 'Filter kategori menu kafe',
    latar: 'Menu digital sebuah kafe semakin panjang, dan pelanggan kesulitan menemukan minuman atau makanan yang mereka cari. Pemilik kafe ingin ada tombol filter per kategori. Setiap menu sudah diberi atribut `data-kategori`, kecuali dua menu yang baru ditambahkan, dan setiap tombol filter membawa atribut `data-filter-kategori`.',
    tugas: [
      'Di HTML, beri atribut `data-kategori` yang sesuai pada "Es Teh Lemon" (`teh`) dan "Roti Bakar Cokelat" (`makanan`). Lencana di samping menu akan menampilkan kategorinya.',
      'Di JavaScript, baca nilai `data-filter-kategori` dari tombol yang diklik (ingat aturan penamaan di `dataset`). Tampilkan hanya menu yang `data-kategori`-nya sama dengan nilai itu; tombol "Semua" menampilkan seluruh menu.',
      'Tandai hanya tombol yang diklik dengan `data-aktif="ya"` agar tampil menyala, dan lepaskan tanda itu dari tombol lain.'
    ],
    awal: {
      html: `<h3>Menu Kafe Senja</h3>
<div class="filter">
  <button data-filter-kategori="semua" data-aktif="ya">Semua</button>
  <button data-filter-kategori="kopi">Kopi</button>
  <button data-filter-kategori="teh">Teh</button>
  <button data-filter-kategori="makanan">Makanan</button>
</div>
<ul id="menu">
  <li data-kategori="kopi">Kopi Susu Gula Aren <b>Rp18.000</b></li>
  <li data-kategori="kopi">Americano <b>Rp15.000</b></li>
  <li data-kategori="teh">Teh Melati <b>Rp10.000</b></li>
  <!-- TODO 1: beri data-kategori yang sesuai pada dua menu berikut -->
  <li>Es Teh Lemon <b>Rp12.000</b></li>
  <li>Roti Bakar Cokelat <b>Rp16.000</b></li>
  <li data-kategori="makanan">Pisang Goreng <b>Rp12.000</b></li>
</ul>`,
      css: `${UI}
.filter { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
.filter button { background: #eef1f8; color: #1f2330; }
.filter button[data-aktif="ya"] { background: #2b6cff; color: white; }
#menu { list-style: none; padding: 0; margin: 0; }
#menu li { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px dashed #ccd; }
#menu li b { margin-left: auto; }
/* lencana kategori, diambil dari nilai data-kategori */
#menu li::after { content: attr(data-kategori); order: -1; font-size: 11px; background: #ffe9a8; border-radius: 6px; padding: 2px 6px; min-width: 52px; text-align: center; }
/* atribut hidden harus tetap menyembunyikan li walaupun li memakai display: flex */
#menu li[hidden] { display: none; }`,
      js: `const tombol = document.querySelectorAll(".filter button");
const menu = document.querySelectorAll("#menu li");

tombol.forEach((btn) => {
  btn.addEventListener("click", () => {
    // TODO 2a: ganti "" dengan nilai atribut data-filter-kategori milik tombol ini
    const pilihan = "";

    // TODO 2b: tampilkan hanya menu yang data-kategori-nya sama dengan pilihan
    //         ("semua" menampilkan seluruh menu). Petunjuk: item.hidden = true / false


    // TODO 3: tandai hanya tombol yang diklik dengan data-aktif="ya"

  });
});`
    },
    solusi: {
      html: `<h3>Menu Kafe Senja</h3>
<div class="filter">
  <button data-filter-kategori="semua" data-aktif="ya">Semua</button>
  <button data-filter-kategori="kopi">Kopi</button>
  <button data-filter-kategori="teh">Teh</button>
  <button data-filter-kategori="makanan">Makanan</button>
</div>
<ul id="menu">
  <li data-kategori="kopi">Kopi Susu Gula Aren <b>Rp18.000</b></li>
  <li data-kategori="kopi">Americano <b>Rp15.000</b></li>
  <li data-kategori="teh">Teh Melati <b>Rp10.000</b></li>
  <li data-kategori="teh">Es Teh Lemon <b>Rp12.000</b></li>
  <li data-kategori="makanan">Roti Bakar Cokelat <b>Rp16.000</b></li>
  <li data-kategori="makanan">Pisang Goreng <b>Rp12.000</b></li>
</ul>`,
      js: `const tombol = document.querySelectorAll(".filter button");
const menu = document.querySelectorAll("#menu li");

tombol.forEach((btn) => {
  btn.addEventListener("click", () => {
    const pilihan = btn.dataset.filterKategori;

    menu.forEach((item) => {
      item.hidden = pilihan !== "semua" && item.dataset.kategori !== pilihan;
    });

    tombol.forEach((b) => {
      b.dataset.aktif = b === btn ? "ya" : "tidak";
    });
  });
});`
    },
    cek: [
      ['Keenam menu memiliki `data-kategori` yang benar.', T => { const k = T.$$('#menu li').map(x => x.dataset.kategori); return k.join() === 'kopi,kopi,teh,teh,makanan,makanan'; }],
      ['Filter "Kopi" hanya menampilkan 2 menu kopi.', T => { const vis = () => T.$$('#menu li').filter(x => x.getClientRects().length && T.css(x, 'visibility') !== 'hidden'); T.click('[data-filter-kategori="kopi"]'); const v = vis(); return v.length === 2 && v.every(x => /Kopi Susu|Americano/.test(x.textContent)); }],
      ['Filter "Teh" dan "Makanan" bekerja, dan "Semua" menampilkan kembali 6 menu.', T => { const vis = () => T.$$('#menu li').filter(x => x.getClientRects().length && T.css(x, 'visibility') !== 'hidden'); T.click('[data-filter-kategori="teh"]'); const a = vis(); T.click('[data-filter-kategori="makanan"]'); const b = vis(); T.click('[data-filter-kategori="semua"]'); const c = vis(); return a.length === 2 && a.every(x => /Teh/.test(x.textContent)) && b.length === 2 && b.every(x => /Roti|Pisang/.test(x.textContent)) && c.length === 6; }],
      ['Hanya tombol yang diklik bertanda `data-aktif="ya"`.', T => { T.click('[data-filter-kategori="teh"]'); const on = T.$$('.filter button').filter(b => b.getAttribute('data-aktif') === 'ya'); const ok1 = on.length === 1 && on[0].dataset.filterKategori === 'teh'; T.click('[data-filter-kategori="kopi"]'); const on2 = T.$$('.filter button').filter(b => b.getAttribute('data-aktif') === 'ya'); return ok1 && on2.length === 1 && on2[0].dataset.filterKategori === 'kopi'; }]
    ]
  }
};

C['The event object (e)'] = {
  teori: [
    'Setiap kali sebuah event terjadi, browser memanggil function listener sambil mengirimkan satu argumen: objek event yang berisi keterangan tentang kejadian itu. Untuk menerimanya, cukup tuliskan satu parameter pada function: `btn.addEventListener("click", function (e) { ... })` atau versi arrow `(e) => { ... }`. Nama parameter bebas; `e`, `evt`, dan `event` adalah nama yang paling umum. Bila parameter itu tidak ditulis, objek event tetap dikirim, hanya saja tidak dapat dipakai.',
    'Properti yang paling sering dipakai: `e.target` adalah elemen tempat event bermula (misalnya tombol yang benar-benar diklik), sedangkan `e.currentTarget` adalah elemen tempat listener dipasang. `e.type` berisi jenis event (`"click"`, `"keydown"`, dan seterusnya), `e.key` berisi tombol keyboard yang ditekan (`"Enter"`, `"a"`, `"Escape"`), dan `e.target.value` berisi isi input yang memicu event. Objek event juga memiliki metode, misalnya `e.preventDefault()` untuk mencegah perilaku bawaan browser.',
    'Karena event "menggelembung" (bubbling) dari elemen yang diklik ke elemen induknya, cukup satu listener pada elemen induk untuk menangani banyak tombol di dalamnya. Teknik ini disebut event delegation: listener membaca `e.target` (sering bersama `e.target.closest("li")` dan atribut `data-*`) untuk mengetahui tombol mana yang diklik. Keuntungannya, elemen yang ditambahkan belakangan otomatis ikut tertangani tanpa perlu memasang listener baru.'
  ],
  poin: [
    '`function (e) { }`: `e` diisi otomatis oleh browser; namanya bebas.',
    '`e.target` = elemen yang diklik; `e.currentTarget` = elemen pemilik listener.',
    '`e.key` untuk keyboard, `e.target.value` untuk input, `e.preventDefault()` untuk mencegah bawaan.',
    'Event delegation: satu listener di induk + `e.target`.'
  ],
  contoh: {
    ket: 'Pelacak event. Klik di berbagai bagian kotak (judul, tombol, atau area kosong): `e.target` berubah mengikuti elemen yang diklik, sedangkan `e.currentTarget` selalu kotak itu. Ketik di input untuk melihat `e.key` dan `e.target.value`.',
    html: `<div id="area" class="area">
  <h4>Kotak pelacak</h4>
  <button>Tombol</button>
  <span class="lencana">lencana</span>
</div>
<input id="ketik" placeholder="Ketik sesuatu di sini">
<p id="info">Klik kotak atau ketik di input.</p>`,
    css: `${UI}
.area { border: 2px dashed #8aa4ff; border-radius: 10px; padding: 10px 14px; margin-bottom: 10px; cursor: pointer; }
.area h4 { margin: 0 0 8px; }
.lencana { background: #ffe9a8; border-radius: 6px; padding: 3px 8px; margin-left: 8px; }
#info { background: #f2f4fa; border-radius: 8px; padding: 8px 10px; font-family: monospace; }`,
    js: `const info = document.getElementById("info");

document.getElementById("area").addEventListener("click", function (e) {
  info.textContent =
    \`e.type: \${e.type} · e.target: <\${e.target.tagName.toLowerCase()}> · e.currentTarget: <\${e.currentTarget.tagName.toLowerCase()}>\`;
  console.log("diklik:", e.target.tagName, "| posisi:", e.offsetX, e.offsetY);
});

document.getElementById("ketik").addEventListener("keydown", (e) => {
  info.textContent = \`e.type: \${e.type} · e.key: "\${e.key}"\`;
});

document.getElementById("ketik").addEventListener("input", (event) => {
  console.log("e.target.value:", event.target.value);
});`,
    console: true
  },
  tantangan: {
    judul: 'Daftar tugas dengan satu listener',
    latar: 'Aplikasi daftar tugas sederhana memasang listener ke setiap tombol satu per satu. Akibatnya, tugas yang baru ditambahkan tidak bisa ditandai selesai atau dihapus. Tim memutuskan memakai event delegation: satu listener pada daftar yang membaca objek event untuk mengetahui tombol mana yang diklik.',
    tugas: [
      'Pasang satu listener `click` pada `#tugas`, lalu gunakan `e.target` dan atribut `data-aksi` untuk mengetahui tombol yang diklik.',
      'Tombol `data-aksi="selesai"` menandai (atau membatalkan tanda) tugasnya dengan kelas `selesai`; tombol `data-aksi="hapus"` menghapus tugasnya. Petunjuk: `e.target.closest("li")`.',
      'Saat tombol Enter ditekan di `#baru` (periksa `e.key`), tambahkan tugas baru berisi teks input ke daftar, lalu kosongkan input. Input kosong tidak ditambahkan.'
    ],
    awal: {
      html: `<h3>Tugas Hari Ini</h3>
<input id="baru" placeholder="Tambah tugas lalu tekan Enter">
<ul id="tugas">
  <li><span>Bayar tagihan listrik</span> <button data-aksi="selesai">Selesai</button> <button data-aksi="hapus">Hapus</button></li>
  <li><span>Kirim laporan mingguan</span> <button data-aksi="selesai">Selesai</button> <button data-aksi="hapus">Hapus</button></li>
  <li><span>Beli galon air</span> <button data-aksi="selesai">Selesai</button> <button data-aksi="hapus">Hapus</button></li>
</ul>`,
      css: `${UI}
#baru { width: 100%; box-sizing: border-box; margin-bottom: 8px; }
#tugas { list-style: none; padding: 0; margin: 0; }
#tugas li { display: flex; align-items: center; gap: 6px; padding: 8px 0; border-bottom: 1px dashed #ccd; }
#tugas li span { flex: 1; }
#tugas button { padding: 4px 10px; font-size: 13px; }
#tugas button[data-aksi="hapus"] { background: #e5484d; }
#tugas li.selesai span { text-decoration: line-through; opacity: .5; }`,
      js: `const daftar = document.getElementById("tugas");
const input = document.getElementById("baru");

// Menghasilkan elemen <li> baru; tambahkan dengan daftar.append(buatTugas("teks"))
function buatTugas(teks) {
  const li = document.createElement("li");
  li.innerHTML = '<span></span> <button data-aksi="selesai">Selesai</button> <button data-aksi="hapus">Hapus</button>';
  li.querySelector("span").textContent = teks;
  return li;
}

// TODO 1 & 2: pasang SATU listener "click" pada daftar. Terima objek event (e),
//             lalu gunakan e.target dan data-aksi untuk menandai selesai atau menghapus


// TODO 3: saat Enter ditekan di input (periksa e.key), tambahkan tugas baru dan kosongkan input
`
    },
    solusi: {
      js: `const daftar = document.getElementById("tugas");
const input = document.getElementById("baru");

// Menghasilkan elemen <li> baru; tambahkan dengan daftar.append(buatTugas("teks"))
function buatTugas(teks) {
  const li = document.createElement("li");
  li.innerHTML = '<span></span> <button data-aksi="selesai">Selesai</button> <button data-aksi="hapus">Hapus</button>';
  li.querySelector("span").textContent = teks;
  return li;
}

daftar.addEventListener("click", function (e) {
  const aksi = e.target.dataset.aksi;
  const li = e.target.closest("li");

  if (aksi === "selesai") li.classList.toggle("selesai");
  if (aksi === "hapus") li.remove();
});

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && input.value.trim() !== "") {
    daftar.append(buatTugas(input.value.trim()));
    input.value = "";
  }
});`
    },
    cek: [
      ['Tombol "Selesai" mencoret tugasnya, dan klik kedua membatalkannya.', T => {
        const coret = li => [li, li.querySelector('span')].some(x => x && /line-through/.test(T.css(x, 'text-decoration-line')));
        const li = T.$$('#tugas li')[0]; if (!li) return false;
        T.click(li.querySelector('[data-aksi="selesai"]')); const a = coret(li);
        T.click(li.querySelector('[data-aksi="selesai"]')); const b = coret(li);
        return a && !b && !coret(T.$$('#tugas li')[1]);
      }],
      ['Tombol "Hapus" menghapus tugas yang tepat.', T => {
        const before = T.$$('#tugas li').length; const li = T.$$('#tugas li')[1]; if (!li) return false;
        T.click(li.querySelector('[data-aksi="hapus"]'));
        const txt = T.text('#tugas');
        return T.$$('#tugas li').length === before - 1 && !/Kirim laporan mingguan/.test(txt) && /Bayar tagihan listrik/.test(txt);
      }],
      ['Enter di input menambah tugas baru dan mengosongkan input; input kosong tidak ditambahkan.', T => {
        const inp = T.$('#baru'); if (!inp) return false;
        const enter = () => ['keydown', 'keypress', 'keyup'].forEach(t => inp.dispatchEvent(new T.w.KeyboardEvent(t, {key:'Enter', code:'Enter', keyCode:13, which:13, bubbles:true})));
        const n0 = T.$$('#tugas li').length;
        T.type(inp, 'Siram tanaman'); enter();
        const items = T.$$('#tugas li'); const ok1 = items.length === n0 + 1 && /Siram tanaman/.test(items[items.length - 1].textContent) && inp.value === '';
        T.type(inp, ''); enter();
        return ok1 && T.$$('#tugas li').length === n0 + 1;
      }],
      ['Tugas baru juga bisa ditandai selesai dan dihapus.', T => {
        const inp = T.$('#baru'); if (!inp) return false;
        T.type(inp, 'Tugas uji'); ['keydown', 'keypress', 'keyup'].forEach(t => inp.dispatchEvent(new T.w.KeyboardEvent(t, {key:'Enter', code:'Enter', keyCode:13, which:13, bubbles:true})));
        const li = T.$$('#tugas li').find(x => /Tugas uji/.test(x.textContent)); if (!li) return false;
        const sel = li.querySelector('[data-aksi="selesai"]'), del = li.querySelector('[data-aksi="hapus"]'); if (!sel || !del) return false;
        T.click(sel); const coret = [li, li.querySelector('span')].some(x => x && /line-through/.test(T.css(x, 'text-decoration-line')));
        T.click(del);
        return coret && !T.$$('#tugas li').some(x => /Tugas uji/.test(x.textContent));
      }],
      ['Kode memakai objek event (`e.target` dan `e.key`).', T => { const js = T.files['index.js'].replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''); return /\.target\b/.test(js) && /\.key\b/.test(js); }]
    ]
  }
};
})();
