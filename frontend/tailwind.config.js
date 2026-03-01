/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    dark: '#0a0a0a',
                    accent: '#e63946', // High-energy red
                    light: '#f8f9fa'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                headings: ['Oswald', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
