import { r as reactExports, j as jsxRuntimeExports } from "./index-CCHKn2xg.js";
import { S as SEOHead } from "./SEOHead-CaUrdzOp.js";
import { S as SalesCard } from "./SalesCard-Bj-inMaM.js";
import { e as useMmksiProducts, f as useFusoProducts, u as useSiteSettings, q as useAddLead } from "./useBackend-iwgN5fY8.js";
import { b as formatRupiah } from "./formatters-DeOyLkql.js";
import { u as ue } from "./index-p-DJzLLc.js";
import { P as Phone } from "./phone-D_sduSPv.js";
import { C as ChevronDown } from "./chevron-down-C9uTp7BJ.js";
import { c as createLucideIcon } from "./createLucideIcon-DNEW2LbA.js";
import { C as Clock } from "./clock-DjkDoMnN.js";
import { U as Users } from "./users-DMFD0oDo.js";
import { a as MapPin, M as Mail } from "./map-pin-fKG1ZIru.js";
import { L as LeadSource } from "./backend-CjLMck42.js";
import "./index-8qYZp9nX.js";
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
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode);
const STORAGE_KEY = "kontak_draft";
const DEFAULT = {
  nama: "",
  alamat: "",
  email: "",
  wa: "",
  vehicleLabel: "",
  otr: "",
  dp: "",
  tenor: "36",
  pesan: ""
};
function parseCurrency(v) {
  return Number(v.replace(/[^0-9]/g, "")) || 0;
}
function Kontak() {
  const { data: mmksi } = useMmksiProducts();
  const { data: fuso } = useFusoProducts();
  const { data: settings } = useSiteSettings();
  const addLead = useAddLead();
  const saved = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT;
    } catch {
      return DEFAULT;
    }
  })();
  const [form, setFormState] = reactExports.useState(saved);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [success, setSuccess] = reactExports.useState(false);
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
  const waNumber = (settings == null ? void 0 : settings.whatsapp) ?? "6285212340778";
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addLead.mutateAsync({
        name: form.nama,
        address: form.alamat,
        phone: form.wa,
        email: form.email,
        vehicle: form.vehicleLabel,
        otr: form.otr ? BigInt(parseCurrency(form.otr)) : null,
        dp: form.dp ? BigInt(parseCurrency(form.dp)) : null,
        tenor: form.tenor ? BigInt(Number.parseInt(form.tenor)) : null,
        source: LeadSource.kontak,
        message: form.pesan
      });
      setSuccess(true);
      ue.success(
        "Pesan berhasil terkirim! Kami akan segera menghubungi Anda."
      );
      const msg = encodeURIComponent(
        `Halo, saya ${form.nama} ingin konsultasi mengenai kendaraan ${form.vehicleLabel}. ${form.pesan}`
      );
      window.open(`https://wa.me/${waNumber}?text=${msg}`, "_blank");
      localStorage.removeItem(STORAGE_KEY);
      setFormState(DEFAULT);
    } catch {
      ue.error("Gagal mengirim pesan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };
  const inputClass = "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOHead,
      {
        title: "Hubungi Kami – Mitsubishi Srikandi Subang",
        description: "Hubungi kami untuk konsultasi dan informasi lebih lanjut."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center",
          "data-ocid": "kontak.hero",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-8 h-8 text-white mb-2", size: 32 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-white font-display", children: "Hubungi Kami" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white/80 text-sm font-normal", children: "Hubungi kami untuk konsultasi dan informasi lebih lanjut." })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "container mx-auto px-4 sm:px-6 py-10 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold text-foreground mb-6", children: "Kirim Pesan" }),
          success ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-green-50 border border-green-200 p-8 text-center",
              "data-ocid": "kontak.success_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: "✅" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-lg mb-2", children: "Pesan Terkirim!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Tim kami akan segera menghubungi Anda." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSuccess(false),
                    className: "mt-4 text-[#CC0000] text-sm underline",
                    children: "Kirim pesan lain"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "kontak-nama",
                    className: "block text-sm font-medium mb-1",
                    children: "Nama Lengkap *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "kontak-nama",
                    required: true,
                    value: form.nama,
                    onChange: (e) => setForm({ nama: e.target.value }),
                    className: inputClass,
                    placeholder: "Nama lengkap",
                    "data-ocid": "kontak.nama_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "kontak-email",
                    className: "block text-sm font-medium mb-1",
                    children: "Email *"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "kontak-email",
                    type: "email",
                    required: true,
                    value: form.email,
                    onChange: (e) => setForm({ email: e.target.value }),
                    className: inputClass,
                    placeholder: "email@contoh.com",
                    "data-ocid": "kontak.email_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "kontak-alamat",
                  className: "block text-sm font-medium mb-1",
                  children: "Alamat *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "kontak-alamat",
                  required: true,
                  value: form.alamat,
                  onChange: (e) => setForm({ alamat: e.target.value }),
                  rows: 2,
                  className: `${inputClass} resize-none`,
                  placeholder: "Alamat lengkap",
                  "data-ocid": "kontak.alamat_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "kontak-wa",
                  className: "block text-sm font-medium mb-1",
                  children: "Nomor WhatsApp *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "kontak-wa",
                  type: "tel",
                  required: true,
                  value: form.wa,
                  onChange: (e) => setForm({ wa: e.target.value }),
                  className: inputClass,
                  placeholder: "08xxxxxxxxxx",
                  "data-ocid": "kontak.wa_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "kontak-vehicle",
                  className: "block text-sm font-medium mb-1",
                  children: "Data Kendaraan *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "kontak-vehicle",
                    required: true,
                    value: form.vehicleLabel,
                    onChange: (e) => handleVehicleChange(e.target.value),
                    className: `${inputClass} pr-10 appearance-none`,
                    "data-ocid": "kontak.vehicle_select",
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
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "kontak-otr",
                    className: "block text-sm font-medium mb-1",
                    children: "OTR"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "kontak-otr",
                    value: form.otr,
                    onChange: (e) => setForm({ otr: e.target.value }),
                    className: inputClass,
                    placeholder: "Rp 0",
                    "data-ocid": "kontak.otr_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "kontak-dp",
                    className: "block text-sm font-medium mb-1",
                    children: "DP"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "kontak-dp",
                    value: form.dp,
                    onChange: (e) => setForm({ dp: e.target.value }),
                    className: inputClass,
                    placeholder: "Rp 0",
                    "data-ocid": "kontak.dp_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "kontak-tenor",
                    className: "block text-sm font-medium mb-1",
                    children: "Tenor"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      id: "kontak-tenor",
                      value: form.tenor,
                      onChange: (e) => setForm({ tenor: e.target.value }),
                      className: `${inputClass} pr-10 appearance-none`,
                      "data-ocid": "kontak.tenor_select",
                      children: [12, 24, 36, 48, 60, 72, 84].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: m, children: [
                        m / 12,
                        " Thn"
                      ] }, m))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "kontak-pesan",
                  className: "block text-sm font-medium mb-1",
                  children: "Pesan *"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "kontak-pesan",
                  required: true,
                  value: form.pesan,
                  onChange: (e) => setForm({ pesan: e.target.value }),
                  rows: 4,
                  className: `${inputClass} resize-none`,
                  placeholder: "Tuliskan pesan atau pertanyaan Anda...",
                  "data-ocid": "kontak.pesan_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: submitting,
                className: "w-full bg-[#CC0000] text-white py-3 font-bold text-sm hover:bg-[#aa0000] transition-colors disabled:opacity-50",
                "data-ocid": "kontak.submit_button",
                children: submitting ? "Mengirim..." : "Kirim Pesan"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SalesCard, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-4", children: "Pengalaman & Achievement" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: [
              { icon: Award, label: "Unit Terjual", value: "1000+" },
              { icon: Clock, label: "Tahun Pengalaman", value: "40+" },
              { icon: Users, label: "Pelanggan Puas", value: "98%" },
              { icon: MapPin, label: "Cabang Dealer", value: "47" }
            ].map(({ icon: Icon, label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center bg-muted/40 p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-[#CC0000] mx-auto mb-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-bold text-foreground", children: value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
            ] }, label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-bold text-foreground mb-4", children: "Info Dealer" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-[#CC0000] mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: (settings == null ? void 0 : settings.address) ?? "Jl. Otto Iskandardinata No. 314 Sukamelang, Subang Jawa Barat 41211" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-[#CC0000] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `tel:${(settings == null ? void 0 : settings.phone) ?? "085212340778"}`,
                    className: "text-foreground hover:text-[#CC0000]",
                    children: (settings == null ? void 0 : settings.phone) ?? "0852-1234-0778"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-[#CC0000] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `mailto:${(settings == null ? void 0 : settings.email) ?? "fuadmitsubishi2025@gmail.com"}`,
                    className: "text-foreground hover:text-[#CC0000] break-all",
                    children: (settings == null ? void 0 : settings.email) ?? "fuadmitsubishi2025@gmail.com"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-[#CC0000] flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: (settings == null ? void 0 : settings.workingHours) ?? "Senin - Sabtu, 08.00 - 16.00" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "iframe",
            {
              src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8!2d107.77543836668968!3d-6.551681782541682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzMnMDYuMSJTIDEwN8KwNDYnMzEuNiJF!5e0!3m2!1sen!2sid!4v1234567890",
              width: "100%",
              height: "220",
              style: { border: 0 },
              allowFullScreen: true,
              loading: "lazy",
              referrerPolicy: "no-referrer-when-downgrade",
              title: "Lokasi Dealer Mitsubishi Srikandi Subang"
            }
          ) })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  Kontak as default
};
