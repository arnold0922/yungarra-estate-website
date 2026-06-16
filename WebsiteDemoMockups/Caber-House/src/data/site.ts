/**
 * Information Architecture
 * Legacy → Modern mapping:
 * / (home) → / — hero, about, accommodation preview, gallery, experiences, booking CTA
 * /rooms → /rooms — room details, amenities, booking steps & conditions
 * /location → /location — address, map, regional highlights
 * /art-1 → /arts — arts & crafts by Sheryl
 * /bush-walks → /bush-walks — nature walks from Caber House
 * /star-gazing → /star-gazing — telescope and night sky
 * Contact (footer) → /contact
 */

export const site = {
  name: 'Caber House',
  tagline: 'Bed & Breakfast Mount Barker',
  description:
    'Architect-designed pole house B&B with Stirling Range views. Two private guest rooms, 3km from Mount Barker in Western Australia\'s Great Southern.',
  phone: '0417981741',
  phoneDisplay: '0417 981 741',
  email: 'caberhouse@icloud.com',
  owner: 'Sheryl Dwyer',
  address: {
    street: '36 Ophir Road',
    suburb: 'Mount Barker',
    state: 'Western Australia',
    postcode: '6324',
    full: '36 Ophir Road, Mount Barker, Western Australia 6324',
  },
  registration: 'STRA 632478EV6YK7',
  url: 'https://www.caberhouse.com.au',
  legacyUrl: 'https://www.caberhouse.com.au/',
} as const;

export const navMain = [
  { label: 'Home', href: '/' },
  { label: 'Guest Rooms', href: '/rooms' },
  { label: 'Location', href: '/location' },
  {
    label: 'Things to do …',
    href: '/things-to-do',
    children: [
      { label: 'Nature walks', href: '/bush-walks' },
      { label: 'Arts & crafts', href: '/arts' },
      { label: 'Star gazing', href: '/star-gazing' },
    ],
  },
  { label: 'Contact', href: '/contact' },
] as const;

/** Flat links for footer and simple lists */
export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Guest Rooms', href: '/rooms' },
  { label: 'Location', href: '/location' },
  { label: 'Things to do', href: '/things-to-do' },
  { label: 'Nature walks', href: '/bush-walks' },
  { label: 'Arts & crafts', href: '/arts' },
  { label: 'Star gazing', href: '/star-gazing' },
  { label: 'Contact', href: '/contact' },
] as const;

export const socialLinks = {
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=36+Ophir+Road+Mount+Barker+Western+Australia+6324',
  visitorCentre: 'https://mountbarkerwa.com.au/',
} as const;

export const hero = {
  eyebrow: 'Mount Barker · Great Southern WA',
  headline: 'A unique architect-designed pole house with the WOW factor',
  subheadline:
    'Enjoy views across the town to the Stirling Range from this peaceful, tranquil location only 3km from the centre of Mount Barker.',
  image: '/images/hero.jpg',
  imageAlt: 'Mountain sunrise view from Caber House near Mount Barker',
} as const;

export const about = {
  title: 'Welcome to Caber House',
  paragraphs: [
    'Caber House is a unique architect designed pole house with amazing angles and architectural features. It definitely has the WOW factor! Enjoy views across the town to the Stirling Range from this peaceful & tranquil location only 3km from the centre of Mount Barker.',
    'Enjoy bush walks, wineries, local history, bird watching, star gazing, cycling or simply enjoy staying at Caber House.',
    'Each of the 2 large, well appointed guest rooms, where you can stay for a single night or more, has its own private bathroom and balcony. Guests love to linger and invariably wish they were staying longer.',
  ],
  image: '/images/house.jpg',
  imageAlt: 'Caber House architect-designed pole house in Mount Barker',
} as const;

export const accommodation = {
  title: 'Accommodation',
  intro:
    'Choose between the TWIN room with twin king single beds and the QUEEN room which has a queen bed. Each room accommodates a maximum of 2 people. The tariff includes breakfast provisions.',
  rooms: [
    {
      id: 'queen',
      name: 'Queen Room',
      beds: 'Queen bed',
      maxGuests: 2,
      image: '/images/room-queen.jpg',
      imageAlt: 'Queen guest room with warm ochre walls and queen bed at Caber House',
      highlights: ['Private ensuite bathroom', 'Private balcony', 'Underfloor heating'],
      cta: { label: 'Book Now', action: 'book' as const },
    },
    {
      id: 'twin',
      name: 'Twin Room',
      beds: 'Twin king single beds',
      maxGuests: 2,
      image: '/images/twin-room.jpg',
      imageAlt: 'Twin guest room with plum walls and king single beds at Caber House',
      highlights: ['Private ensuite bathroom', 'Private balcony', 'Underfloor heating'],
      cta: { label: 'Enquire About This Room', action: 'enquire' as const },
    },
  ],
} as const;

export const experiences = [
  { label: 'Bush Walks', icon: 'trail' },
  { label: 'Wineries', icon: 'wine' },
  { label: 'Bird Watching', icon: 'bird' },
  { label: 'Star Gazing', icon: 'star' },
  { label: 'Cycling', icon: 'bike' },
  { label: 'Wildflowers', icon: 'flower' },
] as const;

export const galleryPhotos = [
  { src: '/images/hero.jpg', alt: 'Stirling Range views from Caber House', caption: 'Mountain sunrise' },
  { src: '/images/house.jpg', alt: 'Caber House exterior at dusk', caption: 'Architect-designed pole house' },
  { src: '/images/twin-room.jpg', alt: 'Twin guest room interior', caption: 'Twin room' },
  { src: '/images/room-queen.jpg', alt: 'Queen guest room interior', caption: 'Queen room' },
  { src: '/images/gallery-3.jpg', alt: 'Private deck at Caber House', caption: 'Private decks & balconies' },
] as const;

export const roomAmenities = [
  'Spacious rooms with private ensuite bathrooms and private decks',
  'Wall-mounted swivel TV, DVD player and sound system with a large range of DVDs',
  'Underfloor heating for winter; overhead fans for warm evenings',
  'Quality toiletries, hairdryers and shower caps provided',
  'Guest kitchenette with fridge, microwave, kettle and toaster',
  'Tea and coffee available anytime; breakfast goodies in the kitchenette',
  'Tariff includes breakfast provisions, bed linen and towels',
] as const;

export const booking = {
  title: 'How to Book',
  steps: [
    'Decide which room you would like.',
    'Check availability by calling Sheryl on 0417 981 741 or email caberhouse@icloud.com.',
    'Pay 50% deposit with your Visa or Mastercard, or do a direct deposit via your bank account.',
    'Sheryl will email you to confirm the details of your booking.',
  ],
  conditions: {
    deposit: 'Booking deposit 50%. Balance on arrival.',
    checkIn: 'After 3pm.',
    checkOut: '10am or later by arrangement.',
    cancellation:
      'In the event you have to cancel please notify us as soon as possible. Cancel more than 1 week before due date and receive a full deposit refund.',
  },
  paymentMethods: ['Visa', 'Mastercard', 'Bank transfer'],
} as const;

export const location = {
  title: 'Where are we?',
  intro:
    'Caber House is 3km from the centre of Mount Barker and is ideally situated approx. 50 km from both the City of Albany and the picturesque coastal town of Denmark.',
  paragraphs: [
    'It is the perfect place to base yourself and explore the Porongurup Range and its popular Granite Skywalk which is 20 km away. The rugged Stirling Range is 50 km to the north and is a prominent feature when looking out from Caber House.',
    'Caber House is 200km from the tall timber country around Manjimup and Pemberton.',
    'Enjoy bush walks and wildflowers in season (August to November) from Caber House. Mount Barker, Porongurup & Frankland wine regions have numerous premium wineries for you to enjoy.',
    'The town is serviced by TransWA which has a daily bus service from Perth, a journey of 360 km. The Albany Airport is a 20 minute drive from Mount Barker.',
  ],
  highlights: [
    { label: 'Porongurup Range', distance: '20 km' },
    { label: 'Stirling Range', distance: '50 km north' },
    { label: 'Albany', distance: '50 km' },
    { label: 'Denmark', distance: '50 km' },
    { label: 'Albany Airport', distance: '20 min drive' },
    { label: 'Perth (TransWA bus)', distance: '360 km' },
  ],
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.8!2d117.65045!3d-34.64771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM4JzUxLjgiUyAxMTfCsDM5JzAxLjYiRQ!5e0!3m2!1sen!2sau!4v1',
} as const;

export const arts = {
  title: 'Arts & crafts',
  intro:
    'Sheryl Dwyer creates beautiful arts and crafts inspired by the Great Southern landscape. Caber House is the perfect base for exploring Albany, Denmark and the Porongurup & Stirling Ranges.',
  note: 'Ask Sheryl about locally made pieces during your stay.',
} as const;

export const artsGallery = [
  { src: '/images/arts/arts-slide-1.jpg', alt: 'Sunset tracks railway photograph', caption: 'Sunset tracks 1.' },
  { src: '/images/arts/arts-slide-2.jpg', alt: 'SOMA in the park at sunset', caption: 'SOMA in the park at sunset.' },
  {
    src: '/images/arts/arts-slide-3.jpg',
    alt: 'Sunset ride at St Werburgh Road',
    caption: "Sunset ride, St Werburgh's Road.",
  },
  {
    src: '/images/arts/arts-slide-4.jpg',
    alt: 'Rain approaching on Woogenelup Road',
    caption: 'Rain approaching. Woogenelup Rd.',
  },
  { src: '/images/arts/arts-slide-5.jpg', alt: 'Landscape photograph 2016-09 F00', caption: '2016-09 F00' },
  {
    src: '/images/arts/arts-slide-6.jpg',
    alt: 'Morning mountain landscape photograph',
    caption: 'Morning Mountain 2.',
  },
  {
    src: '/images/arts/arts-slide-7.jpg',
    alt: 'Morning mountain landscape photograph',
    caption: 'Morning Mountain 2.',
  },
] as const;

export const natureWalks = {
  title: 'Nature walks',
  intro: 'Some very pleasant walks can be undertaken directly from Caber House:',
  image: '/images/sunset-landscape.png',
  imageAlt: 'Sunset over the countryside near Mount Barker',
  nearby: [
    {
      title: 'Mondurup Reserve',
      body: 'Just 800m away and home to one of the richest collections of native orchids in the State, with 41 species identified. You can walk through the reserve to the Mt Barker townsite.',
    },
    {
      title: 'Mt Barker Lookout',
      body: 'A 5km return walk combining panoramic views over our beautiful countryside with wildflowers and native animals & birds.',
    },
  ],
  further: [
    {
      title: 'Porongurup Range',
      body: '25km east of Mt Barker — a fascinating place for picnicking and bush rambles, with 750 native plant species in an area of just 2600 hectares.',
    },
    {
      title: 'Stirling Range National Park',
      body: '30km beyond the Porongurups — experience the majesty of the only major mountain range within the southern half of Western Australia.',
    },
  ],
} as const;

export const starGazing = {
  title: 'Star gazing',
  intro:
    'Although we experience a lot of cloudy nights, our clear nights are amazingly so, with negligible light pollution.',
  detail:
    'Guests are welcome to explore the southern night sky using our Skywatcher 102/500 refractor telescope.',
  galaxyImage: '/images/galaxy-night.jpg',
  galaxyAlt: 'Spiral galaxy in the southern night sky',
  telescopeImage: '/images/star-telescope.jpg',
  telescopeAlt: 'Skywatcher 102/500 refractor telescope at Caber House',
} as const;

export const trustSignals = [
  { label: 'Architect Designed' },
  { label: 'Stirling Range Views' },
  { label: 'Private Bathrooms' },
  { label: 'Breakfast Included' },
  { label: 'Disabled Access' },
] as const;

export const contact = {
  title: 'Contact & Enquiries',
  intro:
    'Ready to book your stay or have a question about availability? Sheryl would love to hear from you.',
} as const;
