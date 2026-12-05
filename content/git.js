(() => {
const C = window.CONTENT = window.CONTENT || {};
const ran = (S, re) => S.log.filter(l => l.cmd && re.test(l.cmd));
const remoteTree = (S, b = 'main') => S.remote && S.remote.branches[b] ? S.tree(S.remote.branches[b]) : {};
const clean = S => { const st = S.status(); return !!st && !st.staged.length && !st.unstaged.length && !st.untracked.length; };

const HOME_HTML = '<h1>Toko Kue Bu Sari</h1>\\n<p>Kue rumahan untuk setiap acara.</p>';

// Repository GitHub dengan satu commit, lalu di-clone ke ~/proyek.
const cloned = (name, extra = '') => `@remote budi/${name}
@remote-commit main "Halaman awal" index.html "${HOME_HTML}" style.css "body { font-family: Arial; }"
git clone https://github.com/budi/${name}.git proyek
${extra}`;

C['GitHub Desktop & repo'] = {
  teori: [
    'Repository (repo) adalah folder proyek yang riwayat perubahannya dilacak oleh Git. Informasi pelacakan disimpan di folder tersembunyi `.git`. Repo di komputer disebut repo lokal, sedangkan salinannya di GitHub disebut repo remote.',
    'Ada dua cara memulai. `git init` mengubah folder yang sudah ada menjadi repo baru. `git clone URL` mengunduh repo yang sudah ada di GitHub beserta seluruh riwayatnya, dan secara otomatis mencatat alamat GitHub tersebut sebagai remote bernama `origin`.',
    'GitHub Desktop adalah aplikasi grafis yang menjalankan perintah-perintah Git yang sama: tombol "Add local repository" setara dengan `git init`, "Clone repository" setara dengan `git clone`, dan daftar "Changes" setara dengan `git status`.'
  ],
  poin: [
    'Repo = folder yang dilacak Git (ada `.git`).',
    '`git init` untuk folder baru; `git clone URL` untuk repo yang sudah ada.',
    'GitHub Desktop menjalankan perintah Git yang sama secara grafis.'
  ],
  contoh: {
    ket: 'Mengubah folder menjadi repo, lalu memeriksa statusnya. Panel GitHub Desktop menampilkan informasi yang sama.',
    fx: {files:{'proyek/index.html':'<h1>Halo</h1>\n'}, cwd:'~/proyek', desktop:true, graph:false},
    cmd: `git init
git status`
  },
  tantangan: {
    judul: 'Mulai melacak proyek portofolio',
    latar: 'Anda sudah membuat situs portofolio di folder `proyek`, tetapi belum memakai Git sehingga tidak ada riwayat perubahan. Selain itu, tim toko kue mengundang Anda untuk bergabung dengan repo mereka di GitHub: `https://github.com/budi/toko-kue.git`.',
    tugas: [
      'Jadikan folder `~/proyek` sebuah repository Git.',
      'Clone repo `https://github.com/budi/toko-kue.git` ke folder home (`~`).',
      'Periksa status repo `proyek` untuk melihat berkas yang belum dilacak.'
    ],
    fx: {files:{'proyek/index.html':'<h1>Portofolio Budi</h1>\n', 'proyek/style.css':'body { margin: 0; }\n'}, setup:`@remote budi/toko-kue
@remote-commit main "Halaman awal" index.html "${HOME_HTML}"`, cwd:'~/proyek', view:'~', desktop:true},
    awal: `# Anda berada di ~/proyek

# TODO 1: jadikan folder ini repository Git

# TODO 2: clone repo toko-kue ke folder home (pindah dulu ke ~, lalu kembali)

# TODO 3: periksa status repo proyek
`,
    solusi: `git init
cd ~
git clone https://github.com/budi/toko-kue.git
cd proyek
git status`,
    cek: [
      ['~/proyek sudah menjadi repository (.git ada).', S => S.isDir('~/proyek/.git')],
      ['Repo toko-kue ter-clone ke ~/toko-kue beserta index.html.', S => S.isDir('~/toko-kue/.git') && /Toko Kue/.test(S.read('~/toko-kue/index.html') || '')],
      ['Status repo proyek ditampilkan (berkas belum dilacak).', S => ran(S, /git status/).some(l => /Untracked files/.test(l.out) && /index\.html/.test(l.out))]
    ]
  }
};

C['Commit & push'] = {
  teori: [
    'Menyimpan perubahan ke Git dilakukan dalam dua langkah. `git add berkas` memasukkan perubahan ke staging area, yaitu daftar perubahan yang akan disimpan. `git commit -m "pesan"` menyimpan isi staging area sebagai satu snapshot permanen dalam riwayat.',
    'Pesan commit sebaiknya menjelaskan apa yang berubah dan mengapa, misalnya "Tambah halaman tentang saya", bukan "update" atau "fix". Riwayat dengan pesan yang jelas memudahkan siapa pun menelusuri perubahan di kemudian hari.',
    'Commit hanya tersimpan di komputer sampai dikirim ke GitHub dengan `git push`. Gunakan `git status` sebelum dan sesudah setiap langkah untuk memastikan keadaannya.'
  ],
  poin: [
    '`git add` → staging; `git commit -m` → snapshot.',
    'Pesan commit menjelaskan perubahan.',
    '`git push` mengirim commit ke GitHub.'
  ],
  contoh: {
    ket: 'Perhatikan perubahan pada `git status`, grafik commit lokal, dan grafik di GitHub setelah setiap langkah.',
    fx: {setup:cloned('portofolio', 'echo "<h1>Kontak</h1>" > proyek/kontak.html'), cwd:'~/proyek'},
    cmd: `git status
git add kontak.html
git commit -m "Tambah halaman kontak"
git push`
  },
  tantangan: {
    judul: 'Simpan halaman "Tentang Saya" ke GitHub',
    latar: 'Anda baru menyelesaikan `about.html` dan memperbaiki `style.css` pada situs portofolio. Perubahan itu baru ada di laptop. Bila laptop rusak, pekerjaan akan hilang, sehingga perubahan perlu disimpan ke GitHub.',
    tugas: [
      'Masukkan kedua perubahan ke staging area.',
      'Buat commit dengan pesan yang menjelaskan perubahan (minimal 3 kata).',
      'Kirim commit ke GitHub, sehingga `git status` menyatakan working tree bersih.'
    ],
    fx: {setup:cloned('portofolio', `echo "<h1>Tentang Saya</h1>" > proyek/about.html
echo "body { font-family: Arial; color: #1f2330; }" > proyek/style.css`), cwd:'~/proyek'},
    awal: `git status

# TODO 1: masukkan perubahan ke staging area

# TODO 2: buat commit dengan pesan yang jelas

# TODO 3: kirim ke GitHub
`,
    solusi: `git status
git add .
git commit -m "Tambah halaman tentang saya"
git push`,
    cek: [
      ['about.html dan style.css terbaru ada di GitHub.', S => !!remoteTree(S)['about.html'] && /#1f2330/.test(remoteTree(S)['style.css'] || '')],
      ['Pesan commit minimal 3 kata.', S => { const c = S.remoteCommits('main').filter(x => x.mine); return c.length > 0 && c.every(x => x.msg.trim().split(/\s+/).length >= 3); }],
      ['Tidak ada perubahan yang tertinggal.', S => clean(S)]
    ]
  }
};

const SITE = '<!doctype html><title>Portofolio</title><body style=\\"font-family:Arial;padding:16px\\"><h1>Halo, saya Budi</h1><p>Web developer pemula.</p></body>';

C['Deployment'] = {
  teori: [
    'Deployment adalah proses mempublikasikan situs agar dapat dibuka siapa saja melalui internet. Untuk situs statis (HTML, CSS, dan JavaScript), GitHub Pages dan Netlify dapat menayangkannya langsung dari repository secara gratis.',
    'Pada GitHub Pages, aktifkan melalui Settings › Pages, pilih branch (biasanya `main`) dan foldernya, lalu simpan. Situs akan tayang di alamat `https://nama-pengguna.github.io/nama-repo/`. Setiap kali commit baru di-push ke branch tersebut, situs diperbarui secara otomatis.',
    'GitHub Pages mencari berkas bernama `index.html` sebagai halaman utama. Bila berkas ini tidak ada di branch yang dipilih, alamat situs akan menampilkan halaman 404.'
  ],
  poin: [
    'Settings › Pages › pilih branch `main` › Save.',
    'Halaman utama wajib bernama `index.html`.',
    'Setiap push ke `main` memperbarui situs.'
  ],
  contoh: {
    ket: 'Setelah `index.html` di-push, pratinjau GitHub Pages di panel GitHub menampilkan situsnya.',
    fx: {setup:`@remote budi/portofolio
@remote-commit main "README" README.md "Portofolio"
git clone https://github.com/budi/portofolio.git proyek
echo "${SITE}" > proyek/index.html`, cwd:'~/proyek', pages:true, graph:false},
    cmd: `git add index.html
git commit -m "Tambah halaman utama"
git push`
  },
  tantangan: {
    judul: 'Situs portofolio masih 404',
    latar: 'GitHub Pages sudah diaktifkan untuk branch `main`, tetapi alamat situs menampilkan 404. Ternyata halaman utama diberi nama `home.html`. Sekalian, Anda ingin menambahkan berkas `versi.txt` berisi `1.0` sebagai penanda rilis pertama.',
    tugas: [
      'Ganti nama `home.html` menjadi `index.html`.',
      'Buat berkas `versi.txt` berisi `1.0`.',
      'Commit dan push agar situs tayang di GitHub Pages.'
    ],
    fx: {setup:`@remote budi/portofolio
@remote-commit main "Halaman portofolio" home.html "${SITE}"
git clone https://github.com/budi/portofolio.git proyek`, cwd:'~/proyek', pages:true, graph:false},
    awal: `ls

# TODO 1: ganti nama home.html menjadi index.html

# TODO 2: buat versi.txt berisi 1.0

# TODO 3: commit dan push
`,
    solusi: `ls
mv home.html index.html
echo "1.0" > versi.txt
git add .
git commit -m "Ganti halaman utama menjadi index.html"
git push`,
    cek: [
      ['index.html ada di branch main GitHub (situs tidak lagi 404).', S => /Halo, saya Budi/.test(remoteTree(S)['index.html'] || '')],
      ['home.html tidak lagi ada di GitHub.', S => !('home.html' in remoteTree(S)) && Object.keys(remoteTree(S)).length > 0],
      ['versi.txt berisi 1.0 di GitHub.', S => (remoteTree(S)['versi.txt'] || '').trim() === '1.0']
    ]
  }
};

C['Issues'] = {
  teori: [
    'Issue adalah catatan pekerjaan di GitHub: laporan bug, permintaan fitur, atau pertanyaan. Setiap issue memiliki nomor (misalnya #12), judul, deskripsi, label, dan penanggung jawab, sehingga tim dapat mendiskusikan pekerjaan sebelum mengerjakannya.',
    'Issue dapat dibuat melalui tab Issues di GitHub atau melalui GitHub CLI: `gh issue create --title "..." --body "..."`. Daftar issue yang masih terbuka dilihat dengan `gh issue list`.',
    'Issue dapat ditutup otomatis dengan menuliskan kata kunci seperti `fixes #12` atau `closes #12` pada pesan commit. Ketika commit tersebut masuk ke branch `main` di GitHub, issue #12 tertutup dan terhubung dengan perubahan yang menyelesaikannya.'
  ],
  poin: [
    'Issue = catatan bug/fitur bernomor.',
    '`gh issue create`, `gh issue list`.',
    '`fixes #N` di pesan commit menutup issue saat masuk ke `main`.'
  ],
  contoh: {
    ket: 'Membuat issue dari terminal dan melihat daftarnya. Panel GitHub menampilkan statusnya.',
    fx: {setup:cloned('toko'), cwd:'~/proyek', graph:false},
    cmd: `gh issue create --title "Tambah filter harga" --body "Pembeli ingin menyaring produk berdasarkan harga."
gh issue list`
  },
  tantangan: {
    judul: 'Laporkan fitur baru dan tutup bug lewat commit',
    latar: 'Pemilik toko melaporkan issue #1: tombol keranjang tidak berfungsi di ponsel. Anda sudah memperbaikinya di `keranjang.js`. Selain itu, pemilik toko meminta halaman FAQ, dan permintaan itu perlu dicatat sebagai issue agar tidak terlupa.',
    tugas: [
      'Buat issue baru berjudul "Tambahkan halaman FAQ".',
      'Commit perbaikan `keranjang.js` dengan pesan yang menutup issue #1 secara otomatis, lalu push.',
      'Issue #1 harus tertutup, issue FAQ tetap terbuka.'
    ],
    fx: {setup:`@remote budi/toko
@remote-commit main "Halaman awal" index.html "${HOME_HTML}" keranjang.js "tombol.onclick = tambah;"
@issue "Tombol keranjang tidak berfungsi di ponsel" "Tidak bereaksi saat disentuh."
git clone https://github.com/budi/toko.git proyek
echo "tombol.addEventListener('click', tambah);" > proyek/keranjang.js`, cwd:'~/proyek', graph:false},
    awal: `gh issue list

# TODO 1: buat issue "Tambahkan halaman FAQ"

# TODO 2: commit perbaikan keranjang.js dengan pesan yang menutup #1, lalu push
`,
    solusi: `gh issue list
gh issue create --title "Tambahkan halaman FAQ" --body "Pemilik toko meminta halaman tanya jawab."
git add keranjang.js
git commit -m "Perbaiki tombol keranjang di ponsel, fixes #1"
git push`,
    cek: [
      ['Issue "Tambahkan halaman FAQ" ada dan terbuka.', S => S.issues.some(i => /halaman FAQ/i.test(i.title) && i.open)],
      ['Perbaikan keranjang.js sudah ada di GitHub.', S => /addEventListener/.test(remoteTree(S)['keranjang.js'] || '')],
      ['Issue #1 tertutup melalui commit.', S => { const i = S.issues.find(x => x.n === 1); return i && !i.open && S.remoteCommits('main').some(c => /#1\b/.test(c.msg)); }]
    ]
  }
};

C['Branch'] = {
  teori: [
    'Branch adalah jalur pengembangan terpisah. Commit yang dibuat di sebuah branch tidak memengaruhi branch lain, sehingga fitur baru dapat dikerjakan tanpa mengganggu `main`, yang biasanya berisi versi yang sedang tayang.',
    '`git switch -c nama-branch` membuat branch baru dari posisi saat ini sekaligus berpindah ke sana (bentuk lamanya `git checkout -b nama-branch`). `git switch nama-branch` berpindah ke branch yang sudah ada, dan `git branch` menampilkan daftar branch dengan tanda `*` pada branch aktif.',
    'Ketika berpindah branch, isi folder kerja ikut berubah mengikuti commit terakhir branch tersebut. Gunakan nama branch yang menjelaskan isinya, misalnya `fitur-login` atau `perbaikan-navbar`.'
  ],
  poin: [
    '`git switch -c nama` membuat dan pindah ke branch baru.',
    'Commit di branch tidak mengubah `main`.',
    '`git branch` menampilkan daftar branch.'
  ],
  contoh: {
    ket: 'Grafik commit memperlihatkan jalur `fitur-promo` yang bercabang dari `main`.',
    fx: {setup:cloned('toko'), cwd:'~/proyek'},
    cmd: `git switch -c fitur-promo
echo "<p>Diskon 20%</p>" > promo.html
git add promo.html
git commit -m "Tambah halaman promo"
git branch`
  },
  tantangan: {
    judul: 'Mode gelap tanpa mengganggu situs yang tayang',
    latar: 'Situs toko sedang tayang dari branch `main`. Anda ditugaskan membuat mode gelap yang mungkin memakan waktu beberapa hari. Agar situs yang tayang tidak terpengaruh, pekerjaan ini harus dilakukan di branch terpisah bernama `fitur-dark-mode`.',
    tugas: [
      'Buat dan pindah ke branch `fitur-dark-mode`.',
      'Buat berkas `dark.css` berisi `body { background: #15161c; }`, lalu commit di branch tersebut.',
      'Branch `main` tidak boleh berisi `dark.css`.'
    ],
    fx: {setup:cloned('toko'), cwd:'~/proyek'},
    awal: `git branch

# TODO 1: buat dan pindah ke branch fitur-dark-mode

# TODO 2: buat dark.css lalu commit
`,
    solusi: `git branch
git switch -c fitur-dark-mode
echo "body { background: #15161c; }" > dark.css
git add dark.css
git commit -m "Tambah gaya mode gelap"`,
    cek: [
      ['Branch fitur-dark-mode ada dan sedang aktif.', S => !!S.repo()?.branches['fitur-dark-mode'] && S.repo().head === 'fitur-dark-mode'],
      ['dark.css tersimpan dalam commit di fitur-dark-mode.', S => /#15161c/.test(S.tree(S.repo()?.branches['fitur-dark-mode'])['dark.css'] || '')],
      ['Branch main tidak berisi dark.css.', S => !('dark.css' in S.tree(S.repo()?.branches.main)) && Object.keys(S.tree(S.repo()?.branches.main)).length > 0]
    ]
  }
};

C['Pull request'] = {
  teori: [
    'Pull request (PR) adalah permintaan untuk menggabungkan perubahan dari sebuah branch ke branch lain, biasanya ke `main`. PR menjadi tempat tim meninjau kode, memberi komentar, dan menjalankan pengujian otomatis sebelum perubahan diterima.',
    'Alurnya: kirim branch ke GitHub dengan `git push -u origin nama-branch`, lalu buka PR melalui tombol "Compare & pull request" di GitHub atau dengan `gh pr create --title "..." --body "..."`. Jelaskan apa yang berubah dan cara mengujinya di deskripsi PR.',
    'Setelah disetujui, PR digabungkan (merge) melalui tombol "Merge pull request" atau `gh pr merge`. Perubahan kemudian masuk ke `main`, dan branch fitur dapat dihapus.'
  ],
  poin: [
    'Push branch: `git push -u origin nama-branch`.',
    'Buka PR: `gh pr create` atau tombol di GitHub.',
    'Setelah review: `gh pr merge` memasukkan perubahan ke `main`.'
  ],
  contoh: {
    ket: 'Mengirim branch dan membuka PR. Panel GitHub menampilkan branch baru dan PR yang terbuka.',
    fx: {setup:cloned('toko', `@cd ~/proyek
git switch -c fitur-promo
echo "<p>Diskon 20%</p>" > promo.html
git add .
git commit -m "Tambah halaman promo"`), cwd:'~/proyek'},
    cmd: `git push -u origin fitur-promo
gh pr create --title "Tambah halaman promo" --body "Halaman diskon akhir tahun."`
  },
  tantangan: {
    judul: 'Ajukan halaman testimoni ke tim',
    latar: 'Halaman testimoni pelanggan sudah selesai di branch `fitur-testimoni`, tetapi baru ada di laptop Anda. Aturan tim: setiap perubahan masuk ke `main` melalui pull request. Rekan Anda sudah menyatakan siap meninjau dan menyetujuinya hari ini.',
    tugas: [
      'Kirim branch `fitur-testimoni` ke GitHub.',
      'Buka pull request ke `main` dengan judul yang jelas.',
      'Setelah disetujui, merge pull request tersebut sehingga `testimoni.html` masuk ke `main` di GitHub.'
    ],
    fx: {setup:cloned('toko', `@cd ~/proyek
git switch -c fitur-testimoni
echo "<h2>Kata pelanggan</h2>" > testimoni.html
git add .
git commit -m "Tambah halaman testimoni"`), cwd:'~/proyek'},
    awal: `git branch

# TODO 1: kirim branch fitur-testimoni ke GitHub

# TODO 2: buka pull request

# TODO 3: merge pull request
`,
    solusi: `git branch
git push -u origin fitur-testimoni
gh pr create --title "Tambah halaman testimoni" --body "Menampilkan ulasan pelanggan."
gh pr merge 1`,
    cek: [
      ['Branch fitur-testimoni ada di GitHub.', S => !!S.remote.branches['fitur-testimoni']],
      ['Pull request dari fitur-testimoni dibuat.', S => S.prs.some(p => p.head === 'fitur-testimoni' && p.title.trim().length >= 5)],
      ['PR sudah di-merge dan testimoni.html ada di main GitHub.', S => S.prs.some(p => p.head === 'fitur-testimoni' && p.merged) && !!remoteTree(S)['testimoni.html']]
    ]
  }
};

C['Merge conflicts'] = {
  teori: [
    'Konflik merge terjadi ketika dua branch mengubah baris yang sama pada berkas yang sama, sehingga Git tidak dapat memutuskan versi mana yang benar. Git menghentikan proses merge dan menandai bagian yang bentrok di dalam berkas.',
    'Penandanya terdiri atas tiga baris: `<<<<<<< HEAD` mengawali versi Anda, `=======` memisahkan kedua versi, dan `>>>>>>> nama-branch` mengakhiri versi dari branch lain. Untuk menyelesaikannya, sunting berkas menjadi isi akhir yang benar dan hapus ketiga penanda tersebut.',
    'Setelah berkas rapi, jalankan `git add berkas` untuk menandai konflik selesai, lalu `git commit` untuk menyelesaikan merge. Di VS Code, tersedia tombol "Accept Current", "Accept Incoming", dan "Accept Both" untuk mempercepat proses ini.'
  ],
  poin: [
    'Konflik = baris yang sama diubah di dua tempat.',
    'Sunting isi akhir, hapus `<<<<<<<`, `=======`, `>>>>>>>`.',
    'Lalu `git add` dan `git commit`.'
  ],
  contoh: {
    ket: 'Dua branch mengubah warna yang sama. Panel di kanan menampilkan isi berkas berikut tanda konfliknya.',
    fx: {setup:cloned('toko', `@cd ~/proyek
echo ":root { --utama: #ff3d8b; }" > tema.css
git add .
git commit -m "Tambah tema"
git switch -c warna-ungu
echo ":root { --utama: #7a4dff; }" > tema.css
git commit -am "Warna ungu"
git switch main
echo ":root { --utama: #12a35a; }" > tema.css
git commit -am "Warna hijau"`), cwd:'~/proyek', show:['~/proyek/tema.css']},
    cmd: `git merge warna-ungu
git status`
  },
  tantangan: {
    judul: 'Konflik warna utama dengan rekan tim',
    latar: 'Anda mengubah warna utama situs menjadi ungu dan sudah membuat commit. Ternyata Sari juga mengubah baris yang sama menjadi biru (`#2b6cff`) dan sudah mengirimkannya ke GitHub. Tim memutuskan memakai warna biru milik Sari. Di terminal simulasi ini, tulis ulang isi berkas dengan `echo`.',
    tugas: [
      'Tarik perubahan dari GitHub dan amati konfliknya pada `tema.css`.',
      'Tulis ulang `tema.css` menjadi `:root { --utama: #2b6cff; }` tanpa tanda konflik.',
      'Selesaikan merge dengan `git add` dan `git commit`, lalu push.'
    ],
    fx: {setup:`@remote budi/toko
@remote-commit main "Tambah tema" index.html "${HOME_HTML}" tema.css ":root { --utama: #ff3d8b; }"
git clone https://github.com/budi/toko.git proyek
@remote-commit main "Ganti warna jadi biru" tema.css ":root { --utama: #2b6cff; }"
@cd ~/proyek
echo ":root { --utama: #7a4dff; }" > tema.css
git commit -am "Ganti warna jadi ungu"`, cwd:'~/proyek', show:['~/proyek/tema.css']},
    awal: `# TODO 1: tarik perubahan dari GitHub

# TODO 2: tulis ulang tema.css dengan warna biru

# TODO 3: selesaikan merge, lalu push
`,
    solusi: `git pull
cat tema.css
echo ":root { --utama: #2b6cff; }" > tema.css
git add tema.css
git commit -m "Selesaikan konflik warna utama"
git push`,
    cek: [
      ['Konflik sempat terjadi dan terlihat.', (S, all) => /CONFLICT/.test(all)],
      ['tema.css di GitHub memakai #2b6cff tanpa tanda konflik.', S => { const t = remoteTree(S)['tema.css'] || ''; return /#2b6cff/.test(t) && !/<<<<<<<|=======|>>>>>>>|#7a4dff/.test(t); }],
      ['Riwayat GitHub memuat commit Anda dan commit Sari.', S => { const m = S.remoteCommits('main').map(c => c.msg); return m.includes('Ganti warna jadi ungu') && m.includes('Ganti warna jadi biru'); }]
    ]
  }
};

C['Pulling'] = {
  teori: [
    '`git pull` mengambil commit terbaru dari GitHub dan menggabungkannya ke branch lokal yang aktif. Perintah ini sebenarnya gabungan dua langkah: `git fetch` (mengunduh commit) dan `git merge` (menggabungkannya).',
    'Biasakan menjalankan `git pull` sebelum mulai bekerja, terutama dalam tim. Bila Anda membuat commit di atas versi lama, `git push` akan ditolak dengan pesan "Updates were rejected because the remote contains work that you do not have locally".',
    'Bentuk lengkapnya adalah `git pull origin main`. Bila branch sudah terhubung dengan remote, misalnya hasil `git clone` atau `git push -u`, cukup tulis `git pull`.'
  ],
  poin: [
    '`git pull` = `fetch` + `merge`.',
    'Pull sebelum mulai bekerja.',
    'Push ditolak bila remote memiliki commit yang belum Anda miliki.'
  ],
  contoh: {
    ket: 'Rekan tim sudah menambahkan commit di GitHub. Grafik lokal menyusul setelah `git pull`.',
    fx: {setup:cloned('toko', '@remote-commit main "Tambah halaman menu" menu.html "<h1>Menu</h1>"'), cwd:'~/proyek'},
    cmd: `git status
git pull
ls`
  },
  tantangan: {
    judul: 'Sinkron dulu sebelum menambah tautan',
    latar: 'Kemarin sore Sari menambahkan halaman `kontak.html` dan mengirimnya ke GitHub. Pagi ini Anda diminta menambahkan tautan ke halaman tersebut di `index.html`. Laptop Anda belum memiliki pekerjaan Sari.',
    tugas: [
      'Ambil perubahan terbaru dari GitHub sehingga `kontak.html` ada di laptop Anda.',
      'Tambahkan baris `<a href="kontak.html">Kontak</a>` di akhir `index.html`.',
      'Commit dan push perubahan tersebut.'
    ],
    fx: {setup:cloned('toko', '@remote-commit main "Tambah halaman kontak" kontak.html "<h1>Hubungi kami</h1>"'), cwd:'~/proyek'},
    awal: `# TODO 1: ambil perubahan terbaru

# TODO 2: tambahkan tautan kontak di akhir index.html

# TODO 3: commit dan push
`,
    solusi: `git pull
echo '<a href="kontak.html">Kontak</a>' >> index.html
git add index.html
git commit -m "Tambah tautan ke halaman kontak"
git push`,
    cek: [
      ['kontak.html dari Sari sudah ada di laptop.', S => S.exists('~/proyek/kontak.html')],
      ['index.html di GitHub memuat tautan ke kontak.html dan isi lamanya.', S => { const t = remoteTree(S)['index.html'] || ''; return /href="kontak\.html"/.test(t) && /Toko Kue Bu Sari/.test(t); }],
      ['kontak.html tetap ada di GitHub.', S => !!remoteTree(S)['kontak.html']]
    ]
  }
};

C['SSH/GPG keys'] = {
  teori: [
    'SSH key adalah sepasang kunci untuk membuktikan identitas ke GitHub tanpa mengetik kata sandi. Kunci privat (misalnya `~/.ssh/id_ed25519`) tetap disimpan di komputer dan tidak boleh dibagikan, sedangkan kunci publik (`id_ed25519.pub`) didaftarkan di GitHub.',
    'Pasangan kunci dibuat dengan `ssh-keygen -t ed25519 -C "email@anda.com"`. Kunci publik kemudian ditambahkan melalui Settings › SSH and GPG keys di GitHub, atau dengan `gh ssh-key add ~/.ssh/id_ed25519.pub`. Koneksi diuji dengan `ssh -T git@github.com`.',
    'Setelah itu, repo dapat di-clone dengan alamat SSH, misalnya `git@github.com:budi/toko.git`. GPG key memiliki fungsi berbeda: menandatangani commit agar GitHub menampilkan label "Verified" sebagai bukti bahwa commit benar-benar dibuat oleh Anda.'
  ],
  poin: [
    'Kunci privat tetap di komputer; kunci publik (`.pub`) ke GitHub.',
    '`ssh-keygen -t ed25519 -C "email"`, lalu `gh ssh-key add`.',
    'GPG key untuk label "Verified" pada commit.'
  ],
  contoh: {
    ket: 'Tanpa kunci yang terdaftar, koneksi SSH ke GitHub ditolak.',
    fx: {setup:'@remote budi/toko', view:'~'},
    cmd: `ssh -T git@github.com
ssh-keygen -t ed25519 -C "budi@example.com"
cat ~/.ssh/id_ed25519.pub`
  },
  tantangan: {
    judul: 'Clone dengan SSH di laptop baru',
    latar: 'Anda baru menerima laptop kantor. Perusahaan mewajibkan akses repo melalui SSH, tetapi `git clone git@github.com:budi/toko.git` ditolak dengan pesan "Permission denied (publickey)" karena laptop ini belum memiliki kunci yang terdaftar di GitHub.',
    tugas: [
      'Buat pasangan kunci SSH jenis ed25519.',
      'Daftarkan kunci publiknya ke GitHub (bukan kunci privat).',
      'Uji koneksi, lalu clone `git@github.com:budi/toko.git` ke folder home.'
    ],
    fx: {setup:`@remote budi/toko
@remote-commit main "Halaman awal" index.html "${HOME_HTML}"`, view:'~', repo:'~/toko'},
    awal: `git clone git@github.com:budi/toko.git

# TODO 1: buat kunci SSH ed25519

# TODO 2: daftarkan kunci publik ke GitHub

# TODO 3: uji koneksi lalu clone ulang
`,
    solusi: `git clone git@github.com:budi/toko.git
ssh-keygen -t ed25519 -C "budi@example.com"
gh ssh-key add ~/.ssh/id_ed25519.pub
ssh -T git@github.com
git clone git@github.com:budi/toko.git`,
    cek: [
      ['Pasangan kunci ed25519 ada di ~/.ssh.', S => S.exists('~/.ssh/id_ed25519') && S.exists('~/.ssh/id_ed25519.pub')],
      ['Kunci publik terdaftar dan koneksi SSH berhasil diuji.', (S, all) => S.sshOK && /successfully authenticated/.test(all)],
      ['Repo toko ter-clone melalui SSH.', S => S.isDir('~/toko/.git') && S.exists('~/toko/index.html')]
    ]
  }
};

C['Frequent contributions'] = {
  teori: [
    'Grafik kontribusi di profil GitHub menampilkan aktivitas harian dalam bentuk kotak-kotak hijau. Semakin gelap warnanya, semakin banyak kontribusi pada hari tersebut. Commit dihitung bila di-push ke branch utama (atau `gh-pages`) dan memakai email yang terdaftar di akun.',
    'Bagi perekrut, grafik ini menunjukkan konsistensi. Kebiasaan yang baik adalah membuat commit kecil dan bermakna secara rutin: satu commit untuk satu perubahan logis, seperti "Tambah navbar" atau "Perbaiki salah ketik di beranda", bukan satu commit besar berisi pekerjaan seminggu.',
    'Commit kecil juga lebih mudah ditinjau, lebih mudah dicari ketika terjadi masalah, dan lebih aman dibatalkan bila perlu. Hindari commit kosong atau tidak bermakna hanya untuk membuat grafik terlihat penuh.'
  ],
  poin: [
    'Satu commit = satu perubahan logis.',
    'Rutin dan bermakna lebih baik daripada besar dan jarang.',
    'Kontribusi terhitung setelah di-push ke branch utama.'
  ],
  contoh: {
    ket: 'Dua commit yang di-push mengisi kotak hari ini pada grafik kontribusi.',
    fx: {setup:cloned('portofolio', 'echo "<nav>Menu</nav>" > proyek/nav.html\necho "<footer>2026</footer>" > proyek/footer.html'), cwd:'~/proyek', contrib:true, graph:false},
    cmd: `git add nav.html
git commit -m "Tambah navbar"
git add footer.html
git commit -m "Tambah footer"
git push`
  },
  tantangan: {
    judul: 'Tiga perubahan, tiga commit',
    latar: 'Hari ini Anda membuat navbar dan footer untuk portofolio, dan masih ada salah ketik "datnag" di `index.html`. Mentor menyarankan agar setiap perubahan disimpan sebagai commit tersendiri, sehingga riwayatnya rapi dan grafik kontribusi mencerminkan pekerjaan nyata.',
    tugas: [
      'Perbaiki salah ketik "datnag" menjadi "datang" di `index.html` (gunakan `sed -i`).',
      'Buat tiga commit terpisah: satu untuk `nav.html`, satu untuk `footer.html`, dan satu untuk perbaikan `index.html`.',
      'Push semuanya ke GitHub.'
    ],
    fx: {setup:`@remote budi/portofolio
@remote-commit main "Halaman awal" index.html "<h1>Selamat datnag di portofolio saya</h1>"
git clone https://github.com/budi/portofolio.git proyek
echo "<nav>Beranda | Proyek | Kontak</nav>" > proyek/nav.html
echo "<footer>© 2026 Budi</footer>" > proyek/footer.html`, cwd:'~/proyek', contrib:true},
    awal: `git status

# TODO 1: perbaiki salah ketik di index.html

# TODO 2: tiga commit terpisah (nav.html, footer.html, index.html)

# TODO 3: push
`,
    solusi: `git status
sed -i 's/datnag/datang/' index.html
git add nav.html
git commit -m "Tambah navbar"
git add footer.html
git commit -m "Tambah footer"
git add index.html
git commit -m "Perbaiki salah ketik di beranda"
git push`,
    cek: [
      ['Salah ketik sudah diperbaiki di GitHub.', S => /Selamat datang/.test(remoteTree(S)['index.html'] || '')],
      ['Minimal tiga commit Anda masuk ke GitHub hari ini.', S => S.remoteCommits('main').filter(c => c.mine).length >= 3],
      ['Setiap commit hanya mengubah satu berkas.', S => { const c = S.remoteCommits('main').filter(x => x.mine); return c.length >= 3 && c.every(x => { const p = S.tree(x.parents[0]); const k = new Set([...Object.keys(p), ...Object.keys(x.tree)]); return [...k].filter(f => p[f] !== x.tree[f]).length === 1; }); }]
    ]
  }
};
})();
