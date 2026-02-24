/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './plugins/**/*.{js,ts}'
  ],
  theme: {
    extend: {
      colors: {
        // Pulled from https://socialbu.com/css/new-main.css (:root CSS variables)
        socialbu: {
          // core
          primary: '#0557f0',
          secondary: '#d5e1f6',
          light: '#f9fafc',
          dark: '#040712',
          gray: '#3a4351',
          grayDark: '#101724',

          // semantic
          success: '#0b8237',
          danger: '#db1144',
          warning: '#c44800',
          info: '#4d3bf5',

          // extended brand palette
          blue: '#0557f0',
          indigo: '#6610f2',
          purple: '#6f42c1',
          pink: '#e83e8c',
          red: '#db1144',
          orange: '#fd7e14',
          yellow: '#c44800',
          green: '#0b8237',
          teal: '#20c997',
          cyan: '#0286f9',
          white: '#ffffff'
        }
      }
    }
  },
  plugins: []
}
