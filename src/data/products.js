export const PRODUCTS = [
  {
    id: 'botanical-repair-serum',
    category: 'Hair Care',
    name: 'Botanical Repair Serum',
    tagline: 'Intensive overnight restoration',
    price: 42,
    badge: 'Best Seller',
    rating: 5,
    reviewCount: 214,
    description:
      'A silicone-free, ultra-concentrated serum powered by argan oil, rosehip, and baobab extract. Applied before sleep, it works overnight to rebuild the lipid layer of each strand, visibly reducing breakage and split ends by morning.',
    benefits: [
      'Repairs up to 92% of visible damage in 4 weeks',
      'Sulphate, silicone & paraben free',
      'Suitable for colour-treated hair',
      'Vegan & cruelty-free',
    ],
    howToUse:
      'Apply 3–5 drops to towel-dried hair from mid-lengths to ends. Do not rinse. Style as usual or leave overnight for intensive repair.',
    images: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556228578-626c55ccb4a4?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['balancing-scalp-elixir', 'nourishing-curl-cream'],
  },
  {
    id: 'balancing-scalp-elixir',
    category: 'Scalp Care',
    name: 'Balancing Scalp Elixir',
    tagline: 'Daily tonic for a healthy foundation',
    price: 38,
    badge: null,
    rating: 5,
    reviewCount: 108,
    description:
      'A lightweight daily tonic that combines pharmaceutical-grade tea tree, peppermint leaf water, and willow bark extract to soothe irritation, rebalance sebum production, and create the ideal environment for healthy hair growth.',
    benefits: [
      'Reduces scalp itch and flaking from day 3',
      'Clinically tested on sensitive scalps',
      'No artificial fragrance',
      'Suitable for all scalp types',
    ],
    howToUse:
      'Shake well. Apply directly to dry or damp scalp using the dropper. Massage gently for 60 seconds. Use morning or evening — no rinsing required.',
    images: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['botanical-repair-serum', 'radiance-face-oil'],
  },
  {
    id: 'radiance-face-oil',
    category: 'Skincare',
    name: 'Radiance Face Oil',
    tagline: 'Twelve botanicals in one luminous drop',
    price: 58,
    badge: 'New',
    rating: 5,
    reviewCount: 62,
    description:
      'A luxurious dry-touch blend of 12 cold-pressed botanical oils — including marula, sea buckthorn, and bakuchiol (natural retinol alternative) — that visibly brightens, firms, and deeply nourishes all skin types without clogging pores.',
    benefits: [
      'Clinically shown to brighten skin tone in 2 weeks',
      'Natural alternative to retinol — safe in pregnancy',
      'Fast-absorbing, non-greasy texture',
      'COSMOS certified organic',
    ],
    howToUse:
      'Press 2–3 drops between palms to warm. Apply to clean face and neck using gentle upward motions. Use morning and/or evening before moisturiser.',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1556228578-626c55ccb4a4?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['balancing-scalp-elixir', 'glow-facial-ritual'],
  },
  {
    id: 'nourishing-curl-cream',
    category: 'Hair Care',
    name: 'Nourishing Curl Cream',
    tagline: 'Define, hydrate, and celebrate your curls',
    price: 35,
    badge: null,
    rating: 4,
    reviewCount: 89,
    description:
      'Formulated for waves, curls, and coils, this rich but non-sticky cream uses shea butter, aloe vera, and flaxseed extract to define natural patterns, eliminate frizz, and deliver lasting hydration throughout the day.',
    benefits: [
      'Defines curl pattern without crunch',
      'Humidity-resistant for up to 48 hours',
      'Safe for chemically treated or coloured curls',
      'Fragrance: natural orange blossom',
    ],
    howToUse:
      'Work a generous amount through wet or damp hair section by section. Scrunch upward to encourage curl formation. Diffuse or air-dry. Scrunch out the cast once dry.',
    images: [
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['botanical-repair-serum', 'balancing-scalp-elixir'],
  },
  {
    id: 'signature-colour-cut',
    category: 'Service',
    name: 'Signature Colour & Cut',
    tagline: 'Our most-loved full-service transformation',
    price: 120,
    priceDisplay: 'From £120',
    badge: 'Popular',
    rating: 5,
    reviewCount: 341,
    description:
      'Begin with an in-depth consultation where we understand your goals, lifestyle, and hair history. Your stylist then creates a bespoke colour formula and precision cut — finished with a blowout and styling masterclass so you can recreate the look at home.',
    benefits: [
      'Full colour + cut + blowout included',
      'Bespoke formula mixing — no box dye',
      'Complimentary aftercare product sample pack',
      'Includes root-to-tip treatment mask',
    ],
    howToUse:
      'Book via our contact page. Appointments typically last 2.5–3.5 hours. Please arrive with clean, product-free hair.',
    images: [
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['glow-facial-ritual', 'botanical-repair-serum'],
  },
  {
    id: 'glow-facial-ritual',
    category: 'Service',
    name: 'Glow Facial Ritual',
    tagline: '60 minutes of pure skin transformation',
    price: 90,
    priceDisplay: 'From £90',
    badge: null,
    rating: 5,
    reviewCount: 178,
    description:
      'A holistic 60-minute treatment combining deep enzymatic cleansing, a customised botanical mask selected for your skin concern, and a signature lymphatic-drainage facial massage that sculpts and depuffs for an immediate lit-from-within glow.',
    benefits: [
      'Visibly clearer, more luminous skin in one session',
      'Personalised to your skin type and concern',
      'Includes gua sha neck and décolletage massage',
      'All products used are certified clean beauty',
    ],
    howToUse:
      'Book via our contact page. Arrive make-up free if possible. Avoid exfoliating acids for 48 hours beforehand.',
    images: [
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['radiance-face-oil', 'signature-colour-cut'],
  },
  {
    id: 'velvet-hair-mask',
    category: 'Hair Care',
    name: 'Velvet Intensive Hair Mask',
    tagline: 'Weekly deep-conditioning ritual',
    price: 46,
    badge: null,
    rating: 5,
    reviewCount: 97,
    description:
      'A rich, melt-in weekly treatment packed with fermented rice water, avocado oil, and ceramide complex. One 20-minute session visibly smooths the hair cuticle, adds mirror-like shine, and reduces breakage by 85%.',
    benefits: [
      'Clinically proven 85% breakage reduction',
      'No silicones — real, lasting repair',
      'Works on all hair textures and porosities',
      'Biodegradable, recyclable packaging',
    ],
    howToUse:
      'After shampooing, apply generously from mid-lengths to ends. Leave on for 15–20 minutes under a warm towel. Rinse thoroughly with cool water to seal the cuticle.',
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['botanical-repair-serum', 'nourishing-curl-cream'],
  },
  {
    id: 'clarifying-detox-scrub',
    category: 'Scalp Care',
    name: 'Clarifying Detox Scrub',
    tagline: 'Monthly reset for build-up-free hair',
    price: 34,
    badge: null,
    rating: 4,
    reviewCount: 53,
    description:
      'A gentle weekly scalp scrub using bamboo micro-exfoliants and kaolin clay to physically lift product build-up and dead skin cells, while volcanic mineral water and zinc PCA calm and rebalance the scalp environment.',
    benefits: [
      'Removes build-up without stripping natural oils',
      'Micro-exfoliant grade: safe for sensitive scalps',
      'Stimulates microcirculation for improved growth',
      'Pleasant mint-citrus sensory experience',
    ],
    howToUse:
      'Wet hair and scalp. Apply a 50p-sized amount directly to scalp. Massage in circular motions for 3–4 minutes. Rinse thoroughly. Follow with your usual shampoo.',
    images: [
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=700&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=700&auto=format&fit=crop&q=80',
    ],
    related: ['balancing-scalp-elixir', 'botanical-repair-serum'],
  },
]

export const getFeaturedProducts = () => PRODUCTS.slice(0, 6)
export const getProductById = (id) => PRODUCTS.find((p) => p.id === id)
export const getRelatedProducts = (ids) => PRODUCTS.filter((p) => ids.includes(p.id))
