// Палитра Tailwind в стиле «Питание + тренировки» (фиолетово-зелёная тема)
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'] },
      colors: {
        'app-bg': '#f4f0fa',
        'card-bg': '#ffffff',
        'dark-charcoal': '#241b35',
        'text-secondary': '#6e6780',
        'accent-purple': '#EEE9F8',
        'accent-green': '#E8F2D2',
        'accent-beige': '#F3EEFB',
        purple: { 400: '#9C86D2', 500: '#8C74C6', 600: '#6A54A3' },
        green: { 600: '#3F7C0D' },
        orange: { 400: '#6AA201' },
      },
      borderRadius: { '4xl': '28px', '5xl': '2.5rem' },
    },
  },
};
