/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3B82F6',
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
        },
        secondary: {
          light: '#6366F1',
          DEFAULT: '#6366F1',
          dark: '#4F46E5',
        },
        success: {
          light: '#22C55E',
          DEFAULT: '#22C55E',
          dark: '#16A34A',
        },
        warning: {
          light: '#F59E0B',
          DEFAULT: '#F59E0B',
          dark: '#D97706',
        },
        error: {
          light: '#EF4444',
          DEFAULT: '#EF4444',
          dark: '#DC2626',
        },
        background: {
          light: '#F8FAFC',
          DEFAULT: '#F8FAFC',
          dark: '#0F172A',
        },
        surface: {
          light: '#FFFFFF',
          DEFAULT: '#FFFFFF',
          dark: '#1E293B',
        },
        text: {
          primary: {
            light: '#1E293B',
            DEFAULT: '#1E293B',
            dark: '#F1F5F9',
          },
          secondary: {
            light: '#64748B',
            DEFAULT: '#64748B',
            dark: '#94A3B8',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}