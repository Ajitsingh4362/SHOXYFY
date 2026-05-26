module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { navy: '#121212', orange: '#ff8a00', pink: '#f72585' },
      boxShadow: { soft: '0 20px 50px rgba(7,21,47,.12)' }
    }
  },
  plugins: [require('@tailwindcss/forms')]
}
