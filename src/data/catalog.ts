export type CategoryId = 'all' | 'treats' | 'toys' | 'personalised' | 'accessories';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  variants?: string[];
  personalizable?: boolean;
  personalisationFee?: number;
  ecoNote: string;
  inStock: boolean;
  stock: number;
}

export interface CategoryInfo {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  subtitle: string;
  itemCount: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'treats',
    title: 'Natural Treats & Chews',
    subtitle: '100% natural, grain-free buffalo horns, yak chews & air-dried bites.',
    itemCount: '45+ Finds',
    image: './images/cat-treats.jpg',
  },
  {
    id: 'toys',
    title: 'Eco & Enrichment Toys',
    subtitle: 'Sustainable jute, hemp & recycled plush built for happy play.',
    itemCount: '38+ Finds',
    image: './images/cat-toys.jpg',
  },
  {
    id: 'personalised',
    title: 'Personalised Dogs & Hoomans',
    subtitle: 'Custom embroidered bandanas, coats & matching hooman hoodies.',
    itemCount: '60+ Finds',
    image: './images/cat-personalised.jpg',
  },
  {
    id: 'accessories',
    title: 'Coats, Gifts & Accessories',
    subtitle: 'Heavy-duty waterproof coats, walking gear & Alex Clark giftware.',
    itemCount: '120+ Finds',
    image: './images/cat-accessories.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'dog-coat-heavy-duty',
    name: 'Heavy-Duty Waterproof & Windproof Dog Coat',
    category: 'accessories',
    categoryLabel: 'Coats & Walking',
    price: 14.99,
    badge: 'Bestseller',
    image: './images/cat-accessories.jpg',
    shortDesc: 'Weatherproof outer shell with warm fleece lining in 2 classic colours.',
    fullDesc:
      'Designed for brisk British coastal walks, this heavy-duty dog coat is windproof, rainproof, and lined for warmth without restricting movement. Available in Olive & Charcoal across multiple sizes.',
    variants: ['Small (Olive)', 'Medium (Olive)', 'Large (Olive)', 'Medium (Charcoal)', 'Large (Charcoal)'],
    personalizable: true,
    personalisationFee: 8.5,
    ecoNote: 'Dispatched in 100% recyclable & compostable mailers.',
    inStock: true,
    stock: 18,
  },
  {
    id: 'chris-christmas-eco-toy',
    name: 'Chris Christmas Eco Dog Toy',
    category: 'toys',
    categoryLabel: 'Eco Toys',
    price: 8.85,
    badge: 'Seasonal Eco',
    image: './images/cat-toys.jpg',
    shortDesc: 'Festive, durable eco-friendly plush & natural fibre dog toy.',
    fullDesc:
      'Crafted from sustainable natural fibres and recycled fill for festive fetch and cuddle sessions without single-use plastics.',
    variants: ['Standard'],
    ecoNote: 'Plastic-free eco stitching & compostable packaging.',
    inStock: true,
    stock: 24,
  },
  {
    id: 'you-pudding-eco-toy',
    name: 'You Pudding Eco Dog Toy',
    category: 'toys',
    categoryLabel: 'Eco Toys',
    price: 8.5,
    badge: 'Eco Pick',
    image: './images/cat-toys.jpg',
    shortDesc: 'Cheeky Christmas pudding eco toy made for gentle & medium chewers.',
    fullDesc:
      'A charming, earth-conscious holiday toy that brings seasonal cheer to your pup’s toy basket using sustainably sourced fabrics.',
    variants: ['Standard'],
    ecoNote: 'Biodegradable paper swing tag & zero-plastic wrap.',
    inStock: true,
    stock: 15,
  },
  {
    id: 'natural-buffalo-horn',
    name: '100% Natural Buffalo Horn Chew',
    category: 'treats',
    categoryLabel: 'Natural Treats',
    price: 6.5,
    badge: '100% Natural',
    image: './images/cat-treats.jpg',
    shortDesc: 'Long-lasting, single-ingredient dental chew rich in natural keratin.',
    fullDesc:
      'Ethically sourced, chemical-free buffalo horn that satisfies natural chewing instincts while helping keep teeth clean and gums healthy.',
    variants: ['Medium (120–180g)', 'Large (200g+)'],
    ecoNote: 'Unbleached, preservative-free & packed in kraft paper.',
    inStock: true,
    stock: 32,
  },
  {
    id: 'personalised-dog-bandana',
    name: 'Personalised Embroidered Organic Dog Bandana',
    category: 'personalised',
    categoryLabel: 'Personalised',
    price: 12.0,
    badge: 'Custom Made',
    image: './images/cat-personalised.jpg',
    shortDesc: 'Soft organic cotton bandana custom-embroidered with your dog’s name.',
    fullDesc:
      'Handmade to order in Faversham. Slip-on collar style so it stays neatly in place on muddy woodland walks. Custom orders ship within 3–7 days.',
    variants: ['Small / Puppy', 'Medium', 'Large'],
    personalizable: true,
    personalisationFee: 8.5,
    ecoNote: 'Organic cotton with biodegradable thread & compostable mailer.',
    inStock: true,
    stock: 14,
  },
  {
    id: 'hooman-dog-matching-hoodie',
    name: 'Matching Hooman & Dog Forest Sweatshirt Set',
    category: 'personalised',
    categoryLabel: 'Personalised',
    price: 28.0,
    compareAtPrice: 34.0,
    badge: 'Save £6',
    image: './images/cat-personalised.jpg',
    shortDesc: 'Cosy matching organic-blend sweatshirt for dog walks & coffee runs.',
    fullDesc:
      'Celebrate the bond between hooman and hound. Add custom chest or collar embroidery with your pup’s name (up to 12 characters).',
    variants: ['S / M', 'M / L', 'L / XL'],
    personalizable: true,
    personalisationFee: 8.5,
    ecoNote: 'Printed & embroidered locally to order with zero overstock.',
    inStock: true,
    stock: 9,
  },
  {
    id: 'alex-clark-country-dogs-bag',
    name: 'Country Dogs Reusable Shopping Bag by Alex Clark',
    category: 'accessories',
    categoryLabel: 'Gifts & Home',
    price: 9.5,
    image: './images/cat-accessories.jpg',
    shortDesc: 'Illustrated reusable tote featuring charming British countryside dogs.',
    fullDesc:
      'Ditch single-use carrier bags with this sturdy, wipe-clean reusable shopping bag illustrated by beloved British artist Alex Clark.',
    variants: ['Standard Tote'],
    ecoNote: 'Reusable everyday carry replacing hundreds of plastic bags.',
    inStock: true,
    stock: 20,
  },
  {
    id: 'alex-clark-christmas-mug',
    name: 'Bone China Christmas Dog Mug by Alex Clark',
    category: 'accessories',
    categoryLabel: 'Gifts & Home',
    price: 10.2,
    image: './images/cat-accessories.jpg',
    shortDesc: 'Fine bone china mug adorned with festive illustrated pups.',
    fullDesc:
      'A thoughtful gift for dog lovers—ideal for post-walk tea and hot chocolate. Dishwasher safe and packed in plastic-free protective paper.',
    variants: ['Single Mug'],
    ecoNote: 'Plastic-free kraft honeycomb wrapping.',
    inStock: true,
    stock: 11,
  },
  {
    id: 'natural-yak-milk-chew',
    name: 'Himalayan Yak Milk & Honey Chew Bar',
    category: 'treats',
    categoryLabel: 'Natural Treats',
    price: 7.25,
    badge: 'High Protein',
    image: './images/cat-treats.jpg',
    shortDesc: 'Hard-wearing, low-odour vegetarian cheese chew for dogs.',
    fullDesc:
      'Made from 100% natural yak and cow milk with a touch of lime juice. Grain-free, gluten-free, and keeps dogs happily occupied for hours.',
    variants: ['Medium (70g)', 'Large (140g)'],
    ecoNote: 'Zero artificial preservatives, wrapped in recyclable kraft.',
    inStock: true,
    stock: 4,
  },
  {
    id: 'alex-clark-tea-towel',
    name: 'Delightful Dogs 100% Cotton Tea Towel by Alex Clark',
    category: 'accessories',
    categoryLabel: 'Gifts & Home',
    price: 7.0,
    image: './images/cat-accessories.jpg',
    shortDesc: '100% cotton kitchen tea towel with joyful illustrated dogs.',
    fullDesc:
      'Soft, absorbent, and full of character—a lovely stocking filler or housewarming gift for fellow dog owners.',
    variants: ['Standard (50x70cm)'],
    ecoNote: '100% natural cotton fabric.',
    inStock: true,
    stock: 16,
  },
  {
    id: 'hemp-braid-tug-toy',
    name: 'Braided Hemp & Organic Cotton Tug Ring',
    category: 'toys',
    categoryLabel: 'Eco Toys',
    price: 9.25,
    image: './images/cat-toys.jpg',
    shortDesc: 'Tough, tooth-flossing natural hemp rope ring for interactive play.',
    fullDesc:
      'Woven from sustainably grown hemp and unbleached cotton. Naturally antibacterial and gentle on gums during tug-of-war.',
    variants: ['Medium Ring', 'Large Ring'],
    ecoNote: '100% biodegradable plant fibres.',
    inStock: true,
    stock: 19,
  },
  {
    id: 'alex-clark-sliding-tin',
    name: 'Christmas Sliding Dog Tin (Small) by Alex Clark',
    category: 'accessories',
    categoryLabel: 'Gifts & Home',
    price: 2.8,
    image: './images/cat-accessories.jpg',
    shortDesc: 'Pocket-sized reusable tin—great for training treats or lip balm.',
    fullDesc:
      'A charming pocket tin illustrated with festive dogs, handy for keeping a few natural training rewards in your coat pocket on walks.',
    variants: ['Small Tin'],
    ecoNote: 'Reusable tinplate.',
    inStock: true,
    stock: 28,
  },
];

export interface Review {
  id: string;
  author: string;
  location: string;
  dogName: string;
  rating: number;
  text: string;
  product: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Sarah M.',
    location: 'Faversham, Kent',
    dogName: 'Barnaby (Golden Retriever)',
    rating: 5,
    text: 'Collected our waterproof coat and buffalo horn in Faversham the same afternoon. Brilliant quality, zero plastic packaging, and Barnaby loves his new chew!',
    product: 'Heavy-Duty Waterproof Dog Coat',
  },
  {
    id: 'r2',
    author: 'James & Ellie',
    location: 'Canterbury',
    dogName: 'Milo (Cockapoo)',
    rating: 5,
    text: 'Ordered the embroidered bandana and matching sweatshirt as a birthday gift. The stitching is super neat and it arrived via Royal Mail 48h right on time.',
    product: 'Personalised Embroidered Bandana',
  },
  {
    id: 'r3',
    author: 'Claire T.',
    location: 'Whitstable',
    dogName: 'Poppy (Labrador)',
    rating: 5,
    text: 'So refreshing to find an independent UK dog shop that genuinely uses compostable bags and labels. The Alex Clark mugs and eco toys made lovely Christmas gifts.',
    product: 'Chris Christmas Eco Dog Toy',
  },
];

export const STORE_INFO = {
  name: 'Pawsitive Finds',
  address: '3 Standard Square, Faversham, Kent ME13 7BZ',
  phoneDisplay: '07775 688598',
  phoneHref: 'tel:07775688598',
  whatsappHref: 'https://wa.me/4407775688598',
  email: 'Info@pawsitivefinds.co.uk',
  freeShippingThreshold: 35,
  shippingFee: 3.95,
  hours: [
    { days: 'Monday – Friday', time: '09:00 – 17:00' },
    { days: 'Saturday – Sunday', time: 'By Appointment (Click & Collect)' },
  ],
  postageNotes: [
    'Royal Mail 48h Tracked dispatched within 1–2 working days.',
    'Custom & personalised orders crafted and dispatched in 3–7 days.',
    'Click & Collect available 7 days a week in Faversham — save on postage!',
    'Christmas Postage: Custom diary closes 4th Dec (re-opens 4th Jan). Last guaranteed Christmas postage 14th Dec; Click & Collect open until 6pm Christmas Eve.',
  ],
};
