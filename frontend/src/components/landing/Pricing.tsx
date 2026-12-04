import { pricingGroups, pricingNote } from "@/content";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { scrollToId } from "@/lib/lenis";
import { ArrowRight } from "lucide-react";

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function Pricing() {
  return (
    <section id="pricing" data-testid="pricing-section" className="sg-mesh-bg relative overflow-hidden py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <SectionHeading
          dark
          eyebrow="PRICING"
          title="Expert solutions, priced for non-experts"
          sub="Choose a plan for your own organisation or for your advisory practice."
          align="center"
        />
        {/* Two groups of two plans, matching the SecureGov sign-up plan picker. */}
        <div className="mx-auto mt-14 grid max-w-[1240px] grid-cols-1 gap-10 xl:grid-cols-2 xl:gap-8">
          {pricingGroups.map((g, gi) => (
            <div key={g.title} data-testid={`pricing-group-${slug(g.title)}`} className="flex flex-col">
              <h3 className="font-heading text-lg font-bold text-sg-sky">{g.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sg-body-dark/85 xl:min-h-[72px]">{g.intro}</p>
              <div className="mt-5 grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2">
                {g.plans.map((p, i) => (
                  <Reveal key={p.name} delay={(gi * 2 + i) * 0.08} className="h-full">
                    <div
                      data-testid={`pricing-card-${slug(p.name)}`}
                      className={`relative flex h-full flex-col rounded-2xl p-6 ${
                        p.badge ? "sg-border-trace sg-glass sg-glow-pulse" : "sg-glass"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-heading text-xl font-bold text-white">{p.name}</h4>
                        {p.badge && (
                          <span className="shrink-0 rounded-full bg-sg-violet-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-sg-ink-950">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 font-heading text-3xl font-extrabold text-white">
                        {p.price} <span className="text-sm font-medium text-sg-body-dark/80">a month</span>
                      </p>
                      <p className="mt-1 text-xs text-sg-body-dark/75">{p.annual}</p>
                      <p
                        className={`mt-4 rounded-lg px-3 py-2 text-xs font-medium ${
                          p.chargeTone === "trial"
                            ? "bg-sg-green-bg/15 text-[#86EFAC]"
                            : "bg-sg-amber-bg/15 text-[#FCD34D]"
                        }`}
                      >
                        {p.charge}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-sg-body-dark">{p.desc}</p>
                      <ul className="mt-4 flex-1 space-y-1.5">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-sg-body-dark/85">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sg-sky" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Magnetic strength={0.15} className="mt-6 w-full">
                        <button
                          data-testid={`pricing-cta-${slug(p.name)}`}
                          onClick={() => scrollToId("cta")}
                          className={`sg-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                            p.badge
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
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-sg-body-dark/80">{pricingNote}</p>
      </div>
    </section>
  );
}
