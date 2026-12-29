/**
 * PAGE COPY. Edit this file to reword headings and text for each client.
 * Rules (see TEMPLATE_CONTEXT.md): plain Indonesian, no cure/treat claims,
 * always keep "results vary" and "does not replace medical care".
 */
import { client } from './client';

const name = client.brand.name;
const person = client.practitioner;

export const content = {
  ui: { menu: 'Menu', prev: 'Foto sebelumnya', next: 'Foto berikutnya', photo: 'Foto', whatsapp: 'Chat via WhatsApp' },

  hero: {
    headline: 'Beri tubuh Anda waktu untuk beristirahat',
    text: 'Luangkan waktu sejenak untuk bernapas pelan, melemaskan otot, dan beristirahat lebih nyaman.',
    primaryCta: { label: 'Pelajari Manfaatnya', href: '#manfaat' },
    secondaryCtaLabel: 'Tanya via WhatsApp',
    imageAlt: 'Seorang perempuan berbaring rileks di padang rumput saat matahari terbenam',
  },

  notFound: {
    title: 'Halaman tidak ditemukan',
    text: 'Alamat yang Anda buka tidak tersedia. Silakan kembali ke beranda.',
    button: 'Kembali ke beranda',
  },

  intro: {
    title: ['Apa itu', 'totok punggung?'],
    paragraphs: [
      'Totok punggung adalah terapi komplementer berupa tekanan pada titik-titik tertentu di area punggung menggunakan tangan, tanpa jarum. Terapi ini bertujuan membantu tubuh menjadi lebih rileks dan mengurangi ketegangan otot.',
      `${name} adalah praktik totok punggung yang mengutamakan edukasi, teknik yang terarah, dan keamanan klien. Berpraktik sejak ${person.since}.`,
    ],
  },

  benefits: {
    title: 'Kenali manfaat totok punggung untuk tubuh yang lebih rileks',
    // icon = SVG path data (24x24, line style)
    items: [
      { title: 'Relaksasi otot', text: 'Membantu melemaskan otot punggung yang tegang.', icon: 'M3 12c3-6 6 6 9 0s6 6 9 0' },
      { title: 'Meredakan pegal', text: 'Membantu mengurangi rasa kaku dan tidak nyaman, misalnya setelah duduk lama atau beraktivitas berat.', icon: 'M12 3a2 2 0 100 4 2 2 0 000-4M12 8v7M5 10l7 2 7-2M8 21l4-6 4 6' },
      { title: 'Mengurangi stres', text: 'Sesi yang tenang dapat membantu pikiran dan tubuh beristirahat.', icon: 'M5 19C4 9 11 4 20 4c0 10-6 16-15 15M5 19l9-9' },
      { title: 'Mendukung kenyamanan tidur', text: 'Tubuh yang lebih rileks dapat membantu Anda beristirahat lebih nyaman.', icon: 'M20 14A8 8 0 1110 4a7 7 0 0010 10' },
    ],
    note: 'Hasil dapat berbeda pada setiap orang. Totok punggung tidak menggantikan diagnosis maupun pengobatan medis.',
  },

  caution: {
    title: 'Perhatikan sebelum terapi',
    intro: 'Konsultasikan dengan dokter terlebih dahulu jika Anda:',
    items: [
      'sedang hamil atau berusia lanjut;',
      'memiliki osteoporosis, penyakit jantung, atau gangguan pembekuan darah, atau mengonsumsi obat pengencer darah;',
      'memiliki cedera atau riwayat operasi tulang belakang;',
      'memiliki luka atau infeksi di area punggung, atau sedang demam.',
    ],
    closing: 'Totok punggung tidak menggantikan diagnosis maupun pengobatan medis. Jangan menghentikan obat tanpa anjuran dokter.',
    emergency: 'Segera ke fasilitas kesehatan jika mengalami nyeri dada, sesak napas, kelemahan anggota gerak, atau nyeri hebat yang muncul tiba-tiba.',
  },

  about: {
    title: 'Tentang praktisi',
    galleryLabel: 'Galeri foto',
    paragraphs: [
      `Dibesarkan oleh orang tua berlatar belakang militer, ${person.name} tumbuh dengan prinsip menjaga kesehatan. Nilai tersebut menumbuhkan minatnya pada fisiologi manusia, yang kemudian menjadi bekalnya dalam menekuni totok punggung.`,
      `Ia berpraktik sejak ${person.since} dan telah menjadi pembicara di lebih dari 100 workshop. Bersama timnya, ia melayani klien sekaligus mengedukasi masyarakat dan sesama terapis.`,
    ],
  },

  testimonials: {
    title: 'Testimoni',
    // SAMPLE TEXT. Replace with real testimonials (with permission) before launch.
    items: [
      { quote: 'Setelah duduk berjam-jam di depan komputer, punggung saya terasa kaku. Selama sesi saya merasa lebih tenang, dan sesudahnya badan terasa lebih rileks.', name: 'R.A., Surabaya' },
      { quote: 'Penjelasannya jelas dan prosesnya nyaman. Saya diberi tahu kondisi apa saja yang perlu dikonsultasikan dengan dokter dulu. Malam itu tidur saya terasa lebih nyaman.', name: 'D.P., Sidoarjo' },
    ],
    note: 'Pengalaman dapat berbeda pada setiap orang.',
  },

  faq: {
    title: 'Pertanyaan umum',
    items: [
      { q: 'Apakah totok punggung memakai jarum?', a: 'Tidak. Tekanan diberikan menggunakan tangan.' },
      { q: 'Apakah hasilnya sama pada setiap orang?', a: 'Tidak. Hasil dapat berbeda pada setiap orang.' },
      { q: 'Apakah dapat menggantikan pengobatan dokter?', a: 'Tidak. Jangan menghentikan obat tanpa anjuran dokter.' },
      { q: 'Bagaimana mengetahui jadwal dan biaya?', a: 'Hubungi kami melalui WhatsApp.' },
    ],
  },

  contact: {
    title: 'Hubungi Kami',
    text: 'Masih ada pertanyaan tentang totok punggung? Sampaikan keluhan dan kondisi kesehatan Anda agar kami dapat memberikan informasi yang sesuai.',
    ctaLabel: 'Chat via WhatsApp',
    labels: { location: 'Lokasi', hours: 'Jam Layanan', phone: 'Telepon', email: 'Email' },
    mapTitle: 'Peta lokasi',
    mapLoading: 'Memuat peta. Jika tidak tampil, gunakan tombol di bawah.',
    mapButton: 'Buka di Google Maps',
    mapIframeTitle: `Peta lokasi ${name}`,
  },

  footer: {
    menuTitle: 'Menu',
    contactTitle: 'Terhubung dengan Kami',
    disclaimer: 'Hasil dapat berbeda pada setiap orang. Totok punggung tidak menggantikan diagnosis maupun pengobatan medis.',
    copyright: 'Hak cipta dilindungi.',
  },
};
