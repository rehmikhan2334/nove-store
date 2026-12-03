/* All pages. Each returns { title, html, after?() } */

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a>${items.map(([t, h]) => `${icon('chev', 14)}${h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`}`).join('')}</nav>`;
const deptIcon = { 'home-decor': 'home', fashion: 'shirt', kitchen: 'pot', baby: 'baby', beauty: 'lips' };
const countIn = (key, val) => products.filter((p) => p[key] === val).length;

/* ================= HOME ================= */
function pageHome() {
  const picks = products.filter((p) => p.badge).sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 12);
  const best = products.filter((p) => p.badge === 'Best Seller');
  const heroP = [byId(13), byId(33)];
  const brands = [...new Set(products.map((p) => p.brand))];
  const popular = ['vases', 'women', 'shoes', 'cookware', 'appliances', 'toys', 'skincare', 'fragrance', 'lighting', 'bags-watches', 'feeding', 'makeup'].map(catById);

  return {
    title: `${CONFIG.storeName} — ${CONFIG.tagline}`,
    html: `
    <section class="hero"><div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">New season · ${departments.length} departments</span>
        <h1>Everything you love,<br><i>beautifully</i> curated.</h1>
        <p>Home decor, fashion, kitchen, baby and beauty finds we've researched and love. Browse our picks, then buy with confidence on Amazon.</p>
        <div class="hero-cta"><a class="btn btn-primary btn-lg" href="#/shop">Browse Our Picks ${icon('chev', 16)}</a><a class="btn btn-ghost btn-lg" href="#/blog">Read the Guides</a></div>
        <div class="hero-chips">${departments.map((d) => `<a href="#/shop?dept=${d.id}">${icon(deptIcon[d.id], 16)}${esc(d.name)}</a>`).join('')}</div>
      </div>
      <div class="hero-mosaic">
        <a class="m m1" href="#/shop?dept=fashion">${img(deptById('fashion').image, 'Fashion', { eager: true })}<span>Fashion</span></a>
        <a class="m m2" href="#/shop?dept=home-decor">${img(deptById('home-decor').image, 'Home decor', { eager: true })}<span>Home Decor</span></a>
        <a class="m m3" href="#/shop?dept=beauty">${img(deptById('beauty').image, 'Beauty', { eager: true })}<span>Beauty</span></a>
        <a class="float f1" href="#/product/${heroP[0].slug}"><span class="t">${img(heroP[0].image, '')}</span><span><b>${esc(heroP[0].title)}</b>${priceHTML(heroP[0])}</span></a>
        <div class="float f2"><span class="ring">${icon('star', 18)}</span><span><b>Top-rated picks</b><small>Researched by our editors</small></span></div>
      </div>
    </div></section>

    <section class="section-sm"><div class="wrap trust">
      <div><span class="ic-wrap">${icon('sparkle', 22)}</span><span><b>Hand-picked</b><span>Only products we'd buy ourselves</span></span></div>
      <div><span class="ic-wrap">${icon('star', 22)}</span><span><b>Top rated</b><span>Loved by thousands of shoppers</span></span></div>
      <div><span class="ic-wrap">${icon('book', 22)}</span><span><b>Honest guides</b><span>Clear tips, no fluff</span></span></div>
      <div><span class="ic-wrap">${icon('shield', 22)}</span><span><b>Buy on Amazon</b><span>Secure purchase on amazon.com</span></span></div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Departments</span><h2>Shop by department</h2></div><a class="link" href="#/categories">All categories ${icon('chev', 16)}</a></div>
      <div class="dept-grid">${departments.map((d) => `<a class="dept-card reveal" href="#/shop?dept=${d.id}">${img(d.image, d.name)}<span class="lbl"><span class="ic-pill">${icon(deptIcon[d.id], 18)}</span><b>${esc(d.name)}</b><span>${countIn('dept', d.id)} products · ${esc(d.blurb)}</span></span></a>`).join('')}</div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="deal-bar">
        <div><span class="eyebrow" style="color:#F3B08F">Editor's picks</span><h2>This week's favorite finds</h2></div>
        ${railNav('r-deals')}
      </div>
      ${rail('r-deals', picks)}
    </div></section>

    <section class="section" style="padding-top:12px"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Trending now</span><h2>Shop by department</h2></div>
        <div class="seg" role="tablist">${departments.map((d, i) => `<button role="tab" class="${i === 0 ? 'on' : ''}" data-action="dept-tab" data-d="${d.id}">${esc(d.short)}</button>`).join('')}</div></div>
      <div class="grid g4" id="dept-tab-grid">${products.filter((p) => p.dept === departments[0].id).slice(0, 8).map(card).join('')}</div>
      <div style="text-align:center;margin-top:28px"><a class="btn btn-ghost" id="dept-tab-link" href="#/shop?dept=${departments[0].id}">View all ${esc(departments[0].name)} ${icon('chev', 16)}</a></div>
    </div></section>

    <section class="section"><div class="wrap promo-grid">
      <a class="promo reveal" href="#/shop?dept=fashion">${img(siteImages.promoFashion, 'New fashion')}<span class="txt"><span class="eyebrow" style="color:#F3B08F">New arrivals</span><h2>The new season edit</h2><p>Fresh styles for him & her, picked by our editors.</p><span class="btn btn-primary">Shop Fashion</span></span></a>
      <a class="promo reveal" href="#/shop?dept=beauty">${img(siteImages.promoBeauty, 'Beauty')}<span class="txt"><span class="eyebrow" style="color:#F3B08F">Glow up</span><h2>Beauty essentials</h2><p>Skincare, makeup & fragrance you'll love.</p><span class="btn btn-light">Shop Beauty</span></span></a>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Explore</span><h2>Popular categories</h2></div></div>
      <div class="cat-grid">${popular.map((c) => `<a class="cat-tile reveal" href="#/shop?cat=${c.id}"><span class="img">${img(catImage(c), c.name)}</span><b>${esc(c.name)}</b><span>${countIn('category', c.id)} items</span></a>`).join('')}</div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Most loved</span><h2>Best sellers</h2><p>The products our readers click on again and again.</p></div>${railNav('r-best')}</div>
      ${rail('r-best', best)}
    </div></section>

    <section class="section-sm"><div class="wrap"><div class="brands"><span>Brands we feature</span>${brands.map((b) => `<a href="#/shop?brand=${encodeURIComponent(b)}">${esc(b)}</a>`).join('')}</div></div></section>

    <section class="section"><div class="wrap">
      <div class="sec-head"><div><span class="eyebrow">Journal</span><h2>Guides & inspiration</h2></div><a class="link" href="#/blog">All guides ${icon('chev', 16)}</a></div>
      <div class="post-grid g4">${posts.map(postCard).join('')}</div>
    </div></section>

    <section class="section" style="padding-top:12px"><div class="wrap">${newsletter()}</div></section>`,
  };
}

function postCard(p) {
  return `<a class="post reveal" href="#/blog/${p.slug}"><div class="cover">${img(p.image, p.title)}<span class="tag">${esc(p.tag)}</span></div>
    <div class="body"><div class="info">${esc(p.date)} · ${esc(p.read)} read</div><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p><span class="link">Read more ${icon('chev', 16)}</span></div></a>`;
}
function newsletter() {
  return `<div class="news"><div><span class="eyebrow" style="color:#fff">Newsletter</span><h2>Get our best finds in your inbox</h2><p>New product picks, gift ideas and buying guides, once a week.</p></div>
    <div><form data-form="news"><input type="email" required placeholder="Enter your email address" aria-label="Email"><button class="btn btn-dark" type="submit">Subscribe</button></form><small>No spam. Unsubscribe anytime.</small></div></div>`;
}

/* ================= SHOP / SEARCH ================= */
function readFilters(q) {
  const list = (k) => (q.get(k) || '').split(',').filter(Boolean);
  return { q: q.get('q') || '', dept: q.get('dept') || '', cat: list('cat'), brand: list('brand'), budget: list('budget'), rating: q.get('rating') || '', badge: q.get('badge') || '', sort: q.get('sort') || 'featured', page: Math.max(1, +q.get('page') || 1) };
}
function applyFilters(f, skip) {
  let items = f.q ? searchProducts(f.q) : products.slice();
  if (f.dept && skip !== 'dept') items = items.filter((p) => p.dept === f.dept);
  if (f.cat.length && skip !== 'cat') items = items.filter((p) => f.cat.includes(p.category));
  if (f.brand.length && skip !== 'brand') items = items.filter((p) => f.brand.includes(p.brand));
  if (f.budget.length && skip !== 'budget') items = items.filter((p) => f.budget.some((id) => { const b = budgets.find((x) => x.id === id); return b && p.price >= b.min && p.price <= b.max; }));
  if (f.rating && skip !== 'rating') items = items.filter((p) => p.rating >= +f.rating);
  if (f.badge && skip !== 'badge') items = items.filter((p) => p.badge === f.badge);
  return items;
}
const sorters = {
  featured: (a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || b.rating - a.rating,
  best: (a, b) => (b.badge === 'Best Seller') - (a.badge === 'Best Seller') || b.reviews - a.reviews,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating || b.reviews - a.reviews,
  discount: (a, b) => offPct(b) - offPct(a),
  new: (a, b) => (b.badge === 'New') - (a.badge === 'New') || b.id - a.id,
};

function filtersHTML(f, pre = 'd') {
  const n = (key, test) => applyFilters(f, key).filter(test).length;
  const box = (key, val, label, count, type = 'checkbox') => {
    const on = type === 'radio' ? f[key] === val : f[key].includes(val);
    return `<label class="fopt"><input type="${type}" name="${pre}-${key}" data-filter="${key}" value="${esc(val)}" ${on ? 'checked' : ''}><span>${esc(label)}</span>${count != null ? `<span class="n">${count}</span>` : ''}</label>`;
  };
  const cats = categories.filter((c) => !f.dept || c.dept === f.dept);
  const brands = [...new Set(products.filter((p) => !f.dept || p.dept === f.dept).map((p) => p.brand))].sort();
  return `
    <details class="fgroup" open><summary>Department ${icon('down', 16)}</summary><div class="fopts">
      <label class="fopt"><input type="radio" name="${pre}-dept" data-filter="dept" value="" ${!f.dept ? 'checked' : ''}><span>All departments</span></label>
      ${departments.map((d) => box('dept', d.id, d.name, n('dept', (p) => p.dept === d.id), 'radio')).join('')}</div></details>
    <details class="fgroup" open><summary>Category ${icon('down', 16)}</summary><div class="fopts${cats.length > 7 && !f.cat.some((id) => cats.findIndex((c) => c.id === id) >= 7) ? ' clamp' : ''}">${cats.map((c) => box('cat', c.id, c.name, n('cat', (p) => p.category === c.id))).join('')}${cats.length > 7 ? `<button type="button" class="fmore" data-action="more-cats"><span class="m1">+ Show all ${cats.length}</span><span class="m2">− Show less</span></button>` : ''}</div></details>
    <details class="fgroup" open><summary>Price ${icon('down', 16)}</summary><div class="fopts">${budgets.map((b) => box('budget', b.id, b.name, n('budget', (p) => p.price >= b.min && p.price <= b.max))).join('')}</div></details>
    <details class="fgroup"${f.brand.length ? ' open' : ''}><summary>Brand ${icon('down', 16)}</summary><div class="fopts">${brands.map((b) => box('brand', b, b, n('brand', (p) => p.brand === b))).join('')}</div></details>
    <details class="fgroup"${f.rating ? ' open' : ''}><summary>Customer rating ${icon('down', 16)}</summary><div class="fopts">
      ${[['', 'Any rating'], ['4.7', '4.7 & up'], ['4.5', '4.5 & up']].map(([v, l]) => `<label class="fopt"><input type="radio" name="${pre}-rating" data-filter="rating" value="${v}" ${f.rating === v ? 'checked' : ''}><span>${v ? stars(+v, 12) + ' ' : ''}${l}</span></label>`).join('')}</div></details>
    <details class="fgroup"${f.badge ? ' open' : ''}><summary>Offers ${icon('down', 16)}</summary><div class="fopts">
      <label class="fopt"><input type="radio" name="${pre}-badge" data-filter="badge" value="" ${!f.badge ? 'checked' : ''}><span>All products</span></label>
      ${badgesList.map((b) => box('badge', b, b, n('badge', (p) => p.badge === b), 'radio')).join('')}</div></details>
    <button class="btn btn-ghost btn-sm fclear btn-block" data-action="clear-filters">Clear all filters</button>`;
}

function pageShop(_, q) {
  const f = readFilters(q);
  const all = applyFilters(f).sort(sorters[f.sort] || sorters.featured);
  const per = CONFIG.perPage, pages = Math.max(1, Math.ceil(all.length / per));
  const page = Math.min(f.page, pages);
  const items = all.slice((page - 1) * per, page * per);
  const dept = deptById(f.dept);
  const oneCat = f.cat.length === 1 ? catById(f.cat[0]) : null;
  const label = f.q || (oneCat ? oneCat.name : dept ? dept.name : f.brand.length === 1 ? f.brand[0] : 'all products');
  const heading = f.q ? `Results for “${esc(f.q)}”` : oneCat ? oneCat.name : dept ? dept.name : f.sort === 'best' ? 'Top Picks' : f.brand.length === 1 ? f.brand[0] : 'All Products';

  const chips = [];
  if (f.q) chips.push(['q', f.q, `“${f.q}”`]);
  if (dept) chips.push(['dept', dept.id, dept.name]);
  f.cat.forEach((c) => chips.push(['cat', c, (catById(c) || {}).name]));
  f.budget.forEach((b) => chips.push(['budget', b, budgets.find((x) => x.id === b).name]));
  f.brand.forEach((b) => chips.push(['brand', b, b]));
  if (f.rating) chips.push(['rating', f.rating, `${f.rating}★ & up`]);
  if (f.badge) chips.push(['badge', f.badge, f.badge]);

  const cards = items.map(card);
  if (cards.length > 6) {
    const d = dept || departments[(page + 1) % departments.length];
    cards.splice(6, 0, `<a class="grid-promo reveal" href="#/shop?dept=${d.id}">${img(siteImages.gridPromo[d.id], d.name)}<span class="txt"><span class="eyebrow" style="color:#F3B08F">${esc(d.name)}</span><h3>New in ${esc(d.name)}</h3><p>${esc(d.blurb)} — handpicked for you.</p><span class="btn btn-primary btn-sm">Explore now</span></span></a>`);
  }

  const pager = () => {
    if (pages < 2) return '';
    const link = (num) => { const qq = new URLSearchParams(q); qq.set('page', num); return '#/shop?' + qq.toString(); };
    const nums = [];
    for (let i = 1; i <= pages; i++) { if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…'); }
    return `<nav class="pager" aria-label="Pagination"><a class="${page === 1 ? 'off' : ''}" href="${link(page - 1)}">${icon('chevL', 16)} Prev</a>${nums.map((x) => (x === '…' ? '<span class="dots">…</span>' : `<a class="${x === page ? 'on' : ''}" href="${link(x)}">${x}</a>`)).join('')}<a class="${page === pages ? 'off' : ''}" href="${link(page + 1)}">Next ${icon('chev', 16)}</a></nav>`;
  };
  const recent = Recent.list.map(byId).filter(Boolean).slice(0, 8);
  const from = all.length ? (page - 1) * per + 1 : 0, to = Math.min(page * per, all.length);

  const banner = dept && !f.q ? `<div class="dept-banner">${img(dept.image, dept.name, { eager: true })}<div class="txt"><span class="eyebrow" style="color:#F3B08F">Department</span><h1>${esc(oneCat ? oneCat.name : dept.name)}</h1><p>${esc(dept.blurb)}</p>
      <div class="sub-chips">${categories.filter((c) => c.dept === dept.id).map((c) => `<a class="${f.cat.includes(c.id) ? 'on' : ''}" href="#/shop?dept=${dept.id}&cat=${c.id}">${esc(c.name)}</a>`).join('')}</div></div></div>` : '';

  return {
    title: `${heading} — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      ${crumbs([['Shop', dept || f.q || oneCat ? '#/shop' : null], ...(dept ? [[dept.name, oneCat ? '#/shop?dept=' + dept.id : null]] : []), ...(oneCat ? [[oneCat.name]] : []), ...(f.q ? [['Search']] : [])])}
      ${banner || `<div class="page-title"><div><h1 style="font-size:clamp(26px,3.4vw,40px)">${heading}</h1><p>Hand-picked products from trusted brands, available on Amazon.</p></div></div>`}
      <div class="shop">
        <aside class="filters" aria-label="Filters">${filtersHTML(f)}</aside>
        <div>
          ${disclosureNote('shop-note')}
          <div class="results-bar">
            <div class="count">${all.length ? `<b>${from}–${to}</b> of <b>${all.length}</b> results for <q>${esc(label)}</q>` : `No results for <q>${esc(label)}</q>`}</div>
            <div class="rb-right">
              <button class="btn btn-ghost btn-sm filter-btn" data-action="open-filters">${icon('filter', 16)} Filters${chips.length ? ` (${chips.length})` : ''}</button>
              <div class="sel"><label class="sr" for="sort">Sort by</label><select id="sort" data-action-change="sort">
                ${[['featured', 'Sort: Featured'], ['best', 'Best Sellers'], ['price-asc', 'Price: Low to High'], ['price-desc', 'Price: High to Low'], ['rating', 'Top Rated'],  ['new', 'Newest']].map(([v, t]) => `<option value="${v}" ${f.sort === v ? 'selected' : ''}>${t}</option>`).join('')}
              </select>${icon('down', 14)}</div>
            </div>
          </div>
          ${chips.length ? `<div class="chips">${chips.map(([k, v, t]) => `<span class="chip">${esc(t)}<button data-action="remove-filter" data-key="${k}" data-val="${esc(v)}" aria-label="Remove ${esc(t)}">${icon('x', 12)}</button></span>`).join('')}<button class="chip-clear" data-action="clear-filters">Clear all</button></div>` : ''}
          ${items.length ? `<div class="grid">${cards.join('')}</div>${pager()}` : `<div class="empty"><div class="ic-wrap">${icon('search', 30)}</div><h3>No products found</h3><p>Try removing a filter or searching for something like “dress,” “lamp” or “serum.”</p><button class="btn btn-dark" data-action="clear-filters">Clear filters</button></div>`}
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
  const cat = catById(p.category), dept = deptById(p.dept);
  const pics = photosOf(p);
  const related = products.filter((x) => x.id !== p.id && x.dept === p.dept).sort((a, b) => (b.category === p.category) - (a.category === p.category) || b.rating - a.rating).slice(0, 8);
  const off = offPct(p);

  return {
    title: `${p.title} — ${CONFIG.storeName}`,
    bodyClass: 'has-sticky',
    html: `<div class="wrap">
      ${crumbs([[dept.name, '#/shop?dept=' + dept.id], [cat.name, `#/shop?dept=${dept.id}&cat=${cat.id}`], [p.title.length > 38 ? p.title.slice(0, 38) + '…' : p.title]])}
      <div class="pd" style="margin-top:22px">
        <div class="gallery${pics.length < 2 ? ' single' : ''}">
          ${pics.length < 2 ? '' : `<div class="thumbs">${pics.map((src, i) => `<button class="${i === 0 ? 'on' : ''}" data-action="thumb" data-src="${esc(src)}" aria-label="View photo ${i + 1}">${img(src, '')}</button>`).join('')}</div>`}
          <div class="main-img" id="main-img">${p.badge ? `<span class="badge ${badgeClass(p.badge)}">${esc(p.badge)}</span>` : ''}${img(pics[0], p.title, { eager: true })}</div>
        </div>
        <div class="pd-info">
          <a class="cat" href="#/shop?brand=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a>
          <h1>${esc(p.title)}</h1>
          <div class="pd-row">${stars(p.rating, 16)}<b>${p.rating.toFixed(1)}</b><span>(${p.reviews} reviews)</span><span class="sep"></span><span class="instock">${icon('check', 14)} Sold on Amazon</span></div>
          ${priceHTML(p, true)}
          ${off && showPrices() ? `<p class="save">You save ${money(p.oldPrice - p.price)} (${off}%)</p>` : ''}
          <p class="pd-desc">${esc(p.description)}</p>
          <ul class="hl">${p.highlights.map((h) => `<li><span class="ck">${icon('check', 14)}</span><span>${esc(h)}</span></li>`).join('')}</ul>
          <div class="buy-box" id="buy-box">
            <div class="btns">${buyBtn(p, { cls: 'btn btn-primary' })}
              <button class="btn btn-ghost sq ${Wish.has(p.id) ? 'on' : ''}" data-action="wish" data-id="${p.id}" aria-label="Save to wishlist">${icon('heart', 20)}</button></div>
            ${disclosureNote()}
            ${showPrices() ? `<p class="amz-note muted">Price and availability are accurate as of ${today()} and are subject to change. The price and availability shown on Amazon at the time of purchase will apply.</p>` : ''}
            <ul class="perks"><li>${icon('shield', 18)}<span><b>Secure purchase</b> on amazon.com</span></li><li>${icon('star', 18)}<span><b>${p.rating.toFixed(1)} / 5 rating</b> from our research</span></li></ul>
          </div>
          <div class="share-row">Share: <button data-action="share">${icon('share', 16)} Copy link</button></div>
        </div>
      </div>

      <div class="tabs" id="tabs">
        <div class="tabs-head"><button class="on" data-action="tab" data-t="0">Description</button><button data-action="tab" data-t="1">Specifications</button><button data-action="tab" data-t="2">Why we picked it</button></div>
        <div class="tab on"><div class="prose"><p>${esc(p.description)}</p><ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div></div>
        <div class="tab"><table class="specs"><tbody><tr><th>Brand</th><td>${esc(p.brand)}</td></tr>${Object.entries(p.specs).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}<tr><th>Category</th><td>${esc(dept.name)} › ${esc(cat.name)}</td></tr></tbody></table></div>
        <div class="tab"><div class="prose"><p>We picked the ${esc(p.title)} because it stands out in its category for quality, design and value. Highlights:</p><ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul><p>Purchases are made on Amazon. ${esc(CONFIG.disclosure)}</p></div></div>
      </div>

      ${related.length ? `<section class="section" style="padding-bottom:0"><div class="sec-head"><div><span class="eyebrow">More from ${esc(dept.name)}</span><h2>You may also like</h2></div>${railNav('r-rel')}</div>${rail('r-rel', related)}</section>` : ''}
    </div>
    <div class="sticky-buy" id="sticky-buy"><span class="t">${img(p.image, '')}</span><span class="nm"><b>${esc(p.title)}</b>${priceHTML(p)}</span>${buyBtn(p, { cls: 'btn btn-primary', label: 'View on Amazon' })}</div>`,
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
      <div class="page-title"><div><h1 style="font-size:clamp(26px,3.4vw,40px)">All categories</h1><p>Browse every department and category in one place.</p></div></div>
      ${departments.map((d) => `<section class="cat-section reveal">
        <a class="cat-side" href="#/shop?dept=${d.id}">${img(d.image, d.name)}<span><span class="ic-pill">${icon(deptIcon[d.id], 18)}</span><b>${esc(d.name)}</b><span>${countIn('dept', d.id)} products</span></span></a>
        <div class="cat-list">${categories.filter((c) => c.dept === d.id).map((c) => `<a href="#/shop?dept=${d.id}&cat=${c.id}"><span class="img">${img(catImage(c), c.name)}</span><b>${esc(c.name)}</b><span>${countIn('category', c.id)} items ${icon('chev', 14)}</span></a>`).join('')}</div>
      </section>`).join('')}
    </div>`,
  };
}

/* ================= BLOG ================= */
function pageBlog() {
  return {
    title: `Guides — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      <div class="page-hero">${img(siteImages.blogHero, '')}<div class="txt"><span class="eyebrow" style="color:#F3B08F">The ZimoStore Journal</span><h1>Guides, ideas & inspiration</h1><p>Style tips and honest buying guides for home, fashion, kitchen, baby and beauty.</p></div></div>
      <section class="section"><div class="post-grid">${posts.map(postCard).join('')}</div></section>
      ${newsletter()}
    </div>`,
  };
}
function pagePost([slug]) {
  const post = posts.find((x) => x.slug === slug);
  if (!post) return pageNotFound();
  const picks = post.products.map(byId).filter(Boolean);
  const body = post.body.map(([t, txt], i) => `${i === 3 ? `<div class="inline-picks">${picks.slice(0, 3).map(card).join('')}</div>` : ''}<${t}>${esc(txt)}</${t}>`).join('');
  return {
    title: `${post.title} — ${CONFIG.storeName}`,
    html: `<div class="wrap">${crumbs([['Guides', '#/blog'], [post.tag]])}
      <div style="max-width:860px;margin-top:20px"><span class="eyebrow">${esc(post.tag)}</span><h1 style="font-size:clamp(28px,4vw,48px)">${esc(post.title)}</h1>
      ${disclosureNote('post-note')}<div class="article-meta"><span>By ZimoStore Editors</span><span>·</span><span>${esc(post.date)}</span><span>·</span><span>${esc(post.read)} read</span></div></div>
      <div class="article-hero">${img(post.image, post.title, { eager: true })}</div>
      <div class="article-layout">
        <article class="prose"><p style="font-size:18px;color:var(--ink)">${esc(post.excerpt)}</p>${body}
          <h2>Shop this guide</h2>${disclosureNote()}<div class="inline-picks">${picks.map(card).join('')}</div></article>
        <aside class="aside-box"><h4>Products in this guide</h4>${disclosureNote()}${picks.map((p) => `<div class="mini"><a class="t" href="#/product/${p.slug}">${img(p.image, '')}</a><div><b>${esc(p.title)}</b>${priceHTML(p)}</div></div>`).join('')}</aside>
      </div>
      <section class="section" style="padding-bottom:0"><div class="sec-head"><h2>More guides</h2></div><div class="post-grid">${posts.filter((x) => x !== post).slice(0, 3).map(postCard).join('')}</div></section>
    </div>`,
  };
}

/* ================= WISHLIST ================= */
function pageWishlist() {
  const items = Wish.list.map(byId).filter(Boolean);
  return {
    title: `Wishlist — ${CONFIG.storeName}`,
    html: `<div class="wrap">${crumbs([['Wishlist']])}
      <div class="page-title"><div><h1 style="font-size:clamp(26px,3.4vw,40px)">Your wishlist</h1><p>${items.length ? `${items.length} saved ${items.length === 1 ? 'item' : 'items'} · saved on this device` : 'Save your favorite products with the heart icon.'}</p></div></div>
      ${items.length ? `<div class="grid g4">${items.map(card).join('')}</div>` : `<div class="empty"><div class="ic-wrap">${icon('heart', 30)}</div><h3>Your wishlist is empty</h3><p>Tap the heart on any product to save it here for later.</p><a class="btn btn-primary" href="#/shop">Browse products</a></div>`}
    </div>`,
  };
}

/* ================= STATIC PAGES ================= */
const LEGAL_UPDATED = '12/03/2026';

function pageAbout() {
  return {
    title: `About — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      <div class="page-hero">${img(siteImages.aboutHero, '')}<div class="txt"><span class="eyebrow" style="color:#F3B08F">About ZimoStore</span><h1>Our favorite finds, all in one place.</h1><p>ZimoStore is an independent product discovery site. We research home, fashion, kitchen, baby and beauty products and share the ones we love — so you can shop smarter on Amazon.</p></div></div>
      <section class="section"><div class="values">
        <div class="card reveal"><div class="num">${products.length}+</div><h3>Hand-picked products</h3><p>Every product is researched before we recommend it.</p></div>
        <div class="card reveal"><div class="num">${new Set(products.map((p) => p.brand)).size}</div><h3>Brands featured</h3><p>From trusted names to great-value newcomers.</p></div>
        <div class="card reveal"><div class="num">${departments.length}</div><h3>Departments</h3><p>Home, fashion, kitchen, baby and beauty — all in one place.</p></div>
      </div></section>
      <section class="section" style="padding-top:0"><div class="sec-head"><div><span class="eyebrow">How it works</span><h2>Simple and transparent</h2></div></div>
        <div class="steps"><div class="card reveal"><h3>Browse our picks</h3><p>Explore products by department, category or brand, or read our buying guides.</p></div><div class="card reveal"><h3>Click “View on Amazon”</h3><p>Each product links straight to its page on amazon.com — no redirects, no tricks.</p></div><div class="card reveal"><h3>Buy on Amazon</h3><p>Your purchase, payment and shipping are handled by Amazon, so you shop with Amazon's own protections.</p></div></div>
      </section>
      <div class="card narrow prose"><h2 style="margin-top:0">How we make money</h2><p>${esc(CONFIG.disclosure)} This means we may earn a small commission when you buy through our links, at no extra cost to you. It never changes which products we pick. <a href="#/disclosure">Read our full affiliate disclosure</a>.</p><a class="btn btn-primary" href="#/shop" style="text-decoration:none">Browse products</a></div>
    </div>`,
  };
}
function pageContact() {
  return {
    title: `Contact — ${CONFIG.storeName}`,
    html: `<div class="wrap">
      <div class="page-hero">${img(siteImages.contactHero, '')}<div class="txt"><span class="eyebrow" style="color:#F3B08F">Contact</span><h1>We'd love to hear from you</h1><p>Questions, product suggestions, a broken link or a business inquiry? Send us a message.</p></div></div>
      <section class="section"><div class="contact-grid">
        <div class="card"><h3>Get in touch</h3><p style="color:var(--muted);margin-top:6px">We usually reply within 1-2 business days.</p>
          <div class="info-list">
            <div><span class="ic-wrap">${icon('mail', 20)}</span><span><b>Email</b><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></span></div>
            <div><span class="ic-wrap">${icon('pin', 20)}</span><span><b>Location</b><span>${esc(CONFIG.location)}</span></span></div>
          </div>
          <p class="amz-note" style="margin-top:22px">${icon('info', 14)}<span>We don't sell products directly. For questions about an Amazon purchase, please contact Amazon customer service.</span></p></div>
        <form class="card" data-form="contact"><div class="two"><div class="field"><label for="c-name">Your name</label><input id="c-name" required></div><div class="field"><label for="c-email">Email</label><input id="c-email" type="email" required></div></div>
          <div class="field"><label for="c-topic">Topic</label><select id="c-topic"><option>General question</option><option>Product suggestion</option><option>Report a broken link</option><option>Business inquiry</option></select></div>
          <div class="field"><label for="c-msg">Message</label><textarea id="c-msg" required></textarea></div>
          <button class="btn btn-primary" type="submit">Send message</button></form>
      </div></section>
    </div>`,
  };
}
function legalPage(title, eyebrow, html) {
  return { title: `${title} — ${CONFIG.storeName}`, html: `<div class="wrap">${crumbs([[title]])}<div class="card narrow prose" style="margin-top:22px"><span class="eyebrow">${eyebrow}</span><h1 style="font-size:clamp(28px,4vw,42px);margin-bottom:18px">${title}</h1><p class="muted">Last updated: ${LEGAL_UPDATED}</p>${html}</div></div>` };
}
function pageDisclosure() {
  return legalPage('Affiliate Disclosure', 'Transparency', `
    <p><strong>${esc(CONFIG.disclosure)}</strong></p>
    <p>${CONFIG.storeName} is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.</p>
    <h2>What this means for you</h2>
    <ul><li>When you click a “View on Amazon” or “Check Price on Amazon” button, you go directly to Amazon.com.</li><li>If you buy something, we may earn a small commission. You pay the same price as anyone else.</li><li>All purchases, payments, shipping and customer service are handled by Amazon, not by ${CONFIG.storeName}.</li></ul>
    <h2>Our editorial standards</h2>
    <ul><li>We choose products based on our own research, product details and customer ratings.</li><li>Commissions never decide which products we feature or how we describe them.</li><li>Prices and availability change often. Please check the current price on Amazon before you buy.</li></ul>
    <p>Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.</p>
    <p>Questions? Email us at <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.</p>`);
}
function pagePrivacy() {
  return legalPage('Privacy Policy', 'Legal', `
    <p>This Privacy Policy explains how ${CONFIG.storeName} (“we,” “us”) collects, uses and shares information when you visit this website. We serve readers across the United States.</p>
    <h2>Information we collect</h2>
    <ul><li><b>Information you give us:</b> your name, email address and message when you contact us or subscribe to our newsletter.</li><li><b>Information stored on your device:</b> your wishlist, recently viewed products and cookie choice are saved in your own browser (local storage). We do not receive this data.</li><li><b>Usage information:</b> basic technical data such as browser type, pages visited and clicks on product links, which helps us improve the site.</li></ul>
    <h2>Cookies and Amazon links</h2>
    <p>We use cookies and similar technologies to keep the site working and to understand which products are popular. When you click a link to Amazon.com, Amazon may place cookies on your browser to track the referral for its Associates Program. Amazon's use of your information is governed by <a href="https://www.amazon.com/privacy" target="_blank" rel="nofollow noopener">Amazon's Privacy Notice</a>. You can block or delete cookies in your browser settings.</p>
    <h2>How we use information</h2>
    <ul><li>To reply to your messages and send newsletters you asked for.</li><li>To run, protect and improve the website.</li><li>To understand which products and guides are useful to readers.</li></ul>
    <p>We do not sell your personal information for money. You can unsubscribe from emails at any time.</p>
    <h2 id="ccpa">Your California privacy rights (CCPA/CPRA)</h2>
    <p>If you are a California resident, you have the right to: know what personal information we collect and how we use it; request a copy of it; ask us to correct or delete it; opt out of the “sale” or “sharing” of your personal information; and not be treated differently for using these rights.</p>
    <p><b>Do Not Sell or Share My Personal Information:</b> we do not sell personal information. Cookies placed by Amazon when you click affiliate links may be considered “sharing” under California law. To opt out, you can block third-party cookies in your browser or turn on Global Privacy Control (GPC), which we honor. You can also email us at <a href="mailto:${esc(CONFIG.email)}?subject=${encodeURIComponent('Do Not Sell or Share My Personal Information')}">${esc(CONFIG.email)}</a> and we will respond within 45 days.</p>
    <h2>Children's privacy</h2>
    <p>This website is not directed to children under 13, and we do not knowingly collect personal information from children.</p>
    <h2>Changes to this policy</h2>
    <p>We may update this policy from time to time. The “Last updated” date at the top shows when it was last changed.</p>
    <h2>Contact</h2>
    <p>Questions about privacy? Email us at <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.</p>`);
}
function pageTerms() {
  return legalPage('Terms of Use', 'Legal', `
    <p>Welcome to ${CONFIG.storeName}. By using this website, you agree to these Terms of Use. If you do not agree, please do not use the site.</p>
    <h2>About our website</h2>
    <p>${CONFIG.storeName} is an independent website that recommends products sold on Amazon.com. We do not sell, ship or handle any products ourselves. All purchases are made on Amazon and are subject to Amazon's own terms and policies.</p>
    <h2>Affiliate links</h2>
    <p>${esc(CONFIG.disclosure)} Some links on this site are affiliate links. See our <a href="#/disclosure">Affiliate Disclosure</a> for details.</p>
    <h2>Product information and prices</h2>
    <p>We try to keep product information accurate, but details, prices and availability can change at any time. The price and availability shown on Amazon at the time of purchase will apply. Product ratings and descriptions on this site are for general information only.</p>
    <h2>Use of content</h2>
    <p>The text, design and guides on this site belong to ${CONFIG.storeName} unless stated otherwise. Product names, logos and images belong to their respective owners. You may share links to our pages, but you may not copy our content for commercial use without permission.</p>
    <h2>No warranties</h2>
    <p>This website is provided “as is.” We make no warranties about the products we recommend. Any questions about a product, order, shipping or refund should be directed to Amazon or the seller.</p>
    <h2>Limitation of liability</h2>
    <p>To the fullest extent permitted by law, ${CONFIG.storeName} is not liable for any damages arising from your use of this website or from products purchased through links on it.</p>
    <h2>Third-party websites</h2>
    <p>Our site links to Amazon.com and other websites we do not control. We are not responsible for their content or privacy practices.</p>
    <h2>Changes</h2>
    <p>We may update these Terms from time to time. Continued use of the site means you accept the updated Terms.</p>
    <h2>Contact</h2>
    <p>Questions about these Terms? Email us at <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>.</p>`);
}
function pageNotFound() {
  return { title: `Page not found — ${CONFIG.storeName}`, html: `<div class="wrap nf"><div class="big">4<span>0</span>4</div><h2>This page doesn't exist</h2><p>The page you are looking for has moved or no longer exists.</p><a class="btn btn-primary" href="#/">Back to home</a></div>` };
}
