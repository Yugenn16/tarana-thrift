import FacebookIcon from "./FacebookIcon";
import { useSettings } from "../context/SettingsContext";

export default function FacebookButton({ label = "MESSAGE US ON FACEBOOK", size = "default", className = "" }) {
  const { settings } = useSettings();

  return (
    <a
      href={settings.facebook}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-accent ${size === "lg" ? "btn-lg" : ""} ${className}`}
      aria-label={`Message ${settings.name} on Facebook`}
    >
      <FacebookIcon className="h-4 w-4" />
      {label}
    </a>
  );
}