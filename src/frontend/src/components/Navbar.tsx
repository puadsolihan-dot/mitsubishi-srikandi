import { useSiteSettings } from "@/hooks/useBackend";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, MessageCircle, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  {
    label: "Produk Mitsubishi",
    to: "/mmksi",
    children: [{ to: "/mmksi", label: "Semua Model" }],
  },
  {
    label: "Produk Fuso",
    to: "/fuso",
    children: [
      { to: "/fuso/light-duty", label: "Light Duty" },
      { to: "/fuso/medium-duty", label: "Medium Duty" },
      { to: "/fuso/tractor-head", label: "Tractor Head" },
    ],
  },
  { to: "/promo", label: "Promo" },
  { to: "/testimoni", label: "Testimoni" },
  { to: "/blog", label: "Blog" },
  { to: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  const { data: settings } = useSiteSettings();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is used to close menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  return (
    <header
      className="bg-[#1a1c1e] sticky top-0 z-50 shadow-md"
      data-ocid="navbar"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 flex-shrink-0"
            data-ocid="navbar.logo_link"
          >
            <div className="w-8 h-8 bg-[#CC0000] flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm font-display">
                M
              </span>
            </div>
            <div className="leading-tight">
              <span className="text-white font-semibold text-sm md:text-base font-display block leading-none">
                {settings?.siteName ?? "Mitsubishi Srikandi Subang"}
              </span>
              <span className="text-[#aaa] text-[10px] hidden sm:block">
                Sales Consultant: Fuad
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            ref={dropdownRef}
          >
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="relative">
                {link.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === link.label ? null : link.label,
                        )
                      }
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                        isActive(link.to)
                          ? "text-white"
                          : "text-[#ccc] hover:text-white"
                      }`}
                      data-ocid={`navbar.${link.label.toLowerCase().replace(/ /g, "_")}`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                      />
                      {isActive(link.to) && (
                        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#CC0000]" />
                      )}
                    </button>
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-0 mt-1 bg-[#1a1c1e] border border-[#333] shadow-lg min-w-[180px] z-50"
                        >
                          {link.children.map((child, i) => (
                            <Link
                              key={child.to}
                              to={child.to}
                              className={`block px-4 py-2.5 text-sm transition-colors ${
                                isActive(child.to)
                                  ? "text-white bg-[#CC0000]/10"
                                  : "text-[#ccc] hover:bg-[#262729] hover:text-white"
                              }`}
                              style={{ transitionDelay: `${i * 30}ms` }}
                              data-ocid={`navbar.dropdown.${child.label.toLowerCase().replace(/ /g, "_")}`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={link.to}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors block ${
                      isActive(link.to)
                        ? "text-white"
                        : "text-[#ccc] hover:text-white"
                    }`}
                    data-ocid={`navbar.${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    {isActive(link.to) && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#CC0000]" />
                    )}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* WhatsApp button - desktop only */}
          <a
            href="https://wa.me/6285212340778"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-4 py-2 transition-colors"
            data-ocid="navbar.whatsapp_button"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>

          {/* Desktop Search + Mobile icons */}
          <div className="flex items-center gap-2">
            {/* Search icon (mobile) */}
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="lg:hidden text-[#ccc] hover:text-white p-2"
              aria-label="Cari"
              data-ocid="navbar.search_toggle"
            >
              <Search className="w-5 h-5" />
            </button>
            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-[#ccc] hover:text-white p-2"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              data-ocid="navbar.hamburger"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden pb-3 lg:hidden"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const q = (
                    e.currentTarget.elements.namedItem("q") as HTMLInputElement
                  ).value;
                  if (q.trim())
                    window.location.href = `/search?q=${encodeURIComponent(q)}`;
                }}
                className="flex"
              >
                <input
                  name="q"
                  type="search"
                  placeholder="Cari kendaraan, artikel..."
                  className="flex-1 bg-[#262729] text-white text-sm px-3 py-2 border border-[#444] focus:outline-none focus:border-[#CC0000]"
                  data-ocid="navbar.search_input"
                />
                <button
                  type="submit"
                  className="bg-[#CC0000] text-white px-4 py-2"
                  data-ocid="navbar.search_submit"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-[#2a2d30]"
          >
            <nav className="bg-[#1a1c1e] px-4 py-2">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {link.children ? (
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === link.label ? null : link.label,
                          )
                        }
                        className="flex items-center justify-between w-full py-3 text-[#ccc] hover:text-white text-sm font-medium border-b border-[#2a2d30]"
                        data-ocid={`navbar.mobile.${link.label.toLowerCase().replace(/ /g, "_")}`}
                      >
                        {link.label}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdown === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.to}
                                to={child.to}
                                className="flex items-center gap-2 py-2.5 text-[#bbb] hover:text-white text-sm border-b border-[#252729]"
                                data-ocid={`navbar.mobile.${child.label.toLowerCase().replace(/ /g, "_")}`}
                              >
                                <span className="w-1 h-1 bg-[#CC0000] flex-shrink-0" />
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={link.to}
                      className={`block py-3 text-sm font-medium border-b border-[#2a2d30] ${
                        isActive(link.to)
                          ? "text-[#CC0000]"
                          : "text-[#ccc] hover:text-white"
                      }`}
                      data-ocid={`navbar.mobile.${link.label.toLowerCase()}`}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
