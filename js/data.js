/* =========================================================
   ZimoStore — STORE DATA (sirf yeh file edit karein)
   ---------------------------------------------------------
   • CONFIG me store ka naam, currency, WhatsApp number likhein
   • Har product ka "image" apni photo ke URL se badal dein
     (abhi demo photos Unsplash ki free photos hain)
   • "buyUrl" = partner brand ka product link (commission link).
     Khali chhorenge to "Order on WhatsApp" button aayega.
   ========================================================= */

const CONFIG = {
  storeName: 'ZimoStore',
  tagline: 'Home, Fashion, Kitchen, Baby & Beauty — all in one place',
  currency: 'Rs.',
  whatsapp: '923001234567',          // <-- apna WhatsApp number (country code ke saath, + ke bagair)
  email: 'hello@zimostore.com',
  phone: '+92 300 1234567',
  city: 'Lahore, Pakistan',
  freeDeliveryOver: 5000,
  disclosure: 'Some products on ZimoStore are sold in partnership with brands. We may earn a commission on these sales at no extra cost to you.',
  perPage: 12,
  social: { instagram: '#', facebook: '#', tiktok: '#', youtube: '#' },
};

/* Demo photos: free Unsplash photos (unsplash.com/license).
   U('photo-id') = square product photo. Apni photo ke liye seedha URL likh dein: image: 'https://...jpg' */
const U = (id, w = 800, h = w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

/* Banners & page photos */
const siteImages = {
  promoFashion: U('1483985988355-763728e1935b', 1200, 800),
  promoBeauty: U('1761864293840-cf73a186bff8', 1000, 800),
  blogHero: U('1631679706909-1844bbd07221', 1600, 700),
  aboutHero: U('1555529771-835f59fc5efe', 1600, 700),
  contactHero: U('1774578341940-6b853bd43df5', 1600, 700),
  gridPromo: {
    'home-decor': U('1618221195710-dd6b41faaea6', 1400, 600),
    fashion: U('1441986300917-64674bd600d8', 1400, 600),
    kitchen: U('1600489000022-c2086d79f9d4', 1400, 600),
    baby: U('1776741146968-aa2dcea047d1', 1400, 600),
    beauty: U('1512496015851-a90fb38ba796', 1400, 600),
  },
};

const departments = [
  { id: 'home-decor', name: 'Home Decor', short: 'Home', blurb: 'Vases, lamps, cushions & wall art', image: U('1583847268964-b28dc8f51f92', 900, 1100), accent: '#D9734E' },
  { id: 'fashion', name: 'Fashion', short: 'Fashion', blurb: 'Clothing, shoes, bags & watches', image: U('1529139574466-a303027c1d8b', 900, 1100), accent: '#2A4D5C' },
  { id: 'kitchen', name: 'Kitchen', short: 'Kitchen', blurb: 'Cookware, dinnerware & appliances', image: U('1556910096-6f5e72db6803', 900, 1100), accent: '#6F8A6C' },
  { id: 'baby', name: 'Baby', short: 'Baby', blurb: 'Clothing, toys, feeding & nursery', image: U('1774578342155-8d7e44a18bfd', 900, 1100), accent: '#C9A24A' },
  { id: 'beauty', name: 'Beauty', short: 'Beauty', blurb: 'Skincare, makeup, fragrance & hair', image: U('1522335789203-aabd1fc54bc9', 900, 1100), accent: '#B5546B' },
];

const categories = [
  { id: 'vases', dept: 'home-decor', name: 'Vases & Planters' },
  { id: 'lighting', dept: 'home-decor', name: 'Lamps & Lighting' },
  { id: 'cushions', dept: 'home-decor', name: 'Cushions & Throws' },
  { id: 'wall-art', dept: 'home-decor', name: 'Wall Art & Mirrors' },

  { id: 'women', dept: 'fashion', name: 'Women Clothing' },
  { id: 'men', dept: 'fashion', name: 'Men Clothing' },
  { id: 'shoes', dept: 'fashion', name: 'Shoes' },
  { id: 'bags-watches', dept: 'fashion', name: 'Bags & Watches' },

  { id: 'cookware', dept: 'kitchen', name: 'Cookware' },
  { id: 'dinnerware', dept: 'kitchen', name: 'Dinnerware & Mugs' },
  { id: 'appliances', dept: 'kitchen', name: 'Small Appliances' },
  { id: 'storage', dept: 'kitchen', name: 'Storage & Organizers' },

  { id: 'baby-clothing', dept: 'baby', name: 'Baby Clothing' },
  { id: 'toys', dept: 'baby', name: 'Toys & Play' },
  { id: 'feeding', dept: 'baby', name: 'Feeding' },
  { id: 'nursery', dept: 'baby', name: 'Nursery & Gear' },

  { id: 'skincare', dept: 'beauty', name: 'Skincare' },
  { id: 'makeup', dept: 'beauty', name: 'Makeup' },
  { id: 'fragrance', dept: 'beauty', name: 'Fragrance' },
  { id: 'haircare', dept: 'beauty', name: 'Hair Care & Tools' },
];

const budgets = [
  { id: 'u2000', name: 'Under Rs. 2,000', min: 0, max: 1999 },
  { id: '2000-5000', name: 'Rs. 2,000 – 5,000', min: 2000, max: 5000 },
  { id: '5000-10000', name: 'Rs. 5,000 – 10,000', min: 5001, max: 10000 },
  { id: '10000p', name: 'Over Rs. 10,000', min: 10001, max: Infinity },
];

const badgesList = ['Best Seller', 'Trending', 'New', 'Sale', "Editor's Pick"];

/*  PRODUCT TEMPLATE — copy karke naya product banayein
  {
    id: 99, slug: 'product-url-name', title: 'Product ka naam',
    dept: 'fashion', category: 'shoes', brand: 'Brand ka naam',
    price: 4500, oldPrice: 5500,        // oldPrice optional (sale dikhane ke liye)
    rating: 4.6, reviews: 120, badge: 'Best Seller',   // badge ya null
    image: 'https://...jpg',            // main photo (ya U('unsplash-photo-id'))
    gallery: ['https://...', 'https://...'],   // optional extra photos
    buyUrl: '',                         // partner link (optional)
    highlights: ['Point 1', 'Point 2', 'Point 3'],
    description: 'Short description',
    specs: { Material: 'Cotton', Size: 'S, M, L' },
  },
*/

const products = [
  /* ================= HOME DECOR ================= */
  { id: 1, slug: 'ceramic-bud-vase-set', title: 'Matte Ceramic Bud Vase Set of 3', dept: 'home-decor', category: 'vases', brand: 'Clay & Co', price: 2490, oldPrice: 3200, rating: 4.7, reviews: 214, badge: 'Best Seller', image: U('1631125915902-d8abe9225ff2'), gallery: [U('1597696929736-6d13bed8e6a8'), U('1612196808214-b8e1d6145a8c'), U('1631125915973-e0d155a14e4e')],
    highlights: ['Three sculptural shapes', 'Speckled matte glaze', 'Watertight for fresh flowers'], description: 'Small sculptural vases that look beautiful on a shelf, empty or with a single stem.', specs: { Material: 'Stoneware', Height: '4 – 7 inch', Pieces: '3' } },
  { id: 2, slug: 'large-terracotta-floor-vase', title: 'Large Terracotta Floor Vase with Pampas', dept: 'home-decor', category: 'vases', brand: 'Clay & Co', price: 5990, oldPrice: null, rating: 4.6, reviews: 98, badge: "Editor's Pick", image: U('1481401908818-600b7a676c0d'), gallery: [U('1643569556871-91ec60671ed7'), U('1677761640321-b80251be00ca')],
    highlights: ['Statement 20 inch height', 'Dried pampas included', 'Hand-finished texture'], description: 'A rustic terracotta vessel that fills an empty corner with warmth.', specs: { Material: 'Terracotta', Height: '20 inch' } },
  { id: 3, slug: 'rattan-table-lamp', title: 'Rattan Table Lamp with Ceramic Base', dept: 'home-decor', category: 'lighting', brand: 'Lumora', price: 7490, oldPrice: 8990, rating: 4.8, reviews: 176, badge: 'Sale', image: U('1769255119650-f658d3dbc397'), gallery: [U('1642689703534-e41f29622078'), U('1780571189324-326018f0dfac')],
    highlights: ['Hand-woven rattan shade', 'Glazed ceramic base', 'E27 holder, warm light'], description: 'A woven shade that casts a soft patterned glow for cosy evenings.', specs: { Material: 'Rattan, ceramic', Height: '18 inch', Bulb: 'Not included' } },
  { id: 4, slug: 'modern-arc-floor-lamp', title: 'Modern Arc Floor Lamp, Gold Finish', dept: 'home-decor', category: 'lighting', brand: 'Lumora', price: 18500, oldPrice: null, rating: 4.5, reviews: 54, badge: null, image: U('1494438639946-1ebd1d20bf85'), gallery: [U('1759647020559-2f91a4290ae4'), U('1630578877871-1a2f9d372fd2'), U('1774477178005-bff823e43be8')],
    highlights: ['74 inch brushed-gold arc', 'Heavy marble base', 'Foot switch with dimmer'], description: 'An architectural arc lamp that reaches over the sofa for perfect reading light.', specs: { Material: 'Steel, marble', Height: '74 inch' } },
  { id: 5, slug: 'boucle-cushion-covers', title: 'Boucle Cushion Covers 18x18, Set of 2', dept: 'home-decor', category: 'cushions', brand: 'Softnest', price: 1890, oldPrice: 2400, rating: 4.7, reviews: 320, badge: 'Trending', image: U('1629949009765-40fc74c9ec21'), gallery: [U('1553114552-c4ece3a33c93'), U('1538577880403-f9998e75dd06'), U('1629949009710-2df14c41a72e')],
    highlights: ['Cosy teddy texture', 'Hidden zipper', 'Fillers sold separately'], description: 'Soft boucle covers that make a plain sofa look designer.', specs: { Material: 'Polyester boucle', Size: '18 x 18 inch', Pieces: '2' } },
  { id: 6, slug: 'chunky-knit-throw', title: 'Chunky Knit Throw Blanket', dept: 'home-decor', category: 'cushions', brand: 'Softnest', price: 6490, oldPrice: null, rating: 4.8, reviews: 142, badge: null, image: U('1600369672770-985fd30004eb'), gallery: [U('1674475760738-8c7af859f821'), U('1595026525047-dfa997df8a4a'), U('1734553529922-bc020a21643b')],
    highlights: ['Hand-knit chenille', 'Super soft, no shedding', '50 x 60 inch'], description: 'A squishy chunky knit throw you will never want to leave.', specs: { Material: 'Chenille', Size: '50 x 60 inch' } },
  { id: 7, slug: 'arched-gold-wall-mirror', title: 'Arched Wall Mirror, Gold Metal Frame', dept: 'home-decor', category: 'wall-art', brand: 'Reflect', price: 12900, oldPrice: 14900, rating: 4.9, reviews: 88, badge: 'Best Seller', image: U('1612392549429-a874f09c65f1'), gallery: [U('1688650963441-a4ce8fa08d50'), U('1585033120874-0300a04ded70'), U('1730499770569-6fe34320fbfe')],
    highlights: ['24 x 36 inch arch', 'Hang or lean', 'Shatter-resistant backing'], description: 'Bounces light and makes small rooms feel bigger instantly.', specs: { Material: 'Metal, HD glass', Size: '24 x 36 inch' } },
  { id: 8, slug: 'abstract-canvas-art-set', title: 'Abstract Canvas Wall Art, Set of 3', dept: 'home-decor', category: 'wall-art', brand: 'Artisto', price: 8900, oldPrice: null, rating: 4.6, reviews: 61, badge: 'New', image: U('1541961017774-22349e4a1262'), gallery: [U('1699465301322-362016624dd7'), U('1533208087231-c3618eab623c'), U('1758366278313-70468ec8cb2c')],
    highlights: ['Framed & ready to hang', 'Warm earthy tones', '12 x 16 inch each'], description: 'A sun-washed trio of modern abstract prints for above the sofa or bed.', specs: { Material: 'Canvas, pine frame', Pieces: '3' } },

  /* ================= FASHION ================= */
  { id: 9, slug: 'floral-summer-maxi-dress', title: 'Floral Summer Maxi Dress', dept: 'fashion', category: 'women', brand: 'Bloom', price: 4590, oldPrice: 5990, rating: 4.6, reviews: 233, badge: 'Sale', image: U('1602010069450-0a62034f235c'), gallery: [U('1622122201640-3b34a4a49444'), U('1581900137915-78c90645e1df'), U('1576602459930-2a818d1eb70c')],
    highlights: ['Breathable cotton blend', 'Adjustable waist tie', 'Sizes XS – XL'], description: 'A flowy floral maxi made for warm days and easy styling.', specs: { Fabric: 'Cotton blend', Sizes: 'XS, S, M, L, XL', Care: 'Machine wash' } },
  { id: 10, slug: 'women-linen-co-ord-set', title: 'Women Linen Co-ord Set, Beige', dept: 'fashion', category: 'women', brand: 'Bloom', price: 6990, oldPrice: null, rating: 4.7, reviews: 87, badge: 'New', image: U('1496747611176-843222e1e57c'), gallery: [U('1557771551-31ced8180633'), U('1603400521630-9f2de124b33b')],
    highlights: ['Relaxed linen shirt & trousers', 'Lightweight and airy', 'Sizes S – XL'], description: 'Effortless two-piece set for brunch, travel or the office.', specs: { Fabric: 'Linen blend', Pieces: '2' } },
  { id: 11, slug: 'men-oxford-cotton-shirt', title: 'Men Classic Oxford Cotton Shirt', dept: 'fashion', category: 'men', brand: 'Northline', price: 3290, oldPrice: 3990, rating: 4.5, reviews: 310, badge: 'Best Seller', image: U('1602810318383-e386cc2a3ccf'), gallery: [U('1602810316693-3667c854239a'), U('1621072156002-e2fccdc0b176'), U('1604506847073-4a8e18e07d92')],
    highlights: ['100% cotton oxford', 'Regular fit', 'Sizes S – XXL'], description: 'A wardrobe essential that works from office to weekend.', specs: { Fabric: 'Cotton', Fit: 'Regular' } },
  { id: 12, slug: 'men-denim-jacket', title: 'Men Washed Denim Jacket', dept: 'fashion', category: 'men', brand: 'Northline', price: 7990, oldPrice: null, rating: 4.6, reviews: 120, badge: 'Trending', image: U('1551028719-00167b16eac5'),
    highlights: ['Classic trucker cut', 'Soft washed denim', 'Sizes S – XXL'], description: 'A timeless denim jacket that only gets better with wear.', specs: { Fabric: 'Denim', Fit: 'Regular' } },
  { id: 13, slug: 'white-leather-sneakers', title: 'Classic White Leather Sneakers', dept: 'fashion', category: 'shoes', brand: 'Stride', price: 8490, oldPrice: 9990, rating: 4.8, reviews: 402, badge: 'Best Seller', image: U('1549298916-b41d501d3772'),
    highlights: ['Genuine leather upper', 'Cushioned insole', 'Sizes 38 – 45'], description: 'Clean minimal sneakers that go with absolutely everything.', specs: { Upper: 'Leather', Sole: 'Rubber', Sizes: '38 – 45' } },
  { id: 14, slug: 'women-block-heel-sandals', title: 'Women Block Heel Sandals', dept: 'fashion', category: 'shoes', brand: 'Stride', price: 3990, oldPrice: null, rating: 4.4, reviews: 76, badge: null, image: U('1618615098938-84fc29796e76'), gallery: [U('1596523027665-9da35ced2388'), U('1574791418059-2e8d961ab4fb'), U('1627388484741-74dcc56ec343')],
    highlights: ['Comfortable 2 inch block heel', 'Padded footbed', 'Sizes 36 – 41'], description: 'Comfortable everyday heels for long days and evenings out.', specs: { Heel: '2 inch', Sizes: '36 – 41' } },
  { id: 15, slug: 'leather-tote-handbag', title: 'Structured Leather Tote Handbag', dept: 'fashion', category: 'bags-watches', brand: 'Carryall', price: 9990, oldPrice: 12500, rating: 4.7, reviews: 158, badge: 'Sale', image: U('1624687943971-e86af76d57de'), gallery: [U('1691480150204-66dd1eb77391'), U('1473188588951-666fce8e7c68'), U('1637759292654-a12cb2be085e')],
    highlights: ['Fits a 13 inch laptop', 'Zip inner pocket', 'Vegan leather'], description: 'A roomy, structured tote that takes you from work to weekend.', specs: { Material: 'Vegan leather', Size: '14 x 11 inch' } },
  { id: 16, slug: 'minimal-leather-strap-watch', title: 'Minimal Analog Watch, Leather Strap', dept: 'fashion', category: 'bags-watches', brand: 'Tempo', price: 11500, oldPrice: null, rating: 4.8, reviews: 211, badge: "Editor's Pick", image: U('1523275335684-37898b6baf30'),
    highlights: ['Japanese quartz movement', 'Genuine leather strap', '3 ATM water resistant'], description: 'A refined minimal watch that elevates any outfit.', specs: { Movement: 'Quartz', Case: '40 mm', Strap: 'Leather' } },

  /* ================= KITCHEN ================= */
  { id: 17, slug: 'non-stick-cookware-set', title: 'Non-Stick Cookware Set, 7 Pieces', dept: 'kitchen', category: 'cookware', brand: 'ChefLine', price: 14990, oldPrice: 18990, rating: 4.7, reviews: 265, badge: 'Best Seller', image: U('1584990347193-6bebebfeaeee'), gallery: [U('1584990347163-2b86b71390d6'), U('1556910602-38f53e68e15d'), U('1556909212-d5b604d0c90d')],
    highlights: ['PFOA-free granite coating', 'Works on gas & induction', 'Glass lids included'], description: 'Everything you need to cook every day, with easy-clean coating.', specs: { Pieces: '7', Material: 'Aluminium, granite coat', Induction: 'Yes' } },
  { id: 18, slug: 'cast-iron-skillet', title: 'Pre-Seasoned Cast Iron Skillet 10 inch', dept: 'kitchen', category: 'cookware', brand: 'ChefLine', price: 4490, oldPrice: null, rating: 4.8, reviews: 189, badge: 'Trending', image: U('1603038124597-2c5c207edf47'), gallery: [U('1602015999555-66df95cd9098'), U('1637739699971-7d4d5194e75c'), U('1612477491914-a2f46ef8586e')],
    highlights: ['Ready to use, pre-seasoned', 'Oven safe', 'Lasts a lifetime'], description: 'A heavy-duty skillet for perfect searing, frying and baking.', specs: { Size: '10 inch', Material: 'Cast iron' } },
  { id: 19, slug: 'stoneware-dinner-set', title: 'Stoneware Dinner Set for 4, 16 Pieces', dept: 'kitchen', category: 'dinnerware', brand: 'Tablewise', price: 11900, oldPrice: 13900, rating: 4.6, reviews: 98, badge: 'Sale', image: U('1551807306-4bcd16b92a41'), gallery: [U('1484632152040-840235adc262'), U('1677591276151-e11ed2e307c6'), U('1587334207810-4915c4e40c67')],
    highlights: ['Plates, bowls & mugs', 'Microwave & dishwasher safe', 'Reactive speckled glaze'], description: 'A handcrafted-look dinner set that makes every meal feel special.', specs: { Pieces: '16', Material: 'Stoneware' } },
  { id: 20, slug: 'handmade-coffee-mugs', title: 'Handmade Ceramic Coffee Mugs, Set of 4', dept: 'kitchen', category: 'dinnerware', brand: 'Tablewise', price: 2990, oldPrice: null, rating: 4.7, reviews: 144, badge: 'New', image: U('1507133750040-4a8f57021571'), gallery: [U('1775029676778-5a43b2edc4bd'), U('1616241673111-508b4662c707'), U('1594075731547-8c705bb69e50')],
    highlights: ['350 ml each', 'Four earthy colours', 'Microwave safe'], description: 'Cosy handmade-style mugs for your morning chai or coffee.', specs: { Capacity: '350 ml', Pieces: '4' } },
  { id: 21, slug: 'high-speed-blender', title: 'High-Speed Blender 1200W', dept: 'kitchen', category: 'appliances', brand: 'Voltix', price: 16900, oldPrice: 19900, rating: 4.6, reviews: 176, badge: 'Best Seller', image: U('1570222094114-d054a817e56b'), gallery: [U('1622818426197-d54f85b88690'), U('1780511879744-af5e51e70f28'), U('1585237672814-8f85a8118bf6')],
    highlights: ['1200W powerful motor', '1.5 L BPA-free jar', '5 speeds + pulse'], description: 'Smoothies, shakes, chutneys and soups in seconds.', specs: { Power: '1200 W', Jar: '1.5 L', Warranty: '1 year' } },
  { id: 22, slug: 'digital-air-fryer', title: 'Digital Air Fryer 5.5 L', dept: 'kitchen', category: 'appliances', brand: 'Voltix', price: 21500, oldPrice: null, rating: 4.8, reviews: 320, badge: "Editor's Pick", image: U('1774074645537-f72f70d40d12'), gallery: [U('1751262444163-a25a66cd2011'), U('1745846664210-756817e1b19c')],
    highlights: ['Up to 85% less oil', '8 cooking presets', 'Non-stick basket'], description: 'Crispy fries, wings and snacks with a fraction of the oil.', specs: { Capacity: '5.5 L', Power: '1700 W', Warranty: '1 year' } },
  { id: 23, slug: 'glass-storage-jars', title: 'Glass Storage Jars with Bamboo Lids, Set of 6', dept: 'kitchen', category: 'storage', brand: 'Neatly', price: 3490, oldPrice: 4290, rating: 4.7, reviews: 211, badge: 'Sale', image: U('1509043183980-23be96ae4109'), gallery: [U('1592178036182-5400889dfc74'), U('1567966221845-e91f7d888354'), U('1620381856261-91ce3d1f0784')],
    highlights: ['Airtight bamboo lids', 'Food-safe borosilicate glass', 'Labels included'], description: 'Keep your pantry fresh, organised and beautiful.', specs: { Pieces: '6', Capacity: '800 ml each' } },
  { id: 24, slug: 'bamboo-spice-rack', title: 'Bamboo Spice Rack Organizer, 3 Tier', dept: 'kitchen', category: 'storage', brand: 'Neatly', price: 2490, oldPrice: null, rating: 4.5, reviews: 67, badge: null, image: U('1580116270858-8a0d62b15426'), gallery: [U('1757802261964-a8e03ed98981'), U('1741521311950-fe32245b1e5d'), U('1771128264855-1c032332cbc8')],
    highlights: ['Fits 18 spice jars', 'Natural bamboo', 'Countertop or cabinet'], description: 'A tidy home for all your masalas and spices.', specs: { Material: 'Bamboo', Tiers: '3' } },

  /* ================= BABY ================= */
  { id: 25, slug: 'organic-cotton-baby-rompers', title: 'Organic Cotton Baby Rompers, Pack of 3', dept: 'baby', category: 'baby-clothing', brand: 'Littlebud', price: 2690, oldPrice: 3290, rating: 4.8, reviews: 288, badge: 'Best Seller', image: U('1622290319146-7b63df48a635'), gallery: [U('1766918780914-5df4a5a98c44'), U('1768693602418-260d828b878d'), U('1766918780916-228d10b071be')],
    highlights: ['100% organic cotton', 'Easy snap buttons', '0 – 24 months'], description: 'Super soft, breathable rompers that are gentle on baby skin.', specs: { Fabric: 'Organic cotton', Sizes: '0 – 24 months', Pieces: '3' } },
  { id: 26, slug: 'baby-knit-cardigan', title: 'Baby Knit Cardigan & Cap Set', dept: 'baby', category: 'baby-clothing', brand: 'Littlebud', price: 1990, oldPrice: null, rating: 4.7, reviews: 93, badge: 'New', image: U('1546015720-b8b30df5aa27'), gallery: [U('1766918780917-dae0160c3442'), U('1766918780914-e19d9de76d85')],
    highlights: ['Soft acrylic-cotton knit', 'Matching cap', '3 – 18 months'], description: 'A cosy knit set for chilly mornings and family photos.', specs: { Fabric: 'Knit blend', Sizes: '3 – 18 months' } },
  { id: 27, slug: 'wooden-stacking-toys', title: 'Wooden Rainbow Stacking Toy', dept: 'baby', category: 'toys', brand: 'Playwise', price: 2290, oldPrice: 2790, rating: 4.9, reviews: 176, badge: 'Trending', image: U('1774464593838-85b320eb7453'), gallery: [U('1777351396220-9a3801de44df'), U('1769072385024-c962e061c523'), U('1568828668638-b1b4014d91a2')],
    highlights: ['Non-toxic paints', 'Builds motor skills', 'Ages 1+'], description: 'A beautiful Montessori-style toy that grows with your child.', specs: { Material: 'Wood', Age: '12 months +' } },
  { id: 28, slug: 'plush-teddy-bear', title: 'Soft Plush Teddy Bear 16 inch', dept: 'baby', category: 'toys', brand: 'Playwise', price: 1790, oldPrice: null, rating: 4.8, reviews: 240, badge: null, image: U('1602734846297-9299fc2d4703'), gallery: [U('1556012018-50c5c0da73bf'), U('1530325553241-4f6e7690cf36'), U('1562040506-a9b32cb51b94')],
    highlights: ['Ultra-soft fabric', 'Safety-stitched eyes', 'Machine washable'], description: 'A cuddly best friend for naps and playtime.', specs: { Height: '16 inch', Age: '0 +' } },
  { id: 29, slug: 'anti-colic-feeding-bottles', title: 'Anti-Colic Feeding Bottles, Pack of 3', dept: 'baby', category: 'feeding', brand: 'Nurture', price: 3290, oldPrice: 3990, rating: 4.7, reviews: 198, badge: 'Sale', image: U('1623707430616-d9f956bcac2b'), gallery: [U('1635258559918-ed56f88004de'), U('1584367368243-c0c59fd4a1f9')],
    highlights: ['BPA-free', 'Anti-colic vent', 'Slow-flow nipples'], description: 'Comfortable feeding with less air, less fuss.', specs: { Capacity: '260 ml', Pieces: '3' } },
  { id: 30, slug: 'silicone-baby-feeding-set', title: 'Silicone Baby Feeding Set, 5 Pieces', dept: 'baby', category: 'feeding', brand: 'Nurture', price: 2490, oldPrice: null, rating: 4.6, reviews: 84, badge: "Editor's Pick", image: U('1529567054786-fc5235fdd39e'), gallery: [U('1720649069271-0b9ee98d3b28')],
    highlights: ['Suction plate & bowl', 'Soft spoon & cup', 'Food-grade silicone'], description: 'Mess-free weaning set in soft, calming colours.', specs: { Material: 'Silicone', Pieces: '5' } },
  { id: 31, slug: 'lightweight-baby-stroller', title: 'Lightweight Foldable Baby Stroller', dept: 'baby', category: 'nursery', brand: 'Roamy', price: 24900, oldPrice: 29900, rating: 4.7, reviews: 132, badge: 'Best Seller', image: U('1559135141-2bea6465fccf'), gallery: [U('1528121108018-743eef2e4a7a'), U('1714392512700-4cab9e51710b'), U('1773063082298-91b61b59bc99')],
    highlights: ['One-hand fold', 'Reclining seat', 'Large storage basket'], description: 'A compact stroller that is easy to fold and take anywhere.', specs: { Weight: '6.5 kg', Age: '0 – 3 years' } },
  { id: 32, slug: 'baby-swaddle-blankets', title: 'Muslin Swaddle Blankets, Pack of 4', dept: 'baby', category: 'nursery', brand: 'Littlebud', price: 2990, oldPrice: null, rating: 4.8, reviews: 156, badge: null, image: U('1522771930-78848d9293e8'), gallery: [U('1542901689-8917f44e3541'), U('1505043203398-7e4c111acbfa'), U('1543346242-2b8e41fb91ca')],
    highlights: ['Breathable muslin', 'Large 47 x 47 inch', 'Gets softer every wash'], description: 'Lightweight swaddles for wrapping, nursing and naps.', specs: { Fabric: 'Cotton muslin', Pieces: '4' } },

  /* ================= BEAUTY ================= */
  { id: 33, slug: 'vitamin-c-glow-serum', title: 'Vitamin C Glow Serum 30 ml', dept: 'beauty', category: 'skincare', brand: 'Glowly', price: 2490, oldPrice: 2990, rating: 4.7, reviews: 412, badge: 'Best Seller', image: U('1620916297397-a4a5402a3c6c'), gallery: [U('1764694187667-f28a05a52c0e'), U('1781344116880-029945a42b75'), U('1608571423902-eed4a5ad8108')],
    highlights: ['15% vitamin C', 'Brightens & evens tone', 'For all skin types'], description: 'A lightweight serum for brighter, glowing skin.', specs: { Size: '30 ml', 'Skin type': 'All' } },
  { id: 34, slug: 'hydrating-face-moisturizer', title: 'Hydrating Face Moisturizer with Hyaluronic Acid', dept: 'beauty', category: 'skincare', brand: 'Glowly', price: 1990, oldPrice: null, rating: 4.6, reviews: 198, badge: 'Trending', image: U('1763503834047-ac85c4105c0b'), gallery: [U('1608068811588-3a67006b7489'), U('1619451427882-6aaaded0cc61'), U('1552046122-03184de85e08')],
    highlights: ['72-hour hydration', 'Non-greasy gel cream', 'Fragrance free'], description: 'A daily moisturiser that keeps skin plump and fresh.', specs: { Size: '50 ml', 'Skin type': 'All' } },
  { id: 35, slug: 'matte-lipstick-set', title: 'Velvet Matte Lipstick Set of 4', dept: 'beauty', category: 'makeup', brand: 'Hue', price: 2790, oldPrice: 3490, rating: 4.6, reviews: 265, badge: 'Sale', image: U('1773372238338-f26460145162'), gallery: [U('1631214499500-2e34edcaccfe'), U('1773372238316-5f080152bcf1'), U('1586495777744-4413f21062fa')],
    highlights: ['Four nude to berry shades', 'Long-lasting, non-drying', 'Vitamin E enriched'], description: 'Rich matte colour that stays comfortable all day.', specs: { Pieces: '4', Finish: 'Matte' } },
  { id: 36, slug: 'eyeshadow-palette-nudes', title: 'Nude Eyeshadow Palette, 12 Shades', dept: 'beauty', category: 'makeup', brand: 'Hue', price: 3290, oldPrice: null, rating: 4.7, reviews: 143, badge: 'New', image: U('1768983224486-b4dcd179b4a5'), gallery: [U('1583931537180-7d26921260e4'), U('1548954638-082b560e0a66'), U('1533562389935-457b1ae48a39')],
    highlights: ['Matte & shimmer shades', 'Highly blendable', 'Built-in mirror'], description: 'Everyday to glam looks in one palette.', specs: { Shades: '12' } },
  { id: 37, slug: 'oud-eau-de-parfum', title: 'Oud & Amber Eau de Parfum 100 ml', dept: 'beauty', category: 'fragrance', brand: 'Musk House', price: 8990, oldPrice: 10500, rating: 4.8, reviews: 221, badge: "Editor's Pick", image: U('1594035910387-fea47794261f'), gallery: [U('1458538977777-0549b2370168'), U('1588514912908-8f5891714f8d')],
    highlights: ['Long-lasting 8+ hours', 'Warm oud & amber notes', 'Unisex'], description: 'A rich, elegant fragrance for evenings and special occasions.', specs: { Size: '100 ml', Type: 'Eau de Parfum' } },
  { id: 38, slug: 'floral-body-mist', title: 'Floral Body Mist 250 ml', dept: 'beauty', category: 'fragrance', brand: 'Musk House', price: 1690, oldPrice: null, rating: 4.5, reviews: 97, badge: null, image: U('1622618991746-fe6004db3a47'), gallery: [U('1590736704728-f4730bb30770'), U('1665763630810-e6251bdd392d')],
    highlights: ['Fresh rose & jasmine', 'Light everyday scent', 'Alcohol-free formula'], description: 'A refreshing mist for a soft floral scent all day.', specs: { Size: '250 ml' } },
  { id: 39, slug: 'ionic-hair-dryer', title: 'Ionic Hair Dryer 2200W', dept: 'beauty', category: 'haircare', brand: 'Silkpro', price: 6490, oldPrice: 7990, rating: 4.6, reviews: 187, badge: 'Best Seller', image: U('1522338140262-f46f5913618a'), gallery: [U('1522336284037-91f7da073525'), U('1727364438136-6edc10ef0a52'), U('1580618672591-eb180b1a973f')],
    highlights: ['Ionic frizz control', '3 heat, 2 speed settings', 'Concentrator nozzle'], description: 'Fast drying with smooth, shiny results.', specs: { Power: '2200 W', Warranty: '1 year' } },
  { id: 40, slug: 'argan-oil-hair-serum', title: 'Argan Oil Hair Serum 100 ml', dept: 'beauty', category: 'haircare', brand: 'Silkpro', price: 1490, oldPrice: null, rating: 4.7, reviews: 260, badge: 'Trending', image: U('1608571423539-e951b9b3871e'), gallery: [U('1515377905703-c4788e51af15'), U('1747398690600-ffe8ecda9df1'), U('1556229165-8aa0ceaa93a7')],
    highlights: ['Pure argan oil', 'Tames frizz & split ends', 'Heat protection'], description: 'Silky, nourished hair in just a few drops.', specs: { Size: '100 ml' } },
];

/* ---------------- BLOG / GUIDES ---------------- */
const posts = [
  { slug: 'cozy-living-room-on-a-budget', title: 'How to Style a Cozy Living Room on a Budget', excerpt: 'Warm textures, soft lighting and a few smart buys that transform a plain room in one weekend.', date: 'Dec 2, 2026', read: '6 min', tag: 'Home Decor', image: U('1616047006789-b7af5afb8c20', 1400, 800), products: [1, 3, 5, 7],
    body: [['p', 'You do not need a big budget to make your living room feel warm and inviting. Start with texture and light.'], ['h2', 'Layer soft textures'], ['p', 'Boucle cushions and a chunky knit throw instantly make a sofa look cosier.'], ['h2', 'Swap harsh lighting'], ['p', 'A rattan table lamp creates a warm, relaxed glow in the evening.']] },
  { slug: 'winter-wardrobe-essentials', title: '8 Winter Wardrobe Essentials for Him & Her', excerpt: 'Timeless pieces that mix and match all season long.', date: 'Nov 28, 2026', read: '5 min', tag: 'Fashion', image: U('1489987707025-afc232f7ea0f', 1400, 800), products: [12, 13, 15, 16],
    body: [['p', 'A great wardrobe is built on versatile basics you actually wear.'], ['h2', 'Start with outerwear'], ['p', 'A washed denim jacket works with almost everything.'], ['h2', 'Finish with accessories'], ['p', 'A structured tote and a minimal watch make any outfit look put-together.']] },
  { slug: 'new-mom-baby-checklist', title: 'The New Mom Checklist: Baby Essentials You Really Need', excerpt: 'From swaddles to feeding sets, the must-haves for the first year.', date: 'Nov 20, 2026', read: '7 min', tag: 'Baby', image: U('1586102728466-46b99b3bc411', 1400, 800), products: [25, 29, 31, 32],
    body: [['p', 'Preparing for a new baby can feel overwhelming. Here is what truly matters.'], ['h2', 'Clothing & sleep'], ['p', 'Soft organic rompers and breathable muslin swaddles are everyday heroes.'], ['h2', 'Feeding & outings'], ['p', 'Anti-colic bottles and a lightweight stroller make daily life easier.']] },
  { slug: 'simple-skincare-routine', title: 'A Simple 3-Step Skincare Routine for Glowing Skin', excerpt: 'Serum, moisturiser, sunscreen: a routine that actually fits your day.', date: 'Nov 12, 2026', read: '4 min', tag: 'Beauty', image: U('1573461160327-b450ce3d8e7f', 1400, 800), products: [33, 34, 35, 40],
    body: [['p', 'Great skin does not need ten steps. Consistency matters more than quantity.'], ['h2', 'Morning: vitamin C'], ['p', 'A vitamin C serum brightens and protects through the day.'], ['h2', 'Always moisturise'], ['p', 'A hydrating gel cream keeps your skin barrier healthy.']] },
];
