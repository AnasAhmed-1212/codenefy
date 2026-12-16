import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";
import { Icon } from "./icon";
import styles from "./service-card.module.css";

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`${styles.card} flex min-h-64 flex-col rounded-xl border border-line bg-white p-7`}
    >
      <div className="mb-7 flex items-start justify-between gap-4">
        {service.cardIcon ? (
          <Image
            src={`/svgofcards/${service.cardIcon}`}
            alt=""
            width={64}
            height={64}
            className={styles.icon}
            unoptimized
          />
        ) : (
          <span className={`${styles.icon} ${styles.fallback}`}>
            <Icon name={service.icon} className="h-8 w-8" />
          </span>
        )}
        <span className="mt-1 text-right font-mono text-[10px] text-muted">
          {index === undefined ? service.category : String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="font-heading text-xl font-semibold tracking-tight">{service.shortTitle}</h3>
      <p className="mb-7 mt-3 text-sm leading-6 text-muted">{service.description}</p>
      <div className={`${styles.action} mt-auto flex items-center justify-between gap-3 text-xs font-semibold`}>
        <span>Explore service</span>
        <Icon name="arrow" className={`${styles.arrow} h-4 w-4 shrink-0`} />
      </div>
    </Link>
  );
}
