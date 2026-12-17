/* Mesin pemutar kode untuk Peta Recall Fullstack.
   - webPlay: editor berkas (index.html, style.css, index.js) + tampilan hasil di iframe + konsol.
   - termPlay: editor skrip perintah + simulasi terminal (shell, git, gh) + tampilan folder/repo/GitHub. */
(() => {
const E = window.ENGINE = {};
const el = (t, a, ...ch) => {
  const e = document.createElement(t);
  for (const k in (a || {})) {
    if (a[k] == null) continue;
    if (k === 'text') e.textContent = a[k];
    else if (k === 'class') e.className = a[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), a[k]);
    else e.setAttribute(k, a[k]);
  }
  ch.flat().forEach(c => c != null && c !== false && e.append(c));
  return e;
};
E.el = el;
const svgImg = s => 'data:image/svg+xml,' + encodeURIComponent(s);
const ASSETS = {
  'images/kucing.webp': svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#ffe2b8"/><circle cx="268" cy="40" r="20" fill="#ffc21a"/><ellipse cx="160" cy="156" rx="84" ry="40" fill="#ff8a3d"/><circle cx="160" cy="98" r="44" fill="#ff8a3d"/><path d="M124 78l8-38 26 24zM196 78l-8-38-26 24z" fill="#ff8a3d"/><circle cx="144" cy="94" r="6" fill="#17171f"/><circle cx="176" cy="94" r="6" fill="#17171f"/><path d="M152 112q8 8 16 0" stroke="#17171f" stroke-width="4" fill="none"/></svg>'),
  'images/logo.png': svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="26" fill="#2b6cff"/><path d="M38 44h44v8H38zM38 58h44v8H38zM38 72h30v8H38z" fill="#fff"/></svg>'),
  'images/space.webp': svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340"><rect width="600" height="340" fill="#1b1442"/><circle cx="440" cy="130" r="80" fill="#ff8a3d"/><ellipse cx="440" cy="130" rx="140" ry="22" fill="none" stroke="#ffc21a" stroke-width="9"/><g fill="#fff"><circle cx="60" cy="50" r="3"/><circle cx="170" cy="260" r="3"/><circle cx="280" cy="70" r="2"/><circle cx="110" cy="180" r="2"/><circle cx="330" cy="300" r="3"/><circle cx="560" cy="290" r="2"/><circle cx="230" cy="160" r="2"/></g></svg>'),
  'images/pantai.webp': svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340"><rect width="600" height="200" fill="#8fd3ff"/><circle cx="480" cy="80" r="40" fill="#ffd24a"/><rect y="170" width="600" height="80" fill="#1f8fd6"/><rect y="240" width="600" height="100" fill="#f4d9a6"/><path d="M90 240c10-60 20-90 40-110" stroke="#7a4a20" stroke-width="10" fill="none"/><path d="M130 130c-40-10-70 0-90 20M130 130c30-30 60-30 90-20M130 130c0-40 20-60 40-70" stroke="#2e9b4f" stroke-width="12" fill="none" stroke-linecap="round"/></svg>'),
  'images/profil.webp': svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#c9b8ff"/><circle cx="100" cy="80" r="38" fill="#7a4a2e"/><path d="M40 200c4-48 32-72 60-72s56 24 60 72z" fill="#2b6cff"/></svg>'),
  'images/sepatu.webp': svgImg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="#f1f1f6"/><path d="M40 130c40 0 70-50 90-50 10 0 20 20 50 30s70 10 80 30v20H40z" fill="#ff5a36"/><rect x="40" y="150" width="220" height="14" rx="6" fill="#17171f"/></svg>')
};
const swapAssets = s => s.replace(/(["'(])((?:\.\/)?images\/[\w.-]+)(["')])/g, (m, a, p, b) => {
  const k = p.replace(/^\.\//, ''); return ASSETS[k] ? a + ASSETS[k] + b : m;
});

// ---------- Berkas proyek web ----------
const ind = (s, n) => s.split('\n').map(l => l ? ' '.repeat(n) + l : l).join('\n');
E.webFiles = p => {
  let head = `    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>${p.title || 'Latihan'}</title>`;
  if (p.head) head += '\n' + ind(p.head.trim(), 4);
  if (p.css != null) head += '\n    <link rel="stylesheet" href="style.css">';
  const tag = p.js != null ? `<script src="index.js"${p.module ? ' type="module"' : ''}></script>` : '';
  if (tag && p.scriptIn === 'head') head += '\n    ' + tag;
  let body = ind((p.html || '').trim(), 4);
  if (tag && p.scriptIn !== 'head') body += '\n    ' + tag;
  const f = {'index.html':`<!DOCTYPE html>\n<html lang="id">\n  <head>\n${head}\n  </head>\n  <body>\n${body}\n  </body>\n</html>\n`};
  if (p.css != null) f['style.css'] = p.css.trim() + '\n';
  if (p.js != null) f['index.js'] = p.js.trim() + '\n';
  Object.assign(f, p.files || {});
  return f;
};


// Pelindung perulangan tak berujung: menyisipkan __lg() ke setiap badan for/while/do.
const guard = src => {
  let o = '', i = 0;
  const n = src.length;
  const skipStr = j => { const q = src[j]; j++; while (j < n && src[j] !== q) { if (src[j] === '\\') j++; j++; } return j + 1; };
  while (i < n) {
    const ch = src[i];
    if (ch === '/' && src[i + 1] === '/') { const e = src.indexOf('\n', i); const k = e < 0 ? n : e; o += src.slice(i, k); i = k; continue; }
    if (ch === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); const k = e < 0 ? n : e + 2; o += src.slice(i, k); i = k; continue; }
    if (ch === '"' || ch === "'" || ch === '`') { const k = skipStr(i); o += src.slice(i, k); i = k; continue; }
    const m = /^(for|while|do)\b/.exec(src.slice(i, i + 6));
    if (m && !/[\w$.]/.test(src[i - 1] || '')) {
      let j = i + m[1].length;
      if (m[1] !== 'do') {
        while (j < n && /\s/.test(src[j])) j++;
        if (src[j] !== '(') { o += src.slice(i, j); i = j; continue; }
        let depth = 0;
        for (; j < n; j++) { const c = src[j]; if (c === '"' || c === "'" || c === '`') { j = skipStr(j) - 1; continue; } if (c === '(') depth++; else if (c === ')') { depth--; if (!depth) { j++; break; } } }
      }
      let k = j; while (k < n && /\s/.test(src[k])) k++;
      if (src[k] === '{') { o += src.slice(i, k + 1) + '__lg();'; i = k + 1; }
      else { o += src.slice(i, j); i = j; }
      continue;
    }
    o += ch; i++;
  }
  return o;
};
E.guard = guard;

const SHIM = `<script>(function(){var ID=window.name;var __t=0,__n=0;window.__lg=function(){if(!__t){__t=performance.now();setTimeout(function(){__t=0},0)}if(++__n%2000===0&&performance.now()-__t>1500){__t=0;throw new RangeError('Perulangan berjalan terlalu lama dan dihentikan. Periksa kondisi perulangan Anda (kemungkinan perulangan tak berujung).')}};function s(v){try{if(typeof v==='string')return v;if(v===undefined)return 'undefined';if(typeof v==='function')return 'f '+(v.name||'anonymous')+'()';if(window.Element&&v instanceof Element){return v.outerHTML.length>140?v.outerHTML.slice(0,140)+'…':v.outerHTML}if((window.HTMLCollection&&v instanceof HTMLCollection)||(window.NodeList&&v instanceof NodeList))return v.constructor.name+'('+v.length+') ['+Array.prototype.map.call(v,function(x){return '<'+x.tagName.toLowerCase()+'>'}).join(', ')+']';if(window.FormData&&v instanceof FormData){var o={};v.forEach(function(x,k){o[k]=x});return 'FormData '+JSON.stringify(o)}var j=JSON.stringify(v);return j===undefined?String(v):j}catch(e){return String(v)}}
function send(k,a){try{parent.postMessage({__pg:ID,k:k,t:Array.prototype.map.call(a,s).join(' ')},'*')}catch(e){}}
['log','info','warn','error'].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);try{o.apply(console,arguments)}catch(e){}}});
addEventListener('error',function(e){var f=(window.__fm||{})[e.filename];send('error',['Uncaught '+(e.message||'Error').replace(/^Uncaught /,'')+(f?' ('+f+' baris '+e.lineno+')':'')])});
addEventListener('unhandledrejection',function(e){send('error',['Uncaught (in promise) '+(e.reason&&e.reason.message||e.reason)])});
addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented)return;var h=a.getAttribute('href');if(h.charAt(0)==='#')return;e.preventDefault();send('info',['Tautan menuju '+h+(a.target==='_blank'?' (dibuka di tab baru)':'')+'. Navigasi dinonaktifkan di tampilan ini.'])});
addEventListener('submit',function(e){if(e.defaultPrevented)return;e.preventDefault();send('warn',['Formulir dikirim tanpa preventDefault(): browser memuat ulang halaman sehingga semua isian hilang.']);setTimeout(function(){location.reload()},400)});
})()<\/script>`;

const blobs = {};
const MODUL_GAGAL = 'Modul gagal dimuat. Periksa alamat pada baris import: harus alamat lengkap sebuah pustaka, misalnya https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm, bukan hanya https://jsdelivr.net.';
function buildDoc(files, key = 'x', extra = ''){
  (blobs[key] || []).forEach(u => setTimeout(() => URL.revokeObjectURL(u), 5000)); blobs[key] = [];
  let html = files['index.html'] || '';
  const urls = {}, fm = {};
  const jsUrl = (name, seen = new Set()) => {
    if (urls[name]) return urls[name];
    if (seen.has(name)) return '';
    seen.add(name);
    let src = (files[name] || '').replace(/((?:from|import)\s*\(?\s*)(["'])\.\/([\w.\/-]+\.js)\2/g, (m, a, q, f) => files[f] != null ? a + q + jsUrl(f, seen) + q : m);
    src = swapAssets(guard(src));
    // pustaka uuid dari jspm.dev (seperti di Scrimba) dialihkan ke jsDelivr, CDN yang diizinkan di halaman ini
    src = src.replace(/(["'])https:\/\/(?:jspm\.dev\/|ga\.jspm\.io\/npm:)uuid(?:@[\d.]+)?(?:\/[\w.\/-]*)?\1/g, '$1https://cdn.jsdelivr.net/npm/uuid@9.0.1/+esm$1');
    const u = URL.createObjectURL(new Blob([src], {type:'text/javascript'}));
    blobs[key].push(u); urls[name] = u; fm[u] = name; return u;
  };
  Object.keys(files).filter(n => n.endsWith('.js')).forEach(n => jsUrl(n));
  // Font Awesome versi CSS dari CDN diganti versi JS-nya (SVG), agar ikon tetap tampil di pratinjau.
  html = html.replace(/<link\b[^>]*href=["'](https:\/\/(?:cdnjs\.cloudflare\.com\/ajax\/libs\/font-awesome\/[\d.]+|cdn\.jsdelivr\.net\/npm\/@fortawesome\/fontawesome-free@[\d.]+))\/css\/(?:all|fontawesome)(?:\.min)?\.css["'][^>]*>/gi, (m, base) => `<script>window.FontAwesomeConfig={autoReplaceSvg:'nest'}<\/script><script src="${base}/js/all.min.js"><\/script>`);
  html = html.replace(/<link\b[^>]*href=["']\.?\/?([\w.\/-]+\.css)["'][^>]*>/g, (m, f) => files[f] != null ? `<style>\n${swapAssets(files[f])}</style>` : m);
  // Berkas yang memakai import/export otomatis dimuat sebagai modul, dan kegagalan memuat modul (alamat CDN salah) dilaporkan ke CONSOLE.
  const pakaiModul = f => /^[ \t]*(import\s*[\w{*"']|export\s)/m.test(files[f] || '');
  html = html.replace(/<script\b([^>]*?)\bsrc=(["'])\.?\/?([\w.\/-]+\.js)\2([^>]*)>/g, (m, a, q, f, b) => {
    if (!urls[f]) return m;
    const at = a + b, tambah = pakaiModul(f) && !/\btype\s*=/.test(at) ? ' type="module"' : '';
    const modul = tambah || /\btype\s*=\s*["']?module/.test(at);
    return `<script${a}src=${q}${urls[f]}${q}${b}${tambah}${modul && !/\bonerror\s*=/.test(at) ? ` onerror="console.error('${MODUL_GAGAL}')"` : ''}>`;
  });
  html = html.replace(/(<script\b(?![^>]*\bsrc=)[^>]*>)([\s\S]*?)(<\/script>)/gi, (m, a, b, c) => a + guard(b) + c);
  html = swapAssets(html);
  const pre = `<script>window.__fm=${JSON.stringify(fm)}<\/script>` + SHIM + extra;
  return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, m => m + pre) : pre + html;
}
E.buildDoc = buildDoc;

const sinks = {};
let pgId = 0;
addEventListener('message', e => { const d = e.data; if (d && d.__pg && sinks[d.__pg]) sinks[d.__pg](d); });

// ---------- Pewarnaan kode (gaya VS Code Dark+) ----------
const esc = s => s.replace(/[&<>]/g, c => c === '&' ? '&amp;' : c === '<' ? '&lt;' : '&gt;');
const sp = (c, s) => s ? `<span class="${c}">${esc(s)}</span>` : '';
const KW_DECL = new Set('const let var function class new typeof instanceof true false null undefined this void delete async extends super'.split(' '));
const KW_CTRL = new Set('if else for while do return import export from default break continue switch case try catch finally await of in throw yield as'.split(' '));
const KW_TYPE = new Set('Math JSON Date Object Array Number String Boolean FormData Promise Error RangeError Set Map Intl'.split(' '));
function hlJS(src){
  let o = '';
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(`(?:\\[\s\S]|\$\{(?:[^{}]|\{[^{}]*\})*\}|[^`\\])*`?)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(=>|[{}()[\];,.]|[^\s\w])|(\s+)/g;
  let m, prev = '';
  while ((m = re.exec(src))) {
    const [t, com, tpl, str, num, id, pun] = m;
    if (com) o += sp('tc', com);
    else if (tpl) o += tpl.split(/(\$\{(?:[^{}]|\{[^{}]*\})*\})/).map(x => x.startsWith('${') ? sp('tk', '${') + hlJS(x.slice(2, -1)) + sp('tk', '}') : sp('ts', x)).join('');
    else if (str) o += sp('ts', str);
    else if (num) o += sp('tn', num);
    else if (id) {
      const call = /^\s*\(/.test(src.slice(re.lastIndex));
      if (prev === '.') o += sp(call ? 'tf' : 'tv', id);
      else if (KW_CTRL.has(id)) o += sp('tx', id);
      else if (KW_DECL.has(id)) o += sp('tk', id);
      else if (KW_TYPE.has(id)) o += sp('tt', id);
      else if (call) o += sp('tf', id);
      else if (/^[A-Z][A-Z0-9_]+$/.test(id)) o += sp('tk2', id);
      else o += sp('tv', id);
    } else o += esc(t);
    if (!/^\s+$/.test(t)) prev = t;
  }
  return o;
}
function hlCSS(src){
  let o = '', i = 0;
  const stack = [];
  let mode = 'sel'; // sel | prop | val
  let pre = '';
  const inDecl = () => stack.length && stack[stack.length - 1] === 'd';
  while (i < src.length) {
    const r = src.slice(i);
    let m;
    if ((m = r.match(/^\/\*[\s\S]*?(?:\*\/|$)/))) { o += sp('tc', m[0]); i += m[0].length; continue; }
    if ((m = r.match(/^("[^"\n]*"?|'[^'\n]*'?)/))) { o += sp('ts', m[0]); i += m[0].length; continue; }
    const ch = src[i];
    if (ch === '{') { stack.push(/^\s*@(media|supports|container|layer)/.test(pre) ? 'r' : 'd'); pre = ''; mode = inDecl() ? 'prop' : 'sel'; o += ch; i++; continue; }
    if (ch === '}') { stack.pop(); mode = inDecl() ? 'prop' : 'sel'; pre = ''; o += ch; i++; continue; }
    if (inDecl()) {
      if (ch === ':' && mode === 'prop') { mode = 'val'; o += ch; i++; continue; }
      if (ch === ';') { mode = 'prop'; o += ch; i++; continue; }
      if (mode === 'prop') { m = r.match(/^[-\w]+/); if (m) { o += sp('tv', m[0]); i += m[0].length; continue; } }
      else {
        if ((m = r.match(/^!important/))) { o += sp('tk', m[0]); i += m[0].length; continue; }
        if ((m = r.match(/^-?\d*\.?\d+(%|[a-z]+)?/))) { o += sp('tn', m[0]); i += m[0].length; continue; }
        if ((m = r.match(/^#[\da-fA-F]{3,8}\b/))) { o += sp('ts', m[0]); i += m[0].length; continue; }
        if ((m = r.match(/^[-\w]+(?=\()/))) { o += sp('tf', m[0]); i += m[0].length; continue; }
        if ((m = r.match(/^[-\w]+/))) { o += sp('ts', m[0]); i += m[0].length; continue; }
      }
      o += esc(ch); i++; continue;
    }
    if ((m = r.match(/^@[-\w]+/))) { o += sp('tx', m[0]); pre += m[0]; i += m[0].length; continue; }
    if ((m = r.match(/^[^{}/"']+/))) {
      pre += m[0];
      o += /^\s*@/.test(pre) ? esc(m[0]).replace(/(\d+(?:px|rem|em)?)/g, '<span class="tn">$1</span>') : sp('tsel', m[0]);
      i += m[0].length; continue;
    }
    o += esc(ch); i++;
  }
  return o;
}
function hlHTML(src){
  let o = '', i = 0;
  while (i < src.length) {
    const r = src.slice(i);
    let m;
    if ((m = r.match(/^<!--[\s\S]*?(?:-->|$)/))) { o += sp('tc', m[0]); i += m[0].length; continue; }
    if ((m = r.match(/^<!DOCTYPE[^>]*>?/i))) { o += sp('tg', '<!') + sp('tk', m[0].slice(2).replace(/>$/, '')) + (m[0].endsWith('>') ? sp('tg', '>') : ''); i += m[0].length; continue; }
    if ((m = r.match(/^(<\/?)([a-zA-Z][\w-]*)/))) {
      o += sp('tg', m[1]) + sp('tk', m[2]); i += m[0].length;
      const tag = m[2].toLowerCase(), closing = m[1] === '</';
      let attrs = '';
      for (;;) {
        const r2 = src.slice(i);
        let a;
        if (!r2.length) break;
        if ((a = r2.match(/^\/?>/))) { o += sp('tg', a[0]); i += a[0].length; break; }
        if ((a = r2.match(/^\s+/))) { o += a[0]; i += a[0].length; continue; }
        if ((a = r2.match(/^[^\s=>\/"']+/))) { o += sp('tv', a[0]); attrs += ' ' + a[0]; i += a[0].length; continue; }
        if ((a = r2.match(/^=/))) { o += '='; i++; continue; }
        if ((a = r2.match(/^("[^"]*"?|'[^']*'?)/))) { o += sp('ts', a[0]); i += a[0].length; continue; }
        o += esc(r2[0]); i++;
      }
      if (!closing && (tag === 'style' || (tag === 'script' && !/\ssrc\b/.test(attrs)))) {
        const end = src.toLowerCase().indexOf('</' + tag, i);
        const body = src.slice(i, end < 0 ? src.length : end);
        o += tag === 'style' ? hlCSS(body) : hlJS(body);
        i += body.length;
      }
      continue;
    }
    if ((m = r.match(/^&[#\w]+;/))) { o += sp('tk', m[0]); i += m[0].length; continue; }
    if ((m = r.match(/^[^<&]+/))) { o += sp('tp', m[0]); i += m[0].length; continue; }
    o += esc(r[0]); i++;
  }
  return o;
}
function hlSH(src){
  return src.split('\n').map(line => {
    let o = '', first = true;
    const re = /(\s+)|(#.*$)|("(?:\\.|[^"\\])*"?|'[^']*'?)|(\|\||&&|>>|[|;>])|(--?[\w-]+)|([^\s|;>"']+)/g;
    let m;
    while ((m = re.exec(line))) {
      const [t, ws, com, str, op, flag, word] = m;
      if (ws) o += ws;
      else if (com && (o.trim() === '' || /\s$/.test(o))) o += sp('tc', com);
      else if (str) o += sp('ts', str);
      else if (op) { o += sp('tx', op); first = true; }
      else if (flag && !first) o += sp('tk', flag);
      else { const w = word || flag || com; o += first ? sp('tf', w) : sp('tp', w); first = false; }
    }
    return o;
  }).join('\n');
}
const HL = {html:hlHTML, css:hlCSS, js:hlJS, sh:hlSH};
E.hl = (lang, s) => (HL[lang] || esc)(s);
const langOf = n => /\.html?$/.test(n) ? 'html' : /\.css$/.test(n) ? 'css' : /\.js$/.test(n) ? 'js' : 'sh';
const ICON = {html:['<>', 'ih'], css:['#', 'ic'], js:['JS', 'ij'], sh:['$', 'is'], img:['▣', 'ii'], md:['M↓', 'im'], tgt:['◎', 'it']};
const LANGNAME = {html:'HTML', css:'CSS', js:'JavaScript', sh:'Shell Script', md:'Markdown', tgt:'Pratinjau'};
const CMT = {html:['<!-- ', ' -->'], css:['/* ', ' */'], js:['// ', ''], sh:['# ', '']};

// ---------- Saran kode (IntelliSense + Emmet sederhana) ----------
const VOID = new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const TAGS = 'a abbr article aside audio b blockquote body br button canvas code dd details div dl dt em fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input label legend li link main meta nav ol option p pre script section select small source span strong style summary table tbody td textarea th thead title tr ul video'.split(' ');
const EMMET = {
  '!':'<!DOCTYPE html>\n<html lang="id">\n<head>\n\t<meta charset="UTF-8">\n\t<meta name="viewport" content="width=device-width, initial-scale=1.0">\n\t<title>${Dokumen}</title>\n</head>\n<body>\n\t\n</body>\n</html>',
  a:'<a href="$0"></a>', img:'<img src="$0" alt="">', link:'<link rel="stylesheet" href="$0">', input:'<input type="$0">',
  script:'<script src="$0"></script>', label:'<label for="$0"></label>', textarea:'<textarea name="$0" rows="4"></textarea>',
  form:'<form action="$0"></form>', button:'<button>$0</button>', select:'<select name="$0"></select>', option:'<option value="$0"></option>',
  meta:'<meta $0>', br:'<br>$0', hr:'<hr>$0', i:'<i class="$0"></i>'
};
const emmetOf = ab => {
  if (EMMET[ab]) return EMMET[ab];
  const m = ab.match(/^([a-z][a-z0-9]*)?((?:[.#][\w-]+)+)$/);
  if (m) {
    const tag = m[1] || 'div', cls = [...m[2].matchAll(/\.([\w-]+)/g)].map(x => x[1]), id = (m[2].match(/#([\w-]+)/) || [])[1];
    const at = (id ? ` id="${id}"` : '') + (cls.length ? ` class="${cls.join(' ')}"` : '');
    return VOID.has(tag) ? `<${tag}${at}>$0` : `<${tag}${at}>$0</${tag}>`;
  }
  return VOID.has(ab) ? `<${ab}>$0` : `<${ab}>$0</${ab}>`;
};
const ATTRS = 'class id href src alt type name value placeholder rows cols for rel style title target lang charset content action method maxlength min max step width height aria-label tabindex autocomplete onclick'.split(' ');
const BOOLA = 'disabled checked required readonly autofocus selected multiple hidden defer'.split(' ');
const AVALS = {type:'text email password number checkbox radio submit button reset range date tel search file color'.split(' '), rel:['stylesheet', 'icon', 'noopener'], target:['_blank', '_self'], method:['get', 'post'], lang:['id', 'en'], autocomplete:['on', 'off', 'name', 'email'], charset:['UTF-8']};
const CCOL = 'white black red blue green orange gray transparent currentColor #ffffff #000000 #2b6cff'.split(' ');
const SIZES = '0 8px 16px 24px 1rem 2rem 50% 100% auto'.split(' ');
const CSSP = {
  display:'block inline inline-block flex inline-flex grid none', position:'static relative absolute fixed sticky',
  'justify-content':'flex-start center flex-end space-between space-around space-evenly', 'align-items':'stretch flex-start center flex-end baseline',
  'align-self':'auto flex-start center flex-end stretch', 'flex-direction':'row column row-reverse column-reverse', 'flex-wrap':'nowrap wrap',
  flex:'1 auto none', 'flex-grow':'0 1', gap:'8px 12px 16px 1rem', 'grid-template-columns':'repeat(3,_1fr) 1fr_1fr repeat(auto-fit,_minmax(200px,_1fr))',
  'text-align':'left center right justify', 'font-weight':'normal bold 400 500 600 700', 'font-style':'normal italic',
  'font-size':'1rem 1.25rem 1.5rem 2rem 14px 16px 18px', 'font-family':'Arial,_sans-serif system-ui,_sans-serif Georgia,_serif monospace',
  'line-height':'1.2 1.5 1.6 normal', 'letter-spacing':'0.5px 1px normal', 'text-decoration':'none underline line-through',
  'text-transform':'uppercase lowercase capitalize none', color:CCOL.join(' '), background:CCOL.join(' '), 'background-color':CCOL.join(' '),
  'background-image':'url() linear-gradient()', 'background-size':'cover contain', 'background-position':'center',
  width:SIZES.join(' '), height:SIZES.join(' '), 'max-width':'100% 600px 960px none', 'min-height':'100vh 200px', 'aspect-ratio':'1_/_1 16_/_9',
  margin:'0 auto 0_auto 8px 16px', 'margin-top':'0 8px 16px auto', 'margin-bottom':'0 8px 16px auto', 'margin-left':'0 auto', 'margin-right':'0 auto',
  padding:'0 8px 16px 8px_16px', 'padding-top':'0 8px 16px', 'padding-bottom':'0 8px 16px', 'padding-left':'0 8px 16px', 'padding-right':'0 8px 16px',
  border:'none 1px_solid_#ccc 2px_solid_black', 'border-radius':'4px 8px 12px 50% 999px', 'border-bottom':'1px_solid_#eee', 'box-shadow':'none 0_4px_12px_rgba(0,_0,_0,_0.1)',
  'box-sizing':'border-box content-box', overflow:'visible hidden auto scroll', 'object-fit':'cover contain fill', 'white-space':'normal nowrap pre pre-wrap',
  cursor:'pointer default not-allowed text wait', resize:'none both horizontal vertical block inline', outline:'none 2px_solid_#2b6cff', 'outline-offset':'2px',
  opacity:'0 0.5 1', visibility:'visible hidden', 'z-index':'1 10 100', top:'0 50%', right:'0', bottom:'0', left:'0 50% -9999px', inset:'0',
  transform:'translateX(-50%) translate(-50%,_-50%) scale(1.1) rotate(45deg)', transition:'all_0.3s background_0.2s none', 'list-style':'none disc',
  'vertical-align':'middle top baseline', float:'none left right', content:'""', 'user-select':'none', 'pointer-events':'none auto', accent:'', 'accent-color':CCOL.join(' ')
};
const PSEUDO = 'hover focus active focus-visible first-child last-child nth-child() checked disabled placeholder-shown :placeholder :before :after'.split(' ');
const JSKW = 'const let var function return if else for of in while break continue true false null undefined new class import export default from async await try catch typeof this'.split(' ');
const JSGLOB = {document:'object', console:'object', window:'object', Math:'object', JSON:'object', localStorage:'object', Number:'function', String:'function', Array:'object', Object:'object', parseInt:'function', parseFloat:'function', setTimeout:'function', setInterval:'function', clearTimeout:'function', alert:'function', prompt:'function', confirm:'function', fetch:'function', FormData:'class', Date:'class'};
const MEMBERS = {
  document:'getElementById getElementsByClassName querySelector querySelectorAll createElement addEventListener body title head documentElement',
  console:'log error warn info table clear', Math:'random floor ceil round max min abs pow sqrt trunc PI',
  JSON:'parse stringify', localStorage:'getItem setItem removeItem clear', sessionStorage:'getItem setItem removeItem clear',
  classList:'add remove toggle contains replace', style:'color backgroundColor display width height fontSize fontWeight margin padding border borderRadius opacity transform',
  Number:'isNaN isInteger parseFloat', Array:'isArray from', Object:'keys values entries assign', window:'addEventListener innerWidth location scrollY',
  event:'preventDefault target key type currentTarget', e:'preventDefault target key type currentTarget', target:'value checked id textContent classList dataset',
  _:'length push pop shift unshift includes indexOf filter forEach map find some every reduce join slice splice sort reverse concat toLowerCase toUpperCase trim split replace replaceAll startsWith endsWith toFixed toString textContent innerText innerHTML value style classList checked disabled addEventListener appendChild append remove querySelector querySelectorAll setAttribute getAttribute children parentElement closest focus dataset src href id className reset requestSubmit get'
};
const METHODS = new Set('getElementById getElementsByClassName querySelector querySelectorAll createElement addEventListener removeEventListener log error warn info table clear random floor ceil round max min abs pow sqrt trunc parse stringify getItem setItem removeItem add remove toggle contains replace replaceAll isNaN isInteger parseFloat isArray from keys values entries assign preventDefault push pop shift unshift includes indexOf filter forEach map find some every reduce join slice splice sort reverse concat toLowerCase toUpperCase trim split startsWith endsWith toFixed toString appendChild append setAttribute getAttribute closest focus reset requestSubmit get'.split(' '));
const JSSNIP = [
  ['log', 'console.log($0);', 'Log ke konsol'],
  ['for', 'for (let ${i} = 0; i < array.length; i++) {\n\t\n}', 'Perulangan for'],
  ['forof', 'for (const ${item} of array) {\n\t\n}', 'Perulangan for...of'],
  ['foreach', '${array}.forEach((item) => {\n\t\n});', 'Perulangan forEach'],
  ['if', 'if (${kondisi}) {\n\t\n}', 'Pernyataan if'],
  ['ifelse', 'if (${kondisi}) {\n\t\n} else {\n\t\n}', 'Pernyataan if/else'],
  ['function', 'function ${nama}() {\n\t\n}', 'Deklarasi fungsi'],
  ['settimeout', 'setTimeout(() => {\n\t$0\n}, 1000);', 'Jalankan setelah jeda'],
  ['addeventlistener', 'addEventListener("${click}", function (event) {\n\t\n});', 'Pasang event listener']
];
const EVENTS = 'click input change submit keydown keyup dblclick mouseover mouseout focus blur scroll load DOMContentLoaded'.split(' ');
const SHCMD = {ls:'daftar isi folder', cd:'pindah folder', pwd:'folder aktif', mkdir:'buat folder', rmdir:'hapus folder kosong', touch:'buat berkas kosong', rm:'hapus berkas', echo:'cetak teks', cat:'tampilkan isi berkas', less:'baca berkas panjang', head:'baris awal', tail:'baris akhir', mv:'pindah/ganti nama', cp:'salin', find:'cari berkas', grep:'cari teks', sed:'ganti teks', wc:'hitung baris/kata', sort:'urutkan', uniq:'buang duplikat', ps:'daftar proses', kill:'hentikan proses', tree:'struktur folder', whoami:'nama pengguna', date:'tanggal', clear:'bersihkan layar', man:'manual', git:'Git', gh:'GitHub CLI', ssh:'koneksi SSH', 'ssh-keygen':'buat kunci SSH', npm:'paket Node'};
const SHSUB = {git:'init clone status add commit log branch switch checkout merge pull push remote fetch diff config', gh:'issue pr ssh-key', 'gh issue':'create list close view', 'gh pr':'create list merge view', 'gh ssh-key':'add'};

const uniqBy = a => { const s = new Set(); return a.filter(x => !s.has(x.label) && s.add(x.label)); };
const it = (label, kind, detail, insert, extra) => ({label, kind, detail, insert:insert ?? label, ...extra});

function suggest(lang, text, pos, all, forced){
  const before = text.slice(0, pos), line = before.slice(before.lastIndexOf('\n') + 1);
  const wordM = line.match(/[\w$-]*$/), word = wordM[0], from = pos - word.length;
  const html = Object.entries(all).filter(([n]) => /\.html$/.test(n)).map(x => x[1]).join('\n');
  const css = Object.entries(all).filter(([n]) => /\.css$/.test(n)).map(x => x[1]).join('\n') + '\n' + (html.match(/<style[\s\S]*?<\/style>/gi) || []).join('\n');
  const ids = [...new Set([...html.matchAll(/\sid\s*=\s*["']([^"']+)["']/g)].map(m => m[1]))];
  const classes = [...new Set([...[...html.matchAll(/\sclass\s*=\s*["']([^"']+)["']/g)].flatMap(m => m[1].split(/\s+/)), ...[...css.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map(m => m[1])].filter(Boolean))];
  const R = (items, f = from) => ({items:uniqBy(items), from:f, word:text.slice(f, pos)});

  if (lang === 'html') {
    const lt = before.lastIndexOf('<'), gt = before.lastIndexOf('>');
    if (lt > gt) {
      const inTag = before.slice(lt);
      let m;
      if ((m = inTag.match(/^<\/?([\w-]*)$/))) return R(TAGS.map(t => it(t, 'tag', 'elemen HTML')));
      if ((m = inTag.match(/\s([\w-]+)\s*=\s*["']([^"']*)$/))) {
        const a = m[1].toLowerCase(), cur = m[2], vf = pos - (cur.match(/[\w#.\/-]*$/)[0].length);
        if (a === 'class') return R(classes.map(c => it(c, 'class', 'kelas di CSS/HTML')), pos - cur.match(/[\w-]*$/)[0].length);
        if (a === 'for' || a === 'aria-labelledby') return R(ids.map(c => it(c, 'id', 'id di HTML')), pos - cur.match(/[\w-]*$/)[0].length);
        if (a === 'href' || a === 'src') return R(Object.keys(all).filter(n => n !== 'index.html').concat(Object.keys(ASSETS)).map(f => it(f, 'file', 'berkas proyek')), vf);
        return R((AVALS[a] || []).map(v => it(v, 'value', a)), vf);
      }
      if (/^<[a-zA-Z][\w-]*\s(?:[^"'<>]|"[^"]*"|'[^']*')*$/.test(inTag)) return R([...ATTRS.map(a => it(a, 'attr', 'atribut', a + '="$0"', {re:true})), ...BOOLA.map(a => it(a, 'attr', 'atribut boolean'))]);
      return null;
    }
    const ab = line.match(/[\w.#!-]*$/)[0];
    if (!ab) return null;
    const items = TAGS.filter(t => t.startsWith(ab.toLowerCase())).map(t => it(t, 'emmet', 'Emmet', emmetOf(t)));
    if (ab === '!') items.unshift(it('!', 'emmet', 'Kerangka HTML5', EMMET['!']));
    if (/[.#]/.test(ab) && /^([a-z][a-z0-9]*)?((?:[.#][\w-]+)+)$/.test(ab)) items.unshift(it(ab, 'emmet', 'Emmet', emmetOf(ab)));
    return R(items, pos - ab.length);
  }

  if (lang === 'css') {
    const ob = before.lastIndexOf('{'), cb = before.lastIndexOf('}');
    if (ob > cb) {
      const decl = before.slice(Math.max(ob, before.lastIndexOf(';')) + 1);
      const c = decl.indexOf(':');
      if (c >= 0) {
        const prop = decl.slice(0, c).trim(), vals = (CSSP[prop] || '').split(' ').filter(Boolean).map(v => v.replace(/_/g, ' '));
        const vw = decl.slice(c + 1).match(/[\w#.%()-]*$/)[0];
        return R([...vals, 'inherit', 'initial'].map(v => it(v, 'value', prop)), pos - vw.length);
      }
      return R(Object.keys(CSSP).filter(p => p !== 'accent').map(p => it(p, 'prop', 'properti CSS', p + ': $0;', {re:true})));
    }
    const sw = line.match(/[\w.#:-]*$/)[0];
    if (sw.includes(':')) { const k = sw.lastIndexOf(':'); return R(PSEUDO.map(p => it(p, 'value', 'pseudo-class')), pos - (sw.length - k - 1)); }
    return R([...classes.map(c => it('.' + c, 'class', 'kelas di HTML')), ...ids.map(i => it('#' + i, 'id', 'id di HTML')), ...TAGS.map(t => it(t, 'tag', 'selektor elemen'))], pos - sw.length);
  }

  if (lang === 'js') {
    let m;
    if ((m = line.match(/(getElementById|getElementsByClassName|querySelector(?:All)?|classList\.(?:add|remove|toggle|contains)|addEventListener)\(\s*(["'`])([^"'`]*)$/))) {
      const fn = m[1], cur = m[3];
      if (fn === 'getElementById') return R(ids.map(i => it(i, 'id', 'id di HTML')), pos - cur.length);
      if (fn === 'getElementsByClassName' || fn.startsWith('classList')) return R(classes.map(c => it(c, 'class', 'kelas')), pos - cur.length);
      if (fn === 'addEventListener') return R(EVENTS.map(e => it(e, 'value', 'event')), pos - cur.length);
      const sw = cur.match(/[\w.#-]*$/)[0];
      return R([...ids.map(i => it('#' + i, 'id', 'id')), ...classes.map(c => it('.' + c, 'class', 'kelas')), ...TAGS.map(t => it(t, 'tag', 'elemen'))], pos - sw.length);
    }
    const q = (line.match(/(?<!\\)["'`]/g) || []).length;
    if (q % 2) return null;
    const jw = line.match(/[\w$]*$/)[0], jf = pos - jw.length;
    const pre = line.slice(0, line.length - jw.length);
    if (/\.\s*$/.test(pre)) {
      if (/\d\.\s*$/.test(pre) && !/[\w$]\d*\.\s*$/.test(pre.replace(/\b\d+\.$/, ''))) return null;
      const obj = (pre.match(/([\w$]+)\s*\.\s*$/) || [])[1] || '_';
      const list = (MEMBERS[obj] || (/style$/.test(obj) ? MEMBERS.style : /classList$/.test(obj) ? MEMBERS.classList : MEMBERS._)).split(' ');
      return R(list.map(n => it(n, METHODS.has(n) ? 'method' : 'prop', MEMBERS[obj] ? obj : '')), jf);
    }
    if (!jw && !forced) return null;
    const src = Object.entries(all).filter(([n]) => /\.js$/.test(n)).map(x => x[1]).join('\n');
    const decl = [...new Set([...src.matchAll(/\b(?:const|let|var|function)\s+([A-Za-z_$][\w$]*)/g)].map(x => x[1]))];
    const words = [...new Set(src.match(/\b[A-Za-z_$][\w$]{3,}\b/g) || [])].filter(w => w !== jw && !decl.includes(w) && !JSKW.includes(w));
    return R([
      ...JSSNIP.map(([l, s, d]) => it(l, 'snippet', d, s)),
      ...decl.filter(d => d !== jw).map(d => it(d, 'var', 'variabel')),
      ...Object.entries(JSGLOB).map(([g, k]) => it(g, k === 'function' ? 'method' : k === 'class' ? 'class' : 'var', g)),
      ...JSKW.map(k => it(k, 'kw', 'kata kunci')),
      ...words.map(w => it(w, 'text', ''))
    ], jf);
  }

  if (lang === 'sh') {
    if (/^\s*#/.test(line)) return null;
    const seg = line.split(/\||&&|;/).pop().replace(/^\s+/, '');
    const parts = seg.split(/\s+/);
    if (parts.length === 1) return R(Object.entries(SHCMD).map(([c, d]) => it(c, 'method', d)));
    const key = parts.slice(0, -1).join(' ');
    if (SHSUB[key]) return R(SHSUB[key].split(' ').map(s => it(s, 'method', key)));
    return null;
  }
  return null;
}

const KICON = {tag:['<>', '#e8833a'], emmet:['⚡', '#f5de19'], attr:['@', '#9cdcfe'], value:['◇', '#4fc1ff'], class:['.', '#ee9d28'], id:['#', '#ee9d28'], file:['▤', '#c5c5c5'], prop:['◆', '#75beff'], method:['ƒ', '#b180d7'], var:['𝑥', '#75beff'], kw:['▢', '#c5c5c5'], snippet:['▭', '#c5c5c5'], text:['abc', '#8b8b8b'], object:['{}', '#ee9d28']};

function pane(name, value, opts, cb){
  const lang = langOf(name);
  const ta = el('textarea', {spellcheck:'false', autocapitalize:'off', autocomplete:'off', autocorrect:'off', wrap:'off', 'aria-label':'Kode ' + name, 'aria-autocomplete':'list'});
  if (opts.editable === false) ta.readOnly = true;
  const pre = el('pre', {class:'vhl', 'aria-hidden':'true'});
  const gut = el('div', {class:'vgut', 'aria-hidden':'true'});
  const cur = el('div', {class:'vcur', 'aria-hidden':'true', hidden:''});
  const meas = el('span', {class:'vmeas', 'aria-hidden':'true', text:'0'.repeat(40)});
  const pop = el('div', {class:'vsug', role:'listbox', hidden:'', 'aria-label':'Saran kode'});
  const code = el('div', {class:'vcode'}, cur, pre, ta, meas, pop);
  const body = el('div', {class:'vbody'}, gut, code);
  const head = el('div', {class:'vph'}, el('span', {class:'vico ' + ICON[lang][1], text:ICON[lang][0]}), el('span', {text:name}));
  const box = el('div', {class:'vpane', 'data-file':name}, head, body);
  let initial = value;
  const paint = () => {
    const v = ta.value;
    pre.innerHTML = E.hl(lang, v) + (v.endsWith('\n') || !v ? ' ' : '');
    const n = v.split('\n').length;
    gut.textContent = Array.from({length:n}, (_, i) => i + 1).join('\n');
  };
  const caret = () => {
    const before = ta.value.slice(0, ta.selectionStart).split('\n');
    cur.style.top = (10 + (before.length - 1) * 20) + 'px';
    cur.hidden = document.activeElement !== ta;
    if (document.activeElement === ta) {
      cb.caret(name, lang, before.length, before[before.length - 1].length + 1);
      const y = 10 + (before.length - 1) * 20;
      if (y < body.scrollTop) body.scrollTop = y - 10;
      else if (y + 34 > body.scrollTop + body.clientHeight) body.scrollTop = y + 34 - body.clientHeight;
      const cw = meas.getBoundingClientRect().width / 40 || 7.8, x = 4 + before[before.length - 1].replace(/\t/g, '  ').length * cw, vis = body.clientWidth - gut.offsetWidth;
      if (x < body.scrollLeft + 10) body.scrollLeft = Math.max(0, x - 40);
      else if (x > body.scrollLeft + vis - 20) body.scrollLeft = x - vis + 60;
    }
  };
  ta.value = value; paint();
  const insert = text => { if (!document.execCommand('insertText', false, text)) { ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } };
  const lineRange = () => { const v = ta.value; const s = v.lastIndexOf('\n', ta.selectionStart - 1) + 1; let e = v.indexOf('\n', ta.selectionEnd - (ta.selectionEnd > ta.selectionStart && v[ta.selectionEnd - 1] === '\n' ? 1 : 0)); if (e < 0) e = v.length; return [s, e]; };
  const editLines = fn => { const [s, e] = lineRange(); const old = ta.value.slice(s, e); const nw = fn(old.split('\n')).join('\n'); ta.setSelectionRange(s, e); insert(nw); ta.setSelectionRange(s, s + nw.length); };

  // ---- popup saran ----
  let sug = null, sel = 0;
  const close = () => { sug = null; pop.hidden = true; ta.removeAttribute('aria-activedescendant'); };
  const rank = (items, w) => {
    const lw = w.toLowerCase();
    if (!lw) return items.slice(0, 60);
    const pre1 = [], cont = [], fuzzy = [];
    items.forEach(x => { const l = x.label.toLowerCase(); if (l.startsWith(lw)) pre1.push(x); else if (l.includes(lw)) cont.push(x); else { let i = 0; for (const ch of l) if (ch === lw[i]) i++; if (i === lw.length && lw.length > 1) fuzzy.push(x); } });
    return [...pre1, ...cont, ...fuzzy].slice(0, 60);
  };
  const render = () => {
    pop.replaceChildren(...sug.list.map((x, i) => {
      const [g, c] = KICON[x.kind] || KICON.text, w = sug.word, l = x.label, k = w && l.toLowerCase().startsWith(w.toLowerCase()) ? w.length : 0;
      return el('div', {class:'vsi' + (i === sel ? ' on' : ''), role:'option', id:`${box.dataset.uid}-s${i}`, 'aria-selected':String(i === sel), onmousedown:e => { e.preventDefault(); sel = i; accept(); }},
        el('span', {class:'vsk', style:`color:${c}`, text:g}), el('span', {class:'vsl'}, el('b', {text:l.slice(0, k)}), l.slice(k)), el('span', {class:'vsd', text:i === sel ? x.detail || '' : ''}));
    }));
    ta.setAttribute('aria-activedescendant', `${box.dataset.uid}-s${sel}`);
    const on = pop.children[sel]; if (on) { const t = on.offsetTop, b = t + on.offsetHeight; if (t < pop.scrollTop) pop.scrollTop = t; else if (b > pop.scrollTop + pop.clientHeight) pop.scrollTop = b - pop.clientHeight; }
  };
  const place = () => {
    const before = ta.value.slice(0, sug.from), lines = before.split('\n'), col = lines[lines.length - 1].replace(/\t/g, '  ').length;
    const cw = meas.getBoundingClientRect().width / 40 || 7.8, ln = lines.length;
    pop.hidden = false;
    const ph = pop.offsetHeight, below = 10 + ln * 20 + 2;
    const top = below + ph > body.scrollTop + body.clientHeight && 10 + (ln - 1) * 20 - ph > body.scrollTop ? 10 + (ln - 1) * 20 - ph - 2 : below;
    const maxL = body.scrollLeft + body.clientWidth - gut.offsetWidth - pop.offsetWidth - 6;
    pop.style.top = top + 'px'; pop.style.left = Math.max(0, Math.min(4 + col * cw - 34, maxL)) + 'px';
  };
  const open = forced => {
    if (ta.readOnly) return;
    const r = suggest(lang, ta.value, ta.selectionStart, cb.all(), forced);
    if (!r) return close();
    const list = rank(r.items, r.word);
    if (!list.length || (list.length === 1 && list[0].label === r.word && list[0].insert === r.word)) return close();
    if (!forced && !r.word && !/[<.:"'`(\s]$/.test(ta.value.slice(0, ta.selectionStart))) return close();
    sug = {list, from:r.from, word:r.word}; sel = 0; render(); place();
  };
  const accept = () => {
    const x = sug.list[sel], from = sug.from, to = ta.selectionStart;
    close();
    const v = ta.value, ls = v.lastIndexOf('\n', from - 1) + 1, ind = v.slice(ls).match(/^[ \t]*/)[0];
    let s = x.insert.replace(/\t/g, '  ').replace(/\n/g, '\n' + ind);
    if (x.kind === 'prop' && v[to] === ';') s = s.replace(/;$/, '');
    if (x.kind === 'attr' && /^=/.test(v.slice(to))) s = x.label;
    let a = -1, b = -1;
    const ph = s.match(/\$\{([^}]*)\}/);
    if (ph) { a = ph.index; b = a + ph[1].length; s = s.replace(ph[0], ph[1]); }
    s = s.replace(/\$\{([^}]*)\}/g, '$1');
    const c = s.indexOf('$0'); if (c >= 0) { s = s.replace('$0', ''); if (a < 0) a = b = c; }
    ta.focus(); ta.setSelectionRange(from, to); insert(s);
    if (a >= 0) ta.setSelectionRange(from + a, from + b);
    caret();
    if (x.re) setTimeout(() => open(true));
  };

  const comment = () => {
    const [a, b] = CMT[lang];
    editLines(L => { const all = L.filter(l => l.trim()).every(l => l.trim().startsWith(a.trim())); return L.map(l => { if (!l.trim()) return l; if (all) { let x = l.replace(a.trim() + ' ', '').replace(a.trim(), ''); if (b) x = x.replace(' ' + b.trim(), '').replace(b.trim(), ''); return x; } const ind = l.match(/^\s*/)[0]; return ind + a + l.slice(ind.length) + b; }); });
  };
  // klik nomor baris: caret ke akhir baris itu, siap diketik
  const gotoLine = (ln, selectLine) => {
    const L = ta.value.split('\n'); ln = Math.max(0, Math.min(L.length - 1, ln));
    const s = L.slice(0, ln).join('\n').length + (ln ? 1 : 0);
    ta.focus({preventScroll:true});
    if (selectLine) ta.setSelectionRange(s, s + L[ln].length); else ta.setSelectionRange(s + L[ln].length, s + L[ln].length);
    close(); caret();
  };
  gut.addEventListener('mousedown', e => { if (e.button > 0) return; e.preventDefault(); gotoLine(Math.floor((e.clientY - gut.getBoundingClientRect().top - 10) / 20)); });
  // textarea tidak boleh menggulir sendiri; yang menggulir adalah .vbody
  ta.addEventListener('scroll', () => { if (ta.scrollTop || ta.scrollLeft) { ta.scrollTop = 0; ta.scrollLeft = 0; } });
  // klik di area kosong di bawah/samping kode tetap memberi caret
  body.addEventListener('mousedown', e => { if (e.button > 0 || e.target !== body) return; const br = body.getBoundingClientRect(); if (e.clientX - br.left >= body.clientLeft + body.clientWidth || e.clientY - br.top >= body.clientTop + body.clientHeight) return; e.preventDefault(); const r = ta.getBoundingClientRect(); gotoLine(e.clientY > r.bottom ? 1e9 : Math.floor((e.clientY - r.top - 10) / 20)); });

  const PAIR = {'(':')', '[':']', '{':'}', '"':'"', "'":"'", '`':'`'};
  const unclosed = () => {
    const st = []; const re = /<(\/?)([a-zA-Z][\w-]*)(?:[^<>"']|"[^"]*"|'[^']*')*?(\/?)>/g; const src = ta.value.slice(0, ta.selectionStart).replace(/<!--[\s\S]*?-->/g, ''); let m;
    while ((m = re.exec(src))) { const t = m[2].toLowerCase(); if (VOID.has(t) || m[3]) continue; if (m[1]) { const i = st.lastIndexOf(t); if (i >= 0) st.splice(i); } else st.push(t); }
    return st.pop();
  };
  ta.addEventListener('keydown', e => {
    if (ta.readOnly) return;
    const mod = e.ctrlKey || e.metaKey;
    if (sug) {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % sug.list.length; render(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + sug.list.length) % sug.list.length; render(); return; }
      if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); accept(); return; }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    }
    if (mod && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); open(true); return; }
    const s = ta.selectionStart, en = ta.selectionEnd, v = ta.value, prev = v[s - 1] || '', next = v[en] || '';
    if (!mod && !e.altKey && e.key.length === 1) {
      if (PAIR[e.key] && s !== en) { e.preventDefault(); const t = v.slice(s, en); insert(e.key + t + PAIR[e.key]); ta.setSelectionRange(s + 1, s + 1 + t.length); return; }
      if (')]}"\'`'.includes(e.key) && next === e.key && s === en) { e.preventDefault(); ta.setSelectionRange(s + 1, s + 1); caret(); return; }
      if (PAIR[e.key] && s === en && (!next || /[\s;:.,=)\]}>]/.test(next))) {
        const q = '"\'`'.includes(e.key);
        const okQ = !q || (!/[\w$\\]/.test(prev) && (lang !== 'html' || /<[^<>]*$/.test(v.slice(0, s))));
        if (okQ) { e.preventDefault(); insert(e.key + PAIR[e.key]); ta.setSelectionRange(s + 1, s + 1); caret(); setTimeout(() => open()); return; }
      }
      if (lang === 'html' && e.key === '>' && s === en) {
        const m = v.slice(0, s).match(/<([a-zA-Z][\w-]*)(?:[^<>"']|"[^"]*"|'[^']*')*$/);
        if (m && !VOID.has(m[1].toLowerCase()) && prev !== '/') { e.preventDefault(); insert('></' + m[1] + '>'); ta.setSelectionRange(s + 1, s + 1); caret(); close(); return; }
      }
      if (lang === 'html' && e.key === '/' && prev === '<' && s === en) {
        const t = unclosed(); if (t) { e.preventDefault(); insert('/' + t + '>'); close(); return; }
      }
    }
    if (e.key === 'Backspace' && s === en && PAIR[prev] && PAIR[prev] === next) { e.preventDefault(); ta.setSelectionRange(s - 1, s + 1); insert(''); return; }
    if (e.key === 'Tab') {
      e.preventDefault();
      const multi = v.slice(s, en).includes('\n');
      if (e.shiftKey) editLines(L => L.map(l => l.replace(/^ {1,2}/, '')));
      else if (multi) editLines(L => L.map(l => '  ' + l));
      else if (lang === 'html' && /(^|[\s>])([a-z][a-z0-9]*(?:[.#][\w-]+)*|!)$/.test(v.slice(0, s)) && s === en) {
        const ab = v.slice(0, s).match(/([a-z][a-z0-9]*(?:[.#][\w-]+)*|!)$/)[0];
        if ((TAGS.includes(ab.split(/[.#]/)[0]) || /^[.#]/.test(ab) || ab === '!') && !/<[^<>]*$/.test(v.slice(0, s))) { sug = {list:[it(ab, 'emmet', '', emmetOf(ab))], from:s - ab.length, word:ab}; sel = 0; accept(); }
        else insert('  ');
      }
      else insert('  ');
    } else if (e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      const line = v.slice(v.lastIndexOf('\n', s - 1) + 1, s);
      const ind = line.match(/^\s*/)[0];
      const opens = /[{([]$/.test(line.trimEnd()) || (lang === 'html' && /<([a-z][\w-]*)(\s[^<>]*)?>\s*$/i.test(line) && !/<\/[^>]+>\s*$/.test(line) && !/<(img|br|hr|input|meta|link|!DOCTYPE)\b/i.test(line.match(/<[^<]*$/)?.[0] || ''));
      if (opens && (/[})\]]/.test(next) || (lang === 'html' && v.slice(en).startsWith('</')))) { insert('\n' + ind + '  \n' + ind); const p = ta.selectionStart - ind.length - 1; ta.setSelectionRange(p, p); caret(); }
      else insert('\n' + ind + (opens ? '  ' : ''));
    } else if (mod && e.key === '/') {
      e.preventDefault(); comment();
    } else if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key) || (!sug && ['ArrowUp', 'ArrowDown'].includes(e.key))) close();
  });
  ta.addEventListener('input', e => {
    paint(); caret(); cb.change();
    if (e.isComposing) return;
    const ch = ta.value[ta.selectionStart - 1] || '';
    if (/^delete/.test(e.inputType || '')) { if (sug) open(); return; }
    if (e.inputType === 'insertFromPaste' || e.inputType === 'historyUndo' || e.inputType === 'historyRedo') return close();
    if (/[\w$!-]/.test(ch) || (ch === '.' ) || (ch === '<' && lang === 'html') || (ch === ':' && lang === 'css') || (ch === ' ' && (lang === 'html' || lang === 'sh' || sug)) || '"\'#'.includes(ch)) open(); else close();
  });
  ta.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== ta) close(); }, 100));
  ['keyup', 'click', 'focus', 'blur', 'select'].forEach(ev => ta.addEventListener(ev, () => setTimeout(caret)));
  ta.addEventListener('mousedown', close);
  body.addEventListener('scroll', () => { if (sug) place(); });
  return {el:box, ta, name, lang, get:() => ta.value, dirty:() => ta.value !== initial, set:v => { ta.value = v; paint(); close(); }, base:v => { initial = v; }, focus:() => { ta.focus({preventScroll:true}); caret(); },
    comment:() => { if (!ta.readOnly) { ta.focus(); comment(); } }, suggest:() => { ta.focus(); open(true); }, selectLine:() => gotoLine(ta.value.slice(0, ta.selectionStart).split('\n').length - 1, true)};
}

const SVG = (d, extra = '') => { const s = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>${extra}`; const w = el('span'); w.innerHTML = s; return w.firstChild; };
const IC = {
  files:'<path d="M14 3H7a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z"/><path d="M14 3v4h4"/><path d="M4 7v13a1 1 0 0 0 1 1h9"/>',
  search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5.5 5.5"/>',
  git:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M18 10c0 4-6 3-11.2 7.5"/>',
  run:'<path d="M8 5v14l11-7z"/>',
  split:'<rect x="3.5" y="4.5" width="17" height="15" rx="1"/><path d="M12 4.5v15"/>',
  doc:'<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  wmin:'<path d="M6 17h12"/>',
  wmax:'<rect x="5" y="5" width="14" height="14" rx="1"/>',
  wres:'<rect x="4" y="8" width="12" height="12" rx="1"/><path d="M8 8V5h11v11h-3"/>'
};
let edSeq = 0;

function editor(files, order, opts){
  const uid = 've' + (++edSeq), project = opts.project || 'proyek';
  const panes = {};
  const cb = {all:() => { order.forEach(n => files[n] = panes[n].get()); return files; }, change:() => { order.forEach(n => files[n] = panes[n].get()); refresh(); opts.onEdit && opts.onEdit(files); }, caret:(n, lang, ln, col) => setStatus(lang, ln, col)};
  order.forEach(n => { panes[n] = pane(n, files[n], opts, cb); panes[n].el.dataset.uid = uid + '-' + order.indexOf(n); });
  const imgs = () => [...new Set(Object.values(files).join('\n').match(/images\/[\w.-]+/g) || [])].filter(k => ASSETS[k]).sort();
  const imgPanes = {};
  const imgPane = k => imgPanes[k] || (imgPanes[k] = {name:k, img:true, el:el('div', {class:'vpane vimg', 'data-file':k}, el('div', {class:'vph'}, el('span', {class:'vico ii', text:'▣'}), el('span', {text:k})), el('div', {class:'vimgb'}, el('img', {src:ASSETS[k], alt:'Pratinjau ' + k})))});
  // panel tambahan (TUGAS.md, Target): bukan berkas kode, tetapi bisa dibuka sebagai tab
  const xPanes = {};
  const kindOf = n => xPanes[n] ? xPanes[n].kind : n.startsWith('images/') ? 'img' : langOf(n);
  const iconOf = n => ICON[kindOf(n)] || ICON.sh;
  const docName = () => Object.keys(xPanes).find(k => xPanes[k].doc);
  let docSide = false;
  const pick = () => order.find(n => /TODO/.test(files[n])) || (order.includes('index.html') ? 'index.html' : order[0]);
  let tabs = [...order], active = opts.active || pick(), split = false, side = 'files';

  const status = el('div', {class:'vstatus'});
  const setStatus = (lang, ln, col) => status.replaceChildren(...[el('span', {class:'vrem', text:'><'}), el('span', {text:'⎇ main'}), el('span', {class:'vgrow'}), lang === 'md' || lang === 'tgt' ? null : el('span', {text:`Ln ${ln}, Col ${col}`}), el('span', {class:'vhide', text:'Spasi: 2'}), el('span', {class:'vhide', text:'UTF-8'}), el('span', {class:'vhide', text:'LF'}), el('span', {text:LANGNAME[lang] || 'Teks'}), order.some(n => /\.html$/.test(n)) ? el('span', {class:'vhide', text:'⦿ Port : 5500'}) : null].filter(Boolean));

  const tabBar = el('div', {class:'vtabs', role:'tablist', 'aria-label':'Berkas terbuka'});
  const crumb = el('div', {class:'vcrumb'});
  const stack = el('div', {class:'vstack'}, ...order.map(n => panes[n].el));
  const empty = el('div', {class:'vempty'}, el('div', {class:'vlogo', text:'⟨/⟩'}), el('p', {text:'Buka berkas dari Explorer di sebelah kiri.'}));
  const splitBtn = el('button', {class:'vact2', type:'button', title:'Pisahkan editor (tampilkan berkas berdampingan)', 'aria-label':'Pisahkan editor', 'aria-pressed':'false', onclick:() => { split = !split; refresh(); }}, SVG(IC.split));
  const runBtn = el('button', {class:'vact2', type:'button', title:'Jalankan (Ctrl+S)', 'aria-label':'Jalankan', onclick:() => opts.onSave && opts.onSave()}, SVG(IC.run));
  const docBtn = el('button', {class:'vact2', type:'button', hidden:'', title:'Tampilkan TUGAS.md di samping kode', 'aria-label':'Tampilkan TUGAS.md di samping kode', 'aria-pressed':'false', onclick:() => { docSide = !docSide; refresh(); }}, SVG(IC.doc));
  const checkBtn = opts.onCheck ? el('button', {class:'vcheck', type:'button', title:'Periksa hasil (Ctrl+Enter)', onclick:() => opts.onCheck()}, SVG(IC.check), el('span', {text:'Periksa'})) : null;
  const tabAct = el('div', {class:'vtabact'}, docBtn, splitBtn, runBtn, checkBtn);
  const edArea = el('div', {class:'veditor'}, el('div', {class:'vtabrow'}, tabBar, tabAct), crumb, stack, empty);

  const sideBox = el('div', {class:'vside'});
  const actBtn = (k, label, badge) => el('button', {class:'vab', type:'button', 'data-k':k, title:label, 'aria-label':label, onclick:() => { if (side === k && !sideBox.hidden) sideBox.hidden = true; else { side = k; sideBox.hidden = false; } refresh(); }}, SVG(IC[k]), badge || null);
  const badge = el('span', {class:'vbadge', hidden:''});
  const acts = el('div', {class:'vacts'}, actBtn('files', 'Explorer'), actBtn('search', 'Cari'), actBtn('git', 'Source Control', badge));
  const main = el('div', {class:'vmain'}, acts, sideBox, edArea);
  // ---- menu, Quick Open ----
  const drop = el('div', {class:'vdrop', role:'menu', hidden:''});
  let dropBtn = null;
  const outside = e => { if (!drop.contains(e.target) && !title.contains(e.target)) closeDrop(); };
  const closeDrop = () => { drop.hidden = true; if (dropBtn) dropBtn.classList.remove('on'); dropBtn = null; document.removeEventListener('pointerdown', outside, true); };
  const cur = () => active && panes[active];
  const withPane = f => () => { const p = cur(); if (p) { p.focus(); f(p); } };
  const save = () => opts.onSave && opts.onSave();
  const MENUS = {
    File: () => [['Buka cepat…', 'Ctrl+P', quick], ['Simpan & jalankan', 'Ctrl+S', save], '-', ['Tutup editor', '', () => active && closeTab(active)]],
    Edit: () => [['Urungkan', 'Ctrl+Z', withPane(p => { document.execCommand('undo'); p.ta.setSelectionRange(p.ta.selectionEnd, p.ta.selectionEnd); })], ['Ulangi', 'Ctrl+Y', withPane(p => { document.execCommand('redo'); p.ta.setSelectionRange(p.ta.selectionEnd, p.ta.selectionEnd); })], '-', ['Komentar baris', 'Ctrl+/', withPane(p => p.comment())], ['Saran kode', 'Ctrl+Space', withPane(p => p.suggest())], '-', ['Cari di semua berkas', '', () => showSide('search')]],
    Selection: () => [['Pilih semua', 'Ctrl+A', withPane(p => p.ta.select())], ['Pilih baris', '', withPane(p => p.selectLine())]],
    View: () => [['Explorer', '', () => showSide('files')], ['Cari', '', () => showSide('search')], ['Source Control', '', () => showSide('git')], ['Tampilkan/sembunyikan sidebar', 'Ctrl+B', toggleSide], '-', [split ? 'Gabungkan editor' : 'Pisahkan editor', '', () => { split = !split; refresh(); }], ...(docName() ? [[docSide ? 'Sembunyikan TUGAS.md di samping' : 'TUGAS.md di samping kode', '', () => { docSide = !docSide; refresh(); }]] : []), [wstate === 'max' ? 'Kembalikan ukuran editor' : 'Maksimalkan editor', 'F11', () => setW(wstate === 'max' ? 'normal' : 'max')], ...(opts.viewMenu ? ['-', ...opts.viewMenu()] : [])],
    Go: () => [...Object.keys(xPanes), ...order, ...imgs()].map(n => ['Ke ' + n, '', () => go(n)]),
    Run: () => [['Jalankan', 'Ctrl+S', save], ...(opts.onCheck ? [['Periksa hasil', 'Ctrl+Enter', () => opts.onCheck()]] : [])],
    Terminal: () => [['Jalankan kode', 'Ctrl+S', save]],
    Help: () => [['Ctrl+Space', 'saran kode', null], ['Tab', 'Emmet, mis. p.kelas', null], ['Ctrl+/', 'komentar', null], ['Ctrl+P', 'buka berkas', null], ['Ctrl+B', 'sidebar', null], ['Ctrl+S', 'jalankan', null]]
  };
  const showDrop = (btn, items, center) => {
    if (dropBtn === btn && !drop.hidden) return closeDrop();
    closeDrop(); dropBtn = btn; btn.classList.add('on');
    drop.replaceChildren(...items.map(x => {
      if (x === '-') return el('div', {class:'vdsep'});
      if (typeof x === 'string') return el('div', {class:'vdh', text:x});
      if (!x[2]) return el('div', {class:'vdi info'}, el('span', {class:'vdl', text:x[0]}), el('span', {class:'vdk', text:x[1]}));
      return el('button', {class:'vdi', type:'button', role:'menuitem', onmousedown:e => e.preventDefault(), onclick:() => { closeDrop(); x[2](); }}, el('span', {class:'vdl', text:x[0]}), el('span', {class:'vdk', text:x[1]}));
    }));
    place(btn, center);
  };
  const place = (btn, center) => {
    drop.hidden = false;
    const rr = root.getBoundingClientRect(), br = btn.getBoundingClientRect();
    let left = center ? br.left + br.width / 2 - drop.offsetWidth / 2 - rr.left : br.left - rr.left;
    left = Math.max(6, Math.min(left, rr.width - drop.offsetWidth - 6));
    drop.style.left = left + 'px'; drop.style.top = (br.bottom - rr.top + 2) + 'px';
    document.addEventListener('pointerdown', outside, true);
  };
  const go = n => { if (n.startsWith('images/')) imgPane(n); openFile(n); };
  const quick = () => {
    const btn = cmdBtn;
    if (dropBtn === btn && !drop.hidden) return closeDrop();
    closeDrop(); dropBtn = btn; btn.classList.add('on');
    const inp = el('input', {class:'vsearch', type:'text', placeholder:'Ketik nama berkas', 'aria-label':'Buka cepat berkas', autocomplete:'off', spellcheck:'false'});
    const list = el('div', {role:'listbox'});
    let qi = 0, found = [];
    const draw = () => {
      found = [...Object.keys(xPanes), ...order, ...imgs()].filter(n => n.toLowerCase().includes(inp.value.trim().toLowerCase()));
      qi = Math.max(0, Math.min(qi, found.length - 1));
      list.replaceChildren(...(found.length ? found.map((n, i) => { const ic = iconOf(n); return el('button', {class:'vdi' + (i === qi ? ' on' : ''), type:'button', role:'option', onmousedown:e => e.preventDefault(), onclick:() => { closeDrop(); go(n); }}, el('span', {class:'vico ' + ic[1], text:ic[0]}), el('span', {class:'vdl', text:n})); }) : [el('div', {class:'vnote', text:'Tidak ada berkas yang cocok.'})]));
    };
    inp.addEventListener('input', () => { qi = 0; draw(); });
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); qi = (qi + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % Math.max(1, found.length); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); const n = found[qi]; closeDrop(); if (n) go(n); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeDrop(); const p = cur(); if (p) p.focus(); }
    });
    drop.replaceChildren(inp, list); draw(); place(btn, true);
    setTimeout(() => inp.focus());
  };
  const menuBtns = Object.keys(MENUS).map(k => el('button', {class:'vmb', type:'button', 'aria-haspopup':'menu', onclick:e => showDrop(e.currentTarget, MENUS[k]())}, k));
  const hamBtn = el('button', {class:'vham', type:'button', title:'Menu', 'aria-label':'Menu', 'aria-haspopup':'menu', onclick:e => showDrop(e.currentTarget, ['FILE', ...MENUS.File(), 'EDIT', ...MENUS.Edit(), 'VIEW', ...MENUS.View(), 'GO', ...MENUS.Go(), 'BANTUAN', ...MENUS.Help()])}, '☰');
  const cmdBtn = el('button', {class:'vcmd', type:'button', title:'Buka cepat berkas (Ctrl+P)', onclick:quick}, '⌕ ' + project);
  // ---- maksimalkan / lipat jendela editor ----
  let wstate = 'normal';
  const dotY = el('i', {title:'Lipat editor', onclick:() => setW(wstate === 'min' ? 'normal' : 'min')});
  const dotG = el('i', {title:'Maksimalkan editor', onclick:() => setW(wstate === 'max' ? 'normal' : 'max')});
  const bFold = el('button', {class:'vwb', type:'button', title:'Lipat editor', 'aria-label':'Lipat editor', onclick:() => setW(wstate === 'min' ? 'normal' : 'min')}, SVG(IC.wmin));
  const bMaxE = el('button', {class:'vwb', type:'button', title:'Maksimalkan editor', 'aria-label':'Maksimalkan editor', onclick:() => setW(wstate === 'max' ? 'normal' : 'max')}, SVG(IC.wmax));
  const foldHint = el('button', {class:'vfoldhint', type:'button', onclick:() => setW('normal')}, 'Editor dilipat · klik untuk membuka');
  const title = el('div', {class:'vtitle', ondblclick:e => { if (!e.target.closest('button, .vdots')) setW(wstate === 'max' ? 'normal' : 'max'); }}, el('span', {class:'vdots'}, el('i', {class:'vdr'}), dotY, dotG), hamBtn, el('span', {class:'vmenu'}, ...menuBtns), foldHint, cmdBtn, el('span', {class:'vhint', text:opts.editable === false ? '' : 'Ctrl+Space saran · Ctrl+S jalankan'}), el('span', {class:'vwin'}, bFold, bMaxE));
  // pegangan di tepi bawah untuk mengubah tinggi jendela editor (diingat di browser)
  const ED_KEY = 'frm-editor-v1';
  const edPref = () => { try { return JSON.parse(localStorage.getItem(ED_KEY) || '{}') || {}; } catch (e) { return {}; } };
  const hKey = () => root.classList.contains('vweb') ? 'hw' : 'h';
  const applyH = () => { const v = edPref()[hKey()]; main.style.height = v ? v + 'px' : ''; };
  const saveH = v => { try { const p = edPref(); if (v) p[hKey()] = v; else delete p[hKey()]; localStorage.setItem(ED_KEY, JSON.stringify(p)); } catch (e) {} };
  const grip = el('div', {class:'vgrip', role:'separator', 'aria-orientation':'horizontal', 'aria-label':'Ubah tinggi editor (panah atas/bawah; klik dua kali untuk ukuran awal)', tabindex:'0', title:'Seret untuk mengubah tinggi editor · klik dua kali untuk ukuran awal'});
  const setMainH = v => { const h = Math.round(Math.min(Math.max(v, 240), 1000)); main.style.height = h + 'px'; return h; };
  grip.addEventListener('pointerdown', e => {
    if (e.button > 0) return; e.preventDefault();
    const sy = e.clientY, h0 = main.offsetHeight; let last = h0;
    try { grip.setPointerCapture(e.pointerId); } catch (er) {}
    root.classList.add('vdragging'); grip.classList.add('on');
    const mv = ev => { last = setMainH(h0 + ev.clientY - sy); };
    const up = () => { grip.removeEventListener('pointermove', mv); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up); root.classList.remove('vdragging'); grip.classList.remove('on'); saveH(last); };
    grip.addEventListener('pointermove', mv); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
  });
  grip.addEventListener('dblclick', () => { main.style.height = ''; saveH(0); });
  grip.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); saveH(setMainH(main.offsetHeight + (e.key === 'ArrowDown' ? 30 : -30))); } });
  const root = el('div', {class:'vsc' + (opts.editable === false ? ' ro' : '')}, title, main, status, grip, drop);
  const narrow = () => root.classList.contains('narrow');
  const setW = s => {
    const was = wstate; wstate = s;
    root.classList.toggle('vmaxed', s === 'max'); root.classList.toggle('vfolded', s === 'min');
    document.documentElement.classList.toggle('vsc-max-open', !!document.querySelector('.vsc.vmaxed'));
    const ml = s === 'max' ? 'Kembalikan ukuran editor' : 'Maksimalkan editor', fl = s === 'min' ? 'Buka editor' : 'Lipat editor';
    bMaxE.replaceChildren(SVG(s === 'max' ? IC.wres : IC.wmax)); bMaxE.title = ml; bMaxE.setAttribute('aria-label', ml); dotG.title = ml;
    bFold.title = fl; bFold.setAttribute('aria-label', fl); dotY.title = fl;
    if (s === 'max' && was !== 'max' && docName() && !narrow() && !root.dataset.docAuto) { root.dataset.docAuto = '1'; docSide = true; }
    refresh();
    if (s === 'normal' && was === 'max') root.scrollIntoView({block:'nearest'});
    if (s !== 'min') { const p = cur(); if (p) setTimeout(() => p.focus()); }
  };
  root.__restore = () => setW('normal');
  const showSide = k => { side = k; sideBox.hidden = false; refresh(); if (k === 'search') setTimeout(() => searchIn.focus()); };
  const toggleSide = () => { sideBox.hidden = !sideBox.hidden; refresh(); };
  const hideSide = () => { sideBox.hidden = true; acts.querySelectorAll('.vab').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); };

  const openFile = n => { if (!tabs.includes(n)) tabs.push(n); active = n; if (xPanes[n] && xPanes[n].doc) docSide = false; refresh(); const p = panes[n]; if (p) setTimeout(() => p.focus()); };
  const closeTab = n => { const i = tabs.indexOf(n); tabs.splice(i, 1); if (active === n) active = tabs[Math.min(i, tabs.length - 1)] || null; refresh(); };
  const row = (n, depth, extra) => {
    const ic = iconOf(n);
    return el('button', {class:'vfile' + (n === active ? ' on' : ''), type:'button', style:`padding-left:${10 + depth * 12}px`, onclick:() => { if (narrow()) sideBox.hidden = true; if (n.startsWith('images/')) imgPane(n); openFile(n); }},
      el('span', {class:'vico ' + ic[1], text:ic[0]}), el('span', {class:'vfn', text:n.split('/').pop()}), extra || null);
  };
  let q = '';
  const searchIn = el('input', {class:'vsearch', type:'search', placeholder:'Cari', 'aria-label':'Cari di semua berkas', oninput:() => { q = searchIn.value; drawSide(); }});
  const drawSide = () => {
    const hd = t => el('div', {class:'vsh', text:t});
    if (side === 'files') {
      const im = imgs();
      sideBox.replaceChildren(...[hd('EXPLORER'), el('div', {class:'vproj', text:'⌄ ' + project.toUpperCase()}), ...Object.keys(xPanes).filter(k => xPanes[k].explorer).map(k => row(k, 1)), ...order.map(n => row(n, 1, panes[n].dirty() ? el('span', {class:'vm', text:'M'}) : null)),
        im.length ? el('div', {class:'vfold', style:'padding-left:22px', text:'⌄ images'}) : null, ...im.map(k => row(k, 2))].filter(Boolean));
    } else if (side === 'search') {
      const res = [];
      if (q) order.forEach(n => panes[n].get().split('\n').forEach((l, i) => { const k = l.toLowerCase().indexOf(q.toLowerCase()); if (k >= 0) res.push([n, i, k, l]); }));
      const list = el('div', {class:'vres'}, ...res.slice(0, 40).map(([n, i, k, l]) => el('button', {class:'vfile', type:'button', onclick:() => { if (narrow()) sideBox.hidden = true; openFile(n); const p = panes[n], off = p.get().split('\n').slice(0, i).join('\n').length + (i ? 1 : 0) + k; setTimeout(() => { p.ta.focus(); p.ta.setSelectionRange(off, off + q.length); const b = p.el.querySelector('.vbody'); b.scrollTop = Math.max(0, i * 20 - 60); }); }},
        el('span', {class:'vico ' + ICON[langOf(n)][1], text:ICON[langOf(n)][0]}), el('span', {class:'vfn'}, el('small', {text:n + ':' + (i + 1) + '  '}), l.trim().slice(0, 40)))));
      sideBox.replaceChildren(hd('CARI'), searchIn, el('div', {class:'vnote', text:q ? `${res.length} hasil` : 'Ketik kata untuk mencari di semua berkas.'}), list);
    } else {
      const ch = order.filter(n => panes[n].dirty());
      sideBox.replaceChildren(hd('SOURCE CONTROL'), el('div', {class:'vnote', text:ch.length ? 'Perubahan dibanding kode awal:' : 'Belum ada perubahan dari kode awal.'}), ...ch.map(n => row(n, 0, el('span', {class:'vm', text:'M'}))));
    }
  };
  const refresh = () => {
    const nd = order.filter(n => panes[n].dirty()).length;
    badge.hidden = !nd; badge.textContent = nd;
    acts.querySelectorAll('.vab').forEach(b => { b.classList.toggle('on', b.dataset.k === side && !sideBox.hidden); b.setAttribute('aria-pressed', String(b.dataset.k === side && !sideBox.hidden)); });
    if (!sideBox.hidden && !(side === 'search' && sideBox.contains(document.activeElement))) drawSide();
    const dn = docName(), showDoc = !!(docSide && dn && active && active !== dn && !split && !narrow());
    if (docSide && dn && !tabs.includes(dn)) tabs.unshift(dn);
    docBtn.hidden = !dn; docBtn.setAttribute('aria-pressed', String(showDoc)); docBtn.classList.toggle('on', showDoc);
    tabBar.replaceChildren(...tabs.map(n => {
      const ic = iconOf(n), dirty = panes[n] && panes[n].dirty();
      return el('div', {class:'vtb' + (n === active ? ' on' : '') + (dirty ? ' dirty' : '') + (showDoc && n === dn ? ' side' : ''), role:'tab', 'aria-selected':String(n === active), tabindex:'0', title:n, onclick:() => openFile(n), onkeydown:e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFile(n); } }},
        el('span', {class:'vico ' + ic[1], text:ic[0]}), el('span', {text:n.split('/').pop()}),
        el('button', {class:'vx', type:'button', 'aria-label':'Tutup ' + n, title:'Tutup', onclick:e => { e.stopPropagation(); closeTab(n); }}, el('span', {class:'vxd', text:'●'}), el('span', {class:'vxx', text:'×'})));
    }));
    const onTab = tabBar.querySelector('.vtb.on');
    if (onTab && tabBar.clientWidth) { const tr = tabBar.getBoundingClientRect(), r = onTab.getBoundingClientRect(); if (r.left < tr.left) tabBar.scrollLeft -= tr.left - r.left; else if (r.right > tr.right) tabBar.scrollLeft += r.right - tr.right; }
    [...Object.values(imgPanes), ...Object.values(xPanes)].forEach(p => { if (!stack.contains(p.el)) stack.append(p.el); });
    stack.classList.toggle('docside', showDoc);
    stack.classList.toggle('split', split && tabs.length > 1);
    splitBtn.setAttribute('aria-pressed', String(split)); splitBtn.classList.toggle('on', split);
    stack.querySelectorAll('.vpane').forEach(p => { const n = p.dataset.file; p.hidden = split && tabs.length > 1 ? !tabs.includes(n) : !(n === active || (showDoc && n === dn)); p.classList.toggle('on', n === active); });
    if (active && xPanes[active]) setStatus(xPanes[active].kind, 1, 1);
    empty.hidden = !!active; stack.hidden = !active;
    crumb.replaceChildren(...(active ? [el('span', {text:project}), el('span', {class:'vsep', text:'›'}), el('span', {class:'vico ' + iconOf(active)[1], text:iconOf(active)[0]}), el('span', {text:active})] : []));
  };
  // sidebar di layar sempit menutup saat area editor disentuh
  edArea.addEventListener('pointerdown', () => { if (narrow() && !sideBox.hidden) hideSide(); });
  // klik breadcrumb / area kosong baris tab -> kembali mengetik di berkas aktif
  crumb.addEventListener('mousedown', e => { const p = cur(); if (p) { e.preventDefault(); p.focus(); } });
  tabBar.addEventListener('mousedown', e => { if (e.target === tabBar) { const p = cur(); if (p) { e.preventDefault(); p.focus(); } } });
  stack.addEventListener('focusin', e => { const p = e.target.closest('.vpane'); if (!p || p.dataset.file === active) return; if (stack.classList.contains('docside') && xPanes[p.dataset.file] && xPanes[p.dataset.file].doc) return; active = p.dataset.file; refresh(); });
  root.addEventListener('keydown', e => {
    const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (mod && k === 's') { e.preventDefault(); save(); }
    else if (mod && k === 'p') { e.preventDefault(); quick(); }
    else if (mod && k === 'b') { e.preventDefault(); toggleSide(); }
    else if (e.key === 'Escape' && !drop.hidden) { e.preventDefault(); closeDrop(); const p = cur(); if (p) p.focus(); }
    else if (e.key === 'Escape' && narrow() && !sideBox.hidden && !e.target.closest('.vcode')) { hideSide(); const p = cur(); if (p) p.focus(); }
    else if (e.key === 'Escape' && wstate === 'max' && !e.defaultPrevented) { e.preventDefault(); setW('normal'); }
    else if (mod && e.key === 'Enter' && opts.onCheck) { e.preventDefault(); opts.onCheck(); }
    else if (e.key === 'F11') { e.preventDefault(); setW(wstate === 'max' ? 'normal' : 'max'); }
  });
  const addPane = (name, content, o = {}) => {
    const kind = o.kind || 'md', ic = ICON[kind];
    const box = el('div', {class:'vpane vxp ' + (o.doc ? 'vdocp' : 'vtgtp'), 'data-file':name}, el('div', {class:'vph'}, el('span', {class:'vico ' + ic[1], text:ic[0]}), el('span', {text:name})), el('div', {class:'vxbody'}, content));
    xPanes[name] = {name, el:box, kind, doc:!!o.doc, explorer:!!o.explorer};
    if (o.first) tabs.unshift(name); else if (o.tab) tabs.push(name);
    stack.append(box); refresh();
    return box;
  };
  new ResizeObserver(([en]) => { const w = en.contentRect.width; root.classList.toggle('narrow', w < 640); if (!root.dataset.sized && w) { root.dataset.sized = '1'; if (w < 640) { sideBox.hidden = true; refresh(); } } }).observe(root);
  refresh();
  applyH();
  setStatus(langOf(active || order[0]), 1, 1);
  return {el:root, get:() => cb.all(), set:f => { order.forEach(n => { files[n] = f[n] ?? ''; panes[n].set(files[n]); panes[n].base(files[n]); }); refresh(); },
    load:f => { order.forEach(n => { if (typeof f[n] === 'string') { files[n] = f[n]; panes[n].set(f[n]); } }); refresh(); }, open:openFile,
    addPane, setDocSide:v => { docSide = !!v; refresh(); }, setWindow:setW,
    parts:{root, main, edArea, tabAct, narrow, applyH, focus:() => { const p = cur(); if (p) p.focus(); }}};
}

// ---------- Tampilan (iframe + konsol) ----------
function view(label, cls, opts){
  const id = 'pg' + (++pgId);
  const frame = el('iframe', {class:'pframe', title:label, name:id});
  const addr = el('span', {text:'localhost:5500'});
  const cons = el('div', {class:'pcons', 'aria-live':'polite'});
  const logs = [];
  sinks[id] = d => { logs.push({k:d.k, t:d.t}); if (!opts.quiet) cons.hidden = false; cons.append(el('div', {class:'cl-' + d.k, text:d.t})); cons.scrollTop = cons.scrollHeight; };
  const size = () => { try { const d = frame.contentDocument; const hgt = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0); frame.style.height = Math.min(opts.maxH || 420, Math.max(opts.minH || 110, hgt + 4)) + 'px'; } catch (e) {} };
  let loaded = Promise.resolve();
  const run = files => {
    logs.length = 0; cons.replaceChildren(el('div', {class:'cl-head', text:'Konsol'})); cons.hidden = !opts.console;
    loaded = new Promise(res => { frame.onload = () => { size(); try { addr.textContent = (frame.contentDocument.title || 'Tanpa judul') + '  ·  localhost:5500'; } catch (e) {} setTimeout(() => { size(); res(); }, 280); }; });
    frame.srcdoc = buildDoc(files, id, opts.prelude || '');
    return loaded;
  };
  const elv = el('div', {class:'pview ' + (cls || '')}, el('div', {class:'plabel', text:label}), el('div', {class:'brow'}, el('div', {class:'bb'}, el('i'), el('i'), el('i'), addr), frame), cons);
  return {el:elv, frame, logs, run, ready:() => loaded};
}

// ---------- Mini browser + konsol di dalam editor ----------
const BR_KEY = 'frm-browser-v1';
const brPref = () => { try { return JSON.parse(localStorage.getItem(BR_KEY) || '{}') || {}; } catch (e) { return {}; } };
const brSave = p => { try { localStorage.setItem(BR_KEY, JSON.stringify(p)); } catch (e) {} };
const BIC = {
  reload:'<path d="M19 12a7 7 0 1 1-2.05-4.95"/><path d="M19 4v4h-4"/>',
  pin:'<path d="M9 4h6l-1 6 3 3H7l3-3z"/><path d="M12 13v7"/>',
  max:'<rect x="5" y="5" width="14" height="14" rx="1"/>',
  restore:'<rect x="4" y="8" width="12" height="12" rx="1"/><path d="M8 8V5h11v11h-3"/>',
  min:'<path d="M6 17h12"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  browser:'<rect x="3" y="4.5" width="18" height="15" rx="1.5"/><path d="M3 8.5h18"/>',
  clear:'<circle cx="12" cy="12" r="7.5"/><path d="M6.7 17.3 17.3 6.7"/>',
  chev:'<path d="m7 10 5 5 5-5"/>'
};

// ---------- Pemutar web ----------
E.webPlay = (start, opts = {}) => {
  const files = {...start};
  const order = ['index.html', 'style.css', 'index.js', ...Object.keys(files).filter(n => !['index.html', 'style.css', 'index.js'].includes(n))].filter(n => files[n] != null);
  const id = 'pg' + (++pgId);
  const logs = [];
  const tgt = opts.target ? view('Target', 'tgt', {...opts, ...(opts.targetConsole === false ? {console:false, quiet:true} : {}), ...(opts.targetPrelude ? {prelude:opts.targetPrelude} : {})}) : null;
  const play = {};
  let t = null;

  // ---- panel CONSOLE (di bawah kode, seperti VS Code / Scrimba) ----
  const conBody = el('div', {class:'vconb', role:'log', 'aria-live':'polite', 'aria-label':'Keluaran konsol'});
  const conCount = el('span', {class:'vconn', hidden:''});
  let conOpen = !!opts.console, unseen = 0, hasOut = false;
  const updCount = () => { conCount.hidden = !unseen || conOpen; conCount.textContent = String(unseen); };
  const conEmpty = () => { hasOut = false; conBody.replaceChildren(el('div', {class:'vcone', text:'Belum ada keluaran. Gunakan console.log() untuk menampilkan nilai di sini.'})); };
  const conToggle = el('button', {class:'vconbtn vcontg', type:'button', title:'Buka/tutup konsol (Ctrl+`)', 'aria-label':'Buka atau tutup konsol', onclick:() => setCon(!conOpen)}, SVG(BIC.chev));
  const conClear = el('button', {class:'vconbtn', type:'button', title:'Bersihkan konsol', 'aria-label':'Bersihkan konsol', onclick:() => { logs.length = 0; unseen = 0; conEmpty(); updCount(); }}, SVG(BIC.clear));
  const conHead = el('div', {class:'vconh', onclick:e => { if (!e.target.closest('button')) setCon(!conOpen); }}, el('span', {class:'vcont', text:'CONSOLE'}), conCount, el('span', {class:'vgrow'}), conClear, conToggle);
  const sash = el('div', {class:'vconsash', role:'separator', 'aria-orientation':'horizontal', 'aria-label':'Ubah tinggi konsol (panah atas/bawah)', tabindex:'0', title:'Seret untuk mengubah tinggi konsol'});
  const con = el('div', {class:'vcon'}, sash, conHead, conBody);
  const conMax = () => Math.max(60, (P.edArea.clientHeight || 300) - 130);
  const setConH = v => { const hh = Math.round(Math.min(Math.max(v, 50), conMax())); conBody.style.height = hh + 'px'; return hh; };
  const saveConH = v => brSave({...brPref(), conH:v});
  sash.addEventListener('pointerdown', e => {
    if (e.button > 0) return; e.preventDefault();
    if (!conOpen) { conBody.style.height = '0px'; setCon(true); }
    const sy = e.clientY, h0 = conBody.offsetHeight; let last = h0;
    try { sash.setPointerCapture(e.pointerId); } catch (er) {}
    P.root.classList.add('vdragging'); sash.classList.add('on');
    const mv = ev => { last = setConH(h0 - (ev.clientY - sy)); };
    const up = () => { sash.removeEventListener('pointermove', mv); sash.removeEventListener('pointerup', up); sash.removeEventListener('pointercancel', up); P.root.classList.remove('vdragging'); sash.classList.remove('on');
      if (last <= 55) { setCon(false); conBody.style.height = (brPref().conH || 128) + 'px'; } else saveConH(last); };
    sash.addEventListener('pointermove', mv); sash.addEventListener('pointerup', up); sash.addEventListener('pointercancel', up);
  });
  sash.addEventListener('keydown', e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); if (!conOpen) setCon(true); saveConH(setConH(conBody.offsetHeight + (e.key === 'ArrowUp' ? 20 : -20))); } });
  const setCon = v => { conOpen = v; con.classList.toggle('open', v); conToggle.setAttribute('aria-expanded', String(v)); if (v) { unseen = 0; conBody.scrollTop = conBody.scrollHeight; } updCount(); };
  sinks[id] = d => {
    if (!hasOut) { conBody.replaceChildren(); hasOut = true; }
    logs.push({k:d.k, t:d.t});
    conBody.append(el('div', {class:'cl-' + d.k, text:d.t}));
    conBody.scrollTop = conBody.scrollHeight;
    if (!conOpen) { unseen++; updCount(); }
  };
  conEmpty(); setCon(conOpen);

  // ---- mini browser ----
  const frame = el('iframe', {class:'vbrf', title:'Preview hasil kode', name:id});
  const addr = el('span', {class:'vbraddr', text:'localhost:5500'});
  let loaded = Promise.resolve();
  const run = () => {
    logs.length = 0; unseen = 0; conEmpty(); updCount();
    loaded = new Promise(res => { frame.onload = () => { try { addr.textContent = (frame.contentDocument.title || 'Tanpa judul') + '  ·  localhost:5500'; } catch (e) {} setTimeout(res, 280); }; });
    frame.srcdoc = buildDoc(ed.get(), id);
    return loaded;
  };
  const ib = (k, label, fn) => el('button', {class:'vbrb', type:'button', title:label, 'aria-label':label, onclick:e => { e.stopPropagation(); fn(); }}, SVG(BIC[k]));
  const toggleOpen = () => setMode(mode === 'closed' || mode === 'min' ? base : 'closed');
  const bReload = ib('reload', 'Muat ulang preview', () => run());
  const bPin = ib('pin', 'Sematkan di samping editor', () => setMode(base === 'pinned' && mode !== 'max' ? 'float' : 'pinned'));
  const bMax = ib('max', 'Perbesar', () => setMode(mode === 'max' ? base : 'max'));
  const bMin = ib('min', 'Kecilkan', () => setMode('min'));
  const bClose = ib('close', 'Tutup (buka lagi: Ctrl+L)', () => setMode('closed'));
  const bar = el('div', {class:'vbrbar', ondblclick:e => { if (!e.target.closest('button')) setMode(mode === 'max' ? base : 'max'); }},
    el('span', {class:'vbrt'}, SVG(BIC.browser), el('span', {text:'Preview'})), addr, el('span', {class:'vbrbtns'}, bReload, bPin, bMax, bMin, bClose));
  const rsNW = el('div', {class:'vbrrs nw', 'aria-hidden':'true'}), rsSE = el('div', {class:'vbrrs se', 'aria-hidden':'true'});
  const splitter = el('div', {class:'vbrsplit', role:'separator', 'aria-orientation':'vertical', 'aria-label':'Ubah lebar preview (panah kiri/kanan)', tabindex:'0'});
  const win = el('div', {class:'vbr', role:'region', 'aria-label':'Preview'}, splitter, bar, el('div', {class:'vbrbody'}, frame), rsNW, rsSE);
  const chip = el('button', {class:'vbrchip', type:'button', title:'Tampilkan preview (Ctrl+L)', hidden:'', onclick:() => setMode(base)}, SVG(BIC.browser), el('span', {text:'Preview'}), SVG(BIC.max));
  const tbBtn = el('button', {class:'vact2', type:'button', title:'Preview (Ctrl+L)', 'aria-label':'Tampilkan atau tutup preview', 'aria-pressed':'true', onclick:toggleOpen}, SVG(BIC.browser));

  const ed = editor(files, order, {...opts, onSave:run,
    onEdit:() => { opts.onEdit && opts.onEdit(files); if (opts.live === false) return; clearTimeout(t); t = setTimeout(run, 650); },
    viewMenu:() => [[mode === 'closed' || mode === 'min' ? 'Tampilkan preview' : 'Tutup preview', 'Ctrl+L', toggleOpen], [mode === 'max' ? 'Kembalikan ukuran preview' : 'Perbesar preview', '', () => setMode(mode === 'max' ? base : 'max')], [base === 'pinned' ? 'Jadikan preview mengambang' : 'Sematkan preview di samping', '', () => setMode(base === 'pinned' ? 'float' : 'pinned')], [conOpen ? 'Tutup konsol' : 'Buka konsol', 'Ctrl+`', () => setCon(!conOpen)]]});
  const P = ed.parts;
  P.root.classList.add('vweb');
  P.applyH();
  if (brPref().conH) conBody.style.height = brPref().conH + 'px';
  P.tabAct.prepend(tbBtn);
  P.edArea.append(con);
  P.main.append(win, chip);

  // ---- mode & ukuran jendela ----
  const pref = brPref();
  let base = pref.base === 'pinned' ? 'pinned' : 'float', mode = base;
  let g = pref.g && typeof pref.g.w === 'number' ? pref.g : null;
  let pw = typeof pref.pw === 'number' ? pref.pw : .42;
  const AW = 44, MINW = 220, MINH = 150;
  const eff = () => (mode === 'pinned' && P.narrow()) ? 'float' : mode;
  const geo = () => {
    const W = P.main.clientWidth, H = P.main.clientHeight; if (!W || !H) return null;
    let w, h, x, y;
    if (!g || P.narrow()) { const n = P.narrow(); w = n ? W - AW - 12 : Math.max(300, Math.min(W * .45, 580)); h = Math.max(MINH, H * (n ? .55 : .6)); x = W - w - (n ? 6 : 14); y = H - h - 40; if (g && n) { y = g.y * H; } }
    else { w = g.w * W; h = g.h * H; x = g.x * W; y = g.y * H; }
    w = Math.min(Math.max(w, MINW), W - AW); h = Math.min(Math.max(h, MINH), H);
    x = Math.min(Math.max(x, AW), W - w); y = Math.min(Math.max(y, 0), H - h);
    return {x, y, w, h, W, H};
  };
  const place = () => {
    const m = eff(), n = P.narrow();
    win.className = 'vbr ' + m;
    win.hidden = m === 'min' || m === 'closed';
    chip.hidden = m !== 'min';
    win.removeAttribute('style');
    if (m === 'float') { const r = geo(); if (r) Object.assign(win.style, {left:r.x + 'px', top:r.y + 'px', width:r.w + 'px', height:r.h + 'px'}); }
    else if (m === 'pinned') { const W = P.main.clientWidth; if (W) win.style.width = Math.round(Math.min(Math.max(pw * W, MINW), W - AW - 200)) + 'px'; }
    bPin.hidden = n;
    const pinned = base === 'pinned' && m !== 'max';
    bPin.classList.toggle('on', pinned);
    const pl = pinned ? 'Lepas sematan (jadikan mengambang)' : 'Sematkan di samping editor';
    bPin.title = pl; bPin.setAttribute('aria-label', pl); bPin.setAttribute('aria-pressed', String(pinned));
    bMax.replaceChildren(SVG(m === 'max' ? BIC.restore : BIC.max));
    const ml = m === 'max' ? 'Kembalikan ukuran' : 'Perbesar';
    bMax.title = ml; bMax.setAttribute('aria-label', ml);
    tbBtn.setAttribute('aria-pressed', String(!win.hidden)); tbBtn.classList.toggle('on', !win.hidden);
  };
  const savePref = () => brSave({...brPref(), base, g, pw});
  const setMode = m => {
    if (m === 'float' || m === 'pinned') base = m;
    mode = m; place(); savePref();
    if (win.hidden && win.contains(document.activeElement)) P.focus();
  };

  // geser & ubah ukuran (mouse dan sentuh)
  const drag = (e, kind) => {
    if (e.button > 0) return;
    if (kind === 'move' && (e.target.closest('button') || eff() !== 'float')) return;
    if ((kind === 'nw' || kind === 'se') && eff() !== 'float') return;
    if (kind === 'split' && eff() !== 'pinned') return;
    e.preventDefault();
    const r0 = geo(); if (!r0) return;
    const sx = e.clientX, sy = e.clientY, w0 = win.offsetWidth, src = e.currentTarget;
    try { src.setPointerCapture(e.pointerId); } catch (er) {}
    P.root.classList.add('vdragging');
    const mv = ev => {
      const dx = ev.clientX - sx, dy = ev.clientY - sy, {W, H} = r0;
      if (kind === 'split') { pw = Math.min(Math.max((w0 - dx) / W, .2), .75); place(); return; }
      let {x, y, w, h} = r0;
      if (kind === 'move') { x += dx; y += dy; }
      else if (kind === 'se') { w = Math.min(w + dx, W - x); h = Math.min(h + dy, H - y); }
      else { const nx = Math.max(AW, Math.min(x + dx, x + w - MINW)), ny = Math.max(0, Math.min(y + dy, y + h - MINH)); w += x - nx; h += y - ny; x = nx; y = ny; }
      g = {x:x / W, y:y / H, w:Math.max(w, MINW) / W, h:Math.max(h, MINH) / H}; place();
    };
    const up = () => { src.removeEventListener('pointermove', mv); src.removeEventListener('pointerup', up); src.removeEventListener('pointercancel', up); P.root.classList.remove('vdragging'); savePref(); };
    src.addEventListener('pointermove', mv); src.addEventListener('pointerup', up); src.addEventListener('pointercancel', up);
  };
  bar.addEventListener('pointerdown', e => drag(e, 'move'));
  rsNW.addEventListener('pointerdown', e => drag(e, 'nw'));
  rsSE.addEventListener('pointerdown', e => drag(e, 'se'));
  splitter.addEventListener('pointerdown', e => drag(e, 'split'));
  splitter.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); pw = Math.min(Math.max(pw + (e.key === 'ArrowLeft' ? .03 : -.03), .2), .75); place(); savePref(); } });
  P.root.addEventListener('keydown', e => {
    const mod = e.ctrlKey || e.metaKey;
    if (e.key === 'Escape' && mode === 'max' && !e.defaultPrevented) { e.preventDefault(); setMode(base); return; }
    if (mod && e.key.toLowerCase() === 'l') { e.preventDefault(); toggleOpen(); }
    else if (mod && (e.key === '`' || e.code === 'Backquote')) { e.preventDefault(); setCon(!conOpen); }
  }, true);
  new ResizeObserver(() => requestAnimationFrame(place)).observe(P.main);
  // TUGAS.md dan Target sebagai tab di dalam editor
  if (opts.doc) ed.addPane('TUGAS.md', opts.doc, {kind:'md', doc:true, first:true, explorer:true});
  if (tgt) {
    const tp = view('Target', 'tgt', {...opts, console:false, quiet:true});
    ed.addPane('Target', tp.el, {kind:'tgt', tab:true});
    const run0 = tgt.run; tgt.run = f => { tp.run(f); return run0(f); };
  }
  place();

  // frame terpisah berukuran tetap khusus pemeriksaan, agar hasil tidak bergantung pada ukuran/keadaan preview
  const checkView = async () => {
    const box = el('div', {style:'position:fixed;left:-10000px;top:0;width:900px', 'aria-hidden':'true'});
    const v = view('Periksa', 'chk', opts);
    box.append(v.el); document.body.append(box);
    await v.run(ed.get()); await v.ready();
    return {frame:v.frame, logs:v.logs, files:() => ed.get(), run:() => v.run(ed.get()), ready:() => v.ready(), dispose:() => { delete sinks[v.frame.name]; box.remove(); }};
  };

  const reset = () => { ed.set({...start}); run(); opts.onReset && opts.onReset(); };
  const pbar = el('div', {class:'pbar'},
    el('button', {class:'btn sm primary', text:'Jalankan', onclick:run}),
    opts.editable === false ? null : el('button', {class:'btn sm', text:opts.resetLabel || 'Kembalikan kode awal', onclick:reset}),
    ...(opts.extra || []),
    el('span', {class:'pnote', text:opts.live === false ? 'Ctrl+L membuka atau menutup preview.' : 'Preview diperbarui otomatis saat Anda mengetik. Ctrl+L membuka atau menutup preview.'}));
  const views = tgt ? el('div', {class:'pviews'}, tgt.el) : null;
  Object.assign(play, {el:el('div', {class:'play'}, ed.el, pbar, views), run, reset, frame, logs, files:() => ed.get(), set:f => { ed.set(f); run(); }, load:(f, rerun) => { ed.load(f); if (rerun) run(); }, ready:() => loaded, target:tgt, checkView,
    browser:{setMode, get mode(){ return mode; }, get base(){ return base; }, setCon, get conOpen(){ return conOpen; }},
    start:() => { run(); if (tgt) tgt.run(opts.target); requestAnimationFrame(place); }});
  return play;
};

// Frame tersembunyi berukuran tetap: dipakai untuk membandingkan hasil kode (mode langkah kecil).
E.hidden = async (files, opts = {}) => {
  const box = el('div', {style:'position:fixed;left:-10000px;top:0;width:900px', 'aria-hidden':'true'});
  const v = view('Periksa', 'chk', {...opts, quiet:true});
  box.append(v.el); document.body.append(box);
  await v.run(files); await v.ready();
  return {frame:v.frame, logs:v.logs, files:() => files, run:() => v.run(files), ready:() => v.ready(), dispose:() => { delete sinks[v.frame.name]; box.remove(); }};
};

E.T = play => {
  const T = {
    get d(){ return play.frame.contentDocument; }, get w(){ return play.frame.contentWindow; }, files:play.files(),
    $:s => T.d.querySelector(s), $$:s => [...T.d.querySelectorAll(s)],
    css:(e, p) => { const x = typeof e === 'string' ? T.d.querySelector(e) : e; return x ? T.w.getComputedStyle(x).getPropertyValue(p).trim() : ''; },
    text:s => ((typeof s === 'string' ? T.d.querySelector(s) : s)?.textContent || '').replace(/\s+/g, ' ').trim(),
    box:e => (typeof e === 'string' ? T.d.querySelector(e) : e)?.getBoundingClientRect(),
    logs:() => play.logs.filter(l => l.k === 'log').map(l => l.t),
    errors:() => play.logs.filter(l => l.k === 'error').map(l => l.t),
    warns:() => play.logs.filter(l => l.k === 'warn').map(l => l.t),
    allLogs:() => play.logs.map(l => l.t),
    wait:ms => new Promise(r => setTimeout(r, ms)),
    click:s => { const e = typeof s === 'string' ? T.d.querySelector(s) : s; if (e) e.click(); return !!e; },
    type:(s, v) => { const e = typeof s === 'string' ? T.d.querySelector(s) : s; if (!e) return false; e.value = v; e.dispatchEvent(new T.w.Event('input', {bubbles:true})); e.dispatchEvent(new T.w.Event('change', {bubbles:true})); return true; },
    submit:s => { const f = typeof s === 'string' ? T.d.querySelector(s) : s; if (!f) return false; const b = f.querySelector('button:not([type=button]):not([type=reset]), input[type=submit]'); if (b && !b.disabled) b.click(); else if (f.requestSubmit) f.requestSubmit(); return true; },
    reload:async () => { await play.run(); await play.ready(); },
    num:s => { const m = T.text(s).replace(/\./g, '').match(/-?\d+(,\d+)?/); return m ? parseFloat(m[0].replace(',', '.')) : NaN; },
    px:v => parseFloat(v) || 0,
    srcOf:e => { const x = typeof e === 'string' ? T.d.querySelector(e) : e; const v = x ? (x.getAttribute('src') || x.getAttribute('srcset') || '') : ''; const k = Object.keys(ASSETS).find(k => ASSETS[k] === v); return k || v; }
  };
  return T;
};

// ---------- Simulasi terminal ----------
const hid = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7); };
const globRe = g => new RegExp('^' + g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$');

function Sim(fx){
  const S = {root:{t:'d', c:{}}, home:'/home/budi', cwd:'/home/budi', prev:null, procs:[], C:{}, seq:0, repos:{}, remote:null, sshKey:null, sshOK:false, issues:[], prs:[], num:0, log:[], pages:!!fx.pages, user:{name:'Budi', email:'budi@example.com'}};
  const norm = p => { const a = []; p.split('/').forEach(x => { if (!x || x === '.') return; if (x === '..') a.pop(); else a.push(x); }); return '/' + a.join('/'); };
  const abs = p => { if (p === '~' || p.startsWith('~/')) p = S.home + p.slice(1); return norm(p.startsWith('/') ? p : S.cwd + '/' + p); };
  const node = p => { let n = S.root; for (const x of p.split('/').filter(Boolean)) { if (!n || n.t !== 'd') return null; n = n.c[x]; } return n || null; };
  const split = p => { const i = p.lastIndexOf('/'); return [p.slice(0, i) || '/', p.slice(i + 1)]; };
  const mkdirp = p => { let n = S.root; for (const x of p.split('/').filter(Boolean)) { if (!n.c[x]) n.c[x] = {t:'d', c:{}}; n = n.c[x]; if (n.t !== 'd') throw 'Not a directory'; } return n; };
  const write = (p, v) => { const [d, nm] = split(p); const dn = node(d); if (!dn || dn.t !== 'd') throw 'nodir'; dn.c[nm] = {t:'f', v}; };
  const read = p => { const n = node(p); return n && n.t === 'f' ? n.v : null; };
  const del = p => { const [d, nm] = split(p); const dn = node(d); if (dn && dn.c) delete dn.c[nm]; };
  const clone = n => n.t === 'f' ? {t:'f', v:n.v} : {t:'d', c:Object.fromEntries(Object.entries(n.c).map(([k, v]) => [k, clone(v)]))};
  const tilde = p => p === S.home ? '~' : p.startsWith(S.home + '/') ? '~' + p.slice(S.home.length) : p;
  S.abs = abs; S.node = node; S.read = p => read(abs(p)); S.exists = p => !!node(abs(p)); S.isDir = p => node(abs(p))?.t === 'd'; S.tilde = tilde;
  S.ls = p => { const n = node(abs(p)); return n && n.t === 'd' ? Object.keys(n.c).sort() : []; };

  // ---- tokenizer ----
  const tokenize = line => {
    const out = []; let cur = '', q = null, has = false, quoted = false;
    const push = () => { if (cur || has) out.push({s:cur, q:quoted}); cur = ''; has = false; quoted = false; };
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) { if (ch === q) q = null; else if (ch === '\\' && q === '"' && '"\\$`'.includes(line[i + 1] || '')) cur += line[++i]; else cur += ch; continue; }
      if (ch === '"' || ch === "'") { q = ch; has = true; quoted = true; continue; }
      if (ch === '#' && !has && cur === '') break;
      if (ch === ' ' || ch === '\t') { push(); continue; }
      if ('|;&>'.includes(ch)) {
        push();
        const two = line.slice(i, i + 2);
        if (two === '>>' || two === '&&' || two === '||') { out.push({op:two}); i++; }
        else out.push({op:ch});
        continue;
      }
      cur += ch;
    }
    if (q) throw 'unexpected EOF while looking for matching `' + q + "'";
    push();
    return out;
  };
  const walk = (p, fn, pre) => { const n = node(p); if (!n) return; fn(p, n, pre); if (n.t === 'd') Object.keys(n.c).sort().forEach(k => walk(p === '/' ? '/' + k : p + '/' + k, fn, (pre ? pre + '/' : '') + k)); };
  const expand = t => {
    if (t.q || !t.s.includes('*')) return [t.s];
    const [d, pat] = t.s.includes('/') ? split(t.s) : ['', t.s];
    const dir = d ? abs(d) : S.cwd, n = node(dir), re = globRe(pat);
    if (!n || n.t !== 'd') return [t.s];
    const m = Object.keys(n.c).filter(k => !k.startsWith('.') && re.test(k)).sort().map(k => d ? d + '/' + k : k);
    return m.length ? m : [t.s];
  };
  const flagsOf = args => { const f = new Set(), rest = []; args.forEach(a => { if (/^-[a-zA-Z]+$/.test(a)) [...a.slice(1)].forEach(c => f.add(c)); else rest.push(a); }); return [f, rest]; };
  const lines = s => s.replace(/\n$/, '').split('\n');

  // ---- git ----
  const repoAt = (p = S.cwd) => { for (;;) { if (S.repos[p]) return S.repos[p]; if (p === '/') return null; p = split(p)[0]; } };
  const snap = R => { const t = {}; const go = (n, pre) => { for (const [k, v] of Object.entries(n.c)) { if (!pre && k === '.git') continue; const rp = pre ? pre + '/' + k : k; if (v.t === 'd') go(v, rp); else t[rp] = v.v; } }; const r = node(R.root); if (r) go(r, ''); return t; };
  const tree = id => id ? S.C[id].tree : {};
  const headId = R => R.branches[R.head] ?? null;
  const mk = (msg, t, parents, lane, by) => { S.seq++; const id = hid(S.seq + '|' + msg + '|' + parents.join()); S.C[id] = {id, msg, tree:{...t}, parents, lane, seq:S.seq, by:by || S.user.name, mine:!fx.__setup}; return id; };
  const anc = id => { const s = new Set(), st = id ? [id] : []; while (st.length) { const x = st.pop(); if (s.has(x)) continue; s.add(x); S.C[x].parents.forEach(p => st.push(p)); } return s; };
  const isAnc = (a, b) => !a || anc(b).has(a);
  const lca = (a, b) => { const A = anc(a); let best = null; anc(b).forEach(x => { if (A.has(x) && (!best || S.C[x].seq > S.C[best].seq)) best = x; }); return best; };
  const setWork = (R, t) => { Object.keys(R.index).forEach(p => { if (!(p in t)) del(R.root + '/' + p); }); Object.entries(t).forEach(([p, v]) => { mkdirp(split(R.root + '/' + p)[0]); write(R.root + '/' + p, v); }); R.index = {...t}; };
  const same = (a, b) => { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && ka.every(k => a[k] === b[k]); };
  const merge3 = (base, ours, theirs, name) => {
    const out = {}, conf = [];
    new Set([...Object.keys(ours), ...Object.keys(theirs), ...Object.keys(base)]).forEach(p => {
      const b = base[p], o = ours[p], t = theirs[p];
      if (o === t) { if (o != null) out[p] = o; }
      else if (o === b) { if (t != null) out[p] = t; }
      else if (t === b) { if (o != null) out[p] = o; }
      else { conf.push(p); out[p] = `<<<<<<< HEAD\n${o || ''}${o && !o.endsWith('\n') ? '\n' : ''}=======\n${t || ''}${t && !t.endsWith('\n') ? '\n' : ''}>>>>>>> ${name}\n`; }
    });
    return {out, conf};
  };
  const closeIssues = text => { const re = /\b(?:fix(?:es|ed)?|close[sd]?|resolve[sd]?)\s+#(\d+)/gi; let m; while ((m = re.exec(text))) { const i = S.issues.find(x => x.n === +m[1]); if (i) i.open = false; } };
  const remoteChanged = () => { const m = S.remote && S.remote.branches.main; if (m) anc(m).forEach(id => closeIssues(S.C[id].msg)); };
  const deco = (R, id) => {
    const d = [];
    Object.entries(R.branches).forEach(([b, x]) => { if (x === id) d.push(b === R.head ? 'HEAD -> ' + b : b); });
    Object.entries(R.rrefs).forEach(([b, x]) => { if (x === id) d.push(b); });
    d.sort((a, b) => (b.startsWith('HEAD') ? 1 : 0) - (a.startsWith('HEAD') ? 1 : 0));
    return d.length ? ` (${d.join(', ')})` : '';
  };
  const resolveRef = (R, r) => R.branches[r] ?? R.rrefs[r] ?? (S.C[r] ? r : null);
  const status = R => {
    const h = tree(headId(R)), w = snap(R), ix = R.index;
    const staged = [], unstaged = [], untracked = [];
    new Set([...Object.keys(h), ...Object.keys(ix)]).forEach(p => { if (h[p] !== ix[p]) staged.push([p in h ? (p in ix ? 'modified' : 'deleted') : 'new file', p]); });
    Object.keys(ix).forEach(p => { if (!(p in w)) unstaged.push(['deleted', p]); else if (w[p] !== ix[p]) unstaged.push(['modified', p]); });
    Object.keys(w).forEach(p => { if (!(p in ix)) untracked.push(p); });
    return {staged, unstaged, untracked};
  };
  S.status = () => { const R = repoAt(fx.repo ? abs(fx.repo) : S.cwd) || Object.values(S.repos)[0]; return R ? status(R) : null; };

  const git = (a, R) => {
    const sub = a[0], O = [];
    const need = () => { if (!R) throw 'fatal: not a git repository (or any of the parent directories): .git'; };
    const optVal = (names) => { for (let i = 0; i < a.length; i++) if (names.includes(a[i])) return a[i + 1]; return null; };
    switch (sub) {
      case 'init': {
        if (S.repos[S.cwd]) return `Reinitialized existing Git repository in ${S.cwd}/.git/\n`;
        S.repos[S.cwd] = {root:S.cwd, branches:{}, head:'main', index:{}, remotes:{}, rrefs:{}, up:{}, merging:null};
        mkdirp(S.cwd + '/.git'); write(S.cwd + '/.git/HEAD', 'ref: refs/heads/main\n');
        return `Initialized empty Git repository in ${S.cwd}/.git/\n`;
      }
      case 'config': return '';
      case 'clone': {
        const url = a[1]; if (!url) throw 'fatal: You must specify a repository to clone.';
        if (!S.remote || !url.includes(S.remote.name)) throw `fatal: repository '${url}' not found`;
        if (url.startsWith('git@') && !S.sshOK) throw 'git@github.com: Permission denied (publickey).\nfatal: Could not read from remote repository.';
        const dir = abs(a[2] || S.remote.name.split('/')[1]);
        if (node(dir)) throw `fatal: destination path '${tilde(dir)}' already exists and is not an empty directory.`;
        mkdirp(dir); mkdirp(dir + '/.git');
        const NR = S.repos[dir] = {root:dir, branches:{}, head:'main', index:{}, remotes:{origin:url}, rrefs:{}, up:{main:'origin/main'}, merging:null};
        Object.entries(S.remote.branches).forEach(([b, id]) => NR.rrefs['origin/' + b] = id);
        NR.branches.main = S.remote.branches.main; setWork(NR, tree(NR.branches.main));
        return `Cloning into '${split(dir)[1]}'...\nremote: Enumerating objects: done.\nReceiving objects: 100%, done.\n`;
      }
    }
    need();
    switch (sub) {
      case 'status': {
        const st = status(R), up = R.up[R.head];
        O.push(`On branch ${R.head}`);
        if (up && R.rrefs[up]) { const l = headId(R), r = R.rrefs[up]; O.push(l === r ? `Your branch is up to date with '${up}'.` : isAnc(r, l) ? `Your branch is ahead of '${up}' by ${[...anc(l)].filter(x => !anc(r).has(x)).length} commit(s).\n  (use "git push" to publish your local commits)` : isAnc(l, r) ? `Your branch is behind '${up}'. (use "git pull" to update)` : `Your branch and '${up}' have diverged.`); }
        if (!headId(R)) O.push('\nNo commits yet');
        if (R.merging) O.push('\nYou have unmerged paths.\n  (fix conflicts and run "git commit")');
        if (st.staged.length) O.push('\nChanges to be committed:\n' + st.staged.map(([k, p]) => `\t${(k + ':').padEnd(12)}${p}`).join('\n'));
        if (st.unstaged.length) O.push('\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n' + st.unstaged.map(([k, p]) => `\t${(k + ':').padEnd(12)}${p}`).join('\n'));
        if (st.untracked.length) O.push('\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n' + st.untracked.map(p => '\t' + p).join('\n'));
        if (!st.staged.length && !st.unstaged.length && !st.untracked.length) O.push(headId(R) ? 'nothing to commit, working tree clean' : '\nnothing to commit (create/copy files and use "git add" to track)');
        return O.join('\n') + '\n';
      }
      case 'add': {
        const ps = a.slice(1).filter(x => !x.startsWith('-'));
        const all = a.includes('-A') || a.includes('--all') || ps.includes('.') && abs('.') === R.root;
        if (!ps.length && !all) return 'Nothing specified, nothing added.\nhint: Maybe you wanted to say \'git add .\'?\n';
        const w = snap(R);
        const pre = all ? [''] : ps.map(x => { const p = abs(x); return p === R.root ? '' : p.slice(R.root.length + 1); });
        pre.forEach(px => {
          let hit = false;
          Object.keys(w).forEach(p => { if (!px || p === px || p.startsWith(px + '/')) { R.index[p] = w[p]; hit = true; } });
          Object.keys(R.index).forEach(p => { if ((!px || p === px || p.startsWith(px + '/')) && !(p in w)) { delete R.index[p]; hit = true; } });
          if (!hit && px) throw `fatal: pathspec '${px}' did not match any files`;
        });
        return '';
      }
      case 'commit': {
        let msg = optVal(['-m', '-am', '-a', '--message']);
        if (a.includes('-am')) msg = optVal(['-am']);
        if (a.includes('-a') || a.includes('-am')) { const w = snap(R); Object.keys(R.index).forEach(p => { if (p in w) R.index[p] = w[p]; else delete R.index[p]; }); }
        if (msg == null || msg === '-m') { if (R.merging) msg = `Merge branch '${R.merging.name}'`; else throw 'error: pesan commit kosong. Gunakan git commit -m "pesan"'; }
        const h = headId(R);
        if (!R.merging && same(R.index, tree(h))) { const st = status(R); return `On branch ${R.head}\n` + (st.unstaged.length || st.untracked.length ? 'no changes added to commit (use "git add" and/or "git commit -a")\n' : 'nothing to commit, working tree clean\n'); }
        if (Object.values(R.index).some(v => v.includes('<<<<<<<'))) throw 'error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use \'git add <file>\'.';
        const parents = h ? [h] : [];
        if (R.merging) parents.push(R.merging.theirs);
        const changed = new Set([...Object.keys(R.index), ...Object.keys(tree(h))].filter(p => R.index[p] !== tree(h)[p])).size;
        const id = mk(msg, R.index, parents, R.head);
        R.branches[R.head] = id; R.merging = null;
        return `[${R.head}${h ? '' : ' (root-commit)'} ${id}] ${msg}\n ${changed} file${changed === 1 ? '' : 's'} changed\n`;
      }
      case 'log': {
        const one = a.includes('--oneline'), allB = a.includes('--all');
        const starts = allB ? [...Object.values(R.branches), ...Object.values(R.rrefs)] : [headId(R)].filter(Boolean);
        if (!starts.length) throw `fatal: your current branch '${R.head}' does not have any commits yet`;
        const set = new Set(); starts.forEach(s => anc(s).forEach(x => set.add(x)));
        const list = [...set].sort((x, y) => S.C[y].seq - S.C[x].seq);
        return list.map(id => one ? `${id}${deco(R, id)} ${S.C[id].msg}` : `commit ${id}${deco(R, id)}\nAuthor: ${S.C[id].by} <${S.C[id].by.toLowerCase()}@example.com>\n\n    ${S.C[id].msg}\n`).join('\n') + '\n';
      }
      case 'branch': {
        const rest = a.slice(1).filter(x => !x.startsWith('-'));
        if (a.includes('-d') || a.includes('-D')) { const b = rest[0]; if (!R.branches[b]) throw `error: branch '${b}' not found.`; if (b === R.head) throw `error: Cannot delete branch '${b}' checked out`; delete R.branches[b]; return `Deleted branch ${b}.\n`; }
        if (rest[0]) { if (!headId(R)) throw `fatal: Not a valid object name: '${R.head}'.`; if (R.branches[rest[0]]) throw `fatal: A branch named '${rest[0]}' already exists.`; R.branches[rest[0]] = headId(R); return ''; }
        let out = Object.keys(R.branches).sort().map(b => (b === R.head ? '* ' : '  ') + b).join('\n');
        if (a.includes('-a')) out += Object.keys(R.rrefs).map(r => '\n  remotes/' + r).join('');
        return out + '\n';
      }
      case 'switch': case 'checkout': {
        const create = a.includes('-c') || a.includes('-b');
        const b = a.slice(1).filter(x => !x.startsWith('-'))[0];
        if (!b) throw 'fatal: missing branch or commit argument';
        if (create) { if (R.branches[b]) throw `fatal: a branch named '${b}' already exists`; if (!headId(R)) { R.head = b; return `Switched to a new branch '${b}'\n`; } R.branches[b] = headId(R); R.head = b; return `Switched to a new branch '${b}'\n`; }
        if (!R.branches[b]) { if (R.rrefs['origin/' + b]) { R.branches[b] = R.rrefs['origin/' + b]; R.up[b] = 'origin/' + b; } else throw `fatal: invalid reference: ${b}`; }
        if (b === R.head) return `Already on '${b}'\n`;
        const cur = tree(headId(R)), nxt = tree(R.branches[b]), w = snap(R);
        const dirty = Object.keys({...cur, ...w, ...R.index}).filter(p => w[p] !== cur[p] || R.index[p] !== cur[p]);
        const clash = dirty.filter(p => cur[p] !== nxt[p]);
        if (clash.length) throw `error: Your local changes to the following files would be overwritten by checkout:\n\t${clash.join('\n\t')}\nPlease commit your changes or stash them before you switch branches.\nAborting`;
        const keep = {}; dirty.forEach(p => { keep[p] = w[p]; });
        const ix = {...R.index}; setWork(R, nxt); dirty.forEach(p => { if (keep[p] != null) write(R.root + '/' + p, keep[p]); if (ix[p] !== cur[p]) { if (ix[p] == null) delete R.index[p]; else R.index[p] = ix[p]; } });
        R.head = b;
        return `Switched to branch '${b}'\n`;
      }
      case 'merge': {
        if (a.includes('--abort')) { if (!R.merging) throw 'fatal: There is no merge to abort (MERGE_HEAD missing).'; setWork(R, tree(headId(R))); R.merging = null; return ''; }
        const name = a.slice(1).filter(x => !x.startsWith('-'))[0];
        const t = resolveRef(R, name); if (!t) throw `merge: ${name} - not something we can merge`;
        return mergeInto(R, t, name);
      }
      case 'remote': {
        if (a[1] === 'add') { if (R.remotes[a[2]]) throw `error: remote ${a[2]} already exists.`; R.remotes[a[2]] = a[3]; return ''; }
        if (a[1] === 'remove') { delete R.remotes[a[2]]; return ''; }
        return Object.entries(R.remotes).map(([n, u]) => a.includes('-v') ? `${n}\t${u} (fetch)\n${n}\t${u} (push)` : n).join('\n') + (Object.keys(R.remotes).length ? '\n' : '');
      }
      case 'fetch': { connect(R, a[1] || 'origin'); Object.entries(S.remote.branches).forEach(([b, id]) => R.rrefs['origin/' + b] = id); return ''; }
      case 'pull': {
        const rest = a.slice(1).filter(x => !x.startsWith('-'));
        const rem = rest[0] || 'origin'; connect(R, rem);
        const br = rest[1] || (R.up[R.head] ? R.up[R.head].split('/')[1] : null);
        if (!br) throw `There is no tracking information for the current branch.\nPlease specify which branch you want to merge with.\n\n    git pull origin ${R.head}`;
        Object.entries(S.remote.branches).forEach(([b, id]) => R.rrefs['origin/' + b] = id);
        const t = S.remote.branches[br]; if (!t) throw `fatal: couldn't find remote ref ${br}`;
        return `From github.com:${S.remote.name}\n * branch            ${br}       -> FETCH_HEAD\n` + mergeInto(R, t, 'origin/' + br);
      }
      case 'push': {
        const u = a.includes('-u') || a.includes('--set-upstream');
        const rest = a.slice(1).filter(x => !x.startsWith('-'));
        const rem = rest[0] || 'origin', br = rest[1] || R.head;
        if (!rest.length && !R.up[R.head]) throw `fatal: The current branch ${R.head} has no upstream branch.\nTo push the current branch and set the remote as upstream, use\n\n    git push --set-upstream origin ${R.head}`;
        connect(R, rem);
        const l = R.branches[br]; if (!l) throw `error: src refspec ${br} does not match any`;
        const r = S.remote.branches[br];
        if (r === l) return 'Everything up-to-date\n';
        if (r && !isAnc(r, l)) throw ` ! [rejected]        ${br} -> ${br} (fetch first)\nerror: failed to push some refs to 'github.com:${S.remote.name}.git'\nhint: Updates were rejected because the remote contains work that you do not\nhint: have locally. Integrate the remote changes (e.g. 'git pull') before pushing again.`;
        S.remote.branches[br] = l; R.rrefs['origin/' + br] = l; if (u) R.up[br] = 'origin/' + br;
        remoteChanged();
        return `To github.com:${S.remote.name}.git\n ${r ? `  ${r}..${l}  ` : ' * [new branch]      '}${br} -> ${br}\n` + (u ? `branch '${br}' set up to track 'origin/${br}'.\n` : '');
      }
      case 'diff': {
        const w = snap(R), ix = R.index, out = [];
        Object.keys({...w, ...ix}).sort().forEach(p => { if (!(p in ix) || w[p] === ix[p]) return; out.push(`diff --git a/${p} b/${p}\n--- a/${p}\n+++ b/${p}\n` + lines(ix[p] || '').map(x => '-' + x).join('\n') + '\n' + (p in w ? lines(w[p]).map(x => '+' + x).join('\n') + '\n' : '')); });
        return out.join('');
      }
      default: throw `git: '${sub}' is not a git command. See 'git --help'.`;
    }
  };
  const connect = (R, rem) => {
    const url = R.remotes[rem];
    if (!url || !S.remote) throw `fatal: '${rem}' does not appear to be a git repository\nfatal: Could not read from remote repository.`;
    if (url.startsWith('git@') && !S.sshOK) throw 'git@github.com: Permission denied (publickey).\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.';
  };
  const mergeInto = (R, t, name) => {
    const h = headId(R);
    if (isAnc(t, h)) return 'Already up to date.\n';
    if (!h || isAnc(h, t)) { const w = snap(R); if (!same(w, tree(h))) throw 'error: Your local changes would be overwritten by merge.\nPlease commit your changes before you merge.'; R.branches[R.head] = t; setWork(R, tree(t)); return `Updating ${h || '0000000'}..${t}\nFast-forward\n`; }
    const {out, conf} = merge3(tree(lca(h, t)), tree(h), tree(t), name);
    setWork(R, out);
    if (conf.length) { conf.forEach(p => { R.index[p] = tree(h)[p]; }); R.merging = {theirs:t, name}; return conf.map(p => `Auto-merging ${p}\nCONFLICT (content): Merge conflict in ${p}`).join('\n') + '\nAutomatic merge failed; fix conflicts and then commit the result.\n'; }
    const id = mk(`Merge branch '${name}' into ${R.head}`, out, [h, t], R.head);
    R.branches[R.head] = id;
    return `Merge made by the 'ort' strategy.\n`;
  };

  const gh = a => {
    if (!S.remote) throw 'gh: tidak ada repository GitHub di simulasi ini';
    const val = n => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : null; };
    const base = `https://github.com/${S.remote.name}`;
    if (a[0] === 'issue') {
      if (a[1] === 'list') return S.issues.filter(i => i.open).map(i => `#${i.n}\t${i.title}\topen`).join('\n') + '\n';
      if (a[1] === 'create') { const t = val('--title') || val('-t'); if (!t) throw 'must provide --title'; const i = {n:++S.num, title:t, open:true, body:val('--body') || ''}; S.issues.push(i); return `${base}/issues/${i.n}\n`; }
      if (a[1] === 'close') { const i = S.issues.find(x => x.n === +String(a[2]).replace('#', '')); if (!i) throw `issue ${a[2]} tidak ditemukan`; i.open = false; return `✓ Closed issue #${i.n} (${i.title})\n`; }
      if (a[1] === 'view') { const i = S.issues.find(x => x.n === +String(a[2]).replace('#', '')); if (!i) throw `issue ${a[2]} tidak ditemukan`; return `${i.title} #${i.n}\n${i.open ? 'Open' : 'Closed'}\n\n${i.body}\n`; }
    }
    if (a[0] === 'pr') {
      if (a[1] === 'create') {
        const R = repoAt(); const head = val('--head') || (R && R.head), baseB = val('--base') || 'main', t = val('--title') || val('-t');
        if (!t) throw 'must provide --title and --body when not running interactively';
        if (!S.remote.branches[head]) throw `aborted: you must first push the current branch to a remote, or use the --head flag`;
        if (S.prs.some(p => p.head === head && p.open)) throw `a pull request for branch "${head}" into branch "${baseB}" already exists`;
        const p = {n:++S.num, title:t, body:val('--body') || val('-b') || '', head, base:baseB, open:true, merged:false}; S.prs.push(p);
        return `\nCreating pull request for ${head} into ${baseB} in ${S.remote.name}\n\n${base}/pull/${p.n}\n`;
      }
      if (a[1] === 'list') return S.prs.filter(p => p.open).map(p => `#${p.n}\t${p.title}\t${p.head}\tOPEN`).join('\n') + '\n';
      if (a[1] === 'merge') {
        const p = S.prs.find(x => x.n === +String(a[2] || '').replace('#', '')) || (!a[2] && S.prs.find(x => x.open));
        if (!p) throw 'pull request tidak ditemukan'; if (!p.open) throw `Pull request #${p.n} was already merged or closed`;
        const b = S.remote.branches[p.base], hd = S.remote.branches[p.head];
        const m = merge3(tree(lca(b, hd)), tree(b), tree(hd), p.head);
        if (m.conf.length) throw `X Pull request #${p.n} is not mergeable: the merge commit cannot be cleanly created.`;
        S.remote.branches[p.base] = mk(`Merge pull request #${p.n} from ${S.remote.name.split('/')[0]}/${p.head}`, m.out, [b, hd], p.base);
        p.open = false; p.merged = true; closeIssues(p.title + ' ' + p.body); remoteChanged();
        return `✓ Merged pull request #${p.n} (${p.title})\n`;
      }
      if (a[1] === 'view') { const p = S.prs.find(x => x.n === +String(a[2]).replace('#', '')); if (!p) throw 'pull request tidak ditemukan'; return `${p.title} #${p.n}\n${p.merged ? 'Merged' : p.open ? 'Open' : 'Closed'} • ${p.head} → ${p.base}\n\n${p.body}\n`; }
    }
    if (a[0] === 'ssh-key' && a[1] === 'add') { const k = read(abs(a[2] || '')); if (!k) throw `open ${a[2]}: no such file or directory`; if (!k.startsWith('ssh-')) throw 'gh: kunci yang diunggah harus kunci publik (.pub)'; S.sshOK = k === S.sshKey; return '✓ Public key added to your account\n'; }
    throw `unknown command "${a.join(' ')}" for "gh"`;
  };

  const help = {sort:'Usage: sort [OPTION]... [FILE]...\n  -n  urutkan sebagai angka\n  -r  urutan terbalik\n  -u  buang baris duplikat\n', wc:'Usage: wc [OPTION]... [FILE]...\n  -l  hitung baris\n  -w  hitung kata\n  -c  hitung karakter (byte)\n', rm:'Usage: rm [OPTION]... FILE...\n  -r  hapus folder beserta isinya\n  -f  abaikan berkas yang tidak ada\n', cp:'Usage: cp [OPTION]... SOURCE DEST\n  -r  salin folder beserta isinya\n', find:'Usage: find [path] [ekspresi]\n  -name POLA   cocokkan nama (boleh memakai *)\n  -type d|f    hanya folder (d) atau berkas (f)\n', ls:'Usage: ls [OPTION]... [FILE]...\n  -a   tampilkan juga entri berawalan .\n  -l   format panjang (izin, pemilik, ukuran, tanggal)\n', grep:'Usage: grep [OPTION]... PATTERN [FILE]...\n  -i  abaikan huruf besar/kecil\n  -n  tampilkan nomor baris\n  -r  telusuri folder secara rekursif\n  -c  hitung baris yang cocok\n'};
  const exec = (a, stdin) => {
    const cmd = a[0]; if (!cmd) return {out:''};
    if (a.includes('--help') && help[cmd]) return {out:help[cmd]};
    const [f, rest] = flagsOf(a.slice(1));
    const src = (files, name) => { if (!files.length) { if (stdin == null) throw `${name}: membaca input standar tidak didukung di simulasi; berikan nama berkas`; return [['', stdin]]; } return files.map(x => { const n = node(abs(x)); if (!n) throw `${name}: ${x}: No such file or directory`; if (n.t === 'd') throw `${name}: ${x}: Is a directory`; return [x, n.v]; }); };
    switch (cmd) {
      case 'pwd': return {out:S.cwd + '\n'};
      case 'whoami': return {out:'budi\n'};
      case 'date': return {out:'Sat Dec  5 09:41:07 WIB 2026\n'};
      case 'clear': S.log.push({clear:true}); return {out:''};
      case 'cd': {
        let t = rest[0] || '~'; if (t === '-') { t = S.prev || S.cwd; }
        const p = abs(t), n = node(p);
        if (!n) throw `bash: cd: ${rest[0]}: No such file or directory`;
        if (n.t !== 'd') throw `bash: cd: ${rest[0]}: Not a directory`;
        S.prev = S.cwd; S.cwd = p; return {out:''};
      }
      case 'ls': {
        const ps = rest.length ? rest : ['.'], out = [];
        ps.forEach(x => {
          const n = node(abs(x)); if (!n) throw `ls: ${x}: No such file or directory`;
          if (n.t === 'f') { out.push(x); return; }
          let names = Object.keys(n.c).sort(); if (!f.has('a')) names = names.filter(k => !k.startsWith('.')); else names = ['.', '..', ...names];
          if (ps.length > 1) out.push(x + ':');
          if (f.has('l')) { out.push(`total ${names.length}`); names.forEach(k => { const c = k === '.' || k === '..' ? {t:'d'} : n.c[k]; out.push(`${c.t === 'd' ? 'drwxr-xr-x' : '-rw-r--r--'}  1 budi  staff  ${String(c.t === 'd' ? 96 : (c.v || '').length).padStart(5)} Dec  5 09:41 ${k}`); }); }
          else if (names.length) out.push(names.join('  '));
        });
        return {out:out.length ? out.join('\n') + '\n' : ''};
      }
      case 'tree': {
        const p = abs(rest[0] || '.'), n = node(p); if (!n || n.t !== 'd') throw `${rest[0] || '.'} [error opening dir]`;
        const out = [rest[0] || '.']; let dc = 0, fc = 0;
        const go = (nd, pre) => { const ks = Object.keys(nd.c).filter(k => !k.startsWith('.')).sort(); ks.forEach((k, i) => { const last = i === ks.length - 1, c = nd.c[k]; out.push(pre + (last ? '└── ' : '├── ') + k); if (c.t === 'd') { dc++; go(c, pre + (last ? '    ' : '│   ')); } else fc++; }); };
        go(n, ''); out.push('', `${dc} director${dc === 1 ? 'y' : 'ies'}, ${fc} file${fc === 1 ? '' : 's'}`);
        return {out:out.join('\n') + '\n'};
      }
      case 'mkdir': {
        if (!rest.length) throw 'usage: mkdir [-p] directory ...';
        rest.forEach(x => { const p = abs(x); if (node(p)) { if (!f.has('p')) throw `mkdir: ${x}: File exists`; return; } if (!f.has('p') && !node(split(p)[0])) throw `mkdir: ${x}: No such file or directory`; mkdirp(p); });
        return {out:''};
      }
      case 'rmdir': { rest.forEach(x => { const n = node(abs(x)); if (!n) throw `rmdir: ${x}: No such file or directory`; if (n.t !== 'd') throw `rmdir: ${x}: Not a directory`; if (Object.keys(n.c).length) throw `rmdir: ${x}: Directory not empty`; del(abs(x)); }); return {out:''}; }
      case 'touch': { if (!rest.length) throw 'usage: touch file ...'; rest.forEach(x => { const p = abs(x); if (!node(p)) { if (!node(split(p)[0])) throw `touch: ${x}: No such file or directory`; write(p, ''); } }); return {out:''}; }
      case 'rm': {
        if (!rest.length) throw 'usage: rm [-f | -i] [-dIPRrvWx] file ...';
        rest.forEach(x => { const p = abs(x), n = node(p); if (!n) { if (f.has('f')) return; throw `rm: ${x}: No such file or directory`; } if (n.t === 'd' && !f.has('r') && !f.has('R')) throw `rm: ${x}: is a directory`; del(p); });
        return {out:''};
      }
      case 'echo': return {out:a.slice(1).filter((x, i) => !(i === 0 && x === '-n')).join(' ') + (a[1] === '-n' ? '' : '\n')};
      case 'cat': return {out:src(rest, 'cat').map(x => x[1]).join('')};
      case 'less': case 'more': return {out:src(rest, cmd).map(x => x[1]).join('') + `(${cmd}: tampilan dapat digulir; tekan q untuk keluar)\n`};
      case 'head': case 'tail': {
        let n = 10; const fs = [];
        for (let i = 1; i < a.length; i++) { if (a[i] === '-n') n = +a[++i]; else if (/^-\d+$/.test(a[i])) n = +a[i].slice(1); else if (/^-n\d+$/.test(a[i])) n = +a[i].slice(2); else fs.push(a[i]); }
        return {out:src(fs, cmd).map(([nm, v]) => { const L = lines(v); const s = cmd === 'head' ? L.slice(0, n) : L.slice(Math.max(0, L.length - n)); return s.join('\n') + '\n'; }).join('')};
      }
      case 'mv': case 'cp': {
        if (rest.length < 2) throw `usage: ${cmd} source target`;
        const dst = abs(rest[rest.length - 1]), dn = node(dst);
        rest.slice(0, -1).forEach(x => {
          const p = abs(x), n = node(p); if (!n) throw `${cmd}: ${x}: No such file or directory`;
          if (cmd === 'cp' && n.t === 'd' && !f.has('r') && !f.has('R')) throw `cp: ${x} is a directory (not copied).`;
          const target = dn && dn.t === 'd' ? dst + '/' + split(p)[1] : dst;
          if (!node(split(target)[0])) throw `${cmd}: ${rest[rest.length - 1]}: No such file or directory`;
          const [d, nm] = split(target); node(d).c[nm] = clone(n);
          if (cmd === 'mv') del(p);
        });
        return {out:''};
      }
      case 'find': {
        const start = a[1] && !a[1].startsWith('-') ? a[1] : '.';
        const ni = a.indexOf('-name'), ti = a.indexOf('-type');
        const re = ni > 0 ? globRe(a[ni + 1]) : null, ty = ti > 0 ? a[ti + 1] : null;
        const root = abs(start); if (!node(root)) throw `find: ${start}: No such file or directory`;
        const out = [];
        walk(root, (p, n, pre) => { const name = split(p)[1]; if (re && !re.test(name)) return; if (ty && (ty === 'd') !== (n.t === 'd')) return; if (pre && pre.split('/').some(s => s.startsWith('.'))) return; out.push(pre ? start.replace(/\/$/, '') + '/' + pre : start); }, '');
        return {out:out.length ? out.join('\n') + '\n' : ''};
      }
      case 'grep': {
        const pat = rest[0]; if (pat == null) throw 'usage: grep [-icnr] pattern [file ...]';
        let re; try { re = new RegExp(pat, f.has('i') ? 'i' : ''); } catch (e) { re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), f.has('i') ? 'i' : ''); }
        let targets = [];
        if (rest.length > 1) rest.slice(1).forEach(x => { const p = abs(x), n = node(p); if (!n) throw `grep: ${x}: No such file or directory`; if (n.t === 'd') { if (!f.has('r')) throw `grep: ${x}: Is a directory`; walk(p, (q, m, pre) => { if (m.t === 'f') targets.push([x.replace(/\/$/, '') + '/' + pre, m.v]); }, ''); } else targets.push([x, n.v]); });
        else targets = src([], 'grep');
        const multi = targets.length > 1 || f.has('r'), out = []; let total = 0;
        targets.forEach(([nm, v]) => { let c = 0; lines(v).forEach((l, i) => { if (re.test(l)) { c++; if (!f.has('c')) out.push((multi && nm ? nm + ':' : '') + (f.has('n') ? (i + 1) + ':' : '') + l); } }); if (f.has('c')) out.push((multi && nm ? nm + ':' : '') + c); total += c; });
        return {out:out.length ? out.join('\n') + '\n' : '', ok:total > 0};
      }
      case 'wc': {
        const fs = rest, rows = src(fs, 'wc').map(([nm, v]) => { const L = v === '' ? 0 : (v.match(/\n/g) || []).length; const W = (v.match(/\S+/g) || []).length; const Cc = v.length; const cols = []; if (!f.size || f.has('l')) cols.push(L); if (!f.size || f.has('w')) cols.push(W); if (!f.size || f.has('c')) cols.push(Cc); return cols.map(x => String(x).padStart(8)).join('') + (nm ? ' ' + nm : ''); });
        return {out:rows.join('\n') + '\n'};
      }
      case 'sort': {
        let L = src(rest, 'sort').flatMap(x => lines(x[1]));
        L.sort(f.has('n') ? (x, y) => (parseFloat(x) || 0) - (parseFloat(y) || 0) : (x, y) => x < y ? -1 : x > y ? 1 : 0);
        if (f.has('r')) L.reverse();
        if (f.has('u')) L = L.filter((x, i) => L.indexOf(x) === i);
        return {out:L.join('\n') + '\n'};
      }
      case 'uniq': {
        const L = src(rest, 'uniq').flatMap(x => lines(x[1])), out = [];
        L.forEach(l => { const last = out[out.length - 1]; if (last && last[0] === l) last[1]++; else out.push([l, 1]); });
        return {out:out.map(([l, c]) => f.has('c') ? String(c).padStart(7) + ' ' + l : l).join('\n') + '\n'};
      }
      case 'sed': {
        rest.splice(0, rest.length, ...rest.filter(x => x !== '')); const script = rest[0]; const m = script && script.match(/^s(.)(.*?)\1(.*?)\1([gi]*)$/);
        if (!m) throw `sed: -e expression #1: unknown command: \`${(script || '')[0] || ''}'`;
        let re; try { re = new RegExp(m[2], m[4].includes('g') ? (m[4].includes('i') ? 'gi' : 'g') : m[4].includes('i') ? 'i' : ''); } catch (e) { throw 'sed: ekspresi tidak valid'; }
        const fs = rest.slice(1).filter(x => x !== "''" && x !== '');
        const res = src(fs, 'sed').map(([nm, v]) => [nm, lines(v).map(l => l.replace(re, m[3])).join('\n') + '\n']);
        if (f.has('i')) { res.forEach(([nm, v]) => write(abs(nm), v)); return {out:''}; }
        return {out:res.map(x => x[1]).join('')};
      }
      case 'ps': return {out:(f.size || rest.includes('aux') ? 'USER   PID  %CPU COMMAND\n' : '  PID TTY      CMD\n') + S.procs.map(p => f.size || rest.includes('aux') ? `budi  ${String(p.pid).padStart(5)}  ${p.cpu.toFixed(1).padStart(4)} ${p.cmd}` : `${String(p.pid).padStart(5)} ttys001  ${p.cmd}`).join('\n') + '\n'};
      case 'kill': { const pid = +rest[rest.length - 1]; const i = S.procs.findIndex(p => p.pid === pid); if (i < 0 || pid === 1) throw `bash: kill: (${rest[rest.length - 1]}) - No such process`; S.procs.splice(i, 1); return {out:''}; }
      case 'ssh-keygen': {
        const t = a[a.indexOf('-t') + 1] || 'ed25519', c = a.includes('-C') ? a[a.indexOf('-C') + 1] : 'budi@laptop';
        mkdirp(S.home + '/.ssh');
        S.sshKey = `ssh-${t} AAAAC3NzaC1lZDI1NTE5AAAAI${hid(c + t)}Qx7mKp2 ${c}\n`;
        write(S.home + '/.ssh/id_' + t, '-----BEGIN OPENSSH PRIVATE KEY-----\n(kunci privat: rahasia, jangan dibagikan)\n-----END OPENSSH PRIVATE KEY-----\n');
        write(S.home + '/.ssh/id_' + t + '.pub', S.sshKey);
        return {out:`Generating public/private ${t} key pair.\nYour identification has been saved in /home/budi/.ssh/id_${t}\nYour public key has been saved in /home/budi/.ssh/id_${t}.pub\n`};
      }
      case 'ssh': { if (!rest.includes('git@github.com')) throw 'ssh: simulasi hanya mendukung ssh -T git@github.com'; if (!S.sshOK) throw 'git@github.com: Permission denied (publickey).'; return {out:"Hi budi! You've successfully authenticated, but GitHub does not provide shell access.\n"}; }
      case 'git': return {out:git(a.slice(1), repoAt())};
      case 'gh': return {out:gh(a.slice(1))};
      case 'man': return {out:help[rest[0]] || `No manual entry for ${rest[0]}\n`};
      case 'npm': if (a[1] === 'run' && a[2] === 'dev') { S.procs.push({pid:5173, cmd:'node vite.js', cpu:2.1}); return {out:'  VITE ready\n  ➜  Local:   http://localhost:5173/\n'}; } throw 'npm: simulasi hanya mendukung npm run dev';
      default: throw `bash: ${cmd}: command not found`;
    }
  };
  const runPipe = toks => {
    const cmds = [[]]; toks.forEach(t => { if (t.op === '|') cmds.push([]); else cmds[cmds.length - 1].push(t); });
    let stdin = null, res = {out:'', err:'', ok:true};
    for (const c of cmds) {
      let red = null; const args = [];
      for (let i = 0; i < c.length; i++) { const t = c[i]; if (t.op === '>' || t.op === '>>') { red = {m:t.op, f:c[i + 1] && c[i + 1].s}; i++; } else if (!t.op) args.push(...expand(t)); }
      try { const r = exec(args, stdin); res = {out:r.out, err:'', ok:r.ok !== false}; }
      catch (e) { res = {out:'', err:String(e).replace(/\n?$/, '\n'), ok:false}; }
      if (red) {
        if (!red.f) { res = {out:'', err:"bash: syntax error near unexpected token `newline'\n", ok:false}; }
        else { const p = abs(red.f); if (node(p) && node(p).t === 'd') res = {out:'', err:`bash: ${red.f}: Is a directory\n`, ok:false}; else { try { write(p, (red.m === '>>' ? (read(p) ?? '') : '') + res.out); res = {out:'', err:res.err, ok:res.ok}; } catch (e) { res = {out:'', err:`bash: ${red.f}: No such file or directory\n`, ok:false}; } } }
      }
      stdin = res.out;
    }
    return res;
  };
  S.run = line => {
    let toks; try { toks = tokenize(line); } catch (e) { return {out:'', err:'bash: ' + e + '\n', ok:false}; }
    const segs = [[]], ops = [];
    toks.forEach(t => { if (t.op === ';' || t.op === '&&' || t.op === '||') { segs.push([]); ops.push(t.op); } else segs[segs.length - 1].push(t); });
    let out = '', err = '', ok = true;
    segs.forEach((sg, i) => { if (!sg.length) return; if (i && ops[i - 1] === '&&' && !ok) return; if (i && ops[i - 1] === '||' && ok) return; const r = runPipe(sg); out += r.err + r.out; ok = r.ok; });
    return {out, ok};
  };
  // perintah khusus untuk menyiapkan keadaan awal
  S.setup = line => {
    const t = tokenize(line).map(x => x.s);
    switch (t[0]) {
      case '@remote': S.remote = {name:t[1] || 'budi/proyek', branches:{}}; return;
      case '@remote-commit': { const b = t[1], parent = S.remote.branches[b]; const tr = {...tree(parent)}; for (let i = 3; i < t.length; i += 2) tr[t[i]] = t[i + 1].replace(/\\n/g, '\n'); S.remote.branches[b] = mk(t[2], tr, parent ? [parent] : [], parent ? 'commit Sari' : b, 'Sari'); return; }
      case '@issue': { S.issues.push({n:++S.num, title:t[1], open:true, body:t[2] || ''}); return; }
      case '@proc': S.procs.push({pid:+t[1], cmd:t[2], cpu:+(t[3] || 0.4)}); return;
      case '@ssh-ok': S.sshOK = true; return;
      case '@cd': S.cwd = abs(t[1]); return;
    }
    S.run(line);
  };
  // isi awal
  fx.__setup = true;
  S.procs.push({pid:1, cmd:'-bash', cpu:0});
  mkdirp(S.home);
  (fx.dirs || []).forEach(d => mkdirp(abs(d)));
  Object.entries(fx.files || {}).forEach(([p, v]) => { const q = abs(p); mkdirp(split(q)[0]); write(q, v); });
  S.cwd = S.home;
  (fx.setup || '').split('\n').map(x => x.trim()).filter(Boolean).forEach(S.setup);
  S.cwd = abs(fx.cwd || '~');
  fx.__setup = false;
  S.headTree = () => { const R = S.repo(); return R ? {...tree(headId(R))} : {}; };
  S.repo = () => S.repos[abs(fx.repo || '~/proyek')] || Object.values(S.repos)[0] || null;
  S.commits = b => { const R = S.repo(); if (!R || !R.branches[b || R.head]) return []; return [...anc(R.branches[b || R.head])].map(id => S.C[id]).sort((x, y) => y.seq - x.seq); };
  S.remoteCommits = b => S.remote && S.remote.branches[b] ? [...anc(S.remote.branches[b])].map(id => S.C[id]).sort((x, y) => y.seq - x.seq) : [];
  S.myCommits = b => S.commits(b).filter(c => c.mine);
  S.isAnc = isAnc; S.tree = tree; S.snap = () => { const R = S.repo(); return R ? snap(R) : {}; };
  return S;
}
E.Sim = Sim;
E.simRun = (fx, script) => simRun(fx, script);

// ---------- tampilan simulasi ----------
const treeView = (S, p, mark) => {
  const root = S.node(S.abs(p)); if (!root) return el('div', {class:'tside', text:'(folder belum ada)'});
  const rows = [el('div', {class:S.cwd === S.abs(p) ? 'hl' : '', text:S.tilde(S.abs(p)) + '/' + (mark && S.cwd === S.abs(p) ? '   ← posisi Anda' : '')})];
  const go = (n, pre, path) => { const ks = Object.keys(n.c).filter(k => !k.startsWith('.') || k === '.ssh').sort(); ks.forEach((k, i) => { const last = i === ks.length - 1, c = n.c[k], fp = path + '/' + k; rows.push(el('div', {class:mark && S.cwd === fp ? 'hl' : '', text:pre + (last ? '└── ' : '├── ') + k + (c.t === 'd' ? '/' : '') + (mark && S.cwd === fp ? '   ← posisi Anda' : '')})); if (c.t === 'd') go(c, pre + (last ? '    ' : '│   '), fp); }); };
  go(root, '', S.abs(p));
  return el('div', {class:'tside'}, ...rows);
};
const COLORS = ['#ff3d8b', '#2b6cff', '#12a35a', '#f0a400', '#7a4dff'];
function graph(S, heads, title){
  const ids = new Set(); Object.values(heads).forEach(h => { if (!h) return; const st = [h]; while (st.length) { const x = st.pop(); if (ids.has(x)) continue; ids.add(x); S.C[x].parents.forEach(p => st.push(p)); } });
  const list = [...ids].map(i => S.C[i]).sort((a, b) => a.seq - b.seq);
  if (!list.length) return el('div', {class:'tnote2', text:'Belum ada commit.'});
  const lanes = []; list.forEach(c => { if (!lanes.includes(c.lane)) lanes.push(c.lane); }); lanes.sort((a, b) => (a === 'main' ? -1 : b === 'main' ? 1 : 0));
  const X = i => 50 + i * 96, Y = l => 30 + lanes.indexOf(l) * 66;
  const pos = {}; list.forEach((c, i) => pos[c.id] = {x:X(i), y:Y(c.lane), c});
  const W = X(list.length - 1) + 180, H = 30 + lanes.length * 66 + 8;
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('class', 'gg');
  const add = (t, at, txt) => { const e = document.createElementNS(ns, t); for (const k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; svg.append(e); return e; };
  lanes.forEach(l => add('text', {x:4, y:Y(l) - 16, class:'gl', fill:COLORS[lanes.indexOf(l) % 5]}, l));
  list.forEach(c => c.parents.forEach(p => { if (!pos[p]) return; const a = pos[p], b = pos[c.id], mx = (a.x + b.x) / 2; add('path', {d:`M${a.x} ${a.y}C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`, stroke:COLORS[lanes.indexOf(b.y === a.y ? c.lane : (c.parents.length > 1 && p !== c.parents[0] ? S.C[p].lane : c.lane)) % 5], 'stroke-width':4, fill:'none'}); }));
  const labels = {}; Object.entries(heads).forEach(([n, h]) => { if (h) (labels[h] = labels[h] || []).push(n); });
  list.forEach(c => { const p = pos[c.id]; add('circle', {cx:p.x, cy:p.y, r:9, fill:COLORS[lanes.indexOf(c.lane) % 5], stroke:'currentColor', 'stroke-width':2.5}); const m = c.msg.length > 13 ? c.msg.slice(0, 12) + '…' : c.msg; add('text', {x:p.x, y:p.y + 24, class:'gt'}, m); if (labels[c.id]) add('text', {x:p.x + 13, y:p.y - 11, class:'gh'}, labels[c.id].join(', ')); });
  return el('div', {class:'gwrap'}, title ? el('div', {class:'thd', text:title}) : null, el('div', {class:'scroll'}, svg));
}
function githubView(S, fx){
  const R = S.remote; const kids = [el('div', {class:'thd', text:`GitHub · ${R.name}`})];
  const heads = {}; Object.entries(R.branches).forEach(([b, id]) => heads[b] = id);
  kids.push(graph(S, heads));
  if (S.issues.length) kids.push(el('div', {class:'ghsec'}, el('b', {text:'Issues'}), ...S.issues.map(i => el('div', {class:'ghrow'}, el('span', {class:'ist ' + (i.open ? 'op' : 'cl'), text:i.open ? 'Open' : 'Closed'}), el('span', {text:` #${i.n} ${i.title}`})))));
  if (S.prs.length) kids.push(el('div', {class:'ghsec'}, el('b', {text:'Pull requests'}), ...S.prs.map(p => el('div', {class:'ghrow'}, el('span', {class:'ist ' + (p.merged ? 'mg' : p.open ? 'op' : 'cl'), text:p.merged ? 'Merged' : p.open ? 'Open' : 'Closed'}), el('span', {text:` #${p.n} ${p.title}  (${p.head} → ${p.base})`})))));
  if (S.pages) {
    const t = S.tree(R.branches.main);
    const sec = el('div', {class:'ghsec'}, el('b', {text:`GitHub Pages · https://${R.name.split('/')[0]}.github.io/${R.name.split('/')[1]}/`}));
    if (t['index.html']) { const fr = el('iframe', {class:'pframe', title:'Situs GitHub Pages'}); fr.srcdoc = buildDoc(t, 'pages'); fr.onload = () => { try { fr.style.height = Math.min(320, fr.contentDocument.documentElement.scrollHeight + 4) + 'px'; } catch (e) {} }; sec.append(el('div', {class:'brow'}, el('div', {class:'bb'}, el('i'), el('i'), el('i')), fr)); }
    else sec.append(el('div', {class:'p404', text:'404 · There isn\'t a GitHub Pages site here. (Belum ada index.html di branch main pada GitHub.)'}));
    kids.push(sec);
  }
  if (fx.contrib) {
    const mine = S.remoteCommits('main').filter(c => c.mine).length;
    const g = el('div', {class:'contrib'}); let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const L = ['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'];
    for (let i = 0; i < 7 * 20; i++) { const today = i === 7 * 20 - 1; const v = today ? Math.min(4, mine) : (rnd() < .5 ? 0 : Math.ceil(rnd() * 2)); g.append(el('i', {style:`background:${L[v]}`, title:today ? `Hari ini: ${mine} kontribusi` : ''})); }
    kids.push(el('div', {class:'ghsec'}, el('b', {text:`Grafik kontribusi · hari ini: ${mine} commit`}), el('div', {class:'scroll'}, g)));
  }
  return el('div', {class:'ghview'}, ...kids);
}
function desktopView(S){
  const R = S.repo(); if (!R) return null;
  const st = S.status(), n = st.staged.length + st.unstaged.length + st.untracked.length;
  const ahead = R.up[R.head] && R.branches[R.head] && R.rrefs[R.up[R.head]] !== R.branches[R.head] ? [...(() => { const s = new Set(), q = [R.branches[R.head]]; while (q.length) { const x = q.pop(); if (s.has(x) || S.isAnc(x, R.rrefs[R.up[R.head]] || '')) continue; s.add(x); S.C[x].parents.forEach(p => q.push(p)); } return s; })()].length : 0;
  const files = [...st.staged.map(x => x[1]), ...st.unstaged.map(x => x[1]), ...st.untracked].filter((x, i, a) => a.indexOf(x) === i);
  return el('div', {class:'gd'}, el('div', {class:'gdh'}, el('span', {text:'Current repository: proyek'}), el('span', {text:'Current branch: ' + R.head}), el('span', {text:R.up[R.head] ? (ahead ? `Push origin ↑${ahead}` : 'Fetch origin') : 'Publish branch'})), el('div', {class:'gdb'}, el('div', {class:'gdl'}, el('small', {text:`${n} changed file${n === 1 ? '' : 's'}`}), ...files.map(f => el('div', {class:'gdf', text:f}))), el('div', {class:'gdr'}, el('small', {text:'History'}), ...S.commits().slice(0, 4).map(c => el('div', {class:'gdc', text:c.msg})))));
}

function simRun(fx, script){
  const S = Sim(fx);
  script.split('\n').forEach(line => {
    if (!line.trim() || /^\s*#/.test(line)) return;
    const p = `budi@laptop:${S.tilde(S.cwd)}$ `;
    const r = S.run(line);
    S.log.push({cmd:line.trim(), out:r.out, ok:r.ok, p});
  });
  return S;
}
function simPanels(S, fx){
  const panels = [];
  if (fx.view !== false) panels.push(el('div', null, el('div', {class:'thd', text:'Struktur folder'}), treeView(S, fx.view || '~/proyek', fx.mark)));
  (fx.show || []).forEach(p => { const v = S.read(p); panels.push(el('div', null, el('div', {class:'thd', text:'Isi ' + p.replace(/^~\/proyek\//, '')}), el('div', {class:'tside', text:v == null ? '(berkas tidak ada)' : v || '(kosong)'}))); });
  if (fx.procs) panels.push(el('div', null, el('div', {class:'thd', text:'Proses yang berjalan'}), el('div', {class:'tside', text:S.procs.map(p => `${String(p.pid).padStart(5)}  ${p.cmd}`).join('\n')})));
  const R = S.repo();
  if (fx.desktop && R) panels.push(el('div', null, el('div', {class:'thd', text:'GitHub Desktop'}), desktopView(S)));
  if (R && fx.graph !== false) { const heads = {}; Object.entries(R.branches).forEach(([b, id]) => heads[(b === R.head ? 'HEAD → ' : '') + b] = id); Object.entries(R.rrefs).forEach(([b, id]) => heads[b] = id); panels.push(el('div', null, graph(S, heads, 'Repository lokal (laptop)'))); }
  if (S.remote) panels.push(githubView(S, fx));
  return panels;
}
function termBox(S, withCmd){
  const term = el('div', {class:'term', 'aria-live':'polite'});
  term.append(el('div', {class:'thd2', text:'TERMINAL'}));
  let any = false;
  S.log.forEach(l => {
    if (l.clear) return;
    if (withCmd) { term.append(el('div', null, el('span', {class:'pr', text:l.p}), el('span', {class:'cm', text:l.cmd}))); any = true; }
    if (l.out) { term.append(el('div', {class:l.ok ? 'ou' : 'ou er', text:l.out.replace(/\n$/, '')})); any = true; }
  });
  if (!any) term.append(el('div', {class:'ou dim', text:withCmd ? '(belum ada perintah yang dijalankan)' : '(tidak ada keluaran teks)'}));
  if (withCmd) term.append(el('div', null, el('span', {class:'pr', text:`budi@laptop:${S.tilde(S.cwd)}$ `}), el('span', {class:'cur', text:'▌'})));
  return term;
}

E.termPlay = (fx, start, opts = {}) => {
  const files = {'perintah.sh':start};
  let S = null, t = null;
  const mineBox = el('div', {class:'pview mine'});
  const run = () => {
    S = simRun(fx, ed.get()['perintah.sh']);
    mineBox.replaceChildren(el('div', {class:'plabel', text:opts.target != null ? 'Hasil perintah Anda' : 'Tampilan'}), termBox(S, true), el('div', {class:'tpanels'}, ...simPanels(S, fx)));
    return Promise.resolve(S);
  };
  const ed = editor(files, ['perintah.sh'], {...opts, project:opts.project || 'terminal', onSave:run, onEdit:() => { opts.onEdit && opts.onEdit(files); if (opts.live === false) return; clearTimeout(t); t = setTimeout(run, 650); }});
  let tgtBox = null;
  if (opts.target != null) {
    const T = simRun(fx, opts.target);
    tgtBox = el('div', {class:'pview tgt'}, el('div', {class:'plabel', text:'Target'}), termBox(T, false), el('div', {class:'tpanels'}, ...simPanels(T, fx)));
  }
  if (opts.doc) ed.addPane('TUGAS.md', opts.doc, {kind:'md', doc:true, first:true, explorer:true});
  const tgtPane = tgtBox ? ed.addPane('Target', tgtBox.cloneNode(true), {kind:'tgt', tab:true}) : null;
  const setTarget = (script, label) => {
    if (!tgtBox) return;
    const T = simRun(fx, script);
    tgtBox.replaceChildren(el('div', {class:'plabel', text:label || 'Target'}), termBox(T, false), el('div', {class:'tpanels'}, ...simPanels(T, fx)));
    tgtPane.querySelector('.vxbody').replaceChildren(tgtBox.cloneNode(true));
  };
  const reset = () => { ed.set({'perintah.sh':start}); run(); opts.onReset && opts.onReset(); };
  const bar = el('div', {class:'pbar'}, el('button', {class:'btn sm primary', text:'Jalankan', onclick:run}), opts.editable === false ? null : el('button', {class:'btn sm', text:opts.resetLabel || 'Kembalikan kode awal', onclick:reset}), ...(opts.extra || []), el('span', {class:'pnote', text:'Setiap baris dijalankan berurutan di terminal simulasi; baris berawalan # diabaikan.'}));
  const views = el('div', {class:'pviews' + (tgtBox ? ' two' : '')}, mineBox, tgtBox);
  return {el:el('div', {class:'play'}, ed.el, bar, views), run, reset, files:() => ed.get(), set:f => { ed.set(f); run(); }, load:(f, rerun) => { ed.load(f); if (rerun) run(); }, sim:() => S, ready:() => Promise.resolve(), start:run, setTarget};
};
})();
