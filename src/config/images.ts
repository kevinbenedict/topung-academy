/**
 * IMAGES. Replace the files in src/assets/images (keep the same names)
 * or point to new files here. Update the alt text to describe each photo.
 * Recommended sources: the client's own photos. Stock photos are placeholders only.
 */
import type { ImageMetadata } from 'astro';
import hero from '../assets/images/hero.jpg';
import practitioner from '../assets/images/practitioner.jpg';
import gallery1 from '../assets/images/gallery-1.jpg';
import gallery2 from '../assets/images/gallery-2.jpg';
import gallery3 from '../assets/images/gallery-3.jpg';

export const images = {
  // Optional dedicated social-sharing image (1200x630). Leave undefined to use the hero photo.
  og: undefined as ImageMetadata | undefined,
  hero, // landscape, 1500px+ wide; face/subject on the right (text sits on the left)
  practitioner: {
    src: practitioner, // portrait 4:5
    alt: 'Praktisi sedang melakukan totok punggung pada klien',
  },
  gallery: [
    { src: gallery1, alt: 'Tangan praktisi memberi tekanan lembut pada punggung klien' },
    { src: gallery2, alt: 'Praktisi membantu klien meregangkan lengan dan bahu' },
    { src: gallery3, alt: 'Praktisi dan klien dalam ruang terapi yang terang' },
  ], // landscape 3:2, 1200px wide
};
