import { LegalLayout } from "@/components/legal/legal-layout";

const sections = [
  { id: "s1", title: "1. Introduction", content: `HapCare ("we", "our", or "us") values your privacy. This Privacy Policy explains how we collect, use, store, share, and protect your personal information when you use our website, mobile application, or services.\n\nBy using HapCare, you agree to this Privacy Policy.` },
  { id: "s2", title: "2. Information We Collect", content: `We may collect the following information:\n\nPersonal Information\n- Full Name\n- Mobile Number\n- Email Address\n- Residential Address\n- PIN Code\n\nDevice Information\n- Device Brand\n- Device Model\n- IMEI Number\n- Device Purchase Invoice\n- Device Images\n- Device Verification Photos or Videos\n\nPayment Information\nPayment transactions are processed through secure third-party payment gateways. HapCare does not store complete debit card, credit card, UPI PIN, or banking passwords.\n\nTechnical Information\n- IP Address\n- Browser Type\n- Operating System\n- Device Information\n- Login Activity\n- Website Usage Data` },
  { id: "s3", title: "3. Why We Collect Information", content: `We collect information to:\n\n- Register your account.\n- Verify your device.\n- Activate your protection plan.\n- Process service requests.\n- Communicate with customers.\n- Improve our services.\n- Detect fraud or misuse.\n- Comply with legal obligations.` },
  { id: "s4", title: "4. Device Verification", content: `To prevent fraud, HapCare may request:\n\n- Device photos\n- Device videos\n- Purchase invoice\n- IMEI verification\n- Additional documents where required\n\nFailure to provide requested information may affect eligibility for services.` },
  { id: "s5", title: "5. Sharing of Information", content: `HapCare does not sell your personal information.\n\nYour information may be shared only with:\n\n- Authorized Service Centers\n- Authorized Service Partners\n- Payment Service Providers\n- Government Authorities (where legally required)\n- Technology Service Providers supporting our platform\n\nInformation is shared only to the extent necessary to provide services or comply with legal obligations.` },
  { id: "s6", title: "6. Data Security", content: `We use reasonable administrative, technical, and organizational measures to protect your information against unauthorized access, alteration, disclosure, or destruction.\n\nHowever, no internet-based system can guarantee absolute security.` },
  { id: "s7", title: "7. Data Retention", content: `Your information may be retained as long as necessary to:\n\n- Provide services\n- Resolve disputes\n- Prevent fraud\n- Meet legal and regulatory requirements\n\nAfter that period, information may be securely deleted or anonymized where appropriate.` },
  { id: "s8", title: "8. Cookies", content: `Our website may use cookies and similar technologies to:\n\n- Improve user experience\n- Remember preferences\n- Analyze website traffic\n- Enhance security\n\nYou may disable cookies through your browser settings, although some features may not function properly.` },
  { id: "s9", title: "9. User Responsibilities", content: `You are responsible for:\n\n- Providing accurate information.\n- Keeping your account credentials secure.\n- Informing HapCare of any unauthorized account activity.` },
  { id: "s10", title: "10. Children's Privacy", content: `HapCare services are not intended for individuals under 18 years of age without the consent of a parent or legal guardian.` },
  { id: "s11", title: "11. Third-Party Services", content: `Our website or application may contain links to third-party websites or services. HapCare is not responsible for the privacy practices or content of those third parties.` },
  { id: "s12", title: "12. Changes to this Privacy Policy", content: `HapCare may update this Privacy Policy from time to time. The latest version will always be available on our official website.` },
  { id: "s13", title: "13. Your Rights", content: `Subject to applicable law, you may request to:\n\n- Access your personal information.\n- Correct inaccurate information.\n- Update your account details.\n- Request deletion of eligible information.\n- Contact us regarding privacy concerns.\n\nSome requests may be limited where we are legally required to retain certain information.` },
  { id: "s14", title: "14. Contact Us", content: `HapCare\n\nWebsite: hapcare.in\nEmail: support@hapcare.in\nPhone: +91 8427275044\nRegistered Address: To Be Updated` },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      effectiveDate="To Be Updated"
      sections={sections}
    />
  );
}
