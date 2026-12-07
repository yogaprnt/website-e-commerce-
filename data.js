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
    name: 'Cotton Lace Kids Cardigan',
    category: 'kids',
    subCategory: 'Girls',
    section: 'tops',
    unitType: 'Warna',
    pcsPerUnit: 3,
    sizeLabel: 'Mix Size (S-M-L)',
    soldOut: false,
    colors: [
      { name: 'Cream', hex: '#F3E2BE' },
      { name: 'Dusty Pink', hex: '#DA5890' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    photoFront: null,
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
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-108',
    sku: '54011',
    name: 'Men UV Hoodie Jacket',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All-Size',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-109',
    sku: '52084',
    name: 'Washed Cotton Long Sleeve Shirt',
    category: 'men',
    subCategory: 'Tops',
    section: 'tops',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'Mix Size (M-XL)',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  },

  // --- MUST HAVE TROUSERS ---
  {
    id: 'prod-201',
    sku: '23011',
    name: 'Stripe Barrel Denim Pants',
    category: 'women',
    subCategory: 'Pants',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'Mix Size (S-XL)',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-202',
    sku: '23045',
    name: 'Wide Leg Pleated Culottes',
    category: 'women',
    subCategory: 'Pants',
    section: 'trousers',
    unitType: 'Warna',
    pcsPerUnit: 4,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [
      { name: 'Black', hex: '#141414' },
      { name: 'Sand', hex: '#EBE1D1' },
      { name: 'Espresso', hex: '#4F2E22' }
    ],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-203',
    sku: '53049 F',
    name: 'Men Barrel Denim Pants',
    category: 'men',
    subCategory: 'Pants',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'Mix Size (29-32)',
    soldOut: false,
    colors: [],
    photoFront: null,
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
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-205',
    sku: '92049',
    name: 'Cotton Lace Midi Skirt',
    category: 'women',
    subCategory: 'Skirts',
    section: 'trousers',
    unitType: 'Warna',
    pcsPerUnit: 5,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [
      { name: 'Ivory', hex: '#F9F7F0' },
      { name: 'Blush', hex: '#F6D5E3' }
    ],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-206',
    sku: '24018',
    name: 'A-Line Linen Maxi Dress',
    category: 'women',
    subCategory: 'Dresses',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-207',
    sku: '25009',
    name: 'Ribbed Activewear Set',
    category: 'women',
    subCategory: 'Activewear',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'Mix Size (S-L)',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-208',
    sku: '26014',
    name: 'Tailored Vest & Pants Set',
    category: 'women',
    subCategory: 'Sets',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 3,
    sizeLabel: 'All size',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  },
  {
    id: 'prod-209',
    sku: '27022',
    name: 'High-Waist Raw Hem Denim',
    category: 'women',
    subCategory: 'Denim',
    section: 'trousers',
    unitType: 'Seri',
    pcsPerUnit: 4,
    sizeLabel: 'Mix Size (27-30)',
    soldOut: false,
    colors: [],
    photoFront: null,
    photoHover: null
  }
];

const STORES = [
  {
    name: 'FLAGSHIP FULL COLLECTION',
    address: 'Alamat Toko Utama Anda — Blok / Lantai / Nomor Toko (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'BRANCH SKIRT & DRESSES',
    address: 'Alamat Cabang 2 — Pusat Grosir / Mall (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'BRANCH DENIM',
    address: 'Alamat Cabang 3 — Lantai / Blok (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'BRANCH PANTS & TROUSERS',
    address: 'Alamat Cabang 4 — Lantai / Blok (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'BRANCH COLLECTION',
    address: 'Alamat Cabang 5 — Lantai / Blok (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'BRANCH MEN',
    address: 'Alamat Cabang 6 — Koleksi Pria (Placeholder)',
    mapsUrl: '#storesSection'
  },
  {
    name: 'BRANCH KIDS',
    address: 'Alamat Cabang 7 — Koleksi Anak (Placeholder)',
    mapsUrl: '#storesSection'
  }
];

const ARTICLES = [
  {
    tag: 'WHOLESALE GUIDE',
    title: 'Cara Memulai Bisnis Fashion Grosir dengan Sistem Per Seri',
    excerpt: 'Panduan lengkap memilih koleksi fast-moving dan mengatur modal awal untuk reseller pemula.'
  },
  {
    tag: 'TREND REPORT',
    title: 'Tren Warna & Siluet Pakaian Wanita yang Paling Dicari Tahun Ini',
    excerpt: 'Mengenal potongan outer, knitwear, dan celana high-waist dengan perputaran stok tercepat.'
  },
  {
    tag: 'PARTNERSHIP',
    title: 'Solusi White Label: Jual Produk Kualitas Butik dengan Brand Sendiri',
    excerpt: 'Bagaimana sistem produksi grosir membantu pemilik butik membangun identitas merek.'
  }
];
