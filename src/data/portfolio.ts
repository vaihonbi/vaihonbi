export const portfolio = {
  name: 'Alex Morgan',
  location: 'Ho Chi Minh City',
  email: 'hello@example.com',
  about:
    'I turn complex problems into simple, useful digital experiences. With a background in both design and engineering, I care about the details that make a product feel effortless.',
  hero: {
    eyebrow: 'Independent developer & designer',
    title: 'Digital work with a human touch.',
    description:
      'I build thoughtful websites and products for people and teams who care about doing meaningful work.',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Work', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  skills: [
    {
      title: 'Product design',
      description: 'Research, visual systems, and interfaces that make sense.',
    },
    {
      title: 'Frontend craft',
      description: 'Fast, accessible, resilient experiences built for the web.',
    },
    {
      title: 'Creative code',
      description: 'Prototypes and interactions that bring ideas to life.',
    },
  ],
  experience: [
    {
      role: 'Senior Product Designer',
      company: 'Northstar Studio',
      period: '2022 — Present',
      location: 'Remote',
    },
    {
      role: 'Frontend Developer',
      company: 'Morrow & Co.',
      period: '2019 — 2022',
      location: 'Ho Chi Minh City',
    },
    {
      role: 'Designer / Developer',
      company: 'Freelance',
      period: '2017 — 2019',
      location: 'Worldwide',
    },
  ],
  projects: [
    {
      number: '01',
      title: 'Goodhouse',
      description: 'A calm, considered home-buying experience.',
      tags: ['Product design', 'Development'],
      url: '#',
    },
    {
      number: '02',
      title: 'Kindred Notes',
      description: 'A digital garden for collecting better ideas.',
      tags: ['Branding', 'Web design'],
      url: '#',
    },
  ],
  socials: { github: 'https://github.com/', linkedin: 'https://linkedin.com/' },
} as const;
