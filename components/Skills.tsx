"use client";

import { useTranslations } from "next-intl";
import { motion, MotionConfig } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiFlutter,
  SiDart,
  SiFigma,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiFirebase,
  SiPython,
  SiR,
  SiJupyter,
  SiQgis,
} from "react-icons/si";
import {
  FaDatabase,
  FaServer,
  FaMoneyBillWave,
  FaLeaf,
  FaBrain,
  FaLink,
} from "react-icons/fa6";

type Skill = { name: string; icon: IconType };
type Category = { key: string; items: Skill[] };

const categories: Category[] = [
  {
    key: "frontend",
    items: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Framer Motion", icon: SiFramer },
      { name: "Flutter", icon: SiFlutter },
      { name: "Dart", icon: SiDart },
      { name: "Figma", icon: SiFigma },
    ],
  },
  {
    key: "backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Firebase", icon: SiFirebase },
      { name: "Firestore", icon: FaDatabase },
      { name: "REST API", icon: FaServer },
      { name: "FedaPay", icon: FaMoneyBillWave },
    ],
  },
  {
    key: "data",
    items: [
      { name: "Python", icon: SiPython },
      { name: "R", icon: SiR },
      { name: "Jupyter", icon: SiJupyter },
      { name: "QGIS", icon: SiQgis },
      { name: "MaxEnt", icon: FaLeaf },
    ],
  },
  {
    key: "ai",
    items: [
      { name: "Python", icon: SiPython },
      { name: "Machine Learning", icon: FaBrain },
      { name: "Jupyter", icon: SiJupyter },
    ],
  },
];

export default function Skills() {
  const t = useTranslations("Skills");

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

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {categories.map(({ key, items }, i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: "easeOut" }}
                className="h-full"
              >
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    duration: 4 + i * 0.6,
                    delay: 0.8 + i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-emerald-400/40"
                >
                  <h2 className="text-xl font-bold text-white">
                    {t(`categories.${key}.title`)}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {t(`categories.${key}.description`)}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {items.map(({ name, icon: Icon }) => (
                      <li
                        key={name}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/85"
                      >
                        <Icon aria-hidden="true" className="text-base text-emerald-400" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}