import { useMemo } from "react";
import { useRecipeStore, SortOption } from "@/store/useRecipeStore";
import { Recipe } from "@/types/recipe";

function sortRecipes(recipes: Recipe[], sortBy: SortOption): Recipe[] {
  const sorted = [...recipes];
  switch (sortBy) {
    case "latest":
      return sorted.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    case "name":
      return sorted.sort((a, b) => a.title.localeCompare(b.title, "ko"));
    case "cookingTime":
      return sorted.sort((a, b) => a.cookingTime - b.cookingTime);
    default:
      return sorted;
  }
}

export function useRecipes() {
  const {
    recipes,
    searchQuery,
    selectedCategory,
    selectedDifficulty,
    sortBy,
    favoritesOnly,
  } = useRecipeStore();

  const filteredRecipes = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    const filtered = recipes.filter((recipe) => {
      // 검색: 제목 + 설명 + 재료명
      const matchesSearch =
        !query ||
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.ingredients.some((ing) =>
          ing.name.toLowerCase().includes(query)
        );

      const matchesCategory =
        !selectedCategory || recipe.category === selectedCategory;

      const matchesDifficulty =
        !selectedDifficulty || recipe.difficulty === selectedDifficulty;

      const matchesFavorite = !favoritesOnly || recipe.isFavorite;

      return matchesSearch && matchesCategory && matchesDifficulty && matchesFavorite;
    });

    return sortRecipes(filtered, sortBy);
  }, [recipes, searchQuery, selectedCategory, selectedDifficulty, sortBy, favoritesOnly]);

  const activeFilterCount = [
    selectedCategory,
    selectedDifficulty,
    favoritesOnly,
    sortBy !== "latest",
  ].filter(Boolean).length;

  return {
    recipes: filteredRecipes,
    total: recipes.length,
    filteredCount: filteredRecipes.length,
    activeFilterCount,
  };
}
