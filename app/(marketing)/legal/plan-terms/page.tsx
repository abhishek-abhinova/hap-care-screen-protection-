import { LegalLayout } from "@/components/legal/legal-layout";

const sections = [
  { id: "s1", title: "1. Overview", content: `The HapCare Screen Protection Plan is a device protection and repair service designed to assist eligible customers with accidental screen damage during the active plan period.\n\nThis is not an insurance policy or insurance product.` },
  { id: "s2", title: "2. Eligible Devices", content: `The plan is available only for eligible smartphones successfully registered and verified by HapCare.\n\nOnly the device registered under the plan is covered.` },
  { id: "s3", title: "3. Plan Activation", content: `The protection plan becomes active only after:\n\n- Successful payment.\n- Device verification by HapCare.\n- Activation confirmation.\n\nUntil activation is completed, no protection benefits are available.` },
  { id: "s4", title: "4. Coverage", content: `The plan covers accidental physical damage to the front display/screen of the registered mobile device, subject to the selected plan and these Terms.` },
  { id: "s5", title: "5. Service Limits", content: `The number of repair services available depends on the specific protection plan purchased.\n\nOnce the service limit under the selected plan is exhausted, no further benefits will be available unless a new eligible plan is purchased.` },
  { id: "s6", title: "6. What's Covered", content: `Subject to inspection and approval, the plan may include:\n\n- Accidental screen/display damage.\n- Touchscreen damage caused by accidental impact.\n- Display replacement where approved by HapCare.` },
  { id: "s7", title: "7. What's Not Covered", content: `The plan does not cover:\n\n- Water or liquid damage.\n- Battery issues.\n- Motherboard failure.\n- Camera damage.\n- Charging port issues.\n- Speaker or microphone faults.\n- Software or operating system issues.\n- Frame or body damage.\n- Intentional or fraudulent damage.\n- Theft or loss of the device.\n- Accessories such as charger, cable, earphones or SIM card.\n- Damage occurring before plan activation.\n- Repairs performed without HapCare approval.` },
  { id: "s8", title: "8. Display Replacement Policy", content: `Display replacement depends on the device's existing condition.\n\n- If the device already has a duplicate, aftermarket, refurbished or non-original display before the incident, the replacement may also be a compatible non-original display.\n- If the device has an original display, replacement will be provided according to the selected plan, technical feasibility and spare part availability.\n\nThe quality and compatibility of replacement parts will be determined by HapCare and its authorized service partners.` },
  { id: "s9", title: "9. Authorized Repairs", content: `Repairs will be carried out only through HapCare-authorized service centers or authorized service partners.\n\nCustomers must not repair the device elsewhere before obtaining approval from HapCare.` },
  { id: "s10", title: "10. Service Request Process", content: `To request service, customers must:\n\n- Log in to the HapCare app or website.\n- Submit a service request.\n- Upload required documents and photographs.\n- Cooperate during verification.\n\nAdditional information may be requested where necessary.` },
  { id: "s11", title: "11. Required Documents", content: `Customers may be required to provide:\n\n- Purchase Invoice.\n- IMEI Number.\n- Device Photographs.\n- Identity Proof (where required).\n- Other supporting documents.` },
  { id: "s12", title: "12. Inspection & Approval", content: `Every service request is subject to technical inspection and verification.\n\nApproval is at the discretion of HapCare after reviewing the submitted information.` },
  { id: "s13", title: "13. Customer Responsibilities", content: `Customers agree to:\n\n- Provide accurate information.\n- Protect their registered account.\n- Report damage honestly.\n- Cooperate during verification.\n- Follow all service instructions.` },
  { id: "s14", title: "14. Fraud Prevention", content: `HapCare reserves the right to reject service requests involving:\n\n- Fake invoices.\n- Fake IMEI numbers.\n- Edited or forged documents.\n- Intentional damage.\n- False information.\n- Misuse of the protection plan.\n\nWhere appropriate, legal action may be taken.` },
  { id: "s15", title: "15. Repair Timeline", content: `Repair time depends on:\n\n- Device model.\n- Spare part availability.\n- Service center workload.\n- Technical inspection.\n\nEstimated timelines are not guaranteed.` },
  { id: "s16", title: "16. Limitation of Liability", content: `HapCare's responsibility is limited to the services provided under the purchased Screen Protection Plan.\n\nHapCare shall not be liable for indirect, incidental, consequential, business or data loss resulting from the use of the service.` },
  { id: "s17", title: "17. Modification of Terms", content: `HapCare may revise these terms from time to time. The latest version available on the official website shall apply.` },
  { id: "s18", title: "18. Contact Us", content: `HapCare\n\nWebsite: hapcare.in\nEmail: support@hapcare.in\nPhone: +91 8427275044\nRegistered Address: To Be Updated` },
];

export default function PlanTermsPage() {
  return (
    <LegalLayout
      title="Screen Protection Plan Terms"
      effectiveDate="To Be Updated"
      sections={sections}
      showAgreeButton
    />
  );
}
