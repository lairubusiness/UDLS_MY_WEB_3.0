const plugin = require('tailwindcss/plugin');

module.exports = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px rgba(20, 184, 166, 0.35)',
        blueglow: '0 0 50px rgba(59, 130, 246, 0.35)'
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        spinSlow: 'spin 18s linear infinite',
        slideUp: 'slideUp .7s ease both'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' }
        },
        pulseGlow: {
          '0%, 100%': { opacity: '.55', filter: 'blur(0px)' },
          '50%': { opacity: '1', filter: 'blur(1px)' }
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      }
    }
  },
  plugins: [
    plugin(function ({ addVariant }) {
      addVariant('light', '.light &');
    })
  ]
};
