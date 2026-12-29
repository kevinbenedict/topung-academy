/**
 * CLIENT FACTS. Edit this file first for every new client.
 * Never invent facts: use [square bracket] placeholders until the client confirms.
 */
export const client = {
  brand: { name: 'Topung Akademi' },

  site: {
    lang: 'id',
    title: 'Topung Akademi: Totok Punggung',
    description:
      'Kenali manfaat totok punggung untuk tubuh yang lebih rileks. Praktik totok punggung yang mengutamakan edukasi, teknik terarah, dan keamanan klien.',
  },

  seo: {
    noindex: false, // true = hide from search engines (use for demos before launch)
    businessType: 'HealthAndBeautyBusiness', // schema.org type
    country: 'ID',
    locale: 'id_ID',
    sameAs: [] as string[], // full URLs of the client's Instagram, Facebook, TikTok, YouTube, Google Business Profile
  },

  contact: {
    whatsapp: '62811519549', // digits only, with country code, no + or spaces
    whatsappMessage: 'Halo Topung Akademi, saya ingin bertanya tentang totok punggung.',
    phoneDisplay: '+62 811-519-549',
    phoneLink: '+62811519549',
    email: 'topungakademi@demo.com',
    address:
      'Jl. Manyar Kertoadi XII 527-525, Gebang Putih, Kec. Sukolilo, Kota Surabaya, Jawa Timur 60117',
    mapsUrl: 'https://maps.app.goo.gl/3STYuBQRM3efTeQt8',
    // Paste ONLY the src="..." value from Google Maps > Share > Embed a map
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.5958913706263!2d112.78187804631993!3d-7.286734193334028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fa405007ad6b%3A0x335b74f7392be3a4!2sJl.%20Manyar%20Kertoadi%20XII%20527-525%2C%20Gebang%20Putih%2C%20Kec.%20Sukolilo%2C%20Kota%20Surabaya%2C%20Jawa%20Timur%2060117!5e0!3m2!1sen!2sid!4v1798093116328!5m2!1sen!2sid',
    hours: ['Senin–Sabtu, 08.00–18.00', 'Minggu: libur'],
    // Same hours in machine-readable form (for Google). English day names, 24h times.
    hoursSpec: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '18:00' },
    ],
    // Address split into parts (for Google). Keep identical to `address` above.
    addressParts: {
      street: 'Jl. Manyar Kertoadi XII 527-525, Gebang Putih, Kec. Sukolilo',
      city: 'Surabaya',
      region: 'Jawa Timur',
      postalCode: '60117',
    },
    // Right-click the place in Google Maps and copy the coordinates.
    geo: { latitude: -7.286734, longitude: 112.781878 },
  },

  practitioner: {
    name: 'Eko Wahyu Santoso',
    role: 'Kepala Topung Academy Banjarmasin',
    since: 2019,
  },

  // Numbers in the green card. Only use figures the client has confirmed.
  stats: [
    { value: '2019', label: 'Mulai berpraktik' },
    { value: '100+', label: 'Workshop sebagai pembicara' },
    { value: '5', label: 'Kota di seluruh Indonesia' },
    { value: '50+', label: 'Terapis' },
  ],
  statsNote: 'Praktisi utama menjabat sebagai Kepala Topung Academy Banjarmasin.',

  // Turn whole sections on/off. Order is fixed in src/pages/index.astro.
  // stats shows inside "benefits", gallery inside "about", map inside "contact".
  sections: {
    intro: true,
    benefits: true,
    stats: true,
    caution: true,
    about: true,
    gallery: true,
    testimonials: true,
    faq: true,
    contact: true,
    map: true,
  },

  // Menu links. Keep in sync with the enabled sections (ids are set in index.astro).
  nav: [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Manfaat', href: '#manfaat' },
    { label: 'Tentang', href: '#tentang' },
    { label: 'Kontak', href: '#kontak' },
  ],

  // Light-mode brand colors. Check text contrast >= 4.5:1.
  // Dark-mode colors live in src/styles/global.css.
  theme: {
    bg: '#F7F3EA',
    card: '#FFFDF8',
    text: '#26302B',
    head: '#2F4F3E',
    deep: '#2F4F3E', // buttons, statistics card
    sage: '#8FA68E',
    soft: '#E7ECE2',
    clay: '#8F5532', // accents, floating WhatsApp button
    line: '#D9D8CB',
    band1: '#E7ECE2', // light green band
    band2: '#EFE4D3', // darker brown band (contact section)
    band3: '#F3EBDD', // light brown band
  },
};
