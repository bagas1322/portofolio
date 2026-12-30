// Centralized portfolio content for Muhammad Rajib Zahir.

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  fullName: 'Muhammad Rajib Zahir',
  displayName: 'Rajib Zahir',
  nickname: 'Rajib / Jib',
  role: 'XI PPLG Student at SMKN 1 Ciomas, Web Developer & Graphic Designer.',
  headlineLead: 'Built with',
  headlineStrong: 'structure, clarity, and restraint.',
  location: 'Bogor, Indonesia',
  timezoneLabel: 'WIB',
  availability: 'Available for web and graphic design collaborations.',
  biodata: [
    { label: 'Name', value: 'Muhammad Rajib Zahir' },
    { label: 'Nickname', value: 'Rajib / Jib' },
    { label: 'Born', value: 'June 20, 2010' },
    { label: 'Location', value: 'Bogor, Indonesia' },
    { label: 'Education', value: 'SMKN 1 Ciomas, XI PPLG' },
    { label: 'Organization', value: 'OSIS SMKN 1 Ciomas (2 Terms, KSIT)' },
  ],
};

export const SKILLS = [
  { id: 'canva', name: 'Canva' },
  { id: 'figma', name: 'Figma' },
  { id: 'react', name: 'React' },
  { id: 'vite', name: 'Vite' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'javascript', name: 'JavaScript' },
];

export const WEBSITE_PROJECTS = [
  {
    id: 'oska-portal',
    title: 'OSKA',
    category: 'OSIS / MPK Web',
    url: 'https://oska-two.vercel.app/',
    urlLabel: 'oska-two.vercel.app',
    previewImage: '/assets/projects/oska-preview.png',
    description: 'Organization portal and student aspiration system for SMKN 1 Ciomas.',
    techStack: [
      { id: 'react', label: 'React' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'vite', label: 'Vite' },
      { id: 'vercel', label: 'Vercel' },
    ],
  },
  {
    id: 'nirmana-studio',
    title: 'Nirmana Studio',
    category: 'Design Showcase',
    url: 'https://nirmana-studio-plum.vercel.app/',
    urlLabel: 'nirmana-studio-plum.vercel.app',
    previewImage: '/assets/projects/nirmana-preview.png',
    description: 'Personal web showcase for graphic design and visual explorations.',
    techStack: [
      { id: 'react', label: 'React' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'vite', label: 'Vite' },
      { id: 'vercel', label: 'Vercel' },
    ],
  },
  {
    id: 'mori-utility',
    title: 'Mori',
    category: 'Web Utility',
    url: 'https://mori-coral-seven.vercel.app/',
    urlLabel: 'mori-coral-seven.vercel.app',
    previewImage: '/assets/projects/mori-preview.png',
    description: 'Preset finder and link-to-video/audio media utility.',
    techStack: [
      { id: 'react', label: 'React' },
      { id: 'tailwind', label: 'Tailwind CSS' },
      { id: 'vite', label: 'Vite' },
      { id: 'vercel', label: 'Vercel' },
    ],
  },
];

export const GALLERY_ITEMS = [
  { title: 'Watch Out!', category: 'Canva Poster', image: '/assets/gallery/image_bec6be.jpg' },
  { title: 'Obsession', category: 'Movie Poster', image: '/assets/gallery/image_bec69f.jpg' },
  { title: 'Doomsday Clash', category: 'Photo Manipulation', image: '/assets/gallery/image_bec3b5.jpg' },
  { title: 'Brand New Day', category: 'Movie Poster', image: '/assets/gallery/image_bec37b.jpg' },
  { title: 'OTW Juara', category: 'Esports Manipulation', image: '/assets/gallery/image_bec357.jpg' },
  { title: 'Persib Edit', category: 'Sports Graphic', image: '/assets/gallery/image_bec31c.jpg' },
  { title: 'Mixed Media Portrait', category: 'Texture & Color', image: '/assets/gallery/image_bec2fc.jpg' },
  { title: 'Frosted Christmas', category: 'Typography', image: '/assets/gallery/image_be715d.jpg' },
  { title: 'Selamat Hari Natal', category: 'Figma / Canva', image: '/assets/gallery/image_be7123.jpg' },
  { title: 'Avengers Doomsday', category: 'Movie Poster', image: '/assets/gallery/image_be711e.jpg' },
];

export const EXPERIENCES = [
  {
    id: 'exp-01',
    period: 'Grade 11 to Present',
    role: 'Member of KSIT',
    organization: 'OSIS SMKN 1 Ciomas',
    summary: 'Handling digital communication, media publications, and student council tech operations.',
    proof: {
      label: 'OSIS Term 2 Documentation',
      note: 'KSIT division group photo and member portrait for Grade 11.',
      images: [
        {
          src: '/assets/experience/ksit-11-1.jpg',
          alt: 'KSIT division team photo for OSIS SMKN 1 Ciomas Grade 11',
        },
        {
          src: '/assets/experience/ksit-11-2.jpg',
          alt: 'Muhammad Rajib Zahir portrait as Member of KSIT in Grade 11',
        },
      ],
    },
  },
  {
    id: 'exp-02',
    period: 'Grade 10',
    role: 'Head of KSIT',
    organization: 'OSIS SMKN 1 Ciomas',
    summary: 'Led the social, information, and technology communication division for one full term.',
    proof: {
      label: 'Head of KSIT Documentation',
      note: 'Portrait and division team photo as Head of KSIT in Grade 10.',
      images: [
        {
          src: '/assets/experience/ksit-10-1.jpg',
          alt: 'Muhammad Rajib Zahir portrait as Head of KSIT in Grade 10',
        },
        {
          src: '/assets/experience/ksit-10-2.jpg',
          alt: 'KSIT Grade 10 division team with laptops, camera, and drawing tablet',
        },
      ],
    },
  },
  {
    id: 'exp-03',
    period: '2023 to Present',
    role: 'Graphic Designer',
    organization: 'Independent & School Works',
    summary: 'Creating posters, photo manipulations, and visual identities using Canva and Figma.',
    proof: {
      label: 'Design Archive',
      note: 'All 10 selected graphic design works are showcased in the Gallery section above.',
    },
  },
  {
    id: 'exp-04',
    period: 'Achievement',
    role: '2nd Place, Mobile Legends',
    organization: 'IBG Champions Festival',
    summary: 'Secured runner-up finish representing the class/school esports team.',
    proof: {
      label: 'IBG Championship Festival 2026',
      note: '2nd Place certificate, prize board, and trophy representing SMKN 1 Ciomas.',
      images: [
        {
          src: '/assets/experience/mlbb-winner-1.jpg',
          alt: 'Muhammad Rajib Zahir holding 2nd Place Mobile Legends certificate and prize board',
        },
        {
          src: '/assets/experience/mlbb-winner-2.jpg',
          alt: '2nd Place Mobile Legends trophy, certificates, and prize board at IBG Championship Festival 2026',
        },
      ],
    },
  },
];

export const CONTACTS = {
  instagram: {
    label: 'Instagram',
    handle: '@zaestraa',
    url: 'https://www.instagram.com/zaestraa/',
  },
  github: {
    label: 'GitHub',
    handle: 'rajibjugi02-ctrl',
    url: 'https://github.com/rajibjugi02-ctrl',
  },
  whatsapp: {
    label: 'WhatsApp',
    numberDisplay: '01294862060',
    waUrl: 'https://wa.me/01294862060',
  },
};
