import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Shirt } from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import TikTokIcon from "./TikTokIcon";
import FacebookIcon from "./FacebookIcon";

const navLinks = [
  { to: "/", label: "HOME" },
  { to: "/shop", label: "SHOP" },
  { to: "/categories", label: "CATEGORIES" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { settings } = useSettings();

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2" onClick={close}>
          <Shirt className="h-5 w-5 text-brand" aria-hidden="true" />
          <span className="font-display text-lg font-semibold tracking-wide">
            {settings.name.toUpperCase()}
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-xs font-bold tracking-widest transition-colors hover:text-brand ${
                  isActive ? "text-brand" : "text-ink/80"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="ml-2 flex items-center gap-1">
            <a
              href={settings.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-ink/70 transition-colors hover:bg-stone-900/5 hover:text-ink"
              aria-label={`Open ${settings.name} Facebook page`}
            >
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a
              href={settings.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-ink/70 transition-colors hover:bg-stone-900/5 hover:text-ink"
              aria-label={`Open ${settings.name} TikTok profile`}
            >
              <TikTokIcon className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-ink transition-colors hover:bg-stone-900/5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-cream md:hidden">
          <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={close}
                className="block rounded-lg px-3 py-3 text-sm font-bold tracking-widest text-ink/80 transition-colors hover:bg-stone-900/5 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 px-3 pt-3">
              <a
                href={settings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-xs font-bold tracking-wider text-cream transition-colors hover:bg-stone-700"
              >
                <FacebookIcon className="h-4 w-4" />
                FACEBOOK
              </a>
              <a
                href={settings.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-xs font-bold tracking-wider text-cream transition-colors hover:bg-stone-700"
              >
                <TikTokIcon className="h-4 w-4" />
                TIKTOK
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}