"use client";

import { motion } from "framer-motion";
import { socials } from "@/lib/socials";

export default function SocialLinks({ className = "" }: { className?: string }) {
  const visible = socials.filter((s) => s.href);

  if (visible.length === 0) return null;

  return (
    <ul className={`flex items-center gap-5 ${className}`}>
      {visible.map(({ label, href, Icon }) => (
        <li key={label}>
          <motion.a
            href={href}
            aria-label={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            whileHover={{ y: -4, scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="block text-emerald-400 transition-colors hover:text-emerald-300"
          >
            <Icon size={24} aria-hidden="true" />
          </motion.a>
        </li>
      ))}
    </ul>
  );
}