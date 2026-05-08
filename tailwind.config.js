/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',
            600: '#2563eb',
            700: '#1d4ed8',
            800: '#1e40af',
            900: '#1e3a8a',
          },
          secondary: {
            500: '#8b5cf6',
            600: '#7c3aed',
            700: '#6d28d9',
          },
          accent: {
            500: '#14b8a6',
            600: '#0d9488',
          },
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        },
        animation: {
          float: 'float 6s ease-in-out infinite',
          'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        keyframes: {
          float: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' },
          },
        },
        backgroundImage: {
          'hero-pattern': "linear-gradient(135deg, rgba(37,99,235,0.9) 0%, rgba(124,58,237,0.85) 100%), url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
          'about-pattern': "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
        },
      },
    },
    plugins: [
      // In v4, plugins are loaded via CSS `@plugin` or still via config? 
      // We'll use CSS `@plugin` instead, so remove plugins from here. 
      // But keep for backward compatibility – it might work. 
      // For safety, we'll use `@plugin` in CSS.
    ],
  }