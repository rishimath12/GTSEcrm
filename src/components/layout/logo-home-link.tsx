import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoHomeLink({ className }: { className?: string }) {
  return (
    <Link
      href="/dashboard"
      className={cn("brand", className)}
      aria-label="GTSE CRM home"
    >
      <Image
        src="/brand/gtse-logo-white.png"
        alt="GTSE — Global Tourism Sports & Entertainment"
        width={500}
        height={200}
        className="brand-logo"
        loading="eager"
        unoptimized
      />
    </Link>
  );
}
