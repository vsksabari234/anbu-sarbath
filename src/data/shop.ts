export type DrinkCategory = 'all' | 'lime' | 'other';
export type GalleryCategory = 'all' | 'drinks' | 'shop' | 'moments';

export interface DrinkItem {
  id: string;
  name: string;
  tamilLabel?: string;
  category: Exclude<DrinkCategory, 'all'>;
  categoryLabel: string;
  description: string;
  priceLabel: string;
  image: string | null;
  imageAlt: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  span?: 'tall' | 'wide' | 'square';
}

export interface ShopInfo {
  name: string;
  tamilName: string;
  storeSignTagline: string;
  addressLine1: string;
  addressLine2: string;
  fullAddress: string;
  city: string;
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
  /**
   * Populate only when a verified public phone/WhatsApp number is provided.
   * Keep empty string / null so no unverified phone number is ever displayed.
   */
  verifiedPhone: string | null;
  whatsappNumber: string | null;
  amenities: string[];
  designerCredit: string;
}

export const SHOP_INFO: ShopInfo = {
  name: 'Anbu Sarbath',
  tamilName: 'அன்பு சர்பத்',
  storeSignTagline: 'A sip of love',
  addressLine1: 'Durugam Road, Kottaimedu',
  addressLine2: 'Kallakurichi, Tamil Nadu – 606202',
  fullAddress: 'Durugam Road, Kottaimedu, Kallakurichi, Tamil Nadu – 606202',
  city: 'Kallakurichi',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Durugam%20Road,%20Kottaimedu,%20Kallakurichi,%20Tamil%20Nadu%20606202&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Anbu+Sarbath+Durugam+Road+Kottaimedu+Kallakurichi+Tamil+Nadu+606202',
  verifiedPhone: null,
  whatsappNumber: null,
  amenities: [
    'Wheelchair-accessible seating',
    'Wheelchair-accessible toilet',
  ],
  designerCredit: 'Designed & Developed by Spidey Webs',
};

export const DRINKS_MENU: DrinkItem[] = [
  {
    id: 'lime-sarbath',
    name: 'Lime Sarbath',
    tamilLabel: 'லெமன் சர்பத்',
    category: 'lime',
    categoryLabel: 'Signature Serve',
    description:
      'Chilled, sparkling lime sarbath topped with a fresh lime slice and poured to refresh warm Kallakurichi afternoons and evenings.',
    priceLabel: 'Ask for Price',
    image: '/src/assets/images/lime_sarbath_sr_1798354720716.jpg',
    imageAlt: 'Tall chilled glass of Anbu Sarbath lime sarbath garnished with a fresh lime slice',
    featured: true,
  },
  {
    id: 'sabja-lime-sarbath',
    name: 'Sabja Lime Sarbath',
    tamilLabel: 'சப்ஜா சர்பத்',
    category: 'lime',
    categoryLabel: 'Cool Classic',
    description:
      'Refreshing lime sarbath served cold with visible basil seeds and a bright slice of lime on the rim for a crisp finish.',
    priceLabel: 'Ask for Price',
    image: '/src/assets/images/sabja_lime_hq_1798355366536.jpg',
    imageAlt: 'Hand holding a chilled glass of lime sarbath with basil seeds and a striped straw',
  },
  {
    id: 'classic-mint-lime',
    name: 'Chilled Lime & Mint Sarbath',
    tamilLabel: 'புதினா சர்பத்',
    category: 'lime',
    categoryLabel: 'Evening Favourite',
    description:
      'A frosty tall glass finished with a slice of lime and hints of mint, prepared fresh at the counter when you drop by.',
    priceLabel: 'Ask for Price',
    image: '/src/assets/images/lime_classic_hq_1798355364022.jpg',
    imageAlt: 'Frosty tall glass of classic lime sarbath with lime slice and mint',
  },
  {
    id: 'orange-refreshment',
    name: 'Orange Refreshment',
    tamilLabel: 'ஆரஞ்சு குளிர்பானம்',
    category: 'other',
    categoryLabel: 'Citrus Duo',
    description:
      'Vibrant amber-orange chilled drinks garnished with fresh citrus and mint—ideal to share across the table with friends or family.',
    priceLabel: 'Ask for Price',
    image: '/src/assets/images/orange_refreshment_hq_1798355366717.jpg',
    imageAlt: 'Two glasses of orange refreshment with crossed straws, orange slices, and mint at Anbu Sarbath',
    featured: true,
  },
  {
    id: 'other-available-drinks',
    name: 'Other Available Drinks',
    tamilLabel: 'இதர குளிர்பானங்கள்',
    category: 'other',
    categoryLabel: 'In-Store Selection',
    description:
      'Stop by our Durugam Road counter to ask about today’s chilled sarbath varieties and flavours.',
    priceLabel: 'Ask for Price',
    image: null,
    imageAlt: 'In-store beverage selection available at Anbu Sarbath Kallakurichi',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero-lime',
    src: '/src/assets/images/lime_sarbath_sr_1798354720716.jpg',
    alt: 'Chilled glass of lime sarbath with fresh lime garnish at evening time in Kallakurichi',
    title: 'Signature Lime Sarbath',
    caption: 'Served chilled with evening lights along Durugam Road.',
    category: 'drinks',
    categoryLabel: 'Drinks',
    span: 'tall',
  },
  {
    id: 'gal-exterior',
    src: '/src/assets/images/shop_exterior_hq_1798355364360.jpg',
    alt: 'Exterior storefront of Anbu Sarbath showing the Tamil signboard அன்பு சர்பத் and guests outside',
    title: 'Our Storefront',
    caption: 'Welcoming visitors outside our Kottaimedu storefront under the sign “அன்பு சர்பத் — A sip of love.”',
    category: 'shop',
    categoryLabel: 'Shop & Spaces',
    span: 'square',
  },
  {
    id: 'gal-orange-duo',
    src: '/src/assets/images/orange_refreshment_hq_1798355366717.jpg',
    alt: 'Pair of orange refreshment glasses garnished with mint leaves and orange slices',
    title: 'Orange Refreshment',
    caption: 'Chilled citrus refreshment served for two.',
    category: 'drinks',
    categoryLabel: 'Drinks',
    span: 'square',
  },
  {
    id: 'gal-interior',
    src: '/src/assets/images/shop_interior_sr_1798354728168.jpg',
    alt: 'Stainless steel drink preparation counter inside Anbu Sarbath with bottles, jars, and warm hanging lighting',
    title: 'Inside the Counter',
    caption: 'Clean steel prep counter beneath a bright woven ceiling and open street view.',
    category: 'shop',
    categoryLabel: 'Shop & Spaces',
    span: 'wide',
  },
  {
    id: 'gal-sabja',
    src: '/src/assets/images/sabja_lime_hq_1798355366536.jpg',
    alt: 'Fresh glass of lime sarbath with basil seeds and lime slice held up near the shop',
    title: 'Sabja Lime Pour',
    caption: 'Crisp, chilled lime sarbath ready to sip on the go.',
    category: 'drinks',
    categoryLabel: 'Drinks',
    span: 'square',
  },
  {
    id: 'gal-happy-child',
    src: '/src/assets/images/happy_moments_hq_1798355362011.jpg',
    alt: 'Smiling child looking happy while enjoying a glass of chilled drink at Anbu Sarbath',
    title: 'A Sip of Happiness',
    caption: 'Little smiles shared over a cool glass at the shop.',
    category: 'moments',
    categoryLabel: 'Moments',
    span: 'square',
  },
  {
    id: 'gal-lime-classic',
    src: '/src/assets/images/lime_classic_hq_1798355364022.jpg',
    alt: 'Close-up of a frosty glass of lime sarbath with condensation and a lime slice',
    title: 'Frosty Lime Glass',
    caption: 'Chilled to the rim with a slice of lime.',
    category: 'drinks',
    categoryLabel: 'Drinks',
    span: 'square',
  },
  {
    id: 'gal-visitors',
    src: '/src/assets/images/shop_visitors_hq_1798355361808.jpg',
    alt: 'Family smiling together inside Anbu Sarbath in Kallakurichi',
    title: 'Community Moments',
    caption: 'Friends and families gathering at Anbu Sarbath.',
    category: 'moments',
    categoryLabel: 'Moments',
    span: 'square',
  },
];

export const HERO_MEDIA = {
  mainImage: '/src/assets/images/lime_sarbath_sr_1798354720716.jpg',
  mainAlt: 'Chilled Anbu Sarbath lime sarbath glass with fresh lime garnish against evening lights in Kallakurichi',
  macroDetail: '/src/assets/images/lime_classic_hq_1798355364022.jpg',
  macroAlt: 'Close-up of chilled lime sarbath condensation and lime slice at Anbu Sarbath',
};

export const ABOUT_MEDIA = {
  exterior: '/src/assets/images/shop_exterior_hq_1798355364360.jpg',
  exteriorAlt: 'Anbu Sarbath storefront exterior with yellow patterned facade and Tamil sign அன்பு சர்பத்',
  interior: '/src/assets/images/shop_interior_sr_1798354728168.jpg',
  interiorAlt: 'Anbu Sarbath interior drink counter and preparation area in Kallakurichi',
};
