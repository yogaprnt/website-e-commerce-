// ============================================================================
// BRAND CONFIGURATION & CATALOG DATA — Shop.at.akara (E-Commerce)
// ============================================================================

const BRAND_CONFIG = {
  brandName: 'Shop.at.akara',
  whatsappNumber: '6282241483576', // Format internasional tanpa "+" (+62 822-4148-3576)
  email: 'hello@shopatakara.com',
  mapsUrl: 'https://maps.app.goo.gl/wAJU3Rh9uc3EnYqD6'
};

const PRODUCTS = [
  // --- 6 CURATED SIGNATURE PRODUCTS ---
  {
    id: 'prod-101',
    sku: 'AKR-01',
    name: 'Cesya Stripe Embroidery Shirt Cotton',
    category: 'product',
    subCategory: 'Shirts',
    section: 'shirts',
    price: 169000,
    badgeLabel: 'New Arrival',
    sizeLabel: 'LD 124 • P 74',
    material: 'Cotton Embroidery',
    description:
      'Kemeja stripe dengan detail bordir motif floral yang artistik di bagian depan. Dibuat dari bahan cotton yang adem, nyaman, dan menyerap keringat, cocok dipakai seharian. Potongan longgar membuat tampilan santai tapi tetap rapi, bisa dipakai untuk kerja, kuliah, maupun hangout.',
    soldOut: false,
    colors: [
      { name: 'White Khaki', hex: '#DFCEAF', photo: 'assets/Katalog-warna/Cesya cream.png' },
      { name: 'White Black', hex: '#2B2C30', photo: 'assets/Katalog-warna/Cesya green.png' },
      { name: 'White Blue', hex: '#385A8C', photo: 'assets/Katalog-warna/Cesya blue.png' }
    ],
    photoFront: 'assets/products/botanical-stripe-shirt.jpg',
    photoCollection: 'assets/collections/CESYA STRIPE EMBROIDERY SHIRT COTTON.jpeg',
    photoHover: 'assets/collections/CESYA STRIPE EMBROIDERY SHIRT COTTON.jpeg'
  },
  {
    id: 'prod-102',
    sku: 'AKR-02',
    name: 'Sheva Stripe Shirt Cotton',
    category: 'product',
    subCategory: 'Shirts',
    section: 'shirts',
    price: 129000,
    badgeLabel: 'Best Seller',
    sizeLabel: 'LD 120–128 • P 58',
    material: 'Soft Cotton Stripe',
    description:
      'Kemeja stripe simpel dan timeless yang wajib ada di lemari. Berbahan cotton yang lembut dan adem, dengan model oversize yang jatuh dan nyaman di badan. Mudah dipadukan dengan celana jeans, rok, maupun dipakai sebagai outer.',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#232326', photo: 'assets/Katalog-warna/Sheva Taupe Stripe.png' },
      { name: 'Grey', hex: '#9A9EA4', photo: 'assets/Katalog-warna/Sheva Grey Stripe.png' },
      { name: 'Blue', hex: '#7A99BD', photo: 'assets/Katalog-warna/Sheva Blue Stripe.png' },
      { name: 'Cream', hex: '#D6E2D8', photo: 'assets/Katalog-warna/Sheva Green.png' }
    ],
    photoFront: 'assets/products/classic-stripe-shirt.jpg',
    photoCollection: 'assets/collections/SHEVA STRIPE SHIRT COTTON.jpeg',
    photoHover: 'assets/collections/SHEVA STRIPE SHIRT COTTON.jpeg'
  },
  {
    id: 'prod-103',
    sku: 'AKR-03',
    name: 'Asha Stripe O Neck Top Knit',
    category: 'product',
    subCategory: 'Knitwear',
    section: 'knitwear',
    price: 144000,
    badgeLabel: 'Ready Stock',
    sizeLabel: 'LD 110–160 • P 60',
    material: 'Premium Knit',
    description:
      'Atasan rajut dengan motif stripe warna-warni yang playful dan stylish. Memakai kerah bulat (o-neck) yang simpel, dengan bahan knit yang lembut, tidak gatal, dan nyaman dipakai. Cocok untuk tampilan casual sehari-hari dan mudah dipadukan dengan bawahan apa saja.',
    soldOut: false,
    colors: [
      { name: 'Black Cream Blue', hex: '#1B222C', photo: 'assets/Katalog-warna/ASHA STRIPE black.png' },
      { name: 'Grey Cream Black', hex: '#9B9CA2', photo: 'assets/Katalog-warna/ASHA STRIPE grey.png' },
      { name: 'Espresso Cream Pink', hex: '#4B282C', photo: 'assets/Katalog-warna/ASHA STRIPE  Cream Pink.png' }
    ],
    photoFront: 'assets/products/striped-knit-sweater.jpg',
    photoCollection: 'assets/collections/ASHA STRIPE O NECK TOP KNIT.jpeg',
    photoHover: 'assets/collections/ASHA STRIPE O NECK TOP KNIT.jpeg'
  },
  {
    id: 'prod-104',
    sku: 'AKR-04',
    name: 'Aluna Cardigan Knit',
    category: 'product',
    subCategory: 'Knitwear',
    section: 'knitwear',
    price: 172000,
    badgeLabel: 'New Arrival',
    sizeLabel: 'LD 100–140 • P 58',
    material: 'Embellished Knit',
    description:
      'Cardigan rajut manis dengan aksesori payet berkilau di bagian dada yang memberi kesan feminin dan elegan. Bahan knit lembut dan stretchy, nyaman dipakai dan tidak mudah melar. Bisa dipakai sebagai outer atau atasan, cocok untuk ke kantor, acara santai, hingga dinner.',
    soldOut: false,
    colors: [
      { name: 'Pink', hex: '#D8978A', photo: 'assets/Katalog-warna/Aluna cardigan pink.png' },
      { name: 'Blue', hex: '#98ACC5', photo: 'assets/Katalog-warna/Aluna cardigan blue.png' },
      { name: 'BW', hex: '#F3EEE0', photo: 'assets/Katalog-warna/Aluna cardigan cream.png' },
      { name: 'Dark Grey', hex: '#292B30', photo: 'assets/Katalog-warna/Aluna cardigan hitam.png' }
    ],
    photoFront: 'assets/products/sequin-knit-cardigan.jpg',
    photoCollection: 'assets/collections/Aluna Cardigan Knit.jpeg',
    photoHover: 'assets/collections/Aluna Cardigan Knit.jpeg'
  },
  {
    id: 'prod-105',
    sku: 'AKR-05',
    name: 'Hyve Polka Peplum Knit',
    category: 'product',
    subCategory: 'Knitwear',
    section: 'knitwear',
    price: 168000,
    badgeLabel: 'Best Seller',
    sizeLabel: 'LD 86–120 • P 57',
    material: 'Soft Knit',
    description:
      'Atasan rajut motif polkadot dengan list kontras di bagian kerah dan ujung lengan. Model peplum memberikan siluet yang manis dan feminin. Bahan knit halus, ringan, dan nyaman, dengan kancing depan yang membuat tampilan makin rapi dan classy.',
    soldOut: false,
    colors: [
      { name: 'Gray Black', hex: '#888B91', photo: 'assets/Katalog-warna/Hyve Polka Grey.png' },
      { name: 'Espresso Blue', hex: '#543834', photo: 'assets/Katalog-warna/Hyve Polka Coklat.png' },
      { name: 'Black Cream', hex: '#171719', photo: 'assets/Katalog-warna/Hyve Polka Black.png' }
    ],
    photoFront: 'assets/products/polka-dot-cardigan.jpg',
    photoCollection: 'assets/collections/Hyve Polka Peplum.jpeg',
    photoHover: 'assets/collections/Hyve Polka Peplum.jpeg'
  },
  {
    id: 'prod-106',
    sku: 'AKR-06',
    name: 'Publix Leather Collar "Shirt"',
    category: 'product',
    subCategory: 'Shirts',
    section: 'shirts',
    price: 169000,
    badgeLabel: 'New Arrival',
    sizeLabel: 'M, L, XL',
    sizes: ['M', 'L', 'XL'],
    material: 'Cotton Twill & Leather Collar',
    description:
      'Kemeja berlengan pendek bergaya modern workwear dengan kerah kulit kontras, resleting depan penuh, dan dua saku dada berkancing snap. Tersedia ukuran M, L, XL dalam pilihan warna Black dan Cream yang rapi untuk gaya kasual maupun semi-formal.',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#232326', photo: 'assets/Katalog-warna/Publix Leather Collar blackShirt.png' },
      { name: 'Cream', hex: '#E5DDD0', photo: 'assets/Katalog-warna/Publix Leather Collar Cream Shirt.png' }
    ],
    photoFront: 'assets/products/publix-leather-collar-shirt.jpg',
    photoCollection: 'assets/collections/Publix Leather Collar.png',
    photoHover: 'assets/collections/Publix Leather Collar.png'
  }
];

const STORES = [
  {
    name: 'SHOP.AT.AKARA — MAIN STORE',
    address: 'Shop.at.akara (Klik Visit / Get Directions untuk buka Google Maps)',
    mapsUrl: 'https://maps.app.goo.gl/wAJU3Rh9uc3EnYqD6'
  },
  {
    name: 'ONLINE ORDER & WHATSAPP',
    address: 'Pemesanan langsung via Website & WhatsApp Admin (+62 822‑4148‑3576)',
    mapsUrl: 'https://wa.me/6282241483576'
  }
];

const ARTICLES = [
  {
    tag: 'STYLE GUIDE',
    productId: 'prod-101',
    title: 'CESYA STRIPE EMBROIDERY SHIRT COTTON',
    excerpt: 'Kemeja stripe dengan detail bordir motif floral yang artistik di bagian depan. Dibuat dari bahan cotton yang adem, nyaman, dan menyerap keringat, cocok dipakai seharian. Potongan longgar membuat tampilan santai tapi tetap rapi, bisa dipakai untuk kerja, kuliah, maupun hangout.',
    photo: 'assets/products/botanical-stripe-shirt.jpg'
  },
  {
    tag: 'NEW DROP',
    productId: 'prod-104',
    title: 'Aluna Cardigan Knit',
    excerpt: 'Cardigan rajut manis dengan aksesori payet berkilau di bagian dada yang memberi kesan feminin dan elegan. Bahan knit lembut dan stretchy, nyaman dipakai dan tidak mudah melar. Bisa dipakai sebagai outer atau atasan, cocok untuk ke kantor, acara santai, hingga dinner.',
    photo: 'assets/products/sequin-knit-cardigan.jpg'
  },
  {
    tag: 'BEST SELLER',
    productId: 'prod-105',
    title: 'Hyve Polka Peplum',
    excerpt: 'Atasan rajut motif polkadot dengan list kontras di bagian kerah dan ujung lengan. Model peplum memberikan siluet yang manis dan feminin. Bahan knit halus, ringan, dan nyaman, dengan kancing depan yang membuat tampilan makin rapi dan classy.',
    photo: 'assets/products/polka-dot-cardigan.jpg'
  },
  {
    tag: 'KNIT EDIT',
    productId: 'prod-103',
    title: 'ASHA STRIPE O NECK TOP KNIT',
    excerpt: 'Atasan rajut dengan motif stripe warna-warni yang playful dan stylish. Memakai kerah bulat (o neck) yang simpel, dengan bahan knit yang lembut, tidak gatal, dan nyaman dipakai. Cocok untuk tampilan casual sehari-hari dan mudah dipadukan dengan bawahan apa saja.',
    photo: 'assets/products/striped-knit-sweater.jpg'
  },
  {
    tag: 'DAILY CLASSIC',
    productId: 'prod-102',
    title: 'SHEVA STRIPE SHIRT COTTON',
    excerpt: 'Kemeja stripe simpel dan timeless yang wajib ada di lemari. Berbahan cotton yang lembut dan adem, dengan model oversize yang jatuh dan nyaman di badan. Mudah dipadukan dengan celana jeans, rok, maupun dipakai sebagai outer.',
    photo: 'assets/products/classic-stripe-shirt.jpg'
  },
  {
    tag: 'NEW DROP',
    productId: 'prod-106',
    title: 'PUBLIX LEATHER COLLAR "SHIRT"',
    excerpt: 'Kemeja lengan pendek bergaya modern workwear dengan aksen kerah leather kontras, resleting depan, dan saku dada ganda. Hadir dalam ukuran M, L, XL dengan pilihan warna Black dan Cream.',
    photo: 'assets/products/publix-leather-collar-shirt.jpg'
  }
];
