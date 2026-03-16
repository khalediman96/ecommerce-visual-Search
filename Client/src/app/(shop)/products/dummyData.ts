import type { Product } from '@/types/product'

export interface CategorySummary {
  _id: string
  name: string
  slug: string
}

export interface CategoryListItem {
  _id: string
  name: string
  slug: string
  description?: string
  image?: string
}

export type ProductWithCategory = Omit<Product, 'category'> & {
  category: string | CategorySummary
}

export interface ProductDetailMeta {
  sizes: string[]
  material: string
  fit: string
  shipping: string
  care: string
  highlights: string[]
}

export const dummyCategoryOptions: CategoryListItem[] = [
  { _id: 'cat-sneakers', name: 'Sneakers', slug: 'sneakers' },
  { _id: 'cat-apparel', name: 'Apparel', slug: 'apparel' },
  { _id: 'cat-electronics', name: 'Electronics', slug: 'electronics' },
  { _id: 'cat-home', name: 'Home Decor', slug: 'home-decor' },
]

export const dummyProductCatalog: ProductWithCategory[] = [
  {
    _id: '65f1a1000000000000000001',
    name: 'Pulse Knit Sneakers',
    description: 'Breathable knit upper with responsive cushioning for all-day city wear.',
    price: 129,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=80',
    ],
    category: { _id: 'cat-sneakers', name: 'Sneakers', slug: 'sneakers' },
    stock: 18,
    rating: 4.6,
    reviewCount: 182,
    tags: ['sneakers', 'urban', 'daily'],
    createdAt: '2026-03-01T10:00:00.000Z',
    updatedAt: '2026-03-01T10:00:00.000Z',
  },
  {
    _id: '65f1a1000000000000000002',
    name: 'Linen Utility Jacket',
    description: 'Lightweight premium linen with a clean structured profile.',
    price: 168,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80',
    ],
    category: { _id: 'cat-apparel', name: 'Apparel', slug: 'apparel' },
    stock: 12,
    rating: 4.5,
    reviewCount: 96,
    tags: ['apparel', 'jacket', 'linen'],
    createdAt: '2026-03-02T10:00:00.000Z',
    updatedAt: '2026-03-02T10:00:00.000Z',
  },
  {
    _id: '65f1a1000000000000000003',
    name: 'Orbit Wireless Headphones',
    description: 'Balanced audio profile with active noise isolation and long battery life.',
    price: 219,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80',
    ],
    category: { _id: 'cat-electronics', name: 'Electronics', slug: 'electronics' },
    stock: 9,
    rating: 4.8,
    reviewCount: 241,
    tags: ['electronics', 'audio', 'wireless'],
    createdAt: '2026-03-03T10:00:00.000Z',
    updatedAt: '2026-03-03T10:00:00.000Z',
  },
  {
    _id: '65f1a1000000000000000004',
    name: 'Nordic Table Lamp',
    description: 'Soft ambient glow in a ceramic shell for modern workspaces and living rooms.',
    price: 94,
    images: [
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=1200&q=80',
    ],
    category: { _id: 'cat-home', name: 'Home Decor', slug: 'home-decor' },
    stock: 27,
    rating: 4.4,
    reviewCount: 74,
    tags: ['home', 'lighting', 'decor'],
    createdAt: '2026-03-04T10:00:00.000Z',
    updatedAt: '2026-03-04T10:00:00.000Z',
  },
  {
    _id: '65f1a1000000000000000005',
    name: 'Streetline Retro Low',
    description: 'Vintage court-inspired sneaker with modern cushioning and grip.',
    price: 138,
    images: [
      'https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1200&q=80',
    ],
    category: { _id: 'cat-sneakers', name: 'Sneakers', slug: 'sneakers' },
    stock: 16,
    rating: 4.7,
    reviewCount: 163,
    tags: ['sneakers', 'retro', 'court'],
    createdAt: '2026-03-05T10:00:00.000Z',
    updatedAt: '2026-03-05T10:00:00.000Z',
  },
  {
    _id: '65f1a1000000000000000006',
    name: 'Everyday Denim Shirt',
    description: 'Relaxed cut with a soft wash made for layered styling.',
    price: 88,
    images: [
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&w=1200&q=80',
    ],
    category: { _id: 'cat-apparel', name: 'Apparel', slug: 'apparel' },
    stock: 32,
    rating: 4.3,
    reviewCount: 58,
    tags: ['apparel', 'shirt', 'denim'],
    createdAt: '2026-03-06T10:00:00.000Z',
    updatedAt: '2026-03-06T10:00:00.000Z',
  },
]

export const dummyProductMetaById: Record<string, ProductDetailMeta> = {
  '65f1a1000000000000000001': {
    sizes: ['40', '41', '42', '43', '44'],
    material: 'Engineered knit upper with dual-density foam sole.',
    fit: 'True to size with a secure midfoot hold.',
    shipping: 'Free 2-4 day shipping. Same-day dispatch before 3 PM.',
    care: 'Spot clean with mild soap. Air dry only.',
    highlights: ['Breathable weave', 'Cushioned heel', 'Slip-resistant outsole'],
  },
  '65f1a1000000000000000002': {
    sizes: ['S', 'M', 'L', 'XL'],
    material: 'Premium linen blend with reinforced seam construction.',
    fit: 'Structured shoulder with a relaxed body silhouette.',
    shipping: 'Free shipping and easy 14-day returns.',
    care: 'Cold hand wash and line dry to preserve shape.',
    highlights: ['Lightweight', 'Layer-friendly', 'Minimal utility pockets'],
  },
  '65f1a1000000000000000003': {
    sizes: ['One Size'],
    material: 'Matte polycarbonate shell and memory-foam ear cushions.',
    fit: 'Adjustable headband for all-day comfort.',
    shipping: 'Delivered in 2-5 business days with tracking.',
    care: 'Wipe with dry microfiber cloth. Avoid direct moisture.',
    highlights: ['Active noise control', 'Up to 36h battery', 'Fast USB-C charging'],
  },
  '65f1a1000000000000000004': {
    sizes: ['One Size'],
    material: 'Glazed ceramic housing with warm LED bulb.',
    fit: 'Compact tabletop footprint.',
    shipping: 'Protective packaging with insured delivery.',
    care: 'Dust weekly with dry cloth; avoid harsh cleaners.',
    highlights: ['Warm ambient light', 'Minimalist design', 'Energy efficient'],
  },
  '65f1a1000000000000000005': {
    sizes: ['39', '40', '41', '42', '43'],
    material: 'Layered leather upper with reinforced rubber cupsole.',
    fit: 'Slightly narrow forefoot. Size up if between sizes.',
    shipping: 'Free standard shipping and instant exchange option.',
    care: 'Use leather conditioner monthly for long life.',
    highlights: ['Retro profile', 'Cushioned footbed', 'Durable traction'],
  },
  '65f1a1000000000000000006': {
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: 'Soft-wash denim with breathable cotton blend.',
    fit: 'Relaxed cut designed for layering.',
    shipping: 'Ships next business day with delivery updates.',
    care: 'Machine wash cold inside out. Tumble dry low.',
    highlights: ['Soft hand-feel', 'All-season layer', 'Minimal fade treatment'],
  },
}
