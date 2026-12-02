import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="text-center py-10">
      <h2 className="text-xl font-semibold">Page not found</h2>
      <p className="mt-2 text-sm">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-block mt-4 border rounded px-3 py-1 text-sm">
        Back to recipes
      </Link>
    </section>
  );
}