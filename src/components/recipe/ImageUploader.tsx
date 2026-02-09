"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import { compressImages } from "@/lib/image";

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
}

export default function ImageUploader({ images, onChange }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  /* ── 파일 처리 (압축 후 추가) ── */
  const processFiles = useCallback(
    async (files: FileList | File[]) => {
      const imageFiles = Array.from(files).filter((f) =>
        f.type.startsWith("image/")
      );
      if (imageFiles.length === 0) return;

      setIsProcessing(true);
      try {
        const compressed = await compressImages(imageFiles);
        onChange([...images, ...compressed]);
      } catch {
        // 압축 실패 시 무시
      } finally {
        setIsProcessing(false);
      }
    },
    [images, onChange]
  );

  /* ── 파일 input ── */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    e.target.value = "";
  };

  /* ── 드래그 & 드롭 ── */
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // relatedTarget이 컨테이너 밖일 때만 해제
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files) processFiles(e.dataTransfer.files);
  };

  /* ── 삭제 / 순서 이동 ── */
  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChange(next);
  };

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        이미지
        {images.length > 0 && (
          <span className="ml-1.5 font-normal text-gray-400">
            ({images.length}장)
          </span>
        )}
      </label>

      {/* ── 미리보기 그리드 ── */}
      {images.length > 0 && (
        <div className="mb-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((src, i) => (
            <div
              key={`${i}-${src.slice(-12)}`}
              className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
            >
              <Image
                src={src}
                alt={`업로드된 이미지 미리보기 ${i + 1}장`}
                fill
                loading="lazy"
                className="object-cover"
                sizes="160px"
              />

              {/* 대표 뱃지 */}
              {i === 0 && (
                <span className="absolute left-1.5 top-1.5 rounded bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                  대표
                </span>
              )}

              {/* 호버 오버레이 */}
              <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/0 opacity-0 transition-all group-hover:bg-black/40 group-hover:opacity-100">
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => moveImage(i, i - 1)}
                    className="rounded-full bg-white/90 p-1.5 text-gray-700 shadow hover:bg-white min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`이미지 ${i + 1}을 앞으로 이동`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="rounded-full bg-red-500/90 p-1.5 text-white shadow hover:bg-red-600 min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label={`이미지 ${i + 1} 삭제`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                {i < images.length - 1 && (
                  <button
                    type="button"
                    onClick={() => moveImage(i, i + 1)}
                    className="rounded-full bg-white/90 p-1.5 text-gray-700 shadow hover:bg-white min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={`이미지 ${i + 1}을 뒤로 이동`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── 드래그앤드롭 / 클릭 업로드 영역 ── */}
      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-4 py-10 transition-all ${
          isDragging
            ? "border-orange-500 bg-orange-50"
            : "border-gray-300 bg-gray-50/50 hover:border-orange-400 hover:bg-orange-50/50"
        }`}
      >
        {isProcessing ? (
          /* 처리 중 스피너 */
          <>
            <svg className="h-8 w-8 animate-spin text-orange-500" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25" />
              <path d="M4 12a8 8 0 018-8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="opacity-75" />
            </svg>
            <p className="text-sm font-medium text-orange-600">
              이미지 압축 중...
            </p>
          </>
        ) : isDragging ? (
          /* 드래그 오버 상태 */
          <>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <p className="text-sm font-semibold text-orange-600">
              여기에 놓으세요!
            </p>
          </>
        ) : (
          /* 기본 상태 */
          <>
            <div className="rounded-full bg-orange-100 p-3">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">
                드래그 앤 드롭 또는{" "}
                <span className="font-semibold text-orange-500">클릭하여 업로드</span>
              </p>
              <p className="mt-1 text-xs text-gray-400">
                여러 장 선택 가능 · 자동 리사이징 (최대 1000px, 80% 품질)
              </p>
            </div>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
