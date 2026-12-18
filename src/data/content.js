export const content = {
  name: 'Aaryan Rakesh Ahirrao',
  nameLines: ['Aaryan Rakesh', 'Ahirrao'],
  headline: 'Cloud • Networking • Systems • AI',
  heroRotating: {
    prefix: 'I build with',
    words: ['cloud', 'networks', 'systems', 'AI'],
    staticFallback: 'cloud, networks, systems and AI',
  },
  intro:
    'Electronics and Computer Engineering student building with cloud, networks and AI. Open to internships.',
  scrollCueLabel: 'SCROLL',
  resumeUrl: '/resume.pdf',

  heroStatus: {
    label: 'STATUS',
    rows: [
      { key: 'Studying', value: 'Electronics & Computer Engineering' },
      { key: 'Focus', value: 'Cloud, Networking, Systems' },
      { key: 'Open to', value: 'Internships' },
      { key: 'Latest', value: '2nd Prize, PromptWars x HackAegis' },
    ],
  },

  nav: [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  about: {
    label: '01 / ABOUT',
    title: 'About me',
    photo: {
      src: '/profile.jpg',
      alt: 'Portrait of Aaryan Rakesh Ahirrao',
      initials: 'AA',
    },
    statement:
      "I'm an Electronics and Computer Engineering student who loves how networks, cloud and systems connect, and I use AI to build and ship things fast.",
    highlightWords: {
      white: ['networks', 'cloud', 'systems'],
      accent: ['AI'],
    },
    supportingParagraph:
      "I completed an IT diploma, interned on AWS cloud computing, and won 2nd prize at a hackathon by building KAAM-SETU solo in eight hours. Right now I'm looking for an internship where I can learn inside a real team and keep building.",
    stats: [
      {
        value: '2nd Prize',
        label: 'PromptWars x HackAegis hackathon',
      },
      {
        value: 'AWS',
        label: 'Cloud computing internship',
      },
      {
        value: 'Pursuing',
        label: 'B.E. in Electronics & Computer Engineering',
      },
    ],
  },

  skills: {
    label: '02 / SKILLS',
    title: 'Skills',
    categories: [
      {
        id: 'networking',
        title: 'Networking',
        icon: 'Network',
        description:
          'How data moves, from the OSI model to subnetting and routing.',
        items: [
          'OSI & TCP/IP',
          'IP & Subnetting',
          'Routing & Switching',
          'Network Protocols',
        ],
      },
      {
        id: 'cloud',
        title: 'Cloud',
        icon: 'Cloud',
        description:
          'Deploying, configuring, and securing applications in cloud environments.',
        items: ['AWS Fundamentals', 'Vercel', 'API Keys'],
      },
      {
        id: 'systems',
        title: 'Systems',
        icon: 'Terminal',
        description:
          'Working at the OS, command line, troubleshooting, and version-control layer.',
        items: [
          'Operating Systems',
          'Command Line',
          'Troubleshooting',
          'Git & GitHub',
        ],
      },
      {
        id: 'ai',
        title: 'AI & Prompting',
        icon: 'Sparkles',
        description:
          'Using structured prompting and AI workflows to prototype and ship fast.',
        items: [
          'Prompt Engineering',
          'AI Workflows',
          'Gemini API',
          'Antigravity',
        ],
      },
      {
        id: 'development',
        title: 'Development',
        icon: 'Code2',
        description:
          'Writing clean JavaScript interfaces, Node.js backends, and REST APIs.',
        items: ['JavaScript', 'Node.js', 'REST APIs', 'Responsive UI'],
      },
      {
        id: 'embedded',
        title: 'Embedded',
        icon: 'Cpu',
        description:
          'Microcontroller architecture, registers, and hardware-level fundamentals.',
        items: ['8051', 'RL78 MCU'],
      },
    ],
  },

  projects: {
    label: '03 / PROJECTS',
    title: 'Projects',
    items: [
      {
        title: 'KAAM-SETU',
        label: 'HACKATHON • 2026',
        description:
          'A digital identity and work portfolio platform for local skilled workers. Built solo in an 8-hour hackathon with a voice-first, multilingual interface (English, Hindi, Marathi) and separate worker and customer roles.',
        highlight: '2nd Prize, PromptWars x HackAegis x DYPTC',
        chips: ['React', 'Vercel', 'Antigravity', 'Multilingual UI'],
        links: {
          live: 'https://kaam-setu-lac.vercel.app',
          github: 'https://github.com/Aaryan1827/kaam-setu',
        },
        status: 'Deployed • Public repo',
      },
      {
        title: 'YT-Video-Optimizer',
        label: 'DIPLOMA FINAL YEAR PROJECT',
        description:
          'A web app that takes a YouTube URL, processes the content and delivers cleaned, downloadable video and audio files. Features a single-page card layout with live progress stages and a backend that returns preview and download URLs.',
        highlight: '',
        chips: ['Web App', 'Backend Processing', 'Progress Tracking'],
        links: {
          live: '',
          github: '',
        },
        status: 'Academic build • Media pipeline',
      },
    ],
  },

  experience: {
    label: '04 / EXPERIENCE',
    title: 'Experience & Education',
    items: [
      {
        type: 'Education',
        title: 'B.E. in Electronics & Computer Engineering',
        org: 'Dr. D.Y. Patil Technical Campus, Talegaon (SPPU)',
        dates: 'Pursuing',
        description:
          'Coursework includes Computer Networks and Microcontrollers (8051, RL78).',
        chips: [],
      },
      {
        type: 'Internship',
        title: 'Cloud Computing on AWS',
        org: 'Innovations Hub',
        dates: 'Jun 2024 – Jul 2024',
        description:
          'Hands-on internship covering AWS cloud computing concepts and core services.',
        chips: ['AWS', 'Cloud Computing'],
      },
      {
        type: 'Education',
        title: 'Diploma in Information Technology',
        org: '',
        dates: '',
        description:
          'Graduated with First Class with Distinction. Final year project: YT-Video-Optimizer.',
        chips: [],
      },
    ],
  },

  achievements: {
    title: 'Achievements',
    items: [
      {
        icon: 'Trophy',
        title: '2nd Prize',
        detail: 'PromptWars x HackAegis x DYPTC online hackathon, 2026',
      },
      {
        icon: 'Mic',
        title: 'Conference Participant',
        detail: 'RTETM International Conference, Guru Gobind Singh Polytechnic, Feb 2025',
      },
      {
        icon: 'Medal',
        title: 'State Level Quiz',
        detail: 'Participant, MSBTE State Level Quiz Competition, MIT Yeola, Feb 2025',
      },
    ],
  },

  contact: {
    label: '05 / CONTACT',
    title: "Let's build something.",
    subtitle:
      'Open to internships in cloud, networking and systems. The best way to reach me is email.',
    github: 'https://github.com/Aaryan1827',
    linkedin: 'https://www.linkedin.com/in/aaryan-ahirrao',
    email: 'aryanahirrao18@gmail.com',
    phone: '+91 94232 28090',
    phoneRaw: '+919423228090',
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    sendEmailLabel: 'Send email',
    callLabel: 'Call',
    note: 'Based in India • Open to remote and on-site internships',
  },

  footer: {
    copyright: '© 2026 Aaryan Rakesh Ahirrao',
    builtWith: 'Built with React, Tailwind and Framer Motion',
    backToTopLabel: 'Back to top',
  },
};
