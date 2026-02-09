"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { useRecipeStore } from "@/store/useRecipeStore";
import RecipeForm from "@/components/recipe/RecipeForm";

export default function EditRecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const loadRecipes = useRecipeStore((s) => s.loadRecipes);
  const recipe = useRecipeStore((s) => s.recipes.find((r) => r.id === id));

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  if (!recipe) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-gray-400">
        <p>레시피를 찾을 수 없습니다.</p>
        <Link href="/" className="text-sm text-orange-500 hover:text-orange-600">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl pb-12">
      <Link
        href={`/recipes/${id}`}
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        돌아가기
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">레시피 수정</h1>
      <RecipeForm recipe={recipe} />
    </div>
  );
}
