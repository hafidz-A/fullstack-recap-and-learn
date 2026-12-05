(() => {
const C = window.CONTENT = window.CONTENT || {};
// Hasil perintah yang berhasil, beserta perintahnya.
const ran = (S, re) => S.log.filter(l => l.cmd && re.test(l.cmd));
const noErr = S => S.log.every(l => l.clear || l.ok);

const LOG = Array.from({length:30}, (_, i) => {
  const j = i + 1, t = `08:${String(j * 2).padStart(2, '0')}`;
  if (j === 1) return `${t} INFO Server dimulai pada port 3000`;
  if (j === 2) return `${t} INFO Terhubung ke database`;
  if (j === 3) return `${t} INFO Memuat 42 produk`;
  if (j === 26) return `${t} WARN Respons lambat: /checkout 2300ms`;
  if (j === 28) return `${t} ERROR Gagal mengirim email konfirmasi`;
  if (j === 30) return `${t} ERROR Koneksi database terputus`;
  return `${t} INFO GET /produk/${j} 200`;
}).join('\n') + '\n';

C['Demystifying the command line'] = {
  teori: [
    'Command line (terminal) adalah antarmuka berbasis teks untuk memberi perintah kepada komputer. Alih-alih mengeklik ikon, pengguna mengetik perintah lalu menekan Enter, dan komputer menampilkan hasilnya sebagai teks.',
    'Baris tempat mengetik disebut prompt, misalnya `budi@laptop:~$`. Bagian ini menunjukkan nama pengguna, nama komputer, dan folder yang sedang aktif (`~` berarti folder home). Sebuah perintah terdiri atas nama program, opsi, dan argumen: pada `ls -l proyek`, `ls` adalah program, `-l` opsi, dan `proyek` argumennya.',
    'Bagi pengembang web, terminal dipakai setiap hari untuk menjalankan server pengembangan, mengelola paket npm, dan menggunakan Git. Banyak tugas juga lebih cepat dikerjakan lewat terminal, seperti mengganti nama ratusan berkas sekaligus.'
  ],
  poin: [
    'Prompt menunjukkan pengguna, komputer, dan folder aktif.',
    'Struktur perintah: program, opsi, argumen.',
    'Perintah dijalankan dengan Enter dan hasilnya tampil sebagai teks.'
  ],
  contoh: {
    ket: 'Perintah sederhana untuk mengenal terminal. Setiap baris di editor adalah satu perintah.',
    fx: {view:false},
    cmd: `whoami
pwd
date
echo "Halo dari terminal"`
  },
  tantangan: {
    judul: 'Laporan hari pertama untuk tim IT',
    latar: 'Pada hari pertama bekerja, tim IT meminta Anda memastikan akses terminal sudah berjalan. Mereka membutuhkan tiga informasi: nama pengguna akun Anda, folder tempat terminal terbuka, serta tanggal dan waktu sistem. Terakhir, tampilkan pesan konfirmasi "Terminal siap digunakan".',
    tugas: [
      'Tampilkan nama pengguna yang sedang aktif.',
      'Tampilkan folder yang sedang aktif.',
      'Tampilkan tanggal dan waktu sistem.',
      'Cetak teks "Terminal siap digunakan".'
    ],
    fx: {view:false},
    awal: `# TODO 1: tampilkan nama pengguna

# TODO 2: tampilkan folder aktif

# TODO 3: tampilkan tanggal dan waktu

# TODO 4: cetak "Terminal siap digunakan"
`,
    solusi: `whoami
pwd
date
echo "Terminal siap digunakan"`,
    cek: [
      ['Nama pengguna "budi" tampil.', (S, all) => /^budi$/m.test(all)],
      ['Folder aktif /home/budi tampil.', (S, all) => /^\/home\/budi$/m.test(all)],
      ['Tanggal sistem tampil.', (S, all) => /2026/.test(all)],
      ['Pesan "Terminal siap digunakan" tampil, tanpa galat.', (S, all) => /^Terminal siap digunakan$/m.test(all) && noErr(S)]
    ]
  }
};

const TREE_FX = {
  files: {
    'proyek/.env': 'API_KEY=rahasia\n',
    'proyek/.gitignore': '.env\nnode_modules\n',
    'proyek/index.html': '<!doctype html>\n<title>Toko</title>\n',
    'proyek/package.json': '{\n  "name": "toko"\n}\n',
    'proyek/src/app.js': 'console.log("halo");\n',
    'proyek/src/css/style.css': 'body { margin: 0; }\n',
    'proyek/images/logo.png': 'PNG'
  }
};

C['Inspect the file tree'] = {
  teori: [
    'Perintah `ls` menampilkan isi sebuah folder. Tanpa argumen, `ls` menampilkan isi folder aktif; dengan argumen, misalnya `ls src`, ia menampilkan isi folder tersebut.',
    'Berkas yang namanya diawali titik, seperti `.env` atau `.gitignore`, adalah berkas tersembunyi dan tidak tampil secara bawaan. Opsi `-a` menampilkannya. Opsi `-l` menampilkan format panjang berisi jenis entri (`d` untuk folder, `-` untuk berkas), izin akses, pemilik, ukuran, dan tanggal perubahan.',
    'Perintah `tree` menampilkan struktur folder secara bertingkat beserta seluruh isinya, sehingga memudahkan untuk memahami susunan proyek yang baru dibuka.'
  ],
  poin: [
    '`ls` melihat isi folder; `ls -a` termasuk berkas tersembunyi.',
    '`ls -l` menampilkan detail: jenis, izin, ukuran, tanggal.',
    '`tree` menampilkan struktur bertingkat.'
  ],
  contoh: {
    ket: 'Bandingkan hasil `ls`, `ls -a`, dan `tree` pada folder yang sama.',
    fx: {...TREE_FX, cwd:'~/proyek'},
    cmd: `ls
ls -a
tree`
  },
  tantangan: {
    judul: 'Memeriksa proyek yang baru diterima',
    latar: 'Anda menerima proyek toko daring dari rekan kerja. Ia berpesan bahwa proyek membutuhkan berkas konfigurasi `.env` dan meminta Anda memeriksa susunan foldernya sebelum mulai bekerja.',
    tugas: [
      'Tampilkan isi folder `proyek` termasuk berkas tersembunyi dan pastikan `.env` ada.',
      'Tampilkan detail berkas (format panjang) agar ukuran setiap berkas terlihat.',
      'Tampilkan seluruh struktur folder secara bertingkat.'
    ],
    fx: {...TREE_FX, cwd:'~/proyek'},
    awal: `# Anda sudah berada di folder ~/proyek

# TODO 1: tampilkan semua isi folder, termasuk berkas tersembunyi

# TODO 2: tampilkan detail berkas dalam format panjang

# TODO 3: tampilkan struktur folder bertingkat
`,
    solusi: `ls -a
ls -l
tree`,
    cek: [
      ['Berkas tersembunyi `.env` tampil di daftar.', S => ran(S, /^ls\b/).some(l => /(^|\s)\.env(\s|$)/m.test(l.out))],
      ['Detail berkas dalam format panjang tampil.', (S, all) => /-rw-r--r--/.test(all)],
      ['Struktur bertingkat tampil (termasuk src/css/style.css).', (S, all) => /directories/.test(all) && /style\.css/.test(all)]
    ]
  }
};

const NAV_FX = {
  dirs: ['Documents/tugas', 'Downloads', 'proyek/web/src/css', 'proyek/web/src/js'],
  files: {'proyek/web/index.html': '', 'proyek/web/src/css/style.css': '', 'proyek/web/src/js/app.js': ''},
  cwd: '~/Downloads', view: '~', mark: true
};

C['Rules of navigation'] = {
  teori: [
    'Terminal selalu bekerja di sebuah folder aktif. Perintah `pwd` (print working directory) menampilkan jalur folder tersebut, sedangkan `cd` (change directory) berpindah ke folder lain.',
    'Jalur dapat ditulis secara absolut, yaitu dimulai dari akar `/`, misalnya `/home/budi/proyek`, atau secara relatif terhadap folder aktif, misalnya `proyek/web`. Simbol khusus membantu navigasi: `..` berarti folder induk, `.` berarti folder aktif, dan `~` berarti folder home.',
    'Beberapa bentuk yang sering dipakai: `cd ..` naik satu tingkat, `cd ../..` naik dua tingkat, `cd ~` atau `cd` saja kembali ke home, dan `cd -` kembali ke folder sebelumnya. Tekan Tab saat mengetik nama folder agar terminal melengkapinya secara otomatis.'
  ],
  poin: [
    '`pwd` = di mana saya; `cd` = pindah folder.',
    'Absolut diawali `/`; relatif dihitung dari folder aktif.',
    '`..` naik satu tingkat, `~` folder home.'
  ],
  contoh: {
    ket: 'Panel struktur folder menandai posisi akhir Anda. Ubah perintah `cd` dan lihat penandanya berpindah.',
    fx: NAV_FX,
    cmd: `pwd
cd ~/proyek/web
pwd
cd src/js
cd ..
pwd`
  },
  tantangan: {
    judul: 'Berpindah ke folder yang tepat',
    latar: 'Terminal Anda terbuka di folder Downloads. Anda perlu memeriksa folder `css` dari proyek web, lalu kembali ke folder `web` untuk melihat isinya sebelum menjalankan server.',
    tugas: [
      'Pindah ke folder `~/proyek/web/src/css`, lalu tampilkan jalurnya dengan `pwd`.',
      'Naik dua tingkat ke folder `web` (gunakan `..`), lalu tampilkan isinya dengan `ls`.',
      'Posisi akhir harus berada di `~/proyek/web`.'
    ],
    fx: NAV_FX,
    awal: `pwd

# TODO 1: pindah ke ~/proyek/web/src/css lalu tampilkan jalurnya

# TODO 2: naik dua tingkat ke folder web lalu tampilkan isinya
`,
    solusi: `pwd
cd ~/proyek/web/src/css
pwd
cd ../..
ls`,
    cek: [
      ['Jalur /home/budi/proyek/web/src/css ditampilkan.', (S, all) => /^\/home\/budi\/proyek\/web\/src\/css$/m.test(all)],
      ['Isi folder web ditampilkan (index.html dan src).', S => ran(S, /^ls\b/).some(l => /index\.html/.test(l.out) && /\bsrc\b/.test(l.out))],
      ['Posisi akhir di ~/proyek/web.', S => S.cwd === '/home/budi/proyek/web']
    ]
  }
};

C['Create & delete files'] = {
  teori: [
    'Perintah `touch nama-berkas` membuat berkas kosong. Bila berkas sudah ada, isinya tidak diubah; hanya waktu perubahannya yang diperbarui. Beberapa berkas dapat dibuat sekaligus: `touch index.html style.css`.',
    'Perintah `rm nama-berkas` menghapus berkas. Berbeda dengan menghapus lewat file manager, berkas yang dihapus dengan `rm` tidak masuk ke Recycle Bin atau Trash dan tidak dapat dipulihkan dengan mudah.',
    'Karena itu, periksa kembali nama berkas sebelum menjalankan `rm`, terutama ketika memakai pola seperti `*.txt` yang dapat mencocokkan banyak berkas sekaligus.'
  ],
  poin: [
    '`touch a b c` membuat beberapa berkas kosong.',
    '`rm berkas` menghapus permanen.',
    'Periksa pola `*` sebelum menghapus.'
  ],
  contoh: {
    ket: 'Membuat dua berkas, lalu menghapus salah satunya.',
    fx: {dirs:['proyek']},
    cmd: `cd proyek
touch index.html catatan.txt
ls
rm catatan.txt
ls`
  },
  tantangan: {
    judul: 'Kerangka proyek landing page',
    latar: 'Anda memulai landing page untuk kedai kopi. Folder proyek masih berisi dua berkas sisa percobaan yang tidak diperlukan. Siapkan tiga berkas dasar dan bersihkan sisa berkas tersebut.',
    tugas: [
      'Buat berkas `index.html`, `style.css`, dan `script.js` di dalam `proyek`.',
      'Hapus `draft-lama.txt` dan `coba.html`.',
      'Jangan menghapus `logo.svg`.'
    ],
    fx: {files:{'proyek/draft-lama.txt':'draf', 'proyek/coba.html':'<p>coba</p>', 'proyek/logo.svg':'<svg/>'}},
    awal: `cd proyek

# TODO 1: buat index.html, style.css, dan script.js

# TODO 2: hapus draft-lama.txt dan coba.html
`,
    solusi: `cd proyek
touch index.html style.css script.js
rm draft-lama.txt coba.html`,
    cek: [
      ['index.html, style.css, dan script.js ada.', S => ['index.html', 'style.css', 'script.js'].every(f => S.exists('~/proyek/' + f))],
      ['draft-lama.txt dan coba.html sudah terhapus.', S => !S.exists('~/proyek/draft-lama.txt') && !S.exists('~/proyek/coba.html')],
      ['logo.svg tetap ada.', S => S.exists('~/proyek/logo.svg')]
    ]
  }
};

C['Create & delete directories'] = {
  teori: [
    '`mkdir nama-folder` membuat folder baru. Untuk membuat folder bertingkat sekaligus, seperti `assets/images/produk`, gunakan opsi `-p` (parents), yang juga membuat folder induk yang belum ada dan tidak menampilkan galat bila folder sudah ada.',
    '`rmdir nama-folder` hanya dapat menghapus folder yang kosong. Pembatasan ini merupakan pengaman: folder yang masih berisi berkas akan ditolak.',
    'Untuk menghapus folder beserta seluruh isinya, gunakan `rm -r nama-folder` (recursive). Perintah ini sangat berisiko bila salah alamat, sehingga pastikan jalurnya benar sebelum menekan Enter.'
  ],
  poin: [
    '`mkdir -p a/b/c` membuat folder bertingkat.',
    '`rmdir` hanya untuk folder kosong.',
    '`rm -r` menghapus folder beserta isinya.'
  ],
  contoh: {
    ket: '`rmdir` menolak folder yang berisi berkas, sedangkan `rm -r` menghapusnya.',
    fx: {files:{'proyek/lama/catatan.txt':'isi'}},
    cmd: `cd proyek
mkdir -p assets/images
rmdir lama
rm -r lama
tree`
  },
  tantangan: {
    judul: 'Merapikan struktur folder aset',
    latar: 'Struktur proyek mulai berantakan. Tim menyepakati bahwa semua aset disimpan di `assets/images` dan `assets/fonts`. Folder `tmp` yang kosong dan folder `build-lama` yang berisi hasil build usang juga harus dihapus.',
    tugas: [
      'Buat folder `assets/images` dan `assets/fonts` di dalam `proyek`.',
      'Hapus folder kosong `tmp`.',
      'Hapus folder `build-lama` beserta isinya.'
    ],
    fx: {dirs:['proyek/tmp'], files:{'proyek/index.html':'', 'proyek/build-lama/app.min.js':'x', 'proyek/build-lama/style.min.css':'y'}},
    awal: `cd proyek

# TODO 1: buat assets/images dan assets/fonts

# TODO 2: hapus folder kosong tmp

# TODO 3: hapus folder build-lama beserta isinya
`,
    solusi: `cd proyek
mkdir -p assets/images assets/fonts
rmdir tmp
rm -r build-lama`,
    cek: [
      ['assets/images dan assets/fonts ada.', S => S.isDir('~/proyek/assets/images') && S.isDir('~/proyek/assets/fonts')],
      ['Folder tmp sudah dihapus.', S => !S.exists('~/proyek/tmp')],
      ['Folder build-lama sudah dihapus, index.html tetap ada.', S => !S.exists('~/proyek/build-lama') && S.exists('~/proyek/index.html')]
    ]
  }
};

C['Write to files'] = {
  teori: [
    'Perintah `echo` mencetak teks ke layar. Dengan operator pengalihan (redirection), keluaran tersebut dapat dikirim ke berkas, bukan ke layar.',
    'Operator `>` menulis ke berkas dan menimpa seluruh isinya; bila berkas belum ada, berkas akan dibuat. Operator `>>` menambahkan teks di akhir berkas tanpa menghapus isi yang sudah ada.',
    'Kesalahan yang sering terjadi adalah memakai `>` ketika bermaksud menambah, sehingga isi berkas lama hilang. Operator ini juga dapat dipakai untuk perintah lain, misalnya `ls > daftar.txt` menyimpan daftar isi folder ke berkas.'
  ],
  poin: [
    '`>` menimpa (atau membuat) berkas.',
    '`>>` menambah di akhir berkas.',
    'Berlaku untuk keluaran perintah apa pun.'
  ],
  contoh: {
    ket: 'Perhatikan isi berkas setelah `>` dan `>>`. Panel di kanan menampilkan isi `catatan.txt`.',
    fx: {dirs:['proyek'], show:['~/proyek/catatan.txt']},
    cmd: `cd proyek
echo "Baris pertama" > catatan.txt
echo "Baris kedua" >> catatan.txt
cat catatan.txt`
  },
  tantangan: {
    judul: 'README dan catatan rilis',
    latar: 'Proyek toko kue belum memiliki README. Anda juga perlu menambahkan satu baris ke catatan rilis yang sudah ada tanpa menghapus riwayat sebelumnya.',
    tugas: [
      'Buat `README.md` berisi dua baris: `# Toko Kue Bu Sari` lalu `Situs pemesanan kue rumahan.`',
      'Tambahkan baris `v1.2: tambah halaman kontak` di akhir `rilis.txt` tanpa menghapus isi lamanya.'
    ],
    fx: {files:{'proyek/rilis.txt':'v1.0: rilis pertama\nv1.1: perbaikan menu\n'}, show:['~/proyek/README.md', '~/proyek/rilis.txt']},
    awal: `cd proyek

# TODO 1: tulis dua baris ke README.md

# TODO 2: tambahkan baris baru di akhir rilis.txt
`,
    solusi: `cd proyek
echo "# Toko Kue Bu Sari" > README.md
echo "Situs pemesanan kue rumahan." >> README.md
echo "v1.2: tambah halaman kontak" >> rilis.txt`,
    cek: [
      ['README.md berisi kedua baris dengan urutan benar.', S => (S.read('~/proyek/README.md') || '').trim() === '# Toko Kue Bu Sari\nSitus pemesanan kue rumahan.'],
      ['Isi lama rilis.txt tetap ada.', S => (S.read('~/proyek/rilis.txt') || '').startsWith('v1.0: rilis pertama\nv1.1: perbaikan menu\n')],
      ['Baris v1.2 ditambahkan di akhir rilis.txt.', S => (S.read('~/proyek/rilis.txt') || '').trim().endsWith('v1.2: tambah halaman kontak')]
    ]
  }
};

C['Read from files'] = {
  teori: [
    '`cat nama-berkas` menampilkan seluruh isi berkas sekaligus. Perintah ini cocok untuk berkas pendek, seperti berkas konfigurasi.',
    'Untuk berkas panjang, gunakan `less nama-berkas` yang dapat digulir dengan tombol panah dan ditutup dengan `q`. Perintah `head` menampilkan baris-baris awal, sedangkan `tail` menampilkan baris-baris akhir; keduanya menampilkan 10 baris secara bawaan, dan jumlahnya dapat diatur dengan `-n`, misalnya `tail -n 5 server.log`.',
    '`tail` sangat berguna untuk berkas log, karena catatan terbaru selalu berada di bagian akhir. Pada server sungguhan, `tail -f` bahkan terus menampilkan baris baru yang masuk.'
  ],
  poin: [
    '`cat` untuk berkas pendek; `less` untuk berkas panjang.',
    '`head -n N` baris awal; `tail -n N` baris akhir.',
    'Log terbaru ada di akhir berkas: gunakan `tail`.'
  ],
  contoh: {
    ket: 'Membaca berkas pendek dengan `cat` dan bagian awal berkas log dengan `head`.',
    fx: {files:{'proyek/config.txt':'PORT=3000\nMODE=development\n', 'proyek/server.log':LOG}, cwd:'~/proyek'},
    cmd: `cat config.txt
head -n 3 server.log`
  },
  tantangan: {
    judul: 'Investigasi server yang bermasalah',
    latar: 'Pelanggan melaporkan email konfirmasi pesanan tidak terkirim. Berkas `server.log` berisi 30 baris. Anda perlu memeriksa informasi awal saat server dinyalakan, catatan terbaru di akhir log, serta konfigurasi server, tanpa menampilkan seluruh log sekaligus.',
    tugas: [
      'Tampilkan 3 baris pertama `server.log`.',
      'Tampilkan 5 baris terakhir `server.log`.',
      'Tampilkan seluruh isi `config.txt`.'
    ],
    fx: {files:{'proyek/config.txt':'PORT=3000\nMODE=production\nEMAIL_HOST=smtp.tokokita.id\n', 'proyek/server.log':LOG}, cwd:'~/proyek', view:false},
    awal: `# TODO 1: 3 baris pertama server.log

# TODO 2: 5 baris terakhir server.log

# TODO 3: seluruh isi config.txt
`,
    solusi: `head -n 3 server.log
tail -n 5 server.log
cat config.txt`,
    cek: [
      ['Baris "Memuat 42 produk" (baris 3) tampil.', (S, all) => /Memuat 42 produk/.test(all)],
      ['Dua baris ERROR terakhir tampil.', (S, all) => /Gagal mengirim email/.test(all) && /Koneksi database terputus/.test(all)],
      ['Isi config.txt tampil.', (S, all) => /EMAIL_HOST=smtp\.tokokita\.id/.test(all)],
      ['Log tidak ditampilkan seluruhnya (baris tengah tidak muncul).', (S, all) => !/GET \/produk\/15 /.test(all)]
    ]
  }
};

C['Options (flags)'] = {
  teori: [
    'Opsi atau flag mengubah perilaku sebuah perintah. Opsi pendek diawali satu tanda hubung, misalnya `-l`, sedangkan opsi panjang diawali dua tanda hubung, misalnya `--help`.',
    'Beberapa opsi pendek dapat digabung: `ls -l -a` sama dengan `ls -la`. Sebagian opsi membutuhkan nilai, seperti `head -n 5` atau `find -name "*.css"`.',
    'Daftar opsi sebuah perintah dapat dilihat dengan `man nama-perintah` (manual lengkap, keluar dengan `q`) atau `nama-perintah --help` (ringkasan). Membiasakan diri membaca bantuan ini lebih efektif daripada menghafal semua opsi.'
  ],
  poin: [
    'Pendek `-l`, panjang `--help`.',
    'Opsi pendek dapat digabung: `-la`.',
    'Cari opsi dengan `man` atau `--help`.'
  ],
  contoh: {
    ket: 'Perintah yang sama dengan opsi berbeda menghasilkan keluaran berbeda.',
    fx: {files:{'foto/.thumbs':'cache', 'foto/pantai.jpg':'JPEGDATA', 'foto/gunung.jpg':'JPEG'}, cwd:'~/foto', view:false},
    cmd: `ls
ls -l
ls --help`
  },
  tantangan: {
    judul: 'Audit folder foto klien',
    latar: 'Fotografer lepas yang Anda bantu khawatir folder fotonya memuat berkas cache tersembunyi yang membuat ukuran unggahan membengkak. Anda belum hafal opsi `ls` dan `sort`, sehingga perlu membaca bantuannya terlebih dahulu.',
    tugas: [
      'Tampilkan bantuan untuk perintah `sort`.',
      'Dengan satu perintah `ls`, tampilkan isi folder `foto` dalam format panjang sekaligus berkas tersembunyinya.'
    ],
    fx: {files:{'foto/.thumbs':'cache-cache-cache-cache-cache', 'foto/pantai.jpg':'JPEGDATA', 'foto/gunung.jpg':'JPEG'}, view:false},
    awal: `# TODO 1: tampilkan bantuan perintah sort

# TODO 2: satu perintah ls: format panjang + berkas tersembunyi di folder foto
`,
    solusi: `sort --help
ls -la foto`,
    cek: [
      ['Bantuan perintah sort tampil.', (S, all) => /Usage: sort/.test(all)],
      ['Satu perintah ls menampilkan detail sekaligus .thumbs.', S => ran(S, /^ls\b/).some(l => /\.thumbs/.test(l.out) && /-rw-r--r--/.test(l.out))]
    ]
  }
};

const FIND_FX = {files:{
  'proyek/index.html':'', 'proyek/style.css':'',
  'proyek/blog/artikel.html':'', 'proyek/blog/blog.css':'', 'proyek/blog/images/sampul.jpg':'',
  'proyek/toko/produk.html':'', 'proyek/toko/lama/toko.css':'', 'proyek/toko/images/sepatu.jpg':''
}, cwd:'~/proyek'};

C['Find files & directories'] = {
  teori: [
    'Perintah `find` mencari berkas dan folder secara rekursif, yaitu sampai ke subfolder terdalam. Bentuk dasarnya: `find lokasi kriteria`. Contohnya, `find . -name "index.html"` mencari berkas bernama `index.html` mulai dari folder aktif.',
    'Opsi `-name` menerima pola: `*` mewakili karakter apa saja, sehingga `-name "*.css"` menemukan semua berkas berakhiran `.css`. Tulis pola di dalam tanda kutip agar tidak lebih dahulu diterjemahkan oleh shell.',
    'Opsi `-type f` membatasi hasil hanya pada berkas, sedangkan `-type d` hanya pada folder (directory). Keduanya dapat dikombinasikan dengan `-name`.'
  ],
  poin: [
    '`find . -name "pola"` mencari secara rekursif.',
    'Pola dalam tanda kutip: `"*.css"`.',
    '`-type d` folder, `-type f` berkas.'
  ],
  contoh: {
    ket: 'Mencari berkas HTML di seluruh proyek.',
    fx: FIND_FX,
    cmd: `find . -name "*.html"`
  },
  tantangan: {
    judul: 'Konsolidasi berkas CSS dan gambar',
    latar: 'Proyek gabungan antara blog dan toko memiliki berkas CSS dan folder gambar yang tersebar di berbagai subfolder. Sebelum menyatukannya, Anda perlu daftar lengkap lokasinya.',
    tugas: [
      'Temukan semua berkas berakhiran `.css` di seluruh proyek.',
      'Temukan semua folder bernama `images`.'
    ],
    fx: FIND_FX,
    awal: `# Anda berada di ~/proyek

# TODO 1: cari semua berkas .css

# TODO 2: cari semua folder bernama images
`,
    solusi: `find . -name "*.css"
find . -type d -name images`,
    cek: [
      ['Ketiga berkas CSS ditemukan, termasuk toko/lama/toko.css.', (S, all) => /style\.css/.test(all) && /blog\/blog\.css/.test(all) && /toko\/lama\/toko\.css/.test(all)],
      ['Kedua folder images ditemukan.', (S, all) => /blog\/images$/m.test(all) && /toko\/images$/m.test(all)],
      ['Hasil pencarian folder tidak memuat berkas gambar di dalamnya.', S => ran(S, /images/).every(l => !/\.jpg/.test(l.out))]
    ]
  }
};

const PROC_SETUP = `@proc 2210 "code ." 3.2
@proc 3105 spotify 1.4
@proc 4821 "node server.js" 99.0`;

C['Kill a process'] = {
  teori: [
    'Setiap program yang berjalan disebut proses dan memiliki nomor identitas unik, yaitu PID (process ID). Perintah `ps aux` menampilkan daftar proses beserta PID, penggunaan CPU, dan perintah yang menjalankannya.',
    'Program yang sedang berjalan di terminal aktif dapat dihentikan dengan menekan Ctrl+C. Untuk program yang berjalan di tempat lain atau macet, cari PID-nya lalu jalankan `kill PID`. Bila proses tidak merespons, `kill -9 PID` menghentikannya secara paksa.',
    'Daftar proses biasanya panjang, sehingga hasil `ps aux` umumnya disaring dengan `grep`, misalnya `ps aux | grep node`. Pastikan PID yang dihentikan benar, karena menghentikan proses yang salah dapat menutup aplikasi lain.'
  ],
  poin: [
    '`ps aux` daftar proses; cari PID-nya.',
    '`kill PID`; bila macet `kill -9 PID`.',
    'Ctrl+C untuk program di terminal aktif.'
  ],
  contoh: {
    ket: 'Melihat daftar proses, lalu menyaringnya.',
    fx: {view:false, procs:true, setup:PROC_SETUP},
    cmd: `ps aux
ps aux | grep spotify`
  },
  tantangan: {
    judul: 'Server pengembangan yang macet',
    latar: 'Saat menjalankan server, terminal menampilkan "port 3000 already in use". Ternyata server Node dari sesi sebelumnya masih berjalan di latar belakang dengan penggunaan CPU 99%. Hentikan proses tersebut tanpa menutup VS Code dan Spotify.',
    tugas: [
      'Tampilkan proses yang berkaitan dengan `node` untuk menemukan PID-nya.',
      'Hentikan proses `node server.js`.',
      'Proses lain harus tetap berjalan.'
    ],
    fx: {view:false, procs:true, setup:PROC_SETUP},
    awal: `# TODO 1: temukan PID proses node

# TODO 2: hentikan proses tersebut
`,
    solusi: `ps aux | grep node
kill 4821`,
    cek: [
      ['PID proses node ditampilkan.', (S, all) => /4821/.test(all) && ran(S, /^ps\b/).length > 0],
      ['Proses node server.js sudah berhenti.', S => !S.procs.some(p => p.cmd === 'node server.js')],
      ['VS Code dan Spotify tetap berjalan.', S => S.procs.some(p => p.cmd === 'code .') && S.procs.some(p => p.cmd === 'spotify')]
    ]
  }
};

C['Rename, move & copy'] = {
  teori: [
    '`mv asal tujuan` memiliki dua fungsi. Bila tujuan adalah nama baru di folder yang sama, `mv` mengganti nama berkas. Bila tujuan adalah folder yang sudah ada, `mv` memindahkan berkas ke dalam folder itu dengan nama yang sama.',
    '`cp asal tujuan` menyalin berkas sehingga berkas asli tetap ada. Untuk menyalin folder beserta isinya, tambahkan opsi `-r`: `cp -r src backup`.',
    'Kedua perintah menimpa berkas tujuan tanpa bertanya bila namanya sudah dipakai. Gunakan `-i` (interactive) bila ingin dimintai konfirmasi sebelum menimpa.'
  ],
  poin: [
    '`mv lama baru` mengganti nama; `mv berkas folder/` memindahkan.',
    '`cp` menyalin; `cp -r` untuk folder.',
    'Berkas tujuan dapat tertimpa tanpa peringatan.'
  ],
  contoh: {
    ket: 'Mengganti nama, memindahkan, dan menyalin berkas.',
    fx: {files:{'proyek/catatan.txt':'isi', 'proyek/arsip/.keep':''}, cwd:'~/proyek'},
    cmd: `mv catatan.txt todo.txt
cp todo.txt todo-cadangan.txt
mv todo-cadangan.txt arsip
tree`
  },
  tantangan: {
    judul: 'Merapikan proyek sebelum diserahkan',
    latar: 'Sebelum menyerahkan proyek ke klien, Anda menemukan nama berkas yang salah ketik, logo yang berada di luar folder gambar, dan belum ada cadangan kode sumber.',
    tugas: [
      'Ganti nama `styel.css` menjadi `style.css`.',
      'Pindahkan `logo.png` ke dalam folder `images`.',
      'Salin folder `src` beserta isinya menjadi `backup-src` (folder `src` tetap ada).'
    ],
    fx: {files:{'proyek/index.html':'', 'proyek/styel.css':'body{}', 'proyek/logo.png':'PNG', 'proyek/images/hero.jpg':'JPG', 'proyek/src/app.js':'app', 'proyek/src/utils.js':'utils'}, cwd:'~/proyek'},
    awal: `# TODO 1: perbaiki nama styel.css

# TODO 2: pindahkan logo.png ke folder images

# TODO 3: salin folder src menjadi backup-src
`,
    solusi: `mv styel.css style.css
mv logo.png images
cp -r src backup-src`,
    cek: [
      ['style.css ada dan styel.css tidak ada lagi.', S => S.read('~/proyek/style.css') === 'body{}' && !S.exists('~/proyek/styel.css')],
      ['logo.png berada di dalam images, tidak lagi di luar.', S => S.exists('~/proyek/images/logo.png') && !S.exists('~/proyek/logo.png')],
      ['backup-src berisi app.js dan utils.js, src tetap utuh.', S => S.read('~/proyek/backup-src/app.js') === 'app' && S.exists('~/proyek/backup-src/utils.js') && S.exists('~/proyek/src/app.js')]
    ]
  }
};

const GREP_FX = {files:{
  'proyek/src/app.js':'import { muat } from "./api.js";\n\n// TODO: tampilkan pesan saat keranjang kosong\nmuat();\n',
  'proyek/src/api.js':'export function muat() {\n  // TODO: tangani galat jaringan\n  return fetch("/produk");\n}\n',
  'proyek/src/ui.js':'export const judul = "Toko";\n',
  'proyek/build.log':'Build dimulai\nERROR: gambar hero.jpg tidak ditemukan\nPeringatan: berkas besar\nError: modul lodash tidak ada\nBuild selesai\n'
}, cwd:'~/proyek'};

C['Search in files (grep)'] = {
  teori: [
    '`grep pola berkas` menampilkan setiap baris dalam berkas yang mengandung pola tersebut. Contohnya, `grep "ERROR" server.log` menampilkan semua baris berisi kata ERROR.',
    'Opsi yang paling sering dipakai: `-i` mengabaikan perbedaan huruf besar dan kecil, `-n` menampilkan nomor baris, `-r` mencari di seluruh isi folder secara rekursif, dan `-c` hanya menghitung jumlah baris yang cocok.',
    'Kombinasi `grep -rn "TODO" src` sangat berguna untuk menemukan semua catatan pekerjaan di kode beserta berkas dan nomor barisnya, sehingga dapat langsung dibuka di editor.'
  ],
  poin: [
    '`grep pola berkas` menampilkan baris yang cocok.',
    '`-i` abaikan kapital, `-n` nomor baris, `-r` rekursif.',
    '`grep -rn "TODO" src` menemukan catatan di seluruh kode.'
  ],
  contoh: {
    ket: 'Mencari kata "muat" di satu berkas, lalu di seluruh folder `src`.',
    fx: GREP_FX,
    cmd: `grep muat src/app.js
grep -rn muat src`
  },
  tantangan: {
    judul: 'Daftar pekerjaan sebelum rilis',
    latar: 'Rilis versi baru dijadwalkan besok. Ketua tim meminta daftar semua catatan TODO di folder `src` lengkap dengan nama berkas dan nomor barisnya, serta semua pesan galat dari `build.log`, baik yang ditulis "ERROR" maupun "Error".',
    tugas: [
      'Cari "TODO" di seluruh folder `src` dengan menampilkan nama berkas dan nomor baris.',
      'Cari kata "error" di `build.log` tanpa membedakan huruf besar dan kecil.'
    ],
    fx: GREP_FX,
    awal: `# TODO 1: semua TODO di src, dengan nomor baris

# TODO 2: semua baris error di build.log (abaikan kapital)
`,
    solusi: `grep -rn "TODO" src
grep -i "error" build.log`,
    cek: [
      ['TODO di app.js tampil dengan nomor baris 3.', (S, all) => /src\/app\.js:3:.*TODO/.test(all)],
      ['TODO di api.js tampil dengan nomor baris 2.', (S, all) => /src\/api\.js:2:.*TODO/.test(all)],
      ['Kedua baris galat build tampil (ERROR dan Error).', (S, all) => /ERROR: gambar hero\.jpg/.test(all) && /Error: modul lodash/.test(all)]
    ]
  }
};

const SED_HTML = '<header>TokoLama</header>\n<h1>Selamat datang di TokoLama</h1>\n<p>TokoLama hadir di Bandung. Belanja di TokoLama lebih hemat.</p>\n<footer>© TokoLama</footer>\n';

C['Replace content (sed)'] = {
  teori: [
    '`sed` (stream editor) mengubah teks secara otomatis. Perintah yang paling sering dipakai adalah substitusi: `sed \'s/lama/baru/\' berkas`, yang mengganti kemunculan pertama "lama" menjadi "baru" pada setiap baris.',
    'Tambahkan `g` (global) di akhir, `s/lama/baru/g`, untuk mengganti semua kemunculan dalam satu baris. Tanpa `g`, hanya kemunculan pertama pada tiap baris yang diganti.',
    'Secara bawaan, `sed` hanya menampilkan hasilnya ke layar tanpa mengubah berkas. Opsi `-i` (in-place) menyimpan perubahan langsung ke berkas. Di macOS, bentuknya `sed -i \'\' \'s/lama/baru/g\' berkas`.'
  ],
  poin: [
    '`s/lama/baru/g`: ganti semua kemunculan.',
    'Tanpa `-i`, berkas tidak berubah.',
    'macOS: `sed -i \'\' ...`.'
  ],
  contoh: {
    ket: 'Tanpa `g`, hanya kemunculan pertama per baris yang diganti. Tanpa `-i`, berkas asli tidak berubah.',
    fx: {files:{'proyek/teks.txt':'kucing dan kucing\nkucing\n'}, cwd:'~/proyek', view:false},
    cmd: `sed 's/kucing/kelinci/' teks.txt
sed 's/kucing/kelinci/g' teks.txt
cat teks.txt`
  },
  tantangan: {
    judul: 'Rebranding nama toko',
    latar: 'Perusahaan berganti nama dari "TokoLama" menjadi "TokoKita", dan warna merek berubah dari merah (`#ff0000`) menjadi biru (`#2b6cff`). Mengubah setiap kemunculan secara manual berisiko terlewat, sehingga penggantian dilakukan dengan `sed`.',
    tugas: [
      'Ganti semua "TokoLama" menjadi "TokoKita" langsung di `index.html` (termasuk dua kemunculan pada baris yang sama).',
      'Ganti `#ff0000` menjadi `#2b6cff` langsung di `style.css`.'
    ],
    fx: {files:{'proyek/index.html':SED_HTML, 'proyek/style.css':'header { background: #ff0000; }\na { color: #ff0000; }\n'}, cwd:'~/proyek', view:false, show:['~/proyek/index.html', '~/proyek/style.css']},
    awal: `# TODO 1: ganti semua TokoLama menjadi TokoKita di index.html

# TODO 2: ganti #ff0000 menjadi #2b6cff di style.css
`,
    solusi: `sed -i 's/TokoLama/TokoKita/g' index.html
sed -i 's/#ff0000/#2b6cff/g' style.css`,
    cek: [
      ['index.html tidak lagi memuat "TokoLama".', S => !/TokoLama/.test(S.read('~/proyek/index.html') || 'TokoLama')],
      ['Kelima kemunculan berganti menjadi "TokoKita".', S => ((S.read('~/proyek/index.html') || '').match(/TokoKita/g) || []).length === 5],
      ['style.css memakai #2b6cff dan tidak lagi #ff0000.', S => { const c = S.read('~/proyek/style.css') || ''; return (c.match(/#2b6cff/g) || []).length === 2 && !/#ff0000/.test(c); }]
    ]
  }
};

const PESERTA = 'nama,kota\n' + ['Ani,Bandung', 'Budi,Medan', 'Citra,Bandung', 'Dewi,Surabaya', 'Eko,Bandung', 'Fajar,Medan', 'Gita,Makassar', 'Hana,Bandung', 'Irfan,Surabaya', 'Joko,Medan', 'Kiki,Bandung', 'Lina,Makassar', 'Maya,Bogor', 'Nanda,Surabaya'].join('\n') + '\n';
const ESAI = 'Saya ingin belajar pemrograman web karena ingin membangun usaha digital sendiri.\nSaya sudah menyelesaikan kursus HTML dan CSS dasar.\n';

C['Count values (wc)'] = {
  teori: [
    '`wc` (word count) menghitung isi berkas. Tanpa opsi, `wc berkas` menampilkan tiga angka: jumlah baris, jumlah kata, dan jumlah karakter (byte), diikuti nama berkas.',
    'Opsi `-l` hanya menghitung baris, `-w` hanya menghitung kata, dan `-c` hanya menghitung byte. Untuk berkas data seperti CSV, `wc -l` cepat memberi gambaran jumlah baris data; ingat bahwa baris judul kolom ikut terhitung.',
    '`wc` juga sering menerima masukan dari perintah lain melalui pipe, misalnya `grep "Bandung" data.csv | wc -l` untuk menghitung baris yang mengandung kata Bandung.'
  ],
  poin: [
    '`wc -l` baris, `-w` kata, `-c` byte.',
    'Pada CSV, baris judul ikut terhitung.',
    'Sering dipakai di ujung pipe.'
  ],
  contoh: {
    ket: 'Menghitung baris, kata, dan karakter sebuah berkas.',
    fx: {files:{'pendaftaran/esai.txt':ESAI}, cwd:'~/pendaftaran', view:false},
    cmd: `wc esai.txt
wc -w esai.txt`
  },
  tantangan: {
    judul: 'Rekap pendaftaran beasiswa',
    latar: 'Panitia beasiswa coding perlu tahu jumlah baris di `peserta.csv` untuk memperkirakan jumlah pendaftar, dan harus memastikan esai pendaftar tidak melebihi batas 25 kata.',
    tugas: [
      'Hitung jumlah baris `peserta.csv`.',
      'Hitung jumlah kata `esai.txt`.'
    ],
    fx: {files:{'pendaftaran/peserta.csv':PESERTA, 'pendaftaran/esai.txt':ESAI}, cwd:'~/pendaftaran', view:false},
    awal: `# TODO 1: hitung baris peserta.csv

# TODO 2: hitung kata esai.txt
`,
    solusi: `wc -l peserta.csv
wc -w esai.txt`,
    cek: [
      ['Jumlah baris peserta.csv (15) tampil.', S => ran(S, /peserta/).some(l => (/-\w*l/.test(l.cmd) || !/\s-\w/.test(l.cmd)) && /^\s*15\s.*peserta\.csv$/m.test(l.out))],
      [`Jumlah kata esai.txt (${ESAI.match(/\S+/g).length}) tampil.`, S => ran(S, /esai/).some(l => new RegExp('(^|\\s)' + ESAI.match(/\S+/g).length + '\\s+(\\d+\\s+)?esai\\.txt$', 'm').test(l.out))]
    ]
  }
};

const KOTA = ['Bandung', 'Medan', 'Bandung', 'Surabaya', 'Bandung', 'Medan', 'Makassar', 'Bandung', 'Surabaya', 'Medan', 'Bogor'].join('\n') + '\n';

C['Sort file contents'] = {
  teori: [
    '`sort berkas` mengurutkan baris-baris berkas secara alfabetis dan menampilkan hasilnya tanpa mengubah berkas asli. Opsi `-r` membalik urutan, dan `-n` mengurutkan sebagai angka sehingga 10 berada setelah 9, bukan setelah 1.',
    '`uniq` menghapus baris duplikat yang letaknya berurutan. Karena hanya memeriksa baris yang bersebelahan, `uniq` hampir selalu didahului `sort`. Opsi `uniq -c` menambahkan jumlah kemunculan di depan setiap baris.',
    'Rangkaian `sort berkas | uniq -c | sort -nr` adalah pola klasik untuk menghitung frekuensi: kelompokkan yang sama, hitung, lalu urutkan dari yang terbanyak.'
  ],
  poin: [
    '`sort` alfabetis; `-n` angka; `-r` terbalik.',
    '`uniq` butuh data terurut; `-c` menghitung.',
    'Frekuensi: `sort | uniq -c | sort -nr`.'
  ],
  contoh: {
    ket: 'Mengurutkan angka sebagai teks dan sebagai bilangan.',
    fx: {files:{'data/nilai.txt':'9\n100\n25\n7\n'}, cwd:'~/data', view:false},
    cmd: `sort nilai.txt
sort -n nilai.txt
sort -nr nilai.txt`
  },
  tantangan: {
    judul: 'Kota asal pembeli terbanyak',
    latar: 'Tim pemasaran ingin menentukan kota untuk iklan berikutnya. Berkas `kota.txt` berisi kota asal setiap pembeli bulan ini. Mereka meminta daftar kota yang sudah terurut disimpan ke berkas, serta peringkat kota berdasarkan jumlah pembeli.',
    tugas: [
      'Simpan isi `kota.txt` yang sudah diurutkan secara alfabetis ke `kota-urut.txt`.',
      'Tampilkan jumlah pembeli per kota, diurutkan dari yang terbanyak.'
    ],
    fx: {files:{'data/kota.txt':KOTA}, cwd:'~/data', view:false, show:['~/data/kota-urut.txt']},
    awal: `# TODO 1: urutkan kota.txt dan simpan ke kota-urut.txt

# TODO 2: tampilkan jumlah per kota, terbanyak di atas
`,
    solusi: `sort kota.txt > kota-urut.txt
sort kota.txt | uniq -c | sort -nr`,
    cek: [
      ['kota-urut.txt berisi kota yang terurut alfabetis.', S => (S.read('~/data/kota-urut.txt') || '').trim() === KOTA.trim().split('\n').sort().join('\n')],
      ['Bandung (4 pembeli) berada di urutan teratas peringkat.', (S, all) => { const L = all.split('\n').filter(x => /^\s*\d+ \S/.test(x)); return L.length >= 5 && /^\s*4 Bandung$/.test(L[0]); }],
      ['Medan (3 pembeli) berada di urutan kedua.', (S, all) => { const L = all.split('\n').filter(x => /^\s*\d+ \S/.test(x)); return /^\s*3 Medan$/.test(L[1] || ''); }]
    ]
  }
};

const ACCESS = [
  '10:01 INFO /beranda', '10:02 ERROR /checkout timeout', '10:03 INFO /produk', '10:04 ERROR /login gagal', '10:05 INFO /keranjang',
  '10:06 ERROR /checkout timeout', '10:07 INFO /beranda', '10:08 ERROR /api/stok 500', '10:09 INFO /produk', '10:10 ERROR /checkout timeout',
  '10:11 INFO /beranda', '10:12 ERROR /login gagal', '10:13 ERROR /api/stok 500'
].join('\n') + '\n';

C['Pipes |'] = {
  teori: [
    'Pipe, ditulis dengan karakter `|`, mengalirkan keluaran satu perintah menjadi masukan perintah berikutnya. Dengan pipe, perintah-perintah kecil yang masing-masing melakukan satu tugas dapat dirangkai menjadi alat yang kuat.',
    'Contohnya, `grep ERROR access.log | wc -l` bekerja dalam dua tahap: `grep` menyaring baris yang mengandung ERROR, lalu `wc -l` menghitung baris hasil saringan tersebut. Tidak ada berkas sementara yang perlu dibuat.',
    'Rangkaian pipe dapat diakhiri dengan pengalihan `>` untuk menyimpan hasil akhirnya ke berkas, misalnya `grep ERROR access.log | wc -l > laporan.txt`.'
  ],
  poin: [
    '`|` mengalirkan keluaran ke perintah berikutnya.',
    'Rangkai alat kecil: saring, hitung, urutkan.',
    'Akhiri dengan `>` untuk menyimpan hasil.'
  ],
  contoh: {
    ket: 'Menyaring log lalu menghitung atau memotong hasilnya.',
    fx: {files:{'server/access.log':ACCESS}, cwd:'~/server', view:false},
    cmd: `grep checkout access.log
grep checkout access.log | wc -l
grep INFO access.log | head -n 2`
  },
  tantangan: {
    judul: 'Laporan galat harian',
    latar: 'Setiap pagi, manajer meminta laporan jumlah galat dari `access.log` hari sebelumnya, disimpan sebagai berkas agar dapat dilampirkan ke rapat. Ia juga ingin melihat tiga galat paling akhir.',
    tugas: [
      'Hitung baris yang mengandung "ERROR" dan simpan angkanya ke `laporan.txt`, dalam satu baris perintah.',
      'Tampilkan 3 baris ERROR terakhir dengan menggabungkan `grep` dan `tail`.'
    ],
    fx: {files:{'server/access.log':ACCESS}, cwd:'~/server', view:false, show:['~/server/laporan.txt']},
    awal: `# TODO 1: jumlah baris ERROR -> laporan.txt

# TODO 2: 3 baris ERROR terakhir
`,
    solusi: `grep ERROR access.log | wc -l > laporan.txt
grep ERROR access.log | tail -n 3`,
    cek: [
      ['laporan.txt berisi angka 7.', S => (S.read('~/server/laporan.txt') || '').trim() === '7'],
      ['Tiga galat terakhir tampil.', (S, all) => /10:10 ERROR/.test(all) && /10:12 ERROR/.test(all) && /10:13 ERROR/.test(all)],
      ['Galat yang lebih awal dan baris INFO tidak tampil.', (S, all) => !/10:02 ERROR/.test(all) && !/INFO/.test(all)]
    ]
  }
};
})();
