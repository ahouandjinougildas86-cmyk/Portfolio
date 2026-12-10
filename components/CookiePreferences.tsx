"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";

export default function CookiePreferences() {
  const t = useTranslations("Footer");
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="text-xs text-white/60 underline underline-offset-4 transition-colors hover:text-white"
      >
        {t("cookies")}
      </button>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-labelledby="cookie-title"
        className="m-auto w-[min(92vw,32rem)] rounded-2xl border border-white/10 bg-neutral-900 p-0 text-left text-white backdrop:bg-black/70"
      >
        <div className="p-6">
          <h2 id="cookie-title" className="text-lg font-bold">
            {t("cookiesTitle")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {t("cookiesIntro")}
          </p>

          <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-emerald-400">NEXT_LOCALE</p>
            <p className="mt-1 text-sm text-white/75">{t("cookieLocale")}</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-white/50">
              {t("cookieEssential")}
            </p>
          </div>

          <p className="mt-5 text-sm text-white/75">{t("cookiesNone")}</p>

          <form method="dialog" className="mt-6 flex justify-end">
            <button className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-neutral-950">
              {t("close")}
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}