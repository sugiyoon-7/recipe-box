"use client";

import { useState, memo } from "react";
import Image from "next/image";
import { Step } from "@/types/recipe";

interface CookingStepsProps {
  steps: Step[];
}

function CookingStepsInner({ steps }: CookingStepsProps) {
  const [doneSteps, setDoneSteps] = useState<Set<number>>(() => new Set());

  const toggleStep = (order: number) => {
    setDoneSteps((prev) => {
      const next = new Set(prev);
      if (next.has(order)) {
        next.delete(order);
      } else {
        next.add(order);
      }
      return next;
    });
  };

  return (
    <section aria-label="조리 순서">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">조리 순서</h2>
        <span className="text-sm text-gray-400" aria-live="polite">
          {doneSteps.size} / {steps.length} 완료
        </span>
      </div>

      <ol className="relative space-y-0">
        {steps.map((step, i) => {
          const isDone = doneSteps.has(step.order);
          const isLast = i === steps.length - 1;

          return (
            <li
              key={step.order}
              className="relative flex gap-4 pb-6"
            >
              {/* 세로선 */}
              {!isLast && (
                <div className="absolute left-[18px] top-10 h-[calc(100%-32px)] w-0.5 bg-gray-200" aria-hidden="true" />
              )}

              {/* 번호 원 */}
              <button
                onClick={() => toggleStep(step.order)}
                className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all ${
                  isDone
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-orange-400 bg-white text-orange-500 hover:border-orange-500 hover:bg-orange-50"
                }`}
                aria-label={`${step.order}단계 ${isDone ? "완료 해제" : "완료 표시"}`}
                aria-pressed={isDone}
              >
                {isDone ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  step.order
                )}
              </button>

              {/* 내용 */}
              <div className="flex-1 pt-1">
                <p
                  className={`leading-relaxed transition-colors ${
                    isDone ? "text-gray-400 line-through" : "text-gray-700"
                  }`}
                >
                  {step.description}
                </p>

                {step.imageUrl && (
                  <div className="relative mt-3 aspect-video w-full max-w-sm overflow-hidden rounded-lg">
                    <Image
                      src={step.imageUrl}
                      alt={`${step.order}단계 조리 과정 이미지`}
                      fill
                      loading="lazy"
                      className="object-cover"
                      sizes="384px"
                    />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

const CookingSteps = memo(CookingStepsInner);
export default CookingSteps;
