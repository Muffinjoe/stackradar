import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for StackRadar.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            How we collect, use, and protect your information.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose-article">
          <p>
            <strong>Last updated:</strong> March 30, 2026
          </p>

          <p>
            StackRadar (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
            respects your privacy and is committed to protecting the personal
            information you share with us. This Privacy Policy explains what
            data we collect, how we use it, and what choices you have.
          </p>

          <h2>Information We Collect</h2>
          <p>We collect the following types of information:</p>
          <ul>
            <li>
              <strong>Email address:</strong> When you subscribe to our
              newsletter or contact us, we collect your email address.
            </li>
            <li>
              <strong>Usage data:</strong> We automatically collect anonymized
              analytics data such as pages visited, time on site, referral
              source, browser type, and device information.
            </li>
            <li>
              <strong>Contact form data:</strong> When you reach out through our
              contact form, we collect the name, email, and message content you
              provide.
            </li>
          </ul>
          <p>
            We do not collect sensitive personal information such as payment
            details, government IDs, or health data.
          </p>

          <h2>How We Use Cookies</h2>
          <p>
            StackRadar uses cookies and similar tracking technologies for the
            following purposes:
          </p>
          <ul>
            <li>
              <strong>Analytics cookies:</strong> To understand how visitors
              interact with our site so we can improve the content and
              experience.
            </li>
            <li>
              <strong>Advertising cookies:</strong> Our advertising partners may
              set cookies to deliver relevant ads and measure campaign
              performance.
            </li>
            <li>
              <strong>Functional cookies:</strong> To remember your preferences
              and provide a better browsing experience.
            </li>
          </ul>
          <p>
            You can control cookie settings through your browser preferences.
            Disabling certain cookies may affect site functionality.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            We work with trusted third-party services that may collect or
            process data on our behalf:
          </p>
          <ul>
            <li>
              <strong>Analytics providers:</strong> We use analytics tools to
              measure site traffic and user behavior. These services collect
              anonymized usage data.
            </li>
            <li>
              <strong>Affiliate networks:</strong> When you click an affiliate
              link, the affiliate partner may set cookies to track referrals.
              These are subject to the partner&apos;s own privacy policies.
            </li>
            <li>
              <strong>Advertising partners:</strong> We may work with
              advertising platforms that use cookies and tracking pixels to
              deliver and measure ads.
            </li>
            <li>
              <strong>Email service providers:</strong> We use a third-party
              platform to manage our newsletter and email communications.
            </li>
          </ul>

          <h2>Email Communications</h2>
          <p>
            If you subscribe to our newsletter, we will send you periodic emails
            with editorial content, product recommendations, and updates. Every
            email includes an unsubscribe link, and you can opt out at any time.
            We will never sell or share your email address with third parties for
            their marketing purposes.
          </p>

          <h2>Data Retention</h2>
          <p>
            We retain your personal information only for as long as necessary to
            fulfill the purposes described in this policy. Newsletter subscriber
            data is kept until you unsubscribe. Analytics data is retained in
            anonymized form and is not linked to individual identities. Contact
            form submissions are retained for a reasonable period to respond to
            and resolve inquiries.
          </p>

          <h2>Your Rights</h2>
          <p>
            Depending on your location, you may have the following rights
            regarding your personal data:
          </p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt out of email communications at any time</li>
            <li>Object to or restrict certain data processing activities</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us at the email
            address below.
          </p>

          <h2>Data Security</h2>
          <p>
            We take reasonable measures to protect your personal information
            from unauthorized access, alteration, or destruction. However, no
            method of transmission over the internet is completely secure, and
            we cannot guarantee absolute security.
          </p>

          <h2>Children&apos;s Privacy</h2>
          <p>
            StackRadar is not directed at children under 13. We do not knowingly
            collect personal information from children. If you believe a child
            has provided us with personal data, please contact us and we will
            take steps to remove it.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated revision date. We encourage you
            to review this policy periodically.
          </p>

          <h2>Contact</h2>
          <p>
            If you have questions or concerns about this Privacy Policy or your
            personal data, please contact us at{" "}
            <a href="mailto:hello@stackradar.co">hello@stackradar.co</a>.
          </p>
        </div>
      </section>
    </>
  );
}
