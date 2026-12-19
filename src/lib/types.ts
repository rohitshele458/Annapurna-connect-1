export type UserRole = "MESS" | "NGO" | "DELIVERY";

export type FoodStatus =
  | "AVAILABLE"
  | "CLAIMED"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "EXPIRED";

export type DeliveryStatus = "ASSIGNED" | "PICKED_UP" | "DELIVERED";

export type DietaryTag = "Veg" | "Vegan" | "Jain";

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationName: string;
  location: string;
  zone: string;
  phone: string;
  vehicleInfo: string | null;
}

export interface DeliveryDTO {
  id: string;
  foodListingId: string;
  riderId: string | null;
  pickupMode: string;
  status: DeliveryStatus;
  dropoffLocation: string;
  dropoffOrgName: string;
  routeDistanceKm: number;
  etaMinutes: number;
  assignedAt: string;
  pickedUpAt: string | null;
  deliveredAt: string | null;
  notes: string | null;
  rider?: {
    id: string;
    name: string;
    phone: string;
    organizationName: string;
    vehicleInfo: string | null;
  } | null;
}

export interface FoodListingDTO {
  id: string;
  title: string;
  description: string | null;
  servings: number;
  estimatedKg: number;
  dietaryTag: DietaryTag | string;
  allergenNotes: string | null;
  messName: string;
  pickupLocation: string;
  zone: string;
  distanceKm: number;
  imageUrl: string | null;
  preparedAt: string;
  shelfLifeMinutes: number;
  expiresAt: string;
  status: FoodStatus;
  claimNotes: string | null;
  impactMealsLogged: number | null;
  impactNotes: string | null;
  createdAt: string;
  claimedAt: string | null;
  messId: string;
  claimedByNgoId: string | null;
  claimedByNgo?: {
    id: string;
    name: string;
    organizationName: string;
    location: string;
    phone: string;
  } | null;
  delivery?: DeliveryDTO | null;
}

export interface ImpactStatsDTO {
  totalMealsRescued: number;
  totalKgSaved: number;
  activeListingsCount: number;
  inTransitCount: number;
  partnerOrgsCount: number;
  avgRescueMinutes: number;
}

export const DEMO_ACCOUNTS: Record<
  Lowercase<UserRole>,
  {
    email: string;
    password: string;
    role: UserRole;
    label: string;
    organization: string;
    dashboardPath: string;
    loginPath: string;
  }
> = {
  mess: {
    email: "mess@annapurna.edu",
    password: "annapurna123",
    role: "MESS",
    label: "Mess / Canteen Manager",
    organization: "Hostel-4 Annapurna Mess",
    dashboardPath: "/dashboard/mess",
    loginPath: "/login/mess",
  },
  ngo: {
    email: "ngo@annapurna.edu",
    password: "annapurna123",
    role: "NGO",
    label: "Partner NGO Kitchen",
    organization: "Asha Deep Community Kitchen",
    dashboardPath: "/dashboard/ngo",
    loginPath: "/login/ngo",
  },
  delivery: {
    email: "rider@annapurna.edu",
    password: "annapurna123",
    role: "DELIVERY",
    label: "Delivery Partner",
    organization: "GreenWheel Campus Fleet",
    dashboardPath: "/dashboard/delivery",
    loginPath: "/login/delivery",
  },
};
