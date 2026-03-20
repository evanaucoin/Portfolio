/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { BackButton } from "../../components/BackButton";

const SF_PRO_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

const DZD_IMAGE_EXTS = [".png", ".jpg", ".jpeg", ".webp"] as const;

function useFirstAvailableSrc(baseWithoutExt: string) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const tryIndex = (i: number) => {
      if (cancelled) return;
      if (i >= DZD_IMAGE_EXTS.length) {
        setSrc(`${baseWithoutExt}${DZD_IMAGE_EXTS[0]}`);
        return;
      }

      const url = `${baseWithoutExt}${DZD_IMAGE_EXTS[i]}`;
      const probe = document.createElement("img");
      probe.onload = () => {
        if (!cancelled) setSrc(url);
      };
      probe.onerror = () => tryIndex(i + 1);
      probe.src = url;
    };

    tryIndex(0);

    return () => {
      cancelled = true;
    };
  }, [baseWithoutExt]);

  return src;
}

const imageClass =
  "h-auto w-full max-w-[280px] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] md:min-w-0 md:flex-1";

export default function DzdPage() {
  const mu1Src = useFirstAvailableSrc("/DZDmu1");
  const mu2Src = useFirstAvailableSrc("/DZDmu2");
  const mu3Src = useFirstAvailableSrc("/DZDmu3");

  return (
    <main
      className="min-h-screen bg-[#F5F5F3] text-[#1A1A1A]"
      style={{ fontFamily: SF_PRO_FONT_STACK }}
    >
      <div className="mx-auto max-w-5xl px-4 py-6 md:py-10">
        <BackButton
          label="Back"
          className="text-[#1A1A1A] hover:text-[#1A1A1A]/90"
        />

        <section
          className="mx-auto mt-8 max-w-[640px] text-center text-[#1A1A1A]"
          aria-labelledby="dzd-heading"
        >
          <h1 id="dzd-heading" className="text-3xl font-bold">
            DZD
          </h1>
          <p className="mt-3 text-lg text-[#1A1A1A]/65">
            AI-Powered Fitness, Built Around You
          </p>
          <p className="mt-6 text-center text-base leading-relaxed">
            DZD is a fitness app that leverages AI to create relevant,
            personalized plans of action towards the user&apos;s physical
            health. Whether you&apos;re just starting out or optimizing
            performance, DZD understands your goals, adapts to your lifestyle,
            and delivers a plan that&apos;s perfectly designed for you — not a
            template, not a guess.
          </p>
        </section>

        <div className="mx-auto mt-16 max-w-[900px] pb-8 md:mt-20 md:pb-12">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-center">
            {mu1Src ? (
              <img
                src={mu1Src}
                alt="DZD mockup 1"
                className={`block ${imageClass}`}
              />
            ) : null}
            {mu2Src ? (
              <img
                src={mu2Src}
                alt="DZD mockup 2"
                className={`block ${imageClass}`}
              />
            ) : null}
            {mu3Src ? (
              <img
                src={mu3Src}
                alt="DZD mockup 3"
                className={`block ${imageClass}`}
              />
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
