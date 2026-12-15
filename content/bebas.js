/* Latihan bebas: proyek kecil tanpa pemeriksaan otomatis.
   Pelajar menyusun rencana sendiri, menulis kode sendiri, lalu menilai sendiri dengan membandingkan ke panel Target. */
(() => {
const B = window.BEBAS = window.BEBAS || [];

const AWAL_JS = `// Tulis RENCANA Anda dulu sebagai komentar, satu langkah per baris.
// Sertakan bukti untuk setiap langkah, misalnya:
//   // 1. ...   → bukti: CONSOLE mencetak 0
//
// Setelah rencananya jadi, kerjakan satu langkah, jalankan, cek buktinya, baru lanjut.

`;

const DASAR_CSS = `body {
  font-family: Arial, sans-serif;
  background: #f4f5fb;
  color: #1f2330;
  margin: 0;
  padding: 16px;
}
.app {
  max-width: 420px;
  margin: 0 auto;
  background: white;
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: 0 6px 20px rgba(30, 40, 90, 0.08);
}
h2 { margin: 0 0 12px; font-size: 21px; }
button {
  background: #2b6cff;
  color: white;
  border: 0;
  border-radius: 8px;
  padding: 8px 14px;
  font: inherit;
  cursor: pointer;
}
button:disabled { background: #b9c0d4; cursor: not-allowed; }
input, select { padding: 8px; border: 1px solid #c8ccda; border-radius: 8px; font: inherit; }
`;

const TANYA = [
  'Masuk apa, keluar apa? Data apa yang perlu diingat program, dan apa saja yang berubah di layar?',
  'Mundur dari hasil akhir: supaya hasil ini terlihat, apa yang harus sudah ada tepat sebelumnya?',
  'Ada berapa pemicu (klik, ketik, kirim formulir, halaman dibuka)? Apa yang terjadi di setiap pemicu?',
  'Bagian mana yang berulang di beberapa pemicu? Jadikan satu fungsi, misalnya `tampilkan()` atau `render()`.',
  'Buntu? Kerjakan versi paling sederhana dulu (misalnya hanya angkanya bertambah), lalu tambah sedikit demi sedikit.'
];

// ===================== 1. Pengingat Minum Air =====================
B.push({
  id:'minum-air', ikon:'💧', judul:'Pengingat Minum Air', level:1,
  ringkas:'Hitung gelas air hari ini, isi bilah kemajuan, dan rayakan saat target tercapai.',
  latar:'Rina sering lupa minum. Dia ingin halaman sederhana untuk mencatat berapa gelas air yang sudah diminum hari ini, dengan target 8 gelas.',
  harus:[
    'Setiap klik "+1 gelas", angkanya bertambah 1 dan bilah makin penuh (4 gelas = bilah terisi 50%).',
    'Saat mencapai 8: muncul pesan "Target tercapai! 🎉", bilah berubah hijau, dan tombol "+1 gelas" tidak bisa diklik lagi.',
    '"Mulai ulang" mengembalikan semuanya ke keadaan awal: angka, bilah, pesan, warna, dan tombol.',
    'Jumlah gelas tidak hilang saat halaman ditutup lalu dibuka lagi.'
  ],
  tambahan:['Tampilkan "Sisa N gelas lagi" di bawah bilah.', 'Tambahkan tombol "−1" untuk membatalkan salah klik (tidak boleh di bawah 0).', 'Biarkan pengguna mengubah targetnya lewat sebuah input angka.'],
  materi:['variables', 'getElementById()', 'addEventListener()', 'element.style', 'if else statements', "'disabled' attribute", 'localStorage'],
  html:`<main class="app">
  <h2>💧 Minum air hari ini</h2>
  <p class="angka"><span id="jumlah">0</span> / 8 gelas</p>
  <div class="bilah"><div id="isi"></div></div>
  <p id="pesan"></p>
  <button id="minum">+1 gelas</button>
  <button id="ulang" class="kedua">Mulai ulang</button>
</main>`,
  css:DASAR_CSS + `
.angka { font-size: 28px; font-weight: bold; margin: 4px 0 10px; }
.bilah { height: 18px; background: #e3e8f5; border-radius: 99px; overflow: hidden; }
#isi { height: 100%; width: 0; background: #2b6cff; transition: width 0.3s; }
#pesan { min-height: 1.3em; font-weight: bold; color: #12a35a; }
.kedua { background: #eef1f8; color: #1f2330; }
`,
  rencana:`// 1. let gelasTerminum = 0                → bukti: console.log mencetak 0
// 2. ambil elemen #jumlah, #isi, #pesan, #minum
// 3. fungsi tampilkan(): tulis gelasTerminum ke #jumlah
//                                         → bukti: ubah nilai awal jadi 3, layar menunjukkan 3
// 4. klik #minum: gelasTerminum + 1, lalu tampilkan()
//                                         → bukti: klik 2x, angka 2
// 5. di dalam tampilkan(): persen = gelasTerminum / 8 * 100, atur lebar #isi
//                                         → bukti: klik 4x, bilah setengah
// 6. di dalam tampilkan(): kalau >= 8 → pesan, hijau, tombol nonaktif
//                         kalau tidak → pesan kosong, warna biasa, tombol aktif
//                                         → bukti: klik 8x, pesan muncul, tombol mati
// 7. klik #ulang: gelasTerminum = 0, lalu tampilkan()
//                                         → bukti: semuanya kembali seperti awal
// 8. setiap kali gelasTerminum berubah: simpan ke localStorage
// 9. saat halaman dibuka: ambil nilai awal dari localStorage (kalau ada), lalu tampilkan()
//                                         → bukti: muat ulang, angkanya tetap`,
  solusi:`const TARGET = 8;
const jumlahEl = document.getElementById("jumlah");
const isiEl = document.getElementById("isi");
const pesanEl = document.getElementById("pesan");
const minumBtn = document.getElementById("minum");

// Ambil dari localStorage; bila belum ada, Number(null) = 0
let gelasTerminum = Number(localStorage.getItem("gelas")) || 0;

// Satu-satunya tempat yang mengubah layar: selalu menyamakan layar dengan data
function tampilkan() {
  jumlahEl.textContent = gelasTerminum;
  isiEl.style.width = (gelasTerminum / TARGET) * 100 + "%";

  if (gelasTerminum >= TARGET) {
    pesanEl.textContent = "Target tercapai! 🎉";
    isiEl.style.backgroundColor = "#12a35a";
    minumBtn.disabled = true;
  } else {
    pesanEl.textContent = "";
    isiEl.style.backgroundColor = "";
    minumBtn.disabled = false;
  }
}

function simpan() {
  localStorage.setItem("gelas", gelasTerminum);
}

minumBtn.addEventListener("click", function () {
  gelasTerminum++;
  simpan();
  tampilkan();
});

document.getElementById("ulang").addEventListener("click", function () {
  gelasTerminum = 0;
  simpan();
  tampilkan();
});

tampilkan();
`
});

// ===================== 2. Konverter Suhu =====================
B.push({
  id:'konverter-suhu', ikon:'🌡️', judul:'Konverter Suhu', level:1,
  ringkas:'Ubah Celsius ke Fahrenheit dan Kelvin secara langsung saat mengetik.',
  latar:'Dimas sedang belajar untuk ujian fisika dan bosan menghitung konversi suhu dengan kalkulator. Dia ingin hasilnya langsung muncul begitu angka diketik.',
  harus:[
    'Setiap kali angka di kolom berubah, hasil °F dan K langsung berubah tanpa menekan tombol. Rumus: F = C × 9 / 5 + 32, dan K = C + 273.15.',
    'Keterangan di bawahnya: di bawah 0 → "Beku ❄️" (biru), 0 sampai 29 → "Sejuk 🙂", 30 ke atas → "Panas 🔥" (merah).',
    'Saat halaman dibuka, hasil untuk nilai awal (30) sudah tampil.',
    'Bila kolom dikosongkan, hasilnya menjadi "-" dan keterangannya hilang.'
  ],
  tambahan:['Tambahkan pilihan arah konversi: Celsius → Fahrenheit atau Fahrenheit → Celsius.', 'Bulatkan hasil Kelvin menjadi dua angka di belakang koma.', 'Ubah warna latar kartu sesuai keterangannya.'],
  materi:['input.value', 'addEventListener()', 'numbers', 'functions', 'if else statements', 'element.style'],
  html:`<main class="app">
  <h2>🌡️ Konverter Suhu</h2>
  <label>Suhu dalam Celsius<br><input id="celsius" type="number" value="30"></label>
  <p class="hasil"><span id="fahrenheit">-</span> °F · <span id="kelvin">-</span> K</p>
  <p id="keterangan"></p>
</main>`,
  css:DASAR_CSS + `
label { font-weight: bold; }
label input { margin-top: 6px; width: 140px; }
.hasil { font-size: 24px; font-weight: bold; margin: 14px 0 6px; }
#keterangan { font-size: 18px; min-height: 1.3em; margin: 0; }
`,
  rencana:`// 1. ambil elemen #celsius, #fahrenheit, #kelvin, #keterangan
// 2. fungsi hitung(): baca #celsius sebagai angka, console.log → bukti: CONSOLE mencetak 30
// 3. di dalam hitung(): hitung F, tulis ke #fahrenheit      → bukti: tampil 86 (setelah hitung() dipanggil)
// 4. panggil hitung() sekali di akhir kode (nilai awal)     → bukti: 86 langsung tampil saat dibuka
// 5. di dalam hitung(): hitung K, tulis ke #kelvin          → bukti: tampil 303.15
// 6. pasang listener "input" pada #celsius yang memanggil hitung()
//                                                          → bukti: ketik 0, hasil 32 °F
// 7. di dalam hitung(): if/else if/else untuk keterangan dan warnanya
//                                                          → bukti: -5 Beku (biru), 20 Sejuk, 35 Panas (merah)
// 8. di awal hitung(): kalau kolom kosong → "-" dan keterangan kosong, lalu berhenti (return)
//                                                          → bukti: hapus isi kolom, tampil "-"`,
  solusi:`const celsiusEl = document.getElementById("celsius");
const fahrenheitEl = document.getElementById("fahrenheit");
const kelvinEl = document.getElementById("kelvin");
const keteranganEl = document.getElementById("keterangan");

function hitung() {
  // Kolom kosong: tampilkan "-" lalu berhenti di sini
  if (celsiusEl.value === "") {
    fahrenheitEl.textContent = "-";
    kelvinEl.textContent = "-";
    keteranganEl.textContent = "";
    return;
  }

  const c = Number(celsiusEl.value);
  fahrenheitEl.textContent = c * 9 / 5 + 32;
  kelvinEl.textContent = Math.round((c + 273.15) * 100) / 100;

  if (c < 0) {
    keteranganEl.textContent = "Beku ❄️";
    keteranganEl.style.color = "#2b6cff";
  } else if (c < 30) {
    keteranganEl.textContent = "Sejuk 🙂";
    keteranganEl.style.color = "#1f2330";
  } else {
    keteranganEl.textContent = "Panas 🔥";
    keteranganEl.style.color = "#c4372d";
  }
}

celsiusEl.addEventListener("input", hitung);
hitung();
`
});

// ===================== 3. Pembagi Tagihan =====================
B.push({
  id:'pembagi-tagihan', ikon:'🧾', judul:'Pembagi Tagihan', level:2,
  ringkas:'Bagi tagihan makan bersama, termasuk tip, secara adil per orang.',
  latar:'Sari dan teman-temannya sering makan bersama dan selalu repot menghitung bagian masing-masing. Dia ingin halaman kecil untuk membagi tagihan, termasuk tip untuk pelayan.',
  harus:[
    'Menekan "Hitung" (atau Enter) tidak memuat ulang halaman.',
    'Bagian per orang = (total + tip) ÷ jumlah orang, dibulatkan ke atas, dan ditampilkan seperti "Rp52.500 per orang" (pakai titik ribuan).',
    'Di bawahnya tampil rincian, misalnya "Total dengan tip 5%: Rp210.000, dibagi 4 orang".',
    'Bila total kosong atau 0, atau jumlah orang kurang dari 1, tampil pesan merah "Isi total dan jumlah orang dengan benar." dan hasilnya dikosongkan.'
  ],
  tambahan:['Hitung ulang otomatis setiap kali isian berubah, tanpa menekan tombol.', 'Tambahkan pilihan tip "Lainnya" dengan input persen sendiri.', 'Tampilkan juga besarnya tip dalam rupiah.'],
  materi:['forms', 'event.preventDefault', 'input.value', 'The Math object', 'if else statements', 'template strings'],
  html:`<main class="app">
  <h2>🧾 Pembagi Tagihan</h2>
  <form id="form-tagihan">
    <label>Total tagihan (Rp)<input id="total" type="number" placeholder="200000"></label>
    <label>Jumlah orang<input id="orang" type="number" value="2"></label>
    <label>Tip
      <select id="tip">
        <option value="0">Tanpa tip</option>
        <option value="5">5%</option>
        <option value="10">10%</option>
        <option value="15">15%</option>
      </select>
    </label>
    <button>Hitung</button>
  </form>
  <p id="pesan"></p>
  <p id="hasil"></p>
  <p id="rincian"></p>
</main>`,
  css:DASAR_CSS + `
form { display: grid; gap: 10px; }
label { display: grid; gap: 4px; font-weight: bold; font-size: 14px; }
#pesan { color: #c4372d; min-height: 1.2em; margin: 10px 0 0; }
#hasil { font-size: 26px; font-weight: bold; margin: 4px 0; }
#rincian { color: #555; margin: 0; }
`,
  rencana:`// 1. ambil form dan semua elemen (#total, #orang, #tip, #pesan, #hasil, #rincian)
// 2. listener "submit" pada form + event.preventDefault()  → bukti: klik Hitung, halaman tidak berkedip/reset
// 3. di dalam listener: baca total, orang, tip sebagai angka, console.log
//                                                          → bukti: CONSOLE 200000 4 5
// 4. hitung totalDenganTip = total + total * tip / 100     → bukti: console.log 210000
// 5. perOrang = Math.ceil(totalDenganTip / orang)          → bukti: console.log 52500
// 6. tampilkan "Rp" + perOrang.toLocaleString("id-ID") + " per orang" di #hasil
// 7. tampilkan kalimat rincian di #rincian
// 8. sebelum menghitung: kalau total <= 0 atau orang < 1 → pesan merah, kosongkan hasil, return
//                                                          → bukti: kosongkan total, pesan muncul
// 9. kalau valid: kosongkan pesan                          → bukti: isi lagi, pesan hilang`,
  solusi:`const form = document.getElementById("form-tagihan");
const pesanEl = document.getElementById("pesan");
const hasilEl = document.getElementById("hasil");
const rincianEl = document.getElementById("rincian");

const rupiah = angka => "Rp" + angka.toLocaleString("id-ID");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const total = Number(document.getElementById("total").value);
  const orang = Number(document.getElementById("orang").value);
  const tip = Number(document.getElementById("tip").value);

  if (total <= 0 || orang < 1) {
    pesanEl.textContent = "Isi total dan jumlah orang dengan benar.";
    hasilEl.textContent = "";
    rincianEl.textContent = "";
    return;
  }

  const totalDenganTip = total + total * tip / 100;
  const perOrang = Math.ceil(totalDenganTip / orang);

  pesanEl.textContent = "";
  hasilEl.textContent = rupiah(perOrang) + " per orang";
  rincianEl.textContent = "Total dengan tip " + tip + "%: " + rupiah(totalDenganTip) + ", dibagi " + orang + " orang";
});
`
});

// ===================== 4. Daftar Belanja =====================
B.push({
  id:'daftar-belanja', ikon:'🛒', judul:'Daftar Belanja', level:2,
  ringkas:'Tambah barang, coret yang sudah dibeli, hapus, dan simpan daftarnya.',
  latar:'Ibu Rina selalu menulis daftar belanja di kertas, lalu kertasnya hilang. Dia ingin daftar di ponsel yang bisa dicoret satu per satu saat berbelanja.',
  harus:[
    'Menambah barang (tombol "Tambah" atau Enter) memunculkannya di daftar, lalu kolom isian kembali kosong. Isian kosong tidak ditambahkan.',
    'Klik nama barang untuk mencoretnya (sudah dibeli); klik lagi untuk membatalkan.',
    'Tombol ✕ di setiap barang menghapus barang itu saja.',
    'Teks "Sisa N barang" menghitung barang yang belum dicoret.',
    'Tombol "Hapus yang sudah dibeli" membuang semua barang yang dicoret.',
    'Daftar tidak hilang saat halaman dimuat ulang.'
  ],
  tambahan:['Tampilkan "Semua sudah dibeli! 🎉" saat sisa 0 dan daftar tidak kosong.', 'Tambahkan jumlah (misalnya "Telur × 2") pada setiap barang.', 'Cegah barang yang sama ditambahkan dua kali (abaikan huruf besar/kecil).'],
  materi:['arrays', 'objects in arrays', 'forms', 'event.preventDefault', 'The event object (e)', 'data attributes', '.filter()', 'localStorage', 'The JSON object'],
  html:`<main class="app">
  <h2>🛒 Daftar Belanja</h2>
  <form id="form-barang">
    <input id="barang" placeholder="Mis. Telur 1 kg" autocomplete="off">
    <button>Tambah</button>
  </form>
  <p id="sisa">Sisa 0 barang</p>
  <ul id="daftar"></ul>
  <button id="bersihkan" class="kedua">Hapus yang sudah dibeli</button>
</main>`,
  css:DASAR_CSS + `
form { display: flex; gap: 6px; }
#barang { flex: 1; }
#sisa { color: #555; margin: 10px 0 4px; }
#daftar { list-style: none; padding: 0; margin: 0 0 12px; }
#daftar li { display: flex; align-items: center; gap: 8px; padding: 8px 4px; border-bottom: 1px dashed #d5d8e3; }
#daftar .nama { flex: 1; cursor: pointer; }
#daftar li.dibeli .nama { text-decoration: line-through; color: #9aa0b4; }
#daftar .hapus { background: #e5484d; padding: 2px 8px; font-size: 13px; }
.kedua { background: #eef1f8; color: #1f2330; }
`,
  rencana:`// 1. let barang = []  (setiap isi: { nama: "Telur", dibeli: false })
// 2. fungsi render(): kosongkan #daftar, lalu untuk setiap barang buat <li> berisi nama
//                                                          → bukti: isi array manual 2 barang, keduanya tampil
// 3. listener "submit" form: preventDefault, ambil teks, push ke array, kosongkan input, render()
//                                                          → bukti: tambah "Telur", muncul di daftar
// 4. kalau teksnya kosong (setelah trim), jangan ditambahkan
// 5. di render(): beri <li> data-index dan kelas "dibeli" bila dibeli
// 6. satu listener "click" di #daftar: baca e.target, cari indeksnya
//    - klik nama → balik dibeli, render()                  → bukti: nama tercoret, klik lagi normal
//    - klik ✕   → hapus barang itu (splice), render()       → bukti: barang hilang
// 7. di render(): hitung yang belum dibeli (filter), tulis "Sisa N barang"
// 8. #bersihkan: barang = barang.filter(belum dibeli), render()
// 9. simpan(): localStorage + JSON.stringify, panggil setiap data berubah
// 10. saat dibuka: ambil dari localStorage + JSON.parse (kalau ada), lalu render()
//                                                          → bukti: muat ulang, daftar tetap`,
  solusi:`const form = document.getElementById("form-barang");
const input = document.getElementById("barang");
const daftarEl = document.getElementById("daftar");
const sisaEl = document.getElementById("sisa");

const tersimpan = localStorage.getItem("belanja");
let barang = tersimpan ? JSON.parse(tersimpan) : [];

function simpan() {
  localStorage.setItem("belanja", JSON.stringify(barang));
}

function render() {
  daftarEl.innerHTML = "";
  barang.forEach(function (b, i) {
    const li = document.createElement("li");
    li.dataset.index = i;
    if (b.dibeli) li.classList.add("dibeli");

    const nama = document.createElement("span");
    nama.className = "nama";
    nama.textContent = b.nama; // textContent: aman dari teks berisi HTML

    const hapus = document.createElement("button");
    hapus.className = "hapus";
    hapus.textContent = "✕";

    li.append(nama, hapus);
    daftarEl.append(li);
  });

  const sisa = barang.filter(b => !b.dibeli).length;
  sisaEl.textContent = "Sisa " + sisa + " barang";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const nama = input.value.trim();
  if (nama === "") return;

  barang.push({ nama: nama, dibeli: false });
  input.value = "";
  input.focus();
  simpan();
  render();
});

daftarEl.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;
  const i = Number(li.dataset.index);

  if (e.target.classList.contains("hapus")) {
    barang.splice(i, 1);
  } else if (e.target.classList.contains("nama")) {
    barang[i].dibeli = !barang[i].dibeli;
  }
  simpan();
  render();
});

document.getElementById("bersihkan").addEventListener("click", function () {
  barang = barang.filter(b => !b.dibeli);
  simpan();
  render();
});

render();
`
});

// ===================== 5. Kuis Mini =====================
B.push({
  id:'kuis-mini', ikon:'❓', judul:'Kuis Mini', level:3,
  ringkas:'Tampilkan soal satu per satu, beri umpan balik, dan hitung skornya.',
  latar:'Guru TIK di sekolah Dimas ingin kuis singkat untuk pemanasan di awal kelas. Datanya sudah disiapkan dalam array; Anda tinggal membuat kuisnya berjalan.',
  harus:[
    'Saat dibuka: tampil "Soal 1 dari 3", pertanyaan pertama, dan tiga tombol pilihan jawabannya.',
    'Klik pilihan: bila benar, tombol itu hijau dan tampil "Benar! ✅"; bila salah, tombol itu merah, jawaban yang benar ikut hijau, dan tampil "Kurang tepat ❌".',
    'Setelah memilih, semua pilihan tidak bisa diklik lagi dan tombol "Soal berikutnya" muncul.',
    '"Soal berikutnya" menampilkan soal selanjutnya (pilihan kembali bisa diklik, umpan balik kosong).',
    'Setelah soal terakhir dijawab, tombolnya bertuliskan "Lihat skor". Klik untuk menampilkan "Skor Anda: 2 dari 3" dan tombol "Ulangi kuis" yang memulai dari awal.'
  ],
  tambahan:['Tambahkan dua soal Anda sendiri ke array. Kode lain tidak perlu diubah.', 'Acak urutan soal setiap kali kuis dimulai.', 'Tampilkan bilah kemajuan kuis.'],
  materi:['arrays', 'objects in arrays', 'functions', 'forEach()', 'addEventListener()', "'disabled' attribute", 'toggling classes', 'variables'],
  html:`<main class="app">
  <div id="kuis">
    <p id="nomor" class="kecil"></p>
    <h3 id="soal"></h3>
    <div id="pilihan"></div>
    <p id="umpan"></p>
    <button id="lanjut" hidden>Soal berikutnya</button>
  </div>
  <div id="akhir" hidden>
    <h2 id="skor"></h2>
    <button id="ulang">Ulangi kuis</button>
  </div>
</main>`,
  css:DASAR_CSS + `
.kecil { color: #555; font-size: 14px; margin: 0; }
#soal { margin: 6px 0 12px; }
#pilihan { display: grid; gap: 8px; }
#pilihan button { background: #eef1f8; color: #1f2330; text-align: left; }
#pilihan button.benar { background: #12a35a; color: white; }
#pilihan button.salah { background: #e5484d; color: white; }
#pilihan button:disabled { cursor: default; }
#umpan { font-weight: bold; min-height: 1.3em; }
`,
  awalJs:`const soal = [
  { tanya: "Tag HTML untuk membuat tautan adalah…", pilihan: ["<a>", "<link>", "<href>"], benar: 0 },
  { tanya: "Properti CSS untuk mengubah warna teks adalah…", pilihan: ["font-color", "color", "text-color"], benar: 1 },
  { tanya: "Metode array yang membuat array baru berisi elemen yang lolos syarat adalah…", pilihan: [".map()", ".forEach()", ".filter()"], benar: 2 }
];

`,
  rencana:`// Data: array soal (sudah ada), let indeks = 0, let skor = 0
// 1. fungsi tampilkanSoal(): tulis "Soal X dari 3" dan teks pertanyaan
//                                                          → bukti: soal pertama tampil
// 2. di dalamnya: kosongkan #pilihan, buat satu <button> per pilihan (forEach)
//                                                          → bukti: 3 tombol muncul
// 3. setiap tombol diberi listener: panggil jawab(i)       → bukti: console.log(i) saat diklik
// 4. fungsi jawab(i): bandingkan dengan soal[indeks].benar
//    benar → kelas "benar", skor++, umpan "Benar! ✅"
//    salah → kelas "salah", tombol yang benar diberi "benar", umpan "Kurang tepat ❌"
// 5. di jawab(): nonaktifkan semua tombol pilihan, tampilkan #lanjut
//    (teksnya "Lihat skor" bila ini soal terakhir)
// 6. klik #lanjut: indeks++; kalau masih ada soal → tampilkanSoal(), kalau habis → tampilkanAkhir()
// 7. di tampilkanSoal(): sembunyikan #lanjut dan kosongkan umpan
// 8. tampilkanAkhir(): sembunyikan #kuis, tampilkan #akhir dengan "Skor Anda: X dari 3"
// 9. klik #ulang: indeks = 0, skor = 0, tukar lagi #akhir/#kuis, tampilkanSoal()
// 10. panggil tampilkanSoal() sekali di akhir kode`,
  solusi:`const soal = [
  { tanya: "Tag HTML untuk membuat tautan adalah…", pilihan: ["<a>", "<link>", "<href>"], benar: 0 },
  { tanya: "Properti CSS untuk mengubah warna teks adalah…", pilihan: ["font-color", "color", "text-color"], benar: 1 },
  { tanya: "Metode array yang membuat array baru berisi elemen yang lolos syarat adalah…", pilihan: [".map()", ".forEach()", ".filter()"], benar: 2 }
];

let indeks = 0;
let skor = 0;

const kuisEl = document.getElementById("kuis");
const akhirEl = document.getElementById("akhir");
const pilihanEl = document.getElementById("pilihan");
const umpanEl = document.getElementById("umpan");
const lanjutBtn = document.getElementById("lanjut");

function tampilkanSoal() {
  const s = soal[indeks];
  document.getElementById("nomor").textContent = "Soal " + (indeks + 1) + " dari " + soal.length;
  document.getElementById("soal").textContent = s.tanya;
  umpanEl.textContent = "";
  lanjutBtn.hidden = true;

  pilihanEl.innerHTML = "";
  s.pilihan.forEach(function (teks, i) {
    const btn = document.createElement("button");
    btn.textContent = teks; // textContent agar "<a>" tampil sebagai teks
    btn.addEventListener("click", function () {
      jawab(i);
    });
    pilihanEl.append(btn);
  });
}

function jawab(i) {
  const s = soal[indeks];
  const tombol = pilihanEl.querySelectorAll("button");

  if (i === s.benar) {
    tombol[i].classList.add("benar");
    umpanEl.textContent = "Benar! ✅";
    skor++;
  } else {
    tombol[i].classList.add("salah");
    tombol[s.benar].classList.add("benar");
    umpanEl.textContent = "Kurang tepat ❌";
  }

  tombol.forEach(b => b.disabled = true);
  lanjutBtn.textContent = indeks === soal.length - 1 ? "Lihat skor" : "Soal berikutnya";
  lanjutBtn.hidden = false;
}

function tampilkanAkhir() {
  kuisEl.hidden = true;
  akhirEl.hidden = false;
  document.getElementById("skor").textContent = "Skor Anda: " + skor + " dari " + soal.length;
}

lanjutBtn.addEventListener("click", function () {
  indeks++;
  if (indeks < soal.length) {
    tampilkanSoal();
  } else {
    tampilkanAkhir();
  }
});

document.getElementById("ulang").addEventListener("click", function () {
  indeks = 0;
  skor = 0;
  akhirEl.hidden = true;
  kuisEl.hidden = false;
  tampilkanSoal();
});

tampilkanSoal();
`
});

// =====================================================================
// CSS saja: HTML sudah jadi, pelajar hanya menulis style.css.
// HTML + CSS: pelajar menulis keduanya dari nol, hanya dengan melihat Target.
// =====================================================================
const AWAL_CSS = `/* Tulis RENCANA Anda dulu sebagai komentar.
   Pecah tampilan Target menjadi kotak-kotak, dari luar ke dalam, misalnya:
     1. halaman (body): ...      → bukti: ...
     2. ...

   Setelah rencananya jadi, kerjakan satu kotak, bandingkan dengan Target, baru lanjut. */

`;
const AWAL_HTML = `<!-- Tulis RENCANA Anda dulu sebagai komentar:
     bagian apa saja yang terlihat di Target, dari atas ke bawah?
     Lalu tulis HTML-nya sampai semua teks muncul (masih polos), baru pindah ke style.css. -->

`;
const TANYA_CSS = [
  'Pecah tampilan menjadi kotak-kotak: kotak mana yang membungkus kotak mana?',
  'Kerjakan dari luar ke dalam: halaman → wadah → isi.',
  'Untuk setiap kotak, tanyakan empat hal: ukuran dan jarak (`width`, `padding`, `margin`), bingkai (`border`, `border-radius`, `box-shadow`), warna (latar dan teks), serta susunan isinya (`text-align`, `display: flex`).',
  'Tidak berubah seperti yang diharapkan? Beri sementara `outline: 2px solid red;` pada kotak itu agar batasnya terlihat.',
  'Selesaikan satu kotak sampai mirip Target sebelum pindah ke kotak berikutnya.'
];
const TANYA_HTML = [
  'Tulis dulu kerangka HTML-nya saja, tanpa CSS: bagian apa saja dari atas ke bawah?',
  'Pilih tag sesuai artinya: judul `h1`/`h2`, paragraf `p`, daftar `ul`/`ol`, tautan `a`, formulir `label` + `input`, pembungkus `header`/`main`/`section`/`footer`.',
  'Beri kelas pada kotak yang nanti perlu diberi gaya khusus.',
  ...TANYA_CSS.slice(1)
];

// ===================== CSS 1. Kartu Profil =====================
B.push({
  jenis:'css', id:'kartu-profil', ikon:'🪪', judul:'Kartu Profil', level:1,
  ringkas:'Rapikan kartu profil polos menjadi kartu yang manis di tengah halaman.',
  latar:'Rina ingin kartu profil sederhana untuk dibagikan ke calon klien. HTML-nya sudah ada, tetapi tampilannya masih polos. Tugas Anda hanya menulis CSS-nya.',
  harus:[
    'Halaman: latar #f4f5fb, huruf Arial, warna teks #1f2330. Kartu putih selebar 280px berada di tengah (margin otomatis), sudut 16px, bayangan halus, padding 24px, isi rata tengah.',
    'Avatar: lingkaran 72×72px berwarna #7c5cff dengan inisial putih tebal 24px tepat di tengahnya, dan avatarnya sendiri berada di tengah kartu.',
    'Nama 22px tanpa margin atas; peran abu-abu #6b6b6b 14px; bio 15px dengan line-height 1.5.',
    'Tombol berbentuk pil: tanpa garis bawah, latar #2b6cff, teks putih, padding 10px 18px, sudut 999px. Saat disorot (hover), latarnya menjadi #1a4fd1.'
  ],
  tambahan:['Tambahkan garis tepi 3px putih dan bayangan pada avatar.', 'Buat kartunya sedikit terangkat saat disorot (`transform: translateY(-4px)`).', 'Buat versi kartu kedua dengan warna avatar berbeda memakai kelas tambahan.'],
  materi:['CSS syntax', 'Classes', 'Padding', 'Margins', 'Borders', 'Centering', 'Flexbox', 'Inline vs block', ':hover'],
  html:`<article class="kartu">
  <div class="avatar">RS</div>
  <h2 class="nama">Rina Saputri</h2>
  <p class="peran">Desainer UI · Bandung</p>
  <p class="bio">Suka merapikan tampilan yang berantakan dan minum kopi susu gula aren.</p>
  <a class="tombol" href="#">Lihat portofolio</a>
</article>`,
  css:`body {
  font-family: Arial, sans-serif;
  background: #f4f5fb;
  color: #1f2330;
  margin: 0;
  padding: 24px;
}

.kartu {
  width: 280px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(30, 40, 90, 0.1);
  padding: 24px;
  text-align: center;
}

.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #7c5cff;
  color: white;
  font-weight: bold;
  font-size: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto 12px;
}

.nama { font-size: 22px; margin: 0 0 4px; }
.peran { color: #6b6b6b; font-size: 14px; margin: 0 0 12px; }
.bio { font-size: 15px; line-height: 1.5; margin: 0 0 18px; }

.tombol {
  display: inline-block;
  background: #2b6cff;
  color: white;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 999px;
}
.tombol:hover { background: #1a4fd1; }
`,
  rencana:`/* Kotak-kotaknya, dari luar ke dalam:
   1. body: latar, huruf, warna teks, jarak tepi        → bukti: latar jadi abu-abu muda
   2. .kartu: lebar 280px + margin auto                 → bukti: kartu pindah ke tengah
   3. .kartu: putih, sudut, bayangan, padding, rata tengah
   4. .avatar: ukuran, bulat (border-radius 50%), warna → bukti: lingkaran ungu (masih di kiri)
   5. .avatar: inisial ke tengah lingkaran (flex + justify-content + align-items)
   6. .avatar: lingkarannya ke tengah kartu (margin: 0 auto)
      ingat: div itu blok, jadi text-align tidak menggesernya
   7. .nama, .peran, .bio: ukuran, warna, jarak
   8. .tombol: inline-block, warna, padding, bentuk pil
   9. .tombol:hover */`
});

// ===================== CSS 2. Navbar Kafe =====================
B.push({
  jenis:'css', id:'navbar-kafe', ikon:'☕', judul:'Navbar Kafe', level:2,
  ringkas:'Susun logo dan menu sejajar dengan Flexbox, lengkap dengan tombol pesan.',
  latar:'Kopi Senja baru membuka situs. Pemiliknya ingin bagian atas halaman tampak seperti situs kafe sungguhan: logo di kiri, menu di kanan, dan tombol pesan yang menonjol.',
  harus:[
    'Halaman tanpa margin, huruf Arial. Navbar berlatar #2b1d14 dengan padding 14px 20px; logo di kiri dan menu di kanan, sejajar di tengah secara vertikal (Flexbox). Bila layar sempit, menu boleh turun ke baris berikutnya (`flex-wrap: wrap`, jarak 10px).',
    'Logo putih, tebal, 20px, tanpa garis bawah. Tautan menu berwarna #f3e3d3, tanpa garis bawah, berjarak 18px satu sama lain; saat disorot, muncul garis bawah.',
    '"Pesan sekarang" tampil seperti tombol: latar #f0a400, teks #2b1d14 tebal, padding 8px 14px, sudut 8px. Saat disorot, latarnya #ffbb2e dan tetap tanpa garis bawah.',
    'Bagian hero: latar #fff4e6, rata tengah, padding 48px 20px. Judulnya 32px berwarna #2b1d14 tanpa margin atas; paragrafnya berwarna #6b5848.'
  ],
  tambahan:['Buat navbar menempel di atas saat halaman digulir (`position: sticky; top: 0`).', 'Tambahkan gradasi dari #fff4e6 ke #ffe2bf pada latar hero.', 'Beri tanda pada menu yang sedang aktif dengan kelas `aktif`.'],
  materi:['Flexbox', 'align-items', 'Classes', 'Padding', 'Borders', ':hover', 'Inline vs block', 'Color palettes'],
  html:`<header class="navbar">
  <a class="logo" href="#">☕ Kopi Senja</a>
  <nav class="menu">
    <a href="#">Menu</a>
    <a href="#">Lokasi</a>
    <a href="#">Tentang</a>
    <a class="pesan" href="#">Pesan sekarang</a>
  </nav>
</header>
<section class="hero">
  <h1>Kopi lokal, diseduh pelan-pelan.</h1>
  <p>Biji kopi dari petani Temanggung dan Gayo, dipanggang setiap minggu.</p>
</section>`,
  css:`body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  background: #2b1d14;
  padding: 14px 20px;
}

.logo {
  color: white;
  font-weight: bold;
  font-size: 20px;
  text-decoration: none;
}

.menu {
  display: flex;
  align-items: center;
  gap: 18px;
}
.menu a {
  color: #f3e3d3;
  text-decoration: none;
}
.menu a:hover { text-decoration: underline; }

.menu .pesan {
  background: #f0a400;
  color: #2b1d14;
  font-weight: bold;
  padding: 8px 14px;
  border-radius: 8px;
}
.menu .pesan:hover {
  background: #ffbb2e;
  text-decoration: none;
}

.hero {
  background: #fff4e6;
  text-align: center;
  padding: 48px 20px;
}
.hero h1 { font-size: 32px; color: #2b1d14; margin: 0 0 10px; }
.hero p { color: #6b5848; margin: 0; }
`,
  rencana:`/* Kotak-kotaknya:
   1. body: tanpa margin, huruf                         → bukti: navbar nanti menempel ke tepi
   2. .navbar: warna latar + padding                    → bukti: pita cokelat di atas
   3. .navbar: flex, space-between, align-items center  → bukti: logo kiri, menu kanan
   4. .navbar: flex-wrap + gap untuk layar sempit
   5. .logo: putih, tebal, ukuran, tanpa garis bawah
   6. .menu: flex juga, supaya tautannya berjajar dengan gap 18px
   7. .menu a: warna, tanpa garis bawah, lalu :hover
   8. .menu .pesan: bentuk tombol (lebih spesifik dari .menu a, jadi menang)
   9. .menu .pesan:hover
   10. .hero: latar, rata tengah, padding, lalu h1 dan p di dalamnya */`
});

// ===================== CSS 3. Kartu Harga =====================
B.push({
  jenis:'css', id:'kartu-harga', ikon:'💳', judul:'Kartu Harga Langganan', level:3,
  ringkas:'Tiga kartu paket berjajar, dengan satu paket unggulan dan label yang menempel.',
  latar:'Sebuah kursus daring ingin halaman pilihan paket seperti yang sering terlihat di situs aplikasi: tiga kartu berjajar, dan paket yang paling laris dibuat menonjol.',
  harus:[
    'Halaman: latar #f4f5fb, huruf Arial, padding 20px; judul rata tengah. Ketiga kartu berjajar dengan jarak 16px dan sama lebar (`flex: 1 1 180px`), lalu turun ke baris baru bila layar sempit.',
    'Setiap kartu: putih, bingkai 2px #e3e6ef, sudut 14px, padding 20px.',
    'Harga 28px tebal; bagian "/bulan" (span di dalamnya) 14px, tidak tebal, berwarna #888.',
    'Daftar fitur tanpa bulatan dan tanpa padding kiri; setiap butir berpadding 6px 0 dengan garis bawah putus-putus 1px #e3e6ef.',
    'Tombol "Pilih" selebar kartu (block), rata tengah, latar #eef1f8, teks #1f2330, padding 10px, sudut 8px, tanpa garis bawah, berjarak 14px dari daftar.',
    'Kartu unggulan: bingkainya #7c5cff dan tombolnya berlatar #7c5cff dengan teks putih. Label "Paling laris" menempel di tepi atas kartu (12px di atas tepi, 16px dari kanan): latar #7c5cff, teks putih 12px, padding 4px 10px, bentuk pil.'
  ],
  tambahan:['Buat kartu unggulan sedikit lebih besar (`transform: scale(1.04)`).', 'Tambahkan tanda ✓ di depan setiap fitur dengan `li::before`.', 'Beri efek hover pada tombol semua kartu.'],
  materi:['Flexbox', 'Flex child containers', 'Classes', 'Borders', 'Padding', 'Lists', 'Inline vs block', 'position: absolute & relative'],
  html:`<h1 class="judul">Pilih paket belajar</h1>
<div class="paket">
  <article class="kartu">
    <h2>Hemat</h2>
    <p class="harga">Rp49rb<span>/bulan</span></p>
    <ul>
      <li>10 materi video</li>
      <li>Forum diskusi</li>
    </ul>
    <a class="pilih" href="#">Pilih</a>
  </article>
  <article class="kartu unggulan">
    <span class="label">Paling laris</span>
    <h2>Pro</h2>
    <p class="harga">Rp99rb<span>/bulan</span></p>
    <ul>
      <li>Semua materi video</li>
      <li>Forum diskusi</li>
      <li>Review proyek mingguan</li>
    </ul>
    <a class="pilih" href="#">Pilih</a>
  </article>
  <article class="kartu">
    <h2>Tim</h2>
    <p class="harga">Rp249rb<span>/bulan</span></p>
    <ul>
      <li>5 akun anggota</li>
      <li>Semua fitur Pro</li>
    </ul>
    <a class="pilih" href="#">Pilih</a>
  </article>
</div>`,
  css:`body {
  font-family: Arial, sans-serif;
  background: #f4f5fb;
  color: #1f2330;
  margin: 0;
  padding: 20px;
}
.judul { text-align: center; }

.paket {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.kartu {
  flex: 1 1 180px;
  position: relative;
  background: white;
  border: 2px solid #e3e6ef;
  border-radius: 14px;
  padding: 20px;
}

.harga { font-size: 28px; font-weight: bold; }
.harga span { font-size: 14px; font-weight: normal; color: #888; }

.kartu ul { list-style: none; padding: 0; }
.kartu li { padding: 6px 0; border-bottom: 1px dashed #e3e6ef; }

.pilih {
  display: block;
  text-align: center;
  background: #eef1f8;
  color: #1f2330;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  margin-top: 14px;
}

.unggulan { border-color: #7c5cff; }
.unggulan .pilih { background: #7c5cff; color: white; }

.label {
  position: absolute;
  top: -12px;
  right: 16px;
  background: #7c5cff;
  color: white;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
}
`,
  rencana:`/* Kotak-kotaknya:
   1. body + .judul                                       → bukti: latar abu-abu, judul di tengah
   2. .paket: flex, wrap, gap                             → bukti: tiga kartu berjajar
   3. .kartu: flex 1 1 180px                              → bukti: lebarnya sama
   4. .kartu: putih, bingkai, sudut, padding
   5. .harga dan .harga span
   6. .kartu ul dan .kartu li: hilangkan bulatan, garis putus-putus
   7. .pilih: block, rata tengah, warna, sudut
   8. .unggulan: warna bingkai, lalu .unggulan .pilih
   9. .label: position absolute ... tapi relatif terhadap apa?
      → .kartu perlu position: relative dulu                → bukti: label menempel di kartu Pro */`
});

// ===================== HTML + CSS 1. Kartu Resep =====================
B.push({
  jenis:'htmlcss', id:'kartu-resep', ikon:'🍳', judul:'Kartu Resep', level:1,
  ringkas:'Tulis sendiri HTML resep (judul, daftar bahan, langkah) lalu beri gaya.',
  latar:'Bu Sari ingin membagikan resep andalannya di blog. Belum ada apa-apa: tulis HTML dan CSS-nya sendiri, hanya dengan melihat Target.',
  harus:[
    'Isi HTML: judul utama "🍳 Nasi Goreng Kampung", satu baris info (waktu, porsi, tingkat), subjudul "Bahan" dengan 5 bahan sebagai daftar BERTITIK, dan subjudul "Cara membuat" dengan 4 langkah sebagai daftar BERNOMOR. Semuanya dibungkus satu `article`.',
    'Halaman berlatar #fff8ef dengan huruf Arial. Kartu resep putih selebar maksimal 420px di tengah, padding 20px, sudut 14px, bingkai 2px #f0a400.',
    'Judul utama 24px tanpa margin atas; baris info abu-abu #777 14px.',
    'Subjudul 18px berwarna #c46a00 dengan garis bawah putus-putus 2px #f0d3a8 dan padding bawah 4px; setiap butir daftar berjarak 4px dengan line-height 1.5.'
  ],
  tambahan:['Tambahkan gambar atau emoji besar di atas judul.', 'Beri latar berbeda pada setiap langkah memasak yang genap (`li:nth-child(even)`).', 'Tambahkan bagian "Tips" di akhir dengan latar kuning muda.'],
  materi:['Document structure', 'Core HTML tags', 'Lists', 'Nesting', 'Classes', 'Borders', 'Padding', 'Margins', 'Centering'],
  html:`<article class="resep">
  <h1>🍳 Nasi Goreng Kampung</h1>
  <p class="info">⏱️ 20 menit · 🍽️ 2 porsi · Tingkat: mudah</p>

  <h2>Bahan</h2>
  <ul>
    <li>2 piring nasi putih</li>
    <li>2 butir telur</li>
    <li>3 siung bawang merah</li>
    <li>2 siung bawang putih</li>
    <li>1 sdm kecap manis</li>
  </ul>

  <h2>Cara membuat</h2>
  <ol>
    <li>Haluskan bawang merah dan bawang putih.</li>
    <li>Tumis bumbu sampai harum, lalu masukkan telur dan orak-arik.</li>
    <li>Masukkan nasi dan kecap manis, aduk rata.</li>
    <li>Sajikan selagi hangat.</li>
  </ol>
</article>`,
  css:`body {
  font-family: Arial, sans-serif;
  background: #fff8ef;
  color: #1f2330;
  margin: 0;
  padding: 20px;
}

.resep {
  max-width: 420px;
  margin: 0 auto;
  background: white;
  padding: 20px;
  border-radius: 14px;
  border: 2px solid #f0a400;
}

.resep h1 { font-size: 24px; margin: 0 0 6px; }
.info { color: #777; font-size: 14px; margin: 0; }

.resep h2 {
  font-size: 18px;
  color: #c46a00;
  border-bottom: 2px dashed #f0d3a8;
  padding-bottom: 4px;
}

.resep li { margin: 4px 0; line-height: 1.5; }
`,
  rencana:`<!-- Bagian-bagiannya, dari atas ke bawah:
  1. article.resep sebagai pembungkus
  2. h1 judul, p.info
  3. h2 "Bahan" + ul berisi 5 li          → bukti: daftar bertitik
  4. h2 "Cara membuat" + ol berisi 4 li   → bukti: daftar bernomor
  (cek dulu: semua teks sudah muncul walau masih polos)

  Lalu style.css, dari luar ke dalam:
  5. body: latar, huruf
  6. .resep: lebar maksimal, tengah, putih, padding, sudut, bingkai
  7. h1 dan .info
  8. h2: warna, ukuran, garis putus-putus
  9. li: jarak dan line-height -->`
});

// ===================== HTML + CSS 2. Formulir Webinar =====================
B.push({
  jenis:'htmlcss', id:'formulir-webinar', ikon:'📝', judul:'Formulir Pendaftaran Webinar', level:2,
  ringkas:'Bangun formulir lengkap dengan label yang terhubung, lalu rapikan tampilannya.',
  latar:'Komunitas belajar coding akan mengadakan webinar gratis. Panitia butuh formulir pendaftaran yang rapi dan mudah dipakai, termasuk oleh pengguna pembaca layar.',
  harus:[
    'Isi HTML: sebuah `form` berisi judul "Daftar Webinar", subjudul acara, lalu kolom Nama lengkap (teks), Email (`type="email"`), Level pengalaman (pilihan Pemula/Menengah/Mahir), Pertanyaan untuk pemateri (`textarea`), kotak centang persetujuan, dan tombol "Daftar sekarang".',
    'Setiap kolom punya `<label>` yang terhubung (`for` = `id`); nama, email, dan persetujuan wajib diisi (`required`). Mengeklik teks persetujuan ikut mencentang kotaknya.',
    'Halaman berlatar #eef2ff. Formulir putih selebar maksimal 360px di tengah, padding 22px, sudut 14px, dan isinya tersusun ke bawah (flex column, jarak 6px).',
    'Label tebal 14px dengan jarak atas 8px; kolom isian selebar formulir (`box-sizing: border-box`), padding 9px, bingkai 1px #c8ccda, sudut 8px.',
    'Tombol: latar #4f46e5, teks putih tebal, padding 11px, sudut 8px, tanpa bingkai, jarak atas 14px; saat disorot latarnya #3f37c9.'
  ],
  tambahan:['Beri gaya khusus saat kolom difokuskan (`input:focus`), misalnya bingkai ungu.', 'Tampilkan teks bantuan kecil di bawah kolom email.', 'Kelompokkan kolom dengan `fieldset` dan `legend`.'],
  materi:['Input field', 'The <textarea> tag', 'Buttons', 'Accessible form fields', 'Flexbox', 'flex-direction', 'Padding', 'Borders', ':hover'],
  html:`<form class="daftar">
  <h1>Daftar Webinar</h1>
  <p class="sub">"Belajar Git dalam 60 Menit" · Sabtu, 19.00 WIB</p>

  <label for="nama">Nama lengkap</label>
  <input id="nama" type="text" placeholder="Mis. Budi Santoso" required>

  <label for="email">Email</label>
  <input id="email" type="email" placeholder="nama@contoh.com" required>

  <label for="level">Level pengalaman</label>
  <select id="level">
    <option>Pemula</option>
    <option>Menengah</option>
    <option>Mahir</option>
  </select>

  <label for="pertanyaan">Pertanyaan untuk pemateri (opsional)</label>
  <textarea id="pertanyaan" rows="3"></textarea>

  <label class="setuju"><input type="checkbox" required> Saya bersedia menerima rekaman lewat email</label>

  <button type="submit">Daftar sekarang</button>
</form>`,
  css:`body {
  font-family: Arial, sans-serif;
  background: #eef2ff;
  color: #1f2330;
  margin: 0;
  padding: 20px;
}

.daftar {
  max-width: 360px;
  margin: 0 auto;
  background: white;
  padding: 22px;
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.daftar h1 { margin: 0; font-size: 24px; }
.sub { margin: 0 0 6px; color: #666; font-size: 14px; }

label { font-weight: bold; font-size: 14px; margin-top: 8px; }

input, select, textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 9px;
  border: 1px solid #c8ccda;
  border-radius: 8px;
  font: inherit;
}

.setuju {
  font-weight: normal;
  display: flex;
  align-items: center;
  gap: 8px;
}
.setuju input { width: auto; }

button {
  margin-top: 14px;
  background: #4f46e5;
  color: white;
  font-weight: bold;
  padding: 11px;
  border: 0;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
}
button:hover { background: #3f37c9; }
`,
  rencana:`<!-- Bagian-bagiannya:
  1. form.daftar sebagai pembungkus, h1 dan p.sub
  2. pasangan label + input untuk nama          → bukti: klik teks "Nama lengkap", kursor masuk ke kolomnya
  3. pasangan yang sama untuk email (type="email")
  4. label + select dengan 3 option
  5. label + textarea
  6. label yang MEMBUNGKUS checkbox             → bukti: klik teksnya, kotak tercentang
  7. button type="submit"
  8. required pada nama, email, checkbox        → bukti: klik Daftar saat kosong, muncul peringatan

  Lalu style.css:
  9. body, lalu .daftar (lebar, tengah, putih, flex column + gap)
  10. label, lalu input/select/textarea sekaligus (selektor grup)
  11. .setuju: kembalikan checkbox ke lebar normal
  12. button dan button:hover -->`
});

// ===================== HTML + CSS 3. Halaman Usaha =====================
B.push({
  jenis:'htmlcss', id:'halaman-usaha', ikon:'🌿', judul:'Halaman Usaha Sayur', level:3,
  ringkas:'Satu halaman lengkap: header, hero, kartu produk, dan footer.',
  latar:'Bu Tini menjual sayur segar dengan pesan-antar di kompleks perumahannya. Dia ingin satu halaman sederhana yang bisa dibagikan lewat WhatsApp.',
  harus:[
    'Struktur HTML: `header` (logo dan navigasi dua tautan), `main` berisi bagian hero (judul, paragraf, tautan ajakan) dan bagian produk (subjudul dan tiga kartu: Bayam, Wortel, Tomat), lalu `footer` berisi kontak. Tautan navigasi melompat ke bagian produk dan kontak (`href="#produk"`, `id="produk"`).',
    'Header: Flexbox dengan logo di kiri dan navigasi di kanan, latar #2f7d32, padding 12px 20px. Logo putih tebal tanpa garis bawah; tautan navigasi berwarna #e3f5e3 tanpa garis bawah, berjarak 14px.',
    'Hero: latar #eaf6e8, rata tengah, padding 40px 20px; judul 28px. Tautan ajakan berbentuk pil: latar #f0a400, teks #1f2d1f tebal, padding 10px 18px, tanpa garis bawah.',
    'Produk: subjudul rata tengah; tiga kartu berjajar dengan jarak 12px dan boleh turun baris (`flex: 1 1 120px`). Kartu putih, bingkai 2px #d5ead2, sudut 12px, padding 14px, rata tengah, emoji 32px, harga berwarna #557055.',
    'Footer: latar #1f2d1f, teks #cfe3cf 14px, rata tengah, padding 14px. Halaman tanpa margin dengan huruf Arial.'
  ],
  tambahan:['Tambahkan kartu produk keempat. Tata letak tetap rapi tanpa mengubah CSS.', 'Buat navigasi tetap terlihat saat digulir (`position: sticky`).', 'Tambahkan bagian testimoni pelanggan di antara produk dan footer.'],
  materi:['Semantic HTML', 'Document structure', 'Nesting', 'Anchor tags', 'Flexbox', 'Flex child containers', 'Centering', 'Padding', 'Borders', 'Color palettes'],
  html:`<header class="atas">
  <a class="logo" href="#">🌿 Sayur Bu Tini</a>
  <nav>
    <a href="#produk">Produk</a>
    <a href="#kontak">Kontak</a>
  </nav>
</header>

<main>
  <section class="hero">
    <h1>Sayur segar, diantar sebelum jam 7 pagi</h1>
    <p>Pesan malam ini, masak besok pagi. Gratis ongkir untuk satu kompleks.</p>
    <a class="cta" href="#kontak">Pesan lewat WhatsApp</a>
  </section>

  <section id="produk" class="produk">
    <h2>Paling sering dipesan</h2>
    <div class="grid">
      <article class="item"><span class="ikon">🥬</span><h3>Bayam</h3><p>Rp4.000 / ikat</p></article>
      <article class="item"><span class="ikon">🥕</span><h3>Wortel</h3><p>Rp12.000 / kg</p></article>
      <article class="item"><span class="ikon">🍅</span><h3>Tomat</h3><p>Rp10.000 / kg</p></article>
    </div>
  </section>
</main>

<footer id="kontak" class="bawah">
  <p>WhatsApp: 0812-3456-7890 · Buka setiap hari 05.00–20.00</p>
</footer>`,
  css:`body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #1f2d1f;
}

.atas {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #2f7d32;
  padding: 12px 20px;
}
.logo { color: white; font-weight: bold; text-decoration: none; }
.atas nav a { color: #e3f5e3; text-decoration: none; margin-left: 14px; }

.hero {
  background: #eaf6e8;
  text-align: center;
  padding: 40px 20px;
}
.hero h1 { font-size: 28px; margin: 0 0 10px; }
.cta {
  display: inline-block;
  margin-top: 12px;
  background: #f0a400;
  color: #1f2d1f;
  font-weight: bold;
  padding: 10px 18px;
  border-radius: 999px;
  text-decoration: none;
}

.produk { padding: 24px 20px; }
.produk h2 { text-align: center; }
.grid { display: flex; flex-wrap: wrap; gap: 12px; }
.item {
  flex: 1 1 120px;
  background: white;
  border: 2px solid #d5ead2;
  border-radius: 12px;
  padding: 14px;
  text-align: center;
}
.ikon { font-size: 32px; }
.item h3 { margin: 6px 0 4px; }
.item p { margin: 0; color: #557055; }

.bawah {
  background: #1f2d1f;
  color: #cfe3cf;
  text-align: center;
  padding: 14px;
  font-size: 14px;
}
.bawah p { margin: 0; }
`,
  rencana:`<!-- Bagian-bagiannya, dari atas ke bawah:
  1. header.atas: a.logo + nav (2 tautan)
  2. main
     2a. section.hero: h1, p, a.cta
     2b. section#produk: h2 + div.grid berisi 3 article.item (span emoji, h3, p harga)
  3. footer#kontak
  (cek dulu: semua teks muncul polos, dan klik "Produk" melompat ke bagiannya)

  Lalu style.css, bagian per bagian:
  4. body: tanpa margin, huruf
  5. header: flex + space-between, warna, lalu .logo dan nav a
  6. hero: latar, rata tengah, padding, lalu .cta (inline-block, pil)
  7. produk: .grid flex + wrap + gap, lalu .item (flex 1 1 120px, kartu)
  8. footer -->`
});

B.forEach(p => {
  p.jenis = p.jenis || 'js';
  if (p.jenis === 'js') { p.awal = {html:p.html, css:p.css, js:(p.awalJs || '') + AWAL_JS}; p.target = {html:p.html, css:p.css, js:p.solusi}; p.tanya = TANYA; p.aktif = 'index.js'; }
  else if (p.jenis === 'css') { p.awal = {html:p.html, css:AWAL_CSS}; p.target = {html:p.html, css:p.css}; p.tanya = TANYA_CSS; p.aktif = 'style.css'; }
  else { p.awal = {html:AWAL_HTML, css:AWAL_CSS}; p.target = {html:p.html, css:p.css}; p.tanya = TANYA_HTML; p.aktif = 'index.html'; }
});

})();
