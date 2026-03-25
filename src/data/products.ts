export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  isSale: boolean;
  category: 'trainer' | 'academy';
  description: string;
  features: string[];
  images: ProductImage[];
  thumbnail: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'oneswing-trainer',
    slug: 'oneswing-trainer',
    name: 'OneSwing Trainer',
    tagline: 'The Best Golf Swing Trainer on the Market',
    price: 299.99,
    originalPrice: 499.99,
    isSale: true,
    category: 'trainer',
    description:
      'The OneSwing Trainer is the only product you need to improve your golf game. No head, body, or club attachments required. Simply mount it to your wall, grab a 7-iron, and start building proper muscle memory. The patented rail system guides your hands through the perfect swing path every single time — preventing bad habits before they form and reinforcing the mechanics that touring professionals use.',
    features: [
      'Patented rail-guided swing path system',
      'Wall-mounted — no floor space required',
      'Works with any standard 7-iron',
      'No attachments or wearables needed',
      'Builds real muscle memory in 5 minutes a day',
      'Suitable for all skill levels',
    ],
    images: [
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-1-768x768.jpg', alt: 'OneSwing Trainer front view' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-2-768x768.jpg', alt: 'OneSwing Trainer side view' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-3-768x768.jpg', alt: 'OneSwing Trainer detail' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-77-768x768.jpg', alt: 'OneSwing Trainer angle' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-78-768x768.jpg', alt: 'OneSwing Trainer mounted' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg', alt: 'OneSwing Trainer in use' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-85-768x768.jpg', alt: 'OneSwing Trainer close-up' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-89-768x768.jpg', alt: 'OneSwing Trainer rail detail' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-93-768x768.jpg', alt: 'OneSwing Trainer setup' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-95-768x768.jpg', alt: 'OneSwing Trainer demonstration' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-96-768x768.jpg', alt: 'OneSwing Trainer profile' },
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-97-768x768.jpg', alt: 'OneSwing Trainer complete view' },
    ],
    thumbnail: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-1-768x768.jpg',
  },
  {
    id: 'one-swing-academy',
    slug: 'one-swing-academy',
    name: 'One Swing Academy',
    tagline: '6-Week Guided Training Program',
    price: 599.0,
    isSale: false,
    category: 'academy',
    description:
      'A comprehensive 6-week training program designed to transform your swing from the ground up. Includes video lessons, drills, progress tracking, and 1-on-1 coaching sessions with certified OneSwing instructors. Perfect for golfers who want structured guidance alongside their OneSwing Trainer.',
    features: [
      '6-week structured curriculum',
      'Video lessons and drills',
      'Weekly 1-on-1 coaching sessions',
      'Progress tracking and feedback',
      'Access to private community',
      'Certificate of completion',
    ],
    images: [
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg', alt: 'One Swing Academy' },
    ],
    thumbnail: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-80-768x768.jpg',
  },
  {
    id: 'one-swing-hs-college-academy',
    slug: 'one-swing-hs-college-academy',
    name: 'One Swing HS/College Academy',
    tagline: 'Competition-Ready Training for Student Athletes',
    price: 799.0,
    isSale: false,
    category: 'academy',
    description:
      'An elite training program built for high school and college golfers preparing for competitive play. Covers advanced swing mechanics, course management, mental game strategy, and recruitment-ready performance metrics. Includes everything in the standard Academy plus competition-specific modules and extended coaching.',
    features: [
      'Everything in One Swing Academy',
      'Competition preparation modules',
      'Course management strategy',
      'Mental game and pressure training',
      'College recruitment guidance',
      'Extended coaching sessions',
    ],
    images: [
      { src: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-85-768x768.jpg', alt: 'One Swing HS/College Academy' },
    ],
    thumbnail: 'https://one-swing.com/wp-content/uploads/2023/12/KOLF-ProductShoot-85-768x768.jpg',
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
