/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand': {
                    'orange': '#E67E22',
                    'orange-light': '#F39C12',
                },
                'app': {
                    'bg': '#1A1410',
                    'sidebar': '#1E1812',
                    'card': '#2A221C',
                    'input': '#3D3129',
                    'border': '#4A3F35',
                    'text': '#8B7355',
                    'text-light': '#C4A882',
                },
            },
            fontFamily: {
                'sans': ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
