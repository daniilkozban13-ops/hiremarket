// Настройки Vite — сборщика фронта.
// Vite делает две вещи:
//   npm run dev   — запускает сервер разработки на http://localhost:5173
//                   и обновляет страницу сразу после сохранения файла;
//   npm run build — собирает весь код в несколько маленьких файлов в папке dist/,
//                   которые потом кладут на настоящий сервер.

// Плагин, который учит Vite понимать React (JSX) и горячую перезагрузку
import react from '@vitejs/plugin-react'
// defineConfig ничего не делает сам, он нужен, чтобы VS Code подсказывал настройки
import { defineConfig } from 'vite'

// Документация: https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
