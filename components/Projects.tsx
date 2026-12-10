"use client";
import { FaQrcode } from "react-icons/fa";
import type { IconType } from "react-icons";
import { FiCreditCard } from "react-icons/fi";
import {
    SiDart,
    SiExpress,
    SiFirebase,
    SiFlutter,
    SiNodedotjs,
    SiPostgresql,
    SiReact,
    SiVite,
} from "react-icons/si";
import { useTranslations } from "next-intl";
import { motion, MotionConfig, type Variants } from "framer-motion";

type Tech = { name: string; Icon: IconType; color: string };

const projects: { id: string; href: string; stack: Tech[] }[] = [
    {
        id: "busway",
        href: "https://busway-africa.web.app",
        stack: [
            { name: "Flutter", Icon: SiFlutter, color: "#54C5F8" },
            { name: "Dart", Icon: SiDart, color: "#40C4FF" },
            { name: "Firebase", Icon: SiFirebase, color: "#FFCA28" },
            { name: "Express.js", Icon: SiExpress, color: "#FFFFFF" },
            { name: "FedaPay", Icon: FiCreditCard, color: "#34D399" },
        ],
    },
    {
        id: "jen",
        href: "https://jen-five.vercel.app/",
        stack: [
            { name: "React", Icon: SiReact, color: "#61DAFB" },
            { name: "Vite", Icon: SiVite, color: "#A78BFA" },
            { name: "Node.js", Icon: SiNodedotjs, color: "#6CC24A" },
            { name: "Express.js", Icon: SiExpress, color: "#FFFFFF" },
            { name: "PostgreSQL", Icon: SiPostgresql, color: "#7DB3E6" },
            { name: "FedaPay", Icon: FiCreditCard, color: "#34D399" },
            { name: "QR Code", Icon: FaQrcode, color: "#FBBF24" },
        ],
    }


];

const letter: Variants = {
    rest: { y: 0, scale: 1, rotate: 0 },
    hover: {
        y: [0, -10, 0],
        scale: [1, 1.6, 1],
        rotate: [0, -15, 0],
        transition: { duration: 0.5 },
    },
};

const arrow: Variants = {
    rest: { rotate: 0 },
    hover: { rotate: 360, transition: { duration: 0.8, ease: "easeInOut" } },
};
export default function Projects() {
    const t = useTranslations("Projects");

    return (
        <MotionConfig reducedMotion="user">
            <section id="projects" className="px-6 pb-24 pt-36 md:pt-28">
                <div className="mx-auto max-w-5xl">
                    <h2 className="text-center text-3xl font-extrabold text-white md:text-5xl">
                        {t("title")}
                    </h2>
                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-emerald-500" />
                    <p className="mx-auto mt-6 max-w-2xl text-center text-white/70">
                        {t("subtitle")}
                    </p>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">
                        {projects.map((p, i) => (
                            <motion.div
                                key={p.id}
                                className="h-full"
                                animate={{ scale: [1, 1.04, 1, 1.03, 1] }}
                                transition={{
                                    duration: 1.6,
                                    times: [0, 0.14, 0.28, 0.42, 1],
                                    ease: "easeInOut",
                                    repeat: Infinity,
                                    delay: i * 0.25,
                                }}
                            >
                                <motion.article
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
                                    }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    whileHover={{ y: -6 }}
                                    className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                                >
                                    <h3 className="text-center text-xl font-extrabold text-white">
                                        {t(`${p.id}.name`)}
                                    </h3>

                                    <p className="mt-4 text-sm leading-relaxed text-white/75">
                                        {t(`${p.id}.description`)}
                                    </p>

                                    <ul className="mt-5 flex flex-wrap gap-2">
                                        {p.stack.map(({ name, Icon, color }) => (
                                            <li
                                                key={name}
                                                className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white/80"
                                            >
                                                <Icon
                                                    className="h-3.5 w-3.5"
                                                    style={{ color }}
                                                    aria-hidden="true"
                                                />
                                                {name}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-auto flex justify-center pt-6">
                                        {p.href && (
                                            <motion.a
                                                href={p.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={t("live")}
                                                initial="rest"
                                                whileHover="hover"
                                                whileTap={{ scale: 0.95 }}
                                                variants={{ rest: {}, hover: { transition: { staggerChildren: 0.03 } } }}
                                                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 px-6 py-2.5 text-sm font-semibold text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-neutral-950"
                                            >
                                                <span aria-hidden="true" className="flex">
                                                    {Array.from(t("live")).map((char, idx) => (
                                                        <motion.span key={idx} variants={letter} className="inline-block">
                                                            {char === " " ? "\u00A0" : char}
                                                        </motion.span>
                                                    ))}
                                                </span>
                                                <motion.span variants={arrow} aria-hidden="true" className="inline-block">
                                                    
                                                </motion.span>
                                            </motion.a>
                                        )}
                                    </div>
                                </motion.article>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}