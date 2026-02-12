/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'nocturne-dark': '#0a0b1e',
                'nocturne-accent': '#C0C0C0', // Silver
                'nocturne-gold': '#D4Af37',
            },
            backgroundImage: {
                'hero-pattern': "url('/path/to/hero-bg.jpg')", // Placeholder for now
            }
        },
    },
    plugins: [],
}
