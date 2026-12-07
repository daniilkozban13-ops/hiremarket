// Точка входа фронта — как main.go в Go: отсюда всё начинается.
// Задача файла одна: найти пустой <div id="root"> из index.html
// и нарисовать в нём главный компонент App. Больше здесь ничего не пишем.

// Как читать import:
//   import { ЧТО } from 'ОТКУДА'  — «возьми ЧТО по имени из ОТКУДА».
//   'react', 'react-dom/client'   — без точки в начале: библиотека из node_modules;
//   './App.tsx', './index.css'    — с ./ в начале: наш файл в этой же папке
//                                    (./ значит «здесь, рядом»).
//   import App from './App.tsx'   — без фигурных скобок: берём то, что файл
//                                    отдаёт «по умолчанию» (export default).
//   import './index.css'          — без ЧТО и from: просто «подключи этот файл».

// StrictMode — «строгий режим» React: в разработке он нарочно запускает
// компоненты дважды и громко предупреждает о подозрительном коде.
// На готовый сайт для пользователей это не влияет.
import { StrictMode } from 'react'
// createRoot — функция, которая подключает React к элементу страницы
import { createRoot } from 'react-dom/client'
// Общие стили для всего сайта (шрифт, фон). Импорт CSS работает благодаря Vite
import './index.css'
// Наш главный компонент из файла App.tsx
import App from './App.tsx'

// document.getElementById('root') — находим пустую коробку из index.html.
// Восклицательный знак ! говорит TypeScript: «элемент точно есть, не null».
// Мы уверены, потому что сами написали <div id="root"> в index.html.
createRoot(document.getElementById('root')!).render(
  // <App /> — «нарисуй компонент App». Так компоненты используются внутри JSX
  <StrictMode>
    <App />
  </StrictMode>,
)
