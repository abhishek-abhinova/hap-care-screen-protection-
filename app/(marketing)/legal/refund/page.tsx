import { LegalLayout } from "@/components/legal/legal-layout";

const sections = [
  { id: "s1", title: "1. Introduction", content: `This Refund & Cancellation Policy explains the terms under which customers may request cancellation or refund for HapCare Screen Protection Plans.\n\nBy purchasing a HapCare plan, you agree to this policy.` },
  { id: "s2", title: "2. Cancellation Before Activation", content: `Customers may request cancellation before the protection plan has been activated, subject to verification by HapCare.\n\nIf the request is approved, the eligible amount will be refunded after deducting applicable payment gateway charges, taxes, or administrative fees (if any).` },
  { id: "s3", title: "3. Cancellation After Activation", content: `Once the protection plan has been successfully activated, it cannot be cancelled, except where required by applicable law or where HapCare specifically approves the request.` },
  { id: "s4", title: "4. Refund Eligibility", content: `A refund may be considered only in the following situations:\n\n- Duplicate payment made by mistake.\n- Payment received but the plan could not be activated due to a technical issue caused by HapCare.\n- Payment processed but no plan was issued.\n- Refund is required under applicable law.` },
  { id: "s5", title: "5. Situations Where Refund Will NOT Be Provided", content: `Refunds will generally not be available if:\n\n- The protection plan has already been activated.\n- A service request has already been submitted or approved.\n- Repair work has started.\n- The customer changes their mind after activation.\n- Incorrect information was provided by the customer.\n- Device verification fails because of false or misleading information.` },
  { id: "s6", title: "6. Service Charges", content: `Payment gateway charges, taxes, inspection fees, or verification charges (where applicable) may be deducted from eligible refunds.` },
  { id: "s7", title: "7. Refund Process", content: `Customers may request a refund by contacting:\n\nEmail: support@hapcare.in\nPhone: +91 8427275044\n\nThe request should include:\n\n- Registered Mobile Number\n- Registered Email Address\n- IMEI Number\n- Order ID\n- Payment Proof\n- Reason for Refund\n\nAdditional documents may be requested if required.` },
  { id: "s8", title: "8. Refund Timeline", content: `Once the refund is approved:\n\n- Processing by HapCare may take 5–7 business days.\n- The credited amount may take an additional 3–10 business days, depending on the payment provider or bank.` },
  { id: "s9", title: "9. Mode of Refund", content: `Approved refunds will be issued only through the original payment method or any other method approved by HapCare.\n\nCash refunds will not be provided.` },
  { id: "s10", title: "10. Fraud Prevention", content: `HapCare reserves the right to reject any refund request involving:\n\n- Fraudulent activity\n- Fake payment proof\n- Fake documents\n- False information\n- Intentional misuse of services\n\nLegal action may be taken where applicable.` },
  { id: "s11", title: "11. Policy Changes", content: `HapCare reserves the right to modify this Refund & Cancellation Policy at any time. The latest version published on the official website shall apply.` },
  { id: "s12", title: "12. Contact Us", content: `HapCare\n\nWebsite: hapcare.in\nEmail: support@hapcare.in\nPhone: +91 8427275044\nRegistered Address: To Be Updated` },
];

export default function RefundPage() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      effectiveDate="To Be Updated"
      sections={sections}
    />
  );
}
