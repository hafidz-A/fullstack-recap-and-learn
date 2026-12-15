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
// @@ akhir @@
})();
