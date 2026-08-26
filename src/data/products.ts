import { Product } from '../types';

export const products: Product[] = [
  // SOFAS & SEATING
  {
    id: 'prod-01',
    name: 'Oslo 3-Seater Sofa',
    slug: 'oslo-3-seater-sofa',
    category: 'Sofas & Couches',
    room: 'Living Room',
    sku: 'GH-SOF-001',
    currentPrice: 74999,
    originalPrice: 89999,
    discountPercent: 17,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.9,
    reviewCount: 42,
    inStock: true,
    stockCount: 14,
    primaryImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The Oslo 3-Seater Sofa combines Scandinavian minimalism with supreme comfort. Built with a kiln-dried solid Sheesham inner frame, high-density 32-density foam with pocket springs, and upholstered in premium stain-resistant textured fabric. Designed specifically for Pakistani living rooms with easy cleaning and long durability.',
    shortDescription: 'Modern 3-seater sofa with solid wood frame and stain-resistant fabric.',
    features: [
      'Kiln-dried solid wood structural frame',
      'High-resilience 32-density foam with pocket coil core',
      'Stain-resistant textured woven upholstery',
      'Tapered natural oak solid wooden legs with floor protectors',
      'Includes 2 matching accent throw cushions'
    ],
    specifications: {
      material: 'Solid Wood Frame, High Density Foam & Textured Linen Blend',
      dimensions: '84" W x 36" D x 33" H (Seat Height: 18")',
      weight: '58 kg',
      color: 'Warm Charcoal Grey',
      assembly: 'Legs attachment required (Tools & instructions included)',
      warranty: '10-Year Frame Warranty & 2-Year Foam Warranty',
      finish: 'Matte Natural Oak Legs'
    },
    colorOptions: [
      { name: 'Warm Charcoal Grey', hex: '#4A4B4D' },
      { name: 'Oatmeal Beige', hex: '#D6CDBF' },
      { name: 'Forest Emerald', hex: '#2F4F4F' },
      { name: 'Deep Navy', hex: '#1E2D42' }
    ],
    materialOptions: ['Premium Linen Blend', 'Water-Repellent Velvet'],
    reviews: [
      {
        id: 'rev-01',
        userName: 'Zainab Tariq',
        city: 'Lahore (DHA Phase 6)',
        rating: 5,
        date: '14 Feb 2026',
        title: 'Exceeded expectations, so comfy!',
        comment: 'Received within 3 days in Lahore. The frame is extremely solid and the fabric quality is far superior to standard showroom sofas. Free assembly guy was very polite.',
        isVerified: true
      },
      {
        id: 'rev-02',
        userName: 'Hamza Sheikh',
        city: 'Karachi (Clifton)',
        rating: 5,
        date: '28 Jan 2026',
        title: 'Stunning centerpiece for our lounge',
        comment: 'The charcoal grey color is rich and classy. Comfortable seating depth even for tall folks.',
        isVerified: true
      }
    ]
  },

  {
    id: 'prod-03',
    name: 'Nordic Oak Coffee Table',
    slug: 'nordic-oak-coffee-table',
    category: 'Coffee Tables',
    room: 'Living Room',
    sku: 'GH-TBL-003',
    currentPrice: 16999,
    originalPrice: 22500,
    discountPercent: 24,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: false,
    rating: 4.9,
    reviewCount: 51,
    inStock: true,
    stockCount: 18,
    primaryImage: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Minimalist Scandinavian style coffee table with warm natural oak wood grain and a practical lower magazine shelf. Rounded corners ensure child-safe living spaces.',
    shortDescription: 'Dual-tier solid oak finish coffee table with soft rounded edges.',
    features: [
      'Natural textured wood veneer top resistant to water rings',
      'Lower storage shelf for books, remotes, and decor',
      'Smooth curved edge profile safe for kids and pets',
      'Sturdy solid wood legs with leveling glides'
    ],
    specifications: {
      material: 'Engineered MDF core with Natural Oak Veneer & Solid Wood Legs',
      dimensions: '43.3" L x 21.6" W x 17.7" H',
      weight: '16 kg',
      color: 'Natural Oak',
      assembly: 'Ready to assemble (Includes hardware & guide)',
      warranty: '5-Year Structural Warranty',
      finish: 'Matte Polyurethane Protective Seal'
    },
    colorOptions: [
      { name: 'Natural Oak', hex: '#C2A37E' },
      { name: 'Warm Walnut', hex: '#5C4033' },
      { name: 'Matte Ash Black', hex: '#2B2B2B' }
    ],
    reviews: [
      {
        id: 'rev-04',
        userName: 'Usman Farooqui',
        city: 'Rawalpindi',
        rating: 5,
        date: '20 Jan 2026',
        title: 'Very practical and looks great',
        comment: 'The bottom shelf holds our coffee table books neatly. Sturdy finish and no wobbles.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-04',
    name: 'Nova 6-Seater Dining Set',
    slug: 'nova-6-seater-dining-set',
    category: 'Dining Tables',
    room: 'Dining Room',
    sku: 'GH-DIN-004',
    currentPrice: 64999,
    originalPrice: 79999,
    discountPercent: 19,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.9,
    reviewCount: 29,
    inStock: true,
    stockCount: 8,
    primaryImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The Nova 6-Seater Dining Set includes a spacious solid Sheesham wood dining table and 6 ergonomic cushioned dining chairs. Built to host family dinners and Eid gatherings with warmth and luxury.',
    shortDescription: 'Solid Sheesham wood table with 6 cushioned dining chairs.',
    features: [
      '100% Solid Sheesham / Rosewood construction',
      'Heat and moisture resistant dining tabletop finish',
      '6 cushioned chairs upholstered in wipe-clean textured fabric',
      'Heavy-duty load capacity (up to 150 kg per chair)'
    ],
    specifications: {
      material: 'Solid Pakistani Sheesham Wood & Cushioned Linen Fabric',
      dimensions: 'Table: 66" L x 36" W x 30" H | Chairs: 18" W x 19" D x 34" H',
      weight: '72 kg total',
      color: 'Warm Walnut Brown',
      assembly: 'Free Professional Assembly included on delivery in Lahore, KHI, ISB',
      warranty: '10-Year Wood Borer & Termite Warranty'
    },
    colorOptions: [
      { name: 'Warm Walnut Brown', hex: '#4A3525' },
      { name: 'Honey Sheesham', hex: '#8B5A2B' },
      { name: 'Dark Espresso', hex: '#2A1D15' }
    ],
    reviews: [
      {
        id: 'rev-05',
        userName: 'Mian Asad',
        city: 'Faisalabad',
        rating: 5,
        date: '10 Feb 2026',
        title: 'Authentic Sheesham wood quality',
        comment: 'The wood grain is gorgeous. Extremely sturdy and the chairs are very comfortable for long family dinners.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-05',
    name: 'Urban TV Console',
    slug: 'urban-tv-console',
    category: 'TV Units',
    room: 'Living Room',
    sku: 'GH-TVU-005',
    currentPrice: 28999,
    originalPrice: 35000,
    discountPercent: 17,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: false,
    rating: 4.8,
    reviewCount: 33,
    inStock: true,
    stockCount: 15,
    primaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Accommodate TV screens up to 75 inches with the Urban TV Console. Features sliding slatted tambour doors, concealed cable management channels, and three spacious media compartments.',
    shortDescription: 'Modern 70" slatted door media console with built-in cable organizer.',
    features: [
      'Accommodates flat-screen TVs up to 75"',
      'Dual slatted ventilation doors for gaming consoles & decoders',
      'Concealed rear cable grommets for tangle-free cords',
      'Durable scratch-resistant melamine finish'
    ],
    specifications: {
      material: 'High-Density Engineered Wood with Oak Veneer & Metal Accents',
      dimensions: '70" W x 16" D x 20" H',
      weight: '34 kg',
      color: 'Dual Tone (Oak & Charcoal)',
      assembly: 'Assembly guide & hardware included',
      warranty: '3-Year Warranty',
      finish: 'Matte Texture'
    },
    colorOptions: [
      { name: 'Dual Tone Oak/Charcoal', hex: '#6B6054' },
      { name: 'Walnut & Matte Black', hex: '#3E2F28' }
    ],
    reviews: [
      {
        id: 'rev-06',
        userName: 'Bilal Chaudhry',
        city: 'Karachi (Gulshan-e-Iqbal)',
        rating: 5,
        date: '05 Feb 2026',
        title: 'Fits my 65 inch TV perfectly',
        comment: 'Cable management holes at the back made my setup look super clean with no messy wires.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-06',
    name: 'Aria Storage Cabinet',
    slug: 'aria-storage-cabinet',
    category: 'Storage',
    room: 'Living Room',
    sku: 'GH-STR-006',
    currentPrice: 21999,
    originalPrice: 29999,
    discountPercent: 27,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.7,
    reviewCount: 26,
    inStock: true,
    stockCount: 11,
    secondaryImage: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
    primaryImage: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'A versatile multi-purpose accent cabinet with natural rattan cane-weave doors and adjustable internal shelving. Perfect as a foyer console, living room bar cabinet, or crockery storage.',
    shortDescription: 'Natural cane rattan accent storage sideboard with adjustable shelves.',
    features: [
      'Hand-woven natural rattan cane front panels',
      'Push-to-open magnetic latches with soft-close hinges',
      '3-level adjustable internal shelf heights',
      'Solid wood elevated legs for easy robot vacuum cleaning'
    ],
    specifications: {
      material: 'Engineered Wood, Natural Rattan Cane, Solid Pine Legs',
      dimensions: '36" W x 16" D x 34" H',
      weight: '24 kg',
      color: 'Warm Almond Beige',
      assembly: 'Simple assembly required',
      warranty: '3-Year Warranty'
    },
    colorOptions: [
      { name: 'Warm Almond Beige', hex: '#D2B48C' },
      { name: 'Smoked Walnut', hex: '#4A3B32' }
    ],
    reviews: [
      {
        id: 'rev-07',
        userName: 'Maryam Safdar',
        city: 'Lahore (Model Town)',
        rating: 5,
        date: '18 Jan 2026',
        title: 'Cane work is so delicate and pretty',
        comment: 'Used it in our hallway. Everyone who enters the house compliments it!',
        isVerified: true
      }
    ]
  },

  // NEW ARRIVALS & FRESH PIECES
  {
    id: 'prod-07',
    name: 'Luna Boucle Chair',
    slug: 'luna-boucle-chair',
    category: 'Chairs',
    room: 'Living Room',
    sku: 'GH-CHR-007',
    currentPrice: 22499,
    originalPrice: 29999,
    discountPercent: 25,
    isSale: true,
    isNew: true,
    isBestSeller: false,
    isDeal: false,
    rating: 5.0,
    reviewCount: 19,
    inStock: true,
    stockCount: 16,
    primaryImage: 
    'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://plus.unsplash.com/premium_photo-1678074057896-eee996d4a23e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2hhaXJ8ZW58MHx8MHx8fDA%3D',
    galleryImages: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Embrace high-end comfort with the Luna Boucle Chair. Crafted with cloud-like shearling boucle fabric, heavy rounded armrests, and 360-degree silent swivel rotation.',
    shortDescription: 'Modern 360-swivel lounge chair in premium cream boucle fabric.',
    features: [
      'Cloud-soft tactile boucle fabric',
      'Smooth 360-degree heavy metal swivel base',
      'High density mold-injected foam',
      'Statement sculptural curved back'
    ],
    specifications: {
      material: 'Boucle Wool Blend, Steel Swivel Mechanism, Molded Foam',
      dimensions: '32" W x 31" D x 30" H',
      weight: '21 kg',
      color: 'Cream Boucle',
      assembly: 'No assembly required (Ready out of box)',
      warranty: '5-Year Swivel Mechanism Warranty'
    },
    colorOptions: [
      { name: 'Cream Boucle', hex: '#F5F5DC' },
      { name: 'Pebble Grey', hex: '#8F908E' },
      { name: 'Camel Tan', hex: '#C19A6B' }
    ],
    reviews: [
      {
        id: 'rev-08',
        userName: 'Sana Farooq',
        city: 'Islamabad (E-7)',
        rating: 5,
        date: '24 Feb 2026',
        title: 'Most aesthetic chair ever',
        comment: 'The swivel is completely silent and the boucle material is thick and luxurious. 10/10.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-08',
    name: 'Oslo Sideboard',
    slug: 'oslo-sideboard',
    category: 'Storage',
    room: 'Dining Room',
    sku: 'GH-STR-008',
    currentPrice: 38999,
    originalPrice: 48000,
    discountPercent: 19,
    isSale: true,
    isNew: true,
    isBestSeller: false,
    isDeal: true,
    rating: 4.8,
    reviewCount: 14,
    inStock: true,
    stockCount: 7,
    primaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Three soft-close doors open to reveal massive dishware and linen storage. Made from rich oak veneer with sleek integrated finger pulls for a handle-free modern look.',
    shortDescription: '3-door Scandinavian dining sideboard with soft-close hardware.',
    features: [
      'Three spacious interior storage compartments',
      'German soft-close hinges',
      'Water-sealed top ideal for serving buffets',
      'Solid oak wooden feet'
    ],
    specifications: {
      material: 'Engineered Wood with Oak Veneer & Solid Wood Base',
      dimensions: '59" W x 18" D x 31" H',
      weight: '46 kg',
      color: 'Warm Natural Oak',
      assembly: 'Assembly assistance available',
      warranty: '5-Year Hardware Warranty'
    },
    colorOptions: [
      { name: 'Warm Natural Oak', hex: '#C2A37E' },
      { name: 'Smoked Walnut', hex: '#4A3B32' }
    ],
    reviews: [
      {
        id: 'rev-09',
        userName: 'Khurram Butt',
        city: 'Lahore (Cantt)',
        rating: 5,
        date: '12 Feb 2026',
        title: 'Very solid and spacious',
        comment: 'Fits all our dinner sets and cutlery. Very heavy and premium feel.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-09',
    name: 'Forma Writing Desk',
    slug: 'forma-writing-desk',
    category: 'Office Furniture',
    room: 'Home Office',
    sku: 'GH-OFC-009',
    currentPrice: 24999,
    originalPrice: 32000,
    discountPercent: 22,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    isDeal: false,
    rating: 4.9,
    reviewCount: 31,
    inStock: true,
    stockCount: 19,
    primaryImage: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Elevate your work-from-home productivity with the Forma Writing Desk. Features dual smooth ball-bearing drawers, an integrated laptop cable notch, and reinforced steel frame.',
    shortDescription: 'Minimalist study & computer desk with 2 storage drawers.',
    features: [
      'Spacious 48-inch desktop with scratch-proof matte laminate',
      '2 seamless pull-out drawers for stationery and tablet',
      'Cable management routing cut-out',
      'Heavy gauge black powder coated steel legs'
    ],
    specifications: {
      material: 'Engineered Wood Desktop, Carbon Steel Legs',
      dimensions: '48" W x 24" D x 30" H',
      weight: '22 kg',
      color: 'Walnut & Black Steel',
      assembly: '15-minute quick assembly (tools included)',
      warranty: '5-Year Frame Warranty'
    },
    colorOptions: [
      { name: 'Walnut & Black Steel', hex: '#5C4033' },
      { name: 'Oak & White Steel', hex: '#D2B48C' },
      { name: 'All Matte Black', hex: '#1C1C1C' }
    ],
    reviews: [
      {
        id: 'rev-10',
        userName: 'Dr. Shahzad Ali',
        city: 'Karachi (PECHS)',
        rating: 5,
        date: '08 Feb 2026',
        title: 'Perfect for remote work',
        comment: 'Holds two monitors and a laptop without any flex. High quality metal base.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-10',
    name: 'Haven Bedside Table',
    slug: 'haven-bedside-table',
    category: 'Side Tables',
    room: 'Bedroom',
    sku: 'GH-SDT-010',
    currentPrice: 9999,
    originalPrice: 13500,
    discountPercent: 26,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    isDeal: true,
    rating: 4.8,
    reviewCount: 45,
    inStock: true,
    stockCount: 30,
    primaryImage: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Compact, graceful nightstand with a smooth gliding drawer and open bottom storage cubby. Rounded silhouette to fit snugly beside your bed.',
    shortDescription: 'Modern single drawer bedside table with open display cubby.',
    features: [
      'Solid wood round tapered legs',
      'Smooth drawer with brushed gold knob',
      'Water resistant durable top coat',
      'Compact footprint suited for apartment bedrooms'
    ],
    specifications: {
      material: 'MDF & Solid Pine Legs',
      dimensions: '18" W x 16" D x 22" H',
      weight: '8 kg',
      color: 'Off-White & Natural Oak',
      assembly: 'Screw on 4 legs (No tools needed)',
      warranty: '2-Year Warranty'
    },
    colorOptions: [
      { name: 'Off-White & Natural Oak', hex: '#FAF0E6' },
      { name: 'Smoked Walnut', hex: '#4A3B32' },
      { name: 'Sage Green', hex: '#8A9A86' }
    ],
    reviews: [
      {
        id: 'rev-11',
        userName: 'Mahnoor Khan',
        city: 'Lahore (Johar Town)',
        rating: 5,
        date: '19 Jan 2026',
        title: 'Super cute and easy to assemble',
        comment: 'Literally took 2 minutes to twist in the legs. Looks adorable next to our bed.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-11',
    name: 'Milo Round Coffee Table',
    slug: 'milo-round-coffee-table',
    category: 'Coffee Tables',
    room: 'Living Room',
    sku: 'GH-TBL-011',
    currentPrice: 19499,
    originalPrice: 25000,
    discountPercent: 22,
    isSale: true,
    isNew: true,
    isBestSeller: false,
    isDeal: false,
    rating: 4.7,
    reviewCount: 22,
    inStock: true,
    stockCount: 14,
    primaryImage: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Sculptural round fluted pedestal coffee table with a warm marble-look quartz top. Safe rounded design that opens up flow in living rooms.',
    shortDescription: 'Fluted wood pedestal round coffee table with marble-look top.',
    features: [
      'Fluted solid timber drum pedestal base',
      'Stain-resistant faux marble quartz top',
      'Heavy weighted base prevents tipping',
      'Spacious 32-inch diameter circular surface'
    ],
    specifications: {
      material: 'Sintered Stone Quartz Top, Solid Fluted Timber Base',
      dimensions: '32" Dia x 16.5" H',
      weight: '26 kg',
      color: 'White Marble & Natural Oak',
      assembly: 'Attach top to base (Hardware included)',
      warranty: '5-Year Warranty'
    },
    colorOptions: [
      { name: 'White Marble & Natural Oak', hex: '#EAE6DF' },
      { name: 'Black Marble & Walnut', hex: '#242124' }
    ],
    reviews: [
      {
        id: 'rev-12',
        userName: 'Tariq Mehmood',
        city: 'Islamabad (G-11)',
        rating: 5,
        date: '01 Feb 2026',
        title: 'Very chic centerpiece',
        comment: 'Spilled tea on it and it wiped off with zero stain. Very pleased with GharHaus service.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-12',
    name: 'Aria Shoe Cabinet',
    slug: 'aria-shoe-cabinet',
    category: 'Storage',
    room: 'Home Decor',
    sku: 'GH-STR-012',
    currentPrice: 17999,
    originalPrice: 23500,
    discountPercent: 23,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    isDeal: true,
    rating: 4.9,
    reviewCount: 37,
    inStock: true,
    stockCount: 12,
    primaryImage: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Slimline entryway shoe cabinet holding up to 18 pairs of shoes. Features 3 flip-down compartment tiers with breathable slatted louvers.',
    shortDescription: 'Slim 3-tier flip drawer entryway shoe storage console (holds 18 pairs).',
    features: [
      'Ultra slim 9.5" depth fits in narrow hallways & entrances',
      '3 flip-down dual-deck shoe compartments',
      'Top surface for keys, sanitizer, and decorative trays',
      'Wall anti-tip safety bracket included'
    ],
    specifications: {
      material: 'Engineered Wood with Melamine Lamination',
      dimensions: '31.5" W x 9.5" D x 47" H',
      weight: '21 kg',
      color: 'Matte White & Natural Pine',
      assembly: 'Flat pack with detailed manual',
      warranty: '3-Year Warranty'
    },
    colorOptions: [
      { name: 'Matte White & Natural Pine', hex: '#F0EFEA' },
      { name: 'Rustic Walnut', hex: '#4A3525' }
    ],
    reviews: [
      {
        id: 'rev-13',
        userName: 'Sobia Noman',
        city: 'Karachi (DHA Phase 5)',
        rating: 5,
        date: '25 Jan 2026',
        title: 'Solved our entryway clutter completely!',
        comment: 'Takes barely any floor space and easily fits all our daily shoes. Super neat.',
        isVerified: true
      }
    ]
  },
 
  {
    id: 'prod-14',
    name: 'Terra Console Table',
    slug: 'terra-console-table',
    category: 'Side Tables',
    room: 'Living Room',
    sku: 'GH-TBL-014',
    currentPrice: 15499,
    originalPrice: 19999,
    discountPercent: 23,
    isSale: true,
    isNew: true,
    isBestSeller: false,
    isDeal: true,
    rating: 4.8,
    reviewCount: 20,
    inStock: true,
    stockCount: 15,
    primaryImage: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Slender architectural foyer console table featuring arch pillared legs and a ribbed wood finish. Perfect for displaying framed photographs, mirrors, and lamps.',
    shortDescription: 'Architectural arch pillar console table for entryways & lounges.',
    features: [
      'Modern dual pillared arch base',
      'Narrow profile designed for entryways and corridors',
      'Smooth water-repellent surface finish',
      'Engineered for maximum stability without wobbling'
    ],
    specifications: {
      material: 'Engineered Wood with Walnut Veneer',
      dimensions: '44" L x 14" W x 32" H',
      weight: '15 kg',
      color: 'Warm Walnut',
      assembly: 'Hardware included (10 minutes)',
      warranty: '3-Year Warranty'
    },
    colorOptions: [
      { name: 'Warm Walnut', hex: '#5C4033' },
      { name: 'Natural Ash', hex: '#C8B29B' },
      { name: 'Matte Black', hex: '#1C1C1C' }
    ],
    reviews: [
      {
        id: 'rev-15',
        userName: 'Dr. Nida Jamil',
        city: 'Islamabad (F-7)',
        rating: 5,
        date: '04 Feb 2026',
        title: 'So elegant under our foyer mirror',
        comment: 'Placed it right at our entrance. Looks ultra-modern and very sturdy.',
        isVerified: true
      }
    ]
  },

  // BEDROOM SUITE
  {
    id: 'prod-15',
    name: 'Haven Queen Bed',
    slug: 'haven-queen-bed',
    category: 'Beds',
    room: 'Bedroom',
    sku: 'GH-BED-015',
    currentPrice: 59999,
    originalPrice: 74999,
    discountPercent: 20,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.9,
    reviewCount: 39,
    inStock: true,
    stockCount: 6,
    primaryImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The Haven Queen Bed features a deeply padded channel-tufted upholstered headboard and a solid Sheesham wood slatted platform. Designed to eliminate squeaks and provide hotel-grade bedroom luxury.',
    shortDescription: 'Modern channel-tufted upholstered queen platform bed with solid frame.',
    features: [
      'Tufted plush headboard for comfortable reading and TV watching',
      'Squeak-free solid wood slat support system (no box spring required)',
      'Heavy duty central steel beam with 4 auxiliary support feet',
      'Fits standard Pakistani Queen mattress (60" x 78") & King size available'
    ],
    specifications: {
      material: 'Solid Wood & Steel Frame, Heavy Weave Fabric, Padded Foam',
      dimensions: '65" W x 84" L x 46" H (Headboard)',
      weight: '68 kg',
      color: 'Warm Beige Linen',
      assembly: 'Free Professional Assembly in major cities',
      warranty: '10-Year Frame & Slat Warranty'
    },
    colorOptions: [
      { name: 'Warm Beige Linen', hex: '#D7C7B7' },
      { name: 'Charcoal Grey', hex: '#44464A' },
      { name: 'Dusty Rose Velvet', hex: '#C28E8E' }
    ],
    materialOptions: ['Textured Linen', 'Plush Velvet'],
    reviews: [
      {
        id: 'rev-16',
        userName: 'Farhan Zaidi',
        city: 'Karachi (DHA Phase 8)',
        rating: 5,
        date: '11 Feb 2026',
        title: 'Zero squeaks, amazing sleep quality',
        comment: 'Very solid structure and the headboard padding is firm yet soft. GharHaus delivery team assembled it in 20 minutes.',
        isVerified: true
      }
    ]
  },

  {
    id: 'prod-17',
    name: 'Nova 6-Drawer Dresser',
    slug: 'nova-dresser',
    category: 'Storage',
    room: 'Bedroom',
    sku: 'GH-STR-017',
    currentPrice: 42999,
    originalPrice: 52000,
    discountPercent: 17,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    isDeal: false,
    rating: 4.8,
    reviewCount: 21,
    inStock: true,
    stockCount: 9,
    primaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Six wide, smooth telescoping drawers provide generous storage for folded clothing and accessories. Minimalist solid wood handles and soft bevel edges.',
    shortDescription: 'Spacious 6-drawer bedroom chest and dresser with wood grain finish.',
    features: [
      'Six heavy-duty drawer units with metal ball-bearing sliders',
      'Smooth bevel cut recessed pulls',
      'Anti-tipping hardware kit included for child safety',
      'Water resistant durable top surface'
    ],
    specifications: {
      material: 'Engineered Wood with Walnut Wood Grain Finish',
      dimensions: '54" W x 18" D x 34" H',
      weight: '48 kg',
      color: 'Walnut & Matte White',
      assembly: 'Assembly guide included',
      warranty: '5-Year Hardware Warranty'
    },
    colorOptions: [
      { name: 'Walnut & Matte White', hex: '#543D2B' },
      { name: 'Natural Oak', hex: '#C2A37E' }
    ],
    reviews: [
      {
        id: 'rev-18',
        userName: 'Bushra Imran',
        city: 'Rawalpindi (Bahria Town)',
        rating: 5,
        date: '22 Jan 2026',
        title: 'Drawers slide so smoothly',
        comment: 'Large drawers with plenty of room. Very neat finishing.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-18',
    name: 'Aria 3-Door Wardrobe',
    slug: 'aria-wardrobe',
    category: 'Wardrobes',
    room: 'Bedroom',
    sku: 'GH-WDR-018',
    currentPrice: 68999,
    originalPrice: 85000,
    discountPercent: 19,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: false,
    rating: 4.9,
    reviewCount: 31,
    inStock: true,
    stockCount: 7,
    primaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Full-length 3-door almirah wardrobe with built-in full dress mirror, two hanging rods for shalwar kameez and suits, and 4 deep modular shelving compartments.',
    shortDescription: '3-door modern wardrobe with full mirror and twin hanging rails.',
    features: [
      'Full length center glass mirror',
      '2 stainless steel garment hanging rails',
      'Lockable inner drawer for valuables',
      'Termite and borer resistant engineered wood'
    ],
    specifications: {
      material: 'Moisture-Resistant MDF with Melamine Finish & Glass Mirror',
      dimensions: '48" W x 22" D x 78" H',
      weight: '82 kg',
      color: 'Nordic Oak & Warm White',
      assembly: 'Free on-site technician assembly',
      warranty: '5-Year Wood Warranty'
    },
    colorOptions: [
      { name: 'Nordic Oak & Warm White', hex: '#ECE7DF' },
      { name: 'Dark Walnut', hex: '#3B291D' }
    ],
    reviews: [
      {
        id: 'rev-19',
        userName: 'Rizwan Gill',
        city: 'Lahore (Garden Town)',
        rating: 5,
        date: '29 Jan 2026',
        title: 'Spacious and looks very elegant',
        comment: 'Hanging rods easily accommodate long Pakistani suits without wrinkling.',
        isVerified: true
      }
    ]
  },

  // MORE SOFAS & SEATING
  {
    id: 'prod-19',
    name: 'Haven L-Shape Sectional Sofa',
    slug: 'haven-l-shape-sofa',
    category: 'Sofas & Couches',
    room: 'Living Room',
    sku: 'GH-SOF-019',
    currentPrice: 114999,
    originalPrice: 139999,
    discountPercent: 18,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 5.0,
    reviewCount: 48,
    inStock: true,
    stockCount: 5,
    primaryImage: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The ultimate family lounging sofa. Features a reversible chaise lounge (can be oriented left or right), ultra-deep feather-foam dual core cushions, and heavy stain-resistant textured fabric.',
    shortDescription: 'Spacious family L-shape sectional sofa with reversible chaise lounge.',
    features: [
      'Reversible left/right chaise configuration',
      'Solid treated timber frame tested up to 450 kg load',
      'High-resilience foam wrapped in soft microfiber layer',
      'Spill-resistant treatment for easy spot cleaning'
    ],
    specifications: {
      material: 'Kiln-Dried Solid Wood, Pocket Spring & High Density Foam, Poly-Linen',
      dimensions: '108" W x 65" Chaise Depth x 34" H',
      weight: '88 kg',
      color: 'Stone Beige Weave',
      assembly: 'Free In-Home Assembly in Lahore, Karachi, Islamabad',
      warranty: '10-Year Frame Warranty & 3-Year Foam Warranty'
    },
    colorOptions: [
      { name: 'Stone Beige Weave', hex: '#D2C8BC' },
      { name: 'Shadow Grey', hex: '#505357' },
      { name: 'Midnight Navy', hex: '#1C2938' }
    ],
    reviews: [
      {
        id: 'rev-20',
        userName: 'Ayesha Daniyal',
        city: 'Karachi (Defence)',
        rating: 5,
        date: '17 Feb 2026',
        title: 'Best furniture investment we made',
        comment: 'Entire family fits comfortably for movie nights. Cushions hold their shape brilliantly.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-20',
    name: 'Cloud Modular Sofa (4-Piece)',
    slug: 'cloud-modular-sofa',
    category: 'Sofas & Couches',
    room: 'Living Room',
    sku: 'GH-SOF-020',
    currentPrice: 124999,
    originalPrice: 155000,
    discountPercent: 19,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    isDeal: false,
    rating: 5.0,
    reviewCount: 34,
    inStock: true,
    stockCount: 4,
    primaryImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Customize your layout freely. Includes 2 corner pieces, 1 armless chair, and 1 ottoman that can be arranged as a bed, sectional, or standalone seats.',
    shortDescription: 'Flexible 4-piece modular cloud sofa with interlocking connectors.',
    features: [
      'Modular layout reconfigures in seconds',
      'Heavy-duty hidden interlocking crocodile brackets',
      'Feather-down blend top cushion layer',
      'Fully removable and machine-washable slipcovers'
    ],
    specifications: {
      material: 'Solid Hardwood, Down Blend + High Density Foam, Washable Linen',
      dimensions: '116" W x 76" D x 32" H',
      weight: '92 kg',
      color: 'Pebble White Boucle',
      assembly: 'Modular drop-in (Tools included)',
      warranty: '10-Year Frame Warranty'
    },
    colorOptions: [
      { name: 'Pebble White Boucle', hex: '#F7F5F0' },
      { name: 'Graphite Linen', hex: '#3D3E42' }
    ],
    reviews: [
      {
        id: 'rev-21',
        userName: 'Saad Munir',
        city: 'Islamabad (PWD)',
        rating: 5,
        date: '09 Feb 2026',
        title: 'Pure cloud comfort',
        comment: 'You sink right in. The ottoman is huge and serves as an extra bed when guests stay over.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-21',
    name: 'Urban Fabric 2-Seater Loveseat',
    slug: 'urban-fabric-sofa',
    category: 'Sofas & Couches',
    room: 'Living Room',
    sku: 'GH-SOF-021',
    currentPrice: 48999,
    originalPrice: 59999,
    discountPercent: 18,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    isDeal: true,
    rating: 4.8,
    reviewCount: 25,
    inStock: true,
    stockCount: 17,
    primaryImage: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Compact 2-seater loveseat ideal for study rooms, apartments, and bedroom lounge corners. Sturdy tapered legs and durable woven fabric.',
    shortDescription: 'Compact modern 2-seater loveseat with durable upholstery.',
    features: [
      'Sleek 62" width fits compact rooms',
      'Solid wood frame and legs',
      'Firm lumbar support',
      'High-grade anti-pilling fabric'
    ],
    specifications: {
      material: 'Solid Wood, High-Density Foam, Woven Polyester',
      dimensions: '62" W x 33" D x 32" H',
      weight: '38 kg',
      color: 'Teal Blue',
      assembly: 'Screw on legs',
      warranty: '5-Year Frame Warranty'
    },
    colorOptions: [
      { name: 'Teal Blue', hex: '#2A5D6B' },
      { name: 'Mustard Yellow', hex: '#E1AD01' },
      { name: 'Charcoal Grey', hex: '#424242' }
    ],
    reviews: [
      {
        id: 'rev-22',
        userName: 'Hina Qureshi',
        city: 'Karachi (Nazimabad)',
        rating: 5,
        date: '21 Jan 2026',
        title: 'Perfect size for our TV lounge',
        comment: 'Very cozy and color is identical to the pictures.',
        isVerified: true
      }
    ]
  },

  // MORE CHAIRS & OFFICE

  {
    id: 'prod-23',
    name: 'Nordic Dining Chairs (Set of 2)',
    slug: 'nordic-dining-chair',
    category: 'Chairs',
    room: 'Dining Room',
    sku: 'GH-CHR-023',
    currentPrice: 19999,
    originalPrice: 26000,
    discountPercent: 23,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.9,
    reviewCount: 36,
    inStock: true,
    stockCount: 25,
    primaryImage: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Set of two solid bentwood Nordic dining chairs with padded faux leather seats for easy wiping. Stackable and lightweight.',
    shortDescription: 'Set of 2 bentwood minimalist dining chairs with wipeable padded seats.',
    features: [
      'Curved ergonomic backrest hugs the spine',
      'Wipe-clean premium faux leather cushion',
      'Reinforced solid beechwood frame'
    ],
    specifications: {
      material: 'Solid Beechwood, PU Leather, High Density Foam',
      dimensions: '19" W x 20" D x 32" H',
      weight: '12 kg (pair)',
      color: 'Natural Beech & Black Cushion',
      assembly: 'Ready to use out of box',
      warranty: '5-Year Structural Warranty'
    },
    colorOptions: [
      { name: 'Natural Beech', hex: '#D2B48C' },
      { name: 'Dark Walnut', hex: '#5C4033' }
    ],
    reviews: [
      {
        id: 'rev-24',
        userName: 'Samina Akram',
        city: 'Islamabad (Bahria Enclave)',
        rating: 5,
        date: '16 Jan 2026',
        title: 'Sturdy and so easy to clean',
        comment: 'Kids spilled curry on the seat and it wiped right off with a wet cloth!',
        isVerified: true
      }
    ]
  },
 
  {
    id: 'prod-25',
    name: 'Nova 5-Tier Bookshelf',
    slug: 'nova-bookshelf',
    category: 'Storage',
    room: 'Home Office',
    sku: 'GH-STR-025',
    currentPrice: 19499,
    originalPrice: 25000,
    discountPercent: 22,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    isDeal: false,
    rating: 4.8,
    reviewCount: 18,
    inStock: true,
    stockCount: 14,
    primaryImage: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Industrial modern 5-tier open étagère bookcase. Heavy load-bearing shelves with sturdy X-cross steel back brace for books, plants, and trophies.',
    shortDescription: 'Industrial 5-shelf display étagère with heavy-duty metal frame.',
    features: [
      '5 thick 1.2" load-bearing shelves (up to 30 kg per shelf)',
      'Rear steel X-brace prevents racking and wobbling',
      'Adjustable foot levelers for uneven floors',
      'Anti-tip wall anchor hardware included'
    ],
    specifications: {
      material: 'Engineered Wood Shelves, Powder-Coated Carbon Steel',
      dimensions: '33" W x 12" D x 70" H',
      weight: '23 kg',
      color: 'Rustic Walnut & Black Metal',
      assembly: 'Assembly guide and tools included',
      warranty: '5-Year Frame Warranty'
    },
    colorOptions: [
      { name: 'Rustic Walnut & Black Metal', hex: '#4D3624' },
      { name: 'Oak & White Metal', hex: '#D2B48C' }
    ],
    reviews: [
      {
        id: 'rev-26',
        userName: 'Dr. Tariq Niazi',
        city: 'Islamabad (G-9)',
        rating: 5,
        date: '02 Feb 2026',
        title: 'Holds heavy medical textbooks effortlessly',
        comment: 'Very stable, no bowing in the shelves even with full heavy books.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-26',
    name: 'Forma Storage Unit / Sideboard',
    slug: 'forma-storage-unit',
    category: 'Storage',
    room: 'Home Office',
    sku: 'GH-STR-026',
    currentPrice: 29999,
    originalPrice: 38000,
    discountPercent: 21,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    isDeal: true,
    rating: 4.7,
    reviewCount: 15,
    inStock: true,
    stockCount: 8,
    primaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Multi-functional low storage credenza with dual tambour sliding doors and cable pass-throughs. Great for offices, printers, and living rooms.',
    shortDescription: 'Multi-use low credenza with sliding tambour doors.',
    features: [
      'Smooth sliding tambour slatted doors',
      'Wide top holds heavy printers or 65" TV',
      '2 interior shelves'
    ],
    specifications: {
      material: 'Engineered Wood with Oak Finish',
      dimensions: '47" W x 16" D x 28" H',
      weight: '29 kg',
      color: 'Natural Oak',
      assembly: 'Assembly hardware included',
      warranty: '3-Year Warranty'
    },
    colorOptions: [
      { name: 'Natural Oak', hex: '#C2A37E' },
      { name: 'Dark Ash', hex: '#2A2A2A' }
    ],
    reviews: [
      {
        id: 'rev-27',
        userName: 'Naveed Akhtar',
        city: 'Karachi (Gulistan-e-Jauhar)',
        rating: 5,
        date: '19 Jan 2026',
        title: 'Clean look and good storage',
        comment: 'Use it in my office for files and printer. Looks very crisp.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-27',
    name: 'Forma 6-Seater Dining Table',
    slug: 'forma-dining-table',
    category: 'Dining Tables',
    room: 'Dining Room',
    sku: 'GH-DIN-027',
    currentPrice: 44999,
    originalPrice: 56000,
    discountPercent: 20,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    isDeal: false,
    rating: 4.8,
    reviewCount: 22,
    inStock: true,
    stockCount: 10,
    primaryImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Modern rectangular dining table with rounded pillared solid wood legs and thick beveled tabletop. Table only (chairs sold separately).',
    shortDescription: '6-seater modern dining table with solid pillared base.',
    features: [
      'Seats 6 people comfortably',
      'Heavy heat-resistant top coat',
      'Solid wood sturdy pillar legs'
    ],
    specifications: {
      material: 'Solid Wood Base, Veneered MDF Top',
      dimensions: '63" L x 35" W x 30" H',
      weight: '44 kg',
      color: 'Warm Walnut',
      assembly: 'Bolt-on legs (Hardware included)',
      warranty: '5-Year Warranty'
    },
    colorOptions: [
      { name: 'Warm Walnut', hex: '#5C4033' },
      { name: 'Natural Oak', hex: '#C2A37E' }
    ],
    reviews: [
      {
        id: 'rev-28',
        userName: 'Ammara Shah',
        city: 'Lahore (Faisal Town)',
        rating: 5,
        date: '26 Jan 2026',
        title: 'Lovely table',
        comment: 'Spacious and looks very modern. Arrived in Lahore within 2 days.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-28',
    name: 'Milo Side Table',
    slug: 'milo-side-table',
    category: 'Side Tables',
    room: 'Living Room',
    sku: 'GH-SDT-028',
    currentPrice: 8499,
    originalPrice: 11999,
    discountPercent: 29,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.9,
    reviewCount: 41,
    inStock: true,
    stockCount: 28,
    primaryImage: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Round fluted accent drink table that tucks beside sofas or lounge chairs. Lightweight, sturdy, and easy to move around.',
    shortDescription: 'Round fluted wood accent end table.',
    features: [
      'Fluted textured cylindrical base',
      'Lip rim top prevents drinks from sliding off',
      'Waterproof protective coating'
    ],
    specifications: {
      material: 'Solid Wood & Engineered MDF',
      dimensions: '16" Dia x 20" H',
      weight: '6 kg',
      color: 'Natural Oak',
      assembly: 'Ready to use out of box',
      warranty: '2-Year Warranty'
    },
    colorOptions: [
      { name: 'Natural Oak', hex: '#D2B48C' },
      { name: 'Matte Charcoal', hex: '#333333' }
    ],
    reviews: [
      {
        id: 'rev-29',
        userName: 'Zeeshan Baig',
        city: 'Faisalabad',
        rating: 5,
        date: '10 Feb 2026',
        title: 'Perfect side table for coffee',
        comment: 'Great finishing and compact size.',
        isVerified: true
      }
    ]
  },

  // HOME DECOR & LIGHTING
  {
    id: 'prod-29',
    name: 'Aura Arch Floor Lamp',
    slug: 'aura-arch-floor-lamp',
    category: 'Lighting',
    room: 'Home Decor',
    sku: 'GH-LGT-029',
    currentPrice: 14999,
    originalPrice: 19500,
    discountPercent: 23,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    isDeal: false,
    rating: 4.9,
    reviewCount: 33,
    inStock: true,
    stockCount: 18,
    primaryImage: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Dramatic overhanging curved arch floor lamp with a heavy genuine marble base and brushed brass finish. Includes warm dimmable LED bulb.',
    shortDescription: 'Modern brushed brass overhanging arch floor lamp with heavy marble base.',
    features: [
      'Heavy solid white marble anti-tipping base',
      'Adjustable telescopic stainless steel arch arm',
      'Includes 3-temperature warm LED bulb with foot switch',
      'Fabric woven linen shade for soft glare-free light'
    ],
    specifications: {
      material: 'Genuine Carrara Marble Base, Brushed Brass Steel, Linen Shade',
      dimensions: '42" Reach x 72" H | Base: 12" Dia',
      weight: '14 kg',
      color: 'Brushed Brass & White Marble',
      assembly: 'Simple 5-minute assembly',
      warranty: '2-Year Electrical Warranty'
    },
    colorOptions: [
      { name: 'Brushed Brass', hex: '#D4AF37' },
      { name: 'Matte Black', hex: '#222222' }
    ],
    reviews: [
      {
        id: 'rev-30',
        userName: 'Saira Bano',
        city: 'Islamabad (F-8)',
        rating: 5,
        date: '08 Feb 2026',
        title: 'Adds so much warmth to the room',
        comment: 'The heavy marble base is real stone! Gives our living room a luxury glow in the evenings.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-30',
    name: 'Artisan Ceramic Vase Set (Trio)',
    slug: 'artisan-ceramic-vase-set',
    category: 'Home Decor',
    room: 'Home Decor',
    sku: 'GH-DEC-030',
    currentPrice: 6499,
    originalPrice: 8999,
    discountPercent: 28,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.8,
    reviewCount: 47,
    inStock: true,
    stockCount: 35,
    primaryImage: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Set of 3 textured matte ceramic sculptural vases. Handcrafted with organic shapes for dried pampas grass, eucalyptus, or coffee table staging.',
    shortDescription: 'Set of 3 minimalist matte ceramic decorative display vases.',
    features: [
      'Handcrafted terracotta stoneware with sand-texture finish',
      'Waterproof interior coating for fresh flowers',
      'Felt padded bottoms protect wood tables from scratches'
    ],
    specifications: {
      material: 'High-Fired Stoneware Ceramic',
      dimensions: 'Large: 10" H, Medium: 7.5" H, Small: 5.5" H',
      weight: '3.2 kg (set)',
      color: 'Warm Terracotta & Sand',
      assembly: 'Ready to display',
      warranty: 'Safe delivery breakage replacement guarantee'
    },
    colorOptions: [
      { name: 'Warm Terracotta & Sand', hex: '#C28E5C' },
      { name: 'Chalk White & Stone', hex: '#EAE6DF' }
    ],
    reviews: [
      {
        id: 'rev-31',
        userName: 'Nazia Wahid',
        city: 'Lahore (Gulberg II)',
        rating: 5,
        date: '03 Feb 2026',
        title: 'Beautiful packaging, arrived intact',
        comment: 'Bubble wrapped very securely. They look amazing on our TV unit.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-31',
    name: 'Nordic Wooden Wall Mirror (32")',
    slug: 'nordic-wall-mirror',
    category: 'Home Decor',
    room: 'Home Decor',
    sku: 'GH-DEC-031',
    currentPrice: 11999,
    originalPrice: 15500,
    discountPercent: 23,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    isDeal: false,
    rating: 4.9,
    reviewCount: 27,
    inStock: true,
    stockCount: 16,
    primaryImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Large 32-inch circular wall mirror framed in solid steam-bent natural oak wood. High-definition distortion-free silver backing.',
    shortDescription: '32-inch round solid oak frame vanity & accent mirror.',
    features: [
      'Solid oak bentwood outer frame',
      '4mm high-definition distortion-free glass',
      'Heavy duty metal keyhole hanging bracket pre-installed'
    ],
    specifications: {
      material: 'Solid Oak Wood Frame, Silver Backed Mirror Glass',
      dimensions: '32" Diameter x 1.5" Frame Depth',
      weight: '7 kg',
      color: 'Natural Oak',
      assembly: 'Hanging screws and drywall anchors included',
      warranty: '3-Year Mirror Backing Warranty'
    },
    colorOptions: [
      { name: 'Natural Oak', hex: '#C2A37E' },
      { name: 'Matte Black', hex: '#222222' },
      { name: 'Warm Walnut', hex: '#5C4033' }
    ],
    reviews: [
      {
        id: 'rev-32',
        userName: 'Ayesha Raza',
        city: 'Karachi (Clifton Block 2)',
        rating: 5,
        date: '20 Jan 2026',
        title: 'Distortion-free and looks fantastic',
        comment: 'Hangs right above our shoe console. Reflections are crystal clear.',
        isVerified: true
      }
    ]
  },
  {
    id: 'prod-32',
    name: 'Haven Woven Jute Rug (5x8 ft)',
    slug: 'haven-jute-rug',
    category: 'Home Decor',
    room: 'Living Room',
    sku: 'GH-DEC-032',
    currentPrice: 15999,
    originalPrice: 21000,
    discountPercent: 24,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    isDeal: true,
    rating: 4.8,
    reviewCount: 35,
    inStock: true,
    stockCount: 20,
    primaryImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Hand-braided natural organic jute area rug with soft off-white cotton border. Brings organic earthy texture and warmth under coffee tables and dining tables.',
    shortDescription: 'Hand-braided 100% natural organic jute area rug (5 x 8 ft).',
    features: [
      '100% sustainably sourced organic jute fibers',
      'Handcrafted thick braid weave resists wear and tear',
      'Naturally reversible for double the lifespan',
      'Easy to vacuum and maintain'
    ],
    specifications: {
      material: '100% Natural Jute & Cotton Yarn',
      dimensions: '5 ft x 8 ft (60" x 96")',
      weight: '9.5 kg',
      color: 'Natural Golden Jute',
      assembly: 'Ready to unroll',
      warranty: '2-Year Weave Warranty'
    },
    colorOptions: [
      { name: 'Natural Golden Jute', hex: '#D7B483' },
      { name: 'Jute with Charcoal Border', hex: '#635B4E' }
    ],
    reviews: [
      {
        id: 'rev-33',
        userName: 'Zoya Khan',
        city: 'Lahore (DHA Phase 5)',
        rating: 5,
        date: '14 Feb 2026',
        title: 'Thick weave and stays flat',
        comment: 'Unrolled it and it flattened out right away. Gives a serene earthy vibe.',
        isVerified: true
      }
    ]
  }
];

// Helper functions for easy filtering and discovery
export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getNewArrivals = () => products.filter(p => p.isNew);
export const getDeals = () => products.filter(p => p.isDeal || p.discountPercent >= 20);
export const getProductsByCategory = (cat: string) => products.filter(p => p.category.toLowerCase() === cat.toLowerCase());
export const getProductsByRoom = (room: string) => products.filter(p => p.room.toLowerCase() === room.toLowerCase());
