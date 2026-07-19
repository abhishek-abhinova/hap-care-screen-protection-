import { LegalLayout } from "@/components/legal/legal-layout";

const sections = [
  { id: "s1", title: "1. Introduction", content: `Welcome to HapCare. By purchasing or using any HapCare Screen Protection Plan, you agree to these Terms & Conditions.\n\nImportant: HapCare is a Device Protection & Repair Service. It is not an insurance company, not an insurance policy, and does not provide insurance services.` },
  { id: "s2", title: "2. Eligibility", content: `The Screen Protection Plan is available only for eligible mobile phones verified by HapCare.\n\nThe customer must provide accurate information during registration.\n\nOnly the registered device will be eligible for service.` },
  { id: "s3", title: "3. Device Verification", content: `HapCare may verify the condition of your device before activating your plan.\n\nCustomers may be required to upload photos, videos, invoices, IMEI details or other verification documents.\n\nProviding false information may result in rejection of service.` },
  { id: "s4", title: "4. Plan Activation", content: `The plan becomes active only after:\n\n- Successful payment\n- Device verification\n- Approval by HapCare` },
  { id: "s5", title: "5. Coverage", content: `The Screen Protection Plan covers accidental screen damage as mentioned in the selected plan.\n\nCoverage applies only during the active validity period.` },
  { id: "s6", title: "6. What is NOT Covered", content: `The following are not covered:\n\n- Water or liquid damage\n- Battery issues\n- Charging problems\n- Camera damage\n- Software issues\n- Motherboard damage\n- Cosmetic scratches\n- Intentional damage\n- Fire damage\n- Theft or loss\n- Accessories\n- Damage before plan activation\n- Damage caused by unauthorized repairs` },
  { id: "s7", title: "7. Display Replacement Policy", content: `Replacement display quality depends on the device's existing condition.\n\nIf the device originally contains a genuine/original display, replacement will be provided according to the applicable plan and service availability.\n\nIf the device already contains a duplicate, aftermarket, refurbished or non-original display before the damage occurred, HapCare may replace it with a compatible non-original display.\n\nCustomers agree to this condition before requesting service.` },
  { id: "s8", title: "8. Authorized Service Centers", content: `All repairs will be performed only by HapCare-authorized service partners or authorized service centers.\n\nCustomers must not repair the device themselves before approval.\n\nUnauthorized repairs may cancel eligibility.` },
  { id: "s9", title: "9. Service Request", content: `Customers must submit a service request through the HapCare website, mobile application or customer support.\n\nAdditional verification may be requested before approval.` },
  { id: "s10", title: "10. Required Documents", content: `Customers may be asked to provide:\n\n- Purchase invoice\n- IMEI Number\n- Device photographs\n- Identity proof (if required)\n- Other supporting documents` },
  { id: "s11", title: "11. Customer Responsibilities", content: `Customers must:\n\n- Provide correct information\n- Protect account credentials\n- Use the service honestly\n- Cooperate during verification\n- Follow service instructions` },
  { id: "s12", title: "12. Fraud & Misuse", content: `HapCare reserves the right to reject any request involving:\n\n- Fake invoices\n- Fake IMEI\n- Edited documents\n- False claims\n- Intentional damage\n- Misrepresentation\n\nLegal action may be taken where applicable.` },
  { id: "s13", title: "13. Service Time", content: `Repair duration depends on:\n\n- Spare part availability\n- Device model\n- Service center workload\n- Technical inspection\n\nEstimated timelines are not guaranteed.` },
  { id: "s14", title: "14. Payments", content: `All payments are final unless otherwise specified.\n\nPrices may change without prior notice.` },
  { id: "s15", title: "15. Cancellation & Refund", content: `Approved plans may be subject to the cancellation and refund policy published by HapCare.\n\nNo refund will be issued after service has been successfully provided unless required by applicable law.` },
  { id: "s16", title: "16. Limitation of Liability", content: `HapCare's liability is limited to the benefits specifically available under the purchased protection plan.\n\nHapCare shall not be responsible for indirect, incidental, consequential or business losses arising from the use or inability to use the service.` },
  { id: "s17", title: "17. Changes to Terms", content: `HapCare may update these Terms & Conditions from time to time.\n\nThe latest version published on the website shall apply.` },
  { id: "s18", title: "18. Privacy", content: `Customer information will be handled according to HapCare's Privacy Policy.` },
  { id: "s19", title: "19. Governing Law", content: `These Terms & Conditions shall be governed by the laws of India.\n\nAny dispute shall be subject to the jurisdiction of the competent courts.` },
  { id: "s20", title: "20. Contact Us", content: `HapCare\n\nWebsite: hapcare.in\nSupport Email: support@hapcare.in\nPhone: +91 8427275044\nRegistered Address: To Be Updated` },
];

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      effectiveDate="To Be Updated"
      sections={sections}
      showAgreeButton
    />
  );
}
