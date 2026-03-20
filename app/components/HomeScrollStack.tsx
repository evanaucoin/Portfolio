"use client";

import Link from "next/link";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

function CardLink({
  href,
  label
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      onClick={(e) => e.stopPropagation()}
      className="card-stack-link absolute bottom-6 right-6 md:bottom-8 md:right-8 inline-flex items-center rounded-full border border-[#D1D1D1] bg-white/90 px-4 py-2 text-sm font-medium text-[#1A1A1A] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-md"
    >
      {label}
    </Link>
  );
}

function SegmentCards({ segmentKey }: { segmentKey: string }) {
  return (
    <>
      <ScrollStackItem
        itemClassName="home-card home-card-hero bg-[#FBFBF8]"
        key={`${segmentKey}-hero`}
      >
        <div className="relative flex h-full min-h-[16rem] flex-col justify-between pr-24 md:pr-32">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
              Portfolio
            </p>
            <h2 className="font-display text-4xl leading-tight text-[#1A1A1A] md:text-5xl">
              Evan AuCoin
            </h2>
            <p className="text-sm text-neutral-700 md:text-base">
              &quot;Vibe Coder&quot; · Aspiring Product Designer
            </p>
            <p className="max-w-md text-sm text-neutral-600 md:text-base">
              Second-year at University of Waterloo.
            </p>
          </div>
          <CardLink href="/about" label="See More →" />
        </div>
      </ScrollStackItem>

      <ScrollStackItem itemClassName="home-card bg-dzd" key={`${segmentKey}-dzd`}>
        <div className="relative flex h-full min-h-[16rem] flex-col justify-between pr-28 md:pr-36">
          <div className="space-y-3">
            <span className="inline-flex w-fit rounded-full border border-black/10 bg-white/50 px-3 py-1 text-xs font-medium text-neutral-600">
              Fitness App
            </span>
            <h2 className="font-display text-2xl text-[#1A1A1A] md:text-3xl">
              DZD
            </h2>
            <p className="max-w-lg text-sm text-neutral-800 md:text-base">
              A fitness app designed to tailor an exact plan for your needs.
            </p>
          </div>
          <CardLink href="/projects/dzd" label="See More →" />
        </div>
      </ScrollStackItem>

      <ScrollStackItem
        itemClassName="home-card bg-prism"
        key={`${segmentKey}-prism`}
      >
        <div className="relative flex h-full min-h-[16rem] flex-col justify-between pr-28 md:pr-36">
          <div className="space-y-3">
            <span className="inline-flex w-fit rounded-full border border-black/10 bg-white/50 px-3 py-1 text-xs font-medium text-neutral-600">
              Social App
            </span>
            <h2 className="font-display text-2xl text-[#1A1A1A] md:text-3xl">
              PRISM
            </h2>
            <p className="max-w-lg text-sm text-neutral-800 md:text-base">
              A social literacy app designed to improve interpersonal connection.
            </p>
          </div>
          <CardLink href="/projects/prism" label="See More →" />
        </div>
      </ScrollStackItem>

      <ScrollStackItem
        itemClassName="home-card bg-gaffer"
        key={`${segmentKey}-gaffer`}
      >
        <div className="relative flex h-full min-h-[16rem] flex-col justify-between pr-28 md:pr-36">
          <div className="space-y-3">
            <span className="inline-flex w-fit rounded-full border border-black/10 bg-white/50 px-3 py-1 text-xs font-medium text-neutral-600">
              AI · SaaS
            </span>
            <h2 className="font-display text-2xl text-[#1A1A1A] md:text-3xl">
              GAFFER AI
            </h2>
            <p className="max-w-lg text-sm text-neutral-800 md:text-base">
              A product and marketing concept designed to reduce churn.
            </p>
          </div>
          <CardLink href="/projects/gaffer-ai" label="See More →" />
        </div>
      </ScrollStackItem>

      <ScrollStackItem
        itemClassName="home-card bg-gladiator"
        key={`${segmentKey}-glad`}
      >
        <div className="relative flex h-full min-h-[16rem] flex-col justify-between pr-28 md:pr-40">
          <div className="space-y-3">
            <span className="inline-flex w-fit rounded-full border border-black/10 bg-white/50 px-3 py-1 text-xs font-medium text-neutral-600">
              Brand Strategy
            </span>
            <h2 className="font-display text-2xl text-[#1A1A1A] md:text-3xl">
              Gladiator Burger Rebrand
            </h2>
            <p className="max-w-lg text-sm text-neutral-800 md:text-base">
              A bold rebrand and marketing concept crafted to drive growth.
            </p>
          </div>
          <CardLink
            href="/projects/gladiator-burger"
            label="See More →"
          />
        </div>
      </ScrollStackItem>

      <ScrollStackItem
        itemClassName="home-card bg-[#F0F0ED]"
        key={`${segmentKey}-connect`}
      >
        <div className="relative flex h-full min-h-[18rem] flex-col items-center justify-center text-center pr-6 pb-16 md:pb-20">
          <div className="space-y-4">
            <h2 className="font-display text-2xl text-[#1A1A1A] md:text-3xl">
              Let&apos;s Connect
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-6 text-neutral-600">
              <a
                href="mailto:evan@example.com"
                className="flex flex-col items-center gap-1 text-xs hover:text-[#1A1A1A]"
                aria-label="Email"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D1D1] bg-white text-lg">
                  ✉
                </span>
                Email
              </a>
              <a
                href="tel:+10000000000"
                className="flex flex-col items-center gap-1 text-xs hover:text-[#1A1A1A]"
                aria-label="Phone"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D1D1] bg-white text-lg">
                  ☎
                </span>
                Phone
              </a>
              <a
                href="https://linkedin.com"
                className="flex flex-col items-center gap-1 text-xs hover:text-[#1A1A1A]"
                aria-label="LinkedIn"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D1D1] bg-white text-lg">
                  in
                </span>
                LinkedIn
              </a>
              <a
                href="#"
                className="flex flex-col items-center gap-1 text-xs hover:text-[#1A1A1A]"
                aria-label="Resume"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D1D1] bg-white text-lg">
                  ↧
                </span>
                Resume
              </a>
            </div>
          </div>
          {/* /connect page removed; contact is handled directly here */}
        </div>
      </ScrollStackItem>
    </>
  );
}

export function HomeScrollStack() {
  return (
    <ScrollStack
      loop
      segmentCardCount={6}
      stackPosition="50%"
      className="w-full h-full"
      itemDistance={100}
      blurAmount={2}
    >
      <SegmentCards segmentKey="a" />
      <SegmentCards segmentKey="b" />
      <SegmentCards segmentKey="c" />
    </ScrollStack>
  );
}
