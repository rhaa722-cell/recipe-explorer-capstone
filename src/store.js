import { create } from "zustand";

const URL = import.meta.env.VITE_API_URL || "https://dummyjson.com/recipes?limit=50";

// Simple placeholder picture, so sample recipes work even without internet
const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="112"><rect width="100%" height="100%" fill="#fde68a"/><text x="50%" y="62%" font-size="44" text-anchor="middle">🍲</text></svg>'
  );

// Shown only when the live API cannot be reached
const sampleRecipes = [
  {
    id: 1, name: "Classic Margherita Pizza", cuisine: "Italian", rating: 4.6,
    difficulty: "Easy", prepTimeMinutes: 20, cookTimeMinutes: 15, servings: 4,
    caloriesPerServing: 300, image: placeholder,
    ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Fresh basil leaves"],
    instructions: ["Preheat the oven to 220°C.", "Roll out the dough and spread the sauce.", "Add mozzarella and bake for 12-15 minutes.", "Top with basil and serve."],
  },
  {
    id: 2, name: "Chicken Biryani", cuisine: "Pakistani", rating: 5,
    difficulty: "Medium", prepTimeMinutes: 30, cookTimeMinutes: 45, servings: 6,
    caloriesPerServing: 550, image: placeholder,
    ingredients: ["Basmati rice", "Chicken pieces", "Yogurt", "Biryani masala", "Fried onions"],
    instructions: ["Marinate the chicken in yogurt and spices.", "Parboil the rice.", "Layer chicken and rice in a pot.", "Cook on low heat (dum) for 30 minutes."],
  },
  {
    id: 3, name: "Chocolate Chip Cookies", cuisine: "American", rating: 4.9,
    difficulty: "Easy", prepTimeMinutes: 15, cookTimeMinutes: 10, servings: 12,
    caloriesPerServing: 180, image: placeholder,
    ingredients: ["Flour", "Butter", "Brown sugar", "Eggs", "Chocolate chips"],
    instructions: ["Cream the butter and sugar.", "Mix in the eggs and flour.", "Fold in the chocolate chips.", "Bake at 180°C for 10 minutes."],
  },
  {
    id: 4, name: "Chicken Karahi", cuisine: "Pakistani", rating: 4.8,
    difficulty: "Medium", prepTimeMinutes: 15, cookTimeMinutes: 30, servings: 4,
    caloriesPerServing: 420, image: placeholder,
    ingredients: ["Chicken", "Tomatoes", "Ginger garlic paste", "Green chillies", "Karahi masala"],
    instructions: ["Fry the ginger garlic paste with the chicken.", "Add tomatoes and spices.", "Cook until the oil separates.", "Garnish with ginger and green chillies."],
  },
  {
    id: 5, name: "Vegetarian Stir-Fry", cuisine: "Asian", rating: 4.7,
    difficulty: "Easy", prepTimeMinutes: 15, cookTimeMinutes: 10, servings: 2,
    caloriesPerServing: 250, image: placeholder,
    ingredients: ["Broccoli", "Bell peppers", "Carrots", "Soy sauce", "Garlic"],
    instructions: ["Heat oil in a wok.", "Stir-fry the garlic and vegetables on high heat.", "Add soy sauce and toss for 2 minutes.", "Serve hot with rice."],
  },
  {
    id: 6, name: "Mango Salsa Chicken", cuisine: "Mexican", rating: 4.9,
    difficulty: "Easy", prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4,
    caloriesPerServing: 320, image: placeholder,
    ingredients: ["Chicken breasts", "Ripe mango", "Red onion", "Lime", "Coriander"],
    instructions: ["Season and grill the chicken.", "Dice the mango and onion, then mix with lime and coriander.", "Spoon the salsa over the chicken and serve."],
  },
];

export const useStore = create((set, get) => ({
  recipes: [],
  loading: true,
  error: null,
  usingSample: false,
  search: "",
  cuisine: "All",
  showFavs: false,
  favorites: [],
  simulateError: false,

  fetchRecipes: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(get().simulateError ? URL + "-broken" : URL);
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      // An empty or unexpected response counts as a failure too
      if (!Array.isArray(data.recipes) || data.recipes.length === 0) {
        throw new Error("No recipes returned");
      }
      set({ recipes: data.recipes, usingSample: false });
    } catch (e) {
      if (get().simulateError) {
        // Demo button: show the real error screen
        set({ error: "Oops! Something went wrong while loading data." });
      } else {
        // Live API unreachable or empty: fall back to the built-in sample recipes
        set({ recipes: sampleRecipes, usingSample: true });
      }
    } finally {
      set({ loading: false });
    }
  },

  setSearch: (search) => set({ search }),
  setCuisine: (cuisine) => set({ cuisine }),
  toggleShowFavs: () => set((s) => ({ showFavs: !s.showFavs })),
  clearFilters: () => set({ search: "", cuisine: "All", showFavs: false }),
  toggleFavorite: (id) =>
    set((s) => ({
      favorites: s.favorites.includes(id)
        ? s.favorites.filter((f) => f !== id)
        : [...s.favorites, id],
    })),
  toggleSimulateError: () => {
    set((s) => ({ simulateError: !s.simulateError }));
    get().fetchRecipes();
  },
}));