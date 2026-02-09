"use client";

import { memo } from "react";
import { Difficulty } from "@/types/recipe";
import { useRecipeStore, SortOption } from "@/store/useRecipeStore";

const DIFFICULTIES: { value: Difficulty; label: string; color: string }[] = [
  { value: "쉬움", label: "쉬움", color: "bg-green-100 text-green-700 border-green-300" },
  { value: "보통", label: "보통", color: "bg-yellow-100 text-yellow-700 border-yellow-300" },
  { value: "어려움", label: "어려움", color: "bg-red-100 text-red-700 border-red-300" },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "latest", label: "최신순" },
  { value: "name", label: "이름순" },
  { value: "cookingTime", label: "조리시간순" },
];

function FilterBarInner() {
  const {
    selectedDifficulty,
    setSelectedDifficulty,
    sortBy,
    setSortBy,
    favoritesOnly,
    setFavoritesOnly,
    resetFilters,
    selectedCategory,
  } = useRecipeStore();

  const hasActiveFilters =
    selectedCategory || selectedDifficulty || favoritesOnly || sortBy !== "latest";

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3" role="toolbar" aria-label="레시피 필터 옵션">
      {/* ── 난이도 필터 ── */}
      <div className="flex items-center gap-1.5" role="group" aria-label="난이도 필터">
        <span className="mr-1 text-xs font-semibold text-gray-500" id="difficulty-label">난이도</span>
        {DIFFICULTIES.map((d) => (
          <button
            key={d.value}
            onClick={() =>
              setSelectedDifficulty(
                selectedDifficulty === d.value ? null : d.value
              )
            }
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors min-h-[44px] ${
              selectedDifficulty === d.value
                ? d.color
                : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50"
            }`}
            aria-pressed={selectedDifficulty === d.value}
            aria-describedby="difficulty-label"
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* ── 정렬 ── */}
      <div className="flex items-center gap-1.5">
        <svg
          className="text-gray-400"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="6" x2="13" y2="6" />
          <line x1="4" y1="12" x2="17" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
        <label htmlFor="sort-select" className="sr-only">정렬 기준</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="rounded-lg border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-600 focus:border-orange-500 focus:outline-none min-h-[44px]"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* ── 즐겨찾기 토글 ── */}
      <button
        onClick={() => setFavoritesOnly(!favoritesOnly)}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors min-h-[44px] ${
          favoritesOnly
            ? "border-red-300 bg-red-50 text-red-600"
            : "border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50"
        }`}
        aria-pressed={favoritesOnly}
        aria-label={favoritesOnly ? "즐겨찾기 필터 해제" : "즐겨찾기만 보기"}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={favoritesOnly ? "#ef4444" : "none"}
          stroke={favoritesOnly ? "#ef4444" : "currentColor"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        즐겨찾기
      </button>

      {/* ── 필터 초기화 ── */}
      {hasActiveFilters && (
        <button
          onClick={resetFilters}
          className="ml-auto text-xs font-medium text-gray-400 underline-offset-2 hover:text-gray-600 hover:underline min-h-[44px]"
          aria-label="모든 필터 초기화"
        >
          필터 초기화
        </button>
      )}
    </div>
  );
}

const FilterBar = memo(FilterBarInner);
export default FilterBar;
