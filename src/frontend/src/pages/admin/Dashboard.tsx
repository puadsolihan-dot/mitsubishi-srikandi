import type { Lead } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useListBlogPosts,
  useListFusoProducts,
  useListLeads,
  useListMediaAssets,
  useListMmksiProducts,
  useTrendData,
  useVisitorStats,
} from "@/hooks/useQueries";
import {
  Activity,
  Car,
  FileText,
  Image,
  Inbox,
  MessageSquare,
  Phone,
  TrendingUp,
  Truck,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  accent?: string;
  loading?: boolean;
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent = "#CC0000",
  loading,
}: StatCardProps) {
  return (
    <div
      className="bg-white p-5 border-l-4"
      style={{ borderLeftColor: accent }}
      data-ocid={"dashboard.stat_card"}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-[#888] uppercase tracking-wide font-medium">
            {label}
          </p>
          {loading ? (
            <Skeleton className="h-7 w-16 mt-1" />
          ) : (
            <p className="text-2xl font-bold text-[#262729] mt-0.5">{value}</p>
          )}
        </div>
        <div
          className="w-10 h-10 flex items-center justify-center"
          style={{ background: `${accent}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: accent }} />
        </div>
      </div>
    </div>
  );
}

function LeadRow({ lead, index }: { lead: Lead; index: number }) {
  const date = new Date(Number(lead.createdAt) / 1_000_000);
  const timeStr = date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return (
    <div
      className="flex items-center gap-3 py-3 border-b border-[#f0f0f0] last:border-0"
      data-ocid={`dashboard.lead.item.${index + 1}`}
    >
      <div className="w-8 h-8 bg-[#CC0000]/10 flex items-center justify-center flex-shrink-0">
        <Phone className="w-4 h-4 text-[#CC0000]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-[#262729] truncate">
          {lead.name}
        </p>
        <p className="text-xs text-[#888] truncate">
          {lead.vehicle} — {lead.phone}
        </p>
      </div>
      <span className="text-xs text-[#aaa] flex-shrink-0">{timeStr}</span>
    </div>
  );
}

export default function Dashboard() {
  const { data: mmksi, isLoading: mmksiLoading } = useListMmksiProducts();
  const { data: fuso, isLoading: fusoLoading } = useListFusoProducts();
  const { data: blog, isLoading: blogLoading } = useListBlogPosts();
  const { data: leads, isLoading: leadsLoading } = useListLeads();
  const { data: media, isLoading: mediaLoading } = useListMediaAssets();
  const { data: stats, isLoading: statsLoading } = useVisitorStats();
  const { data: trend, isLoading: trendLoading } = useTrendData(30);

  const recentLeads = leads
    ? [...leads].sort((a, b) => Number(b.createdAt - a.createdAt)).slice(0, 10)
    : [];

  const chartData =
    trend?.map((t) => ({
      date: t.date,
      leads: Number(t.count),
    })) ?? [];

  return (
    <div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard
          label="Total Mobil Mitsubishi"
          value={mmksi?.length ?? 0}
          icon={Car}
          accent="#CC0000"
          loading={mmksiLoading}
        />
        <StatCard
          label="Total Mobil Fuso"
          value={fuso?.length ?? 0}
          icon={Truck}
          accent="#FE5E00"
          loading={fusoLoading}
        />
        <StatCard
          label="Total Artikel Blog"
          value={blog?.length ?? 0}
          icon={FileText}
          accent="#0166C0"
          loading={blogLoading}
        />
        <StatCard
          label="Total Leads Masuk"
          value={leads?.length ?? 0}
          icon={Inbox}
          accent="#398E3D"
          loading={leadsLoading}
        />
        <StatCard
          label="Total Media Assets"
          value={media?.length ?? 0}
          icon={Image}
          accent="#7c3aed"
          loading={mediaLoading}
        />
        <StatCard
          label="Total Pengunjung"
          value={stats ? Number(stats.total) : 0}
          icon={Users}
          accent="#0891b2"
          loading={statsLoading}
        />
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-5">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-[#398E3D]" />
            <span className="text-xs text-[#888] uppercase tracking-wide font-medium">
              WhatsApp Klik
            </span>
          </div>
          {statsLoading ? (
            <Skeleton className="h-7 w-16 mt-1" />
          ) : (
            <p className="text-2xl font-bold text-[#262729]">—</p>
          )}
        </div>
        <div className="bg-white p-5">
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-[#CC0000]" />
            <span className="text-xs text-[#888] uppercase tracking-wide font-medium">
              Form Submit
            </span>
          </div>
          {statsLoading ? (
            <Skeleton className="h-7 w-16 mt-1" />
          ) : (
            <p className="text-2xl font-bold text-[#262729]">—</p>
          )}
        </div>
        <div className="bg-white p-5">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-[#0166C0]" />
            <span className="text-xs text-[#888] uppercase tracking-wide font-medium">
              Online Sekarang
            </span>
          </div>
          {statsLoading ? (
            <Skeleton className="h-7 w-16 mt-1" />
          ) : (
            <p className="text-2xl font-bold text-[#262729]">
              {stats ? Number(stats.online) : 0}
            </p>
          )}
        </div>
      </div>

      {/* Chart + Recent Leads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Leads Chart */}
        <div className="lg:col-span-2 bg-white p-5">
          <h2 className="text-sm font-semibold text-[#262729] mb-4">
            Tren Leads 30 Hari Terakhir
          </h2>
          {trendLoading ? (
            <Skeleton className="h-48 w-full" />
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#CC0000" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#CC0000" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#aaa" }} />
                <YAxis
                  tick={{ fontSize: 10, fill: "#aaa" }}
                  allowDecimals={false}
                />
                <Tooltip
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 0,
                    border: "1px solid #e5e7eb",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#CC0000"
                  strokeWidth={2}
                  fill="url(#leadsGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Recent Leads */}
        <div className="bg-white p-5">
          <h2 className="text-sm font-semibold text-[#262729] mb-4">
            Leads Terbaru
          </h2>
          {leadsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <Skeleton key={`skel-${n}`} className="h-12 w-full" />
              ))}
            </div>
          ) : recentLeads.length === 0 ? (
            <div
              className="text-center py-8"
              data-ocid="dashboard.leads.empty_state"
            >
              <Inbox className="w-8 h-8 text-[#ddd] mx-auto mb-2" />
              <p className="text-sm text-[#aaa]">Belum ada leads</p>
            </div>
          ) : (
            <div>
              {recentLeads.map((lead, i) => (
                <LeadRow key={String(lead.id)} lead={lead} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
