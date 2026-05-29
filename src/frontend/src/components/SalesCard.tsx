import {
  useMediaUrl,
  useSalesProfile,
  useSiteSettings,
} from "@/hooks/useBackend";
import { Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

interface SalesCardProps {
  variant?: "horizontal" | "vertical";
}

export function SalesCard({ variant = "vertical" }: SalesCardProps) {
  const { data: settings } = useSiteSettings();
  const { data: sales } = useSalesProfile();
  const photoUrl = useMediaUrl(sales?.photoId);

  const waNumber = settings?.whatsapp ?? "6285212340778";
  const waLink = `https://wa.me/${waNumber}?text=Halo%20${encodeURIComponent(sales?.name ?? "Fuad")}%2C%20saya%20tertarik%20dengan%20produk%20Mitsubishi`;
  const callLink = `tel:${settings?.phone ?? "085212340778"}`;

  if (variant === "horizontal") {
    return (
      <div
        className="flex items-center gap-3 bg-card border border-border p-3 shadow-card"
        data-ocid="sales.card"
      >
        <div className="w-12 h-12 overflow-hidden flex-shrink-0 bg-muted">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={sales?.name ?? "Sales"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#CC0000] flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground">Sales Consultant</p>
          <p className="font-semibold text-foreground text-sm truncate">
            {sales?.name ?? "Fuad"}
          </p>
          <p className="text-xs text-muted-foreground">
            Mitsubishi Srikandi Subang
          </p>
        </div>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 bg-[#398E3D] text-white px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:bg-[#2d7531] transition-colors"
          data-ocid="sales.whatsapp_button"
        >
          <SiWhatsapp className="w-3.5 h-3.5" />
          WA
        </a>
      </div>
    );
  }

  return (
    <div
      className="bg-card border border-border p-5 shadow-card"
      data-ocid="sales.card"
    >
      <div className="flex flex-col items-center text-center gap-3">
        <div className="w-20 h-20 overflow-hidden bg-muted">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={sales?.name ?? "Sales"}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-[#CC0000] flex items-center justify-center">
              <span className="text-white font-bold text-3xl">F</span>
            </div>
          )}
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">
            Sales Consultant
          </p>
          <p className="font-bold text-foreground text-base">
            {sales?.name ?? "Fuad"}
          </p>
          <p className="text-xs text-muted-foreground">
            Mitsubishi Srikandi Subang
          </p>
        </div>
        <div className="w-full flex gap-2">
          <a
            href={callLink}
            className="flex-1 border border-border text-foreground py-2 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-muted transition-colors"
            data-ocid="sales.call_button"
          >
            <Phone className="w-3.5 h-3.5" />
            Telpon
          </a>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#398E3D] text-white py-2 text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#2d7531] transition-colors"
            data-ocid="sales.whatsapp_button"
          >
            <SiWhatsapp className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
