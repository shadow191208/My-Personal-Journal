export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        glass: 'rgba(255, 255, 255, 0.1)',
        'glass-dark': 'rgba(0, 0, 0, 0.1)',
      },
      backdropBlur: {
        md: '12px',
      },
      backgroundColor: {
        'glass-light': 'rgba(255, 255, 255, 0.05)',
      }
    },
  },
  plugins: [],
}
