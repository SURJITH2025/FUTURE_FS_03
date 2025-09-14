module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './pages/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryStart: '#6A5CFF',
        primaryEnd: '#FF6A88',
        accent: '#00C2A8',
        warm: '#FFC857',
        dark: '#0B1020',
        light: '#F6F8FB'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    }
  },
  plugins: []
}
