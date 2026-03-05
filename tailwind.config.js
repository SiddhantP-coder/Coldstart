/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      colors: {
        brand: {
          bg: '#0A0F1E',
          card: 'rgba(255,255,255,0.04)',
          blue: '#3B82F6',
          'blue-light': '#60A5FA',
          purple: '#8B5CF6',
          'purple-light': '#A78BFA',
          green: '#34D399',
          border: 'rgba(255,255,255,0.08)',
        },
      },
      maxWidth: {
        '8xl': '88rem',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
        'gradient-brand-warm': 'linear-gradient(135deg, #3B82F6, #34D399)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'gradient-shift': 'gradientShift 6s ease infinite',
      },
    },
  },
  plugins: [],
};