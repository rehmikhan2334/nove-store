/* App shell: router, header, footer, events */
const routes = [
  [/^\/$/, pageHome], [/^\/shop$/, pageShop], [/^\/search$/, pageShop], [/^\/product\/([^/]+)$/, pageProduct],
  [/^\/categories$/, pageCategories], [/^\/blog$/, pageBlog], [/^\/blog\/([^/]+)$/, pagePost],
  [/^\/wishlist$/, pageWishlist], [/^\/about$/, pageAbout], [/^\/contact$/, pageContact],
  [/^\/disclosure$/, pageDisclosure], [/^\/privacy$/, pagePrivacy],
];
const parseHash = () => { const [path, qs = ''] = (location.hash.slice(1) || '/').split('?'); return { path: path || '/', q: new URLSearchParams(qs) }; };
function go(path, params) {
  const qs = params ? new URLSearchParams(Object.entries(params).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)).map(([k, v]) => [k, Array.isArray(v) ? v.join(',') : v])).toString() : '';
  location.hash = path + (qs ? '?' + qs : '');
}

let reopenFilters = false, cleanup = null, lastPath = null, revealIO = null;
function render() {
  if (typeof cleanup === 'function') cleanup();
  cleanup = null;
  const { path, q } = parseHash();
  let page = null;
  for (const [re, fn] of routes) { const m = path.match(re); if (m) { page = fn(m.slice(1).map(decodeURIComponent), q); break; } }
  if (!page) page = pageNotFound();
  document.title = page.title;
  document.body.className = page.bodyClass || '';
  $('#app').innerHTML = page.html;
  if (page.after) cleanup = page.after();
  const samePage = path === lastPath; lastPath = path;
  if (!samePage) window.scrollTo(0, 0);
  else if (q.has('page')) { const t = $('.results-bar'); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 150, behavior: 'smooth' }); }
  markNav(path, q); observeReveal(); updateWishCount(); closeDrawers();
  if (reopenFilters && $('#filter-drawer')) { reopenFilters = false; openDrawer('filter-drawer'); }
  const si = $('#q'); if (si && path === '/shop') si.value = q.get('q') || '';
}

function observeReveal() {
  const els = $$('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  if (!revealIO) revealIO = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => revealIO.observe(e));
}

function markNav(path, q) {
  $$('.catnav a').forEach((a) => {
    const h = a.getAttribute('href');
    a.classList.toggle('on', h === '#' + path + (q.toString() ? '?' + q.toString() : '') || (h === '#/shop' && path === '/shop' && !q.toString()));
  });
}

/* ---------- Header / footer ---------- */
function buildHeader() {
  const navCats = ['wall-decor', 'lighting', 'rugs', 'vases', 'pillows', 'mirrors', 'plants', 'candles', 'shelves'].map(catById);
  $('#header').innerHTML = `
    <div class="strip"><div class="wrap"><span>${icon('truck', 14)} <b>Fast delivery</b> on eligible items via Amazon</span><span class="hide-sm">${icon('sparkle', 14)} Hand-picked by our editors</span><span class="hide-sm">${icon('info', 14)} Prices & availability on Amazon</span></div></div>
    <header class="hdr"><div class="wrap">
      <div class="hdr-row">
        <button class="icon-btn menu-btn" data-action="open-menu" aria-label="Open menu">${icon('menu', 22)}</button>
        <a class="logo" href="#/" aria-label="${CONFIG.storeName} home"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a>
        <form class="search" role="search" data-form="search" autocomplete="off">
          <label class="sr" for="scat">Category</label>
          <select id="scat" aria-label="Search category"><option value="">All Decor</option>${categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
          <label class="sr" for="q">Search</label>
          <input id="q" type="search" placeholder="Search home decor, e.g. vase, mirror, boho…" aria-label="Search products">
          <button class="go" type="submit" aria-label="Search">${icon('search', 18)}</button>
          <div class="suggest" id="suggest" role="listbox"></div>
        </form>
        <div class="hdr-actions">
          <a class="hdr-link deals" href="#/shop?badge=Deal">Deals</a>
          <a class="hdr-link" href="#/blog">${icon('book', 18)} Guides</a>
          <a class="icon-btn" href="#/wishlist" aria-label="Wishlist">${icon('heart', 22)}<span class="count" data-wish-count></span></a>
        </div>
      </div></div>
      <nav class="catnav" aria-label="Categories"><div class="wrap"><ul>
        <li><a href="#/shop">All</a></li>
        ${navCats.map((c) => `<li><a href="#/shop?cat=${c.id}">${esc(c.name)}</a></li>`).join('')}
        <li><a class="hot" href="#/shop?budget=under-25">Under $25</a></li>
        <li><a href="#/shop?badge=Deal">Today's Deals</a></li>
      </ul></div></nav>
    </header>
    <div class="drawer-bg" id="menu-bg" data-action="close-drawers"></div>
    <aside class="drawer" id="menu" aria-label="Menu"><div class="drawer-head"><a class="logo" href="#/"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a><button class="icon-btn" data-action="close-drawers" aria-label="Close menu">${icon('x')}</button></div>
      <div class="drawer-body m-nav">
        <a href="#/">Home ${icon('chev', 16)}</a><a href="#/shop">Shop all decor ${icon('chev', 16)}</a><a href="#/shop?badge=Deal">Today's deals ${icon('chev', 16)}</a><a href="#/blog">Decor guides ${icon('chev', 16)}</a><a href="#/wishlist">Wishlist ${icon('chev', 16)}</a>
        <h4>Categories</h4>${categories.map((c) => `<a href="#/shop?cat=${c.id}">${esc(c.name)} ${icon('chev', 16)}</a>`).join('')}
        <h4>Rooms</h4>${rooms.map((r) => `<a href="#/shop?room=${r.id}">${esc(r.name)} ${icon('chev', 16)}</a>`).join('')}
        <h4>Help</h4><a href="#/about">About us ${icon('chev', 16)}</a><a href="#/contact">Contact ${icon('chev', 16)}</a><a href="#/disclosure">Affiliate disclosure ${icon('chev', 16)}</a>
      </div></aside>`;
}

function buildFooter() {
  const s = CONFIG.social;
  $('#footer').innerHTML = `<footer class="ftr"><div class="wrap">
    <div class="ftr-top">
      <div><a class="logo" href="#/"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a>
        <p>${esc(CONFIG.tagline)}. We hand-pick the best-loved home decor on Amazon so you can shop with confidence.</p>
        <div class="socials"><a href="${s.instagram}" aria-label="Instagram">${icon('insta', 18)}</a><a href="${s.pinterest}" aria-label="Pinterest">${icon('pin', 18)}</a><a href="${s.facebook}" aria-label="Facebook">${icon('fb', 18)}</a><a href="${s.youtube}" aria-label="YouTube">${icon('yt', 18)}</a></div></div>
      <div><h4>Shop</h4><ul>${categories.slice(0, 6).map((c) => `<li><a href="#/shop?cat=${c.id}">${esc(c.name)}</a></li>`).join('')}</ul></div>
      <div><h4>Rooms</h4><ul>${rooms.map((r) => `<li><a href="#/shop?room=${r.id}">${esc(r.name)}</a></li>`).join('')}</ul></div>
      <div><h4>Company</h4><ul><li><a href="#/about">About us</a></li><li><a href="#/blog">Decor guides</a></li><li><a href="#/contact">Contact</a></li><li><a href="#/disclosure">Affiliate disclosure</a></li><li><a href="#/privacy">Privacy policy</a></li><li><a href="#/categories">All categories</a></li></ul></div>
    </div>
    <div class="disclose">${icon('info', 18)}<span><b style="color:#fff">Affiliate disclosure:</b> ${esc(CONFIG.disclosure)} Prices and availability are accurate as of the time shown on Amazon and are subject to change.</span></div>
    <div class="ftr-bottom"><span>© ${new Date().getFullYear()} ${CONFIG.storeName}. All rights reserved.</span><span><a href="#/privacy">Privacy</a> · <a href="#/disclosure">Disclosure</a> · <a href="#/contact">Contact</a></span></div>
  </div></footer>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <button class="totop" id="totop" data-action="top" aria-label="Back to top">${icon('chev', 20)}</button>`;
}

/* ---------- Drawers ---------- */
function closeDrawers() { $$('.drawer, .drawer-bg').forEach((d) => d.classList.remove('open')); document.body.style.overflow = ''; }
function openDrawer(id, bg) { $('#' + id).classList.add('open'); (bg || $('#' + id).previousElementSibling).classList.add('open'); document.body.style.overflow = 'hidden'; }

/* ---------- Filters ---------- */
function setFilter(key, val, mode) {
  const { q } = parseHash(); const f = readFilters(q);
  const p = { q: f.q, cat: f.cat, room: f.room, style: f.style, budget: f.budget, color: f.color, badge: f.badge, sort: f.sort === 'featured' ? '' : f.sort };
  if (mode === 'remove') { if (Array.isArray(p[key])) p[key] = p[key].filter((x) => x !== val); else p[key] = ''; }
  else if (Array.isArray(p[key])) p[key] = p[key].includes(val) ? p[key].filter((x) => x !== val) : [...p[key], val];
  else p[key] = val;
  reopenFilters = !!$('#filter-drawer.open');
  go('/shop', p);
}

/* ---------- Actions ---------- */
const Actions = {
  wish(el) {
    const id = +el.dataset.id, on = Wish.toggle(id);
    $$(`[data-action="wish"][data-id="${id}"]`).forEach((b) => b.classList.toggle('on', on));
    toast(on ? 'Saved to your wishlist' : 'Removed from wishlist');
    if (parseHash().path === '/wishlist') render();
  },
  rail(el) { const r = $('#' + el.dataset.target); if (r) r.scrollBy({ left: +el.dataset.dir * r.clientWidth * 0.8, behavior: 'smooth' }); },
  'open-menu'() { openDrawer('menu', $('#menu-bg')); },
  'open-filters'() { openDrawer('filter-drawer'); },
  'close-drawers': closeDrawers,
  'clear-filters'() { const { q } = parseHash(); go('/shop', { q: q.get('q') || '' }); },
  'remove-filter'(el) { setFilter(el.dataset.key, el.dataset.val, 'remove'); },
  color(el) { setFilter('color', el.dataset.val); },
  thumb(el) {
    const p = bySlug(parseHash().path.split('/')[2]); if (!p) return;
    $$('.thumbs button').forEach((b) => b.classList.toggle('on', b === el));
    const main = $('#main-img'); const badge = main.querySelector('.badge');
    main.innerHTML = (badge ? badge.outerHTML : '') + media(p, +el.dataset.v);
  },
  tab(el) { const i = +el.dataset.t; $$('.tabs-head button').forEach((b, j) => b.classList.toggle('on', i === j)); $$('.tab').forEach((t, j) => t.classList.toggle('on', i === j)); },
  share() {
    const url = location.href;
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied'), () => toast('Copy the link from the address bar'));
    else toast('Copy the link from the address bar');
  },
  top() { window.scrollTo({ top: 0, behavior: 'smooth' }); },
};

document.addEventListener('click', (e) => {
  const buy = e.target.closest('[data-buy]');
  if (buy) { const c = Save.get('clicks', {}); c[buy.dataset.buy] = (c[buy.dataset.buy] || 0) + 1; Save.set('clicks', c); return; }
  const el = e.target.closest('[data-action]');
  if (el && Actions[el.dataset.action]) { e.preventDefault(); Actions[el.dataset.action](el); }
  if (!e.target.closest('.search')) $('#suggest')?.classList.remove('open');
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.dataset.filter) setFilter(el.dataset.filter, el.value);
  if (el.dataset.actionChange === 'sort') setFilter('sort', el.value === 'featured' ? '' : el.value);
});
document.addEventListener('submit', (e) => {
  const form = e.target.closest('[data-form]'); if (!form) return;
  e.preventDefault();
  const t = form.dataset.form;
  if (t === 'search') { const q = $('#q').value.trim(); const cat = $('#scat').value; $('#suggest').classList.remove('open'); $('#q').blur(); go('/shop', { q, cat }); }
  if (t === 'news') { form.reset(); toast('Thanks! You are subscribed.'); }
  if (t === 'contact') {
    const body = `Name: ${$('#c-name').value}\nEmail: ${$('#c-email').value}\nTopic: ${$('#c-topic').value}\n\n${$('#c-msg').value}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('ZimoStore: ' + $('#c-topic').value)}&body=${encodeURIComponent(body)}`;
    form.reset(); toast('Opening your email app…');
  }
});

/* ---------- Live search suggestions ---------- */
function bindSuggest() {
  const input = $('#q'), box = $('#suggest');
  let idx = -1;
  input.addEventListener('input', () => {
    const v = input.value.trim(); idx = -1;
    if (v.length < 2) { box.classList.remove('open'); return; }
    let res = searchProducts(v); const cat = $('#scat').value;
    if (cat) res = res.filter((p) => p.category === cat);
    box.innerHTML = res.length
      ? res.slice(0, 5).map((p) => `<a href="#/product/${p.slug}"><span class="thumb">${media(p)}</span><span>${esc(p.title)}<small>${esc(catById(p.category).name)}</small></span></a>`).join('') + `<a class="all" href="#/shop?q=${encodeURIComponent(v)}${cat ? '&cat=' + cat : ''}">See all ${res.length} results</a>`
      : `<a class="all" href="#/shop?q=${encodeURIComponent(v)}">No quick matches. Search “${esc(v)}”</a>`;
    box.classList.add('open');
  });
  input.addEventListener('keydown', (e) => {
    const links = $$('a', box); if (!box.classList.contains('open') || !links.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links.forEach((l, i) => l.classList.toggle('active', i === idx)); }
    if (e.key === 'Enter' && idx >= 0) { e.preventDefault(); links[idx].click(); box.classList.remove('open'); }
    if (e.key === 'Escape') box.classList.remove('open');
  });
  box.addEventListener('click', () => box.classList.remove('open'));
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawers(); });
window.addEventListener('scroll', () => { const t = $('#totop'); if (t) t.classList.toggle('show', scrollY > 700); }, { passive: true });
window.addEventListener('hashchange', render);

buildHeader(); buildFooter(); bindSuggest(); render();
