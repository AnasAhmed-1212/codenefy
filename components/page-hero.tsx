import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Button, Container, Eyebrow } from "./ui";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
  cta?: { label: string; href: string };
  banner?: StaticImageData;
};

export function PageHero({ eyebrow, title, description, breadcrumbs, cta, banner }: PageHeroProps) {
  const theme = banner
    ? "bg-[#f4f3f3] pt-14 text-ink sm:pt-20 lg:flex lg:min-h-[min(43vw,44rem)] lg:items-center lg:py-24"
    : "grid-pattern bg-ink py-14 text-white sm:py-20 lg:py-24";
  const breadcrumbLink = banner ? "hover:text-ink hover:underline" : "hover:text-brand";

  return (
    <section className={`relative overflow-hidden ${theme}`}>
      <Container className="relative z-10">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-12">
            <ol className={`flex flex-wrap items-center gap-2 text-xs ${banner ? "text-ink/75" : "text-white/45"}`}>
              <li><Link href="/" className={breadcrumbLink}>Home</Link></li>
              {breadcrumbs.map(item => (
                <li key={item.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {item.href ? (
                    <Link href={item.href} className={breadcrumbLink}>{item.label}</Link>
                  ) : (
                    <span aria-current="page" className={banner ? "text-ink" : "text-white/75"}>{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className={banner ? "lg:max-w-[48%]" : undefined}>
          <Eyebrow light={!banner}>{eyebrow}</Eyebrow>
          <h1 className="max-w-4xl font-heading text-[42px] font-semibold leading-[1.07] tracking-[-0.055em] sm:text-6xl lg:text-[72px]">{title}</h1>
          <p className={`mt-7 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${banner ? "text-ink" : "text-white/60"}`}>{description}</p>
          {cta && <Button className="mt-9" href={cta.href}>{cta.label}</Button>}
          <div className="mt-12 h-px w-16 bg-brand" />
        </div>
      </Container>
      {banner && (
        <div aria-hidden="true" className="pointer-events-none relative mt-5 aspect-[5/4] w-full after:absolute after:inset-0 after:bg-[linear-gradient(180deg,#f4f3f3,transparent_15%)] sm:aspect-video lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:after:bg-[linear-gradient(90deg,#f4f3f3_24%,transparent_52%)]">
          <Image
            src={banner}
            alt=""
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-right lg:object-contain lg:object-[85%_center]"
          />
        </div>
      )}
    </section>
  );
}
