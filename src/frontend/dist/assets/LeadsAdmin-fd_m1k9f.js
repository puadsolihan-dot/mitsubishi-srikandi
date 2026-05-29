import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { L as LeadSource } from "./backend-CjLMck42.js";
import { B as Badge } from "./badge-CpkDaJZz.js";
import { B as Button } from "./button-B1km2g8v.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./index-l1pEk2Sc.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Dm2qZcaE.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-D-Mor3ch.js";
import { a4 as useLeads, a5 as useDeleteLead } from "./useBackend-iwgN5fY8.js";
import { b as formatRupiah, d as formatDateTime } from "./formatters-DeOyLkql.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { I as Inbox } from "./inbox-wzXjYlRt.js";
import { P as Phone } from "./phone-D_sduSPv.js";
import { E as Eye } from "./eye-CMNMqCKY.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import { M as MessageCircle } from "./message-circle-BZsLFikd.js";
import "./utils-2v2HxlWs.js";
import "./index-BZtuJiVm.js";
import "./x-DbQKukdp.js";
import "./createLucideIcon-DNEW2LbA.js";
import "./index-tug3g4qO.js";
import "./chevron-down-C9uTp7BJ.js";
import "./check-Dn-kuPRO.js";
import "./chevron-up-Cp7J4rVk.js";
const SOURCE_LABELS = {
  [LeadSource.simulasi]: "Simulasi",
  [LeadSource.kontak]: "Kontak",
  [LeadSource.cta]: "CTA"
};
const SOURCE_COLORS = {
  [LeadSource.simulasi]: "bg-blue-100 text-blue-700",
  [LeadSource.kontak]: "bg-green-100 text-green-700",
  [LeadSource.cta]: "bg-orange-100 text-orange-700"
};
function InfoRow({ label, value }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium mt-0.5", children: value })
  ] });
}
function LeadsAdmin() {
  const { data: leads = [], isLoading } = useLeads();
  const deleteLead = useDeleteLead();
  const [sourceFilter, setSourceFilter] = reactExports.useState("all");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const [viewLead, setViewLead] = reactExports.useState(null);
  const [deleteConfirm, setDeleteConfirm] = reactExports.useState(null);
  const sorted = [...leads].sort(
    (a, b) => Number(b.createdAt) - Number(a.createdAt)
  );
  const filtered = sorted.filter((lead) => {
    if (sourceFilter !== "all" && lead.source.toString() !== sourceFilter)
      return false;
    if (dateFrom) {
      const ms = Number(lead.createdAt) / 1e6;
      if (ms < new Date(dateFrom).getTime()) return false;
    }
    if (dateTo) {
      const ms = Number(lead.createdAt) / 1e6;
      if (ms > (/* @__PURE__ */ new Date(`${dateTo}T23:59:59`)).getTime()) return false;
    }
    return true;
  });
  const totalSimulasi = leads.filter(
    (l) => l.source.toString() === LeadSource.simulasi
  ).length;
  const totalKontak = leads.filter(
    (l) => l.source.toString() === LeadSource.kontak
  ).length;
  const totalCta = leads.filter(
    (l) => l.source.toString() === LeadSource.cta
  ).length;
  async function handleDelete() {
    if (!deleteConfirm) return;
    await deleteLead.mutateAsync(deleteConfirm.id);
    ue.success("Lead berhasil dihapus");
    setDeleteConfirm(null);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Leads Masuk" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Daftar semua leads dari pengunjung website" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
      {
        label: "Total Leads",
        value: leads.length,
        color: "text-foreground"
      },
      { label: "Simulasi", value: totalSimulasi, color: "text-blue-600" },
      { label: "Kontak", value: totalKontak, color: "text-green-600" },
      { label: "CTA", value: totalCta, color: "text-orange-600" }
    ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border p-4 shadow-sm",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stat.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold mt-1 ${stat.color}`, children: stat.value })
        ]
      },
      stat.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sourceFilter, onValueChange: setSourceFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-40", "data-ocid": "leads.filter.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Semua Sumber" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "Semua Sumber" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: LeadSource.simulasi, children: "Simulasi" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: LeadSource.kontak, children: "Kontak" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: LeadSource.cta, children: "CTA" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm whitespace-nowrap", children: "Dari:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "date",
            value: dateFrom,
            onChange: (e) => setDateFrom(e.target.value),
            className: "w-40",
            "data-ocid": "leads.filter.date_from"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm whitespace-nowrap", children: "Sampai:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "date",
            value: dateTo,
            onChange: (e) => setDateTo(e.target.value),
            className: "w-40",
            "data-ocid": "leads.filter.date_to"
          }
        )
      ] }),
      (sourceFilter !== "all" || dateFrom || dateTo) && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: () => {
            setSourceFilter("all");
            setDateFrom("");
            setDateTo("");
          },
          children: "Reset"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border shadow-sm overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "w-10", children: "No" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Nama" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "WhatsApp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Kendaraan" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "OTR" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Sumber" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Tanggal" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Aksi" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: isLoading ? [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, `cell-${m}`)) }, `row-${n}`)) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TableRow, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableCell,
        {
          colSpan: 9,
          className: "text-center py-16",
          "data-ocid": "leads.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "w-10 h-10 mx-auto text-muted-foreground/40 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Belum ada leads masuk" })
          ]
        }
      ) }) : filtered.map((lead, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        TableRow,
        {
          "data-ocid": `leads.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-muted-foreground text-sm", children: idx + 1 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium", children: lead.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `https://wa.me/${lead.phone}`,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center gap-1 text-green-600 hover:underline",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
                  lead.phone
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: lead.email }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: lead.vehicle }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm tabular-nums", children: lead.otr ? formatRupiah(lead.otr) : "-" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs px-2 py-1 font-medium ${SOURCE_COLORS[lead.source.toString()] ?? "bg-muted text-muted-foreground"}`,
                children: SOURCE_LABELS[lead.source.toString()] ?? lead.source
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: formatDateTime(lead.createdAt) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  onClick: () => setViewLead(lead),
                  "data-ocid": `leads.view_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  className: "text-destructive hover:text-destructive",
                  onClick: () => setDeleteConfirm(lead),
                  "data-ocid": `leads.delete_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] }) })
          ]
        },
        lead.id.toString()
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!viewLead, onOpenChange: () => setViewLead(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      DialogContent,
      {
        className: "max-w-2xl w-full",
        "data-ocid": "leads.detail.dialog",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Detail Lead" }) }),
          viewLead && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Nama", value: viewLead.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Alamat", value: viewLead.address }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "WhatsApp",
                  value: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `https://wa.me/${viewLead.phone}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "flex items-center gap-1 text-green-600 hover:underline",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3 h-3" }),
                        viewLead.phone
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Email", value: viewLead.email }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { label: "Kendaraan", value: viewLead.vehicle }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "OTR",
                  value: viewLead.otr ? formatRupiah(viewLead.otr) : "-"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "DP",
                  value: viewLead.dp ? formatRupiah(viewLead.dp) : "-"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "Tenor",
                  value: viewLead.tenor ? `${viewLead.tenor} Bulan` : "-"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "Sumber",
                  value: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", children: SOURCE_LABELS[viewLead.source.toString()] ?? viewLead.source })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                InfoRow,
                {
                  label: "Tanggal",
                  value: formatDateTime(viewLead.createdAt)
                }
              )
            ] }),
            viewLead.message && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Pesan" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: viewLead.message })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  asChild: true,
                  className: "bg-green-600 hover:bg-green-700 text-white",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `https://wa.me/${viewLead.phone}`,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 mr-2" }),
                        "Hubungi via WhatsApp"
                      ]
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  onClick: () => setViewLead(null),
                  "data-ocid": "leads.detail.close_button",
                  children: "Tutup"
                }
              )
            ] })
          ] })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteConfirm,
        onOpenChange: () => setDeleteConfirm(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", "data-ocid": "leads.delete.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Hapus Lead?" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Data lead dari ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteConfirm == null ? void 0 : deleteConfirm.name }),
            " akan dihapus permanen."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => setDeleteConfirm(null),
                "data-ocid": "leads.delete.cancel_button",
                children: "Batal"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "destructive",
                onClick: handleDelete,
                disabled: deleteLead.isPending,
                "data-ocid": "leads.delete.confirm_button",
                children: deleteLead.isPending ? "Menghapus..." : "Hapus"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  LeadsAdmin as default
};
