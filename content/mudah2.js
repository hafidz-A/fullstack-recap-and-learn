/* Mode Mudah: JavaScript dasar, logika, data, DOM, form & event. */
(() => {
const M = window.MUDAH = window.MUDAH || {};

M['script tag'] = {
  intinya: 'Browser membaca HTML dari atas ke bawah. Kalau `<script>` dijalankan sebelum elemen yang dicarinya dibuat, skrip tidak menemukan apa-apa. Solusinya: letakkan skrip sebelum `</body>`, atau beri atribut `defer` agar skrip menunggu halaman selesai dibaca.',
  langkah: [
    {t:'Tambahkan atribut `defer` pada `<script src="index.js">` di dalam `<head>`. Skrip kini menunggu seluruh halaman siap, dan sapaan pun muncul.', p:'index.html',
     dari:'    <script src="index.js"></script>', jadi:'    <script src="index.js" defer></script>'}
  ]
};

M['variables'] = {
  intinya: 'Variabel itu seperti kotak berlabel untuk menyimpan nilai. `let harga = 18000` berarti "buat kotak bernama harga, isi dengan 18000". Isi kotak `let` boleh diganti kapan saja.',
  langkah: [
    {t:'Di bawah TODO 1, buat `let harga = 18000;` dan `let jumlah = 3;`. Jumlah langsung tampil 3. Galat tentang `total` di CONSOLE masih wajar, karena `total` baru dibuat di langkah 3.',
     dari:'// TODO 1: buat variabel harga (18000) dan jumlah (3)', jadi:'// TODO 1: buat variabel harga (18000) dan jumlah (3)\nlet harga = 18000;\nlet jumlah = 3;'},
    {t:'Di bawah TODO 2, tambah satu cangkir dengan mengisi ulang variabelnya: `jumlah = jumlah + 1;`. Jumlah menjadi 4.',
     dari:'// TODO 2: pelanggan menambah 1 cangkir: ubah nilai jumlah', jadi:'// TODO 2: pelanggan menambah 1 cangkir: ubah nilai jumlah\njumlah = jumlah + 1;'},
    {t:'Di bawah TODO 3, buat `let total = harga * jumlah;`. Total 72000 tampil dan galatnya hilang.',
     dari:'// TODO 3: buat variabel total = harga dikali jumlah', jadi:'// TODO 3: buat variabel total = harga dikali jumlah\nlet total = harga * jumlah;'}
  ]
};

M['const'] = {
  intinya: '`const` dipakai untuk nilai yang tidak akan diganti (seperti nama museum), sedangkan `let` untuk nilai yang berubah (seperti hitungan pengunjung). Mengganti isi `const` membuat JavaScript berhenti dengan galat.',
  langkah: [
    {t:'`pengunjung` bertambah setiap klik, jadi ia harus `let`. Ganti `const pengunjung = 0;` menjadi `let pengunjung = 0;`, lalu coba klik tombolnya.',
     dari:'const pengunjung = 0;', jadi:'let pengunjung = 0;', aksi:T => { T.click('#masuk'); T.click('#masuk'); T.click('#masuk'); }},
    {t:'Nama museum dan kapasitas tidak pernah berubah. Ganti `let` pada `NAMA_MUSEUM` dan `KAPASITAS` menjadi `const`.',
     dari:'let NAMA_MUSEUM = "Museum Geologi";\nlet KAPASITAS = 50;', jadi:'const NAMA_MUSEUM = "Museum Geologi";\nconst KAPASITAS = 50;',
     cek:T => /const\s+NAMA_MUSEUM\b/.test(T.files['index.js']) && /const\s+KAPASITAS\b/.test(T.files['index.js']), why:'`NAMA_MUSEUM` dan `KAPASITAS` belum ditulis dengan `const`.'}
  ]
};

M['numbers'] = {
  intinya: 'JavaScript bisa langsung berhitung: `+` tambah, `-` kurang, `*` kali, `/` bagi. Persentase cukup dikali desimal: 10% sama dengan `* 0.1`.',
  langkah: [
    {t:'Ganti `const tip = 0;` dengan `const tip = tagihan * 0.1;` (10% dari tagihan).',
     dari:'const tip = 0;', jadi:'const tip = tagihan * 0.1;'},
    {t:'Ganti `const totalBayar = 0;` dengan `tagihan + tip`.',
     dari:'const totalBayar = 0;', jadi:'const totalBayar = tagihan + tip;'},
    {t:'Ganti `const perOrang = 0;` dengan `totalBayar / jumlahOrang`. Hasilnya 68750.',
     dari:'const perOrang = 0;', jadi:'const perOrang = totalBayar / jumlahOrang;'}
  ]
};

M['strings'] = {
  intinya: 'String adalah teks di dalam tanda kutip. String punya banyak alat bawaan: `.trim()` membuang spasi di ujung, `.toLowerCase()` mengecilkan huruf, `+` menyambung teks, dan `.length` menghitung jumlah karakter.',
  langkah: [
    {t:'Di bawah TODO 1, buat `const depan = namaDepan.trim().toLowerCase();` lalu cetak dengan `console.log("depan:", depan);`. CONSOLE menampilkan "depan: budi".',
     dari:'// TODO 1: rapikan dan kecilkan kedua nama', jadi:'// TODO 1: rapikan dan kecilkan kedua nama\nconst depan = namaDepan.trim().toLowerCase();\nconsole.log("depan:", depan);'},
    {t:'Lakukan hal yang sama untuk nama belakang: `const belakang = namaBelakang.trim().toLowerCase();` lalu cetak juga.',
     dari:'console.log("depan:", depan);', jadi:'console.log("depan:", depan);\nconst belakang = namaBelakang.trim().toLowerCase();\nconsole.log("belakang:", belakang);'},
    {t:'Ganti `const username = "";` dengan menyambung teks: `"@" + depan + "." + belakang`.',
     dari:'const username = "";', jadi:'const username = "@" + depan + "." + belakang;'},
    {t:'Ganti `const panjang = 0;` dengan `username.length`. Panjangnya 13.',
     dari:'const panjang = 0;', jadi:'const panjang = username.length;'}
  ]
};

M['template strings'] = {
  intinya: 'Template string ditulis dengan backtick (`` ` ``) dan bisa menyisipkan variabel atau hitungan langsung di dalam teks dengan `${...}`. Jauh lebih mudah dibaca daripada menyambung banyak `+`.',
  langkah: [
    {t:'Ganti `const pesan = "";` dengan template string awal: `` `Halo ${nama}, pesanan #${nomorPesanan}` ``. Perhatikan backtick, bukan tanda kutip biasa.',
     dari:'const pesan = "";', jadi:'const pesan = `Halo ${nama}, pesanan #${nomorPesanan}`;'},
    {t:'Lanjutkan teksnya sampai lengkap: `berisi ${jumlahItem} item senilai Rp${hargaSatuan * jumlahItem} sedang diantar.` Hitungan total ditulis langsung di dalam `${...}`.',
     dari:'const pesan = `Halo ${nama}, pesanan #${nomorPesanan}`;', jadi:'const pesan = `Halo ${nama}, pesanan #${nomorPesanan} berisi ${jumlahItem} item senilai Rp${hargaSatuan * jumlahItem} sedang diantar.`;'}
  ]
};

M['booleans'] = {
  intinya: 'Boolean hanya punya dua nilai: `true` atau `false`, seperti saklar lampu nyala atau mati. `!` membaliknya, jadi `sudahMasuk = !sudahMasuk` menekan saklar itu sekali.',
  langkah: [
    {t:'Di bawah TODO 1, buat `let sudahMasuk = false;`. Lalu di dalam listener klik (TODO 2), balik nilainya dengan `sudahMasuk = !sudahMasuk;` dan cetak dengan `console.log("sudahMasuk:", sudahMasuk);`. Klik tombol untuk melihat nilainya berganti.',
     ubah:[{dari:'// TODO 1: buat variabel boolean sudahMasuk', jadi:'// TODO 1: buat variabel boolean sudahMasuk\nlet sudahMasuk = false;'},
           {dari:'  // TODO 2: balik nilai sudahMasuk, lalu perbarui tampilan', jadi:'  // TODO 2: balik nilai sudahMasuk, lalu perbarui tampilan\n  sudahMasuk = !sudahMasuk;\n  console.log("sudahMasuk:", sudahMasuk);'}],
     aksi:T => T.click('#tombol')},
    {t:'Di `perbaruiTampilan()`, tulis `if (sudahMasuk) { ...tombol "Keluar" } else { ...tombol "Masuk" }`. Lalu di listener, ganti `console.log` dengan memanggil `perbaruiTampilan();`.',
     ubah:[{dari:'  // TODO 3: atur teks tombol dan sapaan berdasarkan sudahMasuk', jadi:'  // TODO 3: atur teks tombol dan sapaan berdasarkan sudahMasuk\n  if (sudahMasuk) {\n    document.getElementById("tombol").textContent = "Keluar";\n  } else {\n    document.getElementById("tombol").textContent = "Masuk";\n  }'},
           {dari:'  console.log("sudahMasuk:", sudahMasuk);', jadi:'  perbaruiTampilan();'}],
     aksi:T => T.click('#tombol')},
    {t:'Lengkapi sapaannya: di cabang `if` tampilkan "Halo, Budi!" di `#sapaan`, dan di cabang `else` kosongkan (`""`).',
     ubah:[{dari:'    document.getElementById("tombol").textContent = "Keluar";', jadi:'    document.getElementById("tombol").textContent = "Keluar";\n    document.getElementById("sapaan").textContent = "Halo, Budi!";'},
           {dari:'    document.getElementById("tombol").textContent = "Masuk";', jadi:'    document.getElementById("tombol").textContent = "Masuk";\n    document.getElementById("sapaan").textContent = "";'}],
     aksi:T => T.click('#tombol')}
  ]
};

M['console.log()'] = {
  intinya: '`console.log()` itu seperti senter: menerangi isi variabel di panel CONSOLE supaya Anda tahu apa yang sebenarnya terjadi di dalam kode. Memberi label (`"Subtotal:", subtotal`) membuat hasilnya mudah dibaca.',
  langkah: [
    {t:'Ganti TODO 1 dengan `console.log("Subtotal:", subtotal);` lalu lihat panel CONSOLE.',
     dari:'// TODO 1: cetak subtotal dengan label "Subtotal:"', jadi:'console.log("Subtotal:", subtotal);'},
    {t:'Ganti TODO 2 dengan `console.log("Ongkir:", ongkir);`.',
     dari:'// TODO 2: cetak ongkir dengan label "Ongkir:"', jadi:'console.log("Ongkir:", ongkir);'},
    {t:'Ganti TODO 3 dengan `console.log("Total:", total);`. Sekarang Anda bisa melacak perhitungannya dari awal sampai akhir.',
     dari:'// TODO 3: cetak total dengan label "Total:"', jadi:'console.log("Total:", total);'}
  ]
};

M['if else statements'] = {
  intinya: '`if` adalah percabangan: "jika kondisi ini benar, lakukan ini; jika tidak (`else`), lakukan itu". `else if` menambah pilihan di tengah. JavaScript memeriksanya dari atas dan berhenti pada kondisi pertama yang benar.',
  langkah: [
    {t:'Di dalam fungsi, tulis `if (belanja >= 100000) { return 0; }`. Coba isi 120000 lalu klik Hitung: "Gratis ongkir!".',
     dari:'  //       selain itu 20000', jadi:'  //       selain itu 20000\n  if (belanja >= 100000) {\n    return 0;\n  }',
     aksi:T => { T.type('#belanja', '120000'); T.click('#hitung'); }},
    {t:'Sambungkan `else if (belanja >= 50000) { return 10000; }` tepat setelah kurung tutup `if`. Coba dengan 75000.',
     dari:'    return 0;\n  }', jadi:'    return 0;\n  } else if (belanja >= 50000) {\n    return 10000;\n  }',
     aksi:T => { T.type('#belanja', '75000'); T.click('#hitung'); }},
    {t:'Tambahkan `else { return 20000; }` untuk sisanya. Coba dengan 30000.',
     dari:'    return 10000;\n  }', jadi:'    return 10000;\n  } else {\n    return 20000;\n  }',
     aksi:T => { T.type('#belanja', '30000'); T.click('#hitung'); }}
  ]
};

M['comparison operators'] = {
  intinya: 'Operator perbandingan menghasilkan `true` atau `false`. Perhatikan bedanya: `>` berarti "lebih dari" (17 tidak termasuk), `>=` berarti "lebih dari atau sama dengan". `===` membandingkan secara ketat, termasuk jenis datanya.',
  langkah: [
    {t:'Ganti `usia > 17` menjadi `usia >= 17` agar penonton berusia tepat 17 tahun diizinkan. Coba isi 17 lalu klik Periksa.',
     dari:'  if (usia > 17) {', jadi:'  if (usia >= 17) {',
     aksi:T => { T.type('#usia', '17'); T.click('#cek'); }},
    {t:'Ganti `kode.toUpperCase() == "HEMAT50"` menjadi `kode === "HEMAT50"`. Kini "hemat50" berhuruf kecil ditolak.',
     dari:'  if (kode.toUpperCase() == "HEMAT50") {', jadi:'  if (kode === "HEMAT50") {',
     aksi:T => { T.type('#usia', '20'); T.type('#kode', 'hemat50'); T.click('#cek'); }}
  ]
};

// isi form daftar lalu kembalikan apakah tombol Daftar aktif
const daftarAktif = (T, email, sandi, setuju) => { T.type('#email', email); T.type('#sandi', sandi); const c = T.$('#setuju'); if (c.checked !== setuju) c.click(); return !T.$('#daftar').disabled; };
M['logical operators'] = {
  intinya: '`&&` (dan) bernilai benar hanya jika semua syarat benar, seperti pintu dengan beberapa kunci. `||` (atau) cukup salah satu benar. Syarat yang banyak bisa dirangkai satu per satu.',
  langkah: [
    {t:'Mulai dari satu syarat: ganti `const valid = false;` menjadi `const valid = email !== "";`. Ketik email di preview, tombol Daftar langsung aktif.',
     dari:'  const valid = false;', jadi:'  const valid = email !== "";',
     cek:T => daftarAktif(T, 'sari@contoh.id', '', false) && !daftarAktif(T, '', '', false), why:'Tombol belum aktif saat email diisi, atau tetap aktif saat email kosong.'},
    {t:'Tambahkan syarat kedua dengan `&&`: `email !== "" && sandi.length >= 8`.',
     dari:'  const valid = email !== "";', jadi:'  const valid = email !== "" && sandi.length >= 8;',
     cek:T => !daftarAktif(T, 'sari@contoh.id', 'abc', false) && daftarAktif(T, 'sari@contoh.id', 'rahasia123', false), why:'Tombol seharusnya nonaktif bila sandi kurang dari 8 karakter, dan aktif bila 8 karakter atau lebih.'},
    {t:'Tambahkan syarat ketiga: `&& setuju`. Tombol baru aktif setelah kotak persetujuan dicentang.',
     dari:'  const valid = email !== "" && sandi.length >= 8;', jadi:'  const valid = email !== "" && sandi.length >= 8 && setuju;',
     cek:T => !daftarAktif(T, 'sari@contoh.id', 'rahasia123', false) && daftarAktif(T, 'sari@contoh.id', 'rahasia123', true), why:'Tombol seharusnya nonaktif sampai kotak persetujuan dicentang.'}
  ]
};

M['for loops'] = {
  intinya: 'Perulangan `for` mengulang kode dengan penghitung: mulai dari mana (`let i = 1`), sampai kapan (`i <= 10`), dan naik berapa (`i++`). Sepuluh tombol tidak perlu ditulis satu per satu.',
  langkah: [
    {t:'Di bawah TODO, buat perulangan `for (let i = 1; i <= jumlahKursi; i++) { console.log(i); }`. CONSOLE menampilkan 1 sampai 10.',
     dari:'//       <button class="kursi">A1</button>, <button class="kursi">A2</button>, dan seterusnya ke dalam wadah', jadi:'//       <button class="kursi">A1</button>, <button class="kursi">A2</button>, dan seterusnya ke dalam wadah\nfor (let i = 1; i <= jumlahKursi; i++) {\n  console.log(i);\n}'},
    {t:'Ganti `console.log(i)` dengan menambahkan tombol: `wadah.innerHTML += \\`<button class="kursi">A${i}</button>\\`;`. Sepuluh kursi A1–A10 muncul.',
     dari:'  console.log(i);', jadi:'  wadah.innerHTML += `<button class="kursi">A${i}</button>`;'}
  ]
};
// @@ akhir @@
})();
