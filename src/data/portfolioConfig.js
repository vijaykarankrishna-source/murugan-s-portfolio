/**
 * Central Portfolio Configuration
 * ------------------------------------------------------------
 * All copy, identity, skills, projects, learning rows,
 * and contact details are stored in this single file.
 */

export const portfolioConfig = {
  seo: {
    title: 'Murugan S. | Computer Science Student & Developer',
    description:
      'Portfolio of Murugan S., a Computer Science and Engineering student building practical software and modern web experiences.',
  },

  loader: {
    frames: ['=—++—=', '—=++=—', '=+——+=', '=—++—='],
    label: 'MURUGAN S. / PORTFOLIO',
  },

  identity: {
    name: 'MURUGAN S.',
    displayName: 'Murugan S.',
    companyName: 'SMAT.AI',
    companyLogo: '/smat-ai-logo.jpg',
    ctaLabel: 'AVAILABLE TO CONNECT',
  },

  navigation: [
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'skills', label: 'SKILLS', href: '#skills' },
    { id: 'projects', label: 'PROJECTS', href: '#projects' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ],

  hero: {
    eyebrow: 'CSE STUDENT & DEVELOPER · TAMIL NADU, INDIA',
    headlineBefore: 'Building',
    headlineHighlight: 'thoughtful',
    headlineAfter: 'digital experiences.',
    supportingText:
      'I’m Murugan S., a second-year Computer Science and Engineering student building practical software, AI-powered tools, and modern web experiences.',
    primaryCta: { label: 'EXPLORE PROJECTS ↗', href: '#projects' },
    secondaryCta: { label: 'LET’S CONNECT', href: '#contact' },
    metadata: [
      { value: '02', label: 'YEAR OF STUDY' },
      { value: '09', label: 'PROJECTS' },
      { value: '2029', label: 'GRADUATE' },
    ],
    visualLabels: ['MURUGAN S.', 'CSE / 02', 'BUILD / LEARN / ITERATE'],
  },

  about: {
    label: '01 / ABOUT',
    title: 'A little about me.',
    portraitUrl: '/murugan-portrait.png',
    portraitAlt: 'Murugan S.',
    content:
      'I am a second-year Computer Science and Engineering student at Ramco Institute of Technology. I enjoy creating practical software, solving problems through clean code, and designing digital products that are useful, intuitive, and accessible.',
    quote:
      'Good software begins with clear thinking, disciplined architecture, and care for the person using it.',
    academicContext: [
      { label: 'Institution', value: 'Ramco Institute of Technology' },
      { label: 'Program', value: 'B.E. Computer Science & Engineering' },
      { label: 'Standing', value: 'Second Year Undergraduate' },
      { label: 'Graduation', value: 'Graduating in 2029' },
      { label: 'Location', value: 'Tamil Nadu, India' },
    ],
  },

  company: {
    label: '02 / SMAT.AI',
    name: 'SMAT.AI',
    logo: '/smat-ai-logo.jpg',
    title: 'AI products & content creation.',
    description:
      'SMAT.AI is my company dedicated to building and selling practical AI-powered products alongside thoughtful digital content creation—combining intelligent software tools with clear, modern storytelling.',
    pillars: [
      {
        index: '01',
        title: 'AI Products',
        detail:
          'Developing and delivering practical AI-driven tools, automation utilities, and intelligent digital products.',
      },
      {
        index: '02',
        title: 'Content Creation',
        detail:
          'Producing engaging digital content, visual narratives, and clear media built for modern audiences.',
      },
    ],
  },

  skills: {
    label: '02 / SKILLS',
    title: 'Technical foundations.',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'programming', label: 'Programming' },
      { id: 'web', label: 'Web' },
      { id: 'tools', label: 'Tools' },
      { id: 'ai-concepts', label: 'AI / Concepts' },
    ],
    items: [
      // Programming
      { name: 'C', category: 'programming', group: 'Programming' },
      { name: 'C++', category: 'programming', group: 'Programming' },
      { name: 'Python', category: 'programming', group: 'Programming' },
      { name: 'SQL', category: 'programming', group: 'Programming' },
      { name: 'Java', category: 'programming', group: 'Programming' },
      { name: 'HTML', category: 'programming', group: 'Programming' },
      // Web
      { name: 'CSS', category: 'web', group: 'Web' },
      { name: 'JavaScript', category: 'web', group: 'Web' },
      { name: 'React', category: 'web', group: 'Web' },
      { name: 'Responsive Web Design', category: 'web', group: 'Web' },
      // Tools
      { name: 'Git', category: 'tools', group: 'Tools' },
      { name: 'GitHub', category: 'tools', group: 'Tools' },
      { name: 'VS Code', category: 'tools', group: 'Tools' },
      { name: 'Java Swing', category: 'tools', group: 'Tools' },
      // AI / Concepts
      { name: 'Data Structures', category: 'ai-concepts', group: 'Concepts' },
      { name: 'OOP', category: 'ai-concepts', group: 'Concepts' },
      { name: 'Algorithms', category: 'ai-concepts', group: 'Concepts' },
      { name: 'Problem Solving', category: 'ai-concepts', group: 'Concepts' },
      { name: 'UI/UX', category: 'ai-concepts', group: 'Concepts' },
      { name: 'AI Prototyping', category: 'ai-concepts', group: 'AI / Concepts' },
    ],
  },

  projects: {
    label: '03 / SELECTED WORK',
    title: 'Things I’ve built.',
    items: [
      {
        number: '01',
        title: 'Hospital Management System',
        category: 'Java Desktop Application',
        description:
          'Java Swing system for managing patient admission and discharge using TreeMap, JTable, and File I/O.',
        tags: ['Java', 'Swing', 'TreeMap', 'JTable', 'File I/O'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '02',
        title: 'Password Analyzer',
        category: 'Security Tool',
        description:
          'Password-security tool that evaluates strength, patterns, and character requirements.',
        tags: ['Java', 'Regex', 'Security', 'Algorithms'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '03',
        title: 'Resume Analyzer',
        category: 'AI-Assisted Tool',
        description:
          'AI-assisted tool that analyzes resumes and provides useful improvement feedback.',
        tags: ['AI', 'Text Analysis', 'UI/UX'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '04',
        title: 'Movie Ticket Booking',
        category: 'Application Design',
        description:
          'Application for browsing movies, selecting seats, and managing bookings.',
        tags: ['Java', 'UI Design', 'Booking Flow'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '05',
        title: 'Personal Portfolio',
        category: 'Responsive Website',
        description: 'Responsive portfolio website.',
        tags: ['React', 'Vite', 'CSS', 'Framer Motion'],
        status: 'LIVE',
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '06',
        title: 'AI Dead Reckoning App Prototype',
        category: 'AI Prototype',
        description:
          'AI-assisted prototype for movement and location estimation.',
        tags: ['AI', 'Prototyping', 'Motion Data'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '07',
        title: 'Restaurant Website',
        category: 'Responsive Website',
        description:
          'Responsive restaurant website with menu, visual storytelling, and contact calls to action.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
        status: 'LIVE',
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '08',
        title: 'CodeAI',
        category: 'AI Developer Tool',
        description: 'AI-focused developer assistance tool.',
        tags: ['AI', 'Developer Tools', 'Product Design'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
      {
        number: '09',
        title: 'TruthLens',
        category: 'AI Investigation Tool',
        description:
          'AI-powered investigation, analysis, and verification concept.',
        tags: ['AI', 'Research', 'Analysis', 'UI/UX'],
        status: null,
        githubUrl: null,
        liveUrl: null,
      },
    ],
  },

  learning: {
    label: '04 / NOW',
    items: [
      'Data Structures & Algorithms',
      'Java Application Development',
      'Modern Frontend Development',
      'AI-Powered Product Ideas',
      'Accessible UI Design',
    ],
  },

  contact: {
    label: '05 / CONTACT',
    heading: 'Let’s build something useful.',
    supporting:
      'Open to conversations about projects, learning, software, and collaboration.',
    submitLabel: 'Send via Email',
    email: 'vijaykarankrishna@gmail.com',
    whatsapp: '+91 9043744695',
    whatsappHref: 'https://wa.me/919043744695',
    github: 'https://github.com/murugan-dev',
    instagramHandle: '@vjk_unkown_',
    instagramUrl: 'https://instagram.com/vjk_unkown_',
  },

  footer: {
    copyright: '© 2026 Murugan S. Built with curiosity, clean code, and care.',
  },
}
