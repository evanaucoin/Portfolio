import Link from "next/link";

export function HomePageChrome() {
  return (
    <>
      <nav
        className="fixed left-0 top-0 z-50 w-full bg-transparent"
        aria-label="Primary"
      >
        <div className="flex items-center justify-center gap-1 py-2">
          <Link
            href="/about"
            className="font-sans px-4 py-2 text-sm text-[#1A1A1A] transition-[opacity,text-decoration] hover:underline hover:opacity-80"
          >
            About
          </Link>
          <a
            href="/Evan Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="font-sans px-4 py-2 text-sm text-[#1A1A1A] transition-[opacity,text-decoration] hover:underline hover:opacity-80"
          >
            Resume
          </a>
        </div>
      </nav>

      <div
        className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3"
        aria-label="Quick contact"
      >
        <a
          href="https://www.linkedin.com/in/evan-aucoin-184229354"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#1A1A1A] px-4 py-2 text-sm font-medium text-white transition-[opacity,transform] hover:opacity-90 hover:scale-[1.03]"
        >
          LinkedIn
        </a>
        <a
          href="mailto:evan.aucoin@outlook.com"
          className="inline-flex items-center justify-center rounded-full bg-[#1A1A1A] px-4 py-2 text-sm font-medium text-white transition-[opacity,transform] hover:opacity-90 hover:scale-[1.03]"
        >
          Email
        </a>
      </div>
    </>
  );
}
