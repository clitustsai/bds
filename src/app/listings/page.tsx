import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import { properties, getPropertyTypeLabel, getStatusLabel } from "@/data/properties";
import Link from "next/link";

interface PageProps {
  searchParams: Promise<{
    keyword?: string;
    type?: string;
    status?: string;
    city?: string;
  }>;
}

export default async function ListingsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const { keyword, type, status, city } = params;

  let filtered = [...properties];

  if (keyword) {
    const kw = keyword.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(kw) ||
        p.address.toLowerCase().includes(kw) ||
        p.district.toLowerCase().includes(kw) ||
        p.city.toLowerCase().includes(kw) ||
        p.description.toLowerCase().includes(kw)
    );
  }

  if (type) {
    filtered = filtered.filter((p) => p.type === type);
  }

  if (status) {
    filtered = filtered.filter((p) => p.status === status);
  }

  if (city) {
    filtered = filtered.filter((p) =>
      p.city.toLowerCase().includes(city.toLowerCase())
    );
  }

  const activeFilters: string[] = [];
  if (type) activeFilters.push(getPropertyTypeLabel(type));
  if (status) activeFilters.push(getStatusLabel(status));
  if (city) activeFilters.push(city);

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-emerald-600">
            Trang chủ
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Danh sách bất động sản</span>
        </nav>

        {/* Search */}
        <div className="mb-8">
          <SearchBar variant="hero" />
        </div>

        {/* Results Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {type
                ? getPropertyTypeLabel(type)
                : status
                ? getStatusLabel(status)
                : "Tất cả bất động sản"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Tìm thấy {filtered.length} kết quả
              {keyword && (
                <span>
                  {" "}
                  cho &quot;{keyword}&quot;
                </span>
              )}
            </p>
          </div>

          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((f) => (
                <span
                  key={f}
                  className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700"
                >
                  {f}
                </span>
              ))}
              <Link
                href="/listings"
                className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-200"
              >
                Xóa bộ lọc
              </Link>
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          <Link
            href="/listings"
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              !type && !status
                ? "bg-emerald-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Tất cả
          </Link>
          <Link
            href="/listings?status=for-sale"
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              status === "for-sale"
                ? "bg-emerald-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Mua bán
          </Link>
          <Link
            href="/listings?status=for-rent"
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              status === "for-rent"
                ? "bg-emerald-600 text-white"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            Cho thuê
          </Link>
          <span className="shrink-0 w-px bg-gray-300" />
          {["apartment", "house", "villa", "land", "office"].map((t) => (
            <Link
              key={t}
              href={`/listings?type=${t}`}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                type === t
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {getPropertyTypeLabel(t)}
            </Link>
          ))}
        </div>

        {/* Property Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              Không tìm thấy kết quả
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Hãy thử thay đổi từ khóa hoặc bộ lọc tìm kiếm.
            </p>
            <Link
              href="/listings"
              className="mt-4 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Xem tất cả
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
