(() => {
const M = window.MUDAH = window.MUDAH || {};
// Langkah terminal: dari = baris TODO, jadi = baris TODO + perintah baru.
const tambah = (todo, cmd) => ({dari:todo, jadi:todo + '\n' + cmd});
const remoteTree = (S, b = 'main') => S.remote && S.remote.branches[b] ? S.tree(S.remote.branches[b]) : {};
const clean = S => { const st = S.status(); return !!st && !st.staged.length && !st.unstaged.length && !st.untracked.length; };
const berkasDiubah = (S, c) => { const p = S.tree(c.parents[0]); const k = new Set([...Object.keys(p), ...Object.keys(c.tree)]); return [...k].filter(f => p[f] !== c.tree[f]); };
const commitBerkas = f => S => S.myCommits().some(c => { const d = berkasDiubah(S, c); return d.length === 1 && d[0] === f; });

// ======================= CLI =======================
M['Demystifying the command line'] = {
  intinya: 'Terminal adalah tempat Anda "mengobrol" dengan komputer lewat teks: ketik perintah, tekan Enter, komputer menjawab. Mulailah dengan perintah yang hanya bertanya, misalnya "siapa saya?" (`whoami`) dan "saya di mana?" (`pwd`).',
  langkah: [
    {t:'Di bawah TODO 1, ketik `whoami` (siapa saya?).', ...tambah('# TODO 1: tampilkan nama pengguna', 'whoami')},
    {t:'Di bawah TODO 2, ketik `pwd` (print working directory: saya sedang di folder mana?).', ...tambah('# TODO 2: tampilkan folder aktif', 'pwd')},
    {t:'Di bawah TODO 3, ketik `date` untuk melihat tanggal dan jam.', ...tambah('# TODO 3: tampilkan tanggal dan waktu', 'date')},
    {t:'Di bawah TODO 4, cetak teks dengan `echo "Terminal siap digunakan"`.', ...tambah('# TODO 4: cetak "Terminal siap digunakan"', 'echo "Terminal siap digunakan"')}
  ]
};

M['Inspect the file tree'] = {
  intinya: '`ls` menampilkan isi folder. Tambahan huruf setelah tanda minus mengubah caranya: `-a` (all) ikut menampilkan berkas tersembunyi yang namanya diawali titik, dan `-l` (long) menampilkan detail seperti ukuran. `tree` menggambar isi folder bertingkat seperti pohon.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `ls -a`. Berkas tersembunyi `.env` ikut tampil.', ...tambah('# TODO 1: tampilkan semua isi folder, termasuk berkas tersembunyi', 'ls -a')},
    {t:'Di bawah TODO 2, ketik `ls -l` untuk melihat detail dan ukuran setiap berkas.', ...tambah('# TODO 2: tampilkan detail berkas dalam format panjang', 'ls -l')},
    {t:'Di bawah TODO 3, ketik `tree`.', ...tambah('# TODO 3: tampilkan struktur folder bertingkat', 'tree')}
  ]
};

M['Rules of navigation'] = {
  intinya: '`cd` artinya "pindah ke folder". `~` adalah folder rumah Anda, dan `..` artinya "naik satu tingkat" ke folder induk. Jadi `cd ../..` naik dua tingkat.',
  langkah: [
    {t:'Di bawah TODO 1, pindah folder: `cd ~/proyek/web/src/css`.', ...tambah('# TODO 1: pindah ke ~/proyek/web/src/css lalu tampilkan jalurnya', 'cd ~/proyek/web/src/css')},
    {t:'Di baris berikutnya, buktikan posisinya dengan `pwd`.', dari:'cd ~/proyek/web/src/css', jadi:'cd ~/proyek/web/src/css\npwd'},
    {t:'Di bawah TODO 2, naik dua tingkat: `cd ../..` (dari css ke src, lalu dari src ke web).', ...tambah('# TODO 2: naik dua tingkat ke folder web lalu tampilkan isinya', 'cd ../..')},
    {t:'Tampilkan isi folder web dengan `ls`.', dari:'cd ../..', jadi:'cd ../..\nls'}
  ]
};

M['Create & delete files'] = {
  intinya: '`touch nama` membuat berkas kosong, dan `rm nama` menghapus berkas. Keduanya bisa menerima beberapa nama sekaligus. Hati-hati: `rm` tidak memindahkan ke tempat sampah, berkasnya langsung hilang.',
  langkah: [
    {t:'Di bawah TODO 1, buat satu berkas dulu: `touch index.html`.', ...tambah('# TODO 1: buat index.html, style.css, dan script.js', 'touch index.html')},
    {t:'Tambahkan dua nama lagi di perintah yang sama: `touch index.html style.css script.js`.', dari:'touch index.html', jadi:'touch index.html style.css script.js'},
    {t:'Di bawah TODO 2, hapus dua berkas lama: `rm draft-lama.txt coba.html`. Jangan sentuh `logo.svg`.', ...tambah('# TODO 2: hapus draft-lama.txt dan coba.html', 'rm draft-lama.txt coba.html')}
  ]
};

M['Create & delete directories'] = {
  intinya: '`mkdir` membuat folder; dengan `-p` sekaligus membuat folder induknya bila belum ada. `rmdir` hanya bisa menghapus folder KOSONG, sedangkan `rm -r` menghapus folder beserta seluruh isinya.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `mkdir -p assets/images assets/fonts`. Opsi `-p` membuat folder `assets` sekalian.', ...tambah('# TODO 1: buat assets/images dan assets/fonts', 'mkdir -p assets/images assets/fonts')},
    {t:'Di bawah TODO 2, hapus folder kosong: `rmdir tmp`.', ...tambah('# TODO 2: hapus folder kosong tmp', 'rmdir tmp')},
    {t:'Di bawah TODO 3, `rmdir` akan menolak karena folder `build-lama` berisi. Pakai `rm -r build-lama`.', ...tambah('# TODO 3: hapus folder build-lama beserta isinya', 'rm -r build-lama')}
  ]
};

M['Write to files'] = {
  intinya: '`echo "teks" > berkas` menulis teks ke berkas dan MENIMPA isi lamanya. `>>` menambahkan teks di akhir berkas tanpa menghapus isi lama. Ingat: satu panah menimpa, dua panah menambah.',
  langkah: [
    {t:'Di bawah TODO 1, tulis baris pertama: `echo "# Toko Kue Bu Sari" > README.md`.', ...tambah('# TODO 1: tulis dua baris ke README.md', 'echo "# Toko Kue Bu Sari" > README.md')},
    {t:'Tambahkan baris kedua dengan DUA panah agar baris pertama tidak tertimpa: `echo "Situs pemesanan kue rumahan." >> README.md`.', dari:'echo "# Toko Kue Bu Sari" > README.md', jadi:'echo "# Toko Kue Bu Sari" > README.md\necho "Situs pemesanan kue rumahan." >> README.md'},
    {t:'Di bawah TODO 2, tambahkan catatan rilis: `echo "v1.2: tambah halaman kontak" >> rilis.txt`.', ...tambah('# TODO 2: tambahkan baris baru di akhir rilis.txt', 'echo "v1.2: tambah halaman kontak" >> rilis.txt')}
  ]
};

M['Read from files'] = {
  intinya: '`cat` menampilkan seluruh isi berkas. Untuk berkas panjang seperti log, `head -n 3` menampilkan 3 baris pertama dan `tail -n 5` menampilkan 5 baris terakhir.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `head -n 3 server.log`.', ...tambah('# TODO 1: 3 baris pertama server.log', 'head -n 3 server.log')},
    {t:'Di bawah TODO 2, ketik `tail -n 5 server.log`.', ...tambah('# TODO 2: 5 baris terakhir server.log', 'tail -n 5 server.log')},
    {t:'Di bawah TODO 3, ketik `cat config.txt`.', ...tambah('# TODO 3: seluruh isi config.txt', 'cat config.txt')}
  ]
};

M['Options (flags)'] = {
  intinya: 'Opsi (flag) adalah "pengaturan tambahan" untuk sebuah perintah, ditulis dengan tanda minus. `--help` menampilkan daftar opsi yang tersedia. Beberapa opsi satu huruf bisa digabung: `-l -a` sama dengan `-la`.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `sort --help`.', ...tambah('# TODO 1: tampilkan bantuan perintah sort', 'sort --help')},
    {t:'Di bawah TODO 2, ketik `ls -l foto` (format panjang). Berkas `.thumbs` belum tampil.', ...tambah('# TODO 2: satu perintah ls: format panjang + berkas tersembunyi di folder foto', 'ls -l foto')},
    {t:'Gabungkan opsi `a` ke dalamnya: `ls -la foto`.', dari:'ls -l foto', jadi:'ls -la foto'}
  ]
};

M['Find files & directories'] = {
  intinya: '`find` menelusuri folder beserta semua subfoldernya. `find . -name "*.css"` artinya "mulai dari sini (`.`), cari yang namanya berakhiran .css". Tambahkan `-type d` untuk mencari folder saja.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `find . -name "*.css"`. Tanda kutip penting agar `*` dibaca oleh find.', ...tambah('# TODO 1: cari semua berkas .css', 'find . -name "*.css"')},
    {t:'Di bawah TODO 2, cari folder saja: `find . -type d -name images`.', ...tambah('# TODO 2: cari semua folder bernama images', 'find . -type d -name images')}
  ]
};

M['Kill a process'] = {
  intinya: 'Setiap program yang berjalan adalah proses dengan nomor unik (PID). `ps aux` menampilkan semua proses; saring dengan `| grep node`. Setelah PID diketahui, `kill PID` menghentikannya.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `ps aux | grep node`. Catat angka PID-nya (kolom kedua).', ...tambah('# TODO 1: temukan PID proses node', 'ps aux | grep node')},
    {t:'Di bawah TODO 2, hentikan proses itu: `kill 4821`.', ...tambah('# TODO 2: hentikan proses tersebut', 'kill 4821')}
  ]
};

M['Rename, move & copy'] = {
  intinya: '`mv` punya dua guna: mengganti nama (`mv lama baru`) dan memindahkan (`mv berkas folder`). `cp` menyalin; untuk menyalin folder beserta isinya tambahkan `-r`.',
  langkah: [
    {t:'Di bawah TODO 1, ganti nama: `mv styel.css style.css`.', ...tambah('# TODO 1: perbaiki nama styel.css', 'mv styel.css style.css')},
    {t:'Di bawah TODO 2, pindahkan: `mv logo.png images`.', ...tambah('# TODO 2: pindahkan logo.png ke folder images', 'mv logo.png images')},
    {t:'Di bawah TODO 3, salin folder beserta isinya: `cp -r src backup-src`.', ...tambah('# TODO 3: salin folder src menjadi backup-src', 'cp -r src backup-src')}
  ]
};

M['Search in files (grep)'] = {
  intinya: '`grep kata berkas` menampilkan baris yang mengandung kata itu. Opsi yang sering dipakai: `-r` mencari di seluruh isi folder, `-n` menampilkan nomor baris, dan `-i` mengabaikan huruf besar/kecil.',
  langkah: [
    {t:'Di bawah TODO 1, cari di seluruh folder: `grep -r "TODO" src`.', ...tambah('# TODO 1: semua TODO di src, dengan nomor baris', 'grep -r "TODO" src')},
    {t:'Tambahkan nomor baris: ubah menjadi `grep -rn "TODO" src`.', dari:'grep -r "TODO" src', jadi:'grep -rn "TODO" src'},
    {t:'Di bawah TODO 2, ketik `grep -i "error" build.log` agar "ERROR" dan "Error" ikut tertangkap.', ...tambah('# TODO 2: semua baris error di build.log (abaikan kapital)', 'grep -i "error" build.log')}
  ]
};

M['Replace content (sed)'] = {
  intinya: '`sed -i \'s/lama/baru/g\' berkas` adalah fitur "cari dan ganti" di terminal. `s` artinya substitute (ganti), `g` artinya semua kemunculan dalam satu baris, dan `-i` menyimpan hasilnya langsung ke berkas.',
  langkah: [
    {t:'Di bawah TODO 1, coba tanpa `g` dulu: `sed -i \'s/TokoLama/TokoKita/\' index.html`. Baris yang memuat dua "TokoLama" baru berganti satu.', ...tambah('# TODO 1: ganti semua TokoLama menjadi TokoKita di index.html', "sed -i 's/TokoLama/TokoKita/' index.html")},
    {t:'Tambahkan `g` di ujung pola: `\'s/TokoLama/TokoKita/g\'`. Sekarang semua kemunculan berganti.', dari:"sed -i 's/TokoLama/TokoKita/' index.html", jadi:"sed -i 's/TokoLama/TokoKita/g' index.html"},
    {t:'Di bawah TODO 2, ganti warnanya: `sed -i \'s/#ff0000/#2b6cff/g\' style.css`.', ...tambah('# TODO 2: ganti #ff0000 menjadi #2b6cff di style.css', "sed -i 's/#ff0000/#2b6cff/g' style.css")}
  ]
};

M['Count values (wc)'] = {
  intinya: '`wc` (word count) menghitung isi berkas. `wc -l` menghitung baris, `wc -w` menghitung kata.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `wc -l peserta.csv`.', ...tambah('# TODO 1: hitung baris peserta.csv', 'wc -l peserta.csv')},
    {t:'Di bawah TODO 2, ketik `wc -w esai.txt`.', ...tambah('# TODO 2: hitung kata esai.txt', 'wc -w esai.txt')}
  ]
};

M['Sort file contents'] = {
  intinya: '`sort` mengurutkan baris. `uniq -c` menggabungkan baris kembar yang BERDAMPINGAN sambil menghitungnya, jadi harus diurutkan dulu. `sort -nr` mengurutkan angka (`n`) dari yang terbesar (`r`, reverse).',
  langkah: [
    {t:'Di bawah TODO 1, ketik `sort kota.txt > kota-urut.txt`.', ...tambah('# TODO 1: urutkan kota.txt dan simpan ke kota-urut.txt', 'sort kota.txt > kota-urut.txt')},
    {t:'Di bawah TODO 2, hitung per kota: `sort kota.txt | uniq -c`.', ...tambah('# TODO 2: tampilkan jumlah per kota, terbanyak di atas', 'sort kota.txt | uniq -c')},
    {t:'Urutkan hasil hitungannya dari yang terbanyak: tambahkan `| sort -nr` di ujungnya.', dari:'sort kota.txt | uniq -c', jadi:'sort kota.txt | uniq -c | sort -nr'}
  ]
};

// ======================= Git & GitHub =======================
M['GitHub Desktop & repo'] = {
  intinya: 'Repository (repo) adalah folder proyek yang riwayat perubahannya dicatat Git. `git init` menjadikan folder biasa sebuah repo, `git clone` menyalin repo dari GitHub ke komputer, dan `git status` menunjukkan apa saja yang berubah.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `git init`.', ...tambah('# TODO 1: jadikan folder ini repository Git', 'git init')},
    {t:'Di bawah TODO 2, pindah ke folder rumah dan clone: `cd ~` lalu `git clone https://github.com/budi/toko-kue.git`.', ...tambah('# TODO 2: clone repo toko-kue ke folder home (pindah dulu ke ~, lalu kembali)', 'cd ~\ngit clone https://github.com/budi/toko-kue.git')},
    {t:'Di bawah TODO 3, kembali ke proyek lalu periksa: `cd proyek` dan `git status`.', ...tambah('# TODO 3: periksa status repo proyek', 'cd proyek\ngit status')}
  ]
};

M['Commit & push'] = {
  intinya: 'Menyimpan ke GitHub ada tiga tahap: `git add` (masukkan ke kardus/staging), `git commit -m "pesan"` (segel kardus dan beri label), lalu `git push` (kirim kardus ke GitHub).',
  langkah: [
    {t:'Di bawah TODO 1, ketik `git add .` (titik artinya semua perubahan di folder ini).', ...tambah('# TODO 1: masukkan perubahan ke staging area', 'git add .')},
    {t:'Di bawah TODO 2, segel dengan pesan yang jelas, minimal 3 kata: `git commit -m "Tambah halaman tentang saya"`.', ...tambah('# TODO 2: buat commit dengan pesan yang jelas', 'git commit -m "Tambah halaman tentang saya"'),
     cek:S => { const c = S.myCommits()[0]; if (!c) return {ok:false, why:'Belum ada commit baru. Tulis `git commit -m "pesan"` setelah `git add`.'}; return {ok:c.msg.trim().split(/\s+/).length >= 3 && !S.status().staged.length, why:'Pesan commit minimal 3 kata, dan semua perubahan harus sudah ikut ter-commit.'}; }},
    {t:'Di bawah TODO 3, kirim ke GitHub: `git push`.', ...tambah('# TODO 3: kirim ke GitHub', 'git push'),
     cek:S => ({ok:!!remoteTree(S)['about.html'] && /#1f2330/.test(remoteTree(S)['style.css'] || '') && clean(S), why:'about.html dan style.css terbaru belum ada di GitHub. Pastikan `git push` dijalankan setelah commit.'})}
  ]
};

M['Deployment'] = {
  intinya: 'GitHub Pages menayangkan isi repo sebagai situs, dan halaman pertama yang dicari selalu bernama `index.html`. Setiap kali Anda push ke `main`, situsnya ikut diperbarui.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `mv home.html index.html`.', ...tambah('# TODO 1: ganti nama home.html menjadi index.html', 'mv home.html index.html')},
    {t:'Di bawah TODO 2, ketik `echo "1.0" > versi.txt`.', ...tambah('# TODO 2: buat versi.txt berisi 1.0', 'echo "1.0" > versi.txt')},
    {t:'Di bawah TODO 3, masukkan semua perubahan: `git add .`.', ...tambah('# TODO 3: commit dan push', 'git add .')},
    {t:'Commit dengan pesan, misalnya `git commit -m "Ganti halaman utama menjadi index.html"`.', dari:'git add .', jadi:'git add .\ngit commit -m "Ganti halaman utama menjadi index.html"',
     cek:S => ({ok:S.myCommits().length > 0 && !!S.headTree()['index.html'] && !S.headTree()['home.html'], why:'Belum ada commit yang memuat index.html (dan menghapus home.html).'})},
    {t:'Kirim: `git push`. Situsnya tidak lagi 404.', dari:'git commit -m "Ganti halaman utama menjadi index.html"', jadi:'git commit -m "Ganti halaman utama menjadi index.html"\ngit push',
     cek:S => ({ok:/Halo, saya Budi/.test(remoteTree(S)['index.html'] || '') && !('home.html' in remoteTree(S)) && (remoteTree(S)['versi.txt'] || '').trim() === '1.0', why:'GitHub belum menerima index.html dan versi.txt. Pastikan `git push` dijalankan setelah commit.'})}
  ]
};

M['Issues'] = {
  intinya: 'Issue adalah "tiket" di GitHub untuk mencatat bug atau ide. Bila pesan commit memuat kata kunci seperti `fixes #1`, issue nomor 1 tertutup otomatis begitu commit itu sampai di GitHub.',
  langkah: [
    {t:'Di bawah TODO 1, buat issue: `gh issue create --title "Tambahkan halaman FAQ" --body "Pemilik toko meminta halaman tanya jawab."`.', ...tambah('# TODO 1: buat issue "Tambahkan halaman FAQ"', 'gh issue create --title "Tambahkan halaman FAQ" --body "Pemilik toko meminta halaman tanya jawab."'),
     cek:S => ({ok:S.issues.some(i => /halaman FAQ/i.test(i.title) && i.open), why:'Belum ada issue terbuka berjudul "Tambahkan halaman FAQ".'})},
    {t:'Di bawah TODO 2, masukkan perbaikan ke staging: `git add keranjang.js`.', ...tambah('# TODO 2: commit perbaikan keranjang.js dengan pesan yang menutup #1, lalu push', 'git add keranjang.js')},
    {t:'Commit dengan kata kunci penutup: `git commit -m "Perbaiki tombol keranjang di ponsel, fixes #1"`.', dari:'git add keranjang.js', jadi:'git add keranjang.js\ngit commit -m "Perbaiki tombol keranjang di ponsel, fixes #1"',
     cek:S => ({ok:S.myCommits().some(c => /\b(fix(es|ed)?|close[sd]?|resolve[sd]?)\s+#1\b/i.test(c.msg)), why:'Pesan commit belum memuat kata kunci penutup seperti `fixes #1`.'})},
    {t:'Kirim: `git push`. Issue #1 tertutup otomatis.', dari:'git commit -m "Perbaiki tombol keranjang di ponsel, fixes #1"', jadi:'git commit -m "Perbaiki tombol keranjang di ponsel, fixes #1"\ngit push',
     cek:S => { const i = S.issues.find(x => x.n === 1); return {ok:!!i && !i.open && /addEventListener/.test(remoteTree(S)['keranjang.js'] || ''), why:'Issue #1 belum tertutup. Commit dengan `fixes #1` harus sudah di-push ke GitHub.'}; }}
  ]
};

M['Branch'] = {
  intinya: 'Branch adalah "jalur percobaan" yang terpisah dari `main`. Anda bisa membuat fitur baru di branch sendiri tanpa mengganggu situs yang sedang tayang; perubahan baru masuk ke `main` bila sudah digabung.',
  langkah: [
    {t:'Di bawah TODO 1, buat dan langsung pindah ke branch baru: `git switch -c fitur-dark-mode`.', ...tambah('# TODO 1: buat dan pindah ke branch fitur-dark-mode', 'git switch -c fitur-dark-mode'),
     cek:S => ({ok:!!S.repo()?.branches['fitur-dark-mode'] && S.repo().head === 'fitur-dark-mode', why:'Branch `fitur-dark-mode` belum dibuat atau belum aktif.'})},
    {t:'Di bawah TODO 2, buat berkasnya: `echo "body { background: #15161c; }" > dark.css`.', ...tambah('# TODO 2: buat dark.css lalu commit', 'echo "body { background: #15161c; }" > dark.css')},
    {t:'Simpan di branch ini: `git add dark.css` lalu `git commit -m "Tambah gaya mode gelap"`.', dari:'echo "body { background: #15161c; }" > dark.css', jadi:'echo "body { background: #15161c; }" > dark.css\ngit add dark.css\ngit commit -m "Tambah gaya mode gelap"',
     cek:S => { const R = S.repo(); return {ok:!!R && /#15161c/.test(S.tree(R.branches['fitur-dark-mode'])['dark.css'] || '') && !('dark.css' in S.tree(R.branches.main)), why:'dark.css belum tersimpan dalam commit di branch fitur-dark-mode (atau malah masuk ke main).'}; }}
  ]
};

M['Pull request'] = {
  intinya: 'Pull request (PR) adalah permintaan "tolong gabungkan branch saya ke main". Alurnya: push branch ke GitHub, buka PR agar tim bisa meninjau, lalu merge bila sudah disetujui.',
  langkah: [
    {t:'Di bawah TODO 1, kirim branch-nya: `git push -u origin fitur-testimoni`.', ...tambah('# TODO 1: kirim branch fitur-testimoni ke GitHub', 'git push -u origin fitur-testimoni'),
     cek:S => ({ok:!!S.remote?.branches['fitur-testimoni'], why:'Branch fitur-testimoni belum ada di GitHub.'})},
    {t:'Di bawah TODO 2, buka PR: `gh pr create --title "Tambah halaman testimoni" --body "Menampilkan ulasan pelanggan."`.', ...tambah('# TODO 2: buka pull request', 'gh pr create --title "Tambah halaman testimoni" --body "Menampilkan ulasan pelanggan."'),
     cek:S => ({ok:S.prs.some(p => p.head === 'fitur-testimoni' && p.title.trim().length >= 5), why:'Pull request dari fitur-testimoni belum dibuat (judulnya minimal 5 karakter).'})},
    {t:'Di bawah TODO 3, gabungkan PR nomor 1: `gh pr merge 1`.', ...tambah('# TODO 3: merge pull request', 'gh pr merge 1'),
     cek:S => ({ok:S.prs.some(p => p.head === 'fitur-testimoni' && p.merged) && !!remoteTree(S)['testimoni.html'], why:'PR belum di-merge, sehingga testimoni.html belum ada di main GitHub.'})}
  ]
};

M['Merge conflicts'] = {
  intinya: 'Konflik terjadi bila Anda dan rekan mengubah baris yang sama. Git tidak menebak: ia menandai kedua versi dengan `<<<<<<<`, `=======`, dan `>>>>>>>`, lalu Anda yang memutuskan isi akhirnya, kemudian `add` dan `commit`.',
  langkah: [
    {t:'Di bawah TODO 1, tarik perubahan: `git pull`. Terminal melaporkan CONFLICT.', ...tambah('# TODO 1: tarik perubahan dari GitHub', 'git pull'),
     cek:(S, all) => ({ok:/CONFLICT/.test(all), why:'Belum ada laporan CONFLICT. Jalankan `git pull`.'})},
    {t:'Lihat isinya: `cat tema.css`. Perhatikan tanda-tanda konfliknya.', dari:'git pull', jadi:'git pull\ncat tema.css'},
    {t:'Di bawah TODO 2, tulis ulang berkasnya: `echo ":root { --utama: #2b6cff; }" > tema.css`.', ...tambah('# TODO 2: tulis ulang tema.css dengan warna biru', 'echo ":root { --utama: #2b6cff; }" > tema.css'),
     cek:S => { const t = S.read('~/proyek/tema.css') || ''; return {ok:/#2b6cff/.test(t) && !/<<<<<<<|=======|>>>>>>>|#7a4dff/.test(t), why:'tema.css belum berisi warna #2b6cff saja; tanda konflik atau warna lain masih ada.'}; }},
    {t:'Di bawah TODO 3, selesaikan merge: `git add tema.css` lalu `git commit -m "Selesaikan konflik warna utama"`.', ...tambah('# TODO 3: selesaikan merge, lalu push', 'git add tema.css\ngit commit -m "Selesaikan konflik warna utama"'),
     cek:S => { const R = S.repo(), c = S.commits()[0]; return {ok:!!R && !R.merging && !!c && c.parents.length === 2, why:'Merge belum selesai. Jalankan `git add tema.css` lalu `git commit`.'}; }},
    {t:'Kirim: `git push`.', dari:'git commit -m "Selesaikan konflik warna utama"', jadi:'git commit -m "Selesaikan konflik warna utama"\ngit push',
     cek:S => { const t = remoteTree(S)['tema.css'] || ''; const m = S.remoteCommits('main').map(c => c.msg); return {ok:/#2b6cff/.test(t) && !/<<<<<<<|=======|>>>>>>>/.test(t) && m.includes('Ganti warna jadi ungu') && m.includes('Ganti warna jadi biru'), why:'Hasil merge Anda belum ada di GitHub. Jalankan `git push` setelah commit.'}; }}
  ]
};

M['Pulling'] = {
  intinya: '`git pull` mengambil perubahan terbaru dari GitHub ke laptop Anda. Biasakan pull dulu sebelum mulai bekerja, agar Anda tidak menimpa atau bertabrakan dengan pekerjaan rekan.',
  langkah: [
    {t:'Di bawah TODO 1, ketik `git pull`. Berkas `kontak.html` dari Sari muncul.', ...tambah('# TODO 1: ambil perubahan terbaru', 'git pull')},
    {t:'Di bawah TODO 2, tambahkan tautan di akhir berkas (dua panah!): `echo \'<a href="kontak.html">Kontak</a>\' >> index.html`.', ...tambah('# TODO 2: tambahkan tautan kontak di akhir index.html', 'echo \'<a href="kontak.html">Kontak</a>\' >> index.html'),
     cek:S => { const t = S.read('~/proyek/index.html') || ''; return {ok:/href="kontak\.html"/.test(t) && /Toko Kue Bu Sari/.test(t), why:/href="kontak\.html"/.test(t) ? 'Isi lama index.html hilang. Pakai `>>` (menambah), bukan `>` (menimpa).' : 'index.html belum memuat tautan ke kontak.html.'}; }},
    {t:'Di bawah TODO 3, `git add index.html` lalu `git commit -m "Tambah tautan ke halaman kontak"`.', ...tambah('# TODO 3: commit dan push', 'git add index.html\ngit commit -m "Tambah tautan ke halaman kontak"'),
     cek:S => ({ok:S.myCommits().length > 0 && /href="kontak\.html"/.test(S.headTree()['index.html'] || ''), why:'Perubahan index.html belum di-commit.'})},
    {t:'Kirim: `git push`.', dari:'git commit -m "Tambah tautan ke halaman kontak"', jadi:'git commit -m "Tambah tautan ke halaman kontak"\ngit push',
     cek:S => { const t = remoteTree(S)['index.html'] || ''; return {ok:/href="kontak\.html"/.test(t) && /Toko Kue Bu Sari/.test(t) && !!remoteTree(S)['kontak.html'], why:'index.html dengan tautan kontak belum ada di GitHub. Jalankan `git push`.'}; }}
  ]
};

M['SSH/GPG keys'] = {
  intinya: 'Kunci SSH adalah pasangan gembok dan anak kunci. Kunci PUBLIK (`.pub`) seperti gembok: boleh dibagikan dan didaftarkan ke GitHub. Kunci PRIVAT seperti anak kunci: tetap di laptop dan tidak pernah dibagikan.',
  langkah: [
    {t:'Di bawah TODO 1, buat pasangan kunci: `ssh-keygen -t ed25519 -C "budi@example.com"`.', ...tambah('# TODO 1: buat kunci SSH ed25519', 'ssh-keygen -t ed25519 -C "budi@example.com"'),
     cek:S => ({ok:S.exists('~/.ssh/id_ed25519') && S.exists('~/.ssh/id_ed25519.pub'), why:'Pasangan kunci ed25519 belum ada di ~/.ssh.'})},
    {t:'Di bawah TODO 2, daftarkan kunci PUBLIK: `gh ssh-key add ~/.ssh/id_ed25519.pub`.', ...tambah('# TODO 2: daftarkan kunci publik ke GitHub', 'gh ssh-key add ~/.ssh/id_ed25519.pub'),
     cek:S => ({ok:!!S.sshOK, why:'Kunci publik (berkas .pub) belum didaftarkan ke GitHub.'})},
    {t:'Di bawah TODO 3, uji koneksinya: `ssh -T git@github.com`.', ...tambah('# TODO 3: uji koneksi lalu clone ulang', 'ssh -T git@github.com'),
     cek:(S, all) => ({ok:/successfully authenticated/.test(all), why:'Koneksi SSH belum diuji atau belum berhasil.'})},
    {t:'Clone ulang: `git clone git@github.com:budi/toko.git`. Kali ini berhasil.', dari:'ssh -T git@github.com', jadi:'ssh -T git@github.com\ngit clone git@github.com:budi/toko.git',
     cek:S => ({ok:S.isDir('~/toko/.git') && S.exists('~/toko/index.html'), why:'Repo toko belum ter-clone ke ~/toko.'})}
  ]
};

M['Frequent contributions'] = {
  intinya: 'Commit kecil dan sering lebih baik daripada satu commit raksasa: satu commit untuk satu perubahan. Riwayatnya jadi mudah dibaca, dan bila ada yang salah, mudah dibatalkan tanpa ikut membuang perubahan lain.',
  langkah: [
    {t:'Di bawah TODO 1, perbaiki salah ketik: `sed -i \'s/datnag/datang/\' index.html`.', ...tambah('# TODO 1: perbaiki salah ketik di index.html', "sed -i 's/datnag/datang/' index.html")},
    {t:'Di bawah TODO 2, commit pertama khusus navbar: `git add nav.html` lalu `git commit -m "Tambah navbar"`.', ...tambah('# TODO 2: tiga commit terpisah (nav.html, footer.html, index.html)', 'git add nav.html\ngit commit -m "Tambah navbar"'),
     cek:commitBerkas('nav.html'), why:'Belum ada commit yang HANYA berisi nav.html. Jalankan `git add nav.html` (bukan `git add .`) lalu commit.'},
    {t:'Commit kedua khusus footer: `git add footer.html` lalu `git commit -m "Tambah footer"`.', dari:'git commit -m "Tambah navbar"', jadi:'git commit -m "Tambah navbar"\ngit add footer.html\ngit commit -m "Tambah footer"',
     cek:commitBerkas('footer.html'), why:'Belum ada commit yang HANYA berisi footer.html.'},
    {t:'Commit ketiga untuk perbaikan salah ketik: `git add index.html` lalu `git commit -m "Perbaiki salah ketik di beranda"`.', dari:'git commit -m "Tambah footer"', jadi:'git commit -m "Tambah footer"\ngit add index.html\ngit commit -m "Perbaiki salah ketik di beranda"',
     cek:commitBerkas('index.html'), why:'Belum ada commit yang HANYA berisi index.html.'},
    {t:'Di bawah TODO 3, kirim ketiganya sekaligus: `git push`.', ...tambah('# TODO 3: push', 'git push'),
     cek:S => ({ok:S.remoteCommits('main').filter(c => c.mine).length >= 3 && /Selamat datang/.test(remoteTree(S)['index.html'] || ''), why:'Ketiga commit belum sampai di GitHub. Jalankan `git push`.'})}
  ]
};
// @@ akhir @@
})();
