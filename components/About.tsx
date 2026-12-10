"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, MotionConfig } from "framer-motion";
import SocialLinks from "@/components/SocialLinks";

const PORTRAIT = "/gildas.jpg";

export default function About() {
    const t = useTranslations("About");

    return (
        <MotionConfig reducedMotion="user">
            <section className="px-6 pb-20 pt-36 md:pt-28">
                <div className="mx-auto max-w-5xl">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="text-center text-3xl font-extrabold text-white md:text-5xl"
                    >
                        {t("title")}
                    </motion.h1>
                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-emerald-500" />

                    <div className="mt-12 grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                            className="order-2 md:order-1"
                        >
                            {["paragraph1", "paragraph2", "paragraph3", "paragraph4"].map((key, i) => (
                                <p
                                    key={key}
                                    className={`text-base leading-relaxed text-white/85 md:text-lg ${i > 0 ? "mt-5" : ""
                                        }`}
                                >
                                    {t(key)}
                                </p>
                            ))}
                            <SocialLinks className="mt-8" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                            className="order-1 mx-auto md:order-2"
                        >
                            <div className="relative h-56 w-56 overflow-hidden rounded-full border-2 border-emerald-400/40 md:h-72 md:w-72">
                                <Image
                                    src={PORTRAIT}
                                    alt={t("photoAlt")}
                                    fill
                                    priority
                                    sizes="(min-width: 768px) 288px, 224px"
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}