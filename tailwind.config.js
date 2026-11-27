/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F7F8FC',
          surface: '#FFFFFF',
          surfaceSubtle: '#F1F3F9',
          ink: '#0B1020',
          muted: '#5B6478',
          border: '#E2E6EE',
          borderSubtle: '#EDF1F7',
          indigo: '#4F46E5',
          indigoHover: '#4338CA',
          indigoLight: '#EEF2FF',
          cyan: '#06B6D4',
          cyanLight: '#ECFEFF',
          cyanDark: '#0891B2',
          orange: '#F97316',
          orangeLight: '#FFF7ED',
          emerald: '#10B981',
          emeraldLight: '#ECFDF5',
          violet: '#8B5CF6',
        }
      },
      fontFamily: {
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'marquee': 'marquee 28s linear infinite',
        'marquee-reverse': 'marqueeReverse 28s linear infinite',
        'blob': 'blob 18s infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '0.9' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeReverse: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(11, 16, 32, 0.05)',
        'card': '0 10px 30px -4px rgba(11, 16, 32, 0.06)',
        'card-hover': '0 20px 40px -6px rgba(79, 70, 229, 0.12)',
        'glow-primary': '0 10px 30px -5px rgba(79, 70, 229, 0.35)',
        'glow-cyan': '0 10px 30px -5px rgba(6, 182, 212, 0.35)',
      }
    },
  },
  plugins: [],
}
