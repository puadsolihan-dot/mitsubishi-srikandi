import { useSiteSettings } from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Calculator,
  ChevronRight,
  Home,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Star,
  Tag,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type MenuLeaf = { label: string; to: string; icon?: React.ElementType };
type MenuGroup = {
  label: string;
  icon?: React.ElementType;
  children: MenuLeaf[];
};
type MenuItem = MenuLeaf | MenuGroup;

const MENU_ITEMS: MenuItem[] = [
  { label: "Beranda", to: "/", icon: Home },
  { label: "Testimoni", to: "/testimoni", icon: Star },
  {
    label: "Produk Mitsubishi",
    icon: Package,
    children: [
      { label: "Semua Model MMKSI", to: "/mmksi" },
      { label: "Passenger Cars", to: "/mmksi?cat=passenger" },
      { label: "Commercial", to: "/mmksi?cat=commercial" },
    ],
  },
  {
    label: "Produk Fuso",
    icon: Package,
    children: [
      { label: "Light Duty", to: "/fuso/light-duty" },
      { label: "Medium Duty", to: "/fuso/medium-duty" },
      { label: "Tractor Head", to: "/fuso/tractor-head" },
    ],
  },
  { label: "Promo", to: "/promo", icon: Tag },
  { label: "Blog", to: "/blog", icon: BookOpen },
  { label: "Simulasi Kredit", to: "/simulasi-kredit", icon: Calculator },
  { label: "Kontak", to: "/kontak", icon: Phone },
];

function useScrollDirection() {
  const [visible, setVisible] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y < lastY.current || y < 80);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return visible;
}

export function BottomBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const visible = useScrollDirection();
  const popupRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const { data: settings } = useSiteSettings();

  const waNumber = settings?.whatsapp ?? "6285212340778";
  const phone = settings?.phone ?? "085212340778";

  // Close on outside click
  useEffect(() => {
    if (!menuOpen) return;
    function onClickOutside(e: MouseEvent) {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target as Node) &&
        menuBtnRef.current &&
        !menuBtnRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [menuOpen]);

  return (
    <>
      {/* Menu Popup */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={popupRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-12 right-0 left-0 md:left-auto md:right-0 md:w-64 bg-[#3a3d40] z-40 shadow-xl border-t border-[#555] max-h-[60vh] overflow-y-auto"
            data-ocid="bottombar.menu_popup"
          >
            <div className="px-0 py-1">
              {MENU_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  {"children" in item && item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSection(
                            openSection === item.label ? null : item.label,
                          )
                        }
                        className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold text-white hover:bg-[#4a4d50] border-b border-[#555] transition-colors"
                        data-ocid={`bottombar.menu.${item.label.toLowerCase().replace(/ /g, "_")}`}
                      >
                        <span className="flex items-center gap-2.5">
                          {item.icon && (
                            <item.icon className="w-4 h-4 opacity-80" />
                          )}
                          {item.label}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${openSection === item.label ? "rotate-90" : ""}`}
                        />
                      </button>
                      <AnimatePresence>
                        {openSection === item.label && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: "auto" }}
                            exit={{ height: 0 }}
                            className="overflow-hidden bg-[#2e3033]"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.to}
                                to={child.to as string}
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center gap-2 px-6 py-2.5 text-sm text-[#ddd] hover:text-white hover:bg-[#3a3d40] border-b border-[#444] transition-colors"
                                data-ocid={`bottombar.menu.${child.label.toLowerCase().replace(/ /g, "_")}`}
                              >
                                <span className="w-1 h-1 bg-[#CC0000] flex-shrink-0" />
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={(item as MenuLeaf).to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-white hover:bg-[#4a4d50] border-b border-[#555] transition-colors"
                      data-ocid={`bottombar.menu.${item.label.toLowerCase().replace(/ /g, "_")}`}
                    >
                      {(item as MenuLeaf).icon &&
                        (() => {
                          const Icon = (item as MenuLeaf)
                            .icon as React.ElementType;
                          return <Icon className="w-4 h-4 opacity-80" />;
                        })()}
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Bar */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 h-12 z-50 flex"
        animate={{ y: visible ? 0 : 56 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        data-ocid="bottombar"
      >
        {/* Call */}
        <a
          href={`tel:${phone}`}
          className="flex-1 bg-[#CC0000] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all"
          data-ocid="bottombar.call_button"
        >
          <Phone className="w-4 h-4" />
          <span className="text-[10px] font-medium">Telpon</span>
        </a>
        {/* WhatsApp */}
        <a
          href={`https://wa.me/${waNumber}?text=Halo%2C%20saya%20ingin%20info%20kendaraan%20Mitsubishi`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-[#398E3D] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all"
          data-ocid="bottombar.whatsapp_button"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] font-medium">WhatsApp</span>
        </a>
        {/* Simulasi */}
        <Link
          to="/simulasi-kredit"
          className="flex-1 bg-[#FEA500] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all"
          data-ocid="bottombar.simulasi_button"
        >
          <Calculator className="w-4 h-4" />
          <span className="text-[10px] font-medium">Simulasi</span>
        </Link>
        {/* Menu */}
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex-1 bg-[#0166C0] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 transition-all"
          data-ocid="bottombar.menu_button"
        >
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span className="text-[10px] font-medium">Menu</span>
        </button>
      </motion.div>
    </>
  );
}
