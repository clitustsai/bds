export interface Property {
  id: string;
  title: string;
  slug: string;
  price: number;
  priceUnit: string;
  type: "apartment" | "house" | "villa" | "land" | "office";
  status: "for-sale" | "for-rent";
  address: string;
  district: string;
  city: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  direction: string;
  description: string;
  features: string[];
  images: string[];
  agent: Agent;
  createdAt: string;
  isFeatured: boolean;
}

export interface Agent {
  name: string;
  phone: string;
  email: string;
  avatar: string;
}

export interface SearchFilters {
  keyword?: string;
  type?: string;
  status?: string;
  city?: string;
  priceMin?: number;
  priceMax?: number;
  areaMin?: number;
  areaMax?: number;
  bedrooms?: number;
}
