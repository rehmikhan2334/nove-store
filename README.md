# ZimoStore — Home, Fashion, Kitchen, Baby & Beauty

Modern multi-department online store — plain HTML / CSS / JavaScript.
Koi plugin, WordPress, Node.js ya third-party platform nahi. `index.html` browser me open karein, bas.

**Live (repo rename ke baad):** https://rehmikhan2334.github.io/zimostore/

## 5 Departments
| Department | Categories |
|---|---|
| Home Decor | Vases & Planters, Lamps & Lighting, Cushions & Throws, Wall Art & Mirrors |
| Fashion | Women Clothing, Men Clothing, Shoes, Bags & Watches |
| Kitchen | Cookware, Dinnerware & Mugs, Small Appliances, Storage & Organizers |
| Baby | Baby Clothing, Toys & Play, Feeding, Nursery & Gear |
| Beauty | Skincare, Makeup, Fragrance, Hair Care & Tools |

## Pages
- **Home** — hero, departments, flash deals with countdown, department tabs, banners, popular categories, best sellers, brands, guides, newsletter
- **Shop / Search** — `#/shop` · department banner, filters (department, category, price, brand, rating, offers), sort (price, rating, discount), pagination
- **Product** — `#/product/white-leather-sneakers` · photo gallery, price & discount, Buy Now / WhatsApp order, delivery info, specs, related products
- **Categories, Guides (blog), Wishlist, About, Contact, Partner Disclosure, Privacy, 404**
- Mega menu (desktop), slide-in menu & filter drawer (mobile), floating WhatsApp button

## Apne products kaise add karein
Sirf **`js/data.js`** edit karein:
1. `CONFIG` me `whatsapp` number, `phone`, `email`, `currency` likhein.
2. `products` list me template copy karke naya product banayein.
3. `image` me apni product photo ka URL dein (gallery ke liye `gallery: [...]`).
4. `buyUrl` me brand ka partner/commission link dein → button **Buy Now** banega.
   `buyUrl` khali ho to button **Order on WhatsApp** banega (product ka naam, price aur link ke saath message).

> Demo photos abhi **Unsplash** ki free photos hain (unsplash.com/license) — sirf demo ke liye.
> Live karne se pehle har product ki apni photo laga dein. Agar koi photo load na ho to uski jagah ek saaf placeholder dikhta hai.
> Banners / page photos `siteImages` (data.js) me hain.

## Structure
```
index.html
css/style.css   -> design (colours :root me)
js/data.js      -> CONFIG, departments, categories, products, blog   <-- yahan edit karein
js/icons.js     -> UI icons
js/ui.js        -> product card, price, buy/WhatsApp links, wishlist, search
js/pages.js     -> sab pages
js/app.js       -> router, header (mega menu), footer, filters
```
