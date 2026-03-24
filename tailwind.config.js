/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        minecraft: {
          green: '#3CFF3C',
          dark: '#111',
        },
      },
      fontFamily: {
        minecraft: [
          'Minecraftia',
          'Press Start 2P',
          'VT323',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
