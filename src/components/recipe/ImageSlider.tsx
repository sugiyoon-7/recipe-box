"use client";

import { useState, useRef, useCallback, memo } from "react";
import Image from "next/image";

interface ImageSliderProps {
  images: string[];
  title: string;
}

const SWIPE_THRESHOLD = 50;

function ImageSliderInner({ images, title }: ImageSliderProps) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isSwiping = useRef(false);
  const hasImages = images.length > 0;
  const total = images.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      setCurrent((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  /* ── 터치 스와이프 핸들러 ── */
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
    isSwiping.current = true;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isSwiping.current) return;
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (!isSwiping.current) return;
    isSwiping.current = false;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) >= SWIPE_THRESHOLD) {
      if (diff > 0) {
        go(1); // 왼쪽 스와이프 → 다음
      } else {
        go(-1); // 오른쪽 스와이프 → 이전
      }
    }
  }, [go]);

  /* ── 키보드 네비게이션 ── */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
    },
    [go]
  );

  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-gray-100"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onKeyDown={total > 1 ? handleKeyDown : undefined}
      tabIndex={total > 1 ? 0 : undefined}
      role={total > 1 ? "region" : undefined}
      aria-label={total > 1 ? `${title} 이미지 갤러리, ${total}장 중 ${current + 1}번째` : `${title} 이미지`}
      aria-roledescription={total > 1 ? "이미지 슬라이더" : undefined}
    >
      {hasImages ? (
        <>
          <Image
            src={images[current]}
            alt={`${title} - 이미지 ${current + 1}/${total}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
            priority={current === 0}
            loading={current === 0 ? "eager" : "lazy"}
          />

          {/* 좌우 화살표 — 이미지 2장 이상일 때만 */}
          {total > 1 && (
            <>
              <button
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition hover:bg-black/60 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label={`이전 이미지 (${((current - 1 + total) % total) + 1}번)`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white backdrop-blur-sm transition hover:bg-black/60 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label={`다음 이미지 (${(current % total) + 1 + 1 > total ? 1 : (current % total) + 1 + 1}번)`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* 인디케이터 점 */}
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5" role="tablist" aria-label="이미지 탐색">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all min-w-[20px] min-h-[20px] flex items-center justify-center ${
                      i === current
                        ? "w-6 bg-white"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                    role="tab"
                    aria-selected={i === current}
                    aria-label={`이미지 ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}

          {/* 카운터 */}
          {total > 1 && (
            <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm" aria-hidden="true">
              {current + 1} / {total}
            </span>
          )}

          {/* 스와이프 안내 (모바일) */}
          {total > 1 && (
            <span className="sr-only">좌우로 스와이프하여 이미지를 넘길 수 있습니다</span>
          )}
        </>
      ) : (
        /* placeholder */
        <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-300">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
          <span className="text-sm">등록된 이미지가 없습니다</span>
        </div>
      )}
    </div>
  );
}

const ImageSlider = memo(ImageSliderInner);
export default ImageSlider;
