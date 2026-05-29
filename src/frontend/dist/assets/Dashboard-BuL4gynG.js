import { j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { b as useListMmksiProducts, c as useListFusoProducts, d as useListBlogPosts, e as useListLeads, f as useListMediaAssets, g as useVisitorStats, h as useTrendData } from "./useQueries-BvY0ggKJ.js";
import { C as Car, T as Truck } from "./truck-YEBtjBTN.js";
import { F as FileText } from "./file-text-DiQUbRM1.js";
import { I as Inbox } from "./inbox-wzXjYlRt.js";
import { I as Image } from "./image-Kz2tds3X.js";
import { U as Users } from "./users-DMFD0oDo.js";
import { M as MessageSquare } from "./message-square-wzpa0VF6.js";
import { A as Activity, R as ResponsiveContainer, a as AreaChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, b as Area } from "./AreaChart-BMCfIntj.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { P as Phone } from "./phone-D_sduSPv.js";
import "./utils-2v2HxlWs.js";
import "./backend-CjLMck42.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function StatCard({
  label,
  value,
  icon: Icon,
  accent = "#CC0000",
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-white p-5 border-l-4",
      style: { borderLeftColor: accent },
      "data-ocid": "dashboard.stat_card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#888] uppercase tracking-wide font-medium", children: label }),
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-[#262729] mt-0.5", children: value })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-10 h-10 flex items-center justify-center",
            style: { background: `${accent}15` },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5", style: { color: accent } })
          }
        )
      ] })
    }
  );
}
function LeadRow({ lead, index }) {
  const date = new Date(Number(lead.createdAt) / 1e6);
  const timeStr = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 py-3 border-b border-[#f0f0f0] last:border-0",
      "data-ocid": `dashboard.lead.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-[#CC0000]/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-[#CC0000]" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-[#262729] truncate", children: lead.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[#888] truncate", children: [
            lead.vehicle,
            " — ",
            lead.phone
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#aaa] flex-shrink-0", children: timeStr })
      ]
    }
  );
}
function Dashboard() {
  const { data: mmksi, isLoading: mmksiLoading } = useListMmksiProducts();
  const { data: fuso, isLoading: fusoLoading } = useListFusoProducts();
  const { data: blog, isLoading: blogLoading } = useListBlogPosts();
  const { data: leads, isLoading: leadsLoading } = useListLeads();
  const { data: media, isLoading: mediaLoading } = useListMediaAssets();
  const { data: stats, isLoading: statsLoading } = useVisitorStats();
  const { data: trend, isLoading: trendLoading } = useTrendData(30);
  const recentLeads = leads ? [...leads].sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 10) : [];
  const chartData = (trend == null ? void 0 : trend.map((t) => ({
    date: t.date,
    leads: Number(t.count)
  }))) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Mobil Mitsubishi",
          value: (mmksi == null ? void 0 : mmksi.length) ?? 0,
          icon: Car,
          accent: "#CC0000",
          loading: mmksiLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Mobil Fuso",
          value: (fuso == null ? void 0 : fuso.length) ?? 0,
          icon: Truck,
          accent: "#FE5E00",
          loading: fusoLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Artikel Blog",
          value: (blog == null ? void 0 : blog.length) ?? 0,
          icon: FileText,
          accent: "#0166C0",
          loading: blogLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Leads Masuk",
          value: (leads == null ? void 0 : leads.length) ?? 0,
          icon: Inbox,
          accent: "#398E3D",
          loading: leadsLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Media Assets",
          value: (media == null ? void 0 : media.length) ?? 0,
          icon: Image,
          accent: "#7c3aed",
          loading: mediaLoading
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Pengunjung",
          value: stats ? Number(stats.total) : 0,
          icon: Users,
          accent: "#0891b2",
          loading: statsLoading
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "w-4 h-4 text-[#398E3D]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#888] uppercase tracking-wide font-medium", children: "WhatsApp Klik" })
        ] }),
        statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-[#262729]", children: "—" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 text-[#CC0000]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#888] uppercase tracking-wide font-medium", children: "Form Submit" })
        ] }),
        statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-[#262729]", children: "—" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-[#0166C0]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-[#888] uppercase tracking-wide font-medium", children: "Online Sekarang" })
        ] }),
        statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-[#262729]", children: stats ? Number(stats.online) : 0 })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 bg-white p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-[#262729] mb-4", children: "Tren Leads 30 Hari Terakhir" }),
        trendLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AreaChart, { data: chartData, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "leadsGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "#CC0000", stopOpacity: 0.3 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "#CC0000", stopOpacity: 0 })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#f0f0f0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "date", tick: { fontSize: 10, fill: "#aaa" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            YAxis,
            {
              tick: { fontSize: 10, fill: "#aaa" },
              allowDecimals: false
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Tooltip,
            {
              contentStyle: {
                fontSize: 12,
                borderRadius: 0,
                border: "1px solid #e5e7eb"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Area,
            {
              type: "monotone",
              dataKey: "leads",
              stroke: "#CC0000",
              strokeWidth: 2,
              fill: "url(#leadsGrad)"
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-[#262729] mb-4", children: "Leads Terbaru" }),
        leadsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, `skel-${n}`)) }) : recentLeads.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-8",
            "data-ocid": "dashboard.leads.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "w-8 h-8 text-[#ddd] mx-auto mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[#aaa]", children: "Belum ada leads" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: recentLeads.map((lead, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(LeadRow, { lead, index: i }, String(lead.id))) })
      ] })
    ] })
  ] });
}
export {
  Dashboard as default
};
