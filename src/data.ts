import { Product, Testimonial, Category } from './types';

const DEFAULT_PRODUCTS: Product[] = [
  // silk evening gowns (Fashion)
  { id: 'sg1', name: 'Silk Gown (Satin Lining Edition)', price: 230000, rating: 4.9, image: 'https://i.ibb.co/TMRnzHf3/FABRIC-CARE-Shall-Satin-Lining-No-Cares-Machine.jpg', category: 'Fashion', isBestSeller: true, isTrending: true, description: 'Elegantly tailored silk evening gown featuring premium satin lining for ultimate comfort.' },
  { id: 'sg2', name: 'Silk Evening Gown (Atelier Special)', price: 245000, rating: 4.8, image: 'https://i.ibb.co/RG39Jw7X/DESCRIPTION.jpg', category: 'Fashion', isNewArrival: true, description: 'Exquisite atelier crafted evening dress that radiates sophistication for high society events.' },
  { id: 'sg3', name: 'Silk Gown (Lace Satin Lining)', price: 280000, rating: 5.0, image: 'https://i.ibb.co/3yRy4QPL/FABRIC-CARE-Shall-Lace-Satin-Lining-Yes-Cares.jpg', category: 'Fashion', isTrending: true, description: 'Elegamment designed lace-lined silk evening dress made for red-carpet moments.' },
  { id: 'sg4', name: 'Queen Cleopatra Pure Gold Evening Gown', price: 650000, rating: 5.0, image: 'https://i.ibb.co/xtqxh3wL/a-dress-made-from-gold.jpg', category: 'Fashion', isLimitedEdition: true, description: 'An absolute masterpiece of a dress made from gold threads and stunning detail work.' },
  { id: 'sg5', name: 'Gilded Luxury Gown N°1', price: 420000, rating: 4.7, image: 'https://i.ibb.co/1t1V5qfT/33917803440359491.jpg', category: 'Fashion', isTrending: true, description: 'Striking luxury gown with metallic gold highlights that commands attention.' },
  { id: 'sg6', name: 'Modest Red Crystal Beaded Mermaid Dress', price: 580000, rating: 5.0, image: 'https://i.ibb.co/hFSyzTPv/Modest-Red-Crystal-Beaded-Mermaid-Wedding-Dresses.jpg', category: 'Fashion', isBestSeller: true, description: 'Stunning mermaid-silhouette red gown hand-beaded with premium crystals and lace.' },
  { id: 'sg7', name: 'Gold Craftsmanship Evening Dress', price: 390000, rating: 4.6, image: 'https://i.ibb.co/VWfjcKcQ/craft.jpg', category: 'Fashion', description: 'Deep gold textured evening wear showcasing historic craftsmanship references.' },
  { id: 'sg8', name: 'Plus-Size Divine Mother Of The Bride Gown', price: 310000, rating: 4.9, image: 'https://i.ibb.co/JFMjcfT8/Xpluswear-Design-Plus-Size-Mother-Of-The-Bride.jpg', category: 'Fashion', isTrending: true, description: 'Tailored fit design premium plus size Mother of the Bride gown.' },
  { id: 'sg9', name: 'Mermaid Trumpet Floor-Length Evening Gown', price: 350000, rating: 4.8, image: 'https://i.ibb.co/Dfjg9nBs/Mermaid-Trumpet-Floor-Length-Evening-Gown-Elegant.jpg', category: 'Fashion', isNewArrival: true, description: 'Elegant trumpet floor-length evening gown cut for a flattering fluid look.' },
  { id: 'sg10', name: 'Sparkling Emerald High Slice Gown', price: 290000, rating: 4.8, image: 'https://i.ibb.co/RT7Kf2LP/4433299629291784.jpg', category: 'Fashion', isTrending: true, description: 'Dazzling emerald tinted high-slice gown with custom sparklers.' },
  { id: 'sg11', name: 'Lovely Sequins Backless Maxi Gown', price: 275000, rating: 4.9, image: 'https://i.ibb.co/wFsfjQ0t/Lovely-Sequins-Women-s-Backless-Maxi-Gown-All.jpg', category: 'Fashion', isNewArrival: true, description: 'Glistening backless maxi gown adorned in golden sequins.' },
  { id: 'sg12', name: 'Royal Dynasty Gold Sequins Gown', price: 480000, rating: 5.0, image: 'https://i.ibb.co/k6kJT33K/116108496639967985.jpg', category: 'Fashion', isLimitedEdition: true, description: 'Ultimate royal dynasty themed gold sequins gown for supreme formal entrance.' },
  { id: 'sg13', name: 'Rose Gold Princess Evening Gown', price: 395000, rating: 4.7, image: 'https://i.ibb.co/LDWpLBGm/58124651437810454.jpg', category: 'Fashion', description: 'A whimsical rose-gold tinted premium dress with gorgeous flow.' },
  { id: 'sg14', name: 'Champagne Sequins Gown Edition', price: 340000, rating: 4.8, image: 'https://i.ibb.co/gLJm5b1f/11329436556072374.jpg', category: 'Fashion', isTrending: true, description: 'Glistening champagne sequins design gown for majestic galas.' },
  { id: 'sg15', name: 'Luxe Crystal Embellished Gown', price: 520000, rating: 5.0, image: 'https://i.ibb.co/XZkXBBgD/70437491356028.jpg', category: 'Fashion', isLimitedEdition: true, description: 'Magnificently tailored evening wear with hand-stitched crystal borders.' },

  // designer handbags (Fashion)
  { id: 'hb1', name: 'Sleek Designer Tote Bag', price: 380000, rating: 4.9, image: 'https://i.ibb.co/0yTSy8j7/633387442584181.jpg', category: 'Fashion', isBestSeller: true, isTrending: true, description: 'A clean and sleek everyday designer carry-all tote bag.' },
  { id: 'hb2', name: 'Golden Chain Crossbody Bag', price: 360000, rating: 4.8, image: 'https://i.ibb.co/W8vVF8D/39969515438963713.jpg', category: 'Fashion', isNewArrival: true, description: 'Stunning premium crossbody handbag accompanied by signature golden link chains.' },
  { id: 'hb3', name: 'Premium Leather Top-Handle Bag', price: 395000, rating: 4.8, image: 'https://i.ibb.co/qYdCTp3n/10414642883533392-1.jpg', category: 'Fashion', description: 'Expertly shaped top-handle bag constructed from genuine full-grain leather.' },
  { id: 'hb4', name: 'Spanish Hand-crafted Luxury Handbag', price: 420000, rating: 5.0, image: 'https://i.ibb.co/PZnYBkYn/Luxury-designer-handbags-crafted-in-Spain.jpg', category: 'Fashion', isLimitedEdition: true, description: 'Luxury designer handbag crafted by artisan workshops in Spain.' },
  { id: 'hb5', name: 'Ivory Quilted Leather Bag', price: 350000, rating: 4.7, image: 'https://i.ibb.co/rGRdc4Zk/136093219988601129.jpg', category: 'Fashion', isTrending: true, description: 'Plush ivory white quilted handbag with heavy hardware locks.' },
  { id: 'hb6', name: 'Exquisite Quilted Carryall Hobo', price: 310000, rating: 4.6, image: 'https://i.ibb.co/Tq8fpLy3/You-Should-Also-Read.jpg', category: 'Fashion', description: 'A deep functional hobo bag featuring classy quilted stitch details.' },
  { id: 'hb7', name: 'Luxury Crimson Red Leather Satchel', price: 440000, rating: 4.9, image: 'https://i.ibb.co/sdsTwRD6/307370743341496765.jpg', category: 'Fashion', isNewArrival: true, description: 'Bold crimson red statement leather satchel.' },
  { id: 'hb8', name: 'Dior Cruise Collection Lady Dior Edition', price: 820000, rating: 5.0, image: 'https://i.ibb.co/y21nQZh/Brilliant-Luxury-Dior-Cruise-2016-Lady-Dior.jpg', category: 'Fashion', isLimitedEdition: true, description: 'An absolute collector item – Lady Dior from the Cruise collection.' },
  { id: 'hb9', name: 'Tan Vintage Leather Crossbody', price: 280000, rating: 4.5, image: 'https://i.ibb.co/HDPkKM4c/194217802675374674.jpg', category: 'Fashion', description: 'Beautifully aged tan leather shoulder companion.' },
  { id: 'hb10', name: 'Python Skin Textured Deluxe Handbag', price: 460000, rating: 4.8, image: 'https://i.ibb.co/DgVWXTGZ/70931762875733589.jpg', category: 'Fashion', isTrending: true, description: 'Exquisite python texture embossed luxury handbag.' },
  { id: 'hb11', name: 'Luxe Pearl White Wedding Handbag', price: 390000, rating: 4.9, image: 'https://i.ibb.co/vxc5hnb1/Get-ready-to-shine-on-your-big-day-with-our-1.jpg', category: 'Fashion', isNewArrival: true, description: 'Chic white handbag designed with a gorgeous pearl-beaded layout.' },
  { id: 'hb12', name: 'Monogram Designer Mini Pochette', price: 240000, rating: 4.7, image: 'https://i.ibb.co/twtpCBxD/3096293491122136.jpg', category: 'Fashion', description: 'Compact and classy miniature pouch with custom handle details.' },
  { id: 'hb13', name: 'Elegant Onyx Black Chain Crossbody', price: 360000, rating: 4.9, image: 'https://i.ibb.co/CZSdZV0/This-elegant-black-handbag-is-designed-with-a.jpg', category: 'Fashion', isBestSeller: true, description: 'An elegant black handbag designed with premium chain accents.' },
  { id: 'hb14', name: 'Modernist Suede Tan Belted Handbag', price: 385000, rating: 4.8, image: 'https://i.ibb.co/XfyWTyD0/Upgrade-your-style-with-this-luxury-handbag-for.jpg', category: 'Fashion', isTrending: true, description: 'Upgrade your look with this premium belted luxury bag.' },
  { id: 'hb15', name: 'Emerald Croc Textured Satchel', price: 410000, rating: 4.9, image: 'https://i.ibb.co/ycVYLMrs/234609461834511240.jpg', category: 'Fashion', isNewArrival: true, description: 'Captivating emerald croc skin pattern deep satchel.' },

  // velvet evening clutches (Fashion)
  { id: 'vc1', name: 'Velvet Royal Beaded Handbag', price: 180000, rating: 4.8, image: 'https://i.ibb.co/39J5y2rd/This-designer-luxury-beaded-handbag-is.jpg', category: 'Fashion', isBestSeller: true, description: 'A plush velvet evening bag with detailed golden bead decorations.' },
  { id: 'vc2', name: 'Trio-Set Suede Premium Clutch Purses', price: 145000, rating: 4.6, image: 'https://i.ibb.co/GvVQy030/3-Pcs-Clutch-Purses-for-Women-Handbag-Evening.jpg', category: 'Fashion', description: 'Versatile 3-piece evening clutch set in gorgeous dark shades.' },
  { id: 'vc3', name: 'Elegant Retro Shoulder Velvet Bag', price: 195000, rating: 4.7, image: 'https://i.ibb.co/YT8LMS7w/Elegant-Retro-Shoulder-Clutch-Bag-for-Women.jpg', category: 'Fashion', isTrending: true, description: 'Retro-inspired shoulder pouch finished in smooth royal velvet.' },
  { id: 'vc4', name: 'Velvet bird-in-bag Luxury Handbag', price: 230000, rating: 4.9, image: 'https://i.ibb.co/whp7Lqzt/Bird-in-Bag-Velvet-Luxe-Handbag-for-Women.jpg', category: 'Fashion', isNewArrival: true, description: 'Exquisite velvet handle bag decorated with custom golden avian brackets.' },
  { id: 'vc5', name: 'Golden Maroon Metallic Wine Purse', price: 175000, rating: 4.5, image: 'https://i.ibb.co/cSCKD3FH/Colour-Wine-Purple-with-metallic-Golden.jpg', category: 'Fashion', description: 'Sensational wine purple velvet purse trimmed in gold borders.' },
  { id: 'vc6', name: 'Rhinestone Crystal Studded Metal Clutch', price: 210000, rating: 4.8, image: 'https://i.ibb.co/mCC53R0Q/Rhinestone-crystal-studded-clutch-metal-hardware.jpg', category: 'Fashion', isTrending: true, description: 'Dazzling rhinestone-studded evening clutch frame with gold-tinted metal hardware.' },
  { id: 'vc7', name: 'Velvet Day Crown Royal Stitch Clutch', price: 160000, rating: 4.6, image: 'https://i.ibb.co/wrCb31vm/Fashion-Women-Bags-Velvet-Day-Clutch-Crown.jpg', category: 'Fashion', description: 'A classic velvet pouch topped with a bespoke crown ornament clasp.' },
  { id: 'vc8', name: 'Royal Maroon Velvet Studded Clutch', price: 185000, rating: 4.8, image: 'https://i.ibb.co/prsw4ddB/947726315356107602.jpg', category: 'Fashion', isNewArrival: true, description: 'Precious royal maroon velvet purse covered in crystalline studs.' },
  { id: 'vc9', name: 'Luxury Beaded Pearl Evening Clutch', price: 240000, rating: 4.9, image: 'https://i.ibb.co/przhDFBS/710513278752110834.jpg', category: 'Fashion', isBestSeller: true, description: 'Glistening pearl and gemstone-encrusted luxury clutch.' },
  { id: 'vc10', name: 'Luxe Rhinestone Embellished Clutch', price: 190000, rating: 4.7, image: 'https://i.ibb.co/ccdx8Xxm/Category-Clutch-Embellishment-Rhinestone.jpg', category: 'Fashion', description: 'Delicately aligned rhinestones on premium velvet background.' },
  { id: 'vc11', name: 'Stunning Chic Pearl Knot Purse', price: 215000, rating: 4.8, image: 'https://i.ibb.co/ccVjxpcD/This-Chic-Handbag-Features-A-Stunning-Pearl.jpg', category: 'Fashion', isTrending: true, description: 'Chic designer handbag ornamented with oversized decorative pearls.' },
  { id: 'vc12', name: 'Heart-Shaped Exquisite Maroon Clutch', price: 260000, rating: 5.0, image: 'https://i.ibb.co/Xr5T4fZq/Make-a-bold-statement-with-this-exquisite-maroon.jpg', category: 'Fashion', isLimitedEdition: true, description: 'A bold, heart-configured designer velvet purse in rich maroon colour.' },
  { id: 'vc13', name: 'Sparkling Silver Evening Bag SHEIN', price: 120000, rating: 4.5, image: 'https://i.ibb.co/TDrnd77x/Don-t-miss-this-hot-deal-on-SHEIN-Save-big-on.jpg', category: 'Fashion', isFlashSale: true, description: 'Popular glitter chain evening clutch for midnight events.' },
  { id: 'vc14', name: 'Maroon Velvet Gilded Evening Clutch', price: 170000, rating: 4.8, image: 'https://i.ibb.co/3Y18DxNS/Elevate-your-style-with-this-elegant-velvet-maroon.jpg', category: 'Fashion', isNewArrival: true, description: 'Elegantly slim velvet envelope clutch in rich deep maroon.' },
  { id: 'vc15', name: 'Green Velvet Vintage Emerald Clutch', price: 195000, rating: 4.8, image: 'https://i.ibb.co/0ytH56DH/Green-Velvet-Evening-Clutch-Bag-Vintage-Inspired.jpg', category: 'Fashion', isTrending: true, description: 'Deep forest green vintage-style velvet clutch for formal affairs.' },
  { id: 'vc16', name: 'European Handcrafted Maroon Gold Clutch', price: 250000, rating: 4.9, image: 'https://i.ibb.co/WNG91w5h/Elevate-your-evening-look-with-pure-European.jpg', category: 'Fashion', isLimitedEdition: true, description: 'Finely beaded pure European-styled maroon clutch with heavy gold trims.' },
  { id: 'vc17', name: 'Wine Quilted Diamond Pattern Clutch', price: 165000, rating: 4.6, image: 'https://i.ibb.co/KjMpdcTZ/704180091781155505.jpg', category: 'Fashion', description: 'Rich wine tone clutch showcasing beautiful diamond pattern quilted stich.' },

  // beauty & care
  { id: 'bc1', name: 'Ted Baker Floral Hand & Face Lotion Set', price: 85000, rating: 4.7, image: 'https://i.ibb.co/LzWpShLK/A-selection-of-Ted-Baker-creams-and-even-a-floral.jpg', category: 'Beauty', isBestSeller: true, description: 'Hydrating face and hand creams styled in a gorgeous floral set.' },
  { id: 'bc2', name: 'Medicube Collagen Overnight Wrap Mask', price: 65000, rating: 4.8, image: 'https://i.ibb.co/MD2WML5R/Medicube-Collagen-Overnight-Wrapping-Peel-Off.jpg', category: 'Beauty', isTrending: true, description: 'State-of-the-art collagen overnight wrapping peel-off mask.' },
  { id: 'bc3', name: 'Luxury Dermatological Flatlay Collection', price: 140000, rating: 4.8, image: 'https://i.ibb.co/gFPM8BR1/This-aesthetic-skincare-flatlay-features-trusted.jpg', category: 'Beauty', isNewArrival: true, description: 'An aesthetic skincare flatlay of elite medical-grade skin products.' },
  { id: 'bc4', name: 'Sali Hughes x Revolution Skincare Serum', price: 72000, rating: 4.7, image: 'https://i.ibb.co/7JcDScQ5/Sali-Hughes-X-Revolution-Skincare-The-Vogue.jpg', category: 'Beauty', description: 'Vogue-approved glow serum co-created with Sali Hughes.' },
  { id: 'bc5', name: 'Organic Pore Tightening Toner Pads', price: 55000, rating: 4.6, image: 'https://i.ibb.co/3XjC0F4/These-toner-pads-tighten-pores-and-smooth-texture.jpg', category: 'Beauty', description: 'Pre-soaked treatment pads formulated to tighten pores and refine texture.' },
  { id: 'bc6', name: 'Rose Bloom Essence Radiance Serum', price: 95000, rating: 4.8, image: 'https://i.ibb.co/TpKXjsM/311029918040887743.jpg', category: 'Beauty', isTrending: true, description: 'A clean and clarifying serum capturing premium rose flower essence.' },
  { id: 'bc7', name: 'Watermelon CTM Balancing Cleanser Kit', price: 68000, rating: 4.7, image: 'https://i.ibb.co/twdwZV4f/Dot-Key-Watermelon-CTM-Kit-Cleanser-Toner.jpg', category: 'Beauty', isNewArrival: true, description: 'Dot & Key watermelon cleanser, toner, and moisturizer combination.' },
  { id: 'bc8', name: 'Artisan Savon Natural Soap Pack', price: 35000, rating: 4.5, image: 'https://i.ibb.co/htgXscG/Les-meilleurs-savons-pour-toi.jpg', category: 'Beauty', description: 'An elegant selection of botanical French-style artisan soaps.' },
  { id: 'bc9', name: 'Dry Skin Barrier Recovery Morning Hydra', price: 80000, rating: 4.9, image: 'https://i.ibb.co/tTQMRMxW/Beautiful-morning-skincare-routine-for-dry-skin.jpg', category: 'Beauty', isBestSeller: true, description: 'Rich morning hydrator solution set for soothing dry skin cells.' },
  { id: 'bc10', name: 'Calming Botanical Balance Skincare Mist', price: 78000, rating: 4.8, image: 'https://i.ibb.co/5X4bHPpz/Create-the-perfect-calming-skincare-vibe-with-this.jpg', category: 'Beauty', description: 'Lightweight soothing mist designed to establish a perfect layout of calmness.' },

  // premium skincare sets
  { id: 'ps1', name: 'Glown Ultimate Restoration Skincare Set', price: 190000, rating: 4.9, image: 'https://i.ibb.co/C3qcXksb/Upgrade-your-skincare-routine-with-the-Glown.jpg', category: 'Beauty', isBestSeller: true, isTrending: true, description: 'Full elite skin restoration set including facial cleanser and nourishing oils.' },
  { id: 'ps2', name: 'Youth Renewal Advanced Correction Set', price: 220000, rating: 5.0, image: 'https://i.ibb.co/Txxyvtjc/41799102785845930.jpg', category: 'Beauty', isLimitedEdition: true, description: 'Intense cell rejuvenation system curated for overnight renewal.' },
  { id: 'ps3', name: 'Pure Gold Ampoule Deep Revitaliser Kit', price: 260000, rating: 4.9, image: 'https://i.ibb.co/DHBjD7jj/479281585366433742.jpg', category: 'Beauty', isTrending: true, description: 'Gold-infused revitalising pack for deep wrinkles and elasticity improvement.' },
  { id: 'ps4', name: 'Sakura Blossom Complex & Glow System', price: 185000, rating: 4.8, image: 'https://i.ibb.co/Zz9LGd0r/7881368094217107.jpg', category: 'Beauty', isNewArrival: true, description: 'Japanese Sakura-sourced complex targeting cellular level skin radiance.' },
  { id: 'ps5', name: 'The Gentlemen Experience Grooming Kit', price: 150000, rating: 4.7, image: 'https://i.ibb.co/PzvwGK6s/Gift-Set-For-Men-s-The-Gentlemen-Experience-Set.jpg', category: 'Beauty', description: 'Exclusive clean grooming set specifically designed for the modern gentleman.' },
  { id: 'ps6', name: 'Bio-Active Anti-Aging Treatment Set', price: 240000, rating: 4.9, image: 'https://i.ibb.co/gLFzkG0h/Upgrade-your-skincare-routine-with-this-Premium-1.jpg', category: 'Beauty', isBestSeller: true, description: 'A multi-step premium correction regimen styled with high bioactive formulas.' },
  { id: 'ps7', name: 'Cohesive Shelf Premium Regenerist Kit', price: 210000, rating: 4.8, image: 'https://i.ibb.co/HpCf78py/Replacing-a-cluttered-shelf-with-a-cohesive.jpg', category: 'Beauty', description: 'Clear out the clutter with a cohesive set of essential skin hydrators.' },
  { id: 'ps8', name: 'Botanical Glow Sourced Luxury Gift Box', price: 175000, rating: 4.7, image: 'https://i.ibb.co/MbyY9JD/An-elegant-skincare-gift-set-packaging-design.jpg', category: 'Beauty', description: 'An elegant gift box of delicate botanical cleansers and skin softeners.' },
  { id: 'ps9', name: 'Daily Hydration Infusion Premium Ritual', price: 195000, rating: 4.9, image: 'https://i.ibb.co/Kcf1Rvgx/Elevate-your-daily-glow-with-this-premium-skincare.jpg', category: 'Beauty', isNewArrival: true, description: 'Luxe skin elixirs designed to provide deep daily moisturizing treatment.' },
  { id: 'ps10', name: 'Pure Japan Sakura Glow Premium Box', price: 230000, rating: 5.0, image: 'https://i.ibb.co/bMpwxZZ6/Nwt-Premium-Japan-Sakura-Skincare-Set-If-You-Are.jpg', category: 'Beauty', isLimitedEdition: true, description: 'Imported Japan-formulated Sakura box set containing premium essences.' },
  { id: 'ps11', name: 'The History of Whoo Gongjinhyang Soo Set', price: 420000, rating: 5.0, image: 'https://i.ibb.co/hFgm3vNY/The-history-of-Whoo-Gongjinhyang-So-Special.jpg', category: 'Beauty', isLimitedEdition: true, description: 'Ultra royal luxury skincare collection showcasing imperial Korean formulas.' },

  // designer fragrances
  { id: 'df1', name: 'Dusty Pink Collar Glass Embellished EDP', price: 160000, rating: 4.8, image: 'https://i.ibb.co/HW1SNwh/Dusty-Pink-Collar-Glass-Embellished.jpg', category: 'Beauty', isBestSeller: true, description: 'Bespoke crystal-cut pink container containing majestic floral mist.' },
  { id: 'df2', name: 'Classic French Rose Imperial Perfume', price: 185000, rating: 4.9, image: 'https://i.ibb.co/LdPvhx9w/Discover-luxury-perfumes-that-smell-elegant-and.jpg', category: 'Beauty', isTrending: true, description: 'High-end elegant French rose fragrance that leaves a lasting premium trace.' },
  { id: 'df3', name: 'Gold Luxe Amber Eau de Parfum', price: 220000, rating: 4.8, image: 'https://i.ibb.co/Zzz4tS67/841469511668723005.jpg', category: 'Beauty', isNewArrival: true, description: 'Deep amber woody notes blended for high-profile evenings.' },
  { id: 'df4', name: 'Pure Luxury Vibe Signature Perfume', price: 195000, rating: 4.8, image: 'https://i.ibb.co/mrL65ymb/perfumes-instantly-give-off-a-pure-luxury-vibe-the.jpg', category: 'Beauty', description: 'An enchanting scent designed to instantly give off a pure luxury vibe.' },
  { id: 'df5', name: 'Chanel Classic N°5 Luxury Icon', price: 320000, rating: 5.0, image: 'https://i.ibb.co/N2ybDmPS/Chanel-perfume-is-the-ultimate-symbol-of-elegance.jpg', category: 'Beauty', isLimitedEdition: true, description: 'The timeless symbol of French elegance and haute luxury.' },
  { id: 'df6', name: 'Aventos Pour Homme 100ml Best-Seller', price: 160000, rating: 4.9, image: 'https://i.ibb.co/MyqSZ2g8/Aventos-100ml-One-of-our-best-seller-perfume-for.jpg', category: 'Beauty', isBestSeller: true, description: 'Unmatched masculine freshness with deep oakmoss and blackcurrant.' },
  { id: 'df7', name: 'Yves Saint Laurent MYSLF Le Parfum', price: 245000, rating: 5.0, image: 'https://i.ibb.co/m59CQJMh/YVES-SAINT-LAURENT-MYSLF-Le-Parfum-by-Yves-Saint.jpg', category: 'Beauty', isNewArrival: true, description: 'Yves Saint Laurent premium intense wood and orange blossom perfume.' },
  { id: 'df8', name: 'Azzaro The Most Wanted Parfum', price: 195000, rating: 4.8, image: 'https://i.ibb.co/KpwcvYVH/Amazon-com-Azzaro-The-Most-Wanted-Parfum.jpg', category: 'Beauty', description: 'Highly seductive cardamom and ginger woods luxury parfum.' },
  { id: 'df9', name: 'Louis Vuitton Imagination Eau de Parfum', price: 450000, rating: 5.0, image: 'https://i.ibb.co/JwVDPt9P/Louis-Vuitton-Imagination-Eau-de-Parfum-one-of.jpg', category: 'Beauty', isLimitedEdition: true, description: 'Hyper premium luxury citrus and ambergris fresh collector blend.' },
  { id: 'df10', name: 'Lattafa ASAD Oud Intense Scent', price: 110000, rating: 4.7, image: 'https://i.ibb.co/ZRb203sQ/ASAD-by-Lattafa-is-a-captivating-fragrance.jpg', category: 'Beauty', isTrending: true, description: 'Rich spicy vanilla and precious agarwood oud intense.' },
  { id: 'df11', name: 'Versace Eros Flame Intense EDP', price: 175000, rating: 4.8, image: 'https://i.ibb.co/r2n71HPQ/Eros-Flame-By-Versace-3-4-EDP-Spray-for-Men-New.jpg', category: 'Beauty', description: 'Fiery red bottle carrying strong madagascar vanilla and cedarwood notes.' },

  // luxury cosmetics
  { id: 'lc1', name: 'Satin Matte Lip Velvet Complete Box', price: 95000, rating: 4.8, image: 'https://i.ibb.co/hxwfxLhM/23925441769077480.jpg', category: 'Beauty', isBestSeller: true, description: 'Ultimate layout of ultra velvety matte colors.' },
  { id: 'lc2', name: 'YSL Couture Radiant Cheek Velvet Blush', price: 85000, rating: 4.8, image: 'https://i.ibb.co/xKr7V03L/Ysl-blush.jpg', category: 'Beauty', isTrending: true, description: 'Superb couture blush that adds radiant structure to your cheekbones.' },
  { id: 'lc3', name: 'Royal Velvet Mattifying Compact Powder', price: 75000, rating: 4.7, image: 'https://i.ibb.co/qFgtzdjW/347692033752795394.jpg', category: 'Beauty', isNewArrival: true, description: 'Luxury compact powder for a flawless velvet pore-free finish.' },
  { id: 'lc4', name: 'Divine Silk Illuminator Highlighting Pen', price: 58000, rating: 4.6, image: 'https://i.ibb.co/XZb68XkL/185632815887038645.jpg', category: 'Beauty', description: 'Liquid highlighters giving off a delicate luxury sheen.' },
  { id: 'lc5', name: 'Sheer Nude Glow Satin Lipstick Set', price: 68000, rating: 4.7, image: 'https://i.ibb.co/ynR1r2Ff/209135976442110853.jpg', category: 'Beauty', description: 'Durable satin finish moisturizing lipsticks in premium gold tubes.' },
  { id: 'lc6', name: 'YSL Golden Glamour Powder Foundation', price: 115000, rating: 4.9, image: 'https://i.ibb.co/1tQQB1gt/Elegant-cosmetic-packaging-design-with-a-modern', category: 'Beauty', isLimitedEdition: true, description: 'Elegant mineral mattifying fluid with gold-trim luxurious casing.' },

  // tech & electronics
  { id: 'te1', name: 'Future-Style Multi-Device Connector Hub', price: 125000, rating: 4.8, image: 'https://i.ibb.co/qYMYxtJF/Discover-futuristic-lifestyle-tools-designed-to.jpg', category: 'Electronics', isTrending: true, description: 'Premium metal alloy device splitter styled for modern offices.' },
  { id: 'te2', name: 'Titanium Alloy Slim Laptop Elevator', price: 65000, rating: 4.7, image: 'https://i.ibb.co/S95rdjh/144185625573506331.jpg', category: 'Electronics', isNewArrival: true, description: 'Sleek titanium-grade laptop elevator with ergonomic adjustments.' },
  { id: 'te3', name: 'INIU Safe Fast-Charge Pro Bank', price: 55000, rating: 4.9, image: 'https://i.ibb.co/9mkkCjNy/From-INIU-the-SAFE-Fast-Charge-Pro-Experience-the.jpg', category: 'Electronics', isBestSeller: true, description: 'Safe fast-charging premium backup power pack.' },
  { id: 'te4', name: 'Premium Suede-Interior Backpack Sleek', price: 110000, rating: 4.8, image: 'https://i.ibb.co/x8G2W6yc/Upgrade-your-daily-carry-with-this-ultra-sleek.jpg', category: 'Electronics', isTrending: true, description: 'Highly padded and beautifully designed laptop backpack companion.' },
  { id: 'te5', name: 'High-Speed Desktop Multi-Device Hub', price: 78000, rating: 4.6, image: 'https://i.ibb.co/zTcBswnQ/92183123619663201.jpg', category: 'Electronics', description: 'Durable gold-plated heavy duty connector hub.' },

  // premium wireless audio
  { id: 'wa1', name: 'True-Sound Elite Noise-Cancel Earbuds', price: 135000, rating: 4.8, image: 'https://i.ibb.co/MmyrdHz/Enjoy-premium-sound-quality-with-these-True.jpg', category: 'Electronics', isBestSeller: true, description: 'Incredible depth of stereo active canceling ears buds.' },
  { id: 'wa2', name: 'ACWO ESD16 Active Over-Ear Headset', price: 195000, rating: 4.9, image: 'https://i.ibb.co/60MqnHWQ/Experience-premium-sound-with-the-ACWO-ESD16.jpg', category: 'Electronics', isTrending: true, description: 'Rich luxury acoustics meets premium protein leather build.' },
  { id: 'wa3', name: 'NIRVANA Studio wireless Audio Headset', price: 180000, rating: 4.8, image: 'https://i.ibb.co/5hbT90WS/Experience-premium-audio-with-the-stylish-NIRVANA.jpg', category: 'Electronics', isNewArrival: true, description: 'Acoustic audio master model crafted for elite home setups.' },
  { id: 'wa4', name: 'Philips Premium 3D Stereo Headphones', price: 165000, rating: 4.7, image: 'https://i.ibb.co/C33637hv/Elevate-Your-Audio-with-Philips-3-D-Stereo.jpg', category: 'Electronics', description: '3D surround sound wireless headphones crafted by Philips.' },
  { id: 'wa5', name: 'Beats Studio Pro Elite Immersive Headset', price: 295000, rating: 5.0, image: 'https://i.ibb.co/tMfzLDcv/Experience-immersive-audio-with-the-Beats-Studio.jpg', category: 'Electronics', isLimitedEdition: true, description: 'Studio-quality audio with heavy bass active noise tracking.' },
  { id: 'wa6', name: 'P9 Classic High-Fidelity Bluetooth Headset', price: 85000, rating: 4.6, image: 'https://i.ibb.co/DPZCfGZ4/Upgrade-your-music-experience-with-P9-Bluetooth.jpg', category: 'Electronics', description: 'Fashionable P9 bluetooth over-ears with sleek chrome structure.' },
  { id: 'wa7', name: 'JBL Tune Premium Wireless Signature Buds', price: 120000, rating: 4.8, image: 'https://i.ibb.co/pv08PNkX/Upgrade-your-audio-experience-with-the-JBL-Tune.jpg', category: 'Electronics', isTrending: true, description: 'Highly pure studio sound in a compact elegant shape by JBL.' },

  // smart watch series
  { id: 'ws1', name: 'S9 GPS Active Sport Chrono Watch', price: 145000, rating: 4.7, image: 'https://i.ibb.co/ccHFP0h1/follow-me-to-get-1.jpg', category: 'Electronics', isBestSeller: true, description: 'Sporty active tracker watch showing metrics clearly.' },
  { id: 'ws2', name: 'S9 Ultra 5G Smart Watch (8GB/128GB ROM)', price: 260000, rating: 4.9, image: 'https://i.ibb.co/v4DsMJPH/S9-Ultra-5-G-Smartwatch-8-GB-RAM-128-GB-ROM.jpg', category: 'Electronics', isTrending: true, description: 'Rugged ultra watch featuring real 5G network slot and heavy RAM.' },
  { id: 'ws3', name: 'Apple Watch Series 11 Chrome (42mm)', price: 550000, rating: 5.0, image: 'https://i.ibb.co/hF1wtPTr/The-Apple-Watch-Series-11-42mm-is-a-sleek-and.jpg', category: 'Electronics', isLimitedEdition: true, description: 'The absolute state of smart wearables. Built with chrome and sapphire.' },
  { id: 'ws4', name: 'Bluetooth Ultra U4 Series 10 Watch', price: 185000, rating: 4.8, image: 'https://i.ibb.co/jPcggb2y/Relogio-Inteligente-Bluetooth-Ultra-U4-Series-10.jpg', category: 'Electronics', isNewArrival: true, description: 'Latest series model equipped with AI Voice assistant.' },
  { id: 'ws5', name: 'Titanium Professional Chronometer X', price: 220000, rating: 4.9, image: 'https://i.ibb.co/8LZ1SL5Q/3096293489398051.jpg', category: 'Electronics', isBestSeller: true, description: 'Heavy duty luxury titanium shell watch with exquisite golden dials.' },
  { id: 'ws6', name: 'Lenovo T900 Ultra Series 9 Watch', price: 110000, rating: 4.6, image: 'https://i.ibb.co/yBgtwqSb/Lenovo-T900-Ultra-Smart-Watch-Men-49mm-Series-9.jpg', category: 'Electronics', description: 'Sturdy lifestyle sport watch crafted by Lenovo.' },

  // high-end tech accessories
  { id: 'ac1', name: 'Executive Carbon Desk Tech Tray Set', price: 95000, rating: 4.8, image: 'https://i.ibb.co/qMYp69Mp/556335360243455833.jpg', category: 'Accessories', isBestSeller: true, description: 'Fine black carbon finish accessory tray to secure keys, watch, and clips.' },
  { id: 'ac2', name: 'Curated Modernist Full Desk Organizing Tray', price: 120000, rating: 4.9, image: 'https://i.ibb.co/vxKYc8fR/Level-up-his-daily-routine-with-this-curated.jpg', category: 'Accessories', isTrending: true, description: 'An exquisitely structured wood-grain desktop valet organizing set.' },
  { id: 'ac3', name: 'Ultra-Premium Executive Sync Cradle Dock', price: 145000, rating: 4.8, image: 'https://i.ibb.co/0RWmZ9cy/Upgrade-your-style-with-this-ultra-premium-tech-1.jpg', category: 'Accessories', isNewArrival: true, description: 'Sophisticated metal charging mount stand for office shelves.' },
  { id: 'ac4', name: 'Futuristic Smart Workspace Charging Platform', price: 180000, rating: 4.9, image: 'https://i.ibb.co/rfQ9wDMw/Upgrade-your-workspace-with-this-futuristic-smart.jpg', category: 'Accessories', isTrending: true, description: 'Sleek geometric device dock with embedded rapid safe splitter.' },
  { id: 'ac5', name: 'Apple Watch Series 11 GPS (46mm Jet Black)', price: 580000, rating: 5.0, image: 'https://i.ibb.co/5Wv8bVn9/Apple-Watch-Series-11-GPS-46mm-with-Jet-Black.jpg', category: 'Accessories', isLimitedEdition: true, description: 'Superb wearable accessorized with premium jet black metallic layout.' },

  // VIP Services (Category: Services)
  { id: 'vip1', name: 'VIP Personal Styling Session', price: 500000, rating: 5.0, image: 'https://i.ibb.co/JFS3dY2g/Wardrobe-stylist-branding-photoshoot-branding.jpg', category: 'VIP Services', isBestSeller: true, description: 'Custom elite styling consulting with luxury wardrobing specialists.' },
  { id: 'vip2', name: '24/7 Premium Client Concierge Access', price: 750000, rating: 5.0, image: 'https://i.ibb.co/7t9BK8LQ/Put-customer-care-first-by-offering-live-support.jpg', category: 'VIP Services', isLimitedEdition: true, description: 'All-inclusive support desk for priority booking, private flight reservation, and rare acquisitions.' },
  { id: 'vip3', name: 'TRIPAVIP Seamless Luxury Chauffeur Transfer', price: 450000, rating: 4.9, image: 'https://i.ibb.co/XrCJFZqY/Experience-seamless-VIP-transfers-with-TRIPAVIP.jpg', category: 'VIP Services', isTrending: true, description: 'Safe elite airport or executive luxury transport with dedicated chauffeured sedans.' },
  { id: 'vip4', name: 'Bespoke Custom Sourced Diamond Consultation', price: 1500000, rating: 5.0, image: 'https://i.ibb.co/fzZk4pKH/576671927335125325.jpg', category: 'VIP Services', isLimitedEdition: true, description: 'Direct workspace assistance sourcing high quality diamonds, gemstones, and rare jewelry.' }
];

export const products: Product[] = [];

// Initialize products in-place with localStorage caching
const cachedProducts = typeof window !== 'undefined' ? localStorage.getItem('babylee_products') : null;
if (cachedProducts) {
  try {
    const parsed = JSON.parse(cachedProducts);
    if (Array.isArray(parsed) && parsed.length > 0) {
      products.push(...parsed);
    } else {
      products.push(...DEFAULT_PRODUCTS);
    }
  } catch (e) {
    products.push(...DEFAULT_PRODUCTS);
  }
} else {
  products.push(...DEFAULT_PRODUCTS);
  if (typeof window !== 'undefined') {
    localStorage.setItem('babylee_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
}

export function saveProductsToStorage() {
  if (typeof window !== 'undefined') {
    localStorage.setItem('babylee_products', JSON.stringify(products));
    window.dispatchEvent(new CustomEvent('products-updated'));
  }
}

export const categories: Category[] = [
  { id: 'c1', name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=800' },
  { id: 'c2', name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800' },
  { id: 'c3', name: 'Beauty', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800' },
  { id: 'c4', name: 'Accessories', image: 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800' },
  { id: 'c5', name: 'VIP Services', image: 'https://i.ibb.co/6cQfJ6Vv/Stand-out-with-this-bold-and-futuristic-Neon-VIP.jpg' }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Chinedu Okafor',
    text: 'The optimal luxury shopping experience in Nigeria. Fast delivery, secure Paystack checkout, and the watch quality is completely breathtaking!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Amara Nwachukwu',
    text: 'BABY LEE Luxuries transformed my wardrobe. Their beauty and fashion collections are elegantly curated for modern working professionals.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't3',
    name: 'David Balogun',
    text: 'Exceptional support! From tracking my order to final delivery, the VIP concierge made purchasing my designer items perfectly seamless.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200'
  }
];
