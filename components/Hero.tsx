
"use client";
import SocialLinks from "@/components/SocialLinks";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { Link } from "@/i18n/navigation";

const PHOTO = "/image.png";
const FULL_NAME = "Gildas AHOUANDJINOU";

const MotionLink = motion.create(Link);

const pages = [
    { key: "about", href: "/about", primary: false },
    { key: "projects", href: "/projects", primary: true },
] as const;


const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const bounce = (delay: number) => ({
    y: [0, -10, 0],
    transition: {
        y: {
            duration: 0.9,
            delay,
            repeat: Infinity,
            repeatDelay: 2.5,
            ease: "easeOut" as const,
        },
    },
});

const pop = {
    scale: 1.1,
    transition: { type: "spring" as const, stiffness: 400, damping: 12 },
};

export default function Hero() {
    const t = useTranslations("Hero");
    const nav = useTranslations("Nav");

    return (
        <MotionConfig reducedMotion="user">
            <section className="relative isolate flex min-h-screen items-center overflow-hidden">
                <Image
                    src={PHOTO}
                    alt={t("photoAlt")}
                    fill
                    priority
                    sizes="100vw"
                    className="-z-20 object-cover object-[50%_20%]"
                />

                <div className="absolute inset-0 -z-10 bg-neutral-950/60" />

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-32 text-center md:pt-24"
                >
                    <motion.p
                        variants={item}
                        className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <motion.span
                            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="bg-linear-to-r from-white/70 via-emerald-300 to-white/70 bg-[length:200%_auto] bg-clip-text font-medium text-transparent"
                        >
                            {t("badge")}
                        </motion.span>
                    </motion.p>

                    <motion.h1
                        variants={item}
                        className="mt-6 text-4xl font-extrabold text-white md:text-6xl"
                    >
                        <span className="block text-2xl font-medium text-white/80 md:text-3xl">
                            {t("greeting")}
                        </span>
                        <motion.span
                            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                            className="inline-block bg-linear-to-r from-emerald-400 via-sky-400 to-fuchsia-400 bg-[length:200%_auto] bg-clip-text text-transparent"
                        >
                            {FULL_NAME}
                        </motion.span>
                    </motion.h1>

                    <motion.p
                        variants={item}
                        className="mt-4 text-xl font-medium text-white md:text-2xl"
                    >
                        {t("title")}
                    </motion.p>

                    <motion.p
                        variants={item}
                        className="mt-4 max-w-2xl text-lg text-white/80"
                    >
                        {t("subtitle")}
                    </motion.p>

                    <motion.div variants={item} className="mt-8">
                        <SocialLinks className="justify-center" />
                    </motion.div>
                    <motion.ul
                        variants={item}
                        className="mt-10 flex flex-wrap justify-center gap-4 md:gap-8"
                    >
                        {pages.map(({ key, href, primary }, i) => (
                            <li key={key}>
                                <MotionLink
                                    href={href}
                                    animate={bounce(1 + i * 0.4)}
                                    whileHover={pop}
                                    whileTap={{ scale: 0.95 }}
                                    className={`inline-block rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide ${primary
                                        ? "bg-emerald-500 text-neutral-950"
                                        : "border border-white/40 text-white hover:bg-white/10"
                                        }`}
                                >
                                    {nav(key)}
                                </MotionLink>
                            </li>
                        ))}
                    </motion.ul>
                </motion.div>
            </section>
        </MotionConfig>
    );
}