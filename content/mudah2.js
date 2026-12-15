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
M['for of'] = {
  intinya: '`for...of` mengambil isi array satu per satu, tanpa perlu mengurus nomor indeks: "untuk setiap harga di dalam daftar harga, lakukan ini".',
  langkah: [
    {t:'Di bawah TODO pertama, buat `for (const h of harga) { console.log(h); }`. CONSOLE menampilkan keempat harga.',
     dari:'// TODO: telusuri harga dengan for...of, tambahkan <li> ke #daftar dan jumlahkan ke total', jadi:'// TODO: telusuri harga dengan for...of, tambahkan <li> ke #daftar dan jumlahkan ke total\nfor (const h of harga) {\n  console.log(h);\n}'},
    {t:'Ganti `console.log(h)` dengan menambahkan butir: `document.getElementById("daftar").innerHTML += "<li>Rp" + h + "</li>";`.',
     dari:'  console.log(h);', jadi:'  document.getElementById("daftar").innerHTML += "<li>Rp" + h + "</li>";'},
    {t:'Di dalam perulangan, tambahkan `total += h;`. Lalu di bawah TODO kedua, tampilkan `total` di `#total`.',
     ubah:[{dari:'  document.getElementById("daftar").innerHTML += "<li>Rp" + h + "</li>";', jadi:'  document.getElementById("daftar").innerHTML += "<li>Rp" + h + "</li>";\n  total += h;'},
           {dari:'// TODO: tampilkan total di #total', jadi:'// TODO: tampilkan total di #total\ndocument.getElementById("total").textContent = total;'}]}
  ]
};

M['functions'] = {
  intinya: 'Fungsi itu seperti resep yang diberi nama: tulis langkahnya sekali, lalu "masak" kapan saja dengan memanggil namanya. Di sini fungsi dipanggil setiap kali tombol diklik.',
  langkah: [
    {t:'Di bawah TODO 1, buat fungsi `naik()` yang menambah `hitungan` lalu menampilkannya di `#hitungan`. Di bawah TODO 3, pasang fungsinya pada tombol: `document.getElementById("naik").addEventListener("click", naik);`.',
     ubah:[{dari:'// TODO 1: fungsi naik()', jadi:'// TODO 1: fungsi naik()\nfunction naik() {\n  hitungan += 1;\n  document.getElementById("hitungan").textContent = hitungan;\n}'},
           {dari:'// TODO 3: pasang fungsi pada tombol #naik dan #simpan', jadi:'// TODO 3: pasang fungsi pada tombol #naik dan #simpan\ndocument.getElementById("naik").addEventListener("click", naik);'}],
     aksi:T => { T.click('#naik'); T.click('#naik'); T.click('#naik'); }},
    {t:'Buat fungsi `simpan()` yang menambahkan hitungan ke riwayat: `document.getElementById("riwayat").textContent += hitungan + " - ";`. Pasang pada tombol `#simpan`.',
     ubah:[{dari:'// TODO 2: fungsi simpan()', jadi:'// TODO 2: fungsi simpan()\nfunction simpan() {\n  document.getElementById("riwayat").textContent += hitungan + " - ";\n}'},
           {dari:'document.getElementById("naik").addEventListener("click", naik);', jadi:'document.getElementById("naik").addEventListener("click", naik);\ndocument.getElementById("simpan").addEventListener("click", simpan);'}],
     aksi:T => { T.click('#naik'); T.click('#naik'); T.click('#naik'); T.click('#simpan'); }},
    {t:'Di dalam `simpan()`, setelah mencatat riwayat, atur `hitungan = 0;` lalu perbarui tampilan `#hitungan`.',
     dari:'  document.getElementById("riwayat").textContent += hitungan + " - ";', jadi:'  document.getElementById("riwayat").textContent += hitungan + " - ";\n  hitungan = 0;\n  document.getElementById("hitungan").textContent = hitungan;',
     aksi:T => { T.click('#naik'); T.click('#naik'); T.click('#naik'); T.click('#simpan'); }}
  ]
};

M['function parameters'] = {
  intinya: 'Parameter adalah "bahan" yang dikirim ke fungsi. `formatRupiah(angka)` bisa dipakai untuk angka apa saja: setiap kali dipanggil, `angka` berisi nilai yang dikirim, misalnya 18000 atau 1250000.',
  langkah: [
    {t:'Di dalam fungsi, tulis `return "Rp" + angka;`. Harga tampil sebagai "Rp18000" (belum ada titik pemisah).',
     dari:'  // TODO: kembalikan teks seperti "Rp1.250.000"', jadi:'  // TODO: kembalikan teks seperti "Rp1.250.000"\n  return "Rp" + angka;'},
    {t:'Rapikan angkanya: ganti `angka` menjadi `angka.toLocaleString("id-ID")`. Hasilnya "Rp18.000".',
     dari:'  return "Rp" + angka;', jadi:'  return "Rp" + angka.toLocaleString("id-ID");'}
  ]
};

M['return statements'] = {
  intinya: '`return` adalah cara fungsi "menyerahkan hasil" kepada pemanggilnya, seperti kasir menyerahkan struk. Tanpa `return`, fungsi tetap berjalan tetapi tidak menghasilkan apa-apa (`undefined`).',
  langkah: [
    {t:'Di `hargaSetelahDiskon`, tulis `return harga - harga * persen / 100;`. Harga akhir 150000 tampil.',
     dari:'  // TODO 1: kembalikan harga setelah dipotong persen', jadi:'  // TODO 1: kembalikan harga setelah dipotong persen\n  return harga - harga * persen / 100;'},
    {t:'Di `hemat`, kembalikan selisihnya dengan memakai fungsi tadi: `return harga - hargaSetelahDiskon(harga, persen);`.',
     dari:'  // TODO 2: kembalikan selisih harga dengan hargaSetelahDiskon(...)', jadi:'  // TODO 2: kembalikan selisih harga dengan hargaSetelahDiskon(...)\n  return harga - hargaSetelahDiskon(harga, persen);'}
  ]
};

M['NOT operator (!)'] = {
  intinya: '`!` membalik nilai: benar menjadi salah, salah menjadi benar. `tampil = !tampil` menekan saklar bolak-balik, `!teks` berarti "teks kosong", dan `!catatan.includes(x)` berarti "x belum ada di daftar".',
  langkah: [
    {t:'Di listener tombol toggle, balik nilai dengan `tampil = !tampil;`, lalu atur `daftar.hidden = !tampil;`. Klik tombolnya: daftar tersembunyi.',
     dari:'  //         dan ganti teks tombol ("Sembunyikan" / "Tampilkan")', jadi:'  //         dan ganti teks tombol ("Sembunyikan" / "Tampilkan")\n  tampil = !tampil;\n  daftar.hidden = !tampil;',
     aksi:T => T.click('#toggle')},
    {t:'Tambahkan `toggle.textContent = tampil ? "Sembunyikan" : "Tampilkan";` agar teks tombol ikut berganti.',
     dari:'  daftar.hidden = !tampil;', jadi:'  daftar.hidden = !tampil;\n  toggle.textContent = tampil ? "Sembunyikan" : "Tampilkan";',
     aksi:T => T.click('#toggle')},
    {t:'Di listener Simpan (TODO 2), tolak isian kosong: `if (!teks) { pesan.textContent = "Catatan tidak boleh kosong."; return; }`.',
     dari:'  // TODO 2: jika teks kosong (gunakan !), tampilkan pesan galat lalu hentikan dengan return', jadi:'  // TODO 2: jika teks kosong (gunakan !), tampilkan pesan galat lalu hentikan dengan return\n  if (!teks) {\n    pesan.textContent = "Catatan tidak boleh kosong.";\n    return;\n  }',
     aksi:T => { T.type('#isi', '   '); T.click('#simpan'); }},
    {t:'Di bawah TODO 3, simpan catatan yang belum ada: `if (!catatan.includes(teks)) { catatan.push(teks); render(); }`.',
     dari:'  //         jika sudah ada, tampilkan "Catatan sudah ada."', jadi:'  //         jika sudah ada, tampilkan "Catatan sudah ada."\n  if (!catatan.includes(teks)) {\n    catatan.push(teks);\n    render();\n  }',
     aksi:T => { T.type('#isi', 'Belajar operator !'); T.click('#simpan'); }},
    {t:'Setelah `render();`, kosongkan input (`input.value = "";`) dan bersihkan pesan (`pesan.textContent = "";`).',
     dari:'    render();\n  }', jadi:'    render();\n    input.value = "";\n    pesan.textContent = "";\n  }',
     aksi:T => { T.type('#isi', '  '); T.click('#simpan'); T.type('#isi', 'Belajar operator !'); T.click('#simpan'); }},
    {t:'Tambahkan `else { pesan.textContent = "Catatan sudah ada."; }` untuk catatan yang sudah ada.',
     dari:'    pesan.textContent = "";\n  }', jadi:'    pesan.textContent = "";\n  } else {\n    pesan.textContent = "Catatan sudah ada.";\n  }',
     aksi:T => { T.type('#isi', 'Ulang materi DOM'); T.click('#simpan'); }}
  ]
};

M['arrays'] = {
  intinya: 'Array adalah daftar bernomor, dimulai dari nomor 0. `.push()` menambah isi di akhir, `.length` memberi jumlahnya, dan isi terakhir diambil dengan `daftar[daftar.length - 1]`.',
  langkah: [
    {t:'Di bawah TODO 1, tambahkan judul ke playlist dengan `playlist.push(judul);` lalu cetak `console.log(playlist.length);`. Ketik judul lagu, klik Tambah, dan lihat CONSOLE.',
     dari:'  // TODO 1: tambahkan judul ke akhir playlist', jadi:'  // TODO 1: tambahkan judul ke akhir playlist\n  playlist.push(judul);\n  console.log(playlist.length);',
     aksi:T => { T.type('#judul', 'Pelangi'); T.click('#tambah'); }},
    {t:'Ganti `console.log` dengan menampilkan jumlah lagu: `document.getElementById("jumlah").textContent = playlist.length;`.',
     dari:'  console.log(playlist.length);', jadi:'  document.getElementById("jumlah").textContent = playlist.length;',
     aksi:T => { T.type('#judul', 'Pelangi'); T.click('#tambah'); }},
    {t:'Tampilkan lagu terakhir di `#terakhir` dengan `playlist[playlist.length - 1]`.',
     dari:'  document.getElementById("jumlah").textContent = playlist.length;', jadi:'  document.getElementById("jumlah").textContent = playlist.length;\n  document.getElementById("terakhir").textContent = playlist[playlist.length - 1];',
     aksi:T => { T.type('#judul', 'Pelangi'); T.click('#tambah'); }},
    {t:'Di bawah TODO 3, kosongkan kolom isian: `document.getElementById("judul").value = "";`.',
     dari:'  // TODO 3: kosongkan kolom isian', jadi:'  // TODO 3: kosongkan kolom isian\n  document.getElementById("judul").value = "";',
     aksi:T => { T.type('#judul', 'Pelangi'); T.click('#tambah'); }}
  ]
};

M['objects'] = {
  intinya: 'Objek itu seperti kartu identitas: satu nama variabel berisi banyak keterangan berlabel (`nama`, `kota`, ...). Setiap keterangan dibaca atau diubah dengan titik: `akun.kota`.',
  langkah: [
    {t:'Di bawah TODO 1, ubah kota dengan `akun.kota = "Bandung";` lalu cetak `console.log(akun.kota);`.',
     dari:'// TODO 1: ubah kota menjadi "Bandung"', jadi:'// TODO 1: ubah kota menjadi "Bandung"\nakun.kota = "Bandung";\nconsole.log(akun.kota);'},
    {t:'Di bawah TODO 2, tampilkan nama: `document.getElementById("nama").textContent = akun.nama;`.',
     dari:'// TODO 2: isi #nama, #kota, dan #bergabung dari objek akun', jadi:'// TODO 2: isi #nama, #kota, dan #bergabung dari objek akun\ndocument.getElementById("nama").textContent = akun.nama;'},
    {t:'Dengan cara yang sama, tampilkan `akun.kota` di `#kota` dan `akun.bergabung` di `#bergabung`.',
     dari:'document.getElementById("nama").textContent = akun.nama;', jadi:'document.getElementById("nama").textContent = akun.nama;\ndocument.getElementById("kota").textContent = akun.kota;\ndocument.getElementById("bergabung").textContent = akun.bergabung;'},
    {t:'Di bawah TODO 3, tampilkan jumlah keahlian: `akun.keahlian.length`.',
     dari:'// TODO 3: tampilkan jumlah keahlian', jadi:'// TODO 3: tampilkan jumlah keahlian\ndocument.getElementById("jumlah-keahlian").textContent = akun.keahlian.length;'}
  ]
};

M['objects in arrays'] = {
  intinya: 'Array berisi objek adalah bentuk data paling umum: daftar produk, daftar menu, daftar pengguna. Telusuri arraynya dengan perulangan, lalu baca keterangan setiap objek dengan titik (`m.nama`, `m.harga`).',
  langkah: [
    {t:'Di bawah TODO 1 & 2, buat `for (const m of menu) { console.log(m.nama, m.harga); }`.',
     dari:'// TODO 1 & 2: tampilkan setiap menu sebagai <div class="item">, tandai "Habis" bila stok 0', jadi:'// TODO 1 & 2: tampilkan setiap menu sebagai <div class="item">, tandai "Habis" bila stok 0\nfor (const m of menu) {\n  console.log(m.nama, m.harga);\n}'},
    {t:'Ganti `console.log` dengan menambahkan kartu: `` document.getElementById("daftar-menu").innerHTML += `<div class="item"><b>${m.nama}</b> · Rp${m.harga}</div>`; ``.',
     dari:'  console.log(m.nama, m.harga);', jadi:'  document.getElementById("daftar-menu").innerHTML +=\n    `<div class="item"><b>${m.nama}</b> · Rp${m.harga}</div>`;'},
    {t:'Tandai menu yang habis: buat `let label = "";`, isi `" · Habis"` bila `m.stok === 0`, lalu sisipkan `${label}` setelah harga.',
     dari:'  document.getElementById("daftar-menu").innerHTML +=\n    `<div class="item"><b>${m.nama}</b> · Rp${m.harga}</div>`;', jadi:'  let label = "";\n  if (m.stok === 0) {\n    label = " · Habis";\n  }\n  document.getElementById("daftar-menu").innerHTML +=\n    `<div class="item"><b>${m.nama}</b> · Rp${m.harga}${label}</div>`;'},
    {t:'Di bawah TODO 3, tampilkan nama menu pertama: `menu[0].nama`.',
     dari:'// TODO 3: tampilkan nama menu pertama di #rekomendasi', jadi:'// TODO 3: tampilkan nama menu pertama di #rekomendasi\ndocument.getElementById("rekomendasi").textContent = menu[0].nama;'}
  ]
};

M['The Math object'] = {
  intinya: '`Math.random()` memberi angka acak antara 0 dan 1 (misalnya 0,73). Dikali 6 menjadi 0 sampai 5,99; `Math.floor` membulatkan ke bawah menjadi 0 sampai 5; ditambah 1 menjadi 1 sampai 6, persis seperti dadu.',
  langkah: [
    {t:'Di dalam fungsi, tulis `return Math.random();`. Klik "Lempar dadu": muncul angka desimal antara 0 dan 1.',
     dari:'  // TODO: kembalikan bilangan bulat acak 1 sampai 6', jadi:'  // TODO: kembalikan bilangan bulat acak 1 sampai 6\n  return Math.random();',
     aksi:T => T.click('#lempar')},
    {t:'Kalikan dengan 6 dan bulatkan ke bawah: `return Math.floor(Math.random() * 6);`. Hasilnya 0 sampai 5.',
     dari:'  return Math.random();', jadi:'  return Math.floor(Math.random() * 6);',
     aksi:T => T.click('#lempar')},
    {t:'Tambahkan `+ 1` di ujungnya agar hasilnya 1 sampai 6.',
     dari:'  return Math.floor(Math.random() * 6);', jadi:'  return Math.floor(Math.random() * 6) + 1;',
     aksi:T => T.click('#lempar')}
  ]
};

M['.includes()'] = {
  intinya: '`.includes()` bertanya "apakah daftar ini berisi nilai tersebut?" dan menjawab `true` atau `false`. Rapikan dulu masukan pengguna dengan `.trim()` dan `.toLowerCase()` agar " Udang " tetap dikenali sebagai "udang".',
  langkah: [
    {t:'Rapikan masukan: ganti `const bahan = masukan;` menjadi `const bahan = masukan.trim().toLowerCase();`, lalu cetak `console.log(bahan);`.',
     dari:'  const bahan = masukan;', jadi:'  const bahan = masukan.trim().toLowerCase();\n  console.log(bahan);',
     aksi:T => { T.type('#bahan', '  Kacang Tanah '); T.click('#cek'); }},
    {t:'Di bawah TODO 2 & 3, tulis `if (alergen.includes(bahan)) { ... }` yang menampilkan "Peringatan: Anda alergi terhadap " + bahan di `#hasil`.',
     dari:'  // TODO 2 & 3: periksa dengan includes() dan tampilkan hasilnya di #hasil', jadi:'  // TODO 2 & 3: periksa dengan includes() dan tampilkan hasilnya di #hasil\n  if (alergen.includes(bahan)) {\n    document.getElementById("hasil").textContent = "Peringatan: Anda alergi terhadap " + bahan;\n  }',
     aksi:T => { T.type('#bahan', 'udang'); T.click('#cek'); }},
    {t:'Tambahkan `else` yang menampilkan "Aman dikonsumsi".',
     dari:'    document.getElementById("hasil").textContent = "Peringatan: Anda alergi terhadap " + bahan;\n  }', jadi:'    document.getElementById("hasil").textContent = "Peringatan: Anda alergi terhadap " + bahan;\n  } else {\n    document.getElementById("hasil").textContent = "Aman dikonsumsi";\n  }',
     aksi:T => { T.type('#bahan', 'tempe'); T.click('#cek'); }}
  ]
};

M['.filter()'] = {
  intinya: '`.filter()` seperti saringan: setiap isi array diuji dengan sebuah syarat, dan hanya yang lolos yang masuk ke array baru. Array aslinya tidak berubah.',
  langkah: [
    {t:'Ganti `const terjangkau = [];` dengan `produk.filter(p => p.harga < anggaran)`. Klik Saring: Earphone dan Powerbank muncul.',
     dari:'  const terjangkau = [];', jadi:'  const terjangkau = produk.filter(p => p.harga < anggaran);',
     aksi:T => T.click('#saring')},
    {t:'Coba anggaran 650000: Speaker seharga tepat 650000 belum ikut. Ganti `<` menjadi `<=` agar harga yang sama dengan anggaran juga lolos.',
     dari:'  const terjangkau = produk.filter(p => p.harga < anggaran);', jadi:'  const terjangkau = produk.filter(p => p.harga <= anggaran);',
     aksi:T => { T.type('#anggaran', '650000'); T.click('#saring'); }}
  ]
};

M['The JSON object'] = {
  intinya: 'JSON adalah format teks untuk mengirim data antarprogram. `JSON.parse()` mengubah teks JSON menjadi objek yang bisa dipakai, dan `JSON.stringify()` mengubah objek kembali menjadi teks untuk dikirim atau disimpan.',
  langkah: [
    {t:'Di bawah TODO 1, ubah teks menjadi objek: `const pesanan = JSON.parse(teksPesanan);` lalu `console.log(pesanan.pelanggan);`.',
     dari:'// TODO 1: ubah teksPesanan menjadi objek, lalu tampilkan pelanggan dan jumlah item', jadi:'// TODO 1: ubah teksPesanan menjadi objek, lalu tampilkan pelanggan dan jumlah item\nconst pesanan = JSON.parse(teksPesanan);\nconsole.log(pesanan.pelanggan);'},
    {t:'Tampilkan `pesanan.pelanggan` di `#pelanggan`.',
     dari:'console.log(pesanan.pelanggan);', jadi:'console.log(pesanan.pelanggan);\ndocument.getElementById("pelanggan").textContent = pesanan.pelanggan;'},
    {t:'Tampilkan jumlah item di `#jumlah-item` dengan `pesanan.item.length`.',
     dari:'document.getElementById("pelanggan").textContent = pesanan.pelanggan;', jadi:'document.getElementById("pelanggan").textContent = pesanan.pelanggan;\ndocument.getElementById("jumlah-item").textContent = pesanan.item.length;'},
    {t:'Di bawah TODO 2, ubah objek menjadi teks: `document.getElementById("kirim").textContent = JSON.stringify(pesananBaru);`.',
     dari:'// TODO 2: ubah pesananBaru menjadi teks JSON dan tampilkan di #kirim', jadi:'// TODO 2: ubah pesananBaru menjadi teks JSON dan tampilkan di #kirim\ndocument.getElementById("kirim").textContent = JSON.stringify(pesananBaru);'}
  ]
};

M['localStorage'] = {
  intinya: '`localStorage` adalah laci kecil milik browser yang isinya tidak hilang walaupun halaman ditutup. `setItem` menyimpan, `getItem` mengambil, dan `removeItem` membuang, semuanya memakai nama kunci.',
  langkah: [
    {t:'Di listener Simpan (TODO 1), simpan isi catatan: `localStorage.setItem("catatan", document.getElementById("isi").value);`.',
     dari:'  // TODO 1: simpan isi #isi dengan kunci "catatan"', jadi:'  // TODO 1: simpan isi #isi dengan kunci "catatan"\n  localStorage.setItem("catatan", document.getElementById("isi").value);',
     cek:T => { T.$('#isi').value = 'Beli galon'; T.click('#simpan'); return T.w.localStorage.getItem('catatan') === 'Beli galon'; }, why:'Setelah tombol Simpan diklik, localStorage dengan kunci "catatan" belum berisi isi catatan.'},
    {t:'Di bawah TODO 2 (paling atas), baca catatan saat halaman dimuat: `const tersimpan = localStorage.getItem("catatan");` dan bila ada, masukkan ke `#isi`.',
     dari:'// TODO 2: saat halaman dimuat, tampilkan catatan yang tersimpan (jika ada)', jadi:'// TODO 2: saat halaman dimuat, tampilkan catatan yang tersimpan (jika ada)\nconst tersimpan = localStorage.getItem("catatan");\nif (tersimpan) {\n  document.getElementById("isi").value = tersimpan;\n}',
     cek:async T => { T.w.localStorage.setItem('catatan', 'Beli galon'); await T.reload(); return T.$('#isi').value === 'Beli galon'; }, why:'Setelah halaman dimuat ulang, catatan yang tersimpan belum dimasukkan kembali ke kolom.'},
    {t:'Di listener Hapus (TODO 3), buang data dan kosongkan kolom: `localStorage.removeItem("catatan");` lalu `document.getElementById("isi").value = "";`.',
     dari:'  // TODO 3: hapus kunci "catatan" dan kosongkan #isi', jadi:'  // TODO 3: hapus kunci "catatan" dan kosongkan #isi\n  localStorage.removeItem("catatan");\n  document.getElementById("isi").value = "";',
     cek:T => { T.w.localStorage.setItem('catatan', 'x'); T.$('#isi').value = 'x'; T.click('#hapus'); return T.w.localStorage.getItem('catatan') === null && T.$('#isi').value === ''; }, why:'Tombol Hapus belum menghapus kunci "catatan" atau belum mengosongkan kolom.'}
  ]
};

M['import/export'] = {
  intinya: 'Modul memecah kode ke beberapa berkas. Berkas yang punya fungsi menandainya dengan `export` ("boleh dipinjam"), dan berkas lain mengambilnya dengan `import` ("saya pinjam").',
  langkah: [
    {t:'Buka `utils.js` dan tambahkan `export` di depan `function formatRupiah`.', p:'utils.js',
     dari:'function formatRupiah(angka) {', jadi:'export function formatRupiah(angka) {',
     cek:T => /export\s+function\s+formatRupiah|export\s*\{[^}]*formatRupiah/.test(T.files['utils.js'] || ''), why:'`utils.js` belum mengekspor `formatRupiah`.'},
    {t:'Di `index.js`, di bawah TODO 2, tulis `import { formatRupiah } from "./utils.js";`. Harga "Rp249.000" langsung tampil.',
     dari:'// TODO 2: impor formatRupiah dari "./utils.js"', jadi:'// TODO 2: impor formatRupiah dari "./utils.js"\nimport { formatRupiah } from "./utils.js";'}
  ]
};
// @@ akhir @@
})();
