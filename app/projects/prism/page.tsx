import { BackButton } from "../../components/BackButton";

const SF_PRO_FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif';

export default function PrismPage() {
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
          aria-labelledby="prism-heading"
        >
          <h1 id="prism-heading" className="text-3xl font-bold">
            PRISM
          </h1>
          <p className="mt-3 text-lg text-[#1A1A1A]/65">
            Social Literacy, Reimagined
          </p>
          <p className="mt-6 text-center text-base leading-relaxed">
            PRISM is a social literacy app designed to improve interpersonal
            connection. In a world where communication is increasingly digital
            and surface-level, PRISM helps users develop deeper self-awareness
            and empathy — building the skills that make relationships stronger.
          </p>
        </section>

        <div className="mt-16 pb-8 md:mt-20 md:pb-12">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="mx-auto block h-auto w-full max-w-[520px] rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          >
            <source src="/PRISMmu.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </main>
  );
}
