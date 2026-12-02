/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB', // Royal Cobalt Blue
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        ice: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          gradient: '#E6F0FA',
        },
        slate: {
          900: '#0F172A',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F0F6FE 50%, #E2EEFC 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F5F9FF 60%, #E8F2FD 100%)',
        'card-soft': 'linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)',
      }
    },
  },
  plugins: [],
}
