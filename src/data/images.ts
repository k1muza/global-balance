import type { StaticImageData } from 'next/image';
import toolWall from '../assets/photos/supply-tool-wall.jpg';
import fasteners from '../assets/photos/supply-fasteners.jpg';
import welding from '../assets/photos/supply-welding.jpg';
import electricalWorks from '../assets/photos/build-electrical-works.jpg';
import softwarePlanning from '../assets/photos/innovate-software-planning.jpg';
import workstation from '../assets/photos/innovate-workstation.jpg';
import craneScaffold from '../assets/photos/profile-crane-scaffold.jpg';
import masonryWorks from '../assets/photos/profile-masonry-works.jpg';
import reinforcementMesh from '../assets/photos/profile-reinforcement-mesh.jpg';
import siteSlabPour from '../assets/photos/profile-site-slab-pour.jpg';
import structureProgress from '../assets/photos/profile-structure-progress.jpg';
import surveyTeam from '../assets/photos/profile-survey-team.jpg';

export interface SitePhoto {
  src: StaticImageData;
  alt: string;
  /** Credit shown beside the image where a caption is displayed. */
  credit: string;
  /** Focal point for object-position on tight crops. */
  position?: string;
  /** company: Global Balance Investments' own photographs (preferred). */
  source: 'company' | 'unsplash';
}

const COMPANY_CREDIT = 'Photo: Global Balance Investments';

/**
 * Every published photograph. The company's own photographs (from its
 * company profile) are used wherever one fits the subject; Unsplash images
 * fill the gaps, are illustrative, and are never captioned as company work
 * or staff. See IMAGE_CREDITS.md.
 */
export const photos = {
  surveyTeam: {
    src: surveyTeam,
    alt: 'Site team in hard hats and reflective overalls gathered around a surveying instrument',
    credit: COMPANY_CREDIT,
    position: '50% 45%',
    source: 'company',
  },
  structureProgress: {
    src: structureProgress,
    alt: 'Two-storey brick and concrete building frame under construction',
    credit: COMPANY_CREDIT,
    position: '50% 60%',
    source: 'company',
  },
  masonryWorks: {
    src: masonryWorks,
    alt: 'Two workers in hard hats fixing a steel beam above brick walls on a building site',
    credit: COMPANY_CREDIT,
    position: '50% 30%',
    source: 'company',
  },
  siteSlabPour: {
    src: siteSlabPour,
    alt: 'Site crew in hard hats setting up column formwork on a concrete slab',
    credit: COMPANY_CREDIT,
    position: '50% 55%',
    source: 'company',
  },
  reinforcementMesh: {
    src: reinforcementMesh,
    alt: 'Steel reinforcement mesh laid across a floor slab before concrete is poured',
    credit: COMPANY_CREDIT,
    position: '50% 50%',
    source: 'company',
  },
  craneScaffold: {
    src: craneScaffold,
    alt: 'Mobile crane beside scaffolded brick walls on a building site',
    credit: COMPANY_CREDIT,
    position: '40% 50%',
    source: 'company',
  },
  toolWall: {
    src: toolWall,
    alt: 'Hand tools, saws and chisels arranged on a workshop tool wall',
    credit: 'Photo: Barn Images / Unsplash',
    position: '60% 50%',
    source: 'unsplash',
  },
  fasteners: {
    src: fasteners,
    alt: 'Close-up of assorted bolts, nuts, screws and washers',
    credit: 'Photo: Bernd Dittrich / Unsplash',
    position: '50% 45%',
    source: 'unsplash',
  },
  welding: {
    src: welding,
    alt: 'Gloved hands welding steel with bright sparks',
    credit: 'Photo: Reilly Cook / Unsplash',
    position: '55% 50%',
    source: 'unsplash',
  },
  electricalWorks: {
    src: electricalWorks,
    alt: 'Electrician in a hard hat and gloves fitting an electrical installation',
    credit: 'Photo: Emmanuel Ikwuegbu / Unsplash',
    position: '35% 40%',
    source: 'unsplash',
  },
  softwarePlanning: {
    src: softwarePlanning,
    alt: 'Developer working on a laptop in front of a whiteboard of planning diagrams',
    credit: 'Photo: Vitaly Gariev / Unsplash',
    position: '62% 40%',
    source: 'unsplash',
  },
  workstation: {
    src: workstation,
    alt: 'Developer reviewing an application on a laptop at an office workstation',
    credit: 'Photo: litoon dev / Unsplash',
    position: '62% 50%',
    source: 'unsplash',
  },
} satisfies Record<string, SitePhoto>;
