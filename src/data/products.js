export const products = [
  // ==================== MEN'S COLLECTION ====================
  {
    id: 'uf-men-01',
    title: 'City Core Heavyweight Hoodie',
    category: 'mens-shirts',
    group: 'men',
    price: 1899,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 184,
    stock: 14,
    image: '/products/hoodie_stone.jpg',
    images: [
      '/products/hoodie_stone.jpg', // Stone Heather Grey
      '/products/hoodie_charcoal.jpg', // Charcoal Grey
      '/products/hoodie_black.jpg', // Jet Black
    ],
    description: 'Constructed from 480 GSM French terry cotton with a structured boxy silhouette, double-layered hood, and ribbed side gussets.',
    features: ['480 GSM French Terry', 'Double-layered hood', 'Drop-shoulder boxy fit', 'Pre-shrunk cotton'],
    colors: ['Stone', 'Charcoal', 'Black']
  },
  {
    id: 'uf-men-02',
    title: 'Milano Relaxed Linen Overshirt',
    category: 'mens-shirts',
    group: 'men',
    price: 2499,
    originalPrice: 3199,
    rating: 4.8,
    reviews: 142,
    stock: 9,
    image: '/products/overshirt_sand.jpg',
    images: [
      '/products/overshirt_sand.jpg', // Sand linen overshirt
      '/products/overshirt_olive.jpg', // Olive linen overshirt
      '/products/overshirt_navy.jpg', // Navy linen overshirt
    ],
    description: 'Pure Normandy linen overshirt woven with subtle slub texture for effortless warm-weather layering with horn-finish buttons.',
    features: ['100% Normandy Linen', 'Horn-effect buttons', 'Chest patch pockets', 'Relaxed camp collar'],
    colors: ['Sand', 'Olive', 'Navy']
  },
  {
    id: 'uf-men-03',
    title: 'Drift Heavy Cotton Workwear Jacket',
    category: 'mens-shirts',
    group: 'men',
    price: 3299,
    originalPrice: 4299,
    rating: 4.9,
    reviews: 96,
    stock: 6,
    image: '/products/jacket_khaki.jpg',
    images: [
      '/products/jacket_khaki.jpg', // Khaki colorway
      '/products/jacket_charcoal.jpg', // Charcoal colorway
      '/products/jacket_navy.jpg', // Navy colorway
    ],
    description: 'Heritage chore jacket in heavyweight 12oz cotton twill. Features reinforced triple-needle stitching and utility patch pockets.',
    features: ['12oz Canvas Twill', 'Reinforced utility pockets', 'Antique brass hardware', 'Straight cut drape'],
    colors: ['Khaki', 'Charcoal', 'Navy']
  },
  {
    id: 'uf-men-04',
    title: 'Studio Mercerized Crew Tee',
    category: 'tops',
    group: 'men',
    price: 1099,
    originalPrice: 1499,
    rating: 4.7,
    reviews: 210,
    stock: 22,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80', // White
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=80', // Stone
    ],
    description: 'Silky mercerized Pima cotton tee with a luminous sheen, taped neckline, and resilient shape retention wash after wash.',
    features: ['100% Peruvian Pima Cotton', 'Mercerized finish', 'Anti-twist rib neckline', 'Tailored casual fit'],
    colors: ['Black', 'White', 'Stone']
  },
  {
    id: 'uf-men-05',
    title: 'Atelier Cashmere-Blend Knit Polo',
    category: 'mens-shirts',
    group: 'men',
    price: 2799,
    originalPrice: 3499,
    rating: 4.8,
    reviews: 88,
    stock: 7,
    image: '/products/polo_stone.jpg',
    images: [
      '/products/polo_stone.jpg', // Stone colorway
      '/products/polo_navy.jpg', // Navy colorway
      '/products/polo_brown.jpg', // Brown colorway
    ],
    description: 'Fine-gauge knit polo blending extra-fine Merino wool with Mongolian cashmere for lightweight warmth and sophisticated drape.',
    features: ['70% Merino Wool, 30% Cashmere', 'Mother-of-pearl buttons', 'Ribbed cuffs and hem', 'Tailored fit'],
    colors: ['Stone', 'Navy', 'Brown']
  },
  {
    id: 'uf-men-06',
    title: 'Kyoto Wide-Leg Pleated Trouser',
    category: 'tops',
    group: 'men',
    price: 2899,
    originalPrice: 3699,
    rating: 4.9,
    reviews: 134,
    stock: 11,
    image: '/products/trouser_black.jpg',
    images: [
      '/products/trouser_black.jpg', // Black colorway
      '/products/trouser_sand.jpg', // Sand colorway
      '/products/trouser_charcoal.jpg', // Charcoal colorway
    ],
    description: 'Modern relaxed trouser engineered with double front pleats, hidden internal waistband drawstring, and architectural drape.',
    features: ['Wool-blend gabardine', 'Double forward pleats', 'Side seam pockets', 'Relaxed tapered hem'],
    colors: ['Black', 'Sand', 'Charcoal']
  },
  {
    id: 'uf-men-07',
    title: 'Monolith Leather Court Sneaker',
    category: 'mens-shoes',
    group: 'men',
    price: 3499,
    originalPrice: 4499,
    rating: 4.9,
    reviews: 168,
    stock: 12,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80', // Tan
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80', // Burgundy
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=900&q=80', // Turquoise
    ],
    description: 'Clean minimalist court sneaker crafted in full-grain Italian Nappa leather with Margom rubber cupsole and memory foam footbed.',
    features: ['Full-grain Nappa leather', 'Italian rubber cupsole', 'Calfskin lining', 'Hand-stitched construction'],
    colors: ['Tan', 'Burgundy', 'Turquoise']
  },
  {
    id: 'uf-men-08',
    title: 'Verona Suede Penny Loafer',
    category: 'mens-shoes',
    group: 'men',
    price: 3899,
    originalPrice: 4999,
    rating: 4.8,
    reviews: 94,
    stock: 8,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80', // Sand
      'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=900&q=80', // Brown
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=900&q=80', // Charcoal
    ],
    description: 'Supple split calf suede penny loafer unlined for maximum comfort, resting on a Blake-stitched flexible leather sole.',
    features: ['Velveteen split suede', 'Blake-stitched sole', 'Unlined barefoot comfort', 'Hand-burnished apron'],
    colors: ['Sand', 'Brown', 'Charcoal']
  },
  {
    id: 'uf-men-09',
    title: 'Aero Knit Performance Runner',
    category: 'mens-shoes',
    group: 'men',
    price: 2599,
    originalPrice: 3299,
    rating: 4.7,
    reviews: 145,
    stock: 18,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', // Crimson
      'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=900&q=80', // White
    ],
    description: 'Lightweight performance runner with seamless zonal knit upper, responsive EVA cushioning, and high-traction rubber pods.',
    features: ['3D Engineered Knit', 'High-rebound EVA midsole', 'Ortholite antimicrobial insole', 'Weight: 240g'],
    colors: ['Black', 'Crimson', 'White']
  },
  {
    id: 'uf-men-10',
    title: 'Oxford Button-Down Poplin Shirt',
    category: 'mens-shirts',
    group: 'men',
    price: 1999,
    originalPrice: 2599,
    rating: 4.7,
    reviews: 178,
    stock: 15,
    image: '/products/shirt_ivory.jpg',
    images: [
      '/products/shirt_ivory.jpg', // Ivory White
      '/products/shirt_navy.jpg', // Midnight Navy
      '/products/shirt_stone.jpg', // Stone Beige
    ],
    description: 'Essential Oxford weave crafted from organic GOTS-certified cotton. Tailored with a natural collar roll and curved hem.',
    features: ['100% Organic GOTS Cotton', 'Classic button-down collar', 'Box pleat with locker loop', 'Easy-iron finish'],
    colors: ['Ivory', 'Navy', 'Stone']
  },
  {
    id: 'uf-men-11',
    title: 'Oslo Heavy Waffle Thermal Crew',
    category: 'tops',
    group: 'men',
    price: 1699,
    originalPrice: 2199,
    rating: 4.8,
    reviews: 112,
    stock: 13,
    image: '/products/waffle_stone.jpg',
    images: [
      '/products/waffle_stone.jpg', // Stone colorway
      '/products/waffle_moss.jpg', // Moss colorway
      '/products/waffle_black.jpg', // Black colorway
    ],
    description: 'Thick chunky waffle knit designed for thermal retention and relaxed textural aesthetics. Pre-washed for buttery softness.',
    features: ['360 GSM Honeycomb Waffle', 'Reinforced neck & cuffs', 'Breathable thermal weave'],
    colors: ['Stone', 'Moss', 'Black']
  },
  {
    id: 'uf-men-12',
    title: 'Nordic Double-Breasted Wool Coat',
    category: 'mens-shirts',
    group: 'men',
    price: 4999,
    originalPrice: 6499,
    rating: 4.9,
    reviews: 79,
    stock: 4,
    image: '/products/coat_charcoal.jpg',
    images: [
      '/products/coat_charcoal.jpg', // Charcoal
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=80', // Camel
    ],
    description: 'Architectural tailored overcoat cut from dense Italian Melton wool blend with viscose lining and deep welt hand pockets.',
    features: ['80% Melton Wool', 'Viscose satin lining', 'Wide peak lapel', 'Internal passport pocket'],
    colors: ['Charcoal', 'Black', 'Camel']
  },

  // ==================== WOMEN'S COLLECTION ====================
  {
    id: 'uf-women-01',
    title: 'Sculpt Silk Bias Cut Midi Dress',
    category: 'womens-dresses',
    group: 'women',
    price: 2899,
    originalPrice: 3899,
    rating: 4.9,
    reviews: 245,
    stock: 12,
    image: '/products/dress_champagne.jpg',
    images: [
      '/products/dress_champagne.jpg', // Champagne Silk
      '/products/dress_ivory.jpg', // Ivory White
      '/products/dress_black.jpg', // Noir Black
    ],
    description: 'Heavyweight silk-touch satin cut on the bias to drape effortlessly over curves. Features delicate adjustable straps and a cowl neck.',
    features: ['Heavyweight 22 Momme Silk Finish', 'Bias-cut drape', 'Adjustable rouleau straps', 'French seam finishing'],
    colors: ['Champagne', 'Ivory', 'Black']
  },
  {
    id: 'uf-women-02',
    title: 'Aura Ribbed Knit Column Dress',
    category: 'womens-dresses',
    group: 'women',
    price: 2499,
    originalPrice: 3299,
    rating: 4.8,
    reviews: 189,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=80', // Stone
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80', // Moss
    ],
    description: 'Sculptural column dress in ultra-fine modal rib knit that holds its shape. Elegant side slit allows graceful movement.',
    features: ['High-twist modal rib', 'Form-flattering stretch', 'Side leg slit', 'Clean crew neckline'],
    colors: ['Stone', 'Black', 'Moss']
  },
  {
    id: 'uf-women-03',
    title: 'Palermo Tiered Cotton Voile Maxi',
    category: 'womens-dresses',
    group: 'women',
    price: 3199,
    originalPrice: 4199,
    rating: 4.9,
    reviews: 122,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=900&q=80', // Ivory
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80', // Rose
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80', // Sand
    ],
    description: 'Airy tiered maxi dress in featherlight organic cotton voile with subtle gathering and pockets hidden in side seams.',
    features: ['100% Organic Cotton Voile', 'Concealed side pockets', 'Lined bodice', 'Gathered tier silhouette'],
    colors: ['Ivory', 'Rose', 'Sand']
  },
  {
    id: 'uf-women-04',
    title: 'Verona Oversized Linen Boyfriend Shirt',
    category: 'tops',
    group: 'women',
    price: 1999,
    originalPrice: 2699,
    rating: 4.8,
    reviews: 167,
    stock: 19,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=80', // White
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80', // Sand
      'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=80', // Sage
    ],
    description: 'Effortlessly oversized tailored shirt made from enzyme-washed European flax. Finished with shell buttons and extended cuffs.',
    features: ['100% Washed European Flax', 'Extended boyfriend cuffs', 'Curved high-low hem', 'Breathable open weave'],
    colors: ['White', 'Sand', 'Sage']
  },
  {
    id: 'uf-women-05',
    title: 'Kyoto Pleated Wide-Leg Pant',
    category: 'tops',
    group: 'women',
    price: 2699,
    originalPrice: 3499,
    rating: 4.9,
    reviews: 198,
    stock: 10,
    image: 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=900&q=80', // Sand
      'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80', // Stone
    ],
    description: 'High-waisted tailored trouser featuring deep pleats and fluid crepe fabric that elongates the leg with effortless movement.',
    features: ['Fluid Crepe Gabardine', 'High-rise structured waist', 'Deep pleats', 'Side slant pockets'],
    colors: ['Sand', 'Black', 'Stone']
  },
  {
    id: 'uf-women-06',
    title: 'Cloud-Knit Cashmere Crewneck Sweater',
    category: 'tops',
    group: 'women',
    price: 3499,
    originalPrice: 4599,
    rating: 4.9,
    reviews: 115,
    stock: 7,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80', // Oatmeal
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=80', // Mauve
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80', // Black
    ],
    description: 'Sumptuously soft 100% Grade-A Mongolian cashmere sweater designed with a relaxed boxy cut and ribbed trims.',
    features: ['100% Grade-A Cashmere', '7-gauge cloud knit', 'Naturally temperature-regulating', 'Pill-resistant yarn'],
    colors: ['Oatmeal', 'Mauve', 'Black']
  },
  {
    id: 'uf-women-07',
    title: 'Summit Minimal Platform Sneaker',
    category: 'womens-shoes',
    group: 'women',
    price: 2799,
    originalPrice: 3599,
    rating: 4.8,
    reviews: 174,
    stock: 14,
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80', // White
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=900&q=80', // Rose
      'https://images.unsplash.com/photo-1512374382149-233c42b661ac?auto=format&fit=crop&w=900&q=80', // Black
    ],
    description: 'Sleek platform sneaker crafted with supple calf leather, minimalist blind eyelets, and lightweight shock-absorbing outsole.',
    features: ['Full-grain calf leather', '35mm elevated platform sole', 'Anatomical arch support', 'Padded collar'],
    colors: ['White', 'Rose', 'Black']
  },
  {
    id: 'uf-women-08',
    title: 'Monaco Leather Strappy Kitten Heel',
    category: 'womens-shoes',
    group: 'women',
    price: 3299,
    originalPrice: 4299,
    rating: 4.7,
    reviews: 86,
    stock: 9,
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=900&q=80', // Pearl
      'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=900&q=80', // Tan
    ],
    description: 'Minimalist tubular leather sandal resting on an architectural 45mm sculpted kitten heel with padded footbed.',
    features: ['Supple lambskin straps', '45mm sculpted kitten heel', 'Cushioned memory foam bed', 'Square open toe'],
    colors: ['Black', 'Pearl', 'Tan']
  },
  {
    id: 'uf-women-09',
    title: 'Chelsea Lug-Sole Suede Ankle Boot',
    category: 'womens-shoes',
    group: 'women',
    price: 3899,
    originalPrice: 4999,
    rating: 4.9,
    reviews: 138,
    stock: 6,
    sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=900&q=80', // Sand
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', // Stone
    ],
    description: 'Chunky lug-sole Chelsea boot crafted in water-resistant Italian oiled suede with elasticated side panels and pull tabs.',
    features: ['Water-repellent Italian Suede', 'Lightweight EVA lug sole', 'Elastic side gussets', '40mm block heel'],
    colors: ['Black', 'Sand', 'Stone']
  },
  {
    id: 'uf-women-10',
    title: 'Parisian Double-Breasted Wool Trench',
    category: 'womens-dresses',
    group: 'women',
    price: 4999,
    originalPrice: 6599,
    rating: 4.9,
    reviews: 92,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80', // Camel
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=80', // Sand
    ],
    description: 'Timeless tailored trench in heavy wool gabardine with self-tie belt, storm flap, and horn buckle hardware.',
    features: ['Heavyweight Wool Gabardine', 'Tortoise buckle waist belt', 'Storm flap & epaulettes', 'Fully lined'],
    colors: ['Camel', 'Black', 'Sand']
  },
  {
    id: 'uf-women-11',
    title: 'Capri Ribbed Halter Knit Top',
    category: 'tops',
    group: 'women',
    price: 1299,
    originalPrice: 1799,
    rating: 4.7,
    reviews: 148,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80', // Ivory
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=900&q=80', // Black
      'https://images.unsplash.com/photo-1508427953056-b00b8d78ebf5?auto=format&fit=crop&w=900&q=80', // Terracotta
    ],
    description: 'Sleek halter top knit in high-twist organic cotton with a contoured cutaway back and seamless finish.',
    features: ['100% Organic Compact Cotton', 'High halter neckline', 'Seamless tubular knit', 'Slight cropped length'],
    colors: ['Ivory', 'Black', 'Terracotta']
  },
  {
    id: 'uf-women-12',
    title: 'Sienna Slip Satin Camisole',
    category: 'tops',
    group: 'women',
    price: 1399,
    originalPrice: 1899,
    rating: 4.8,
    reviews: 162,
    stock: 17,
    image: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80', // Champagne
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=80', // Ivory
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80', // Black
    ],
    description: 'Liquid satin camisole featuring delicate V-neckline and adjustable cross-back spaghetti straps. Perfect for understated luxury.',
    features: ['Liquid Silk Satin', 'Adjustable micro straps', 'Soft V-neckline', 'French seam edges'],
    colors: ['Champagne', 'Ivory', 'Black']
  }
]

export const categories = ['womens-dresses', 'tops', 'womens-shoes', 'mens-shirts', 'mens-shoes']

/**
 * Fetches the curated catalogue of high-definition products with multiple gallery images
 */
export async function fetchProducts() {
  return Promise.resolve(products)
}
