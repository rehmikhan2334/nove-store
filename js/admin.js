/* =========================================================
   ZimoStore Admin Dashboard
   • Data: js/data.js (const STORE = {...})
   • Save: changes are first kept as a "draft" in your browser.
     Clicking "Publish" updates js/data.js in the GitHub repo,
     and the GitHub Pages site updates in 1–2 minutes.
   • Photo uploads are saved in the repo's images/products/ folder.
   ========================================================= */
(() => {
  const icon = Icons.icon;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const slugify = (t) => String(t).toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-').slice(0, 70);

  const LS = {
    get(k, d) { try { const v = localStorage.getItem('zimo_admin_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('zimo_admin_' + k, JSON.stringify(v)); } catch { toast('Browser storage is full or blocked', true); } },
    del(k) { try { localStorage.removeItem('zimo_admin_' + k); } catch { /* ignore */ } },
  };
  const guessRepo = () => {
    const m = location.hostname.match(/^([\w-]+)\.github\.io$/);
    const repo = location.pathname.split('/').filter(Boolean)[0];
    return m && repo && !repo.endsWith('.html') ? `${m[1]}/${repo}` : 'rehmikhan2334/zimostore';
  };

  /* ---------------- State ---------------- */
  const S = {
    auth: LS.get('auth', null),          // { token, repo, branch } | { local: true }
    store: null, base: null, sha: null,  // base = last published copy
    dirty: false, previews: LS.get('previews', {}),
    view: 'dashboard', param: null, busy: false,
  };
  const markDirty = () => { S.dirty = JSON.stringify(S.store) !== JSON.stringify(S.base); LS.set('draft', S.dirty ? S.store : null); renderTopbar(); };
  const money = (n) => Number(n || 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const deptName = (id) => (S.store.departments.find((d) => d.id === id) || {}).name || id;
  const catName = (id) => (S.store.categories.find((c) => c.id === id) || {}).name || id;
  const imgSrc = (src) => (S.previews[src] || src || '');

  /* ---------------- GitHub API ---------------- */
  const b64encode = (str) => { const bytes = new TextEncoder().encode(str); let bin = ''; bytes.forEach((b) => (bin += String.fromCharCode(b))); return btoa(bin); };
  const b64decode = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, '')), (c) => c.charCodeAt(0)));
  async function gh(path, opts = {}) {
    const { token, repo } = S.auth;
    const res = await fetch(`https://api.github.com/repos/${repo}${path}`, {
      ...opts,
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = res.status === 401 ? 'The token is invalid or has expired' : res.status === 403 ? 'This token cannot write to the repo (it needs Contents: Read and write)' : res.status === 404 ? 'Repo or file not found — please check the repo name' : res.status === 409 ? 'The file was changed by someone else — refresh the page and try again' : data.message || 'GitHub error';
      throw new Error(`${msg} (${res.status})`);
    }
    return data;
  }
  const parseStore = (src) => { const a = src.indexOf('{', src.indexOf('const STORE')); const b = src.lastIndexOf('}'); return JSON.parse(src.slice(a, b + 1)); };
  const buildDataFile = (store) => `/* =========================================================\n   ZimoStore — STORE DATA\n   This file is updated automatically by the Admin Dashboard (admin.html).\n   Prices are in US dollars. If CONFIG.showPrices is false, the site shows\n   "Check price on Amazon" instead of prices (safer for Amazon's policy).\n   If you edit it by hand, keep the JSON format valid.\n   ========================================================= */\nconst STORE = ${JSON.stringify(store, null, 2)};\n`;

  async function loadRemote() {
    const f = await gh(`/contents/js/data.js?ref=${encodeURIComponent(S.auth.branch)}&t=${Date.now()}`);
    S.sha = f.sha;
    return parseStore(b64decode(f.content));
  }
  async function publish() {
    if (S.auth.local) { downloadData(); return; }
    if (S.busy) return;
    S.busy = true; renderTopbar();
    try {
      const msg = `Update store data from admin (${new Date().toLocaleString()})`;
      const r = await gh('/contents/js/data.js', { method: 'PUT', body: JSON.stringify({ message: msg, content: b64encode(buildDataFile(S.store)), sha: S.sha, branch: S.auth.branch }) });
      S.sha = r.content.sha; S.base = clone(S.store); LS.del('draft'); S.dirty = false;
      toast('Published! The website will update in 1–2 minutes.');
    } catch (e) { toast(e.message, true); }
    S.busy = false; renderTopbar();
  }
  function downloadData() {
    const blob = new Blob([buildDataFile(S.store)], { type: 'text/javascript' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'data.js'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('data.js downloaded — replace the file in the repo\'s js/ folder.');
  }

  /* Image upload → resize → commit to images/products/ */
  function resizeImage(file, max = 1400) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => {
        const im = new Image();
        im.onload = () => {
          const k = Math.min(1, max / Math.max(im.width, im.height));
          const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(im, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.85));
        };
        im.onerror = () => reject(new Error('This file does not look like a photo'));
        im.src = fr.result;
      };
      fr.onerror = () => reject(new Error('Could not read the file'));
      fr.readAsDataURL(file);
    });
  }
  async function uploadImage(file, nameHint = 'photo') {
    const dataUrl = await resizeImage(file);
    if (S.auth.local) return dataUrl; // local mode: embed photo directly
    const path = `images/products/${slugify(nameHint) || 'photo'}-${Date.now().toString(36)}.jpg`;
    await gh(`/contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: `Upload ${path}`, content: dataUrl.split(',')[1], branch: S.auth.branch }) });
    S.previews[path] = dataUrl; LS.set('previews', Object.fromEntries(Object.entries(S.previews).slice(-20)));
    return path;
  }

  /* ---------------- UI helpers ---------------- */
  function toast(msg, bad = false) {
    const t = $('#toast'); t.className = 'toast show' + (bad ? ' bad' : ''); t.innerHTML = icon(bad ? 'info' : 'check', 18) + `<span>${esc(msg)}</span>`;
    clearTimeout(toast.t); toast.t = setTimeout(() => (t.className = 'toast'), bad ? 6000 : 3200);
  }
  function confirmBox(title, text, okLabel = 'Delete') {
    return new Promise((resolve) => {
      const m = $('#modal');
      m.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="modal-actions"><button class="btn btn-ghost" data-r="0">Cancel</button><button class="btn btn-danger" data-r="1">${esc(okLabel)}</button></div></div>`;
      m.classList.add('open');
      m.onclick = (e) => { const b = e.target.closest('[data-r]'); if (b || e.target === m) { m.classList.remove('open'); resolve(b ? b.dataset.r === '1' : false); } };
    });
  }
  const go = (view, param) => { location.hash = view + (param != null ? '/' + param : ''); };
  const field = (label, html, hint = '', cls = '') => `<label class="fld ${cls}"><span class="lbl">${label}</span>${html}${hint ? `<small>${hint}</small>` : ''}</label>`;
  const thumb = (src, cls = 'th') => `<span class="${cls}">${src ? `<img src="${esc(imgSrc(src))}" alt="" loading="lazy" onerror="this.style.opacity=0">` : icon('bag', 18)}</span>`;

  /* ---------------- Login ---------------- */
  function renderLogin(err = '') {
    $('#root').innerHTML = `<div class="login">
      <div class="login-card">
        <a class="logo" href="index.html"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a>
        <h1>Admin Dashboard</h1>
        <p class="muted">Manage products, categories and settings here. Changes are saved straight to your GitHub repo.</p>
        ${err ? `<div class="alert bad">${icon('info', 18)}<span>${esc(err)}</span></div>` : ''}
        <form id="login-form">
          ${field('GitHub Repository', `<input name="repo" required value="${esc((S.auth && S.auth.repo) || guessRepo())}" placeholder="username/repo">`, 'Example: rehmikhan2334/zimostore')}
          ${field('Branch', `<input name="branch" required value="${esc((S.auth && S.auth.branch) || 'main')}">`)}
          ${field('GitHub Access Token', `<input name="token" type="password" required placeholder="github_pat_..." autocomplete="off">`, 'Your token is saved only in this browser and is never sent anywhere else.')}
          <button class="btn btn-primary btn-block" type="submit">${icon('shield', 18)} Connect & Login</button>
        </form>
        <div class="or"><span>or</span></div>
        <button class="btn btn-ghost btn-block" id="local-mode">Try without GitHub (file download mode)</button>
        <details class="help"><summary>${icon('info', 16)} How do I create a token? (one-time setup)</summary>
          <ol>
            <li>Log in to GitHub → <b>Settings</b> → <b>Developer settings</b> → <b>Personal access tokens</b> → <b>Fine-grained tokens</b> → <b>Generate new token</b>.</li>
            <li>Name: <i>ZimoStore Admin</i>. Choose any expiration (for example, 1 year).</li>
            <li><b>Repository access</b> → <i>Only select repositories</i> → choose your store repo.</li>
            <li><b>Permissions</b> → <b>Contents</b> → <i>Read and write</i>.</li>
            <li>Click <b>Generate token</b>, then copy the token and paste it here.</li>
          </ol>
          <a class="link" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">Open the token page ${icon('ext', 14)}</a>
        </details>
      </div>
    </div>`;
    $('#login-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      S.auth = { repo: fd.get('repo').trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, ''), branch: fd.get('branch').trim(), token: fd.get('token').trim() };
      const btn = e.target.querySelector('button'); btn.disabled = true; btn.innerHTML = 'Connecting…';
      try { await boot(); LS.set('auth', S.auth); } catch (er) { S.auth = null; renderLogin(er.message); }
    };
    $('#local-mode').onclick = () => { S.auth = { local: true }; LS.set('auth', S.auth); boot(); };
  }

  async function boot() {
    if (S.auth.local) { S.sha = null; S.base = clone(STORE); }
    else { S.base = await loadRemote(); }
    const draft = LS.get('draft', null);
    S.store = draft ? draft : clone(S.base);
    S.dirty = !!draft;
    renderShell(); route();
    if (draft) toast('Your previous unpublished changes have been restored.');
  }

  /* ---------------- Shell ---------------- */
  const NAV = [
    ['dashboard', 'Dashboard', 'grid'], ['products', 'Products', 'bag'], ['product-new', 'Add Product', 'plus'],
    ['categories', 'Categories', 'filter'], ['departments', 'Departments', 'home'], ['settings', 'Store Settings', 'sparkle'],
  ];
  function renderShell() {
    $('#root').innerHTML = `<div class="app">
      <aside class="side" id="side">
        <a class="logo" href="#dashboard"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a>
        <span class="side-tag">Admin</span>
        <nav>${NAV.map(([v, t, i]) => `<a href="#${v}" data-nav="${v}">${icon(i, 18)}<span>${t}</span></a>`).join('')}</nav>
        <div class="side-foot">
          <a href="index.html" target="_blank" rel="noopener">${icon('ext', 16)} View store</a>
          <div class="conn">${S.auth.local ? `${icon('info', 14)} Local mode` : `${icon('check', 14)} ${esc(S.auth.repo)}`}</div>
          <button id="logout">${icon('x', 16)} Logout</button>
        </div>
      </aside>
      <div class="side-bg" id="side-bg"></div>
      <div class="main">
        <header class="top" id="top"></header>
        <main class="content" id="view"></main>
      </div>
    </div>`;
    $('#logout').onclick = async () => {
      if (S.dirty && !(await confirmBox('Logout?', 'Your unpublished changes will stay saved as a draft in this browser.', 'Logout'))) return;
      S.auth = null; LS.del('auth'); renderLogin();
    };
    $('#side-bg').onclick = () => $('#side').classList.remove('open');
    renderTopbar();
  }
  function renderTopbar() {
    const top = $('#top'); if (!top) return;
    const title = { dashboard: 'Dashboard', products: 'Products', 'product-new': 'Add Product', 'product-edit': 'Edit Product', categories: 'Categories', departments: 'Departments', settings: 'Store Settings' }[S.view] || '';
    top.innerHTML = `<button class="icon-btn menu" id="menu-btn" aria-label="Menu">${icon('menu', 22)}</button>
      <h1>${title}</h1>
      <div class="top-actions">
        ${S.dirty ? `<span class="pill warn">${icon('info', 14)} Unpublished changes</span><button class="btn btn-ghost btn-sm" id="discard">Discard</button>` : `<span class="pill ok">${icon('check', 14)} All changes live</span>`}
        <button class="btn btn-primary btn-sm" id="publish" ${!S.dirty || S.busy ? 'disabled' : ''}>${S.busy ? 'Publishing…' : S.auth.local ? `${icon('ext', 16)} Download data.js` : `${icon('refresh', 16)} Publish`}</button>
      </div>`;
    $('#menu-btn').onclick = () => $('#side').classList.add('open');
    $('#publish').onclick = publish;
    const d = $('#discard'); if (d) d.onclick = async () => { if (await confirmBox('Discard changes?', 'Your unpublished changes will be deleted and the live data will be restored.', 'Discard')) { S.store = clone(S.base); markDirty(); route(); } };
  }

  /* ---------------- Router ---------------- */
  function route() {
    if (!S.store) return;
    const [view, param] = (location.hash.slice(1) || 'dashboard').split('/');
    S.view = ['dashboard', 'products', 'product-new', 'product-edit', 'categories', 'departments', 'settings'].includes(view) ? view : 'dashboard';
    S.param = param ? decodeURIComponent(param) : null;
    $$('[data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === S.view || (S.view === 'product-edit' && a.dataset.nav === 'products')));
    $('#side') && $('#side').classList.remove('open');
    renderTopbar();
    const v = $('#view');
    v.oninput = v.onclick = v.onchange = v.onsubmit = null;
    ({ dashboard: viewDashboard, products: viewProducts, 'product-new': () => viewProductForm(null), 'product-edit': () => viewProductForm(+S.param), categories: viewCategories, departments: viewDepartments, settings: viewSettings })[S.view](v);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', (e) => { if (S.dirty && !S.auth?.local) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------------- Dashboard ---------------- */
  function viewDashboard(v) {
    const st = S.store, ps = st.products;
    const visible = ps.filter((p) => !p.hidden).length, sale = ps.filter((p) => p.oldPrice && p.oldPrice > p.price).length;
    const brands = new Set(ps.map((p) => p.brand)).size;
    const max = Math.max(1, ...st.departments.map((d) => ps.filter((p) => p.dept === d.id).length));
    const recent = [...ps].sort((a, b) => b.id - a.id).slice(0, 6);
    v.innerHTML = `
      ${S.auth.local ? `<div class="alert">${icon('info', 18)}<span><b>Local mode:</b> changes are saved in this browser. To go live, click "Download data.js" and replace the file in the repo's <code>js/</code> folder — or log in with a GitHub token to publish in one click.</span></div>` : ''}
      <div class="stats">
        ${[['Total products', ps.length, 'bag'], ['Visible on site', visible, 'check'], ['On sale', sale, 'tag'], ['Categories', st.categories.length, 'filter'], ['Departments', st.departments.length, 'home'], ['Brands', brands, 'sparkle']].map(([t, n, i]) => `<div class="stat"><span class="si">${icon(i, 20)}</span><b>${n}</b><span>${t}</span></div>`).join('')}
      </div>
      <div class="dash-grid">
        <section class="card">
          <div class="card-head"><h2>Recently added</h2><a class="link" href="#products">All products ${icon('chev', 14)}</a></div>
          <div class="mini-list">${recent.map((p) => `<a href="#product-edit/${p.id}">${thumb(p.image)}<span><b>${esc(p.title)}</b><small>${esc(deptName(p.dept))} · ${esc(catName(p.category))}</small></span><span class="pr">${money(p.price)}</span></a>`).join('')}</div>
        </section>
        <section class="card">
          <div class="card-head"><h2>Products by department</h2></div>
          <div class="bars">${st.departments.map((d) => { const n = ps.filter((p) => p.dept === d.id).length; return `<div class="bar"><span>${esc(d.name)}</span><div><i style="width:${(n / max) * 100}%"></i></div><b>${n}</b></div>`; }).join('')}</div>
          <div class="quick">
            <a class="btn btn-primary" href="#product-new">${icon('plus', 16)} Add new product</a>
            <a class="btn btn-ghost" href="#categories">${icon('filter', 16)} Manage categories</a>
          </div>
        </section>
      </div>
      <section class="card how">
        <h2>How to add a listing</h2>
        <ol class="steps">
          <li>Click <b>Add Product</b> and fill in the name, price, department and category.</li>
          <li>Under <b>Photos</b>, upload photos from your computer (or paste a photo link).</li>
          <li>Under <b>Amazon link</b>, paste the product's Amazon affiliate link (amzn.to or amazon.com/...?tag=yourtag-20). If you leave it empty, an Amazon search link with your tag is used.</li>
          <li>Click <b>Save product</b>, then <b>${S.auth.local ? 'Download data.js' : 'Publish'}</b> at the top. The website updates in 1–2 minutes.</li>
        </ol>
      </section>`;
  }

  /* ---------------- Products list ---------------- */
  function viewProducts(v) {
    const st = S.store;
    const q = LS.get('pq', { s: '', d: '', c: '' });
    v.innerHTML = `
      <div class="toolbar">
        <div class="search">${icon('search', 18)}<input id="ps" placeholder="Search by name or brand…" value="${esc(q.s)}"></div>
        <select id="pd"><option value="">All departments</option>${st.departments.map((d) => `<option value="${d.id}" ${q.d === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select>
        <select id="pc"><option value="">All categories</option></select>
        <a class="btn btn-primary" href="#product-new">${icon('plus', 16)} Add product</a>
      </div>
      <div class="card flush"><div class="table-wrap"><table class="table">
        <thead><tr><th>Product</th><th>Department / Category</th><th>Price</th><th>Badge</th><th>Status</th><th></th></tr></thead>
        <tbody id="ptbody"></tbody></table></div>
        <div class="empty" id="pempty" hidden>${icon('search', 28)}<p>No products found.</p></div>
      </div>`;
    const fillCats = () => { const d = $('#pd').value; $('#pc').innerHTML = `<option value="">All categories</option>` + st.categories.filter((c) => !d || c.dept === d).map((c) => `<option value="${c.id}" ${q.c === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join(''); };
    const draw = () => {
      q.s = $('#ps').value; q.d = $('#pd').value; q.c = $('#pc').value; LS.set('pq', q);
      const s = q.s.toLowerCase();
      const rows = st.products.filter((p) => (!q.d || p.dept === q.d) && (!q.c || p.category === q.c) && (!s || (p.title + ' ' + p.brand).toLowerCase().includes(s))).sort((a, b) => b.id - a.id);
      $('#ptbody').innerHTML = rows.map((p) => `<tr>
        <td><a class="prod" href="#product-edit/${p.id}">${thumb(p.image)}<span><b>${esc(p.title)}</b><small>${esc(p.brand || '')}</small></span></a></td>
        <td><span class="muted">${esc(deptName(p.dept))}</span><br>${esc(catName(p.category))}</td>
        <td class="nw"><b>${money(p.price)}</b>${p.oldPrice ? `<br><s class="muted">${money(p.oldPrice)}</s>` : ''}</td>
        <td>${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : '<span class="muted">—</span>'}</td>
        <td><button class="switch ${p.hidden ? '' : 'on'}" data-toggle="${p.id}" title="Show/hide on website"><i></i><span>${p.hidden ? 'Hidden' : 'Visible'}</span></button></td>
        <td class="acts"><a class="icon-btn" href="#product-edit/${p.id}" title="Edit">${icon('edit', 17)}</a><button class="icon-btn" data-dup="${p.id}" title="Duplicate">${icon('copy', 17)}</button><button class="icon-btn danger" data-del="${p.id}" title="Delete">${icon('trash', 17)}</button></td>
      </tr>`).join('');
      $('#pempty').hidden = rows.length > 0;
    };
    fillCats(); draw();
    $('#ps').oninput = draw; $('#pd').onchange = () => { q.c = ''; fillCats(); draw(); }; $('#pc').onchange = draw;
    $('#ptbody').onclick = async (e) => {
      const t = e.target.closest('[data-toggle]'), d = e.target.closest('[data-del]'), c = e.target.closest('[data-dup]');
      if (t) { const p = st.products.find((x) => x.id === +t.dataset.toggle); p.hidden = !p.hidden; if (!p.hidden) delete p.hidden; markDirty(); draw(); }
      if (c) { const p = clone(st.products.find((x) => x.id === +c.dataset.dup)); p.id = nextId(); p.title += ' (copy)'; p.slug = uniqueSlug(slugify(p.title)); st.products.push(p); markDirty(); toast('Copy created'); go('product-edit', p.id); }
      if (d) { const p = st.products.find((x) => x.id === +d.dataset.del); if (await confirmBox('Delete product?', `"${p.title}" will be permanently removed from the website (after you publish).`)) { st.products = st.products.filter((x) => x !== p); markDirty(); draw(); toast('Product deleted'); } }
    };
  }
  const nextId = () => Math.max(0, ...S.store.products.map((p) => p.id)) + 1;
  const uniqueSlug = (base, selfId) => { let s = base || 'product', n = 2; while (S.store.products.some((p) => p.slug === s && p.id !== selfId)) s = `${base}-${n++}`; return s; };

  /* ---------------- Product form ---------------- */
  function viewProductForm(id) {
    const st = S.store;
    const existing = id ? st.products.find((p) => p.id === id) : null;
    if (id && !existing) { v404(); return; }
    const p = existing ? clone(existing) : { id: null, slug: '', title: '', dept: st.departments[0].id, category: '', brand: '', price: '', oldPrice: null, rating: 4.5, reviews: 0, badge: null, image: '', gallery: [], buyUrl: '', highlights: ['', '', ''], description: '', specs: {} };
    let photos = [p.image, ...(p.gallery || [])].filter(Boolean);
    let specs = Object.entries(p.specs || {}); if (!specs.length) specs = [['', '']];
    let slugTouched = !!existing;
    const v = $('#view');
    v.innerHTML = `<form class="pform" id="pform" novalidate>
      <div class="pform-main">
        <section class="card"><h2>Basic info</h2>
          ${field('Product name *', `<input name="title" required value="${esc(p.title)}" placeholder="e.g. Classic White Leather Sneakers">`)}
          <div class="row2">
            ${field('URL (slug)', `<input name="slug" value="${esc(p.slug)}" placeholder="auto">`, 'Website link: #/product/<b id="slug-prev">' + esc(p.slug || '…') + '</b>')}
            ${field('Brand', `<input name="brand" value="${esc(p.brand)}" list="brands" placeholder="Brand name"><datalist id="brands">${[...new Set(st.products.map((x) => x.brand))].map((b) => `<option value="${esc(b)}">`).join('')}</datalist>`)}
          </div>
          <div class="row2">
            ${field('Department *', `<select name="dept">${st.departments.map((d) => `<option value="${d.id}" ${p.dept === d.id ? 'selected' : ''}>${esc(d.name)}</option>`).join('')}</select>`)}
            ${field('Category *', `<select name="category" id="cat-sel"></select>`)}
          </div>
          ${field('Short description', `<textarea name="description" rows="3" placeholder="1–2 lines about the product">${esc(p.description)}</textarea>`)}
        </section>

        <section class="card"><h2>Photos</h2>
          <p class="muted small">The first photo is the main photo. Square (1:1) photos look best.</p>
          <div class="photos" id="photos"></div>
          <div class="photo-add">
            <label class="btn btn-dark btn-sm upl">${icon('upload', 16)} Upload photos<input type="file" id="upl" accept="image/*" multiple hidden></label>
            <div class="url-add"><input id="purl" placeholder="…or paste a photo link (https://...)"><button type="button" class="btn btn-ghost btn-sm" id="purl-add">Add</button></div>
          </div>
        </section>

        <section class="card"><h2>Highlights</h2>
          <p class="muted small">Short points shown with a check mark on the product page.</p>
          <div id="hls"></div>
          <button type="button" class="btn btn-ghost btn-sm" id="hl-add">+ Add point</button>
        </section>

        <section class="card"><h2>Specifications</h2>
          <div id="specs"></div>
          <button type="button" class="btn btn-ghost btn-sm" id="sp-add">+ Add row</button>
        </section>
      </div>

      <div class="pform-side">
        <section class="card"><h2>Pricing</h2>
          ${field(`Price (${esc(st.CONFIG.currency)}) *`, `<input name="price" type="number" min="0" step="0.01" required value="${esc(p.price)}">`)}
          ${field(`Old price (${esc(st.CONFIG.currency)})`, `<input name="oldPrice" type="number" min="0" step="0.01" value="${esc(p.oldPrice ?? '')}" placeholder="optional">`, 'Only if Amazon shows the same list price. Always fill in the price — it is used by the price filter.')}
          <div class="off-prev" id="off-prev"></div>
        </section>
        <section class="card"><h2>Amazon button</h2>
          ${field('Amazon affiliate link', `<input name="buyUrl" value="${esc(p.buyUrl || '')}" placeholder="https://amzn.to/xxxxxxx">`, 'amzn.to or amazon.com link (with your tag). The button shows “View on Amazon” and the link is marked nofollow/sponsored.')}
        </section>
        <section class="card"><h2>Display</h2>
          ${field('Badge', `<select name="badge"><option value="">None</option>${st.badgesList.map((b) => `<option ${p.badge === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select>`)}
          <div class="row2">
            ${field('Rating (0–5)', `<input name="rating" type="number" min="0" max="5" step="0.1" value="${esc(p.rating)}">`)}
            ${field('Reviews', `<input name="reviews" type="number" min="0" step="1" value="${esc(p.reviews)}">`)}
          </div>
          <label class="check"><input type="checkbox" name="hidden" ${p.hidden ? 'checked' : ''}> Hide on website</label>
        </section>
        <div class="form-actions">
          <button class="btn btn-primary btn-block" type="submit">${icon('check', 18)} Save product</button>
          <a class="btn btn-ghost btn-block" href="#products">Cancel</a>
          ${existing ? `<button type="button" class="btn btn-danger-ghost btn-block" id="pdel">${icon('trash', 16)} Delete product</button>` : ''}
        </div>
      </div>
    </form>`;

    const form = $('#pform'), E = form.elements;
    const fillCats = () => { const d = E.dept.value; const cats = st.categories.filter((c) => c.dept === d); $('#cat-sel').innerHTML = cats.length ? cats.map((c) => `<option value="${c.id}" ${p.category === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('') : '<option value="">— create a category first —</option>'; };
    const drawPhotos = () => {
      $('#photos').innerHTML = photos.length ? photos.map((src, i) => `<div class="ph ${i === 0 ? 'is-main' : ''}">${thumb(src, 'ph-img')}${i === 0 ? '<span class="ph-tag">Main</span>' : `<button type="button" class="ph-btn" data-main="${i}" title="Make main">${icon('star', 14)}</button>`}<button type="button" class="ph-btn del" data-rm="${i}" title="Remove">${icon('x', 14)}</button></div>`).join('') : `<div class="ph-empty">${icon('bag', 26)}<span>No photos yet</span></div>`;
    };
    const drawHls = () => { $('#hls').innerHTML = p.highlights.map((h, i) => `<div class="li-row"><input value="${esc(h)}" data-hl="${i}" placeholder="e.g. 100% cotton"><button type="button" class="icon-btn" data-hlrm="${i}">${icon('x', 16)}</button></div>`).join(''); };
    const drawSpecs = () => { $('#specs').innerHTML = specs.map(([k, val], i) => `<div class="li-row two"><input value="${esc(k)}" data-sk="${i}" placeholder="Name (e.g. Material)"><input value="${esc(val)}" data-sv="${i}" placeholder="Value (e.g. Cotton)"><button type="button" class="icon-btn" data-sprm="${i}">${icon('x', 16)}</button></div>`).join(''); };
    const offPrev = () => { const pr = +E.price.value, op = +E.oldPrice.value; $('#off-prev').innerHTML = pr && op > pr ? `<span class="badge sale">-${Math.round((1 - pr / op) * 100)}% OFF</span> shoppers see a saving of ${money(op - pr)} (only when prices are shown)` : ''; };
    fillCats(); drawPhotos(); drawHls(); drawSpecs(); offPrev();

    E.dept.onchange = () => { p.category = ''; fillCats(); };
    E.title.oninput = () => { if (!slugTouched) { E.slug.value = uniqueSlug(slugify(E.title.value), p.id); $('#slug-prev').textContent = E.slug.value || '…'; } };
    E.slug.oninput = () => { slugTouched = true; $('#slug-prev').textContent = slugify(E.slug.value) || '…'; };
    E.price.oninput = offPrev; E.oldPrice.oninput = offPrev;
    $('#hls').oninput = (e) => { const i = e.target.dataset.hl; if (i != null) p.highlights[i] = e.target.value; };
    $('#hls').onclick = (e) => { const b = e.target.closest('[data-hlrm]'); if (b) { p.highlights.splice(+b.dataset.hlrm, 1); drawHls(); } };
    $('#hl-add').onclick = () => { p.highlights.push(''); drawHls(); $$('#hls input').pop().focus(); };
    $('#specs').oninput = (e) => { const k = e.target.dataset.sk, val = e.target.dataset.sv; if (k != null) specs[k][0] = e.target.value; if (val != null) specs[val][1] = e.target.value; };
    $('#specs').onclick = (e) => { const b = e.target.closest('[data-sprm]'); if (b) { specs.splice(+b.dataset.sprm, 1); drawSpecs(); } };
    $('#sp-add').onclick = () => { specs.push(['', '']); drawSpecs(); };
    $('#photos').onclick = (e) => {
      const m = e.target.closest('[data-main]'), r = e.target.closest('[data-rm]');
      if (m) { const [x] = photos.splice(+m.dataset.main, 1); photos.unshift(x); drawPhotos(); }
      if (r) { photos.splice(+r.dataset.rm, 1); drawPhotos(); }
    };
    $('#purl-add').onclick = () => { const u = $('#purl').value.trim(); if (!/^https?:\/\/|^images\//.test(u)) { toast('Please enter a valid photo link (https://...)', true); return; } photos.push(u); $('#purl').value = ''; drawPhotos(); };
    $('#upl').onchange = async (e) => {
      const files = [...e.target.files]; e.target.value = '';
      for (const f of files) {
        const ph = document.createElement('div'); ph.className = 'ph loading'; ph.innerHTML = '<span class="spin"></span>'; $('#photos').appendChild(ph);
        try { photos.push(await uploadImage(f, E.title.value || f.name.replace(/\.\w+$/, ''))); toast('Photo uploaded'); } catch (er) { toast(er.message, true); }
        drawPhotos();
      }
    };
    const del = $('#pdel'); if (del) del.onclick = async () => { if (await confirmBox('Delete product?', `"${existing.title}" will be deleted.`)) { st.products = st.products.filter((x) => x.id !== existing.id); markDirty(); toast('Product deleted'); go('products'); } };

    form.onsubmit = (e) => {
      e.preventDefault();
      const f = E, errs = [];
      const title = f.title.value.trim(), price = Math.round(+f.price.value * 100) / 100, oldPrice = f.oldPrice.value ? Math.round(+f.oldPrice.value * 100) / 100 : null;
      if (!title) errs.push('Enter a product name');
      if (!(price > 0)) errs.push('Enter a price');
      if (!f.category.value) errs.push('Choose a category');
      if (!photos.length) errs.push('Add at least one photo');
      if (f.buyUrl.value && !/^https:\/\/(www\.)?(amzn\.to|amazon\.com|a\.co)\//i.test(f.buyUrl.value.trim())) errs.push('The Amazon link must start with https://amzn.to/ or https://www.amazon.com/');
      if (errs.length) { toast(errs.join(' · '), true); return; }
      const out = {
        id: existing ? existing.id : nextId(),
        slug: uniqueSlug(slugify(f.slug.value || title), existing ? existing.id : -1),
        title, dept: f.dept.value, category: f.category.value, brand: f.brand.value.trim(),
        price, oldPrice: oldPrice && oldPrice > price ? oldPrice : null,
        rating: Math.min(5, Math.max(0, +f.rating.value || 0)), reviews: Math.max(0, Math.round(+f.reviews.value || 0)),
        badge: f.badge.value || null, image: photos[0], gallery: photos.slice(1),
        highlights: p.highlights.map((h) => h.trim()).filter(Boolean), description: f.description.value.trim(),
        specs: Object.fromEntries(specs.filter(([k, val]) => k.trim() && String(val).trim()).map(([k, val]) => [k.trim(), String(val).trim()])),
      };
      if (f.buyUrl.value.trim()) out.buyUrl = f.buyUrl.value.trim();
      if (f.hidden.checked) out.hidden = true;
      if (!out.gallery.length) delete out.gallery;
      if (existing) st.products[st.products.indexOf(existing)] = out; else st.products.push(out);
      markDirty();
      toast(existing ? 'Product updated — now click Publish' : 'Product added — now click Publish');
      go('products');
    };
  }
  function v404() { $('#view').innerHTML = `<div class="card empty">${icon('search', 28)}<p>This product was not found.</p><a class="btn btn-ghost" href="#products">Back to products</a></div>`; }

  /* ---------------- Categories ---------------- */
  function viewCategories(v) {
    const st = S.store;
    v.innerHTML = `<p class="muted intro">Categories inside each department. Type directly to rename one.</p>
      <div class="cat-grid">${st.departments.map((d) => `<section class="card"><div class="card-head"><h2>${esc(d.name)}</h2><span class="muted small">${st.products.filter((p) => p.dept === d.id).length} products</span></div>
        <div class="cats">${st.categories.filter((c) => c.dept === d.id).map((c) => `<div class="li-row"><input value="${esc(c.name)}" data-cname="${c.id}"><span class="cnt">${st.products.filter((p) => p.category === c.id).length}</span><button class="icon-btn danger" data-cdel="${c.id}" title="Delete">${icon('x', 16)}</button></div>`).join('')}</div>
        <form class="li-row add" data-cadd="${d.id}"><input placeholder="New category name" required><button class="btn btn-dark btn-sm">Add</button></form>
      </section>`).join('')}</div>`;
    v.oninput = (e) => { const id = e.target.dataset.cname; if (id) { const c = st.categories.find((x) => x.id === id); c.name = e.target.value; markDirty(); } };
    v.onclick = async (e) => {
      const b = e.target.closest('[data-cdel]'); if (!b) return;
      const c = st.categories.find((x) => x.id === b.dataset.cdel), n = st.products.filter((p) => p.category === c.id).length;
      if (n) { toast(`"${c.name}" has ${n} products — move them to another category first`, true); return; }
      if (await confirmBox('Delete category?', `"${c.name}" will be deleted.`)) { st.categories = st.categories.filter((x) => x !== c); markDirty(); viewCategories(v); }
    };
    v.onsubmit = (e) => {
      e.preventDefault(); const f = e.target.closest('[data-cadd]'); const name = f.querySelector('input').value.trim(); if (!name) return;
      let id = slugify(name), k = 2; while (st.categories.some((c) => c.id === id)) id = `${slugify(name)}-${k++}`;
      st.categories.push({ id, dept: f.dataset.cadd, name }); markDirty(); toast('Category added'); viewCategories(v);
    };
  }

  /* ---------------- Departments ---------------- */
  function viewDepartments(v) {
    const st = S.store;
    v.innerHTML = `<p class="muted intro">Departments appear on the homepage and in the menu. Portrait (tall) photos look best.</p>
      <div class="dept-list">${st.departments.map((d, i) => `<section class="card dept">
        <div class="dept-img">${thumb(d.image, 'di')}<label class="btn btn-ghost btn-sm upl">${icon('upload', 14)} Change photo<input type="file" accept="image/*" hidden data-dimg="${i}"></label></div>
        <div class="dept-f">
          <div class="row2">${field('Name', `<input value="${esc(d.name)}" data-d="${i}" data-k="name">`)}${field('Short name (tabs)', `<input value="${esc(d.short)}" data-d="${i}" data-k="short">`)}</div>
          ${field('Description', `<input value="${esc(d.blurb)}" data-d="${i}" data-k="blurb">`)}
          ${field('Photo link', `<input value="${esc(d.image)}" data-d="${i}" data-k="image">`)}
        </div></section>`).join('')}</div>`;
    v.oninput = (e) => { const i = e.target.dataset.d; if (i != null) { st.departments[i][e.target.dataset.k] = e.target.value; markDirty(); if (e.target.dataset.k === 'image') $$('.dept .di img')[i] && ($$('.dept .di img')[i].src = imgSrc(e.target.value)); } };
    v.onchange = async (e) => {
      const i = e.target.dataset.dimg; if (i == null || !e.target.files[0]) return;
      try { const path = await uploadImage(e.target.files[0], 'dept-' + st.departments[i].id); st.departments[i].image = path; markDirty(); toast('Photo updated'); viewDepartments(v); } catch (er) { toast(er.message, true); }
    };
  }

  /* ---------------- Settings ---------------- */
  function viewSettings(v) {
    const st = S.store, C = st.CONFIG;
    const f = (k, label, hint = '', type = 'text') => field(label, `<input type="${type}" value="${esc(C[k])}" data-cfg="${k}">`, hint);
    const imgF = (k, label) => field(label, `<div class="img-in">${thumb(st.siteImages[k], 'th')}<input value="${esc(st.siteImages[k])}" data-si="${k}"></div>`);
    v.innerHTML = `<div class="set-grid">
      <section class="card"><h2>Store</h2>${f('storeName', 'Store name')}${f('tagline', 'Tagline')}${f('perPage', 'Products per page', '', 'number')}</section>
      <section class="card"><h2>Amazon</h2>${f('amazonTag', 'Amazon Associates tag', 'Example: zimostore-20 (used only for products without their own Amazon link)')}
        ${field('Prices', `<label class="chk"><input type="checkbox" data-cfgbool="showPrices" ${C.showPrices ? 'checked' : ''}> Show $ prices on the website</label>`, 'Off (recommended): shows “Check price on Amazon” instead of a price. If you turn this on, always keep prices up to date with Amazon.')}</section>
      <section class="card"><h2>Contact</h2>${f('email', 'Email')}${f('location', 'Location line', 'Example: Serving readers across the United States')}</section>
      <section class="card"><h2>Social links</h2>${['instagram', 'facebook', 'tiktok', 'youtube'].map((k) => field({ instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok', youtube: 'YouTube' }[k], `<input value="${esc(C.social[k])}" data-soc="${k}" placeholder="https://...">`)).join('')}</section>
      <section class="card"><h2>Disclosure</h2>${field('Affiliate disclosure (shown on every page)', `<textarea rows="4" data-cfg="disclosure">${esc(C.disclosure)}</textarea>`)}</section>
      <section class="card wide"><h2>Banner & page photos</h2>
        <div class="row2">${imgF('promoFashion', 'Homepage banner 1')}${imgF('promoBeauty', 'Homepage banner 2')}${imgF('blogHero', 'Guides page')}${imgF('aboutHero', 'About page')}${imgF('contactHero', 'Contact page')}</div>
      </section>
      ${S.auth.local ? '' : `<section class="card wide"><h2>GitHub connection</h2><p class="muted">Repo: <b>${esc(S.auth.repo)}</b> · Branch: <b>${esc(S.auth.branch)}</b></p><p class="muted small">Website link: <a class="link" href="https://${esc(S.auth.repo.split('/')[0])}.github.io/${esc(S.auth.repo.split('/')[1])}/" target="_blank" rel="noopener">https://${esc(S.auth.repo.split('/')[0])}.github.io/${esc(S.auth.repo.split('/')[1])}/</a></p></section>`}
    </div>`;
    v.oninput = (e) => {
      const t = e.target;
      if (t.dataset.cfg) { C[t.dataset.cfg] = t.type === 'number' ? +t.value : t.value; markDirty(); }
      if (t.dataset.cfgbool) { C[t.dataset.cfgbool] = t.checked; markDirty(); }
      if (t.dataset.soc) { C.social[t.dataset.soc] = t.value || '#'; markDirty(); }
      if (t.dataset.si) { st.siteImages[t.dataset.si] = t.value; markDirty(); const im = t.parentNode.querySelector('img'); if (im) im.src = imgSrc(t.value); }
    };
  }

  /* ---------------- Start ---------------- */
  (async () => {
    if (!S.auth) return renderLogin();
    $('#root').innerHTML = `<div class="loading-screen"><span class="spin"></span><p>Loading store…</p></div>`;
    try { await boot(); } catch (e) { renderLogin(e.message); }
  })();
})();
