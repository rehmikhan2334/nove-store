/* Helpers: storage, product links, images, cards */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = Art.icon;

/* Safe localStorage (kuch browsers me block hota hai) */
const Save = {
  get(k, d) { try { const v = localStorage.getItem('zimo_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('zimo_' + k, JSON.stringify(v)); } catch { /* ignore */ } },
};

const Wish = {
  list: Save.get('wish', []),
  has(id) { return this.list.includes(id); },
  toggle(id) {
    this.list = this.has(id) ? this.list.filter((x) => x !== id) : [...this.list, id];
    Save.set('wish', this.list); updateWishCount();
    return this.has(id);
  },
};
const Recent = {
  list: Save.get('recent', []),
  add(id) { this.list = [id, ...this.list.filter((x) => x !== id)].slice(0, 10); Save.set('recent', this.list); },
};

const byId = (id) => products.find((p) => p.id === id);
const bySlug = (s) => products.find((p) => p.slug === s);
const catById = (id) => categories.find((c) => c.id === id);
const roomById = (id) => rooms.find((r) => r.id === id);
const badgeClass = (b) => 'b-' + String(b).toLowerCase().replace(/[^a-z]+/g, '-');

/* Amazon affiliate link */
function amazonLink(p) {
  if (p.amazonUrl) return p.amazonUrl;
  if (p.asin) return `${CONFIG.amazonDomain}/dp/${encodeURIComponent(p.asin)}?tag=${encodeURIComponent(CONFIG.amazonTag)}`;
  return `${CONFIG.amazonDomain}/s?k=${encodeURIComponent(p.title)}&tag=${encodeURIComponent(CONFIG.amazonTag)}`;
}
function buyAttrs(p) {
  return `href="${esc(amazonLink(p))}" target="_blank" rel="nofollow sponsored noopener" data-buy="${p.id}"`;
}

/* Product picture: real image agar diya ho, warna illustration */
function media(p, view = 0, bg) {
  if (p.image && view === 0) return `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`;
  const [type, a, b, c, v = 0] = p.art;
  const views = [{}, { bg: Art.shade(b, 0.82), zoom: 1.35 }, { bg: Art.shade(c, 0.55) }, { bg: '#FFFFFF', zoom: 0.85 }];
  const o = views[view % 4];
  return Art.svg(type, a, b, c, { variant: v, bg: bg || o.bg, zoom: o.zoom });
}

function card(p) {
  const cat = catById(p.category);
  return `<article class="pcard reveal">
    ${p.badge ? `<span class="badge ${badgeClass(p.badge)}">${esc(p.badge)}</span>` : ''}
    <button class="wish ${Wish.has(p.id) ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-label="Save to wishlist">${icon('heart', 18)}</button>
    <a class="media" href="#/product/${p.slug}" aria-label="${esc(p.title)}">${media(p)}</a>
    <div class="body">
      <div class="meta"><span class="tag">${esc(cat ? cat.name : '')}</span><span class="score" title="ZimoStore score">${icon('star', 13)}${p.score.toFixed(1)}</span></div>
      <h3><a href="#/product/${p.slug}">${esc(p.title)}</a></h3>
      <ul>${p.highlights.slice(0, 2).map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <div class="cta"><a class="btn btn-primary" ${buyAttrs(p)}><span class="l-full">Check Price on Amazon</span><span class="l-short">Check Price</span> ${icon('ext', 15)}</a><small>Opens Amazon.com</small></div>
    </div>
  </article>`;
}

function rail(id, items) {
  return `<div class="rail" id="${id}">${items.map(card).join('')}</div>`;
}
function railNav(id) {
  return `<div class="rail-nav"><button data-action="rail" data-target="${id}" data-dir="-1" aria-label="Previous">${icon('chevL', 18)}</button><button data-action="rail" data-target="${id}" data-dir="1" aria-label="Next">${icon('chev', 18)}</button></div>`;
}

function toast(msg) {
  let t = $('#toast');
  t.innerHTML = icon('check', 18) + esc(msg);
  t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}

function updateWishCount() {
  $$('[data-wish-count]').forEach((el) => (el.textContent = Wish.list.length || ''));
}

/* Filtering / search used by shop + header suggestions */
function searchProducts(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean).filter((t) => !['home', 'decor', 'the', 'and', 'for'].includes(t));
  if (!terms.length) return products.slice();
  return products.filter((p) => {
    const hay = [p.title, p.style, p.color, p.description, (catById(p.category) || {}).name, ...p.rooms.map((r) => (roomById(r) || {}).name)].join(' ').toLowerCase();
    return terms.every((t) => hay.includes(t) || hay.includes(t.replace(/s$/, '')));
  });
}
