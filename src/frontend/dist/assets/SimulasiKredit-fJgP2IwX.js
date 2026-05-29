import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { S as SalesCard } from "./SalesCard-Bj-inMaM.js";
import { y as useCreditSettings, z as useCreditRequirements, e as useMmksiProducts, f as useFusoProducts, q as useAddLead } from "./useBackend-iwgN5fY8.js";
import { b as formatRupiah, c as calculateCredit } from "./formatters-DeOyLkql.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { C as Calculator } from "./calculator-Cf5vetqz.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { C as CircleCheckBig } from "./circle-check-big-sUxCjOqk.js";
import { L as LeadSource } from "./backend-CjLMck42.js";
import "./index-8qYZp9nX.js";
import "./phone-D_sduSPv.js";
import "./createLucideIcon-DNEW2LbA.js";
const STORAGE_KEY = "simulasi_draft";
const DEFAULT_FORM = {
  nama: "",
  alamat: "",
  email: "",
  wa: "",
  vehicleLabel: "",
  otr: "",
  dpMode: "nominal",
  dp: "",
  tenor: "36"
};
function parseCurrency(val) {
  return Number(val.replace(/[^0-9]/g, "")) || 0;
}
function SimulasiKredit() {
  const { data: creditSettings } = useCreditSettings();
  const { data: creditReqs } = useCreditRequirements();
  const { data: mmksi } = useMmksiProducts();
  const { data: fuso } = useFusoProducts();
  const addLead = useAddLead();
  const savedForm = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_FORM;
    } catch {
      return DEFAULT_FORM;
    }
  })();
  const [form, setFormState] = reactExports.useState(savedForm);
  const [result, setResult] = reactExports.useState(null);
  const [activeTab, setActiveTab] = reactExports.useState(0);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const resultRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);
  const setForm = (patch) => setFormState((prev) => ({ ...prev, ...patch }));
  const handleVehicleChange = (label) => {
    const found = [
      ...(mmksi ?? []).filter((p) => p.isActive),
      ...(fuso ?? []).filter((p) => p.isActive)
    ].find((p) => p.name === label);
    const otr = found && "priceChassisMin" in found && found.priceChassisMin ? Number(found.priceChassisMin) : 0;
    setForm({ vehicleLabel: label, otr: otr ? formatRupiah(otr) : "" });
  };
  const computeDp = () => {
    const otrVal = parseCurrency(form.otr);
    if (form.dpMode === "persen") {
      const pct = Number.parseFloat(form.dp) || 0;
      return Math.round(otrVal * pct / 100);
    }
    return parseCurrency(form.dp);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nama || !form.wa || !form.vehicleLabel) {
      ue.error("Lengkapi semua data terlebih dahulu");
      return;
    }
    const otrVal = parseCurrency(form.otr);
    const dpVal = computeDp();
    const tenorMonths = Number.parseInt(form.tenor);
    const cs = creditSettings ?? {
      adminFee: BigInt(0),
      interestRate: 0,
      insuranceRate: 0,
      provisionRate: 0
    };
    const calc = calculateCredit(
      otrVal,
      dpVal,
      tenorMonths,
      cs.interestRate,
      Number(cs.adminFee),
      cs.insuranceRate,
      cs.provisionRate
    );
    setResult(calc);
    setSubmitting(true);
    try {
      await addLead.mutateAsync({
        name: form.nama,
        address: form.alamat,
        phone: form.wa,
        email: form.email,
        vehicle: form.vehicleLabel,
        otr: BigInt(otrVal),
        dp: BigInt(dpVal),
        tenor: BigInt(tenorMonths),
        source: LeadSource.simulasi
      });
      ue.success("Data simulasi berhasil disimpan!");
    } catch {
    } finally {
      setSubmitting(false);
    }
    setTimeout(
      () => {
        var _a;
        return (_a = resultRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      },
      100
    );
  };
  const waNumber = "6285212340778";
  const waMessage = encodeURIComponent(
    `Halo, saya tertarik mengajukan kredit kendaraan ${form.vehicleLabel}. Mohon informasinya.`
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Simulasi Kredit – Mitsubishi Srikandi Subang",
        description: "Hitung estimasi cicilan kendaraan Anda dengan simulasi kredit mudah."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center",
          "data-ocid": "simulasi.hero",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-8 h-8 text-white mb-2", size: 32 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white font-display", children: "Simulasi Kredit" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white/80 text-sm font-normal", children: "Hitung estimasi cicilan kredit kendaraan Anda." })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 sm:px-6 py-10 md:py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground mb-6", children: "Data Simulasi Kredit" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "simulasi-nama",
                    className: "block text-sm font-medium text-foreground mb-1",
                    children: "Nama Lengkap *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "simulasi-nama",
                    type: "text",
                    required: true,
                    value: form.nama,
                    onChange: (e) => setForm({ nama: e.target.value }),
                    className: "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent",
                    placeholder: "Masukkan nama lengkap",
                    "data-ocid": "simulasi.nama_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "simulasi-alamat",
                    className: "block text-sm font-medium text-foreground mb-1",
                    children: "Alamat *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "simulasi-alamat",
                    required: true,
                    value: form.alamat,
                    onChange: (e) => setForm({ alamat: e.target.value }),
                    rows: 2,
                    className: "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent resize-none",
                    placeholder: "Masukkan alamat",
                    "data-ocid": "simulasi.alamat_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "simulasi-email",
                      className: "block text-sm font-medium text-foreground mb-1",
                      children: "Email *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "simulasi-email",
                      type: "email",
                      required: true,
                      value: form.email,
                      onChange: (e) => setForm({ email: e.target.value }),
                      className: "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent",
                      placeholder: "email@contoh.com",
                      "data-ocid": "simulasi.email_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "simulasi-wa",
                      className: "block text-sm font-medium text-foreground mb-1",
                      children: "Nomor WhatsApp *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "simulasi-wa",
                      type: "tel",
                      required: true,
                      value: form.wa,
                      onChange: (e) => setForm({ wa: e.target.value }),
                      className: "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent",
                      placeholder: "08xxxxxxxxxx",
                      "data-ocid": "simulasi.wa_input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "simulasi-vehicle",
                    className: "block text-sm font-medium text-foreground mb-1",
                    children: "Data Kendaraan *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "simulasi-vehicle",
                      required: true,
                      value: form.vehicleLabel,
                      onChange: (e) => handleVehicleChange(e.target.value),
                      className: "w-full border border-input bg-background px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] appearance-none",
                      "data-ocid": "simulasi.vehicle_select",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Pilih Kendaraan --" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("optgroup", { label: "Mitsubishi MMKSI", children: (mmksi ?? []).filter((p) => p.isActive).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.name, children: p.name }, p.id.toString())) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("optgroup", { label: "Mitsubishi Fuso", children: (fuso ?? []).filter((p) => p.isActive).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.name, children: p.name }, p.id.toString())) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "simulasi-otr",
                    className: "block text-sm font-medium text-foreground mb-1",
                    children: "OTR (Harga Kendaraan)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "simulasi-otr",
                    type: "text",
                    value: form.otr,
                    onChange: (e) => setForm({ otr: e.target.value }),
                    className: "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000]",
                    placeholder: "Rp 0",
                    "data-ocid": "simulasi.otr_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "simulasi-dp",
                    className: "block text-sm font-medium text-foreground mb-1",
                    children: "Uang Muka (DP)"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setForm({ dpMode: "nominal" }),
                      className: `px-3 py-1.5 text-xs font-semibold border transition-colors ${form.dpMode === "nominal" ? "bg-[#262729] text-white border-[#262729]" : "bg-background text-foreground border-input hover:bg-muted"}`,
                      "data-ocid": "simulasi.dp_nominal_toggle",
                      children: "Nominal"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setForm({ dpMode: "persen" }),
                      className: `px-3 py-1.5 text-xs font-semibold border transition-colors ${form.dpMode === "persen" ? "bg-[#262729] text-white border-[#262729]" : "bg-background text-foreground border-input hover:bg-muted"}`,
                      "data-ocid": "simulasi.dp_persen_toggle",
                      children: "Persen"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "simulasi-dp",
                    type: "text",
                    value: form.dp,
                    onChange: (e) => setForm({ dp: e.target.value }),
                    className: "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000]",
                    placeholder: form.dpMode === "persen" ? "Contoh: 20" : "Rp 0",
                    "data-ocid": "simulasi.dp_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "simulasi-tenor",
                    className: "block text-sm font-medium text-foreground mb-1",
                    children: "Tenor"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      id: "simulasi-tenor",
                      value: form.tenor,
                      onChange: (e) => setForm({ tenor: e.target.value }),
                      className: "w-full border border-input bg-background px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] appearance-none",
                      "data-ocid": "simulasi.tenor_select",
                      children: [12, 24, 36, 48, 60, 72, 84].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: m, children: [
                        m / 12,
                        " Tahun (",
                        m,
                        " bulan)"
                      ] }, m))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: submitting,
                  className: "w-full bg-[#CC0000] text-white py-3 font-bold text-sm hover:bg-[#aa0000] transition-colors disabled:opacity-50",
                  "data-ocid": "simulasi.submit_button",
                  children: submitting ? "Menyimpan..." : "Hitung Simulasi"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: resultRef, children: result ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border p-6 shadow-sm",
              "data-ocid": "simulasi.result_panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-green-600" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground", children: "Hasil Simulasi" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#CC0000] text-white p-5 mb-5 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm opacity-80 mb-1", children: "Estimasi Cicilan per Bulan" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold", children: formatRupiah(result.monthly) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 text-sm", children: [
                  {
                    label: "Harga OTR",
                    value: formatRupiah(parseCurrency(form.otr))
                  },
                  {
                    label: "Uang Muka (DP)",
                    value: formatRupiah(result.dp)
                  },
                  {
                    label: "Pokok Hutang",
                    value: formatRupiah(result.principal)
                  },
                  {
                    label: "Total Bunga",
                    value: formatRupiah(result.totalInterest)
                  },
                  {
                    label: "Biaya Admin",
                    value: formatRupiah(result.adminFee)
                  },
                  {
                    label: "Asuransi",
                    value: formatRupiah(result.insurance)
                  },
                  {
                    label: "Provisi",
                    value: formatRupiah(result.provision)
                  },
                  {
                    label: "Total Pembayaran",
                    value: formatRupiah(result.total),
                    bold: true
                  }
                ].map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex justify-between items-center py-2 border-b border-border last:border-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: row.bold ? "font-bold text-foreground" : "text-muted-foreground",
                          children: row.label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: row.bold ? "font-bold text-[#CC0000]" : "font-medium text-foreground",
                          children: row.value
                        }
                      )
                    ]
                  },
                  row.label
                )) }),
                ((creditSettings == null ? void 0 : creditSettings.footnotes) ?? []).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-xs text-muted-foreground space-y-1", children: creditSettings.footnotes.map((fn) => /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                  "* ",
                  fn
                ] }, fn)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `https://wa.me/${waNumber}?text=${waMessage}`,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "mt-5 w-full block text-center bg-[#398E3D] text-white py-3 font-bold text-sm hover:bg-[#2d7531] transition-colors",
                    "data-ocid": "simulasi.ajukan_button",
                    children: "Ajukan Sekarang via WhatsApp"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border p-10 flex flex-col items-center justify-center text-center gap-3 h-full min-h-[300px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-12 h-12 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
              "Isi form dan klik ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Hitung Simulasi" }),
              " untuk melihat hasil estimasi cicilan."
            ] })
          ] }) })
        ] }),
        (creditReqs ?? []).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground mb-6", children: "Persyaratan Kredit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: (creditReqs ?? []).map((req, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab(i),
              className: `px-4 py-2 text-sm font-semibold border transition-colors ${activeTab === i ? "bg-[#262729] text-white border-[#262729]" : "bg-background text-foreground border-input hover:bg-muted"}`,
              "data-ocid": `simulasi.req_tab.${i + 1}`,
              children: req.title
            },
            req.id.toString()
          )) }),
          (creditReqs ?? []).map(
            (req, i) => activeTab === i ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "bg-card border border-border p-5",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: req.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2 text-sm text-foreground",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 bg-[#CC0000] rounded-full mt-2 flex-shrink-0" }),
                      item
                    ]
                  },
                  item
                )) })
              },
              req.id.toString()
            ) : null
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 max-w-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SalesCard, {}) })
      ] })
    ] })
  ] });
}
export {
  SimulasiKredit as default
};
