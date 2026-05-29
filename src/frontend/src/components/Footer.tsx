import { SocialPlatform } from "@/backend";
import {
  useSiteSettings,
  useSocialLinks,
  useVisitorStats,
} from "@/hooks/useBackend";
import { formatCompact } from "@/utils/formatters";
import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiX,
  SiYoutube,
} from "react-icons/si";

const PLATFORM_ICONS: Record<string, React.ElementType> = {
  [SocialPlatform.facebook]: SiFacebook,
  [SocialPlatform.instagram]: SiInstagram,
  [SocialPlatform.youtube]: SiYoutube,
  [SocialPlatform.tiktok]: SiTiktok,
  [SocialPlatform.twitter]: SiX,
};

export function Footer() {
  const { data: settings } = useSiteSettings();
  const { data: socials } = useSocialLinks();
  const { data: stats } = useVisitorStats();
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#262729] text-white" data-ocid="footer">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Logo + About */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-[#CC0000] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-white font-bold text-base font-display">
                {settings?.siteName ?? "Mitsubishi Srikandi Subang"}
              </span>
            </div>
            <p className="text-[#aaa] text-sm leading-relaxed">
              {settings?.footerAbout ??
                "Dealer resmi Mitsubishi Srikandi Subang. Melayani penjualan kendaraan Mitsubishi MMKSI dan Mitsubishi Fuso dengan pelayanan terbaik."}
            </p>
          </div>

          {/* Col 2: Hubungi Kami */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Hubungi Kami
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5 text-[#aaa]">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#CC0000]" />
                <a
                  href={`mailto:${settings?.email ?? "fuadmitsubishi2025@gmail.com"}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {settings?.email ?? "fuadmitsubishi2025@gmail.com"}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#aaa]">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#CC0000]" />
                <span className="leading-relaxed">
                  {settings?.address ??
                    "Jl. Otto Iskandardinata No. 314, Sukamelang, Subang, Jawa Barat 41211"}
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-[#aaa]">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#CC0000]" />
                <span>
                  {settings?.workingHours ?? "Senin - Sabtu, 08.00 - 16.00"}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Ikuti Kami + Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Ikuti Kami
            </h4>
            <div className="flex flex-wrap gap-3 mb-6">
              {socials?.map((s) => {
                const Icon = PLATFORM_ICONS[s.platform];
                if (!Icon || !s.url) return null;
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors"
                    aria-label={s.platform}
                    data-ocid={`footer.social.${s.platform}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
              {/* Fallback icons if no socials yet */}
              {(!socials || socials.length === 0) && (
                <>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors"
                    aria-label="Facebook"
                  >
                    <SiFacebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors"
                    aria-label="Instagram"
                  >
                    <SiInstagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-[#333] flex items-center justify-center hover:bg-[#CC0000] transition-colors"
                    aria-label="YouTube"
                  >
                    <SiYoutube className="w-4 h-4" />
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Col 4: Statistik */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Statistik Pengunjung
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between items-center">
                <span className="text-[#aaa]">Total Pengunjung</span>
                <span className="text-white font-bold">
                  {stats ? formatCompact(stats.total) : "—"}
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-[#aaa]">Hari Ini</span>
                <span className="text-white font-bold">
                  {stats ? formatCompact(stats.today) : "—"}
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-[#aaa]">Minggu Ini</span>
                <span className="text-white font-bold">
                  {stats ? formatCompact(stats.thisWeek) : "—"}
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-[#aaa]">Bulan Ini</span>
                <span className="text-white font-bold">
                  {stats ? formatCompact(stats.thisMonth) : "—"}
                </span>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-[#aaa]">Online Sekarang</span>
                <span className="text-[#CC0000] font-bold">
                  {stats ? formatCompact(stats.online) : "—"}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#333] py-4">
        <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#666]">
          <span>
            © {year} {settings?.siteName ?? "Mitsubishi Srikandi Subang"}. All
            rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <a
              href="/admin/login"
              className="text-[#555] hover:text-[#aaa] transition-colors"
            >
              Admin
            </a>
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#aaa] transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
