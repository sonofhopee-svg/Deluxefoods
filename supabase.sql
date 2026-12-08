-- ═══════════════════════════════════════════════════════════════════════
-- DELUXE FOODS — Postgres / Supabase schema
--
-- The sandbox build runs on SQLite (src/lib/db.ts) for zero-config local
-- development. For production on Vercel + Supabase/Neon, create this
-- schema, point the data layer at DATABASE_URL, and swap the better-sqlite3
-- calls in src/lib/{db,queries,orders,payments,auth}.ts for `pg` queries —
-- table and column names are identical.
-- ═══════════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'menu',          -- 'menu' | 'shop'
  description TEXT DEFAULT '',
  image TEXT DEFAULT '',
  sort INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price NUMERIC(12,2) NOT NULL,
  unit TEXT DEFAULT 'each',
  image TEXT DEFAULT '',
  category_id INTEGER NOT NULL REFERENCES categories(id),
  stock INTEGER DEFAULT 100,
  is_featured BOOLEAN DEFAULT FALSE,
  is_bestseller BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  badge TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT DEFAULT '',
  password_hash TEXT NOT NULL,               -- scrypt "salt:hash" (keep) or migrate to Supabase Auth
  role TEXT NOT NULL DEFAULT 'customer',     -- 'customer' | 'admin'
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  order_number TEXT UNIQUE NOT NULL,
  user_id INTEGER REFERENCES users(id),
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT DEFAULT '',
  city TEXT DEFAULT '',
  instructions TEXT DEFAULT '',
  delivery_type TEXT NOT NULL DEFAULT 'delivery',   -- 'delivery' | 'pickup'
  subtotal NUMERIC(12,2) NOT NULL,
  delivery_fee NUMERIC(12,2) NOT NULL DEFAULT 0,
  total NUMERIC(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmed',         -- confirmed|processing|preparation|dispatched|out_for_delivery|delivered
  payment_method TEXT NOT NULL DEFAULT 'pay_on_delivery',
  payment_status TEXT NOT NULL DEFAULT 'pending',   -- pending|paid|pay_on_delivery|failed
  payment_reference TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  product_name TEXT NOT NULL,
  unit_price NUMERIC(12,2) NOT NULL,
  quantity INTEGER NOT NULL,
  line_total NUMERIC(12,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS order_events (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  status TEXT NOT NULL,
  note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id),
  provider TEXT NOT NULL,                     -- 'paystack' | 'flutterwave'
  reference TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'initialized', -- initialized|success|failed
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS promotions (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  description TEXT DEFAULT '',
  image TEXT DEFAULT '',
  tag TEXT DEFAULT '',
  discount_label TEXT DEFAULT '',
  cta_label TEXT DEFAULT 'Shop Now',
  cta_href TEXT DEFAULT '/shop',
  is_active BOOLEAN DEFAULT TRUE,
  sort INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,                         -- 'contact' | 'corporate' | 'logistics'
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  company TEXT DEFAULT '',
  subject TEXT DEFAULT '',
  message TEXT NOT NULL,
  meta TEXT DEFAULT '',                       -- JSON string of extra fields
  status TEXT NOT NULL DEFAULT 'new',         -- 'new' | 'handled'
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_events_order ON order_events(order_id);
CREATE INDEX IF NOT EXISTS idx_enquiries_type ON enquiries(type);
