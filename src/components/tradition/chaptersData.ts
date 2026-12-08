import { getCloudinaryUrl } from '../../config/cloudinary';

export interface ChapterItem {
  id: string;
  slug: string;
  path: string;
  number: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  image: string;
  themeColor?: string;
}

export interface DestinationItem {
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  slug: string;
  path: string;
}

export const ALL_WARI_DESTINATIONS: DestinationItem[] = [
  {
    number: '00',
    shortTitle: 'Overview',
    title: 'The Timeless Tradition of the Pandharpur Wari',
    subtitle: 'A 700-Year Spiritual Democracy of Faith, Equality and Collective Devotion',
    slug: 'overview',
    path: '/tradition',
  },
  {
    number: '01',
    shortTitle: 'Origins of the Wari',
    title: 'Origins of the Wari',
    subtitle: 'The 700-Year Spiritual Democracy and the Saint Tradition of Maharashtra',
    slug: 'origins',
    path: '/tradition/origins',
  },
  {
    number: '02',
    shortTitle: 'Lord Shiva – First Warkari',
    title: 'Lord Shiva – The First Warkari',
    subtitle: 'The Legend of Mahadev’s Primal Pilgrimage to Pandharpur',
    slug: 'lord-shiva',
    path: '/tradition/lord-shiva',
  },
  {
    number: '03',
    shortTitle: 'The Sacred Palkhi Tradition',
    title: 'The Sacred Palkhi Tradition',
    subtitle: 'The Journey of the Sacred Padukas to Pandharpur',
    slug: 'palkhi',
    path: '/tradition/palkhi',
  },
  {
    number: '04',
    shortTitle: 'Rituals & Sacred Moments',
    title: 'Rituals and Sacred Moments of Wari',
    subtitle: 'Prasthan Departures, Bandhubhet, Ringan & the Pious Sprint of Dhava',
    slug: 'rituals',
    path: '/tradition/rituals',
  },
  {
    number: '05',
    shortTitle: 'Life & Organisation of Dindi',
    title: 'The Life and Organisation of a Dindi',
    subtitle: 'Disciplined Fellowship & the Daily Rhythm of the Pilgrim Road',
    slug: 'dindi-life',
    path: '/tradition/dindi-life',
  },
  {
    number: '06',
    shortTitle: 'Devotions & Sacred Symbols',
    title: 'Devotional Practices and Sacred Symbols',
    subtitle: 'Haripath, Warkari & Chakri Kirtan and the Living Emblems of Faith',
    slug: 'devotional-practices',
    path: '/tradition/devotional-practices',
  },
  {
    number: '07',
    shortTitle: 'Arrival, Panch Raatri & Seva',
    title: 'Arrival at Pandharpur, Panch Raatri and the Spirit of Seva',
    subtitle: 'Chandrabhaga Snan, Five-Night Observances, Sangata & Community Seva',
    slug: 'arrival-and-seva',
    path: '/tradition/arrival-and-seva',
  },
  {
    number: '08',
    shortTitle: 'Kartiki Waari',
    title: 'Kartiki Waari – The Sacred Pilgrimage to Alandi',
    subtitle: 'The Sacred Month of Kartik & Pandurang–Sant Namdev Maharaj’s Waari to Alandi',
    slug: 'kartiki-wari',
    path: '/tradition/kartiki-wari',
  },
];

export const CHAPTERS_DATA: ChapterItem[] = [
  {
    id: 'origins',
    slug: 'origins',
    path: '/tradition/origins',
    number: '01',
    title: 'Origins of the Wari',
    subtitle: 'The Tradition of the Pandharpur Wari',
    shortDesc: 'The ancient tradition of undertaking the pilgrimage to Pandharpur on foot as early as the 13th century.',
    image: getCloudinaryUrl('Sunset_Pilgrimage_to_the_Temple', { width: 700, dpr: false }),
  },
  {
    id: 'lord-shiva',
    slug: 'lord-shiva',
    path: '/tradition/lord-shiva',
    number: '02',
    title: 'Lord Shiva – The First Warkari',
    subtitle: 'The First Warkari',
    shortDesc: 'According to ancient legends and the beliefs of the Warkari tradition, Lord Shiva is regarded as the first Warkari.',
    image: getCloudinaryUrl('Shiva_s_Golden-Hour_Pilgrimage', { width: 700, dpr: false }),
  },
  {
    id: 'palkhi',
    slug: 'palkhi',
    path: '/tradition/palkhi',
    number: '03',
    title: 'The Sacred Palkhi Tradition',
    subtitle: 'The Journey of the Sacred Padukas to Pandharpur',
    shortDesc: 'The historical evolution of the organized palanquin procession carrying the sacred Padukas.',
    image: getCloudinaryUrl('palkhi', { width: 700, dpr: false }),
  },
  {
    id: 'rituals',
    slug: 'rituals',
    path: '/tradition/rituals',
    number: '04',
    title: 'Rituals and Sacred Moments of Wari',
    subtitle: 'Prasthan Departures, Bandhubhet, Ringan & Dhava',
    shortDesc: 'From Prasthan departures, Bandhubhet and Yavat’s welcome to Gole, Ubhe and Mendyache Ringan and the sprint of Dhava.',
    image: getCloudinaryUrl('Ringan', { width: 700, dpr: false }),
  },
  {
    id: 'dindi-life',
    slug: 'dindi-life',
    path: '/tradition/dindi-life',
    number: '05',
    title: 'The Life and Organisation of a Dindi',
    subtitle: 'Disciplined Fellowship & the Daily Rhythm of the Pilgrim Road',
    shortDesc: 'Discover the inner governance of the Dindi and the inspiring dawn-to-dusk daily routine of a marching Warkari.',
    image: getCloudinaryUrl('Dindi', { width: 700, dpr: false }),
  },
  {
    id: 'devotional-practices',
    slug: 'devotional-practices',
    path: '/tradition/devotional-practices',
    number: '06',
    title: 'Devotional Practices and Sacred Symbols',
    subtitle: 'Haripath, Warkari & Chakri Kirtan and the Living Emblems of Faith',
    shortDesc: 'Immerse in Haripath recitation, Warkari and Chakri Kirtan discourses, Harinam Sankirtan, Tulsi Vrindavan and sacred emblems.',
    image: getCloudinaryUrl('tulsi', { width: 700, dpr: false }),
  },
  {
    id: 'arrival-and-seva',
    slug: 'arrival-and-seva',
    path: '/tradition/arrival-and-seva',
    number: '07',
    title: 'Arrival at Pandharpur, Panch Raatri and the Spirit of Seva',
    subtitle: 'Chandrabhaga Snan, Panch Raatri Observances, Sangata & Seva',
    shortDesc: 'Chandrabhaga Snan, the five nights of Panch Raatri, Sant Bhet, Pandurang Paduka and Karlyacha Kirtan alongside selfless Seva.',
    image: getCloudinaryUrl('pilgrims', { width: 700, dpr: false }),
  },
  {
    id: 'kartiki-wari',
    slug: 'kartiki-wari',
    path: '/tradition/kartiki-wari',
    number: '08',
    title: 'Kartiki Waari – The Sacred Pilgrimage to Alandi',
    subtitle: 'Alandi Sanjeevan Samadhi & Pandurang–Sant Namdev Maharaj’s Waari',
    shortDesc: 'Explore Kartiki Waari at Alandi and the traditional journey of Lord Pandurang and Sant Namdev Maharaj from Pandharpur.',
    image: '/images/Chapter/Alandi%20Waari%20at%20Dnyaneshwar%20Temple.png',
  },
];
