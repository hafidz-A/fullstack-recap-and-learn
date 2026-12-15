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

B.forEach(p => { p.awal = {html:p.html, css:p.css, js:(p.awalJs || '') + AWAL_JS}; p.target = {html:p.html, css:p.css, js:p.solusi}; p.tanya = TANYA; });
})();
