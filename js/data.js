/* =========================================================
   ZimoStore — STORE DATA (sirf yeh file edit karein)
   ---------------------------------------------------------
   1) CONFIG.amazonTag me apna Amazon Associates tag likhein
   2) Har product ke liye "amazonUrl" me SiteStripe wala link
      paste karein (ya sirf "asin" likh dein, link khud ban jayega)
   3) "image" me SiteStripe image link ya apni photo ka URL
      dein. Khali chhorenge to demo illustration dikhegi.
   ========================================================= */

const CONFIG = {
  storeName: 'ZimoStore',
  tagline: 'Curated Home Decor, Delivered by Amazon',
  amazonTag: 'zimostore-20',            // <-- apna Associates tag
  amazonDomain: 'https://www.amazon.com',
  email: 'hello@zimostore.com',
  disclosure: 'As an Amazon Associate, ZimoStore earns from qualifying purchases.',
  perPage: 12,
  social: { instagram: '#', pinterest: '#', facebook: '#', youtube: '#' },
};

const categories = [
  { id: 'wall-decor', name: 'Wall Decor', art: 'frame', colors: ['#D9734E', '#E9C46A', '#2A4D5C'], blurb: 'Prints, frames & wall art' },
  { id: 'lighting', name: 'Lighting', art: 'lamp', colors: ['#E9C46A', '#1E1E24', '#C9A27E'], blurb: 'Lamps, pendants & lanterns' },
  { id: 'rugs', name: 'Rugs', art: 'rug', colors: ['#B5654A', '#F2E3D0', '#2A4D5C'], blurb: 'Area, runner & washable rugs' },
  { id: 'vases', name: 'Vases', art: 'vase', colors: ['#C9A27E', '#8FA58C', '#F2E3D0'], blurb: 'Ceramic, glass & bud vases' },
  { id: 'pillows', name: 'Throw Pillows', art: 'pillow', colors: ['#8FA58C', '#F2E3D0', '#D9734E'], blurb: 'Covers, inserts & boucle' },
  { id: 'mirrors', name: 'Mirrors', art: 'mirror', colors: ['#C9A27E', '#DCE6EA', '#1E1E24'], blurb: 'Arched, round & floor mirrors' },
  { id: 'plants', name: 'Artificial Plants', art: 'plant', colors: ['#5E7D5A', '#D9734E', '#8FA58C'], blurb: 'Faux greenery & planters' },
  { id: 'candles', name: 'Candles', art: 'candle', colors: ['#F2E3D0', '#C9A27E', '#D9734E'], blurb: 'Scented, pillar & holders' },
  { id: 'shelves', name: 'Shelves', art: 'shelf', colors: ['#A9805E', '#8FA58C', '#D9734E'], blurb: 'Floating & display shelves' },
  { id: 'baskets', name: 'Baskets & Storage', art: 'basket', colors: ['#C9A27E', '#F2E3D0', '#8FA58C'], blurb: 'Woven baskets & bins' },
  { id: 'clocks', name: 'Wall Clocks', art: 'clock', colors: ['#1E1E24', '#F2E3D0', '#D9734E'], blurb: 'Modern & vintage clocks' },
  { id: 'throws', name: 'Throw Blankets', art: 'throw', colors: ['#D9734E', '#F2E3D0', '#8FA58C'], blurb: 'Knit, faux fur & cotton' },
];

const rooms = [
  { id: 'living-room', name: 'Living Room', colors: ['#D9734E', '#8FA58C'] },
  { id: 'bedroom', name: 'Bedroom', colors: ['#C9A27E', '#2A4D5C'] },
  { id: 'kitchen', name: 'Kitchen & Dining', colors: ['#8FA58C', '#E9C46A'] },
  { id: 'bathroom', name: 'Bathroom', colors: ['#7FA7B5', '#F2E3D0'] },
  { id: 'office', name: 'Home Office', colors: ['#2A4D5C', '#D9734E'] },
  { id: 'entryway', name: 'Entryway', colors: ['#A9805E', '#8FA58C'] },
];

const styles = ['Boho', 'Modern', 'Farmhouse', 'Minimalist', 'Vintage', 'Coastal'];

const budgets = [
  { id: 'under-25', name: 'Under $25' },
  { id: '25-50', name: '$25 to $50' },
  { id: '50-100', name: '$50 to $100' },
  { id: '100-plus', name: '$100 & above' },
];

const colorsList = [
  { id: 'neutral', name: 'Neutral', hex: '#E8DCCB' },
  { id: 'white', name: 'White', hex: '#FFFFFF' },
  { id: 'black', name: 'Black', hex: '#1E1E24' },
  { id: 'green', name: 'Green', hex: '#8FA58C' },
  { id: 'terracotta', name: 'Terracotta', hex: '#D9734E' },
  { id: 'gold', name: 'Gold', hex: '#C9A24A' },
  { id: 'blue', name: 'Blue', hex: '#2A4D5C' },
  { id: 'wood', name: 'Wood', hex: '#A9805E' },
];

const badgesList = ['Best Seller', 'Trending', "Editor's Pick", 'New', 'Deal'];

/*  PRODUCT TEMPLATE (copy karke naya product banayein)
  {
    id: 99, slug: 'my-product-url-name', title: 'Product ka naam',
    category: 'vases', rooms: ['living-room'], style: 'Modern', color: 'neutral', budget: '25-50',
    badge: 'Best Seller',            // ya null
    score: 9.2,                      // aapki apni rating (10 me se)
    asin: 'B0XXXXXXX',               // Amazon ASIN (optional)
    amazonUrl: '',                   // SiteStripe link (optional — asin se bhi chalega)
    image: '',                       // image URL (optional)
    art: ['vase', '#C9A27E', '#8FA58C', '#F2E3D0', 0],   // demo illustration (last number = shape 0/1/2)
    highlights: ['Point 1', 'Point 2', 'Point 3'],
    description: 'Short description...',
    why: 'Aap is product ko kyun recommend karte hain...',
    specs: { Material: 'Ceramic', Dimensions: '10 x 4 in' },
  },
*/

const products = [
  // ---------- Wall Decor ----------
  { id: 1, slug: 'boho-abstract-canvas-set-3', title: 'Boho Abstract Canvas Wall Art, Set of 3 Framed Prints', category: 'wall-decor', rooms: ['living-room', 'bedroom'], style: 'Boho', color: 'terracotta', budget: '50-100', badge: 'Best Seller', score: 9.4,
    art: ['frame', '#D9734E', '#E9C46A', '#F2E3D0', 0],
    highlights: ['Three 12 x 16 in framed canvases', 'Warm terracotta and mustard tones', 'Ready to hang, hardware included'],
    description: 'A sun-washed trio of mid-century abstract shapes that brings instant warmth above a sofa or bed.',
    why: 'The colours sit perfectly between neutral and bold, so the set works in almost any living room.',
    specs: { Material: 'Canvas, pine frame', Size: '12 x 16 in (each)', Pieces: '3', Mounting: 'Sawtooth hangers' } },
  { id: 2, slug: 'botanical-line-art-prints', title: 'Minimalist Botanical Line Art Prints, Set of 4', category: 'wall-decor', rooms: ['bedroom', 'office', 'bathroom'], style: 'Minimalist', color: 'neutral', budget: 'under-25', badge: 'Trending', score: 8.9,
    art: ['frame', '#8FA58C', '#1E1E24', '#F6F1EB', 2],
    highlights: ['Set of four 8 x 10 in prints', 'Unframed, fits standard frames', 'Thick matte archival paper'],
    description: 'Delicate single-line leaves and stems for a calm, gallery-style wall without the gallery price.',
    why: 'An easy weekend upgrade: grab four frames and you have a whole gallery wall.',
    specs: { Material: 'Matte art paper', Size: '8 x 10 in', Pieces: '4', Frame: 'Not included' } },
  { id: 3, slug: 'woven-macrame-wall-hanging', title: 'Large Woven Macrame Wall Hanging with Wood Dowel', category: 'wall-decor', rooms: ['living-room', 'bedroom'], style: 'Boho', color: 'neutral', budget: '25-50', badge: null, score: 8.7,
    art: ['frame', '#C9A27E', '#F2E3D0', '#A9805E', 1],
    highlights: ['Hand-woven cotton cord', '32 x 40 in statement size', 'Natural wood dowel'],
    description: 'Hand-knotted cotton texture that softens a blank wall and plays beautifully with natural light.',
    why: 'Texture is the fastest way to make a room feel lived-in, and this piece is all texture.',
    specs: { Material: 'Cotton cord, wood', Size: '32 x 40 in', Care: 'Spot clean' } },

  // ---------- Lighting ----------
  { id: 4, slug: 'rattan-table-lamp', title: 'Rattan Table Lamp with Ceramic Base, 18 Inch', category: 'lighting', rooms: ['living-room', 'bedroom'], style: 'Coastal', color: 'wood', budget: '50-100', badge: "Editor's Pick", score: 9.5,
    art: ['lamp', '#C9A27E', '#F2E3D0', '#E9C46A', 0],
    highlights: ['Hand-woven rattan shade', 'Glazed ceramic base', 'E26 socket, bulb not included'],
    description: 'A woven shade casts a soft patterned glow that makes evenings feel slower and cosier.',
    why: 'It looks far more expensive than it is, and the light pattern on the wall is beautiful.',
    specs: { Material: 'Rattan, ceramic', Height: '18 in', Socket: 'E26', Switch: 'Rotary' } },
  { id: 5, slug: 'modern-arc-floor-lamp', title: 'Modern Arc Floor Lamp with Marble Base', category: 'lighting', rooms: ['living-room', 'office'], style: 'Modern', color: 'gold', budget: '100-plus', badge: null, score: 9.0,
    art: ['lamp', '#C9A24A', '#FFFFFF', '#1E1E24', 1],
    highlights: ['Arching 74 in brushed-gold stem', 'Heavy real marble base', 'Foot switch with dimmer'],
    description: 'An architectural arc that reaches over the sofa and adds height to a low-slung room.',
    why: 'The best way to add a reading light without drilling into the ceiling.',
    specs: { Material: 'Steel, marble', Height: '74 in', Dimmer: 'Yes', Bulb: 'LED included' } },
  { id: 6, slug: 'led-candle-lantern-set', title: 'Black Metal Lanterns with LED Candles, Set of 2', category: 'lighting', rooms: ['entryway', 'living-room'], style: 'Farmhouse', color: 'black', budget: '25-50', badge: 'Deal', score: 8.6,
    art: ['lamp', '#1E1E24', '#E9C46A', '#F2E3D0', 0],
    highlights: ['Two sizes: 12 in and 16 in', 'Flameless candles with timer', 'Indoor & covered outdoor use'],
    description: 'Classic farmhouse lanterns with a warm flicker, minus the worry of a real flame.',
    why: 'The 6-hour timer means they switch on every evening without you thinking about it.',
    specs: { Material: 'Metal, glass', Sizes: '12 & 16 in', Power: '3 x AA (each)', Timer: '6 hours' } },

  // ---------- Rugs ----------
  { id: 7, slug: 'washable-vintage-area-rug', title: 'Machine Washable Vintage Area Rug, 5 x 7 ft', category: 'rugs', rooms: ['living-room', 'bedroom', 'office'], style: 'Vintage', color: 'terracotta', budget: '50-100', badge: 'Best Seller', score: 9.3,
    art: ['rug', '#B5654A', '#F2E3D0', '#2A4D5C', 0],
    highlights: ['Fully machine washable', 'Non-slip rubber backing', 'Low 0.2 in pile, door friendly'],
    description: 'A faded Persian-inspired pattern that hides everyday life and goes straight in the washer.',
    why: 'Pet owners and parents love it: spill, wash, done.',
    specs: { Material: 'Polyester chenille', Size: '5 x 7 ft', Pile: '0.2 in', Backing: 'Non-slip TPR' } },
  { id: 8, slug: 'jute-braided-round-rug', title: 'Hand-Braided Natural Jute Round Rug, 6 ft', category: 'rugs', rooms: ['living-room', 'entryway', 'kitchen'], style: 'Coastal', color: 'neutral', budget: '50-100', badge: null, score: 8.8,
    art: ['rug', '#C9A27E', '#A9805E', '#F2E3D0', 0],
    highlights: ['100% natural jute', 'Reversible braided design', 'Hand-woven'],
    description: 'Earthy natural fibre that grounds a reading corner or dining nook.',
    why: 'A round rug breaks up all the straight lines in a room. Jute adds texture without colour.',
    specs: { Material: 'Jute', Size: '6 ft round', Pile: 'Flat weave' } },
  { id: 9, slug: 'moroccan-shag-rug', title: 'Moroccan Diamond Shag Rug, Cream & Black', category: 'rugs', rooms: ['bedroom', 'living-room'], style: 'Boho', color: 'white', budget: '100-plus', badge: 'Trending', score: 9.1,
    art: ['rug', '#F2E3D0', '#1E1E24', '#C9A27E', 0],
    highlights: ['Plush 1.2 in shag pile', 'Classic diamond trellis', 'Shed-resistant'],
    description: 'Sink-your-toes-in softness with a graphic Beni Ourain-inspired pattern.',
    why: 'Instant boutique-hotel bedroom energy for a fraction of a wool rug.',
    specs: { Material: 'Polypropylene', Size: '8 x 10 ft', Pile: '1.2 in' } },

  // ---------- Vases ----------
  { id: 10, slug: 'ceramic-bud-vase-set', title: 'Matte Ceramic Bud Vases, Set of 3', category: 'vases', rooms: ['living-room', 'kitchen', 'bathroom'], style: 'Minimalist', color: 'neutral', budget: 'under-25', badge: 'Best Seller', score: 9.2,
    art: ['vase', '#E8DCCB', '#C9A27E', '#8FA58C', 0],
    highlights: ['Three sculptural shapes', 'Matte speckled glaze', 'Watertight for fresh stems'],
    description: 'Small sculptural vases that look great empty and even better with a single stem.',
    why: 'The easiest shelf styling trick: group them in threes.',
    specs: { Material: 'Stoneware', Height: '4 to 7 in', Pieces: '3' } },
  { id: 11, slug: 'large-terracotta-floor-vase', title: 'Large Terracotta Floor Vase, 20 Inch', category: 'vases', rooms: ['living-room', 'entryway'], style: 'Boho', color: 'terracotta', budget: '50-100', badge: "Editor's Pick", score: 9.0,
    art: ['vase', '#D9734E', '#B5654A', '#F2E3D0', 1],
    highlights: ['Statement 20 in height', 'Hand-finished texture', 'Perfect for pampas grass'],
    description: 'A rustic terracotta vessel that fills an empty corner with real presence.',
    why: 'Add dried pampas and you have a full styling moment in two minutes.',
    specs: { Material: 'Terracotta', Height: '20 in', Opening: '4 in' } },
  { id: 12, slug: 'fluted-glass-vase', title: 'Fluted Amber Glass Vase, Vintage Style', category: 'vases', rooms: ['kitchen', 'living-room'], style: 'Vintage', color: 'gold', budget: 'under-25', badge: 'New', score: 8.5,
    art: ['vase', '#D9A441', '#F2E3D0', '#8FA58C', 2],
    highlights: ['Hand-blown ribbed glass', 'Warm amber tint', '9 in height'],
    description: 'A ribbed vintage-look vase that glows when the sun hits it.',
    why: 'Coloured glass is a small touch that makes a kitchen counter feel collected.',
    specs: { Material: 'Glass', Height: '9 in' } },

  // ---------- Pillows ----------
  { id: 13, slug: 'boucle-throw-pillow-covers', title: 'Boucle Throw Pillow Covers 18 x 18, Set of 2', category: 'pillows', rooms: ['living-room', 'bedroom'], style: 'Modern', color: 'white', budget: 'under-25', badge: 'Best Seller', score: 9.3,
    art: ['pillow', '#F2E3D0', '#E8DCCB', '#C9A27E', 0],
    highlights: ['Cosy teddy boucle texture', 'Hidden zipper', 'Inserts sold separately'],
    description: 'Soft, nubby boucle covers that make a plain sofa look designer.',
    why: 'Swap pillow covers every season for the cheapest room makeover there is.',
    specs: { Material: 'Polyester boucle', Size: '18 x 18 in', Pieces: '2' } },
  { id: 14, slug: 'mudcloth-pillow-cover', title: 'Mudcloth Print Pillow Cover, Black & Cream', category: 'pillows', rooms: ['living-room', 'bedroom'], style: 'Boho', color: 'black', budget: 'under-25', badge: null, score: 8.7,
    art: ['pillow', '#1E1E24', '#F2E3D0', '#D9734E', 1],
    highlights: ['Hand-printed tribal pattern', '100% cotton', 'Tassel trim'],
    description: 'Graphic mudcloth pattern that adds contrast to neutral bedding or sofas.',
    why: 'Mix one pattern pillow with two solids for a styled look every time.',
    specs: { Material: 'Cotton', Size: '20 x 20 in' } },
  { id: 15, slug: 'sage-velvet-pillow-set', title: 'Sage Green Velvet Pillow Covers, Set of 4', category: 'pillows', rooms: ['living-room', 'bedroom'], style: 'Modern', color: 'green', budget: '25-50', badge: 'Trending', score: 8.9,
    art: ['pillow', '#8FA58C', '#5E7D5A', '#F2E3D0', 2],
    highlights: ['Soft plush velvet', 'Four covers in one pack', 'Machine washable'],
    description: 'Rich sage velvet that catches light and adds a calm pop of colour.',
    why: 'Sage is the most forgiving accent colour; it pairs with wood, white and terracotta.',
    specs: { Material: 'Velvet', Size: '18 x 18 in', Pieces: '4' } },

  // ---------- Mirrors ----------
  { id: 16, slug: 'arched-gold-wall-mirror', title: 'Arched Wall Mirror with Gold Metal Frame, 24 x 36', category: 'mirrors', rooms: ['entryway', 'bathroom', 'bedroom'], style: 'Modern', color: 'gold', budget: '50-100', badge: 'Best Seller', score: 9.4,
    art: ['mirror', '#C9A24A', '#DCE6EA', '#F2E3D0', 0],
    highlights: ['Elegant arch silhouette', 'Hang vertically or lean', 'Shatter-resistant backing'],
    description: 'The arched mirror everyone is pinning: bounces light and makes small rooms feel bigger.',
    why: 'Put it opposite a window and the whole room brightens.',
    specs: { Material: 'Metal, HD glass', Size: '24 x 36 in', Mounting: 'D-rings' } },
  { id: 17, slug: 'round-rattan-mirror', title: 'Round Rattan Sunburst Mirror, 20 Inch', category: 'mirrors', rooms: ['entryway', 'bathroom', 'bedroom'], style: 'Boho', color: 'wood', budget: '25-50', badge: null, score: 8.8,
    art: ['mirror', '#C9A27E', '#DCE6EA', '#A9805E', 1],
    highlights: ['Handwoven rattan frame', 'Lightweight, easy to hang', '20 in diameter'],
    description: 'A woven sunburst frame that turns a simple mirror into wall art.',
    why: 'Great over a console table to create an instant entryway moment.',
    specs: { Material: 'Rattan, glass', Size: '20 in round' } },
  { id: 18, slug: 'full-length-floor-mirror', title: 'Full Length Floor Mirror with Stand, Black', category: 'mirrors', rooms: ['bedroom'], style: 'Minimalist', color: 'black', budget: '100-plus', badge: 'Deal', score: 8.9,
    art: ['mirror', '#1E1E24', '#DCE6EA', '#F2E3D0', 2],
    highlights: ['64 x 21 in full length', 'Free-standing or wall mount', 'Slim aluminium frame'],
    description: 'A sleek full-length mirror that doubles as a light-bouncing design piece.',
    why: 'Every bedroom needs one, and this one actually looks good.',
    specs: { Material: 'Aluminium, glass', Size: '64 x 21 in' } },

  // ---------- Plants ----------
  { id: 19, slug: 'faux-fiddle-leaf-fig', title: 'Artificial Fiddle Leaf Fig Tree, 5 ft', category: 'plants', rooms: ['living-room', 'office'], style: 'Modern', color: 'green', budget: '50-100', badge: 'Best Seller', score: 9.2,
    art: ['plant', '#5E7D5A', '#D9734E', '#8FA58C', 0],
    highlights: ['Lifelike textured leaves', 'Bendable branches', 'Pot included'],
    description: 'All the drama of a fiddle leaf fig with none of the leaf-drop stress.',
    why: 'Pop it into a woven basket and nobody will know it is faux.',
    specs: { Material: 'Silk, plastic', Height: '5 ft', Pot: 'Plastic nursery pot' } },
  { id: 20, slug: 'faux-eucalyptus-stems', title: 'Faux Eucalyptus Stems, Bundle of 12', category: 'plants', rooms: ['kitchen', 'bathroom', 'living-room'], style: 'Farmhouse', color: 'green', budget: 'under-25', badge: 'Trending', score: 8.6,
    art: ['plant', '#8FA58C', '#E8DCCB', '#5E7D5A', 1],
    highlights: ['12 realistic stems', 'Soft dusty green', 'Cut to any length'],
    description: 'Soft silvery eucalyptus that fills any vase with year-round green.',
    why: 'Pair with the ceramic bud vases for a styled shelf in seconds.',
    specs: { Material: 'Silk, wire', Length: '17 in', Pieces: '12' } },
  { id: 21, slug: 'hanging-pothos-planter', title: 'Artificial Hanging Pothos with Macrame Planter', category: 'plants', rooms: ['bedroom', 'office', 'bathroom'], style: 'Boho', color: 'green', budget: 'under-25', badge: null, score: 8.4,
    art: ['plant', '#5E7D5A', '#C9A27E', '#8FA58C', 2],
    highlights: ['Trailing 36 in vines', 'Cotton macrame hanger', 'No watering ever'],
    description: 'Cascading greenery for corners and windows where real plants struggle.',
    why: 'Perfect for dark bathrooms and offices with no natural light.',
    specs: { Material: 'Plastic, cotton', Length: '36 in' } },

  // ---------- Candles ----------
  { id: 22, slug: 'soy-candle-gift-set', title: 'Scented Soy Candle Gift Set, 4 Pack', category: 'candles', rooms: ['living-room', 'bedroom', 'bathroom'], style: 'Minimalist', color: 'neutral', budget: 'under-25', badge: 'Best Seller', score: 9.1,
    art: ['candle', '#F2E3D0', '#C9A27E', '#D9734E', 0],
    highlights: ['100% natural soy wax', '4 calming scents', '25 hours burn each'],
    description: 'Clean-burning soy candles in amber jars that look as good as they smell.',
    why: 'A thoughtful gift and an easy way to make a room feel finished.',
    specs: { Wax: 'Soy', Burn: '25 hours each', Pieces: '4' } },
  { id: 23, slug: 'flameless-pillar-candles', title: 'Flameless LED Pillar Candles with Remote, Set of 3', category: 'candles', rooms: ['living-room', 'bedroom'], style: 'Farmhouse', color: 'white', budget: '25-50', badge: 'Deal', score: 8.8,
    art: ['candle', '#FFFFFF', '#E9C46A', '#C9A27E', 0],
    highlights: ['Real wax exterior', 'Remote with timer', 'Flickering warm light'],
    description: 'Real-wax LED pillars that flicker like the real thing, safe around kids and pets.',
    why: 'Set the timer once and enjoy cosy evenings automatically.',
    specs: { Material: 'Paraffin wax, LED', Heights: '4, 5, 6 in', Power: '2 x AA each' } },
  { id: 24, slug: 'brass-taper-candle-holders', title: 'Brass Taper Candle Holders, Set of 3', category: 'candles', rooms: ['kitchen', 'living-room'], style: 'Vintage', color: 'gold', budget: '25-50', badge: null, score: 8.5,
    art: ['candle', '#C9A24A', '#F2E3D0', '#D9734E', 2],
    highlights: ['Solid brass finish', 'Three graduated heights', 'Fits standard tapers'],
    description: 'Vintage-style brass holders that dress up a dining table instantly.',
    why: 'Mix heights down the centre of your table for an effortless tablescape.',
    specs: { Material: 'Brass', Heights: '3, 4.5, 6 in' } },

  // ---------- Shelves ----------
  { id: 25, slug: 'rustic-floating-shelves', title: 'Rustic Wood Floating Shelves, Set of 3', category: 'shelves', rooms: ['living-room', 'kitchen', 'bathroom'], style: 'Farmhouse', color: 'wood', budget: '25-50', badge: 'Best Seller', score: 9.2,
    art: ['shelf', '#A9805E', '#8FA58C', '#D9734E', 0],
    highlights: ['Solid paulownia wood', 'Hidden brackets', 'Holds 20 lb each'],
    description: 'Warm rustic shelves with invisible brackets for a clean floating look.',
    why: 'The best styling canvas in any room. Plants, vases, books, done.',
    specs: { Material: 'Paulownia wood', Sizes: '12, 16, 24 in', Load: '20 lb each' } },
  { id: 26, slug: 'arched-display-shelf', title: 'Arched Wall Display Shelf, Natural Wood', category: 'shelves', rooms: ['bedroom', 'living-room'], style: 'Boho', color: 'wood', budget: '25-50', badge: 'New', score: 8.6,
    art: ['shelf', '#C9A27E', '#D9734E', '#8FA58C', 1],
    highlights: ['Rainbow arch shape', 'Two display tiers', 'Easy wall mounting'],
    description: 'A soft arched shelf made for small treasures, plants and candles.',
    why: 'Adds curves to a room full of rectangles.',
    specs: { Material: 'Pine wood', Size: '16 x 20 in' } },

  // ---------- Baskets ----------
  { id: 27, slug: 'seagrass-storage-baskets', title: 'Woven Seagrass Storage Baskets, Set of 3', category: 'baskets', rooms: ['living-room', 'bedroom', 'bathroom'], style: 'Coastal', color: 'neutral', budget: '25-50', badge: 'Best Seller', score: 9.3,
    art: ['basket', '#C9A27E', '#A9805E', '#F2E3D0', 0],
    highlights: ['Hand-woven seagrass', 'Sturdy carry handles', 'Nesting sizes'],
    description: 'Natural woven baskets that hide clutter in plain sight.',
    why: 'Blankets, toys, magazines, plant pots: they solve everything.',
    specs: { Material: 'Seagrass', Sizes: 'S, M, L', Pieces: '3' } },
  { id: 28, slug: 'cotton-rope-basket', title: 'Large Cotton Rope Basket with Handles', category: 'baskets', rooms: ['living-room', 'bedroom'], style: 'Minimalist', color: 'white', budget: '25-50', badge: null, score: 8.7,
    art: ['basket', '#F2E3D0', '#1E1E24', '#C9A27E', 1],
    highlights: ['Soft 100% cotton rope', 'Foldable and washable', '20 x 13 in'],
    description: 'A soft, structured basket perfect for throws next to the sofa.',
    why: 'Holds two big blankets and looks tidy every time.',
    specs: { Material: 'Cotton rope', Size: '20 x 13 in' } },

  // ---------- Clocks ----------
  { id: 29, slug: 'minimal-wood-wall-clock', title: 'Silent Minimalist Wood Wall Clock, 12 Inch', category: 'clocks', rooms: ['kitchen', 'office', 'living-room'], style: 'Minimalist', color: 'wood', budget: '25-50', badge: "Editor's Pick", score: 9.0,
    art: ['clock', '#A9805E', '#F2E3D0', '#1E1E24', 0],
    highlights: ['Silent non-ticking movement', 'Real wood face', 'Single AA battery'],
    description: 'A calm Scandinavian-style clock that keeps time without a sound.',
    why: 'Silent movement makes it perfect for bedrooms and offices.',
    specs: { Material: 'MDF, wood veneer', Size: '12 in', Movement: 'Silent sweep' } },
  { id: 30, slug: 'oversized-farmhouse-clock', title: 'Oversized Farmhouse Wall Clock, 24 Inch Black', category: 'clocks', rooms: ['kitchen', 'living-room'], style: 'Farmhouse', color: 'black', budget: '50-100', badge: 'Deal', score: 8.6,
    art: ['clock', '#1E1E24', '#F2E3D0', '#C9A24A', 0],
    highlights: ['Bold 24 in diameter', 'Roman numerals', 'Distressed metal frame'],
    description: 'A big, bold statement clock that anchors a large empty wall.',
    why: 'Big walls need big pieces; this one does it in one go.',
    specs: { Material: 'Metal', Size: '24 in' } },

  // ---------- Throws ----------
  { id: 31, slug: 'chunky-knit-throw', title: 'Chunky Knit Throw Blanket, 50 x 60', category: 'throws', rooms: ['living-room', 'bedroom'], style: 'Modern', color: 'white', budget: '50-100', badge: 'Trending', score: 9.1,
    art: ['throw', '#F2E3D0', '#E8DCCB', '#C9A27E', 0],
    highlights: ['Hand-knit chunky chenille', 'Super soft, no shedding', 'Throw-size 50 x 60 in'],
    description: 'A squishy chunky knit that makes any sofa impossible to leave.',
    why: 'Drape it over the arm of a chair and the room instantly feels cosier.',
    specs: { Material: 'Chenille yarn', Size: '50 x 60 in' } },
  { id: 32, slug: 'tasseled-cotton-throw', title: 'Boho Tasseled Cotton Throw Blanket, Rust', category: 'throws', rooms: ['living-room', 'bedroom'], style: 'Boho', color: 'terracotta', budget: '25-50', badge: null, score: 8.7,
    art: ['throw', '#D9734E', '#F2E3D0', '#B5654A', 1],
    highlights: ['Breathable woven cotton', 'Hand-tied tassels', 'Machine washable'],
    description: 'A rust-toned woven throw with tassels that adds warmth to a neutral bed.',
    why: 'Lay it across the foot of the bed for a hotel-styled finish.',
    specs: { Material: 'Cotton', Size: '50 x 60 in' } },
];

/* ---------------- BLOG / GUIDES ---------------- */
const posts = [
  { slug: 'boho-living-room-under-200', title: 'How to Style a Boho Living Room for Under $200', excerpt: 'Warm textures, earthy colours and a few clever finds that transform a plain room in one weekend.', date: 'Dec 2, 2026', read: '6 min', tag: 'Living Room', colors: ['#D9734E', '#8FA58C'],
    products: [1, 3, 11, 14, 17],
    body: [
      ['p', 'Boho style is all about layering texture, natural materials and warm, sun-faded colours. The good news: you do not need a big budget to get the look.'],
      ['h2', '1. Start with a statement wall'],
      ['p', 'A set of abstract canvases or a woven macrame hanging above the sofa sets the mood for the whole room.'],
      ['h2', '2. Add natural texture'],
      ['p', 'Rattan, jute, seagrass and terracotta are the boho building blocks. A large terracotta vase with dried pampas fills an empty corner in minutes.'],
      ['h2', '3. Layer pillows and throws'],
      ['p', 'Mix one patterned pillow with two solids, then drape a tasseled throw over the arm of the sofa.'],
    ] },
  { slug: 'small-entryway-ideas', title: '7 Small Entryway Ideas That Make a Big First Impression', excerpt: 'A mirror, a lantern and a basket are all you need to turn a cramped hallway into a welcome.', date: 'Nov 26, 2026', read: '5 min', tag: 'Entryway', colors: ['#A9805E', '#2A4D5C'],
    products: [16, 6, 27, 8],
    body: [
      ['p', 'Your entryway is the first thing guests see. Even a tiny one can feel intentional with the right pieces.'],
      ['h2', 'Use a mirror to double the space'],
      ['p', 'An arched mirror bounces light and makes narrow halls feel twice as wide.'],
      ['h2', 'Corral the clutter'],
      ['p', 'Woven baskets under a bench hide shoes, bags and dog leads in style.'],
    ] },
  { slug: 'cozy-bedroom-essentials', title: 'The Cozy Bedroom Edit: 8 Essentials We Love', excerpt: 'Soft lighting, chunky knits and calm colours for a bedroom you will never want to leave.', date: 'Nov 18, 2026', read: '4 min', tag: 'Bedroom', colors: ['#C9A27E', '#8FA58C'],
    products: [4, 31, 13, 9, 23],
    body: [
      ['p', 'A cosy bedroom is built on three things: warm light, soft texture and a calm palette.'],
      ['h2', 'Swap harsh overhead light'],
      ['p', 'A rattan table lamp and a few flameless candles create a warm glow for winding down.'],
      ['h2', 'Layer your bed'],
      ['p', 'Boucle pillows and a chunky knit throw make the bed the softest spot in the house.'],
    ] },
];
