"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useRouter } from "next/navigation";
import {
  Recipe,
  Category,
  Difficulty,
  CreateRecipeInput,
} from "@/types/recipe";
import { useRecipeStore } from "@/store/useRecipeStore";
import ImageUploader from "./ImageUploader";

const CATEGORIES: Category[] = [
  "한식", "중식", "일식", "양식", "디저트", "음료", "기타",
];
const DIFFICULTIES: Difficulty[] = ["쉬움", "보통", "어려움"];

interface RecipeFormData {
  title: string;
  description: string;
  ingredients: { name: string; amount: string; unit: string }[];
  steps: { order: number; description: string }[];
  cookingTime: number;
  servings: number;
  difficulty: Difficulty;
  category: Category;
}

interface RecipeFormProps {
  /** 수정 모드일 때 기존 레시피를 넘겨줌 */
  recipe?: Recipe;
}

export default function RecipeForm({ recipe }: RecipeFormProps) {
  const router = useRouter();
  const addRecipe = useRecipeStore((s) => s.addRecipe);
  const updateRecipe = useRecipeStore((s) => s.updateRecipe);
  const isEdit = !!recipe;

  // 이미지는 react-hook-form 밖에서 별도 관리 (File → DataURL)
  const [images, setImages] = useState<string[]>(recipe?.images ?? []);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RecipeFormData>({
    defaultValues: recipe
      ? {
          title: recipe.title,
          description: recipe.description,
          ingredients: recipe.ingredients,
          steps: recipe.steps,
          cookingTime: recipe.cookingTime,
          servings: recipe.servings,
          difficulty: recipe.difficulty,
          category: recipe.category,
        }
      : {
          title: "",
          description: "",
          ingredients: [{ name: "", amount: "", unit: "" }],
          steps: [{ order: 1, description: "" }],
          cookingTime: 30,
          servings: 2,
          difficulty: "보통",
          category: "한식",
        },
  });

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient,
  } = useFieldArray({ control, name: "ingredients" });

  const {
    fields: stepFields,
    append: appendStep,
    remove: removeStep,
  } = useFieldArray({ control, name: "steps" });

  /* ── 제출 ── */
  const onSubmit = (data: RecipeFormData) => {
    const steps = data.steps.map((s, i) => ({ ...s, order: i + 1 }));

    if (isEdit) {
      updateRecipe(recipe.id, { ...data, images, steps });
      router.push(`/recipes/${recipe.id}`);
    } else {
      const input: CreateRecipeInput = {
        ...data,
        images,
        steps,
        isFavorite: false,
      };
      addRecipe(input);
      router.push("/");
    }
  };

  /* ── 공통 input 스타일 ── */
  const inputClass =
    "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 min-h-[44px]";
  const labelClass = "mb-1.5 block text-sm font-semibold text-gray-700";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 pb-24 md:pb-8" noValidate>
      {/* ───────── 1. 제목 ───────── */}
      <div>
        <label htmlFor="recipe-title" className={labelClass}>
          레시피 이름 <span className="text-red-400" aria-hidden="true">*</span>
          <span className="sr-only">(필수)</span>
        </label>
        <input
          id="recipe-title"
          {...register("title", { required: "레시피 이름을 입력하세요" })}
          className={inputClass}
          placeholder="예: 김치찌개"
          aria-required="true"
          aria-invalid={errors.title ? "true" : "false"}
          aria-describedby={errors.title ? "title-error" : undefined}
        />
        {errors.title && (
          <p id="title-error" className="mt-1 text-xs text-red-500" role="alert">{errors.title.message}</p>
        )}
      </div>

      {/* ───────── 2. 설명 ───────── */}
      <div>
        <label htmlFor="recipe-desc" className={labelClass}>
          설명 <span className="text-red-400" aria-hidden="true">*</span>
          <span className="sr-only">(필수)</span>
        </label>
        <textarea
          id="recipe-desc"
          {...register("description", { required: "설명을 입력하세요" })}
          className={`${inputClass} resize-none`}
          rows={3}
          placeholder="레시피에 대한 간단한 소개"
          aria-required="true"
          aria-invalid={errors.description ? "true" : "false"}
          aria-describedby={errors.description ? "desc-error" : undefined}
        />
        {errors.description && (
          <p id="desc-error" className="mt-1 text-xs text-red-500" role="alert">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* ───────── 3. 이미지 업로드 ───────── */}
      <ImageUploader images={images} onChange={setImages} />

      {/* ───────── 4. 메타 정보 ───────── */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div>
          <label htmlFor="recipe-category" className={labelClass}>카테고리</label>
          <select id="recipe-category" {...register("category")} className={inputClass}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="recipe-difficulty" className={labelClass}>난이도</label>
          <select id="recipe-difficulty" {...register("difficulty")} className={inputClass}>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="recipe-time" className={labelClass}>조리시간(분)</label>
          <input
            id="recipe-time"
            type="number"
            {...register("cookingTime", { valueAsNumber: true, min: 1 })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="recipe-servings" className={labelClass}>인분</label>
          <input
            id="recipe-servings"
            type="number"
            {...register("servings", { valueAsNumber: true, min: 1 })}
            className={inputClass}
          />
        </div>
      </div>

      {/* ───────── 5. 재료 ───────── */}
      <fieldset className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <legend className="text-sm font-bold text-gray-800">
            재료 ({ingredientFields.length})
          </legend>
          <button
            type="button"
            onClick={() => appendIngredient({ name: "", amount: "", unit: "" })}
            className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600 transition-colors hover:bg-orange-100 min-h-[44px]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            추가
          </button>
        </div>

        <div className="space-y-2">
          {/* 헤더 라벨 (sm 이상에서만) */}
          <div className="hidden text-xs font-medium text-gray-400 sm:grid sm:grid-cols-[1fr_80px_80px_36px] sm:gap-2 sm:px-1">
            <span>재료명</span>
            <span>양</span>
            <span>단위</span>
            <span />
          </div>

          {ingredientFields.map((field, index) => (
            <div
              key={field.id}
              className="flex flex-wrap items-center gap-2 sm:grid sm:grid-cols-[1fr_80px_80px_36px]"
            >
              <input
                {...register(`ingredients.${index}.name`, { required: true })}
                placeholder="재료명"
                aria-label={`재료 ${index + 1} 이름`}
                className={`min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none sm:flex-none min-h-[44px]`}
              />
              <input
                {...register(`ingredients.${index}.amount`)}
                placeholder="양"
                aria-label={`재료 ${index + 1} 양`}
                className="w-[72px] rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none sm:w-auto min-h-[44px]"
              />
              <input
                {...register(`ingredients.${index}.unit`)}
                placeholder="단위"
                aria-label={`재료 ${index + 1} 단위`}
                className="w-[72px] rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none sm:w-auto min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => removeIngredient(index)}
                disabled={ingredientFields.length <= 1}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                aria-label={`재료 ${index + 1} 삭제`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </fieldset>

      {/* ───────── 6. 조리 단계 ───────── */}
      <fieldset className="rounded-2xl border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <legend className="text-sm font-bold text-gray-800">
            조리 순서 ({stepFields.length})
          </legend>
          <button
            type="button"
            onClick={() =>
              appendStep({ order: stepFields.length + 1, description: "" })
            }
            className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600 transition-colors hover:bg-orange-100 min-h-[44px]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            추가
          </button>
        </div>

        <div className="space-y-3">
          {stepFields.map((field, index) => (
            <div key={field.id} className="flex items-start gap-3">
              {/* 번호 */}
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-600" aria-hidden="true">
                {index + 1}
              </span>

              {/* 텍스트 */}
              <textarea
                {...register(`steps.${index}.description`, {
                  required: "내용을 입력하세요",
                })}
                placeholder={`${index + 1}단계 설명을 입력하세요`}
                aria-label={`${index + 1}단계 설명`}
                rows={2}
                className="min-w-0 flex-1 resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm leading-relaxed focus:border-orange-500 focus:outline-none min-h-[44px]"
              />

              {/* 삭제 */}
              <button
                type="button"
                onClick={() => removeStep(index)}
                disabled={stepFields.length <= 1}
                className="mt-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                aria-label={`${index + 1}단계 삭제`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </fieldset>

      {/* ───────── 7. 제출 버튼 (데스크톱) ───────── */}
      <div className="hidden md:flex gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50 min-h-[48px]"
        >
          취소
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600 disabled:opacity-50 min-h-[48px]"
        >
          {isSubmitting ? (
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
            </svg>
          ) : null}
          {isEdit ? "수정 완료" : "레시피 저장"}
        </button>
      </div>

      {/* ───────── 모바일 하단 고정 제출 바 ───────── */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-gray-200 bg-white/95 p-3 backdrop-blur-sm md:hidden">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50 min-h-[48px]"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex flex-[2] items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600 disabled:opacity-50 min-h-[48px]"
          >
            {isSubmitting ? (
              <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
                <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
              </svg>
            ) : null}
            {isEdit ? "수정 완료" : "레시피 저장"}
          </button>
        </div>
      </div>
    </form>
  );
}
