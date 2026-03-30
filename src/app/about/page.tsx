import EmailSignup from "@/components/cta/EmailSignup";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About StackRadar — software intelligence for builders.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            About StackRadar
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Software intelligence for founders, marketers, and builders who want
            an edge.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose-article">
          <p>
            StackRadar covers the tools, platforms, and trends shaping how
            people build, market, and grow online. We focus on signal over
            noise — surfacing what actually matters for people doing the work.
          </p>
          <p>
            We're not a traditional review site. We test tools. We compare
            platforms. We track what's gaining traction and report on why it
            matters. Every story is written with a simple question in mind:
            <strong> is this useful for someone building something?</strong>
          </p>

          <h2>What we cover</h2>
          <p>
            Our editorial focus spans AI tools, productivity software, marketing
            platforms, trend intelligence, business software, and the tools that
            help indie hackers, founders, and operators find leverage faster.
          </p>
          <p>
            We publish product breakdowns, comparison guides, trend reports, and
            reviews — all written from the perspective of someone who actually
            uses these tools to build.
          </p>

          <h2>Our approach</h2>
          <p>
            We believe the best product coverage comes from people who
            understand the problems these tools solve. Our editorial team brings
            experience across SaaS, marketing, ecommerce, and indie product
            development.
          </p>
          <p>
            Some of our content includes affiliate partnerships. We're
            transparent about that. We only cover products we'd genuinely
            recommend, and our editorial perspective is never for sale.
          </p>

          <h2>Get in touch</h2>
          <p>
            Have a tool you think we should cover? Want to work with us? Reach
            out at{" "}
            <a href="mailto:hello@stackradar.co">hello@stackradar.co</a>.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Follow the signal
          </h2>
          <p className="text-gray-600 mb-6">
            Get the best tool picks and trend insights delivered weekly.
          </p>
          <EmailSignup variant="inline" />
        </div>
      </section>
    </>
  );
}
