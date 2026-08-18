import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({ title: "Page Not Found | Tara na Thrift" });

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-24 text-center md:px-6">
      <h1 className="font-display text-4xl font-semibold md:text-5xl">404</h1>
      <p className="mt-3 text-sm text-stone-500">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        BACK TO HOME
      </Link>
    </div>
  );
}