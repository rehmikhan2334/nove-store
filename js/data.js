/* =========================================================
   ZimoStore — STORE DATA (sirf yeh file edit karein)
   ---------------------------------------------------------
   • CONFIG me store ka naam, currency, WhatsApp number likhein
   • Har product ka "image" apni photo ke URL se badal dein
     (abhi demo photos LoremFlickr se aa rahi hain)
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

/* Demo photo helper — apni photo ka URL do to iski zaroorat nahi */
const photo = (keywords, lock, w = 700, h = 700) => `https://loremflickr.com/${w}/${h}/${keywords}?lock=${lock}`;

const departments = [
  { id: 'home-decor', name: 'Home Decor', short: 'Home', blurb: 'Vases, lamps, cushions & wall art', image: photo('livingroom,interior', 11, 900, 1100), accent: '#D9734E' },
  { id: 'fashion', name: 'Fashion', short: 'Fashion', blurb: 'Clothing, shoes, bags & watches', image: photo('fashion,model', 21, 900, 1100), accent: '#2A4D5C' },
  { id: 'kitchen', name: 'Kitchen', short: 'Kitchen', blurb: 'Cookware, dinnerware & appliances', image: photo('kitchen', 31, 900, 1100), accent: '#6F8A6C' },
  { id: 'baby', name: 'Baby', short: 'Baby', blurb: 'Clothing, toys, feeding & nursery', image: photo('baby', 41, 900, 1100), accent: '#C9A24A' },
  { id: 'beauty', name: 'Beauty', short: 'Beauty', blurb: 'Skincare, makeup, fragrance & hair', image: photo('cosmetics,makeup', 51, 900, 1100), accent: '#B5546B' },
];

const categories = [
  { id: 'vases', dept: 'home-decor', name: 'Vases & Planters', kw: 'vase' },
  { id: 'lighting', dept: 'home-decor', name: 'Lamps & Lighting', kw: 'lamp' },
  { id: 'cushions', dept: 'home-decor', name: 'Cushions & Throws', kw: 'cushion' },
  { id: 'wall-art', dept: 'home-decor', name: 'Wall Art & Mirrors', kw: 'mirror' },

  { id: 'women', dept: 'fashion', name: 'Women Clothing', kw: 'dress' },
  { id: 'men', dept: 'fashion', name: 'Men Clothing', kw: 'shirt' },
  { id: 'shoes', dept: 'fashion', name: 'Shoes', kw: 'sneakers' },
  { id: 'bags-watches', dept: 'fashion', name: 'Bags & Watches', kw: 'handbag' },

  { id: 'cookware', dept: 'kitchen', name: 'Cookware', kw: 'cookware' },
  { id: 'dinnerware', dept: 'kitchen', name: 'Dinnerware & Mugs', kw: 'mug' },
  { id: 'appliances', dept: 'kitchen', name: 'Small Appliances', kw: 'blender' },
  { id: 'storage', dept: 'kitchen', name: 'Storage & Organizers', kw: 'jars' },

  { id: 'baby-clothing', dept: 'baby', name: 'Baby Clothing', kw: 'babyclothes' },
  { id: 'toys', dept: 'baby', name: 'Toys & Play', kw: 'toys' },
  { id: 'feeding', dept: 'baby', name: 'Feeding', kw: 'babybottle' },
  { id: 'nursery', dept: 'baby', name: 'Nursery & Gear', kw: 'stroller' },

  { id: 'skincare', dept: 'beauty', name: 'Skincare', kw: 'skincare' },
  { id: 'makeup', dept: 'beauty', name: 'Makeup', kw: 'lipstick' },
  { id: 'fragrance', dept: 'beauty', name: 'Fragrance', kw: 'perfume' },
  { id: 'haircare', dept: 'beauty', name: 'Hair Care & Tools', kw: 'hairbrush' },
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
    image: 'https://...jpg',            // main photo
    gallery: ['https://...', 'https://...'],   // optional extra photos
    buyUrl: '',                         // partner link (optional)
    highlights: ['Point 1', 'Point 2', 'Point 3'],
    description: 'Short description',
    specs: { Material: 'Cotton', Size: 'S, M, L' },
  },
*/

const products = [
  /* ================= HOME DECOR ================= */
  { id: 1, slug: 'ceramic-bud-vase-set', title: 'Matte Ceramic Bud Vase Set of 3', dept: 'home-decor', category: 'vases', brand: 'Clay & Co', price: 2490, oldPrice: 3200, rating: 4.7, reviews: 214, badge: 'Best Seller', image: photo('vase,ceramic', 101),
    highlights: ['Three sculptural shapes', 'Speckled matte glaze', 'Watertight for fresh flowers'], description: 'Small sculptural vases that look beautiful on a shelf, empty or with a single stem.', specs: { Material: 'Stoneware', Height: '4 – 7 inch', Pieces: '3' } },
  { id: 2, slug: 'large-terracotta-floor-vase', title: 'Large Terracotta Floor Vase with Pampas', dept: 'home-decor', category: 'vases', brand: 'Clay & Co', price: 5990, oldPrice: null, rating: 4.6, reviews: 98, badge: "Editor's Pick", image: photo('pampas,vase', 102),
    highlights: ['Statement 20 inch height', 'Dried pampas included', 'Hand-finished texture'], description: 'A rustic terracotta vessel that fills an empty corner with warmth.', specs: { Material: 'Terracotta', Height: '20 inch' } },
  { id: 3, slug: 'rattan-table-lamp', title: 'Rattan Table Lamp with Ceramic Base', dept: 'home-decor', category: 'lighting', brand: 'Lumora', price: 7490, oldPrice: 8990, rating: 4.8, reviews: 176, badge: 'Sale', image: photo('lamp,rattan', 103),
    highlights: ['Hand-woven rattan shade', 'Glazed ceramic base', 'E27 holder, warm light'], description: 'A woven shade that casts a soft patterned glow for cosy evenings.', specs: { Material: 'Rattan, ceramic', Height: '18 inch', Bulb: 'Not included' } },
  { id: 4, slug: 'modern-arc-floor-lamp', title: 'Modern Arc Floor Lamp, Gold Finish', dept: 'home-decor', category: 'lighting', brand: 'Lumora', price: 18500, oldPrice: null, rating: 4.5, reviews: 54, badge: null, image: photo('floorlamp', 104),
    highlights: ['74 inch brushed-gold arc', 'Heavy marble base', 'Foot switch with dimmer'], description: 'An architectural arc lamp that reaches over the sofa for perfect reading light.', specs: { Material: 'Steel, marble', Height: '74 inch' } },
  { id: 5, slug: 'boucle-cushion-covers', title: 'Boucle Cushion Covers 18x18, Set of 2', dept: 'home-decor', category: 'cushions', brand: 'Softnest', price: 1890, oldPrice: 2400, rating: 4.7, reviews: 320, badge: 'Trending', image: photo('cushion,sofa', 105),
    highlights: ['Cosy teddy texture', 'Hidden zipper', 'Fillers sold separately'], description: 'Soft boucle covers that make a plain sofa look designer.', specs: { Material: 'Polyester boucle', Size: '18 x 18 inch', Pieces: '2' } },
  { id: 6, slug: 'chunky-knit-throw', title: 'Chunky Knit Throw Blanket', dept: 'home-decor', category: 'cushions', brand: 'Softnest', price: 6490, oldPrice: null, rating: 4.8, reviews: 142, badge: null, image: photo('blanket,knit', 106),
    highlights: ['Hand-knit chenille', 'Super soft, no shedding', '50 x 60 inch'], description: 'A squishy chunky knit throw you will never want to leave.', specs: { Material: 'Chenille', Size: '50 x 60 inch' } },
  { id: 7, slug: 'arched-gold-wall-mirror', title: 'Arched Wall Mirror, Gold Metal Frame', dept: 'home-decor', category: 'wall-art', brand: 'Reflect', price: 12900, oldPrice: 14900, rating: 4.9, reviews: 88, badge: 'Best Seller', image: photo('mirror,interior', 107),
    highlights: ['24 x 36 inch arch', 'Hang or lean', 'Shatter-resistant backing'], description: 'Bounces light and makes small rooms feel bigger instantly.', specs: { Material: 'Metal, HD glass', Size: '24 x 36 inch' } },
  { id: 8, slug: 'abstract-canvas-art-set', title: 'Abstract Canvas Wall Art, Set of 3', dept: 'home-decor', category: 'wall-art', brand: 'Artisto', price: 8900, oldPrice: null, rating: 4.6, reviews: 61, badge: 'New', image: photo('painting,wall', 108),
    highlights: ['Framed & ready to hang', 'Warm earthy tones', '12 x 16 inch each'], description: 'A sun-washed trio of modern abstract prints for above the sofa or bed.', specs: { Material: 'Canvas, pine frame', Pieces: '3' } },

  /* ================= FASHION ================= */
  { id: 9, slug: 'floral-summer-maxi-dress', title: 'Floral Summer Maxi Dress', dept: 'fashion', category: 'women', brand: 'Bloom', price: 4590, oldPrice: 5990, rating: 4.6, reviews: 233, badge: 'Sale', image: photo('dress,floral', 201),
    highlights: ['Breathable cotton blend', 'Adjustable waist tie', 'Sizes XS – XL'], description: 'A flowy floral maxi made for warm days and easy styling.', specs: { Fabric: 'Cotton blend', Sizes: 'XS, S, M, L, XL', Care: 'Machine wash' } },
  { id: 10, slug: 'women-linen-co-ord-set', title: 'Women Linen Co-ord Set, Beige', dept: 'fashion', category: 'women', brand: 'Bloom', price: 6990, oldPrice: null, rating: 4.7, reviews: 87, badge: 'New', image: photo('woman,linen', 202),
    highlights: ['Relaxed linen shirt & trousers', 'Lightweight and airy', 'Sizes S – XL'], description: 'Effortless two-piece set for brunch, travel or the office.', specs: { Fabric: 'Linen blend', Pieces: '2' } },
  { id: 11, slug: 'men-oxford-cotton-shirt', title: 'Men Classic Oxford Cotton Shirt', dept: 'fashion', category: 'men', brand: 'Northline', price: 3290, oldPrice: 3990, rating: 4.5, reviews: 310, badge: 'Best Seller', image: photo('shirt,men', 203),
    highlights: ['100% cotton oxford', 'Regular fit', 'Sizes S – XXL'], description: 'A wardrobe essential that works from office to weekend.', specs: { Fabric: 'Cotton', Fit: 'Regular' } },
  { id: 12, slug: 'men-denim-jacket', title: 'Men Washed Denim Jacket', dept: 'fashion', category: 'men', brand: 'Northline', price: 7990, oldPrice: null, rating: 4.6, reviews: 120, badge: 'Trending', image: photo('denim,jacket', 204),
    highlights: ['Classic trucker cut', 'Soft washed denim', 'Sizes S – XXL'], description: 'A timeless denim jacket that only gets better with wear.', specs: { Fabric: 'Denim', Fit: 'Regular' } },
  { id: 13, slug: 'white-leather-sneakers', title: 'Classic White Leather Sneakers', dept: 'fashion', category: 'shoes', brand: 'Stride', price: 8490, oldPrice: 9990, rating: 4.8, reviews: 402, badge: 'Best Seller', image: photo('sneakers,white', 205),
    highlights: ['Genuine leather upper', 'Cushioned insole', 'Sizes 38 – 45'], description: 'Clean minimal sneakers that go with absolutely everything.', specs: { Upper: 'Leather', Sole: 'Rubber', Sizes: '38 – 45' } },
  { id: 14, slug: 'women-block-heel-sandals', title: 'Women Block Heel Sandals', dept: 'fashion', category: 'shoes', brand: 'Stride', price: 3990, oldPrice: null, rating: 4.4, reviews: 76, badge: null, image: photo('sandals,heels', 206),
    highlights: ['Comfortable 2 inch block heel', 'Padded footbed', 'Sizes 36 – 41'], description: 'Comfortable everyday heels for long days and evenings out.', specs: { Heel: '2 inch', Sizes: '36 – 41' } },
  { id: 15, slug: 'leather-tote-handbag', title: 'Structured Leather Tote Handbag', dept: 'fashion', category: 'bags-watches', brand: 'Carryall', price: 9990, oldPrice: 12500, rating: 4.7, reviews: 158, badge: 'Sale', image: photo('handbag,leather', 207),
    highlights: ['Fits a 13 inch laptop', 'Zip inner pocket', 'Vegan leather'], description: 'A roomy, structured tote that takes you from work to weekend.', specs: { Material: 'Vegan leather', Size: '14 x 11 inch' } },
  { id: 16, slug: 'minimal-leather-strap-watch', title: 'Minimal Analog Watch, Leather Strap', dept: 'fashion', category: 'bags-watches', brand: 'Tempo', price: 11500, oldPrice: null, rating: 4.8, reviews: 211, badge: "Editor's Pick", image: photo('wristwatch', 208),
    highlights: ['Japanese quartz movement', 'Genuine leather strap', '3 ATM water resistant'], description: 'A refined minimal watch that elevates any outfit.', specs: { Movement: 'Quartz', Case: '40 mm', Strap: 'Leather' } },

  /* ================= KITCHEN ================= */
  { id: 17, slug: 'non-stick-cookware-set', title: 'Non-Stick Cookware Set, 7 Pieces', dept: 'kitchen', category: 'cookware', brand: 'ChefLine', price: 14990, oldPrice: 18990, rating: 4.7, reviews: 265, badge: 'Best Seller', image: photo('cookware,pan', 301),
    highlights: ['PFOA-free granite coating', 'Works on gas & induction', 'Glass lids included'], description: 'Everything you need to cook every day, with easy-clean coating.', specs: { Pieces: '7', Material: 'Aluminium, granite coat', Induction: 'Yes' } },
  { id: 18, slug: 'cast-iron-skillet', title: 'Pre-Seasoned Cast Iron Skillet 10 inch', dept: 'kitchen', category: 'cookware', brand: 'ChefLine', price: 4490, oldPrice: null, rating: 4.8, reviews: 189, badge: 'Trending', image: photo('skillet,castiron', 302),
    highlights: ['Ready to use, pre-seasoned', 'Oven safe', 'Lasts a lifetime'], description: 'A heavy-duty skillet for perfect searing, frying and baking.', specs: { Size: '10 inch', Material: 'Cast iron' } },
  { id: 19, slug: 'stoneware-dinner-set', title: 'Stoneware Dinner Set for 4, 16 Pieces', dept: 'kitchen', category: 'dinnerware', brand: 'Tablewise', price: 11900, oldPrice: 13900, rating: 4.6, reviews: 98, badge: 'Sale', image: photo('plates,dinnerware', 303),
    highlights: ['Plates, bowls & mugs', 'Microwave & dishwasher safe', 'Reactive speckled glaze'], description: 'A handcrafted-look dinner set that makes every meal feel special.', specs: { Pieces: '16', Material: 'Stoneware' } },
  { id: 20, slug: 'handmade-coffee-mugs', title: 'Handmade Ceramic Coffee Mugs, Set of 4', dept: 'kitchen', category: 'dinnerware', brand: 'Tablewise', price: 2990, oldPrice: null, rating: 4.7, reviews: 144, badge: 'New', image: photo('mug,coffee', 304),
    highlights: ['350 ml each', 'Four earthy colours', 'Microwave safe'], description: 'Cosy handmade-style mugs for your morning chai or coffee.', specs: { Capacity: '350 ml', Pieces: '4' } },
  { id: 21, slug: 'high-speed-blender', title: 'High-Speed Blender 1200W', dept: 'kitchen', category: 'appliances', brand: 'Voltix', price: 16900, oldPrice: 19900, rating: 4.6, reviews: 176, badge: 'Best Seller', image: photo('blender,smoothie', 305),
    highlights: ['1200W powerful motor', '1.5 L BPA-free jar', '5 speeds + pulse'], description: 'Smoothies, shakes, chutneys and soups in seconds.', specs: { Power: '1200 W', Jar: '1.5 L', Warranty: '1 year' } },
  { id: 22, slug: 'digital-air-fryer', title: 'Digital Air Fryer 5.5 L', dept: 'kitchen', category: 'appliances', brand: 'Voltix', price: 21500, oldPrice: null, rating: 4.8, reviews: 320, badge: "Editor's Pick", image: photo('airfryer,kitchen', 306),
    highlights: ['Up to 85% less oil', '8 cooking presets', 'Non-stick basket'], description: 'Crispy fries, wings and snacks with a fraction of the oil.', specs: { Capacity: '5.5 L', Power: '1700 W', Warranty: '1 year' } },
  { id: 23, slug: 'glass-storage-jars', title: 'Glass Storage Jars with Bamboo Lids, Set of 6', dept: 'kitchen', category: 'storage', brand: 'Neatly', price: 3490, oldPrice: 4290, rating: 4.7, reviews: 211, badge: 'Sale', image: photo('jars,pantry', 307),
    highlights: ['Airtight bamboo lids', 'Food-safe borosilicate glass', 'Labels included'], description: 'Keep your pantry fresh, organised and beautiful.', specs: { Pieces: '6', Capacity: '800 ml each' } },
  { id: 24, slug: 'bamboo-spice-rack', title: 'Bamboo Spice Rack Organizer, 3 Tier', dept: 'kitchen', category: 'storage', brand: 'Neatly', price: 2490, oldPrice: null, rating: 4.5, reviews: 67, badge: null, image: photo('spices,kitchen', 308),
    highlights: ['Fits 18 spice jars', 'Natural bamboo', 'Countertop or cabinet'], description: 'A tidy home for all your masalas and spices.', specs: { Material: 'Bamboo', Tiers: '3' } },

  /* ================= BABY ================= */
  { id: 25, slug: 'organic-cotton-baby-rompers', title: 'Organic Cotton Baby Rompers, Pack of 3', dept: 'baby', category: 'baby-clothing', brand: 'Littlebud', price: 2690, oldPrice: 3290, rating: 4.8, reviews: 288, badge: 'Best Seller', image: photo('baby,clothes', 401),
    highlights: ['100% organic cotton', 'Easy snap buttons', '0 – 24 months'], description: 'Super soft, breathable rompers that are gentle on baby skin.', specs: { Fabric: 'Organic cotton', Sizes: '0 – 24 months', Pieces: '3' } },
  { id: 26, slug: 'baby-knit-cardigan', title: 'Baby Knit Cardigan & Cap Set', dept: 'baby', category: 'baby-clothing', brand: 'Littlebud', price: 1990, oldPrice: null, rating: 4.7, reviews: 93, badge: 'New', image: photo('baby,knit', 402),
    highlights: ['Soft acrylic-cotton knit', 'Matching cap', '3 – 18 months'], description: 'A cosy knit set for chilly mornings and family photos.', specs: { Fabric: 'Knit blend', Sizes: '3 – 18 months' } },
  { id: 27, slug: 'wooden-stacking-toys', title: 'Wooden Rainbow Stacking Toy', dept: 'baby', category: 'toys', brand: 'Playwise', price: 2290, oldPrice: 2790, rating: 4.9, reviews: 176, badge: 'Trending', image: photo('wooden,toys', 403),
    highlights: ['Non-toxic paints', 'Builds motor skills', 'Ages 1+'], description: 'A beautiful Montessori-style toy that grows with your child.', specs: { Material: 'Wood', Age: '12 months +' } },
  { id: 28, slug: 'plush-teddy-bear', title: 'Soft Plush Teddy Bear 16 inch', dept: 'baby', category: 'toys', brand: 'Playwise', price: 1790, oldPrice: null, rating: 4.8, reviews: 240, badge: null, image: photo('teddybear', 404),
    highlights: ['Ultra-soft fabric', 'Safety-stitched eyes', 'Machine washable'], description: 'A cuddly best friend for naps and playtime.', specs: { Height: '16 inch', Age: '0 +' } },
  { id: 29, slug: 'anti-colic-feeding-bottles', title: 'Anti-Colic Feeding Bottles, Pack of 3', dept: 'baby', category: 'feeding', brand: 'Nurture', price: 3290, oldPrice: 3990, rating: 4.7, reviews: 198, badge: 'Sale', image: photo('babybottle', 405),
    highlights: ['BPA-free', 'Anti-colic vent', 'Slow-flow nipples'], description: 'Comfortable feeding with less air, less fuss.', specs: { Capacity: '260 ml', Pieces: '3' } },
  { id: 30, slug: 'silicone-baby-feeding-set', title: 'Silicone Baby Feeding Set, 5 Pieces', dept: 'baby', category: 'feeding', brand: 'Nurture', price: 2490, oldPrice: null, rating: 4.6, reviews: 84, badge: "Editor's Pick", image: photo('baby,food', 406),
    highlights: ['Suction plate & bowl', 'Soft spoon & cup', 'Food-grade silicone'], description: 'Mess-free weaning set in soft, calming colours.', specs: { Material: 'Silicone', Pieces: '5' } },
  { id: 31, slug: 'lightweight-baby-stroller', title: 'Lightweight Foldable Baby Stroller', dept: 'baby', category: 'nursery', brand: 'Roamy', price: 24900, oldPrice: 29900, rating: 4.7, reviews: 132, badge: 'Best Seller', image: photo('stroller,baby', 407),
    highlights: ['One-hand fold', 'Reclining seat', 'Large storage basket'], description: 'A compact stroller that is easy to fold and take anywhere.', specs: { Weight: '6.5 kg', Age: '0 – 3 years' } },
  { id: 32, slug: 'baby-swaddle-blankets', title: 'Muslin Swaddle Blankets, Pack of 4', dept: 'baby', category: 'nursery', brand: 'Littlebud', price: 2990, oldPrice: null, rating: 4.8, reviews: 156, badge: null, image: photo('baby,blanket', 408),
    highlights: ['Breathable muslin', 'Large 47 x 47 inch', 'Gets softer every wash'], description: 'Lightweight swaddles for wrapping, nursing and naps.', specs: { Fabric: 'Cotton muslin', Pieces: '4' } },

  /* ================= BEAUTY ================= */
  { id: 33, slug: 'vitamin-c-glow-serum', title: 'Vitamin C Glow Serum 30 ml', dept: 'beauty', category: 'skincare', brand: 'Glowly', price: 2490, oldPrice: 2990, rating: 4.7, reviews: 412, badge: 'Best Seller', image: photo('serum,skincare', 501),
    highlights: ['15% vitamin C', 'Brightens & evens tone', 'For all skin types'], description: 'A lightweight serum for brighter, glowing skin.', specs: { Size: '30 ml', 'Skin type': 'All' } },
  { id: 34, slug: 'hydrating-face-moisturizer', title: 'Hydrating Face Moisturizer with Hyaluronic Acid', dept: 'beauty', category: 'skincare', brand: 'Glowly', price: 1990, oldPrice: null, rating: 4.6, reviews: 198, badge: 'Trending', image: photo('cream,skincare', 502),
    highlights: ['72-hour hydration', 'Non-greasy gel cream', 'Fragrance free'], description: 'A daily moisturiser that keeps skin plump and fresh.', specs: { Size: '50 ml', 'Skin type': 'All' } },
  { id: 35, slug: 'matte-lipstick-set', title: 'Velvet Matte Lipstick Set of 4', dept: 'beauty', category: 'makeup', brand: 'Hue', price: 2790, oldPrice: 3490, rating: 4.6, reviews: 265, badge: 'Sale', image: photo('lipstick', 503),
    highlights: ['Four nude to berry shades', 'Long-lasting, non-drying', 'Vitamin E enriched'], description: 'Rich matte colour that stays comfortable all day.', specs: { Pieces: '4', Finish: 'Matte' } },
  { id: 36, slug: 'eyeshadow-palette-nudes', title: 'Nude Eyeshadow Palette, 12 Shades', dept: 'beauty', category: 'makeup', brand: 'Hue', price: 3290, oldPrice: null, rating: 4.7, reviews: 143, badge: 'New', image: photo('eyeshadow,palette', 504),
    highlights: ['Matte & shimmer shades', 'Highly blendable', 'Built-in mirror'], description: 'Everyday to glam looks in one palette.', specs: { Shades: '12' } },
  { id: 37, slug: 'oud-eau-de-parfum', title: 'Oud & Amber Eau de Parfum 100 ml', dept: 'beauty', category: 'fragrance', brand: 'Musk House', price: 8990, oldPrice: 10500, rating: 4.8, reviews: 221, badge: "Editor's Pick", image: photo('perfume,bottle', 505),
    highlights: ['Long-lasting 8+ hours', 'Warm oud & amber notes', 'Unisex'], description: 'A rich, elegant fragrance for evenings and special occasions.', specs: { Size: '100 ml', Type: 'Eau de Parfum' } },
  { id: 38, slug: 'floral-body-mist', title: 'Floral Body Mist 250 ml', dept: 'beauty', category: 'fragrance', brand: 'Musk House', price: 1690, oldPrice: null, rating: 4.5, reviews: 97, badge: null, image: photo('perfume,flowers', 506),
    highlights: ['Fresh rose & jasmine', 'Light everyday scent', 'Alcohol-free formula'], description: 'A refreshing mist for a soft floral scent all day.', specs: { Size: '250 ml' } },
  { id: 39, slug: 'ionic-hair-dryer', title: 'Ionic Hair Dryer 2200W', dept: 'beauty', category: 'haircare', brand: 'Silkpro', price: 6490, oldPrice: 7990, rating: 4.6, reviews: 187, badge: 'Best Seller', image: photo('hairdryer', 507),
    highlights: ['Ionic frizz control', '3 heat, 2 speed settings', 'Concentrator nozzle'], description: 'Fast drying with smooth, shiny results.', specs: { Power: '2200 W', Warranty: '1 year' } },
  { id: 40, slug: 'argan-oil-hair-serum', title: 'Argan Oil Hair Serum 100 ml', dept: 'beauty', category: 'haircare', brand: 'Silkpro', price: 1490, oldPrice: null, rating: 4.7, reviews: 260, badge: 'Trending', image: photo('hair,oil', 508),
    highlights: ['Pure argan oil', 'Tames frizz & split ends', 'Heat protection'], description: 'Silky, nourished hair in just a few drops.', specs: { Size: '100 ml' } },
];

/* ---------------- BLOG / GUIDES ---------------- */
const posts = [
  { slug: 'cozy-living-room-on-a-budget', title: 'How to Style a Cozy Living Room on a Budget', excerpt: 'Warm textures, soft lighting and a few smart buys that transform a plain room in one weekend.', date: 'Dec 2, 2026', read: '6 min', tag: 'Home Decor', image: photo('livingroom,cozy', 601, 1200, 700), products: [1, 3, 5, 7],
    body: [['p', 'You do not need a big budget to make your living room feel warm and inviting. Start with texture and light.'], ['h2', 'Layer soft textures'], ['p', 'Boucle cushions and a chunky knit throw instantly make a sofa look cosier.'], ['h2', 'Swap harsh lighting'], ['p', 'A rattan table lamp creates a warm, relaxed glow in the evening.']] },
  { slug: 'winter-wardrobe-essentials', title: '8 Winter Wardrobe Essentials for Him & Her', excerpt: 'Timeless pieces that mix and match all season long.', date: 'Nov 28, 2026', read: '5 min', tag: 'Fashion', image: photo('fashion,winter', 602, 1200, 700), products: [12, 13, 15, 16],
    body: [['p', 'A great wardrobe is built on versatile basics you actually wear.'], ['h2', 'Start with outerwear'], ['p', 'A washed denim jacket works with almost everything.'], ['h2', 'Finish with accessories'], ['p', 'A structured tote and a minimal watch make any outfit look put-together.']] },
  { slug: 'new-mom-baby-checklist', title: 'The New Mom Checklist: Baby Essentials You Really Need', excerpt: 'From swaddles to feeding sets, the must-haves for the first year.', date: 'Nov 20, 2026', read: '7 min', tag: 'Baby', image: photo('baby,nursery', 603, 1200, 700), products: [25, 29, 31, 32],
    body: [['p', 'Preparing for a new baby can feel overwhelming. Here is what truly matters.'], ['h2', 'Clothing & sleep'], ['p', 'Soft organic rompers and breathable muslin swaddles are everyday heroes.'], ['h2', 'Feeding & outings'], ['p', 'Anti-colic bottles and a lightweight stroller make daily life easier.']] },
  { slug: 'simple-skincare-routine', title: 'A Simple 3-Step Skincare Routine for Glowing Skin', excerpt: 'Serum, moisturiser, sunscreen: a routine that actually fits your day.', date: 'Nov 12, 2026', read: '4 min', tag: 'Beauty', image: photo('skincare,woman', 604, 1200, 700), products: [33, 34, 35, 40],
    body: [['p', 'Great skin does not need ten steps. Consistency matters more than quantity.'], ['h2', 'Morning: vitamin C'], ['p', 'A vitamin C serum brightens and protects through the day.'], ['h2', 'Always moisturise'], ['p', 'A hydrating gel cream keeps your skin barrier healthy.']] },
];
