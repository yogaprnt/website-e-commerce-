// ============================================================================
// BRAND CONFIGURATION & CATALOG DATA
// Ganti nama brand, nomor WhatsApp, daftar toko, dan path foto nanti di sini.
// ============================================================================

const BRAND_CONFIG = {
  brandName: 'MonSkuyy Clothing Co.',
  whatsappNumber: '6285714655224', // Format internasional tanpa "+" (+62 857-1465-5224)
  email: 'hello@monskuyy.com'
};

const PRODUCTS = [
  // --- OUR FAVORITE TOPS ---
  {
    id: 'prod-101',
    sku: '15057',
    name: 'Botanical Applique Striped Shirt',
    category: 'women',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/botanical-stripe-shirt.jpg',
    photoHover: null
  },
  {
    id: 'prod-102',
    sku: '1735',
    name: 'Classic Poplin Striped Shirt',
    category: 'women',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/classic-stripe-shirt.jpg',
    photoHover: null
  },
  {
    id: 'prod-103',
    sku: '17080',
    name: 'Colorblock Striped Knit Sweater',
    category: 'women',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/striped-knit-sweater.jpg',
    photoHover: null
  },
  {
    id: 'prod-104',
    sku: '17164',
    name: 'Sequin Embellished Knit Cardigan',
    category: 'women',
    subCategory: 'Outers',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/sequin-knit-cardigan.jpg',
    photoHover: null
  },
  {
    id: 'prod-105',
    sku: '17210',
    name: 'Polka Dot Ribbed Knit Cardigan',
    category: 'women',
    subCategory: 'Outers',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/polka-dot-cardigan.jpg',
    photoHover: null
  },
  {
    id: 'prod-106',
    sku: '81242',
    name: 'Pastel Cable Knit Kids Cardigan',
    category: 'kids',
    subCategory: 'Girls',
    section: 'tops',
    unitType: 'Warna',
    pcsPerUnit: 2,
    sizeLabel: 'Mix Size (S-M-L)',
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
    sku: '52097',
    name: 'Leather Collar Boxy Work Jacket',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/leather-collar-work-jacket.png',
    photoHover: null
  },
  {
    id: 'prod-108',
    sku: '54011',
    name: 'Men UV Zip Hoodie Jacket',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 2,
    sizeLabel: 'All-Size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/men-uv-hoodie-jacket.png',
    photoHover: null
  },
  {
    id: 'prod-109',
    sku: '52084',
    name: 'Washed Cotton Long Sleeve Tee',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'Mix Size (M-XL)',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/men-long-sleeve-cotton.png',
    photoHover: null
  },

  // --- MUST HAVE BOTTOMS & OUTERS ---
  {
    id: 'prod-203',
    sku: '53049 F',
    name: 'Men Barrel Denim Pants',
    category: 'men',
    subCategory: 'Pants',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'Mix Size (29-32)',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/men-barrel-denim-pants.png',
    photoHover: null
  },
  {
    id: 'prod-204',
    sku: '91093 F',
    name: 'Boys Cotton Short Pants',
    category: 'kids',
    subCategory: 'Boys',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'Mix Size (110-150)',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/boys-cotton-short-pants.png',
    photoHover: null
  },
  {
    id: 'prod-205',
    sku: '52097 B',
    name: 'Boxy Work Jacket & Barrel Look',
    category: 'men',
    subCategory: 'Tops',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/leather-collar-work-jacket.png',
    photoHover: 'assets/products/men-barrel-denim-pants.png'
  },
  {
    id: 'prod-206',
    sku: '17164 S',
    name: 'Embellished Knit Cardigan Series',
    category: 'women',
    subCategory: 'Outers',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/sequin-knit-cardigan.jpg',
    photoHover: 'assets/products/polka-dot-cardigan.jpg'
  },
  {
    id: 'prod-207',
    sku: '15057 S',
    name: 'Striped Poplin & Applique Bundle',
    category: 'women',
    subCategory: 'Tops',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: 'assets/products/botanical-stripe-shirt.jpg',
    photoHover: 'assets/products/classic-stripe-shirt.jpg'
  }
];

const STORES = [
  {
    name: 'MONSKUYY FLAGSHIP COLLECTION',
    address: 'Alamat Toko Utama Anda — Blok / Lantai / Nomor Toko (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'MONSKUYY WOMEN & KNITWEAR',
    address: 'Alamat Cabang 2 — Pusat Grosir / Mall (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'MONSKUYY DENIM & PANTS',
    address: 'Alamat Cabang 3 — Lantai / Blok (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'MONSKUYY OUTERWEAR',
    address: 'Alamat Cabang 4 — Lantai / Blok (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'MONSKUYY MEN',
    address: 'Alamat Cabang 5 — Koleksi Pria (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'MONSKUYY KIDS',
    address: 'Alamat Cabang 6 — Koleksi Anak (Placeholder)',
    mapsUrl: '#storesSection'
  }
];

const ARTICLES = [
  {
    tag: 'WHOLESALE GUIDE',
    title: 'Cara Memulai Bisnis Fashion Grosir dengan Sistem Per Seri',
    excerpt: 'Panduan lengkap memilih koleksi fast-moving dan mengatur modal awal untuk reseller pemula.',
    photo: 'assets/products/classic-stripe-shirt.jpg'
  },
  {
    tag: 'TREND REPORT',
    title: 'Tren Warna & Siluet Cardigan Knitwear Paling Dicari Tahun Ini',
    excerpt: 'Mengenal potongan outer, cardigan payet, dan motif polkadot dengan perputaran stok tercepat.',
    photo: 'assets/products/sequin-knit-cardigan.jpg'
  },
  {
    tag: 'PARTNERSHIP',
    title: 'Solusi White Label: Jual Produk Kualitas Butik dengan Brand Sendiri',
    excerpt: 'Bagaimana sistem produksi grosir membantu pemilik butik membangun identitas merek.',
    photo: 'assets/products/leather-collar-work-jacket.png'
  }
];
