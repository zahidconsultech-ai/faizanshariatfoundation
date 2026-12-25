/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#113C2E',
        emerald: {
          brand: '#1E5642',
          deep: '#0C2B21',
        },
        gold: {
          DEFAULT: '#C59D43',
          light: '#E3C982',
          soft: '#F8F2E2',
        },
        canvas: '#F6F8F5',
        surface: '#FFFFFF',
        borderline: '#D4DFD8',
        ink: '#1F2B24',
        muted: '#52665A',
      },
      fontFamily: {
        urdu: [
          '"Jameel Noori Nastaleeq"',
          '"Noori Nastaleeq"',
          '"Noto Nastaliq Urdu"',
          '"Noto Naskh Arabic"',
          'sans-serif',
        ],
        naskh: ['"Noto Naskh Arabic"', 'Inter', 'sans-serif'],
        en: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -4px rgba(17, 60, 46, 0.08)',
        card: '0 2px 12px -2px rgba(17, 60, 46, 0.06)',
      },
    },
  },
  plugins: [],
};
