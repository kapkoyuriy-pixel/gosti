/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Кольори за запитом користувача
        turquoise: "#00f2fe", // Бірюзовий для Гостей
        purpleNeon: "#a855f7", // Фіолетовий для Служіння
        darkBg: "#050505",    // Глибокий чорний для фону
      },
      boxShadow: {
        // Спеціальні ефекти світіння
        'glow-turquoise': '0 0 20px rgba(0, 242, 254, 0.4)',
        'glow-purple': '0 0 20px rgba(168, 85, 247, 0.4)',
      }
    },
  },
  plugins: [],
}