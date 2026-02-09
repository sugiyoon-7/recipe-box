"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import SearchBar from "@/components/common/SearchBar";
import CategoryFilter from "@/components/common/CategoryFilter";
import FilterBar from "@/components/common/FilterBar";
import RecipeCard from "@/components/recipe/RecipeCard";
import StorageWarning from "@/components/common/StorageWarning";
import { useRecipes } from "@/hooks/useRecipes";
import { useRecipeStore } from "@/store/useRecipeStore";

const PAGE_SIZE = 12;

export default function Home() {
  const loadRecipes = useRecipeStore((state) => state.loadRecipes);
  const { recipes, total, filteredCount, activeFilterCount } = useRecipes();
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  // 필터 변경 시 visibleCount 리셋
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeFilterCount, filteredCount]);

  // IntersectionObserver 기반 무한 스크롤
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, recipes.length));
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [recipes.length]);

  const isFiltered = activeFilterCount > 0 || useRecipeStore.getState().searchQuery;
  const visibleRecipes = recipes.slice(0, visibleCount);
  const hasMore = visibleCount < recipes.length;

  return (
    <div className="pb-20 md:pb-0">
      {/* 저장 공간 경고 */}
      <StorageWarning />

      {/* 헤더 영역 */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            나의 레시피 보관함
          </h1>
          <p className="mt-1 text-sm text-gray-500" aria-live="polite">
            {isFiltered
              ? `${total}개 중 ${filteredCount}개 표시`
              : `총 ${total}개의 레시피`}
          </p>
        </div>
        <Link
          href="/recipes/new"
          className="hidden sm:inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 min-h-[44px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          레시피 추가
        </Link>
      </div>

      {/* 검색 + 필터 영역 */}
      <div className="mb-6 space-y-3" role="search" aria-label="레시피 검색 및 필터">
        <SearchBar />
        <CategoryFilter />
        <FilterBar />
      </div>

      {/* 레시피 그리드 */}
      {recipes.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-gray-200 py-20 text-center" role="status">
          <div className="mx-auto mb-4 text-gray-300" aria-hidden="true">
            {isFiltered ? (
              <svg className="mx-auto" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            ) : (
              <svg className="mx-auto" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
                <path d="M9 21h6" />
                <path d="M10 21a2 2 0 0 0 4 0" />
              </svg>
            )}
          </div>
          {isFiltered ? (
            <>
              <p className="text-gray-400">
                조건에 맞는 레시피가 없습니다.
              </p>
              <button
                onClick={() => useRecipeStore.getState().resetFilters()}
                className="mt-4 inline-block rounded-lg border border-gray-300 px-6 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 min-h-[44px]"
              >
                필터 초기화
              </button>
            </>
          ) : (
            <>
              <p className="text-gray-400">
                아직 레시피가 없습니다.
                <br />
                첫 번째 레시피를 추가해보세요!
              </p>
              <Link
                href="/recipes/new"
                className="mt-4 inline-block rounded-lg bg-orange-500 px-6 py-2 text-sm font-medium text-white hover:bg-orange-600 min-h-[44px] leading-[44px]"
              >
                레시피 추가하기
              </Link>
            </>
          )}
        </div>
      ) : (
        <>
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
            aria-label="레시피 목록"
          >
            {visibleRecipes.map((recipe) => (
              <div key={recipe.id} role="listitem">
                <RecipeCard recipe={recipe} />
              </div>
            ))}
          </div>

          {/* 무한 스크롤 센티널 */}
          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center py-8">
              <div className="h-8 w-8 animate-spin rounded-full border-3 border-gray-200 border-t-orange-500" role="status" aria-label="더 많은 레시피 로딩 중" />
            </div>
          )}

          {/* 로드 완료 표시 */}
          {!hasMore && recipes.length > PAGE_SIZE && (
            <p className="py-8 text-center text-sm text-gray-400" role="status">
              모든 레시피를 불러왔습니다 ({recipes.length}개)
            </p>
          )}
        </>
      )}

      {/* 모바일 하단 고정 액션 버튼 */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-gray-200 bg-white/95 p-3 backdrop-blur-sm md:hidden">
        <Link
          href="/recipes/new"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-orange-600 min-h-[48px]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          새 레시피 추가
        </Link>
      </div>
    </div>
  );
}
