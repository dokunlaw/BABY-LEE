-- =====================================================================
-- BABY LEE LUXURIES — SUPABASE & POSTGRESQL DATABASE INITIALIZATION SCRIPT
-- =====================================================================
-- This script creates the core relational tables for your luxury boutique.
-- Open the SQL Editor in your Supabase dashboard, click "New query",
-- paste this script, and run it to initialize your online store.

-- Clean up any existing tables (Optional)
-- DROP TABLE IF EXISTS order_items CASCADE;
-- DROP TABLE IF EXISTS orders CASCADE;
-- DROP TABLE IF EXISTS customers CASCADE;
-- DROP TABLE IF EXISTS testimonials CASCADE;
-- DROP TABLE IF EXISTS products CASCADE;
-- DROP TABLE IF EXISTS categories CASCADE;
-- DROP TABLE IF EXISTS marketing_campaigns CASCADE;
-- DROP TABLE IF EXISTS newsletter_subscribers CASCADE;

-- 1. CATEGORIES TABLE
CREATE TABLE categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    image TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. PRODUCTS TABLE
CREATE TABLE products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price INT NOT NULL, -- Stored in local currency (Naira ₦)
    rating DECIMAL(3, 2) DEFAULT 5.0,
    image TEXT NOT NULL,
    category VARCHAR(100) REFERENCES categories(name) ON UPDATE CASCADE,
    is_new_arrival BOOLEAN DEFAULT FALSE,
    is_best_seller BOOLEAN DEFAULT FALSE,
    is_flash_sale BOOLEAN DEFAULT FALSE,
    is_limited_edition BOOLEAN DEFAULT FALSE,
    is_trending BOOLEAN DEFAULT FALSE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. TESTIMONIALS TABLE
CREATE TABLE testimonials (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    text TEXT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    image TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. CUSTOMERS DATABASE
CREATE TABLE customers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    total_spent DECIMAL(15, 2) DEFAULT 0.00,
    orders_count INT DEFAULT 0,
    vip_tier VARCHAR(50) DEFAULT 'Regular', -- 'Regular', 'Gold VIP', 'Diamond VIP'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. SECURE COMPLETED ORDERS TABLE
CREATE TABLE orders (
    id VARCHAR(50) PRIMARY KEY, -- Order index ID (e.g. ORD-123456)
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'Paid', -- 'Paid', 'Processing', 'Shipped', 'Delivered', 'Cancelled'
    paystack_reference TEXT,
    shipping_address TEXT NOT NULL,
    purchased_items TEXT NOT NULL, -- Comma-separated or JSON list of items purchased
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. DISCOUNTS AND MARKETING CAMPAIGNS (COUPONS)
CREATE TABLE marketing_campaigns (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount INT NOT NULL, -- Discount percentage (e.g., 10, 15, 30)
    description TEXT,
    status VARCHAR(50) DEFAULT 'Active', -- 'Active', 'Paused', 'Ended'
    clicks INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. NEWSLETTER INTEGRATION TABLE
CREATE TABLE newsletter_subscribers (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);


-- =====================================================================
-- SEED DATA CONFIGURATION
-- =====================================================================

-- Seed Categories
INSERT INTO categories (id, name, image) VALUES
('c1', 'Fashion', 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800'),
('c2', 'Electronics', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800'),
('c3', 'Beauty', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800'),
('c4', 'Accessories', 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'),
('c5', 'VIP Services', 'https://i.ibb.co/6cQfJ6Vv/Stand-out-with-this-bold-and-futuristic-Neon-VIP.jpg')
ON CONFLICT (id) DO NOTHING;

-- Seed Testimonials
INSERT INTO testimonials (id, name, text, rating, image) VALUES
('t1', 'Chinedu Okafor', 'The optimal luxury shopping experience in Nigeria. Fast delivery, secure Paystack checkout, and the watch quality is completely breathtaking!', 5, 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200'),
('t2', 'Amara Nwachukwu', 'BABY LEE Luxuries transformed my wardrobe. Their beauty and fashion collections are elegantly curated for modern working professionals.', 5, 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300'),
('t3', 'David Balogun', 'Exceptional support! From tracking my order to final delivery, the VIP concierge made purchasing my designer items perfectly seamless.', 5, 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200')
ON CONFLICT (id) DO NOTHING;

-- Seed Coupons/Campaigns
INSERT INTO marketing_campaigns (id, code, discount, description, status, clicks) VALUES
('camp1', 'FIRST10', 10, 'General welcome incentive discount for fine lifestyle seekers.', 'Active', 12),
('camp2', 'FIRST10LUXE', 10, 'Targeted new conversion coupon for luxury boutique categories.', 'Active', 25),
('camp3', 'CARTHAVEN', 15, 'Cart abandonment recovery discount voucher code.', 'Active', 5),
('camp4', 'BABYLUXE30', 30, 'Private VIP diamond member premium promotion discount.', 'Active', 3)
ON CONFLICT (id) DO NOTHING;

-- Seed Products
INSERT INTO products (id, name, price, rating, image, category, is_best_seller, is_trending, is_new_arrival, is_limited_edition, is_flash_sale, description) VALUES
-- Fashion — Dresses
('sg1', 'Silk Gown (Satin Lining Edition)', 230000, 4.9, 'https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg', 'Fashion', TRUE, TRUE, FALSE, FALSE, FALSE, 'Elegantly tailored silk evening gown featuring premium satin lining for ultimate comfort.'),
('sg2', 'Silk Evening Gown (Atelier Special)', 245000, 4.8, 'https://i.ibb.co/RG39Jw7X/DESCRIPTION.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Exquisite atelier crafted evening dress that radiates sophistication for high society events.'),
('sg3', 'Silk Gown (Lace Satin Lining)', 280000, 5.0, 'https://i.ibb.co/3yRy4QPL/FABRIC-CARE-Shall-Lace-Satin-Lining-Yes-Cares.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Elegamment designed lace-lined silk evening dress made for red-carpet moments.'),
('sg4', 'Queen Cleopatra Pure Gold Evening Gown', 650000, 5.0, 'https://i.ibb.co/xtqxh3wL/a-dress-made-from-gold.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'An absolute masterpiece of a dress made from gold threads and stunning detail work.'),
('sg5', 'Gilded Luxury Gown N°1', 420000, 4.7, 'https://i.ibb.co/1t1V5qfT/33917803440359491.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Striking luxury gown with metallic gold highlights that commands attention.'),
('sg6', 'Modest Red Crystal Beaded Mermaid Dress', 580000, 5.0, 'https://i.ibb.co/hFSyzTPv/Modest-Red-Crystal-Beaded-Mermaid-Wedding-Dresses.jpg', 'Fashion', TRUE, FALSE, FALSE, FALSE, FALSE, 'Stunning mermaid-silhouette red gown hand-beaded with premium crystals and lace.'),
('sg7', 'Gold Craftsmanship Evening Dress', 390000, 4.6, 'https://i.ibb.co/VWfjcKcQ/craft.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Deep gold textured evening wear showcasing historic craftsmanship references.'),
('sg8', 'Plus-Size Divine Mother Of The Bride Gown', 310000, 4.9, 'https://i.ibb.co/JFMjcfT8/Xpluswear-Design-Plus-Size-Mother-Of-The-Bride.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Tailored fit design premium plus size Mother of the Bride gown.'),
('sg9', 'Mermaid Trumpet Floor-Length Evening Gown', 350000, 4.8, 'https://i.ibb.co/Dfjg9nBs/Mermaid-Trumpet-Floor-Length-Evening-Gown-Elegant.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Elegant trumpet floor-length evening gown cut for a flattering fluid look.'),
('sg10', 'Sparkling Emerald High Slice Gown', 290000, 4.8, 'https://i.ibb.co/RT7Kf2LP/4433299629291784.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Dazzling emerald tinted high-slice gown with custom sparklers.'),
('sg11', 'Lovely Sequins Backless Maxi Gown', 275000, 4.9, 'https://i.ibb.co/wFsfjQ0t/Lovely-Sequins-Women-s-Backless-Maxi-Gown-All.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Glistening backless maxi gown adorned in golden sequins.'),
('sg12', 'Royal Dynasty Gold Sequins Gown', 480000, 5.0, 'https://i.ibb.co/k6kJT33K/116108496639967985.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'Ultimate royal dynasty themed gold sequins gown for supreme formal entrance.'),
('sg13', 'Rose Gold Princess Evening Gown', 395000, 4.7, 'https://i.ibb.co/LDWpLBGm/58124651437810454.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'A whimsical rose-gold tinted premium dress with gorgeous flow.'),
('sg14', 'Champagne Sequins Gown Edition', 340000, 4.8, 'https://i.ibb.co/gLJm5b1f/11329436556072374.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Glistening champagne sequins design gown for majestic galas.'),
('sg15', 'Luxe Crystal Embellished Gown', 520000, 5.0, 'https://i.ibb.co/XZkXBBgD/70437491356028.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'Magnificently tailored evening wear with hand-stitched crystal borders.'),

-- Fashion — Handbags
('hb1', 'Sleek Designer Tote Bag', 380000, 4.9, 'https://i.ibb.co/0yTSy8j7/633387442584181.jpg', 'Fashion', TRUE, TRUE, FALSE, FALSE, FALSE, 'A clean and sleek everyday designer carry-all tote bag.'),
('hb2', 'Golden Chain Crossbody Bag', 360000, 4.8, 'https://i.ibb.co/W8vVF8D/39969515438963713.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Stunning premium crossbody handbag accompanied by signature golden link chains.'),
('hb3', 'Premium Leather Top-Handle Bag', 395000, 4.8, 'https://i.ibb.co/qYdCTp3n/10414642883533392-1.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Expertly shaped top-handle bag constructed from genuine full-grain leather.'),
('hb4', 'Spanish Hand-crafted Luxury Handbag', 420000, 5.0, 'https://i.ibb.co/PZnYBkYn/Luxury-designer-handbags-crafted-in-Spain.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'Luxury designer handbag crafted by artisan workshops in Spain.'),
('hb5', 'Ivory Quilted Leather Bag', 350000, 4.7, 'https://i.ibb.co/rGRdc4Zk/136093219988601129.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Plush ivory white quilted handbag with heavy hardware locks.'),
('hb6', 'Exquisite Quilted Carryall Hobo', 310000, 4.6, 'https://i.ibb.co/Tq8fpLy3/You-Should-Also-Read.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'A deep functional hobo bag featuring classy quilted stitch details.'),
('hb7', 'Luxury Crimson Red Leather Satchel', 440000, 4.9, 'https://i.ibb.co/sdsTwRD6/307370743341496765.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Bold crimson red statement leather satchel.'),
('hb8', 'Dior Cruise Collection Lady Dior Edition', 820000, 5.0, 'https://i.ibb.co/y21nQZh/Brilliant-Luxury-Dior-Cruise-2016-Lady-Dior.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'An absolute collector item – Lady Dior from the Cruise collection.'),
('hb9', 'Tan Vintage Leather Crossbody', 280000, 4.5, 'https://i.ibb.co/HDPkKM4c/194217802675374674.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Beautifully aged tan leather shoulder companion.'),
('hb10', 'Python Skin Textured Deluxe Handbag', 460000, 4.8, 'https://i.ibb.co/DgVWXTGZ/70931762875733589.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Exquisite python texture embossed luxury handbag.'),
('hb11', 'Luxe Pearl White Wedding Handbag', 390000, 4.9, 'https://i.ibb.co/vxc5hnb1/Get-ready-to-shine-on-your-big-day-with-our-1.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Chic white handbag designed with a gorgeous pearl-beaded layout.'),
('hb12', 'Monogram Designer Mini Pochette', 240000, 4.7, 'https://i.ibb.co/twtpCBxD/3096293491122136.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Compact and classy miniature pouch with custom handle details.'),
('hb13', 'Elegant Onyx Black Chain Crossbody', 360000, 4.9, 'https://i.ibb.co/CZSdZV0/This-elegant-black-handbag-is-designed-with-a.jpg', 'Fashion', TRUE, FALSE, FALSE, FALSE, FALSE, 'An elegant black handbag designed with premium chain accents.'),
('hb14', 'Modernist Suede Tan Belted Handbag', 385000, 4.8, 'https://i.ibb.co/XfyWTyD0/Upgrade-your-style-with-this-luxury-handbag-for.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Upgrade your look with this premium belted luxury bag.'),
('hb15', 'Emerald Croc Textured Satchel', 410000, 4.9, 'https://i.ibb.co/ycVYLMrs/234609461834511240.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Captivating emerald croc skin pattern deep satchel.'),

-- Fashion — Clutches
('vc1', 'Velvet Royal Beaded Handbag', 180000, 4.8, 'https://i.ibb.co/39J5y2rd/This-designer-luxury-beaded-handbag-is.jpg', 'Fashion', TRUE, FALSE, FALSE, FALSE, FALSE, 'A plush velvet evening bag with detailed golden bead decorations.'),
('vc2', 'Trio-Set Suede Premium Clutch Purses', 145000, 4.6, 'https://i.ibb.co/GvVQy030/3-Pcs-Clutch-Purses-for-Women-Handbag-Evening.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Versatile 3-piece evening clutch set in gorgeous dark shades.'),
('vc3', 'Elegant Retro Shoulder Velvet Bag', 195000, 4.7, 'https://i.ibb.co/YT8LMS7w/Elegant-Retro-Shoulder-Clutch-Bag-for-Women.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Retro-inspired shoulder pouch finished in smooth royal velvet.'),
('vc4', 'Velvet bird-in-bag Luxury Handbag', 230000, 4.9, 'https://i.ibb.co/whp7Lqzt/Bird-in-Bag-Velvet-Luxe-Handbag-for-Women.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Exquisite velvet handle bag decorated with custom golden avian brackets.'),
('vc5', 'Golden Maroon Metallic Wine Purse', 175000, 4.5, 'https://i.ibb.co/cSCKD3FH/Colour-Wine-Purple-with-metallic-Golden.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Sensational wine purple velvet purse trimmed in gold borders.'),
('vc6', 'Rhinestone Crystal Studded Metal Clutch', 210000, 4.8, 'https://i.ibb.co/mCC53R0Q/Rhinestone-crystal-studded-clutch-metal-hardware.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Dazzling rhinestone-studded evening clutch frame with gold-tinted metal hardware.'),
('vc7', 'Velvet Day Crown Royal Stitch Clutch', 160000, 4.6, 'https://i.ibb.co/wrCb31vm/Fashion-Women-Bags-Velvet-Day-Clutch-Crown.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'A classic velvet pouch topped with a bespoke crown ornament clasp.'),
('vc8', 'Royal Maroon Velvet Studded Clutch', 185000, 4.8, 'https://i.ibb.co/prsw4ddB/947726315356107602.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Precious royal maroon velvet purse covered in crystalline studs.'),
('vc9', 'Luxury Beaded Pearl Evening Clutch', 240000, 4.9, 'https://i.ibb.co/przhDFBS/710513278752110834.jpg', 'Fashion', TRUE, FALSE, FALSE, FALSE, FALSE, 'Glistening pearl and gemstone-encrusted luxury clutch.'),
('vc10', 'Luxe Rhinestone Embellished Clutch', 190000, 4.7, 'https://i.ibb.co/ccdx8Xxm/Category-Clutch-Embellishment-Rhinestone.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Delicately aligned rhinestones on premium velvet background.'),
('vc11', 'Stunning Chic Pearl Knot Purse', 215000, 4.8, 'https://i.ibb.co/ccVjxpcD/This-Chic-Handbag-Features-A-Stunning-Pearl.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Chic designer handbag ornamented with oversized decorative pearls.'),
('vc12', 'Heart-Shaped Exquisite Maroon Clutch', 260000, 5.0, 'https://i.ibb.co/Xr5T4fZq/Make-a-bold-statement-with-this-exquisite-maroon.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'A bold, heart-configured designer velvet purse in rich maroon colour.'),
('vc13', 'Sparkling Silver Evening Bag SHEIN', 120000, 4.5, 'https://i.ibb.co/TDrnd77x/Don-t-miss-this-hot-deal-on-SHEIN-Save-big-on.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, TRUE, 'Popular glitter chain evening clutch for midnight events.'),
('vc14', 'Maroon Velvet Gilded Evening Clutch', 170000, 4.8, 'https://i.ibb.co/3Y18DxNS/Elevate-your-style-with-this-elegant-velvet-maroon.jpg', 'Fashion', FALSE, FALSE, TRUE, FALSE, FALSE, 'Elegantly slim velvet envelope clutch in rich deep maroon.'),
('vc15', 'Green Velvet Vintage Emerald Clutch', 195000, 4.8, 'https://i.ibb.co/0ytH56DH/Green-Velvet-Evening-Clutch-Bag-Vintage-Inspired.jpg', 'Fashion', FALSE, TRUE, FALSE, FALSE, FALSE, 'Deep forest green vintage-style velvet clutch for formal affairs.'),
('vc16', 'European Handcrafted Maroon Gold Clutch', 250000, 4.9, 'https://i.ibb.co/WNG91w5h/Elevate-your-evening-look-with-pure-European.jpg', 'Fashion', FALSE, FALSE, FALSE, TRUE, FALSE, 'Finely beaded pure European-styled maroon clutch with heavy gold trims.'),
('vc17', 'Wine Quilted Diamond Pattern Clutch', 165000, 4.6, 'https://i.ibb.co/KjMpdcTZ/704180091781155505.jpg', 'Fashion', FALSE, FALSE, FALSE, FALSE, FALSE, 'Rich wine tone clutch showcasing beautiful diamond pattern quilted stich.'),

-- Beauty — Creams & Serums
('bc1', 'Ted Baker Floral Hand & Face Lotion Set', 85000, 4.7, 'https://i.ibb.co/LzWpShLK/A-selection-of-Ted-Baker-creams-and-even-a-floral.jpg', 'Beauty', TRUE, FALSE, FALSE, FALSE, FALSE, 'Hydrating face and hand creams styled in a gorgeous floral set.'),
('bc2', 'Medicube Collagen Overnight Wrap Mask', 65000, 4.8, 'https://i.ibb.co/MD2WML5R/Medicube-Collagen-Overnight-Wrapping-Peel-Off.jpg', 'Beauty', FALSE, TRUE, FALSE, FALSE, FALSE, 'State-of-the-art collagen overnight wrapping peel-off mask.'),
('bc3', 'Luxury Dermatological Flatlay Collection', 140000, 4.8, 'https://i.ibb.co/gFPM8BR1/This-aesthetic-skincare-flatlay-features-trusted.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'An aesthetic skincare flatlay of elite medical-grade skin products.'),
('bc4', 'Sali Hughes x Revolution Skincare Serum', 72000, 4.7, 'https://i.ibb.co/7JcDScQ5/Sali-Hughes-X-Revolution-Skincare-The-Vogue.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Vogue-approved glow serum co-created with Sali Hughes.'),
('bc5', 'Organic Pore Tightening Toner Pads', 55000, 4.6, 'https://i.ibb.co/3XjC0F4/These-toner-pads-tighten-pores-and-smooth-texture.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Pre-soaked treatment pads formulated to tighten pores and refine texture.'),
('bc6', 'Rose Bloom Essence Radiance Serum', 95000, 4.8, 'https://i.ibb.co/TpKXjsM/311029918040887743.jpg', 'Beauty', FALSE, TRUE, FALSE, FALSE, FALSE, 'A clean and clarifying serum capturing premium rose flower essence.'),
('bc7', 'Watermelon CTM Balancing Cleanser Kit', 68000, 4.7, 'https://i.ibb.co/twdwZV4f/Dot-Key-Watermelon-CTM-Kit-Cleanser-Toner.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'Dot & Key watermelon cleanser, toner, and moisturizer combination.'),
('bc8', 'Artisan Savon Natural Soap Pack', 35000, 4.5, 'https://i.ibb.co/htgXscG/Les-meilleurs-savons-pour-toi.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'An elegant selection of botanical French-style artisan soaps.'),
('bc9', 'Dry Skin Barrier Recovery Morning Hydra', 80000, 4.9, 'https://i.ibb.co/tTQMRMxW/Beautiful-morning-skincare-routine-for-dry-skin.jpg', 'Beauty', TRUE, FALSE, FALSE, FALSE, FALSE, 'Rich morning hydrator solution set for soothing dry skin cells.'),
('bc10', 'Calming Botanical Balance Skincare Mist', 78000, 4.8, 'https://i.ibb.co/5X4bHPpz/Create-the-perfect-calming-skincare-vibe-with-this.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Lightweight soothing mist designed to establish a perfect layout of calmness.'),

-- Beauty — Premium Sets
('ps1', 'Glown Ultimate Restoration Skincare Set', 190000, 4.9, 'https://i.ibb.co/C3qcXksb/Upgrade-your-skincare-routine-with-the-Glown.jpg', 'Beauty', TRUE, TRUE, FALSE, FALSE, FALSE, 'Full elite skin restoration set including facial cleanser and nourishing oils.'),
('ps2', 'Youth Renewal Advanced Correction Set', 220000, 5.0, 'https://i.ibb.co/Txxyvtjc/41799102785845930.jpg', 'Beauty', FALSE, FALSE, FALSE, TRUE, FALSE, 'Intense cell rejuvenation system curated for overnight renewal.'),
('ps3', 'Pure Gold Ampoule Deep Revitaliser Kit', 260000, 4.9, 'https://i.ibb.co/DHBjD7jj/479281585366433742.jpg', 'Beauty', FALSE, TRUE, FALSE, FALSE, FALSE, 'Gold-infused revitalising pack for deep wrinkles and elasticity improvement.'),
('ps4', 'Sakura Blossom Complex & Glow System', 185000, 4.8, 'https://i.ibb.co/Zz9LGd0r/7881368094217107.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'Japanese Sakura-sourced complex targeting cellular level skin radiance.'),
('ps5', 'The Gentlemen Experience Grooming Kit', 150000, 4.7, 'https://i.ibb.co/PzvwGK6s/Gift-Set-For-Men-s-The-Gentlemen-Experience-Set.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Exclusive clean grooming set specifically designed for the modern gentleman.'),
('ps6', 'Bio-Active Anti-Aging Treatment Set', 240000, 4.9, 'https://i.ibb.co/gLFzkG0h/Upgrade-your-skincare-routine-with-this-Premium-1.jpg', 'Beauty', TRUE, FALSE, FALSE, FALSE, FALSE, 'A multi-step premium correction regimen styled with high bioactive formulas.'),
('ps7', 'Cohesive Shelf Premium Regenerist Kit', 210000, 4.8, 'https://i.ibb.co/HpCf78py/Replacing-a-cluttered-shelf-with-a-cohesive.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Clear out the clutter with a cohesive set of essential skin hydrators.'),
('ps8', 'Botanical Glow Sourced Luxury Gift Box', 175000, 4.7, 'https://i.ibb.co/MbyY9JD/An-elegant-skincare-gift-set-packaging-design.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'An elegant gift box of delicate botanical cleansers and skin softeners.'),
('ps9', 'Daily Hydration Infusion Premium Ritual', 195000, 4.9, 'https://i.ibb.co/Kcf1Rvgx/Elevate-your-daily-glow-with-this-premium-skincare.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'Luxe skin elixirs designed to provide deep daily moisturizing treatment.'),
('ps10', 'Pure Japan Sakura Glow Premium Box', 230000, 5.0, 'https://i.ibb.co/bMpwxZZ6/Nwt-Premium-Japan-Sakura-Skincare-Set-If-You-Are.jpg', 'Beauty', FALSE, FALSE, FALSE, TRUE, FALSE, 'Imported Japan-formulated Sakura box set containing premium essences.'),
('ps11', 'The History of Whoo Gongjinhyang Soo Set', 420000, 5.0, 'https://i.ibb.co/hFgm3vNY/The-history-of-Whoo-Gongjinhyang-So-Special.jpg', 'Beauty', FALSE, FALSE, FALSE, TRUE, FALSE, 'Ultra royal luxury skincare collection showcasing imperial Korean formulas.'),

-- Beauty — Fragrances
('df1', 'Dusty Pink Collar Glass Embellished EDP', 160000, 4.8, 'https://i.ibb.co/HW1SNwh/Dusty-Pink-Collar-Glass-Embellished.jpg', 'Beauty', TRUE, FALSE, FALSE, FALSE, FALSE, 'Bespoke crystal-cut pink container containing majestic floral mist.'),
('df2', 'Classic French Rose Imperial Perfume', 185000, 4.9, 'https://i.ibb.co/LdPvhx9w/Discover-luxury-perfumes-that-smell-elegant-and.jpg', 'Beauty', FALSE, TRUE, FALSE, FALSE, FALSE, 'High-end elegant French rose fragrance that leaves a lasting premium trace.'),
('df3', 'Gold Luxe Amber Eau de Parfum', 220000, 4.8, 'https://i.ibb.co/Zzz4tS67/841469511668723005.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'Deep amber woody notes blended for high-profile evenings.'),
('df4', 'Pure Luxury Vibe Signature Perfume', 195000, 4.8, 'https://i.ibb.co/mrL65ymb/perfumes-instantly-give-off-a-pure-luxury-vibe-the.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'An enchanting scent designed to instantly give off a pure luxury vibe.'),
('df5', 'Chanel Classic N°5 Luxury Icon', 320000, 5.0, 'https://i.ibb.co/N2ybDmPS/Chanel-perfume-is-the-ultimate-symbol-of-elegance.jpg', 'Beauty', FALSE, FALSE, FALSE, TRUE, FALSE, 'The timeless symbol of French elegance and haute luxury.'),
('df6', 'Aventos Pour Homme 100ml Best-Seller', 160000, 4.9, 'https://i.ibb.co/MyqSZ2g8/Aventos-100ml-One-of-our-best-seller-perfume-for.jpg', 'Beauty', TRUE, FALSE, FALSE, FALSE, FALSE, 'Unmatched masculine freshness with deep oakmoss and blackcurrant.'),
('df7', 'Yves Saint Laurent MYSLF Le Parfum', 245000, 5.0, 'https://i.ibb.co/m59CQJMh/YVES-SAINT-LAURENT-MYSLF-Le-Parfum-by-Yves-Saint.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'Yves Saint Laurent premium intense wood and orange blossom perfume.'),
('df8', 'Azzaro The Most Wanted Parfum', 195000, 4.8, 'https://i.ibb.co/KpwcvYVH/Amazon-com-Azzaro-The-Most-Wanted-Parfum.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Highly seductive cardamom and ginger woods luxury parfum.'),
('df9', 'Louis Vuitton Imagination Eau de Parfum', 450000, 5.0, 'https://i.ibb.co/JwVDPt9P/Louis-Vuitton-Imagination-Eau-de-Parfum-one-of.jpg', 'Beauty', FALSE, FALSE, FALSE, TRUE, FALSE, 'Hyper premium luxury citrus and ambergris fresh collector blend.'),
('df10', 'Lattafa ASAD Oud Intense Scent', 110000, 4.7, 'https://i.ibb.co/ZRb203sQ/ASAD-by-Lattafa-is-a-captivating-fragrance.jpg', 'Beauty', FALSE, TRUE, FALSE, FALSE, FALSE, 'Rich spicy vanilla and precious agarwood oud intense.'),
('df11', 'Versace Eros Flame Intense EDP', 175000, 4.8, 'https://i.ibb.co/r2n71HPQ/Eros-Flame-By-Versace-3-4-EDP-Spray-for-Men-New.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Fiery red bottle carrying strong madagascar vanilla and cedarwood notes.'),

-- Beauty — Cosmetics
('lc1', 'Satin Matte Lip Velvet Complete Box', 95000, 4.8, 'https://i.ibb.co/hxwfxLhM/23925441769077480.jpg', 'Beauty', TRUE, FALSE, FALSE, FALSE, FALSE, 'Ultimate layout of ultra velvety matte colors.'),
('lc2', 'YSL Couture Radiant Cheek Velvet Blush', 85000, 4.8, 'https://i.ibb.co/xKr7V03L/Ysl-blush.jpg', 'Beauty', FALSE, TRUE, FALSE, FALSE, FALSE, 'Superb couture blush that adds radiant structure to your cheekbones.'),
('lc3', 'Royal Velvet Mattifying Compact Powder', 75000, 4.7, 'https://i.ibb.co/qFgtzdjW/347692033752795394.jpg', 'Beauty', FALSE, FALSE, TRUE, FALSE, FALSE, 'Luxury compact powder for a flawless velvet pore-free finish.'),
('lc4', 'Divine Silk Illuminator Highlighting Pen', 58000, 4.6, 'https://i.ibb.co/XZb68XkL/185632815887038645.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Liquid highlighters giving off a delicate luxury sheen.'),
('lc5', 'Sheer Nude Glow Satin Lipstick Set', 68000, 4.7, 'https://i.ibb.co/ynR1r2Ff/209135976442110853.jpg', 'Beauty', FALSE, FALSE, FALSE, FALSE, FALSE, 'Durable satin finish moisturizing lipsticks in premium gold tubes.'),
('lc6', 'YSL Golden Glamour Powder Foundation', 115000, 4.9, 'https://i.ibb.co/1tQQB1gt/Elegant-cosmetic-packaging-design-with-a-modern', 'Beauty', FALSE, FALSE, FALSE, TRUE, FALSE, 'Elegant mineral mattifying fluid with gold-trim luxurious casing.'),

-- Electronics — Tech
('te1', 'Future-Style Multi-Device Connector Hub', 125000, 4.8, 'https://i.ibb.co/qYMYxtJF/Discover-futuristic-lifestyle-tools-designed-to.jpg', 'Electronics', FALSE, TRUE, FALSE, FALSE, FALSE, 'Premium metal alloy device splitter styled for modern offices.'),
('te2', 'Titanium Alloy Slim Laptop Elevator', 65000, 4.7, 'https://i.ibb.co/S95rdjh/144185625573506331.jpg', 'Electronics', FALSE, FALSE, TRUE, FALSE, FALSE, 'Sleek titanium-grade laptop elevator with ergonomic adjustments.'),
('te3', 'INIU Safe Fast-Charge Pro Bank', 55000, 4.9, 'https://i.ibb.co/9mkkCjNy/From-INIU-the-SAFE-Fast-Charge-Pro-Experience-the.jpg', 'Electronics', TRUE, FALSE, FALSE, FALSE, FALSE, 'Safe fast-charging premium backup power pack.'),
('te4', 'Premium Suede-Interior Backpack Sleek', 110000, 4.8, 'https://i.ibb.co/x8G2W6yc/Upgrade-your-daily-carry-with-this-ultra-sleek.jpg', 'Electronics', FALSE, TRUE, FALSE, FALSE, FALSE, 'Highly padded and beautifully designed laptop backpack companion.'),
('te5', 'High-Speed Desktop Multi-Device Hub', 78000, 4.6, 'https://i.ibb.co/zTcBswnQ/92183123619663201.jpg', 'Electronics', FALSE, FALSE, FALSE, FALSE, FALSE, 'Durable gold-plated heavy duty connector hub.'),

-- Electronics — Audio
('wa1', 'True-Sound Elite Noise-Cancel Earbuds', 135000, 4.8, 'https://i.ibb.co/MmyrdHz/Enjoy-premium-sound-quality-with-these-True.jpg', 'Electronics', TRUE, FALSE, FALSE, FALSE, FALSE, 'Incredible depth of stereo active canceling ears buds.'),
('wa2', 'ACWO ESD16 Active Over-Ear Headset', 195000, 4.9, 'https://i.ibb.co/60MqnHWQ/Experience-premium-sound-with-the-ACWO-ESD16.jpg', 'Electronics', FALSE, TRUE, FALSE, FALSE, FALSE, 'Rich luxury acoustics meets premium protein leather build.'),
('wa3', 'NIRVANA Studio wireless Audio Headset', 180000, 4.8, 'https://i.ibb.co/5hbT90WS/Experience-premium-audio-with-the-stylish-NIRVANA.jpg', 'Electronics', FALSE, FALSE, TRUE, FALSE, FALSE, 'Acoustic audio master model crafted for elite home setups.'),
('wa4', 'Philips Premium 3D Stereo Headphones', 165000, 4.7, 'https://i.ibb.co/C33637hv/Elevate-Your-Audio-with-Philips-3-D-Stereo.jpg', 'Electronics', FALSE, FALSE, FALSE, FALSE, FALSE, '3D surround sound wireless headphones crafted by Philips.'),
('wa5', 'Beats Studio Pro Elite Immersive Headset', 295000, 5.0, 'https://i.ibb.co/tMfzLDcv/Experience-immersive-audio-with-the-Beats-Studio.jpg', 'Electronics', FALSE, FALSE, FALSE, TRUE, FALSE, 'Studio-quality audio with heavy bass active noise tracking.'),
('wa6', 'P9 Classic High-Fidelity Bluetooth Headset', 85000, 4.6, 'https://i.ibb.co/DPZCfGZ4/Upgrade-your-music-experience-with-P9-Bluetooth.jpg', 'Electronics', FALSE, FALSE, FALSE, FALSE, FALSE, 'Fashionable P9 bluetooth over-ears with sleek chrome structure.'),
('wa7', 'JBL Tune Premium Wireless Signature Buds', 120000, 4.8, 'https://i.ibb.co/pv08PNkX/Upgrade-your-audio-experience-with-the-JBL-Tune.jpg', 'Electronics', FALSE, TRUE, FALSE, FALSE, FALSE, 'Highly pure studio sound in a compact elegant shape by JBL.'),

-- Electronics — Watches
('ws1', 'S9 GPS Active Sport Chrono Watch', 145000, 4.7, 'https://i.ibb.co/ccHFP0h1/follow-me-to-get-1.jpg', 'Electronics', TRUE, FALSE, FALSE, FALSE, FALSE, 'Sporty active tracker watch showing metrics clearly.'),
('ws2', 'S9 Ultra 5G Smart Watch (8GB/128GB ROM)', 260000, 4.9, 'https://i.ibb.co/v4DsMJPH/S9-Ultra-5-G-Smartwatch-8-GB-RAM-128-GB-ROM.jpg', 'Electronics', FALSE, TRUE, FALSE, FALSE, FALSE, 'Rugged ultra watch featuring real 5G network slot and heavy RAM.'),
('ws3', 'Apple Watch Series 11 Chrome (42mm)', 550000, 5.0, 'https://i.ibb.co/hF1wtPTr/The-Apple-Watch-Series-11-42mm-is-a-sleek-and.jpg', 'Electronics', FALSE, FALSE, FALSE, TRUE, FALSE, 'The absolute state of smart wearables. Built with chrome and sapphire.'),
('ws4', 'Bluetooth Ultra U4 Series 10 Watch', 185000, 4.8, 'https://i.ibb.co/jPcggb2y/Relogio-Inteligente-Bluetooth-Ultra-U4-Series-10.jpg', 'Electronics', FALSE, FALSE, TRUE, FALSE, FALSE, 'Latest series model equipped with AI Voice assistant.'),
('ws5', 'Titanium Professional Chronometer X', 220000, 4.9, 'https://i.ibb.co/8LZ1SL5Q/3096293489398051.jpg', 'Electronics', TRUE, FALSE, FALSE, FALSE, FALSE, 'Heavy duty luxury titanium shell watch with exquisite golden dials.'),
('ws6', 'Lenovo T900 Ultra Series 9 Watch', 110000, 4.6, 'https://i.ibb.co/yBgtwqSb/Lenovo-T900-Ultra-Smart-Watch-Men-49mm-Series-9.jpg', 'Electronics', FALSE, FALSE, FALSE, FALSE, FALSE, 'Sturdy lifestyle sport watch crafted by Lenovo.'),

-- Accessories
('ac1', 'Executive Carbon Desk Tech Tray Set', 95000, 4.8, 'https://i.ibb.co/qMYp69Mp/556335360243455833.jpg', 'Accessories', TRUE, FALSE, FALSE, FALSE, FALSE, 'Fine black carbon finish accessory tray to secure keys, watch, and clips.'),
('ac2', 'Curated Modernist Full Desk Organizing Tray', 120000, 4.9, 'https://i.ibb.co/vxKYc8fR/Level-up-his-daily-routine-with-this-curated.jpg', 'Accessories', FALSE, TRUE, FALSE, FALSE, FALSE, 'An exquisitely structured wood-grain desktop valet organizing set.'),
('ac3', 'Ultra-Premium Executive Sync Cradle Dock', 145000, 4.8, 'https://i.ibb.co/0RWmZ9cy/Upgrade-your-style-with-this-ultra-premium-tech-1.jpg', 'Accessories', FALSE, FALSE, TRUE, FALSE, FALSE, 'Sophisticated metal charging mount stand for office shelves.'),
('ac4', 'Futuristic Smart Workspace Charging Platform', 180000, 4.9, 'https://i.ibb.co/rfQ9wDMw/Upgrade-your-workspace-with-this-futuristic-smart.jpg', 'Accessories', FALSE, TRUE, FALSE, FALSE, FALSE, 'Sleek geometric device dock with embedded rapid safe splitter.'),
('ac5', 'Apple Watch Series 11 GPS (46mm Jet Black)', 580000, 5.0, 'https://i.ibb.co/5Wv8bVn9/Apple-Watch-Series-11-GPS-46mm-with-Jet-Black.jpg', 'Accessories', FALSE, FALSE, FALSE, TRUE, FALSE, 'Superb wearable accessorized with premium jet black metallic layout.'),

-- VIP Services
('vip1', 'VIP Personal Styling Session', 500000, 5.0, 'https://i.ibb.co/JFS3dY2g/Wardrobe-stylist-branding-photoshoot-branding.jpg', 'VIP Services', TRUE, FALSE, FALSE, FALSE, FALSE, 'Custom elite styling consulting with luxury wardrobing specialists.'),
('vip2', '24/7 Premium Client Concierge Access', 750000, 5.0, 'https://i.ibb.co/7t9BK8LQ/Put-customer-care-first-by-offering-live-support.jpg', 'VIP Services', FALSE, FALSE, FALSE, TRUE, FALSE, 'All-inclusive support desk for priority booking, private flight reservation, and rare acquisitions.'),
('vip3', 'TRIPAVIP Seamless Luxury Chauffeur Transfer', 450000, 4.9, 'https://i.ibb.co/XrCJFZqY/Experience-seamless-VIP-transfers-with-TRIPAVIP.jpg', 'VIP Services', FALSE, TRUE, FALSE, FALSE, FALSE, 'Safe elite airport or executive luxury transport with dedicated chauffeured sedans.'),
('vip4', 'Bespoke Custom Sourced Diamond Consultation', 1500000, 5.0, 'https://i.ibb.co/fzZk4pKH/576671927335125325.jpg', 'VIP Services', FALSE, FALSE, FALSE, TRUE, FALSE, 'Direct workspace assistance sourcing high quality diamonds, gemstones, and rare jewelry.')
ON CONFLICT (id) DO NOTHING;
