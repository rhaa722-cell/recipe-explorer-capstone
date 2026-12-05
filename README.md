# Recipe Explorer (Capstone) 🍲

**Live demo:** https://recipe-explorer-capstone.vercel.app

A multi-page React app to browse and search recipes, view full details, save favorites and submit your own recipes.

## Features
- 5 pages with client-side routing: Recipes, Recipe detail, Favorites, Submit a Recipe, About
- Live data from the DummyJSON Recipes API, with loading skeletons, empty states and error states with retry
- Built-in sample recipes as a fallback if the API cannot be reached
- Global state with Zustand (recipes, favorites, search and filters)
- Validated submit form with success and error toasts
- Dark mode (remembered between visits) and gentle animations that respect "reduced motion"
- Responsive on mobile and desktop

## Tech stack
React (Vite), React Router, Zustand, Tailwind CSS, deployed on Vercel

## Architecture overview
```
src/
  App.jsx            Router setup, fetches recipes once on load
  store.js           Zustand store: recipes, favorites, filters, loading and error state
  theme.css          Dark mode, animations, skip link
  components/
    Layout.jsx       Header, navigation, dark mode toggle, toasts, page transition
    SearchBar.jsx    Search, cuisine filter, favorites filter
    RecipeList.jsx   Grid with skeleton, empty and error states
    RecipeCard.jsx   One recipe card (links to its detail page)
    RecipeForm.jsx   Validated submit form
  pages/
    Home.jsx, RecipeDetail.jsx, Favorites.jsx, Submit.jsx, About.jsx, NotFound.jsx
```

**Routes**
| Path | Page |
|------|------|
| `/` | Recipes (search and filter) |
| `/recipe/:id` | Recipe detail |
| `/favorites` | Saved recipes |
| `/submit` | Submit a recipe |
| `/about` | About |

**Data flow:** `App` calls `fetchRecipes()` once. The result is kept in the Zustand store, and every page reads from the store, so there is no prop drilling. If the request fails or returns nothing, the store switches to sample recipes and the layout shows a notice with a retry button.

## Accessibility audit
Checked with Lighthouse / PageSpeed Insights (mobile):

| Category | Score |
|----------|-------|
| Performance | 84 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Accessibility work: skip link, `main` and `nav` landmarks, labelled form fields and buttons, meaningful image alt text, visible focus, and animations disabled for users who prefer reduced motion.

## Setup
1. `git clone https://github.com/rhaa722-cell/recipe-explorer-capstone.git`
2. `npm install`
3. Copy `.env.example` to `.env` and set `VITE_API_URL=https://dummyjson.com/recipes?limit=50`
4. `npm run dev`
5. Build: `npm run build` 