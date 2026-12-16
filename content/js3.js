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
// kode JS tanpa komentar dan isi string, untuk memeriksa sintaks yang dipakai
const kode = (T, f = 'index.js') => (T.files[f] || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/(["'])(?:\\.|(?!\1)[^\\\n])*\1/g, '""');
const ev = (T, s) => { try { return T.w.eval(s); } catch (e) { return undefined; } };
const noErr = T => T.errors().length === 0;
const lis = (T, s) => T.$$(s).map(x => x.textContent.replace(/\s+/g, ' ').trim());

// =============================== Object destructuring ===============================
C['Object destructuring'] = {
  teori: [
    'Destructuring objek adalah cara singkat mengambil beberapa properti sebuah objek sekaligus menjadikannya variabel: `const { nama, harga } = produk;` sama artinya dengan `const nama = produk.nama; const harga = produk.harga;`. Nama variabel di dalam kurung kurawal harus sama dengan nama properti; properti yang tidak ada akan bernilai `undefined`.',
    'Nama variabel dapat diganti dengan titik dua, misalnya `const { kota: domisili } = user;` membuat variabel `domisili` dari properti `kota`. Nilai bawaan dapat diberikan dengan tanda sama dengan: `const { stok = 0 } = produk;` dipakai bila properti `stok` tidak ada.',
    'Destructuring juga dapat ditulis langsung di parameter fungsi: `function kartu({ nama, harga }) { ... }`. Pola ini sangat umum ketika memproses array berisi objek, karena isi fungsi menjadi lebih pendek dan jelas properti apa saja yang dipakai.'
  ],
  poin: [
    '`const { a, b } = obj;` mengambil `obj.a` dan `obj.b`.',
    'Ganti nama: `{ kota: domisili }`; nilai bawaan: `{ stok = 0 }`.',
    'Bisa langsung di parameter: `function f({ nama }) { }`.'
  ],
  contoh: {
    ket: 'Data profil diurai dengan destructuring, termasuk mengganti nama dan memberi nilai bawaan. Ubah isi objek `pengguna` lalu perhatikan kartunya.',
    html: `<div class="kartu" id="kartu"></div>`,
    css: `${UI}
.kartu { border: 1px solid #d5d8e3; border-radius: 12px; padding: 12px 16px; max-width: 320px; }
.kartu h3 { margin: 0 0 4px; }
.kartu p { margin: 2px 0; color: #5d5d69; }`,
    js: `const pengguna = { nama: "Rina Putri", kota: "Bandung", pekerjaan: "Desainer UI" };

const { nama, kota: domisili, pekerjaan, pengikut = 0 } = pengguna;
console.log(nama, "|", domisili, "|", pengikut);

document.getElementById("kartu").innerHTML = \`
  <h3>\${nama}</h3>
  <p>\${pekerjaan} · \${domisili}</p>
  <p>\${pengikut} pengikut</p>\`;`,
    console: true
  },
  tantangan: {
    judul: 'Kartu tim di halaman "Tentang Kami"',
    latar: 'Halaman "Tentang Kami" sebuah startup menampilkan kartu setiap anggota tim dari sebuah array objek. Fungsi `buatKartu` masih mengembalikan teks kosong, sehingga halaman belum menampilkan apa pun.',
    tugas: [
      'Di dalam `buatKartu`, ambil `nama`, `peran`, dan `kota` dari objek anggota dengan destructuring (di parameter atau di baris pertama fungsi).',
      'Kembalikan HTML `<article class="kartu"><h3>nama</h3><p>peran · kota</p></article>`.',
      'Anggota tanpa properti `kota` harus menampilkan "Remote" (gunakan nilai bawaan pada destructuring).'
    ],
    awal: {
      html: `<h2>Tim Kami</h2>
<div id="tim"></div>`,
      css: `${UI}
#tim { display: flex; gap: 10px; flex-wrap: wrap; }
.kartu { border: 1px solid #d5d8e3; border-radius: 12px; padding: 10px 14px; width: 150px; }
.kartu h3 { margin: 0 0 4px; font-size: 16px; }
.kartu p { margin: 0; color: #5d5d69; font-size: 13px; }`,
      js: `const tim = [
  { nama: "Rina", peran: "Desainer UI", kota: "Bandung" },
  { nama: "Dimas", peran: "Frontend", kota: "Yogyakarta" },
  { nama: "Sari", peran: "Backend" }
];

function buatKartu(anggota) {
  // TODO: ambil nama, peran, dan kota (bawaan "Remote") dengan destructuring,
  //       lalu kembalikan HTML kartunya
  return "";
}

let html = "";
tim.forEach((anggota) => {
  html += buatKartu(anggota);
});
document.getElementById("tim").innerHTML = html;`
    },
    solusi: {
      js: `const tim = [
  { nama: "Rina", peran: "Desainer UI", kota: "Bandung" },
  { nama: "Dimas", peran: "Frontend", kota: "Yogyakarta" },
  { nama: "Sari", peran: "Backend" }
];

function buatKartu({ nama, peran, kota = "Remote" }) {
  return \`<article class="kartu"><h3>\${nama}</h3><p>\${peran} · \${kota}</p></article>\`;
}

let html = "";
tim.forEach((anggota) => {
  html += buatKartu(anggota);
});
document.getElementById("tim").innerHTML = html;`
    },
    cek: [
      ['Tiga kartu tampil dengan nama yang benar.', T => { const h = lis(T, '#tim .kartu h3'); return h.join() === 'Rina,Dimas,Sari'; }],
      ['Setiap kartu menampilkan "peran · kota".', T => { const p = lis(T, '#tim .kartu p'); return p.length === 3 && /Desainer UI\s*·\s*Bandung/.test(p[0]) && /Frontend\s*·\s*Yogyakarta/.test(p[1]); }],
      ['Anggota tanpa kota menampilkan "Remote".', T => /Backend\s*·\s*Remote/.test(lis(T, '#tim .kartu p')[2] || '')],
      ['Kode memakai destructuring objek.', T => /(const|let|var)\s*\{[^}]*\}\s*=|\(\s*\{[^}]*\}\s*\)|function\s*\w*\s*\(\s*\{/.test(kode(T))]
    ]
  }
};

// =============================== .map() ===============================
C['.map()'] = {
  teori: [
    'Metode `map()` membuat array baru dengan menjalankan sebuah fungsi pada setiap elemen array asal. Nilai yang dikembalikan (`return`) fungsi itu menjadi elemen array baru, sehingga panjang hasilnya selalu sama dengan panjang array asal: `const ganda = [1, 2, 3].map((n) => n * 2); // [2, 4, 6]`.',
    'Array asal tidak berubah. Inilah bedanya dengan `forEach()`: `forEach` hanya menjalankan sesuatu untuk setiap elemen dan tidak menghasilkan apa pun, sedangkan `map` menghasilkan array baru yang dapat disimpan ke variabel atau diproses lebih lanjut. Lupa menulis `return` di dalam kurung kurawal akan menghasilkan array berisi `undefined`.',
    'Pemakaian yang sangat umum adalah mengubah data menjadi potongan HTML: `menu.map((m) => \\`<li>${m.nama}</li>\\`)`, lalu menggabungkannya dengan `.join("")` sebelum dimasukkan ke `innerHTML`.'
  ],
  poin: [
    '`map` menghasilkan array baru dengan panjang yang sama.',
    'Array asal tidak berubah; jangan lupa `return`.',
    'Pola render: `data.map(...).join("")`.'
  ],
  contoh: {
    ket: 'Harga diubah menjadi harga diskon, dan data menu diubah menjadi elemen `<li>`. Lihat konsol: array asal tetap sama.',
    html: `<ul id="menu"></ul>`,
    css: UI,
    js: `const menu = [
  { nama: "Es Kopi", harga: 20000 },
  { nama: "Matcha", harga: 25000 },
  { nama: "Croissant", harga: 18000 }
];

const diskon = menu.map((m) => ({ nama: m.nama, harga: m.harga * 0.8 }));
console.log("asal:", JSON.stringify(menu.map((m) => m.harga)));
console.log("diskon:", JSON.stringify(diskon.map((m) => m.harga)));

document.getElementById("menu").innerHTML = diskon
  .map((m) => \`<li>\${m.nama}: Rp\${m.harga}</li>\`)
  .join("");`,
    console: true
  },
  tantangan: {
    judul: 'Harga termasuk PPN di kasir',
    latar: 'Mesin kasir menyimpan harga sebelum pajak. Struk harus menampilkan harga setelah PPN 11%, tetapi data asli tidak boleh berubah karena dipakai untuk laporan pajak.',
    tugas: [
      'Buat `hargaPPN` dengan `.map()`: setiap elemen berupa objek `{ nama, harga }` dengan harga = `Math.round(harga * 1.11)`.',
      'Array `produk` asal tidak boleh berubah.',
      'Kode render di bawahnya sudah siap memakai `hargaPPN`.'
    ],
    awal: {
      html: `<h3>Struk</h3>
<ul id="struk"></ul>`,
      css: UI,
      js: `const produk = [
  { nama: "Sabun", harga: 12000 },
  { nama: "Sampo", harga: 25000 },
  { nama: "Pasta gigi", harga: 9000 }
];

// TODO: buat hargaPPN dengan .map(), harga = Math.round(harga * 1.11)
const hargaPPN = [];

hargaPPN.forEach((p) => {
  document.getElementById("struk").innerHTML += \`<li>\${p.nama}: Rp\${p.harga}</li>\`;
});`
    },
    solusi: {
      js: `const produk = [
  { nama: "Sabun", harga: 12000 },
  { nama: "Sampo", harga: 25000 },
  { nama: "Pasta gigi", harga: 9000 }
];

const hargaPPN = produk.map((p) => ({ nama: p.nama, harga: Math.round(p.harga * 1.11) }));

hargaPPN.forEach((p) => {
  document.getElementById("struk").innerHTML += \`<li>\${p.nama}: Rp\${p.harga}</li>\`;
});`
    },
    cek: [
      ['Struk menampilkan 3 produk dengan harga termasuk PPN.', T => { const l = lis(T, '#struk li'); return l.length === 3 && /Sabun:\s*Rp13320/.test(l[0]) && /Sampo:\s*Rp27750/.test(l[1]) && /Pasta gigi:\s*Rp9990/.test(l[2]); }],
      ['Array `produk` asal tidak berubah.', T => ev(T, 'produk.map(p => p.harga).join()') === '12000,25000,9000'],
      ['Kode memakai `.map()`.', T => /\.map\s*\(/.test(kode(T))]
    ]
  }
};

// =============================== .join() ===============================
C['.join()'] = {
  teori: [
    'Metode `join()` menggabungkan semua elemen array menjadi satu string. Argumennya adalah pemisah yang disisipkan di antara elemen: `["Kopi", "Teh"].join(", ")` menghasilkan `"Kopi, Teh"`. Tanpa argumen, pemisah bawaannya adalah koma tanpa spasi.',
    'Ketika array berisi potongan HTML dimasukkan langsung ke `innerHTML`, JavaScript mengubahnya menjadi string dengan koma sebagai pemisah, sehingga muncul koma yang tidak diinginkan di halaman. Karena itu pola render yang benar adalah `.map(...).join("")`, yaitu digabung tanpa pemisah.',
    'Kebalikan dari `join()` adalah `split()` pada string: `"a,b,c".split(",")` menghasilkan array `["a", "b", "c"]`.'
  ],
  poin: [
    '`arr.join(", ")` → string dengan pemisah.',
    'Untuk HTML gunakan `.join("")` agar tidak muncul koma.',
    'Kebalikannya: `"a,b".split(",")`.'
  ],
  contoh: {
    ket: 'Satu array dengan berbagai pemisah, serta perbedaan memasukkan array HTML dengan dan tanpa `.join("")`.',
    html: `<p id="tag"></p>
<p>Tanpa join:</p><ul id="salah"></ul>
<p>Dengan join(""):</p><ul id="benar"></ul>`,
    css: UI,
    js: `const topik = ["HTML", "CSS", "JavaScript"];

console.log(topik.join());
console.log(topik.join(" · "));
console.log(topik.join("\\n"));

document.getElementById("tag").textContent = "#" + topik.join(" #");

const items = topik.map((t) => \`<li>\${t}</li>\`);
document.getElementById("salah").innerHTML = items;          // koma ikut tampil
document.getElementById("benar").innerHTML = items.join("");`,
    console: true
  },
  tantangan: {
    judul: 'Ringkasan pesanan untuk dikirim lewat chat',
    latar: 'Kedai kopi menerima pesanan online. Barista butuh dua tampilan: satu kalimat ringkas yang bisa disalin ke chat, dan daftar pesanan di layar dapur. Daftar di layar dapur saat ini dipenuhi koma yang membingungkan.',
    tugas: [
      'Tampilkan di `#ringkas` teks "Pesanan: Es Kopi Susu, Matcha Latte, Roti Bakar" dengan `.join(", ")`.',
      'Perbaiki `#dapur` agar daftar `<li>` tampil tanpa koma (gunakan `.join("")`).'
    ],
    awal: {
      html: `<p id="ringkas"></p>
<h4>Layar dapur</h4>
<ul id="dapur"></ul>`,
      css: UI,
      js: `const pesanan = ["Es Kopi Susu", "Matcha Latte", "Roti Bakar"];

// TODO 1: tampilkan "Pesanan: ..." dengan nama-nama dipisah koma dan spasi
document.getElementById("ringkas").textContent = "Pesanan: ";

// TODO 2: perbaiki agar tidak muncul koma di antara <li>
document.getElementById("dapur").innerHTML = pesanan.map((p) => \`<li>\${p}</li>\`);`
    },
    solusi: {
      js: `const pesanan = ["Es Kopi Susu", "Matcha Latte", "Roti Bakar"];

document.getElementById("ringkas").textContent = "Pesanan: " + pesanan.join(", ");

document.getElementById("dapur").innerHTML = pesanan.map((p) => \`<li>\${p}</li>\`).join("");`
    },
    cek: [
      ['Ringkasan berbunyi "Pesanan: Es Kopi Susu, Matcha Latte, Roti Bakar".', T => T.text('#ringkas') === 'Pesanan: Es Kopi Susu, Matcha Latte, Roti Bakar'],
      ['Layar dapur menampilkan 3 butir tanpa koma.', T => T.$$('#dapur li').length === 3 && !T.text('#dapur').includes(',')],
      ['Kode memakai `.join()`.', T => /\.join\s*\(/.test(kode(T))]
    ]
  }
};

// =============================== Function expressions ===============================
C['Function expressions'] = {
  teori: [
    'Fungsi di JavaScript adalah sebuah nilai, sama seperti angka atau string. Function expression adalah fungsi yang disimpan ke dalam variabel: `const hitung = function (a, b) { return a + b; };`. Fungsi ini dipanggil lewat nama variabelnya, `hitung(2, 3)`. Bentuk ini berbeda dari function declaration (`function hitung(a, b) {...}`) yang berdiri sendiri.',
    'Perbedaan pentingnya adalah hoisting. Function declaration "diangkat" sehingga dapat dipanggil sebelum baris definisinya. Function expression yang disimpan di `const` atau `let` belum dapat dipakai sebelum baris tersebut dijalankan; memanggilnya lebih awal menghasilkan galat `Cannot access ... before initialization`.',
    'Karena fungsi adalah nilai, fungsi dapat dikirim sebagai argumen ke fungsi lain (callback), misalnya `tombol.addEventListener("click", function () {...})`, atau disimpan sebagai properti objek. Function expression juga menjadi dasar arrow function.'
  ],
  poin: [
    '`const f = function (x) { ... };` lalu `f(1)`.',
    'Tidak bisa dipanggil sebelum baris definisinya (beda dengan declaration).',
    'Fungsi adalah nilai: bisa jadi argumen atau properti objek.'
  ],
  contoh: {
    ket: 'Fungsi disimpan di variabel, di objek, dan dikirim sebagai argumen. Coba pindahkan baris `console.log(sapa("Budi"))` ke paling atas dan lihat galatnya di konsol.',
    html: `<p id="hasil"></p>`,
    css: UI,
    js: `const sapa = function (nama) {
  return "Halo, " + nama + "!";
};
console.log(sapa("Budi"));

const kalkulator = {
  tambah: function (a, b) { return a + b; },
  kali: function (a, b) { return a * b; }
};
console.log(kalkulator.tambah(2, 3), kalkulator.kali(4, 5));

function jalankan(fungsi, nilai) {
  return fungsi(nilai);
}
document.getElementById("hasil").textContent = jalankan(sapa, "Sari");`,
    console: true
  },
  tantangan: {
    judul: 'Kalkulator diskon yang macet',
    latar: 'Halaman promo toko memakai kalkulator diskon. Seorang rekan menulis ulang fungsinya, tetapi kini halaman memunculkan galat dan harga awal tidak tampil.',
    tugas: [
      'Tulis `hitungDiskon` sebagai function expression yang disimpan di `const`, menerima `harga` dan `persen`, dan mengembalikan harga setelah diskon.',
      'Perbaiki urutan kode sehingga harga awal (diskon 10%) tampil tanpa galat saat halaman dimuat.',
      'Tombol "Hitung" menghitung ulang memakai persen dari input.'
    ],
    awal: {
      html: `<p>Harga: Rp150000</p>
<label>Diskon (%) <input id="persen" type="number" value="25"></label>
<button id="hitung">Hitung</button>
<p>Harga akhir: Rp<b id="akhir">-</b></p>`,
      css: UI,
      js: `const harga = 150000;

tampilkan(10);

// TODO 1: ubah menjadi function expression yang disimpan di const hitungDiskon
//         (harga, persen) => harga setelah dipotong persen%


const tampilkan = function (persen) {
  document.getElementById("akhir").textContent = hitungDiskon(harga, persen);
};

// TODO 2: pindahkan pemanggilan tampilkan(10) agar tidak terjadi galat

document.getElementById("hitung").addEventListener("click", function () {
  tampilkan(Number(document.getElementById("persen").value));
});`
    },
    solusi: {
      js: `const harga = 150000;

const hitungDiskon = function (harga, persen) {
  return harga - (harga * persen) / 100;
};

const tampilkan = function (persen) {
  document.getElementById("akhir").textContent = hitungDiskon(harga, persen);
};

tampilkan(10);

document.getElementById("hitung").addEventListener("click", function () {
  tampilkan(Number(document.getElementById("persen").value));
});`
    },
    cek: [
      ['Harga awal dengan diskon 10% (135000) tampil tanpa galat.', T => T.text('#akhir') === '135000' && noErr(T)],
      ['Tombol "Hitung" memakai persen dari input (25% → 112500).', T => { T.click('#hitung'); return T.text('#akhir') === '112500'; }],
      ['`hitungDiskon` adalah function expression di `const`.', T => /const\s+hitungDiskon\s*=\s*function\b/.test(kode(T)) && ev(T, 'typeof hitungDiskon') === 'function']
    ]
  }
};

// =============================== Arrow functions ===============================
C['Arrow functions'] = {
  teori: [
    'Arrow function adalah cara menulis function expression yang lebih ringkas: `const tambah = (a, b) => { return a + b; };`. Kata `function` diganti dengan tanda panah `=>` setelah daftar parameter.',
    'Bila isi fungsi hanya satu ekspresi, kurung kurawal dan `return` boleh dihilangkan, sehingga nilainya dikembalikan secara implisit: `const tambah = (a, b) => a + b;`. Bila parameternya tepat satu, tanda kurung juga boleh dihilangkan: `const ganda = n => n * 2;`. Untuk fungsi tanpa parameter, tulis `() => ...`. Untuk mengembalikan objek secara implisit, bungkus objeknya dengan kurung: `() => ({ ok: true })`.',
    'Arrow function sangat cocok sebagai callback, misalnya `harga.map(h => h * 2)` atau `tombol.addEventListener("click", () => {...})`. Satu perbedaan penting: arrow function tidak memiliki `this` sendiri, sehingga tidak dipakai sebagai constructor maupun ketika membutuhkan `this` dari elemen pemicu event.'
  ],
  poin: [
    '`(a, b) => a + b` mengembalikan nilai secara implisit.',
    'Satu parameter: `n => n * 2`; tanpa parameter: `() => ...`.',
    'Pakai `{ }` + `return` bila isi lebih dari satu baris; objek: `() => ({...})`.'
  ],
  contoh: {
    ket: 'Fungsi yang sama ditulis dalam tiga bentuk, serta arrow function sebagai callback `map` dan `filter`.',
    html: `<p id="hasil"></p>`,
    css: UI,
    js: `const luas1 = function (p, l) { return p * l; };
const luas2 = (p, l) => { return p * l; };
const luas3 = (p, l) => p * l;
console.log(luas1(3, 4), luas2(3, 4), luas3(3, 4));

const kuadrat = n => n * n;
const angka = [1, 2, 3, 4, 5, 6];
const genapKuadrat = angka.filter(n => n % 2 === 0).map(kuadrat);
console.log(genapKuadrat);

const buatProfil = (nama) => ({ nama, aktif: true });
document.getElementById("hasil").textContent = JSON.stringify(buatProfil("Rina"));`,
    console: true
  },
  tantangan: {
    judul: 'Rapikan utilitas aplikasi kebugaran',
    latar: 'Aplikasi kebugaran memiliki tiga fungsi bantu yang ditulis panjang. Tim sepakat menulis ulang semuanya sebagai arrow function agar konsisten dengan sisa kode.',
    tugas: [
      'Ubah `kaloriLari`, `sapa`, dan callback di dalam `filter` menjadi arrow function. Hasil di halaman harus tetap sama.',
      'Gunakan return implisit (tanpa kurung kurawal dan tanpa `return`) untuk ketiganya.',
      'Setelah selesai, kata `function` tidak boleh tersisa di `index.js`.'
    ],
    awal: {
      html: `<p id="sapa"></p>
<p>Kalori lari 30 menit: <b id="kalori"></b></p>
<p>Latihan berat: <b id="berat"></b></p>`,
      css: UI,
      js: `const kaloriLari = function (menit) {
  return menit * 11;
};

const sapa = function (nama) {
  return "Semangat, " + nama + "!";
};

const latihan = [
  { nama: "Jalan santai", intensitas: 2 },
  { nama: "HIIT", intensitas: 9 },
  { nama: "Yoga", intensitas: 3 },
  { nama: "Lari interval", intensitas: 8 }
];
const berat = latihan.filter(function (l) {
  return l.intensitas >= 7;
});

document.getElementById("sapa").textContent = sapa("Dimas");
document.getElementById("kalori").textContent = kaloriLari(30);
document.getElementById("berat").textContent = berat.map((l) => l.nama).join(", ");`
    },
    solusi: {
      js: `const kaloriLari = (menit) => menit * 11;

const sapa = (nama) => "Semangat, " + nama + "!";

const latihan = [
  { nama: "Jalan santai", intensitas: 2 },
  { nama: "HIIT", intensitas: 9 },
  { nama: "Yoga", intensitas: 3 },
  { nama: "Lari interval", intensitas: 8 }
];
const berat = latihan.filter((l) => l.intensitas >= 7);

document.getElementById("sapa").textContent = sapa("Dimas");
document.getElementById("kalori").textContent = kaloriLari(30);
document.getElementById("berat").textContent = berat.map((l) => l.nama).join(", ");`
    },
    cek: [
      ['Halaman tetap menampilkan hasil yang benar.', T => T.text('#sapa') === 'Semangat, Dimas!' && T.text('#kalori') === '330' && T.text('#berat') === 'HIIT, Lari interval'],
      ['Tidak ada kata `function` tersisa di `index.js`.', T => !/\bfunction\b/.test(kode(T))],
      ['Ketiga fungsi memakai return implisit.', T => { const k = kode(T); return /kaloriLari\s*=\s*\(?\s*\w+\s*\)?\s*=>\s*[^{\s]/.test(k) && /sapa\s*=\s*\(?\s*\w+\s*\)?\s*=>\s*[^{\s]/.test(k) && /filter\s*\(\s*\(?\s*\w+\s*\)?\s*=>\s*[^{\s]/.test(k); }]
    ]
  }
};

// =============================== .reduce() ===============================
C['.reduce()'] = {
  teori: [
    'Metode `reduce()` "meringkas" seluruh isi array menjadi satu nilai, misalnya total, rata-rata, atau sebuah objek. Bentuknya `array.reduce((akumulator, elemen) => ..., nilaiAwal)`. Fungsi dijalankan untuk setiap elemen; nilai yang dikembalikan menjadi akumulator untuk elemen berikutnya, dan akumulator terakhir menjadi hasil `reduce`.',
    'Contoh menjumlahkan harga: `keranjang.reduce((total, item) => total + item.harga, 0)`. Angka `0` adalah nilai awal akumulator. Selalu tuliskan nilai awal: tanpa nilai awal, elemen pertama dipakai sebagai akumulator, yang keliru bila elemennya berupa objek dan galat bila array kosong.',
    '`reduce` juga dapat membangun objek, misalnya menghitung jumlah per kategori: `data.reduce((hitung, d) => { hitung[d.kategori] = (hitung[d.kategori] || 0) + 1; return hitung; }, {})`.'
  ],
  poin: [
    '`arr.reduce((acc, x) => acc + x, 0)`.',
    'Nilai yang di-`return` menjadi akumulator berikutnya.',
    'Selalu beri nilai awal (`0`, `{}`, `[]`).'
  ],
  contoh: {
    ket: 'Total belanja, item termahal, dan jumlah item per kategori dihitung dengan `reduce`. Lihat langkah akumulatornya di konsol.',
    html: `<p>Total: Rp<b id="total"></b></p>
<p id="kategori"></p>`,
    css: UI,
    js: `const belanja = [
  { nama: "Beras", harga: 65000, kategori: "pokok" },
  { nama: "Minyak", harga: 38000, kategori: "pokok" },
  { nama: "Cokelat", harga: 15000, kategori: "camilan" }
];

const total = belanja.reduce((acc, item) => {
  console.log("acc:", acc, "+", item.harga);
  return acc + item.harga;
}, 0);
document.getElementById("total").textContent = total;

const perKategori = belanja.reduce((hitung, item) => {
  hitung[item.kategori] = (hitung[item.kategori] || 0) + 1;
  return hitung;
}, {});
document.getElementById("kategori").textContent = JSON.stringify(perKategori);`,
    console: true
  },
  tantangan: {
    judul: 'Ringkasan keranjang di halaman checkout',
    latar: 'Halaman checkout perlu menampilkan total harga dan jumlah barang. Data keranjang berisi harga satuan dan kuantitas setiap barang.',
    tugas: [
      'Hitung `totalHarga` (jumlah `harga × qty`) dengan `.reduce()` dan nilai awal 0.',
      'Hitung `jumlahBarang` (jumlah semua `qty`) dengan `.reduce()`.',
      'Tampilkan keduanya di `#total` dan `#jumlah`.'
    ],
    awal: {
      html: `<p>Jumlah barang: <b id="jumlah">0</b></p>
<p>Total: Rp<b id="total">0</b></p>`,
      css: UI,
      js: `const keranjang = [
  { nama: "Kaos", harga: 85000, qty: 2 },
  { nama: "Topi", harga: 60000, qty: 1 },
  { nama: "Kaus kaki", harga: 15000, qty: 3 }
];

// TODO 1: totalHarga dengan reduce
// TODO 2: jumlahBarang dengan reduce
// TODO 3: tampilkan keduanya
`
    },
    solusi: {
      js: `const keranjang = [
  { nama: "Kaos", harga: 85000, qty: 2 },
  { nama: "Topi", harga: 60000, qty: 1 },
  { nama: "Kaus kaki", harga: 15000, qty: 3 }
];

const totalHarga = keranjang.reduce((total, item) => total + item.harga * item.qty, 0);
const jumlahBarang = keranjang.reduce((jumlah, item) => jumlah + item.qty, 0);

document.getElementById("total").textContent = totalHarga;
document.getElementById("jumlah").textContent = jumlahBarang;`
    },
    cek: [
      ['Total harga 275000.', T => T.num('#total') === 275000],
      ['Jumlah barang 6.', T => T.num('#jumlah') === 6],
      ['Kode memakai `.reduce()` dengan nilai awal.', T => /\.reduce\s*\([\s\S]*,\s*0\s*\)/.test(kode(T))]
    ]
  }
};

// =============================== Default parameters ===============================
C['Default parameters'] = {
  teori: [
    'Parameter bawaan (default parameter) memberi nilai cadangan pada parameter fungsi yang tidak diisi saat fungsi dipanggil: `function sapa(nama = "Tamu") { ... }`. Pemanggilan `sapa()` memakai `"Tamu"`, sedangkan `sapa("Rina")` memakai `"Rina"`.',
    'Nilai bawaan hanya dipakai bila argumennya `undefined` (tidak dikirim atau dikirim `undefined`). Nilai lain seperti `0`, `""`, atau `null` tetap dipakai apa adanya. Parameter bawaan juga boleh memakai parameter sebelumnya, misalnya `function luas(p, l = p) {...}` untuk persegi.',
    'Sebelum fitur ini ada, nilai cadangan biasanya ditulis manual di dalam fungsi, misalnya `nama = nama || "Tamu"`. Parameter bawaan lebih jelas karena nilai cadangannya terlihat langsung di definisi fungsi.'
  ],
  poin: [
    '`function f(x = 10) { }`: `f()` memakai 10.',
    'Hanya aktif bila argumennya `undefined`.',
    'Boleh memakai parameter sebelumnya: `(p, l = p)`.'
  ],
  contoh: {
    ket: 'Fungsi pembuat tombol dengan teks dan warna bawaan. Coba panggil dengan argumen yang berbeda.',
    html: `<div id="area"></div>`,
    css: `${UI}
#area { display: flex; gap: 8px; }`,
    js: `function buatTombol(teks = "Klik saya", warna = "#2b6cff") {
  const btn = document.createElement("button");
  btn.textContent = teks;
  btn.style.background = warna;
  document.getElementById("area").append(btn);
}

buatTombol();
buatTombol("Simpan");
buatTombol("Hapus", "#e5484d");
buatTombol(undefined, "#12a35a");

const luas = (p, l = p) => p * l;
console.log("persegi:", luas(4), "persegi panjang:", luas(4, 6));`,
    console: true
  },
  tantangan: {
    judul: 'Format harga untuk toko multi-mata-uang',
    latar: 'Toko daring mulai menjual ke luar negeri. Fungsi `formatHarga` dipanggil dengan jumlah argumen yang berbeda-beda, dan saat ini sebagian harga tampil sebagai "undefined".',
    tugas: [
      'Beri `formatHarga` parameter bawaan: `mataUang` bawaan `"Rp"` dan `desimal` bawaan `0`.',
      'Jangan mengubah pemanggilan fungsinya; semua baris di daftar harus tampil benar.'
    ],
    awal: {
      html: `<ul id="harga"></ul>`,
      css: UI,
      js: `// TODO: beri nilai bawaan mataUang = "Rp" dan desimal = 0
function formatHarga(jumlah, mataUang, desimal) {
  return mataUang + jumlah.toFixed(desimal);
}

const hasil = [
  formatHarga(15000),
  formatHarga(12.5, "$", 2),
  formatHarga(7000, "IDR "),
  formatHarga(3.999, "€", 1)
];

document.getElementById("harga").innerHTML = hasil.map((h) => \`<li>\${h}</li>\`).join("");`
    },
    solusi: {
      js: `function formatHarga(jumlah, mataUang = "Rp", desimal = 0) {
  return mataUang + jumlah.toFixed(desimal);
}

const hasil = [
  formatHarga(15000),
  formatHarga(12.5, "$", 2),
  formatHarga(7000, "IDR "),
  formatHarga(3.999, "€", 1)
];

document.getElementById("harga").innerHTML = hasil.map((h) => \`<li>\${h}</li>\`).join("");`
    },
    cek: [
      ['"Rp15000" tampil untuk pemanggilan tanpa mata uang.', T => (lis(T, '#harga li')[0] || '') === 'Rp15000'],
      ['Semua baris tampil benar ($12.50, IDR 7000, €4.0).', T => { const l = lis(T, '#harga li'); return l[1] === '$12.50' && l[2] === 'IDR 7000' && l[3] === '€4.0'; }],
      ['Nilai bawaan ditulis sebagai parameter bawaan.', T => /formatHarga\s*(=\s*)?\(?[^)]*mataUang\s*=\s*""[^)]*desimal\s*=\s*0/.test(kode(T)) || /function\s+formatHarga\s*\([^)]*=\s*""[^)]*=\s*0/.test(kode(T))]
    ]
  }
};

// =============================== Ternary operator ===============================
C['Ternary operator'] = {
  teori: [
    'Operator ternary adalah bentuk singkat if/else yang menghasilkan nilai: `kondisi ? nilaiJikaBenar : nilaiJikaSalah`. Contohnya `const label = stok > 0 ? "Tersedia" : "Habis";`. Disebut ternary karena melibatkan tiga bagian.',
    'Karena menghasilkan nilai, ternary dapat dipakai di tempat yang membutuhkan nilai, misalnya saat mengisi variabel, sebagai argumen fungsi, atau di dalam template string: `` `<span class="${aktif ? "on" : "off"}">` ``. Sebaliknya, if/else adalah pernyataan yang lebih cocok untuk menjalankan beberapa perintah.',
    'Ternary sebaiknya dipakai untuk pilihan yang sederhana. Ternary bertingkat (`a ? x : b ? y : z`) memang sah, tetapi cepat sulit dibaca; untuk lebih dari dua kemungkinan, if/else biasanya lebih jelas.'
  ],
  poin: [
    '`kondisi ? a : b` menghasilkan a atau b.',
    'Cocok di variabel, argumen, dan template string.',
    'Hindari ternary bertingkat yang panjang.'
  ],
  contoh: {
    ket: 'Label stok dan ongkos kirim ditentukan dengan ternary, termasuk di dalam template string.',
    html: `<ul id="produk"></ul>`,
    css: `${UI}
.ada { color: #13804b; } .habis { color: #c4372d; }`,
    js: `const produk = [
  { nama: "Tumbler", stok: 4, harga: 120000 },
  { nama: "Totebag", stok: 0, harga: 45000 }
];

produk.forEach((p) => {
  const ongkir = p.harga >= 100000 ? 0 : 15000;
  document.getElementById("produk").innerHTML += \`
    <li class="\${p.stok > 0 ? "ada" : "habis"}">
      \${p.nama} - \${p.stok > 0 ? "Tersedia" : "Habis"} - ongkir \${ongkir === 0 ? "gratis" : "Rp" + ongkir}
    </li>\`;
});`
  },
  tantangan: {
    judul: 'Status pembayaran di dasbor penjual',
    latar: 'Dasbor penjual menampilkan daftar pesanan. Penjual ingin langsung melihat mana yang sudah lunas, dan pesanan di atas Rp100.000 mendapat gratis ongkir.',
    tugas: [
      'Isi `status` dengan "Lunas" bila `dibayar` true, selain itu "Belum bayar", menggunakan ternary.',
      'Beri `<li>` kelas `lunas` atau `tunggak` sesuai status (ternary di dalam template string).',
      'Isi `ongkir` dengan 0 bila `total` minimal 100000, selain itu 15000.'
    ],
    awal: {
      html: `<ul id="pesanan"></ul>`,
      css: `${UI}
li { padding: 4px 0; }
.lunas { color: #13804b; }
.tunggak { color: #c4372d; font-weight: bold; }`,
      js: `const pesanan = [
  { kode: "A01", total: 150000, dibayar: true },
  { kode: "A02", total: 60000, dibayar: false },
  { kode: "A03", total: 95000, dibayar: true }
];

pesanan.forEach((p) => {
  // TODO 1: status dengan ternary
  const status = "";
  // TODO 3: ongkir dengan ternary
  const ongkir = 15000;
  // TODO 2: kelas "lunas" atau "tunggak" dengan ternary di dalam template string
  document.getElementById("pesanan").innerHTML +=
    \`<li class="">\${p.kode} - \${status} - ongkir Rp\${ongkir}</li>\`;
});`
    },
    solusi: {
      js: `const pesanan = [
  { kode: "A01", total: 150000, dibayar: true },
  { kode: "A02", total: 60000, dibayar: false },
  { kode: "A03", total: 95000, dibayar: true }
];

pesanan.forEach((p) => {
  const status = p.dibayar ? "Lunas" : "Belum bayar";
  const ongkir = p.total >= 100000 ? 0 : 15000;
  document.getElementById("pesanan").innerHTML +=
    \`<li class="\${p.dibayar ? "lunas" : "tunggak"}">\${p.kode} - \${status} - ongkir Rp\${ongkir}</li>\`;
});`
    },
    cek: [
      ['Status tampil "Lunas" / "Belum bayar" dengan benar.', T => { const l = lis(T, '#pesanan li'); return l.length === 3 && /A01 - Lunas/.test(l[0]) && /A02 - Belum bayar/.test(l[1]) && /A03 - Lunas/.test(l[2]); }],
      ['Kelas `lunas`/`tunggak` sesuai status.', T => { const c = T.$$('#pesanan li').map(x => x.className.trim()); return c.join() === 'lunas,tunggak,lunas'; }],
      ['Ongkir 0 untuk total ≥ 100000, selain itu 15000.', T => { const l = lis(T, '#pesanan li'); return /Rp0$/.test(l[0]) && /Rp15000$/.test(l[1]) && /Rp15000$/.test(l[2]); }],
      ['Kode memakai operator ternary.', T => /\?[^?:;]+:/.test(kode(T).replace(/\?\./g, ''))]
    ]
  }
};

// =============================== Rest parameters ===============================
C['Rest parameters'] = {
  teori: [
    'Parameter rest ditulis dengan tiga titik sebelum nama parameter, misalnya `function total(...angka) { ... }`. Semua argumen yang dikirim ke parameter itu dikumpulkan menjadi sebuah array sungguhan, sehingga fungsi dapat menerima jumlah argumen yang tidak tetap: `total(1, 2)` maupun `total(5, 10, 15, 20)`.',
    'Parameter rest dapat digabung dengan parameter biasa, asalkan rest berada di posisi terakhir: `function rapor(nama, ...nilai) {...}`. Pemanggilan `rapor("Budi", 80, 90)` menghasilkan `nama = "Budi"` dan `nilai = [80, 90]`. Karena hasilnya array, metode seperti `reduce`, `map`, dan `length` langsung dapat dipakai.',
    'Tiga titik yang sama juga dipakai oleh spread operator, tetapi dengan peran berlawanan: rest mengumpulkan banyak nilai menjadi satu array (di parameter), sedangkan spread menyebarkan isi array menjadi nilai-nilai terpisah (saat memanggil atau membuat array/objek).'
  ],
  poin: [
    '`function f(...args)`: semua argumen menjadi array.',
    'Rest harus parameter terakhir: `(nama, ...nilai)`.',
    'Rest = mengumpulkan; spread = menyebarkan.'
  ],
  contoh: {
    ket: 'Fungsi menerima jumlah argumen yang berbeda-beda. Lihat isi array rest di konsol.',
    html: `<p id="hasil"></p>`,
    css: UI,
    js: `function jumlahkan(...angka) {
  console.log("angka =", JSON.stringify(angka));
  return angka.reduce((t, n) => t + n, 0);
}

console.log(jumlahkan(1, 2));
console.log(jumlahkan(5, 10, 15, 20));

function sapaSemua(salam, ...nama) {
  return nama.map((n) => \`\${salam}, \${n}!\`).join(" ");
}
document.getElementById("hasil").textContent = sapaSemua("Halo", "Rina", "Dimas", "Sari");`,
    console: true
  },
  tantangan: {
    judul: 'Rata-rata nilai di aplikasi rapor',
    latar: 'Guru memasukkan nilai ulangan yang jumlahnya berbeda untuk setiap siswa. Fungsi `rataRata` harus menerima nama siswa diikuti nilai sebanyak apa pun.',
    tugas: [
      'Ubah `rataRata` agar menerima `nama` dan parameter rest `...nilai`.',
      'Kembalikan teks "nama: rata-rata" dengan satu angka di belakang koma (gunakan `.toFixed(1)`).'
    ],
    awal: {
      html: `<ul id="rapor"></ul>`,
      css: UI,
      js: `// TODO: terima nama dan ...nilai, lalu kembalikan "nama: rata-rata" (toFixed(1))
function rataRata(nama) {
  return nama + ": -";
}

const hasil = [
  rataRata("Budi", 80, 90),
  rataRata("Sari", 75, 88, 92, 100),
  rataRata("Dimas", 67)
];
document.getElementById("rapor").innerHTML = hasil.map((h) => \`<li>\${h}</li>\`).join("");`
    },
    solusi: {
      js: `function rataRata(nama, ...nilai) {
  const total = nilai.reduce((t, n) => t + n, 0);
  return nama + ": " + (total / nilai.length).toFixed(1);
}

const hasil = [
  rataRata("Budi", 80, 90),
  rataRata("Sari", 75, 88, 92, 100),
  rataRata("Dimas", 67)
];
document.getElementById("rapor").innerHTML = hasil.map((h) => \`<li>\${h}</li>\`).join("");`
    },
    cek: [
      ['Budi 85.0, Sari 88.8, Dimas 67.0.', T => lis(T, '#rapor li').join('|') === 'Budi: 85.0|Sari: 88.8|Dimas: 67.0'],
      ['Fungsi juga benar untuk jumlah nilai lain.', T => ev(T, 'rataRata("Uji", 50, 60, 70, 80, 90)') === 'Uji: 70.0'],
      ['Kode memakai parameter rest.', T => /\(\s*\w+\s*,\s*\.\.\.\w+\s*\)/.test(kode(T))]
    ]
  }
};

// =============================== The spread operator ===============================
C['The spread operator'] = {
  teori: [
    'Spread operator (`...`) "menyebarkan" isi sebuah array atau objek di tempat yang membutuhkan banyak nilai. Untuk array: `[...a, ...b]` menggabungkan dua array, `[...daftar]` membuat salinan, dan `[...daftar, "baru"]` membuat array baru dengan tambahan elemen tanpa mengubah array asal.',
    'Untuk objek: `{ ...profil, kota: "Surabaya" }` menyalin semua properti `profil` lalu menimpa `kota`. Properti yang ditulis belakangan menang. Pola ini dipakai untuk memperbarui data tanpa mengubah objek aslinya.',
    'Spread juga menyebarkan isi array menjadi argumen terpisah, misalnya `Math.max(...harga)` untuk mencari nilai terbesar. Salinan yang dibuat dengan spread bersifat dangkal (shallow): objek di dalamnya masih dipakai bersama.'
  ],
  poin: [
    'Gabung/salin array: `[...a, ...b]`, `[...a]`.',
    'Perbarui objek: `{ ...obj, kunci: nilaiBaru }`.',
    'Sebagai argumen: `Math.max(...angka)`.'
  ],
  contoh: {
    ket: 'Menggabungkan playlist, menambah lagu tanpa mengubah aslinya, memperbarui profil, dan mencari durasi terpanjang.',
    html: `<p id="hasil"></p>`,
    css: UI,
    js: `const pagi = ["Bento", "Kopi Dangdut"];
const malam = ["Sempurna", "Akad"];

const semua = [...pagi, ...malam];
const tambahan = [...pagi, "Laskar Pelangi"];
console.log("semua:", semua.join(", "));
console.log("pagi tetap:", pagi.join(", "), "| tambahan:", tambahan.join(", "));

const profil = { nama: "Rina", kota: "Bandung" };
const pindah = { ...profil, kota: "Surabaya" };
console.log(JSON.stringify(profil), "→", JSON.stringify(pindah));

const durasi = [214, 189, 260, 198];
document.getElementById("hasil").textContent = "Lagu terpanjang: " + Math.max(...durasi) + " detik";`,
    console: true
  },
  tantangan: {
    judul: 'Playlist bersama tanpa merusak aslinya',
    latar: 'Aplikasi musik membuat playlist "Road trip" dari gabungan dua playlist milik dua teman. Playlist milik masing-masing teman tidak boleh ikut berubah.',
    tugas: [
      'Buat `roadTrip` berisi semua lagu `rina` lalu `dimas`, ditambah "Laskar Pelangi" di akhir, dengan spread.',
      'Buat `profilBaru` dari `profil` dengan `kota` diganti "Malang" memakai spread objek.',
      'Tampilkan durasi terpanjang dengan `Math.max(...durasi)`.'
    ],
    awal: {
      html: `<p>Road trip: <span id="playlist"></span></p>
<p>Kota: <span id="kota"></span></p>
<p>Terpanjang: <span id="maks"></span> detik</p>`,
      css: UI,
      js: `const rina = ["Bento", "Kopi Dangdut"];
const dimas = ["Sempurna", "Akad"];
const profil = { nama: "Rina", kota: "Bandung" };
const durasi = [214, 189, 260, 198];

// TODO 1: gabungkan rina + dimas + "Laskar Pelangi" dengan spread
const roadTrip = rina;
roadTrip.push("Laskar Pelangi");

// TODO 2: salin profil dengan kota "Malang" memakai spread objek
const profilBaru = profil;
profilBaru.kota = "Malang";

document.getElementById("playlist").textContent = roadTrip.join(", ");
document.getElementById("kota").textContent = profilBaru.kota;
// TODO 3: durasi terpanjang
document.getElementById("maks").textContent = "";`
    },
    solusi: {
      js: `const rina = ["Bento", "Kopi Dangdut"];
const dimas = ["Sempurna", "Akad"];
const profil = { nama: "Rina", kota: "Bandung" };
const durasi = [214, 189, 260, 198];

const roadTrip = [...rina, ...dimas, "Laskar Pelangi"];

const profilBaru = { ...profil, kota: "Malang" };

document.getElementById("playlist").textContent = roadTrip.join(", ");
document.getElementById("kota").textContent = profilBaru.kota;
document.getElementById("maks").textContent = Math.max(...durasi);`
    },
    cek: [
      ['Playlist road trip berisi 5 lagu dengan urutan yang benar.', T => T.text('#playlist') === 'Bento, Kopi Dangdut, Sempurna, Akad, Laskar Pelangi'],
      ['Playlist `rina` dan `dimas` tidak berubah.', T => ev(T, 'rina.join()') === 'Bento,Kopi Dangdut' && ev(T, 'dimas.join()') === 'Sempurna,Akad'],
      ['Profil baru berkota Malang, profil asal tetap Bandung.', T => T.text('#kota') === 'Malang' && ev(T, 'profil.kota') === 'Bandung' && ev(T, 'profilBaru.nama') === 'Rina'],
      ['Durasi terpanjang 260.', T => T.text('#maks') === '260' && /Math\.max\s*\(\s*\.\.\./.test(kode(T))]
    ]
  }
};

// =============================== Short-circuiting ===============================
C['Short-circuiting'] = {
  teori: [
    'Operator `||` dan `&&` tidak selalu menghasilkan `true` atau `false`; keduanya mengembalikan salah satu nilai yang dibandingkan, dan berhenti memeriksa begitu hasilnya sudah pasti (short-circuit). `a || b` mengembalikan `a` bila `a` truthy, selain itu `b`. `a && b` mengembalikan `a` bila `a` falsy, selain itu `b`.',
    'Karena itu `||` sering dipakai untuk nilai cadangan: `const nama = input || "Tamu";`. Sedangkan `&&` dipakai untuk menjalankan sesuatu hanya bila kondisi terpenuhi: `sudahLogin && tampilkanMenu();`. Bagian kanan tidak dijalankan sama sekali bila bagian kiri sudah menentukan hasil.',
    'Hati-hati: `||` menganggap `0` dan `""` sebagai falsy, sehingga `stok || "tidak diketahui"` akan mengganti stok 0. Untuk kasus ini gunakan operator nullish `??`, yang hanya mengganti `null` dan `undefined`. Hati-hati pula memakai `&&` di dalam template string: bila kondisinya `false`, teks "false" ikut tampil.'
  ],
  poin: [
    '`a || b`: nilai cadangan bila `a` falsy.',
    '`a && b()`: jalankan `b` hanya bila `a` truthy.',
    '`??` hanya mengganti `null`/`undefined` (0 dan "" tetap).'
  ],
  contoh: {
    ket: 'Nilai cadangan dengan `||`, aksi bersyarat dengan `&&`, dan bedanya dengan `??` untuk angka 0.',
    html: `<p id="sapa"></p>
<p id="stok"></p>
<div id="lencana"></div>`,
    css: UI,
    js: `const pengguna = { nama: "", premium: true, stok: 0 };

document.getElementById("sapa").textContent = "Halo, " + (pengguna.nama || "Tamu");

pengguna.premium && document.getElementById("lencana").append("⭐ Anggota premium");

console.log("stok || :", pengguna.stok || "tidak diketahui");
console.log("stok ?? :", pengguna.stok ?? "tidak diketahui");
document.getElementById("stok").textContent = "Stok: " + (pengguna.stok ?? "tidak diketahui");`,
    console: true
  },
  tantangan: {
    judul: 'Kartu pengguna dengan data yang tidak lengkap',
    latar: 'Data pengguna di forum komunitas sering tidak lengkap: ada yang belum mengisi nama tampilan atau bio. Kartu pengguna harus tetap rapi, dan lencana terverifikasi hanya muncul untuk pengguna yang terverifikasi.',
    tugas: [
      'Tampilkan `nama` atau "Pengguna anonim" bila kosong, dengan `||`.',
      'Tampilkan `bio` atau "Belum ada bio." bila kosong, dengan `||`.',
      'Tambahkan lencana (`buatLencana()`) ke kartu hanya untuk pengguna `terverifikasi`, dengan `&&`.'
    ],
    awal: {
      html: `<div id="daftar"></div>`,
      css: `${UI}
#daftar { display: grid; gap: 8px; max-width: 360px; }
.kartu { border: 1px solid #d5d8e3; border-radius: 10px; padding: 8px 12px; }
.kartu h4 { margin: 0; } .kartu p { margin: 4px 0 0; color: #5d5d69; }
.lencana { display: inline-block; margin-top: 6px; background: #e6f6ee; color: #13804b; border-radius: 6px; padding: 2px 8px; font-size: 12px; }`,
      js: `const pengguna = [
  { nama: "rina_dev", bio: "Suka CSS.", terverifikasi: true },
  { nama: "", bio: "", terverifikasi: false },
  { nama: "dimas", bio: "", terverifikasi: true }
];

function buatLencana() {
  const span = document.createElement("span");
  span.className = "lencana";
  span.textContent = "✔ Terverifikasi";
  return span;
}

pengguna.forEach((u) => {
  const kartu = document.createElement("div");
  kartu.className = "kartu";
  const h4 = document.createElement("h4");
  const p = document.createElement("p");
  // TODO 1 & 2: gunakan || untuk nilai cadangan
  h4.textContent = u.nama;
  p.textContent = u.bio;
  kartu.append(h4, p);
  // TODO 3: tambahkan lencana hanya untuk yang terverifikasi, dengan &&

  document.getElementById("daftar").append(kartu);
});`
    },
    solusi: {
      js: `const pengguna = [
  { nama: "rina_dev", bio: "Suka CSS.", terverifikasi: true },
  { nama: "", bio: "", terverifikasi: false },
  { nama: "dimas", bio: "", terverifikasi: true }
];

function buatLencana() {
  const span = document.createElement("span");
  span.className = "lencana";
  span.textContent = "✔ Terverifikasi";
  return span;
}

pengguna.forEach((u) => {
  const kartu = document.createElement("div");
  kartu.className = "kartu";
  const h4 = document.createElement("h4");
  const p = document.createElement("p");
  h4.textContent = u.nama || "Pengguna anonim";
  p.textContent = u.bio || "Belum ada bio.";
  kartu.append(h4, p);
  u.terverifikasi && kartu.append(buatLencana());
  document.getElementById("daftar").append(kartu);
});`
    },
    cek: [
      ['Nama kosong diganti "Pengguna anonim".', T => lis(T, '.kartu h4').join('|') === 'rina_dev|Pengguna anonim|dimas'],
      ['Bio kosong diganti "Belum ada bio."', T => lis(T, '.kartu p').join('|') === 'Suka CSS.|Belum ada bio.|Belum ada bio.'],
      ['Lencana hanya muncul di kartu pengguna terverifikasi.', T => { const k = T.$$('.kartu'); return k.length === 3 && !!k[0].querySelector('.lencana') && !k[1].querySelector('.lencana') && !!k[2].querySelector('.lencana') && !/false/.test(T.text('#daftar')); }],
      ['Kode memakai `||` dan `&&`.', T => /\|\|/.test(kode(T)) && /&&/.test(kode(T))]
    ]
  }
};

// =============================== Methods & 'this' ===============================
C["Methods & 'this'"] = {
  teori: [
    'Metode adalah fungsi yang disimpan sebagai properti sebuah objek. Cara menulis yang paling ringkas: `const kucing = { nama: "Oyen", sapa() { return "Meong!"; } };`, lalu dipanggil dengan `kucing.sapa()`. Sebenarnya Anda sudah sering memakai metode: `"teks".toUpperCase()`, `daftar.push(x)`, dan `document.getElementById(...)` semuanya adalah metode milik sebuah objek.',
    'Di dalam metode, kata kunci `this` menunjuk ke objek yang memanggil metode tersebut, yaitu objek yang tertulis sebelum titik. Pada `keranjang.total()`, `this` adalah `keranjang`, sehingga metode dapat membaca dan mengubah data objeknya sendiri (`this.item`, `this.pembeli`) dan memanggil metode lain (`this.total()`) tanpa menyebut nama variabelnya. Karena itu metode yang sama tetap benar walaupun objeknya disalin atau namanya diganti.',
    '`this` ditentukan saat fungsi dipanggil, bukan saat ditulis. Ada dua jebakan yang paling sering. Pertama, arrow function tidak memiliki `this` sendiri; ia memakai `this` dari luar objek, sehingga jangan menulis metode yang memakai `this` sebagai arrow function. Sebaliknya, arrow function justru tepat untuk callback di DALAM metode, misalnya `this.item.forEach(i => ...)`, karena ia tetap memakai `this` milik metode. Kedua, bila metode "dilepas" dari objeknya, misalnya `btn.addEventListener("click", lampu.saklar)`, `this` tidak lagi menunjuk ke `lampu`. Bungkus pemanggilannya: `btn.addEventListener("click", () => lampu.saklar())`.'
  ],
  poin: [
    '`sapa() { ... }` di dalam objek = metode; panggil dengan `obj.sapa()`.',
    '`this` = objek sebelum titik saat metode dipanggil.',
    'Metode yang memakai `this` jangan ditulis sebagai arrow function; callback di dalamnya boleh arrow.',
    'Ke `addEventListener`, bungkus dulu: `() => obj.metode()`.'
  ],
  contoh: {
    ket: 'Lampu pintar disimpan sebagai satu objek: datanya (ruang, nyala, terang) dan aksinya (saklar, redupkan, tampilkan) berada di tempat yang sama. Perhatikan CONSOLE: metode yang ditulis sebagai arrow function tidak bisa membaca datanya sendiri.',
    html: `<p id="status"></p>
<button id="saklar">Saklar</button>
<button id="redup">Redupkan</button>`,
    css: UI,
    js: `const lampu = {
  ruang: "Kamar",
  nyala: false,
  terang: 100,

  saklar() {
    this.nyala = !this.nyala;   // this = lampu
    this.tampilkan();           // memanggil metode lain milik objek yang sama
  },

  redupkan() {
    if (this.terang > 20) this.terang -= 20;
    this.tampilkan();
  },

  tampilkan() {
    document.getElementById("status").textContent =
      \`\${this.ruang}: \${this.nyala ? "menyala" : "mati"} (\${this.terang}%)\`;
  }
};

// Bungkus dengan arrow function agar this tetap lampu
document.getElementById("saklar").addEventListener("click", () => lampu.saklar());
document.getElementById("redup").addEventListener("click", () => lampu.redupkan());
lampu.tampilkan();

// Perbandingan: arrow function TIDAK punya this sendiri
const dapur = {
  ruang: "Dapur",
  infoBiasa() { console.log("Metode biasa:", this.ruang); },
  infoArrow: () => console.log("Arrow function:", this.ruang)
};
dapur.infoBiasa();  // Dapur
dapur.infoArrow();  // undefined`,
    console: true
  },
  tantangan: {
    judul: 'Keranjang kasir kantin',
    latar: 'Aplikasi kasir kantin sekolah menyimpan keranjang belanja dalam satu objek. Datanya (pembeli dan daftar item) dan semua aksinya (menambah, menghitung total, merangkum, mengosongkan) harus berada di objek yang sama dan bekerja lewat `this`.',
    tugas: [
      'Tambahkan metode `tambah(nama, harga)` yang memasukkan objek `{ nama, harga }` ke `this.item`.',
      'Tambahkan metode `total()` yang menjumlahkan harga semua item, dan `ringkasan()` yang mengembalikan teks seperti "Dimas: 3 item, Rp21000" (gunakan `this.pembeli`, `this.item.length`, dan `this.total()`).',
      'Metode `kosongkan` ditulis sebagai arrow function sehingga tombol "Kosongkan" tidak bekerja. Ubah menjadi metode biasa.'
    ],
    awal: {
      html: `<p id="ringkasan"></p>
<button id="kerupuk">Tambah kerupuk (Rp2000)</button>
<button id="kosong">Kosongkan</button>`,
      css: UI,
      js: `const keranjang = {
  pembeli: "Dimas",
  item: [],

  // TODO 1: metode tambah(nama, harga): masukkan { nama, harga } ke this.item

  // TODO 2: metode total(): jumlahkan harga semua item di this.item

  // TODO 3: metode ringkasan(): kembalikan "Dimas: 3 item, Rp21000"

  // TODO 4: metode ini tidak bekerja karena ditulis sebagai arrow function. Perbaiki.
  kosongkan: () => {
    this.item = [];
  }
};

keranjang.tambah("Nasi goreng", 12000);
keranjang.tambah("Es teh", 4000);
keranjang.tambah("Pisang goreng", 5000);

function tampilkan() {
  document.getElementById("ringkasan").textContent = keranjang.ringkasan();
}

document.getElementById("kerupuk").addEventListener("click", () => {
  keranjang.tambah("Kerupuk", 2000);
  tampilkan();
});
document.getElementById("kosong").addEventListener("click", () => {
  keranjang.kosongkan();
  tampilkan();
});

tampilkan();`
    },
    solusi: {
      js: `const keranjang = {
  pembeli: "Dimas",
  item: [],

  tambah(nama, harga) {
    this.item.push({ nama, harga });
  },

  total() {
    return this.item.reduce((t, i) => t + i.harga, 0);
  },

  ringkasan() {
    return \`\${this.pembeli}: \${this.item.length} item, Rp\${this.total()}\`;
  },

  kosongkan() {
    this.item = [];
  }
};

keranjang.tambah("Nasi goreng", 12000);
keranjang.tambah("Es teh", 4000);
keranjang.tambah("Pisang goreng", 5000);

function tampilkan() {
  document.getElementById("ringkasan").textContent = keranjang.ringkasan();
}

document.getElementById("kerupuk").addEventListener("click", () => {
  keranjang.tambah("Kerupuk", 2000);
  tampilkan();
});
document.getElementById("kosong").addEventListener("click", () => {
  keranjang.kosongkan();
  tampilkan();
});

tampilkan();`
    },
    cek: [
      ['Halaman menampilkan "Dimas: 3 item, Rp21000".', T => T.text('#ringkasan') === 'Dimas: 3 item, Rp21000'],
      ['Tombol "Tambah kerupuk" memperbarui ringkasan menjadi "Dimas: 4 item, Rp23000".', T => { T.click('#kerupuk'); return T.text('#ringkasan') === 'Dimas: 4 item, Rp23000'; }],
      ['Tombol "Kosongkan" benar-benar mengosongkan keranjang ("Dimas: 0 item, Rp0").', T => { T.click('#kosong'); return T.text('#ringkasan') === 'Dimas: 0 item, Rp0'; }],
      ['Metode memakai `this`, sehingga tetap benar pada salinan objek.', T => ev(T, '(() => { const k = { ...keranjang, pembeli: "Sari", item: [] }; k.tambah("Roti", 3000); k.tambah("Susu", 5000); const ok = k.ringkasan() === "Sari: 2 item, Rp8000" && keranjang.item.every(i => i.nama !== "Roti"); k.kosongkan(); return ok && k.item.length === 0; })()') === true],
      ['`kosongkan` tidak lagi ditulis sebagai arrow function.', T => !/kosongkan\s*:\s*(\([^)]*\)|\w+)\s*=>/.test(kode(T))]
    ]
  }
};

// =============================== Constructor functions ===============================
C['Constructor functions'] = {
  teori: [
    'Constructor function adalah fungsi biasa yang dipakai sebagai "cetakan" untuk membuat banyak objek sejenis. Fungsi ini dipanggil dengan kata kunci `new`: `const penyihir = new Karakter("Merlin");`. Namanya ditulis dengan huruf awal kapital (PascalCase) sebagai penanda bahwa fungsi tersebut harus dipanggil dengan `new`.',
    'Di dalam constructor, `this` menunjuk ke objek baru yang sedang dibuat. Properti ditambahkan dengan `this.nama = nama;`, dan metode dengan `this.tambahItem = function (item) {...}`. Setiap pemanggilan `new` menghasilkan objek terpisah dengan datanya sendiri.',
    'Tanpa `new`, `this` tidak menunjuk ke objek baru dan fungsi tidak mengembalikan apa pun, sehingga hasilnya `undefined`. Constructor function adalah dasar dari sintaks `class` yang lebih modern.'
  ],
  poin: [
    '`function Nama(x) { this.x = x; }` lalu `new Nama(1)`.',
    '`this` = objek baru; setiap `new` menghasilkan objek terpisah.',
    'Nama PascalCase; wajib dipanggil dengan `new`.'
  ],
  contoh: {
    ket: 'Karakter gim dibuat dari satu constructor. Setiap karakter menyimpan barangnya sendiri.',
    html: `<ul id="log"></ul>`,
    css: UI,
    js: `function Karakter(nama) {
  this.nama = nama;
  this.barang = [];
  this.tambahItem = function (item) {
    this.barang.push(item);
    console.log(\`\${this.nama} sekarang membawa: \${this.barang.join(", ")}\`);
  };
}

const penyihir = new Karakter("Merlin");
const ksatria = new Karakter("Arthur");
penyihir.tambahItem("tongkat sihir");
penyihir.tambahItem("jubah");
ksatria.tambahItem("pedang");

[penyihir, ksatria].forEach((k) => {
  document.getElementById("log").innerHTML += \`<li>\${k.nama}: \${k.barang.length} barang</li>\`;
});`,
    console: true
  },
  tantangan: {
    judul: 'Rekening tabungan digital',
    latar: 'Aplikasi bank sederhana perlu membuat banyak rekening dengan perilaku yang sama: menyetor, menarik (ditolak bila saldo tidak cukup), dan menampilkan info rekening.',
    tugas: [
      'Lengkapi constructor `Tabungan(pemilik, saldo)` yang menyimpan `pemilik` dan `saldo` di `this`.',
      'Tambahkan metode `setor(jumlah)`, `tarik(jumlah)` (tidak mengubah saldo bila saldo kurang, dan mengembalikan false), serta `info()` yang mengembalikan "pemilik: Rpsaldo".',
      'Kode di bawahnya sudah membuat dua rekening dan menampilkan hasilnya.'
    ],
    awal: {
      html: `<ul id="rekening"></ul>`,
      css: UI,
      js: `function Tabungan(pemilik, saldo) {
  // TODO 1: simpan pemilik dan saldo di this
  // TODO 2: metode setor, tarik (tolak bila saldo kurang), dan info
}

const budi = new Tabungan("Budi", 100000);
const sari = new Tabungan("Sari", 50000);
budi.setor(25000);
sari.tarik(80000);
sari.tarik(20000);

document.getElementById("rekening").innerHTML = \`<li>\${budi.info()}</li><li>\${sari.info()}</li>\`;`
    },
    solusi: {
      js: `function Tabungan(pemilik, saldo) {
  this.pemilik = pemilik;
  this.saldo = saldo;
  this.setor = function (jumlah) {
    this.saldo += jumlah;
  };
  this.tarik = function (jumlah) {
    if (jumlah > this.saldo) return false;
    this.saldo -= jumlah;
    return true;
  };
  this.info = function () {
    return this.pemilik + ": Rp" + this.saldo;
  };
}

const budi = new Tabungan("Budi", 100000);
const sari = new Tabungan("Sari", 50000);
budi.setor(25000);
sari.tarik(80000);
sari.tarik(20000);

document.getElementById("rekening").innerHTML = \`<li>\${budi.info()}</li><li>\${sari.info()}</li>\`;`
    },
    cek: [
      ['Halaman menampilkan "Budi: Rp125000" dan "Sari: Rp30000".', T => lis(T, '#rekening li').join('|') === 'Budi: Rp125000|Sari: Rp30000'],
      ['Penarikan melebihi saldo ditolak dan mengembalikan false.', T => ev(T, '(() => { const t = new Tabungan("Uji", 1000); const r = t.tarik(5000); return r === false && t.saldo === 1000; })()') === true],
      ['Setiap rekening menyimpan saldonya sendiri.', T => ev(T, '(() => { const a = new Tabungan("A", 10), b = new Tabungan("B", 20); a.setor(5); return a.saldo === 15 && b.saldo === 20 && b.info() === "B: Rp20"; })()') === true],
      ['`Tabungan` adalah constructor function (memakai `this`).', T => /function\s+Tabungan\s*\(/.test(kode(T)) && /this\.saldo/.test(kode(T))]
    ]
  }
};

// =============================== JS classes ===============================
C['JS classes'] = {
  teori: [
    'Kelas (`class`) adalah sintaks modern untuk membuat cetakan objek, dengan hasil yang sama seperti constructor function tetapi lebih rapi. Properti awal diatur di metode khusus `constructor`, dan metode lain ditulis langsung di dalam badan kelas tanpa kata `function`.',
    'Contoh: `class Karakter { constructor(nama) { this.nama = nama; this.barang = []; } tambahItem(item) { this.barang.push(item); } }`. Objek dibuat dengan `new Karakter("Merlin")`. Berbeda dengan constructor function, memanggil kelas tanpa `new` langsung menghasilkan galat, sehingga kesalahan lebih cepat terdeteksi.',
    'Metode kelas disimpan sekali di prototipe dan dipakai bersama oleh semua objek, bukan dibuat ulang untuk setiap objek. Kelas juga dapat mewarisi kelas lain dengan `extends`, misalnya `class Penyihir extends Karakter {...}`.'
  ],
  poin: [
    '`class Nama { constructor(x) { this.x = x; } metode() { } }`.',
    'Buat objek dengan `new Nama()`; tanpa `new` = galat.',
    'Metode ditulis tanpa kata `function`, dipakai bersama lewat prototipe.'
  ],
  contoh: {
    ket: 'Constructor `Karakter` dari materi sebelumnya ditulis ulang sebagai kelas, ditambah turunan dengan `extends`.',
    html: `<ul id="log"></ul>`,
    css: UI,
    js: `class Karakter {
  constructor(nama) {
    this.nama = nama;
    this.barang = [];
  }
  tambahItem(item) {
    this.barang.push(item);
    console.log(\`\${this.nama} sekarang membawa: \${this.barang.join(", ")}\`);
  }
}

class Penyihir extends Karakter {
  rapalMantra() {
    return \`\${this.nama} merapal mantra!\`;
  }
}

const merlin = new Penyihir("Merlin");
merlin.tambahItem("tongkat sihir");
document.getElementById("log").innerHTML = \`<li>\${merlin.rapalMantra()}</li>\`;
console.log(typeof Karakter, merlin instanceof Karakter);`,
    console: true
  },
  tantangan: {
    judul: 'Tulis ulang Playlist sebagai class',
    latar: 'Kode lama aplikasi musik memakai constructor function `Playlist`. Tim memutuskan seluruh model data ditulis sebagai kelas agar seragam, sekaligus menambah fitur total durasi.',
    tugas: [
      'Tulis ulang `Playlist` sebagai `class` dengan `constructor(nama)` yang menyiapkan `nama` dan array `lagu`.',
      'Pindahkan `tambah(judul, detik)` menjadi metode kelas.',
      'Tambahkan metode `totalMenit()` yang mengembalikan total durasi dalam menit, dibulatkan ke bawah.'
    ],
    awal: {
      html: `<p id="info"></p>`,
      css: UI,
      js: `// TODO: tulis ulang sebagai class dan tambahkan metode totalMenit()
function Playlist(nama) {
  this.nama = nama;
  this.lagu = [];
  this.tambah = function (judul, detik) {
    this.lagu.push({ judul, detik });
  };
}

const santai = new Playlist("Santai sore");
santai.tambah("Akad", 260);
santai.tambah("Sempurna", 214);
santai.tambah("Kopi Dangdut", 189);

document.getElementById("info").textContent =
  \`\${santai.nama}: \${santai.lagu.length} lagu, \${santai.totalMenit()} menit\`;`
    },
    solusi: {
      js: `class Playlist {
  constructor(nama) {
    this.nama = nama;
    this.lagu = [];
  }
  tambah(judul, detik) {
    this.lagu.push({ judul, detik });
  }
  totalMenit() {
    const detik = this.lagu.reduce((t, l) => t + l.detik, 0);
    return Math.floor(detik / 60);
  }
}

const santai = new Playlist("Santai sore");
santai.tambah("Akad", 260);
santai.tambah("Sempurna", 214);
santai.tambah("Kopi Dangdut", 189);

document.getElementById("info").textContent =
  \`\${santai.nama}: \${santai.lagu.length} lagu, \${santai.totalMenit()} menit\`;`
    },
    cek: [
      ['Halaman menampilkan "Santai sore: 3 lagu, 11 menit".', T => T.text('#info') === 'Santai sore: 3 lagu, 11 menit'],
      ['`Playlist` ditulis sebagai class.', T => /^class\b/.test(String(ev(T, 'Playlist') || '')) && /class\s+Playlist/.test(kode(T))],
      ['Metode `tambah` dan `totalMenit` bekerja untuk playlist lain.', T => ev(T, '(() => { const p = new Playlist("x"); p.tambah("a", 90); p.tambah("b", 100); return p.totalMenit() === 3 && p.lagu.length === 2; })()') === true],
      ['Metode ditulis di badan kelas (dipakai bersama lewat prototipe).', T => ev(T, '(() => { const a = new Playlist("a"), b = new Playlist("b"); return typeof a.tambah === "function" && a.tambah === b.tambah && a.totalMenit === b.totalMenit; })()') === true]
    ]
  }
};

// =============================== Conditionally render styles ===============================
C['Conditionally render styles'] = {
  teori: [
    'Merender gaya secara kondisional berarti menentukan tampilan elemen berdasarkan data: tombol suka menjadi merah bila sudah disukai, tugas dicoret bila sudah selesai, kartu diberi tanda bila stok habis. Caranya adalah menambahkan atau menghapus kelas CSS sesuai kondisi, bukan menulis gaya satu per satu dari JavaScript.',
    'Ada dua pola umum. Saat membuat HTML dengan template string, sisipkan kelas dengan ternary: `` `<i class="ikon ${post.disukai ? "aktif" : ""}"></i>` ``. Saat mengubah elemen yang sudah ada, gunakan argumen kedua `classList.toggle`: `el.classList.toggle("habis", stok === 0)` menambahkan kelas bila kondisinya true dan menghapusnya bila false.',
    'Pola yang rapi adalah: data disimpan di array, interaksi pengguna mengubah data (misalnya `post.disukai = !post.disukai`), lalu seluruh tampilan dirender ulang dari data. Dengan begitu tampilan selalu sesuai dengan data.'
  ],
  poin: [
    'Gaya ditentukan oleh kelas CSS, kelas ditentukan oleh data.',
    'Template: `class="${kondisi ? "aktif" : ""}"`.',
    '`el.classList.toggle("kelas", kondisi)`; ubah data lalu render ulang.'
  ],
  contoh: {
    ket: 'Linimasa ala media sosial: ikon hati menjadi merah bila postingan disukai. Klik hati untuk mengubah data lalu merender ulang.',
    html: `<div id="linimasa"></div>`,
    head: '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">',
    css: `${UI}
.post { border-bottom: 1px solid #e3e3eb; padding: 10px 0; }
.post p { margin: 0 0 6px; }
.suka { cursor: pointer; color: #8b8fa3; user-select: none; }
.suka.aktif { color: #e5484d; font-weight: bold; }`,
    js: `const posts = [
  { id: 1, teks: "Akhirnya paham reduce!", suka: 12, disukai: false },
  { id: 2, teks: "CSS grid itu menyenangkan.", suka: 30, disukai: true }
];

function render() {
  document.getElementById("linimasa").innerHTML = posts.map((p) => \`
    <div class="post">
      <p>\${p.teks}</p>
      <span class="suka \${p.disukai ? "aktif" : ""}" data-id="\${p.id}">
        <i class="fa-\${p.disukai ? "solid" : "regular"} fa-heart" data-id="\${p.id}"></i> \${p.suka}
      </span>
    </div>\`).join("");
}

document.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.disukai = !post.disukai;
  post.suka += post.disukai ? 1 : -1;
  render();
});

render();`
  },
  tantangan: {
    judul: 'Papan tugas tim dengan penanda visual',
    latar: 'Papan tugas tim menampilkan daftar pekerjaan dari sebuah array. Manajer ingin tugas yang selesai tampil tercoret, tugas berprioritas tinggi diberi penanda merah, dan tugas dapat ditandai selesai dengan sekali klik.',
    tugas: [
      'Di `render()`, beri `<li>` kelas `selesai` bila `t.selesai` true dan kelas `penting` bila `t.prioritas` adalah "tinggi" (gunakan ternary di template string atau `classList.toggle`).',
      'Saat sebuah `<li>` diklik, balik nilai `selesai` tugas tersebut (lihat `data-index`) lalu `render()` ulang.'
    ],
    awal: {
      html: `<h3>Papan tugas</h3>
<ul id="tugas"></ul>`,
      css: `${UI}
#tugas { list-style: none; padding: 0; max-width: 340px; }
#tugas li { padding: 8px 10px; margin-bottom: 6px; border-radius: 8px; background: #f2f4fa; border-left: 4px solid transparent; cursor: pointer; }
#tugas li.selesai { text-decoration: line-through; opacity: .55; }
#tugas li.penting { border-left-color: #e5484d; }`,
      js: `const tugas = [
  { judul: "Perbaiki bug login", prioritas: "tinggi", selesai: false },
  { judul: "Tulis dokumentasi API", prioritas: "normal", selesai: true },
  { judul: "Siapkan demo klien", prioritas: "tinggi", selesai: false }
];

function render() {
  // TODO 1: beri kelas "selesai" dan "penting" sesuai data
  document.getElementById("tugas").innerHTML = tugas
    .map((t, i) => \`<li data-index="\${i}">\${t.judul}</li>\`)
    .join("");
}

// TODO 2: klik <li> membalik nilai selesai, lalu render()

render();`
    },
    solusi: {
      js: `const tugas = [
  { judul: "Perbaiki bug login", prioritas: "tinggi", selesai: false },
  { judul: "Tulis dokumentasi API", prioritas: "normal", selesai: true },
  { judul: "Siapkan demo klien", prioritas: "tinggi", selesai: false }
];

function render() {
  document.getElementById("tugas").innerHTML = tugas
    .map((t, i) => \`<li data-index="\${i}" class="\${t.selesai ? "selesai" : ""} \${t.prioritas === "tinggi" ? "penting" : ""}">\${t.judul}</li>\`)
    .join("");
}

document.getElementById("tugas").addEventListener("click", (e) => {
  const i = e.target.dataset.index;
  if (i === undefined) return;
  tugas[i].selesai = !tugas[i].selesai;
  render();
});

render();`
    },
    cek: [
      ['Tugas selesai tampil tercoret sesuai data.', T => { const l = T.$$('#tugas li'); return l.length === 3 && l.map(x => /line-through/.test(T.css(x, 'text-decoration-line')) ? 1 : 0).join('') === '010'; }],
      ['Tugas prioritas tinggi diberi penanda merah.', T => { const l = T.$$('#tugas li'); return l.length === 3 && l.map(x => x.classList.contains('penting') ? 1 : 0).join('') === '101' && T.css(l[0], 'border-left-color') === 'rgb(229, 72, 77)'; }],
      ['Klik tugas membalik status selesai, dan klik lagi membatalkannya.', T => { T.click(T.$$('#tugas li')[0]); const a = T.$$('#tugas li')[0].classList.contains('selesai'); T.click(T.$$('#tugas li')[0]); const b = !T.$$('#tugas li')[0].classList.contains('selesai'); T.click(T.$$('#tugas li')[1]); return a && b && !T.$$('#tugas li')[1].classList.contains('selesai') && T.$$('#tugas li')[0].classList.contains('penting'); }]
    ]
  }
};

// =============================== Generate UUIDs (CDN) ===============================
C['Generate UUIDs (CDN)'] = {
  teori: [
    'UUID (Universally Unique Identifier) adalah kode acak 36 karakter seperti `9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d` yang praktis dijamin unik. UUID dipakai sebagai id data yang dibuat pengguna, misalnya catatan atau postingan, lalu disimpan di atribut `data-id` agar elemen di halaman dapat dicocokkan dengan datanya. Berbeda dengan `Date.now()`, dua UUID yang dibuat pada milidetik yang sama tetap berbeda.',
    'Alih-alih menulis sendiri, kita memakai pustaka `uuid` yang dimuat dari CDN (Content Delivery Network) sebagai modul ES. Berkas JavaScript harus dimuat dengan `<script type="module" src="index.js">`, lalu di baris paling atas: `import { v4 as uuidv4 } from "https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm";`. Bentuk dari kursus Scrimba, `from "https://jspm.dev/uuid"`, juga dapat dipakai di halaman ini (otomatis dialihkan ke jsDelivr). Setelah itu, setiap pemanggilan `uuidv4()` menghasilkan id baru.',
    'CDN berarti pustaka diambil dari internet saat halaman dimuat, sehingga membutuhkan koneksi. Browser modern juga menyediakan fungsi bawaan `crypto.randomUUID()` dengan hasil serupa, tetapi memahami cara memuat pustaka dari CDN tetap penting karena banyak pustaka lain dipakai dengan cara yang sama.'
  ],
  poin: [
    '`<script type="module">` + `import { v4 as uuidv4 } from "https://…/uuid…"`.',
    '`uuidv4()` → id unik, simpan di `data-id`.',
    'Butuh internet; alternatif bawaan: `crypto.randomUUID()`.'
  ],
  contoh: {
    ket: 'Setiap klik membuat UUID baru dari pustaka `uuid` di CDN. Membutuhkan koneksi internet.',
    module: true,
    html: `<button id="buat">Buat UUID</button>
<ul id="daftar"></ul>`,
    css: `${UI}
#daftar { font-family: monospace; }`,
    js: `import { v4 as uuidv4 } from "https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm";

document.getElementById("buat").addEventListener("click", () => {
  const id = uuidv4();
  console.log(id, "panjang:", id.length);
  document.getElementById("daftar").innerHTML += \`<li>\${id}</li>\`;
});`,
    console: true
  },
  tantangan: {
    judul: 'Id unik untuk catatan rapat',
    latar: 'Aplikasi catatan rapat memakai `Date.now()` sebagai id. Saat dua catatan dibuat bersamaan, idnya sama sehingga tombol hapus menghapus catatan yang salah. Tim memutuskan memakai UUID dari pustaka `uuid` di CDN.',
    tugas: [
      'Impor `v4` sebagai `uuidv4` dari pustaka `uuid` di CDN pada baris paling atas `index.js` (berkas sudah dimuat sebagai modul).',
      'Ganti `Date.now()` dengan `uuidv4()` saat membuat catatan baru.',
      'Tombol hapus sudah memakai `data-id`; pastikan catatan yang benar yang terhapus.'
    ],
    awal: {
      module: true,
      html: `<form id="form">
  <input id="isi" placeholder="Tulis catatan rapat">
  <button>Tambah</button>
</form>
<ul id="catatan"></ul>`,
      css: `${UI}
#catatan { padding-left: 18px; }
#catatan li { margin: 6px 0; }
#catatan button { background: #e5484d; padding: 2px 8px; font-size: 12px; margin-left: 6px; }`,
      js: `// TODO 1: impor v4 sebagai uuidv4 dari pustaka uuid di CDN

let catatan = [];

function render() {
  document.getElementById("catatan").innerHTML = catatan
    .map((c) => \`<li>\${c.isi} <button data-id="\${c.id}">Hapus</button></li>\`)
    .join("");
}

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const isi = document.getElementById("isi").value.trim();
  if (!isi) return;
  // TODO 2: gunakan uuidv4() sebagai id
  catatan.push({ id: Date.now(), isi });
  document.getElementById("isi").value = "";
  render();
});

document.getElementById("catatan").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  catatan = catatan.filter((c) => String(c.id) !== id);
  render();
});`
    },
    solusi: {
      js: `import { v4 as uuidv4 } from "https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm";

let catatan = [];

function render() {
  document.getElementById("catatan").innerHTML = catatan
    .map((c) => \`<li>\${c.isi} <button data-id="\${c.id}">Hapus</button></li>\`)
    .join("");
}

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const isi = document.getElementById("isi").value.trim();
  if (!isi) return;
  catatan.push({ id: uuidv4(), isi });
  document.getElementById("isi").value = "";
  render();
});

document.getElementById("catatan").addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  catatan = catatan.filter((c) => String(c.id) !== id);
  render();
});`
    },
    cek: [
      ['Catatan baru memiliki `data-id` berformat UUID v4.', T => { const add = t => { T.type('#isi', t); T.$('#form button').click(); }; add('Bahas anggaran'); const b = T.$$('#catatan button'); if (!b.length) return false; const id = b[b.length - 1].dataset.id || ''; if (/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return true; return {ok:false, why:/^\d+$/.test(id) ? `\`data-id\` catatan baru masih berupa angka (${id}), artinya objek yang disimpan masih memakai \`Date.now()\`. Pastikan \`id\` di dalam \`catatan.push({ ... })\` diisi dengan \`uuidv4()\`; membuat variabel berisi \`uuidv4()\` saja belum cukup bila variabelnya tidak dipakai.` : `\`data-id\` catatan baru bernilai "${id}", bukan UUID. Isi \`id\` dengan \`uuidv4()\`.`}; }],
      ['Catatan yang dibuat bersamaan tetap memiliki id berbeda, dan hapus mengenai catatan yang tepat.', T => { const add = t => { T.type('#isi', t); T.$('#form button').click(); }; T.$('#catatan').innerHTML = ''; add('Satu'); add('Dua'); add('Tiga'); const ids = T.$$('#catatan button').map(b => b.dataset.id); if (new Set(ids).size !== ids.length || ids.length < 3) return false; const two = T.$$('#catatan li').find(li => /^Dua/.test(li.textContent.trim())); T.click(two.querySelector('button')); const t = T.text('#catatan'); return !/Dua/.test(t) && /Satu/.test(t) && /Tiga/.test(t); }],
      ['`uuidv4` diimpor dari CDN di `index.js`.', T => /import\s*\{[^}]*\bv4\b[^}]*\}\s*from\s*["']https:\/\/[^"']*uuid/.test(T.files['index.js'] || '')]
    ]
  }
};

// =============================== The Date object ===============================
C['The Date object'] = {
  teori: [
    'Objek `Date` mewakili satu titik waktu (tanggal dan jam). `new Date()` tanpa argumen menghasilkan waktu sekarang menurut jam perangkat. Tanggal tertentu dibuat dengan angka: `new Date(2026, 7, 17)` adalah 17 Agustus 2026, karena bulan dihitung dari 0 (Januari = 0, Desember = 11). Bentuk teks juga bisa, misalnya `new Date("2026-08-17T09:30")`; tanpa jam (`"2026-08-17"`) teks itu dibaca sebagai waktu UTC sehingga tanggalnya bisa bergeser, jadi lebih aman memakai bentuk angka.',
    'Bagian-bagian tanggal dibaca dengan metode get: `getFullYear()` (tahun), `getMonth()` (0–11), `getDate()` (tanggal 1–31), `getDay()` (hari dalam minggu: 0 = Minggu sampai 6 = Sabtu), `getHours()`, `getMinutes()`, dan `getSeconds()`. Di balik layar, setiap tanggal disimpan sebagai jumlah milidetik sejak 1 Januari 1970; `Date.now()` dan `tanggal.getTime()` memberikan angka itu. Karena itu dua tanggal dapat dikurangkan: `(akhir - awal) / (1000 * 60 * 60 * 24)` menghasilkan selisih dalam hari.',
    'Untuk menampilkan tanggal dalam bahasa Indonesia, gunakan `toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })`, yang menghasilkan misalnya "Senin, 17 Agustus 2026". Jam ditampilkan dengan `toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })`. Bila ingin menyusun sendiri, `String(menit).padStart(2, "0")` mengubah 5 menjadi "05".'
  ],
  poin: [
    '`new Date()` = sekarang; `new Date(2026, 7, 17)`: bulan mulai dari 0.',
    '`getFullYear/getMonth/getDate/getDay/getHours`; `getDay()` 0 = Minggu.',
    'Selisih: `(b - a) / 86400000` hari; tampilan: `toLocaleDateString("id-ID", {...})`.'
  ],
  contoh: {
    ket: 'Jam digital yang berdetak, sapaan sesuai jam, dan hitung mundur ke 17 Agustus berikutnya. Lihat bagian-bagian tanggal di konsol.',
    html: `<p id="sapa"></p>
<p class="jam" id="jam"></p>
<p id="tanggal"></p>
<p id="mundur"></p>`,
    css: `${UI}
.jam { font: bold 44px/1 monospace; margin: 6px 0; color: #2b6cff; }`,
    js: `const sekarang = new Date();
console.log("tahun", sekarang.getFullYear(), "| bulan (0-11)", sekarang.getMonth(), "| tanggal", sekarang.getDate(), "| hari (0=Minggu)", sekarang.getDay());

const jam = sekarang.getHours();
document.getElementById("sapa").textContent =
  jam < 11 ? "Selamat pagi" : jam < 15 ? "Selamat siang" : jam < 18 ? "Selamat sore" : "Selamat malam";

document.getElementById("tanggal").textContent = sekarang.toLocaleDateString("id-ID", {
  weekday: "long", day: "numeric", month: "long", year: "numeric"
});

let hut = new Date(sekarang.getFullYear(), 7, 17);
if (hut < sekarang) hut = new Date(sekarang.getFullYear() + 1, 7, 17);
const sisa = Math.ceil((hut - sekarang) / (1000 * 60 * 60 * 24));
document.getElementById("mundur").textContent = sisa + " hari lagi menuju 17 Agustus";

function detak() {
  document.getElementById("jam").textContent = new Date().toLocaleTimeString("id-ID");
}
detak();
setInterval(detak, 1000);   // jalankan detak() setiap 1 detik`,
    console: true
  },
  tantangan: {
    judul: 'Sapaan dan hitung mundur di dasbor kampus',
    latar: 'Dasbor mahasiswa di portal kampus menyapa pengguna sesuai waktu, menampilkan tanggal hari ini dalam bahasa Indonesia, dan menghitung sisa hari menuju batas pengumpulan tugas. Ketiga fungsi pembantunya belum selesai.',
    tugas: [
      'Lengkapi `sapaan(tanggal)`: kembalikan "Selamat pagi" untuk jam 4–10, "Selamat siang" untuk 11–14, "Selamat sore" untuk 15–17, dan "Selamat malam" selain itu (gunakan `getHours()`).',
      'Lengkapi `formatTanggal(tanggal)`: kembalikan teks seperti "Senin, 17 Agustus 2026".',
      'Lengkapi `sisaHari(dari, ke)`: kembalikan selisih hari (dibulatkan ke atas) dari `dari` ke `ke`. Kode di bawahnya sudah memakai ketiga fungsi ini.'
    ],
    awal: {
      html: `<h2 id="sapa"></h2>
<p>Hari ini: <b id="hari-ini"></b></p>
<p>Batas tugas akhir: 30 Juni 2027 · <b id="sisa"></b> hari lagi</p>`,
      css: UI,
      js: `// TODO 1: sapaan berdasarkan getHours()
function sapaan(tanggal) {
  return "";
}

// TODO 2: "Senin, 17 Agustus 2026" (toLocaleDateString atau susun sendiri)
function formatTanggal(tanggal) {
  return "";
}

// TODO 3: selisih hari, dibulatkan ke atas
function sisaHari(dari, ke) {
  return 0;
}

const sekarang = new Date();
const batas = new Date(2027, 5, 30); // 30 Juni 2027 (bulan dihitung dari 0)

document.getElementById("sapa").textContent = sapaan(sekarang);
document.getElementById("hari-ini").textContent = formatTanggal(sekarang);
document.getElementById("sisa").textContent = sisaHari(sekarang, batas);`
    },
    solusi: {
      js: `function sapaan(tanggal) {
  const jam = tanggal.getHours();
  if (jam >= 4 && jam <= 10) return "Selamat pagi";
  if (jam >= 11 && jam <= 14) return "Selamat siang";
  if (jam >= 15 && jam <= 17) return "Selamat sore";
  return "Selamat malam";
}

function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function sisaHari(dari, ke) {
  return Math.ceil((ke - dari) / (1000 * 60 * 60 * 24));
}

const sekarang = new Date();
const batas = new Date(2027, 5, 30); // 30 Juni 2027 (bulan dihitung dari 0)

document.getElementById("sapa").textContent = sapaan(sekarang);
document.getElementById("hari-ini").textContent = formatTanggal(sekarang);
document.getElementById("sisa").textContent = sisaHari(sekarang, batas);`
    },
    cek: [
      ['`sapaan` benar untuk pagi, siang, sore, dan malam.', T => { const s = h => ev(T, `sapaan(new Date(2026, 7, 17, ${h}, 30))`); const exp = [[4, 'Selamat pagi'], [10, 'Selamat pagi'], [11, 'Selamat siang'], [14, 'Selamat siang'], [15, 'Selamat sore'], [17, 'Selamat sore'], [18, 'Selamat malam'], [2, 'Selamat malam']]; const bad = exp.find(([h, w]) => s(h) !== w); return !bad || {ok:false, why:`Untuk jam ${bad[0]}.30, \`sapaan\` mengembalikan "${s(bad[0]) ?? ''}", seharusnya "${bad[1]}".`}; }],
      ['`formatTanggal` menghasilkan "Senin, 17 Agustus 2026" dan "Kamis, 1 Januari 2026".', T => { const a = ev(T, 'formatTanggal(new Date(2026, 7, 17))'), b = ev(T, 'formatTanggal(new Date(2026, 0, 1))'); return (a === 'Senin, 17 Agustus 2026' && b === 'Kamis, 1 Januari 2026') || {ok:false, why:`Hasil untuk 17 Agustus 2026: "${a ?? ''}"; untuk 1 Januari 2026: "${b ?? ''}". Ingat bulan pada \`new Date\` dihitung dari 0, dan \`getDay()\` 0 berarti Minggu.`}; }],
      ['`sisaHari` menghitung selisih hari dengan benar.', T => { const a = ev(T, 'sisaHari(new Date(2026, 7, 10), new Date(2026, 7, 17))'), b = ev(T, 'sisaHari(new Date(2026, 0, 1), new Date(2026, 1, 1))'), c = ev(T, 'sisaHari(new Date(2026, 7, 17, 9), new Date(2026, 7, 18))'); return (a === 7 && b === 31 && c === 1) || {ok:false, why:`10→17 Agustus menghasilkan ${a} (seharusnya 7), 1 Jan→1 Feb menghasilkan ${b} (seharusnya 31), 17 Agustus jam 09.00→18 Agustus menghasilkan ${c} (seharusnya 1, karena dibulatkan ke atas).`}; }],
      ['Halaman menampilkan sapaan, tanggal hari ini, dan sisa hari.', T => T.text('#sapa') === ev(T, 'sapaan(new Date())') && /^Selamat (pagi|siang|sore|malam)$/.test(T.text('#sapa')) && T.text('#hari-ini') === ev(T, 'formatTanggal(new Date())') && T.text('#hari-ini').length > 10 && Number(T.text('#sisa')) === ev(T, 'sisaHari(new Date(), new Date(2027, 5, 30))')]
    ]
  }
};
})();
