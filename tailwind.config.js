/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Lighthouse Brand Colors
                'cobalt': {
                    DEFAULT: '#004EAB',
                    50: '#E6F2FF',
                    100: '#CCE5FF',
                    500: '#004EAB',
                    600: '#003D87',
                    700: '#002C63',
                },
                'amber': {
                    DEFAULT: '#F8AA40',
                    50: '#FEF5E7',
                    100: '#FDEBD0',
                    500: '#F8AA40',
                    600: '#E6952F',
                    700: '#D47F1E',
                },
                'teal': {
                    DEFAULT: '#4DC1EA',
                    50: '#E6F8FD',
                    100: '#CCF1FB',
                    500: '#4DC1EA',
                    600: '#3BA8D1',
                    700: '#2A8FB8',
                },
                'gray': {
                    DEFAULT: '#F2F4F7',
                    50: '#F2F4F7',
                    100: '#E4E8EF',
                    500: '#94A3B8',
                    600: '#64748B',
                    700: '#475569',
                },
                'charcoal': '#333333',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            letterSpacing: {
                tighter: '-0.02em',
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-in-out',
                'slide-up': 'slideUp 0.6s ease-out',
                'beacon-pulse': 'beaconPulse 2s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                beaconPulse: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.5' },
                },
            },
        },
    },
    plugins: [],
}

