# ZimoStore — Curated Home Decor (Amazon Affiliate Store)

Modern, Amazon-style **home decor affiliate website** — plain HTML / CSS / JavaScript.
Koi plugin, WordPress, Node.js ya third-party platform nahi. `index.html` browser me open karein, bas.

**Live:** https://rehmikhan2334.github.io/zimostore/

## Pages
| Page | Link |
|---|---|
| Home (hero, categories, top picks, rooms, styles, deals, guides, newsletter) | `#/` |
| Shop / Search — Amazon jaisa grid, filters, sort, pagination | `#/shop` , `#/shop?q=mirror` |
| Category | `#/shop?cat=vases` |
| Room / Style / Budget / Deals | `#/shop?room=bedroom` · `?style=Boho` · `?budget=under-25` · `?badge=Deal` |
| Product detail (gallery, highlights, Buy on Amazon, specs, related) | `#/product/rattan-table-lamp` |
| All categories | `#/categories` |
| Blog / Guides + guide post | `#/blog` , `#/blog/boho-living-room-under-200` |
| Wishlist (browser me save) | `#/wishlist` |
| About, Contact, Affiliate Disclosure, Privacy, 404 | `#/about` … |

## Apne products kaise add karein
Sirf **`js/data.js`** edit karni hai:

1. `CONFIG.amazonTag` me apna Amazon Associates tag likhein (jaise `zimostore-20`).
2. `products` list me ek product copy karke naya banayein (file me template diya hua hai).
3. Amazon link ke liye inme se **ek** cheez dein:
   - `amazonUrl` — Amazon par product khol kar SiteStripe se "Text" link copy karein, **ya**
   - `asin` — sirf ASIN likh dein, link aapke tag ke saath khud ban jayega.
4. `image` me SiteStripe image link ya apni photo ka URL dein. Khali chhorenge to demo illustration dikhegi.
5. `category`, `rooms`, `style`, `color`, `budget`, `badge` se product khud sahi filters me aa jata hai.

## Amazon rules (zaroor follow karein)
- Amazon ki images download karke apne server par na lagayein (SiteStripe ya API use karein).
- Prices ya Amazon star ratings hard-code na karein — isi liye button "Check Price on Amazon" hai.
- Disclosure line footer aur product pages par already lagi hui hai.

## Structure
```
index.html
css/style.css   -> design (brand colours :root me)
js/data.js      -> CONFIG, categories, rooms, products, blog posts  <-- yahan edit karein
js/art.js       -> demo SVG illustrations + icons
js/ui.js        -> product card, links, wishlist, search
js/pages.js     -> sab pages
js/app.js       -> router, header, footer, filters
```

Hosting: GitHub Pages, cPanel ya kisi bhi static hosting par folder upload kar dein.
