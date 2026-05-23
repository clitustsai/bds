"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-lg">
              BĐS
            </div>
            <span className="text-xl font-bold text-gray-900">
              VietHome
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
            >
              Trang chủ
            </Link>
            <Link
              href="/listings"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
            >
              Danh sách BĐS
            </Link>
            <Link
              href="/listings?status=for-sale"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
            >
              Mua bán
            </Link>
            <Link
              href="/listings?status=for-rent"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
            >
              Cho thuê
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
            >
              Liên hệ
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition-colors"
            >
              Đăng tin
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden rounded-md p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4">
            <div className="flex flex-col gap-3">
              <Link
                href="/"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 px-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Trang chủ
              </Link>
              <Link
                href="/listings"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 px-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Danh sách BĐS
              </Link>
              <Link
                href="/listings?status=for-sale"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 px-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Mua bán
              </Link>
              <Link
                href="/listings?status=for-rent"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 px-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Cho thuê
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 px-2 py-1"
                onClick={() => setMobileMenuOpen(false)}
              >
                Liên hệ
              </Link>
              <Link
                href="/contact"
                className="mt-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white text-center hover:bg-emerald-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                Đăng tin
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
