"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // 페이지 이동 시 메뉴 닫기
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // ESC 키로 메뉴 닫기
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  // 메뉴 열릴 때 스크롤 방지
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      {/* 스킵 네비게이션 */}
      <a
        href="#main-content"
        className="absolute left-2 top-2 z-[60] -translate-y-20 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        본문으로 건너뛰기
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="text-xl font-bold text-gray-900"
          aria-label="Recipe Box 홈으로"
        >
          Recipe Box
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav className="hidden items-center gap-4 md:flex" aria-label="메인 네비게이션">
          <Link
            href="/"
            className={`min-h-[44px] flex items-center px-2 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-orange-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            홈
          </Link>
          <Link
            href="/recipes/new"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-orange-500 px-4 text-sm font-medium text-white hover:bg-orange-600"
          >
            레시피 추가
          </Link>
        </nav>

        {/* 모바일 햄버거 버튼 */}
        <button
          onClick={toggleMenu}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 md:hidden"
          aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* 모바일 메뉴 오버레이 */}
      {isMenuOpen && (
        <>
          {/* 배경 오버레이 */}
          <div
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm md:hidden"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />

          {/* 메뉴 패널 */}
          <nav
            id="mobile-menu"
            className="fixed inset-x-0 top-[65px] z-50 border-b border-gray-200 bg-white px-4 pb-6 pt-4 shadow-lg md:hidden"
            aria-label="모바일 네비게이션"
            role="navigation"
          >
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                  pathname === "/"
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                홈
              </Link>
              <Link
                href="/recipes/new"
                className={`flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                  pathname === "/recipes/new"
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                레시피 추가
              </Link>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
