# HapCare – Mobile Screen Protection Platform

> **HapCare is a Device Protection & Repair Service. It is NOT an Insurance Company or Insurance Policy.**

## Quick Start

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## All Routes

### Marketing
| URL | Page |
|-----|------|
| `/` | Homepage |
| `/plans` | Protection Plans |
| `/verify-device` | IMEI Verification |
| `/about` | About |
| `/contact` | Contact |
| `/legal/terms` | Terms & Conditions |
| `/legal/privacy` | Privacy Policy |
| `/legal/refund` | Refund Policy |
| `/legal/plan-terms` | Plan Terms |

### Auth
| URL | Page |
|-----|------|
| `/login` | Login (with portal links) |
| `/register` | 6-step registration wizard |

### Customer Portal
| URL | Page |
|-----|------|
| `/customer/dashboard` | Overview |
| `/customer/devices` | My Devices |
| `/customer/claims` | Claims |
| `/customer/payments` | Payment History |
| `/customer/warranty` | Warranty Card |
| `/customer/support` | Support |

### Retailer Portal
| URL | Page |
|-----|------|
| `/retailer/dashboard` | Overview + Quick Actions |
| `/retailer/imei-scanner` | IMEI Scanner |
| `/retailer/register-customer` | Register Customer |
| `/retailer/upload-device` | Upload Documents |
| `/retailer/plans` | Plans |
| `/retailer/commissions` | Commissions |

### Manager Portal
| URL | Page |
|-----|------|
| `/manager/dashboard` | Overview |
| `/manager/pending-devices` | Device Verification |
| `/manager/pending-claims` | Claim Approval |
| `/manager/retailers` | Retailers |
| `/manager/reports` | Reports |

### Admin Panel
| URL | Page |
|-----|------|
| `/admin/dashboard` | Enterprise Analytics |
| `/admin/users` | User Management |
| `/admin/plans` | Plan Management |
| `/admin/service-centers` | Service Centers |
| `/admin/payments` | Payments |
| `/admin/cms` | Content Management |
| `/admin/audit-logs` | Audit Logs |

### Service Center
| URL | Page |
|-----|------|
| `/service-center/dashboard` | Overview |
| `/service-center/repairs` | Active Repairs |
| `/service-center/inventory` | Parts Inventory |

---

## IMEI Scanner

The IMEI scanner at `/retailer/imei-scanner` supports:
- **Camera scan** — uses device camera to scan barcodes/QR
- **Manual entry** — with real-time Luhn algorithm validation
- **Dual SIM** — supports IMEI 1 + IMEI 2
- **Image upload** — OCR-ready placeholder

After lookup, displays: brand, model, specs, blacklist status, risk score, eligibility.

---

## Environment Variables

Copy `.env.local` and fill in your keys:

```env
NEXT_PUBLIC_RAZORPAY_KEY=rzp_live_xxx
IMEI_API_KEY=your_imei_api_key
CLOUDINARY_CLOUD_NAME=hapcare
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret
```

---

## Tech Stack

- **Next.js 15** + React 19 + TypeScript
- **Tailwind CSS** + Glassmorphism design
- **Framer Motion** animations
- **Recharts** dashboard charts
- **TanStack Query** data fetching
- **React Hook Form** + Zod validation
- **Sonner** toast notifications
- **QRCode.react** warranty cards

---

## Legal

All legal pages contain verbatim content as provided:
- Terms & Conditions (20 sections)
- Privacy Policy (14 sections)
- Refund & Cancellation Policy (12 sections)
- Screen Protection Plan Terms (18 sections)

Each page has sticky TOC, search, accordion sections, print, and PDF download.
