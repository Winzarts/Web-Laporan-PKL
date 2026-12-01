"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/il8n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const isEnglish = locale === "en";
  const nextLocale = isEnglish ? "id" : "en";

  const handleSwitch = () => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
      aria-pressed={isEnglish}
      className="relative inline-flex h-9 w-[76px] items-center rounded-full border border-border bg-muted p-1"
    >
      <span
        className={`absolute inset-y-1 left-1 w-7 rounded-full bg-background shadow-sm transition-transform duration-300 ${
          isEnglish ? "translate-x-9" : "translate-x-0"
        }`}
      />

      <span className="relative z-10 flex h-full w-1/2 -translate-x-0.5 items-center justify-center text-[11px] leading-none font-semibold font-inter">
        ID
      </span>

      <span className="relative z-10 flex h-full w-1/2 items-center justify-center text-[11px] leading-none font-semibold font-inter">
        EN
      </span>
    </button>
  );
}
