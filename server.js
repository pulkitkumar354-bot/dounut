// ─────────────────────────────────────────────────────────────────────────────
//  DOUNUT BACKEND  –  server.js
//  Run:   node server.js
//  Admin: http://localhost:3000/admin.html
//  Site:  http://localhost:3000/
// ─────────────────────────────────────────────────────────────────────────────
//
//  INSTALL ONCE:
//    npm init -y && npm install express cors multer
//
// ─────────────────────────────────────────────────────────────────────────────

const ADMIN = {
  username: 'pulkit354@gmail.com',
  password: 'Pulkit@0209'
};

const express = require('express');
const cors    = require('cors');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');

const app  = express();
const PORT = 3000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── Flat-file DB ──────────────────────────────────────────────────────────────
const DATA        = path.join(__dirname, 'data');
const P_FILE      = path.join(DATA, 'products.json');
const S_FILE      = path.join(DATA, 'slides.json');
const O_FILE      = path.join(DATA, 'orders.json');
const U_FILE      = path.join(DATA, 'users.json');
const CFG_FILE    = path.join(DATA, 'config.json');

if (!fs.existsSync(DATA))                    fs.mkdirSync(DATA, { recursive: true });
if (!fs.existsSync(path.join(__dirname, 'uploads'))) fs.mkdirSync(path.join(__dirname, 'uploads'));

const DEFAULT_PRODUCTS = [
  { id: 1, name: "Floral Maxi Dress", description: "Elegant floral print maxi dress, perfect for summer outings.", price: 1299, originalPrice: 2499, category: "women", rating: 4.5, reviews: 128, stock: 45, badge: "Hot", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400", subImages: [] },
  { id: 2, name: "Slim Fit Chinos", description: "Classic slim-fit chinos in stretch cotton. Versatile and comfortable.", price: 999, originalPrice: 1799, category: "men", rating: 4.3, reviews: 87, stock: 60, badge: "Sale", image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400", subImages: [] },
  { id: 3, name: "Wireless Noise-Cancelling Headphones", description: "Premium over-ear headphones with active noise cancellation and 30h battery.", price: 4999, originalPrice: 8999, category: "electronics", rating: 4.7, reviews: 312, stock: 20, badge: "Best", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", subImages: [] },
  { id: 4, name: "Scented Soy Candle Set", description: "Set of 3 hand-poured soy candles with calming lavender, vanilla and cedar scents.", price: 799, originalPrice: 1199, category: "home", rating: 4.6, reviews: 54, stock: 80, badge: "", image: "https://images.unsplash.com/photo-1602523961358-f9f03dd557db?w=400", subImages: [] },
  { id: 5, name: "Organic Muesli 1kg", description: "Nutritious organic muesli with rolled oats, nuts, seeds and dried fruits.", price: 349, originalPrice: 499, category: "groceries", rating: 4.4, reviews: 201, stock: 150, badge: "New", image: "https://images.unsplash.com/photo-1517686748843-bb360cfc62b3?w=400", subImages: [] },
  { id: 6, name: "Oversized Graphic Tee", description: "100% cotton oversized tee with bold artistic print. Unisex fit.", price: 599, originalPrice: 999, category: "men", rating: 4.2, reviews: 176, stock: 90, badge: "Sale", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400", subImages: [] },
  { id: 7, name: "Smart 4K LED TV 43\"", description: "43-inch 4K UHD Smart TV with Dolby Vision, built-in Wi-Fi and streaming apps.", price: 24999, originalPrice: 39999, category: "electronics", rating: 4.8, reviews: 95, stock: 15, badge: "Hot", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400", subImages: [] },
  { id: 8, name: "Bohemian Throw Pillow Set", description: "Set of 4 decorative throw pillows with boho patterns. Covers are removable.", price: 1199, originalPrice: 1799, category: "home", rating: 4.5, reviews: 43, stock: 35, badge: "", image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400", subImages: [] },
  { id: 9, name: "Cold Brew Coffee Kit", description: "Everything you need to make smooth cold brew at home. 1L glass carafe included.", price: 899, originalPrice: 1399, category: "groceries", rating: 4.3, reviews: 88, stock: 55, badge: "New", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400", subImages: [] },
  { id: 10, name: "Ankle Strap Heels", description: "Strappy block-heel sandals in genuine leather. Available in black and nude.", price: 2299, originalPrice: 3499, category: "women", rating: 4.4, reviews: 67, stock: 28, badge: "", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400", subImages: [] }
];



const DEFAULT_SLIDES = [
  { id: 1, label: "New Season Arrivals", url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200", link: "/" },
  { id: 2, label: "Electronics Sale", url: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1200", link: "/electronics" },
  { id: 3, label: "Home & Living", url: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200", link: "/home" }
];

function initFile(file, def) {
  if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify(def, null, 2));
}
initFile(P_FILE,   DEFAULT_PRODUCTS);
initFile(S_FILE,   DEFAULT_SLIDES);
initFile(O_FILE,   []);
initFile(U_FILE,   [{ id: 1, name: "Demo User", phone: "9999999999", email: "demo@dounut.com", addresses: [], createdAt: new Date().toISOString() }]);
initFile(CFG_FILE, { siteName: 'Dounut', tagline: 'Shop everything you love', navColor: '#1a0a2e', accentColor: '#c084fc', btnColor: '#7c3aed' });

const read  = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const write = (f, d) => fs.writeFileSync(f, JSON.stringify(d, null, 2));

// ── Multer ────────────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename:    (req, file, cb) => cb(null, Date.now() + '-' + Math.random().toString(36).slice(2) + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (r, f, cb) => cb(null, /image/.test(f.mimetype)) });

// ═══════════════════════════════════════════════════════════════════════════════
//  PRODUCTS
// ═══════════════════════════════════════════════════════════════════════════════
app.get('/api/products', (req, res) => {
  let prods = read(P_FILE);
  const { category, search, sort, minPrice, maxPrice } = req.query;
  if (category && category !== 'all') prods = prods.filter(p => p.category === category);
  if (search) {
    const q = search.toLowerCase();
    prods = prods.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  if (minPrice) prods = prods.filter(p => p.price >= Number(minPrice));
  if (maxPrice) prods = prods.filter(p => p.price <= Number(maxPrice));
  if (sort === 'price-asc')  prods.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') prods.sort((a, b) => b.price - a.price);
  if (sort === 'rating')     prods.sort((a, b) => b.rating - a.rating);
  if (sort === 'newest')     prods.sort((a, b) => b.id - a.id);
  res.json(prods);
});

app.get('/api/products/:id', (req, res) => {
  const p = read(P_FILE).find(p => p.id === Number(req.params.id));
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.post('/api/products', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'subImages', maxCount: 5 }]), (req, res) => {
  const prods = read(P_FILE);
  const b = req.body;
  const prod = {
    id:            Date.now(),
    name:          b.name || '',
    description:   b.description || '',
    price:         Number(b.price) || 0,
    originalPrice: Number(b.originalPrice) || 0,
    category:      b.category || 'women',
    rating:        Number(b.rating) || 0,
    reviews:       Number(b.reviews) || 0,
    stock:         Number(b.stock) || 0,
    badge:         b.badge || '',
    image:         req.files?.image ? `/uploads/${req.files.image[0].filename}` : (b.image || ''),
    subImages:     req.files?.subImages ? req.files.subImages.map(f => `/uploads/${f.filename}`) : (b.subImages ? JSON.parse(b.subImages) : [])
  };
  prods.push(prod);
  write(P_FILE, prods);
  res.status(201).json(prod);
});

app.put('/api/products/:id', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'subImages', maxCount: 5 }]), (req, res) => {
  const prods = read(P_FILE);
  const idx = prods.findIndex(p => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const b = req.body, ex = prods[idx];
  prods[idx] = {
    ...ex,
    name:          b.name ?? ex.name,
    description:   b.description ?? ex.description,
    price:         b.price ? Number(b.price) : ex.price,
    originalPrice: b.originalPrice ? Number(b.originalPrice) : ex.originalPrice,
    category:      b.category ?? ex.category,
    rating:        b.rating ? Number(b.rating) : ex.rating,
    reviews:       b.reviews ? Number(b.reviews) : ex.reviews,
    stock:         b.stock ? Number(b.stock) : ex.stock,
    badge:         b.badge ?? ex.badge,
    image:         req.files?.image ? `/uploads/${req.files.image[0].filename}` : (b.image ?? ex.image),
    subImages:     req.files?.subImages ? req.files.subImages.map(f => `/uploads/${f.filename}`) : (b.subImages ? JSON.parse(b.subImages) : ex.subImages)
  };
  write(P_FILE, prods);
  res.json(prods[idx]);
});

app.delete('/api/products/:id', (req, res) => {
  let prods = read(P_FILE);
  const prod = prods.find(p => p.id === Number(req.params.id));
  if (!prod) return res.status(404).json({ error: 'Not found' });
  [prod.image, ...(prod.subImages || [])].forEach(img => {
    if (img && img.startsWith('/uploads/')) {
      const fp = path.join(__dirname, img);
      if (fs.existsSync(fp)) fs.unlinkSync(fp);
    }
  });
  write(P_FILE, prods.filter(p => p.id !== Number(req.params.id)));
  res.json({ success: true });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  SLIDES
// ═══════════════════════════════════════════════════════════════════════════════
app.get('/api/slides', (req, res) => res.json(read(S_FILE)));

app.post('/api/slides', upload.single('image'), (req, res) => {
  const slides = read(S_FILE);
  const slide = { id: Date.now(), label: req.body.label || '', url: req.file ? `/uploads/${req.file.filename}` : (req.body.url || ''), link: req.body.link || '/' };
  slides.push(slide);
  write(S_FILE, slides);
  res.status(201).json(slide);
});

app.delete('/api/slides/:id', (req, res) => {
  let slides = read(S_FILE);
  const slide = slides.find(s => s.id === Number(req.params.id));
  if (!slide) return res.status(404).json({ error: 'Not found' });
  if (slide.url?.startsWith('/uploads/')) { const fp = path.join(__dirname, slide.url); if (fs.existsSync(fp)) fs.unlinkSync(fp); }
  write(S_FILE, slides.filter(s => s.id !== Number(req.params.id)));
  res.json({ success: true });
});

app.put('/api/slides/reorder', (req, res) => {
  const slides = read(S_FILE);
  const sorted = req.body.order.map(id => slides.find(s => s.id === id)).filter(Boolean);
  write(S_FILE, sorted);
  res.json(sorted);
});

// ═══════════════════════════════════════════════════════════════════════════════
//  ORDERS
// ═══════════════════════════════════════════════════════════════════════════════
app.get('/api/orders', (req, res) => {
  let orders = read(O_FILE);
  if (req.query.userId) orders = orders.filter(o => o.userId === Number(req.query.userId));
  res.json(orders);
});

app.get('/api/orders/:id', (req, res) => {
  const o = read(O_FILE).find(o => o.id === req.params.id);
  if (!o) return res.status(404).json({ error: 'Not found' });
  res.json(o);
});

app.post('/api/orders', (req, res) => {
  const orders = read(O_FILE);
  const order = {
    id:       'ORD-' + Date.now(),
    date:     new Date().toISOString(),
    status:   'pending',
    ...req.body
  };
  // Reduce stock
  const prods = read(P_FILE);
  (order.items || []).forEach(item => {
    const idx = prods.findIndex(p => p.id === item.id);
    if (idx !== -1) prods[idx].stock = Math.max(0, prods[idx].stock - item.qty);
  });
  write(P_FILE, prods);
  orders.unshift(order);
  write(O_FILE, orders);
  res.status(201).json(order);
});

app.put('/api/orders/:id', (req, res) => {
  const orders = read(O_FILE);
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  orders[idx] = { ...orders[idx], ...req.body };
  write(O_FILE, orders);
  res.json(orders[idx]);
});

// ═══════════════════════════════════════════════════════════════════════════════
//  USERS / AUTH
// ═══════════════════════════════════════════════════════════════════════════════
app.post('/api/auth/login', (req, res) => {
  const users = read(U_FILE);
  const { phone, email } = req.body;
  let user = users.find(u => u.phone === phone || u.email === email);
  if (!user) {
    user = { id: Date.now(), name: '', phone: phone || '', email: email || '', addresses: [], createdAt: new Date().toISOString() };
    users.push(user);
    write(U_FILE, users);
  }
  res.json(user);
});

app.put('/api/users/:id', (req, res) => {
  const users = read(U_FILE);
  const idx = users.findIndex(u => u.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  users[idx] = { ...users[idx], ...req.body };
  write(U_FILE, users);
  res.json(users[idx]);
});

app.get('/api/users', (req, res) => res.json(read(U_FILE)));

// ═══════════════════════════════════════════════════════════════════════════════
//  ANALYTICS
// ═══════════════════════════════════════════════════════════════════════════════
app.get('/api/analytics', (req, res) => {
  const orders   = read(O_FILE);
  const products = read(P_FILE);
  const users    = read(U_FILE);

  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + (o.total || 0), 0);
  const totalOrders  = orders.length;
  const pending      = orders.filter(o => o.status === 'pending').length;
  const delivered    = orders.filter(o => o.status === 'delivered').length;

  // Revenue by day (last 7 days)
  const now = Date.now();
  const revenueByDay = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now - i * 86400000);
    const label = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dayOrders = orders.filter(o => {
      const od = new Date(o.date);
      return od.toDateString() === d.toDateString() && o.status !== 'cancelled';
    });
    return { label, revenue: dayOrders.reduce((s, o) => s + (o.total || 0), 0), orders: dayOrders.length };
  }).reverse();

  // Category breakdown
  const catMap = {};
  orders.filter(o => o.status !== 'cancelled').forEach(o => {
    (o.items || []).forEach(item => {
      catMap[item.category || 'other'] = (catMap[item.category || 'other'] || 0) + (item.price * item.qty);
    });
  });

  // Top products
  const prodMap = {};
  orders.filter(o => o.status !== 'cancelled').forEach(o => {
    (o.items || []).forEach(item => {
      if (!prodMap[item.id]) prodMap[item.id] = { name: item.name, qty: 0, revenue: 0 };
      prodMap[item.id].qty += item.qty;
      prodMap[item.id].revenue += item.price * item.qty;
    });
  });
  const topProducts = Object.values(prodMap).sort((a, b) => b.revenue - a.revenue).slice(0, 5);

  res.json({
    totalRevenue, totalOrders, pending, delivered,
    totalProducts: products.length, totalUsers: users.length,
    revenueByDay, categoryBreakdown: catMap, topProducts,
    orderStatusBreakdown: {
      pending:   orders.filter(o => o.status === 'pending').length,
      confirmed: orders.filter(o => o.status === 'confirmed').length,
      shipped:   orders.filter(o => o.status === 'shipped').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length
    }
  });
});

// ═══════════════════════════════════════════════════════════════════════════════
//  SITE CONFIG
// ═══════════════════════════════════════════════════════════════════════════════
app.get('/api/site-config', (req, res) => res.json(read(CFG_FILE)));
app.post('/api/site-config', (req, res) => {
  const cfg = { ...read(CFG_FILE), ...req.body };
  write(CFG_FILE, cfg);
  res.json(cfg);
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

app.post('/api/admin-login', (req, res) => {

  const { username, password } = req.body;

  if (
    username === ADMIN.username &&
    password === ADMIN.password
  ) {
    return res.json({
      success: true,
      token: 'admin-authenticated'
    });
  }

  res.status(401).json({
    success: false,
    message: 'Invalid credentials'
  });
});

// ─────────────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Dounut running at http://localhost:${PORT}`);
  console.log(`   Admin  → http://localhost:${PORT}/admin.html`);
  console.log(`   Store  → http://localhost:${PORT}/index.html\n`);
});