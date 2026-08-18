export const CATEGORIES = [
  "T-Shirt",
  "Jackets",
  "Shorts",
];

export const CONDITIONS = ["New", "Like New", "Good", "Fair"];

export const STATUSES = ["available", "sold"];

export const formatPeso = (value) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

export const formatDate = (value) => {
  if (!value) return "—";
  const date = value?.toDate ? value.toDate() : new Date(value);
  return date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const normalizeCategory = (value) => {
  const match = CATEGORIES.find(
    (c) => c.toLowerCase() === String(value || "").toLowerCase(),
  );
  return match || String(value || "Others").trim() || "Others";
};