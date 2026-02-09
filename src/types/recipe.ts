export interface Recipe {
  id: string;
  title: string;
  description: string;
  images: string[];
  ingredients: Ingredient[];
  steps: Step[];
  cookingTime: number; // 분 단위
  servings: number;
  difficulty: Difficulty;
  category: Category;
  isFavorite: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string;
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

export interface Step {
  order: number;
  description: string;
  imageUrl?: string;
}

export type Difficulty = "쉬움" | "보통" | "어려움";

export type Category =
  | "한식"
  | "중식"
  | "일식"
  | "양식"
  | "디저트"
  | "음료"
  | "기타";

/** 레시피 생성 시 id, createdAt, updatedAt 은 자동 생성 */
export type CreateRecipeInput = Omit<Recipe, "id" | "createdAt" | "updatedAt">;

/** 레시피 수정 시 부분 업데이트 */
export type UpdateRecipeInput = Partial<Omit<Recipe, "id" | "createdAt" | "updatedAt">>;
