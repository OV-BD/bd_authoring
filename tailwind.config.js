/** @type {import('tailwindcss').Config} */
// Last Refined: 2026-02-10T22:25:00
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                },
                navy: '#0a192f',
                teal: '#64ffda',
                orange: '#F25A29', // Updated to match brand orange
                'brand-black': '#1A1A1A',
                'brand-orange': '#F25A29',
                'brand-slate': '#4D4D4D',
                'brand-blue': '#5B9BD5',
                'brand-bg': '#F9F3F0',
                'brand-white': '#FFFFFF',
                'brand-green': '#1B8B67',
            },
            fontFamily: {
                sans: ['Inter', 'Montserrat', 'system-ui', 'sans-serif'],
            },
            borderRadius: {
                'none': '0',
                'sm': '1px',
                'DEFAULT': '3px',
                'md': '4px',
                'lg': '6px',
                'xl': '8px',
                '2xl': '12px',
                'full': '9999px',
            },
            boxShadow: {
                'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.1)',
                'soft': '0 2px 10px rgba(0, 0, 0, 0.05)',
                'glow': '0 0 20px rgba(242, 90, 41, 0.15)',
            },
            transitionDuration: {
                '400': '400ms',
            },
            transitionTimingFunction: {
                'fluid': 'cubic-bezier(0.3, 0, 0.2, 1)',
            }
        },
    },
    plugins: [
        function ({ addUtilities }) {
            const newUtilities = {
                '.transition-fluid': {
                    transition: 'all 0.5s cubic-bezier(0.3, 0, 0.2, 1)',
                },
            }
            addUtilities(newUtilities)
        }
    ],
}

