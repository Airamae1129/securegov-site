import { pricing, pricingNote } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { scrollToId } from "@/lib/lenis";
import { BadgeCheck, ArrowRight } from "lucide-react";

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Pricing() {
  return (
    <section id="pricing" data-testid="pricing-section" className="sg-mesh-bg relative overflow-hidden py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <SectionHeading
          dark
          eyebrow="PRICING"
          title="Expert solutions, priced for non-experts"
          sub="Thirty-day free trial on Professional. No card required."
          align="center"
        />
        {/* One row of four plans (review item #26; prices from the Pricing Strategy v2, Nov 2026). */}
        <div className="mx-auto mt-14 grid max-w-[1240px] grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {pricing.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div
                data-testid={`pricing-card-${slug(p.name)}`}
                className={`relative flex h-full flex-col rounded-2xl p-6 ${
                  p.highlighted ? "sg-border-trace sg-glass sg-glow-pulse" : "sg-glass"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3 left-6 rounded-full bg-sg-violet-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-sg-ink-950">
                    Most popular
                  </span>
                )}
                {/* fixed two-line height so plan names line up across the row */}
                <p className="min-h-[30px] font-mono text-[10px] uppercase leading-[15px] tracking-[0.16em] text-sg-violet-300/80">{p.audience}</p>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">{p.name}</h3>
                <p className="mt-1 min-h-[32px] text-xs text-sg-body-dark/85">{p.desc}</p>
                <p className="mt-4 font-heading text-2xl font-extrabold text-white">{p.price}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-sg-body-dark">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-sg-violet-400" />{f}
                    </li>
                  ))}
                </ul>
                <Magnetic strength={0.15} className="mt-7 w-full">
                  <button
                    data-testid={`pricing-cta-${slug(p.name)}`}
                    onClick={() => scrollToId("cta")}
                    className={`sg-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      p.highlighted
                        ? "bg-white text-sg-primary hover:bg-sg-tint"
                        : "border border-sg-violet-400/40 text-white hover:border-sg-violet-400"
                    }`}
                  >
                    {p.cta} <ArrowRight className="h-4 w-4" />
                  </button>
                </Magnetic>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-sg-body-dark/80">{pricingNote}</p>
      </div>
    </section>
  );
}
