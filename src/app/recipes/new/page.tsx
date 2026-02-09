"use client";

import Link from "next/link";
import RecipeForm from "@/components/recipe/RecipeForm";

export default function NewRecipePage() {
  return (
    <div className="mx-auto max-w-2xl pb-12">
      <Link
        href="/"
        className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        목록으로
      </Link>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">새 레시피 추가</h1>
      <RecipeForm />
    </div>
  );
}
