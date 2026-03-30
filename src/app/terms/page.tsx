import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for StackRadar.",
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Please read these terms carefully before using StackRadar.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose-article">
          <p>
            <strong>Last updated:</strong> March 30, 2026
          </p>

          <h2>Acceptance of Terms</h2>
          <p>
            By accessing or using StackRadar (&quot;the Site&quot;), you agree to
            be bound by these Terms of Service. If you do not agree to these
            terms, please do not use the Site. We reserve the right to update
            these terms at any time, and your continued use of the Site
            constitutes acceptance of any changes.
          </p>

          <h2>Description of Service</h2>
          <p>
            StackRadar is an editorial publication that provides software
            reviews, product comparisons, trend analysis, and related content
            for founders, marketers, and builders. Our content is designed to
            help readers make informed decisions about the tools and platforms
            they use.
          </p>

          <h2>Affiliate Disclosure</h2>
          <p>
            Some of the links on StackRadar are affiliate links. This means
            that if you click on a link and make a purchase, we may receive a
            commission at no additional cost to you. These affiliate
            partnerships help support our editorial operations and allow us to
            continue producing independent content.
          </p>
          <p>
            Affiliate relationships never influence our editorial judgement. We
            only recommend products and services we genuinely believe are
            valuable to our readers. Our reviews and opinions are our own, and
            we are committed to providing honest, unbiased coverage regardless
            of any affiliate arrangements.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            All content on StackRadar &mdash; including articles, graphics,
            logos, and design elements &mdash; is the property of StackRadar
            and is protected by applicable copyright and intellectual property
            laws. You may not reproduce, distribute, or create derivative works
            from our content without prior written permission.
          </p>
          <p>
            You may share links to our content and quote brief excerpts for
            non-commercial purposes, provided you include proper attribution
            and a link back to the original article.
          </p>

          <h2>User Conduct</h2>
          <p>
            When using StackRadar, you agree not to:
          </p>
          <ul>
            <li>Use the Site for any unlawful purpose or in violation of any applicable laws</li>
            <li>Attempt to gain unauthorized access to any part of the Site or its systems</li>
            <li>Interfere with or disrupt the Site&apos;s infrastructure or services</li>
            <li>Scrape, harvest, or collect content from the Site without permission</li>
            <li>Impersonate any person or entity in communications with us</li>
          </ul>

          <h2>Disclaimer</h2>
          <p>
            The content on StackRadar is provided for informational purposes
            only and does not constitute professional, financial, legal, or
            technical advice. While we strive to keep our content accurate and
            up to date, we make no warranties or representations about the
            completeness, reliability, or suitability of any information on the
            Site.
          </p>
          <p>
            Software products, pricing, and features discussed on the Site may
            change without notice. We encourage readers to verify current
            details directly with the product providers before making purchasing
            decisions.
          </p>

          <h2>Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, StackRadar and its team
            shall not be liable for any direct, indirect, incidental,
            consequential, or punitive damages arising from your use of the
            Site, reliance on any content, or any actions taken based on
            information provided on the Site.
          </p>
          <p>
            This includes, without limitation, damages related to purchasing
            decisions made based on our reviews or recommendations, or any
            issues arising from third-party products or services linked from
            the Site.
          </p>

          <h2>Third-Party Links</h2>
          <p>
            StackRadar contains links to third-party websites and services. We
            are not responsible for the content, privacy practices, or
            availability of these external sites. Accessing third-party links is
            at your own risk and subject to the terms and policies of those
            sites.
          </p>

          <h2>Changes to These Terms</h2>
          <p>
            We may revise these Terms of Service at any time by updating this
            page. The &quot;Last updated&quot; date at the top of this page
            reflects the most recent revision. We encourage you to review these
            terms periodically. Your continued use of the Site after any changes
            constitutes your acceptance of the revised terms.
          </p>

          <h2>Contact</h2>
          <p>
            If you have any questions about these Terms of Service, please
            contact us at{" "}
            <a href="mailto:hello@stackradar.co">hello@stackradar.co</a>.
          </p>
        </div>
      </section>
    </>
  );
}
