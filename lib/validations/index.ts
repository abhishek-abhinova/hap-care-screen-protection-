import { z } from "zod";

export const otpSchema = z.object({
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  otp: z.string().length(6, "OTP must be 6 digits").optional(),
});

export const personalInfoSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  address: z.string().min(5, "Enter full address"),
  state: z.string().min(1, "Select a state"),
  district: z.string().min(1, "Enter district"),
  pinCode: z.string().regex(/^\d{6}$/, "Enter valid 6-digit PIN code"),
});

export const deviceInfoSchema = z.object({
  brand: z.string().min(1, "Select device brand"),
  model: z.string().min(1, "Enter device model"),
  purchaseDate: z.string().min(1, "Select purchase date"),
  purchasePrice: z.number().min(1000, "Enter valid purchase price"),
  imei: z.string().regex(/^\d{15}$/, "IMEI must be exactly 15 digits"),
  imei2: z.string().regex(/^\d{15}$/, "IMEI must be exactly 15 digits").optional().or(z.literal("")),
});

export const claimSchema = z.object({
  deviceId: z.string().min(1, "Select a device"),
  damageType: z.string().min(1, "Select damage type"),
  description: z.string().min(20, "Describe the damage in at least 20 characters"),
  pickupAddress: z.string().min(5, "Enter pickup address"),
  preferredDate: z.string().min(1, "Select preferred pickup date"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
