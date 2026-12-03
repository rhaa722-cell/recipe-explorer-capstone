# Case Study: Recipe Explorer

## The problem
People who want to cook something often scroll through long, cluttered recipe sites. I wanted a simple app where you can search recipes, open one to see ingredients and steps, save favorites, and add your own, all in a fast, clean interface that works on phones.

## Tech choices and why
- **React + Vite:** a component-based UI with very fast development and builds.
- **React Router:** real pages and shareable links (for example `/recipe/5`) instead of switching tabs in one screen.
- **Zustand:** small and simple global state. Recipes, favorites and filters are shared by many pages, so this avoids prop drilling without the setup that Redux needs.
- **Tailwind CSS:** consistent spacing and styling quickly, with a few plain CSS rules for dark mode and animations.
- **Vercel:** one-click deployment from GitHub, with environment variables for the API address.

## One challenge and how I solved it
On my own network the recipe API sometimes could not be reached, so the page showed an error even though the app was fine. Because an app that shows nothing feels broken, I changed the store so that if the request fails or returns no data, it falls back to a small set of built-in sample recipes. A notice at the top explains this and has a "Try again" button. The "Simulate Error" button still shows the real error screen, so the error state can be demonstrated. This made the app dependable on slow or blocked connections.

## What I learned
Handling failure states (loading, empty, error, fallback) matters as much as the happy path. I also learned to give small details real attention: keyboard access, readable dark mode, and respecting users who prefer less motion. 
