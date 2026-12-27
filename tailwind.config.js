/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040712',
          900: '#070B1E',
          850: '#0B112B',
          800: '#10183A',
          700: '#192452',
          600: '#24336E',
        },
        violet: {
          electric: '#8B5CF6',
          bright: '#A78BFA',
          deep: '#6D28D9',
          glow: '#7C3AED',
        },
        brandBlue: {
          electric: '#3B82F6',
          bright: '#60A5FA',
          cyan: '#38BDF8',
          deep: '#1D4ED8',
        },
        brandOrange: {
          DEFAULT: '#F97316',
          bright: '#FB923C',
          warm: '#F59E0B',
          deep: '#EA580C',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'nexus-radial':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139, 92, 246, 0.24), transparent), radial-gradient(ellipse 60% 40% at 90% 10%, rgba(59, 130, 246, 0.16), transparent)',
        'orange-glow':
          'radial-gradient(circle at center, rgba(249, 115, 22, 0.22), transparent 65%)',
        'glass-border':
          'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 50%, rgba(139,92,246,0.2) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(4, 7, 18, 0.45)',
        'glow-violet': '0 0 40px -10px rgba(139, 92, 246, 0.45)',
        'glow-blue': '0 0 40px -10px rgba(59, 130, 246, 0.4)',
        'glow-orange': '0 0 36px -8px rgba(249, 115, 22, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
