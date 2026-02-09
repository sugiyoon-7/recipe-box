"use client";

import { useState, memo } from "react";
import { Ingredient } from "@/types/recipe";

interface IngredientChecklistProps {
  ingredients: Ingredient[];
}

function IngredientChecklistInner({
  ingredients,
}: IngredientChecklistProps) {
  const [checked, setChecked] = useState<boolean[]>(
    () => new Array(ingredients.length).fill(false)
  );

  const toggle = (index: number) => {
    setChecked((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const checkedCount = checked.filter(Boolean).length;

  return (
    <section aria-label="재료 체크리스트">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">재료</h2>
        <span className="text-sm text-gray-400" aria-live="polite">
          {checkedCount} / {ingredients.length}
        </span>
      </div>

      <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white" role="list">
        {ingredients.map((ing, i) => (
          <li key={i} role="listitem">
            <label className="flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50 min-h-[48px]">
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => toggle(i)}
                className="h-5 w-5 shrink-0 rounded border-gray-300 text-orange-500 focus:ring-orange-500 accent-orange-500"
                aria-label={`${ing.name} ${ing.amount} ${ing.unit}`}
              />
              <span
                className={`flex-1 text-sm transition-colors ${
                  checked[i] ? "text-gray-400 line-through" : "text-gray-800"
                }`}
              >
                {ing.name}
              </span>
              <span
                className={`shrink-0 text-sm ${
                  checked[i] ? "text-gray-300" : "text-gray-500"
                }`}
              >
                {ing.amount} {ing.unit}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

const IngredientChecklist = memo(IngredientChecklistInner);
export default IngredientChecklist;
