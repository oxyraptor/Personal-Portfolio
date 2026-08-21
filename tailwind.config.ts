import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0b0f12',
        panel: '#11171c',
        panelSoft: '#161d23',
        text: '#e6e7e2',
        muted: '#8a949c',
        line: '#263039',
        green: '#79c26d',
        cyan: '#7fbfd0',
        amber: '#d0a76a',
        red: '#cc6b6b',
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'monospace'],
      },
      boxShadow: {
        frame: '0 1px 0 rgba(255,255,255,0.03), 0 12px 40px rgba(0,0,0,0.35)',
      },
      transitionTimingFunction: {
        'out-ui': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-ui': 'cubic-bezier(0.77, 0, 0.175, 1)',
        drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        blink: 'blink 1s steps(1, end) infinite',
        fadeIn: 'fadeIn 180ms cubic-bezier(0.23, 1, 0.32, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
