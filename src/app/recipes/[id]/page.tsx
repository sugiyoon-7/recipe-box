"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useRecipeStore } from "@/store/useRecipeStore";
import { formatCookingTime } from "@/lib/utils";
import ImageSlider from "@/components/recipe/ImageSlider";
import IngredientChecklist from "@/components/recipe/IngredientChecklist";
import CookingSteps from "@/components/recipe/CookingSteps";

export default function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const loadRecipes = useRecipeStore((state) => state.loadRecipes);
  const recipe = useRecipeStore((state) =>
    state.recipes.find((r) => r.id === id)
  );
  const removeRecipe = useRecipeStore((state) => state.removeRecipe);
  const toggleFavorite = useRecipeStore((state) => state.toggleFavorite);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  /* ── 로딩 / 404 ── */
  if (!recipe) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-gray-400" role="status">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p>레시피를 찾을 수 없습니다.</p>
        <Link href="/" className="text-sm text-orange-500 hover:text-orange-600 min-h-[44px] flex items-center">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const handleDelete = () => {
    removeRecipe(recipe.id);
    router.push("/");
  };

  const difficultyColor: Record<string, string> = {
    쉬움: "bg-green-100 text-green-700",
    보통: "bg-yellow-100 text-yellow-700",
    어려움: "bg-red-100 text-red-700",
  };

  return (
    <div className="mx-auto max-w-2xl pb-24 md:pb-12">
      {/* 뒤로가기 */}
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 min-h-[44px]"
        aria-label="레시피 목록으로 돌아가기"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        목록으로
      </Link>

      {/* ── 1. 이미지 슬라이더 ── */}
      <ImageSlider images={recipe.images} title={recipe.title} />

      {/* ── 2. 제목 + 메타 영역 ── */}
      <div className="mt-6">
        {/* 카테고리 + 즐겨찾기 */}
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
            {recipe.category}
          </span>
          <button
            onClick={() => toggleFavorite(recipe.id)}
            className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-gray-100"
            aria-label={recipe.isFavorite ? "즐겨찾기 해제" : "즐겨찾기 추가"}
            aria-pressed={recipe.isFavorite}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill={recipe.isFavorite ? "#ef4444" : "none"}
              stroke={recipe.isFavorite ? "#ef4444" : "#d1d5db"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        <h1 className="mb-2 text-2xl font-bold text-gray-900 sm:text-3xl">
          {recipe.title}
        </h1>
        <p className="mb-5 leading-relaxed text-gray-500">
          {recipe.description}
        </p>

        {/* 메타 카드 3개 */}
        <div className="grid grid-cols-3 gap-3" role="list" aria-label="레시피 정보">
          <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white py-4" role="listitem">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className="text-xs text-gray-400">조리시간</span>
            <span className="mt-0.5 text-sm font-bold text-gray-800">
              {formatCookingTime(recipe.cookingTime)}
            </span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white py-4" role="listitem">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1.5" aria-hidden="true">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <span className="text-xs text-gray-400">난이도</span>
            <span
              className={`mt-0.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${difficultyColor[recipe.difficulty] ?? "bg-gray-100 text-gray-600"}`}
            >
              {recipe.difficulty}
            </span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-gray-200 bg-white py-4" role="listitem">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-1.5" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span className="text-xs text-gray-400">분량</span>
            <span className="mt-0.5 text-sm font-bold text-gray-800">
              {recipe.servings}인분
            </span>
          </div>
        </div>
      </div>

      {/* 구분선 */}
      <hr className="my-8 border-gray-200" />

      {/* ── 3. 재료 (체크박스) ── */}
      <IngredientChecklist ingredients={recipe.ingredients} />

      <hr className="my-8 border-gray-200" />

      {/* ── 4. 조리 단계 ── */}
      <CookingSteps steps={recipe.steps} />

      <hr className="my-8 border-gray-200" />

      {/* ── 5. 수정 / 삭제 버튼 (데스크톱) ── */}
      <div className="hidden md:flex gap-3">
        <Link
          href={`/recipes/${recipe.id}/edit`}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 min-h-[48px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          수정하기
        </Link>

        {showDeleteConfirm ? (
          <div className="flex flex-1 gap-2">
            <button
              onClick={handleDelete}
              className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-600 min-h-[48px]"
            >
              확인
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 min-h-[48px]"
            >
              취소
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 min-h-[48px]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
            삭제하기
          </button>
        )}
      </div>

      {/* ── 모바일 하단 고정 액션 바 ── */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-gray-200 bg-white/95 p-3 backdrop-blur-sm md:hidden">
        <div className="flex gap-2">
          <Link
            href={`/recipes/${recipe.id}/edit`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 min-h-[48px]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            수정
          </Link>

          {showDeleteConfirm ? (
            <>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-red-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-600 min-h-[48px]"
              >
                삭제 확인
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 min-h-[48px]"
              >
                취소
              </button>
            </>
          ) : (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white py-3 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 min-h-[48px]"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              삭제
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
