import { SEOHead } from "@/components/SEOHead";
import { SalesCard } from "@/components/SalesCard";
import {
  useAddLead,
  useFusoProducts,
  useMmksiProducts,
  useSiteSettings,
} from "@/hooks/useBackend";
import { LeadSource } from "@/hooks/useBackend";
import { formatRupiah } from "@/utils/formatters";
import {
  Award,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const STORAGE_KEY = "kontak_draft";
interface KontakForm {
  nama: string;
  alamat: string;
  email: string;
  wa: string;
  vehicleLabel: string;
  otr: string;
  dp: string;
  tenor: string;
  pesan: string;
}
const DEFAULT: KontakForm = {
  nama: "",
  alamat: "",
  email: "",
  wa: "",
  vehicleLabel: "",
  otr: "",
  dp: "",
  tenor: "36",
  pesan: "",
};
function parseCurrency(v: string): number {
  return Number(v.replace(/[^0-9]/g, "")) || 0;
}

export default function Kontak() {
  const { data: mmksi } = useMmksiProducts();
  const { data: fuso } = useFusoProducts();
  const { data: settings } = useSiteSettings();
  const addLead = useAddLead();

  const saved = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as KontakForm) : DEFAULT;
    } catch {
      return DEFAULT;
    }
  })();
  const [form, setFormState] = useState<KontakForm>(saved);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
  }, [form]);
  const setForm = (patch: Partial<KontakForm>) =>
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

  const waNumber = settings?.whatsapp ?? "6285212340778";

  const handleSubmit = async (e: React.FormEvent) => {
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
        message: form.pesan,
      });
      setSuccess(true);
      toast.success(
        "Pesan berhasil terkirim! Kami akan segera menghubungi Anda.",
      );
      const msg = encodeURIComponent(
        `Halo, saya ${form.nama} ingin konsultasi mengenai kendaraan ${form.vehicleLabel}. ${form.pesan}`,
      );
      window.open(`https://wa.me/${waNumber}?text=${msg}`, "_blank");
      localStorage.removeItem(STORAGE_KEY);
      setFormState(DEFAULT);
    } catch {
      toast.error("Gagal mengirim pesan. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#CC0000] focus:border-transparent";

  return (
    <>
      <SEOHead
        title="Hubungi Kami – Mitsubishi Srikandi Subang"
        description="Hubungi kami untuk konsultasi dan informasi lebih lanjut."
      />
      <div>
        <section
          className="w-full h-[160px] md:h-[250px] bg-[#CC0000] flex items-center justify-center"
          data-ocid="kontak.hero"
        >
          <div className="container mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center gap-2">
            <Phone className="w-8 h-8 text-white mb-2" size={32} />
            <h1 className="text-2xl font-bold text-white font-display">
              Hubungi Kami
            </h1>
            <h2 className="text-white/80 text-sm font-normal">
              Hubungi kami untuk konsultasi dan informasi lebih lanjut.
            </h2>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
            <div>
              <h2 className="text-lg font-bold text-foreground mb-6">
                Kirim Pesan
              </h2>
              {success ? (
                <div
                  className="bg-green-50 border border-green-200 p-8 text-center"
                  data-ocid="kontak.success_state"
                >
                  <div className="text-4xl mb-3">✅</div>
                  <p className="font-bold text-foreground text-lg mb-2">
                    Pesan Terkirim!
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Tim kami akan segera menghubungi Anda.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="mt-4 text-[#CC0000] text-sm underline"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="kontak-nama"
                        className="block text-sm font-medium mb-1"
                      >
                        Nama Lengkap *
                      </label>
                      <input
                        id="kontak-nama"
                        required
                        value={form.nama}
                        onChange={(e) => setForm({ nama: e.target.value })}
                        className={inputClass}
                        placeholder="Nama lengkap"
                        data-ocid="kontak.nama_input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kontak-email"
                        className="block text-sm font-medium mb-1"
                      >
                        Email *
                      </label>
                      <input
                        id="kontak-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ email: e.target.value })}
                        className={inputClass}
                        placeholder="email@contoh.com"
                        data-ocid="kontak.email_input"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="kontak-alamat"
                      className="block text-sm font-medium mb-1"
                    >
                      Alamat *
                    </label>
                    <textarea
                      id="kontak-alamat"
                      required
                      value={form.alamat}
                      onChange={(e) => setForm({ alamat: e.target.value })}
                      rows={2}
                      className={`${inputClass} resize-none`}
                      placeholder="Alamat lengkap"
                      data-ocid="kontak.alamat_input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="kontak-wa"
                      className="block text-sm font-medium mb-1"
                    >
                      Nomor WhatsApp *
                    </label>
                    <input
                      id="kontak-wa"
                      type="tel"
                      required
                      value={form.wa}
                      onChange={(e) => setForm({ wa: e.target.value })}
                      className={inputClass}
                      placeholder="08xxxxxxxxxx"
                      data-ocid="kontak.wa_input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="kontak-vehicle"
                      className="block text-sm font-medium mb-1"
                    >
                      Data Kendaraan *
                    </label>
                    <div className="relative">
                      <select
                        id="kontak-vehicle"
                        required
                        value={form.vehicleLabel}
                        onChange={(e) => handleVehicleChange(e.target.value)}
                        className={`${inputClass} pr-10 appearance-none`}
                        data-ocid="kontak.vehicle_select"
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
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="kontak-otr"
                        className="block text-sm font-medium mb-1"
                      >
                        OTR
                      </label>
                      <input
                        id="kontak-otr"
                        value={form.otr}
                        onChange={(e) => setForm({ otr: e.target.value })}
                        className={inputClass}
                        placeholder="Rp 0"
                        data-ocid="kontak.otr_input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kontak-dp"
                        className="block text-sm font-medium mb-1"
                      >
                        DP
                      </label>
                      <input
                        id="kontak-dp"
                        value={form.dp}
                        onChange={(e) => setForm({ dp: e.target.value })}
                        className={inputClass}
                        placeholder="Rp 0"
                        data-ocid="kontak.dp_input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kontak-tenor"
                        className="block text-sm font-medium mb-1"
                      >
                        Tenor
                      </label>
                      <div className="relative">
                        <select
                          id="kontak-tenor"
                          value={form.tenor}
                          onChange={(e) => setForm({ tenor: e.target.value })}
                          className={`${inputClass} pr-10 appearance-none`}
                          data-ocid="kontak.tenor_select"
                        >
                          {[12, 24, 36, 48, 60, 72, 84].map((m) => (
                            <option key={m} value={m}>
                              {m / 12} Thn
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="kontak-pesan"
                      className="block text-sm font-medium mb-1"
                    >
                      Pesan *
                    </label>
                    <textarea
                      id="kontak-pesan"
                      required
                      value={form.pesan}
                      onChange={(e) => setForm({ pesan: e.target.value })}
                      rows={4}
                      className={`${inputClass} resize-none`}
                      placeholder="Tuliskan pesan atau pertanyaan Anda..."
                      data-ocid="kontak.pesan_input"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#CC0000] text-white py-3 font-bold text-sm hover:bg-[#aa0000] transition-colors disabled:opacity-50"
                    data-ocid="kontak.submit_button"
                  >
                    {submitting ? "Mengirim..." : "Kirim Pesan"}
                  </button>
                </form>
              )}
            </div>

            <div className="flex flex-col gap-5">
              <SalesCard />
              <div className="bg-card border border-border p-5">
                <h3 className="font-bold text-foreground mb-4">
                  Pengalaman & Achievement
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { icon: Award, label: "Unit Terjual", value: "1000+" },
                      { icon: Clock, label: "Tahun Pengalaman", value: "40+" },
                      { icon: Users, label: "Pelanggan Puas", value: "98%" },
                      { icon: MapPin, label: "Cabang Dealer", value: "47" },
                    ] as {
                      icon: React.ElementType;
                      label: string;
                      value: string;
                    }[]
                  ).map(({ icon: Icon, label, value }) => (
                    <div key={label} className="text-center bg-muted/40 p-3">
                      <Icon className="w-5 h-5 text-[#CC0000] mx-auto mb-1" />
                      <p className="text-lg font-bold text-foreground">
                        {value}
                      </p>
                      <p className="text-xs text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border p-5">
                <h3 className="font-bold text-foreground mb-4">Info Dealer</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#CC0000] mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">
                      {settings?.address ??
                        "Jl. Otto Iskandardinata No. 314 Sukamelang, Subang Jawa Barat 41211"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#CC0000] flex-shrink-0" />
                    <a
                      href={`tel:${settings?.phone ?? "085212340778"}`}
                      className="text-foreground hover:text-[#CC0000]"
                    >
                      {settings?.phone ?? "0852-1234-0778"}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#CC0000] flex-shrink-0" />
                    <a
                      href={`mailto:${settings?.email ?? "fuadmitsubishi2025@gmail.com"}`}
                      className="text-foreground hover:text-[#CC0000] break-all"
                    >
                      {settings?.email ?? "fuadmitsubishi2025@gmail.com"}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#CC0000] flex-shrink-0" />
                    <span className="text-foreground">
                      {settings?.workingHours ?? "Senin - Sabtu, 08.00 - 16.00"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8!2d107.77543836668968!3d-6.551681782541682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzMnMDYuMSJTIDEwN8KwNDYnMzEuNiJF!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Dealer Mitsubishi Srikandi Subang"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
