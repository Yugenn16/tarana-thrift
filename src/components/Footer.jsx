import { MapPin, Phone } from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import TikTokIcon from "./TikTokIcon";
import FacebookIcon from "./FacebookIcon";

export default function Footer() {
  const { settings } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-ink/10 bg-ink text-stone-300">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center md:px-6">
        <div>
          <p className="font-display text-xl font-semibold tracking-wide text-cream">
            {settings.name.toUpperCase()}
          </p>
          <p className="mt-2 text-sm text-stone-400">{settings.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={settings.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-stone-800 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:bg-stone-700"
          >
            <FacebookIcon className="h-4 w-4" />
            Facebook
          </a>
          <a
            href={settings.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-stone-800 p-2.5 text-cream transition-colors hover:bg-stone-700"
            aria-label={`Open ${settings.name} TikTok profile`}
          >
            <TikTokIcon className="h-4 w-4" />
          </a>
        </div>

        {(settings.location || settings.contact) && (
          <div className="flex flex-col items-center gap-1.5 text-xs text-stone-400">
            {settings.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {settings.location}
              </span>
            )}
            {settings.contact && (
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {settings.contact}
              </span>
            )}
          </div>
        )}

        <p className="text-xs text-stone-500">
          © {year} {settings.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}