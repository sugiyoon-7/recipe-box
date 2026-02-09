import { create } from "zustand";
import { Recipe, CreateRecipeInput, UpdateRecipeInput, Difficulty } from "@/types/recipe";
import * as storage from "@/lib/storage";

export type SortOption = "latest" | "name" | "cookingTime";

interface RecipeState {
  recipes: Recipe[];
  searchQuery: string;
  selectedCategory: string | null;
  selectedDifficulty: Difficulty | null;
  sortBy: SortOption;
  favoritesOnly: boolean;
  loadRecipes: () => void;
  addRecipe: (input: CreateRecipeInput) => Recipe;
  removeRecipe: (id: string) => void;
  updateRecipe: (id: string, input: UpdateRecipeInput) => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setSelectedDifficulty: (difficulty: Difficulty | null) => void;
  setSortBy: (sort: SortOption) => void;
  setFavoritesOnly: (on: boolean) => void;
  resetFilters: () => void;
}

export const useRecipeStore = create<RecipeState>((set) => ({
  recipes: [],
  searchQuery: "",
  selectedCategory: null,
  selectedDifficulty: null,
  sortBy: "latest",
  favoritesOnly: false,

  loadRecipes: () => {
    set({ recipes: storage.getAllRecipes() });
  },

  addRecipe: (input) => {
    const recipe = storage.createRecipe(input);
    set((state) => ({ recipes: [...state.recipes, recipe] }));
    return recipe;
  },

  removeRecipe: (id) => {
    storage.deleteRecipe(id);
    set((state) => ({
      recipes: state.recipes.filter((r) => r.id !== id),
    }));
  },

  updateRecipe: (id, input) => {
    const updated = storage.updateRecipe(id, input);
    if (!updated) return;
    set((state) => ({
      recipes: state.recipes.map((r) => (r.id === id ? updated : r)),
    }));
  },

  toggleFavorite: (id) => {
    const updated = storage.toggleFavorite(id);
    if (!updated) return;
    set((state) => ({
      recipes: state.recipes.map((r) => (r.id === id ? updated : r)),
    }));
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  setSelectedDifficulty: (difficulty) => set({ selectedDifficulty: difficulty }),
  setSortBy: (sort) => set({ sortBy: sort }),
  setFavoritesOnly: (on) => set({ favoritesOnly: on }),
  resetFilters: () =>
    set({
      searchQuery: "",
      selectedCategory: null,
      selectedDifficulty: null,
      sortBy: "latest",
      favoritesOnly: false,
    }),
}));
