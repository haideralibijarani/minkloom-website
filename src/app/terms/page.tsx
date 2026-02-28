import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for MinkLoom Ltd and its products including MinkOps, HomeOps, and BizOps.",
  openGraph: {
    title: "Terms of Service | MinkLoom Ltd",
    description:
      "Terms of Service for MinkLoom Ltd and its products including MinkOps, HomeOps, and BizOps.",
  },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="legal-page">
        <Link href="/" className="legal-back">
          &larr; Back to Home
        </Link>
        <h1>Terms of Service</h1>
        <p className="updated">Last updated: February 2025</p>

        <h2>1. Introduction</h2>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the
          services provided by MinkLoom Ltd (&ldquo;MinkLoom&rdquo;,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), a company
          registered in England and Wales with company number 17059830 and
          registered office at 167-169 Great Portland Street, 5th Floor, London,
          W1W 5PF, United Kingdom.
        </p>
        <p>
          By accessing or using our services, including MinkOps and any related
          products, you agree to be bound by these Terms.
        </p>

        <h2>2. Services</h2>
        <p>
          MinkLoom provides AI-powered software-as-a-service products for
          operations management. Our current product, MinkOps, includes HomeOps
          (household management) and BizOps (business operations management),
          delivered through WhatsApp and other communication platforms.
        </p>

        <h2>3. Subscriptions &amp; Payments</h2>
        <p>
          Access to our services requires a paid monthly subscription. Prices
          range from $49 to $179/month depending on the plan selected. All
          payments are processed securely through Stripe. Subscriptions renew
          automatically unless cancelled before the next billing cycle.
        </p>
        <p>
          You may cancel your subscription at any time through your account
          settings. Cancellation takes effect at the end of the current billing
          period. We do not provide refunds for partial billing periods.
        </p>

        <h2>4. Acceptable Use</h2>
        <p>
          You agree not to use our services for any unlawful purpose, to send
          spam or unsolicited messages, to impersonate others, or to interfere
          with the operation of our services. We reserve the right to suspend or
          terminate accounts that violate these terms.
        </p>

        <h2>5. Data &amp; Privacy</h2>
        <p>
          Your use of our services is also governed by our{" "}
          <Link href="/privacy" style={{ color: "var(--accent)" }}>
            Privacy Policy
          </Link>
          . We process data in accordance with applicable data protection laws,
          including GDPR where applicable.
        </p>

        <h2>6. Intellectual Property</h2>
        <p>
          All intellectual property rights in our services, including software,
          designs, and content, belong to MinkLoom Ltd. You are granted a
          limited, non-exclusive licence to use our services for the duration of
          your subscription.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, MinkLoom shall not be liable
          for any indirect, incidental, or consequential damages arising from
          your use of our services. Our total liability shall not exceed the
          amount you paid for the services in the preceding 12 months.
        </p>

        <h2>8. Changes to Terms</h2>
        <p>
          We may update these Terms from time to time. We will notify users of
          material changes via email or through our platform. Continued use of
          our services after such changes constitutes acceptance of the updated
          Terms.
        </p>

        <h2>9. Governing Law</h2>
        <p>
          These Terms are governed by the laws of England and Wales. Any disputes
          shall be subject to the exclusive jurisdiction of the courts of England
          and Wales.
        </p>

        <h2>10. Contact</h2>
        <p>
          For questions about these Terms, please contact us at{" "}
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
