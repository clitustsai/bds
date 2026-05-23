import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-lg">
                BĐS
              </div>
              <span className="text-xl font-bold text-white">VietHome</span>
            </div>
            <p className="text-sm text-gray-400 leading-6">
              Nền tảng bất động sản hàng đầu Việt Nam, kết nối người mua và
              người bán một cách nhanh chóng, hiệu quả.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Danh mục
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/listings?type=apartment"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Căn hộ
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?type=house"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Nhà phố
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?type=villa"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Biệt thự
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?type=land"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Đất nền
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?type=office"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Văn phòng
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Liên kết
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  href="/listings"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Danh sách BĐS
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm hover:text-emerald-400 transition-colors"
                >
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              Liên hệ
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <svg
                  className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                123 Nguyễn Huệ, Quận 1, TP. HCM
              </li>
              <li className="flex items-center gap-2 text-sm">
                <svg
                  className="h-5 w-5 text-emerald-500 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                1900 1234
              </li>
              <li className="flex items-center gap-2 text-sm">
                <svg
                  className="h-5 w-5 text-emerald-500 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
                info@viethome.vn
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © 2026 VietHome. Tất cả quyền được bảo lưu.
        </div>
      </div>
    </footer>
  );
}
