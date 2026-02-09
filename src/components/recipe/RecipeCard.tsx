"use client";

import { memo, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Recipe } from "@/types/recipe";
import { formatCookingTime } from "@/lib/utils";
import { useRecipeStore } from "@/store/useRecipeStore";

interface RecipeCardProps {
  recipe: Recipe;
}

function RecipeCardInner({ recipe }: RecipeCardProps) {
  const toggleFavorite = useRecipeStore((state) => state.toggleFavorite);
  const thumbnail = recipe.images[0];

  const handleToggleFavorite = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      toggleFavorite(recipe.id);
    },
    [toggleFavorite, recipe.id]
  );

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
      {/* 썸네일 */}
      <Link href={`/recipes/${recipe.id}`} className="block" aria-label={`${recipe.title} 레시피 보기`}>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={`${recipe.title} 요리 사진`}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl text-gray-300" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
                <path d="M9 21h6" />
                <path d="M10 21a2 2 0 0 0 4 0" />
              </svg>
            </div>
          )}

          {/* 카테고리 뱃지 - 썸네일 좌상단 */}
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-700 shadow-sm backdrop-blur-sm">
            {recipe.category}
          </span>

          {/* 조리시간 뱃지 - 썸네일 우하단 */}
          <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span aria-label={`조리시간 ${formatCookingTime(recipe.cookingTime)}`}>
              {formatCookingTime(recipe.cookingTime)}
            </span>
          </span>
        </div>
      </Link>

      {/* 카드 본문 */}
      <div className="p-4">
        <div className="mb-1 flex items-start justify-between gap-2">
          <Link href={`/recipes/${recipe.id}`} className="min-w-0 flex-1">
            <h3 className="truncate text-base font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
              {recipe.title}
            </h3>
          </Link>

          {/* 즐겨찾기 버튼 - 최소 44px */}
          <button
            onClick={handleToggleFavorite}
            className="flex shrink-0 h-11 w-11 items-center justify-center rounded-lg transition-transform hover:scale-110 -mr-2 -mt-1"
            aria-label={recipe.isFavorite ? `${recipe.title} 즐겨찾기 해제` : `${recipe.title} 즐겨찾기 추가`}
            aria-pressed={recipe.isFavorite}
          >
            {recipe.isFavorite ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#ef4444"
                stroke="#ef4444"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d1d5db"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            )}
          </button>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
          {recipe.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400">
          <span>
            재료 {recipe.ingredients.length}개 · {recipe.servings}인분
          </span>
          <span className="rounded-full bg-orange-50 px-2 py-0.5 font-medium text-orange-600">
            {recipe.difficulty}
          </span>
        </div>
      </div>
    </article>
  );
}

const RecipeCard = memo(RecipeCardInner);
export default RecipeCard;
