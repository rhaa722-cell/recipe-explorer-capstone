import { Link } from "react-router-dom";
import { useStore } from "../store";
import RecipeCard from "../components/RecipeCard";

export default function Favorites() {
  const recipes = useStore((s) => s.recipes);
  const favorites = useStore((s) => s.favorites);

  const favRecipes = recipes.filter((r) => favorites.includes(r.id));

  if (favRecipes.length === 0) {
    return (
      <section className="text-center py-10">
        <h2 className="text-xl font-semibold">No favorites yet</h2>
        <p className="mt-2 text-sm">
          Tap the heart on any recipe to save it here.
        </p>
        <Link to="/" className="inline-block mt-4 border rounded px-3 py-1 text-sm">
          Browse recipes
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">
        Your favorites ({favRecipes.length})
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {favRecipes.map((recipe, i) => (
          <RecipeCard key={recipe.id} recipe={recipe} priority={i < 4} />
        ))}
      </div>
    </section>
  );
}