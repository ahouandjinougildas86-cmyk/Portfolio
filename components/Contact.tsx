"use client";

import { useTranslations } from "next-intl";
import { motion, MotionConfig } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa6";
import { socials } from "@/lib/socials";

const emailHref = socials.find((s) => s.label === "Email")?.href;

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <MotionConfig reducedMotion="user">
      <section className="px-6 pb-20 pt-36 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-center text-3xl font-extrabold uppercase tracking-wide text-white md:text-5xl"
          >
            {t("title")}
          </motion.h1>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-emerald-500" />
          <p className="mx-auto mt-6 max-w-2xl text-center text-white/70">
            {t("subtitle")}
          </p>

          {emailHref && (
            <div className="mt-8 flex justify-center">
              <motion.a
                href={emailHref}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3 font-semibold text-neutral-950 transition-colors hover:bg-emerald-400"
              >
                <FaPaperPlane aria-hidden="true" />
                {t("cta")}
              </motion.a>
            </div>
          )}

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map(({ label, href, Icon }, i) => {
              const external = href.startsWith("http");
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                  className="h-full"
                >
                  <motion.a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    aria-label={label}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 4 + i * 0.6,
                      delay: 1 + i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-full flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-colors hover:border-emerald-400/40"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-2xl text-emerald-400">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="mt-4 text-lg font-bold text-white">{label}</span>
                  </motion.a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}