export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      colors: {
        food: {
          green: '#16a34a',
          dark: '#1f2937',
          soft: '#f3f4f6',
        },
      },
    },
  },
  plugins: [],
};
