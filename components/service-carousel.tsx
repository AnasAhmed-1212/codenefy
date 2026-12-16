"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { IconName } from "@/lib/services";
import { Icon } from "./icon";
import { ServiceAnalytics, type AnalyticsDashboard } from "./service-analytics";
import styles from "./service-carousel.module.css";

type Slide = {
  slug: string;
  theme: "orange" | "blue" | "green" | "purple";
  title: string;
  description: string;
  visualAlt: string;
  icon: IconName;
  dashboard: AnalyticsDashboard;
  offerings: string[];
};

export function ServiceCarousel({ slides }: { slides: Slide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function goTo(index: number, behavior?: ScrollBehavior) {
    const track = trackRef.current;
    const slide = track?.children.item(index);

    if (slide instanceof HTMLElement) {
      track?.scrollTo({ left: slide.offsetLeft, behavior });
    }
  }

  function updateActive() {
    const track = trackRef.current;
    if (!track) return;

    const closest = Array.from(track.children).reduce(
      (nearest, slide, index) => {
        const distance = Math.abs((slide as HTMLElement).offsetLeft - track.scrollLeft);
        return distance < nearest.distance ? { index, distance } : nearest;
      },
      { index: 0, distance: Infinity },
    );
    setActive(closest.index);
  }

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="Featured services">
      <div className={styles.arrows}>
        <button type="button" aria-label="Previous service" disabled={active === 0} onClick={() => goTo(active - 1)}>
          <Icon name="arrow" className="h-5 w-5 rotate-180" />
        </button>
        <button type="button" aria-label="Next service" disabled={active === slides.length - 1} onClick={() => goTo(active + 1)}>
          <Icon name="arrow" className="h-5 w-5" />
        </button>
      </div>

      <div className={styles.track} ref={trackRef} onScroll={updateActive}>
        {slides.map((slide) => (
          <article key={slide.slug} className={`${styles.slide} ${styles[slide.theme]}`}>
            <div className={styles.copy}>
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
              <div className={styles.visual}>
                <Image
                  src={`/service-visuals/${slide.slug}.webp`}
                  alt={slide.visualAlt}
                  fill
                  sizes="(min-width: 1280px) 500px, (min-width: 768px) 43vw, calc(100vw - 80px)"
                />
              </div>
            </div>

            <div className={styles.panel}>
              <ServiceAnalytics dashboard={slide.dashboard} icon={slide.icon} />
              <ul aria-label="What we can help with">
                {slide.offerings.map((offering) => (
                  <li key={offering}><Icon name="check" className="h-4 w-4 shrink-0" /> {offering}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.picker}>
        <select
          aria-label="Choose a featured service"
          value={active}
          onChange={(event) => goTo(Number(event.target.value), "instant")}
        >
          {slides.map((slide, index) => (
            <option key={slide.slug} value={index}>{slide.title}</option>
          ))}
        </select>
        <span aria-hidden="true">{active + 1} / {slides.length}</span>
      </div>
      <p className="sr-only" role="status">{slides[active].title}, {active + 1} of {slides.length}</p>
    </div>
  );
}
