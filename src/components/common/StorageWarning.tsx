"use client";

import { useState, useEffect, memo } from "react";
import { checkStorageUsage, StorageUsage } from "@/lib/storage";

function StorageWarningInner() {
  const [usage, setUsage] = useState<StorageUsage | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setUsage(checkStorageUsage());
  }, []);

  if (!usage || dismissed || (!usage.isWarning && !usage.isCritical)) {
    return null;
  }

  return (
    <div
      className={`mb-4 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
        usage.isCritical
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-yellow-200 bg-yellow-50 text-yellow-700"
      }`}
      role="alert"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
      <div className="flex-1">
        <p className="font-semibold">
          {usage.isCritical ? "저장 공간이 거의 가득 찼습니다!" : "저장 공간이 부족합니다"}
        </p>
        <p className="mt-0.5 text-xs opacity-80">
          {usage.usedMB}MB / {usage.limitMB}MB 사용 중 ({usage.percentage}%)
          {usage.isCritical && " — 이미지를 줄이거나 레시피를 삭제해주세요."}
        </p>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-black/5"
        aria-label="경고 닫기"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

const StorageWarning = memo(StorageWarningInner);
export default StorageWarning;
