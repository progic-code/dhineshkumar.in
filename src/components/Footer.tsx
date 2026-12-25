import { Link, useLocation } from "react-router-dom";
import { Lock, Mail, MapPin, Phone } from "lucide-react";
import { useSiteData } from "./SiteProvider";
import { useLanguage } from "./LanguageProvider";

const FOOTER_LINKS = [
  { href: "/", label: "Home", labelTa: "முகப்பு" },
  { href: "/about", label: "About", labelTa: "அறிமுகம்" },
  { href: "/highlights", label: "Highlights", labelTa: "முக்கிய நிகழ்வுகள்" },
  { href: "/gallery", label: "Gallery", labelTa: "புகைப்படங்கள்" },
  { href: "/media", label: "Press & Media", labelTa: "செய்திகள்" },
  { href: "/initiatives", label: "Initiatives", labelTa: "மக்கள் பணிகள்" },
  { href: "/events", label: "Events", labelTa: "நிகழ்ச்சிகள்" },
  { href: "/contact", label: "Contact", labelTa: "தொடர்புக்கு" },
];

export function Footer() {
  const { pathname } = useLocation();
  const { profile } = useSiteData();
  const { t } = useLanguage();

  if (pathname.startsWith("/admin")) return null;

  const activeSocials = Object.entries(profile.social).filter(
    ([, url]) => typeof url === "string" && url.trim().length > 0
  );
  const displayName = t(profile.name, profile.nameTa);

  return (
    <footer className="mt-20 border-t border-white/75 bg-white/40 backdrop-blur-xl">
      <div className="tricolor-bar h-[3px] w-full" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {profile.avatarImageUrl ? (
                <img
                  src={profile.avatarImageUrl}
                  alt={displayName}
                  className="h-11 w-11 rounded-xl object-cover object-top shadow-sm ring-2 ring-saffron/25"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-saffron-bright to-saffron-deep font-display text-lg font-bold text-white shadow-sm">
                  D
                </div>
              )}
              <div>
                <div className="font-display text-xl font-bold text-ink">
                  {displayName}
                  {profile.qualification ? `, ${profile.qualification}` : ""}
                </div>
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-bjp-green-deep">
                  {t(profile.party, profile.partyTa)}
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-muted">
              {t(profile.tagline, profile.taglineTa)}
            </p>
            {activeSocials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {activeSocials.map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-sand bg-white px-3.5 py-1.5 text-xs font-medium capitalize text-ink/80 transition-colors hover:border-saffron hover:text-saffron-deep"
                  >
                    {key === "twitter" ? "X (Twitter)" : key}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              {t("Explore", "பக்கங்கள்")}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-slate-muted transition-colors hover:text-saffron-deep"
                  >
                    {t(item.label, item.labelTa)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              {t("Public Office", "தொடர்பு விவரம்")}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
                <span>{t(profile.officeAddress, profile.officeAddressTa)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-bjp-green" />
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-ink">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-saffron" />
                <a href={`mailto:${profile.email}`} className="hover:text-ink">
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-sand pt-6 text-xs text-slate-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {displayName}.{" "}
            {t("Official Public Portfolio.", "அதிகாரப்பூர்வ பொதுப் பதிவு.")}
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-white px-3 py-1.5 font-medium text-slate-muted transition-colors hover:border-saffron hover:text-saffron-deep"
          >
            <Lock className="h-3 w-3" />
            {t("Admin Panel", "நிர்வாகப் பக்கம்")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
