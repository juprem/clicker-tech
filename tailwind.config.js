/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                terminal: {
                    bg: '#0c0c0c',
                    text: '#00ff41',
                    accent: '#008f11',
                    dim: '#003b00',
                }
            },
            fontFamily: {
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            }
        },
    },
    plugins: [],
    corePlugins: {
        preflight: false, // Disable Tailwind reset to not conflict with Antd
    }
}
