
-- Roles enum + table (separate from profiles to prevent privilege escalation)
CREATE TYPE public.app_role AS ENUM ('admin', 'customer');

CREATE TABLE public.user_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'customer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Shared updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Categories
CREATE TABLE public.categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Categories are viewable by everyone"
  ON public.categories FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert categories"
  ON public.categories FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update categories"
  ON public.categories FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete categories"
  ON public.categories FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Products
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  image_url TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are viewable by everyone"
  ON public.products FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert products"
  ON public.products FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update products"
  ON public.products FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete products"
  ON public.products FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER update_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_products_category ON public.products(category_id);
CREATE INDEX idx_products_featured ON public.products(featured) WHERE featured = true;

-- Seed data
INSERT INTO public.categories (name, slug, description) VALUES
  ('Apparel', 'apparel', 'Soft, considered everyday pieces.'),
  ('Accessories', 'accessories', 'Finishing touches in muted tones.'),
  ('Home', 'home', 'Quiet objects for slow living.'),
  ('Beauty', 'beauty', 'Skin and scent, refined.');

INSERT INTO public.products (category_id, name, slug, description, price, stock, image_url, featured) VALUES
  ((SELECT id FROM public.categories WHERE slug='apparel'), 'Linen Blouse', 'linen-blouse', 'Relaxed-fit linen blouse in warm beige.', 89.00, 24, 'https://images.unsplash.com/photo-1485518882345-15568b007407?w=800', true),
  ((SELECT id FROM public.categories WHERE slug='apparel'), 'Wool Trousers', 'wool-trousers', 'Tailored trousers in midnight black.', 145.00, 18, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800', true),
  ((SELECT id FROM public.categories WHERE slug='apparel'), 'Cashmere Cardigan', 'cashmere-cardigan', 'Soft pink cashmere with mother-of-pearl buttons.', 220.00, 9, 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800', true),
  ((SELECT id FROM public.categories WHERE slug='accessories'), 'Leather Tote', 'leather-tote', 'Handcrafted vegetable-tanned leather.', 195.00, 12, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800', true),
  ((SELECT id FROM public.categories WHERE slug='accessories'), 'Silk Scarf', 'silk-scarf', 'Hand-rolled edges, blush palette.', 65.00, 30, 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800', false),
  ((SELECT id FROM public.categories WHERE slug='accessories'), 'Gold Hoops', 'gold-hoops', '14k recycled gold, minimal silhouette.', 110.00, 22, 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800', false),
  ((SELECT id FROM public.categories WHERE slug='home'), 'Ceramic Vase', 'ceramic-vase', 'Hand-thrown stoneware in matte beige.', 78.00, 15, 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800', true),
  ((SELECT id FROM public.categories WHERE slug='home'), 'Linen Throw', 'linen-throw', 'Stonewashed linen, soft pink tone.', 95.00, 20, 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800', false),
  ((SELECT id FROM public.categories WHERE slug='home'), 'Pillar Candle', 'pillar-candle', 'Fig & cedar, 60-hour burn.', 42.00, 50, 'https://images.unsplash.com/photo-1602874801006-e26c4c7d24f3?w=800', false),
  ((SELECT id FROM public.categories WHERE slug='beauty'), 'Rose Hand Cream', 'rose-hand-cream', 'Nourishing rose & shea formula.', 28.00, 80, 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800', false),
  ((SELECT id FROM public.categories WHERE slug='beauty'), 'Botanical Perfume', 'botanical-perfume', 'Notes of bergamot, jasmine, sandalwood.', 120.00, 25, 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800', true),
  ((SELECT id FROM public.categories WHERE slug='beauty'), 'Silk Eye Mask', 'silk-eye-mask', 'Mulberry silk in dusty rose.', 38.00, 40, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800', false);
