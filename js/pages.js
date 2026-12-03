/* All pages. Each returns { title, html, after() } */

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${items.map(([t, h]) => `${icon('chev', 14)}${h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join('')}</nav>`;

/* ================= HOME ================= */
function pageHome() {
  const best = products.filter((p) => p.badge === 'Best Seller');
  const trending = products.filter((p) => ['Trending', "Editor's Pick", 'New'].includes(p.badge));
  const deals = products.filter((p) => p.badge === 'Deal');
  const h1 = byId(4), h2 = byId(16);
  const roomCount = (id) => products.filter((p) => p.rooms.includes(id)).length;
  const styleArt = { Boho: ['#D9734E', '#C9A27E'], Modern: ['#1E1E24', '#C9A24A'], Farmhouse: ['#A9805E', '#F2E3D0'], Minimalist: ['#E8DCCB', '#8FA58C'], Vintage: ['#B5654A', '#2A4D5C'], Coastal: ['#7FA7B5', '#F2E3D0'] };

  return {
    title: `${CONFIG.storeName} — ${CONFIG.tagline}`,
    html: `
    <section class="hero"><div class="wrap"><div class="hero-card">
      <div class="hero-copy">
        <span class="eyebrow" style="color:#E9A487">Hand-picked home decor</span>
        <h1>Make your home <i>beautifully</i> yours.</h1>
        <p>We test, compare and curate the best-loved home decor on Amazon, so you can skip the endless scrolling and shop only what is worth it.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="#/shop">Shop Decor ${icon('chev', 16)}</a><a class="btn btn-ghost" href="#/blog">Get Inspired</a></div>
        <div class="hero-stats"><div><b>${products.length}+</b><span>Curated picks</span></div><div><b>${categories.length}</b><span>Categories</span></div><div><b>4.5★+</b><span>Avg. buyer rating</span></div></div>
      </div>
      <div class="hero-art">${Art.room('#D9734E', '#8FA58C')}
        <a class="hero-float f1" href="#/product/${h1.slug}"><span class="t">${media(h1)}</span><span><b>${esc(h1.title.split(' with')[0])}</b><small>Editor's Pick</small></span></a>
        <a class="hero-float f2" href="#/product/${h2.slug}"><span class="t">${media(h2)}</span><span><b>Arched Gold Mirror</b><small>Best Seller</small></span></a>
      </div>
    </div></div></section>

    <section class="section-sm"><div class="wrap trust">
      <div><span class="ic-wrap">${icon('sparkle', 22)}</span><span><b>Hand-picked only</b><span>Every product reviewed</span></span></div>
      <div><span class="ic-wrap">${icon('truck', 22)}</span><span><b>Fast Amazon delivery</b><span>Prime eligible items</span></span></div>
      <div><span class="ic-wrap">${icon('shield', 22)}</span><span><b>Secure checkout</b><span>You buy directly on Amazon</span></span></div>
      <div><span class="ic-wrap">${icon('refresh', 22)}</span><span><b>Easy returns</b><span>Amazon return policy</span></span></div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Browse</span><h2>Shop by category</h2></div><a class="link" href="#/categories">All categories ${icon('chev', 16)}</a></div>
      <div class="cat-grid">${categories.slice(0, 12).map((c) => `<a class="cat-tile reveal" href="#/shop?cat=${c.id}"><span class="img">${Art.svg(c.art, ...c.colors)}</span><b>${esc(c.name)}</b><span>${products.filter((p) => p.category === c.id).length} picks</span></a>`).join('')}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Most loved</span><h2>Today's top picks</h2><p>The decor our readers buy again and again.</p></div>${railNav('r-best')}</div>
      ${rail('r-best', best)}
    </div></section>

    <section class="section" style="padding-top:20px"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Rooms</span><h2>Shop by room</h2></div><a class="link" href="#/shop">View everything ${icon('chev', 16)}</a></div>
      <div class="room-grid">${rooms.slice(0, 5).map((r, i) => `<a class="room-tile reveal" href="#/shop?room=${r.id}">${Art.room(r.colors[0], r.colors[1], { wall: ['#EFE5D8', '#E7EDE6', '#F3E8DC', '#E3ECEF', '#ECE6DE'][i] })}<span class="lbl"><span><b>${esc(r.name)}</b><span>${roomCount(r.id)} products</span></span><span class="arrow">${icon('chev', 18)}</span></span></a>`).join('')}</div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Find your vibe</span><h2>Shop by style</h2></div></div>
      <div class="style-row">${styles.map((s) => `<a class="style-chip" href="#/shop?style=${s}"><span class="dot">${Art.svg('vase', styleArt[s][0], styleArt[s][1], '#F2E3D0', { variant: 1 })}</span>${s}</a>`).join('')}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap promo-grid">
      <div class="promo dark reveal">${Art.room('#D9734E', '#C9A27E', { wall: '#E9DCCB' })}<div class="txt"><span class="eyebrow" style="color:#E9A487">Style guide</span><h2>Shop the Boho Living Room look</h2><p>Warm textures, terracotta tones and natural fibres, all in one place.</p><a class="btn btn-primary" href="#/shop?style=Boho">Shop the look</a></div></div>
      <div class="promo sage reveal">${Art.svg('plant', '#5E7D5A', '#D9734E', '#8FA58C', { bg: '#EEF3ED', noBg: true })}<div class="txt"><span class="eyebrow">Under $25</span><h2>Small budget, big impact</h2><p>Easy upgrades that cost less than dinner out.</p><a class="btn btn-dark" href="#/shop?budget=under-25">Shop under $25</a></div></div>
    </div></section>

    <section class="section" style="padding-top:20px"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Fresh finds</span><h2>Trending & editor's picks</h2></div>${railNav('r-trend')}</div>
      ${rail('r-trend', trending)}
    </div></section>

    ${deals.length ? `<section class="section" style="padding-top:20px"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Limited time</span><h2>Deals worth grabbing</h2><p>Prices change often on Amazon. Check the latest deal before it is gone.</p></div><a class="link" href="#/shop?badge=Deal">All deals ${icon('chev', 16)}</a></div>
      <div class="grid g4">${deals.slice(0, 4).map(card).join('')}</div>
    </div></section>` : ''}

    <section class="section"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Journal</span><h2>Decor guides & ideas</h2></div><a class="link" href="#/blog">All guides ${icon('chev', 16)}</a></div>
      <div class="post-grid">${posts.map(postCard).join('')}</div>
    </div></section>

    <section class="section" style="padding-top:20px"><div class="wrap">${newsletter()}</div></section>`,
  };
}

function postCard(p) {
  return `<a class="post reveal" href="#/blog/${p.slug}"><div class="cover">${Art.room(p.colors[0], p.colors[1])}<span class="tag">${esc(p.tag)}</span></div>
    <div class="body"><div class="info">${esc(p.date)} · ${esc(p.read)} read</div><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p><span class="link">Read guide ${icon('chev', 16)}</span></div></a>`;
}
function newsletter() {
  return `<div class="news"><div><span class="eyebrow" style="color:#fff">Newsletter</span><h2>Get weekly decor finds in your inbox</h2><p>New picks, price drops and styling ideas. No spam, unsubscribe anytime.</p></div>
    <div><form data-form="news"><input type="email" required placeholder="Enter your email address" aria-label="Email"><button class="btn btn-dark" type="submit">Subscribe</button></form><small>Join thousands of home lovers. We respect your privacy.</small></div></div>`;
}

/* ================= SHOP / SEARCH ================= */
function readFilters(q) {
  const list = (k) => (q.get(k) || '').split(',').filter(Boolean);
  return { q: q.get('q') || '', cat: q.get('cat') || '', room: list('room'), style: list('style'), budget: list('budget'), color: list('color'), badge: q.get('badge') || '', sort: q.get('sort') || 'featured', page: Math.max(1, +q.get('page') || 1) };
}
function applyFilters(f, skip) {
  let items = f.q ? searchProducts(f.q) : products.slice();
  if (f.cat && skip !== 'cat') items = items.filter((p) => p.category === f.cat);
  if (f.room.length && skip !== 'room') items = items.filter((p) => p.rooms.some((r) => f.room.includes(r)));
  if (f.style.length && skip !== 'style') items = items.filter((p) => f.style.includes(p.style));
  if (f.budget.length && skip !== 'budget') items = items.filter((p) => f.budget.includes(p.budget));
  if (f.color.length && skip !== 'color') items = items.filter((p) => f.color.includes(p.color));
  if (f.badge && skip !== 'badge') items = items.filter((p) => p.badge === f.badge);
  return items;
}
const sorters = {
  featured: (a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.score - a.score,
  best: (a, b) => (b.badge === 'Best Seller') - (a.badge === 'Best Seller') || b.score - a.score,
  top: (a, b) => b.score - a.score,
  new: (a, b) => (b.badge === 'New') - (a.badge === 'New') || b.id - a.id,
  az: (a, b) => a.title.localeCompare(b.title),
};

function filtersHTML(f, pre = 'd') {
  const count = (key, val) => applyFilters(f, key).filter((p) => (key === 'cat' ? p.category === val : key === 'room' ? p.rooms.includes(val) : key === 'badge' ? p.badge === val : p[key] === val)).length;
  const check = (key, val, label, type = 'checkbox') => {
    const on = type === 'radio' ? f[key] === val : f[key].includes(val);
    return `<label class="fopt"><input type="${type}" name="${pre}-${key}" data-filter="${key}" value="${esc(val)}" ${on ? 'checked' : ''}><span>${esc(label)}</span><span class="n">${count(key, val)}</span></label>`;
  };
  return `
    <details class="fgroup" open><summary>Category ${icon('down', 16)}</summary><div class="fopts">
      <label class="fopt"><input type="radio" name="${pre}-cat" data-filter="cat" value="" ${!f.cat ? 'checked' : ''}><span>All Home Decor</span></label>
      ${categories.map((c) => check('cat', c.id, c.name, 'radio')).join('')}</div></details>
    <details class="fgroup" open><summary>Room ${icon('down', 16)}</summary><div class="fopts">${rooms.map((r) => check('room', r.id, r.name)).join('')}</div></details>
    <details class="fgroup" open><summary>Style ${icon('down', 16)}</summary><div class="fopts">${styles.map((s) => check('style', s, s)).join('')}</div></details>
    <details class="fgroup" open><summary>Budget ${icon('down', 16)}</summary><div class="fopts">${budgets.map((b) => check('budget', b.id, b.name)).join('')}</div></details>
    <details class="fgroup" open><summary>Color ${icon('down', 16)}</summary><div class="swatches">${colorsList.map((c) => `<button class="swatch ${f.color.includes(c.id) ? 'on' : ''}" style="background:${c.hex}" data-action="color" data-val="${c.id}" title="${c.name}" aria-label="${c.name}"></button>`).join('')}</div></details>
    <details class="fgroup" open><summary>Highlights ${icon('down', 16)}</summary><div class="fopts">
      <label class="fopt"><input type="radio" name="${pre}-badge" data-filter="badge" value="" ${!f.badge ? 'checked' : ''}><span>Any</span></label>
      ${badgesList.map((b) => check('badge', b, b, 'radio')).join('')}</div></details>
    <button class="btn btn-ghost btn-sm fclear btn-block" data-action="clear-filters">Clear all filters</button>`;
}

function pageShop(_, q) {
  const f = readFilters(q);
  const all = applyFilters(f).sort(sorters[f.sort] || sorters.featured);
  const per = CONFIG.perPage, pages = Math.max(1, Math.ceil(all.length / per));
  const page = Math.min(f.page, pages);
  const items = all.slice((page - 1) * per, page * per);
  const cat = catById(f.cat);
  const label = f.q || (cat ? cat.name : f.style.length === 1 ? f.style[0] + ' decor' : f.room.length === 1 ? (roomById(f.room[0]) || {}).name : f.badge ? f.badge + 's' : 'home decor');
  const heading = f.q ? `Results for “${esc(f.q)}”` : cat ? cat.name : f.badge === 'Deal' ? "Today's Deals" : f.style.length === 1 ? `${f.style[0]} Home Decor` : f.room.length === 1 ? `${(roomById(f.room[0]) || {}).name} Decor` : 'All Home Decor';

  const chips = [];
  if (f.q) chips.push(['q', f.q, `“${f.q}”`]);
  if (cat) chips.push(['cat', cat.id, cat.name]);
  f.room.forEach((r) => chips.push(['room', r, (roomById(r) || {}).name]));
  f.style.forEach((s) => chips.push(['style', s, s]));
  f.budget.forEach((b) => chips.push(['budget', b, budgets.find((x) => x.id === b).name]));
  f.color.forEach((c) => chips.push(['color', c, colorsList.find((x) => x.id === c).name]));
  if (f.badge) chips.push(['badge', f.badge, f.badge]);

  const cards = items.map(card);
  if (cards.length > 6) {
    cards.splice(6, 0, `<div class="grid-promo reveal"><div class="txt"><span class="eyebrow" style="color:#E9A487">Shop the look</span><h3>The cosy bedroom edit</h3><p>Soft lighting, chunky knits and calm colours, picked by our editors.</p><a class="btn btn-primary btn-sm" href="#/blog/cozy-bedroom-essentials">See the edit</a></div><div class="art">${Art.room('#C9A27E', '#8FA58C', { wall: '#E9DCCB' })}</div></div>`);
  }

  const pager = () => {
    if (pages < 2) return '';
    const link = (n) => { const qq = new URLSearchParams(q); qq.set('page', n); return '#/shop?' + qq.toString(); };
    const nums = [];
    for (let i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…'); }
    return `<nav class="pager" aria-label="Pagination"><a class="${page === 1 ? 'off' : ''}" href="${link(page - 1)}">${icon('chevL', 16)} Prev</a>${nums.map((n) => (n === '…' ? '<span class="dots">…</span>' : `<a class="${n === page ? 'on' : ''}" href="${link(n)}">${n}</a>`)).join('')}<a class="${page === pages ? 'off' : ''}" href="${link(page + 1)}">Next ${icon('chev', 16)}</a></nav>`;
  };

  const recent = Recent.list.map(byId).filter(Boolean).slice(0, 8);
  const from = all.length ? (page - 1) * per + 1 : 0, to = Math.min(page * per, all.length);

  return {
    title: `${heading} — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      ${crumbs(cat ? [['Home Decor', '#/shop'], [cat.name]] : [['Home Decor', f.q ? '#/shop' : null], ...(f.q ? [['Search']] : [])])}
      <div class="page-title"><div><h1 style="font-size:clamp(26px,3.4vw,40px)">${heading}</h1><p>${cat ? esc(cat.blurb) + '. ' : ''}Curated picks, delivered by Amazon.</p></div></div>
      <div class="shop">
        <aside class="filters" aria-label="Filters">${filtersHTML(f)}</aside>
        <div>
          <div class="results-bar">
            <div class="count">${all.length ? `<b>${from}–${to}</b> of <b>${all.length}</b> results for <q>${esc(label)}</q>` : `No results for <q>${esc(label)}</q>`}</div>
            <div class="rb-right">
              <button class="btn btn-ghost btn-sm filter-btn" data-action="open-filters">${icon('filter', 16)} Filters${chips.length ? ` (${chips.length})` : ''}</button>
              <div class="sel"><label class="sr" for="sort">Sort by</label><select id="sort" data-action-change="sort">
                ${[['featured', 'Sort: Featured'], ['best', 'Best Sellers'], ['top', 'Top Rated'], ['new', 'Newest'], ['az', 'Name: A to Z']].map(([v, t]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${t}</option>`).join('')}
              </select>${icon('down', 14)}</div>
            </div>
          </div>
          ${chips.length ? `<div class="chips">${chips.map(([k, v, t]) => `<span class="chip">${esc(t)}<button data-action="remove-filter" data-key="${k}" data-val="${esc(v)}" aria-label="Remove ${esc(t)}">${icon('x', 12)}</button></span>`).join('')}<button class="chip-clear" data-action="clear-filters">Clear all</button></div>` : ''}
          ${items.length ? `<div class="grid">${cards.join('')}</div>${pager()}` : `<div class="empty"><div class="ic-wrap">${icon('search', 30)}</div><h3>No products found</h3><p>Try removing a filter or searching for something like “vase”, “mirror” or “boho”.</p><button class="btn btn-dark" data-action="clear-filters">Clear filters</button></div>`}
        </div>
      </div>
      ${recent.length ? `<section class="section" style="padding-bottom:0"><div class="sec-head"><div><span class="eyebrow">Your history</span><h2>Recently viewed</h2></div>${railNav('r-recent')}</div>${rail('r-recent', recent)}</section>` : ''}
    </div>
    <div class="drawer-bg" data-action="close-drawers"></div>
    <aside class="drawer right" id="filter-drawer" aria-label="Filters"><div class="drawer-head"><h3>Filters</h3><button class="icon-btn" data-action="close-drawers" aria-label="Close">${icon('x')}</button></div>
      <div class="drawer-body">${filtersHTML(f, 'm')}</div>
      <div class="drawer-foot"><button class="btn btn-ghost" data-action="clear-filters">Clear</button><button class="btn btn-dark" data-action="close-drawers">Show ${all.length} results</button></div></aside>`,
  };
}

/* ================= PRODUCT ================= */
function pageProduct([slug]) {
  const p = bySlug(slug);
  if (!p) return pageNotFound();
  Recent.add(p.id);
  const cat = catById(p.category);
  const related = products.filter((x) => x.id !== p.id && (x.category === p.category || x.style === p.style)).sort((a, b) => (b.category === p.category) - (a.category === p.category) || b.score - a.score).slice(0, 8);
  const views = [0, 1, 2, 3];
  const roomNames = p.rooms.map((r) => (roomById(r) || {}).name).join(', ');

  return {
    title: `${p.title} — ${CONFIG.storeName}`,
    bodyClass: 'has-sticky',
    html: `<div class="wrap">
      ${crumbs([['Home Decor', '#/shop'], [cat.name, '#/shop?cat=' + cat.id], [p.title.length > 40 ? p.title.slice(0, 40) + '…' : p.title]])}
      <div class="pd" style="margin-top:22px">
        <div class="gallery">
          <div class="thumbs">${views.map((v) => `<button class="${v === 0 ? 'on' : ''}" data-action="thumb" data-v="${v}" aria-label="View image ${v + 1}">${media(p, v)}</button>`).join('')}</div>
          <div class="main-img" id="main-img">${p.badge ? `<span class="badge ${badgeClass(p.badge)}">${esc(p.badge)}</span>` : ''}${media(p, 0)}</div>
        </div>
        <div class="pd-info">
          <a class="cat" href="#/shop?cat=${cat.id}">${esc(cat.name)}</a>
          <h1>${esc(p.title)}</h1>
          <div class="pd-row">
            <span class="score-big"><span class="ring" style="--v:${p.score * 10}"><span>${p.score.toFixed(1)}</span></span><span><b>ZimoStore Score</b><small>Our editors' rating</small></span></span>
            <span class="pill brand">${esc(p.style)}</span><span class="pill">${esc(roomNames)}</span>
          </div>
          <p class="pd-desc">${esc(p.description)}</p>
          <ul class="hl">${p.highlights.map((h) => `<li><span class="ck">${icon('check', 14)}</span><span>${esc(h)}</span></li>`).join('')}</ul>
          <div class="buy-box" id="buy-box">
            <div class="row"><b>Price & availability</b><span>${icon('truck', 16)} Ships from Amazon</span></div>
            <div class="btns"><a class="btn btn-primary" ${buyAttrs(p)}>Buy on Amazon ${icon('ext', 18)}</a>
              <button class="btn btn-ghost ${Wish.has(p.id) ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-label="Save to wishlist">${icon('heart', 20)}</button></div>
            <div class="note">${icon('info', 16)}<span>Price and availability are shown on Amazon and may change. ${esc(CONFIG.disclosure)}</span></div>
          </div>
          <div class="why"><b>Why we love it</b><p>${esc(p.why)}</p></div>
          <div class="share-row">Share: <button data-action="share">${icon('share', 16)} Copy link</button></div>
        </div>
      </div>

      <div class="tabs" id="tabs">
        <div class="tabs-head"><button class="on" data-action="tab" data-t="0">Details</button><button data-action="tab" data-t="1">Specifications</button><button data-action="tab" data-t="2">How we pick</button></div>
        <div class="tab on"><div class="prose"><p>${esc(p.description)}</p><p>${esc(p.why)}</p><h3>Works best in</h3><p>${esc(roomNames)} · ${esc(p.style)} style</p></div></div>
        <div class="tab"><table class="specs"><tbody>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}<tr><th>Style</th><td>${esc(p.style)}</td></tr><tr><th>Sold by</th><td>Amazon.com & partners</td></tr></tbody></table></div>
        <div class="tab"><div class="prose"><p>Every product on ZimoStore is hand-picked. We look at real buyer reviews, materials, value for money and how well a piece works in real homes. We only list items with consistently strong ratings on Amazon.</p><p>${esc(CONFIG.disclosure)} This never changes our picks or your price.</p></div></div>
      </div>

      ${related.length ? `<section class="section" style="padding-bottom:0"><div class="sec-head"><div><span class="eyebrow">More like this</span><h2>You may also like</h2></div>${railNav('r-rel')}</div>${rail('r-rel', related)}</section>` : ''}
    </div>
    <div class="sticky-buy" id="sticky-buy"><span class="t">${media(p)}</span><b>${esc(p.title)}</b><a class="btn btn-primary" ${buyAttrs(p)}>Buy on Amazon</a></div>`,
    after() {
      const buy = $('#buy-box'), bar = $('#sticky-buy');
      if (!buy || !bar || !('IntersectionObserver' in window)) return;
      const io = new IntersectionObserver(([e]) => bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0));
      io.observe(buy);
      return () => io.disconnect();
    },
  };
}

/* ================= CATEGORIES ================= */
function pageCategories() {
  return {
    title: `All Categories — ${CONFIG.storeName}`,
    html: `<div class="wrap">${crumbs([['Categories']])}
      <div class="page-title"><div><h1 style="font-size:clamp(26px,3.4vw,40px)">All categories</h1><p>Everything you need to style every corner of your home.</p></div></div>
      <div class="post-grid">${categories.map((c) => { const n = products.filter((p) => p.category === c.id).length; return `<a class="post reveal" href="#/shop?cat=${c.id}"><div class="cover">${Art.svg(c.art, ...c.colors)}</div><div class="body"><div class="info">${n} curated picks</div><h3>${esc(c.name)}</h3><p>${esc(c.blurb)}</p><span class="link">Shop ${esc(c.name)} ${icon('chev', 16)}</span></div></a>`; }).join('')}</div>
    </div>`,
  };
}

/* ================= BLOG ================= */
function pageBlog() {
  return {
    title: `Decor Guides — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      <div class="page-hero"><span class="eyebrow" style="color:#E9A487">The ZimoStore Journal</span><h1>Decor guides, ideas & honest picks</h1><p>Practical styling advice and curated shopping lists for every room and budget.</p></div>
      <section class="section"><div class="post-grid">${posts.map(postCard).join('')}</div></section>
      ${newsletter()}
    </div>`,
  };
}
function pagePost([slug]) {
  const post = posts.find((x) => x.slug === slug);
  if (!post) return pageNotFound();
  const picks = post.products.map(byId).filter(Boolean);
  const body = post.body.map(([t, txt], i) => `${i === 2 ? `<div class="inline-picks">${picks.slice(0, 3).map(card).join('')}</div>` : ''}<${t}>${esc(txt)}</${t}>`).join('');
  return {
    title: `${post.title} — ${CONFIG.storeName}`,
    html: `<div class="wrap">${crumbs([['Guides', '#/blog'], [post.tag]])}
      <div style="max-width:860px;margin-top:20px"><span class="eyebrow">${esc(post.tag)}</span><h1 style="font-size:clamp(28px,4vw,48px)">${esc(post.title)}</h1>
      <div class="article-meta"><span>By ZimoStore Editors</span><span>·</span><span>${esc(post.date)}</span><span>·</span><span>${esc(post.read)} read</span></div></div>
      <div class="article-hero">${Art.room(post.colors[0], post.colors[1], { align: 'xMidYMax' })}</div>
      <div class="article-layout">
        <article class="prose"><p style="font-size:18px;color:var(--ink)">${esc(post.excerpt)}</p>${body}
          <h2>Shop this guide</h2><div class="inline-picks">${picks.map(card).join('')}</div>
          <p style="font-size:13px;color:var(--muted)">${esc(CONFIG.disclosure)}</p></article>
        <aside class="aside-box"><h4>Products in this guide</h4>${picks.map((p) => `<div class="mini"><a class="t" href="#/product/${p.slug}">${media(p)}</a><div><b>${esc(p.title)}</b><a class="link" ${buyAttrs(p)}>View on Amazon ${icon('ext', 13)}</a></div></div>`).join('')}</aside>
      </div>
      <section class="section" style="padding-bottom:0"><div class="sec-head"><h2>More guides</h2></div><div class="post-grid">${posts.filter((x) => x !== post).map(postCard).join('')}</div></section>
    </div>`,
  };
}

/* ================= WISHLIST ================= */
function pageWishlist() {
  const items = Wish.list.map(byId).filter(Boolean);
  return {
    title: `Wishlist — ${CONFIG.storeName}`,
    html: `<div class="wrap">${crumbs([['Wishlist']])}
      <div class="page-title"><div><h1 style="font-size:clamp(26px,3.4vw,40px)">Your wishlist</h1><p>${items.length ? `${items.length} saved ${items.length === 1 ? 'item' : 'items'}. Saved on this device.` : 'Save your favourite finds with the heart icon.'}</p></div></div>
      ${items.length ? `<div class="grid g4">${items.map(card).join('')}</div>` : `<div class="empty"><div class="ic-wrap">${icon('heart', 30)}</div><h3>Your wishlist is empty</h3><p>Tap the heart on any product to save it here for later.</p><a class="btn btn-primary" href="#/shop">Start browsing</a></div>`}
    </div>`,
  };
}

/* ================= STATIC PAGES ================= */
function pageAbout() {
  return {
    title: `About — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      <div class="page-hero"><span class="eyebrow" style="color:#E9A487">About ZimoStore</span><h1>We find the decor worth buying.</h1><p>ZimoStore is an independent home decor curation site. We do the research so you can shop with confidence.</p></div>
      <section class="section"><div class="values">
        <div class="card reveal"><div class="num">${products.length}+</div><h3>Curated products</h3><p>Only highly rated pieces with proven buyer satisfaction make the cut.</p></div>
        <div class="card reveal"><div class="num">${categories.length}</div><h3>Decor categories</h3><p>From wall art to throws, every corner of your home is covered.</p></div>
        <div class="card reveal"><div class="num">100%</div><h3>Independent</h3><p>Our picks are our own. Brands cannot pay to be featured.</p></div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="sec-head"><div><span class="eyebrow">How it works</span><h2>Shopping with ZimoStore</h2></div></div>
        <div class="steps"><div class="card reveal"><h3>Browse our picks</h3><p>Explore by category, room or style and find pieces you love.</p></div><div class="card reveal"><h3>Click through to Amazon</h3><p>Every “Buy on Amazon” button takes you to the product on Amazon.com.</p></div><div class="card reveal"><h3>Buy safely on Amazon</h3><p>Checkout, delivery and returns are handled by Amazon.</p></div></div>
      </section>
      <div class="card narrow prose"><h2 style="margin-top:0">Our promise</h2><p>${esc(CONFIG.disclosure)} When you buy through our links we may earn a small commission at no extra cost to you. It helps us keep ZimoStore running and never influences which products we recommend.</p><a class="btn btn-primary" href="#/shop" style="text-decoration:none">Start shopping</a></div>
    </div>`,
  };
}
function pageContact() {
  return {
    title: `Contact — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      <div class="page-hero"><span class="eyebrow" style="color:#E9A487">Contact</span><h1>We'd love to hear from you</h1><p>Questions, product suggestions or partnership ideas? Send us a message.</p></div>
      <section class="section"><div class="contact-grid">
        <div class="card"><h3>Get in touch</h3><p style="color:var(--muted);margin-top:6px">We usually reply within 1 to 2 business days.</p>
          <div class="info-list"><div><span class="ic-wrap">${icon('mail', 20)}</span><span><b>Email</b><span>${esc(CONFIG.email)}</span></span></div>
          <div><span class="ic-wrap">${icon('info', 20)}</span><span><b>Orders & returns</b><span>All orders are placed on Amazon. For order help, please contact Amazon customer service.</span></span></div></div></div>
        <form class="card" data-form="contact"><div class="two"><div class="field"><label for="c-name">Your name</label><input id="c-name" required></div><div class="field"><label for="c-email">Email</label><input id="c-email" type="email" required></div></div>
          <div class="field"><label for="c-topic">Topic</label><select id="c-topic"><option>Product suggestion</option><option>General question</option><option>Partnership</option></select></div>
          <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" required></textarea></div>
          <button class="btn btn-primary" type="submit">Send message</button></form>
      </div></section>
    </div>`,
  };
}
function legalPage(title, eyebrow, html) {
  return { title: `${title} — ${CONFIG.storeName}`, html: `<div class="wrap">${crumbs([[title]])}<div class="card narrow prose" style="margin-top:22px"><span class="eyebrow">${eyebrow}</span><h1 style="font-size:clamp(28px,4vw,42px);margin-bottom:18px">${title}</h1>${html}</div></div>` };
}
function pageDisclosure() {
  return legalPage('Affiliate Disclosure', 'Transparency', `
    <p><strong>${esc(CONFIG.disclosure)}</strong></p>
    <p>ZimoStore is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.</p>
    <h2>What this means for you</h2>
    <ul><li>When you click a “Buy on Amazon” or “Check Price” button and make a purchase, we may earn a small commission.</li><li>You pay the same price. The commission comes from Amazon, not from you.</li><li>Prices, availability and delivery are set by Amazon and may change at any time.</li></ul>
    <h2>Our independence</h2><p>We choose products based on quality, reviews and value. Brands cannot pay to be featured.</p>`);
}
function pagePrivacy() {
  return legalPage('Privacy Policy', 'Legal', `
    <p>Last updated: December 2026</p>
    <h2>Information we collect</h2><p>We do not require an account. Your wishlist and recently viewed items are stored only in your own browser on this device.</p>
    <h2>Cookies & third parties</h2><p>When you click through to Amazon, Amazon may set cookies to track the referral so we can receive a commission. Amazon's own privacy notice applies on Amazon.com.</p>
    <h2>Newsletter</h2><p>If you subscribe, we use your email only to send our newsletter. You can unsubscribe at any time.</p>
    <h2>Contact</h2><p>Questions? Email us at ${esc(CONFIG.email)}.</p>`);
}
function pageNotFound() {
  return { title: `Page not found — ${CONFIG.storeName}`, html: `<div class="wrap nf"><div class="big">4<span>0</span>4</div><h2>This room is empty</h2><p>The page you are looking for has moved or no longer exists.</p><a class="btn btn-primary" href="#/">Back to home</a></div>` };
}
