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

## Admin Dashboard — khud listing karein
**Link:** `https://rehmikhan2334.github.io/<repo-name>/admin.html` (footer me "Admin login" bhi hai)

1. GitHub par ek **Fine-grained token** banayein (sirf 1 baar):
   Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token →
   *Only select repositories* → apni store repo → **Permissions → Contents: Read and write** → Generate.
2. `admin.html` kholein, repo (`username/repo`), branch (`main`) aur token daal kar **Connect & Login**.
3. **Add Product** → naam, price, department, category, photos (computer se upload), buy link → **Save product**.
4. Upar **Publish** dabayein → `js/data.js` repo me update hoti hai → website 1–2 minute me update.

Admin se yeh sab ho sakta hai: products add / edit / duplicate / delete / hide, photo upload (repo ke `images/products/` me),
categories add / rename / delete, departments (naam, description, photo), store settings (WhatsApp, phone, email,
currency, free delivery, social links, banner photos).

> Token sirf aapke browser me save hota hai. Bina token ke "file download mode" bhi hai: changes karke `data.js`
> download karein aur repo ke `js/` folder me replace kar dein.

Demo photos **Unsplash** ki free photos hain (unsplash.com/license) — apni asli photos admin se upload kar dein.

## Structure
```
index.html
css/style.css   -> design (colours :root me)
js/data.js      -> STORE data (admin.html isay update karta hai)
js/admin.js     -> admin dashboard
css/admin.css   -> admin design
images/products -> admin se upload hui photos
js/icons.js     -> UI icons
js/ui.js        -> product card, price, buy/WhatsApp links, wishlist, search
js/pages.js     -> sab pages
js/app.js       -> router, header (mega menu), footer, filters
```
