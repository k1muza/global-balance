/**
 * Image register. Every photograph used on the site is declared here with
 * its alternative text and provenance, so sources stay auditable
 * (see IMAGE_CREDITS.md).
 *
 * `source: 'company-profile'` photographs were extracted from the
 * company's 2025 profile document. They are presented as photographs from
 * the profile, never as named or completed projects.
 */
import type { ImageMetadata } from 'astro';
import siteSlabPour from '../assets/photos/profile-site-slab-pour.jpg';
import reinforcementMesh from '../assets/photos/profile-reinforcement-mesh.jpg';
import masonryWorks from '../assets/photos/profile-masonry-works.jpg';
import surveyTeam from '../assets/photos/profile-survey-team.jpg';
import craneScaffold from '../assets/photos/profile-crane-scaffold.jpg';
import structureProgress from '../assets/photos/profile-structure-progress.jpg';

export interface Photo {
  src: ImageMetadata;
  alt: string;
  source: 'company-profile' | 'unsplash';
  credit: string;
}

const profileCredit = 'Global Balance Investments company profile (2025)';

export const photos = {
  surveyTeam: {
    src: surveyTeam,
    alt: 'A site team in blue overalls and hard hats gathered around a surveying instrument beside a brick structure',
    source: 'company-profile',
    credit: profileCredit,
  },
  structureProgress: {
    src: structureProgress,
    alt: 'A two-storey reinforced concrete and brick building under construction on red soil',
    source: 'company-profile',
    credit: profileCredit,
  },
  reinforcementMesh: {
    src: reinforcementMesh,
    alt: 'Steel reinforcement mesh laid across a suspended slab, with workers fixing steel in the background',
    source: 'company-profile',
    credit: profileCredit,
  },
  masonryWorks: {
    src: masonryWorks,
    alt: 'Workers in hard hats on a scaffold platform above brick walls and reinforcement during construction',
    source: 'company-profile',
    credit: profileCredit,
  },
  siteSlabPour: {
    src: siteSlabPour,
    alt: 'Workers in hard hats on a concrete slab with timber formwork and props under a clear sky',
    source: 'company-profile',
    credit: profileCredit,
  },
  craneScaffold: {
    src: craneScaffold,
    alt: 'A mobile crane and scaffolding beside brick buildings under construction',
    source: 'company-profile',
    credit: profileCredit,
  },
} satisfies Record<string, Photo>;
