import { Experience, Education, Skill, Photo, Project } from './types';

export const personalInfo = {
  name: 'Aditya Dhiman',
  title: 'InDesign Compositor & Visual Artist',
  subtitle: 'The Art of Layout, Typography & Light',
  email: 'dhimanaadi772@gmail.com',
  phone: '7505435950',
  location: 'Rajeshwar Nagar, Dehradun, India',
  summary: `Motivated and detail-oriented InDesign Compositor with B.Sc. Computer Science and extensive experience in professional publishing, mathematical typesetting, and high-fidelity layout. He seamlessly integrates geometric print layout discipline with his deep visual artistry in dark-themed fine art photography. He excels in Adobe InDesign, Illustrator, Photoshop, and typesetting schemas to craft error-free layouts and stunning visual compositions.`,
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    emailLink: 'mailto:dhimanaadi772@gmail.com',
    phoneLink: 'tel:+917505435950'
  }
};

export const experiences: Experience[] = [
  {
    id: 'exp1',
    role: 'InDesign Compositor',
    company: 'Way 2 Class',
    location: 'Dehradun, India',
    period: 'Jan 2026 – Present (6 Months)',
    current: true,
    points: [
      'Typesetting and formatting high-grade education materials, complex textbooks, and dynamic publishing content using Adobe InDesign.',
      'Developing and managing structural templates, applying precise parent pages, paragraph styles, character styles, and nested grids.',
      'Integrating mathematical and technical formulations utilizing MathType schemas for technical journals.',
      'Ensuring strict quality control, alignment, color spacing, and font metrics compliance for final production files.'
    ]
  },
  {
    id: 'exp2',
    role: 'InDesign Compositor',
    company: 'Insight Publishing Solutions',
    location: 'Delhi, India',
    period: 'Jul 2024 – Dec 2025 (1.5 Years)',
    current: false,
    points: [
      'Managed end-to-end typesetting workflows for commercial books and academic journals, processing over 120 publication volumes.',
      'Collaborated closely with authors and editors to translate raw manuscript structures into highly accessible, elegant document layouts.',
      'Resolved deep typography issues, orphan/widow tracking, kerning, hyphenation, and leading to secure print-ready outputs.',
      'Leveraged Woodwing server workflows for concurrent digital and print edition asset management and layout production.'
    ]
  }
];

export const education: Education[] = [
  {
    id: 'edu1',
    degree: 'B.Sc. Computer Science',
    institution: 'Vardhaman College',
    location: 'Bijnor, India',
    year: '2021 – 2024'
  },
  {
    id: 'edu2',
    degree: 'Senior Secondary (12th Grade)',
    institution: 'Saraswati Vidya Mandir',
    location: 'Najibabad, India',
    year: '2020 – 2021'
  },
  {
    id: 'edu3',
    degree: 'Secondary (10th Grade)',
    institution: 'St Marry Kotkadar',
    location: 'Kotkadar, India',
    year: '2018 – 2019'
  }
];

export const skills: Skill[] = [
  { name: 'Adobe InDesign', category: 'core', percentage: 98, iconName: 'Layers' },
  { name: 'Page Layout & Geometry', category: 'core', percentage: 95, iconName: 'Grid' },
  { name: 'Typesetting & Kerning', category: 'core', percentage: 96, iconName: 'Type' },
  { name: 'Mathematical Typesetting (MathType)', category: 'core', percentage: 90, iconName: 'Calculator' },
  
  { name: 'Adobe Photoshop', category: 'design', percentage: 92, iconName: 'Sliders' },
  { name: 'Adobe Illustrator', category: 'design', percentage: 88, iconName: 'Feather' },
  { name: 'Graphic Composition', category: 'design', percentage: 90, iconName: 'Palette' },
  { name: 'Fine Art Photography', category: 'design', percentage: 94, iconName: 'Camera' },
  
  { name: 'Computer Science Core', category: 'technical', percentage: 85, iconName: 'Cpu' },
  { name: 'Woodwing Server Config', category: 'technical', percentage: 80, iconName: 'Server' },
  { name: 'Print-Ready Export pre-flight', category: 'technical', percentage: 94, iconName: 'FileCheck' },
  
  { name: 'Publishing Workflow Management', category: 'workflow', percentage: 92, iconName: 'GitBranch' },
  { name: 'Typography System Design', category: 'workflow', percentage: 95, iconName: 'BookOpen' },
  { name: 'High-Accessibility Layout', category: 'workflow', percentage: 91, iconName: 'Eye' },
];

export const photos: Photo[] = [
  {
    id: 'photo1',
    title: 'The Ridge Whispers',
    category: 'Landscape',
    url: 'https://stockindesign.com/wp-content/uploads/edd/2020/05/224_header-600x450.jpg',
    description: 'Misty pine forest silhouettes against blue-hour mountain layers near Landour.',
    location: 'Mussoorie Hills, Uttarakhand',
    camera: 'Sony Alpha 7R III',
    lens: 'FE 24-70mm f/2.8 GM',
    shutter: '1/45s',
    aperture: 'f/4.0',
    iso: 400
  },
  {
    id: 'photo2',
    title: 'Brutalist Grids',
    category: 'Architecture',
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxaI6S-WDgYhlA0aC-159Dw_Z0CdUy2860ew&s',
    description: 'Converging architectural lines throwing sharp geometric shadows under high contrast.',
    location: 'FRI Campus, Dehradun',
    camera: 'Sony Alpha 7R III',
    lens: 'FE 16-35mm f/4 G',
    shutter: '1/320s',
    aperture: 'f/8.0',
    iso: 100
  },
  {
    id: 'photo3',
    title: 'Typography in Lead',
    category: 'Composition',
    url: 'https://www.adobe.com/in/creativecloud/design/discover/media_1f636f193c1da4711e5cd4dda0460aa8ffeb25235.png?width=750&format=png&optimize=medium',
    description: 'A physical close-up of vintage lead type specimens arranged in layout frames.',
    location: 'Insight Lab, Delhi',
    camera: 'Sony Alpha 7R III',
    lens: 'FE 90mm f/2.8 Macro G OSS',
    shutter: '1/20s',
    aperture: 'f/11',
    iso: 200
  },
  {
    id: 'photo4',
    title: 'Deodar Shadows',
    category: 'Landscape',
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLKAtt9GyN97KrefqqL96vVuB0oq3PZt_E1Q&s',
    description: 'Warm dramatic sunbeams slicing through mist and mossy tree barks at morning crest.',
    location: 'Garhwal Woodlands, Himalayas',
    camera: 'Sony Alpha 7R III',
    lens: 'FE 35mm f/1.4 GM',
    shutter: '1/125s',
    aperture: 'f/2.8',
    iso: 160
  }
];

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'The Modernist Poetry Folio',
    subtitle: 'Classic Book Typography and Layout Reconstruction',
    description: 'A complete typographic redesign of a classic poetry volume utilizing a dual-column asymmetric grid, custom drop-caps, and precise horizontal baseline alignments to enhance lyrical readability.',
    gridSystem: '12-Column Asymmetric Grid, 4 Rule Gutters',
    typefaceUsed: 'Adobe Garamond Pro & Trade Gothic',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    features: ['Custom baseline snap grids preventing visual jitter', 'Asymmetric body ratios with expansive margin notes Space', 'Hand-calculated trailing margins matching classical proportions']
  },
  {
    id: 'p2',
    title: 'Engineering Mechanics Journal',
    subtitle: 'Complex Mathematical & Multi-Grid Typesetting',
    description: 'Advanced academic layout for engineering mechanics. Implements tight, clear multi-column mathematical equations generated via MathType coupled with custom-cropped diagrams and technical legends.',
    gridSystem: '9-Column Technical Grid, Snap-to-Baseline',
    typefaceUsed: 'Minion Pro & Myriad Pro',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop',
    features: ['High-accuracy MathType formulas seamlessly aligned', 'Symmetric academic parent pages for print compliance', 'Integrated table and multi-tier chart anchors']
  }
];
