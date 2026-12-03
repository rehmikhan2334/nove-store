/* App shell: router, header, footer, events */
const routes = [
  [/^\/$/, pageHome], [/^\/shop$/, pageShop], [/^\/search$/, pageShop], [/^\/product\/([^/]+)$/, pageProduct],
  [/^\/categories$/, pageCategories], [/^\/blog$/, pageBlog], [/^\/blog\/([^/]+)$/, pagePost],
  [/^\/wishlist$/, pageWishlist], [/^\/about$/, pageAbout], [/^\/contact$/, pageContact],
  [/^\/disclosure$/, pageDisclosure], [/^\/privacy$/, pagePrivacy], [/^\/terms$/, pageTerms],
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
  markNav(path, q); observeReveal(); updateWishCount(); closeDrawers(); fitSidebar();
  if (reopenFilters && $('#filter-drawer')) { reopenFilters = false; openDrawer('filter-drawer'); }
  const si = $('#q'); if (si && path === '/shop') si.value = q.get('q') || '';
  if (q.get('s')) { const sec = document.getElementById(q.get('s')); if (sec) setTimeout(() => window.scrollTo({ top: sec.getBoundingClientRect().top + scrollY - 140, behavior: 'smooth' }), 60); }
}

function observeReveal() {
  const els = $$('.reveal:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  if (!revealIO) revealIO = new IntersectionObserver((ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => revealIO.observe(e));
}
function markNav(path, q) {
  const d = path === '/shop' ? q.get('dept') : path.startsWith('/product/') ? (bySlug(path.split('/')[2]) || {}).dept : null;
  $$('.catnav [data-nav]').forEach((a) => a.classList.toggle('on', a.dataset.nav === (d || (path === '/shop' && !q.toString() ? 'all' : path === '/shop' && q.get('sort') === 'best' ? 'deals' : ''))));
}

/* ---------- Header / footer ---------- */
function buildHeader() {
  $('#header').innerHTML = `
    <div class="strip"><div class="wrap"><span>${icon('info', 14)} ${esc(CONFIG.disclosure)} <a href="#/disclosure">Learn more</a></span><span class="hide-sm">${icon('sparkle', 14)} Hand-picked finds from Amazon, updated every week</span></div></div>
    <header class="hdr"><div class="wrap">
      <div class="hdr-row">
        <button class="icon-btn menu-btn" data-action="open-menu" aria-label="Open menu">${icon('menu', 22)}</button>
        <a class="logo" href="#/" aria-label="${CONFIG.storeName} home"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a>
        <form class="search" role="search" data-form="search" autocomplete="off">
          <label class="sr" for="scat">Department</label>
          <select id="scat"><option value="">All</option>${departments.map((d) => `<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select>
          <label class="sr" for="q">Search</label>
          <input id="q" type="search" placeholder="Search home decor, kitchen gadgets, skincare, baby gear…" aria-label="Search products">
          <button class="go" type="submit" aria-label="Search">${icon('search', 18)}</button>
          <div class="suggest" id="suggest" role="listbox"></div>
        </form>
        <div class="hdr-actions">
          <a class="hdr-link" href="#/contact">${icon('mail', 18)}<span>Help</span></a>
          <a class="icon-btn" href="#/wishlist" aria-label="Wishlist">${icon('heart', 22)}<span class="count" data-wish-count></span></a>
        </div>
      </div></div>
      <nav class="catnav" aria-label="Departments"><div class="wrap"><ul>
        <li><a data-nav="all" href="#/shop">All Products</a></li>
        ${departments.map((d) => `<li class="has-mega"><a data-nav="${d.id}" href="#/shop?dept=${d.id}">${esc(d.name)} ${icon('down', 14)}</a>
          <div class="mega"><div class="mega-in">
            <div class="mega-links"><h4>${esc(d.name)}</h4>${categories.filter((c) => c.dept === d.id).map((c) => `<a href="#/shop?dept=${d.id}&cat=${c.id}">${esc(c.name)}</a>`).join('')}<a class="link" href="#/shop?dept=${d.id}">Shop all ${esc(d.name)} ${icon('chev', 14)}</a></div>
            <a class="mega-img" href="#/shop?dept=${d.id}">${img(d.image, d.name)}<span><b>${esc(d.name)}</b>${esc(d.blurb)}</span></a>
          </div></div></li>`).join('')}
        <li><a class="hot" data-nav="deals" href="#/shop?sort=best">${icon('star', 15)} Top Picks</a></li>
        <li><a href="#/blog">Guides</a></li>
      </ul></div></nav>
    </header>
    <div class="drawer-bg" id="menu-bg" data-action="close-drawers"></div>
    <aside class="drawer" id="menu" aria-label="Menu"><div class="drawer-head"><a class="logo" href="#/"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a><button class="icon-btn" data-action="close-drawers" aria-label="Close menu">${icon('x')}</button></div>
      <div class="drawer-body m-nav">
        <a href="#/">Home ${icon('chev', 16)}</a><a href="#/shop">All products ${icon('chev', 16)}</a><a href="#/shop?sort=best">Top picks ${icon('chev', 16)}</a>
        ${departments.map((d) => `<details><summary>${icon(deptIcon[d.id], 18)} ${esc(d.name)} ${icon('down', 16)}</summary>${categories.filter((c) => c.dept === d.id).map((c) => `<a class="sub" href="#/shop?dept=${d.id}&cat=${c.id}">${esc(c.name)}</a>`).join('')}<a class="sub strong" href="#/shop?dept=${d.id}">Shop all ${esc(d.name)}</a></details>`).join('')}
        <h4>More</h4><a href="#/blog">Guides ${icon('chev', 16)}</a><a href="#/wishlist">Wishlist ${icon('chev', 16)}</a><a href="#/about">About us ${icon('chev', 16)}</a><a href="#/contact">Contact ${icon('chev', 16)}</a><a href="#/disclosure">Affiliate disclosure ${icon('chev', 16)}</a>
      </div>
      <div class="drawer-foot"><a class="btn btn-primary" href="mailto:${esc(CONFIG.email)}">${icon('mail', 18)} Email us</a></div></aside>`;
}

/* ---------- Cookie / privacy notice (US & California) ---------- */
function cookieBanner() {
  if (Save.get('cookie_ok', false)) return '';
  return `<div class="cookie" id="cookie" role="dialog" aria-live="polite" aria-label="Cookie notice">
    <span class="ic-wrap">${icon('cookie', 22)}</span>
    <p>We use cookies and similar technologies to run this site and to measure clicks to Amazon. When you click a product link, Amazon may set its own cookies. California residents can learn about their rights in our <a href="#/privacy?s=ccpa">Privacy Policy</a>.</p>
    <div class="cookie-btns"><a class="btn btn-ghost btn-sm" href="#/privacy">Learn more</a><button class="btn btn-dark btn-sm" data-action="cookie-ok">Got it</button></div>
  </div>`;
}

function buildFooter() {
  const s = CONFIG.social;
  $('#footer').innerHTML = `<footer class="ftr"><div class="wrap">
    <div class="ftr-top">
      <div><a class="logo" href="#/"><span class="logo-mark"><span>Z</span></span><span>Zimo<em>Store</em></span></a>
        <p>${esc(CONFIG.tagline)}. We research the products, Amazon handles the rest.</p>
        <div class="ftr-contact"><span>${icon('mail', 16)}<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></span><span>${icon('pin', 16)}${esc(CONFIG.location)}</span></div>
        <div class="socials"><a href="${s.instagram}" aria-label="Instagram">${icon('insta', 18)}</a><a href="${s.facebook}" aria-label="Facebook">${icon('fb', 18)}</a><a href="${s.tiktok}" aria-label="TikTok">${icon('tiktok', 18)}</a><a href="${s.youtube}" aria-label="YouTube">${icon('yt', 18)}</a></div></div>
      <div><h4>Shop</h4><ul>${departments.map((d) => `<li><a href="#/shop?dept=${d.id}">${esc(d.name)}</a></li>`).join('')}<li><a href="#/shop?sort=best">Top picks</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="#/contact">Contact us</a></li><li><a href="mailto:${esc(CONFIG.email)}">Email support</a></li><li><a href="#/wishlist">Wishlist</a></li><li><a href="#/categories">All categories</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="#/about">About us</a></li><li><a href="#/blog">Guides</a></li><li><a href="#/disclosure">Affiliate disclosure</a></li><li><a href="#/privacy">Privacy policy</a></li><li><a href="#/terms">Terms of use</a></li><li><a href="#/privacy?s=ccpa">Do Not Sell or Share My Personal Information</a></li><li><a href="admin.html">Admin login</a></li></ul></div>
    </div>
    <div class="disclose">${icon('info', 18)}<span>${esc(CONFIG.disclosure)}</span></div>
    <div class="ftr-bottom"><span>© ${new Date().getFullYear()} ${CONFIG.storeName}. All rights reserved.</span><span class="ftr-legal">Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.</span></div>
  </div></footer>
  ${cookieBanner()}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <button class="totop" id="totop" data-action="top" aria-label="Back to top">${icon('chev', 20)}</button>`;
}

/* ---------- Smart sticky filter sidebar ----------
   The sidebar scrolls with the page and then sticks —
   if it is taller than the screen, it stops at its bottom edge (no inner scrollbar). */
function fitSidebar() {
  const f = $('.filters'); if (!f || getComputedStyle(f).display === 'none') return;
  const hdr = $('.hdr'), top = (hdr ? hdr.offsetHeight : 0) + 20;
  f.style.top = Math.min(top, innerHeight - f.offsetHeight - 24) + 'px';
}
window.addEventListener('resize', fitSidebar);
document.addEventListener('toggle', (e) => { if (e.target.closest && e.target.closest('.filters')) fitSidebar(); }, true);

/* ---------- Drawers ---------- */
function closeDrawers() { $$('.drawer, .drawer-bg').forEach((d) => d.classList.remove('open')); document.body.style.overflow = ''; }
function openDrawer(id, bg) { $('#' + id).classList.add('open'); (bg || $('#' + id).previousElementSibling).classList.add('open'); document.body.style.overflow = 'hidden'; }

/* ---------- Filters ---------- */
function setFilter(key, val, mode) {
  const { q } = parseHash(); const f = readFilters(q);
  const p = { q: f.q, dept: f.dept, cat: f.cat, brand: f.brand, budget: f.budget, rating: f.rating, badge: f.badge, sort: f.sort === 'featured' ? '' : f.sort };
  if (mode === 'remove') { if (Array.isArray(p[key])) p[key] = p[key].filter((x) => x !== val); else p[key] = ''; }
  else if (Array.isArray(p[key])) p[key] = p[key].includes(val) ? p[key].filter((x) => x !== val) : [...p[key], val];
  else p[key] = val;
  if (key === 'dept') { p.cat = p.cat.filter((c) => !p.dept || (catById(c) || {}).dept === p.dept); p.brand = []; }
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
  'dept-tab'(el) {
    const d = deptById(el.dataset.d);
    $$('.seg button').forEach((b) => b.classList.toggle('on', b === el));
    $('#dept-tab-grid').innerHTML = products.filter((p) => p.dept === d.id).slice(0, 8).map(card).join('');
    const l = $('#dept-tab-link'); l.href = '#/shop?dept=' + d.id; l.innerHTML = `View all ${esc(d.name)} ${icon('chev', 16)}`;
    observeReveal();
  },
  'more-cats'(el) { el.parentNode.classList.toggle('clamp'); el.parentNode.classList.toggle('open-all'); fitSidebar(); },
  'open-menu'() { openDrawer('menu', $('#menu-bg')); },
  'open-filters'() { openDrawer('filter-drawer'); },
  'close-drawers': closeDrawers,
  'clear-filters'() { const { q } = parseHash(); go('/shop', { q: q.get('q') || '' }); },
  'remove-filter'(el) { setFilter(el.dataset.key, el.dataset.val, 'remove'); },
  thumb(el) {
    $$('.thumbs button').forEach((b) => b.classList.toggle('on', b === el));
    const main = $('#main-img'); main.classList.remove('img-fail');
    const im = main.querySelector('img'); im.src = el.dataset.src;
  },
  tab(el) { const i = +el.dataset.t; $$('.tabs-head button').forEach((b, j) => b.classList.toggle('on', i === j)); $$('.tab').forEach((t, j) => t.classList.toggle('on', i === j)); },
  share() {
    const url = location.href;
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied'), () => toast('Copy the link from the address bar'));
    else toast('Copy the link from the address bar');
  },
  top() { window.scrollTo({ top: 0, behavior: 'smooth' }); },
  'cookie-ok'() { Save.set('cookie_ok', true); const c = $('#cookie'); if (c) c.remove(); },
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
  if (t === 'search') { const q = $('#q').value.trim(); const dept = $('#scat').value; $('#suggest').classList.remove('open'); $('#q').blur(); go('/shop', { q, dept }); }
  if (t === 'news') { form.reset(); toast('Thanks for subscribing!'); }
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
    let res = searchProducts(v); const dept = $('#scat').value;
    if (dept) res = res.filter((p) => p.dept === dept);
    box.innerHTML = res.length
      ? res.slice(0, 5).map((p) => `<a href="#/product/${p.slug}"><span class="thumb">${img(p.image, '')}</span><span class="s-txt">${esc(p.title)}<small>${esc(deptById(p.dept).name)}${showPrices() ? ' · ' + money(p.price) : ''}</small></span></a>`).join('') + `<a class="all" href="#/shop?q=${encodeURIComponent(v)}${dept ? '&dept=' + dept : ''}">See all ${res.length} results</a>`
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
