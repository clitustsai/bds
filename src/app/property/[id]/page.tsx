import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPropertyById,
  formatPrice,
  getPropertyTypeLabel,
  getStatusLabel,
  properties,
} from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import ImageGallery from "./ImageGallery";
import ContactForm from "./ContactForm";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  const relatedProperties = properties
    .filter((p) => p.id !== property.id && p.type === property.type)
    .slice(0, 3);

  return (
    <div className="py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-emerald-600">
            Trang chủ
          </Link>
          <span className="mx-2">/</span>
          <Link href="/listings" className="hover:text-emerald-600">
            Danh sách BĐS
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 line-clamp-1">{property.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <ImageGallery images={property.images} title={property.title} />

            {/* Title & Price */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-2 mb-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${
                    property.status === "for-sale"
                      ? "bg-emerald-600"
                      : "bg-blue-600"
                  }`}
                >
                  {getStatusLabel(property.status)}
                </span>
                <span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700">
                  {getPropertyTypeLabel(property.type)}
                </span>
                {property.isFeatured && (
                  <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
                    Nổi bật
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                {property.title}
              </h1>
              <p className="mt-2 flex items-center gap-1 text-gray-600">
                <svg
                  className="h-5 w-5 shrink-0 text-gray-400"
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
                {property.address}, {property.district}, {property.city}
              </p>
              <p className="mt-3 text-3xl font-bold text-emerald-600">
                {formatPrice(property.price)}{" "}
                <span className="text-base font-normal text-gray-500">
                  {property.priceUnit}
                </span>
              </p>
            </div>

            {/* Quick Info */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 rounded-xl bg-gray-50 p-4">
              <div className="text-center">
                <p className="text-sm text-gray-500">Diện tích</p>
                <p className="text-lg font-semibold text-gray-900">
                  {property.area}m²
                </p>
              </div>
              {property.bedrooms > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-500">Phòng ngủ</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {property.bedrooms}
                  </p>
                </div>
              )}
              {property.bathrooms > 0 && (
                <div className="text-center">
                  <p className="text-sm text-gray-500">Phòng tắm</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {property.bathrooms}
                  </p>
                </div>
              )}
              <div className="text-center">
                <p className="text-sm text-gray-500">Hướng</p>
                <p className="text-lg font-semibold text-gray-900">
                  {property.direction}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Mô tả</h2>
              <p className="text-gray-700 leading-7 whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Tiện ích & Đặc điểm
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2"
                  >
                    <svg
                      className="h-5 w-5 text-emerald-500 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Agent Card */}
            <div className="rounded-xl bg-white p-6 shadow-md sticky top-20">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={property.agent.avatar}
                  alt={property.agent.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {property.agent.name}
                  </h3>
                  <p className="text-sm text-gray-500">Tư vấn viên</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  <svg
                    className="h-5 w-5"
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
                  {property.agent.phone}
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <svg
                    className="h-5 w-5"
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
                  Gửi email
                </a>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Gửi yêu cầu tư vấn
                </h4>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>

        {/* Related Properties */}
        {relatedProperties.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Bất động sản tương tự
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
