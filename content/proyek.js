/* Proyek gabungan: latihan bertahap yang memadukan banyak materi dalam satu aplikasi.
   Kode awal, solusi per tahap, dan Target per tahap disusun dari satu templat agar selalu konsisten. */
(() => {
const P = window.PROJECTS = window.PROJECTS || [];

// Mengganti setiap @@kunci@@ di templat dengan kode solusi (bila tahapnya <= k) atau komentar TODO.
const susun = (tpl, parts, k) => tpl.replace(/^([ \t]*)@@(\w+)@@\n/gm, (m, ind, key) => {
  const p = parts[key]; const txt = p.tahap <= k ? p.kode : p.todo;
  return txt.split('\n').map(l => l ? ind + l : l).join('\n') + '\n';
});

// ===================== Pencatat Pengeluaran Harian =====================
const HTML = `<main class="app">
  <h1>💸 Pengeluaran Harian</h1>

  <form id="form-catat" novalidate>
    <input id="nama" placeholder="Untuk apa? (mis. Kopi susu)">
    <input id="jumlah" type="number" placeholder="Jumlah (Rp)">
    <select id="kategori">
      <option value="makan">Makan &amp; minum</option>
      <option value="transport">Transportasi</option>
      <option value="hiburan">Hiburan</option>
    </select>
    <button type="submit">Tambah</button>
  </form>
  <p id="pesan" role="alert"></p>

  <div class="alat">
    <div class="filter">
      <button data-filter="semua" class="aktif">Semua</button>
      <button data-filter="makan">Makan</button>
      <button data-filter="transport">Transport</button>
      <button data-filter="hiburan">Hiburan</button>
    </div>
    <button id="ringkas">Mode ringkas</button>
  </div>

  <ul id="daftar"></ul>
  <p class="total">Total: Rp<b id="total">0</b></p>
</main>`;

const CSS_TPL = `body {
  font-family: Arial, sans-serif;
  background: #f4f5fb;
  color: #1f2330;
  margin: 0;
  padding: 16px;
}
.app {
  max-width: 520px;
  margin: 0 auto;
  background: white;
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: 0 6px 20px rgba(30, 40, 90, 0.08);
}
h1 { font-size: 22px; margin: 0 0 12px; }
form { display: flex; gap: 6px; flex-wrap: wrap; }
form input, form select { padding: 8px; border: 1px solid #c8ccda; border-radius: 8px; font: inherit; }
#nama { flex: 1 1 160px; }
#jumlah { width: 110px; }
button { background: #2b6cff; color: white; border: 0; border-radius: 8px; padding: 8px 12px; font: inherit; cursor: pointer; }
#pesan { color: #c4372d; font-size: 14px; min-height: 1.2em; margin: 6px 0; }

.alat { display: flex; justify-content: space-between; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
.filter { display: flex; gap: 4px; flex-wrap: wrap; }
.filter button, #ringkas { background: #eef1f8; color: #1f2330; padding: 6px 10px; font-size: 13px; }
.filter button.aktif { background: #2b6cff; color: white; }

#daftar { list-style: none; padding: 0; margin: 0; }
.item {
  padding: 8px 10px;
  border-bottom: 1px dashed #d5d8e3;
  @@css3@@
}
.item .nama { flex: 1; }
.item .kat { font-size: 11px; background: #ffe9a8; border-radius: 6px; padding: 2px 6px; }
.item .hapus { background: #e5484d; padding: 4px 8px; font-size: 12px; }
#daftar.ringkas .kat { display: none; }
#daftar.ringkas .item { padding: 4px 10px; font-size: 13px; }
.total { text-align: right; font-size: 17px; margin: 10px 0 0; }
`;

const JS_TPL = `// ===== Data =====
let pengeluaran = [];      // berisi objek { id, nama, jumlah, kategori }
let filterAktif = "semua";

const form = document.getElementById("form-catat");
const daftar = document.getElementById("daftar");
const pesan = document.getElementById("pesan");

// Membuat satu <li> untuk satu pengeluaran (sudah disiapkan)
function buatItem(p) {
  const li = document.createElement("li");
  li.className = "item";
  li.innerHTML = '<span class="nama"></span> <span class="kat"></span> <b class="jumlah"></b> <button class="hapus">Hapus</button>';
  li.querySelector(".nama").textContent = p.nama;
  li.querySelector(".kat").textContent = p.kategori;
  li.querySelector(".jumlah").textContent = "Rp" + p.jumlah;
  @@t4a@@
  return li;
}

// ===== Tampilkan daftar dan total =====
function render() {
  daftar.innerHTML = "";
  let total = 0;
  @@t3render@@
  document.getElementById("total").textContent = total;
}

// ===== Simpan & muat (localStorage) =====
function simpan() {
  @@t6a@@
}
@@t6b@@

// ===== Form =====
@@t1@@

// ===== Hapus =====
@@t4b@@

// ===== Filter & mode ringkas =====
@@t5@@

render();
`;

const PARTS = {
  css3: {tahap:3,
    todo:`/* TODO 3c: jadikan .item flexbox: isinya sejajar dalam satu baris,
   rata tengah secara vertikal, dengan jarak 8px */`,
    kode:`display: flex;
align-items: center;
gap: 8px;`},
  t4a: {tahap:4,
    todo:`// TODO 4a: beri tombol .hapus atribut data-id yang berisi p.id
`,
    kode:`li.querySelector(".hapus").dataset.id = p.id;`},
  t3render: {tahap:3,
    todo:`// TODO 3b: untuk setiap pengeluaran (forEach), tambahkan buatItem(p) ke daftar
//          dan jumlahkan p.jumlah ke total
// TODO 5b: lewati pengeluaran yang kategorinya tidak sama dengan filterAktif
//          (kecuali filterAktif "semua")
`,
    kode:`pengeluaran.forEach((p) => {
  // TODO 5b: lewati pengeluaran yang kategorinya tidak sama dengan filterAktif
  //          (kecuali filterAktif "semua")

  daftar.append(buatItem(p));
  total += p.jumlah;
});`},
  t6a: {tahap:6,
    todo:`// TODO 6a: simpan array pengeluaran ke localStorage dengan key "pengeluaran" (JSON.stringify)`,
    kode:`localStorage.setItem("pengeluaran", JSON.stringify(pengeluaran));`},
  t6b: {tahap:6,
    todo:`// TODO 6b: saat halaman dimuat, ambil "pengeluaran" dari localStorage;
//          jika ada, ubah kembali menjadi array dengan JSON.parse
// TODO 6c: panggil simpan() setiap kali data berubah (setelah menambah dan menghapus)
`,
    kode:`const tersimpan = localStorage.getItem("pengeluaran");
if (tersimpan) {
  pengeluaran = JSON.parse(tersimpan);
}`},
  t1: {tahap:1,
    todo:`// TODO 1: dengarkan event "submit" pada form. Cegah halaman dimuat ulang dengan
//         e.preventDefault(), baca nama, jumlah (ubah ke Number), dan kategori,
//         lalu tampilkan ketiganya dengan console.log
`,
    kode:`form.addEventListener("submit", function (e) {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const jumlah = Number(document.getElementById("jumlah").value);
  const kategori = document.getElementById("kategori").value;
  console.log(nama, jumlah, kategori);

  @@t2@@
  @@t3add@@
});`},
  t2: {tahap:2,
    todo:`// TODO 2: jika nama kosong ATAU jumlah tidak lebih dari 0, tampilkan
//         "Nama dan jumlah wajib diisi dengan benar." di #pesan lalu hentikan (return).
//         Jika valid, kosongkan #pesan.
`,
    kode:`if (!nama || !(jumlah > 0)) {
  pesan.textContent = "Nama dan jumlah wajib diisi dengan benar.";
  return;
}
pesan.textContent = "";
`},
  t3add: {tahap:3,
    todo:`// TODO 3a: tambahkan objek { id: Date.now(), nama, jumlah, kategori } ke array
//          pengeluaran, panggil render(), lalu kosongkan form dengan form.reset()
`,
    kode:`pengeluaran.push({ id: Date.now(), nama: nama, jumlah: jumlah, kategori: kategori });
render();
form.reset();`},
  t4b: {tahap:4,
    todo:`// TODO 4b: pasang SATU listener "click" pada daftar. Jika yang diklik memiliki data-id,
//          buang pengeluaran dengan id itu (gunakan .filter dan Number), lalu render()
`,
    kode:`daftar.addEventListener("click", function (e) {
  const id = e.target.dataset.id;
  if (!id) return;
  pengeluaran = pengeluaran.filter((p) => p.id !== Number(id));
  render();
});`},
  t5: {tahap:5,
    todo:`// TODO 5a: saat tombol [data-filter] diklik, isi filterAktif dengan data-filter tombol itu,
//          beri kelas "aktif" hanya pada tombol tersebut, lalu render()
// TODO 5c: tombol #ringkas mengganti kelas "ringkas" pada daftar (classList.toggle)
//          dan teksnya menjadi "Mode lengkap" atau "Mode ringkas"
`,
    kode:`document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    filterAktif = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("aktif"));
    btn.classList.add("aktif");
    render();
  });
});

document.getElementById("ringkas").addEventListener("click", function () {
  const ringkas = daftar.classList.toggle("ringkas");
  this.textContent = ringkas ? "Mode lengkap" : "Mode ringkas";
});`}
};

// Bagian bersarang (t2, t3add di dalam t1; 5b di dalam t3render) disusun bertingkat.
const buildJS = k => {
  let s = susun(JS_TPL, PARTS, k);
  for (let i = 0; i < 3; i++) s = susun(s, PARTS, k);
  if (k >= 5) s = s.replace(/^([ \t]*)\/\/ TODO 5b:[^\n]*\n[ \t]*\/\/[^\n]*\n\n/m, (m, ind) => `${ind}if (filterAktif !== "semua" && p.kategori !== filterAktif) return;\n\n`);
  if (k >= 6) s = s.replace(/^([ \t]*)render\(\);\n([ \t]*)form\.reset\(\);/m, (m, a, b) => `${a}simpan();\n${a}render();\n${b}form.reset();`)
                 .replace(/^([ \t]*)pengeluaran = pengeluaran\.filter\(\(p\) => p\.id !== Number\(id\)\);\n([ \t]*)render\(\);/m, (m, a, b) => `${a}pengeluaran = pengeluaran.filter((p) => p.id !== Number(id));\n${b}simpan();\n${b}render();`)
                 .replace(/\/\/ TODO 6c:[^\n]*\n/, '');
  return s;
};
const buildCSS = k => susun(CSS_TPL, PARTS, k);
const files = k => ({html:HTML, css:buildCSS(k), js:buildJS(k), title:'Pengeluaran Harian'});

// Target: kode tahap itu + data contoh agar tampilannya terlihat (memakai key localStorage terpisah).
const DEMO = `
// --- data contoh khusus panel Target ---
localStorage.removeItem("pengeluaran-target");
pengeluaran = [];
[["Kopi susu", 18000, "makan"], ["Ojek ke kampus", 25000, "transport"], ["Nasi goreng", 15000, "makan"]].forEach(([n, j, k]) => {
  document.getElementById("nama").value = n;
  document.getElementById("jumlah").value = j;
  document.getElementById("kategori").value = k;
  form.requestSubmit();
});
`;
const target = k => { const f = files(k); f.js = f.js.replace(/"pengeluaran"/g, '"pengeluaran-target"') + (k >= 3 ? DEMO : ''); return f; };

// ---------- helper pemeriksaan ----------
const mulai = async T => { try { T.w.localStorage.removeItem('pengeluaran'); } catch (e) {} await T.reload(); };
const isi = (T, nama, jumlah, kat) => {
  T.type('#nama', nama); T.type('#jumlah', String(jumlah));
  const s = T.$('#kategori'); if (s && kat) { s.value = kat; s.dispatchEvent(new T.w.Event('change', {bubbles:true})); }
  const b = T.$('#form-catat button[type="submit"], #form-catat button:not([type])');
  if (b) b.click(); else T.$('#form-catat').requestSubmit();
};
const tambah = async (T, nama, jumlah, kat) => { isi(T, nama, jumlah, kat); await T.wait(8); };
const items = T => T.$$('#daftar li');
const nomor = s => Number(String(s).replace(/[^\d-]/g, ''));
const galat = T => /wajib diisi/i.test(T.text('#pesan'));
const alasanGalat = (T, kasus) => {
  const js = (T.files['index.js'] || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  if (T.logs().some(l => /wajib diisi/i.test(l))) return `Untuk ${kasus}, pesan galatnya hanya dicetak ke CONSOLE. Pengguna tidak melihat CONSOLE, jadi tampilkan pesannya di halaman lewat elemen \`#pesan\`: \`pesan.textContent = "Nama dan jumlah wajib diisi dengan benar."\``;
  if (/(^|[^\w.$])name\.value/.test(js)) return `Untuk ${kasus}, tidak muncul pesan galat. Di kode Anda tertulis \`name.value\`, padahal variabelnya bernama \`nama\`. \`name\` adalah properti bawaan \`window\`, sehingga \`name.value\` bernilai \`undefined\` dan kondisi nama kosong tidak pernah terdeteksi.`;
  return `Untuk ${kasus}, \`#pesan\` tidak menampilkan "Nama dan jumlah wajib diisi dengan benar.". Periksa kondisi \`if\`-nya; ingat nilai input selalu string, jadi ubah jumlah dengan \`Number()\` sebelum dibandingkan.`;
};
const visible = (T, x) => !!x && x.getClientRects().length > 0 && T.css(x, 'visibility') !== 'hidden';

P.push({
  id:'pengeluaran',
  judul:'Pencatat Pengeluaran Harian',
  ikon:'💸',
  ringkas:'Aplikasi pencatat jajan harian: form dengan validasi, daftar dengan total, hapus, filter kategori, mode ringkas, dan data yang tidak hilang saat halaman dimuat ulang.',
  latar:'Setiap akhir minggu Anda bingung ke mana uang jajan habis. Anda ingin membuat aplikasi kecil untuk mencatat setiap pengeluaran: nama, jumlah, dan kategorinya, lengkap dengan total, filter per kategori, dan data yang tetap ada walaupun browser ditutup. Aplikasi ini dibangun bertahap; setiap tahap memakai beberapa materi yang sudah Anda pelajari.',
  awal:files(0),
  solusi:files(6),
  tahap:[
    {judul:'Form yang tidak memuat ulang halaman',
     materi:['forms', 'addEventListener()', 'The event object (e)', 'event.preventDefault', 'input.value', 'numbers'],
     tugas:['Pasang listener `submit` pada `#form-catat` dan cegah halaman dimuat ulang dengan `e.preventDefault()`.',
            'Baca nilai `#nama`, `#jumlah` (ubah menjadi angka dengan `Number()`), dan `#kategori`, lalu tampilkan ketiganya dengan `console.log` (lihat panel CONSOLE).'],
     petunjuk:['Event yang dipakai adalah `"submit"` pada elemen form, bukan `"click"` pada tombol. Objek event (`e`) memiliki metode untuk mencegah perilaku bawaan browser.',
               'Gunakan `form.addEventListener("submit", function (e) { ... })`. Di dalamnya: `e.preventDefault()`, lalu `document.getElementById("nama").value` dan seterusnya. Nilai input selalu string, jadi bungkus jumlah dengan `Number(...)`.',
               'Kerangka: `form.addEventListener("submit", function (e) {` → `e.preventDefault();` → `const nama = document.getElementById("nama").value.trim();` → `const jumlah = Number(document.getElementById("jumlah").value);` → `const kategori = document.getElementById("kategori").value;` → `console.log(nama, jumlah, kategori);` → `});`'],
     cek:[
       ['Mengirim form tidak memuat ulang halaman.', async T => { await mulai(T); T.w.__tetap = 1; await tambah(T, 'Kopi susu', 18000, 'makan'); await T.wait(600); return T.w.__tetap === 1 && !T.warns().some(w => /preventDefault/.test(w)) || {ok:false, why:'Saat tombol Tambah diklik, halaman dimuat ulang. Pasang listener `submit` pada `form` dan panggil `e.preventDefault()` di dalamnya.'}; }],
       ['Nama, jumlah, dan kategori terbaca dan tampil di konsol.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); const l = T.logs().join('\n'); if (/Kopi susu/.test(l) && /18000/.test(l) && /makan/.test(l)) return true; return {ok:false, why:l.trim() ? `Pemeriksa mengisi "Kopi susu", 18000, dan "makan" lalu mengklik Tambah, tetapi konsol menampilkan: ${l.trim().split('\n').pop().slice(0, 120)}. Pastikan yang dicetak adalah isi input (\`.value\`), dibaca di dalam listener.` : 'Pemeriksa mengisi form lalu mengklik Tambah, tetapi tidak ada apa pun di konsol. Pastikan listener terpasang dan memanggil `console.log`.'}; }]
     ]},
    {judul:'Validasi isian',
     materi:['if else statements', 'NOT operator (!)', 'logical operators', 'comparison operators', 'return statements', 'textContent'],
     tugas:['Jika nama kosong atau jumlah tidak lebih dari 0, tampilkan "Nama dan jumlah wajib diisi dengan benar." di `#pesan` lalu hentikan fungsi dengan `return`.',
            'Jika isian valid, kosongkan kembali `#pesan`.'],
     petunjuk:['Periksa dua kondisi yang digabung dengan "atau". Untuk nama, string kosong itu falsy; untuk jumlah, bandingkan dengan 0.',
               'Gunakan `if (!nama || !(jumlah > 0)) { ... return; }`. Bentuk `!(jumlah > 0)` juga menangkap nilai kosong, karena `Number("")` menghasilkan `0`. Tampilkan pesan dengan `pesan.textContent = "..."`.',
               'Kerangka: `if (!nama || !(jumlah > 0)) {` → `pesan.textContent = "Nama dan jumlah wajib diisi dengan benar.";` → `return;` → `}` → `pesan.textContent = "";`'],
     cek:[
       ['Nama kosong memunculkan pesan galat.', async T => { await mulai(T); await tambah(T, '', 18000, 'makan'); return galat(T) || {ok:false, why:alasanGalat(T, 'nama kosong dengan jumlah 18000')}; }],
       ['Jumlah kosong, 0, atau negatif memunculkan pesan galat.', async T => { for (const [j, ket] of [['', 'jumlah kosong'], [0, 'jumlah 0'], [-500, 'jumlah -500']]) { await mulai(T); await tambah(T, 'Kopi', j, 'makan'); if (!galat(T)) return {ok:false, why:alasanGalat(T, `nama "Kopi" dengan ${ket}`)}; } return true; }],
       ['Isian yang valid mengosongkan pesan galat.', async T => { await mulai(T); await tambah(T, '', 0, 'makan'); if (!galat(T)) return {ok:false, why:'Kriteria ini menguji bahwa pesan galat hilang setelah isian diperbaiki, jadi pesan galatnya harus muncul dulu di `#pesan` (lihat dua kriteria di atas).'}; await tambah(T, 'Kopi susu', 18000, 'makan'); return T.text('#pesan') === '' || {ok:false, why:'Setelah isian yang benar dikirim, `#pesan` masih berisi pesan galat lama. Kosongkan dengan `pesan.textContent = ""` ketika isian valid.'}; }]
     ]},
    {judul:'Simpan ke array dan tampilkan daftar',
     materi:['objects in arrays', 'arrays', 'forEach()', 'functions', 'Flexbox', 'align-items'],
     tugas:['Bila valid, tambahkan objek `{ id: Date.now(), nama, jumlah, kategori }` ke array `pengeluaran`, panggil `render()`, lalu kosongkan form dengan `form.reset()`.',
            'Lengkapi `render()`: dengan `forEach`, tambahkan `buatItem(p)` ke `#daftar` dan jumlahkan `p.jumlah` ke `total`.',
            'Di CSS, jadikan `.item` flexbox: isinya sejajar satu baris, rata tengah secara vertikal, dengan jarak 8px.'],
     petunjuk:['Data disimpan dulu di array, lalu tampilan dibuat ulang dari array itu. Pola "ubah data, lalu render()" memudahkan tahap-tahap berikutnya.',
               'Gunakan `pengeluaran.push({...})`. Di `render()`: `pengeluaran.forEach((p) => { daftar.append(buatItem(p)); total += p.jumlah; })`. Di CSS: `display`, `align-items`, dan `gap`.',
               'Kerangka CSS: `.item { ... display: flex; align-items: center; gap: 8px; }`. Kerangka JS setelah validasi: `pengeluaran.push({ id: Date.now(), nama: nama, jumlah: jumlah, kategori: kategori });` → `render();` → `form.reset();`'],
     cek:[
       ['Setiap pengeluaran yang ditambahkan tampil di daftar.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); const l = items(T); return l.length === 2 && /Kopi susu/.test(l[0].textContent) && /18000/.test(l[0].textContent) && /Ojek ke kampus/.test(l[1].textContent); }],
       ['Total menjumlahkan semua pengeluaran sebagai angka (43000).', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); return nomor(T.text('#total')) === 43000; }],
       ['Form dikosongkan setelah menambah.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); return items(T).length === 1 && T.$('#nama').value === '' && T.$('#jumlah').value === ''; }],
       ['Hanya isian yang valid yang masuk ke daftar.', async T => { await mulai(T); await tambah(T, '', 5000, 'makan'); await tambah(T, 'Teh manis', 6000, 'makan'); await tambah(T, 'Teh', 0, 'makan'); const l = items(T); return l.length === 1 && /Teh manis/.test(l[0].textContent); }],
       ['`.item` memakai flexbox yang rata tengah secara vertikal.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); const li = items(T)[0]; return !!li && T.css(li, 'display') === 'flex' && T.css(li, 'align-items') === 'center'; }]
     ]},
    {judul:'Hapus dengan satu listener',
     materi:['data attributes', 'The event object (e)', '.filter()', 'numbers'],
     tugas:['Di `buatItem()`, beri tombol `.hapus` atribut `data-id` yang berisi `p.id`.',
            'Pasang satu listener `click` pada `#daftar`. Jika elemen yang diklik memiliki `data-id`, buang pengeluaran dengan id itu dari array lalu panggil `render()`.'],
     petunjuk:['Tombol dibuat ulang setiap kali `render()` dipanggil, jadi listener per tombol akan hilang. Pasang listener sekali saja pada induknya (`#daftar`), lalu cari tahu tombol mana yang diklik lewat objek event.',
               '`btn.dataset.id = p.id` menulis atribut `data-id`. Di listener: `e.target.dataset.id`. Nilai dataset selalu string, sedangkan `p.id` berupa angka, jadi bandingkan dengan `Number(id)`. Gunakan `.filter` untuk membuat array tanpa item tersebut.',
               'Kerangka: `daftar.addEventListener("click", function (e) {` → `const id = e.target.dataset.id;` → `if (!id) return;` → `pengeluaran = pengeluaran.filter((p) => p.id !== Number(id));` → `render();` → `});`'],
     cek:[
       ['Setiap tombol Hapus memiliki `data-id` yang berbeda.', async T => { await mulai(T); await tambah(T, 'A', 1000, 'makan'); await tambah(T, 'B', 2000, 'makan'); await tambah(T, 'C', 3000, 'makan'); const ids = items(T).map(li => li.querySelector('.hapus')?.getAttribute('data-id')); return ids.length === 3 && ids.every(Boolean) && new Set(ids).size === 3; }],
       ['Tombol Hapus membuang pengeluaran yang tepat dan total ikut berubah.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); await tambah(T, 'Nasi goreng', 15000, 'makan'); T.click(items(T)[1].querySelector('.hapus')); const t = items(T).map(li => li.textContent).join('|'); return items(T).length === 2 && !/Ojek/.test(t) && /Kopi susu/.test(t) && /Nasi goreng/.test(t) && nomor(T.text('#total')) === 33000; }],
       ['Item yang ditambahkan setelah menghapus juga bisa dihapus.', async T => { await mulai(T); await tambah(T, 'A', 1000, 'makan'); T.click(items(T)[0].querySelector('.hapus')); await tambah(T, 'B', 2000, 'makan'); await tambah(T, 'C', 3000, 'makan'); T.click(items(T)[0].querySelector('.hapus')); return items(T).length === 1 && /C/.test(items(T)[0].textContent) && nomor(T.text('#total')) === 3000; }]
     ]},
    {judul:'Filter kategori dan mode ringkas',
     materi:['data attributes', '.filter()', 'toggling classes', 'classList.remove', 'if else statements'],
     tugas:['Saat tombol `[data-filter]` diklik, isi `filterAktif` dengan nilai `data-filter` tombol itu, beri kelas `aktif` hanya pada tombol tersebut, lalu `render()`.',
            'Di `render()`, lewati pengeluaran yang kategorinya tidak sama dengan `filterAktif` (kecuali "semua"). Total ikut menyesuaikan.',
            'Tombol `#ringkas` mengganti kelas `ringkas` pada `#daftar` dan mengubah teksnya menjadi "Mode lengkap" atau "Mode ringkas".'],
     petunjuk:['Filter tidak menghapus data; ia hanya memilih item mana yang ditampilkan saat `render()`. Simpan pilihan di variabel `filterAktif`.',
               'Pasang listener ke setiap tombol dengan `document.querySelectorAll("[data-filter]").forEach(...)`. Hapus kelas `aktif` dari semua tombol, lalu tambahkan ke tombol yang diklik. Di `forEach` pada `render()`, `return` di awal fungsi panah berarti melewati item itu. Untuk mode ringkas, `classList.toggle` mengembalikan `true` atau `false`.',
               'Di `render()`: `if (filterAktif !== "semua" && p.kategori !== filterAktif) return;`. Mode ringkas: `const ringkas = daftar.classList.toggle("ringkas");` → `this.textContent = ringkas ? "Mode lengkap" : "Mode ringkas";`'],
     cek:[
       ['Filter "Makan" hanya menampilkan pengeluaran makan, dan total menyesuaikan.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); await tambah(T, 'Nasi goreng', 12000, 'makan'); T.click('[data-filter="makan"]'); const v = items(T).filter(x => visible(T, x)); return v.length === 2 && v.every(x => /Kopi|Nasi/.test(x.textContent)) && nomor(T.text('#total')) === 30000; }],
       ['Hanya tombol filter yang diklik berkelas `aktif`, dan "Semua" menampilkan kembali seluruh data.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); T.click('[data-filter="transport"]'); const on = T.$$('[data-filter]').filter(b => b.classList.contains('aktif')); const ok1 = on.length === 1 && on[0].dataset.filter === 'transport'; T.click('[data-filter="semua"]'); const v = items(T).filter(x => visible(T, x)); return ok1 && v.length === 2 && nomor(T.text('#total')) === 43000 && T.$('[data-filter="semua"]').classList.contains('aktif'); }],
       ['Mode ringkas menyembunyikan label kategori dan mengganti teks tombol bolak-balik.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); T.click('#ringkas'); const kat = T.$('#daftar .kat'); const a = T.$('#daftar').classList.contains('ringkas') && !!kat && T.css(kat, 'display') === 'none' && /mode lengkap/i.test(T.text('#ringkas')); T.click('#ringkas'); return a && !T.$('#daftar').classList.contains('ringkas') && /mode ringkas/i.test(T.text('#ringkas')); }]
     ]},
    {judul:'Data tidak hilang saat halaman dimuat ulang',
     materi:['localStorage', 'The JSON object', 'functions', 'if else statements'],
     tugas:['Lengkapi `simpan()` agar array `pengeluaran` tersimpan di localStorage dengan key `"pengeluaran"` (dalam bentuk JSON).',
            'Panggil `simpan()` setiap kali data berubah: setelah menambah dan setelah menghapus.',
            'Saat halaman dimuat, ambil data `"pengeluaran"` dari localStorage; jika ada, ubah kembali menjadi array dengan `JSON.parse` sebelum `render()` pertama.'],
     petunjuk:['localStorage hanya menyimpan string, jadi array harus diubah ke teks JSON saat disimpan, lalu dikembalikan menjadi array saat dimuat.',
               '`localStorage.setItem("pengeluaran", JSON.stringify(pengeluaran))` untuk menyimpan; `localStorage.getItem("pengeluaran")` menghasilkan `null` bila belum ada data, jadi periksa dengan `if` sebelum `JSON.parse`.',
               'Kerangka muat: `const tersimpan = localStorage.getItem("pengeluaran");` → `if (tersimpan) { pengeluaran = JSON.parse(tersimpan); }`. Lalu tambahkan `simpan();` sebelum `render();` di bagian tambah dan hapus.'],
     cek:[
       ['Pengeluaran tetap tampil setelah halaman dimuat ulang.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); await T.reload(); return items(T).length === 2 && nomor(T.text('#total')) === 43000; }],
       ['Data yang dihapus tidak muncul lagi setelah dimuat ulang.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); await tambah(T, 'Ojek ke kampus', 25000, 'transport'); T.click(items(T)[0].querySelector('.hapus')); await T.reload(); return items(T).length === 1 && /Ojek/.test(items(T)[0].textContent); }],
       ['localStorage `"pengeluaran"` berisi array JSON yang sesuai.', async T => { await mulai(T); await tambah(T, 'Kopi susu', 18000, 'makan'); let a = null; try { a = JSON.parse(T.w.localStorage.getItem('pengeluaran')); } catch (e) {} return Array.isArray(a) && a.length === 1 && a[0].nama === 'Kopi susu' && Number(a[0].jumlah) === 18000; }]
     ]}
  ].map((t, i) => ({...t, solusi:files(i + 1), target:target(i + 1), dataContoh:i + 1 >= 3}))
});
})();
