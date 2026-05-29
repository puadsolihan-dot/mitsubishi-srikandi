import { e as useQueryClient, r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { u as useActor, a as useQuery, c as createActor, A as AnalyticsEventType } from "./backend-CjLMck42.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-D-Mor3ch.js";
import { b as useVisitorStats, aa as useTrendData, ab as useTopPages } from "./useBackend-iwgN5fY8.js";
import { U as Users } from "./users-DMFD0oDo.js";
import { A as Activity, R as ResponsiveContainer, a as AreaChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, b as Area } from "./AreaChart-BMCfIntj.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as ChartNoAxesColumn } from "./chart-no-axes-column-Bgm-PgP_.js";
import { E as Eye } from "./eye-CMNMqCKY.js";
import "./utils-2v2HxlWs.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
  ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
  ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
  ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
  [
    "path",
    {
      d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
      key: "s0h3yz"
    }
  ]
];
const MousePointerClick = createLucideIcon("mouse-pointer-click", __iconNode$1);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
function StatisticAdmin() {
  const {
    data: stats,
    isLoading: loadingStats,
    refetch: refetchStats
  } = useVisitorStats();
  const { data: trend = [], isLoading: loadingTrend } = useTrendData(30);
  const { data: topPages = [], isLoading: loadingPages } = useTopPages(10);
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  const handleReset = async () => {
    const confirmed = window.confirm(
      "Yakin ingin mereset semua data statistik pengunjung ke 0?"
    );
    if (!confirmed) return;
    try {
      const a = actor;
      if (a == null ? void 0 : a.resetVisitorStats) await a.resetVisitorStats();
      await queryClient.invalidateQueries();
      alert("Data statistik berhasil direset");
    } catch (err) {
      alert("Gagal mereset data statistik");
      console.error(err);
    }
  };
  const { data: waClicks } = useQuery({
    queryKey: ["eventStats", "whatsapp_click"],
    queryFn: async () => {
      if (!actor) return 0n;
      const a = actor;
      return a.getEventStats ? a.getEventStats(AnalyticsEventType.whatsapp_click) : 0n;
    },
    enabled: !!actor,
    refetchInterval: 6e4
  });
  const { data: formSubmits } = useQuery({
    queryKey: ["eventStats", "form_submit"],
    queryFn: async () => {
      if (!actor) return 0n;
      const a = actor;
      return a.getEventStats ? a.getEventStats(AnalyticsEventType.form_submit) : 0n;
    },
    enabled: !!actor,
    refetchInterval: 6e4
  });
  const intervalRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    intervalRef.current = setInterval(() => {
      refetchStats();
    }, 6e4);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [refetchStats]);
  const trendChartData = trend.map((t) => ({
    date: t.date,
    kunjungan: Number(t.count)
  }));
  const statCards = [
    {
      label: "Total Pengunjung",
      value: stats ? Number(stats.total).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5" }),
      color: "text-blue-600"
    },
    {
      label: "Hari Ini",
      value: stats ? Number(stats.today).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-5 h-5" }),
      color: "text-green-600"
    },
    {
      label: "Kemarin",
      value: stats ? Number(stats.yesterday).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-5 h-5" }),
      color: "text-muted-foreground"
    },
    {
      label: "Mingguan",
      value: stats ? Number(stats.thisWeek).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-5 h-5" }),
      color: "text-purple-600"
    },
    {
      label: "Bulanan",
      value: stats ? Number(stats.thisMonth).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-5 h-5" }),
      color: "text-orange-600"
    },
    {
      label: "Tahunan",
      value: stats ? Number(stats.thisYear).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartNoAxesColumn, { className: "w-5 h-5" }),
      color: "text-[#CC0000]"
    },
    {
      label: "Online Sekarang",
      value: stats ? Number(stats.online).toLocaleString("id-ID") : "—",
      icon: null,
      color: "text-green-500",
      pulse: true
    },
    {
      label: "Page Views Hari Ini",
      value: stats ? Number(stats.today).toLocaleString("id-ID") : "—",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-5 h-5" }),
      color: "text-blue-500"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex items-start justify-between gap-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Statistik Pengunjung" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Data diperbarui otomatis setiap 60 detik" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: handleReset,
          className: "border border-red-500 text-red-500 hover:bg-red-50 px-3 py-1.5 text-sm rounded",
          "data-ocid": "statistic.reset_button",
          children: "Reset Data Statistik"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8", children: statCards.map((card, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border p-4 shadow-sm",
        "data-ocid": `statistic.card.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: card.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: card.color, children: card.pulse ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-green-500" })
            ] }) : card.icon })
          ] }),
          loadingStats ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold ${card.color}`, children: card.value })
        ]
      },
      card.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MousePointerClick, { className: "w-4 h-4 text-green-600" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "WhatsApp Klik" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-green-600", children: waClicks !== void 0 ? Number(waClicks).toLocaleString("id-ID") : "—" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-4 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4 text-blue-600" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Form Submit" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-blue-600", children: formSubmits !== void 0 ? Number(formSubmits).toLocaleString("id-ID") : "—" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-6 shadow-sm mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold mb-4", children: "Tren Pengunjung 30 Hari Terakhir" }),
      loadingTrend ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 260, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AreaChart,
        {
          data: trendChartData,
          margin: { top: 8, right: 16, left: 0, bottom: 0 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "linearGradient",
              {
                id: "gradientVisitor",
                x1: "0",
                y1: "0",
                x2: "0",
                y2: "1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "5%", stopColor: "#CC0000", stopOpacity: 0.2 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "95%", stopColor: "#CC0000", stopOpacity: 0 })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#e5e7eb" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              XAxis,
              {
                dataKey: "date",
                tick: { fontSize: 11 },
                tickFormatter: (v) => v.slice(5)
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 11 }, width: 36 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Tooltip,
              {
                formatter: (value) => [
                  `${value} kunjungan`,
                  "Pengunjung"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Area,
              {
                type: "monotone",
                dataKey: "kunjungan",
                stroke: "#CC0000",
                strokeWidth: 2,
                fill: "url(#gradientVisitor)"
              }
            )
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "Top 10 Halaman Dikunjungi" }) }),
      loadingPages ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-2", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" }, n)) }) : topPages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-12 text-center text-muted-foreground",
          "data-ocid": "statistic.pages.empty_state",
          children: "Belum ada data halaman."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-10", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Halaman" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Kunjungan" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: topPages.map((page, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            "data-ocid": `statistic.page.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground", children: idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-mono text-sm", children: page.page }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right font-medium tabular-nums", children: Number(page.views).toLocaleString("id-ID") })
            ]
          },
          page.page
        )) })
      ] })
    ] })
  ] });
}
export {
  StatisticAdmin as default
};
