import { IMEILookupResult } from "@/types";

export function validateIMEI(imei: string): boolean {
  if (!/^\d{15}$/.test(imei)) return false;
  let sum = 0;
  for (let i = 0; i < 15; i++) {
    let digit = parseInt(imei[i]);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

// Mock IMEI lookup — replace with real API call
export async function lookupIMEI(imei: string): Promise<IMEILookupResult> {
  await new Promise((r) => setTimeout(r, 1800));

  const brands: Record<string, Partial<IMEILookupResult>> = {
    "35": { brand: "Apple", manufacturer: "Apple Inc.", model: "iPhone 15 Pro", modelNumber: "A3101", processor: "A17 Pro", network: "5G", androidVersion: "iOS 17" },
    "86": { brand: "Samsung", manufacturer: "Samsung Electronics", model: "Galaxy S24 Ultra", modelNumber: "SM-S928B", processor: "Snapdragon 8 Gen 3", network: "5G", androidVersion: "Android 14" },
    "35890": { brand: "OnePlus", manufacturer: "OnePlus Technology", model: "OnePlus 12", modelNumber: "CPH2573", processor: "Snapdragon 8 Gen 3", network: "5G", androidVersion: "Android 14" },
  };

  const prefix = imei.substring(0, 2);
  const deviceData = brands[prefix] || brands["86"];

  return {
    imei,
    brand: deviceData.brand || "Samsung",
    manufacturer: deviceData.manufacturer || "Samsung Electronics",
    model: deviceData.model || "Galaxy S24",
    modelNumber: deviceData.modelNumber || "SM-S921B",
    color: "Titanium Black",
    storage: "256GB",
    ram: "12GB",
    processor: deviceData.processor || "Snapdragon 8 Gen 3",
    network: deviceData.network || "5G",
    androidVersion: deviceData.androidVersion || "Android 14",
    releaseYear: 2024,
    imageUrl: "https://via.placeholder.com/200x400/6366F1/ffffff?text=Device",
    blacklistStatus: "clean",
    activationStatus: "active",
    country: "India",
    warrantyExpiry: "2025-12-31",
    riskScore: Math.floor(Math.random() * 30) + 70,
    eligible: true,
  };
}
