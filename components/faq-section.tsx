import type { FaqItem } from "@/app/faq-data";

/**
 * Renders a visible FAQ accordion plus FAQPage structured data.
 *
 * Server component — the JSON-LD is emitted during SSR so crawlers see it
 * without executing JavaScript. The accordion itself uses DaisyUI's
 * `collapse` with checkbox inputs, so it works with CSS alone and needs no
 * client-side state.
 */
export default function FaqSection({
  items,
  heading = "Pogosta vprašanja",
}: {
  items: FaqItem[];
  heading?: string;
}) {
  if (!items || items.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl lg:text-3xl font-serif font-bold text-gray-800 mb-2 text-center">
          {heading}
        </h2>
        <div className="w-12 h-0.5 bg-primary mx-auto mb-8" />

        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="collapse collapse-arrow bg-white/70 backdrop-blur-sm rounded-xl border border-gray-100 shadow-sm"
            >
              <input type="checkbox" aria-label={item.question} />
              <div className="collapse-title text-base lg:text-lg font-semibold text-gray-800 pr-12">
                {item.question}
              </div>
              <div className="collapse-content">
                <p className="text-gray-600 leading-relaxed pt-1">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
