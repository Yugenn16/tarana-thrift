import { useState } from "react";
import { Loader2, Check } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { usePageMeta } from "../../hooks/usePageMeta";
import ErrorMessage from "../../components/ErrorMessage";

export default function Settings() {
  const { settings, save } = useSettings();
  const [form, setForm] = useState({
    name: settings.name,
    tagline: settings.tagline,
    facebook: settings.facebook,
    tiktok: settings.tiktok,
    location: settings.location,
    contact: settings.contact,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  usePageMeta({ title: "Settings | Tara na Thrift Admin" });

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    if (!form.name.trim()) return setError("Business name is required.");
    if (!form.facebook.trim().startsWith("http")) {
      return setError("Facebook URL must start with http:// or https://");
    }
    setSaving(true);
    try {
      await save({
        name: form.name.trim(),
        tagline: form.tagline.trim(),
        facebook: form.facebook.trim(),
        tiktok: form.tiktok.trim(),
        location: form.location.trim(),
        contact: form.contact.trim(),
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { key: "name", label: "Business Name", placeholder: "Tara na Thrift" },
    { key: "tagline", label: "Tagline", placeholder: "Find your next favorite piece." },
    { key: "facebook", label: "Facebook URL", placeholder: "https://www.facebook.com/YOUR_PAGE", type: "url" },
    { key: "tiktok", label: "TikTok URL", placeholder: "https://www.tiktok.com/@YOUR_USERNAME", type: "url" },
    { key: "location", label: "Location", placeholder: "City / Province" },
    { key: "contact", label: "Contact Information", placeholder: "Phone number or other contact info" },
  ];

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold">BUSINESS SETTINGS</h1>
        <p className="mt-1 text-sm text-stone-500">
          These update the public website immediately — no code changes needed.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-4 p-6" noValidate>
        {fields.map((field) => (
          <div key={field.key}>
            <label htmlFor={`settings-${field.key}`} className="label">
              {field.label}
            </label>
            <input
              id={`settings-${field.key}`}
              type={field.type || "text"}
              className="input"
              value={form[field.key]}
              onChange={(e) => update(field.key, e.target.value)}
              placeholder={field.placeholder}
            />
          </div>
        ))}

        <ErrorMessage message={error} />

        <div className="flex items-center gap-4 pt-2">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {saving ? "SAVING..." : "SAVE SETTINGS"}
          </button>
          {success && (
            <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700" role="status">
              <Check className="h-4 w-4" aria-hidden="true" />
              Saved successfully.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}