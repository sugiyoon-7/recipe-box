"use client";

import { memo } from "react";
import { useRecipeStore } from "@/store/useRecipeStore";

function SearchBarInner() {
  const { searchQuery, setSearchQuery } = useRecipeStore();

  return (
    <div className="relative">
      {/* 돋보기 아이콘 */}
      <svg
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>

      <input
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="레시피 이름 또는 재료로 검색..."
        className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 min-h-[44px]"
        aria-label="레시피 검색"
      />

      {/* 지우기 버튼 */}
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:text-gray-600"
          aria-label="검색어 지우기"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}

const SearchBar = memo(SearchBarInner);
export default SearchBar;
