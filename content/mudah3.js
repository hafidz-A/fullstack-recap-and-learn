(() => {
const M = window.MUDAH = window.MUDAH || {};
const tidakReload = T => !T.warns().some(w => /preventDefault/.test(w));

M['The DOM'] = {
  intinya: 'DOM adalah "peta" halaman yang bisa dibaca dan diubah oleh JavaScript. `document` adalah pintu masuknya: dari sana Anda bisa mencari elemen (misalnya dengan `querySelectorAll`) dan mengubah hal seperti `document.title`, yaitu judul di tab browser.',
  langkah: [
    {t:'Ganti `const jumlah = 0;` dengan `document.querySelectorAll(".belum-dibaca").length`, lalu cetak `console.log(jumlah);`. CONSOLE menampilkan 3.',
     dari:'  const jumlah = 0;', jadi:'  const jumlah = document.querySelectorAll(".belum-dibaca").length;\n  console.log(jumlah);'},
    {t:'Di bawah TODO 2, ubah judul tab: `document.title = "(" + jumlah + ") Kotak Masuk";`.',
     dari:'  // TODO 2: atur document.title sesuai jumlah', jadi:'  // TODO 2: atur document.title sesuai jumlah\n  document.title = "(" + jumlah + ") Kotak Masuk";'},
    {t:'Klik "Tandai semua dibaca": judulnya menjadi "(0) Kotak Masuk", padahal seharusnya cukup "Kotak Masuk". Bungkus baris tadi dengan `if (jumlah > 0) { ... } else { document.title = "Kotak Masuk"; }`.',
     dari:'  document.title = "(" + jumlah + ") Kotak Masuk";', jadi:'  if (jumlah > 0) {\n    document.title = "(" + jumlah + ") Kotak Masuk";\n  } else {\n    document.title = "Kotak Masuk";\n  }',
     aksi:T => T.click('#baca')}
  ]
};

M['getElementById()'] = {
  intinya: '`getElementById("x")` mengambil satu elemen yang memiliki `id="x"`. Simpan hasilnya di variabel agar bisa dipakai berulang kali, misalnya untuk mengisi teks atau mengubah gaya.',
  langkah: [
    {t:'Di bawah TODO 1, ambil elemen resi: `const resiEl = document.getElementById("resi");`. Lalu di bawah TODO 2, isi teksnya: `resiEl.textContent = paket.resi;`.',
     ubah:[{dari:'// TODO 1: ambil ketiga elemen dengan getElementById', jadi:'// TODO 1: ambil ketiga elemen dengan getElementById\nconst resiEl = document.getElementById("resi");'},
           {dari:'// TODO 2: isi elemen dari objek paket', jadi:'// TODO 2: isi elemen dari objek paket\nresiEl.textContent = paket.resi;'}]},
    {t:'Lakukan hal yang sama untuk `posisiEl` (id `posisi`) dan `estimasiEl` (id `estimasi`), lalu isi dengan `paket.posisi` dan `paket.estimasi`.',
     ubah:[{dari:'const resiEl = document.getElementById("resi");', jadi:'const resiEl = document.getElementById("resi");\nconst posisiEl = document.getElementById("posisi");\nconst estimasiEl = document.getElementById("estimasi");'},
           {dari:'resiEl.textContent = paket.resi;', jadi:'resiEl.textContent = paket.resi;\nposisiEl.textContent = paket.posisi;\nestimasiEl.textContent = paket.estimasi;'}]},
    {t:'Di bawah TODO 3, ubah warna teks posisi: `posisiEl.style.color = "#12a35a";`.',
     dari:'// TODO 3: ubah warna teks posisi menjadi #12a35a', jadi:'// TODO 3: ubah warna teks posisi menjadi #12a35a\nposisiEl.style.color = "#12a35a";'}
  ]
};

M['getElementsByClassName'] = {
  intinya: '`getElementsByClassName("x")` mengumpulkan semua elemen berkelas `x` dalam satu daftar. Daftar itu bisa diulang dengan `for...of`, dan `.length` memberi tahu jumlahnya.',
  langkah: [
    {t:'Di bawah TODO 1, tulis `const habis = document.getElementsByClassName("stok-habis");` lalu `console.log(habis.length);`. CONSOLE menampilkan 2.',
     dari:'// TODO 1: ambil semua elemen .stok-habis', jadi:'// TODO 1: ambil semua elemen .stok-habis\nconst habis = document.getElementsByClassName("stok-habis");\nconsole.log(habis.length);'},
    {t:'Di bawah TODO 2, ulangi daftarnya: `for (const produk of habis) { ... }`. Di dalamnya ambil tombolnya dengan `produk.querySelector("button")`, lalu ubah teksnya menjadi "Stok habis".',
     dari:'// TODO 2: untuk setiap elemen, ubah tombolnya (teks "Stok habis" dan disabled)', jadi:'// TODO 2: untuk setiap elemen, ubah tombolnya (teks "Stok habis" dan disabled)\nfor (const produk of habis) {\n  const tombol = produk.querySelector("button");\n  tombol.textContent = "Stok habis";\n}'},
    {t:'Masih di dalam perulangan, nonaktifkan tombolnya: `tombol.disabled = true;`.',
     dari:'  tombol.textContent = "Stok habis";', jadi:'  tombol.textContent = "Stok habis";\n  tombol.disabled = true;'},
    {t:'Di bawah TODO 3, tampilkan jumlahnya: `document.getElementById("jumlah-habis").textContent = habis.length;`.',
     dari:'// TODO 3: tampilkan jumlahnya di #jumlah-habis', jadi:'// TODO 3: tampilkan jumlahnya di #jumlah-habis\ndocument.getElementById("jumlah-habis").textContent = habis.length;'}
  ]
};

M['querySelector'] = {
  intinya: '`querySelector` memakai selektor CSS (seperti `#panel .baru`) dan mengembalikan elemen PERTAMA yang cocok. `querySelectorAll` mengembalikan SEMUA elemen yang cocok dalam satu daftar.',
  langkah: [
    {t:'Di bawah TODO 1, tulis `const pertama = document.querySelector("#panel .baru");` lalu `console.log(pertama.textContent);`. CONSOLE menampilkan notifikasi baru yang pertama.',
     dari:'// TODO 1: notifikasi .baru pertama di dalam #panel diberi kelas "sorot"', jadi:'// TODO 1: notifikasi .baru pertama di dalam #panel diberi kelas "sorot"\nconst pertama = document.querySelector("#panel .baru");\nconsole.log(pertama.textContent);'},
    {t:'Beri elemen itu kelas sorot: `pertama.classList.add("sorot");`.',
     dari:'console.log(pertama.textContent);', jadi:'console.log(pertama.textContent);\npertama.classList.add("sorot");'},
    {t:'Di bawah TODO 2, ambil semuanya dengan `querySelectorAll("#panel .baru")` dan tampilkan `.length` di `#lencana`.',
     dari:'// TODO 2: hitung semua .baru dan tampilkan di #lencana', jadi:'// TODO 2: hitung semua .baru dan tampilkan di #lencana\nconst semuaBaru = document.querySelectorAll("#panel .baru");\ndocument.getElementById("lencana").textContent = semuaBaru.length;'}
  ]
};

M['innerText'] = {
  intinya: '`innerText` adalah teks yang terlihat di dalam elemen. Mengisinya, misalnya `el.innerText = 5`, mengganti tulisan di layar. Polanya: simpan skor di variabel, ubah variabelnya, lalu tampilkan ulang.',
  langkah: [
    {t:'Di bawah TODO 1, tambahkan poin: `skorTuanRumah += poin;` lalu `console.log(skorTuanRumah);`. Klik +3: CONSOLE menampilkan 3, tetapi papan skor belum berubah.',
     dari:'  // TODO 1: tambahkan poin ke skorTuanRumah', jadi:'  // TODO 1: tambahkan poin ke skorTuanRumah\n  skorTuanRumah += poin;\n  console.log(skorTuanRumah);',
     aksi:T => T.$$('.papan button')[2].click()},
    {t:'Di bawah TODO 2, tampilkan skornya: `document.getElementById("skor-tuan-rumah").innerText = skorTuanRumah;`.',
     dari:'  // TODO 2: tampilkan skor dengan innerText', jadi:'  // TODO 2: tampilkan skor dengan innerText\n  document.getElementById("skor-tuan-rumah").innerText = skorTuanRumah;',
     aksi:T => T.$$('.papan button')[2].click()}
  ]
};

M['textContent'] = {
  intinya: '`innerHTML` membaca teks sebagai HTML, jadi `<b>` benar-benar menjadi tebal, dan ini bisa disalahgunakan orang. `textContent` menampilkan teks apa adanya, sehingga aman untuk isian pengguna.',
  langkah: [
    {t:'Ketik `<b>Halo</b>` di kolom komentar: pratinjaunya menjadi tebal. Ganti `.innerHTML` menjadi `.textContent` agar tag tampil sebagai teks biasa.',
     dari:'  document.getElementById("pratinjau").innerHTML = isi;', jadi:'  document.getElementById("pratinjau").textContent = isi;',
     aksi:T => T.type('#komentar', '<b>Halo</b>')},
    {t:'Di bawah TODO 2, tampilkan jumlah karakter: `document.getElementById("jumlah-karakter").textContent = isi.length;`.',
     dari:'  // TODO 2: tampilkan jumlah karakter di #jumlah-karakter', jadi:'  // TODO 2: tampilkan jumlah karakter di #jumlah-karakter\n  document.getElementById("jumlah-karakter").textContent = isi.length;',
     aksi:T => T.type('#komentar', '<b>Halo</b>')}
  ]
};

M['innerHTML'] = {
  intinya: '`innerHTML` mengisi elemen dengan teks yang dibaca sebagai HTML, sehingga tag seperti `<li>` dan `<a>` benar-benar menjadi elemen. Caranya hemat: susun dulu semua HTML dalam satu string, lalu masukkan sekali saja.',
  langkah: [
    {t:'Di bawah TODO 1, susun string dengan perulangan `for (const t of tautan) { ... }` yang berisi `` html += `<li>${t}</li>`; ``, lalu setelah perulangan tulis `console.log(html);`.',
     dari:'// TODO 1: susun <li><a href="..." target="_blank">...</a></li> untuk setiap tautan', jadi:'// TODO 1: susun <li><a href="..." target="_blank">...</a></li> untuk setiap tautan\nfor (const t of tautan) {\n  html += `<li>${t}</li>`;\n}\nconsole.log(html);'},
    {t:'Di bawah TODO 2, masukkan string itu ke halaman: `document.getElementById("daftar-tautan").innerHTML = html;`. Muncul 3 butir daftar.',
     dari:'// TODO 2: masukkan html ke #daftar-tautan', jadi:'// TODO 2: masukkan html ke #daftar-tautan\ndocument.getElementById("daftar-tautan").innerHTML = html;'},
    {t:'Jadikan isinya tautan: ubah barisnya menjadi `` html += `<li><a href="${t}" target="_blank">${t}</a></li>`; ``.',
     dari:'  html += `<li>${t}</li>`;', jadi:'  html += `<li><a href="${t}" target="_blank">${t}</a></li>`;'}
  ]
};

M['element.style'] = {
  intinya: '`elemen.style.namaProperti = "nilai"` mengubah CSS satu elemen dari JavaScript. Nama propertinya ditulis camelCase (`backgroundColor`), dan nilai berukuran butuh satuan, misalnya `persen + "%"`.',
  langkah: [
    {t:'Ganti `const persen = 0;` dengan `terkumpul / target * 100`, lalu `console.log(persen);`. CONSOLE menampilkan 70.',
     dari:'  const persen = 0;', jadi:'  const persen = terkumpul / target * 100;\n  console.log(persen);'},
    {t:'Di bawah TODO 2, ambil bilahnya dan atur lebarnya: `const bilah = document.getElementById("isi-bilah");` lalu `bilah.style.width = persen + "%";`.',
     dari:'  // TODO 2: atur lebar bilah dan tampilkan persen', jadi:'  // TODO 2: atur lebar bilah dan tampilkan persen\n  const bilah = document.getElementById("isi-bilah");\n  bilah.style.width = persen + "%";'},
    {t:'Tampilkan juga angkanya: `document.getElementById("persen").textContent = persen;`.',
     dari:'  bilah.style.width = persen + "%";', jadi:'  bilah.style.width = persen + "%";\n  document.getElementById("persen").textContent = persen;'},
    {t:'Isi 6000000 lalu klik Perbarui: hasilnya 120%. Batasi agar maksimal 100 dengan `Math.min(100, terkumpul / target * 100)`.',
     dari:'  const persen = terkumpul / target * 100;', jadi:'  const persen = Math.min(100, terkumpul / target * 100);',
     aksi:T => { T.type('#terkumpul', '6000000'); T.click('#perbarui'); }},
    {t:'Di bawah TODO 3, tulis `if (persen === 100) { bilah.style.backgroundColor = "#12a35a"; }`.',
     dari:'  // TODO 3: jika persen 100, ubah warna bilah menjadi #12a35a', jadi:'  // TODO 3: jika persen 100, ubah warna bilah menjadi #12a35a\n  if (persen === 100) {\n    bilah.style.backgroundColor = "#12a35a";\n  }',
     aksi:T => { T.type('#terkumpul', '6000000'); T.click('#perbarui'); }}
  ]
};

M['toggling classes'] = {
  intinya: '`classList.toggle("gelap")` bekerja seperti saklar lampu: kalau kelasnya belum ada, ditambahkan; kalau sudah ada, dihapus. Ia juga mengembalikan `true` atau `false`, sehingga Anda tahu keadaannya sekarang.',
  langkah: [
    {t:'Di bawah TODO 1, tulis `document.body.classList.toggle("gelap");`. Klik tombolnya: halaman menjadi gelap, klik lagi kembali terang.',
     dari:'  // TODO 1: toggle kelas "gelap" pada body', jadi:'  // TODO 1: toggle kelas "gelap" pada body\n  document.body.classList.toggle("gelap");',
     aksi:T => T.click('#mode')},
    {t:'Simpan hasil toggle di variabel: `const gelap = document.body.classList.toggle("gelap");`, lalu `console.log(gelap);`. Klik pertama mencetak `true`.',
     dari:'  document.body.classList.toggle("gelap");', jadi:'  const gelap = document.body.classList.toggle("gelap");\n  console.log(gelap);',
     aksi:T => T.click('#mode')},
    {t:'Di bawah TODO 2, ubah teks tombol: `document.getElementById("mode").textContent = gelap ? "Mode terang" : "Mode gelap";`.',
     dari:'  // TODO 2: sesuaikan teks tombol', jadi:'  // TODO 2: sesuaikan teks tombol\n  document.getElementById("mode").textContent = gelap ? "Mode terang" : "Mode gelap";',
     aksi:T => T.click('#mode')}
  ]
};

M['classList.remove'] = {
  intinya: '`classList.add("galat")` memasang kelas, dan `classList.remove("galat")` mencabutnya, tanpa mengganggu kelas lain seperti `kolom`. Ini berbeda dengan `className = "..."` yang mengganti seluruh kelas sekaligus.',
  langkah: [
    {t:'Di bawah TODO, ambil kolomnya lalu tandai bila tidak valid: `const kolom = document.getElementById("ponsel");` dan `if (!valid) { kolom.classList.add("galat"); }`. Ketik 0812: kolom memerah.',
     dari:'  // TODO: tambahkan kelas "galat" jika tidak valid, hapus jika valid', jadi:'  // TODO: tambahkan kelas "galat" jika tidak valid, hapus jika valid\n  const kolom = document.getElementById("ponsel");\n  if (!valid) {\n    kolom.classList.add("galat");\n  }',
     aksi:T => T.type('#ponsel', '0812')},
    {t:'Lanjutkan mengetik sampai 081234567890: tanda merahnya tidak hilang. Ubah menjadi `if (valid) { kolom.classList.remove("galat"); } else { kolom.classList.add("galat"); }`.',
     dari:'  if (!valid) {\n    kolom.classList.add("galat");\n  }', jadi:'  if (valid) {\n    kolom.classList.remove("galat");\n  } else {\n    kolom.classList.add("galat");\n  }',
     cek:T => { T.type('#ponsel', '0812'); const merah = T.$('#ponsel').classList.contains('galat'); T.type('#ponsel', '081234567890'); const c = T.$('#ponsel').classList; return {ok:merah && !c.contains('galat') && c.contains('kolom'), why:!merah ? 'Nomor "0812" belum ditandai dengan kelas galat.' : c.contains('galat') ? 'Setelah nomor menjadi valid (081234567890), kelas galat belum dihapus.' : 'Kelas `kolom` ikut terhapus. Pakai `classList.remove("galat")`, bukan mengganti className.'}; }}
  ]
};

M['setTimeout'] = {
  intinya: '`setTimeout(fungsi, ms)` menitipkan fungsi untuk dijalankan nanti, setelah sekian milidetik. Kode di bawahnya tidak menunggu; ia langsung lanjut berjalan.',
  langkah: [
    {t:'Di bawah TODO 1, tampilkan toast: `const toast = document.getElementById("toast");` lalu `toast.classList.add("tampil");`. Klik Simpan: notifikasinya muncul, tetapi tidak pernah hilang.',
     dari:'  // TODO 1: tampilkan toast', jadi:'  // TODO 1: tampilkan toast\n  const toast = document.getElementById("toast");\n  toast.classList.add("tampil");',
     aksi:T => T.click('#simpan')},
    {t:'Di bawah TODO 2, tulis `setTimeout(function () { toast.classList.remove("tampil"); }, 1500);`. Sekarang notifikasinya hilang sendiri setelah 1,5 detik.',
     dari:'  // TODO 2: sembunyikan kembali setelah 1500 ms', jadi:'  // TODO 2: sembunyikan kembali setelah 1500 ms\n  setTimeout(function () {\n    toast.classList.remove("tampil");\n  }, 1500);',
     cek:async T => { T.click('#simpan'); await T.wait(1000); const masih = T.$('#toast').classList.contains('tampil'); await T.wait(800); return masih && !T.$('#toast').classList.contains('tampil'); },
     why:'Notifikasi seharusnya masih tampil 1 detik setelah diklik, lalu hilang sekitar 1,5 detik setelah diklik.'}
  ]
};

M['addEventListener()'] = {
  intinya: '`addEventListener("click", fungsi)` memasang "telinga" pada tombol: setiap kali tombol diklik, fungsi itu dijalankan. Isi fungsinya cukup mengubah data (variabel), lalu memanggil fungsi yang menampilkan data tersebut.',
  langkah: [
    {t:'Di bawah TODO 1, pasang telinga pada tombol +: `document.getElementById("tambah").addEventListener("click", function () { console.log("tambah diklik"); });`. Klik +: CONSOLE mencetak pesannya.',
     dari:'// TODO 1: tombol #tambah menambah jumlah', jadi:'// TODO 1: tombol #tambah menambah jumlah\ndocument.getElementById("tambah").addEventListener("click", function () {\n  console.log("tambah diklik");\n});',
     aksi:T => T.click('#tambah')},
    {t:'Ganti `console.log(...)` di dalamnya dengan `jumlah++;` dan `tampilkan();`. Klik + dua kali: jumlah 3 dan total 135000.',
     dari:'  console.log("tambah diklik");', jadi:'  jumlah++;\n  tampilkan();',
     aksi:T => { T.click('#tambah'); T.click('#tambah'); }},
    {t:'Di bawah TODO 2, lakukan hal serupa untuk tombol −: `jumlah--;` lalu `tampilkan();`.',
     dari:'// TODO 2: tombol #kurang mengurangi jumlah, minimal 1', jadi:'// TODO 2: tombol #kurang mengurangi jumlah, minimal 1\ndocument.getElementById("kurang").addEventListener("click", function () {\n  jumlah--;\n  tampilkan();\n});',
     aksi:T => { T.click('#tambah'); T.click('#tambah'); T.click('#kurang'); }},
    {t:'Klik − saat jumlah 1: jumlahnya menjadi 0. Bungkus `jumlah--;` dengan `if (jumlah > 1) { ... }`.',
     dari:'  jumlah--;', jadi:'  if (jumlah > 1) {\n    jumlah--;\n  }',
     aksi:T => { T.click('#kurang'); T.click('#tambah'); }}
  ]
};

M['input.value'] = {
  intinya: '`input.value` adalah isi kotak isian, dan isinya selalu berupa TEKS. Ubah dulu menjadi angka dengan `Number(...)` sebelum dipakai untuk menghitung.',
  langkah: [
    {t:'Di bawah TODO 1, baca kedua kolom sebagai angka: `const berat = Number(document.getElementById("berat").value);` dan `const tinggi = Number(document.getElementById("tinggi").value) / 100;` (cm menjadi meter). Cetak `console.log(berat, tinggi);`.',
     dari:'  // TODO 1: baca berat dan tinggi sebagai angka', jadi:'  // TODO 1: baca berat dan tinggi sebagai angka\n  const berat = Number(document.getElementById("berat").value);\n  const tinggi = Number(document.getElementById("tinggi").value) / 100;\n  console.log(berat, tinggi);',
     aksi:T => T.click('#hitung')},
    {t:'Di bawah TODO 2, hitung `const imt = berat / (tinggi * tinggi);` dan tampilkan di `#imt`. Hasilnya angka dengan banyak desimal.',
     dari:'  // TODO 2: hitung IMT dan tampilkan dengan satu desimal', jadi:'  // TODO 2: hitung IMT dan tampilkan dengan satu desimal\n  const imt = berat / (tinggi * tinggi);\n  document.getElementById("imt").textContent = imt;',
     aksi:T => T.click('#hitung')},
    {t:'Rapikan menjadi satu desimal: ganti `= imt;` dengan `= imt.toFixed(1);`. Tampil 22.9.',
     dari:'  document.getElementById("imt").textContent = imt;', jadi:'  document.getElementById("imt").textContent = imt.toFixed(1);',
     aksi:T => T.click('#hitung')},
    {t:'Di bawah TODO 3, tentukan kategori: mulai dengan `let kategori = "Berlebih";`, lalu `if (imt < 18.5) { kategori = "Kurus"; } else if (imt < 25) { kategori = "Normal"; }`, dan tampilkan di `#kategori`.',
     dari:'  // TODO 3: tentukan dan tampilkan kategori', jadi:'  // TODO 3: tentukan dan tampilkan kategori\n  let kategori = "Berlebih";\n  if (imt < 18.5) {\n    kategori = "Kurus";\n  } else if (imt < 25) {\n    kategori = "Normal";\n  }\n  document.getElementById("kategori").textContent = kategori;',
     aksi:T => T.click('#hitung')}
  ]
};

const kirimTamu = T => { T.type('#nama', 'Rina'); T.type('#pesan', 'Selamat menempuh hidup baru'); T.submit('#buku-tamu'); };
M['forms'] = {
  intinya: 'Formulir memicu peristiwa `submit` saat dikirim. Tangkap peristiwa itu, panggil `event.preventDefault()` agar halaman tidak dimuat ulang, lalu olah datanya dengan JavaScript.',
  langkah: [
    {t:'Di bawah TODO, pasang listener: `form.addEventListener("submit", function (event) { event.preventDefault(); });`. Sekarang mengirim formulir tidak lagi memuat ulang halaman.',
     dari:'// TODO: tangani submit: cegah muat ulang, tambahkan <li>Nama: ucapan</li>, lalu kosongkan formulir', jadi:'// TODO: tangani submit: cegah muat ulang, tambahkan <li>Nama: ucapan</li>, lalu kosongkan formulir\nform.addEventListener("submit", function (event) {\n  event.preventDefault();\n});',
     cek:async T => { kirimTamu(T); await T.wait(700); return tidakReload(T); },
     why:'Formulir masih memuat ulang halaman saat dikirim (lihat peringatan di CONSOLE). Pasang listener `submit` dan panggil `event.preventDefault()`.'},
    {t:'Di dalam listener, baca isian: `const nama = document.getElementById("nama").value;`, `const pesan = document.getElementById("pesan").value;`, lalu `console.log(nama + ": " + pesan);`.',
     dari:'  event.preventDefault();', jadi:'  event.preventDefault();\n  const nama = document.getElementById("nama").value;\n  const pesan = document.getElementById("pesan").value;\n  console.log(nama + ": " + pesan);',
     aksi:kirimTamu},
    {t:'Buat butir daftar baru: `const li = document.createElement("li");`, isi `li.textContent = nama + ": " + pesan;`, lalu `document.getElementById("ucapan").appendChild(li);`.',
     dari:'  console.log(nama + ": " + pesan);', jadi:'  console.log(nama + ": " + pesan);\n  const li = document.createElement("li");\n  li.textContent = nama + ": " + pesan;\n  document.getElementById("ucapan").appendChild(li);',
     aksi:kirimTamu},
    {t:'Terakhir, kosongkan formulir: `form.reset();`.',
     dari:'  document.getElementById("ucapan").appendChild(li);', jadi:'  document.getElementById("ucapan").appendChild(li);\n  form.reset();',
     aksi:kirimTamu}
  ]
};

M['event.preventDefault'] = {
  intinya: 'Beberapa elemen punya perilaku bawaan; misalnya, formulir yang dikirim akan memuat ulang halaman. `event.preventDefault()` membatalkan perilaku bawaan itu, sehingga JavaScript Anda yang mengambil alih.',
  langkah: [
    {t:'Beri fungsi itu parameter: ubah `function ()` menjadi `function (event)`, lalu tulis `console.log(event.type);` di baris pertama fungsinya. Kirim formulir: CONSOLE mencetak "submit".',
     dari:'document.getElementById("cari").addEventListener("submit", function () {', jadi:'document.getElementById("cari").addEventListener("submit", function (event) {\n  console.log(event.type);',
     aksi:T => { T.type('#kata', 'bumi'); T.submit('#cari'); }},
    {t:'Batalkan perilaku bawaannya: di bawah `console.log(event.type);` tambahkan `event.preventDefault();`. Hasil pencarian sekarang tetap tampil.',
     dari:'  console.log(event.type);', jadi:'  console.log(event.type);\n  event.preventDefault();',
     cek:async T => { T.type('#kata', 'bumi'); T.submit('#cari'); await T.wait(900); return tidakReload(T) && T.text('#hasil') === 'Ditemukan: Bumi Manusia'; },
     why:'Setelah formulir dikirim, halaman masih dimuat ulang sehingga hasil pencarian hilang. Panggil `event.preventDefault()` di dalam fungsi.'}
  ]
};

const kirimLari = (T, ukuran) => { T.type('input[name=nama]', 'Budi'); T.type('select[name=kategori]', '10K'); if (ukuran) T.type('select[name=ukuran]', 'L'); T.submit('#daftar'); };
M['formData & .get()'] = {
  intinya: '`new FormData(form)` mengumpulkan semua isian formulir sekaligus. Ambil satu nilai dengan `.get("nama")`, memakai kunci yang sama dengan atribut `name` pada elemennya.',
  langkah: [
    {t:'Di bawah TODO 1, tulis `const data = new FormData(event.target);` lalu `console.log(data.get("nama"));`. Isi nama Budi lalu kirim: CONSOLE mencetak Budi.',
     dari:'  // TODO 1: buat FormData dari formulir', jadi:'  // TODO 1: buat FormData dari formulir\n  const data = new FormData(event.target);\n  console.log(data.get("nama"));',
     aksi:T => kirimLari(T)},
    {t:'Di bawah TODO 2 & 3, ambil `nama` dan `kategori` dengan `.get()`, lalu tampilkan di `#ringkasan`: `` `${nama} · ${kategori}` ``.',
     dari:'  // TODO 2 & 3: ambil nama, kategori, ukuran lalu tampilkan "Nama · Kategori · Kaus Ukuran"', jadi:'  // TODO 2 & 3: ambil nama, kategori, ukuran lalu tampilkan "Nama · Kategori · Kaus Ukuran"\n  const nama = data.get("nama");\n  const kategori = data.get("kategori");\n  document.getElementById("ringkasan").textContent = `${nama} · ${kategori}`;',
     aksi:T => kirimLari(T)},
    {t:'Tambahkan `const ukuran = data.get("ukuran");` dan lengkapi teksnya menjadi `` `${nama} · ${kategori} · Kaus ${ukuran}` ``.',
     ubah:[{dari:'  const kategori = data.get("kategori");', jadi:'  const kategori = data.get("kategori");\n  const ukuran = data.get("ukuran");'},
           {dari:'  document.getElementById("ringkasan").textContent = `${nama} · ${kategori}`;', jadi:'  document.getElementById("ringkasan").textContent = `${nama} · ${kategori} · Kaus ${ukuran}`;'}],
     aksi:T => kirimLari(T, true)}
  ]
};

M['radio & checkbox inputs'] = {
  intinya: 'Radio: dari satu kelompok, hanya satu yang bisa dipilih; ambil yang terpilih dengan selektor `:checked`. Checkbox: bisa dicentang lebih dari satu; `querySelectorAll(...:checked).length` menghitung yang dicentang.',
  langkah: [
    {t:'Ganti `const harga = 0;` dengan `document.querySelector("input[name=ukuran]:checked").value`. Lihat totalnya: 500000! Itu karena `value` berupa teks, jadi "50000" + 0 digabung, bukan dijumlah.',
     dari:'  const harga = 0;', jadi:'  const harga = document.querySelector("input[name=ukuran]:checked").value;'},
    {t:'Ubah teks menjadi angka: bungkus dengan `Number(...)`. Totalnya menjadi 50000.',
     dari:'  const harga = document.querySelector("input[name=ukuran]:checked").value;', jadi:'  const harga = Number(document.querySelector("input[name=ukuran]:checked").value);'},
    {t:'Ganti `const jumlahTopping = 0;` dengan `document.querySelectorAll("input[name=topping]:checked").length`. Centang keju dan jamur: total bertambah 16000.',
     dari:'  const jumlahTopping = 0;', jadi:'  const jumlahTopping = document.querySelectorAll("input[name=topping]:checked").length;',
     aksi:T => { T.$('input[value=keju]').click(); T.$('input[value=jamur]').click(); }}
  ]
};

M["'disabled' attribute"] = {
  intinya: 'Atribut `disabled` membuat tombol tidak bisa diklik. Dari JavaScript, `tombol.disabled = true` menonaktifkannya dan `tombol.disabled = false` mengaktifkannya lagi. Sambungkan dengan `centang.checked` agar tombol mengikuti kotak centang.',
  langkah: [
    {t:'Di bawah TODO 1, nonaktifkan tombol: `tombol.disabled = true;`.',
     dari:'// TODO 1: nonaktifkan tombol saat halaman dimuat', jadi:'// TODO 1: nonaktifkan tombol saat halaman dimuat\ntombol.disabled = true;'},
    {t:'Di bawah TODO 2, aktifkan saat dicentang: `centang.addEventListener("change", function () { tombol.disabled = false; });`.',
     dari:'// TODO 2: saat centang berubah, sesuaikan keadaan tombol', jadi:'// TODO 2: saat centang berubah, sesuaikan keadaan tombol\ncentang.addEventListener("change", function () {\n  tombol.disabled = false;\n});',
     cek:T => { const awal = T.$('#buat').disabled; T.click('#setuju'); return {ok:awal && !T.$('#buat').disabled, why:awal ? 'Setelah kotak dicentang, tombol belum aktif.' : 'Tombol seharusnya masih nonaktif sebelum kotak dicentang (langkah 1).'}; }},
    {t:'Batalkan centang: tombolnya tetap aktif. Ganti `false` dengan `!centang.checked`, sehingga tombol nonaktif setiap kali kotak tidak dicentang.',
     dari:'  tombol.disabled = false;', jadi:'  tombol.disabled = !centang.checked;',
     aksi:T => { T.click('#setuju'); T.click('#setuju'); }}
  ]
};
M['data attributes'] = {
  intinya: 'Atribut `data-*` adalah "label tersembunyi" yang Anda tempel di elemen HTML, misalnya `data-kategori="kopi"`. Di JavaScript, label itu dibaca lewat `elemen.dataset`, dan nama berstrip berubah menjadi camelCase: `data-filter-kategori` dibaca sebagai `dataset.filterKategori`.',
  langkah: [
    {t:'Di HTML, beri label pada dua menu: `<li data-kategori="teh">Es Teh Lemon ...` dan `<li data-kategori="makanan">Roti Bakar Cokelat ...`.',
     ubah:[{p:'html', dari:'  <li>Es Teh Lemon <b>Rp12.000</b></li>', jadi:'  <li data-kategori="teh">Es Teh Lemon <b>Rp12.000</b></li>'},
           {p:'html', dari:'  <li>Roti Bakar Cokelat <b>Rp16.000</b></li>', jadi:'  <li data-kategori="makanan">Roti Bakar Cokelat <b>Rp16.000</b></li>'}]},
    {t:'Di JavaScript, ganti `const pilihan = "";` dengan `btn.dataset.filterKategori`, lalu `console.log(pilihan);`. Klik tombol Kopi: CONSOLE mencetak "kopi".',
     dari:'    const pilihan = "";', jadi:'    const pilihan = btn.dataset.filterKategori;\n    console.log(pilihan);',
     aksi:T => T.$$('.filter button')[1].click()},
    {t:'Di bawah TODO 2b, sembunyikan menu yang tidak cocok: `menu.forEach((item) => { item.hidden = item.dataset.kategori !== pilihan; });`. Klik Kopi: tinggal 2 menu.',
     dari:'    //         ("semua" menampilkan seluruh menu). Petunjuk: item.hidden = true / false', jadi:'    //         ("semua" menampilkan seluruh menu). Petunjuk: item.hidden = true / false\n    menu.forEach((item) => {\n      item.hidden = item.dataset.kategori !== pilihan;\n    });',
     aksi:T => T.$$('.filter button')[1].click()},
    {t:'Klik Semua: semua menu malah hilang, karena tidak ada menu berkategori "semua". Ubah syaratnya menjadi `item.hidden = pilihan !== "semua" && item.dataset.kategori !== pilihan;`.',
     dari:'      item.hidden = item.dataset.kategori !== pilihan;', jadi:'      item.hidden = pilihan !== "semua" && item.dataset.kategori !== pilihan;',
     cek:T => { const b = T.$$('.filter button'), tampil = () => T.$$('#menu li').filter(l => !l.hidden).length; b[1].click(); const kopi = tampil(); b[0].click(); return {ok:kopi === 2 && tampil() === 6, why:kopi !== 2 ? 'Filter Kopi seharusnya menampilkan 2 menu.' : 'Tombol Semua seharusnya menampilkan kembali 6 menu.'}; }},
    {t:'Di bawah TODO 3, tandai tombol yang diklik: `tombol.forEach((b) => { b.dataset.aktif = b === btn ? "ya" : "tidak"; });`.',
     dari:'    // TODO 3: tandai hanya tombol yang diklik dengan data-aktif="ya"', jadi:'    // TODO 3: tandai hanya tombol yang diklik dengan data-aktif="ya"\n    tombol.forEach((b) => {\n      b.dataset.aktif = b === btn ? "ya" : "tidak";\n    });',
     aksi:T => T.$$('.filter button')[2].click()}
  ]
};

const klikTugas = (T, aksi, i) => T.$$('#tugas button[data-aksi=' + aksi + ']')[i || 0].click();
const enter = T => T.$('#baru').dispatchEvent(new T.w.KeyboardEvent('keydown', {key:'Enter', bubbles:true}));
M['The event object (e)'] = {
  intinya: 'Setiap kali peristiwa terjadi, browser memberi fungsi Anda sebuah objek berisi keterangan, biasanya dinamai `e`. `e.target` adalah elemen yang benar-benar diklik, dan `e.key` adalah tombol keyboard yang ditekan. Satu listener di elemen induk cukup untuk melayani semua tombol di dalamnya.',
  langkah: [
    {t:'Di bawah TODO 1 & 2, pasang satu listener: `daftar.addEventListener("click", function (e) { console.log(e.target.textContent); });`. Klik tombol Selesai: CONSOLE mencetak "Selesai".',
     dari:'//             lalu gunakan e.target dan data-aksi untuk menandai selesai atau menghapus', jadi:'//             lalu gunakan e.target dan data-aksi untuk menandai selesai atau menghapus\ndaftar.addEventListener("click", function (e) {\n  console.log(e.target.textContent);\n});',
     aksi:T => klikTugas(T, 'selesai')},
    {t:'Ganti `console.log(...)` dengan: `const aksi = e.target.dataset.aksi;`, `const li = e.target.closest("li");`, lalu `if (aksi === "selesai") li.classList.toggle("selesai");`.',
     dari:'  console.log(e.target.textContent);', jadi:'  const aksi = e.target.dataset.aksi;\n  const li = e.target.closest("li");\n\n  if (aksi === "selesai") li.classList.toggle("selesai");',
     aksi:T => klikTugas(T, 'selesai')},
    {t:'Tambahkan satu baris lagi: `if (aksi === "hapus") li.remove();`. Klik Hapus di tugas kedua: tugas itu hilang.',
     dari:'  if (aksi === "selesai") li.classList.toggle("selesai");', jadi:'  if (aksi === "selesai") li.classList.toggle("selesai");\n  if (aksi === "hapus") li.remove();',
     aksi:T => klikTugas(T, 'hapus', 1)},
    {t:'Di bawah TODO 3: `input.addEventListener("keydown", function (e) { if (e.key === "Enter") { daftar.append(buatTugas(input.value)); input.value = ""; } });`.',
     dari:'// TODO 3: saat Enter ditekan di input (periksa e.key), tambahkan tugas baru dan kosongkan input', jadi:'// TODO 3: saat Enter ditekan di input (periksa e.key), tambahkan tugas baru dan kosongkan input\ninput.addEventListener("keydown", function (e) {\n  if (e.key === "Enter") {\n    daftar.append(buatTugas(input.value));\n    input.value = "";\n  }\n});',
     aksi:T => { T.type('#baru', 'Siram tanaman'); enter(T); }},
    {t:'Tekan Enter saat input hanya berisi spasi: muncul tugas kosong. Tambahkan syarat `&& input.value.trim() !== ""`, dan pakai `input.value.trim()` saat membuat tugas.',
     ubah:[{dari:'  if (e.key === "Enter") {', jadi:'  if (e.key === "Enter" && input.value.trim() !== "") {'},
           {dari:'    daftar.append(buatTugas(input.value));', jadi:'    daftar.append(buatTugas(input.value.trim()));'}],
     aksi:T => { T.type('#baru', '  Siram tanaman  '); enter(T); T.type('#baru', '   '); enter(T); }}
  ]
};

M['Object destructuring'] = {
  intinya: 'Destructuring adalah cara singkat membongkar isi objek ke variabel: `const { nama, peran } = anggota;` sama dengan menulis `const nama = anggota.nama;` dan `const peran = anggota.peran;`. Anda juga bisa memberi nilai cadangan: `kota = "Remote"`.',
  langkah: [
    {t:'Di dalam `buatKartu`, ganti `return "";` dengan `const { nama, peran, kota } = anggota;` lalu `` return `<article class="kartu"><h3>${nama}</h3></article>`; ``. Tiga kartu bernama muncul.',
     dari:'  return "";', jadi:'  const { nama, peran, kota } = anggota;\n  return `<article class="kartu"><h3>${nama}</h3></article>`;'},
    {t:'Tambahkan `<p>${peran} · ${kota}</p>` setelah `</h3>`. Perhatikan kartu Sari: kotanya "undefined".',
     dari:'  return `<article class="kartu"><h3>${nama}</h3></article>`;', jadi:'  return `<article class="kartu"><h3>${nama}</h3><p>${peran} · ${kota}</p></article>`;'},
    {t:'Beri nilai cadangan: ubah `kota` di destructuring menjadi `kota = "Remote"`.',
     dari:'  const { nama, peran, kota } = anggota;', jadi:'  const { nama, peran, kota = "Remote" } = anggota;'}
  ]
};

M['.map()'] = {
  intinya: '`.map()` membuat array BARU dengan mengubah setiap isinya satu per satu, misalnya setiap harga dikali 1,11. Array aslinya tidak berubah. Untuk mengembalikan objek dari arrow function, bungkus dengan kurung: `(p) => ({ ... })`.',
  langkah: [
    {t:'Ganti `const hargaPPN = [];` dengan salinan: `produk.map((p) => ({ nama: p.nama, harga: p.harga }))`. Struk menampilkan 3 produk dengan harga asli.',
     dari:'const hargaPPN = [];', jadi:'const hargaPPN = produk.map((p) => ({ nama: p.nama, harga: p.harga }));'},
    {t:'Tambahkan PPN: ubah `harga: p.harga` menjadi `harga: p.harga * 1.11`. Perhatikan angkanya berekor desimal panjang.',
     dari:'const hargaPPN = produk.map((p) => ({ nama: p.nama, harga: p.harga }));', jadi:'const hargaPPN = produk.map((p) => ({ nama: p.nama, harga: p.harga * 1.11 }));'},
    {t:'Bulatkan: `harga: Math.round(p.harga * 1.11)`.',
     dari:'const hargaPPN = produk.map((p) => ({ nama: p.nama, harga: p.harga * 1.11 }));', jadi:'const hargaPPN = produk.map((p) => ({ nama: p.nama, harga: Math.round(p.harga * 1.11) }));'}
  ]
};

M['.join()'] = {
  intinya: '`.join(pemisah)` menggabungkan isi array menjadi SATU teks, dengan pemisah pilihan Anda di antaranya. Tanpa `.join`, array yang diubah menjadi teks otomatis dipisah koma tanpa spasi.',
  langkah: [
    {t:'Tempelkan array begitu saja: ubah barisnya menjadi `"Pesanan: " + pesanan`. Hasilnya dipisah koma TANPA spasi.',
     dari:'document.getElementById("ringkas").textContent = "Pesanan: ";', jadi:'document.getElementById("ringkas").textContent = "Pesanan: " + pesanan;'},
    {t:'Pilih pemisahnya sendiri: ganti `+ pesanan` dengan `+ pesanan.join(", ")`.',
     dari:'document.getElementById("ringkas").textContent = "Pesanan: " + pesanan;', jadi:'document.getElementById("ringkas").textContent = "Pesanan: " + pesanan.join(", ");'},
    {t:'Layar dapur menampilkan koma di antara butir. Tambahkan `.join("")` di ujung `.map(...)` agar butirnya digabung tanpa pemisah.',
     dari:'document.getElementById("dapur").innerHTML = pesanan.map((p) => `<li>${p}</li>`);', jadi:'document.getElementById("dapur").innerHTML = pesanan.map((p) => `<li>${p}</li>`).join("");'}
  ]
};

M['Function expressions'] = {
  intinya: 'Function expression adalah fungsi yang disimpan di variabel: `const hitung = function (...) { ... };`. Bedanya dengan deklarasi biasa: ia baru bisa dipakai SETELAH barisnya dijalankan, jadi urutan kode penting.',
  langkah: [
    {t:'CONSOLE menunjukkan galat karena `tampilkan(10);` dipanggil sebelum `tampilkan` dibuat. Pindahkan baris `tampilkan(10);` ke bawah TODO 2. Galatnya berganti: sekarang `hitungDiskon` belum ada.',
     ubah:[{dari:'tampilkan(10);', jadi:''},
           {dari:'// TODO 2: pindahkan pemanggilan tampilkan(10) agar tidak terjadi galat', jadi:'// TODO 2: pindahkan pemanggilan tampilkan(10) agar tidak terjadi galat\ntampilkan(10);'}]},
    {t:'Di bawah TODO 1, buat fungsinya: `const hitungDiskon = function (harga, persen) { return harga - (harga * persen) / 100; };`. Harga akhir 135000 tampil.',
     dari:'//         (harga, persen) => harga setelah dipotong persen%', jadi:'//         (harga, persen) => harga setelah dipotong persen%\nconst hitungDiskon = function (harga, persen) {\n  return harga - (harga * persen) / 100;\n};'}
  ]
};

const js = T => T.files['index.js'] || '';
M['Arrow functions'] = {
  intinya: 'Arrow function adalah cara singkat menulis fungsi: `function (x) { return x * 2; }` menjadi `(x) => x * 2`. Bila isinya hanya satu ekspresi, kurung kurawal dan kata `return` boleh dihapus (return implisit).',
  langkah: [
    {t:'Ubah `kaloriLari` menjadi `const kaloriLari = (menit) => menit * 11;`. Hasil di halaman tetap 330.',
     dari:'const kaloriLari = function (menit) {\n  return menit * 11;\n};', jadi:'const kaloriLari = (menit) => menit * 11;',
     cek:T => ({ok:/kaloriLari\s*=\s*\(?\s*\w+\s*\)?\s*=>\s*[^{\s]/.test(js(T)) && T.text('#kalori') === '330', why:'`kaloriLari` belum berupa arrow function dengan return implisit, atau hasilnya bukan 330.'})},
    {t:'Ubah `sapa` dengan cara yang sama: `const sapa = (nama) => "Semangat, " + nama + "!";`.',
     dari:'const sapa = function (nama) {\n  return "Semangat, " + nama + "!";\n};', jadi:'const sapa = (nama) => "Semangat, " + nama + "!";',
     cek:T => ({ok:/sapa\s*=\s*\(?\s*\w+\s*\)?\s*=>\s*[^{\s]/.test(js(T)) && T.text('#sapa') === 'Semangat, Dimas!', why:'`sapa` belum berupa arrow function dengan return implisit, atau sapaannya berubah.'})},
    {t:'Terakhir, callback di `filter`: `latihan.filter((l) => l.intensitas >= 7)`. Kata `function` sekarang sudah hilang dari kode.',
     dari:'const berat = latihan.filter(function (l) {\n  return l.intensitas >= 7;\n});', jadi:'const berat = latihan.filter((l) => l.intensitas >= 7);',
     cek:T => ({ok:!/\bfunction\b/.test(js(T)) && T.text('#berat') === 'HIIT, Lari interval', why:'Masih ada kata `function` di kode, atau daftar latihan berat berubah.'})}
  ]
};

M['.reduce()'] = {
  intinya: '`.reduce()` meringkas seluruh array menjadi SATU nilai. Bayangkan kasir: mulai dari 0 (nilai awal), lalu setiap barang ditambahkan ke total berjalan: `(total, item) => total + item.harga`.',
  langkah: [
    {t:'Di bawah TODO 1, tulis `const totalHarga = keranjang.reduce((total, item) => total + item.harga * item.qty, 0);` lalu `console.log(totalHarga);`. CONSOLE menampilkan 275000.',
     dari:'// TODO 1: totalHarga dengan reduce', jadi:'// TODO 1: totalHarga dengan reduce\nconst totalHarga = keranjang.reduce((total, item) => total + item.harga * item.qty, 0);\nconsole.log(totalHarga);'},
    {t:'Di bawah TODO 2, dengan pola yang sama: `const jumlahBarang = keranjang.reduce((jumlah, item) => jumlah + item.qty, 0);` lalu `console.log(jumlahBarang);`.',
     dari:'// TODO 2: jumlahBarang dengan reduce', jadi:'// TODO 2: jumlahBarang dengan reduce\nconst jumlahBarang = keranjang.reduce((jumlah, item) => jumlah + item.qty, 0);\nconsole.log(jumlahBarang);'},
    {t:'Di bawah TODO 3, tampilkan keduanya di `#total` dan `#jumlah` dengan `textContent`.',
     dari:'// TODO 3: tampilkan keduanya', jadi:'// TODO 3: tampilkan keduanya\ndocument.getElementById("total").textContent = totalHarga;\ndocument.getElementById("jumlah").textContent = jumlahBarang;'}
  ]
};

M['Default parameters'] = {
  intinya: 'Parameter bawaan adalah nilai cadangan bila argumen tidak dikirim: `function f(mataUang = "Rp")`. Tanpa itu, parameter yang tidak dikirim bernilai `undefined`.',
  langkah: [
    {t:'Lihat baris pertama: "undefined15000". Ubah parameter `mataUang` menjadi `mataUang = "Rp"`.',
     dari:'function formatHarga(jumlah, mataUang, desimal) {', jadi:'function formatHarga(jumlah, mataUang = "Rp", desimal) {'},
    {t:'Tambahkan juga `desimal = 0`. Hasilnya tampak sama karena `toFixed(undefined)` kebetulan berlaku seperti `toFixed(0)`, tetapi menulis nilai bawaannya membuat maksud kode jelas.',
     dari:'function formatHarga(jumlah, mataUang = "Rp", desimal) {', jadi:'function formatHarga(jumlah, mataUang = "Rp", desimal = 0) {',
     cek:T => ({ok:/formatHarga\s*\([^)]*desimal\s*=\s*0/.test(js(T)) && T.text('#harga li') === 'Rp15000', why:'Parameter `desimal` belum diberi nilai bawaan `0`.'})}
  ]
};

M['Ternary operator'] = {
  intinya: 'Ternary adalah if/else versi satu baris: `syarat ? nilaiJikaBenar : nilaiJikaSalah`. Karena menghasilkan nilai, ia bisa langsung dipakai di `const` atau di dalam template string.',
  langkah: [
    {t:'Ganti `const status = "";` dengan `p.dibayar ? "Lunas" : "Belum bayar"`.',
     dari:'  const status = "";', jadi:'  const status = p.dibayar ? "Lunas" : "Belum bayar";'},
    {t:'Ganti `const ongkir = 15000;` dengan `p.total >= 100000 ? 0 : 15000`. Pesanan A01 sekarang gratis ongkir.',
     dari:'  const ongkir = 15000;', jadi:'  const ongkir = p.total >= 100000 ? 0 : 15000;'},
    {t:'Di dalam template string, isi kelasnya: `class="${p.dibayar ? "lunas" : "tunggak"}"`.',
     dari:'    `<li class="">${p.kode} - ${status} - ongkir Rp${ongkir}</li>`;', jadi:'    `<li class="${p.dibayar ? "lunas" : "tunggak"}">${p.kode} - ${status} - ongkir Rp${ongkir}</li>`;'}
  ]
};

M['Rest parameters'] = {
  intinya: 'Parameter rest (`...nilai`) menampung SISA argumen ke dalam satu array, berapa pun jumlahnya. Dengan begitu satu fungsi bisa menerima 1, 2, atau 10 nilai.',
  langkah: [
    {t:'Ubah judul fungsinya menjadi `function rataRata(nama, ...nilai) {` dan tulis `console.log(nilai);` di baris berikutnya. CONSOLE menampilkan tiga array nilai.',
     dari:'function rataRata(nama) {', jadi:'function rataRata(nama, ...nilai) {\n  console.log(nilai);'},
    {t:'Ganti `return nama + ": -";` dengan menjumlahkan lalu membagi: `const total = nilai.reduce((t, n) => t + n, 0);` dan `return nama + ": " + total / nilai.length;`.',
     dari:'  return nama + ": -";', jadi:'  const total = nilai.reduce((t, n) => t + n, 0);\n  return nama + ": " + total / nilai.length;'},
    {t:'Rapikan menjadi satu desimal: `return nama + ": " + (total / nilai.length).toFixed(1);`.',
     dari:'  return nama + ": " + total / nilai.length;', jadi:'  return nama + ": " + (total / nilai.length).toFixed(1);'}
  ]
};

M['The spread operator'] = {
  intinya: 'Spread (`...`) "menumpahkan" isi array atau objek ke wadah baru: `[...a, ...b]` membuat array gabungan baru, dan `{ ...profil, kota: "Malang" }` membuat salinan objek dengan satu nilai diganti. Wadah aslinya tidak ikut berubah.',
  langkah: [
    {t:'Ganti dua baris `roadTrip` dengan `const roadTrip = [...rina, ...dimas, "Laskar Pelangi"];`.',
     dari:'const roadTrip = rina;\nroadTrip.push("Laskar Pelangi");', jadi:'const roadTrip = [...rina, ...dimas, "Laskar Pelangi"];'},
    {t:'Ganti dua baris `profilBaru` dengan `const profilBaru = { ...profil, kota: "Malang" };`, lalu `console.log(profil.kota);`. Profil asal tetap Bandung.',
     dari:'const profilBaru = profil;\nprofilBaru.kota = "Malang";', jadi:'const profilBaru = { ...profil, kota: "Malang" };\nconsole.log(profil.kota);'},
    {t:'Di bawah TODO 3, ganti `""` dengan `Math.max(...durasi)`.',
     dari:'document.getElementById("maks").textContent = "";', jadi:'document.getElementById("maks").textContent = Math.max(...durasi);'}
  ]
};

M['Short-circuiting'] = {
  intinya: '`a || b` memakai `a` bila ada isinya, dan `b` bila `a` kosong (cocok untuk nilai cadangan). `a && b` hanya menjalankan `b` bila `a` bernilai benar (cocok untuk "lakukan ini hanya jika...").',
  langkah: [
    {t:'Ubah baris nama menjadi `h4.textContent = u.nama || "Pengguna anonim";`.',
     dari:'  h4.textContent = u.nama;', jadi:'  h4.textContent = u.nama || "Pengguna anonim";'},
    {t:'Ubah baris bio menjadi `p.textContent = u.bio || "Belum ada bio.";`.',
     dari:'  p.textContent = u.bio;', jadi:'  p.textContent = u.bio || "Belum ada bio.";'},
    {t:'Di bawah TODO 3, tulis `u.terverifikasi && kartu.append(buatLencana());`.',
     dari:'  // TODO 3: tambahkan lencana hanya untuk yang terverifikasi, dengan &&', jadi:'  // TODO 3: tambahkan lencana hanya untuk yang terverifikasi, dengan &&\n  u.terverifikasi && kartu.append(buatLencana());'}
  ]
};

M["Methods & 'this'"] = {
  intinya: 'Metode adalah fungsi yang "tinggal" di dalam objek, dipanggil dengan `objek.metode()`. Di dalam metode, `this` artinya "objek yang memanggil saya", yaitu objek sebelum titik. Jadi `keranjang.total()` bisa membaca `this.item` milik keranjang itu sendiri.',
  langkah: [
    {t:'Di bawah TODO 1, tulis metode: `tambah(nama, harga) { this.item.push({ nama, harga }); },`. Jangan lupa koma setelah `}`, karena metode adalah properti objek. Galat `ringkasan` di CONSOLE masih wajar sampai langkah 3.',
     dari:'  // TODO 1: metode tambah(nama, harga): masukkan { nama, harga } ke this.item', jadi:'  // TODO 1: metode tambah(nama, harga): masukkan { nama, harga } ke this.item\n  tambah(nama, harga) {\n    this.item.push({ nama, harga });\n  },',
     bolehGalat:true, cek:T => { const k = T.w.eval('keranjang'); return Array.isArray(k.item) && k.item.length === 3 && k.item[0].nama === 'Nasi goreng' && k.item[0].harga === 12000; }, why:'Setelah tiga kali `keranjang.tambah(...)`, `keranjang.item` seharusnya berisi 3 objek `{ nama, harga }`.'},
    {t:'Di bawah TODO 2: `total() { return this.item.reduce((t, i) => t + i.harga, 0); },`. Arrow function di dalam metode boleh, karena ia tetap memakai `this` milik metode.',
     dari:'  // TODO 2: metode total(): jumlahkan harga semua item di this.item', jadi:'  // TODO 2: metode total(): jumlahkan harga semua item di this.item\n  total() {\n    return this.item.reduce((t, i) => t + i.harga, 0);\n  },',
     bolehGalat:true, cek:T => T.w.eval('keranjang.total()') === 21000, why:'`keranjang.total()` seharusnya mengembalikan 21000.'},
    {t:'Di bawah TODO 3: `` ringkasan() { return `${this.pembeli}: ${this.item.length} item, Rp${this.total()}`; }, ``. Galat hilang dan ringkasan tampil.',
     dari:'  // TODO 3: metode ringkasan(): kembalikan "Dimas: 3 item, Rp21000"', jadi:'  // TODO 3: metode ringkasan(): kembalikan "Dimas: 3 item, Rp21000"\n  ringkasan() {\n    return `${this.pembeli}: ${this.item.length} item, Rp${this.total()}`;\n  },'},
    {t:'Klik "Kosongkan": tidak terjadi apa-apa, karena arrow function tidak punya `this` sendiri. Ubah `kosongkan: () => {` menjadi `kosongkan() {`.',
     dari:'  kosongkan: () => {', jadi:'  kosongkan() {',
     aksi:T => T.click('#kosong')}
  ]
};

const rek = T => new T.w.Tabungan('Uji', 50);
M['Constructor functions'] = {
  intinya: 'Constructor function adalah "cetakan" objek. Dipanggil dengan `new`, ia membuat objek baru yang di dalam fungsinya disebut `this`. Apa pun yang Anda tempel ke `this` (data atau fungsi) menjadi milik objek tersebut.',
  langkah: [
    {t:'Di bawah TODO 1, simpan data: `this.pemilik = pemilik;` dan `this.saldo = saldo;`. Galat di CONSOLE masih wajar sampai langkah 4.',
     dari:'  // TODO 1: simpan pemilik dan saldo di this', jadi:'  // TODO 1: simpan pemilik dan saldo di this\n  this.pemilik = pemilik;\n  this.saldo = saldo;',
     bolehGalat:true, cek:T => { const r = rek(T); return r.pemilik === 'Uji' && r.saldo === 50; }, why:'`new Tabungan("Uji", 50)` belum menyimpan `pemilik` dan `saldo` di `this`.'},
    {t:'Di bawah TODO 2, tambahkan metode setor: `this.setor = function (jumlah) { this.saldo += jumlah; };`.',
     dari:'  // TODO 2: metode setor, tarik (tolak bila saldo kurang), dan info', jadi:'  // TODO 2: metode setor, tarik (tolak bila saldo kurang), dan info\n  this.setor = function (jumlah) {\n    this.saldo += jumlah;\n  };',
     bolehGalat:true, cek:T => { const r = rek(T); if (typeof r.setor !== 'function') return false; r.setor(25); return r.saldo === 75; }, why:'Metode `setor` belum ada atau belum menambah saldo.'},
    {t:'Tambahkan metode tarik yang menolak bila saldo kurang: `this.tarik = function (jumlah) { if (jumlah > this.saldo) return false; this.saldo -= jumlah; return true; };`.',
     dari:'    this.saldo += jumlah;\n  };', jadi:'    this.saldo += jumlah;\n  };\n  this.tarik = function (jumlah) {\n    if (jumlah > this.saldo) return false;\n    this.saldo -= jumlah;\n    return true;\n  };',
     bolehGalat:true, cek:T => { const r = rek(T); if (typeof r.tarik !== 'function') return {ok:false, why:'Metode `tarik` belum ada.'}; const tolak = r.tarik(80); const s1 = r.saldo; r.tarik(20); return {ok:tolak === false && s1 === 50 && r.saldo === 30, why:'Penarikan melebihi saldo seharusnya ditolak (mengembalikan false), dan penarikan yang cukup mengurangi saldo.'}; }},
    {t:'Terakhir, metode info: `this.info = function () { return this.pemilik + ": Rp" + this.saldo; };`. Galat hilang dan kedua rekening tampil.',
     dari:'    return true;\n  };', jadi:'    return true;\n  };\n  this.info = function () {\n    return this.pemilik + ": Rp" + this.saldo;\n  };'}
  ]
};

M['JS classes'] = {
  intinya: '`class` adalah cara modern menulis cetakan objek. `constructor` berisi persiapan data (sama seperti isi constructor function), dan metode ditulis langsung di badan kelas, sehingga dipakai bersama oleh semua objek.',
  langkah: [
    {t:'Tulis ulang menjadi class: `class Playlist { constructor(nama) { this.nama = nama; this.lagu = []; } tambah(judul, detik) { this.lagu.push({ judul, detik }); } }`. Galat `totalMenit` masih wajar.',
     dari:'function Playlist(nama) {\n  this.nama = nama;\n  this.lagu = [];\n  this.tambah = function (judul, detik) {\n    this.lagu.push({ judul, detik });\n  };\n}', jadi:'class Playlist {\n  constructor(nama) {\n    this.nama = nama;\n    this.lagu = [];\n  }\n  tambah(judul, detik) {\n    this.lagu.push({ judul, detik });\n  }\n}',
     bolehGalat:true, cek:T => { let P; try { P = T.w.eval('Playlist'); } catch (e) { return false; } if (!/^class\b/.test(String(P))) return {ok:false, why:'`Playlist` belum ditulis sebagai `class`.'}; const p = new P('A'); if (typeof p.tambah !== 'function') return {ok:false, why:'Metode `tambah` belum ada di kelas.'}; p.tambah('x', 60); return {ok:p.nama === 'A' && p.lagu.length === 1 && Object.prototype.hasOwnProperty.call(P.prototype, 'tambah'), why:'`constructor` belum menyiapkan `nama` dan `lagu`, atau `tambah` belum ditulis sebagai metode kelas.'}; }},
    {t:'Tambahkan metode baru setelah `tambah`: `totalMenit() { const detik = this.lagu.reduce((t, l) => t + l.detik, 0); return detik / 60; }`. Hasilnya 11.05 menit.',
     dari:'    this.lagu.push({ judul, detik });\n  }', jadi:'    this.lagu.push({ judul, detik });\n  }\n  totalMenit() {\n    const detik = this.lagu.reduce((t, l) => t + l.detik, 0);\n    return detik / 60;\n  }'},
    {t:'Bulatkan ke bawah: `return Math.floor(detik / 60);`.',
     dari:'    return detik / 60;', jadi:'    return Math.floor(detik / 60);'}
  ]
};

M['Conditionally render styles'] = {
  intinya: 'Tampilan mengikuti data: saat membuat HTML, pasang kelas berdasarkan nilai data, misalnya `class="${t.selesai ? "selesai" : ""}"`. Bila data berubah, cukup ubah datanya lalu panggil `render()` lagi.',
  langkah: [
    {t:'Di dalam `.map`, tambahkan kelas: `<li data-index="${i}" class="${t.selesai ? "selesai" : ""}">`. Tugas dokumentasi tampil tercoret.',
     dari:'    .map((t, i) => `<li data-index="${i}">${t.judul}</li>`)', jadi:'    .map((t, i) => `<li data-index="${i}" class="${t.selesai ? "selesai" : ""}">${t.judul}</li>`)'},
    {t:'Tambahkan kelas kedua di dalam atribut yang sama: `${t.prioritas === "tinggi" ? "penting" : ""}`.',
     dari:'    .map((t, i) => `<li data-index="${i}" class="${t.selesai ? "selesai" : ""}">${t.judul}</li>`)', jadi:'    .map((t, i) => `<li data-index="${i}" class="${t.selesai ? "selesai" : ""} ${t.prioritas === "tinggi" ? "penting" : ""}">${t.judul}</li>`)'},
    {t:'Di bawah TODO 2: `document.getElementById("tugas").addEventListener("click", (e) => { const i = e.target.dataset.index; if (i === undefined) return; tugas[i].selesai = !tugas[i].selesai; render(); });`.',
     dari:'// TODO 2: klik <li> membalik nilai selesai, lalu render()', jadi:'// TODO 2: klik <li> membalik nilai selesai, lalu render()\ndocument.getElementById("tugas").addEventListener("click", (e) => {\n  const i = e.target.dataset.index;\n  if (i === undefined) return;\n  tugas[i].selesai = !tugas[i].selesai;\n  render();\n});',
     aksi:T => T.$('#tugas li').click()}
  ]
};

M['Generate UUIDs (CDN)'] = {
  intinya: 'UUID adalah id acak sepanjang 36 karakter yang praktis tidak mungkin kembar, cocok untuk data yang dibuat di browser. Pustakanya cukup diimpor dari CDN: `import { v4 as uuidv4 } from "..."`, lalu setiap `uuidv4()` menghasilkan id baru.',
  langkah: [
    {t:'Di baris paling atas, impor pustakanya: `import { v4 as uuidv4 } from "https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm";`, lalu coba `console.log(uuidv4());`.',
     dari:'// TODO 1: impor v4 sebagai uuidv4 dari pustaka uuid di CDN', jadi:'// TODO 1: impor v4 sebagai uuidv4 dari pustaka uuid di CDN\nimport { v4 as uuidv4 } from "https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm";\nconsole.log(uuidv4());',
     cek:async T => { await T.wait(600); return T.logs().some(l => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(l.trim())); }, why:'CONSOLE belum menampilkan UUID. Periksa baris `import` (harus di paling atas) dan `console.log(uuidv4());`.'},
    {t:'Di bawah TODO 2, ganti `Date.now()` dengan `uuidv4()`. Tambahkan catatan: tombol Hapus sekarang memakai id UUID.',
     dari:'  catatan.push({ id: Date.now(), isi });', jadi:'  catatan.push({ id: uuidv4(), isi });',
     cek:async T => { await T.wait(600); T.type('#isi', 'Agenda rapat'); T.submit('#form'); await T.wait(200); const b = T.$('#catatan button'); return !!b && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(b.dataset.id || ''); }, why:'Catatan baru belum memiliki `data-id` berformat UUID. Ganti `Date.now()` dengan `uuidv4()`.'}
  ]
};

M['The Date object'] = {
  intinya: '`new Date()` adalah "jam dan kalender" JavaScript. Dari situ Anda bisa membaca bagiannya (`getHours()`, `getDate()`), mengubahnya menjadi teks yang ramah (`toLocaleDateString("id-ID", ...)`), dan mengurangkan dua tanggal untuk mendapat selisih dalam milidetik.',
  langkah: [
    {t:'Di `sapaan`, ganti `return "";` dengan `const jam = tanggal.getHours();`, lalu `if (jam >= 4 && jam <= 10) return "Selamat pagi";` dan `return "Selamat malam";`.',
     dari:'function sapaan(tanggal) {\n  return "";\n}', jadi:'function sapaan(tanggal) {\n  const jam = tanggal.getHours();\n  if (jam >= 4 && jam <= 10) return "Selamat pagi";\n  return "Selamat malam";\n}'},
    {t:'Tambahkan dua `if` di tengah: jam 11–14 "Selamat siang", dan jam 15–17 "Selamat sore".',
     dari:'  if (jam >= 4 && jam <= 10) return "Selamat pagi";', jadi:'  if (jam >= 4 && jam <= 10) return "Selamat pagi";\n  if (jam >= 11 && jam <= 14) return "Selamat siang";\n  if (jam >= 15 && jam <= 17) return "Selamat sore";',
     cek:T => { const D = T.w.Date, s = j => T.w.sapaan(new D(2026, 0, 5, j, 0)); return {ok:s(12) === 'Selamat siang' && s(16) === 'Selamat sore' && s(21) === 'Selamat malam' && s(8) === 'Selamat pagi', why:'`sapaan` belum benar untuk jam siang (11–14) atau sore (15–17).'}; }},
    {t:'Di `formatTanggal`, ganti `return "";` dengan `return tanggal.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });`.',
     dari:'function formatTanggal(tanggal) {\n  return "";\n}', jadi:'function formatTanggal(tanggal) {\n  return tanggal.toLocaleDateString("id-ID", {\n    weekday: "long", day: "numeric", month: "long", year: "numeric"\n  });\n}'},
    {t:'Di `sisaHari`, kurangkan tanggalnya (hasilnya milidetik), bagi dengan jumlah milidetik sehari, lalu bulatkan ke atas: `return Math.ceil((ke - dari) / (1000 * 60 * 60 * 24));`.',
     dari:'  return 0;', jadi:'  return Math.ceil((ke - dari) / (1000 * 60 * 60 * 24));'}
  ]
};
const lum = c => { const m = (c.match(/[\d.]+/g) || [255, 255, 255]).map(Number).slice(0, 3).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]; };
const bgOf = (T, el) => { for (let e = el; e; e = e.parentElement) { const c = T.css(e, 'background-color'), m = c.match(/[\d.]+/g); if (m && (m.length < 4 || +m[3] > 0)) return c; } return 'rgb(255, 255, 255)'; };
const kontras = (T, sel) => { const el = T.$(sel); if (!el) return 0; const a = lum(T.css(el, 'color')), b = lum(bgOf(T, el)); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
const cekKontras = (sel, nama) => T => { const r = kontras(T, sel); return {ok:r >= 4.5, why:`Kontras ${nama} baru ${r.toFixed(2)}:1, padahal minimal 4.5:1. Pilih warna yang lebih gelap (atau lebih kontras dengan latarnya).`}; };
M['Text contrast'] = {
  intinya: 'Kontras adalah seberapa jauh beda terang-gelap antara teks dan latarnya. Teks abu-abu muda di latar putih tampak "estetik", tetapi sulit dibaca banyak orang. Patokannya: rasio kontras minimal 4.5:1 untuk teks biasa.',
  langkah: [
    {t:'Gelapkan warna judul, misalnya `.judul { color: #b3261e; }` (merah tua). Warna lain boleh, asalkan kontrasnya minimal 4.5:1.', p:'css',
     dari:'.judul { color: #f4a3a3; }', jadi:'.judul { color: #b3261e; }', cek:cekKontras('.judul', 'judul')},
    {t:'Gelapkan deskripsi, misalnya `.deskripsi { color: #4a4a4a; }`.', p:'css',
     dari:'.deskripsi { color: #b8b8b8; }', jadi:'.deskripsi { color: #4a4a4a; }', cek:cekKontras('.deskripsi', 'deskripsi')},
    {t:'Teks putih di atas kuning hampir tidak terbaca. Ubah `color` pada `.tombol` menjadi gelap, misalnya `#1f2330`, dan biarkan latarnya tetap kuning.', p:'css',
     dari:'  color: white;\n  padding: 8px 14px;', jadi:'  color: #1f2330;\n  padding: 8px 14px;', cek:cekKontras('.tombol', 'teks tombol')},
    {t:'Terakhir, catatan kecil: `color: #6b6b6b;`.', p:'css',
     dari:'.catatan { display: block; margin-top: 10px; color: #d6d6d6; }', jadi:'.catatan { display: block; margin-top: 10px; color: #6b6b6b; }', cek:cekKontras('.catatan', 'catatan')}
  ]
};

const altnya = (T, sel) => (T.$(sel)?.getAttribute('alt') || '').trim();
M['Alternative text for images'] = {
  intinya: 'Atribut `alt` adalah "suara" gambar bagi pengguna pembaca layar. Jelaskan apa yang terlihat atau apa tujuannya, bukan nama berkasnya. Gambar yang hanya hiasan diberi `alt=""` agar dilewati.',
  langkah: [
    {t:'Beri foto produk deskripsi, misalnya `alt="Sepatu lari berwarna merah dengan sol putih, tampak samping"` (minimal 3 kata).', p:'html',
     dari:'  <img class="foto" src="images/sepatu.webp">', jadi:'  <img class="foto" src="images/sepatu.webp" alt="Sepatu lari berwarna merah dengan sol putih, tampak samping">',
     cek:T => { const a = altnya(T, '.foto'); return {ok:a.split(/\s+/).length >= 3 && !/\.(webp|png|jpe?g)|^gambar$|^foto$/i.test(a), why:a ? 'Alt foto masih terlalu singkat atau berupa nama berkas. Tulis minimal 3 kata tentang apa yang terlihat.' : 'Foto produk belum punya `alt`.'}; }},
    {t:'Logo adalah tautan ke beranda, jadi alt-nya menjelaskan tujuan itu: `alt="Beranda TokoKita"`.', p:'html',
     dari:'  <a href="#"><img class="logo" src="images/logo.png"></a>', jadi:'  <a href="#"><img class="logo" src="images/logo.png" alt="Beranda TokoKita"></a>',
     cek:T => { const a = altnya(T, '.logo'); return {ok:a.length >= 4 && !/\.(png|webp)|^logo$/i.test(a), why:'Logo belum punya `alt` yang menjelaskan tujuan tautannya (misalnya "Beranda TokoKita").'}; }},
    {t:'Bintang ornamen hanya hiasan: beri `alt=""` (atributnya ada, isinya kosong).', p:'html',
     dari:'  <img class="ornamen" src="images/space.webp">', jadi:'  <img class="ornamen" src="images/space.webp" alt="">',
     cek:T => ({ok:T.$('.ornamen')?.getAttribute('alt') === '', why:'Ornamen belum memakai `alt=""`. Atributnya harus ada walaupun isinya kosong.'})}
  ]
};

M['Semantic HTML'] = {
  intinya: 'Elemen semantik menyebutkan PERAN bagiannya: `<header>` kepala, `<nav>` menu, `<main>` isi utama, `<footer>` kaki, `<button>` tombol. Tampilannya bisa sama dengan `<div>`, tetapi pembaca layar dan keyboard jadi mengerti strukturnya.',
  langkah: [
    {t:'Ganti pembungkus judul `<div class="kepala">` menjadi `<header class="kepala">`, termasuk tag penutupnya `</header>`.', p:'html',
     ubah:[{p:'html', dari:'<div class="kepala">', jadi:'<header class="kepala">'},
           {p:'html', dari:'    <a href="#">Harga</a>\n  </div>\n</div>', jadi:'    <a href="#">Harga</a>\n  </div>\n</header>'}],
     cek:T => ({ok:!!T.$('header h1'), why:'Judul utama belum berada di dalam `<header>`.'})},
    {t:'Ganti `<div class="navigasi">` menjadi `<nav class="navigasi">` beserta penutupnya `</nav>`.', p:'html',
     ubah:[{p:'html', dari:'  <div class="navigasi">', jadi:'  <nav class="navigasi">'},
           {p:'html', dari:'    <a href="#">Harga</a>\n  </div>', jadi:'    <a href="#">Harga</a>\n  </nav>'}],
     cek:T => ({ok:T.$$('nav a').length === 3, why:'Ketiga tautan belum berada di dalam `<nav>`.'})},
    {t:'Ganti `<div class="isi">` menjadi `<main class="isi">`, dan `<div class="kaki">` menjadi `<footer class="kaki">`.', p:'html',
     ubah:[{p:'html', dari:'<div class="isi">', jadi:'<main class="isi">'},
           {p:'html', dari:'  <p id="pesan"></p>\n</div>', jadi:'  <p id="pesan"></p>\n</main>'},
           {p:'html', dari:'<div class="kaki">© 2026 Kursus Web Dasar</div>', jadi:'<footer class="kaki">© 2026 Kursus Web Dasar</footer>'}],
     cek:T => ({ok:!!T.$('main h2') && !!T.$('footer'), why:!T.$('main h2') ? 'Konten utama belum berada di dalam `<main>`.' : 'Belum ada `<footer>`.'})},
    {t:'Tombol palsu `<div class="tombol" ...>` tidak bisa difokuskan dengan Tab. Ganti menjadi `<button class="tombol" onclick="daftar()">Daftar sekarang</button>`.', p:'html',
     dari:'  <div class="tombol" onclick="daftar()">Daftar sekarang</div>', jadi:'  <button class="tombol" onclick="daftar()">Daftar sekarang</button>',
     cek:T => { const b = T.$$('button').find(x => /Daftar sekarang/.test(x.textContent)); if (!b) return {ok:false, why:'"Daftar sekarang" belum berupa `<button>`.'}; b.click(); return {ok:/Terima kasih/.test(T.text('#pesan')), why:'Tombolnya ada, tetapi belum memanggil `daftar()` saat diklik.'}; }}
  ]
};

const ukuranPada = (T, sel, root) => { T.d.documentElement.style.fontSize = root; const v = T.px(T.css(sel, 'font-size')); T.d.documentElement.style.fontSize = ''; return v; };
const cekRem = (sel, nama, px) => T => { const a = ukuranPada(T, sel, ''), b = ukuranPada(T, sel, '20px'); return {ok:a === px && b === px * 1.25, why:a !== px ? `Pada ukuran bawaan, ${nama} seharusnya tetap ${px}px (sekarang ${a}px). Ingat: rem = px ÷ 16.` : `Saat huruf diperbesar, ${nama} belum ikut membesar. Pakai satuan rem.`}; };
M['Font-size: rem'] = {
  intinya: '`rem` adalah ukuran relatif terhadap ukuran huruf dasar browser (biasanya 16px). Jadi `1.75rem` = 28px. Bedanya: bila pengguna memperbesar huruf di pengaturan browser, ukuran `rem` ikut membesar, sedangkan `px` tetap.',
  langkah: [
    {t:'Ubah judul: 28 ÷ 16 = 1.75, jadi `h1 { font-size: 1.75rem; }`.', p:'css',
     dari:'h1 { font-size: 28px; }', jadi:'h1 { font-size: 1.75rem; }', cek:cekRem('h1', 'judul', 28)},
    {t:'Ubah paragraf: 18 ÷ 16 = 1.125, jadi `font-size: 1.125rem;`.', p:'css',
     dari:'p { font-size: 18px; line-height: 1.5; }', jadi:'p { font-size: 1.125rem; line-height: 1.5; }', cek:cekRem('article p:not(.meta)', 'paragraf', 18)},
    {t:'Ubah meta: 14 ÷ 16 = 0.875, jadi `font-size: 0.875rem;`.', p:'css',
     dari:'.meta { font-size: 14px; color: #555; }', jadi:'.meta { font-size: 0.875rem; color: #555; }', cek:cekRem('.meta', 'teks meta', 14)}
  ]
};

const cekTautan = i => T => { const a = T.$$('a')[i]; const t = (a?.textContent || '').trim(); return {ok:!!a && !/di sini|selengkapnya/i.test(t) && t.split(/\s+/).length >= 3, why:`Tautan ke-${i + 1} ("${t}") belum menjelaskan tujuannya. Tulis minimal 3 kata, tanpa "di sini" atau "selengkapnya".`}; };
M['Accessible links'] = {
  intinya: 'Pengguna pembaca layar sering melompat dari tautan ke tautan, sehingga teks "di sini" tidak berarti apa-apa bagi mereka. Teks tautan harus menjelaskan tujuannya sendiri, dan tampilannya harus jelas berbeda dari teks biasa (garis bawah dan warna).',
  langkah: [
    {t:'Tulis ulang tautan pertama, misalnya `<a href="/wisuda.pdf">Unduh formulir pendaftaran wisuda (PDF)</a>`, dan hapus kalimat "Formulir dapat diunduh".', p:'html',
     dari:'<p>Pendaftaran wisuda dibuka hingga 20 Desember. Formulir dapat diunduh <a href="/wisuda.pdf">di sini</a>.</p>', jadi:'<p>Pendaftaran wisuda dibuka hingga 20 Desember. <a href="/wisuda.pdf">Unduh formulir pendaftaran wisuda (PDF)</a>.</p>', cek:cekTautan(0)},
    {t:'Tautan kedua: `<a href="/perpustakaan">Lihat jadwal layanan perpustakaan</a>`.', p:'html',
     dari:'<p>Perpustakaan tutup selama libur akhir tahun. <a href="/perpustakaan">Baca selengkapnya</a></p>', jadi:'<p>Perpustakaan tutup selama libur akhir tahun. <a href="/perpustakaan">Lihat jadwal layanan perpustakaan</a></p>', cek:cekTautan(1)},
    {t:'Tautan ketiga: `<a href="/beasiswa">Baca persyaratan beasiswa prestasi 2027</a>`.', p:'html',
     dari:'<p>Beasiswa prestasi tahun 2027 telah dibuka. Info lengkap <a href="/beasiswa">klik di sini</a>.</p>', jadi:'<p>Beasiswa prestasi tahun 2027 telah dibuka. <a href="/beasiswa">Baca persyaratan beasiswa prestasi 2027</a>.</p>', cek:cekTautan(2)},
    {t:'Di CSS, beri tautan warna yang berbeda dari paragraf, misalnya `color: #1a56db;`.', p:'css',
     dari:'a {\n  color: #1f2330;', jadi:'a {\n  color: #1a56db;',
     cek:T => ({ok:T.css('a', 'color') !== T.css('p', 'color'), why:'Warna tautan masih sama dengan warna paragraf.'})},
    {t:'Kembalikan garis bawahnya: ubah `text-decoration: none;` menjadi `text-decoration: underline;`.', p:'css',
     dari:'  text-decoration: none;', jadi:'  text-decoration: underline;',
     cek:T => ({ok:T.$$('a').every(a => /underline/.test(T.css(a, 'text-decoration-line'))), why:'Tautan belum bergaris bawah.'})}
  ]
};

const kolom = (T, i) => T.$$('input:not([type=checkbox])')[i];
const cekLabel = (i, nama) => T => { const x = kolom(T, i); return {ok:!!x && !!x.labels && x.labels.length > 0 && x.labels[0].textContent.trim().length > 1 && T.box(x.labels[0]).height > 0, why:`Kolom ${nama} belum punya \`<label>\` yang terhubung. Samakan \`for\` pada label dengan \`id\` pada input.`}; };
M['Accessible form fields'] = {
  intinya: 'Setiap kolom isian butuh `<label>` yang terlihat dan terhubung: `for` pada label sama dengan `id` pada input. Placeholder bukan pengganti label karena hilang saat pengguna mulai mengetik. Bonus: mengeklik label ikut memfokuskan atau mencentang kolomnya.',
  langkah: [
    {t:'Tambahkan label untuk nama: `<label for="nama">Nama</label>` di atas kolom nama, lalu beri kolomnya `id="nama"`.', p:'html',
     dari:'  <input placeholder="Nama">', jadi:'  <label for="nama">Nama</label>\n  <input id="nama" placeholder="Nama">', cek:cekLabel(0, 'nama')},
    {t:'Lakukan hal yang sama untuk email: `<label for="email">Email</label>` dan `id="email"` pada kolomnya.', p:'html',
     dari:'  <input placeholder="Email">', jadi:'  <label for="email">Email</label>\n  <input id="email" placeholder="Email">', cek:cekLabel(1, 'email')},
    {t:'Tambahkan `type="email"` pada kolom email agar keyboard ponsel menampilkan tombol @ dan browser memeriksa formatnya.', p:'html',
     dari:'  <input id="email" placeholder="Email">', jadi:'  <input id="email" type="email" placeholder="Email">',
     cek:T => ({ok:T.$$('input').some(x => x.type === 'email'), why:'Kolom email belum memakai `type="email"`.'})},
    {t:'Bungkus kotak centang dan teksnya dengan label: `<label><input type="checkbox"> Saya bersedia menerima buletin mingguan</label>`. Sekarang teksnya bisa diklik.', p:'html',
     dari:'  <input type="checkbox"> Saya bersedia menerima buletin mingguan', jadi:'  <label><input type="checkbox"> Saya bersedia menerima buletin mingguan</label>',
     cek:T => { const c = T.$('input[type=checkbox]'); if (!c || !c.labels || !c.labels.length) return {ok:false, why:'Kotak centang belum terhubung dengan label.'}; const a = c.checked; c.labels[0].click(); return c.checked !== a; }, why:'Mengeklik teks persetujuan belum mencentang kotaknya.'}
  ]
};

const lewati = T => T.$('a[href^="#"]:not(nav a)');
M['Skip navigation link'] = {
  intinya: 'Pengguna keyboard harus menekan Tab berkali-kali melewati menu sebelum sampai ke isi. Tautan "lewati" adalah pintu pintas: elemen pertama di halaman, tersembunyi di luar layar, dan baru muncul saat mendapat fokus dari tombol Tab.',
  langkah: [
    {t:'Di HTML, tambahkan `<a class="lewati" href="#konten">Langsung ke konten utama</a>` paling atas (sebelum `<header>`), lalu beri `<main id="konten">`.', p:'html',
     ubah:[{p:'html', dari:'<!-- TODO 1: tambahkan tautan lewati di sini, sebelum <header> -->', jadi:'<!-- TODO 1: tambahkan tautan lewati di sini, sebelum <header> -->\n<a class="lewati" href="#konten">Langsung ke konten utama</a>'},
           {p:'html', dari:'<main>', jadi:'<main id="konten">'}],
     cek:T => { const f = T.$('a[href], button, input'); const h = f?.getAttribute('href') || '', el = h.startsWith('#') && T.d.getElementById(h.slice(1)); return {ok:!!el && !!el.closest('main') && !f.closest('nav'), why:!h.startsWith('#') || f.closest('nav') ? 'Elemen pertama yang bisa difokuskan belum berupa tautan "lewati" yang diawali `#`.' : 'Tautan lewati belum mengarah ke `<main>`. Beri `<main>` id yang sama dengan `href` tautannya.'}; }},
    {t:'Di CSS, sembunyikan di luar layar (jangan `display: none`): `.lewati { position: absolute; top: -60px; left: 8px; background: #1b1442; color: white; padding: 8px 12px; border-radius: 8px; }`.', p:'css',
     dari:'/* TODO 2: gaya tautan lewati (tersembunyi, muncul saat :focus) */', jadi:'/* TODO 2: gaya tautan lewati (tersembunyi, muncul saat :focus) */\n.lewati {\n  position: absolute;\n  top: -60px;\n  left: 8px;\n  background: #1b1442;\n  color: white;\n  padding: 8px 12px;\n  border-radius: 8px;\n}',
     cek:T => { const f = lewati(T); if (!f) return {ok:false, why:'Tautan lewati belum ada.'}; if (T.css(f, 'display') === 'none') return {ok:false, why:'Jangan pakai `display: none`: tautan yang tidak tampil juga tidak bisa difokuskan.'}; const b = T.box(f); return {ok:b.bottom <= 0 || b.right <= 0 || b.left >= T.w.innerWidth || b.width <= 1 || b.height <= 1, why:'Tautan lewati masih terlihat di layar. Pindahkan ke luar layar, misalnya `position: absolute; top: -60px;`.'}; }},
    {t:'Munculkan saat difokuskan: `.lewati:focus { top: 8px; }`. Coba klik halaman lalu tekan Tab.', p:'css',
     dari:'  border-radius: 8px;\n}', jadi:'  border-radius: 8px;\n}\n.lewati:focus { top: 8px; }',
     cek:T => { const f = lewati(T); if (!f) return false; f.focus(); const b = T.box(f), ok = b.top >= 0 && b.top < 80 && b.left >= 0 && b.width > 20 && b.height > 10; f.blur(); return ok; }, why:'Saat difokuskan, tautan lewati belum muncul di bagian atas halaman. Tambahkan aturan `.lewati:focus { top: 8px; }`.'}
  ]
};
// @@ akhir @@
})();
