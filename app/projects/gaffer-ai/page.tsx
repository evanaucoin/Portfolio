/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BackButton } from "../../components/BackButton";

const SF_PRO_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

const GAFFER_IMAGE_EXTS = [".png", ".jpg", ".jpeg", ".webp"] as const;

function useFirstAvailableSrc(baseWithoutExt: string) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const tryIndex = (i: number) => {
      if (cancelled) return;
      if (i >= GAFFER_IMAGE_EXTS.length) {
        setSrc(`${baseWithoutExt}${GAFFER_IMAGE_EXTS[0]}`);
        return;
      }

      const url = `${baseWithoutExt}${GAFFER_IMAGE_EXTS[i]}`;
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

const heroImageClass =
  "mx-auto block h-auto w-full max-w-[520px] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]";

export default function GafferAiPage() {
  const heroSrc = useFirstAvailableSrc("/gaffer-title-deck");
  const [isHoveringDeck, setIsHoveringDeck] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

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

        <div className="mt-8 flex flex-col items-center">
          <div
            className="relative w-full"
            onMouseEnter={(e) => {
              setIsHoveringDeck(true);
              setCursor({ x: e.clientX, y: e.clientY });
            }}
            onMouseLeave={() => setIsHoveringDeck(false)}
            onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
          >
            <a
              href="/gaffer-deck.pdf"
              target="_blank"
              rel="noreferrer"
              className="block w-full"
            >
              {heroSrc ? (
                <img
                  src={heroSrc}
                  alt="GAFFER AI title deck preview"
                  className={heroImageClass}
                />
              ) : null}
            </a>

            <AnimatePresence>
              {isHoveringDeck && (
                <motion.div
                  key="gaffer-deck-tooltip"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    left: cursor.x + 8,
                    top: cursor.y + 8,
                  }}
                  className="pointer-events-none fixed z-50 rounded-full bg-[#1A1A1A] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
                >
                  Click to expand ↗
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-3 text-center text-sm font-medium text-[#1A1A1A]/55">
            View Full Deck →
          </p>
        </div>

        <section
          className="mx-auto mt-16 max-w-[640px] text-center text-[#1A1A1A] md:mt-20"
          aria-labelledby="gaffer-heading"
        >
          <h1 id="gaffer-heading" className="text-3xl font-bold">
            GAFFER AI
          </h1>
          <p className="mt-3 text-lg text-[#1A1A1A]/65">
            Reducing Churn Through Smarter Product Strategy
          </p>
          <p className="mt-6 text-base leading-relaxed">
            GAFFER AI is a product and marketing concept designed to reduce
            churn. By combining AI-driven insights with targeted engagement
            strategies, GAFFER helps SaaS teams identify at-risk users early
            and take meaningful action before they leave.
          </p>
        </section>
      </div>
    </main>
  );
}
