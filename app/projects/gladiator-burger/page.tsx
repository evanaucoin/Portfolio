/* eslint-disable @next/next/no-img-element */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BackButton } from "../../components/BackButton";

const SF_PRO_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

export default function GladiatorBurgerPage() {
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

        <section className="mt-6 flex flex-col items-center">
          <div
            onMouseEnter={(e) => {
              setIsHoveringDeck(true);
              setCursor({ x: e.clientX, y: e.clientY });
            }}
            onMouseLeave={() => setIsHoveringDeck(false)}
            onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
            className="relative w-full"
          >
            <Link
              href="/Portfolio gburg.pdf"
              target="_blank"
              rel="noreferrer"
              className="block w-full"
            >
              <img
                src="/firstslide.png"
                alt="Gladiator Burger first slide"
                className="mx-auto w-full max-w-[900px] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.15)] transition-transform duration-300 ease-in-out hover:scale-[1.02]"
              />
            </Link>

            <AnimatePresence>
              {isHoveringDeck && (
                <motion.div
                  key="deck-tooltip"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1
                  }}
                  exit={{ opacity: 0 }}
                  style={{
                    left: cursor.x + 8,
                    top: cursor.y + 8
                  }}
                  className="pointer-events-none fixed z-50 rounded-full bg-[#1A1A1A] px-4 py-2 text-sm font-medium text-[#FFFFFF]"
                >
                  Click to expand ↗
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-3 text-center text-sm font-medium text-[#BA0001]">
            View Full Deck →
          </p>

          <h1 className="mt-8 text-center text-3xl font-bold text-[#1A1A1A]">
            Gladiator Burger Rebrand
          </h1>
        </section>

        <section className="mt-10 space-y-10">
          <section className="space-y-4">
            <h2 className="text-base font-semibold tracking-wide text-[#1A1A1A]">
              Problem
            </h2>
            <p className="text-sm md:text-base text-[#1A1A1A]">
              Many QSR brands blend together visually and tonally. This project
              looks at how Gladiator Burger could own a distinctive, energetic
              position while staying simple to execute across touchpoints.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold tracking-wide text-[#1A1A1A]">
              Process
            </h2>
            <p className="text-sm md:text-base text-[#1A1A1A]">
              From brand audit to territory exploration to final system, the case
              study emphasizes how typography, color, and layout can carry a clear
              tone of voice without feeling loud for the sake of it.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-base font-semibold tracking-wide text-[#1A1A1A]">
              Mockups
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/5">
                <Image
                  src="https://placehold.co/600x450/F8E3C5/1A1A1A?text=Visual+1"
                  alt="Mockup placeholder"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#FFFFFF]/15 bg-[#FFFFFF]/5">
                <Image
                  src="https://placehold.co/600x450/F8E3C5/1A1A1A?text=Visual+2"
                  alt="Mockup placeholder"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
              </div>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
