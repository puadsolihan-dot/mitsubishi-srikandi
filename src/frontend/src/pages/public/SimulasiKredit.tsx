import { SEOHead } from "@/components/SEOHead";
import { SalesCard } from "@/components/SalesCard";
import {
  useAddLead,
  useCreditRequirements,
  useCreditSettings,
  useFusoProducts,
  useMmksiProducts,
} from "@/hooks/useBackend";
import { LeadSource } from "@/hooks/useBackend";
import { calculateCredit, formatRupiah } from "@/utils/formatters";
import { Calculator, CheckCircle, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const STORAGE_KEY = "simulasi_draft";

interface FormState {
  nama: string;
  alamat: string;
  email: string;
  wa: string;
  vehicleLabel: string;
  otr: string;
  dpMode: "nominal" | "persen";
  dp: string;
  tenor: string;
}

const DEFAULT_FORM: FormState = {
  nama: "",
  alamat: "",
  email: "",
  wa: "",
  vehicleLabel: "",
  otr: "",
  dpMode: "nominal",
  dp: "",
  tenor: "36",
};

function parseCurrency(val: string): number {
  return Number(val.replace(/[^0-9]/g, "")) || 0;
}

export default function SimulasiKredit() {
  const { data: creditSettings } = useCreditSettings();
  const { data: creditReqs } = useCreditRequirements();
  const { data: mmksi } = useMmksiProducts();
  const { data: fuso } = useFusoProducts();
  const addLead = useAddLead();

  const savedForm = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as FormState) : DEFAULT_FORM;
    } catch {
      return DEFAULT_FORM;
    }
  })();

  const [form, setFormState] = useState<FormState>(savedForm);
  const [result, setResult] = useState<ReturnType<
    typeof calculateCredit
  > | null>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);

  const setForm = (patch: Partial<FormState>) =>
    setFormState((prev) => ({ ...prev, ...patch }));

  const handleVehicleChange = (label: string) => {
    const found = [
      ...(mmksi ?? []).filter((p) => p.isActive),
      ...(fuso ?? []).filter((p) => p.isActive),
    ].find((p) => p.name === label);
    const otr =
      found && "priceChassisMin" in found && found.priceChassisMin
        ? Number(found.priceChassisMin)
        : 0;
    setForm({ vehicleLabel: label, otr: otr ? formatRupiah(otr) : "" });
  };

  const computeDp = (): number => {
    const otrVal = parseCurrency(form.otr);
    if (form.dpMode === "persen") {
      const pct = Number.parseFloat(form.dp) || 0;
      return Math.round((otrVal * pct) / 100);
    }
    return parseCurrency(form.dp);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama || !form.wa || !form.vehicleLabel) {
      toast.error("Lengkapi semua data terlebih dahulu");
      return;
    }
    const otrVal = parseCurrency(form.otr);
    const dpVal = computeDp();
    const tenorMonths = Number.parseInt(form.tenor);
    const cs = creditSettings ?? {
      adminFee: BigInt(0),
      interestRate: 0,
      insuranceRate: 0,
      provisionRate: 0,
      footnotes: [],
    };
    const calc = calculateCredit(
      otrVal,
      dpVal,
      tenorMonths,
      cs.interestRate,
      Number(cs.adminFee),
      cs.insuranceRate,
      cs.provisionRate,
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
        source: LeadSource.simulasi,
      });
      toast.success("Data simulasi berhasil disimpan!");
    } catch {
      /* silent */
    } finally {
      setSubmitting(false);
    }
    setTimeout(
      () => resultRef.current?.scrollIntoView({ behavior: "smooth" }),
      100,
    );
  };

  const waNumber = "6285212340778";
  const waMessage = encodeURIComponent(
    `Halo, saya tertarik mengajukan kredit kendaraan ${form.vehicleLabel}. Mohon informasinya.`,
  );

  return (
    <>
      <SEOHead
        title="Simulasi Kredit – Mitsubishi Srikandi Subang"
        description="Hitung estimasi cicilan kendaraan Anda dengan simulasi kredit mudah."
      />
      <div>
        {/* Hero */}
        <section
          className="w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center"
          data-ocid="simulasi.hero"
        >
          <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2">
            <Calculator className="w-8 h-8 text-white mb-2" size={32} />
            <h1 className="text-2xl font-bold text-white font-display">
              Simulasi Kredit
            </h1>
            <h2 className="text-white/80 text-sm font-normal">
              Hitung estimasi cicilan kredit kendaraan Anda.
            </h2>
          </div>
        </section>

        {/* Main Content */}
        <section className="container mx-auto px-4 sm:px-6 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <div>
              <h2 className="text-lg font-bold text-foreground mb-6">
                Data Simulasi Kredit
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="simulasi-nama"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="simulasi-nama"
                    type="text"
                    required
                    value={form.nama}
                    onChange={(e) => setForm({ nama: e.target.value })}
                    className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent"
                    placeholder="Masukkan nama lengkap"
                    data-ocid="simulasi.nama_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="simulasi-alamat"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Alamat *
                  </label>
                  <textarea
                    id="simulasi-alamat"
                    required
                    value={form.alamat}
                    onChange={(e) => setForm({ alamat: e.target.value })}
                    rows={2}
                    className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent resize-none"
                    placeholder="Masukkan alamat"
                    data-ocid="simulasi.alamat_input"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="simulasi-email"
                      className="block text-sm font-medium text-foreground mb-1"
                    >
                      Email *
                    </label>
                    <input
                      id="simulasi-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ email: e.target.value })}
                      className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent"
                      placeholder="email@contoh.com"
                      data-ocid="simulasi.email_input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="simulasi-wa"
                      className="block text-sm font-medium text-foreground mb-1"
                    >
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="simulasi-wa"
                      type="tel"
                      required
                      value={form.wa}
                      onChange={(e) => setForm({ wa: e.target.value })}
                      className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent"
                      placeholder="08xxxxxxxxxx"
                      data-ocid="simulasi.wa_input"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="simulasi-vehicle"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Data Kendaraan *
                  </label>
                  <div className="relative">
                    <select
                      id="simulasi-vehicle"
                      required
                      value={form.vehicleLabel}
                      onChange={(e) => handleVehicleChange(e.target.value)}
                      className="w-full border border-input bg-background px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] appearance-none"
                      data-ocid="simulasi.vehicle_select"
                    >
                      <option value="">-- Pilih Kendaraan --</option>
                      <optgroup label="Mitsubishi MMKSI">
                        {(mmksi ?? [])
                          .filter((p) => p.isActive)
                          .map((p) => (
                            <option key={p.id.toString()} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                      </optgroup>
                      <optgroup label="Mitsubishi Fuso">
                        {(fuso ?? [])
                          .filter((p) => p.isActive)
                          .map((p) => (
                            <option key={p.id.toString()} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                      </optgroup>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="simulasi-otr"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    OTR (Harga Kendaraan)
                  </label>
                  <input
                    id="simulasi-otr"
                    type="text"
                    value={form.otr}
                    onChange={(e) => setForm({ otr: e.target.value })}
                    className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000]"
                    placeholder="Rp 0"
                    data-ocid="simulasi.otr_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="simulasi-dp"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Uang Muka (DP)
                  </label>
                  <div className="flex gap-2 mb-2">
                    <button
                      type="button"
                      onClick={() => setForm({ dpMode: "nominal" })}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        form.dpMode === "nominal"
                          ? "bg-[#262729] text-white border-[#262729]"
                          : "bg-background text-foreground border-input hover:bg-muted"
                      }`}
                      data-ocid="simulasi.dp_nominal_toggle"
                    >
                      Nominal
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm({ dpMode: "persen" })}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        form.dpMode === "persen"
                          ? "bg-[#262729] text-white border-[#262729]"
                          : "bg-background text-foreground border-input hover:bg-muted"
                      }`}
                      data-ocid="simulasi.dp_persen_toggle"
                    >
                      Persen
                    </button>
                  </div>
                  <input
                    id="simulasi-dp"
                    type="text"
                    value={form.dp}
                    onChange={(e) => setForm({ dp: e.target.value })}
                    className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000]"
                    placeholder={
                      form.dpMode === "persen" ? "Contoh: 20" : "Rp 0"
                    }
                    data-ocid="simulasi.dp_input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="simulasi-tenor"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Tenor
                  </label>
                  <div className="relative">
                    <select
                      id="simulasi-tenor"
                      value={form.tenor}
                      onChange={(e) => setForm({ tenor: e.target.value })}
                      className="w-full border border-input bg-background px-3 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] appearance-none"
                      data-ocid="simulasi.tenor_select"
                    >
                      {[12, 24, 36, 48, 60, 72, 84].map((m) => (
                        <option key={m} value={m}>
                          {m / 12} Tahun ({m} bulan)
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#CC0000] text-white py-3 font-bold text-sm hover:bg-[#aa0000] transition-colors disabled:opacity-50"
                  data-ocid="simulasi.submit_button"
                >
                  {submitting ? "Menyimpan..." : "Hitung Simulasi"}
                </button>
              </form>
            </div>

            {/* Result */}
            <div ref={resultRef}>
              {result ? (
                <div
                  className="bg-card border border-border p-6 shadow-sm"
                  data-ocid="simulasi.result_panel"
                >
                  <div className="flex items-center gap-2 mb-6">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <h2 className="text-lg font-bold text-foreground">
                      Hasil Simulasi
                    </h2>
                  </div>
                  <div className="bg-[#CC0000] text-white p-5 mb-5 text-center">
                    <p className="text-sm opacity-80 mb-1">
                      Estimasi Cicilan per Bulan
                    </p>
                    <p className="text-3xl font-bold">
                      {formatRupiah(result.monthly)}
                    </p>
                  </div>
                  <div className="space-y-3 text-sm">
                    {(
                      [
                        {
                          label: "Harga OTR",
                          value: formatRupiah(parseCurrency(form.otr)),
                        },
                        {
                          label: "Uang Muka (DP)",
                          value: formatRupiah(result.dp),
                        },
                        {
                          label: "Pokok Hutang",
                          value: formatRupiah(result.principal),
                        },
                        {
                          label: "Total Bunga",
                          value: formatRupiah(result.totalInterest),
                        },
                        {
                          label: "Biaya Admin",
                          value: formatRupiah(result.adminFee),
                        },
                        {
                          label: "Asuransi",
                          value: formatRupiah(result.insurance),
                        },
                        {
                          label: "Provisi",
                          value: formatRupiah(result.provision),
                        },
                        {
                          label: "Total Pembayaran",
                          value: formatRupiah(result.total),
                          bold: true,
                        },
                      ] as { label: string; value: string; bold?: boolean }[]
                    ).map((row) => (
                      <div
                        key={row.label}
                        className="flex justify-between items-center py-2 border-b border-border last:border-0"
                      >
                        <span
                          className={
                            row.bold
                              ? "font-bold text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {row.label}
                        </span>
                        <span
                          className={
                            row.bold
                              ? "font-bold text-[#CC0000]"
                              : "font-medium text-foreground"
                          }
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                  {(creditSettings?.footnotes ?? []).length > 0 && (
                    <div className="mt-4 text-xs text-muted-foreground space-y-1">
                      {creditSettings!.footnotes.map((fn) => (
                        <p key={fn}>* {fn}</p>
                      ))}
                    </div>
                  )}
                  <a
                    href={`https://wa.me/${waNumber}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 w-full block text-center bg-[#398E3D] text-white py-3 font-bold text-sm hover:bg-[#2d7531] transition-colors"
                    data-ocid="simulasi.ajukan_button"
                  >
                    Ajukan Sekarang via WhatsApp
                  </a>
                </div>
              ) : (
                <div className="bg-muted/40 border border-border p-10 flex flex-col items-center justify-center text-center gap-3 h-full min-h-[300px]">
                  <Calculator className="w-12 h-12 text-muted-foreground" />
                  <p className="text-muted-foreground text-sm">
                    Isi form dan klik <strong>Hitung Simulasi</strong> untuk
                    melihat hasil estimasi cicilan.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Persyaratan Kredit */}
          {(creditReqs ?? []).length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-foreground mb-6">
                Persyaratan Kredit
              </h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {(creditReqs ?? []).map((req, i) => (
                  <button
                    key={req.id.toString()}
                    type="button"
                    onClick={() => setActiveTab(i)}
                    className={`px-4 py-2 text-sm font-semibold border transition-colors ${
                      activeTab === i
                        ? "bg-[#262729] text-white border-[#262729]"
                        : "bg-background text-foreground border-input hover:bg-muted"
                    }`}
                    data-ocid={`simulasi.req_tab.${i + 1}`}
                  >
                    {req.title}
                  </button>
                ))}
              </div>
              {(creditReqs ?? []).map((req, i) =>
                activeTab === i ? (
                  <div
                    key={req.id.toString()}
                    className="bg-card border border-border p-5"
                  >
                    <ul className="space-y-2">
                      {req.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-[#CC0000] rounded-full mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null,
              )}
            </div>
          )}
          <div className="mt-10 max-w-sm">
            <SalesCard />
          </div>
        </section>
      </div>
    </>
  );
}
