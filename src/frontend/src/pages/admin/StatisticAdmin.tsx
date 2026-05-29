import { AnalyticsEventType, createActor } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTopPages, useTrendData, useVisitorStats } from "@/hooks/useBackend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  BarChart2,
  Eye,
  Globe,
  MousePointerClick,
  Send,
  Users,
} from "lucide-react";
import { useEffect, useRef } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function StatisticAdmin() {
  const {
    data: stats,
    isLoading: loadingStats,
    refetch: refetchStats,
  } = useVisitorStats();
  const { data: trend = [], isLoading: loadingTrend } = useTrendData(30);
  const { data: topPages = [], isLoading: loadingPages } = useTopPages(10);
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  const handleReset = async () => {
    const confirmed = window.confirm(
      "Yakin ingin mereset semua data statistik pengunjung ke 0?",
    );
    if (!confirmed) return;
    try {
      const a = actor as typeof actor & {
        resetVisitorStats?: () => Promise<void>;
      };
      if (a?.resetVisitorStats) await a.resetVisitorStats();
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
      const a = actor as typeof actor & {
        getEventStats?: (t: AnalyticsEventType) => Promise<bigint>;
      };
      return a.getEventStats
        ? a.getEventStats(AnalyticsEventType.whatsapp_click)
        : 0n;
    },
    enabled: !!actor,
    refetchInterval: 60_000,
  });

  const { data: formSubmits } = useQuery({
    queryKey: ["eventStats", "form_submit"],
    queryFn: async () => {
      if (!actor) return 0n;
      const a = actor as typeof actor & {
        getEventStats?: (t: AnalyticsEventType) => Promise<bigint>;
      };
      return a.getEventStats
        ? a.getEventStats(AnalyticsEventType.form_submit)
        : 0n;
    },
    enabled: !!actor,
    refetchInterval: 60_000,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      refetchStats();
    }, 60_000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [refetchStats]);

  const trendChartData = trend.map((t) => ({
    date: t.date,
    kunjungan: Number(t.count),
  }));

  const statCards = [
    {
      label: "Total Pengunjung",
      value: stats ? Number(stats.total).toLocaleString("id-ID") : "—",
      icon: <Users className="w-5 h-5" />,
      color: "text-blue-600",
    },
    {
      label: "Hari Ini",
      value: stats ? Number(stats.today).toLocaleString("id-ID") : "—",
      icon: <Activity className="w-5 h-5" />,
      color: "text-green-600",
    },
    {
      label: "Kemarin",
      value: stats ? Number(stats.yesterday).toLocaleString("id-ID") : "—",
      icon: <Globe className="w-5 h-5" />,
      color: "text-muted-foreground",
    },
    {
      label: "Mingguan",
      value: stats ? Number(stats.thisWeek).toLocaleString("id-ID") : "—",
      icon: <BarChart2 className="w-5 h-5" />,
      color: "text-purple-600",
    },
    {
      label: "Bulanan",
      value: stats ? Number(stats.thisMonth).toLocaleString("id-ID") : "—",
      icon: <BarChart2 className="w-5 h-5" />,
      color: "text-orange-600",
    },
    {
      label: "Tahunan",
      value: stats ? Number(stats.thisYear).toLocaleString("id-ID") : "—",
      icon: <BarChart2 className="w-5 h-5" />,
      color: "text-[#CC0000]",
    },
    {
      label: "Online Sekarang",
      value: stats ? Number(stats.online).toLocaleString("id-ID") : "—",
      icon: null,
      color: "text-green-500",
      pulse: true,
    },
    {
      label: "Page Views Hari Ini",
      value: stats ? Number(stats.today).toLocaleString("id-ID") : "—",
      icon: <Eye className="w-5 h-5" />,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold font-display">
            Statistik Pengunjung
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Data diperbarui otomatis setiap 60 detik
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="border border-red-500 text-red-500 hover:bg-red-50 px-3 py-1.5 text-sm rounded"
          data-ocid="statistic.reset_button"
        >
          Reset Data Statistik
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, idx) => (
          <div
            key={card.label}
            className="bg-card border border-border p-4 shadow-sm"
            data-ocid={`statistic.card.${idx + 1}`}
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground">{card.label}</p>
              <span className={card.color}>
                {card.pulse ? (
                  <span className="relative flex items-center">
                    <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                ) : (
                  card.icon
                )}
              </span>
            </div>
            {loadingStats ? (
              <Skeleton className="h-7 w-20" />
            ) : (
              <p className={`text-2xl font-bold ${card.color}`}>{card.value}</p>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-card border border-border p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <MousePointerClick className="w-4 h-4 text-green-600" />
            <p className="text-sm text-muted-foreground">WhatsApp Klik</p>
          </div>
          <p className="text-2xl font-bold text-green-600">
            {waClicks !== undefined
              ? Number(waClicks).toLocaleString("id-ID")
              : "—"}
          </p>
        </div>
        <div className="bg-card border border-border p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Send className="w-4 h-4 text-blue-600" />
            <p className="text-sm text-muted-foreground">Form Submit</p>
          </div>
          <p className="text-2xl font-bold text-blue-600">
            {formSubmits !== undefined
              ? Number(formSubmits).toLocaleString("id-ID")
              : "—"}
          </p>
        </div>
      </div>

      <div className="bg-card border border-border p-6 shadow-sm mb-8">
        <h2 className="text-lg font-semibold mb-4">
          Tren Pengunjung 30 Hari Terakhir
        </h2>
        {loadingTrend ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart
              data={trendChartData}
              margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="gradientVisitor"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="5%" stopColor="#CC0000" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#CC0000" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11 }}
                tickFormatter={(v: string) => v.slice(5)}
              />
              <YAxis tick={{ fontSize: 11 }} width={36} />
              <Tooltip
                formatter={(value: number) => [
                  `${value} kunjungan`,
                  "Pengunjung",
                ]}
              />
              <Area
                type="monotone"
                dataKey="kunjungan"
                stroke="#CC0000"
                strokeWidth={2}
                fill="url(#gradientVisitor)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bg-card border border-border shadow-sm">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold">Top 10 Halaman Dikunjungi</h2>
        </div>
        {loadingPages ? (
          <div className="p-6 space-y-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <Skeleton key={n} className="h-8 w-full" />
            ))}
          </div>
        ) : topPages.length === 0 ? (
          <div
            className="py-12 text-center text-muted-foreground"
            data-ocid="statistic.pages.empty_state"
          >
            Belum ada data halaman.
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">#</TableHead>
                <TableHead>Halaman</TableHead>
                <TableHead className="text-right">Kunjungan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topPages.map((page, idx) => (
                <TableRow
                  key={page.page}
                  data-ocid={`statistic.page.item.${idx + 1}`}
                >
                  <TableCell className="text-muted-foreground">
                    {idx + 1}
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {page.page}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {Number(page.views).toLocaleString("id-ID")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
