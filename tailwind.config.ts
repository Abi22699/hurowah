import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1220',
          secondary: '#111827',
          light: '#1a2540',
        },
        yellow: {
          DEFAULT: '#FFC400',
          light: '#FFD740',
          dim: '#B8920A',
          glow: 'rgba(255, 196, 0, 0.35)',
        },
        blue: {
          data: '#3B82F6',
          aqua: '#06B6D4',
          glow: 'rgba(59, 130, 246, 0.35)',
        },
        text: {
          primary: '#F9FAFB',
          secondary: '#9CA3AF',
        },
        offwhite: '#F9FAFB',
        graphite: '#111827',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        heading: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: 'clamp(48px, 6vw, 80px)',
        'section-title': '40px',
        'card-title': '20px',
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'data-flow': 'dataFlow 2s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'signal-pulse': 'signalPulse 2.5s ease-out infinite',
        'wave-flow': 'waveFlow 4s ease-in-out infinite',
        'node-pulse': 'nodePulse 2s ease-in-out infinite',
        'beam-travel': 'beamTravel 3s linear infinite',
        'count-up': 'countUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        dataFlow: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
        signalPulse: {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.8)', opacity: '0' },
        },
        waveFlow: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-10px)' },
        },
        nodePulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(255,196,0,0.4)', opacity: '0.7' },
          '50%': { boxShadow: '0 0 20px rgba(255,196,0,0.9)', opacity: '1' },
        },
        beamTravel: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'grid-pattern': `linear-gradient(rgba(255,196,0,0.025) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(255,196,0,0.025) 1px, transparent 1px)`,
        'radial-glow-yellow': 'radial-gradient(ellipse at center, rgba(255,196,0,0.12) 0%, transparent 70%)',
        'radial-glow-blue': 'radial-gradient(ellipse at center, rgba(59,130,246,0.12) 0%, transparent 70%)',
        'hero-gradient': 'radial-gradient(ellipse at 30% 50%, rgba(255,196,0,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(59,130,246,0.06) 0%, transparent 60%)',
      },
      backgroundSize: {
        grid: '60px 60px',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.3)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,196,0,0.15)',
        'glow-yellow': '0 0 30px rgba(255,196,0,0.25), 0 0 60px rgba(255,196,0,0.08)',
        'glow-blue': '0 0 30px rgba(59,130,246,0.25), 0 0 60px rgba(59,130,246,0.08)',
        'glow-yellow-strong': '0 0 50px rgba(255,196,0,0.4), 0 0 100px rgba(255,196,0,0.15)',
      },
    },
  },
  plugins: [],
}
export default config
