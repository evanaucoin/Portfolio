"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, Variants } from "framer-motion";
import RotatingText from "./RotatingText";

type CardType = "hero" | "project" | "connect";

interface BaseCard {
  id: number;
  type: CardType;
  title: string;
  subtitle?: string;
  description?: string;
  tag?: string;
  href?: string;
  buttonLabel?: string;
  tint?: string;
}

const cards: BaseCard[] = [
  {
    id: 1,
    type: "hero",
    title: "Evan AuCoin",
    subtitle: "\"Vibe Coder\" · Aspiring Product Designer",
    description: "Second-year student at the University of Waterloo.",
    href: "/about",
    buttonLabel: "About Me →",
    tint: "bg-[#FAFAF8]"
  },
  {
    id: 2,
    type: "project",
    title: "DZD",
    description:
      "A fitness app designed to tailor an exact plan for your needs.",
    tag: "Fitness App",
    href: "/projects/dzd",
    buttonLabel: "See More →",
    tint: "bg-[#E8294A]"
  },
  {
    id: 3,
    type: "project",
    title: "PRISM",
    description:
      "A social literacy app designed to improve interpersonal connection.",
    tag: "Social App",
    href: "/projects/prism",
    buttonLabel: "See More →",
    tint: "bg-[#3D6B5E]"
  },
  {
    id: 4,
    type: "project",
    title: "GAFFER AI",
    description:
      "A product and marketing concept designed to reduce churn.",
    tag: "AI · SaaS",
    href: "/projects/gaffer-ai",
    buttonLabel: "See More →",
    tint: "bg-[#2C2C2E]"
  },
  {
    id: 5,
    type: "project",
    title: "Gladiator Burger Rebrand",
    description:
      "A bold rebrand and marketing concept crafted to drive growth.",
    tag: "Brand Strategy",
    href: "/projects/gladiator-burger",
    buttonLabel: "See More →",
    tint: "bg-[#000000]"
  },
  {
    id: 6,
    type: "connect",
    title: "Let's Connect",
    tint: "bg-[#0047AB]"
  }
];

type Direction = 1 | -1;

const cardVariants: Variants = {
  enter: (direction: Direction) => ({
    y: direction === 1 ? "100%" : "-100%",
    opacity: 0
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  },
  exit: (direction: Direction) => ({
    y: direction === 1 ? "-100%" : "100%",
    opacity: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  })
};

const DZD_VIDEO_SRC =
  "/dzd-preview.mp4";

const PRISM_VIDEO_SRC =
  "/prism-preview.mp4";

const GLADIATOR_VIDEO_SRC = "/gburgvideo.mp4";

const GAFFER_IMAGE_CANDIDATES = [
  "/gaffer-title-deck.png",
  "/gaffer-title-deck.jpg",
  "/gaffer-title-deck.webp"
];

export function WheelCardStack() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const [isHovered, setIsHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const isAnimatingRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const paginate = useCallback(
    (newDirection: Direction) => {
      if (isAnimatingRef.current) return;
      isAnimatingRef.current = true;
      setDirection(newDirection);
      setIndex((prev) => {
        const next =
          newDirection === 1
            ? (prev + 1) % cards.length
            : (prev - 1 + cards.length) % cards.length;
        return next;
      });
    },
    []
  );

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      if (Math.abs(event.deltaY) < 20) return;
      paginate(event.deltaY > 0 ? 1 : -1);
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      touchStartYRef.current = event.touches[0].clientY;
    };

    const handleTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      if (touchStartYRef.current == null) return;
      const deltaY = touchStartYRef.current - event.touches[0].clientY;
      const threshold = 24;
      if (Math.abs(deltaY) < threshold) return;
      paginate(deltaY > 0 ? 1 : -1);
      touchStartYRef.current = null;
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, {
      passive: true
    });
    window.addEventListener("touchmove", handleTouchMove, {
      passive: false
    });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [paginate]);

  const activeCard = cards[index];
  const isDzd = activeCard.type === "project" && activeCard.title === "DZD";
  const isPrism = activeCard.type === "project" && activeCard.title === "PRISM";
  const isGaffer =
    activeCard.type === "project" && activeCard.title === "GAFFER AI";
  const isGladiator =
    activeCard.type === "project" && activeCard.title === "Gladiator Burger Rebrand";

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <div
        className="relative mx-auto h-[70vh] w-[92vw] max-w-[900px] md:w-[66vw]"
        onMouseEnter={(e) => {
          setIsHovered(true);
          setCursor({ x: e.clientX, y: e.clientY });
        }}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={(e) => {
          setCursor({ x: e.clientX, y: e.clientY });
        }}
      >
        <AnimatePresence
          custom={direction}
          mode="wait"
          onExitComplete={() => {
            isAnimatingRef.current = false;
          }}
        >
          <motion.div
            key={activeCard.id}
            custom={direction}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className={`absolute inset-0 rounded-3xl overflow-hidden card-shadow ${
              activeCard.tint ?? "bg-[#FAFAF8]"
            }`}
          >
            <div className="relative z-10 h-full w-full p-8 md:p-10">
              {activeCard.type === "hero" ? (
                <>
                  <HeroContent />
                  <div className="pointer-events-none absolute bottom-6 right-6 md:bottom-8 md:right-8">
                    <Link
                      href="/about"
                      onClick={(e) => e.stopPropagation()}
                      className="pointer-events-auto inline-flex items-center rounded-full border border-[#D1D1D1] bg-white/90 px-4 py-2 text-sm font-medium text-[#1A1A1A] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-md"
                    >
                      About Me →
                    </Link>
                  </div>
                </>
              ) : activeCard.type === "project" ? (
                activeCard.title === "DZD" ? (
                  <DzdProjectContent card={activeCard} />
                ) : activeCard.title === "PRISM" ? (
                  <PrismProjectContent card={activeCard} />
                ) :                 activeCard.title === "GAFFER AI" ? (
                  <GafferProjectContent card={activeCard} />
                ) : activeCard.title === "Gladiator Burger Rebrand" ? (
                  <GladiatorProjectContent card={activeCard} />
                ) : (
                  <ProjectContent card={activeCard} />
                )
              ) : (
                <ConnectContent />
              )}

              {activeCard.href &&
                activeCard.buttonLabel &&
                activeCard.type !== "hero" &&
                activeCard.type !== "connect" &&
                !isDzd &&
                !isPrism &&
                !isGaffer &&
                !isGladiator && (
                  <div className="mt-6 flex justify-end">
                    <Link
                      href={activeCard.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center rounded-full border border-[#D1D1D1] bg-white/90 px-4 py-2 text-sm font-medium text-[#1A1A1A] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:bg-white/90 hover:shadow-md"
                    >
                      {activeCard.buttonLabel}
                    </Link>
                  </div>
                )}
            </div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              key="scroll-hint"
              initial={{
                opacity: 0,
                x: cursor.x + 16,
                y: cursor.y + 16
              }}
              animate={{
                opacity: 1,
                x: cursor.x + 16,
                y: cursor.y + 16
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.2 },
                x: { type: "spring", damping: 30, stiffness: 200, mass: 0.5 },
                y: { type: "spring", damping: 30, stiffness: 200, mass: 0.5 }
              }}
              className="pointer-events-none fixed left-0 top-0 z-20 rounded-full bg-[#1A1A1A] px-4 py-2 text-sm font-medium text-white shadow-md"
            >
              Scroll to explore ↓
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 text-xs md:text-sm text-neutral-500 tracking-wide">
        {index + 1} / {cards.length}
      </div>
    </div>
  );
}

function DzdVideoBackground() {
  return (
    <div className="mx-auto w-[200px] aspect-[9/19.5] rounded-[20px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.18)] relative bg-[#E8294A]">
      <video
        src={DZD_VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover object-center rounded-[20px]"
      />
    </div>
  );
}

const ROTATING_PHRASES = [
  "Product Design",
  "Problem Solving",
  "Business Strategy",
  "Evan AuCoin!"
];

function HeroContent() {
  const captionLineClass =
    "font-sans text-center text-base font-normal tracking-wide text-[#1A1A1A] md:text-lg";

  return (
    <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-6 text-center">
      <p className={captionLineClass}>Evan AuCoin</p>

      {/* Creative + RotatingText — centered as a unit */}
      <div
        className="flex w-full min-w-0 max-w-full flex-nowrap items-center justify-center gap-2 whitespace-nowrap font-sans md:gap-3"
        style={{ justifyContent: "center", alignItems: "center" }}
      >
        <span className="shrink-0 text-[clamp(1.125rem,calc(0.35rem+3.8vw),3rem)] font-bold leading-none tracking-tight text-[#1A1A1A]">
          Creative
        </span>
        <span className="inline-flex shrink-0 items-center rounded-full bg-[#1A1A1A] px-6 py-2 text-[clamp(1.125rem,calc(0.35rem+3.8vw),3rem)] font-bold leading-none md:px-6 md:py-3">
          <RotatingText
            texts={ROTATING_PHRASES}
            staggerFrom="last"
            staggerDuration={0.025}
            rotationInterval={3500}
            transition={{
              type: "spring",
              damping: 40,
              stiffness: 200
            }}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-120%", opacity: 0 }}
            mainClassName="inline-flex !flex-nowrap whitespace-nowrap"
            elementLevelClassName="text-white"
          />
        </span>
      </div>

      <p className={captionLineClass}>
        GBDA Student @ University of Waterloo
      </p>
    </div>
  );
}

function ProjectContent({ card }: { card: BaseCard }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-3">
        {card.tag && (
          <span className="inline-flex w-fit rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs font-medium text-neutral-600">
            {card.tag}
          </span>
        )}
        <h2 className="font-display text-2xl md:text-3xl">{card.title}</h2>
        <p className="max-w-xl text-sm text-neutral-800 md:text-base">
          {card.description}
        </p>
      </div>
    </div>
  );
}

function DzdProjectContent({ card }: { card: BaseCard }) {
  return (
    <div className="flex h-full w-full flex-col items-stretch">
      <div className="pt-8">
        <DzdVideoBackground />
      </div>

      <div className="mt-8 space-y-4">
        <h2 className="font-sans text-2xl font-bold text-white md:text-3xl">
          {card.title}
        </h2>

        {/* Title -> description + See More on one line */}
        <div className="flex items-center justify-between gap-4">
          <p className="flex-1 font-sans text-base text-white">
            {card.description}
          </p>

          <Link
            href={card.href || "#"}
            onClick={(e) => e.stopPropagation()}
            className="flex-shrink-0 inline-flex items-center rounded-full border border-white px-4 py-2 text-sm font-medium text-[#FFFFFF] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:bg-white/10 hover:shadow-md"
          >
            {card.buttonLabel}
          </Link>
        </div>

        {card.tag && (
          <span className="inline-flex w-fit rounded-full border border-white/70 bg-white/10 px-4 py-1 text-xs font-medium text-[#FFFFFF]">
            {card.tag}
          </span>
        )}
      </div>
    </div>
  );
}

function PrismProjectContent({ card }: { card: BaseCard }) {
  return (
    <div className="flex h-full w-full flex-col items-stretch">
      <div className="pt-8">
        <PrismVideoBackground />
      </div>

      <div className="mt-8 space-y-4">
        <h2 className="font-sans text-2xl font-bold text-white md:text-3xl">
          {card.title}
        </h2>

        {/* Description + See More on one line */}
        <div className="flex items-center justify-between gap-4">
          <p className="flex-1 font-sans text-base text-white">
            {card.description}
          </p>

          <Link
            href={card.href || "#"}
            onClick={(e) => e.stopPropagation()}
            className="flex-shrink-0 inline-flex items-center rounded-full border border-[#F6F1EA] px-4 py-2 text-sm font-medium text-[#F6F1EA] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:bg-[#F6F1EA]/10 hover:shadow-md"
          >
            {card.buttonLabel}
          </Link>
        </div>

        {card.tag && (
          <span className="inline-flex w-fit rounded-full border border-[#F6F1EA] bg-[#F6F1EA] px-4 py-1 text-xs font-medium text-[#1A1A1A]">
            {card.tag}
          </span>
        )}
      </div>
    </div>
  );
}

function PrismVideoBackground() {
  return (
    <div className="mx-auto w-[200px] aspect-[9/19.5] rounded-[20px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.18)] relative bg-[#3D6B5E]">
      <video
        src={PRISM_VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover object-center rounded-[20px]"
      />
    </div>
  );
}

function GafferProjectContent({ card }: { card: BaseCard }) {
  return (
    <div className="flex h-full min-h-0 w-full flex-col items-stretch">
      {/* Upper area: image centered vertically & horizontally with equal padding above/below */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <GafferImageBackground />
      </div>

      <div className="mt-8 shrink-0 space-y-4">
        <h2 className="font-sans text-2xl font-bold text-white md:text-3xl">
          {card.title}
        </h2>

        {/* Description + See More button (same row) */}
        <div className="flex items-center justify-between gap-4">
          <p className="flex-1 font-sans text-base text-white">
            {card.description}
          </p>

          <Link
            href={card.href || "#"}
            onClick={(e) => e.stopPropagation()}
            className="flex-shrink-0 inline-flex items-center rounded-full border border-[#00F769] bg-transparent px-4 py-2 text-sm font-medium text-[#00F769] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-md"
          >
            {card.buttonLabel}
          </Link>
        </div>

        {card.tag && (
          <span className="inline-flex w-fit rounded-full border border-[#00F769] bg-[#00F769] px-4 py-1 text-xs font-medium text-[#1A1A1A]">
            {card.tag}
          </span>
        )}
      </div>
    </div>
  );
}

function GafferImageBackground() {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const tryLoad = (i: number) => {
      if (cancelled) return;
      if (i >= GAFFER_IMAGE_CANDIDATES.length) return;

      const candidate = GAFFER_IMAGE_CANDIDATES[i];
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        setSrc(candidate);
      };
      img.onerror = () => {
        tryLoad(i + 1);
      };
      img.src = candidate;
    };

    tryLoad(0);

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-[600px] px-2 py-8 sm:px-0">
      <div className="rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
        {src ? (
          <img
            src={src}
            alt="GAFFER deck preview"
            className="mx-auto block h-auto w-full max-w-full rounded-[20px]"
          />
        ) : null}
      </div>
    </div>
  );
}

function GladiatorProjectContent({ card }: { card: BaseCard }) {
  return (
    <div className="flex h-full min-h-0 w-full flex-col items-stretch">
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
        <GladiatorVideoBackground />
      </div>

      <div className="mt-8 shrink-0 space-y-4">
        <h2 className="font-sans text-2xl font-bold text-white md:text-3xl">
          {card.title}
        </h2>

        <div className="flex items-center justify-between gap-4">
          <p className="flex-1 font-sans text-base text-white">
            {card.description}
          </p>

          <Link
            href={card.href || "#"}
            onClick={(e) => e.stopPropagation()}
            className="flex-shrink-0 inline-flex items-center rounded-full border border-[#BA0001] px-4 py-2 text-sm font-medium text-[#BA0001] shadow-sm transition-[transform,box-shadow] hover:-translate-y-1 hover:bg-[#BA0001]/10 hover:shadow-md"
          >
            {card.buttonLabel}
          </Link>
        </div>

        {card.tag && (
          <span className="inline-flex w-fit items-center rounded-full border border-[#BA0001] bg-transparent px-4 py-2 text-sm font-medium text-[#BA0001] shadow-sm">
            {card.tag}
          </span>
        )}
      </div>
    </div>
  );
}

function GladiatorVideoBackground() {
  return (
    <div className="mx-auto aspect-video w-full max-w-[600px] overflow-hidden rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
      <video
        src={GLADIATOR_VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        className="block h-full w-full object-cover object-center rounded-[20px]"
      />
    </div>
  );
}

function ConnectContent() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center text-center">
      <h2 className="max-w-[min(100%,28rem)] whitespace-nowrap px-2 font-sans text-3xl font-bold leading-tight text-white md:text-4xl">
        Thanks for stopping by :)
      </h2>

      <div className="mt-6 flex w-full justify-center gap-3">
        <a
          href="mailto:evan.aucoin@outlook.com"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2 text-base font-semibold text-[#1A1A1A] transition-[transform,background-color] hover:scale-[1.03] hover:bg-neutral-100 active:scale-[0.99]"
          onClick={(e) => e.stopPropagation()}
        >
          Email
        </a>

        <a
          href="https://www.linkedin.com/in/evan-aucoin-184229354"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2 text-base font-semibold text-[#1A1A1A] transition-[transform,background-color] hover:scale-[1.03] hover:bg-neutral-100 active:scale-[0.99]"
          onClick={(e) => e.stopPropagation()}
        >
          LinkedIn
        </a>

        <a
          href="/Evan Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2 text-base font-semibold text-[#1A1A1A] transition-[transform,background-color] hover:scale-[1.03] hover:bg-neutral-100 active:scale-[0.99]"
          onClick={(e) => e.stopPropagation()}
        >
          Resume
        </a>
      </div>
    </div>
  );
}

