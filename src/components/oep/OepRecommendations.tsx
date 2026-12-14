// These two legacy CTAs go directly to the plan finder, without a ZIP modal.
export default function OepRecommendations({ placement }: { placement: "provider" | "medigap" }) {
  const medigap = placement === "medigap";
  return (
    <aside className="my-9 rounded-xl border-l-4 border-[#0D9488] bg-[#1B2A4A] p-6 sm:p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-white mb-3">
        {medigap ? "Find the Right Medicare Plan for Your Area" : "Find the Right Medicare Plan for You"}
      </h2>
      <p className="text-white/90 leading-relaxed">Answer a few questions to explore plans in your area.</p>
      <a
        id={medigap ? "inline-cta-faq_simple_switch-medicare-advantage-to-medicare-supplement" : "inline-cta-blog_doctors-dropping-medicare"}
        href="https://demographics.medicarecompared.com/ms/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block w-full sm:w-auto rounded-lg bg-[#F97316] hover:bg-[#EA580C] px-6 py-3 text-center font-bold text-white! no-underline! transition-colors"
      >
        Get My Plan Recommendations
      </a>
    </aside>
  );
}
