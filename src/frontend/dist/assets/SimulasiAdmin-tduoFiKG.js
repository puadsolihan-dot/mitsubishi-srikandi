import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { B as Button } from "./button-B1km2g8v.js";
import { I as Input } from "./input-Bb2-9rsO.js";
import { L as Label } from "./label-DDwnP0Qo.js";
import { S as Skeleton } from "./skeleton-DJWuaT-d.js";
import { y as useCreditSettings, z as useCreditRequirements, a6 as useUpdateCreditSettings, a7 as useAddCreditRequirement, a8 as useUpdateCreditRequirement, a9 as useDeleteCreditRequirement } from "./useBackend-iwgN5fY8.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { S as Save } from "./save-YR08dd3K.js";
import { P as Plus } from "./plus-25Jw_v0P.js";
import { X } from "./x-DbQKukdp.js";
import { C as ChevronUp } from "./chevron-up-Cp7J4rVk.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { T as Trash2 } from "./trash-2-b0KBPQuY.js";
import "./utils-2v2HxlWs.js";
import "./backend-CjLMck42.js";
import "./createLucideIcon-DNEW2LbA.js";
function SimulasiAdmin() {
  const { data: settings, isLoading: loadingSettings } = useCreditSettings();
  const { data: requirements = [], isLoading: loadingReqs } = useCreditRequirements();
  const updateSettings = useUpdateCreditSettings();
  const addReq = useAddCreditRequirement();
  const updateReq = useUpdateCreditRequirement();
  const deleteReq = useDeleteCreditRequirement();
  const [adminFee, setAdminFee] = reactExports.useState("");
  const [interestRate, setInterestRate] = reactExports.useState("");
  const [insuranceRate, setInsuranceRate] = reactExports.useState("");
  const [provisionRate, setProvisionRate] = reactExports.useState("");
  const [footnotes, setFootnotes] = reactExports.useState([]);
  const [reqs, setReqs] = reactExports.useState([]);
  const [newReqTitle, setNewReqTitle] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (settings) {
      setAdminFee(Number(settings.adminFee).toString());
      setInterestRate(settings.interestRate.toString());
      setInsuranceRate(settings.insuranceRate.toString());
      setProvisionRate(settings.provisionRate.toString());
      setFootnotes(settings.footnotes.length > 0 ? settings.footnotes : [""]);
    }
  }, [settings]);
  reactExports.useEffect(() => {
    if (requirements.length > 0) {
      setReqs(
        requirements.map((r) => ({
          id: r.id,
          title: r.title,
          items: r.items.length > 0 ? r.items : [""],
          expanded: true
        }))
      );
    }
  }, [requirements]);
  async function handleSaveSettings() {
    setSaving(true);
    try {
      await updateSettings.mutateAsync({
        adminFee: BigInt(Math.round(Number.parseFloat(adminFee) || 0)),
        interestRate: Number.parseFloat(interestRate) || 0,
        insuranceRate: Number.parseFloat(insuranceRate) || 0,
        provisionRate: Number.parseFloat(provisionRate) || 0,
        footnotes: footnotes.filter((f) => f.trim() !== "")
      });
      for (const req of reqs) {
        await updateReq.mutateAsync({
          id: req.id,
          title: req.title,
          items: req.items.filter((i) => i.trim() !== "")
        });
      }
      ue.success("Pengaturan simulasi berhasil disimpan");
    } catch {
      ue.error("Gagal menyimpan pengaturan");
    } finally {
      setSaving(false);
    }
  }
  async function handleAddRequirement() {
    if (!newReqTitle.trim()) return;
    try {
      const result = await addReq.mutateAsync({
        title: newReqTitle.trim(),
        items: [""]
      });
      setReqs((prev) => [
        ...prev,
        { id: result.id, title: result.title, items: [""], expanded: true }
      ]);
      setNewReqTitle("");
      ue.success("Persyaratan baru ditambahkan");
    } catch {
      ue.error("Gagal menambah persyaratan");
    }
  }
  async function handleDeleteRequirement(id) {
    try {
      await deleteReq.mutateAsync(id);
      setReqs((prev) => prev.filter((r) => r.id !== id));
      ue.success("Persyaratan dihapus");
    } catch {
      ue.error("Gagal menghapus persyaratan");
    }
  }
  const isLoading = loadingSettings || loadingReqs;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display", children: "Pengaturan Simulasi Kredit" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Kelola biaya kredit, footnote, dan persyaratan" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          onClick: handleSaveSettings,
          disabled: saving || isLoading,
          className: "bg-[#CC0000] hover:bg-[#aa0000] text-white",
          "data-ocid": "simulasi.save_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
            saving ? "Menyimpan..." : "Simpan Semua"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, n)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold mb-4", children: "Biaya Kredit" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "adminFee", children: "Biaya Administrasi (Rp)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "adminFee",
                type: "number",
                value: adminFee,
                onChange: (e) => setAdminFee(e.target.value),
                placeholder: "500000",
                "data-ocid": "simulasi.admin_fee.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "interestRate", children: "Bunga per Tahun (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "interestRate",
                type: "number",
                step: "0.1",
                value: interestRate,
                onChange: (e) => setInterestRate(e.target.value),
                placeholder: "6.5",
                "data-ocid": "simulasi.interest_rate.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "insuranceRate", children: "Asuransi (% dari OTR)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "insuranceRate",
                type: "number",
                step: "0.1",
                value: insuranceRate,
                onChange: (e) => setInsuranceRate(e.target.value),
                placeholder: "2.5",
                "data-ocid": "simulasi.insurance_rate.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "provisionRate", children: "Provisi (% dari OTR)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "provisionRate",
                type: "number",
                step: "0.1",
                value: provisionRate,
                onChange: (e) => setProvisionRate(e.target.value),
                placeholder: "1.0",
                "data-ocid": "simulasi.provision_rate.input"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold", children: "Catatan Kaki" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: () => setFootnotes((prev) => [...prev, ""]),
              "data-ocid": "simulasi.add_footnote.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                " Tambah Baris"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          footnotes.map((note, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    value: note,
                    onChange: (e) => {
                      const u = [...footnotes];
                      u[idx] = e.target.value;
                      setFootnotes(u);
                    },
                    placeholder: `Catatan ${idx + 1}`,
                    "data-ocid": `simulasi.footnote.input.${idx + 1}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    onClick: () => setFootnotes((prev) => prev.filter((_, i) => i !== idx)),
                    className: "text-destructive hover:text-destructive",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                  }
                )
              ]
            },
            `fn-${idx}-${note.substring(0, 6)}`
          )),
          footnotes.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Belum ada catatan kaki." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "bg-card border border-border p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold mb-4", children: "Persyaratan Kredit" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: newReqTitle,
              onChange: (e) => setNewReqTitle(e.target.value),
              placeholder: "Judul persyaratan baru...",
              onKeyDown: (e) => e.key === "Enter" && handleAddRequirement(),
              "data-ocid": "simulasi.new_req.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              onClick: handleAddRequirement,
              disabled: !newReqTitle.trim() || addReq.isPending,
              "data-ocid": "simulasi.add_req.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                " Tambah"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          reqs.map((req, rIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "border border-border",
              "data-ocid": `simulasi.req.item.${rIdx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 bg-muted/30", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      value: req.title,
                      onChange: (e) => setReqs(
                        (prev) => prev.map(
                          (r, i) => i === rIdx ? { ...r, title: e.target.value } : r
                        )
                      ),
                      className: "font-semibold",
                      "data-ocid": `simulasi.req.title.${rIdx + 1}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setReqs(
                        (prev) => prev.map(
                          (r, i) => i === rIdx ? { ...r, expanded: !r.expanded } : r
                        )
                      ),
                      className: "p-1 hover:bg-muted rounded transition-colors",
                      children: req.expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      size: "icon",
                      className: "text-destructive hover:text-destructive",
                      onClick: () => handleDeleteRequirement(req.id),
                      "data-ocid": `simulasi.req.delete_button.${rIdx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                    }
                  )
                ] }),
                req.expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 space-y-2", children: [
                  req.items.map((item, iIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex gap-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: item,
                            onChange: (e) => setReqs(
                              (prev) => prev.map(
                                (r, ri) => ri === rIdx ? {
                                  ...r,
                                  items: r.items.map(
                                    (it, ii) => ii === iIdx ? e.target.value : it
                                  )
                                } : r
                              )
                            ),
                            placeholder: `Item ${iIdx + 1}`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            type: "button",
                            variant: "ghost",
                            size: "icon",
                            className: "text-destructive hover:text-destructive",
                            onClick: () => setReqs(
                              (prev) => prev.map(
                                (r, ri) => ri === rIdx ? {
                                  ...r,
                                  items: r.items.filter(
                                    (_, ii) => ii !== iIdx
                                  )
                                } : r
                              )
                            ),
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
                          }
                        )
                      ]
                    },
                    `item-${iIdx}-${item.substring(0, 6)}`
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      onClick: () => setReqs(
                        (prev) => prev.map(
                          (r, ri) => ri === rIdx ? { ...r, items: [...r.items, ""] } : r
                        )
                      ),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3 mr-1" }),
                        " Tambah Item"
                      ]
                    }
                  )
                ] })
              ]
            },
            req.id.toString()
          )),
          reqs.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "py-8 text-center text-muted-foreground",
              "data-ocid": "simulasi.reqs.empty_state",
              children: "Belum ada persyaratan kredit."
            }
          )
        ] })
      ] })
    ] })
  ] });
}
export {
  SimulasiAdmin as default
};
