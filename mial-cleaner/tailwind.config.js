/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",            // entry file
    "./src/**/*.{js,jsx,ts,tsx}",       // everything under src
    "./components/**/*.{js,jsx,ts,tsx}",// optional if you keep components outside src
    "./screens/**/*.{js,jsx,ts,tsx}"    // optional if you keep screens outside src
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        mailvac: {
          blue: '#1E3A8A',    // use as bg-mailvac-blue
          accent: '#3B82F6',  // use as bg-mailvac-accent / text-mailvac-accent
          light: '#E0F2FE',   // use as bg-mailvac-light
          white: '#FFFFFF',   // use as bg-mailvac-white
          text: '#1E293B',    // use as text-mailvac-text
        },
      },
    },
  },
  plugins: [],
}
