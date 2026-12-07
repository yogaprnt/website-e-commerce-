# Kerangka Website Grosir Fashion (Wireframe Ready)

Struktur website ini dibuat mengikuti kerangka layout dan alur halaman dari referensi `pinkdosewholesale.com`, dengan slot foto dan logo brand yang disiapkan dalam bentuk placeholder agar mudah diganti nanti.

## File Utama
- `index.html` — Struktur utama seluruh section (Navbar, Hero 5-slide, Explore Our Collection, Storytelling 7-slide, Our Favorite Tops, Banner Editorial 1, Must Have Trousers, Banner Editorial 2, Visit Our Stores, Footer, Floating WhatsApp, dan Wholesale Bag Drawer).
- `styles.css` — Tema warna (`#F9F7F0` cream, `#C42C6E` pink, `#333333` charcoal), tipografi (`Playfair Display` & `Lato`), serta layout responsif desktop & mobile.
- `data.js` — Data produk, konfigurasi nama brand & nomor WhatsApp, daftar toko fisik, dan artikel.
- `app.js` — Logika carousel, Quick Add per seri, pilih warna, keranjang grosir (Wholesale Bag), pencarian, dan navigasi kategori (`WOMEN`, `MEN`, `KIDS`, `ABOUT`, `ARTICLES`).

## Cara Memasukkan Foto Brand Nanti
1. Buat folder `assets/` di folder project ini dan masukkan foto logo, banner hero, kategori, dan produk Anda.
2. Untuk produk: isi properti `photoFront` dan `photoHover` di `data.js` (contoh: `'assets/produk-1-depan.jpg'`).
3. Untuk logo, hero slide, banner editorial, dan peta toko: ganti elemen `.photo-placeholder` di `index.html` dengan tag `<img src="assets/..." alt="..." />`.
4. Ubah `brandName`, `whatsappNumber`, dan `STORES` di `data.js` sesuai data toko Anda.
