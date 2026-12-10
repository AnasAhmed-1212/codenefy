import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo/main-logo.png";

export function Brand({ large = false, onClick }: { large?: boolean; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Codenefy home" className="inline-flex min-w-0 items-center">
      <Image
        src={logo}
        alt=""
        sizes={large ? "240px" : "(max-width: 300px) 120px, (max-width: 425px) 40vw, 170px"}
        priority={!large}
        className={large ? "h-auto w-[240px]" : "h-auto w-[clamp(120px,40vw,170px)]"}
      />
    </Link>
  );
}
