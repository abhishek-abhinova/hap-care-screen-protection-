export type UserRole = "super_admin" | "manager" | "retailer" | "customer" | "service_center";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface IMEILookupResult {
  imei: string;
  brand: string;
  manufacturer: string;
  model: string;
  modelNumber: string;
  color: string;
  storage: string;
  ram: string;
  processor: string;
  network: string;
  androidVersion: string;
  releaseYear: number;
  imageUrl: string;
  blacklistStatus: "clean" | "blacklisted" | "unknown";
  activationStatus: "active" | "inactive";
  country: string;
  warrantyExpiry: string;
  riskScore: number;
  eligible: boolean;
}

export type DeviceStatus = "pending" | "under_review" | "verified" | "rejected" | "active";

export interface DeviceImage {
  type: "front" | "back" | "left" | "right" | "display_on" | "display_off";
  url: string;
}

export interface Device {
  id: string;
  customerId: string;
  imei: string;
  imei2?: string;
  brand: string;
  model: string;
  color: string;
  storage: string;
  purchaseDate: string;
  purchasePrice: number;
  invoiceUrl: string;
  images: DeviceImage[];
  videoUrl?: string;
  status: DeviceStatus;
  riskScore: number;
  verifiedBy?: string;
  verifiedAt?: string;
  managerComment?: string;
  createdAt: string;
}

export type PlanTier = "Silver" | "Gold" | "Premium" | "Enterprise";

export interface Plan {
  id: string;
  name: PlanTier;
  price: number;
  validity: number;
  repairLimit: number;
  deductible: number;
  benefits: string[];
  description: string;
  isPopular: boolean;
  isRecommended: boolean;
  isActive: boolean;
}

export interface ProtectionPlan {
  id: string;
  customerId: string;
  deviceId: string;
  planId: string;
  plan: Plan;
  startDate: string;
  endDate: string;
  status: "active" | "expired" | "cancelled" | "pending";
  repairsUsed: number;
}

export type ClaimStatus =
  | "submitted"
  | "verification"
  | "approved"
  | "pickup_scheduled"
  | "in_repair"
  | "quality_check"
  | "delivered"
  | "closed"
  | "rejected";

export interface ClaimTimelineEvent {
  status: ClaimStatus;
  timestamp: string;
  note?: string;
}

export interface Claim {
  id: string;
  customerId: string;
  deviceId: string;
  status: ClaimStatus;
  damageType: string;
  description: string;
  photos: string[];
  pickupAddress: Address;
  timeline: ClaimTimelineEvent[];
  createdAt: string;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  district: string;
  state: string;
  pinCode: string;
}

export interface Payment {
  id: string;
  orderId: string;
  customerId: string;
  amount: number;
  gst: number;
  total: number;
  method: "upi" | "card" | "netbanking" | "wallet";
  status: "pending" | "success" | "failed" | "refunded";
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  isRead: boolean;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}
