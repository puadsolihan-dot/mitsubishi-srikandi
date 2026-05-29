import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  BarChart2,
  Calculator,
  Car,
  ChevronRight,
  FileText,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Star,
  Tag,
  Truck,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { Toaster } from "sonner";

const NAV_ITEMS = [
  { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/mmksi", label: "Mitsubishi MMKSI", icon: Car },
  { path: "/admin/fuso", label: "Mitsubishi Fuso", icon: Truck },
  { path: "/admin/promo", label: "Promo", icon: Tag },
  { path: "/admin/testimoni", label: "Testimoni", icon: Star },
  { path: "/admin/blog", label: "Blog & Artikel", icon: FileText },
  { path: "/admin/media", label: "Media Manager", icon: Image },
  { path: "/admin/leads", label: "Leads Masuk", icon: Inbox },
  { path: "/admin/simulasi", label: "Simulasi Kredit", icon: Calculator },
  { path: "/admin/statistic", label: "Statistik", icon: BarChart2 },
  { path: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
  { path: "/admin/users", label: "Admin Users", icon: Users },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { clear } = useInternetIdentity();
  const location = useLocation();
  const pathname = location.pathname;

  const handleLogout = () => {
    clear();
    window.location.href = "/admin/login";
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-[#333] flex items-center gap-3">
        <div className="w-8 h-8 bg-[#CC0000] flex items-center justify-center">
          <span className="text-white font-bold text-sm">M</span>
        </div>
        <div>
          <p className="text-white font-semibold text-sm leading-tight">
            Mitsubishi
          </p>
          <p className="text-[#999] text-xs">Srikandi Subang</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            pathname === item.path || pathname.startsWith(`${item.path}/`);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors mb-0.5",
                active
                  ? "bg-[#CC0000] text-white"
                  : "text-[#aaa] hover:bg-[#2a2d30] hover:text-white",
              )}
              data-ocid={`admin.nav.${item.path.replace("/admin/", "")}`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.label}</span>
              {active && <ChevronRight className="w-3 h-3 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-[#333]">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 text-sm text-[#999] hover:text-white hover:bg-[#2a2d30] w-full transition-colors"
          data-ocid="admin.logout_button"
          type="button"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-[#1a1c1e] fixed top-0 left-0 h-full z-30">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Tutup menu"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-64 bg-[#1a1c1e] z-50 transition-transform md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <button
          className="absolute top-3 right-3 text-white p-1"
          onClick={() => setSidebarOpen(false)}
          type="button"
          aria-label="Tutup menu"
        >
          <X className="w-5 h-5" />
        </button>
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-56 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="bg-white border-b border-[#e5e7eb] px-4 py-3 flex items-center gap-3 sticky top-0 z-20">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setSidebarOpen(true)}
            type="button"
            aria-label="Buka menu"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>

      <Toaster richColors position="top-right" />
    </div>
  );
}
