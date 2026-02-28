import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for MinkLoom Ltd. Learn how we collect, use, and protect your personal data.",
  openGraph: {
    title: "Privacy Policy | MinkLoom Ltd",
    description:
      "Privacy Policy for MinkLoom Ltd. Learn how we collect, use, and protect your personal data.",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="legal-page">
        <Link href="/" className="legal-back">
          &larr; Back to Home
        </Link>
        <h1>Privacy Policy</h1>
        <p className="updated">Last updated: February 2025</p>

        <h2>1. Introduction</h2>
        <p>
          MinkLoom Ltd (&ldquo;MinkLoom&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting
          your privacy. This Privacy Policy explains how we collect, use, and
          protect your personal data when you use our services.
        </p>
        <p>
          MinkLoom Ltd is the data controller. Our registered address is 167-169
          Great Portland Street, 5th Floor, London, W1W 5PF, United Kingdom.
        </p>

        <h2>2. Data We Collect</h2>
        <p>
          We collect information you provide directly, including your name, email
          address, phone number, and payment information. When you use our
          WhatsApp-based services, we process messages and voice notes you send
          through the platform. We also collect usage data such as interaction
          patterns, feature usage, and technical data about your device.
        </p>

        <h2>3. How We Use Your Data</h2>
        <p>
          We use your data to provide and improve our services, process payments
          through Stripe, send service communications, provide customer support,
          and comply with legal obligations. We use AI to process messages and
          voice notes for task management purposes as part of our core service
          delivery.
        </p>

        <h2>4. Data Sharing</h2>
        <p>
          We share data with trusted service providers who help us operate our
          services, including Stripe (payments), Twilio (WhatsApp messaging),
          OpenAI (AI processing), Supabase (data storage), and Vercel (hosting).
          We do not sell your personal data to third parties.
        </p>

        <h2>5. Data Retention</h2>
        <p>
          We retain your data for as long as your account is active and for a
          reasonable period thereafter for legal and business purposes. You may
          request deletion of your data at any time by contacting us.
        </p>

        <h2>6. Your Rights</h2>
        <p>
          Depending on your location, you may have rights including: access to
          your personal data, rectification of inaccurate data, erasure of your
          data, restriction of processing, data portability, and the right to
          object to processing. To exercise any of these rights, contact us at{" "}
          <a
            href="mailto:minkloomltd@gmail.com"
            style={{ color: "var(--accent)" }}
          >
            minkloomltd@gmail.com
          </a>
          .
        </p>

        <h2>7. Security</h2>
        <p>
          We implement appropriate technical and organisational measures to
          protect your data, including encryption in transit and at rest, access
          controls, and regular security reviews.
        </p>

        <h2>8. International Transfers</h2>
        <p>
          Your data may be processed in countries outside the UK and EEA. Where
          this occurs, we ensure appropriate safeguards are in place in
          accordance with applicable data protection laws.
        </p>

        <h2>9. Cookies</h2>
        <p>
          Our website uses essential cookies to ensure proper functionality. We
          do not use advertising or tracking cookies.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you
          of significant changes via email or through our services.
        </p>

        <h2>11. Contact</h2>
        <p>
          For privacy-related enquiries, please contact us at{" "}
          <a
            href="mailto:minkloomltd@gmail.com"
            style={{ color: "var(--accent)" }}
          >
            minkloomltd@gmail.com
          </a>
          .
        </p>
      </div>
      <Footer />
    </>
  );
}
