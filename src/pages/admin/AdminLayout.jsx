import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Plus,
  Settings,
  LogOut,
  Menu,
  X,
  Shirt,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useSettings } from "../../context/SettingsContext";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "All Products", icon: Package, group: "Products" },
  { to: "/admin/products/add", label: "Add Product", icon: Plus, group: "Products" },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/admin/login");
  };

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Admin navigation">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          onClick={() => setDrawerOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-ink text-cream"
                : "text-stone-600 hover:bg-stone-900/5 hover:text-ink"
            }`
          }
        >
          <link.icon className="h-4 w-4" aria-hidden="true" />
          {link.label}
        </NavLink>
      ))}
      <div className="mt-auto border-t border-stone-200 pt-3">
        <p className="mb-2 truncate px-3 text-xs text-stone-400">{user?.email}</p>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Logout
        </button>
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-stone-100">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-stone-200 bg-white py-5 lg:flex">
        <div className="px-5 pb-5">
          <Link to="/" className="flex items-center gap-2">
            <Shirt className="h-5 w-5 text-brand" aria-hidden="true" />
            <span className="font-display text-sm font-semibold tracking-wide">
              {settings.name.toUpperCase()}
            </span>
            <span className="ml-auto rounded bg-stone-900 px-1.5 py-0.5 text-[9px] font-bold tracking-widest text-cream">
              ADMIN
            </span>
          </Link>
        </div>
        {nav}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} aria-hidden="true" />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col bg-white py-5 shadow-xl">
            <div className="flex items-center justify-between px-5 pb-5">
              <span className="font-display text-sm font-semibold tracking-wide">
                {settings.name.toUpperCase()} <span className="text-brand">ADMIN</span>
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col lg:pl-60">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-stone-200 bg-white/95 px-4 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="font-display text-sm font-semibold">{settings.name.toUpperCase()} ADMIN</span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100"
            aria-label="Logout"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <main className="flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}