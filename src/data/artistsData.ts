export interface Venue {
  id: string;
  name: string;
  image: string;
  galleryImages: string[];
  price: number;
  baseMembers: number;
  extraPersonCharge: number;
  decorationFee: number;
  screenSize: string;
  refundPolicy: string;
  slots: string[];
  features: string[];
}

export const venuesData: Venue[] = [
  {
    id: '399e2ade-5d6d-4535-81a6-93ae43a637a5',
    name: 'Aura',
    image:
      'https://i.pinimg.com/736x/45/2b/2b/452b2b111232aeda7c370bdca00f369b.jpg',
    galleryImages: [
      'https://i.pinimg.com/736x/45/2b/2b/452b2b111232aeda7c370bdca00f369b.jpg',
      'https://i.pinimg.com/736x/19/a2/e8/19a2e8d8942c66826ca3e7f80a76786a.jpg',
      'https://i.pinimg.com/736x/81/85/6d/81856dd1a186704510d43f1687e65252.jpg',
      'https://i.pinimg.com/736x/8c/e4/03/8ce403ea2da282168a08f6810ce0e569.jpg',
    ],
    price: 1899,
    baseMembers: 12,
    extraPersonCharge: 249,
    decorationFee: 400,
    screenSize: '120" screen with Dolby sound',
    refundPolicy: 'Refund if canceled 72 hours in advance',
    slots: [
      '9:30am - 12:30pm',
      '1:00pm - 4:00pm',
      '4:30pm - 6:00pm',
      '6:30pm - 9:30pm',
      '10:00pm - 1:00am',
    ],
    features: [
      '250/- per extra person, Maximum 12',
      'Premium sound system',
      'Comfortable seating',
      'Climate control',
      'Ambient lighting',
      'Refreshment service',
    ],
  },
  {
    id: '771c4da3-851e-431c-a490-8bb6bf93aa77',
    name: 'Couple',
    image:
      'https://i.pinimg.com/736x/dc/f6/7d/dcf67ddf5fff0f4a9ceb740ef9eca821.jpg',
    galleryImages: [
      'https://i.pinimg.com/736x/dc/f6/7d/dcf67ddf5fff0f4a9ceb740ef9eca821.jpg',
      'https://i.pinimg.com/736x/7a/0c/77/7a0c779f4dd0702bd966c04efe96f1c6.jpg',
      'https://i.pinimg.com/736x/06/cf/22/06cf22d35757e050801cb269fff41d4c.jpg',
      'https://i.pinimg.com/736x/b8/99/ef/b899ef3e808127e6c3d06e33afc80d89.jpg',
    ],
    price: 1099,
    baseMembers: 2,
    extraPersonCharge: 249,
    decorationFee: 400,
    screenSize: '120" screen with Dolby sound',
    refundPolicy: 'Refund if canceled 72 hours in advance',
    slots: [
      '9:00am - 12:00pm',
      '12:30pm - 3:30pm',
      '4:00pm - 5:30pm',
      '6:00pm - 9:00pm',
      '9:30pm - 12:30am',
    ],
    features: [
      'For 2 people',
      'Decoration fee: ₹400',
      'Premium acoustics',
      'Mood lighting',
      'Private atmosphere',
      'Refreshment service',
    ],
  },
  {
    id: '18c00f9e-21d0-4d77-ad5a-d831aa4ede07',
    name: 'Lunar',
    image:
      'https://i.pinimg.com/736x/08/66/af/0866afbc55b8059c2e3cf603c71d6536.jpg',
    galleryImages: [
      'https://i.pinimg.com/736x/08/66/af/0866afbc55b8059c2e3cf603c71d6536.jpg',
      'https://i.pinimg.com/736x/87/d7/da/87d7da4564a678b578f1e4e5028a35d3.jpg',
      'https://i.pinimg.com/736x/64/fe/e4/64fee4669bfd996a97cf1eb4a3b1d2bf.jpg',
      'https://i.pinimg.com/736x/0c/81/2d/0c812d12504539ca2474edc2cd302711.jpg',
    ],
    price: 1399,
    baseMembers: 8,
    extraPersonCharge: 249,
    decorationFee: 400,
    screenSize: '133" screen with Dolby sound',
    refundPolicy: 'Refund if canceled 72 hours in advance',
    slots: [
      '9:30am - 12:30pm',
      '1:00pm - 4:00pm',
      '4:30pm - 6:00pm',
      '6:30pm - 9:30pm',
      '10:00pm - 1:00am',
    ],
    features: [
      '250/- per extra person, Maximum 8',
      'Spacious layout',
      'Premium sound',
      'Ambient lighting',
      'Lounge area',
      'Refreshment service',
    ],
  },
  {
    id: 'fdb9e954-7810-4ab5-9b7d-1483ec53669a',
    name: 'Minimax',
    image:
      'https://i.pinimg.com/736x/9b/c1/c9/9bc1c92109bc5240628d27f2c485a425.jpg',
    galleryImages: [
      'https://i.pinimg.com/736x/9b/c1/c9/9bc1c92109bc5240628d27f2c485a425.jpg',
      'https://i.pinimg.com/736x/cd/63/de/cd63deb757b828013585baeecbc52d1e.jpg',
      'https://i.pinimg.com/736x/2e/2a/de/2e2ade9570a28469430898524397f55f.jpg',
      'https://i.pinimg.com/736x/86/11/92/861192a80dcf65d42f45ebfca29fc66d.jpg',
    ],
    price: 2499,
    baseMembers: 20,
    extraPersonCharge: 249,
    decorationFee: 400,
    screenSize: '175" screen with Dolby sound',
    refundPolicy: 'Refund if canceled 72 hours in advance',
    slots: [
      '10:00am - 1:00pm',
      '1:30pm - 4:30pm',
      '5:00pm - 6:30pm',
      '7:00pm - 10:00pm',
      '10:30pm - 1:00am',
    ],
    features: [
      '250/- per extra person, Maximum 20',
      'Largest screen size',
      'Premium sound system',
      'Party lighting',
      'Extended seating',
      'Full service options',
    ],
  },
];
