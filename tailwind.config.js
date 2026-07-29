/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          900: '#0B0908',
          800: '#12100D',
          700: '#1A1613',
          600: '#241E19',
          500: '#312821',
        },
        gold: {
          300: '#F0DFA8',
          400: '#E2C77C',
          500: '#C9A227',
          600: '#A8801C',
          700: '#7C5C13',
        },
        cream: {
          50: '#FBF6EC',
          100: '#F3E9D2',
          200: '#E4D5B7',
          300: '#CDB894',
        },
        damask: {
          500: '#8C2F26',
          600: '#6F231C',
          700: '#4E1713',
        },
        olive: {
          500: '#6B7A44',
          600: '#55603A',
        },
      },
      fontFamily: {
        // Arabic
        ruqaa: ['"Aref Ruqaa"', 'serif'],
        amiri: ['Amiri', 'serif'],
        kufi: ['"Reem Kufi"', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        // Latin
        cormorant: ['"Cormorant Garamond"', 'serif'],
        jost: ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      backgroundImage: {
        'gold-sheen':
          'linear-gradient(100deg, #7C5C13 0%, #C9A227 25%, #F0DFA8 45%, #C9A227 65%, #7C5C13 100%)',
        'night-fade':
          'linear-gradient(180deg, rgba(11,9,8,0) 0%, rgba(11,9,8,0.75) 55%, #0B0908 100%)',
      },
      keyframes: {
        sheen: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.35)', opacity: '0' },
          '100%': { transform: 'scale(1.35)', opacity: '0' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        marqueeRtl: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(50%)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        sheen: 'sheen 6s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        pulseRing: 'pulseRing 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        marquee: 'marquee 38s linear infinite',
        marqueeRtl: 'marqueeRtl 38s linear infinite',
        spinSlow: 'spinSlow 40s linear infinite',
      },
    },
  },
  plugins: [],
}
