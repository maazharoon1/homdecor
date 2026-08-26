import { Coupon, FAQItem, BlogPost } from '../types';

export const coupons: Coupon[] = [
  {
    code: 'GHAR10',
    discountType: 'percentage',
    discountValue: 10,
    minOrderValue: 20000,
    description: '10% OFF on all orders above Rs. 20,000'
  },
  {
    code: 'WELCOME1000',
    discountType: 'fixed',
    discountValue: 1000,
    minOrderValue: 10000,
    description: 'Flat Rs. 1,000 OFF on your first furniture order'
  },
  {
    code: 'AZADI',
    discountType: 'percentage',
    discountValue: 15,
    minOrderValue: 50000,
    description: 'Special 15% Grand Living discount on orders above Rs. 50,000'
  },
  {
    code: 'FREESHIP',
    discountType: 'fixed',
    discountValue: 1500,
    minOrderValue: 15000,
    description: 'Free expedited nationwide delivery credit'
  }
];

export const pakistaniCities = [
  { name: 'Lahore', province: 'Punjab', estimateDays: '2-3 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Karachi', province: 'Sindh', estimateDays: '3-4 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Islamabad', province: 'Islamabad Capital Territory', estimateDays: '2-3 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Rawalpindi', province: 'Punjab', estimateDays: '2-3 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Faisalabad', province: 'Punjab', estimateDays: '3-4 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Multan', province: 'Punjab', estimateDays: '3-5 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Peshawar', province: 'Khyber Pakhtunkhwa', estimateDays: '4-5 Business Days', assemblyAvailable: false, fee: 0 },
  { name: 'Quetta', province: 'Balochistan', estimateDays: '5-7 Business Days', assemblyAvailable: false, fee: 500 },
  { name: 'Gujranwala', province: 'Punjab', estimateDays: '3-4 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Sialkot', province: 'Punjab', estimateDays: '3-4 Business Days', assemblyAvailable: true, fee: 0 },
  { name: 'Hyderabad', province: 'Sindh', estimateDays: '4-5 Business Days', assemblyAvailable: false, fee: 0 },
  { name: 'Abbottabad', province: 'Khyber Pakhtunkhwa', estimateDays: '4-6 Business Days', assemblyAvailable: false, fee: 0 },
  { name: 'Bahawalpur', province: 'Punjab', estimateDays: '4-6 Business Days', assemblyAvailable: false, fee: 0 },
  { name: 'Sargodha', province: 'Punjab', estimateDays: '3-5 Business Days', assemblyAvailable: false, fee: 0 }
];

export const faqs: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Orders & COD',
    question: 'Do you offer Cash on Delivery (COD)?',
    answer: 'Yes! We offer Cash on Delivery (COD) across Pakistan for orders up to Rs. 50,000. For higher value custom orders (such as 6-seater dining sets or large sectional sofas), a nominal 10% advance deposit is requested via direct bank transfer, and the remaining 90% balance is payable in cash upon doorstep delivery.'
  },
  {
    id: 'faq-2',
    category: 'Shipping & Delivery',
    question: 'How long does delivery take?',
    answer: 'Orders in major cities (Lahore, Karachi, Islamabad, Rawalpindi) are typically delivered within 2 to 4 business days. For other nationwide cities, delivery takes between 4 to 7 business days. All furniture items are shipped in heavy-duty 5-ply corrugated honeycomb packaging to ensure zero transit damage.'
  },
  {
    id: 'faq-3',
    category: 'Shipping & Delivery',
    question: 'Do you deliver nationwide across Pakistan?',
    answer: 'Yes, GharHaus delivers to over 250+ cities, towns, and districts throughout Pakistan through our specialized fragile freight logistics partners and our dedicated company fleet.'
  },
  {
    id: 'faq-4',
    category: 'Orders & COD',
    question: 'Can I cancel or modify my order?',
    answer: 'You can cancel or modify your order free of charge within 24 hours of placing it before the item is dispatched from our central warehouse. Simply contact our support hotline or WhatsApp at +92 300 0442742.'
  },
  {
    id: 'faq-5',
    category: 'Returns & Warranty',
    question: 'What is your return policy?',
    answer: 'We provide a 7-Day Hassle-Free Return Policy. If the delivered product has any structural defect, transit damage, or does not match the product specifications shown online, we will replace it or issue a full 100% refund.'
  },
  {
    id: 'faq-6',
    category: 'Assembly & Bulk',
    question: 'Is assembly included with furniture orders?',
    answer: 'Free professional assembly is included for large furniture items (beds, dining sets, wardrobes, large sectionals) in Lahore, Karachi, and Islamabad/Rawalpindi. For other items and cities, straightforward visual assembly manuals and all required bolts/wrenches are included.'
  },
  {
    id: 'faq-7',
    category: 'Shipping & Delivery',
    question: 'How can I track my order status?',
    answer: 'Once your order is confirmed, you will receive an SMS and email with your GharHaus tracking ID (e.g. #GH-48291). You can also enter your Order ID on our Track Order page to check real-time status updates.'
  },
  {
    id: 'faq-8',
    category: 'Assembly & Bulk',
    question: 'Do you offer bulk discounts for offices, cafes, and hotels?',
    answer: 'Yes! Our GharHaus Business & B2B team provides tiered bulk pricing, custom fabric options, GST invoicing, and dedicated project delivery for architects, interior designers, restaurants, cafes, corporate offices, and Airbnb properties.'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'How to Choose the Right Sofa for Your Pakistani Living Room',
    slug: 'how-to-choose-the-right-sofa',
    excerpt: 'From fabric durability against dust to seating depth for family gatherings, here is your essential guide to choosing the perfect sofa in Pakistan.',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    author: 'Aiman Shah (Lead Interior Stylist)',
    date: '18 Feb 2026',
    readTime: '5 min read',
    category: 'Living Room Guides',
    content: `When furnishing a Pakistani living room or TV lounge, your sofa is both the visual anchor and the daily workstation of relaxation. Between large family gatherings, tea parties, and daily use, selecting the right piece requires balancing aesthetics with durability.

### 1. Measure Your Space & Doorways
Before ordering, measure your room dimensions and note doorways and stairwells. Sectionals with reversible chaises give you the flexibility to adapt if you rearrange your room later.

### 2. Fabric Choice: Linen vs Velvet vs Boucle
- **Linen & Poly-Blends**: Best for warm climates and high-traffic family lounges. Highly breathable and easy to vacuum.
- **Plush Velvet**: Ideal for formal drawing rooms. Gives an instant regal touch and rich light reflection.
- **Boucle**: Modern trend favorite with tactile cloud-like softness, best for accent seating and reading corners.

### 3. Inner Frame & Foam Density
Always look for kiln-dried solid hardwood or treated Sheesham frames with 32+ density high-resilience foam to prevent sagging over the years.`
  },
  {
    id: 'blog-2',
    title: '7 Ways to Make a Small Room Feel Bigger and Brighter',
    slug: '7-ways-to-make-a-small-room-feel-bigger',
    excerpt: 'Smart spatial furniture tricks, leg clearance, and mirror placements to maximize apartment living and compact bedrooms.',
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=80',
    author: 'Zainab Tariq',
    date: '10 Feb 2026',
    readTime: '4 min read',
    category: 'Design Tips',
    content: `Compact urban apartments in Karachi and Lahore require clever styling techniques to avoid feeling crowded:

1. **Choose Raised Leg Furniture**: Sofas and beds with slender wooden legs let light flow underneath, creating visual openness.
2. **Utilize Hydraulic Storage Beds**: Conceal off-season razais and luggage under your mattress instead of packing extra cupboards.
3. **Hang Large Round Mirrors**: Place a 32-inch round mirror opposite a window to bounce natural sunlight into dark corners.
4. **Opt for Round Coffee Tables**: Round pedestals eliminate hard corners and ease pedestrian traffic flow in narrow spaces.
5. **Stick to Warm Neutral Palettes**: Warm beige, oatmeal, and light oak wood tones reflect light without feeling cold.`
  },
  {
    id: 'blog-3',
    title: 'Modern Furniture Trends for 2026: The Rise of Warm Japandi & Natural Cane',
    slug: 'modern-furniture-trends-2026',
    excerpt: 'Discover why curved silhouettes, fluted timber, and woven rattan cane are dominating Pakistani interior design this year.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    author: 'Bilal Ahmed',
    date: '02 Feb 2026',
    readTime: '6 min read',
    category: 'Trends',
    content: `The year 2026 marks a shift away from sterile, sharp-edged minimalism towards tactile warmth and natural craftsmanship.

### Organic Curves & Sculptural Silhouettes
Soft rounded corners, barrel accent chairs, and fluted pillar bases bring harmony and peace into busy city homes.

### The Revival of Handcrafted Rattan Cane
Rattan and cane webbing panels on sideboards and credenzas offer breathability for electronics and a nod to heritage South Asian craft fused with clean Scandinavian profiles.`
  },
  {
    id: 'blog-4',
    title: 'How to Style a Coffee Table Like an Interior Designer',
    slug: 'how-to-style-a-coffee-table',
    excerpt: 'The rule of threes, stacking hardcover books, ceramic pottery, and ambient scenting for an inviting centerpiece.',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    author: 'Aiman Shah',
    date: '25 Jan 2026',
    readTime: '4 min read',
    category: 'Styling',
    content: `Your coffee table is the focal point of conversation. Follow our simple stylist formula:

1. **The Triangle of Heights**: Combine a tall object (such as a vase with eucalyptus or an arch lamp reflection), a medium object (a stack of 2 art books), and a low object (a decorative wooden bowl or candle).
2. **Keep 40% of the Surface Clear**: Leave ample space for placing teacups, snacks, and remotes.
3. **Use Trays for Organization**: A low timber or marble tray groups small decor items into one intentional vignette.`
  },
  {
    id: 'blog-5',
    title: 'Choosing the Right Dining Table Size: 4-Seater vs 6-Seater vs 8-Seater',
    slug: 'choosing-the-right-dining-table-size',
    excerpt: 'Clearance guidelines, chair spacing, and choosing between solid Sheesham and contemporary wood finishes.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    author: 'Hamza Sheikh',
    date: '15 Jan 2026',
    readTime: '5 min read',
    category: 'Buying Guides',
    content: `A dining table is where conversations flow and memories are made. Here is how to ensure your chairs pull out smoothly without hitting walls:

- **The 36-Inch Rule**: Maintain at least 36 inches (3 feet) of clearance from the edge of the table to any wall or buffet sideboard.
- **6-Seater Sweet Spot**: A 66" x 36" table comfortably hosts 6 adults and is the most versatile size for Pakistani households.
- **Wipe-Clean Upholstery**: If you have young children, opt for high-grade stain-resistant linen or wipeable faux leather dining seats.`
  }
];

export const showrooms = [
  {
    city: 'Lahore',
    name: 'GharHaus Flagship Experience Store - Gulberg',
    address: 'Plot 42-B, Main Boulevard, Gulberg III (Near Xinhua Mall), Lahore',
    phone: '+92 42 3578 4921',
    timing: 'Mon - Sat: 11:00 AM - 9:30 PM | Sun: 2:30 PM - 9:30 PM',
    mapNote: 'Valet parking available'
  },
  {
    city: 'Lahore (DHA)',
    name: 'GharHaus Studio - DHA Phase 5',
    address: 'Sector C Commercial, DHA Phase 5 (Next to Jalal Sons), Lahore',
    phone: '+92 42 3589 1102',
    timing: 'Mon - Sun: 11:00 AM - 10:00 PM',
    mapNote: 'Full bedroom & living mockups'
  },
  {
    city: 'Karachi',
    name: 'GharHaus Coastal Gallery - Clifton',
    address: 'Block 4, Marine Promenade, Clifton (Opposite Ocean Mall), Karachi',
    phone: '+92 21 3529 8831',
    timing: 'Mon - Sun: 12:00 PM - 10:00 PM',
    mapNote: 'Dedicated fabric & wood swatch bar'
  },
  {
    city: 'Islamabad',
    name: 'GharHaus Capital Hub - F-7 Markaz',
    address: 'Jinnah Super Commercial, F-7 Markaz, Islamabad',
    phone: '+92 51 2654 301',
    timing: 'Mon - Sat: 11:00 AM - 9:00 PM | Sun: 2:00 PM - 9:00 PM',
    mapNote: 'Complimentary design consultation'
  }
];

export const reviewsData = [
  {
    id: 'rev-1',
    author: 'Hamza Farooq',
    city: 'Lahore (DHA Phase 6)',
    productName: 'Nordic 3-Seater Fabric Sofa',
    rating: 5,
    date: '3 days ago',
    comment: 'Exceptional finish and very solid Sheesham frame. Delivered in 2 days to Lahore with zero scuffs. The upholstery feels premium and easy to maintain.',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Zainab Siddiqui',
    city: 'Karachi (Clifton)',
    productName: 'Artisan Solid Oak 6-Seater Dining Set',
    rating: 5,
    date: '1 week ago',
    comment: 'The dining table has become the centerpiece of our home. Beautiful natural grain and comfortable padded chairs. The assembly team in Karachi was prompt and courteous.',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Dr. Bilal Qureshi',
    city: 'Islamabad (F-8)',
    productName: 'Serene Upholstered Hydraulic Storage Bed',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The hydraulic lift mechanism is very smooth and makes storing winter duvets completely effortless. Flawless headboard cushioning.',
    verified: true
  },
  {
    id: 'rev-4',
    author: 'Ayesha Tariq',
    city: 'Faisalabad',
    productName: 'Haven Velvet Accent Lounge Chair',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Ordered via Cash on Delivery to Faisalabad. The velvet fabric is rich and opulent. Excellent conversion experience and packaging.',
    verified: true
  },
  {
    id: 'rev-5',
    author: 'Usman Chaudhry',
    city: 'Rawalpindi (Bahria Town)',
    productName: 'Kanso Minimalist Fluted TV Console',
    rating: 5,
    date: '1 month ago',
    comment: 'Fluted wood detailing is modern and fits a 65 inch TV perfectly with discreet cable management channels behind.',
    verified: true
  },
  {
    id: 'rev-6',
    author: 'Sana Mir',
    city: 'Peshawar',
    productName: 'ErgoCraft Executive High-Back Mesh Chair',
    rating: 5,
    date: '1 month ago',
    comment: 'Great lumbar support for long remote work sessions. Shipped safely to Peshawar within 4 days.',
    verified: true
  }
];

