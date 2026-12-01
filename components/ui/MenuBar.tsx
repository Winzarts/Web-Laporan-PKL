"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLocale } from "next-intl";

const NavItemsId = [
  { label: "Beranda", Href: "/" },
  { label: "Biodata", Href: "/about-me" },
  { label: "Pendahuluan", Href: "/introduction" },
  { label: "Profil Iduka", Href: "/company-profile" },
  { label: "Kompentensi", Href: "/competence" },
  { label: "Pembahasan", Href: "/disscusion"},
  { label: "Penutup", Href: "/conclusion" },
  { label: "Dokumentasi", Href: "/documentation" },
];

const NavItemsEn = [
  { label: "Home", Href: "/" },
  { label: "About Me", Href: "/about-me" },
  { label: "Introduction", Href: "/introduction" },
  { label: "Company Profile", Href: "/company-profile" },
  { label: "Competence", Href: "/competence" },
  { label: "Disscusion", Href: "/disscusion"},
  { label: "Conclusion", Href: "/conclusion" },
  { label: "Documentation", Href: "/documentation" },
];

export function MenuBar() {
  const locale = useLocale();
  const NavItems = locale === "en" ? NavItemsEn : NavItemsId;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-navbar-background shadow-sm transition-colors duration-300">
      <nav className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 min-w-0 group sm:gap-3">
          <div className="w-10 h-10 shrink-0 overflow-hidden rounded-full border-none group-hover:border-secondary transition-colors">
            <Image
              src="/sekolah/logo_sekolah.png"
              alt="Profile"
              width={200}
              height={200}
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="hidden font-bold sm:block font-inter">Prayoga Majasta Mahendra</h2>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <ThemeToggle />
          <LanguageSwitcher/>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-three-line hover:bg-secondary/15 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col items-center px-6 py-4 space-y-1">
            {NavItems.map((item) => (
              <li key={item.Href} className="w-full text-center font-inter">
                <Link
                  href={item.Href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2.5 text-sm font-medium text-foreground hover:text-matrix dark:hover:text-matrix hover:bg-secondary/10 dark:hover:bg-secondary/25 rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`w-full transition-all duration-300 ease-in-out ${
          isOpen
            ? "h-[2px] bg-gradient-to-r from-transparent via-matrix to-transparent [filter:drop-shadow(0_0_8px_var(--matrix))]"
            : "h-[1px] bg-border"
        }`}
      />
    </header>
  );
}
