/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        signal: {
          50: '#eef3ff',
          100: '#dce7ff',
          200: '#b3c9ff',
          300: '#84a6ff',
          400: '#5c86fb',
          500: '#3968f0',
          600: '#294fd1',
          700: '#213ea6',
          800: '#1c357f',
          900: '#182c62',
        },
        ink: {
          950: '#080a10',
          900: '#0c0f17',
          850: '#10141d',
          800: '#141925',
          700: '#1a2130',
          600: '#232b3d',
          500: '#323d54',
        },
        paper: {
          50: '#f6f7fa',
          100: '#eef0f5',
          200: '#e3e6ee',
        },
        caution: {
          500: '#e0982f',
          400: '#f2ad48',
        },
        toxic: {
          500: '#e5484d',
          400: '#f0666a',
        },
        success: {
          500: '#2fa66a',
          400: '#3fc282',
        },
      },
      boxShadow: {
        'soft-dark': '0 1px 0 rgba(255,255,255,0.03) inset, 0 8px 24px rgba(0,0,0,0.35)',
        'soft-light': '0 1px 0 rgba(255,255,255,0.6) inset, 0 6px 20px rgba(20,25,40,0.08)',
        glow: '0 0 0 1px rgba(57,104,240,0.35), 0 0 24px rgba(57,104,240,0.18)',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.55 },
        },
        rise: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        pulseSoft: 'pulseSoft 1.6s ease-in-out infinite',
        rise: 'rise 0.45s cubic-bezier(0.16,1,0.3,1) both',
      },
    },
  },
  plugins: [],
};
