import { r as reactExports, u as useInternetIdentity, j as jsxRuntimeExports, O as Outlet, L as Link } from "./index-CCHKn2xg.js";
import { B as Button } from "./button-B1km2g8v.js";
import { c as cn } from "./utils-2v2HxlWs.js";
import { u as useLocation, M as Menu } from "./menu-BBph4Frz.js";
import { $ as $e } from "./index-p-DJzLLc.js";
import { X } from "./x-DbQKukdp.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as Car, T as Truck } from "./truck-YEBtjBTN.js";
import { T as Tag } from "./tag-C_E-oeDz.js";
import { S as Star } from "./star-Dj4VfvHe.js";
import { F as FileText } from "./file-text-DiQUbRM1.js";
import { I as Image } from "./image-Kz2tds3X.js";
import { I as Inbox } from "./inbox-wzXjYlRt.js";
import { C as Calculator } from "./calculator-Cf5vetqz.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Bgm-PgP_.js";
import { U as Users } from "./users-DMFD0oDo.js";
import { C as ChevronRight } from "./chevron-right-DS5KIWzN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
];
const LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
  ["path", { d: "M21 12H9", key: "dn1m92" }],
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
];
const LogOut = createLucideIcon("log-out", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode);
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
  { path: "/admin/statistic", label: "Statistik", icon: ChartNoAxesColumn },
  { path: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
  { path: "/admin/users", label: "Admin Users", icon: Users }
];
function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = reactExports.useState(false);
  const { clear } = useInternetIdentity();
  const location = useLocation();
  const pathname = location.pathname;
  const handleLogout = () => {
    clear();
    window.location.href = "/admin/login";
  };
  const SidebarContent = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 border-b border-[#333] flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-[#CC0000] flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-bold text-sm", children: "M" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm leading-tight", children: "Mitsubishi" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#999] text-xs", children: "Srikandi Subang" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 overflow-y-auto py-3 px-2", children: NAV_ITEMS.map((item) => {
      const Icon = item.icon;
      const active = pathname === item.path || pathname.startsWith(`${item.path}/`);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: item.path,
          onClick: () => setSidebarOpen(false),
          className: cn(
            "flex items-center gap-3 px-3 py-2.5 text-sm transition-colors mb-0.5",
            active ? "bg-[#CC0000] text-white" : "text-[#aaa] hover:bg-[#2a2d30] hover:text-white"
          ),
          "data-ocid": `admin.nav.${item.path.replace("/admin/", "")}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.label }),
            active && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3 ml-auto" })
          ]
        },
        item.path
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-t border-[#333]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        onClick: handleLogout,
        className: "flex items-center gap-3 px-3 py-2.5 text-sm text-[#999] hover:text-white hover:bg-[#2a2d30] w-full transition-colors",
        "data-ocid": "admin.logout_button",
        type: "button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Keluar" })
        ]
      }
    ) })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#f5f5f5] flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden md:flex flex-col w-56 bg-[#1a1c1e] fixed top-0 left-0 h-full z-30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarContent, {}) }),
    sidebarOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-40 bg-black/60 md:hidden",
        onClick: () => setSidebarOpen(false),
        onKeyDown: (e) => e.key === "Escape" && setSidebarOpen(false),
        role: "button",
        tabIndex: 0,
        "aria-label": "Tutup menu"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "aside",
      {
        className: cn(
          "fixed top-0 left-0 h-full w-64 bg-[#1a1c1e] z-50 transition-transform md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "absolute top-3 right-3 text-white p-1",
              onClick: () => setSidebarOpen(false),
              type: "button",
              "aria-label": "Tutup menu",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarContent, {})
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 md:ml-56 flex flex-col min-h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-white border-b border-[#e5e7eb] px-4 py-3 flex items-center gap-3 sticky top-0 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          className: "md:hidden",
          onClick: () => setSidebarOpen(true),
          type: "button",
          "aria-label": "Buka menu",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5" })
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 p-4 sm:p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx($e, { richColors: true, position: "top-right" })
  ] });
}
export {
  AdminLayout
};
