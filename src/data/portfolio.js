// portfolio.js — all site content in one place, separated from UI

export const personal = {
  name: 'Keyan',
  github: 'keyanskv',
  githubUrl: 'https://github.com/keyanskv/',
  linkedinUrl: 'https://www.linkedin.com/in/karthi-keyan-s-92b8b4220/',
  emailPrimary: 'keyanskv@gmail.com',
  emailSecondary: 'keyanskv@protonmail.com',
  bugcrowdUrl: 'https://bugcrowd.com/h/Keyans',

  tryhackmeUrl: 'https://tryhackme.com/p/Mr.keyan?tab=badges',

  tagline: 'Software Developer | Linux, DevOps & Cybersecurity',

  heroDescription:
    'I am a software developer and technology enthusiast interested in building practical applications, automating Linux systems, managing networks, and exploring cybersecurity through responsible vulnerability research. I also work on machine learning experiments, open-source contributions, and emerging technologies.',

  statusBadge: 'Currently learning • Building • Contributing to Open Source',

  profilePhoto: '/profile.jpg',
  resumeUrl: '/keyanskv.pdf',
};

export const about = {
  paragraphs: [
    "I'm Keyan, a software developer with interests in Linux system administration, DevOps, networking, cybersecurity, and artificial intelligence.",

    'I enjoy learning through hands-on projects, building applications, configuring Linux environments, automating system administration tasks, troubleshooting networks, and exploring responsible vulnerability research.',

    'My technical experience includes frontend development with React and JavaScript, mobile application development with Flutter and Dart, backend development with Python and Flask, and Linux automation using Bash, Docker, and Ansible.',

    'I also explore machine learning with TensorFlow, Keras, and OpenCV, experiment with quantum computing concepts, and contribute to open-source projects. I continuously develop my skills by building practical projects and collaborating with developer communities.',
  ],

  interests: [
    'Software and application development',
    'Linux system administration',
    'DevOps and infrastructure automation',
    'Computer networking and troubleshooting',
    'Cybersecurity and responsible vulnerability research',
    'Open-source software contributions',
    'Artificial intelligence and machine learning',
    'Quantum computing and algorithms',
    'Emerging technologies',
  ],
};


export const skills = [
  {
    category: 'Programming Languages & Scripting',
    icon: 'Code2',
    items: [
      'Python Programming',
      'JavaScript Development',
      'Dart Programming',
      'Bash Scripting',
    ],
  },
  {
    category: 'Frontend Development',
    icon: 'Layout',
    items: [
      'React.js',
      'JavaScript ES6+',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
      'Frontend UI Development',
    ],
  },
  {
    category: 'Mobile App Development',
    icon: 'Smartphone',
    items: [
      'Flutter App Development',
      'Dart',
      'Riverpod State Management',
      'Cross-Platform Mobile Development',
      'Android App Development',
    ],
  },
  {
    category: 'Backend Development & APIs',
    icon: 'Server',
    items: [
      'Python Backend Development',
      'Flask Framework',
      'RESTful API Development',
      'SQLite Database',
      'Backend Integration',
      'API Testing',
    ],
  },
  {
    category: 'Linux System Administration & DevOps',
    icon: 'Terminal',
    items: [
      'Ubuntu Linux',
      'Linux System Administration',
      'Linux Command Line',
      'Bash Automation',
      'Nginx Web Server',
      'Docker Containerization',
      'Ansible Automation',
      'Git Version Control',
    ],
  },
  {
    category: 'Computer Networking & Infrastructure',
    icon: 'Network',
    items: [
      'TCP/IP Networking',
      'DNS Configuration',
      'Network Troubleshooting',
      'Network Scanning with Nmap',
      'Cisco Packet Tracer',
      'Ethernet & RJ45 Cabling',
      'Network Infrastructure Fundamentals',
    ],
  },
  {
    category: 'Cybersecurity & Vulnerability Research',
    icon: 'Shield',
    items: [
      'Web Application Security',
      'Vulnerability Research',
      'Vulnerability Disclosure Programs (VDP)',
      'Security Testing',
      'Linux Security',
      'Network Security Assessment',
      'Nmap Security Scanning',
    ],
  },
  {
    category: 'Artificial Intelligence & Machine Learning',
    icon: 'Brain',
    items: [
      'TensorFlow',
      'Keras',
      'TensorFlow Lite',
      'OpenCV Computer Vision',
      'AI Model Development',
      'Offline AI & Edge AI',
      'Quantum Computing with Qiskit',
      'AI Research & Experimentation',
    ],
  },
];

export const experience = [
  {
    role: 'Frontend Developer',
    period: 'Feb 2025 – May 2025',
    duration: '~4 months',
    highlights: [
      'Worked on frontend development for an E-commerce ERP application.',
      'Developed user interface functionality using React and JavaScript.',
      'Implemented responsive styling and interface components using CSS.',
      'Integrated REST APIs to connect frontend components with backend services.',
      'Gained practical experience with application workflows and frontend development.',
    ],
    tech: ['React', 'JavaScript', 'CSS', 'REST APIs'],
  },
  {
    role: 'Network Engineer',
    period: 'Aug 2025 – May 2026',
    duration: '~10 months',
    highlights: [
      'Worked with network infrastructure involving routers and switches.',
      'Troubleshot network connectivity and infrastructure issues.',
      'Configured IP addressing and assisted with network setup and maintenance.',
      'Supported internal network security and infrastructure troubleshooting.',
      'Worked with firewall configuration, operating system installation, CCTV, and printer and file sharing.',
    ],
    tech: ["Switches", "Firewall", "Advanced troubleshooting", "Router", "Os-Installation", "CCTV", "Printer Sharing, File Sharing"],
  },

];

export const projects = [
  {
    name: 'Pneumonia Detection',
    description:
      'A Python-based deep learning project that analyzes chest X-ray images to classify them as Normal or Pneumonia using a Convolutional Neural Network (CNN). The project explores medical image preprocessing, model training, evaluation, and deployment through Flask using TensorFlow and Keras.', features: [
        'Chest X-ray image classification',
        'Pneumonia vs Normal detection',
        'Convolutional Neural Network',
        'Deep learning model training',
        'Image preprocessing',
        'Model evaluation',
        'Flask deployment',
      ],
    githubUrl: 'https://github.com/keyanskv/pneumonia_dectection',
    demoUrl: null,
    icon: 'ScanSearch',
    featured: true,
  },

  {
    name: 'Quantum Computing Algorithms',
    description:
      'A Python-based quantum computing project exploring fundamental concepts such as quantum superposition, entanglement, and quantum teleportation. It includes hands-on implementations and experiments designed to understand quantum algorithms and computational principles.',
    tech: ['Python', 'Quantum Computing'],
    features: [
      'Quantum computing fundamentals',
      'Quantum superposition',
      'Quantum entanglement',
      'Quantum teleportation',
      'Algorithm implementations',
      'Hands-on quantum computing experiments',
    ],
    githubUrl: 'https://github.com/keyanskv/quantum',
    demoUrl: null,
    icon: 'Atom',
    featured: true,
  },

  {
    name: 'Ansible Debian Playbook',
    description:
      'A Linux infrastructure automation project using Ansible and YAML to manage and configure Debian-based systems. It explores reusable playbooks, automated system administration, and repeatable Linux configuration workflows.',
    tech: ['Ansible', 'YAML', 'Linux', 'Debian'],
    features: [
      'Linux system automation',
      'Debian configuration',
      'Infrastructure automation',
      'Reusable Ansible playbooks',
      'Automated system administration',
    ],
    githubUrl: 'https://github.com/keyanskv/ansible_debain_playbook',
    demoUrl: null,
    icon: 'ServerCog',
    featured: false,
  },

  // {
  //   name: 'ProTask AI / TodoGoal',
  //   description:
  //     'A productivity and task-management application designed around offline-first functionality, task organization, productivity tracking and AI-assisted suggestions.',
  //   tech: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'TensorFlow Lite', 'fl_chart', 'Table Calendar'],
  //   features: [
  //     'Task management & habits',
  //     'Calendar integration',
  //     'Pomodoro timer',
  //     'XP, levels & streaks',
  //     'Productivity tracking',
  //     'Offline-first storage',
  //     'AI-powered suggestions',
  //     'Progress visualization',
  //   ],
  //   githubUrl: 'https://github.com/keyanskv/Todogoal',
  //   demoUrl: null,
  //   icon: 'CheckSquare',
  //   featured: true,
  // },
  // {
  //   name: 'QR Analytics Dashboard',
  //   description:
  //     'A full-stack QR analytics dashboard concept for generating and embedding QR links, and tracking scan and download activity.',
  //   tech: ['React', 'Flask', 'Python', 'SQLite', 'QR code technology'],
  //   features: [
  //     'QR management',
  //     'Link embedding',
  //     'Scan tracking',
  //     'Download tracking',
  //     'Analytics dashboard',
  //   ],
  //   githubUrl: 'https://github.com/keyanskv',
  //   demoUrl: null,
  //   icon: 'QrCode',
  //   featured: true,
  // },
  // {
  //   name: 'AntSoftware',
  //   description:
  //     'A collection of productivity and automation experiments focused on practical software tools.',
  //   tech: ['Python', 'Automation', 'Scripting'],
  //   features: [],
  //   githubUrl: 'https://github.com/keyanskv/AntSoftware',
  //   demoUrl: null,
  //   icon: 'Package',
  //   featured: false,
  // },
  // {
  //   name: 'Todogoal',
  //   description:
  //     'A task and productivity application focused on organizing goals, tasks and daily progress.',
  //   tech: ['Flutter', 'Dart', 'Hive', 'Riverpod'],
  //   features: [],
  //   githubUrl: 'https://github.com/keyanskv/Todogoal',
  //   demoUrl: null,
  //   icon: 'ListTodo',
  //   featured: false,
  // },
  // {
  //   name: 'Backend TodoApp',
  //   description: 'Backend service for a task management application.',
  //   tech: ['Python', 'Flask', 'SQLite', 'REST API'],
  //   features: [],
  //   githubUrl: 'https://github.com/keyanskv/backend-todo',
  //   demoUrl: null,
  //   icon: 'Database',
  //   featured: false,
  // },
  // {
  //   name: 'iptable_script',
  //   description:
  //     'Linux networking and firewall scripting experiments using Bash and iptables.',
  //   tech: ['Linux', 'Bash', 'iptables', 'Networking'],
  //   features: [],
  //   githubUrl: 'https://github.com/keyanskv/iptable_script',
  //   demoUrl: null,
  //   icon: 'Lock',
  //   featured: false,
  // },
  // {
  //   name: 'Linux AI Model',
  //   description:
  //     'Experiments exploring AI-assisted Linux administration, log analysis and command suggestions.',
  //   tech: ['Python', 'Machine Learning', 'Linux', 'AI'],
  //   features: [],
  //   githubUrl: 'https://github.com/keyanskv/Linux_ai_model',
  //   demoUrl: null,
  //   icon: 'Bot',
  //   featured: false,
  // },
];

export const security = {
  intro:
    'I explore cybersecurity through responsible vulnerability research, vulnerability disclosure programs and security learning platforms.',
  bugcrowd: {
    label: 'Bugcrowd Security Researcher',
    profileUrl: 'https://bugcrowd.com/h/Keyans',
  },
  recognitions: [
    {
      org: 'National Australia Bank',
      label: 'Bugcrowd Hall of Fame',
      url: 'https://bugcrowd.com/engagements/nationalaustraliabankog/hall_of_fames',
    },
    {
      org: 'Geotab',
      label: 'Bugcrowd Hall of Fame',
      url: 'https://bugcrowd.com/engagements/geotab-vdp/hall_of_fames',
    },
    {
      org: 'NCIIPC',
      label: 'Appreciation for responsible security research',
      url: null, // no public link available
    },
  ],
  tryhackme: {
    label: 'TryHackMe Badges',
    url: 'https://tryhackme.com/p/Mr.keyan?tab=badges',
  },
};

export const openSource = {
  intro:
    'I believe open source is one of the best ways to learn real-world development practices, collaboration and code review.',
  contributions: [
    {
      project: 'Django Oscar',
      description:
        'Contributed to Django Oscar with a pull request that was merged into the main project.',
      pr: 'Pull Request #4619',
      url: 'https://github.com/django-oscar/django-oscar/pull/4619',
      status: 'Merged',
      statusColor: 'success',
    },
    // {
    //   project: 'Metasploit Framework',
    //   description:
    //     'Open-source contribution to the Metasploit Framework — a widely-used security research project.',
    //   pr: 'Pull Request #21743',
    //   url: 'https://github.com/rapid7/metasploit-framework/pull/21743',
    //   status: 'Under Review',
    //   statusColor: 'pending',
    // },
    {
      project: 'Metasploit Framework',
      description:
        'Contributed to the Metasploit Framework by updating outdated Slack invitation links in project documentation. The merged change replaced expired and non-canonical URLs with the official Slack redirect, improving the reliability of community documentation.',
      pr: 'Pull Request #22019',
      url: 'https://github.com/rapid7/metasploit-framework/pull/22019',
      status: 'Merged',
      statusColor: 'success',
    },    // {
    //   project: 'Django Oscar',
    //   description:
    //     'Open-source contribution to the Django Oscar ',
    //   pr: 'Pull Request #4643',
    //   url: 'https://github.com/django-oscar/django-oscar/pull/4643',
    //   status: 'Under Review',
    //   statusColor: 'pending',
    // },

  ],
};

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    specialization: 'Cloud Computing & Cyber Security',
    institution: 'Madurai Kamaraj University',
    period: '2022 – 2025',
    icon: 'GraduationCap',
  },
];

export const certifications = [
  {
    name: 'Networking Basics',
    issuer: 'Cisco',
    year: '2023',
    icon: 'Network',
    verifyUrl: 'https://www.credly.com/badges/1a0cf6f9-8896-44f3-bd39-a19c6da96247/public_url',
    credlyBadgeId: '1a0cf6f9-8896-44f3-bd39-a19c6da96247',
  },
  //  <div data-iframe-width="150" data-iframe-height="270" data-share-badge-id="1a0cf6f9-8896-44f3-bd39-a19c6da96247" data-share-badge-host="https://www.credly.com"></div><script type="text/javascript" async src="//cdn.credly.com/assets/utilities/embed.js"></script>


  {
    name: 'Operating Systems Basics',
    issuer: 'IBM',
    year: '2023',
    icon: 'Monitor',
    verifyUrl: "https://www.credly.com/badges/3059b185-0ff6-4b70-ab0c-220c9c6eb294/public_url",
    credlyBadgeId: '3059b185-0ff6-4b70-ab0c-220c9c6eb294',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    year: '2023',
    icon: 'Shield',
    verifyUrl: "https://www.credly.com/badges/933023e4-cac2-485b-bc96-6e4fbbaaec74/public_url",
    credlyBadgeId: '933023e4-cac2-485b-bc96-6e4fbbaaec74',
  },
  {
    name: 'Basics of Quantum Information',
    issuer: 'IBM',
    year: '2024',
    icon: 'Atom',
    verifyUrl: "https://www.credly.com/badges/e4b002d2-890a-4b50-87cb-d79e637e2497/public_url",
    credlyBadgeId: 'e4b002d2-890a-4b50-87cb-d79e637e2497',
  },
  {
    name: 'Journey to Cloud: Envisioning Your Solution',
    issuer: 'IBM SkillsBuild',
    year: '2024',
    icon: 'Cloud',
    verifyUrl: "https://www.credly.com/badges/80553622-a3ed-48d1-86d3-058c5ff29046/public_url",
    credlyBadgeId: '80553622-a3ed-48d1-86d3-058c5ff29046',
  },
  {
    name: 'LFS101: Introduction to Linux',
    issuer: 'The Linux Foundation',
    year: '2026',
    icon: 'SiLinux',
    verifyUrl: "https://www.credly.com/badges/508406d4-79d5-4c38-953a-34c3c64682c4/public_url",
    credlyBadgeId: '508406d4-79d5-4c38-953a-34c3c64682c4',
  },
];

export const learning = [
  { topic: 'Linux System Administration', status: 'Practicing' },
  { topic: 'DevOps', status: 'Learning' },
  { topic: 'Docker', status: 'Practicing' },
  { topic: 'Ansible', status: 'Learning' },
  { topic: 'Networking', status: 'Practicing' },
  { topic: 'Cybersecurity', status: 'Exploring' },
  { topic: 'Cloud Technologies', status: 'Learning' },
  { topic: 'AI / ML', status: 'Exploring' },
  { topic: 'Quantum Algorithms', status: 'Exploring' },
  { topic: 'Open-Source Contribution', status: 'Building' },
  { topic: 'Automation', status: 'Building' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Security', href: '#security' },
  { label: 'Open Source', href: '#opensource' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
