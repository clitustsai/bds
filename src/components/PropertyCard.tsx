import Link from "next/link";
import { Property } from "@/types";
import { formatPrice, getPropertyTypeLabel, getStatusLabel } from "@/data/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/property/${property.id}`} className="group block">
      <div className="overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="relative h-56 overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${
                property.status === "for-sale"
                  ? "bg-emerald-600"
                  : "bg-blue-600"
              }`}
            >
              {getStatusLabel(property.status)}
            </span>
            <span className="rounded-full bg-gray-900/70 px-3 py-1 text-xs font-semibold text-white">
              {getPropertyTypeLabel(property.type)}
            </span>
          </div>
          {property.isFeatured && (
            <div className="absolute top-3 right-3">
              <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                Nổi bật
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-1">
              {property.title}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              <svg
                className="h-4 w-4 shrink-0"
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
              <span className="line-clamp-1">
                {property.district}, {property.city}
              </span>
            </p>
          </div>

          <div className="mb-3 flex items-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
                />
              </svg>
              {property.area}m²
            </span>
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                  />
                </svg>
                {property.bedrooms} PN
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {property.bathrooms} WC
              </span>
            )}
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-lg font-bold text-emerald-600">
              {formatPrice(property.price)}{" "}
              {property.status === "for-rent" && (
                <span className="text-sm font-normal text-gray-500">
                  /tháng
                </span>
              )}
            </span>
            <span className="text-xs text-gray-400">{property.direction}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
