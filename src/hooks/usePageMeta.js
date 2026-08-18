import { useEffect } from "react";

export function usePageMeta({ title, description } = {}) {
  useEffect(() => {
    document.title = title || "Tara na Thrift | Affordable Thrift Finds";
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) {
      meta.setAttribute(
        "content",
        description || "Discover curated thrift finds from Tara na Thrift.",
      );
    }
  }, [title, description]);
}