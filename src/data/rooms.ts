import { RoomCategory } from '../types';

export const roomCategories: RoomCategory[] = [
  {
    id: 'room-living',
    name: 'Living Room',
    slug: 'living-room',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    headline: 'Heart of the Modern Pakistani Home',
    description: 'Transform your main gathering space with deep-cushioned sectional sofas, warm wood coffee tables, and slatted media consoles.',
    itemsIncluded: ['Sectional Sofas', 'Coffee Tables', 'TV Consoles', 'Accent Chairs', 'Floor Lamps', 'Jute Rugs']
  },
  {
    id: 'room-bedroom',
    name: 'Bedroom',
    slug: 'bedroom',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    headline: 'Your Private Sanctuary of Rest',
    description: 'Experience deep rest with soundless solid-wood platform beds, hydraulic storage solutions, nightstands, and roomy wardrobes.',
    itemsIncluded: ['Upholstered Beds', 'Storage Beds', 'Nightstands', '6-Drawer Dressers', '3-Door Wardrobes']
  },
  {
    id: 'room-dining',
    name: 'Dining Room',
    slug: 'dining-room',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    headline: 'Gather Around for Meaningful Meals',
    description: 'From everyday family breakfasts to grand Eid dinners, explore solid Sheesham tables, cushioned dining chairs, and buffet sideboards.',
    itemsIncluded: ['6-Seater Dining Sets', 'Dining Chairs', 'Buffet Sideboards', 'Table Lighting']
  },
  {
    id: 'room-office',
    name: 'Home Office',
    slug: 'home-office',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80',
    headline: 'Focus & Productivity Redefined',
    description: 'Upgrade your remote work and study setup with Korean mesh ergonomic chairs, cable-managed writing desks, and open bookshelves.',
    itemsIncluded: ['Ergonomic Mesh Chairs', 'Writing Desks', '5-Tier Bookshelves', 'Credenzas']
  }
];
