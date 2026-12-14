/**
 * portfolio.js — ALL site content lives here.
 * Edit this file to update any text, links or data without touching components.
 */

// ─── Personal ────────────────────────────────────────────────────────────────
export const personal = {
  name:        'Naveen S',
  initials:    'NS',
  role:        'Software Developer',
  location:    'Salem, Tamil Nadu, India',
  email:       's.t.naveen30@gmail.com',
  phone:       '+91 8438836465',
  resumeUrl:   '/resume.pdf',
  github:      'https://github.com/stnaveen30-suresh',
  linkedin:    'https://www.linkedin.com/in/naveen-s-38bb57374',
  twitter:     '',                               // optional
  heroHeadline:'Software Developer with an\nElectronics & Communication background.',
  heroSub:     'I build full-stack apps with Java, Spring Boot and React, and I understand the hardware and networks underneath.',
  typingRoles: [
    'Java Developer',
    'Full-Stack Developer',
    'Embedded & IoT Enthusiast',
    'Problem Solver',
  ],
  about: `I'm a final-year B.E. Electronics & Communication Engineering student at AVS Engineering College, Salem. My journey started with circuits, microcontrollers and telecom networks — and somewhere along the way I discovered that building software lets me tackle the same kinds of problems at a larger scale.

Today I write full-stack web applications using Java, Spring Boot and React. I've interned at BSNL, where I saw real telecom infrastructure up close, and at Robo Miracle, where I programmed Arduino and Raspberry Pi systems. That hands-on background means I think about performance, reliability and the physical layer, not just the UI.

I'm looking for a software developer role where I can keep growing — shipping features that matter, working in a good team, and learning continuously.`,
};

// ─── Skills ──────────────────────────────────────────────────────────────────
// proficiency: 'Comfortable' | 'Working knowledge' | 'Learning'
export const skillGroups = [
  {
    id:    'languages',
    label: 'Languages',
    icon:  'code',
    items: [
      { name: 'Java',       proficiency: 'Comfortable' },
      { name: 'Python',     proficiency: 'Working knowledge' },
      { name: 'JavaScript', proficiency: 'Working knowledge' },
    ],
  },
  {
    id:    'backend',
    label: 'Backend / Java',
    icon:  'server',
    items: [
      { name: 'Spring Boot', proficiency: 'Comfortable' },
      { name: 'Spring',      proficiency: 'Working knowledge' },
      { name: 'REST APIs',   proficiency: 'Comfortable' },
      { name: 'Node.js',     proficiency: 'Learning' },
      { name: 'Express.js',  proficiency: 'Learning' },
    ],
  },
  {
    id:    'frontend',
    label: 'Frontend',
    icon:  'monitor',
    items: [
      { name: 'React.js', proficiency: 'Working knowledge' },
      { name: 'HTML5',    proficiency: 'Comfortable' },
      { name: 'CSS3',     proficiency: 'Comfortable' },
    ],
  },
  {
    id:    'database',
    label: 'Database',
    icon:  'database',
    items: [
      { name: 'MySQL',   proficiency: 'Comfortable' },
      { name: 'MongoDB', proficiency: 'Learning' },
    ],
  },
  {
    id:    'tools',
    label: 'Tools',
    icon:  'tool',
    items: [
      { name: 'Git',    proficiency: 'Comfortable' },
      { name: 'GitHub', proficiency: 'Comfortable' },
    ],
  },
  {
    id:    'embedded',
    label: 'Embedded / Hardware',
    icon:  'cpu',
    items: [
      { name: 'Arduino',       proficiency: 'Working knowledge' },
      { name: 'Raspberry Pi',  proficiency: 'Working knowledge' },
      { name: 'Sensor integration', proficiency: 'Working knowledge' },
      { name: 'AI Basics',     proficiency: 'Learning' },
      { name: 'Electronics fundamentals', proficiency: 'Comfortable' },
    ],
  },
  {
    id:    'soft',
    label: 'Soft Skills',
    icon:  'users',
    items: [
      { name: 'Problem solving',    proficiency: 'Comfortable' },
      { name: 'Team collaboration', proficiency: 'Comfortable' },
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  {
    id:        'sms',
    featured:  true,
    title:     'Student Management System',
    subtitle:  'Full-Stack Web Application',
    year:      '2025–2026',
    desc:      'A CRUD web application for managing student records built with Java, Spring Boot and MySQL. Implements Create, Read, Update and Delete operations with a clean REST API, enabling efficient administration of student data.',
    tech:      ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    github:    '',  // TODO: add GitHub link
    live:      '',  // TODO: add live-demo link
    comingSoon: false,
    caseStudy: {
      problem:  'Educational institutions manage hundreds of student records manually, which is error-prone and slow. There was no central, easy-to-use interface to create, update or delete student entries.',
      solution: 'I built a RESTful backend in Java and Spring Boot that exposes CRUD endpoints consumed by a simple frontend. MySQL stores the data with proper relational constraints. The API follows REST conventions so it can be extended or consumed by a mobile app later.',
      tech:     'Java 17 · Spring Boot 3 · Spring Data JPA · MySQL 8 · REST (JSON)',
      learned:  'Deepened my understanding of Spring Boot auto-configuration, JPA entity relationships and REST API design. I also learned how to handle validation errors cleanly and return meaningful HTTP status codes.',
    },
  },
  {
    id:        'iot-dashboard',
    featured:  false,
    title:     'IoT Sensor Dashboard',
    subtitle:  'Arduino / Raspberry Pi → API → React',
    year:      '2026',
    desc:      'A real-time dashboard that reads sensor data (temperature, humidity, motion) from an Arduino or Raspberry Pi, pushes it to a REST API, and visualises it in a React frontend with live charts.',
    tech:      ['Arduino', 'Raspberry Pi', 'Python', 'React', 'REST API'],
    github:    '',
    live:      '',
    comingSoon: false,
    caseStudy: {
      problem:  'Sensor data from embedded devices (Arduino, Raspberry Pi) is usually only accessible via serial monitor or raw logs. There was no convenient way to visualise live readings — temperature, humidity, motion — from a browser in real time.',
      solution: 'The embedded device reads sensors and pushes JSON payloads to a lightweight Python REST API. A React frontend polls the API and renders live charts, keeping the latest N readings in state. The architecture keeps the hardware layer cleanly separated from the UI.',
      tech:     'Arduino / Raspberry Pi · Python (Flask) · REST API (JSON) · React.js · Chart.js',
      learned:  'Learned how to bridge the hardware-to-software boundary: serial communication, data serialisation, and keeping a React UI in sync with a continuously updating data source without memory leaks.',
    },
  },
  {
    id:        'jwt-app',
    featured:  false,
    title:     'Full-Stack App with JWT Auth',
    subtitle:  'Spring Boot + React + JWT',
    year:      '2026',
    desc:      'A full-stack application with secure JWT-based authentication, role-based access control, protected routes on the React frontend, and a Spring Boot backend with stateless session management.',
    tech:      ['Java', 'Spring Boot', 'JWT', 'React', 'MySQL'],
    github:    '',
    live:      '',
    comingSoon: false,
    caseStudy: {
      problem:  'Most beginner full-stack projects skip authentication entirely or rely on session cookies. I wanted to build and deeply understand a production-style stateless auth flow with role-based access.',
      solution: 'The Spring Boot backend issues signed JWT tokens on login. Every protected endpoint validates the token via a filter chain. The React frontend stores the token in memory (not localStorage) and passes it in the Authorization header. Role-based guards on both sides restrict admin vs. user routes.',
      tech:     'Java 17 · Spring Boot 3 · Spring Security · JWT (jjwt) · React.js · MySQL 8',
      learned:  'Gained a solid understanding of the Spring Security filter chain, token expiry and refresh strategies, and how to implement protected routes in React without exposing tokens to XSS.',
    },
  },
];

// ─── Experience ───────────────────────────────────────────────────────────────
export const experience = [
  {
    id:      'bsnl',
    company: 'BSNL',
    role:    'Telecom Engineering Intern',
    period:  '2024 – 2025',
    type:    'Internship',
    desc:    'Exposure to Telecommunication Technologies at India\'s state-owned telecom provider.',
    bullets: [
      'Gained practical experience with GSM and CDMA mobile network architectures.',
      'Studied broadband and optical fibre network deployment and troubleshooting.',
      'Observed real-world telecom switching and transmission systems in a production environment.',
    ],
    tech:    ['GSM', 'CDMA', 'Broadband', 'Optical Fibre', 'Telecom Networks'],
    logo:    'B',
    color:   '#1a56db',
  },
  {
    id:      'robo',
    company: 'Robo Miracle',
    role:    'Robotics & Automation Intern',
    period:  '2023 – 2024',
    type:    'Internship',
    desc:    'Hands-on Robotics and Automation — building and programming embedded systems.',
    bullets: [
      'Developed and programmed microcontroller-based robotic systems using Arduino and Raspberry Pi.',
      'Implemented sensor integration pipelines (ultrasonic, IR, DHT11) with real-time feedback loops.',
      'Built motor-control circuits and worked on wireless communication modules (Bluetooth, RF).',
    ],
    tech:    ['Arduino', 'Raspberry Pi', 'C/C++', 'Python', 'Sensors', 'Motor Control'],
    logo:    'R',
    color:   '#0ea5e9',
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const education = [
  {
    id:         'be',
    institution:'AVS Engineering College',
    location:   'Salem',
    degree:     'B.E. Electronics & Communication Engineering',
    board:      'Anna University',
    period:     '2022 – 2026',
    score:      'CGPA 8.01',
    highlight:  true,
  },
  {
    id:         'hsc',
    institution:'Sri Ramakrishna Sarada Aided Hr Sec School',
    location:   'Subramania Nagar, Salem',
    degree:     'HSC (Class XII)',
    board:      'Tamil Nadu State Board',
    period:     '2022',
    score:      '71%',
    highlight:  false,
  },
  {
    id:         'sslc',
    institution:'Sri Ramakrishna Sarada Aided Hr Sec School',
    location:   'Subramania Nagar, Salem',
    degree:     'SSLC (Class X)',
    board:      'Tamil Nadu State Board',
    period:     '2020',
    score:      '70%',
    highlight:  false,
  },
];
