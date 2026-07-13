/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: '#14161A',
        panel: '#1B1E24',
        raised: '#22262E',
        hairline: '#33383F',
        accent: '#F2B705',
        'accent-dim': '#C99A04',
        ink: '#EDEFF2',
        muted: '#8B93A1',
        faint: '#5B626D',
        led: {
          operational: '#3ED598',
          warning: '#F2B705',
          critical: '#EF4B4B',
          info: '#4B9EF2',
          off: '#4A5058',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'diagonal-hazard':
          'repeating-linear-gradient(45deg, #F2B705 0, #F2B705 10px, #14161A 10px, #14161A 20px)',
      },
      boxShadow: {
        plate: '0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
};
