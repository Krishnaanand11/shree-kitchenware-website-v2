/**
 * Product Categories for Shree Kitchenware
 * Covers all 8 core retail categories.
 */

export const CATEGORIES = [
  {
    id: 'cookware',
    name: 'Stainless Steel Cookware',
    shortName: 'Cookware',
    description: 'Tri-ply saucepans, heavy-base topes, and classic cooking handis built for even everyday heating.',
    image: './images/triply-saucepan.jpg',
    itemHint: 'Saucepans, Topes & Handis',
  },
  {
    id: 'pressure-cookers',
    name: 'Pressure Cookers',
    shortName: 'Pressure Cookers',
    description: 'Inner-lid and outer-lid stainless steel cookers engineered for dependable daily Indian cooking.',
    image: './images/pressure-cooker-5l.jpg',
    itemHint: '3 L, 5 L & 7.5 L Options',
  },
  {
    id: 'kadai-pans',
    name: 'Kadai and Frying Pans',
    shortName: 'Kadai & Pans',
    description: 'Deep kadais and flat-base sauté pans designed for tadka, curries, stir-fries, and shallow frying.',
    image: './images/deep-kadai.jpg',
    itemHint: 'Deep Kadai & Sauté Pans',
  },
  {
    id: 'dinner-sets',
    name: 'Dinner Sets',
    shortName: 'Dinner Sets',
    description: 'Coordinated dining ensembles suited for everyday family meals, hosting guests, and festive gifting.',
    image: './images/royal-dinner-set.jpg',
    itemHint: '18-Pc & 24-Pc Sets',
  },
  {
    id: 'plates-bowls',
    name: 'Plates and Bowls',
    shortName: 'Plates & Bowls',
    description: 'Nested round thalis, katoris, and serving bowls finished with smooth rolled rims and lasting lustre.',
    image: './images/bhojan-thali.jpg',
    itemHint: 'Thalis, Katoris & Bowls',
  },
  {
    id: 'glasses-jugs',
    name: 'Glasses and Jugs',
    shortName: 'Glasses & Jugs',
    description: 'Graceful serving jugs and coordinated tabletop pourware crafted for clean presentation.',
    image: './images/water-jug.jpg',
    itemHint: 'Water Jugs & Serve Sets',
  },
  {
    id: 'accessories',
    name: 'Kitchen Accessories',
    shortName: 'Accessories',
    description: 'Essential spice boxes, forged serving ladles, and daily tools that bring order to cooking.',
    image: './images/masala-dabba.jpg',
    itemHint: 'Masala Dabba & Ladles',
  },
  {
    id: 'storage',
    name: 'Storage Containers',
    shortName: 'Storage',
    description: 'Double-wall insulated serving boxes and heavy-gauge nesting bowls for tidy kitchens and warm meals.',
    image: './images/roti-casserole.jpg',
    itemHint: 'Insulated Box & Bowls',
  },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((cat) => [cat.id, cat]));
