/* eslint-disable @next/next/no-img-element */
import { BackButton } from "../components/BackButton";

const SF_PRO_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

export default function AboutPage() {
  return (
    <main
      className="min-h-screen bg-[#F5F5F3] text-[#1A1A1A]"
      style={{ fontFamily: SF_PRO_FONT_STACK }}
    >
      <div className="mx-auto max-w-3xl px-4 py-6 md:py-10">
        <BackButton
          label="Back"
          className="text-[#1A1A1A] hover:text-[#1A1A1A]/90"
        />

        <section className="mt-8 md:mt-10 space-y-8">
          <header className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#1A1A1A]/70">
              About
            </p>
            <h1 className="text-3xl font-bold md:text-4xl">Evan AuCoin</h1>
            <p className="max-w-2xl text-sm md:text-base text-[#1A1A1A]">
              Second-year student at the University of Waterloo, exploring the
              intersection between thoughtful product design, systems thinking,
              and the small details that make digital experiences feel human.
            </p>
          </header>

          <div className="flex justify-center">
            <img
              src="/aboutme.jpeg"
              alt="Evan AuCoin"
              className="mx-auto w-full max-w-[600px] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
            />
          </div>

          <section className="grid gap-8 md:grid-cols-2 md:gap-10">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-wide text-[#1A1A1A]">
                Currently
              </h2>
              <p className="text-sm md:text-base text-[#1A1A1A]">
                Evan is a second-year student at the University of Waterloo,
                building a foundation in design, product thinking, and
                technology. He&apos;s drawn to products that feel surprisingly
                considered — where copy, motion, and interaction all line up
                to create a clear vibe.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-wide text-[#1A1A1A]">
                Interests
              </h2>
              <p className="text-sm md:text-base text-[#1A1A1A]">
                Product design, interaction design, motion systems, brand
                strategy, and how teams ship work that feels cohesive. Outside
                of screens: running, fitness, and finding new coffee shops to
                quietly people-watch in.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-wide text-[#1A1A1A]">
                Involved In
              </h2>
              <p className="text-sm md:text-base text-[#1A1A1A]">
                Design clubs, studio critiques, and small side projects that
                explore product ideas end-to-end — from rough sketch to
                clickable prototype. Always looking for chances to collaborate
                with engineers, marketers, and other designers.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold tracking-wide text-[#1A1A1A]">
                Looking For
              </h2>
              <p className="text-sm md:text-base text-[#1A1A1A]">
                Internships and collaborations where he can help teams move
                faster, ask good questions, and design experiences that feel
                both sharp and warm.
              </p>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
