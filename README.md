# ✳ Retos C# → React

30 aplicaciones de consola escritas en **C#** convertidas en mini apps web interactivas con **React + Vite**.

## ✨ Funcionalidades

- **Menú dinámico**: la barra lateral se genera sola a partir de la lista de ejercicios, agrupada por categoría y plegable.
- **Buscador** en vivo (sin importar tildes) + **buscador rápido** con `Ctrl + K` navegable con flechas.
- **Filtros** por categoría, favoritos y orden (número, A→Z, pendientes primero).
- **Favoritos ⭐ y progreso** guardados en el navegador con `localStorage`.
- **Reto sorpresa 🎲**, tema **claro/oscuro**, animaciones y confeti 🎉.
- Cada reto tiene enunciado, formulario, resultado visual (barras, tablas, gráfica de la parábola, triángulo…) y una pestaña con el **código C# original**.
- Diseño **responsive** (móvil, tablet y escritorio).

## 🧠 Conceptos de React usados

| Concepto | Dónde |
| --- | --- |
| `useState`, `useEffect`, `useMemo`, `useRef` | Formularios, filtros, buscador |
| Hook personalizado | `src/hooks/useLocalStorage.js` |
| Context API (`createContext`, `useContext`) | `src/App.jsx` (favoritos, progreso, tema) |
| React Router (`HashRouter`, `useParams`, `NavLink`) | Navegación entre retos |
| Renderizado de listas y condicional | Tarjetas, menú, resultados |
| Prop `key` para reiniciar componentes | `src/pages/ExercisePage.jsx` |
| Componentes reutilizables | `Inputs`, `ResultView`, `CodeBlock`, `Confetti` |

## 📁 Estructura

```
src/
├── data/exercises.js     ← los 30 ejercicios (entradas + lógica)
├── data/search.js        ← función de búsqueda
├── csharp.json           ← código C# original de cada ejercicio
├── components/           ← Sidebar, CommandPalette, Inputs, ResultView, CodeBlock, Confetti
├── pages/                ← Home y ExercisePage
├── hooks/useLocalStorage.js
├── App.jsx · main.jsx · index.css
```

Para **agregar un reto nuevo** solo añade un objeto en `src/data/exercises.js`: el menú, el buscador y las tarjetas se actualizan solos.

## 🚀 Cómo ejecutarlo

```bash
npm install
npm run dev
```

Abre <http://localhost:5173>.

## 🌐 Publicarlo en GitHub Pages

1. Crea un repositorio en GitHub y sube el proyecto:
   ```bash
   git init
   git add .
   git commit -m "Retos C# convertidos a React"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/retos-csharp-react.git
   git push -u origin main
   ```
2. En GitHub ve a **Settings → Pages** y en *Source* elige **GitHub Actions**.
3. El workflow `.github/workflows/deploy.yml` construye y publica la app. Quedará en
   `https://TU-USUARIO.github.io/retos-csharp-react/`.

## 📝 Notas sobre la conversión

Algunos ejercicios se corrigieron respecto al código original (se explica dentro de cada reto):

- **Reto 03**: se usa 2% (el código usaba 0.2 = 20%).
- **Ejercicio 15**: se calcula el rango completo 20–400 usando `BigInt`.
- **Ejercicio 24**: fórmula de Herón corregida.
- **Ejercicio 26**: `4 / 3` en C# era división entera; aquí es decimal.
- Los ejercicios que pedían 50, 100, 130 o 400 datos aceptan una lista de cualquier tamaño con botón para generar datos aleatorios.
