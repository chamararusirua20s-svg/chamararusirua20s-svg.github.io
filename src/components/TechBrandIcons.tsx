import React from 'react';

export interface TechMeta {
  name: string;
  brandColor: string;
  bgGlow: string;
  borderColor: string;
  category: 'frontend' | 'backend' | 'database' | 'auth' | 'tooling' | 'api' | 'mobile' | 'testing' | 'design';
}

export const techMetadataMap: Record<string, TechMeta> = {
  // Programming Languages
  'Python': {
    name: 'Python',
    brandColor: '#3776AB',
    bgGlow: 'rgba(55, 118, 171, 0.15)',
    borderColor: 'rgba(55, 118, 171, 0.35)',
    category: 'backend'
  },
  'Java': {
    name: 'Java',
    brandColor: '#EA2D2E',
    bgGlow: 'rgba(234, 45, 46, 0.15)',
    borderColor: 'rgba(234, 45, 46, 0.35)',
    category: 'backend'
  },
  'C': {
    name: 'C',
    brandColor: '#555555',
    bgGlow: 'rgba(168, 185, 204, 0.15)',
    borderColor: 'rgba(168, 185, 204, 0.35)',
    category: 'backend'
  },
  'C++': {
    name: 'C++',
    brandColor: '#00599C',
    bgGlow: 'rgba(0, 89, 156, 0.15)',
    borderColor: 'rgba(0, 89, 156, 0.35)',
    category: 'backend'
  },
  'JavaScript': {
    name: 'JavaScript',
    brandColor: '#F7DF1E',
    bgGlow: 'rgba(247, 223, 30, 0.15)',
    borderColor: 'rgba(247, 223, 30, 0.35)',
    category: 'frontend'
  },
  'Kotlin': {
    name: 'Kotlin',
    brandColor: '#7F52FF',
    bgGlow: 'rgba(127, 82, 255, 0.15)',
    borderColor: 'rgba(127, 82, 255, 0.35)',
    category: 'mobile'
  },
  'SQL': {
    name: 'SQL',
    brandColor: '#E38C00',
    bgGlow: 'rgba(227, 140, 0, 0.15)',
    borderColor: 'rgba(227, 140, 0, 0.35)',
    category: 'database'
  },
  'PHP': {
    name: 'PHP',
    brandColor: '#777BB4',
    bgGlow: 'rgba(119, 123, 180, 0.15)',
    borderColor: 'rgba(119, 123, 180, 0.35)',
    category: 'backend'
  },

  // Frontend
  'React.js': {
    name: 'React.js',
    brandColor: '#61DAFB',
    bgGlow: 'rgba(97, 218, 251, 0.15)',
    borderColor: 'rgba(97, 218, 251, 0.35)',
    category: 'frontend'
  },
  'React': {
    name: 'React.js',
    brandColor: '#61DAFB',
    bgGlow: 'rgba(97, 218, 251, 0.15)',
    borderColor: 'rgba(97, 218, 251, 0.35)',
    category: 'frontend'
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    brandColor: '#38BDF8',
    bgGlow: 'rgba(56, 189, 248, 0.15)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    category: 'frontend'
  },
  'HTML5': {
    name: 'HTML5',
    brandColor: '#E34F26',
    bgGlow: 'rgba(227, 79, 38, 0.15)',
    borderColor: 'rgba(227, 79, 38, 0.35)',
    category: 'frontend'
  },
  'CSS3': {
    name: 'CSS3',
    brandColor: '#1572B6',
    bgGlow: 'rgba(21, 114, 182, 0.15)',
    borderColor: 'rgba(21, 114, 182, 0.35)',
    category: 'frontend'
  },
  'Vite': {
    name: 'Vite',
    brandColor: '#646CFF',
    bgGlow: 'rgba(100, 108, 255, 0.15)',
    borderColor: 'rgba(100, 108, 255, 0.35)',
    category: 'tooling'
  },
  'Zustand': {
    name: 'Zustand',
    brandColor: '#453F39',
    bgGlow: 'rgba(69, 63, 57, 0.18)',
    borderColor: 'rgba(180, 170, 155, 0.35)',
    category: 'frontend'
  },
  'GSAP': {
    name: 'GSAP',
    brandColor: '#88CE02',
    bgGlow: 'rgba(136, 206, 2, 0.15)',
    borderColor: 'rgba(136, 206, 2, 0.35)',
    category: 'frontend'
  },

  // Backend
  'Node.js': {
    name: 'Node.js',
    brandColor: '#68A063',
    bgGlow: 'rgba(104, 160, 99, 0.15)',
    borderColor: 'rgba(104, 160, 99, 0.35)',
    category: 'backend'
  },
  'Express.js': {
    name: 'Express.js',
    brandColor: '#0B1020',
    bgGlow: 'rgba(11, 16, 32, 0.12)',
    borderColor: 'rgba(11, 16, 32, 0.25)',
    category: 'backend'
  },
  'Spring Boot': {
    name: 'Spring Boot',
    brandColor: '#6DB33F',
    bgGlow: 'rgba(109, 179, 63, 0.15)',
    borderColor: 'rgba(109, 179, 63, 0.35)',
    category: 'backend'
  },
  'Java Servlets': {
    name: 'Java Servlets',
    brandColor: '#EA2D2E',
    bgGlow: 'rgba(234, 45, 46, 0.15)',
    borderColor: 'rgba(234, 45, 46, 0.35)',
    category: 'backend'
  },
  'REST APIs': {
    name: 'REST APIs',
    brandColor: '#009688',
    bgGlow: 'rgba(0, 150, 136, 0.15)',
    borderColor: 'rgba(0, 150, 136, 0.35)',
    category: 'api'
  },
  'REST API': {
    name: 'REST API',
    brandColor: '#009688',
    bgGlow: 'rgba(0, 150, 136, 0.15)',
    borderColor: 'rgba(0, 150, 136, 0.35)',
    category: 'api'
  },
  'JWT': {
    name: 'JWT',
    brandColor: '#FB015B',
    bgGlow: 'rgba(251, 1, 91, 0.15)',
    borderColor: 'rgba(251, 1, 91, 0.35)',
    category: 'auth'
  },
  'Nodemailer': {
    name: 'Nodemailer',
    brandColor: '#00A86B',
    bgGlow: 'rgba(0, 168, 107, 0.15)',
    borderColor: 'rgba(0, 168, 107, 0.35)',
    category: 'backend'
  },
  'Multer': {
    name: 'Multer',
    brandColor: '#F58220',
    bgGlow: 'rgba(245, 130, 32, 0.15)',
    borderColor: 'rgba(245, 130, 32, 0.35)',
    category: 'backend'
  },

  // Mobile
  'React Native': {
    name: 'React Native',
    brandColor: '#61DAFB',
    bgGlow: 'rgba(97, 218, 251, 0.15)',
    borderColor: 'rgba(97, 218, 251, 0.35)',
    category: 'mobile'
  },
  'Expo': {
    name: 'Expo',
    brandColor: '#000020',
    bgGlow: 'rgba(0, 0, 32, 0.15)',
    borderColor: 'rgba(0, 0, 32, 0.25)',
    category: 'mobile'
  },
  'Android Studio': {
    name: 'Android Studio',
    brandColor: '#3DDC84',
    bgGlow: 'rgba(61, 220, 132, 0.15)',
    borderColor: 'rgba(61, 220, 132, 0.35)',
    category: 'mobile'
  },
  'Android': {
    name: 'Android',
    brandColor: '#3DDC84',
    bgGlow: 'rgba(61, 220, 132, 0.15)',
    borderColor: 'rgba(61, 220, 132, 0.35)',
    category: 'mobile'
  },

  // Databases
  'MongoDB': {
    name: 'MongoDB',
    brandColor: '#47A248',
    bgGlow: 'rgba(71, 162, 72, 0.15)',
    borderColor: 'rgba(71, 162, 72, 0.35)',
    category: 'database'
  },
  'Mongoose': {
    name: 'Mongoose',
    brandColor: '#E23237',
    bgGlow: 'rgba(226, 50, 55, 0.15)',
    borderColor: 'rgba(226, 50, 55, 0.35)',
    category: 'database'
  },
  'MySQL': {
    name: 'MySQL',
    brandColor: '#4479A1',
    bgGlow: 'rgba(68, 121, 161, 0.15)',
    borderColor: 'rgba(68, 121, 161, 0.35)',
    category: 'database'
  },
  'PostgreSQL': {
    name: 'PostgreSQL',
    brandColor: '#336791',
    bgGlow: 'rgba(51, 103, 145, 0.18)',
    borderColor: 'rgba(51, 103, 145, 0.40)',
    category: 'database'
  },
  'Firebase': {
    name: 'Firebase',
    brandColor: '#FFCA28',
    bgGlow: 'rgba(255, 202, 40, 0.18)',
    borderColor: 'rgba(255, 202, 40, 0.40)',
    category: 'database'
  },

  // Testing & QA
  'Postman': {
    name: 'Postman',
    brandColor: '#FF6C37',
    bgGlow: 'rgba(255, 108, 55, 0.15)',
    borderColor: 'rgba(255, 108, 55, 0.35)',
    category: 'testing'
  },
  'Unit Testing': {
    name: 'Unit Testing',
    brandColor: '#4F46E5',
    bgGlow: 'rgba(79, 70, 229, 0.15)',
    borderColor: 'rgba(79, 70, 229, 0.35)',
    category: 'testing'
  },
  'Jest': {
    name: 'Jest',
    brandColor: '#C21325',
    bgGlow: 'rgba(194, 19, 37, 0.15)',
    borderColor: 'rgba(194, 19, 37, 0.35)',
    category: 'testing'
  },
  'API Testing': {
    name: 'API Testing',
    brandColor: '#06B6D4',
    bgGlow: 'rgba(6, 182, 212, 0.15)',
    borderColor: 'rgba(6, 182, 212, 0.35)',
    category: 'testing'
  },

  // Tools & DevOps
  'Git': {
    name: 'Git',
    brandColor: '#F05032',
    bgGlow: 'rgba(240, 80, 50, 0.15)',
    borderColor: 'rgba(240, 80, 50, 0.35)',
    category: 'tooling'
  },
  'GitHub': {
    name: 'GitHub',
    brandColor: '#181717',
    bgGlow: 'rgba(24, 23, 23, 0.15)',
    borderColor: 'rgba(24, 23, 23, 0.35)',
    category: 'tooling'
  },
  'Docker': {
    name: 'Docker',
    brandColor: '#2496ED',
    bgGlow: 'rgba(36, 150, 237, 0.15)',
    borderColor: 'rgba(36, 150, 237, 0.35)',
    category: 'tooling'
  },
  'VS Code': {
    name: 'VS Code',
    brandColor: '#007ACC',
    bgGlow: 'rgba(0, 122, 204, 0.15)',
    borderColor: 'rgba(0, 122, 204, 0.35)',
    category: 'tooling'
  },
  'Eclipse': {
    name: 'Eclipse',
    brandColor: '#2C2255',
    bgGlow: 'rgba(44, 34, 85, 0.15)',
    borderColor: 'rgba(44, 34, 85, 0.35)',
    category: 'tooling'
  },
  'Maven': {
    name: 'Maven',
    brandColor: '#C71A36',
    bgGlow: 'rgba(199, 26, 54, 0.15)',
    borderColor: 'rgba(199, 26, 54, 0.35)',
    category: 'tooling'
  },

  // UI/UX Design
  'Figma': {
    name: 'Figma',
    brandColor: '#F24E1E',
    bgGlow: 'rgba(242, 78, 30, 0.15)',
    borderColor: 'rgba(242, 78, 30, 0.35)',
    category: 'design'
  },
  'Responsive Design': {
    name: 'Responsive Design',
    brandColor: '#4F46E5',
    bgGlow: 'rgba(79, 70, 229, 0.15)',
    borderColor: 'rgba(79, 70, 229, 0.35)',
    category: 'design'
  },
  'Wireframing': {
    name: 'Wireframing',
    brandColor: '#8B5CF6',
    bgGlow: 'rgba(139, 92, 246, 0.15)',
    borderColor: 'rgba(139, 92, 246, 0.35)',
    category: 'design'
  },

  // Additional Services
  'Stripe': {
    name: 'Stripe',
    brandColor: '#635BFF',
    bgGlow: 'rgba(99, 91, 255, 0.15)',
    borderColor: 'rgba(99, 91, 255, 0.35)',
    category: 'api'
  },
  'Cloudinary': {
    name: 'Cloudinary',
    brandColor: '#3448C5',
    bgGlow: 'rgba(52, 72, 197, 0.15)',
    borderColor: 'rgba(52, 72, 197, 0.35)',
    category: 'api'
  },
  'Axios': {
    name: 'Axios',
    brandColor: '#5A29E4',
    bgGlow: 'rgba(90, 41, 228, 0.15)',
    borderColor: 'rgba(90, 41, 228, 0.35)',
    category: 'api'
  },
  'Chart.js': {
    name: 'Chart.js',
    brandColor: '#FF6384',
    bgGlow: 'rgba(255, 99, 132, 0.15)',
    borderColor: 'rgba(255, 99, 132, 0.35)',
    category: 'frontend'
  },
  'Recharts': {
    name: 'Recharts',
    brandColor: '#22B5BF',
    bgGlow: 'rgba(34, 181, 191, 0.15)',
    borderColor: 'rgba(34, 181, 191, 0.35)',
    category: 'frontend'
  }
};

export const TechLogoSVG: React.FC<{ tech: string; className?: string; color?: string }> = ({
  tech,
  className = 'w-4 h-4',
  color
}) => {
  const norm = tech.trim();
  const c = color || techMetadataMap[norm]?.brandColor || '#4F46E5';

  switch (norm) {
    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2C9.5 2 7.6 2.7 7 4v3h5v1H6C4 8 2 10 2 13s1.5 5 4 5h2v-3c0-2 1.5-3.5 3.5-3.5h5c1.4 0 2.5-1.1 2.5-2.5V5c0-1.5-1.6-3-5-3h-2zm-1.5 2a1 1 0 110 2 1 1 0 010-2z" />
          <path d="M12 22c2.5 0 4.4-.7 5-2v-3h-5v-1h6c2 0 4-2 4-5s-1.5-5-4-5h-2v3c0 2-1.5 3.5-3.5 3.5h-5C6.1 12.5 5 13.6 5 15v4c0 1.5 1.6 3 5 3h2zm1.5-2a1 1 0 110-2 1 1 0 010 2z" opacity="0.8" />
        </svg>
      );
    case 'Java':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M8.5 17c1.5.5 4.5.5 6 0 1-.3 2-1 2-1.5s-.5-.5-1-.5c-1.5 0-3 .5-5 .5s-3-.5-4.5-.5c-1 0-1.5.5-1.5 1s1.5.7 4 1z" fill="#E76F00" />
          <path d="M6 19.5c2 .5 6.5.5 9 0 1.5-.3 2.5-1.2 2.5-1.8 0-.5-.5-.7-1-.7-2 0-4.5.7-7.5.7s-4-.7-6-.7c-.8 0-1.2.5-1.2 1 0 .7 1.7 1.2 4.2 1.5z" fill="#5382A1" />
          <path d="M10 11.5c-1.5-2 1.5-4 1.5-6.5 0-.5-.1-1-.3-1.5 0 0 2.5 1.5 2.5 4s-2.5 3-3.7 4z" fill="#EA2D2E" />
          <path d="M8 8c-1-1.5 1-3 1-5 0-.4-.1-.7-.2-1 0 0 1.8 1.2 1.8 3s-1.8 2.3-2.6 3z" fill="#EA2D2E" opacity="0.75" />
          <path d="M12.5 22c3.5 0 7-1 7-2s-1.5-.8-3-.8c-2 .5-4.5.8-7.5.8s-5-.3-7.5-.8c-.8 0-1.5.5-1.5 1s4 1.8 12.5 1.8z" fill="#5382A1" />
        </svg>
      );
    case 'C':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.5 3.6v7.2L12 18.7l-6.5-3.6V7.9L12 4.3z" fillOpacity="0.4" />
          <path d="M15.5 9.5c-.8-.8-2-1.3-3.5-1.3-3 0-5 2-5 4.8s2 4.8 5 4.8c1.5 0 2.7-.5 3.5-1.3l-1.3-1.4c-.6.6-1.3.9-2.2.9-1.8 0-3.1-1.3-3.1-3s1.3-3 3.1-3c.9 0 1.6.3 2.2.9l1.3-1.4z" />
        </svg>
      );
    case 'C++':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M11 6c-3.3 0-6 2.7-6 6s2.7 6 6 6c2 0 3.7-1 4.7-2.5l-2.2-1.3c-.6.8-1.5 1.3-2.5 1.3-1.9 0-3.5-1.6-3.5-3.5s1.6-3.5 3.5-3.5c1 0 1.9.5 2.5 1.3l2.2-1.3C14.7 7 13 6 11 6z" />
          <path d="M16 11h1V9h1v2h1v1h-1v2h-1v-2h-1v-1zm4.5 0h1V9h1v2h1v1h-1v2h-1v-2h-1v-1z" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M6.5 17.5c.8.9 1.8 1.5 3 1.5 1.7 0 2.8-.9 2.8-2.6v-7.9h-2.1v7.9c0 .7-.4 1.1-1.1 1.1-.6 0-1.1-.3-1.5-.7l-1.1.7zm8.3.1c1.1.8 2.3 1.4 3.7 1.4 2.2 0 3.6-1.1 3.6-2.8 0-1.6-.9-2.4-2.8-3.1-1.4-.5-1.9-.9-1.9-1.6 0-.6.5-1.1 1.4-1.1.9 0 1.6.4 2.2.8l.9-1.3c-.8-.6-1.8-1-3.1-1-2.1 0-3.4 1.2-3.4 2.7 0 1.6 1 2.4 2.8 3.1 1.4.5 1.8 1 1.8 1.7 0 .8-.7 1.3-1.7 1.3-1.1 0-2-.5-2.6-1.1l-.9 1.1z"
            fill="#000000"
          />
        </svg>
      );
    case 'Kotlin':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M22 2H2v20h20L12 12l10-10z" fill="url(#kotlinGrad)" />
          <defs>
            <linearGradient id="kotlinGrad" x1="22" y1="2" x2="2" y2="22" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C757BC" />
              <stop offset="0.5" stopColor="#7F52FF" />
              <stop offset="1" stopColor="#00AFFF" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'SQL':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 3C6.5 3 2 4.5 2 6.5s4.5 3.5 10 3.5 10-1.5 10-3.5S17.5 3 12 3zm0 5C7.6 8 4 6.9 4 6.5S7.6 5 12 5s8 1.1 8 1.5S16.4 8 12 8z" />
          <path d="M22 10.5c0 1.7-4.1 3.1-9.2 3.4l.6 1.6c4.9-.3 8.6-1.8 8.6-3.5v-1.5z" />
          <path d="M2 10.5v3c0 2 4.5 3.5 10 3.5.7 0 1.4 0 2-.1l-.4-1.5c-.5.1-1.1.1-1.6.1-4.4 0-8-1.1-8-1.5v-2c1.7.9 4.6 1.5 8 1.5 1 0 1.9-.1 2.8-.2l-.4-1.5c-.8.1-1.6.2-2.4.2-4.4 0-8-1.1-8-1.5z" />
          <path d="M2 16.5v1c0 2 4.5 3.5 10 3.5 1.5 0 2.9-.1 4.2-.4l-.4-1.5c-1.2.3-2.5.4-3.8.4-4.4 0-8-1.1-8-1.5v-1.5z" />
        </svg>
      );
    case 'PHP':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 4C5.4 4 0 7.6 0 12s5.4 8 12 8 12-3.6 12-8-5.4-8-12-8zm-5.4 11.2l.6-3.2h1.6c1.1 0 1.8.5 1.6 1.6-.2 1.2-1.1 1.6-2.2 1.6H6.6zm6.8 0l.6-3.2h1.6c1.1 0 1.8.5 1.6 1.6-.2 1.2-1.1 1.6-2.2 1.6h-1.6z" opacity="0.3" />
          <path d="M4 14l1.5-8h3c2.2 0 3.5 1.1 3.1 3.1-.4 2.2-2.1 3.1-4.3 3.1H6.2L5.4 14H4zm7.5 0l1.5-8h2.2l-.7 3.8h2.3c2.2 0 3.5 1.1 3.1 3.1-.4 2.2-2.1 3.1-4.3 3.1h-3.2L11.5 14z" />
        </svg>
      );
    case 'React.js':
    case 'React':
      return (
        <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill={c}>
          <circle cx="0" cy="0" r="2.05" fill={c} />
          <g stroke={c} strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
        </svg>
      );
    case 'HTML5':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M3 2l1.6 18.2L12 22.4l7.4-2.2L21 2H3zm14.8 5.7h-8.2l.2 2.3h7.8l-.6 6.3-4.2 1.2-4.2-1.2-.3-3.2H6.3l.5 5 5.2 1.4 5.2-1.4 1.1-10.4z" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M3 2l1.6 18.2L12 22.4l7.4-2.2L21 2H3zm13.7 5.7H7.3l.2 2.3h8.3l-.6 6.3-3.2.9-3.2-.9-.2-2.1H6.4l.4 4 5.2 1.4 5.2-1.4 1.1-10.5z" />
        </svg>
      );
    case 'Vite':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path
            d="M21.5 4.5L12.7 20.5C12.4 21 11.6 21 11.3 20.5L2.5 4.5C2.1 3.9 2.6 3.1 3.3 3.3L12 5.5L20.7 3.3C21.4 3.1 21.9 3.9 21.5 4.5Z"
            fill="url(#viteGradient)"
          />
          <path
            d="M14.5 3.5L8.5 12.5H12L10 18.5L16.5 9.5H13L14.5 3.5Z"
            fill="#FFD62E"
          />
          <defs>
            <linearGradient id="viteGradient" x1="2.5" y1="3" x2="21.5" y2="21" gradientUnits="userSpaceOnUse">
              <stop stopColor="#41D1FF" />
              <stop offset="1" stopColor="#BD34FE" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'Zustand':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
          <circle cx="12" cy="12" r="2.5" fill={c} />
        </svg>
      );
    case 'GSAP':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5v-5h3l-4-5-4 5h3v5h2z" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2L3.5 6.9v9.8L12 21.6l8.5-4.9V6.9L12 2zm6.7 13.9L12 19.6l-6.7-3.9V7.9L12 4.1l6.7 3.8v8z" />
          <path d="M12 7.5L8 9.8v4.4l4 2.3 4-2.3V9.8L12 7.5z" opacity="0.6" />
        </svg>
      );
    case 'Express.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M19.5 7.5c-.8-1-2.2-1.5-3.8-1.5-2.9 0-4.9 1.8-4.9 4.6 0 2.8 2 4.6 4.9 4.6 1.7 0 3-.5 3.9-1.5v-2.2h-3.9v-1.8h6.1v5c-1.6 1.5-3.7 2.2-6.1 2.2-4.1 0-7.2-2.7-7.2-6.3 0-3.6 3.1-6.3 7.2-6.3 2.3 0 4.3.7 5.8 2.1l-2 1.1z" />
          <circle cx="5" cy="12" r="2" fill={c} />
        </svg>
      );
    case 'Spring Boot':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5c-2.49 0-4.5-2.01-4.5-4.5S8.51 7.5 11 7.5c1.66 0 3.11.9 3.89 2.25L13.1 10.7c-.45-.75-1.26-1.2-2.1-1.2-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5c.84 0 1.65-.45 2.1-1.2l1.79.95C14.11 15.6 12.66 16.5 11 16.5z" />
          <circle cx="16.5" cy="12" r="1.5" fill={c} />
        </svg>
      );
    case 'Java Servlets':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="7" rx="2" />
          <rect x="2" y="14" width="20" height="7" rx="2" />
          <line x1="6" y1="6.5" x2="6.01" y2="6.5" strokeWidth="3" />
          <line x1="6" y1="17.5" x2="6.01" y2="17.5" strokeWidth="3" />
        </svg>
      );
    case 'REST APIs':
    case 'REST API':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" stroke={c} />
        </svg>
      );
    case 'JWT':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke={c} strokeWidth="2" />
          <path d="M7 12l3 3 7-7" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Nodemailer':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      );
    case 'React Native':
      return (
        <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill={c}>
          <circle cx="0" cy="0" r="2.05" fill={c} />
          <g stroke={c} strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'Expo':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12.001 2C6.477 2 2.001 6.477 2.001 12s4.476 10 10 10 10-4.477 10-10-4.476-10-10-10zm-.001 4.5c1.5 0 2.7.6 3.6 1.5l-1.4 1.4c-.6-.6-1.4-.9-2.2-.9-1.7 0-3 1.3-3 3s1.3 3 3 3c1.1 0 2-.5 2.6-1.3h-2.6v-2h4.9c.1.4.1.8.1 1.3 0 2.8-2.1 4.9-5 4.9-2.8 0-5-2.1-5-5s2.2-5 5-5z"/>
        </svg>
      );
    case 'Android Studio':
    case 'Android':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.4116 13.8533 8 12 8s-3.5902.4116-5.1367.9507L4.841 5.4477a.416.416 0 00-.5676-.1521.416.416 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path
            d="M12.001 2c-.3 0-.5.2-.6.4C10.1 5.3 6 10.7 6 15.3c0 3.7 2.7 6.7 6 6.7 3.3 0 6-3 6-6.7 0-4.6-4.1-10-5.4-12.9-.1-.2-.3-.4-.6-.4z"
            fill={c}
          />
          <path
            d="M12 2v20c3.3 0 6-3 6-6.7 0-4.6-4.1-10-5.4-12.9-.1-.2-.3-.4-.6-.4z"
            fill="#3FA037"
            opacity="0.8"
          />
        </svg>
      );
    case 'MySQL':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 3C6.48 3 2 7.48 2 13c0 4.1 2.5 7.6 6.1 9.1-.1-.7-.1-1.5.1-2.2.4-1.5 1.5-2.6 2.8-3.1-1.3-.4-2.3-1.4-2.6-2.7-.4-1.6.4-3.3 1.9-4 2.1-1 4.6-.2 5.6 1.9.5 1.1.4 2.4-.3 3.4.9-.3 1.8-.8 2.5-1.5.7-.7 1.2-1.6 1.4-2.6.4-1.8-.3-3.6-1.7-4.8C16.3 5.4 14.2 4.8 12 4.8V3z" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6" rx="8" ry="4" stroke={c} strokeWidth="2" fill="none" />
          <path d="M4 6v6c0 2.2 3.6 4 8 4s8-1.8 8-4V6" stroke={c} strokeWidth="2" />
          <path d="M4 12v5c0 2.2 3.6 4 8 4s8-1.8 8-4v-5" stroke={c} strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );
    case 'Firebase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M4.5 18L7 3.5l4 7.5L4.5 18z" fill="#FFA000" />
          <path d="M4.5 18l14.5-4L12 22 4.5 18z" fill="#FFCA28" />
          <path d="M15.5 8.5L12 2 11 11l4.5-2.5z" fill="#F57C00" />
        </svg>
      );
    case 'Postman':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <circle cx="12" cy="12" r="10" fillOpacity="0.15" />
          <path d="M12 5c-3.87 0-7 3.13-7 7s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm0 12.5c-3.03 0-5.5-2.47-5.5-5.5S8.97 6.5 12 6.5s5.5 2.47 5.5 5.5-2.47 5.5-5.5 5.5z" />
          <path d="M10 11.5l2 2 4-4" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Unit Testing':
    case 'API Testing':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      );
    case 'Jest':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
      );
    case 'Git':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M21.7 10.7L13.3 2.3c-.4-.4-1-.4-1.4 0l-2.1 2.1 2.7 2.7c.4-.1.9 0 1.2.3.4.4.5 1 .3 1.5l2.6 2.6c.5-.2 1.1-.1 1.5.3.6.6.6 1.5 0 2.1s-1.5.6-2.1 0c-.4-.4-.5-1-.3-1.5L13.1 9.8v5.3c.2.2.3.5.3.8 0 .8-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5c0-.6.4-1.1.9-1.4V9.2c-.5-.3-.9-.8-.9-1.4 0-.4.1-.7.3-1L7.9 4.1 2.3 9.7c-.4.4-.4 1 0 1.4l8.4 8.4c.4.4 1 .4 1.4 0l9.6-9.6c.4-.4.4-1 0-1.4z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'Docker':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 00.186-.186V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.12a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186h-2.12A.185.185 0 002 9.006v1.888c0 .102.082.185.185.185M23.76 9.89c-.365-.246-.94-.378-1.57-.378-.29 0-.582.03-.865.09a4.896 4.896 0 00-1.89-1.42 5.08 5.08 0 00-1.077-.384l-.19-.04a.2.2 0 00-.22.12l-.46.99a.208.208 0 00.08.26 4.545 4.545 0 011.83 2.12c.1.25.04.53-.16.69-.94.75-2.28 1.17-3.9 1.17H1.36a.36.36 0 00-.36.36v.46c0 3.2 2.37 6.47 6.13 7.6 1.57.47 3.3.61 5.06.42 4.67-.49 8.35-3.34 9.87-7.61.56-.05 1.62-.22 1.83-.98.05-.18.01-.39-.13-.53" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M17.5 2.5L7.2 10.7 3.5 7.8 2 8.7l3 3.3-3 3.3 1.5.9 3.7-2.9 10.3 8.2L22 20.3V3.7l-4.5-1.2zm.5 4.7v9.6L11.8 12 18 7.2z" />
        </svg>
      );
    case 'Eclipse':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <circle cx="12" cy="12" r="9" fillOpacity="0.2" />
          <path d="M12 3a9 9 0 0 0 0 18c2.8 0 5.3-1.3 6.9-3.3A8.99 8.99 0 0 1 12 5a8.9 8.9 0 0 1 5.8 2.1A8.96 8.96 0 0 0 12 3z" />
        </svg>
      );
    case 'Maven':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M19.2 3.5c-3.1 1.2-5.9 3.5-7.8 6.5C9.8 7.5 7.5 6 5 6c-2 0-3 .5-3 1.5 0 1.2 1.8 2.5 3.5 3.5C3.2 12 2 13.5 2 15c0 1.5 1.5 2.5 3.5 3 2.5.6 5.5-.5 7.5-2 1.5 2.5 4 4 7 4 1.5 0 2.5-.5 2.5-1.5 0-1.5-2.2-3.2-4.5-4.5 2.5-1.5 4.5-3.5 4.5-6 0-2.5-1.5-4-3.3-4.5z" />
        </svg>
      );
    case 'Figma':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83" />
          <path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF" />
          <path d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" fill="#F24E1E" />
          <path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262" />
          <path d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" fill="#1ABCFE" />
        </svg>
      );
    case 'Responsive Design':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
          <rect x="16" y="9" width="6" height="10" rx="1" fill="#FFFFFF" stroke={c} />
        </svg>
      );
    case 'Wireframing':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
};

export const TechBadge: React.FC<{
  tech: string;
  size?: 'sm' | 'md' | 'lg';
  showCategory?: boolean;
}> = ({ tech, size = 'sm', showCategory = false }) => {
  const norm = tech.trim();
  const meta = techMetadataMap[norm] || {
    name: norm,
    brandColor: '#4F46E5',
    bgGlow: 'rgba(79, 70, 229, 0.1)',
    borderColor: 'rgba(79, 70, 229, 0.25)',
    category: 'tooling'
  };

  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <div
      className={`group relative inline-flex items-center gap-2 rounded-xl border transition-all duration-200 bg-white/95 shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-default ${
        isSmall
          ? 'px-3 py-1.5 text-xs'
          : isLarge
          ? 'px-4 py-2 text-sm'
          : 'px-3.5 py-2 text-xs'
      }`}
      style={{
        borderColor: '#E2E6EE',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: `0 4px 14px ${meta.bgGlow}`,
          background: `radial-gradient(circle at 50% 50%, ${meta.bgGlow}, transparent 75%)`
        }}
      />
      <div className="relative z-10 flex items-center justify-center shrink-0">
        <TechLogoSVG
          tech={norm}
          className={isSmall ? 'w-4 h-4' : isLarge ? 'w-5 h-5' : 'w-4 h-4'}
          color={meta.brandColor === '#000000' || meta.brandColor === '#FFFFFF' ? '#0B1020' : meta.brandColor}
        />
      </div>
      <span className="relative z-10 font-mono font-semibold text-[#0B1020] transition-colors whitespace-nowrap">
        {meta.name}
      </span>
      {showCategory && (
        <span
          className="relative z-10 ml-1 rounded-md px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider font-semibold"
          style={{ backgroundColor: '#F1F5F9', color: '#475569' }}
        >
          {meta.category}
        </span>
      )}
    </div>
  );
};
