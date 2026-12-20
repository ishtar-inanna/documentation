import {
  BookOpen,
  Rocket,
  Layers,
  Wrench,
  Search,
  ClipboardCheck,
  Ruler,
} from 'lucide-react';

const manuals = [
  {
    id: 'quick-start-guide',
    title: 'Quick Start Guide',
    description: 'Get started with the product in a few simple steps.',
    icon: Rocket,
    link: '/docs/quick-start-guide',
  },
  {
    id: 'user-manual',
    title: 'User Manual',
    description: 'Explore product features, operating modes, and settings.',
    icon: BookOpen,
    link: '/docs/user-manual',
  },
  {
    id: 'assembly',
    title: 'Assembly Instructions',
    description: 'Identify components and follow assembly procedures.',
    icon: Layers,
    link: '/docs/assembly',
  },
  {
    id: 'maintenance',
    title: 'Maintenance Manual',
    description: 'Review maintenance schedules and servicing procedures.',
    icon: Wrench,
    link: '/docs/maintenance',
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    description: 'Identify common issues and find solutions.',
    icon: Search,
    link: '/docs/troubleshooting',
  },
  {
    id: 'checklists',
    title: 'Checklists',
    description: 'Access inspection and verification checklists.',
    icon: ClipboardCheck,
    link: '/docs/checklists',
  },
  {
    id: 'specifications',
    title: 'Technical Specifications',
    description: 'Review product characteristics and technical parameters.',
    icon: Ruler,
    link: '/docs/specifications',
  },
];

export default manuals;