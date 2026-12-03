# ZimoStore — Amazon Affiliate Site (USA)

Hand-picked home decor, fashion, kitchen, baby and beauty finds for US shoppers, linking to Amazon.com
through the Amazon Associates program. Plain HTML / CSS / JavaScript.
No plugins, WordPress, Node.js or third-party platform — just open `index.html` in a browser.

**Live (after renaming the repo):** https://rehmikhan2334.github.io/zimostore/

## 5 Departments
| Department | Categories |
|---|---|
| Home Decor | Vases & Planters, Lamps & Lighting, Cushions & Throws, Wall Art & Mirrors |
| Fashion | Women Clothing, Men Clothing, Shoes, Bags & Watches |
| Kitchen | Cookware, Dinnerware & Mugs, Small Appliances, Storage & Organizers |
| Baby | Baby Clothing, Toys & Play, Feeding, Nursery & Gear |
| Beauty | Skincare, Makeup, Fragrance, Hair Care & Tools |

## Pages
- **Home** — hero, departments, editor's picks, department tabs, banners, popular categories, best sellers, brands, guides, newsletter
- **Shop / Search** — `#/shop` · department banner, filters (department, category, price, brand, rating, badges), sort (price, rating), pagination
- **Product** — `#/product/white-leather-sneakers` · photo gallery, "View on Amazon" button (nofollow sponsored), affiliate disclosure, specs, related products
- **Categories, Guides (blog), Wishlist, About, Contact, Affiliate Disclosure, Privacy Policy (including California/CCPA), Terms of Use, 404**
- Mega menu (desktop), slide-in menu and filter drawer (mobile), cookie / privacy notice

## Amazon Associates setup
- Admin → **Settings → Amazon**: enter your Associates tag (for example `zimostore-20`).
- Add an **Amazon affiliate link** to every product (an amzn.to link, or an amazon.com link with your tag).
- **Prices** are hidden by default — the site shows "Check price on Amazon" (safer under Amazon's policy).
  Turn on "Show $ prices on the website" in Settings to show prices in US format (`$1,299.99`).
  If you do, always keep prices up to date with Amazon.
- The disclosure "As an Amazon Associate I earn from qualifying purchases." appears in the top bar, the footer,
  the shop page, the product page and the guides, next to the Amazon buttons.
- Contact is by email only: mrkean43@gmail.com

## Admin Dashboard — manage your own listings
**Link:** `https://rehmikhan2334.github.io/<repo-name>/admin.html` (there is also an "Admin login" link in the footer)

1. Create a **fine-grained token** on GitHub (one-time setup):
   Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token →
   *Only select repositories* → your store repo → **Permissions → Contents: Read and write** → Generate.
2. Open `admin.html`, enter the repo (`username/repo`), the branch (`main`) and the token, then click **Connect & Login**.
3. **Add Product** → name, price ($), department, category, photos (upload from your computer), Amazon link → **Save product**.
4. Click **Publish** at the top → `js/data.js` is updated in the repo → the website updates in 1–2 minutes.

From the admin you can: add / edit / duplicate / delete / hide products, upload photos (to the repo's `images/products/` folder),
add / rename / delete categories, edit departments (name, description, photo), and change store settings
(Amazon tag, prices on/off, email, location line, disclosure, social links, banner photos).

> Your token is saved only in your own browser. There is also a "file download mode" that works without a token:
> make your changes, download `data.js` and replace the file in the repo's `js/` folder.

Demo photos are free photos from **Unsplash** (unsplash.com/license) — upload your own real photos from the admin.

## Structure
```
index.html
css/style.css   -> design (brand colors in :root)
js/data.js      -> STORE data (updated by admin.html)
js/admin.js     -> admin dashboard
css/admin.css   -> admin design
images/products -> photos uploaded from the admin
js/icons.js     -> UI icons
js/ui.js        -> product card, price, Amazon links, wishlist, search
js/pages.js     -> all pages
js/app.js       -> router, header (mega menu), footer, filters
```
