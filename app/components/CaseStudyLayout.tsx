import Image from "next/image";
import { ReactNode } from "react";
import { BackButton } from "./BackButton";

interface CaseStudyLayoutProps {
  title: string;
  tag: string;
  oneLiner: string;
  heroImage: string;
  heroAlt?: string;
  children: ReactNode;
}

export function CaseStudyLayout({
  title,
  tag,
  oneLiner,
  heroImage,
  heroAlt = "",
  children
}: CaseStudyLayoutProps) {
  return (
    <main className="min-h-screen bg-[#F5F5F3] text-[#1A1A1A]">
      <div className="mx-auto max-w-3xl px-4 py-6 md:py-10">
        <BackButton label="Back" />

        <header className="mt-8 md:mt-10 space-y-4">
          <span className="inline-flex items-center rounded-full border border-[#D1D1D1] px-3 py-1 text-xs font-medium text-neutral-600">
            {tag}
          </span>
          <div className="space-y-3">
            <h1 className="font-display text-3xl md:text-4xl">{title}</h1>
            <p className="text-sm md:text-base text-neutral-700 max-w-2xl">
              {oneLiner}
            </p>
          </div>
        </header>

        <div className="relative mt-8 aspect-[21/9] w-full overflow-hidden rounded-2xl border border-[#D1D1D1]/40 bg-[#D1D1D1]/20 shadow-sm">
          <Image
            src={heroImage}
            alt={heroAlt || `${title} hero`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>

        <section className="mt-10 md:mt-12 space-y-10 md:space-y-16">
          {children}
        </section>
      </div>
    </main>
  );
}
