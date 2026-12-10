import CookiePreferences from "@/components/CookiePreferences";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-neutral-950 px-4 py-2 text-center">
      <p className="text-sm text-white/60">© Gildas AHOUANDJINOU. {year}.</p>
      <div className="mt-1">
        <CookiePreferences />
      </div>
    </footer>
  );
}