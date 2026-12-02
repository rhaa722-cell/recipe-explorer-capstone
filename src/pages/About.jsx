export default function About() {
  return (
    <section className="max-w-2xl">
      <h2 className="text-xl font-semibold">About Recipe Explorer</h2>
      <p className="mt-3 text-sm">
        Recipe Explorer helps you browse recipes from around the world, save your favorites and
        submit your own. It was built as a capstone project to practise building a complete,
        multi-page frontend app.
      </p>

      <h3 className="text-lg font-semibold mt-6">Built with</h3>
      <ul className="list-disc pl-5 mt-2 text-sm space-y-1">
        <li>React and Vite</li>
        <li>React Router for pages and navigation</li>
        <li>Zustand for global state (recipes, favorites, filters)</li>
        <li>Tailwind CSS for styling, with a dark mode toggle</li>
        <li>The DummyJSON Recipes API for data</li>
      </ul>

      <h3 className="text-lg font-semibold mt-6">Pages</h3>
      <ul className="list-disc pl-5 mt-2 text-sm space-y-1">
        <li>Recipes: search and filter the list</li>
        <li>Recipe detail: ingredients and instructions</li>
        <li>Favorites: the recipes you saved</li>
        <li>Submit a Recipe: a validated form</li>
        <li>About: this page</li>
      </ul>
    </section>
  );
}