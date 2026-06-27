import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for MinkLoom Ltd, an applied AI studio building and operating AI agents, automations, and systems.",
  openGraph: {
    title: "Terms of Service | MinkLoom Ltd",
    description:
      "Terms of Service for MinkLoom Ltd, an applied AI studio building and operating AI agents, automations, and systems.",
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
        <p className="updated">Last updated: June 2026</p>

        <h2>1. Introduction</h2>
        <p>
          These Terms of Service (&ldquo;Terms&rdquo;) govern your engagement
          with and use of the services provided by MinkLoom Ltd
          (&ldquo;MinkLoom&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
          &ldquo;our&rdquo;), a company registered in England and Wales with
          company number 17059830 and registered office at 167-169 Great
          Portland Street, 5th Floor, London, W1W 5PF, United Kingdom.
        </p>
        <p>
          By engaging us, accessing this website, or using any service we
          provide, you agree to be bound by these Terms. Where we enter into a
          separate written agreement, statement of work, or proposal with you,
          that agreement governs in the event of any conflict with these Terms.
        </p>

        <h2>2. Services</h2>
        <p>
          MinkLoom is an applied AI studio. We design, build, deploy, and operate
          AI-powered systems — including AI agents, automations, custom systems,
          and the operational products that grow out of them — for our clients.
          The specific scope, deliverables, and timeline of any engagement are
          defined in a statement of work, proposal, or other written agreement
          between you and MinkLoom.
        </p>

        <h2>3. Engagements &amp; Fees</h2>
        <p>
          Fees are set out in the applicable statement of work or proposal and
          may be structured as fixed-price projects, retainers, or ongoing fees
          for systems we host and operate on your behalf. Unless otherwise
          agreed in writing, invoices are payable within 14 days of the invoice
          date. Payments may be processed through Stripe or by bank transfer.
        </p>
        <p>
          Late payments may result in suspension of work or of any systems we
          operate for you. Fees are non-refundable for work already performed.
          Either party may terminate an engagement in accordance with the terms
          of the applicable statement of work; on termination, you remain liable
          for all work performed and costs incurred up to the termination date.
        </p>

        <h2>4. Acceptable Use</h2>
        <p>
          You agree not to use our services or any systems we build or operate
          for you for any unlawful purpose, to send spam or unsolicited
          messages, to impersonate others, or to interfere with the operation of
          our services or those of our providers (including the WhatsApp Business
          Platform). We reserve the right to suspend or terminate an engagement
          where these terms are violated.
        </p>

        <h2>5. Data &amp; Privacy</h2>
        <p>
          Our handling of personal data is governed by our{" "}
          <Link href="/privacy">Privacy Policy</Link>. Where we process personal
          data on your behalf as part of an engagement, we do so as your
          processor under the terms of the applicable agreement and applicable
          data protection laws, including the UK GDPR where relevant.
        </p>

        <h2>6. Intellectual Property</h2>
        <p>
          Ownership of deliverables created for you is set out in the applicable
          statement of work. Unless otherwise agreed in writing, MinkLoom retains
          all rights in its pre-existing materials, tools, frameworks, and
          general know-how, and grants you a non-exclusive licence to use them to
          the extent necessary to benefit from the deliverables. Owned products
          and platforms that MinkLoom builds, runs, and offers as software remain
          the property of MinkLoom Ltd.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, MinkLoom shall not be liable
          for any indirect, incidental, or consequential damages arising from
          your use of our services. Our total liability arising out of or in
          connection with an engagement shall not exceed the total fees paid to
          us under that engagement in the preceding 12 months.
        </p>

        <h2>8. Changes to Terms</h2>
        <p>
          We may update these Terms from time to time. We will post the updated
          Terms on this website and, where appropriate, notify clients of
          material changes by email. Continued use of our services after such
          changes constitutes acceptance of the updated Terms.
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
          <a href="mailto:minkloomltd@gmail.com">minkloomltd@gmail.com</a>
          .
        </p>
      </div>
      <Footer />
    </>
  );
}
