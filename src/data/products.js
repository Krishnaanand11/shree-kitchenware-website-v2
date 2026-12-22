/**
 * LOCAL SAMPLE PRODUCT CATALOGUE — SHREE KITCHENWARE
 * =========================================================================
 * Contains 18 sample products spanning all 8 categories.
 *
 * EASY EDITING GUIDE:
 * - To replace an image: drop your new photo in /public/images/ and update `image`.
 * - To update prices: edit `samplePrice` (INR number) and update `isSamplePrice` to false
 *   once verified with your actual store price list.
 * - To mark featured homepage items: toggle `featured: true`.
 */

export const PRODUCTS = [
  // --- 1. Stainless Steel Cookware (3) ---
  {
    id: 'sk-cw-001',
    sku: 'SK-CW-101',
    name: 'Tri-Ply Brushed Saucepan with Brass Knob',
    category: 'cookware',
    categoryLabel: 'Stainless Steel Cookware',
    samplePrice: 1850,
    isSamplePrice: true,
    featured: true,
    image: './images/triply-saucepan.jpg',
    shortDescription: '1.8 L tri-ply saucepan with satin exterior, riveted cool-touch handle, and fitted steel lid.',
    description:
      'Designed for simmering chai, sauces, milk, and everyday gravies, this balanced 1.8 L saucepan pairs a smooth satin-brushed steel wall with a riveted metallic handle and a snug lid accented with a warm brass-tone finial. Replace specifications below with your actual stock details.',
    specs: [
      { label: 'Sample Capacity', value: '1.8 Litres' },
      { label: 'Material', value: 'Stainless Steel (Tri-Ply — sample spec)' },
      { label: 'Finish', value: 'Satin exterior, mirror inner rim' },
      { label: 'Stove Use', value: 'Gas & induction compatible (confirm model)' },
      { label: 'Care', value: 'Hand wash with mild soap recommended' },
    ],
  },
  {
    id: 'sk-cw-002',
    sku: 'SK-CW-102',
    name: 'Heavy-Base Steel Tope / Stockpot with Lid',
    category: 'cookware',
    categoryLabel: 'Stainless Steel Cookware',
    samplePrice: 1650,
    isSamplePrice: true,
    featured: false,
    image: './images/triply-stockpot.jpg',
    shortDescription: '5 L deep tope crafted with a sturdy flat base, clean rolled rim, and polished cover.',
    description:
      'An indispensable vessel in Indian kitchens for boiling milk, slow-cooking dals, or preparing rice for the whole family. Its clean straight wall makes stirring and pouring straightforward while maintaining a neat countertop presence.',
    specs: [
      { label: 'Sample Capacity', value: '5.0 Litres' },
      { label: 'Material', value: 'Heavy-gauge Stainless Steel (sample spec)' },
      { label: 'Lid Type', value: 'Flat fitted stainless steel lid with knob' },
      { label: 'Finish', value: 'Full mirror polish' },
      { label: 'Care', value: 'Dishwasher safe; wipe dry to prevent spots' },
    ],
  },
  {
    id: 'sk-cw-003',
    sku: 'SK-CW-103',
    name: 'Heritage Mirror-Finish Cooking Handi',
    category: 'cookware',
    categoryLabel: 'Stainless Steel Cookware',
    samplePrice: 2150,
    isSamplePrice: true,
    featured: true,
    image: './images/induction-handi.jpg',
    shortDescription: '3.5 L rounded handi with dual riveted side handles and brushed gold-tone lid knob.',
    description:
      'Blending classic rounded handi proportions with crisp modern stainless steel detailing, this vessel transitions effortlessly from the stove top to the dining table. Generous side handles offer a steady grip when serving curries, biryani, or kheer.',
    specs: [
      { label: 'Sample Capacity', value: '3.5 Litres' },
      { label: 'Material', value: 'Stainless Steel (sample spec)' },
      { label: 'Handles', value: 'Twin riveted side loop handles' },
      { label: 'Finish', value: 'Mirror polish with brass-tone lid finial' },
      { label: 'Care', value: 'Avoid harsh abrasives to preserve sheen' },
    ],
  },

  // --- 2. Pressure Cookers (3) ---
  {
    id: 'sk-pc-001',
    sku: 'SK-PC-201',
    name: 'Inner-Lid Curved Pressure Cooker (5 L)',
    category: 'pressure-cookers',
    categoryLabel: 'Pressure Cookers',
    samplePrice: 2950,
    isSamplePrice: true,
    featured: true,
    image: './images/pressure-cooker-5l.jpg',
    shortDescription: '5 L curved-body stainless steel inner-lid pressure cooker with ergonomic stay-cool handles.',
    description:
      'Sized comfortably for medium to large households, this rounded stainless steel pressure cooker supports daily dal, pulao, and vegetable preparations. Features comfortable contoured handles and a balanced base for steady stovetop placement.',
    specs: [
      { label: 'Sample Capacity', value: '5.0 Litres' },
      { label: 'Lid Mechanism', value: 'Inner-lid stainless steel' },
      { label: 'Body Profile', value: 'Classic curved handi profile' },
      { label: 'Handle', value: 'Heat-resistant matte handle assembly' },
      { label: 'Note', value: 'Confirm exact brand/warranty with store' },
    ],
  },
  {
    id: 'sk-pc-002',
    sku: 'SK-PC-202',
    name: 'Outer-Lid Compact Pressure Cooker (3 L)',
    category: 'pressure-cookers',
    categoryLabel: 'Pressure Cookers',
    samplePrice: 2350,
    isSamplePrice: true,
    featured: false,
    image: './images/pressure-cooker-3l.jpg',
    shortDescription: '3 L straight-wall outer-lid cooker ideal for couples, small families, and quick sides.',
    description:
      'Compact, easy to store, and suited for quick weekday meals, this 3 L outer-lid pressure cooker offers straight interior walls that make stirring and cleaning easy. Designed with dual side grips for balanced handling.',
    specs: [
      { label: 'Sample Capacity', value: '3.0 Litres' },
      { label: 'Lid Mechanism', value: 'Outer-lid locking style' },
      { label: 'Body Profile', value: 'Straight cylindrical wall' },
      { label: 'Finish', value: 'Polished stainless steel' },
      { label: 'Note', value: 'Verify valve & gasket spare availability' },
    ],
  },
  {
    id: 'sk-pc-003',
    sku: 'SK-PC-203',
    name: 'Tall Family Stainless Pressure Cooker (7.5 L)',
    category: 'pressure-cookers',
    categoryLabel: 'Pressure Cookers',
    samplePrice: 3650,
    isSamplePrice: true,
    featured: false,
    image: './images/pressure-cooker-detail.jpg',
    shortDescription: 'Generous 7.5 L stainless steel cooker with helper handle for gatherings and bulk cooking.',
    description:
      'Built for larger family meals and weekend hosting, this tall-profile pressure cooker accommodates larger quantities of grains, legumes, and stews while keeping counter footprint tidy. Paired with a sturdy opposite helper grip for safer lifting.',
    specs: [
      { label: 'Sample Capacity', value: '7.5 Litres' },
      { label: 'Lid Mechanism', value: 'Inner-lid stainless steel' },
      { label: 'Support Grip', value: 'Dual handle with front helper grip' },
      { label: 'Ideal For', value: 'Large families & batch cooking' },
      { label: 'Note', value: 'Replace with actual stocked model details' },
    ],
  },

  // --- 3. Kadai and Frying Pans (2) ---
  {
    id: 'sk-kp-001',
    sku: 'SK-KP-301',
    name: 'Heavy-Gauge Brass-Handle Deep Kadai',
    category: 'kadai-pans',
    categoryLabel: 'Kadai and Frying Pans',
    samplePrice: 2490,
    isSamplePrice: true,
    featured: true,
    image: './images/deep-kadai.jpg',
    shortDescription: '26 cm deep stainless steel kadai accented with graceful warm brass-tone loop handles.',
    description:
      'A signature everyday centrepiece suited equally to sautéing spices, preparing rich curries, deep frying puris, and serving directly at the table. Smooth curved sides ensure effortless tossing and even cooking coverage.',
    specs: [
      { label: 'Sample Diameter', value: '26 cm' },
      { label: 'Material', value: 'Heavy-gauge Stainless Steel (sample spec)' },
      { label: 'Handles', value: 'Riveted brass-tone twin loop handles' },
      { label: 'Finish', value: 'Mirror exterior, satin cooking interior' },
      { label: 'Care', value: 'Hand wash recommended to keep accents bright' },
    ],
  },
  {
    id: 'sk-kp-002',
    sku: 'SK-KP-302',
    name: 'Mirror-Finish Deep Sauté Pan with Lid',
    category: 'kadai-pans',
    categoryLabel: 'Kadai and Frying Pans',
    samplePrice: 2290,
    isSamplePrice: true,
    featured: false,
    image: './images/frying-pan-alt.jpg',
    shortDescription: '24 cm flat-base steel sauté pan with straight walls, long handle, and matching cover.',
    description:
      'Thoughtfully proportioned for shallow frying, pan-roasting vegetables, dry sabzis, and sauces, this lidded pan bridges the gap between a frying pan and a deep saucepan. The long angled handle provides steady control at the flame.',
    specs: [
      { label: 'Sample Diameter', value: '24 cm' },
      { label: 'Lid Type', value: 'Matching stainless steel dome cover' },
      { label: 'Handle', value: 'Long riveted steel handle with hanging slot' },
      { label: 'Finish', value: 'High-polish mirror stainless steel' },
      { label: 'Care', value: 'Pre-heat gently on low to medium flame' },
    ],
  },

  // --- 4. Dinner Sets (2) ---
  {
    id: 'sk-ds-001',
    sku: 'SK-DS-401',
    name: '24-Piece Classic Dining Ensemble',
    category: 'dinner-sets',
    categoryLabel: 'Dinner Sets',
    samplePrice: 4450,
    isSamplePrice: true,
    featured: true,
    image: './images/royal-dinner-set.jpg',
    shortDescription: 'Coordinated dining set combining thalis, serving handi, katoris, bowls, and ladle.',
    description:
      'Curated to dress an everyday dining table with calm polish and durability. The combination of mirror-finish plates, deep serving bowls, a covered table handi, and a balanced ladle offers practical elegance for family meals and welcoming guests.',
    specs: [
      { label: 'Set Size', value: '24 Pieces (sample assortment)' },
      { label: 'Material', value: 'Food-grade Stainless Steel (sample spec)' },
      { label: 'Includes', value: 'Plates, bowls, serving handi & ladle' },
      { label: 'Best For', value: 'Everyday dining & housewarming gifts' },
      { label: 'Note', value: 'Confirm exact piece breakdown at store' },
    ],
  },
  {
    id: 'sk-ds-002',
    sku: 'SK-DS-402',
    name: '18-Piece Heritage Thali Dinner Set',
    category: 'dinner-sets',
    categoryLabel: 'Dinner Sets',
    samplePrice: 3250,
    isSamplePrice: true,
    featured: false,
    image: './images/dinner-thali-set.jpg',
    shortDescription: 'Stackable family thalis paired with matching serving pots and sleek cutlery finish.',
    description:
      'Built for effortless stacking in compact kitchen shelves, this understated 18-piece dinner set offers generous serving edges on every thali alongside companion steel vessels suited for daily dal, sabzi, and rice service.',
    specs: [
      { label: 'Set Size', value: '18 Pieces (sample assortment)' },
      { label: 'Material', value: 'Stainless Steel (sample spec)' },
      { label: 'Storage', value: 'Space-saving nested stack profile' },
      { label: 'Finish', value: 'Smooth mirror rim polish' },
      { label: 'Note', value: 'Exact plate gauge configurable per store' },
    ],
  },

  // --- 5. Plates and Bowls (2) ---
  {
    id: 'sk-pb-001',
    sku: 'SK-PB-501',
    name: 'Nested Heavy-Gauge Steel Thalis (Set of 3)',
    category: 'plates-bowls',
    categoryLabel: 'Plates and Bowls',
    samplePrice: 980,
    isSamplePrice: true,
    featured: false,
    image: './images/bhojan-thali.jpg',
    shortDescription: 'Three graduated round stainless steel plates with deep raised edges for neat serving.',
    description:
      'Versatile graduated steel plates designed to serve full Indian thalis, snacks, sweets, or breakfast plates. Their smooth raised rims hold gravies neatly while nesting compactly inside one another when stored.',
    specs: [
      { label: 'Quantity', value: 'Set of 3 graduated plates' },
      { label: 'Rim Style', value: 'Deep raised rolled edge' },
      { label: 'Material', value: 'Stainless Steel (sample spec)' },
      { label: 'Finish', value: 'Mirror polished dining surface' },
      { label: 'Care', value: 'Easy hand wash or dishwasher safe' },
    ],
  },
  {
    id: 'sk-pb-002',
    sku: 'SK-PB-502',
    name: 'Classic Katori & Serving Bowl Duo (Set of 6)',
    category: 'plates-bowls',
    categoryLabel: 'Plates and Bowls',
    samplePrice: 1120,
    isSamplePrice: true,
    featured: false,
    image: './images/katori-bowls.jpg',
    shortDescription: 'Everyday stainless steel serving bowls with flared rims for dal, raita, and desserts.',
    description:
      'Refined round bowls shaped with steady flat bases and gently rolled lips for comfortable holding and serving. Ideal for daily dal, sabzi, curd, chutneys, and festive sweet servings across the table.',
    specs: [
      { label: 'Quantity', value: 'Set of 6 bowls (sample pack)' },
      { label: 'Shape', value: 'Deep rounded belly with flat base' },
      { label: 'Material', value: 'Stainless Steel (sample spec)' },
      { label: 'Finish', value: 'Satin-mirror blended sheen' },
      { label: 'Care', value: 'Wipe dry with soft cloth after washing' },
    ],
  },

  // --- 6. Glasses and Jugs (2) ---
  {
    id: 'sk-gj-001',
    sku: 'SK-GJ-601',
    name: 'Fluted Brass-Handle Water Jug (2 L)',
    category: 'glasses-jugs',
    categoryLabel: 'Glasses and Jugs',
    samplePrice: 1490,
    isSamplePrice: true,
    featured: true,
    image: './images/water-jug.jpg',
    shortDescription: 'Sculpted mirror-finish stainless steel water jug elevated by a warm brass-tone handle.',
    description:
      'An heirloom-inspired pitcher designed to anchor the dining table or guest tray. Features a softly fluted silhouette, crisp wide pouring spout, flared base ring, and an arched handle with a warm antique gold tone.',
    specs: [
      { label: 'Sample Capacity', value: '2.0 Litres' },
      { label: 'Body', value: 'Fluted mirror-polish Stainless Steel' },
      { label: 'Handle', value: 'Contoured brass-tone ergonomic handle' },
      { label: 'Base', value: 'Wide stable pedestal rim' },
      { label: 'Ideal For', value: 'Water, nimbu pani & tabletop service' },
    ],
  },
  {
    id: 'sk-gj-002',
    sku: 'SK-GJ-602',
    name: 'Complete Table Pour & Serve Set (4 Pc)',
    category: 'glasses-jugs',
    categoryLabel: 'Glasses and Jugs',
    samplePrice: 2790,
    isSamplePrice: true,
    featured: false,
    image: './images/table-serve-set.jpg',
    shortDescription: 'Coordinated hosting selection pairing the fluted steel jug with everyday table essentials.',
    description:
      'A thoughtful starter ensemble for newly set dining tables and festive entertaining. Unites our signature brass-accent water pitcher alongside polished table companions that lend quiet cohesion to every meal.',
    specs: [
      { label: 'Set Count', value: '4 Coordinated Pieces (sample set)' },
      { label: 'Material', value: 'Stainless Steel with brass-tone accents' },
      { label: 'Finish', value: 'Mirror & satin contrast' },
      { label: 'Gift Ready', value: 'Suitable for wedding & festive gifting' },
      { label: 'Note', value: 'Enquire on WhatsApp for custom glass pairings' },
    ],
  },

  // --- 7. Kitchen Accessories (2) ---
  {
    id: 'sk-ac-001',
    sku: 'SK-AC-701',
    name: 'Glass-Lid Brass-Rim Masala Dabba (7-Cup)',
    category: 'accessories',
    categoryLabel: 'Kitchen Accessories',
    samplePrice: 1290,
    isSamplePrice: true,
    featured: false,
    image: './images/masala-dabba.jpg',
    shortDescription: 'Classic Indian spice box featuring a clear viewing lid and warm brushed gold finial.',
    description:
      'Keep turmeric, cumin, coriander, and daily whole spices neatly at hand inside this timeless round spice organiser. The fitted clear top lets you check spice levels at a glance while the subtle gold-tone rim and knob add quiet warmth beside the stove.',
    specs: [
      { label: 'Configuration', value: '7 inner spice cups + outer box' },
      { label: 'Lid Type', value: 'Clear view lid with brass-tone knob' },
      { label: 'Body', value: 'Mirror-finish Stainless Steel' },
      { label: 'Rim Detail', value: 'Warm brass-tone collar accent' },
      { label: 'Care', value: 'Keep dry inside; hand wash & air dry' },
    ],
  },
  {
    id: 'sk-ac-002',
    sku: 'SK-AC-702',
    name: 'Forged Serving Ladle & Spoon Set (4 Pc)',
    category: 'accessories',
    categoryLabel: 'Kitchen Accessories',
    samplePrice: 890,
    isSamplePrice: true,
    featured: false,
    image: './images/ladle-set.jpg',
    shortDescription: 'Balanced steel serving ladle and brass-handle table spoons for clean daily dishing.',
    description:
      'From ladling warm dal to serving dry sabzis and desserts, these slender metallic utensils offer crisp balance in hand. The subtle two-tone brass handle detail brings an understated artisan touch to daily table service.',
    specs: [
      { label: 'Quantity', value: '4 Piece Serving Set (sample pack)' },
      { label: 'Material', value: 'Stainless Steel with brass-tone handles' },
      { label: 'Balance', value: 'Slender solid-feel stem design' },
      { label: 'Finish', value: 'Soft brushed satin polish' },
      { label: 'Care', value: 'Hand wash recommended' },
    ],
  },

  // --- 8. Storage Containers (2) ---
  {
    id: 'sk-st-001',
    sku: 'SK-ST-801',
    name: 'Double-Wall Serving Handi / Roti Box',
    category: 'storage',
    categoryLabel: 'Storage Containers',
    samplePrice: 1590,
    isSamplePrice: true,
    featured: false,
    image: './images/roti-casserole.jpg',
    shortDescription: '1.8 L satin-brushed covered casserole handi crafted to keep rotis and sides neatly stored.',
    description:
      'A graceful covered vessel suited for storing warm chapatis, steamed rice, or leftover curries cleanly on the counter or inside the dining cabinet. Its snug domed lid with brushed brass-tone knob seals in warmth and presentation.',
    specs: [
      { label: 'Sample Capacity', value: '1.8 Litres' },
      { label: 'Lid Type', value: 'Snug-fit stainless dome lid' },
      { label: 'Exterior', value: 'Satin-brushed easy-wipe finish' },
      { label: 'Ideal For', value: 'Rotis, pulao, curries & fridge storage' },
      { label: 'Note', value: 'Confirm insulation type with store' },
    ],
  },
  {
    id: 'sk-st-002',
    sku: 'SK-ST-802',
    name: 'Nested Heavy-Gauge Storage & Prep Bowls',
    category: 'storage',
    categoryLabel: 'Storage Containers',
    samplePrice: 1050,
    isSamplePrice: true,
    featured: false,
    image: './images/storage-bowls.jpg',
    shortDescription: 'Stackable wide-rim stainless steel bowls suited for kitchen prep, soaking, and pantry storage.',
    description:
      'Thick-walled everyday prep vessels featuring wide flared rims for easy lifting and tidy nesting inside kitchen drawers. Reliable for marinating, mixing batter, storing chopped produce, or serving large family sides.',
    specs: [
      { label: 'Quantity', value: 'Set of 2 nested bowls (sample pack)' },
      { label: 'Rim Style', value: 'Wide grip-friendly flared lip' },
      { label: 'Material', value: 'Heavy-gauge Stainless Steel' },
      { label: 'Storage', value: 'Compact nesting design' },
      { label: 'Care', value: 'Dishwasher safe & stain resistant' },
    ],
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);
