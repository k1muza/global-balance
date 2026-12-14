import type { StaticImageData } from 'next/image';
import toolWall from '../assets/photos/supply-tool-wall.jpg';
import fasteners from '../assets/photos/supply-fasteners.jpg';
import welding from '../assets/photos/supply-welding.jpg';
import siteCoordination from '../assets/photos/build-site-coordination.jpg';
import electricalWorks from '../assets/photos/build-electrical-works.jpg';
import softwarePlanning from '../assets/photos/innovate-software-planning.jpg';
import workstation from '../assets/photos/innovate-workstation.jpg';
import harareCity from '../assets/photos/harare-city.jpg';

export interface SitePhoto {
  src: StaticImageData;
  alt: string;
  /** Credit shown beside the image where a caption is displayed. */
  credit: string;
  /** Focal point for object-position on tight crops. */
  position?: string;
}

/**
 * Every published photograph. Unsplash images are illustrative and are
 * never captioned as company work or staff. See IMAGE_CREDITS.md.
 */
export const photos = {
  toolWall: {
    src: toolWall,
    alt: 'Hand tools, saws and chisels arranged on a workshop tool wall',
    credit: 'Photo: Barn Images / Unsplash',
    position: '60% 50%',
  },
  fasteners: {
    src: fasteners,
    alt: 'Close-up of assorted bolts, nuts, screws and washers',
    credit: 'Photo: Bernd Dittrich / Unsplash',
    position: '50% 45%',
  },
  welding: {
    src: welding,
    alt: 'Gloved hands welding steel with bright sparks',
    credit: 'Photo: Reilly Cook / Unsplash',
    position: '55% 50%',
  },
  siteCoordination: {
    src: siteCoordination,
    alt: 'Site team in hard hats reviewing building works on a construction site',
    credit: 'Photo: Mark Potterton / Unsplash',
    position: '62% 55%',
  },
  electricalWorks: {
    src: electricalWorks,
    alt: 'Electrician in a hard hat and gloves fitting an electrical installation',
    credit: 'Photo: Emmanuel Ikwuegbu / Unsplash',
    position: '35% 40%',
  },
  softwarePlanning: {
    src: softwarePlanning,
    alt: 'Developer working on a laptop in front of a whiteboard of planning diagrams',
    credit: 'Photo: Vitaly Gariev / Unsplash',
    position: '62% 40%',
  },
  workstation: {
    src: workstation,
    alt: 'Developer reviewing an application on a laptop at an office workstation',
    credit: 'Photo: litoon dev / Unsplash',
    position: '62% 50%',
  },
  harareCity: {
    src: harareCity,
    alt: 'Office buildings in central Harare at dusk',
    credit: 'Photo: Tatenda Mapigoti / Unsplash',
    position: '55% 50%',
  },
} satisfies Record<string, SitePhoto>;
