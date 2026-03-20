"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
  label?: string;
  className?: string;
}

export function BackButton({ label = "Back", className }: BackButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push("/")}
      className={`inline-flex items-center text-sm transition-colors gap-1 ${
        className ?? "text-neutral-600 hover:text-neutral-900"
      }`}
    >
      <span className="text-lg">←</span>
      <span>{label}</span>
    </button>
  );
}


