/* Helpers: storage, images, prices, Amazon links, product cards */
/* Store data comes from js/data.js (managed by admin.html) */
const { CONFIG, departments, categories, badgesList, posts, siteImages } = STORE;
const budgets = STORE.budgets.map((b) => ({ ...b, max: b.max == null ? Infinity : b.max }));
const products = STORE.products.filter((p) => !p.hidden);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = Icons.icon;

/* Safe localStorage (kuch browsers me block hota hai) */
const Save = {
  get(k, d) { try { const v = localStorage.getItem('zimo_' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('zimo_' + k, JSON.stringify(v)); } catch { /* ignore */ } },
};
const Wish = {
  list: Save.get('wish', []),
  has(id) { return this.list.includes(id); },
  toggle(id) { this.list = this.has(id) ? this.list.filter((x) => x !== id) : [...this.list, id]; Save.set('wish', this.list); updateWishCount(); return this.has(id); },
};
const Recent = {
  list: Save.get('recent', []),
  add(id) { this.list = [id, ...this.list.filter((x) => x !== id)].slice(0, 10); Save.set('recent', this.list); },
};

const byId = (id) => products.find((p) => p.id === id);
const bySlug = (s) => products.find((p) => p.slug === s);
const catById = (id) => categories.find((c) => c.id === id);
const deptById = (id) => departments.find((d) => d.id === id);
const badgeClass = (b) => 'b-' + String(b).toLowerCase().replace(/[^a-z]+/g, '-');
/* US format: $1,299.99 */
const money = (n) => Number(n).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
/* Amazon policy: static prices jaldi purani ho jati hain. showPrices = false (default) par
   price ki jagah "Check price on Amazon" dikhta hai. Admin → Settings se on/off karein. */
const showPrices = () => CONFIG.showPrices === true;
/* US date format MM/DD/YYYY */
const usDate = (d = new Date()) => `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`;
const today = () => usDate();
const offPct = (p) => (p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

/* ---------- Images ----------
   <img> with graceful fallback if a photo fails to load */
function img(src, alt, { eager = false, cls = '' } = {}) {
  return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.onerror=null;this.parentNode.classList.add('img-fail')">`;
}
/* All photos of a product: main + gallery */
const photosOf = (p) => [p.image, ...(p.gallery || [])].filter(Boolean);
/* Category photo = first product photo in that category (ya category me "image" de dein) */
const catImage = (c) => c.image || (products.find((p) => p.category === c.id) || {}).image || '';

function stars(r, size = 14) {
  const full = Math.round(r * 2) / 2;
  return `<span class="stars" aria-label="${r} out of 5">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= full ? 'on' : i - 0.5 === full ? 'half' : ''}">${icon('star', size)}</span>`).join('')}</span>`;
}
function priceHTML(p, big = false) {
  if (!showPrices()) return `<div class="price check${big ? ' big' : ''}"><span>Check price on Amazon</span></div>`;
  const off = offPct(p);
  return `<div class="price${big ? ' big' : ''}"><b>${money(p.price)}</b>${off ? `<s>${money(p.oldPrice)}</s><span class="off">-${off}%</span>` : ''}</div>`;
}

/* ---------- Amazon affiliate links ----------
   Har product ka apna Amazon link (amzn.to ya amazon.com/...?tag=) admin me "Amazon link" field me daalein.
   Link cloak/redirect nahi hota — seedha Amazon par jata hai. */
function amazonHref(p) {
  if (p.buyUrl) return p.buyUrl;
  const tag = CONFIG.amazonTag ? '&tag=' + encodeURIComponent(CONFIG.amazonTag) : '';
  return `https://www.amazon.com/s?k=${encodeURIComponent(p.title)}${tag}`;
}
function buyBtn(p, { cls = 'btn btn-primary', label } = {}) {
  const text = label || (showPrices() ? 'View on Amazon' : 'Check Price on Amazon');
  return `<a class="${cls} amz" href="${esc(amazonHref(p))}" target="_blank" rel="nofollow sponsored noopener" data-buy="${p.id}">${icon('ext', 16)}<span>${text}</span></a>`;
}
/* Disclosure line shown next to Amazon buttons */
const disclosureNote = (cls = '') => `<p class="amz-note ${cls}">${icon('info', 14)}<span>${esc(CONFIG.disclosure)}</span></p>`;

/* ---------- Cards ---------- */
function card(p) {
  const cat = catById(p.category);
  const alt = photosOf(p)[1];
  return `<article class="pcard reveal">
    <a class="media" href="#/product/${p.slug}" aria-label="${esc(p.title)}">
      ${img(p.image, p.title)}
      ${alt ? `<span class="alt">${img(alt, '')}</span>` : ''}
    </a>
    ${p.badge ? `<span class="badge ${badgeClass(p.badge)}">${esc(p.badge)}</span>` : ''}
    <button class="wish ${Wish.has(p.id) ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-label="Save to wishlist">${icon('heart', 18)}</button>
    <div class="body">
      <div class="meta"><span class="tag">${esc(p.brand)}</span><span class="rate">${icon('star', 13)}${p.rating.toFixed(1)} <em>(${p.reviews})</em></span></div>
      <h3><a href="#/product/${p.slug}">${esc(p.title)}</a></h3>
      <span class="cat-name">${esc(cat ? cat.name : '')}</span>
      ${priceHTML(p)}
      <div class="cta">${buyBtn(p, { cls: 'btn btn-dark btn-sm', label: 'View on Amazon' })}<a class="btn btn-ghost btn-sm view" href="#/product/${p.slug}" aria-label="View details">${icon('chev', 16)}</a></div>
    </div>
  </article>`;
}

function rail(id, items) { return `<div class="rail" id="${id}">${items.map(card).join('')}</div>`; }
function railNav(id) {
  return `<div class="rail-nav"><button data-action="rail" data-target="${id}" data-dir="-1" aria-label="Previous">${icon('chevL', 18)}</button><button data-action="rail" data-target="${id}" data-dir="1" aria-label="Next">${icon('chev', 18)}</button></div>`;
}

function toast(msg) {
  const t = $('#toast');
  t.innerHTML = icon('check', 18) + esc(msg);
  t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}
function updateWishCount() { $$('[data-wish-count]').forEach((el) => (el.textContent = Wish.list.length || '')); }

/* Search across title, brand, category and department */
function searchProducts(q) {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean).filter((t) => !['the', 'and', 'for', 'with'].includes(t));
  if (!terms.length) return products.slice();
  return products.filter((p) => {
    const hay = [p.title, p.brand, p.description, (catById(p.category) || {}).name, (deptById(p.dept) || {}).name].join(' ').toLowerCase();
    return terms.every((t) => hay.includes(t) || hay.includes(t.replace(/s$/, '')));
  });
}
