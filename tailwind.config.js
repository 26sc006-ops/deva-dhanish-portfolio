/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050a18',
          900: '#081022',
          800: '#0c1830',
          700: '#12234a',
        },
        electric: {
          DEFAULT: '#2f7bff',
          soft: '#5c9dff',
          dim: '#1a4fc4',
        },
        accent: {
          DEFAULT: '#8b5cf6',
          soft: '#a98bff',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'grid-lines':
          'linear-gradient(rgba(47,123,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(47,123,255,0.07) 1px, transparent 1px)',
      },
      animation: {
        'grid-pan': 'gridPan 24s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        gridPan: {
          '0%': { backgroundPosition: '0 0, 0 0' },
          '100%': { backgroundPosition: '48px 48px, 48px 48px' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
