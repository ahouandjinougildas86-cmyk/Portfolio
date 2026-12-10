"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const links = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "skills", href: "/skills" },
  { key: "contact", href: "/contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: (typeof routing.locales)[number]) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/60 backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-6 py-3 md:h-16 md:flex-nowrap md:py-0">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white/60 bg-transparent text-xl font-extrabold text-white">
            P
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/60">
              Portfolio
            </span>
            <span className="text-sm font-semibold text-white">
              Gildas AHOUANDJINOU
            </span>
          </span>
        </Link>

        <ul className="order-last flex w-full items-center justify-center gap-4 border-t border-white/10 pt-2 sm:gap-8 md:order-none md:w-auto md:border-0 md:pt-0">
          {links.map(({ key, href }) => {
            const active = pathname === href;
            return (
              <li key={key} className="relative">
                <Link
                  href={href}
                  className={`text-sm transition-colors hover:text-white ${
                    active ? "text-white" : "text-white/70"
                  }`}
                >
                  {t(key)}
                </Link>
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-emerald-400"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div
          role="group"
          aria-label={t("language")}
          className={`relative flex rounded-full border border-white/10 bg-white/5 p-1 ${
            isPending ? "opacity-70" : ""
          }`}
        >
          {routing.locales.map((l) => {
            const active = l === locale;
            return (
              <button
                key={l}
                onClick={() => switchLocale(l)}
                aria-pressed={active}
                className="relative z-10 px-3 py-1 text-xs font-medium uppercase"
              >
                {active && (
                  <motion.span
                    layoutId="lang-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-emerald-500"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <span className={active ? "text-neutral-950" : "text-white/70"}>
                  {l}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}