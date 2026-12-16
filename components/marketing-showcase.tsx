"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import medGearBridgeDashboard from "@/public/marketing/medgearbridge-insights.png";
import kiingzDashboard from "@/public/marketing/kiingz-insights.png";
import { Icon } from "./icon";
import { Container } from "./ui";

const examples = [
  {
    name: "MedGearBridge",
    description: "Offers home health and wellness products, including digital blood pressure monitors, blood glucose meters, and portable massagers.",
    image: medGearBridgeDashboard,
    alt: "MedGearBridge Facebook insights showing views, reach, content interactions, and follows.",
    caption: "Provided dashboard screenshot",
  },
  {
    name: "Kiingz Catering & Event Planners",
    description: "Provides catering and event planning in Karachi for weddings, corporate functions, and other celebrations.",
    image: kiingzDashboard,
    alt: "Kiingz sample analytics showing reach, content performance, and customer enquiries.",
    caption: "Illustrative analytics",
  },
];

export function MarketingShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function navigate(direction: number) {
    const track = trackRef.current;
    if (!track) return;

    const index = (active + direction + examples.length) % examples.length;
    track.scrollTo({ left: index * track.clientWidth });
  }

  return (
    <section aria-labelledby="marketing-showcase-heading" className="py-16 lg:py-24">
      <Container>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-8">
          <h2 id="marketing-showcase-heading" className="font-heading text-3xl font-semibold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[46px]">
            Social media marketing
          </h2>
          <div className="flex items-center gap-2.5" aria-label="Marketing slide controls" role="group">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Previous marketing slide"
              aria-controls="marketing-showcase-slides"
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <Icon name="arrow" className="h-5 w-5 rotate-180" />
            </button>
            <p aria-hidden="true" className="min-w-11 text-center text-sm font-medium tabular-nums text-muted">
              {active + 1} / {examples.length}
            </p>
            <button
              type="button"
              onClick={() => navigate(1)}
              aria-label="Next marketing slide"
              aria-controls="marketing-showcase-slides"
              className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <Icon name="arrow" className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div
          id="marketing-showcase-slides"
          role="region"
          aria-roledescription="carousel"
          aria-label="Marketing dashboards"
          ref={trackRef}
          onScroll={(event) => {
            const track = event.currentTarget;
            const index = Math.round(track.scrollLeft / track.clientWidth);
            setActive(Math.min(Math.max(index, 0), examples.length - 1));
          }}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl bg-ink text-white motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {examples.map((example, index) => (
            <article
              key={example.name}
              className="grid min-w-0 flex-[0_0_100%] snap-start items-center gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-8 lg:p-8"
            >
              <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:py-5">
                <h3 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-[32px]">
                  {example.name}
                </h3>
                <p className="mt-3 max-w-prose text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
                  {example.description}
                </p>
              </div>
              <figure className="min-w-0 lg:col-start-1 lg:row-start-1">
                <a
                  href={example.image.src}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={index === active ? undefined : -1}
                  aria-label={`View ${example.name} dashboard full size (opens in a new tab)`}
                  className="group block rounded-xl focus-visible:outline-brand"
                >
                  <div className="overflow-hidden rounded-xl border border-white/15 bg-[#eff3fa]">
                    <Image
                      src={example.image}
                      alt={example.alt}
                      sizes="(min-width: 1280px) 720px, (min-width: 1024px) 59vw, (min-width: 640px) calc(100vw - 112px), calc(100vw - 72px)"
                      className="h-auto w-full"
                    />
                  </div>
                  <span className="mt-2 inline-block text-xs font-medium text-white/70 underline decoration-white/40 underline-offset-4 group-hover:text-brand">
                    View full dashboard
                  </span>
                </a>
              </figure>
            </article>
          ))}
        </div>
        <p className="sr-only" role="status">{examples[active].name}, slide {active + 1} of {examples.length}</p>
      </Container>
    </section>
  );
}
