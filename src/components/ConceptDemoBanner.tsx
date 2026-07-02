/**
 * Concept Demo banner.
 *
 * This is the single most important piece of honesty infrastructure on
 * the whole site. Every other section presents fictional names, prices,
 * and a resort that does not exist. This banner is what keeps that
 * fiction from being mistaken for a real, bookable property when this
 * link is shared with prospective clients.
 *
 * Edit the contact details below to match your real channels before
 * sharing this demo publicly.
 */
export default function ConceptDemoBanner() {
  return (
    <div className="sticky top-0 z-[101] bg-ink text-white/90 text-center py-2.5 px-4 text-xs sm:text-[13px] tracking-wide">
      <span className="font-medium text-sand">Concept Demo</span>
      <span className="text-white/50 mx-2">·</span>
      <span className="text-white/70">
        A fictional resort built to showcase web design &amp; development work
      </span>
      <span className="text-white/50 mx-2">·</span>
      <a
        href="mailto:your-email@example.com"
        className="underline decoration-white/30 underline-offset-2 hover:text-sand hover:decoration-sand transition-colors"
      >
        Designed &amp; built by [Yassin Et-tabti] — get in touch
      </a>
    </div>
  );
}
