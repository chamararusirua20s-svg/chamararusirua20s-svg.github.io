import React from 'react';

export interface TechMeta {
  name: string;
  brandColor: string;
  bgGlow: string;
  borderColor: string;
  category: 'frontend' | 'backend' | 'database' | 'auth' | 'tooling' | 'api';
}

export const techMetadataMap: Record<string, TechMeta> = {
  'React.js': {
    name: 'React.js',
    brandColor: '#61DAFB',
    bgGlow: 'rgba(97, 218, 251, 0.15)',
    borderColor: 'rgba(97, 218, 251, 0.35)',
    category: 'frontend'
  },
  'Vite': {
    name: 'Vite',
    brandColor: '#BD34FE',
    bgGlow: 'rgba(189, 52, 254, 0.15)',
    borderColor: 'rgba(189, 52, 254, 0.35)',
    category: 'tooling'
  },
  'Tailwind CSS': {
    name: 'Tailwind CSS',
    brandColor: '#38BDF8',
    bgGlow: 'rgba(56, 189, 248, 0.15)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    category: 'frontend'
  },
  'JavaScript': {
    name: 'JavaScript',
    brandColor: '#F7DF1E',
    bgGlow: 'rgba(247, 223, 30, 0.15)',
    borderColor: 'rgba(247, 223, 30, 0.35)',
    category: 'frontend'
  },
  'Node.js': {
    name: 'Node.js',
    brandColor: '#68A063',
    bgGlow: 'rgba(104, 160, 99, 0.15)',
    borderColor: 'rgba(104, 160, 99, 0.35)',
    category: 'backend'
  },
  'Express.js': {
    name: 'Express.js',
    brandColor: '#FFFFFF',
    bgGlow: 'rgba(255, 255, 255, 0.12)',
    borderColor: 'rgba(255, 255, 255, 0.25)',
    category: 'backend'
  },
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
  'REST API': {
    name: 'REST API',
    brandColor: '#00F0FF',
    bgGlow: 'rgba(0, 240, 255, 0.15)',
    borderColor: 'rgba(0, 240, 255, 0.35)',
    category: 'api'
  },
  'Stripe': {
    name: 'Stripe',
    brandColor: '#635BFF',
    bgGlow: 'rgba(99, 91, 255, 0.15)',
    borderColor: 'rgba(99, 91, 255, 0.35)',
    category: 'api'
  },
  'Chart.js': {
    name: 'Chart.js',
    brandColor: '#FF6384',
    bgGlow: 'rgba(255, 99, 132, 0.15)',
    borderColor: 'rgba(255, 99, 132, 0.35)',
    category: 'frontend'
  },
  'Zustand': {
    name: 'Zustand',
    brandColor: '#453F39',
    bgGlow: 'rgba(69, 63, 57, 0.18)',
    borderColor: 'rgba(180, 170, 155, 0.35)',
    category: 'frontend'
  },
  'Python': {
    name: 'Python',
    brandColor: '#3776AB',
    bgGlow: 'rgba(55, 118, 171, 0.15)',
    borderColor: 'rgba(55, 118, 171, 0.35)',
    category: 'backend'
  },
  'Recharts': {
    name: 'Recharts',
    brandColor: '#22B5BF',
    bgGlow: 'rgba(34, 181, 191, 0.15)',
    borderColor: 'rgba(34, 181, 191, 0.35)',
    category: 'frontend'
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
  'React Native': {
    name: 'React Native',
    brandColor: '#61DAFB',
    bgGlow: 'rgba(97, 218, 251, 0.15)',
    borderColor: 'rgba(97, 218, 251, 0.35)',
    category: 'frontend'
  },
  'Expo': {
    name: 'Expo',
    brandColor: '#FFFFFF',
    bgGlow: 'rgba(255, 255, 255, 0.10)',
    borderColor: 'rgba(255, 255, 255, 0.25)',
    category: 'frontend'
  },
  'PostgreSQL': {
    name: 'PostgreSQL',
    brandColor: '#336791',
    bgGlow: 'rgba(51, 103, 145, 0.18)',
    borderColor: 'rgba(51, 103, 145, 0.40)',
    category: 'database'
  }
};

export const TechLogoSVG: React.FC<{ tech: string; className?: string; color?: string }> = ({
  tech,
  className = 'w-4 h-4',
  color
}) => {
  const norm = tech.trim();
  const c = color || techMetadataMap[norm]?.brandColor || '#00F0FF';

  switch (norm) {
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
    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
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
    case 'Mongoose':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M4 14.5C4 10.4 7.4 7 11.5 7h1c4.1 0 7.5 3.4 7.5 7.5S16.6 22 12.5 22h-1C7.4 22 4 18.6 4 14.5zM12 3a2 2 0 110 4 2 2 0 010-4z" />
          <circle cx="9.5" cy="14.5" r="1.5" fill="#FFFFFF" />
          <circle cx="14.5" cy="14.5" r="1.5" fill="#FFFFFF" />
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
    case 'Multer':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      );
    case 'REST API':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" stroke="#00F0FF" />
        </svg>
      );
    case 'Stripe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.97 16.14.498 13.976.498 8.163.498 4.257 3.513 4.257 8.358c0 5.485 5.568 6.643 8.396 7.643 2.453.869 3.297 1.579 3.297 2.585 0 1.045-.989 1.547-2.392 1.547-2.73 0-5.467-1.155-7.447-2.158l-.946 5.552c2.052.923 4.675 1.475 7.298 1.475 6.052 0 10.334-2.846 10.334-8.083 0-5.59-5.362-6.732-8.821-7.769z" />
        </svg>
      );
    case 'Chart.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'Zustand':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
          <circle cx="12" cy="12" r="2" fill={c} />
        </svg>
      );
    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill={c}>
          <path d="M12 2C9.5 2 7.6 2.7 7 4v3h5v1H6C4 8 2 10 2 13s1.5 5 4 5h2v-3c0-2 1.5-3.5 3.5-3.5h5c1.4 0 2.5-1.1 2.5-2.5V5c0-1.5-1.6-3-5-3h-2zm-1.5 2a1 1 0 110 2 1 1 0 010-2z" />
          <path d="M12 22c2.5 0 4.4-.7 5-2v-3h-5v-1h6c2 0 4-2 4-5s-1.5-5-4-5h-2v3c0 2-1.5 3.5-3.5 3.5h-5C6.1 12.5 5 13.6 5 15v4c0 1.5 1.6 3 5 3h2zm1.5-2a1 1 0 110-2 1 1 0 010 2z" opacity="0.75" />
        </svg>
      );
    case 'Recharts':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case 'Cloudinary':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
        </svg>
      );
    case 'Axios':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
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
    case 'PostgreSQL':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6" rx="8" ry="4" stroke={c} strokeWidth="2" fill="none" />
          <path d="M4 6v6c0 2.2 3.6 4 8 4s8-1.8 8-4V6" stroke={c} strokeWidth="2" />
          <path d="M4 12v5c0 2.2 3.6 4 8 4s8-1.8 8-4v-5" stroke={c} strokeWidth="1.5" strokeDasharray="2 2" />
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
  const meta = techMetadataMap[tech.trim()] || {
    name: tech,
    brandColor: '#00F0FF',
    bgGlow: 'rgba(0, 240, 255, 0.1)',
    borderColor: 'rgba(0, 240, 255, 0.25)',
    category: 'tooling'
  };

  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <div
      className={`group relative inline-flex items-center gap-1.5 rounded-lg border transition-all duration-200 backdrop-blur-sm cursor-default hover:scale-[1.03] ${
        isSmall
          ? 'px-2.5 py-1 text-[11px]'
          : isLarge
          ? 'px-4 py-2 text-sm'
          : 'px-3 py-1.5 text-xs'
      }`}
      style={{
        backgroundColor: 'rgba(12, 18, 32, 0.75)',
        borderColor: meta.borderColor,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: `0 0 15px ${meta.bgGlow}`,
          background: `radial-gradient(circle at 50% 50%, ${meta.bgGlow}, transparent 70%)`
        }}
      />
      <div className="relative z-10 flex items-center justify-center shrink-0">
        <TechLogoSVG
          tech={tech}
          className={isSmall ? 'w-3.5 h-3.5' : isLarge ? 'w-5 h-5' : 'w-4 h-4'}
          color={meta.brandColor}
        />
      </div>
      <span
        className="relative z-10 font-mono font-medium transition-colors"
        style={{ color: '#E2E8F0' }}
      >
        {meta.name}
      </span>
      {showCategory && (
        <span
          className="relative z-10 ml-1 rounded px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider opacity-75"
          style={{ backgroundColor: meta.bgGlow, color: meta.brandColor }}
        >
          {meta.category}
        </span>
      )}
    </div>
  );
};
