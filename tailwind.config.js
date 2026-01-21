/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Deep Space Black
        'space-black': '#0a0a0a',
        'space-dark': '#121212',
        
        // Navy Blue
        'navy-900': '#0a192f',
        'navy-800': '#112240',
        'navy-700': '#172a4c',
        
        // Electric Blue
        'electric-blue': '#64ffda',
        'electric-blue-light': '#7ae7f0',
        'electric-blue-dark': '#00bcd4',
        
        // Neon Cyan
        'neon-cyan': '#00e5ff',
        'neon-cyan-light': '#6efff0',
        
        // AI Purple
        'ai-purple': '#9d4edd',
        'ai-purple-light': '#c77dff',
        'ai-purple-dark': '#7b2cbf',
        
        // Solar Yellow
        'solar-yellow': '#ffd43b',
        'solar-yellow-light': '#ffe873',
        'solar-yellow-dark': '#f9c74f',
        
        // Success Green
        'success-green': '#2ecc71',
        'success-green-light': '#58d68d',
        'success-green-dark': '#27ae60',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'glow': '0 0 15px rgba(100, 255, 218, 0.5)',
        'neon': '0 0 10px rgba(0, 229, 255, 0.7), 0 0 20px rgba(0, 229, 255, 0.4)',
      },
      backdropBlur: {
        'xs': '2px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(100, 255, 218, 0.5)' },
          '50%': { boxShadow: '0 0 30px rgba(100, 255, 218, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}