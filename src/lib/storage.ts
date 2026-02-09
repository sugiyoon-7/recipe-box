import {
  Recipe,
  CreateRecipeInput,
  UpdateRecipeInput,
} from "@/types/recipe";
import { generateId } from "./utils";

const STORAGE_KEY = "recipe-box-recipes";
const STORAGE_LIMIT_MB = 4.5; // localStorage 한도 ~5MB, 여유 두고 4.5MB

// ─── 내부 헬퍼 ───

function readAll(): Recipe[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Recipe[];
  } catch {
    return [];
  }
}

function writeAll(recipes: Recipe[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

// ─── 용량 체크 ───

export interface StorageUsage {
  usedBytes: number;
  usedMB: number;
  limitMB: number;
  percentage: number;
  isWarning: boolean; // 80% 이상
  isCritical: boolean; // 95% 이상
}

/** 현재 localStorage 사용량 체크 */
export function checkStorageUsage(): StorageUsage {
  if (typeof window === "undefined") {
    return { usedBytes: 0, usedMB: 0, limitMB: STORAGE_LIMIT_MB, percentage: 0, isWarning: false, isCritical: false };
  }

  let totalBytes = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      // key + value 모두 포함
      totalBytes += (key.length + (localStorage.getItem(key)?.length ?? 0)) * 2; // UTF-16
    }
  }

  const usedMB = totalBytes / (1024 * 1024);
  const percentage = (usedMB / STORAGE_LIMIT_MB) * 100;

  return {
    usedBytes: totalBytes,
    usedMB: Math.round(usedMB * 100) / 100,
    limitMB: STORAGE_LIMIT_MB,
    percentage: Math.round(percentage * 10) / 10,
    isWarning: percentage >= 80,
    isCritical: percentage >= 95,
  };
}

// ─── CRUD API ───

/** 전체 레시피 목록 조회 */
export function getAllRecipes(): Recipe[] {
  return readAll();
}

/** ID로 단건 조회 */
export function getRecipeById(id: string): Recipe | null {
  return readAll().find((r) => r.id === id) ?? null;
}

/** 레시피 생성 → 생성된 Recipe 반환 */
export function createRecipe(input: CreateRecipeInput): Recipe {
  const now = new Date().toISOString();
  const recipe: Recipe = {
    ...input,
    id: generateId(),
    createdAt: now,
    updatedAt: now,
  };
  const recipes = readAll();
  recipes.push(recipe);
  writeAll(recipes);
  return recipe;
}

/** 레시피 수정 → 수정된 Recipe 반환, 없으면 null */
export function updateRecipe(
  id: string,
  input: UpdateRecipeInput
): Recipe | null {
  const recipes = readAll();
  const index = recipes.findIndex((r) => r.id === id);
  if (index === -1) return null;

  const updated: Recipe = {
    ...recipes[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  recipes[index] = updated;
  writeAll(recipes);
  return updated;
}

/** 레시피 삭제 → 성공 여부 반환 */
export function deleteRecipe(id: string): boolean {
  const recipes = readAll();
  const filtered = recipes.filter((r) => r.id !== id);
  if (filtered.length === recipes.length) return false;
  writeAll(filtered);
  return true;
}

/** 즐겨찾기 토글 → 토글 후 Recipe 반환 */
export function toggleFavorite(id: string): Recipe | null {
  const recipes = readAll();
  const index = recipes.findIndex((r) => r.id === id);
  if (index === -1) return null;

  recipes[index] = {
    ...recipes[index],
    isFavorite: !recipes[index].isFavorite,
    updatedAt: new Date().toISOString(),
  };
  writeAll(recipes);
  return recipes[index];
}
