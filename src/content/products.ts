export type Product = {
  name: string; slug: string; category: string; description: string;
  status: 'In development' | 'Upcoming' | 'Released' | 'Discontinued';
  type: string; platforms: string[]; plannedPlatforms?: string[];
  featured: boolean; order: number; overview: string;
  applicationUrl?: string; downloadUrl?: string; version?: string;
};

// Only publish confirmed company and product information here.
export const products: Product[] = [
  {
    name: 'Gather', slug: 'gather', category: 'Church volunteer coordination',
    description: 'Designed to help churches organize volunteers, coordinate teams, and simplify scheduling and communication.',
    status: 'In development', type: 'Web application', platforms: [], featured: true, order: 1,
    overview: 'Gather is being developed to help churches bring volunteer coordination into one more manageable place. Availability and specific capabilities will be shared when confirmed.',
  },
  {
    name: 'Shift', slug: 'shift', category: 'Universal file conversion',
    description: 'A planned free, open-source desktop solution for converting files without relying on online conversion websites.',
    status: 'In development', type: 'Desktop application', platforms: ['Windows'], plannedPlatforms: ['macOS', 'Linux'], featured: true, order: 2,
    overview: 'Shift is being developed as a convenient desktop alternative for file conversion. Windows is the initial target platform; future platform availability has not been announced.',
  },
];

export const publishedNews: Array<{ title: string; date: string; summary: string; slug: string; body?: string }> = [];
export const docs: Array<{ product: string; title: string; slug: string; category: string; updated: string; body: string }> = [];
