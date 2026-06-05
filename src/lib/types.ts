export interface MotorcycleColor {
  name: string;
  nameAr: string;
  hex: string;
}

export interface MotorcycleSpecs {
  engineCapacity: number;
  engineType: string;
  cylinders: number;
  valves: number;
  cooling: "Air" | "Liquid" | "Oil";
  coolingAr: string;
  power: string;
  torque: string;
  transmission: string;
  fuelTank: number;
  oilCapacity: number;
  startType: string;
  brakesFront: string;
  brakesRear: string;
  topSpeed: number;
  weight: number;
  fuelConsumption: string;
}

export interface Motorcycle {
  id: string;
  brand: string;
  brandAr: string;
  model: string;
  slug: string;
  origin: string;
  originAr: string;
  category: string;
  categoryAr: string;
  year: number;
  price: number;
  oldPrice?: number;
  currency: string;
  rating: number;
  inStock: boolean;
  featured: boolean;
  badges: string[];
  image: string;
  colors: MotorcycleColor[];
  specs: MotorcycleSpecs;
  description: { ar: string; en: string };
  highlights: string[];
}

export interface Accessory {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  category: string;
  categoryAr: string;
  brand: string;
  price: number;
  currency: string;
  rating: number;
  inStock: boolean;
  featured: boolean;
  image: string;
  description: { ar: string; en: string };
}

export interface CartItem {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  image: string;
  qty: number;
}

export interface AccessoryOrder {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  items: CartItem[];
  total: number;
  phone: string;
  address: string;
  city: string;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  createdAt: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  motorcycleId: string;
  motorcycleBrand: string;
  motorcycleModel: string;
  color: string;
  price: number;
  phone: string;
  address: string;
  city: string;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  createdAt: string;
}
