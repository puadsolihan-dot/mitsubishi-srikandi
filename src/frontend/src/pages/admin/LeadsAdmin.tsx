import type { Lead } from "@/backend";
import { LeadSource } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDeleteLead, useLeads } from "@/hooks/useBackend";
import { formatDateTime, formatRupiah } from "@/utils/formatters";
import { Eye, Inbox, MessageCircle, Phone, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const SOURCE_LABELS: Record<string, string> = {
  [LeadSource.simulasi]: "Simulasi",
  [LeadSource.kontak]: "Kontak",
  [LeadSource.cta]: "CTA",
};

const SOURCE_COLORS: Record<string, string> = {
  [LeadSource.simulasi]: "bg-blue-100 text-blue-700",
  [LeadSource.kontak]: "bg-green-100 text-green-700",
  [LeadSource.cta]: "bg-orange-100 text-orange-700",
};

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="text-sm font-medium mt-0.5">{value}</div>
    </div>
  );
}

export default function LeadsAdmin() {
  const { data: leads = [], isLoading } = useLeads();
  const deleteLead = useDeleteLead();

  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [viewLead, setViewLead] = useState<Lead | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<Lead | null>(null);

  const sorted = [...leads].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt),
  );

  const filtered = sorted.filter((lead) => {
    if (sourceFilter !== "all" && lead.source.toString() !== sourceFilter)
      return false;
    if (dateFrom) {
      const ms = Number(lead.createdAt) / 1_000_000;
      if (ms < new Date(dateFrom).getTime()) return false;
    }
    if (dateTo) {
      const ms = Number(lead.createdAt) / 1_000_000;
      if (ms > new Date(`${dateTo}T23:59:59`).getTime()) return false;
    }
    return true;
  });

  const totalSimulasi = leads.filter(
    (l) => l.source.toString() === LeadSource.simulasi,
  ).length;
  const totalKontak = leads.filter(
    (l) => l.source.toString() === LeadSource.kontak,
  ).length;
  const totalCta = leads.filter(
    (l) => l.source.toString() === LeadSource.cta,
  ).length;

  async function handleDelete() {
    if (!deleteConfirm) return;
    await deleteLead.mutateAsync(deleteConfirm.id);
    toast.success("Lead berhasil dihapus");
    setDeleteConfirm(null);
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-display">Leads Masuk</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Daftar semua leads dari pengunjung website
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "Total Leads",
            value: leads.length,
            color: "text-foreground",
          },
          { label: "Simulasi", value: totalSimulasi, color: "text-blue-600" },
          { label: "Kontak", value: totalKontak, color: "text-green-600" },
          { label: "CTA", value: totalCta, color: "text-orange-600" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-card border border-border p-4 shadow-sm"
          >
            <p className="text-xs text-muted-foreground">{stat.label}</p>
            <p className={`text-2xl font-bold mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <Select value={sourceFilter} onValueChange={setSourceFilter}>
          <SelectTrigger className="w-40" data-ocid="leads.filter.select">
            <SelectValue placeholder="Semua Sumber" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Sumber</SelectItem>
            <SelectItem value={LeadSource.simulasi}>Simulasi</SelectItem>
            <SelectItem value={LeadSource.kontak}>Kontak</SelectItem>
            <SelectItem value={LeadSource.cta}>CTA</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Label className="text-sm whitespace-nowrap">Dari:</Label>
          <Input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-40"
            data-ocid="leads.filter.date_from"
          />
        </div>
        <div className="flex items-center gap-2">
          <Label className="text-sm whitespace-nowrap">Sampai:</Label>
          <Input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-40"
            data-ocid="leads.filter.date_to"
          />
        </div>
        {(sourceFilter !== "all" || dateFrom || dateTo) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSourceFilter("all");
              setDateFrom("");
              setDateTo("");
            }}
          >
            Reset
          </Button>
        )}
      </div>

      <div className="bg-card border border-border shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10">No</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>WhatsApp</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Kendaraan</TableHead>
              <TableHead>OTR</TableHead>
              <TableHead>Sumber</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              [1, 2, 3, 4, 5].map((n) => (
                <TableRow key={`row-${n}`}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((m) => (
                    <TableCell key={`cell-${m}`}>
                      <Skeleton className="h-4 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="text-center py-16"
                  data-ocid="leads.empty_state"
                >
                  <Inbox className="w-10 h-10 mx-auto text-muted-foreground/40 mb-3" />
                  <p className="text-muted-foreground">Belum ada leads masuk</p>
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((lead, idx) => (
                <TableRow
                  key={lead.id.toString()}
                  data-ocid={`leads.item.${idx + 1}`}
                >
                  <TableCell className="text-muted-foreground text-sm">
                    {idx + 1}
                  </TableCell>
                  <TableCell className="font-medium">{lead.name}</TableCell>
                  <TableCell>
                    <a
                      href={`https://wa.me/${lead.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-green-600 hover:underline"
                    >
                      <Phone className="w-3 h-3" />
                      {lead.phone}
                    </a>
                  </TableCell>
                  <TableCell className="text-sm">{lead.email}</TableCell>
                  <TableCell className="text-sm">{lead.vehicle}</TableCell>
                  <TableCell className="text-sm tabular-nums">
                    {lead.otr ? formatRupiah(lead.otr) : "-"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`text-xs px-2 py-1 font-medium ${SOURCE_COLORS[lead.source.toString()] ?? "bg-muted text-muted-foreground"}`}
                    >
                      {SOURCE_LABELS[lead.source.toString()] ?? lead.source}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">
                    {formatDateTime(lead.createdAt)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setViewLead(lead)}
                        data-ocid={`leads.view_button.${idx + 1}`}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleteConfirm(lead)}
                        data-ocid={`leads.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!viewLead} onOpenChange={() => setViewLead(null)}>
        <DialogContent
          className="max-w-2xl w-full"
          data-ocid="leads.detail.dialog"
        >
          <DialogHeader>
            <DialogTitle>Detail Lead</DialogTitle>
          </DialogHeader>
          {viewLead && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <InfoRow label="Nama" value={viewLead.name} />
                <InfoRow label="Alamat" value={viewLead.address} />
                <InfoRow
                  label="WhatsApp"
                  value={
                    <a
                      href={`https://wa.me/${viewLead.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-green-600 hover:underline"
                    >
                      <MessageCircle className="w-3 h-3" />
                      {viewLead.phone}
                    </a>
                  }
                />
                <InfoRow label="Email" value={viewLead.email} />
                <InfoRow label="Kendaraan" value={viewLead.vehicle} />
                <InfoRow
                  label="OTR"
                  value={viewLead.otr ? formatRupiah(viewLead.otr) : "-"}
                />
                <InfoRow
                  label="DP"
                  value={viewLead.dp ? formatRupiah(viewLead.dp) : "-"}
                />
                <InfoRow
                  label="Tenor"
                  value={viewLead.tenor ? `${viewLead.tenor} Bulan` : "-"}
                />
                <InfoRow
                  label="Sumber"
                  value={
                    <Badge variant="outline">
                      {SOURCE_LABELS[viewLead.source.toString()] ??
                        viewLead.source}
                    </Badge>
                  }
                />
                <InfoRow
                  label="Tanggal"
                  value={formatDateTime(viewLead.createdAt)}
                />
              </div>
              {viewLead.message && (
                <div className="bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground mb-1">Pesan</p>
                  <p className="text-sm">{viewLead.message}</p>
                </div>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  asChild
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <a
                    href={`https://wa.me/${viewLead.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Hubungi via WhatsApp
                  </a>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setViewLead(null)}
                  data-ocid="leads.detail.close_button"
                >
                  Tutup
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!deleteConfirm}
        onOpenChange={() => setDeleteConfirm(null)}
      >
        <DialogContent className="max-w-sm" data-ocid="leads.delete.dialog">
          <DialogHeader>
            <DialogTitle>Hapus Lead?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Data lead dari <strong>{deleteConfirm?.name}</strong> akan dihapus
            permanen.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteConfirm(null)}
              data-ocid="leads.delete.cancel_button"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteLead.isPending}
              data-ocid="leads.delete.confirm_button"
            >
              {deleteLead.isPending ? "Menghapus..." : "Hapus"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
