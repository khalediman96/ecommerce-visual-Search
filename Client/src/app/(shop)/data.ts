import { ROUTES } from '@/lib/constants'

export interface QuickAction {
  href: string
  title: string
  description: string
}

export interface FeaturedProduct {
  name: string
  category: string
  categorySlug: string
  price: string
  badge: string
  description: string
  image: string
}

export interface CategoryItem {
  name: string
  description: string
  price: string
  image: string
}

export interface StoreCategory {
  name: string
  slug: string
  items: number
  headline: string
  description: string
  spotlight: string
  heroImage: string
  featuredItems: CategoryItem[]
}

export interface DiscoveryProduct {
  title: string
  subtitle: string
  price: string
  image: string
}

export interface SeasonalCollection {
  title: string
  description: string
  image: string
  href: string
}

export interface StoreHighlight {
  label: string
  value: string
  detail: string
}

export const quickActions: QuickAction[] = [
  {
    href: ROUTES.VISUAL_SEARCH,
    title: 'Search by Image',
    description: 'Upload or snap a photo and discover matching products instantly.',
  },
  {
    href: ROUTES.PRODUCTS,
    title: 'Browse Catalog',
    description: 'Explore our product collection with clean filters and quick previews.',
  },
  {
    href: ROUTES.CATEGORIES,
    title: 'Shop by Category',
    description: 'Jump into curated categories based on style, use-case, and season.',
  },
]

export const featuredProducts: FeaturedProduct[] = [
  {
    name: 'Urban Edge Sneakers',
    category: 'Sneakers',
    categorySlug: 'sneakers',
    price: '$129',
    badge: 'Best Seller',
    description: 'Chunky street profile with lightweight cushioning for daily wear.',
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Sculpted Linen Jacket',
    category: 'Apparel',
    categorySlug: 'apparel',
    price: '$168',
    badge: 'New Arrival',
    description: 'Clean tailoring and breathable fabric for refined all-day layering.',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Nordic Ceramic Lamp',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    price: '$94',
    badge: 'Editor Pick',
    description: 'Soft ambient glow with a sculptural base for modern interiors.',
    image:
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Coastal Travel Backpack',
    category: 'Accessories',
    categorySlug: 'accessories',
    price: '$112',
    badge: 'Popular',
    description: 'Structured carry space with quick-access pockets and a travel-ready shell.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Studio Over-Ear Headphones',
    category: 'Electronics',
    categorySlug: 'electronics',
    price: '$219',
    badge: 'Top Rated',
    description: 'Balanced wireless sound with plush ear cups and focused noise isolation.',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Minimalist Wrist Watch',
    category: 'Accessories',
    categorySlug: 'accessories',
    price: '$146',
    badge: 'Limited',
    description: 'Slim brushed-metal case with a clean dial and premium leather strap.',
    image:
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Everyday Denim Shirt',
    category: 'Apparel',
    categorySlug: 'apparel',
    price: '$88',
    badge: 'Trending',
    description: 'Relaxed silhouette with a soft wash for easy layering through the week.',
    image:
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Smart Fitness Tracker',
    category: 'Electronics',
    categorySlug: 'electronics',
    price: '$159',
    badge: 'Hot Pick',
    description: 'Health insights, movement tracking, and long battery life in one band.',
    image:
      'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Trailbound Shell Jacket',
    category: 'Outdoor Gear',
    categorySlug: 'outdoor-gear',
    price: '$184',
    badge: 'Adventure Ready',
    description: 'Weather-resistant outer shell designed for movement, layering, and light rain.',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=80',
  },
]

export const storeCategories: StoreCategory[] = [
  {
    name: 'Sneakers',
    slug: 'sneakers',
    items: 142,
    headline: 'Retro court shapes, knit runners, and statement soles for daily rotation.',
    description: 'Sneaker shoppers are leaning toward tonal palettes, gum outsoles, and versatile profiles that move from commute to weekend plans without effort.',
    spotlight: 'Most saved this week: all-white runners with textured midsoles.',
    heroImage:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80',
    featuredItems: [
      {
        name: 'Apex Knit Runner',
        description: 'Breathable upper, responsive foam, and a city-ready silhouette.',
        price: '$118',
        image:
          'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Courtline Retro Low',
        description: 'Vintage court styling refreshed with premium leather panels.',
        price: '$132',
        image:
          'https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Motion Street Sole',
        description: 'Chunky support and bold detailing built for all-day wear.',
        price: '$146',
        image:
          'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    name: 'Apparel',
    slug: 'apparel',
    items: 96,
    headline: 'Layering pieces, clean cuts, and soft fabrics built around modern comfort.',
    description: 'Current apparel edits are driven by roomy outer layers, muted tones, and flexible pieces that dress up or down across seasons.',
    spotlight: 'Fast movers: overshirts, cropped jackets, and heavyweight basics.',
    heroImage:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80',
    featuredItems: [
      {
        name: 'Boxy Utility Tee',
        description: 'Structured cotton with a relaxed fit and tonal stitching.',
        price: '$42',
        image:
          'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Pleated Overshirt',
        description: 'Soft drape, crisp collar, and versatile layering weight.',
        price: '$96',
        image:
          'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Tailored Travel Trouser',
        description: 'Stretch comfort with a cleaner line for work-to-weekend transitions.',
        price: '$104',
        image:
          'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    name: 'Electronics',
    slug: 'electronics',
    items: 74,
    headline: 'Audio, wearables, and compact devices that fit into everyday routines.',
    description: 'Shoppers in electronics are favoring compact premium devices with minimal design, strong battery life, and simple app ecosystems.',
    spotlight: 'Most compared: wireless audio and slim smart wearables.',
    heroImage:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    featuredItems: [
      {
        name: 'Pulse Mini Speaker',
        description: 'Portable sound with a matte finish and full-room output.',
        price: '$89',
        image:
          'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Orbit Noise Buds',
        description: 'Pocket-sized wireless earbuds with active noise control.',
        price: '$149',
        image:
          'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Track One Smart Band',
        description: 'Health monitoring and activity insights with a sleek profile.',
        price: '$159',
        image:
          'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    name: 'Home Decor',
    slug: 'home-decor',
    items: 83,
    headline: 'Objects, lighting, and textures that instantly reset the mood of a room.',
    description: 'Home shoppers are combining sculptural lighting, soft neutrals, and tactile ceramics to create calm spaces with a premium edge.',
    spotlight: 'Most revisited: ambient lamps and statement tabletop pieces.',
    heroImage:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    featuredItems: [
      {
        name: 'Stoneware Glow Lamp',
        description: 'Warm ambient lighting with a handcrafted ceramic base.',
        price: '$92',
        image:
          'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Oak Framed Mirror',
        description: 'Minimal profile that brightens entryways and compact rooms.',
        price: '$138',
        image:
          'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Textured Table Vessel',
        description: 'Sculptural centerpiece with matte glaze and earthy tone.',
        price: '$58',
        image:
          'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    items: 118,
    headline: 'Functional add-ons and polished details that round out every look.',
    description: 'Accessory demand is strongest around travel-ready slings, compact wallets, and elevated essentials that add structure without bulk.',
    spotlight: 'Currently trending: modular bags and brushed-metal finishing.',
    heroImage:
      'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=1200&q=80',
    featuredItems: [
      {
        name: 'Modular Sling Pack',
        description: 'Organized compartments in a lightweight daily carry.',
        price: '$74',
        image:
          'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Chrono Minimal Watch',
        description: 'Refined face design with a polished steel case.',
        price: '$146',
        image:
          'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Leather Card Fold',
        description: 'Slim wallet with quick-access slots and premium grain texture.',
        price: '$48',
        image:
          'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
  {
    name: 'Outdoor Gear',
    slug: 'outdoor-gear',
    items: 57,
    headline: 'Performance outerwear and rugged tools made for short escapes and long days out.',
    description: 'Outdoor shoppers are prioritizing packable layers, durable materials, and compact gear that moves easily between city errands and trail weekends.',
    spotlight: 'Most added this month: weatherproof shells and trail utility kits.',
    heroImage:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    featuredItems: [
      {
        name: 'Summit Shell Parka',
        description: 'Wind-resistant shell with lightweight insulation and clean lines.',
        price: '$184',
        image:
          'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Trail Flask Pack',
        description: 'Compact hydration and utility storage for all-day movement.',
        price: '$86',
        image:
          'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=80',
      },
      {
        name: 'Camp Light Lantern',
        description: 'Portable rechargeable light with soft-diffuse evening output.',
        price: '$62',
        image:
          'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },
]

export const defaultCategorySlug = storeCategories[0].slug

export const discoveryProducts: DiscoveryProduct[] = [
  {
    title: 'Street Flex Bundle',
    subtitle: 'Sneakers plus layered essentials with a modern fit profile.',
    price: 'From $149',
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Desk to Studio Setup',
    subtitle: 'Wireless audio, minimalist lamp, and workspace upgrades.',
    price: 'From $219',
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Carry Smart Collection',
    subtitle: 'Travel-ready bags, utility straps, and compact organizers.',
    price: 'From $99',
    image:
      'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Motion Ready Picks',
    subtitle: 'Wearables and active accessories tuned for daily routines.',
    price: 'From $129',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
  },
]

export const seasonalCollections: SeasonalCollection[] = [
  {
    title: 'Weekend Drop',
    description: 'Relaxed layers, neutral tones, and easy essentials for short escapes.',
    image:
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1200&q=80',
    href: `${ROUTES.CATEGORIES}?focus=weekend`,
  },
  {
    title: 'Tech Minimal',
    description: 'Clean silhouettes and smart devices with a subtle, premium finish.',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80',
    href: `${ROUTES.CATEGORIES}?focus=tech`,
  },
  {
    title: 'Home Refresh',
    description: 'Curated decor pieces to modernize your space in a few easy swaps.',
    image:
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80',
    href: `${ROUTES.CATEGORIES}?focus=home`,
  },
]

export const storeHighlights: StoreHighlight[] = [
  {
    label: 'Products Indexed',
    value: '28K+',
    detail: 'Fresh inventory updates every day for better product discovery.',
  },
  {
    label: 'Visual Matches',
    value: '97%',
    detail: 'High-accuracy matching tuned for style, color, and silhouette.',
  },
  {
    label: 'Active Shoppers',
    value: '14K+',
    detail: 'A growing community exploring products through AI-first search.',
  },
  {
    label: 'Avg. Discovery Time',
    value: '35s',
    detail: 'Find relevant options quickly using filters and image-based input.',
  },
]