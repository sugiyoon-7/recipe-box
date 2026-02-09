"use client";

import { memo } from "react";
import { Category } from "@/types/recipe";
import { useRecipeStore } from "@/store/useRecipeStore";

const CATEGORIES: Category[] = [
  "한식", "양식", "중식", "일식", "디저트", "음료", "기타",
];

function CategoryFilterInner() {
  const { selectedCategory, setSelectedCategory } = useRecipeStore();

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="카테고리 필터">
      <button
        onClick={() => setSelectedCategory(null)}
        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors min-h-[44px] ${
          selectedCategory === null
            ? "bg-orange-500 text-white shadow-sm"
            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
        }`}
        aria-pressed={selectedCategory === null}
      >
        전체
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() =>
            setSelectedCategory(selectedCategory === cat ? null : cat)
          }
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors min-h-[44px] ${
            selectedCategory === cat
              ? "bg-orange-500 text-white shadow-sm"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
          aria-pressed={selectedCategory === cat}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

const CategoryFilter = memo(CategoryFilterInner);
export default CategoryFilter;
