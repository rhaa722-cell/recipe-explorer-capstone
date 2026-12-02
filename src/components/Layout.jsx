import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useStore } from "../store";

const linkClass = ({ isActive }) =>
  `border rounded px-3 py-1 text-sm ${isActive ? "nav-active" : ""}`;

function getInitialDark() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
  } catch {
    // ignore storage errors
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export default function Layout() {
  const location = useLocation();
  const favCount = useStore((s) => s.favorites.length);
  const usingSample = useStore((s) => s.usingSample);
  const fetchRecipes = useStore((s) => s.fetchRecipes);
  const [toast, setToast] = useState(null);
  const [dark, setDark] = useState(getInitialDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [dark]);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">
          <Link to="/">Recipe Explorer 🍲</Link>
        </h1>
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          aria-pressed={dark}
          className="border rounded px-3 py-1 text-sm"
        >
          {dark ? "☀️ Light mode" : "🌙 Dark mode"}
        </button>
      </header>

      <nav aria-label="Main" className="flex flex-wrap gap-2 mb-4">
        <NavLink to="/" end className={linkClass}>
          Recipes
        </NavLink>
        <NavLink to="/favorites" className={linkClass}>
          Favorites ({favCount})
        </NavLink>
        <NavLink to="/submit" className={linkClass}>
          Submit a Recipe
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
      </nav>

      {usingSample && (
        <div role="status" className="mb-4 rounded border px-3 py-2 text-sm">
          Showing sample recipes because the live recipe API could not be reached.{" "}
          <button type="button" onClick={fetchRecipes} className="underline">
            Try again
          </button>
        </div>
      )}

      <main id="main">
        <div key={location.pathname} className="page-enter">
          <Outlet context={{ showToast }} />
        </div>
      </main>

      {toast && (
        <div
          role="alert"
          className={`fixed top-4 right-4 px-4 py-3 rounded shadow text-white ${
            toast.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}