// ============================================================================
// BRAND CONFIGURATION & CATALOG DATA — Shop.at.akara (E-Commerce)
// ============================================================================

const BRAND_CONFIG = {
  brandName: 'Shop.at.akara',
  whatsappNumber: '6285714655224', // Format internasional tanpa "+" (+62 857-1465-5224)
  email: 'hello@shopatakara.com',
  mapsUrl: 'https://maps.app.goo.gl/f9NX58KeCgY4eb767'
};

const PRODUCTS = [
  // --- WOMEN COLLECTION (Featured & New Arrivals) ---
  {
    id: 'prod-101',
    sku: 'AKR-01',
    name: 'Cesya Stripe Embroidery Shirt Cotton',
    category: 'women',
    subCategory: 'Tops',
    section: 'tops',
    price: 179000,
    badgeLabel: 'New Arrival',
    sizeLabel: 'LD 124 • P 74',
    material: 'Cotton Embroidery',
    soldOut: false,
    colors: [
      { name: 'White Khaki', hex: '#DFCEAF' },
      { name: 'White Black', hex: '#2B2C30' },
      { name: 'White Blue', hex: '#385A8C' }
    ],
    photoFront: 'assets/products/botanical-stripe-shirt.jpg',
    photoHover: null
  },
  {
    id: 'prod-102',
    sku: 'AKR-02',
    name: 'Sheva Stripe Shirt Cotton',
    category: 'women',
    subCategory: 'Tops',
    section: 'tops',
    price: 129000,
    badgeLabel: 'Best Seller',
    sizeLabel: 'LD 120–128 • P 58',
    material: 'Soft Cotton Stripe',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#232326' },
      { name: 'Grey', hex: '#9A9EA4' },
      { name: 'Blue', hex: '#7A99BD' },
      { name: 'Cream', hex: '#D6E2D8' }
    ],
    photoFront: 'assets/products/classic-stripe-shirt.jpg',
    photoHover: null
  },
  {
    id: 'prod-103',
    sku: 'AKR-03',
    name: 'Asha Stripe O Neck Top Knit',
    category: 'women',
    subCategory: 'Tops',
    section: 'tops',
    price: 144000,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'LD 110–160 • P 60',
    material: 'Premium Knit',
    soldOut: false,
    colors: [
      { name: 'Black Cream Blue', hex: '#1B222C' },
      { name: 'Grey Cream Black', hex: '#9B9CA2' },
      { name: 'Espresso Cream Pink', hex: '#4B282C' }
    ],
    photoFront: 'assets/products/striped-knit-sweater.jpg',
    photoHover: null
  },
  {
    id: 'prod-104',
    sku: 'AKR-04',
    name: 'Aluna Cardigan Knit',
    category: 'women',
    subCategory: 'Outers',
    section: 'tops',
    price: 172000,
    badgeLabel: 'New Arrival',
    sizeLabel: 'LD 100–140 • P 58',
    material: 'Embellished Knit',
    soldOut: false,
    colors: [
      { name: 'Pink', hex: '#D8978A' },
      { name: 'Blue', hex: '#98ACC5' },
      { name: 'BW', hex: '#F3EEE0' },
      { name: 'Dark Grey', hex: '#292B30' }
    ],
    photoFront: 'assets/products/sequin-knit-cardigan.jpg',
    photoHover: null
  },
  {
    id: 'prod-105',
    sku: 'AKR-05',
    name: 'Hyve Polka Peplum Knit',
    category: 'women',
    subCategory: 'Outers',
    section: 'tops',
    price: 168000,
    badgeLabel: 'Best Seller',
    sizeLabel: 'LD 86–120 • P 57',
    material: 'Soft Knit',
    soldOut: false,
    colors: [
      { name: 'Gray Black', hex: '#888B91' },
      { name: 'Espresso Blue', hex: '#543834' },
      { name: 'Black Cream', hex: '#171719' }
    ],
    photoFront: 'assets/products/polka-dot-cardigan.jpg',
    photoHover: null
  },
  {
    id: 'prod-106',
    sku: 'AKR-06',
    name: 'Pastel Cable Knit Kids Cardigan',
    category: 'kids',
    subCategory: 'Girls',
    section: 'tops',
    price: null,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'Mix Size (S–L)',
    material: 'Cable Knit',
    soldOut: false,
    colors: [
      { name: 'Sage Grey', hex: '#9DA39D' },
      { name: 'Dusty Rose', hex: '#C7A9A7' }
    ],
    photoFront: 'assets/products/kids-knit-cardigan.png',
    photoHover: null
  },
  {
    id: 'prod-107',
    sku: 'AKR-07',
    name: 'Leather Collar Boxy Work Jacket',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    price: null,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'All Size',
    material: 'Cotton Canvas',
    soldOut: false,
    colors: [
      { name: 'Cream', hex: '#E5DDD0' },
      { name: 'Charcoal', hex: '#3B3C3E' },
      { name: 'Dark Grey', hex: '#565552' }
    ],
    photoFront: 'assets/products/leather-collar-work-jacket.png',
    photoHover: null
  },
  {
    id: 'prod-108',
    sku: 'AKR-08',
    name: 'Men UV Zip Hoodie Jacket',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    price: null,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'All Size',
    material: 'UV Light Fabric',
    soldOut: false,
    colors: [
      { name: 'Charcoal', hex: '#4B4E52' },
      { name: 'Sage Mist', hex: '#BCCAC8' }
    ],
    photoFront: 'assets/products/men-uv-hoodie-jacket.png',
    photoHover: null
  },
  {
    id: 'prod-109',
    sku: 'AKR-09',
    name: 'Washed Cotton Long Sleeve Tee',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    price: null,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'M–XL',
    material: 'Combed Cotton',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#1C1D20' },
      { name: 'Slate Blue', hex: '#394D65' },
      { name: 'Burgundy', hex: '#471C21' }
    ],
    photoFront: 'assets/products/men-long-sleeve-cotton.png',
    photoHover: null
  },

  // --- BOTTOMS & CURATED OUTERS ---
  {
    id: 'prod-203',
    sku: 'AKR-10',
    name: 'Men Barrel Denim Pants',
    category: 'men',
    subCategory: 'Pants',
    section: 'trousers',
    price: null,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'Size 29–32',
    material: 'Denim Twill',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#1B1C20' },
      { name: 'Dark Indigo', hex: '#233144' },
      { name: 'Off White', hex: '#EDEAE0' }
    ],
    photoFront: 'assets/products/men-barrel-denim-pants.png',
    photoHover: null
  },
  {
    id: 'prod-204',
    sku: 'AKR-11',
    name: 'Boys Cotton Short Pants',
    category: 'kids',
    subCategory: 'Boys',
    section: 'trousers',
    price: null,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'Size 110–150',
    material: 'Soft Cotton',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#1D1E22' },
      { name: 'Cobalt Blue', hex: '#3353A4' },
      { name: 'Orange', hex: '#EB7D42' },
      { name: 'Yellow', hex: '#EED258' }
    ],
    photoFront: 'assets/products/boys-cotton-short-pants.png',
    photoHover: null
  },
  {
    id: 'prod-205',
    sku: 'AKR-04B',
    name: 'Aluna Cardigan Knit (Bundle Look)',
    category: 'women',
    subCategory: 'Outers',
    section: 'trousers',
    price: 172000,
    badgeLabel: 'Best Seller',
    sizeLabel: 'LD 100–140 • P 58',
    material: 'Embellished Knit',
    soldOut: false,
    colors: [
      { name: 'Pink', hex: '#D8978A' },
      { name: 'Blue', hex: '#98ACC5' },
      { name: 'BW', hex: '#F3EEE0' },
      { name: 'Dark Grey', hex: '#292B30' }
    ],
    photoFront: 'assets/products/sequin-knit-cardigan.jpg',
    photoHover: 'assets/products/polka-dot-cardigan.jpg'
  },
  {
    id: 'prod-206',
    sku: 'AKR-05B',
    name: 'Hyve Polka Peplum Knit (Edition)',
    category: 'women',
    subCategory: 'Outers',
    section: 'trousers',
    price: 168000,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'LD 86–120 • P 57',
    material: 'Soft Knit',
    soldOut: false,
    colors: [
      { name: 'Gray Black', hex: '#888B91' },
      { name: 'Espresso Blue', hex: '#543834' },
      { name: 'Black Cream', hex: '#171719' }
    ],
    photoFront: 'assets/products/polka-dot-cardigan.jpg',
    photoHover: 'assets/products/sequin-knit-cardigan.jpg'
  },
  {
    id: 'prod-207',
    sku: 'AKR-01B',
    name: 'Cesya Stripe Embroidery (Lookbook)',
    category: 'women',
    subCategory: 'Tops',
    section: 'trousers',
    price: 179000,
    badgeLabel: 'New Arrival',
    sizeLabel: 'LD 124 • P 74',
    material: 'Cotton Embroidery',
    soldOut: false,
    colors: [
      { name: 'White Khaki', hex: '#DFCEAF' },
      { name: 'White Black', hex: '#2B2B2B' },
      { name: 'White Blue', hex: '#385A8C' }
    ],
    photoFront: 'assets/products/botanical-stripe-shirt.jpg',
    photoHover: 'assets/products/classic-stripe-shirt.jpg'
  }
];

const STORES = [
  {
    name: 'SHOP.AT.AKARA — MAIN STORE',
    address: 'Shop.at.akara (Klik Visit / Get Directions untuk buka Google Maps)',
    mapsUrl: 'https://maps.app.goo.gl/f9NX58KeCgY4eb767'
  },
  {
    name: 'ONLINE ORDER & WHATSAPP',
    address: 'Pemesanan langsung via Website & WhatsApp Admin (+62 857-1465-5224)',
    mapsUrl: 'https://wa.me/6285714655224'
  }
];

const ARTICLES = [
  {
    tag: 'STYLE GUIDE',
    title: 'Mix & Match Cesya & Sheva Stripe Shirt untuk Gaya Kerja dan Kasual',
    excerpt: 'Inspirasi memadukan kemeja katun garis dengan celana bahan maupun denim untuk tampilan effortless seharian.',
    photo: 'assets/products/botanical-stripe-shirt.jpg'
  },
  {
    tag: 'NEW DROP',
    title: 'Aluna Cardigan Knit & Hyve Polka Peplum: Koleksi Rajut Lembut Shop.at.akara',
    excerpt: 'Kenali detail bahan knit yang nyaman dipakai di cuaca tropis sekaligus memberi kesan rapi dan feminin.',
    photo: 'assets/products/sequin-knit-cardigan.jpg'
  },
  {
    tag: 'CARE TIPS',
    title: 'Cara Merawat Baju Rajut & Bordir Katun agar Awet dan Tidak Mudah Melar',
    excerpt: 'Tips sederhana mencuci, menjemur, dan menyimpan koleksi rajut serta kemeja bordir favorit Anda.',
    photo: 'assets/products/polka-dot-cardigan.jpg'
  }
];
